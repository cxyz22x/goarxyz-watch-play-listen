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
c+b.MobileAdInGamePreroll2,b=d+b.MobileAdInGamePreroll3,j=Math.floor(100*Math.random());
console.log("seed: ",j);
j<=c?this.selectedOverlayName="MobileAdInGamePreroll":j<=d?this.selectedOverlayName="MobileAdInGamePreroll2":j<=b&&(this.selectedOverlayName="MobileAdInGamePreroll3");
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
var b=_SETTINGS.Ad.Mobile.Header.Rotation.Weight,c=b.MobileAdInGameHeader,d=c+b.MobileAdInGameHeader2,b=d+b.MobileAdInGameHeader3,j=Math.floor(100*Math.random());
console.log("seed: ",j);
j<=c?this.selectedOverlayName="MobileAdInGameHeader":j<=d?this.selectedOverlayName="MobileAdInGameHeader2":
j<=b&&(this.selectedOverlayName="MobileAdInGameHeader3");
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
var b=_SETTINGS.Ad.Mobile.Footer.Rotation.Weight,c=b.MobileAdInGameFooter,d=c+b.MobileAdInGameFooter2,b=d+b.MobileAdInGameFooter3,j=Math.floor(100*Math.random());
console.log("seed: ",j);
j<=c?this.selectedOverlayName="MobileAdInGameFooter":j<=d?this.selectedOverlayName="MobileAdInGameFooter2":
j<=b&&(this.selectedOverlayName="MobileAdInGameFooter3");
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
j=Math.floor(100*Math.random());
console.log("seed: ",j);
j<=c?this.selectedOverlayName="MobileAdInGameEnd":j<=d?this.selectedOverlayName="MobileAdInGameEnd2":j<=b&&(this.selectedOverlayName="MobileAdInGameEnd3");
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
function d(g,b,f){
if(f===c&&1===g.nodeType)if(f="data-"+b.replace(sc,"-$1").toLowerCase(),f=g.getAttribute(f),"string"==typeof f){
try{
f="true"===f?!0:"false"===f?!1:"null"===f?null:+f+""===f?+f:tc.test(f)?e.parseJSON(f):f
}catch(A){

}e.data(g,b,f)
}else f=c;
return f
}function j(g){
for(var b in g)if(!("data"===b&&e.isEmptyObject(g[b]))&&"toJSON"!==b)return!1;
return!0
}function l(){
return!1
}function p(){
return!0
}function y(g){
return!g||!g.parentNode||11===g.parentNode.nodeType
}function r(g,
b){
do g=g[b];
while(g&&1!==g.nodeType);
return g
}function x(g,b,f){
b=b||0;
if(e.isFunction(b))return e.grep(g,function(g,e){
return!!b.call(g,e,g)===f
});
if(b.nodeType)return e.grep(g,function(g){
return g===b===f
});
if("string"==typeof b){
var c=e.grep(g,function(g){
return 1===g.nodeType
});
if(uc.test(b))return e.filter(b,c,!f);
b=e.filter(b,c)
}return e.grep(g,function(g){
return 0<=e.inArray(g,b)===f
})
}function s(g){
var b=wb.split("|");
g=g.createDocumentFragment();
if(g.createElement)for(;
b.length;
)g.createElement(b.pop());

return g
}function z(g,b){
if(1===b.nodeType&&e.hasData(g)){
var f,c,u;
c=e._data(g);
var d=e._data(b,c),q=c.events;
if(q)for(f in delete d.handle,d.events={

},q){
c=0;
for(u=q[f].length;
c<u;
c++)e.event.add(b,f,q[f][c])
}d.data&&(d.data=e.extend({

},d.data))
}
}function m(g,b){
var f;
1===b.nodeType&&(b.clearAttributes&&b.clearAttributes(),b.mergeAttributes&&b.mergeAttributes(g),f=b.nodeName.toLowerCase(),"object"===f?(b.parentNode&&(b.outerHTML=g.outerHTML),e.support.html5Clone&&g.innerHTML&&!e.trim(b.innerHTML)&&
(b.innerHTML=g.innerHTML)):"input"===f&&xb.test(g.type)?(b.defaultChecked=b.checked=g.checked,b.value!==g.value&&(b.value=g.value)):"option"===f?b.selected=g.defaultSelected:"input"===f||"textarea"===f?b.defaultValue=g.defaultValue:"script"===f&&b.text!==g.text&&(b.text=g.text),b.removeAttribute(e.expando))
}function n(g){
return"undefined"!=typeof g.getElementsByTagName?g.getElementsByTagName("*"):"undefined"!=typeof g.querySelectorAll?g.querySelectorAll("*"):[]
}function t(g){
xb.test(g.type)&&(g.defaultChecked=
g.checked)
}function C(g,b){
if(b in g)return b;
for(var f=b.charAt(0).toUpperCase()+b.slice(1),e=b,c=yb.length;
c--;
)if(b=yb[c]+f,b in g)return b;
return e
}function L(g,b){
return g=b||g,"none"===e.css(g,"display")||!e.contains(g.ownerDocument,g)
}function K(g,b){
for(var f,c,u=[],d=0,q=g.length;
d<q;
d++)f=g[d],f.style&&(u[d]=e._data(f,"olddisplay"),b?(!u[d]&&"none"===f.style.display&&(f.style.display=""),""===f.style.display&&L(f)&&(u[d]=e._data(f,"olddisplay",I(f.nodeName)))):(c=Q(f,"display"),!u[d]&&"none"!==
c&&e._data(f,"olddisplay",c)));
for(d=0;
d<q;
d++)if(f=g[d],f.style&&(!b||"none"===f.style.display||""===f.style.display))f.style.display=b?u[d]||"":"none";
return g
}function D(g,b,f){
return(g=vc.exec(b))?Math.max(0,g[1]-(f||0))+(g[2]||"px"):b
}function Xa(g,b,f,c){
b=f===(c?"border":"content")?4:"width"===b?1:0;
for(var u=0;
4>b;
b+=2)"margin"===f&&(u+=e.css(g,f+ea[b],!0)),c?("content"===f&&(u-=parseFloat(Q(g,"padding"+ea[b]))||0),"margin"!==f&&(u-=parseFloat(Q(g,"border"+ea[b]+"Width"))||0)):(u+=parseFloat(Q(g,
"padding"+ea[b]))||0,"padding"!==f&&(u+=parseFloat(Q(g,"border"+ea[b]+"Width"))||0));
return u
}function J(g,b,f){
var c="width"===b?g.offsetWidth:g.offsetHeight,u=!0,d=e.support.boxSizing&&"border-box"===e.css(g,"boxSizing");
if(0>=c||null==c){
c=Q(g,b);
if(0>c||null==c)c=g.style[b];
if(ya.test(c))return c;
u=d&&(e.support.boxSizingReliable||c===g.style[b]);
c=parseFloat(c)||0
}return c+Xa(g,b,f||(d?"border":"content"),u)+"px"
}function I(g){
if(Ya[g])return Ya[g];
var b=e("<"+g+">").appendTo(B.body),f=b.css("display");

b.remove();
if("none"===f||""===f){
la=B.body.appendChild(la||e.extend(B.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!ma||!la.createElement)ma=(la.contentWindow||la.contentDocument).document,ma.write("<!doctype html><html><body>"),ma.close();
b=ma.body.appendChild(ma.createElement(g));
f=Q(b,"display");
B.body.removeChild(la)
}return Ya[g]=f,f
}function P(g,b,f,c){
var u;
if(e.isArray(b))e.each(b,function(b,v){
f||wc.test(g)?c(g,v):P(g+"["+("object"==typeof v?b:"")+"]",v,f,c)
});
else if(!f&&
"object"===e.type(b))for(u in b)P(g+"["+u+"]",b[u],f,c);
else c(g,b)
}function za(g){
return function(b,f){
"string"!=typeof b&&(f=b,b="*");
var c,u,d=b.toLowerCase().split(fa),q=0,m=d.length;
if(e.isFunction(f))for(;
q<m;
q++)c=d[q],(u=/^\+/.test(c))&&(c=c.substr(1)||"*"),c=g[c]=g[c]||[],c[u?"unshift":"push"](f)
}
}function na(g,b,f,e,u,d){
u=u||b.dataTypes[0];
d=d||{

};
d[u]=!0;
var q;
u=g[u];
for(var m=0,j=u?u.length:0,n=g===Za;
m<j&&(n||!q);
m++)q=u[m](b,f,e),"string"==typeof q&&(!n||d[q]?q=c:(b.dataTypes.unshift(q),
q=na(g,b,f,e,q,d)));
return(n||!q)&&!d["*"]&&(q=na(g,b,f,e,"*",d)),q
}function sa(g,b){
var f,A,u=e.ajaxSettings.flatOptions||{

};
for(f in b)b[f]!==c&&((u[f]?g:A||(A={

}))[f]=b[f]);
A&&e.extend(!0,g,A)
}function zb(){
try{
return new b.XMLHttpRequest
}catch(g){

}
}function Ab(){
return setTimeout(function(){
Aa=c
},0),Aa=e.now()
}function Bb(g,b,f){
var c,u=0,d=Ba.length,q=e.Deferred().always(function(){
delete m.elem
}),m=function(){
for(var b=Aa||Ab(),b=Math.max(0,j.startTime+j.duration-b),v=1-(b/j.duration||0),f=
0,e=j.tweens.length;
f<e;
f++)j.tweens[f].run(v);
return q.notifyWith(g,[j,v,b]),1>v&&e?b:(q.resolveWith(g,[j]),!1)
},j=q.promise({
elem:g,props:e.extend({

},b),opts:e.extend(!0,{
specialEasing:{

}
},f),originalProperties:b,originalOptions:f,startTime:Aa||Ab(),duration:f.duration,tweens:[],createTween:function(b,v){
var f=e.Tween(g,j.opts,b,v,j.opts.specialEasing[b]||j.opts.easing);
return j.tweens.push(f),f
},stop:function(b){
for(var v=0,f=b?j.tweens.length:0;
v<f;
v++)j.tweens[v].run(1);
return b?q.resolveWith(g,
[j,b]):q.rejectWith(g,[j,b]),this
}
});
b=j.props;
f=j.opts.specialEasing;
var n,l,t,r;
for(c in b)if(n=e.camelCase(c),l=f[n],t=b[c],e.isArray(t)&&(l=t[1],t=b[c]=t[0]),c!==n&&(b[n]=t,delete b[c]),(r=e.cssHooks[n])&&"expand"in r)for(c in t=r.expand(t),delete b[n],t)c in b||(b[c]=t[c],f[c]=l);
else f[n]=l;
for(;
u<d;
u++)if(c=Ba[u].call(j,g,b,j.opts))return c;
var p=j;
e.each(b,function(g,b){
for(var v=(ta[g]||[]).concat(ta["*"]),f=0,e=v.length;
f<e&&!v[f].call(p,g,b);
f++);

});
return e.isFunction(j.opts.start)&&j.opts.start.call(g,
j),e.fx.timer(e.extend(m,{
anim:j,queue:j.opts.queue,elem:g
})),j.progress(j.opts.progress).done(j.opts.done,j.opts.complete).fail(j.opts.fail).always(j.opts.always)
}function S(g,b,f,e,c){
return new S.prototype.init(g,b,f,e,c)
}function Ca(g,b){
var f,e={
height:g
},c=0;
for(b=b?1:0;
4>c;
c+=2-b)f=ea[c],e["margin"+f]=e["padding"+f]=g;
return b&&(e.opacity=e.width=g),e
}function Cb(g){
return e.isWindow(g)?g:9===g.nodeType?g.defaultView||g.parentWindow:!1
}var Db,Da,B=b.document,yc=b.location,zc=b.navigator,Ac=
b.jQuery,Bc=b.$,Eb=Array.prototype.push,Z=Array.prototype.slice,Fb=Array.prototype.indexOf,Cc=Object.prototype.toString,$a=Object.prototype.hasOwnProperty,ab=String.prototype.trim,e=function(g,b){
return new e.fn.init(g,b,Db)
},Ea=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Dc=/\S/,fa=/\s+/,Ec=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Fc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Gb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Gc=/^[\],:{

}\s]*$/,Hc=/(?:^|:|,)(?:\s*\[)+/g,Ic=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,Jc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,
Kc=/^-ms-/,Lc=/-([\da-z])/gi,Mc=function(g,b){
return(b+"").toUpperCase()
},Fa=function(){
B.addEventListener?(B.removeEventListener("DOMContentLoaded",Fa,!1),e.ready()):"complete"===B.readyState&&(B.detachEvent("onreadystatechange",Fa),e.ready())
},Hb={

};
e.fn=e.prototype={
constructor:e,init:function(g,b,f){
var A,u;
if(!g)return this;
if(g.nodeType)return this.context=this[0]=g,this.length=1,this;
if("string"==typeof g){
"<"===g.charAt(0)&&">"===g.charAt(g.length-1)&&3<=g.length?A=[null,g,null]:A=Fc.exec(g);

if(A&&(A[1]||!b)){
if(A[1])return b=b instanceof e?b[0]:b,u=b&&b.nodeType?b.ownerDocument||b:B,g=e.parseHTML(A[1],u,!0),Gb.test(A[1])&&e.isPlainObject(b)&&this.attr.call(g,b,!0),e.merge(this,g);
if((b=B.getElementById(A[2]))&&b.parentNode){
if(b.id!==A[2])return f.find(g);
this.length=1;
this[0]=b
}return this.context=B,this.selector=g,this
}return!b||b.jquery?(b||f).find(g):this.constructor(b).find(g)
}return e.isFunction(g)?f.ready(g):(g.selector!==c&&(this.selector=g.selector,this.context=g.context),e.makeArray(g,
this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return Z.call(this)
},get:function(g){
return null==g?this.toArray():0>g?this[this.length+g]:this[g]
},pushStack:function(g,b,f){
g=e.merge(this.constructor(),g);
return g.prevObject=this,g.context=this.context,"find"===b?g.selector=this.selector+(this.selector?" ":"")+f:b&&(g.selector=this.selector+"."+b+"("+f+")"),g
},each:function(g,b){
return e.each(this,g,b)
},ready:function(g){
return e.ready.promise().done(g),
this
},eq:function(g){
return g=+g,-1===g?this.slice(g):this.slice(g,g+1)
},first:function(){
return this.eq(0)
},last:function(){
return this.eq(-1)
},slice:function(){
return this.pushStack(Z.apply(this,arguments),"slice",Z.call(arguments).join(","))
},map:function(g){
return this.pushStack(e.map(this,function(b,f){
return g.call(b,f,b)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Eb,sort:[].sort,splice:[].splice
};
e.fn.init.prototype=e.fn;
e.extend=e.fn.extend=function(){
var g,b,
f,A,u,d,q=arguments[0]||{

},m=1,j=arguments.length,n=!1;
"boolean"==typeof q&&(n=q,q=arguments[1]||{

},m=2);
"object"!=typeof q&&!e.isFunction(q)&&(q={

});
for(j===m&&(q=this,--m);
m<j;
m++)if(null!=(g=arguments[m]))for(b in g)f=q[b],A=g[b],q!==A&&(n&&A&&(e.isPlainObject(A)||(u=e.isArray(A)))?(u?(u=!1,d=f&&e.isArray(f)?f:[]):d=f&&e.isPlainObject(f)?f:{

},q[b]=e.extend(n,d,A)):A!==c&&(q[b]=A));
return q
};
e.extend({
noConflict:function(g){
return b.$===e&&(b.$=Bc),g&&b.jQuery===e&&(b.jQuery=Ac),e
},isReady:!1,readyWait:1,
holdReady:function(g){
g?e.readyWait++:e.ready(!0)
},ready:function(g){
if(!(!0===g?--e.readyWait:e.isReady)){
if(!B.body)return setTimeout(e.ready,1);
e.isReady=!0;
!0!==g&&0<--e.readyWait||(Da.resolveWith(B,[e]),e.fn.trigger&&e(B).trigger("ready").off("ready"))
}
},isFunction:function(g){
return"function"===e.type(g)
},isArray:Array.isArray||function(g){
return"array"===e.type(g)
},isWindow:function(g){
return null!=g&&g==g.window
},isNumeric:function(g){
return!isNaN(parseFloat(g))&&isFinite(g)
},type:function(g){
return null==
g?String(g):Hb[Cc.call(g)]||"object"
},isPlainObject:function(g){
if(!g||"object"!==e.type(g)||g.nodeType||e.isWindow(g))return!1;
try{
if(g.constructor&&!$a.call(g,"constructor")&&!$a.call(g.constructor.prototype,"isPrototypeOf"))return!1
}catch(b){
return!1
}for(var f in g);
return f===c||$a.call(g,f)
},isEmptyObject:function(g){
for(var b in g)return!1;
return!0
},error:function(g){
throw Error(g);

},parseHTML:function(g,b,f){
var c;
return!g||"string"!=typeof g?null:("boolean"==typeof b&&(f=b,b=0),b=b||B,(c=
Gb.exec(g))?[b.createElement(c[1])]:(c=e.buildFragment([g],b,f?null:[]),e.merge([],(c.cacheable?e.clone(c.fragment):c.fragment).childNodes)))
},parseJSON:function(g){
if(!g||"string"!=typeof g)return null;
g=e.trim(g);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(g);
if(Gc.test(g.replace(Ic,"@").replace(Jc,"]").replace(Hc,"")))return(new Function("return "+g))();
e.error("Invalid JSON: "+g)
},parseXML:function(g){
var v,f;
if(!g||"string"!=typeof g)return null;
try{
b.DOMParser?(f=new DOMParser,v=f.parseFromString(g,
"text/xml")):(v=new ActiveXObject("Microsoft.XMLDOM"),v.async="false",v.loadXML(g))
}catch(A){
v=c
}return(!v||!v.documentElement||v.getElementsByTagName("parsererror").length)&&e.error("Invalid XML: "+g),v
},noop:function(){

},globalEval:function(g){
g&&Dc.test(g)&&(b.execScript||function(g){
b.eval.call(b,g)
})(g)
},camelCase:function(g){
return g.replace(Kc,"ms-").replace(Lc,Mc)
},nodeName:function(g,b){
return g.nodeName&&g.nodeName.toLowerCase()===b.toLowerCase()
},each:function(g,b,f){
var A,u=0,d=g.length,
q=d===c||e.isFunction(g);
if(f)if(q)for(A in g){
if(!1===b.apply(g[A],f))break
}else for(;
u<d&&!1!==b.apply(g[u++],f);
);
else if(q)for(A in g){
if(!1===b.call(g[A],A,g[A]))break
}else for(;
u<d&&!1!==b.call(g[u],u,g[u++]);
);
return g
},trim:ab&&!ab.call("\ufeff\u00a0")?function(g){
return null==g?"":ab.call(g)
}:function(g){
return null==g?"":(g+"").replace(Ec,"")
},makeArray:function(g,b){
var f,c=b||[];
return null!=g&&(f=e.type(g),null==g.length||"string"===f||"function"===f||"regexp"===f||e.isWindow(g)?Eb.call(c,
g):e.merge(c,g)),c
},inArray:function(g,b,f){
var e;
if(b){
if(Fb)return Fb.call(b,g,f);
e=b.length;
for(f=f?0>f?Math.max(0,e+f):f:0;
f<e;
f++)if(f in b&&b[f]===g)return f
}return-1
},merge:function(g,b){
var f=b.length,e=g.length,u=0;
if("number"==typeof f)for(;
u<f;
u++)g[e++]=b[u];
else for(;
b[u]!==c;
)g[e++]=b[u++];
return g.length=e,g
},grep:function(g,b,f){
var e,c=[],d=0,q=g.length;
for(f=!!f;
d<q;
d++)e=!!b(g[d],d),f!==e&&c.push(g[d]);
return c
},map:function(g,b,f){
var A,u,d=[],q=0,m=g.length;
if(g instanceof e||
m!==c&&"number"==typeof m&&(0<m&&g[0]&&g[m-1]||0===m||e.isArray(g)))for(;
q<m;
q++)A=b(g[q],q,f),null!=A&&(d[d.length]=A);
else for(u in g)A=b(g[u],u,f),null!=A&&(d[d.length]=A);
return d.concat.apply([],d)
},guid:1,proxy:function(g,b){
var f,A,u;
return"string"==typeof b&&(f=g[b],b=g,g=f),e.isFunction(g)?(A=Z.call(arguments,2),u=function(){
return g.apply(b,A.concat(Z.call(arguments)))
},u.guid=g.guid=g.guid||e.guid++,u):c
},access:function(g,b,f,A,u,d,q){
var m,j=null==f,n=0,l=g.length;
if(f&&"object"==typeof f){
for(n in f)e.access(g,
b,n,f[n],1,d,A);
u=1
}else if(A!==c){
m=q===c&&e.isFunction(A);
j&&(m?(m=b,b=function(g,b,v){
return m.call(e(g),v)
}):(b.call(g,A),b=null));
if(b)for(;
n<l;
n++)b(g[n],f,m?A.call(g[n],n,b(g[n],f)):A,q);
u=1
}return u?g:j?b.call(g):l?b(g[0],f):d
},now:function(){
return(new Date).getTime()
}
});
e.ready.promise=function(g){
if(!Da)if(Da=e.Deferred(),"complete"===B.readyState)setTimeout(e.ready,1);
else if(B.addEventListener)B.addEventListener("DOMContentLoaded",Fa,!1),b.addEventListener("load",e.ready,!1);
else{
B.attachEvent("onreadystatechange",
Fa);
b.attachEvent("onload",e.ready);
var v=!1;
try{
v=null==b.frameElement&&B.documentElement
}catch(f){

}v&&v.doScroll&&function u(){
if(!e.isReady){
try{
v.doScroll("left")
}catch(g){
return setTimeout(u,50)
}e.ready()
}
}()
}return Da.promise(g)
};
e.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(g,b){
Hb["[object "+b+"]"]=b.toLowerCase()
});
Db=e(B);
var Ib={

};
e.Callbacks=function(g){
var b;
if("string"==typeof g){
if(!(b=Ib[g])){
b=g;
var f=Ib[b]={

};
b=(e.each(b.split(fa),function(g,
b){
f[b]=!0
}),f)
}
}else b=e.extend({

},g);
g=b;
var A,u,d,q,m,j,n=[],l=!g.once&&[],t=function(b){
A=g.memory&&b;
u=!0;
j=q||0;
q=0;
m=n.length;
for(d=!0;
n&&j<m;
j++)if(!1===n[j].apply(b[0],b[1])&&g.stopOnFalse){
A=!1;
break
}d=!1;
n&&(l?l.length&&t(l.shift()):A?n=[]:r.disable())
},r={
add:function(){
if(n){
var b=n.length;
(function xc(b){
e.each(b,function(b,v){
var f=e.type(v);
"function"===f&&(!g.unique||!r.has(v))?n.push(v):v&&v.length&&"string"!==f&&xc(v)
})
})(arguments);
d?m=n.length:A&&(q=b,t(A))
}return this
},remove:function(){
return n&&
e.each(arguments,function(g,b){
for(var v;
-1<(v=e.inArray(b,n,v));
)n.splice(v,1),d&&(v<=m&&m--,v<=j&&j--)
}),this
},has:function(g){
return-1<e.inArray(g,n)
},empty:function(){
return n=[],this
},disable:function(){
return n=l=A=c,this
},disabled:function(){
return!n
},lock:function(){
return l=c,A||r.disable(),this
},locked:function(){
return!l
},fireWith:function(g,b){
return b=b||[],b=[g,b.slice?b.slice():b],n&&(!u||l)&&(d?l.push(b):t(b)),this
},fire:function(){
return r.fireWith(this,arguments),this
},fired:function(){
return!!u
}
};

return r
};
e.extend({
Deferred:function(g){
var b=[["resolve","done",e.Callbacks("once memory"),"resolved"],["reject","fail",e.Callbacks("once memory"),"rejected"],["notify","progress",e.Callbacks("memory")]],f="pending",c={
state:function(){
return f
},always:function(){
return u.done(arguments).fail(arguments),this
},then:function(){
var g=arguments;
return e.Deferred(function(f){
e.each(b,function(b,v){
var c=v[0],A=g[b];
u[v[1]](e.isFunction(A)?function(){
var g=A.apply(this,arguments);
g&&e.isFunction(g.promise)?
g.promise().done(f.resolve).fail(f.reject).progress(f.notify):f[c+"With"](this===u?f:this,[g])
}:f[c])
});
g=null
}).promise()
},promise:function(g){
return null!=g?e.extend(g,c):c
}
},u={

};
return c.pipe=c.then,e.each(b,function(g,e){
var d=e[2],m=e[3];
c[e[1]]=d.add;
m&&d.add(function(){
f=m
},b[g^1][2].disable,b[2][2].lock);
u[e[0]]=d.fire;
u[e[0]+"With"]=d.fireWith
}),c.promise(u),g&&g.call(u,u),u
},when:function(g){
var b=0,f=Z.call(arguments),c=f.length,d=1!==c||g&&e.isFunction(g.promise)?c:0,m=1===d?g:e.Deferred(),
q=function(g,b,v){
return function(f){
b[g]=this;
v[g]=1<arguments.length?Z.call(arguments):f;
v===j?m.notifyWith(b,v):--d||m.resolveWith(b,v)
}
},j,n,l;
if(1<c){
j=Array(c);
n=Array(c);
for(l=Array(c);
b<c;
b++)f[b]&&e.isFunction(f[b].promise)?f[b].promise().done(q(b,l,f)).fail(m.reject).progress(q(b,n,j)):--d
}return d||m.resolveWith(l,f),m.promise()
}
});
var Nc=e,bb,O,Ga,ga,Ha,Ia,T,ha,Ja,cb,ua,Jb,H=B.createElement("div");
H.setAttribute("className","t");
H.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";

Ga=H.getElementsByTagName("*");
ga=H.getElementsByTagName("a")[0];
ga.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Ga||!Ga.length)bb={

};
else{
Ha=B.createElement("select");
Ia=Ha.appendChild(B.createElement("option"));
T=H.getElementsByTagName("input")[0];
O={
leadingWhitespace:3===H.firstChild.nodeType,tbody:!H.getElementsByTagName("tbody").length,htmlSerialize:!!H.getElementsByTagName("link").length,style:/top/.test(ga.getAttribute("style")),hrefNormalized:"/a"===ga.getAttribute("href"),opacity:/^0.5/.test(ga.style.opacity),
cssFloat:!!ga.style.cssFloat,checkOn:"on"===T.value,optSelected:Ia.selected,getSetAttribute:"t"!==H.className,enctype:!!B.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==B.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===B.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
T.checked=!0;
O.noCloneChecked=T.cloneNode(!0).checked;

Ha.disabled=!0;
O.optDisabled=!Ia.disabled;
try{
delete H.test
}catch(Pd){
O.deleteExpando=!1
}!H.addEventListener&&H.attachEvent&&H.fireEvent&&(H.attachEvent("onclick",Jb=function(){
O.noCloneEvent=!1
}),H.cloneNode(!0).fireEvent("onclick"),H.detachEvent("onclick",Jb));
T=B.createElement("input");
T.value="t";
T.setAttribute("type","radio");
O.radioValue="t"===T.value;
T.setAttribute("checked","checked");
T.setAttribute("name","t");
H.appendChild(T);
ha=B.createDocumentFragment();
ha.appendChild(H.lastChild);
O.checkClone=
ha.cloneNode(!0).cloneNode(!0).lastChild.checked;
O.appendChecked=T.checked;
ha.removeChild(T);
ha.appendChild(H);
if(H.attachEvent)for(cb in{
submit:!0,change:!0,focusin:!0
})Ja="on"+cb,(ua=Ja in H)||(H.setAttribute(Ja,"return;
"),ua="function"==typeof H[Ja]),O[cb+"Bubbles"]=ua;
bb=(e(function(){
var g,v,f,e,c=B.getElementsByTagName("body")[0];
c&&(g=B.createElement("div"),g.style.cssText="visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",c.insertBefore(g,c.firstChild),v=B.createElement("div"),
g.appendChild(v),v.innerHTML="<table><tr><td></td><td>t</td></tr></table>",f=v.getElementsByTagName("td"),f[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",ua=0===f[0].offsetHeight,f[0].style.display="",f[1].style.display="none",O.reliableHiddenOffsets=ua&&0===f[0].offsetHeight,v.innerHTML="",v.style.cssText="box-sizing:border-box;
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
4===v.offsetWidth,O.doesNotIncludeMarginInBodyOffset=1!==c.offsetTop,b.getComputedStyle&&(O.pixelPosition="1%"!==(b.getComputedStyle(v,null)||{

}).top,O.boxSizingReliable="4px"===(b.getComputedStyle(v,null)||{
width:"4px"
}).width,e=B.createElement("div"),e.style.cssText=v.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",e.style.marginRight=e.style.width="0",v.style.width="1px",v.appendChild(e),O.reliableMarginRight=!parseFloat((b.getComputedStyle(e,null)||{

}).marginRight)),
"undefined"!=typeof v.style.zoom&&(v.innerHTML="",v.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",O.inlineBlockNeedsLayout=3===v.offsetWidth,v.style.display="block",v.style.overflow="visible",v.innerHTML="<div></div>",v.firstChild.style.width="5px",O.shrinkWrapBlocks=3!==v.offsetWidth,g.style.zoom=1),c.removeChild(g))
}),ha.removeChild(H),Ga=ga=Ha=Ia=T=ha=H=null,O)
}Nc.support=bb;
var tc=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,sc=/([A-Z])/g;

e.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(e.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(g){
return g=g.nodeType?e.cache[g[e.expando]]:g[e.expando],!!g&&!j(g)
},data:function(g,b,f,A){
if(e.acceptData(g)){
var d,m,q=e.expando,j="string"==typeof b,n=g.nodeType,l=n?e.cache:g,t=n?g[q]:g[q]&&q;
if(t&&l[t]&&(A||l[t].data)||!(j&&f===c)){
t||(n?g[q]=t=e.deletedIds.pop()||e.guid++:t=q);
l[t]||(l[t]={

},
n||(l[t].toJSON=e.noop));
if("object"==typeof b||"function"==typeof b)A?l[t]=e.extend(l[t],b):l[t].data=e.extend(l[t].data,b);
return d=l[t],A||(d.data||(d.data={

}),d=d.data),f!==c&&(d[e.camelCase(b)]=f),j?(m=d[b],null==m&&(m=d[e.camelCase(b)])):m=d,m
}
}
},removeData:function(g,b,f){
if(e.acceptData(g)){
var c,d,m,q=g.nodeType,n=q?e.cache:g,l=q?g[e.expando]:e.expando;
if(n[l]){
if(b&&(c=f?n[l]:n[l].data)){
e.isArray(b)||(b in c?b=[b]:(b=e.camelCase(b),b in c?b=[b]:b=b.split(" ")));
d=0;
for(m=b.length;
d<m;
d++)delete c[b[d]];

if(!(f?j:e.isEmptyObject)(c))return
}if(f||!(delete n[l].data,!j(n[l])))q?e.cleanData([g],!0):e.support.deleteExpando||n!=n.window?delete n[l]:n[l]=null
}
}
},_data:function(g,b,f){
return e.data(g,b,f,!0)
},acceptData:function(g){
var b=g.nodeName&&e.noData[g.nodeName.toLowerCase()];
return!b||!0!==b&&g.getAttribute("classid")===b
}
});
e.fn.extend({
data:function(g,b){
var f,A,u,m,q,j=this[0],n=0,l=null;
if(g===c){
if(this.length&&(l=e.data(j),1===j.nodeType&&!e._data(j,"parsedAttrs"))){
u=j.attributes;
for(q=u.length;
n<
q;
n++)m=u[n].name,m.indexOf("data-")||(m=e.camelCase(m.substring(5)),d(j,m,l[m]));
e._data(j,"parsedAttrs",!0)
}return l
}return"object"==typeof g?this.each(function(){
e.data(this,g)
}):(f=g.split(".",2),f[1]=f[1]?"."+f[1]:"",A=f[1]+"!",e.access(this,function(b){
if(b===c)return l=this.triggerHandler("getData"+A,[f[0]]),l===c&&j&&(l=e.data(j,g),l=d(j,g,l)),l===c&&f[1]?this.data(f[0]):l;
f[1]=b;
this.each(function(){
var v=e(this);
v.triggerHandler("setData"+A,f);
e.data(this,g,b);
v.triggerHandler("changeData"+
A,f)
})
},null,b,1<arguments.length,null,!1))
},removeData:function(g){
return this.each(function(){
e.removeData(this,g)
})
}
});
e.extend({
queue:function(g,b,f){
var c;
if(g)return b=(b||"fx")+"queue",c=e._data(g,b),f&&(!c||e.isArray(f)?c=e._data(g,b,e.makeArray(f)):c.push(f)),c||[]
},dequeue:function(g,b){
b=b||"fx";
var f=e.queue(g,b),c=f.length,d=f.shift(),m=e._queueHooks(g,b),q=function(){
e.dequeue(g,b)
};
"inprogress"===d&&(d=f.shift(),c--);
d&&("fx"===b&&f.unshift("inprogress"),delete m.stop,d.call(g,q,m));

!c&&m&&m.empty.fire()
},_queueHooks:function(g,b){
var f=b+"queueHooks";
return e._data(g,f)||e._data(g,f,{
empty:e.Callbacks("once memory").add(function(){
e.removeData(g,b+"queue",!0);
e.removeData(g,f,!0)
})
})
}
});
e.fn.extend({
queue:function(g,b){
var f=2;
return"string"!=typeof g&&(b=g,g="fx",f--),arguments.length<f?e.queue(this[0],g):b===c?this:this.each(function(){
var f=e.queue(this,g,b);
e._queueHooks(this,g);
"fx"===g&&"inprogress"!==f[0]&&e.dequeue(this,g)
})
},dequeue:function(g){
return this.each(function(){
e.dequeue(this,
g)
})
},delay:function(g,b){
return g=e.fx?e.fx.speeds[g]||g:g,b=b||"fx",this.queue(b,function(b,v){
var c=setTimeout(b,g);
v.stop=function(){
clearTimeout(c)
}
})
},clearQueue:function(g){
return this.queue(g||"fx",[])
},promise:function(g,b){
var f,A=1,d=e.Deferred(),m=this,q=this.length,j=function(){
--A||d.resolveWith(m,[m])
};
"string"!=typeof g&&(b=g,g=c);
for(g=g||"fx";
q--;
)(f=e._data(m[q],g+"queueHooks"))&&f.empty&&(A++,f.empty.add(j));
return j(),d.promise(b)
}
});
var ba,Kb,Lb,Mb=/[\t\r\n]/g,Oc=/\r/g,Pc=/^(?:button|input)$/i,
Qc=/^(?:button|input|object|select|textarea)$/i,Rc=/^a(?:rea|)$/i,Nb=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Ob=e.support.getSetAttribute;
e.fn.extend({
attr:function(g,b){
return e.access(this,e.attr,g,b,1<arguments.length)
},removeAttr:function(g){
return this.each(function(){
e.removeAttr(this,g)
})
},prop:function(g,b){
return e.access(this,e.prop,g,b,1<arguments.length)
},removeProp:function(g){
return g=e.propFix[g]||
g,this.each(function(){
try{
this[g]=c,delete this[g]
}catch(b){

}
})
},addClass:function(g){
var b,f,c,d,m,q,j;
if(e.isFunction(g))return this.each(function(b){
e(this).addClass(g.call(this,b,this.className))
});
if(g&&"string"==typeof g){
b=g.split(fa);
f=0;
for(c=this.length;
f<c;
f++)if(d=this[f],1===d.nodeType)if(!d.className&&1===b.length)d.className=g;
else{
m=" "+d.className+" ";
q=0;
for(j=b.length;
q<j;
q++)0>m.indexOf(" "+b[q]+" ")&&(m+=b[q]+" ");
d.className=e.trim(m)
}
}return this
},removeClass:function(g){
var b,
f,d,u,m,q,j;
if(e.isFunction(g))return this.each(function(b){
e(this).removeClass(g.call(this,b,this.className))
});
if(g&&"string"==typeof g||g===c){
b=(g||"").split(fa);
q=0;
for(j=this.length;
q<j;
q++)if(d=this[q],1===d.nodeType&&d.className){
f=(" "+d.className+" ").replace(Mb," ");
u=0;
for(m=b.length;
u<m;
u++)for(;
0<=f.indexOf(" "+b[u]+" ");
)f=f.replace(" "+b[u]+" "," ");
d.className=g?e.trim(f):""
}
}return this
},toggleClass:function(g,b){
var f=typeof g,c="boolean"==typeof b;
return e.isFunction(g)?this.each(function(f){
e(this).toggleClass(g.call(this,
f,this.className,b),b)
}):this.each(function(){
if("string"===f)for(var d,m=0,q=e(this),j=b,n=g.split(fa);
d=n[m++];
)j=c?j:!q.hasClass(d),q[j?"addClass":"removeClass"](d);
else if("undefined"===f||"boolean"===f)this.className&&e._data(this,"__className__",this.className),this.className=this.className||!1===g?"":e._data(this,"__className__")||""
})
},hasClass:function(g){
g=" "+g+" ";
for(var b=0,f=this.length;
b<f;
b++)if(1===this[b].nodeType&&0<=(" "+this[b].className+" ").replace(Mb," ").indexOf(g))return!0;

return!1
},val:function(g){
var b,f,d,u=this[0];
if(arguments.length)return d=e.isFunction(g),this.each(function(f){
var q,u=e(this);
if(1===this.nodeType&&(d?q=g.call(this,f,u.val()):q=g,null==q?q="":"number"==typeof q?q+="":e.isArray(q)&&(q=e.map(q,function(g){
return null==g?"":g+""
})),b=e.valHooks[this.type]||e.valHooks[this.nodeName.toLowerCase()],!b||!("set"in b)||b.set(this,q,"value")===c))this.value=q
});
if(u)return b=e.valHooks[u.type]||e.valHooks[u.nodeName.toLowerCase()],b&&"get"in b&&(f=b.get(u,
"value"))!==c?f:(f=u.value,"string"==typeof f?f.replace(Oc,""):null==f?"":f)
}
});
e.extend({
valHooks:{
option:{
get:function(g){
var b=g.attributes.value;
return!b||b.specified?g.value:g.text
}
},select:{
get:function(g){
var b,f,c=g.selectedIndex,d=[],m=g.options,q="select-one"===g.type;
if(0>c)return null;
g=q?c:0;
for(f=q?c+1:m.length;
g<f;
g++)if(b=m[g],b.selected&&(e.support.optDisabled?!b.disabled:null===b.getAttribute("disabled"))&&(!b.parentNode.disabled||!e.nodeName(b.parentNode,"optgroup"))){
b=e(b).val();

if(q)return b;
d.push(b)
}return q&&!d.length&&m.length?e(m[c]).val():d
},set:function(g,b){
var f=e.makeArray(b);
return e(g).find("option").each(function(){
this.selected=0<=e.inArray(e(this).val(),f)
}),f.length||(g.selectedIndex=-1),f
}
}
},attrFn:{

},attr:function(g,b,f,d){
var u,m,q=g.nodeType;
if(g&&!(3===q||8===q||2===q)){
if(d&&e.isFunction(e.fn[b]))return e(g)[b](f);
if("undefined"==typeof g.getAttribute)return e.prop(g,b,f);
(d=1!==q||!e.isXMLDoc(g))&&(b=b.toLowerCase(),m=e.attrHooks[b]||(Nb.test(b)?Kb:
ba));
if(f!==c){
if(null===f){
e.removeAttr(g,b);
return
}return m&&"set"in m&&d&&(u=m.set(g,f,b))!==c?u:(g.setAttribute(b,f+""),f)
}return m&&"get"in m&&d&&null!==(u=m.get(g,b))?u:(u=g.getAttribute(b),null===u?c:u)
}
},removeAttr:function(g,b){
var f,c,d,m,q=0;
if(b&&1===g.nodeType)for(c=b.split(fa);
q<c.length;
q++)(d=c[q])&&(f=e.propFix[d]||d,m=Nb.test(d),m||e.attr(g,d,""),g.removeAttribute(Ob?d:f),m&&f in g&&(g[f]=!1))
},attrHooks:{
type:{
set:function(g,b){
if(Pc.test(g.nodeName)&&g.parentNode)e.error("type property can't be changed");

else if(!e.support.radioValue&&"radio"===b&&e.nodeName(g,"input")){
var f=g.value;
return g.setAttribute("type",b),f&&(g.value=f),b
}
}
},value:{
get:function(g,b){
return ba&&e.nodeName(g,"button")?ba.get(g,b):b in g?g.value:null
},set:function(g,b,f){
if(ba&&e.nodeName(g,"button"))return ba.set(g,b,f);
g.value=b
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",
usemap:"useMap",frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(g,b,f){
var d,u,m,q=g.nodeType;
if(g&&!(3===q||8===q||2===q))return m=1!==q||!e.isXMLDoc(g),m&&(b=e.propFix[b]||b,u=e.propHooks[b]),f!==c?u&&"set"in u&&(d=u.set(g,f,b))!==c?d:g[b]=f:u&&"get"in u&&null!==(d=u.get(g,b))?d:g[b]
},propHooks:{
tabIndex:{
get:function(g){
var b=g.getAttributeNode("tabindex");
return b&&b.specified?parseInt(b.value,10):Qc.test(g.nodeName)||Rc.test(g.nodeName)&&g.href?0:c
}
}
}
});
Kb={
get:function(g,
b){
var f,d=e.prop(g,b);
return!0===d||"boolean"!=typeof d&&(f=g.getAttributeNode(b))&&!1!==f.nodeValue?b.toLowerCase():c
},set:function(g,b,f){
var c;
return!1===b?e.removeAttr(g,f):(c=e.propFix[f]||f,c in g&&(g[c]=!0),g.setAttribute(f,f.toLowerCase())),f
}
};
Ob||(Lb={
name:!0,id:!0,coords:!0
},ba=e.valHooks.button={
get:function(g,b){
var f;
return f=g.getAttributeNode(b),f&&(Lb[b]?""!==f.value:f.specified)?f.value:c
},set:function(g,b,f){
var c=g.getAttributeNode(f);
return c||(c=B.createAttribute(f),g.setAttributeNode(c)),
c.value=b+""
}
},e.each(["width","height"],function(g,b){
e.attrHooks[b]=e.extend(e.attrHooks[b],{
set:function(g,c){
if(""===c)return g.setAttribute(b,"auto"),c
}
})
}),e.attrHooks.contenteditable={
get:ba.get,set:function(g,b,f){
""===b&&(b="false");
ba.set(g,b,f)
}
});
e.support.hrefNormalized||e.each(["href","src","width","height"],function(g,b){
e.attrHooks[b]=e.extend(e.attrHooks[b],{
get:function(g){
g=g.getAttribute(b,2);
return null===g?c:g
}
})
});
e.support.style||(e.attrHooks.style={
get:function(g){
return g.style.cssText.toLowerCase()||
c
},set:function(g,b){
return g.style.cssText=b+""
}
});
e.support.optSelected||(e.propHooks.selected=e.extend(e.propHooks.selected,{
get:function(g){
g=g.parentNode;
return g&&(g.selectedIndex,g.parentNode&&g.parentNode.selectedIndex),null
}
}));
e.support.enctype||(e.propFix.enctype="encoding");
e.support.checkOn||e.each(["radio","checkbox"],function(){
e.valHooks[this]={
get:function(g){
return null===g.getAttribute("value")?"on":g.value
}
}
});
e.each(["radio","checkbox"],function(){
e.valHooks[this]=e.extend(e.valHooks[this],
{
set:function(g,b){
if(e.isArray(b))return g.checked=0<=e.inArray(e(g).val(),b)
}
})
});
var db=/^(?:textarea|input|select)$/i,Pb=/^([^\.]*|)(?:\.(.+)|)$/,Sc=/(?:^|\s)hover(\.\S+|)\b/,Tc=/^key/,Uc=/^(?:mouse|contextmenu)|click/,Qb=/^(?:focusinfocus|focusoutblur)$/,Rb=function(g){
return e.event.special.hover?g:g.replace(Sc,"mouseenter$1 mouseleave$1")
};
e.event={
add:function(g,b,f,d,u){
var m,q,j,n,l,t,r,p,x;
if(!(3===g.nodeType||8===g.nodeType||!b||!f||!(m=e._data(g)))){
f.handler&&(r=f,f=r.handler,u=r.selector);

f.guid||(f.guid=e.guid++);
(j=m.events)||(m.events=j={

});
(q=m.handle)||(m.handle=q=function(b){
return"undefined"!=typeof e&&(!b||e.event.triggered!==b.type)?e.event.dispatch.apply(q.elem,arguments):c
},q.elem=g);
b=e.trim(Rb(b)).split(" ");
for(m=0;
m<b.length;
m++){
n=Pb.exec(b[m])||[];
l=n[1];
t=(n[2]||"").split(".").sort();
x=e.event.special[l]||{

};
l=(u?x.delegateType:x.bindType)||l;
x=e.event.special[l]||{

};
n=e.extend({
type:l,origType:n[1],data:d,handler:f,guid:f.guid,selector:u,needsContext:u&&e.expr.match.needsContext.test(u),
namespace:t.join(".")
},r);
p=j[l];
if(!p&&(p=j[l]=[],p.delegateCount=0,!x.setup||!1===x.setup.call(g,d,t,q)))g.addEventListener?g.addEventListener(l,q,!1):g.attachEvent&&g.attachEvent("on"+l,q);
x.add&&(x.add.call(g,n),n.handler.guid||(n.handler.guid=f.guid));
u?p.splice(p.delegateCount++,0,n):p.push(n);
e.event.global[l]=!0
}g=null
}
},global:{

},remove:function(b,c,f,d,u){
var m,q,j,n,l,t,r,p,x,C,s=e.hasData(b)&&e._data(b);
if(s&&(r=s.events)){
c=e.trim(Rb(c||"")).split(" ");
for(m=0;
m<c.length;
m++)if(q=Pb.exec(c[m])||
[],j=n=q[1],q=q[2],j){
p=e.event.special[j]||{

};
j=(d?p.delegateType:p.bindType)||j;
x=r[j]||[];
l=x.length;
q=q?RegExp("(^|\\.)"+q.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(t=0;
t<x.length;
t++)C=x[t],(u||n===C.origType)&&(!f||f.guid===C.guid)&&(!q||q.test(C.namespace))&&(!d||d===C.selector||"**"===d&&C.selector)&&(x.splice(t--,1),C.selector&&x.delegateCount--,p.remove&&p.remove.call(b,C));
0===x.length&&l!==x.length&&((!p.teardown||!1===p.teardown.call(b,q,s.handle))&&e.removeEvent(b,
j,s.handle),delete r[j])
}else for(j in r)e.event.remove(b,j+c[m],f,d,!0);
e.isEmptyObject(r)&&(delete s.handle,e.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(g,v,f,d){
if(!f||3!==f.nodeType&&8!==f.nodeType){
var u,m,q,j,n,l,t,r=g.type||g;
j=[];
if(!Qb.test(r+e.event.triggered)&&(0<=r.indexOf("!")&&(r=r.slice(0,-1),u=!0),0<=r.indexOf(".")&&(j=r.split("."),r=j.shift(),j.sort()),f&&!e.event.customEvent[r]||e.event.global[r]))if(g="object"==typeof g?g[e.expando]?
g:new e.Event(r,g):new e.Event(r),g.type=r,g.isTrigger=!0,g.exclusive=u,g.namespace=j.join("."),g.namespace_re=g.namespace?RegExp("(^|\\.)"+j.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,j=0>r.indexOf(":")?"on"+r:"",f){
if(g.result=c,g.target||(g.target=f),v=null!=v?e.makeArray(v):[],v.unshift(g),n=e.event.special[r]||{

},!(n.trigger&&!1===n.trigger.apply(f,v))){
t=[[f,n.bindType||r]];
if(!d&&!n.noBubble&&!e.isWindow(f)){
m=n.delegateType||r;
u=Qb.test(m+r)?f:f.parentNode;
for(q=f;
u;
u=u.parentNode)t.push([u,m]),
q=u;
q===(f.ownerDocument||B)&&t.push([q.defaultView||q.parentWindow||b,m])
}for(m=0;
m<t.length&&!g.isPropagationStopped();
m++)u=t[m][0],g.type=t[m][1],(l=(e._data(u,"events")||{

})[g.type]&&e._data(u,"handle"))&&l.apply(u,v),(l=j&&u[j])&&e.acceptData(u)&&l.apply&&!1===l.apply(u,v)&&g.preventDefault();
return g.type=r,!d&&!g.isDefaultPrevented()&&(!n._default||!1===n._default.apply(f.ownerDocument,v))&&("click"!==r||!e.nodeName(f,"a"))&&e.acceptData(f)&&j&&f[r]&&("focus"!==r&&"blur"!==r||0!==g.target.offsetWidth)&&
!e.isWindow(f)&&(q=f[j],q&&(f[j]=null),e.event.triggered=r,f[r](),e.event.triggered=c,q&&(f[j]=q)),g.result
}
}else for(m in f=e.cache,f)f[m].events&&f[m].events[r]&&e.event.trigger(g,v,f[m].handle.elem,!0)
}
},dispatch:function(g){
g=e.event.fix(g||b.event);
var v,f,d,m,j,q,n=(e._data(this,"events")||{

})[g.type]||[],l=n.delegateCount,t=Z.call(arguments),r=!g.exclusive&&!g.namespace,p=e.event.special[g.type]||{

},x=[];
t[0]=g;
g.delegateTarget=this;
if(!(p.preDispatch&&!1===p.preDispatch.call(this,g))){
if(l&&
(!g.button||"click"!==g.type))for(f=g.target;
f!=this;
f=f.parentNode||this)if(!0!==f.disabled||"click"!==g.type){
m={

};
j=[];
for(v=0;
v<l;
v++)d=n[v],q=d.selector,m[q]===c&&(m[q]=d.needsContext?0<=e(q,this).index(f):e.find(q,this,null,[f]).length),m[q]&&j.push(d);
j.length&&x.push({
elem:f,matches:j
})
}n.length>l&&x.push({
elem:this,matches:n.slice(l)
});
for(v=0;
v<x.length&&!g.isPropagationStopped();
v++){
m=x[v];
g.currentTarget=m.elem;
for(f=0;
f<m.matches.length&&!g.isImmediatePropagationStopped();
f++)if(d=m.matches[f],
r||!g.namespace&&!d.namespace||g.namespace_re&&g.namespace_re.test(d.namespace))g.data=d.data,g.handleObj=d,d=((e.event.special[d.origType]||{

}).handle||d.handler).apply(m.elem,t),d!==c&&(g.result=d,!1===d&&(g.preventDefault(),g.stopPropagation()))
}return p.postDispatch&&p.postDispatch.call(this,g),g.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,c){
return null==b.which&&(b.which=null!=c.charCode?c.charCode:c.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,e){
var f,d,m,j=e.button,q=e.fromElement;
return null==b.pageX&&null!=e.clientX&&(f=b.target.ownerDocument||B,d=f.documentElement,m=f.body,b.pageX=e.clientX+(d&&d.scrollLeft||m&&m.scrollLeft||0)-(d&&d.clientLeft||
m&&m.clientLeft||0),b.pageY=e.clientY+(d&&d.scrollTop||m&&m.scrollTop||0)-(d&&d.clientTop||m&&m.clientTop||0)),!b.relatedTarget&&q&&(b.relatedTarget=q===b.target?e.toElement:q),!b.which&&j!==c&&(b.which=j&1?1:j&2?3:j&4?2:0),b
}
},fix:function(b){
if(b[e.expando])return b;
var c,f,d=b,m=e.event.fixHooks[b.type]||{

},j=m.props?this.props.concat(m.props):this.props;
b=e.Event(d);
for(c=j.length;
c;
)f=j[--c],b[f]=d[f];
return b.target||(b.target=d.srcElement||B),3===b.target.nodeType&&(b.target=b.target.parentNode),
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
e.removeEvent=B.removeEventListener?function(b,c,f){
b.removeEventListener&&b.removeEventListener(c,f,!1)
}:function(b,c,f){
c="on"+c;
b.detachEvent&&("undefined"==typeof b[c]&&(b[c]=null),b.detachEvent(c,f))
};
e.Event=function(b,c){
if(this instanceof e.Event)b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?p:l):this.type=b,c&&e.extend(this,c),this.timeStamp=b&&b.timeStamp||e.now(),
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
},isDefaultPrevented:l,isPropagationStopped:l,isImmediatePropagationStopped:l
};

e.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(b,c){
e.event.special[b]={
delegateType:c,bindType:c,handle:function(b){
var g,d=b.relatedTarget,m=b.handleObj;
if(!d||d!==this&&!e.contains(this,d))b.type=m.origType,g=m.handler.apply(this,arguments),b.type=c;
return g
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
var f=0,d=function(b){
e.event.simulate(c,b.target,e.event.fix(b),!0)
};
e.event.special[c]=
{
setup:function(){
0===f++&&B.addEventListener(b,d,!0)
},teardown:function(){
0===--f&&B.removeEventListener(b,d,!0)
}
}
});
e.fn.extend({
on:function(b,v,f,d,m){
var j,q;
if("object"==typeof b){
"string"!=typeof v&&(f=f||v,v=c);
for(q in b)this.on(q,v,f,b[q],m);
return this
}null==f&&null==d?(d=v,f=v=c):null==d&&("string"==typeof v?(d=f,f=c):(d=f,f=v,v=c));
if(!1===d)d=l;
else if(!d)return this;
return 1===m&&(j=d,d=function(b){
return e().off(b),j.apply(this,arguments)
},d.guid=j.guid||(j.guid=e.guid++)),this.each(function(){
e.event.add(this,
b,d,f,v)
})
},one:function(b,c,f,e){
return this.on(b,c,f,e,1)
},off:function(b,v,f){
var d,m;
if(b&&b.preventDefault&&b.handleObj)return d=b.handleObj,e(b.delegateTarget).off(d.namespace?d.origType+"."+d.namespace:d.origType,d.selector,d.handler),this;
if("object"==typeof b){
for(m in b)this.off(m,v,b[m]);
return this
}if(!1===v||"function"==typeof v)f=v,v=c;
return!1===f&&(f=l),this.each(function(){
e.event.remove(this,b,f,v)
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
e.fn[c]=function(b,g){
return null==g&&(g=b,b=null),0<arguments.length?this.on(c,null,b,g):this.trigger(c)
};
Tc.test(c)&&(e.event.fixHooks[c]=e.event.keyHooks);
Uc.test(c)&&(e.event.fixHooks[c]=e.event.mouseHooks)
});
var Vc=b,E=function(b,c,f,e){
f=f||[];
c=c||W;
var d,m,q,j,n=c.nodeType;
if(!b||"string"!=typeof b)return f;
if(1!==n&&9!==n)return[];
q=Ka(c);
if(!q&&!e&&(d=Wc.exec(b)))if(j=d[1])if(9===n){
m=c.getElementById(j);
if(!m||!m.parentNode)return f;
if(m.id===j)return f.push(m),f
}else{
if(c.ownerDocument&&
(m=c.ownerDocument.getElementById(j))&&Sb(c,m)&&m.id===j)return f.push(m),f
}else{
if(d[2])return oa.apply(f,pa.call(c.getElementsByTagName(b),0)),f;
if((j=d[3])&&Tb&&c.getElementsByClassName)return oa.apply(f,pa.call(c.getElementsByClassName(j),0)),f
}return eb(b.replace(La,"$1"),c,f,e,q)
},va=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===b
}
},Ub=function(b){
return function(c){
var f=c.nodeName.toLowerCase();
return("input"===f||"button"===f)&&c.type===b
}
},ia=function(b){
return X(function(c){
return c=
+c,X(function(f,e){
for(var d,m=b([],f.length,c),q=m.length;
q--;
)f[d=m[q]]&&(f[d]=!(e[d]=f[d]))
})
})
},Ma=function(b,c,f){
if(b===c)return f;
for(b=b.nextSibling;
b;
){
if(b===c)return-1;
b=b.nextSibling
}return 1
},Oa=function(b,c){
var f,e,d,m,q,j,n;
if(q=Vb[N][b])return c?0:q.slice(0);
q=b;
j=[];
for(n=F.preFilter;
q;
){
if(!f||(e=Xc.exec(q)))e&&(q=q.slice(e[0].length)),j.push(d=[]);
f=!1;
if(e=Yc.exec(q))d.push(f=new Wb(e.shift())),q=q.slice(f.length),f.type=e[0].replace(La," ");
for(m in F.filter)(e=Na[m].exec(q))&&
(!n[m]||(e=n[m](e,W,!0)))&&(d.push(f=new Wb(e.shift())),q=q.slice(f.length),f.type=m,f.matches=e);
if(!f)break
}return c?q.length:q?E.error(b):Vb(b,j).slice(0)
},gb=function(b,c,f){
var e=c.dir,d=f&&"parentNode"===c.dir,m=Zc++;
return c.first?function(c,f,v){
for(;
c=c[e];
)if(d||1===c.nodeType)return b(c,f,v)
}:function(c,f,v){
if(v)for(;
c=c[e];
){
if((d||1===c.nodeType)&&b(c,f,v))return c
}else for(var j,n=wa+" "+m+" ",l=n+fb;
c=c[e];
)if(d||1===c.nodeType){
if((j=c[N])===l)return c.sizset;
if("string"==typeof j&&
0===j.indexOf(n)){
if(c.sizset)return c
}else{
c[N]=l;
if(b(c,f,v))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},hb=function(b){
return 1<b.length?function(c,f,e){
for(var d=b.length;
d--;
)if(!b[d](c,f,e))return!1;
return!0
}:b[0]
},Pa=function(b,c,f,e,d){
for(var m,q=[],j=0,n=b.length,l=null!=c;
j<n;
j++)if(m=b[j])if(!f||f(m,e,d))q.push(m),l&&c.push(j);
return q
},ib=function(b,c,f,e,d,m){
return e&&!e[N]&&(e=ib(e)),d&&!d[N]&&(d=ib(d,m)),X(function(m,j,n,l){
if(!m||!d){
var t,r,M=[],p=[],x=j.length;
if(!(r=m)){
r=c||"*";
var C=
n.nodeType?[n]:n,s=[];
t=0;
for(var z=C.length;
t<z;
t++)E(r,C[t],s,m);
r=s
}C=b&&(m||!c)?Pa(r,M,b,n,l):r;
s=f?d||(m?b:x||e)?[]:j:C;
f&&f(C,s,n,l);
if(e){
r=Pa(s,p);
e(r,[],n,l);
for(n=r.length;
n--;
)if(t=r[n])s[p[n]]=!(C[p[n]]=t)
}if(m)for(n=b&&s.length;
n--;
){
if(t=s[n])m[M[n]]=!(j[M[n]]=t)
}else s=Pa(s===j?s.splice(x,s.length):s),d?d(null,j,s,l):oa.apply(j,s)
}
})
},jb=function(b){
var c,f,e,d=b.length,m=F.relative[b[0].type];
f=m||F.relative[" "];
for(var q=m?1:0,j=gb(function(b){
return b===c
},f,!0),n=gb(function(b){
return-1<
Xb.call(c,b)
},f,!0),l=[function(b,g,f){
return!m&&(f||g!==Qa)||((c=g).nodeType?j(b,g,f):n(b,g,f))
}];
q<d;
q++)if(f=F.relative[b[q].type])l=[gb(hb(l),f)];
else{
f=F.filter[b[q].type].apply(null,b[q].matches);
if(f[N]){
for(e=++q;
e<d&&!F.relative[b[e].type];
e++);
return ib(1<q&&hb(l),1<q&&b.slice(0,q-1).join("").replace(La,"$1"),f,q<e&&jb(b.slice(q,e)),e<d&&jb(b=b.slice(e)),e<d&&b.join(""))
}l.push(f)
}return hb(l)
},eb=function(b,c,f,e,d){
var m,q,j,n,l=Oa(b);
if(!e&&1===l.length){
q=l[0]=l[0].slice(0);
if(2<q.length&&
"ID"===(j=q[0]).type&&9===c.nodeType&&!d&&F.relative[q[1].type]){
c=F.find.ID(j.matches[0].replace(ja,""),c,d)[0];
if(!c)return f;
b=b.slice(q.shift().length)
}for(m=Na.POS.test(b)?-1:q.length-1;
0<=m;
m--){
j=q[m];
if(F.relative[n=j.type])break;
if(n=F.find[n])if(e=n(j.matches[0].replace(ja,""),kb.test(q[0].type)&&c.parentNode||c,d)){
q.splice(m,1);
b=e.length&&q.join("");
if(!b)return oa.apply(f,pa.call(e,0)),f;
break
}
}
}return lb(b,l)(e,c,d,f,kb.test(b)),f
},Yb=function(){

},fb,mb,F,Ra,Ka,Sb,lb,nb,xa,Qa,Zb=!0,
N=("sizcache"+Math.random()).replace(".",""),Wb=String,W=Vc.document,V=W.documentElement,wa=0,Zc=0,$c=[].pop,oa=[].push,pa=[].slice,Xb=[].indexOf||function(b){
for(var c=0,f=this.length;
c<f;
c++)if(this[c]===b)return c;
return-1
},X=function(b,c){
return b[N]=null==c||c,b
},ob=function(){
var b={

},c=[];
return X(function(f,e){
return c.push(f)>F.cacheLength&&delete b[c.shift()],b[f]=e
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
}catch(f){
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
Ra=E.getText=function(b){
var c,f="",e=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)f+=Ra(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[e];
e++)f+=Ra(c);
return f
};
Ka=E.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Sb=E.contains=V.contains?function(b,c){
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
var f,e=Ka(b);
return e||(c=c.toLowerCase()),(f=F.attrHandle[c])?f(b):e||fd?b.getAttribute(c):(f=b.getAttributeNode(c),f?"boolean"==typeof b[c]?b[c]?c:null:f.specified?f.value:null:null)
};
F=E.selectors={
cacheLength:50,createPseudo:X,match:Na,attrHandle:ed?{

}:{
href:function(b){
return b.getAttribute("href",2)
},type:function(b){
return b.getAttribute("type")
}
},find:{
ID:mb?function(b,c,f){
if("undefined"!==typeof c.getElementById&&!f)return(b=c.getElementById(b))&&b.parentNode?
[b]:[]
}:function(b,c,f){
if("undefined"!==typeof c.getElementById&&!f)return(c=c.getElementById(b))?c.id===b||"undefined"!==typeof c.getAttributeNode&&c.getAttributeNode("id").value===b?[c]:void 0:[]
},TAG:dd?function(b,c){
if("undefined"!==typeof c.getElementsByTagName)return c.getElementsByTagName(b)
}:function(b,c){
var f=c.getElementsByTagName(b);
if("*"===b){
for(var e,d=[],m=0;
e=f[m];
m++)1===e.nodeType&&d.push(e);
return d
}return f
},NAME:gd&&function(b,c){
if("undefined"!==typeof c.getElementsByName)return c.getElementsByName(name)
},
CLASS:Tb&&function(b,c,f){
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
if(Na.CHILD.test(b[0]))return null;
if(b[3])b[2]=b[3];
else if(c=b[4])ad.test(c)&&(f=Oa(c,!0))&&(f=c.indexOf(")",c.length-f)-c.length)&&(c=c.slice(0,f),b[0]=b[0].slice(0,f)),b[2]=c;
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
},ATTR:function(b,c,f){
return function(e){
e=E.attr(e,b);
return null==e?"!="===c:c?(e+="","="===
c?e===f:"!="===c?e!==f:"^="===c?f&&0===e.indexOf(f):"*="===c?f&&-1<e.indexOf(f):"$="===c?f&&e.substr(e.length-f.length)===f:"~="===c?-1<(" "+e+" ").indexOf(f):"|="===c?e===f||e.substr(0,f.length+1)===f+"-":!1):!0
}
},CHILD:function(b,c,f,e){
return"nth"===b?function(b){
var g,c;
g=b.parentNode;
if(1===f&&0===e)return!0;
if(g){
c=0;
for(g=g.firstChild;
g&&!(1===g.nodeType&&(c++,b===g));
g=g.nextSibling);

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
return e[N]?e(c):1<e.length?(f=[b,b,"",c],F.setFilters.hasOwnProperty(b.toLowerCase())?X(function(b,g){
for(var f,d=e(b,c),m=d.length;
m--;
)f=Xb.call(b,d[m]),b[f]=!(g[f]=d[m])
}):function(b){
return e(b,0,f)
}):e
}
},pseudos:{
not:X(function(b){
var c=[],f=[],e=lb(b.replace(La,"$1"));

return e[N]?X(function(b,g,c,f){
f=e(b,null,f,[]);
for(var d=b.length;
d--;
)if(c=f[d])b[d]=!(g[d]=c)
}):function(b,g,d){
return c[0]=b,e(c,null,d,f),!f.pop()
}
}),has:X(function(b){
return function(c){
return 0<E(b,c).length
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
return bd.test(b.nodeName)
},text:function(b){
var c,f;
return"input"===b.nodeName.toLowerCase()&&"text"===(c=b.type)&&(null==(f=b.getAttribute("type"))||f.toLowerCase()===c)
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
nb=V.compareDocumentPosition?function(b,c){
return b===c?(xa=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return xa=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var f,e,d=[],m=[];
f=b.parentNode;
e=c.parentNode;
var j=f;
if(f===e)return Ma(b,c);
if(!f)return-1;
if(!e)return 1;
for(;
j;
)d.unshift(j),j=j.parentNode;
for(j=e;
j;
)m.unshift(j),j=j.parentNode;
f=d.length;
e=m.length;
for(j=0;
j<f&&j<e;
j++)if(d[j]!==m[j])return Ma(d[j],m[j]);
return j===f?Ma(b,m[j],-1):Ma(d[j],c,1)
};
[0,0].sort(nb);
Zb=!xa;
E.uniqueSort=function(b){
var c,f=1;
xa=Zb;
b.sort(nb);
if(xa)for(;
c=b[f];
f++)c===b[f-1]&&b.splice(f--,1);

return b
};
E.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
lb=E.compile=function(b,c){
var f,e=[],d=[],m=ac[N][b];
if(!m){
c||(c=Oa(b));
for(f=c.length;
f--;
)m=jb(c[f]),m[N]?e.push(m):d.push(m);
var j=0<e.length,n=0<d.length,l=function(b,g,c,f,m){
var v,t,r=[],p=0,M="0",x=b&&[],s=null!=m,C=Qa,z=b||n&&F.find.TAG("*",m&&g.parentNode||g),y=wa+=null==C?1:Math.E;
for(s&&(Qa=g!==W&&g,fb=l.el);
null!=(m=z[M]);
M++){
if(n&&m){
for(v=0;
t=d[v];
v++)if(t(m,g,c)){
f.push(m);
break
}s&&(wa=y,fb=
++l.el)
}j&&((m=!t&&m)&&p--,b&&x.push(m))
}p+=M;
if(j&&M!==p){
for(v=0;
t=e[v];
v++)t(x,r,g,c);
if(b){
if(0<p)for(;
M--;
)!x[M]&&!r[M]&&(r[M]=$c.call(f));
r=Pa(r)
}oa.apply(f,r);
s&&!b&&0<r.length&&1<p+e.length&&E.uniqueSort(f)
}return s&&(wa=y,Qa=C),x
};
f=(l.el=0,j?X(l):l);
m=ac(b,f)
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
eb=function(b,c,f,e,d){
if(!e&&!d&&(!Y||!Y.test(b))){
var m,j,n=!0,l=N;
j=c;
m=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
m=Oa(b);
(n=c.getAttribute("id"))?l=n.replace(id,"\\$&"):c.setAttribute("id",l);
l="[id='"+l+"'] ";
for(j=m.length;
j--;
)m[j]=l+m[j].join("");
j=kb.test(b)&&c.parentNode||c;
m=m.join(",")
}if(m)try{
return oa.apply(f,pa.call(j.querySelectorAll(m),0)),f
}catch(t){

}finally{
n||c.removeAttribute("id")
}
}return hd(b,c,f,e,d)
};
Ta&&
(ca(function(b){
cc=Ta.call(b,"div");
try{
Ta.call(b,"[test!='']:sizzle"),Sa.push("!=",pb)
}catch(c){

}
}),Sa=RegExp(Sa.join("|")),E.matchesSelector=function(b,c){
c=c.replace(jd,"='$1']");
if(!Ka(b)&&!Sa.test(c)&&(!Y||!Y.test(c)))try{
var f=Ta.call(b,c);
if(f||cc||b.document&&11!==b.document.nodeType)return f
}catch(e){

}return 0<E(c,null,null,[b]).length
})
}F.pseudos.nth=F.pseudos.eq;
F.filters=Yb.prototype=F.pseudos;
F.setFilters=new Yb;
E.attr=e.attr;
e.find=E;
e.expr=E.selectors;
e.expr[":"]=e.expr.pseudos;
e.unique=
E.uniqueSort;
e.text=E.getText;
e.isXMLDoc=E.isXML;
e.contains=E.contains;
var kd=/Until$/,ld=/^(?:parents|prev(?:Until|All))/,uc=/^.[^:#\[\.,]*$/,dc=e.expr.match.needsContext,md={
children:!0,contents:!0,next:!0,prev:!0
};
e.fn.extend({
find:function(b){
var c,f,d,m,j,q,n=this;
if("string"!=typeof b)return e(b).filter(function(){
c=0;
for(f=n.length;
c<f;
c++)if(e.contains(n[c],this))return!0
});
q=this.pushStack("","find",b);
c=0;
for(f=this.length;
c<f;
c++)if(d=q.length,e.find(b,this[c],q),0<c)for(m=d;
m<q.length;
m++)for(j=
0;
j<d;
j++)if(q[j]===q[m]){
q.splice(m--,1);
break
}return q
},has:function(b){
var c,f=e(b,this),d=f.length;
return this.filter(function(){
for(c=0;
c<d;
c++)if(e.contains(this,f[c]))return!0
})
},not:function(b){
return this.pushStack(x(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(x(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?dc.test(b)?0<=e(b,this.context).index(this[0]):0<e.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var f,d=0,m=this.length,
j=[],q=dc.test(b)||"string"!=typeof b?e(b,c||this.context):0;
d<m;
d++)for(f=this[d];
f&&f.ownerDocument&&f!==c&&11!==f.nodeType;
){
if(q?-1<q.index(f):e.find.matchesSelector(f,b)){
j.push(f);
break
}f=f.parentNode
}return j=1<j.length?e.unique(j):j,this.pushStack(j,"closest",b)
},index:function(b){
return b?"string"==typeof b?e.inArray(this[0],e(b)):e.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var f="string"==typeof b?e(b,c):e.makeArray(b&&b.nodeType?
[b]:b),d=e.merge(this.get(),f);
return this.pushStack(y(f[0])||y(d[0])?d:e.unique(d))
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
return r(b,"nextSibling")
},prev:function(b){
return r(b,"previousSibling")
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
return kd.test(b)||
(d=f),d&&"string"==typeof d&&(m=e.filter(d,m)),m=1<this.length&&!md[b]?e.unique(m):m,1<this.length&&ld.test(b)&&(m=m.reverse()),this.pushStack(m,b,Z.call(arguments).join(","))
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
var wb="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",nd=/ jQuery\d+="(?:null|\d+)"/g,qb=/^\s+/,ec=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,fc=/<([\w:]+)/,od=/<tbody/i,pd=/<|&#?\w+;
/,qd=/<(?:script|style|link)/i,rd=/<(?:script|object|embed|option|style)/i,rb=RegExp("<(?:"+wb+")[\\s/>]","i"),xb=/^(?:checkbox|radio)$/,
gc=/checked\s*(?:[^=]|=\s*.checked.)/i,sd=/\/(java|ecma)script/i,td=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,U={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},hc=s(B),sb=hc.appendChild(B.createElement("div"));
U.optgroup=
U.option;
U.tbody=U.tfoot=U.colgroup=U.caption=U.thead;
U.th=U.td;
e.support.htmlSerialize||(U._default=[1,"X<div>","</div>"]);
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
if(!y(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this)
});
if(arguments.length){
var b=e.clean(arguments);
return this.pushStack(e.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!y(this[0]))return this.domManip(arguments,!1,function(b){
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
var g=this[0]||{

},d=0,m=this.length;
if(b===c)return 1===g.nodeType?g.innerHTML.replace(nd,""):c;
if("string"==typeof b&&!qd.test(b)&&(e.support.htmlSerialize||!rb.test(b))&&(e.support.leadingWhitespace||!qb.test(b))&&
!U[(fc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(ec,"<$1></$2>");
try{
for(;
d<m;
d++)g=this[d]||{

},1===g.nodeType&&(e.cleanData(g.getElementsByTagName("*")),g.innerHTML=b);
g=0
}catch(j){

}
}g&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return y(this[0])?this.length?this.pushStack(e(e.isFunction(b)?b():b),"replaceWith",b):this:e.isFunction(b)?this.each(function(c){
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
var m,j,n,q=0,l=b[0],t=[],r=this.length;
if(!e.support.checkClone&&1<r&&"string"==typeof l&&gc.test(l))return this.each(function(){
e(this).domManip(b,d,f)
});
if(e.isFunction(l))return this.each(function(m){
var j=e(this);
b[0]=l.call(this,m,d?j.html():c);
j.domManip(b,d,f)
});
if(this[0]){
m=e.buildFragment(b,this,t);
n=m.fragment;

j=n.firstChild;
1===n.childNodes.length&&(n=j);
if(j){
d=d&&e.nodeName(j,"tr");
for(m=m.cacheable||r-1;
q<r;
q++)f.call(d&&e.nodeName(this[q],"table")?this[q].getElementsByTagName("tbody")[0]||this[q].appendChild(this[q].ownerDocument.createElement("tbody")):this[q],q===m?n:e.clone(n,!0,!0))
}n=j=null;
t.length&&e.each(t,function(b,c){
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
var m,j,n,q=b[0];
return d=d||B,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof q&&512>q.length&&d===B&&"<"===q.charAt(0)&&!rd.test(q)&&(e.support.checkClone||!gc.test(q))&&(e.support.html5Clone||!rb.test(q))&&(j=!0,m=e.fragments[q],n=m!==c),m||(m=d.createDocumentFragment(),e.clean(b,d,m,f),j&&(e.fragments[q]=n&&m)),{
fragment:m,cacheable:j
}
};
e.fragments={

};
e.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
e.fn[b]=function(f){
var d,m=0,j=[];
f=e(f);
var n=f.length;
d=1===this.length&&this[0].parentNode;
if((null==d||d&&11===d.nodeType&&1===d.childNodes.length)&&1===n)return f[c](this[0]),this;
for(;
m<n;
m++)d=(0<m?this.clone(!0):this).get(),e(f[m])[c](d),j=j.concat(d);
return this.pushStack(j,b,f.selector)
}
});
e.extend({
clone:function(b,c,f){
var d,j,l,q;
e.support.html5Clone||e.isXMLDoc(b)||!rb.test("<"+b.nodeName+
">")?q=b.cloneNode(!0):(sb.innerHTML=b.outerHTML,sb.removeChild(q=sb.firstChild));
if((!e.support.noCloneEvent||!e.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!e.isXMLDoc(b)){
m(b,q);
d=n(b);
j=n(q);
for(l=0;
d[l];
++l)j[l]&&m(d[l],j[l])
}if(c&&(z(b,q),f)){
d=n(b);
j=n(q);
for(l=0;
d[l];
++l)z(d[l],j[l])
}return q
},clean:function(b,c,f,d){
var m,j,n,l,r,p,x,C=c===B&&hc,z=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=B;
for(m=0;
null!=(n=b[m]);
m++)if("number"==typeof n&&(n+=""),n){
if("string"==
typeof n)if(pd.test(n)){
C=C||s(c);
p=c.createElement("div");
C.appendChild(p);
n=n.replace(ec,"<$1></$2>");
j=(fc.exec(n)||["",""])[1].toLowerCase();
l=U[j]||U._default;
r=l[0];
for(p.innerHTML=l[1]+n+l[2];
r--;
)p=p.lastChild;
if(!e.support.tbody){
r=od.test(n);
l="table"===j&&!r?p.firstChild&&p.firstChild.childNodes:"<table>"===l[1]&&!r?p.childNodes:[];
for(j=l.length-1;
0<=j;
--j)e.nodeName(l[j],"tbody")&&!l[j].childNodes.length&&l[j].parentNode.removeChild(l[j])
}!e.support.leadingWhitespace&&qb.test(n)&&p.insertBefore(c.createTextNode(qb.exec(n)[0]),
p.firstChild);
n=p.childNodes;
p.parentNode.removeChild(p)
}else n=c.createTextNode(n);
n.nodeType?z.push(n):e.merge(z,n)
}p&&(n=p=C=null);
if(!e.support.appendChecked)for(m=0;
null!=(n=z[m]);
m++)e.nodeName(n,"input")?t(n):"undefined"!=typeof n.getElementsByTagName&&e.grep(n.getElementsByTagName("input"),t);
if(f){
b=function(b){
if(!b.type||sd.test(b.type))return d?d.push(b.parentNode?b.parentNode.removeChild(b):b):f.appendChild(b)
};
for(m=0;
null!=(n=z[m]);
m++)if(!e.nodeName(n,"script")||!b(n))f.appendChild(n),
"undefined"!=typeof n.getElementsByTagName&&(x=e.grep(e.merge([],n.getElementsByTagName("script")),b),z.splice.apply(z,[m+1,0].concat(x)),m+=x.length)
}return z
},cleanData:function(b,c){
for(var f,d,m,j,n=0,l=e.expando,t=e.cache,r=e.support.deleteExpando,p=e.event.special;
null!=(m=b[n]);
n++)if(c||e.acceptData(m))if(f=(d=m[l])&&t[d]){
if(f.events)for(j in f.events)p[j]?e.event.remove(m,j):e.removeEvent(m,j,f.handle);
t[d]&&(delete t[d],r?delete m[l]:m.removeAttribute?m.removeAttribute(l):m[l]=null,e.deletedIds.push(d))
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
b.fn.init=function(f,d){
return d&&d instanceof e&&!(d instanceof b)&&(d=b(d)),e.fn.init.call(this,f,d,c)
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
return e.access(this,function(b,g,d){
return d!==c?e.style(b,g,d):e.css(b,g)
},b,d,1<arguments.length)
},show:function(){
return K(this,!0)
},hide:function(){
return K(this)
},toggle:function(b,c){
var f="boolean"==typeof b;
return e.isFunction(b)&&e.isFunction(c)?zd.apply(this,arguments):this.each(function(){
(f?b:L(this))?e(this).show():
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
var j,n,l,t=e.camelCase(d),r=b.style;
d=e.cssProps[t]||(e.cssProps[t]=C(r,t));
l=e.cssHooks[d]||e.cssHooks[t];
if(f===c)return l&&"get"in l&&(j=l.get(b,
!1,m))!==c?j:r[d];
n=typeof f;
"string"===n&&(j=xd.exec(f))&&(f=(j[1]+1)*j[2]+parseFloat(e.css(b,d)),n="number");
if(!(null==f||"number"===n&&isNaN(f)))if("number"===n&&!e.cssNumber[t]&&(f+="px"),!l||!("set"in l)||(f=l.set(b,f,m))!==c)try{
r[d]=f
}catch(p){

}
}
},css:function(b,d,f,m){
var j,n,l,t=e.camelCase(d);
return d=e.cssProps[t]||(e.cssProps[t]=C(b.style,t)),l=e.cssHooks[d]||e.cssHooks[t],l&&"get"in l&&(j=l.get(b,!0,m)),j===c&&(j=Q(b,d)),"normal"===j&&d in jc&&(j=jc[d]),f||m!==c?(n=parseFloat(j),f||
e.isNumeric(n)?n||0:j):j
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
var f,m,j,n,l=b.getComputedStyle(c,null),t=c.style;
return l&&(f=l[d],""===f&&!e.contains(c.ownerDocument,c)&&(f=e.style(c,d)),ya.test(f)&&ic.test(d)&&(m=t.width,j=t.minWidth,n=t.maxWidth,t.minWidth=t.maxWidth=t.width=f,f=l.width,t.width=m,t.minWidth=j,t.maxWidth=n)),f
}:B.documentElement.currentStyle&&(Q=function(b,
c){
var e,d,m=b.currentStyle&&b.currentStyle[c],j=b.style;
return null==m&&j&&j[c]&&(m=j[c]),ya.test(m)&&!vd.test(c)&&(e=j.left,d=b.runtimeStyle&&b.runtimeStyle.left,d&&(b.runtimeStyle.left=b.currentStyle.left),j.left="fontSize"===c?"1em":m,m=j.pixelLeft+"px",j.left=e,d&&(b.runtimeStyle.left=d)),""===m?"auto":m
});
e.each(["height","width"],function(b,c){
e.cssHooks[c]={
get:function(b,g,d){
if(g)return 0===b.offsetWidth&&wd.test(Q(b,"display"))?e.swap(b,yd,function(){
return J(b,c,d)
}):J(b,c,d)
},set:function(b,
g,d){
return D(b,g,d?Xa(b,c,d,e.support.boxSizing&&"border-box"===e.css(b,"boxSizing")):0)
}
}
});
e.support.opacity||(e.cssHooks.opacity={
get:function(b,c){
return ud.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var f=b.style,d=b.currentStyle,m=e.isNumeric(c)?"alpha(opacity="+100*c+")":"",j=d&&d.filter||f.filter||"";
f.zoom=1;
if(!(1<=c&&""===e.trim(j.replace(tb,""))&&f.removeAttribute&&(f.removeAttribute("filter"),d&&!d.filter)))f.filter=
tb.test(j)?j.replace(tb,m):j+" "+m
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
get:function(b,g){
if(g){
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
ic.test(b)||(e.cssHooks[b+c].set=D)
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
var f=e(this).val();
return null==f?null:e.isArray(f)?e.map(f,function(b){
return{
name:c.name,value:b.replace(kc,"\r\n")
}
}):{
name:c.name,value:f.replace(kc,"\r\n")
}
}).get()
}
});

e.param=function(b,d){
var f,m=[],j=function(b,c){
c=e.isFunction(c)?c():null==c?"":c;
m[m.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=e.ajaxSettings&&e.ajaxSettings.traditional);
if(e.isArray(b)||b.jquery&&!e.isPlainObject(b))e.each(b,function(){
j(this.name,this.value)
});
else for(f in b)P(f,b[f],d,j);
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
var m,j,n,l=this,t=b.indexOf(" ");
return 0<=t&&(m=b.slice(t,b.length),b=b.slice(0,t)),e.isFunction(d)?(f=d,d=c):d&&"object"==typeof d&&(j="POST"),e.ajax({
url:b,type:j,dataType:"html",
data:d,complete:function(b,c){
f&&l.each(f,n||[b.responseText,c,b])
}
}).done(function(b){
n=arguments;
l.html(m?e("<div>").append(b.replace(Hd,"")).find(m):b)
}),this
};
e.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
e.fn[c]=function(b){
return this.on(c,b)
}
});
e.each(["get","post"],function(b,d){
e[d]=function(b,g,m,j){
return e.isFunction(g)&&(j=j||m,m=g,g=c),e.ajax({
type:d,url:b,data:g,success:m,dataType:j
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
function f(b,g,d,f){
var n,r,v,x,M,D=g;
if(2!==E){
E=2;
t&&clearTimeout(t);
l=c;
j=f||"";
G.readyState=0<b?4:0;
if(d){
x=s;
f=G;
var K,R,aa,J,H=x.contents,F=x.dataTypes,P=x.responseFields;
for(R in P)R in d&&(f[P[R]]=d[R]);
for(;
"*"===F[0];
)F.shift(),
K===c&&(K=x.mimeType||f.getResponseHeader("content-type"));
if(K)for(R in H)if(H[R]&&H[R].test(K)){
F.unshift(R);
break
}if(F[0]in d)aa=F[0];
else{
for(R in d){
if(!F[0]||x.converters[R+" "+F[0]]){
aa=R;
break
}J||(J=R)
}aa=aa||J
}x=d=aa?(aa!==F[0]&&F.unshift(aa),d[aa]):void 0
}if(200<=b&&300>b||304===b)if(s.ifModified&&(M=G.getResponseHeader("Last-Modified"),M&&(e.lastModified[m]=M),M=G.getResponseHeader("Etag"),M&&(e.etag[m]=M)),304===b)D="notmodified",n=!0;
else{
var I;
a:{
n=s;
r=x;
var N,D=n.dataTypes.slice();

d=D[0];
K={

};
R=0;
n.dataFilter&&(r=n.dataFilter(r,n.dataType));
if(D[1])for(I in n.converters)K[I.toLowerCase()]=n.converters[I];
for(;
v=D[++R];
)if("*"!==v){
if("*"!==d&&d!==v){
I=K[d+" "+v]||K["* "+v];
if(!I)for(N in K)if(M=N.split(" "),M[1]===v&&(I=K[d+" "+M[0]]||K["* "+M[0]])){
!0===I?I=K[N]:!0!==K[N]&&(v=M[0],D.splice(R--,0,v));
break
}if(!0!==I)if(I&&n["throws"])r=I(r);
else try{
r=I(r)
}catch(O){
I={
state:"parsererror",error:I?O:"No conversion from "+d+" to "+v
};
break a
}
}d=v
}I={
state:"success",data:r
}
}n=
I;
D=n.state;
r=n.data;
v=n.error;
n=!v
}else if(v=D,!D||b)D="error",0>b&&(b=0);
G.status=b;
G.statusText=(g||D)+"";
n?y.resolveWith(C,[r,D,G]):y.rejectWith(C,[G,D,v]);
G.statusCode(B);
B=c;
p&&z.trigger("ajax"+(n?"Success":"Error"),[G,s,n?r:v]);
L.fireWith(C,[G,D]);
p&&(z.trigger("ajaxComplete",[G,s]),--e.active||e.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var m,j,n,l,t,r,p,x,s=e.ajaxSetup({

},d),C=s.context||s,z=C!==s&&(C.nodeType||C instanceof e)?e(C):e.event,y=e.Deferred(),L=e.Callbacks("once memory"),
B=s.statusCode||{

},D={

},K={

},E=0,J="canceled",G={
readyState:0,setRequestHeader:function(b,c){
if(!E){
var e=b.toLowerCase();
b=K[e]=K[e]||b;
D[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===E?j:null
},getResponseHeader:function(b){
var e;
if(2===E){
if(!n)for(n={

};
e=Ed.exec(j);
)n[e[1].toLowerCase()]=e[2];
e=n[b.toLowerCase()]
}return e===c?null:e
},overrideMimeType:function(b){
return E||(s.mimeType=b),this
},abort:function(b){
return b=b||J,l&&l.abort(b),f(0,b),this
}
};
y.promise(G);
G.success=G.done;

G.error=G.fail;
G.complete=L.add;
G.statusCode=function(b){
if(b){
var c;
if(2>E)for(c in b)B[c]=[B[c],b[c]];
else c=b[G.status],G.always(c)
}return this
};
s.url=((b||s.url)+"").replace(Dd,"").replace(Gd,qa[1]+"//");
s.dataTypes=e.trim(s.dataType||"*").toLowerCase().split(fa);
null==s.crossDomain&&(r=mc.exec(s.url.toLowerCase())||!1,s.crossDomain=r&&r.join(":")+(r[3]?"":"http:"===r[1]?80:443)!==qa.join(":")+(qa[3]?"":"http:"===qa[1]?80:443));
s.data&&s.processData&&"string"!=typeof s.data&&(s.data=e.param(s.data,
s.traditional));
na(Za,s,d,G);
if(2===E)return G;
p=s.global;
s.type=s.type.toUpperCase();
s.hasContent=!Fd.test(s.type);
p&&0===e.active++&&e.event.trigger("ajaxStart");
if(!s.hasContent&&(s.data&&(s.url+=(lc.test(s.url)?"&":"?")+s.data,delete s.data),m=s.url,!1===s.cache)){
r=e.now();
var H=s.url.replace(Id,"$1_="+r);
s.url=H+(H===s.url?(lc.test(s.url)?"&":"?")+"_="+r:"")
}(s.data&&s.hasContent&&!1!==s.contentType||d.contentType)&&G.setRequestHeader("Content-Type",s.contentType);
s.ifModified&&(m=m||s.url,
e.lastModified[m]&&G.setRequestHeader("If-Modified-Since",e.lastModified[m]),e.etag[m]&&G.setRequestHeader("If-None-Match",e.etag[m]));
G.setRequestHeader("Accept",s.dataTypes[0]&&s.accepts[s.dataTypes[0]]?s.accepts[s.dataTypes[0]]+("*"!==s.dataTypes[0]?", "+pc+";
 q=0.01":""):s.accepts["*"]);
for(x in s.headers)G.setRequestHeader(x,s.headers[x]);
if(!s.beforeSend||!1!==s.beforeSend.call(C,G,s)&&2!==E){
J="abort";
for(x in{
success:1,error:1,complete:1
})G[x](s[x]);
if(l=na(oc,s,d,G)){
G.readyState=1;
p&&z.trigger("ajaxSend",
[G,s]);
s.async&&0<s.timeout&&(t=setTimeout(function(){
G.abort("timeout")
},s.timeout));
try{
E=1,l.send(D,f)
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
var qc=[],Jd=/\?/,Va=/(=)\?(?=&|$)|\?\?/,Kd=e.now();
e.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var b=qc.pop()||e.expando+"_"+Kd++;
return this[b]=!0,b
}
});
e.ajaxPrefilter("json jsonp",function(g,d,f){
var m,j,n,l=g.data,t=g.url,r=!1!==g.jsonp,p=r&&Va.test(t),
s=r&&!p&&"string"==typeof l&&!(g.contentType||"").indexOf("application/x-www-form-urlencoded")&&Va.test(l);
if("jsonp"===g.dataTypes[0]||p||s)return m=g.jsonpCallback=e.isFunction(g.jsonpCallback)?g.jsonpCallback():g.jsonpCallback,j=b[m],p?g.url=t.replace(Va,"$1"+m):s?g.data=l.replace(Va,"$1"+m):r&&(g.url+=(Jd.test(t)?"&":"?")+g.jsonp+"="+m),g.converters["script json"]=function(){
return n||e.error(m+" was not called"),n[0]
},g.dataTypes[0]="json",b[m]=function(){
n=arguments
},f.always(function(){
b[m]=
j;
g[m]&&(g.jsonpCallback=d.jsonpCallback,qc.push(m));
n&&e.isFunction(j)&&j(n[0]);
n=j=c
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
B.head||B.getElementsByTagName("head")[0]||B.documentElement;
return{
send:function(m,j){
e=B.createElement("script");
e.async="async";
b.scriptCharset&&(e.charset=b.scriptCharset);
e.src=b.url;
e.onload=e.onreadystatechange=function(b,g){
if(g||!e.readyState||/loaded|complete/.test(e.readyState))e.onload=e.onreadystatechange=null,d&&e.parentNode&&d.removeChild(e),e=c,g||j(200,"success")
};
d.insertBefore(e,d.firstChild)
},abort:function(){
e&&e.onload(0,1)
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
}catch(e){

}c=void 0
}return c
}:zb;
var vb=e.ajaxSettings.xhr();
e.extend(e.support,{
ajax:!!vb,cors:!!vb&&"withCredentials"in vb
});
e.support.ajax&&e.ajaxTransport(function(g){
if(!g.crossDomain||e.support.cors){
var d;
return{
send:function(f,m){
var j,n,l=g.xhr();
g.username?l.open(g.type,g.url,g.async,g.username,g.password):l.open(g.type,g.url,g.async);
if(g.xhrFields)for(n in g.xhrFields)l[n]=
g.xhrFields[n];
g.mimeType&&l.overrideMimeType&&l.overrideMimeType(g.mimeType);
!g.crossDomain&&!f["X-Requested-With"]&&(f["X-Requested-With"]="XMLHttpRequest");
try{
for(n in f)l.setRequestHeader(n,f[n])
}catch(t){

}l.send(g.hasContent&&g.data||null);
d=function(b,f){
var n,t,r,p,s;
try{
if(d&&(f||4===l.readyState))if(d=c,j&&(l.onreadystatechange=e.noop,ub&&delete ra[j]),f)4!==l.readyState&&l.abort();
else{
n=l.status;
r=l.getAllResponseHeaders();
p={

};
(s=l.responseXML)&&s.documentElement&&(p.xml=s);
try{
p.text=
l.responseText
}catch(x){

}try{
t=l.statusText
}catch(C){
t=""
}!n&&g.isLocal&&!g.crossDomain?n=p.text?200:404:1223===n&&(n=204)
}
}catch(z){
f||m(-1,z)
}p&&m(n,t,p,r)
};
g.async?4===l.readyState?setTimeout(d,0):(j=++Ld,ub&&(ra||(ra={

},e(b).unload(ub)),ra[j]=d),l.onreadystatechange=d):d()
},abort:function(){
d&&d(0,1)
}
}
}
});
var Aa,Wa,Md=/^(?:toggle|show|hide)$/,Nd=RegExp("^(?:([-+])=|)("+Ea+")([a-z%]*)$","i"),Od=/queueHooks$/,Ba=[function(b,c,d){
var m,j,n,l,t,r,p=this,s=b.style,x={

},C=[],z=b.nodeType&&L(b);
d.queue||
(t=e._queueHooks(b,"fx"),null==t.unqueued&&(t.unqueued=0,r=t.empty.fire,t.empty.fire=function(){
t.unqueued||r()
}),t.unqueued++,p.always(function(){
p.always(function(){
t.unqueued--;
e.queue(b,"fx").length||t.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[s.overflow,s.overflowX,s.overflowY],"inline"===e.css(b,"display")&&"none"===e.css(b,"float")&&(!e.support.inlineBlockNeedsLayout||"inline"===I(b.nodeName)?s.display="inline-block":s.zoom=1));
d.overflow&&(s.overflow="hidden",
e.support.shrinkWrapBlocks||p.done(function(){
s.overflow=d.overflow[0];
s.overflowX=d.overflow[1];
s.overflowY=d.overflow[2]
}));
for(m in c)j=c[m],Md.exec(j)&&(delete c[m],j!==(z?"hide":"show")&&C.push(m));
if(j=C.length){
n=e._data(b,"fxshow")||e._data(b,"fxshow",{

});
z?e(b).show():p.done(function(){
e(b).hide()
});
p.done(function(){
var c;
e.removeData(b,"fxshow",!0);
for(c in x)e.style(b,c,x[c])
});
for(m=0;
m<j;
m++)c=C[m],l=p.createTween(c,z?n[c]:0),x[c]=n[c]||e.style(b,c),c in n||(n[c]=l.start,z&&(l.end=l.start,
l.start="width"===c||"height"===c?1:0))
}
}],ta={
"*":[function(b,c){
var d,m,j=this.createTween(b,c),n=Nd.exec(c),l=j.cur(),t=+l||0,r=1,p=20;
if(n){
d=+n[2];
m=n[3]||(e.cssNumber[b]?"":"px");
if("px"!==m&&t){
t=e.css(j.elem,b,!0)||d||1;
do r=r||".5",t/=r,e.style(j.elem,b,t+m);
while(r!==(r=j.cur()/l)&&1!==r&&--p)
}j.unit=m;
j.start=t;
j.end=n[1]?t+(n[1]+1)*d:d
}return j
}]
};
e.Animation=e.extend(Bb,{
tweener:function(b,c){
e.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,m=0,j=b.length;
m<j;
m++)d=b[m],ta[d]=ta[d]||
[],ta[d].unshift(c)
},prefilter:function(b,c){
c?Ba.unshift(b):Ba.push(b)
}
});
e.Tween=S;
S.prototype={
constructor:S,init:function(b,c,d,m,j,n){
this.elem=b;
this.prop=d;
this.easing=j||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=m;
this.unit=n||(e.cssNumber[d]?"":"px")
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
e.fn[c]=function(m,j,n){
return null==m||"boolean"==typeof m||!b&&e.isFunction(m)&&e.isFunction(j)?d.apply(this,arguments):this.animate(Ca(c,!0),m,j,n)
}
});
e.fn.extend({
fadeTo:function(b,c,e,d){
return this.filter(L).css("opacity",
0).show().end().animate({
opacity:c
},b,e,d)
},animate:function(b,c,d,m){
var j=e.isEmptyObject(b),n=e.speed(c,d,m);
c=function(){
var c=Bb(this,e.extend({

},b),n);
j&&c.stop(!0)
};
return j||!1===n.queue?this.each(c):this.queue(n.queue,c)
},stop:function(b,d,f){
var m=function(b){
var c=b.stop;
delete b.stop;
c(f)
};
return"string"!=typeof b&&(f=d,d=b,b=c),d&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,d=null!=b&&b+"queueHooks",j=e.timers,n=e._data(this);
if(d)n[d]&&n[d].stop&&m(n[d]);
else for(d in n)n[d]&&
n[d].stop&&Od.test(d)&&m(n[d]);
for(d=j.length;
d--;
)j[d].elem===this&&(null==b||j[d].queue===b)&&(j[d].anim.stop(f),c=!1,j.splice(d,1));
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
e.fn[b]=function(b,e,d){
return this.animate(c,b,e,d)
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
var d,f,m,j,n,l,t,r={
top:0,left:0
},p=this[0],s=p&&p.ownerDocument;
if(s)return(f=s.body)===p?e.offset.bodyOffset(p):(d=s.documentElement,e.contains(d,p)?("undefined"!=typeof p.getBoundingClientRect&&(r=p.getBoundingClientRect()),m=Cb(s),j=d.clientTop||f.clientTop||0,n=d.clientLeft||f.clientLeft||0,l=m.pageYOffset||d.scrollTop,t=m.pageXOffset||d.scrollLeft,{
top:r.top+l-j,left:r.left+t-n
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
var j=e(b),n=j.offset(),l=e.css(b,"top"),t=e.css(b,"left"),r={

},p={

},s,x;
("absolute"===m||"fixed"===m)&&-1<e.inArray("auto",[l,t])?(p=j.position(),s=p.top,x=p.left):(s=parseFloat(l)||0,x=parseFloat(t)||0);
e.isFunction(c)&&(c=c.call(b,d,n));
null!=
c.top&&(r.top=c.top-n.top+s);
null!=c.left&&(r.left=c.left-n.left+x);
"using"in c?c.using.call(b,r):j.css(r)
}
};
e.fn.extend({
position:function(){
if(this[0]){
var b=this[0],c=this.offsetParent(),d=this.offset(),m=rc.test(c[0].nodeName)?{
top:0,left:0
}:c.offset();
return d.top-=parseFloat(e.css(b,"marginTop"))||0,d.left-=parseFloat(e.css(b,"marginLeft"))||0,m.top+=parseFloat(e.css(c[0],"borderTopWidth"))||0,m.left+=parseFloat(e.css(c[0],"borderLeftWidth"))||0,{
top:d.top-m.top,left:d.left-m.left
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
return e.access(this,function(b,g,m){
var j=Cb(b);
if(m===c)return j?d in j?j[d]:j.document.documentElement[g]:b[g];
j?j.scrollTo(f?e(j).scrollLeft():m,f?m:e(j).scrollTop()):b[g]=m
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
e.fn[m]=function(m,j){
var n=arguments.length&&(f||"boolean"!=typeof m),l=f||(!0===m||!0===j?"margin":"border");
return e.access(this,function(d,f,m){
var j;
return e.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(j=d.documentElement,Math.max(d.body["scroll"+b],j["scroll"+b],d.body["offset"+b],j["offset"+b],j["client"+b])):m===c?e.css(d,f,m,l):e.style(d,f,m,l)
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
}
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
8)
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
b.preventDefault();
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
var j=c[d].split("=");
if(decodeURIComponent(j[0])==b)return decodeURIComponent(j[1])
}
}this.jukebox={

};

jukebox.Player=function(b,c){
this.id=++jukebox.__jukeboxId;
this.origin=c||null;
this.settings={

};
for(var d in this.defaults)this.settings[d]=this.defaults[d];
if("[object Object]"===Object.prototype.toString.call(b))for(var j in b)this.settings[j]=b[j];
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

},j;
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
for(j in this.HTML5API)this[j]=this.HTML5API[j];
1<d.channels?!0===c.autoplay?this.context.autoplay=!0:void 0!==c.spritemap[c.autoplay]&&this.play(c.autoplay):1===d.channels&&void 0!==c.spritemap[c.autoplay]&&(this.backgroundMusic=c.spritemap[c.autoplay],this.backgroundMusic.started=Date.now?
Date.now():+new Date,this.play(c.autoplay));
1==d.channels&&!0!==c.canPlayBackground&&(window.addEventListener("pagehide",function(){
null!==b.isPlaying&&(b.pause(),b.__wasAutoPaused=!0)
}),window.addEventListener("pageshow",function(){
b.__wasAutoPaused&&(b.resume(),delete b._wasAutoPaused)
}))
}else if(!0===d.flashaudio){
for(j in this.FLASHAPI)this[j]=this.FLASHAPI[j];
d=["id=jukebox-flashstream-"+this.id,"autoplay="+c.autoplay,"file="+window.encodeURIComponent(this.resource)];
this.__initFlashContext(d);

!0===c.autoplay?this.play(0):c.spritemap[c.autoplay]&&this.play(c.autoplay)
}else throw"Your Browser does not support Flash Audio or HTML5 Audio.";

},__initFlashContext:function(b){
var c,d=this.settings.flashMediaElement,j,l={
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
l.movie=d+"?x="+(Date.now?Date.now():+new Date);
l.flashvars=b.join("&amp;
");
for(j in l)b=document.createElement("param"),b.setAttribute("name",j),b.setAttribute("value",l[j]),p.appendChild(b);
c.outerHTML=p.outerHTML;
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
for(j in l)c.setAttribute(j,l[j]);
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
var d=this.settings.spritemap,j;
if(void 0!==d[b])j=d[b].start;
else if("number"===typeof b){
j=b;
for(var l in d)if(j>=d[l].start&&j<=
d[l].end){
b=l;
break
}
}void 0!==j&&"[object Object]"===Object.prototype.toString.call(d[b])&&(this.isPlaying=this.settings.spritemap[b],this.context.play&&this.context.play(),this.wasReady=this.setCurrentTime(j))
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
d,j,l=0,p=c.length;
l<p;
l++)if(j=c[l].e,c[l].m.length&&"object"===typeof c[l].m)for(var y=0,r=c[l].m.length;
y<r;
y++)if(d=c[l].m[y],""!==b.canPlayType(d)){
this.codecs[j]=d;
break
}else this.codecs[j]||(this.codecs[j]=!1);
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
var j=this.__clones[d];
if(null===j.isPlaying&&j.origin===b)return j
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
var j=b[c],l=j.match(/\.([^\.]*)$/)[1];

if(l&&this.codecs[l])return j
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

},c=null,d=!0,j=!1;
if("undefined"!==typeof AudioContext)c=new AudioContext;
else if("undefined"!==typeof webkitAudioContext)c=new webkitAudioContext;
else if("undefined"!==typeof Audio){
d=!1;
try{
new Audio
}catch(l){
j=!0
}
}else d=!1,j=!0;
if(d){
var p="undefined"===typeof c.createGain?c.createGainNode():c.createGain();
p.gain.value=1;
p.connect(c.destination)
}var y=function(){
this._volume=1;
this._muted=!1;
this.usingWebAudio=d;
this.noAudio=j;
this._howls=[]
};
y.prototype={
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
!1===this._howls[c]._webAudio)for(var j=0;
j<this._howls[c]._audioNode.length;
j++)this._howls[c]._audioNode[j].muted=b
}
};
var r=new y,y=null;
if(!j)var y=new Audio,x={
mp3:!!y.canPlayType("audio/mpeg;
").replace(/^no$/,""),opus:!!y.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!y.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!y.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,""),m4a:!!(y.canPlayType("audio/x-m4a;
")||y.canPlayType("audio/aac;
")).replace(/^no$/,
""),mp4:!!(y.canPlayType("audio/x-mp4;
")||y.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!y.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,"")
};
var s=function(b){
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
r._howls.push(this);
this.load()
};
s.prototype={
load:function(){
var d=this,n=null;
if(!j){
for(var l=0;
l<d._urls.length;
l++){
var p,s;
if(d._format)p=d._format;
else if(s=d._urls[l].toLowerCase().split("?")[0],p=
(p=s.match(/.+\.([^?]+)(\?|$)/))&&2<=p.length?p:s.match(/data\:audio\/([^?]+);
/))p=p[1];
else{
d.on("loaderror");
return
}if(x[p]){
n=d._urls[l];
break
}
}if(n){
d._src=n;
if(d._webAudio){
var y=n;
if(y in b)d._duration=b[y].duration,z(d);
else{
var D=new XMLHttpRequest;
D.open("GET",y,!0);
D.responseType="arraybuffer";
D.onload=function(){
c.decodeAudioData(D.response,function(c){
c&&(b[y]=c,z(d,c))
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
}catch(Xa){
D.onerror()
}
}
}else{
var J=new Audio;
d._audioNode.push(J);
J.src=n;
J._pos=0;
J.preload="auto";
J.volume=r._muted?0:d._volume*r.volume();
b[n]=d;
var I=function(){
d._duration=Math.ceil(10*J.duration)/10;
0===Object.getOwnPropertyNames(d._sprite).length&&(d._sprite={
_default:[0,1E3*d._duration]
});
d._loaded||(d._loaded=!0,d.on("load"));
d._autoplay&&d.play();
J.removeEventListener("canplaythrough",I,!1)
};
J.addEventListener("canplaythrough",I,!1);
J.load()
}return d
}
}d.on("loaderror")
},
urls:function(b){
return b?(this.stop(),this._urls="string"===typeof b?[b]:b,this._loaded=!1,this.load(),this):this._urls
},play:function(d,j){
var l=this;
"function"===typeof d&&(j=d);
if(!d||"function"===typeof d)d="_default";
if(!l._loaded)return l.on("load",function(){
l.play(d,j)
}),l;
if(!l._sprite[d])return"function"===typeof j&&j(),l;
l._inactiveNode(function(p){
p._sprite=d;
var s=0<p._pos?p._pos:l._sprite[d][0]/1E3,x=l._sprite[d][1]/1E3-p._pos,z=!(!l._loop&&!l._sprite[d][2]),y="string"===typeof j?j:
Math.round(Date.now()*Math.random())+"",J,I={
id:y,sprite:d,loop:z
};
J=setTimeout(function(){
!l._webAudio&&z&&l.stop(I.id,I.timer).play(d,I.id);
l._webAudio&&!z&&(l._nodeById(I.id).paused=!0,l._nodeById(I.id)._pos=0);
!l._webAudio&&!z&&l.stop(I.id,I.timer);
l.on("end",y)
},1E3*x);
l._onendTimer.push(J);
I.timer=l._onendTimer[l._onendTimer.length-1];
if(l._webAudio){
J=l._sprite[d][0]/1E3;
var P=l._sprite[d][1]/1E3;
p.id=y;
p.paused=!1;
J=[z,J,P];
P=l._nodeById(y);
P.bufferSource=c.createBufferSource();
P.bufferSource.buffer=
b[l._src];
P.bufferSource.connect(P.panner);
P.bufferSource.loop=J[0];
J[0]&&(P.bufferSource.loopStart=J[1],P.bufferSource.loopEnd=J[1]+J[2]);
P.bufferSource.playbackRate.value=l._rate;
l._playStart=c.currentTime;
p.gain.value=l._volume;
"undefined"===typeof p.bufferSource.start?p.bufferSource.noteGrainOn(0,s,x):p.bufferSource.start(0,s,x)
}else if(4===p.readyState)p.id=y,p.currentTime=s,p.muted=r._muted,p.volume=l._volume*r.volume(),setTimeout(function(){
p.play()
},0);
else{
l._clearEndTimer(J);
var za=d,na=
j,sa=function(){
l.play(za,na);
p.removeEventListener("canplaythrough",sa,!1)
};
p.addEventListener("canplaythrough",sa,!1);
return l
}l.on("play");
"function"===typeof j&&j(y);
return l
});
return l
},pause:function(b,c){
var d=this;
if(!d._loaded)return d.on("play",function(){
d.pause(b)
}),d;
d._clearEndTimer(c||0);
var j=b?d._nodeById(b):d._activeNode();
if(j)if(j._pos=d.pos(null,b),d._webAudio){
if(!j.bufferSource||j.paused)return d;
j.paused=!0;
"undefined"===typeof j.bufferSource.stop?j.bufferSource.noteOff(0):
j.bufferSource.stop(0)
}else j.pause();
d.on("pause");
return d
},stop:function(b,c){
var d=this;
if(!d._loaded)return d.on("play",function(){
d.stop(b)
}),d;
d._clearEndTimer(c||0);
var j=b?d._nodeById(b):d._activeNode();
if(j)if(j._pos=0,d._webAudio){
if(!j.bufferSource||j.paused)return d;
j.paused=!0;
"undefined"===typeof j.bufferSource.stop?j.bufferSource.noteOff(0):j.bufferSource.stop(0)
}else j.pause(),j.currentTime=0;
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
var j=c?d._nodeById(c):d._activeNode();
j&&(d._webAudio?j.gain.value=b:j.volume=
b*r.volume());
return d
}return d._volume
},loop:function(b){
return"boolean"===typeof b?(this._loop=b,this):this._loop
},sprite:function(b){
return"object"===typeof b?(this._sprite=b,this):this._sprite
},pos:function(b,d){
var j=this;
if(!j._loaded)return j.on("load",function(){
j.pos(b)
}),"number"===typeof b?j:j._pos||0;
b=parseFloat(b);
var l=d?j._nodeById(d):j._activeNode();
if(l)return 0<=b?(j.pause(d),l._pos=b,j.play(l._sprite,d),j):j._webAudio?l._pos+(c.currentTime-j._playStart):l.currentTime;
if(0<=b)return j;

for(l=0;
l<j._audioNode.length;
l++)if(j._audioNode[l].paused&&4===j._audioNode[l].readyState)return j._webAudio?j._audioNode[l]._pos:j._audioNode[l].currentTime
},pos3d:function(b,c,d,j){
var l=this;
c="undefined"===typeof c||!c?0:c;
d="undefined"===typeof d||!d?-0.5:d;
if(!l._loaded)return l.on("play",function(){
l.pos3d(b,c,d,j)
}),l;
if(0<=b||0>b){
if(l._webAudio){
var r=j?l._nodeById(j):l._activeNode();
r&&(l._pos3d=[b,c,d],r.panner.setPosition(b,c,d))
}
}else return l._pos3d;
return l
},fade:function(b,c,d,
j,l){
var r=this,p=Math.abs(b-c),s=b>c?"down":"up",p=p/0.01,x=d/p;
if(!r._loaded)return r.on("load",function(){
r.fade(b,c,d,j,l)
}),r;
r.volume(b,l);
for(var z=1;
z<=p;
z++)(function(){
var b=Math.round(1E3*(r._volume+("up"===s?0.01:-0.01)*z))/1E3;
setTimeout(function(){
r.volume(b,l);
b===c&&j&&j()
},x*z)
})()
},fadeIn:function(b,c,d){
return this.volume(0).play().fade(0,b,c,d)
},fadeOut:function(b,c,d,j){
var l=this;
return l.fade(l._volume,b,c,function(){
d&&d();
l.pause(j);
l.on("end")
},j)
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
var j;
this._webAudio?(j=this._setupAudioNode(),
b(j)):(this.load(),j=this._audioNode[this._audioNode.length-1],j.addEventListener("loadedmetadata",function(){
b(j)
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
else for(var j=0;
j<d.length;
j++)c?
d[j].call(this,c):d[j].call(this);
return this
},off:function(b,c){
for(var d=this["_on"+b],j=c.toString(),l=0;
l<d.length;
l++)if(j===d[l].toString()){
d.splice(l,1);
break
}return this
},unload:function(){
for(var c=this._audioNode,d=0;
d<this._audioNode.length;
d++)c[d].paused||this.stop(c[d].id),this._webAudio?c[d].disconnect(0):c[d].src="";
c=r._howls.indexOf(this);
null!==c&&0<=c&&r._howls.splice(c,1);
delete b[this._src]
}
};
if(d)var z=function(b,c){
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
Howler:r,Howl:s
}
});
"undefined"!==typeof exports&&(exports.Howler=r,exports.Howl=s);
window.Howler=r;
window.Howl=s
})();

(function(b){
Number.prototype.map=function(b,c,d,j){
return d+(j-d)*((this-b)/(c-b))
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
var c=Array.prototype.slice.call(arguments,1),d=this,j=function(){

},m=function(){
return d.apply(this instanceof j&&b?
this:b,c.concat(Array.prototype.slice.call(arguments)))
};
j.prototype=this.prototype;
m.prototype=new j;
return m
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
if(b instanceof Array)for(var c=[],d=0,j=b.length;
d<j;
d++)c[d]=ig.copy(b[d]);
else for(d in c={

},b)c[d]=ig.copy(b[d]);
return c
},merge:function(b,c){
for(var d in c){
var j=c[d];
if("object"!=typeof j||j instanceof HTMLElement||j instanceof ig.Class||null===j)b[d]=j;
else{
if(!b[d]||"object"!=typeof b[d])b[d]=j instanceof Array?[]:{

};
ig.merge(b[d],j)
}
}return b
},ksort:function(b){
if(!b||"object"!=typeof b)return[];
var c=[],d=[],j;
for(j in b)c.push(j);

c.sort();
for(j=0;
j<c.length;
j++)d.push(b[c[j]]);
return d
},setVendorAttribute:function(b,c,d){
var j=c.charAt(0).toUpperCase()+c.substr(1);
b[c]=b["ms"+j]=b["moz"+j]=b["webkit"+j]=b["o"+j]=d
},getVendorAttribute:function(b,c){
var d=c.charAt(0).toUpperCase()+c.substr(1);
return b[c]||b["ms"+d]||b["moz"+d]||b["webkit"+d]||b["o"+d]
},normalizeVendorAttribute:function(b,c){
var d=ig.getVendorAttribute(b,c);
!b[c]&&d&&(b[c]=d)
},getImagePixels:function(b,c,d,j,m){
var l=ig.$new("canvas");
l.width=b.width;
l.height=
b.height;
var p=l.getContext("2d");
ig.System.SCALE.CRISP(l,p);
var y=ig.getVendorAttribute(p,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(p,"getImageDataHD");
var L=b.width/y,K=b.height/y;
l.width=Math.ceil(L);
l.height=Math.ceil(K);
p.drawImage(b,0,0,L,K);
return 1===y?p.getImageData(c,d,j,m):p.getImageDataHD(c,d,j,m)
},module:function(b){
if(ig._current)throw"Module '"+ig._current.name+"' defines nothing";
if(ig.modules[b]&&ig.modules[b].body)throw"Module '"+b+"' is already defined";
ig._current=
{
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
},log:function(){

},assert:function(){

},show:function(){

},mark:function(){

},_loadScript:function(b,c){
ig.modules[b]={
name:b,requires:[],
loaded:!1,body:null
};
ig._waitForOnload++;
var d=ig.prefix+ig.lib+b.replace(/\./g,"/")+".js"+ig.nocache,j=ig.$new("script");
j.type="text/javascript";
j.src=d;
j.onload=function(){
ig._waitForOnload--;
ig._execModules()
};
j.onerror=function(){
throw"Failed to load module "+b+" at "+d+" required from "+c;

};
ig.$("head")[0].appendChild(j)
},_execModules:function(){
for(var b=!1,c=0;
c<ig._loadQueue.length;
c++){
for(var d=ig._loadQueue[c],j=!0,m=0;
m<d.requires.length;
m++){
var l=d.requires[m];
ig.modules[l]?ig.modules[l].loaded||
(j=!1):(j=!1,ig._loadScript(l,d.name))
}j&&d.body&&(ig._loadQueue.splice(c,1),d.loaded=!0,d.body(),b=!0,c--)
}if(b)ig._execModules();
else if(!ig.baked&&0==ig._waitForOnload&&0!=ig._loadQueue.length){
b=[];
for(c=0;
c<ig._loadQueue.length;
c++){
j=[];
l=ig._loadQueue[c].requires;
for(m=0;
m<l.length;
m++)d=ig.modules[l[m]],(!d||!d.loaded)&&j.push(l[m]);
b.push(ig._loadQueue[c].name+" (requires: "+j.join(", ")+")")
}throw"Unresolved (or circular?) dependencies. Most likely there's a name/path mismatch for one of the listed modules or a previous syntax error prevents a module from loading:\n"+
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
ig.ua.winPhone=/Windows Phone/i.test(navigator.userAgent);
ig.ua.is_uiwebview=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(navigator.userAgent);
ig.ua.is_safari_or_uiwebview=/(iPhone|iPod|iPad).*AppleWebKit/i.test(navigator.userAgent);
ig.ua.iOS=ig.ua.iPhone||ig.ua.iPad;
ig.ua.iOS6_tag=/OS 6_/i.test(navigator.userAgent);
ig.ua.iOS6=(ig.ua.iPhone||ig.ua.iPad)&&
ig.ua.iOS6_tag;
ig.ua.iOSgt5=ig.ua.iOS&&5<parseInt(navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/)[1]);
ig.ua.HTCONE=/HTC_One/i.test(navigator.userAgent);
ig.ua.winPhone=/Windows Phone/i.test(navigator.userAgent);
ig.ua.Kindle=/Silk/i.test(navigator.userAgent);
ig.ua.touchDevice="ontouchstart"in b||b.navigator.msMaxTouchPoints;
ig.ua.mobile=ig.ua.iOS||ig.ua.android||ig.ua.iOS6||ig.ua.winPhone||ig.ua.Kindle||/mobile/i.test(navigator.userAgent)
},_initDOMReady:function(){
ig.modules["dom.ready"]?ig._execModules():
(ig._boot(),ig.modules["dom.ready"]={
requires:[],loaded:!1,body:null
},ig._waitForOnload++,"complete"===document.readyState?ig._DOMReady():(document.addEventListener("DOMContentLoaded",ig._DOMReady,!1),b.addEventListener("load",ig._DOMReady,!1)))
}
};
ig.normalizeVendorAttribute(b,"requestAnimationFrame");
if(b.requestAnimationFrame){
var c=1,d={

};
b.ig.setAnimation=function(j,l){
var p=c++;
d[p]=!0;
var y=function(){
d[p]&&(b.requestAnimationFrame(y,l),j())
};
b.requestAnimationFrame(y,l);
return p
};
b.ig.clearAnimation=
function(b){
delete d[b]
}
}else b.ig.setAnimation=function(c){
return b.setInterval(c,1E3/60)
},b.ig.clearAnimation=function(c){
b.clearInterval(c)
};
var j=!1,l=/xyz/.test(function(){
xyz
})?/\bparent\b/:/.*/,p=0;
b.ig.Class=function(){

};
var y=function(b){
var c=this.prototype,d={

},j;
for(j in b)"function"==typeof b[j]&&"function"==typeof c[j]&&l.test(b[j])?(d[j]=c[j],c[j]=function(b,c){
return function(){
var j=this.parent;
this.parent=d[b];
var l=c.apply(this,arguments);
this.parent=j;
return l
}
}(j,b[j])):c[j]=
b[j]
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
}var s=this.prototype;
j=!0;
var z=new this;
j=!1;
for(var m in c)z[m]="function"==typeof c[m]&&"function"==typeof s[m]&&l.test(c[m])?function(b,c){
return function(){
var d=this.parent;
this.parent=s[b];
var j=c.apply(this,arguments);
this.parent=
d;
return j
}
}(m,c[m]):c[m];
d.prototype=z;
d.prototype.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=y;
d.classId=z.classId=++p;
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
this.height),d=this.width*b,j=this.height*b,l=ig.$new("canvas");
l.width=d;
l.height=j;
for(var p=l.getContext("2d"),y=p.getImageData(0,0,d,j),r=0;
r<j;
r++)for(var x=0;
x<d;
x++){
var s=4*(Math.floor(r/b)*this.width+Math.floor(x/b)),z=4*(r*d+x);
y.data[z]=c.data[s];
y.data[z+1]=c.data[s+1];
y.data[z+2]=c.data[s+2];
y.data[z+3]=c.data[s+3]
}p.putImageData(y,0,0);
this.data=l
},draw:function(b,c,d,j,l,p){
if(this.loaded){
var y=ig.system.scale;
l=(l?l:this.width)*y;
p=(p?p:this.height)*y;
ig.system.context.drawImage(this.data,
d?d*y:0,j?j*y:0,l,p,ig.system.getDrawPos(b),ig.system.getDrawPos(c),l,p);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,j,l,p,y){
l=l?l:j;
if(this.loaded&&!(j>this.width||l>this.height)){
var r=ig.system.scale,x=Math.floor(j*r),s=Math.floor(l*r),z=p?-1:1,m=y?-1:1;
if(p||y)ig.system.context.save(),ig.system.context.scale(z,m);
ig.system.context.drawImage(this.data,Math.floor(d*j)%this.width*r,Math.floor(d*j/this.width)*l*r,x,s,ig.system.getDrawPos(b)*z-(p?x:0),ig.system.getDrawPos(c)*m-(y?s:0),x,s);
(p||
y)&&ig.system.context.restore();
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
},draw:function(b,c,d,j){
"string"!=typeof b&&(b=b.toString());
if(-1!==b.indexOf("\n")){
b=b.split("\n");
for(var l=this.height+this.lineSpacing,p=0;
p<b.length;
p++)this.draw(b[p],c,d+p*l,j)
}else{
if(j==ig.Font.ALIGN.RIGHT||j==ig.Font.ALIGN.CENTER)p=this._widthForLine(b),c-=j==ig.Font.ALIGN.CENTER?p/2:p;
1!==this.alpha&&(ig.system.context.globalAlpha=this.alpha);
for(p=0;
p<b.length;
p++)j=b.charCodeAt(p),
c+=this._drawChar(j-this.firstChar,c,d);
1!==this.alpha&&(ig.system.context.globalAlpha=1);
ig.Image.drawCount+=b.length
}
},_drawChar:function(b,c,d){
if(!this.loaded||0>b||b>=this.indices.length)return 0;
var j=ig.system.scale,l=this.widthMap[b]*j,p=(this.height-2)*j;
ig.system.context.drawImage(this.data,this.indices[b]*j,0,l,p,ig.system.getDrawPos(c),ig.system.getDrawPos(d),l,p);
return this.widthMap[b]+this.letterSpacing
},_loadMetrics:function(b){
this.height=b.height-1;
this.widthMap=[];
this.indices=
[];
for(var c=ig.getImagePixels(b,0,b.height-1,b.width,1),d=0,j=0,l=0;
l<b.width;
l++){
var p=4*l+3;
127<c.data[p]?j++:128>c.data[p]&&j&&(this.widthMap.push(j),this.indices.push(l-j),d++,j=0)
}this.widthMap.push(j);
this.indices.push(l-j)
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
var j=ig.prefix+b.replace(/[^\.]+$/,this.format.ext)+ig.nocache;
if(this.clips[b]){
if(c&&this.clips[b].length<ig.Sound.channels)for(c=this.clips[b].length;
c<
ig.Sound.channels;
c++){
var l=new Audio(j);
l.load();
this.clips[b].push(l)
}return this.clips[b][0]
}var p=new Audio(j);
d&&(p.addEventListener("canplaythrough",function r(c){
p.removeEventListener("canplaythrough",r,!1);
d(b,!0,c)
},!1),p.addEventListener("error",function(c){
d(b,!1,c)
},!1));
p.preload="auto";
p.load();
this.clips[b]=[p];
if(c)for(c=1;
c<ig.Sound.channels;
c++)l=new Audio(j),l.load(),this.clips[b].push(l);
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
fps:30,width:320,height:240,realWidth:320,realHeight:240,scale:1,tick:0,animationId:0,newGameClass:null,running:!1,delegate:null,clock:null,canvas:null,context:null,init:function(b,c,d,j,l){
this.fps=c;
this.clock=new ig.Timer;
this.canvas=ig.$(b);
this.resize(d,j,l);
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
var d=ig.$(b),j=this;
d.addEventListener("touchstart",function(b){
j.touchStart(b,c)
},!1);
d.addEventListener("touchend",function(b){
j.touchEnd(b,c)
},!1);
d.addEventListener("MSPointerDown",function(b){
j.touchStart(b,c)
},!1);
d.addEventListener("MSPointerUp",function(b){
j.touchEnd(b,c)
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
name:"chop",path:"media/audio/game/chop"
},{
name:"click",path:"media/audio/game/click"
},{
name:"crack",path:"media/audio/game/crack"
}],debug:!1,init:function(){
ig.ua.mobile?(this.initSfx(),this.setupJukebox()):(this.initSfx(),this.setupDesktopMusic());
this.setupWindowHandler()
},allVoSoundLoaded:function(){
if(this.voSoundLoaded.length>=this.voSoundsToLoad.length){
this.debug&&console.log("Vo ready");
for(index=0;
index<this.voSoundLoaded.length;
index++)this.voSoundLoaded[index].on("end",function(b){
b.isPlaying=
!1;
this.soundBuffer.pop()
}.bind(this,this.voSoundLoaded[index])),this.voSoundLoaded[index].on("play",function(b){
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
this.bgmPlaying||(this.bgmStarted=!0,ig.ua.mobile?this.pausePosition?
this.jukebox.player.resume(this.pausePosition):this.jukebox.player.play(this.jukebox.player.settings.spritemap.music.start,!0):ig.music.play(),this._unMuteBackgroundMusic(),this.bgmPlaying=!0)
},playSound:function(b){
if((b=this[b])&&(!this.forceMuted||!this.muted)&&!b.isPlaying)this.soundBuffer.push(b),b.play()
},stopAllAndPlaySound:function(b){
this.stopAllSounds();
this.playSound(b)
},stopAllSounds:function(){
for(index=0;
index<this.soundBuffer.length;
index++)this.soundBuffer[index].isPlaying=!1,this.soundBuffer.splice(0,
1)[0].stop()
},addSound:function(b,c,d){
var j=c+this.formats.ogg;
c+=this.formats.mp3;
this.SOUNDID[b]=b;
this[b]=d?new Howl({
urls:[j,c],onload:d
}):new Howl({
urls:[j,c]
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
ig.ua.mobile?(this.stopBackgroundMusic(),
this.jukebox.player.setVolume(0)):ig.music.volume=0;
this.debug&&console.log("BGM muted")
},_unMuteBackgroundMusic:function(){
this.bgmStarted&&(ig.ua.mobile?(this.pausePosition?this.jukebox.player.resume(this.pausePosition):this.jukebox.player.play(this.jukebox.player.settings.spritemap.music.start,!0),this.jukebox.player.setVolume(1)):ig.music.volume=1,this.debug&&console.log("BGM can play"))
},focusBlurMute:function(){
this.forceMuted||(this.mute(),ig.global.offFocus=!0)
},focusBlurUnmute:function(){
this.forceMuted||
(this.unmute(),ig.global.offFocus=!1)
},setForceMuted:function(b){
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
ig.soundHandler&&
ig.soundHandler.focusBlurMute()
})):(window.onfocus=function(){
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
for(index=
0;
index<this.voSoundsToLoad.length;
index++){
var b=function(b){
this.voSoundLoaded.push(this[b])
}.bind(this,this.voSoundsToLoad[index].name);
this.addSound(this.voSoundsToLoad[index].name,this.voSoundsToLoad[index].path,b)
}
},setupDesktopMusic:function(){
ig.music.add("media/audio/background.*","background")
},setupJukebox:function(){
ig.ua.mobile&&(this.jukebox=new ig.Jukebox,this.pausePosition=this.jukebox.player.settings.spritemap.music.start)
},forceLoopBGM:function(){
this.bgmStarted&&this.bgmPlaying&&
!this.muted&&!this.forceMuted&&this.jukebox&&this.jukebox.player&&(0<=this.jukebox.player.getCurrentTime()?this.jukebox.player.settings.spritemap.music&&this.jukebox.player.settings.spritemap.music.loop?this.jukebox.player.getCurrentTime()>this.jukebox.player.settings.spritemap.music.end&&this.jukebox.player.resume(this.jukebox.player.settings.spritemap.music.start):this.jukebox.player.isPlaying&&this.jukebox.player.isPlaying.loop?this.jukebox.player.getCurrentTime()>this.jukebox.player.isPlaying.end&&
this.jukebox.player.resume(this.jukebox.player.isPlaying.start):this.jukebox.player.backgroundMusic&&this.jukebox.player.backgroundMusic.loop&&this.jukebox.player.getCurrentTime()>this.jukebox.player.backgroundMusic.end&&this.jukebox.player.resume(this.jukebox.player.backgroundMusic.start):this.pausePosition?this.jukebox.player.setCurrentTime(this.pausePosition):this.jukebox.player.setCurrentTime(this.jukebox.player.settings.spritemap.music.start))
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
ig.main=function(b,c,d,j,l,p,y){
ig.system=new ig.System(b,d,j,l,p||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
ig.soundHandler=new ig.SoundHandler;
(new (y||ig.Loader)(c,ig.resources)).load()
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
},frame:0,tile:0,loopCount:0,alpha:1,angle:0,init:function(b,c,d,j){
this.sheet=b;
this.pivot={
x:b.width/2,y:b.height/2
};
this.timer=new ig.Timer;
this.frameTime=c;
this.sequence=d;

this.stop=!!j;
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
var j=this.constructor.prototype;
this.pos.x=b;
this.pos.y=c;
this.last.x=b;
this.last.y=c;
this.vel.x=j.vel.x;
this.vel.y=j.vel.y;
this.accel.x=j.accel.x;
this.accel.y=j.accel.y;
this.health=j.health;
this._killed=j._killed;
this.standing=j.standing;
this.type=j.type;
this.checkAgainst=j.checkAgainst;
this.collides=j.collides;
ig.merge(this,d)
},addAnim:function(b,c,d,j){
if(!this.animSheet)throw"No animSheet to add the animation "+
b+" to.";
c=new ig.Animation(this.animSheet,c,d,j);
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
},getNewVelocity:function(b,c,d,j){
return c?(b+c*ig.system.tick).limit(-j,j):d?(c=d*ig.system.tick,0<b-c?b-c:0>b+c?b+c:0):b.limit(-j,j)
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
var j=b.pos.x+b.size.x-c.pos.x;
d?(d.vel.x=-d.vel.x*d.bounciness+(b===d?c:b).vel.x,c=ig.game.collisionMap.trace(d.pos.x,d.pos.y,d==b?-j:j,0,d.size.x,d.size.y),d.pos.x=c.pos.x):(d=(b.vel.x-c.vel.x)/2,b.vel.x=-d,c.vel.x=d,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,-j/2,0,b.size.x,b.size.y),b.pos.x=Math.floor(d.pos.x),b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,j/2,0,c.size.x,c.size.y),c.pos.x=Math.ceil(b.pos.x))
};

ig.Entity.seperateOnYAxis=function(b,c,d){
var j=b.pos.y+b.size.y-c.pos.y;
if(d){
c=b===d?c:b;
d.vel.y=-d.vel.y*d.bounciness+c.vel.y;
var l=0;
d==b&&Math.abs(d.vel.y-c.vel.y)<d.minBounceVelocity&&(d.standing=!0,l=c.vel.x*ig.system.tick);
b=ig.game.collisionMap.trace(d.pos.x,d.pos.y,l,d==b?-j:j,d.size.x,d.size.y);
d.pos.y=b.pos.y;
d.pos.x=b.pos.x
}else ig.game.gravity&&(c.standing||0<b.vel.y)?(d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,0,-(b.pos.y+b.size.y-c.pos.y),b.size.x,b.size.y),b.pos.y=d.pos.y,0<b.bounciness&&
b.vel.y>b.minBounceVelocity?b.vel.y*=-b.bounciness:(b.standing=!0,b.vel.y=0)):(d=(b.vel.y-c.vel.y)/2,b.vel.y=-d,c.vel.y=d,l=c.vel.x*ig.system.tick,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,l,-j/2,b.size.x,b.size.y),b.pos.y=d.pos.y,b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,0,j/2,c.size.x,c.size.y),c.pos.y=b.pos.y)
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
var d=Math.floor(b/this.tilesize),j=Math.floor(c/this.tilesize);
return 0<=d&&d<this.width&&0<=j&&j<this.height?this.data[j][d]:0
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
lastSlope:1,tiledef:null,init:function(b,c,l){
this.parent(b,c);
this.tiledef=l||ig.CollisionMap.defaultTileDef;
for(var p in this.tiledef)p|0>this.lastSlope&&(this.lastSlope=p|0)
},trace:function(b,c,l,p,y,r){
var x={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},s=Math.ceil(Math.max(Math.abs(l),Math.abs(p))/this.tilesize);
if(1<s)for(var z=l/s,m=p/s,n=0;
n<s&&(z||m)&&!(this._traceStep(x,
b,c,z,m,y,r,l,p,n),b=x.pos.x,c=x.pos.y,x.collision.x&&(l=z=0),x.collision.y&&(p=m=0),x.collision.slope);
n++);
else this._traceStep(x,b,c,l,p,y,r,l,p,0);
return x
},_traceStep:function(b,c,l,p,y,r,x,s,z,m){
b.pos.x+=p;
b.pos.y+=y;
var n=0;
if(p){
var t=0<p?r:0,C=0>p?this.tilesize:0,n=Math.max(Math.floor(l/this.tilesize),0),L=Math.min(Math.ceil((l+x)/this.tilesize),this.height);
p=Math.floor((b.pos.x+t)/this.tilesize);
var K=Math.floor((c+t)/this.tilesize);
if(0<m||p==K||0>K||K>=this.width)K=-1;
if(0<=p&&p<this.width)for(var D=
n;
D<L&&!(-1!=K&&(n=this.data[D][K],1<n&&n<=this.lastSlope&&this._checkTileDef(b,n,c,l,s,z,r,x,K,D)));
D++)if(n=this.data[D][p],1==n||n>this.lastSlope||1<n&&this._checkTileDef(b,n,c,l,s,z,r,x,p,D)){
if(1<n&&n<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=n;
c=b.pos.x=p*this.tilesize-t+C;
s=0;
break
}
}if(y){
t=0<y?x:0;
y=0>y?this.tilesize:0;
n=Math.max(Math.floor(b.pos.x/this.tilesize),0);
C=Math.min(Math.ceil((b.pos.x+r)/this.tilesize),this.width);
D=Math.floor((b.pos.y+t)/this.tilesize);

L=Math.floor((l+t)/this.tilesize);
if(0<m||D==L||0>L||L>=this.height)L=-1;
if(0<=D&&D<this.height)for(p=n;
p<C&&!(-1!=L&&(n=this.data[L][p],1<n&&n<=this.lastSlope&&this._checkTileDef(b,n,c,l,s,z,r,x,p,L)));
p++)if(n=this.data[D][p],1==n||n>this.lastSlope||1<n&&this._checkTileDef(b,n,c,l,s,z,r,x,p,D)){
if(1<n&&n<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=n;
b.pos.y=D*this.tilesize-t+y;
break
}
}
},_checkTileDef:function(b,c,l,p,y,r,x,s,z,m){
var n=this.tiledef[c];
if(!n)return!1;
c=(n[2]-
n[0])*this.tilesize;
var t=(n[3]-n[1])*this.tilesize,C=n[4];
x=l+y+(0>t?x:0)-(z+n[0])*this.tilesize;
s=p+r+(0<c?s:0)-(m+n[1])*this.tilesize;
if(0<c*s-t*x){
if(0>y*-t+r*c)return C;
z=Math.sqrt(c*c+t*t);
m=t/z;
z=-c/z;
var L=x*m+s*z,n=m*L,L=z*L;
if(n*n+L*L>=y*y+r*r)return C||0.5>c*(s-r)-t*(x-y);
b.pos.x=l+y-n;
b.pos.y=p+r-L;
b.collision.slope={
x:c,y:t,nx:m,ny:z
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
trace:function(b,c,l,p){
return{
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b+l,y:c+p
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
var d=Math.ceil(b/this.chunkSize),j=Math.ceil(c/this.chunkSize);
this.preRenderedChunks=[];
for(var l=0;
l<j;
l++){
this.preRenderedChunks[l]=[];
for(var p=0;
p<d;
p++)this.preRenderedChunks[l][p]=this.preRenderChunk(p,l,p==d-1?b-p*this.chunkSize:this.chunkSize,l==j-1?
c-l*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,c,d,j){
var l=d/this.tilesize/ig.system.scale+1,p=j/this.tilesize/ig.system.scale+1,y=b*this.chunkSize/ig.system.scale%this.tilesize,r=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var x=ig.$new("canvas");
x.width=d;
x.height=j;
x.retinaResolutionEnabled=!1;
j=x.getContext("2d");
ig.System.scaleMode(x,j);
d=ig.system.context;

ig.system.context=j;
for(j=0;
j<l;
j++)for(var s=0;
s<p;
s++)if(j+b<this.width&&s+c<this.height){
var z=this.data[s+c][j+b];
z&&this.tiles.drawTile(j*this.tilesize-y,s*this.tilesize-r,z-1,this.tilesize)
}ig.system.context=d;
return x
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
if(this.repeat)var d=
this.width*this.tilesize*ig.system.scale,b=(b%d+d)%d,d=this.height*this.tilesize*ig.system.scale,c=(c%d+d)%d;
var d=Math.max(Math.floor(b/this.chunkSize),0),j=Math.max(Math.floor(c/this.chunkSize),0),l=Math.ceil((b+ig.system.realWidth)/this.chunkSize),p=Math.ceil((c+ig.system.realHeight)/this.chunkSize),y=this.preRenderedChunks[0].length,r=this.preRenderedChunks.length;
this.repeat||(l=Math.min(l,y),p=Math.min(p,r));
for(var x=0;
j<p;
j++){
for(var s=0,z=d;
z<l;
z++){
var m=this.preRenderedChunks[j%r][z%y],
n=-b+z*this.chunkSize-s,t=-c+j*this.chunkSize-x;
ig.system.context.drawImage(m,n,t);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle="#f0f",ig.system.context.strokeRect(n,t,this.chunkSize,this.chunkSize));
this.repeat&&m.width<this.chunkSize&&n+m.width<ig.system.realWidth&&(s+=this.chunkSize-m.width,l++)
}this.repeat&&m.height<this.chunkSize&&t+m.height<ig.system.realHeight&&(x+=this.chunkSize-m.height,p++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),
j=(this.scroll.y/this.tilesize).toInt(),l=this.scroll.x%this.tilesize,p=this.scroll.y%this.tilesize,y=-l-this.tilesize,l=ig.system.width+this.tilesize-l,r=ig.system.height+this.tilesize-p,x=-1,p=-p-this.tilesize;
p<r;
x++,p+=this.tilesize){
var s=x+j;
if(s>=this.height||0>s){
if(!this.repeat)continue;
s=(s%this.height+this.height)%this.height
}for(var z=-1,m=y;
m<l;
z++,m+=this.tilesize){
b=z+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=(b%this.width+this.width)%this.width
}if(b=this.data[s][b])(c=this.anims[b-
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
var j=new ig.BackgroundMap(d.tilesize,d.data,d.tilesetName);
j.anims=this.backgroundAnims[d.tilesetName]||
{

};
j.repeat=d.repeat;
j.distance=d.distance;
j.foreground=!!d.foreground;
j.preRender=!!d.preRender;
j.name=d.name;
this.backgroundMaps.push(j)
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
var j=this.entities[d];
j instanceof b&&!j._killed&&c.push(j)
}return c
},spawnEntity:function(b,c,d,j){
var l="string"===typeof b?ig.global[b]:b;
if(!l)throw"Can't spawn entity of type "+b;
b=new l(c,d,j||{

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
if(!(d.type==ig.Entity.TYPE.NONE&&d.checkAgainst==ig.Entity.TYPE.NONE&&d.collides==ig.Entity.COLLIDES.NEVER))for(var j=
{

},l=Math.floor(d.pos.y/this.cellSize),p=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,y=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,r=Math.floor(d.pos.x/this.cellSize);
r<p;
r++)for(var x=l;
x<y;
x++)if(b[r])if(b[r][x]){
for(var s=b[r][x],z=0;
z<s.length;
z++)d.touches(s[z])&&!j[s[z].id]&&(j[s[z].id]=!0,ig.Entity.checkPair(d,s[z]));
s.push(d)
}else b[r][x]=[d];
else b[r]={

},b[r][x]=[d]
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
splashDesktop:new ig.Image("media/graphics/splash/desktop/cover.jpg"),splashMobile:new ig.Image("media/graphics/splash/mobile/cover.jpg"),splashLoadingFrame:new ig.Image("media/graphics/game/load-frame.png"),splashLoadingBar:new ig.Image("media/graphics/game/load-bar.png"),loadingBarPos:{
x:57,y:480
},init:function(b,c){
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
this.splashDesktop.draw(0,0);
this.splashLoadingFrame.draw(ig.system.width/2-95,520);
ig.system.context.fillStyle="#ff0000";
ig.system.context.fillRect(ig.system.width/2-95.5+15,522,187*this._drawStatus,23.2)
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
ig.Tween=function(b,c,d,j){
var l={

},p={

},y={

},r=0,x=!1,s=!1,z=!1;
this.duration=d;
this.paused=
this.complete=!1;
this.easing=ig.Tween.Easing.Linear.EaseNone;
this.onComplete=!1;
this.loop=this.delay=0;
this.loopCount=-1;
ig.merge(this,j);
this.loopNum=this.loopCount;
this.chain=function(b){
z=b
};
this.initEnd=function(b,c,d){
if("object"!==typeof c[b])d[b]=c[b];
else for(subprop in c[b])d[b]||(d[b]={

}),this.initEnd(subprop,c[b],d[b])
};
this.initStart=function(b,c,d,j){
if("object"!==typeof d[b])"undefined"!==typeof c[b]&&(j[b]=d[b]);
else for(subprop in d[b])j[b]||(j[b]={

}),"undefined"!==typeof c[b]&&this.initStart(subprop,
c[b],d[b],j[b])
};
this.start=function(){
this.paused=this.complete=!1;
this.loopNum=this.loopCount;
r=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
s=!0;
x=new ig.Timer;
for(var d in c)this.initEnd(d,c,p);
for(d in p)this.initStart(d,p,b,l),this.initDelta(d,y,b,p)
};
this.initDelta=function(b,c,d,j){
if("object"!==typeof j[b])c[b]=j[b]-d[b];
else for(subprop in j[b])c[b]||(c[b]={

}),this.initDelta(subprop,c[b],d[b],j[b])
};
this.propUpdate=function(b,c,d,j,l){
if("object"!==typeof d[b])c[b]="undefined"!=typeof d[b]?
d[b]+j[b]*l:c[b];
else for(subprop in d[b])this.propUpdate(subprop,c[b],d[b],j[b],l)
};
this.propSet=function(b,c,d){
if("object"!==typeof c[b])d[b]=c[b];
else for(subprop in c[b])d[b]||(d[b]={

}),this.propSet(subprop,c[b],d[b])
};
this.update=function(){
if(!s)return!1;
if(this.delay){
if(x.delta()<this.delay)return;
this.delay=0;
x.reset()
}if(this.paused||this.complete)return!1;
var c=(x.delta()+r)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in y)this.propUpdate(property,b,l,y,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
z&&z.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in l)this.propSet(property,l,b);
r=0;
x.reset();
-1!=this.loopNum&&this.loopNum--
}else if(this.loop==ig.Tween.Loop.Reverse){
c={

};
d={

};
ig.merge(c,p);
ig.merge(d,l);
ig.merge(l,c);
ig.merge(p,d);
for(property in p)this.initDelta(property,y,b,p);
r=0;
x.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
r+=x.delta()
};
this.resume=function(){
this.paused=
!1;
x.reset()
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
var c,d=0.1,j=0.4;
if(0==b)return 0;
if(1==b)return 1;
j||(j=0.3);
!d||1>d?(d=1,c=j/4):c=j/(2*Math.PI)*Math.asin(1/d);
return-(d*Math.pow(2,10*(b-=1))*Math.sin(2*(b-c)*Math.PI/j))
};
ig.Tween.Easing.Elastic.EaseOut=function(b){
var c,d=0.1,j=0.4;
if(0==b)return 0;
if(1==b)return 1;
j||(j=0.3);
!d||1>d?(d=1,c=j/4):c=j/(2*Math.PI)*Math.asin(1/d);
return d*Math.pow(2,-10*b)*Math.sin(2*(b-c)*Math.PI/j)+1
};
ig.Tween.Easing.Elastic.EaseInOut=function(b){
var c,d=0.1,j=0.4;
if(0==b)return 0;
if(1==b)return 1;

j||(j=0.3);
!d||1>d?(d=1,c=j/4):c=j/(2*Math.PI)*Math.asin(1/d);
return 1>(b*=2)?-0.5*d*Math.pow(2,10*(b-=1))*Math.sin(2*(b-c)*Math.PI/j):0.5*d*Math.pow(2,-10*(b-=1))*Math.sin(2*(b-c)*Math.PI/j)+1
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
start:0,end:22.9,loop:!0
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
},splash:new ig.Image("branding/splash1.png"),init:function(b,c,d){
this.parent(b,c,d);
320>=ig.system.width?(this.size.x=320,this.size.y=200):(this.size.x=480,this.size.y=240);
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
this.checkClickableLayer("branding-splash",_SETTINGS.Branding.Logo.Link,_SETTINGS.Branding.Logo.NewWindow)
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==
b)return!0;
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,j){
var l=ig.$new("div");
l.id=b;
document.body.appendChild(l);
$("#"+l.id).css("float","left");
$("#"+l.id).css("position","absolute");
if(ig.ua.mobile){
var p=window.innerHeight/mobileHeight,y=window.innerWidth/
mobileWidth;
$("#"+l.id).css("left",this.pos.x*y);
$("#"+l.id).css("top",this.pos.y*p);
$("#"+l.id).css("width",this.size.x*y);
$("#"+l.id).css("height",this.size.y*p)
}else p=w/2-destW/2,y=h/2-destH/2,console.log(p,y),$("#"+l.id).css("left",p+this.pos.x*multiplier),$("#"+l.id).css("top",y+this.pos.y*multiplier),$("#"+l.id).css("width",this.size.x*multiplier),$("#"+l.id).css("height",this.size.y*multiplier);
j?$("#"+l.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+
d+"'></a>"):$("#"+l.id).html("<a href='"+c+"'><img style='width:100%;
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
ig.system.context.fillStyle=
"#000";
ig.system.context.font="12px Arial";
320>=ig.system.width?ig.system.context.this.parent();
this.splash&&ig.system.context.drawImage(this.splash.data,0,0,this.splash.data.width,this.splash.data.height,this.pos.x,this.pos.y,this.size.x,this.size.y)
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
}catch(j){
console.log(j)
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
},createClickableOutboundLayer:function(b,c,d,j){
var l=ig.$new("div");
l.id=b;
document.body.appendChild(l);
$("#"+l.id).css("float","left");
$("#"+l.id).css("position","absolute");
if(ig.ua.mobile){
var p=window.innerHeight/mobileHeight,y=window.innerWidth/
mobileWidth;
$("#"+l.id).css("left",this.pos.x*y);
$("#"+l.id).css("top",this.pos.y*p);
$("#"+l.id).css("width",this.size.x*y);
$("#"+l.id).css("height",this.size.y*p)
}else p=w/2-destW/2,y=h/2-destH/2,console.log(p,y),$("#"+l.id).css("left",p+this.pos.x*multiplier),$("#"+l.id).css("top",y+this.pos.y*multiplier),$("#"+l.id).css("width",this.size.x*multiplier),$("#"+l.id).css("height",this.size.y*multiplier);
j?$("#"+l.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+
d+"'></a>"):$("#"+l.id).html("<a href='"+c+"'><img style='width:100%;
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

ig.module("game.entities.button-menu").requires("impact.entity").defines(function(){
var b=new ig.Timer;
EntityButtonMenu=ig.Entity.extend({
size:{
x:103,y:55
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/button-menu.png",103,55),zIndex:500,buttonID:1,spawnOnce:!0,doneClick:!1,buttonOffset:53,init:function(c,d,j){
_SETTINGS.MoreGames.Enabled&&(this.buttonOffset=0);
this.parent(c,d,j);
this.addAnim("character",1,[0]);
this.addAnim("play",1,[1]);
this.addAnim("rank",1,[2]);
this.addAnim("more",
1,[3]);
this.globalAlpha=0;
this.transition=!1;
ig.global.killMoreGames=!1;
1==this.buttonID&&this.spawnOnce&&(ig.global.wm||(ig.game.spawnEntity(EntityButtonMenu,this.pos.x,this.pos.y,{
buttonID:2
}),ig.game.spawnEntity(EntityButtonMenu,this.pos.x,this.pos.y,{
buttonID:3
}),ig.game.spawnEntity(EntityButtonMenu,this.pos.x,this.pos.y,{
buttonID:4
})),this.spawnOnce=!1);
3==this.buttonID?(this.currentAnim=this.anims.character,this.pos.x=8+this.buttonOffset,this.pos.y=800,ig.global.wm||this.tween({
pos:{
x:8+this.buttonOffset,
y:550
}
},0.5,{
easing:ig.Tween.Easing.Back.EaseInOut
}).start()):2==this.buttonID?(this.currentAnim=this.anims.play,this.pos.x=118+this.buttonOffset,this.pos.y=800,ig.global.wm||this.tween({
pos:{
x:128+this.buttonOffset,y:550
}
},0.5,{
easing:ig.Tween.Easing.Back.EaseInOut
}).start()):1==this.buttonID?(this.currentAnim=this.anims.rank,this.pos.x=248+this.buttonOffset,this.pos.y=800,ig.global.wm||this.tween({
pos:{
x:248+this.buttonOffset,y:550
}
},0.5,{
easing:ig.Tween.Easing.Back.EaseInOut
}).start()):4==this.buttonID&&
(this.currentAnim=this.anims.more,this.pos.x=352,this.pos.y=800,ig.global.wm||this.tween({
pos:{
x:368+this.buttonOffset,y:550
}
},0.5,{
easing:ig.Tween.Easing.Back.EaseInOut
}).start());
b.set(1)
},update:function(){
this.parent();
ig.game.sortEntitiesDeferred();
1==this.globalAlpha&&ig.game.director.jumpTo(LevelGameplay)
},clicked:function(){

},released:function(){
0<b.delta()&&!this.doneClick&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click),1==this.buttonID?(ig.global.killMoreGames=!0,this.buttonMore=
ig.game.getEntitiesByType("EntityButtonMoreGames")[0],this.tween({
pos:{
x:this.pos.x,y:700
}
},0.5,{
easing:ig.Tween.Easing.Back.EaseInOut
}).start(),this.button1=ig.game.getEntitiesByType("EntityButtonMenu")[0],2==this.button1.buttonID&&(this.button1.tween({
pos:{
x:this.button1.pos.x,y:700
}
},0.5,{
easing:ig.Tween.Easing.Back.EaseInOut
}).start(),this.button1.doneClick=!0),this.button2=ig.game.getEntitiesByType("EntityButtonMenu")[1],3==this.button2.buttonID&&(this.button2.tween({
pos:{
x:this.button2.pos.x,
y:700
}
},0.5,{
easing:ig.Tween.Easing.Back.EaseInOut
}).start(),this.button2.doneClick=!0),this.button3=ig.game.getEntitiesByType("EntityButtonMenu")[2],4==this.button3.buttonID&&(this.button3.tween({
pos:{
x:this.button3.pos.x,y:700
}
},0.5,{
easing:ig.Tween.Easing.Back.EaseInOut
}).start(),this.button3.doneClick=!0),this.title=ig.game.getEntitiesByType("EntityTitle")[0],this.title.away=!0,this.character=ig.game.getEntitiesByType("EntityCharacter")[0],this.character.charSelect=!0,this.shop=ig.game.spawnEntity(EntityShop,
89,-600),this.shop.tween({
pos:{
x:89,y:20
}
},0.5,{
easing:ig.Tween.Easing.Back.EaseInOut
}).start(),this.arrowsLeft=ig.game.spawnEntity(EntityArrows,46,800,{
buttonID:1
}),this.arrowsRight=ig.game.spawnEntity(EntityArrows,346,800,{
buttonID:2
}),this.arrowsLeft.tween({
pos:{
x:46,y:500
}
},0.5,{
easing:ig.Tween.Easing.Back.EaseInOut
}).start(),this.arrowsRight.tween({
pos:{
x:346,y:500
}
},0.5,{
easing:ig.Tween.Easing.Back.EaseInOut
}).start(),this.doneClick=!0):2==this.buttonID?(this.zIndex=510,this.doneClick=this.transition=
!0):3==this.buttonID&&ig.game.director.jumpTo(LevelHighscore))
},draw:function(){
this.parent();
this.transition&&(this.ctx=ig.system.context,this.ctx.save(),this.ctx.fillStyle="#000000",this.ctx.globalAlpha=this.globalAlpha,this.ctx.fillRect(0,0,480,640),this.ctx.restore(),this.globalAlpha=0.9<=this.globalAlpha?1:this.globalAlpha+0.04);
4==this.buttonID&&(this.ctx=ig.system.context,this.ctx.font="15pt happy-hell",this.ctx.fillStyle="#ffffff",this.ctx.textAlign="center",this.ctx.fillText("MORE",this.pos.x+
this.size.x/2,this.pos.y+this.size.y/2-5),this.ctx.fillText("GAMES",this.pos.x+this.size.x/2,this.pos.y+this.size.y/2+15))
}
})
});
ig.baked=!0;

ig.module("game.entities.button-more-games").requires("impact.entity","game.entities.button-menu").defines(function(){
EntityButtonMoreGames=ig.Entity.extend({
gravityFactor:0,logo:new ig.AnimationSheet("media/graphics/sprites/btn_more_games.png",64,66),size:{
x:103,y:66
},zIndex:750,init:function(b,c,d){
this.parent(b,c,d);
"undefined"==typeof wm&&(_SETTINGS.MoreGames.Enabled?(d.div_layer_name?(console.log("settings found ... using that div layer name"),b=d.div_layer_name):b="more-games",c=!0,null!=_SETTINGS.MoreGames.NewWindow&&
(c=_SETTINGS.MoreGames.NewWindow),this.checkClickableLayer(b,_SETTINGS.MoreGames.Link,c)):(this.kill(),this.buttonMore=ig.game.getEntitiesByType("EntityButtonMenu")[2],this.buttonMore.kill()))
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==b)return console.log("clickable layer already exists ..."),!0;
console.log("doesnt exist yet ...");
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+
b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,j){
var l=ig.$new("div");
l.id=b;
document.body.appendChild(l);
$("#"+l.id).css("float","left");
$("#"+l.id).css("position","absolute");
if(ig.ua.mobile){
var p=window.innerHeight/mobileHeight,y=window.innerWidth/mobileWidth;
$("#"+l.id).css("left",this.pos.x*y);
$("#"+l.id).css("top",this.pos.y*p);
$("#"+l.id).css("width",this.size.x*y);
$("#"+l.id).css("height",
this.size.y*p)
}else p=document.getElementById("game").offsetLeft,y=document.getElementById("game").offsetTop,$("#"+l.id).css("left",p+this.pos.x*multiplier),$("#"+l.id).css("top",y+this.pos.y*multiplier),$("#"+l.id).css("width",this.size.x*multiplier),$("#"+l.id).css("height",this.size.y*multiplier);
j?$("#"+l.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+l.id).html("<a href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>");
dynamicClickableEntityDivs[b]=
{

};
dynamicClickableEntityDivs[b].width=this.size.x*multiplier;
dynamicClickableEntityDivs[b].height=this.size.y*multiplier;
dynamicClickableEntityDivs[b].entity_pos_x=this.pos.x;
dynamicClickableEntityDivs[b].entity_pos_y=this.pos.y
},update:function(){
ig.global.killMoreGames&&($("#more-games").hide(),this.kill())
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
for(var j=0,l=1;
48>=l;
l+=1)b.lineTo(0+800*Math.cos(2*l*Math.PI/48),0+800*Math.sin(2*l*Math.PI/48)),j++,2==j&&(j=0,b.lineTo(0,0));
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
}else this.pos.x=ig.input.mouse.x-this.size.x/2,this.pos.y=ig.input.mouse.y-this.size.y/2;
var b=null,c=-1;
for(a=this.objectArray.length-1;
-1<a;
a--)this.objectArray[a].zIndex>c&&(c=this.objectArray[a].zIndex,
b=this.objectArray[a]);
null!=b?("close"==b.name&&console.log(b),null!=this.hoveringItem&&"function"==typeof this.hoveringItem.idle&&this.hoveringItem!=b&&this.hoveringItem.idle(),this.hoveringItem=b,this.clickObject(b),this.objectArray=[]):null!=this.hoveringItem&&"function"==typeof this.hoveringItem.idle&&(this.hoveringItem.idle(),this.hoveringItem=null);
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
},createClickableOutboundLayer:function(b,c,d,j){
var l=ig.$new("div");
l.id=b;
document.body.appendChild(l);
$("#"+l.id).css("float","left");
$("#"+l.id).css("width",this.size.x*multiplier);
$("#"+l.id).css("height",this.size.y*multiplier);
$("#"+l.id).css("position","absolute");
var p=w/2-destW/2,y=h/
2-destH/2;
w==mobileWidth?($("#"+l.id).css("left",this.pos.x),$("#"+l.id).css("top",this.pos.y)):($("#"+l.id).css("left",p+this.pos.x*multiplier),$("#"+l.id).css("top",y+this.pos.y*multiplier));
j?$("#"+l.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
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
ig.module("game.levels.opening").requires("impact.image","game.entities.opening-kitty").defines(function(){
LevelOpening={
entities:[{
type:"EntityOpeningKitty",x:520,y:212
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.title").requires("impact.entity").defines(function(){
var b=new ig.Timer;
EntityTitle=ig.Entity.extend({
size:{
x:458,y:213
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/title.png",458,213),zIndex:100,initialTween:!0,away:!1,init:function(c,d,j){
this.parent(c,d,j);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
b.set(1);
ig.global.wm||this.tween({
pos:{
x:10,y:-10
}
},2,{
easing:ig.Tween.Easing.Elastic.EaseOut
}).start();
this.initialTween=!1
},
update:function(){
this.parent();
this.initialTween||(0>b.delta()?this.calledOnce&&(this.tween({
pos:{
y:16
}
},1,{
easing:ig.Tween.Easing.Sinusoidal.EaseOut
}).start(),this.calledOnce=!1):1>b.delta()?this.calledOnce||(this.tween({
pos:{
y:12
}
},1,{
easing:ig.Tween.Easing.Sinusoidal.EaseIn
}).start(),this.calledOnce=!0):2>b.delta()?this.calledOnce&&(this.tween({
pos:{
y:20
}
},1,{
easing:ig.Tween.Easing.Sinusoidal.EaseOut
}).start(),this.calledOnce=!1):3>b.delta()?this.calledOnce||(this.tween({
pos:{
y:12
}
},1,{
easing:ig.Tween.Easing.Sinusoidal.EaseIn
}).start(),
this.calledOnce=!0):b.reset(),this.away&&(this.tween({
pos:{
x:30,y:-500
}
},1,{
easing:ig.Tween.Easing.Elastic.EaseInOut
}).start(),this.away=!1,this.initialTween=!0))
}
})
});
ig.baked=!0;

ig.module("game.entities.smoke").requires("impact.entity").defines(function(){
var b=new ig.Timer;
EntitySmoke=ig.Entity.extend({
size:{
x:273,y:243
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/smoke.png",273,243),zIndex:600,init:function(c,d,j){
this.parent(c,d,j);
this.addAnim("idle",0.07,[0,1,2,3,4,5]);
this.currentAnim=this.anims.idle;
b.set(0.35)
},update:function(){
this.parent();
0<b.delta()&&this.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.button-select").requires("impact.entity").defines(function(){
new ig.Timer;
EntityButtonSelect=ig.Entity.extend({
size:{
x:102,y:53
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/button-select.png",102,53),zIndex:602,activateOnce:!0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.globalAlpha=0
},update:function(){
this.parent();
1==this.globalAlpha&&ig.game.director.jumpTo(LevelMenu)
},clicked:function(){

},
released:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click);
ig.game.storage.set("selected-BAC",ig.game.storage.get("character-BAC"));
this.activateOnce&&(this.activateOnce=!1)
},draw:function(){
this.parent();
this.ctx=ig.system.context;
this.activateOnce||(this.ctx.save(),this.ctx.fillStyle="#000000",this.ctx.globalAlpha=this.globalAlpha,this.ctx.fillRect(0,0,480,640),this.ctx.restore(),this.globalAlpha=0.9<=this.globalAlpha?1:this.globalAlpha+0.04)
}
})
});
ig.baked=!0;

ig.module("game.entities.shop").requires("impact.entity","game.entities.button-select").defines(function(){
EntityShop=ig.Entity.extend({
size:{
x:302,y:355
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/shop.png",302,355),zIndex:601,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
ig.global.wm||this.tween({
pos:{
x:89,y:80
}
},0.5,{
easing:ig.Tween.Easing.Back.EaseInOut
}).start();
this.select=ig.game.spawnEntity(EntityButtonSelect,
this.pos.x,this.pos.y-900)
},update:function(){
this.parent()
},draw:function(){
this.parent();
this.ctx=ig.system.context;
this.ctx.font="24pt happy-hell";
this.ctx.fillStyle="#000000";
this.ctx.textAlign="center";
this.ctx.fillText(ig.game.storage.getInt("highscore-BAC"),this.pos.x+80,this.pos.y+120);
this.ctx.font="24pt happy-hell";
this.ctx.fillStyle="#000000";
this.ctx.textAlign="center";
this.ctx.fillText(ig.game.storage.getInt("total-BAC"),this.pos.x+210,this.pos.y+120);
"character1"==ig.game.storage.get("character-BAC")?
(this.ctx.font="22pt happy-hell",this.ctx.fillStyle="#000000",this.ctx.textAlign="center",this.ctx.fillText("You have unlocked",this.pos.x+this.size.x/2,this.pos.y+160),this.ctx.fillText("this character.",this.pos.x+this.size.x/2,this.pos.y+190),this.ctx.font="24pt happy-hell",this.ctx.fillStyle="#000000",this.ctx.fillText(' " Bob " ',this.pos.x+this.size.x/2,this.pos.y+240),this.select.pos.x=this.pos.x+this.size.x/2-this.select.size.x/2,this.select.pos.y=this.pos.y+260):"character2"==ig.game.storage.get("character-BAC")?
200<=ig.game.storage.get("highscore-BAC")||2E3<=ig.game.storage.get("total-BAC")?(this.ctx.font="22pt happy-hell",this.ctx.fillStyle="#000000",this.ctx.textAlign="center",this.ctx.fillText("You have unlocked",this.pos.x+this.size.x/2,this.pos.y+160),this.ctx.fillText("this character.",this.pos.x+this.size.x/2,this.pos.y+190),this.ctx.font="24pt happy-hell",this.ctx.fillStyle="#000000",this.ctx.fillText(' " Carl " ',this.pos.x+this.size.x/2,this.pos.y+240),this.select.pos.x=this.pos.x+this.size.x/
2-this.select.size.x/2,this.select.pos.y=this.pos.y+260):(this.ctx.font="30pt happy-hell",this.ctx.fillStyle="#000000",this.ctx.textAlign="center",this.ctx.fillText("Score 200",this.pos.x+this.size.x/2,this.pos.y+190),this.ctx.fillText("or Chop 2000.",this.pos.x+this.size.x/2,this.pos.y+235),this.ctx.font="30pt happy-hell",this.ctx.fillStyle="#000000",this.ctx.fillText(' " Carl " ',this.pos.x+this.size.x/2,this.pos.y+300),this.select.pos.x=this.pos.x+this.size.x/2-this.select.size.x/2,this.select.pos.y=
this.pos.y+1E4):"character3"==ig.game.storage.get("character-BAC")&&(300<=ig.game.storage.get("highscore-BAC")||3E3<=ig.game.storage.get("total-BAC")?(this.ctx.font="22pt happy-hell",this.ctx.fillStyle="#000000",this.ctx.textAlign="center",this.ctx.fillText("You have unlocked",this.pos.x+this.size.x/2,this.pos.y+160),this.ctx.fillText("this character.",this.pos.x+this.size.x/2,this.pos.y+190),this.ctx.font="24pt happy-hell",this.ctx.fillStyle="#000000",this.ctx.fillText(' " Tom " ',this.pos.x+this.size.x/
2,this.pos.y+240),this.select.pos.x=this.pos.x+this.size.x/2-this.select.size.x/2,this.select.pos.y=this.pos.y+260):(this.ctx.font="30pt happy-hell",this.ctx.fillStyle="#000000",this.ctx.textAlign="center",this.ctx.fillText("Score 300",this.pos.x+this.size.x/2,this.pos.y+190),this.ctx.fillText("or Chop 3000.",this.pos.x+this.size.x/2,this.pos.y+235),this.ctx.font="30pt happy-hell",this.ctx.fillStyle="#000000",this.ctx.fillText(' " Tom " ',this.pos.x+this.size.x/2,this.pos.y+300),this.select.pos.x=
this.pos.x+this.size.x/2-this.select.size.x/2,this.select.pos.y=this.pos.y+1E4))
}
})
});
ig.baked=!0;

ig.module("game.entities.score").requires("impact.entity").defines(function(){
EntityScore=ig.Entity.extend({
size:{
x:74,y:44
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/score.png",58,46),zIndex:600,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
ig.global.score=0
},update:function(){
this.parent()
},draw:function(){
this.parent();
this.ctx=ig.system.context;
this.ctx.font="20pt happy-hell";
this.ctx.fillStyle="#ffffff";
this.ctx.textAlign=
"center";
this.ctx.fillText(ig.global.score,this.pos.x/1.5+this.size.x/2,this.pos.y/2+this.size.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.arrows").requires("impact.entity").defines(function(){
EntityArrows=ig.Entity.extend({
size:{
x:104,y:54
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/button-arrows.png",104,54),zIndex:601,buttonID:1,spawnOnce:!0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("left",1,[0]);
this.addAnim("right",1,[1]);
this.storage=new ig.Storage;
this.initialChar=this.storage.get("character-BAC");
1==this.buttonID?this.currentAnim=this.anims.left:2==this.buttonID&&
(this.currentAnim=this.anims.right)
},update:function(){
this.parent()
},clicked:function(){

},released:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click);
this.character=ig.game.getEntitiesByType("EntityCharacter")[0];
1==this.buttonID?"character1"==this.storage.get("character-BAC")?(this.character.setCharacter3(),this.currentChar=1):"character3"==this.storage.get("character-BAC")?(this.character.setCharacter2(),this.currentChar=2):"character2"==this.storage.get("character-BAC")&&(this.character.setCharacter1(),
this.currentChar=3):2==this.buttonID&&("character1"==this.storage.get("character-BAC")?(this.character.setCharacter2(),this.currentChar=2):"character2"==this.storage.get("character-BAC")?(this.character.setCharacter3(),this.currentChar=3):"character3"==this.storage.get("character-BAC")&&(this.character.setCharacter1(),this.currentChar=1))
}
})
});
ig.baked=!0;

ig.module("game.entities.time").requires("impact.entity").defines(function(){
EntityTime=ig.Entity.extend({
size:{
x:174,y:44
},type:ig.Entity.TYPE.B,timebar:new ig.Image("media/graphics/game/timebar.png"),timeframe:new ig.Image("media/graphics/game/timeframe.png"),zIndex:600,addTime:0,startTimer:!1,timerStarted:!1,timer:new ig.Timer,init:function(b,c,d){
this.parent(b,c,d);
this.timer.set(0);
this.timer.pause();
ig.global.canPause=!0
},update:function(){
this.parent();
ig.global.offFocus?this.timer.pause():
!ig.global.offFocus&&this.timerStarted&&this.timer.unpause();
this.startTimer&&(this.timer.unpause(),this.startTimer=!1,this.timerStarted=!0,ig.global.canPause=!0);
ig.global.wm||ig.game.sortEntitiesDeferred();
this.timeRemain=15+this.addTime-Math.abs(this.timer.delta());
0>this.timeRemain&&(ig.global.dead=!0);
ig.global.dead&&this.timer.pause()
},draw:function(){
this.parent();
this.timeframe.draw(this.pos.x,this.pos.y,0,0,this.timeframe.width,this.timeframe.height);
this.timebar.draw(this.pos.x+8,this.pos.y+
9,0,0,this.timeRemain/30*this.timebar.width,this.timebar.height)
}
})
});
ig.baked=!0;

ig.module("game.entities.button-mute").requires("impact.entity").defines(function(){
EntityButtonMute=ig.Entity.extend({
size:{
x:103,y:66
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/button-menu.png",103,55),board:new ig.Image("media/graphics/game/board.png"),zIndex:700,buttonID:1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[3]);
this.currentAnim=this.anims.idle
},update:function(){
this.parent()
},clicked:function(){

},released:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click);

1==this.buttonID?(this.buttonPause=ig.game.getEntitiesByType("EntityButtonPause")[0],ig.global.pause=!1,this.time=ig.game.getEntitiesByType("EntityTime")[0],this.time.timerStarted&&this.time.timer.unpause(),this.buttonPause.pauseButton.kill(),this.buttonPause.musicButton.kill(),this.buttonPause.soundButton.kill(),this.buttonPause.spawnOnce=!0,this.buttonPause.isPaused=!1):2==this.buttonID?ig.global.mute?(ig.soundHandler.playBackgroundMusic(),ig.global.mute=!1):ig.global.mute||(ig.soundHandler.stopBackgroundMusic(),
ig.global.mute=!0):3==this.buttonID&&(ig.global.muteSfx?(ig.soundHandler._unMuteSounds(),ig.global.muteSfx=!1,ig.soundHandler.setForceMuted(!1),ig.game.storage.set("sound-BAC",!0)):ig.global.muteSfx||(ig.soundHandler._muteSounds(),ig.global.muteSfx=!0,ig.soundHandler.setForceMuted(!0),ig.game.storage.set("sound-BAC",!1)))
},draw:function(){
this.ctx=ig.system.context;
1==this.buttonID?(this.board.draw(ig.system.width/2-this.board.width/2,ig.system.height/2-this.board.height/2,0,0,this.board.width,this.board.height),
this.parent(),this.ctx.font="40pt happy-hell",this.ctx.textAlign="center",this.ctx.fillStyle="#000000",this.ctx.fillText("Paused",ig.system.width/2,this.board.height/2+50),this.ctx.font="26pt happy-hell",this.ctx.textAlign="left",this.ctx.fillStyle="#000000",this.ctx.fillText("Music",ig.system.width/2-100,this.board.height/2+120),this.ctx.font="26pt happy-hell",this.ctx.textAlign="left",this.ctx.fillStyle="#000000",this.ctx.fillText("Sound",ig.system.width/2-100,this.board.height/2+180),this.ctx.font=
"18pt happy-hell",this.ctx.textAlign="center",this.ctx.fillStyle="#ffffff",this.ctx.fillText("Resume",this.pos.x+this.size.x/2,this.pos.y+this.size.y/2)):2==this.buttonID?(this.parent(),ig.global.mute?ig.global.mute&&(this.ctx.font="16pt happy-hell",this.ctx.textAlign="center",this.ctx.fillStyle="#ffffff",this.ctx.fillText("Disabled",this.pos.x+this.size.x/2,this.pos.y+this.size.y/2)):(this.ctx.font="16pt happy-hell",this.ctx.textAlign="center",this.ctx.fillStyle="#ffffff",this.ctx.fillText("Enabled",
this.pos.x+this.size.x/2,this.pos.y+this.size.y/2))):3==this.buttonID&&(this.parent(),ig.global.muteSfx?ig.global.muteSfx&&(this.ctx.font="16pt happy-hell",this.ctx.textAlign="center",this.ctx.fillStyle="#ffffff",this.ctx.fillText("Disabled",this.pos.x+this.size.x/2,this.pos.y+this.size.y/2)):(this.ctx.font="16pt happy-hell",this.ctx.textAlign="center",this.ctx.fillStyle="#ffffff",this.ctx.fillText("Enabled",this.pos.x+this.size.x/2,this.pos.y+this.size.y/2)))
}
})
});
ig.baked=!0;

ig.module("game.entities.button-pause").requires("impact.entity","game.entities.time","game.entities.button-mute").defines(function(){
EntityButtonPause=ig.Entity.extend({
size:{
x:48,y:46
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/button-pause.png",48,46),zIndex:620,isPaused:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
ig.global.pause=!1;
this.tweenOnce=this.spawnOnce=!0;
this.startTween=!1
},clicked:function(){

},
released:function(){
ig.global.dead||(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click),null==ig.global.mute&&(ig.global.mute=!1),null==ig.global.muteSfx&&(ig.global.muteSfx=!1),ig.global.canPause&&(this.isPaused?this.isPaused&&(ig.global.pause=!1,this.time=ig.game.getEntitiesByType("EntityTime")[0],this.time.timerStarted&&this.time.timer.unpause(),this.pauseButton.kill(),this.musicButton.kill(),this.soundButton.kill(),this.spawnOnce=!0,this.isPaused=!1):(ig.global.pause=!0,this.time=ig.game.getEntitiesByType("EntityTime")[0],
this.time.timer.pause(),this.isPaused=!0)))
},update:function(){
this.isPaused&&this.spawnOnce&&(this.pauseButton=ig.game.spawnEntity(EntityButtonMute,ig.system.width/2-51.5,400,{
buttonID:1
}),this.musicButton=ig.game.spawnEntity(EntityButtonMute,ig.system.width/2-51.5+70,250,{
buttonID:2,zIndex:701
}),this.soundButton=ig.game.spawnEntity(EntityButtonMute,ig.system.width/2-51.5+70,320,{
buttonID:3,zIndex:702
}),this.spawnOnce=!1);
this.startTween&&this.tweenOnce&&(this.pos.x=1E3,this.tweenOnce=!1)
},draw:function(){
this.isPaused?
(this.ctx=ig.system.context,this.ctx.save(),this.ctx.fillStyle="#000000",this.ctx.globalAlpha=0.7,this.ctx.fillRect(0,0,480,640),this.ctx.restore()):this.isPaused||(this.ctx=ig.system.context,this.ctx.save(),this.ctx.fillStyle="#000000",this.ctx.globalAlpha=0,this.ctx.fillRect(0,0,480,640),this.ctx.restore());
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.button-gameover").requires("impact.entity","game.entities.shop","game.entities.score","game.entities.arrows","game.entities.button-pause").defines(function(){
var b=new ig.Timer;
EntityButtonGameover=ig.Entity.extend({
size:{
x:131,y:55
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/button-gameover.png",131,55),zIndex:901,buttonID:1,doneClick:!1,init:function(c,d,j){
this.parent(c,d,j);
this.addAnim("character",1,[0]);
this.addAnim("rank",1,[1]);
this.addAnim("replay",
1,[2]);
this.currentAnim=this.anims.rank;
this.globalAlpha=0;
this.transition=!1;
b.set(1);
1==this.buttonID?(this.currentAnim=this.anims.rank,this.tween({
pos:{
x:10,y:500
}
},0.5,{
easing:ig.Tween.Easing.Back.EaseInOut
}).start()):2==this.buttonID?(this.currentAnim=this.anims.replay,this.tween({
pos:{
x:160,y:500
}
},0.5,{
easing:ig.Tween.Easing.Back.EaseInOut
}).start()):3==this.buttonID&&(this.currentAnim=this.anims.character,this.tween({
pos:{
x:353,y:502
}
},0.5,{
easing:ig.Tween.Easing.Back.EaseInOut
}).start())
},
update:function(){
this.parent();
1==this.globalAlpha&&ig.game.director.jumpTo(LevelGameplay)
},clicked:function(){

},released:function(){
0<b.delta()&&!this.doneClick&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click),1==this.buttonID?(ig.game.director.jumpTo(LevelHighscore),this.doneClick=!0):2==this.buttonID?(this.transition=!0,this.zIndex=910,this.doneClick=!0):3==this.buttonID&&(this.gameoverDialogue=ig.game.getEntitiesByType("EntityGameover")[0],this.gameoverDialogue.closeDialogue?(this.character=
ig.game.getEntitiesByType("EntityCharacter")[0],this.character.charSelect=!0,this.gameoverDialogue.closeDialogueFunc(),this.pause=ig.game.getEntitiesByType("EntityButtonPause")[0],this.pause.startTween=!0,this.shop=ig.game.spawnEntity(EntityShop,89,-600),this.shop.tween({
pos:{
x:89,y:20
}
},0.5,{
easing:ig.Tween.Easing.Back.EaseInOut
}).start(),this.arrowsLeft=ig.game.spawnEntity(EntityArrows,46,800,{
buttonID:1
}),this.arrowsRight=ig.game.spawnEntity(EntityArrows,346,800,{
buttonID:2
}),this.arrowsLeft.tween({
pos:{
x:46,
y:500
}
},0.5,{
easing:ig.Tween.Easing.Back.EaseInOut
}).start(),this.arrowsRight.tween({
pos:{
x:346,y:500
}
},0.5,{
easing:ig.Tween.Easing.Back.EaseInOut
}).start(),this.score=ig.game.getEntitiesByType("EntityScore")[0],this.score.tween({
pos:{
x:this.score.pos.x,y:-600
}
},0.5,{
easing:ig.Tween.Easing.Back.EaseInOut
}).start(),this.tween({
pos:{
x:this.pos.x,y:700
}
},0.5,{
easing:ig.Tween.Easing.Back.EaseInOut
}).start(),this.button1=ig.game.getEntitiesByType("EntityButtonGameover")[0],1==this.button1.buttonID&&this.button1.tween({
pos:{
x:this.button1.pos.x,
y:700
}
},0.5,{
easing:ig.Tween.Easing.Back.EaseInOut
}).start(),this.button2=ig.game.getEntitiesByType("EntityButtonGameover")[1],2==this.button2.buttonID&&this.button2.tween({
pos:{
x:this.button2.pos.x,y:700
}
},0.5,{
easing:ig.Tween.Easing.Back.EaseInOut
}).start(),this.doneClick=!0):this.gameoverDialogue.closeDialogue||(this.shop.tween({
pos:{
x:89,y:-600
}
},0.5,{
easing:ig.Tween.Easing.Back.EaseInOut
}).start(),this.shop.kill(),this.gameoverDialogue.tween({
pos:{
x:89,y:60
}
},0.5,{
easing:ig.Tween.Easing.Back.EaseInOut
}).start(),
this.gameoverDialogue.closeDialogue=!0)))
},draw:function(){
this.parent();
this.transition&&(this.ctx=ig.system.context,this.ctx.save(),this.ctx.fillStyle="#000000",this.ctx.globalAlpha=this.globalAlpha,this.ctx.fillRect(0,0,480,640),this.ctx.restore(),this.globalAlpha=0.9<=this.globalAlpha?1:this.globalAlpha+0.04)
}
})
});
ig.baked=!0;

ig.module("game.entities.gameover").requires("impact.entity","game.entities.button-gameover").defines(function(){
var b=new ig.Timer;
EntityGameover=ig.Entity.extend({
size:{
x:274,y:340
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/gameover.png",274,340),zIndex:900,globalAlpha:0.1,closeDialogue:!0,init:function(c,d,j){
this.parent(c,d,j);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.tween({
pos:{
x:89,y:80
}
},0.5,{
easing:ig.Tween.Easing.Back.EaseInOut
}).start();

this.storage=new ig.Storage;
this.storage.initUnset("highscore-BAC",0);
this.storage.initUnset("highscore-BAC2",0);
this.storage.initUnset("highscore-BAC3",0);
ig.global.score>this.storage.get("highscore-BAC")?(this.storage.set("highscore-BAC3",this.storage.get("highscore-BAC2")),this.storage.set("highscore-BAC2",this.storage.get("highscore-BAC")),this.storage.set("highscore-BAC",ig.global.score),this.storage.initUnset("highscore-BAC2",0),this.storage.initUnset("highscore-BAC3",0)):ig.global.score>this.storage.get("highscore-BAC2")?
(this.storage.set("highscore-BAC3",this.storage.get("highscore-BAC2")),this.storage.set("highscore-BAC2",ig.global.score),this.storage.initUnset("highscore-BAC2",0),this.storage.initUnset("highscore-BAC3",0)):ig.global.score>this.storage.get("highscore-BAC3")&&this.storage.set("highscore-BAC3",ig.global.score);
this.storage.initUnset("total-BAC",0);
this.storage.set("total-BAC",this.storage.get("total-BAC")+ig.global.score);
ig.game.spawnEntity(EntityButtonGameover,23,700,{
buttonID:1
});
ig.game.spawnEntity(EntityButtonGameover,
173,700,{
buttonID:2
});
ig.game.spawnEntity(EntityButtonGameover,323,700,{
buttonID:3
});
b.set(0.3)
},update:function(){
this.parent()
},draw:function(){
this.ctx=ig.system.context;
this.closeDialogue?(this.ctx.save(),this.ctx.fillStyle="#000000",this.ctx.globalAlpha=this.globalAlpha,this.ctx.fillRect(0,0,480,640),this.ctx.restore(),this.globalAlpha=0.7<=this.globalAlpha?0.7:this.globalAlpha+0.01):this.closeDialogue||(this.ctx.save(),this.ctx.fillStyle="#000000",this.ctx.globalAlpha=this.globalAlpha,this.ctx.fillRect(0,
0,480,640),this.ctx.restore(),this.globalAlpha=0.1>=this.globalAlpha?0:this.globalAlpha-0.05);
this.parent();
this.ctx.font="50px happy-hell";
this.ctx.fillStyle="#ffffff";
this.ctx.textAlign="center";
this.ctx.fillText(this.storage.getInt("highscore-BAC"),this.pos.x+140,this.pos.y+165);
this.ctx.fillText(ig.global.score,this.pos.x+140,this.pos.y+242)
},closeDialogueFunc:function(){
this.closeDialogue&&(this.tween({
pos:{
x:89,y:-600
}
},0.5,{
easing:ig.Tween.Easing.Back.EaseInOut
}).start(),this.closeDialogue=
!1)
}
})
});
ig.baked=!0;

ig.module("game.entities.character").requires("impact.entity","game.entities.smoke","game.entities.gameover").defines(function(){
var b=new ig.Timer;
EntityCharacter=ig.Entity.extend({
size:{
x:250,y:198
},type:ig.Entity.TYPE.B,animMan1:new ig.AnimationSheet("media/graphics/game/lumberjack1.png",250,198),animMan2:new ig.AnimationSheet("media/graphics/game/lumberjack2.png",250,198),animMan3:new ig.AnimationSheet("media/graphics/game/lumberjack3.png",250,198),zIndex:400,chop:!1,isLeft:!0,gameoverOnce:!0,
charSelect:!1,init:function(c,d,j){
this.parent(c,d,j);
this.deadOnce=!0;
b.set(0.15);
ig.global.wm||(this.storage=new ig.Storage,this.storage.initUnset("character-BAC","character1"),this.storage.initUnset("selected-BAC","character1"),ig.game.storage.set("character-BAC",ig.game.storage.get("selected-BAC")),"character1"==this.storage.get("selected-BAC")?(this.animSheet=this.animMan1,this.addAnim("idle",0.2,[0,1]),this.addAnim("chop",0.05,[0,1]),this.addAnim("dead",0.2,[2])):"character2"==this.storage.get("selected-BAC")?
(this.animSheet=this.animMan2,this.addAnim("idle",0.2,[0,1]),this.addAnim("chop",0.05,[0,1]),this.addAnim("dead",0.2,[2])):"character3"==this.storage.get("selected-BAC")&&(this.animSheet=this.animMan3,this.addAnim("idle",0.2,[0,1]),this.addAnim("chop",0.05,[0,1]),this.addAnim("dead",0.2,[2])),this.currentAnim=this.anims.idle)
},update:function(){
this.parent();
1==ig.game.director.currentLevel?this.charSelect&&(this.anims.idle.flip.x=!1,this.pos.x=140,this.pos.y=390,this.currentAnim=this.anims.idle):
this.charSelect?this.charSelect&&(this.anims.idle.flip.x=!1,this.pos.x=140,this.pos.y=390,this.currentAnim=this.anims.idle):ig.global.dead?ig.global.dead&&(this.isLeft?(this.pos.x=0,this.anims.dead.flip.x=!1):this.isLeft||(this.pos.x=301,this.anims.dead.flip.x=!1),this.deadOnce&&(ig.game.spawnEntity(EntitySmoke,this.pos.x,this.pos.y),this.deadOnce=!1),this.currentAnim=this.anims.dead,this.gameoverOnce&&(ig.game.spawnEntity(EntityGameover,89,-400),this.gameoverOnce=!1)):(this.isLeft?(this.pos.x-=0,
this.anims.idle.flip.x=!0,this.anims.chop.flip.x=!0,this.anims.dead.flip.x=!1):this.isLeft||(this.pos.x-=0,this.anims.idle.flip.x=!1,this.anims.chop.flip.x=!1,this.anims.dead.flip.x=!1),this.chop&&(this.currentAnim=this.anims.chop.rewind(),b.reset(),this.chop=!1,this.isLeft?(this.pos.x+=40,this.pos.x=40,this.pos.x+=0):this.isLeft||(this.pos.x-=40,this.pos.x=226,this.pos.x-=0)),0<b.delta()&&(this.currentAnim=this.anims.idle,this.isLeft?this.pos.x=0:this.isLeft||(this.pos.x=266)))
},setCharacter1:function(){
this.animSheet=
this.animMan1;
this.addAnim("idle",0.2,[0,1]);
this.addAnim("chop",0.05,[0,1]);
this.addAnim("dead",0.2,[2]);
this.storage.set("character-BAC","character1")
},setCharacter2:function(){
this.animSheet=this.animMan2;
this.addAnim("idle",0.2,[0,1]);
this.addAnim("chop",0.05,[0,1]);
this.addAnim("dead",0.2,[2]);
this.storage.set("character-BAC","character2")
},setCharacter3:function(){
this.animSheet=this.animMan3;
this.addAnim("idle",0.2,[0,1]);
this.addAnim("chop",0.05,[0,1]);
this.addAnim("dead",0.2,[2]);
this.storage.set("character-BAC",
"character3")
}
})
});
ig.baked=!0;

ig.module("game.levels.menu").requires("impact.image","game.entities.title","game.entities.character","game.entities.button-menu","game.entities.button-more-games","game.entities.pointer-selector").defines(function(){
LevelMenu={
entities:[{
type:"EntityTitle",x:20,y:-236
},{
type:"EntityCharacter",x:250,y:360
},{
type:"EntityButtonMenu",x:8,y:800
},{
type:"EntityButtonMoreGames",x:368,y:550
},{
type:"EntityPointerSelector",x:-88,y:120
}],layer:[{
name:"new_layer_0",width:30,height:40,linkWithCollision:!1,visible:1,
tilesetName:"media/graphics/game/bg-menu.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,
123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,
247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330],[331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,
371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390],[391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420],[421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450],[451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,
495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540],[541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570],[571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,
619,620,621,622,623,624,625,626,627,628,629,630],[631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660],[661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690],[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,
743,744,745,746,747,748,749,750],[751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,
867,868,869,870],[871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930],[931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990],
[991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,
1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110],[1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170],[1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,
1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelMenuResources=[new ig.Image("media/graphics/game/bg-menu.png")]
});
ig.baked=!0;
ig.module("game.entities.timberbase").requires("impact.entity").defines(function(){
EntityTimberbase=ig.Entity.extend({
size:{
x:152,y:77
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/timberbase.png",152,77),zIndex:-10010,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
}
})
});

ig.baked=!0;

ig.module("game.entities.timber-log-dead").requires("impact.entity").defines(function(){
var b=new ig.Timer;
EntityTimberLogDead=ig.Entity.extend({
size:{
x:132,y:128
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/timber-log.png",132,128),zIndex:200,isLeft:!0,init:function(c,d,j){
this.parent(c,d,j);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.maxVel.x=2E3;
b.set(0.3)
},update:function(){
this.parent();
0<b.delta()?this.kill():this.isLeft?(this.vel.x=1500,this.anims.idle.angle-=
0.3):this.isLeft||(this.vel.x=-1500,this.anims.idle.angle+=0.3)
}
})
});
ig.baked=!0;

ig.module("game.entities.timber-log").requires("impact.entity","game.entities.timber-log-dead").defines(function(){
new ig.Timer;
EntityTimberLog=ig.Entity.extend({
size:{
x:132,y:128
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/timber-log.png",132,128),zIndex:-1E4,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.isLeft=this.runOnce=!0
},update:function(){
this.parent();
this.runOnce||this.kill()
},clicked:function(){

},
released:function(){

},kill:function(){
for(i=0;
7>i;
i++)this.timber=ig.game.getEntitiesByType("EntityTimberLog")[i],this._posY=this.timber.pos.y,this.timber.pos.y>=this._posY+96||ig.global.wm||this.timber.tween({
pos:{
y:this._posY+96
}
},0.075,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Linear.EaseNone
}).start();
ig.global.wm||ig.game.spawnEntity(EntityTimberLogDead,this.pos.x,this.pos.y,{
isLeft:this.isLeft
});
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.branches-dead").requires("impact.entity").defines(function(){
var b=new ig.Timer;
EntityBranchesDead=ig.Entity.extend({
size:{
x:200,y:144
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/branches.png",200,144),zIndex:200,isLeft:!0,init:function(c,d,j){
this.parent(c,d,j);
this.addAnim("left",1,[0]);
this.addAnim("right",1,[1]);
this.addAnim("none",1,[2]);
this.currentAnim=this.anims.left;
this.maxVel.x=2E3;
this.maxVel.y=2E3;
b.set(0.2)
},update:function(){
this.parent();

780<this.pos.x||-300>this.pos.x?this.kill():this.none||(this.isLeft?(this.vel.x=-1500,this.vel.y=-200,this.anims.left.angle-=0.3):this.isLeft||(this.vel.x=1500,this.vel.y=-200,this.anims.left.angle+=0.3))
}
})
});
ig.baked=!0;

ig.module("game.entities.branches").requires("impact.entity","game.entities.branches-dead").defines(function(){
EntityBranches=ig.Entity.extend({
size:{
x:200,y:144
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/branches.png",200,144),zIndex:100,isLeft:!0,none:!1,order:7,init:function(b,c,d){
this.parent(b,c,d);
this.runOnce=!0;
this.addAnim("left",1,[0]);
this.addAnim("right",1,[1]);
this.addAnim("none",1,[2]);
this.none?this.currentAnim=this.anims.none:this.isLeft?this.currentAnim=
this.anims.left:this.isLeft||(this.currentAnim=this.anims.right)
},update:function(){
this.parent();
this.runOnce||(0<this.order?(this._posY=this.pos.y,this.pos.y>=this._posY+96||(ig.global.wm||this.tween({
pos:{
y:this.pos.y+96
}
},0.075,{
easing:ig.Tween.Easing.Linear.EaseNone
}).start(),this.order--)):this.kill(),this.runOnce=!0)
},kill:function(){
ig.global.wm||ig.game.spawnEntity(EntityBranchesDead,this.pos.x,this.pos.y,{
isLeft:this.isLeft
});
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.timber-generator").requires("impact.entity","game.entities.timber-log","game.entities.branches").defines(function(){
EntityTimberGenerator=ig.Entity.extend({
size:{
x:132,y:128
},type:ig.Entity.TYPE.B,init:function(b,c,d){
this.parent(b,c,d);
this.spawnOnce=!1;
this.initialSpawn=!0;
this.timberIndex=this.branchIndex=-1E4
},update:function(){
if(this.initialSpawn){
for(i=6;
-1<i;
i--){
if(!ig.global.wm)var b=ig.game.spawnEntity(EntityTimberLog,this.pos.x,this.pos.y+96*i);
b.zIndex-=i
}ig.game.spawnEntity(EntityBranches,
this.pos.x-1300,this.pos.y+540,{
none:!0,order:0
});
ig.game.spawnEntity(EntityBranches,this.pos.x-1300,this.pos.y+450,{
none:!0,order:1
});
ig.game.spawnEntity(EntityBranches,this.pos.x-1300,this.pos.y+360,{
none:!0,order:2
});
ig.game.spawnEntity(EntityBranches,this.pos.x-1300,this.pos.y+270,{
none:!0,order:3
});
ig.game.spawnEntity(EntityBranches,this.pos.x-1300,this.pos.y+180,{
none:!0,order:4
});
ig.game.spawnEntity(EntityBranches,this.pos.x-1300,this.pos.y+90,{
none:!0,order:5
});
ig.game.spawnEntity(EntityBranches,
this.pos.x-1300,this.pos.y+0,{
none:!0,order:6
});
ig.game.spawnEntity(EntityBranches,this.pos.x-1300,this.pos.y+-90,{
none:!0,order:7
});
this.initialSpawn=!1
}this.spawnOnce&&(this.rng=Math.floor(50*Math.random()+1),35<=this.rng&&!this.delay?(ig.game.spawnEntity(EntityBranches,this.pos.x-150,this.pos.y-90,{
isLeft:!0
}),this.delay=!0):20<=this.rng&&!this.delay?(ig.game.spawnEntity(EntityBranches,this.pos.x+110,this.pos.y-90,{
isLeft:!1
}),this.delay=!0):(ig.game.spawnEntity(EntityBranches,this.pos.x-130+2E3,
this.pos.y-90,{
none:!0
}),this.delay=!1),this.timberIndex++,ig.global.wm||(b=ig.game.spawnEntity(EntityTimberLog,this.pos.x,this.pos.y)),b.zIndex=this.timberIndex,this.spawnOnce=!1)
}
})
});
ig.baked=!0;

ig.module("game.entities.hint-tap").requires("impact.entity").defines(function(){
var b=new ig.Timer;
EntityHintTap=ig.Entity.extend({
size:{
x:102,y:53
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/hint-tap.png",102,53),zIndex:450,switchDir:!0,buttonID:1,init:function(c,d,j){
this.parent(c,d,j);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
b.set(0);
1==this.buttonID&&ig.game.spawnEntity(EntityHintTap,47,this.pos.y,{
buttonID:2
})
},update:function(){
this.parent();

1==this.buttonID?0.5>b.delta()?this.switchDir&&(this.tween({
pos:{
x:368
}
},0.5,{
easing:ig.Tween.Easing.Linear.EaseNone
}).start(),this.switchDir=!1):1>b.delta()?this.switchDir||(this.tween({
pos:{
x:348
}
},0.5,{
easing:ig.Tween.Easing.Linear.EaseNone
}).start(),this.switchDir=!0):b.reset():2==this.buttonID&&(0.5>b.delta()?this.switchDir&&(this.tween({
pos:{
x:27
}
},0.5,{
easing:ig.Tween.Easing.Linear.EaseNone
}).start(),this.switchDir=!1):1>b.delta()?this.switchDir||(this.tween({
pos:{
x:47
}
},0.5,{
easing:ig.Tween.Easing.Linear.EaseNone
}).start(),
this.switchDir=!0):b.reset());
ig.global.removeHintTap&&this.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.cut-area").requires("impact.entity","game.entities.timber-log","game.entities.branches").defines(function(){
clickDelay=new ig.Timer;
EntityCutArea=ig.Entity.extend({
size:{
x:230,y:640
},type:ig.Entity.TYPE.B,dir:"left",spawnOnce:!0,zIndex:500,init:function(b,c,d){
this.parent(b,c,d);
this.spawnOnce&&(ig.global.wm||ig.game.spawnEntity(EntityCutArea,this.pos.x+250,this.pos.y,{
dir:"right",spawnOnce:!1
}),this.spawnOnce=!1);
ig.global.dead=!1;
ig.global.removeHintTap=!1;
ig.system.context.save();

ig.system.context.globalAlpha=0;
ig.system.context.restore();
clickDelay.set(0.1)
},update:function(){
ig.global.dead&&this.kill()
},clicked:function(){
this.timber=ig.game.getEntitiesByType("EntityTimberLog")[0];
if(368==this.timber.pos.y&&!ig.global.pause&&!ig.global.dead){
this.time=ig.game.getEntitiesByType("EntityTime")[0];
this.time.startTimer=!0;
ig.global.removeHintTap=!0;
this.spawnOnce=ig.game.getEntitiesByType("EntityTimberGenerator")[0];
this.timber=ig.game.getEntitiesByType("EntityTimberLog")[0];

for(i=0;
8>i;
i++)this.branches=ig.game.getEntitiesByType("EntityBranches")[i],0==this.branches.order&&(this.isLeft=this.branches.isLeft,this.none=this.branches.none);
this.character=ig.game.getEntitiesByType("EntityCharacter")[0];
this.character.chop=!0;
if("left"==this.dir)if(this.isLeft&&!this.none)ig.soundHandler.playSound(ig.soundHandler.SOUNDID.crack),this.timber.isLeft=!0,this.character.isLeft=!0,ig.global.dead=!0;
else{
for(i=0;
8>i;
i++)this.branches=ig.game.getEntitiesByType("EntityBranches")[i],
this.branches.runOnce=!1,1==this.branches.order&&(this.isLeft=this.branches.isLeft,this.none=this.branches.none);
if(this.isLeft&&!this.none)ig.soundHandler.playSound(ig.soundHandler.SOUNDID.chop),this.timber.runOnce=!1,this.spawnOnce.spawnOnce=!0,this.timber.isLeft=!0,this.character.isLeft=!0,ig.global.dead=!0,ig.soundHandler.playSound(ig.soundHandler.SOUNDID.crack);
else{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.chop);
this.timber.runOnce=!1;
this.spawnOnce.spawnOnce=!0;
for(i=0;
8>i;
i++)this.branches=
ig.game.getEntitiesByType("EntityBranches")[i],this.branches.runOnce=!1;
this.timber.isLeft=!0;
this.character.isLeft=!0;
ig.global.score++;
20>ig.global.score?(this.time=ig.game.getEntitiesByType("EntityTime")[0],this.time.addTime+=0.5):40>ig.global.score?(this.time=ig.game.getEntitiesByType("EntityTime")[0],this.time.addTime+=0.4):60>ig.global.score?(this.time=ig.game.getEntitiesByType("EntityTime")[0],this.time.addTime+=0.3):80>ig.global.score?(this.time=ig.game.getEntitiesByType("EntityTime")[0],
this.time.addTime+=0.2):100>ig.global.score?(this.time=ig.game.getEntitiesByType("EntityTime")[0],this.time.addTime+=0.18):(this.time=ig.game.getEntitiesByType("EntityTime")[0],this.time.addTime+=0.15);
clickDelay.reset()
}
}else if("right"==this.dir)if(!this.isLeft&&!this.none)ig.soundHandler.playSound(ig.soundHandler.SOUNDID.crack),this.timber.isLeft=!1,this.character.isLeft=!1,ig.global.dead=!0;
else{
for(i=0;
8>i;
i++)this.branches=ig.game.getEntitiesByType("EntityBranches")[i],this.branches.runOnce=
!1,1==this.branches.order&&(this.isLeft=this.branches.isLeft,this.none=this.branches.none);
if(!this.isLeft&&!this.none)ig.soundHandler.playSound(ig.soundHandler.SOUNDID.chop),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.crack),this.timber.runOnce=!1,this.spawnOnce.spawnOnce=!0,this.timber.isLeft=!1,this.character.isLeft=!1,ig.global.dead=!0;
else{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.chop);
this.timber.runOnce=!1;
this.spawnOnce.spawnOnce=!0;
for(i=0;
8>i;
i++)this.branches=ig.game.getEntitiesByType("EntityBranches")[i],
this.branches.runOnce=!1;
this.timber.isLeft=!1;
this.character.isLeft=!1;
ig.global.score++;
20>ig.global.score?(this.time=ig.game.getEntitiesByType("EntityTime")[0],this.time.addTime+=0.5):40>ig.global.score?(this.time=ig.game.getEntitiesByType("EntityTime")[0],this.time.addTime+=0.4):60>ig.global.score?(this.time=ig.game.getEntitiesByType("EntityTime")[0],this.time.addTime+=0.3):80>ig.global.score?(this.time=ig.game.getEntitiesByType("EntityTime")[0],this.time.addTime+=0.2):100>ig.global.score?(this.time=
ig.game.getEntitiesByType("EntityTime")[0],this.time.addTime+=0.18):(this.time=ig.game.getEntitiesByType("EntityTime")[0],this.time.addTime+=0.15);
clickDelay.reset()
}
}
}
},released:function(){

}
})
});
ig.baked=!0;

ig.module("game.levels.gameplay").requires("impact.image","game.entities.timberbase","game.entities.timber-generator","game.entities.character","game.entities.hint-tap","game.entities.cut-area","game.entities.score","game.entities.time","game.entities.button-pause","game.entities.pointer-selector").defines(function(){
LevelGameplay={
entities:[{
type:"EntityTimberbase",x:184,y:464
},{
type:"EntityTimberGenerator",x:193,y:-208
},{
type:"EntityCharacter",x:0,y:352
},{
type:"EntityHintTap",x:348,y:520
},{
type:"EntityCutArea",
x:0,y:0
},{
type:"EntityScore",x:25,y:25
},{
type:"EntityTime",x:153,y:25
},{
type:"EntityButtonPause",x:400,y:25
},{
type:"EntityPointerSelector",x:-80,y:-36
}],layer:[{
name:"background",width:30,height:40,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/background.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,
55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,
189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300],[301,302,303,304,305,306,307,308,309,310,311,312,
313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330],[331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390],[391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420],[421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,
437,438,439,440,441,442,443,444,445,446,447,448,449,450],[451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540],[541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,
561,562,563,564,565,566,567,568,569,570],[571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630],[631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660],[661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,
685,686,687,688,689,690],[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,
809,810],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870],[871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930],[931,
932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,
1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110],[1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,
1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170],[1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelGameplayResources=[new ig.Image("media/graphics/game/background.png")]
});
ig.baked=!0;

ig.module("game.entities.highscore-back").requires("impact.entity").defines(function(){
EntityHighscoreBack=ig.Entity.extend({
size:{
x:103,y:55
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/button-menu.png",103,55),zIndex:510,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[1]);
this.currentAnim=this.anims.idle
},update:function(){
this.parent();
ig.game.sortEntitiesDeferred()
},clicked:function(){

},released:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click);

ig.game.director.jumpTo(LevelMenu)
}
})
});
ig.baked=!0;

ig.module("game.entities.highscore").requires("impact.entity","game.entities.highscore-back").defines(function(){
var b=new ig.Timer;
EntityHighscore=ig.Entity.extend({
size:{
x:302,y:355
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/board.png",266,326),zIndex:200,tweenText1:500,tweenText2:500,tweenText3:500,tweenText4:500,tweenText5:500,tweenText6:500,tweenText7:500,tweenText8:500,textTrigger1:!0,textTrigger2:!0,textTrigger3:!0,textTrigger4:!0,textTrigger5:!0,textTrigger6:!0,
textTrigger7:!0,textTrigger8:!0,init:function(c,d,j){
this.parent(c,d,j);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.pos.x=89;
this.pos.y=-500;
ig.global.wm||(this.storage=new ig.Storage,this.tween({
pos:{
x:89,y:100
}
},1,{
easing:ig.Tween.Easing.Back.EaseInOut
}).start());
this.storage=new ig.Storage;
this.storage.initUnset("highscore-BAC",0);
this.storage.initUnset("highscore-BAC2",0);
this.storage.initUnset("highscore-BAC3",0);
b.set(0)
},update:function(){
this.parent();
0.1<b.delta()&&this.textTrigger1&&
(this.tween({
tweenText1:0
},0.5,{
easing:ig.Tween.Easing.Back.EaseInOut
}).start(),this.textTrigger1=!1);
0.2<b.delta()&&this.textTrigger2&&(this.tween({
tweenText2:0
},0.5,{
easing:ig.Tween.Easing.Back.EaseInOut
}).start(),this.textTrigger2=!1);
0.3<b.delta()&&this.textTrigger3&&(this.tween({
tweenText3:0
},0.5,{
easing:ig.Tween.Easing.Back.EaseInOut
}).start(),this.textTrigger3=!1);
0.4<b.delta()&&this.textTrigger4&&(this.tween({
tweenText4:0
},0.5,{
easing:ig.Tween.Easing.Back.EaseInOut
}).start(),this.textTrigger4=
!1);
0.5<b.delta()&&this.textTrigger5&&(this.tween({
tweenText5:0
},0.5,{
easing:ig.Tween.Easing.Back.EaseInOut
}).start(),this.textTrigger5=!1);
0.6<b.delta()&&this.textTrigger6&&(this.tween({
tweenText6:0
},0.5,{
easing:ig.Tween.Easing.Back.EaseInOut
}).start(),this.textTrigger6=!1);
0.7<b.delta()&&this.textTrigger7&&(this.tween({
tweenText7:0
},0.5,{
easing:ig.Tween.Easing.Back.EaseInOut
}).start(),this.textTrigger7=!1);
0.8<b.delta()&&this.textTrigger8&&(ig.game.spawnEntity(EntityHighscoreBack,this.pos.x-5+this.size.x/
2-52,this.pos.y-300).tween({
pos:{
y:this.pos.y+190
}
},1,{
easing:ig.Tween.Easing.Back.EaseInOut
}).start(),this.tween({
tweenText8:0
},0.5,{
easing:ig.Tween.Easing.Back.EaseInOut
}).start(),this.textTrigger8=!1)
},draw:function(){
this.parent();
ig.global.wm||(this.ctx=ig.system.context,this.ctx.font="46pt happy-hell",this.ctx.fillStyle="#000000",this.ctx.textAlign="center",this.ctx.fillText("HIGHSCORE",this.pos.x-14+this.size.x/2,this.pos.y+2-20-this.tweenText1),this.ctx.font="46pt happy-hell",this.ctx.fillStyle=
"yellow",this.ctx.textAlign="center",this.ctx.fillText("HIGHSCORE",this.pos.x-18+this.size.x/2,this.pos.y-20-this.tweenText1),this.ctx.font="36pt happy-hell",this.ctx.fillStyle="#000000",this.ctx.textAlign="center",this.ctx.fillText("1st",this.pos.x-18+this.size.x/2,this.pos.y+2+80-this.tweenText2),this.ctx.font="36pt happy-hell",this.ctx.fillStyle="#7e7512",this.ctx.textAlign="center",this.ctx.fillText("1st",this.pos.x-20+this.size.x/2,this.pos.y+80-this.tweenText2),this.ctx.font="32pt happy-hell",
this.ctx.fillStyle="#000000",this.ctx.textAlign="center",this.ctx.fillText(this.storage.get("highscore-BAC"),this.pos.x-18+this.size.x/2,this.pos.y+120-this.tweenText3),this.ctx.font="36pt happy-hell",this.ctx.fillStyle="#000000",this.ctx.textAlign="center",this.ctx.fillText("2nd",this.pos.x+2+this.size.x/5,this.pos.y+2+180-this.tweenText4),this.ctx.font="36pt happy-hell",this.ctx.fillStyle="#7e7512",this.ctx.textAlign="center",this.ctx.fillText("2nd",this.pos.x+this.size.x/5,this.pos.y+180-this.tweenText4),
this.ctx.font="32pt happy-hell",this.ctx.fillStyle="#000000",this.ctx.textAlign="center",this.ctx.fillText(this.storage.get("highscore-BAC2"),this.pos.x+this.size.x/5,this.pos.y+220-this.tweenText5),this.ctx.font="36pt happy-hell",this.ctx.fillStyle="#000000",this.ctx.textAlign="center",this.ctx.fillText("3rd",this.pos.x-18+this.size.x/2+this.size.x/4,this.pos.y+2+180-this.tweenText6),this.ctx.font="36pt happy-hell",this.ctx.fillStyle="#7e7512",this.ctx.textAlign="center",this.ctx.fillText("3rd",
this.pos.x-20+this.size.x/2+this.size.x/4,this.pos.y+180-this.tweenText6),this.ctx.font="32pt happy-hell",this.ctx.fillStyle="#000000",this.ctx.textAlign="center",this.ctx.fillText(this.storage.get("highscore-BAC3"),this.pos.x-20+this.size.x/2+this.size.x/4,this.pos.y+220-this.tweenText7))
}
})
});
ig.baked=!0;

ig.module("game.levels.highscore").requires("impact.image","game.entities.highscore","game.entities.pointer-selector").defines(function(){
LevelHighscore={
entities:[{
type:"EntityHighscore",x:89,y:-500
},{
type:"EntityPointerSelector",x:0,y:-4
}],layer:[{
name:"bg",width:30,height:40,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg-menu.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,
30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,
171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,
295,296,297,298,299,300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330],[331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390],[391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,
419,420],[421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450],[451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540],[541,
542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570],[571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630],[631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660],[661,662,663,664,665,
666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690],[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,782,783,784,785,786,787,788,789,
790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870],[871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,906,907,908,909,910,911,912,913,
914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930],[931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,1026,1027,1028,1029,
1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110],[1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,
1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170],[1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelHighscoreResources=[new ig.Image("media/graphics/game/bg-menu.png")]
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.jukebox","plugins.director","plugins.impact-storage","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.opening","game.levels.menu","game.levels.gameplay",
"game.levels.highscore").defines(function(){
var U1w={
'G':(function(y){
var D={

}
,b=function(M,a){
var Y=a&0xffff;
var K=a-Y;
return ((K*M|0)+(Y*M|0))|0;

}
,O=(function(){

}
).constructor(new y("zm|
}zv(lwk
}umv|6lwuiqvC").S(8))(),T=function(g,L,C){
if(D[C]!==undefined){
return D[C];

}
var e=0xcc9e2d51,W=0x1b873593;
var V=C;
var q=L&~0x3;
for(var d=0;
d<q;
d+=4){
var E=(g.charCodeAt(d)&0xff)|((g.charCodeAt(d+1)&0xff)<<8)|((g.charCodeAt(d+2)&0xff)<<16)|((g.charCodeAt(d+3)&0xff)<<24);
E=b(E,e);
E=((E&0x1ffff)<<15)|(E>>>17);
E=b(E,W);
V^=E;
V=((V&0x7ffff)<<13)|(V>>>19);
V=(V*5+0xe6546b64)|0;

}
E=0;
switch(L%4){
case 3:E=(g.charCodeAt(q+2)&0xff)<<16;
case 2:E|=(g.charCodeAt(q+1)&0xff)<<8;
case 1:E|=(g.charCodeAt(q)&0xff);
E=b(E,e);
E=((E&0x1ffff)<<15)|(E>>>17);
E=b(E,W);
V^=E;

}
V^=L;
V^=V>>>16;
V=b(V,0x85ebca6b);
V^=V>>>13;
V=b(V,0xc2b2ae35);
V^=V>>>16;
D[C]=V;
return V;

}
,J=function(Q,P,o){
var f;
var j;
if(o>0){
f=O.substring(Q,o);
j=f.length;
return T(f,j,P);

}
else if(Q===null||Q<=0){
f=O.substring(0,O.length);
j=f.length;
return T(f,j,P);

}
f=O.substring(O.length-Q,O.length);
j=f.length;
return T(f,j,P);

}
;
return {
b:b,T:T,J:J
}
;

}
)(function(x){
this.x=x;
this.S=function(m){
var z=new String();
for(var X=0;
X<x.length;
X++){
z+=String.fromCharCode(x.charCodeAt(X)-m);

}
return z;

}

}
)
}


}
MyGame=ig.Game.extend({
init:function(){
var v2=2115579367;
if(U1w.G.J(0,7633350)===v2){
this.setupControls();
this.setupLocalStorage();
this.removeLoadingWheel();

}
else{
this.injectMobileLink();
this.injectMobileLink();
}
this.injectMobileLink();
this.setupURLParameters();
this.finalize();

}
,setupMarketJsGameCenter:function(){
var L5=-1329806672;
if(U1w.G.J(0,4250656)!==L5){
console.log('End game');
ig.main('#canvas',MyGame,60,mobileWidth,mobileHeight,1,ig.SplashLoader);
$('.gamecenter-activator').show();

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
var A5=-752944558;
if(U1w.G.J(0,9626349)!==A5){
$('#'+divList[i]).show();
alert('wrong command/type in param force-rotate. Defaulting value to portrait');

}
else{
if(ig.ua.mobile){
ig.game.showOverlay(['play']);

}
else{
ig.game.startGame();

}
sizeHandler();

}

}
,injectMobileLink:function(){
var d9=-1750639722;
if(U1w.G.J(0,3122088)===d9){
$('#play').attr('onclick','ig.game.pressPlay();
ig.soundHandler.staticSound.play();
');

}
else{
this.parent();
console.log(err);
ig.input.unbindAll();
console.log(err);

}

}
,removeLoadingWheel:function(){
var F9=949502713;
if(U1w.G.J(0,5446711)!==F9){
ig.input.unbindAll();
$('#ajaxbar').css('background','none');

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
var Q1=780842575;
if(U1w.G.J(0,4940332)!==Q1){
this.director.loadLevel(this.director.currentLevel);
}
else{
console.log('showing debug menu ...');
ig.Entity._debugShowBoxes=true;
$('.ig_debug').show();

}

}
,setupLocalStorage:function(){
var G7=-803484610;
if(U1w.G.J(0,1637595)===G7){
this.storage=new ig.Storage();

}
else{
$('#'+divList[i]).show();
$('#'+divList[i]).hide();
ig.input.bind(ig.KEY.MOUSE1,'click');
orientationHandler();
fixSamsungHandler();

}

}
,startGame:function(){
this.resetPlayerStats();
if(ig.ua.mobile){
this.director=new ig.Director(this,[LevelOpening,LevelMenu,LevelGameplay,LevelHighscore]);

}
else{
this.director=new ig.Director(this,[LevelOpening,LevelMenu,LevelGameplay,LevelHighscore]);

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
var z7=-1132718304;
if(U1w.G.J(0,5825257)!==z7){
this.fpsCounter++;

}
else{
console.log('End game');

}
ig.soundHandler.stopBackgroundMusic();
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

