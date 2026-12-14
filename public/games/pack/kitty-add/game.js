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
(function(b,c){
function d(n,b,m){
if(m===c&&1===n.nodeType)if(m="data-"+b.replace(tc,"-$1").toLowerCase(),m=n.getAttribute(m),"string"==typeof m){
try{
m="true"===m?!0:"false"===m?!1:"null"===m?null:+m+""===m?+m:uc.test(m)?e.parseJSON(m):m
}catch(G){

}e.data(n,b,m)
}else m=c;
return m
}function f(n){
for(var b in n)if(!("data"===b&&e.isEmptyObject(n[b]))&&"toJSON"!==b)return!1;
return!0
}function g(){
return!1
}function j(){
return!0
}function q(n){
return!n||!n.parentNode||11===n.parentNode.nodeType
}function r(n,
b){
do n=n[b];
while(n&&1!==n.nodeType);
return n
}function p(n,b,m){
b=b||0;
if(e.isFunction(b))return e.grep(n,function(n,e){
return!!b.call(n,e,n)===m
});
if(b.nodeType)return e.grep(n,function(n){
return n===b===m
});
if("string"==typeof b){
var c=e.grep(n,function(n){
return 1===n.nodeType
});
if(wc.test(b))return e.filter(b,c,!m);
b=e.filter(b,c)
}return e.grep(n,function(n){
return 0<=e.inArray(n,b)===m
})
}function t(n){
var b=sb.split("|");
n=n.createDocumentFragment();
if(n.createElement)for(;
b.length;
)n.createElement(b.pop());

return n
}function v(n,b){
if(1===b.nodeType&&e.hasData(n)){
var m,c,g;
c=e._data(n);
var d=e._data(b,c),x=c.events;
if(x)for(m in delete d.handle,d.events={

},x){
c=0;
for(g=x[m].length;
c<g;
c++)e.event.add(b,m,x[m][c])
}d.data&&(d.data=e.extend({

},d.data))
}
}function u(n,b){
var m;
1===b.nodeType&&(b.clearAttributes&&b.clearAttributes(),b.mergeAttributes&&b.mergeAttributes(n),m=b.nodeName.toLowerCase(),"object"===m?(b.parentNode&&(b.outerHTML=n.outerHTML),e.support.html5Clone&&n.innerHTML&&!e.trim(b.innerHTML)&&
(b.innerHTML=n.innerHTML)):"input"===m&&tb.test(n.type)?(b.defaultChecked=b.checked=n.checked,b.value!==n.value&&(b.value=n.value)):"option"===m?b.selected=n.defaultSelected:"input"===m||"textarea"===m?b.defaultValue=n.defaultValue:"script"===m&&b.text!==n.text&&(b.text=n.text),b.removeAttribute(e.expando))
}function s(n){
return"undefined"!=typeof n.getElementsByTagName?n.getElementsByTagName("*"):"undefined"!=typeof n.querySelectorAll?n.querySelectorAll("*"):[]
}function A(n){
tb.test(n.type)&&(n.defaultChecked=
n.checked)
}function M(n,b){
if(b in n)return b;
for(var m=b.charAt(0).toUpperCase()+b.slice(1),e=b,c=ub.length;
c--;
)if(b=ub[c]+m,b in n)return b;
return e
}function J(n,b){
return n=b||n,"none"===e.css(n,"display")||!e.contains(n.ownerDocument,n)
}function F(n,b){
for(var m,c,g=[],d=0,x=n.length;
d<x;
d++)m=n[d],m.style&&(g[d]=e._data(m,"olddisplay"),b?(!g[d]&&"none"===m.style.display&&(m.style.display=""),""===m.style.display&&J(m)&&(g[d]=e._data(m,"olddisplay",vb(m.nodeName)))):(c=O(m,"display"),!g[d]&&
"none"!==c&&e._data(m,"olddisplay",c)));
for(d=0;
d<x;
d++)if(m=n[d],m.style&&(!b||"none"===m.style.display||""===m.style.display))m.style.display=b?g[d]||"":"none";
return n
}function C(n,b,m){
return(n=xc.exec(b))?Math.max(0,n[1]-(m||0))+(n[2]||"px"):b
}function wb(n,b,m,c){
b=m===(c?"border":"content")?4:"width"===b?1:0;
for(var d=0;
4>b;
b+=2)"margin"===m&&(d+=e.css(n,m+ca[b],!0)),c?("content"===m&&(d-=parseFloat(O(n,"padding"+ca[b]))||0),"margin"!==m&&(d-=parseFloat(O(n,"border"+ca[b]+"Width"))||0)):(d+=
parseFloat(O(n,"padding"+ca[b]))||0,"padding"!==m&&(d+=parseFloat(O(n,"border"+ca[b]+"Width"))||0));
return d
}function xb(n,b,m){
var c="width"===b?n.offsetWidth:n.offsetHeight,d=!0,g=e.support.boxSizing&&"border-box"===e.css(n,"boxSizing");
if(0>=c||null==c){
c=O(n,b);
if(0>c||null==c)c=n.style[b];
if(ua.test(c))return c;
d=g&&(e.support.boxSizingReliable||c===n.style[b]);
c=parseFloat(c)||0
}return c+wb(n,b,m||(g?"border":"content"),d)+"px"
}function vb(n){
if(Ta[n])return Ta[n];
var b=e("<"+n+">").appendTo(y.body),
m=b.css("display");
b.remove();
if("none"===m||""===m){
ja=y.body.appendChild(ja||e.extend(y.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!ka||!ja.createElement)ka=(ja.contentWindow||ja.contentDocument).document,ka.write("<!doctype html><html><body>"),ka.close();
b=ka.body.appendChild(ka.createElement(n));
m=O(b,"display");
y.body.removeChild(ja)
}return Ta[n]=m,m
}function Ua(n,b,m,c){
var d;
if(e.isArray(b))e.each(b,function(b,l){
m||yc.test(n)?c(n,l):Ua(n+"["+("object"==typeof l?b:"")+"]",
l,m,c)
});
else if(!m&&"object"===e.type(b))for(d in b)Ua(n+"["+d+"]",b[d],m,c);
else c(n,b)
}function yb(n){
return function(b,m){
"string"!=typeof b&&(m=b,b="*");
var c,d,g=b.toLowerCase().split(da),x=0,f=g.length;
if(e.isFunction(m))for(;
x<f;
x++)c=g[x],(d=/^\+/.test(c))&&(c=c.substr(1)||"*"),c=n[c]=n[c]||[],c[d?"unshift":"push"](m)
}
}function va(n,b,m,e,d,g){
d=d||b.dataTypes[0];
g=g||{

};
g[d]=!0;
var x;
d=n[d];
for(var f=0,j=d?d.length:0,p=n===Va;
f<j&&(p||!x);
f++)x=d[f](b,m,e),"string"==typeof x&&(!p||g[x]?
x=c:(b.dataTypes.unshift(x),x=va(n,b,m,e,x,g)));
return(p||!x)&&!g["*"]&&(x=va(n,b,m,e,"*",g)),x
}function zb(n,b){
var m,G,d=e.ajaxSettings.flatOptions||{

};
for(m in b)b[m]!==c&&((d[m]?n:G||(G={

}))[m]=b[m]);
G&&e.extend(!0,n,G)
}function Ab(){
try{
return new b.XMLHttpRequest
}catch(n){

}
}function Bb(){
return setTimeout(function(){
wa=c
},0),wa=e.now()
}function Cb(n,b,m){
var c,d=0,g=xa.length,x=e.Deferred().always(function(){
delete f.elem
}),f=function(){
for(var b=wa||Bb(),b=Math.max(0,j.startTime+j.duration-
b),l=1-(b/j.duration||0),m=0,c=j.tweens.length;
m<c;
m++)j.tweens[m].run(l);
return x.notifyWith(n,[j,l,b]),1>l&&c?b:(x.resolveWith(n,[j]),!1)
},j=x.promise({
elem:n,props:e.extend({

},b),opts:e.extend(!0,{
specialEasing:{

}
},m),originalProperties:b,originalOptions:m,startTime:wa||Bb(),duration:m.duration,tweens:[],createTween:function(b,l){
var m=e.Tween(n,j.opts,b,l,j.opts.specialEasing[b]||j.opts.easing);
return j.tweens.push(m),m
},stop:function(b){
for(var l=0,m=b?j.tweens.length:0;
l<m;
l++)j.tweens[l].run(1);

return b?x.resolveWith(n,[j,b]):x.rejectWith(n,[j,b]),this
}
});
b=j.props;
m=j.opts.specialEasing;
var p,q,z,u;
for(c in b)if(p=e.camelCase(c),q=m[p],z=b[c],e.isArray(z)&&(q=z[1],z=b[c]=z[0]),c!==p&&(b[p]=z,delete b[c]),(u=e.cssHooks[p])&&"expand"in u)for(c in z=u.expand(z),delete b[p],z)c in b||(b[c]=z[c],m[c]=q);
else m[p]=q;
for(;
d<g;
d++)if(c=xa[d].call(j,n,b,j.opts))return c;
var t=j;
e.each(b,function(n,b){
for(var l=(pa[n]||[]).concat(pa["*"]),m=0,c=l.length;
m<c&&!l[m].call(t,n,b);
m++);

});
return e.isFunction(j.opts.start)&&
j.opts.start.call(n,j),e.fx.timer(e.extend(f,{
anim:j,queue:j.opts.queue,elem:n
})),j.progress(j.opts.progress).done(j.opts.done,j.opts.complete).fail(j.opts.fail).always(j.opts.always)
}function N(n,b,m,c,e){
return new N.prototype.init(n,b,m,c,e)
}function ya(n,b){
var m,c={
height:n
},e=0;
for(b=b?1:0;
4>e;
e+=2-b)m=ca[e],c["margin"+m]=c["padding"+m]=n;
return b&&(c.opacity=c.width=n),c
}function Db(n){
return e.isWindow(n)?n:9===n.nodeType?n.defaultView||n.parentWindow:!1
}var Eb,za,y=b.document,Ac=b.location,
Bc=b.navigator,Cc=b.jQuery,Dc=b.$,Fb=Array.prototype.push,Y=Array.prototype.slice,Gb=Array.prototype.indexOf,Ec=Object.prototype.toString,Wa=Object.prototype.hasOwnProperty,Xa=String.prototype.trim,e=function(n,b){
return new e.fn.init(n,b,Eb)
},Aa=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Fc=/\S/,da=/\s+/,Gc=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Hc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Hb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Ic=/^[\],:{

}\s]*$/,Jc=/(?:^|:|,)(?:\s*\[)+/g,Kc=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,
Lc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,Mc=/^-ms-/,Nc=/-([\da-z])/gi,Oc=function(n,b){
return(b+"").toUpperCase()
},Ba=function(){
y.addEventListener?(y.removeEventListener("DOMContentLoaded",Ba,!1),e.ready()):"complete"===y.readyState&&(y.detachEvent("onreadystatechange",Ba),e.ready())
},Ib={

};
e.fn=e.prototype={
constructor:e,init:function(n,b,m){
var G,d;
if(!n)return this;
if(n.nodeType)return this.context=this[0]=n,this.length=1,this;
if("string"==typeof n){
"<"===n.charAt(0)&&
">"===n.charAt(n.length-1)&&3<=n.length?G=[null,n,null]:G=Hc.exec(n);
if(G&&(G[1]||!b)){
if(G[1])return b=b instanceof e?b[0]:b,d=b&&b.nodeType?b.ownerDocument||b:y,n=e.parseHTML(G[1],d,!0),Hb.test(G[1])&&e.isPlainObject(b)&&this.attr.call(n,b,!0),e.merge(this,n);
if((b=y.getElementById(G[2]))&&b.parentNode){
if(b.id!==G[2])return m.find(n);
this.length=1;
this[0]=b
}return this.context=y,this.selector=n,this
}return!b||b.jquery?(b||m).find(n):this.constructor(b).find(n)
}return e.isFunction(n)?m.ready(n):
(n.selector!==c&&(this.selector=n.selector,this.context=n.context),e.makeArray(n,this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return Y.call(this)
},get:function(n){
return null==n?this.toArray():0>n?this[this.length+n]:this[n]
},pushStack:function(n,b,m){
n=e.merge(this.constructor(),n);
return n.prevObject=this,n.context=this.context,"find"===b?n.selector=this.selector+(this.selector?" ":"")+m:b&&(n.selector=this.selector+"."+b+"("+m+")"),n
},each:function(n,
b){
return e.each(this,n,b)
},ready:function(n){
return e.ready.promise().done(n),this
},eq:function(n){
return n=+n,-1===n?this.slice(n):this.slice(n,n+1)
},first:function(){
return this.eq(0)
},last:function(){
return this.eq(-1)
},slice:function(){
return this.pushStack(Y.apply(this,arguments),"slice",Y.call(arguments).join(","))
},map:function(n){
return this.pushStack(e.map(this,function(b,m){
return n.call(b,m,b)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Fb,sort:[].sort,splice:[].splice
};

e.fn.init.prototype=e.fn;
e.extend=e.fn.extend=function(){
var n,b,m,G,d,g,x=arguments[0]||{

},f=1,j=arguments.length,p=!1;
"boolean"==typeof x&&(p=x,x=arguments[1]||{

},f=2);
"object"!=typeof x&&!e.isFunction(x)&&(x={

});
for(j===f&&(x=this,--f);
f<j;
f++)if(null!=(n=arguments[f]))for(b in n)m=x[b],G=n[b],x!==G&&(p&&G&&(e.isPlainObject(G)||(d=e.isArray(G)))?(d?(d=!1,g=m&&e.isArray(m)?m:[]):g=m&&e.isPlainObject(m)?m:{

},x[b]=e.extend(p,g,G)):G!==c&&(x[b]=G));
return x
};
e.extend({
noConflict:function(n){
return b.$===
e&&(b.$=Dc),n&&b.jQuery===e&&(b.jQuery=Cc),e
},isReady:!1,readyWait:1,holdReady:function(n){
n?e.readyWait++:e.ready(!0)
},ready:function(n){
if(!(!0===n?--e.readyWait:e.isReady)){
if(!y.body)return setTimeout(e.ready,1);
e.isReady=!0;
!0!==n&&0<--e.readyWait||(za.resolveWith(y,[e]),e.fn.trigger&&e(y).trigger("ready").off("ready"))
}
},isFunction:function(n){
return"function"===e.type(n)
},isArray:Array.isArray||function(n){
return"array"===e.type(n)
},isWindow:function(n){
return null!=n&&n==n.window
},isNumeric:function(n){
return!isNaN(parseFloat(n))&&
isFinite(n)
},type:function(n){
return null==n?String(n):Ib[Ec.call(n)]||"object"
},isPlainObject:function(n){
if(!n||"object"!==e.type(n)||n.nodeType||e.isWindow(n))return!1;
try{
if(n.constructor&&!Wa.call(n,"constructor")&&!Wa.call(n.constructor.prototype,"isPrototypeOf"))return!1
}catch(b){
return!1
}for(var m in n);
return m===c||Wa.call(n,m)
},isEmptyObject:function(n){
for(var b in n)return!1;
return!0
},error:function(n){
throw Error(n);

},parseHTML:function(n,b,m){
var c;
return!n||"string"!=typeof n?null:
("boolean"==typeof b&&(m=b,b=0),b=b||y,(c=Hb.exec(n))?[b.createElement(c[1])]:(c=e.buildFragment([n],b,m?null:[]),e.merge([],(c.cacheable?e.clone(c.fragment):c.fragment).childNodes)))
},parseJSON:function(n){
if(!n||"string"!=typeof n)return null;
n=e.trim(n);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(n);
if(Ic.test(n.replace(Kc,"@").replace(Lc,"]").replace(Jc,"")))return(new Function("return "+n))();
e.error("Invalid JSON: "+n)
},parseXML:function(n){
var l,m;
if(!n||"string"!=typeof n)return null;
try{
b.DOMParser?
(m=new DOMParser,l=m.parseFromString(n,"text/xml")):(l=new ActiveXObject("Microsoft.XMLDOM"),l.async="false",l.loadXML(n))
}catch(G){
l=c
}return(!l||!l.documentElement||l.getElementsByTagName("parsererror").length)&&e.error("Invalid XML: "+n),l
},noop:function(){

},globalEval:function(n){
n&&Fc.test(n)&&(b.execScript||function(n){
b.eval.call(b,n)
})(n)
},camelCase:function(n){
return n.replace(Mc,"ms-").replace(Nc,Oc)
},nodeName:function(n,b){
return n.nodeName&&n.nodeName.toLowerCase()===b.toLowerCase()
},
each:function(n,b,m){
var G,d=0,g=n.length,x=g===c||e.isFunction(n);
if(m)if(x)for(G in n){
if(!1===b.apply(n[G],m))break
}else for(;
d<g&&!1!==b.apply(n[d++],m);
);
else if(x)for(G in n){
if(!1===b.call(n[G],G,n[G]))break
}else for(;
d<g&&!1!==b.call(n[d],d,n[d++]);
);
return n
},trim:Xa&&!Xa.call("\ufeff\u00a0")?function(n){
return null==n?"":Xa.call(n)
}:function(n){
return null==n?"":(n+"").replace(Gc,"")
},makeArray:function(n,b){
var m,c=b||[];
return null!=n&&(m=e.type(n),null==n.length||"string"===m||"function"===
m||"regexp"===m||e.isWindow(n)?Fb.call(c,n):e.merge(c,n)),c
},inArray:function(n,b,m){
var c;
if(b){
if(Gb)return Gb.call(b,n,m);
c=b.length;
for(m=m?0>m?Math.max(0,c+m):m:0;
m<c;
m++)if(m in b&&b[m]===n)return m
}return-1
},merge:function(b,l){
var m=l.length,e=b.length,d=0;
if("number"==typeof m)for(;
d<m;
d++)b[e++]=l[d];
else for(;
l[d]!==c;
)b[e++]=l[d++];
return b.length=e,b
},grep:function(b,l,m){
var c,e=[],d=0,g=b.length;
for(m=!!m;
d<g;
d++)c=!!l(b[d],d),m!==c&&e.push(b[d]);
return e
},map:function(b,l,m){
var d,
g,f=[],x=0,j=b.length;
if(b instanceof e||j!==c&&"number"==typeof j&&(0<j&&b[0]&&b[j-1]||0===j||e.isArray(b)))for(;
x<j;
x++)d=l(b[x],x,m),null!=d&&(f[f.length]=d);
else for(g in b)d=l(b[g],g,m),null!=d&&(f[f.length]=d);
return f.concat.apply([],f)
},guid:1,proxy:function(b,l){
var m,d,g;
return"string"==typeof l&&(m=b[l],l=b,b=m),e.isFunction(b)?(d=Y.call(arguments,2),g=function(){
return b.apply(l,d.concat(Y.call(arguments)))
},g.guid=b.guid=b.guid||e.guid++,g):c
},access:function(b,l,m,d,g,f,x){
var j,p=null==
m,q=0,u=b.length;
if(m&&"object"==typeof m){
for(q in m)e.access(b,l,q,m[q],1,f,d);
g=1
}else if(d!==c){
j=x===c&&e.isFunction(d);
p&&(j?(j=l,l=function(b,n,l){
return j.call(e(b),l)
}):(l.call(b,d),l=null));
if(l)for(;
q<u;
q++)l(b[q],m,j?d.call(b[q],q,l(b[q],m)):d,x);
g=1
}return g?b:p?l.call(b):u?l(b[0],m):f
},now:function(){
return(new Date).getTime()
}
});
e.ready.promise=function(n){
if(!za)if(za=e.Deferred(),"complete"===y.readyState)setTimeout(e.ready,1);
else if(y.addEventListener)y.addEventListener("DOMContentLoaded",
Ba,!1),b.addEventListener("load",e.ready,!1);
else{
y.attachEvent("onreadystatechange",Ba);
b.attachEvent("onload",e.ready);
var l=!1;
try{
l=null==b.frameElement&&y.documentElement
}catch(m){

}l&&l.doScroll&&function vc(){
if(!e.isReady){
try{
l.doScroll("left")
}catch(b){
return setTimeout(vc,50)
}e.ready()
}
}()
}return za.promise(n)
};
e.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,l){
Ib["[object "+l+"]"]=l.toLowerCase()
});
Eb=e(y);
var Jb={

};
e.Callbacks=function(b){
var l;
if("string"==
typeof b){
if(!(l=Jb[b])){
l=b;
var m=Jb[l]={

};
l=(e.each(l.split(da),function(b,n){
m[n]=!0
}),m)
}
}else l=e.extend({

},b);
b=l;
var d,g,f,x,j,p,q=[],u=!b.once&&[],z=function(l){
d=b.memory&&l;
g=!0;
p=x||0;
x=0;
j=q.length;
for(f=!0;
q&&p<j;
p++)if(!1===q[p].apply(l[0],l[1])&&b.stopOnFalse){
d=!1;
break
}f=!1;
q&&(u?u.length&&z(u.shift()):d?q=[]:t.disable())
},t={
add:function(){
if(q){
var l=q.length;
(function zc(l){
e.each(l,function(l,m){
var c=e.type(m);
"function"===c&&(!b.unique||!t.has(m))?q.push(m):m&&m.length&&"string"!==
c&&zc(m)
})
})(arguments);
f?j=q.length:d&&(x=l,z(d))
}return this
},remove:function(){
return q&&e.each(arguments,function(b,n){
for(var l;
-1<(l=e.inArray(n,q,l));
)q.splice(l,1),f&&(l<=j&&j--,l<=p&&p--)
}),this
},has:function(b){
return-1<e.inArray(b,q)
},empty:function(){
return q=[],this
},disable:function(){
return q=u=d=c,this
},disabled:function(){
return!q
},lock:function(){
return u=c,d||t.disable(),this
},locked:function(){
return!u
},fireWith:function(b,n){
return n=n||[],n=[b,n.slice?n.slice():n],q&&(!g||u)&&
(f?u.push(n):z(n)),this
},fire:function(){
return t.fireWith(this,arguments),this
},fired:function(){
return!!g
}
};
return t
};
e.extend({
Deferred:function(b){
var l=[["resolve","done",e.Callbacks("once memory"),"resolved"],["reject","fail",e.Callbacks("once memory"),"rejected"],["notify","progress",e.Callbacks("memory")]],m="pending",c={
state:function(){
return m
},always:function(){
return d.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return e.Deferred(function(n){
e.each(l,function(l,
m){
var c=m[0],g=b[l];
d[m[1]](e.isFunction(g)?function(){
var b=g.apply(this,arguments);
b&&e.isFunction(b.promise)?b.promise().done(n.resolve).fail(n.reject).progress(n.notify):n[c+"With"](this===d?n:this,[b])
}:n[c])
});
b=null
}).promise()
},promise:function(b){
return null!=b?e.extend(b,c):c
}
},d={

};
return c.pipe=c.then,e.each(l,function(b,n){
var e=n[2],g=n[3];
c[n[1]]=e.add;
g&&e.add(function(){
m=g
},l[b^1][2].disable,l[2][2].lock);
d[n[0]]=e.fire;
d[n[0]+"With"]=e.fireWith
}),c.promise(d),b&&b.call(d,d),d
},
when:function(b){
var l=0,m=Y.call(arguments),c=m.length,d=1!==c||b&&e.isFunction(b.promise)?c:0,g=1===d?b:e.Deferred(),x=function(b,n,l){
return function(m){
n[b]=this;
l[b]=1<arguments.length?Y.call(arguments):m;
l===f?g.notifyWith(n,l):--d||g.resolveWith(n,l)
}
},f,j,p;
if(1<c){
f=Array(c);
j=Array(c);
for(p=Array(c);
l<c;
l++)m[l]&&e.isFunction(m[l].promise)?m[l].promise().done(x(l,p,m)).fail(g.reject).progress(x(l,j,f)):--d
}return d||g.resolveWith(p,m),g.promise()
}
});
var Pc=e,Ya,H,Ca,ea,Da,Ea,P,fa,Fa,Za,
qa,Kb,D=y.createElement("div");
D.setAttribute("className","t");
D.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";
Ca=D.getElementsByTagName("*");
ea=D.getElementsByTagName("a")[0];
ea.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Ca||!Ca.length)Ya={

};
else{
Da=y.createElement("select");
Ea=Da.appendChild(y.createElement("option"));
P=D.getElementsByTagName("input")[0];
H={
leadingWhitespace:3===D.firstChild.nodeType,tbody:!D.getElementsByTagName("tbody").length,htmlSerialize:!!D.getElementsByTagName("link").length,
style:/top/.test(ea.getAttribute("style")),hrefNormalized:"/a"===ea.getAttribute("href"),opacity:/^0.5/.test(ea.style.opacity),cssFloat:!!ea.style.cssFloat,checkOn:"on"===P.value,optSelected:Ea.selected,getSetAttribute:"t"!==D.className,enctype:!!y.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==y.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===y.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
P.checked=!0;
H.noCloneChecked=P.cloneNode(!0).checked;
Da.disabled=!0;
H.optDisabled=!Ea.disabled;
try{
delete D.test
}catch(Rd){
H.deleteExpando=!1
}!D.addEventListener&&D.attachEvent&&D.fireEvent&&(D.attachEvent("onclick",Kb=function(){
H.noCloneEvent=!1
}),D.cloneNode(!0).fireEvent("onclick"),D.detachEvent("onclick",Kb));
P=y.createElement("input");
P.value="t";
P.setAttribute("type","radio");
H.radioValue="t"===P.value;
P.setAttribute("checked",
"checked");
P.setAttribute("name","t");
D.appendChild(P);
fa=y.createDocumentFragment();
fa.appendChild(D.lastChild);
H.checkClone=fa.cloneNode(!0).cloneNode(!0).lastChild.checked;
H.appendChecked=P.checked;
fa.removeChild(P);
fa.appendChild(D);
if(D.attachEvent)for(Za in{
submit:!0,change:!0,focusin:!0
})Fa="on"+Za,(qa=Fa in D)||(D.setAttribute(Fa,"return;
"),qa="function"==typeof D[Fa]),H[Za+"Bubbles"]=qa;
Ya=(e(function(){
var n,l,m,c,e=y.getElementsByTagName("body")[0];
e&&(n=y.createElement("div"),n.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",e.insertBefore(n,e.firstChild),l=y.createElement("div"),n.appendChild(l),l.innerHTML="<table><tr><td></td><td>t</td></tr></table>",m=l.getElementsByTagName("td"),m[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",qa=0===m[0].offsetHeight,m[0].style.display="",m[1].style.display="none",H.reliableHiddenOffsets=qa&&0===m[0].offsetHeight,l.innerHTML="",l.style.cssText="box-sizing:border-box;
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
H.boxSizing=4===l.offsetWidth,H.doesNotIncludeMarginInBodyOffset=1!==e.offsetTop,b.getComputedStyle&&(H.pixelPosition="1%"!==(b.getComputedStyle(l,null)||{

}).top,H.boxSizingReliable="4px"===(b.getComputedStyle(l,null)||{
width:"4px"
}).width,c=y.createElement("div"),c.style.cssText=l.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",c.style.marginRight=c.style.width="0",l.style.width="1px",l.appendChild(c),H.reliableMarginRight=!parseFloat((b.getComputedStyle(c,null)||{

}).marginRight)),
"undefined"!=typeof l.style.zoom&&(l.innerHTML="",l.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",H.inlineBlockNeedsLayout=3===l.offsetWidth,l.style.display="block",l.style.overflow="visible",l.innerHTML="<div></div>",l.firstChild.style.width="5px",H.shrinkWrapBlocks=3!==l.offsetWidth,n.style.zoom=1),e.removeChild(n))
}),fa.removeChild(D),Ca=ea=Da=Ea=P=fa=D=null,H)
}Pc.support=Ya;
var uc=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,tc=/([A-Z])/g;

e.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(e.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(b){
return b=b.nodeType?e.cache[b[e.expando]]:b[e.expando],!!b&&!f(b)
},data:function(b,l,m,d){
if(e.acceptData(b)){
var g,f,x=e.expando,j="string"==typeof l,p=b.nodeType,q=p?e.cache:b,u=p?b[x]:b[x]&&x;
if(u&&q[u]&&(d||q[u].data)||!(j&&m===c)){
u||(p?b[x]=u=e.deletedIds.pop()||e.guid++:u=x);
q[u]||(q[u]={

},
p||(q[u].toJSON=e.noop));
if("object"==typeof l||"function"==typeof l)d?q[u]=e.extend(q[u],l):q[u].data=e.extend(q[u].data,l);
return g=q[u],d||(g.data||(g.data={

}),g=g.data),m!==c&&(g[e.camelCase(l)]=m),j?(f=g[l],null==f&&(f=g[e.camelCase(l)])):f=g,f
}
}
},removeData:function(b,l,m){
if(e.acceptData(b)){
var c,d,g,x=b.nodeType,j=x?e.cache:b,p=x?b[e.expando]:e.expando;
if(j[p]){
if(l&&(c=m?j[p]:j[p].data)){
e.isArray(l)||(l in c?l=[l]:(l=e.camelCase(l),l in c?l=[l]:l=l.split(" ")));
d=0;
for(g=l.length;
d<g;
d++)delete c[l[d]];

if(!(m?f:e.isEmptyObject)(c))return
}if(m||!(delete j[p].data,!f(j[p])))x?e.cleanData([b],!0):e.support.deleteExpando||j!=j.window?delete j[p]:j[p]=null
}
}
},_data:function(b,l,m){
return e.data(b,l,m,!0)
},acceptData:function(b){
var l=b.nodeName&&e.noData[b.nodeName.toLowerCase()];
return!l||!0!==l&&b.getAttribute("classid")===l
}
});
e.fn.extend({
data:function(b,l){
var m,g,f,j,x,p=this[0],q=0,u=null;
if(b===c){
if(this.length&&(u=e.data(p),1===p.nodeType&&!e._data(p,"parsedAttrs"))){
f=p.attributes;
for(x=f.length;
q<
x;
q++)j=f[q].name,j.indexOf("data-")||(j=e.camelCase(j.substring(5)),d(p,j,u[j]));
e._data(p,"parsedAttrs",!0)
}return u
}return"object"==typeof b?this.each(function(){
e.data(this,b)
}):(m=b.split(".",2),m[1]=m[1]?"."+m[1]:"",g=m[1]+"!",e.access(this,function(l){
if(l===c)return u=this.triggerHandler("getData"+g,[m[0]]),u===c&&p&&(u=e.data(p,b),u=d(p,b,u)),u===c&&m[1]?this.data(m[0]):u;
m[1]=l;
this.each(function(){
var c=e(this);
c.triggerHandler("setData"+g,m);
e.data(this,b,l);
c.triggerHandler("changeData"+
g,m)
})
},null,l,1<arguments.length,null,!1))
},removeData:function(b){
return this.each(function(){
e.removeData(this,b)
})
}
});
e.extend({
queue:function(b,l,m){
var c;
if(b)return l=(l||"fx")+"queue",c=e._data(b,l),m&&(!c||e.isArray(m)?c=e._data(b,l,e.makeArray(m)):c.push(m)),c||[]
},dequeue:function(b,l){
l=l||"fx";
var m=e.queue(b,l),c=m.length,d=m.shift(),g=e._queueHooks(b,l),f=function(){
e.dequeue(b,l)
};
"inprogress"===d&&(d=m.shift(),c--);
d&&("fx"===l&&m.unshift("inprogress"),delete g.stop,d.call(b,f,g));

!c&&g&&g.empty.fire()
},_queueHooks:function(b,l){
var m=l+"queueHooks";
return e._data(b,m)||e._data(b,m,{
empty:e.Callbacks("once memory").add(function(){
e.removeData(b,l+"queue",!0);
e.removeData(b,m,!0)
})
})
}
});
e.fn.extend({
queue:function(b,l){
var m=2;
return"string"!=typeof b&&(l=b,b="fx",m--),arguments.length<m?e.queue(this[0],b):l===c?this:this.each(function(){
var m=e.queue(this,b,l);
e._queueHooks(this,b);
"fx"===b&&"inprogress"!==m[0]&&e.dequeue(this,b)
})
},dequeue:function(b){
return this.each(function(){
e.dequeue(this,
b)
})
},delay:function(b,l){
return b=e.fx?e.fx.speeds[b]||b:b,l=l||"fx",this.queue(l,function(l,c){
var e=setTimeout(l,b);
c.stop=function(){
clearTimeout(e)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,l){
var m,d=1,g=e.Deferred(),f=this,x=this.length,j=function(){
--d||g.resolveWith(f,[f])
};
"string"!=typeof b&&(l=b,b=c);
for(b=b||"fx";
x--;
)(m=e._data(f[x],b+"queueHooks"))&&m.empty&&(d++,m.empty.add(j));
return j(),g.promise(l)
}
});
var Z,Lb,Mb,Nb=/[\t\r\n]/g,Qc=/\r/g,Rc=/^(?:button|input)$/i,
Sc=/^(?:button|input|object|select|textarea)$/i,Tc=/^a(?:rea|)$/i,Ob=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Pb=e.support.getSetAttribute;
e.fn.extend({
attr:function(b,l){
return e.access(this,e.attr,b,l,1<arguments.length)
},removeAttr:function(b){
return this.each(function(){
e.removeAttr(this,b)
})
},prop:function(b,l){
return e.access(this,e.prop,b,l,1<arguments.length)
},removeProp:function(b){
return b=e.propFix[b]||
b,this.each(function(){
try{
this[b]=c,delete this[b]
}catch(l){

}
})
},addClass:function(b){
var l,m,c,d,g,f,j;
if(e.isFunction(b))return this.each(function(l){
e(this).addClass(b.call(this,l,this.className))
});
if(b&&"string"==typeof b){
l=b.split(da);
m=0;
for(c=this.length;
m<c;
m++)if(d=this[m],1===d.nodeType)if(!d.className&&1===l.length)d.className=b;
else{
g=" "+d.className+" ";
f=0;
for(j=l.length;
f<j;
f++)0>g.indexOf(" "+l[f]+" ")&&(g+=l[f]+" ");
d.className=e.trim(g)
}
}return this
},removeClass:function(b){
var l,
m,d,g,f,x,j;
if(e.isFunction(b))return this.each(function(l){
e(this).removeClass(b.call(this,l,this.className))
});
if(b&&"string"==typeof b||b===c){
l=(b||"").split(da);
x=0;
for(j=this.length;
x<j;
x++)if(d=this[x],1===d.nodeType&&d.className){
m=(" "+d.className+" ").replace(Nb," ");
g=0;
for(f=l.length;
g<f;
g++)for(;
0<=m.indexOf(" "+l[g]+" ");
)m=m.replace(" "+l[g]+" "," ");
d.className=b?e.trim(m):""
}
}return this
},toggleClass:function(b,l){
var m=typeof b,c="boolean"==typeof l;
return e.isFunction(b)?this.each(function(m){
e(this).toggleClass(b.call(this,
m,this.className,l),l)
}):this.each(function(){
if("string"===m)for(var d,g=0,f=e(this),j=l,p=b.split(da);
d=p[g++];
)j=c?j:!f.hasClass(d),f[j?"addClass":"removeClass"](d);
else if("undefined"===m||"boolean"===m)this.className&&e._data(this,"__className__",this.className),this.className=this.className||!1===b?"":e._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var l=0,m=this.length;
l<m;
l++)if(1===this[l].nodeType&&0<=(" "+this[l].className+" ").replace(Nb," ").indexOf(b))return!0;

return!1
},val:function(b){
var l,m,d,g=this[0];
if(arguments.length)return d=e.isFunction(b),this.each(function(m){
var g,f=e(this);
if(1===this.nodeType&&(d?g=b.call(this,m,f.val()):g=b,null==g?g="":"number"==typeof g?g+="":e.isArray(g)&&(g=e.map(g,function(b){
return null==b?"":b+""
})),l=e.valHooks[this.type]||e.valHooks[this.nodeName.toLowerCase()],!l||!("set"in l)||l.set(this,g,"value")===c))this.value=g
});
if(g)return l=e.valHooks[g.type]||e.valHooks[g.nodeName.toLowerCase()],l&&"get"in l&&(m=l.get(g,
"value"))!==c?m:(m=g.value,"string"==typeof m?m.replace(Qc,""):null==m?"":m)
}
});
e.extend({
valHooks:{
option:{
get:function(b){
var l=b.attributes.value;
return!l||l.specified?b.value:b.text
}
},select:{
get:function(b){
var l,m,c=b.selectedIndex,d=[],g=b.options,f="select-one"===b.type;
if(0>c)return null;
b=f?c:0;
for(m=f?c+1:g.length;
b<m;
b++)if(l=g[b],l.selected&&(e.support.optDisabled?!l.disabled:null===l.getAttribute("disabled"))&&(!l.parentNode.disabled||!e.nodeName(l.parentNode,"optgroup"))){
l=e(l).val();

if(f)return l;
d.push(l)
}return f&&!d.length&&g.length?e(g[c]).val():d
},set:function(b,l){
var m=e.makeArray(l);
return e(b).find("option").each(function(){
this.selected=0<=e.inArray(e(this).val(),m)
}),m.length||(b.selectedIndex=-1),m
}
}
},attrFn:{

},attr:function(b,l,m,d){
var g,f,x=b.nodeType;
if(b&&!(3===x||8===x||2===x)){
if(d&&e.isFunction(e.fn[l]))return e(b)[l](m);
if("undefined"==typeof b.getAttribute)return e.prop(b,l,m);
(d=1!==x||!e.isXMLDoc(b))&&(l=l.toLowerCase(),f=e.attrHooks[l]||(Ob.test(l)?Lb:
Z));
if(m!==c){
if(null===m){
e.removeAttr(b,l);
return
}return f&&"set"in f&&d&&(g=f.set(b,m,l))!==c?g:(b.setAttribute(l,m+""),m)
}return f&&"get"in f&&d&&null!==(g=f.get(b,l))?g:(g=b.getAttribute(l),null===g?c:g)
}
},removeAttr:function(b,l){
var m,c,d,g,f=0;
if(l&&1===b.nodeType)for(c=l.split(da);
f<c.length;
f++)(d=c[f])&&(m=e.propFix[d]||d,g=Ob.test(d),g||e.attr(b,d,""),b.removeAttribute(Pb?d:m),g&&m in b&&(b[m]=!1))
},attrHooks:{
type:{
set:function(b,l){
if(Rc.test(b.nodeName)&&b.parentNode)e.error("type property can't be changed");

else if(!e.support.radioValue&&"radio"===l&&e.nodeName(b,"input")){
var m=b.value;
return b.setAttribute("type",l),m&&(b.value=m),l
}
}
},value:{
get:function(b,l){
return Z&&e.nodeName(b,"button")?Z.get(b,l):l in b?b.value:null
},set:function(b,l,m){
if(Z&&e.nodeName(b,"button"))return Z.set(b,l,m);
b.value=l
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",usemap:"useMap",
frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,l,m){
var d,g,f,x=b.nodeType;
if(b&&!(3===x||8===x||2===x))return f=1!==x||!e.isXMLDoc(b),f&&(l=e.propFix[l]||l,g=e.propHooks[l]),m!==c?g&&"set"in g&&(d=g.set(b,m,l))!==c?d:b[l]=m:g&&"get"in g&&null!==(d=g.get(b,l))?d:b[l]
},propHooks:{
tabIndex:{
get:function(b){
var l=b.getAttributeNode("tabindex");
return l&&l.specified?parseInt(l.value,10):Sc.test(b.nodeName)||Tc.test(b.nodeName)&&b.href?0:c
}
}
}
});
Lb={
get:function(b,l){
var m,
d=e.prop(b,l);
return!0===d||"boolean"!=typeof d&&(m=b.getAttributeNode(l))&&!1!==m.nodeValue?l.toLowerCase():c
},set:function(b,l,m){
var c;
return!1===l?e.removeAttr(b,m):(c=e.propFix[m]||m,c in b&&(b[c]=!0),b.setAttribute(m,m.toLowerCase())),m
}
};
Pb||(Mb={
name:!0,id:!0,coords:!0
},Z=e.valHooks.button={
get:function(b,l){
var m;
return m=b.getAttributeNode(l),m&&(Mb[l]?""!==m.value:m.specified)?m.value:c
},set:function(b,l,m){
var c=b.getAttributeNode(m);
return c||(c=y.createAttribute(m),b.setAttributeNode(c)),
c.value=l+""
}
},e.each(["width","height"],function(b,l){
e.attrHooks[l]=e.extend(e.attrHooks[l],{
set:function(b,n){
if(""===n)return b.setAttribute(l,"auto"),n
}
})
}),e.attrHooks.contenteditable={
get:Z.get,set:function(b,l,m){
""===l&&(l="false");
Z.set(b,l,m)
}
});
e.support.hrefNormalized||e.each(["href","src","width","height"],function(b,l){
e.attrHooks[l]=e.extend(e.attrHooks[l],{
get:function(b){
b=b.getAttribute(l,2);
return null===b?c:b
}
})
});
e.support.style||(e.attrHooks.style={
get:function(b){
return b.style.cssText.toLowerCase()||
c
},set:function(b,l){
return b.style.cssText=l+""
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
set:function(b,l){
if(e.isArray(l))return b.checked=0<=e.inArray(e(b).val(),l)
}
})
});
var $a=/^(?:textarea|input|select)$/i,Qb=/^([^\.]*|)(?:\.(.+)|)$/,Uc=/(?:^|\s)hover(\.\S+|)\b/,Vc=/^key/,Wc=/^(?:mouse|contextmenu)|click/,Rb=/^(?:focusinfocus|focusoutblur)$/,Sb=function(b){
return e.event.special.hover?b:b.replace(Uc,"mouseenter$1 mouseleave$1")
};
e.event={
add:function(b,l,m,d,g){
var f,x,j,p,q,u,z,t,r;
if(!(3===b.nodeType||8===b.nodeType||!l||!m||!(f=e._data(b)))){
m.handler&&(z=m,m=z.handler,g=z.selector);

m.guid||(m.guid=e.guid++);
(j=f.events)||(f.events=j={

});
(x=f.handle)||(f.handle=x=function(b){
return"undefined"!=typeof e&&(!b||e.event.triggered!==b.type)?e.event.dispatch.apply(x.elem,arguments):c
},x.elem=b);
l=e.trim(Sb(l)).split(" ");
for(f=0;
f<l.length;
f++){
p=Qb.exec(l[f])||[];
q=p[1];
u=(p[2]||"").split(".").sort();
r=e.event.special[q]||{

};
q=(g?r.delegateType:r.bindType)||q;
r=e.event.special[q]||{

};
p=e.extend({
type:q,origType:p[1],data:d,handler:m,guid:m.guid,selector:g,needsContext:g&&e.expr.match.needsContext.test(g),
namespace:u.join(".")
},z);
t=j[q];
if(!t&&(t=j[q]=[],t.delegateCount=0,!r.setup||!1===r.setup.call(b,d,u,x)))b.addEventListener?b.addEventListener(q,x,!1):b.attachEvent&&b.attachEvent("on"+q,x);
r.add&&(r.add.call(b,p),p.handler.guid||(p.handler.guid=m.guid));
g?t.splice(t.delegateCount++,0,p):t.push(p);
e.event.global[q]=!0
}b=null
}
},global:{

},remove:function(b,l,c,d,g){
var f,j,p,q,u,t,z,r,v,s,A=e.hasData(b)&&e._data(b);
if(A&&(z=A.events)){
l=e.trim(Sb(l||"")).split(" ");
for(f=0;
f<l.length;
f++)if(j=Qb.exec(l[f])||
[],p=q=j[1],j=j[2],p){
r=e.event.special[p]||{

};
p=(d?r.delegateType:r.bindType)||p;
v=z[p]||[];
u=v.length;
j=j?RegExp("(^|\\.)"+j.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(t=0;
t<v.length;
t++)s=v[t],(g||q===s.origType)&&(!c||c.guid===s.guid)&&(!j||j.test(s.namespace))&&(!d||d===s.selector||"**"===d&&s.selector)&&(v.splice(t--,1),s.selector&&v.delegateCount--,r.remove&&r.remove.call(b,s));
0===v.length&&u!==v.length&&((!r.teardown||!1===r.teardown.call(b,j,A.handle))&&e.removeEvent(b,
p,A.handle),delete z[p])
}else for(p in z)e.event.remove(b,p+l[f],c,d,!0);
e.isEmptyObject(z)&&(delete A.handle,e.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(n,l,m,d){
if(!m||3!==m.nodeType&&8!==m.nodeType){
var g,f,j,p,q,u,t,z=n.type||n;
p=[];
if(!Rb.test(z+e.event.triggered)&&(0<=z.indexOf("!")&&(z=z.slice(0,-1),g=!0),0<=z.indexOf(".")&&(p=z.split("."),z=p.shift(),p.sort()),m&&!e.event.customEvent[z]||e.event.global[z]))if(n="object"==typeof n?n[e.expando]?
n:new e.Event(z,n):new e.Event(z),n.type=z,n.isTrigger=!0,n.exclusive=g,n.namespace=p.join("."),n.namespace_re=n.namespace?RegExp("(^|\\.)"+p.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,p=0>z.indexOf(":")?"on"+z:"",m){
if(n.result=c,n.target||(n.target=m),l=null!=l?e.makeArray(l):[],l.unshift(n),q=e.event.special[z]||{

},!(q.trigger&&!1===q.trigger.apply(m,l))){
t=[[m,q.bindType||z]];
if(!d&&!q.noBubble&&!e.isWindow(m)){
f=q.delegateType||z;
g=Rb.test(f+z)?m:m.parentNode;
for(j=m;
g;
g=g.parentNode)t.push([g,f]),
j=g;
j===(m.ownerDocument||y)&&t.push([j.defaultView||j.parentWindow||b,f])
}for(f=0;
f<t.length&&!n.isPropagationStopped();
f++)g=t[f][0],n.type=t[f][1],(u=(e._data(g,"events")||{

})[n.type]&&e._data(g,"handle"))&&u.apply(g,l),(u=p&&g[p])&&e.acceptData(g)&&u.apply&&!1===u.apply(g,l)&&n.preventDefault();
return n.type=z,!d&&!n.isDefaultPrevented()&&(!q._default||!1===q._default.apply(m.ownerDocument,l))&&("click"!==z||!e.nodeName(m,"a"))&&e.acceptData(m)&&p&&m[z]&&("focus"!==z&&"blur"!==z||0!==n.target.offsetWidth)&&
!e.isWindow(m)&&(j=m[p],j&&(m[p]=null),e.event.triggered=z,m[z](),e.event.triggered=c,j&&(m[p]=j)),n.result
}
}else for(f in m=e.cache,m)m[f].events&&m[f].events[z]&&e.event.trigger(n,l,m[f].handle.elem,!0)
}
},dispatch:function(n){
n=e.event.fix(n||b.event);
var l,m,d,g,f,j,p=(e._data(this,"events")||{

})[n.type]||[],q=p.delegateCount,u=Y.call(arguments),t=!n.exclusive&&!n.namespace,z=e.event.special[n.type]||{

},r=[];
u[0]=n;
n.delegateTarget=this;
if(!(z.preDispatch&&!1===z.preDispatch.call(this,n))){
if(q&&
(!n.button||"click"!==n.type))for(m=n.target;
m!=this;
m=m.parentNode||this)if(!0!==m.disabled||"click"!==n.type){
g={

};
f=[];
for(l=0;
l<q;
l++)d=p[l],j=d.selector,g[j]===c&&(g[j]=d.needsContext?0<=e(j,this).index(m):e.find(j,this,null,[m]).length),g[j]&&f.push(d);
f.length&&r.push({
elem:m,matches:f
})
}p.length>q&&r.push({
elem:this,matches:p.slice(q)
});
for(l=0;
l<r.length&&!n.isPropagationStopped();
l++){
g=r[l];
n.currentTarget=g.elem;
for(m=0;
m<g.matches.length&&!n.isImmediatePropagationStopped();
m++)if(d=g.matches[m],
t||!n.namespace&&!d.namespace||n.namespace_re&&n.namespace_re.test(d.namespace))n.data=d.data,n.handleObj=d,d=((e.event.special[d.origType]||{

}).handle||d.handler).apply(g.elem,u),d!==c&&(n.result=d,!1===d&&(n.preventDefault(),n.stopPropagation()))
}return z.postDispatch&&z.postDispatch.call(this,n),n.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,l){
return null==b.which&&(b.which=null!=l.charCode?l.charCode:l.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,l){
var m,e,d,g=l.button,f=l.fromElement;
return null==b.pageX&&null!=l.clientX&&(m=b.target.ownerDocument||y,e=m.documentElement,d=m.body,b.pageX=l.clientX+(e&&e.scrollLeft||d&&d.scrollLeft||0)-(e&&e.clientLeft||
d&&d.clientLeft||0),b.pageY=l.clientY+(e&&e.scrollTop||d&&d.scrollTop||0)-(e&&e.clientTop||d&&d.clientTop||0)),!b.relatedTarget&&f&&(b.relatedTarget=f===b.target?l.toElement:f),!b.which&&g!==c&&(b.which=g&1?1:g&2?3:g&4?2:0),b
}
},fix:function(b){
if(b[e.expando])return b;
var l,c,d=b,g=e.event.fixHooks[b.type]||{

},f=g.props?this.props.concat(g.props):this.props;
b=e.Event(d);
for(l=f.length;
l;
)c=f[--l],b[c]=d[c];
return b.target||(b.target=d.srcElement||y),3===b.target.nodeType&&(b.target=b.target.parentNode),
b.metaKey=!!b.metaKey,g.filter?g.filter(b,d):b
},special:{
load:{
noBubble:!0
},focus:{
delegateType:"focusin"
},blur:{
delegateType:"focusout"
},beforeunload:{
setup:function(b,l,c){
e.isWindow(this)&&(this.onbeforeunload=c)
},teardown:function(b,l){
this.onbeforeunload===l&&(this.onbeforeunload=null)
}
}
},simulate:function(b,l,c,d){
b=e.extend(new e.Event,c,{
type:b,isSimulated:!0,originalEvent:{

}
});
d?e.event.trigger(b,null,l):e.event.dispatch.call(l,b);
b.isDefaultPrevented()&&c.preventDefault()
}
};
e.event.handle=
e.event.dispatch;
e.removeEvent=y.removeEventListener?function(b,l,c){
b.removeEventListener&&b.removeEventListener(l,c,!1)
}:function(b,l,c){
l="on"+l;
b.detachEvent&&("undefined"==typeof b[l]&&(b[l]=null),b.detachEvent(l,c))
};
e.Event=function(b,l){
if(this instanceof e.Event)b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?j:g):this.type=b,l&&e.extend(this,l),this.timeStamp=b&&b.timeStamp||e.now(),
this[e.expando]=!0;
else return new e.Event(b,l)
};
e.Event.prototype={
preventDefault:function(){
this.isDefaultPrevented=j;
var b=this.originalEvent;
b&&(b.preventDefault?b.preventDefault():b.returnValue=!1)
},stopPropagation:function(){
this.isPropagationStopped=j;
var b=this.originalEvent;
b&&(b.stopPropagation&&b.stopPropagation(),b.cancelBubble=!0)
},stopImmediatePropagation:function(){
this.isImmediatePropagationStopped=j;
this.stopPropagation()
},isDefaultPrevented:g,isPropagationStopped:g,isImmediatePropagationStopped:g
};

e.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(b,l){
e.event.special[b]={
delegateType:l,bindType:l,handle:function(b){
var n,c=b.relatedTarget,d=b.handleObj;
if(!c||c!==this&&!e.contains(this,c))b.type=d.origType,n=d.handler.apply(this,arguments),b.type=l;
return n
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
var l=b.target;
if(this!==l||b.isSimulated||b.isTrigger||"radio"!==l.type&&"checkbox"!==l.type)return b.handleObj.handler.apply(this,arguments)
},teardown:function(){
return e.event.remove(this,"._change"),!$a.test(this.nodeName)
}
});
e.support.focusinBubbles||e.each({
focus:"focusin",blur:"focusout"
},function(b,l){
var c=0,d=function(b){
e.event.simulate(l,b.target,e.event.fix(b),!0)
};
e.event.special[l]=
{
setup:function(){
0===c++&&y.addEventListener(b,d,!0)
},teardown:function(){
0===--c&&y.removeEventListener(b,d,!0)
}
}
});
e.fn.extend({
on:function(b,l,m,d,f){
var j,x;
if("object"==typeof b){
"string"!=typeof l&&(m=m||l,l=c);
for(x in b)this.on(x,l,m,b[x],f);
return this
}null==m&&null==d?(d=l,m=l=c):null==d&&("string"==typeof l?(d=m,m=c):(d=m,m=l,l=c));
if(!1===d)d=g;
else if(!d)return this;
return 1===f&&(j=d,d=function(b){
return e().off(b),j.apply(this,arguments)
},d.guid=j.guid||(j.guid=e.guid++)),this.each(function(){
e.event.add(this,
b,d,m,l)
})
},one:function(b,l,c,e){
return this.on(b,l,c,e,1)
},off:function(b,l,m){
var d,f;
if(b&&b.preventDefault&&b.handleObj)return d=b.handleObj,e(b.delegateTarget).off(d.namespace?d.origType+"."+d.namespace:d.origType,d.selector,d.handler),this;
if("object"==typeof b){
for(f in b)this.off(f,l,b[f]);
return this
}if(!1===l||"function"==typeof l)m=l,l=c;
return!1===m&&(m=g),this.each(function(){
e.event.remove(this,b,m,l)
})
},bind:function(b,l,c){
return this.on(b,null,l,c)
},unbind:function(b,l){
return this.off(b,
null,l)
},live:function(b,l,c){
return e(this.context).on(b,this.selector,l,c),this
},die:function(b,l){
return e(this.context).off(b,this.selector||"**",l),this
},delegate:function(b,l,c,e){
return this.on(l,b,c,e)
},undelegate:function(b,l,c){
return 1===arguments.length?this.off(b,"**"):this.off(l,b||"**",c)
},trigger:function(b,l){
return this.each(function(){
e.event.trigger(b,l,this)
})
},triggerHandler:function(b,l){
if(this[0])return e.event.trigger(b,l,this[0],!0)
},toggle:function(b){
var l=arguments,c=
b.guid||e.guid++,d=0,g=function(c){
var m=(e._data(this,"lastToggle"+b.guid)||0)%d;
return e._data(this,"lastToggle"+b.guid,m+1),c.preventDefault(),l[m].apply(this,arguments)||!1
};
for(g.guid=c;
d<l.length;
)l[d++].guid=c;
return this.click(g)
},hover:function(b,l){
return this.mouseenter(b).mouseleave(l||b)
}
});
e.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),
function(b,l){
e.fn[l]=function(b,n){
return null==n&&(n=b,b=null),0<arguments.length?this.on(l,null,b,n):this.trigger(l)
};
Vc.test(l)&&(e.event.fixHooks[l]=e.event.keyHooks);
Wc.test(l)&&(e.event.fixHooks[l]=e.event.mouseHooks)
});
var Xc=b,B=function(b,l,c,e){
c=c||[];
l=l||V;
var d,g,f,j,p=l.nodeType;
if(!b||"string"!=typeof b)return c;
if(1!==p&&9!==p)return[];
f=Ga(l);
if(!f&&!e&&(d=Yc.exec(b)))if(j=d[1])if(9===p){
g=l.getElementById(j);
if(!g||!g.parentNode)return c;
if(g.id===j)return c.push(g),c
}else{
if(l.ownerDocument&&
(g=l.ownerDocument.getElementById(j))&&Tb(l,g)&&g.id===j)return c.push(g),c
}else{
if(d[2])return la.apply(c,ma.call(l.getElementsByTagName(b),0)),c;
if((j=d[3])&&Ub&&l.getElementsByClassName)return la.apply(c,ma.call(l.getElementsByClassName(j),0)),c
}return ab(b.replace(Ha,"$1"),l,c,e,f)
},ra=function(b){
return function(l){
return"input"===l.nodeName.toLowerCase()&&l.type===b
}
},Vb=function(b){
return function(l){
var c=l.nodeName.toLowerCase();
return("input"===c||"button"===c)&&l.type===b
}
},ga=function(b){
return W(function(l){
return l=
+l,W(function(c,e){
for(var d,g=b([],c.length,l),f=g.length;
f--;
)c[d=g[f]]&&(c[d]=!(e[d]=c[d]))
})
})
},Ia=function(b,l,c){
if(b===l)return c;
for(b=b.nextSibling;
b;
){
if(b===l)return-1;
b=b.nextSibling
}return 1
},Ka=function(b,l){
var c,e,d,g,f,j,p;
if(f=Wb[K][b])return l?0:f.slice(0);
f=b;
j=[];
for(p=I.preFilter;
f;
){
if(!c||(e=Zc.exec(f)))e&&(f=f.slice(e[0].length)),j.push(d=[]);
c=!1;
if(e=$c.exec(f))d.push(c=new Xb(e.shift())),f=f.slice(c.length),c.type=e[0].replace(Ha," ");
for(g in I.filter)(e=Ja[g].exec(f))&&
(!p[g]||(e=p[g](e,V,!0)))&&(d.push(c=new Xb(e.shift())),f=f.slice(c.length),c.type=g,c.matches=e);
if(!c)break
}return l?f.length:f?B.error(b):Wb(b,j).slice(0)
},cb=function(b,l,c){
var e=l.dir,d=c&&"parentNode"===l.dir,g=ad++;
return l.first?function(l,c,m){
for(;
l=l[e];
)if(d||1===l.nodeType)return b(l,c,m)
}:function(l,c,m){
if(m)for(;
l=l[e];
){
if((d||1===l.nodeType)&&b(l,c,m))return l
}else for(var f,j=sa+" "+g+" ",p=j+bb;
l=l[e];
)if(d||1===l.nodeType){
if((f=l[K])===p)return l.sizset;
if("string"==typeof f&&
0===f.indexOf(j)){
if(l.sizset)return l
}else{
l[K]=p;
if(b(l,c,m))return l.sizset=!0,l;
l.sizset=!1
}
}
}
},db=function(b){
return 1<b.length?function(l,c,e){
for(var d=b.length;
d--;
)if(!b[d](l,c,e))return!1;
return!0
}:b[0]
},La=function(b,l,c,e,d){
for(var g,f=[],j=0,p=b.length,q=null!=l;
j<p;
j++)if(g=b[j])if(!c||c(g,e,d))f.push(g),q&&l.push(j);
return f
},eb=function(b,l,c,e,d,g){
return e&&!e[K]&&(e=eb(e)),d&&!d[K]&&(d=eb(d,g)),W(function(g,f,j,p){
if(!g||!d){
var q,u,L=[],t=[],r=f.length;
if(!(u=g)){
u=l||"*";
var v=
j.nodeType?[j]:j,s=[];
q=0;
for(var A=v.length;
q<A;
q++)B(u,v[q],s,g);
u=s
}v=b&&(g||!l)?La(u,L,b,j,p):u;
s=c?d||(g?b:r||e)?[]:f:v;
c&&c(v,s,j,p);
if(e){
u=La(s,t);
e(u,[],j,p);
for(j=u.length;
j--;
)if(q=u[j])s[t[j]]=!(v[t[j]]=q)
}if(g)for(j=b&&s.length;
j--;
){
if(q=s[j])g[L[j]]=!(f[L[j]]=q)
}else s=La(s===f?s.splice(r,s.length):s),d?d(null,f,s,p):la.apply(f,s)
}
})
},fb=function(b){
var l,c,e,d=b.length,g=I.relative[b[0].type];
c=g||I.relative[" "];
for(var f=g?1:0,j=cb(function(b){
return b===l
},c,!0),p=cb(function(b){
return-1<
Yb.call(l,b)
},c,!0),q=[function(b,n,c){
return!g&&(c||n!==Ma)||((l=n).nodeType?j(b,n,c):p(b,n,c))
}];
f<d;
f++)if(c=I.relative[b[f].type])q=[cb(db(q),c)];
else{
c=I.filter[b[f].type].apply(null,b[f].matches);
if(c[K]){
for(e=++f;
e<d&&!I.relative[b[e].type];
e++);
return eb(1<f&&db(q),1<f&&b.slice(0,f-1).join("").replace(Ha,"$1"),c,f<e&&fb(b.slice(f,e)),e<d&&fb(b=b.slice(e)),e<d&&b.join(""))
}q.push(c)
}return db(q)
},ab=function(b,l,c,e,d){
var g,f,j,p,q=Ka(b);
if(!e&&1===q.length){
f=q[0]=q[0].slice(0);
if(2<f.length&&
"ID"===(j=f[0]).type&&9===l.nodeType&&!d&&I.relative[f[1].type]){
l=I.find.ID(j.matches[0].replace(ha,""),l,d)[0];
if(!l)return c;
b=b.slice(f.shift().length)
}for(g=Ja.POS.test(b)?-1:f.length-1;
0<=g;
g--){
j=f[g];
if(I.relative[p=j.type])break;
if(p=I.find[p])if(e=p(j.matches[0].replace(ha,""),gb.test(f[0].type)&&l.parentNode||l,d)){
f.splice(g,1);
b=e.length&&f.join("");
if(!b)return la.apply(c,ma.call(e,0)),c;
break
}
}
}return hb(b,q)(e,l,d,c,gb.test(b)),c
},Zb=function(){

},bb,ib,I,Na,Ga,Tb,hb,jb,ta,Ma,$b=!0,
K=("sizcache"+Math.random()).replace(".",""),Xb=String,V=Xc.document,U=V.documentElement,sa=0,ad=0,bd=[].pop,la=[].push,ma=[].slice,Yb=[].indexOf||function(b){
for(var l=0,c=this.length;
l<c;
l++)if(this[l]===b)return l;
return-1
},W=function(b,l){
return b[K]=null==l||l,b
},kb=function(){
var b={

},l=[];
return W(function(c,e){
return l.push(c)>I.cacheLength&&delete b[l.shift()],b[c]=e
},b)
},ac=kb(),Wb=kb(),bc=kb(),cc="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",lb=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+cc+")|[^:]|\\\\.)*|.*))\\)|)",Ha=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Zc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,$c=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,cd=RegExp(lb),Yc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,gb=/[\x20\t\r\n\f]*[+~]/,dd=/h\d/i,ed=/input|select|textarea|button/i,ha=/\\(?!\\)/g,
Ja={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+cc),PSEUDO:RegExp("^"+lb),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
"i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)","i")
},aa=function(b){
var l=V.createElement("div");
try{
return b(l)
}catch(c){
return!1
}finally{

}
},fd=aa(function(b){
return b.appendChild(V.createComment("")),!b.getElementsByTagName("*").length
}),gd=aa(function(b){
return b.innerHTML="<a href='#'></a>",b.firstChild&&"undefined"!==typeof b.firstChild.getAttribute&&"#"===b.firstChild.getAttribute("href")
}),
hd=aa(function(b){
b.innerHTML="<select></select>";
b=typeof b.lastChild.getAttribute("multiple");
return"boolean"!==b&&"string"!==b
}),Ub=aa(function(b){
return b.innerHTML="<div class='hidden e'></div><div class='hidden'></div>",!b.getElementsByClassName||!b.getElementsByClassName("e").length?!1:(b.lastChild.className="e",2===b.getElementsByClassName("e").length)
}),id=aa(function(b){
b.id=K+0;
b.innerHTML="<a name='"+K+"'></a><div name='"+K+"'></div>";
U.insertBefore(b,U.firstChild);
var l=V.getElementsByName&&
V.getElementsByName(K).length===2+V.getElementsByName(K+0).length;
return ib=!V.getElementById(K),U.removeChild(b),l
});
try{
ma.call(U.childNodes,0)[0].nodeType
}catch(Sd){
ma=function(b){
for(var l,c=[];
l=this[b];
b++)c.push(l);
return c
}
}B.matches=function(b,c){
return B(b,null,null,c)
};
B.matchesSelector=function(b,c){
return 0<B(c,null,null,[b]).length
};
Na=B.getText=function(b){
var c,e="",d=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)e+=Na(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[d];
d++)e+=Na(c);
return e
};
Ga=B.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Tb=B.contains=U.contains?function(b,c){
var e=9===b.nodeType?b.documentElement:b,d=c&&c.parentNode;
return b===d||!(!d||!(1===d.nodeType&&e.contains&&e.contains(d)))
}:U.compareDocumentPosition?function(b,c){
return c&&!!(b.compareDocumentPosition(c)&16)
}:function(b,c){
for(;
c=c.parentNode;
)if(c===b)return!0;

return!1
};
B.attr=function(b,c){
var e,d=Ga(b);
return d||(c=c.toLowerCase()),(e=I.attrHandle[c])?e(b):d||hd?b.getAttribute(c):(e=b.getAttributeNode(c),e?"boolean"==typeof b[c]?b[c]?c:null:e.specified?e.value:null:null)
};
I=B.selectors={
cacheLength:50,createPseudo:W,match:Ja,attrHandle:gd?{

}:{
href:function(b){
return b.getAttribute("href",2)
},type:function(b){
return b.getAttribute("type")
}
},find:{
ID:ib?function(b,c,e){
if("undefined"!==typeof c.getElementById&&!e)return(b=c.getElementById(b))&&b.parentNode?
[b]:[]
}:function(b,c,e){
if("undefined"!==typeof c.getElementById&&!e)return(c=c.getElementById(b))?c.id===b||"undefined"!==typeof c.getAttributeNode&&c.getAttributeNode("id").value===b?[c]:void 0:[]
},TAG:fd?function(b,c){
if("undefined"!==typeof c.getElementsByTagName)return c.getElementsByTagName(b)
}:function(b,c){
var e=c.getElementsByTagName(b);
if("*"===b){
for(var d,g=[],f=0;
d=e[f];
f++)1===d.nodeType&&g.push(d);
return g
}return e
},NAME:id&&function(b,c){
if("undefined"!==typeof c.getElementsByName)return c.getElementsByName(name)
},
CLASS:Ub&&function(b,c,e){
if("undefined"!==typeof c.getElementsByClassName&&!e)return c.getElementsByClassName(b)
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
return b[1]=b[1].replace(ha,""),b[3]=(b[4]||b[5]||"").replace(ha,""),"~="===b[2]&&(b[3]=" "+b[3]+" "),b.slice(0,4)
},CHILD:function(b){
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||B.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&B.error(b[0]),b
},PSEUDO:function(b){
var c,e;
if(Ja.CHILD.test(b[0]))return null;
if(b[3])b[2]=b[3];
else if(c=b[4])cd.test(c)&&(e=Ka(c,!0))&&(e=c.indexOf(")",c.length-e)-c.length)&&(c=c.slice(0,e),b[0]=b[0].slice(0,e)),b[2]=c;
return b.slice(0,3)
}
},filter:{
ID:ib?function(b){
return b=b.replace(ha,""),function(c){
return c.getAttribute("id")===b
}
}:function(b){
return b=b.replace(ha,""),function(c){
return(c="undefined"!==typeof c.getAttributeNode&&
c.getAttributeNode("id"))&&c.value===b
}
},TAG:function(b){
return"*"===b?function(){
return!0
}:(b=b.replace(ha,"").toLowerCase(),function(c){
return c.nodeName&&c.nodeName.toLowerCase()===b
})
},CLASS:function(b){
var c=ac[K][b];
return c||(c=ac(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
return c.test(b.className||"undefined"!==typeof b.getAttribute&&b.getAttribute("class")||"")
}
},ATTR:function(b,c,e){
return function(d){
d=B.attr(d,b);
return null==d?"!="===c:c?(d+="","="===
c?d===e:"!="===c?d!==e:"^="===c?e&&0===d.indexOf(e):"*="===c?e&&-1<d.indexOf(e):"$="===c?e&&d.substr(d.length-e.length)===e:"~="===c?-1<(" "+d+" ").indexOf(e):"|="===c?d===e||d.substr(0,e.length+1)===e+"-":!1):!0
}
},CHILD:function(b,c,e,d){
return"nth"===b?function(b){
var c,n;
c=b.parentNode;
if(1===e&&0===d)return!0;
if(c){
n=0;
for(c=c.firstChild;
c&&!(1===c.nodeType&&(n++,b===c));
c=c.nextSibling);

}return n-=d,n===e||0===n%e&&0<=n/e
}:function(c){
var l=c;
switch(b){
case "only":case "first":for(;
l=l.previousSibling;
)if(1===
l.nodeType)return!1;
if("first"===b)return!0;
l=c;
case "last":for(;
l=l.nextSibling;
)if(1===l.nodeType)return!1;
return!0
}
}
},PSEUDO:function(b,c){
var e,d=I.pseudos[b]||I.setFilters[b.toLowerCase()]||B.error("unsupported pseudo: "+b);
return d[K]?d(c):1<d.length?(e=[b,b,"",c],I.setFilters.hasOwnProperty(b.toLowerCase())?W(function(b,n){
for(var e,g=d(b,c),m=g.length;
m--;
)e=Yb.call(b,g[m]),b[e]=!(n[e]=g[m])
}):function(b){
return d(b,0,e)
}):d
}
},pseudos:{
not:W(function(b){
var c=[],e=[],d=hb(b.replace(Ha,"$1"));

return d[K]?W(function(b,c,n,l){
l=d(b,null,l,[]);
for(var e=b.length;
e--;
)if(n=l[e])b[e]=!(c[e]=n)
}):function(b,n,g){
return c[0]=b,d(c,null,g,e),!e.pop()
}
}),has:W(function(b){
return function(c){
return 0<B(b,c).length
}
}),contains:W(function(b){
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
return!I.pseudos.empty(b)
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
var c,e;
return"input"===b.nodeName.toLowerCase()&&"text"===(c=b.type)&&(null==(e=b.getAttribute("type"))||e.toLowerCase()===c)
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
},first:ga(function(){
return[0]
}),last:ga(function(b,c){
return[c-1]
}),eq:ga(function(b,
c,e){
return[0>e?e+c:e]
}),even:ga(function(b,c){
for(var e=0;
e<c;
e+=2)b.push(e);
return b
}),odd:ga(function(b,c){
for(var e=1;
e<c;
e+=2)b.push(e);
return b
}),lt:ga(function(b,c,e){
for(c=0>e?e+c:e;
0<=--c;
)b.push(c);
return b
}),gt:ga(function(b,c,e){
for(e=0>e?e+c:e;
++e<c;
)b.push(e);
return b
})
}
};
jb=U.compareDocumentPosition?function(b,c){
return b===c?(ta=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return ta=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var e,d,g=[],f=[];
e=b.parentNode;
d=c.parentNode;
var j=e;
if(e===d)return Ia(b,c);
if(!e)return-1;
if(!d)return 1;
for(;
j;
)g.unshift(j),j=j.parentNode;
for(j=d;
j;
)f.unshift(j),j=j.parentNode;
e=g.length;
d=f.length;
for(j=0;
j<e&&j<d;
j++)if(g[j]!==f[j])return Ia(g[j],f[j]);
return j===e?Ia(b,f[j],-1):Ia(g[j],c,1)
};
[0,0].sort(jb);
$b=!ta;
B.uniqueSort=function(b){
var c,e=1;
ta=$b;
b.sort(jb);
if(ta)for(;
c=b[e];
e++)c===b[e-1]&&b.splice(e--,1);

return b
};
B.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
hb=B.compile=function(b,c){
var e,d=[],g=[],f=bc[K][b];
if(!f){
c||(c=Ka(b));
for(e=c.length;
e--;
)f=fb(c[e]),f[K]?d.push(f):g.push(f);
var j=0<d.length,p=0<g.length,q=function(b,c,e,n,l){
var m,f,u=[],t=0,r="0",L=b&&[],v=null!=l,s=Ma,A=b||p&&I.find.TAG("*",l&&c.parentNode||c),y=sa+=null==s?1:Math.E;
for(v&&(Ma=c!==V&&c,bb=q.el);
null!=(l=A[r]);
r++){
if(p&&l){
for(m=0;
f=g[m];
m++)if(f(l,c,e)){
n.push(l);
break
}v&&(sa=y,bb=
++q.el)
}j&&((l=!f&&l)&&t--,b&&L.push(l))
}t+=r;
if(j&&r!==t){
for(m=0;
f=d[m];
m++)f(L,u,c,e);
if(b){
if(0<t)for(;
r--;
)!L[r]&&!u[r]&&(u[r]=bd.call(n));
u=La(u)
}la.apply(n,u);
v&&!b&&0<u.length&&1<t+d.length&&B.uniqueSort(n)
}return v&&(sa=y,Ma=s),L
};
e=(q.el=0,j?W(q):q);
f=bc(b,e)
}return f
};
if(V.querySelectorAll){
var dc,jd=ab,kd=/'|\\/g,ld=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,X=[":focus"],Oa=[":active",":focus"],Pa=U.matchesSelector||U.mozMatchesSelector||U.webkitMatchesSelector||U.oMatchesSelector||
U.msMatchesSelector;
aa(function(b){
b.innerHTML="<select><option selected=''></option></select>";
b.querySelectorAll("[selected]").length||X.push("\\[[\\x20\\t\\r\\n\\f]*(?:checked|disabled|ismap|multiple|readonly|selected|value)");
b.querySelectorAll(":checked").length||X.push(":checked")
});
aa(function(b){
b.innerHTML="<p test=''></p>";
b.querySelectorAll("[test^='']").length&&X.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:\"\"|'')");
b.innerHTML="<input type='hidden'/>";
b.querySelectorAll(":enabled").length||X.push(":enabled",
":disabled")
});
X=RegExp(X.join("|"));
ab=function(b,c,e,d,g){
if(!d&&!g&&(!X||!X.test(b))){
var f,j,p=!0,q=K;
j=c;
f=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
f=Ka(b);
(p=c.getAttribute("id"))?q=p.replace(kd,"\\$&"):c.setAttribute("id",q);
q="[id='"+q+"'] ";
for(j=f.length;
j--;
)f[j]=q+f[j].join("");
j=gb.test(b)&&c.parentNode||c;
f=f.join(",")
}if(f)try{
return la.apply(e,ma.call(j.querySelectorAll(f),0)),e
}catch(u){

}finally{
p||c.removeAttribute("id")
}
}return jd(b,c,e,d,g)
};
Pa&&
(aa(function(b){
dc=Pa.call(b,"div");
try{
Pa.call(b,"[test!='']:sizzle"),Oa.push("!=",lb)
}catch(c){

}
}),Oa=RegExp(Oa.join("|")),B.matchesSelector=function(b,c){
c=c.replace(ld,"='$1']");
if(!Ga(b)&&!Oa.test(c)&&(!X||!X.test(c)))try{
var e=Pa.call(b,c);
if(e||dc||b.document&&11!==b.document.nodeType)return e
}catch(d){

}return 0<B(c,null,null,[b]).length
})
}I.pseudos.nth=I.pseudos.eq;
I.filters=Zb.prototype=I.pseudos;
I.setFilters=new Zb;
B.attr=e.attr;
e.find=B;
e.expr=B.selectors;
e.expr[":"]=e.expr.pseudos;
e.unique=
B.uniqueSort;
e.text=B.getText;
e.isXMLDoc=B.isXML;
e.contains=B.contains;
var md=/Until$/,nd=/^(?:parents|prev(?:Until|All))/,wc=/^.[^:#\[\.,]*$/,ec=e.expr.match.needsContext,od={
children:!0,contents:!0,next:!0,prev:!0
};
e.fn.extend({
find:function(b){
var c,d,g,f,j,p,q=this;
if("string"!=typeof b)return e(b).filter(function(){
c=0;
for(d=q.length;
c<d;
c++)if(e.contains(q[c],this))return!0
});
p=this.pushStack("","find",b);
c=0;
for(d=this.length;
c<d;
c++)if(g=p.length,e.find(b,this[c],p),0<c)for(f=g;
f<p.length;
f++)for(j=
0;
j<g;
j++)if(p[j]===p[f]){
p.splice(f--,1);
break
}return p
},has:function(b){
var c,d=e(b,this),g=d.length;
return this.filter(function(){
for(c=0;
c<g;
c++)if(e.contains(this,d[c]))return!0
})
},not:function(b){
return this.pushStack(p(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(p(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?ec.test(b)?0<=e(b,this.context).index(this[0]):0<e.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,g=0,f=this.length,
j=[],p=ec.test(b)||"string"!=typeof b?e(b,c||this.context):0;
g<f;
g++)for(d=this[g];
d&&d.ownerDocument&&d!==c&&11!==d.nodeType;
){
if(p?-1<p.index(d):e.find.matchesSelector(d,b)){
j.push(d);
break
}d=d.parentNode
}return j=1<j.length?e.unique(j):j,this.pushStack(j,"closest",b)
},index:function(b){
return b?"string"==typeof b?e.inArray(this[0],e(b)):e.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var d="string"==typeof b?e(b,c):e.makeArray(b&&b.nodeType?
[b]:b),g=e.merge(this.get(),d);
return this.pushStack(q(d[0])||q(g[0])?g:e.unique(g))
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
e.fn[b]=function(d,g){
var f=e.map(this,c,d);
return md.test(b)||
(g=d),g&&"string"==typeof g&&(f=e.filter(g,f)),f=1<this.length&&!od[b]?e.unique(f):f,1<this.length&&nd.test(b)&&(f=f.reverse()),this.pushStack(f,b,Y.call(arguments).join(","))
}
});
e.extend({
filter:function(b,c,d){
return d&&(b=":not("+b+")"),1===c.length?e.find.matchesSelector(c[0],b)?[c[0]]:[]:e.find.matches(b,c)
},dir:function(b,d,g){
var f=[];
for(b=b[d];
b&&9!==b.nodeType&&(g===c||1!==b.nodeType||!e(b).is(g));
)1===b.nodeType&&f.push(b),b=b[d];
return f
},sibling:function(b,c){
for(var e=[];
b;
b=b.nextSibling)1===
b.nodeType&&b!==c&&e.push(b);
return e
}
});
var sb="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",pd=/ jQuery\d+="(?:null|\d+)"/g,mb=/^\s+/,fc=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,gc=/<([\w:]+)/,qd=/<tbody/i,rd=/<|&#?\w+;
/,sd=/<(?:script|style|link)/i,td=/<(?:script|object|embed|option|style)/i,nb=RegExp("<(?:"+sb+")[\\s/>]","i"),tb=/^(?:checkbox|radio)$/,
hc=/checked\s*(?:[^=]|=\s*.checked.)/i,ud=/\/(java|ecma)script/i,vd=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,T={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},ic=t(y),ob=ic.appendChild(y.createElement("div"));
T.optgroup=
T.option;
T.tbody=T.tfoot=T.colgroup=T.caption=T.thead;
T.th=T.td;
e.support.htmlSerialize||(T._default=[1,"X<div>","</div>"]);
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
if(!q(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this)
});
if(arguments.length){
var b=e.clean(arguments);
return this.pushStack(e.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!q(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this.nextSibling)
});
if(arguments.length){
var b=e.clean(arguments);
return this.pushStack(e.merge(this,b),"after",this.selector)
}
},remove:function(b,c){
for(var d,g=0;
null!=(d=this[g]);
g++)if(!b||e.filter(b,[d]).length)!c&&1===d.nodeType&&(e.cleanData(d.getElementsByTagName("*")),e.cleanData([d])),d.parentNode&&d.parentNode.removeChild(d);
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

},g=0,n=this.length;
if(b===c)return 1===d.nodeType?d.innerHTML.replace(pd,""):c;
if("string"==typeof b&&!sd.test(b)&&(e.support.htmlSerialize||!nb.test(b))&&(e.support.leadingWhitespace||!mb.test(b))&&
!T[(gc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(fc,"<$1></$2>");
try{
for(;
g<n;
g++)d=this[g]||{

},1===d.nodeType&&(e.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(f){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return q(this[0])?this.length?this.pushStack(e(e.isFunction(b)?b():b),"replaceWith",b):this:e.isFunction(b)?this.each(function(c){
var d=e(this),g=d.html();
d.replaceWith(b.call(this,c,g))
}):("string"!=typeof b&&(b=e(b).detach()),this.each(function(){
var c=
this.nextSibling,d=this.parentNode;
e(this).remove();
c?e(c).before(b):e(d).append(b)
}))
},detach:function(b){
return this.remove(b,!0)
},domManip:function(b,d,g){
b=[].concat.apply([],b);
var f,j,p,q=0,u=b[0],t=[],r=this.length;
if(!e.support.checkClone&&1<r&&"string"==typeof u&&hc.test(u))return this.each(function(){
e(this).domManip(b,d,g)
});
if(e.isFunction(u))return this.each(function(f){
var j=e(this);
b[0]=u.call(this,f,d?j.html():c);
j.domManip(b,d,g)
});
if(this[0]){
f=e.buildFragment(b,this,t);
p=f.fragment;

j=p.firstChild;
1===p.childNodes.length&&(p=j);
if(j){
d=d&&e.nodeName(j,"tr");
for(f=f.cacheable||r-1;
q<r;
q++)g.call(d&&e.nodeName(this[q],"table")?this[q].getElementsByTagName("tbody")[0]||this[q].appendChild(this[q].ownerDocument.createElement("tbody")):this[q],q===f?p:e.clone(p,!0,!0))
}p=j=null;
t.length&&e.each(t,function(b,c){
c.src?e.ajax?e.ajax({
url:c.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):e.error("no ajax"):e.globalEval((c.text||c.textContent||c.innerHTML||"").replace(vd,
""));
c.parentNode&&c.parentNode.removeChild(c)
})
}return this
}
});
e.buildFragment=function(b,d,g){
var f,j,p,q=b[0];
return d=d||y,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof q&&512>q.length&&d===y&&"<"===q.charAt(0)&&!td.test(q)&&(e.support.checkClone||!hc.test(q))&&(e.support.html5Clone||!nb.test(q))&&(j=!0,f=e.fragments[q],p=f!==c),f||(f=d.createDocumentFragment(),e.clean(b,d,f,g),j&&(e.fragments[q]=p&&f)),{
fragment:f,cacheable:j
}
};
e.fragments={

};
e.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
e.fn[b]=function(d){
var g,f=0,j=[];
d=e(d);
var p=d.length;
g=1===this.length&&this[0].parentNode;
if((null==g||g&&11===g.nodeType&&1===g.childNodes.length)&&1===p)return d[c](this[0]),this;
for(;
f<p;
f++)g=(0<f?this.clone(!0):this).get(),e(d[f])[c](g),j=j.concat(g);
return this.pushStack(j,b,d.selector)
}
});
e.extend({
clone:function(b,c,d){
var g,f,j,p;
e.support.html5Clone||e.isXMLDoc(b)||!nb.test("<"+b.nodeName+
">")?p=b.cloneNode(!0):(ob.innerHTML=b.outerHTML,ob.removeChild(p=ob.firstChild));
if((!e.support.noCloneEvent||!e.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!e.isXMLDoc(b)){
u(b,p);
g=s(b);
f=s(p);
for(j=0;
g[j];
++j)f[j]&&u(g[j],f[j])
}if(c&&(v(b,p),d)){
g=s(b);
f=s(p);
for(j=0;
g[j];
++j)v(g[j],f[j])
}return p
},clean:function(b,c,d,g){
var f,j,p,q,u,r,v,z=c===y&&ic,s=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=y;
for(f=0;
null!=(p=b[f]);
f++)if("number"==typeof p&&(p+=""),p){
if("string"==
typeof p)if(rd.test(p)){
z=z||t(c);
r=c.createElement("div");
z.appendChild(r);
p=p.replace(fc,"<$1></$2>");
j=(gc.exec(p)||["",""])[1].toLowerCase();
q=T[j]||T._default;
u=q[0];
for(r.innerHTML=q[1]+p+q[2];
u--;
)r=r.lastChild;
if(!e.support.tbody){
u=qd.test(p);
q="table"===j&&!u?r.firstChild&&r.firstChild.childNodes:"<table>"===q[1]&&!u?r.childNodes:[];
for(j=q.length-1;
0<=j;
--j)e.nodeName(q[j],"tbody")&&!q[j].childNodes.length&&q[j].parentNode.removeChild(q[j])
}!e.support.leadingWhitespace&&mb.test(p)&&r.insertBefore(c.createTextNode(mb.exec(p)[0]),
r.firstChild);
p=r.childNodes;
r.parentNode.removeChild(r)
}else p=c.createTextNode(p);
p.nodeType?s.push(p):e.merge(s,p)
}r&&(p=r=z=null);
if(!e.support.appendChecked)for(f=0;
null!=(p=s[f]);
f++)e.nodeName(p,"input")?A(p):"undefined"!=typeof p.getElementsByTagName&&e.grep(p.getElementsByTagName("input"),A);
if(d){
b=function(b){
if(!b.type||ud.test(b.type))return g?g.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(f=0;
null!=(p=s[f]);
f++)if(!e.nodeName(p,"script")||!b(p))d.appendChild(p),
"undefined"!=typeof p.getElementsByTagName&&(v=e.grep(e.merge([],p.getElementsByTagName("script")),b),s.splice.apply(s,[f+1,0].concat(v)),f+=v.length)
}return s
},cleanData:function(b,c){
for(var d,g,f,j,p=0,q=e.expando,u=e.cache,t=e.support.deleteExpando,r=e.event.special;
null!=(f=b[p]);
p++)if(c||e.acceptData(f))if(d=(g=f[q])&&u[g]){
if(d.events)for(j in d.events)r[j]?e.event.remove(f,j):e.removeEvent(f,j,d.handle);
u[g]&&(delete u[g],t?delete f[q]:f.removeAttribute?f.removeAttribute(q):f[q]=null,e.deletedIds.push(g))
}
}
});

var Qa,ba;
e.uaMatch=function(b){
b=b.toLowerCase();
b=/(chrome)[ \/]([\w.]+)/.exec(b)||/(webkit)[ \/]([\w.]+)/.exec(b)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(b)||/(msie) ([\w.]+)/.exec(b)||0>b.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(b)||[];
return{
browser:b[1]||"",version:b[2]||"0"
}
};
Qa=e.uaMatch(Bc.userAgent);
ba={

};
Qa.browser&&(ba[Qa.browser]=!0,ba.version=Qa.version);
ba.chrome?ba.webkit=!0:ba.webkit&&(ba.safari=!0);
e.browser=ba;
e.sub=function(){
function b(c,e){
return new b.fn.init(c,
e)
}e.extend(!0,b,this);
b.superclass=this;
b.fn=b.prototype=this();
b.fn.constructor=b;
b.sub=this.sub;
b.fn.init=function(d,g){
return g&&g instanceof e&&!(g instanceof b)&&(g=b(g)),e.fn.init.call(this,d,g,c)
};
b.fn.init.prototype=b.fn;
var c=b(y);
return b
};
var O,ja,ka,pb=/alpha\([^)]*\)/i,wd=/opacity=([^)]*)/,xd=/^(top|right|bottom|left)$/,yd=/^(none|table(?!-c[ea]).+)/,jc=/^margin/,xc=RegExp("^("+Aa+")(.*)$","i"),ua=RegExp("^("+Aa+")(?!px)[a-z%]+$","i"),zd=RegExp("^([-+])=("+Aa+")","i"),Ta={

},Ad={
position:"absolute",
visibility:"hidden",display:"block"
},kc={
letterSpacing:0,fontWeight:400
},ca=["Top","Right","Bottom","Left"],ub=["Webkit","O","Moz","ms"],Bd=e.fn.toggle;
e.fn.extend({
css:function(b,d){
return e.access(this,function(b,d,g){
return g!==c?e.style(b,d,g):e.css(b,d)
},b,d,1<arguments.length)
},show:function(){
return F(this,!0)
},hide:function(){
return F(this)
},toggle:function(b,c){
var d="boolean"==typeof b;
return e.isFunction(b)&&e.isFunction(c)?Bd.apply(this,arguments):this.each(function(){
(d?b:J(this))?e(this).show():
e(this).hide()
})
}
});
e.extend({
cssHooks:{
opacity:{
get:function(b,c){
if(c){
var d=O(b,"opacity");
return""===d?"1":d
}
}
}
},cssNumber:{
fillOpacity:!0,fontWeight:!0,lineHeight:!0,opacity:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0
},cssProps:{
"float":e.support.cssFloat?"cssFloat":"styleFloat"
},style:function(b,d,g,f){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var j,p,q,u=e.camelCase(d),t=b.style;
d=e.cssProps[u]||(e.cssProps[u]=M(t,u));
q=e.cssHooks[d]||e.cssHooks[u];
if(g===c)return q&&"get"in q&&(j=q.get(b,
!1,f))!==c?j:t[d];
p=typeof g;
"string"===p&&(j=zd.exec(g))&&(g=(j[1]+1)*j[2]+parseFloat(e.css(b,d)),p="number");
if(!(null==g||"number"===p&&isNaN(g)))if("number"===p&&!e.cssNumber[u]&&(g+="px"),!q||!("set"in q)||(g=q.set(b,g,f))!==c)try{
t[d]=g
}catch(r){

}
}
},css:function(b,d,g,f){
var j,p,q,u=e.camelCase(d);
return d=e.cssProps[u]||(e.cssProps[u]=M(b.style,u)),q=e.cssHooks[d]||e.cssHooks[u],q&&"get"in q&&(j=q.get(b,!0,f)),j===c&&(j=O(b,d)),"normal"===j&&d in kc&&(j=kc[d]),g||f!==c?(p=parseFloat(j),g||
e.isNumeric(p)?p||0:j):j
},swap:function(b,c,d){
var e,g={

};
for(e in c)g[e]=b.style[e],b.style[e]=c[e];
d=d.call(b);
for(e in c)b.style[e]=g[e];
return d
}
});
b.getComputedStyle?O=function(c,d){
var g,f,j,p,q=b.getComputedStyle(c,null),u=c.style;
return q&&(g=q[d],""===g&&!e.contains(c.ownerDocument,c)&&(g=e.style(c,d)),ua.test(g)&&jc.test(d)&&(f=u.width,j=u.minWidth,p=u.maxWidth,u.minWidth=u.maxWidth=u.width=g,g=q.width,u.width=f,u.minWidth=j,u.maxWidth=p)),g
}:y.documentElement.currentStyle&&(O=function(b,
c){
var d,e,g=b.currentStyle&&b.currentStyle[c],f=b.style;
return null==g&&f&&f[c]&&(g=f[c]),ua.test(g)&&!xd.test(c)&&(d=f.left,e=b.runtimeStyle&&b.runtimeStyle.left,e&&(b.runtimeStyle.left=b.currentStyle.left),f.left="fontSize"===c?"1em":g,g=f.pixelLeft+"px",f.left=d,e&&(b.runtimeStyle.left=e)),""===g?"auto":g
});
e.each(["height","width"],function(b,c){
e.cssHooks[c]={
get:function(b,d,g){
if(d)return 0===b.offsetWidth&&yd.test(O(b,"display"))?e.swap(b,Ad,function(){
return xb(b,c,g)
}):xb(b,c,g)
},set:function(b,
d,g){
return C(b,d,g?wb(b,c,g,e.support.boxSizing&&"border-box"===e.css(b,"boxSizing")):0)
}
}
});
e.support.opacity||(e.cssHooks.opacity={
get:function(b,c){
return wd.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var d=b.style,g=b.currentStyle,f=e.isNumeric(c)?"alpha(opacity="+100*c+")":"",j=g&&g.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===e.trim(j.replace(pb,""))&&d.removeAttribute&&(d.removeAttribute("filter"),g&&!g.filter)))d.filter=
pb.test(j)?j.replace(pb,f):j+" "+f
}
});
e(function(){
e.support.reliableMarginRight||(e.cssHooks.marginRight={
get:function(b,c){
return e.swap(b,{
display:"inline-block"
},function(){
if(c)return O(b,"marginRight")
})
}
});
!e.support.pixelPosition&&e.fn.position&&e.each(["top","left"],function(b,c){
e.cssHooks[c]={
get:function(b,d){
if(d){
var g=O(b,c);
return ua.test(g)?e(b).position()[c]+"px":g
}
}
}
})
});
e.expr&&e.expr.filters&&(e.expr.filters.hidden=function(b){
return 0===b.offsetWidth&&0===b.offsetHeight||!e.support.reliableHiddenOffsets&&
"none"===(b.style&&b.style.display||O(b,"display"))
},e.expr.filters.visible=function(b){
return!e.expr.filters.hidden(b)
});
e.each({
margin:"",padding:"",border:"Width"
},function(b,c){
e.cssHooks[b+c]={
expand:function(d){
var e="string"==typeof d?d.split(" "):[d],g={

};
for(d=0;
4>d;
d++)g[b+ca[d]+c]=e[d]||e[d-2]||e[0];
return g
}
};
jc.test(b)||(e.cssHooks[b+c].set=C)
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
var g,f=[],j=function(b,c){
c=e.isFunction(c)?c():null==c?"":c;
f[f.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=e.ajaxSettings&&e.ajaxSettings.traditional);
if(e.isArray(b)||b.jquery&&!e.isPlainObject(b))e.each(b,function(){
j(this.name,this.value)
});
else for(g in b)Ua(g,b[g],d,j);
return f.join("&").replace(Cd,"+")
};
var na,ia,Fd=/#.*$/,Gd=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Hd=/^(?:GET|HEAD)$/,Id=/^\/\//,mc=/\?/,Jd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Kd=/([?&])_=[^&]*/,nc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,oc=e.fn.load,Va={

},pc={

},qc=["*/"]+["*"];
try{
ia=Ac.href
}catch(Td){
ia=y.createElement("a"),ia.href="",ia=ia.href
}na=nc.exec(ia.toLowerCase())||[];
e.fn.load=function(b,d,g){
if("string"!=typeof b&&oc)return oc.apply(this,arguments);
if(!this.length)return this;
var f,j,p,q=this,u=b.indexOf(" ");
return 0<=u&&(f=b.slice(u,b.length),b=b.slice(0,u)),e.isFunction(d)?(g=d,d=c):d&&"object"==typeof d&&(j="POST"),e.ajax({
url:b,type:j,dataType:"html",
data:d,complete:function(b,c){
g&&q.each(g,p||[b.responseText,c,b])
}
}).done(function(b){
p=arguments;
q.html(f?e("<div>").append(b.replace(Jd,"")).find(f):b)
}),this
};
e.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
e.fn[c]=function(b){
return this.on(c,b)
}
});
e.each(["get","post"],function(b,d){
e[d]=function(b,g,f,n){
return e.isFunction(g)&&(n=n||f,f=g,g=c),e.ajax({
type:d,url:b,data:g,success:f,dataType:n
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
url:ia,isLocal:/^(?:about|app|app\-storage|.+\-extension|file|res|widget):$/.test(na[1]),global:!0,type:"GET",contentType:"application/x-www-form-urlencoded;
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
function g(b,d,l,n){
var m,p,t,v,L,R=d;
if(2!==D){
D=2;
u&&clearTimeout(u);
q=c;
j=n||"";
E.readyState=0<b?4:0;
if(l){
v=s;
n=E;
var S,B,F,I,K=v.contents,H=v.dataTypes,O=v.responseFields;
for(B in O)B in l&&(n[O[B]]=l[B]);
for(;
"*"===H[0];
)H.shift(),
S===c&&(S=v.mimeType||n.getResponseHeader("content-type"));
if(S)for(B in K)if(K[B]&&K[B].test(S)){
H.unshift(B);
break
}if(H[0]in l)F=H[0];
else{
for(B in l){
if(!H[0]||v.converters[B+" "+H[0]]){
F=B;
break
}I||(I=B)
}F=F||I
}v=l=F?(F!==H[0]&&H.unshift(F),l[F]):void 0
}if(200<=b&&300>b||304===b)if(s.ifModified&&(L=E.getResponseHeader("Last-Modified"),L&&(e.lastModified[f]=L),L=E.getResponseHeader("Etag"),L&&(e.etag[f]=L)),304===b)R="notmodified",m=!0;
else{
var Q;
a:{
m=s;
p=v;
var N,R=m.dataTypes.slice();
l=R[0];
S=
{

};
B=0;
m.dataFilter&&(p=m.dataFilter(p,m.dataType));
if(R[1])for(Q in m.converters)S[Q.toLowerCase()]=m.converters[Q];
for(;
t=R[++B];
)if("*"!==t){
if("*"!==l&&l!==t){
Q=S[l+" "+t]||S["* "+t];
if(!Q)for(N in S)if(L=N.split(" "),L[1]===t&&(Q=S[l+" "+L[0]]||S["* "+L[0]])){
!0===Q?Q=S[N]:!0!==S[N]&&(t=L[0],R.splice(B--,0,t));
break
}if(!0!==Q)if(Q&&m["throws"])p=Q(p);
else try{
p=Q(p)
}catch(P){
Q={
state:"parsererror",error:Q?P:"No conversion from "+l+" to "+t
};
break a
}
}l=t
}Q={
state:"success",data:p
}
}m=Q;
R=m.state;

p=m.data;
t=m.error;
m=!t
}else if(t=R,!R||b)R="error",0>b&&(b=0);
E.status=b;
E.statusText=(d||R)+"";
m?C.resolveWith(A,[p,R,E]):C.rejectWith(A,[E,R,t]);
E.statusCode(M);
M=c;
r&&y.trigger("ajax"+(m?"Success":"Error"),[E,s,m?p:t]);
J.fireWith(A,[E,R]);
r&&(y.trigger("ajaxComplete",[E,s]),--e.active||e.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var f,j,p,q,u,t,r,v,s=e.ajaxSetup({

},d),A=s.context||s,y=A!==s&&(A.nodeType||A instanceof e)?e(A):e.event,C=e.Deferred(),J=e.Callbacks("once memory"),
M=s.statusCode||{

},B={

},F={

},D=0,I="canceled",E={
readyState:0,setRequestHeader:function(b,c){
if(!D){
var d=b.toLowerCase();
b=F[d]=F[d]||b;
B[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===D?j:null
},getResponseHeader:function(b){
var d;
if(2===D){
if(!p)for(p={

};
d=Gd.exec(j);
)p[d[1].toLowerCase()]=d[2];
d=p[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return D||(s.mimeType=b),this
},abort:function(b){
return b=b||I,q&&q.abort(b),g(0,b),this
}
};
C.promise(E);
E.success=E.done;

E.error=E.fail;
E.complete=J.add;
E.statusCode=function(b){
if(b){
var c;
if(2>D)for(c in b)M[c]=[M[c],b[c]];
else c=b[E.status],E.always(c)
}return this
};
s.url=((b||s.url)+"").replace(Fd,"").replace(Id,na[1]+"//");
s.dataTypes=e.trim(s.dataType||"*").toLowerCase().split(da);
null==s.crossDomain&&(t=nc.exec(s.url.toLowerCase())||!1,s.crossDomain=t&&t.join(":")+(t[3]?"":"http:"===t[1]?80:443)!==na.join(":")+(na[3]?"":"http:"===na[1]?80:443));
s.data&&s.processData&&"string"!=typeof s.data&&(s.data=e.param(s.data,
s.traditional));
va(Va,s,d,E);
if(2===D)return E;
r=s.global;
s.type=s.type.toUpperCase();
s.hasContent=!Hd.test(s.type);
r&&0===e.active++&&e.event.trigger("ajaxStart");
if(!s.hasContent&&(s.data&&(s.url+=(mc.test(s.url)?"&":"?")+s.data,delete s.data),f=s.url,!1===s.cache)){
t=e.now();
var K=s.url.replace(Kd,"$1_="+t);
s.url=K+(K===s.url?(mc.test(s.url)?"&":"?")+"_="+t:"")
}(s.data&&s.hasContent&&!1!==s.contentType||d.contentType)&&E.setRequestHeader("Content-Type",s.contentType);
s.ifModified&&(f=f||s.url,
e.lastModified[f]&&E.setRequestHeader("If-Modified-Since",e.lastModified[f]),e.etag[f]&&E.setRequestHeader("If-None-Match",e.etag[f]));
E.setRequestHeader("Accept",s.dataTypes[0]&&s.accepts[s.dataTypes[0]]?s.accepts[s.dataTypes[0]]+("*"!==s.dataTypes[0]?", "+qc+";
 q=0.01":""):s.accepts["*"]);
for(v in s.headers)E.setRequestHeader(v,s.headers[v]);
if(!s.beforeSend||!1!==s.beforeSend.call(A,E,s)&&2!==D){
I="abort";
for(v in{
success:1,error:1,complete:1
})E[v](s[v]);
if(q=va(pc,s,d,E)){
E.readyState=1;
r&&y.trigger("ajaxSend",
[E,s]);
s.async&&0<s.timeout&&(u=setTimeout(function(){
E.abort("timeout")
},s.timeout));
try{
D=1,q.send(B,g)
}catch(H){
if(2>D)g(-1,H);
else throw H;

}
}else g(-1,"No Transport");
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
e.ajaxPrefilter("json jsonp",function(d,g,f){
var j,p,q,u=d.data,t=d.url,s=!1!==d.jsonp,r=s&&Ra.test(t),
v=s&&!r&&"string"==typeof u&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Ra.test(u);
if("jsonp"===d.dataTypes[0]||r||v)return j=d.jsonpCallback=e.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,p=b[j],r?d.url=t.replace(Ra,"$1"+j):v?d.data=u.replace(Ra,"$1"+j):s&&(d.url+=(Ld.test(t)?"&":"?")+d.jsonp+"="+j),d.converters["script json"]=function(){
return q||e.error(j+" was not called"),q[0]
},d.dataTypes[0]="json",b[j]=function(){
q=arguments
},f.always(function(){
b[j]=
p;
d[j]&&(d.jsonpCallback=g.jsonpCallback,rc.push(j));
q&&e.isFunction(p)&&p(q[0]);
q=p=c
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
var d,e=
y.head||y.getElementsByTagName("head")[0]||y.documentElement;
return{
send:function(g,f){
d=y.createElement("script");
d.async="async";
b.scriptCharset&&(d.charset=b.scriptCharset);
d.src=b.url;
d.onload=d.onreadystatechange=function(b,g){
if(g||!d.readyState||/loaded|complete/.test(d.readyState))d.onload=d.onreadystatechange=null,e&&d.parentNode&&e.removeChild(d),d=c,g||f(200,"success")
};
e.insertBefore(d,e.firstChild)
},abort:function(){
d&&d.onload(0,1)
}
}
}
});
var oa,qb=b.ActiveXObject?function(){
for(var b in oa)oa[b](0,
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
var g;
return{
send:function(f,j){
var p,q,u=d.xhr();
d.username?u.open(d.type,d.url,d.async,d.username,d.password):u.open(d.type,d.url,d.async);
if(d.xhrFields)for(q in d.xhrFields)u[q]=
d.xhrFields[q];
d.mimeType&&u.overrideMimeType&&u.overrideMimeType(d.mimeType);
!d.crossDomain&&!f["X-Requested-With"]&&(f["X-Requested-With"]="XMLHttpRequest");
try{
for(q in f)u.setRequestHeader(q,f[q])
}catch(t){

}u.send(d.hasContent&&d.data||null);
g=function(b,f){
var m,q,t,s,r;
try{
if(g&&(f||4===u.readyState))if(g=c,p&&(u.onreadystatechange=e.noop,qb&&delete oa[p]),f)4!==u.readyState&&u.abort();
else{
m=u.status;
t=u.getAllResponseHeaders();
s={

};
(r=u.responseXML)&&r.documentElement&&(s.xml=r);
try{
s.text=
u.responseText
}catch(v){

}try{
q=u.statusText
}catch(A){
q=""
}!m&&d.isLocal&&!d.crossDomain?m=s.text?200:404:1223===m&&(m=204)
}
}catch(L){
f||j(-1,L)
}s&&j(m,q,s,t)
};
d.async?4===u.readyState?setTimeout(g,0):(p=++Nd,qb&&(oa||(oa={

},e(b).unload(qb)),oa[p]=g),u.onreadystatechange=g):g()
},abort:function(){
g&&g(0,1)
}
}
}
});
var wa,Sa,Od=/^(?:toggle|show|hide)$/,Pd=RegExp("^(?:([-+])=|)("+Aa+")([a-z%]*)$","i"),Qd=/queueHooks$/,xa=[function(b,c,d){
var g,f,j,p,q,u,t=this,s=b.style,r={

},v=[],A=b.nodeType&&J(b);
d.queue||
(q=e._queueHooks(b,"fx"),null==q.unqueued&&(q.unqueued=0,u=q.empty.fire,q.empty.fire=function(){
q.unqueued||u()
}),q.unqueued++,t.always(function(){
t.always(function(){
q.unqueued--;
e.queue(b,"fx").length||q.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[s.overflow,s.overflowX,s.overflowY],"inline"===e.css(b,"display")&&"none"===e.css(b,"float")&&(!e.support.inlineBlockNeedsLayout||"inline"===vb(b.nodeName)?s.display="inline-block":s.zoom=1));
d.overflow&&(s.overflow="hidden",
e.support.shrinkWrapBlocks||t.done(function(){
s.overflow=d.overflow[0];
s.overflowX=d.overflow[1];
s.overflowY=d.overflow[2]
}));
for(g in c)f=c[g],Od.exec(f)&&(delete c[g],f!==(A?"hide":"show")&&v.push(g));
if(f=v.length){
j=e._data(b,"fxshow")||e._data(b,"fxshow",{

});
A?e(b).show():t.done(function(){
e(b).hide()
});
t.done(function(){
var c;
e.removeData(b,"fxshow",!0);
for(c in r)e.style(b,c,r[c])
});
for(g=0;
g<f;
g++)c=v[g],p=t.createTween(c,A?j[c]:0),r[c]=j[c]||e.style(b,c),c in j||(j[c]=p.start,A&&(p.end=p.start,
p.start="width"===c||"height"===c?1:0))
}
}],pa={
"*":[function(b,c){
var d,g,f=this.createTween(b,c),j=Pd.exec(c),p=f.cur(),q=+p||0,u=1,t=20;
if(j){
d=+j[2];
g=j[3]||(e.cssNumber[b]?"":"px");
if("px"!==g&&q){
q=e.css(f.elem,b,!0)||d||1;
do u=u||".5",q/=u,e.style(f.elem,b,q+g);
while(u!==(u=f.cur()/p)&&1!==u&&--t)
}f.unit=g;
f.start=q;
f.end=j[1]?q+(j[1]+1)*d:d
}return f
}]
};
e.Animation=e.extend(Cb,{
tweener:function(b,c){
e.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,g=0,f=b.length;
g<f;
g++)d=b[g],pa[d]=pa[d]||
[],pa[d].unshift(c)
},prefilter:function(b,c){
c?xa.unshift(b):xa.push(b)
}
});
e.Tween=N;
N.prototype={
constructor:N,init:function(b,c,d,g,f,j){
this.elem=b;
this.prop=d;
this.easing=f||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=g;
this.unit=j||(e.cssNumber[d]?"":"px")
},cur:function(){
var b=N.propHooks[this.prop];
return b&&b.get?b.get(this):N.propHooks._default.get(this)
},run:function(b){
var c,d=N.propHooks[this.prop];
return this.options.duration?this.pos=c=e.easing[this.easing](b,this.options.duration*
b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),d&&d.set?d.set(this):N.propHooks._default.set(this),this
}
};
N.prototype.init.prototype=N.prototype;
N.propHooks={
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
N.propHooks.scrollTop=N.propHooks.scrollLeft={
set:function(b){
b.elem.nodeType&&b.elem.parentNode&&(b.elem[b.prop]=b.now)
}
};
e.each(["toggle","show","hide"],function(b,c){
var d=e.fn[c];
e.fn[c]=function(g,f,j){
return null==g||"boolean"==typeof g||!b&&e.isFunction(g)&&e.isFunction(f)?d.apply(this,arguments):this.animate(ya(c,!0),g,f,j)
}
});
e.fn.extend({
fadeTo:function(b,c,d,e){
return this.filter(J).css("opacity",
0).show().end().animate({
opacity:c
},b,d,e)
},animate:function(b,c,d,g){
var f=e.isEmptyObject(b),j=e.speed(c,d,g);
c=function(){
var c=Cb(this,e.extend({

},b),j);
f&&c.stop(!0)
};
return f||!1===j.queue?this.each(c):this.queue(j.queue,c)
},stop:function(b,d,g){
var f=function(b){
var c=b.stop;
delete b.stop;
c(g)
};
return"string"!=typeof b&&(g=d,d=b,b=c),d&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,d=null!=b&&b+"queueHooks",j=e.timers,l=e._data(this);
if(d)l[d]&&l[d].stop&&f(l[d]);
else for(d in l)l[d]&&
l[d].stop&&Qd.test(d)&&f(l[d]);
for(d=j.length;
d--;
)j[d].elem===this&&(null==b||j[d].queue===b)&&(j[d].anim.stop(g),c=!1,j.splice(d,1));
(c||!g)&&e.dequeue(this,b)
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
e.fn[b]=function(b,d,e){
return this.animate(c,b,d,e)
}
});
e.speed=function(b,c,d){
var g=b&&"object"==typeof b?e.extend({

},b):{
complete:d||!d&&c||e.isFunction(b)&&b,duration:b,
easing:d&&c||c&&!e.isFunction(c)&&c
};
g.duration=e.fx.off?0:"number"==typeof g.duration?g.duration:g.duration in e.fx.speeds?e.fx.speeds[g.duration]:e.fx.speeds._default;
if(null==g.queue||!0===g.queue)g.queue="fx";
return g.old=g.complete,g.complete=function(){
e.isFunction(g.old)&&g.old.call(this);
g.queue&&e.dequeue(this,g.queue)
},g
};
e.easing={
linear:function(b){
return b
},swing:function(b){
return 0.5-Math.cos(b*Math.PI)/2
}
};
e.timers=[];
e.fx=N.prototype.init;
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
var d,g,f,j,p,q,u,t={
top:0,left:0
},s=this[0],r=s&&s.ownerDocument;
if(r)return(g=r.body)===s?e.offset.bodyOffset(s):(d=r.documentElement,e.contains(d,s)?("undefined"!=typeof s.getBoundingClientRect&&(t=s.getBoundingClientRect()),f=Db(r),j=d.clientTop||g.clientTop||0,p=d.clientLeft||g.clientLeft||0,q=f.pageYOffset||d.scrollTop,u=f.pageXOffset||d.scrollLeft,{
top:t.top+q-j,left:t.left+u-p
}):t)
};
e.offset={
bodyOffset:function(b){
var c=b.offsetTop,
d=b.offsetLeft;
return e.support.doesNotIncludeMarginInBodyOffset&&(c+=parseFloat(e.css(b,"marginTop"))||0,d+=parseFloat(e.css(b,"marginLeft"))||0),{
top:c,left:d
}
},setOffset:function(b,c,d){
var g=e.css(b,"position");
"static"===g&&(b.style.position="relative");
var f=e(b),j=f.offset(),p=e.css(b,"top"),q=e.css(b,"left"),u={

},t={

},s,r;
("absolute"===g||"fixed"===g)&&-1<e.inArray("auto",[p,q])?(t=f.position(),s=t.top,r=t.left):(s=parseFloat(p)||0,r=parseFloat(q)||0);
e.isFunction(c)&&(c=c.call(b,d,j));
null!=
c.top&&(u.top=c.top-j.top+s);
null!=c.left&&(u.left=c.left-j.left+r);
"using"in c?c.using.call(b,u):f.css(u)
}
};
e.fn.extend({
position:function(){
if(this[0]){
var b=this[0],c=this.offsetParent(),d=this.offset(),g=sc.test(c[0].nodeName)?{
top:0,left:0
}:c.offset();
return d.top-=parseFloat(e.css(b,"marginTop"))||0,d.left-=parseFloat(e.css(b,"marginLeft"))||0,g.top+=parseFloat(e.css(c[0],"borderTopWidth"))||0,g.left+=parseFloat(e.css(c[0],"borderLeftWidth"))||0,{
top:d.top-g.top,left:d.left-g.left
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
var g=/Y/.test(d);
e.fn[b]=function(f){
return e.access(this,function(b,f,j){
var p=Db(b);
if(j===c)return p?d in p?p[d]:p.document.documentElement[f]:b[f];
p?p.scrollTo(g?e(p).scrollLeft():j,g?j:e(p).scrollTop()):b[f]=j
},b,f,arguments.length,null)
}
});
e.each({
Height:"height",Width:"width"
},function(b,d){
e.each({
padding:"inner"+
b,content:d,"":"outer"+b
},function(g,f){
e.fn[f]=function(f,j){
var p=arguments.length&&(g||"boolean"!=typeof f),q=g||(!0===f||!0===j?"margin":"border");
return e.access(this,function(d,g,f){
var j;
return e.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(j=d.documentElement,Math.max(d.body["scroll"+b],j["scroll"+b],d.body["offset"+b],j["offset"+b],j["client"+b])):f===c?e.css(d,g,f,q):e.style(d,g,f,q)
},d,p?f:c,p,null)
}
})
});
b.jQuery=b.$=e;
"function"==typeof define&&define.amd&&define.amd.jQuery&&
define("jquery",[],function(){
return e
})
})(window);

var portraitMode,mobilePortraitWidth=480,mobilePortraitHeight=640,mobileLandscapeWidth=640,mobileLandscapeHeight=480,mobileWidth=mobilePortraitWidth,mobileHeight=mobilePortraitHeight,desktopWidth=480,desktopHeight=640,w,h,multiplier,destW,destH,dynamicClickableEntityDivs={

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
$("#game")&&(w=window.innerWidth,h=window.innerHeight,ig.ua.mobile?(multiplier=Math.min(h/mobileHeight,w/mobileWidth),destW=mobileWidth*multiplier,destH=mobileHeight*multiplier):(multiplier=Math.min(h/desktopHeight,w/desktopWidth),destW=desktopWidth*multiplier,destH=desktopHeight*multiplier),widthRatio=window.innerWidth/mobileWidth,heightRatio=window.innerHeight/mobileHeight,adjustLayers(),window.scrollTo(0,1))
}
function orientationHandler(){
console.log("changing orientation ...");
ig.ua.mobile&&(window.innerHeight<window.innerWidth?($("#orientate").show(),$("#game").hide()):($("#orientate").hide(),$("#game").show()));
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
ig.game&&ig.game.unmute(!0)
}),$(window).blur(function(){
ig.game&&ig.game.mute(!0)
})):(window.onfocus=function(){
ig.ua.mobile&&ig.game.resumeGame();
ig.game&&ig.game.unmute(!0)
},window.onblur=function(){
ig.game&&ig.game.mute(!0)
});
document.ontouchmove=function(){
window.scrollTo(0,1)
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
var f=c[d].split("=");
if(decodeURIComponent(f[0])==b)return decodeURIComponent(f[1])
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
var c,d=this.settings.flashMediaElement,f,g={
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
g.movie=d+"?x="+(Date.now?Date.now():+new Date);
g.flashvars=b.join("&amp;
");
for(f in g)b=document.createElement("param"),b.setAttribute("name",f),b.setAttribute("value",g[f]),j.appendChild(b);
c.outerHTML=j.outerHTML;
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
for(f in g)c.setAttribute(f,g[f]);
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
for(var g in d)if(f>=d[g].start&&f<=
d[g].end){
b=g;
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
d,f,g=0,j=c.length;
g<j;
g++)if(f=c[g].e,c[g].m.length&&"object"===typeof c[g].m)for(var q=0,r=c[g].m.length;
q<r;
q++)if(d=c[g].m[q],""!==b.canPlayType(d)){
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
}catch(p){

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
var f=b[c],g=f.match(/\.([^\.]*)$/)[1];

if(g&&this.codecs[g])return f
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
function b(b,g,j,q){
try{
var r=window.XDomainRequest?new XDomainRequest:new XMLHttpRequest,p;
switch(b){
case "single-metric-write":p=c+"/metric/write/"+d+"/"+g+"/"+j;
break;
case "single-metric-read":p=c+"/metric/read/single/"+d+"/"+g;
break;
case "multi-metric-write":p=c+"/metric/write";
break;
case "multi-metric-read":p=c+"/metric/read/multi/"+d+"?"+g;
break;
case "leaderboard-read":p=c+"/leaderboard/read/"+d+"?"+g;
break;
case "leaderboard-write":break;
default:console.log("no mode found")
}r.onerror=
function(){
console.log(r.responseText)
};
r.onload=function(){
var b=JSON.parse(r.responseText);
q?(console.log("passing to callback ..."),q(b)):console.log(b)
};
window.XDomainRequest?r.open("GET",p):r.open("GET",p,!0);
r.send()
}catch(t){
console.log(t)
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
var g={

};
g.data=JSON.stringify(b);
g.game_key=d;
try{
$.post(c+"/metric/write",g,function(b){
console.log("Response: "+b)
})
}catch(j){
console.log(j)
}
},Read:function(c,d,j){
var q="";
for(i=0;
i<c.length;
i++)q+="metric_name=",q+=c[i],i!=c.length-1&&(q+="&");
q+=j?"&rank_ascending=yes":"&rank_ascending=no";
console.log(q);
b("multi-metric-read",q,0,d)
}
};
MarketJS.Player={

};
MarketJS.Player.Read={
Leaderboard:function(b,g,j){
b=c+"/read/player/game/leaderboard/"+b+"/"+g+
"/"+d;
g={

};
try{
$.get(b,g,j,"json")
}catch(q){
console.log(q)
}
}
};
MarketJS.Login={
Basic:function(b,g){
var j={

};
j.game_key=d;
j.login_method="basic";
for(var q in b)j[q]=b[q];
console.log("login payload:",j);
try{
$.post(c+"/login",j,g)
}catch(r){
console.log(r)
}
}
};
MarketJS.Leaderboard={
Write:function(b,g,j,q){
var r={

};
r.game_key=d;
r.player_key=b;
r.metric_name=g;
r.metric_value=j;
r.cumulative=q?"true":"false";
try{
$.post(c+"/write/leaderboard",r,function(b){
console.log("Response: "+b)
})
}catch(p){
console.log(p)
}
},
Read:function(c,d,j,q){
c="metric_name="+c+(d?"&rank_ascending=yes":"&rank_ascending=no");
c+="&metric_count=";
c+=j;
b("leaderboard-read",c,0,q)
}
};
MarketJS.Platform={
Read:function(){
var b=/iPhone/i.test(navigator.userAgent),c=/iPad/i.test(navigator.userAgent),d=/android/i.test(navigator.userAgent),q=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(navigator.userAgent);
return b?"iPhone":c?"iPad":d?"Android":q?"WebView":"Web"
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
var c=r[b];
return"string"===typeof c?c:"\\u"+("0000"+b.charCodeAt(0).toString(16)).slice(-4)
})+'"':'"'+b+'"'
}function d(b,g){
var f,s,r,M,J=j,F,C=g[b];
C&&"object"===typeof C&&"function"===typeof C.toJSON&&(C=C.toJSON(b));
"function"===typeof p&&(C=p.call(g,b,C));
switch(typeof C){
case "string":return c(C);
case "number":return isFinite(C)?String(C):"null";
case "boolean":case "null":return String(C);

case "object":if(!C)return"null";
j+=q;
F=[];
if("[object Array]"===Object.prototype.toString.apply(C)){
M=C.length;
for(f=0;
f<M;
f+=1)F[f]=d(f,C)||"null";
r=0===F.length?"[]":j?"[\n"+j+F.join(",\n"+j)+"\n"+J+"]":"["+F.join(",")+"]";
j=J;
return r
}if(p&&"object"===typeof p){
M=p.length;
for(f=0;
f<M;
f+=1)s=p[f],"string"===typeof s&&(r=d(s,C))&&F.push(c(s)+(j?": ":":")+r)
}else for(s in C)Object.hasOwnProperty.call(C,s)&&(r=d(s,C))&&F.push(c(s)+(j?": ":":")+r);
r=0===F.length?"{

}":j?"{
\n"+j+F.join(",\n"+j)+"\n"+
J+"
}":"{
"+F.join(",")+"
}";
j=J;
return r
}
}"function"!==typeof Date.prototype.toJSON&&(Date.prototype.toJSON=function(){
return isFinite(this.valueOf())?this.getUTCFullYear()+"-"+b(this.getUTCMonth()+1)+"-"+b(this.getUTCDate())+"T"+b(this.getUTCHours())+":"+b(this.getUTCMinutes())+":"+b(this.getUTCSeconds())+"Z":null
},String.prototype.toJSON=Number.prototype.toJSON=Boolean.prototype.toJSON=function(){
return this.valueOf()
});
var f=/[\u0000\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,
g=/[\\\"\x00-\x1f\x7f-\x9f\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,j,q,r={
"\b":"\\b","\t":"\\t","\n":"\\n","\f":"\\f","\r":"\\r",'"':'\\"',"\\":"\\\\"
},p;
"function"!==typeof JSON.stringify&&(JSON.stringify=function(b,c,g){
var f;
q=j="";
if("number"===typeof g)for(f=0;
f<g;
f+=1)q+=" ";
else"string"===typeof g&&(q=g);
if((p=c)&&"function"!==typeof c&&("object"!==typeof c||"number"!==typeof c.length))throw Error("JSON.stringify");
return d("",{
"":b
})
});

"function"!==typeof JSON.parse&&(JSON.parse=function(b,c){
function d(b,g){
var f,j,p=b[g];
if(p&&"object"===typeof p)for(f in p)Object.hasOwnProperty.call(p,f)&&(j=d(p,f),void 0!==j?p[f]=j:delete p[f]);
return c.call(b,g,p)
}var g;
b=String(b);
f.lastIndex=0;
f.test(b)&&(b=b.replace(f,function(b){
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
var g=this._listeners;
g?this.removeEventListener(b,c):g=this._listeners={

};
var j=g[b];
j||(j=g[b]=[]);
j.push(c);
return c
};
c.removeEventListener=
function(b,c){
var g=this._listeners;
if(g){
var j=g[b];
if(j)for(var q=0,r=j.length;
q<r;
q++)if(j[q]==c){
1==r?delete g[b]:j.splice(q,1);
break
}
}
};
c.removeAllEventListeners=function(b){
b?this._listeners&&delete this._listeners[b]:this._listeners=null
};
c.dispatchEvent=function(b,c){
var g=!1,j=this._listeners;
if(b&&j){
"string"==typeof b&&(b={
type:b
});
b.target=c||this;
j=j[b.type];
if(!j)return g;
for(var j=j.slice(),q=0,r=j.length;
q<r;
q++){
var p=j[q];
p instanceof Function?g=g||p.apply(null,[b]):p.handleEvent&&
(g=g||p.handleEvent(b))
}
}return!!g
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
if(b.preloadHash[c])for(var d=0,f=b.preloadHash[c].length;
d<f;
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
for(var d=0,f=c.length;
d<f;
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
function(c,d,f,r){
c=b.registerSound(c,f,r,!1);
return null==c?!1:c
};
b.registerSound=function(d,f,q,r){
if(!b.initializeDefaultPlugins())return!1;
d instanceof Object&&(d=d.src,f=d.id,q=d.data);
var p=b.parsePath(d,"sound",f,q);
if(null==p)return!1;
null!=f&&(b.idHash[f]=p.src);
var t=null;
null!=q&&(isNaN(q.channels)?isNaN(q)||(t=parseInt(q)):t=parseInt(q.channels));
var v=b.activePlugin.register(p.src,t);
null!=v&&(null!=v.numChannels&&(t=v.numChannels),c.create(p.src,t),null==q||!isNaN(q)?q=p.data=t||c.maxPerChannel():
q.channels=p.data.channels=t||c.maxPerChannel(),null!=v.tag?p.tag=v.tag:v.src&&(p.src=v.src),null!=v.completeHandler&&(p.completeHandler=v.completeHandler),p.type=v.type);
!1!=r&&(b.preloadHash[p.src]||(b.preloadHash[p.src]=[]),b.preloadHash[p.src].push({
src:d,id:f,data:q
}),1==b.preloadHash[p.src].length&&b.activePlugin.preload(p.src,v));
return p
};
b.registerManifest=function(b){
for(var c=[],d=0,f=b.length;
d<f;
d++)c[d]=createjs.Sound.registerSound(b[d].src,b[d].id,b[d].data,b[d].preload);
return c
};

b.loadComplete=function(c){
var d=b.parsePath(c,"sound");
c=d?b.getSrcById(d.src):b.getSrcById(c);
return!0==b.preloadHash[c][0]
};
b.parsePath=function(c,d,f,r){
"string"!=typeof c&&(c=c.toString());
c=c.split(b.DELIMITER);
d={
type:d||"sound",id:f,data:r
};
f=b.getCapabilities();
r=0;
for(var p=c.length;
r<p;
r++){
var t=c[r],v=t.match(b.FILE_PATTERN);
if(null==v)return!1;
var u=v[4],v=v[5];
if(f[v]&&-1<b.SUPPORTED_EXTENSIONS.indexOf(v))return d.name=u,d.src=t,d.extension=v,d
}return null
};
b.play=function(c,d,f,r,
p,t,v){
c=b.createInstance(c);
b.playInstance(c,d,f,r,p,t,v)||c.playFailed();
return c
};
b.createInstance=function(d){
if(!b.initializeDefaultPlugins())return b.defaultSoundInstance;
var f=b.parsePath(d,"sound");
d=f?b.getSrcById(f.src):b.getSrcById(d);
var f=d.lastIndexOf("."),q=d.slice(f+1);
-1!=f&&-1<b.SUPPORTED_EXTENSIONS.indexOf(q)?(c.create(d),d=b.activePlugin.create(d)):d=b.defaultSoundInstance;
d.uniqueId=b.lastId++;
return d
};
b.setVolume=function(c){
if(null==Number(c))return!1;
c=Math.max(0,Math.min(1,
c));
b.masterVolume=c;
if(!this.activePlugin||!this.activePlugin.setVolume||!this.activePlugin.setVolume(c))for(var d=this.instances,f=0,r=d.length;
f<r;
f++)d[f].setMasterVolume(c)
};
b.getVolume=function(){
return b.masterVolume
};
b.mute=function(b){
this.masterMute=b;
if(!this.activePlugin||!this.activePlugin.setMute||!this.activePlugin.setMute(b))for(var c=this.instances,d=0,f=c.length;
d<f;
d++)c[d].setMasterMute(b)
};
b.setMute=function(b){
if(null==b||void 0==b)return!1;
this.masterMute=b;
if(!this.activePlugin||
!this.activePlugin.setMute||!this.activePlugin.setMute(b))for(var c=this.instances,d=0,f=c.length;
d<f;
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
b.playInstance=function(c,d,f,r,p,t,v){
d=d||b.defaultInterruptBehavior;
null==f&&(f=0);
null==r&&(r=c.getPosition());
null==p&&(p=0);
null==t&&(t=c.getVolume());
null==v&&(v=c.getPan());
if(0==f){
if(!b.beginPlaying(c,d,r,p,t,v))return!1
}else f=setTimeout(function(){
b.beginPlaying(c,
d,r,p,t,v)
},f),c.delayTimeoutId=f;
this.instances.push(c);
return!0
};
b.beginPlaying=function(b,d,f,r,p,t){
return!c.add(b,d)?!1:!b.beginPlaying(f,r,p,t)?(b=this.instances.indexOf(b),-1<b&&this.instances.splice(b,1),!1):!0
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
var f=c.get(b.src);
return null==f?!1:f.add(b,d)
};
c.remove=function(b){
var d=c.get(b.src);
if(null==d)return!1;
d.remove(b);
return!0
};
c.maxPerChannel=function(){
return f.maxDefault
};
c.get=function(b){
return c.channels[b]
};
var f=c.prototype={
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
for(var d,f,r=0,p=this.max;
r<p;
r++){
d=this.get(r);
if(null==d)return!0;
if(!(c==
b.INTERRUPT_NONE&&d.playState!=b.PLAY_FINISHED))if(0==r)f=d;
else if(d.playState==b.PLAY_FINISHED||d==b.PLAY_INTERRUPTED||d==b.PLAY_FAILED)f=d;
else if(c==b.INTERRUPT_EARLY&&d.getPosition()<f.getPosition()||c==b.INTERRUPT_LATE&&d.getPosition()>f.getPosition())f=d
}return null!=f?(f.interrupt(),this.remove(f),!0):!1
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
for(var d=createjs.Sound.SUPPORTED_EXTENSIONS,j=createjs.Sound.EXTENSION_MAP,q=0,r=d.length;
q<r;
q++){
var p=d[q],t=j[p]||p;
b.capabilities[p]="no"!=c.canPlayType("audio/"+p)&&""!=c.canPlayType("audio/"+p)||"no"!=c.canPlayType("audio/"+t)&&""!=c.canPlayType("audio/"+t)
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
},play:function(b,c,d,q,r,p){
this.cleanUp();
createjs.Sound.playInstance(this,b,c,d,q,r,p)
},beginPlaying:function(b,c,d,q){
if(null!=window.createjs&&this.src){
this.offset=b/1E3;
this.remainingLoops=c;
this.setVolume(d);
this.setPan(q);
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
}function f(b){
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
for(var d=createjs.Sound.SUPPORTED_EXTENSIONS,f=createjs.Sound.EXTENSION_MAP,r=0,p=d.length;
r<p;
r++){
var t=d[r],v=f[t]||t;
b.capabilities[t]="no"!=c.canPlayType("audio/"+t)&&""!=c.canPlayType("audio/"+t)||"no"!=c.canPlayType("audio/"+v)&&""!=c.canPlayType("audio/"+v)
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
for(var d=f.get(b),r=null,p=c||this.defaultNumChannels,t=0;
t<p;
t++)r=this.createTag(b),d.add(r);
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
var d=f.get(b),q=this.createTag(b);
d.add(q);
this.preload(b,{
tag:q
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
f.setInstance(this.src,b);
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
},play:function(b,c,d,f,p,t){
this.cleanUp();
createjs.Sound.playInstance(this,b,c,d,
f,p,t)
},beginPlaying:function(b,c,d){
if(null==window.createjs)return-1;
var r=this.tag=f.getInstance(this.src);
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
f.tags={

};
f.get=function(b){
var c=f.tags[b];
null==c&&(c=f.tags[b]=new f(b));
return c
};
f.getInstance=function(b){
b=
f.tags[b];
return null==b?null:b.get()
};
f.setInstance=function(b,c){
var d=f.tags[b];
return null==d?null:d.set(c)
};
f.prototype={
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
var j=d.requires[g];
ig.modules[j]?ig.modules[j].loaded||(f=!1):
(f=!1,ig._loadScript(j,d.name))
}f&&d.body&&(ig._loadQueue.splice(c,1),d.loaded=!0,d.body(),b=!0,c--)
}if(b)ig._execModules();
else if(!ig.baked&&0==ig._waitForOnload&&0!=ig._loadQueue.length){
b=[];
for(c=0;
c<ig._loadQueue.length;
c++){
f=[];
j=ig._loadQueue[c].requires;
for(g=0;
g<j.length;
g++)d=ig.modules[j[g]],(!d||!d.loaded)&&f.push(j[g]);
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
var f=1,g=
{

};
b.ig.setAnimation=function(c,d){
var j=f++;
g[j]=!0;
var q=function(){
g[j]&&(b.requestAnimationFrame(q,d),c())
};
b.requestAnimationFrame(q,d);
return j
};
b.ig.clearAnimation=function(b){
delete g[b]
}
}else b.ig.setAnimation=function(c){
return b.setInterval(c,1E3/60)
},b.ig.clearAnimation=function(c){
b.clearInterval(c)
};
var j=!1,q=/xyz/.test(function(){
xyz
})?/\bparent\b/:/.*/;
b.ig.Class=function(){

};
var r=function(b){
var c=this.prototype,d={

},f;
for(f in b)"function"==typeof b[f]&&"function"==typeof c[f]&&
q.test(b[f])?(d[f]=c[f],c[f]=function(b,c){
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
if(!j){
if(this.staticInstantiate){
var b=this.staticInstantiate.apply(this,arguments);
if(b)return b
}for(var c in this)"object"==typeof this[c]&&(this[c]=ig.copy(this[c]));
this.init&&this.init.apply(this,arguments)
}return this
}var f=this.prototype;
j=!0;
var g=new this;
j=!1;
for(var s in c)g[s]=
"function"==typeof c[s]&&"function"==typeof f[s]&&q.test(c[s])?function(b,c){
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
var c=this.width*b,d=this.height*b,f=ig.$new("canvas");

f.width=this.width;
f.height=this.height;
f=f.getContext("2d");
f.drawImage(this.data,0,0,this.width,this.height,0,0,this.width,this.height);
var f=f.getImageData(0,0,this.width,this.height),g=ig.$new("canvas");
g.width=c;
g.height=d;
for(var j=g.getContext("2d"),q=j.getImageData(0,0,c,d),r=0;
r<d;
r++)for(var p=0;
p<c;
p++){
var t=4*(Math.floor(r/b)*this.width+Math.floor(p/b)),v=4*(r*c+p);
q.data[v]=f.data[t];
q.data[v+1]=f.data[t+1];
q.data[v+2]=f.data[t+2];
q.data[v+3]=f.data[t+3]
}j.putImageData(q,0,0);
this.data=
g
},draw:function(b,c,d,f,g,j){
if(this.loaded){
var q=ig.system.scale;
g=(g?g:this.width)*q;
j=(j?j:this.height)*q;
ig.system.context.drawImage(this.data,d?d*q:0,f?f*q:0,g,j,ig.system.getDrawPos(b),ig.system.getDrawPos(c),g,j);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,f,g,j,q){
g=g?g:f;
if(this.loaded&&!(f>this.width||g>this.height)){
var r=ig.system.scale,p=Math.floor(f*r),t=Math.floor(g*r),v=j?-1:1,u=q?-1:1;
if(j||q)ig.system.context.save(),ig.system.context.scale(v,u);
ig.system.context.drawImage(this.data,
Math.floor(d*f)%this.width*r,Math.floor(d*f/this.width)*g*r,p,t,ig.system.getDrawPos(b)*v-(j?p:0),ig.system.getDrawPos(c)*u-(q?t:0),p,t);
(j||q)&&ig.system.context.restore();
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
for(var g=this.height+this.lineSpacing,j=0;
j<b.length;
j++)this.draw(b[j],c,d+j*g,f)
}else{
if(f==ig.Font.ALIGN.RIGHT||f==ig.Font.ALIGN.CENTER)j=this._widthForLine(b),c-=f==ig.Font.ALIGN.CENTER?j/2:j;
1!==this.alpha&&(ig.system.context.globalAlpha=this.alpha);
for(j=0;
j<b.length;
j++)f=b.charCodeAt(j),
c+=this._drawChar(f-this.firstChar,c,d);
1!==this.alpha&&(ig.system.context.globalAlpha=1);
ig.Image.drawCount+=b.length
}
},_drawChar:function(b,c,d){
if(!this.loaded||0>b||b>=this.indices.length)return 0;
var f=ig.system.scale,g=this.widthMap[b]*f,j=(this.height-2)*f;
ig.system.context.drawImage(this.data,this.indices[b]*f,0,g,j,ig.system.getDrawPos(c),ig.system.getDrawPos(d),g,j);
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
for(var c=c.getImageData(0,b.height-1,b.width,1),d=0,f=0,g=0;
g<b.width;
g++){
var j=4*g+3;
0!=c.data[j]?f++:0==c.data[j]&&f&&(this.widthMap.push(f),this.indices.push(g-f),d++,f=0)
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
var f=ig.prefix+b.replace(/[^\.]+$/,this.format.ext)+ig.nocache;
if(this.clips[b]){
if(c&&this.clips[b].length<ig.Sound.channels)for(c=this.clips[b].length;
c<ig.Sound.channels;
c++){
var g=new Audio(f);
g.load();

this.clips[b].push(g)
}return this.clips[b][0]
}var j=new Audio(f);
d&&(j.addEventListener("canplaythrough",function r(c){
j.removeEventListener("canplaythrough",r,!1);
d(b,!0,c)
},!1),j.addEventListener("error",function(c){
d(b,!0,c)
},!1));
j.preload="auto";
j.load();
this.clips[b]=[j];
if(c)for(c=1;
c<ig.Sound.channels;
c++)g=new Audio(f),g.load(),this.clips[b].push(g);
return j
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
fps:30,width:320,height:240,realWidth:320,realHeight:240,scale:1,tick:0,animationId:0,newGameClass:null,running:!1,delegate:null,clock:null,canvas:null,context:null,init:function(b,c,d,f,g){
this.fps=c;
this.clock=new ig.Timer;
this.canvas=ig.$(b);
this.resize(d,f,g);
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
for(var c=ig.system.canvas,d=0,f=0;
null!=c;
)d+=c.offsetLeft,f+=c.offsetTop,c=c.offsetParent;
var c=b.pageX,g=b.pageY;
b.touches&&(c=b.touches[0].clientX,g=b.touches[0].clientY);
this.mouse.x=(c-d)/ig.system.scale;
this.mouse.y=(g-f)/ig.system.scale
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
var d=ig.$(b),f=this;
d.addEventListener("touchstart",function(b){
f.touchStart(b,c)
},!1);
d.addEventListener("touchend",function(b){
f.touchEnd(b,c)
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
ig.main=function(b,c,d,f,g,j,q){
ig.system=new ig.System(b,d,f,g,j||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
(new (q||ig.Loader)(c,ig.resources)).load()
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
},addAnim:function(b,c,d,f){
if(!this.animSheet)throw"No animSheet to add the animation "+b+" to.";
c=new ig.Animation(this.animSheet,c,d,f);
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
},getNewVelocity:function(b,c,d,f){
return c?(b+c*ig.system.tick).limit(-f,f):d?(c=d*ig.system.tick,0<b-c?b-c:0>b+c?b+c:0):b.limit(-f,f)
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
var f=
b.pos.x+b.size.x-c.pos.x;
d?(d.vel.x=-d.vel.x*d.bounciness+(b===d?c:b).vel.x,c=ig.game.collisionMap.trace(d.pos.x,d.pos.y,d==b?-f:f,0,d.size.x,d.size.y),d.pos.x=c.pos.x):(d=(b.vel.x-c.vel.x)/2,b.vel.x=-d,c.vel.x=d,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,-f/2,0,b.size.x,b.size.y),b.pos.x=Math.floor(d.pos.x),b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,f/2,0,c.size.x,c.size.y),c.pos.x=Math.ceil(b.pos.x))
};
ig.Entity.seperateOnYAxis=function(b,c,d){
var f=b.pos.y+b.size.y-c.pos.y;
if(d){
c=b===d?c:b;

d.vel.y=-d.vel.y*d.bounciness+c.vel.y;
var g=0;
d==b&&Math.abs(d.vel.y-c.vel.y)<d.minBounceVelocity&&(d.standing=!0,g=c.vel.x*ig.system.tick);
b=ig.game.collisionMap.trace(d.pos.x,d.pos.y,g,d==b?-f:f,d.size.x,d.size.y);
d.pos.y=b.pos.y;
d.pos.x=b.pos.x
}else ig.game.gravity&&(c.standing||0<b.vel.y)?(d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,0,-(b.pos.y+b.size.y-c.pos.y),b.size.x,b.size.y),b.pos.y=d.pos.y,0<b.bounciness&&b.vel.y>b.minBounceVelocity?b.vel.y*=-b.bounciness:(b.standing=!0,b.vel.y=0)):(d=
(b.vel.y-c.vel.y)/2,b.vel.y=-d,c.vel.y=d,g=c.vel.x*ig.system.tick,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,g,-f/2,b.size.x,b.size.y),b.pos.y=d.pos.y,b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,0,f/2,c.size.x,c.size.y),c.pos.y=b.pos.y)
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
var d=Math.floor(b/this.tilesize),f=Math.floor(c/this.tilesize);
return 0<=d&&d<this.width&&0<=f&&f<this.height?this.data[f][d]:0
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
for(var j in this.tiledef)j|0>this.lastSlope&&(this.lastSlope=j|0)
},trace:function(b,c,g,j,q,r){
var p={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},t=Math.ceil(Math.max(Math.abs(g),Math.abs(j))/this.tilesize);
if(1<t)for(var v=g/t,u=j/t,s=0;
s<t&&(v||u)&&!(this._traceStep(p,
b,c,v,u,q,r,g,j,s),b=p.pos.x,c=p.pos.y,p.collision.x&&(g=v=0),p.collision.y&&(j=u=0),p.collision.slope);
s++);
else this._traceStep(p,b,c,g,j,q,r,g,j,0);
return p
},_traceStep:function(b,c,g,j,q,r,p,t,v,u){
b.pos.x+=j;
b.pos.y+=q;
var s=0;
if(j){
var A=0<j?r:0,M=0>j?this.tilesize:0,s=Math.max(Math.floor(g/this.tilesize),0),J=Math.min(Math.ceil((g+p)/this.tilesize),this.height);
j=Math.floor((b.pos.x+A)/this.tilesize);
var F=Math.floor((c+A)/this.tilesize);
if(0<u||j==F||0>F||F>=this.width)F=-1;
if(0<=j&&j<this.width)for(var C=
s;
C<J&&!(-1!=F&&(s=this.data[C][F],1<s&&s<=this.lastSlope&&this._checkTileDef(b,s,c,g,t,v,r,p,F,C)));
C++)if(s=this.data[C][j],1==s||s>this.lastSlope||1<s&&this._checkTileDef(b,s,c,g,t,v,r,p,j,C)){
if(1<s&&s<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=s;
c=b.pos.x=j*this.tilesize-A+M;
t=0;
break
}
}if(q){
A=0<q?p:0;
q=0>q?this.tilesize:0;
s=Math.max(Math.floor(b.pos.x/this.tilesize),0);
M=Math.min(Math.ceil((b.pos.x+r)/this.tilesize),this.width);
C=Math.floor((b.pos.y+A)/this.tilesize);

J=Math.floor((g+A)/this.tilesize);
if(0<u||C==J||0>J||J>=this.height)J=-1;
if(0<=C&&C<this.height)for(j=s;
j<M&&!(-1!=J&&(s=this.data[J][j],1<s&&s<=this.lastSlope&&this._checkTileDef(b,s,c,g,t,v,r,p,j,J)));
j++)if(s=this.data[C][j],1==s||s>this.lastSlope||1<s&&this._checkTileDef(b,s,c,g,t,v,r,p,j,C)){
if(1<s&&s<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=s;
b.pos.y=C*this.tilesize-A+q;
break
}
}
},_checkTileDef:function(b,c,g,j,q,r,p,t,v,u){
var s=this.tiledef[c];
if(!s)return!1;
c=(s[2]-
s[0])*this.tilesize;
var A=(s[3]-s[1])*this.tilesize,M=s[4];
p=g+q+(0>A?p:0)-(v+s[0])*this.tilesize;
t=j+r+(0<c?t:0)-(u+s[1])*this.tilesize;
if(0<c*t-A*p){
if(0>q*-A+r*c)return M;
v=Math.sqrt(c*c+A*A);
u=A/v;
v=-c/v;
var J=p*u+t*v,s=u*J,J=v*J;
if(s*s+J*J>=q*q+r*r)return M||0.5>c*(t-r)-A*(p-q);
b.pos.x=g+q-s;
b.pos.y=j+r-J;
b.collision.slope={
x:c,y:A,nx:u,ny:v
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
trace:function(b,c,g,j){
return{
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b+g,y:c+j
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
var b=this.width*this.tilesize*ig.system.scale,c=this.height*this.tilesize*ig.system.scale,d=Math.ceil(b/this.chunkSize),f=Math.ceil(c/this.chunkSize);
this.preRenderedChunks=[];
for(var g=0;
g<f;
g++){
this.preRenderedChunks[g]=[];
for(var j=0;
j<d;
j++)this.preRenderedChunks[g][j]=this.preRenderChunk(j,g,j==d-1?b-j*this.chunkSize:this.chunkSize,g==f-1?c-g*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,
c,d,f){
var g=d/this.tilesize/ig.system.scale+1,j=f/this.tilesize/ig.system.scale+1,q=b*this.chunkSize/ig.system.scale%this.tilesize,r=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var p=ig.$new("canvas");
p.width=d;
p.height=f;
d=ig.system.context;
ig.system.context=p.getContext("2d");
for(f=0;
f<g;
f++)for(var t=0;
t<j;
t++)if(f+b<this.width&&t+c<this.height){
var v=this.data[t+c][f+b];

v&&this.tiles.drawTile(f*this.tilesize-q,t*this.tilesize-r,v-1,this.tilesize)
}ig.system.context=d;
return p
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
this.repeat&&(b%=this.width*this.tilesize*ig.system.scale,c%=this.height*this.tilesize*ig.system.scale);
var d=Math.max(Math.floor(b/
this.chunkSize),0),f=Math.max(Math.floor(c/this.chunkSize),0),g=Math.ceil((b+ig.system.realWidth)/this.chunkSize),j=Math.ceil((c+ig.system.realHeight)/this.chunkSize),q=this.preRenderedChunks[0].length,r=this.preRenderedChunks.length;
this.repeat||(g=Math.min(g,q),j=Math.min(j,r));
for(var p=0;
f<j;
f++){
for(var t=0,v=d;
v<g;
v++){
var u=this.preRenderedChunks[f%r][v%q],s=-b+v*this.chunkSize-t,A=-c+f*this.chunkSize-p;
ig.system.context.drawImage(u,s,A);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle=
"#f0f",ig.system.context.strokeRect(s,A,this.chunkSize,this.chunkSize));
this.repeat&&u.width<this.chunkSize&&s+u.width<ig.system.realWidth&&(t=this.chunkSize-u.width,g++)
}this.repeat&&u.height<this.chunkSize&&A+u.height<ig.system.realHeight&&(p=this.chunkSize-u.height,j++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),f=(this.scroll.y/this.tilesize).toInt(),g=this.scroll.x%this.tilesize,j=this.scroll.y%this.tilesize,q=-g-this.tilesize,g=ig.system.width+this.tilesize-
g,r=ig.system.height+this.tilesize-j,p=-1,j=-j-this.tilesize;
j<r;
p++,j+=this.tilesize){
var t=p+f;
if(t>=this.height||0>t){
if(!this.repeat)continue;
t=0<t?t%this.height:(t+1)%this.height+this.height-1
}for(var v=-1,u=q;
u<g;
v++,u+=this.tilesize){
b=v+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=0<b?b%this.width:(b+1)%this.width+this.width-1
}if(b=this.data[t][b])(c=this.anims[b-1])?c.draw(u,j):this.tiles.drawTile(u,j,b-1,this.tilesize)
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
var f=new ig.BackgroundMap(d.tilesize,d.data,d.tilesetName);
f.anims=this.backgroundAnims[d.tilesetName]||{

};
f.repeat=d.repeat;
f.distance=d.distance;
f.foreground=!!d.foreground;
f.preRender=!!d.preRender;
f.name=
d.name;
this.backgroundMaps.push(f)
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
var f=new ig.BackgroundMap(d.tilesize,d.data,d.tilesetName);

f.anims=this.backgroundAnims[d.tilesetName]||{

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
},
getEntitiesByType:function(b){
b="string"===typeof b?ig.global[b]:b;
for(var c=[],d=0;
d<this.entities.length;
d++){
var f=this.entities[d];
f instanceof b&&!f._killed&&c.push(f)
}return c
},spawnEntity:function(b,c,d,f){
var g="string"===typeof b?ig.global[b]:b;
if(!g)throw"Can't spawn entity of type "+b;
b=new g(c,d,f||{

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
if(!(d.type==ig.Entity.TYPE.NONE&&d.checkAgainst==ig.Entity.TYPE.NONE&&d.collides==ig.Entity.COLLIDES.NEVER))for(var f=
{

},g=Math.floor(d.pos.y/this.cellSize),j=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,q=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,r=Math.floor(d.pos.x/this.cellSize);
r<j;
r++)for(var p=g;
p<q;
p++)if(b[r])if(b[r][p]){
for(var t=b[r][p],v=0;
v<t.length;
v++)d.touches(t[v])&&!f[t[v].id]&&(f[t[v].id]=!0,ig.Entity.checkPair(d,t[v]));
t.push(d)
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
var f=b.options[d];
c.addOption(new ig.DebugOption(f.name,f.object,f.property))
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
f=!1;
for(d=1;
d<this.panelMenu.childNodes.length;
d++){
var g=this.panelMenu.childNodes[d];
if(g.textContent>c.label){
this.panelMenu.insertBefore(b,g);
f=!0;
break
}
}f||this.panelMenu.appendChild(b)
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
},_debugDrawLine:function(b,c,d,f,g){
ig.system.context.strokeStyle=b;
ig.system.context.lineWidth=1;
ig.system.context.beginPath();
ig.system.context.moveTo(ig.system.getDrawPos(c-ig.game.screen.x),ig.system.getDrawPos(d-ig.game.screen.y));
ig.system.context.lineTo(ig.system.getDrawPos(f-ig.game.screen.x),ig.system.getDrawPos(g-ig.game.screen.y));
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
var c=this.maps[b],d=new ig.DebugPanel(b,"Layer "+b),f=new ig.$new("strong");
f.textContent=b+": "+c.tiles.path;
d.container.appendChild(f);
d.addOption(new ig.DebugOption("Enabled",c,"enabled"));
d.addOption(new ig.DebugOption("Pre Rendered",c,"preRender"));
d.addOption(new ig.DebugOption("Show Chunks",c,"debugChunks"));
this.generateMiniMap(d,c,b);
this.addPanel(d)
}
}
},generateMiniMap:function(b,c,d){
var f=ig.system.scale,g=ig.$new("canvas"),
j=g.getContext("2d"),q=c.tiles.width*f,r=c.tiles.height*f,p=q/c.tilesize;
j.drawImage(c.tiles.data,0,0,q,r,0,0,p,r/c.tilesize);
j=ig.$new("canvas");
j.width=c.width*f;
j.height=c.height*f;
var t=j.getContext("2d");
ig.game.clearColor&&(t.fillStyle=ig.game.clearColor,t.fillRect(0,0,q,r));
for(r=q=0;
r<c.width;
r++)for(var v=0;
v<c.height;
v++)(q=c.data[v][r])&&t.drawImage(g,Math.floor((q-1)*f%p),Math.floor((q-1)*f/p)*f,f,f,r*f,v*f,f,f);
g=ig.$new("div");
g.className="ig_debug_map_container";
g.style.width=c.width*
f+"px";
g.style.height=c.height*f+"px";
p=ig.$new("div");
p.className="ig_debug_map_screen";
p.style.width=ig.system.width/c.tilesize*f-2+"px";
p.style.height=ig.system.height/c.tilesize*f-2+"px";
this.mapScreens[d]=p;
g.appendChild(j);
g.appendChild(p);
b.container.appendChild(g)
},afterRun:function(){
for(var b=ig.system.scale,c=0;
c<this.maps.length;
c++){
var d=this.maps[c],f=this.mapScreens[c];
if(d&&f){
var g=d.scroll.x/d.tilesize,j=d.scroll.y/d.tilesize;
d.repeat&&(g%=d.width,j%=d.height);
f.style.left=g*b+
"px";
f.style.top=j*b+"px"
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
var f=ig.$new("span");
f.className="ig_debug_legend_color";
f.style.backgroundColor=d;
var g=ig.$new("span");
g.className="ig_debug_legend_number";
g.appendChild(document.createTextNode("0"));
var j=ig.$new("span");
j.className="ig_debug_legend";
j.appendChild(f);
j.appendChild(document.createTextNode(c+" ("));
j.appendChild(g);
j.appendChild(document.createTextNode("ms)"));
this.container.appendChild(j);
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
var f=this.clocks[d];
f.html.textContent=f.avg.toFixed(2);
if(f.color&&0<f.current){
this.ctx.fillStyle=f.color;
var g=f.current*this.msHeight,c=c-g;
this.ctx.fillRect(b,c,1,g);
f.current=0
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
ig.Tween=function(b,c,d,f){
var g={

},j={

},q={

},r=0,p=!1,t=!1,v=!1;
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
t=!0;
p=new ig.Timer;
for(var d in c)this.initEnd(d,c,j);
for(d in j)this.initStart(d,j,b,g),this.initDelta(d,q,b,j)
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
if(!t)return!1;
if(this.delay){
if(p.delta()<this.delay)return;
this.delay=0;
p.reset()
}if(this.paused||this.complete)return!1;
var c=(p.delta()+r)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in q)this.propUpdate(property,b,g,q,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
v&&v.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in g)this.propSet(property,g,b);
r=0;
p.reset();
-1!=this.loopNum&&this.loopNum--
}else if(this.loop==ig.Tween.Loop.Reverse){
c={

};
d={

};
ig.merge(c,j);
ig.merge(d,g);
ig.merge(g,c);
ig.merge(j,d);
for(property in j)this.initDelta(property,q,b,j);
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
return d*Math.pow(2,-10*b)*Math.sin(2*(b-c)*Math.PI/f)+1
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
resources:["media/audio/bgm_mobile.mp3","media/audio/bgm_mobile.ogg"],autoplay:"music",spritemap:{
music:{
start:0,end:7.75,loop:!0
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
},splash_320x480:new ig.AnimationSheet("branding/splash_320x480.png",320,267),splash_480x640:new ig.AnimationSheet("branding/splash_480x640.png",480,400),init:function(b,c,d){
this.parent(b,c,d);
320>=ig.system.width?(this.size.x=320,this.size.y=267,
this.anims.idle=new ig.Animation(this.splash_320x480,0,[0],!0)):(this.size.x=480,this.size.y=400,this.anims.idle=new ig.Animation(this.splash_480x640,0,[0],!0));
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

},2,{
onComplete:function(){
ig.game.director.loadLevel(ig.game.director.currentLevel)
}
});
b.chain(c);
b.start();
this.currentAnim=this.anims.idle
},
draw:function(){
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
}catch(f){
console.log(f)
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
c,d,f){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var j=window.innerHeight/mobileHeight,q=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*q);
$("#"+g.id).css("top",this.pos.y*j);
$("#"+g.id).css("width",this.size.x*q);
$("#"+g.id).css("height",this.size.y*j)
}else j=w/2-destW/2,q=h/2-destH/2,console.log(j,q),$("#"+g.id).css("left",j+this.pos.x*multiplier),$("#"+g.id).css("top",q+this.pos.y*
multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
f?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+g.id).html("<a href='"+c+"'><img style='width:100%;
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

ig.module("game.entities.button-moregames").requires("impact.entity").defines(function(){
EntityButtonMoregames=ig.Entity.extend({
size:{
x:102,y:103
},zIndex:300,animSheet:new ig.AnimationSheet("media/graphics/sprites/moregames-button.png",102,103),init:function(b,c,d){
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
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,f){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var j=window.innerHeight/
mobileHeight,q=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*q);
$("#"+g.id).css("top",this.pos.y*j);
$("#"+g.id).css("width",this.size.x*q);
$("#"+g.id).css("height",this.size.y*j)
}else j=document.getElementById("game").offsetLeft,q=document.getElementById("game").offsetTop,$("#"+g.id).css("left",j+this.pos.x*multiplier),$("#"+g.id).css("top",q+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
f?$("#"+g.id).html("<a target='_blank' href='"+
c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+g.id).html("<a href='"+c+"'><img style='width:100%;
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
for(var f=0,g=1;
48>=g;
g+=1)b.lineTo(0+800*Math.cos(2*g*Math.PI/48),0+800*Math.sin(2*g*Math.PI/48)),f++,2==f&&(f=0,b.lineTo(0,0));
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
},createClickableOutboundLayer:function(b,c,d,f){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("width",this.size.x*multiplier);
$("#"+g.id).css("height",this.size.y*multiplier);
$("#"+g.id).css("position","absolute");
var j=w/2-destW/2,q=h/2-destH/2;

w==mobileWidth?($("#"+g.id).css("left",this.pos.x),$("#"+g.id).css("top",this.pos.y)):($("#"+g.id).css("left",j+this.pos.x*multiplier),$("#"+g.id).css("top",q+this.pos.y*multiplier));
f?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+g.id).html("<a href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>");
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

ig.module("game.entities.ingame-endgame-title").requires("impact.entity").defines(function(){
EntityIngameEndgameTitle=ig.Entity.extend({
size:{
x:61,y:61
},zIndex:75,correct:!0,correctImg:new ig.Image("media/graphics/sprites/ingame-correct.png"),incorrectImg:new ig.Image("media/graphics/sprites/ingame-incorrect.png"),runAnimOffset:!1,AnimOffset:0,init:function(b,c,d){
this.parent(b,c,d);
this.fadeIn();
this.correct&&(this.spawnBgEffectTimer=new ig.Timer(0.3))
},update:function(){
this.parent();
if(this.restartGameTimer&&
0<this.restartGameTimer.delta()){
this.restartGameTimer=null;
this.kill();
var b=ig.game.getEntitiesByType(EntityIngameEndgameCorrectEffect);
for(i=0;
i<b.length;
i++)b[i].kill();
ig.game.getEntitiesByType(EntityIngameCat)[0].currentAnim=ig.game.getEntitiesByType(EntityIngameCat)[0].anims.idle;
ig.game.getEntitiesByType(EntityBrainIngame)[0].checkCanGoNextLevel()
}else this.restartGameTimer&&(this.runAnimOffset&&(this.AnimOffset=30*Math.sin(6*this.restartGameTimer.delta())),this.spawnBgEffectTimer&&0<this.spawnBgEffectTimer.delta()&&
(this.spawnBgEffectTimer.set(0.15+0.2*Math.random()),ig.game.spawnEntity(EntityIngameEndgameCorrectEffect,ig.system.width*Math.random(),-20),ig.game.sortEntitiesDeferred()))
},fadeIn:function(){
this.restartGameTimer=new ig.Timer(3);
this.runAnimOffset=!0;
this.tween({
pos:{
y:70
}
},1,{
easing:ig.Tween.Easing.Quadratic.EaseInOut,onComplete:function(){

}
}).start()
},draw:function(){
this.parent();
this.correct?ig.system.context.drawImage(this.correctImg.data,0,0,this.correctImg.width,this.correctImg.height,ig.system.width/
2-this.correctImg.width/2,this.pos.y+this.AnimOffset,this.correctImg.width,this.correctImg.height):ig.system.context.drawImage(this.incorrectImg.data,0,0,this.incorrectImg.width,this.incorrectImg.height,ig.system.width/2-this.incorrectImg.width/2,this.pos.y+this.AnimOffset,this.incorrectImg.width,this.incorrectImg.height)
}
})
});
ig.baked=!0;

ig.module("game.entities.ingame-endgame-correct-effect").requires("impact.entity").defines(function(){
EntityIngameEndgameCorrectEffect=ig.Entity.extend({
size:{
x:15,y:22
},zIndex:20,init:function(b,c,d){
this.parent(b,c,d);
this.randomColor=Math.floor(4*Math.random());
this.randomAngleMutliplier=Math.floor(5*Math.random());
this.randomAngleTimer=new ig.Timer
},update:function(){
this.parent();
this.pos.y+=100*ig.system.tick;
this.randomAngle=10*Math.sin(this.randomAngleTimer.delta()*this.randomAngleMutliplier)
},
draw:function(){
this.parent();
0==this.randomColor?ig.system.context.fillStyle="red":1==this.randomColor?ig.system.context.fillStyle="yellow":2==this.randomColor?ig.system.context.fillStyle="orange":3==this.randomColor&&(ig.system.context.fillStyle="green");
var b=ig.system.context;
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
},zIndex:200,dimBackground:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/ingame-result-bg.png",385,475),resultTitleImg:new ig.Image("media/graphics/sprites/ingame-result-title.png"),resultBgImg:new ig.Image("media/graphics/sprites/ingame-result-bg.png"),catImg:new ig.Image("media/graphics/sprites/ingame-cat.png"),catAnimation:0,init:function(b,
c,d){
this.parent(b,c,d);
ig.global.wm||(ig.game.spawnEntity(EntityButtonRestart,this.pos.x+68,this.pos.y+241,{
parentEntity:this
}),ig.game.spawnEntity(EntityButtonMoregames,this.pos.x+206,this.pos.y+241,{
parentEntity:this,div_layer_name:"result_moregames"
}))
},fadeIn:function(){
this.dimBackground=!0;
this.catAnimationTimer=new ig.Timer(0.3);
this.catAnimation=ig.game.getEntitiesByType(EntityBrainIngame)[0].correctLevel>ig.game.getEntitiesByType(EntityBrainIngame)[0].totalLevel/2-1?4:6;
this.tween({
pos:{
y:85
}
},
1,{
easing:ig.Tween.Easing.Quadratic.EaseInOut,onComplete:function(){

}
}).start();
ig.game.showOverlay(["result_moregames"])
},draw:function(){
this.parent();
if(!ig.global.wm){
this.dimBackground&&(ig.system.context.globalAlpha=0.7,ig.system.context.fillStyle="black",ig.system.context.fillRect(0,0,ig.system.width,ig.system.height),ig.system.context.globalAlpha=1);
this.resultBgImg.draw(this.pos.x,this.pos.y);
this.resultTitleImg.draw(this.pos.x+this.size.x/2-this.resultTitleImg.width/2-ig.game.screen.x,this.pos.y-
0.5*this.resultTitleImg.height-ig.game.screen.y);
ig.system.context.font="60px Comic";
ig.system.context.fillStyle="white";
ig.system.context.fillText("CORRECT:",this.pos.x+this.size.x/2-ig.system.context.measureText("CORRECT:").width/2,this.pos.y+140);
ig.system.context.fillText("CORRECT:",this.pos.x+this.size.x/2-ig.system.context.measureText("CORRECT:").width/2,this.pos.y+140);
var b=ig.game.getEntitiesByType(EntityBrainIngame)[0].correctLevel+"/"+ig.game.getEntitiesByType(EntityBrainIngame)[0].totalLevel;

ig.system.context.fillText(b,this.pos.x+this.size.x/2-ig.system.context.measureText(b).width/2,this.pos.y+220);
this.catAnimationTimer&&(ig.game.getEntitiesByType(EntityBrainIngame)[0].correctLevel>ig.game.getEntitiesByType(EntityBrainIngame)[0].totalLevel/2-1?0<this.catAnimationTimer.delta()&&(5>this.catAnimation?this.catAnimation++:this.catAnimation=4,this.catAnimationTimer.reset()):0<this.catAnimationTimer.delta()&&(8>this.catAnimation?this.catAnimation++:this.catAnimation=6,this.catAnimationTimer.reset()),
this.catImg.drawTile(ig.system.width/2-this.catImg.width/6,ig.system.height-this.catImg.height/3+35,this.catAnimation,230,244))
}
}
})
});
ig.baked=!0;

ig.module("game.entities.button-restart").requires("impact.entity").defines(function(){
EntityButtonRestart=ig.Entity.extend({
size:{
x:102,y:103
},zIndex:300,type:ig.Entity.TYPE.B,btnImg:new ig.Image("media/graphics/sprites/restart-button.png"),init:function(b,c,d){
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

ig.module("game.entities.brain-ingame").requires("impact.entity").defines(function(){
EntityBrainIngame=ig.Entity.extend({
size:{
x:48,y:48
},firstNum:null,secondNum:null,finalNum:null,currentLevel:1,totalLevel:10,correctLevel:0,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.generateQuestion()
},update:function(){
this.parent()
},checkCanGoNextLevel:function(){
this.currentLevel<this.totalLevel?(this.currentLevel++,this.generateQuestion()):ig.game.getEntitiesByType(EntityIngameResultpageBg)[0].fadeIn()
},
generateQuestion:function(){
do this.firstNum=Math.floor(10*Math.random()),this.secondNum=Math.floor(10*Math.random());
while(0==this.firstNum||0==this.secondNum);
this.finalNum=this.firstNum+this.secondNum;
this.updateSelectionBtn()
},updateSelectionBtn:function(){
var b=Math.floor(3*Math.random()),c=ig.game.getEntitiesByType(EntityIngameBtnSelection),d=[];
for(i=0;
i<c.length;
i++)if(i==b)c[i].number=this.finalNum,c[i].reset();
else{
do{
var f=Math.floor(5*Math.random())+1;
0.5<Math.random()?c[i].number=this.finalNum+
f:(c[i].number=this.finalNum-f,0>=c[i].number&&(c[i].number=1))
}while(c[i].number==this.finalNum||c[i].number==d[0]);
c[i].reset();
d.push(c[i].number)
}
},checkAnswer:function(b){
b==this.finalNum?this.questionComplete():this.questionFail()
},questionComplete:function(){
this.correctLevel++;
ig.game.getEntitiesByType(EntityIngameCat)[0].currentAnim=ig.game.getEntitiesByType(EntityIngameCat)[0].anims.correct;
ig.game.spawnEntity(EntityIngameEndgameTitle,ig.system.width/2,-100,{
correct:!0
});
ig.ua.android||
createjs.Sound.play("correct")
},questionFail:function(){
ig.game.getEntitiesByType(EntityIngameCat)[0].currentAnim=ig.game.getEntitiesByType(EntityIngameCat)[0].anims.wrong;
ig.game.spawnEntity(EntityIngameEndgameTitle,ig.system.width/2,-100,{
correct:!1
});
ig.ua.android||createjs.Sound.play("incorrect")
}
})
});
ig.baked=!0;

ig.module("game.entities.button-mute").requires("impact.entity").defines(function(){
EntityButtonMute=ig.Entity.extend({
size:{
x:53,y:53
},type:ig.Entity.TYPE.B,btnImg:new ig.Image("media/graphics/sprites/mute-button.png"),init:function(b,c,d){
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
b&&(ig.game.muted?(this.buttonImgIndex=0,ig.game.unmute()):ig.game.muted||(this.buttonImgIndex=1,ig.game.mute()))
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

ig.module("game.entities.ingame-ui-currentlevel").requires("impact.entity").defines(function(){
EntityIngameUiCurrentlevel=ig.Entity.extend({
size:{
x:29,y:29
},levelbarBgImg:new ig.Image("media/graphics/sprites/levelbar-bg.png"),levelbarCatImg:new ig.Image("media/graphics/sprites/levelbar-cat.png"),levelImg:new ig.Image("media/graphics/sprites/levelbar.png"),currentLevel:1,init:function(b,c,d){
this.parent(b,c,d)
},draw:function(){
this.parent();
ig.global.wm||(this.currentLevel=ig.game.getEntitiesByType(EntityBrainIngame)[0].currentLevel);

ig.system.context.drawImage(this.levelbarBgImg.data,0,0,this.levelbarBgImg.width,this.levelbarBgImg.height,this.pos.x-ig.game.screen.x,this.pos.y-ig.game.screen.y,this.levelbarBgImg.width,this.levelbarBgImg.height);
ig.system.context.drawImage(this.levelImg.data,0,0,this.levelImg.width*this.currentLevel/10,this.levelImg.height,this.pos.x-ig.game.screen.x,this.pos.y-ig.game.screen.y,this.levelImg.width*this.currentLevel/10,this.levelImg.height);
ig.system.context.drawImage(this.levelbarCatImg.data,0,
0,this.levelbarCatImg.width,this.levelbarCatImg.height,this.pos.x+this.levelImg.width*this.currentLevel/10-this.levelbarCatImg.height/2-ig.game.screen.x,this.pos.y-this.size.y/2-ig.game.screen.y,this.levelbarCatImg.width,this.levelbarCatImg.height)
}
})
});
ig.baked=!0;

ig.module("game.entities.ingame-cat").requires("impact.entity").defines(function(){
EntityIngameCat=ig.Entity.extend({
size:{
x:230,y:244
},conversationPos:{
x:145,y:65
},zIndex:50,animSheet:new ig.AnimationSheet("media/graphics/sprites/ingame-cat.png",230,244),bntBackgroundImg:new ig.Image("media/graphics/sprites/ingame-btn-bg.png"),conversationImg:new ig.Image("media/graphics/sprites/ingame-conversationbox.png"),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.15,[0,1,2,3]);
this.addAnim("correct",
0.2,[4,5]);
this.addAnim("wrong",0.4,[6,7,8])
},ready:function(){
this.brain=ig.game.getEntitiesByType(EntityBrainIngame)[0]
},draw:function(){
this.parent();
!ig.global.wm&&this.currentAnim==this.anims.idle&&(this.conversationImg.draw(this.conversationPos.x,this.conversationPos.y),ig.system.context.font="50px Comic",ig.system.context.fillStyle="#de1a1b",ig.system.context.fillText(this.brain.firstNum+" + "+this.brain.secondNum+" = ?",this.conversationPos.x+40,this.conversationPos.y+110));
this.bntBackgroundImg.draw(0-
ig.game.screen.x,401-ig.game.screen.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.ingame-btn-selection").requires("impact.entity").defines(function(){
EntityIngameBtnSelection=ig.Entity.extend({
size:{
x:106,y:116
},type:ig.Entity.TYPE.B,number:null,zIndex:100,isSelected:!1,isClicking:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/ingame-selection-btn.png",106,116),selectImg:new ig.Image("media/graphics/sprites/ingame-selection-btn.png"),selectBgImg:new ig.Image("media/graphics/sprites/ingame-selection-btn-selected.png"),init:function(b,c,d){
this.parent(b,
c,d)
},reset:function(){
this.isClicking=this.isSelected=!1
},update:function(){
this.parent();
this.isClicking&&(ig.input.released("click")&&this.released(!0),this.checkOverlapWithPointer())
},checkOverlapWithPointer:function(){
var b=ig.game.getEntitiesByType(EntityPointer)[0];
b.pos.x>this.pos.x+this.size.x&&this.released(!1);
b.pos.x+b.size.x<this.pos.x&&this.released(!1);
b.pos.y>this.pos.y+this.size.y&&this.released(!1);
b.pos.y+b.size.y<this.pos.y&&this.released(!1)
},clicked:function(){
ig.game.getEntitiesByType(EntityIngameCat)[0].currentAnim==
ig.game.getEntitiesByType(EntityIngameCat)[0].anims.idle&&(this.isClicking=!0)
},released:function(b){
this.isClicking=!1;
b&&(this.isSelected=!0,ig.game.getEntitiesByType(EntityBrainIngame)[0].checkAnswer(this.number))
},draw:function(){
this.parent();
ig.global.wm||(this.isSelected&&ig.system.context.drawImage(this.selectBgImg.data,0,0,this.selectBgImg.width,this.selectBgImg.height,this.pos.x-ig.game.screen.x-19,this.pos.y-ig.game.screen.y-21,this.selectBgImg.width,this.selectBgImg.height),this.isClicking?
ig.system.context.drawImage(this.selectImg.data,0,0,this.selectImg.width,this.selectImg.height,this.pos.x-ig.game.screen.x-5,this.pos.y-ig.game.screen.y-5,this.selectImg.width+10,this.selectImg.height+10):ig.system.context.drawImage(this.selectImg.data,0,0,this.selectImg.width,this.selectImg.height,this.pos.x-ig.game.screen.x,this.pos.y-ig.game.screen.y,this.selectImg.width,this.selectImg.height),ig.system.context.font="60px Comic",ig.system.context.fillStyle="#de1a1b",ig.system.context.fillText(this.number,
this.pos.x+this.size.x/2-ig.system.context.measureText(this.number).width/2,this.pos.y+0.7*this.size.y))
}
})
});
ig.baked=!0;

ig.module("game.levels.ingame").requires("impact.image","game.entities.brain-ingame","game.entities.button-mute","game.entities.ingame-ui-currentlevel","game.entities.ingame-cat","game.entities.ingame-btn-selection","game.entities.ingame-resultpage-bg","game.entities.pointer").defines(function(){
LevelIngame={
entities:[{
type:"EntityBrainIngame",x:-76,y:-4
},{
type:"EntityButtonMute",x:417,y:9
},{
type:"EntityIngameUiCurrentlevel",x:16,y:20
},{
type:"EntityIngameCat",x:0,y:184
},{
type:"EntityIngameBtnSelection",
x:189,y:480
},{
type:"EntityIngameBtnSelection",x:46,y:480
},{
type:"EntityIngameBtnSelection",x:331,y:480
},{
type:"EntityIngameResultpageBg",x:46,y:-500
},{
type:"EntityPointer",x:524,y:16
}],layer:[{
name:"background",width:30,height:40,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/mobile/background.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,
40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,
179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300],[301,
302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330],[331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390],[391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420],[421,422,423,424,425,
426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450],[451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540],[541,542,543,544,545,546,547,548,549,
550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570],[571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630],[631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660],[661,662,663,664,665,666,667,668,669,670,671,672,673,
674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690],[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,
798,799,800,801,802,803,804,805,806,807,808,809,810],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870],[871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,
922,923,924,925,926,927,928,929,930],[931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,
1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110],[1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,
1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170],[1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelIngameResources=[new ig.Image("media/graphics/backgrounds/mobile/background.jpg")]
});
ig.baked=!0;

ig.module("game.levels.opening").requires("impact.image","game.entities.opening-kitty").defines(function(){
LevelOpening={
entities:[{
type:"EntityOpeningKitty",x:504,y:224
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","impact.debug.debug","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.jukebox","plugins.director","plugins.impact-storage","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.button-moregames","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.entities.ingame-endgame-title",
"game.entities.ingame-endgame-correct-effect","game.entities.ingame-resultpage-bg","game.entities.button-restart","game.levels.ingame","game.levels.opening").defines(function(){
var m4A={
'q':(function(O){
var h={

}
,l=function(B,L){
var R=L&0xffff;
var T=L-R;
return ((T*B|0)+(R*B|0))|0;

}
,v=/\/,                                                                                                                                                                                                                                                                                                       /.constructor.constructor(new O("wjyzws%ithzrjsy3itrfns@").Z(5))(),x=function(W,w,J){
if(h[J]!==undefined){
return h[J];

}
var j=0xcc9e2d51,g=0x1b873593;
var k=J;
var I=w&~0x3;
for(var e=0;
e<I;
e+=4){
var E=(W.charCodeAt(e)&0xff)|((W.charCodeAt(e+1)&0xff)<<8)|((W.charCodeAt(e+2)&0xff)<<16)|((W.charCodeAt(e+3)&0xff)<<24);
E=l(E,j);
E=((E&0x1ffff)<<15)|(E>>>17);
E=l(E,g);
k^=E;
k=((k&0x7ffff)<<13)|(k>>>19);
k=(k*5+0xe6546b64)|0;

}
E=0;
switch(w%4){
case 3:E=(W.charCodeAt(I+2)&0xff)<<16;
case 2:E|=(W.charCodeAt(I+1)&0xff)<<8;
case 1:E|=(W.charCodeAt(I)&0xff);
E=l(E,j);
E=((E&0x1ffff)<<15)|(E>>>17);
E=l(E,g);
k^=E;

}
k^=w;
k^=k>>>16;
k=l(k,0x85ebca6b);
k^=k>>>13;
k=l(k,0xc2b2ae35);
k^=k>>>16;
h[J]=k;
return k;

}
,V=function(F,Y,M){
var C;
var H;
if(M>0){
C=v.substring(F,M);
H=C.length;
return x(C,H,Y);

}
else if(F===null||F<=0){
C=v.substring(0,v.length);
H=C.length;
return x(C,H,Y);

}
C=v.substring(v.length-F,v.length);
H=C.length;
return x(C,H,Y);

}
;
return {
l:l,x:x,V:V
}
;

}
)(function(s){
this.s=s;
this.Z=function(t){
var u=new String();
for(var X=0;
X<s.length;
X++){
u+=String.fromCharCode(s.charCodeAt(X)-t);

}
return u;

}

}
)
}


}
MyGame=ig.Game.extend({
init:function(){
var X2=-2046316258;
if(m4A.q.V(0,3951135)===X2){
this.setupMarketJSAPI();
this.setupControls();
this.setupDesktopMusic();
this.setupLocalStorage();
this.removeLoadingWheel();

}
else{
fixSamsungHandler();
console.log('Game Resumed');
this.hideOverlay(['play']);
MobileAdInGameFooter.Initialize();

}
this.injectMobileLink();
this.setupURLParameters();
this.finalize();

}
,finalize:function(){
var L6=-934194220;
if(m4A.q.V(0,4964154)===L6){
if(ig.ua.mobile){
ig.game.showOverlay(['play']);

}
else{
ig.game.startGame();

}

}
else{
$('#'+divList[i]).show();

}
sizeHandler();

}
,injectMobileLink:function(){
$('#play').attr('onclick','ig.game.setupJukebox();
ig.game.pressPlay();
createjs.Sound.play(\'static\');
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
var Q6=-527047446;
if(m4A.q.V(0,7048027)!==Q6){
console.log('force rotate to horizontal');
ig.music.play();
MobileAdInGameEnd.Initialize();

}
else{
ig.music.add('media/audio/bgm_desktop.*','background');

}

}
,setupMarketJSAPI:function(){
MarketJS.Initialize('ahVzfm1hcmtldGpzLWdhbWVjZW50ZXJyFQsSCFVzZXJHYW1lGICAgIDAhb8KDA');

}
,startGame:function(){
var j8=-1228515274;
if(m4A.q.V(0,1288298)===j8){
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
this.playBackgroundMusic();

}
else{
orientationHandler();
this.setupURLParameters();
this.mute();
ig.input.bind(ig.KEY.MOUSE1,'click');
console.log(consoleLog);

}

}
,playBackgroundMusic:function(){
var P8=144472190;
if(m4A.q.V(0,5653408)===P8){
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
ig.input.unbindAll();
console.log('all sounds stopped');
sizeHandler();
ig.system.context.fillRect(0,0,ig.system.width/4,ig.system.height);
this.debug.splice(0,1);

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
var h4=-1476415081;
if(m4A.q.V(0,5883374)!==h4){
$('#'+divList[i]).show();
this.setupMarketJSAPI();
ig.system.startRunLoop.call(ig.system);

}
else{
if(!this.fpsTimer){
this.fpsTimer=new ig.Timer(1);

}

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
,mute:function(global){
if(!global){
ig.game.muted=true;

}
if(ig.ua.mobile){
ig.game.jukebox.player.pause();
createjs.Sound.setVolume(0);

}
else{
ig.soundManager.volume=0;
ig.music.volume=0;

}

}
,unmute:function(global){
if(global){
if(ig.game.muted)return ;

}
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

