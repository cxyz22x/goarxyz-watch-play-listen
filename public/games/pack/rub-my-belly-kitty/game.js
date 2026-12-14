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
MarketJSGameCenter:{
Activator:{
Enabled:!1,Position:{
Top:"15%",Left:"0"
}
},API:{
Enabled:!1,Log:{
Events:{
InitializeGame:!1,EndGame:!1,Level:{
Begin:!1,End:!1,Win:!1,Lose:!1,Draw:!1
}
}
}
}
},API:{
Enabled:!1,Log:{
Events:{
InitializeGame:!1,EndGame:!1,Level:{
Begin:!1,End:!1,Win:!1,Lose:!1,Draw:!1
}
}
}
},Ad:{
Mobile:{
Preroll:{
Enabled:!1,Duration:5,Width:300,Height:250,Rotation:{
Enabled:!1,Weight:{
MobileAdInGamePreroll:40,MobileAdInGamePreroll2:40,MobileAdInGamePreroll3:20
}
}
},Header:{
Enabled:!1,Duration:5,
Width:320,Height:50,Rotation:{
Enabled:!1,Weight:{
MobileAdInGameHeader:40,MobileAdInGameHeader2:40,MobileAdInGameHeader3:20
}
}
},Footer:{
Enabled:!1,Duration:5,Width:320,Height:50,Rotation:{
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
Enabled:!1,
Link:"http://google.com",LinkEnabled:!1,NewWindow:!1,Width:166,Height:61
}
},Branding:{
Splash:{
Enabled:!1
},Logo:{
Enabled:!1,Link:"http://google.com",LinkEnabled:!1,NewWindow:!1,Width:166,Height:61
}
},MoreGames:{
Enabled:!1,Link:"",NewWindow:!0
},Gamecenter:{
Enabled:!1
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
function d(j,b,f){
if(f===c&&1===j.nodeType)if(f="data-"+b.replace(tc,"-$1").toLowerCase(),f=j.getAttribute(f),"string"==typeof f){
try{
f="true"===f?!0:"false"===f?!1:"null"===f?null:+f+""===f?+f:uc.test(f)?e.parseJSON(f):f
}catch(B){

}e.data(j,b,f)
}else f=c;
return f
}function g(j){
for(var b in j)if(!("data"===b&&e.isEmptyObject(j[b]))&&"toJSON"!==b)return!1;
return!0
}function l(){
return!1
}function n(){
return!0
}function q(j){
return!j||!j.parentNode||11===j.parentNode.nodeType
}function z(j,
b){
do j=j[b];
while(j&&1!==j.nodeType);
return j
}function r(j,b,f){
b=b||0;
if(e.isFunction(b))return e.grep(j,function(j,e){
return!!b.call(j,e,j)===f
});
if(b.nodeType)return e.grep(j,function(j){
return j===b===f
});
if("string"==typeof b){
var c=e.grep(j,function(j){
return 1===j.nodeType
});
if(vc.test(b))return e.filter(b,c,!f);
b=e.filter(b,c)
}return e.grep(j,function(j){
return 0<=e.inArray(j,b)===f
})
}function x(j){
var b=xb.split("|");
j=j.createDocumentFragment();
if(j.createElement)for(;
b.length;
)j.createElement(b.pop());

return j
}function y(j,b){
if(1===b.nodeType&&e.hasData(j)){
var f,c,v;
c=e._data(j);
var d=e._data(b,c),s=c.events;
if(s)for(f in delete d.handle,d.events={

},s){
c=0;
for(v=s[f].length;
c<v;
c++)e.event.add(b,f,s[f][c])
}d.data&&(d.data=e.extend({

},d.data))
}
}function m(j,b){
var f;
1===b.nodeType&&(b.clearAttributes&&b.clearAttributes(),b.mergeAttributes&&b.mergeAttributes(j),f=b.nodeName.toLowerCase(),"object"===f?(b.parentNode&&(b.outerHTML=j.outerHTML),e.support.html5Clone&&j.innerHTML&&!e.trim(b.innerHTML)&&
(b.innerHTML=j.innerHTML)):"input"===f&&yb.test(j.type)?(b.defaultChecked=b.checked=j.checked,b.value!==j.value&&(b.value=j.value)):"option"===f?b.selected=j.defaultSelected:"input"===f||"textarea"===f?b.defaultValue=j.defaultValue:"script"===f&&b.text!==j.text&&(b.text=j.text),b.removeAttribute(e.expando))
}function p(j){
return"undefined"!=typeof j.getElementsByTagName?j.getElementsByTagName("*"):"undefined"!=typeof j.querySelectorAll?j.querySelectorAll("*"):[]
}function t(j){
yb.test(j.type)&&(j.defaultChecked=
j.checked)
}function A(j,b){
if(b in j)return b;
for(var f=b.charAt(0).toUpperCase()+b.slice(1),e=b,c=zb.length;
c--;
)if(b=zb[c]+f,b in j)return b;
return e
}function M(j,b){
return j=b||j,"none"===e.css(j,"display")||!e.contains(j.ownerDocument,j)
}function L(j,b){
for(var f,c,v=[],d=0,s=j.length;
d<s;
d++)f=j[d],f.style&&(v[d]=e._data(f,"olddisplay"),b?(!v[d]&&"none"===f.style.display&&(f.style.display=""),""===f.style.display&&M(f)&&(v[d]=e._data(f,"olddisplay",J(f.nodeName)))):(c=Q(f,"display"),!v[d]&&"none"!==
c&&e._data(f,"olddisplay",c)));
for(d=0;
d<s;
d++)if(f=j[d],f.style&&(!b||"none"===f.style.display||""===f.style.display))f.style.display=b?v[d]||"":"none";
return j
}function D(j,b,f){
return(j=wc.exec(b))?Math.max(0,j[1]-(f||0))+(j[2]||"px"):b
}function Ya(j,b,f,c){
b=f===(c?"border":"content")?4:"width"===b?1:0;
for(var v=0;
4>b;
b+=2)"margin"===f&&(v+=e.css(j,f+ea[b],!0)),c?("content"===f&&(v-=parseFloat(Q(j,"padding"+ea[b]))||0),"margin"!==f&&(v-=parseFloat(Q(j,"border"+ea[b]+"Width"))||0)):(v+=parseFloat(Q(j,
"padding"+ea[b]))||0,"padding"!==f&&(v+=parseFloat(Q(j,"border"+ea[b]+"Width"))||0));
return v
}function K(j,b,f){
var c="width"===b?j.offsetWidth:j.offsetHeight,v=!0,d=e.support.boxSizing&&"border-box"===e.css(j,"boxSizing");
if(0>=c||null==c){
c=Q(j,b);
if(0>c||null==c)c=j.style[b];
if(ya.test(c))return c;
v=d&&(e.support.boxSizingReliable||c===j.style[b]);
c=parseFloat(c)||0
}return c+Ya(j,b,f||(d?"border":"content"),v)+"px"
}function J(j){
if(Za[j])return Za[j];
var b=e("<"+j+">").appendTo(C.body),f=b.css("display");

b.remove();
if("none"===f||""===f){
la=C.body.appendChild(la||e.extend(C.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!ma||!la.createElement)ma=(la.contentWindow||la.contentDocument).document,ma.write("<!doctype html><html><body>"),ma.close();
b=ma.body.appendChild(ma.createElement(j));
f=Q(b,"display");
C.body.removeChild(la)
}return Za[j]=f,f
}function P(j,b,f,c){
var v;
if(e.isArray(b))e.each(b,function(b,u){
f||xc.test(j)?c(j,u):P(j+"["+("object"==typeof u?b:"")+"]",u,f,c)
});
else if(!f&&
"object"===e.type(b))for(v in b)P(j+"["+v+"]",b[v],f,c);
else c(j,b)
}function za(j){
return function(b,f){
"string"!=typeof b&&(f=b,b="*");
var c,v,d=b.toLowerCase().split(fa),s=0,m=d.length;
if(e.isFunction(f))for(;
s<m;
s++)c=d[s],(v=/^\+/.test(c))&&(c=c.substr(1)||"*"),c=j[c]=j[c]||[],c[v?"unshift":"push"](f)
}
}function na(j,b,f,e,v,d){
v=v||b.dataTypes[0];
d=d||{

};
d[v]=!0;
var s;
v=j[v];
for(var m=0,g=v?v.length:0,l=j===$a;
m<g&&(l||!s);
m++)s=v[m](b,f,e),"string"==typeof s&&(!l||d[s]?s=c:(b.dataTypes.unshift(s),
s=na(j,b,f,e,s,d)));
return(l||!s)&&!d["*"]&&(s=na(j,b,f,e,"*",d)),s
}function sa(j,b){
var f,B,v=e.ajaxSettings.flatOptions||{

};
for(f in b)b[f]!==c&&((v[f]?j:B||(B={

}))[f]=b[f]);
B&&e.extend(!0,j,B)
}function Ab(){
try{
return new b.XMLHttpRequest
}catch(j){

}
}function Bb(){
return setTimeout(function(){
Aa=c
},0),Aa=e.now()
}function Cb(j,b,f){
var c,v=0,d=Ba.length,s=e.Deferred().always(function(){
delete m.elem
}),m=function(){
for(var b=Aa||Bb(),b=Math.max(0,g.startTime+g.duration-b),u=1-(b/g.duration||0),f=
0,c=g.tweens.length;
f<c;
f++)g.tweens[f].run(u);
return s.notifyWith(j,[g,u,b]),1>u&&c?b:(s.resolveWith(j,[g]),!1)
},g=s.promise({
elem:j,props:e.extend({

},b),opts:e.extend(!0,{
specialEasing:{

}
},f),originalProperties:b,originalOptions:f,startTime:Aa||Bb(),duration:f.duration,tweens:[],createTween:function(b,u){
var f=e.Tween(j,g.opts,b,u,g.opts.specialEasing[b]||g.opts.easing);
return g.tweens.push(f),f
},stop:function(b){
for(var u=0,f=b?g.tweens.length:0;
u<f;
u++)g.tweens[u].run(1);
return b?s.resolveWith(j,
[g,b]):s.rejectWith(j,[g,b]),this
}
});
b=g.props;
f=g.opts.specialEasing;
var l,p,t,n;
for(c in b)if(l=e.camelCase(c),p=f[l],t=b[c],e.isArray(t)&&(p=t[1],t=b[c]=t[0]),c!==l&&(b[l]=t,delete b[c]),(n=e.cssHooks[l])&&"expand"in n)for(c in t=n.expand(t),delete b[l],t)c in b||(b[c]=t[c],f[c]=p);
else f[l]=p;
for(;
v<d;
v++)if(c=Ba[v].call(g,j,b,g.opts))return c;
var r=g;
e.each(b,function(j,b){
for(var u=(ta[j]||[]).concat(ta["*"]),f=0,c=u.length;
f<c&&!u[f].call(r,j,b);
f++);

});
return e.isFunction(g.opts.start)&&g.opts.start.call(j,
g),e.fx.timer(e.extend(m,{
anim:g,queue:g.opts.queue,elem:j
})),g.progress(g.opts.progress).done(g.opts.done,g.opts.complete).fail(g.opts.fail).always(g.opts.always)
}function S(j,b,f,c,e){
return new S.prototype.init(j,b,f,c,e)
}function Da(j,b){
var f,c={
height:j
},e=0;
for(b=b?1:0;
4>e;
e+=2-b)f=ea[e],c["margin"+f]=c["padding"+f]=j;
return b&&(c.opacity=c.width=j),c
}function Db(j){
return e.isWindow(j)?j:9===j.nodeType?j.defaultView||j.parentWindow:!1
}var Eb,Ea,C=b.document,zc=b.location,Ac=b.navigator,Bc=
b.jQuery,Cc=b.$,Fb=Array.prototype.push,Z=Array.prototype.slice,Gb=Array.prototype.indexOf,Dc=Object.prototype.toString,ab=Object.prototype.hasOwnProperty,bb=String.prototype.trim,e=function(j,b){
return new e.fn.init(j,b,Eb)
},Fa=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Ec=/\S/,fa=/\s+/,Fc=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Gc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Hb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Hc=/^[\],:{

}\s]*$/,Ic=/(?:^|:|,)(?:\s*\[)+/g,Jc=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,Kc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,
Lc=/^-ms-/,Mc=/-([\da-z])/gi,Nc=function(j,b){
return(b+"").toUpperCase()
},Ga=function(){
C.addEventListener?(C.removeEventListener("DOMContentLoaded",Ga,!1),e.ready()):"complete"===C.readyState&&(C.detachEvent("onreadystatechange",Ga),e.ready())
},Ib={

};
e.fn=e.prototype={
constructor:e,init:function(j,b,f){
var B,v;
if(!j)return this;
if(j.nodeType)return this.context=this[0]=j,this.length=1,this;
if("string"==typeof j){
"<"===j.charAt(0)&&">"===j.charAt(j.length-1)&&3<=j.length?B=[null,j,null]:B=Gc.exec(j);

if(B&&(B[1]||!b)){
if(B[1])return b=b instanceof e?b[0]:b,v=b&&b.nodeType?b.ownerDocument||b:C,j=e.parseHTML(B[1],v,!0),Hb.test(B[1])&&e.isPlainObject(b)&&this.attr.call(j,b,!0),e.merge(this,j);
if((b=C.getElementById(B[2]))&&b.parentNode){
if(b.id!==B[2])return f.find(j);
this.length=1;
this[0]=b
}return this.context=C,this.selector=j,this
}return!b||b.jquery?(b||f).find(j):this.constructor(b).find(j)
}return e.isFunction(j)?f.ready(j):(j.selector!==c&&(this.selector=j.selector,this.context=j.context),e.makeArray(j,
this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return Z.call(this)
},get:function(j){
return null==j?this.toArray():0>j?this[this.length+j]:this[j]
},pushStack:function(j,b,f){
j=e.merge(this.constructor(),j);
return j.prevObject=this,j.context=this.context,"find"===b?j.selector=this.selector+(this.selector?" ":"")+f:b&&(j.selector=this.selector+"."+b+"("+f+")"),j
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
return this.pushStack(e.map(this,function(b,f){
return j.call(b,f,b)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Fb,sort:[].sort,splice:[].splice
};
e.fn.init.prototype=e.fn;
e.extend=e.fn.extend=function(){
var j,b,
f,B,v,d,s=arguments[0]||{

},m=1,g=arguments.length,l=!1;
"boolean"==typeof s&&(l=s,s=arguments[1]||{

},m=2);
"object"!=typeof s&&!e.isFunction(s)&&(s={

});
for(g===m&&(s=this,--m);
m<g;
m++)if(null!=(j=arguments[m]))for(b in j)f=s[b],B=j[b],s!==B&&(l&&B&&(e.isPlainObject(B)||(v=e.isArray(B)))?(v?(v=!1,d=f&&e.isArray(f)?f:[]):d=f&&e.isPlainObject(f)?f:{

},s[b]=e.extend(l,d,B)):B!==c&&(s[b]=B));
return s
};
e.extend({
noConflict:function(j){
return b.$===e&&(b.$=Cc),j&&b.jQuery===e&&(b.jQuery=Bc),e
},isReady:!1,readyWait:1,
holdReady:function(j){
j?e.readyWait++:e.ready(!0)
},ready:function(j){
if(!(!0===j?--e.readyWait:e.isReady)){
if(!C.body)return setTimeout(e.ready,1);
e.isReady=!0;
!0!==j&&0<--e.readyWait||(Ea.resolveWith(C,[e]),e.fn.trigger&&e(C).trigger("ready").off("ready"))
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
j?String(j):Ib[Dc.call(j)]||"object"
},isPlainObject:function(j){
if(!j||"object"!==e.type(j)||j.nodeType||e.isWindow(j))return!1;
try{
if(j.constructor&&!ab.call(j,"constructor")&&!ab.call(j.constructor.prototype,"isPrototypeOf"))return!1
}catch(b){
return!1
}for(var f in j);
return f===c||ab.call(j,f)
},isEmptyObject:function(j){
for(var b in j)return!1;
return!0
},error:function(j){
throw Error(j);

},parseHTML:function(j,b,f){
var c;
return!j||"string"!=typeof j?null:("boolean"==typeof b&&(f=b,b=0),b=b||C,(c=
Hb.exec(j))?[b.createElement(c[1])]:(c=e.buildFragment([j],b,f?null:[]),e.merge([],(c.cacheable?e.clone(c.fragment):c.fragment).childNodes)))
},parseJSON:function(j){
if(!j||"string"!=typeof j)return null;
j=e.trim(j);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(j);
if(Hc.test(j.replace(Jc,"@").replace(Kc,"]").replace(Ic,"")))return(new Function("return "+j))();
e.error("Invalid JSON: "+j)
},parseXML:function(j){
var u,f;
if(!j||"string"!=typeof j)return null;
try{
b.DOMParser?(f=new DOMParser,u=f.parseFromString(j,
"text/xml")):(u=new ActiveXObject("Microsoft.XMLDOM"),u.async="false",u.loadXML(j))
}catch(B){
u=c
}return(!u||!u.documentElement||u.getElementsByTagName("parsererror").length)&&e.error("Invalid XML: "+j),u
},noop:function(){

},globalEval:function(j){
j&&Ec.test(j)&&(b.execScript||function(j){
b.eval.call(b,j)
})(j)
},camelCase:function(j){
return j.replace(Lc,"ms-").replace(Mc,Nc)
},nodeName:function(j,b){
return j.nodeName&&j.nodeName.toLowerCase()===b.toLowerCase()
},each:function(j,b,f){
var B,v=0,d=j.length,
s=d===c||e.isFunction(j);
if(f)if(s)for(B in j){
if(!1===b.apply(j[B],f))break
}else for(;
v<d&&!1!==b.apply(j[v++],f);
);
else if(s)for(B in j){
if(!1===b.call(j[B],B,j[B]))break
}else for(;
v<d&&!1!==b.call(j[v],v,j[v++]);
);
return j
},trim:bb&&!bb.call("\ufeff\u00a0")?function(j){
return null==j?"":bb.call(j)
}:function(j){
return null==j?"":(j+"").replace(Fc,"")
},makeArray:function(j,b){
var f,c=b||[];
return null!=j&&(f=e.type(j),null==j.length||"string"===f||"function"===f||"regexp"===f||e.isWindow(j)?Fb.call(c,
j):e.merge(c,j)),c
},inArray:function(j,b,f){
var c;
if(b){
if(Gb)return Gb.call(b,j,f);
c=b.length;
for(f=f?0>f?Math.max(0,c+f):f:0;
f<c;
f++)if(f in b&&b[f]===j)return f
}return-1
},merge:function(j,b){
var f=b.length,e=j.length,v=0;
if("number"==typeof f)for(;
v<f;
v++)j[e++]=b[v];
else for(;
b[v]!==c;
)j[e++]=b[v++];
return j.length=e,j
},grep:function(j,b,f){
var c,e=[],d=0,s=j.length;
for(f=!!f;
d<s;
d++)c=!!b(j[d],d),f!==c&&e.push(j[d]);
return e
},map:function(j,b,f){
var B,v,d=[],s=0,m=j.length;
if(j instanceof e||
m!==c&&"number"==typeof m&&(0<m&&j[0]&&j[m-1]||0===m||e.isArray(j)))for(;
s<m;
s++)B=b(j[s],s,f),null!=B&&(d[d.length]=B);
else for(v in j)B=b(j[v],v,f),null!=B&&(d[d.length]=B);
return d.concat.apply([],d)
},guid:1,proxy:function(j,b){
var f,B,v;
return"string"==typeof b&&(f=j[b],b=j,j=f),e.isFunction(j)?(B=Z.call(arguments,2),v=function(){
return j.apply(b,B.concat(Z.call(arguments)))
},v.guid=j.guid=j.guid||e.guid++,v):c
},access:function(j,b,f,B,v,d,s){
var m,g=null==f,l=0,p=j.length;
if(f&&"object"==typeof f){
for(l in f)e.access(j,
b,l,f[l],1,d,B);
v=1
}else if(B!==c){
m=s===c&&e.isFunction(B);
g&&(m?(m=b,b=function(j,b,u){
return m.call(e(j),u)
}):(b.call(j,B),b=null));
if(b)for(;
l<p;
l++)b(j[l],f,m?B.call(j[l],l,b(j[l],f)):B,s);
v=1
}return v?j:g?b.call(j):p?b(j[0],f):d
},now:function(){
return(new Date).getTime()
}
});
e.ready.promise=function(j){
if(!Ea)if(Ea=e.Deferred(),"complete"===C.readyState)setTimeout(e.ready,1);
else if(C.addEventListener)C.addEventListener("DOMContentLoaded",Ga,!1),b.addEventListener("load",e.ready,!1);
else{
C.attachEvent("onreadystatechange",
Ga);
b.attachEvent("onload",e.ready);
var u=!1;
try{
u=null==b.frameElement&&C.documentElement
}catch(f){

}u&&u.doScroll&&function v(){
if(!e.isReady){
try{
u.doScroll("left")
}catch(j){
return setTimeout(v,50)
}e.ready()
}
}()
}return Ea.promise(j)
};
e.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(j,b){
Ib["[object "+b+"]"]=b.toLowerCase()
});
Eb=e(C);
var Jb={

};
e.Callbacks=function(j){
var b;
if("string"==typeof j){
if(!(b=Jb[j])){
b=j;
var f=Jb[b]={

};
b=(e.each(b.split(fa),function(j,
b){
f[b]=!0
}),f)
}
}else b=e.extend({

},j);
j=b;
var B,v,d,s,m,g,l=[],p=!j.once&&[],t=function(b){
B=j.memory&&b;
v=!0;
g=s||0;
s=0;
m=l.length;
for(d=!0;
l&&g<m;
g++)if(!1===l[g].apply(b[0],b[1])&&j.stopOnFalse){
B=!1;
break
}d=!1;
l&&(p?p.length&&t(p.shift()):B?l=[]:n.disable())
},n={
add:function(){
if(l){
var b=l.length;
(function yc(b){
e.each(b,function(b,u){
var f=e.type(u);
"function"===f&&(!j.unique||!n.has(u))?l.push(u):u&&u.length&&"string"!==f&&yc(u)
})
})(arguments);
d?m=l.length:B&&(s=b,t(B))
}return this
},remove:function(){
return l&&
e.each(arguments,function(j,b){
for(var u;
-1<(u=e.inArray(b,l,u));
)l.splice(u,1),d&&(u<=m&&m--,u<=g&&g--)
}),this
},has:function(j){
return-1<e.inArray(j,l)
},empty:function(){
return l=[],this
},disable:function(){
return l=p=B=c,this
},disabled:function(){
return!l
},lock:function(){
return p=c,B||n.disable(),this
},locked:function(){
return!p
},fireWith:function(j,b){
return b=b||[],b=[j,b.slice?b.slice():b],l&&(!v||p)&&(d?p.push(b):t(b)),this
},fire:function(){
return n.fireWith(this,arguments),this
},fired:function(){
return!!v
}
};

return n
};
e.extend({
Deferred:function(j){
var b=[["resolve","done",e.Callbacks("once memory"),"resolved"],["reject","fail",e.Callbacks("once memory"),"rejected"],["notify","progress",e.Callbacks("memory")]],f="pending",c={
state:function(){
return f
},always:function(){
return d.done(arguments).fail(arguments),this
},then:function(){
var j=arguments;
return e.Deferred(function(f){
e.each(b,function(b,u){
var c=u[0],B=j[b];
d[u[1]](e.isFunction(B)?function(){
var j=B.apply(this,arguments);
j&&e.isFunction(j.promise)?
j.promise().done(f.resolve).fail(f.reject).progress(f.notify):f[c+"With"](this===d?f:this,[j])
}:f[c])
});
j=null
}).promise()
},promise:function(j){
return null!=j?e.extend(j,c):c
}
},d={

};
return c.pipe=c.then,e.each(b,function(j,e){
var m=e[2],g=e[3];
c[e[1]]=m.add;
g&&m.add(function(){
f=g
},b[j^1][2].disable,b[2][2].lock);
d[e[0]]=m.fire;
d[e[0]+"With"]=m.fireWith
}),c.promise(d),j&&j.call(d,d),d
},when:function(j){
var b=0,f=Z.call(arguments),c=f.length,d=1!==c||j&&e.isFunction(j.promise)?c:0,m=1===d?j:e.Deferred(),
s=function(j,b,u){
return function(f){
b[j]=this;
u[j]=1<arguments.length?Z.call(arguments):f;
u===g?m.notifyWith(b,u):--d||m.resolveWith(b,u)
}
},g,l,p;
if(1<c){
g=Array(c);
l=Array(c);
for(p=Array(c);
b<c;
b++)f[b]&&e.isFunction(f[b].promise)?f[b].promise().done(s(b,p,f)).fail(m.reject).progress(s(b,l,g)):--d
}return d||m.resolveWith(p,f),m.promise()
}
});
var Oc=e,cb,O,Ha,ga,Ia,Ja,T,ha,Ka,db,ua,Kb,H=C.createElement("div");
H.setAttribute("className","t");
H.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";

Ha=H.getElementsByTagName("*");
ga=H.getElementsByTagName("a")[0];
ga.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Ha||!Ha.length)cb={

};
else{
Ia=C.createElement("select");
Ja=Ia.appendChild(C.createElement("option"));
T=H.getElementsByTagName("input")[0];
O={
leadingWhitespace:3===H.firstChild.nodeType,tbody:!H.getElementsByTagName("tbody").length,htmlSerialize:!!H.getElementsByTagName("link").length,style:/top/.test(ga.getAttribute("style")),hrefNormalized:"/a"===ga.getAttribute("href"),opacity:/^0.5/.test(ga.style.opacity),
cssFloat:!!ga.style.cssFloat,checkOn:"on"===T.value,optSelected:Ja.selected,getSetAttribute:"t"!==H.className,enctype:!!C.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==C.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===C.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
T.checked=!0;
O.noCloneChecked=T.cloneNode(!0).checked;

Ia.disabled=!0;
O.optDisabled=!Ja.disabled;
try{
delete H.test
}catch(Qd){
O.deleteExpando=!1
}!H.addEventListener&&H.attachEvent&&H.fireEvent&&(H.attachEvent("onclick",Kb=function(){
O.noCloneEvent=!1
}),H.cloneNode(!0).fireEvent("onclick"),H.detachEvent("onclick",Kb));
T=C.createElement("input");
T.value="t";
T.setAttribute("type","radio");
O.radioValue="t"===T.value;
T.setAttribute("checked","checked");
T.setAttribute("name","t");
H.appendChild(T);
ha=C.createDocumentFragment();
ha.appendChild(H.lastChild);
O.checkClone=
ha.cloneNode(!0).cloneNode(!0).lastChild.checked;
O.appendChecked=T.checked;
ha.removeChild(T);
ha.appendChild(H);
if(H.attachEvent)for(db in{
submit:!0,change:!0,focusin:!0
})Ka="on"+db,(ua=Ka in H)||(H.setAttribute(Ka,"return;
"),ua="function"==typeof H[Ka]),O[db+"Bubbles"]=ua;
cb=(e(function(){
var j,u,f,c,e=C.getElementsByTagName("body")[0];
e&&(j=C.createElement("div"),j.style.cssText="visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",e.insertBefore(j,e.firstChild),u=C.createElement("div"),
j.appendChild(u),u.innerHTML="<table><tr><td></td><td>t</td></tr></table>",f=u.getElementsByTagName("td"),f[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",ua=0===f[0].offsetHeight,f[0].style.display="",f[1].style.display="none",O.reliableHiddenOffsets=ua&&0===f[0].offsetHeight,u.innerHTML="",u.style.cssText="box-sizing:border-box;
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
4===u.offsetWidth,O.doesNotIncludeMarginInBodyOffset=1!==e.offsetTop,b.getComputedStyle&&(O.pixelPosition="1%"!==(b.getComputedStyle(u,null)||{

}).top,O.boxSizingReliable="4px"===(b.getComputedStyle(u,null)||{
width:"4px"
}).width,c=C.createElement("div"),c.style.cssText=u.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",c.style.marginRight=c.style.width="0",u.style.width="1px",u.appendChild(c),O.reliableMarginRight=!parseFloat((b.getComputedStyle(c,null)||{

}).marginRight)),
"undefined"!=typeof u.style.zoom&&(u.innerHTML="",u.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",O.inlineBlockNeedsLayout=3===u.offsetWidth,u.style.display="block",u.style.overflow="visible",u.innerHTML="<div></div>",u.firstChild.style.width="5px",O.shrinkWrapBlocks=3!==u.offsetWidth,j.style.zoom=1),e.removeChild(j))
}),ha.removeChild(H),Ha=ga=Ia=Ja=T=ha=H=null,O)
}Oc.support=cb;
var uc=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,tc=/([A-Z])/g;

e.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(e.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(j){
return j=j.nodeType?e.cache[j[e.expando]]:j[e.expando],!!j&&!g(j)
},data:function(j,b,f,B){
if(e.acceptData(j)){
var d,m,s=e.expando,g="string"==typeof b,l=j.nodeType,p=l?e.cache:j,t=l?j[s]:j[s]&&s;
if(t&&p[t]&&(B||p[t].data)||!(g&&f===c)){
t||(l?j[s]=t=e.deletedIds.pop()||e.guid++:t=s);
p[t]||(p[t]={

},
l||(p[t].toJSON=e.noop));
if("object"==typeof b||"function"==typeof b)B?p[t]=e.extend(p[t],b):p[t].data=e.extend(p[t].data,b);
return d=p[t],B||(d.data||(d.data={

}),d=d.data),f!==c&&(d[e.camelCase(b)]=f),g?(m=d[b],null==m&&(m=d[e.camelCase(b)])):m=d,m
}
}
},removeData:function(j,b,f){
if(e.acceptData(j)){
var c,d,m,s=j.nodeType,l=s?e.cache:j,p=s?j[e.expando]:e.expando;
if(l[p]){
if(b&&(c=f?l[p]:l[p].data)){
e.isArray(b)||(b in c?b=[b]:(b=e.camelCase(b),b in c?b=[b]:b=b.split(" ")));
d=0;
for(m=b.length;
d<m;
d++)delete c[b[d]];

if(!(f?g:e.isEmptyObject)(c))return
}if(f||!(delete l[p].data,!g(l[p])))s?e.cleanData([j],!0):e.support.deleteExpando||l!=l.window?delete l[p]:l[p]=null
}
}
},_data:function(j,b,f){
return e.data(j,b,f,!0)
},acceptData:function(j){
var b=j.nodeName&&e.noData[j.nodeName.toLowerCase()];
return!b||!0!==b&&j.getAttribute("classid")===b
}
});
e.fn.extend({
data:function(j,b){
var f,B,v,m,s,g=this[0],l=0,p=null;
if(j===c){
if(this.length&&(p=e.data(g),1===g.nodeType&&!e._data(g,"parsedAttrs"))){
v=g.attributes;
for(s=v.length;
l<
s;
l++)m=v[l].name,m.indexOf("data-")||(m=e.camelCase(m.substring(5)),d(g,m,p[m]));
e._data(g,"parsedAttrs",!0)
}return p
}return"object"==typeof j?this.each(function(){
e.data(this,j)
}):(f=j.split(".",2),f[1]=f[1]?"."+f[1]:"",B=f[1]+"!",e.access(this,function(b){
if(b===c)return p=this.triggerHandler("getData"+B,[f[0]]),p===c&&g&&(p=e.data(g,j),p=d(g,j,p)),p===c&&f[1]?this.data(f[0]):p;
f[1]=b;
this.each(function(){
var u=e(this);
u.triggerHandler("setData"+B,f);
e.data(this,j,b);
u.triggerHandler("changeData"+
B,f)
})
},null,b,1<arguments.length,null,!1))
},removeData:function(j){
return this.each(function(){
e.removeData(this,j)
})
}
});
e.extend({
queue:function(j,b,f){
var c;
if(j)return b=(b||"fx")+"queue",c=e._data(j,b),f&&(!c||e.isArray(f)?c=e._data(j,b,e.makeArray(f)):c.push(f)),c||[]
},dequeue:function(j,b){
b=b||"fx";
var f=e.queue(j,b),c=f.length,d=f.shift(),m=e._queueHooks(j,b),s=function(){
e.dequeue(j,b)
};
"inprogress"===d&&(d=f.shift(),c--);
d&&("fx"===b&&f.unshift("inprogress"),delete m.stop,d.call(j,s,m));

!c&&m&&m.empty.fire()
},_queueHooks:function(j,b){
var f=b+"queueHooks";
return e._data(j,f)||e._data(j,f,{
empty:e.Callbacks("once memory").add(function(){
e.removeData(j,b+"queue",!0);
e.removeData(j,f,!0)
})
})
}
});
e.fn.extend({
queue:function(j,b){
var f=2;
return"string"!=typeof j&&(b=j,j="fx",f--),arguments.length<f?e.queue(this[0],j):b===c?this:this.each(function(){
var f=e.queue(this,j,b);
e._queueHooks(this,j);
"fx"===j&&"inprogress"!==f[0]&&e.dequeue(this,j)
})
},dequeue:function(j){
return this.each(function(){
e.dequeue(this,
j)
})
},delay:function(j,b){
return j=e.fx?e.fx.speeds[j]||j:j,b=b||"fx",this.queue(b,function(b,u){
var c=setTimeout(b,j);
u.stop=function(){
clearTimeout(c)
}
})
},clearQueue:function(j){
return this.queue(j||"fx",[])
},promise:function(j,b){
var f,d=1,v=e.Deferred(),m=this,s=this.length,g=function(){
--d||v.resolveWith(m,[m])
};
"string"!=typeof j&&(b=j,j=c);
for(j=j||"fx";
s--;
)(f=e._data(m[s],j+"queueHooks"))&&f.empty&&(d++,f.empty.add(g));
return g(),v.promise(b)
}
});
var ba,Lb,Mb,Nb=/[\t\r\n]/g,Pc=/\r/g,Qc=/^(?:button|input)$/i,
Rc=/^(?:button|input|object|select|textarea)$/i,Sc=/^a(?:rea|)$/i,Ob=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Pb=e.support.getSetAttribute;
e.fn.extend({
attr:function(j,b){
return e.access(this,e.attr,j,b,1<arguments.length)
},removeAttr:function(j){
return this.each(function(){
e.removeAttr(this,j)
})
},prop:function(j,b){
return e.access(this,e.prop,j,b,1<arguments.length)
},removeProp:function(j){
return j=e.propFix[j]||
j,this.each(function(){
try{
this[j]=c,delete this[j]
}catch(b){

}
})
},addClass:function(j){
var b,f,c,d,m,s,g;
if(e.isFunction(j))return this.each(function(b){
e(this).addClass(j.call(this,b,this.className))
});
if(j&&"string"==typeof j){
b=j.split(fa);
f=0;
for(c=this.length;
f<c;
f++)if(d=this[f],1===d.nodeType)if(!d.className&&1===b.length)d.className=j;
else{
m=" "+d.className+" ";
s=0;
for(g=b.length;
s<g;
s++)0>m.indexOf(" "+b[s]+" ")&&(m+=b[s]+" ");
d.className=e.trim(m)
}
}return this
},removeClass:function(j){
var b,
f,d,v,m,s,g;
if(e.isFunction(j))return this.each(function(b){
e(this).removeClass(j.call(this,b,this.className))
});
if(j&&"string"==typeof j||j===c){
b=(j||"").split(fa);
s=0;
for(g=this.length;
s<g;
s++)if(d=this[s],1===d.nodeType&&d.className){
f=(" "+d.className+" ").replace(Nb," ");
v=0;
for(m=b.length;
v<m;
v++)for(;
0<=f.indexOf(" "+b[v]+" ");
)f=f.replace(" "+b[v]+" "," ");
d.className=j?e.trim(f):""
}
}return this
},toggleClass:function(j,b){
var f=typeof j,c="boolean"==typeof b;
return e.isFunction(j)?this.each(function(f){
e(this).toggleClass(j.call(this,
f,this.className,b),b)
}):this.each(function(){
if("string"===f)for(var d,m=0,s=e(this),g=b,l=j.split(fa);
d=l[m++];
)g=c?g:!s.hasClass(d),s[g?"addClass":"removeClass"](d);
else if("undefined"===f||"boolean"===f)this.className&&e._data(this,"__className__",this.className),this.className=this.className||!1===j?"":e._data(this,"__className__")||""
})
},hasClass:function(j){
j=" "+j+" ";
for(var b=0,f=this.length;
b<f;
b++)if(1===this[b].nodeType&&0<=(" "+this[b].className+" ").replace(Nb," ").indexOf(j))return!0;

return!1
},val:function(j){
var b,f,d,v=this[0];
if(arguments.length)return d=e.isFunction(j),this.each(function(f){
var s,v=e(this);
if(1===this.nodeType&&(d?s=j.call(this,f,v.val()):s=j,null==s?s="":"number"==typeof s?s+="":e.isArray(s)&&(s=e.map(s,function(j){
return null==j?"":j+""
})),b=e.valHooks[this.type]||e.valHooks[this.nodeName.toLowerCase()],!b||!("set"in b)||b.set(this,s,"value")===c))this.value=s
});
if(v)return b=e.valHooks[v.type]||e.valHooks[v.nodeName.toLowerCase()],b&&"get"in b&&(f=b.get(v,
"value"))!==c?f:(f=v.value,"string"==typeof f?f.replace(Pc,""):null==f?"":f)
}
});
e.extend({
valHooks:{
option:{
get:function(j){
var b=j.attributes.value;
return!b||b.specified?j.value:j.text
}
},select:{
get:function(j){
var b,f,c=j.selectedIndex,d=[],m=j.options,s="select-one"===j.type;
if(0>c)return null;
j=s?c:0;
for(f=s?c+1:m.length;
j<f;
j++)if(b=m[j],b.selected&&(e.support.optDisabled?!b.disabled:null===b.getAttribute("disabled"))&&(!b.parentNode.disabled||!e.nodeName(b.parentNode,"optgroup"))){
b=e(b).val();

if(s)return b;
d.push(b)
}return s&&!d.length&&m.length?e(m[c]).val():d
},set:function(j,b){
var f=e.makeArray(b);
return e(j).find("option").each(function(){
this.selected=0<=e.inArray(e(this).val(),f)
}),f.length||(j.selectedIndex=-1),f
}
}
},attrFn:{

},attr:function(j,b,f,d){
var v,m,s=j.nodeType;
if(j&&!(3===s||8===s||2===s)){
if(d&&e.isFunction(e.fn[b]))return e(j)[b](f);
if("undefined"==typeof j.getAttribute)return e.prop(j,b,f);
(d=1!==s||!e.isXMLDoc(j))&&(b=b.toLowerCase(),m=e.attrHooks[b]||(Ob.test(b)?Lb:
ba));
if(f!==c){
if(null===f){
e.removeAttr(j,b);
return
}return m&&"set"in m&&d&&(v=m.set(j,f,b))!==c?v:(j.setAttribute(b,f+""),f)
}return m&&"get"in m&&d&&null!==(v=m.get(j,b))?v:(v=j.getAttribute(b),null===v?c:v)
}
},removeAttr:function(j,b){
var f,c,d,m,s=0;
if(b&&1===j.nodeType)for(c=b.split(fa);
s<c.length;
s++)(d=c[s])&&(f=e.propFix[d]||d,m=Ob.test(d),m||e.attr(j,d,""),j.removeAttribute(Pb?d:f),m&&f in j&&(j[f]=!1))
},attrHooks:{
type:{
set:function(j,b){
if(Qc.test(j.nodeName)&&j.parentNode)e.error("type property can't be changed");

else if(!e.support.radioValue&&"radio"===b&&e.nodeName(j,"input")){
var f=j.value;
return j.setAttribute("type",b),f&&(j.value=f),b
}
}
},value:{
get:function(j,b){
return ba&&e.nodeName(j,"button")?ba.get(j,b):b in j?j.value:null
},set:function(b,c,f){
if(ba&&e.nodeName(b,"button"))return ba.set(b,c,f);
b.value=c
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",
usemap:"useMap",frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,u,f){
var d,m,g,s=b.nodeType;
if(b&&!(3===s||8===s||2===s))return g=1!==s||!e.isXMLDoc(b),g&&(u=e.propFix[u]||u,m=e.propHooks[u]),f!==c?m&&"set"in m&&(d=m.set(b,f,u))!==c?d:b[u]=f:m&&"get"in m&&null!==(d=m.get(b,u))?d:b[u]
},propHooks:{
tabIndex:{
get:function(b){
var u=b.getAttributeNode("tabindex");
return u&&u.specified?parseInt(u.value,10):Rc.test(b.nodeName)||Sc.test(b.nodeName)&&b.href?0:c
}
}
}
});
Lb={
get:function(b,
u){
var f,d=e.prop(b,u);
return!0===d||"boolean"!=typeof d&&(f=b.getAttributeNode(u))&&!1!==f.nodeValue?u.toLowerCase():c
},set:function(b,c,f){
var d;
return!1===c?e.removeAttr(b,f):(d=e.propFix[f]||f,d in b&&(b[d]=!0),b.setAttribute(f,f.toLowerCase())),f
}
};
Pb||(Mb={
name:!0,id:!0,coords:!0
},ba=e.valHooks.button={
get:function(b,u){
var f;
return f=b.getAttributeNode(u),f&&(Mb[u]?""!==f.value:f.specified)?f.value:c
},set:function(b,c,f){
var e=b.getAttributeNode(f);
return e||(e=C.createAttribute(f),b.setAttributeNode(e)),
e.value=c+""
}
},e.each(["width","height"],function(b,c){
e.attrHooks[c]=e.extend(e.attrHooks[c],{
set:function(b,j){
if(""===j)return b.setAttribute(c,"auto"),j
}
})
}),e.attrHooks.contenteditable={
get:ba.get,set:function(b,c,f){
""===c&&(c="false");
ba.set(b,c,f)
}
});
e.support.hrefNormalized||e.each(["href","src","width","height"],function(b,u){
e.attrHooks[u]=e.extend(e.attrHooks[u],{
get:function(b){
b=b.getAttribute(u,2);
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
var eb=/^(?:textarea|input|select)$/i,Qb=/^([^\.]*|)(?:\.(.+)|)$/,Tc=/(?:^|\s)hover(\.\S+|)\b/,Uc=/^key/,Vc=/^(?:mouse|contextmenu)|click/,Rb=/^(?:focusinfocus|focusoutblur)$/,Sb=function(b){
return e.event.special.hover?b:b.replace(Tc,"mouseenter$1 mouseleave$1")
};
e.event={
add:function(b,u,f,d,m){
var g,s,l,p,t,n,Ca,r,A;
if(!(3===b.nodeType||8===b.nodeType||!u||!f||!(g=e._data(b)))){
f.handler&&(Ca=f,f=Ca.handler,m=Ca.selector);

f.guid||(f.guid=e.guid++);
(l=g.events)||(g.events=l={

});
(s=g.handle)||(g.handle=s=function(b){
return"undefined"!=typeof e&&(!b||e.event.triggered!==b.type)?e.event.dispatch.apply(s.elem,arguments):c
},s.elem=b);
u=e.trim(Sb(u)).split(" ");
for(g=0;
g<u.length;
g++){
p=Qb.exec(u[g])||[];
t=p[1];
n=(p[2]||"").split(".").sort();
A=e.event.special[t]||{

};
t=(m?A.delegateType:A.bindType)||t;
A=e.event.special[t]||{

};
p=e.extend({
type:t,origType:p[1],data:d,handler:f,guid:f.guid,selector:m,needsContext:m&&e.expr.match.needsContext.test(m),
namespace:n.join(".")
},Ca);
r=l[t];
if(!r&&(r=l[t]=[],r.delegateCount=0,!A.setup||!1===A.setup.call(b,d,n,s)))b.addEventListener?b.addEventListener(t,s,!1):b.attachEvent&&b.attachEvent("on"+t,s);
A.add&&(A.add.call(b,p),p.handler.guid||(p.handler.guid=f.guid));
m?r.splice(r.delegateCount++,0,p):r.push(p);
e.event.global[t]=!0
}b=null
}
},global:{

},remove:function(b,c,f,d,m){
var g,s,l,p,t,n,r,A,x,q,y=e.hasData(b)&&e._data(b);
if(y&&(r=y.events)){
c=e.trim(Sb(c||"")).split(" ");
for(g=0;
g<c.length;
g++)if(s=Qb.exec(c[g])||
[],l=p=s[1],s=s[2],l){
A=e.event.special[l]||{

};
l=(d?A.delegateType:A.bindType)||l;
x=r[l]||[];
t=x.length;
s=s?RegExp("(^|\\.)"+s.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(n=0;
n<x.length;
n++)q=x[n],(m||p===q.origType)&&(!f||f.guid===q.guid)&&(!s||s.test(q.namespace))&&(!d||d===q.selector||"**"===d&&q.selector)&&(x.splice(n--,1),q.selector&&x.delegateCount--,A.remove&&A.remove.call(b,q));
0===x.length&&t!==x.length&&((!A.teardown||!1===A.teardown.call(b,s,y.handle))&&e.removeEvent(b,
l,y.handle),delete r[l])
}else for(l in r)e.event.remove(b,l+c[g],f,d,!0);
e.isEmptyObject(r)&&(delete y.handle,e.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(j,u,f,d){
if(!f||3!==f.nodeType&&8!==f.nodeType){
var m,g,s,l,p,t,n,r=j.type||j;
l=[];
if(!Rb.test(r+e.event.triggered)&&(0<=r.indexOf("!")&&(r=r.slice(0,-1),m=!0),0<=r.indexOf(".")&&(l=r.split("."),r=l.shift(),l.sort()),f&&!e.event.customEvent[r]||e.event.global[r]))if(j="object"==typeof j?j[e.expando]?
j:new e.Event(r,j):new e.Event(r),j.type=r,j.isTrigger=!0,j.exclusive=m,j.namespace=l.join("."),j.namespace_re=j.namespace?RegExp("(^|\\.)"+l.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,l=0>r.indexOf(":")?"on"+r:"",f){
if(j.result=c,j.target||(j.target=f),u=null!=u?e.makeArray(u):[],u.unshift(j),p=e.event.special[r]||{

},!(p.trigger&&!1===p.trigger.apply(f,u))){
n=[[f,p.bindType||r]];
if(!d&&!p.noBubble&&!e.isWindow(f)){
g=p.delegateType||r;
m=Rb.test(g+r)?f:f.parentNode;
for(s=f;
m;
m=m.parentNode)n.push([m,g]),
s=m;
s===(f.ownerDocument||C)&&n.push([s.defaultView||s.parentWindow||b,g])
}for(g=0;
g<n.length&&!j.isPropagationStopped();
g++)m=n[g][0],j.type=n[g][1],(t=(e._data(m,"events")||{

})[j.type]&&e._data(m,"handle"))&&t.apply(m,u),(t=l&&m[l])&&e.acceptData(m)&&t.apply&&!1===t.apply(m,u)&&j.preventDefault();
return j.type=r,!d&&!j.isDefaultPrevented()&&(!p._default||!1===p._default.apply(f.ownerDocument,u))&&("click"!==r||!e.nodeName(f,"a"))&&e.acceptData(f)&&l&&f[r]&&("focus"!==r&&"blur"!==r||0!==j.target.offsetWidth)&&
!e.isWindow(f)&&(s=f[l],s&&(f[l]=null),e.event.triggered=r,f[r](),e.event.triggered=c,s&&(f[l]=s)),j.result
}
}else for(g in f=e.cache,f)f[g].events&&f[g].events[r]&&e.event.trigger(j,u,f[g].handle.elem,!0)
}
},dispatch:function(j){
j=e.event.fix(j||b.event);
var u,f,d,m,g,s,l=(e._data(this,"events")||{

})[j.type]||[],p=l.delegateCount,t=Z.call(arguments),n=!j.exclusive&&!j.namespace,r=e.event.special[j.type]||{

},A=[];
t[0]=j;
j.delegateTarget=this;
if(!(r.preDispatch&&!1===r.preDispatch.call(this,j))){
if(p&&
(!j.button||"click"!==j.type))for(f=j.target;
f!=this;
f=f.parentNode||this)if(!0!==f.disabled||"click"!==j.type){
m={

};
g=[];
for(u=0;
u<p;
u++)d=l[u],s=d.selector,m[s]===c&&(m[s]=d.needsContext?0<=e(s,this).index(f):e.find(s,this,null,[f]).length),m[s]&&g.push(d);
g.length&&A.push({
elem:f,matches:g
})
}l.length>p&&A.push({
elem:this,matches:l.slice(p)
});
for(u=0;
u<A.length&&!j.isPropagationStopped();
u++){
m=A[u];
j.currentTarget=m.elem;
for(f=0;
f<m.matches.length&&!j.isImmediatePropagationStopped();
f++)if(d=m.matches[f],
n||!j.namespace&&!d.namespace||j.namespace_re&&j.namespace_re.test(d.namespace))j.data=d.data,j.handleObj=d,d=((e.event.special[d.origType]||{

}).handle||d.handler).apply(m.elem,t),d!==c&&(j.result=d,!1===d&&(j.preventDefault(),j.stopPropagation()))
}return r.postDispatch&&r.postDispatch.call(this,j),j.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,c){
return null==b.which&&(b.which=null!=c.charCode?c.charCode:c.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,e){
var f,d,m,g=e.button,s=e.fromElement;
return null==b.pageX&&null!=e.clientX&&(f=b.target.ownerDocument||C,d=f.documentElement,m=f.body,b.pageX=e.clientX+(d&&d.scrollLeft||m&&m.scrollLeft||0)-(d&&d.clientLeft||
m&&m.clientLeft||0),b.pageY=e.clientY+(d&&d.scrollTop||m&&m.scrollTop||0)-(d&&d.clientTop||m&&m.clientTop||0)),!b.relatedTarget&&s&&(b.relatedTarget=s===b.target?e.toElement:s),!b.which&&g!==c&&(b.which=g&1?1:g&2?3:g&4?2:0),b
}
},fix:function(b){
if(b[e.expando])return b;
var c,f,d=b,m=e.event.fixHooks[b.type]||{

},g=m.props?this.props.concat(m.props):this.props;
b=e.Event(d);
for(c=g.length;
c;
)f=g[--c],b[f]=d[f];
return b.target||(b.target=d.srcElement||C),3===b.target.nodeType&&(b.target=b.target.parentNode),
b.metaKey=!!b.metaKey,m.filter?m.filter(b,d):b
},special:{
load:{
noBubble:!0
},focus:{
delegateType:"focusin"
},blur:{
delegateType:"focusout"
},beforeunload:{
setup:function(b,c,f){
e.isWindow(this)&&(this.onbeforeunload=f)
},teardown:function(b,c){
this.onbeforeunload===c&&(this.onbeforeunload=null)
}
}
},simulate:function(b,c,f,d){
b=e.extend(new e.Event,f,{
type:b,isSimulated:!0,originalEvent:{

}
});
d?e.event.trigger(b,null,c):e.event.dispatch.call(c,b);
b.isDefaultPrevented()&&f.preventDefault()
}
};
e.event.handle=
e.event.dispatch;
e.removeEvent=C.removeEventListener?function(b,c,f){
b.removeEventListener&&b.removeEventListener(c,f,!1)
}:function(b,c,f){
c="on"+c;
b.detachEvent&&("undefined"==typeof b[c]&&(b[c]=null),b.detachEvent(c,f))
};
e.Event=function(b,c){
if(this instanceof e.Event)b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?n:l):this.type=b,c&&e.extend(this,c),this.timeStamp=b&&b.timeStamp||e.now(),
this[e.expando]=!0;
else return new e.Event(b,c)
};
e.Event.prototype={
preventDefault:function(){
this.isDefaultPrevented=n;
var b=this.originalEvent;
b&&(b.preventDefault?b.preventDefault():b.returnValue=!1)
},stopPropagation:function(){
this.isPropagationStopped=n;
var b=this.originalEvent;
b&&(b.stopPropagation&&b.stopPropagation(),b.cancelBubble=!0)
},stopImmediatePropagation:function(){
this.isImmediatePropagationStopped=n;
this.stopPropagation()
},isDefaultPrevented:l,isPropagationStopped:l,isImmediatePropagationStopped:l
};

e.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(b,c){
e.event.special[b]={
delegateType:c,bindType:c,handle:function(b){
var j,d=b.relatedTarget,m=b.handleObj;
if(!d||d!==this&&!e.contains(this,d))b.type=m.origType,j=m.handler.apply(this,arguments),b.type=c;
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
if(eb.test(this.nodeName)){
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
eb.test(b.nodeName)&&!e._data(b,"_change_attached")&&(e.event.add(b,"change._change",function(b){
this.parentNode&&!b.isSimulated&&!b.isTrigger&&
e.event.simulate("change",this.parentNode,b,!0)
}),e._data(b,"_change_attached",!0))
})
},handle:function(b){
var c=b.target;
if(this!==c||b.isSimulated||b.isTrigger||"radio"!==c.type&&"checkbox"!==c.type)return b.handleObj.handler.apply(this,arguments)
},teardown:function(){
return e.event.remove(this,"._change"),!eb.test(this.nodeName)
}
});
e.support.focusinBubbles||e.each({
focus:"focusin",blur:"focusout"
},function(b,c){
var f=0,d=function(b){
e.event.simulate(c,b.target,e.event.fix(b),!0)
};
e.event.special[c]=
{
setup:function(){
0===f++&&C.addEventListener(b,d,!0)
},teardown:function(){
0===--f&&C.removeEventListener(b,d,!0)
}
}
});
e.fn.extend({
on:function(b,u,f,d,m){
var g,s;
if("object"==typeof b){
"string"!=typeof u&&(f=f||u,u=c);
for(s in b)this.on(s,u,f,b[s],m);
return this
}null==f&&null==d?(d=u,f=u=c):null==d&&("string"==typeof u?(d=f,f=c):(d=f,f=u,u=c));
if(!1===d)d=l;
else if(!d)return this;
return 1===m&&(g=d,d=function(b){
return e().off(b),g.apply(this,arguments)
},d.guid=g.guid||(g.guid=e.guid++)),this.each(function(){
e.event.add(this,
b,d,f,u)
})
},one:function(b,c,f,e){
return this.on(b,c,f,e,1)
},off:function(b,u,f){
var d,m;
if(b&&b.preventDefault&&b.handleObj)return d=b.handleObj,e(b.delegateTarget).off(d.namespace?d.origType+"."+d.namespace:d.origType,d.selector,d.handler),this;
if("object"==typeof b){
for(m in b)this.off(m,u,b[m]);
return this
}if(!1===u||"function"==typeof u)f=u,u=c;
return!1===f&&(f=l),this.each(function(){
e.event.remove(this,b,f,u)
})
},bind:function(b,c,f){
return this.on(b,null,c,f)
},unbind:function(b,c){
return this.off(b,
null,c)
},live:function(b,c,f){
return e(this.context).on(b,this.selector,c,f),this
},die:function(b,c){
return e(this.context).off(b,this.selector||"**",c),this
},delegate:function(b,c,f,e){
return this.on(c,b,f,e)
},undelegate:function(b,c,f){
return 1===arguments.length?this.off(b,"**"):this.off(c,b||"**",f)
},trigger:function(b,c){
return this.each(function(){
e.event.trigger(b,c,this)
})
},triggerHandler:function(b,c){
if(this[0])return e.event.trigger(b,c,this[0],!0)
},toggle:function(b){
var c=arguments,f=
b.guid||e.guid++,d=0,m=function(f){
var m=(e._data(this,"lastToggle"+b.guid)||0)%d;
return e._data(this,"lastToggle"+b.guid,m+1),f.preventDefault(),c[m].apply(this,arguments)||!1
};
for(m.guid=f;
d<c.length;
)c[d++].guid=f;
return this.click(m)
},hover:function(b,c){
return this.mouseenter(b).mouseleave(c||b)
}
});
e.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),
function(b,c){
e.fn[c]=function(b,j){
return null==j&&(j=b,b=null),0<arguments.length?this.on(c,null,b,j):this.trigger(c)
};
Uc.test(c)&&(e.event.fixHooks[c]=e.event.keyHooks);
Vc.test(c)&&(e.event.fixHooks[c]=e.event.mouseHooks)
});
var Wc=b,E=function(b,c,f,e){
f=f||[];
c=c||W;
var d,m,s,g,l=c.nodeType;
if(!b||"string"!=typeof b)return f;
if(1!==l&&9!==l)return[];
s=La(c);
if(!s&&!e&&(d=Xc.exec(b)))if(g=d[1])if(9===l){
m=c.getElementById(g);
if(!m||!m.parentNode)return f;
if(m.id===g)return f.push(m),f
}else{
if(c.ownerDocument&&
(m=c.ownerDocument.getElementById(g))&&Tb(c,m)&&m.id===g)return f.push(m),f
}else{
if(d[2])return oa.apply(f,pa.call(c.getElementsByTagName(b),0)),f;
if((g=d[3])&&Ub&&c.getElementsByClassName)return oa.apply(f,pa.call(c.getElementsByClassName(g),0)),f
}return fb(b.replace(Ma,"$1"),c,f,e,s)
},va=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===b
}
},Vb=function(b){
return function(c){
var f=c.nodeName.toLowerCase();
return("input"===f||"button"===f)&&c.type===b
}
},ia=function(b){
return X(function(c){
return c=
+c,X(function(f,e){
for(var d,m=b([],f.length,c),s=m.length;
s--;
)f[d=m[s]]&&(f[d]=!(e[d]=f[d]))
})
})
},Na=function(b,c,f){
if(b===c)return f;
for(b=b.nextSibling;
b;
){
if(b===c)return-1;
b=b.nextSibling
}return 1
},Pa=function(b,c){
var f,e,d,m,s,g,l;
if(s=Wb[N][b])return c?0:s.slice(0);
s=b;
g=[];
for(l=F.preFilter;
s;
){
if(!f||(e=Yc.exec(s)))e&&(s=s.slice(e[0].length)),g.push(d=[]);
f=!1;
if(e=Zc.exec(s))d.push(f=new Xb(e.shift())),s=s.slice(f.length),f.type=e[0].replace(Ma," ");
for(m in F.filter)(e=Oa[m].exec(s))&&
(!l[m]||(e=l[m](e,W,!0)))&&(d.push(f=new Xb(e.shift())),s=s.slice(f.length),f.type=m,f.matches=e);
if(!f)break
}return c?s.length:s?E.error(b):Wb(b,g).slice(0)
},hb=function(b,c,f){
var e=c.dir,d=f&&"parentNode"===c.dir,m=$c++;
return c.first?function(c,f,u){
for(;
c=c[e];
)if(d||1===c.nodeType)return b(c,f,u)
}:function(c,f,u){
if(u)for(;
c=c[e];
){
if((d||1===c.nodeType)&&b(c,f,u))return c
}else for(var g,l=wa+" "+m+" ",p=l+gb;
c=c[e];
)if(d||1===c.nodeType){
if((g=c[N])===p)return c.sizset;
if("string"==typeof g&&
0===g.indexOf(l)){
if(c.sizset)return c
}else{
c[N]=p;
if(b(c,f,u))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},ib=function(b){
return 1<b.length?function(c,f,e){
for(var d=b.length;
d--;
)if(!b[d](c,f,e))return!1;
return!0
}:b[0]
},Qa=function(b,c,f,e,d){
for(var m,g=[],l=0,p=b.length,t=null!=c;
l<p;
l++)if(m=b[l])if(!f||f(m,e,d))g.push(m),t&&c.push(l);
return g
},jb=function(b,c,f,e,d,m){
return e&&!e[N]&&(e=jb(e)),d&&!d[N]&&(d=jb(d,m)),X(function(m,g,l,p){
if(!m||!d){
var t,I,n=[],r=[],A=g.length;
if(!(I=m)){
I=c||"*";
var x=
l.nodeType?[l]:l,q=[];
t=0;
for(var y=x.length;
t<y;
t++)E(I,x[t],q,m);
I=q
}x=b&&(m||!c)?Qa(I,n,b,l,p):I;
q=f?d||(m?b:A||e)?[]:g:x;
f&&f(x,q,l,p);
if(e){
I=Qa(q,r);
e(I,[],l,p);
for(l=I.length;
l--;
)if(t=I[l])q[r[l]]=!(x[r[l]]=t)
}if(m)for(l=b&&q.length;
l--;
){
if(t=q[l])m[n[l]]=!(g[n[l]]=t)
}else q=Qa(q===g?q.splice(A,q.length):q),d?d(null,g,q,p):oa.apply(g,q)
}
})
},kb=function(b){
var c,f,e,d=b.length,m=F.relative[b[0].type];
f=m||F.relative[" "];
for(var g=m?1:0,l=hb(function(b){
return b===c
},f,!0),p=hb(function(b){
return-1<
Yb.call(c,b)
},f,!0),t=[function(b,j,f){
return!m&&(f||j!==Ra)||((c=j).nodeType?l(b,j,f):p(b,j,f))
}];
g<d;
g++)if(f=F.relative[b[g].type])t=[hb(ib(t),f)];
else{
f=F.filter[b[g].type].apply(null,b[g].matches);
if(f[N]){
for(e=++g;
e<d&&!F.relative[b[e].type];
e++);
return jb(1<g&&ib(t),1<g&&b.slice(0,g-1).join("").replace(Ma,"$1"),f,g<e&&kb(b.slice(g,e)),e<d&&kb(b=b.slice(e)),e<d&&b.join(""))
}t.push(f)
}return ib(t)
},fb=function(b,c,f,e,d){
var m,g,l,p,t=Pa(b);
if(!e&&1===t.length){
g=t[0]=t[0].slice(0);
if(2<g.length&&
"ID"===(l=g[0]).type&&9===c.nodeType&&!d&&F.relative[g[1].type]){
c=F.find.ID(l.matches[0].replace(ja,""),c,d)[0];
if(!c)return f;
b=b.slice(g.shift().length)
}for(m=Oa.POS.test(b)?-1:g.length-1;
0<=m;
m--){
l=g[m];
if(F.relative[p=l.type])break;
if(p=F.find[p])if(e=p(l.matches[0].replace(ja,""),lb.test(g[0].type)&&c.parentNode||c,d)){
g.splice(m,1);
b=e.length&&g.join("");
if(!b)return oa.apply(f,pa.call(e,0)),f;
break
}
}
}return mb(b,t)(e,c,d,f,lb.test(b)),f
},Zb=function(){

},gb,nb,F,Sa,La,Tb,mb,ob,xa,Ra,$b=!0,
N=("sizcache"+Math.random()).replace(".",""),Xb=String,W=Wc.document,V=W.documentElement,wa=0,$c=0,ad=[].pop,oa=[].push,pa=[].slice,Yb=[].indexOf||function(b){
for(var c=0,f=this.length;
c<f;
c++)if(this[c]===b)return c;
return-1
},X=function(b,c){
return b[N]=null==c||c,b
},pb=function(){
var b={

},c=[];
return X(function(f,e){
return c.push(f)>F.cacheLength&&delete b[c.shift()],b[f]=e
},b)
},ac=pb(),Wb=pb(),bc=pb(),cc="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",qb=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+cc+")|[^:]|\\\\.)*|.*))\\)|)",Ma=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Yc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,Zc=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,bd=RegExp(qb),Xc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,lb=/[\x20\t\r\n\f]*[+~]/,cd=/h\d/i,dd=/input|select|textarea|button/i,ja=/\\(?!\\)/g,
Oa={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+cc),PSEUDO:RegExp("^"+qb),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
"i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)","i")
},ca=function(b){
var c=W.createElement("div");
try{
return b(c)
}catch(f){
return!1
}finally{

}
},ed=ca(function(b){
return b.appendChild(W.createComment("")),!b.getElementsByTagName("*").length
}),fd=ca(function(b){
return b.innerHTML="<a href='#'></a>",b.firstChild&&"undefined"!==typeof b.firstChild.getAttribute&&"#"===b.firstChild.getAttribute("href")
}),
gd=ca(function(b){
b.innerHTML="<select></select>";
b=typeof b.lastChild.getAttribute("multiple");
return"boolean"!==b&&"string"!==b
}),Ub=ca(function(b){
return b.innerHTML="<div class='hidden e'></div><div class='hidden'></div>",!b.getElementsByClassName||!b.getElementsByClassName("e").length?!1:(b.lastChild.className="e",2===b.getElementsByClassName("e").length)
}),hd=ca(function(b){
b.id=N+0;
b.innerHTML="<a name='"+N+"'></a><div name='"+N+"'></div>";
V.insertBefore(b,V.firstChild);
var c=W.getElementsByName&&
W.getElementsByName(N).length===2+W.getElementsByName(N+0).length;
return nb=!W.getElementById(N),V.removeChild(b),c
});
try{
pa.call(V.childNodes,0)[0].nodeType
}catch(Rd){
pa=function(b){
for(var c,f=[];
c=this[b];
b++)f.push(c);
return f
}
}E.matches=function(b,c){
return E(b,null,null,c)
};
E.matchesSelector=function(b,c){
return 0<E(c,null,null,[b]).length
};
Sa=E.getText=function(b){
var c,f="",e=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)f+=Sa(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[e];
e++)f+=Sa(c);
return f
};
La=E.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Tb=E.contains=V.contains?function(b,c){
var f=9===b.nodeType?b.documentElement:b,e=c&&c.parentNode;
return b===e||!(!e||!(1===e.nodeType&&f.contains&&f.contains(e)))
}:V.compareDocumentPosition?function(b,c){
return c&&!!(b.compareDocumentPosition(c)&16)
}:function(b,c){
for(;
c=c.parentNode;
)if(c===b)return!0;

return!1
};
E.attr=function(b,c){
var f,e=La(b);
return e||(c=c.toLowerCase()),(f=F.attrHandle[c])?f(b):e||gd?b.getAttribute(c):(f=b.getAttributeNode(c),f?"boolean"==typeof b[c]?b[c]?c:null:f.specified?f.value:null:null)
};
F=E.selectors={
cacheLength:50,createPseudo:X,match:Oa,attrHandle:fd?{

}:{
href:function(b){
return b.getAttribute("href",2)
},type:function(b){
return b.getAttribute("type")
}
},find:{
ID:nb?function(b,c,f){
if("undefined"!==typeof c.getElementById&&!f)return(b=c.getElementById(b))&&b.parentNode?
[b]:[]
}:function(b,c,f){
if("undefined"!==typeof c.getElementById&&!f)return(c=c.getElementById(b))?c.id===b||"undefined"!==typeof c.getAttributeNode&&c.getAttributeNode("id").value===b?[c]:void 0:[]
},TAG:ed?function(b,c){
if("undefined"!==typeof c.getElementsByTagName)return c.getElementsByTagName(b)
}:function(b,c){
var f=c.getElementsByTagName(b);
if("*"===b){
for(var e,d=[],m=0;
e=f[m];
m++)1===e.nodeType&&d.push(e);
return d
}return f
},NAME:hd&&function(b,c){
if("undefined"!==typeof c.getElementsByName)return c.getElementsByName(name)
},
CLASS:Ub&&function(b,c,f){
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
return b[1]=b[1].replace(ja,""),b[3]=(b[4]||b[5]||"").replace(ja,""),"~="===b[2]&&(b[3]=" "+b[3]+" "),b.slice(0,4)
},CHILD:function(b){
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||E.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&E.error(b[0]),b
},PSEUDO:function(b){
var c,f;
if(Oa.CHILD.test(b[0]))return null;
if(b[3])b[2]=b[3];
else if(c=b[4])bd.test(c)&&(f=Pa(c,!0))&&(f=c.indexOf(")",c.length-f)-c.length)&&(c=c.slice(0,f),b[0]=b[0].slice(0,f)),b[2]=c;
return b.slice(0,3)
}
},filter:{
ID:nb?function(b){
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
var c=ac[N][b];
return c||(c=ac(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
return c.test(b.className||"undefined"!==typeof b.getAttribute&&b.getAttribute("class")||"")
}
},ATTR:function(b,c,f){
return function(e){
e=E.attr(e,b);
return null==e?"!="===c:c?(e+="","="===
c?e===f:"!="===c?e!==f:"^="===c?f&&0===e.indexOf(f):"*="===c?f&&-1<e.indexOf(f):"$="===c?f&&e.substr(e.length-f.length)===f:"~="===c?-1<(" "+e+" ").indexOf(f):"|="===c?e===f||e.substr(0,f.length+1)===f+"-":!1):!0
}
},CHILD:function(b,c,f,e){
return"nth"===b?function(b){
var j,c;
j=b.parentNode;
if(1===f&&0===e)return!0;
if(j){
c=0;
for(j=j.firstChild;
j&&!(1===j.nodeType&&(c++,b===j));
j=j.nextSibling);

}return c-=e,c===f||0===c%f&&0<=c/f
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
var f,e=F.pseudos[b]||F.setFilters[b.toLowerCase()]||E.error("unsupported pseudo: "+b);
return e[N]?e(c):1<e.length?(f=[b,b,"",c],F.setFilters.hasOwnProperty(b.toLowerCase())?X(function(b,j){
for(var f,d=e(b,c),m=d.length;
m--;
)f=Yb.call(b,d[m]),b[f]=!(j[f]=d[m])
}):function(b){
return e(b,0,f)
}):e
}
},pseudos:{
not:X(function(b){
var c=[],f=[],e=mb(b.replace(Ma,"$1"));

return e[N]?X(function(b,j,c,f){
f=e(b,null,f,[]);
for(var d=b.length;
d--;
)if(c=f[d])b[d]=!(j[d]=c)
}):function(b,j,d){
return c[0]=b,e(c,null,d,f),!f.pop()
}
}),has:X(function(b){
return function(c){
return 0<E(b,c).length
}
}),contains:X(function(b){
return function(c){
return-1<(c.textContent||c.innerText||Sa(c)).indexOf(b)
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
return!F.pseudos.empty(b)
},empty:function(b){
var c;
for(b=b.firstChild;
b;
){
if("@"<b.nodeName||3===(c=b.nodeType)||4===c)return!1;
b=b.nextSibling
}return!0
},header:function(b){
return cd.test(b.nodeName)
},text:function(b){
var c,f;
return"input"===b.nodeName.toLowerCase()&&"text"===(c=b.type)&&(null==(f=b.getAttribute("type"))||f.toLowerCase()===c)
},radio:va("radio"),checkbox:va("checkbox"),
file:va("file"),password:va("password"),image:va("image"),submit:Vb("submit"),reset:Vb("reset"),button:function(b){
var c=b.nodeName.toLowerCase();
return"input"===c&&"button"===b.type||"button"===c
},input:function(b){
return dd.test(b.nodeName)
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
c,f){
return[0>f?f+c:f]
}),even:ia(function(b,c){
for(var f=0;
f<c;
f+=2)b.push(f);
return b
}),odd:ia(function(b,c){
for(var f=1;
f<c;
f+=2)b.push(f);
return b
}),lt:ia(function(b,c,f){
for(c=0>f?f+c:f;
0<=--c;
)b.push(c);
return b
}),gt:ia(function(b,c,f){
for(f=0>f?f+c:f;
++f<c;
)b.push(f);
return b
})
}
};
ob=V.compareDocumentPosition?function(b,c){
return b===c?(xa=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return xa=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var f,e,d=[],m=[];
f=b.parentNode;
e=c.parentNode;
var g=f;
if(f===e)return Na(b,c);
if(!f)return-1;
if(!e)return 1;
for(;
g;
)d.unshift(g),g=g.parentNode;
for(g=e;
g;
)m.unshift(g),g=g.parentNode;
f=d.length;
e=m.length;
for(g=0;
g<f&&g<e;
g++)if(d[g]!==m[g])return Na(d[g],m[g]);
return g===f?Na(b,m[g],-1):Na(d[g],c,1)
};
[0,0].sort(ob);
$b=!xa;
E.uniqueSort=function(b){
var c,f=1;
xa=$b;
b.sort(ob);
if(xa)for(;
c=b[f];
f++)c===b[f-1]&&b.splice(f--,1);

return b
};
E.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
mb=E.compile=function(b,c){
var f,e=[],d=[],m=bc[N][b];
if(!m){
c||(c=Pa(b));
for(f=c.length;
f--;
)m=kb(c[f]),m[N]?e.push(m):d.push(m);
var g=0<e.length,l=0<d.length,p=function(b,c,j,f,m){
var u,t,n=[],r=0,I="0",A=b&&[],q=null!=m,x=Ra,y=b||l&&F.find.TAG("*",m&&c.parentNode||c),z=wa+=null==x?1:Math.E;
for(q&&(Ra=c!==W&&c,gb=p.el);
null!=(m=y[I]);
I++){
if(l&&m){
for(u=0;
t=d[u];
u++)if(t(m,c,j)){
f.push(m);
break
}q&&(wa=z,gb=
++p.el)
}g&&((m=!t&&m)&&r--,b&&A.push(m))
}r+=I;
if(g&&I!==r){
for(u=0;
t=e[u];
u++)t(A,n,c,j);
if(b){
if(0<r)for(;
I--;
)!A[I]&&!n[I]&&(n[I]=ad.call(f));
n=Qa(n)
}oa.apply(f,n);
q&&!b&&0<n.length&&1<r+e.length&&E.uniqueSort(f)
}return q&&(wa=z,Ra=x),A
};
f=(p.el=0,g?X(p):p);
m=bc(b,f)
}return m
};
if(W.querySelectorAll){
var dc,id=fb,jd=/'|\\/g,kd=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,Y=[":focus"],Ta=[":active",":focus"],Ua=V.matchesSelector||V.mozMatchesSelector||V.webkitMatchesSelector||V.oMatchesSelector||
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
fb=function(b,c,f,e,d){
if(!e&&!d&&(!Y||!Y.test(b))){
var m,g,l=!0,p=N;
g=c;
m=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
m=Pa(b);
(l=c.getAttribute("id"))?p=l.replace(jd,"\\$&"):c.setAttribute("id",p);
p="[id='"+p+"'] ";
for(g=m.length;
g--;
)m[g]=p+m[g].join("");
g=lb.test(b)&&c.parentNode||c;
m=m.join(",")
}if(m)try{
return oa.apply(f,pa.call(g.querySelectorAll(m),0)),f
}catch(t){

}finally{
l||c.removeAttribute("id")
}
}return id(b,c,f,e,d)
};
Ua&&
(ca(function(b){
dc=Ua.call(b,"div");
try{
Ua.call(b,"[test!='']:sizzle"),Ta.push("!=",qb)
}catch(c){

}
}),Ta=RegExp(Ta.join("|")),E.matchesSelector=function(b,c){
c=c.replace(kd,"='$1']");
if(!La(b)&&!Ta.test(c)&&(!Y||!Y.test(c)))try{
var f=Ua.call(b,c);
if(f||dc||b.document&&11!==b.document.nodeType)return f
}catch(e){

}return 0<E(c,null,null,[b]).length
})
}F.pseudos.nth=F.pseudos.eq;
F.filters=Zb.prototype=F.pseudos;
F.setFilters=new Zb;
E.attr=e.attr;
e.find=E;
e.expr=E.selectors;
e.expr[":"]=e.expr.pseudos;
e.unique=
E.uniqueSort;
e.text=E.getText;
e.isXMLDoc=E.isXML;
e.contains=E.contains;
var ld=/Until$/,md=/^(?:parents|prev(?:Until|All))/,vc=/^.[^:#\[\.,]*$/,ec=e.expr.match.needsContext,nd={
children:!0,contents:!0,next:!0,prev:!0
};
e.fn.extend({
find:function(b){
var c,f,d,m,g,l,p=this;
if("string"!=typeof b)return e(b).filter(function(){
c=0;
for(f=p.length;
c<f;
c++)if(e.contains(p[c],this))return!0
});
l=this.pushStack("","find",b);
c=0;
for(f=this.length;
c<f;
c++)if(d=l.length,e.find(b,this[c],l),0<c)for(m=d;
m<l.length;
m++)for(g=
0;
g<d;
g++)if(l[g]===l[m]){
l.splice(m--,1);
break
}return l
},has:function(b){
var c,f=e(b,this),d=f.length;
return this.filter(function(){
for(c=0;
c<d;
c++)if(e.contains(this,f[c]))return!0
})
},not:function(b){
return this.pushStack(r(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(r(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?ec.test(b)?0<=e(b,this.context).index(this[0]):0<e.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var f,d=0,m=this.length,
g=[],l=ec.test(b)||"string"!=typeof b?e(b,c||this.context):0;
d<m;
d++)for(f=this[d];
f&&f.ownerDocument&&f!==c&&11!==f.nodeType;
){
if(l?-1<l.index(f):e.find.matchesSelector(f,b)){
g.push(f);
break
}f=f.parentNode
}return g=1<g.length?e.unique(g):g,this.pushStack(g,"closest",b)
},index:function(b){
return b?"string"==typeof b?e.inArray(this[0],e(b)):e.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var f="string"==typeof b?e(b,c):e.makeArray(b&&b.nodeType?
[b]:b),d=e.merge(this.get(),f);
return this.pushStack(q(f[0])||q(d[0])?d:e.unique(d))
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
},parentsUntil:function(b,c,f){
return e.dir(b,"parentNode",f)
},next:function(b){
return z(b,"nextSibling")
},prev:function(b){
return z(b,"previousSibling")
},nextAll:function(b){
return e.dir(b,
"nextSibling")
},prevAll:function(b){
return e.dir(b,"previousSibling")
},nextUntil:function(b,c,f){
return e.dir(b,"nextSibling",f)
},prevUntil:function(b,c,f){
return e.dir(b,"previousSibling",f)
},siblings:function(b){
return e.sibling((b.parentNode||{

}).firstChild,b)
},children:function(b){
return e.sibling(b.firstChild)
},contents:function(b){
return e.nodeName(b,"iframe")?b.contentDocument||b.contentWindow.document:e.merge([],b.childNodes)
}
},function(b,c){
e.fn[b]=function(f,d){
var m=e.map(this,c,f);
return ld.test(b)||
(d=f),d&&"string"==typeof d&&(m=e.filter(d,m)),m=1<this.length&&!nd[b]?e.unique(m):m,1<this.length&&md.test(b)&&(m=m.reverse()),this.pushStack(m,b,Z.call(arguments).join(","))
}
});
e.extend({
filter:function(b,c,f){
return f&&(b=":not("+b+")"),1===c.length?e.find.matchesSelector(c[0],b)?[c[0]]:[]:e.find.matches(b,c)
},dir:function(b,d,f){
var m=[];
for(b=b[d];
b&&9!==b.nodeType&&(f===c||1!==b.nodeType||!e(b).is(f));
)1===b.nodeType&&m.push(b),b=b[d];
return m
},sibling:function(b,c){
for(var f=[];
b;
b=b.nextSibling)1===
b.nodeType&&b!==c&&f.push(b);
return f
}
});
var xb="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",od=/ jQuery\d+="(?:null|\d+)"/g,rb=/^\s+/,fc=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,gc=/<([\w:]+)/,pd=/<tbody/i,qd=/<|&#?\w+;
/,rd=/<(?:script|style|link)/i,sd=/<(?:script|object|embed|option|style)/i,sb=RegExp("<(?:"+xb+")[\\s/>]","i"),yb=/^(?:checkbox|radio)$/,
hc=/checked\s*(?:[^=]|=\s*.checked.)/i,td=/\/(java|ecma)script/i,ud=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,U={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},ic=x(C),tb=ic.appendChild(C.createElement("div"));
U.optgroup=
U.option;
U.tbody=U.tfoot=U.colgroup=U.caption=U.thead;
U.th=U.td;
e.support.htmlSerialize||(U._default=[1,"X<div>","</div>"]);
e.fn.extend({
text:function(b){
return e.access(this,function(b){
return b===c?e.text(this):this.empty().append((this[0]&&this[0].ownerDocument||C).createTextNode(b))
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
var c=e(this),f=c.contents();
f.length?f.wrapAll(b):c.append(b)
})
},wrap:function(b){
var c=e.isFunction(b);
return this.each(function(f){
e(this).wrapAll(c?b.call(this,f):b)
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
for(var f,d=0;
null!=(f=this[d]);
d++)if(!b||e.filter(b,[f]).length)!c&&1===f.nodeType&&(e.cleanData(f.getElementsByTagName("*")),e.cleanData([f])),f.parentNode&&f.parentNode.removeChild(f);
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
var j=this[0]||{

},d=0,m=this.length;
if(b===c)return 1===j.nodeType?j.innerHTML.replace(od,""):c;
if("string"==typeof b&&!rd.test(b)&&(e.support.htmlSerialize||!sb.test(b))&&(e.support.leadingWhitespace||!rb.test(b))&&
!U[(gc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(fc,"<$1></$2>");
try{
for(;
d<m;
d++)j=this[d]||{

},1===j.nodeType&&(e.cleanData(j.getElementsByTagName("*")),j.innerHTML=b);
j=0
}catch(g){

}
}j&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return q(this[0])?this.length?this.pushStack(e(e.isFunction(b)?b():b),"replaceWith",b):this:e.isFunction(b)?this.each(function(c){
var f=e(this),d=f.html();
f.replaceWith(b.call(this,c,d))
}):("string"!=typeof b&&(b=e(b).detach()),this.each(function(){
var c=
this.nextSibling,f=this.parentNode;
e(this).remove();
c?e(c).before(b):e(f).append(b)
}))
},detach:function(b){
return this.remove(b,!0)
},domManip:function(b,d,f){
b=[].concat.apply([],b);
var m,g,l,s=0,p=b[0],t=[],n=this.length;
if(!e.support.checkClone&&1<n&&"string"==typeof p&&hc.test(p))return this.each(function(){
e(this).domManip(b,d,f)
});
if(e.isFunction(p))return this.each(function(m){
var g=e(this);
b[0]=p.call(this,m,d?g.html():c);
g.domManip(b,d,f)
});
if(this[0]){
m=e.buildFragment(b,this,t);
l=m.fragment;

g=l.firstChild;
1===l.childNodes.length&&(l=g);
if(g){
d=d&&e.nodeName(g,"tr");
for(m=m.cacheable||n-1;
s<n;
s++)f.call(d&&e.nodeName(this[s],"table")?this[s].getElementsByTagName("tbody")[0]||this[s].appendChild(this[s].ownerDocument.createElement("tbody")):this[s],s===m?l:e.clone(l,!0,!0))
}l=g=null;
t.length&&e.each(t,function(b,c){
c.src?e.ajax?e.ajax({
url:c.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):e.error("no ajax"):e.globalEval((c.text||c.textContent||c.innerHTML||"").replace(ud,
""));
c.parentNode&&c.parentNode.removeChild(c)
})
}return this
}
});
e.buildFragment=function(b,d,f){
var m,g,l,s=b[0];
return d=d||C,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof s&&512>s.length&&d===C&&"<"===s.charAt(0)&&!sd.test(s)&&(e.support.checkClone||!hc.test(s))&&(e.support.html5Clone||!sb.test(s))&&(g=!0,m=e.fragments[s],l=m!==c),m||(m=d.createDocumentFragment(),e.clean(b,d,m,f),g&&(e.fragments[s]=l&&m)),{
fragment:m,cacheable:g
}
};
e.fragments={

};
e.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
e.fn[b]=function(f){
var d,m=0,g=[];
f=e(f);
var l=f.length;
d=1===this.length&&this[0].parentNode;
if((null==d||d&&11===d.nodeType&&1===d.childNodes.length)&&1===l)return f[c](this[0]),this;
for(;
m<l;
m++)d=(0<m?this.clone(!0):this).get(),e(f[m])[c](d),g=g.concat(d);
return this.pushStack(g,b,f.selector)
}
});
e.extend({
clone:function(b,c,f){
var d,g,l,s;
e.support.html5Clone||e.isXMLDoc(b)||!sb.test("<"+b.nodeName+
">")?s=b.cloneNode(!0):(tb.innerHTML=b.outerHTML,tb.removeChild(s=tb.firstChild));
if((!e.support.noCloneEvent||!e.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!e.isXMLDoc(b)){
m(b,s);
d=p(b);
g=p(s);
for(l=0;
d[l];
++l)g[l]&&m(d[l],g[l])
}if(c&&(y(b,s),f)){
d=p(b);
g=p(s);
for(l=0;
d[l];
++l)y(d[l],g[l])
}return s
},clean:function(b,c,f,d){
var m,g,l,p,n,r,A,q=c===C&&ic,y=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=C;
for(m=0;
null!=(l=b[m]);
m++)if("number"==typeof l&&(l+=""),l){
if("string"==
typeof l)if(qd.test(l)){
q=q||x(c);
r=c.createElement("div");
q.appendChild(r);
l=l.replace(fc,"<$1></$2>");
g=(gc.exec(l)||["",""])[1].toLowerCase();
p=U[g]||U._default;
n=p[0];
for(r.innerHTML=p[1]+l+p[2];
n--;
)r=r.lastChild;
if(!e.support.tbody){
n=pd.test(l);
p="table"===g&&!n?r.firstChild&&r.firstChild.childNodes:"<table>"===p[1]&&!n?r.childNodes:[];
for(g=p.length-1;
0<=g;
--g)e.nodeName(p[g],"tbody")&&!p[g].childNodes.length&&p[g].parentNode.removeChild(p[g])
}!e.support.leadingWhitespace&&rb.test(l)&&r.insertBefore(c.createTextNode(rb.exec(l)[0]),
r.firstChild);
l=r.childNodes;
r.parentNode.removeChild(r)
}else l=c.createTextNode(l);
l.nodeType?y.push(l):e.merge(y,l)
}r&&(l=r=q=null);
if(!e.support.appendChecked)for(m=0;
null!=(l=y[m]);
m++)e.nodeName(l,"input")?t(l):"undefined"!=typeof l.getElementsByTagName&&e.grep(l.getElementsByTagName("input"),t);
if(f){
b=function(b){
if(!b.type||td.test(b.type))return d?d.push(b.parentNode?b.parentNode.removeChild(b):b):f.appendChild(b)
};
for(m=0;
null!=(l=y[m]);
m++)if(!e.nodeName(l,"script")||!b(l))f.appendChild(l),
"undefined"!=typeof l.getElementsByTagName&&(A=e.grep(e.merge([],l.getElementsByTagName("script")),b),y.splice.apply(y,[m+1,0].concat(A)),m+=A.length)
}return y
},cleanData:function(b,c){
for(var f,d,m,g,l=0,p=e.expando,t=e.cache,r=e.support.deleteExpando,n=e.event.special;
null!=(m=b[l]);
l++)if(c||e.acceptData(m))if(f=(d=m[p])&&t[d]){
if(f.events)for(g in f.events)n[g]?e.event.remove(m,g):e.removeEvent(m,g,f.handle);
t[d]&&(delete t[d],r?delete m[p]:m.removeAttribute?m.removeAttribute(p):m[p]=null,e.deletedIds.push(d))
}
}
});

var Va,da;
e.uaMatch=function(b){
b=b.toLowerCase();
b=/(chrome)[ \/]([\w.]+)/.exec(b)||/(webkit)[ \/]([\w.]+)/.exec(b)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(b)||/(msie) ([\w.]+)/.exec(b)||0>b.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(b)||[];
return{
browser:b[1]||"",version:b[2]||"0"
}
};
Va=e.uaMatch(Ac.userAgent);
da={

};
Va.browser&&(da[Va.browser]=!0,da.version=Va.version);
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
b.fn.init=function(f,d){
return d&&d instanceof e&&!(d instanceof b)&&(d=b(d)),e.fn.init.call(this,f,d,c)
};
b.fn.init.prototype=b.fn;
var c=b(C);
return b
};
var Q,la,ma,ub=/alpha\([^)]*\)/i,vd=/opacity=([^)]*)/,wd=/^(top|right|bottom|left)$/,xd=/^(none|table(?!-c[ea]).+)/,jc=/^margin/,wc=RegExp("^("+Fa+")(.*)$","i"),ya=RegExp("^("+Fa+")(?!px)[a-z%]+$","i"),yd=RegExp("^([-+])=("+Fa+")","i"),Za={

},zd={
position:"absolute",
visibility:"hidden",display:"block"
},kc={
letterSpacing:0,fontWeight:400
},ea=["Top","Right","Bottom","Left"],zb=["Webkit","O","Moz","ms"],Ad=e.fn.toggle;
e.fn.extend({
css:function(b,d){
return e.access(this,function(b,j,d){
return d!==c?e.style(b,j,d):e.css(b,j)
},b,d,1<arguments.length)
},show:function(){
return L(this,!0)
},hide:function(){
return L(this)
},toggle:function(b,c){
var f="boolean"==typeof b;
return e.isFunction(b)&&e.isFunction(c)?Ad.apply(this,arguments):this.each(function(){
(f?b:M(this))?e(this).show():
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
var g,l,p,t=e.camelCase(d),r=b.style;
d=e.cssProps[t]||(e.cssProps[t]=A(r,t));
p=e.cssHooks[d]||e.cssHooks[t];
if(f===c)return p&&"get"in p&&(g=p.get(b,
!1,m))!==c?g:r[d];
l=typeof f;
"string"===l&&(g=yd.exec(f))&&(f=(g[1]+1)*g[2]+parseFloat(e.css(b,d)),l="number");
if(!(null==f||"number"===l&&isNaN(f)))if("number"===l&&!e.cssNumber[t]&&(f+="px"),!p||!("set"in p)||(f=p.set(b,f,m))!==c)try{
r[d]=f
}catch(n){

}
}
},css:function(b,d,f,m){
var g,l,p,t=e.camelCase(d);
return d=e.cssProps[t]||(e.cssProps[t]=A(b.style,t)),p=e.cssHooks[d]||e.cssHooks[t],p&&"get"in p&&(g=p.get(b,!0,m)),g===c&&(g=Q(b,d)),"normal"===g&&d in kc&&(g=kc[d]),f||m!==c?(l=parseFloat(g),f||
e.isNumeric(l)?l||0:g):g
},swap:function(b,c,e){
var d,m={

};
for(d in c)m[d]=b.style[d],b.style[d]=c[d];
e=e.call(b);
for(d in c)b.style[d]=m[d];
return e
}
});
b.getComputedStyle?Q=function(c,d){
var f,m,g,l,p=b.getComputedStyle(c,null),t=c.style;
return p&&(f=p[d],""===f&&!e.contains(c.ownerDocument,c)&&(f=e.style(c,d)),ya.test(f)&&jc.test(d)&&(m=t.width,g=t.minWidth,l=t.maxWidth,t.minWidth=t.maxWidth=t.width=f,f=p.width,t.width=m,t.minWidth=g,t.maxWidth=l)),f
}:C.documentElement.currentStyle&&(Q=function(b,
c){
var e,d,m=b.currentStyle&&b.currentStyle[c],g=b.style;
return null==m&&g&&g[c]&&(m=g[c]),ya.test(m)&&!wd.test(c)&&(e=g.left,d=b.runtimeStyle&&b.runtimeStyle.left,d&&(b.runtimeStyle.left=b.currentStyle.left),g.left="fontSize"===c?"1em":m,m=g.pixelLeft+"px",g.left=e,d&&(b.runtimeStyle.left=d)),""===m?"auto":m
});
e.each(["height","width"],function(b,c){
e.cssHooks[c]={
get:function(b,j,d){
if(j)return 0===b.offsetWidth&&xd.test(Q(b,"display"))?e.swap(b,zd,function(){
return K(b,c,d)
}):K(b,c,d)
},set:function(b,
j,d){
return D(b,j,d?Ya(b,c,d,e.support.boxSizing&&"border-box"===e.css(b,"boxSizing")):0)
}
}
});
e.support.opacity||(e.cssHooks.opacity={
get:function(b,c){
return vd.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var f=b.style,d=b.currentStyle,m=e.isNumeric(c)?"alpha(opacity="+100*c+")":"",g=d&&d.filter||f.filter||"";
f.zoom=1;
if(!(1<=c&&""===e.trim(g.replace(ub,""))&&f.removeAttribute&&(f.removeAttribute("filter"),d&&!d.filter)))f.filter=
ub.test(g)?g.replace(ub,m):g+" "+m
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
get:function(b,j){
if(j){
var d=Q(b,c);
return ya.test(d)?e(b).position()[c]+"px":d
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
var d="string"==typeof e?e.split(" "):[e],m={

};
for(e=0;
4>e;
e++)m[b+ea[e]+c]=d[e]||d[e-2]||d[0];
return m
}
};
jc.test(b)||(e.cssHooks[b+c].set=D)
});
var Bd=/%20/g,xc=/\[\]$/,lc=/\r?\n/g,Cd=/^(?:color|date|datetime|datetime-local|email|hidden|month|number|password|range|search|tel|text|time|url|week)$/i,
Dd=/^(?:select|textarea)/i;
e.fn.extend({
serialize:function(){
return e.param(this.serializeArray())
},serializeArray:function(){
return this.map(function(){
return this.elements?e.makeArray(this.elements):this
}).filter(function(){
return this.name&&!this.disabled&&(this.checked||Dd.test(this.nodeName)||Cd.test(this.type))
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
var f,m=[],g=function(b,c){
c=e.isFunction(c)?c():null==c?"":c;
m[m.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=e.ajaxSettings&&e.ajaxSettings.traditional);
if(e.isArray(b)||b.jquery&&!e.isPlainObject(b))e.each(b,function(){
g(this.name,this.value)
});
else for(f in b)P(f,b[f],d,g);
return m.join("&").replace(Bd,"+")
};
var qa,ka,Ed=/#.*$/,Fd=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Gd=/^(?:GET|HEAD)$/,Hd=/^\/\//,mc=/\?/,Id=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Jd=/([?&])_=[^&]*/,nc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,oc=e.fn.load,$a={

},pc={

},qc=["*/"]+["*"];
try{
ka=zc.href
}catch(Sd){
ka=C.createElement("a"),ka.href="",ka=ka.href
}qa=nc.exec(ka.toLowerCase())||[];
e.fn.load=function(b,d,f){
if("string"!=typeof b&&oc)return oc.apply(this,arguments);
if(!this.length)return this;
var m,g,l,p=this,t=b.indexOf(" ");
return 0<=t&&(m=b.slice(t,b.length),b=b.slice(0,t)),e.isFunction(d)?(f=d,d=c):d&&"object"==typeof d&&(g="POST"),e.ajax({
url:b,type:g,dataType:"html",
data:d,complete:function(b,c){
f&&p.each(f,l||[b.responseText,c,b])
}
}).done(function(b){
l=arguments;
p.html(m?e("<div>").append(b.replace(Id,"")).find(m):b)
}),this
};
e.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
e.fn[c]=function(b){
return this.on(c,b)
}
});
e.each(["get","post"],function(b,d){
e[d]=function(b,j,m,g){
return e.isFunction(j)&&(g=g||m,m=j,j=c),e.ajax({
type:d,url:b,data:j,success:m,dataType:g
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
},ajaxPrefilter:za($a),ajaxTransport:za(pc),ajax:function(b,d){
function f(b,d,j,f){
var l,u,r,A,I,D=d;
if(2!==E){
E=2;
t&&clearTimeout(t);
p=c;
g=f||"";
G.readyState=0<b?4:0;
if(j){
A=q;
f=G;
var L,R,aa,K,H=A.contents,F=A.dataTypes,P=A.responseFields;
for(R in P)R in j&&(f[P[R]]=j[R]);
for(;
"*"===F[0];
)F.shift(),
L===c&&(L=A.mimeType||f.getResponseHeader("content-type"));
if(L)for(R in H)if(H[R]&&H[R].test(L)){
F.unshift(R);
break
}if(F[0]in j)aa=F[0];
else{
for(R in j){
if(!F[0]||A.converters[R+" "+F[0]]){
aa=R;
break
}K||(K=R)
}aa=aa||K
}A=j=aa?(aa!==F[0]&&F.unshift(aa),j[aa]):void 0
}if(200<=b&&300>b||304===b)if(q.ifModified&&(I=G.getResponseHeader("Last-Modified"),I&&(e.lastModified[m]=I),I=G.getResponseHeader("Etag"),I&&(e.etag[m]=I)),304===b)D="notmodified",l=!0;
else{
var J;
a:{
l=q;
u=A;
var N,D=l.dataTypes.slice();

j=D[0];
L={

};
R=0;
l.dataFilter&&(u=l.dataFilter(u,l.dataType));
if(D[1])for(J in l.converters)L[J.toLowerCase()]=l.converters[J];
for(;
r=D[++R];
)if("*"!==r){
if("*"!==j&&j!==r){
J=L[j+" "+r]||L["* "+r];
if(!J)for(N in L)if(I=N.split(" "),I[1]===r&&(J=L[j+" "+I[0]]||L["* "+I[0]])){
!0===J?J=L[N]:!0!==L[N]&&(r=I[0],D.splice(R--,0,r));
break
}if(!0!==J)if(J&&l["throws"])u=J(u);
else try{
u=J(u)
}catch(O){
J={
state:"parsererror",error:J?O:"No conversion from "+j+" to "+r
};
break a
}
}j=r
}J={
state:"success",data:u
}
}l=
J;
D=l.state;
u=l.data;
r=l.error;
l=!r
}else if(r=D,!D||b)D="error",0>b&&(b=0);
G.status=b;
G.statusText=(d||D)+"";
l?z.resolveWith(x,[u,D,G]):z.rejectWith(x,[G,D,r]);
G.statusCode(C);
C=c;
n&&y.trigger("ajax"+(l?"Success":"Error"),[G,q,l?u:r]);
M.fireWith(x,[G,D]);
n&&(y.trigger("ajaxComplete",[G,q]),--e.active||e.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var m,g,l,p,t,r,n,A,q=e.ajaxSetup({

},d),x=q.context||q,y=x!==q&&(x.nodeType||x instanceof e)?e(x):e.event,z=e.Deferred(),M=e.Callbacks("once memory"),
C=q.statusCode||{

},D={

},L={

},E=0,K="canceled",G={
readyState:0,setRequestHeader:function(b,c){
if(!E){
var e=b.toLowerCase();
b=L[e]=L[e]||b;
D[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===E?g:null
},getResponseHeader:function(b){
var e;
if(2===E){
if(!l)for(l={

};
e=Fd.exec(g);
)l[e[1].toLowerCase()]=e[2];
e=l[b.toLowerCase()]
}return e===c?null:e
},overrideMimeType:function(b){
return E||(q.mimeType=b),this
},abort:function(b){
return b=b||K,p&&p.abort(b),f(0,b),this
}
};
z.promise(G);
G.success=G.done;

G.error=G.fail;
G.complete=M.add;
G.statusCode=function(b){
if(b){
var c;
if(2>E)for(c in b)C[c]=[C[c],b[c]];
else c=b[G.status],G.always(c)
}return this
};
q.url=((b||q.url)+"").replace(Ed,"").replace(Hd,qa[1]+"//");
q.dataTypes=e.trim(q.dataType||"*").toLowerCase().split(fa);
null==q.crossDomain&&(r=nc.exec(q.url.toLowerCase())||!1,q.crossDomain=r&&r.join(":")+(r[3]?"":"http:"===r[1]?80:443)!==qa.join(":")+(qa[3]?"":"http:"===qa[1]?80:443));
q.data&&q.processData&&"string"!=typeof q.data&&(q.data=e.param(q.data,
q.traditional));
na($a,q,d,G);
if(2===E)return G;
n=q.global;
q.type=q.type.toUpperCase();
q.hasContent=!Gd.test(q.type);
n&&0===e.active++&&e.event.trigger("ajaxStart");
if(!q.hasContent&&(q.data&&(q.url+=(mc.test(q.url)?"&":"?")+q.data,delete q.data),m=q.url,!1===q.cache)){
r=e.now();
var H=q.url.replace(Jd,"$1_="+r);
q.url=H+(H===q.url?(mc.test(q.url)?"&":"?")+"_="+r:"")
}(q.data&&q.hasContent&&!1!==q.contentType||d.contentType)&&G.setRequestHeader("Content-Type",q.contentType);
q.ifModified&&(m=m||q.url,
e.lastModified[m]&&G.setRequestHeader("If-Modified-Since",e.lastModified[m]),e.etag[m]&&G.setRequestHeader("If-None-Match",e.etag[m]));
G.setRequestHeader("Accept",q.dataTypes[0]&&q.accepts[q.dataTypes[0]]?q.accepts[q.dataTypes[0]]+("*"!==q.dataTypes[0]?", "+qc+";
 q=0.01":""):q.accepts["*"]);
for(A in q.headers)G.setRequestHeader(A,q.headers[A]);
if(!q.beforeSend||!1!==q.beforeSend.call(x,G,q)&&2!==E){
K="abort";
for(A in{
success:1,error:1,complete:1
})G[A](q[A]);
if(p=na(pc,q,d,G)){
G.readyState=1;
n&&y.trigger("ajaxSend",
[G,q]);
q.async&&0<q.timeout&&(t=setTimeout(function(){
G.abort("timeout")
},q.timeout));
try{
E=1,p.send(D,f)
}catch(F){
if(2>E)f(-1,F);
else throw F;

}
}else f(-1,"No Transport");
return G
}return G.abort()
},active:0,lastModified:{

},etag:{

}
});
var rc=[],Kd=/\?/,Wa=/(=)\?(?=&|$)|\?\?/,Ld=e.now();
e.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var b=rc.pop()||e.expando+"_"+Ld++;
return this[b]=!0,b
}
});
e.ajaxPrefilter("json jsonp",function(d,m,f){
var g,l,p,t=d.data,r=d.url,n=!1!==d.jsonp,q=n&&Wa.test(r),
A=n&&!q&&"string"==typeof t&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Wa.test(t);
if("jsonp"===d.dataTypes[0]||q||A)return g=d.jsonpCallback=e.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,l=b[g],q?d.url=r.replace(Wa,"$1"+g):A?d.data=t.replace(Wa,"$1"+g):n&&(d.url+=(Kd.test(r)?"&":"?")+d.jsonp+"="+g),d.converters["script json"]=function(){
return p||e.error(g+" was not called"),p[0]
},d.dataTypes[0]="json",b[g]=function(){
p=arguments
},f.always(function(){
b[g]=
l;
d[g]&&(d.jsonpCallback=m.jsonpCallback,rc.push(g));
p&&e.isFunction(l)&&l(p[0]);
p=l=c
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
var e,d=
C.head||C.getElementsByTagName("head")[0]||C.documentElement;
return{
send:function(m,g){
e=C.createElement("script");
e.async="async";
b.scriptCharset&&(e.charset=b.scriptCharset);
e.src=b.url;
e.onload=e.onreadystatechange=function(b,j){
if(j||!e.readyState||/loaded|complete/.test(e.readyState))e.onload=e.onreadystatechange=null,d&&e.parentNode&&d.removeChild(e),e=c,j||g(200,"success")
};
d.insertBefore(e,d.firstChild)
},abort:function(){
e&&e.onload(0,1)
}
}
}
});
var ra,vb=b.ActiveXObject?function(){
for(var b in ra)ra[b](0,
1)
}:!1,Md=0;
e.ajaxSettings.xhr=b.ActiveXObject?function(){
var c;
if(!(c=!this.isLocal&&Ab()))a:{
try{
c=new b.ActiveXObject("Microsoft.XMLHTTP");
break a
}catch(e){

}c=void 0
}return c
}:Ab;
var wb=e.ajaxSettings.xhr();
e.extend(e.support,{
ajax:!!wb,cors:!!wb&&"withCredentials"in wb
});
e.support.ajax&&e.ajaxTransport(function(d){
if(!d.crossDomain||e.support.cors){
var m;
return{
send:function(f,g){
var l,p,t=d.xhr();
d.username?t.open(d.type,d.url,d.async,d.username,d.password):t.open(d.type,d.url,d.async);
if(d.xhrFields)for(p in d.xhrFields)t[p]=
d.xhrFields[p];
d.mimeType&&t.overrideMimeType&&t.overrideMimeType(d.mimeType);
!d.crossDomain&&!f["X-Requested-With"]&&(f["X-Requested-With"]="XMLHttpRequest");
try{
for(p in f)t.setRequestHeader(p,f[p])
}catch(r){

}t.send(d.hasContent&&d.data||null);
m=function(b,f){
var p,r,n,q,A;
try{
if(m&&(f||4===t.readyState))if(m=c,l&&(t.onreadystatechange=e.noop,vb&&delete ra[l]),f)4!==t.readyState&&t.abort();
else{
p=t.status;
n=t.getAllResponseHeaders();
q={

};
(A=t.responseXML)&&A.documentElement&&(q.xml=A);
try{
q.text=
t.responseText
}catch(x){

}try{
r=t.statusText
}catch(y){
r=""
}!p&&d.isLocal&&!d.crossDomain?p=q.text?200:404:1223===p&&(p=204)
}
}catch(z){
f||g(-1,z)
}q&&g(p,r,q,n)
};
d.async?4===t.readyState?setTimeout(m,0):(l=++Md,vb&&(ra||(ra={

},e(b).unload(vb)),ra[l]=m),t.onreadystatechange=m):m()
},abort:function(){
m&&m(0,1)
}
}
}
});
var Aa,Xa,Nd=/^(?:toggle|show|hide)$/,Od=RegExp("^(?:([-+])=|)("+Fa+")([a-z%]*)$","i"),Pd=/queueHooks$/,Ba=[function(b,c,d){
var m,g,l,p,t,r,n=this,q=b.style,A={

},x=[],y=b.nodeType&&M(b);
d.queue||
(t=e._queueHooks(b,"fx"),null==t.unqueued&&(t.unqueued=0,r=t.empty.fire,t.empty.fire=function(){
t.unqueued||r()
}),t.unqueued++,n.always(function(){
n.always(function(){
t.unqueued--;
e.queue(b,"fx").length||t.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[q.overflow,q.overflowX,q.overflowY],"inline"===e.css(b,"display")&&"none"===e.css(b,"float")&&(!e.support.inlineBlockNeedsLayout||"inline"===J(b.nodeName)?q.display="inline-block":q.zoom=1));
d.overflow&&(q.overflow="hidden",
e.support.shrinkWrapBlocks||n.done(function(){
q.overflow=d.overflow[0];
q.overflowX=d.overflow[1];
q.overflowY=d.overflow[2]
}));
for(m in c)g=c[m],Nd.exec(g)&&(delete c[m],g!==(y?"hide":"show")&&x.push(m));
if(g=x.length){
l=e._data(b,"fxshow")||e._data(b,"fxshow",{

});
y?e(b).show():n.done(function(){
e(b).hide()
});
n.done(function(){
var c;
e.removeData(b,"fxshow",!0);
for(c in A)e.style(b,c,A[c])
});
for(m=0;
m<g;
m++)c=x[m],p=n.createTween(c,y?l[c]:0),A[c]=l[c]||e.style(b,c),c in l||(l[c]=p.start,y&&(p.end=p.start,
p.start="width"===c||"height"===c?1:0))
}
}],ta={
"*":[function(b,c){
var d,m,g=this.createTween(b,c),l=Od.exec(c),p=g.cur(),t=+p||0,r=1,n=20;
if(l){
d=+l[2];
m=l[3]||(e.cssNumber[b]?"":"px");
if("px"!==m&&t){
t=e.css(g.elem,b,!0)||d||1;
do r=r||".5",t/=r,e.style(g.elem,b,t+m);
while(r!==(r=g.cur()/p)&&1!==r&&--n)
}g.unit=m;
g.start=t;
g.end=l[1]?t+(l[1]+1)*d:d
}return g
}]
};
e.Animation=e.extend(Cb,{
tweener:function(b,c){
e.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,m=0,g=b.length;
m<g;
m++)d=b[m],ta[d]=ta[d]||
[],ta[d].unshift(c)
},prefilter:function(b,c){
c?Ba.unshift(b):Ba.push(b)
}
});
e.Tween=S;
S.prototype={
constructor:S,init:function(b,c,d,m,g,l){
this.elem=b;
this.prop=d;
this.easing=g||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=m;
this.unit=l||(e.cssNumber[d]?"":"px")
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
e.fn[c]=function(m,g,l){
return null==m||"boolean"==typeof m||!b&&e.isFunction(m)&&e.isFunction(g)?d.apply(this,arguments):this.animate(Da(c,!0),m,g,l)
}
});
e.fn.extend({
fadeTo:function(b,c,d,e){
return this.filter(M).css("opacity",
0).show().end().animate({
opacity:c
},b,d,e)
},animate:function(b,c,d,m){
var g=e.isEmptyObject(b),l=e.speed(c,d,m);
c=function(){
var c=Cb(this,e.extend({

},b),l);
g&&c.stop(!0)
};
return g||!1===l.queue?this.each(c):this.queue(l.queue,c)
},stop:function(b,d,f){
var m=function(b){
var c=b.stop;
delete b.stop;
c(f)
};
return"string"!=typeof b&&(f=d,d=b,b=c),d&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,d=null!=b&&b+"queueHooks",g=e.timers,l=e._data(this);
if(d)l[d]&&l[d].stop&&m(l[d]);
else for(d in l)l[d]&&
l[d].stop&&Pd.test(d)&&m(l[d]);
for(d=g.length;
d--;
)g[d].elem===this&&(null==b||g[d].queue===b)&&(g[d].anim.stop(f),c=!1,g.splice(d,1));
(c||!f)&&e.dequeue(this,b)
})
}
});
e.each({
slideDown:Da("show"),slideUp:Da("hide"),slideToggle:Da("toggle"),fadeIn:{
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
var m=b&&"object"==typeof b?e.extend({

},b):{
complete:d||!d&&c||e.isFunction(b)&&b,duration:b,
easing:d&&c||c&&!e.isFunction(c)&&c
};
m.duration=e.fx.off?0:"number"==typeof m.duration?m.duration:m.duration in e.fx.speeds?e.fx.speeds[m.duration]:e.fx.speeds._default;
if(null==m.queue||!0===m.queue)m.queue="fx";
return m.old=m.complete,m.complete=function(){
e.isFunction(m.old)&&m.old.call(this);
m.queue&&e.dequeue(this,m.queue)
},m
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
b()&&e.timers.push(b)&&!Xa&&(Xa=setInterval(e.fx.tick,e.fx.interval))
};
e.fx.interval=13;
e.fx.stop=function(){
clearInterval(Xa);
Xa=null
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
var d,f,m,g,l,p,t,r={
top:0,left:0
},n=this[0],q=n&&n.ownerDocument;
if(q)return(f=q.body)===n?e.offset.bodyOffset(n):(d=q.documentElement,e.contains(d,n)?("undefined"!=typeof n.getBoundingClientRect&&(r=n.getBoundingClientRect()),m=Db(q),g=d.clientTop||f.clientTop||0,l=d.clientLeft||f.clientLeft||0,p=m.pageYOffset||d.scrollTop,t=m.pageXOffset||d.scrollLeft,{
top:r.top+p-g,left:r.left+t-l
}):r)
};
e.offset={
bodyOffset:function(b){
var c=b.offsetTop,
d=b.offsetLeft;
return e.support.doesNotIncludeMarginInBodyOffset&&(c+=parseFloat(e.css(b,"marginTop"))||0,d+=parseFloat(e.css(b,"marginLeft"))||0),{
top:c,left:d
}
},setOffset:function(b,c,d){
var m=e.css(b,"position");
"static"===m&&(b.style.position="relative");
var g=e(b),l=g.offset(),p=e.css(b,"top"),t=e.css(b,"left"),r={

},n={

},q,A;
("absolute"===m||"fixed"===m)&&-1<e.inArray("auto",[p,t])?(n=g.position(),q=n.top,A=n.left):(q=parseFloat(p)||0,A=parseFloat(t)||0);
e.isFunction(c)&&(c=c.call(b,d,l));
null!=
c.top&&(r.top=c.top-l.top+q);
null!=c.left&&(r.left=c.left-l.left+A);
"using"in c?c.using.call(b,r):g.css(r)
}
};
e.fn.extend({
position:function(){
if(this[0]){
var b=this[0],c=this.offsetParent(),d=this.offset(),m=sc.test(c[0].nodeName)?{
top:0,left:0
}:c.offset();
return d.top-=parseFloat(e.css(b,"marginTop"))||0,d.left-=parseFloat(e.css(b,"marginLeft"))||0,m.top+=parseFloat(e.css(c[0],"borderTopWidth"))||0,m.left+=parseFloat(e.css(c[0],"borderLeftWidth"))||0,{
top:d.top-m.top,left:d.left-m.left
}
}
},offsetParent:function(){
return this.map(function(){
for(var b=
this.offsetParent||C.body;
b&&!sc.test(b.nodeName)&&"static"===e.css(b,"position");
)b=b.offsetParent;
return b||C.body
})
}
});
e.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,d){
var f=/Y/.test(d);
e.fn[b]=function(m){
return e.access(this,function(b,m,j){
var g=Db(b);
if(j===c)return g?d in g?g[d]:g.document.documentElement[m]:b[m];
g?g.scrollTo(f?e(g).scrollLeft():j,f?j:e(g).scrollTop()):b[m]=j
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
var l=arguments.length&&(f||"boolean"!=typeof m),p=f||(!0===m||!0===g?"margin":"border");
return e.access(this,function(d,f,m){
var g;
return e.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(g=d.documentElement,Math.max(d.body["scroll"+b],g["scroll"+b],d.body["offset"+b],g["offset"+b],g["client"+b])):m===c?e.css(d,f,m,p):e.style(d,f,m,p)
},d,l?m:c,l,null)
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
var l=function(c){
b.__addToManager(c)
};

this.context.addEventListener("canplaythrough",l,!0);
window.setTimeout(function(){
b.context.removeEventListener("canplaythrough",l,!0);
l("timeout")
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
var c,d=this.settings.flashMediaElement,g,l={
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
l.movie=d+"?x="+(Date.now?Date.now():+new Date);
l.flashvars=b.join("&amp;
");
for(g in l)b=document.createElement("param"),b.setAttribute("name",g),b.setAttribute("value",l[g]),n.appendChild(b);
c.outerHTML=n.outerHTML;
this.context=document.getElementById("jukebox-flashstream-"+this.id)
}else{
c=
document.createElement("embed");
c.id="jukebox-flashstream-"+this.id;
c.setAttribute("type","application/x-shockwave-flash");
c.setAttribute("width","100");
c.setAttribute("height","100");
l.play=!1;
l.loop=!1;
l.src=d+"?x="+(Date.now?Date.now():+new Date);
for(g in l)c.setAttribute(g,l[g]);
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
for(var l in d)if(g>=d[l].start&&g<=
d[l].end){
b=l;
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
d,g,l=0,n=c.length;
l<n;
l++)if(g=c[l].e,c[l].m.length&&"object"===typeof c[l].m)for(var q=0,z=c[l].m.length;
q<z;
q++)if(d=c[l].m[q],""!==b.canPlayType(d)){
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
}catch(r){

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
for(var l in c)d[l]=c[l];
d.autoplay=!1;
l=new jukebox.Player(d,b);
l.isClone=!0;
l.wasReady=!1;
return this.__clones[l.id]=l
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
var g=b[c],l=g.match(/\.([^\.]*)$/)[1];

if(l&&this.codecs[l])return g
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

},c=null,d=!0,g=!1;
if("undefined"!==typeof AudioContext)c=new AudioContext;
else if("undefined"!==typeof webkitAudioContext)c=new webkitAudioContext;
else if("undefined"!==typeof Audio){
d=!1;
try{
new Audio
}catch(l){
g=!0
}
}else d=!1,g=!0;
if(d){
var n="undefined"===typeof c.createGain?c.createGainNode():c.createGain();
n.gain.value=1;
n.connect(c.destination)
}var q=function(){
this._volume=1;
this._muted=!1;
this.usingWebAudio=d;
this.noAudio=g;
this._howls=[]
};
q.prototype={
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
var z=new q,q=null;
if(!g)var q=new Audio,r={
mp3:!!q.canPlayType("audio/mpeg;
").replace(/^no$/,""),opus:!!q.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!q.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!q.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,""),m4a:!!(q.canPlayType("audio/x-m4a;
")||q.canPlayType("audio/aac;
")).replace(/^no$/,
""),mp4:!!(q.canPlayType("audio/x-mp4;
")||q.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!q.canPlayType('audio/webm;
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
z._howls.push(this);
this.load()
};
x.prototype={
load:function(){
var d=this,l=null;
if(!g){
for(var t=0;
t<d._urls.length;
t++){
var n,q;
if(d._format)n=d._format;
else if(q=d._urls[t].toLowerCase().split("?")[0],n=
(n=q.match(/.+\.([^?]+)(\?|$)/))&&2<=n.length?n:q.match(/data\:audio\/([^?]+);
/))n=n[1];
else{
d.on("loaderror");
return
}if(r[n]){
l=d._urls[t];
break
}
}if(l){
d._src=l;
if(d._webAudio){
var x=l;
if(x in b)d._duration=b[x].duration,y(d);
else{
var D=new XMLHttpRequest;
D.open("GET",x,!0);
D.responseType="arraybuffer";
D.onload=function(){
c.decodeAudioData(D.response,function(c){
c&&(b[x]=c,y(d,c))
},function(){
d.on("loaderror")
})
};
D.onerror=function(){
d._webAudio&&(d._buffer=!0,d._webAudio=!1,d._audioNode=[],delete d._gainNode,
d.load())
};
try{
D.send()
}catch(Ya){
D.onerror()
}
}
}else{
var K=new Audio;
d._audioNode.push(K);
K.src=l;
K._pos=0;
K.preload="auto";
K.volume=z._muted?0:d._volume*z.volume();
b[l]=d;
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
},play:function(d,g){
var l=this;
"function"===typeof d&&(g=d);
if(!d||"function"===typeof d)d="_default";
if(!l._loaded)return l.on("load",function(){
l.play(d,g)
}),l;
if(!l._sprite[d])return"function"===typeof g&&g(),l;
l._inactiveNode(function(r){
r._sprite=d;
var n=0<r._pos?r._pos:l._sprite[d][0]/1E3,q=l._sprite[d][1]/1E3-r._pos,x=!(!l._loop&&!l._sprite[d][2]),y="string"===typeof g?g:
Math.round(Date.now()*Math.random())+"",K,J={
id:y,sprite:d,loop:x
};
K=setTimeout(function(){
!l._webAudio&&x&&l.stop(J.id,J.timer).play(d,J.id);
l._webAudio&&!x&&(l._nodeById(J.id).paused=!0,l._nodeById(J.id)._pos=0);
!l._webAudio&&!x&&l.stop(J.id,J.timer);
l.on("end",y)
},1E3*q);
l._onendTimer.push(K);
J.timer=l._onendTimer[l._onendTimer.length-1];
if(l._webAudio){
K=l._sprite[d][0]/1E3;
var P=l._sprite[d][1]/1E3;
r.id=y;
r.paused=!1;
K=[x,K,P];
P=l._nodeById(y);
P.bufferSource=c.createBufferSource();
P.bufferSource.buffer=
b[l._src];
P.bufferSource.connect(P.panner);
P.bufferSource.loop=K[0];
K[0]&&(P.bufferSource.loopStart=K[1],P.bufferSource.loopEnd=K[1]+K[2]);
P.bufferSource.playbackRate.value=l._rate;
l._playStart=c.currentTime;
r.gain.value=l._volume;
"undefined"===typeof r.bufferSource.start?r.bufferSource.noteGrainOn(0,n,q):r.bufferSource.start(0,n,q)
}else if(4===r.readyState)r.id=y,r.currentTime=n,r.muted=z._muted,r.volume=l._volume*z.volume(),setTimeout(function(){
r.play()
},0);
else{
l._clearEndTimer(K);
var za=d,na=
g,sa=function(){
l.play(za,na);
r.removeEventListener("canplaythrough",sa,!1)
};
r.addEventListener("canplaythrough",sa,!1);
return l
}l.on("play");
"function"===typeof g&&g(y);
return l
});
return l
},pause:function(b,c){
var d=this;
if(!d._loaded)return d.on("play",function(){
d.pause(b)
}),d;
d._clearEndTimer(c||0);
var g=b?d._nodeById(b):d._activeNode();
if(g)if(g._pos=d.pos(null,b),d._webAudio){
if(!g.bufferSource||g.paused)return d;
g.paused=!0;
"undefined"===typeof g.bufferSource.stop?g.bufferSource.noteOff(0):
g.bufferSource.stop(0)
}else g.pause();
d.on("pause");
return d
},stop:function(b,c){
var d=this;
if(!d._loaded)return d.on("play",function(){
d.stop(b)
}),d;
d._clearEndTimer(c||0);
var g=b?d._nodeById(b):d._activeNode();
if(g)if(g._pos=0,d._webAudio){
if(!g.bufferSource||g.paused)return d;
g.paused=!0;
"undefined"===typeof g.bufferSource.stop?g.bufferSource.noteOff(0):g.bufferSource.stop(0)
}else g.pause(),g.currentTime=0;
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
var g=c?d._nodeById(c):d._activeNode();
g&&(d._webAudio?g.gain.value=b:g.volume=
b*z.volume());
return d
}return d._volume
},loop:function(b){
return"boolean"===typeof b?(this._loop=b,this):this._loop
},sprite:function(b){
return"object"===typeof b?(this._sprite=b,this):this._sprite
},pos:function(b,d){
var g=this;
if(!g._loaded)return g.on("load",function(){
g.pos(b)
}),"number"===typeof b?g:g._pos||0;
b=parseFloat(b);
var l=d?g._nodeById(d):g._activeNode();
if(l)return 0<=b?(g.pause(d),l._pos=b,g.play(l._sprite,d),g):g._webAudio?l._pos+(c.currentTime-g._playStart):l.currentTime;
if(0<=b)return g;

for(l=0;
l<g._audioNode.length;
l++)if(g._audioNode[l].paused&&4===g._audioNode[l].readyState)return g._webAudio?g._audioNode[l]._pos:g._audioNode[l].currentTime
},pos3d:function(b,c,d,g){
var l=this;
c="undefined"===typeof c||!c?0:c;
d="undefined"===typeof d||!d?-0.5:d;
if(!l._loaded)return l.on("play",function(){
l.pos3d(b,c,d,g)
}),l;
if(0<=b||0>b){
if(l._webAudio){
var r=g?l._nodeById(g):l._activeNode();
r&&(l._pos3d=[b,c,d],r.panner.setPosition(b,c,d))
}
}else return l._pos3d;
return l
},fade:function(b,c,d,
g,l){
var r=this,n=Math.abs(b-c),q=b>c?"down":"up",n=n/0.01,x=d/n;
if(!r._loaded)return r.on("load",function(){
r.fade(b,c,d,g,l)
}),r;
r.volume(b,l);
for(var y=1;
y<=n;
y++)(function(){
var b=Math.round(1E3*(r._volume+("up"===q?0.01:-0.01)*y))/1E3;
setTimeout(function(){
r.volume(b,l);
b===c&&g&&g()
},x*y)
})()
},fadeIn:function(b,c,d){
return this.volume(0).play().fade(0,b,c,d)
},fadeOut:function(b,c,d,g){
var l=this;
return l.fade(l._volume,b,c,function(){
d&&d();
l.pause(g);
l.on("end")
},g)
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
var g;
this._webAudio?(g=this._setupAudioNode(),
b(g)):(this.load(),g=this._audioNode[this._audioNode.length-1],g.addEventListener("loadedmetadata",function(){
b(g)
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
b[d].connect(n);
b[d].panner=c.createPanner();
b[d].panner.setPosition(this._pos3d[0],this._pos3d[1],this._pos3d[2]);
b[d].panner.connect(b[d]);
return b[d]
},on:function(b,c){
var d=this["_on"+b];
if("function"===typeof c)d.push(c);
else for(var g=0;
g<d.length;
g++)c?
d[g].call(this,c):d[g].call(this);
return this
},off:function(b,c){
for(var d=this["_on"+b],g=c.toString(),l=0;
l<d.length;
l++)if(g===d[l].toString()){
d.splice(l,1);
break
}return this
},unload:function(){
for(var c=this._audioNode,d=0;
d<this._audioNode.length;
d++)c[d].paused||this.stop(c[d].id),this._webAudio?c[d].disconnect(0):c[d].src="";
c=z._howls.indexOf(this);
null!==c&&0<=c&&z._howls.splice(c,1);
delete b[this._src]
}
};
if(d)var y=function(b,c){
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
Howler:z,Howl:x
}
});
"undefined"!==typeof exports&&(exports.Howler=z,exports.Howl=x);
window.Howler=z;
window.Howl=x
})();

(function(b){
Number.prototype.map=function(b,c,d,g){
return d+(g-d)*((this-b)/(c-b))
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
if(b instanceof Array)for(var c=[],d=0,g=b.length;
d<g;
d++)c[d]=ig.copy(b[d]);
else for(d in c={

},b)c[d]=ig.copy(b[d]);
return c
},merge:function(b,c){
for(var d in c){
var g=c[d];
if("object"!=
typeof g||g instanceof HTMLElement||g instanceof ig.Class)b[d]=g;
else{
if(!b[d]||"object"!=typeof b[d])b[d]=g instanceof Array?[]:{

};
ig.merge(b[d],g)
}
}return b
},ksort:function(b){
if(!b||"object"!=typeof b)return[];
var c=[],d=[],g;
for(g in b)c.push(g);
c.sort();
for(g=0;
g<c.length;
g++)d.push(b[c[g]]);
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
var d=ig.prefix+ig.lib+b.replace(/\./g,"/")+".js"+ig.nocache,g=ig.$new("script");
g.type="text/javascript";
g.src=d;
g.onload=function(){
ig._waitForOnload--;
ig._execModules()
};
g.onerror=function(){
throw"Failed to load module "+b+" at "+d+" required from "+c;

};
ig.$("head")[0].appendChild(g)
},_execModules:function(){
for(var b=!1,c=0;
c<ig._loadQueue.length;
c++){
for(var d=ig._loadQueue[c],g=!0,l=0;
l<d.requires.length;
l++){
var n=d.requires[l];
ig.modules[n]?ig.modules[n].loaded||(g=!1):
(g=!1,ig._loadScript(n,d.name))
}g&&d.body&&(ig._loadQueue.splice(c,1),d.loaded=!0,d.body(),b=!0,c--)
}if(b)ig._execModules();
else if(!ig.baked&&0==ig._waitForOnload&&0!=ig._loadQueue.length){
b=[];
for(c=0;
c<ig._loadQueue.length;
c++){
g=[];
n=ig._loadQueue[c].requires;
for(l=0;
l<n.length;
l++)d=ig.modules[n[l]],(!d||!d.loaded)&&g.push(n[l]);
b.push(ig._loadQueue[c].name+" (requires: "+g.join(", ")+")")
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
var g=1,l=
{

};
b.ig.setAnimation=function(c,d){
var n=g++;
l[n]=!0;
var m=function(){
l[n]&&(b.requestAnimationFrame(m,d),c())
};
b.requestAnimationFrame(m,d);
return n
};
b.ig.clearAnimation=function(b){
delete l[b]
}
}else b.ig.setAnimation=function(c){
return b.setInterval(c,1E3/60)
},b.ig.clearAnimation=function(c){
b.clearInterval(c)
};
var n=!1,q=/xyz/.test(function(){
xyz
})?/\bparent\b/:/.*/;
b.ig.Class=function(){

};
var z=function(b){
var c=this.prototype,d={

},g;
for(g in b)"function"==typeof b[g]&&"function"==typeof c[g]&&
q.test(b[g])?(d[g]=c[g],c[g]=function(b,c){
return function(){
var g=this.parent;
this.parent=d[b];
var l=c.apply(this,arguments);
this.parent=g;
return l
}
}(g,b[g])):c[g]=b[g]
};
b.ig.Class.extend=function(c){
function d(){
if(!n){
if(this.staticInstantiate){
var b=this.staticInstantiate.apply(this,arguments);
if(b)return b
}for(var c in this)"object"==typeof this[c]&&(this[c]=ig.copy(this[c]));
this.init&&this.init.apply(this,arguments)
}return this
}var g=this.prototype;
n=!0;
var l=new this;
n=!1;
for(var p in c)l[p]=
"function"==typeof c[p]&&"function"==typeof g[p]&&q.test(c[p])?function(b,c){
return function(){
var d=this.parent;
this.parent=g[b];
var l=c.apply(this,arguments);
this.parent=d;
return l
}
}(p,c[p]):c[p];
d.prototype=l;
d.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=z;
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
var g=g.getImageData(0,0,this.width,this.height),l=ig.$new("canvas");
l.width=c;
l.height=d;
for(var n=l.getContext("2d"),q=n.getImageData(0,0,c,d),z=0;
z<d;
z++)for(var r=0;
r<c;
r++){
var x=4*(Math.floor(z/b)*this.width+Math.floor(r/b)),y=4*(z*c+r);
q.data[y]=g.data[x];
q.data[y+1]=g.data[x+1];
q.data[y+2]=g.data[x+2];
q.data[y+3]=g.data[x+3]
}n.putImageData(q,0,0);
this.data=
l
},draw:function(b,c,d,g,l,n){
if(this.loaded){
var q=ig.system.scale;
l=(l?l:this.width)*q;
n=(n?n:this.height)*q;
ig.system.context.drawImage(this.data,d?d*q:0,g?g*q:0,l,n,ig.system.getDrawPos(b),ig.system.getDrawPos(c),l,n);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,g,l,n,q){
l=l?l:g;
if(this.loaded&&!(g>this.width||l>this.height)){
var z=ig.system.scale,r=Math.floor(g*z),x=Math.floor(l*z),y=n?-1:1,m=q?-1:1;
if(n||q)ig.system.context.save(),ig.system.context.scale(y,m);
ig.system.context.drawImage(this.data,
Math.floor(d*g)%this.width*z,Math.floor(d*g/this.width)*l*z,r,x,ig.system.getDrawPos(b)*y-(n?r:0),ig.system.getDrawPos(c)*m-(q?x:0),r,x);
(n||q)&&ig.system.context.restore();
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
for(var l=this.height+this.lineSpacing,n=0;
n<b.length;
n++)this.draw(b[n],c,d+n*l,g)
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
var g=ig.system.scale,l=this.widthMap[b]*g,n=(this.height-2)*g;
ig.system.context.drawImage(this.data,this.indices[b]*g,0,l,n,ig.system.getDrawPos(c),ig.system.getDrawPos(d),l,n);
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
for(var c=c.getImageData(0,b.height-1,b.width,1),d=0,g=0,l=0;
l<b.width;
l++){
var n=4*l+3;
0!=c.data[n]?g++:0==c.data[n]&&g&&(this.widthMap.push(g),this.indices.push(l-g),d++,g=0)
}this.widthMap.push(g);
this.indices.push(l-g)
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
var l=new Audio(g);
l.load();

this.clips[b].push(l)
}return this.clips[b][0]
}var n=new Audio(g);
d&&(n.addEventListener("canplaythrough",function z(c){
n.removeEventListener("canplaythrough",z,!1);
d(b,!0,c)
},!1),n.addEventListener("error",function(c){
d(b,!0,c)
},!1));
n.preload="auto";
n.load();
this.clips[b]=[n];
if(c)for(c=1;
c<ig.Sound.channels;
c++)l=new Audio(g),l.load(),this.clips[b].push(l);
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

},currentTrack:null,currentIndex:0,random:!1,_volume:1,_loop:!0,_fadeInterval:0,_fadeTimer:null,_endedCallbackBound:null,init:function(){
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
fps:30,width:320,height:240,realWidth:320,realHeight:240,scale:1,tick:0,animationId:0,newGameClass:null,running:!1,delegate:null,clock:null,canvas:null,context:null,init:function(b,c,d,g,l){
this.fps=c;
this.clock=new ig.Timer;
this.canvas=ig.$(b);
this.resize(d,g,l);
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
var c=b.pageX,l=b.pageY;
b.touches&&(c=b.touches[0].clientX,l=b.touches[0].clientY);
this.mouse.x=(c-d)/ig.system.scale;
this.mouse.y=(l-g)/ig.system.scale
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
ig.main=function(b,c,d,g,l,n,q){
ig.system=new ig.System(b,d,g,l,n||1);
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
var l=0;
d==b&&Math.abs(d.vel.y-c.vel.y)<d.minBounceVelocity&&(d.standing=!0,l=c.vel.x*ig.system.tick);
b=ig.game.collisionMap.trace(d.pos.x,d.pos.y,l,d==b?-g:g,d.size.x,d.size.y);
d.pos.y=b.pos.y;
d.pos.x=b.pos.x
}else ig.game.gravity&&(c.standing||0<b.vel.y)?(d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,0,-(b.pos.y+b.size.y-c.pos.y),b.size.x,b.size.y),b.pos.y=d.pos.y,0<b.bounciness&&b.vel.y>b.minBounceVelocity?b.vel.y*=-b.bounciness:(b.standing=!0,b.vel.y=0)):(d=
(b.vel.y-c.vel.y)/2,b.vel.y=-d,c.vel.y=d,l=c.vel.x*ig.system.tick,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,l,-g/2,b.size.x,b.size.y),b.pos.y=d.pos.y,b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,0,g/2,c.size.x,c.size.y),c.pos.y=b.pos.y)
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
lastSlope:1,tiledef:null,init:function(b,c,l){
this.parent(b,c);
this.tiledef=l||ig.CollisionMap.defaultTileDef;
for(var n in this.tiledef)n|0>this.lastSlope&&(this.lastSlope=n|0)
},trace:function(b,c,l,n,q,z){
var r={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},x=Math.ceil(Math.max(Math.abs(l),Math.abs(n))/this.tilesize);
if(1<x)for(var y=l/x,m=n/x,p=0;
p<x&&(y||m)&&!(this._traceStep(r,
b,c,y,m,q,z,l,n,p),b=r.pos.x,c=r.pos.y,r.collision.x&&(l=y=0),r.collision.y&&(n=m=0),r.collision.slope);
p++);
else this._traceStep(r,b,c,l,n,q,z,l,n,0);
return r
},_traceStep:function(b,c,l,n,q,z,r,x,y,m){
b.pos.x+=n;
b.pos.y+=q;
var p=0;
if(n){
var t=0<n?z:0,A=0>n?this.tilesize:0,p=Math.max(Math.floor(l/this.tilesize),0),M=Math.min(Math.ceil((l+r)/this.tilesize),this.height);
n=Math.floor((b.pos.x+t)/this.tilesize);
var L=Math.floor((c+t)/this.tilesize);
if(0<m||n==L||0>L||L>=this.width)L=-1;
if(0<=n&&n<this.width)for(var D=
p;
D<M&&!(-1!=L&&(p=this.data[D][L],1<p&&p<=this.lastSlope&&this._checkTileDef(b,p,c,l,x,y,z,r,L,D)));
D++)if(p=this.data[D][n],1==p||p>this.lastSlope||1<p&&this._checkTileDef(b,p,c,l,x,y,z,r,n,D)){
if(1<p&&p<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=p;
c=b.pos.x=n*this.tilesize-t+A;
x=0;
break
}
}if(q){
t=0<q?r:0;
q=0>q?this.tilesize:0;
p=Math.max(Math.floor(b.pos.x/this.tilesize),0);
A=Math.min(Math.ceil((b.pos.x+z)/this.tilesize),this.width);
D=Math.floor((b.pos.y+t)/this.tilesize);

M=Math.floor((l+t)/this.tilesize);
if(0<m||D==M||0>M||M>=this.height)M=-1;
if(0<=D&&D<this.height)for(n=p;
n<A&&!(-1!=M&&(p=this.data[M][n],1<p&&p<=this.lastSlope&&this._checkTileDef(b,p,c,l,x,y,z,r,n,M)));
n++)if(p=this.data[D][n],1==p||p>this.lastSlope||1<p&&this._checkTileDef(b,p,c,l,x,y,z,r,n,D)){
if(1<p&&p<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=p;
b.pos.y=D*this.tilesize-t+q;
break
}
}
},_checkTileDef:function(b,c,l,n,q,z,r,x,y,m){
var p=this.tiledef[c];
if(!p)return!1;
c=(p[2]-
p[0])*this.tilesize;
var t=(p[3]-p[1])*this.tilesize,A=p[4];
r=l+q+(0>t?r:0)-(y+p[0])*this.tilesize;
x=n+z+(0<c?x:0)-(m+p[1])*this.tilesize;
if(0<c*x-t*r){
if(0>q*-t+z*c)return A;
y=Math.sqrt(c*c+t*t);
m=t/y;
y=-c/y;
var M=r*m+x*y,p=m*M,M=y*M;
if(p*p+M*M>=q*q+z*z)return A||0.5>c*(x-z)-t*(r-q);
b.pos.x=l+q-p;
b.pos.y=n+z-M;
b.collision.slope={
x:c,y:t,nx:m,ny:y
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
trace:function(b,c,l,n){
return{
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b+l,y:c+n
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
for(var l=0;
l<g;
l++){
this.preRenderedChunks[l]=[];
for(var n=0;
n<d;
n++)this.preRenderedChunks[l][n]=this.preRenderChunk(n,l,n==d-1?b-n*this.chunkSize:this.chunkSize,l==g-1?c-l*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,
c,d,g){
var l=d/this.tilesize/ig.system.scale+1,n=g/this.tilesize/ig.system.scale+1,q=b*this.chunkSize/ig.system.scale%this.tilesize,z=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var r=ig.$new("canvas");
r.width=d;
r.height=g;
d=ig.system.context;
ig.system.context=r.getContext("2d");
for(g=0;
g<l;
g++)for(var x=0;
x<n;
x++)if(g+b<this.width&&x+c<this.height){
var y=this.data[x+c][g+b];

y&&this.tiles.drawTile(g*this.tilesize-q,x*this.tilesize-z,y-1,this.tilesize)
}ig.system.context=d;
return r
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
this.repeat&&(b%=this.width*this.tilesize*ig.system.scale,c%=this.height*this.tilesize*ig.system.scale);
var d=Math.max(Math.floor(b/
this.chunkSize),0),g=Math.max(Math.floor(c/this.chunkSize),0),l=Math.ceil((b+ig.system.realWidth)/this.chunkSize),n=Math.ceil((c+ig.system.realHeight)/this.chunkSize),q=this.preRenderedChunks[0].length,z=this.preRenderedChunks.length;
this.repeat||(l=Math.min(l,q),n=Math.min(n,z));
for(var r=0;
g<n;
g++){
for(var x=0,y=d;
y<l;
y++){
var m=this.preRenderedChunks[g%z][y%q],p=-b+y*this.chunkSize-x,t=-c+g*this.chunkSize-r;
ig.system.context.drawImage(m,p,t);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle=
"#f0f",ig.system.context.strokeRect(p,t,this.chunkSize,this.chunkSize));
this.repeat&&m.width<this.chunkSize&&p+m.width<ig.system.realWidth&&(x=this.chunkSize-m.width,l++)
}this.repeat&&m.height<this.chunkSize&&t+m.height<ig.system.realHeight&&(r=this.chunkSize-m.height,n++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),g=(this.scroll.y/this.tilesize).toInt(),l=this.scroll.x%this.tilesize,n=this.scroll.y%this.tilesize,q=-l-this.tilesize,l=ig.system.width+this.tilesize-
l,z=ig.system.height+this.tilesize-n,r=-1,n=-n-this.tilesize;
n<z;
r++,n+=this.tilesize){
var x=r+g;
if(x>=this.height||0>x){
if(!this.repeat)continue;
x=0<x?x%this.height:(x+1)%this.height+this.height-1
}for(var y=-1,m=q;
m<l;
y++,m+=this.tilesize){
b=y+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=0<b?b%this.width:(b+1)%this.width+this.width-1
}if(b=this.data[x][b])(c=this.anims[b-1])?c.draw(m,n):this.tiles.drawTile(m,n,b-1,this.tilesize)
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
var l="string"===typeof b?ig.global[b]:b;
if(!l)throw"Can't spawn entity of type "+b;
b=new l(c,d,g||{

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

},l=Math.floor(d.pos.y/this.cellSize),n=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,q=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,z=Math.floor(d.pos.x/this.cellSize);
z<n;
z++)for(var r=l;
r<q;
r++)if(b[z])if(b[z][r]){
for(var x=b[z][r],y=0;
y<x.length;
y++)d.touches(x[y])&&!g[x[y].id]&&(g[x[y].id]=!0,ig.Entity.checkPair(d,x[y]));
x.push(d)
}else b[z][r]=[d];
else b[z]={

},b[z][r]=[d]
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
var l=this.panelMenu.childNodes[d];
if(l.textContent>c.label){
this.panelMenu.insertBefore(b,l);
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
},_debugDrawLine:function(b,c,d,g,l){
ig.system.context.strokeStyle=b;
ig.system.context.lineWidth=1;
ig.system.context.beginPath();
ig.system.context.moveTo(ig.system.getDrawPos(c-ig.game.screen.x),ig.system.getDrawPos(d-ig.game.screen.y));
ig.system.context.lineTo(ig.system.getDrawPos(g-ig.game.screen.x),ig.system.getDrawPos(l-ig.game.screen.y));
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
var g=ig.system.scale,l=ig.$new("canvas"),
n=l.getContext("2d"),q=c.tiles.width*g,z=c.tiles.height*g,r=q/c.tilesize;
n.drawImage(c.tiles.data,0,0,q,z,0,0,r,z/c.tilesize);
n=ig.$new("canvas");
n.width=c.width*g;
n.height=c.height*g;
var x=n.getContext("2d");
ig.game.clearColor&&(x.fillStyle=ig.game.clearColor,x.fillRect(0,0,q,z));
for(z=q=0;
z<c.width;
z++)for(var y=0;
y<c.height;
y++)(q=c.data[y][z])&&x.drawImage(l,Math.floor((q-1)*g%r),Math.floor((q-1)*g/r)*g,g,g,z*g,y*g,g,g);
l=ig.$new("div");
l.className="ig_debug_map_container";
l.style.width=c.width*
g+"px";
l.style.height=c.height*g+"px";
r=ig.$new("div");
r.className="ig_debug_map_screen";
r.style.width=ig.system.width/c.tilesize*g-2+"px";
r.style.height=ig.system.height/c.tilesize*g-2+"px";
this.mapScreens[d]=r;
l.appendChild(n);
l.appendChild(r);
b.container.appendChild(l)
},afterRun:function(){
for(var b=ig.system.scale,c=0;
c<this.maps.length;
c++){
var d=this.maps[c],g=this.mapScreens[c];
if(d&&g){
var l=d.scroll.x/d.tilesize,n=d.scroll.y/d.tilesize;
d.repeat&&(l%=d.width,n%=d.height);
g.style.left=l*b+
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
var l=ig.$new("span");
l.className="ig_debug_legend_number";
l.appendChild(document.createTextNode("0"));
var n=ig.$new("span");
n.className="ig_debug_legend";
n.appendChild(g);
n.appendChild(document.createTextNode(c+" ("));
n.appendChild(l);
n.appendChild(document.createTextNode("ms)"));
this.container.appendChild(n);
this.clocks[b]={
description:c,color:d,current:0,start:Date.now(),avg:0,html:l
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
var l=g.current*this.msHeight,c=c-l;
this.ctx.fillRect(b,c,1,l);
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
splashDesktop:new ig.Image("media/graphics/splash/desktop/cover.jpg"),splashMobile:new ig.Image("media/graphics/splash/mobile/cover.jpg"),loadingFrame:new ig.Image("media/graphics/splash/loadingFrame.png"),loadingBar:new ig.Image("media/graphics/splash/loadingBar.png"),init:function(b,c){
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
this._drawStatus+=(this.status-this._drawStatus)/5;
ig.system.context.fillStyle="#000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
this.splashMobile.draw(0,0);
var b=this._drawStatus;
0>=b&&(b=0.1);
ig.system.context.drawImage(this.loadingBar.data,0,0,this.loadingBar.width*b,this.loadingBar.height,26,296,this.loadingBar.width*b,this.loadingBar.height);
ig.system.context.drawImage(this.loadingFrame.data,0,0,
this.loadingFrame.width,this.loadingFrame.height,26,296,this.loadingFrame.width,this.loadingFrame.height)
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
var l={

},n={

},q={

},z=0,r=!1,x=!1,y=!1;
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
y=b
};
this.initEnd=function(b,c,d){
if("object"!==typeof c[b])d[b]=c[b];
else for(subprop in c[b])d[b]||(d[b]={

}),this.initEnd(subprop,c[b],d[b])
};
this.initStart=function(b,c,d,g){
if("object"!==typeof d[b])"undefined"!==typeof c[b]&&(g[b]=d[b]);
else for(subprop in d[b])g[b]||(g[b]={

}),"undefined"!==typeof c[b]&&this.initStart(subprop,
c[b],d[b],g[b])
};
this.start=function(){
this.paused=this.complete=!1;
this.loopNum=this.loopCount;
z=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
x=!0;
r=new ig.Timer;
for(var d in c)this.initEnd(d,c,n);
for(d in n)this.initStart(d,n,b,l),this.initDelta(d,q,b,n)
};
this.initDelta=function(b,c,d,g){
if("object"!==typeof g[b])c[b]=g[b]-d[b];
else for(subprop in g[b])c[b]||(c[b]={

}),this.initDelta(subprop,c[b],d[b],g[b])
};
this.propUpdate=function(b,c,d,g,l){
if("object"!==typeof d[b])c[b]="undefined"!=typeof d[b]?
d[b]+g[b]*l:c[b];
else for(subprop in d[b])this.propUpdate(subprop,c[b],d[b],g[b],l)
};
this.propSet=function(b,c,d){
if("object"!==typeof c[b])d[b]=c[b];
else for(subprop in c[b])d[b]||(d[b]={

}),this.propSet(subprop,c[b],d[b])
};
this.update=function(){
if(!x)return!1;
if(this.delay){
if(r.delta()<this.delay)return;
this.delay=0;
r.reset()
}if(this.paused||this.complete)return!1;
var c=(r.delta()+z)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in q)this.propUpdate(property,b,l,q,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
y&&y.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in l)this.propSet(property,l,b);
z=0;
r.reset();
-1!=this.loopNum&&this.loopNum--
}else if(this.loop==ig.Tween.Loop.Reverse){
c={

};
d={

};
ig.merge(c,n);
ig.merge(d,l);
ig.merge(l,c);
ig.merge(n,d);
for(property in n)this.initDelta(property,q,b,n);
z=0;
r.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
z+=r.delta()
};
this.resume=function(){
this.paused=
!1;
r.reset()
};
this.stop=function(b){
b&&(this.loop=this.complete=this.paused=!1,z+=d,this.update());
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
resources:["media/audio/bgm_mobile.mp3","media/audio/bgm_mobile.ogg"],autoplay:"music",spritemap:{
music:{
start:0,end:8.25,loop:!0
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
},logoIm:new ig.Image("branding/splash1.png"),init:function(b,c,d){
this.parent(b,c,d);
this.logo=new ig.AnimationSheet(this.logoIm.path,this.logoIm.width,this.logoIm.height);
this.size.x=this.logoIm.width;
this.size.y=this.logoIm.height;
this.anims.idle=
new ig.Animation(this.logo,0,[0],!0);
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
_SETTINGS.Branding.Logo.Link,!0)
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==b)return!0;
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,g){
var l=ig.$new("div");
l.id=b;
document.body.appendChild(l);
$("#"+l.id).css("float","left");

$("#"+l.id).css("position","absolute");
if(ig.ua.mobile){
var n=window.innerHeight/mobileHeight,q=window.innerWidth/mobileWidth;
$("#"+l.id).css("left",this.pos.x*q);
$("#"+l.id).css("top",this.pos.y*n);
$("#"+l.id).css("width",this.size.x*q);
$("#"+l.id).css("height",this.size.y*n)
}else n=w/2-destW/2,q=h/2-destH/2,console.log(n,q),$("#"+l.id).css("left",n+this.pos.x*multiplier),$("#"+l.id).css("top",q+this.pos.y*multiplier),$("#"+l.id).css("width",this.size.x*multiplier),$("#"+l.id).css("height",this.size.y*
multiplier);
g?$("#"+l.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+l.id).html("<a href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>");
dynamicClickableEntityDivs[b]={

};
dynamicClickableEntityDivs[b].width=this.size.x*multiplier;
dynamicClickableEntityDivs[b].height=this.size.y*multiplier;
dynamicClickableEntityDivs[b].entity_pos_x=this.pos.x;
dynamicClickableEntityDivs[b].entity_pos_y=this.pos.y
},draw:function(){
var b="#ffffff";

_SETTINGS.Branding.Splash.BgColour&&(b=_SETTINGS.Branding.Splash.BgColour);
ig.system.context.fillStyle=b;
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
},zIndex:10001,init:function(b,c,d){
this.parent(b,c,d);
"undefined"==typeof wm&&(_SETTINGS.Branding.Logo.Enabled?(this.size.x=_SETTINGS.Branding.Logo.Width,this.size.y=_SETTINGS.Branding.Logo.Height,d&&d.centralize&&(this.pos.x=ig.system.width/
2-this.size.x/2,console.log("centralize true ... centering branded logo ..."))):this.kill());
this.anims.idle=new ig.Animation(this.logo,0,[0],!0);
this.currentAnim=this.anims.idle;
d?(console.log("branding settings found ... using that div layer name"),b=d.div_layer_name):b="branding-logo";
_SETTINGS.Branding.Logo.LinkEnabled&&(console.log("logo link enabled"),this.checkClickableLayer(b,_SETTINGS.Branding.Logo.Link,!0));
console.log("branding logo spawed ...")
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==
b)return!0;
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"branding/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,g){
var l=ig.$new("div");
l.id=b;
document.body.appendChild(l);
$("#"+l.id).css("float","left");
$("#"+l.id).css("position","absolute");
if(ig.ua.mobile){
var n=window.innerHeight/mobileHeight,q=window.innerWidth/mobileWidth;

$("#"+l.id).css("left",this.pos.x*q);
$("#"+l.id).css("top",this.pos.y*n);
$("#"+l.id).css("width",this.size.x*q);
$("#"+l.id).css("height",this.size.y*n)
}else n=w/2-destW/2,q=h/2-destH/2,console.log(n,q),$("#"+l.id).css("left",n+this.pos.x*multiplier),$("#"+l.id).css("top",q+this.pos.y*multiplier),$("#"+l.id).css("width",this.size.x*multiplier),$("#"+l.id).css("height",this.size.y*multiplier);
g?$("#"+l.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):
$("#"+l.id).html("<a href='"+c+"'><img style='width:100%;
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
var l=ig.$new("div");
l.id=b;
document.body.appendChild(l);
$("#"+l.id).css("float","left");
$("#"+l.id).css("position","absolute");
if(ig.ua.mobile){
var n=window.innerHeight/mobileHeight,q=window.innerWidth/mobileWidth;
$("#"+l.id).css("left",this.pos.x*q);
$("#"+l.id).css("top",this.pos.y*n);
$("#"+l.id).css("width",this.size.x*q);
$("#"+l.id).css("height",this.size.y*n)
}else n=w/2-destW/2,q=h/2-destH/2,console.log(n,q),$("#"+l.id).css("left",n+this.pos.x*
multiplier),$("#"+l.id).css("top",q+this.pos.y*multiplier),$("#"+l.id).css("width",this.size.x*multiplier),$("#"+l.id).css("height",this.size.y*multiplier);
g?$("#"+l.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+l.id).html("<a href='"+c+"'><img style='width:100%;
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
},move:0,mIconAnim:0,shieldAnim:0,titleAnim:0,kittyAnim:-1,kittyImage:new ig.Image("media/graphics/opening/kitty.png"),kittyTitleImage:new ig.Image("media/graphics/opening/kittytitle.png"),kittyOpening:!0,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
if(_SETTINGS.DeveloperBranding.Splash.Enabled){
this.initTimer=new ig.Timer(0.1);
try{
this.kittyOpening?ig.game.kittyopening.play():
createjs.Sound.play("opening")
}catch(b){
console.log(b)
}
}else ig.game.director.nextLevel(),ig.system.context.globalAlpha=1,this.kill()
},update:function(){
this.parent();
this.kittyOpening?this.updateKittyOpening():this.updateOriginalShieldOpening()
},draw:function(){
this.parent();
ig.global.wm||(this.nextLevelTimer&&0>this.nextLevelTimer.delta()&&(ig.system.context.globalAlpha=-this.nextLevelTimer.delta()),this.kittyOpening?this.drawKittyOpening():this.drawOriginalShieldOpening())
},updateKittyOpening:function(){
this.initTimer&&
0<this.initTimer.delta()&&(this.initTimer=null,this.kittyTimer=new ig.Timer(0.15));
this.kittyTimer&&0<this.kittyTimer.delta()&&(7>this.kittyAnim?(this.kittyAnim++,this.kittyTimer.reset()):(this.kittyTimer=null,this.nextLevelTimer=new ig.Timer(2)));
this.nextLevelTimer&&0<this.nextLevelTimer.delta()&&(this.nextLevelTimer=null,ig.game.director.nextLevel(),ig.system.context.globalAlpha=1)
},drawKittyOpening:function(){
var b=ig.system.context.createLinearGradient(0,0,0,ig.system.height);
b.addColorStop(0,
"#ffed94");
b.addColorStop(1,"#ffcd85");
ig.system.context.fillStyle=b;
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
this.kittyImage.drawTile(ig.system.width/2-this.kittyImage.width/8,ig.system.height/2-this.kittyImage.height/4,this.kittyAnim,218,325);
this.kittyTitleImage.drawTile(ig.system.width/2-this.kittyTitleImage.width/2,485,this.kittyAnim,380,37);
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
x:10,y:10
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
var l=ig.$new("div");
l.id=b;
document.body.appendChild(l);
$("#"+l.id).css("float","left");
$("#"+l.id).css("width",this.size.x*multiplier);
$("#"+l.id).css("height",this.size.y*multiplier);
$("#"+l.id).css("position","absolute");
var n=w/2-destW/2,q=h/2-destH/2;

w==mobileWidth?($("#"+l.id).css("left",this.pos.x),$("#"+l.id).css("top",this.pos.y)):($("#"+l.id).css("left",n+this.pos.x*multiplier),$("#"+l.id).css("top",q+this.pos.y*multiplier));
g?$("#"+l.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+l.id).html("<a href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>");
dynamicClickableEntityDivs[b]={

};
dynamicClickableEntityDivs[b].width=$("#"+l.id).width();
dynamicClickableEntityDivs[b].height=
$("#"+l.id).height();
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

ig.module("game.entities.player").requires("impact.entity").defines(function(){
EntityPlayer=ig.Entity.extend({
size:{
x:257,y:388
},offset:{
x:80,y:60
},type:ig.Entity.TYPE.B,finishAnimationIndex:-1,animSheet0:new ig.AnimationSheet("media/graphics/sprites/kitty/anim/0.png",420,528),animSheet1:new ig.AnimationSheet("media/graphics/sprites/kitty/anim/1.png",420,528),animSheet2:new ig.AnimationSheet("media/graphics/sprites/kitty/anim/2.png",420,528),animSheet3:new ig.AnimationSheet("media/graphics/sprites/kitty/anim/3.png",
420,528),animSheet4:new ig.AnimationSheet("media/graphics/sprites/kitty/anim/4.png",420,528),animSheet5:new ig.AnimationSheet("media/graphics/sprites/kitty/anim/5.png",420,528),animSheet6:new ig.AnimationSheet("media/graphics/sprites/kitty/anim/6.png",420,528),animSheet7:new ig.AnimationSheet("media/graphics/sprites/kitty/anim/7.png",420,528),animSheet8:new ig.AnimationSheet("media/graphics/sprites/kitty/anim/8.png",420,528),animSheet9:new ig.AnimationSheet("media/graphics/sprites/kitty/anim/9.png",
420,528),endanimSheet0:new ig.AnimationSheet("media/graphics/sprites/kitty/end/0.png",420,528),endanimSheet1:new ig.AnimationSheet("media/graphics/sprites/kitty/end/1.png",420,528),endanimSheet2:new ig.AnimationSheet("media/graphics/sprites/kitty/end/2.png",420,528),endanimSheet3:new ig.AnimationSheet("media/graphics/sprites/kitty/end/3.png",420,528),endanimSheet4:new ig.AnimationSheet("media/graphics/sprites/kitty/end/4.png",420,528),barFrameImg:new ig.Image("media/graphics/sprites/happy-bar-frame.png"),
barImg:new ig.Image("media/graphics/sprites/happy-bar-fill.png"),barBgImg:new ig.Image("media/graphics/sprites/happy-bar-bg.png"),barHapiness:0,barSpeed:0.5,animIndex:0,animSpeed:0.2,init:function(b,c,d){
this.parent(b,c,d);
this.anims[0]=new ig.Animation(this.animSheet0,0.15,[0],!1);
this.anims[1]=new ig.Animation(this.animSheet1,0.15,[0],!1);
this.anims[2]=new ig.Animation(this.animSheet2,0.15,[0],!1);
this.anims[3]=new ig.Animation(this.animSheet3,0.15,[0],!1);
this.anims[4]=new ig.Animation(this.animSheet4,
0.15,[0],!1);
this.anims[5]=new ig.Animation(this.animSheet5,0.15,[0],!1);
this.anims[6]=new ig.Animation(this.animSheet6,0.15,[0],!1);
this.anims[7]=new ig.Animation(this.animSheet7,0.15,[0],!1);
this.anims[8]=new ig.Animation(this.animSheet8,0.15,[0],!1);
this.anims[9]=new ig.Animation(this.animSheet9,0.15,[0],!1);
this.anims[10]=new ig.Animation(this.endanimSheet0,0.15,[0],!1);
this.anims[11]=new ig.Animation(this.endanimSheet1,0.15,[0],!1);
this.anims[12]=new ig.Animation(this.endanimSheet2,0.15,[0],
!1);
this.anims[13]=new ig.Animation(this.endanimSheet3,0.15,[0],!1);
this.anims[14]=new ig.Animation(this.endanimSheet4,0.15,[0],!1)
},update:function(){
this.parent();
if(this.isClicking){
if(ig.ua.mobile)var b=ig.input.mouse.x/widthRatio,c=ig.input.mouse.y/heightRatio;
else b=ig.input.mouse.x/multiplier,c=ig.input.mouse.y/multiplier;
if(b!=this.currentMousePositionX||c!=this.currentMousePositionY)this.barHapiness+=this.barSpeed,this.animIndex+=this.animSpeed,this.clickSoundTimer||(ig.game.click.play(),
this.clickSoundTimer=new ig.Timer(0.35));
ig.ua.mobile?(this.currentMousePositionX=ig.input.mouse.x/widthRatio,this.currentMousePositionY=ig.input.mouse.y/heightRatio):(this.currentMousePositionX=ig.input.mouse.x/multiplier,this.currentMousePositionY=ig.input.mouse.y/multiplier);
(ig.input.released("click")||this.checkOverlapWithPointer())&&this.released()
}this.clickSoundTimer&&0<this.clickSoundTimer.delta()&&(this.clickSoundTimer=null);
this.currentAnim=0<=this.finishAnimationIndex?this.anims["1"+this.finishAnimationIndex]:
this.anims[Math.floor(this.animIndex)%10]
},checkOverlapWithPointer:function(){
var b=ig.game.getEntitiesByType(EntityPointer)[0];
b.pos.x>this.pos.x+this.size.x&&this.released();
b.pos.x+b.size.x<this.pos.x&&this.released();
b.pos.y>this.pos.y+this.size.y&&this.released();
b.pos.y+b.size.y<this.pos.y&&this.released()
},released:function(){
this.isClicking=!1;
0.9<=this.barHapiness/100&&(this.finishAnimationIndex=Math.floor(5*Math.random()),ig.ua.android||(0==this.finishAnimationIndex?ig.game.end0.play():
1==this.finishAnimationIndex?ig.game.end1.play():2==this.finishAnimationIndex?ig.game.end2.play():3==this.finishAnimationIndex?ig.game.end3.play():4==this.finishAnimationIndex&&ig.game.end4.play()),this.animIndex=this.barHapiness=0)
},clicked:function(){
0<=this.finishAnimationIndex&&(this.finishAnimationIndex=-1);
this.isClicking=!0;
if(ig.ua.mobile)var b=ig.input.mouse.x/widthRatio,c=ig.input.mouse.y/heightRatio;
else b=ig.input.mouse.x/multiplier,c=ig.input.mouse.y/multiplier;
this.currentMousePositionX=
b;
this.currentMousePositionY=c
},draw:function(){
this.parent();
ig.system.context.drawImage(this.barBgImg.data,0,0,this.barBgImg.width,this.barBgImg.height,33-ig.game.screen.x,27-ig.game.screen.y,this.barBgImg.width,this.barBgImg.height);
var b=this.barHapiness/100;
0>=b&&(b=1E-4);
1<b&&(b=1);
ig.system.context.drawImage(this.barImg.data,0,0,this.barImg.width*b,this.barImg.height,33-ig.game.screen.x,27-ig.game.screen.y,this.barImg.width*b,this.barImg.height);
ig.system.context.drawImage(this.barFrameImg.data,
0,0,this.barFrameImg.width,this.barFrameImg.height,33-ig.game.screen.x,27-ig.game.screen.y,this.barFrameImg.width,this.barFrameImg.height)
}
})
});
ig.baked=!0;

ig.module("game.entities.btn-mute").requires("impact.entity").defines(function(){
EntityBtnMute=ig.Entity.extend({
size:{
x:82,y:64
},type:ig.Entity.TYPE.B,buttonImg:new ig.Image("media/graphics/sprites/mute.png"),buttonImgIndex:1,init:function(b,c,d){
this.parent(b,c,d);
this.buttonImgIndex=ig.game.muted?0:1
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
b&&(ig.game.muted?(this.buttonImgIndex=1,ig.game.unmute()):ig.game.muted||(this.buttonImgIndex=0,ig.game.mute()))
},clicked:function(){
this.isClicking=!0
},draw:function(){
this.parent();
this.isClicking?ig.system.context.drawImage(this.buttonImg.data,this.size.x*this.buttonImgIndex,
0,this.size.x,this.size.y,this.pos.x-5,this.pos.y-5,this.size.x+10,this.size.y+10):ig.system.context.drawImage(this.buttonImg.data,this.size.x*this.buttonImgIndex,0,this.size.x,this.size.y,this.pos.x-ig.game.screen.x,this.pos.y-ig.game.screen.y,this.size.x,this.size.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.btn-moregames").requires("impact.entity").defines(function(){
EntityBtnMoregames=ig.Entity.extend({
gravityFactor:0,logo:new ig.AnimationSheet("media/graphics/sprites/moregames.png",82,67),size:{
x:82,y:67
},init:function(b,c,d){
this.parent(b,c,d);
"undefined"==typeof wm&&(_SETTINGS.MoreGames.Enabled?(d?(console.log("settings found ... using that div layer name"),b=d.div_layer_name):b="more-games",console.log("div_layer_name:",b),this.checkClickableLayer(b,_SETTINGS.MoreGames.Link,
_SETTINGS.MoreGames.NewWindow)):this.kill());
this.anims.idle=new ig.Animation(this.logo,0,[0],!0);
this.currentAnim=this.anims.idle
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==b)return console.log("clickable layer already exists ..."),!0;
console.log("doesnt exist yet ...");
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,
c,"branding/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,g){
var l=ig.$new("div");
l.id=b;
document.body.appendChild(l);
$("#"+l.id).css("float","left");
$("#"+l.id).css("position","absolute");
if(ig.ua.mobile){
var n=window.innerHeight/mobileHeight,q=window.innerWidth/mobileWidth;
$("#"+l.id).css("left",this.pos.x*q);
$("#"+l.id).css("top",this.pos.y*n);
$("#"+l.id).css("width",this.size.x*q);
$("#"+l.id).css("height",this.size.y*n)
}else n=document.getElementById("game").offsetLeft,q=document.getElementById("game").offsetTop,
$("#"+l.id).css("left",n+this.pos.x*multiplier),$("#"+l.id).css("top",q+this.pos.y*multiplier),$("#"+l.id).css("width",this.size.x*multiplier),$("#"+l.id).css("height",this.size.y*multiplier);
g?$("#"+l.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+l.id).html("<a href='"+c+"'><img style='width:100%;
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

ig.module("game.levels.ingame-mobile").requires("impact.image","game.entities.player","game.entities.btn-mute","game.entities.btn-moregames","game.entities.branding-logo-placeholder","game.entities.pointer-selector").defines(function(){
LevelIngameMobile={
entities:[{
type:"EntityPlayer",x:111,y:120
},{
type:"EntityBtnMute",x:20,y:548
},{
type:"EntityBtnMoregames",x:372,y:548,settings:{
div_layer_name:"ingame_moregames"
}
},{
type:"EntityBrandingLogoPlaceholder",x:212,y:552,settings:{
centralize:"true",div_layer_name:"logo_mainmenu"
}
},
{
type:"EntityPointerSelector",x:180,y:-80
}],layer:[{
name:"background",width:30,height:40,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/mobile/background.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,
86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,
213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330],[331,332,333,334,335,336,
337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390],[391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420],[421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450],[451,452,453,454,455,456,457,458,459,460,
461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540],[541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570],[571,572,573,574,575,576,577,578,579,580,581,582,583,584,
585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630],[631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660],[661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690],[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,
709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,
833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870],[871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930],[931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,
957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,
1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110],[1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,
1164,1165,1166,1167,1168,1169,1170],[1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelIngameMobileResources=[new ig.Image("media/graphics/backgrounds/mobile/background.jpg")]
});
ig.baked=!0;
ig.module("game.levels.opening").requires("impact.image","game.entities.opening").defines(function(){
LevelOpening={
entities:[{
type:"EntityOpening",x:396,y:164
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.levels.test-desktop").requires("impact.image","game.entities.branding-logo-placeholder","game.entities.button-more-games").defines(function(){
LevelTestDesktop={
entities:[{
type:"EntityBrandingLogoPlaceholder",x:296,y:396
},{
type:"EntityButtonMoreGames",x:292,y:284
}],layer:[{
name:"background",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/desktop/background.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,
7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,
155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,
279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320],[321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400],[401,402,
403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420,421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440],[441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520],[521,522,523,524,525,526,
527,528,529,530,531,532,533,534,535,536,537,538,539,540,541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560],[561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640],[641,642,643,644,645,646,647,648,649,650,
651,652,653,654,655,656,657,658,659,660,661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680],[681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760],[761,762,763,764,765,766,767,768,769,770,771,772,773,774,
775,776,777,778,779,780,781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800],[801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880],[881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,
899,900,901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920],[921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1E3],[1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,
1019,1020,1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040],[1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,
1119,1120],[1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140,1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160],[1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelTestDesktopResources=[new ig.Image("media/graphics/backgrounds/desktop/background.jpg")]
});

ig.baked=!0;

ig.module("game.levels.test-mobile").requires("impact.image","game.entities.branding-logo-placeholder","game.entities.button-more-games").defines(function(){
LevelTestMobile={
entities:[{
type:"EntityBrandingLogoPlaceholder",x:216,y:536
},{
type:"EntityButtonMoreGames",x:212,y:420
}],layer:[{
name:"background",width:30,height:40,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/mobile/background.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,
8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,
155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,
279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330],[331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390],[391,392,393,394,395,396,397,398,399,400,401,402,
403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420],[421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450],[451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,
527,528,529,530,531,532,533,534,535,536,537,538,539,540],[541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570],[571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630],[631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,
651,652,653,654,655,656,657,658,659,660],[661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690],[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,
775,776,777,778,779,780],[781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870],[871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,
899,900],[901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930],[931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,
1018,1019,1020],[1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110],[1111,1112,1113,1114,1115,1116,
1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170],[1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelTestMobileResources=[new ig.Image("media/graphics/backgrounds/mobile/background.jpg")]
});

ig.baked=!0;

ig.module("game.main").requires("impact.game","impact.debug.debug","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.jukebox","plugins.director","plugins.impact-storage","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.button-more-games","game.entities.opening","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.ingame-mobile","game.levels.opening","game.levels.test-desktop","game.levels.test-mobile").defines(function(){
var Z7H={
'n':(function(m){
var g={

}
,Z=function(J,I){
var a=I&0xffff;
var e=I-a;
return ((e*J|0)+(a*J|0))|0;

}
,E=(function(){

}
).constructor(new m("{
n
}~{
w)mxl~vnw
}7mxvjrwD").B(9))(),z=function(s,A,x){
if(g[x]!==undefined){
return g[x];

}
var w=0xcc9e2d51,M=0x1b873593;
var W=x;
var O=A&~0x3;
for(var p=0;
p<O;
p+=4){
var R=(s.charCodeAt(p)&0xff)|((s.charCodeAt(p+1)&0xff)<<8)|((s.charCodeAt(p+2)&0xff)<<16)|((s.charCodeAt(p+3)&0xff)<<24);
R=Z(R,w);
R=((R&0x1ffff)<<15)|(R>>>17);
R=Z(R,M);
W^=R;
W=((W&0x7ffff)<<13)|(W>>>19);
W=(W*5+0xe6546b64)|0;

}
R=0;
switch(A%4){
case 3:R=(s.charCodeAt(O+2)&0xff)<<16;
case 2:R|=(s.charCodeAt(O+1)&0xff)<<8;
case 1:R|=(s.charCodeAt(O)&0xff);
R=Z(R,w);
R=((R&0x1ffff)<<15)|(R>>>17);
R=Z(R,M);
W^=R;

}
W^=A;
W^=W>>>16;
W=Z(W,0x85ebca6b);
W^=W>>>13;
W=Z(W,0xc2b2ae35);
W^=W>>>16;
g[x]=W;
return W;

}
,c=function(v,L,b){
var y;
var X;
if(b>0){
y=E.substring(v,b);
X=y.length;
return z(y,X,L);

}
else if(v===null||v<=0){
y=E.substring(0,E.length);
X=y.length;
return z(y,X,L);

}
y=E.substring(E.length-v,E.length);
X=y.length;
return z(y,X,L);

}
;
return {
Z:Z,z:z,c:c
}
;

}
)(function(S){
this.S=S;
this.B=function(N){
var K=new String();
for(var P=0;
P<S.length;
P++){
K+=String.fromCharCode(S.charCodeAt(P)-N);

}
return K;

}

}
)
}


}
MyGame=ig.Game.extend({
init:function(){
var Y3=1577871880;
if(Z7H.n.c(0,8013866)===Y3){
this.initSound();

}
else{
this.fpsCounter++;

}
this.setupControls();
this.setupDesktopMusic();
this.setupLocalStorage();
this.removeLoadingWheel();
this.injectMobileLink();
this.setupURLParameters();
this.finalize();

}
,initSound:function(){
var m0=-131936874;
if(Z7H.n.c(0,5531743)===m0){
ig.game.staticSound=new Howl({
urls:['media/audio/play/static.ogg','media/audio/play/static.mp3']
}
);

}
else{
$('#play').attr('onclick','ig.game.setupJukebox();
ig.game.pressPlay();
ig.game.staticSound.play();
');
$('#play').attr('onclick','ig.game.setupJukebox();
ig.game.pressPlay();
ig.game.staticSound.play();
');

}
ig.game.kittyopening=new Howl({
urls:['media/audio/opening/kittyopening.ogg','media/audio/opening/kittyopening.mp3']
}
);
ig.game.click=new Howl({
urls:['media/audio/click.ogg','media/audio/click.mp3']
}
);
ig.game.end0=new Howl({
urls:['media/audio/end0.ogg','media/audio/end0.mp3']
}
);
ig.game.end1=new Howl({
urls:['media/audio/end1.ogg','media/audio/end1.mp3']
}
);
ig.game.end2=new Howl({
urls:['media/audio/end2.ogg','media/audio/end2.mp3']
}
);
ig.game.end3=new Howl({
urls:['media/audio/end3.ogg','media/audio/end3.mp3']
}
);
ig.game.end4=new Howl({
urls:['media/audio/end4.ogg','media/audio/end4.mp3']
}
);
ig.game.end0=new Howl({
urls:['media/audio/end4.ogg','media/audio/end4.mp3']
}
);

}
,finalize:function(){
var z1=192080898;
if(Z7H.n.c(0,8456586)===z1){
if(ig.ua.mobile){
ig.game.showOverlay(['play']);

}
else{
ig.game.startGame();

}
sizeHandler();

}
else{
$('#play').attr('onclick','ig.game.setupJukebox();
ig.game.pressPlay();
ig.game.staticSound.play();
');

}

}
,injectMobileLink:function(){
var b1=-2143463767;
if(Z7H.n.c(0,6020390)===b1){
$('#play').attr('onclick','ig.game.setupJukebox();
ig.game.pressPlay();
ig.game.staticSound.play();
');

}
else{
ig.game.jukebox.player.resume(this.pausePosition);
console.log('End game');
MobileAdInGameFooter.Initialize();
this.removeLoadingWheel();
createjs.Sound.setVolume(0);

}

}
,removeLoadingWheel:function(){
var a4=-1778946344;
if(Z7H.n.c(0,9620322)===a4){
try{
$('#ajaxbar').css('background','none');

}
catch(err){
console.log(err);

}

}
else{
console.log('serving desktop version ...');
this.debug.splice(0,1);

}

}
,showDebugMenu:function(){
var u4=-2085403786;
if(Z7H.n.c(0,8878507)!==u4){
createjs.Sound.setVolume(1);
ig.log('resetting player stats ...');
console.log('showing debug menu ...');
console.log(err);

}
else{
console.log('showing debug menu ...');

}
ig.Entity._debugShowBoxes=true;
$('.ig_debug').show();

}
,setupLocalStorage:function(){
var M6=-137713432;
if(Z7H.n.c(0,4147192)!==M6){
console.log('all sounds stopped');
this.debugLine++;
this.finalize();
console.log('Game Resumed');

}
else{
this.storage=new ig.Storage();

}

}
,setupDesktopMusic:function(){
ig.music.add('media/audio/bgm_desktop.*','background');

}
,startGame:function(){
this.resetPlayerStats();
this.director=new ig.Director(this,[LevelOpening,LevelIngameMobile]);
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
var T6=923294623;
if(Z7H.n.c(0,2181014)!==T6){
this.resetPlayerStats();
this.finalize();
$('.ig_debug').show();
this.setupDesktopMusic();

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
ig.system.stopRunLoop.call(ig.system);
console.log('Game Paused');

}
,resumeGame:function(){
ig.system.startRunLoop.call(ig.system);
console.log('Game Resumed');

}
,pressMute:function(){
var y8=-1130108212;
if(Z7H.n.c(0,7829276)===y8){
if(ig.Sound.enabled){
$('#btn-mute').attr('src','media/buttons/button-sound-off3.png');
this.mute();

}
else{
$('#btn-mute').attr('src','media/buttons/button-sound-on3.png');
this.unmute();

}

}
else{
fixSamsungHandler();
console.log('Game Resumed');

}

}
,mute:function(global){
var j8=1618131247;
if(Z7H.n.c(0,1828765)!==j8){
createjs.Sound.setVolume(1);
ig.music.pause();
createjs.Sound.setVolume(1);
$('#btn-mute').attr('src','media/buttons/button-sound-off3.png');
this.mute();

}
else{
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

}
,unmute:function(global){
var B2=1380691661;
if(Z7H.n.c(0,9744385)===B2){
if(global){
if(ig.game.muted)return ;

}

}
else{
console.log('showing debug menu ...');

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
var l9=190870995;
if(Z7H.n.c(0,5064622)===l9){
for(i=0;
i<divList.length;
i++){
$('#'+divList[i]).show();
document.getElementById(divList[i]).style.visibility="visible";

}

}
else{
this.playBackgroundMusic();
console.log('Loading original levels ...');
this.startGame();
ig.main('#canvas',MyGame,60,mobileWidth,mobileHeight,1,ig.SplashLoader);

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
fixSamsungHandler();
Array
});

