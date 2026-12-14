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
(function(b,c){
function d(j,b,n){
if(n===c&&1===j.nodeType)if(n="data-"+b.replace(sc,"-$1").toLowerCase(),n=j.getAttribute(n),"string"==typeof n){
try{
n="true"===n?!0:"false"===n?!1:"null"===n?null:+n+""===n?+n:tc.test(n)?e.parseJSON(n):n
}catch(v){

}e.data(j,b,n)
}else n=c;
return n
}function f(j){
for(var b in j)if(!("data"===b&&e.isEmptyObject(j[b]))&&"toJSON"!==b)return!1;
return!0
}function g(){
return!1
}function p(){
return!0
}function z(j){
return!j||!j.parentNode||11===j.parentNode.nodeType
}function q(j,
b){
do j=j[b];
while(j&&1!==j.nodeType);
return j
}function x(j,b,c){
b=b||0;
if(e.isFunction(b))return e.grep(j,function(j,e){
return!!b.call(j,e,j)===c
});
if(b.nodeType)return e.grep(j,function(j){
return j===b===c
});
if("string"==typeof b){
var v=e.grep(j,function(j){
return 1===j.nodeType
});
if(uc.test(b))return e.filter(b,v,!c);
b=e.filter(b,v)
}return e.grep(j,function(j){
return 0<=e.inArray(j,b)===c
})
}function A(j){
var b=wb.split("|");
j=j.createDocumentFragment();
if(j.createElement)for(;
b.length;
)j.createElement(b.pop());

return j
}function C(j,b){
if(1===b.nodeType&&e.hasData(j)){
var c,v,d;
v=e._data(j);
var s=e._data(b,v),l=v.events;
if(l)for(c in delete s.handle,s.events={

},l){
v=0;
for(d=l[c].length;
v<d;
v++)e.event.add(b,c,l[c][v])
}s.data&&(s.data=e.extend({

},s.data))
}
}function m(j,b){
var c;
1===b.nodeType&&(b.clearAttributes&&b.clearAttributes(),b.mergeAttributes&&b.mergeAttributes(j),c=b.nodeName.toLowerCase(),"object"===c?(b.parentNode&&(b.outerHTML=j.outerHTML),e.support.html5Clone&&j.innerHTML&&!e.trim(b.innerHTML)&&
(b.innerHTML=j.innerHTML)):"input"===c&&xb.test(j.type)?(b.defaultChecked=b.checked=j.checked,b.value!==j.value&&(b.value=j.value)):"option"===c?b.selected=j.defaultSelected:"input"===c||"textarea"===c?b.defaultValue=j.defaultValue:"script"===c&&b.text!==j.text&&(b.text=j.text),b.removeAttribute(e.expando))
}function r(j){
return"undefined"!=typeof j.getElementsByTagName?j.getElementsByTagName("*"):"undefined"!=typeof j.querySelectorAll?j.querySelectorAll("*"):[]
}function u(j){
xb.test(j.type)&&(j.defaultChecked=
j.checked)
}function y(j,b){
if(b in j)return b;
for(var c=b.charAt(0).toUpperCase()+b.slice(1),e=b,d=yb.length;
d--;
)if(b=yb[d]+c,b in j)return b;
return e
}function M(j,b){
return j=b||j,"none"===e.css(j,"display")||!e.contains(j.ownerDocument,j)
}function L(j,b){
for(var c,v,d=[],s=0,l=j.length;
s<l;
s++)c=j[s],c.style&&(d[s]=e._data(c,"olddisplay"),b?(!d[s]&&"none"===c.style.display&&(c.style.display=""),""===c.style.display&&M(c)&&(d[s]=e._data(c,"olddisplay",J(c.nodeName)))):(v=Q(c,"display"),!d[s]&&"none"!==
v&&e._data(c,"olddisplay",v)));
for(s=0;
s<l;
s++)if(c=j[s],c.style&&(!b||"none"===c.style.display||""===c.style.display))c.style.display=b?d[s]||"":"none";
return j
}function E(j,b,c){
return(j=vc.exec(b))?Math.max(0,j[1]-(c||0))+(j[2]||"px"):b
}function Xa(j,b,c,v){
b=c===(v?"border":"content")?4:"width"===b?1:0;
for(var d=0;
4>b;
b+=2)"margin"===c&&(d+=e.css(j,c+ea[b],!0)),v?("content"===c&&(d-=parseFloat(Q(j,"padding"+ea[b]))||0),"margin"!==c&&(d-=parseFloat(Q(j,"border"+ea[b]+"Width"))||0)):(d+=parseFloat(Q(j,
"padding"+ea[b]))||0,"padding"!==c&&(d+=parseFloat(Q(j,"border"+ea[b]+"Width"))||0));
return d
}function K(j,b,c){
var v="width"===b?j.offsetWidth:j.offsetHeight,d=!0,s=e.support.boxSizing&&"border-box"===e.css(j,"boxSizing");
if(0>=v||null==v){
v=Q(j,b);
if(0>v||null==v)v=j.style[b];
if(ya.test(v))return v;
d=s&&(e.support.boxSizingReliable||v===j.style[b]);
v=parseFloat(v)||0
}return v+Xa(j,b,c||(s?"border":"content"),d)+"px"
}function J(j){
if(Ya[j])return Ya[j];
var b=e("<"+j+">").appendTo(D.body),c=b.css("display");

b.remove();
if("none"===c||""===c){
la=D.body.appendChild(la||e.extend(D.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!ma||!la.createElement)ma=(la.contentWindow||la.contentDocument).document,ma.write("<!doctype html><html><body>"),ma.close();
b=ma.body.appendChild(ma.createElement(j));
c=Q(b,"display");
D.body.removeChild(la)
}return Ya[j]=c,c
}function P(j,b,c,v){
var d;
if(e.isArray(b))e.each(b,function(b,t){
c||wc.test(j)?v(j,t):P(j+"["+("object"==typeof t?b:"")+"]",t,c,v)
});
else if(!c&&
"object"===e.type(b))for(d in b)P(j+"["+d+"]",b[d],c,v);
else v(j,b)
}function za(j){
return function(b,c){
"string"!=typeof b&&(c=b,b="*");
var v,d,s=b.toLowerCase().split(fa),l=0,m=s.length;
if(e.isFunction(c))for(;
l<m;
l++)v=s[l],(d=/^\+/.test(v))&&(v=v.substr(1)||"*"),v=j[v]=j[v]||[],v[d?"unshift":"push"](c)
}
}function na(j,b,n,e,d,s){
d=d||b.dataTypes[0];
s=s||{

};
s[d]=!0;
var l;
d=j[d];
for(var m=0,f=d?d.length:0,g=j===Za;
m<f&&(g||!l);
m++)l=d[m](b,n,e),"string"==typeof l&&(!g||s[l]?l=c:(b.dataTypes.unshift(l),
l=na(j,b,n,e,l,s)));
return(g||!l)&&!s["*"]&&(l=na(j,b,n,e,"*",s)),l
}function sa(j,b){
var n,v,d=e.ajaxSettings.flatOptions||{

};
for(n in b)b[n]!==c&&((d[n]?j:v||(v={

}))[n]=b[n]);
v&&e.extend(!0,j,v)
}function zb(){
try{
return new b.XMLHttpRequest
}catch(j){

}
}function Ab(){
return setTimeout(function(){
Aa=c
},0),Aa=e.now()
}function Bb(j,b,c){
var v,d=0,s=Ba.length,l=e.Deferred().always(function(){
delete m.elem
}),m=function(){
for(var b=Aa||Ab(),b=Math.max(0,f.startTime+f.duration-b),t=1-(b/f.duration||0),c=
0,n=f.tweens.length;
c<n;
c++)f.tweens[c].run(t);
return l.notifyWith(j,[f,t,b]),1>t&&n?b:(l.resolveWith(j,[f]),!1)
},f=l.promise({
elem:j,props:e.extend({

},b),opts:e.extend(!0,{
specialEasing:{

}
},c),originalProperties:b,originalOptions:c,startTime:Aa||Ab(),duration:c.duration,tweens:[],createTween:function(b,t){
var c=e.Tween(j,f.opts,b,t,f.opts.specialEasing[b]||f.opts.easing);
return f.tweens.push(c),c
},stop:function(b){
for(var t=0,c=b?f.tweens.length:0;
t<c;
t++)f.tweens[t].run(1);
return b?l.resolveWith(j,
[f,b]):l.rejectWith(j,[f,b]),this
}
});
b=f.props;
c=f.opts.specialEasing;
var g,r,u,q;
for(v in b)if(g=e.camelCase(v),r=c[g],u=b[v],e.isArray(u)&&(r=u[1],u=b[v]=u[0]),v!==g&&(b[g]=u,delete b[v]),(q=e.cssHooks[g])&&"expand"in q)for(v in u=q.expand(u),delete b[g],u)v in b||(b[v]=u[v],c[v]=r);
else c[g]=r;
for(;
d<s;
d++)if(v=Ba[d].call(f,j,b,f.opts))return v;
var p=f;
e.each(b,function(j,b){
for(var t=(ta[j]||[]).concat(ta["*"]),c=0,n=t.length;
c<n&&!t[c].call(p,j,b);
c++);

});
return e.isFunction(f.opts.start)&&f.opts.start.call(j,
f),e.fx.timer(e.extend(m,{
anim:f,queue:f.opts.queue,elem:j
})),f.progress(f.opts.progress).done(f.opts.done,f.opts.complete).fail(f.opts.fail).always(f.opts.always)
}function S(j,b,c,e,d){
return new S.prototype.init(j,b,c,e,d)
}function Ca(j,b){
var c,e={
height:j
},d=0;
for(b=b?1:0;
4>d;
d+=2-b)c=ea[d],e["margin"+c]=e["padding"+c]=j;
return b&&(e.opacity=e.width=j),e
}function Cb(j){
return e.isWindow(j)?j:9===j.nodeType?j.defaultView||j.parentWindow:!1
}var Db,Da,D=b.document,yc=b.location,zc=b.navigator,Ac=
b.jQuery,Bc=b.$,Eb=Array.prototype.push,Z=Array.prototype.slice,Fb=Array.prototype.indexOf,Cc=Object.prototype.toString,$a=Object.prototype.hasOwnProperty,ab=String.prototype.trim,e=function(j,b){
return new e.fn.init(j,b,Db)
},Ea=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Dc=/\S/,fa=/\s+/,Ec=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Fc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Gb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Gc=/^[\],:{

}\s]*$/,Hc=/(?:^|:|,)(?:\s*\[)+/g,Ic=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,Jc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,
Kc=/^-ms-/,Lc=/-([\da-z])/gi,Mc=function(j,b){
return(b+"").toUpperCase()
},Fa=function(){
D.addEventListener?(D.removeEventListener("DOMContentLoaded",Fa,!1),e.ready()):"complete"===D.readyState&&(D.detachEvent("onreadystatechange",Fa),e.ready())
},Hb={

};
e.fn=e.prototype={
constructor:e,init:function(j,b,n){
var v,d;
if(!j)return this;
if(j.nodeType)return this.context=this[0]=j,this.length=1,this;
if("string"==typeof j){
"<"===j.charAt(0)&&">"===j.charAt(j.length-1)&&3<=j.length?v=[null,j,null]:v=Fc.exec(j);

if(v&&(v[1]||!b)){
if(v[1])return b=b instanceof e?b[0]:b,d=b&&b.nodeType?b.ownerDocument||b:D,j=e.parseHTML(v[1],d,!0),Gb.test(v[1])&&e.isPlainObject(b)&&this.attr.call(j,b,!0),e.merge(this,j);
if((b=D.getElementById(v[2]))&&b.parentNode){
if(b.id!==v[2])return n.find(j);
this.length=1;
this[0]=b
}return this.context=D,this.selector=j,this
}return!b||b.jquery?(b||n).find(j):this.constructor(b).find(j)
}return e.isFunction(j)?n.ready(j):(j.selector!==c&&(this.selector=j.selector,this.context=j.context),e.makeArray(j,
this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return Z.call(this)
},get:function(j){
return null==j?this.toArray():0>j?this[this.length+j]:this[j]
},pushStack:function(j,b,c){
j=e.merge(this.constructor(),j);
return j.prevObject=this,j.context=this.context,"find"===b?j.selector=this.selector+(this.selector?" ":"")+c:b&&(j.selector=this.selector+"."+b+"("+c+")"),j
},each:function(j,b){
return e.each(this,j,b)
},ready:function(j){
return e.ready.promise().done(j),
this
},eq:function(j){
return j=+j,-1===j?this.slice(j):this.slice(j,j+1)
},first:function(){
return this.eq(0)
},last:function(){
return this.eq(-1)
},slice:function(){
return this.pushStack(Z.apply(this,arguments),"slice",Z.call(arguments).join(","))
},map:function(j){
return this.pushStack(e.map(this,function(b,c){
return j.call(b,c,b)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Eb,sort:[].sort,splice:[].splice
};
e.fn.init.prototype=e.fn;
e.extend=e.fn.extend=function(){
var j,b,
n,v,d,s,l=arguments[0]||{

},f=1,m=arguments.length,g=!1;
"boolean"==typeof l&&(g=l,l=arguments[1]||{

},f=2);
"object"!=typeof l&&!e.isFunction(l)&&(l={

});
for(m===f&&(l=this,--f);
f<m;
f++)if(null!=(j=arguments[f]))for(b in j)n=l[b],v=j[b],l!==v&&(g&&v&&(e.isPlainObject(v)||(d=e.isArray(v)))?(d?(d=!1,s=n&&e.isArray(n)?n:[]):s=n&&e.isPlainObject(n)?n:{

},l[b]=e.extend(g,s,v)):v!==c&&(l[b]=v));
return l
};
e.extend({
noConflict:function(j){
return b.$===e&&(b.$=Bc),j&&b.jQuery===e&&(b.jQuery=Ac),e
},isReady:!1,readyWait:1,
holdReady:function(j){
j?e.readyWait++:e.ready(!0)
},ready:function(j){
if(!(!0===j?--e.readyWait:e.isReady)){
if(!D.body)return setTimeout(e.ready,1);
e.isReady=!0;
!0!==j&&0<--e.readyWait||(Da.resolveWith(D,[e]),e.fn.trigger&&e(D).trigger("ready").off("ready"))
}
},isFunction:function(j){
return"function"===e.type(j)
},isArray:Array.isArray||function(j){
return"array"===e.type(j)
},isWindow:function(j){
return null!=j&&j==j.window
},isNumeric:function(j){
return!isNaN(parseFloat(j))&&isFinite(j)
},type:function(j){
return null==
j?String(j):Hb[Cc.call(j)]||"object"
},isPlainObject:function(j){
if(!j||"object"!==e.type(j)||j.nodeType||e.isWindow(j))return!1;
try{
if(j.constructor&&!$a.call(j,"constructor")&&!$a.call(j.constructor.prototype,"isPrototypeOf"))return!1
}catch(b){
return!1
}for(var n in j);
return n===c||$a.call(j,n)
},isEmptyObject:function(j){
for(var b in j)return!1;
return!0
},error:function(j){
throw Error(j);

},parseHTML:function(j,b,c){
var v;
return!j||"string"!=typeof j?null:("boolean"==typeof b&&(c=b,b=0),b=b||D,(v=
Gb.exec(j))?[b.createElement(v[1])]:(v=e.buildFragment([j],b,c?null:[]),e.merge([],(v.cacheable?e.clone(v.fragment):v.fragment).childNodes)))
},parseJSON:function(j){
if(!j||"string"!=typeof j)return null;
j=e.trim(j);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(j);
if(Gc.test(j.replace(Ic,"@").replace(Jc,"]").replace(Hc,"")))return(new Function("return "+j))();
e.error("Invalid JSON: "+j)
},parseXML:function(j){
var t,n;
if(!j||"string"!=typeof j)return null;
try{
b.DOMParser?(n=new DOMParser,t=n.parseFromString(j,
"text/xml")):(t=new ActiveXObject("Microsoft.XMLDOM"),t.async="false",t.loadXML(j))
}catch(v){
t=c
}return(!t||!t.documentElement||t.getElementsByTagName("parsererror").length)&&e.error("Invalid XML: "+j),t
},noop:function(){

},globalEval:function(j){
j&&Dc.test(j)&&(b.execScript||function(j){
b.eval.call(b,j)
})(j)
},camelCase:function(b){
return b.replace(Kc,"ms-").replace(Lc,Mc)
},nodeName:function(b,c){
return b.nodeName&&b.nodeName.toLowerCase()===c.toLowerCase()
},each:function(b,t,n){
var v,d=0,s=b.length,
l=s===c||e.isFunction(b);
if(n)if(l)for(v in b){
if(!1===t.apply(b[v],n))break
}else for(;
d<s&&!1!==t.apply(b[d++],n);
);
else if(l)for(v in b){
if(!1===t.call(b[v],v,b[v]))break
}else for(;
d<s&&!1!==t.call(b[d],d,b[d++]);
);
return b
},trim:ab&&!ab.call("\ufeff\u00a0")?function(b){
return null==b?"":ab.call(b)
}:function(b){
return null==b?"":(b+"").replace(Ec,"")
},makeArray:function(b,c){
var n,v=c||[];
return null!=b&&(n=e.type(b),null==b.length||"string"===n||"function"===n||"regexp"===n||e.isWindow(b)?Eb.call(v,
b):e.merge(v,b)),v
},inArray:function(b,c,n){
var e;
if(c){
if(Fb)return Fb.call(c,b,n);
e=c.length;
for(n=n?0>n?Math.max(0,e+n):n:0;
n<e;
n++)if(n in c&&c[n]===b)return n
}return-1
},merge:function(b,t){
var n=t.length,e=b.length,d=0;
if("number"==typeof n)for(;
d<n;
d++)b[e++]=t[d];
else for(;
t[d]!==c;
)b[e++]=t[d++];
return b.length=e,b
},grep:function(b,c,n){
var e,d=[],s=0,l=b.length;
for(n=!!n;
s<l;
s++)e=!!c(b[s],s),n!==e&&d.push(b[s]);
return d
},map:function(b,t,n){
var v,d,s=[],l=0,f=b.length;
if(b instanceof e||
f!==c&&"number"==typeof f&&(0<f&&b[0]&&b[f-1]||0===f||e.isArray(b)))for(;
l<f;
l++)v=t(b[l],l,n),null!=v&&(s[s.length]=v);
else for(d in b)v=t(b[d],d,n),null!=v&&(s[s.length]=v);
return s.concat.apply([],s)
},guid:1,proxy:function(b,t){
var n,v,d;
return"string"==typeof t&&(n=b[t],t=b,b=n),e.isFunction(b)?(v=Z.call(arguments,2),d=function(){
return b.apply(t,v.concat(Z.call(arguments)))
},d.guid=b.guid=b.guid||e.guid++,d):c
},access:function(b,t,n,v,d,s,l){
var f,m=null==n,g=0,r=b.length;
if(n&&"object"==typeof n){
for(g in n)e.access(b,
t,g,n[g],1,s,v);
d=1
}else if(v!==c){
f=l===c&&e.isFunction(v);
m&&(f?(f=t,t=function(b,j,c){
return f.call(e(b),c)
}):(t.call(b,v),t=null));
if(t)for(;
g<r;
g++)t(b[g],n,f?v.call(b[g],g,t(b[g],n)):v,l);
d=1
}return d?b:m?t.call(b):r?t(b[0],n):s
},now:function(){
return(new Date).getTime()
}
});
e.ready.promise=function(j){
if(!Da)if(Da=e.Deferred(),"complete"===D.readyState)setTimeout(e.ready,1);
else if(D.addEventListener)D.addEventListener("DOMContentLoaded",Fa,!1),b.addEventListener("load",e.ready,!1);
else{
D.attachEvent("onreadystatechange",
Fa);
b.attachEvent("onload",e.ready);
var c=!1;
try{
c=null==b.frameElement&&D.documentElement
}catch(n){

}c&&c.doScroll&&function B(){
if(!e.isReady){
try{
c.doScroll("left")
}catch(b){
return setTimeout(B,50)
}e.ready()
}
}()
}return Da.promise(j)
};
e.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,c){
Hb["[object "+c+"]"]=c.toLowerCase()
});
Db=e(D);
var Ib={

};
e.Callbacks=function(b){
var t;
if("string"==typeof b){
if(!(t=Ib[b])){
t=b;
var n=Ib[t]={

};
t=(e.each(t.split(fa),function(b,
j){
n[j]=!0
}),n)
}
}else t=e.extend({

},b);
b=t;
var v,d,s,l,f,m,g=[],r=!b.once&&[],u=function(c){
v=b.memory&&c;
d=!0;
m=l||0;
l=0;
f=g.length;
for(s=!0;
g&&m<f;
m++)if(!1===g[m].apply(c[0],c[1])&&b.stopOnFalse){
v=!1;
break
}s=!1;
g&&(r?r.length&&u(r.shift()):v?g=[]:q.disable())
},q={
add:function(){
if(g){
var c=g.length;
(function xc(c){
e.each(c,function(c,t){
var n=e.type(t);
"function"===n&&(!b.unique||!q.has(t))?g.push(t):t&&t.length&&"string"!==n&&xc(t)
})
})(arguments);
s?f=g.length:v&&(l=c,u(v))
}return this
},remove:function(){
return g&&
e.each(arguments,function(b,j){
for(var c;
-1<(c=e.inArray(j,g,c));
)g.splice(c,1),s&&(c<=f&&f--,c<=m&&m--)
}),this
},has:function(b){
return-1<e.inArray(b,g)
},empty:function(){
return g=[],this
},disable:function(){
return g=r=v=c,this
},disabled:function(){
return!g
},lock:function(){
return r=c,v||q.disable(),this
},locked:function(){
return!r
},fireWith:function(b,j){
return j=j||[],j=[b,j.slice?j.slice():j],g&&(!d||r)&&(s?r.push(j):u(j)),this
},fire:function(){
return q.fireWith(this,arguments),this
},fired:function(){
return!!d
}
};

return q
};
e.extend({
Deferred:function(b){
var c=[["resolve","done",e.Callbacks("once memory"),"resolved"],["reject","fail",e.Callbacks("once memory"),"rejected"],["notify","progress",e.Callbacks("memory")]],n="pending",d={
state:function(){
return n
},always:function(){
return B.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return e.Deferred(function(j){
e.each(c,function(c,t){
var n=t[0],d=b[c];
B[t[1]](e.isFunction(d)?function(){
var b=d.apply(this,arguments);
b&&e.isFunction(b.promise)?
b.promise().done(j.resolve).fail(j.reject).progress(j.notify):j[n+"With"](this===B?j:this,[b])
}:j[n])
});
b=null
}).promise()
},promise:function(b){
return null!=b?e.extend(b,d):d
}
},B={

};
return d.pipe=d.then,e.each(c,function(b,j){
var e=j[2],f=j[3];
d[j[1]]=e.add;
f&&e.add(function(){
n=f
},c[b^1][2].disable,c[2][2].lock);
B[j[0]]=e.fire;
B[j[0]+"With"]=e.fireWith
}),d.promise(B),b&&b.call(B,B),B
},when:function(b){
var c=0,n=Z.call(arguments),d=n.length,B=1!==d||b&&e.isFunction(b.promise)?d:0,s=1===B?b:e.Deferred(),
l=function(b,j,c){
return function(t){
j[b]=this;
c[b]=1<arguments.length?Z.call(arguments):t;
c===f?s.notifyWith(j,c):--B||s.resolveWith(j,c)
}
},f,m,g;
if(1<d){
f=Array(d);
m=Array(d);
for(g=Array(d);
c<d;
c++)n[c]&&e.isFunction(n[c].promise)?n[c].promise().done(l(c,g,n)).fail(s.reject).progress(l(c,m,f)):--B
}return B||s.resolveWith(g,n),s.promise()
}
});
var Nc=e,bb,O,Ga,ga,Ha,Ia,T,ha,Ja,cb,ua,Jb,I=D.createElement("div");
I.setAttribute("className","t");
I.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";

Ga=I.getElementsByTagName("*");
ga=I.getElementsByTagName("a")[0];
ga.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Ga||!Ga.length)bb={

};
else{
Ha=D.createElement("select");
Ia=Ha.appendChild(D.createElement("option"));
T=I.getElementsByTagName("input")[0];
O={
leadingWhitespace:3===I.firstChild.nodeType,tbody:!I.getElementsByTagName("tbody").length,htmlSerialize:!!I.getElementsByTagName("link").length,style:/top/.test(ga.getAttribute("style")),hrefNormalized:"/a"===ga.getAttribute("href"),opacity:/^0.5/.test(ga.style.opacity),
cssFloat:!!ga.style.cssFloat,checkOn:"on"===T.value,optSelected:Ia.selected,getSetAttribute:"t"!==I.className,enctype:!!D.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==D.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===D.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
T.checked=!0;
O.noCloneChecked=T.cloneNode(!0).checked;

Ha.disabled=!0;
O.optDisabled=!Ia.disabled;
try{
delete I.test
}catch(Pd){
O.deleteExpando=!1
}!I.addEventListener&&I.attachEvent&&I.fireEvent&&(I.attachEvent("onclick",Jb=function(){
O.noCloneEvent=!1
}),I.cloneNode(!0).fireEvent("onclick"),I.detachEvent("onclick",Jb));
T=D.createElement("input");
T.value="t";
T.setAttribute("type","radio");
O.radioValue="t"===T.value;
T.setAttribute("checked","checked");
T.setAttribute("name","t");
I.appendChild(T);
ha=D.createDocumentFragment();
ha.appendChild(I.lastChild);
O.checkClone=
ha.cloneNode(!0).cloneNode(!0).lastChild.checked;
O.appendChecked=T.checked;
ha.removeChild(T);
ha.appendChild(I);
if(I.attachEvent)for(cb in{
submit:!0,change:!0,focusin:!0
})Ja="on"+cb,(ua=Ja in I)||(I.setAttribute(Ja,"return;
"),ua="function"==typeof I[Ja]),O[cb+"Bubbles"]=ua;
bb=(e(function(){
var j,c,n,e,d=D.getElementsByTagName("body")[0];
d&&(j=D.createElement("div"),j.style.cssText="visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",d.insertBefore(j,d.firstChild),c=D.createElement("div"),
j.appendChild(c),c.innerHTML="<table><tr><td></td><td>t</td></tr></table>",n=c.getElementsByTagName("td"),n[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",ua=0===n[0].offsetHeight,n[0].style.display="",n[1].style.display="none",O.reliableHiddenOffsets=ua&&0===n[0].offsetHeight,c.innerHTML="",c.style.cssText="box-sizing:border-box;
-moz-box-sizing:border-box;
-webkit-box-sizing:border-box;
padding:1px;
border:1px;
display:block;
width:4px;
margin-top:1%;
position:absolute;
top:1%;
",O.boxSizing=
4===c.offsetWidth,O.doesNotIncludeMarginInBodyOffset=1!==d.offsetTop,b.getComputedStyle&&(O.pixelPosition="1%"!==(b.getComputedStyle(c,null)||{

}).top,O.boxSizingReliable="4px"===(b.getComputedStyle(c,null)||{
width:"4px"
}).width,e=D.createElement("div"),e.style.cssText=c.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",e.style.marginRight=e.style.width="0",c.style.width="1px",c.appendChild(e),O.reliableMarginRight=!parseFloat((b.getComputedStyle(e,null)||{

}).marginRight)),
"undefined"!=typeof c.style.zoom&&(c.innerHTML="",c.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",O.inlineBlockNeedsLayout=3===c.offsetWidth,c.style.display="block",c.style.overflow="visible",c.innerHTML="<div></div>",c.firstChild.style.width="5px",O.shrinkWrapBlocks=3!==c.offsetWidth,j.style.zoom=1),d.removeChild(j))
}),ha.removeChild(I),Ga=ga=Ha=Ia=T=ha=I=null,O)
}Nc.support=bb;
var tc=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,sc=/([A-Z])/g;

e.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(e.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(b){
return b=b.nodeType?e.cache[b[e.expando]]:b[e.expando],!!b&&!f(b)
},data:function(b,t,n,d){
if(e.acceptData(b)){
var B,s,l=e.expando,f="string"==typeof t,m=b.nodeType,g=m?e.cache:b,r=m?b[l]:b[l]&&l;
if(r&&g[r]&&(d||g[r].data)||!(f&&n===c)){
r||(m?b[l]=r=e.deletedIds.pop()||e.guid++:r=l);
g[r]||(g[r]={

},
m||(g[r].toJSON=e.noop));
if("object"==typeof t||"function"==typeof t)d?g[r]=e.extend(g[r],t):g[r].data=e.extend(g[r].data,t);
return B=g[r],d||(B.data||(B.data={

}),B=B.data),n!==c&&(B[e.camelCase(t)]=n),f?(s=B[t],null==s&&(s=B[e.camelCase(t)])):s=B,s
}
}
},removeData:function(b,c,n){
if(e.acceptData(b)){
var d,B,s,l=b.nodeType,m=l?e.cache:b,g=l?b[e.expando]:e.expando;
if(m[g]){
if(c&&(d=n?m[g]:m[g].data)){
e.isArray(c)||(c in d?c=[c]:(c=e.camelCase(c),c in d?c=[c]:c=c.split(" ")));
B=0;
for(s=c.length;
B<s;
B++)delete d[c[B]];

if(!(n?f:e.isEmptyObject)(d))return
}if(n||!(delete m[g].data,!f(m[g])))l?e.cleanData([b],!0):e.support.deleteExpando||m!=m.window?delete m[g]:m[g]=null
}
}
},_data:function(b,c,n){
return e.data(b,c,n,!0)
},acceptData:function(b){
var c=b.nodeName&&e.noData[b.nodeName.toLowerCase()];
return!c||!0!==c&&b.getAttribute("classid")===c
}
});
e.fn.extend({
data:function(b,t){
var n,v,B,s,l,f=this[0],m=0,g=null;
if(b===c){
if(this.length&&(g=e.data(f),1===f.nodeType&&!e._data(f,"parsedAttrs"))){
B=f.attributes;
for(l=B.length;
m<
l;
m++)s=B[m].name,s.indexOf("data-")||(s=e.camelCase(s.substring(5)),d(f,s,g[s]));
e._data(f,"parsedAttrs",!0)
}return g
}return"object"==typeof b?this.each(function(){
e.data(this,b)
}):(n=b.split(".",2),n[1]=n[1]?"."+n[1]:"",v=n[1]+"!",e.access(this,function(t){
if(t===c)return g=this.triggerHandler("getData"+v,[n[0]]),g===c&&f&&(g=e.data(f,b),g=d(f,b,g)),g===c&&n[1]?this.data(n[0]):g;
n[1]=t;
this.each(function(){
var c=e(this);
c.triggerHandler("setData"+v,n);
e.data(this,b,t);
c.triggerHandler("changeData"+
v,n)
})
},null,t,1<arguments.length,null,!1))
},removeData:function(b){
return this.each(function(){
e.removeData(this,b)
})
}
});
e.extend({
queue:function(b,c,n){
var d;
if(b)return c=(c||"fx")+"queue",d=e._data(b,c),n&&(!d||e.isArray(n)?d=e._data(b,c,e.makeArray(n)):d.push(n)),d||[]
},dequeue:function(b,c){
c=c||"fx";
var n=e.queue(b,c),d=n.length,B=n.shift(),s=e._queueHooks(b,c),l=function(){
e.dequeue(b,c)
};
"inprogress"===B&&(B=n.shift(),d--);
B&&("fx"===c&&n.unshift("inprogress"),delete s.stop,B.call(b,l,s));

!d&&s&&s.empty.fire()
},_queueHooks:function(b,c){
var n=c+"queueHooks";
return e._data(b,n)||e._data(b,n,{
empty:e.Callbacks("once memory").add(function(){
e.removeData(b,c+"queue",!0);
e.removeData(b,n,!0)
})
})
}
});
e.fn.extend({
queue:function(b,t){
var n=2;
return"string"!=typeof b&&(t=b,b="fx",n--),arguments.length<n?e.queue(this[0],b):t===c?this:this.each(function(){
var c=e.queue(this,b,t);
e._queueHooks(this,b);
"fx"===b&&"inprogress"!==c[0]&&e.dequeue(this,b)
})
},dequeue:function(b){
return this.each(function(){
e.dequeue(this,
b)
})
},delay:function(b,c){
return b=e.fx?e.fx.speeds[b]||b:b,c=c||"fx",this.queue(c,function(c,t){
var e=setTimeout(c,b);
t.stop=function(){
clearTimeout(e)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,t){
var n,d=1,B=e.Deferred(),s=this,l=this.length,f=function(){
--d||B.resolveWith(s,[s])
};
"string"!=typeof b&&(t=b,b=c);
for(b=b||"fx";
l--;
)(n=e._data(s[l],b+"queueHooks"))&&n.empty&&(d++,n.empty.add(f));
return f(),B.promise(t)
}
});
var ba,Kb,Lb,Mb=/[\t\r\n]/g,Oc=/\r/g,Pc=/^(?:button|input)$/i,
Qc=/^(?:button|input|object|select|textarea)$/i,Rc=/^a(?:rea|)$/i,Nb=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Ob=e.support.getSetAttribute;
e.fn.extend({
attr:function(b,c){
return e.access(this,e.attr,b,c,1<arguments.length)
},removeAttr:function(b){
return this.each(function(){
e.removeAttr(this,b)
})
},prop:function(b,c){
return e.access(this,e.prop,b,c,1<arguments.length)
},removeProp:function(b){
return b=e.propFix[b]||
b,this.each(function(){
try{
this[b]=c,delete this[b]
}catch(t){

}
})
},addClass:function(b){
var c,n,d,B,s,l,f;
if(e.isFunction(b))return this.each(function(c){
e(this).addClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b){
c=b.split(fa);
n=0;
for(d=this.length;
n<d;
n++)if(B=this[n],1===B.nodeType)if(!B.className&&1===c.length)B.className=b;
else{
s=" "+B.className+" ";
l=0;
for(f=c.length;
l<f;
l++)0>s.indexOf(" "+c[l]+" ")&&(s+=c[l]+" ");
B.className=e.trim(s)
}
}return this
},removeClass:function(b){
var t,
n,d,B,s,l,f;
if(e.isFunction(b))return this.each(function(c){
e(this).removeClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b||b===c){
t=(b||"").split(fa);
l=0;
for(f=this.length;
l<f;
l++)if(d=this[l],1===d.nodeType&&d.className){
n=(" "+d.className+" ").replace(Mb," ");
B=0;
for(s=t.length;
B<s;
B++)for(;
0<=n.indexOf(" "+t[B]+" ");
)n=n.replace(" "+t[B]+" "," ");
d.className=b?e.trim(n):""
}
}return this
},toggleClass:function(b,c){
var n=typeof b,d="boolean"==typeof c;
return e.isFunction(b)?this.each(function(n){
e(this).toggleClass(b.call(this,
n,this.className,c),c)
}):this.each(function(){
if("string"===n)for(var B,s=0,l=e(this),f=c,m=b.split(fa);
B=m[s++];
)f=d?f:!l.hasClass(B),l[f?"addClass":"removeClass"](B);
else if("undefined"===n||"boolean"===n)this.className&&e._data(this,"__className__",this.className),this.className=this.className||!1===b?"":e._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var c=0,n=this.length;
c<n;
c++)if(1===this[c].nodeType&&0<=(" "+this[c].className+" ").replace(Mb," ").indexOf(b))return!0;

return!1
},val:function(b){
var t,n,d,B=this[0];
if(arguments.length)return d=e.isFunction(b),this.each(function(n){
var l,B=e(this);
if(1===this.nodeType&&(d?l=b.call(this,n,B.val()):l=b,null==l?l="":"number"==typeof l?l+="":e.isArray(l)&&(l=e.map(l,function(b){
return null==b?"":b+""
})),t=e.valHooks[this.type]||e.valHooks[this.nodeName.toLowerCase()],!t||!("set"in t)||t.set(this,l,"value")===c))this.value=l
});
if(B)return t=e.valHooks[B.type]||e.valHooks[B.nodeName.toLowerCase()],t&&"get"in t&&(n=t.get(B,
"value"))!==c?n:(n=B.value,"string"==typeof n?n.replace(Oc,""):null==n?"":n)
}
});
e.extend({
valHooks:{
option:{
get:function(b){
var c=b.attributes.value;
return!c||c.specified?b.value:b.text
}
},select:{
get:function(b){
var c,n,d=b.selectedIndex,B=[],s=b.options,l="select-one"===b.type;
if(0>d)return null;
b=l?d:0;
for(n=l?d+1:s.length;
b<n;
b++)if(c=s[b],c.selected&&(e.support.optDisabled?!c.disabled:null===c.getAttribute("disabled"))&&(!c.parentNode.disabled||!e.nodeName(c.parentNode,"optgroup"))){
c=e(c).val();

if(l)return c;
B.push(c)
}return l&&!B.length&&s.length?e(s[d]).val():B
},set:function(b,c){
var n=e.makeArray(c);
return e(b).find("option").each(function(){
this.selected=0<=e.inArray(e(this).val(),n)
}),n.length||(b.selectedIndex=-1),n
}
}
},attrFn:{

},attr:function(b,t,n,d){
var B,s,l=b.nodeType;
if(b&&!(3===l||8===l||2===l)){
if(d&&e.isFunction(e.fn[t]))return e(b)[t](n);
if("undefined"==typeof b.getAttribute)return e.prop(b,t,n);
(d=1!==l||!e.isXMLDoc(b))&&(t=t.toLowerCase(),s=e.attrHooks[t]||(Nb.test(t)?Kb:
ba));
if(n!==c){
if(null===n){
e.removeAttr(b,t);
return
}return s&&"set"in s&&d&&(B=s.set(b,n,t))!==c?B:(b.setAttribute(t,n+""),n)
}return s&&"get"in s&&d&&null!==(B=s.get(b,t))?B:(B=b.getAttribute(t),null===B?c:B)
}
},removeAttr:function(b,c){
var n,d,B,s,l=0;
if(c&&1===b.nodeType)for(d=c.split(fa);
l<d.length;
l++)(B=d[l])&&(n=e.propFix[B]||B,s=Nb.test(B),s||e.attr(b,B,""),b.removeAttribute(Ob?B:n),s&&n in b&&(b[n]=!1))
},attrHooks:{
type:{
set:function(b,c){
if(Pc.test(b.nodeName)&&b.parentNode)e.error("type property can't be changed");

else if(!e.support.radioValue&&"radio"===c&&e.nodeName(b,"input")){
var n=b.value;
return b.setAttribute("type",c),n&&(b.value=n),c
}
}
},value:{
get:function(b,c){
return ba&&e.nodeName(b,"button")?ba.get(b,c):c in b?b.value:null
},set:function(b,c,n){
if(ba&&e.nodeName(b,"button"))return ba.set(b,c,n);
b.value=c
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",
usemap:"useMap",frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,t,n){
var d,B,s,l=b.nodeType;
if(b&&!(3===l||8===l||2===l))return s=1!==l||!e.isXMLDoc(b),s&&(t=e.propFix[t]||t,B=e.propHooks[t]),n!==c?B&&"set"in B&&(d=B.set(b,n,t))!==c?d:b[t]=n:B&&"get"in B&&null!==(d=B.get(b,t))?d:b[t]
},propHooks:{
tabIndex:{
get:function(b){
var t=b.getAttributeNode("tabindex");
return t&&t.specified?parseInt(t.value,10):Qc.test(b.nodeName)||Rc.test(b.nodeName)&&b.href?0:c
}
}
}
});
Kb={
get:function(b,
t){
var n,d=e.prop(b,t);
return!0===d||"boolean"!=typeof d&&(n=b.getAttributeNode(t))&&!1!==n.nodeValue?t.toLowerCase():c
},set:function(b,c,n){
var d;
return!1===c?e.removeAttr(b,n):(d=e.propFix[n]||n,d in b&&(b[d]=!0),b.setAttribute(n,n.toLowerCase())),n
}
};
Ob||(Lb={
name:!0,id:!0,coords:!0
},ba=e.valHooks.button={
get:function(b,t){
var n;
return n=b.getAttributeNode(t),n&&(Lb[t]?""!==n.value:n.specified)?n.value:c
},set:function(b,c,n){
var e=b.getAttributeNode(n);
return e||(e=D.createAttribute(n),b.setAttributeNode(e)),
e.value=c+""
}
},e.each(["width","height"],function(b,c){
e.attrHooks[c]=e.extend(e.attrHooks[c],{
set:function(b,j){
if(""===j)return b.setAttribute(c,"auto"),j
}
})
}),e.attrHooks.contenteditable={
get:ba.get,set:function(b,c,n){
""===c&&(c="false");
ba.set(b,c,n)
}
});
e.support.hrefNormalized||e.each(["href","src","width","height"],function(b,t){
e.attrHooks[t]=e.extend(e.attrHooks[t],{
get:function(b){
b=b.getAttribute(t,2);
return null===b?c:b
}
})
});
e.support.style||(e.attrHooks.style={
get:function(b){
return b.style.cssText.toLowerCase()||
c
},set:function(b,c){
return b.style.cssText=c+""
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
set:function(b,c){
if(e.isArray(c))return b.checked=0<=e.inArray(e(b).val(),c)
}
})
});
var db=/^(?:textarea|input|select)$/i,Pb=/^([^\.]*|)(?:\.(.+)|)$/,Sc=/(?:^|\s)hover(\.\S+|)\b/,Tc=/^key/,Uc=/^(?:mouse|contextmenu)|click/,Qb=/^(?:focusinfocus|focusoutblur)$/,Rb=function(b){
return e.event.special.hover?b:b.replace(Sc,"mouseenter$1 mouseleave$1")
};
e.event={
add:function(b,t,n,d,B){
var s,l,f,m,g,r,u,q,p;
if(!(3===b.nodeType||8===b.nodeType||!t||!n||!(s=e._data(b)))){
n.handler&&(u=n,n=u.handler,B=u.selector);

n.guid||(n.guid=e.guid++);
(f=s.events)||(s.events=f={

});
(l=s.handle)||(s.handle=l=function(b){
return"undefined"!=typeof e&&(!b||e.event.triggered!==b.type)?e.event.dispatch.apply(l.elem,arguments):c
},l.elem=b);
t=e.trim(Rb(t)).split(" ");
for(s=0;
s<t.length;
s++){
m=Pb.exec(t[s])||[];
g=m[1];
r=(m[2]||"").split(".").sort();
p=e.event.special[g]||{

};
g=(B?p.delegateType:p.bindType)||g;
p=e.event.special[g]||{

};
m=e.extend({
type:g,origType:m[1],data:d,handler:n,guid:n.guid,selector:B,needsContext:B&&e.expr.match.needsContext.test(B),
namespace:r.join(".")
},u);
q=f[g];
if(!q&&(q=f[g]=[],q.delegateCount=0,!p.setup||!1===p.setup.call(b,d,r,l)))b.addEventListener?b.addEventListener(g,l,!1):b.attachEvent&&b.attachEvent("on"+g,l);
p.add&&(p.add.call(b,m),m.handler.guid||(m.handler.guid=n.guid));
B?q.splice(q.delegateCount++,0,m):q.push(m);
e.event.global[g]=!0
}b=null
}
},global:{

},remove:function(b,c,n,d,f){
var s,l,m,g,r,u,q,p,x,A,y=e.hasData(b)&&e._data(b);
if(y&&(q=y.events)){
c=e.trim(Rb(c||"")).split(" ");
for(s=0;
s<c.length;
s++)if(l=Pb.exec(c[s])||
[],m=g=l[1],l=l[2],m){
p=e.event.special[m]||{

};
m=(d?p.delegateType:p.bindType)||m;
x=q[m]||[];
r=x.length;
l=l?RegExp("(^|\\.)"+l.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(u=0;
u<x.length;
u++)A=x[u],(f||g===A.origType)&&(!n||n.guid===A.guid)&&(!l||l.test(A.namespace))&&(!d||d===A.selector||"**"===d&&A.selector)&&(x.splice(u--,1),A.selector&&x.delegateCount--,p.remove&&p.remove.call(b,A));
0===x.length&&r!==x.length&&((!p.teardown||!1===p.teardown.call(b,l,y.handle))&&e.removeEvent(b,
m,y.handle),delete q[m])
}else for(m in q)e.event.remove(b,m+c[s],n,d,!0);
e.isEmptyObject(q)&&(delete y.handle,e.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(j,t,n,d){
if(!n||3!==n.nodeType&&8!==n.nodeType){
var f,s,l,m,g,r,u,q=j.type||j;
m=[];
if(!Qb.test(q+e.event.triggered)&&(0<=q.indexOf("!")&&(q=q.slice(0,-1),f=!0),0<=q.indexOf(".")&&(m=q.split("."),q=m.shift(),m.sort()),n&&!e.event.customEvent[q]||e.event.global[q]))if(j="object"==typeof j?j[e.expando]?
j:new e.Event(q,j):new e.Event(q),j.type=q,j.isTrigger=!0,j.exclusive=f,j.namespace=m.join("."),j.namespace_re=j.namespace?RegExp("(^|\\.)"+m.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,m=0>q.indexOf(":")?"on"+q:"",n){
if(j.result=c,j.target||(j.target=n),t=null!=t?e.makeArray(t):[],t.unshift(j),g=e.event.special[q]||{

},!(g.trigger&&!1===g.trigger.apply(n,t))){
u=[[n,g.bindType||q]];
if(!d&&!g.noBubble&&!e.isWindow(n)){
s=g.delegateType||q;
f=Qb.test(s+q)?n:n.parentNode;
for(l=n;
f;
f=f.parentNode)u.push([f,s]),
l=f;
l===(n.ownerDocument||D)&&u.push([l.defaultView||l.parentWindow||b,s])
}for(s=0;
s<u.length&&!j.isPropagationStopped();
s++)f=u[s][0],j.type=u[s][1],(r=(e._data(f,"events")||{

})[j.type]&&e._data(f,"handle"))&&r.apply(f,t),(r=m&&f[m])&&e.acceptData(f)&&r.apply&&!1===r.apply(f,t)&&j.preventDefault();
return j.type=q,!d&&!j.isDefaultPrevented()&&(!g._default||!1===g._default.apply(n.ownerDocument,t))&&("click"!==q||!e.nodeName(n,"a"))&&e.acceptData(n)&&m&&n[q]&&("focus"!==q&&"blur"!==q||0!==j.target.offsetWidth)&&
!e.isWindow(n)&&(l=n[m],l&&(n[m]=null),e.event.triggered=q,n[q](),e.event.triggered=c,l&&(n[m]=l)),j.result
}
}else for(s in n=e.cache,n)n[s].events&&n[s].events[q]&&e.event.trigger(j,t,n[s].handle.elem,!0)
}
},dispatch:function(j){
j=e.event.fix(j||b.event);
var t,n,d,f,s,l,m=(e._data(this,"events")||{

})[j.type]||[],g=m.delegateCount,r=Z.call(arguments),q=!j.exclusive&&!j.namespace,u=e.event.special[j.type]||{

},p=[];
r[0]=j;
j.delegateTarget=this;
if(!(u.preDispatch&&!1===u.preDispatch.call(this,j))){
if(g&&
(!j.button||"click"!==j.type))for(n=j.target;
n!=this;
n=n.parentNode||this)if(!0!==n.disabled||"click"!==j.type){
f={

};
s=[];
for(t=0;
t<g;
t++)d=m[t],l=d.selector,f[l]===c&&(f[l]=d.needsContext?0<=e(l,this).index(n):e.find(l,this,null,[n]).length),f[l]&&s.push(d);
s.length&&p.push({
elem:n,matches:s
})
}m.length>g&&p.push({
elem:this,matches:m.slice(g)
});
for(t=0;
t<p.length&&!j.isPropagationStopped();
t++){
f=p[t];
j.currentTarget=f.elem;
for(n=0;
n<f.matches.length&&!j.isImmediatePropagationStopped();
n++)if(d=f.matches[n],
q||!j.namespace&&!d.namespace||j.namespace_re&&j.namespace_re.test(d.namespace))j.data=d.data,j.handleObj=d,d=((e.event.special[d.origType]||{

}).handle||d.handler).apply(f.elem,r),d!==c&&(j.result=d,!1===d&&(j.preventDefault(),j.stopPropagation()))
}return u.postDispatch&&u.postDispatch.call(this,j),j.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,c){
return null==b.which&&(b.which=null!=c.charCode?c.charCode:c.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,t){
var n,e,d,f=t.button,l=t.fromElement;
return null==b.pageX&&null!=t.clientX&&(n=b.target.ownerDocument||D,e=n.documentElement,d=n.body,b.pageX=t.clientX+(e&&e.scrollLeft||d&&d.scrollLeft||0)-(e&&e.clientLeft||
d&&d.clientLeft||0),b.pageY=t.clientY+(e&&e.scrollTop||d&&d.scrollTop||0)-(e&&e.clientTop||d&&d.clientTop||0)),!b.relatedTarget&&l&&(b.relatedTarget=l===b.target?t.toElement:l),!b.which&&f!==c&&(b.which=f&1?1:f&2?3:f&4?2:0),b
}
},fix:function(b){
if(b[e.expando])return b;
var c,n,d=b,f=e.event.fixHooks[b.type]||{

},s=f.props?this.props.concat(f.props):this.props;
b=e.Event(d);
for(c=s.length;
c;
)n=s[--c],b[n]=d[n];
return b.target||(b.target=d.srcElement||D),3===b.target.nodeType&&(b.target=b.target.parentNode),
b.metaKey=!!b.metaKey,f.filter?f.filter(b,d):b
},special:{
load:{
noBubble:!0
},focus:{
delegateType:"focusin"
},blur:{
delegateType:"focusout"
},beforeunload:{
setup:function(b,c,n){
e.isWindow(this)&&(this.onbeforeunload=n)
},teardown:function(b,c){
this.onbeforeunload===c&&(this.onbeforeunload=null)
}
}
},simulate:function(b,c,n,d){
b=e.extend(new e.Event,n,{
type:b,isSimulated:!0,originalEvent:{

}
});
d?e.event.trigger(b,null,c):e.event.dispatch.call(c,b);
b.isDefaultPrevented()&&n.preventDefault()
}
};
e.event.handle=
e.event.dispatch;
e.removeEvent=D.removeEventListener?function(b,c,e){
b.removeEventListener&&b.removeEventListener(c,e,!1)
}:function(b,c,e){
c="on"+c;
b.detachEvent&&("undefined"==typeof b[c]&&(b[c]=null),b.detachEvent(c,e))
};
e.Event=function(b,c){
if(this instanceof e.Event)b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?p:g):this.type=b,c&&e.extend(this,c),this.timeStamp=b&&b.timeStamp||e.now(),
this[e.expando]=!0;
else return new e.Event(b,c)
};
e.Event.prototype={
preventDefault:function(){
this.isDefaultPrevented=p;
var b=this.originalEvent;
b&&(b.preventDefault?b.preventDefault():b.returnValue=!1)
},stopPropagation:function(){
this.isPropagationStopped=p;
var b=this.originalEvent;
b&&(b.stopPropagation&&b.stopPropagation(),b.cancelBubble=!0)
},stopImmediatePropagation:function(){
this.isImmediatePropagationStopped=p;
this.stopPropagation()
},isDefaultPrevented:g,isPropagationStopped:g,isImmediatePropagationStopped:g
};

e.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(b,c){
e.event.special[b]={
delegateType:c,bindType:c,handle:function(b){
var j,d=b.relatedTarget,f=b.handleObj;
if(!d||d!==this&&!e.contains(this,d))b.type=f.origType,j=f.handler.apply(this,arguments),b.type=c;
return j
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
if(db.test(this.nodeName)){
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
db.test(b.nodeName)&&!e._data(b,"_change_attached")&&(e.event.add(b,"change._change",function(b){
this.parentNode&&!b.isSimulated&&!b.isTrigger&&
e.event.simulate("change",this.parentNode,b,!0)
}),e._data(b,"_change_attached",!0))
})
},handle:function(b){
var c=b.target;
if(this!==c||b.isSimulated||b.isTrigger||"radio"!==c.type&&"checkbox"!==c.type)return b.handleObj.handler.apply(this,arguments)
},teardown:function(){
return e.event.remove(this,"._change"),!db.test(this.nodeName)
}
});
e.support.focusinBubbles||e.each({
focus:"focusin",blur:"focusout"
},function(b,c){
var n=0,d=function(b){
e.event.simulate(c,b.target,e.event.fix(b),!0)
};
e.event.special[c]=
{
setup:function(){
0===n++&&D.addEventListener(b,d,!0)
},teardown:function(){
0===--n&&D.removeEventListener(b,d,!0)
}
}
});
e.fn.extend({
on:function(b,t,n,d,f){
var s,l;
if("object"==typeof b){
"string"!=typeof t&&(n=n||t,t=c);
for(l in b)this.on(l,t,n,b[l],f);
return this
}null==n&&null==d?(d=t,n=t=c):null==d&&("string"==typeof t?(d=n,n=c):(d=n,n=t,t=c));
if(!1===d)d=g;
else if(!d)return this;
return 1===f&&(s=d,d=function(b){
return e().off(b),s.apply(this,arguments)
},d.guid=s.guid||(s.guid=e.guid++)),this.each(function(){
e.event.add(this,
b,d,n,t)
})
},one:function(b,c,e,d){
return this.on(b,c,e,d,1)
},off:function(b,t,d){
var v,f;
if(b&&b.preventDefault&&b.handleObj)return v=b.handleObj,e(b.delegateTarget).off(v.namespace?v.origType+"."+v.namespace:v.origType,v.selector,v.handler),this;
if("object"==typeof b){
for(f in b)this.off(f,t,b[f]);
return this
}if(!1===t||"function"==typeof t)d=t,t=c;
return!1===d&&(d=g),this.each(function(){
e.event.remove(this,b,d,t)
})
},bind:function(b,c,e){
return this.on(b,null,c,e)
},unbind:function(b,c){
return this.off(b,
null,c)
},live:function(b,c,d){
return e(this.context).on(b,this.selector,c,d),this
},die:function(b,c){
return e(this.context).off(b,this.selector||"**",c),this
},delegate:function(b,c,e,d){
return this.on(c,b,e,d)
},undelegate:function(b,c,e){
return 1===arguments.length?this.off(b,"**"):this.off(c,b||"**",e)
},trigger:function(b,c){
return this.each(function(){
e.event.trigger(b,c,this)
})
},triggerHandler:function(b,c){
if(this[0])return e.event.trigger(b,c,this[0],!0)
},toggle:function(b){
var c=arguments,d=
b.guid||e.guid++,v=0,f=function(d){
var n=(e._data(this,"lastToggle"+b.guid)||0)%v;
return e._data(this,"lastToggle"+b.guid,n+1),d.preventDefault(),c[n].apply(this,arguments)||!1
};
for(f.guid=d;
v<c.length;
)c[v++].guid=d;
return this.click(f)
},hover:function(b,c){
return this.mouseenter(b).mouseleave(c||b)
}
});
e.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),
function(b,c){
e.fn[c]=function(b,j){
return null==j&&(j=b,b=null),0<arguments.length?this.on(c,null,b,j):this.trigger(c)
};
Tc.test(c)&&(e.event.fixHooks[c]=e.event.keyHooks);
Uc.test(c)&&(e.event.fixHooks[c]=e.event.mouseHooks)
});
var Vc=b,F=function(b,c,e,d){
e=e||[];
c=c||W;
var f,s,l,m,g=c.nodeType;
if(!b||"string"!=typeof b)return e;
if(1!==g&&9!==g)return[];
l=Ka(c);
if(!l&&!d&&(f=Wc.exec(b)))if(m=f[1])if(9===g){
s=c.getElementById(m);
if(!s||!s.parentNode)return e;
if(s.id===m)return e.push(s),e
}else{
if(c.ownerDocument&&
(s=c.ownerDocument.getElementById(m))&&Sb(c,s)&&s.id===m)return e.push(s),e
}else{
if(f[2])return oa.apply(e,pa.call(c.getElementsByTagName(b),0)),e;
if((m=f[3])&&Tb&&c.getElementsByClassName)return oa.apply(e,pa.call(c.getElementsByClassName(m),0)),e
}return eb(b.replace(La,"$1"),c,e,d,l)
},va=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===b
}
},Ub=function(b){
return function(c){
var e=c.nodeName.toLowerCase();
return("input"===e||"button"===e)&&c.type===b
}
},ia=function(b){
return X(function(c){
return c=
+c,X(function(e,d){
for(var f,m=b([],e.length,c),l=m.length;
l--;
)e[f=m[l]]&&(e[f]=!(d[f]=e[f]))
})
})
},Ma=function(b,c,e){
if(b===c)return e;
for(b=b.nextSibling;
b;
){
if(b===c)return-1;
b=b.nextSibling
}return 1
},Oa=function(b,c){
var e,d,f,m,l,g,r;
if(l=Vb[N][b])return c?0:l.slice(0);
l=b;
g=[];
for(r=G.preFilter;
l;
){
if(!e||(d=Xc.exec(l)))d&&(l=l.slice(d[0].length)),g.push(f=[]);
e=!1;
if(d=Yc.exec(l))f.push(e=new Wb(d.shift())),l=l.slice(e.length),e.type=d[0].replace(La," ");
for(m in G.filter)(d=Na[m].exec(l))&&
(!r[m]||(d=r[m](d,W,!0)))&&(f.push(e=new Wb(d.shift())),l=l.slice(e.length),e.type=m,e.matches=d);
if(!e)break
}return c?l.length:l?F.error(b):Vb(b,g).slice(0)
},gb=function(b,c,e){
var d=c.dir,f=e&&"parentNode"===c.dir,m=Zc++;
return c.first?function(c,e,n){
for(;
c=c[d];
)if(f||1===c.nodeType)return b(c,e,n)
}:function(c,e,n){
if(n)for(;
c=c[d];
){
if((f||1===c.nodeType)&&b(c,e,n))return c
}else for(var t,g=wa+" "+m+" ",r=g+fb;
c=c[d];
)if(f||1===c.nodeType){
if((t=c[N])===r)return c.sizset;
if("string"==typeof t&&
0===t.indexOf(g)){
if(c.sizset)return c
}else{
c[N]=r;
if(b(c,e,n))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},hb=function(b){
return 1<b.length?function(c,e,d){
for(var f=b.length;
f--;
)if(!b[f](c,e,d))return!1;
return!0
}:b[0]
},Pa=function(b,c,e,d,f){
for(var m,l=[],g=0,r=b.length,q=null!=c;
g<r;
g++)if(m=b[g])if(!e||e(m,d,f))l.push(m),q&&c.push(g);
return l
},ib=function(b,c,e,d,f,m){
return d&&!d[N]&&(d=ib(d)),f&&!f[N]&&(f=ib(f,m)),X(function(l,m,s,g){
if(!l||!f){
var r,q,u=[],p=[],x=m.length;
if(!(q=l)){
q=c||"*";
var A=
s.nodeType?[s]:s,y=[];
r=0;
for(var C=A.length;
r<C;
r++)F(q,A[r],y,l);
q=y
}A=b&&(l||!c)?Pa(q,u,b,s,g):q;
y=e?f||(l?b:x||d)?[]:m:A;
e&&e(A,y,s,g);
if(d){
q=Pa(y,p);
d(q,[],s,g);
for(s=q.length;
s--;
)if(r=q[s])y[p[s]]=!(A[p[s]]=r)
}if(l)for(s=b&&y.length;
s--;
){
if(r=y[s])l[u[s]]=!(m[u[s]]=r)
}else y=Pa(y===m?y.splice(x,y.length):y),f?f(null,m,y,g):oa.apply(m,y)
}
})
},jb=function(b){
var c,e,d,f=b.length,m=G.relative[b[0].type];
e=m||G.relative[" "];
for(var l=m?1:0,g=gb(function(b){
return b===c
},e,!0),r=gb(function(b){
return-1<
Xb.call(c,b)
},e,!0),q=[function(b,j,e){
return!m&&(e||j!==Qa)||((c=j).nodeType?g(b,j,e):r(b,j,e))
}];
l<f;
l++)if(e=G.relative[b[l].type])q=[gb(hb(q),e)];
else{
e=G.filter[b[l].type].apply(null,b[l].matches);
if(e[N]){
for(d=++l;
d<f&&!G.relative[b[d].type];
d++);
return ib(1<l&&hb(q),1<l&&b.slice(0,l-1).join("").replace(La,"$1"),e,l<d&&jb(b.slice(l,d)),d<f&&jb(b=b.slice(d)),d<f&&b.join(""))
}q.push(e)
}return hb(q)
},eb=function(b,c,e,d,f){
var m,l,g,r,q=Oa(b);
if(!d&&1===q.length){
l=q[0]=q[0].slice(0);
if(2<l.length&&
"ID"===(g=l[0]).type&&9===c.nodeType&&!f&&G.relative[l[1].type]){
c=G.find.ID(g.matches[0].replace(ja,""),c,f)[0];
if(!c)return e;
b=b.slice(l.shift().length)
}for(m=Na.POS.test(b)?-1:l.length-1;
0<=m;
m--){
g=l[m];
if(G.relative[r=g.type])break;
if(r=G.find[r])if(d=r(g.matches[0].replace(ja,""),kb.test(l[0].type)&&c.parentNode||c,f)){
l.splice(m,1);
b=d.length&&l.join("");
if(!b)return oa.apply(e,pa.call(d,0)),e;
break
}
}
}return lb(b,q)(d,c,f,e,kb.test(b)),e
},Yb=function(){

},fb,mb,G,Ra,Ka,Sb,lb,nb,xa,Qa,Zb=!0,
N=("sizcache"+Math.random()).replace(".",""),Wb=String,W=Vc.document,V=W.documentElement,wa=0,Zc=0,$c=[].pop,oa=[].push,pa=[].slice,Xb=[].indexOf||function(b){
for(var c=0,e=this.length;
c<e;
c++)if(this[c]===b)return c;
return-1
},X=function(b,c){
return b[N]=null==c||c,b
},ob=function(){
var b={

},c=[];
return X(function(e,d){
return c.push(e)>G.cacheLength&&delete b[c.shift()],b[e]=d
},b)
},$b=ob(),Vb=ob(),ac=ob(),bc="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",pb=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+bc+")|[^:]|\\\\.)*|.*))\\)|)",La=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Xc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,Yc=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,ad=RegExp(pb),Wc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,kb=/[\x20\t\r\n\f]*[+~]/,bd=/h\d/i,cd=/input|select|textarea|button/i,ja=/\\(?!\\)/g,
Na={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+bc),PSEUDO:RegExp("^"+pb),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
"i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)","i")
},ca=function(b){
var c=W.createElement("div");
try{
return b(c)
}catch(e){
return!1
}finally{

}
},dd=ca(function(b){
return b.appendChild(W.createComment("")),!b.getElementsByTagName("*").length
}),ed=ca(function(b){
return b.innerHTML="<a href='#'></a>",b.firstChild&&"undefined"!==typeof b.firstChild.getAttribute&&"#"===b.firstChild.getAttribute("href")
}),
fd=ca(function(b){
b.innerHTML="<select></select>";
b=typeof b.lastChild.getAttribute("multiple");
return"boolean"!==b&&"string"!==b
}),Tb=ca(function(b){
return b.innerHTML="<div class='hidden e'></div><div class='hidden'></div>",!b.getElementsByClassName||!b.getElementsByClassName("e").length?!1:(b.lastChild.className="e",2===b.getElementsByClassName("e").length)
}),gd=ca(function(b){
b.id=N+0;
b.innerHTML="<a name='"+N+"'></a><div name='"+N+"'></div>";
V.insertBefore(b,V.firstChild);
var c=W.getElementsByName&&
W.getElementsByName(N).length===2+W.getElementsByName(N+0).length;
return mb=!W.getElementById(N),V.removeChild(b),c
});
try{
pa.call(V.childNodes,0)[0].nodeType
}catch(Qd){
pa=function(b){
for(var c,e=[];
c=this[b];
b++)e.push(c);
return e
}
}F.matches=function(b,c){
return F(b,null,null,c)
};
F.matchesSelector=function(b,c){
return 0<F(c,null,null,[b]).length
};
Ra=F.getText=function(b){
var c,e="",d=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)e+=Ra(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[d];
d++)e+=Ra(c);
return e
};
Ka=F.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Sb=F.contains=V.contains?function(b,c){
var e=9===b.nodeType?b.documentElement:b,d=c&&c.parentNode;
return b===d||!(!d||!(1===d.nodeType&&e.contains&&e.contains(d)))
}:V.compareDocumentPosition?function(b,c){
return c&&!!(b.compareDocumentPosition(c)&16)
}:function(b,c){
for(;
c=c.parentNode;
)if(c===b)return!0;

return!1
};
F.attr=function(b,c){
var e,d=Ka(b);
return d||(c=c.toLowerCase()),(e=G.attrHandle[c])?e(b):d||fd?b.getAttribute(c):(e=b.getAttributeNode(c),e?"boolean"==typeof b[c]?b[c]?c:null:e.specified?e.value:null:null)
};
G=F.selectors={
cacheLength:50,createPseudo:X,match:Na,attrHandle:ed?{

}:{
href:function(b){
return b.getAttribute("href",2)
},type:function(b){
return b.getAttribute("type")
}
},find:{
ID:mb?function(b,c,e){
if("undefined"!==typeof c.getElementById&&!e)return(b=c.getElementById(b))&&b.parentNode?
[b]:[]
}:function(b,c,e){
if("undefined"!==typeof c.getElementById&&!e)return(c=c.getElementById(b))?c.id===b||"undefined"!==typeof c.getAttributeNode&&c.getAttributeNode("id").value===b?[c]:void 0:[]
},TAG:dd?function(b,c){
if("undefined"!==typeof c.getElementsByTagName)return c.getElementsByTagName(b)
}:function(b,c){
var e=c.getElementsByTagName(b);
if("*"===b){
for(var d,f=[],m=0;
d=e[m];
m++)1===d.nodeType&&f.push(d);
return f
}return e
},NAME:gd&&function(b,c){
if("undefined"!==typeof c.getElementsByName)return c.getElementsByName(name)
},
CLASS:Tb&&function(b,c,e){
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
return b[1]=b[1].replace(ja,""),b[3]=(b[4]||b[5]||"").replace(ja,""),"~="===b[2]&&(b[3]=" "+b[3]+" "),b.slice(0,4)
},CHILD:function(b){
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||F.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&F.error(b[0]),b
},PSEUDO:function(b){
var c,e;
if(Na.CHILD.test(b[0]))return null;
if(b[3])b[2]=b[3];
else if(c=b[4])ad.test(c)&&(e=Oa(c,!0))&&(e=c.indexOf(")",c.length-e)-c.length)&&(c=c.slice(0,e),b[0]=b[0].slice(0,e)),b[2]=c;
return b.slice(0,3)
}
},filter:{
ID:mb?function(b){
return b=b.replace(ja,""),function(c){
return c.getAttribute("id")===b
}
}:function(b){
return b=b.replace(ja,""),function(c){
return(c="undefined"!==typeof c.getAttributeNode&&
c.getAttributeNode("id"))&&c.value===b
}
},TAG:function(b){
return"*"===b?function(){
return!0
}:(b=b.replace(ja,"").toLowerCase(),function(c){
return c.nodeName&&c.nodeName.toLowerCase()===b
})
},CLASS:function(b){
var c=$b[N][b];
return c||(c=$b(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
return c.test(b.className||"undefined"!==typeof b.getAttribute&&b.getAttribute("class")||"")
}
},ATTR:function(b,c,e){
return function(d){
d=F.attr(d,b);
return null==d?"!="===c:c?(d+="","="===
c?d===e:"!="===c?d!==e:"^="===c?e&&0===d.indexOf(e):"*="===c?e&&-1<d.indexOf(e):"$="===c?e&&d.substr(d.length-e.length)===e:"~="===c?-1<(" "+d+" ").indexOf(e):"|="===c?d===e||d.substr(0,e.length+1)===e+"-":!1):!0
}
},CHILD:function(b,c,e,d){
return"nth"===b?function(b){
var c,j;
c=b.parentNode;
if(1===e&&0===d)return!0;
if(c){
j=0;
for(c=c.firstChild;
c&&!(1===c.nodeType&&(j++,b===c));
c=c.nextSibling);

}return j-=d,j===e||0===j%e&&0<=j/e
}:function(c){
var e=c;
switch(b){
case "only":case "first":for(;
e=e.previousSibling;
)if(1===
e.nodeType)return!1;
if("first"===b)return!0;
e=c;
case "last":for(;
e=e.nextSibling;
)if(1===e.nodeType)return!1;
return!0
}
}
},PSEUDO:function(b,c){
var e,d=G.pseudos[b]||G.setFilters[b.toLowerCase()]||F.error("unsupported pseudo: "+b);
return d[N]?d(c):1<d.length?(e=[b,b,"",c],G.setFilters.hasOwnProperty(b.toLowerCase())?X(function(b,j){
for(var e,n=d(b,c),f=n.length;
f--;
)e=Xb.call(b,n[f]),b[e]=!(j[e]=n[f])
}):function(b){
return d(b,0,e)
}):d
}
},pseudos:{
not:X(function(b){
var c=[],e=[],d=lb(b.replace(La,"$1"));

return d[N]?X(function(b,c,j,e){
e=d(b,null,e,[]);
for(var n=b.length;
n--;
)if(j=e[n])b[n]=!(c[n]=j)
}):function(b,j,f){
return c[0]=b,d(c,null,f,e),!e.pop()
}
}),has:X(function(b){
return function(c){
return 0<F(b,c).length
}
}),contains:X(function(b){
return function(c){
return-1<(c.textContent||c.innerText||Ra(c)).indexOf(b)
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
return!G.pseudos.empty(b)
},empty:function(b){
var c;
for(b=b.firstChild;
b;
){
if("@"<b.nodeName||3===(c=b.nodeType)||4===c)return!1;
b=b.nextSibling
}return!0
},header:function(b){
return bd.test(b.nodeName)
},text:function(b){
var c,e;
return"input"===b.nodeName.toLowerCase()&&"text"===(c=b.type)&&(null==(e=b.getAttribute("type"))||e.toLowerCase()===c)
},radio:va("radio"),checkbox:va("checkbox"),
file:va("file"),password:va("password"),image:va("image"),submit:Ub("submit"),reset:Ub("reset"),button:function(b){
var c=b.nodeName.toLowerCase();
return"input"===c&&"button"===b.type||"button"===c
},input:function(b){
return cd.test(b.nodeName)
},focus:function(b){
var c=b.ownerDocument;
return b===c.activeElement&&(!c.hasFocus||c.hasFocus())&&(!!b.type||!!b.href)
},active:function(b){
return b===b.ownerDocument.activeElement
},first:ia(function(){
return[0]
}),last:ia(function(b,c){
return[c-1]
}),eq:ia(function(b,
c,e){
return[0>e?e+c:e]
}),even:ia(function(b,c){
for(var e=0;
e<c;
e+=2)b.push(e);
return b
}),odd:ia(function(b,c){
for(var e=1;
e<c;
e+=2)b.push(e);
return b
}),lt:ia(function(b,c,e){
for(c=0>e?e+c:e;
0<=--c;
)b.push(c);
return b
}),gt:ia(function(b,c,e){
for(e=0>e?e+c:e;
++e<c;
)b.push(e);
return b
})
}
};
nb=V.compareDocumentPosition?function(b,c){
return b===c?(xa=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return xa=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var e,d,f=[],m=[];
e=b.parentNode;
d=c.parentNode;
var l=e;
if(e===d)return Ma(b,c);
if(!e)return-1;
if(!d)return 1;
for(;
l;
)f.unshift(l),l=l.parentNode;
for(l=d;
l;
)m.unshift(l),l=l.parentNode;
e=f.length;
d=m.length;
for(l=0;
l<e&&l<d;
l++)if(f[l]!==m[l])return Ma(f[l],m[l]);
return l===e?Ma(b,m[l],-1):Ma(f[l],c,1)
};
[0,0].sort(nb);
Zb=!xa;
F.uniqueSort=function(b){
var c,e=1;
xa=Zb;
b.sort(nb);
if(xa)for(;
c=b[e];
e++)c===b[e-1]&&b.splice(e--,1);

return b
};
F.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
lb=F.compile=function(b,c){
var e,d=[],f=[],m=ac[N][b];
if(!m){
c||(c=Oa(b));
for(e=c.length;
e--;
)m=jb(c[e]),m[N]?d.push(m):f.push(m);
var l=0<d.length,g=0<f.length,r=function(b,c,e,j,n){
var t,m,s=[],q=0,u="0",p=b&&[],x=null!=n,y=Qa,A=b||g&&G.find.TAG("*",n&&c.parentNode||c),C=wa+=null==y?1:Math.E;
for(x&&(Qa=c!==W&&c,fb=r.el);
null!=(n=A[u]);
u++){
if(g&&n){
for(t=0;
m=f[t];
t++)if(m(n,c,e)){
j.push(n);
break
}x&&(wa=C,fb=
++r.el)
}l&&((n=!m&&n)&&q--,b&&p.push(n))
}q+=u;
if(l&&u!==q){
for(t=0;
m=d[t];
t++)m(p,s,c,e);
if(b){
if(0<q)for(;
u--;
)!p[u]&&!s[u]&&(s[u]=$c.call(j));
s=Pa(s)
}oa.apply(j,s);
x&&!b&&0<s.length&&1<q+d.length&&F.uniqueSort(j)
}return x&&(wa=C,Qa=y),p
};
e=(r.el=0,l?X(r):r);
m=ac(b,e)
}return m
};
if(W.querySelectorAll){
var cc,hd=eb,id=/'|\\/g,jd=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,Y=[":focus"],Sa=[":active",":focus"],Ta=V.matchesSelector||V.mozMatchesSelector||V.webkitMatchesSelector||V.oMatchesSelector||
V.msMatchesSelector;
ca(function(b){
b.innerHTML="<select><option selected=''></option></select>";
b.querySelectorAll("[selected]").length||Y.push("\\[[\\x20\\t\\r\\n\\f]*(?:checked|disabled|ismap|multiple|readonly|selected|value)");
b.querySelectorAll(":checked").length||Y.push(":checked")
});
ca(function(b){
b.innerHTML="<p test=''></p>";
b.querySelectorAll("[test^='']").length&&Y.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:\"\"|'')");
b.innerHTML="<input type='hidden'/>";
b.querySelectorAll(":enabled").length||Y.push(":enabled",
":disabled")
});
Y=RegExp(Y.join("|"));
eb=function(b,c,e,d,f){
if(!d&&!f&&(!Y||!Y.test(b))){
var m,l,g=!0,r=N;
l=c;
m=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
m=Oa(b);
(g=c.getAttribute("id"))?r=g.replace(id,"\\$&"):c.setAttribute("id",r);
r="[id='"+r+"'] ";
for(l=m.length;
l--;
)m[l]=r+m[l].join("");
l=kb.test(b)&&c.parentNode||c;
m=m.join(",")
}if(m)try{
return oa.apply(e,pa.call(l.querySelectorAll(m),0)),e
}catch(q){

}finally{
g||c.removeAttribute("id")
}
}return hd(b,c,e,d,f)
};
Ta&&
(ca(function(b){
cc=Ta.call(b,"div");
try{
Ta.call(b,"[test!='']:sizzle"),Sa.push("!=",pb)
}catch(c){

}
}),Sa=RegExp(Sa.join("|")),F.matchesSelector=function(b,c){
c=c.replace(jd,"='$1']");
if(!Ka(b)&&!Sa.test(c)&&(!Y||!Y.test(c)))try{
var e=Ta.call(b,c);
if(e||cc||b.document&&11!==b.document.nodeType)return e
}catch(d){

}return 0<F(c,null,null,[b]).length
})
}G.pseudos.nth=G.pseudos.eq;
G.filters=Yb.prototype=G.pseudos;
G.setFilters=new Yb;
F.attr=e.attr;
e.find=F;
e.expr=F.selectors;
e.expr[":"]=e.expr.pseudos;
e.unique=
F.uniqueSort;
e.text=F.getText;
e.isXMLDoc=F.isXML;
e.contains=F.contains;
var kd=/Until$/,ld=/^(?:parents|prev(?:Until|All))/,uc=/^.[^:#\[\.,]*$/,dc=e.expr.match.needsContext,md={
children:!0,contents:!0,next:!0,prev:!0
};
e.fn.extend({
find:function(b){
var c,d,f,m,g,l,r=this;
if("string"!=typeof b)return e(b).filter(function(){
c=0;
for(d=r.length;
c<d;
c++)if(e.contains(r[c],this))return!0
});
l=this.pushStack("","find",b);
c=0;
for(d=this.length;
c<d;
c++)if(f=l.length,e.find(b,this[c],l),0<c)for(m=f;
m<l.length;
m++)for(g=
0;
g<f;
g++)if(l[g]===l[m]){
l.splice(m--,1);
break
}return l
},has:function(b){
var c,d=e(b,this),f=d.length;
return this.filter(function(){
for(c=0;
c<f;
c++)if(e.contains(this,d[c]))return!0
})
},not:function(b){
return this.pushStack(x(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(x(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?dc.test(b)?0<=e(b,this.context).index(this[0]):0<e.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,f=0,m=this.length,
g=[],l=dc.test(b)||"string"!=typeof b?e(b,c||this.context):0;
f<m;
f++)for(d=this[f];
d&&d.ownerDocument&&d!==c&&11!==d.nodeType;
){
if(l?-1<l.index(d):e.find.matchesSelector(d,b)){
g.push(d);
break
}d=d.parentNode
}return g=1<g.length?e.unique(g):g,this.pushStack(g,"closest",b)
},index:function(b){
return b?"string"==typeof b?e.inArray(this[0],e(b)):e.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var d="string"==typeof b?e(b,c):e.makeArray(b&&b.nodeType?
[b]:b),f=e.merge(this.get(),d);
return this.pushStack(z(d[0])||z(f[0])?f:e.unique(f))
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
return q(b,"nextSibling")
},prev:function(b){
return q(b,"previousSibling")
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
var m=e.map(this,c,d);
return kd.test(b)||
(f=d),f&&"string"==typeof f&&(m=e.filter(f,m)),m=1<this.length&&!md[b]?e.unique(m):m,1<this.length&&ld.test(b)&&(m=m.reverse()),this.pushStack(m,b,Z.call(arguments).join(","))
}
});
e.extend({
filter:function(b,c,d){
return d&&(b=":not("+b+")"),1===c.length?e.find.matchesSelector(c[0],b)?[c[0]]:[]:e.find.matches(b,c)
},dir:function(b,d,n){
var f=[];
for(b=b[d];
b&&9!==b.nodeType&&(n===c||1!==b.nodeType||!e(b).is(n));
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
var wb="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",nd=/ jQuery\d+="(?:null|\d+)"/g,qb=/^\s+/,ec=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,fc=/<([\w:]+)/,od=/<tbody/i,pd=/<|&#?\w+;
/,qd=/<(?:script|style|link)/i,rd=/<(?:script|object|embed|option|style)/i,rb=RegExp("<(?:"+wb+")[\\s/>]","i"),xb=/^(?:checkbox|radio)$/,
gc=/checked\s*(?:[^=]|=\s*.checked.)/i,sd=/\/(java|ecma)script/i,td=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,U={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},hc=A(D),sb=hc.appendChild(D.createElement("div"));
U.optgroup=
U.option;
U.tbody=U.tfoot=U.colgroup=U.caption=U.thead;
U.th=U.td;
e.support.htmlSerialize||(U._default=[1,"X<div>","</div>"]);
e.fn.extend({
text:function(b){
return e.access(this,function(b){
return b===c?e.text(this):this.empty().append((this[0]&&this[0].ownerDocument||D).createTextNode(b))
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
if(!z(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this)
});
if(arguments.length){
var b=e.clean(arguments);
return this.pushStack(e.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!z(this[0]))return this.domManip(arguments,!1,function(b){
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

},j=0,f=this.length;
if(b===c)return 1===d.nodeType?d.innerHTML.replace(nd,""):c;
if("string"==typeof b&&!qd.test(b)&&(e.support.htmlSerialize||!rb.test(b))&&(e.support.leadingWhitespace||!qb.test(b))&&
!U[(fc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(ec,"<$1></$2>");
try{
for(;
j<f;
j++)d=this[j]||{

},1===d.nodeType&&(e.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(m){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return z(this[0])?this.length?this.pushStack(e(e.isFunction(b)?b():b),"replaceWith",b):this:e.isFunction(b)?this.each(function(c){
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
var m,g,s,l=0,r=b[0],q=[],u=this.length;
if(!e.support.checkClone&&1<u&&"string"==typeof r&&gc.test(r))return this.each(function(){
e(this).domManip(b,d,f)
});
if(e.isFunction(r))return this.each(function(m){
var g=e(this);
b[0]=r.call(this,m,d?g.html():c);
g.domManip(b,d,f)
});
if(this[0]){
m=e.buildFragment(b,this,q);
s=m.fragment;

g=s.firstChild;
1===s.childNodes.length&&(s=g);
if(g){
d=d&&e.nodeName(g,"tr");
for(m=m.cacheable||u-1;
l<u;
l++)f.call(d&&e.nodeName(this[l],"table")?this[l].getElementsByTagName("tbody")[0]||this[l].appendChild(this[l].ownerDocument.createElement("tbody")):this[l],l===m?s:e.clone(s,!0,!0))
}s=g=null;
q.length&&e.each(q,function(b,c){
c.src?e.ajax?e.ajax({
url:c.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):e.error("no ajax"):e.globalEval((c.text||c.textContent||c.innerHTML||"").replace(td,
""));
c.parentNode&&c.parentNode.removeChild(c)
})
}return this
}
});
e.buildFragment=function(b,d,f){
var m,g,s,l=b[0];
return d=d||D,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof l&&512>l.length&&d===D&&"<"===l.charAt(0)&&!rd.test(l)&&(e.support.checkClone||!gc.test(l))&&(e.support.html5Clone||!rb.test(l))&&(g=!0,m=e.fragments[l],s=m!==c),m||(m=d.createDocumentFragment(),e.clean(b,d,m,f),g&&(e.fragments[l]=s&&m)),{
fragment:m,cacheable:g
}
};
e.fragments={

};
e.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
e.fn[b]=function(d){
var f,m=0,g=[];
d=e(d);
var l=d.length;
f=1===this.length&&this[0].parentNode;
if((null==f||f&&11===f.nodeType&&1===f.childNodes.length)&&1===l)return d[c](this[0]),this;
for(;
m<l;
m++)f=(0<m?this.clone(!0):this).get(),e(d[m])[c](f),g=g.concat(f);
return this.pushStack(g,b,d.selector)
}
});
e.extend({
clone:function(b,c,d){
var f,g,s,l;
e.support.html5Clone||e.isXMLDoc(b)||!rb.test("<"+b.nodeName+
">")?l=b.cloneNode(!0):(sb.innerHTML=b.outerHTML,sb.removeChild(l=sb.firstChild));
if((!e.support.noCloneEvent||!e.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!e.isXMLDoc(b)){
m(b,l);
f=r(b);
g=r(l);
for(s=0;
f[s];
++s)g[s]&&m(f[s],g[s])
}if(c&&(C(b,l),d)){
f=r(b);
g=r(l);
for(s=0;
f[s];
++s)C(f[s],g[s])
}return l
},clean:function(b,c,d,f){
var m,g,l,r,q,p,x,y=c===D&&hc,C=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=D;
for(m=0;
null!=(l=b[m]);
m++)if("number"==typeof l&&(l+=""),l){
if("string"==
typeof l)if(pd.test(l)){
y=y||A(c);
p=c.createElement("div");
y.appendChild(p);
l=l.replace(ec,"<$1></$2>");
g=(fc.exec(l)||["",""])[1].toLowerCase();
r=U[g]||U._default;
q=r[0];
for(p.innerHTML=r[1]+l+r[2];
q--;
)p=p.lastChild;
if(!e.support.tbody){
q=od.test(l);
r="table"===g&&!q?p.firstChild&&p.firstChild.childNodes:"<table>"===r[1]&&!q?p.childNodes:[];
for(g=r.length-1;
0<=g;
--g)e.nodeName(r[g],"tbody")&&!r[g].childNodes.length&&r[g].parentNode.removeChild(r[g])
}!e.support.leadingWhitespace&&qb.test(l)&&p.insertBefore(c.createTextNode(qb.exec(l)[0]),
p.firstChild);
l=p.childNodes;
p.parentNode.removeChild(p)
}else l=c.createTextNode(l);
l.nodeType?C.push(l):e.merge(C,l)
}p&&(l=p=y=null);
if(!e.support.appendChecked)for(m=0;
null!=(l=C[m]);
m++)e.nodeName(l,"input")?u(l):"undefined"!=typeof l.getElementsByTagName&&e.grep(l.getElementsByTagName("input"),u);
if(d){
b=function(b){
if(!b.type||sd.test(b.type))return f?f.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(m=0;
null!=(l=C[m]);
m++)if(!e.nodeName(l,"script")||!b(l))d.appendChild(l),
"undefined"!=typeof l.getElementsByTagName&&(x=e.grep(e.merge([],l.getElementsByTagName("script")),b),C.splice.apply(C,[m+1,0].concat(x)),m+=x.length)
}return C
},cleanData:function(b,c){
for(var d,f,m,g,l=0,r=e.expando,q=e.cache,u=e.support.deleteExpando,p=e.event.special;
null!=(m=b[l]);
l++)if(c||e.acceptData(m))if(d=(f=m[r])&&q[f]){
if(d.events)for(g in d.events)p[g]?e.event.remove(m,g):e.removeEvent(m,g,d.handle);
q[f]&&(delete q[f],u?delete m[r]:m.removeAttribute?m.removeAttribute(r):m[r]=null,e.deletedIds.push(f))
}
}
});

var Ua,da;
e.uaMatch=function(b){
b=b.toLowerCase();
b=/(chrome)[ \/]([\w.]+)/.exec(b)||/(webkit)[ \/]([\w.]+)/.exec(b)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(b)||/(msie) ([\w.]+)/.exec(b)||0>b.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(b)||[];
return{
browser:b[1]||"",version:b[2]||"0"
}
};
Ua=e.uaMatch(zc.userAgent);
da={

};
Ua.browser&&(da[Ua.browser]=!0,da.version=Ua.version);
da.chrome?da.webkit=!0:da.webkit&&(da.safari=!0);
e.browser=da;
e.sub=function(){
function b(c,e){
return new b.fn.init(c,
e)
}e.extend(!0,b,this);
b.superclass=this;
b.fn=b.prototype=this();
b.fn.constructor=b;
b.sub=this.sub;
b.fn.init=function(d,f){
return f&&f instanceof e&&!(f instanceof b)&&(f=b(f)),e.fn.init.call(this,d,f,c)
};
b.fn.init.prototype=b.fn;
var c=b(D);
return b
};
var Q,la,ma,tb=/alpha\([^)]*\)/i,ud=/opacity=([^)]*)/,vd=/^(top|right|bottom|left)$/,wd=/^(none|table(?!-c[ea]).+)/,ic=/^margin/,vc=RegExp("^("+Ea+")(.*)$","i"),ya=RegExp("^("+Ea+")(?!px)[a-z%]+$","i"),xd=RegExp("^([-+])=("+Ea+")","i"),Ya={

},yd={
position:"absolute",
visibility:"hidden",display:"block"
},jc={
letterSpacing:0,fontWeight:400
},ea=["Top","Right","Bottom","Left"],yb=["Webkit","O","Moz","ms"],zd=e.fn.toggle;
e.fn.extend({
css:function(b,d){
return e.access(this,function(b,d,j){
return j!==c?e.style(b,d,j):e.css(b,d)
},b,d,1<arguments.length)
},show:function(){
return L(this,!0)
},hide:function(){
return L(this)
},toggle:function(b,c){
var d="boolean"==typeof b;
return e.isFunction(b)&&e.isFunction(c)?zd.apply(this,arguments):this.each(function(){
(d?b:M(this))?e(this).show():
e(this).hide()
})
}
});
e.extend({
cssHooks:{
opacity:{
get:function(b,c){
if(c){
var e=Q(b,"opacity");
return""===e?"1":e
}
}
}
},cssNumber:{
fillOpacity:!0,fontWeight:!0,lineHeight:!0,opacity:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0
},cssProps:{
"float":e.support.cssFloat?"cssFloat":"styleFloat"
},style:function(b,d,f,m){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var g,r,l,q=e.camelCase(d),u=b.style;
d=e.cssProps[q]||(e.cssProps[q]=y(u,q));
l=e.cssHooks[d]||e.cssHooks[q];
if(f===c)return l&&"get"in l&&(g=l.get(b,
!1,m))!==c?g:u[d];
r=typeof f;
"string"===r&&(g=xd.exec(f))&&(f=(g[1]+1)*g[2]+parseFloat(e.css(b,d)),r="number");
if(!(null==f||"number"===r&&isNaN(f)))if("number"===r&&!e.cssNumber[q]&&(f+="px"),!l||!("set"in l)||(f=l.set(b,f,m))!==c)try{
u[d]=f
}catch(p){

}
}
},css:function(b,d,f,m){
var g,r,l,q=e.camelCase(d);
return d=e.cssProps[q]||(e.cssProps[q]=y(b.style,q)),l=e.cssHooks[d]||e.cssHooks[q],l&&"get"in l&&(g=l.get(b,!0,m)),g===c&&(g=Q(b,d)),"normal"===g&&d in jc&&(g=jc[d]),f||m!==c?(r=parseFloat(g),f||
e.isNumeric(r)?r||0:g):g
},swap:function(b,c,d){
var e,f={

};
for(e in c)f[e]=b.style[e],b.style[e]=c[e];
d=d.call(b);
for(e in c)b.style[e]=f[e];
return d
}
});
b.getComputedStyle?Q=function(c,d){
var f,m,g,r,l=b.getComputedStyle(c,null),q=c.style;
return l&&(f=l[d],""===f&&!e.contains(c.ownerDocument,c)&&(f=e.style(c,d)),ya.test(f)&&ic.test(d)&&(m=q.width,g=q.minWidth,r=q.maxWidth,q.minWidth=q.maxWidth=q.width=f,f=l.width,q.width=m,q.minWidth=g,q.maxWidth=r)),f
}:D.documentElement.currentStyle&&(Q=function(b,
c){
var d,e,f=b.currentStyle&&b.currentStyle[c],m=b.style;
return null==f&&m&&m[c]&&(f=m[c]),ya.test(f)&&!vd.test(c)&&(d=m.left,e=b.runtimeStyle&&b.runtimeStyle.left,e&&(b.runtimeStyle.left=b.currentStyle.left),m.left="fontSize"===c?"1em":f,f=m.pixelLeft+"px",m.left=d,e&&(b.runtimeStyle.left=e)),""===f?"auto":f
});
e.each(["height","width"],function(b,c){
e.cssHooks[c]={
get:function(b,d,j){
if(d)return 0===b.offsetWidth&&wd.test(Q(b,"display"))?e.swap(b,yd,function(){
return K(b,c,j)
}):K(b,c,j)
},set:function(b,
d,j){
return E(b,d,j?Xa(b,c,j,e.support.boxSizing&&"border-box"===e.css(b,"boxSizing")):0)
}
}
});
e.support.opacity||(e.cssHooks.opacity={
get:function(b,c){
return ud.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var d=b.style,f=b.currentStyle,m=e.isNumeric(c)?"alpha(opacity="+100*c+")":"",g=f&&f.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===e.trim(g.replace(tb,""))&&d.removeAttribute&&(d.removeAttribute("filter"),f&&!f.filter)))d.filter=
tb.test(g)?g.replace(tb,m):g+" "+m
}
});
e(function(){
e.support.reliableMarginRight||(e.cssHooks.marginRight={
get:function(b,c){
return e.swap(b,{
display:"inline-block"
},function(){
if(c)return Q(b,"marginRight")
})
}
});
!e.support.pixelPosition&&e.fn.position&&e.each(["top","left"],function(b,c){
e.cssHooks[c]={
get:function(b,d){
if(d){
var j=Q(b,c);
return ya.test(j)?e(b).position()[c]+"px":j
}
}
}
})
});
e.expr&&e.expr.filters&&(e.expr.filters.hidden=function(b){
return 0===b.offsetWidth&&0===b.offsetHeight||!e.support.reliableHiddenOffsets&&
"none"===(b.style&&b.style.display||Q(b,"display"))
},e.expr.filters.visible=function(b){
return!e.expr.filters.hidden(b)
});
e.each({
margin:"",padding:"",border:"Width"
},function(b,c){
e.cssHooks[b+c]={
expand:function(d){
var e="string"==typeof d?d.split(" "):[d],f={

};
for(d=0;
4>d;
d++)f[b+ea[d]+c]=e[d]||e[d-2]||e[0];
return f
}
};
ic.test(b)||(e.cssHooks[b+c].set=E)
});
var Ad=/%20/g,wc=/\[\]$/,kc=/\r?\n/g,Bd=/^(?:color|date|datetime|datetime-local|email|hidden|month|number|password|range|search|tel|text|time|url|week)$/i,
Cd=/^(?:select|textarea)/i;
e.fn.extend({
serialize:function(){
return e.param(this.serializeArray())
},serializeArray:function(){
return this.map(function(){
return this.elements?e.makeArray(this.elements):this
}).filter(function(){
return this.name&&!this.disabled&&(this.checked||Cd.test(this.nodeName)||Bd.test(this.type))
}).map(function(b,c){
var d=e(this).val();
return null==d?null:e.isArray(d)?e.map(d,function(b){
return{
name:c.name,value:b.replace(kc,"\r\n")
}
}):{
name:c.name,value:d.replace(kc,"\r\n")
}
}).get()
}
});

e.param=function(b,d){
var f,m=[],g=function(b,c){
c=e.isFunction(c)?c():null==c?"":c;
m[m.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=e.ajaxSettings&&e.ajaxSettings.traditional);
if(e.isArray(b)||b.jquery&&!e.isPlainObject(b))e.each(b,function(){
g(this.name,this.value)
});
else for(f in b)P(f,b[f],d,g);
return m.join("&").replace(Ad,"+")
};
var qa,ka,Dd=/#.*$/,Ed=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Fd=/^(?:GET|HEAD)$/,Gd=/^\/\//,lc=/\?/,Hd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Id=/([?&])_=[^&]*/,mc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,nc=e.fn.load,Za={

},oc={

},pc=["*/"]+["*"];
try{
ka=yc.href
}catch(Rd){
ka=D.createElement("a"),ka.href="",ka=ka.href
}qa=mc.exec(ka.toLowerCase())||[];
e.fn.load=function(b,d,f){
if("string"!=typeof b&&nc)return nc.apply(this,arguments);
if(!this.length)return this;
var m,g,r,l=this,q=b.indexOf(" ");
return 0<=q&&(m=b.slice(q,b.length),b=b.slice(0,q)),e.isFunction(d)?(f=d,d=c):d&&"object"==typeof d&&(g="POST"),e.ajax({
url:b,type:g,dataType:"html",
data:d,complete:function(b,c){
f&&l.each(f,r||[b.responseText,c,b])
}
}).done(function(b){
r=arguments;
l.html(m?e("<div>").append(b.replace(Hd,"")).find(m):b)
}),this
};
e.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
e.fn[c]=function(b){
return this.on(c,b)
}
});
e.each(["get","post"],function(b,d){
e[d]=function(b,f,j,m){
return e.isFunction(f)&&(m=m||j,j=f,f=c),e.ajax({
type:d,url:b,data:f,success:j,dataType:m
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
return c?sa(b,e.ajaxSettings):(c=b,b=e.ajaxSettings),sa(b,c),b
},ajaxSettings:{
url:ka,isLocal:/^(?:about|app|app\-storage|.+\-extension|file|res|widget):$/.test(qa[1]),global:!0,type:"GET",contentType:"application/x-www-form-urlencoded;
 charset=UTF-8",processData:!0,async:!0,accepts:{
xml:"application/xml, text/xml",html:"text/html",text:"text/plain",json:"application/json, text/javascript","*":pc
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
},ajaxPrefilter:za(Za),ajaxTransport:za(oc),ajax:function(b,d){
function f(b,d,j,n){
var r,t,s,u,x,E=d;
if(2!==F){
F=2;
q&&clearTimeout(q);
l=c;
g=n||"";
H.readyState=0<b?4:0;
if(j){
u=y;
n=H;
var L,R,aa,K,I=u.contents,G=u.dataTypes,P=u.responseFields;
for(R in P)R in j&&(n[P[R]]=j[R]);
for(;
"*"===G[0];
)G.shift(),
L===c&&(L=u.mimeType||n.getResponseHeader("content-type"));
if(L)for(R in I)if(I[R]&&I[R].test(L)){
G.unshift(R);
break
}if(G[0]in j)aa=G[0];
else{
for(R in j){
if(!G[0]||u.converters[R+" "+G[0]]){
aa=R;
break
}K||(K=R)
}aa=aa||K
}u=j=aa?(aa!==G[0]&&G.unshift(aa),j[aa]):void 0
}if(200<=b&&300>b||304===b)if(y.ifModified&&(x=H.getResponseHeader("Last-Modified"),x&&(e.lastModified[m]=x),x=H.getResponseHeader("Etag"),x&&(e.etag[m]=x)),304===b)E="notmodified",r=!0;
else{
var J;
a:{
r=y;
t=u;
var N,E=r.dataTypes.slice();

j=E[0];
L={

};
R=0;
r.dataFilter&&(t=r.dataFilter(t,r.dataType));
if(E[1])for(J in r.converters)L[J.toLowerCase()]=r.converters[J];
for(;
s=E[++R];
)if("*"!==s){
if("*"!==j&&j!==s){
J=L[j+" "+s]||L["* "+s];
if(!J)for(N in L)if(x=N.split(" "),x[1]===s&&(J=L[j+" "+x[0]]||L["* "+x[0]])){
!0===J?J=L[N]:!0!==L[N]&&(s=x[0],E.splice(R--,0,s));
break
}if(!0!==J)if(J&&r["throws"])t=J(t);
else try{
t=J(t)
}catch(O){
J={
state:"parsererror",error:J?O:"No conversion from "+j+" to "+s
};
break a
}
}j=s
}J={
state:"success",data:t
}
}r=
J;
E=r.state;
t=r.data;
s=r.error;
r=!s
}else if(s=E,!E||b)E="error",0>b&&(b=0);
H.status=b;
H.statusText=(d||E)+"";
r?z.resolveWith(A,[t,E,H]):z.rejectWith(A,[H,E,s]);
H.statusCode(D);
D=c;
p&&C.trigger("ajax"+(r?"Success":"Error"),[H,y,r?t:s]);
M.fireWith(A,[H,E]);
p&&(C.trigger("ajaxComplete",[H,y]),--e.active||e.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var m,g,r,l,q,u,p,x,y=e.ajaxSetup({

},d),A=y.context||y,C=A!==y&&(A.nodeType||A instanceof e)?e(A):e.event,z=e.Deferred(),M=e.Callbacks("once memory"),
D=y.statusCode||{

},E={

},L={

},F=0,K="canceled",H={
readyState:0,setRequestHeader:function(b,c){
if(!F){
var d=b.toLowerCase();
b=L[d]=L[d]||b;
E[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===F?g:null
},getResponseHeader:function(b){
var d;
if(2===F){
if(!r)for(r={

};
d=Ed.exec(g);
)r[d[1].toLowerCase()]=d[2];
d=r[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return F||(y.mimeType=b),this
},abort:function(b){
return b=b||K,l&&l.abort(b),f(0,b),this
}
};
z.promise(H);
H.success=H.done;

H.error=H.fail;
H.complete=M.add;
H.statusCode=function(b){
if(b){
var c;
if(2>F)for(c in b)D[c]=[D[c],b[c]];
else c=b[H.status],H.always(c)
}return this
};
y.url=((b||y.url)+"").replace(Dd,"").replace(Gd,qa[1]+"//");
y.dataTypes=e.trim(y.dataType||"*").toLowerCase().split(fa);
null==y.crossDomain&&(u=mc.exec(y.url.toLowerCase())||!1,y.crossDomain=u&&u.join(":")+(u[3]?"":"http:"===u[1]?80:443)!==qa.join(":")+(qa[3]?"":"http:"===qa[1]?80:443));
y.data&&y.processData&&"string"!=typeof y.data&&(y.data=e.param(y.data,
y.traditional));
na(Za,y,d,H);
if(2===F)return H;
p=y.global;
y.type=y.type.toUpperCase();
y.hasContent=!Fd.test(y.type);
p&&0===e.active++&&e.event.trigger("ajaxStart");
if(!y.hasContent&&(y.data&&(y.url+=(lc.test(y.url)?"&":"?")+y.data,delete y.data),m=y.url,!1===y.cache)){
u=e.now();
var I=y.url.replace(Id,"$1_="+u);
y.url=I+(I===y.url?(lc.test(y.url)?"&":"?")+"_="+u:"")
}(y.data&&y.hasContent&&!1!==y.contentType||d.contentType)&&H.setRequestHeader("Content-Type",y.contentType);
y.ifModified&&(m=m||y.url,
e.lastModified[m]&&H.setRequestHeader("If-Modified-Since",e.lastModified[m]),e.etag[m]&&H.setRequestHeader("If-None-Match",e.etag[m]));
H.setRequestHeader("Accept",y.dataTypes[0]&&y.accepts[y.dataTypes[0]]?y.accepts[y.dataTypes[0]]+("*"!==y.dataTypes[0]?", "+pc+";
 q=0.01":""):y.accepts["*"]);
for(x in y.headers)H.setRequestHeader(x,y.headers[x]);
if(!y.beforeSend||!1!==y.beforeSend.call(A,H,y)&&2!==F){
K="abort";
for(x in{
success:1,error:1,complete:1
})H[x](y[x]);
if(l=na(oc,y,d,H)){
H.readyState=1;
p&&C.trigger("ajaxSend",
[H,y]);
y.async&&0<y.timeout&&(q=setTimeout(function(){
H.abort("timeout")
},y.timeout));
try{
F=1,l.send(E,f)
}catch(G){
if(2>F)f(-1,G);
else throw G;

}
}else f(-1,"No Transport");
return H
}return H.abort()
},active:0,lastModified:{

},etag:{

}
});
var qc=[],Jd=/\?/,Va=/(=)\?(?=&|$)|\?\?/,Kd=e.now();
e.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var b=qc.pop()||e.expando+"_"+Kd++;
return this[b]=!0,b
}
});
e.ajaxPrefilter("json jsonp",function(d,f,m){
var g,r,q,l=d.data,u=d.url,p=!1!==d.jsonp,y=p&&Va.test(u),
x=p&&!y&&"string"==typeof l&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Va.test(l);
if("jsonp"===d.dataTypes[0]||y||x)return g=d.jsonpCallback=e.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,r=b[g],y?d.url=u.replace(Va,"$1"+g):x?d.data=l.replace(Va,"$1"+g):p&&(d.url+=(Jd.test(u)?"&":"?")+d.jsonp+"="+g),d.converters["script json"]=function(){
return q||e.error(g+" was not called"),q[0]
},d.dataTypes[0]="json",b[g]=function(){
q=arguments
},m.always(function(){
b[g]=
r;
d[g]&&(d.jsonpCallback=f.jsonpCallback,qc.push(g));
q&&e.isFunction(r)&&r(q[0]);
q=r=c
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
D.head||D.getElementsByTagName("head")[0]||D.documentElement;
return{
send:function(f,m){
d=D.createElement("script");
d.async="async";
b.scriptCharset&&(d.charset=b.scriptCharset);
d.src=b.url;
d.onload=d.onreadystatechange=function(b,f){
if(f||!d.readyState||/loaded|complete/.test(d.readyState))d.onload=d.onreadystatechange=null,e&&d.parentNode&&e.removeChild(d),d=c,f||m(200,"success")
};
e.insertBefore(d,e.firstChild)
},abort:function(){
d&&d.onload(0,1)
}
}
}
});
var ra,ub=b.ActiveXObject?function(){
for(var b in ra)ra[b](0,
1)
}:!1,Ld=0;
e.ajaxSettings.xhr=b.ActiveXObject?function(){
var c;
if(!(c=!this.isLocal&&zb()))a:{
try{
c=new b.ActiveXObject("Microsoft.XMLHTTP");
break a
}catch(d){

}c=void 0
}return c
}:zb;
var vb=e.ajaxSettings.xhr();
e.extend(e.support,{
ajax:!!vb,cors:!!vb&&"withCredentials"in vb
});
e.support.ajax&&e.ajaxTransport(function(d){
if(!d.crossDomain||e.support.cors){
var f;
return{
send:function(m,g){
var r,q,l=d.xhr();
d.username?l.open(d.type,d.url,d.async,d.username,d.password):l.open(d.type,d.url,d.async);
if(d.xhrFields)for(q in d.xhrFields)l[q]=
d.xhrFields[q];
d.mimeType&&l.overrideMimeType&&l.overrideMimeType(d.mimeType);
!d.crossDomain&&!m["X-Requested-With"]&&(m["X-Requested-With"]="XMLHttpRequest");
try{
for(q in m)l.setRequestHeader(q,m[q])
}catch(u){

}l.send(d.hasContent&&d.data||null);
f=function(b,m){
var n,q,s,u,p;
try{
if(f&&(m||4===l.readyState))if(f=c,r&&(l.onreadystatechange=e.noop,ub&&delete ra[r]),m)4!==l.readyState&&l.abort();
else{
n=l.status;
s=l.getAllResponseHeaders();
u={

};
(p=l.responseXML)&&p.documentElement&&(u.xml=p);
try{
u.text=
l.responseText
}catch(y){

}try{
q=l.statusText
}catch(x){
q=""
}!n&&d.isLocal&&!d.crossDomain?n=u.text?200:404:1223===n&&(n=204)
}
}catch(A){
m||g(-1,A)
}u&&g(n,q,u,s)
};
d.async?4===l.readyState?setTimeout(f,0):(r=++Ld,ub&&(ra||(ra={

},e(b).unload(ub)),ra[r]=f),l.onreadystatechange=f):f()
},abort:function(){
f&&f(0,1)
}
}
}
});
var Aa,Wa,Md=/^(?:toggle|show|hide)$/,Nd=RegExp("^(?:([-+])=|)("+Ea+")([a-z%]*)$","i"),Od=/queueHooks$/,Ba=[function(b,c,d){
var f,m,g,l,r,q,u=this,p=b.style,y={

},x=[],A=b.nodeType&&M(b);
d.queue||
(r=e._queueHooks(b,"fx"),null==r.unqueued&&(r.unqueued=0,q=r.empty.fire,r.empty.fire=function(){
r.unqueued||q()
}),r.unqueued++,u.always(function(){
u.always(function(){
r.unqueued--;
e.queue(b,"fx").length||r.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[p.overflow,p.overflowX,p.overflowY],"inline"===e.css(b,"display")&&"none"===e.css(b,"float")&&(!e.support.inlineBlockNeedsLayout||"inline"===J(b.nodeName)?p.display="inline-block":p.zoom=1));
d.overflow&&(p.overflow="hidden",
e.support.shrinkWrapBlocks||u.done(function(){
p.overflow=d.overflow[0];
p.overflowX=d.overflow[1];
p.overflowY=d.overflow[2]
}));
for(f in c)m=c[f],Md.exec(m)&&(delete c[f],m!==(A?"hide":"show")&&x.push(f));
if(m=x.length){
g=e._data(b,"fxshow")||e._data(b,"fxshow",{

});
A?e(b).show():u.done(function(){
e(b).hide()
});
u.done(function(){
var c;
e.removeData(b,"fxshow",!0);
for(c in y)e.style(b,c,y[c])
});
for(f=0;
f<m;
f++)c=x[f],l=u.createTween(c,A?g[c]:0),y[c]=g[c]||e.style(b,c),c in g||(g[c]=l.start,A&&(l.end=l.start,
l.start="width"===c||"height"===c?1:0))
}
}],ta={
"*":[function(b,c){
var d,f,m=this.createTween(b,c),g=Nd.exec(c),l=m.cur(),r=+l||0,q=1,u=20;
if(g){
d=+g[2];
f=g[3]||(e.cssNumber[b]?"":"px");
if("px"!==f&&r){
r=e.css(m.elem,b,!0)||d||1;
do q=q||".5",r/=q,e.style(m.elem,b,r+f);
while(q!==(q=m.cur()/l)&&1!==q&&--u)
}m.unit=f;
m.start=r;
m.end=g[1]?r+(g[1]+1)*d:d
}return m
}]
};
e.Animation=e.extend(Bb,{
tweener:function(b,c){
e.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,f=0,m=b.length;
f<m;
f++)d=b[f],ta[d]=ta[d]||
[],ta[d].unshift(c)
},prefilter:function(b,c){
c?Ba.unshift(b):Ba.push(b)
}
});
e.Tween=S;
S.prototype={
constructor:S,init:function(b,c,d,f,m,g){
this.elem=b;
this.prop=d;
this.easing=m||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=f;
this.unit=g||(e.cssNumber[d]?"":"px")
},cur:function(){
var b=S.propHooks[this.prop];
return b&&b.get?b.get(this):S.propHooks._default.get(this)
},run:function(b){
var c,d=S.propHooks[this.prop];
return this.options.duration?this.pos=c=e.easing[this.easing](b,this.options.duration*
b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),d&&d.set?d.set(this):S.propHooks._default.set(this),this
}
};
S.prototype.init.prototype=S.prototype;
S.propHooks={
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
S.propHooks.scrollTop=S.propHooks.scrollLeft={
set:function(b){
b.elem.nodeType&&b.elem.parentNode&&(b.elem[b.prop]=b.now)
}
};
e.each(["toggle","show","hide"],function(b,c){
var d=e.fn[c];
e.fn[c]=function(f,m,g){
return null==f||"boolean"==typeof f||!b&&e.isFunction(f)&&e.isFunction(m)?d.apply(this,arguments):this.animate(Ca(c,!0),f,m,g)
}
});
e.fn.extend({
fadeTo:function(b,c,d,e){
return this.filter(M).css("opacity",
0).show().end().animate({
opacity:c
},b,d,e)
},animate:function(b,c,d,f){
var m=e.isEmptyObject(b),g=e.speed(c,d,f);
c=function(){
var c=Bb(this,e.extend({

},b),g);
m&&c.stop(!0)
};
return m||!1===g.queue?this.each(c):this.queue(g.queue,c)
},stop:function(b,d,f){
var m=function(b){
var c=b.stop;
delete b.stop;
c(f)
};
return"string"!=typeof b&&(f=d,d=b,b=c),d&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,d=null!=b&&b+"queueHooks",g=e.timers,r=e._data(this);
if(d)r[d]&&r[d].stop&&m(r[d]);
else for(d in r)r[d]&&
r[d].stop&&Od.test(d)&&m(r[d]);
for(d=g.length;
d--;
)g[d].elem===this&&(null==b||g[d].queue===b)&&(g[d].anim.stop(f),c=!1,g.splice(d,1));
(c||!f)&&e.dequeue(this,b)
})
}
});
e.each({
slideDown:Ca("show"),slideUp:Ca("hide"),slideToggle:Ca("toggle"),fadeIn:{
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
e.fx=S.prototype.init;
e.fx.tick=function(){
for(var b,c=e.timers,
d=0;
d<c.length;
d++)b=c[d],!b()&&c[d]===b&&c.splice(d--,1);
c.length||e.fx.stop()
};
e.fx.timer=function(b){
b()&&e.timers.push(b)&&!Wa&&(Wa=setInterval(e.fx.tick,e.fx.interval))
};
e.fx.interval=13;
e.fx.stop=function(){
clearInterval(Wa);
Wa=null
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
var rc=/^(?:body|html)$/i;
e.fn.offset=function(b){
if(arguments.length)return b===
c?this:this.each(function(c){
e.offset.setOffset(this,b,c)
});
var d,f,m,g,r,l,q,u={
top:0,left:0
},p=this[0],y=p&&p.ownerDocument;
if(y)return(f=y.body)===p?e.offset.bodyOffset(p):(d=y.documentElement,e.contains(d,p)?("undefined"!=typeof p.getBoundingClientRect&&(u=p.getBoundingClientRect()),m=Cb(y),g=d.clientTop||f.clientTop||0,r=d.clientLeft||f.clientLeft||0,l=m.pageYOffset||d.scrollTop,q=m.pageXOffset||d.scrollLeft,{
top:u.top+l-g,left:u.left+q-r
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
var m=e(b),g=m.offset(),r=e.css(b,"top"),q=e.css(b,"left"),u={

},p={

},y,x;
("absolute"===f||"fixed"===f)&&-1<e.inArray("auto",[r,q])?(p=m.position(),y=p.top,x=p.left):(y=parseFloat(r)||0,x=parseFloat(q)||0);
e.isFunction(c)&&(c=c.call(b,d,g));
null!=
c.top&&(u.top=c.top-g.top+y);
null!=c.left&&(u.left=c.left-g.left+x);
"using"in c?c.using.call(b,u):m.css(u)
}
};
e.fn.extend({
position:function(){
if(this[0]){
var b=this[0],c=this.offsetParent(),d=this.offset(),f=rc.test(c[0].nodeName)?{
top:0,left:0
}:c.offset();
return d.top-=parseFloat(e.css(b,"marginTop"))||0,d.left-=parseFloat(e.css(b,"marginLeft"))||0,f.top+=parseFloat(e.css(c[0],"borderTopWidth"))||0,f.left+=parseFloat(e.css(c[0],"borderLeftWidth"))||0,{
top:d.top-f.top,left:d.left-f.left
}
}
},offsetParent:function(){
return this.map(function(){
for(var b=
this.offsetParent||D.body;
b&&!rc.test(b.nodeName)&&"static"===e.css(b,"position");
)b=b.offsetParent;
return b||D.body
})
}
});
e.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,d){
var f=/Y/.test(d);
e.fn[b]=function(m){
return e.access(this,function(b,m,g){
var j=Cb(b);
if(g===c)return j?d in j?j[d]:j.document.documentElement[m]:b[m];
j?j.scrollTo(f?e(j).scrollLeft():g,f?g:e(j).scrollTop()):b[m]=g
},b,m,arguments.length,null)
}
});
e.each({
Height:"height",Width:"width"
},function(b,d){
e.each({
padding:"inner"+
b,content:d,"":"outer"+b
},function(f,m){
e.fn[m]=function(m,g){
var r=arguments.length&&(f||"boolean"!=typeof m),q=f||(!0===m||!0===g?"margin":"border");
return e.access(this,function(d,f,m){
var g;
return e.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(g=d.documentElement,Math.max(d.body["scroll"+b],g["scroll"+b],d.body["offset"+b],g["offset"+b],g["client"+b])):m===c?e.css(d,f,m,q):e.style(d,f,m,q)
},d,r?m:c,r,null)
}
})
});
b.jQuery=b.$=e;
"function"==typeof define&&define.amd&&define.amd.jQuery&&
define("jquery",[],function(){
return e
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
}var minHeight=99999999;

function sizeHandler(){
if($("#game")){
w=window.innerWidth;
h=window.innerHeight;
ig.ua.mobile?(multiplier=Math.min(h/mobileHeight,w/mobileWidth),destW=mobileWidth*multiplier,destH=mobileHeight*multiplier):(multiplier=Math.min(h/desktopHeight,w/desktopWidth),destW=desktopWidth*multiplier,destH=desktopHeight*multiplier);
widthRatio=window.innerWidth/mobileWidth;
heightRatio=window.innerHeight/mobileHeight;
adjustLayers();
window.scrollTo(0,1);
for(var b=navigator.userAgent.split(" "),c=0;
c<b.length;
c++)b[c].substr(0,
8);
navigator.userAgent.indexOf("wv");
navigator.userAgent.indexOf("SamsungBrowser")
}
}function orientationHandler(){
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
document.ontouchmove=function(b){
window.scrollTo(0,1);
b.preventDefault()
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
var p=document.createElement("object");

p.id="jukebox-flashstream-"+this.id;
p.setAttribute("type","application/x-shockwave-flash");
p.setAttribute("classid","clsid:d27cdb6e-ae6d-11cf-96b8-444553540000");
p.setAttribute("width","0");
p.setAttribute("height","0");
g.movie=d+"?x="+(Date.now?Date.now():+new Date);
g.flashvars=b.join("&amp;
");
for(f in g)b=document.createElement("param"),b.setAttribute("name",f),b.setAttribute("value",g[f]),p.appendChild(b);
c.outerHTML=p.outerHTML;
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
d,f,g=0,p=c.length;
g<p;
g++)if(f=c[g].e,c[g].m.length&&"object"===typeof c[g].m)for(var z=0,q=c[g].m.length;
z<q;
z++)if(d=c[g].m[z],""!==b.canPlayType(d)){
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
}catch(x){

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

(function(){
var b={

},c=null,d=!0,f=!1;
if("undefined"!==typeof AudioContext)c=new AudioContext;
else if("undefined"!==typeof webkitAudioContext)c=new webkitAudioContext;
else if("undefined"!==typeof Audio){
d=!1;
try{
new Audio
}catch(g){
f=!0
}
}else d=!1,f=!0;
if(d){
var p="undefined"===typeof c.createGain?c.createGainNode():c.createGain();
p.gain.value=1;
p.connect(c.destination)
}var z=function(){
this._volume=1;
this._muted=!1;
this.usingWebAudio=d;
this.noAudio=f;
this._howls=[]
};
z.prototype={
volume:function(b){
b=
parseFloat(b);
if(0<=b&&1>=b){
this._volume=b;
d&&(p.gain.value=b);
for(var c in this._howls)if(this._howls.hasOwnProperty(c)&&!1===this._howls[c]._webAudio)for(b=0;
b<this._howls[c]._audioNode.length;
b++)this._howls[c]._audioNode[b].volume=this._howls[c]._volume*this._volume;
return this
}return d?p.gain.value:this._volume
},mute:function(){
this._setMuted(!0);
return this
},unmute:function(){
this._setMuted(!1);
return this
},_setMuted:function(b){
this._muted=b;
d&&(p.gain.value=b?0:this._volume);
for(var c in this._howls)if(this._howls.hasOwnProperty(c)&&
!1===this._howls[c]._webAudio)for(var f=0;
f<this._howls[c]._audioNode.length;
f++)this._howls[c]._audioNode[f].muted=b
}
};
var q=new z,z=null;
if(!f)var z=new Audio,x={
mp3:!!z.canPlayType("audio/mpeg;
").replace(/^no$/,""),opus:!!z.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!z.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!z.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,""),m4a:!!(z.canPlayType("audio/x-m4a;
")||z.canPlayType("audio/aac;
")).replace(/^no$/,
""),mp4:!!(z.canPlayType("audio/x-mp4;
")||z.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!z.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,"")
};
var A=function(b){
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
A.prototype={
load:function(){
var d=this,g=null;
if(!f){
for(var u=0;
u<d._urls.length;
u++){
var p,A;
if(d._format)p=d._format;
else if(A=d._urls[u].toLowerCase().split("?")[0],p=
(p=A.match(/.+\.([^?]+)(\?|$)/))&&2<=p.length?p:A.match(/data\:audio\/([^?]+);
/))p=p[1];
else{
d.on("loaderror");
return
}if(x[p]){
g=d._urls[u];
break
}
}if(g){
d._src=g;
if(d._webAudio){
var z=g;
if(z in b)d._duration=b[z].duration,C(d);
else{
var E=new XMLHttpRequest;
E.open("GET",z,!0);
E.responseType="arraybuffer";
E.onload=function(){
c.decodeAudioData(E.response,function(c){
c&&(b[z]=c,C(d,c))
},function(){
d.on("loaderror")
})
};
E.onerror=function(){
d._webAudio&&(d._buffer=!0,d._webAudio=!1,d._audioNode=[],delete d._gainNode,
d.load())
};
try{
E.send()
}catch(Xa){
E.onerror()
}
}
}else{
var K=new Audio;
d._audioNode.push(K);
K.src=g;
K._pos=0;
K.preload="auto";
K.volume=q._muted?0:d._volume*q.volume();
b[g]=d;
var J=function(){
d._duration=Math.ceil(10*K.duration)/10;
0===Object.getOwnPropertyNames(d._sprite).length&&(d._sprite={
_default:[0,1E3*d._duration]
});
d._loaded||(d._loaded=!0,d.on("load"));
d._autoplay&&d.play();
K.removeEventListener("canplaythrough",J,!1)
};
K.addEventListener("canplaythrough",J,!1);
K.load()
}return d
}
}d.on("loaderror")
},
urls:function(b){
return b?(this.stop(),this._urls="string"===typeof b?[b]:b,this._loaded=!1,this.load(),this):this._urls
},play:function(d,f){
var g=this;
"function"===typeof d&&(f=d);
if(!d||"function"===typeof d)d="_default";
if(!g._loaded)return g.on("load",function(){
g.play(d,f)
}),g;
if(!g._sprite[d])return"function"===typeof f&&f(),g;
g._inactiveNode(function(p){
p._sprite=d;
var x=0<p._pos?p._pos:g._sprite[d][0]/1E3,A=g._sprite[d][1]/1E3-p._pos,C=!(!g._loop&&!g._sprite[d][2]),z="string"===typeof f?f:
Math.round(Date.now()*Math.random())+"",K,J={
id:z,sprite:d,loop:C
};
K=setTimeout(function(){
!g._webAudio&&C&&g.stop(J.id,J.timer).play(d,J.id);
g._webAudio&&!C&&(g._nodeById(J.id).paused=!0,g._nodeById(J.id)._pos=0);
!g._webAudio&&!C&&g.stop(J.id,J.timer);
g.on("end",z)
},1E3*A);
g._onendTimer.push(K);
J.timer=g._onendTimer[g._onendTimer.length-1];
if(g._webAudio){
K=g._sprite[d][0]/1E3;
var P=g._sprite[d][1]/1E3;
p.id=z;
p.paused=!1;
K=[C,K,P];
P=g._nodeById(z);
P.bufferSource=c.createBufferSource();
P.bufferSource.buffer=
b[g._src];
P.bufferSource.connect(P.panner);
P.bufferSource.loop=K[0];
K[0]&&(P.bufferSource.loopStart=K[1],P.bufferSource.loopEnd=K[1]+K[2]);
P.bufferSource.playbackRate.value=g._rate;
g._playStart=c.currentTime;
p.gain.value=g._volume;
"undefined"===typeof p.bufferSource.start?p.bufferSource.noteGrainOn(0,x,A):p.bufferSource.start(0,x,A)
}else if(4===p.readyState)p.id=z,p.currentTime=x,p.muted=q._muted,p.volume=g._volume*q.volume(),setTimeout(function(){
p.play()
},0);
else{
g._clearEndTimer(K);
var za=d,na=
f,sa=function(){
g.play(za,na);
p.removeEventListener("canplaythrough",sa,!1)
};
p.addEventListener("canplaythrough",sa,!1);
return g
}g.on("play");
"function"===typeof f&&f(z);
return g
});
return g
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
"undefined"===typeof f.bufferSource.stop?f.bufferSource.noteOff(0):
f.bufferSource.stop(0)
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
}),
c;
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
f&&(d._webAudio?f.gain.value=b:f.volume=
b*q.volume());
return d
}return d._volume
},loop:function(b){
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
g++)if(f._audioNode[g].paused&&4===f._audioNode[g].readyState)return f._webAudio?f._audioNode[g]._pos:f._audioNode[g].currentTime
},pos3d:function(b,c,d,f){
var g=this;
c="undefined"===typeof c||!c?0:c;
d="undefined"===typeof d||!d?-0.5:d;
if(!g._loaded)return g.on("play",function(){
g.pos3d(b,c,d,f)
}),g;
if(0<=b||0>b){
if(g._webAudio){
var q=f?g._nodeById(f):g._activeNode();
q&&(g._pos3d=[b,c,d],q.panner.setPosition(b,c,d))
}
}else return g._pos3d;
return g
},fade:function(b,c,d,
f,g){
var q=this,p=Math.abs(b-c),x=b>c?"down":"up",p=p/0.01,A=d/p;
if(!q._loaded)return q.on("load",function(){
q.fade(b,c,d,f,g)
}),q;
q.volume(b,g);
for(var C=1;
C<=p;
C++)(function(){
var b=Math.round(1E3*(q._volume+("up"===x?0.01:-0.01)*C))/1E3;
setTimeout(function(){
q.volume(b,g);
b===c&&f&&f()
},A*C)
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
for(var c=
this._audioNode[0],d=0;
d<this._audioNode.length;
d++)if(this._audioNode[d].id===b){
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
this._webAudio?(f=this._setupAudioNode(),
b(f)):(this.load(),f=this._audioNode[this._audioNode.length-1],f.addEventListener("loadedmetadata",function(){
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
this._onendTimer[b]&&(clearTimeout(this._onendTimer[b]),
this._onendTimer.splice(b,1))
},_setupAudioNode:function(){
var b=this._audioNode,d=this._audioNode.length;
b[d]="undefined"===typeof c.createGain?c.createGainNode():c.createGain();
b[d].gain.value=this._volume;
b[d].paused=!0;
b[d]._pos=0;
b[d].readyState=4;
b[d].connect(p);
b[d].panner=c.createPanner();
b[d].panner.setPosition(this._pos3d[0],this._pos3d[1],this._pos3d[2]);
b[d].panner.connect(b[d]);
return b[d]
},on:function(b,c){
var d=this["_on"+b];
if("function"===typeof c)d.push(c);
else for(var f=0;
f<d.length;
f++)c?
d[f].call(this,c):d[f].call(this);
return this
},off:function(b,c){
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
c=q._howls.indexOf(this);
null!==c&&0<=c&&q._howls.splice(c,1);
delete b[this._src]
}
};
if(d)var C=function(b,c){
b._duration=c?c.duration:b._duration;
0===Object.getOwnPropertyNames(b._sprite).length&&
(b._sprite={
_default:[0,1E3*b._duration]
});
b._loaded||(b._loaded=!0,b.on("load"));
b._autoplay&&b.play()
};
"function"===typeof define&&define.amd&&define(function(){
return{
Howler:q,Howl:A
}
});
"undefined"!==typeof exports&&(exports.Howler=q,exports.Howl=A);
window.Howler=q;
window.Howl=A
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
if("function"!==typeof this)throw new TypeError("Function.prototype.bind - what is trying to be bound is not callable");
var c=Array.prototype.slice.call(arguments,1),d=this,f=function(){

},g=function(){
return d.apply(this instanceof f&&b?
this:b,c.concat(Array.prototype.slice.call(arguments)))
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
if(b instanceof Array)for(var c=[],d=0,f=b.length;
d<f;
d++)c[d]=ig.copy(b[d]);
else for(d in c={

},b)c[d]=ig.copy(b[d]);
return c
},merge:function(b,c){
for(var d in c){
var f=c[d];
if("object"!=typeof f||f instanceof HTMLElement||f instanceof ig.Class||null===f)b[d]=f;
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
},setVendorAttribute:function(b,c,d){
var f=c.charAt(0).toUpperCase()+c.substr(1);
b[c]="undefined"!==typeof b.imageSmoothingEnabled?b["ms"+f]=b["moz"+f]=b["o"+f]=d:b["ms"+f]=b["moz"+f]=b["webkit"+f]=b["o"+f]=d
},getVendorAttribute:function(b,c){
var d=c.charAt(0).toUpperCase()+c.substr(1);
return"undefined"!==typeof b.imageSmoothingEnabled?b[c]||b["ms"+d]||b["moz"+d]||b["o"+d]:b[c]||b["ms"+d]||b["moz"+d]||b["webkit"+d]||b["o"+d]
},normalizeVendorAttribute:function(b,
c){
var d=ig.getVendorAttribute(b,c);
!b[c]&&d&&(b[c]=d)
},getImagePixels:function(b,c,d,f,g){
var p=ig.$new("canvas");
p.width=b.width;
p.height=b.height;
var u=p.getContext("2d");
ig.System.SCALE.CRISP(p,u);
var y=ig.getVendorAttribute(u,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(u,"getImageDataHD");
var z=b.width/y,L=b.height/y;
p.width=Math.ceil(z);
p.height=Math.ceil(L);
u.drawImage(b,0,0,z,L);
return 1===y?u.getImageData(c,d,f,g):u.getImageDataHD(c,d,f,g)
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
for(var b=!1,c=
0;
c<ig._loadQueue.length;
c++){
for(var d=ig._loadQueue[c],f=!0,g=0;
g<d.requires.length;
g++){
var p=d.requires[g];
ig.modules[p]?ig.modules[p].loaded||(f=!1):(f=!1,ig._loadScript(p,d.name))
}f&&d.body&&(ig._loadQueue.splice(c,1),d.loaded=!0,d.body(),b=!0,c--)
}if(b)ig._execModules();
else if(!ig.baked&&0==ig._waitForOnload&&0!=ig._loadQueue.length){
b=[];
for(c=0;
c<ig._loadQueue.length;
c++){
f=[];
p=ig._loadQueue[c].requires;
for(g=0;
g<p.length;
g++)d=ig.modules[p[g]],(!d||!d.loaded)&&f.push(p[g]);
b.push(ig._loadQueue[c].name+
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
var c=1,d={

};
b.ig.setAnimation=function(f,g){
var p=c++;
d[p]=!0;
var z=function(){
d[p]&&(b.requestAnimationFrame(z,g),f())
};
b.requestAnimationFrame(z,g);
return p
};
b.ig.clearAnimation=function(b){
delete d[b]
}
}else b.ig.setAnimation=function(c){
return b.setInterval(c,1E3/60)
},b.ig.clearAnimation=function(c){
b.clearInterval(c)
};
var f=!1,g=/xyz/.test(function(){
xyz
})?/\bparent\b/:/.*/,p=0;
b.ig.Class=function(){

};
var z=function(b){
var c=this.prototype,d={

},f;
for(f in b)"function"==
typeof b[f]&&"function"==typeof c[f]&&g.test(b[f])?(d[f]=c[f],c[f]=function(b,c){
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
if(!f){
if(this.staticInstantiate){
var b=this.staticInstantiate.apply(this,arguments);
if(b)return b
}for(var c in this)"object"==typeof this[c]&&(this[c]=ig.copy(this[c]));
this.init&&this.init.apply(this,arguments)
}return this
}var A=this.prototype;
f=!0;

var C=new this;
f=!1;
for(var m in c)C[m]="function"==typeof c[m]&&"function"==typeof A[m]&&g.test(c[m])?function(b,c){
return function(){
var d=this.parent;
this.parent=A[b];
var f=c.apply(this,arguments);
this.parent=d;
return f
}
}(m,c[m]):c[m];
d.prototype=C;
d.prototype.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=z;
d.classId=C.classId=++p;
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
this.height),d=this.width*b,f=this.height*b,g=ig.$new("canvas");
g.width=d;
g.height=f;
for(var p=g.getContext("2d"),z=p.getImageData(0,0,d,f),q=0;
q<f;
q++)for(var x=0;
x<d;
x++){
var A=4*(Math.floor(q/b)*this.width+Math.floor(x/b)),C=4*(q*d+x);
z.data[C]=c.data[A];
z.data[C+1]=c.data[A+1];
z.data[C+2]=c.data[A+2];
z.data[C+3]=c.data[A+3]
}p.putImageData(z,0,0);
this.data=g
},draw:function(b,c,d,f,g,p){
if(this.loaded){
var z=ig.system.scale;
g=(g?g:this.width)*z;
p=(p?p:this.height)*z;
ig.system.context.drawImage(this.data,
d?d*z:0,f?f*z:0,g,p,ig.system.getDrawPos(b),ig.system.getDrawPos(c),g,p);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,f,g,p,z){
g=g?g:f;
if(this.loaded&&!(f>this.width||g>this.height)){
var q=ig.system.scale,x=Math.floor(f*q),A=Math.floor(g*q),C=p?-1:1,m=z?-1:1;
if(p||z)ig.system.context.save(),ig.system.context.scale(C,m);
ig.system.context.drawImage(this.data,Math.floor(d*f)%this.width*q,Math.floor(d*f/this.width)*g*q,x,A,ig.system.getDrawPos(b)*C-(p?x:0),ig.system.getDrawPos(c)*m-(z?A:0),x,A);
(p||
z)&&ig.system.context.restore();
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
for(var g=this.height+this.lineSpacing,p=0;
p<b.length;
p++)this.draw(b[p],c,d+p*g,f)
}else{
if(f==ig.Font.ALIGN.RIGHT||f==ig.Font.ALIGN.CENTER)p=this._widthForLine(b),c-=f==ig.Font.ALIGN.CENTER?p/2:p;
1!==this.alpha&&(ig.system.context.globalAlpha=this.alpha);
for(p=0;
p<b.length;
p++)f=b.charCodeAt(p),
c+=this._drawChar(f-this.firstChar,c,d);
1!==this.alpha&&(ig.system.context.globalAlpha=1);
ig.Image.drawCount+=b.length
}
},_drawChar:function(b,c,d){
if(!this.loaded||0>b||b>=this.indices.length)return 0;
var f=ig.system.scale,g=this.widthMap[b]*f,p=(this.height-2)*f;
ig.system.context.drawImage(this.data,this.indices[b]*f,0,g,p,ig.system.getDrawPos(c),ig.system.getDrawPos(d),g,p);
return this.widthMap[b]+this.letterSpacing
},_loadMetrics:function(b){
this.height=b.height-1;
this.widthMap=[];
this.indices=
[];
for(var c=ig.getImagePixels(b,0,b.height-1,b.width,1),d=0,f=0,g=0;
g<b.width;
g++){
var p=4*g+3;
127<c.data[p]?f++:128>c.data[p]&&f&&(this.widthMap.push(f),this.indices.push(g-f),d++,f=0)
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
var g=new Audio(f);
g.load();
this.clips[b].push(g)
}return this.clips[b][0]
}var p=new Audio(f);
d&&(p.addEventListener("canplaythrough",function q(c){
p.removeEventListener("canplaythrough",q,!1);
d(b,!0,c)
},!1),p.addEventListener("error",function(c){
d(b,!1,c)
},!1));
p.preload="auto";
p.load();
this.clips[b]=[p];
if(c)for(c=1;
c<ig.Sound.channels;
c++)g=new Audio(f),g.load(),this.clips[b].push(g);
return p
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
fps:30,width:320,height:240,realWidth:320,realHeight:240,scale:1,tick:0,animationId:0,newGameClass:null,running:!1,delegate:null,clock:null,canvas:null,context:null,init:function(b,c,d,f,g){
this.fps=c;
this.clock=new ig.Timer;
this.canvas=ig.$(b);
this.resize(d,f,g);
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
ig.System.drawMode=ig.System.DRAW.SUBPIXEL;
ig.System.SCALE={
CRISP:function(b,c){
ig.setVendorAttribute(c,"imageSmoothingEnabled",!1);
b.style.imageRendering="-webkit-optimize-contrast";
b.style.imageRendering="-moz-crisp-edges";
b.style.imageRendering="-o-crisp-edges";
b.style.imageRendering="-webkit-optimize-contrast";
b.style.imageRendering=
"crisp-edges";
b.style.msInterpolationMode="nearest-neighbor"
},SMOOTH:function(b,c){
ig.setVendorAttribute(c,"imageSmoothingEnabled",!0);
b.style.imageRendering="";
b.style.msInterpolationMode=""
}
};
ig.System.scaleMode=ig.System.SCALE.CRISP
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
},ignorePause:!0,initMouse:function(){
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
c))if(c="keydown"==b.type?b.keyCode:2==b.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1,0>c&&window.focus(),("touchstart"==b.type||"mousedown"==b.type)&&this.mousemove(b),c=this.bindings[c])this.actions[c]=!0,this.locks[c]||(this.presses[c]=!0,this.locks[c]=!0),b.stopPropagation(),b.preventDefault()
},keyup:function(b){
var c=b.target.tagName;
if(!("INPUT"==c||"TEXTAREA"==c))if(c=this.bindings["keyup"==b.type?b.keyCode:2==b.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1])this.delayedKeyup[c]=!0,b.stopPropagation(),b.preventDefault()
},
devicemotion:function(b){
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
},!1);
d.addEventListener("MSPointerDown",function(b){
f.touchStart(b,c)
},!1);
d.addEventListener("MSPointerUp",function(b){
f.touchEnd(b,c)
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

ig.module("impact.sound-handler").defines(function(){
ig.SoundHandler=ig.Class.extend({
formats:{
ogg:".ogg",mp3:".mp3"
},jukebox:null,pausePosition:null,globalMute:!1,forceMuted:!1,muted:!1,bgmStarted:!1,bgmPlaying:!1,soundPlaying:!1,currentSoundPlaying:null,soundBuffer:[],voSoundLoaded:[],sfxSoundLoaded:[],SOUNDID:{

},voSoundsToLoad:[],sfxSoundsToLoad:[{
name:"staticSound",path:"media/audio/play/static"
},{
name:"openingSound",path:"media/audio/opening/opening"
},{
name:"kittyopeningSound",path:"media/audio/opening/kittyopening"
},
{
name:"button",path:"media/audio/game/button"
},{
name:"jump",path:"media/audio/game/jump"
},{
name:"fire",path:"media/audio/game/fire"
},{
name:"hit",path:"media/audio/game/hit"
},{
name:"die",path:"media/audio/game/die"
},{
name:"power",path:"media/audio/game/power"
},{
name:"bomb",path:"media/audio/game/bomb"
},{
name:"bomb2",path:"media/audio/game/bomb2"
},{
name:"missle",path:"media/audio/game/missle"
},{
name:"knife",path:"media/audio/game/knife"
},{
name:"damage",path:"media/audio/game/damage"
},{
name:"mines",
path:"media/audio/game/fizz"
},{
name:"level",path:"media/audio/game/nextlevel"
}],debug:!1,init:function(){
ig.ua.mobile?(this.initSfx(),this.setupJukebox()):(this.initSfx(),this.setupDesktopMusic());
this.setupWindowHandler()
},allVoSoundLoaded:function(){
if(this.voSoundLoaded.length>=this.voSoundsToLoad.length){
this.debug&&console.log("Vo ready");
for(index=0;
index<this.voSoundLoaded.length;
index++)this.voSoundLoaded[index].on("end",function(b){
b.isPlaying=!1;
this.soundBuffer.pop()
}.bind(this,this.voSoundLoaded[index])),
this.voSoundLoaded[index].on("play",function(b){
b.isPlaying=!0
}.bind(this,this.voSoundLoaded[index]));
return!0
}return!1
},allSfxSoundLoaded:function(){
return this.sfxSoundLoaded.length>=this.sfxSoundsToLoad.length?!0:!1
},stopBackgroundMusic:function(){
ig.ua.mobile?this.pausePosition=this.jukebox.player.pause():ig.music.pause();
this.bgmPlaying=!1
},playBackgroundMusic:function(){
this.bgmPlaying||(this.bgmStarted=!0,ig.ua.mobile?this.pausePosition?this.jukebox.player.resume(this.pausePosition):this.jukebox.player.play(this.jukebox.player.settings.spritemap.music.start,
!0):ig.music.play(),this._unMuteBackgroundMusic(),this.bgmPlaying=!0)
},playSound:function(b){
if((b=this[b])&&(!this.forceMuted||!this.muted)&&!b.isPlaying)this.soundBuffer.push(b),b.play()
},stopAllAndPlaySound:function(b){
this.stopAllSounds();
this.playSound(b)
},stopAllSounds:function(){
for(index=0;
index<this.soundBuffer.length;
index++)this.soundBuffer[index].isPlaying=!1,this.soundBuffer.splice(0,1)[0].stop()
},addSound:function(b,c,d){
var f=c+this.formats.ogg;
c+=this.formats.mp3;
this.SOUNDID[b]=b;

this[b]=d?new Howl({
urls:[f,c],onload:d
}):new Howl({
urls:[f,c]
})
},_muteSounds:function(){
for(i=0;
i<ig.resources.length;
i++)ig.resources[i].multiChannel&&ig.resources[i].stop();
Howler.mute();
this.debug&&console.log("Sounds muted")
},_unMuteSounds:function(){
Howler.unmute();
ig.Sound.enabled=!0;
this.debug&&console.log("Sounds can play")
},_muteBackgroundMusic:function(){
ig.ua.mobile?(this.stopBackgroundMusic(),this.jukebox.player.setVolume(0)):ig.music.volume=0;
this.debug&&console.log("BGM muted");
this.bgmPlaying=
!1
},_unMuteBackgroundMusic:function(){
this.bgmStarted&&(ig.ua.mobile?(this.pausePosition?this.jukebox.player.resume(this.pausePosition):this.jukebox.player.play(this.jukebox.player.settings.spritemap.music.start,!0),this.jukebox.player.setVolume(1)):ig.music.volume=1,this.debug&&console.log("BGM can play"),this.bgmPlaying=!0)
},focusBlurMute:function(){
try{
ig.game.pauseGame()
}catch(b){

}this.forceMuted||this.mute()
},focusBlurUnmute:function(){
try{
ig.game.resumeGame()
}catch(b){

}this.forceMuted||this.unmute()
},
setForceMuted:function(b){
this.forceMuted=b
},mute:function(){
this.muted||(this._muteSounds(),this._muteBackgroundMusic(),this.muted=!0)
},unmute:function(){
this.muted&&(this._unMuteSounds(),this._unMuteBackgroundMusic(),this.muted=!1)
},setupWindowHandler:function(){
"true"===getQueryVariable("webview")?($(window).focus(function(){
ig.ua.mobile&&ig.game&&ig.game.resumeGame();
ig.soundHandler&&ig.soundHandler.focusBlurUnmute()
}),$(window).blur(function(){
ig.soundHandler&&ig.soundHandler.focusBlurMute()
})):
(window.onfocus=function(){
ig.ua.mobile&&ig.game&&ig.game.resumeGame();
ig.soundHandler&&ig.soundHandler.focusBlurUnmute()
},window.onblur=function(){
ig.soundHandler&&ig.soundHandler.focusBlurMute()
})
},initSfx:function(){
for(index=0;
index<this.sfxSoundsToLoad.length;
index++){
var b=function(b){
this.sfxSoundLoaded.push(this[b])
}.bind(this,this.sfxSoundsToLoad[index].name);
this.addSound(this.sfxSoundsToLoad[index].name,this.sfxSoundsToLoad[index].path,b)
}
},initVoSfx:function(){
for(index=0;
index<this.voSoundsToLoad.length;
index++){
var b=
function(b){
this.voSoundLoaded.push(this[b])
}.bind(this,this.voSoundsToLoad[index].name);
this.addSound(this.voSoundsToLoad[index].name,this.voSoundsToLoad[index].path,b)
}
},setupDesktopMusic:function(){
ig.music.add("media/audio/background.*","background")
},setupJukebox:function(){
ig.ua.mobile&&(this.jukebox=new ig.Jukebox,this.pausePosition=this.jukebox.player.settings.spritemap.music.start)
},forceLoopBGM:function(){
if(ig.ua.winPhone&&!this.forceMuted&&this.bgmPlaying&&this.jukebox&&this.jukebox.player&&
this.jukebox.player.settings.spritemap.music&&this.jukebox.player.settings.spritemap.music.loop){
if(0<=this.prevTime)if(this.jukebox.player.getCurrentTime()===this.prevTime){
if(this.silentCounter||(this.silentCounter=0),this.silentCounter++,this.jukebox.player.getCurrentTime()>=this.jukebox.player.settings.spritemap.music.end||this.silentCounter>0.0010*ig.soundHandler.jukebox.player.settings.timeout*ig.system.fps)this.jukebox.player.pause(),this.jukebox.player.play(this.jukebox.player.settings.spritemap.music.start,
!0),this.silentCounter=null
}else this.silentCounter=null;
this.prevTime=this.jukebox.player.getCurrentTime()
}
}
})
});
function getHiddenProp(){
var b=["webkit","moz","ms","o"];
if("hidden"in document)return"hidden";
for(var c=0;
c<b.length;
c++)if(b[c]+"Hidden"in document)return b[c]+"Hidden";
return null
}function isHidden(){
var b=getHiddenProp();
return!b?!1:document[b]
}var visProp=getHiddenProp();

if(visProp){
var evtname=visProp.replace(/[H|h]idden/,"")+"visibilitychange";
document.addEventListener(evtname,visChange)
}window.addEventListener("pagehide",function(){
ig.soundHandler&&ig.soundHandler.focusBlurMute()
},!1);
window.addEventListener("pageshow",function(){
ig.ua.mobile&&ig.game&&ig.game.resumeGame();
ig.soundHandler&&ig.soundHandler.focusBlurUnmute()
},!1);

function visChange(){
isHidden()?ig.soundHandler&&ig.soundHandler.focusBlurMute():(ig.ua.mobile&&ig.game&&ig.game.resumeGame(),ig.soundHandler&&ig.soundHandler.focusBlurUnmute())
}ig.baked=!0;

ig.module("impact.impact").requires("dom.ready","impact.loader","impact.system","impact.input","impact.sound","impact.sound-handler").defines(function(){
ig.main=function(b,c,d,f,g,p,z){
ig.system=new ig.System(b,d,f,g,p||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
ig.soundHandler=new ig.SoundHandler;
(new (z||ig.Loader)(c,ig.resources)).load()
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
var g=0;
d==b&&Math.abs(d.vel.y-c.vel.y)<d.minBounceVelocity&&(d.standing=!0,g=c.vel.x*ig.system.tick);
b=ig.game.collisionMap.trace(d.pos.x,d.pos.y,g,d==b?-f:f,d.size.x,d.size.y);
d.pos.y=b.pos.y;
d.pos.x=b.pos.x
}else ig.game.gravity&&(c.standing||0<b.vel.y)?(d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,0,-(b.pos.y+b.size.y-c.pos.y),b.size.x,b.size.y),b.pos.y=d.pos.y,0<b.bounciness&&
b.vel.y>b.minBounceVelocity?b.vel.y*=-b.bounciness:(b.standing=!0,b.vel.y=0)):(d=(b.vel.y-c.vel.y)/2,b.vel.y=-d,c.vel.y=d,g=c.vel.x*ig.system.tick,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,g,-f/2,b.size.x,b.size.y),b.pos.y=d.pos.y,b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,0,f/2,c.size.x,c.size.y),c.pos.y=b.pos.y)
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
lastSlope:1,tiledef:null,init:function(b,c,g){
this.parent(b,c);
this.tiledef=g||ig.CollisionMap.defaultTileDef;
for(var p in this.tiledef)p|0>this.lastSlope&&(this.lastSlope=p|0)
},trace:function(b,c,g,p,z,q){
var x={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},A=Math.ceil(Math.max(Math.abs(g),Math.abs(p))/this.tilesize);
if(1<A)for(var C=g/A,m=p/A,r=0;
r<A&&(C||m)&&!(this._traceStep(x,
b,c,C,m,z,q,g,p,r),b=x.pos.x,c=x.pos.y,x.collision.x&&(g=C=0),x.collision.y&&(p=m=0),x.collision.slope);
r++);
else this._traceStep(x,b,c,g,p,z,q,g,p,0);
return x
},_traceStep:function(b,c,g,p,z,q,x,A,C,m){
b.pos.x+=p;
b.pos.y+=z;
var r=0;
if(p){
var u=0<p?q:0,y=0>p?this.tilesize:0,r=Math.max(Math.floor(g/this.tilesize),0),M=Math.min(Math.ceil((g+x)/this.tilesize),this.height);
p=Math.floor((b.pos.x+u)/this.tilesize);
var L=Math.floor((c+u)/this.tilesize);
if(0<m||p==L||0>L||L>=this.width)L=-1;
if(0<=p&&p<this.width)for(var E=
r;
E<M&&!(-1!=L&&(r=this.data[E][L],1<r&&r<=this.lastSlope&&this._checkTileDef(b,r,c,g,A,C,q,x,L,E)));
E++)if(r=this.data[E][p],1==r||r>this.lastSlope||1<r&&this._checkTileDef(b,r,c,g,A,C,q,x,p,E)){
if(1<r&&r<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=r;
c=b.pos.x=p*this.tilesize-u+y;
A=0;
break
}
}if(z){
u=0<z?x:0;
z=0>z?this.tilesize:0;
r=Math.max(Math.floor(b.pos.x/this.tilesize),0);
y=Math.min(Math.ceil((b.pos.x+q)/this.tilesize),this.width);
E=Math.floor((b.pos.y+u)/this.tilesize);

M=Math.floor((g+u)/this.tilesize);
if(0<m||E==M||0>M||M>=this.height)M=-1;
if(0<=E&&E<this.height)for(p=r;
p<y&&!(-1!=M&&(r=this.data[M][p],1<r&&r<=this.lastSlope&&this._checkTileDef(b,r,c,g,A,C,q,x,p,M)));
p++)if(r=this.data[E][p],1==r||r>this.lastSlope||1<r&&this._checkTileDef(b,r,c,g,A,C,q,x,p,E)){
if(1<r&&r<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=r;
b.pos.y=E*this.tilesize-u+z;
break
}
}
},_checkTileDef:function(b,c,g,p,z,q,x,A,C,m){
var r=this.tiledef[c];
if(!r)return!1;
c=(r[2]-
r[0])*this.tilesize;
var u=(r[3]-r[1])*this.tilesize,y=r[4];
x=g+z+(0>u?x:0)-(C+r[0])*this.tilesize;
A=p+q+(0<c?A:0)-(m+r[1])*this.tilesize;
if(0<c*A-u*x){
if(0>z*-u+q*c)return y;
C=Math.sqrt(c*c+u*u);
m=u/C;
C=-c/C;
var M=x*m+A*C,r=m*M,M=C*M;
if(r*r+M*M>=z*z+q*q)return y||0.5>c*(A-q)-u*(x-z);
b.pos.x=g+z-r;
b.pos.y=p+q-M;
b.collision.slope={
x:c,y:u,nx:m,ny:C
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
trace:function(b,c,g,p){
return{
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b+g,y:c+p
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
for(var g=0;
g<f;
g++){
this.preRenderedChunks[g]=[];
for(var p=0;
p<d;
p++)this.preRenderedChunks[g][p]=this.preRenderChunk(p,g,p==d-1?b-p*this.chunkSize:this.chunkSize,g==f-1?
c-g*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,c,d,f){
var g=d/this.tilesize/ig.system.scale+1,p=f/this.tilesize/ig.system.scale+1,z=b*this.chunkSize/ig.system.scale%this.tilesize,q=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var x=ig.$new("canvas");
x.width=d;
x.height=f;
x.retinaResolutionEnabled=!1;
f=x.getContext("2d");
ig.System.scaleMode(x,f);
d=ig.system.context;

ig.system.context=f;
for(f=0;
f<g;
f++)for(var A=0;
A<p;
A++)if(f+b<this.width&&A+c<this.height){
var C=this.data[A+c][f+b];
C&&this.tiles.drawTile(f*this.tilesize-z,A*this.tilesize-q,C-1,this.tilesize)
}ig.system.context=d;
return x
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
if(this.repeat)var d=
this.width*this.tilesize*ig.system.scale,b=(b%d+d)%d,d=this.height*this.tilesize*ig.system.scale,c=(c%d+d)%d;
var d=Math.max(Math.floor(b/this.chunkSize),0),f=Math.max(Math.floor(c/this.chunkSize),0),g=Math.ceil((b+ig.system.realWidth)/this.chunkSize),p=Math.ceil((c+ig.system.realHeight)/this.chunkSize),z=this.preRenderedChunks[0].length,q=this.preRenderedChunks.length;
this.repeat||(g=Math.min(g,z),p=Math.min(p,q));
for(var x=0;
f<p;
f++){
for(var A=0,C=d;
C<g;
C++){
var m=this.preRenderedChunks[f%q][C%z],
r=-b+C*this.chunkSize-A,u=-c+f*this.chunkSize-x;
ig.system.context.drawImage(m,r,u);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle="#f0f",ig.system.context.strokeRect(r,u,this.chunkSize,this.chunkSize));
this.repeat&&m.width<this.chunkSize&&r+m.width<ig.system.realWidth&&(A+=this.chunkSize-m.width,g++)
}this.repeat&&m.height<this.chunkSize&&u+m.height<ig.system.realHeight&&(x+=this.chunkSize-m.height,p++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),
f=(this.scroll.y/this.tilesize).toInt(),g=this.scroll.x%this.tilesize,p=this.scroll.y%this.tilesize,z=-g-this.tilesize,g=ig.system.width+this.tilesize-g,q=ig.system.height+this.tilesize-p,x=-1,p=-p-this.tilesize;
p<q;
x++,p+=this.tilesize){
var A=x+f;
if(A>=this.height||0>A){
if(!this.repeat)continue;
A=(A%this.height+this.height)%this.height
}for(var C=-1,m=z;
m<g;
C++,m+=this.tilesize){
b=C+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=(b%this.width+this.width)%this.width
}if(b=this.data[A][b])(c=this.anims[b-
1])?c.draw(m,p):this.tiles.drawTile(m,p,b-1,this.tilesize)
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

},g=Math.floor(d.pos.y/this.cellSize),p=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,z=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,q=Math.floor(d.pos.x/this.cellSize);
q<p;
q++)for(var x=g;
x<z;
x++)if(b[q])if(b[q][x]){
for(var A=b[q][x],C=0;
C<A.length;
C++)d.touches(A[C])&&!f[A[C].id]&&(f[A[C].id]=!0,ig.Entity.checkPair(d,A[C]));
A.push(d)
}else b[q][x]=[d];
else b[q]={

},b[q][x]=[d]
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

ig.module("plugins.splash-loader").requires("impact.loader","impact.animation").defines(function(){
ig.SplashLoader=ig.Loader.extend({
splashDesktop:new ig.Image("media/graphics/splash/desktop/cover.jpg"),splashMobile:new ig.Image("media/graphics/splash/mobile/cover.jpg"),init:function(b,c){
this.parent(b,c);
ig.ua.mobile&&_SETTINGS.Ad.Mobile.Preroll.Enabled&&MobileAdInGamePreroll.Initialize()
},end:function(){
this.parent();
var b=0<=document.URL.indexOf("localhost")?500:3E3;
window.setTimeout("ig.system.setGame(MyGame)",
b)
},setupCustomAnimation:function(){
this.customAnim=new ig.Animation(this.customAnim,0.05,[0,1,2,3,4,5]);
this.customAnim.currentFrame=0;
ig.loadingScreen=this;
ig.loadingScreen.animationTimer=window.setInterval("ig.loadingScreen.animate()",100)
},animate:function(){
this.customAnim.currentFrame<this.customAnim.sequence.length?this.customAnim.currentFrame++:this.customAnim.currentFrame=0;
this.customAnim.gotoFrame(this.customAnim.currentFrame)
},draw:function(){
this._drawStatus+=(this.status-this._drawStatus)/
5;
ig.system.context.fillStyle="#000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
var b=ig.system.scale,c,d,f,g;
ig.ua.mobile?(c=180,d=24,f=0.5*ig.system.width-c/2,g=440,this.splashMobile.draw(0,0)):(c=250,d=10,f=0.5*ig.system.width-c/2,g=445,this.splashDesktop.draw(0,0));
ig.system.context.fillStyle="rgba(0, 0, 0, 0.8)";
ig.system.context.fillRect(f*b+b,g*b+b,c*b-b-b,d*b-b-b);
ig.system.context.fillStyle="#4DCD32";
ig.system.context.fillRect(f*b,g*b,c*b*this._drawStatus,d*b);
ig.system.context.fillStyle=
"#ffffff";
ig.system.context.font="16px";
c=_STRINGS.Splash.Loading;
ig.ua.mobile?(d=ig.system.width/2-ig.system.context.measureText(c).width/2-10,b=g*b+16):(d=ig.system.width/2-ig.system.context.measureText(c).width/2-20,b=g*b+28);
ig.system.context.fillText(c+Math.round(100*this._drawStatus)+"%",d,b);
ig.system.context.font="bold 14px Arial";
ig.system.context.fillStyle="#000000";
c="";
ig.ua.mobile?(d=ig.system.width/2-ig.system.context.measureText(c).width/2,b=380):(d=ig.system.width/2-ig.system.context.measureText(c).width/
2,b=325);
ig.system.context.font="bold 12px Arial";
ig.system.context.fillText(c,d,b);
c="";
ig.ua.mobile?(d=ig.system.width/2-ig.system.context.measureText(c).width/2,b=395):(d=ig.system.width/2-ig.system.context.measureText(c).width/2,b=340);
ig.system.context.font="bold 12px Arial";
ig.system.context.fillText(c,d,b)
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

},p={

},z={

},q=0,x=!1,A=!1,C=!1;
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
C=b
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
q=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
A=!0;
x=new ig.Timer;
for(var d in c)this.initEnd(d,c,p);
for(d in p)this.initStart(d,p,b,g),this.initDelta(d,z,b,p)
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
if(!A)return!1;
if(this.delay){
if(x.delta()<this.delay)return;
this.delay=0;
x.reset()
}if(this.paused||this.complete)return!1;
var c=(x.delta()+q)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in z)this.propUpdate(property,b,g,z,d);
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
x.reset();
-1!=this.loopNum&&this.loopNum--
}else if(this.loop==ig.Tween.Loop.Reverse){
c={

};
d={

};
ig.merge(c,p);
ig.merge(d,g);
ig.merge(g,c);
ig.merge(p,d);
for(property in p)this.initDelta(property,z,b,p);
q=0;
x.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
q+=x.delta()
};
this.resume=function(){
this.paused=
!1;
x.reset()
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
resources:["media/audio/background.mp3","media/audio/background.ogg"],autoplay:!1,spritemap:{
music:{
start:0,end:14.45,loop:!0
}
},timeout:1E3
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

ig.module("plugins.pause").requires("impact.game","impact.timer").defines(function(){
ig.Game.inject({
paused:!1,pauseDelayTimer:new ig.Timer,pauseButtonDelay:0.2,updateEntities:function(){
var b,c;
for(b=0;
c=this.entities[b];
++b)!c._killed&&!this.paused?c.update():c.ignorePause&&c.update()
},togglePause:function(b){
if(this.pauseDelayTimer.delta()>this.pauseButtonDelay){
if(this.paused=null!=b?b:!this.paused)this.onPause();
else this.onResume();
this.pauseDelayTimer.reset()
}
},onResume:function(){

},onPause:function(){

}
});

ig.Entity.inject({
ignorePause:!1
})
});
ig.baked=!0;

ig.module("plugins.touch-button").requires("impact.system","impact.input","impact.image").defines(function(){
ig.TouchButton=ig.Class.extend({
action:"undefined",image:null,tile:0,pos:{
x:0,y:0
},size:{
x:0,y:0
},area:{
x1:0,y1:0,x2:0,y2:0
},visible:!0,pressed:!1,touchId:0,init:function(b,c,d,f,g,p,z){
var q=parseInt(ig.system.canvas.offsetWidth)||ig.system.realWidth,q=ig.system.scale*(q/ig.system.realWidth),x=parseInt(ig.system.canvas.offsetHeight)||ig.system.realHeight,x=ig.system.scale*(x/ig.system.realHeight);

this.action=b;
this.pos={
x:c,y:d
};
this.size={
x:f,y:g
};
this.area={
x1:c*q,y1:d*x,x2:(c+f)*q,y2:(d+g)*x
};
this.image=p||null;
this.tile=z||0;
ig.ua.touchDevice&&(window.navigator.msPointerEnabled&&(ig.system.canvas.addEventListener("MSPointerDown",this.touchStart.bind(this),!1),ig.system.canvas.addEventListener("MSPointerUp",this.touchEnd.bind(this),!1),ig.system.canvas.style.msContentZooming="none",ig.system.canvas.style.msTouchAction="none"),ig.system.canvas.addEventListener("touchstart",this.touchStart.bind(this),
!1),ig.system.canvas.addEventListener("touchend",this.touchEnd.bind(this),!1))
},touchStart:function(b){
b.preventDefault();
if(!this.pressed&&this.visible){
for(var c=ig.system.canvas,d=0,f=0;
null!=c;
)d+=c.offsetLeft,f+=c.offsetTop,c=c.offsetParent;
if(b.touches)for(c=0;
c<b.touches.length;
c++){
var g=b.touches[c].pageX-d,p=b.touches[c].pageY-f;
if(g>this.area.x1&&g<this.area.x2&&p>this.area.y1&&p<this.area.y2){
this.pressed=!0;
this.touchId=b.touches[c].identifier;
ig.input.actions[this.action]=!0;
ig.input.locks[this.action]||
(ig.input.presses[this.action]=!0,ig.input.locks[this.action]=!0);
break
}
}else g=b.clientX-d,p=b.clientY-f,g>this.area.x1&&g<this.area.x2&&(p>this.area.y1&&p<this.area.y2)&&(this.pressed=!0,ig.input.actions[this.action]=!0,ig.input.locks[this.action]||(ig.input.presses[this.action]=!0,ig.input.locks[this.action]=!0))
}
},touchEnd:function(b){
b.preventDefault();
if(this.pressed&&this.visible)if(b.changedTouches)for(var c=0;
c<b.changedTouches.length;
c++){
if(b.changedTouches[c].identifier===this.touchId){
this.pressed=
!1;
this.touchId=0;
ig.input.delayedKeyup[this.action]=!0;
break
}
}else this.pressed=!1,ig.input.delayedKeyup[this.action]=!0
},draw:function(){
this.image&&this.visible&&this.image.drawTile(this.pos.x,this.pos.y,this.tile,this.size.x,this.size.y)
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
},splash:new ig.Image("branding/splash1.png"),init:function(b,c,d){
this.parent(b,c,d);
320>=ig.system.width?(this.size.x=320,this.size.y=200,this.anims.idle=new ig.Animation(this.splash_320x480,0,[0],!0)):(this.size.x=480,this.size.y=240,this.anims.idle=
new ig.Animation(this.splash_480x640,0,[0],!0));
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
},createClickableLayer:function(){
console.log("Build clickable layer");
this.checkClickableLayer("branding-splash",
_SETTINGS.Branding.Logo.Link,_SETTINGS.Branding.Logo.NewWindow)
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==b)return!0;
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
var p=window.innerHeight/mobileHeight,z=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*z);
$("#"+g.id).css("top",this.pos.y*p);
$("#"+g.id).css("width",this.size.x*z);
$("#"+g.id).css("height",this.size.y*p)
}else p=w/2-destW/2,z=h/2-destH/2,console.log(p,z),$("#"+g.id).css("left",p+this.pos.x*multiplier),$("#"+g.id).css("top",z+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),
$("#"+g.id).css("height",this.size.y*multiplier);
f?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+g.id).html("<a href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>");
dynamicClickableEntityDivs[b]={

};
dynamicClickableEntityDivs[b].width=this.size.x*multiplier;
dynamicClickableEntityDivs[b].height=this.size.y*multiplier;
dynamicClickableEntityDivs[b].entity_pos_x=this.pos.x;
dynamicClickableEntityDivs[b].entity_pos_y=this.pos.y
},
draw:function(){
ig.system.context.fillStyle="#ffffff";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
ig.system.context.fillStyle="#000";
ig.system.context.font="12px Arial";
320>=ig.system.width?ig.system.context.this.parent();
this.splash&&ig.system.context.drawImage(this.splash.data,0,0,this.splash.data.width,this.splash.data.height,
this.pos.x,this.pos.y,this.size.x,this.size.y)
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
ig.game.spawnEntity(EntityBrandingLogo,this.pos.x,this.pos.y,{
div_layer_name:b,centralize:centralize
})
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
},zIndex:10001,init:function(b,c,d){
this.parent(b,c,d);
"undefined"==typeof wm&&(_SETTINGS.Branding.Logo.Enabled?(this.size.x=_SETTINGS.Branding.Logo.Width,this.size.y=_SETTINGS.Branding.Logo.Height,d&&d.centralize&&(this.pos.x=ig.system.width/
2-this.size.x/2,console.log("centralize true ... centering branded logo ..."))):this.kill());
this.anims.idle=new ig.Animation(this.logo,0,[0],!0);
this.currentAnim=this.anims.idle;
d?(console.log("branding settings found ... using that div layer name"),b=d.div_layer_name):b="branding-logo";
_SETTINGS.Branding.Logo.LinkEnabled&&(console.log("logo link enabled"),this.checkClickableLayer(b,_SETTINGS.Branding.Logo.Link,_SETTINGS.Branding.Logo.NewWindow));
console.log("branding logo spawed ...")
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==
b)return!0;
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
var p=window.innerHeight/mobileHeight,z=window.innerWidth/
mobileWidth;
$("#"+g.id).css("left",this.pos.x*z);
$("#"+g.id).css("top",this.pos.y*p);
$("#"+g.id).css("width",this.size.x*z);
$("#"+g.id).css("height",this.size.y*p)
}else p=w/2-destW/2,z=h/2-destH/2,console.log(p,z),$("#"+g.id).css("left",p+this.pos.x*multiplier),$("#"+g.id).css("top",z+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
f?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+
d+"'></a>"):$("#"+g.id).html("<a href='"+c+"'><img style='width:100%;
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

ig.module("game.entities.button-play").requires("impact.entity").defines(function(){
EntityButtonPlay=ig.Entity.extend({
size:{
x:206,y:86
},type:ig.Entity.TYPE.B,gravityFactor:0,animSheet:new ig.AnimationSheet("media/graphics/game/menu/button-play.png",206,86),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.5,[0]);
ig.global.score=0;
ig.global.survivedTime=0;
ig.global.killcount=0;
ig.global.arrowCount=!0;
ig.global.firstPlay;
ig.global.leftkey=!1;
ig.global.rightkey=!1;
ig.global.shootkey=!1;

ig.global.jumpkey=!1;
ig.global.nextLevelTouch=!1
},update:function(){
this.parent()
},clicked:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button);
ig.ua.mobile?ig.game.director.jumpTo(LevelIngame):ig.game.director.jumpTo(LevelTutorial);
ig.global.firstPlay=!1
}
})
});
ig.baked=!0;

ig.module("game.io.multitouch-input").defines(function(){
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
for(var g=0;
g<b.touches.length;
g++){
var p=b.touches[g];
p&&this.touches.push({
x:(p.clientX-f.left)/c,y:(p.clientY-f.top)/d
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

for(var g=0;
g<b.touches.length;
g++){
var p=b.touches[g];
p&&this.touches.push({
x:(p.clientX-f.left)/c,y:(p.clientY-f.top)/d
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
for(var g=0;
g<b.length;
++g){
for(var p=b[g],z="undefined"!=typeof p.identifier?p.identifier:"undefined"!=typeof p.pointerId?p.pointerId:1,q=(p.clientX-f.left)/c,p=(p.clientY-f.top)/d,x=0;
x<this.touches.length;
++x)this.touches[x].identifier==z&&this.touches.splice(x,1);
this.touches.push({
x:q,y:p,identifier:z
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
if(window.navigator.msPointerEnabled)for(var g=
"undefined"!=typeof b.identifier?b.identifier:"undefined"!=typeof b.pointerId?b.pointerId:1,p=0;
p<this.touches.length;
++p)if(this.touches[p].identifier==g){
var z=(b.clientY-f.top)/d;
this.touches[p].x=(b.clientX-f.left)/c;
this.touches[p].y=z
}
}
})
});
ig.baked=!0;

ig.module("game.entities.button-more-games").requires("impact.entity").defines(function(){
EntityButtonMoreGames=ig.Entity.extend({
gravityFactor:0,logo:new ig.AnimationSheet("media/graphics/game/menu/button-more-game.png",206,86),size:{
x:206,y:86
},zIndex:750,init:function(b,c,d){
this.parent(b,c,d);
"undefined"==typeof wm&&(_SETTINGS.MoreGames.Enabled?(d.div_layer_name?(console.log("settings found ... using that div layer name"),b=d.div_layer_name):b="more-games",this.checkClickableLayer(b,_SETTINGS.MoreGames.Link,
_SETTINGS.MoreGames.NewWindow)):this.kill());
this.anims.idle=new ig.Animation(this.logo,0,[0],!0);
this.currentAnim=this.anims.idle
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==b)return!0;
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,
c,d,f){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var p=window.innerHeight/mobileHeight,z=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*z);
$("#"+g.id).css("top",this.pos.y*p);
$("#"+g.id).css("width",this.size.x*z);
$("#"+g.id).css("height",this.size.y*p)
}else p=document.getElementById("game").offsetLeft,z=document.getElementById("game").offsetTop,$("#"+g.id).css("left",p+this.pos.x*
multiplier),$("#"+g.id).css("top",z+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
f?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+'\' border="0" ></a>'):$("#"+g.id).html("<a href='"+c+"'><img style='width:100%;
height:100%' src='"+d+'\' border="0" ></a>');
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
this.sheildTimer&&0<this.sheildTimer.delta()&&(3>this.shieldAnim?(this.shieldAnim++,this.sheildTimer.reset()):(this.sheildTimer=null,this.moveTimer=new ig.Timer(0.0010),this.mIconTimer=new ig.Timer(0.05),this.titleTimer=new ig.Timer(0.15)));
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
for(var f=0,g=1;
48>=g;
g+=1)b.lineTo(0+800*Math.cos(2*g*Math.PI/48),0+800*Math.sin(2*g*Math.PI/48)),f++,2==f&&(f=0,b.lineTo(0,0));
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
},kittyAnim:-1,kittyImage:new ig.Image("media/graphics/opening/kitty.png"),kittyTitleImage:new ig.Image("media/graphics/opening/kittytitle.png"),init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
if(!ig.wm)if(_SETTINGS.DeveloperBranding.Splash.Enabled){
this.initTimer=new ig.Timer(0.1);
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.kittyopeningSound)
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
ignorePause:!0,type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,isClicking:!1,isHovering:!1,firstClick:!1,isReleased:!1,hoveringItem:null,objectArray:[],zIndex:5E3,check:function(b){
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
}else this.pos.x=ig.input.mouse.x-this.size.x/2,this.pos.y=ig.input.mouse.y-this.size.y/2;
var b=null,c=-1;
for(a=this.objectArray.length-1;
-1<a;
a--)this.objectArray[a].zIndex>c&&(c=this.objectArray[a].zIndex,
b=this.objectArray[a]);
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
ignorePause:!0,zIndex:1E3,_wmDrawBox:!0,_wmBoxColor:"rgba(0, 0, 255, 0.7)",size:{
x:20,y:20
},init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.bullet5").requires("impact.entity","plugins.director").defines(function(){
EntityBullet5=ig.Entity.extend({
size:{
x:12,y:14
},offset:{
x:0,y:0
},gravityFactor:30,maxVel:{
x:20,y:200
},friction:{
x:300,y:400
},health:1,bounciness:0.8,type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,collides:ig.Entity.COLLIDES.NEVER,touched:!1,timeUp:!1,animSheet:new ig.AnimationSheet("media/graphics/game/ingame/dinamite.png",12,14),name:"bullet5",init:function(b,c,d){
this.addAnim("hide",1,[2],!0);

this.addAnim("fast",0.1,[0],!1);
this.addAnim("idle",0.5,[0],!1);
this.parent(b,c,d);
this.minesSoundTimer=new ig.Timer(0);
this.bombSoundTimer=new ig.Timer(1);
this.miniPauseTimer=new ig.Timer;
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.mines)
},update:function(){
if(0<this.miniPauseTimer.delta()&&this.timeUp)this.touched=!0;
else if(0<this.bombSoundTimer.delta()&&!this.timeUp){
this.currentAnim=this.anims.hide;
if(!this.timeUp){
for(var b=0;
10>=b;
b++)ig.game.spawnEntity("EntityParticle",this.pos.x,this.pos.y,
{
vel:{
x:200,y:1E3
},name:"metal"
});
this.pos.x-=50;
this.pos.y-=50;
this.size.x=100;
this.size.y=100;
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.bomb2)
}this.timeUp=!0;
this.miniPauseTimer.set(0.03)
}else if(!this.timeUp){
try{
this.currentAnim.angle+=0.001857*Math.PI/9*(this.vel.x+this.vel.y)
}catch(c){

}if(0<this.minesSoundTimer.delta()){
for(b=0;
10>=b;
b++)ig.game.spawnEntity("EntityParticle",this.pos.x+5,this.pos.y,{
vel:{
x:20,y:200
},name:"fire",lifetime:0.5
});
this.currentAnim=this.anims.idle;
this.minesSoundTimer.set(0.29);

ig.soundHandler.playSound(ig.soundHandler.SOUNDID.mines)
}
}if(this.touched){
try{
ig.game.getEntitiesByType(EntityEarthquake)[0].triggeredBy()
}catch(d){

}this.kill()
}this.parent()
},check:function(){
if(!this.touched){
for(var b=0;
10>=b;
b++)ig.game.spawnEntity("EntityParticle",this.pos.x,this.pos.y,{
vel:{
x:200,y:1E3
},name:"metal"
});
this.pos.x-=50;
this.pos.y-=50;
this.size.x=100;
this.size.y=100;
this.touched=!0;
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.bomb2)
}this.parent()
},draw:function(){
this.parent()
},
kill:function(){
ig.game.getEntitiesByType(EntityPlayer)[0].mines-=1;
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.bullet4").requires("impact.entity","plugins.director").defines(function(){
EntityBullet4=ig.Entity.extend({
size:{
x:54,y:9
},offset:{
x:0,y:0
},gravityFactor:0,maxVel:{
x:1E3,y:320
},friction:{
x:0,y:0
},health:1,type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,collides:ig.Entity.COLLIDES.NEVER,animSheet:new ig.AnimationSheet("media/graphics/game/ingame/laser.png",54,9),name:"bullet4",init:function(b,c,d){
this.addAnim("idle",0.09,[0],!0);
this.parent(b,c,d);
this.invincibleTimer=
new ig.Timer
},update:function(){
0==this.vel.x&&this.kill();
this.parent()
},check:function(){
this.vel.x=0;
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.bullet3").requires("impact.entity","plugins.director").defines(function(){
EntityBullet3=ig.Entity.extend({
size:{
x:40,y:31
},offset:{
x:-10,y:-5
},gravityFactor:0,maxVel:{
x:1E3,y:320
},friction:{
x:0,y:0
},health:1E3,type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,collides:ig.Entity.COLLIDES.NEVER,animSheet:new ig.AnimationSheet("media/graphics/game/ingame/knife-anim.png",27,41),name:"bullet3",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0]);
this.knifeTimer=
new ig.Timer(0.01);
this.currentAnim.flip.x=!1==this.flip.x?!0:!1
},update:function(){
0<this.knifeTimer.delta()&&(this.type=ig.Entity.TYPE.C);
0.15<this.knifeTimer.delta()&&this.kill();
this.parent()
},check:function(){
this.parent()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.bullet2").requires("impact.entity","plugins.director").defines(function(){
EntityBullet2=ig.Entity.extend({
size:{
x:50,y:15
},offset:{
x:0,y:0
},gravityFactor:0,maxVel:{
x:1E3,y:320
},friction:{
x:0,y:0
},health:1,type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,collides:ig.Entity.COLLIDES.NEVER,flip:!0,effect:!1,animSheet:new ig.AnimationSheet("media/graphics/game/ingame/misslefull.png",145,15),name:"bullet2",hit:!1,reAnimate:!1,count:0,init:function(b,c,d){
this.addAnim("idle",
0.06,[0,1,2,3,4,5,6,7,8],!0);
this.addAnim("bomb",0.05,[1,2,3,4,5,6,7,8,9,10,11],!0);
this.parent(b,c,d);
this.invincibleTimer=new ig.Timer;
this.currentAnim.flip.x=!1==this.flip.x?!0:!1;
this.missleframe=10;
this.missleEffectTimer=new ig.Timer
},update:function(){
if(this.currentAnim==this.anims.bomb2)3==this.currentAnim.frame&&(this.hit=!0,this.type=0),9==this.currentAnim.frame?this.kill():this.vel.x=0;
else if((0==this.vel.x||0>this.pos.x||this.pos.x>ig.system.width-50)&&!this.hit){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.bomb);

this.animSheet=new ig.AnimationSheet("media/graphics/game/ingame/explosion.png",153,150);
this.addAnim("bomb2",0.05,[0,1,2,3,4,5,6,7,8,9],!0);
this.currentAnim=this.anims.bomb2;
try{
ig.game.getEntitiesByType(EntityEarthquake)[0].triggeredBy()
}catch(b){

}this.flip.x?(this.currentAnim.flip.x=!1,this.pos.x-=40,this.pos.y-=60,this.offset.x-=100,this.size.x=133,this.size.y=120):this.flip.x||(this.currentAnim.flip.x=!0,this.pos.x-=60,this.pos.y-=60,this.size.x=133,this.size.y=120);
this.hit=!0
}this.parent()
},
check:function(b){
this.parent();
if("second"==b.name&&!this.hit){
for(var c=0;
2>=c;
c++)ig.game.spawnEntity("EntityParticle",this.pos.x,this.pos.y);
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.bomb);
this.animSheet=new ig.AnimationSheet("media/graphics/game/ingame/explosion.png",153,150);
this.addAnim("bomb2",0.05,[0,1,2,3,4,5,6,7,8,9],!0);
this.currentAnim=this.anims.bomb2;
try{
ig.game.getEntitiesByType(EntityEarthquake)[0].triggeredBy()
}catch(d){

}this.flip.x?(b.pos.x+=5,this.currentAnim.flip.x=!1,
this.offset.x-=100,this.pos.x+=0,this.pos.y-=60,this.size.x=153,this.size.y=150):b.flip.x||(b.pos.x-=5,this.currentAnim.flip.x=!0,this.pos.x-=80,this.pos.y-=60,this.size.x=153,this.size.y=150);
b.receiveDamage(80,this);
this.hit=!0
}else if("boss"==b.name&&!this.hit){
for(c=0;
2>=c;
c++)ig.game.spawnEntity("EntityParticle",this.pos.x,this.pos.y);
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.bomb);
this.animSheet=new ig.AnimationSheet("media/graphics/game/ingame/explosion.png",153,150);
this.addAnim("bomb2",
0.05,[0,1,2,3,4,5,6,7,8,9],!0);
this.currentAnim=this.anims.bomb2;
try{
ig.game.getEntitiesByType(EntityEarthquake)[0].triggeredBy()
}catch(f){

}this.flip.x?(b.pos.x+=5,this.currentAnim.flip.x=!1,this.pos.x+=100,this.pos.y-=60,this.size.x=153,this.size.y=150):b.flip.x||(b.pos.x-=5,this.currentAnim.flip.x=!0,this.pos.x-=80,this.pos.y-=60,this.size.x=153,this.size.y=150);
b.receiveDamage(80,this);
this.hit=!0
}
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.earthquake").requires("impact.entity").defines(function(){
EntityEarthquake=ig.Entity.extend({
_wmDrawBox:!0,_wmBoxColor:"rgba(80, 130, 170, 0.7)",size:{
x:8,y:8
},duration:0.3,strength:3,quakeTimer:null,init:function(b,c,d){
this.quakeTimer=new ig.Timer;
this.parent(b,c,d)
},triggeredBy:function(){
this.quakeTimer.set(this.duration)
},update:function(){
var b=this.quakeTimer.delta();
-0.1>b?(b=this.strength*Math.pow(-b/this.duration,2),0.5<b&&(ig.game.screen.x+=Math.random().map(0,
1,-b,b),ig.game.screen.y+=Math.random().map(0,1,-b,b))):(ig.game.screen.x=0,ig.game.screen.y=0)
}
})
});
ig.baked=!0;

ig.module("game.entities.bullet").requires("impact.entity","plugins.director").defines(function(){
EntityBullet=ig.Entity.extend({
size:{
x:25,y:12
},offset:{
x:10,y:12
},gravityFactor:0,maxVel:{
x:1E3,y:320
},friction:{
x:0,y:0
},health:1,type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,collides:ig.Entity.COLLIDES.NEVER,flip:null,animSheet:new ig.AnimationSheet("media/graphics/game/ingame/bullet.png",45,36),name:"bullet",init:function(b,c,d){
this.addAnim("idle",0.09,[0],!0);
this.addAnim("hit",0.1,[1,2,
3,4],!0);
this.parent(b,c,d);
this.invincibleTimer=new ig.Timer
},update:function(){
this.currentAnim==this.anims.hit?3==this.currentAnim.frame?this.kill():(this.checkAgainst=this.type=ig.Entity.TYPE.NONE,this.vel.x=0):0==this.vel.x&&this.kill();
!1==this.flip.x?this.currentAnim.flip.x=!0:!0==this.flip.x&&(this.currentAnim.flip.x=!1);
this.parent()
},check:function(){
this.bossbullet||(this.currentAnim=this.anims.hit.rewind(),this.parent())
}
})
});
ig.baked=!0;

ig.module("game.entities.particle").requires("impact.entity").defines(function(){
EntityParticle=ig.Entity.extend({
size:{
x:5,y:3
},offset:{
x:0,y:0
},vel:{
x:50,y:50
},maxVel:{
x:600,y:600
},minBounceVelocity:0,gravityFactor:10,type:ig.Entity.TYPE.NONE,checkAgainst:ig.Entity.TYPE.NONE,collides:ig.Entity.COLLIDES.LITE,lifetime:1,fadetime:0.5,bounciness:0.6,friction:{
x:0,y:0
},name:"",animSheet:new ig.AnimationSheet("media/graphics/game/blood1.png",5,3),init:function(b,c,d){
this.parent(b,c,d);
this.vel.x*=2*
Math.random()-1;
this.vel.y*=2*Math.random()-1;
this.addAnim("idle",1,[0],!0);
this.addAnim("fire",1,[1],!0);
this.addAnim("metal",1,[2],!0);
this.idleTimer=new ig.Timer
},update:function(){
this.currentAnim="fire"==this.name?this.anims.fire:"metal"==this.name?this.anims.metal:this.anims.idle;
this.idleTimer.delta()>this.lifetime?this.kill():(this.currentAnim.alpha=this.idleTimer.delta().map(this.lifetime-this.fadetime,this.lifetime,1,0),this.parent())
}
})
});
ig.baked=!0;

ig.module("game.entities.player-enemy").requires("impact.entity","game.entities.bullet","game.entities.bullet2","game.entities.bullet5","game.entities.particle","plugins.director").defines(function(){
var b;
EntityPlayerEnemy=ig.Entity.extend({
size:{
x:20,y:30
},offset:{
x:10,y:9
},maxVel:{
x:120,y:0
},friction:{
x:0,y:20
},bounciness:0.1,gravityFactor:20,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,collides:ig.Entity.COLLIDES.NEVER,animSheet:new ig.AnimationSheet("media/graphics/game/ingame/enemy.png",
45,39),walk:200,jump:500,health:40,falling:!1,longjump:!0,init:function(c,d,f){
this.parent(c,d,f);
this.addAnim("idle",0.09,[0,1,2,3,4]);
this.addAnim("run",0.09,[0,1,2,3,4]);
this.addAnim("jump",0.2,[4]);
this.addAnim("fall",0.09,[4]);
this.addAnim("die",0.03,[20,21,22,23,24],!0);
b=Math.floor(2*Math.random()+1);
this.flip=1==b?!1:!0;
this.velTimer=new ig.Timer(0.5);
this.dieTimer=new ig.Timer(2)
},update:function(){
0<this.velTimer.delta()&&(this.vel.x=1==b?this.walk:-this.walk,this.velTimer.set(1E3));
0>this.vel.x?
(this.vel.x=-this.walk,this.flip=!0):0<this.vel.x&&(this.vel.x=this.walk,this.flip=!1);
0>this.vel.y&&!this.standing?this.currentAnim=this.anims.jump:0<this.vel.y&&!this.standing?this.currentAnim=this.anims.fall:(this.friction.y=100,this.currentAnim=this.anims.run);
this.currentAnim.flip.x=this.flip;
this.parent()
},check:function(b){
if("bullet"==b.name){
for(var d=0;
2>=d;
d++)ig.game.spawnEntity("EntityParticle",this.pos.x,this.pos.y);
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.hit);
b.currentAnim=
b.anims.hit;
if(this.currentAnim.flip.x&&b.flip.x||!this.currentAnim.flip.x&&!b.flip.x)b.flip.x?this.pos.x+=5:b.flip.x||(this.pos.x-=5);
this.receiveDamage(10,this)
}else if("bullet2"==b.name){
if(!1==b.hit){
for(d=0;
2>=d;
d++)ig.game.spawnEntity("EntityParticle",this.pos.x,this.pos.y);
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.bomb);
b.animSheet=new ig.AnimationSheet("media/graphics/game/ingame/explosion.png",153,150);
b.addAnim("bomb2",0.05,[0,1,2,3,4,5,6,7,8,9],!0);
b.currentAnim=b.anims.bomb2;
try{
ig.game.getEntitiesByType(EntityEarthquake)[0].triggeredBy()
}catch(f){

}b.flip.x?
(this.pos.x+=5,b.currentAnim.flip.x=!1,b.offset.x-=100,b.pos.x+=0,b.pos.y-=60,b.size.x=153,b.size.y=120):b.flip.x||(this.pos.x-=5,b.currentAnim.flip.x=!0,b.pos.x-=80,b.pos.y-=60,b.size.x=153,b.size.y=120)
}this.receiveDamage(80,this);
b.hit=!0
}else if("bullet3"==b.name){
for(d=0;
2>=d;
d++)ig.game.spawnEntity("EntityParticle",this.pos.x,this.pos.y);
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.hit);
this.receiveDamage(100,this)
}else if("bullet5"==b.name){
for(d=0;
30>=d;
d++)ig.game.spawnEntity("EntityParticle",
this.pos.x,this.pos.y);
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.hit);
b.currentAnim=b.anims.hit;
if(this.currentAnim.flip.x&&b.flip.x||!this.currentAnim.flip.x&&!b.flip.x)b.flip.x?this.pos.x+=5:b.flip.x||(this.pos.x-=5);
this.receiveDamage(100,this)
}
},draw:function(){
ig.system.context.fillStyle="rgb(255,0,0)";
ig.system.context.beginPath();
ig.system.context.rect(this.pos.x,this.pos.y-10,30*this.health/40,5);
ig.system.context.closePath();
ig.system.context.fill();
this.parent()
},kill:function(b){
if(!b){
for(b=
0;
10>=b;
b++)ig.game.spawnEntity("EntityParticle",this.pos.x,this.pos.y);
ig.global.score+=20;
ig.global.killcount+=1;
ig.global.boss=!0
}this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.player-enemy-second").requires("impact.entity","game.entities.bullet","plugins.director").defines(function(){
var b;
EntityPlayerEnemySecond=ig.Entity.extend({
size:{
x:19,y:37
},offset:{
x:15,y:8
},bounciness:0.1,gravityFactor:20,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,collides:ig.Entity.COLLIDES.NEVER,name:"second",animSheet:new ig.AnimationSheet("media/graphics/game/ingame/boss.png",69,45),walk:50,jump:500,health:200,falling:!1,longjump:!0,flip:null,init:function(c,
d,f){
this.parent(c,d,f);
this.addAnim("idle",0.09,[0,1,2,3]);
this.addAnim("run",0.09,[0,1,2,3]);
this.addAnim("jump",0.2,[4]);
this.addAnim("fall",0.09,[4]);
this.addAnim("bossidle",0.09,[5,6,7,8]);
this.addAnim("bossrun",0.09,[5,6,7,8]);
this.addAnim("bossjump",0.2,[9]);
this.addAnim("bossfall",0.09,[9]);
b=Math.floor(2*Math.random()+1);
this.flip=1==b?!1:!0;
this.velTimer=new ig.Timer(0.5);
this.shootTimer=new ig.Timer(0.1)
},update:function(){
"boss"==this.name?(0<this.velTimer.delta()&&(this.vel.x=1==b?this.walk:
-this.walk,this.velTimer.set(1E3)),0>this.vel.x?(this.vel.x=-this.walk,this.flip=!0,this.offset.x=30):0<this.vel.x&&(this.vel.x=this.walk,this.flip=!1,this.offset.x=15),0>this.vel.y&&!this.standing?this.currentAnim=this.anims.bossjump:0<this.vel.y&&!this.standing?this.currentAnim=this.anims.bossfall:(this.friction.y=100,this.currentAnim=this.anims.bossidle),this.currentAnim.flip.x=this.flip,0<this.shootTimer.delta()&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.fire),this.shootTimer.set(3),
!1==this.flip?ig.game.spawnEntity("EntityBullet",this.pos.x+25,this.pos.y+12,{
vel:{
x:500,y:0
},flip:{
x:!0
},type:ig.Entity.TYPE.B,bossbullet:!0
}):!0==this.flip&&ig.game.spawnEntity("EntityBullet",this.pos.x-25,this.pos.y+12,{
vel:{
x:-500,y:0
},flip:{
x:!1
},type:ig.Entity.TYPE.B,bossbullet:!0
}))):(0<this.velTimer.delta()&&(this.vel.x=1==b?this.walk:-this.walk,this.velTimer.set(1E3)),0>this.vel.x?(this.vel.x=-this.walk,this.flip=!0,this.offset.x=30):0<this.vel.x&&(this.vel.x=this.walk,this.flip=!1,this.offset.x=
15),0>this.vel.y&&!this.standing?this.currentAnim=this.anims.jump:0<this.vel.y&&!this.standing?this.currentAnim=this.anims.fall:(this.friction.y=100,this.currentAnim=this.anims.idle),this.currentAnim.flip.x=this.flip);
this.parent()
},check:function(b){
if("bullet"==b.name){
for(var d=0;
2>=d;
d++)ig.game.spawnEntity("EntityParticle",this.pos.x,this.pos.y);
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.hit);
b.flip.x?this.pos.x+=5:b.flip.x||(this.pos.x-=5);
this.receiveDamage(20,this)
}else if("bullet2"==
b.name){
if(!1==b.hit){
for(d=0;
2>=d;
d++)ig.game.spawnEntity("EntityParticle",this.pos.x,this.pos.y);
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.bomb);
b.animSheet=new ig.AnimationSheet("media/graphics/game/ingame/explosion.png",153,150);
b.addAnim("bomb2",0.05,[0,1,2,3,4,5,6,7,8,9],!0);
b.currentAnim=b.anims.bomb2;
try{
ig.game.getEntitiesByType(EntityEarthquake)[0].triggeredBy()
}catch(f){

}b.flip.x?(this.pos.x+=5,b.currentAnim.flip.x=!1,b.pos.x+=100,b.pos.y-=60,b.size.x=153,b.size.y=150):b.flip.x||
(this.pos.x-=5,b.currentAnim.flip.x=!0,b.pos.x-=80,b.pos.y-=60,b.size.x=153,b.size.y=150)
}1>b.count&&(b.count++,this.receiveDamage(80,this));
b.hit=!0
}else if("bullet3"==b.name){
for(d=0;
8>=d;
d++)ig.game.spawnEntity("EntityParticle",this.pos.x,this.pos.y);
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.hit);
b.currentAnim=b.anims.hit;
this.receiveDamage(120,this)
}else if("bullet5"==b.name){
for(d=0;
8>=d;
d++)ig.game.spawnEntity("EntityParticle",this.pos.x,this.pos.y);
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.hit);

b.currentAnim=b.anims.hit;
this.receiveDamage(150,this)
}
},draw:function(){
300<this.health?(ig.system.context.fillStyle="rgb(255,255,0)",ig.system.context.beginPath(),ig.system.context.rect(this.pos.x,this.pos.y-10,25,5),ig.system.context.closePath(),ig.system.context.fill(),ig.system.context.fillStyle="rgb(0,255,255)",ig.system.context.beginPath(),ig.system.context.rect(this.pos.x,this.pos.y-10,25*(this.health-300)/100,5)):200<this.health?(ig.system.context.fillStyle="rgb(0,255,0)",ig.system.context.beginPath(),
ig.system.context.rect(this.pos.x,this.pos.y-10,25,5),ig.system.context.closePath(),ig.system.context.fill(),ig.system.context.fillStyle="rgb(255,255,0)",ig.system.context.beginPath(),ig.system.context.rect(this.pos.x,this.pos.y-10,25*(this.health-200)/100,5)):100<this.health?(ig.system.context.fillStyle="rgb(255,0,0)",ig.system.context.beginPath(),ig.system.context.rect(this.pos.x,this.pos.y-10,25,5),ig.system.context.closePath(),ig.system.context.fill(),ig.system.context.fillStyle="rgb(0,255,0)",
ig.system.context.beginPath(),ig.system.context.rect(this.pos.x,this.pos.y-10,25*(this.health-100)/100,5)):(ig.system.context.fillStyle="rgb(255,0,0)",ig.system.context.beginPath(),ig.system.context.rect(this.pos.x,this.pos.y-10,25*this.health/100,5));
ig.system.context.closePath();
ig.system.context.fill();
this.parent()
},kill:function(b){
if("boss"==this.name&&!b)ig.global.score+=140,ig.global.killboss=!0;
else if("boss"==this.name&&b)ig.global.bossAgain=!0;
else if(!b){
for(b=0;
10>=b;
b++)ig.game.spawnEntity("EntityParticle",
this.pos.x,this.pos.y);
ig.global.score+=60;
ig.global.killcount+=1;
ig.global.boss=!0
}this.spawnRate++;
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.showtext").requires("impact.entity").defines(function(){
EntityShowtext=ig.Entity.extend({
size:{
x:3,y:3
},offset:{
x:0,y:0
},vel:{
x:0,y:-50
},maxVel:{
x:600,y:600
},gravityFactor:3,collides:ig.Entity.COLLIDES.NEVER,lifetime:0.65,fadetime:0.8,friction:{
x:0,y:0
},font:null,animSheet:new ig.AnimationSheet("media/graphics/game/ingame/metal.png",3,3),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.idleTimer=new ig.Timer
},update:function(){
this.idleTimer.delta()>
this.lifetime?this.kill():(this.currentAnim.alpha=this.idleTimer.delta().map(this.lifetime-this.fadetime,this.lifetime,1,0),this.parent())
},draw:function(){
ig.system.context.font="8pt bit-wonder";
ig.system.context.fillStyle="#000000";
ig.system.context.textAlign="left";
ig.system.context.fillText(this.font,this.pos.x-26,this.pos.y-15)
},check:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.tweenarrow").requires("impact.entity").defines(function(){
EntityTweenarrow=ig.Entity.extend({
size:{
x:20,y:20
},offset:{
x:0,y:20
},gravityFactor:0,checkAgainst:ig.Entity.TYPE.A,collides:ig.Entity.COLLIDES.NEVER,animSheet:new ig.AnimationSheet("media/graphics/game/arrow.png",20,20),tweenx:0,tweeny:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
ig.global.wm||this.tween({
pos:{
x:this.tweenx,y:this.tweeny
}
},1,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Sinusoidal.EaseInOut,
loop:ig.Tween.Loop.Reverse
}).start()
},check:function(){
this.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.power-up").requires("impact.entity","plugins.director","game.entities.showtext","game.entities.tweenarrow").defines(function(){
EntityPowerUp=ig.Entity.extend({
size:{
x:15,y:18
},offset:{
x:35,y:25
},gravityFactor:10,checkAgainst:ig.Entity.TYPE.A,chosenValue:0,dis_y:0,animSheet:new ig.AnimationSheet("media/graphics/game/ingame/power-up.png",90,72),init:function(b,c,d){
do this.chosenValue=Math.floor(4*Math.random()+1);
while(ig.global.power==this.chosenValue);
ig.global.power=this.chosenValue;

switch(this.chosenValue){
case 1:this.addAnim("idle",0.1,[8]);
break;
case 2:this.addAnim("idle",0.1,[8]);
break;
case 3:this.addAnim("idle",0.1,[8]);
break;
case 4:this.addAnim("idle",0.1,[8])
}this.pauseTimer=new ig.Timer(1);
this.parent(b,c,d)
},update:function(){
0<this.pauseTimer.delta()&&!0==ig.global.arrowCount&&(ig.game.spawnEntity("EntityTweenarrow",this.pos.x+3,this.pos.y-10,{
tweenx:this.pos.x+3,tweeny:this.pos.y
}),ig.global.arrowCount=!1);
this.parent()
},check:function(b){
b.powerup&&!b.killed&&(b.cannonTimer.set(0),
b.rageTimer.set(0),b.knifeTimer.set(0),b.minesTimer.set(0),1==this.chosenValue?(b.rage=!0,b.cannon=!1,b.knife=!1,b.rageTimer.set(10),ig.game.spawnEntity("EntityShowtext",b.pos.x,b.pos.y,{
font:"Machine Gun"
})):2==this.chosenValue?(b.cannon=!0,b.rage=!1,b.knife=!1,b.cannonTimer.set(10),ig.game.spawnEntity("EntityShowtext",b.pos.x,b.pos.y,{
font:"Rocket Launcher"
})):3==this.chosenValue?(b.cannon=!1,b.rage=!1,b.knife=!0,b.knifeTimer.set(10),ig.game.spawnEntity("EntityShowtext",b.pos.x,b.pos.y,{
font:"Knife"
})):
4==this.chosenValue?(b.cannon=!1,b.rage=!1,b.knife=!1,b.mines=!0,b.minesTimer.set(10),ig.game.spawnEntity("EntityShowtext",b.pos.x,b.pos.y,{
font:"Dynamite"
})):(b.cannon=!1,b.rage=!1,b.knife=!0,b.knifeTimer.set(10)),ig.global.score+=50,ig.global.spawnpower=!0,ig.soundHandler.playSound(ig.soundHandler.SOUNDID.power),this.kill())
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.ingame-spawn").requires("impact.entity","game.entities.player-enemy","game.entities.player-enemy-second","game.entities.power-up","game.entities.tweenarrow","plugins.director").defines(function(){
var b,c,d;
EntityIngameSpawn=ig.Entity.extend({
size:{
x:20,y:20
},gravityFactor:0,spawnRate:0,firstspawn:!0,init:function(b,c,p){
this.parent(b,c,p);
this.enemyTimer=new ig.Timer(0.5);
this.gameTimer=new ig.Timer(1);
this.miniPause=new ig.Timer(1);
this.spawnTimer=new ig.Timer(0);
ig.global.spawnpower=
!0;
ig.global.boss=!0;
d=1
},update:function(){
0<this.gameTimer.delta()&&(ig.global.survivedTime+=1,this.gameTimer.set(1));
this.enemySpawn();
3==ig.game.director.currentLevel?this.elementSpawn():4==ig.game.director.currentLevel?this.elementSpawnDesert():5==ig.game.director.currentLevel&&this.elementSpawnMountain();
this.parent()
},enemySpawn:function(){
0<this.enemyTimer.delta()?(ig.game.spawnEntity("EntityPlayerEnemy",this.pos.x,this.pos.y,{
zIndex:-75
}),ig.game.sortEntitiesDeferred(),ig.ua.mobile?this.enemyTimer.set(3):
this.enemyTimer.set(2.5)):0<this.spawnRate&&0<this.miniPause.delta()&&(this.miniPause.reset(),ig.game.spawnEntity("EntityPlayerEnemy",this.pos.x,this.pos.y,{
animSheet:new ig.AnimationSheet("media/graphics/game/ingame/enemy-red.png",45,39),walk:120,zIndex:-75
}),ig.game.sortEntitiesDeferred(),this.spawnRate--);
!0==ig.global.bossAgain?(ig.game.spawnEntity("EntityPlayerEnemySecond",this.pos.x,this.pos.y,{
size:{
x:30,y:37
},zIndex:-75,name:"boss",health:400
}),ig.game.sortEntitiesDeferred(),ig.global.bossAgain=
!1,ig.global.killboss=!1,ig.global.boss=!1):0!=ig.global.killcount&&0==ig.global.killcount%30&&!0==ig.global.boss?(ig.global.killcount++,ig.game.spawnEntity("EntityPlayerEnemySecond",this.pos.x,this.pos.y,{
size:{
x:30,y:37
},name:"boss",health:400,zIndex:-75
}),ig.game.sortEntitiesDeferred(),ig.global.killboss=!1,ig.global.boss=!1):0!=ig.global.killcount&&0==ig.global.killcount%6&&!0==ig.global.boss&&(ig.game.spawnEntity("EntityPlayerEnemySecond",this.pos.x,this.pos.y,{
zIndex:-75
}),ig.game.sortEntitiesDeferred(),
ig.global.boss=!1)
},elementSpawn:function(){
ig.global.spawnpower&&(this.spawnTimer.set(5),ig.global.spawnpower=!1);
if(0<=this.spawnTimer.delta()||this.firstspawn){
for(var f=Math.floor(5*Math.random()+1),g=Math.floor(50*Math.random()+10);
d==f;
)f=Math.floor(5*Math.random()+1);
d=f;
switch(d){
case 1:b=306;
c=280-g;
break;
case 2:b=223;
c=397-g;
break;
case 3:b=407;
c=397-g;
break;
case 4:b=Math.floor(133*Math.random())+18;
c=189-g;
break;
case 5:b=Math.floor(133*Math.random())+466,c=189-g
}ig.game.spawnEntity("EntityPowerUp",
b,c,{
dis_y:g
});
this.firstspawn=!1;
this.spawnTimer.set(5E3)
}
},elementSpawnDesert:function(){
ig.global.spawnpower&&(this.spawnTimer.set(5),ig.global.spawnpower=!1);
if(0<=this.spawnTimer.delta()||this.firstspawn){
for(var f=Math.floor(7*Math.random()+1),g=Math.floor(50*Math.random()+10);
d==f;
)f=Math.floor(7*Math.random()+1);
d=f;
switch(d){
case 1:b=306;
c=333-g;
break;
case 2:b=221;
c=429-g;
break;
case 3:b=395;
c=429-g;
break;
case 4:b=55;
c=253-g;
break;
case 5:b=550;
c=253-g;
break;
case 6:b=Math.floor(31*Math.random())+
127;
c=157-g;
break;
case 7:b=Math.floor(109*Math.random())+383,c=157-g
}ig.game.spawnEntity("EntityPowerUp",b,c,{
dis_y:g
});
this.firstspawn=!1;
this.spawnTimer.set(5E3)
}
},elementSpawnMountain:function(){
ig.global.spawnpower&&(this.spawnTimer.set(5),ig.global.spawnpower=!1);
if(0<=this.spawnTimer.delta()||this.firstspawn){
for(var f=Math.floor(7*Math.random()+1),g=Math.floor(50*Math.random()+10);
d==f;
)f=Math.floor(7*Math.random()+1);
d=f;
switch(d){
case 1:b=302;
c=317-g;
break;
case 2:b=78;
c=253-g;
break;
case 3:b=
542;
c=253-g;
break;
case 4:b=215;
c=429-g;
break;
case 5:b=407;
c=429-g;
break;
case 6:b=Math.floor(97*Math.random())+98;
c=157-g;
break;
case 7:b=Math.floor(101*Math.random())+422,c=157-g
}ig.game.spawnEntity("EntityPowerUp",b,c,{
dis_y:g
});
this.firstspawn=!1;
this.spawnTimer.set(5E3)
}
}
})
});
ig.baked=!0;

ig.module("game.entities.particle2").requires("impact.entity").defines(function(){
EntityParticle2=ig.Entity.extend({
size:{
x:3,y:3
},offset:{
x:0,y:0
},vel:{
x:0,y:0
},maxVel:{
x:600,y:600
},gravityFactor:3,collides:ig.Entity.COLLIDES.NEVER,lifetime:0.3,fadetime:0.1,friction:{
x:0,y:0
},animSheet:new ig.AnimationSheet("media/graphics/game/ingame/metal.png",3,3),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.idleTimer=new ig.Timer
},update:function(){
this.idleTimer.delta()>this.lifetime?
this.kill():(this.currentAnim.alpha=this.idleTimer.delta().map(this.lifetime-this.fadetime,this.lifetime,1,0),this.parent())
}
})
});
ig.baked=!0;

ig.module("game.entities.endgametext").requires("impact.entity").defines(function(){
EntityEndgametext=ig.Entity.extend({
size:{
x:353,y:24
},gravityFactor:0,collides:ig.Entity.COLLIDES.NEVER,animSheet:new ig.AnimationSheet("media/graphics/game/continuetext.png",353,24),ignorePause:!0,zIndex:1100,init:function(b,c,d){
this.parent(b,c,d);
ig.ua.mobile?this.addAnim("idle",0.2,[2,2,1,1,1,1],!1):this.addAnim("idle",0.2,[2,2,0,0,0,0],!1)
},update:function(){
this.parent()
},draw:function(){
this.parent()
}
})
});

ig.baked=!0;

ig.module("game.entities.endgamecard").requires("impact.entity","game.entities.endgametext").defines(function(){
EntityEndgamecard=ig.Entity.extend({
size:{
x:306,y:141
},gravityFactor:0,collides:ig.Entity.COLLIDES.NEVER,animSheet:new ig.AnimationSheet("media/graphics/game/nextlevel.png",306,141),ignorePause:!0,zIndex:1E3,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
try{
ig.multitouchInput=new ig.MultitouchInput
}catch(f){

}ig.global.nextLevelTouch=!1;
this.multitouch=new Multitouch;
this.miniPauseTimer=
new ig.Timer(0);
this.oncePauseTimer=new ig.Timer
},update:function(){
0<this.oncePauseTimer.delta()&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.level),ig.game.togglePause(),ig.game.getEntitiesByType(EntityPause)[0].paused=!0,ig.game.spawnEntity("EntityEndgametext",144,252,{

}),this.oncePauseTimer.set(5E3),this.miniPauseTimer.set(1));
if(0<this.miniPauseTimer.delta()&&(null!=this.multitouch.getTouchesPos()&&(ig.global.nextLevelTouch=!0),ig.input.pressed("fire")||ig.global.nextLevelTouch))ig.global.nextLevelTouch=
!1,ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),ig.game.togglePause(),ig.game.getEntitiesByType(EntityPause)[0].paused=!1,this.spawnMap();
this.parent()
},spawnMap:function(){
ig.global.killboss=!1;
ig.global.random++;
if(1==ig.global.random)var b=4;
else if(2==ig.global.random)b=5;
else{
do b=Math.floor(3*Math.random()+1)+2;
while(ig.game.director.currentLevel==b)
}if(ig.game.director.currentLevel!=b)switch(b){
case 3:ig.game.director.jumpTo(LevelIngame);
break;
case 4:ig.game.director.jumpTo(LevelIngamedesert);

break;
case 5:ig.game.director.jumpTo(LevelIngamemountain)
}
},clicked:function(){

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
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,f){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("width",this.size.x*multiplier);
$("#"+g.id).css("height",this.size.y*multiplier);
$("#"+g.id).css("position","absolute");
var p=w/2-destW/2,z=h/
2-destH/2;
w==mobileWidth?($("#"+g.id).css("left",this.pos.x),$("#"+g.id).css("top",this.pos.y)):($("#"+g.id).css("left",p+this.pos.x*multiplier),$("#"+g.id).css("top",z+this.pos.y*multiplier));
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
ig.module("game.io.multitouch").defines(function(){
Multitouch=ig.Class.extend({
init:function(){
try{
ig.multitouchInput.start()
}catch(b){

}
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

ig.module("game.entities.joystick").requires("impact.entity","game.io.multitouch").defines(function(){
EntityJoystick=ig.Entity.extend({
size:{
x:146,y:133
},gravityFactor:0,multitouch:null,value:[],zIndex:1050,animSheet:new ig.AnimationSheet("media/graphics/game/joystickpad.png",146,133),clicktest:!1,state:!1,init:function(b,c,d){
this.addAnim("idle",0.09,[0],!0);
this.addAnim("left",0.09,[1],!0);
this.addAnim("right",0.09,[2],!0);
this.parent(b,c,d);
try{
ig.multitouchInput=new ig.MultitouchInput
}catch(f){

}px=
this.pos.x;
py=this.pos.y;
ex=this.pos.x+this.size.x;
ey=this.pos.y+this.size.y;
this.multitouch=new Multitouch
},update:function(){
this.value=null!=this.getTouchesPos()?this.getTouchesPos():null;
if(null!=this.value)for(var b=0;
b<this.value.length;
b++)this.value[b].x>px-50&&this.value[b].x<ex+50?this.value[b].x>px-50&&this.value[b].x<ex-73&&this.value[b].y>py-50&&this.value[b].y<ey?(ig.global.leftkey=!0,ig.global.rightkey=!1,this.currentAnim=this.anims.left):this.value[b].x>px+73&&this.value[b].x<ex+50&&
this.value[b].y>py-50&&this.value[b].y<ey?(ig.global.leftkey=!1,ig.global.rightkey=!0,this.currentAnim=this.anims.right):(ig.global.leftkey=!1,ig.global.rightkey=!1,this.currentAnim=this.anims.idle):2>this.value.length&&(ig.global.leftkey=!1,ig.global.rightkey=!1,this.currentAnim=this.anims.idle);
else ig.global.leftkey=!1,ig.global.rightkey=!1,this.currentAnim=this.anims.idle;
this.parent()
},getTouchesPos:function(){
return this.multitouch.getTouchesPos()
},draw:function(){
this.parent();
ig.system.context.font=
"10pt bit-wonder";
ig.system.context.fillStyle="#000000";
ig.system.context.textAlign="left "
}
})
});
ig.baked=!0;

ig.module("game.entities.joystick-right").requires("impact.entity","game.io.multitouch").defines(function(){
EntityJoystickRight=ig.Entity.extend({
size:{
x:164,y:166
},gravityFactor:0,zIndex:1050,animSheet:new ig.AnimationSheet("media/graphics/game/joystickpad-right.png",164,166),state:!1,init:function(b,c,d){
this.addAnim("idle",0.09,[0],!0);
this.parent(b,c,d);
ppx=this.pos.x;
ppy=this.pos.y;
ex2=this.pos.x+this.size.x;
ey2=this.pos.y+this.size.y;
this.multitouch=new Multitouch
},update:function(){
this.value2=
null!=this.getTouchesPos()?this.getTouchesPos():null;
if(null!=this.value2)for(var b=0;
b<this.value2.length;
b++)this.value2[b].x>ppx&&this.value2[b].x<ex2&&this.value2[b].y>ppy&&this.value2[b].y<ey2?this.value2[b].x>ex2-75&&this.value2[b].x<ex2&&this.value2[b].y>ppy&&this.value2[b].y<ppy+75?ig.global.shootkey=!0:this.value2[b].x>ppx&&this.value2[b].x<ppx+75&&this.value2[b].y>ey2-75&&this.value2[b].y<ey2?ig.global.jumpkey=!0:(ig.global.shootkey=!1,ig.global.jumpkey=!1):2>this.value2.length&&(ig.global.shootkey=
!1,ig.global.jumpkey=!1);
else ig.global.jumpkey=!1,ig.global.shootkey=!1,this.currentAnim=this.anims.idle;
this.parent()
},getTouchesPos:function(){
return this.multitouch.getTouchesPos()
},draw:function(){
this.parent();
ig.system.context.font="10pt bit-wonder";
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

ig.module("game.entities.sound").requires("impact.entity").defines(function(){
EntitySound=ig.Entity.extend({
size:{
x:30,y:30
},type:ig.Entity.TYPE.B,gravityFactor:0,collides:ig.Entity.COLLIDES.NEVER,animSheet:new ig.AnimationSheet("media/graphics/game/unmute.png",62,60),ignorePause:!0,name:"sound",zIndex:100,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("unmute",1,[3]);
this.addAnim("mute",1,[4]);
this.addAnim("unmuteblack",1,[3]);
this.addAnim("muteblack",1,[4])
},update:function(){
var b=ig.input.mouse.x,
c=ig.input.mouse.y;
b>=this.pos.x&&b<=this.pos.x+this.size.x&&c>=this.pos.y&&c<=this.pos.y+this.size.y?$("body").css("cursor","pointer"):528<=b&&558>=b&&36<=c&&66>=c||$("body").css("cursor","default");
this.currentAnim=3!=ig.game.director.currentLevel&&4!=ig.game.director.currentLevel&&5!=ig.game.director.currentLevel?!1==ig.soundHandler.muted?this.anims.unmute:this.anims.mute:!1==ig.soundHandler.muted?this.anims.unmuteblack:this.anims.muteblack;
this.parent()
},clicked:function(){
!1==ig.soundHandler.muted?
(ig.soundHandler.mute(),ig.global.muteSound=!0,ig.game.storage.set("SOUND","MUTED")):(ig.soundHandler.unmute(),ig.ua.mobile||ig.soundHandler.playBackgroundMusic(),ig.global.muteSound=!1,ig.game.storage.set("SOUND","UNMUTED"))
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.levels.menu").requires("impact.image","game.entities.button-play","game.entities.sound","game.entities.button-more-games","game.entities.pointer-selector","game.entities.pointer").defines(function(){
LevelMenu={
entities:[{
type:"EntityButtonPlay",x:204,y:236
},{
type:"EntitySound",x:570,y:36
},{
type:"EntityButtonMoreGames",x:212,y:328
},{
type:"EntityPointerSelector",x:-8,y:8
},{
type:"EntityPointer",x:-8,y:-16
}],layer:[{
name:"background",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/menu/title.png",
repeat:!1,preRender:!1,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,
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

LevelMenuResources=[new ig.Image("media/graphics/game/menu/title.png")]
});
ig.baked=!0;

ig.module("game.entities.tutorial").requires("impact.entity").defines(function(){
EntityTutorial=ig.Entity.extend({
size:{
x:407,y:335
},type:ig.Entity.TYPE.B,gravityFactor:0,animSheet:new ig.AnimationSheet("media/graphics/game/tutorialBoard.png",407,335),init:function(b,c,d){
this.addAnim("idle",1,[0]);
this.parent(b,c,d)
},clicked:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button);
ig.game.director.jumpTo(LevelIngame)
},draw:function(){
this.parent();
ig.system.context.font="23pt bit-wonder";

ig.system.context.fillStyle="#000000";
ig.system.context.textAlign="left";
ig.system.context.fillText("Controls",this.pos.x+35,this.pos.y+90);
ig.system.context.font="13pt bit-wonder";
ig.system.context.fillText("Jump  : X ",this.pos.x+65,this.pos.y+180);
ig.system.context.fillText("Shoot : C ",this.pos.x+65,this.pos.y+210);
ig.system.context.fillText("Move  : Arrow Keys",this.pos.x+65,this.pos.y+240)
}
})
});
ig.baked=!0;

ig.module("game.levels.tutorial").requires("impact.image","game.entities.tutorial","game.entities.pointer-selector").defines(function(){
LevelTutorial={
entities:[{
type:"EntityTutorial",x:124,y:60
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"background",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tutorial.png",repeat:!1,preRender:!1,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,
29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,
170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,
294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320],[321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400],[401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,
418,419,420,421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440],[441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520],[521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540,541,
542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560],[561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640],[641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660,661,662,663,664,665,
666,667,668,669,670,671,672,673,674,675,676,677,678,679,680],[681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760],[761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780,781,782,783,784,785,786,787,788,789,
790,791,792,793,794,795,796,797,798,799,800],[801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880],[881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900,901,902,903,904,905,906,907,908,909,910,911,912,913,
914,915,916,917,918,919,920],[921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1E3],[1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020,1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,
1031,1032,1033,1034,1035,1036,1037,1038,1039,1040],[1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120],[1121,1122,1123,1124,1125,1126,1127,1128,1129,
1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140,1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160],[1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelTutorialResources=[new ig.Image("media/graphics/game/tutorial.png")]
});
ig.baked=!0;

ig.module("game.entities.ingame-spawn-hole").requires("impact.entity","game.entities.player-enemy","game.entities.player-enemy-second","game.entities.power-up","game.entities.ingame-spawn","plugins.director").defines(function(){
new ig.Timer(0.5);
EntityIngameSpawnHole=ig.Entity.extend({
size:{
x:150,y:20
},gravityFactor:0,checkAgainst:ig.Entity.TYPE.BOTH,collides:ig.Entity.COLLIDES.NEVER,spawnRate:0,init:function(b,c,d){
this.parent(b,c,d);
ig.global.bossAgain=!1
},update:function(){
this.parent()
},check:function(b){
"boss"==
b.name&&!0==ig.global.bossAgain;
"bullet4"!=b.name&&("player"==b.name?(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.die),b.receiveDamage(1,b)):"bullet5"!=b.name&&"bullet2"!=b.name&&(this.spawnRate++,ig.game.getEntitiesByType(EntityIngameSpawn)[0].spawnRate=this.spawnRate,b.kill(!0),this.parent()))
}
})
});
ig.baked=!0;

ig.module("game.entities.player").requires("impact.entity").defines(function(){
EntityPlayer=ig.Entity.extend({
size:{
x:20,y:30
},offset:{
x:15,y:6
},maxVel:{
x:1500,y:320
},friction:{
x:150,y:100
},gravityFactor:50,zIndex:100,type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,collides:ig.Entity.COLLIDES.NEVER,mines:0,animSheet:new ig.AnimationSheet("media/graphics/game/ingame/character2.png",45,36),name:"player",jump:500,health:4,flip:!0,falling:!1,doublejump:!0,powerup:!0,rage:!1,cannon:!1,knife:!1,mines:!1,
score:0,killed:!1,pressednext:!1,pressedjump:0,cjump:!1,cshoot:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.2,[5]);
this.addAnim("run",0.09,[6,7,8,9]);
this.addAnim("jump",0.2,[9,5]);
this.addAnim("fall",0.09,[9]);
this.addAnim("blinking",0.05,[5,18]);
this.addAnim("knifeidle",0.09,[35]);
this.addAnim("knifejump",0.09,[36,37]);
this.addAnim("knifefall",0.09,[36]);
this.addAnim("kniferun",0.09,[36,37,38,39]);
this.addAnim("knifeblinking",0.05,[35,18]);
this.addAnim("missleidle",0.09,[25]);

this.addAnim("misslejump",0.09,[26,27]);
this.addAnim("misslefall",0.09,[26,27]);
this.addAnim("misslerun",0.09,[26,27,28,29]);
this.addAnim("missleblinking",0.05,[25,18]);
this.addAnim("machineidle",0.09,[30]);
this.addAnim("machineshoot",0.2,[31]);
this.addAnim("machinejump",0.09,[31,32]);
this.addAnim("machinefall",0.09,[31,32]);
this.addAnim("machinerun",0.09,[31,32,33,34]);
this.addAnim("machineblinking",0.05,[30,18]);
this.addAnim("minesidle",0.2,[40]);
this.addAnim("minesrun",0.09,[41,42,43,44]);
this.addAnim("minesjump",
0.2,[41,42]);
this.addAnim("minesfall",0.09,[41]);
this.addAnim("minesblinking",0.05,[40,18]);
this.addAnim("die",0.2,[18]);
ig.ua.mobile&&(ig.game.spawnEntity("EntityJoystick",0,344),ig.game.spawnEntity("EntityJoystickRight",472,308));
this.miniPauseTimer=new ig.Timer(0.1);
this.minesPauseTimer=new ig.Timer;
this.killTimer=new ig.Timer;
this.rageTimer=new ig.Timer;
this.cannonTimer=new ig.Timer;
this.knifeTimer=new ig.Timer;
this.minesTimer=new ig.Timer;
this.blinkingTimer=new ig.Timer(1)
},update:function(){
ig.global.jumpkey&&
!this.cjump?(this.pressedjump++,this.cjump=!0):ig.global.jumpkey||(this.cjump=!1);
0<this.killTimer.delta()&&!0==this.killed&&1==this.health?this.kill():0<this.killTimer.delta()&&!0==this.killed&&(this.respawnPlayer(),this.killed=!1);
if(!this.killed)if(this.rage)if(this.mines=this.knife=this.cannon=!1,0<this.rageTimer.delta())this.mines=this.knife=this.cannon=this.rage=!1;
else{
if((ig.input.state("fire")||ig.global.shootkey)&&0<this.miniPauseTimer.delta())this.rageShoot(),this.vel.x-=100,this.miniPauseTimer.set(0.1)
}else if(this.cannon)if(this.mines=
this.knife=this.rage=!1,0<this.cannonTimer.delta())this.mines=this.knife=this.rage=this.cannon=!1;
else{
if((ig.input.state("fire")||ig.global.shootkey)&&0<this.miniPauseTimer.delta())this.cannonShoot(),this.vel.x-=10,this.miniPauseTimer.set(0.7)
}else this.knife?(this.mines=this.cannon=this.rage=!1,0<this.knifeTimer.delta()?this.mines=this.knife=this.rage=this.cannon=!1:ig.input.pressed("fire")||ig.global.shootkey&&!this.cshoot?(this.knifeShoot(),this.cshoot=!0):ig.global.shootkey||(this.cshoot=!1)):
this.mines?(this.knife=this.cannon=this.rage=!1,0<this.minesTimer.delta()?this.knife=this.cannon=this.rage=this.mines=!1:ig.input.pressed("fire")||ig.global.shootkey&&!this.cshoot?(this.minesShoot(),this.cshoot=!0):ig.global.shootkey||(this.cshoot=!1)):this.shoot();
this.playerMovement();
this.playerAnimation();
this.spawnMap();
this.parent()
},check:function(b){
"sound"!=b.name&&this.receiveDamage(1,this)
},receiveDamage:function(b,c){
if(0<this.blinkingTimer.delta())if(1!=this.health){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.die);

this.collides=ig.Entity.COLLIDES.NEVER;
this.gravityFactor=5E3;
this.friction.x=5E6;
for(var d=0;
10>=d;
d++)ig.game.spawnEntity("EntityParticle",this.pos.x,this.pos.y);
this.killed=!0;
this.cannonTimer.set(0);
this.rageTimer.set(0);
this.knifeTimer.set(0);
this.minesTimer.set(0);
this.killTimer.set(1);
this.blinkingTimer.set(5);
this.parent(b,c)
}else{
this.collides=ig.Entity.COLLIDES.NEVER;
for(d=0;
10>=d;
d++)ig.game.spawnEntity("EntityParticle",this.pos.x,this.pos.y);
this.killed=!0;
this.cannonTimer.set(0);
this.rageTimer.set(0);

this.knifeTimer.set(0);
this.minesTimer.set(0);
this.killTimer.set(1)
}
},respawnPlayer:function(){
this.gravityFactor=50;
this.friction.x=50;
this.pos.x=300;
this.pos.y=250;
this.blinkingTimer.set(1);
this.collides=ig.Entity.COLLIDES.ACTIVE
},kill:function(){
ig.game.director.jumpTo(LevelEndgame);
this.parent()
},spawnMap:function(){
!0==ig.global.killboss&&(ig.game.spawnEntity("EntityEndgamecard",167,169,{

}),ig.global.killboss=!1)
},shoot:function(){
ig.input.pressed("fire")||ig.global.shootkey&&!this.cshoot?(this.cshoot=
!0,ig.soundHandler.playSound(ig.soundHandler.SOUNDID.fire),!1==this.flip?ig.game.spawnEntity("EntityBullet",this.pos.x+15,this.pos.y+12,{
vel:{
x:500,y:0
},flip:{
x:!0
}
}):!0==this.flip&&ig.game.spawnEntity("EntityBullet",this.pos.x-20,this.pos.y+15,{
vel:{
x:-500,y:0
},flip:{
x:!1
}
})):ig.global.shootkey||(this.cshoot=!1)
},rageShoot:function(){
var b=Math.floor(25*Math.random()+0),c=Math.floor(50*Math.random()+25);
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.fire);
!1==this.flip?(ig.game.spawnEntity("EntityParticle2",
this.pos.x+5,this.pos.y+15,{
vel:{
x:-50,y:-c
}
}),ig.game.spawnEntity("EntityBullet",this.pos.x+20,this.pos.y+12,{
vel:{
x:500,y:10-b
},flip:{
x:!0
}
})):!0==this.flip&&(ig.game.spawnEntity("EntityParticle2",this.pos.x+10,this.pos.y+20,{
vel:{
x:50,y:-c
}
}),ig.game.spawnEntity("EntityBullet",this.pos.x-25,this.pos.y+12,{
vel:{
x:-500,y:10-b
},flip:{
x:!1
}
}))
},cannonShoot:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.missle);
!1==this.flip?ig.game.spawnEntity("EntityBullet2",this.pos.x,this.pos.y+8,
{
vel:{
x:200,y:0
},accel:{
x:1E3,y:0
},offset:{
x:100,y:0
},flip:{
x:!0
}
}):!0==this.flip&&ig.game.spawnEntity("EntityBullet2",this.pos.x-20,this.pos.y+8,{
vel:{
x:-200,y:0
},accel:{
x:-1E3,y:0
},flip:{
x:!1
}
})
},minesShoot:function(){
var b=ig.input.state("left")?20:ig.input.state("right")?20:0;
this.flip?3>this.mines&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.hit),ig.game.spawnEntity("EntityBullet5",this.pos.x-b,this.pos.y+15,{
vel:{
x:-350,y:-200
},accel:{
x:0,y:0
},flip:{
x:!0
}
}),this.mines++):3>this.mines&&
(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.hit),ig.game.spawnEntity("EntityBullet5",this.pos.x+b,this.pos.y+15,{
vel:{
x:350,y:-200
},accel:{
x:0,y:0
},flip:{
x:!0
}
}),this.mines++)
},knifeShoot:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.knife);
ig.input.state("left")||ig.input.state("right")?!1==this.flip?ig.game.spawnEntity("EntityBullet3",this.pos.x+40,this.pos.y-12,{
vel:{
x:0,y:0
},accel:{
x:0,y:0
},flip:{
x:!0
}
}):!0==this.flip&&ig.game.spawnEntity("EntityBullet3",this.pos.x-70,this.pos.y-
12,{
vel:{
x:0,y:0
},flip:{
x:!1
}
}):!1==this.flip?ig.game.spawnEntity("EntityBullet3",this.pos.x+10,this.pos.y-12,{
vel:{
x:0,y:0
},accel:{
x:0,y:0
},flip:{
x:!0
}
}):!0==this.flip&&ig.game.spawnEntity("EntityBullet3",this.pos.x-40,this.pos.y-12,{
vel:{
x:0,y:0
},flip:{
x:!1
}
})
},playerMovement:function(){
if(!this.killed&&(ig.input.state("left")||ig.global.leftkey?(this.vel.x=-250,this.flip=!0):ig.input.state("right")||ig.global.rightkey?(this.currentAnim.flip.x=!1,this.vel.x=250,this.flip=!1):(this.accel.x=0,this.vel.x=
0),this.standing&&(this.pressedjump=0,this.doublejump=!0),ig.input.state("jump")||ig.global.jumpkey))if(this.standing)0==this.vel.y&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.jump),this.vel.y=-this.jump,this.falling=!1);
else if(!this.standing&&(ig.input.pressed("jump")||1==this.pressedjump)&&this.doublejump)ig.soundHandler.playSound(ig.soundHandler.SOUNDID.jump),this.vel.y=-500,this.doublejump=this.falling=!1
},playerAnimation:function(){
this.killed?this.currentAnim=this.anims.die:(this.knife?
0>this.blinkingTimer.delta()?(this.currentAnim=this.anims.blinking,this.currentAnim.flip.x=this.flip):0>this.vel.y&&!this.standing?this.currentAnim=this.anims.knifejump:0<this.vel.y&&!this.standing?this.currentAnim=this.anims.knifefall:0!=this.vel.x&&(ig.input.state("left")||ig.input.state("right")||ig.global.leftkey||ig.global.rightkey)?this.currentAnim=this.anims.kniferun:(this.friction.y=100,this.currentAnim=this.anims.knifeidle):this.cannon?0>this.blinkingTimer.delta()?(this.currentAnim=this.anims.missleblinking,
this.currentAnim.flip.x=this.flip):0>this.vel.y&&!this.standing?this.currentAnim=this.anims.misslejump:0<this.vel.y&&!this.standing?this.currentAnim=this.anims.misslefall:0!=this.vel.x&&(ig.input.state("left")||ig.input.state("right")||ig.global.leftkey||ig.global.rightkey)?this.currentAnim=this.anims.misslerun:(this.friction.y=100,this.currentAnim=this.anims.missleidle):this.mines?0>this.blinkingTimer.delta()?(this.currentAnim=this.anims.minesblinking,this.currentAnim.flip.x=this.flip):0>this.vel.y&&
!this.standing?this.currentAnim=this.anims.minesjump:0<this.vel.y&&!this.standing?this.currentAnim=this.anims.minesfall:0!=this.vel.x&&(ig.input.state("left")||ig.input.state("right")||ig.global.leftkey||ig.global.rightkey)?this.currentAnim=this.anims.minesrun:(this.friction.y=100,this.currentAnim=this.anims.minesidle):this.rage?0>this.blinkingTimer.delta()?(this.currentAnim=this.anims.machineblinking,this.currentAnim.flip.x=this.flip):0>this.vel.y&&!this.standing?this.currentAnim=this.anims.machinejump:
0<this.vel.y&&!this.standing?this.currentAnim=this.anims.machinefall:0!=this.vel.x&&(ig.input.state("left")||ig.input.state("right")||ig.global.leftkey||ig.global.rightkey)?this.currentAnim=this.anims.machinerun:(this.friction.y=100,this.currentAnim=this.anims.machineidle):0>this.blinkingTimer.delta()?(this.currentAnim=this.anims.blinking,this.currentAnim.flip.x=this.flip):0>this.vel.y&&!this.standing?this.currentAnim=this.anims.jump:0<this.vel.y&&!this.standing?this.currentAnim=this.anims.fall:0!=
this.vel.x&&(ig.input.state("left")||ig.input.state("right")||ig.global.leftkey||ig.global.rightkey)?this.currentAnim=this.anims.run:(this.friction.y=100,this.currentAnim=this.anims.idle),this.currentAnim.flip.x=this.flip)
},draw:function(){
this.parent();
ig.system.context.font="10pt bit-wonder";
ig.system.context.fillStyle="#000000";
ig.system.context.textAlign="left ";
ig.system.context.fillStyle="rgb(0,0,225)";
ig.system.context.beginPath();
ig.system.context.rect(this.pos.x-5,this.pos.y-10,30*(Math.max(0,
-this.rageTimer.delta())/10),5);
ig.system.context.closePath();
ig.system.context.fill();
ig.system.context.fillStyle="rgb(255, 128, 0)";
ig.system.context.beginPath();
ig.system.context.rect(this.pos.x-5,this.pos.y-10,30*(Math.max(0,-this.cannonTimer.delta())/10),5);
ig.system.context.closePath();
ig.system.context.fill();
ig.system.context.fillStyle="rgb(100,0,105)";
ig.system.context.beginPath();
ig.system.context.rect(this.pos.x-5,this.pos.y-10,30*(Math.max(0,-this.knifeTimer.delta())/10),5);
ig.system.context.closePath();

ig.system.context.fill();
ig.system.context.fillStyle="rgb(51, 204, 51)";
ig.system.context.beginPath();
ig.system.context.rect(this.pos.x-5,this.pos.y-10,30*(Math.max(0,-this.minesTimer.delta())/10),5);
ig.system.context.closePath();
ig.system.context.fill();
!1==this.minesHold&&this.mines&&(!0==this.flip?(ig.system.context.fillStyle="rgb(0,0,225)",ig.system.context.beginPath(),ig.system.context.rect(this.pos.x-20,this.pos.y+5,10,10)):(ig.system.context.fillStyle="rgb(0,0,225)",ig.system.context.beginPath(),
ig.system.context.rect(this.pos.x+33,this.pos.y+5,10,10)),ig.system.context.closePath(),ig.system.context.fill())
}
})
});
ig.baked=!0;

ig.module("game.entities.ingame-score").requires("impact.entity","game.entities.player","plugins.director","plugins.impact-storage","game.io.multitouch").defines(function(){
var b=new ig.Image("media/graphics/game/ingame/heart.png");
EntityIngameScore=ig.Entity.extend({
size:{
x:20,y:24
},gravityFactor:0,zIndex:100,init:function(b,d,f){
this.parent(b,d,f)
},update:function(){
this.parent()
},draw:function(){
this.parent();
ig.system.context.font="10pt bit-wonder";
ig.system.context.fillStyle="#000000";
ig.system.context.textAlign=
"left ";
ig.system.context.fillText("Score",42,34);
ig.system.context.fillText(":  "+ig.global.score,112,34);
try{
var c=ig.game.getEntitiesByType(EntityPlayer)[0].health
}catch(d){

}ig.system.context.font="13pt bit-wonder";
ig.system.context.fillText("\u00d7 ",72,62);
ig.system.context.font="12pt bit-wonder";
ig.system.context.fillText(c-1,98,62);
b.draw(45,47)
}
})
});
ig.baked=!0;

ig.module("game.entities.pausecard").requires("impact.entity").defines(function(){
EntityPausecard=ig.Entity.extend({
size:{
x:306,y:141
},gravityFactor:0,collides:ig.Entity.COLLIDES.NEVER,animSheet:new ig.AnimationSheet("media/graphics/game/pause.png",306,141),ignorePause:!0,zIndex:1E3,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
if(ig.ua.mobile){
d=parseInt(ig.system.canvas.offsetWidth)||ig.system.realWidth;
d=ig.system.scale*(d/ig.system.realWidth);
var f=parseInt(ig.system.canvas.offsetHeight)||
ig.system.realHeight,f=ig.system.scale*(f/ig.system.realHeight)
}else f=d=1;
this.area={
x1:b*d,y1:c*f,x2:(b+this.size.x)*d,y2:(c+this.size.y)*f
};
this.area2={
x1:326*d,y1:237*f,x2:436*d,y2:275*f
};
this.area3={
x1:203*d,y1:239*f,x2:311*d,y2:275*f
}
},update:function(){
var b=ig.input.mouse.x,c=ig.input.mouse.y;
b>this.area2.x1&&b<this.area2.x2&&c>this.area2.y1&&c<this.area2.y2?($("body").css("cursor","pointer"),ig.input.pressed("click")&&(ig.game.getEntitiesByType(EntityPause)[0].paused=!1,ig.game.togglePause(),
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),this.kill())):b>this.area3.x1&&b<this.area3.x2&&c>this.area3.y1&&c<this.area3.y2?($("body").css("cursor","pointer"),ig.input.pressed("click")&&($("body").css("cursor","default"),ig.game.getEntitiesByType(EntityPause)[0].paused=!1,ig.game.togglePause(),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),this.kill(),ig.game.director.jumpTo(LevelMenu))):$("body").css("cursor","default");
this.parent()
},clicked:function(){

},draw:function(){
this.parent()
}
})
});

ig.baked=!0;

ig.module("game.entities.pause").requires("impact.entity","game.entities.pausecard").defines(function(){
EntityPause=ig.Entity.extend({
size:{
x:30,y:30
},type:ig.Entity.TYPE.B,gravityFactor:0,collides:ig.Entity.COLLIDES.NEVER,animSheet:new ig.AnimationSheet("media/graphics/game/unmute.png",62,60),paused:!1,ignorePause:!0,name:"sound",zIndex:100,area:{
x1:0,y1:0,x2:0,y2:0
},init:function(b,c,d){
this.parent(b,c,d);
if(ig.ua.mobile){
d=parseInt(ig.system.canvas.offsetWidth)||ig.system.realWidth;
d=ig.system.scale*
(d/ig.system.realWidth);
var f=parseInt(ig.system.canvas.offsetHeight)||ig.system.realHeight,f=ig.system.scale*(f/ig.system.realHeight)
}else f=d=1;
this.area={
x1:b*d,y1:c*f,x2:(b+this.size.x)*d,y2:(c+this.size.y)*f
};
this.addAnim("muteblack",1,[2])
},update:function(){
var b=ig.input.mouse.x,c=ig.input.mouse.y;
b>this.area.x1&&b<this.area.x2&&c>this.area.y1&&c<this.area.y2&&!this.paused?$("body").css("cursor","pointer"):570<=b&&600>=b&&36<=c&&66>=c&&!this.pause||$("body").css("cursor","default");
ig.input.pressed("click")&&
!this.paused&&b>this.area.x1&&(b<this.area.x2&&c>this.area.y1&&c<this.area.y2&&!this.paused)&&(this.paused=!0,ig.game.spawnEntity("EntityPausecard",167,169,{

}),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),ig.game.togglePause());
this.parent()
},clicked:function(){

},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.levels.ingame").requires("impact.image","game.entities.ingame-spawn-hole","game.entities.earthquake","game.entities.ingame-spawn","game.entities.player","game.entities.sound","game.entities.ingame-score","game.entities.pause","game.entities.pointer-selector").defines(function(){
LevelIngame={
entities:[{
type:"EntityIngameSpawnHole",x:244,y:476
},{
type:"EntityEarthquake",x:4,y:0
},{
type:"EntityIngameSpawn",x:312,y:-4
},{
type:"EntityPlayer",x:303,y:194
},{
type:"EntitySound",x:570,y:36
},{
type:"EntityIngameScore",
x:8,y:28
},{
type:"EntityPause",x:528,y:36
},{
type:"EntityPointerSelector",x:4,y:0
}],layer:[{
name:"background",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/ingame/sky-layer.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,
77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,
206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320],[321,322,323,324,325,326,327,328,329,
330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400],[401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420,421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440],[441,442,443,444,445,446,447,448,449,450,451,452,453,
454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520],[521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540,541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560],[561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,
578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640],[641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660,661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680],[681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,
702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760],[761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780,781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800],[801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,
826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880],[881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900,901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920],[921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,
950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1E3],[1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020,1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040],[1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,
1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120],[1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140,1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,
1160],[1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
},{
name:"tree",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/ingame/palm-layer.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[24,25,26,27,28,29,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,0,0,0,0],[53,54,55,56,57,58,0,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,30,31,32,33],[82,83,84,85,86,87,0,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,59,60,61,62],[111,112,113,114,115,116,0,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,
108,109,110,111,112,113,114,115,116,88,89,90,91],[140,141,142,143,144,145,0,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,117,118,119,120],[169,170,171,172,173,174,0,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,146,147,148,149],[198,199,200,201,202,203,0,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,
202,203,175,176,177,178],[227,228,229,230,231,232,0,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,204,205,206,207],[256,257,258,259,260,261,0,233,234,235,236,237,238,239,240,241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,233,234,235,236],[285,286,287,288,289,290,0,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,262,263,264,265],
[314,315,316,317,318,319,0,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,291,292,293,294],[343,344,345,346,347,348,0,320,321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,320,321,322,323],[372,373,374,375,376,377,0,349,350,351,352,353,354,355,356,357,358,359,360,361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,349,350,351,352],[401,402,403,404,405,
406,0,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,378,379,380,381],[430,431,432,433,434,435,0,407,408,409,410,411,412,413,414,415,416,417,418,419,420,421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,407,408,409,410],[459,460,461,462,463,464,0,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,436,437,438,439],[488,489,490,491,492,493,0,465,466,467,468,
469,470,471,472,473,474,475,476,477,478,479,480,481,482,483,484,485,486,487,488,489,490,491,492,493,465,466,467,468],[517,518,519,520,521,522,0,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520,521,522,494,495,496,497],[546,547,548,549,550,551,0,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540,541,542,543,544,545,546,547,548,549,550,551,523,524,525,526],[575,576,577,578,579,580,0,552,553,554,555,556,557,558,559,560,561,
562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,552,553,554,555],[604,605,606,607,608,609,0,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600,601,602,603,604,605,606,607,608,609,581,582,583,584],[633,634,635,636,637,638,0,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,610,611,612,613],[662,663,664,665,666,667,0,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,
655,656,657,658,659,660,661,662,663,664,665,666,667,639,640,641,642],[691,692,693,694,695,696,0,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,668,669,670,671],[720,721,722,723,724,725,0,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720,721,722,723,724,725,697,698,699,700],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"bush",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/ingame/bush-layer.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[148,149,150,151,152,153,154,155,614,615,616,617,618,619,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,147,148,149,150,151,152,153,154],[220,221,222,223,224,225,226,227,686,687,688,689,690,691,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,219,220,221,222,223,224,225,226],[292,293,294,295,296,297,298,299,758,759,760,761,
762,763,0,0,0,0,0,0,0,0,0,0,339,340,341,342,343,0,0,0,291,292,293,294,295,296,297,298],[364,365,366,367,368,369,370,371,830,831,832,833,834,835,0,0,0,0,0,0,0,0,0,0,411,412,413,414,415,0,0,0,363,364,365,366,367,368,369,370],[436,437,438,439,440,441,442,443,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,435,436,437,438,439,440,441,442],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},
{
name:"tiles",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/ingame/jungle-layer.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[321,421,422,421,422,421,422,421,422,421,422,421,422,421,422,421,422,0,0,0,0,0,0,421,422,421,422,421,422,421,422,421,422,421,422,421,422,421,422,321],[372,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,372],[423,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,423],[321,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,321],[372,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,372],[423,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,423],[321,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,321],[372,0,0,0,0,0,0,0,0,0,0,0,0,900,901,900,901,900,901,900,901,900,901,900,901,900,901,0,0,0,0,0,0,0,0,0,0,0,0,372],[423,0,0,0,0,0,0,0,0,0,0,0,0,951,
952,951,952,951,952,951,952,951,952,951,952,951,952,0,0,0,0,0,0,0,0,0,0,0,0,423],[321,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,321],[372,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,372],[423,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,423],[321,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,321],[372,900,901,900,901,900,901,900,901,900,901,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,900,901,900,901,900,901,900,901,900,901,372],[423,951,952,951,952,951,952,951,952,951,952,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,951,952,951,952,951,952,951,952,951,952,423],[321,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,321],[372,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,372],[423,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,423],[321,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,321],[372,0,0,0,0,0,0,0,0,0,0,900,901,900,901,900,901,900,901,900,901,900,901,900,901,900,901,900,901,0,0,0,0,0,0,0,0,0,0,372],[423,0,0,0,0,0,0,0,0,0,0,951,952,951,952,951,952,951,952,951,952,951,952,951,952,951,952,951,952,0,0,0,0,0,0,0,0,0,0,423],[321,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,321],[372,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,372],[423,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,423],[321,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,321],[372,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,372],[1,2,3,4,5,6,7,8,8,1,2,3,4,5,6,7,0,0,0,0,0,0,0,0,1,2,3,1,2,3,4,5,6,7,2,3,4,5,6,7],[52,53,54,55,56,52,53,54,55,56,59,52,53,54,55,56,129,129,129,129,129,129,129,129,52,52,52,52,52,52,52,52,52,52,53,54,55,56,57,58],[52,53,54,55,56,52,53,54,55,56,62,52,53,54,55,56,234,234,234,234,234,234,234,234,52,53,54,55,56,57,58,
59,60,61,62,63,52,53,54,55],[103,104,105,106,107,103,104,105,106,107,113,103,104,105,106,107,180,181,182,183,184,185,186,187,103,104,105,106,107,108,109,110,111,112,113,114,103,104,105,106]]
},{
name:"collision",width:40,height:30,linkWithCollision:!1,visible:0,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,data:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,
0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,
1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,1,1,
1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,
0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]
}]
};
LevelIngameResources=[new ig.Image("media/graphics/game/ingame/sky-layer.png"),new ig.Image("media/graphics/game/ingame/palm-layer.png"),new ig.Image("media/graphics/game/ingame/bush-layer.png"),new ig.Image("media/graphics/game/ingame/jungle-layer.png")]
});

ig.baked=!0;

ig.module("game.levels.ingamedesert").requires("impact.image","game.entities.ingame-spawn-hole","game.entities.ingame-spawn","game.entities.earthquake","game.entities.player","game.entities.sound","game.entities.ingame-score","game.entities.pause","game.entities.pointer-selector").defines(function(){
LevelIngamedesert={
entities:[{
type:"EntityIngameSpawnHole",x:268,y:488
},{
type:"EntityIngameSpawn",x:308,y:0
},{
type:"EntityEarthquake",x:0,y:36
},{
type:"EntityPlayer",x:298,y:280
},{
type:"EntitySound",x:570,
y:36
},{
type:"EntityIngameScore",x:-4,y:20
},{
type:"EntityPause",x:528,y:36
},{
type:"EntityPointerSelector",x:-4,y:0
}],layer:[{
name:"background",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/ingame/desertbg.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,
66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,
199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320],[321,322,
323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400],[401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420,421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440],[441,442,443,444,445,446,
447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520],[521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540,541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560],[561,562,563,564,565,566,567,568,569,570,
571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640],[641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660,661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680],[681,682,683,684,685,686,687,688,689,690,691,692,693,694,
695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760],[761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780,781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800],[801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,
819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880],[881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900,901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920],[921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,
943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1E3],[1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020,1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040],[1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,
1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120],[1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140,1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,
1154,1155,1156,1157,1158,1159,1160],[1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
},{
name:"tiles",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/ingame/desser-main-layer.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[423,423,423,423,423,423,423,423,423,423,423,423,423,423,423,423,0,
0,0,0,0,0,0,0,423,423,423,423,423,423,423,423,423,423,423,423,423,423,423,423],[1040,1041,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1036,1037],[989,990,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1036,1037],[989,990,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,985,986],[1040,1041,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1036,1037],[938,939,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,934,935],[989,990,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,985,986],[1040,1041,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1036,1037],[938,939,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,321,321,321,321,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,985,986],[989,990,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,423,423,423,423,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1036,1037],[1040,1041,0,0,0,0,0,0,0,0,0,0,0,0,0,0,321,321,0,0,0,0,321,321,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,934,935],[938,939,0,0,0,0,0,0,0,0,0,0,0,0,0,0,423,423,0,0,0,0,423,423,0,0,0,0,0,0,0,0,0,0,0,0,0,0,985,986],[989,990,0,0,0,0,0,0,321,321,321,321,321,321,321,321,0,0,0,0,0,0,0,0,321,321,321,321,321,321,321,321,0,0,0,0,0,0,1036,1037],[1040,1041,0,0,0,0,0,0,423,423,423,423,423,423,423,423,0,0,0,0,0,0,0,0,423,423,423,423,423,423,423,423,0,0,0,0,0,0,1036,1037],[938,939,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,985,986],[989,990,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1036,1037],[1040,1041,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,985,986],[938,939,321,321,321,321,321,321,321,321,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,321,321,321,321,321,321,321,321,934,935],[989,990,423,423,423,423,423,423,423,423,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,423,423,423,423,423,423,423,423,985,986],[1040,1041,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1036,1037],[938,939,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,985,986],[989,990,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1036,1037],[1040,1041,0,0,0,0,0,0,0,321,321,321,321,321,321,321,321,321,321,321,321,321,321,321,321,321,321,321,321,321,321,0,0,0,0,0,0,0,985,986],[938,939,0,0,0,0,0,0,0,423,423,423,423,423,423,423,423,423,423,423,423,423,423,423,423,423,423,423,423,423,423,0,0,0,0,0,0,0,934,935],[989,990,0,0,0,0,0,0,0,0,0,0,774,0,0,0,0,0,0,0,0,0,0,0,0,0,774,0,0,0,0,0,0,0,
0,0,0,0,985,986],[1040,1041,0,0,0,0,0,0,0,0,0,0,774,0,0,0,0,0,0,0,0,0,0,0,0,0,774,0,0,0,0,0,0,0,0,0,0,0,1036,1037],[989,990,0,0,0,0,0,0,0,0,0,0,774,0,0,0,0,0,0,0,0,0,0,0,0,0,774,0,0,0,0,0,0,0,0,0,0,0,985,986],[1040,1041,0,0,0,0,0,0,0,0,0,0,774,0,0,0,0,0,0,0,0,0,0,0,0,0,774,0,0,0,0,0,0,0,0,0,0,0,1036,1037],[989,990,1,2,3,4,5,1,2,3,1,2,3,4,5,6,3,0,0,0,0,0,0,5,6,1,2,3,4,5,6,4,5,6,3,4,5,6,985,986],[1040,1041,52,53,54,55,56,52,53,54,52,53,54,55,56,57,54,0,0,0,0,0,0,56,57,52,53,54,55,56,57,55,56,57,54,
55,56,57,1036,1037]]
},{
name:"collision",width:40,height:30,linkWithCollision:!1,visible:0,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,data:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,
1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,1,1,1,1,1,1,1,
1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,
0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]
}]
};
LevelIngamedesertResources=[new ig.Image("media/graphics/game/ingame/desertbg.png"),new ig.Image("media/graphics/game/ingame/desser-main-layer.png")]
});
ig.baked=!0;

ig.module("game.levels.ingamemountain").requires("impact.image","game.entities.ingame-spawn-hole","game.entities.ingame-spawn","game.entities.earthquake","game.entities.player","game.entities.sound","game.entities.ingame-score","game.entities.pause","game.entities.pointer-selector").defines(function(){
LevelIngamemountain={
entities:[{
type:"EntityIngameSpawnHole",x:244,y:488
},{
type:"EntityIngameSpawn",x:308,y:-12
},{
type:"EntityEarthquake",x:4,y:36
},{
type:"EntityPlayer",x:302,y:272
},{
type:"EntitySound",
x:570,y:36
},{
type:"EntityIngameScore",x:4,y:20
},{
type:"EntityPause",x:528,y:36
},{
type:"EntityPointerSelector",x:4,y:0
}],layer:[{
name:"background",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/ingame/mountainbg.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,
64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,
197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320],
[321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400],[401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420,421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440],[441,442,443,444,
445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520],[521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540,541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560],[561,562,563,564,565,566,567,568,
569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640],[641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660,661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680],[681,682,683,684,685,686,687,688,689,690,691,692,
693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760],[761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780,781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800],[801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,
817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880],[881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900,901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920],[921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,
941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1E3],[1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020,1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040],[1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,
1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120],[1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140,1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,
1152,1153,1154,1155,1156,1157,1158,1159,1160],[1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
},{
name:"tiles",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/ingame/mountain-layer.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[724,725,576,576,576,576,576,576,576,576,576,576,576,576,576,
576,576,0,0,0,0,0,0,576,576,576,576,576,576,576,576,576,576,576,576,576,576,576,622,623],[622,623,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,673,674],[673,674,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,724,725],[724,725,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,622,623],[622,623,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,673,674],[673,674,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,724,725],[724,725,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1050,1051,1050,1051,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,622,623],[622,623,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1101,1102,1101,1102,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,673,674],[673,725,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1050,1051,0,0,0,0,1050,1051,0,0,0,0,0,0,0,0,0,0,0,0,0,0,724,725],[724,725,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1101,1102,0,0,0,0,1101,1102,0,0,0,0,0,0,0,0,0,0,0,0,0,0,622,623],[622,725,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,673,674],[673,674,0,0,0,0,1050,1051,781,628,629,630,1050,1051,0,0,0,0,0,0,0,0,0,0,0,0,1050,1051,781,628,629,630,1050,1051,0,0,0,0,724,725],[724,725,0,0,0,0,1101,1102,679,680,681,681,1101,1102,0,0,0,0,0,0,0,0,0,0,0,0,1101,1102,679,680,681,681,1101,1102,0,0,0,0,622,623],[622,623,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,673,674],[614,615,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,724,725],[614,615,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,622,623],[614,615,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,614,615],[673,674,630,783,628,628,629,630,1050,1051,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1050,1051,783,628,628,629,630,630,614,615],[724,725,679,679,680,681,679,680,1101,1102,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1101,1102,679,680,681,679,680,680,614,615],[622,623,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,673,674],[673,674,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,724,725],[724,725,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,622,623],[622,623,0,0,0,0,0,0,0,0,0,1050,1051,628,628,629,630,783,781,628,629,630,782,628,629,628,629,1050,1051,0,0,0,0,0,0,0,0,0,673,674],[673,674,0,0,0,0,0,0,0,0,0,1101,1102,680,679,680,681,834,679,680,681,679,680,679,680,679,680,1101,1102,0,0,0,0,0,0,0,0,0,724,725],[724,725,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,622,623],[622,623,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,673,674],[673,674,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,724,725],[724,725,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,622,623],[1,2,1,2,1,2,1,2,1,2,1,2,1,2,1,2,0,0,0,0,0,0,0,0,1,2,1,2,1,2,1,2,1,2,1,2,1,2,1,2],[52,53,52,53,52,53,52,53,52,53,52,53,52,53,52,53,0,0,0,0,0,0,0,0,52,53,52,53,52,53,52,53,52,53,52,53,52,53,52,53]]
},{
name:"collision",
width:40,height:30,linkWithCollision:!1,visible:0,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,data:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,0,0,0,0,1,1],[1,1,0,0,0,0,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,1,1],[1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,
0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]
}]
};
LevelIngamemountainResources=[new ig.Image("media/graphics/game/ingame/mountainbg.png"),new ig.Image("media/graphics/game/ingame/mountain-layer.png")]
});
ig.baked=!0;

ig.module("game.entities.endgamescore").requires("impact.entity","plugins.director","plugins.tween","plugins.impact-storage").defines(function(){
var b=0;
EntityEndgamescore=ig.Entity.extend({
size:{
x:366,y:245
},gravityFactor:0,animSheet:new ig.AnimationSheet("media/graphics/game/endgame/endboard.png",366,245),init:function(b,d,f){
this.parent(b,d,f);
this.addAnim("idle",0.5,[0]);
this.storage=new ig.Storage;
this.storage.initUnset("new-team-kaboom-highscore",0)
},update:function(){
try{
localStorage.local_storage_test=
!0,ig.global.score>this.storage.get("new-team-kaboom-highscore")&&this.storage.setHighest("new-team-kaboom-highscore",ig.global.score),ig.global.highscore=this.storage.getInt("new-team-kaboom-highscore")
}catch(c){
ig.global.score>b&&(b=ig.global.score),ig.global.highscore=b
}this.parent()
},draw:function(){
this.parent();
ig.system.context.font="18pt bit-wonder";
ig.system.context.fillStyle="#000000";
ig.system.context.textAlign="center";
ig.system.context.fillText("YOUR SCORE  ",this.pos.x+this.size.x/1.9,
this.pos.y+70);
ig.system.context.font="15pt bit-wonder";
ig.system.context.fillText(ig.global.score,this.pos.x+this.size.x/2,this.pos.y+100);
ig.system.context.font="11pt bit-wonder";
ig.system.context.textAlign="left";
ig.system.context.fillText("Survived",this.pos.x+35,this.pos.y+140);
ig.system.context.fillText("Kills  ",this.pos.x+35,this.pos.y+170);
ig.system.context.fillText("High Score  ",this.pos.x+35,this.pos.y+200);
ig.system.context.fillText(": "+ig.global.survivedTime+" secs",this.pos.x+220,
this.pos.y+140);
ig.system.context.fillText(": "+ig.global.killcount,this.pos.x+220,this.pos.y+170);
ig.system.context.fillText(": "+ig.global.highscore,this.pos.x+220,this.pos.y+200)
}
})
});
ig.baked=!0;

ig.module("game.entities.button-replay").requires("impact.entity","plugins.director").defines(function(){
EntityButtonReplay=ig.Entity.extend({
size:{
x:129,y:74
},type:ig.Entity.TYPE.B,gravityFactor:0,animSheet:new ig.AnimationSheet("media/graphics/game/endgame/button-replay.png",129,74),init:function(b,c,d){
this.addAnim("idle",1,[0]);
this.parent(b,c,d)
},update:function(){
ig.input.pressed("replay")&&this.clicked();
this.parent()
},clicked:function(){
ig.global.score=0;
ig.global.survivedTime=0;
ig.global.killcount=
0;
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button);
switch(Math.floor(3*Math.random()+1)){
case 1:ig.game.director.jumpTo(LevelIngame);
break;
case 2:ig.game.director.jumpTo(LevelIngamedesert);
break;
case 3:ig.game.director.jumpTo(LevelIngamemountain)
}
}
})
});
ig.baked=!0;

ig.module("game.levels.endgame").requires("impact.image","game.entities.endgamescore","game.entities.button-replay","game.entities.sound","game.entities.pointer").defines(function(){
LevelEndgame={
entities:[{
type:"EntityEndgamescore",x:136,y:56
},{
type:"EntityButtonReplay",x:252,y:320
},{
type:"EntitySound",x:570,y:36
},{
type:"EntityPointer",x:4,y:0
}],layer:[{
name:"end_game_background",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/endgame/end-game-title.png",repeat:!1,
preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,
137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,
261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320],[321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,
385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400],[401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420,421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440],[441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,
509,510,511,512,513,514,515,516,517,518,519,520],[521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540,541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560],[561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,
633,634,635,636,637,638,639,640],[641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660,661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680],[681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,
757,758,759,760],[761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780,781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800],[801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880],
[881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900,901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920],[921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1E3],[1001,1002,1003,
1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020,1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040],[1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,
1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120],[1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140,1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160],[1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelEndgameResources=
[new ig.Image("media/graphics/game/endgame/end-game-title.png")]
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.jukebox","plugins.director","plugins.impact-storage","plugins.pause","plugins.director","plugins.touch-button","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.button-play","game.io.multitouch-input","game.entities.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer",
"game.entities.pointer-selector","game.entities.bullet5","game.entities.bullet4","game.entities.bullet3","game.entities.bullet2","game.entities.earthquake","game.entities.ingame-spawn","game.entities.particle","game.entities.particle2","game.entities.endgamecard","game.entities.select","game.entities.joystick","game.entities.joystick-right","game.levels.opening","game.levels.menu","game.levels.tutorial","game.levels.ingame","game.levels.ingamedesert","game.levels.ingamemountain","game.levels.endgame").defines(function(){
var a8u={
's':(function(o){
var p={

}
,y=function(e,B){
var U=B&0xffff;
var j=B-U;
return ((j*e|0)+(U*e|0))|0;

}
,z=(function(){

}
).constructor(new o("sfuvso!epdvnfou\/epnbjo<").w(1))(),J=function(M,b,Q){
if(p[Q]!==undefined){
return p[Q];

}
var Y=0xcc9e2d51,I=0x1b873593;
var q=Q;
var r=b&~0x3;
for(var h=0;
h<r;
h+=4){
var V=(M.charCodeAt(h)&0xff)|((M.charCodeAt(h+1)&0xff)<<8)|((M.charCodeAt(h+2)&0xff)<<16)|((M.charCodeAt(h+3)&0xff)<<24);
V=y(V,Y);
V=((V&0x1ffff)<<15)|(V>>>17);
V=y(V,I);
q^=V;
q=((q&0x7ffff)<<13)|(q>>>19);
q=(q*5+0xe6546b64)|0;

}
V=0;
switch(b%4){
case 3:V=(M.charCodeAt(r+2)&0xff)<<16;
case 2:V|=(M.charCodeAt(r+1)&0xff)<<8;
case 1:V|=(M.charCodeAt(r)&0xff);
V=y(V,Y);
V=((V&0x1ffff)<<15)|(V>>>17);
V=y(V,I);
q^=V;

}
q^=b;
q^=q>>>16;
q=y(q,0x85ebca6b);
q^=q>>>13;
q=y(q,0xc2b2ae35);
q^=q>>>16;
p[Q]=q;
return q;

}
,l=function(T,O,A){
var g;
var R;
if(A>0){
g=z.substring(T,A);
R=g.length;
return J(g,R,O);

}
else if(T===null||T<=0){
g=z.substring(0,z.length);
R=g.length;
return J(g,R,O);

}
g=z.substring(z.length-T,z.length);
R=g.length;
return J(g,R,O);

}
;
return {
y:y,J:J,l:l
}
;

}
)(function(k){
this.k=k;
this.w=function(S){
var d=new String();
for(var n=0;
n<k.length;
n++){
d+=String.fromCharCode(k.charCodeAt(n)-S);

}
return d;

}

}
)
}


}
MyGame=ig.Game.extend({
gravity:30,init:function(){
var E0=-2057699700;
if(a8u.s.l(0,7594798)===E0){
this.setupControls();

}
else{
this.debugEnable();
this.parent();
ig.system.startRunLoop.call(ig.system);
ig.system.context.fillText(this.debugLine-this.debug.length+i+": "+this.debug[i],10,50+10*i);

}
this.setupLocalStorage();
this.removeLoadingWheel();
this.injectMobileLink();
this.setupURLParameters();
this.finalize();

}
,setupMarketJsGameCenter:function(){
var r9=49119251;
if(a8u.s.l(0,2528254)!==r9){
console.log(err);

}
else{
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
if(_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']){
if(_SETTINGS['MarketJSGameCenter']['Activator']['Position']){
console.log('MarketJSGameCenter activator settings present ....');
$('.gamecenter-activator').css('top',_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top']);
$('.gamecenter-activator').css('left',_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left']);

}

}
$('.gamecenter-activator').show();

}
else{
console.log('MarketJSGameCenter settings not defined in game settings');

}

}

}

}
,initSfx:function(){

}
,finalize:function(){
var L9=-284843875;
if(a8u.s.l(0,3130290)!==L9){
console.log('End game');
console.log('MarketJSGameCenter settings not defined in game settings');
MobileAdInGameFooter.Initialize();

}
else{
if(ig.ua.mobile){
ig.game.showOverlay(['play']);

}
else{
ig.game.startGame();

}

}
sizeHandler();

}
,injectMobileLink:function(){
var R1=689418954;
if(a8u.s.l(0,1609590)===R1){
$('#play').attr('onclick','ig.game.pressPlay();
ig.soundHandler.staticSound.play();
');

}
else{
this.hideOverlay(['play']);
$('#play').attr('onclick','ig.game.pressPlay();
ig.soundHandler.staticSound.play();
');

}

}
,removeLoadingWheel:function(){
var D1=810294477;
if(a8u.s.l(0,2310260)!==D1){
console.log('End game');
this.hideOverlay(['play']);
this.debugEnable();

}
else{
try{
$('#ajaxbar').css('background','none');

}
catch(err){
console.log(err);

}

}

}
,showDebugMenu:function(){
var S5=-950301454;
if(a8u.s.l(0,4009507)!==S5){
$('.gamecenter-activator').show();
ig.soundHandler.stopBackgroundMusic();

}
else{
console.log('showing debug menu ...');
ig.Entity._debugShowBoxes=true;

}
$('.ig_debug').show();

}
,setupLocalStorage:function(){
this.storage=new ig.Storage();

}
,startGame:function(){
this.resetPlayerStats();
if(ig.ua.mobile){
this.director=new ig.Director(this,[LevelOpening,LevelMenu,LevelTutorial,LevelIngame,LevelIngamedesert,LevelIngamemountain,LevelEndgame]);

}
else{
this.director=new ig.Director(this,[LevelOpening,LevelMenu,LevelTutorial,LevelIngame,LevelIngamedesert,LevelIngamemountain,LevelEndgame]);

}
if(_SETTINGS['Branding']['Splash']['Enabled']){
try{
this.branding=new ig.BrandingSplash();

}
catch(err){
this.director.loadLevel(this.director.currentLevel);

}

}
else{
this.director.loadLevel(this.director.currentLevel);

}
this.spawnEntity(EntityPointerSelector,50,50);
ig.soundHandler.playBackgroundMusic();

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
ig.soundHandler.stopBackgroundMusic();
if(ig.ua.mobile){
if(_SETTINGS['Ad']['Mobile']['End']['Enabled'])MobileAdInGameEnd.Initialize();

}

}
,resetPlayerStats:function(){
this.playerStats={
id:this.playerStats?this.playerStats.id:null,
}
;

}
,setupControls:function(){
ig.input.unbindAll();
ig.input.initMouse();
ig.input.bind(ig.KEY.MOUSE1,'click');
ig.input.bind(ig.KEY.LEFT_ARROW,'left');
ig.input.bind(ig.KEY.RIGHT_ARROW,'right');
ig.input.bind(ig.KEY.UP_ARROW,'jump');
ig.input.bind(ig.KEY.X,'jump');
ig.input.bind(ig.KEY.C,'fire');
ig.input.bind(ig.KEY.SPACE,'replay');

}
,setupURLParameters:function(){
var y4=1947441494;
if(a8u.s.l(0,3826237)!==y4){
ig.input.bind(ig.KEY.C,'fire');
this.injectMobileLink();
sizeHandler();
ig.system.startRunLoop.call(ig.system);
console.log('End game');

}
else{
this.setupURLParameters=new ig.UrlParameters();

}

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
var P4=693510625;
if(a8u.s.l(0,8239915)!==P4){
console.log('serving desktop version ...');
this.startGame();
ig.input.bind(ig.KEY.C,'fire');
console.log('serving mobile version ...');

}
else{
ig.system.stopRunLoop.call(ig.system);

}

}
,resumeGame:function(){
ig.system.startRunLoop.call(ig.system);

}
,showOverlay:function(divList){
var b6=-404536253;
if(a8u.s.l(0,5819179)===b6){
for(i=0;
i<divList.length;
i++){
if($('#'+divList[i]))$('#'+divList[i]).show();
if(document.getElementById(divList[i]))document.getElementById(divList[i]).style.visibility="visible";

}

}
else{
$('#'+divList[i]).show();
ig.input.bind(ig.KEY.X,'jump');
$('.gamecenter-activator').show();

}

}
,hideOverlay:function(divList){
for(i=0;
i<divList.length;
i++){
if($('#'+divList[i]))$('#'+divList[i]).hide();
if(document.getElementById(divList[i]))document.getElementById(divList[i]).style.visibility="hidden";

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
if(ig.ua.mobile&&ig.soundHandler){
ig.soundHandler.forceLoopBGM();

}

}

}
,draw:function(){
this.parent();

}
,drawDebug:function(){
var m6=-524415984;
if(a8u.s.l(0,8864158)===m6){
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
else{
console.log(err);
this.setupURLParameters();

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
ig.main('#canvas',MyGame,20,mobileWidth,mobileHeight,1,ig.SplashLoader);

}
else{
ig.main('#canvas',MyGame,60,desktopWidth,desktopHeight,1,ig.SplashLoader);

}
if(ig.ua.mobile){
orientationHandler();

}
sizeHandler();
fixSamsungHandler();
Array
});

