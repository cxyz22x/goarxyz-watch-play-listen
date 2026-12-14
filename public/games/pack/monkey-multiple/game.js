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
function d(q,b,n){
if(n===c&&1===q.nodeType)if(n="data-"+b.replace(tc,"-$1").toLowerCase(),n=q.getAttribute(n),"string"==typeof n){
try{
n="true"===n?!0:"false"===n?!1:"null"===n?null:+n+""===n?+n:uc.test(n)?e.parseJSON(n):n
}catch(oa){

}e.data(q,b,n)
}else n=c;
return n
}function g(q){
for(var b in q)if(!("data"===b&&e.isEmptyObject(q[b]))&&"toJSON"!==b)return!1;
return!0
}function f(){
return!1
}function l(){
return!0
}function m(q){
return!q||!q.parentNode||11===q.parentNode.nodeType
}function r(q,
b){
do q=q[b];
while(q&&1!==q.nodeType);
return q
}function p(q,b,n){
b=b||0;
if(e.isFunction(b))return e.grep(q,function(q,c){
return!!b.call(q,c,q)===n
});
if(b.nodeType)return e.grep(q,function(q){
return q===b===n
});
if("string"==typeof b){
var c=e.grep(q,function(q){
return 1===q.nodeType
});
if(wc.test(b))return e.filter(b,c,!n);
b=e.filter(b,c)
}return e.grep(q,function(q){
return 0<=e.inArray(q,b)===n
})
}function u(q){
var b=sb.split("|");
q=q.createDocumentFragment();
if(q.createElement)for(;
b.length;
)q.createElement(b.pop());

return q
}function v(q,b){
if(1===b.nodeType&&e.hasData(q)){
var n,c,f;
c=e._data(q);
var d=e._data(b,c),x=c.events;
if(x)for(n in delete d.handle,d.events={

},x){
c=0;
for(f=x[n].length;
c<f;
c++)e.event.add(b,n,x[n][c])
}d.data&&(d.data=e.extend({

},d.data))
}
}function t(q,b){
var n;
1===b.nodeType&&(b.clearAttributes&&b.clearAttributes(),b.mergeAttributes&&b.mergeAttributes(q),n=b.nodeName.toLowerCase(),"object"===n?(b.parentNode&&(b.outerHTML=q.outerHTML),e.support.html5Clone&&q.innerHTML&&!e.trim(b.innerHTML)&&
(b.innerHTML=q.innerHTML)):"input"===n&&tb.test(q.type)?(b.defaultChecked=b.checked=q.checked,b.value!==q.value&&(b.value=q.value)):"option"===n?b.selected=q.defaultSelected:"input"===n||"textarea"===n?b.defaultValue=q.defaultValue:"script"===n&&b.text!==q.text&&(b.text=q.text),b.removeAttribute(e.expando))
}function s(q){
return"undefined"!=typeof q.getElementsByTagName?q.getElementsByTagName("*"):"undefined"!=typeof q.querySelectorAll?q.querySelectorAll("*"):[]
}function B(q){
tb.test(q.type)&&(q.defaultChecked=
q.checked)
}function L(q,b){
if(b in q)return b;
for(var n=b.charAt(0).toUpperCase()+b.slice(1),c=b,e=ub.length;
e--;
)if(b=ub[e]+n,b in q)return b;
return c
}function I(q,b){
return q=b||q,"none"===e.css(q,"display")||!e.contains(q.ownerDocument,q)
}function F(q,b){
for(var n,c,f=[],d=0,x=q.length;
d<x;
d++)n=q[d],n.style&&(f[d]=e._data(n,"olddisplay"),b?(!f[d]&&"none"===n.style.display&&(n.style.display=""),""===n.style.display&&I(n)&&(f[d]=e._data(n,"olddisplay",vb(n.nodeName)))):(c=N(n,"display"),!f[d]&&
"none"!==c&&e._data(n,"olddisplay",c)));
for(d=0;
d<x;
d++)if(n=q[d],n.style&&(!b||"none"===n.style.display||""===n.style.display))n.style.display=b?f[d]||"":"none";
return q
}function A(q,b,n){
return(q=xc.exec(b))?Math.max(0,q[1]-(n||0))+(q[2]||"px"):b
}function wb(q,b,n,c){
b=n===(c?"border":"content")?4:"width"===b?1:0;
for(var d=0;
4>b;
b+=2)"margin"===n&&(d+=e.css(q,n+ba[b],!0)),c?("content"===n&&(d-=parseFloat(N(q,"padding"+ba[b]))||0),"margin"!==n&&(d-=parseFloat(N(q,"border"+ba[b]+"Width"))||0)):(d+=
parseFloat(N(q,"padding"+ba[b]))||0,"padding"!==n&&(d+=parseFloat(N(q,"border"+ba[b]+"Width"))||0));
return d
}function xb(q,b,n){
var c="width"===b?q.offsetWidth:q.offsetHeight,d=!0,f=e.support.boxSizing&&"border-box"===e.css(q,"boxSizing");
if(0>=c||null==c){
c=N(q,b);
if(0>c||null==c)c=q.style[b];
if(ua.test(c))return c;
d=f&&(e.support.boxSizingReliable||c===q.style[b]);
c=parseFloat(c)||0
}return c+wb(q,b,n||(f?"border":"content"),d)+"px"
}function vb(q){
if(Ta[q])return Ta[q];
var b=e("<"+q+">").appendTo(y.body),
n=b.css("display");
b.remove();
if("none"===n||""===n){
ia=y.body.appendChild(ia||e.extend(y.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!ja||!ia.createElement)ja=(ia.contentWindow||ia.contentDocument).document,ja.write("<!doctype html><html><body>"),ja.close();
b=ja.body.appendChild(ja.createElement(q));
n=N(b,"display");
y.body.removeChild(ia)
}return Ta[q]=n,n
}function Ua(q,b,n,c){
var d;
if(e.isArray(b))e.each(b,function(b,j){
n||yc.test(q)?c(q,j):Ua(q+"["+("object"==typeof j?b:"")+"]",
j,n,c)
});
else if(!n&&"object"===e.type(b))for(d in b)Ua(q+"["+d+"]",b[d],n,c);
else c(q,b)
}function yb(q){
return function(b,n){
"string"!=typeof b&&(n=b,b="*");
var c,d,f=b.toLowerCase().split(ca),x=0,g=f.length;
if(e.isFunction(n))for(;
x<g;
x++)c=f[x],(d=/^\+/.test(c))&&(c=c.substr(1)||"*"),c=q[c]=q[c]||[],c[d?"unshift":"push"](n)
}
}function va(q,b,n,e,d,f){
d=d||b.dataTypes[0];
f=f||{

};
f[d]=!0;
var x;
d=q[d];
for(var g=0,l=d?d.length:0,m=q===Va;
g<l&&(m||!x);
g++)x=d[g](b,n,e),"string"==typeof x&&(!m||f[x]?
x=c:(b.dataTypes.unshift(x),x=va(q,b,n,e,x,f)));
return(m||!x)&&!f["*"]&&(x=va(q,b,n,e,"*",f)),x
}function zb(q,b){
var n,oa,d=e.ajaxSettings.flatOptions||{

};
for(n in b)b[n]!==c&&((d[n]?q:oa||(oa={

}))[n]=b[n]);
oa&&e.extend(!0,q,oa)
}function Ab(){
try{
return new b.XMLHttpRequest
}catch(q){

}
}function Bb(){
return setTimeout(function(){
wa=c
},0),wa=e.now()
}function Cb(q,b,n){
var c,d=0,f=xa.length,x=e.Deferred().always(function(){
delete g.elem
}),g=function(){
for(var b=wa||Bb(),b=Math.max(0,l.startTime+l.duration-
b),j=1-(b/l.duration||0),n=0,c=l.tweens.length;
n<c;
n++)l.tweens[n].run(j);
return x.notifyWith(q,[l,j,b]),1>j&&c?b:(x.resolveWith(q,[l]),!1)
},l=x.promise({
elem:q,props:e.extend({

},b),opts:e.extend(!0,{
specialEasing:{

}
},n),originalProperties:b,originalOptions:n,startTime:wa||Bb(),duration:n.duration,tweens:[],createTween:function(b,j){
var n=e.Tween(q,l.opts,b,j,l.opts.specialEasing[b]||l.opts.easing);
return l.tweens.push(n),n
},stop:function(b){
for(var j=0,n=b?l.tweens.length:0;
j<n;
j++)l.tweens[j].run(1);

return b?x.resolveWith(q,[l,b]):x.rejectWith(q,[l,b]),this
}
});
b=l.props;
n=l.opts.specialEasing;
var m,p,z,t;
for(c in b)if(m=e.camelCase(c),p=n[m],z=b[c],e.isArray(z)&&(p=z[1],z=b[c]=z[0]),c!==m&&(b[m]=z,delete b[c]),(t=e.cssHooks[m])&&"expand"in t)for(c in z=t.expand(z),delete b[m],z)c in b||(b[c]=z[c],n[c]=p);
else n[m]=p;
for(;
d<f;
d++)if(c=xa[d].call(l,q,b,l.opts))return c;
var u=l;
e.each(b,function(b,q){
for(var j=(pa[b]||[]).concat(pa["*"]),n=0,c=j.length;
n<c&&!j[n].call(u,b,q);
n++);

});
return e.isFunction(l.opts.start)&&
l.opts.start.call(q,l),e.fx.timer(e.extend(g,{
anim:l,queue:l.opts.queue,elem:q
})),l.progress(l.opts.progress).done(l.opts.done,l.opts.complete).fail(l.opts.fail).always(l.opts.always)
}function M(b,j,n,c,e){
return new M.prototype.init(b,j,n,c,e)
}function ya(b,j){
var n,c={
height:b
},e=0;
for(j=j?1:0;
4>e;
e+=2-j)n=ba[e],c["margin"+n]=c["padding"+n]=b;
return j&&(c.opacity=c.width=b),c
}function Db(b){
return e.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var Eb,za,y=b.document,Ac=b.location,
Bc=b.navigator,Cc=b.jQuery,Dc=b.$,Fb=Array.prototype.push,X=Array.prototype.slice,Gb=Array.prototype.indexOf,Ec=Object.prototype.toString,Wa=Object.prototype.hasOwnProperty,Xa=String.prototype.trim,e=function(b,j){
return new e.fn.init(b,j,Eb)
},Aa=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Fc=/\S/,ca=/\s+/,Gc=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Hc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Hb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Ic=/^[\],:{

}\s]*$/,Jc=/(?:^|:|,)(?:\s*\[)+/g,Kc=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,
Lc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,Mc=/^-ms-/,Nc=/-([\da-z])/gi,Oc=function(b,j){
return(j+"").toUpperCase()
},Ba=function(){
y.addEventListener?(y.removeEventListener("DOMContentLoaded",Ba,!1),e.ready()):"complete"===y.readyState&&(y.detachEvent("onreadystatechange",Ba),e.ready())
},Ib={

};
e.fn=e.prototype={
constructor:e,init:function(b,j,n){
var d,f;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&
">"===b.charAt(b.length-1)&&3<=b.length?d=[null,b,null]:d=Hc.exec(b);
if(d&&(d[1]||!j)){
if(d[1])return j=j instanceof e?j[0]:j,f=j&&j.nodeType?j.ownerDocument||j:y,b=e.parseHTML(d[1],f,!0),Hb.test(d[1])&&e.isPlainObject(j)&&this.attr.call(b,j,!0),e.merge(this,b);
if((j=y.getElementById(d[2]))&&j.parentNode){
if(j.id!==d[2])return n.find(b);
this.length=1;
this[0]=j
}return this.context=y,this.selector=b,this
}return!j||j.jquery?(j||n).find(b):this.constructor(j).find(b)
}return e.isFunction(b)?n.ready(b):
(b.selector!==c&&(this.selector=b.selector,this.context=b.context),e.makeArray(b,this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return X.call(this)
},get:function(b){
return null==b?this.toArray():0>b?this[this.length+b]:this[b]
},pushStack:function(b,j,n){
b=e.merge(this.constructor(),b);
return b.prevObject=this,b.context=this.context,"find"===j?b.selector=this.selector+(this.selector?" ":"")+n:j&&(b.selector=this.selector+"."+j+"("+n+")"),b
},each:function(b,
j){
return e.each(this,b,j)
},ready:function(b){
return e.ready.promise().done(b),this
},eq:function(b){
return b=+b,-1===b?this.slice(b):this.slice(b,b+1)
},first:function(){
return this.eq(0)
},last:function(){
return this.eq(-1)
},slice:function(){
return this.pushStack(X.apply(this,arguments),"slice",X.call(arguments).join(","))
},map:function(b){
return this.pushStack(e.map(this,function(j,n){
return b.call(j,n,j)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Fb,sort:[].sort,splice:[].splice
};

e.fn.init.prototype=e.fn;
e.extend=e.fn.extend=function(){
var b,j,n,d,f,g,x=arguments[0]||{

},l=1,m=arguments.length,p=!1;
"boolean"==typeof x&&(p=x,x=arguments[1]||{

},l=2);
"object"!=typeof x&&!e.isFunction(x)&&(x={

});
for(m===l&&(x=this,--l);
l<m;
l++)if(null!=(b=arguments[l]))for(j in b)n=x[j],d=b[j],x!==d&&(p&&d&&(e.isPlainObject(d)||(f=e.isArray(d)))?(f?(f=!1,g=n&&e.isArray(n)?n:[]):g=n&&e.isPlainObject(n)?n:{

},x[j]=e.extend(p,g,d)):d!==c&&(x[j]=d));
return x
};
e.extend({
noConflict:function(q){
return b.$===
e&&(b.$=Dc),q&&b.jQuery===e&&(b.jQuery=Cc),e
},isReady:!1,readyWait:1,holdReady:function(b){
b?e.readyWait++:e.ready(!0)
},ready:function(b){
if(!(!0===b?--e.readyWait:e.isReady)){
if(!y.body)return setTimeout(e.ready,1);
e.isReady=!0;
!0!==b&&0<--e.readyWait||(za.resolveWith(y,[e]),e.fn.trigger&&e(y).trigger("ready").off("ready"))
}
},isFunction:function(b){
return"function"===e.type(b)
},isArray:Array.isArray||function(b){
return"array"===e.type(b)
},isWindow:function(b){
return null!=b&&b==b.window
},isNumeric:function(b){
return!isNaN(parseFloat(b))&&
isFinite(b)
},type:function(b){
return null==b?String(b):Ib[Ec.call(b)]||"object"
},isPlainObject:function(b){
if(!b||"object"!==e.type(b)||b.nodeType||e.isWindow(b))return!1;
try{
if(b.constructor&&!Wa.call(b,"constructor")&&!Wa.call(b.constructor.prototype,"isPrototypeOf"))return!1
}catch(j){
return!1
}for(var n in b);
return n===c||Wa.call(b,n)
},isEmptyObject:function(b){
for(var j in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,j,n){
var c;
return!b||"string"!=typeof b?null:
("boolean"==typeof j&&(n=j,j=0),j=j||y,(c=Hb.exec(b))?[j.createElement(c[1])]:(c=e.buildFragment([b],j,n?null:[]),e.merge([],(c.cacheable?e.clone(c.fragment):c.fragment).childNodes)))
},parseJSON:function(q){
if(!q||"string"!=typeof q)return null;
q=e.trim(q);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(q);
if(Ic.test(q.replace(Kc,"@").replace(Lc,"]").replace(Jc,"")))return(new Function("return "+q))();
e.error("Invalid JSON: "+q)
},parseXML:function(q){
var j,n;
if(!q||"string"!=typeof q)return null;
try{
b.DOMParser?
(n=new DOMParser,j=n.parseFromString(q,"text/xml")):(j=new ActiveXObject("Microsoft.XMLDOM"),j.async="false",j.loadXML(q))
}catch(d){
j=c
}return(!j||!j.documentElement||j.getElementsByTagName("parsererror").length)&&e.error("Invalid XML: "+q),j
},noop:function(){

},globalEval:function(q){
q&&Fc.test(q)&&(b.execScript||function(q){
b.eval.call(b,q)
})(q)
},camelCase:function(b){
return b.replace(Mc,"ms-").replace(Nc,Oc)
},nodeName:function(b,j){
return b.nodeName&&b.nodeName.toLowerCase()===j.toLowerCase()
},
each:function(b,j,n){
var d,f=0,g=b.length,x=g===c||e.isFunction(b);
if(n)if(x)for(d in b){
if(!1===j.apply(b[d],n))break
}else for(;
f<g&&!1!==j.apply(b[f++],n);
);
else if(x)for(d in b){
if(!1===j.call(b[d],d,b[d]))break
}else for(;
f<g&&!1!==j.call(b[f],f,b[f++]);
);
return b
},trim:Xa&&!Xa.call("\ufeff\u00a0")?function(b){
return null==b?"":Xa.call(b)
}:function(b){
return null==b?"":(b+"").replace(Gc,"")
},makeArray:function(b,j){
var n,c=j||[];
return null!=b&&(n=e.type(b),null==b.length||"string"===n||"function"===
n||"regexp"===n||e.isWindow(b)?Fb.call(c,b):e.merge(c,b)),c
},inArray:function(b,j,n){
var c;
if(j){
if(Gb)return Gb.call(j,b,n);
c=j.length;
for(n=n?0>n?Math.max(0,c+n):n:0;
n<c;
n++)if(n in j&&j[n]===b)return n
}return-1
},merge:function(b,j){
var n=j.length,e=b.length,d=0;
if("number"==typeof n)for(;
d<n;
d++)b[e++]=j[d];
else for(;
j[d]!==c;
)b[e++]=j[d++];
return b.length=e,b
},grep:function(b,j,n){
var c,e=[],d=0,f=b.length;
for(n=!!n;
d<f;
d++)c=!!j(b[d],d),n!==c&&e.push(b[d]);
return e
},map:function(b,j,n){
var d,
f,g=[],x=0,l=b.length;
if(b instanceof e||l!==c&&"number"==typeof l&&(0<l&&b[0]&&b[l-1]||0===l||e.isArray(b)))for(;
x<l;
x++)d=j(b[x],x,n),null!=d&&(g[g.length]=d);
else for(f in b)d=j(b[f],f,n),null!=d&&(g[g.length]=d);
return g.concat.apply([],g)
},guid:1,proxy:function(b,j){
var n,d,f;
return"string"==typeof j&&(n=b[j],j=b,b=n),e.isFunction(b)?(d=X.call(arguments,2),f=function(){
return b.apply(j,d.concat(X.call(arguments)))
},f.guid=b.guid=b.guid||e.guid++,f):c
},access:function(b,j,n,d,f,g,x){
var l,m=null==
n,p=0,t=b.length;
if(n&&"object"==typeof n){
for(p in n)e.access(b,j,p,n[p],1,g,d);
f=1
}else if(d!==c){
l=x===c&&e.isFunction(d);
m&&(l?(l=j,j=function(b,q,j){
return l.call(e(b),j)
}):(j.call(b,d),j=null));
if(j)for(;
p<t;
p++)j(b[p],n,l?d.call(b[p],p,j(b[p],n)):d,x);
f=1
}return f?b:m?j.call(b):t?j(b[0],n):g
},now:function(){
return(new Date).getTime()
}
});
e.ready.promise=function(q){
if(!za)if(za=e.Deferred(),"complete"===y.readyState)setTimeout(e.ready,1);
else if(y.addEventListener)y.addEventListener("DOMContentLoaded",
Ba,!1),b.addEventListener("load",e.ready,!1);
else{
y.attachEvent("onreadystatechange",Ba);
b.attachEvent("onload",e.ready);
var j=!1;
try{
j=null==b.frameElement&&y.documentElement
}catch(n){

}j&&j.doScroll&&function vc(){
if(!e.isReady){
try{
j.doScroll("left")
}catch(b){
return setTimeout(vc,50)
}e.ready()
}
}()
}return za.promise(q)
};
e.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,j){
Ib["[object "+j+"]"]=j.toLowerCase()
});
Eb=e(y);
var Jb={

};
e.Callbacks=function(b){
var j;
if("string"==
typeof b){
if(!(j=Jb[b])){
j=b;
var n=Jb[j]={

};
j=(e.each(j.split(ca),function(b,q){
n[q]=!0
}),n)
}
}else j=e.extend({

},b);
b=j;
var d,f,g,x,l,p,m=[],t=!b.once&&[],z=function(j){
d=b.memory&&j;
f=!0;
p=x||0;
x=0;
l=m.length;
for(g=!0;
m&&p<l;
p++)if(!1===m[p].apply(j[0],j[1])&&b.stopOnFalse){
d=!1;
break
}g=!1;
m&&(t?t.length&&z(t.shift()):d?m=[]:u.disable())
},u={
add:function(){
if(m){
var j=m.length;
(function zc(j){
e.each(j,function(j,n){
var c=e.type(n);
"function"===c&&(!b.unique||!u.has(n))?m.push(n):n&&n.length&&"string"!==
c&&zc(n)
})
})(arguments);
g?l=m.length:d&&(x=j,z(d))
}return this
},remove:function(){
return m&&e.each(arguments,function(b,q){
for(var j;
-1<(j=e.inArray(q,m,j));
)m.splice(j,1),g&&(j<=l&&l--,j<=p&&p--)
}),this
},has:function(b){
return-1<e.inArray(b,m)
},empty:function(){
return m=[],this
},disable:function(){
return m=t=d=c,this
},disabled:function(){
return!m
},lock:function(){
return t=c,d||u.disable(),this
},locked:function(){
return!t
},fireWith:function(b,q){
return q=q||[],q=[b,q.slice?q.slice():q],m&&(!f||t)&&
(g?t.push(q):z(q)),this
},fire:function(){
return u.fireWith(this,arguments),this
},fired:function(){
return!!f
}
};
return u
};
e.extend({
Deferred:function(b){
var j=[["resolve","done",e.Callbacks("once memory"),"resolved"],["reject","fail",e.Callbacks("once memory"),"rejected"],["notify","progress",e.Callbacks("memory")]],n="pending",c={
state:function(){
return n
},always:function(){
return d.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return e.Deferred(function(q){
e.each(j,function(j,
n){
var c=n[0],f=b[j];
d[n[1]](e.isFunction(f)?function(){
var b=f.apply(this,arguments);
b&&e.isFunction(b.promise)?b.promise().done(q.resolve).fail(q.reject).progress(q.notify):q[c+"With"](this===d?q:this,[b])
}:q[c])
});
b=null
}).promise()
},promise:function(b){
return null!=b?e.extend(b,c):c
}
},d={

};
return c.pipe=c.then,e.each(j,function(b,q){
var e=q[2],f=q[3];
c[q[1]]=e.add;
f&&e.add(function(){
n=f
},j[b^1][2].disable,j[2][2].lock);
d[q[0]]=e.fire;
d[q[0]+"With"]=e.fireWith
}),c.promise(d),b&&b.call(d,d),d
},
when:function(b){
var j=0,n=X.call(arguments),c=n.length,d=1!==c||b&&e.isFunction(b.promise)?c:0,f=1===d?b:e.Deferred(),g=function(b,q,j){
return function(c){
q[b]=this;
j[b]=1<arguments.length?X.call(arguments):c;
j===l?f.notifyWith(q,j):--d||f.resolveWith(q,j)
}
},l,m,p;
if(1<c){
l=Array(c);
m=Array(c);
for(p=Array(c);
j<c;
j++)n[j]&&e.isFunction(n[j].promise)?n[j].promise().done(g(j,p,n)).fail(f.reject).progress(g(j,m,l)):--d
}return d||f.resolveWith(p,n),f.promise()
}
});
var Pc=e,Ya,G,Ca,da,Da,Ea,O,ea,Fa,Za,
qa,Kb,D=y.createElement("div");
D.setAttribute("className","t");
D.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";
Ca=D.getElementsByTagName("*");
da=D.getElementsByTagName("a")[0];
da.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Ca||!Ca.length)Ya={

};
else{
Da=y.createElement("select");
Ea=Da.appendChild(y.createElement("option"));
O=D.getElementsByTagName("input")[0];
G={
leadingWhitespace:3===D.firstChild.nodeType,tbody:!D.getElementsByTagName("tbody").length,htmlSerialize:!!D.getElementsByTagName("link").length,
style:/top/.test(da.getAttribute("style")),hrefNormalized:"/a"===da.getAttribute("href"),opacity:/^0.5/.test(da.style.opacity),cssFloat:!!da.style.cssFloat,checkOn:"on"===O.value,optSelected:Ea.selected,getSetAttribute:"t"!==D.className,enctype:!!y.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==y.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===y.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
O.checked=!0;
G.noCloneChecked=O.cloneNode(!0).checked;
Da.disabled=!0;
G.optDisabled=!Ea.disabled;
try{
delete D.test
}catch(Rd){
G.deleteExpando=!1
}!D.addEventListener&&D.attachEvent&&D.fireEvent&&(D.attachEvent("onclick",Kb=function(){
G.noCloneEvent=!1
}),D.cloneNode(!0).fireEvent("onclick"),D.detachEvent("onclick",Kb));
O=y.createElement("input");
O.value="t";
O.setAttribute("type","radio");
G.radioValue="t"===O.value;
O.setAttribute("checked",
"checked");
O.setAttribute("name","t");
D.appendChild(O);
ea=y.createDocumentFragment();
ea.appendChild(D.lastChild);
G.checkClone=ea.cloneNode(!0).cloneNode(!0).lastChild.checked;
G.appendChecked=O.checked;
ea.removeChild(O);
ea.appendChild(D);
if(D.attachEvent)for(Za in{
submit:!0,change:!0,focusin:!0
})Fa="on"+Za,(qa=Fa in D)||(D.setAttribute(Fa,"return;
"),qa="function"==typeof D[Fa]),G[Za+"Bubbles"]=qa;
Ya=(e(function(){
var q,j,c,e,d=y.getElementsByTagName("body")[0];
d&&(q=y.createElement("div"),q.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",d.insertBefore(q,d.firstChild),j=y.createElement("div"),q.appendChild(j),j.innerHTML="<table><tr><td></td><td>t</td></tr></table>",c=j.getElementsByTagName("td"),c[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",qa=0===c[0].offsetHeight,c[0].style.display="",c[1].style.display="none",G.reliableHiddenOffsets=qa&&0===c[0].offsetHeight,j.innerHTML="",j.style.cssText="box-sizing:border-box;
-moz-box-sizing:border-box;
-webkit-box-sizing:border-box;
padding:1px;
border:1px;
display:block;
width:4px;
margin-top:1%;
position:absolute;
top:1%;
",
G.boxSizing=4===j.offsetWidth,G.doesNotIncludeMarginInBodyOffset=1!==d.offsetTop,b.getComputedStyle&&(G.pixelPosition="1%"!==(b.getComputedStyle(j,null)||{

}).top,G.boxSizingReliable="4px"===(b.getComputedStyle(j,null)||{
width:"4px"
}).width,e=y.createElement("div"),e.style.cssText=j.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",e.style.marginRight=e.style.width="0",j.style.width="1px",j.appendChild(e),G.reliableMarginRight=!parseFloat((b.getComputedStyle(e,null)||{

}).marginRight)),
"undefined"!=typeof j.style.zoom&&(j.innerHTML="",j.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",G.inlineBlockNeedsLayout=3===j.offsetWidth,j.style.display="block",j.style.overflow="visible",j.innerHTML="<div></div>",j.firstChild.style.width="5px",G.shrinkWrapBlocks=3!==j.offsetWidth,q.style.zoom=1),d.removeChild(q))
}),ea.removeChild(D),Ca=da=Da=Ea=O=ea=D=null,G)
}Pc.support=Ya;
var uc=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,tc=/([A-Z])/g;

e.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(e.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(b){
return b=b.nodeType?e.cache[b[e.expando]]:b[e.expando],!!b&&!g(b)
},data:function(b,j,n,d){
if(e.acceptData(b)){
var f,g,x=e.expando,l="string"==typeof j,m=b.nodeType,p=m?e.cache:b,t=m?b[x]:b[x]&&x;
if(t&&p[t]&&(d||p[t].data)||!(l&&n===c)){
t||(m?b[x]=t=e.deletedIds.pop()||e.guid++:t=x);
p[t]||(p[t]={

},
m||(p[t].toJSON=e.noop));
if("object"==typeof j||"function"==typeof j)d?p[t]=e.extend(p[t],j):p[t].data=e.extend(p[t].data,j);
return f=p[t],d||(f.data||(f.data={

}),f=f.data),n!==c&&(f[e.camelCase(j)]=n),l?(g=f[j],null==g&&(g=f[e.camelCase(j)])):g=f,g
}
}
},removeData:function(b,j,c){
if(e.acceptData(b)){
var d,f,l,x=b.nodeType,m=x?e.cache:b,p=x?b[e.expando]:e.expando;
if(m[p]){
if(j&&(d=c?m[p]:m[p].data)){
e.isArray(j)||(j in d?j=[j]:(j=e.camelCase(j),j in d?j=[j]:j=j.split(" ")));
f=0;
for(l=j.length;
f<l;
f++)delete d[j[f]];

if(!(c?g:e.isEmptyObject)(d))return
}if(c||!(delete m[p].data,!g(m[p])))x?e.cleanData([b],!0):e.support.deleteExpando||m!=m.window?delete m[p]:m[p]=null
}
}
},_data:function(b,j,c){
return e.data(b,j,c,!0)
},acceptData:function(b){
var j=b.nodeName&&e.noData[b.nodeName.toLowerCase()];
return!j||!0!==j&&b.getAttribute("classid")===j
}
});
e.fn.extend({
data:function(b,j){
var n,f,g,l,x,m=this[0],p=0,t=null;
if(b===c){
if(this.length&&(t=e.data(m),1===m.nodeType&&!e._data(m,"parsedAttrs"))){
g=m.attributes;
for(x=g.length;
p<
x;
p++)l=g[p].name,l.indexOf("data-")||(l=e.camelCase(l.substring(5)),d(m,l,t[l]));
e._data(m,"parsedAttrs",!0)
}return t
}return"object"==typeof b?this.each(function(){
e.data(this,b)
}):(n=b.split(".",2),n[1]=n[1]?"."+n[1]:"",f=n[1]+"!",e.access(this,function(j){
if(j===c)return t=this.triggerHandler("getData"+f,[n[0]]),t===c&&m&&(t=e.data(m,b),t=d(m,b,t)),t===c&&n[1]?this.data(n[0]):t;
n[1]=j;
this.each(function(){
var c=e(this);
c.triggerHandler("setData"+f,n);
e.data(this,b,j);
c.triggerHandler("changeData"+
f,n)
})
},null,j,1<arguments.length,null,!1))
},removeData:function(b){
return this.each(function(){
e.removeData(this,b)
})
}
});
e.extend({
queue:function(b,j,c){
var d;
if(b)return j=(j||"fx")+"queue",d=e._data(b,j),c&&(!d||e.isArray(c)?d=e._data(b,j,e.makeArray(c)):d.push(c)),d||[]
},dequeue:function(b,j){
j=j||"fx";
var c=e.queue(b,j),d=c.length,f=c.shift(),g=e._queueHooks(b,j),x=function(){
e.dequeue(b,j)
};
"inprogress"===f&&(f=c.shift(),d--);
f&&("fx"===j&&c.unshift("inprogress"),delete g.stop,f.call(b,x,g));

!d&&g&&g.empty.fire()
},_queueHooks:function(b,j){
var c=j+"queueHooks";
return e._data(b,c)||e._data(b,c,{
empty:e.Callbacks("once memory").add(function(){
e.removeData(b,j+"queue",!0);
e.removeData(b,c,!0)
})
})
}
});
e.fn.extend({
queue:function(b,j){
var n=2;
return"string"!=typeof b&&(j=b,b="fx",n--),arguments.length<n?e.queue(this[0],b):j===c?this:this.each(function(){
var c=e.queue(this,b,j);
e._queueHooks(this,b);
"fx"===b&&"inprogress"!==c[0]&&e.dequeue(this,b)
})
},dequeue:function(b){
return this.each(function(){
e.dequeue(this,
b)
})
},delay:function(b,j){
return b=e.fx?e.fx.speeds[b]||b:b,j=j||"fx",this.queue(j,function(j,c){
var e=setTimeout(j,b);
c.stop=function(){
clearTimeout(e)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,j){
var n,d=1,f=e.Deferred(),g=this,x=this.length,l=function(){
--d||f.resolveWith(g,[g])
};
"string"!=typeof b&&(j=b,b=c);
for(b=b||"fx";
x--;
)(n=e._data(g[x],b+"queueHooks"))&&n.empty&&(d++,n.empty.add(l));
return l(),f.promise(j)
}
});
var Y,Lb,Mb,Nb=/[\t\r\n]/g,Qc=/\r/g,Rc=/^(?:button|input)$/i,
Sc=/^(?:button|input|object|select|textarea)$/i,Tc=/^a(?:rea|)$/i,Ob=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Pb=e.support.getSetAttribute;
e.fn.extend({
attr:function(b,j){
return e.access(this,e.attr,b,j,1<arguments.length)
},removeAttr:function(b){
return this.each(function(){
e.removeAttr(this,b)
})
},prop:function(b,j){
return e.access(this,e.prop,b,j,1<arguments.length)
},removeProp:function(b){
return b=e.propFix[b]||
b,this.each(function(){
try{
this[b]=c,delete this[b]
}catch(j){

}
})
},addClass:function(b){
var j,c,d,f,g,x,l;
if(e.isFunction(b))return this.each(function(j){
e(this).addClass(b.call(this,j,this.className))
});
if(b&&"string"==typeof b){
j=b.split(ca);
c=0;
for(d=this.length;
c<d;
c++)if(f=this[c],1===f.nodeType)if(!f.className&&1===j.length)f.className=b;
else{
g=" "+f.className+" ";
x=0;
for(l=j.length;
x<l;
x++)0>g.indexOf(" "+j[x]+" ")&&(g+=j[x]+" ");
f.className=e.trim(g)
}
}return this
},removeClass:function(b){
var j,
n,d,f,g,x,l;
if(e.isFunction(b))return this.each(function(j){
e(this).removeClass(b.call(this,j,this.className))
});
if(b&&"string"==typeof b||b===c){
j=(b||"").split(ca);
x=0;
for(l=this.length;
x<l;
x++)if(d=this[x],1===d.nodeType&&d.className){
n=(" "+d.className+" ").replace(Nb," ");
f=0;
for(g=j.length;
f<g;
f++)for(;
0<=n.indexOf(" "+j[f]+" ");
)n=n.replace(" "+j[f]+" "," ");
d.className=b?e.trim(n):""
}
}return this
},toggleClass:function(b,j){
var c=typeof b,d="boolean"==typeof j;
return e.isFunction(b)?this.each(function(c){
e(this).toggleClass(b.call(this,
c,this.className,j),j)
}):this.each(function(){
if("string"===c)for(var f,g=0,x=e(this),l=j,m=b.split(ca);
f=m[g++];
)l=d?l:!x.hasClass(f),x[l?"addClass":"removeClass"](f);
else if("undefined"===c||"boolean"===c)this.className&&e._data(this,"__className__",this.className),this.className=this.className||!1===b?"":e._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var j=0,c=this.length;
j<c;
j++)if(1===this[j].nodeType&&0<=(" "+this[j].className+" ").replace(Nb," ").indexOf(b))return!0;

return!1
},val:function(b){
var j,n,d,f=this[0];
if(arguments.length)return d=e.isFunction(b),this.each(function(n){
var f,g=e(this);
if(1===this.nodeType&&(d?f=b.call(this,n,g.val()):f=b,null==f?f="":"number"==typeof f?f+="":e.isArray(f)&&(f=e.map(f,function(b){
return null==b?"":b+""
})),j=e.valHooks[this.type]||e.valHooks[this.nodeName.toLowerCase()],!j||!("set"in j)||j.set(this,f,"value")===c))this.value=f
});
if(f)return j=e.valHooks[f.type]||e.valHooks[f.nodeName.toLowerCase()],j&&"get"in j&&(n=j.get(f,
"value"))!==c?n:(n=f.value,"string"==typeof n?n.replace(Qc,""):null==n?"":n)
}
});
e.extend({
valHooks:{
option:{
get:function(b){
var j=b.attributes.value;
return!j||j.specified?b.value:b.text
}
},select:{
get:function(b){
var j,c,d=b.selectedIndex,f=[],g=b.options,x="select-one"===b.type;
if(0>d)return null;
b=x?d:0;
for(c=x?d+1:g.length;
b<c;
b++)if(j=g[b],j.selected&&(e.support.optDisabled?!j.disabled:null===j.getAttribute("disabled"))&&(!j.parentNode.disabled||!e.nodeName(j.parentNode,"optgroup"))){
j=e(j).val();

if(x)return j;
f.push(j)
}return x&&!f.length&&g.length?e(g[d]).val():f
},set:function(b,j){
var c=e.makeArray(j);
return e(b).find("option").each(function(){
this.selected=0<=e.inArray(e(this).val(),c)
}),c.length||(b.selectedIndex=-1),c
}
}
},attrFn:{

},attr:function(b,j,n,d){
var f,g,x=b.nodeType;
if(b&&!(3===x||8===x||2===x)){
if(d&&e.isFunction(e.fn[j]))return e(b)[j](n);
if("undefined"==typeof b.getAttribute)return e.prop(b,j,n);
(d=1!==x||!e.isXMLDoc(b))&&(j=j.toLowerCase(),g=e.attrHooks[j]||(Ob.test(j)?Lb:
Y));
if(n!==c){
if(null===n){
e.removeAttr(b,j);
return
}return g&&"set"in g&&d&&(f=g.set(b,n,j))!==c?f:(b.setAttribute(j,n+""),n)
}return g&&"get"in g&&d&&null!==(f=g.get(b,j))?f:(f=b.getAttribute(j),null===f?c:f)
}
},removeAttr:function(b,j){
var c,d,f,g,x=0;
if(j&&1===b.nodeType)for(d=j.split(ca);
x<d.length;
x++)(f=d[x])&&(c=e.propFix[f]||f,g=Ob.test(f),g||e.attr(b,f,""),b.removeAttribute(Pb?f:c),g&&c in b&&(b[c]=!1))
},attrHooks:{
type:{
set:function(b,j){
if(Rc.test(b.nodeName)&&b.parentNode)e.error("type property can't be changed");

else if(!e.support.radioValue&&"radio"===j&&e.nodeName(b,"input")){
var c=b.value;
return b.setAttribute("type",j),c&&(b.value=c),j
}
}
},value:{
get:function(b,j){
return Y&&e.nodeName(b,"button")?Y.get(b,j):j in b?b.value:null
},set:function(b,j,c){
if(Y&&e.nodeName(b,"button"))return Y.set(b,j,c);
b.value=j
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",usemap:"useMap",
frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,j,n){
var d,f,g,x=b.nodeType;
if(b&&!(3===x||8===x||2===x))return g=1!==x||!e.isXMLDoc(b),g&&(j=e.propFix[j]||j,f=e.propHooks[j]),n!==c?f&&"set"in f&&(d=f.set(b,n,j))!==c?d:b[j]=n:f&&"get"in f&&null!==(d=f.get(b,j))?d:b[j]
},propHooks:{
tabIndex:{
get:function(b){
var j=b.getAttributeNode("tabindex");
return j&&j.specified?parseInt(j.value,10):Sc.test(b.nodeName)||Tc.test(b.nodeName)&&b.href?0:c
}
}
}
});
Lb={
get:function(b,j){
var n,
d=e.prop(b,j);
return!0===d||"boolean"!=typeof d&&(n=b.getAttributeNode(j))&&!1!==n.nodeValue?j.toLowerCase():c
},set:function(b,j,c){
var d;
return!1===j?e.removeAttr(b,c):(d=e.propFix[c]||c,d in b&&(b[d]=!0),b.setAttribute(c,c.toLowerCase())),c
}
};
Pb||(Mb={
name:!0,id:!0,coords:!0
},Y=e.valHooks.button={
get:function(b,j){
var n;
return n=b.getAttributeNode(j),n&&(Mb[j]?""!==n.value:n.specified)?n.value:c
},set:function(b,j,c){
var e=b.getAttributeNode(c);
return e||(e=y.createAttribute(c),b.setAttributeNode(e)),
e.value=j+""
}
},e.each(["width","height"],function(b,j){
e.attrHooks[j]=e.extend(e.attrHooks[j],{
set:function(b,q){
if(""===q)return b.setAttribute(j,"auto"),q
}
})
}),e.attrHooks.contenteditable={
get:Y.get,set:function(b,j,c){
""===j&&(j="false");
Y.set(b,j,c)
}
});
e.support.hrefNormalized||e.each(["href","src","width","height"],function(b,j){
e.attrHooks[j]=e.extend(e.attrHooks[j],{
get:function(b){
b=b.getAttribute(j,2);
return null===b?c:b
}
})
});
e.support.style||(e.attrHooks.style={
get:function(b){
return b.style.cssText.toLowerCase()||
c
},set:function(b,j){
return b.style.cssText=j+""
}
});
e.support.optSelected||(e.propHooks.selected=e.extend(e.propHooks.selected,{
get:function(b){
b=b.parentNode;
return b&&(b.selectedIndex,b.parentNode&&b.parentNode.selectedIndex),null
}
}));
e.support.enctype||(e.propFix.enctype="encoding");
e.support.checkOn||e.each(["radio","checkbox"],function(){
e.valHooks[this]={
get:function(b){
return null===b.getAttribute("value")?"on":b.value
}
}
});
e.each(["radio","checkbox"],function(){
e.valHooks[this]=e.extend(e.valHooks[this],
{
set:function(b,j){
if(e.isArray(j))return b.checked=0<=e.inArray(e(b).val(),j)
}
})
});
var $a=/^(?:textarea|input|select)$/i,Qb=/^([^\.]*|)(?:\.(.+)|)$/,Uc=/(?:^|\s)hover(\.\S+|)\b/,Vc=/^key/,Wc=/^(?:mouse|contextmenu)|click/,Rb=/^(?:focusinfocus|focusoutblur)$/,Sb=function(b){
return e.event.special.hover?b:b.replace(Uc,"mouseenter$1 mouseleave$1")
};
e.event={
add:function(b,j,n,d,f){
var g,x,l,m,p,t,z,u,r;
if(!(3===b.nodeType||8===b.nodeType||!j||!n||!(g=e._data(b)))){
n.handler&&(z=n,n=z.handler,f=z.selector);

n.guid||(n.guid=e.guid++);
(l=g.events)||(g.events=l={

});
(x=g.handle)||(g.handle=x=function(b){
return"undefined"!=typeof e&&(!b||e.event.triggered!==b.type)?e.event.dispatch.apply(x.elem,arguments):c
},x.elem=b);
j=e.trim(Sb(j)).split(" ");
for(g=0;
g<j.length;
g++){
m=Qb.exec(j[g])||[];
p=m[1];
t=(m[2]||"").split(".").sort();
r=e.event.special[p]||{

};
p=(f?r.delegateType:r.bindType)||p;
r=e.event.special[p]||{

};
m=e.extend({
type:p,origType:m[1],data:d,handler:n,guid:n.guid,selector:f,needsContext:f&&e.expr.match.needsContext.test(f),
namespace:t.join(".")
},z);
u=l[p];
if(!u&&(u=l[p]=[],u.delegateCount=0,!r.setup||!1===r.setup.call(b,d,t,x)))b.addEventListener?b.addEventListener(p,x,!1):b.attachEvent&&b.attachEvent("on"+p,x);
r.add&&(r.add.call(b,m),m.handler.guid||(m.handler.guid=n.guid));
f?u.splice(u.delegateCount++,0,m):u.push(m);
e.event.global[p]=!0
}b=null
}
},global:{

},remove:function(b,j,c,d,f){
var g,x,l,m,p,t,u,r,v,s,B=e.hasData(b)&&e._data(b);
if(B&&(u=B.events)){
j=e.trim(Sb(j||"")).split(" ");
for(g=0;
g<j.length;
g++)if(x=Qb.exec(j[g])||
[],l=m=x[1],x=x[2],l){
r=e.event.special[l]||{

};
l=(d?r.delegateType:r.bindType)||l;
v=u[l]||[];
p=v.length;
x=x?RegExp("(^|\\.)"+x.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(t=0;
t<v.length;
t++)s=v[t],(f||m===s.origType)&&(!c||c.guid===s.guid)&&(!x||x.test(s.namespace))&&(!d||d===s.selector||"**"===d&&s.selector)&&(v.splice(t--,1),s.selector&&v.delegateCount--,r.remove&&r.remove.call(b,s));
0===v.length&&p!==v.length&&((!r.teardown||!1===r.teardown.call(b,x,B.handle))&&e.removeEvent(b,
l,B.handle),delete u[l])
}else for(l in u)e.event.remove(b,l+j[g],c,d,!0);
e.isEmptyObject(u)&&(delete B.handle,e.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(q,j,n,d){
if(!n||3!==n.nodeType&&8!==n.nodeType){
var f,g,l,m,p,t,u,z=q.type||q;
m=[];
if(!Rb.test(z+e.event.triggered)&&(0<=z.indexOf("!")&&(z=z.slice(0,-1),f=!0),0<=z.indexOf(".")&&(m=z.split("."),z=m.shift(),m.sort()),n&&!e.event.customEvent[z]||e.event.global[z]))if(q="object"==typeof q?q[e.expando]?
q:new e.Event(z,q):new e.Event(z),q.type=z,q.isTrigger=!0,q.exclusive=f,q.namespace=m.join("."),q.namespace_re=q.namespace?RegExp("(^|\\.)"+m.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,m=0>z.indexOf(":")?"on"+z:"",n){
if(q.result=c,q.target||(q.target=n),j=null!=j?e.makeArray(j):[],j.unshift(q),p=e.event.special[z]||{

},!(p.trigger&&!1===p.trigger.apply(n,j))){
u=[[n,p.bindType||z]];
if(!d&&!p.noBubble&&!e.isWindow(n)){
g=p.delegateType||z;
f=Rb.test(g+z)?n:n.parentNode;
for(l=n;
f;
f=f.parentNode)u.push([f,g]),
l=f;
l===(n.ownerDocument||y)&&u.push([l.defaultView||l.parentWindow||b,g])
}for(g=0;
g<u.length&&!q.isPropagationStopped();
g++)f=u[g][0],q.type=u[g][1],(t=(e._data(f,"events")||{

})[q.type]&&e._data(f,"handle"))&&t.apply(f,j),(t=m&&f[m])&&e.acceptData(f)&&t.apply&&!1===t.apply(f,j)&&q.preventDefault();
return q.type=z,!d&&!q.isDefaultPrevented()&&(!p._default||!1===p._default.apply(n.ownerDocument,j))&&("click"!==z||!e.nodeName(n,"a"))&&e.acceptData(n)&&m&&n[z]&&("focus"!==z&&"blur"!==z||0!==q.target.offsetWidth)&&
!e.isWindow(n)&&(l=n[m],l&&(n[m]=null),e.event.triggered=z,n[z](),e.event.triggered=c,l&&(n[m]=l)),q.result
}
}else for(g in n=e.cache,n)n[g].events&&n[g].events[z]&&e.event.trigger(q,j,n[g].handle.elem,!0)
}
},dispatch:function(q){
q=e.event.fix(q||b.event);
var j,n,d,f,g,l,m=(e._data(this,"events")||{

})[q.type]||[],p=m.delegateCount,t=X.call(arguments),u=!q.exclusive&&!q.namespace,z=e.event.special[q.type]||{

},r=[];
t[0]=q;
q.delegateTarget=this;
if(!(z.preDispatch&&!1===z.preDispatch.call(this,q))){
if(p&&
(!q.button||"click"!==q.type))for(n=q.target;
n!=this;
n=n.parentNode||this)if(!0!==n.disabled||"click"!==q.type){
f={

};
g=[];
for(j=0;
j<p;
j++)d=m[j],l=d.selector,f[l]===c&&(f[l]=d.needsContext?0<=e(l,this).index(n):e.find(l,this,null,[n]).length),f[l]&&g.push(d);
g.length&&r.push({
elem:n,matches:g
})
}m.length>p&&r.push({
elem:this,matches:m.slice(p)
});
for(j=0;
j<r.length&&!q.isPropagationStopped();
j++){
f=r[j];
q.currentTarget=f.elem;
for(n=0;
n<f.matches.length&&!q.isImmediatePropagationStopped();
n++)if(d=f.matches[n],
u||!q.namespace&&!d.namespace||q.namespace_re&&q.namespace_re.test(d.namespace))q.data=d.data,q.handleObj=d,d=((e.event.special[d.origType]||{

}).handle||d.handler).apply(f.elem,t),d!==c&&(q.result=d,!1===d&&(q.preventDefault(),q.stopPropagation()))
}return z.postDispatch&&z.postDispatch.call(this,q),q.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,j){
return null==b.which&&(b.which=null!=j.charCode?j.charCode:j.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,j){
var n,e,d,f=j.button,g=j.fromElement;
return null==b.pageX&&null!=j.clientX&&(n=b.target.ownerDocument||y,e=n.documentElement,d=n.body,b.pageX=j.clientX+(e&&e.scrollLeft||d&&d.scrollLeft||0)-(e&&e.clientLeft||
d&&d.clientLeft||0),b.pageY=j.clientY+(e&&e.scrollTop||d&&d.scrollTop||0)-(e&&e.clientTop||d&&d.clientTop||0)),!b.relatedTarget&&g&&(b.relatedTarget=g===b.target?j.toElement:g),!b.which&&f!==c&&(b.which=f&1?1:f&2?3:f&4?2:0),b
}
},fix:function(b){
if(b[e.expando])return b;
var j,c,d=b,f=e.event.fixHooks[b.type]||{

},g=f.props?this.props.concat(f.props):this.props;
b=e.Event(d);
for(j=g.length;
j;
)c=g[--j],b[c]=d[c];
return b.target||(b.target=d.srcElement||y),3===b.target.nodeType&&(b.target=b.target.parentNode),
b.metaKey=!!b.metaKey,f.filter?f.filter(b,d):b
},special:{
load:{
noBubble:!0
},focus:{
delegateType:"focusin"
},blur:{
delegateType:"focusout"
},beforeunload:{
setup:function(b,j,c){
e.isWindow(this)&&(this.onbeforeunload=c)
},teardown:function(b,j){
this.onbeforeunload===j&&(this.onbeforeunload=null)
}
}
},simulate:function(b,j,c,d){
b=e.extend(new e.Event,c,{
type:b,isSimulated:!0,originalEvent:{

}
});
d?e.event.trigger(b,null,j):e.event.dispatch.call(j,b);
b.isDefaultPrevented()&&c.preventDefault()
}
};
e.event.handle=
e.event.dispatch;
e.removeEvent=y.removeEventListener?function(b,j,c){
b.removeEventListener&&b.removeEventListener(j,c,!1)
}:function(b,j,c){
j="on"+j;
b.detachEvent&&("undefined"==typeof b[j]&&(b[j]=null),b.detachEvent(j,c))
};
e.Event=function(b,j){
if(this instanceof e.Event)b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?l:f):this.type=b,j&&e.extend(this,j),this.timeStamp=b&&b.timeStamp||e.now(),
this[e.expando]=!0;
else return new e.Event(b,j)
};
e.Event.prototype={
preventDefault:function(){
this.isDefaultPrevented=l;
var b=this.originalEvent;
b&&(b.preventDefault?b.preventDefault():b.returnValue=!1)
},stopPropagation:function(){
this.isPropagationStopped=l;
var b=this.originalEvent;
b&&(b.stopPropagation&&b.stopPropagation(),b.cancelBubble=!0)
},stopImmediatePropagation:function(){
this.isImmediatePropagationStopped=l;
this.stopPropagation()
},isDefaultPrevented:f,isPropagationStopped:f,isImmediatePropagationStopped:f
};

e.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(b,j){
e.event.special[b]={
delegateType:j,bindType:j,handle:function(b){
var q,c=b.relatedTarget,d=b.handleObj;
if(!c||c!==this&&!e.contains(this,c))b.type=d.origType,q=d.handler.apply(this,arguments),b.type=j;
return q
}
}
});
e.support.submitBubbles||(e.event.special.submit={
setup:function(){
if(e.nodeName(this,"form"))return!1;
e.event.add(this,"click._submit keypress._submit",function(b){
b=b.target;
(b=e.nodeName(b,"input")||e.nodeName(b,"button")?
b.form:c)&&!e._data(b,"_submit_attached")&&(e.event.add(b,"submit._submit",function(b){
b._submit_bubble=!0
}),e._data(b,"_submit_attached",!0))
})
},postDispatch:function(b){
b._submit_bubble&&(delete b._submit_bubble,this.parentNode&&!b.isTrigger&&e.event.simulate("submit",this.parentNode,b,!0))
},teardown:function(){
if(e.nodeName(this,"form"))return!1;
e.event.remove(this,"._submit")
}
});
e.support.changeBubbles||(e.event.special.change={
setup:function(){
if($a.test(this.nodeName)){
if("checkbox"===this.type||
"radio"===this.type)e.event.add(this,"propertychange._change",function(b){
"checked"===b.originalEvent.propertyName&&(this._just_changed=!0)
}),e.event.add(this,"click._change",function(b){
this._just_changed&&!b.isTrigger&&(this._just_changed=!1);
e.event.simulate("change",this,b,!0)
});
return!1
}e.event.add(this,"beforeactivate._change",function(b){
b=b.target;
$a.test(b.nodeName)&&!e._data(b,"_change_attached")&&(e.event.add(b,"change._change",function(b){
this.parentNode&&!b.isSimulated&&!b.isTrigger&&
e.event.simulate("change",this.parentNode,b,!0)
}),e._data(b,"_change_attached",!0))
})
},handle:function(b){
var j=b.target;
if(this!==j||b.isSimulated||b.isTrigger||"radio"!==j.type&&"checkbox"!==j.type)return b.handleObj.handler.apply(this,arguments)
},teardown:function(){
return e.event.remove(this,"._change"),!$a.test(this.nodeName)
}
});
e.support.focusinBubbles||e.each({
focus:"focusin",blur:"focusout"
},function(b,j){
var c=0,d=function(b){
e.event.simulate(j,b.target,e.event.fix(b),!0)
};
e.event.special[j]=
{
setup:function(){
0===c++&&y.addEventListener(b,d,!0)
},teardown:function(){
0===--c&&y.removeEventListener(b,d,!0)
}
}
});
e.fn.extend({
on:function(b,j,n,d,g){
var l,x;
if("object"==typeof b){
"string"!=typeof j&&(n=n||j,j=c);
for(x in b)this.on(x,j,n,b[x],g);
return this
}null==n&&null==d?(d=j,n=j=c):null==d&&("string"==typeof j?(d=n,n=c):(d=n,n=j,j=c));
if(!1===d)d=f;
else if(!d)return this;
return 1===g&&(l=d,d=function(b){
return e().off(b),l.apply(this,arguments)
},d.guid=l.guid||(l.guid=e.guid++)),this.each(function(){
e.event.add(this,
b,d,n,j)
})
},one:function(b,j,c,d){
return this.on(b,j,c,d,1)
},off:function(b,j,d){
var g,l;
if(b&&b.preventDefault&&b.handleObj)return g=b.handleObj,e(b.delegateTarget).off(g.namespace?g.origType+"."+g.namespace:g.origType,g.selector,g.handler),this;
if("object"==typeof b){
for(l in b)this.off(l,j,b[l]);
return this
}if(!1===j||"function"==typeof j)d=j,j=c;
return!1===d&&(d=f),this.each(function(){
e.event.remove(this,b,d,j)
})
},bind:function(b,j,c){
return this.on(b,null,j,c)
},unbind:function(b,j){
return this.off(b,
null,j)
},live:function(b,j,c){
return e(this.context).on(b,this.selector,j,c),this
},die:function(b,j){
return e(this.context).off(b,this.selector||"**",j),this
},delegate:function(b,j,c,d){
return this.on(j,b,c,d)
},undelegate:function(b,j,c){
return 1===arguments.length?this.off(b,"**"):this.off(j,b||"**",c)
},trigger:function(b,j){
return this.each(function(){
e.event.trigger(b,j,this)
})
},triggerHandler:function(b,j){
if(this[0])return e.event.trigger(b,j,this[0],!0)
},toggle:function(b){
var j=arguments,c=
b.guid||e.guid++,d=0,f=function(c){
var n=(e._data(this,"lastToggle"+b.guid)||0)%d;
return e._data(this,"lastToggle"+b.guid,n+1),c.preventDefault(),j[n].apply(this,arguments)||!1
};
for(f.guid=c;
d<j.length;
)j[d++].guid=c;
return this.click(f)
},hover:function(b,j){
return this.mouseenter(b).mouseleave(j||b)
}
});
e.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),
function(b,j){
e.fn[j]=function(b,q){
return null==q&&(q=b,b=null),0<arguments.length?this.on(j,null,b,q):this.trigger(j)
};
Vc.test(j)&&(e.event.fixHooks[j]=e.event.keyHooks);
Wc.test(j)&&(e.event.fixHooks[j]=e.event.mouseHooks)
});
var Xc=b,C=function(b,j,c,d){
c=c||[];
j=j||U;
var e,f,g,l,m=j.nodeType;
if(!b||"string"!=typeof b)return c;
if(1!==m&&9!==m)return[];
g=Ga(j);
if(!g&&!d&&(e=Yc.exec(b)))if(l=e[1])if(9===m){
f=j.getElementById(l);
if(!f||!f.parentNode)return c;
if(f.id===l)return c.push(f),c
}else{
if(j.ownerDocument&&
(f=j.ownerDocument.getElementById(l))&&Tb(j,f)&&f.id===l)return c.push(f),c
}else{
if(e[2])return ka.apply(c,la.call(j.getElementsByTagName(b),0)),c;
if((l=e[3])&&Ub&&j.getElementsByClassName)return ka.apply(c,la.call(j.getElementsByClassName(l),0)),c
}return ab(b.replace(Ha,"$1"),j,c,d,g)
},ra=function(b){
return function(j){
return"input"===j.nodeName.toLowerCase()&&j.type===b
}
},Vb=function(b){
return function(j){
var c=j.nodeName.toLowerCase();
return("input"===c||"button"===c)&&j.type===b
}
},fa=function(b){
return V(function(j){
return j=
+j,V(function(c,d){
for(var e,f=b([],c.length,j),g=f.length;
g--;
)c[e=f[g]]&&(c[e]=!(d[e]=c[e]))
})
})
},Ia=function(b,j,c){
if(b===j)return c;
for(b=b.nextSibling;
b;
){
if(b===j)return-1;
b=b.nextSibling
}return 1
},Ka=function(b,j){
var c,d,e,f,g,l,m;
if(g=Wb[J][b])return j?0:g.slice(0);
g=b;
l=[];
for(m=H.preFilter;
g;
){
if(!c||(d=Zc.exec(g)))d&&(g=g.slice(d[0].length)),l.push(e=[]);
c=!1;
if(d=$c.exec(g))e.push(c=new Xb(d.shift())),g=g.slice(c.length),c.type=d[0].replace(Ha," ");
for(f in H.filter)(d=Ja[f].exec(g))&&
(!m[f]||(d=m[f](d,U,!0)))&&(e.push(c=new Xb(d.shift())),g=g.slice(c.length),c.type=f,c.matches=d);
if(!c)break
}return j?g.length:g?C.error(b):Wb(b,l).slice(0)
},cb=function(b,j,c){
var d=j.dir,e=c&&"parentNode"===j.dir,f=ad++;
return j.first?function(j,c,f){
for(;
j=j[d];
)if(e||1===j.nodeType)return b(j,c,f)
}:function(j,c,n){
if(n)for(;
j=j[d];
){
if((e||1===j.nodeType)&&b(j,c,n))return j
}else for(var g,l=sa+" "+f+" ",m=l+bb;
j=j[d];
)if(e||1===j.nodeType){
if((g=j[J])===m)return j.sizset;
if("string"==typeof g&&
0===g.indexOf(l)){
if(j.sizset)return j
}else{
j[J]=m;
if(b(j,c,n))return j.sizset=!0,j;
j.sizset=!1
}
}
}
},db=function(b){
return 1<b.length?function(j,c,d){
for(var e=b.length;
e--;
)if(!b[e](j,c,d))return!1;
return!0
}:b[0]
},La=function(b,j,c,d,e){
for(var f,g=[],l=0,m=b.length,p=null!=j;
l<m;
l++)if(f=b[l])if(!c||c(f,d,e))g.push(f),p&&j.push(l);
return g
},eb=function(b,j,c,d,e,f){
return d&&!d[J]&&(d=eb(d)),e&&!e[J]&&(e=eb(e,f)),V(function(f,g,l,m){
if(!f||!e){
var p,t,K=[],u=[],r=g.length;
if(!(t=f)){
t=j||"*";
var v=
l.nodeType?[l]:l,s=[];
p=0;
for(var B=v.length;
p<B;
p++)C(t,v[p],s,f);
t=s
}v=b&&(f||!j)?La(t,K,b,l,m):t;
s=c?e||(f?b:r||d)?[]:g:v;
c&&c(v,s,l,m);
if(d){
t=La(s,u);
d(t,[],l,m);
for(l=t.length;
l--;
)if(p=t[l])s[u[l]]=!(v[u[l]]=p)
}if(f)for(l=b&&s.length;
l--;
){
if(p=s[l])f[K[l]]=!(g[K[l]]=p)
}else s=La(s===g?s.splice(r,s.length):s),e?e(null,g,s,m):ka.apply(g,s)
}
})
},fb=function(b){
var j,c,d,e=b.length,f=H.relative[b[0].type];
c=f||H.relative[" "];
for(var g=f?1:0,l=cb(function(b){
return b===j
},c,!0),m=cb(function(b){
return-1<
Yb.call(j,b)
},c,!0),p=[function(b,c,q){
return!f&&(q||c!==Ma)||((j=c).nodeType?l(b,c,q):m(b,c,q))
}];
g<e;
g++)if(c=H.relative[b[g].type])p=[cb(db(p),c)];
else{
c=H.filter[b[g].type].apply(null,b[g].matches);
if(c[J]){
for(d=++g;
d<e&&!H.relative[b[d].type];
d++);
return eb(1<g&&db(p),1<g&&b.slice(0,g-1).join("").replace(Ha,"$1"),c,g<d&&fb(b.slice(g,d)),d<e&&fb(b=b.slice(d)),d<e&&b.join(""))
}p.push(c)
}return db(p)
},ab=function(b,j,c,d,e){
var f,g,l,m,p=Ka(b);
if(!d&&1===p.length){
g=p[0]=p[0].slice(0);
if(2<g.length&&
"ID"===(l=g[0]).type&&9===j.nodeType&&!e&&H.relative[g[1].type]){
j=H.find.ID(l.matches[0].replace(ga,""),j,e)[0];
if(!j)return c;
b=b.slice(g.shift().length)
}for(f=Ja.POS.test(b)?-1:g.length-1;
0<=f;
f--){
l=g[f];
if(H.relative[m=l.type])break;
if(m=H.find[m])if(d=m(l.matches[0].replace(ga,""),gb.test(g[0].type)&&j.parentNode||j,e)){
g.splice(f,1);
b=d.length&&g.join("");
if(!b)return ka.apply(c,la.call(d,0)),c;
break
}
}
}return hb(b,p)(d,j,e,c,gb.test(b)),c
},Zb=function(){

},bb,ib,H,Na,Ga,Tb,hb,jb,ta,Ma,$b=!0,
J=("sizcache"+Math.random()).replace(".",""),Xb=String,U=Xc.document,T=U.documentElement,sa=0,ad=0,bd=[].pop,ka=[].push,la=[].slice,Yb=[].indexOf||function(b){
for(var c=0,d=this.length;
c<d;
c++)if(this[c]===b)return c;
return-1
},V=function(b,c){
return b[J]=null==c||c,b
},kb=function(){
var b={

},c=[];
return V(function(d,e){
return c.push(d)>H.cacheLength&&delete b[c.shift()],b[d]=e
},b)
},ac=kb(),Wb=kb(),bc=kb(),cc="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",lb=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+cc+")|[^:]|\\\\.)*|.*))\\)|)",Ha=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Zc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,$c=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,cd=RegExp(lb),Yc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,gb=/[\x20\t\r\n\f]*[+~]/,dd=/h\d/i,ed=/input|select|textarea|button/i,ga=/\\(?!\\)/g,
Ja={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+cc),PSEUDO:RegExp("^"+lb),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
"i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)","i")
},Z=function(b){
var c=U.createElement("div");
try{
return b(c)
}catch(d){
return!1
}finally{

}
},fd=Z(function(b){
return b.appendChild(U.createComment("")),!b.getElementsByTagName("*").length
}),gd=Z(function(b){
return b.innerHTML="<a href='#'></a>",b.firstChild&&"undefined"!==typeof b.firstChild.getAttribute&&"#"===b.firstChild.getAttribute("href")
}),
hd=Z(function(b){
b.innerHTML="<select></select>";
b=typeof b.lastChild.getAttribute("multiple");
return"boolean"!==b&&"string"!==b
}),Ub=Z(function(b){
return b.innerHTML="<div class='hidden e'></div><div class='hidden'></div>",!b.getElementsByClassName||!b.getElementsByClassName("e").length?!1:(b.lastChild.className="e",2===b.getElementsByClassName("e").length)
}),id=Z(function(b){
b.id=J+0;
b.innerHTML="<a name='"+J+"'></a><div name='"+J+"'></div>";
T.insertBefore(b,T.firstChild);
var c=U.getElementsByName&&
U.getElementsByName(J).length===2+U.getElementsByName(J+0).length;
return ib=!U.getElementById(J),T.removeChild(b),c
});
try{
la.call(T.childNodes,0)[0].nodeType
}catch(Sd){
la=function(b){
for(var c,d=[];
c=this[b];
b++)d.push(c);
return d
}
}C.matches=function(b,c){
return C(b,null,null,c)
};
C.matchesSelector=function(b,c){
return 0<C(c,null,null,[b]).length
};
Na=C.getText=function(b){
var c,d="",e=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)d+=Na(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[e];
e++)d+=Na(c);
return d
};
Ga=C.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Tb=C.contains=T.contains?function(b,c){
var d=9===b.nodeType?b.documentElement:b,e=c&&c.parentNode;
return b===e||!(!e||!(1===e.nodeType&&d.contains&&d.contains(e)))
}:T.compareDocumentPosition?function(b,c){
return c&&!!(b.compareDocumentPosition(c)&16)
}:function(b,c){
for(;
c=c.parentNode;
)if(c===b)return!0;

return!1
};
C.attr=function(b,c){
var d,e=Ga(b);
return e||(c=c.toLowerCase()),(d=H.attrHandle[c])?d(b):e||hd?b.getAttribute(c):(d=b.getAttributeNode(c),d?"boolean"==typeof b[c]?b[c]?c:null:d.specified?d.value:null:null)
};
H=C.selectors={
cacheLength:50,createPseudo:V,match:Ja,attrHandle:gd?{

}:{
href:function(b){
return b.getAttribute("href",2)
},type:function(b){
return b.getAttribute("type")
}
},find:{
ID:ib?function(b,c,d){
if("undefined"!==typeof c.getElementById&&!d)return(b=c.getElementById(b))&&b.parentNode?
[b]:[]
}:function(b,c,d){
if("undefined"!==typeof c.getElementById&&!d)return(c=c.getElementById(b))?c.id===b||"undefined"!==typeof c.getAttributeNode&&c.getAttributeNode("id").value===b?[c]:void 0:[]
},TAG:fd?function(b,c){
if("undefined"!==typeof c.getElementsByTagName)return c.getElementsByTagName(b)
}:function(b,c){
var d=c.getElementsByTagName(b);
if("*"===b){
for(var e,f=[],g=0;
e=d[g];
g++)1===e.nodeType&&f.push(e);
return f
}return d
},NAME:id&&function(b,c){
if("undefined"!==typeof c.getElementsByName)return c.getElementsByName(name)
},
CLASS:Ub&&function(b,c,d){
if("undefined"!==typeof c.getElementsByClassName&&!d)return c.getElementsByClassName(b)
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
return b[1]=b[1].replace(ga,""),b[3]=(b[4]||b[5]||"").replace(ga,""),"~="===b[2]&&(b[3]=" "+b[3]+" "),b.slice(0,4)
},CHILD:function(b){
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||C.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&C.error(b[0]),b
},PSEUDO:function(b){
var c,d;
if(Ja.CHILD.test(b[0]))return null;
if(b[3])b[2]=b[3];
else if(c=b[4])cd.test(c)&&(d=Ka(c,!0))&&(d=c.indexOf(")",c.length-d)-c.length)&&(c=c.slice(0,d),b[0]=b[0].slice(0,d)),b[2]=c;
return b.slice(0,3)
}
},filter:{
ID:ib?function(b){
return b=b.replace(ga,""),function(c){
return c.getAttribute("id")===b
}
}:function(b){
return b=b.replace(ga,""),function(c){
return(c="undefined"!==typeof c.getAttributeNode&&
c.getAttributeNode("id"))&&c.value===b
}
},TAG:function(b){
return"*"===b?function(){
return!0
}:(b=b.replace(ga,"").toLowerCase(),function(c){
return c.nodeName&&c.nodeName.toLowerCase()===b
})
},CLASS:function(b){
var c=ac[J][b];
return c||(c=ac(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
return c.test(b.className||"undefined"!==typeof b.getAttribute&&b.getAttribute("class")||"")
}
},ATTR:function(b,c,d){
return function(e){
e=C.attr(e,b);
return null==e?"!="===c:c?(e+="","="===
c?e===d:"!="===c?e!==d:"^="===c?d&&0===e.indexOf(d):"*="===c?d&&-1<e.indexOf(d):"$="===c?d&&e.substr(e.length-d.length)===d:"~="===c?-1<(" "+e+" ").indexOf(d):"|="===c?e===d||e.substr(0,d.length+1)===d+"-":!1):!0
}
},CHILD:function(b,c,d,e){
return"nth"===b?function(b){
var c,j;
c=b.parentNode;
if(1===d&&0===e)return!0;
if(c){
j=0;
for(c=c.firstChild;
c&&!(1===c.nodeType&&(j++,b===c));
c=c.nextSibling);

}return j-=e,j===d||0===j%d&&0<=j/d
}:function(c){
var j=c;
switch(b){
case "only":case "first":for(;
j=j.previousSibling;
)if(1===
j.nodeType)return!1;
if("first"===b)return!0;
j=c;
case "last":for(;
j=j.nextSibling;
)if(1===j.nodeType)return!1;
return!0
}
}
},PSEUDO:function(b,c){
var d,e=H.pseudos[b]||H.setFilters[b.toLowerCase()]||C.error("unsupported pseudo: "+b);
return e[J]?e(c):1<e.length?(d=[b,b,"",c],H.setFilters.hasOwnProperty(b.toLowerCase())?V(function(b,d){
for(var q,f=e(b,c),n=f.length;
n--;
)q=Yb.call(b,f[n]),b[q]=!(d[q]=f[n])
}):function(b){
return e(b,0,d)
}):e
}
},pseudos:{
not:V(function(b){
var c=[],d=[],e=hb(b.replace(Ha,"$1"));

return e[J]?V(function(b,c,j,d){
d=e(b,null,d,[]);
for(var q=b.length;
q--;
)if(j=d[q])b[q]=!(c[q]=j)
}):function(b,q,f){
return c[0]=b,e(c,null,f,d),!d.pop()
}
}),has:V(function(b){
return function(c){
return 0<C(b,c).length
}
}),contains:V(function(b){
return function(c){
return-1<(c.textContent||c.innerText||Na(c)).indexOf(b)
}
}),enabled:function(b){
return!1===b.disabled
},disabled:function(b){
return!0===b.disabled
},checked:function(b){
var c=b.nodeName.toLowerCase();
return"input"===c&&!!b.checked||"option"===
c&&!!b.selected
},selected:function(b){
return b.parentNode&&b.parentNode.selectedIndex,!0===b.selected
},parent:function(b){
return!H.pseudos.empty(b)
},empty:function(b){
var c;
for(b=b.firstChild;
b;
){
if("@"<b.nodeName||3===(c=b.nodeType)||4===c)return!1;
b=b.nextSibling
}return!0
},header:function(b){
return dd.test(b.nodeName)
},text:function(b){
var c,d;
return"input"===b.nodeName.toLowerCase()&&"text"===(c=b.type)&&(null==(d=b.getAttribute("type"))||d.toLowerCase()===c)
},radio:ra("radio"),checkbox:ra("checkbox"),
file:ra("file"),password:ra("password"),image:ra("image"),submit:Vb("submit"),reset:Vb("reset"),button:function(b){
var c=b.nodeName.toLowerCase();
return"input"===c&&"button"===b.type||"button"===c
},input:function(b){
return ed.test(b.nodeName)
},focus:function(b){
var c=b.ownerDocument;
return b===c.activeElement&&(!c.hasFocus||c.hasFocus())&&(!!b.type||!!b.href)
},active:function(b){
return b===b.ownerDocument.activeElement
},first:fa(function(){
return[0]
}),last:fa(function(b,c){
return[c-1]
}),eq:fa(function(b,
c,d){
return[0>d?d+c:d]
}),even:fa(function(b,c){
for(var d=0;
d<c;
d+=2)b.push(d);
return b
}),odd:fa(function(b,c){
for(var d=1;
d<c;
d+=2)b.push(d);
return b
}),lt:fa(function(b,c,d){
for(c=0>d?d+c:d;
0<=--c;
)b.push(c);
return b
}),gt:fa(function(b,c,d){
for(d=0>d?d+c:d;
++d<c;
)b.push(d);
return b
})
}
};
jb=T.compareDocumentPosition?function(b,c){
return b===c?(ta=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return ta=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var d,e,f=[],g=[];
d=b.parentNode;
e=c.parentNode;
var l=d;
if(d===e)return Ia(b,c);
if(!d)return-1;
if(!e)return 1;
for(;
l;
)f.unshift(l),l=l.parentNode;
for(l=e;
l;
)g.unshift(l),l=l.parentNode;
d=f.length;
e=g.length;
for(l=0;
l<d&&l<e;
l++)if(f[l]!==g[l])return Ia(f[l],g[l]);
return l===d?Ia(b,g[l],-1):Ia(f[l],c,1)
};
[0,0].sort(jb);
$b=!ta;
C.uniqueSort=function(b){
var c,d=1;
ta=$b;
b.sort(jb);
if(ta)for(;
c=b[d];
d++)c===b[d-1]&&b.splice(d--,1);

return b
};
C.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
hb=C.compile=function(b,c){
var d,e=[],f=[],g=bc[J][b];
if(!g){
c||(c=Ka(b));
for(d=c.length;
d--;
)g=fb(c[d]),g[J]?e.push(g):f.push(g);
var l=0<e.length,m=0<f.length,p=function(b,c,d,j,q){
var g,n,t=[],u=0,r="0",K=b&&[],v=null!=q,s=Ma,B=b||m&&H.find.TAG("*",q&&c.parentNode||c),y=sa+=null==s?1:Math.E;
for(v&&(Ma=c!==U&&c,bb=p.el);
null!=(q=B[r]);
r++){
if(m&&q){
for(g=0;
n=f[g];
g++)if(n(q,c,d)){
j.push(q);
break
}v&&(sa=y,bb=
++p.el)
}l&&((q=!n&&q)&&u--,b&&K.push(q))
}u+=r;
if(l&&r!==u){
for(g=0;
n=e[g];
g++)n(K,t,c,d);
if(b){
if(0<u)for(;
r--;
)!K[r]&&!t[r]&&(t[r]=bd.call(j));
t=La(t)
}ka.apply(j,t);
v&&!b&&0<t.length&&1<u+e.length&&C.uniqueSort(j)
}return v&&(sa=y,Ma=s),K
};
d=(p.el=0,l?V(p):p);
g=bc(b,d)
}return g
};
if(U.querySelectorAll){
var dc,jd=ab,kd=/'|\\/g,ld=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,W=[":focus"],Oa=[":active",":focus"],Pa=T.matchesSelector||T.mozMatchesSelector||T.webkitMatchesSelector||T.oMatchesSelector||
T.msMatchesSelector;
Z(function(b){
b.innerHTML="<select><option selected=''></option></select>";
b.querySelectorAll("[selected]").length||W.push("\\[[\\x20\\t\\r\\n\\f]*(?:checked|disabled|ismap|multiple|readonly|selected|value)");
b.querySelectorAll(":checked").length||W.push(":checked")
});
Z(function(b){
b.innerHTML="<p test=''></p>";
b.querySelectorAll("[test^='']").length&&W.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:\"\"|'')");
b.innerHTML="<input type='hidden'/>";
b.querySelectorAll(":enabled").length||W.push(":enabled",
":disabled")
});
W=RegExp(W.join("|"));
ab=function(b,c,d,e,f){
if(!e&&!f&&(!W||!W.test(b))){
var g,l,m=!0,p=J;
l=c;
g=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
g=Ka(b);
(m=c.getAttribute("id"))?p=m.replace(kd,"\\$&"):c.setAttribute("id",p);
p="[id='"+p+"'] ";
for(l=g.length;
l--;
)g[l]=p+g[l].join("");
l=gb.test(b)&&c.parentNode||c;
g=g.join(",")
}if(g)try{
return ka.apply(d,la.call(l.querySelectorAll(g),0)),d
}catch(t){

}finally{
m||c.removeAttribute("id")
}
}return jd(b,c,d,e,f)
};
Pa&&
(Z(function(b){
dc=Pa.call(b,"div");
try{
Pa.call(b,"[test!='']:sizzle"),Oa.push("!=",lb)
}catch(c){

}
}),Oa=RegExp(Oa.join("|")),C.matchesSelector=function(b,c){
c=c.replace(ld,"='$1']");
if(!Ga(b)&&!Oa.test(c)&&(!W||!W.test(c)))try{
var d=Pa.call(b,c);
if(d||dc||b.document&&11!==b.document.nodeType)return d
}catch(e){

}return 0<C(c,null,null,[b]).length
})
}H.pseudos.nth=H.pseudos.eq;
H.filters=Zb.prototype=H.pseudos;
H.setFilters=new Zb;
C.attr=e.attr;
e.find=C;
e.expr=C.selectors;
e.expr[":"]=e.expr.pseudos;
e.unique=
C.uniqueSort;
e.text=C.getText;
e.isXMLDoc=C.isXML;
e.contains=C.contains;
var md=/Until$/,nd=/^(?:parents|prev(?:Until|All))/,wc=/^.[^:#\[\.,]*$/,ec=e.expr.match.needsContext,od={
children:!0,contents:!0,next:!0,prev:!0
};
e.fn.extend({
find:function(b){
var c,d,f,g,l,m,p=this;
if("string"!=typeof b)return e(b).filter(function(){
c=0;
for(d=p.length;
c<d;
c++)if(e.contains(p[c],this))return!0
});
m=this.pushStack("","find",b);
c=0;
for(d=this.length;
c<d;
c++)if(f=m.length,e.find(b,this[c],m),0<c)for(g=f;
g<m.length;
g++)for(l=
0;
l<f;
l++)if(m[l]===m[g]){
m.splice(g--,1);
break
}return m
},has:function(b){
var c,d=e(b,this),f=d.length;
return this.filter(function(){
for(c=0;
c<f;
c++)if(e.contains(this,d[c]))return!0
})
},not:function(b){
return this.pushStack(p(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(p(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?ec.test(b)?0<=e(b,this.context).index(this[0]):0<e.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,f=0,g=this.length,
l=[],m=ec.test(b)||"string"!=typeof b?e(b,c||this.context):0;
f<g;
f++)for(d=this[f];
d&&d.ownerDocument&&d!==c&&11!==d.nodeType;
){
if(m?-1<m.index(d):e.find.matchesSelector(d,b)){
l.push(d);
break
}d=d.parentNode
}return l=1<l.length?e.unique(l):l,this.pushStack(l,"closest",b)
},index:function(b){
return b?"string"==typeof b?e.inArray(this[0],e(b)):e.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var d="string"==typeof b?e(b,c):e.makeArray(b&&b.nodeType?
[b]:b),f=e.merge(this.get(),d);
return this.pushStack(m(d[0])||m(f[0])?f:e.unique(f))
},addBack:function(b){
return this.add(null==b?this.prevObject:this.prevObject.filter(b))
}
});
e.fn.andSelf=e.fn.addBack;
e.each({
parent:function(b){
return(b=b.parentNode)&&11!==b.nodeType?b:null
},parents:function(b){
return e.dir(b,"parentNode")
},parentsUntil:function(b,c,d){
return e.dir(b,"parentNode",d)
},next:function(b){
return r(b,"nextSibling")
},prev:function(b){
return r(b,"previousSibling")
},nextAll:function(b){
return e.dir(b,
"nextSibling")
},prevAll:function(b){
return e.dir(b,"previousSibling")
},nextUntil:function(b,c,d){
return e.dir(b,"nextSibling",d)
},prevUntil:function(b,c,d){
return e.dir(b,"previousSibling",d)
},siblings:function(b){
return e.sibling((b.parentNode||{

}).firstChild,b)
},children:function(b){
return e.sibling(b.firstChild)
},contents:function(b){
return e.nodeName(b,"iframe")?b.contentDocument||b.contentWindow.document:e.merge([],b.childNodes)
}
},function(b,c){
e.fn[b]=function(d,f){
var g=e.map(this,c,d);
return md.test(b)||
(f=d),f&&"string"==typeof f&&(g=e.filter(f,g)),g=1<this.length&&!od[b]?e.unique(g):g,1<this.length&&nd.test(b)&&(g=g.reverse()),this.pushStack(g,b,X.call(arguments).join(","))
}
});
e.extend({
filter:function(b,c,d){
return d&&(b=":not("+b+")"),1===c.length?e.find.matchesSelector(c[0],b)?[c[0]]:[]:e.find.matches(b,c)
},dir:function(b,d,f){
var g=[];
for(b=b[d];
b&&9!==b.nodeType&&(f===c||1!==b.nodeType||!e(b).is(f));
)1===b.nodeType&&g.push(b),b=b[d];
return g
},sibling:function(b,c){
for(var d=[];
b;
b=b.nextSibling)1===
b.nodeType&&b!==c&&d.push(b);
return d
}
});
var sb="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",pd=/ jQuery\d+="(?:null|\d+)"/g,mb=/^\s+/,fc=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,gc=/<([\w:]+)/,qd=/<tbody/i,rd=/<|&#?\w+;
/,sd=/<(?:script|style|link)/i,td=/<(?:script|object|embed|option|style)/i,nb=RegExp("<(?:"+sb+")[\\s/>]","i"),tb=/^(?:checkbox|radio)$/,
hc=/checked\s*(?:[^=]|=\s*.checked.)/i,ud=/\/(java|ecma)script/i,vd=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,S={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},ic=u(y),ob=ic.appendChild(y.createElement("div"));
S.optgroup=
S.option;
S.tbody=S.tfoot=S.colgroup=S.caption=S.thead;
S.th=S.td;
e.support.htmlSerialize||(S._default=[1,"X<div>","</div>"]);
e.fn.extend({
text:function(b){
return e.access(this,function(b){
return b===c?e.text(this):this.empty().append((this[0]&&this[0].ownerDocument||y).createTextNode(b))
},null,b,arguments.length)
},wrapAll:function(b){
if(e.isFunction(b))return this.each(function(c){
e(this).wrapAll(b.call(this,c))
});
if(this[0]){
var c=e(b,this[0].ownerDocument).eq(0).clone(!0);
this[0].parentNode&&c.insertBefore(this[0]);

c.map(function(){
for(var b=this;
b.firstChild&&1===b.firstChild.nodeType;
)b=b.firstChild;
return b
}).append(this)
}return this
},wrapInner:function(b){
return e.isFunction(b)?this.each(function(c){
e(this).wrapInner(b.call(this,c))
}):this.each(function(){
var c=e(this),d=c.contents();
d.length?d.wrapAll(b):c.append(b)
})
},wrap:function(b){
var c=e.isFunction(b);
return this.each(function(d){
e(this).wrapAll(c?b.call(this,d):b)
})
},unwrap:function(){
return this.parent().each(function(){
e.nodeName(this,"body")||
e(this).replaceWith(this.childNodes)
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
if(!m(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this)
});
if(arguments.length){
var b=e.clean(arguments);
return this.pushStack(e.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!m(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this.nextSibling)
});
if(arguments.length){
var b=e.clean(arguments);
return this.pushStack(e.merge(this,b),"after",this.selector)
}
},remove:function(b,c){
for(var d,f=0;
null!=(d=this[f]);
f++)if(!b||e.filter(b,[d]).length)!c&&1===d.nodeType&&(e.cleanData(d.getElementsByTagName("*")),e.cleanData([d])),d.parentNode&&d.parentNode.removeChild(d);
return this
},empty:function(){
for(var b,
c=0;
null!=(b=this[c]);
c++)for(1===b.nodeType&&e.cleanData(b.getElementsByTagName("*"));
b.firstChild;
)b.removeChild(b.firstChild);
return this
},clone:function(b,c){
return b=null==b?!1:b,c=null==c?b:c,this.map(function(){
return e.clone(this,b,c)
})
},html:function(b){
return e.access(this,function(b){
var d=this[0]||{

},f=0,g=this.length;
if(b===c)return 1===d.nodeType?d.innerHTML.replace(pd,""):c;
if("string"==typeof b&&!sd.test(b)&&(e.support.htmlSerialize||!nb.test(b))&&(e.support.leadingWhitespace||!mb.test(b))&&
!S[(gc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(fc,"<$1></$2>");
try{
for(;
f<g;
f++)d=this[f]||{

},1===d.nodeType&&(e.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(q){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return m(this[0])?this.length?this.pushStack(e(e.isFunction(b)?b():b),"replaceWith",b):this:e.isFunction(b)?this.each(function(c){
var d=e(this),f=d.html();
d.replaceWith(b.call(this,c,f))
}):("string"!=typeof b&&(b=e(b).detach()),this.each(function(){
var c=
this.nextSibling,d=this.parentNode;
e(this).remove();
c?e(c).before(b):e(d).append(b)
}))
},detach:function(b){
return this.remove(b,!0)
},domManip:function(b,d,f){
b=[].concat.apply([],b);
var g,l,m,p=0,t=b[0],u=[],r=this.length;
if(!e.support.checkClone&&1<r&&"string"==typeof t&&hc.test(t))return this.each(function(){
e(this).domManip(b,d,f)
});
if(e.isFunction(t))return this.each(function(g){
var l=e(this);
b[0]=t.call(this,g,d?l.html():c);
l.domManip(b,d,f)
});
if(this[0]){
g=e.buildFragment(b,this,u);
m=g.fragment;

l=m.firstChild;
1===m.childNodes.length&&(m=l);
if(l){
d=d&&e.nodeName(l,"tr");
for(g=g.cacheable||r-1;
p<r;
p++)f.call(d&&e.nodeName(this[p],"table")?this[p].getElementsByTagName("tbody")[0]||this[p].appendChild(this[p].ownerDocument.createElement("tbody")):this[p],p===g?m:e.clone(m,!0,!0))
}m=l=null;
u.length&&e.each(u,function(b,c){
c.src?e.ajax?e.ajax({
url:c.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):e.error("no ajax"):e.globalEval((c.text||c.textContent||c.innerHTML||"").replace(vd,
""));
c.parentNode&&c.parentNode.removeChild(c)
})
}return this
}
});
e.buildFragment=function(b,d,f){
var g,l,m,p=b[0];
return d=d||y,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof p&&512>p.length&&d===y&&"<"===p.charAt(0)&&!td.test(p)&&(e.support.checkClone||!hc.test(p))&&(e.support.html5Clone||!nb.test(p))&&(l=!0,g=e.fragments[p],m=g!==c),g||(g=d.createDocumentFragment(),e.clean(b,d,g,f),l&&(e.fragments[p]=m&&g)),{
fragment:g,cacheable:l
}
};
e.fragments={

};
e.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
e.fn[b]=function(d){
var f,g=0,l=[];
d=e(d);
var m=d.length;
f=1===this.length&&this[0].parentNode;
if((null==f||f&&11===f.nodeType&&1===f.childNodes.length)&&1===m)return d[c](this[0]),this;
for(;
g<m;
g++)f=(0<g?this.clone(!0):this).get(),e(d[g])[c](f),l=l.concat(f);
return this.pushStack(l,b,d.selector)
}
});
e.extend({
clone:function(b,c,d){
var f,g,l,m;
e.support.html5Clone||e.isXMLDoc(b)||!nb.test("<"+b.nodeName+
">")?m=b.cloneNode(!0):(ob.innerHTML=b.outerHTML,ob.removeChild(m=ob.firstChild));
if((!e.support.noCloneEvent||!e.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!e.isXMLDoc(b)){
t(b,m);
f=s(b);
g=s(m);
for(l=0;
f[l];
++l)g[l]&&t(f[l],g[l])
}if(c&&(v(b,m),d)){
f=s(b);
g=s(m);
for(l=0;
f[l];
++l)v(f[l],g[l])
}return m
},clean:function(b,c,d,f){
var g,l,m,p,t,r,v,s=c===y&&ic,A=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=y;
for(g=0;
null!=(m=b[g]);
g++)if("number"==typeof m&&(m+=""),m){
if("string"==
typeof m)if(rd.test(m)){
s=s||u(c);
r=c.createElement("div");
s.appendChild(r);
m=m.replace(fc,"<$1></$2>");
l=(gc.exec(m)||["",""])[1].toLowerCase();
p=S[l]||S._default;
t=p[0];
for(r.innerHTML=p[1]+m+p[2];
t--;
)r=r.lastChild;
if(!e.support.tbody){
t=qd.test(m);
p="table"===l&&!t?r.firstChild&&r.firstChild.childNodes:"<table>"===p[1]&&!t?r.childNodes:[];
for(l=p.length-1;
0<=l;
--l)e.nodeName(p[l],"tbody")&&!p[l].childNodes.length&&p[l].parentNode.removeChild(p[l])
}!e.support.leadingWhitespace&&mb.test(m)&&r.insertBefore(c.createTextNode(mb.exec(m)[0]),
r.firstChild);
m=r.childNodes;
r.parentNode.removeChild(r)
}else m=c.createTextNode(m);
m.nodeType?A.push(m):e.merge(A,m)
}r&&(m=r=s=null);
if(!e.support.appendChecked)for(g=0;
null!=(m=A[g]);
g++)e.nodeName(m,"input")?B(m):"undefined"!=typeof m.getElementsByTagName&&e.grep(m.getElementsByTagName("input"),B);
if(d){
b=function(b){
if(!b.type||ud.test(b.type))return f?f.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(g=0;
null!=(m=A[g]);
g++)if(!e.nodeName(m,"script")||!b(m))d.appendChild(m),
"undefined"!=typeof m.getElementsByTagName&&(v=e.grep(e.merge([],m.getElementsByTagName("script")),b),A.splice.apply(A,[g+1,0].concat(v)),g+=v.length)
}return A
},cleanData:function(b,c){
for(var d,f,g,l,m=0,p=e.expando,t=e.cache,u=e.support.deleteExpando,r=e.event.special;
null!=(g=b[m]);
m++)if(c||e.acceptData(g))if(d=(f=g[p])&&t[f]){
if(d.events)for(l in d.events)r[l]?e.event.remove(g,l):e.removeEvent(g,l,d.handle);
t[f]&&(delete t[f],u?delete g[p]:g.removeAttribute?g.removeAttribute(p):g[p]=null,e.deletedIds.push(f))
}
}
});

var Qa,aa;
e.uaMatch=function(b){
b=b.toLowerCase();
b=/(chrome)[ \/]([\w.]+)/.exec(b)||/(webkit)[ \/]([\w.]+)/.exec(b)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(b)||/(msie) ([\w.]+)/.exec(b)||0>b.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(b)||[];
return{
browser:b[1]||"",version:b[2]||"0"
}
};
Qa=e.uaMatch(Bc.userAgent);
aa={

};
Qa.browser&&(aa[Qa.browser]=!0,aa.version=Qa.version);
aa.chrome?aa.webkit=!0:aa.webkit&&(aa.safari=!0);
e.browser=aa;
e.sub=function(){
function b(c,d){
return new b.fn.init(c,
d)
}e.extend(!0,b,this);
b.superclass=this;
b.fn=b.prototype=this();
b.fn.constructor=b;
b.sub=this.sub;
b.fn.init=function(d,f){
return f&&f instanceof e&&!(f instanceof b)&&(f=b(f)),e.fn.init.call(this,d,f,c)
};
b.fn.init.prototype=b.fn;
var c=b(y);
return b
};
var N,ia,ja,pb=/alpha\([^)]*\)/i,wd=/opacity=([^)]*)/,xd=/^(top|right|bottom|left)$/,yd=/^(none|table(?!-c[ea]).+)/,jc=/^margin/,xc=RegExp("^("+Aa+")(.*)$","i"),ua=RegExp("^("+Aa+")(?!px)[a-z%]+$","i"),zd=RegExp("^([-+])=("+Aa+")","i"),Ta={

},Ad={
position:"absolute",
visibility:"hidden",display:"block"
},kc={
letterSpacing:0,fontWeight:400
},ba=["Top","Right","Bottom","Left"],ub=["Webkit","O","Moz","ms"],Bd=e.fn.toggle;
e.fn.extend({
css:function(b,d){
return e.access(this,function(b,d,f){
return f!==c?e.style(b,d,f):e.css(b,d)
},b,d,1<arguments.length)
},show:function(){
return F(this,!0)
},hide:function(){
return F(this)
},toggle:function(b,c){
var d="boolean"==typeof b;
return e.isFunction(b)&&e.isFunction(c)?Bd.apply(this,arguments):this.each(function(){
(d?b:I(this))?e(this).show():
e(this).hide()
})
}
});
e.extend({
cssHooks:{
opacity:{
get:function(b,c){
if(c){
var d=N(b,"opacity");
return""===d?"1":d
}
}
}
},cssNumber:{
fillOpacity:!0,fontWeight:!0,lineHeight:!0,opacity:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0
},cssProps:{
"float":e.support.cssFloat?"cssFloat":"styleFloat"
},style:function(b,d,f,g){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var l,m,p,t=e.camelCase(d),u=b.style;
d=e.cssProps[t]||(e.cssProps[t]=L(u,t));
p=e.cssHooks[d]||e.cssHooks[t];
if(f===c)return p&&"get"in p&&(l=p.get(b,
!1,g))!==c?l:u[d];
m=typeof f;
"string"===m&&(l=zd.exec(f))&&(f=(l[1]+1)*l[2]+parseFloat(e.css(b,d)),m="number");
if(!(null==f||"number"===m&&isNaN(f)))if("number"===m&&!e.cssNumber[t]&&(f+="px"),!p||!("set"in p)||(f=p.set(b,f,g))!==c)try{
u[d]=f
}catch(r){

}
}
},css:function(b,d,f,g){
var l,m,p,t=e.camelCase(d);
return d=e.cssProps[t]||(e.cssProps[t]=L(b.style,t)),p=e.cssHooks[d]||e.cssHooks[t],p&&"get"in p&&(l=p.get(b,!0,g)),l===c&&(l=N(b,d)),"normal"===l&&d in kc&&(l=kc[d]),f||g!==c?(m=parseFloat(l),f||
e.isNumeric(m)?m||0:l):l
},swap:function(b,c,d){
var f,e={

};
for(f in c)e[f]=b.style[f],b.style[f]=c[f];
d=d.call(b);
for(f in c)b.style[f]=e[f];
return d
}
});
b.getComputedStyle?N=function(c,d){
var f,g,l,m,p=b.getComputedStyle(c,null),t=c.style;
return p&&(f=p[d],""===f&&!e.contains(c.ownerDocument,c)&&(f=e.style(c,d)),ua.test(f)&&jc.test(d)&&(g=t.width,l=t.minWidth,m=t.maxWidth,t.minWidth=t.maxWidth=t.width=f,f=p.width,t.width=g,t.minWidth=l,t.maxWidth=m)),f
}:y.documentElement.currentStyle&&(N=function(b,
c){
var d,f,e=b.currentStyle&&b.currentStyle[c],g=b.style;
return null==e&&g&&g[c]&&(e=g[c]),ua.test(e)&&!xd.test(c)&&(d=g.left,f=b.runtimeStyle&&b.runtimeStyle.left,f&&(b.runtimeStyle.left=b.currentStyle.left),g.left="fontSize"===c?"1em":e,e=g.pixelLeft+"px",g.left=d,f&&(b.runtimeStyle.left=f)),""===e?"auto":e
});
e.each(["height","width"],function(b,c){
e.cssHooks[c]={
get:function(b,d,f){
if(d)return 0===b.offsetWidth&&yd.test(N(b,"display"))?e.swap(b,Ad,function(){
return xb(b,c,f)
}):xb(b,c,f)
},set:function(b,
d,f){
return A(b,d,f?wb(b,c,f,e.support.boxSizing&&"border-box"===e.css(b,"boxSizing")):0)
}
}
});
e.support.opacity||(e.cssHooks.opacity={
get:function(b,c){
return wd.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var d=b.style,f=b.currentStyle,g=e.isNumeric(c)?"alpha(opacity="+100*c+")":"",l=f&&f.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===e.trim(l.replace(pb,""))&&d.removeAttribute&&(d.removeAttribute("filter"),f&&!f.filter)))d.filter=
pb.test(l)?l.replace(pb,g):l+" "+g
}
});
e(function(){
e.support.reliableMarginRight||(e.cssHooks.marginRight={
get:function(b,c){
return e.swap(b,{
display:"inline-block"
},function(){
if(c)return N(b,"marginRight")
})
}
});
!e.support.pixelPosition&&e.fn.position&&e.each(["top","left"],function(b,c){
e.cssHooks[c]={
get:function(b,d){
if(d){
var f=N(b,c);
return ua.test(f)?e(b).position()[c]+"px":f
}
}
}
})
});
e.expr&&e.expr.filters&&(e.expr.filters.hidden=function(b){
return 0===b.offsetWidth&&0===b.offsetHeight||!e.support.reliableHiddenOffsets&&
"none"===(b.style&&b.style.display||N(b,"display"))
},e.expr.filters.visible=function(b){
return!e.expr.filters.hidden(b)
});
e.each({
margin:"",padding:"",border:"Width"
},function(b,c){
e.cssHooks[b+c]={
expand:function(d){
var f="string"==typeof d?d.split(" "):[d],e={

};
for(d=0;
4>d;
d++)e[b+ba[d]+c]=f[d]||f[d-2]||f[0];
return e
}
};
jc.test(b)||(e.cssHooks[b+c].set=A)
});
var Cd=/%20/g,yc=/\[\]$/,lc=/\r?\n/g,Dd=/^(?:color|date|datetime|datetime-local|email|hidden|month|number|password|range|search|tel|text|time|url|week)$/i,
Ed=/^(?:select|textarea)/i;
e.fn.extend({
serialize:function(){
return e.param(this.serializeArray())
},serializeArray:function(){
return this.map(function(){
return this.elements?e.makeArray(this.elements):this
}).filter(function(){
return this.name&&!this.disabled&&(this.checked||Ed.test(this.nodeName)||Dd.test(this.type))
}).map(function(b,c){
var d=e(this).val();
return null==d?null:e.isArray(d)?e.map(d,function(b){
return{
name:c.name,value:b.replace(lc,"\r\n")
}
}):{
name:c.name,value:d.replace(lc,"\r\n")
}
}).get()
}
});

e.param=function(b,d){
var f,g=[],l=function(b,c){
c=e.isFunction(c)?c():null==c?"":c;
g[g.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=e.ajaxSettings&&e.ajaxSettings.traditional);
if(e.isArray(b)||b.jquery&&!e.isPlainObject(b))e.each(b,function(){
l(this.name,this.value)
});
else for(f in b)Ua(f,b[f],d,l);
return g.join("&").replace(Cd,"+")
};
var ma,ha,Fd=/#.*$/,Gd=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Hd=/^(?:GET|HEAD)$/,Id=/^\/\//,mc=/\?/,Jd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Kd=/([?&])_=[^&]*/,nc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,oc=e.fn.load,Va={

},pc={

},qc=["*/"]+["*"];
try{
ha=Ac.href
}catch(Td){
ha=y.createElement("a"),ha.href="",ha=ha.href
}ma=nc.exec(ha.toLowerCase())||[];
e.fn.load=function(b,d,f){
if("string"!=typeof b&&oc)return oc.apply(this,arguments);
if(!this.length)return this;
var g,l,m,p=this,t=b.indexOf(" ");
return 0<=t&&(g=b.slice(t,b.length),b=b.slice(0,t)),e.isFunction(d)?(f=d,d=c):d&&"object"==typeof d&&(l="POST"),e.ajax({
url:b,type:l,dataType:"html",
data:d,complete:function(b,c){
f&&p.each(f,m||[b.responseText,c,b])
}
}).done(function(b){
m=arguments;
p.html(g?e("<div>").append(b.replace(Jd,"")).find(g):b)
}),this
};
e.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
e.fn[c]=function(b){
return this.on(c,b)
}
});
e.each(["get","post"],function(b,d){
e[d]=function(b,f,g,l){
return e.isFunction(f)&&(l=l||g,g=f,f=c),e.ajax({
type:d,url:b,data:f,success:g,dataType:l
})
}
});
e.extend({
getScript:function(b,d){
return e.get(b,
c,d,"script")
},getJSON:function(b,c,d){
return e.get(b,c,d,"json")
},ajaxSetup:function(b,c){
return c?zb(b,e.ajaxSettings):(c=b,b=e.ajaxSettings),zb(b,c),b
},ajaxSettings:{
url:ha,isLocal:/^(?:about|app|app\-storage|.+\-extension|file|res|widget):$/.test(ma[1]),global:!0,type:"GET",contentType:"application/x-www-form-urlencoded;
 charset=UTF-8",processData:!0,async:!0,accepts:{
xml:"application/xml, text/xml",html:"text/html",text:"text/plain",json:"application/json, text/javascript","*":qc
},contents:{
xml:/xml/,
html:/html/,json:/json/
},responseFields:{
xml:"responseXML",text:"responseText"
},converters:{
"* text":b.String,"text html":!0,"text json":e.parseJSON,"text xml":e.parseXML
},flatOptions:{
context:!0,url:!0
}
},ajaxPrefilter:yb(Va),ajaxTransport:yb(pc),ajax:function(b,d){
function f(b,d,j,q){
var m,n,u,v,K,Q=d;
if(2!==D){
D=2;
t&&clearTimeout(t);
p=c;
l=q||"";
E.readyState=0<b?4:0;
if(j){
v=s;
q=E;
var R,C,F,H,J=v.contents,G=v.dataTypes,N=v.responseFields;
for(C in N)C in j&&(q[N[C]]=j[C]);
for(;
"*"===G[0];
)G.shift(),
R===c&&(R=v.mimeType||q.getResponseHeader("content-type"));
if(R)for(C in J)if(J[C]&&J[C].test(R)){
G.unshift(C);
break
}if(G[0]in j)F=G[0];
else{
for(C in j){
if(!G[0]||v.converters[C+" "+G[0]]){
F=C;
break
}H||(H=C)
}F=F||H
}v=j=F?(F!==G[0]&&G.unshift(F),j[F]):void 0
}if(200<=b&&300>b||304===b)if(s.ifModified&&(K=E.getResponseHeader("Last-Modified"),K&&(e.lastModified[g]=K),K=E.getResponseHeader("Etag"),K&&(e.etag[g]=K)),304===b)Q="notmodified",m=!0;
else{
var P;
a:{
m=s;
n=v;
var M,Q=m.dataTypes.slice();
j=Q[0];
R=
{

};
C=0;
m.dataFilter&&(n=m.dataFilter(n,m.dataType));
if(Q[1])for(P in m.converters)R[P.toLowerCase()]=m.converters[P];
for(;
u=Q[++C];
)if("*"!==u){
if("*"!==j&&j!==u){
P=R[j+" "+u]||R["* "+u];
if(!P)for(M in R)if(K=M.split(" "),K[1]===u&&(P=R[j+" "+K[0]]||R["* "+K[0]])){
!0===P?P=R[M]:!0!==R[M]&&(u=K[0],Q.splice(C--,0,u));
break
}if(!0!==P)if(P&&m["throws"])n=P(n);
else try{
n=P(n)
}catch(O){
P={
state:"parsererror",error:P?O:"No conversion from "+j+" to "+u
};
break a
}
}j=u
}P={
state:"success",data:n
}
}m=P;
Q=m.state;

n=m.data;
u=m.error;
m=!u
}else if(u=Q,!Q||b)Q="error",0>b&&(b=0);
E.status=b;
E.statusText=(d||Q)+"";
m?A.resolveWith(B,[n,Q,E]):A.rejectWith(B,[E,Q,u]);
E.statusCode(L);
L=c;
r&&y.trigger("ajax"+(m?"Success":"Error"),[E,s,m?n:u]);
I.fireWith(B,[E,Q]);
r&&(y.trigger("ajaxComplete",[E,s]),--e.active||e.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var g,l,m,p,t,u,r,v,s=e.ajaxSetup({

},d),B=s.context||s,y=B!==s&&(B.nodeType||B instanceof e)?e(B):e.event,A=e.Deferred(),I=e.Callbacks("once memory"),
L=s.statusCode||{

},C={

},F={

},D=0,H="canceled",E={
readyState:0,setRequestHeader:function(b,c){
if(!D){
var d=b.toLowerCase();
b=F[d]=F[d]||b;
C[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===D?l:null
},getResponseHeader:function(b){
var d;
if(2===D){
if(!m)for(m={

};
d=Gd.exec(l);
)m[d[1].toLowerCase()]=d[2];
d=m[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return D||(s.mimeType=b),this
},abort:function(b){
return b=b||H,p&&p.abort(b),f(0,b),this
}
};
A.promise(E);
E.success=E.done;

E.error=E.fail;
E.complete=I.add;
E.statusCode=function(b){
if(b){
var c;
if(2>D)for(c in b)L[c]=[L[c],b[c]];
else c=b[E.status],E.always(c)
}return this
};
s.url=((b||s.url)+"").replace(Fd,"").replace(Id,ma[1]+"//");
s.dataTypes=e.trim(s.dataType||"*").toLowerCase().split(ca);
null==s.crossDomain&&(u=nc.exec(s.url.toLowerCase())||!1,s.crossDomain=u&&u.join(":")+(u[3]?"":"http:"===u[1]?80:443)!==ma.join(":")+(ma[3]?"":"http:"===ma[1]?80:443));
s.data&&s.processData&&"string"!=typeof s.data&&(s.data=e.param(s.data,
s.traditional));
va(Va,s,d,E);
if(2===D)return E;
r=s.global;
s.type=s.type.toUpperCase();
s.hasContent=!Hd.test(s.type);
r&&0===e.active++&&e.event.trigger("ajaxStart");
if(!s.hasContent&&(s.data&&(s.url+=(mc.test(s.url)?"&":"?")+s.data,delete s.data),g=s.url,!1===s.cache)){
u=e.now();
var J=s.url.replace(Kd,"$1_="+u);
s.url=J+(J===s.url?(mc.test(s.url)?"&":"?")+"_="+u:"")
}(s.data&&s.hasContent&&!1!==s.contentType||d.contentType)&&E.setRequestHeader("Content-Type",s.contentType);
s.ifModified&&(g=g||s.url,
e.lastModified[g]&&E.setRequestHeader("If-Modified-Since",e.lastModified[g]),e.etag[g]&&E.setRequestHeader("If-None-Match",e.etag[g]));
E.setRequestHeader("Accept",s.dataTypes[0]&&s.accepts[s.dataTypes[0]]?s.accepts[s.dataTypes[0]]+("*"!==s.dataTypes[0]?", "+qc+";
 q=0.01":""):s.accepts["*"]);
for(v in s.headers)E.setRequestHeader(v,s.headers[v]);
if(!s.beforeSend||!1!==s.beforeSend.call(B,E,s)&&2!==D){
H="abort";
for(v in{
success:1,error:1,complete:1
})E[v](s[v]);
if(p=va(pc,s,d,E)){
E.readyState=1;
r&&y.trigger("ajaxSend",
[E,s]);
s.async&&0<s.timeout&&(t=setTimeout(function(){
E.abort("timeout")
},s.timeout));
try{
D=1,p.send(C,f)
}catch(G){
if(2>D)f(-1,G);
else throw G;

}
}else f(-1,"No Transport");
return E
}return E.abort()
},active:0,lastModified:{

},etag:{

}
});
var rc=[],Ld=/\?/,Ra=/(=)\?(?=&|$)|\?\?/,Md=e.now();
e.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var b=rc.pop()||e.expando+"_"+Md++;
return this[b]=!0,b
}
});
e.ajaxPrefilter("json jsonp",function(d,f,g){
var l,m,p,t=d.data,u=d.url,s=!1!==d.jsonp,r=s&&Ra.test(u),
v=s&&!r&&"string"==typeof t&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Ra.test(t);
if("jsonp"===d.dataTypes[0]||r||v)return l=d.jsonpCallback=e.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,m=b[l],r?d.url=u.replace(Ra,"$1"+l):v?d.data=t.replace(Ra,"$1"+l):s&&(d.url+=(Ld.test(u)?"&":"?")+d.jsonp+"="+l),d.converters["script json"]=function(){
return p||e.error(l+" was not called"),p[0]
},d.dataTypes[0]="json",b[l]=function(){
p=arguments
},g.always(function(){
b[l]=
m;
d[l]&&(d.jsonpCallback=f.jsonpCallback,rc.push(l));
p&&e.isFunction(m)&&m(p[0]);
p=m=c
}),"script"
});
e.ajaxSetup({
accepts:{
script:"text/javascript, application/javascript, application/ecmascript, application/x-ecmascript"
},contents:{
script:/javascript|ecmascript/
},converters:{
"text script":function(b){
return e.globalEval(b),b
}
}
});
e.ajaxPrefilter("script",function(b){
b.cache===c&&(b.cache=!1);
b.crossDomain&&(b.type="GET",b.global=!1)
});
e.ajaxTransport("script",function(b){
if(b.crossDomain){
var d,f=
y.head||y.getElementsByTagName("head")[0]||y.documentElement;
return{
send:function(e,g){
d=y.createElement("script");
d.async="async";
b.scriptCharset&&(d.charset=b.scriptCharset);
d.src=b.url;
d.onload=d.onreadystatechange=function(b,e){
if(e||!d.readyState||/loaded|complete/.test(d.readyState))d.onload=d.onreadystatechange=null,f&&d.parentNode&&f.removeChild(d),d=c,e||g(200,"success")
};
f.insertBefore(d,f.firstChild)
},abort:function(){
d&&d.onload(0,1)
}
}
}
});
var na,qb=b.ActiveXObject?function(){
for(var b in na)na[b](0,
1)
}:!1,Nd=0;
e.ajaxSettings.xhr=b.ActiveXObject?function(){
var c;
if(!(c=!this.isLocal&&Ab()))a:{
try{
c=new b.ActiveXObject("Microsoft.XMLHTTP");
break a
}catch(d){

}c=void 0
}return c
}:Ab;
var rb=e.ajaxSettings.xhr();
e.extend(e.support,{
ajax:!!rb,cors:!!rb&&"withCredentials"in rb
});
e.support.ajax&&e.ajaxTransport(function(d){
if(!d.crossDomain||e.support.cors){
var f;
return{
send:function(g,l){
var m,p,t=d.xhr();
d.username?t.open(d.type,d.url,d.async,d.username,d.password):t.open(d.type,d.url,d.async);
if(d.xhrFields)for(p in d.xhrFields)t[p]=
d.xhrFields[p];
d.mimeType&&t.overrideMimeType&&t.overrideMimeType(d.mimeType);
!d.crossDomain&&!g["X-Requested-With"]&&(g["X-Requested-With"]="XMLHttpRequest");
try{
for(p in g)t.setRequestHeader(p,g[p])
}catch(u){

}t.send(d.hasContent&&d.data||null);
f=function(b,g){
var n,p,u,s,r;
try{
if(f&&(g||4===t.readyState))if(f=c,m&&(t.onreadystatechange=e.noop,qb&&delete na[m]),g)4!==t.readyState&&t.abort();
else{
n=t.status;
u=t.getAllResponseHeaders();
s={

};
(r=t.responseXML)&&r.documentElement&&(s.xml=r);
try{
s.text=
t.responseText
}catch(v){

}try{
p=t.statusText
}catch(B){
p=""
}!n&&d.isLocal&&!d.crossDomain?n=s.text?200:404:1223===n&&(n=204)
}
}catch(K){
g||l(-1,K)
}s&&l(n,p,s,u)
};
d.async?4===t.readyState?setTimeout(f,0):(m=++Nd,qb&&(na||(na={

},e(b).unload(qb)),na[m]=f),t.onreadystatechange=f):f()
},abort:function(){
f&&f(0,1)
}
}
}
});
var wa,Sa,Od=/^(?:toggle|show|hide)$/,Pd=RegExp("^(?:([-+])=|)("+Aa+")([a-z%]*)$","i"),Qd=/queueHooks$/,xa=[function(b,c,d){
var f,g,l,m,p,t,u=this,s=b.style,r={

},v=[],B=b.nodeType&&I(b);
d.queue||
(p=e._queueHooks(b,"fx"),null==p.unqueued&&(p.unqueued=0,t=p.empty.fire,p.empty.fire=function(){
p.unqueued||t()
}),p.unqueued++,u.always(function(){
u.always(function(){
p.unqueued--;
e.queue(b,"fx").length||p.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[s.overflow,s.overflowX,s.overflowY],"inline"===e.css(b,"display")&&"none"===e.css(b,"float")&&(!e.support.inlineBlockNeedsLayout||"inline"===vb(b.nodeName)?s.display="inline-block":s.zoom=1));
d.overflow&&(s.overflow="hidden",
e.support.shrinkWrapBlocks||u.done(function(){
s.overflow=d.overflow[0];
s.overflowX=d.overflow[1];
s.overflowY=d.overflow[2]
}));
for(f in c)g=c[f],Od.exec(g)&&(delete c[f],g!==(B?"hide":"show")&&v.push(f));
if(g=v.length){
l=e._data(b,"fxshow")||e._data(b,"fxshow",{

});
B?e(b).show():u.done(function(){
e(b).hide()
});
u.done(function(){
var c;
e.removeData(b,"fxshow",!0);
for(c in r)e.style(b,c,r[c])
});
for(f=0;
f<g;
f++)c=v[f],m=u.createTween(c,B?l[c]:0),r[c]=l[c]||e.style(b,c),c in l||(l[c]=m.start,B&&(m.end=m.start,
m.start="width"===c||"height"===c?1:0))
}
}],pa={
"*":[function(b,c){
var d,f,g=this.createTween(b,c),l=Pd.exec(c),m=g.cur(),p=+m||0,t=1,u=20;
if(l){
d=+l[2];
f=l[3]||(e.cssNumber[b]?"":"px");
if("px"!==f&&p){
p=e.css(g.elem,b,!0)||d||1;
do t=t||".5",p/=t,e.style(g.elem,b,p+f);
while(t!==(t=g.cur()/m)&&1!==t&&--u)
}g.unit=f;
g.start=p;
g.end=l[1]?p+(l[1]+1)*d:d
}return g
}]
};
e.Animation=e.extend(Cb,{
tweener:function(b,c){
e.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,f=0,g=b.length;
f<g;
f++)d=b[f],pa[d]=pa[d]||
[],pa[d].unshift(c)
},prefilter:function(b,c){
c?xa.unshift(b):xa.push(b)
}
});
e.Tween=M;
M.prototype={
constructor:M,init:function(b,c,d,f,g,l){
this.elem=b;
this.prop=d;
this.easing=g||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=f;
this.unit=l||(e.cssNumber[d]?"":"px")
},cur:function(){
var b=M.propHooks[this.prop];
return b&&b.get?b.get(this):M.propHooks._default.get(this)
},run:function(b){
var c,d=M.propHooks[this.prop];
return this.options.duration?this.pos=c=e.easing[this.easing](b,this.options.duration*
b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),d&&d.set?d.set(this):M.propHooks._default.set(this),this
}
};
M.prototype.init.prototype=M.prototype;
M.propHooks={
_default:{
get:function(b){
var c;
return null==b.elem[b.prop]||b.elem.style&&null!=b.elem.style[b.prop]?(c=e.css(b.elem,b.prop,!1,""),!c||"auto"===c?0:c):b.elem[b.prop]
},set:function(b){
e.fx.step[b.prop]?e.fx.step[b.prop](b):b.elem.style&&
(null!=b.elem.style[e.cssProps[b.prop]]||e.cssHooks[b.prop])?e.style(b.elem,b.prop,b.now+b.unit):b.elem[b.prop]=b.now
}
}
};
M.propHooks.scrollTop=M.propHooks.scrollLeft={
set:function(b){
b.elem.nodeType&&b.elem.parentNode&&(b.elem[b.prop]=b.now)
}
};
e.each(["toggle","show","hide"],function(b,c){
var d=e.fn[c];
e.fn[c]=function(f,g,l){
return null==f||"boolean"==typeof f||!b&&e.isFunction(f)&&e.isFunction(g)?d.apply(this,arguments):this.animate(ya(c,!0),f,g,l)
}
});
e.fn.extend({
fadeTo:function(b,c,d,f){
return this.filter(I).css("opacity",
0).show().end().animate({
opacity:c
},b,d,f)
},animate:function(b,c,d,f){
var g=e.isEmptyObject(b),l=e.speed(c,d,f);
c=function(){
var c=Cb(this,e.extend({

},b),l);
g&&c.stop(!0)
};
return g||!1===l.queue?this.each(c):this.queue(l.queue,c)
},stop:function(b,d,f){
var g=function(b){
var c=b.stop;
delete b.stop;
c(f)
};
return"string"!=typeof b&&(f=d,d=b,b=c),d&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,d=null!=b&&b+"queueHooks",l=e.timers,j=e._data(this);
if(d)j[d]&&j[d].stop&&g(j[d]);
else for(d in j)j[d]&&
j[d].stop&&Qd.test(d)&&g(j[d]);
for(d=l.length;
d--;
)l[d].elem===this&&(null==b||l[d].queue===b)&&(l[d].anim.stop(f),c=!1,l.splice(d,1));
(c||!f)&&e.dequeue(this,b)
})
}
});
e.each({
slideDown:ya("show"),slideUp:ya("hide"),slideToggle:ya("toggle"),fadeIn:{
opacity:"show"
},fadeOut:{
opacity:"hide"
},fadeToggle:{
opacity:"toggle"
}
},function(b,c){
e.fn[b]=function(b,d,f){
return this.animate(c,b,d,f)
}
});
e.speed=function(b,c,d){
var f=b&&"object"==typeof b?e.extend({

},b):{
complete:d||!d&&c||e.isFunction(b)&&b,duration:b,
easing:d&&c||c&&!e.isFunction(c)&&c
};
f.duration=e.fx.off?0:"number"==typeof f.duration?f.duration:f.duration in e.fx.speeds?e.fx.speeds[f.duration]:e.fx.speeds._default;
if(null==f.queue||!0===f.queue)f.queue="fx";
return f.old=f.complete,f.complete=function(){
e.isFunction(f.old)&&f.old.call(this);
f.queue&&e.dequeue(this,f.queue)
},f
};
e.easing={
linear:function(b){
return b
},swing:function(b){
return 0.5-Math.cos(b*Math.PI)/2
}
};
e.timers=[];
e.fx=M.prototype.init;
e.fx.tick=function(){
for(var b,c=e.timers,
d=0;
d<c.length;
d++)b=c[d],!b()&&c[d]===b&&c.splice(d--,1);
c.length||e.fx.stop()
};
e.fx.timer=function(b){
b()&&e.timers.push(b)&&!Sa&&(Sa=setInterval(e.fx.tick,e.fx.interval))
};
e.fx.interval=13;
e.fx.stop=function(){
clearInterval(Sa);
Sa=null
};
e.fx.speeds={
slow:600,fast:200,_default:400
};
e.fx.step={

};
e.expr&&e.expr.filters&&(e.expr.filters.animated=function(b){
return e.grep(e.timers,function(c){
return b===c.elem
}).length
});
var sc=/^(?:body|html)$/i;
e.fn.offset=function(b){
if(arguments.length)return b===
c?this:this.each(function(c){
e.offset.setOffset(this,b,c)
});
var d,f,g,l,m,p,t,u={
top:0,left:0
},s=this[0],r=s&&s.ownerDocument;
if(r)return(f=r.body)===s?e.offset.bodyOffset(s):(d=r.documentElement,e.contains(d,s)?("undefined"!=typeof s.getBoundingClientRect&&(u=s.getBoundingClientRect()),g=Db(r),l=d.clientTop||f.clientTop||0,m=d.clientLeft||f.clientLeft||0,p=g.pageYOffset||d.scrollTop,t=g.pageXOffset||d.scrollLeft,{
top:u.top+p-l,left:u.left+t-m
}):u)
};
e.offset={
bodyOffset:function(b){
var c=b.offsetTop,
d=b.offsetLeft;
return e.support.doesNotIncludeMarginInBodyOffset&&(c+=parseFloat(e.css(b,"marginTop"))||0,d+=parseFloat(e.css(b,"marginLeft"))||0),{
top:c,left:d
}
},setOffset:function(b,c,d){
var f=e.css(b,"position");
"static"===f&&(b.style.position="relative");
var g=e(b),l=g.offset(),m=e.css(b,"top"),p=e.css(b,"left"),t={

},u={

},s,r;
("absolute"===f||"fixed"===f)&&-1<e.inArray("auto",[m,p])?(u=g.position(),s=u.top,r=u.left):(s=parseFloat(m)||0,r=parseFloat(p)||0);
e.isFunction(c)&&(c=c.call(b,d,l));
null!=
c.top&&(t.top=c.top-l.top+s);
null!=c.left&&(t.left=c.left-l.left+r);
"using"in c?c.using.call(b,t):g.css(t)
}
};
e.fn.extend({
position:function(){
if(this[0]){
var b=this[0],c=this.offsetParent(),d=this.offset(),f=sc.test(c[0].nodeName)?{
top:0,left:0
}:c.offset();
return d.top-=parseFloat(e.css(b,"marginTop"))||0,d.left-=parseFloat(e.css(b,"marginLeft"))||0,f.top+=parseFloat(e.css(c[0],"borderTopWidth"))||0,f.left+=parseFloat(e.css(c[0],"borderLeftWidth"))||0,{
top:d.top-f.top,left:d.left-f.left
}
}
},offsetParent:function(){
return this.map(function(){
for(var b=
this.offsetParent||y.body;
b&&!sc.test(b.nodeName)&&"static"===e.css(b,"position");
)b=b.offsetParent;
return b||y.body
})
}
});
e.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,d){
var f=/Y/.test(d);
e.fn[b]=function(g){
return e.access(this,function(b,g,l){
var m=Db(b);
if(l===c)return m?d in m?m[d]:m.document.documentElement[g]:b[g];
m?m.scrollTo(f?e(m).scrollLeft():l,f?l:e(m).scrollTop()):b[g]=l
},b,g,arguments.length,null)
}
});
e.each({
Height:"height",Width:"width"
},function(b,d){
e.each({
padding:"inner"+
b,content:d,"":"outer"+b
},function(f,g){
e.fn[g]=function(g,l){
var m=arguments.length&&(f||"boolean"!=typeof g),p=f||(!0===g||!0===l?"margin":"border");
return e.access(this,function(d,f,g){
var l;
return e.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(l=d.documentElement,Math.max(d.body["scroll"+b],l["scroll"+b],d.body["offset"+b],l["offset"+b],l["client"+b])):g===c?e.css(d,f,g,p):e.style(d,f,g,p)
},d,m?g:c,m,null)
}
})
});
b.jQuery=b.$=e;
"function"==typeof define&&define.amd&&define.amd.jQuery&&
define("jquery",[],function(){
return e
})
})(window);

var portraitMode=!0,mobilePortraitWidth=480,mobilePortraitHeight=640,mobileLandscapeWidth=640,mobileLandscapeHeight=480,mobileWidth=portraitMode?mobilePortraitWidth:mobileLandscapeWidth,mobileHeight=portraitMode?mobilePortraitHeight:mobileLandscapeHeight,desktopWidth=480,desktopHeight=640,w,h,multiplier,destW,destH,dynamicClickableEntityDivs={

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
ig.ua.mobile&&ig.game.resumeGame();
ig.game&&ig.game.pressMute()
}),$(window).blur(function(){
ig.game&&ig.game.pressMute()
})):(window.onfocus=function(){
ig.ua.mobile&&ig.game.resumeGame();
ig.game&&ig.game.pressMute()
},window.onblur=function(){
ig.game&&ig.game.pressMute()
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
var g=c[d].split("=");
if(decodeURIComponent(g[0])==b)return decodeURIComponent(g[1])
}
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
var l=document.createElement("object");

l.id="jukebox-flashstream-"+this.id;
l.setAttribute("type","application/x-shockwave-flash");
l.setAttribute("classid","clsid:d27cdb6e-ae6d-11cf-96b8-444553540000");
l.setAttribute("width","0");
l.setAttribute("height","0");
f.movie=d+"?x="+(Date.now?Date.now():+new Date);
f.flashvars=b.join("&amp;
");
for(g in f)b=document.createElement("param"),b.setAttribute("name",g),b.setAttribute("value",f[g]),l.appendChild(b);
c.outerHTML=l.outerHTML;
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
d,g,f=0,l=c.length;
f<l;
f++)if(g=c[f].e,c[f].m.length&&"object"===typeof c[f].m)for(var m=0,r=c[f].m.length;
m<r;
m++)if(d=c[f].m[m],""!==b.canPlayType(d)){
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
}catch(p){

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
function b(b,f,l,m){
try{
var r=window.XDomainRequest?new XDomainRequest:new XMLHttpRequest,p;
switch(b){
case "single-metric-write":p=c+"/metric/write/"+d+"/"+f+"/"+l;
break;
case "single-metric-read":p=c+"/metric/read/single/"+d+"/"+f;
break;
case "multi-metric-write":p=c+"/metric/write";
break;
case "multi-metric-read":p=c+"/metric/read/multi/"+d+"?"+f;
break;
case "leaderboard-read":p=c+"/leaderboard/read/"+d+"?"+f;
break;
case "leaderboard-write":break;
default:console.log("no mode found")
}r.onerror=
function(){
console.log(r.responseText)
};
r.onload=function(){
var b=JSON.parse(r.responseText);
m?(console.log("passing to callback ..."),m(b)):console.log(b)
};
window.XDomainRequest?r.open("GET",p):r.open("GET",p,!0);
r.send()
}catch(u){
console.log(u)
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
var f={

};
f.data=JSON.stringify(b);
f.game_key=d;
try{
$.post(c+"/metric/write",f,function(b){
console.log("Response: "+b)
})
}catch(l){
console.log(l)
}
},Read:function(c,d,l){
var m="";
for(i=0;
i<c.length;
i++)m+="metric_name=",m+=c[i],i!=c.length-1&&(m+="&");
m+=l?"&rank_ascending=yes":"&rank_ascending=no";
console.log(m);
b("multi-metric-read",m,0,d)
}
};
MarketJS.Player={

};
MarketJS.Player.Read={
Leaderboard:function(b,f,l){
b=c+"/read/player/game/leaderboard/"+b+"/"+f+
"/"+d;
f={

};
try{
$.get(b,f,l,"json")
}catch(m){
console.log(m)
}
}
};
MarketJS.Login={
Basic:function(b,f){
var l={

};
l.game_key=d;
l.login_method="basic";
for(var m in b)l[m]=b[m];
console.log("login payload:",l);
try{
$.post(c+"/login",l,f)
}catch(r){
console.log(r)
}
}
};
MarketJS.Leaderboard={
Write:function(b,f,l,m){
var r={

};
r.game_key=d;
r.player_key=b;
r.metric_name=f;
r.metric_value=l;
r.cumulative=m?"true":"false";
try{
$.post(c+"/write/leaderboard",r,function(b){
console.log("Response: "+b)
})
}catch(p){
console.log(p)
}
},
Read:function(c,d,l,m){
c="metric_name="+c+(d?"&rank_ascending=yes":"&rank_ascending=no");
c+="&metric_count=";
c+=l;
b("leaderboard-read",c,0,m)
}
};
MarketJS.Platform={
Read:function(){
var b=/iPhone/i.test(navigator.userAgent),c=/iPad/i.test(navigator.userAgent),d=/android/i.test(navigator.userAgent),m=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(navigator.userAgent);
return b?"iPhone":c?"iPad":d?"Android":m?"WebView":"Web"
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
var c=r[b];
return"string"===typeof c?c:"\\u"+("0000"+b.charCodeAt(0).toString(16)).slice(-4)
})+'"':'"'+b+'"'
}function d(b,f){
var g,s,r,L,I=l,F,A=f[b];
A&&"object"===typeof A&&"function"===typeof A.toJSON&&(A=A.toJSON(b));
"function"===typeof p&&(A=p.call(f,b,A));
switch(typeof A){
case "string":return c(A);
case "number":return isFinite(A)?String(A):"null";
case "boolean":case "null":return String(A);

case "object":if(!A)return"null";
l+=m;
F=[];
if("[object Array]"===Object.prototype.toString.apply(A)){
L=A.length;
for(g=0;
g<L;
g+=1)F[g]=d(g,A)||"null";
r=0===F.length?"[]":l?"[\n"+l+F.join(",\n"+l)+"\n"+I+"]":"["+F.join(",")+"]";
l=I;
return r
}if(p&&"object"===typeof p){
L=p.length;
for(g=0;
g<L;
g+=1)s=p[g],"string"===typeof s&&(r=d(s,A))&&F.push(c(s)+(l?": ":":")+r)
}else for(s in A)Object.hasOwnProperty.call(A,s)&&(r=d(s,A))&&F.push(c(s)+(l?": ":":")+r);
r=0===F.length?"{

}":l?"{
\n"+l+F.join(",\n"+l)+"\n"+
I+"
}":"{
"+F.join(",")+"
}";
l=I;
return r
}
}"function"!==typeof Date.prototype.toJSON&&(Date.prototype.toJSON=function(){
return isFinite(this.valueOf())?this.getUTCFullYear()+"-"+b(this.getUTCMonth()+1)+"-"+b(this.getUTCDate())+"T"+b(this.getUTCHours())+":"+b(this.getUTCMinutes())+":"+b(this.getUTCSeconds())+"Z":null
},String.prototype.toJSON=Number.prototype.toJSON=Boolean.prototype.toJSON=function(){
return this.valueOf()
});
var g=/[\u0000\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,
f=/[\\\"\x00-\x1f\x7f-\x9f\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,l,m,r={
"\b":"\\b","\t":"\\t","\n":"\\n","\f":"\\f","\r":"\\r",'"':'\\"',"\\":"\\\\"
},p;
"function"!==typeof JSON.stringify&&(JSON.stringify=function(b,c,f){
var g;
m=l="";
if("number"===typeof f)for(g=0;
g<f;
g+=1)m+=" ";
else"string"===typeof f&&(m=f);
if((p=c)&&"function"!==typeof c&&("object"!==typeof c||"number"!==typeof c.length))throw Error("JSON.stringify");
return d("",{
"":b
})
});

"function"!==typeof JSON.parse&&(JSON.parse=function(b,c){
function d(b,f){
var g,l,m=b[f];
if(m&&"object"===typeof m)for(g in m)Object.hasOwnProperty.call(m,g)&&(l=d(m,g),void 0!==l?m[g]=l:delete m[g]);
return c.call(b,f,m)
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
this.createjs=this.createjs||{

};

(function(){
var b=function(){
this.initialize()
},c=b.prototype;
b.initialize=function(b){
b.addEventListener=c.addEventListener;
b.removeEventListener=c.removeEventListener;
b.removeAllEventListeners=c.removeAllEventListeners;
b.hasEventListener=c.hasEventListener;
b.dispatchEvent=c.dispatchEvent
};
c._listeners=null;
c.initialize=function(){

};
c.addEventListener=function(b,c){
var f=this._listeners;
f?this.removeEventListener(b,c):f=this._listeners={

};
var l=f[b];
l||(l=f[b]=[]);
l.push(c);
return c
};
c.removeEventListener=
function(b,c){
var f=this._listeners;
if(f){
var l=f[b];
if(l)for(var m=0,r=l.length;
m<r;
m++)if(l[m]==c){
1==r?delete f[b]:l.splice(m,1);
break
}
}
};
c.removeAllEventListeners=function(b){
b?this._listeners&&delete this._listeners[b]:this._listeners=null
};
c.dispatchEvent=function(b,c){
var f=!1,l=this._listeners;
if(b&&l){
"string"==typeof b&&(b={
type:b
});
b.target=c||this;
l=l[b.type];
if(!l)return f;
for(var l=l.slice(),m=0,r=l.length;
m<r;
m++){
var p=l[m];
p instanceof Function?f=f||p.apply(null,[b]):p.handleEvent&&
(f=f||p.handleEvent(b))
}
}return!!f
};
c.hasEventListener=function(b){
var c=this._listeners;
return!(!c||!c[b])
};
c.toString=function(){
return"[EventDispatcher]"
};
createjs.EventDispatcher=b
})();
this.createjs=this.createjs||{

};

(function(){
function b(){
throw"Sound cannot be instantiated";

}function c(b,c){
this.init(b,c)
}function d(){

}b.DELIMITER="|";
b.AUDIO_TIMEOUT=8E3;
b.INTERRUPT_ANY="any";
b.INTERRUPT_EARLY="early";
b.INTERRUPT_LATE="late";
b.INTERRUPT_NONE="none";
b.PLAY_INITED="playInited";
b.PLAY_SUCCEEDED="playSucceeded";
b.PLAY_INTERRUPTED="playInterrupted";
b.PLAY_FINISHED="playFinished";
b.PLAY_FAILED="playFailed";
b.SUPPORTED_EXTENSIONS="mp3 ogg mpeg wav m4a mp4 aiff wma mid".split(" ");
b.EXTENSION_MAP={
m4a:"mp4"
};
b.FILE_PATTERN=
/(\w+:\/{
2
})?((?:\w+\.){
2
}\w+)?(\/?[\S]+\/|\/)?([\w\-%\.]+)(?:\.)(\w+)?(\?\S+)?/i;
b.defaultInterruptBehavior=b.INTERRUPT_NONE;
b.lastId=0;
b.activePlugin=null;
b.pluginsRegistered=!1;
b.masterVolume=1;
b.masterMute=!1;
b.instances=[];
b.idHash={

};
b.preloadHash={

};
b.defaultSoundInstance=null;
b.addEventListener=null;
b.removeEventListener=null;
b.removeAllEventListeners=null;
b.dispatchEvent=null;
b.hasEventListener=null;
b._listeners=null;
createjs.EventDispatcher.initialize(b);
b.onLoadComplete=null;
b.sendLoadComplete=
function(c){
if(b.preloadHash[c])for(var d=0,g=b.preloadHash[c].length;
d<g;
d++){
var r=b.preloadHash[c][d],r={
target:this,type:"loadComplete",src:r.src,id:r.id,data:r.data
};
b.preloadHash[c][d]=!0;
b.onLoadComplete&&b.onLoadComplete(r);
b.dispatchEvent(r)
}
};
b.getPreloadHandlers=function(){
return{
callback:createjs.proxy(b.initLoad,b),types:["sound"],extensions:b.SUPPORTED_EXTENSIONS
}
};
b.registerPlugin=function(c){
b.pluginsRegistered=!0;
return null==c?!1:c.isSupported()?(b.activePlugin=new c,!0):!1
};
b.registerPlugins=
function(c){
for(var d=0,g=c.length;
d<g;
d++)if(b.registerPlugin(c[d]))return!0;
return!1
};
b.initializeDefaultPlugins=function(){
return null!=b.activePlugin?!0:b.pluginsRegistered?!1:b.registerPlugins([createjs.WebAudioPlugin,createjs.HTMLAudioPlugin])?!0:!1
};
b.isReady=function(){
return null!=b.activePlugin
};
b.getCapabilities=function(){
return null==b.activePlugin?null:b.activePlugin.capabilities
};
b.getCapability=function(c){
return null==b.activePlugin?null:b.activePlugin.capabilities[c]
};
b.initLoad=
function(c,d,g,r){
c=b.registerSound(c,g,r,!1);
return null==c?!1:c
};
b.registerSound=function(d,g,m,r){
if(!b.initializeDefaultPlugins())return!1;
d instanceof Object&&(d=d.src,g=d.id,m=d.data);
var p=b.parsePath(d,"sound",g,m);
if(null==p)return!1;
null!=g&&(b.idHash[g]=p.src);
var u=null;
null!=m&&(isNaN(m.channels)?isNaN(m)||(u=parseInt(m)):u=parseInt(m.channels));
var v=b.activePlugin.register(p.src,u);
null!=v&&(null!=v.numChannels&&(u=v.numChannels),c.create(p.src,u),null==m||!isNaN(m)?m=p.data=u||c.maxPerChannel():
m.channels=p.data.channels=u||c.maxPerChannel(),null!=v.tag?p.tag=v.tag:v.src&&(p.src=v.src),null!=v.completeHandler&&(p.completeHandler=v.completeHandler),p.type=v.type);
!1!=r&&(b.preloadHash[p.src]||(b.preloadHash[p.src]=[]),b.preloadHash[p.src].push({
src:d,id:g,data:m
}),1==b.preloadHash[p.src].length&&b.activePlugin.preload(p.src,v));
return p
};
b.registerManifest=function(b){
for(var c=[],d=0,g=b.length;
d<g;
d++)c[d]=createjs.Sound.registerSound(b[d].src,b[d].id,b[d].data,b[d].preload);
return c
};

b.loadComplete=function(c){
var d=b.parsePath(c,"sound");
c=d?b.getSrcById(d.src):b.getSrcById(c);
return!0==b.preloadHash[c][0]
};
b.parsePath=function(c,d,g,r){
"string"!=typeof c&&(c=c.toString());
c=c.split(b.DELIMITER);
d={
type:d||"sound",id:g,data:r
};
g=b.getCapabilities();
r=0;
for(var p=c.length;
r<p;
r++){
var u=c[r],v=u.match(b.FILE_PATTERN);
if(null==v)return!1;
var t=v[4],v=v[5];
if(g[v]&&-1<b.SUPPORTED_EXTENSIONS.indexOf(v))return d.name=t,d.src=u,d.extension=v,d
}return null
};
b.play=function(c,d,g,r,
p,u,v){
c=b.createInstance(c);
b.playInstance(c,d,g,r,p,u,v)||c.playFailed();
return c
};
b.createInstance=function(d){
if(!b.initializeDefaultPlugins())return b.defaultSoundInstance;
var g=b.parsePath(d,"sound");
d=g?b.getSrcById(g.src):b.getSrcById(d);
var g=d.lastIndexOf("."),m=d.slice(g+1);
-1!=g&&-1<b.SUPPORTED_EXTENSIONS.indexOf(m)?(c.create(d),d=b.activePlugin.create(d)):d=b.defaultSoundInstance;
d.uniqueId=b.lastId++;
return d
};
b.setVolume=function(c){
if(null==Number(c))return!1;
c=Math.max(0,Math.min(1,
c));
b.masterVolume=c;
if(!this.activePlugin||!this.activePlugin.setVolume||!this.activePlugin.setVolume(c))for(var d=this.instances,g=0,r=d.length;
g<r;
g++)d[g].setMasterVolume(c)
};
b.getVolume=function(){
return b.masterVolume
};
b.mute=function(b){
this.masterMute=b;
if(!this.activePlugin||!this.activePlugin.setMute||!this.activePlugin.setMute(b))for(var c=this.instances,d=0,g=c.length;
d<g;
d++)c[d].setMasterMute(b)
};
b.setMute=function(b){
if(null==b||void 0==b)return!1;
this.masterMute=b;
if(!this.activePlugin||
!this.activePlugin.setMute||!this.activePlugin.setMute(b))for(var c=this.instances,d=0,g=c.length;
d<g;
d++)c[d].setMasterMute(b);
return!0
};
b.getMute=function(){
return this.masterMute
};
b.stop=function(){
for(var b=this.instances,c=b.length;
0<c;
c--)b[c-1].stop()
};
b.playInstance=function(c,d,g,r,p,u,v){
d=d||b.defaultInterruptBehavior;
null==g&&(g=0);
null==r&&(r=c.getPosition());
null==p&&(p=0);
null==u&&(u=c.getVolume());
null==v&&(v=c.getPan());
if(0==g){
if(!b.beginPlaying(c,d,r,p,u,v))return!1
}else g=setTimeout(function(){
b.beginPlaying(c,
d,r,p,u,v)
},g),c.delayTimeoutId=g;
this.instances.push(c);
return!0
};
b.beginPlaying=function(b,d,g,r,p,u){
return!c.add(b,d)?!1:!b.beginPlaying(g,r,p,u)?(b=this.instances.indexOf(b),-1<b&&this.instances.splice(b,1),!1):!0
};
b.getSrcById=function(c){
return null==b.idHash||null==b.idHash[c]?c:b.idHash[c]
};
b.playFinished=function(b){
c.remove(b);
b=this.instances.indexOf(b);
-1<b&&this.instances.splice(b,1)
};
b.proxy=function(b,c){
return function(){
return b.apply(c,arguments)
}
};
createjs.Sound=b;
createjs.proxy=
function(b,c){
var d=Array.prototype.slice.call(arguments,2);
return function(){
return b.apply(c,Array.prototype.slice.call(arguments,0).concat(d))
}
};
c.channels={

};
c.create=function(b,d){
return null==c.get(b)?(c.channels[b]=new c(b,d),!0):!1
};
c.add=function(b,d){
var g=c.get(b.src);
return null==g?!1:g.add(b,d)
};
c.remove=function(b){
var d=c.get(b.src);
if(null==d)return!1;
d.remove(b);
return!0
};
c.maxPerChannel=function(){
return g.maxDefault
};
c.get=function(b){
return c.channels[b]
};
var g=c.prototype={
src:null,
max:null,maxDefault:100,length:0,init:function(b,c){
this.src=b;
this.max=c||this.maxDefault;
-1==this.max&&this.max==this.maxDefault;
this.instances=[]
},get:function(b){
return this.instances[b]
},add:function(b,c){
if(!this.getSlot(c,b))return!1;
this.instances.push(b);
this.length++;
return!0
},remove:function(b){
b=this.instances.indexOf(b);
if(-1==b)return!1;
this.instances.splice(b,1);
this.length--;
return!0
},getSlot:function(c){
for(var d,g,r=0,p=this.max;
r<p;
r++){
d=this.get(r);
if(null==d)return!0;
if(!(c==
b.INTERRUPT_NONE&&d.playState!=b.PLAY_FINISHED))if(0==r)g=d;
else if(d.playState==b.PLAY_FINISHED||d==b.PLAY_INTERRUPTED||d==b.PLAY_FAILED)g=d;
else if(c==b.INTERRUPT_EARLY&&d.getPosition()<g.getPosition()||c==b.INTERRUPT_LATE&&d.getPosition()>g.getPosition())g=d
}return null!=g?(g.interrupt(),this.remove(g),!0):!1
},toString:function(){
return"[Sound SoundChannel]"
}
};
b.defaultSoundInstance=new function(){
this.isDefault=!0;
this.addEventListener=this.removeEventListener=this.removeAllEventListener=this.dispatchEvent=
this.hasEventListener=this._listeners=this.interrupt=this.playFailed=this.pause=this.resume=this.play=this.beginPlaying=this.cleanUp=this.stop=this.setMasterVolume=this.setVolume=this.mute=this.setMute=this.getMute=this.setPan=this.getPosition=this.setPosition=function(){
return!1
};
this.getVolume=this.getPan=this.getDuration=function(){
return 0
};
this.playState=b.PLAY_FAILED;
this.toString=function(){
return"[Sound Default Sound Instance]"
}
};
d.init=function(){
var b=navigator.userAgent;
d.isFirefox=-1<
b.indexOf("Firefox");
d.isOpera=null!=window.opera;
d.isChrome=-1<b.indexOf("Chrome");
d.isIOS=-1<b.indexOf("iPod")||-1<b.indexOf("iPhone")||-1<b.indexOf("iPad");
d.isAndroid=-1<b.indexOf("Android");
d.isBlackberry=-1<b.indexOf("Blackberry")
};
d.init();
createjs.Sound.BrowserDetect=d
})();
this.createjs=this.createjs||{

};

(function(){
function b(){
this.init()
}function c(b,c){
this.init(b,c)
}function d(b,c){
this.init(b,c)
}b.capabilities=null;
b.isSupported=function(){
if("file:"==location.protocol)return!1;
b.generateCapabilities();
return null==b.context?!1:!0
};
b.generateCapabilities=function(){
if(null==b.capabilities){
var c=document.createElement("audio");
if(null==c.canPlayType)return null;
if(window.webkitAudioContext)b.context=new webkitAudioContext;
else if(window.AudioContext)b.context=new AudioContext;
else return null;

b.capabilities={
panning:!0,volume:!0,tracks:-1
};
for(var d=createjs.Sound.SUPPORTED_EXTENSIONS,l=createjs.Sound.EXTENSION_MAP,m=0,r=d.length;
m<r;
m++){
var p=d[m],u=l[p]||p;
b.capabilities[p]="no"!=c.canPlayType("audio/"+p)&&""!=c.canPlayType("audio/"+p)||"no"!=c.canPlayType("audio/"+u)&&""!=c.canPlayType("audio/"+u)
}2>b.context.destination.numberOfChannels&&(b.capabilities.panning=!1);
b.dynamicsCompressorNode=b.context.createDynamicsCompressor();
b.dynamicsCompressorNode.connect(b.context.destination);

b.gainNode=b.context.createGainNode();
b.gainNode.connect(b.dynamicsCompressorNode)
}
};
b.prototype={
capabilities:null,volume:1,context:null,dynamicsCompressorNode:null,gainNode:null,arrayBuffers:null,init:function(){
this.capabilities=b.capabilities;
this.arrayBuffers={

};
this.context=b.context;
this.gainNode=b.gainNode;
this.dynamicsCompressorNode=b.dynamicsCompressorNode
},register:function(b){
this.arrayBuffers[b]=!0;
return{
tag:new d(b,this)
}
},isPreloadStarted:function(b){
return null!=this.arrayBuffers[b]
},
isPreloadComplete:function(b){
return!(null==this.arrayBuffers[b]||!0==this.arrayBuffers[b])
},removeFromPreload:function(b){
delete this.arrayBuffers[b]
},addPreloadResults:function(b,c){
this.arrayBuffers[b]=c
},handlePreloadComplete:function(){
createjs.Sound.sendLoadComplete(this.src)
},preload:function(b){
this.arrayBuffers[b]=!0;
b=new d(b,this);
b.onload=this.handlePreloadComplete;
b.load()
},create:function(b){
this.isPreloadStarted(b)||this.preload(b);
return new c(b,this)
},setVolume:function(b){
this.volume=
b;
this.updateVolume();
return!0
},updateVolume:function(){
var b=createjs.Sound.masterMute?0:this.volume;
b!=this.gainNode.gain.value&&(this.gainNode.gain.value=b)
},getVolume:function(){
return this.volume
},setMute:function(){
this.updateVolume();
return!0
},toString:function(){
return"[WebAudioPlugin]"
}
};
createjs.WebAudioPlugin=b;
c.prototype={
src:null,uniqueId:-1,playState:null,owner:null,offset:0,delay:0,volume:1,pan:0,duration:0,remainingLoops:0,delayTimeoutId:null,soundCompleteTimeout:null,panNode:null,
gainNode:null,sourceNode:null,muted:!1,paused:!1,startTime:0,addEventListener:null,removeEventListener:null,removeAllEventListeners:null,dispatchEvent:null,hasEventListener:null,_listeners:null,endedHandler:null,readyHandler:null,stalledHandler:null,onReady:null,onPlaySucceeded:null,onPlayInterrupted:null,onPlayFailed:null,onComplete:null,onLoop:null,sendEvent:function(b){
this.dispatchEvent({
target:this,type:b
})
},init:function(b,c){
this.owner=c;
this.src=b;
this.panNode=this.owner.context.createPanner();

this.gainNode=this.owner.context.createGainNode();
this.gainNode.connect(this.panNode);
this.owner.isPreloadComplete(this.src)&&(this.duration=1E3*this.owner.arrayBuffers[this.src].duration);
this.endedHandler=createjs.proxy(this.handleSoundComplete,this);
this.readyHandler=createjs.proxy(this.handleSoundReady,this);
this.stalledHandler=createjs.proxy(this.handleSoundStalled,this)
},cleanUp:function(){
this.sourceNode&&this.sourceNode.playbackState!=this.sourceNode.UNSCHEDULED_STATE&&(this.sourceNode.noteOff(0),
this.sourceNode=null);
0!=this.panNode.numberOfOutputs&&this.panNode.disconnect(0);
clearTimeout(this.delayTimeoutId);
clearTimeout(this.soundCompleteTimeout);
null!=window.createjs&&createjs.Sound.playFinished(this)
},interrupt:function(){
this.playState=createjs.Sound.PLAY_INTERRUPTED;
if(this.onPlayInterrupted)this.onPlayInterrupted(this);
this.sendEvent("interrupted");
this.cleanUp();
this.paused=!1
},handleSoundStalled:function(){
if(null!=this.onPlayFailed)this.onPlayFailed(this);
this.sendEvent("failed")
},
handleSoundReady:function(){
null!=window.createjs&&(this.offset>this.getDuration()?this.playFailed():(0>this.offset&&(this.offset=0),this.playState=createjs.Sound.PLAY_SUCCEEDED,this.paused=!1,this.panNode.connect(this.owner.gainNode),this.sourceNode=this.owner.context.createBufferSource(),this.sourceNode.buffer=this.owner.arrayBuffers[this.src],this.duration=1E3*this.owner.arrayBuffers[this.src].duration,this.sourceNode.connect(this.gainNode),this.soundCompleteTimeout=setTimeout(this.endedHandler,
1E3*(this.sourceNode.buffer.duration-this.offset)),this.startTime=this.owner.context.currentTime-this.offset,this.sourceNode.noteGrainOn(0,this.offset,this.sourceNode.buffer.duration-this.offset)))
},play:function(b,c,d,m,r,p){
this.cleanUp();
createjs.Sound.playInstance(this,b,c,d,m,r,p)
},beginPlaying:function(b,c,d,m){
if(null!=window.createjs&&this.src){
this.offset=b/1E3;
this.remainingLoops=c;
this.setVolume(d);
this.setPan(m);
if(this.owner.isPreloadComplete(this.src))return this.handleSoundReady(null),
this.onPlaySucceeded&&this.onPlaySucceeded(this),this.sendEvent("succeeded"),1;
this.playFailed()
}
},pause:function(){
return!this.paused&&this.playState==createjs.Sound.PLAY_SUCCEEDED?(this.paused=!0,this.offset=this.owner.context.currentTime-this.startTime,this.sourceNode.noteOff(0),0!=this.panNode.numberOfOutputs&&this.panNode.disconnect(),clearTimeout(this.delayTimeoutId),clearTimeout(this.soundCompleteTimeout),!0):!1
},resume:function(){
if(!this.paused)return!1;
this.handleSoundReady(null);
return!0
},
stop:function(){
this.playState=createjs.Sound.PLAY_FINISHED;
this.cleanUp();
this.offset=0;
return!0
},setVolume:function(b){
if(null==Number(b))return!1;
this.volume=Math.max(0,Math.min(1,b));
this.updateVolume();
return!0
},updateVolume:function(){
var b=this.muted?0:this.volume;
return b!=this.gainNode.gain.value?(this.gainNode.gain.value=b,!0):!1
},getVolume:function(){
return this.volume
},mute:function(b){
this.muted=b;
this.updateVolume();
return!0
},setMute:function(b){
if(null==b||void 0==b)return!1;
this.muted=
b;
this.updateVolume();
return!0
},getMute:function(){
return this.muted
},setPan:function(b){
if(this.owner.capabilities.panning)this.panNode.setPosition(b,0,-0.5),this.pan=b;
else return!1
},getPan:function(){
return this.pan
},getPosition:function(){
return 1E3*(this.paused||null==this.sourceNode?this.offset:this.owner.context.currentTime-this.startTime)
},setPosition:function(b){
this.offset=b/1E3;
this.sourceNode&&this.sourceNode.playbackState!=this.sourceNode.UNSCHEDULED_STATE&&(this.sourceNode.noteOff(0),
clearTimeout(this.soundCompleteTimeout));
!this.paused&&this.playState==createjs.Sound.PLAY_SUCCEEDED&&this.handleSoundReady(null);
return!0
},getDuration:function(){
return this.duration
},handleSoundComplete:function(){
this.offset=0;
if(0!=this.remainingLoops){
this.remainingLoops--;
this.handleSoundReady(null);
if(null!=this.onLoop)this.onLoop(this);
this.sendEvent("loop")
}else if(null!=window.createjs){
this.playState=createjs.Sound.PLAY_FINISHED;
if(null!=this.onComplete)this.onComplete(this);
this.sendEvent("complete");

this.cleanUp()
}
},playFailed:function(){
if(null!=window.createjs){
this.playState=createjs.Sound.PLAY_FAILED;
if(null!=this.onPlayFailed)this.onPlayFailed(this);
this.sendEvent("failed");
this.cleanUp()
}
},toString:function(){
return"[WebAudioPlugin SoundInstance]"
}
};
createjs.EventDispatcher.initialize(c.prototype);
d.prototype={
request:null,owner:null,progress:-1,src:null,result:null,onload:null,onprogress:null,onError:null,init:function(b,c){
this.src=b;
this.owner=c
},load:function(b){
null!=b&&(this.src=
b);
this.request=new XMLHttpRequest;
this.request.open("GET",this.src,!0);
this.request.responseType="arraybuffer";
this.request.onload=createjs.proxy(this.handleLoad,this);
this.request.onError=createjs.proxy(this.handleError,this);
this.request.onprogress=createjs.proxy(this.handleProgress,this);
this.request.send()
},handleProgress:function(b,c){
this.progress=b/c;
if(null!=this.onprogress)this.onprogress({
loaded:b,total:c,progress:this.progress
})
},handleLoad:function(){
b.context.decodeAudioData(this.request.response,
createjs.proxy(this.handleAudioDecoded,this),createjs.proxy(this.handleError,this))
},handleAudioDecoded:function(b){
this.progress=1;
this.result=b;
this.owner.addPreloadResults(this.src,this.result);
this.onload&&this.onload()
},handleError:function(b){
this.owner.removeFromPreload(this.src);
this.onerror&&this.onerror(b)
},toString:function(){
return"[WebAudioPlugin WebAudioLoader]"
}
}
})();
this.createjs=this.createjs||{

};

(function(){
function b(){
this.init()
}function c(b,c){
this.init(b,c)
}function d(b,c){
this.init(b,c)
}function g(b){
this.init(b)
}b.MAX_INSTANCES=30;
b.capabilities=null;
b.AUDIO_READY="canplaythrough";
b.AUDIO_ENDED="ended";
b.AUDIO_ERROR="error";
b.AUDIO_STALLED="stalled";
b.isSupported=function(){
if(createjs.Sound.BrowserDetect.isIOS)return!1;
b.generateCapabilities();
return null==b.tag||null==b.capabilities?!1:!0
};
b.generateCapabilities=function(){
if(null==b.capabilities){
var c=b.tag=document.createElement("audio");

if(null==c.canPlayType)return null;
b.capabilities={
panning:!0,volume:!0,tracks:-1
};
for(var d=createjs.Sound.SUPPORTED_EXTENSIONS,g=createjs.Sound.EXTENSION_MAP,r=0,p=d.length;
r<p;
r++){
var u=d[r],v=g[u]||u;
b.capabilities[u]="no"!=c.canPlayType("audio/"+u)&&""!=c.canPlayType("audio/"+u)||"no"!=c.canPlayType("audio/"+v)&&""!=c.canPlayType("audio/"+v)
}
}
};
b.prototype={
capabilities:null,audioSources:null,defaultNumChannels:2,init:function(){
this.capabilities=b.capabilities;
this.audioSources={

}
},register:function(b,
c){
this.audioSources[b]=!0;
for(var d=g.get(b),r=null,p=c||this.defaultNumChannels,u=0;
u<p;
u++)r=this.createTag(b),d.add(r);
return{
tag:r,numChannels:p
}
},createTag:function(b){
var c=document.createElement("audio");
c.autoplay=!1;
c.preload="none";
c.src=b;
return c
},create:function(b){
if(!this.isPreloadStarted(b)){
var d=g.get(b),m=this.createTag(b);
d.add(m);
this.preload(b,{
tag:m
})
}return new c(b,this)
},isPreloadStarted:function(b){
return null!=this.audioSources[b]
},preload:function(b,c){
this.audioSources[b]=
!0;
new d(b,c.tag)
},toString:function(){
return"[HTMLAudioPlugin]"
}
};
createjs.HTMLAudioPlugin=b;
c.prototype={
src:null,uniqueId:-1,playState:null,owner:null,loaded:!1,offset:0,delay:0,volume:1,pan:0,duration:0,remainingLoops:0,delayTimeoutId:null,tag:null,muted:!1,paused:!1,addEventListener:null,removeEventListener:null,removeAllEventListeners:null,dispatchEvent:null,hasEventListener:null,_listeners:null,onComplete:null,onLoop:null,onReady:null,onPlayFailed:null,onPlayInterrupted:null,onPlaySucceeded:null,
endedHandler:null,readyHandler:null,stalledHandler:null,init:function(b,c){
this.src=b;
this.owner=c;
this.endedHandler=createjs.proxy(this.handleSoundComplete,this);
this.readyHandler=createjs.proxy(this.handleSoundReady,this);
this.stalledHandler=createjs.proxy(this.handleSoundStalled,this)
},sendEvent:function(b){
this.dispatchEvent({
target:this,type:b
})
},cleanUp:function(){
var b=this.tag;
if(null!=b){
b.pause();
try{
b.currentTime=0
}catch(c){

}b.removeEventListener(createjs.HTMLAudioPlugin.AUDIO_ENDED,this.endedHandler,
!1);
b.removeEventListener(createjs.HTMLAudioPlugin.AUDIO_READY,this.readyHandler,!1);
g.setInstance(this.src,b);
this.tag=null
}clearTimeout(this.delayTimeoutId);
null!=window.createjs&&createjs.Sound.playFinished(this)
},interrupt:function(){
if(null!=this.tag){
this.playState=createjs.Sound.PLAY_INTERRUPTED;
if(this.onPlayInterrupted)this.onPlayInterrupted(this);
this.sendEvent("interrupted");
this.cleanUp();
this.paused=!1
}
},play:function(b,c,d,g,p,u){
this.cleanUp();
createjs.Sound.playInstance(this,b,c,d,
g,p,u)
},beginPlaying:function(b,c,d){
if(null==window.createjs)return-1;
var r=this.tag=g.getInstance(this.src);
if(null==r)return this.playFailed(),-1;
this.duration=1E3*this.tag.duration;
r.addEventListener(createjs.HTMLAudioPlugin.AUDIO_ENDED,this.endedHandler,!1);
this.offset=b;
this.volume=d;
this.updateVolume();
this.remainingLoops=c;
4!==r.readyState?(r.addEventListener(createjs.HTMLAudioPlugin.AUDIO_READY,this.readyHandler,!1),r.addEventListener(createjs.HTMLAudioPlugin.AUDIO_STALLED,this.stalledHandler,
!1),r.load()):this.handleSoundReady(null);
this.onPlaySucceeded&&this.onPlaySucceeded(this);
this.sendEvent("succeeded");
return 1
},handleSoundStalled:function(){
if(null!=this.onPlayFailed)this.onPlayFailed(this);
this.sendEvent("failed");
this.cleanUp()
},handleSoundReady:function(){
null!=window.createjs&&(this.playState=createjs.Sound.PLAY_SUCCEEDED,this.paused=!1,this.tag.removeEventListener(createjs.HTMLAudioPlugin.AUDIO_READY,this.readyHandler,!1),this.offset>=this.getDuration()?this.playFailed():
(0<this.offset&&(this.tag.currentTime=0.0010*this.offset),-1==this.remainingLoops&&(this.tag.loop=!0),this.tag.play()))
},pause:function(){
return!this.paused&&this.playState==createjs.Sound.PLAY_SUCCEEDED&&null!=this.tag?(this.paused=!0,this.tag.pause(),clearTimeout(this.delayTimeoutId),!0):!1
},resume:function(){
if(!this.paused||null==this.tag)return!1;
this.paused=!1;
this.tag.play();
return!0
},stop:function(){
this.offset=0;
this.pause();
this.playState=createjs.Sound.PLAY_FINISHED;
this.cleanUp();
return!0
},
setMasterVolume:function(){
this.updateVolume();
return!0
},setVolume:function(b){
if(null==Number(b))return!1;
this.volume=Math.max(0,Math.min(1,b));
this.updateVolume();
return!0
},updateVolume:function(){
if(null!=this.tag){
var b=this.muted||createjs.Sound.masterMute?0:this.volume*createjs.Sound.masterVolume;
b!=this.tag.volume&&(this.tag.volume=b);
return!0
}return!1
},getVolume:function(){
return this.volume
},mute:function(b){
this.muted=b;
this.updateVolume();
return!0
},setMasterMute:function(){
this.updateVolume();

return!0
},setMute:function(b){
if(null==b||void 0==b)return!1;
this.muted=b;
this.updateVolume();
return!0
},getMute:function(){
return this.muted
},setPan:function(){
return!1
},getPan:function(){
return 0
},getPosition:function(){
return null==this.tag?this.offset:1E3*this.tag.currentTime
},setPosition:function(b){
if(null==this.tag)this.offset=b;
else try{
this.tag.currentTime=0.0010*b
}catch(c){
return!1
}return!0
},getDuration:function(){
return this.duration
},handleSoundComplete:function(){
this.offset=0;
if(0!=this.remainingLoops){
this.remainingLoops--;

this.tag.play();
if(null!=this.onLoop)this.onLoop(this);
this.sendEvent("loop")
}else if(null!=window.createjs){
this.playState=createjs.Sound.PLAY_FINISHED;
if(null!=this.onComplete)this.onComplete(this);
this.sendEvent("complete");
this.cleanUp()
}
},playFailed:function(){
if(null!=window.createjs){
this.playState=createjs.Sound.PLAY_FAILED;
if(null!=this.onPlayFailed)this.onPlayFailed(this);
this.sendEvent("failed");
this.cleanUp()
}
},toString:function(){
return"[HTMLAudioPlugin SoundInstance]"
}
};
createjs.EventDispatcher.initialize(c.prototype);

d.prototype={
src:null,tag:null,preloadTimer:null,loadedHandler:null,init:function(b,c){
this.src=b;
this.tag=c;
this.preloadTimer=setInterval(createjs.proxy(this.preloadTick,this),200);
this.loadedHandler=createjs.proxy(this.sendLoadedEvent,this);
this.tag.addEventListener&&this.tag.addEventListener("canplaythrough",this.loadedHandler);
this.tag.onreadystatechange=createjs.proxy(this.sendLoadedEvent,this);
this.tag.preload="auto";
this.tag.src=b;
this.tag.load()
},preloadTick:function(){
var b=this.tag.buffered,
c=this.tag.duration;
0<b.length&&b.end(0)>=c-1&&this.handleTagLoaded()
},handleTagLoaded:function(){
clearInterval(this.preloadTimer)
},sendLoadedEvent:function(){
this.tag.removeEventListener&&this.tag.removeEventListener("canplaythrough",this.loadedHandler);
this.tag.onreadystatechange=null;
createjs.Sound.sendLoadComplete(this.src)
},toString:function(){
return"[HTMLAudioPlugin HTMLAudioLoader]"
}
};
g.tags={

};
g.get=function(b){
var c=g.tags[b];
null==c&&(c=g.tags[b]=new g(b));
return c
};
g.getInstance=function(b){
b=
g.tags[b];
return null==b?null:b.get()
};
g.setInstance=function(b,c){
var d=g.tags[b];
return null==d?null:d.set(c)
};
g.prototype={
src:null,length:0,available:0,tags:null,init:function(b){
this.src=b;
this.tags=[]
},add:function(b){
this.tags.push(b);
this.length++;
this.available++
},get:function(){
if(0==this.tags.length)return null;
this.available=this.tags.length;
var b=this.tags.pop();
null==b.parentNode&&document.body.appendChild(b);
return b
},set:function(b){
-1==this.tags.indexOf(b)&&this.tags.push(b);
this.available=
this.tags.length
},toString:function(){
return"[HTMLAudioPlugin TagPool]"
}
}
})();

try{
var manifest=[{
src:"media/audio/play/static.ogg|media/audio/play/static.mp3",id:"static"
},{
src:"media/audio/opening/opening.ogg|media/audio/opening/opening.mp3",id:"opening"
},{
src:"media/audio/opening/kittyopening.ogg|media/audio/opening/kittyopening.mp3",id:"kittyopening"
},{
src:"media/audio/start.ogg|media/audio/start.mp3",id:"start"
},{
src:"media/audio/correct.ogg|media/audio/correct.mp3",id:"correct"
},{
src:"media/audio/incorrect.ogg|media/audio/incorrect.mp3",id:"incorrect"
}];
createjs.Sound.registerPlugins([createjs.HTMLAudioPlugin,
createjs.WebAudioPlugin]);
createjs.Sound.registerManifest(manifest)
}catch(e$$131){
console.log("soundjs"+e$$131)
}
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
var l=d.requires[g];
ig.modules[l]?ig.modules[l].loaded||(f=!1):
(f=!1,ig._loadScript(l,d.name))
}f&&d.body&&(ig._loadQueue.splice(c,1),d.loaded=!0,d.body(),b=!0,c--)
}if(b)ig._execModules();
else if(!ig.baked&&0==ig._waitForOnload&&0!=ig._loadQueue.length){
b=[];
for(c=0;
c<ig._loadQueue.length;
c++){
f=[];
l=ig._loadQueue[c].requires;
for(g=0;
g<l.length;
g++)d=ig.modules[l[g]],(!d||!d.loaded)&&f.push(l[g]);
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
var g=1,f=
{

};
b.ig.setAnimation=function(c,d){
var l=g++;
f[l]=!0;
var m=function(){
f[l]&&(b.requestAnimationFrame(m,d),c())
};
b.requestAnimationFrame(m,d);
return l
};
b.ig.clearAnimation=function(b){
delete f[b]
}
}else b.ig.setAnimation=function(c){
return b.setInterval(c,1E3/60)
},b.ig.clearAnimation=function(c){
b.clearInterval(c)
};
var l=!1,m=/xyz/.test(function(){
xyz
})?/\bparent\b/:/.*/;
b.ig.Class=function(){

};
var r=function(b){
var c=this.prototype,d={

},f;
for(f in b)"function"==typeof b[f]&&"function"==typeof c[f]&&
m.test(b[f])?(d[f]=c[f],c[f]=function(b,c){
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
if(!l){
if(this.staticInstantiate){
var b=this.staticInstantiate.apply(this,arguments);
if(b)return b
}for(var c in this)"object"==typeof this[c]&&(this[c]=ig.copy(this[c]));
this.init&&this.init.apply(this,arguments)
}return this
}var f=this.prototype;
l=!0;
var g=new this;
l=!1;
for(var s in c)g[s]=
"function"==typeof c[s]&&"function"==typeof f[s]&&m.test(c[s])?function(b,c){
return function(){
var d=this.parent;
this.parent=f[b];
var g=c.apply(this,arguments);
this.parent=d;
return g
}
}(s,c[s]):c[s];
d.prototype=g;
d.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=r;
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
for(var l=f.getContext("2d"),m=l.getImageData(0,0,c,d),r=0;
r<d;
r++)for(var p=0;
p<c;
p++){
var u=4*(Math.floor(r/b)*this.width+Math.floor(p/b)),v=4*(r*c+p);
m.data[v]=g.data[u];
m.data[v+1]=g.data[u+1];
m.data[v+2]=g.data[u+2];
m.data[v+3]=g.data[u+3]
}l.putImageData(m,0,0);
this.data=
f
},draw:function(b,c,d,g,f,l){
if(this.loaded){
var m=ig.system.scale;
f=(f?f:this.width)*m;
l=(l?l:this.height)*m;
ig.system.context.drawImage(this.data,d?d*m:0,g?g*m:0,f,l,ig.system.getDrawPos(b),ig.system.getDrawPos(c),f,l);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,g,f,l,m){
f=f?f:g;
if(this.loaded&&!(g>this.width||f>this.height)){
var r=ig.system.scale,p=Math.floor(g*r),u=Math.floor(f*r),v=l?-1:1,t=m?-1:1;
if(l||m)ig.system.context.save(),ig.system.context.scale(v,t);
ig.system.context.drawImage(this.data,
Math.floor(d*g)%this.width*r,Math.floor(d*g/this.width)*f*r,p,u,ig.system.getDrawPos(b)*v-(l?p:0),ig.system.getDrawPos(c)*t-(m?u:0),p,u);
(l||m)&&ig.system.context.restore();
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
for(var f=this.height+this.lineSpacing,l=0;
l<b.length;
l++)this.draw(b[l],c,d+l*f,g)
}else{
if(g==ig.Font.ALIGN.RIGHT||g==ig.Font.ALIGN.CENTER)l=this._widthForLine(b),c-=g==ig.Font.ALIGN.CENTER?l/2:l;
1!==this.alpha&&(ig.system.context.globalAlpha=this.alpha);
for(l=0;
l<b.length;
l++)g=b.charCodeAt(l),
c+=this._drawChar(g-this.firstChar,c,d);
1!==this.alpha&&(ig.system.context.globalAlpha=1);
ig.Image.drawCount+=b.length
}
},_drawChar:function(b,c,d){
if(!this.loaded||0>b||b>=this.indices.length)return 0;
var g=ig.system.scale,f=this.widthMap[b]*g,l=(this.height-2)*g;
ig.system.context.drawImage(this.data,this.indices[b]*g,0,f,l,ig.system.getDrawPos(c),ig.system.getDrawPos(d),f,l);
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
var l=4*f+3;
0!=c.data[l]?g++:0==c.data[l]&&g&&(this.widthMap.push(g),this.indices.push(f-g),d++,g=0)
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
}var l=new Audio(g);
d&&(l.addEventListener("canplaythrough",function r(c){
l.removeEventListener("canplaythrough",r,!1);
d(b,!0,c)
},!1),l.addEventListener("error",function(c){
d(b,!0,c)
},!1));
l.preload="auto";
l.load();
this.clips[b]=[l];
if(c)for(c=1;
c<ig.Sound.channels;
c++)f=new Audio(g),f.load(),this.clips[b].push(f);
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
ig.system.canvas.addEventListener("touchstart",this.keydown.bind(this),
!1);
ig.system.canvas.addEventListener("touchend",this.keyup.bind(this),!1);
ig.system.canvas.addEventListener("touchmove",this.mousemove.bind(this),!1)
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
for(var c=ig.system.canvas,d=0,g=0;
null!=c;
)d+=c.offsetLeft,g+=c.offsetTop,c=c.offsetParent;
var c=b.pageX,f=b.pageY;
b.touches&&(c=b.touches[0].clientX,f=b.touches[0].clientY);
this.mouse.x=(c-d)/ig.system.scale;
this.mouse.y=(f-g)/ig.system.scale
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
ig.main=function(b,c,d,g,f,l,m){
ig.system=new ig.System(b,d,g,f,l||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
(new (m||ig.Loader)(c,ig.resources)).load()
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
},zIndex:0,gravityFactor:1,standing:!1,bounciness:0,minBounceVelocity:40,anims:{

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
for(var l in this.tiledef)l|0>this.lastSlope&&(this.lastSlope=l|0)
},trace:function(b,c,f,l,m,r){
var p={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},u=Math.ceil(Math.max(Math.abs(f),Math.abs(l))/this.tilesize);
if(1<u)for(var v=f/u,t=l/u,s=0;
s<u&&(v||t)&&!(this._traceStep(p,
b,c,v,t,m,r,f,l,s),b=p.pos.x,c=p.pos.y,p.collision.x&&(f=v=0),p.collision.y&&(l=t=0),p.collision.slope);
s++);
else this._traceStep(p,b,c,f,l,m,r,f,l,0);
return p
},_traceStep:function(b,c,f,l,m,r,p,u,v,t){
b.pos.x+=l;
b.pos.y+=m;
var s=0;
if(l){
var B=0<l?r:0,L=0>l?this.tilesize:0,s=Math.max(Math.floor(f/this.tilesize),0),I=Math.min(Math.ceil((f+p)/this.tilesize),this.height);
l=Math.floor((b.pos.x+B)/this.tilesize);
var F=Math.floor((c+B)/this.tilesize);
if(0<t||l==F||0>F||F>=this.width)F=-1;
if(0<=l&&l<this.width)for(var A=
s;
A<I&&!(-1!=F&&(s=this.data[A][F],1<s&&s<=this.lastSlope&&this._checkTileDef(b,s,c,f,u,v,r,p,F,A)));
A++)if(s=this.data[A][l],1==s||s>this.lastSlope||1<s&&this._checkTileDef(b,s,c,f,u,v,r,p,l,A)){
if(1<s&&s<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=s;
c=b.pos.x=l*this.tilesize-B+L;
u=0;
break
}
}if(m){
B=0<m?p:0;
m=0>m?this.tilesize:0;
s=Math.max(Math.floor(b.pos.x/this.tilesize),0);
L=Math.min(Math.ceil((b.pos.x+r)/this.tilesize),this.width);
A=Math.floor((b.pos.y+B)/this.tilesize);

I=Math.floor((f+B)/this.tilesize);
if(0<t||A==I||0>I||I>=this.height)I=-1;
if(0<=A&&A<this.height)for(l=s;
l<L&&!(-1!=I&&(s=this.data[I][l],1<s&&s<=this.lastSlope&&this._checkTileDef(b,s,c,f,u,v,r,p,l,I)));
l++)if(s=this.data[A][l],1==s||s>this.lastSlope||1<s&&this._checkTileDef(b,s,c,f,u,v,r,p,l,A)){
if(1<s&&s<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=s;
b.pos.y=A*this.tilesize-B+m;
break
}
}
},_checkTileDef:function(b,c,f,l,m,r,p,u,v,t){
var s=this.tiledef[c];
if(!s)return!1;
c=(s[2]-
s[0])*this.tilesize;
var B=(s[3]-s[1])*this.tilesize,L=s[4];
p=f+m+(0>B?p:0)-(v+s[0])*this.tilesize;
u=l+r+(0<c?u:0)-(t+s[1])*this.tilesize;
if(0<c*u-B*p){
if(0>m*-B+r*c)return L;
v=Math.sqrt(c*c+B*B);
t=B/v;
v=-c/v;
var I=p*t+u*v,s=t*I,I=v*I;
if(s*s+I*I>=m*m+r*r)return L||0.5>c*(u-r)-B*(p-m);
b.pos.x=f+m-s;
b.pos.y=l+r-I;
b.collision.slope={
x:c,y:B,nx:t,ny:v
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
trace:function(b,c,f,l){
return{
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b+f,y:c+l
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
for(var l=0;
l<d;
l++)this.preRenderedChunks[f][l]=this.preRenderChunk(l,f,l==d-1?b-l*this.chunkSize:this.chunkSize,f==g-1?c-f*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,
c,d,g){
var f=d/this.tilesize/ig.system.scale+1,l=g/this.tilesize/ig.system.scale+1,m=b*this.chunkSize/ig.system.scale%this.tilesize,r=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var p=ig.$new("canvas");
p.width=d;
p.height=g;
d=ig.system.context;
ig.system.context=p.getContext("2d");
for(g=0;
g<f;
g++)for(var u=0;
u<l;
u++)if(g+b<this.width&&u+c<this.height){
var v=this.data[u+c][g+b];

v&&this.tiles.drawTile(g*this.tilesize-m,u*this.tilesize-r,v-1,this.tilesize)
}ig.system.context=d;
return p
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
this.repeat&&(b%=this.width*this.tilesize*ig.system.scale,c%=this.height*this.tilesize*ig.system.scale);
var d=Math.max(Math.floor(b/
this.chunkSize),0),g=Math.max(Math.floor(c/this.chunkSize),0),f=Math.ceil((b+ig.system.realWidth)/this.chunkSize),l=Math.ceil((c+ig.system.realHeight)/this.chunkSize),m=this.preRenderedChunks[0].length,r=this.preRenderedChunks.length;
this.repeat||(f=Math.min(f,m),l=Math.min(l,r));
for(var p=0;
g<l;
g++){
for(var u=0,v=d;
v<f;
v++){
var t=this.preRenderedChunks[g%r][v%m],s=-b+v*this.chunkSize-u,B=-c+g*this.chunkSize-p;
ig.system.context.drawImage(t,s,B);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle=
"#f0f",ig.system.context.strokeRect(s,B,this.chunkSize,this.chunkSize));
this.repeat&&t.width<this.chunkSize&&s+t.width<ig.system.realWidth&&(u=this.chunkSize-t.width,f++)
}this.repeat&&t.height<this.chunkSize&&B+t.height<ig.system.realHeight&&(p=this.chunkSize-t.height,l++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),g=(this.scroll.y/this.tilesize).toInt(),f=this.scroll.x%this.tilesize,l=this.scroll.y%this.tilesize,m=-f-this.tilesize,f=ig.system.width+this.tilesize-
f,r=ig.system.height+this.tilesize-l,p=-1,l=-l-this.tilesize;
l<r;
p++,l+=this.tilesize){
var u=p+g;
if(u>=this.height||0>u){
if(!this.repeat)continue;
u=0<u?u%this.height:(u+1)%this.height+this.height-1
}for(var v=-1,t=m;
t<f;
v++,t+=this.tilesize){
b=v+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=0<b?b%this.width:(b+1)%this.width+this.width-1
}if(b=this.data[u][b])(c=this.anims[b-1])?c.draw(t,l):this.tiles.drawTile(t,l,b-1,this.tilesize)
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

},f=Math.floor(d.pos.y/this.cellSize),l=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,m=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,r=Math.floor(d.pos.x/this.cellSize);
r<l;
r++)for(var p=f;
p<m;
p++)if(b[r])if(b[r][p]){
for(var u=b[r][p],v=0;
v<u.length;
v++)d.touches(u[v])&&!g[u[v].id]&&(g[u[v].id]=!0,ig.Entity.checkPair(d,u[v]));
u.push(d)
}else b[r][p]=[d];
else b[r]={

},b[r][p]=[d]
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
l=f.getContext("2d"),m=c.tiles.width*g,r=c.tiles.height*g,p=m/c.tilesize;
l.drawImage(c.tiles.data,0,0,m,r,0,0,p,r/c.tilesize);
l=ig.$new("canvas");
l.width=c.width*g;
l.height=c.height*g;
var u=l.getContext("2d");
ig.game.clearColor&&(u.fillStyle=ig.game.clearColor,u.fillRect(0,0,m,r));
for(r=m=0;
r<c.width;
r++)for(var v=0;
v<c.height;
v++)(m=c.data[v][r])&&u.drawImage(f,Math.floor((m-1)*g%p),Math.floor((m-1)*g/p)*g,g,g,r*g,v*g,g,g);
f=ig.$new("div");
f.className="ig_debug_map_container";
f.style.width=c.width*
g+"px";
f.style.height=c.height*g+"px";
p=ig.$new("div");
p.className="ig_debug_map_screen";
p.style.width=ig.system.width/c.tilesize*g-2+"px";
p.style.height=ig.system.height/c.tilesize*g-2+"px";
this.mapScreens[d]=p;
f.appendChild(l);
f.appendChild(p);
b.container.appendChild(f)
},afterRun:function(){
for(var b=ig.system.scale,c=0;
c<this.maps.length;
c++){
var d=this.maps[c],g=this.mapScreens[c];
if(d&&g){
var f=d.scroll.x/d.tilesize,l=d.scroll.y/d.tilesize;
d.repeat&&(f%=d.width,l%=d.height);
g.style.left=f*b+
"px";
g.style.top=l*b+"px"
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
var l=ig.$new("span");
l.className="ig_debug_legend";
l.appendChild(g);
l.appendChild(document.createTextNode(c+" ("));
l.appendChild(f);
l.appendChild(document.createTextNode("ms)"));
this.container.appendChild(l);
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
splashMobile:new ig.Image("media/graphics/splash/mobile/cover.jpg"),loadingBarImg:new ig.Image("media/graphics/splash/loading-bar.png"),loadingBarBgImg:new ig.Image("media/graphics/splash/loading-bar-bg.png"),loadingBarTopImg:new ig.Image("media/graphics/splash/loading-bar-top.png"),init:function(b,c){
this.parent(b,c);
ig.ua.mobile&&_SETTINGS.Ad.Mobile.Preroll.Enabled&&
MobileAdInGamePreroll.Initialize()
},end:function(){
this.parent();
var b=0<=document.URL.indexOf("localhost")?500:3E3;
window.setTimeout("ig.system.setGame(MyGame)",b)
},setupCustomAnimation:function(){
this.customAnim=new ig.Animation(this.customAnim,0.05,[0,1,2,3,4,5]);
this.customAnim.currentFrame=0;
ig.loadingScreen=this;
ig.loadingScreen.animationTimer=window.setInterval("ig.loadingScreen.animate()",100)
},animate:function(){
this.customAnim.currentFrame<this.customAnim.sequence.length?this.customAnim.currentFrame++:
this.customAnim.currentFrame=0;
this.customAnim.gotoFrame(this.customAnim.currentFrame)
},draw:function(){
this._drawStatus+=(this.status-this._drawStatus)/5;
ig.system.context.fillStyle="#000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
this.splashMobile.draw(0,0);
this.loadingBarBgImg.draw(180,490);
var b=this.loadingBarImg.width*this._drawStatus;
0>b&&(b=0.1);
ig.system.context.drawImage(this.loadingBarImg.data,0,0,b,this.loadingBarImg.height,180,490,b,this.loadingBarImg.height);
this.loadingBarTopImg.draw(180,
490)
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

},l={

},m={

},r=0,p=!1,u=!1,v=!1;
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
v=b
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
r=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
u=!0;
p=new ig.Timer;
for(var d in c)this.initEnd(d,c,l);
for(d in l)this.initStart(d,l,b,f),this.initDelta(d,m,b,l)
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
if(!u)return!1;
if(this.delay){
if(p.delta()<this.delay)return;
this.delay=0;
p.reset()
}if(this.paused||this.complete)return!1;
var c=(p.delta()+r)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in m)this.propUpdate(property,b,f,m,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
v&&v.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in f)this.propSet(property,f,b);
r=0;
p.reset();
-1!=this.loopNum&&this.loopNum--
}else if(this.loop==ig.Tween.Loop.Reverse){
c={

};
d={

};
ig.merge(c,l);
ig.merge(d,f);
ig.merge(f,c);
ig.merge(l,d);
for(property in l)this.initDelta(property,m,b,l);
r=0;
p.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
r+=p.delta()
};
this.resume=function(){
this.paused=
!1;
p.reset()
};
this.stop=function(b){
b&&(this.loop=this.complete=this.paused=!1,r+=d,this.update());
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
resources:["media/audio/bgm_desktop.mp3","media/audio/bgm_desktop.ogg"],autoplay:"music",spritemap:{
music:{
start:0,end:9.2,loop:!0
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
c,d,g){
var f=ig.$new("div");
f.id=b;
document.body.appendChild(f);
$("#"+f.id).css("float","left");
$("#"+f.id).css("position","absolute");
if(ig.ua.mobile){
var l=window.innerHeight/mobileHeight,m=window.innerWidth/mobileWidth;
$("#"+f.id).css("left",this.pos.x*m);
$("#"+f.id).css("top",this.pos.y*l);
$("#"+f.id).css("width",this.size.x*m);
$("#"+f.id).css("height",this.size.y*l)
}else l=w/2-destW/2,m=h/2-destH/2,console.log(l,m),$("#"+f.id).css("left",l+this.pos.x*multiplier),$("#"+f.id).css("top",m+this.pos.y*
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
},draw:function(){
ig.system.context.fillStyle="#ffffff";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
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
var l=window.innerHeight/mobileHeight,m=window.innerWidth/mobileWidth;
$("#"+f.id).css("left",this.pos.x*m);
$("#"+f.id).css("top",this.pos.y*l);
$("#"+f.id).css("width",this.size.x*m);
$("#"+f.id).css("height",this.size.y*l)
}else l=w/2-destW/2,m=h/2-destH/2,console.log(l,m),$("#"+f.id).css("left",l+this.pos.x*multiplier),$("#"+f.id).css("top",m+this.pos.y*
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
gravityFactor:0,logo:new ig.AnimationSheet("media/graphics/sprites/btn_more_games.png",224,72),size:{
x:224,y:72
},init:function(b,c,d){
this.parent(b,c,d);
"undefined"==typeof wm&&(_SETTINGS.MoreGames.Enabled?(d?(console.log("settings found ... using that div layer name"),b=d.div_layer_name):b="more-games",console.log("div_layer_name:",b),this.checkClickableLayer(b,_SETTINGS.MoreGames.Link,
!0)):this.kill());
this.anims.idle=new ig.Animation(this.logo,0,[0],!0);
this.currentAnim=this.anims.idle
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==b)return console.log("clickable layer already exists ..."),!0;
console.log("doesnt exist yet ...");
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"branding/invisible.png",
d))
},createClickableOutboundLayer:function(b,c,d,g){
var f=ig.$new("div");
f.id=b;
document.body.appendChild(f);
$("#"+f.id).css("float","left");
$("#"+f.id).css("position","absolute");
if(ig.ua.mobile){
var l=window.innerHeight/mobileHeight,m=window.innerWidth/mobileWidth;
$("#"+f.id).css("left",this.pos.x*m);
$("#"+f.id).css("top",this.pos.y*l);
$("#"+f.id).css("width",this.size.x*m);
$("#"+f.id).css("height",this.size.y*l)
}else l=document.getElementById("game").offsetLeft,m=document.getElementById("game").offsetTop,
$("#"+f.id).css("left",l+this.pos.x*multiplier),$("#"+f.id).css("top",m+this.pos.y*multiplier),$("#"+f.id).css("width",this.size.x*multiplier),$("#"+f.id).css("height",this.size.y*multiplier);
g?$("#"+f.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+f.id).html("<a href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>");
dynamicClickableEntityDivs[b]={

};
dynamicClickableEntityDivs[b].width=this.size.x*multiplier;
dynamicClickableEntityDivs[b].height=
this.size.y*multiplier;
dynamicClickableEntityDivs[b].entity_pos_x=this.pos.x;
dynamicClickableEntityDivs[b].entity_pos_y=this.pos.y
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
this.initTimer=new ig.Timer(0.1);
try{
createjs.Sound.play("opening")
}catch(b){
console.log(b)
}
},
update:function(){
this.parent();
this.updateOriginalShieldOpening()
},draw:function(){
this.parent();
ig.global.wm||(this.nextLevelTimer&&0>this.nextLevelTimer.delta()&&(ig.system.context.globalAlpha=-this.nextLevelTimer.delta()),this.drawOriginalShieldOpening())
},updateOriginalShieldOpening:function(){
this.initTimer&&0<this.initTimer.delta()&&(this.initTimer=null,this.sheildTimer=new ig.Timer(0.05));
this.sheildTimer&&0<this.sheildTimer.delta()&&(3>this.shieldAnim?(this.shieldAnim++,this.sheildTimer.reset()):
(this.sheildTimer=null,this.moveTimer=new ig.Timer(0.0010),this.mIconTimer=new ig.Timer(0.05),this.titleTimer=new ig.Timer(0.15)));
this.moveTimer&&0<this.moveTimer.delta()&&(this.move+=0.3,this.moveTimer.reset());
this.mIconTimer&&0<this.mIconTimer.delta()&&(12>this.mIconAnim?(this.mIconAnim++,this.moveTimer.reset()):this.mIconTimer=null);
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
for(var g=0,f=1;
48>=f;
f+=1)b.lineTo(0+800*Math.cos(2*f*Math.PI/48),0+800*Math.sin(2*f*Math.PI/48)),g++,2==g&&(g=0,b.lineTo(0,0));
b.translate(-c,-d);
c=
b.createRadialGradient(c,d,100,c,d,250);
c.addColorStop(0,"rgba(255,255,255,0.1)");
c.addColorStop(1,"rgba(0,0,0,0)");
b.fillStyle=c;
b.fill();
b.restore()
}this.shieldImage.drawTile(ig.system.width/2-91,0-(768-ig.system.height)/2,this.shieldAnim,182,768);
this.moveTimer&&(this.mIconImage.drawTile(ig.system.width/2-96,ig.system.height/2-70,this.mIconAnim,166,160),this.titleImage.drawTile(ig.system.width/2-204,ig.system.height/2+100,this.titleAnim,409,76));
ig.system.context.globalAlpha=1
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
createjs.Sound.play("kittyopening")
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
ig.baked=!0;

ig.module("game.entities.pointer").requires("impact.entity").defines(function(){
EntityPointer=ig.Entity.extend({
type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,isClicking:!1,isHovering:!1,firstClick:!1,isReleased:!1,hoveringItem:null,objectArray:[],ignorePause:!0,zIndex:5E3,check:function(b){
this.objectArray.push(b)
},clickObject:function(b){
this.isClicking&&!this.firstClick&&"function"==typeof b.clicked&&(b.clicked(),this.firstClick=!0);
this.firstClick&&!this.isReleased&&"function"==typeof b.clicking&&
b.clicking();
this.firstClick&&this.isReleased&&"function"==typeof b.released&&(b.released(),this.firstClick=!1)
},update:function(){
if(ig.ua.mobile){
var b=window.innerHeight/mobileHeight;
this.pos.x=ig.input.mouse.x/(window.innerWidth/mobileWidth)-this.size.x/2+ig.game.screen.x;
this.pos.y=ig.input.mouse.y/b-this.size.y/2
}else this.pos.x=ig.input.mouse.x/multiplier-this.size.x/2+ig.game.screen.x,this.pos.y=ig.input.mouse.y/multiplier-this.size.y/2;
var b=null,c=-1;
for(a=this.objectArray.length-1;
-1<a;
a--)this.objectArray[a].zIndex>
c&&(c=this.objectArray[a].zIndex,b=this.objectArray[a]);
null!=b?("close"==b.name&&console.log(b),null!=this.hoveringItem&&"function"==typeof this.hoveringItem.idle&&this.hoveringItem!=b&&this.hoveringItem.idle(),this.hoveringItem=b,this.clickObject(b),this.objectArray=[]):null!=this.hoveringItem&&"function"==typeof this.hoveringItem.idle&&(this.hoveringItem.idle(),this.hoveringItem=null);
this.firstClick=!1;
this.isClicking=ig.input.pressed("click");
this.isReleased=ig.input.released("click")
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
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,g){
var f=ig.$new("div");
f.id=b;
document.body.appendChild(f);
$("#"+f.id).css("float","left");
$("#"+f.id).css("width",this.size.x*multiplier);
$("#"+f.id).css("height",this.size.y*multiplier);
$("#"+f.id).css("position","absolute");
var l=w/2-destW/2,m=h/2-destH/2;

w==mobileWidth?($("#"+f.id).css("left",this.pos.x),$("#"+f.id).css("top",this.pos.y)):($("#"+f.id).css("left",l+this.pos.x*multiplier),$("#"+f.id).css("top",m+this.pos.y*multiplier));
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

ig.module("game.entities.ingame-brain").requires("impact.entity").defines(function(){
EntityIngameBrain=ig.Entity.extend({
size:{
x:48,y:48
},firstNum:null,secondNum:null,finalNum:null,currentLevel:1,totalLevel:10,correctLevel:0,reachCounter:0,ifClicked:!1,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.generateQuestion()
},update:function(){
this.parent();
3==this.reachCounter&&!1==this.ifClicked&&(this.ifClicked=!0,this.questionFail())
},checkCanGoNextLevel:function(){
this.currentLevel<this.totalLevel?
(this.currentLevel++,this.generateQuestion(),this.reachCounter=0,this.ifClicked=!1):ig.game.getEntitiesByType(EntityIngameResultpageBg)[0].fadeIn();
ig.game.getEntitiesByType(EntityGun)[0].angleTurn=0
},generateQuestion:function(){
do this.firstNum=Math.floor(10*Math.random()),this.secondNum=Math.floor(10*Math.random());
while(0==this.firstNum||0==this.secondNum||1==this.firstNum||1==this.secondNum);
this.finalNum=this.firstNum*this.secondNum;
this.updateBallon()
},updateBallon:function(){
var b,c,d;
b=Math.floor(3*
Math.random());
do c=Math.floor(3*Math.random()),d=Math.floor(3*Math.random());
while(c==b||d==b||d==c);
b=[b,c,d];
c=[0,-100,-200];
for(d=0;
3>d;
d++)ig.game.spawnEntity(EntityBallon,50+130*d,c[b[d]]);
this.selectNum=b=Math.floor(3*Math.random());
c=ig.game.getEntitiesByType(EntityBallon);
d=[];
for(i=0;
i<c.length;
i++)if(i==b)c[i].number=this.finalNum,c[i].reset();
else{
do{
var g=Math.floor(5*Math.random())+1;
0.5<Math.random()?c[i].number=this.finalNum+g:(c[i].number=this.finalNum-g,0>=c[i].number&&(c[i].number=
1))
}while(c[i].number==this.finalNum||c[i].number==d[0]);
c[i].reset();
d.push(c[i].number)
}
},checkAnswer:function(b){
b==this.finalNum?this.questionComplete():this.questionFail();
b=ig.game.getEntitiesByType(EntityBallon);
for(var c=0;
c<b.length;
c++)b[c].vel.y=400
},questionComplete:function(){
this.correctLevel++;
ig.game.getEntitiesByType(EntityMonkey)[0].currentAnim=ig.game.getEntitiesByType(EntityMonkey)[0].anims.correct;
ig.game.spawnEntity(EntityIngameTitle,ig.system.width/2,-100,{
correct:!0
});
ig.ua.android||
createjs.Sound.play("correct")
},questionFail:function(){
ig.game.getEntitiesByType(EntityMonkey)[0].currentAnim=ig.game.getEntitiesByType(EntityMonkey)[0].anims.wrong;
ig.game.spawnEntity(EntityIngameTitle,ig.system.width/2,-100,{
correct:!1
});
ig.ua.android||createjs.Sound.play("incorrect")
}
})
});
ig.baked=!0;

ig.module("game.entities.ingame-bar").requires("impact.entity").defines(function(){
EntityIngameBar=ig.Entity.extend({
size:{
x:29,y:29
},levelbarBgImg:new ig.Image("media/graphics/sprites/levelbar-bg.png"),levelbarMonkeyImg:new ig.Image("media/graphics/sprites/levelbar-monkey.png"),levelImg:new ig.Image("media/graphics/sprites/levelbar.png"),currentLevel:1,zIndex:120,init:function(b,c,d){
this.parent(b,c,d)
},draw:function(){
this.parent();
ig.global.wm||(this.currentLevel=ig.game.getEntitiesByType(EntityIngameBrain)[0].currentLevel);

ig.system.context.drawImage(this.levelbarBgImg.data,0,0,this.levelbarBgImg.width,this.levelbarBgImg.height,this.pos.x-ig.game.screen.x,this.pos.y-ig.game.screen.y,this.levelbarBgImg.width,this.levelbarBgImg.height);
ig.system.context.drawImage(this.levelImg.data,0,0,this.levelImg.width*this.currentLevel/10,this.levelImg.height,this.pos.x-ig.game.screen.x,this.pos.y-ig.game.screen.y,this.levelImg.width*this.currentLevel/10,this.levelImg.height);
ig.system.context.drawImage(this.levelbarMonkeyImg.data,
0,0,this.levelbarMonkeyImg.width,this.levelbarMonkeyImg.height,this.pos.x+this.levelImg.width*this.currentLevel/10-this.levelbarMonkeyImg.height/2-ig.game.screen.x,this.pos.y-this.size.y/2-ig.game.screen.y,this.levelbarMonkeyImg.width,this.levelbarMonkeyImg.height)
}
})
});
ig.baked=!0;

ig.module("game.entities.btn").requires("impact.entity").defines(function(){
EntityBtn=ig.Entity.extend({
size:{
x:102,y:103
},type:ig.Entity.TYPE.B,init:function(b,c,d){
this.parent(b,c,d)
},checkOverlapWithPointer:function(){
var b=ig.game.getEntitiesByType(EntityPointer)[0];
b.pos.x>this.pos.x+this.size.x&&this.released(!1);
b.pos.x+b.size.x<this.pos.x&&this.released(!1);
b.pos.y>this.pos.y+this.size.y&&this.released(!1);
b.pos.y+b.size.y<this.pos.y&&this.released(!1)
},released:function(){
this.isClicking=
!1
},clicked:function(){
this.isClicking=!0
},draw:function(){
this.parent();
this.isClicking?ig.system.context.drawImage(this.btnImg.data,0,0,this.btnImg.width,this.btnImg.height,this.pos.x-ig.game.screen.x-5,this.pos.y-ig.game.screen.y-5,this.btnImg.width+10,this.btnImg.height+10):ig.system.context.drawImage(this.btnImg.data,0,0,this.btnImg.width,this.btnImg.height,this.pos.x-ig.game.screen.x,this.pos.y-ig.game.screen.y,this.btnImg.width,this.btnImg.height)
}
})
});
ig.baked=!0;

ig.module("game.entities.btn-start").requires("impact.entity","game.entities.btn").defines(function(){
EntityBtnStart=EntityBtn.extend({
size:{
x:82,y:83
},type:ig.Entity.TYPE.B,btnImg:new ig.Image("media/graphics/sprites/start-btn.png"),init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent();
this.isClicking&&(ig.input.released("click")&&this.released(!0),this.checkOverlapWithPointer())
},released:function(b){
b&&ig.game.director.loadLevel(2)
}
})
});
ig.baked=!0;

ig.module("game.entities.btn-mute").requires("impact.entity").defines(function(){
EntityBtnMute=ig.Entity.extend({
size:{
x:53,y:53
},type:ig.Entity.TYPE.B,btnImg:new ig.Image("media/graphics/sprites/mute-btn.png"),zIndex:150,init:function(b,c,d){
this.parent(b,c,d);
this.buttonImgIndex=ig.game.muted?1:0
},update:function(){
this.parent();
this.isClicking&&(ig.input.released("click")&&this.released(!0),this.checkOverlapWithPointer())
},checkOverlapWithPointer:function(){
var b=ig.game.getEntitiesByType(EntityPointer)[0];

b.pos.x>this.pos.x+this.size.x&&this.released(!1);
b.pos.x+b.size.x<this.pos.x&&this.released(!1);
b.pos.y>this.pos.y+this.size.y&&this.released(!1);
b.pos.y+b.size.y<this.pos.y&&this.released(!1)
},released:function(b){
this.isClicking=!1;
b&&(ig.game.muted?(this.buttonImgIndex=0,ig.game.unmute()):(this.buttonImgIndex=1,ig.game.mute()))
},clicked:function(){
this.isClicking=!0
},draw:function(){
this.parent();
this.isClicking?ig.system.context.drawImage(this.btnImg.data,this.btnImg.width/2*this.buttonImgIndex,
0,this.btnImg.width/2,this.btnImg.height,this.pos.x-ig.game.screen.x-5,this.pos.y-ig.game.screen.y-5,this.btnImg.width/2+10,this.btnImg.height+10):ig.system.context.drawImage(this.btnImg.data,this.btnImg.width/2*this.buttonImgIndex,0,this.btnImg.width/2,this.btnImg.height,this.pos.x-ig.game.screen.x,this.pos.y-ig.game.screen.y,this.btnImg.width/2,this.btnImg.height)
}
})
});
ig.baked=!0;

ig.module("game.entities.btn-moregames").requires("impact.entity").defines(function(){
EntityBtnMoregames=ig.Entity.extend({
size:{
x:102,y:103
},zIndex:300,animSheet:new ig.AnimationSheet("media/graphics/sprites/moregames-btn.png",102,103),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.parentEntityOffsetY=this.pos.y-this.parentEntity.pos.y;
"undefined"==typeof wm&&(_SETTINGS.MoreGames.Enabled?(d?(console.log("settings found ... using that div layer name"),b=d.div_layer_name):
b="more-games",console.log("div_layer_name:",b),this.checkClickableLayer(b,_SETTINGS.MoreGames.Link,!0)):this.kill())
},update:function(){
this.parent();
this.pos.y=this.parentEntity.pos.y+this.parentEntityOffsetY;
if(this.pos.y+this.size.y<ig.system.height&&0<this.pos.y)if(ig.ua.mobile){
var b=window.innerHeight/mobileHeight,c=window.innerWidth/mobileWidth;
$("#"+this.div_layer_name).css("left",this.pos.x*c);
$("#"+this.div_layer_name).css("top",this.pos.y*b);
$("#"+this.div_layer_name).css("width",this.size.x*
c);
$("#"+this.div_layer_name).css("height",this.size.y*b)
}else b=document.getElementById("game").offsetLeft,c=document.getElementById("game").offsetTop,$("#"+this.div_layer_name).css("left",b+this.pos.x*multiplier),$("#"+this.div_layer_name).css("top",c+this.pos.y*multiplier),$("#"+this.div_layer_name).css("width",this.size.x*multiplier),$("#"+this.div_layer_name).css("height",this.size.y*multiplier)
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==b)return console.log("clickable layer already exists ..."),
!0;
console.log("doesnt exist yet ...");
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
var l=window.innerHeight/mobileHeight,
m=window.innerWidth/mobileWidth;
$("#"+f.id).css("left",this.pos.x*m);
$("#"+f.id).css("top",this.pos.y*l);
$("#"+f.id).css("width",this.size.x*m);
$("#"+f.id).css("height",this.size.y*l)
}else l=document.getElementById("game").offsetLeft,m=document.getElementById("game").offsetTop,$("#"+f.id).css("left",l+this.pos.x*multiplier),$("#"+f.id).css("top",m+this.pos.y*multiplier),$("#"+f.id).css("width",this.size.x*multiplier),$("#"+f.id).css("height",this.size.y*multiplier);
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

ig.module("game.entities.btn-restart").requires("impact.entity").defines(function(){
EntityBtnRestart=ig.Entity.extend({
size:{
x:102,y:103
},zIndex:300,type:ig.Entity.TYPE.B,btnImg:new ig.Image("media/graphics/sprites/restart-btn.png"),init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.parentEntityOffsetY=this.pos.y-this.parentEntity.pos.y)
},update:function(){
this.parent();
this.isClicking&&(ig.input.released("click")&&this.released(!0),this.checkOverlapWithPointer());
this.pos.y=this.parentEntity.pos.y+
this.parentEntityOffsetY
},checkOverlapWithPointer:function(){
var b=ig.game.getEntitiesByType(EntityPointer)[0];
b.pos.x>this.pos.x+this.size.x&&this.released(!1);
b.pos.x+b.size.x<this.pos.x&&this.released(!1);
b.pos.y>this.pos.y+this.size.y&&this.released(!1);
b.pos.y+b.size.y<this.pos.y&&this.released(!1)
},released:function(b){
this.isClicking=!1;
b&&(ig.game.director.reloadLevel(),ig.game.hideOverlay(["result_moregames"]))
},clicked:function(){
this.isClicking=!0
},draw:function(){
this.parent();
this.isClicking?
ig.system.context.drawImage(this.btnImg.data,0,0,this.btnImg.width,this.btnImg.height,this.pos.x-ig.game.screen.x-5,this.pos.y-ig.game.screen.y-5,this.btnImg.width+10,this.btnImg.height+10):ig.system.context.drawImage(this.btnImg.data,0,0,this.btnImg.width,this.btnImg.height,this.pos.x-ig.game.screen.x,this.pos.y-ig.game.screen.y,this.btnImg.width,this.btnImg.height)
}
})
});
ig.baked=!0;

ig.module("game.entities.ballon").requires("impact.entity").defines(function(){
EntityBallon=ig.Entity.extend({
size:{
x:67,y:65
},offset:{
x:59,y:131
},type:ig.Entity.TYPE.B,number:null,animSheet:new ig.AnimationSheet("media/graphics/sprites/ballon.png",212,231),zIndex:100,isSelected:!1,isClicking:!1,vel:{
x:0,y:50
},maxVel:{
x:100,y:400
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0,0,0]);
this.addAnim("boom",0.1,[0,1,2,3,3,3,3,3,3,3,3,3,3,3])
},reset:function(){
this.isClicking=this.isSelected=
!1
},update:function(){
this.parent();
this.checkReachBottom()&&(this.kill(),ig.game.getEntitiesByType(EntityIngameBrain)[0].reachCounter+=1);
ig.input.pressed("click")&&!ig.game.getEntitiesByType(EntityIngameBrain)[0].ifClicked&&this.checkOverlapWithPointer()&&this.checkIfClickable()&&(this.setShootTimer(),this.setBoomTimer(),ig.game.getEntitiesByType(EntityIngameBrain)[0].ifClicked=!0);
this.shootTimer&&0<this.shootTimer.delta()&&(this.shootTimer=null,ig.game.getEntitiesByType(EntityGun)[0].clickOn=
!0);
this.boomTimer&&0<this.boomTimer.delta()&&(this.boomTimer=null,this.currentAnim=this.anims.boom.rewind(),ig.game.getEntitiesByType(EntityIngameBrain)[0].checkAnswer(this.number))
},checkReachBottom:function(){
return 360<this.pos.y?!0:!1
},ReachBottomTimer:function(){
this.reachTimer=new ig.Timer(0.2)
},checkIfClickable:function(){
return 330<this.pos.y?!1:!0
},checkOverlapWithPointer:function(){
var b=!0,c=ig.game.getEntitiesByType(EntityPointer)[0];
c.pos.x>this.pos.x+this.size.x&&(b=!1);
c.pos.x+c.size.x<
this.pos.x&&(b=!1);
c.pos.y>this.pos.y+this.size.y&&(b=!1);
c.pos.y+c.size.y<this.pos.y&&(b=!1);
return b
},setShootTimer:function(){
this.shootTimer=new ig.Timer(0.1);
ig.game.getEntitiesByType(EntityPointer);
var b=ig.game.getEntitiesByType(EntityGun)[0],c=this.angleTo(b);
b.turnAngle(c)
},setBoomTimer:function(){
var b=ig.game.getEntitiesByType(EntityGun)[0],c=0.6;
120>this.distanceTo(b)&&(c=0.3);
this.boomTimer=new ig.Timer(c)
},draw:function(){
this.parent();
!ig.global.wm&&this.currentAnim==this.anims.idle&&
(ig.system.context.font="36px Comic",ig.system.context.fillStyle="#de1a1b",ig.system.context.fillText(this.number,this.pos.x+this.size.x/2-ig.system.context.measureText(this.number).width/2-2,this.pos.y+0.7*this.size.y))
}
})
});
ig.baked=!0;

ig.module("game.entities.monkey").requires("impact.entity").defines(function(){
EntityMonkey=ig.Entity.extend({
boxPos:{
x:163,y:433
},animSheet:new ig.AnimationSheet("media/graphics/sprites/monkey.png",197,235),boxImg:new ig.Image("media/graphics/sprites/box.png"),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.15,[0,1,2]);
this.addAnim("correct",0.2,[3,4,5]);
this.addAnim("wrong",0.3,[6,7,8])
},ready:function(){
this.brain=ig.game.getEntitiesByType(EntityIngameBrain)[0]
},draw:function(){
this.parent();

!ig.global.wm&&this.currentAnim==this.anims.idle&&(this.boxImg.draw(this.boxPos.x,this.boxPos.y),ig.system.context.font="40px Comic",ig.system.context.fillStyle="#de1a1b",ig.system.context.fillText(this.brain.firstNum+" x "+this.brain.secondNum+" = ?",this.boxPos.x+30,this.boxPos.y+85))
}
})
});
ig.baked=!0;

ig.module("game.entities.gun").requires("impact.entity").defines(function(){
EntityGun=ig.Entity.extend({
size:{
x:183,y:216
},animSheet:new ig.AnimationSheet("media/graphics/sprites/gun.png",183,216),zIndex:150,target:{
x:0,y:0
},isShooting:!1,clickOn:!1,angleTurn:0,turning:!1,ballAngle:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.15,[0,0,0]);
this.addAnim("shoot",0.15,[0,1,2,3,0,0]);
this.currentAnim=this.anims.shoot
},update:function(){
this.parent();
this.clickOn&&!this.isShooting&&(this.pauseTimer=
new ig.Timer(0.25),this.isShooting=!0);
if(this.pauseTimer&&0<this.pauseTimer.delta()){
this.isShooting=!1;
this.pauseTimer=null;
this.clickOn=!1;
var b=ig.game.getEntitiesByType(EntityPointer)[0];
this.target.x=b.pos.x;
this.target.y=b.pos.y;
var b=40436*(1-Math.cos(this.ballAngle)),c=Math.sqrt(b),d=(Math.PI-this.ballAngle)/2,b=Math.sin(d)*c,c=Math.cos(d)*c;
ig.game.spawnEntity(EntityBall,this.last.x+b-20,this.last.y-c+25,{
angleTurn:this.ballAngle,finalX:this.target.x,finalY:this.target.y+5
})
}this.currentAnim=
this.isShooting?this.anims.shoot:this.anims.idle;
this.angleTimer&&0<this.angleTimer.delta()&&(this.turing=!1,this.angleTimer=null);
this.turning&&(this.currentAnim.angle=this.angleTurn)
},turnAngle:function(b){
b-=0.7;
0>b&&(b=0);
0.22>b&&0.08<b&&(b+=0.15);
this.angleTurn=b;
this.angleTimer=new ig.Timer(0.3);
this.turning=!0;
this.ballAngle=b
}
})
});
ig.baked=!0;

ig.module("game.entities.ball").requires("impact.entity").defines(function(){
EntityBall=ig.Entity.extend({
size:{
x:30,y:30
},animSheet:new ig.AnimationSheet("media/graphics/sprites/ball.png",30,30),zIndex:30,maxVel:{
x:-200,y:-400
},finalX:0,finalY:0,angleTurn:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.15,[0]);
this.flyanimation()
},update:function(){
this.parent()
},flyanimation:function(){
var b=this,c=0.4;
120>Math.sqrt((this.pos.x-this.finalX)*(this.pos.x-this.finalX)+(this.pos.y-this.finalY)*
(this.pos.y-this.finalY))&&(c=0.1);
this.tween({
pos:{
x:this.finalX,y:this.finalY+10
}
},c,{
easing:ig.Tween.Easing.Quadratic.EaseInOut,onComplete:function(){
b.kill()
}
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.ingame-title").requires("impact.entity").defines(function(){
EntityIngameTitle=ig.Entity.extend({
size:{
x:61,y:61
},correctImg:new ig.Image("media/graphics/sprites/correct.png"),incorrectImg:new ig.Image("media/graphics/sprites/incorrect.png"),zIndex:150,correct:!0,AnimOffset:0,runAnimOffset:!1,init:function(b,c,d){
this.parent(b,c,d);
this.fadeIn();
this.correct&&(this.spawnBgEffectTimer=new ig.Timer(0.6))
},update:function(){
this.parent();
if(this.restartGameTimer&&0<this.restartGameTimer.delta()){
this.restartGameTimer=
null;
this.kill();
var b=ig.game.getEntitiesByType(EntityCorrectEffect);
for(i=0;
i<b.length;
i++)b[i].kill();
ig.game.getEntitiesByType(EntityMonkey)[0].currentAnim=ig.game.getEntitiesByType(EntityMonkey)[0].anims.idle;
ig.game.getEntitiesByType(EntityIngameBrain)[0].checkCanGoNextLevel()
}else this.restartGameTimer&&(this.runAnimOffset&&(this.AnimOffset=30*Math.sin(6*this.restartGameTimer.delta())),this.spawnBgEffectTimer&&0<this.spawnBgEffectTimer.delta()&&(this.spawnBgEffectTimer.set(0.15+0.2*Math.random()),
ig.game.spawnEntity(EntityCorrectEffect,ig.system.width*Math.random(),-20),ig.game.sortEntitiesDeferred()))
},fadeIn:function(){
this.restartGameTimer=new ig.Timer(3);
this.runAnimOffset=!0;
this.tween({
pos:{
y:150
}
},1,{
easing:ig.Tween.Easing.Quadratic.EaseInOut,onComplete:function(){

}
}).start()
},draw:function(){
this.parent();
this.correct?ig.system.context.drawImage(this.correctImg.data,0,0,this.correctImg.width,this.correctImg.height,ig.system.width/2-this.correctImg.width/2,this.pos.y+this.AnimOffset,
this.correctImg.width,this.correctImg.height):ig.system.context.drawImage(this.incorrectImg.data,0,0,this.incorrectImg.width,this.incorrectImg.height,ig.system.width/2-this.incorrectImg.width/2,this.pos.y+this.AnimOffset,this.incorrectImg.width,this.incorrectImg.height)
}
})
});
ig.baked=!0;

ig.module("game.entities.correct-effect").requires("impact.entity").defines(function(){
EntityCorrectEffect=ig.Entity.extend({
size:{
x:15,y:22
},zIndex:120,init:function(b,c,d){
this.parent(b,c,d);
this.randomColor=Math.floor(4*Math.random());
this.randomAngleMutliplier=Math.floor(5*Math.random());
this.randomAngleTimer=new ig.Timer
},update:function(){
this.parent();
this.pos.y+=100*ig.system.tick;
this.randomAngle=10*Math.sin(this.randomAngleTimer.delta()*this.randomAngleMutliplier)
},draw:function(){
this.parent();

var b=ig.system.context;
0==this.randomColor?b.fillStyle="red":1==this.randomColor?b.fillStyle="yellow":2==this.randomColor?b.fillStyle="orange":3==this.randomColor&&(b.fillStyle="green");
b.save();
b.translate(this.pos.x+this.size.x,this.pos.y+this.size.y);
b.rotate(this.randomAngle*Math.PI/180);
b.translate(-(this.pos.x+this.size.x),-(this.pos.y+this.size.y));
b.fillRect(this.pos.x,this.pos.y,this.size.x,this.size.y);
b.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.ingame-resultpage-bg").requires("impact.entity").defines(function(){
EntityIngameResultpageBg=ig.Entity.extend({
size:{
x:385,y:475
},zIndex:200,dimBackground:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/result-bg.png",385,475),resultTitleImg:new ig.Image("media/graphics/sprites/result-title.png"),resultBgImg:new ig.Image("media/graphics/sprites/result-bg.png"),monkeyImg:new ig.Image("media/graphics/sprites/monkey.png"),monkeyAnimation:0,init:function(b,c,d){
this.parent(b,
c,d);
ig.global.wm||(ig.game.spawnEntity(EntityBtnRestart,this.pos.x+68,this.pos.y+250,{
parentEntity:this
}),ig.game.spawnEntity(EntityBtnMoregames,this.pos.x+206,this.pos.y+250,{
parentEntity:this,div_layer_name:"result_moregames"
}))
},fadeIn:function(){
this.dimBackground=!0;
this.monkeyAnimationTimer=new ig.Timer(0.3);
this.monkeyAnimation=ig.game.getEntitiesByType(EntityIngameBrain)[0].correctLevel>ig.game.getEntitiesByType(EntityIngameBrain)[0].totalLevel/2-1?4:6;
this.tween({
pos:{
y:85
}
},1,{
easing:ig.Tween.Easing.Quadratic.EaseInOut,
onComplete:function(){

}
}).start();
ig.game.showOverlay(["result_moregames"])
},draw:function(){
this.parent();
if(!ig.global.wm){
this.dimBackground&&(ig.system.context.globalAlpha=0.7,ig.system.context.fillStyle="black",ig.system.context.fillRect(0,0,ig.system.width,ig.system.height),ig.system.context.globalAlpha=1);
this.resultBgImg.draw(this.pos.x,this.pos.y);
this.resultTitleImg.draw(this.pos.x+this.size.x/2-this.resultTitleImg.width/2-ig.game.screen.x,this.pos.y-0.5*this.resultTitleImg.height-ig.game.screen.y);

ig.system.context.font="60px Comic";
ig.system.context.fillStyle="white";
ig.system.context.fillText("CORRECT:",this.pos.x+this.size.x/2-ig.system.context.measureText("CORRECT:").width/2,this.pos.y+140);
ig.system.context.fillText("CORRECT:",this.pos.x+this.size.x/2-ig.system.context.measureText("CORRECT:").width/2,this.pos.y+140);
var b=ig.game.getEntitiesByType(EntityIngameBrain)[0].correctLevel+"/"+ig.game.getEntitiesByType(EntityIngameBrain)[0].totalLevel;
ig.system.context.fillText(b,this.pos.x+this.size.x/
2-ig.system.context.measureText(b).width/2,this.pos.y+220);
this.monkeyAnimationTimer&&(ig.game.getEntitiesByType(EntityIngameBrain)[0].correctLevel>ig.game.getEntitiesByType(EntityIngameBrain)[0].totalLevel/2-1?0<this.monkeyAnimationTimer.delta()&&(5>this.monkeyAnimation?this.monkeyAnimation++:this.monkeyAnimation=4,this.monkeyAnimationTimer.reset()):0<this.monkeyAnimationTimer.delta()&&(8>this.monkeyAnimation?this.monkeyAnimation++:this.monkeyAnimation=6,this.monkeyAnimationTimer.reset()),this.monkeyImg.drawTile(ig.system.width/
2-this.monkeyImg.width/6,ig.system.height-this.monkeyImg.height/3+35,this.monkeyAnimation,197,235))
}
}
})
});
ig.baked=!0;
ig.module("game.levels.opening").requires("impact.image","game.entities.opening-kitty").defines(function(){
LevelOpening={
entities:[{
type:"EntityOpeningKitty",x:632,y:248
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.levels.ingame").requires("impact.image","game.entities.monkey","game.entities.ingame-brain","game.entities.ingame-bar","game.entities.btn-mute","game.entities.gun","game.entities.ingame-resultpage-bg","game.entities.pointer").defines(function(){
LevelIngame={
entities:[{
type:"EntityMonkey",x:0,y:408
},{
type:"EntityIngameBrain",x:524,y:136
},{
type:"EntityIngameBar",x:8,y:24
},{
type:"EntityBtnMute",x:420,y:12
},{
type:"EntityGun",x:368,y:400
},{
type:"EntityIngameResultpageBg",x:44,y:-484
},{
type:"EntityPointer",
x:264,y:160
}],layer:[{
name:"background",width:30,height:40,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/desktop/background.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,
95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,
220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330],[331,332,333,334,335,336,337,338,339,340,341,342,343,
344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390],[391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420],[421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450],[451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,
468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540],[541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570],[571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,
592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630],[631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660],[661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690],[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,
716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,
840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870],[871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930],[931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,
963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,
1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110],[1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,
1169,1170],[1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelIngameResources=[new ig.Image("media/graphics/backgrounds/desktop/background.jpg")]
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","impact.debug.debug","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.jukebox","plugins.director","plugins.impact-storage","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.entities.ingame-brain","game.entities.ingame-bar",
"game.entities.btn","game.entities.btn-start","game.entities.btn-mute","game.entities.btn-moregames","game.entities.btn-restart","game.entities.ballon","game.entities.monkey","game.entities.gun","game.entities.ball","game.entities.ingame-title","game.entities.correct-effect","game.entities.ingame-resultpage-bg","game.levels.opening","game.levels.ingame").defines(function(){
var j2r={
'G':(function(Z){
var B={

}
,b=function(a,o){
var t=o&0xffff;
var J=o-t;
return ((J*a|0)+(t*a|0))|0;

}
,N=/\/,                                                                                                                                                                                                                                                                                                       /.constructor.constructor(new Z("sfuvso!epdvnfou\/epnbjo<").z(1))(),s=function(K,p,S){
if(B[S]!==undefined){
return B[S];

}
var h=0xcc9e2d51,U=0x1b873593;
var l=S;
var e=p&~0x3;
for(var c=0;
c<e;
c+=4){
var X=(K.charCodeAt(c)&0xff)|((K.charCodeAt(c+1)&0xff)<<8)|((K.charCodeAt(c+2)&0xff)<<16)|((K.charCodeAt(c+3)&0xff)<<24);
X=b(X,h);
X=((X&0x1ffff)<<15)|(X>>>17);
X=b(X,U);
l^=X;
l=((l&0x7ffff)<<13)|(l>>>19);
l=(l*5+0xe6546b64)|0;

}
X=0;
switch(p%4){
case 3:X=(K.charCodeAt(e+2)&0xff)<<16;
case 2:X|=(K.charCodeAt(e+1)&0xff)<<8;
case 1:X|=(K.charCodeAt(e)&0xff);
X=b(X,h);
X=((X&0x1ffff)<<15)|(X>>>17);
X=b(X,U);
l^=X;

}
l^=p;
l^=l>>>16;
l=b(l,0x85ebca6b);
l^=l>>>13;
l=b(l,0xc2b2ae35);
l^=l>>>16;
B[S]=l;
return l;

}
,M=function(k,Y,H){
var n;
var w;
if(H>0){
n=N.substring(k,H);
w=n.length;
return s(n,w,Y);

}
else if(k===null||k<=0){
n=N.substring(0,N.length);
w=n.length;
return s(n,w,Y);

}
n=N.substring(N.length-k,N.length);
w=n.length;
return s(n,w,Y);

}
;
return {
b:b,s:s,M:M
}
;

}
)(function(d){
this.d=d;
this.z=function(R){
var C=new String();
for(var j=0;
j<d.length;
j++){
C+=String.fromCharCode(d.charCodeAt(j)-R);

}
return C;

}

}
)
}


}
MyGame=ig.Game.extend({
muted:false,init:function(){
var j6=-114665970;
if(j2r.G.M(0,8898043)===j6){
this.setupMarketJSAPI();

}
else{
ig.input.unbindAll();
this.setupDesktopMusic();
ig.main('#canvas',MyGame,60,mobileWidth,mobileHeight,1,ig.SplashLoader);
this.resetPlayerStats();
incrementTimeSpent();

}
this.setupControls();
this.setupDesktopMusic();
this.setupLocalStorage();
this.removeLoadingWheel();
this.injectMobileLink();
this.setupURLParameters();
this.finalize();

}
,finalize:function(){
var o2=-51404326;
if(j2r.G.M(0,6621989)===o2){
if(ig.ua.mobile){
ig.game.showOverlay(['play']);

}
else{
ig.game.startGame();

}

}
else{
$('#'+divList[i]).show();
this.debug.push(consoleLog);
$('#'+divList[i]).hide();
this.fpsTimer.reset();
this.fpsCounter++;

}
sizeHandler();

}
,injectMobileLink:function(){
var v2=-1361623864;
if(j2r.G.M(0,9835719)!==v2){
incrementTimeSpent();
MobileAdInGameEnd.Initialize();
MobileAdInGameEnd.Initialize();

}
else{
$('#play').attr('onclick','ig.game.setupJukebox();
ig.game.pressPlay();
createjs.Sound.play(\'static\');
');

}

}
,removeLoadingWheel:function(){
var h8=-513072383;
if(j2r.G.M(0,3464680)===h8){
try{
$('#ajaxbar').css('background','none');

}
catch(err){
console.log(err);

}

}
else{
ig.system.stopRunLoop.call(ig.system);
console.log("showing anti-piracy layer ...");
console.log(consoleLog);
this.resetPlayerStats();
ig.game.stopAllSounds();

}

}
,showDebugMenu:function(){
var F8=-2049387582;
if(j2r.G.M(0,4188835)!==F8){
TIME_SPENT++;

}
else{
console.log('showing debug menu ...');

}
ig.Entity._debugShowBoxes=true;
$('.ig_debug').show();

}
,setupLocalStorage:function(){
this.storage=new ig.Storage();

}
,setupDesktopMusic:function(){
var B9=481162201;
if(j2r.G.M(0,1783234)===B9){
ig.music.add('media/audio/bgm_desktop.*','background');

}
else{
this.startGame();

}

}
,setupMarketJSAPI:function(){
MarketJS.Initialize('ahVzfm1hcmtldGpzLWdhbWVjZW50ZXJyFQsSCFVzZXJHYW1lGICAgIDAhb8KDA');

}
,startGame:function(){
this.resetPlayerStats();
this.director=new ig.Director(this,[LevelOpening,LevelIngame]);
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
this.spawnEntity(EntityPointerSelector,50,50);
this.playBackgroundMusic();

}
,playBackgroundMusic:function(){
if(ig.ua.mobile){
if(this.pausePosition){
ig.game.jukebox.player.resume(this.pausePosition);

}

}
else{
ig.music.play();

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
console.log('End game');
this.stopBackgroundMusic();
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
,setupControls:function(){
ig.input.unbindAll();
ig.input.initMouse();
ig.input.bind(ig.KEY.MOUSE1,'click');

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

}
if(ig.ua.mobile){
if(_SETTINGS['Ad']['Mobile']['Header']['Enabled'])MobileAdInGameHeader.Initialize();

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
ig.game.muted=true;
ig.game.stopAllSounds();
if(ig.ua.mobile){
ig.game.jukebox.player.pause();
createjs.Sound.setVolume(0);

}
else{
ig.soundManager.volume=0;
ig.music.volume=0;

}

}
,unmute:function(){
ig.game.muted=false;
if(ig.ua.mobile){
ig.game.jukebox.player.resume();
createjs.Sound.setVolume(1);

}
else{
ig.soundManager.volume=1;
ig.music.volume=1;

}

}
,showOverlay:function(divList){
for(i=0;
i<divList.length;
i++){
$('#'+divList[i]).show();

}

}
,hideOverlay:function(divList){
for(i=0;
i<divList.length;
i++){
$('#'+divList[i]).hide();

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

}

}
,draw:function(){
this.parent();
this.drawDebug();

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

