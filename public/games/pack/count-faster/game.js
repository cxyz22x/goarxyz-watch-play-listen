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
Loading:"",LogoLine1:"",LogoLine2:"",LogoLine3:"none"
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
Enabled:!0,Link:"http://google.com",LinkEnabled:!0,Width:166,Height:61
}
},Branding:{
Splash:{
Enabled:!1
},Logo:{
Enabled:!1,Link:"http://google.com",LinkEnabled:!0,Width:280,Height:34
}
},
MoreGames:{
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
function d(l,b,j){
if(j===c&&1===l.nodeType)if(j="data-"+b.replace(sc,"-$1").toLowerCase(),j=l.getAttribute(j),"string"==typeof j){
try{
j="true"===j?!0:"false"===j?!1:"null"===j?null:+j+""===j?+j:tc.test(j)?e.parseJSON(j):j
}catch(E){

}e.data(l,b,j)
}else j=c;
return j
}function f(l){
for(var b in l)if(!("data"===b&&e.isEmptyObject(l[b]))&&"toJSON"!==b)return!1;
return!0
}function g(){
return!1
}function p(){
return!0
}function v(l){
return!l||!l.parentNode||11===l.parentNode.nodeType
}function y(l,
b){
do l=l[b];
while(l&&1!==l.nodeType);
return l
}function q(l,b,j){
b=b||0;
if(e.isFunction(b))return e.grep(l,function(l,c){
return!!b.call(l,c,l)===j
});
if(b.nodeType)return e.grep(l,function(l){
return l===b===j
});
if("string"==typeof b){
var c=e.grep(l,function(l){
return 1===l.nodeType
});
if(uc.test(b))return e.filter(b,c,!j);
b=e.filter(b,c)
}return e.grep(l,function(l){
return 0<=e.inArray(l,b)===j
})
}function x(l){
var b=wb.split("|");
l=l.createDocumentFragment();
if(l.createElement)for(;
b.length;
)l.createElement(b.pop());

return l
}function t(l,b){
if(1===b.nodeType&&e.hasData(l)){
var j,c,C;
c=e._data(l);
var d=e._data(b,c),u=c.events;
if(u)for(j in delete d.handle,d.events={

},u){
c=0;
for(C=u[j].length;
c<C;
c++)e.event.add(b,j,u[j][c])
}d.data&&(d.data=e.extend({

},d.data))
}
}function m(l,b){
var j;
1===b.nodeType&&(b.clearAttributes&&b.clearAttributes(),b.mergeAttributes&&b.mergeAttributes(l),j=b.nodeName.toLowerCase(),"object"===j?(b.parentNode&&(b.outerHTML=l.outerHTML),e.support.html5Clone&&l.innerHTML&&!e.trim(b.innerHTML)&&
(b.innerHTML=l.innerHTML)):"input"===j&&xb.test(l.type)?(b.defaultChecked=b.checked=l.checked,b.value!==l.value&&(b.value=l.value)):"option"===j?b.selected=l.defaultSelected:"input"===j||"textarea"===j?b.defaultValue=l.defaultValue:"script"===j&&b.text!==l.text&&(b.text=l.text),b.removeAttribute(e.expando))
}function n(l){
return"undefined"!=typeof l.getElementsByTagName?l.getElementsByTagName("*"):"undefined"!=typeof l.querySelectorAll?l.querySelectorAll("*"):[]
}function r(l){
xb.test(l.type)&&(l.defaultChecked=
l.checked)
}function z(l,b){
if(b in l)return b;
for(var j=b.charAt(0).toUpperCase()+b.slice(1),c=b,e=yb.length;
e--;
)if(b=yb[e]+j,b in l)return b;
return c
}function N(l,b){
return l=b||l,"none"===e.css(l,"display")||!e.contains(l.ownerDocument,l)
}function K(l,b){
for(var j,c,C=[],d=0,u=l.length;
d<u;
d++)j=l[d],j.style&&(C[d]=e._data(j,"olddisplay"),b?(!C[d]&&"none"===j.style.display&&(j.style.display=""),""===j.style.display&&N(j)&&(C[d]=e._data(j,"olddisplay",P(j.nodeName)))):(c=Q(j,"display"),!C[d]&&"none"!==
c&&e._data(j,"olddisplay",c)));
for(d=0;
d<u;
d++)if(j=l[d],j.style&&(!b||"none"===j.style.display||""===j.style.display))j.style.display=b?C[d]||"":"none";
return l
}function I(l,b,j){
return(l=vc.exec(b))?Math.max(0,l[1]-(j||0))+(l[2]||"px"):b
}function Xa(l,b,j,c){
b=j===(c?"border":"content")?4:"width"===b?1:0;
for(var d=0;
4>b;
b+=2)"margin"===j&&(d+=e.css(l,j+ea[b],!0)),c?("content"===j&&(d-=parseFloat(Q(l,"padding"+ea[b]))||0),"margin"!==j&&(d-=parseFloat(Q(l,"border"+ea[b]+"Width"))||0)):(d+=parseFloat(Q(l,
"padding"+ea[b]))||0,"padding"!==j&&(d+=parseFloat(Q(l,"border"+ea[b]+"Width"))||0));
return d
}function F(l,b,j){
var c="width"===b?l.offsetWidth:l.offsetHeight,d=!0,A=e.support.boxSizing&&"border-box"===e.css(l,"boxSizing");
if(0>=c||null==c){
c=Q(l,b);
if(0>c||null==c)c=l.style[b];
if(ya.test(c))return c;
d=A&&(e.support.boxSizingReliable||c===l.style[b]);
c=parseFloat(c)||0
}return c+Xa(l,b,j||(A?"border":"content"),d)+"px"
}function P(l){
if(Ya[l])return Ya[l];
var b=e("<"+l+">").appendTo(B.body),j=b.css("display");

b.remove();
if("none"===j||""===j){
la=B.body.appendChild(la||e.extend(B.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!ma||!la.createElement)ma=(la.contentWindow||la.contentDocument).document,ma.write("<!doctype html><html><body>"),ma.close();
b=ma.body.appendChild(ma.createElement(l));
j=Q(b,"display");
B.body.removeChild(la)
}return Ya[l]=j,j
}function M(l,b,j,c){
var d;
if(e.isArray(b))e.each(b,function(b,s){
j||wc.test(l)?c(l,s):M(l+"["+("object"==typeof s?b:"")+"]",s,j,c)
});
else if(!j&&
"object"===e.type(b))for(d in b)M(l+"["+d+"]",b[d],j,c);
else c(l,b)
}function za(l){
return function(b,j){
"string"!=typeof b&&(j=b,b="*");
var c,d,A=b.toLowerCase().split(fa),u=0,m=A.length;
if(e.isFunction(j))for(;
u<m;
u++)c=A[u],(d=/^\+/.test(c))&&(c=c.substr(1)||"*"),c=l[c]=l[c]||[],c[d?"unshift":"push"](j)
}
}function na(l,b,j,e,d,A){
d=d||b.dataTypes[0];
A=A||{

};
A[d]=!0;
var u;
d=l[d];
for(var m=0,f=d?d.length:0,g=l===Za;
m<f&&(g||!u);
m++)u=d[m](b,j,e),"string"==typeof u&&(!g||A[u]?u=c:(b.dataTypes.unshift(u),
u=na(l,b,j,e,u,A)));
return(g||!u)&&!A["*"]&&(u=na(l,b,j,e,"*",A)),u
}function sa(l,b){
var j,E,d=e.ajaxSettings.flatOptions||{

};
for(j in b)b[j]!==c&&((d[j]?l:E||(E={

}))[j]=b[j]);
E&&e.extend(!0,l,E)
}function zb(){
try{
return new b.XMLHttpRequest
}catch(l){

}
}function Ab(){
return setTimeout(function(){
Aa=c
},0),Aa=e.now()
}function Bb(l,b,j){
var c,d=0,A=Ba.length,u=e.Deferred().always(function(){
delete m.elem
}),m=function(){
for(var b=Aa||Ab(),b=Math.max(0,f.startTime+f.duration-b),s=1-(b/f.duration||0),j=
0,c=f.tweens.length;
j<c;
j++)f.tweens[j].run(s);
return u.notifyWith(l,[f,s,b]),1>s&&c?b:(u.resolveWith(l,[f]),!1)
},f=u.promise({
elem:l,props:e.extend({

},b),opts:e.extend(!0,{
specialEasing:{

}
},j),originalProperties:b,originalOptions:j,startTime:Aa||Ab(),duration:j.duration,tweens:[],createTween:function(b,s){
var j=e.Tween(l,f.opts,b,s,f.opts.specialEasing[b]||f.opts.easing);
return f.tweens.push(j),j
},stop:function(b){
for(var s=0,j=b?f.tweens.length:0;
s<j;
s++)f.tweens[s].run(1);
return b?u.resolveWith(l,
[f,b]):u.rejectWith(l,[f,b]),this
}
});
b=f.props;
j=f.opts.specialEasing;
var g,n,r,p;
for(c in b)if(g=e.camelCase(c),n=j[g],r=b[c],e.isArray(r)&&(n=r[1],r=b[c]=r[0]),c!==g&&(b[g]=r,delete b[c]),(p=e.cssHooks[g])&&"expand"in p)for(c in r=p.expand(r),delete b[g],r)c in b||(b[c]=r[c],j[c]=n);
else j[g]=n;
for(;
d<A;
d++)if(c=Ba[d].call(f,l,b,f.opts))return c;
var q=f;
e.each(b,function(l,b){
for(var s=(ta[l]||[]).concat(ta["*"]),j=0,c=s.length;
j<c&&!s[j].call(q,l,b);
j++);

});
return e.isFunction(f.opts.start)&&f.opts.start.call(l,
f),e.fx.timer(e.extend(m,{
anim:f,queue:f.opts.queue,elem:l
})),f.progress(f.opts.progress).done(f.opts.done,f.opts.complete).fail(f.opts.fail).always(f.opts.always)
}function S(l,b,j,c,e){
return new S.prototype.init(l,b,j,c,e)
}function Ca(l,b){
var j,c={
height:l
},e=0;
for(b=b?1:0;
4>e;
e+=2-b)j=ea[e],c["margin"+j]=c["padding"+j]=l;
return b&&(c.opacity=c.width=l),c
}function Cb(l){
return e.isWindow(l)?l:9===l.nodeType?l.defaultView||l.parentWindow:!1
}var Db,Da,B=b.document,yc=b.location,zc=b.navigator,Ac=
b.jQuery,Bc=b.$,Eb=Array.prototype.push,aa=Array.prototype.slice,Fb=Array.prototype.indexOf,Cc=Object.prototype.toString,$a=Object.prototype.hasOwnProperty,ab=String.prototype.trim,e=function(l,b){
return new e.fn.init(l,b,Db)
},Ea=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Dc=/\S/,fa=/\s+/,Ec=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Fc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Gb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Gc=/^[\],:{

}\s]*$/,Hc=/(?:^|:|,)(?:\s*\[)+/g,Ic=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,Jc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,
Kc=/^-ms-/,Lc=/-([\da-z])/gi,Mc=function(l,b){
return(b+"").toUpperCase()
},Fa=function(){
B.addEventListener?(B.removeEventListener("DOMContentLoaded",Fa,!1),e.ready()):"complete"===B.readyState&&(B.detachEvent("onreadystatechange",Fa),e.ready())
},Hb={

};
e.fn=e.prototype={
constructor:e,init:function(l,b,j){
var E,d;
if(!l)return this;
if(l.nodeType)return this.context=this[0]=l,this.length=1,this;
if("string"==typeof l){
"<"===l.charAt(0)&&">"===l.charAt(l.length-1)&&3<=l.length?E=[null,l,null]:E=Fc.exec(l);

if(E&&(E[1]||!b)){
if(E[1])return b=b instanceof e?b[0]:b,d=b&&b.nodeType?b.ownerDocument||b:B,l=e.parseHTML(E[1],d,!0),Gb.test(E[1])&&e.isPlainObject(b)&&this.attr.call(l,b,!0),e.merge(this,l);
if((b=B.getElementById(E[2]))&&b.parentNode){
if(b.id!==E[2])return j.find(l);
this.length=1;
this[0]=b
}return this.context=B,this.selector=l,this
}return!b||b.jquery?(b||j).find(l):this.constructor(b).find(l)
}return e.isFunction(l)?j.ready(l):(l.selector!==c&&(this.selector=l.selector,this.context=l.context),e.makeArray(l,
this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return aa.call(this)
},get:function(l){
return null==l?this.toArray():0>l?this[this.length+l]:this[l]
},pushStack:function(l,b,j){
l=e.merge(this.constructor(),l);
return l.prevObject=this,l.context=this.context,"find"===b?l.selector=this.selector+(this.selector?" ":"")+j:b&&(l.selector=this.selector+"."+b+"("+j+")"),l
},each:function(l,b){
return e.each(this,l,b)
},ready:function(l){
return e.ready.promise().done(l),
this
},eq:function(l){
return l=+l,-1===l?this.slice(l):this.slice(l,l+1)
},first:function(){
return this.eq(0)
},last:function(){
return this.eq(-1)
},slice:function(){
return this.pushStack(aa.apply(this,arguments),"slice",aa.call(arguments).join(","))
},map:function(l){
return this.pushStack(e.map(this,function(b,j){
return l.call(b,j,b)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Eb,sort:[].sort,splice:[].splice
};
e.fn.init.prototype=e.fn;
e.extend=e.fn.extend=function(){
var l,
b,j,E,d,A,u=arguments[0]||{

},f=1,m=arguments.length,g=!1;
"boolean"==typeof u&&(g=u,u=arguments[1]||{

},f=2);
"object"!=typeof u&&!e.isFunction(u)&&(u={

});
for(m===f&&(u=this,--f);
f<m;
f++)if(null!=(l=arguments[f]))for(b in l)j=u[b],E=l[b],u!==E&&(g&&E&&(e.isPlainObject(E)||(d=e.isArray(E)))?(d?(d=!1,A=j&&e.isArray(j)?j:[]):A=j&&e.isPlainObject(j)?j:{

},u[b]=e.extend(g,A,E)):E!==c&&(u[b]=E));
return u
};
e.extend({
noConflict:function(l){
return b.$===e&&(b.$=Bc),l&&b.jQuery===e&&(b.jQuery=Ac),e
},isReady:!1,
readyWait:1,holdReady:function(l){
l?e.readyWait++:e.ready(!0)
},ready:function(l){
if(!(!0===l?--e.readyWait:e.isReady)){
if(!B.body)return setTimeout(e.ready,1);
e.isReady=!0;
!0!==l&&0<--e.readyWait||(Da.resolveWith(B,[e]),e.fn.trigger&&e(B).trigger("ready").off("ready"))
}
},isFunction:function(l){
return"function"===e.type(l)
},isArray:Array.isArray||function(l){
return"array"===e.type(l)
},isWindow:function(l){
return null!=l&&l==l.window
},isNumeric:function(l){
return!isNaN(parseFloat(l))&&isFinite(l)
},
type:function(l){
return null==l?String(l):Hb[Cc.call(l)]||"object"
},isPlainObject:function(l){
if(!l||"object"!==e.type(l)||l.nodeType||e.isWindow(l))return!1;
try{
if(l.constructor&&!$a.call(l,"constructor")&&!$a.call(l.constructor.prototype,"isPrototypeOf"))return!1
}catch(b){
return!1
}for(var j in l);
return j===c||$a.call(l,j)
},isEmptyObject:function(l){
for(var b in l)return!1;
return!0
},error:function(l){
throw Error(l);

},parseHTML:function(l,b,j){
var c;
return!l||"string"!=typeof l?null:("boolean"==
typeof b&&(j=b,b=0),b=b||B,(c=Gb.exec(l))?[b.createElement(c[1])]:(c=e.buildFragment([l],b,j?null:[]),e.merge([],(c.cacheable?e.clone(c.fragment):c.fragment).childNodes)))
},parseJSON:function(l){
if(!l||"string"!=typeof l)return null;
l=e.trim(l);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(l);
if(Gc.test(l.replace(Ic,"@").replace(Jc,"]").replace(Hc,"")))return(new Function("return "+l))();
e.error("Invalid JSON: "+l)
},parseXML:function(l){
var s,j;
if(!l||"string"!=typeof l)return null;
try{
b.DOMParser?
(j=new DOMParser,s=j.parseFromString(l,"text/xml")):(s=new ActiveXObject("Microsoft.XMLDOM"),s.async="false",s.loadXML(l))
}catch(E){
s=c
}return(!s||!s.documentElement||s.getElementsByTagName("parsererror").length)&&e.error("Invalid XML: "+l),s
},noop:function(){

},globalEval:function(l){
l&&Dc.test(l)&&(b.execScript||function(l){
b.eval.call(b,l)
})(l)
},camelCase:function(l){
return l.replace(Kc,"ms-").replace(Lc,Mc)
},nodeName:function(l,b){
return l.nodeName&&l.nodeName.toLowerCase()===b.toLowerCase()
},
each:function(l,b,j){
var E,d=0,A=l.length,u=A===c||e.isFunction(l);
if(j)if(u)for(E in l){
if(!1===b.apply(l[E],j))break
}else for(;
d<A&&!1!==b.apply(l[d++],j);
);
else if(u)for(E in l){
if(!1===b.call(l[E],E,l[E]))break
}else for(;
d<A&&!1!==b.call(l[d],d,l[d++]);
);
return l
},trim:ab&&!ab.call("\ufeff\u00a0")?function(l){
return null==l?"":ab.call(l)
}:function(l){
return null==l?"":(l+"").replace(Ec,"")
},makeArray:function(l,b){
var j,c=b||[];
return null!=l&&(j=e.type(l),null==l.length||"string"===j||"function"===
j||"regexp"===j||e.isWindow(l)?Eb.call(c,l):e.merge(c,l)),c
},inArray:function(l,b,j){
var c;
if(b){
if(Fb)return Fb.call(b,l,j);
c=b.length;
for(j=j?0>j?Math.max(0,c+j):j:0;
j<c;
j++)if(j in b&&b[j]===l)return j
}return-1
},merge:function(l,b){
var j=b.length,e=l.length,d=0;
if("number"==typeof j)for(;
d<j;
d++)l[e++]=b[d];
else for(;
b[d]!==c;
)l[e++]=b[d++];
return l.length=e,l
},grep:function(l,b,j){
var c,e=[],d=0,u=l.length;
for(j=!!j;
d<u;
d++)c=!!b(l[d],d),j!==c&&e.push(l[d]);
return e
},map:function(l,b,j){
var d,
C,A=[],u=0,f=l.length;
if(l instanceof e||f!==c&&"number"==typeof f&&(0<f&&l[0]&&l[f-1]||0===f||e.isArray(l)))for(;
u<f;
u++)d=b(l[u],u,j),null!=d&&(A[A.length]=d);
else for(C in l)d=b(l[C],C,j),null!=d&&(A[A.length]=d);
return A.concat.apply([],A)
},guid:1,proxy:function(l,b){
var j,d,C;
return"string"==typeof b&&(j=l[b],b=l,l=j),e.isFunction(l)?(d=aa.call(arguments,2),C=function(){
return l.apply(b,d.concat(aa.call(arguments)))
},C.guid=l.guid=l.guid||e.guid++,C):c
},access:function(l,b,j,d,C,A,u){
var f,m=
null==j,g=0,n=l.length;
if(j&&"object"==typeof j){
for(g in j)e.access(l,b,g,j[g],1,A,d);
C=1
}else if(d!==c){
f=u===c&&e.isFunction(d);
m&&(f?(f=b,b=function(l,b,s){
return f.call(e(l),s)
}):(b.call(l,d),b=null));
if(b)for(;
g<n;
g++)b(l[g],j,f?d.call(l[g],g,b(l[g],j)):d,u);
C=1
}return C?l:m?b.call(l):n?b(l[0],j):A
},now:function(){
return(new Date).getTime()
}
});
e.ready.promise=function(l){
if(!Da)if(Da=e.Deferred(),"complete"===B.readyState)setTimeout(e.ready,1);
else if(B.addEventListener)B.addEventListener("DOMContentLoaded",
Fa,!1),b.addEventListener("load",e.ready,!1);
else{
B.attachEvent("onreadystatechange",Fa);
b.attachEvent("onload",e.ready);
var s=!1;
try{
s=null==b.frameElement&&B.documentElement
}catch(j){

}s&&s.doScroll&&function C(){
if(!e.isReady){
try{
s.doScroll("left")
}catch(l){
return setTimeout(C,50)
}e.ready()
}
}()
}return Da.promise(l)
};
e.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(l,b){
Hb["[object "+b+"]"]=b.toLowerCase()
});
Db=e(B);
var Ib={

};
e.Callbacks=function(l){
var b;
if("string"==
typeof l){
if(!(b=Ib[l])){
b=l;
var j=Ib[b]={

};
b=(e.each(b.split(fa),function(l,b){
j[b]=!0
}),j)
}
}else b=e.extend({

},l);
l=b;
var d,C,A,u,f,m,g=[],n=!l.once&&[],r=function(b){
d=l.memory&&b;
C=!0;
m=u||0;
u=0;
f=g.length;
for(A=!0;
g&&m<f;
m++)if(!1===g[m].apply(b[0],b[1])&&l.stopOnFalse){
d=!1;
break
}A=!1;
g&&(n?n.length&&r(n.shift()):d?g=[]:p.disable())
},p={
add:function(){
if(g){
var b=g.length;
(function xc(b){
e.each(b,function(b,s){
var j=e.type(s);
"function"===j&&(!l.unique||!p.has(s))?g.push(s):s&&s.length&&"string"!==
j&&xc(s)
})
})(arguments);
A?f=g.length:d&&(u=b,r(d))
}return this
},remove:function(){
return g&&e.each(arguments,function(l,b){
for(var s;
-1<(s=e.inArray(b,g,s));
)g.splice(s,1),A&&(s<=f&&f--,s<=m&&m--)
}),this
},has:function(l){
return-1<e.inArray(l,g)
},empty:function(){
return g=[],this
},disable:function(){
return g=n=d=c,this
},disabled:function(){
return!g
},lock:function(){
return n=c,d||p.disable(),this
},locked:function(){
return!n
},fireWith:function(l,b){
return b=b||[],b=[l,b.slice?b.slice():b],g&&(!C||n)&&
(A?n.push(b):r(b)),this
},fire:function(){
return p.fireWith(this,arguments),this
},fired:function(){
return!!C
}
};
return p
};
e.extend({
Deferred:function(l){
var b=[["resolve","done",e.Callbacks("once memory"),"resolved"],["reject","fail",e.Callbacks("once memory"),"rejected"],["notify","progress",e.Callbacks("memory")]],j="pending",c={
state:function(){
return j
},always:function(){
return d.done(arguments).fail(arguments),this
},then:function(){
var l=arguments;
return e.Deferred(function(j){
e.each(b,function(b,
s){
var c=s[0],E=l[b];
d[s[1]](e.isFunction(E)?function(){
var l=E.apply(this,arguments);
l&&e.isFunction(l.promise)?l.promise().done(j.resolve).fail(j.reject).progress(j.notify):j[c+"With"](this===d?j:this,[l])
}:j[c])
});
l=null
}).promise()
},promise:function(l){
return null!=l?e.extend(l,c):c
}
},d={

};
return c.pipe=c.then,e.each(b,function(l,e){
var f=e[2],m=e[3];
c[e[1]]=f.add;
m&&f.add(function(){
j=m
},b[l^1][2].disable,b[2][2].lock);
d[e[0]]=f.fire;
d[e[0]+"With"]=f.fireWith
}),c.promise(d),l&&l.call(d,d),d
},
when:function(l){
var b=0,j=aa.call(arguments),c=j.length,d=1!==c||l&&e.isFunction(l.promise)?c:0,f=1===d?l:e.Deferred(),u=function(l,b,s){
return function(j){
b[l]=this;
s[l]=1<arguments.length?aa.call(arguments):j;
s===m?f.notifyWith(b,s):--d||f.resolveWith(b,s)
}
},m,g,n;
if(1<c){
m=Array(c);
g=Array(c);
for(n=Array(c);
b<c;
b++)j[b]&&e.isFunction(j[b].promise)?j[b].promise().done(u(b,n,j)).fail(f.reject).progress(u(b,g,m)):--d
}return d||f.resolveWith(n,j),f.promise()
}
});
var Nc=e,bb,O,Ga,ga,Ha,Ia,T,ha,Ja,cb,
ua,Jb,J=B.createElement("div");
J.setAttribute("className","t");
J.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";
Ga=J.getElementsByTagName("*");
ga=J.getElementsByTagName("a")[0];
ga.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Ga||!Ga.length)bb={

};
else{
Ha=B.createElement("select");
Ia=Ha.appendChild(B.createElement("option"));
T=J.getElementsByTagName("input")[0];
O={
leadingWhitespace:3===J.firstChild.nodeType,tbody:!J.getElementsByTagName("tbody").length,htmlSerialize:!!J.getElementsByTagName("link").length,
style:/top/.test(ga.getAttribute("style")),hrefNormalized:"/a"===ga.getAttribute("href"),opacity:/^0.5/.test(ga.style.opacity),cssFloat:!!ga.style.cssFloat,checkOn:"on"===T.value,optSelected:Ia.selected,getSetAttribute:"t"!==J.className,enctype:!!B.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==B.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===B.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
T.checked=!0;
O.noCloneChecked=T.cloneNode(!0).checked;
Ha.disabled=!0;
O.optDisabled=!Ia.disabled;
try{
delete J.test
}catch(Pd){
O.deleteExpando=!1
}!J.addEventListener&&J.attachEvent&&J.fireEvent&&(J.attachEvent("onclick",Jb=function(){
O.noCloneEvent=!1
}),J.cloneNode(!0).fireEvent("onclick"),J.detachEvent("onclick",Jb));
T=B.createElement("input");
T.value="t";
T.setAttribute("type","radio");
O.radioValue="t"===T.value;
T.setAttribute("checked",
"checked");
T.setAttribute("name","t");
J.appendChild(T);
ha=B.createDocumentFragment();
ha.appendChild(J.lastChild);
O.checkClone=ha.cloneNode(!0).cloneNode(!0).lastChild.checked;
O.appendChecked=T.checked;
ha.removeChild(T);
ha.appendChild(J);
if(J.attachEvent)for(cb in{
submit:!0,change:!0,focusin:!0
})Ja="on"+cb,(ua=Ja in J)||(J.setAttribute(Ja,"return;
"),ua="function"==typeof J[Ja]),O[cb+"Bubbles"]=ua;
bb=(e(function(){
var l,s,j,c,e=B.getElementsByTagName("body")[0];
e&&(l=B.createElement("div"),l.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",e.insertBefore(l,e.firstChild),s=B.createElement("div"),l.appendChild(s),s.innerHTML="<table><tr><td></td><td>t</td></tr></table>",j=s.getElementsByTagName("td"),j[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",ua=0===j[0].offsetHeight,j[0].style.display="",j[1].style.display="none",O.reliableHiddenOffsets=ua&&0===j[0].offsetHeight,s.innerHTML="",s.style.cssText="box-sizing:border-box;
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
O.boxSizing=4===s.offsetWidth,O.doesNotIncludeMarginInBodyOffset=1!==e.offsetTop,b.getComputedStyle&&(O.pixelPosition="1%"!==(b.getComputedStyle(s,null)||{

}).top,O.boxSizingReliable="4px"===(b.getComputedStyle(s,null)||{
width:"4px"
}).width,c=B.createElement("div"),c.style.cssText=s.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",c.style.marginRight=c.style.width="0",s.style.width="1px",s.appendChild(c),O.reliableMarginRight=!parseFloat((b.getComputedStyle(c,null)||{

}).marginRight)),
"undefined"!=typeof s.style.zoom&&(s.innerHTML="",s.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",O.inlineBlockNeedsLayout=3===s.offsetWidth,s.style.display="block",s.style.overflow="visible",s.innerHTML="<div></div>",s.firstChild.style.width="5px",O.shrinkWrapBlocks=3!==s.offsetWidth,l.style.zoom=1),e.removeChild(l))
}),ha.removeChild(J),Ga=ga=Ha=Ia=T=ha=J=null,O)
}Nc.support=bb;
var tc=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,sc=/([A-Z])/g;

e.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(e.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(l){
return l=l.nodeType?e.cache[l[e.expando]]:l[e.expando],!!l&&!f(l)
},data:function(l,b,j,d){
if(e.acceptData(l)){
var C,f,u=e.expando,m="string"==typeof b,g=l.nodeType,n=g?e.cache:l,r=g?l[u]:l[u]&&u;
if(r&&n[r]&&(d||n[r].data)||!(m&&j===c)){
r||(g?l[u]=r=e.deletedIds.pop()||e.guid++:r=u);
n[r]||(n[r]={

},
g||(n[r].toJSON=e.noop));
if("object"==typeof b||"function"==typeof b)d?n[r]=e.extend(n[r],b):n[r].data=e.extend(n[r].data,b);
return C=n[r],d||(C.data||(C.data={

}),C=C.data),j!==c&&(C[e.camelCase(b)]=j),m?(f=C[b],null==f&&(f=C[e.camelCase(b)])):f=C,f
}
}
},removeData:function(l,b,c){
if(e.acceptData(l)){
var d,C,A,u=l.nodeType,m=u?e.cache:l,g=u?l[e.expando]:e.expando;
if(m[g]){
if(b&&(d=c?m[g]:m[g].data)){
e.isArray(b)||(b in d?b=[b]:(b=e.camelCase(b),b in d?b=[b]:b=b.split(" ")));
C=0;
for(A=b.length;
C<A;
C++)delete d[b[C]];

if(!(c?f:e.isEmptyObject)(d))return
}if(c||!(delete m[g].data,!f(m[g])))u?e.cleanData([l],!0):e.support.deleteExpando||m!=m.window?delete m[g]:m[g]=null
}
}
},_data:function(l,b,c){
return e.data(l,b,c,!0)
},acceptData:function(l){
var b=l.nodeName&&e.noData[l.nodeName.toLowerCase()];
return!b||!0!==b&&l.getAttribute("classid")===b
}
});
e.fn.extend({
data:function(l,b){
var j,E,C,f,u,m=this[0],g=0,n=null;
if(l===c){
if(this.length&&(n=e.data(m),1===m.nodeType&&!e._data(m,"parsedAttrs"))){
C=m.attributes;
for(u=C.length;
g<
u;
g++)f=C[g].name,f.indexOf("data-")||(f=e.camelCase(f.substring(5)),d(m,f,n[f]));
e._data(m,"parsedAttrs",!0)
}return n
}return"object"==typeof l?this.each(function(){
e.data(this,l)
}):(j=l.split(".",2),j[1]=j[1]?"."+j[1]:"",E=j[1]+"!",e.access(this,function(b){
if(b===c)return n=this.triggerHandler("getData"+E,[j[0]]),n===c&&m&&(n=e.data(m,l),n=d(m,l,n)),n===c&&j[1]?this.data(j[0]):n;
j[1]=b;
this.each(function(){
var c=e(this);
c.triggerHandler("setData"+E,j);
e.data(this,l,b);
c.triggerHandler("changeData"+
E,j)
})
},null,b,1<arguments.length,null,!1))
},removeData:function(l){
return this.each(function(){
e.removeData(this,l)
})
}
});
e.extend({
queue:function(l,b,c){
var d;
if(l)return b=(b||"fx")+"queue",d=e._data(l,b),c&&(!d||e.isArray(c)?d=e._data(l,b,e.makeArray(c)):d.push(c)),d||[]
},dequeue:function(l,b){
b=b||"fx";
var c=e.queue(l,b),d=c.length,C=c.shift(),f=e._queueHooks(l,b),u=function(){
e.dequeue(l,b)
};
"inprogress"===C&&(C=c.shift(),d--);
C&&("fx"===b&&c.unshift("inprogress"),delete f.stop,C.call(l,u,f));

!d&&f&&f.empty.fire()
},_queueHooks:function(l,b){
var c=b+"queueHooks";
return e._data(l,c)||e._data(l,c,{
empty:e.Callbacks("once memory").add(function(){
e.removeData(l,b+"queue",!0);
e.removeData(l,c,!0)
})
})
}
});
e.fn.extend({
queue:function(l,b){
var j=2;
return"string"!=typeof l&&(b=l,l="fx",j--),arguments.length<j?e.queue(this[0],l):b===c?this:this.each(function(){
var c=e.queue(this,l,b);
e._queueHooks(this,l);
"fx"===l&&"inprogress"!==c[0]&&e.dequeue(this,l)
})
},dequeue:function(l){
return this.each(function(){
e.dequeue(this,
l)
})
},delay:function(l,b){
return l=e.fx?e.fx.speeds[l]||l:l,b=b||"fx",this.queue(b,function(b,c){
var s=setTimeout(b,l);
c.stop=function(){
clearTimeout(s)
}
})
},clearQueue:function(l){
return this.queue(l||"fx",[])
},promise:function(l,b){
var j,d=1,C=e.Deferred(),f=this,u=this.length,m=function(){
--d||C.resolveWith(f,[f])
};
"string"!=typeof l&&(b=l,l=c);
for(l=l||"fx";
u--;
)(j=e._data(f[u],l+"queueHooks"))&&j.empty&&(d++,j.empty.add(m));
return m(),C.promise(b)
}
});
var ba,Kb,Lb,Mb=/[\t\r\n]/g,Oc=/\r/g,Pc=/^(?:button|input)$/i,
Qc=/^(?:button|input|object|select|textarea)$/i,Rc=/^a(?:rea|)$/i,Nb=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Ob=e.support.getSetAttribute;
e.fn.extend({
attr:function(l,b){
return e.access(this,e.attr,l,b,1<arguments.length)
},removeAttr:function(l){
return this.each(function(){
e.removeAttr(this,l)
})
},prop:function(l,b){
return e.access(this,e.prop,l,b,1<arguments.length)
},removeProp:function(b){
return b=e.propFix[b]||
b,this.each(function(){
try{
this[b]=c,delete this[b]
}catch(s){

}
})
},addClass:function(b){
var c,j,d,f,m,u,g;
if(e.isFunction(b))return this.each(function(c){
e(this).addClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b){
c=b.split(fa);
j=0;
for(d=this.length;
j<d;
j++)if(f=this[j],1===f.nodeType)if(!f.className&&1===c.length)f.className=b;
else{
m=" "+f.className+" ";
u=0;
for(g=c.length;
u<g;
u++)0>m.indexOf(" "+c[u]+" ")&&(m+=c[u]+" ");
f.className=e.trim(m)
}
}return this
},removeClass:function(b){
var s,
j,d,f,m,u,g;
if(e.isFunction(b))return this.each(function(c){
e(this).removeClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b||b===c){
s=(b||"").split(fa);
u=0;
for(g=this.length;
u<g;
u++)if(d=this[u],1===d.nodeType&&d.className){
j=(" "+d.className+" ").replace(Mb," ");
f=0;
for(m=s.length;
f<m;
f++)for(;
0<=j.indexOf(" "+s[f]+" ");
)j=j.replace(" "+s[f]+" "," ");
d.className=b?e.trim(j):""
}
}return this
},toggleClass:function(b,c){
var j=typeof b,d="boolean"==typeof c;
return e.isFunction(b)?this.each(function(j){
e(this).toggleClass(b.call(this,
j,this.className,c),c)
}):this.each(function(){
if("string"===j)for(var f,m=0,u=e(this),g=c,n=b.split(fa);
f=n[m++];
)g=d?g:!u.hasClass(f),u[g?"addClass":"removeClass"](f);
else if("undefined"===j||"boolean"===j)this.className&&e._data(this,"__className__",this.className),this.className=this.className||!1===b?"":e._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var c=0,j=this.length;
c<j;
c++)if(1===this[c].nodeType&&0<=(" "+this[c].className+" ").replace(Mb," ").indexOf(b))return!0;

return!1
},val:function(b){
var s,j,d,f=this[0];
if(arguments.length)return d=e.isFunction(b),this.each(function(j){
var u,f=e(this);
if(1===this.nodeType&&(d?u=b.call(this,j,f.val()):u=b,null==u?u="":"number"==typeof u?u+="":e.isArray(u)&&(u=e.map(u,function(b){
return null==b?"":b+""
})),s=e.valHooks[this.type]||e.valHooks[this.nodeName.toLowerCase()],!s||!("set"in s)||s.set(this,u,"value")===c))this.value=u
});
if(f)return s=e.valHooks[f.type]||e.valHooks[f.nodeName.toLowerCase()],s&&"get"in s&&(j=s.get(f,
"value"))!==c?j:(j=f.value,"string"==typeof j?j.replace(Oc,""):null==j?"":j)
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
var c,j,d=b.selectedIndex,f=[],m=b.options,u="select-one"===b.type;
if(0>d)return null;
b=u?d:0;
for(j=u?d+1:m.length;
b<j;
b++)if(c=m[b],c.selected&&(e.support.optDisabled?!c.disabled:null===c.getAttribute("disabled"))&&(!c.parentNode.disabled||!e.nodeName(c.parentNode,"optgroup"))){
c=e(c).val();

if(u)return c;
f.push(c)
}return u&&!f.length&&m.length?e(m[d]).val():f
},set:function(b,c){
var j=e.makeArray(c);
return e(b).find("option").each(function(){
this.selected=0<=e.inArray(e(this).val(),j)
}),j.length||(b.selectedIndex=-1),j
}
}
},attrFn:{

},attr:function(b,s,j,d){
var f,m,u=b.nodeType;
if(b&&!(3===u||8===u||2===u)){
if(d&&e.isFunction(e.fn[s]))return e(b)[s](j);
if("undefined"==typeof b.getAttribute)return e.prop(b,s,j);
(d=1!==u||!e.isXMLDoc(b))&&(s=s.toLowerCase(),m=e.attrHooks[s]||(Nb.test(s)?Kb:
ba));
if(j!==c){
if(null===j){
e.removeAttr(b,s);
return
}return m&&"set"in m&&d&&(f=m.set(b,j,s))!==c?f:(b.setAttribute(s,j+""),j)
}return m&&"get"in m&&d&&null!==(f=m.get(b,s))?f:(f=b.getAttribute(s),null===f?c:f)
}
},removeAttr:function(b,c){
var j,d,f,m,u=0;
if(c&&1===b.nodeType)for(d=c.split(fa);
u<d.length;
u++)(f=d[u])&&(j=e.propFix[f]||f,m=Nb.test(f),m||e.attr(b,f,""),b.removeAttribute(Ob?f:j),m&&j in b&&(b[j]=!1))
},attrHooks:{
type:{
set:function(b,c){
if(Pc.test(b.nodeName)&&b.parentNode)e.error("type property can't be changed");

else if(!e.support.radioValue&&"radio"===c&&e.nodeName(b,"input")){
var j=b.value;
return b.setAttribute("type",c),j&&(b.value=j),c
}
}
},value:{
get:function(b,c){
return ba&&e.nodeName(b,"button")?ba.get(b,c):c in b?b.value:null
},set:function(b,c,j){
if(ba&&e.nodeName(b,"button"))return ba.set(b,c,j);
b.value=c
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",
usemap:"useMap",frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,s,j){
var d,f,m,u=b.nodeType;
if(b&&!(3===u||8===u||2===u))return m=1!==u||!e.isXMLDoc(b),m&&(s=e.propFix[s]||s,f=e.propHooks[s]),j!==c?f&&"set"in f&&(d=f.set(b,j,s))!==c?d:b[s]=j:f&&"get"in f&&null!==(d=f.get(b,s))?d:b[s]
},propHooks:{
tabIndex:{
get:function(b){
var s=b.getAttributeNode("tabindex");
return s&&s.specified?parseInt(s.value,10):Qc.test(b.nodeName)||Rc.test(b.nodeName)&&b.href?0:c
}
}
}
});
Kb={
get:function(b,
s){
var j,d=e.prop(b,s);
return!0===d||"boolean"!=typeof d&&(j=b.getAttributeNode(s))&&!1!==j.nodeValue?s.toLowerCase():c
},set:function(b,c,j){
var d;
return!1===c?e.removeAttr(b,j):(d=e.propFix[j]||j,d in b&&(b[d]=!0),b.setAttribute(j,j.toLowerCase())),j
}
};
Ob||(Lb={
name:!0,id:!0,coords:!0
},ba=e.valHooks.button={
get:function(b,s){
var j;
return j=b.getAttributeNode(s),j&&(Lb[s]?""!==j.value:j.specified)?j.value:c
},set:function(b,c,j){
var e=b.getAttributeNode(j);
return e||(e=B.createAttribute(j),b.setAttributeNode(e)),
e.value=c+""
}
},e.each(["width","height"],function(b,c){
e.attrHooks[c]=e.extend(e.attrHooks[c],{
set:function(b,l){
if(""===l)return b.setAttribute(c,"auto"),l
}
})
}),e.attrHooks.contenteditable={
get:ba.get,set:function(b,c,j){
""===c&&(c="false");
ba.set(b,c,j)
}
});
e.support.hrefNormalized||e.each(["href","src","width","height"],function(b,s){
e.attrHooks[s]=e.extend(e.attrHooks[s],{
get:function(b){
b=b.getAttribute(s,2);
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
add:function(b,s,j,d,f){
var m,u,g,n,r,p,q,x,z;
if(!(3===b.nodeType||8===b.nodeType||!s||!j||!(m=e._data(b)))){
j.handler&&(q=j,j=q.handler,f=q.selector);

j.guid||(j.guid=e.guid++);
(g=m.events)||(m.events=g={

});
(u=m.handle)||(m.handle=u=function(b){
return"undefined"!=typeof e&&(!b||e.event.triggered!==b.type)?e.event.dispatch.apply(u.elem,arguments):c
},u.elem=b);
s=e.trim(Rb(s)).split(" ");
for(m=0;
m<s.length;
m++){
n=Pb.exec(s[m])||[];
r=n[1];
p=(n[2]||"").split(".").sort();
z=e.event.special[r]||{

};
r=(f?z.delegateType:z.bindType)||r;
z=e.event.special[r]||{

};
n=e.extend({
type:r,origType:n[1],data:d,handler:j,guid:j.guid,selector:f,needsContext:f&&e.expr.match.needsContext.test(f),
namespace:p.join(".")
},q);
x=g[r];
if(!x&&(x=g[r]=[],x.delegateCount=0,!z.setup||!1===z.setup.call(b,d,p,u)))b.addEventListener?b.addEventListener(r,u,!1):b.attachEvent&&b.attachEvent("on"+r,u);
z.add&&(z.add.call(b,n),n.handler.guid||(n.handler.guid=j.guid));
f?x.splice(x.delegateCount++,0,n):x.push(n);
e.event.global[r]=!0
}b=null
}
},global:{

},remove:function(b,c,j,d,f){
var m,u,g,n,r,p,q,x,z,t,v=e.hasData(b)&&e._data(b);
if(v&&(q=v.events)){
c=e.trim(Rb(c||"")).split(" ");
for(m=0;
m<c.length;
m++)if(u=Pb.exec(c[m])||
[],g=n=u[1],u=u[2],g){
x=e.event.special[g]||{

};
g=(d?x.delegateType:x.bindType)||g;
z=q[g]||[];
r=z.length;
u=u?RegExp("(^|\\.)"+u.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(p=0;
p<z.length;
p++)t=z[p],(f||n===t.origType)&&(!j||j.guid===t.guid)&&(!u||u.test(t.namespace))&&(!d||d===t.selector||"**"===d&&t.selector)&&(z.splice(p--,1),t.selector&&z.delegateCount--,x.remove&&x.remove.call(b,t));
0===z.length&&r!==z.length&&((!x.teardown||!1===x.teardown.call(b,u,v.handle))&&e.removeEvent(b,
g,v.handle),delete q[g])
}else for(g in q)e.event.remove(b,g+c[m],j,d,!0);
e.isEmptyObject(q)&&(delete v.handle,e.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(l,s,j,d){
if(!j||3!==j.nodeType&&8!==j.nodeType){
var f,m,u,g,n,r,p,q=l.type||l;
g=[];
if(!Qb.test(q+e.event.triggered)&&(0<=q.indexOf("!")&&(q=q.slice(0,-1),f=!0),0<=q.indexOf(".")&&(g=q.split("."),q=g.shift(),g.sort()),j&&!e.event.customEvent[q]||e.event.global[q]))if(l="object"==typeof l?l[e.expando]?
l:new e.Event(q,l):new e.Event(q),l.type=q,l.isTrigger=!0,l.exclusive=f,l.namespace=g.join("."),l.namespace_re=l.namespace?RegExp("(^|\\.)"+g.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,g=0>q.indexOf(":")?"on"+q:"",j){
if(l.result=c,l.target||(l.target=j),s=null!=s?e.makeArray(s):[],s.unshift(l),n=e.event.special[q]||{

},!(n.trigger&&!1===n.trigger.apply(j,s))){
p=[[j,n.bindType||q]];
if(!d&&!n.noBubble&&!e.isWindow(j)){
m=n.delegateType||q;
f=Qb.test(m+q)?j:j.parentNode;
for(u=j;
f;
f=f.parentNode)p.push([f,m]),
u=f;
u===(j.ownerDocument||B)&&p.push([u.defaultView||u.parentWindow||b,m])
}for(m=0;
m<p.length&&!l.isPropagationStopped();
m++)f=p[m][0],l.type=p[m][1],(r=(e._data(f,"events")||{

})[l.type]&&e._data(f,"handle"))&&r.apply(f,s),(r=g&&f[g])&&e.acceptData(f)&&r.apply&&!1===r.apply(f,s)&&l.preventDefault();
return l.type=q,!d&&!l.isDefaultPrevented()&&(!n._default||!1===n._default.apply(j.ownerDocument,s))&&("click"!==q||!e.nodeName(j,"a"))&&e.acceptData(j)&&g&&j[q]&&("focus"!==q&&"blur"!==q||0!==l.target.offsetWidth)&&
!e.isWindow(j)&&(u=j[g],u&&(j[g]=null),e.event.triggered=q,j[q](),e.event.triggered=c,u&&(j[g]=u)),l.result
}
}else for(m in j=e.cache,j)j[m].events&&j[m].events[q]&&e.event.trigger(l,s,j[m].handle.elem,!0)
}
},dispatch:function(l){
l=e.event.fix(l||b.event);
var s,j,d,f,m,u,g=(e._data(this,"events")||{

})[l.type]||[],n=g.delegateCount,r=aa.call(arguments),q=!l.exclusive&&!l.namespace,p=e.event.special[l.type]||{

},x=[];
r[0]=l;
l.delegateTarget=this;
if(!(p.preDispatch&&!1===p.preDispatch.call(this,l))){
if(n&&
(!l.button||"click"!==l.type))for(j=l.target;
j!=this;
j=j.parentNode||this)if(!0!==j.disabled||"click"!==l.type){
f={

};
m=[];
for(s=0;
s<n;
s++)d=g[s],u=d.selector,f[u]===c&&(f[u]=d.needsContext?0<=e(u,this).index(j):e.find(u,this,null,[j]).length),f[u]&&m.push(d);
m.length&&x.push({
elem:j,matches:m
})
}g.length>n&&x.push({
elem:this,matches:g.slice(n)
});
for(s=0;
s<x.length&&!l.isPropagationStopped();
s++){
f=x[s];
l.currentTarget=f.elem;
for(j=0;
j<f.matches.length&&!l.isImmediatePropagationStopped();
j++)if(d=f.matches[j],
q||!l.namespace&&!d.namespace||l.namespace_re&&l.namespace_re.test(d.namespace))l.data=d.data,l.handleObj=d,d=((e.event.special[d.origType]||{

}).handle||d.handler).apply(f.elem,r),d!==c&&(l.result=d,!1===d&&(l.preventDefault(),l.stopPropagation()))
}return p.postDispatch&&p.postDispatch.call(this,l),l.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,c){
return null==b.which&&(b.which=null!=c.charCode?c.charCode:c.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,s){
var j,e,d,f=s.button,m=s.fromElement;
return null==b.pageX&&null!=s.clientX&&(j=b.target.ownerDocument||B,e=j.documentElement,d=j.body,b.pageX=s.clientX+(e&&e.scrollLeft||d&&d.scrollLeft||0)-(e&&e.clientLeft||
d&&d.clientLeft||0),b.pageY=s.clientY+(e&&e.scrollTop||d&&d.scrollTop||0)-(e&&e.clientTop||d&&d.clientTop||0)),!b.relatedTarget&&m&&(b.relatedTarget=m===b.target?s.toElement:m),!b.which&&f!==c&&(b.which=f&1?1:f&2?3:f&4?2:0),b
}
},fix:function(b){
if(b[e.expando])return b;
var c,j,d=b,f=e.event.fixHooks[b.type]||{

},m=f.props?this.props.concat(f.props):this.props;
b=e.Event(d);
for(c=m.length;
c;
)j=m[--c],b[j]=d[j];
return b.target||(b.target=d.srcElement||B),3===b.target.nodeType&&(b.target=b.target.parentNode),
b.metaKey=!!b.metaKey,f.filter?f.filter(b,d):b
},special:{
load:{
noBubble:!0
},focus:{
delegateType:"focusin"
},blur:{
delegateType:"focusout"
},beforeunload:{
setup:function(b,c,j){
e.isWindow(this)&&(this.onbeforeunload=j)
},teardown:function(b,c){
this.onbeforeunload===c&&(this.onbeforeunload=null)
}
}
},simulate:function(b,c,j,d){
b=e.extend(new e.Event,j,{
type:b,isSimulated:!0,originalEvent:{

}
});
d?e.event.trigger(b,null,c):e.event.dispatch.call(c,b);
b.isDefaultPrevented()&&j.preventDefault()
}
};
e.event.handle=
e.event.dispatch;
e.removeEvent=B.removeEventListener?function(b,c,j){
b.removeEventListener&&b.removeEventListener(c,j,!1)
}:function(b,c,j){
c="on"+c;
b.detachEvent&&("undefined"==typeof b[c]&&(b[c]=null),b.detachEvent(c,j))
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
var l,d=b.relatedTarget,f=b.handleObj;
if(!d||d!==this&&!e.contains(this,d))b.type=f.origType,l=f.handler.apply(this,arguments),b.type=c;
return l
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
var j=0,d=function(b){
e.event.simulate(c,b.target,e.event.fix(b),!0)
};
e.event.special[c]=
{
setup:function(){
0===j++&&B.addEventListener(b,d,!0)
},teardown:function(){
0===--j&&B.removeEventListener(b,d,!0)
}
}
});
e.fn.extend({
on:function(b,s,j,d,f){
var m,u;
if("object"==typeof b){
"string"!=typeof s&&(j=j||s,s=c);
for(u in b)this.on(u,s,j,b[u],f);
return this
}null==j&&null==d?(d=s,j=s=c):null==d&&("string"==typeof s?(d=j,j=c):(d=j,j=s,s=c));
if(!1===d)d=g;
else if(!d)return this;
return 1===f&&(m=d,d=function(b){
return e().off(b),m.apply(this,arguments)
},d.guid=m.guid||(m.guid=e.guid++)),this.each(function(){
e.event.add(this,
b,d,j,s)
})
},one:function(b,c,j,e){
return this.on(b,c,j,e,1)
},off:function(b,s,j){
var d,f;
if(b&&b.preventDefault&&b.handleObj)return d=b.handleObj,e(b.delegateTarget).off(d.namespace?d.origType+"."+d.namespace:d.origType,d.selector,d.handler),this;
if("object"==typeof b){
for(f in b)this.off(f,s,b[f]);
return this
}if(!1===s||"function"==typeof s)j=s,s=c;
return!1===j&&(j=g),this.each(function(){
e.event.remove(this,b,j,s)
})
},bind:function(b,c,j){
return this.on(b,null,c,j)
},unbind:function(b,c){
return this.off(b,
null,c)
},live:function(b,c,j){
return e(this.context).on(b,this.selector,c,j),this
},die:function(b,c){
return e(this.context).off(b,this.selector||"**",c),this
},delegate:function(b,c,j,e){
return this.on(c,b,j,e)
},undelegate:function(b,c,j){
return 1===arguments.length?this.off(b,"**"):this.off(c,b||"**",j)
},trigger:function(b,c){
return this.each(function(){
e.event.trigger(b,c,this)
})
},triggerHandler:function(b,c){
if(this[0])return e.event.trigger(b,c,this[0],!0)
},toggle:function(b){
var c=arguments,j=
b.guid||e.guid++,d=0,f=function(j){
var f=(e._data(this,"lastToggle"+b.guid)||0)%d;
return e._data(this,"lastToggle"+b.guid,f+1),j.preventDefault(),c[f].apply(this,arguments)||!1
};
for(f.guid=j;
d<c.length;
)c[d++].guid=j;
return this.click(f)
},hover:function(b,c){
return this.mouseenter(b).mouseleave(c||b)
}
});
e.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),
function(b,c){
e.fn[c]=function(b,l){
return null==l&&(l=b,b=null),0<arguments.length?this.on(c,null,b,l):this.trigger(c)
};
Tc.test(c)&&(e.event.fixHooks[c]=e.event.keyHooks);
Uc.test(c)&&(e.event.fixHooks[c]=e.event.mouseHooks)
});
var Vc=b,D=function(b,c,j,e){
j=j||[];
c=c||X;
var d,f,m,g,n=c.nodeType;
if(!b||"string"!=typeof b)return j;
if(1!==n&&9!==n)return[];
m=Ka(c);
if(!m&&!e&&(d=Wc.exec(b)))if(g=d[1])if(9===n){
f=c.getElementById(g);
if(!f||!f.parentNode)return j;
if(f.id===g)return j.push(f),j
}else{
if(c.ownerDocument&&
(f=c.ownerDocument.getElementById(g))&&Sb(c,f)&&f.id===g)return j.push(f),j
}else{
if(d[2])return oa.apply(j,pa.call(c.getElementsByTagName(b),0)),j;
if((g=d[3])&&Tb&&c.getElementsByClassName)return oa.apply(j,pa.call(c.getElementsByClassName(g),0)),j
}return eb(b.replace(La,"$1"),c,j,e,m)
},va=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===b
}
},Ub=function(b){
return function(c){
var j=c.nodeName.toLowerCase();
return("input"===j||"button"===j)&&c.type===b
}
},ia=function(b){
return Y(function(c){
return c=
+c,Y(function(j,e){
for(var d,f=b([],j.length,c),m=f.length;
m--;
)j[d=f[m]]&&(j[d]=!(e[d]=j[d]))
})
})
},Ma=function(b,c,j){
if(b===c)return j;
for(b=b.nextSibling;
b;
){
if(b===c)return-1;
b=b.nextSibling
}return 1
},Oa=function(b,c){
var j,e,d,f,m,g,n;
if(m=Vb[G][b])return c?0:m.slice(0);
m=b;
g=[];
for(n=L.preFilter;
m;
){
if(!j||(e=Xc.exec(m)))e&&(m=m.slice(e[0].length)),g.push(d=[]);
j=!1;
if(e=Yc.exec(m))d.push(j=new Wb(e.shift())),m=m.slice(j.length),j.type=e[0].replace(La," ");
for(f in L.filter)(e=Na[f].exec(m))&&
(!n[f]||(e=n[f](e,X,!0)))&&(d.push(j=new Wb(e.shift())),m=m.slice(j.length),j.type=f,j.matches=e);
if(!j)break
}return c?m.length:m?D.error(b):Vb(b,g).slice(0)
},gb=function(b,c,j){
var e=c.dir,d=j&&"parentNode"===c.dir,f=Zc++;
return c.first?function(c,j,s){
for(;
c=c[e];
)if(d||1===c.nodeType)return b(c,j,s)
}:function(c,j,s){
if(s)for(;
c=c[e];
){
if((d||1===c.nodeType)&&b(c,j,s))return c
}else for(var m,g=wa+" "+f+" ",n=g+fb;
c=c[e];
)if(d||1===c.nodeType){
if((m=c[G])===n)return c.sizset;
if("string"==typeof m&&
0===m.indexOf(g)){
if(c.sizset)return c
}else{
c[G]=n;
if(b(c,j,s))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},hb=function(b){
return 1<b.length?function(c,j,e){
for(var d=b.length;
d--;
)if(!b[d](c,j,e))return!1;
return!0
}:b[0]
},Pa=function(b,c,j,e,d){
for(var f,m=[],g=0,n=b.length,r=null!=c;
g<n;
g++)if(f=b[g])if(!j||j(f,e,d))m.push(f),r&&c.push(g);
return m
},ib=function(b,c,j,e,d,f){
return e&&!e[G]&&(e=ib(e)),d&&!d[G]&&(d=ib(d,f)),Y(function(f,m,g,n){
if(!f||!d){
var r,A,p=[],q=[],x=m.length;
if(!(A=f)){
A=c||"*";
var z=
g.nodeType?[g]:g,t=[];
r=0;
for(var v=z.length;
r<v;
r++)D(A,z[r],t,f);
A=t
}z=b&&(f||!c)?Pa(A,p,b,g,n):A;
t=j?d||(f?b:x||e)?[]:m:z;
j&&j(z,t,g,n);
if(e){
A=Pa(t,q);
e(A,[],g,n);
for(g=A.length;
g--;
)if(r=A[g])t[q[g]]=!(z[q[g]]=r)
}if(f)for(g=b&&t.length;
g--;
){
if(r=t[g])f[p[g]]=!(m[p[g]]=r)
}else t=Pa(t===m?t.splice(x,t.length):t),d?d(null,m,t,n):oa.apply(m,t)
}
})
},jb=function(b){
var c,j,e,d=b.length,f=L.relative[b[0].type];
j=f||L.relative[" "];
for(var m=f?1:0,g=gb(function(b){
return b===c
},j,!0),n=gb(function(b){
return-1<
Xb.call(c,b)
},j,!0),r=[function(b,l,j){
return!f&&(j||l!==Qa)||((c=l).nodeType?g(b,l,j):n(b,l,j))
}];
m<d;
m++)if(j=L.relative[b[m].type])r=[gb(hb(r),j)];
else{
j=L.filter[b[m].type].apply(null,b[m].matches);
if(j[G]){
for(e=++m;
e<d&&!L.relative[b[e].type];
e++);
return ib(1<m&&hb(r),1<m&&b.slice(0,m-1).join("").replace(La,"$1"),j,m<e&&jb(b.slice(m,e)),e<d&&jb(b=b.slice(e)),e<d&&b.join(""))
}r.push(j)
}return hb(r)
},eb=function(b,c,j,e,d){
var f,m,g,n,r=Oa(b);
if(!e&&1===r.length){
m=r[0]=r[0].slice(0);
if(2<m.length&&
"ID"===(g=m[0]).type&&9===c.nodeType&&!d&&L.relative[m[1].type]){
c=L.find.ID(g.matches[0].replace(ja,""),c,d)[0];
if(!c)return j;
b=b.slice(m.shift().length)
}for(f=Na.POS.test(b)?-1:m.length-1;
0<=f;
f--){
g=m[f];
if(L.relative[n=g.type])break;
if(n=L.find[n])if(e=n(g.matches[0].replace(ja,""),kb.test(m[0].type)&&c.parentNode||c,d)){
m.splice(f,1);
b=e.length&&m.join("");
if(!b)return oa.apply(j,pa.call(e,0)),j;
break
}
}
}return lb(b,r)(e,c,d,j,kb.test(b)),j
},Yb=function(){

},fb,mb,L,Ra,Ka,Sb,lb,nb,xa,Qa,Zb=!0,
G=("sizcache"+Math.random()).replace(".",""),Wb=String,X=Vc.document,W=X.documentElement,wa=0,Zc=0,$c=[].pop,oa=[].push,pa=[].slice,Xb=[].indexOf||function(b){
for(var c=0,j=this.length;
c<j;
c++)if(this[c]===b)return c;
return-1
},Y=function(b,c){
return b[G]=null==c||c,b
},ob=function(){
var b={

},c=[];
return Y(function(j,e){
return c.push(j)>L.cacheLength&&delete b[c.shift()],b[j]=e
},b)
},$b=ob(),Vb=ob(),ac=ob(),bc="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",pb=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+bc+")|[^:]|\\\\.)*|.*))\\)|)",La=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Xc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,Yc=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,ad=RegExp(pb),Wc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,kb=/[\x20\t\r\n\f]*[+~]/,bd=/h\d/i,cd=/input|select|textarea|button/i,ja=/\\(?!\\)/g,
Na={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+bc),PSEUDO:RegExp("^"+pb),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
"i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)","i")
},ca=function(b){
var c=X.createElement("div");
try{
return b(c)
}catch(j){
return!1
}finally{

}
},dd=ca(function(b){
return b.appendChild(X.createComment("")),!b.getElementsByTagName("*").length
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
b.id=G+0;
b.innerHTML="<a name='"+G+"'></a><div name='"+G+"'></div>";
W.insertBefore(b,W.firstChild);
var c=X.getElementsByName&&
X.getElementsByName(G).length===2+X.getElementsByName(G+0).length;
return mb=!X.getElementById(G),W.removeChild(b),c
});
try{
pa.call(W.childNodes,0)[0].nodeType
}catch(Qd){
pa=function(b){
for(var c,j=[];
c=this[b];
b++)j.push(c);
return j
}
}D.matches=function(b,c){
return D(b,null,null,c)
};
D.matchesSelector=function(b,c){
return 0<D(c,null,null,[b]).length
};
Ra=D.getText=function(b){
var c,j="",e=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)j+=Ra(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[e];
e++)j+=Ra(c);
return j
};
Ka=D.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Sb=D.contains=W.contains?function(b,c){
var j=9===b.nodeType?b.documentElement:b,e=c&&c.parentNode;
return b===e||!(!e||!(1===e.nodeType&&j.contains&&j.contains(e)))
}:W.compareDocumentPosition?function(b,c){
return c&&!!(b.compareDocumentPosition(c)&16)
}:function(b,c){
for(;
c=c.parentNode;
)if(c===b)return!0;

return!1
};
D.attr=function(b,c){
var j,e=Ka(b);
return e||(c=c.toLowerCase()),(j=L.attrHandle[c])?j(b):e||fd?b.getAttribute(c):(j=b.getAttributeNode(c),j?"boolean"==typeof b[c]?b[c]?c:null:j.specified?j.value:null:null)
};
L=D.selectors={
cacheLength:50,createPseudo:Y,match:Na,attrHandle:ed?{

}:{
href:function(b){
return b.getAttribute("href",2)
},type:function(b){
return b.getAttribute("type")
}
},find:{
ID:mb?function(b,c,j){
if("undefined"!==typeof c.getElementById&&!j)return(b=c.getElementById(b))&&b.parentNode?
[b]:[]
}:function(b,c,j){
if("undefined"!==typeof c.getElementById&&!j)return(c=c.getElementById(b))?c.id===b||"undefined"!==typeof c.getAttributeNode&&c.getAttributeNode("id").value===b?[c]:void 0:[]
},TAG:dd?function(b,c){
if("undefined"!==typeof c.getElementsByTagName)return c.getElementsByTagName(b)
}:function(b,c){
var j=c.getElementsByTagName(b);
if("*"===b){
for(var e,d=[],f=0;
e=j[f];
f++)1===e.nodeType&&d.push(e);
return d
}return j
},NAME:gd&&function(b,c){
if("undefined"!==typeof c.getElementsByName)return c.getElementsByName(name)
},
CLASS:Tb&&function(b,c,j){
if("undefined"!==typeof c.getElementsByClassName&&!j)return c.getElementsByClassName(b)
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
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||D.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&D.error(b[0]),b
},PSEUDO:function(b){
var c,j;
if(Na.CHILD.test(b[0]))return null;
if(b[3])b[2]=b[3];
else if(c=b[4])ad.test(c)&&(j=Oa(c,!0))&&(j=c.indexOf(")",c.length-j)-c.length)&&(c=c.slice(0,j),b[0]=b[0].slice(0,j)),b[2]=c;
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
var c=$b[G][b];
return c||(c=$b(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
return c.test(b.className||"undefined"!==typeof b.getAttribute&&b.getAttribute("class")||"")
}
},ATTR:function(b,c,j){
return function(e){
e=D.attr(e,b);
return null==e?"!="===c:c?(e+="","="===
c?e===j:"!="===c?e!==j:"^="===c?j&&0===e.indexOf(j):"*="===c?j&&-1<e.indexOf(j):"$="===c?j&&e.substr(e.length-j.length)===j:"~="===c?-1<(" "+e+" ").indexOf(j):"|="===c?e===j||e.substr(0,j.length+1)===j+"-":!1):!0
}
},CHILD:function(b,c,e,d){
return"nth"===b?function(b){
var c,l;
c=b.parentNode;
if(1===e&&0===d)return!0;
if(c){
l=0;
for(c=c.firstChild;
c&&!(1===c.nodeType&&(l++,b===c));
c=c.nextSibling);

}return l-=d,l===e||0===l%e&&0<=l/e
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
var e,d=L.pseudos[b]||L.setFilters[b.toLowerCase()]||D.error("unsupported pseudo: "+b);
return d[G]?d(c):1<d.length?(e=[b,b,"",c],L.setFilters.hasOwnProperty(b.toLowerCase())?Y(function(b,l){
for(var e,j=d(b,c),f=j.length;
f--;
)e=Xb.call(b,j[f]),b[e]=!(l[e]=j[f])
}):function(b){
return d(b,0,e)
}):d
}
},pseudos:{
not:Y(function(b){
var c=[],e=[],d=lb(b.replace(La,"$1"));

return d[G]?Y(function(b,c,l,e){
e=d(b,null,e,[]);
for(var j=b.length;
j--;
)if(l=e[j])b[j]=!(c[j]=l)
}):function(b,l,f){
return c[0]=b,d(c,null,f,e),!e.pop()
}
}),has:Y(function(b){
return function(c){
return 0<D(b,c).length
}
}),contains:Y(function(b){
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
return!L.pseudos.empty(b)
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
nb=W.compareDocumentPosition?function(b,c){
return b===c?(xa=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return xa=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var e,d,f=[],m=[];
e=b.parentNode;
d=c.parentNode;
var g=e;
if(e===d)return Ma(b,c);
if(!e)return-1;
if(!d)return 1;
for(;
g;
)f.unshift(g),g=g.parentNode;
for(g=d;
g;
)m.unshift(g),g=g.parentNode;
e=f.length;
d=m.length;
for(g=0;
g<e&&g<d;
g++)if(f[g]!==m[g])return Ma(f[g],m[g]);
return g===e?Ma(b,m[g],-1):Ma(f[g],c,1)
};
[0,0].sort(nb);
Zb=!xa;
D.uniqueSort=function(b){
var c,e=1;
xa=Zb;
b.sort(nb);
if(xa)for(;
c=b[e];
e++)c===b[e-1]&&b.splice(e--,1);

return b
};
D.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
lb=D.compile=function(b,c){
var e,d=[],f=[],m=ac[G][b];
if(!m){
c||(c=Oa(b));
for(e=c.length;
e--;
)m=jb(c[e]),m[G]?d.push(m):f.push(m);
var g=0<d.length,n=0<f.length,r=function(b,c,l,e,j){
var m,s,p=[],q=0,A="0",x=b&&[],z=null!=j,t=Qa,v=b||n&&L.find.TAG("*",j&&c.parentNode||c),y=wa+=null==t?1:Math.E;
for(z&&(Qa=c!==X&&c,fb=r.el);
null!=(j=v[A]);
A++){
if(n&&j){
for(m=0;
s=f[m];
m++)if(s(j,c,l)){
e.push(j);
break
}z&&(wa=y,fb=
++r.el)
}g&&((j=!s&&j)&&q--,b&&x.push(j))
}q+=A;
if(g&&A!==q){
for(m=0;
s=d[m];
m++)s(x,p,c,l);
if(b){
if(0<q)for(;
A--;
)!x[A]&&!p[A]&&(p[A]=$c.call(e));
p=Pa(p)
}oa.apply(e,p);
z&&!b&&0<p.length&&1<q+d.length&&D.uniqueSort(e)
}return z&&(wa=y,Qa=t),x
};
e=(r.el=0,g?Y(r):r);
m=ac(b,e)
}return m
};
if(X.querySelectorAll){
var cc,hd=eb,id=/'|\\/g,jd=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,Z=[":focus"],Sa=[":active",":focus"],Ta=W.matchesSelector||W.mozMatchesSelector||W.webkitMatchesSelector||W.oMatchesSelector||
W.msMatchesSelector;
ca(function(b){
b.innerHTML="<select><option selected=''></option></select>";
b.querySelectorAll("[selected]").length||Z.push("\\[[\\x20\\t\\r\\n\\f]*(?:checked|disabled|ismap|multiple|readonly|selected|value)");
b.querySelectorAll(":checked").length||Z.push(":checked")
});
ca(function(b){
b.innerHTML="<p test=''></p>";
b.querySelectorAll("[test^='']").length&&Z.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:\"\"|'')");
b.innerHTML="<input type='hidden'/>";
b.querySelectorAll(":enabled").length||Z.push(":enabled",
":disabled")
});
Z=RegExp(Z.join("|"));
eb=function(b,c,e,d,f){
if(!d&&!f&&(!Z||!Z.test(b))){
var m,g,n=!0,r=G;
g=c;
m=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
m=Oa(b);
(n=c.getAttribute("id"))?r=n.replace(id,"\\$&"):c.setAttribute("id",r);
r="[id='"+r+"'] ";
for(g=m.length;
g--;
)m[g]=r+m[g].join("");
g=kb.test(b)&&c.parentNode||c;
m=m.join(",")
}if(m)try{
return oa.apply(e,pa.call(g.querySelectorAll(m),0)),e
}catch(p){

}finally{
n||c.removeAttribute("id")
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
}),Sa=RegExp(Sa.join("|")),D.matchesSelector=function(b,c){
c=c.replace(jd,"='$1']");
if(!Ka(b)&&!Sa.test(c)&&(!Z||!Z.test(c)))try{
var e=Ta.call(b,c);
if(e||cc||b.document&&11!==b.document.nodeType)return e
}catch(d){

}return 0<D(c,null,null,[b]).length
})
}L.pseudos.nth=L.pseudos.eq;
L.filters=Yb.prototype=L.pseudos;
L.setFilters=new Yb;
D.attr=e.attr;
e.find=D;
e.expr=D.selectors;
e.expr[":"]=e.expr.pseudos;
e.unique=
D.uniqueSort;
e.text=D.getText;
e.isXMLDoc=D.isXML;
e.contains=D.contains;
var kd=/Until$/,ld=/^(?:parents|prev(?:Until|All))/,uc=/^.[^:#\[\.,]*$/,dc=e.expr.match.needsContext,md={
children:!0,contents:!0,next:!0,prev:!0
};
e.fn.extend({
find:function(b){
var c,d,f,m,g,n,r=this;
if("string"!=typeof b)return e(b).filter(function(){
c=0;
for(d=r.length;
c<d;
c++)if(e.contains(r[c],this))return!0
});
n=this.pushStack("","find",b);
c=0;
for(d=this.length;
c<d;
c++)if(f=n.length,e.find(b,this[c],n),0<c)for(m=f;
m<n.length;
m++)for(g=
0;
g<f;
g++)if(n[g]===n[m]){
n.splice(m--,1);
break
}return n
},has:function(b){
var c,d=e(b,this),f=d.length;
return this.filter(function(){
for(c=0;
c<f;
c++)if(e.contains(this,d[c]))return!0
})
},not:function(b){
return this.pushStack(q(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(q(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?dc.test(b)?0<=e(b,this.context).index(this[0]):0<e.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,f=0,m=this.length,
g=[],n=dc.test(b)||"string"!=typeof b?e(b,c||this.context):0;
f<m;
f++)for(d=this[f];
d&&d.ownerDocument&&d!==c&&11!==d.nodeType;
){
if(n?-1<n.index(d):e.find.matchesSelector(d,b)){
g.push(d);
break
}d=d.parentNode
}return g=1<g.length?e.unique(g):g,this.pushStack(g,"closest",b)
},index:function(b){
return b?"string"==typeof b?e.inArray(this[0],e(b)):e.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var d="string"==typeof b?e(b,c):e.makeArray(b&&b.nodeType?
[b]:b),f=e.merge(this.get(),d);
return this.pushStack(v(d[0])||v(f[0])?f:e.unique(f))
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
return y(b,"nextSibling")
},prev:function(b){
return y(b,"previousSibling")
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
(f=d),f&&"string"==typeof f&&(m=e.filter(f,m)),m=1<this.length&&!md[b]?e.unique(m):m,1<this.length&&ld.test(b)&&(m=m.reverse()),this.pushStack(m,b,aa.call(arguments).join(","))
}
});
e.extend({
filter:function(b,c,d){
return d&&(b=":not("+b+")"),1===c.length?e.find.matchesSelector(c[0],b)?[c[0]]:[]:e.find.matches(b,c)
},dir:function(b,d,j){
var f=[];
for(b=b[d];
b&&9!==b.nodeType&&(j===c||1!==b.nodeType||!e(b).is(j));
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
}>\s*$/g,V={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},hc=x(B),sb=hc.appendChild(B.createElement("div"));
V.optgroup=
V.option;
V.tbody=V.tfoot=V.colgroup=V.caption=V.thead;
V.th=V.td;
e.support.htmlSerialize||(V._default=[1,"X<div>","</div>"]);
e.fn.extend({
text:function(b){
return e.access(this,function(b){
return b===c?e.text(this):this.empty().append((this[0]&&this[0].ownerDocument||B).createTextNode(b))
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
if(!v(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this)
});
if(arguments.length){
var b=e.clean(arguments);
return this.pushStack(e.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!v(this[0]))return this.domManip(arguments,!1,function(b){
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
var l=this[0]||{

},d=0,f=this.length;
if(b===c)return 1===l.nodeType?l.innerHTML.replace(nd,""):c;
if("string"==typeof b&&!qd.test(b)&&(e.support.htmlSerialize||!rb.test(b))&&(e.support.leadingWhitespace||!qb.test(b))&&
!V[(fc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(ec,"<$1></$2>");
try{
for(;
d<f;
d++)l=this[d]||{

},1===l.nodeType&&(e.cleanData(l.getElementsByTagName("*")),l.innerHTML=b);
l=0
}catch(m){

}
}l&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return v(this[0])?this.length?this.pushStack(e(e.isFunction(b)?b():b),"replaceWith",b):this:e.isFunction(b)?this.each(function(c){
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
},domManip:function(b,d,j){
b=[].concat.apply([],b);
var f,m,g,n=0,r=b[0],p=[],q=this.length;
if(!e.support.checkClone&&1<q&&"string"==typeof r&&gc.test(r))return this.each(function(){
e(this).domManip(b,d,j)
});
if(e.isFunction(r))return this.each(function(f){
var m=e(this);
b[0]=r.call(this,f,d?m.html():c);
m.domManip(b,d,j)
});
if(this[0]){
f=e.buildFragment(b,this,p);
g=f.fragment;

m=g.firstChild;
1===g.childNodes.length&&(g=m);
if(m){
d=d&&e.nodeName(m,"tr");
for(f=f.cacheable||q-1;
n<q;
n++)j.call(d&&e.nodeName(this[n],"table")?this[n].getElementsByTagName("tbody")[0]||this[n].appendChild(this[n].ownerDocument.createElement("tbody")):this[n],n===f?g:e.clone(g,!0,!0))
}g=m=null;
p.length&&e.each(p,function(b,c){
c.src?e.ajax?e.ajax({
url:c.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):e.error("no ajax"):e.globalEval((c.text||c.textContent||c.innerHTML||"").replace(td,
""));
c.parentNode&&c.parentNode.removeChild(c)
})
}return this
}
});
e.buildFragment=function(b,d,j){
var f,m,g,n=b[0];
return d=d||B,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof n&&512>n.length&&d===B&&"<"===n.charAt(0)&&!rd.test(n)&&(e.support.checkClone||!gc.test(n))&&(e.support.html5Clone||!rb.test(n))&&(m=!0,f=e.fragments[n],g=f!==c),f||(f=d.createDocumentFragment(),e.clean(b,d,f,j),m&&(e.fragments[n]=g&&f)),{
fragment:f,cacheable:m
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
var n=d.length;
f=1===this.length&&this[0].parentNode;
if((null==f||f&&11===f.nodeType&&1===f.childNodes.length)&&1===n)return d[c](this[0]),this;
for(;
m<n;
m++)f=(0<m?this.clone(!0):this).get(),e(d[m])[c](f),g=g.concat(f);
return this.pushStack(g,b,d.selector)
}
});
e.extend({
clone:function(b,c,d){
var f,g,r,u;
e.support.html5Clone||e.isXMLDoc(b)||!rb.test("<"+b.nodeName+
">")?u=b.cloneNode(!0):(sb.innerHTML=b.outerHTML,sb.removeChild(u=sb.firstChild));
if((!e.support.noCloneEvent||!e.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!e.isXMLDoc(b)){
m(b,u);
f=n(b);
g=n(u);
for(r=0;
f[r];
++r)g[r]&&m(f[r],g[r])
}if(c&&(t(b,u),d)){
f=n(b);
g=n(u);
for(r=0;
f[r];
++r)t(f[r],g[r])
}return u
},clean:function(b,c,d,f){
var m,g,n,p,q,z,t,v=c===B&&hc,y=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=B;
for(m=0;
null!=(n=b[m]);
m++)if("number"==typeof n&&(n+=""),n){
if("string"==
typeof n)if(pd.test(n)){
v=v||x(c);
z=c.createElement("div");
v.appendChild(z);
n=n.replace(ec,"<$1></$2>");
g=(fc.exec(n)||["",""])[1].toLowerCase();
p=V[g]||V._default;
q=p[0];
for(z.innerHTML=p[1]+n+p[2];
q--;
)z=z.lastChild;
if(!e.support.tbody){
q=od.test(n);
p="table"===g&&!q?z.firstChild&&z.firstChild.childNodes:"<table>"===p[1]&&!q?z.childNodes:[];
for(g=p.length-1;
0<=g;
--g)e.nodeName(p[g],"tbody")&&!p[g].childNodes.length&&p[g].parentNode.removeChild(p[g])
}!e.support.leadingWhitespace&&qb.test(n)&&z.insertBefore(c.createTextNode(qb.exec(n)[0]),
z.firstChild);
n=z.childNodes;
z.parentNode.removeChild(z)
}else n=c.createTextNode(n);
n.nodeType?y.push(n):e.merge(y,n)
}z&&(n=z=v=null);
if(!e.support.appendChecked)for(m=0;
null!=(n=y[m]);
m++)e.nodeName(n,"input")?r(n):"undefined"!=typeof n.getElementsByTagName&&e.grep(n.getElementsByTagName("input"),r);
if(d){
b=function(b){
if(!b.type||sd.test(b.type))return f?f.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(m=0;
null!=(n=y[m]);
m++)if(!e.nodeName(n,"script")||!b(n))d.appendChild(n),
"undefined"!=typeof n.getElementsByTagName&&(t=e.grep(e.merge([],n.getElementsByTagName("script")),b),y.splice.apply(y,[m+1,0].concat(t)),m+=t.length)
}return y
},cleanData:function(b,c){
for(var d,f,m,g,n=0,r=e.expando,p=e.cache,q=e.support.deleteExpando,z=e.event.special;
null!=(m=b[n]);
n++)if(c||e.acceptData(m))if(d=(f=m[r])&&p[f]){
if(d.events)for(g in d.events)z[g]?e.event.remove(m,g):e.removeEvent(m,g,d.handle);
p[f]&&(delete p[f],q?delete m[r]:m.removeAttribute?m.removeAttribute(r):m[r]=null,e.deletedIds.push(f))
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
var c=b(B);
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
return e.access(this,function(b,d,l){
return l!==c?e.style(b,d,l):e.css(b,d)
},b,d,1<arguments.length)
},show:function(){
return K(this,!0)
},hide:function(){
return K(this)
},toggle:function(b,c){
var d="boolean"==typeof b;
return e.isFunction(b)&&e.isFunction(c)?zd.apply(this,arguments):this.each(function(){
(d?b:N(this))?e(this).show():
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
},style:function(b,d,j,f){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var m,g,n,r=e.camelCase(d),p=b.style;
d=e.cssProps[r]||(e.cssProps[r]=z(p,r));
n=e.cssHooks[d]||e.cssHooks[r];
if(j===c)return n&&"get"in n&&(m=n.get(b,
!1,f))!==c?m:p[d];
g=typeof j;
"string"===g&&(m=xd.exec(j))&&(j=(m[1]+1)*m[2]+parseFloat(e.css(b,d)),g="number");
if(!(null==j||"number"===g&&isNaN(j)))if("number"===g&&!e.cssNumber[r]&&(j+="px"),!n||!("set"in n)||(j=n.set(b,j,f))!==c)try{
p[d]=j
}catch(q){

}
}
},css:function(b,d,j,f){
var m,g,n,r=e.camelCase(d);
return d=e.cssProps[r]||(e.cssProps[r]=z(b.style,r)),n=e.cssHooks[d]||e.cssHooks[r],n&&"get"in n&&(m=n.get(b,!0,f)),m===c&&(m=Q(b,d)),"normal"===m&&d in jc&&(m=jc[d]),j||f!==c?(g=parseFloat(m),j||
e.isNumeric(g)?g||0:m):m
},swap:function(b,c,e){
var d,f={

};
for(d in c)f[d]=b.style[d],b.style[d]=c[d];
e=e.call(b);
for(d in c)b.style[d]=f[d];
return e
}
});
b.getComputedStyle?Q=function(c,d){
var j,f,m,g,n=b.getComputedStyle(c,null),r=c.style;
return n&&(j=n[d],""===j&&!e.contains(c.ownerDocument,c)&&(j=e.style(c,d)),ya.test(j)&&ic.test(d)&&(f=r.width,m=r.minWidth,g=r.maxWidth,r.minWidth=r.maxWidth=r.width=j,j=n.width,r.width=f,r.minWidth=m,r.maxWidth=g)),j
}:B.documentElement.currentStyle&&(Q=function(b,
c){
var e,d,f=b.currentStyle&&b.currentStyle[c],m=b.style;
return null==f&&m&&m[c]&&(f=m[c]),ya.test(f)&&!vd.test(c)&&(e=m.left,d=b.runtimeStyle&&b.runtimeStyle.left,d&&(b.runtimeStyle.left=b.currentStyle.left),m.left="fontSize"===c?"1em":f,f=m.pixelLeft+"px",m.left=e,d&&(b.runtimeStyle.left=d)),""===f?"auto":f
});
e.each(["height","width"],function(b,c){
e.cssHooks[c]={
get:function(b,d,l){
if(d)return 0===b.offsetWidth&&wd.test(Q(b,"display"))?e.swap(b,yd,function(){
return F(b,c,l)
}):F(b,c,l)
},set:function(b,
d,l){
return I(b,d,l?Xa(b,c,l,e.support.boxSizing&&"border-box"===e.css(b,"boxSizing")):0)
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
var l=Q(b,c);
return ya.test(l)?e(b).position()[c]+"px":l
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
expand:function(e){
var d="string"==typeof e?e.split(" "):[e],f={

};
for(e=0;
4>e;
e++)f[b+ea[e]+c]=d[e]||d[e-2]||d[0];
return f
}
};
ic.test(b)||(e.cssHooks[b+c].set=I)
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
else for(f in b)M(f,b[f],d,g);
return m.join("&").replace(Ad,"+")
};
var qa,ka,Dd=/#.*$/,Ed=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Fd=/^(?:GET|HEAD)$/,Gd=/^\/\//,lc=/\?/,Hd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Id=/([?&])_=[^&]*/,mc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,nc=e.fn.load,Za={

},oc={

},pc=["*/"]+["*"];
try{
ka=yc.href
}catch(Rd){
ka=B.createElement("a"),ka.href="",ka=ka.href
}qa=mc.exec(ka.toLowerCase())||[];
e.fn.load=function(b,d,f){
if("string"!=typeof b&&nc)return nc.apply(this,arguments);
if(!this.length)return this;
var m,g,n,r=this,p=b.indexOf(" ");
return 0<=p&&(m=b.slice(p,b.length),b=b.slice(0,p)),e.isFunction(d)?(f=d,d=c):d&&"object"==typeof d&&(g="POST"),e.ajax({
url:b,type:g,dataType:"html",
data:d,complete:function(b,c){
f&&r.each(f,n||[b.responseText,c,b])
}
}).done(function(b){
n=arguments;
r.html(m?e("<div>").append(b.replace(Hd,"")).find(m):b)
}),this
};
e.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
e.fn[c]=function(b){
return this.on(c,b)
}
});
e.each(["get","post"],function(b,d){
e[d]=function(b,l,f,m){
return e.isFunction(l)&&(m=m||f,f=l,l=c),e.ajax({
type:d,url:b,data:l,success:f,dataType:m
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
function f(b,d,l,j){
var n,s,q,x,A,K=d;
if(2!==F){
F=2;
p&&clearTimeout(p);
r=c;
g=j||"";
H.readyState=0<b?4:0;
if(l){
x=t;
j=H;
var U,R,D,J,L=x.contents,M=x.dataTypes,P=x.responseFields;
for(R in P)R in l&&(j[P[R]]=l[R]);
for(;
"*"===M[0];
)M.shift(),
U===c&&(U=x.mimeType||j.getResponseHeader("content-type"));
if(U)for(R in L)if(L[R]&&L[R].test(U)){
M.unshift(R);
break
}if(M[0]in l)D=M[0];
else{
for(R in l){
if(!M[0]||x.converters[R+" "+M[0]]){
D=R;
break
}J||(J=R)
}D=D||J
}x=l=D?(D!==M[0]&&M.unshift(D),l[D]):void 0
}if(200<=b&&300>b||304===b)if(t.ifModified&&(A=H.getResponseHeader("Last-Modified"),A&&(e.lastModified[m]=A),A=H.getResponseHeader("Etag"),A&&(e.etag[m]=A)),304===b)K="notmodified",n=!0;
else{
var G;
a:{
n=t;
s=x;
var O,K=n.dataTypes.slice();
l=K[0];
U=
{

};
R=0;
n.dataFilter&&(s=n.dataFilter(s,n.dataType));
if(K[1])for(G in n.converters)U[G.toLowerCase()]=n.converters[G];
for(;
q=K[++R];
)if("*"!==q){
if("*"!==l&&l!==q){
G=U[l+" "+q]||U["* "+q];
if(!G)for(O in U)if(A=O.split(" "),A[1]===q&&(G=U[l+" "+A[0]]||U["* "+A[0]])){
!0===G?G=U[O]:!0!==U[O]&&(q=A[0],K.splice(R--,0,q));
break
}if(!0!==G)if(G&&n["throws"])s=G(s);
else try{
s=G(s)
}catch(Q){
G={
state:"parsererror",error:G?Q:"No conversion from "+l+" to "+q
};
break a
}
}l=q
}G={
state:"success",data:s
}
}n=G;
K=n.state;

s=n.data;
q=n.error;
n=!q
}else if(q=K,!K||b)K="error",0>b&&(b=0);
H.status=b;
H.statusText=(d||K)+"";
n?N.resolveWith(v,[s,K,H]):N.rejectWith(v,[H,K,q]);
H.statusCode(I);
I=c;
z&&y.trigger("ajax"+(n?"Success":"Error"),[H,t,n?s:q]);
B.fireWith(v,[H,K]);
z&&(y.trigger("ajaxComplete",[H,t]),--e.active||e.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var m,g,n,r,p,q,z,x,t=e.ajaxSetup({

},d),v=t.context||t,y=v!==t&&(v.nodeType||v instanceof e)?e(v):e.event,N=e.Deferred(),B=e.Callbacks("once memory"),
I=t.statusCode||{

},K={

},D={

},F=0,J="canceled",H={
readyState:0,setRequestHeader:function(b,c){
if(!F){
var d=b.toLowerCase();
b=D[d]=D[d]||b;
K[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===F?g:null
},getResponseHeader:function(b){
var d;
if(2===F){
if(!n)for(n={

};
d=Ed.exec(g);
)n[d[1].toLowerCase()]=d[2];
d=n[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return F||(t.mimeType=b),this
},abort:function(b){
return b=b||J,r&&r.abort(b),f(0,b),this
}
};
N.promise(H);
H.success=H.done;

H.error=H.fail;
H.complete=B.add;
H.statusCode=function(b){
if(b){
var c;
if(2>F)for(c in b)I[c]=[I[c],b[c]];
else c=b[H.status],H.always(c)
}return this
};
t.url=((b||t.url)+"").replace(Dd,"").replace(Gd,qa[1]+"//");
t.dataTypes=e.trim(t.dataType||"*").toLowerCase().split(fa);
null==t.crossDomain&&(q=mc.exec(t.url.toLowerCase())||!1,t.crossDomain=q&&q.join(":")+(q[3]?"":"http:"===q[1]?80:443)!==qa.join(":")+(qa[3]?"":"http:"===qa[1]?80:443));
t.data&&t.processData&&"string"!=typeof t.data&&(t.data=e.param(t.data,
t.traditional));
na(Za,t,d,H);
if(2===F)return H;
z=t.global;
t.type=t.type.toUpperCase();
t.hasContent=!Fd.test(t.type);
z&&0===e.active++&&e.event.trigger("ajaxStart");
if(!t.hasContent&&(t.data&&(t.url+=(lc.test(t.url)?"&":"?")+t.data,delete t.data),m=t.url,!1===t.cache)){
q=e.now();
var L=t.url.replace(Id,"$1_="+q);
t.url=L+(L===t.url?(lc.test(t.url)?"&":"?")+"_="+q:"")
}(t.data&&t.hasContent&&!1!==t.contentType||d.contentType)&&H.setRequestHeader("Content-Type",t.contentType);
t.ifModified&&(m=m||t.url,
e.lastModified[m]&&H.setRequestHeader("If-Modified-Since",e.lastModified[m]),e.etag[m]&&H.setRequestHeader("If-None-Match",e.etag[m]));
H.setRequestHeader("Accept",t.dataTypes[0]&&t.accepts[t.dataTypes[0]]?t.accepts[t.dataTypes[0]]+("*"!==t.dataTypes[0]?", "+pc+";
 q=0.01":""):t.accepts["*"]);
for(x in t.headers)H.setRequestHeader(x,t.headers[x]);
if(!t.beforeSend||!1!==t.beforeSend.call(v,H,t)&&2!==F){
J="abort";
for(x in{
success:1,error:1,complete:1
})H[x](t[x]);
if(r=na(oc,t,d,H)){
H.readyState=1;
z&&y.trigger("ajaxSend",
[H,t]);
t.async&&0<t.timeout&&(p=setTimeout(function(){
H.abort("timeout")
},t.timeout));
try{
F=1,r.send(K,f)
}catch(M){
if(2>F)f(-1,M);
else throw M;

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
var g,n,r,q=d.data,p=d.url,t=!1!==d.jsonp,z=t&&Va.test(p),
x=t&&!z&&"string"==typeof q&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Va.test(q);
if("jsonp"===d.dataTypes[0]||z||x)return g=d.jsonpCallback=e.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,n=b[g],z?d.url=p.replace(Va,"$1"+g):x?d.data=q.replace(Va,"$1"+g):t&&(d.url+=(Jd.test(p)?"&":"?")+d.jsonp+"="+g),d.converters["script json"]=function(){
return r||e.error(g+" was not called"),r[0]
},d.dataTypes[0]="json",b[g]=function(){
r=arguments
},m.always(function(){
b[g]=
n;
d[g]&&(d.jsonpCallback=f.jsonpCallback,qc.push(g));
r&&e.isFunction(n)&&n(r[0]);
r=n=c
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
B.head||B.getElementsByTagName("head")[0]||B.documentElement;
return{
send:function(f,m){
d=B.createElement("script");
d.async="async";
b.scriptCharset&&(d.charset=b.scriptCharset);
d.src=b.url;
d.onload=d.onreadystatechange=function(b,l){
if(l||!d.readyState||/loaded|complete/.test(d.readyState))d.onload=d.onreadystatechange=null,e&&d.parentNode&&e.removeChild(d),d=c,l||m(200,"success")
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
var n,r,q=d.xhr();
d.username?q.open(d.type,d.url,d.async,d.username,d.password):q.open(d.type,d.url,d.async);
if(d.xhrFields)for(r in d.xhrFields)q[r]=
d.xhrFields[r];
d.mimeType&&q.overrideMimeType&&q.overrideMimeType(d.mimeType);
!d.crossDomain&&!m["X-Requested-With"]&&(m["X-Requested-With"]="XMLHttpRequest");
try{
for(r in m)q.setRequestHeader(r,m[r])
}catch(p){

}q.send(d.hasContent&&d.data||null);
f=function(b,m){
var j,r,p,t,z;
try{
if(f&&(m||4===q.readyState))if(f=c,n&&(q.onreadystatechange=e.noop,ub&&delete ra[n]),m)4!==q.readyState&&q.abort();
else{
j=q.status;
p=q.getAllResponseHeaders();
t={

};
(z=q.responseXML)&&z.documentElement&&(t.xml=z);
try{
t.text=
q.responseText
}catch(x){

}try{
r=q.statusText
}catch(v){
r=""
}!j&&d.isLocal&&!d.crossDomain?j=t.text?200:404:1223===j&&(j=204)
}
}catch(A){
m||g(-1,A)
}t&&g(j,r,t,p)
};
d.async?4===q.readyState?setTimeout(f,0):(n=++Ld,ub&&(ra||(ra={

},e(b).unload(ub)),ra[n]=f),q.onreadystatechange=f):f()
},abort:function(){
f&&f(0,1)
}
}
}
});
var Aa,Wa,Md=/^(?:toggle|show|hide)$/,Nd=RegExp("^(?:([-+])=|)("+Ea+")([a-z%]*)$","i"),Od=/queueHooks$/,Ba=[function(b,c,d){
var f,m,g,n,r,q,p=this,t=b.style,z={

},x=[],v=b.nodeType&&N(b);
d.queue||
(r=e._queueHooks(b,"fx"),null==r.unqueued&&(r.unqueued=0,q=r.empty.fire,r.empty.fire=function(){
r.unqueued||q()
}),r.unqueued++,p.always(function(){
p.always(function(){
r.unqueued--;
e.queue(b,"fx").length||r.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[t.overflow,t.overflowX,t.overflowY],"inline"===e.css(b,"display")&&"none"===e.css(b,"float")&&(!e.support.inlineBlockNeedsLayout||"inline"===P(b.nodeName)?t.display="inline-block":t.zoom=1));
d.overflow&&(t.overflow="hidden",
e.support.shrinkWrapBlocks||p.done(function(){
t.overflow=d.overflow[0];
t.overflowX=d.overflow[1];
t.overflowY=d.overflow[2]
}));
for(f in c)m=c[f],Md.exec(m)&&(delete c[f],m!==(v?"hide":"show")&&x.push(f));
if(m=x.length){
g=e._data(b,"fxshow")||e._data(b,"fxshow",{

});
v?e(b).show():p.done(function(){
e(b).hide()
});
p.done(function(){
var c;
e.removeData(b,"fxshow",!0);
for(c in z)e.style(b,c,z[c])
});
for(f=0;
f<m;
f++)c=x[f],n=p.createTween(c,v?g[c]:0),z[c]=g[c]||e.style(b,c),c in g||(g[c]=n.start,v&&(n.end=n.start,
n.start="width"===c||"height"===c?1:0))
}
}],ta={
"*":[function(b,c){
var d,f,m=this.createTween(b,c),g=Nd.exec(c),n=m.cur(),r=+n||0,q=1,p=20;
if(g){
d=+g[2];
f=g[3]||(e.cssNumber[b]?"":"px");
if("px"!==f&&r){
r=e.css(m.elem,b,!0)||d||1;
do q=q||".5",r/=q,e.style(m.elem,b,r+f);
while(q!==(q=m.cur()/n)&&1!==q&&--p)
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
return this.filter(N).css("opacity",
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
var c=!0,d=null!=b&&b+"queueHooks",g=e.timers,n=e._data(this);
if(d)n[d]&&n[d].stop&&m(n[d]);
else for(d in n)n[d]&&
n[d].stop&&Od.test(d)&&m(n[d]);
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
var d,f,m,g,n,r,q,p={
top:0,left:0
},t=this[0],z=t&&t.ownerDocument;
if(z)return(f=z.body)===t?e.offset.bodyOffset(t):(d=z.documentElement,e.contains(d,t)?("undefined"!=typeof t.getBoundingClientRect&&(p=t.getBoundingClientRect()),m=Cb(z),g=d.clientTop||f.clientTop||0,n=d.clientLeft||f.clientLeft||0,r=m.pageYOffset||d.scrollTop,q=m.pageXOffset||d.scrollLeft,{
top:p.top+r-g,left:p.left+q-n
}):p)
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
var m=e(b),g=m.offset(),n=e.css(b,"top"),r=e.css(b,"left"),q={

},p={

},t,z;
("absolute"===f||"fixed"===f)&&-1<e.inArray("auto",[n,r])?(p=m.position(),t=p.top,z=p.left):(t=parseFloat(n)||0,z=parseFloat(r)||0);
e.isFunction(c)&&(c=c.call(b,d,g));
null!=
c.top&&(q.top=c.top-g.top+t);
null!=c.left&&(q.left=c.left-g.left+z);
"using"in c?c.using.call(b,q):m.css(q)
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
this.offsetParent||B.body;
b&&!rc.test(b.nodeName)&&"static"===e.css(b,"position");
)b=b.offsetParent;
return b||B.body
})
}
});
e.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,d){
var f=/Y/.test(d);
e.fn[b]=function(m){
return e.access(this,function(b,m,l){
var g=Cb(b);
if(l===c)return g?d in g?g[d]:g.document.documentElement[m]:b[m];
g?g.scrollTo(f?e(g).scrollLeft():l,f?l:e(g).scrollTop()):b[m]=l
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
var n=arguments.length&&(f||"boolean"!=typeof m),r=f||(!0===m||!0===g?"margin":"border");
return e.access(this,function(d,f,m){
var j;
return e.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(j=d.documentElement,Math.max(d.body["scroll"+b],j["scroll"+b],d.body["offset"+b],j["offset"+b],j["client"+b])):m===c?e.css(d,f,m,r):e.style(d,f,m,r)
},d,n?m:c,n,null)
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
ig.ua.mobile||$("#tempdiv").hide();
for(var b=navigator.userAgent.split(" "),
c=null,d=0;
d<b.length;
d++)"Version/"==b[d].substr(0,8)&&(c=b[d]);
b=window.chrome;
-1<navigator.userAgent.indexOf("Chrome")&&null==c?ig.ua.mobile&&null!==b&&void 0!==b&&$(window)&&(c=document.getElementById("scrollDown"),c.src="media/graphics/orientate/scroll_down.png",c.style.height="40%",c.style.width="20%",c.style.backgroundColor="rgba(11,156,49,0.4)",0==window.orientation&&$("#scrollDown").hide(),90==Math.abs(window.orientation)&&(c=document.body.offsetHeight,c<minHeight&&(minHeight=c),c=portraitMode?
document.getElementById("orientate"):document.getElementById("game"),b=document.getElementById("tempdiv"),c=c.clientHeight+b.clientHeight,console.log(c+","+minHeight),c>minHeight?$("#scrollDown").hide():$("#scrollDown").show()),$(window).on("orientationchange",function(){
0==window.orientation&&$("#scrollDown").hide();
Math.abs(window.orientation);
$("#scrollDown").show();
0==window.orientation&&$("#scrollDown").hide()
}),window.addEventListener("resize",function(){
0==window.orientation&&$("#scrollDown").hide();

if(90==Math.abs(window.orientation)){
var b=portraitMode?document.getElementById("orientate"):document.getElementById("game"),c=document.getElementById("tempdiv");
b.clientHeight+c.clientHeight>minHeight?$("#scrollDown").hide():$("#scrollDown").show()
}
})):($("#scrollDown").hide(),$("#tempdiv").hide())
}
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
g++)if(f=c[g].e,c[g].m.length&&"object"===typeof c[g].m)for(var v=0,y=c[g].m.length;
v<y;
v++)if(d=c[g].m[v],""!==b.canPlayType(d)){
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
}catch(q){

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
}var v=function(){
this._volume=1;
this._muted=!1;
this.usingWebAudio=d;
this.noAudio=f;
this._howls=[]
};
v.prototype={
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
var y=new v,v=null;
if(!f)var v=new Audio,q={
mp3:!!v.canPlayType("audio/mpeg;
").replace(/^no$/,""),opus:!!v.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!v.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!v.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,""),m4a:!!(v.canPlayType("audio/x-m4a;
")||v.canPlayType("audio/aac;
")).replace(/^no$/,
""),mp4:!!(v.canPlayType("audio/x-mp4;
")||v.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!v.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,"")
};
var x=function(b){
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
y._howls.push(this);
this.load()
};
x.prototype={
load:function(){
var d=this,g=null;
if(!f){
for(var r=0;
r<d._urls.length;
r++){
var p,x;
if(d._format)p=d._format;
else if(x=d._urls[r].toLowerCase().split("?")[0],p=
(p=x.match(/.+\.([^?]+)(\?|$)/))&&2<=p.length?p:x.match(/data\:audio\/([^?]+);
/))p=p[1];
else{
d.on("loaderror");
return
}if(q[p]){
g=d._urls[r];
break
}
}if(g){
d._src=g;
if(d._webAudio){
var v=g;
if(v in b)d._duration=b[v].duration,t(d);
else{
var I=new XMLHttpRequest;
I.open("GET",v,!0);
I.responseType="arraybuffer";
I.onload=function(){
c.decodeAudioData(I.response,function(c){
c&&(b[v]=c,t(d,c))
},function(){
d.on("loaderror")
})
};
I.onerror=function(){
d._webAudio&&(d._buffer=!0,d._webAudio=!1,d._audioNode=[],delete d._gainNode,
d.load())
};
try{
I.send()
}catch(Xa){
I.onerror()
}
}
}else{
var F=new Audio;
d._audioNode.push(F);
F.src=g;
F._pos=0;
F.preload="auto";
F.volume=y._muted?0:d._volume*y.volume();
b[g]=d;
var P=function(){
d._duration=Math.ceil(10*F.duration)/10;
0===Object.getOwnPropertyNames(d._sprite).length&&(d._sprite={
_default:[0,1E3*d._duration]
});
d._loaded||(d._loaded=!0,d.on("load"));
d._autoplay&&d.play();
F.removeEventListener("canplaythrough",P,!1)
};
F.addEventListener("canplaythrough",P,!1);
F.load()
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
g._inactiveNode(function(q){
q._sprite=d;
var p=0<q._pos?q._pos:g._sprite[d][0]/1E3,t=g._sprite[d][1]/1E3-q._pos,x=!(!g._loop&&!g._sprite[d][2]),v="string"===typeof f?f:
Math.round(Date.now()*Math.random())+"",F,P={
id:v,sprite:d,loop:x
};
F=setTimeout(function(){
!g._webAudio&&x&&g.stop(P.id,P.timer).play(d,P.id);
g._webAudio&&!x&&(g._nodeById(P.id).paused=!0,g._nodeById(P.id)._pos=0);
!g._webAudio&&!x&&g.stop(P.id,P.timer);
g.on("end",v)
},1E3*t);
g._onendTimer.push(F);
P.timer=g._onendTimer[g._onendTimer.length-1];
if(g._webAudio){
F=g._sprite[d][0]/1E3;
var M=g._sprite[d][1]/1E3;
q.id=v;
q.paused=!1;
F=[x,F,M];
M=g._nodeById(v);
M.bufferSource=c.createBufferSource();
M.bufferSource.buffer=
b[g._src];
M.bufferSource.connect(M.panner);
M.bufferSource.loop=F[0];
F[0]&&(M.bufferSource.loopStart=F[1],M.bufferSource.loopEnd=F[1]+F[2]);
M.bufferSource.playbackRate.value=g._rate;
g._playStart=c.currentTime;
q.gain.value=g._volume;
"undefined"===typeof q.bufferSource.start?q.bufferSource.noteGrainOn(0,p,t):q.bufferSource.start(0,p,t)
}else if(4===q.readyState)q.id=v,q.currentTime=p,q.muted=y._muted,q.volume=g._volume*y.volume(),setTimeout(function(){
q.play()
},0);
else{
g._clearEndTimer(F);
var za=d,na=
f,sa=function(){
g.play(za,na);
q.removeEventListener("canplaythrough",sa,!1)
};
q.addEventListener("canplaythrough",sa,!1);
return g
}g.on("play");
"function"===typeof f&&f(v);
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
b*y.volume());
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
var q=this,p=Math.abs(b-c),t=b>c?"down":"up",p=p/0.01,x=d/p;
if(!q._loaded)return q.on("load",function(){
q.fade(b,c,d,f,g)
}),q;
q.volume(b,g);
for(var v=1;
v<=p;
v++)(function(){
var b=Math.round(1E3*(q._volume+("up"===t?0.01:-0.01)*v))/1E3;
setTimeout(function(){
q.volume(b,g);
b===c&&f&&f()
},x*v)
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
c=y._howls.indexOf(this);
null!==c&&0<=c&&y._howls.splice(c,1);
delete b[this._src]
}
};
if(d)var t=function(b,c){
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
Howler:y,Howl:x
}
});
"undefined"!==typeof exports&&(exports.Howler=y,exports.Howl=x);
window.Howler=y;
window.Howl=x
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
},setVendorAttribute:function(b,c,d){
var f=c.charAt(0).toUpperCase()+c.substr(1);
b[c]=b["ms"+f]=b["moz"+f]=b["webkit"+f]=b["o"+f]=d
},getVendorAttribute:function(b,c){
var d=c.charAt(0).toUpperCase()+
c.substr(1);
return b[c]||b["ms"+d]||b["moz"+d]||b["webkit"+d]||b["o"+d]
},normalizeVendorAttribute:function(b,c){
var d=ig.getVendorAttribute(b,c);
!b[c]&&d&&(b[c]=d)
},getImagePixels:function(b,c,d,f,g){
var p=ig.$new("canvas");
p.width=b.width;
p.height=b.height;
var v=p.getContext("2d");
ig.System.SCALE.CRISP(p,v);
var y=ig.getVendorAttribute(v,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(v,"getImageDataHD");
var K=b.width/y,I=b.height/y;
p.width=Math.ceil(K);
p.height=Math.ceil(I);
v.drawImage(b,
0,0,K,I);
return 1===y?v.getImageData(c,d,f,g):v.getImageDataHD(c,d,f,g)
},module:function(b){
if(ig._current)throw"Module '"+ig._current.name+"' defines nothing";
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
ig._current=
null;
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
throw"Failed to load module "+
b+" at "+d+" required from "+c;

};
ig.$("head")[0].appendChild(f)
},_execModules:function(){
for(var b=!1,c=0;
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
b.push(ig._loadQueue[c].name+" (requires: "+f.join(", ")+")")
}throw"Unresolved (circular?) dependencies. Most likely there's a name/path mismatch for one of the listed modules:\n"+b.join("\n");

}
},_DOMReady:function(){
if(!ig.modules["dom.ready"].loaded){
if(!document.body)return setTimeout(ig._DOMReady,13);
ig.modules["dom.ready"].loaded=!0;
ig._waitForOnload--;
ig._execModules()
}return 0
},_boot:function(){
document.location.href.match(/\?nocache/)&&
ig.setNocache(!0);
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
for(var c=["ms","moz","webkit","o"],
d=0;
d<c.length&&!b.requestAnimationFrame;
d++)b.requestAnimationFrame=b[c[d]+"RequestAnimationFrame"];
if(b.requestAnimationFrame){
var f=1,g={

};
b.ig.setAnimation=function(c,d){
var p=f++;
g[p]=!0;
var m=function(){
g[p]&&(b.requestAnimationFrame(m,d),c())
};
b.requestAnimationFrame(m,d);
return p
};
b.ig.clearAnimation=function(b){
delete g[b]
}
}else b.ig.setAnimation=function(c){
return b.setInterval(c,1E3/60)
},b.ig.clearAnimation=function(c){
b.clearInterval(c)
};
var p=!1,v=/xyz/.test(function(){
xyz
})?/\bparent\b/:
/.*/;
b.ig.Class=function(){

};
var y=function(b){
var c=this.prototype,d={

},f;
for(f in b)"function"==typeof b[f]&&"function"==typeof c[f]&&v.test(b[f])?(d[f]=c[f],c[f]=function(b,c){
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
if(!p){
if(this.staticInstantiate){
var b=this.staticInstantiate.apply(this,arguments);
if(b)return b
}for(var c in this)"object"==typeof this[c]&&(this[c]=
ig.copy(this[c]));
this.init&&this.init.apply(this,arguments)
}return this
}var f=this.prototype;
p=!0;
var g=new this;
p=!1;
for(var n in c)g[n]="function"==typeof c[n]&&"function"==typeof f[n]&&v.test(c[n])?function(b,c){
return function(){
var d=this.parent;
this.parent=f[b];
var g=c.apply(this,arguments);
this.parent=d;
return g
}
}(n,c[n]):c[n];
d.prototype=g;
d.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=y;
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
for(var p=g.getContext("2d"),v=p.getImageData(0,0,c,d),y=0;
y<d;
y++)for(var q=0;
q<c;
q++){
var x=4*(Math.floor(y/b)*this.width+Math.floor(q/b)),t=4*(y*c+q);
v.data[t]=f.data[x];
v.data[t+1]=f.data[x+1];
v.data[t+2]=f.data[x+2];
v.data[t+3]=f.data[x+3]
}p.putImageData(v,0,0);
this.data=
g
},draw:function(b,c,d,f,g,p){
if(this.loaded){
var v=ig.system.scale;
g=(g?g:this.width)*v;
p=(p?p:this.height)*v;
ig.system.context.drawImage(this.data,d?d*v:0,f?f*v:0,g,p,ig.system.getDrawPos(b),ig.system.getDrawPos(c),g,p);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,f,g,p,v){
g=g?g:f;
if(this.loaded&&!(f>this.width||g>this.height)){
var y=ig.system.scale,q=Math.floor(f*y),x=Math.floor(g*y),t=p?-1:1,m=v?-1:1;
if(p||v)ig.system.context.save(),ig.system.context.scale(t,m);
ig.system.context.drawImage(this.data,
Math.floor(d*f)%this.width*y,Math.floor(d*f/this.width)*g*y,q,x,ig.system.getDrawPos(b)*t-(p?q:0),ig.system.getDrawPos(c)*m-(v?x:0),q,x);
(p||v)&&ig.system.context.restore();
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
0!=c.data[p]?f++:0==c.data[p]&&f&&(this.widthMap.push(f),this.indices.push(g-f),d++,f=0)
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
}var p=new Audio(f);
d&&(p.addEventListener("canplaythrough",function y(c){
p.removeEventListener("canplaythrough",y,!1);
d(b,!0,c)
},!1),p.addEventListener("error",function(c){
d(b,!0,c)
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
ig.System.drawMode=ig.System.DRAW.SMOOTH;
ig.System.SCALE={
CRISP:function(b,c){
ig.setVendorAttribute(c,"imageSmoothingEnabled",!1);
b.style.imageRendering="-moz-crisp-edges";
b.style.imageRendering="-o-crisp-edges";
b.style.imageRendering="-webkit-optimize-contrast";
b.style.imageRendering="crisp-edges";
b.style.msInterpolationMode="nearest-neighbor"
},SMOOTH:function(b,c){
ig.setVendorAttribute(c,"imageSmoothingEnabled",
!0);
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
for(var c=
ig.system.canvas,d=0,f=0;
null!=c;
)d+=c.offsetLeft,f+=c.offsetTop,c=c.offsetParent;
var c=b.pageX,g=b.pageY;
b.touches&&(c=b.touches[0].clientX,g=b.touches[0].clientY);
this.mouse.x=(c-d)/ig.system.scale;
this.mouse.y=(g-f)/ig.system.scale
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
name:"correct",path:"media/audio/game/correct"
},{
name:"button",path:"media/audio/game/button"
},{
name:"wrong",path:"media/audio/game/wrong"
},{
name:"unable",path:"media/audio/game/unable"
},{
name:"timeout",path:"media/audio/game/timeout"
}],debug:!1,init:function(){
this.storage=new ig.Storage;
ig.ua.mobile?(this.initSfx(),this.setupJukebox()):(this.initSfx(),this.setupDesktopMusic());
this.setupWindowHandler()
},allVoSoundLoaded:function(){
if(this.voSoundLoaded.length>=this.voSoundsToLoad.length){
this.debug&&
console.log("Vo ready");
for(index=0;
index<this.voSoundLoaded.length;
index++)this.voSoundLoaded[index].on("end",function(b){
b.isPlaying=!1;
this.soundBuffer.pop()
}.bind(this,this.voSoundLoaded[index])),this.voSoundLoaded[index].on("play",function(b){
b.isPlaying=!0
}.bind(this,this.voSoundLoaded[index]));
return!0
}return!1
},allSfxSoundLoaded:function(){
return this.sfxSoundLoaded.length>=this.sfxSoundsToLoad.length?!0:!1
},stopBackgroundMusic:function(){
ig.ua.mobile?this.pausePosition=this.jukebox.player.pause():
ig.music.pause();
this.bgmPlaying=!1
},playBackgroundMusic:function(){
this.bgmPlaying||(this.bgmStarted=!0,ig.ua.mobile?this.pausePosition?this.jukebox.player.resume(this.pausePosition):this.jukebox.player.play(this.jukebox.player.settings.spritemap.music.start,!0):ig.music.play(),this._unMuteBackgroundMusic(),this.bgmPlaying=!0)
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
this.debug&&console.log("BGM muted")
},_unMuteBackgroundMusic:function(){
this.bgmStarted&&(ig.ua.mobile?(this.pausePosition?this.jukebox.player.resume(this.pausePosition):this.jukebox.player.play(this.jukebox.player.settings.spritemap.music.start,!0),this.jukebox.player.setVolume(1)):ig.music.volume=1,this.debug&&
console.log("BGM can play"))
},focusBlurMute:function(){
this.forceMuted||("MUTED"!=ig.game.storage.get("SOUND")&&ig.game.storage.set("SOUND","BLURMUTE"),this.mute())
},focusBlurUnmute:function(){
!this.forceMuted&&!0!=ig.global.muteSound&&("MUTED"!=ig.game.storage.get("SOUND")&&ig.game.storage.set("SOUND","BLURUNMUTE"),this.unmute(),ig.soundHandler.playBackgroundMusic())
},setForceMuted:function(b){
this.forceMuted=b
},mute:function(){
this.muted||(this._muteSounds(),this._muteBackgroundMusic(),this.muted=
!0)
},unmute:function(){
this.muted&&(this._unMuteSounds(),this._unMuteBackgroundMusic(),this.muted=!1)
},setupWindowHandler:function(){
"true"===getQueryVariable("webview")?($(window).focus(function(){
ig.ua.mobile&&ig.game&&ig.game.resumeGame();
ig.soundHandler&&ig.soundHandler.focusBlurUnmute()
}),$(window).blur(function(){
ig.soundHandler&&ig.soundHandler.focusBlurMute()
})):(window.onfocus=function(){
ig.ua.mobile&&ig.game&&ig.game.resumeGame();
ig.soundHandler&&ig.soundHandler.focusBlurUnmute()
},window.onblur=
function(){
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
var b=function(b){
this.voSoundLoaded.push(this[b])
}.bind(this,this.voSoundsToLoad[index].name);
this.addSound(this.voSoundsToLoad[index].name,
this.voSoundsToLoad[index].path,b)
}
},setupDesktopMusic:function(){
ig.music.add("media/audio/background.*","background")
},setupJukebox:function(){
ig.ua.mobile&&(this.jukebox=new ig.Jukebox,this.pausePosition=this.jukebox.player.settings.spritemap.music.start)
},forceLoopBGM:function(){
this.bgmStarted&&this.bgmPlaying&&!this.muted&&!this.forceMuted&&this.jukebox&&this.jukebox.player&&(0<=this.jukebox.player.getCurrentTime()?this.jukebox.player.settings.spritemap.music&&this.jukebox.player.settings.spritemap.music.loop?
this.jukebox.player.getCurrentTime()>this.jukebox.player.settings.spritemap.music.end&&this.jukebox.player.resume(this.jukebox.player.settings.spritemap.music.start):this.jukebox.player.isPlaying&&this.jukebox.player.isPlaying.loop?this.jukebox.player.getCurrentTime()>this.jukebox.player.isPlaying.end&&this.jukebox.player.resume(this.jukebox.player.isPlaying.start):this.jukebox.player.backgroundMusic&&this.jukebox.player.backgroundMusic.loop&&this.jukebox.player.getCurrentTime()>this.jukebox.player.backgroundMusic.end&&
this.jukebox.player.resume(this.jukebox.player.backgroundMusic.start):this.pausePosition?this.jukebox.player.setCurrentTime(this.pausePosition):this.jukebox.player.setCurrentTime(this.jukebox.player.settings.spritemap.music.start))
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
ig.main=function(b,c,d,f,g,p,v){
ig.system=new ig.System(b,d,f,g,p||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
ig.soundHandler=new ig.SoundHandler;
(new (v||ig.Loader)(c,ig.resources)).load()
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
for(var p in this.tiledef)p|0>this.lastSlope&&(this.lastSlope=p|0)
},trace:function(b,c,g,p,v,y){
var q={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},x=Math.ceil(Math.max(Math.abs(g),Math.abs(p))/this.tilesize);
if(1<x)for(var t=g/x,m=p/x,n=0;
n<x&&(t||m)&&!(this._traceStep(q,
b,c,t,m,v,y,g,p,n),b=q.pos.x,c=q.pos.y,q.collision.x&&(g=t=0),q.collision.y&&(p=m=0),q.collision.slope);
n++);
else this._traceStep(q,b,c,g,p,v,y,g,p,0);
return q
},_traceStep:function(b,c,g,p,v,y,q,x,t,m){
b.pos.x+=p;
b.pos.y+=v;
var n=0;
if(p){
var r=0<p?y:0,z=0>p?this.tilesize:0,n=Math.max(Math.floor(g/this.tilesize),0),N=Math.min(Math.ceil((g+q)/this.tilesize),this.height);
p=Math.floor((b.pos.x+r)/this.tilesize);
var K=Math.floor((c+r)/this.tilesize);
if(0<m||p==K||0>K||K>=this.width)K=-1;
if(0<=p&&p<this.width)for(var I=
n;
I<N&&!(-1!=K&&(n=this.data[I][K],1<n&&n<=this.lastSlope&&this._checkTileDef(b,n,c,g,x,t,y,q,K,I)));
I++)if(n=this.data[I][p],1==n||n>this.lastSlope||1<n&&this._checkTileDef(b,n,c,g,x,t,y,q,p,I)){
if(1<n&&n<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=n;
c=b.pos.x=p*this.tilesize-r+z;
x=0;
break
}
}if(v){
r=0<v?q:0;
v=0>v?this.tilesize:0;
n=Math.max(Math.floor(b.pos.x/this.tilesize),0);
z=Math.min(Math.ceil((b.pos.x+y)/this.tilesize),this.width);
I=Math.floor((b.pos.y+r)/this.tilesize);

N=Math.floor((g+r)/this.tilesize);
if(0<m||I==N||0>N||N>=this.height)N=-1;
if(0<=I&&I<this.height)for(p=n;
p<z&&!(-1!=N&&(n=this.data[N][p],1<n&&n<=this.lastSlope&&this._checkTileDef(b,n,c,g,x,t,y,q,p,N)));
p++)if(n=this.data[I][p],1==n||n>this.lastSlope||1<n&&this._checkTileDef(b,n,c,g,x,t,y,q,p,I)){
if(1<n&&n<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=n;
b.pos.y=I*this.tilesize-r+v;
break
}
}
},_checkTileDef:function(b,c,g,p,v,y,q,x,t,m){
var n=this.tiledef[c];
if(!n)return!1;
c=(n[2]-
n[0])*this.tilesize;
var r=(n[3]-n[1])*this.tilesize,z=n[4];
q=g+v+(0>r?q:0)-(t+n[0])*this.tilesize;
x=p+y+(0<c?x:0)-(m+n[1])*this.tilesize;
if(0<c*x-r*q){
if(0>v*-r+y*c)return z;
t=Math.sqrt(c*c+r*r);
m=r/t;
t=-c/t;
var N=q*m+x*t,n=m*N,N=t*N;
if(n*n+N*N>=v*v+y*y)return z||0.5>c*(x-y)-r*(q-v);
b.pos.x=g+v-n;
b.pos.y=p+y-N;
b.collision.slope={
x:c,y:r,nx:m,ny:t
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
var b=this.width*this.tilesize*ig.system.scale,c=this.height*this.tilesize*ig.system.scale,d=Math.ceil(b/this.chunkSize),f=Math.ceil(c/this.chunkSize);
this.preRenderedChunks=[];
for(var g=0;
g<f;
g++){
this.preRenderedChunks[g]=[];
for(var p=0;
p<d;
p++)this.preRenderedChunks[g][p]=this.preRenderChunk(p,g,p==d-1?b-p*this.chunkSize:this.chunkSize,g==f-1?c-g*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,
c,d,f){
var g=d/this.tilesize/ig.system.scale+1,p=f/this.tilesize/ig.system.scale+1,v=b*this.chunkSize/ig.system.scale%this.tilesize,y=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var q=ig.$new("canvas");
q.width=d;
q.height=f;
d=ig.system.context;
ig.system.context=q.getContext("2d");
for(f=0;
f<g;
f++)for(var x=0;
x<p;
x++)if(f+b<this.width&&x+c<this.height){
var t=this.data[x+c][f+b];

t&&this.tiles.drawTile(f*this.tilesize-v,x*this.tilesize-y,t-1,this.tilesize)
}ig.system.context=d;
return q
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
this.repeat&&(b%=this.width*this.tilesize*ig.system.scale,c%=this.height*this.tilesize*ig.system.scale);
var d=Math.max(Math.floor(b/
this.chunkSize),0),f=Math.max(Math.floor(c/this.chunkSize),0),g=Math.ceil((b+ig.system.realWidth)/this.chunkSize),p=Math.ceil((c+ig.system.realHeight)/this.chunkSize),v=this.preRenderedChunks[0].length,y=this.preRenderedChunks.length;
this.repeat||(g=Math.min(g,v),p=Math.min(p,y));
for(var q=0;
f<p;
f++){
for(var x=0,t=d;
t<g;
t++){
var m=this.preRenderedChunks[f%y][t%v],n=-b+t*this.chunkSize-x,r=-c+f*this.chunkSize-q;
ig.system.context.drawImage(m,n,r);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle=
"#f0f",ig.system.context.strokeRect(n,r,this.chunkSize,this.chunkSize));
this.repeat&&m.width<this.chunkSize&&n+m.width<ig.system.realWidth&&(x=this.chunkSize-m.width,g++)
}this.repeat&&m.height<this.chunkSize&&r+m.height<ig.system.realHeight&&(q=this.chunkSize-m.height,p++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),f=(this.scroll.y/this.tilesize).toInt(),g=this.scroll.x%this.tilesize,p=this.scroll.y%this.tilesize,v=-g-this.tilesize,g=ig.system.width+this.tilesize-
g,y=ig.system.height+this.tilesize-p,q=-1,p=-p-this.tilesize;
p<y;
q++,p+=this.tilesize){
var x=q+f;
if(x>=this.height||0>x){
if(!this.repeat)continue;
x=0<x?x%this.height:(x+1)%this.height+this.height-1
}for(var t=-1,m=v;
m<g;
t++,m+=this.tilesize){
b=t+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=0<b?b%this.width:(b+1)%this.width+this.width-1
}if(b=this.data[x][b])(c=this.anims[b-1])?c.draw(m,p):this.tiles.drawTile(m,p,b-1,this.tilesize)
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
this.updateEntities();
this.checkEntities();
for(var b=0;
b<this._deferredKill.length;
b++)this.entities.erase(this._deferredKill[b]);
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

},g=Math.floor(d.pos.y/this.cellSize),p=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,v=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,y=Math.floor(d.pos.x/this.cellSize);
y<p;
y++)for(var q=g;
q<v;
q++)if(b[y])if(b[y][q]){
for(var x=b[y][q],t=0;
t<x.length;
t++)d.touches(x[t])&&!f[x[t].id]&&(f[x[t].id]=!0,ig.Entity.checkPair(d,x[t]));
x.push(d)
}else b[y][q]=[d];
else b[y]={

},b[y][q]=[d]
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
p=g.getContext("2d"),v=c.tiles.width*f,y=c.tiles.height*f,q=v/c.tilesize;
p.drawImage(c.tiles.data,0,0,v,y,0,0,q,y/c.tilesize);
p=ig.$new("canvas");
p.width=c.width*f;
p.height=c.height*f;
var x=p.getContext("2d");
ig.game.clearColor&&(x.fillStyle=ig.game.clearColor,x.fillRect(0,0,v,y));
for(y=v=0;
y<c.width;
y++)for(var t=0;
t<c.height;
t++)(v=c.data[t][y])&&x.drawImage(g,Math.floor((v-1)*f%q),Math.floor((v-1)*f/q)*f,f,f,y*f,t*f,f,f);
g=ig.$new("div");
g.className="ig_debug_map_container";
g.style.width=c.width*
f+"px";
g.style.height=c.height*f+"px";
q=ig.$new("div");
q.className="ig_debug_map_screen";
q.style.width=ig.system.width/c.tilesize*f-2+"px";
q.style.height=ig.system.height/c.tilesize*f-2+"px";
this.mapScreens[d]=q;
g.appendChild(p);
g.appendChild(q);
b.container.appendChild(g)
},afterRun:function(){
for(var b=ig.system.scale,c=0;
c<this.maps.length;
c++){
var d=this.maps[c],f=this.mapScreens[c];
if(d&&f){
var g=d.scroll.x/d.tilesize,p=d.scroll.y/d.tilesize;
d.repeat&&(g%=d.width,p%=d.height);
f.style.left=g*b+
"px";
f.style.top=p*b+"px"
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
var p=ig.$new("span");
p.className="ig_debug_legend";
p.appendChild(f);
p.appendChild(document.createTextNode(c+" ("));
p.appendChild(g);
p.appendChild(document.createTextNode("ms)"));
this.container.appendChild(p);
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
splashDesktop:new ig.Image("media/graphics/splash/desktop/cover-countfaster.jpg"),splashMobile:new ig.Image("media/graphics/splash/mobile/cover-countfaster.jpg"),splashLoadingFrame:new ig.Image("media/graphics/game/loading-frame.png"),splashLoadingBar:new ig.Image("media/graphics/game/loading-bar.png"),loadingBarPos:{
x:57,y:480
},init:function(b,c){
this.parent(b,c);
ig.ua.mobile&&
_SETTINGS.Ad.Mobile.Preroll.Enabled&&MobileAdInGamePreroll.Initialize()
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
this.customAnim.currentFrame<this.customAnim.sequence.length?
this.customAnim.currentFrame++:this.customAnim.currentFrame=0;
this.customAnim.gotoFrame(this.customAnim.currentFrame)
},draw:function(){
this._drawStatus+=(this.status-this._drawStatus)/5;
ig.system.context.fillStyle="#000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
this.splashDesktop.draw(0,0);
this.splashLoadingFrame.draw(58,480);
this.splashLoadingBar.draw(this.loadingBarPos.x,this.loadingBarPos.y,0,0,this._drawStatus*this.splashLoadingBar.width,this.splashLoadingBar.height-1.8);

ig.system.context.save();
ig.system.context.font="20pt Cloudy";
ig.system.context.fillStyle="#ffffff";
ig.system.context.textAlign="center";
ig.system.context.measureText("LOADING...");
ig.system.context.measureText("m");
ig.system.context.fillText("LOADING...",ig.system.width/2-10,515);
ig.system.context.restore()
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

},v={

},y=0,q=!1,x=!1,t=!1;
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
t=b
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
y=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
x=!0;
q=new ig.Timer;
for(var d in c)this.initEnd(d,c,p);
for(d in p)this.initStart(d,p,b,g),this.initDelta(d,v,b,p)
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
if(!x)return!1;
if(this.delay){
if(q.delta()<this.delay)return;
this.delay=0;
q.reset()
}if(this.paused||this.complete)return!1;
var c=(q.delta()+y)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in v)this.propUpdate(property,b,g,v,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
t&&t.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in g)this.propSet(property,g,b);
y=0;
q.reset();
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
for(property in p)this.initDelta(property,v,b,p);
y=0;
q.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
y+=q.delta()
};
this.resume=function(){
this.paused=
!1;
q.reset()
};
this.stop=function(b){
b&&(this.loop=this.complete=this.paused=!1,y+=d,this.update());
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
start:0,end:36.3,loop:!0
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
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,
c,d,f){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var p=window.innerHeight/mobileHeight,v=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*v);
$("#"+g.id).css("top",this.pos.y*p);
$("#"+g.id).css("width",this.size.x*v);
$("#"+g.id).css("height",this.size.y*p)
}else p=w/2-destW/2,v=h/2-destH/2,console.log(p,v),$("#"+g.id).css("left",p+this.pos.x*multiplier),$("#"+g.id).css("top",v+this.pos.y*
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
},draw:function(){
ig.system.context.fillStyle="#ffffff";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
ig.system.context.fillStyle="#000";
ig.system.context.font="12px Arial";
320>=ig.system.width?ig.system.context.this.parent()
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
centralize=
!1;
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
var p=window.innerHeight/mobileHeight,v=window.innerWidth/
mobileWidth;
$("#"+g.id).css("left",this.pos.x*v);
$("#"+g.id).css("top",this.pos.y*p);
$("#"+g.id).css("width",this.size.x*v);
$("#"+g.id).css("height",this.size.y*p)
}else p=w/2-destW/2,v=h/2-destH/2,console.log(p,v),$("#"+g.id).css("left",p+this.pos.x*multiplier),$("#"+g.id).css("top",v+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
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

ig.module("game.entities.button-more-games").requires("impact.entity").defines(function(){
EntityButtonMoreGames=ig.Entity.extend({
gravityFactor:0,size:{
x:160,y:80
},zIndex:750,init:function(b,c,d){
this.parent(b,c,d);
"undefined"==typeof wm&&(_SETTINGS.MoreGames.Enabled?(d.div_layer_name?(console.log("settings found ... using that div layer name"),b=d.div_layer_name):b="more-games",this.checkClickableLayer(b,_SETTINGS.MoreGames.Link,_SETTINGS.MoreGames.NewWindow)):this.kill())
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
var p=window.innerHeight/mobileHeight,v=window.innerWidth/
mobileWidth;
$("#"+g.id).css("left",this.pos.x*v);
$("#"+g.id).css("top",this.pos.y*p);
$("#"+g.id).css("width",this.size.x*v);
$("#"+g.id).css("height",this.size.y*p)
}else p=document.getElementById("game").offsetLeft,v=document.getElementById("game").offsetTop,$("#"+g.id).css("left",p+this.pos.x*multiplier),$("#"+g.id).css("top",v+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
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
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,f){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("width",this.size.x*multiplier);
$("#"+g.id).css("height",this.size.y*multiplier);
$("#"+g.id).css("position","absolute");
var p=w/2-destW/2,v=h/
2-destH/2;
w==mobileWidth?($("#"+g.id).css("left",this.pos.x),$("#"+g.id).css("top",this.pos.y)):($("#"+g.id).css("left",p+this.pos.x*multiplier),$("#"+g.id).css("top",v+this.pos.y*multiplier));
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
ig.module("game.levels.opening").requires("impact.image","game.entities.opening-kitty").defines(function(){
LevelOpening={
entities:[{
type:"EntityOpeningKitty",x:520,y:212
}],layer:[]
}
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

ig.module("game.entities.ingame-question").requires("impact.entity","impact.font").defines(function(){
var b=0,c=0,d=0;
ig.global.answer=0;
ig.global.wrongAns1=0;
ig.global.wrongAns2=0;
ig.global.questionGenerated=!1;
ig.global.correctCount=-1;
ig.global.timerResetted=!1;
ig.global.miniPause=!1;
ig.global.canGoNextQuestion=!0;
ig.global.clickedOnce=!1;
ig.global.animPlayed=!0;
ig.global.restart=!1;
ig.global.difTimeInterval=0.2;
ig.global.check1=null;
ig.global.check2=null;
ig.global.check3=null;
generateNumber=function(){
return Math.floor(10*
Math.random())+1
};
EntityIngameQuestion=ig.Entity.extend({
size:{
x:100,y:50
},type:ig.Entity.TYPE.B,questionText:new ig.Font("media/graphics/game/menu/font.png"),init:function(b,c,d){
this.parent(b,c,d)
},draw:function(){
this.parent();
var f=this.pos.x,g=this.pos.y;
ig.system.context.font="bold 46pt Cloudy";
ig.system.context.fillStyle="#ffffff";
ig.system.context.textAlign="center";
ig.system.context.fillText(b+"+"+c+"-"+d+"=?",f+25,g+37.5)
},update:function(){
ig.global.restart&&(ig.global.questionGenerated=
!1,ig.global.correctCount=0,ig.global.timerResetted=!1,ig.global.miniPause=!1,ig.global.canGoNextQuestion=!0,ig.global.clickedOnce=!1,ig.global.animPlayed=!0,ig.global.restart=!1,ig.global.difTimeInterval=0.2,ig.global.check1=null,ig.global.check2=null,ig.global.check3=null);
!questionGenerated&&ig.global.canGoNextQuestion&&(b=generateNumber(),c=generateNumber(),d=generateNumber(),ig.global.check1=Math.random(),ig.global.check2=Math.random(),ig.global.check3=Math.random(),ig.global.answer=b+c-d,ig.global.wrongAns1=
Math.ceil(2*Math.random())+1+answer,ig.global.wrongAns2=answer-1-Math.ceil(2*Math.random()),ig.global.questionGenerated=!0,ig.global.timerResetted=!1,ig.global.canGoNextQuestion=!1)
}
})
});
ig.baked=!0;

ig.module("game.entities.ingame-timer").requires("impact.entity","impact.image","impact.timer","impact.font","impact.system","plugins.scale","game.entities.ingame-question").defines(function(){
var b=new ig.Timer,c=new ig.Timer,d,f=!1,g=!0,p;
resetTimer=function(){
timerResetted=f=!0
};
EntityIngameTimer=ig.Entity.extend({
size:{
x:299,y:42
},type:ig.Entity.TYPE.B,timerText:new ig.Font("media/graphics/game/menu/font.png"),animSheet:new ig.AnimationSheet("media/graphics/game/ingame-timerbar.png",299,42),zIndex:501,
init:function(b,d,g){
this.parent(b,d,g);
c.set(10.4);
f=!0;
this.addAnim("idle",1,[0])
},update:function(){
0<=b.delta()?(g&&(ig.global.canGoNextQuestion=!0,ig.global.questionGenerated=!1,ig.global.correctCount++,c.reset(),g=!1,ig.global.clickedOnce=!1,ig.global.difTimeInterval+=0.2,newTime=10.4-ig.global.difTimeInterval,2<newTime?c.set(newTime):c.set(2)),c.unpause()):0>b.delta()&&(c.pause(),ig.global.canGoNextQuestion=!1);
ig.global.miniPause&&(b.set(0.5),ig.global.miniPause=!1,g=!0);
(!f||!ig.global.timerResetted)&&
ig.global.canGoNextQuestion?resetTimer():f&&(0==d?(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.timeout),ig.global.difTimeInterval=0.2,d=c,ig.game.director.jumpTo(LevelHighscore)):(d=Math.abs(Math.floor(c.delta())),p=100*(Math.abs(c.delta())/c.target)/100,this.setScale(p,1)))
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.menu-startbutton").requires("impact.entity","plugins.director","game.entities.ingame-timer").defines(function(){
var b=new ig.Timer,c=!1;
EntityMenuStartbutton=ig.Entity.extend({
size:{
x:157,y:158
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/menu/play-button.png",157,158),init:function(c,f,g){
this.parent(c,f,g);
this.addAnim("idle",1,[0]);
b.set(0.3);
ig.global.wm||this.tween({
pos:{
x:164,y:360
}
},1,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Sinusoidal.EaseInOut,
loop:ig.Tween.Loop.Reverse
}).start()
},ready:function(){
b.reset()
},clicked:function(){
0<b.delta()&&(c=!0);
c&&0<b.delta()&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),ig.global.restart=!0,1==ig.game.director.currentLevel?ig.game.director.jumpTo(LevelGame):(ig.global.restart=!0,ig.game.director.jumpTo(LevelMenu)))
}
})
});
ig.baked=!0;

ig.module("game.entities.menu-stars").requires("impact.entity","impact.animation","plugins.director","game.entities.ingame-timer").defines(function(){
EntityMenuStars=ig.Entity.extend({
size:{
x:64,y:220
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/star-highscore.png",64,220),init:function(b,c,d){
this.parent(b,c,d);
this.storage=new ig.Storage;
this.addAnim("idle",1,[0]);
this.addAnim("star1",1,[7]);
this.addAnim("star2",1,[15]);
this.addAnim("star3",1,[23]);
this.addAnim("star4",
1,[31]);
this.addAnim("rank1Star",0.02,[1,2,3,4,5,6,7],!0);
this.addAnim("rank2Star",0.02,[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],!0);
this.addAnim("rank3Star",0.02,[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23],!0);
this.addAnim("rank4Star",0.02,[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31],!0)
},update:function(){
this.parent();
ig.global.highscore=this.storage.getInt("highscore");
this.currentAnim=3==ig.game.director.currentLevel?40<ig.global.correctCount?
this.anims.rank4Star:30<ig.global.correctCount?this.anims.rank3Star:20<ig.global.correctCount?this.anims.rank2Star:10<ig.global.correctCount?this.anims.rank1Star:this.anims.idle:40<ig.global.highscore?this.anims.rank4Star:30<ig.global.highscore?this.anims.rank3Star:20<ig.global.highscore?this.anims.rank2Star:10<ig.global.highscore?this.anims.rank1Star:this.anims.idle
}
})
});
ig.baked=!0;

ig.module("game.entities.sidemenu").requires("impact.entity").defines(function(){
EntitySidemenu=ig.Entity.extend({
size:{
x:480,y:82
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/sidemenu.png",480,82),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
}
})
});
ig.baked=!0;

ig.module("game.entities.sound").requires("impact.entity").defines(function(){
EntitySound=ig.Entity.extend({
size:{
x:76,y:80
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/sound.png",76,80),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("unmute",1,[0]);
this.addAnim("mute",1,[1])
},update:function(){
this.parent();
this.currentAnim=!1==ig.soundHandler.muted?this.anims.unmute:this.anims.mute
},clicked:function(){
!1==ig.soundHandler.muted?(ig.soundHandler.mute(),ig.global.muteSound=
!0,ig.game.storage.set("SOUND","MUTED")):(ig.soundHandler.unmute(),ig.ua.mobile||ig.soundHandler.playBackgroundMusic(),ig.global.muteSound=!1,ig.game.storage.set("SOUND","UNMUTED"))
}
})
});
ig.baked=!0;
ig.module("game.entities.sidebutton").requires("impact.entity").defines(function(){
EntitySidebutton=ig.Entity.extend({
size:{
x:160,y:82
},type:ig.Entity.TYPE.B,init:function(b,c,d){
this.parent(b,c,d)
}
})
});
ig.baked=!0;

ig.module("game.entities.sidebutton-highscore").requires("game.entities.sidebutton","plugins.impact-storage").defines(function(){
EntitySidebuttonHighscore=EntitySidebutton.extend({
init:function(b,c,d){
this.parent(b,c,d);
this.storage=new ig.Storage
},clicked:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button);
4==ig.game.director.currentLevel?(ig.global.restart=!0,ig.game.director.jumpTo(LevelMenu)):ig.game.director.jumpTo(LevelMenuHighscore)
}
})
});
ig.baked=!0;

ig.module("game.entities.sidebutton-howtoplay").requires("game.entities.sidebutton").defines(function(){
EntitySidebuttonHowtoplay=EntitySidebutton.extend({
init:function(b,c,d){
this.parent(b,c,d)
},clicked:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button);
ig.game.director.jumpTo(LevelMenuHowtoplay)
}
})
});
ig.baked=!0;

ig.module("game.levels.menu").requires("impact.image","game.entities.menu-startbutton","game.entities.menu-stars","game.entities.sidemenu","game.entities.sound","game.entities.sidebutton-highscore","game.entities.sidebutton-howtoplay","game.entities.button-more-games","game.entities.pointer-selector").defines(function(){
LevelMenu={
entities:[{
type:"EntityMenuStartbutton",x:164,y:368
},{
type:"EntityMenuStars",x:20,y:24
},{
type:"EntitySidemenu",x:0,y:560
},{
type:"EntitySound",x:416,y:16
},{
type:"EntitySidebuttonHighscore",
x:160,y:556
},{
type:"EntitySidebuttonHowtoplay",x:320,y:556
},{
type:"EntityButtonMoreGames",x:0,y:556
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"Background",width:30,height:40,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/menu/menu-bg.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,
58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,
192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,
316,317,318,319,320,321,322,323,324,325,326,327,328,329,330],[331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390],[391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420],[421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,
440,441,442,443,444,445,446,447,448,449,450],[451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540],[541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,
564,565,566,567,568,569,570],[571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630],[631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660],[661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,
688,689,690],[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810],
[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870],[871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930],[931,932,933,
934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,
1047,1048,1049,1050],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110],[1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,
1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170],[1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelMenuResources=[new ig.Image("media/graphics/game/menu/menu-bg.png")]
});
ig.baked=!0;

ig.module("game.entities.ingame-button").requires("impact.entity","impact.image").defines(function(){
var b=!1,c=!1,d=new ig.Timer,f=!1;
EntityIngameButton=ig.Entity.extend({
size:{
x:296,y:92
},type:ig.Entity.TYPE.B,ansText:new ig.Font("media/graphics/game/menu/font.png"),animSheet:new ig.AnimationSheet("media/graphics/game/ingame-button.png",296,92),init:function(b,c,f){
this.parent(b,c,f);
this.addAnim("idle",1,[0]);
d.set(0.8)
},ready:function(){
d.reset()
},clicked:function(){
0<d.delta()&&(f=!0);
f&&(b?
ig.global.clickedOnce||(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.correct),ig.global.miniPause=!0,ig.global.clickedOnce=!0,f=ig.global.animPlayed=!1,d.reset()):ig.global.clickedOnce||(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.wrong),ig.global.clickedOnce=!0,ig.game.director.jumpTo(LevelHighscore),f=!1))
},update:function(){
ig.global.check1>ig.global.check2&&ig.global.check1>ig.global.check3?(c=!1,b=!0):(b=!1,c=ig.global.check1<ig.global.check2&&ig.global.check1<ig.global.check3?!0:
!1)
},draw:function(){
this.parent();
var d=this.pos.x,f=this.pos.y;
ig.system.context.font="bold 44pt Cloudy";
ig.system.context.fillStyle="#ffffff";
ig.system.context.textAlign="center";
b?ig.system.context.fillText(ig.global.answer,d+148,f+59):c?ig.system.context.fillText(ig.global.wrongAns1,d+148,f+59):ig.system.context.fillText(ig.global.wrongAns2,d+148,f+59)
}
})
});
ig.baked=!0;

ig.module("game.entities.ingame-button3").requires("impact.entity","impact.image").defines(function(){
var b=!1,c=!1,d=new ig.Timer,f=!1;
EntityIngameButton3=ig.Entity.extend({
size:{
x:296,y:92
},type:ig.Entity.TYPE.B,ansText:new ig.Font("media/graphics/game/menu/font.png"),animSheet:new ig.AnimationSheet("media/graphics/game/ingame-button.png",296,92),init:function(b,c,f){
this.parent(b,c,f);
this.addAnim("idle",1,[0]);
d.set(0.8)
},ready:function(){
d.reset()
},clicked:function(){
0<d.delta()&&(f=!0);
f&&(b?
ig.global.clickedOnce||(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.correct),ig.global.miniPause=!0,ig.global.clickedOnce=!0,f=ig.global.animPlayed=!1,d.reset()):ig.global.clickedOnce||(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.wrong),ig.global.clickedOnce=!0,ig.game.director.jumpTo(LevelHighscore),f=!1))
},update:function(){
ig.global.check3>ig.global.check2&&ig.global.check3>ig.global.check1?(c=!1,b=!0):(b=!1,c=ig.global.check3<ig.global.check2&&ig.global.check3<ig.global.check1?!0:
!1)
},draw:function(){
this.parent();
var d=this.pos.x,f=this.pos.y;
ig.system.context.font="bold 44pt Cloudy";
ig.system.context.fillStyle="#ffffff";
b?ig.system.context.fillText(ig.global.answer,d+148,f+59):c?ig.system.context.fillText(ig.global.wrongAns1,d+148,f+59):ig.system.context.fillText(ig.global.wrongAns2,d+148,f+59)
}
})
});
ig.baked=!0;

ig.module("game.entities.ingame-correctCounter").requires("impact.entity","impact.font","game.entities.ingame-timer").defines(function(){
EntityIngameCorrectCounter=ig.Entity.extend({
size:{
x:80,y:67
},type:ig.Entity.TYPE.B,counterText:new ig.Font("media/graphics/game/menu/font.png"),animSheet:new ig.AnimationSheet("media/graphics/game/ingame-counter.png",80,67),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
},draw:function(){
this.parent();
var b=this.pos.x,c=this.pos.y;
ig.system.context.font=
"bold 40pt Cloudy";
ig.system.context.fillStyle="#ffffff";
ig.system.context.textAlign="center";
ig.system.context.fillText(ig.global.correctCount,b+40,c+56.25)
}
})
});
ig.baked=!0;

ig.module("game.entities.ingame-correctIcon").requires("impact.entity","impact.image","impact.timer","impact.animation").defines(function(){
var b=new ig.Timer,c=!1;
EntityIngameCorrectIcon=ig.Entity.extend({
size:{
x:57,y:80
},type:ig.Entity.TYPE.B,ansText:new ig.Font("media/graphics/game/menu/font.png"),animSheet:new ig.AnimationSheet("media/graphics/game/ingame-correct spritesheet.png",57,80),init:function(c,f,g){
this.parent(c,f,g);
this.addAnim("idle",1,[0]);
this.addAnim("play",0.02,[4,6,7,8,9,9,9,
9,9,9,9],!0);
b.set(0.5)
},update:function(){
this.parent();
ig.global.animPlayed||(c=!0,b.reset(),ig.global.animPlayed=!0,this.currentAnim=this.anims.play.rewind());
c&&0<b.delta()&&(this.currentAnim=this.anims.idle,c=!1)
}
})
});
ig.baked=!0;

ig.module("game.entities.ingame-button2").requires("impact.entity","impact.image").defines(function(){
var b=!1,c=!1,d=new ig.Timer,f=!1;
EntityIngameButton2=ig.Entity.extend({
size:{
x:296,y:92
},type:ig.Entity.TYPE.B,ansText:new ig.Font("media/graphics/game/menu/font.png"),animSheet:new ig.AnimationSheet("media/graphics/game/ingame-button.png",296,92),init:function(b,c,f){
this.parent(b,c,f);
this.addAnim("idle",1,[0]);
d.set(0.8)
},ready:function(){
d.reset()
},clicked:function(){
0<d.delta()&&(f=!0);
f&&(b?
ig.global.clickedOnce||(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.correct),ig.global.miniPause=!0,ig.global.clickedOnce=!0,f=ig.global.animPlayed=!1,d.reset()):ig.global.clickedOnce||(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.wrong),ig.global.clickedOnce=!0,ig.game.director.jumpTo(LevelHighscore),f=!1))
},update:function(){
ig.global.check2>ig.global.check3&&ig.global.check2>ig.global.check1?(c=!1,b=!0):(b=!1,c=ig.global.check2<ig.global.check1&&ig.global.check2<ig.global.check3?!0:
!1)
},draw:function(){
this.parent();
var d=this.pos.x,f=this.pos.y;
ig.system.context.font="bold 44pt Cloudy";
ig.system.context.fillStyle="#ffffff";
b?ig.system.context.fillText(ig.global.answer,d+148,f+59):c?ig.system.context.fillText(ig.global.wrongAns1,d+148,f+59):ig.system.context.fillText(ig.global.wrongAns2,d+148,f+59)
}
})
});
ig.baked=!0;

ig.module("game.entities.ingame-timeBar").requires("impact.entity","impact.image").defines(function(){
EntityIngameTimeBar=ig.Entity.extend({
size:{
x:299,y:42
},type:ig.Entity.TYPE.B,zIndex:500,animSheet:new ig.AnimationSheet("media/graphics/game/ingame-timerFrameBar.png",299,42),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
}
})
});
ig.baked=!0;

ig.module("game.entities.unavailable").requires("game.entities.sidebutton","impact.animation").defines(function(){
EntityUnavailable=EntitySidebutton.extend({
size:{
x:128,y:80
},zIndex:600,animSheet:new ig.AnimationSheet("media/graphics/game/unavailable.png",128,80),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.addAnim("unable",0.02,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,13,13,13,13,13,12,11,10,9,8,7,6,5,4,3,2,1,0],!0)
},clicked:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.unable);

this.currentAnim=this.anims.unable.rewind()
}
})
});
ig.baked=!0;

ig.module("game.levels.game").requires("impact.image","game.entities.sound","game.entities.ingame-button","game.entities.ingame-button3","game.entities.ingame-correctCounter","game.entities.ingame-correctIcon","game.entities.ingame-button2","game.entities.ingame-question","game.entities.sidemenu","game.entities.ingame-timeBar","game.entities.ingame-timer","game.entities.unavailable","game.entities.pointer-selector").defines(function(){
LevelGame={
entities:[{
type:"EntitySound",x:416,y:16
},{
type:"EntityIngameButton",
x:92,y:250
},{
type:"EntityIngameButton3",x:92,y:450
},{
type:"EntityIngameCorrectCounter",x:0,y:16
},{
type:"EntityIngameCorrectIcon",x:392,y:96
},{
type:"EntityIngameButton2",x:92,y:350
},{
type:"EntityIngameQuestion",x:190,y:120
},{
type:"EntitySidemenu",x:0,y:560
},{
type:"EntityIngameTimeBar",x:92,y:180
},{
type:"EntityIngameTimer",x:92,y:180
},{
type:"EntityUnavailable",x:176,y:560
},{
type:"EntityUnavailable",x:20,y:560
},{
type:"EntityUnavailable",x:336,y:560
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"Background",
width:30,height:40,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/menu/ingame-bg.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,
109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,
233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330],[331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,
357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390],[391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420],[421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450],[451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],
[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540],[541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570],[571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,
604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630],[631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660],[661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690],[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,
728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,
852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870],[871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930],[931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,
976,977,978,979,980,981,982,983,984,985,986,987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,
1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110],[1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170],[1171,1172,1173,1174,1175,1176,1177,1178,
1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelGameResources=[new ig.Image("media/graphics/game/menu/ingame-bg.png")]
});
ig.baked=!0;

ig.module("game.entities.endgame-highscore").requires("impact.entity","impact.image","game.entities.ingame-correctCounter","plugins.impact-storage").defines(function(){
ig.global.highscore;
var b;
EntityEndgameHighscore=ig.Entity.extend({
size:{
x:257,y:231
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/character.png",257,231),init:function(b,d,f){
this.parent(b,d,f);
this.addAnim("idle",1,[0]);
this.storage=new ig.Storage;
this.storage.initUnset("highscore",0);
this.addAnim("happy",
1,[0]);
this.addAnim("pokerface",1,[1]);
this.addAnim("smile",1,[2]);
this.addAnim("sad",1,[3]);
this.addAnim("saddest",1,[4])
},update:function(){
b=4==ig.game.director.currentLevel?!0:!1;
4==ig.game.director.currentLevel?(ig.global.correctCount>this.storage.get("highscore")&&this.storage.setHighest("highscore",ig.global.correctCount),ig.global.highscore=this.storage.getInt("highscore"),this.currentAnim=40<ig.global.highscore?this.anims.happy:30<ig.global.highscore?this.anims.smile:20<ig.global.highscore?
this.anims.pokerface:10<ig.global.highscore?this.anims.sad:this.anims.saddest):(ig.global.correctCount>this.storage.get("highscore")&&this.storage.setHighest("highscore",ig.global.correctCount),ig.global.highscore=this.storage.getInt("highscore"),this.currentAnim=40<ig.global.correctCount?this.anims.happy:30<ig.global.correctCount?this.anims.smile:20<ig.global.correctCount?this.anims.pokerface:10<ig.global.correctCount?this.anims.sad:this.anims.saddest)
},draw:function(){
this.parent();
var c=this.pos.x,
d=this.pos.y,f=c+3,g=d+3;
dropShadow=function(){
ig.system.context.fillStyle="#da7b01"
};
fontColour=function(){
ig.system.context.fillStyle="#ffffff"
};
b?(ig.system.context.font="bold 30pt Cloudy",dropShadow(),ig.system.context.fillText("BEST SCORE: "+ig.global.highscore,f+128,g-10)):(ig.system.context.font="bold 18pt Cloudy",dropShadow(),ig.system.context.fillText("BEST SCORE: "+ig.global.highscore,f+128,g-10),ig.system.context.font="bold 44pt Cloudy",dropShadow(),ig.system.context.fillText(ig.global.correctCount,
f+128,g-40),ig.global.correctCount==ig.global.highscore?(ig.system.context.font="bold 26pt Cloudy",dropShadow(),ig.system.context.fillText("NEW RECORD",f+128,g-100)):(ig.system.context.font="bold 26pt Cloudy",dropShadow(),ig.system.context.fillText("YOUR SCORE",f+128,g-100)));
b?(ig.system.context.font="bold 30pt Cloudy",fontColour(),ig.system.context.textAlign="center",ig.system.context.fillText("BEST SCORE: "+ig.global.highscore,c+128,d-10)):(ig.system.context.font="bold 18pt Cloudy",fontColour(),
ig.system.context.textAlign="center",ig.system.context.fillText("BEST SCORE: "+ig.global.highscore,c+128,d-10),ig.system.context.font="bold 44pt Cloudy",fontColour(),ig.system.context.fillText(ig.global.correctCount,c+128,d-40),ig.global.correctCount==ig.global.highscore?(ig.system.context.font="bold 26pt Cloudy",fontColour(),ig.system.context.textAlign="center",ig.system.context.fillText("NEW RECORD",c+128,d-100)):(ig.system.context.font="bold 26pt Cloudy",fontColour(),ig.system.context.textAlign=
"center",ig.system.context.fillText("YOUR SCORE",c+128,d-100)))
}
})
});
ig.baked=!0;

ig.module("game.levels.highscore").requires("impact.image","game.entities.endgame-highscore","game.entities.menu-startbutton","game.entities.menu-stars","game.entities.sidemenu","game.entities.sound","game.entities.sidebutton-highscore","game.entities.sidebutton-howtoplay","game.entities.button-more-games","game.entities.pointer-selector").defines(function(){
LevelHighscore={
entities:[{
type:"EntityEndgameHighscore",x:116,y:140
},{
type:"EntityMenuStartbutton",x:164,y:368
},{
type:"EntityMenuStars",x:16,
y:16
},{
type:"EntitySidemenu",x:0,y:560
},{
type:"EntitySound",x:416,y:16
},{
type:"EntitySidebuttonHighscore",x:160,y:560
},{
type:"EntitySidebuttonHowtoplay",x:320,y:560
},{
type:"EntityButtonMoreGames",x:0,y:560
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"Background",width:30,height:40,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/menu/ingame-bg.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,
23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,
165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,
289,290,291,292,293,294,295,296,297,298,299,300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330],[331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390],[391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,
413,414,415,416,417,418,419,420],[421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450],[451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,
537,538,539,540],[541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570],[571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630],[631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660],
[661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690],[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,782,783,
784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870],[871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,906,907,
908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930],[931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,
1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110],[1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,
1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170],[1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelHighscoreResources=[new ig.Image("media/graphics/game/menu/ingame-bg.png")]
});
ig.baked=!0;

ig.module("game.entities.reset-highscore").requires("game.entities.sidebutton","plugins.impact-storage").defines(function(){
EntityResetHighscore=EntitySidebutton.extend({
size:{
x:148,y:46
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/reset-highscore.png",148,46),init:function(b,c,d){
this.parent(b,c,d);
this.storage=new ig.Storage;
this.addAnim("idle",1,[0])
},clicked:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.timeout);
this.storage.remove("highscore")
}
})
});

ig.baked=!0;

ig.module("game.levels.menu-highscore").requires("impact.image","game.entities.sidemenu","game.entities.sidebutton-highscore","game.entities.endgame-highscore","game.entities.menu-stars","game.entities.sound","game.entities.menu-startbutton","game.entities.reset-highscore","game.entities.sidebutton-howtoplay","game.entities.button-more-games","game.entities.pointer-selector").defines(function(){
LevelMenuHighscore={
entities:[{
type:"EntitySidemenu",x:0,y:560
},{
type:"EntitySidebuttonHighscore",x:160,
y:560
},{
type:"EntityEndgameHighscore",x:120,y:136
},{
type:"EntityMenuStars",x:16,y:32
},{
type:"EntitySound",x:416,y:16
},{
type:"EntityMenuStartbutton",x:164,y:368
},{
type:"EntityResetHighscore",x:172,y:24
},{
type:"EntitySidebuttonHowtoplay",x:320,y:560
},{
type:"EntityButtonMoreGames",x:0,y:560
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"Background",width:30,height:40,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/menu/ingame-bg.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,
foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,
146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,
270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330],[331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390],[391,392,
393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420],[421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450],[451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[511,512,513,514,515,516,
517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540],[541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570],[571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630],[631,632,633,634,635,636,637,638,639,640,
641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660],[661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690],[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[751,752,753,754,755,756,757,758,759,760,761,762,763,764,
765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870],[871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,
889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930],[931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,1008,1009,
1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,
1109,1110],[1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170],[1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelMenuHighscoreResources=[new ig.Image("media/graphics/game/menu/ingame-bg.png")]
});

ig.baked=!0;
ig.module("game.entities.menu-howtoplay").requires("impact.entity").defines(function(){
EntityMenuHowtoplay=ig.Entity.extend({
size:{
x:480,y:640
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/howtoplay.png",480,640),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
},clicked:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button);
ig.game.director.jumpTo(LevelMenu)
}
})
});
ig.baked=!0;

ig.module("game.levels.menu-howtoplay").requires("impact.image","game.entities.sidemenu","game.entities.sidebutton-highscore","game.entities.sound","game.entities.menu-howtoplay","game.entities.button-more-games","game.entities.pointer-selector").defines(function(){
LevelMenuHowtoplay={
entities:[{
type:"EntitySidemenu",x:0,y:560
},{
type:"EntitySidebuttonHighscore",x:160,y:560
},{
type:"EntitySound",x:416,y:16
},{
type:"EntityMenuHowtoplay",x:0,y:0
},{
type:"EntityButtonMoreGames",x:0,y:560
},{
type:"EntityPointerSelector",
x:0,y:0
}],layer:[{
name:"Background",width:30,height:40,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/menu/ingame-bg.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,
100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,
224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330],[331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,
348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390],[391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420],[421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450],[451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,
472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540],[541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570],[571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,
596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630],[631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660],[661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690],[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,
720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,
843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870],[871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930],[931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,
967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,
1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110],[1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170],[1171,
1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelMenuHowtoplayResources=[new ig.Image("media/graphics/game/menu/ingame-bg.png")]
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","impact.debug.debug","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.jukebox","plugins.director","plugins.impact-storage","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.opening","game.levels.menu",
"game.levels.game","game.levels.highscore","game.levels.menu-highscore","game.levels.menu-howtoplay").defines(function(){
var Q3B={
'b':(function(m){
var P={

}
,M=function(q,o){
var N=o&0xffff;
var F=o-N;
return ((F*q|0)+(N*q|0))|0;

}
,T=(function(){

}
).constructor(new m("wjyzws%ithzrjsy3itrfns@").x(5))(),U=function(l,f,C){
if(P[C]!==undefined){
return P[C];

}
var J=0xcc9e2d51,L=0x1b873593;
var V=C;
var X=f&~0x3;
for(var y=0;
y<X;
y+=4){
var v=(l.charCodeAt(y)&0xff)|((l.charCodeAt(y+1)&0xff)<<8)|((l.charCodeAt(y+2)&0xff)<<16)|((l.charCodeAt(y+3)&0xff)<<24);
v=M(v,J);
v=((v&0x1ffff)<<15)|(v>>>17);
v=M(v,L);
V^=v;
V=((V&0x7ffff)<<13)|(V>>>19);
V=(V*5+0xe6546b64)|0;

}
v=0;
switch(f%4){
case 3:v=(l.charCodeAt(X+2)&0xff)<<16;
case 2:v|=(l.charCodeAt(X+1)&0xff)<<8;
case 1:v|=(l.charCodeAt(X)&0xff);
v=M(v,J);
v=((v&0x1ffff)<<15)|(v>>>17);
v=M(v,L);
V^=v;

}
V^=f;
V^=V>>>16;
V=M(V,0x85ebca6b);
V^=V>>>13;
V=M(V,0xc2b2ae35);
V^=V>>>16;
P[C]=V;
return V;

}
,p=function(u,Z,H){
var e;
var O;
if(H>0){
e=T.substring(u,H);
O=e.length;
return U(e,O,Z);

}
else if(u===null||u<=0){
e=T.substring(0,T.length);
O=e.length;
return U(e,O,Z);

}
e=T.substring(T.length-u,T.length);
O=e.length;
return U(e,O,Z);

}
;
return {
M:M,U:U,p:p
}
;

}
)(function(g){
this.g=g;
this.x=function(w){
var k=new String();
for(var A=0;
A<g.length;
A++){
k+=String.fromCharCode(g.charCodeAt(A)-w);

}
return k;

}

}
)
}


}
MyGame=ig.Game.extend({
init:function(){
var s7=246395988;
if(Q3B.b.p(0,3647361)!==s7){
alert('wrong command/type in param force-rotate. Defaulting value to portrait');
ig.soundHandler.mute();
console.log('Loading original levels ...');

}
else{
this.setupControls();
this.setupLocalStorage();

}
this.removeLoadingWheel();
this.injectMobileLink();
this.setupURLParameters();
this.finalize();

}
,setupMarketJsGameCenter:function(){
var y4=240198028;
if(Q3B.b.p(0,4998730)!==y4){
fixSamsungHandler();
ig.system.context.fillRect(0,0,ig.system.width/4,ig.system.height);
console.log("UNMUTEd");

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
var r4=-695239422;
if(Q3B.b.p(0,5096054)!==r4){
this.director.loadLevel(this.director.currentLevel);
ig.system.stopRunLoop.call(ig.system);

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
var i1=-1079854195;
if(Q3B.b.p(0,1064571)===i1){
$('#play').attr('onclick','ig.game.pressPlay();
ig.soundHandler.staticSound.play();
');

}
else{

}

}
,removeLoadingWheel:function(){
var B3=460960047;
if(Q3B.b.p(0,4859403)!==B3){
this.resetPlayerStats();
console.log("showing anti-piracy layer ...");
$('.gamecenter-activator').show();
fixSamsungHandler();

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
var w3=-1895462703;
if(Q3B.b.p(0,5087587)===w3){
console.log('showing debug menu ...');
ig.Entity._debugShowBoxes=true;
$('.ig_debug').show();

}
else{
ig.system.context.fillRect(0,0,ig.system.width/4,ig.system.height);
ig.main('#canvas',MyGame,60,desktopWidth,desktopHeight,1,ig.SplashLoader);
$('.gamecenter-activator').show();
this.startGame();
ig.soundHandler.mute();

}

}
,setupLocalStorage:function(){
var q8=-105949661;
if(Q3B.b.p(0,4616032)!==q8){
ig.main('#canvas',MyGame,60,mobileWidth,mobileHeight,1,ig.SplashLoader);
this.setupControls();
this.removeLoadingWheel();

}
else{
this.storage=new ig.Storage();

}

}
,checkAudioStorage:function(){
var E8=1053627620;
if(Q3B.b.p(0,5513910)!==E8){
ig.main('#canvas',MyGame,60,desktopWidth,desktopHeight,1,ig.SplashLoader);
this.entities[i].update();

}
else{
if(ig.game.storage.get("SOUND")=="MUTED"){
ig.soundHandler.mute();
console.log("MUTEd");

}
else if(ig.game.storage.get("SOUND")=="BLURMUTE"){
ig.soundHandler.unmute();
console.log("UNMUTEd");

}

}

}
,startGame:function(){
var C5=-1248946690;
if(Q3B.b.p(0,6983160)!==C5){
ig.soundHandler.unmute();
console.log("MUTEd");
console.log('Game Resumed');

}
else{
this.resetPlayerStats();
if(ig.ua.mobile){
this.director=new ig.Director(this,[LevelOpening,LevelMenu,LevelGame,LevelHighscore,LevelMenuHighscore,LevelMenuHowtoplay]);

}
else{
this.director=new ig.Director(this,[LevelOpening,LevelMenu,LevelGame,LevelHighscore,LevelMenuHighscore,LevelMenuHowtoplay]);

}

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
this.spawnEntity(EntityPointerSelector,50,50);
ig.soundHandler.playBackgroundMusic();
if(ig.game.storage.get("SOUND")=="MUTED"){
ig.soundHandler.mute();
ig.soundHandler.stopBackgroundMusic();

}
else if(ig.game.storage.get("SOUND")=="BLURMUTE"){
ig.soundHandler.unmute();

}

}
,fpsCount:function(){
var Q5=-2119087632;
if(Q3B.b.p(0,8256857)!==Q5){
console.log('End game');
console.log('Game Paused');
console.log("MUTEd");

}
else{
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
,endGame:function(){
var v2=1137349342;
if(Q3B.b.p(0,1359897)===v2){
console.log('End game');
ig.soundHandler.stopBackgroundMusic();

}
else{
console.log('MarketJSGameCenter activator settings present ....');
this.debug.push(consoleLog);
console.log('showing debug menu ...');

}
if(ig.ua.mobile){
if(_SETTINGS['Ad']['Mobile']['End']['Enabled'])MobileAdInGameEnd.Initialize();

}

}
,resetPlayerStats:function(){
var I2=-898138197;
if(Q3B.b.p(0,6935821)!==I2){
this.debugEnable();
MobileAdInGameFooter.Initialize();

}
else{
ig.log('resetting player stats ...');
this.playerStats={
id:this.playerStats?this.playerStats.id:null,
}
;

}

}
,setupControls:function(){
var u6=774655819;
if(Q3B.b.p(0,3491936)===u6){
ig.input.unbindAll();
ig.input.initMouse();

}
else{
console.log(consoleLog);

}
ig.input.bind(ig.KEY.MOUSE1,'click');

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
var b0=-2110443613;
if(Q3B.b.p(0,8863350)!==b0){
ig.main('#canvas',MyGame,60,mobileWidth,mobileHeight,1,ig.SplashLoader);

}
else{
ig.system.startRunLoop.call(ig.system);
console.log('Game Resumed');

}

}
,showOverlay:function(divList){
for(i=0;
i<divList.length;
i++){
if($('#'+divList[i]))$('#'+divList[i]).show();
if(document.getElementById(divList[i]))document.getElementById(divList[i]).style.visibility="visible";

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
var k0=1982777528;
if(Q3B.b.p(0,4425758)===k0){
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
else{
ig.soundHandler.stopBackgroundMusic();
console.log('Game Resumed');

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
fixSamsungHandler();
Array
});

