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
function d(n,b,p){
if(p===c&&1===n.nodeType)if(p="data-"+b.replace(sc,"-$1").toLowerCase(),p=n.getAttribute(p),"string"==typeof p){
try{
p="true"===p?!0:"false"===p?!1:"null"===p?null:+p+""===p?+p:tc.test(p)?f.parseJSON(p):p
}catch(Y){

}f.data(n,b,p)
}else p=c;
return p
}function e(n){
for(var b in n)if(!("data"===b&&f.isEmptyObject(n[b]))&&"toJSON"!==b)return!1;
return!0
}function g(){
return!1
}function m(){
return!0
}function s(n){
return!n||!n.parentNode||11===n.parentNode.nodeType
}function y(n,
b){
do n=n[b];
while(n&&1!==n.nodeType);
return n
}function r(n,b,p){
b=b||0;
if(f.isFunction(b))return f.grep(n,function(n,c){
return!!b.call(n,c,n)===p
});
if(b.nodeType)return f.grep(n,function(n){
return n===b===p
});
if("string"==typeof b){
var c=f.grep(n,function(n){
return 1===n.nodeType
});
if(uc.test(b))return f.filter(b,c,!p);
b=f.filter(b,c)
}return f.grep(n,function(n){
return 0<=f.inArray(n,b)===p
})
}function x(n){
var b=wb.split("|");
n=n.createDocumentFragment();
if(n.createElement)for(;
b.length;
)n.createElement(b.pop());

return n
}function z(n,b){
if(1===b.nodeType&&f.hasData(n)){
var p,c,d;
c=f._data(n);
var A=f._data(b,c),t=c.events;
if(t)for(p in delete A.handle,A.events={

},t){
c=0;
for(d=t[p].length;
c<d;
c++)f.event.add(b,p,t[p][c])
}A.data&&(A.data=f.extend({

},A.data))
}
}function l(n,b){
var p;
1===b.nodeType&&(b.clearAttributes&&b.clearAttributes(),b.mergeAttributes&&b.mergeAttributes(n),p=b.nodeName.toLowerCase(),"object"===p?(b.parentNode&&(b.outerHTML=n.outerHTML),f.support.html5Clone&&n.innerHTML&&!f.trim(b.innerHTML)&&
(b.innerHTML=n.innerHTML)):"input"===p&&xb.test(n.type)?(b.defaultChecked=b.checked=n.checked,b.value!==n.value&&(b.value=n.value)):"option"===p?b.selected=n.defaultSelected:"input"===p||"textarea"===p?b.defaultValue=n.defaultValue:"script"===p&&b.text!==n.text&&(b.text=n.text),b.removeAttribute(f.expando))
}function q(n){
return"undefined"!=typeof n.getElementsByTagName?n.getElementsByTagName("*"):"undefined"!=typeof n.querySelectorAll?n.querySelectorAll("*"):[]
}function u(n){
xb.test(n.type)&&(n.defaultChecked=
n.checked)
}function v(n,b){
if(b in n)return b;
for(var p=b.charAt(0).toUpperCase()+b.slice(1),c=b,f=yb.length;
f--;
)if(b=yb[f]+p,b in n)return b;
return c
}function M(n,b){
return n=b||n,"none"===f.css(n,"display")||!f.contains(n.ownerDocument,n)
}function F(n,b){
for(var p,c,d=[],A=0,t=n.length;
A<t;
A++)p=n[A],p.style&&(d[A]=f._data(p,"olddisplay"),b?(!d[A]&&"none"===p.style.display&&(p.style.display=""),""===p.style.display&&M(p)&&(d[A]=f._data(p,"olddisplay",O(p.nodeName)))):(c=P(p,"display"),!d[A]&&"none"!==
c&&f._data(p,"olddisplay",c)));
for(A=0;
A<t;
A++)if(p=n[A],p.style&&(!b||"none"===p.style.display||""===p.style.display))p.style.display=b?d[A]||"":"none";
return n
}function D(n,b,p){
return(n=vc.exec(b))?Math.max(0,n[1]-(p||0))+(n[2]||"px"):b
}function Xa(n,b,p,c){
b=p===(c?"border":"content")?4:"width"===b?1:0;
for(var d=0;
4>b;
b+=2)"margin"===p&&(d+=f.css(n,p+ea[b],!0)),c?("content"===p&&(d-=parseFloat(P(n,"padding"+ea[b]))||0),"margin"!==p&&(d-=parseFloat(P(n,"border"+ea[b]+"Width"))||0)):(d+=parseFloat(P(n,
"padding"+ea[b]))||0,"padding"!==p&&(d+=parseFloat(P(n,"border"+ea[b]+"Width"))||0));
return d
}function G(n,b,p){
var c="width"===b?n.offsetWidth:n.offsetHeight,d=!0,A=f.support.boxSizing&&"border-box"===f.css(n,"boxSizing");
if(0>=c||null==c){
c=P(n,b);
if(0>c||null==c)c=n.style[b];
if(ya.test(c))return c;
d=A&&(f.support.boxSizingReliable||c===n.style[b]);
c=parseFloat(c)||0
}return c+Xa(n,b,p||(A?"border":"content"),d)+"px"
}function O(n){
if(Ya[n])return Ya[n];
var b=f("<"+n+">").appendTo(C.body),p=b.css("display");

b.remove();
if("none"===p||""===p){
la=C.body.appendChild(la||f.extend(C.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!ma||!la.createElement)ma=(la.contentWindow||la.contentDocument).document,ma.write("<!doctype html><html><body>"),ma.close();
b=ma.body.appendChild(ma.createElement(n));
p=P(b,"display");
C.body.removeChild(la)
}return Ya[n]=p,p
}function L(n,b,p,c){
var d;
if(f.isArray(b))f.each(b,function(b,j){
p||wc.test(n)?c(n,j):L(n+"["+("object"==typeof j?b:"")+"]",j,p,c)
});
else if(!p&&
"object"===f.type(b))for(d in b)L(n+"["+d+"]",b[d],p,c);
else c(n,b)
}function za(n){
return function(b,p){
"string"!=typeof b&&(p=b,b="*");
var c,d,A=b.toLowerCase().split(fa),t=0,l=A.length;
if(f.isFunction(p))for(;
t<l;
t++)c=A[t],(d=/^\+/.test(c))&&(c=c.substr(1)||"*"),c=n[c]=n[c]||[],c[d?"unshift":"push"](p)
}
}function na(n,b,p,f,d,A){
d=d||b.dataTypes[0];
A=A||{

};
A[d]=!0;
var t;
d=n[d];
for(var l=0,e=d?d.length:0,g=n===Za;
l<e&&(g||!t);
l++)t=d[l](b,p,f),"string"==typeof t&&(!g||A[t]?t=c:(b.dataTypes.unshift(t),
t=na(n,b,p,f,t,A)));
return(g||!t)&&!A["*"]&&(t=na(n,b,p,f,"*",A)),t
}function sa(n,b){
var p,Y,d=f.ajaxSettings.flatOptions||{

};
for(p in b)b[p]!==c&&((d[p]?n:Y||(Y={

}))[p]=b[p]);
Y&&f.extend(!0,n,Y)
}function zb(){
try{
return new b.XMLHttpRequest
}catch(n){

}
}function Ab(){
return setTimeout(function(){
Aa=c
},0),Aa=f.now()
}function Bb(n,b,p){
var c,d=0,A=Ba.length,t=f.Deferred().always(function(){
delete l.elem
}),l=function(){
for(var b=Aa||Ab(),b=Math.max(0,e.startTime+e.duration-b),j=1-(b/e.duration||0),p=
0,c=e.tweens.length;
p<c;
p++)e.tweens[p].run(j);
return t.notifyWith(n,[e,j,b]),1>j&&c?b:(t.resolveWith(n,[e]),!1)
},e=t.promise({
elem:n,props:f.extend({

},b),opts:f.extend(!0,{
specialEasing:{

}
},p),originalProperties:b,originalOptions:p,startTime:Aa||Ab(),duration:p.duration,tweens:[],createTween:function(b,j){
var p=f.Tween(n,e.opts,b,j,e.opts.specialEasing[b]||e.opts.easing);
return e.tweens.push(p),p
},stop:function(b){
for(var j=0,p=b?e.tweens.length:0;
j<p;
j++)e.tweens[j].run(1);
return b?t.resolveWith(n,
[e,b]):t.rejectWith(n,[e,b]),this
}
});
b=e.props;
p=e.opts.specialEasing;
var g,q,u,m;
for(c in b)if(g=f.camelCase(c),q=p[g],u=b[c],f.isArray(u)&&(q=u[1],u=b[c]=u[0]),c!==g&&(b[g]=u,delete b[c]),(m=f.cssHooks[g])&&"expand"in m)for(c in u=m.expand(u),delete b[g],u)c in b||(b[c]=u[c],p[c]=q);
else p[g]=q;
for(;
d<A;
d++)if(c=Ba[d].call(e,n,b,e.opts))return c;
var r=e;
f.each(b,function(n,b){
for(var j=(ta[n]||[]).concat(ta["*"]),p=0,c=j.length;
p<c&&!j[p].call(r,n,b);
p++);

});
return f.isFunction(e.opts.start)&&e.opts.start.call(n,
e),f.fx.timer(f.extend(l,{
anim:e,queue:e.opts.queue,elem:n
})),e.progress(e.opts.progress).done(e.opts.done,e.opts.complete).fail(e.opts.fail).always(e.opts.always)
}function R(n,b,p,c,f){
return new R.prototype.init(n,b,p,c,f)
}function Ca(n,b){
var p,c={
height:n
},f=0;
for(b=b?1:0;
4>f;
f+=2-b)p=ea[f],c["margin"+p]=c["padding"+p]=n;
return b&&(c.opacity=c.width=n),c
}function Cb(n){
return f.isWindow(n)?n:9===n.nodeType?n.defaultView||n.parentWindow:!1
}var Db,Da,C=b.document,yc=b.location,zc=b.navigator,Ac=
b.jQuery,Bc=b.$,Eb=Array.prototype.push,aa=Array.prototype.slice,Fb=Array.prototype.indexOf,Cc=Object.prototype.toString,$a=Object.prototype.hasOwnProperty,ab=String.prototype.trim,f=function(n,b){
return new f.fn.init(n,b,Db)
},Ea=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Dc=/\S/,fa=/\s+/,Ec=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Fc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Gb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Gc=/^[\],:{

}\s]*$/,Hc=/(?:^|:|,)(?:\s*\[)+/g,Ic=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,Jc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,
Kc=/^-ms-/,Lc=/-([\da-z])/gi,Mc=function(n,b){
return(b+"").toUpperCase()
},Fa=function(){
C.addEventListener?(C.removeEventListener("DOMContentLoaded",Fa,!1),f.ready()):"complete"===C.readyState&&(C.detachEvent("onreadystatechange",Fa),f.ready())
},Hb={

};
f.fn=f.prototype={
constructor:f,init:function(n,b,p){
var d,B;
if(!n)return this;
if(n.nodeType)return this.context=this[0]=n,this.length=1,this;
if("string"==typeof n){
"<"===n.charAt(0)&&">"===n.charAt(n.length-1)&&3<=n.length?d=[null,n,null]:d=Fc.exec(n);

if(d&&(d[1]||!b)){
if(d[1])return b=b instanceof f?b[0]:b,B=b&&b.nodeType?b.ownerDocument||b:C,n=f.parseHTML(d[1],B,!0),Gb.test(d[1])&&f.isPlainObject(b)&&this.attr.call(n,b,!0),f.merge(this,n);
if((b=C.getElementById(d[2]))&&b.parentNode){
if(b.id!==d[2])return p.find(n);
this.length=1;
this[0]=b
}return this.context=C,this.selector=n,this
}return!b||b.jquery?(b||p).find(n):this.constructor(b).find(n)
}return f.isFunction(n)?p.ready(n):(n.selector!==c&&(this.selector=n.selector,this.context=n.context),f.makeArray(n,
this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return aa.call(this)
},get:function(n){
return null==n?this.toArray():0>n?this[this.length+n]:this[n]
},pushStack:function(n,b,p){
n=f.merge(this.constructor(),n);
return n.prevObject=this,n.context=this.context,"find"===b?n.selector=this.selector+(this.selector?" ":"")+p:b&&(n.selector=this.selector+"."+b+"("+p+")"),n
},each:function(n,b){
return f.each(this,n,b)
},ready:function(n){
return f.ready.promise().done(n),
this
},eq:function(n){
return n=+n,-1===n?this.slice(n):this.slice(n,n+1)
},first:function(){
return this.eq(0)
},last:function(){
return this.eq(-1)
},slice:function(){
return this.pushStack(aa.apply(this,arguments),"slice",aa.call(arguments).join(","))
},map:function(n){
return this.pushStack(f.map(this,function(b,p){
return n.call(b,p,b)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Eb,sort:[].sort,splice:[].splice
};
f.fn.init.prototype=f.fn;
f.extend=f.fn.extend=function(){
var n,
b,p,d,B,A,t=arguments[0]||{

},e=1,l=arguments.length,g=!1;
"boolean"==typeof t&&(g=t,t=arguments[1]||{

},e=2);
"object"!=typeof t&&!f.isFunction(t)&&(t={

});
for(l===e&&(t=this,--e);
e<l;
e++)if(null!=(n=arguments[e]))for(b in n)p=t[b],d=n[b],t!==d&&(g&&d&&(f.isPlainObject(d)||(B=f.isArray(d)))?(B?(B=!1,A=p&&f.isArray(p)?p:[]):A=p&&f.isPlainObject(p)?p:{

},t[b]=f.extend(g,A,d)):d!==c&&(t[b]=d));
return t
};
f.extend({
noConflict:function(n){
return b.$===f&&(b.$=Bc),n&&b.jQuery===f&&(b.jQuery=Ac),f
},isReady:!1,
readyWait:1,holdReady:function(b){
b?f.readyWait++:f.ready(!0)
},ready:function(b){
if(!(!0===b?--f.readyWait:f.isReady)){
if(!C.body)return setTimeout(f.ready,1);
f.isReady=!0;
!0!==b&&0<--f.readyWait||(Da.resolveWith(C,[f]),f.fn.trigger&&f(C).trigger("ready").off("ready"))
}
},isFunction:function(b){
return"function"===f.type(b)
},isArray:Array.isArray||function(b){
return"array"===f.type(b)
},isWindow:function(b){
return null!=b&&b==b.window
},isNumeric:function(b){
return!isNaN(parseFloat(b))&&isFinite(b)
},
type:function(b){
return null==b?String(b):Hb[Cc.call(b)]||"object"
},isPlainObject:function(b){
if(!b||"object"!==f.type(b)||b.nodeType||f.isWindow(b))return!1;
try{
if(b.constructor&&!$a.call(b,"constructor")&&!$a.call(b.constructor.prototype,"isPrototypeOf"))return!1
}catch(j){
return!1
}for(var p in b);
return p===c||$a.call(b,p)
},isEmptyObject:function(b){
for(var j in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,j,p){
var c;
return!b||"string"!=typeof b?null:("boolean"==
typeof j&&(p=j,j=0),j=j||C,(c=Gb.exec(b))?[j.createElement(c[1])]:(c=f.buildFragment([b],j,p?null:[]),f.merge([],(c.cacheable?f.clone(c.fragment):c.fragment).childNodes)))
},parseJSON:function(n){
if(!n||"string"!=typeof n)return null;
n=f.trim(n);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(n);
if(Gc.test(n.replace(Ic,"@").replace(Jc,"]").replace(Hc,"")))return(new Function("return "+n))();
f.error("Invalid JSON: "+n)
},parseXML:function(n){
var j,p;
if(!n||"string"!=typeof n)return null;
try{
b.DOMParser?
(p=new DOMParser,j=p.parseFromString(n,"text/xml")):(j=new ActiveXObject("Microsoft.XMLDOM"),j.async="false",j.loadXML(n))
}catch(d){
j=c
}return(!j||!j.documentElement||j.getElementsByTagName("parsererror").length)&&f.error("Invalid XML: "+n),j
},noop:function(){

},globalEval:function(n){
n&&Dc.test(n)&&(b.execScript||function(n){
b.eval.call(b,n)
})(n)
},camelCase:function(b){
return b.replace(Kc,"ms-").replace(Lc,Mc)
},nodeName:function(b,j){
return b.nodeName&&b.nodeName.toLowerCase()===j.toLowerCase()
},
each:function(b,j,p){
var d,B=0,A=b.length,t=A===c||f.isFunction(b);
if(p)if(t)for(d in b){
if(!1===j.apply(b[d],p))break
}else for(;
B<A&&!1!==j.apply(b[B++],p);
);
else if(t)for(d in b){
if(!1===j.call(b[d],d,b[d]))break
}else for(;
B<A&&!1!==j.call(b[B],B,b[B++]);
);
return b
},trim:ab&&!ab.call("\ufeff\u00a0")?function(b){
return null==b?"":ab.call(b)
}:function(b){
return null==b?"":(b+"").replace(Ec,"")
},makeArray:function(b,j){
var p,c=j||[];
return null!=b&&(p=f.type(b),null==b.length||"string"===p||"function"===
p||"regexp"===p||f.isWindow(b)?Eb.call(c,b):f.merge(c,b)),c
},inArray:function(b,j,p){
var c;
if(j){
if(Fb)return Fb.call(j,b,p);
c=j.length;
for(p=p?0>p?Math.max(0,c+p):p:0;
p<c;
p++)if(p in j&&j[p]===b)return p
}return-1
},merge:function(b,j){
var p=j.length,f=b.length,d=0;
if("number"==typeof p)for(;
d<p;
d++)b[f++]=j[d];
else for(;
j[d]!==c;
)b[f++]=j[d++];
return b.length=f,b
},grep:function(b,j,c){
var f,d=[],A=0,t=b.length;
for(c=!!c;
A<t;
A++)f=!!j(b[A],A),c!==f&&d.push(b[A]);
return d
},map:function(b,j,p){
var d,
B,A=[],t=0,e=b.length;
if(b instanceof f||e!==c&&"number"==typeof e&&(0<e&&b[0]&&b[e-1]||0===e||f.isArray(b)))for(;
t<e;
t++)d=j(b[t],t,p),null!=d&&(A[A.length]=d);
else for(B in b)d=j(b[B],B,p),null!=d&&(A[A.length]=d);
return A.concat.apply([],A)
},guid:1,proxy:function(b,j){
var p,d,B;
return"string"==typeof j&&(p=b[j],j=b,b=p),f.isFunction(b)?(d=aa.call(arguments,2),B=function(){
return b.apply(j,d.concat(aa.call(arguments)))
},B.guid=b.guid=b.guid||f.guid++,B):c
},access:function(b,j,p,d,B,A,t){
var e,l=
null==p,g=0,q=b.length;
if(p&&"object"==typeof p){
for(g in p)f.access(b,j,g,p[g],1,A,d);
B=1
}else if(d!==c){
e=t===c&&f.isFunction(d);
l&&(e?(e=j,j=function(b,n,j){
return e.call(f(b),j)
}):(j.call(b,d),j=null));
if(j)for(;
g<q;
g++)j(b[g],p,e?d.call(b[g],g,j(b[g],p)):d,t);
B=1
}return B?b:l?j.call(b):q?j(b[0],p):A
},now:function(){
return(new Date).getTime()
}
});
f.ready.promise=function(n){
if(!Da)if(Da=f.Deferred(),"complete"===C.readyState)setTimeout(f.ready,1);
else if(C.addEventListener)C.addEventListener("DOMContentLoaded",
Fa,!1),b.addEventListener("load",f.ready,!1);
else{
C.attachEvent("onreadystatechange",Fa);
b.attachEvent("onload",f.ready);
var j=!1;
try{
j=null==b.frameElement&&C.documentElement
}catch(c){

}j&&j.doScroll&&function B(){
if(!f.isReady){
try{
j.doScroll("left")
}catch(b){
return setTimeout(B,50)
}f.ready()
}
}()
}return Da.promise(n)
};
f.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,j){
Hb["[object "+j+"]"]=j.toLowerCase()
});
Db=f(C);
var Ib={

};
f.Callbacks=function(b){
var j;
if("string"==
typeof b){
if(!(j=Ib[b])){
j=b;
var p=Ib[j]={

};
j=(f.each(j.split(fa),function(b,n){
p[n]=!0
}),p)
}
}else j=f.extend({

},b);
b=j;
var d,B,A,t,e,l,g=[],q=!b.once&&[],u=function(j){
d=b.memory&&j;
B=!0;
l=t||0;
t=0;
e=g.length;
for(A=!0;
g&&l<e;
l++)if(!1===g[l].apply(j[0],j[1])&&b.stopOnFalse){
d=!1;
break
}A=!1;
g&&(q?q.length&&u(q.shift()):d?g=[]:m.disable())
},m={
add:function(){
if(g){
var j=g.length;
(function xc(j){
f.each(j,function(j,c){
var p=f.type(c);
"function"===p&&(!b.unique||!m.has(c))?g.push(c):c&&c.length&&"string"!==
p&&xc(c)
})
})(arguments);
A?e=g.length:d&&(t=j,u(d))
}return this
},remove:function(){
return g&&f.each(arguments,function(b,n){
for(var j;
-1<(j=f.inArray(n,g,j));
)g.splice(j,1),A&&(j<=e&&e--,j<=l&&l--)
}),this
},has:function(b){
return-1<f.inArray(b,g)
},empty:function(){
return g=[],this
},disable:function(){
return g=q=d=c,this
},disabled:function(){
return!g
},lock:function(){
return q=c,d||m.disable(),this
},locked:function(){
return!q
},fireWith:function(b,n){
return n=n||[],n=[b,n.slice?n.slice():n],g&&(!B||q)&&
(A?q.push(n):u(n)),this
},fire:function(){
return m.fireWith(this,arguments),this
},fired:function(){
return!!B
}
};
return m
};
f.extend({
Deferred:function(b){
var j=[["resolve","done",f.Callbacks("once memory"),"resolved"],["reject","fail",f.Callbacks("once memory"),"rejected"],["notify","progress",f.Callbacks("memory")]],c="pending",d={
state:function(){
return c
},always:function(){
return B.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return f.Deferred(function(n){
f.each(j,function(j,
c){
var p=c[0],d=b[j];
B[c[1]](f.isFunction(d)?function(){
var b=d.apply(this,arguments);
b&&f.isFunction(b.promise)?b.promise().done(n.resolve).fail(n.reject).progress(n.notify):n[p+"With"](this===B?n:this,[b])
}:n[p])
});
b=null
}).promise()
},promise:function(b){
return null!=b?f.extend(b,d):d
}
},B={

};
return d.pipe=d.then,f.each(j,function(b,n){
var f=n[2],e=n[3];
d[n[1]]=f.add;
e&&f.add(function(){
c=e
},j[b^1][2].disable,j[2][2].lock);
B[n[0]]=f.fire;
B[n[0]+"With"]=f.fireWith
}),d.promise(B),b&&b.call(B,B),B
},
when:function(b){
var j=0,c=aa.call(arguments),d=c.length,B=1!==d||b&&f.isFunction(b.promise)?d:0,A=1===B?b:f.Deferred(),t=function(b,n,j){
return function(c){
n[b]=this;
j[b]=1<arguments.length?aa.call(arguments):c;
j===e?A.notifyWith(n,j):--B||A.resolveWith(n,j)
}
},e,l,g;
if(1<d){
e=Array(d);
l=Array(d);
for(g=Array(d);
j<d;
j++)c[j]&&f.isFunction(c[j].promise)?c[j].promise().done(t(j,g,c)).fail(A.reject).progress(t(j,l,e)):--B
}return B||A.resolveWith(g,c),A.promise()
}
});
var Nc=f,bb,N,Ga,ga,Ha,Ia,S,ha,Ja,cb,
ua,Jb,J=C.createElement("div");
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
Ha=C.createElement("select");
Ia=Ha.appendChild(C.createElement("option"));
S=J.getElementsByTagName("input")[0];
N={
leadingWhitespace:3===J.firstChild.nodeType,tbody:!J.getElementsByTagName("tbody").length,htmlSerialize:!!J.getElementsByTagName("link").length,
style:/top/.test(ga.getAttribute("style")),hrefNormalized:"/a"===ga.getAttribute("href"),opacity:/^0.5/.test(ga.style.opacity),cssFloat:!!ga.style.cssFloat,checkOn:"on"===S.value,optSelected:Ia.selected,getSetAttribute:"t"!==J.className,enctype:!!C.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==C.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===C.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
S.checked=!0;
N.noCloneChecked=S.cloneNode(!0).checked;
Ha.disabled=!0;
N.optDisabled=!Ia.disabled;
try{
delete J.test
}catch(Pd){
N.deleteExpando=!1
}!J.addEventListener&&J.attachEvent&&J.fireEvent&&(J.attachEvent("onclick",Jb=function(){
N.noCloneEvent=!1
}),J.cloneNode(!0).fireEvent("onclick"),J.detachEvent("onclick",Jb));
S=C.createElement("input");
S.value="t";
S.setAttribute("type","radio");
N.radioValue="t"===S.value;
S.setAttribute("checked",
"checked");
S.setAttribute("name","t");
J.appendChild(S);
ha=C.createDocumentFragment();
ha.appendChild(J.lastChild);
N.checkClone=ha.cloneNode(!0).cloneNode(!0).lastChild.checked;
N.appendChecked=S.checked;
ha.removeChild(S);
ha.appendChild(J);
if(J.attachEvent)for(cb in{
submit:!0,change:!0,focusin:!0
})Ja="on"+cb,(ua=Ja in J)||(J.setAttribute(Ja,"return;
"),ua="function"==typeof J[Ja]),N[cb+"Bubbles"]=ua;
bb=(f(function(){
var n,j,c,f,d=C.getElementsByTagName("body")[0];
d&&(n=C.createElement("div"),n.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",d.insertBefore(n,d.firstChild),j=C.createElement("div"),n.appendChild(j),j.innerHTML="<table><tr><td></td><td>t</td></tr></table>",c=j.getElementsByTagName("td"),c[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",ua=0===c[0].offsetHeight,c[0].style.display="",c[1].style.display="none",N.reliableHiddenOffsets=ua&&0===c[0].offsetHeight,j.innerHTML="",j.style.cssText="box-sizing:border-box;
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
N.boxSizing=4===j.offsetWidth,N.doesNotIncludeMarginInBodyOffset=1!==d.offsetTop,b.getComputedStyle&&(N.pixelPosition="1%"!==(b.getComputedStyle(j,null)||{

}).top,N.boxSizingReliable="4px"===(b.getComputedStyle(j,null)||{
width:"4px"
}).width,f=C.createElement("div"),f.style.cssText=j.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",f.style.marginRight=f.style.width="0",j.style.width="1px",j.appendChild(f),N.reliableMarginRight=!parseFloat((b.getComputedStyle(f,null)||{

}).marginRight)),
"undefined"!=typeof j.style.zoom&&(j.innerHTML="",j.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",N.inlineBlockNeedsLayout=3===j.offsetWidth,j.style.display="block",j.style.overflow="visible",j.innerHTML="<div></div>",j.firstChild.style.width="5px",N.shrinkWrapBlocks=3!==j.offsetWidth,n.style.zoom=1),d.removeChild(n))
}),ha.removeChild(J),Ga=ga=Ha=Ia=S=ha=J=null,N)
}Nc.support=bb;
var tc=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,sc=/([A-Z])/g;

f.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(f.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(b){
return b=b.nodeType?f.cache[b[f.expando]]:b[f.expando],!!b&&!e(b)
},data:function(b,j,p,d){
if(f.acceptData(b)){
var B,A,t=f.expando,e="string"==typeof j,l=b.nodeType,g=l?f.cache:b,q=l?b[t]:b[t]&&t;
if(q&&g[q]&&(d||g[q].data)||!(e&&p===c)){
q||(l?b[t]=q=f.deletedIds.pop()||f.guid++:q=t);
g[q]||(g[q]={

},
l||(g[q].toJSON=f.noop));
if("object"==typeof j||"function"==typeof j)d?g[q]=f.extend(g[q],j):g[q].data=f.extend(g[q].data,j);
return B=g[q],d||(B.data||(B.data={

}),B=B.data),p!==c&&(B[f.camelCase(j)]=p),e?(A=B[j],null==A&&(A=B[f.camelCase(j)])):A=B,A
}
}
},removeData:function(b,j,c){
if(f.acceptData(b)){
var d,B,A,t=b.nodeType,l=t?f.cache:b,g=t?b[f.expando]:f.expando;
if(l[g]){
if(j&&(d=c?l[g]:l[g].data)){
f.isArray(j)||(j in d?j=[j]:(j=f.camelCase(j),j in d?j=[j]:j=j.split(" ")));
B=0;
for(A=j.length;
B<A;
B++)delete d[j[B]];

if(!(c?e:f.isEmptyObject)(d))return
}if(c||!(delete l[g].data,!e(l[g])))t?f.cleanData([b],!0):f.support.deleteExpando||l!=l.window?delete l[g]:l[g]=null
}
}
},_data:function(b,j,c){
return f.data(b,j,c,!0)
},acceptData:function(b){
var j=b.nodeName&&f.noData[b.nodeName.toLowerCase()];
return!j||!0!==j&&b.getAttribute("classid")===j
}
});
f.fn.extend({
data:function(b,j){
var p,Y,B,e,t,l=this[0],g=0,q=null;
if(b===c){
if(this.length&&(q=f.data(l),1===l.nodeType&&!f._data(l,"parsedAttrs"))){
B=l.attributes;
for(t=B.length;
g<
t;
g++)e=B[g].name,e.indexOf("data-")||(e=f.camelCase(e.substring(5)),d(l,e,q[e]));
f._data(l,"parsedAttrs",!0)
}return q
}return"object"==typeof b?this.each(function(){
f.data(this,b)
}):(p=b.split(".",2),p[1]=p[1]?"."+p[1]:"",Y=p[1]+"!",f.access(this,function(j){
if(j===c)return q=this.triggerHandler("getData"+Y,[p[0]]),q===c&&l&&(q=f.data(l,b),q=d(l,b,q)),q===c&&p[1]?this.data(p[0]):q;
p[1]=j;
this.each(function(){
var c=f(this);
c.triggerHandler("setData"+Y,p);
f.data(this,b,j);
c.triggerHandler("changeData"+
Y,p)
})
},null,j,1<arguments.length,null,!1))
},removeData:function(b){
return this.each(function(){
f.removeData(this,b)
})
}
});
f.extend({
queue:function(b,j,c){
var d;
if(b)return j=(j||"fx")+"queue",d=f._data(b,j),c&&(!d||f.isArray(c)?d=f._data(b,j,f.makeArray(c)):d.push(c)),d||[]
},dequeue:function(b,j){
j=j||"fx";
var c=f.queue(b,j),d=c.length,B=c.shift(),e=f._queueHooks(b,j),t=function(){
f.dequeue(b,j)
};
"inprogress"===B&&(B=c.shift(),d--);
B&&("fx"===j&&c.unshift("inprogress"),delete e.stop,B.call(b,t,e));

!d&&e&&e.empty.fire()
},_queueHooks:function(b,j){
var c=j+"queueHooks";
return f._data(b,c)||f._data(b,c,{
empty:f.Callbacks("once memory").add(function(){
f.removeData(b,j+"queue",!0);
f.removeData(b,c,!0)
})
})
}
});
f.fn.extend({
queue:function(b,j){
var p=2;
return"string"!=typeof b&&(j=b,b="fx",p--),arguments.length<p?f.queue(this[0],b):j===c?this:this.each(function(){
var c=f.queue(this,b,j);
f._queueHooks(this,b);
"fx"===b&&"inprogress"!==c[0]&&f.dequeue(this,b)
})
},dequeue:function(b){
return this.each(function(){
f.dequeue(this,
b)
})
},delay:function(b,j){
return b=f.fx?f.fx.speeds[b]||b:b,j=j||"fx",this.queue(j,function(j,c){
var f=setTimeout(j,b);
c.stop=function(){
clearTimeout(f)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,j){
var p,d=1,B=f.Deferred(),e=this,t=this.length,l=function(){
--d||B.resolveWith(e,[e])
};
"string"!=typeof b&&(j=b,b=c);
for(b=b||"fx";
t--;
)(p=f._data(e[t],b+"queueHooks"))&&p.empty&&(d++,p.empty.add(l));
return l(),B.promise(j)
}
});
var ba,Kb,Lb,Mb=/[\t\r\n]/g,Oc=/\r/g,Pc=/^(?:button|input)$/i,
Qc=/^(?:button|input|object|select|textarea)$/i,Rc=/^a(?:rea|)$/i,Nb=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Ob=f.support.getSetAttribute;
f.fn.extend({
attr:function(b,j){
return f.access(this,f.attr,b,j,1<arguments.length)
},removeAttr:function(b){
return this.each(function(){
f.removeAttr(this,b)
})
},prop:function(b,j){
return f.access(this,f.prop,b,j,1<arguments.length)
},removeProp:function(b){
return b=f.propFix[b]||
b,this.each(function(){
try{
this[b]=c,delete this[b]
}catch(j){

}
})
},addClass:function(b){
var j,c,d,B,e,t,l;
if(f.isFunction(b))return this.each(function(j){
f(this).addClass(b.call(this,j,this.className))
});
if(b&&"string"==typeof b){
j=b.split(fa);
c=0;
for(d=this.length;
c<d;
c++)if(B=this[c],1===B.nodeType)if(!B.className&&1===j.length)B.className=b;
else{
e=" "+B.className+" ";
t=0;
for(l=j.length;
t<l;
t++)0>e.indexOf(" "+j[t]+" ")&&(e+=j[t]+" ");
B.className=f.trim(e)
}
}return this
},removeClass:function(b){
var j,
p,d,e,l,t,g;
if(f.isFunction(b))return this.each(function(j){
f(this).removeClass(b.call(this,j,this.className))
});
if(b&&"string"==typeof b||b===c){
j=(b||"").split(fa);
t=0;
for(g=this.length;
t<g;
t++)if(d=this[t],1===d.nodeType&&d.className){
p=(" "+d.className+" ").replace(Mb," ");
e=0;
for(l=j.length;
e<l;
e++)for(;
0<=p.indexOf(" "+j[e]+" ");
)p=p.replace(" "+j[e]+" "," ");
d.className=b?f.trim(p):""
}
}return this
},toggleClass:function(b,j){
var c=typeof b,d="boolean"==typeof j;
return f.isFunction(b)?this.each(function(c){
f(this).toggleClass(b.call(this,
c,this.className,j),j)
}):this.each(function(){
if("string"===c)for(var e,l=0,t=f(this),g=j,q=b.split(fa);
e=q[l++];
)g=d?g:!t.hasClass(e),t[g?"addClass":"removeClass"](e);
else if("undefined"===c||"boolean"===c)this.className&&f._data(this,"__className__",this.className),this.className=this.className||!1===b?"":f._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var j=0,c=this.length;
j<c;
j++)if(1===this[j].nodeType&&0<=(" "+this[j].className+" ").replace(Mb," ").indexOf(b))return!0;

return!1
},val:function(b){
var j,p,d,e=this[0];
if(arguments.length)return d=f.isFunction(b),this.each(function(p){
var e,l=f(this);
if(1===this.nodeType&&(d?e=b.call(this,p,l.val()):e=b,null==e?e="":"number"==typeof e?e+="":f.isArray(e)&&(e=f.map(e,function(b){
return null==b?"":b+""
})),j=f.valHooks[this.type]||f.valHooks[this.nodeName.toLowerCase()],!j||!("set"in j)||j.set(this,e,"value")===c))this.value=e
});
if(e)return j=f.valHooks[e.type]||f.valHooks[e.nodeName.toLowerCase()],j&&"get"in j&&(p=j.get(e,
"value"))!==c?p:(p=e.value,"string"==typeof p?p.replace(Oc,""):null==p?"":p)
}
});
f.extend({
valHooks:{
option:{
get:function(b){
var j=b.attributes.value;
return!j||j.specified?b.value:b.text
}
},select:{
get:function(b){
var j,c,d=b.selectedIndex,e=[],l=b.options,t="select-one"===b.type;
if(0>d)return null;
b=t?d:0;
for(c=t?d+1:l.length;
b<c;
b++)if(j=l[b],j.selected&&(f.support.optDisabled?!j.disabled:null===j.getAttribute("disabled"))&&(!j.parentNode.disabled||!f.nodeName(j.parentNode,"optgroup"))){
j=f(j).val();

if(t)return j;
e.push(j)
}return t&&!e.length&&l.length?f(l[d]).val():e
},set:function(b,j){
var c=f.makeArray(j);
return f(b).find("option").each(function(){
this.selected=0<=f.inArray(f(this).val(),c)
}),c.length||(b.selectedIndex=-1),c
}
}
},attrFn:{

},attr:function(b,j,p,d){
var e,l,t=b.nodeType;
if(b&&!(3===t||8===t||2===t)){
if(d&&f.isFunction(f.fn[j]))return f(b)[j](p);
if("undefined"==typeof b.getAttribute)return f.prop(b,j,p);
(d=1!==t||!f.isXMLDoc(b))&&(j=j.toLowerCase(),l=f.attrHooks[j]||(Nb.test(j)?Kb:
ba));
if(p!==c){
if(null===p){
f.removeAttr(b,j);
return
}return l&&"set"in l&&d&&(e=l.set(b,p,j))!==c?e:(b.setAttribute(j,p+""),p)
}return l&&"get"in l&&d&&null!==(e=l.get(b,j))?e:(e=b.getAttribute(j),null===e?c:e)
}
},removeAttr:function(b,j){
var c,d,e,l,t=0;
if(j&&1===b.nodeType)for(d=j.split(fa);
t<d.length;
t++)(e=d[t])&&(c=f.propFix[e]||e,l=Nb.test(e),l||f.attr(b,e,""),b.removeAttribute(Ob?e:c),l&&c in b&&(b[c]=!1))
},attrHooks:{
type:{
set:function(b,j){
if(Pc.test(b.nodeName)&&b.parentNode)f.error("type property can't be changed");

else if(!f.support.radioValue&&"radio"===j&&f.nodeName(b,"input")){
var c=b.value;
return b.setAttribute("type",j),c&&(b.value=c),j
}
}
},value:{
get:function(b,j){
return ba&&f.nodeName(b,"button")?ba.get(b,j):j in b?b.value:null
},set:function(b,j,c){
if(ba&&f.nodeName(b,"button"))return ba.set(b,j,c);
b.value=j
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",
usemap:"useMap",frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,j,p){
var d,e,l,t=b.nodeType;
if(b&&!(3===t||8===t||2===t))return l=1!==t||!f.isXMLDoc(b),l&&(j=f.propFix[j]||j,e=f.propHooks[j]),p!==c?e&&"set"in e&&(d=e.set(b,p,j))!==c?d:b[j]=p:e&&"get"in e&&null!==(d=e.get(b,j))?d:b[j]
},propHooks:{
tabIndex:{
get:function(b){
var j=b.getAttributeNode("tabindex");
return j&&j.specified?parseInt(j.value,10):Qc.test(b.nodeName)||Rc.test(b.nodeName)&&b.href?0:c
}
}
}
});
Kb={
get:function(b,
j){
var p,d=f.prop(b,j);
return!0===d||"boolean"!=typeof d&&(p=b.getAttributeNode(j))&&!1!==p.nodeValue?j.toLowerCase():c
},set:function(b,j,c){
var d;
return!1===j?f.removeAttr(b,c):(d=f.propFix[c]||c,d in b&&(b[d]=!0),b.setAttribute(c,c.toLowerCase())),c
}
};
Ob||(Lb={
name:!0,id:!0,coords:!0
},ba=f.valHooks.button={
get:function(b,j){
var p;
return p=b.getAttributeNode(j),p&&(Lb[j]?""!==p.value:p.specified)?p.value:c
},set:function(b,j,c){
var f=b.getAttributeNode(c);
return f||(f=C.createAttribute(c),b.setAttributeNode(f)),
f.value=j+""
}
},f.each(["width","height"],function(b,j){
f.attrHooks[j]=f.extend(f.attrHooks[j],{
set:function(b,n){
if(""===n)return b.setAttribute(j,"auto"),n
}
})
}),f.attrHooks.contenteditable={
get:ba.get,set:function(b,j,c){
""===j&&(j="false");
ba.set(b,j,c)
}
});
f.support.hrefNormalized||f.each(["href","src","width","height"],function(b,j){
f.attrHooks[j]=f.extend(f.attrHooks[j],{
get:function(b){
b=b.getAttribute(j,2);
return null===b?c:b
}
})
});
f.support.style||(f.attrHooks.style={
get:function(b){
return b.style.cssText.toLowerCase()||
c
},set:function(b,j){
return b.style.cssText=j+""
}
});
f.support.optSelected||(f.propHooks.selected=f.extend(f.propHooks.selected,{
get:function(b){
b=b.parentNode;
return b&&(b.selectedIndex,b.parentNode&&b.parentNode.selectedIndex),null
}
}));
f.support.enctype||(f.propFix.enctype="encoding");
f.support.checkOn||f.each(["radio","checkbox"],function(){
f.valHooks[this]={
get:function(b){
return null===b.getAttribute("value")?"on":b.value
}
}
});
f.each(["radio","checkbox"],function(){
f.valHooks[this]=f.extend(f.valHooks[this],
{
set:function(b,j){
if(f.isArray(j))return b.checked=0<=f.inArray(f(b).val(),j)
}
})
});
var db=/^(?:textarea|input|select)$/i,Pb=/^([^\.]*|)(?:\.(.+)|)$/,Sc=/(?:^|\s)hover(\.\S+|)\b/,Tc=/^key/,Uc=/^(?:mouse|contextmenu)|click/,Qb=/^(?:focusinfocus|focusoutblur)$/,Rb=function(b){
return f.event.special.hover?b:b.replace(Sc,"mouseenter$1 mouseleave$1")
};
f.event={
add:function(b,j,p,d,e){
var l,t,g,q,u,m,r,x,s;
if(!(3===b.nodeType||8===b.nodeType||!j||!p||!(l=f._data(b)))){
p.handler&&(r=p,p=r.handler,e=r.selector);

p.guid||(p.guid=f.guid++);
(g=l.events)||(l.events=g={

});
(t=l.handle)||(l.handle=t=function(b){
return"undefined"!=typeof f&&(!b||f.event.triggered!==b.type)?f.event.dispatch.apply(t.elem,arguments):c
},t.elem=b);
j=f.trim(Rb(j)).split(" ");
for(l=0;
l<j.length;
l++){
q=Pb.exec(j[l])||[];
u=q[1];
m=(q[2]||"").split(".").sort();
s=f.event.special[u]||{

};
u=(e?s.delegateType:s.bindType)||u;
s=f.event.special[u]||{

};
q=f.extend({
type:u,origType:q[1],data:d,handler:p,guid:p.guid,selector:e,needsContext:e&&f.expr.match.needsContext.test(e),
namespace:m.join(".")
},r);
x=g[u];
if(!x&&(x=g[u]=[],x.delegateCount=0,!s.setup||!1===s.setup.call(b,d,m,t)))b.addEventListener?b.addEventListener(u,t,!1):b.attachEvent&&b.attachEvent("on"+u,t);
s.add&&(s.add.call(b,q),q.handler.guid||(q.handler.guid=p.guid));
e?x.splice(x.delegateCount++,0,q):x.push(q);
f.event.global[u]=!0
}b=null
}
},global:{

},remove:function(b,j,c,d,e){
var l,t,g,q,u,m,r,x,s,v,z=f.hasData(b)&&f._data(b);
if(z&&(r=z.events)){
j=f.trim(Rb(j||"")).split(" ");
for(l=0;
l<j.length;
l++)if(t=Pb.exec(j[l])||
[],g=q=t[1],t=t[2],g){
x=f.event.special[g]||{

};
g=(d?x.delegateType:x.bindType)||g;
s=r[g]||[];
u=s.length;
t=t?RegExp("(^|\\.)"+t.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(m=0;
m<s.length;
m++)v=s[m],(e||q===v.origType)&&(!c||c.guid===v.guid)&&(!t||t.test(v.namespace))&&(!d||d===v.selector||"**"===d&&v.selector)&&(s.splice(m--,1),v.selector&&s.delegateCount--,x.remove&&x.remove.call(b,v));
0===s.length&&u!==s.length&&((!x.teardown||!1===x.teardown.call(b,t,z.handle))&&f.removeEvent(b,
g,z.handle),delete r[g])
}else for(g in r)f.event.remove(b,g+j[l],c,d,!0);
f.isEmptyObject(r)&&(delete z.handle,f.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(n,j,p,d){
if(!p||3!==p.nodeType&&8!==p.nodeType){
var e,l,t,g,q,u,m,r=n.type||n;
g=[];
if(!Qb.test(r+f.event.triggered)&&(0<=r.indexOf("!")&&(r=r.slice(0,-1),e=!0),0<=r.indexOf(".")&&(g=r.split("."),r=g.shift(),g.sort()),p&&!f.event.customEvent[r]||f.event.global[r]))if(n="object"==typeof n?n[f.expando]?
n:new f.Event(r,n):new f.Event(r),n.type=r,n.isTrigger=!0,n.exclusive=e,n.namespace=g.join("."),n.namespace_re=n.namespace?RegExp("(^|\\.)"+g.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,g=0>r.indexOf(":")?"on"+r:"",p){
if(n.result=c,n.target||(n.target=p),j=null!=j?f.makeArray(j):[],j.unshift(n),q=f.event.special[r]||{

},!(q.trigger&&!1===q.trigger.apply(p,j))){
m=[[p,q.bindType||r]];
if(!d&&!q.noBubble&&!f.isWindow(p)){
l=q.delegateType||r;
e=Qb.test(l+r)?p:p.parentNode;
for(t=p;
e;
e=e.parentNode)m.push([e,l]),
t=e;
t===(p.ownerDocument||C)&&m.push([t.defaultView||t.parentWindow||b,l])
}for(l=0;
l<m.length&&!n.isPropagationStopped();
l++)e=m[l][0],n.type=m[l][1],(u=(f._data(e,"events")||{

})[n.type]&&f._data(e,"handle"))&&u.apply(e,j),(u=g&&e[g])&&f.acceptData(e)&&u.apply&&!1===u.apply(e,j)&&n.preventDefault();
return n.type=r,!d&&!n.isDefaultPrevented()&&(!q._default||!1===q._default.apply(p.ownerDocument,j))&&("click"!==r||!f.nodeName(p,"a"))&&f.acceptData(p)&&g&&p[r]&&("focus"!==r&&"blur"!==r||0!==n.target.offsetWidth)&&
!f.isWindow(p)&&(t=p[g],t&&(p[g]=null),f.event.triggered=r,p[r](),f.event.triggered=c,t&&(p[g]=t)),n.result
}
}else for(l in p=f.cache,p)p[l].events&&p[l].events[r]&&f.event.trigger(n,j,p[l].handle.elem,!0)
}
},dispatch:function(n){
n=f.event.fix(n||b.event);
var j,p,d,e,l,t,g=(f._data(this,"events")||{

})[n.type]||[],q=g.delegateCount,u=aa.call(arguments),m=!n.exclusive&&!n.namespace,r=f.event.special[n.type]||{

},x=[];
u[0]=n;
n.delegateTarget=this;
if(!(r.preDispatch&&!1===r.preDispatch.call(this,n))){
if(q&&
(!n.button||"click"!==n.type))for(p=n.target;
p!=this;
p=p.parentNode||this)if(!0!==p.disabled||"click"!==n.type){
e={

};
l=[];
for(j=0;
j<q;
j++)d=g[j],t=d.selector,e[t]===c&&(e[t]=d.needsContext?0<=f(t,this).index(p):f.find(t,this,null,[p]).length),e[t]&&l.push(d);
l.length&&x.push({
elem:p,matches:l
})
}g.length>q&&x.push({
elem:this,matches:g.slice(q)
});
for(j=0;
j<x.length&&!n.isPropagationStopped();
j++){
e=x[j];
n.currentTarget=e.elem;
for(p=0;
p<e.matches.length&&!n.isImmediatePropagationStopped();
p++)if(d=e.matches[p],
m||!n.namespace&&!d.namespace||n.namespace_re&&n.namespace_re.test(d.namespace))n.data=d.data,n.handleObj=d,d=((f.event.special[d.origType]||{

}).handle||d.handler).apply(e.elem,u),d!==c&&(n.result=d,!1===d&&(n.preventDefault(),n.stopPropagation()))
}return r.postDispatch&&r.postDispatch.call(this,n),n.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,j){
return null==b.which&&(b.which=null!=j.charCode?j.charCode:j.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,j){
var p,f,d,e=j.button,l=j.fromElement;
return null==b.pageX&&null!=j.clientX&&(p=b.target.ownerDocument||C,f=p.documentElement,d=p.body,b.pageX=j.clientX+(f&&f.scrollLeft||d&&d.scrollLeft||0)-(f&&f.clientLeft||
d&&d.clientLeft||0),b.pageY=j.clientY+(f&&f.scrollTop||d&&d.scrollTop||0)-(f&&f.clientTop||d&&d.clientTop||0)),!b.relatedTarget&&l&&(b.relatedTarget=l===b.target?j.toElement:l),!b.which&&e!==c&&(b.which=e&1?1:e&2?3:e&4?2:0),b
}
},fix:function(b){
if(b[f.expando])return b;
var j,c,d=b,e=f.event.fixHooks[b.type]||{

},l=e.props?this.props.concat(e.props):this.props;
b=f.Event(d);
for(j=l.length;
j;
)c=l[--j],b[c]=d[c];
return b.target||(b.target=d.srcElement||C),3===b.target.nodeType&&(b.target=b.target.parentNode),
b.metaKey=!!b.metaKey,e.filter?e.filter(b,d):b
},special:{
load:{
noBubble:!0
},focus:{
delegateType:"focusin"
},blur:{
delegateType:"focusout"
},beforeunload:{
setup:function(b,j,c){
f.isWindow(this)&&(this.onbeforeunload=c)
},teardown:function(b,j){
this.onbeforeunload===j&&(this.onbeforeunload=null)
}
}
},simulate:function(b,j,c,d){
b=f.extend(new f.Event,c,{
type:b,isSimulated:!0,originalEvent:{

}
});
d?f.event.trigger(b,null,j):f.event.dispatch.call(j,b);
b.isDefaultPrevented()&&c.preventDefault()
}
};
f.event.handle=
f.event.dispatch;
f.removeEvent=C.removeEventListener?function(b,j,c){
b.removeEventListener&&b.removeEventListener(j,c,!1)
}:function(b,j,c){
j="on"+j;
b.detachEvent&&("undefined"==typeof b[j]&&(b[j]=null),b.detachEvent(j,c))
};
f.Event=function(b,j){
if(this instanceof f.Event)b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?m:g):this.type=b,j&&f.extend(this,j),this.timeStamp=b&&b.timeStamp||f.now(),
this[f.expando]=!0;
else return new f.Event(b,j)
};
f.Event.prototype={
preventDefault:function(){
this.isDefaultPrevented=m;
var b=this.originalEvent;
b&&(b.preventDefault?b.preventDefault():b.returnValue=!1)
},stopPropagation:function(){
this.isPropagationStopped=m;
var b=this.originalEvent;
b&&(b.stopPropagation&&b.stopPropagation(),b.cancelBubble=!0)
},stopImmediatePropagation:function(){
this.isImmediatePropagationStopped=m;
this.stopPropagation()
},isDefaultPrevented:g,isPropagationStopped:g,isImmediatePropagationStopped:g
};

f.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(b,j){
f.event.special[b]={
delegateType:j,bindType:j,handle:function(b){
var n,c=b.relatedTarget,d=b.handleObj;
if(!c||c!==this&&!f.contains(this,c))b.type=d.origType,n=d.handler.apply(this,arguments),b.type=j;
return n
}
}
});
f.support.submitBubbles||(f.event.special.submit={
setup:function(){
if(f.nodeName(this,"form"))return!1;
f.event.add(this,"click._submit keypress._submit",function(b){
b=b.target;
(b=f.nodeName(b,"input")||f.nodeName(b,"button")?
b.form:c)&&!f._data(b,"_submit_attached")&&(f.event.add(b,"submit._submit",function(b){
b._submit_bubble=!0
}),f._data(b,"_submit_attached",!0))
})
},postDispatch:function(b){
b._submit_bubble&&(delete b._submit_bubble,this.parentNode&&!b.isTrigger&&f.event.simulate("submit",this.parentNode,b,!0))
},teardown:function(){
if(f.nodeName(this,"form"))return!1;
f.event.remove(this,"._submit")
}
});
f.support.changeBubbles||(f.event.special.change={
setup:function(){
if(db.test(this.nodeName)){
if("checkbox"===this.type||
"radio"===this.type)f.event.add(this,"propertychange._change",function(b){
"checked"===b.originalEvent.propertyName&&(this._just_changed=!0)
}),f.event.add(this,"click._change",function(b){
this._just_changed&&!b.isTrigger&&(this._just_changed=!1);
f.event.simulate("change",this,b,!0)
});
return!1
}f.event.add(this,"beforeactivate._change",function(b){
b=b.target;
db.test(b.nodeName)&&!f._data(b,"_change_attached")&&(f.event.add(b,"change._change",function(b){
this.parentNode&&!b.isSimulated&&!b.isTrigger&&
f.event.simulate("change",this.parentNode,b,!0)
}),f._data(b,"_change_attached",!0))
})
},handle:function(b){
var j=b.target;
if(this!==j||b.isSimulated||b.isTrigger||"radio"!==j.type&&"checkbox"!==j.type)return b.handleObj.handler.apply(this,arguments)
},teardown:function(){
return f.event.remove(this,"._change"),!db.test(this.nodeName)
}
});
f.support.focusinBubbles||f.each({
focus:"focusin",blur:"focusout"
},function(b,j){
var c=0,d=function(b){
f.event.simulate(j,b.target,f.event.fix(b),!0)
};
f.event.special[j]=
{
setup:function(){
0===c++&&C.addEventListener(b,d,!0)
},teardown:function(){
0===--c&&C.removeEventListener(b,d,!0)
}
}
});
f.fn.extend({
on:function(b,j,d,e,l){
var A,t;
if("object"==typeof b){
"string"!=typeof j&&(d=d||j,j=c);
for(t in b)this.on(t,j,d,b[t],l);
return this
}null==d&&null==e?(e=j,d=j=c):null==e&&("string"==typeof j?(e=d,d=c):(e=d,d=j,j=c));
if(!1===e)e=g;
else if(!e)return this;
return 1===l&&(A=e,e=function(b){
return f().off(b),A.apply(this,arguments)
},e.guid=A.guid||(A.guid=f.guid++)),this.each(function(){
f.event.add(this,
b,e,d,j)
})
},one:function(b,j,c,d){
return this.on(b,j,c,d,1)
},off:function(b,j,d){
var e,l;
if(b&&b.preventDefault&&b.handleObj)return e=b.handleObj,f(b.delegateTarget).off(e.namespace?e.origType+"."+e.namespace:e.origType,e.selector,e.handler),this;
if("object"==typeof b){
for(l in b)this.off(l,j,b[l]);
return this
}if(!1===j||"function"==typeof j)d=j,j=c;
return!1===d&&(d=g),this.each(function(){
f.event.remove(this,b,d,j)
})
},bind:function(b,j,c){
return this.on(b,null,j,c)
},unbind:function(b,c){
return this.off(b,
null,c)
},live:function(b,c,d){
return f(this.context).on(b,this.selector,c,d),this
},die:function(b,c){
return f(this.context).off(b,this.selector||"**",c),this
},delegate:function(b,c,d,f){
return this.on(c,b,d,f)
},undelegate:function(b,c,d){
return 1===arguments.length?this.off(b,"**"):this.off(c,b||"**",d)
},trigger:function(b,c){
return this.each(function(){
f.event.trigger(b,c,this)
})
},triggerHandler:function(b,c){
if(this[0])return f.event.trigger(b,c,this[0],!0)
},toggle:function(b){
var c=arguments,d=
b.guid||f.guid++,e=0,l=function(d){
var p=(f._data(this,"lastToggle"+b.guid)||0)%e;
return f._data(this,"lastToggle"+b.guid,p+1),d.preventDefault(),c[p].apply(this,arguments)||!1
};
for(l.guid=d;
e<c.length;
)c[e++].guid=d;
return this.click(l)
},hover:function(b,c){
return this.mouseenter(b).mouseleave(c||b)
}
});
f.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),
function(b,c){
f.fn[c]=function(b,n){
return null==n&&(n=b,b=null),0<arguments.length?this.on(c,null,b,n):this.trigger(c)
};
Tc.test(c)&&(f.event.fixHooks[c]=f.event.keyHooks);
Uc.test(c)&&(f.event.fixHooks[c]=f.event.mouseHooks)
});
var Vc=b,E=function(b,c,d,f){
d=d||[];
c=c||W;
var e,l,t,g,q=c.nodeType;
if(!b||"string"!=typeof b)return d;
if(1!==q&&9!==q)return[];
t=Ka(c);
if(!t&&!f&&(e=Wc.exec(b)))if(g=e[1])if(9===q){
l=c.getElementById(g);
if(!l||!l.parentNode)return d;
if(l.id===g)return d.push(l),d
}else{
if(c.ownerDocument&&
(l=c.ownerDocument.getElementById(g))&&Sb(c,l)&&l.id===g)return d.push(l),d
}else{
if(e[2])return oa.apply(d,pa.call(c.getElementsByTagName(b),0)),d;
if((g=e[3])&&Tb&&c.getElementsByClassName)return oa.apply(d,pa.call(c.getElementsByClassName(g),0)),d
}return eb(b.replace(La,"$1"),c,d,f,t)
},va=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===b
}
},Ub=function(b){
return function(c){
var d=c.nodeName.toLowerCase();
return("input"===d||"button"===d)&&c.type===b
}
},ia=function(b){
return X(function(c){
return c=
+c,X(function(d,f){
for(var e,l=b([],d.length,c),t=l.length;
t--;
)d[e=l[t]]&&(d[e]=!(f[e]=d[e]))
})
})
},Ma=function(b,c,d){
if(b===c)return d;
for(b=b.nextSibling;
b;
){
if(b===c)return-1;
b=b.nextSibling
}return 1
},Oa=function(b,c){
var d,f,e,l,t,g,q;
if(t=Vb[H][b])return c?0:t.slice(0);
t=b;
g=[];
for(q=K.preFilter;
t;
){
if(!d||(f=Xc.exec(t)))f&&(t=t.slice(f[0].length)),g.push(e=[]);
d=!1;
if(f=Yc.exec(t))e.push(d=new Wb(f.shift())),t=t.slice(d.length),d.type=f[0].replace(La," ");
for(l in K.filter)(f=Na[l].exec(t))&&
(!q[l]||(f=q[l](f,W,!0)))&&(e.push(d=new Wb(f.shift())),t=t.slice(d.length),d.type=l,d.matches=f);
if(!d)break
}return c?t.length:t?E.error(b):Vb(b,g).slice(0)
},gb=function(b,c,d){
var f=c.dir,e=d&&"parentNode"===c.dir,l=Zc++;
return c.first?function(c,j,d){
for(;
c=c[f];
)if(e||1===c.nodeType)return b(c,j,d)
}:function(c,j,d){
if(d)for(;
c=c[f];
){
if((e||1===c.nodeType)&&b(c,j,d))return c
}else for(var p,g=wa+" "+l+" ",q=g+fb;
c=c[f];
)if(e||1===c.nodeType){
if((p=c[H])===q)return c.sizset;
if("string"==typeof p&&
0===p.indexOf(g)){
if(c.sizset)return c
}else{
c[H]=q;
if(b(c,j,d))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},hb=function(b){
return 1<b.length?function(c,d,f){
for(var e=b.length;
e--;
)if(!b[e](c,d,f))return!1;
return!0
}:b[0]
},Pa=function(b,c,d,f,e){
for(var l,t=[],g=0,q=b.length,u=null!=c;
g<q;
g++)if(l=b[g])if(!d||d(l,f,e))t.push(l),u&&c.push(g);
return t
},ib=function(b,c,d,f,e,l){
return f&&!f[H]&&(f=ib(f)),e&&!e[H]&&(e=ib(e,l)),X(function(l,g,q,A){
if(!l||!e){
var u,m,r=[],x=[],s=g.length;
if(!(m=l)){
m=c||"*";
var v=
q.nodeType?[q]:q,z=[];
u=0;
for(var y=v.length;
u<y;
u++)E(m,v[u],z,l);
m=z
}v=b&&(l||!c)?Pa(m,r,b,q,A):m;
z=d?e||(l?b:s||f)?[]:g:v;
d&&d(v,z,q,A);
if(f){
m=Pa(z,x);
f(m,[],q,A);
for(q=m.length;
q--;
)if(u=m[q])z[x[q]]=!(v[x[q]]=u)
}if(l)for(q=b&&z.length;
q--;
){
if(u=z[q])l[r[q]]=!(g[r[q]]=u)
}else z=Pa(z===g?z.splice(s,z.length):z),e?e(null,g,z,A):oa.apply(g,z)
}
})
},jb=function(b){
var c,d,f,e=b.length,l=K.relative[b[0].type];
d=l||K.relative[" "];
for(var g=l?1:0,q=gb(function(b){
return b===c
},d,!0),u=gb(function(b){
return-1<
Xb.call(c,b)
},d,!0),m=[function(b,n,d){
return!l&&(d||n!==Qa)||((c=n).nodeType?q(b,n,d):u(b,n,d))
}];
g<e;
g++)if(d=K.relative[b[g].type])m=[gb(hb(m),d)];
else{
d=K.filter[b[g].type].apply(null,b[g].matches);
if(d[H]){
for(f=++g;
f<e&&!K.relative[b[f].type];
f++);
return ib(1<g&&hb(m),1<g&&b.slice(0,g-1).join("").replace(La,"$1"),d,g<f&&jb(b.slice(g,f)),f<e&&jb(b=b.slice(f)),f<e&&b.join(""))
}m.push(d)
}return hb(m)
},eb=function(b,c,d,f,e){
var l,g,q,u,m=Oa(b);
if(!f&&1===m.length){
g=m[0]=m[0].slice(0);
if(2<g.length&&
"ID"===(q=g[0]).type&&9===c.nodeType&&!e&&K.relative[g[1].type]){
c=K.find.ID(q.matches[0].replace(ja,""),c,e)[0];
if(!c)return d;
b=b.slice(g.shift().length)
}for(l=Na.POS.test(b)?-1:g.length-1;
0<=l;
l--){
q=g[l];
if(K.relative[u=q.type])break;
if(u=K.find[u])if(f=u(q.matches[0].replace(ja,""),kb.test(g[0].type)&&c.parentNode||c,e)){
g.splice(l,1);
b=f.length&&g.join("");
if(!b)return oa.apply(d,pa.call(f,0)),d;
break
}
}
}return lb(b,m)(f,c,e,d,kb.test(b)),d
},Yb=function(){

},fb,mb,K,Ra,Ka,Sb,lb,nb,xa,Qa,Zb=!0,
H=("sizcache"+Math.random()).replace(".",""),Wb=String,W=Vc.document,V=W.documentElement,wa=0,Zc=0,$c=[].pop,oa=[].push,pa=[].slice,Xb=[].indexOf||function(b){
for(var c=0,d=this.length;
c<d;
c++)if(this[c]===b)return c;
return-1
},X=function(b,c){
return b[H]=null==c||c,b
},ob=function(){
var b={

},c=[];
return X(function(d,f){
return c.push(d)>K.cacheLength&&delete b[c.shift()],b[d]=f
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
}catch(d){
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
b.id=H+0;
b.innerHTML="<a name='"+H+"'></a><div name='"+H+"'></div>";
V.insertBefore(b,V.firstChild);
var c=W.getElementsByName&&
W.getElementsByName(H).length===2+W.getElementsByName(H+0).length;
return mb=!W.getElementById(H),V.removeChild(b),c
});
try{
pa.call(V.childNodes,0)[0].nodeType
}catch(Qd){
pa=function(b){
for(var c,d=[];
c=this[b];
b++)d.push(c);
return d
}
}E.matches=function(b,c){
return E(b,null,null,c)
};
E.matchesSelector=function(b,c){
return 0<E(c,null,null,[b]).length
};
Ra=E.getText=function(b){
var c,d="",f=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)d+=Ra(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[f];
f++)d+=Ra(c);
return d
};
Ka=E.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Sb=E.contains=V.contains?function(b,c){
var d=9===b.nodeType?b.documentElement:b,f=c&&c.parentNode;
return b===f||!(!f||!(1===f.nodeType&&d.contains&&d.contains(f)))
}:V.compareDocumentPosition?function(b,c){
return c&&!!(b.compareDocumentPosition(c)&16)
}:function(b,c){
for(;
c=c.parentNode;
)if(c===b)return!0;

return!1
};
E.attr=function(b,c){
var d,f=Ka(b);
return f||(c=c.toLowerCase()),(d=K.attrHandle[c])?d(b):f||fd?b.getAttribute(c):(d=b.getAttributeNode(c),d?"boolean"==typeof b[c]?b[c]?c:null:d.specified?d.value:null:null)
};
K=E.selectors={
cacheLength:50,createPseudo:X,match:Na,attrHandle:ed?{

}:{
href:function(b){
return b.getAttribute("href",2)
},type:function(b){
return b.getAttribute("type")
}
},find:{
ID:mb?function(b,c,d){
if("undefined"!==typeof c.getElementById&&!d)return(b=c.getElementById(b))&&b.parentNode?
[b]:[]
}:function(b,c,d){
if("undefined"!==typeof c.getElementById&&!d)return(c=c.getElementById(b))?c.id===b||"undefined"!==typeof c.getAttributeNode&&c.getAttributeNode("id").value===b?[c]:void 0:[]
},TAG:dd?function(b,c){
if("undefined"!==typeof c.getElementsByTagName)return c.getElementsByTagName(b)
}:function(b,c){
var d=c.getElementsByTagName(b);
if("*"===b){
for(var f,e=[],l=0;
f=d[l];
l++)1===f.nodeType&&e.push(f);
return e
}return d
},NAME:gd&&function(b,c){
if("undefined"!==typeof c.getElementsByName)return c.getElementsByName(name)
},
CLASS:Tb&&function(b,c,d){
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
return b[1]=b[1].replace(ja,""),b[3]=(b[4]||b[5]||"").replace(ja,""),"~="===b[2]&&(b[3]=" "+b[3]+" "),b.slice(0,4)
},CHILD:function(b){
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||E.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&E.error(b[0]),b
},PSEUDO:function(b){
var c,d;
if(Na.CHILD.test(b[0]))return null;
if(b[3])b[2]=b[3];
else if(c=b[4])ad.test(c)&&(d=Oa(c,!0))&&(d=c.indexOf(")",c.length-d)-c.length)&&(c=c.slice(0,d),b[0]=b[0].slice(0,d)),b[2]=c;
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
var c=$b[H][b];
return c||(c=$b(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
return c.test(b.className||"undefined"!==typeof b.getAttribute&&b.getAttribute("class")||"")
}
},ATTR:function(b,c,d){
return function(f){
f=E.attr(f,b);
return null==f?"!="===c:c?(f+="","="===
c?f===d:"!="===c?f!==d:"^="===c?d&&0===f.indexOf(d):"*="===c?d&&-1<f.indexOf(d):"$="===c?d&&f.substr(f.length-d.length)===d:"~="===c?-1<(" "+f+" ").indexOf(d):"|="===c?f===d||f.substr(0,d.length+1)===d+"-":!1):!0
}
},CHILD:function(b,c,d,f){
return"nth"===b?function(b){
var c,n;
c=b.parentNode;
if(1===d&&0===f)return!0;
if(c){
n=0;
for(c=c.firstChild;
c&&!(1===c.nodeType&&(n++,b===c));
c=c.nextSibling);

}return n-=f,n===d||0===n%d&&0<=n/d
}:function(c){
var d=c;
switch(b){
case "only":case "first":for(;
d=d.previousSibling;
)if(1===
d.nodeType)return!1;
if("first"===b)return!0;
d=c;
case "last":for(;
d=d.nextSibling;
)if(1===d.nodeType)return!1;
return!0
}
}
},PSEUDO:function(b,c){
var d,f=K.pseudos[b]||K.setFilters[b.toLowerCase()]||E.error("unsupported pseudo: "+b);
return f[H]?f(c):1<f.length?(d=[b,b,"",c],K.setFilters.hasOwnProperty(b.toLowerCase())?X(function(b,d){
for(var n,p=f(b,c),e=p.length;
e--;
)n=Xb.call(b,p[e]),b[n]=!(d[n]=p[e])
}):function(b){
return f(b,0,d)
}):f
}
},pseudos:{
not:X(function(b){
var c=[],d=[],f=lb(b.replace(La,"$1"));

return f[H]?X(function(b,c,d,n){
n=f(b,null,n,[]);
for(var j=b.length;
j--;
)if(d=n[j])b[j]=!(c[j]=d)
}):function(b,n,e){
return c[0]=b,f(c,null,e,d),!d.pop()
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
return!K.pseudos.empty(b)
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
var c,d;
return"input"===b.nodeName.toLowerCase()&&"text"===(c=b.type)&&(null==(d=b.getAttribute("type"))||d.toLowerCase()===c)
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
c,d){
return[0>d?d+c:d]
}),even:ia(function(b,c){
for(var d=0;
d<c;
d+=2)b.push(d);
return b
}),odd:ia(function(b,c){
for(var d=1;
d<c;
d+=2)b.push(d);
return b
}),lt:ia(function(b,c,d){
for(c=0>d?d+c:d;
0<=--c;
)b.push(c);
return b
}),gt:ia(function(b,c,d){
for(d=0>d?d+c:d;
++d<c;
)b.push(d);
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
var d,f,e=[],l=[];
d=b.parentNode;
f=c.parentNode;
var g=d;
if(d===f)return Ma(b,c);
if(!d)return-1;
if(!f)return 1;
for(;
g;
)e.unshift(g),g=g.parentNode;
for(g=f;
g;
)l.unshift(g),g=g.parentNode;
d=e.length;
f=l.length;
for(g=0;
g<d&&g<f;
g++)if(e[g]!==l[g])return Ma(e[g],l[g]);
return g===d?Ma(b,l[g],-1):Ma(e[g],c,1)
};
[0,0].sort(nb);
Zb=!xa;
E.uniqueSort=function(b){
var c,d=1;
xa=Zb;
b.sort(nb);
if(xa)for(;
c=b[d];
d++)c===b[d-1]&&b.splice(d--,1);

return b
};
E.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
lb=E.compile=function(b,c){
var d,f=[],e=[],l=ac[H][b];
if(!l){
c||(c=Oa(b));
for(d=c.length;
d--;
)l=jb(c[d]),l[H]?f.push(l):e.push(l);
var g=0<f.length,q=0<e.length,u=function(b,c,d,n,j){
var p,l,m=[],A=0,r="0",x=b&&[],s=null!=j,v=Qa,z=b||q&&K.find.TAG("*",j&&c.parentNode||c),y=wa+=null==v?1:Math.E;
for(s&&(Qa=c!==W&&c,fb=u.el);
null!=(j=z[r]);
r++){
if(q&&j){
for(p=0;
l=e[p];
p++)if(l(j,c,d)){
n.push(j);
break
}s&&(wa=y,fb=
++u.el)
}g&&((j=!l&&j)&&A--,b&&x.push(j))
}A+=r;
if(g&&r!==A){
for(p=0;
l=f[p];
p++)l(x,m,c,d);
if(b){
if(0<A)for(;
r--;
)!x[r]&&!m[r]&&(m[r]=$c.call(n));
m=Pa(m)
}oa.apply(n,m);
s&&!b&&0<m.length&&1<A+f.length&&E.uniqueSort(n)
}return s&&(wa=y,Qa=v),x
};
d=(u.el=0,g?X(u):u);
l=ac(b,d)
}return l
};
if(W.querySelectorAll){
var cc,hd=eb,id=/'|\\/g,jd=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,Z=[":focus"],Sa=[":active",":focus"],Ta=V.matchesSelector||V.mozMatchesSelector||V.webkitMatchesSelector||V.oMatchesSelector||
V.msMatchesSelector;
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
eb=function(b,c,d,f,e){
if(!f&&!e&&(!Z||!Z.test(b))){
var l,g,q=!0,u=H;
g=c;
l=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
l=Oa(b);
(q=c.getAttribute("id"))?u=q.replace(id,"\\$&"):c.setAttribute("id",u);
u="[id='"+u+"'] ";
for(g=l.length;
g--;
)l[g]=u+l[g].join("");
g=kb.test(b)&&c.parentNode||c;
l=l.join(",")
}if(l)try{
return oa.apply(d,pa.call(g.querySelectorAll(l),0)),d
}catch(m){

}finally{
q||c.removeAttribute("id")
}
}return hd(b,c,d,f,e)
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
if(!Ka(b)&&!Sa.test(c)&&(!Z||!Z.test(c)))try{
var d=Ta.call(b,c);
if(d||cc||b.document&&11!==b.document.nodeType)return d
}catch(f){

}return 0<E(c,null,null,[b]).length
})
}K.pseudos.nth=K.pseudos.eq;
K.filters=Yb.prototype=K.pseudos;
K.setFilters=new Yb;
E.attr=f.attr;
f.find=E;
f.expr=E.selectors;
f.expr[":"]=f.expr.pseudos;
f.unique=
E.uniqueSort;
f.text=E.getText;
f.isXMLDoc=E.isXML;
f.contains=E.contains;
var kd=/Until$/,ld=/^(?:parents|prev(?:Until|All))/,uc=/^.[^:#\[\.,]*$/,dc=f.expr.match.needsContext,md={
children:!0,contents:!0,next:!0,prev:!0
};
f.fn.extend({
find:function(b){
var c,d,e,l,g,q,u=this;
if("string"!=typeof b)return f(b).filter(function(){
c=0;
for(d=u.length;
c<d;
c++)if(f.contains(u[c],this))return!0
});
q=this.pushStack("","find",b);
c=0;
for(d=this.length;
c<d;
c++)if(e=q.length,f.find(b,this[c],q),0<c)for(l=e;
l<q.length;
l++)for(g=
0;
g<e;
g++)if(q[g]===q[l]){
q.splice(l--,1);
break
}return q
},has:function(b){
var c,d=f(b,this),e=d.length;
return this.filter(function(){
for(c=0;
c<e;
c++)if(f.contains(this,d[c]))return!0
})
},not:function(b){
return this.pushStack(r(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(r(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?dc.test(b)?0<=f(b,this.context).index(this[0]):0<f.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,e=0,l=this.length,
g=[],q=dc.test(b)||"string"!=typeof b?f(b,c||this.context):0;
e<l;
e++)for(d=this[e];
d&&d.ownerDocument&&d!==c&&11!==d.nodeType;
){
if(q?-1<q.index(d):f.find.matchesSelector(d,b)){
g.push(d);
break
}d=d.parentNode
}return g=1<g.length?f.unique(g):g,this.pushStack(g,"closest",b)
},index:function(b){
return b?"string"==typeof b?f.inArray(this[0],f(b)):f.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var d="string"==typeof b?f(b,c):f.makeArray(b&&b.nodeType?
[b]:b),e=f.merge(this.get(),d);
return this.pushStack(s(d[0])||s(e[0])?e:f.unique(e))
},addBack:function(b){
return this.add(null==b?this.prevObject:this.prevObject.filter(b))
}
});
f.fn.andSelf=f.fn.addBack;
f.each({
parent:function(b){
return(b=b.parentNode)&&11!==b.nodeType?b:null
},parents:function(b){
return f.dir(b,"parentNode")
},parentsUntil:function(b,c,d){
return f.dir(b,"parentNode",d)
},next:function(b){
return y(b,"nextSibling")
},prev:function(b){
return y(b,"previousSibling")
},nextAll:function(b){
return f.dir(b,
"nextSibling")
},prevAll:function(b){
return f.dir(b,"previousSibling")
},nextUntil:function(b,c,d){
return f.dir(b,"nextSibling",d)
},prevUntil:function(b,c,d){
return f.dir(b,"previousSibling",d)
},siblings:function(b){
return f.sibling((b.parentNode||{

}).firstChild,b)
},children:function(b){
return f.sibling(b.firstChild)
},contents:function(b){
return f.nodeName(b,"iframe")?b.contentDocument||b.contentWindow.document:f.merge([],b.childNodes)
}
},function(b,c){
f.fn[b]=function(d,e){
var l=f.map(this,c,d);
return kd.test(b)||
(e=d),e&&"string"==typeof e&&(l=f.filter(e,l)),l=1<this.length&&!md[b]?f.unique(l):l,1<this.length&&ld.test(b)&&(l=l.reverse()),this.pushStack(l,b,aa.call(arguments).join(","))
}
});
f.extend({
filter:function(b,c,d){
return d&&(b=":not("+b+")"),1===c.length?f.find.matchesSelector(c[0],b)?[c[0]]:[]:f.find.matches(b,c)
},dir:function(b,d,e){
var l=[];
for(b=b[d];
b&&9!==b.nodeType&&(e===c||1!==b.nodeType||!f(b).is(e));
)1===b.nodeType&&l.push(b),b=b[d];
return l
},sibling:function(b,c){
for(var d=[];
b;
b=b.nextSibling)1===
b.nodeType&&b!==c&&d.push(b);
return d
}
});
var wb="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",nd=/ jQuery\d+="(?:null|\d+)"/g,qb=/^\s+/,ec=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,fc=/<([\w:]+)/,od=/<tbody/i,pd=/<|&#?\w+;
/,qd=/<(?:script|style|link)/i,rd=/<(?:script|object|embed|option|style)/i,rb=RegExp("<(?:"+wb+")[\\s/>]","i"),xb=/^(?:checkbox|radio)$/,
gc=/checked\s*(?:[^=]|=\s*.checked.)/i,sd=/\/(java|ecma)script/i,td=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,U={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},hc=x(C),sb=hc.appendChild(C.createElement("div"));
U.optgroup=
U.option;
U.tbody=U.tfoot=U.colgroup=U.caption=U.thead;
U.th=U.td;
f.support.htmlSerialize||(U._default=[1,"X<div>","</div>"]);
f.fn.extend({
text:function(b){
return f.access(this,function(b){
return b===c?f.text(this):this.empty().append((this[0]&&this[0].ownerDocument||C).createTextNode(b))
},null,b,arguments.length)
},wrapAll:function(b){
if(f.isFunction(b))return this.each(function(c){
f(this).wrapAll(b.call(this,c))
});
if(this[0]){
var c=f(b,this[0].ownerDocument).eq(0).clone(!0);
this[0].parentNode&&c.insertBefore(this[0]);

c.map(function(){
for(var b=this;
b.firstChild&&1===b.firstChild.nodeType;
)b=b.firstChild;
return b
}).append(this)
}return this
},wrapInner:function(b){
return f.isFunction(b)?this.each(function(c){
f(this).wrapInner(b.call(this,c))
}):this.each(function(){
var c=f(this),d=c.contents();
d.length?d.wrapAll(b):c.append(b)
})
},wrap:function(b){
var c=f.isFunction(b);
return this.each(function(d){
f(this).wrapAll(c?b.call(this,d):b)
})
},unwrap:function(){
return this.parent().each(function(){
f.nodeName(this,"body")||
f(this).replaceWith(this.childNodes)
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
var b=f.clean(arguments);
return this.pushStack(f.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!s(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this.nextSibling)
});
if(arguments.length){
var b=f.clean(arguments);
return this.pushStack(f.merge(this,b),"after",this.selector)
}
},remove:function(b,c){
for(var d,e=0;
null!=(d=this[e]);
e++)if(!b||f.filter(b,[d]).length)!c&&1===d.nodeType&&(f.cleanData(d.getElementsByTagName("*")),f.cleanData([d])),d.parentNode&&d.parentNode.removeChild(d);
return this
},empty:function(){
for(var b,
c=0;
null!=(b=this[c]);
c++)for(1===b.nodeType&&f.cleanData(b.getElementsByTagName("*"));
b.firstChild;
)b.removeChild(b.firstChild);
return this
},clone:function(b,c){
return b=null==b?!1:b,c=null==c?b:c,this.map(function(){
return f.clone(this,b,c)
})
},html:function(b){
return f.access(this,function(b){
var d=this[0]||{

},n=0,e=this.length;
if(b===c)return 1===d.nodeType?d.innerHTML.replace(nd,""):c;
if("string"==typeof b&&!qd.test(b)&&(f.support.htmlSerialize||!rb.test(b))&&(f.support.leadingWhitespace||!qb.test(b))&&
!U[(fc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(ec,"<$1></$2>");
try{
for(;
n<e;
n++)d=this[n]||{

},1===d.nodeType&&(f.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(l){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return s(this[0])?this.length?this.pushStack(f(f.isFunction(b)?b():b),"replaceWith",b):this:f.isFunction(b)?this.each(function(c){
var d=f(this),e=d.html();
d.replaceWith(b.call(this,c,e))
}):("string"!=typeof b&&(b=f(b).detach()),this.each(function(){
var c=
this.nextSibling,d=this.parentNode;
f(this).remove();
c?f(c).before(b):f(d).append(b)
}))
},detach:function(b){
return this.remove(b,!0)
},domManip:function(b,d,e){
b=[].concat.apply([],b);
var l,g,q,t=0,u=b[0],m=[],r=this.length;
if(!f.support.checkClone&&1<r&&"string"==typeof u&&gc.test(u))return this.each(function(){
f(this).domManip(b,d,e)
});
if(f.isFunction(u))return this.each(function(l){
var g=f(this);
b[0]=u.call(this,l,d?g.html():c);
g.domManip(b,d,e)
});
if(this[0]){
l=f.buildFragment(b,this,m);
q=l.fragment;

g=q.firstChild;
1===q.childNodes.length&&(q=g);
if(g){
d=d&&f.nodeName(g,"tr");
for(l=l.cacheable||r-1;
t<r;
t++)e.call(d&&f.nodeName(this[t],"table")?this[t].getElementsByTagName("tbody")[0]||this[t].appendChild(this[t].ownerDocument.createElement("tbody")):this[t],t===l?q:f.clone(q,!0,!0))
}q=g=null;
m.length&&f.each(m,function(b,c){
c.src?f.ajax?f.ajax({
url:c.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):f.error("no ajax"):f.globalEval((c.text||c.textContent||c.innerHTML||"").replace(td,
""));
c.parentNode&&c.parentNode.removeChild(c)
})
}return this
}
});
f.buildFragment=function(b,d,e){
var l,g,q,t=b[0];
return d=d||C,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof t&&512>t.length&&d===C&&"<"===t.charAt(0)&&!rd.test(t)&&(f.support.checkClone||!gc.test(t))&&(f.support.html5Clone||!rb.test(t))&&(g=!0,l=f.fragments[t],q=l!==c),l||(l=d.createDocumentFragment(),f.clean(b,d,l,e),g&&(f.fragments[t]=q&&l)),{
fragment:l,cacheable:g
}
};
f.fragments={

};
f.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
f.fn[b]=function(d){
var e,l=0,g=[];
d=f(d);
var q=d.length;
e=1===this.length&&this[0].parentNode;
if((null==e||e&&11===e.nodeType&&1===e.childNodes.length)&&1===q)return d[c](this[0]),this;
for(;
l<q;
l++)e=(0<l?this.clone(!0):this).get(),f(d[l])[c](e),g=g.concat(e);
return this.pushStack(g,b,d.selector)
}
});
f.extend({
clone:function(b,c,d){
var e,g,u,t;
f.support.html5Clone||f.isXMLDoc(b)||!rb.test("<"+b.nodeName+
">")?t=b.cloneNode(!0):(sb.innerHTML=b.outerHTML,sb.removeChild(t=sb.firstChild));
if((!f.support.noCloneEvent||!f.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!f.isXMLDoc(b)){
l(b,t);
e=q(b);
g=q(t);
for(u=0;
e[u];
++u)g[u]&&l(e[u],g[u])
}if(c&&(z(b,t),d)){
e=q(b);
g=q(t);
for(u=0;
e[u];
++u)z(e[u],g[u])
}return t
},clean:function(b,c,d,e){
var l,g,q,m,r,s,v,z=c===C&&hc,y=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=C;
for(l=0;
null!=(q=b[l]);
l++)if("number"==typeof q&&(q+=""),q){
if("string"==
typeof q)if(pd.test(q)){
z=z||x(c);
s=c.createElement("div");
z.appendChild(s);
q=q.replace(ec,"<$1></$2>");
g=(fc.exec(q)||["",""])[1].toLowerCase();
m=U[g]||U._default;
r=m[0];
for(s.innerHTML=m[1]+q+m[2];
r--;
)s=s.lastChild;
if(!f.support.tbody){
r=od.test(q);
m="table"===g&&!r?s.firstChild&&s.firstChild.childNodes:"<table>"===m[1]&&!r?s.childNodes:[];
for(g=m.length-1;
0<=g;
--g)f.nodeName(m[g],"tbody")&&!m[g].childNodes.length&&m[g].parentNode.removeChild(m[g])
}!f.support.leadingWhitespace&&qb.test(q)&&s.insertBefore(c.createTextNode(qb.exec(q)[0]),
s.firstChild);
q=s.childNodes;
s.parentNode.removeChild(s)
}else q=c.createTextNode(q);
q.nodeType?y.push(q):f.merge(y,q)
}s&&(q=s=z=null);
if(!f.support.appendChecked)for(l=0;
null!=(q=y[l]);
l++)f.nodeName(q,"input")?u(q):"undefined"!=typeof q.getElementsByTagName&&f.grep(q.getElementsByTagName("input"),u);
if(d){
b=function(b){
if(!b.type||sd.test(b.type))return e?e.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(l=0;
null!=(q=y[l]);
l++)if(!f.nodeName(q,"script")||!b(q))d.appendChild(q),
"undefined"!=typeof q.getElementsByTagName&&(v=f.grep(f.merge([],q.getElementsByTagName("script")),b),y.splice.apply(y,[l+1,0].concat(v)),l+=v.length)
}return y
},cleanData:function(b,c){
for(var d,e,l,g,q=0,u=f.expando,m=f.cache,r=f.support.deleteExpando,s=f.event.special;
null!=(l=b[q]);
q++)if(c||f.acceptData(l))if(d=(e=l[u])&&m[e]){
if(d.events)for(g in d.events)s[g]?f.event.remove(l,g):f.removeEvent(l,g,d.handle);
m[e]&&(delete m[e],r?delete l[u]:l.removeAttribute?l.removeAttribute(u):l[u]=null,f.deletedIds.push(e))
}
}
});

var Ua,da;
f.uaMatch=function(b){
b=b.toLowerCase();
b=/(chrome)[ \/]([\w.]+)/.exec(b)||/(webkit)[ \/]([\w.]+)/.exec(b)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(b)||/(msie) ([\w.]+)/.exec(b)||0>b.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(b)||[];
return{
browser:b[1]||"",version:b[2]||"0"
}
};
Ua=f.uaMatch(zc.userAgent);
da={

};
Ua.browser&&(da[Ua.browser]=!0,da.version=Ua.version);
da.chrome?da.webkit=!0:da.webkit&&(da.safari=!0);
f.browser=da;
f.sub=function(){
function b(c,d){
return new b.fn.init(c,
d)
}f.extend(!0,b,this);
b.superclass=this;
b.fn=b.prototype=this();
b.fn.constructor=b;
b.sub=this.sub;
b.fn.init=function(d,e){
return e&&e instanceof f&&!(e instanceof b)&&(e=b(e)),f.fn.init.call(this,d,e,c)
};
b.fn.init.prototype=b.fn;
var c=b(C);
return b
};
var P,la,ma,tb=/alpha\([^)]*\)/i,ud=/opacity=([^)]*)/,vd=/^(top|right|bottom|left)$/,wd=/^(none|table(?!-c[ea]).+)/,ic=/^margin/,vc=RegExp("^("+Ea+")(.*)$","i"),ya=RegExp("^("+Ea+")(?!px)[a-z%]+$","i"),xd=RegExp("^([-+])=("+Ea+")","i"),Ya={

},yd={
position:"absolute",
visibility:"hidden",display:"block"
},jc={
letterSpacing:0,fontWeight:400
},ea=["Top","Right","Bottom","Left"],yb=["Webkit","O","Moz","ms"],zd=f.fn.toggle;
f.fn.extend({
css:function(b,d){
return f.access(this,function(b,d,e){
return e!==c?f.style(b,d,e):f.css(b,d)
},b,d,1<arguments.length)
},show:function(){
return F(this,!0)
},hide:function(){
return F(this)
},toggle:function(b,c){
var d="boolean"==typeof b;
return f.isFunction(b)&&f.isFunction(c)?zd.apply(this,arguments):this.each(function(){
(d?b:M(this))?f(this).show():
f(this).hide()
})
}
});
f.extend({
cssHooks:{
opacity:{
get:function(b,c){
if(c){
var d=P(b,"opacity");
return""===d?"1":d
}
}
}
},cssNumber:{
fillOpacity:!0,fontWeight:!0,lineHeight:!0,opacity:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0
},cssProps:{
"float":f.support.cssFloat?"cssFloat":"styleFloat"
},style:function(b,d,e,l){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var g,q,u,m=f.camelCase(d),r=b.style;
d=f.cssProps[m]||(f.cssProps[m]=v(r,m));
u=f.cssHooks[d]||f.cssHooks[m];
if(e===c)return u&&"get"in u&&(g=u.get(b,
!1,l))!==c?g:r[d];
q=typeof e;
"string"===q&&(g=xd.exec(e))&&(e=(g[1]+1)*g[2]+parseFloat(f.css(b,d)),q="number");
if(!(null==e||"number"===q&&isNaN(e)))if("number"===q&&!f.cssNumber[m]&&(e+="px"),!u||!("set"in u)||(e=u.set(b,e,l))!==c)try{
r[d]=e
}catch(s){

}
}
},css:function(b,d,e,l){
var g,q,u,m=f.camelCase(d);
return d=f.cssProps[m]||(f.cssProps[m]=v(b.style,m)),u=f.cssHooks[d]||f.cssHooks[m],u&&"get"in u&&(g=u.get(b,!0,l)),g===c&&(g=P(b,d)),"normal"===g&&d in jc&&(g=jc[d]),e||l!==c?(q=parseFloat(g),e||
f.isNumeric(q)?q||0:g):g
},swap:function(b,c,d){
var f,e={

};
for(f in c)e[f]=b.style[f],b.style[f]=c[f];
d=d.call(b);
for(f in c)b.style[f]=e[f];
return d
}
});
b.getComputedStyle?P=function(c,d){
var e,l,g,q,u=b.getComputedStyle(c,null),m=c.style;
return u&&(e=u[d],""===e&&!f.contains(c.ownerDocument,c)&&(e=f.style(c,d)),ya.test(e)&&ic.test(d)&&(l=m.width,g=m.minWidth,q=m.maxWidth,m.minWidth=m.maxWidth=m.width=e,e=u.width,m.width=l,m.minWidth=g,m.maxWidth=q)),e
}:C.documentElement.currentStyle&&(P=function(b,
c){
var d,f,e=b.currentStyle&&b.currentStyle[c],l=b.style;
return null==e&&l&&l[c]&&(e=l[c]),ya.test(e)&&!vd.test(c)&&(d=l.left,f=b.runtimeStyle&&b.runtimeStyle.left,f&&(b.runtimeStyle.left=b.currentStyle.left),l.left="fontSize"===c?"1em":e,e=l.pixelLeft+"px",l.left=d,f&&(b.runtimeStyle.left=f)),""===e?"auto":e
});
f.each(["height","width"],function(b,c){
f.cssHooks[c]={
get:function(b,d,e){
if(d)return 0===b.offsetWidth&&wd.test(P(b,"display"))?f.swap(b,yd,function(){
return G(b,c,e)
}):G(b,c,e)
},set:function(b,
d,e){
return D(b,d,e?Xa(b,c,e,f.support.boxSizing&&"border-box"===f.css(b,"boxSizing")):0)
}
}
});
f.support.opacity||(f.cssHooks.opacity={
get:function(b,c){
return ud.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var d=b.style,e=b.currentStyle,l=f.isNumeric(c)?"alpha(opacity="+100*c+")":"",g=e&&e.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===f.trim(g.replace(tb,""))&&d.removeAttribute&&(d.removeAttribute("filter"),e&&!e.filter)))d.filter=
tb.test(g)?g.replace(tb,l):g+" "+l
}
});
f(function(){
f.support.reliableMarginRight||(f.cssHooks.marginRight={
get:function(b,c){
return f.swap(b,{
display:"inline-block"
},function(){
if(c)return P(b,"marginRight")
})
}
});
!f.support.pixelPosition&&f.fn.position&&f.each(["top","left"],function(b,c){
f.cssHooks[c]={
get:function(b,d){
if(d){
var e=P(b,c);
return ya.test(e)?f(b).position()[c]+"px":e
}
}
}
})
});
f.expr&&f.expr.filters&&(f.expr.filters.hidden=function(b){
return 0===b.offsetWidth&&0===b.offsetHeight||!f.support.reliableHiddenOffsets&&
"none"===(b.style&&b.style.display||P(b,"display"))
},f.expr.filters.visible=function(b){
return!f.expr.filters.hidden(b)
});
f.each({
margin:"",padding:"",border:"Width"
},function(b,c){
f.cssHooks[b+c]={
expand:function(d){
var f="string"==typeof d?d.split(" "):[d],e={

};
for(d=0;
4>d;
d++)e[b+ea[d]+c]=f[d]||f[d-2]||f[0];
return e
}
};
ic.test(b)||(f.cssHooks[b+c].set=D)
});
var Ad=/%20/g,wc=/\[\]$/,kc=/\r?\n/g,Bd=/^(?:color|date|datetime|datetime-local|email|hidden|month|number|password|range|search|tel|text|time|url|week)$/i,
Cd=/^(?:select|textarea)/i;
f.fn.extend({
serialize:function(){
return f.param(this.serializeArray())
},serializeArray:function(){
return this.map(function(){
return this.elements?f.makeArray(this.elements):this
}).filter(function(){
return this.name&&!this.disabled&&(this.checked||Cd.test(this.nodeName)||Bd.test(this.type))
}).map(function(b,c){
var d=f(this).val();
return null==d?null:f.isArray(d)?f.map(d,function(b){
return{
name:c.name,value:b.replace(kc,"\r\n")
}
}):{
name:c.name,value:d.replace(kc,"\r\n")
}
}).get()
}
});

f.param=function(b,d){
var e,l=[],g=function(b,c){
c=f.isFunction(c)?c():null==c?"":c;
l[l.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=f.ajaxSettings&&f.ajaxSettings.traditional);
if(f.isArray(b)||b.jquery&&!f.isPlainObject(b))f.each(b,function(){
g(this.name,this.value)
});
else for(e in b)L(e,b[e],d,g);
return l.join("&").replace(Ad,"+")
};
var qa,ka,Dd=/#.*$/,Ed=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Fd=/^(?:GET|HEAD)$/,Gd=/^\/\//,lc=/\?/,Hd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Id=/([?&])_=[^&]*/,mc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,nc=f.fn.load,Za={

},oc={

},pc=["*/"]+["*"];
try{
ka=yc.href
}catch(Rd){
ka=C.createElement("a"),ka.href="",ka=ka.href
}qa=mc.exec(ka.toLowerCase())||[];
f.fn.load=function(b,d,e){
if("string"!=typeof b&&nc)return nc.apply(this,arguments);
if(!this.length)return this;
var l,g,q,u=this,m=b.indexOf(" ");
return 0<=m&&(l=b.slice(m,b.length),b=b.slice(0,m)),f.isFunction(d)?(e=d,d=c):d&&"object"==typeof d&&(g="POST"),f.ajax({
url:b,type:g,dataType:"html",
data:d,complete:function(b,c){
e&&u.each(e,q||[b.responseText,c,b])
}
}).done(function(b){
q=arguments;
u.html(l?f("<div>").append(b.replace(Hd,"")).find(l):b)
}),this
};
f.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
f.fn[c]=function(b){
return this.on(c,b)
}
});
f.each(["get","post"],function(b,d){
f[d]=function(b,e,l,n){
return f.isFunction(e)&&(n=n||l,l=e,e=c),f.ajax({
type:d,url:b,data:e,success:l,dataType:n
})
}
});
f.extend({
getScript:function(b,d){
return f.get(b,
c,d,"script")
},getJSON:function(b,c,d){
return f.get(b,c,d,"json")
},ajaxSetup:function(b,c){
return c?sa(b,f.ajaxSettings):(c=b,b=f.ajaxSettings),sa(b,c),b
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
"* text":b.String,"text html":!0,"text json":f.parseJSON,"text xml":f.parseXML
},flatOptions:{
context:!0,url:!0
}
},ajaxPrefilter:za(Za),ajaxTransport:za(oc),ajax:function(b,d){
function e(b,d,j,n){
var q,p,r,x,A,F=d;
if(2!==G){
G=2;
m&&clearTimeout(m);
u=c;
g=n||"";
I.readyState=0<b?4:0;
if(j){
x=v;
n=I;
var T,Q,E,J,K=x.contents,L=x.dataTypes,O=x.responseFields;
for(Q in O)Q in j&&(n[O[Q]]=j[Q]);
for(;
"*"===L[0];
)L.shift(),
T===c&&(T=x.mimeType||n.getResponseHeader("content-type"));
if(T)for(Q in K)if(K[Q]&&K[Q].test(T)){
L.unshift(Q);
break
}if(L[0]in j)E=L[0];
else{
for(Q in j){
if(!L[0]||x.converters[Q+" "+L[0]]){
E=Q;
break
}J||(J=Q)
}E=E||J
}x=j=E?(E!==L[0]&&L.unshift(E),j[E]):void 0
}if(200<=b&&300>b||304===b)if(v.ifModified&&(A=I.getResponseHeader("Last-Modified"),A&&(f.lastModified[l]=A),A=I.getResponseHeader("Etag"),A&&(f.etag[l]=A)),304===b)F="notmodified",q=!0;
else{
var H;
a:{
q=v;
p=x;
var N,F=q.dataTypes.slice();
j=F[0];
T=
{

};
Q=0;
q.dataFilter&&(p=q.dataFilter(p,q.dataType));
if(F[1])for(H in q.converters)T[H.toLowerCase()]=q.converters[H];
for(;
r=F[++Q];
)if("*"!==r){
if("*"!==j&&j!==r){
H=T[j+" "+r]||T["* "+r];
if(!H)for(N in T)if(A=N.split(" "),A[1]===r&&(H=T[j+" "+A[0]]||T["* "+A[0]])){
!0===H?H=T[N]:!0!==T[N]&&(r=A[0],F.splice(Q--,0,r));
break
}if(!0!==H)if(H&&q["throws"])p=H(p);
else try{
p=H(p)
}catch(P){
H={
state:"parsererror",error:H?P:"No conversion from "+j+" to "+r
};
break a
}
}j=r
}H={
state:"success",data:p
}
}q=H;
F=q.state;

p=q.data;
r=q.error;
q=!r
}else if(r=F,!F||b)F="error",0>b&&(b=0);
I.status=b;
I.statusText=(d||F)+"";
q?M.resolveWith(z,[p,F,I]):M.rejectWith(z,[I,F,r]);
I.statusCode(C);
C=c;
s&&y.trigger("ajax"+(q?"Success":"Error"),[I,v,q?p:r]);
D.fireWith(z,[I,F]);
s&&(y.trigger("ajaxComplete",[I,v]),--f.active||f.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var l,g,q,u,m,r,s,x,v=f.ajaxSetup({

},d),z=v.context||v,y=z!==v&&(z.nodeType||z instanceof f)?f(z):f.event,M=f.Deferred(),D=f.Callbacks("once memory"),
C=v.statusCode||{

},F={

},E={

},G=0,J="canceled",I={
readyState:0,setRequestHeader:function(b,c){
if(!G){
var d=b.toLowerCase();
b=E[d]=E[d]||b;
F[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===G?g:null
},getResponseHeader:function(b){
var d;
if(2===G){
if(!q)for(q={

};
d=Ed.exec(g);
)q[d[1].toLowerCase()]=d[2];
d=q[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return G||(v.mimeType=b),this
},abort:function(b){
return b=b||J,u&&u.abort(b),e(0,b),this
}
};
M.promise(I);
I.success=I.done;

I.error=I.fail;
I.complete=D.add;
I.statusCode=function(b){
if(b){
var c;
if(2>G)for(c in b)C[c]=[C[c],b[c]];
else c=b[I.status],I.always(c)
}return this
};
v.url=((b||v.url)+"").replace(Dd,"").replace(Gd,qa[1]+"//");
v.dataTypes=f.trim(v.dataType||"*").toLowerCase().split(fa);
null==v.crossDomain&&(r=mc.exec(v.url.toLowerCase())||!1,v.crossDomain=r&&r.join(":")+(r[3]?"":"http:"===r[1]?80:443)!==qa.join(":")+(qa[3]?"":"http:"===qa[1]?80:443));
v.data&&v.processData&&"string"!=typeof v.data&&(v.data=f.param(v.data,
v.traditional));
na(Za,v,d,I);
if(2===G)return I;
s=v.global;
v.type=v.type.toUpperCase();
v.hasContent=!Fd.test(v.type);
s&&0===f.active++&&f.event.trigger("ajaxStart");
if(!v.hasContent&&(v.data&&(v.url+=(lc.test(v.url)?"&":"?")+v.data,delete v.data),l=v.url,!1===v.cache)){
r=f.now();
var K=v.url.replace(Id,"$1_="+r);
v.url=K+(K===v.url?(lc.test(v.url)?"&":"?")+"_="+r:"")
}(v.data&&v.hasContent&&!1!==v.contentType||d.contentType)&&I.setRequestHeader("Content-Type",v.contentType);
v.ifModified&&(l=l||v.url,
f.lastModified[l]&&I.setRequestHeader("If-Modified-Since",f.lastModified[l]),f.etag[l]&&I.setRequestHeader("If-None-Match",f.etag[l]));
I.setRequestHeader("Accept",v.dataTypes[0]&&v.accepts[v.dataTypes[0]]?v.accepts[v.dataTypes[0]]+("*"!==v.dataTypes[0]?", "+pc+";
 q=0.01":""):v.accepts["*"]);
for(x in v.headers)I.setRequestHeader(x,v.headers[x]);
if(!v.beforeSend||!1!==v.beforeSend.call(z,I,v)&&2!==G){
J="abort";
for(x in{
success:1,error:1,complete:1
})I[x](v[x]);
if(u=na(oc,v,d,I)){
I.readyState=1;
s&&y.trigger("ajaxSend",
[I,v]);
v.async&&0<v.timeout&&(m=setTimeout(function(){
I.abort("timeout")
},v.timeout));
try{
G=1,u.send(F,e)
}catch(L){
if(2>G)e(-1,L);
else throw L;

}
}else e(-1,"No Transport");
return I
}return I.abort()
},active:0,lastModified:{

},etag:{

}
});
var qc=[],Jd=/\?/,Va=/(=)\?(?=&|$)|\?\?/,Kd=f.now();
f.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var b=qc.pop()||f.expando+"_"+Kd++;
return this[b]=!0,b
}
});
f.ajaxPrefilter("json jsonp",function(d,e,l){
var g,q,u,m=d.data,r=d.url,v=!1!==d.jsonp,s=v&&Va.test(r),
x=v&&!s&&"string"==typeof m&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Va.test(m);
if("jsonp"===d.dataTypes[0]||s||x)return g=d.jsonpCallback=f.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,q=b[g],s?d.url=r.replace(Va,"$1"+g):x?d.data=m.replace(Va,"$1"+g):v&&(d.url+=(Jd.test(r)?"&":"?")+d.jsonp+"="+g),d.converters["script json"]=function(){
return u||f.error(g+" was not called"),u[0]
},d.dataTypes[0]="json",b[g]=function(){
u=arguments
},l.always(function(){
b[g]=
q;
d[g]&&(d.jsonpCallback=e.jsonpCallback,qc.push(g));
u&&f.isFunction(q)&&q(u[0]);
u=q=c
}),"script"
});
f.ajaxSetup({
accepts:{
script:"text/javascript, application/javascript, application/ecmascript, application/x-ecmascript"
},contents:{
script:/javascript|ecmascript/
},converters:{
"text script":function(b){
return f.globalEval(b),b
}
}
});
f.ajaxPrefilter("script",function(b){
b.cache===c&&(b.cache=!1);
b.crossDomain&&(b.type="GET",b.global=!1)
});
f.ajaxTransport("script",function(b){
if(b.crossDomain){
var d,f=
C.head||C.getElementsByTagName("head")[0]||C.documentElement;
return{
send:function(e,l){
d=C.createElement("script");
d.async="async";
b.scriptCharset&&(d.charset=b.scriptCharset);
d.src=b.url;
d.onload=d.onreadystatechange=function(b,e){
if(e||!d.readyState||/loaded|complete/.test(d.readyState))d.onload=d.onreadystatechange=null,f&&d.parentNode&&f.removeChild(d),d=c,e||l(200,"success")
};
f.insertBefore(d,f.firstChild)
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
f.ajaxSettings.xhr=b.ActiveXObject?function(){
var c;
if(!(c=!this.isLocal&&zb()))a:{
try{
c=new b.ActiveXObject("Microsoft.XMLHTTP");
break a
}catch(d){

}c=void 0
}return c
}:zb;
var vb=f.ajaxSettings.xhr();
f.extend(f.support,{
ajax:!!vb,cors:!!vb&&"withCredentials"in vb
});
f.support.ajax&&f.ajaxTransport(function(d){
if(!d.crossDomain||f.support.cors){
var e;
return{
send:function(l,g){
var q,u,m=d.xhr();
d.username?m.open(d.type,d.url,d.async,d.username,d.password):m.open(d.type,d.url,d.async);
if(d.xhrFields)for(u in d.xhrFields)m[u]=
d.xhrFields[u];
d.mimeType&&m.overrideMimeType&&m.overrideMimeType(d.mimeType);
!d.crossDomain&&!l["X-Requested-With"]&&(l["X-Requested-With"]="XMLHttpRequest");
try{
for(u in l)m.setRequestHeader(u,l[u])
}catch(r){

}m.send(d.hasContent&&d.data||null);
e=function(b,l){
var p,u,r,v,s;
try{
if(e&&(l||4===m.readyState))if(e=c,q&&(m.onreadystatechange=f.noop,ub&&delete ra[q]),l)4!==m.readyState&&m.abort();
else{
p=m.status;
r=m.getAllResponseHeaders();
v={

};
(s=m.responseXML)&&s.documentElement&&(v.xml=s);
try{
v.text=
m.responseText
}catch(x){

}try{
u=m.statusText
}catch(A){
u=""
}!p&&d.isLocal&&!d.crossDomain?p=v.text?200:404:1223===p&&(p=204)
}
}catch(z){
l||g(-1,z)
}v&&g(p,u,v,r)
};
d.async?4===m.readyState?setTimeout(e,0):(q=++Ld,ub&&(ra||(ra={

},f(b).unload(ub)),ra[q]=e),m.onreadystatechange=e):e()
},abort:function(){
e&&e(0,1)
}
}
}
});
var Aa,Wa,Md=/^(?:toggle|show|hide)$/,Nd=RegExp("^(?:([-+])=|)("+Ea+")([a-z%]*)$","i"),Od=/queueHooks$/,Ba=[function(b,c,d){
var e,l,g,q,u,m,r=this,v=b.style,s={

},x=[],z=b.nodeType&&M(b);
d.queue||
(u=f._queueHooks(b,"fx"),null==u.unqueued&&(u.unqueued=0,m=u.empty.fire,u.empty.fire=function(){
u.unqueued||m()
}),u.unqueued++,r.always(function(){
r.always(function(){
u.unqueued--;
f.queue(b,"fx").length||u.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[v.overflow,v.overflowX,v.overflowY],"inline"===f.css(b,"display")&&"none"===f.css(b,"float")&&(!f.support.inlineBlockNeedsLayout||"inline"===O(b.nodeName)?v.display="inline-block":v.zoom=1));
d.overflow&&(v.overflow="hidden",
f.support.shrinkWrapBlocks||r.done(function(){
v.overflow=d.overflow[0];
v.overflowX=d.overflow[1];
v.overflowY=d.overflow[2]
}));
for(e in c)l=c[e],Md.exec(l)&&(delete c[e],l!==(z?"hide":"show")&&x.push(e));
if(l=x.length){
g=f._data(b,"fxshow")||f._data(b,"fxshow",{

});
z?f(b).show():r.done(function(){
f(b).hide()
});
r.done(function(){
var c;
f.removeData(b,"fxshow",!0);
for(c in s)f.style(b,c,s[c])
});
for(e=0;
e<l;
e++)c=x[e],q=r.createTween(c,z?g[c]:0),s[c]=g[c]||f.style(b,c),c in g||(g[c]=q.start,z&&(q.end=q.start,
q.start="width"===c||"height"===c?1:0))
}
}],ta={
"*":[function(b,c){
var d,e,l=this.createTween(b,c),g=Nd.exec(c),q=l.cur(),u=+q||0,m=1,r=20;
if(g){
d=+g[2];
e=g[3]||(f.cssNumber[b]?"":"px");
if("px"!==e&&u){
u=f.css(l.elem,b,!0)||d||1;
do m=m||".5",u/=m,f.style(l.elem,b,u+e);
while(m!==(m=l.cur()/q)&&1!==m&&--r)
}l.unit=e;
l.start=u;
l.end=g[1]?u+(g[1]+1)*d:d
}return l
}]
};
f.Animation=f.extend(Bb,{
tweener:function(b,c){
f.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,e=0,l=b.length;
e<l;
e++)d=b[e],ta[d]=ta[d]||
[],ta[d].unshift(c)
},prefilter:function(b,c){
c?Ba.unshift(b):Ba.push(b)
}
});
f.Tween=R;
R.prototype={
constructor:R,init:function(b,c,d,e,l,g){
this.elem=b;
this.prop=d;
this.easing=l||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=e;
this.unit=g||(f.cssNumber[d]?"":"px")
},cur:function(){
var b=R.propHooks[this.prop];
return b&&b.get?b.get(this):R.propHooks._default.get(this)
},run:function(b){
var c,d=R.propHooks[this.prop];
return this.options.duration?this.pos=c=f.easing[this.easing](b,this.options.duration*
b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),d&&d.set?d.set(this):R.propHooks._default.set(this),this
}
};
R.prototype.init.prototype=R.prototype;
R.propHooks={
_default:{
get:function(b){
var c;
return null==b.elem[b.prop]||b.elem.style&&null!=b.elem.style[b.prop]?(c=f.css(b.elem,b.prop,!1,""),!c||"auto"===c?0:c):b.elem[b.prop]
},set:function(b){
f.fx.step[b.prop]?f.fx.step[b.prop](b):b.elem.style&&
(null!=b.elem.style[f.cssProps[b.prop]]||f.cssHooks[b.prop])?f.style(b.elem,b.prop,b.now+b.unit):b.elem[b.prop]=b.now
}
}
};
R.propHooks.scrollTop=R.propHooks.scrollLeft={
set:function(b){
b.elem.nodeType&&b.elem.parentNode&&(b.elem[b.prop]=b.now)
}
};
f.each(["toggle","show","hide"],function(b,c){
var d=f.fn[c];
f.fn[c]=function(e,l,g){
return null==e||"boolean"==typeof e||!b&&f.isFunction(e)&&f.isFunction(l)?d.apply(this,arguments):this.animate(Ca(c,!0),e,l,g)
}
});
f.fn.extend({
fadeTo:function(b,c,d,f){
return this.filter(M).css("opacity",
0).show().end().animate({
opacity:c
},b,d,f)
},animate:function(b,c,d,e){
var l=f.isEmptyObject(b),g=f.speed(c,d,e);
c=function(){
var c=Bb(this,f.extend({

},b),g);
l&&c.stop(!0)
};
return l||!1===g.queue?this.each(c):this.queue(g.queue,c)
},stop:function(b,d,e){
var l=function(b){
var c=b.stop;
delete b.stop;
c(e)
};
return"string"!=typeof b&&(e=d,d=b,b=c),d&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,d=null!=b&&b+"queueHooks",g=f.timers,j=f._data(this);
if(d)j[d]&&j[d].stop&&l(j[d]);
else for(d in j)j[d]&&
j[d].stop&&Od.test(d)&&l(j[d]);
for(d=g.length;
d--;
)g[d].elem===this&&(null==b||g[d].queue===b)&&(g[d].anim.stop(e),c=!1,g.splice(d,1));
(c||!e)&&f.dequeue(this,b)
})
}
});
f.each({
slideDown:Ca("show"),slideUp:Ca("hide"),slideToggle:Ca("toggle"),fadeIn:{
opacity:"show"
},fadeOut:{
opacity:"hide"
},fadeToggle:{
opacity:"toggle"
}
},function(b,c){
f.fn[b]=function(b,d,f){
return this.animate(c,b,d,f)
}
});
f.speed=function(b,c,d){
var e=b&&"object"==typeof b?f.extend({

},b):{
complete:d||!d&&c||f.isFunction(b)&&b,duration:b,
easing:d&&c||c&&!f.isFunction(c)&&c
};
e.duration=f.fx.off?0:"number"==typeof e.duration?e.duration:e.duration in f.fx.speeds?f.fx.speeds[e.duration]:f.fx.speeds._default;
if(null==e.queue||!0===e.queue)e.queue="fx";
return e.old=e.complete,e.complete=function(){
f.isFunction(e.old)&&e.old.call(this);
e.queue&&f.dequeue(this,e.queue)
},e
};
f.easing={
linear:function(b){
return b
},swing:function(b){
return 0.5-Math.cos(b*Math.PI)/2
}
};
f.timers=[];
f.fx=R.prototype.init;
f.fx.tick=function(){
for(var b,c=f.timers,
d=0;
d<c.length;
d++)b=c[d],!b()&&c[d]===b&&c.splice(d--,1);
c.length||f.fx.stop()
};
f.fx.timer=function(b){
b()&&f.timers.push(b)&&!Wa&&(Wa=setInterval(f.fx.tick,f.fx.interval))
};
f.fx.interval=13;
f.fx.stop=function(){
clearInterval(Wa);
Wa=null
};
f.fx.speeds={
slow:600,fast:200,_default:400
};
f.fx.step={

};
f.expr&&f.expr.filters&&(f.expr.filters.animated=function(b){
return f.grep(f.timers,function(c){
return b===c.elem
}).length
});
var rc=/^(?:body|html)$/i;
f.fn.offset=function(b){
if(arguments.length)return b===
c?this:this.each(function(c){
f.offset.setOffset(this,b,c)
});
var d,e,l,g,q,u,m,r={
top:0,left:0
},v=this[0],s=v&&v.ownerDocument;
if(s)return(e=s.body)===v?f.offset.bodyOffset(v):(d=s.documentElement,f.contains(d,v)?("undefined"!=typeof v.getBoundingClientRect&&(r=v.getBoundingClientRect()),l=Cb(s),g=d.clientTop||e.clientTop||0,q=d.clientLeft||e.clientLeft||0,u=l.pageYOffset||d.scrollTop,m=l.pageXOffset||d.scrollLeft,{
top:r.top+u-g,left:r.left+m-q
}):r)
};
f.offset={
bodyOffset:function(b){
var c=b.offsetTop,
d=b.offsetLeft;
return f.support.doesNotIncludeMarginInBodyOffset&&(c+=parseFloat(f.css(b,"marginTop"))||0,d+=parseFloat(f.css(b,"marginLeft"))||0),{
top:c,left:d
}
},setOffset:function(b,c,d){
var e=f.css(b,"position");
"static"===e&&(b.style.position="relative");
var l=f(b),g=l.offset(),q=f.css(b,"top"),u=f.css(b,"left"),m={

},r={

},v,s;
("absolute"===e||"fixed"===e)&&-1<f.inArray("auto",[q,u])?(r=l.position(),v=r.top,s=r.left):(v=parseFloat(q)||0,s=parseFloat(u)||0);
f.isFunction(c)&&(c=c.call(b,d,g));
null!=
c.top&&(m.top=c.top-g.top+v);
null!=c.left&&(m.left=c.left-g.left+s);
"using"in c?c.using.call(b,m):l.css(m)
}
};
f.fn.extend({
position:function(){
if(this[0]){
var b=this[0],c=this.offsetParent(),d=this.offset(),e=rc.test(c[0].nodeName)?{
top:0,left:0
}:c.offset();
return d.top-=parseFloat(f.css(b,"marginTop"))||0,d.left-=parseFloat(f.css(b,"marginLeft"))||0,e.top+=parseFloat(f.css(c[0],"borderTopWidth"))||0,e.left+=parseFloat(f.css(c[0],"borderLeftWidth"))||0,{
top:d.top-e.top,left:d.left-e.left
}
}
},offsetParent:function(){
return this.map(function(){
for(var b=
this.offsetParent||C.body;
b&&!rc.test(b.nodeName)&&"static"===f.css(b,"position");
)b=b.offsetParent;
return b||C.body
})
}
});
f.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,d){
var e=/Y/.test(d);
f.fn[b]=function(l){
return f.access(this,function(b,l,g){
var q=Cb(b);
if(g===c)return q?d in q?q[d]:q.document.documentElement[l]:b[l];
q?q.scrollTo(e?f(q).scrollLeft():g,e?g:f(q).scrollTop()):b[l]=g
},b,l,arguments.length,null)
}
});
f.each({
Height:"height",Width:"width"
},function(b,d){
f.each({
padding:"inner"+
b,content:d,"":"outer"+b
},function(e,l){
f.fn[l]=function(l,g){
var q=arguments.length&&(e||"boolean"!=typeof l),u=e||(!0===l||!0===g?"margin":"border");
return f.access(this,function(d,e,l){
var g;
return f.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(g=d.documentElement,Math.max(d.body["scroll"+b],g["scroll"+b],d.body["offset"+b],g["offset"+b],g["client"+b])):l===c?f.css(d,e,l,u):f.style(d,e,l,u)
},d,q?l:c,q,null)
}
})
});
b.jQuery=b.$=f;
"function"==typeof define&&define.amd&&define.amd.jQuery&&
define("jquery",[],function(){
return f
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
var m=document.createElement("object");

m.id="jukebox-flashstream-"+this.id;
m.setAttribute("type","application/x-shockwave-flash");
m.setAttribute("classid","clsid:d27cdb6e-ae6d-11cf-96b8-444553540000");
m.setAttribute("width","0");
m.setAttribute("height","0");
g.movie=d+"?x="+(Date.now?Date.now():+new Date);
g.flashvars=b.join("&amp;
");
for(e in g)b=document.createElement("param"),b.setAttribute("name",e),b.setAttribute("value",g[e]),m.appendChild(b);
c.outerHTML=m.outerHTML;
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
d,e,g=0,m=c.length;
g<m;
g++)if(e=c[g].e,c[g].m.length&&"object"===typeof c[g].m)for(var s=0,y=c[g].m.length;
s<y;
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
}catch(r){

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
function b(b,g,m,s){
try{
var y=window.XDomainRequest?new XDomainRequest:new XMLHttpRequest,r;
switch(b){
case "single-metric-write":r=c+"/metric/write/"+d+"/"+g+"/"+m;
break;
case "single-metric-read":r=c+"/metric/read/single/"+d+"/"+g;
break;
case "multi-metric-write":r=c+"/metric/write";
break;
case "multi-metric-read":r=c+"/metric/read/multi/"+d+"?"+g;
break;
case "leaderboard-read":r=c+"/leaderboard/read/"+d+"?"+g;
break;
case "leaderboard-write":break;
default:console.log("no mode found")
}y.onerror=
function(){
console.log(y.responseText)
};
y.onload=function(){
var b=JSON.parse(y.responseText);
s?(console.log("passing to callback ..."),s(b)):console.log(b)
};
window.XDomainRequest?y.open("GET",r):y.open("GET",r,!0);
y.send()
}catch(x){
console.log(x)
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
}catch(m){
console.log(m)
}
},Read:function(c,d,m){
var s="";
for(i=0;
i<c.length;
i++)s+="metric_name=",s+=c[i],i!=c.length-1&&(s+="&");
s+=m?"&rank_ascending=yes":"&rank_ascending=no";
console.log(s);
b("multi-metric-read",s,0,d)
}
};
MarketJS.Player={

};
MarketJS.Player.Read={
Leaderboard:function(b,g,m){
b=c+"/read/player/game/leaderboard/"+b+"/"+g+
"/"+d;
g={

};
try{
$.get(b,g,m,"json")
}catch(s){
console.log(s)
}
}
};
MarketJS.Login={
Basic:function(b,g){
var m={

};
m.game_key=d;
m.login_method="basic";
for(var s in b)m[s]=b[s];
console.log("login payload:",m);
try{
$.post(c+"/login",m,g)
}catch(y){
console.log(y)
}
}
};
MarketJS.Leaderboard={
Write:function(b,g,m,s){
var y={

};
y.game_key=d;
y.player_key=b;
y.metric_name=g;
y.metric_value=m;
y.cumulative=s?"true":"false";
try{
$.post(c+"/write/leaderboard",y,function(b){
console.log("Response: "+b)
})
}catch(r){
console.log(r)
}
},
Read:function(c,d,m,s){
c="metric_name="+c+(d?"&rank_ascending=yes":"&rank_ascending=no");
c+="&metric_count=";
c+=m;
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
var c=y[b];
return"string"===typeof c?c:"\\u"+("0000"+b.charCodeAt(0).toString(16)).slice(-4)
})+'"':'"'+b+'"'
}function d(b,e){
var l,g,u,v,y=m,F,D=e[b];
D&&"object"===typeof D&&"function"===typeof D.toJSON&&(D=D.toJSON(b));
"function"===typeof r&&(D=r.call(e,b,D));
switch(typeof D){
case "string":return c(D);
case "number":return isFinite(D)?String(D):"null";
case "boolean":case "null":return String(D);

case "object":if(!D)return"null";
m+=s;
F=[];
if("[object Array]"===Object.prototype.toString.apply(D)){
v=D.length;
for(l=0;
l<v;
l+=1)F[l]=d(l,D)||"null";
u=0===F.length?"[]":m?"[\n"+m+F.join(",\n"+m)+"\n"+y+"]":"["+F.join(",")+"]";
m=y;
return u
}if(r&&"object"===typeof r){
v=r.length;
for(l=0;
l<v;
l+=1)g=r[l],"string"===typeof g&&(u=d(g,D))&&F.push(c(g)+(m?": ":":")+u)
}else for(g in D)Object.hasOwnProperty.call(D,g)&&(u=d(g,D))&&F.push(c(g)+(m?": ":":")+u);
u=0===F.length?"{

}":m?"{
\n"+m+F.join(",\n"+m)+"\n"+
y+"
}":"{
"+F.join(",")+"
}";
m=y;
return u
}
}"function"!==typeof Date.prototype.toJSON&&(Date.prototype.toJSON=function(){
return isFinite(this.valueOf())?this.getUTCFullYear()+"-"+b(this.getUTCMonth()+1)+"-"+b(this.getUTCDate())+"T"+b(this.getUTCHours())+":"+b(this.getUTCMinutes())+":"+b(this.getUTCSeconds())+"Z":null
},String.prototype.toJSON=Number.prototype.toJSON=Boolean.prototype.toJSON=function(){
return this.valueOf()
});
var e=/[\u0000\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,
g=/[\\\"\x00-\x1f\x7f-\x9f\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,m,s,y={
"\b":"\\b","\t":"\\t","\n":"\\n","\f":"\\f","\r":"\\r",'"':'\\"',"\\":"\\\\"
},r;
"function"!==typeof JSON.stringify&&(JSON.stringify=function(b,c,e){
var g;
s=m="";
if("number"===typeof e)for(g=0;
g<e;
g+=1)s+=" ";
else"string"===typeof e&&(s=e);
if((r=c)&&"function"!==typeof c&&("object"!==typeof c||"number"!==typeof c.length))throw Error("JSON.stringify");
return d("",{
"":b
})
});

"function"!==typeof JSON.parse&&(JSON.parse=function(b,c){
function d(b,e){
var g,q,m=b[e];
if(m&&"object"===typeof m)for(g in m)Object.hasOwnProperty.call(m,g)&&(q=d(m,g),void 0!==q?m[g]=q:delete m[g]);
return c.call(b,e,m)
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
var m="undefined"===typeof c.createGain?c.createGainNode():c.createGain();
m.gain.value=1;
m.connect(c.destination)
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
d&&(m.gain.value=b);
for(var c in this._howls)if(this._howls.hasOwnProperty(c)&&!1===this._howls[c]._webAudio)for(b=0;
b<this._howls[c]._audioNode.length;
b++)this._howls[c]._audioNode[b].volume=this._howls[c]._volume*this._volume;
return this
}return d?m.gain.value:this._volume
},mute:function(){
this._setMuted(!0);
return this
},unmute:function(){
this._setMuted(!1);
return this
},_setMuted:function(b){
this._muted=b;
d&&(m.gain.value=b?0:this._volume);
for(var c in this._howls)if(this._howls.hasOwnProperty(c)&&
!1===this._howls[c]._webAudio)for(var e=0;
e<this._howls[c]._audioNode.length;
e++)this._howls[c]._audioNode[e].muted=b
}
};
var y=new s,s=null;
if(!e)var s=new Audio,r={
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
if(!e){
for(var u=0;
u<d._urls.length;
u++){
var m,s;
if(d._format)m=d._format;
else if(s=d._urls[u].toLowerCase().split("?")[0],m=
(m=s.match(/.+\.([^?]+)(\?|$)/))&&2<=m.length?m:s.match(/data\:audio\/([^?]+);
/))m=m[1];
else{
d.on("loaderror");
return
}if(r[m]){
g=d._urls[u];
break
}
}if(g){
d._src=g;
if(d._webAudio){
var x=g;
if(x in b)d._duration=b[x].duration,z(d);
else{
var D=new XMLHttpRequest;
D.open("GET",x,!0);
D.responseType="arraybuffer";
D.onload=function(){
c.decodeAudioData(D.response,function(c){
c&&(b[x]=c,z(d,c))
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
var G=new Audio;
d._audioNode.push(G);
G.src=g;
G._pos=0;
G.preload="auto";
G.volume=y._muted?0:d._volume*y.volume();
b[g]=d;
var O=function(){
d._duration=Math.ceil(10*G.duration)/10;
0===Object.getOwnPropertyNames(d._sprite).length&&(d._sprite={
_default:[0,1E3*d._duration]
});
d._loaded||(d._loaded=!0,d.on("load"));
d._autoplay&&d.play();
G.removeEventListener("canplaythrough",O,!1)
};
G.addEventListener("canplaythrough",O,!1);
G.load()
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
g._inactiveNode(function(m){
m._sprite=d;
var r=0<m._pos?m._pos:g._sprite[d][0]/1E3,s=g._sprite[d][1]/1E3-m._pos,x=!(!g._loop&&!g._sprite[d][2]),z="string"===typeof e?e:
Math.round(Date.now()*Math.random())+"",G,O={
id:z,sprite:d,loop:x
};
G=setTimeout(function(){
!g._webAudio&&x&&g.stop(O.id,O.timer).play(d,O.id);
g._webAudio&&!x&&(g._nodeById(O.id).paused=!0,g._nodeById(O.id)._pos=0);
!g._webAudio&&!x&&g.stop(O.id,O.timer);
g.on("end",z)
},1E3*s);
g._onendTimer.push(G);
O.timer=g._onendTimer[g._onendTimer.length-1];
if(g._webAudio){
G=g._sprite[d][0]/1E3;
var L=g._sprite[d][1]/1E3;
m.id=z;
m.paused=!1;
G=[x,G,L];
L=g._nodeById(z);
L.bufferSource=c.createBufferSource();
L.bufferSource.buffer=
b[g._src];
L.bufferSource.connect(L.panner);
L.bufferSource.loop=G[0];
G[0]&&(L.bufferSource.loopStart=G[1],L.bufferSource.loopEnd=G[1]+G[2]);
L.bufferSource.playbackRate.value=g._rate;
g._playStart=c.currentTime;
m.gain.value=g._volume;
"undefined"===typeof m.bufferSource.start?m.bufferSource.noteGrainOn(0,r,s):m.bufferSource.start(0,r,s)
}else if(4===m.readyState)m.id=z,m.currentTime=r,m.muted=y._muted,m.volume=g._volume*y.volume(),setTimeout(function(){
m.play()
},0);
else{
g._clearEndTimer(G);
var za=d,na=
e,sa=function(){
g.play(za,na);
m.removeEventListener("canplaythrough",sa,!1)
};
m.addEventListener("canplaythrough",sa,!1);
return g
}g.on("play");
"function"===typeof e&&e(z);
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
"undefined"===typeof e.bufferSource.stop?e.bufferSource.noteOff(0):
e.bufferSource.stop(0)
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
var e=c?d._nodeById(c):d._activeNode();
e&&(d._webAudio?e.gain.value=b:e.volume=
b*y.volume());
return d
}return d._volume
},loop:function(b){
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
g++)if(e._audioNode[g].paused&&4===e._audioNode[g].readyState)return e._webAudio?e._audioNode[g]._pos:e._audioNode[g].currentTime
},pos3d:function(b,c,d,e){
var g=this;
c="undefined"===typeof c||!c?0:c;
d="undefined"===typeof d||!d?-0.5:d;
if(!g._loaded)return g.on("play",function(){
g.pos3d(b,c,d,e)
}),g;
if(0<=b||0>b){
if(g._webAudio){
var m=e?g._nodeById(e):g._activeNode();
m&&(g._pos3d=[b,c,d],m.panner.setPosition(b,c,d))
}
}else return g._pos3d;
return g
},fade:function(b,c,d,
e,g){
var m=this,r=Math.abs(b-c),s=b>c?"down":"up",r=r/0.01,x=d/r;
if(!m._loaded)return m.on("load",function(){
m.fade(b,c,d,e,g)
}),m;
m.volume(b,g);
for(var z=1;
z<=r;
z++)(function(){
var b=Math.round(1E3*(m._volume+("up"===s?0.01:-0.01)*z))/1E3;
setTimeout(function(){
m.volume(b,g);
b===c&&e&&e()
},x*z)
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
var e;
this._webAudio?(e=this._setupAudioNode(),
b(e)):(this.load(),e=this._audioNode[this._audioNode.length-1],e.addEventListener("loadedmetadata",function(){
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
this._onendTimer[b]&&(clearTimeout(this._onendTimer[b]),
this._onendTimer.splice(b,1))
},_setupAudioNode:function(){
var b=this._audioNode,d=this._audioNode.length;
b[d]="undefined"===typeof c.createGain?c.createGainNode():c.createGain();
b[d].gain.value=this._volume;
b[d].paused=!0;
b[d]._pos=0;
b[d].readyState=4;
b[d].connect(m);
b[d].panner=c.createPanner();
b[d].panner.setPosition(this._pos3d[0],this._pos3d[1],this._pos3d[2]);
b[d].panner.connect(b[d]);
return b[d]
},on:function(b,c){
var d=this["_on"+b];
if("function"===typeof c)d.push(c);
else for(var e=0;
e<d.length;
e++)c?
d[e].call(this,c):d[e].call(this);
return this
},off:function(b,c){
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
c=y._howls.indexOf(this);
null!==c&&0<=c&&y._howls.splice(c,1);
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
Howler:y,Howl:x
}
});
"undefined"!==typeof exports&&(exports.Howler=y,exports.Howl=x);
window.Howler=y;
window.Howl=x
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
var m=d.requires[g];
ig.modules[m]?ig.modules[m].loaded||(e=!1):
(e=!1,ig._loadScript(m,d.name))
}e&&d.body&&(ig._loadQueue.splice(c,1),d.loaded=!0,d.body(),b=!0,c--)
}if(b)ig._execModules();
else if(!ig.baked&&0==ig._waitForOnload&&0!=ig._loadQueue.length){
b=[];
for(c=0;
c<ig._loadQueue.length;
c++){
e=[];
m=ig._loadQueue[c].requires;
for(g=0;
g<m.length;
g++)d=ig.modules[m[g]],(!d||!d.loaded)&&e.push(m[g]);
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
var m=e++;
g[m]=!0;
var l=function(){
g[m]&&(b.requestAnimationFrame(l,d),c())
};
b.requestAnimationFrame(l,d);
return m
};
b.ig.clearAnimation=function(b){
delete g[b]
}
}else b.ig.setAnimation=function(c){
return b.setInterval(c,1E3/60)
},b.ig.clearAnimation=function(c){
b.clearInterval(c)
};
var m=!1,s=/xyz/.test(function(){
xyz
})?/\bparent\b/:/.*/;
b.ig.Class=function(){

};
var y=function(b){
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
if(!m){
if(this.staticInstantiate){
var b=this.staticInstantiate.apply(this,arguments);
if(b)return b
}for(var c in this)"object"==typeof this[c]&&(this[c]=ig.copy(this[c]));
this.init&&this.init.apply(this,arguments)
}return this
}var e=this.prototype;
m=!0;
var g=new this;
m=!1;
for(var q in c)g[q]=
"function"==typeof c[q]&&"function"==typeof e[q]&&s.test(c[q])?function(b,c){
return function(){
var d=this.parent;
this.parent=e[b];
var g=c.apply(this,arguments);
this.parent=d;
return g
}
}(q,c[q]):c[q];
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
var c=this.width*b,d=this.height*b,e=ig.$new("canvas");

e.width=this.width;
e.height=this.height;
e=e.getContext("2d");
e.drawImage(this.data,0,0,this.width,this.height,0,0,this.width,this.height);
var e=e.getImageData(0,0,this.width,this.height),g=ig.$new("canvas");
g.width=c;
g.height=d;
for(var m=g.getContext("2d"),s=m.getImageData(0,0,c,d),y=0;
y<d;
y++)for(var r=0;
r<c;
r++){
var x=4*(Math.floor(y/b)*this.width+Math.floor(r/b)),z=4*(y*c+r);
s.data[z]=e.data[x];
s.data[z+1]=e.data[x+1];
s.data[z+2]=e.data[x+2];
s.data[z+3]=e.data[x+3]
}m.putImageData(s,0,0);
this.data=
g
},draw:function(b,c,d,e,g,m){
if(this.loaded){
var s=ig.system.scale;
g=(g?g:this.width)*s;
m=(m?m:this.height)*s;
ig.system.context.drawImage(this.data,d?d*s:0,e?e*s:0,g,m,ig.system.getDrawPos(b),ig.system.getDrawPos(c),g,m);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,e,g,m,s){
g=g?g:e;
if(this.loaded&&!(e>this.width||g>this.height)){
var y=ig.system.scale,r=Math.floor(e*y),x=Math.floor(g*y),z=m?-1:1,l=s?-1:1;
if(m||s)ig.system.context.save(),ig.system.context.scale(z,l);
ig.system.context.drawImage(this.data,
Math.floor(d*e)%this.width*y,Math.floor(d*e/this.width)*g*y,r,x,ig.system.getDrawPos(b)*z-(m?r:0),ig.system.getDrawPos(c)*l-(s?x:0),r,x);
(m||s)&&ig.system.context.restore();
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
for(var g=this.height+this.lineSpacing,m=0;
m<b.length;
m++)this.draw(b[m],c,d+m*g,e)
}else{
if(e==ig.Font.ALIGN.RIGHT||e==ig.Font.ALIGN.CENTER)m=this._widthForLine(b),c-=e==ig.Font.ALIGN.CENTER?m/2:m;
1!==this.alpha&&(ig.system.context.globalAlpha=this.alpha);
for(m=0;
m<b.length;
m++)e=b.charCodeAt(m),
c+=this._drawChar(e-this.firstChar,c,d);
1!==this.alpha&&(ig.system.context.globalAlpha=1);
ig.Image.drawCount+=b.length
}
},_drawChar:function(b,c,d){
if(!this.loaded||0>b||b>=this.indices.length)return 0;
var e=ig.system.scale,g=this.widthMap[b]*e,m=(this.height-2)*e;
ig.system.context.drawImage(this.data,this.indices[b]*e,0,g,m,ig.system.getDrawPos(c),ig.system.getDrawPos(d),g,m);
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
var m=4*g+3;
0!=c.data[m]?e++:0==c.data[m]&&e&&(this.widthMap.push(e),this.indices.push(g-e),d++,e=0)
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
}var m=new Audio(e);
d&&(m.addEventListener("canplaythrough",function y(c){
m.removeEventListener("canplaythrough",y,!1);
d(b,!0,c)
},!1),m.addEventListener("error",function(c){
d(b,!0,c)
},!1));
m.preload="auto";
m.load();
this.clips[b]=[m];
if(c)for(c=1;
c<ig.Sound.channels;
c++)g=new Audio(e),g.load(),this.clips[b].push(g);
return m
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
ig.main=function(b,c,d,e,g,m,s){
ig.system=new ig.System(b,d,e,g,m||1);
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
for(var m in this.tiledef)m|0>this.lastSlope&&(this.lastSlope=m|0)
},trace:function(b,c,g,m,s,y){
var r={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},x=Math.ceil(Math.max(Math.abs(g),Math.abs(m))/this.tilesize);
if(1<x)for(var z=g/x,l=m/x,q=0;
q<x&&(z||l)&&!(this._traceStep(r,
b,c,z,l,s,y,g,m,q),b=r.pos.x,c=r.pos.y,r.collision.x&&(g=z=0),r.collision.y&&(m=l=0),r.collision.slope);
q++);
else this._traceStep(r,b,c,g,m,s,y,g,m,0);
return r
},_traceStep:function(b,c,g,m,s,y,r,x,z,l){
b.pos.x+=m;
b.pos.y+=s;
var q=0;
if(m){
var u=0<m?y:0,v=0>m?this.tilesize:0,q=Math.max(Math.floor(g/this.tilesize),0),M=Math.min(Math.ceil((g+r)/this.tilesize),this.height);
m=Math.floor((b.pos.x+u)/this.tilesize);
var F=Math.floor((c+u)/this.tilesize);
if(0<l||m==F||0>F||F>=this.width)F=-1;
if(0<=m&&m<this.width)for(var D=
q;
D<M&&!(-1!=F&&(q=this.data[D][F],1<q&&q<=this.lastSlope&&this._checkTileDef(b,q,c,g,x,z,y,r,F,D)));
D++)if(q=this.data[D][m],1==q||q>this.lastSlope||1<q&&this._checkTileDef(b,q,c,g,x,z,y,r,m,D)){
if(1<q&&q<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=q;
c=b.pos.x=m*this.tilesize-u+v;
x=0;
break
}
}if(s){
u=0<s?r:0;
s=0>s?this.tilesize:0;
q=Math.max(Math.floor(b.pos.x/this.tilesize),0);
v=Math.min(Math.ceil((b.pos.x+y)/this.tilesize),this.width);
D=Math.floor((b.pos.y+u)/this.tilesize);

M=Math.floor((g+u)/this.tilesize);
if(0<l||D==M||0>M||M>=this.height)M=-1;
if(0<=D&&D<this.height)for(m=q;
m<v&&!(-1!=M&&(q=this.data[M][m],1<q&&q<=this.lastSlope&&this._checkTileDef(b,q,c,g,x,z,y,r,m,M)));
m++)if(q=this.data[D][m],1==q||q>this.lastSlope||1<q&&this._checkTileDef(b,q,c,g,x,z,y,r,m,D)){
if(1<q&&q<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=q;
b.pos.y=D*this.tilesize-u+s;
break
}
}
},_checkTileDef:function(b,c,g,m,s,y,r,x,z,l){
var q=this.tiledef[c];
if(!q)return!1;
c=(q[2]-
q[0])*this.tilesize;
var u=(q[3]-q[1])*this.tilesize,v=q[4];
r=g+s+(0>u?r:0)-(z+q[0])*this.tilesize;
x=m+y+(0<c?x:0)-(l+q[1])*this.tilesize;
if(0<c*x-u*r){
if(0>s*-u+y*c)return v;
z=Math.sqrt(c*c+u*u);
l=u/z;
z=-c/z;
var M=r*l+x*z,q=l*M,M=z*M;
if(q*q+M*M>=s*s+y*y)return v||0.5>c*(x-y)-u*(r-s);
b.pos.x=g+s-q;
b.pos.y=m+y-M;
b.collision.slope={
x:c,y:u,nx:l,ny:z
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
trace:function(b,c,g,m){
return{
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b+g,y:c+m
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
for(var m=0;
m<d;
m++)this.preRenderedChunks[g][m]=this.preRenderChunk(m,g,m==d-1?b-m*this.chunkSize:this.chunkSize,g==e-1?c-g*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,
c,d,e){
var g=d/this.tilesize/ig.system.scale+1,m=e/this.tilesize/ig.system.scale+1,s=b*this.chunkSize/ig.system.scale%this.tilesize,y=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var r=ig.$new("canvas");
r.width=d;
r.height=e;
d=ig.system.context;
ig.system.context=r.getContext("2d");
for(e=0;
e<g;
e++)for(var x=0;
x<m;
x++)if(e+b<this.width&&x+c<this.height){
var z=this.data[x+c][e+b];

z&&this.tiles.drawTile(e*this.tilesize-s,x*this.tilesize-y,z-1,this.tilesize)
}ig.system.context=d;
return r
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
this.repeat&&(b%=this.width*this.tilesize*ig.system.scale,c%=this.height*this.tilesize*ig.system.scale);
var d=Math.max(Math.floor(b/
this.chunkSize),0),e=Math.max(Math.floor(c/this.chunkSize),0),g=Math.ceil((b+ig.system.realWidth)/this.chunkSize),m=Math.ceil((c+ig.system.realHeight)/this.chunkSize),s=this.preRenderedChunks[0].length,y=this.preRenderedChunks.length;
this.repeat||(g=Math.min(g,s),m=Math.min(m,y));
for(var r=0;
e<m;
e++){
for(var x=0,z=d;
z<g;
z++){
var l=this.preRenderedChunks[e%y][z%s],q=-b+z*this.chunkSize-x,u=-c+e*this.chunkSize-r;
ig.system.context.drawImage(l,q,u);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle=
"#f0f",ig.system.context.strokeRect(q,u,this.chunkSize,this.chunkSize));
this.repeat&&l.width<this.chunkSize&&q+l.width<ig.system.realWidth&&(x=this.chunkSize-l.width,g++)
}this.repeat&&l.height<this.chunkSize&&u+l.height<ig.system.realHeight&&(r=this.chunkSize-l.height,m++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),e=(this.scroll.y/this.tilesize).toInt(),g=this.scroll.x%this.tilesize,m=this.scroll.y%this.tilesize,s=-g-this.tilesize,g=ig.system.width+this.tilesize-
g,y=ig.system.height+this.tilesize-m,r=-1,m=-m-this.tilesize;
m<y;
r++,m+=this.tilesize){
var x=r+e;
if(x>=this.height||0>x){
if(!this.repeat)continue;
x=0<x?x%this.height:(x+1)%this.height+this.height-1
}for(var z=-1,l=s;
l<g;
z++,l+=this.tilesize){
b=z+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=0<b?b%this.width:(b+1)%this.width+this.width-1
}if(b=this.data[x][b])(c=this.anims[b-1])?c.draw(l,m):this.tiles.drawTile(l,m,b-1,this.tilesize)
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

},g=Math.floor(d.pos.y/this.cellSize),m=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,s=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,y=Math.floor(d.pos.x/this.cellSize);
y<m;
y++)for(var r=g;
r<s;
r++)if(b[y])if(b[y][r]){
for(var x=b[y][r],z=0;
z<x.length;
z++)d.touches(x[z])&&!e[x[z].id]&&(e[x[z].id]=!0,ig.Entity.checkPair(d,x[z]));
x.push(d)
}else b[y][r]=[d];
else b[y]={

},b[y][r]=[d]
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
m=g.getContext("2d"),s=c.tiles.width*e,y=c.tiles.height*e,r=s/c.tilesize;
m.drawImage(c.tiles.data,0,0,s,y,0,0,r,y/c.tilesize);
m=ig.$new("canvas");
m.width=c.width*e;
m.height=c.height*e;
var x=m.getContext("2d");
ig.game.clearColor&&(x.fillStyle=ig.game.clearColor,x.fillRect(0,0,s,y));
for(y=s=0;
y<c.width;
y++)for(var z=0;
z<c.height;
z++)(s=c.data[z][y])&&x.drawImage(g,Math.floor((s-1)*e%r),Math.floor((s-1)*e/r)*e,e,e,y*e,z*e,e,e);
g=ig.$new("div");
g.className="ig_debug_map_container";
g.style.width=c.width*
e+"px";
g.style.height=c.height*e+"px";
r=ig.$new("div");
r.className="ig_debug_map_screen";
r.style.width=ig.system.width/c.tilesize*e-2+"px";
r.style.height=ig.system.height/c.tilesize*e-2+"px";
this.mapScreens[d]=r;
g.appendChild(m);
g.appendChild(r);
b.container.appendChild(g)
},afterRun:function(){
for(var b=ig.system.scale,c=0;
c<this.maps.length;
c++){
var d=this.maps[c],e=this.mapScreens[c];
if(d&&e){
var g=d.scroll.x/d.tilesize,m=d.scroll.y/d.tilesize;
d.repeat&&(g%=d.width,m%=d.height);
e.style.left=g*b+
"px";
e.style.top=m*b+"px"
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
var m=ig.$new("span");
m.className="ig_debug_legend";
m.appendChild(e);
m.appendChild(document.createTextNode(c+" ("));
m.appendChild(g);
m.appendChild(document.createTextNode("ms)"));
this.container.appendChild(m);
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
splashDesktop:new ig.Image("media/graphics/splash/desktop/cover.jpg"),splashMobile:new ig.Image("media/graphics/splash/mobile/cover.jpg"),barBg:new ig.Image("media/graphics/splash/bar_bg.png"),bar:new ig.Image("media/graphics/splash/bar.png"),barUnicorn:new ig.Image("media/graphics/splash/unicorn.png"),init:function(b,c){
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
0>=this._drawStatus&&(this._drawStatus=0.01);
ig.system.context.drawImage(this.barBg.data,0,0,this.barBg.width,this.barBg.height,72,268,this.barBg.width,this.barBg.height);
ig.system.context.drawImage(this.bar.data,0,0,this.bar.width*
this._drawStatus,this.bar.height,72,268,this.bar.width*this._drawStatus,this.bar.height);
ig.system.context.drawImage(this.barUnicorn.data,46+this.bar.width*this._drawStatus,268-this.bar.height/2)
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

},m={

},s={

},y=0,r=!1,x=!1,z=!1;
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
y=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
x=!0;
r=new ig.Timer;
for(var d in c)this.initEnd(d,c,m);
for(d in m)this.initStart(d,m,b,g),this.initDelta(d,s,b,m)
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
if(!x)return!1;
if(this.delay){
if(r.delta()<this.delay)return;
this.delay=0;
r.reset()
}if(this.paused||this.complete)return!1;
var c=(r.delta()+y)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in s)this.propUpdate(property,b,g,s,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
z&&z.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in g)this.propSet(property,g,b);
y=0;
r.reset();
-1!=this.loopNum&&this.loopNum--
}else if(this.loop==ig.Tween.Loop.Reverse){
c={

};
d={

};
ig.merge(c,m);
ig.merge(d,g);
ig.merge(g,c);
ig.merge(m,d);
for(property in m)this.initDelta(property,s,b,m);
y=0;
r.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
y+=r.delta()
};
this.resume=function(){
this.paused=
!1;
r.reset()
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
resources:["media/audio/bgm_mobile.mp3","media/audio/bgm_mobile.ogg"],autoplay:"music",spritemap:{
music:{
start:0,end:11.38,loop:!0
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
var m=window.innerHeight/mobileHeight,s=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*s);
$("#"+g.id).css("top",this.pos.y*m);
$("#"+g.id).css("width",this.size.x*s);
$("#"+g.id).css("height",this.size.y*m)
}else m=w/2-destW/2,s=h/2-destH/2,console.log(m,s),$("#"+g.id).css("left",m+this.pos.x*multiplier),$("#"+g.id).css("top",s+this.pos.y*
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
}catch(e){
console.log(e)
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
this.checkClickableLayer(b,_SETTINGS.Branding.Logo.Link,!0);
console.log("branding logo spawed ...")
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==b)return!0;
return!1
},checkClickableLayer:function(b,
c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"branding/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,e){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var m=window.innerHeight/mobileHeight,s=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*s);
$("#"+
g.id).css("top",this.pos.y*m);
$("#"+g.id).css("width",this.size.x*s);
$("#"+g.id).css("height",this.size.y*m)
}else m=w/2-destW/2,s=h/2-destH/2,console.log(m,s),$("#"+g.id).css("left",m+this.pos.x*multiplier),$("#"+g.id).css("top",s+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
e?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+g.id).html("<a href='"+c+"'><img style='width:100%;
height:100%' src='"+
d+"'></a>");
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
gravityFactor:0,logo:new ig.AnimationSheet("media/graphics/sprites/btn_more_games.png",64,66),size:{
x:64,y:66
},zIndex:750,init:function(b,c,d){
this.parent(b,c,d);
"undefined"==typeof wm&&(_SETTINGS.MoreGames.Enabled?(d?(console.log("settings found ... using that div layer name"),b=d.div_layer_name):b="more-games",console.log("div_layer_name:",b),this.checkClickableLayer(b,
_SETTINGS.MoreGames.Link,!0)):this.kill());
this.anims.idle=new ig.Animation(this.logo,0,[0],!0);
this.currentAnim=this.anims.idle
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==b)return console.log("clickable layer already exists ..."),!0;
console.log("doesnt exist yet ...");
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,
c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,e){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var m=window.innerHeight/mobileHeight,s=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*s);
$("#"+g.id).css("top",this.pos.y*m);
$("#"+g.id).css("width",this.size.x*s);
$("#"+g.id).css("height",this.size.y*m)
}else m=document.getElementById("game").offsetLeft,
s=document.getElementById("game").offsetTop,$("#"+g.id).css("left",m+this.pos.x*multiplier),$("#"+g.id).css("top",s+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
e?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+g.id).html("<a href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>");
dynamicClickableEntityDivs[b]={

};
dynamicClickableEntityDivs[b].width=
this.size.x*multiplier;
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
for(var e=0,g=1;
48>=g;
g+=1)b.lineTo(0+800*Math.cos(2*g*Math.PI/48),0+800*Math.sin(2*g*Math.PI/48)),e++,2==e&&(e=0,b.lineTo(0,0));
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
ig.game.kittySound.play()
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
type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,isClicking:!1,isHovering:!1,firstClick:!1,isReleased:!1,hoveringItem:null,objectArray:[],ignorePause:!0,zIndex:-1,check:function(b){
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

ig.module("game.entities.background").requires("impact.entity").defines(function(){
EntityBackground=ig.Entity.extend({
size:{
x:48,y:48
},image:new ig.Image("media/graphics/backgrounds/desktop/bg1.png"),scrollVal:0,speed:1,zIndex:10,init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
var b=ig.game.getEntitiesByType(EntityIngameBrain)[0].timeBuff,c=ig.game.getEntitiesByType(EntityIngameBrain)[0].isGameBegin;
b&&c&&(this.speed=0.5)
},draw:function(){
if(!ig.global.wm){
var b=ig.system.context,c=this.image.width;

this.scrollVal>=c&&(this.scrollVal=0);
this.scrollVal+=this.speed;
b.drawImage(this.image.data,-this.scrollVal,0,this.image.width,this.image.height);
b.drawImage(this.image.data,c-this.scrollVal,0,this.image.width,this.image.height)
}
}
})
});
ig.baked=!0;

ig.module("game.entities.background1").requires("game.entities.background").defines(function(){
EntityBackground1=EntityBackground.extend({
image:new ig.Image("media/graphics/backgrounds/desktop/bg2.png"),speed:1.5,zIndex:15,init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
var b=ig.game.getEntitiesByType(EntityIngameBrain)[0].timeBuff,c=ig.game.getEntitiesByType(EntityIngameBrain)[0].isGameBegin;
b&&c&&(this.speed=1)
}
})
});
ig.baked=!0;

ig.module("game.entities.background2").requires("game.entities.background").defines(function(){
EntityBackground2=EntityBackground.extend({
image:new ig.Image("media/graphics/backgrounds/desktop/bg3.png"),speed:2.5,zIndex:30,init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
var b=ig.game.getEntitiesByType(EntityIngameBrain)[0].timeBuff,c=ig.game.getEntitiesByType(EntityIngameBrain)[0].isGameBegin;
b&&c&&(this.speed=1.5)
}
})
});
ig.baked=!0;

ig.module("game.entities.menu-title").requires("impact.entity").defines(function(){
EntityMenuTitle=ig.Entity.extend({
size:{
x:391,y:157
},animSheet:new ig.AnimationSheet("media/graphics/sprites/menu_title.png",391,157),zIndex:50,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0])
}
})
});
ig.baked=!0;

ig.module("game.entities.menu-unicorn").requires("impact.entity").defines(function(){
EntityMenuUnicorn=ig.Entity.extend({
size:{
x:100,y:80
},animSheet:new ig.AnimationSheet("media/graphics/sprites/unicorn.png",100,80),zIndex:50,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0,1,2])
}
})
});
ig.baked=!0;

ig.module("game.entities.ingame-select").requires("impact.entity").defines(function(){
EntityIngameSelect=ig.Entity.extend({
zIndex:20,size:{
x:302,y:498
},animSheet:new ig.AnimationSheet("media/graphics/sprites/selection_bg.png",302,498),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0])
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.ingame-select-btn").requires("impact.entity").defines(function(){
EntityIngameSelectBtn=ig.Entity.extend({
type:ig.Entity.TYPE.B,zIndex:30,size:{
x:62,y:62
},animSheet:new ig.AnimationSheet("media/graphics/sprites/select_btns.png",62,62),isSelected:!1,isClicking:!1,image:new ig.Image("media/graphics/sprites/select_btns.png"),init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.isClicking&&(ig.input.released("click")&&this.release(!0),this.checkOverlap())
},clicked:function(){
this.isClicking=
!0;
ig.ua.android||ig.game.buttonSound.play()
},release:function(b){
this.isClicking=!1;
if(b){
b=ig.game.getEntitiesByType(EntityIngameBrain)[0].totalTool;
var c=ig.game.getEntitiesByType(EntityIngameBrain)[0].totalToolCost,d=ig.game.getEntitiesByType(EntityIngameBrain)[0].score;
if(this.isSelected)this.isSelected=!1,ig.game.getEntitiesByType(EntityIngameBrain)[0].totalTool--,ig.game.getEntitiesByType(EntityIngameBrain)[0].totalToolCost-=this.price,ig.game.getEntitiesByType(EntityIngameBrain)[0].posTaken[this.posBox]=
0,this.debuff();
else if(3>b&&d>=c+this.price){
this.isSelected=!0;
ig.game.getEntitiesByType(EntityIngameBrain)[0].totalToolCost+=this.price;
ig.game.getEntitiesByType(EntityIngameBrain)[0].totalTool++;
b=ig.game.getEntitiesByType(EntityIngameBrain)[0].posTaken;
for(c=b.length-1;
0<=c;
c--)0==b[c]&&(this.posBox=c);
ig.game.getEntitiesByType(EntityIngameBrain)[0].posTaken[this.posBox]=1;
this.buff()
}
}
},checkOverlap:function(){
var b=ig.game.getEntitiesByType(EntityPointer)[0];
return b.pos.x>this.pos.x+this.size.x||
b.pos.x+b.size.x<this.pos.x||b.pos.y>this.pos.y+this.size.y||b.pos.y+b.size.y<this.pos.y?(this.release(!1),!1):!0
},draw:function(){
this.parent();
var b=ig.system.context;
if(!ig.global.wm){
ig.game.getEntitiesByType(EntityIngameBrain);
var c=ig.game.getEntitiesByType(EntityIngameBrain)[0].totalToolCost,d=ig.game.getEntitiesByType(EntityIngameSelect)[0].pos.x,e=ig.game.getEntitiesByType(EntityIngameSelect)[0].pos.y,g=[33,119,205];
b.font="20px Visitor";
b.fillStyle="white";
b.fillText(this.price,this.pos.x+
26,this.pos.y+this.size.y+22);
b.fillText(c,d+136,e+114);
if(this.checkOverlap()||this.isSelected)b.strokeStyle="#ffffff",b.lineWidth=5,b.strokeRect(this.pos.x,this.pos.y,this.size.x,this.size.y);
this.checkOverlap()&&(b.font="20px Visitor",b.fillStyle="white",b.fillText(this.disc1,d+25,e+420),b.fillText(this.disc2,d+25,e+440),this.disc3&&b.fillText(this.disc3,d+25,e+460));
this.isSelected&&b.drawImage(this.image.data,this.imgpos.x,this.imgpos.y,62,62,d+g[this.posBox],e+24,62,62)
}
}
})
});
ig.baked=!0;

ig.module("game.entities.ingame-brain").requires("impact.entity").defines(function(){
EntityIngameBrain=ig.Entity.extend({
size:{
x:100,y:100
},pillarSpace:110,isCreating:!1,isStop:!1,score:0,spawnTimerCreated:!1,isGameOver:!1,ingamescore:0,isResult:!1,isReachLimit:!1,totalTool:0,totalToolCost:0,posTaken:[0,0,0],timeBuff:!1,speedBuff:!1,smallBuff:!1,protectBuff:!1,expandBuff:!1,doubleBuff:!1,isGameBegin:!1,init:function(b,c,d){
this.parent(b,c,d);
void 0!=localStorage.FlappyUnicornGem?(9999<parseInt(localStorage.FlappyUnicornGem)&&
(localStorage.FlappyUnicornGem=9999,this.isReachLimit=!0),this.score=parseInt(localStorage.FlappyUnicornGem)):(this.score=0,localStorage.FlappyUnicornGem=0);
void 0==localStorage.FlappyUnicornHigh&&(localStorage.FlappyUnicornHigh=0)
},update:function(){
this.parent();
var b=2;
this.timeBuff&&(b=4);
this.expandBuff&&(this.pillarSpace=130);
this.spawnTimer&&0<this.spawnTimer.delta()&&(this.spawnTimer.set(b),this.createPillar());
ig.game.getEntitiesByType("EntityIngameUnicorn")[0]&&ig.game.getEntitiesByType("EntityIngameUnicorn")[0].isReachBottom&&
!this.isStop&&this.controlGame("stop");
this.isGameOver&&!this.isResult&&this.spawnResultTimer();
this.resultTimer&&0<this.resultTimer.delta()&&(this.resultTimer=null,this.spawnResult())
},createGame:function(){
this.isGameBegin=!0;
this.score-=this.totalToolCost;
this.speedBuff&&(this.score+=5);
localStorage.FlappyUnicornGem=this.score;
this.totalToolCost=0;
var b=210;
this.smallBuff&&(b=225);
ig.game.spawnEntity(EntityIngameUnicorn,b,255);
ig.game.spawnEntity(EntityIngameTap,212,360);
ig.game.spawnEntity(EntityIngameStop,
70,15);
ig.game.spawnEntity(EntityIngameScore,250,100);
this.protectBuff&&ig.game.spawnEntity(EntityIngameProtect,b-10,245);
ig.game.sortEntitiesDeferred()
},clearBuff:function(){
this.isGameBegin=this.doubleBuff=this.expandBuff=this.protectBuff=this.smallBuff=this.speedBuff=this.timeBuff=!1
},createSpawnTimer:function(){
this.spawnTimer=new ig.Timer(2);
this.spawnTimerCreated=!0
},createPillar:function(){
var b=ig.system.height-354-this.pillarSpace,b=Math.floor(Math.random()*(354-b+1))+b,c=ig.system.width,
d=ig.system.height-b-this.pillarSpace-354;
ig.game.spawnEntity(EntityIngamePillar,c,ig.system.height-b);
ig.game.spawnEntity(EntityIngamePillar,c,d,{
isTop:!0
});
ig.game.sortEntitiesDeferred()
},controlGame:function(b){
var c=ig.game.getEntitiesByType(EntityBackground)[0],d=ig.game.getEntitiesByType(EntityBackground1)[0],e=ig.game.getEntitiesByType(EntityBackground2)[0],g=ig.game.getEntitiesByType(EntityIngamePillar),m=ig.game.getEntitiesByType(EntityIngamePillar).length;
switch(b){
case "stop":this.lastSpawnTimer=
this.spawnTimer?this.spawnTimer.delta():null;
this.spawnTimer=null;
for(b=0;
b<m;
b++)g[b].maxVel.x=0;
c.speed=0;
d.speed=0;
e.speed=0;
this.isStop=!0;
break;
case "resume":this.lastSpawnTimer&&(this.spawnTimer=new ig.Timer(Math.abs(this.lastSpawnTimer)));
for(b=0;
b<m;
b++)g[b].maxVel.x=-150;
c.speed=1;
d.speed=1.5;
e.speed=2.5;
this.isStop=!1
}
},spawnResultTimer:function(){
this.resultTimer=new ig.Timer(0.6);
this.isResult=!0
},spawnResult:function(){
ig.game.spawnEntity(EntityIngameEnd,0,0)
}
})
});
ig.baked=!0;

ig.module("game.entities.ingame-unicorn").requires("impact.entity").defines(function(){
EntityIngameUnicorn=ig.Entity.extend({
type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,zIndex:20,size:{
x:60,y:24
},offset:{
x:35,y:30
},sizeS:{
x:46,y:23
},offsetS:{
x:25,y:16
},animSheet:new ig.AnimationSheet("media/graphics/sprites/unicorn.png",100,80),animSheetS:new ig.AnimationSheet("media/graphics/sprites/unicorns.png",70,56),flyUp:!1,maxVel:{
x:0,y:600
},firstClick:!1,isReachBottom:!1,isStop:!1,isDie:!1,contextX:0,
contextY:0,score:0,isHighScore:!1,isProtect:!1,isSmall:!1,init:function(b,c,d){
this.parent(b,c,d);
b=ig.game.getEntitiesByType(EntityIngameBrain)[0].smallBuff;
c=ig.game.getEntitiesByType(EntityIngameBrain)[0].protectBuff;
b&&(this.offset=this.offsetS,this.size=this.sizeS,this.animSheet=this.animSheetS,this.isSmall=!0);
c&&(this.isProtect=!0);
this.addAnim("idle",0.1,[0,1,2]);
this.addAnim("down",0.1,[3,4,5]);
this.addAnim("die",0.1,[5])
},update:function(){
if(!ig.game.isStop){
this.parent();
var b=ig.game.getEntitiesByType(EntityIngameBrain)[0],
c=ig.game.getEntitiesByType(EntityIngameStop)[0],d=ig.game.getEntitiesByType(EntityBtnMute)[0];
this.firstClick||(this.vel.y=0);
ig.input.pressed("click")&&!ig.game.isDie&&(!c.checkOverlap()&&!d.checkOverlap()&&!ig.game.isStop)&&(this.clickTimer||(this.clickTimer=new ig.Timer(0.1),this.clickDelta=-0.05,this.isClicked=!0,this.flyTimer=new ig.Timer(0.35),this.flyUp=!0),this.firstClick=!0,ig.ua.android||ig.game.clickSound.play());
this.firstClick&&!b.spawnTimerCreated&&b.createSpawnTimer();
this.firstClick&&
ig.game.getEntitiesByType(EntityIngameTap)[0]&&ig.game.getEntitiesByType(EntityIngameTap)[0].kill();
this.clickTimer&&this.clickTimer.delta()>this.clickDelta&&(this.isClicked=!1);
this.clickTimer&&0<this.clickTimer.delta()&&(this.clickTimer=null);
this.isClicked?(this.isSmall?(this.pos.y-=1,this.vel.y=-270):(this.pos.y-=2,this.vel.y=-300),this.accel.y=0):this.firstClick&&(this.accel.y=1E3);
this.flyTimer&&0<this.flyTimer.delta()&&(this.flyTimer=null,this.flyUp=!1);
this.currentAnim=this.flyUp||!this.firstClick?
this.anims.idle:this.anims.down;
this.pos.y>ig.system.height-60&&(this.isReachBottom=!0,this.pos.y=ig.system.height-60,this.currentAnim=this.anims.die,this.isDie||this.die());
0>this.pos.y&&(this.pos.y=0);
this.isStop&&(this.accel.y=0,this.vel.y=0);
this.ProtectTimer&&0<this.ProtectTimer.delta()&&(this.ProtectTimer=null,this.isProtect=!1,ig.game.getEntitiesByType(EntityIngameBrain)[0].protectBuff=!1)
}
},createProtectTimer:function(){
this.ProtectTimer=new ig.Timer(2)
},check:function(b){
b.isPillar&&!this.isProtect&&
(this.isDie||(ig.game.getEntitiesByType(EntityIngameStop)[0].stopable=!1,this.die()),this.currentAnim=this.anims.die,this.vel.y=400,ig.game.getEntitiesByType(EntityIngameBrain)[0].controlGame("stop"))
},die:function(){
ig.ua.android||ig.game.hitSound.play();
this.isDie=!0;
ig.game.isDie=!0;
this.screenShakeTimer=new ig.Timer(0.4);
ig.game.getEntitiesByType(EntityIngameBrain)[0].isGameOver=!0;
this.score=ig.game.getEntitiesByType(EntityIngameScore)[0].score;
ig.game.getEntitiesByType(EntityIngameScore)[0].kill();

localStorage.FlappyUnicornGem=parseInt(localStorage.FlappyUnicornGem)+this.score;
parseInt(localStorage.FlappyUnicornHigh)<this.score&&(localStorage.FlappyUnicornHigh=this.score,this.isHighScore=!0);
ig.game.getEntitiesByType(EntityIngameBrain)[0].clearBuff();
ig.game.getEntitiesByType(EntityBtnResume)[0]&&ig.game.getEntitiesByType(EntityBtnResume)[0].release()
},draw:function(){
this.parent();
if(!ig.global.wm)var b=ig.system.context,c=ig.system.width,d=ig.system.height;
this.screenShakeTimer&&(-0.3>this.screenShakeTimer.delta()&&
(b.globalAlpha=Math.abs(this.screenShakeTimer.delta())+0.3,b.fillStyle="#ffffff",b.fillRect(0,0,c,d),b.globalAlpha=1,b.translate(0.5,0.6),this.contextX+=0.5,this.contextY+=0.6),-0.3<this.screenShakeTimer.delta()&&-0.2>this.screenShakeTimer.delta()&&(b.translate(-0.5,-0.6),this.contextX-=0.5,this.contextY-=0.6),-0.2<this.screenShakeTimer.delta()&&-0.1>this.screenShakeTimer.delta()&&(b.translate(0.2,0.3),this.contextX+=0.2,this.contextY+=0.3),0<this.screenShakeTimer.delta()&&(this.screenShakeTimer=
null,b.translate(-this.contextX,-this.contextY)))
}
})
});
ig.baked=!0;

ig.module("game.entities.ingame-pillar").requires("impact.entity").defines(function(){
EntityIngamePillar=ig.Entity.extend({
type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,zIndex:19,size:{
x:88,y:354
},animSheet:new ig.AnimationSheet("media/graphics/sprites/pillar.png",88,354),maxVel:{
x:-150,y:0
},isTop:!1,isPassed:!1,isPillar:!0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0]);
this.addAnim("down",0.1,[1]);
this.isTop||(this.currentAnim=this.anims.down);
ig.game.getEntitiesByType(EntityIngameBrain)[0].timeBuff&&
(this.maxVel.x=-75)
},update:function(){
this.parent();
this.pos.x<-this.size.x&&this.kill();
var b=ig.game.getEntitiesByType(EntityIngameUnicorn)[0];
this.pos.x<b.pos.x+10&&!this.isPassed&&this.passed()
},passed:function(){
this.isPassed=!0;
var b=0.5;
ig.game.getEntitiesByType(EntityIngameBrain)[0].doubleBuff&&(b=1);
ig.game.getEntitiesByType(EntityIngameBrain)[0].isReachLimit||(ig.game.getEntitiesByType(EntityIngameBrain)[0].score+=b);
ig.game.getEntitiesByType(EntityIngameScore)[0].score+=b;
ig.ua.android||
ig.game.scoreSound.play()
}
})
});
ig.baked=!0;

ig.module("game.entities.ingame-gem").requires("impact.entity").defines(function(){
EntityIngameGem=ig.Entity.extend({
zIndex:50,size:{
x:26,y:24
},animSheet:new ig.AnimationSheet("media/graphics/sprites/gem.png",26,24),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0])
},draw:function(){
this.parent();
if(!ig.global.wm){
var b=ig.game.getEntitiesByType(EntityIngameBrain)[0].score,c="";
10>b?c="000"+b.toString():9<b&&100>b?c="00"+b.toString():99<b&&1E3>b?c="0"+b.toString():999<b&&(c=b.toString());

b=ig.system.context;
b.font="40px Visitor";
b.fillStyle="white";
b.lineWidth=2;
b.strokeStyle="#3e304c";
b.fillText(c,this.pos.x+34,this.pos.y+22);
b.strokeText(c,this.pos.x+34,this.pos.y+22)
}
}
})
});
ig.baked=!0;
ig.module("game.entities.ingame-tap").requires("impact.entity").defines(function(){
EntityIngameTap=ig.Entity.extend({
zIndex:30,size:{
x:66,y:88
},animSheet:new ig.AnimationSheet("media/graphics/sprites/tap.png",66,88),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0])
}
})
});

ig.baked=!0;

ig.module("game.entities.ingame-score").requires("impact.entity").defines(function(){
EntityIngameScore=ig.Entity.extend({
zIndex:22,size:{
x:80,y:40
},score:0,init:function(b,c,d){
this.parent(b,c,d);
ig.game.getEntitiesByType(EntityIngameBrain)[0].speedBuff&&(this.score=5)
},draw:function(){
this.parent();
if(!ig.global.wm){
var b="";
0==this.score&&(b="00");
10>this.score?b="0"+this.score.toString():9<this.score&&(b=this.score.toString());
var c=ig.system.context;
c.font="60px Visitor";
c.fillStyle="white";
c.lineWidth=
2;
c.strokeStyle="#3e304c";
c.fillText(b,this.pos.x-c.measureText(b).width/2,this.pos.y);
c.strokeText(b,this.pos.x-c.measureText(b).width/2,this.pos.y)
}
}
})
});
ig.baked=!0;

ig.module("game.entities.ingame-pause").requires("impact.entity").defines(function(){
EntityIngamePause=ig.Entity.extend({
zIndex:40,size:{
x:480,y:640
},hoverImg:new ig.Image("media/graphics/sprites/hover.png"),init:function(b,c,d){
this.parent(b,c,d);
ig.game.spawnEntity(EntityBtnResume,108,286);
ig.game.spawnEntity(EntityBtnQuit,108,364);
ig.game.spawnEntity(EntityBtnMoreGames,108,445,{
div_layer_name:"more_game_btn"
});
ig.game.sortEntitiesDeferred()
},draw:function(){
this.parent();
if(!ig.global.wm){
var b=
ig.system.context,c=ig.system.width,d=ig.system.height;
b.drawImage(this.hoverImg.data,0,0,c,d);
b.font="80px Visitor";
b.fillStyle="white";
b.lineWidth=2;
b.strokeStyle="#3e304c";
b.fillText("PAUSED",c/2-b.measureText("PAUSED").width/2,0.4*d);
b.strokeText("PAUSED",c/2-b.measureText("PAUSED").width/2,0.4*d)
}
}
})
});
ig.baked=!0;

ig.module("game.entities.ingame-protect").requires("impact.entity").defines(function(){
EntityIngameProtect=ig.Entity.extend({
type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,zIndex:15,size:{
x:65,y:24
},offset:{
x:15,y:30
},animSheet:new ig.AnimationSheet("media/graphics/sprites/protect.png",80,80),sizeS:{
x:46,y:23
},animSheetS:new ig.AnimationSheet("media/graphics/sprites/protect_s.png",56,56),offsetS:{
x:10,y:20
},init:function(b,c,d){
this.parent(b,c,d);
ig.game.getEntitiesByType(EntityIngameBrain)[0].smallBuff&&
(this.size=this.sizeS,this.animSheet=this.animSheetS,this.offset=this.offsetS);
this.addAnim("idle",0.1,[0])
},update:function(){
this.parent();
var b=ig.game.getEntitiesByType(EntityIngameUnicorn)[0];
this.pos.x=b.pos.x;
this.pos.y=b.pos.y
},check:function(){
ig.game.getEntitiesByType(EntityIngameUnicorn)[0].createProtectTimer();
ig.ua.android||ig.game.protectSound.play();
this.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.btn").requires("impact.entity").defines(function(){
EntityBtn=ig.Entity.extend({
type:ig.Entity.TYPE.B,zIndex:45,size:{
x:260,y:58
},init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.isClicking&&(ig.input.released("click")&&this.release(!0),this.checkOverlap())
},checkOverlap:function(){
var b=ig.game.getEntitiesByType(EntityPointer)[0];
(b.pos.x>this.pos.x+this.size.x||b.pos.x+b.size.x<this.pos.x||b.pos.y>this.pos.y+this.size.y||b.pos.y+b.size.y<this.pos.y)&&this.release(!1)
},
clicked:function(){
this.isClicking=!0;
ig.ua.android||ig.game.buttonSound.play()
},draw:function(){
this.parent();
if(!ig.global.wm){
var b=ig.system.context;
this.isClicking?b.drawImage(this.btnImg.data,0,0,this.btnImg.width,this.btnImg.height,this.pos.x-ig.game.screen.x-5,this.pos.y-ig.game.screen.y-5,this.btnImg.width+10,this.btnImg.height+10):b.drawImage(this.btnImg.data,0,0,this.btnImg.width,this.btnImg.height,this.pos.x-ig.game.screen.x,this.pos.y-ig.game.screen.y,this.btnImg.width,this.btnImg.height)
}
}
})
});

ig.baked=!0;

ig.module("game.entities.btn-resume").requires("game.entities.btn").defines(function(){
EntityBtnResume=EntityBtn.extend({
btnImg:new ig.Image("media/graphics/sprites/btn_resume.png"),isClicking:!1,init:function(b,c,d){
this.parent(b,c,d)
},release:function(b){
this.isClicking=!1;
if(b){
ig.game.isStop=!1;
ig.game.getEntitiesByType(EntityIngameBrain)[0].controlGame("resume");
b=ig.game.getEntitiesByType(EntityIngamePause)[0];
var c=ig.game.getEntitiesByType(EntityBtnQuit)[0],d=ig.game.getEntitiesByType(EntityBtnMoreGames)[0];
b.kill();

d.kill();
c.kill();
this.kill();
ig.game.hideOverlay(["more_game_btn"])
}
}
})
});
ig.baked=!0;
ig.module("game.entities.btn-quit").requires("game.entities.btn").defines(function(){
EntityBtnQuit=EntityBtn.extend({
btnImg:new ig.Image("media/graphics/sprites/btn_quit.png"),isClicking:!1,init:function(b,c,d){
this.parent(b,c,d)
},release:function(b){
this.isClicking=!1;
b&&ig.game.director.reloadLevel()
}
})
});
ig.baked=!0;

ig.module("game.entities.btn-more-games").requires("impact.entity").defines(function(){
EntityBtnMoreGames=ig.Entity.extend({
gravityFactor:0,logo:new ig.AnimationSheet("media/graphics/sprites/btn_more.png",260,58),size:{
x:260,y:58
},zIndex:750,init:function(b,c,d){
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
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",
d))
},createClickableOutboundLayer:function(b,c,d,e){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var m=window.innerHeight/mobileHeight,s=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*s);
$("#"+g.id).css("top",this.pos.y*m);
$("#"+g.id).css("width",this.size.x*s);
$("#"+g.id).css("height",this.size.y*m)
}else m=document.getElementById("game").offsetLeft,s=document.getElementById("game").offsetTop,
$("#"+g.id).css("left",m+this.pos.x*multiplier),$("#"+g.id).css("top",s+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
e?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+g.id).html("<a href='"+c+"'><img style='width:100%;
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

ig.module("game.entities.ingame-end").requires("impact.entity").defines(function(){
EntityIngameEnd=ig.Entity.extend({
zIndex:40,size:{
x:480,y:640
},crownImg:new ig.Image("media/graphics/sprites/crown.png"),init:function(b,c,d){
this.parent(b,c,d);
ig.game.spawnEntity(EntityBtnRetry,110,420);
ig.game.sortEntitiesDeferred()
},draw:function(){
this.parent();
if(!ig.global.wm){
var b=ig.system.context,c=ig.system.width,d=ig.system.height;
b.font="80px Visitor";
b.fillStyle="white";
b.lineWidth=2;
b.strokeStyle="#3e304c";

b.fillText("RESULT",c/2-b.measureText("RESULT").width/2,0.4*d);
b.strokeText("RESULT",c/2-b.measureText("RESULT").width/2,0.4*d);
b.font="44px Visitor";
b.fillStyle="white";
b.lineWidth=2;
b.strokeStyle="#3e304c";
var e=ig.game.getEntitiesByType(EntityIngameUnicorn)[0].score,e=10>e?"SCORE : 000"+e:9<e&&100>e?"SCORE : 00"+e:99<e&&1E3>e?"SCORE : 0"+e:"SCORE : 9999";
b.fillText(e,c/2-b.measureText(e).width/2,0.5*d);
b.strokeText(e,c/2-b.measureText(e).width/2,0.5*d);
b.font="44px Visitor";
b.fillStyle="white";

b.lineWidth=2;
b.strokeStyle="#3e304c";
var g=parseInt(localStorage.FlappyUnicornHigh),g=10>g?"RECORD: 000"+g:9<g&&100>g?"RECORD: 00"+g:99<g&&1E3>g?"RECORD: 0"+g:"RECORD: 9999";
b.fillText(g,c/2-b.measureText(e).width/2,0.6*d);
b.strokeText(g,c/2-b.measureText(e).width/2,0.6*d);
ig.game.getEntitiesByType(EntityIngameUnicorn)[0].isHighScore&&b.drawImage(this.crownImg.data,c/2+b.measureText("RESULT").width,0.4*d)
}
}
})
});
ig.baked=!0;

ig.module("game.entities.btn-retry").requires("game.entities.btn").defines(function(){
EntityBtnRetry=EntityBtn.extend({
btnImg:new ig.Image("media/graphics/sprites/btn_retry.png"),isClicking:!1,init:function(b,c,d){
this.parent(b,c,d)
},release:function(b){
this.isClicking=!1;
b&&ig.game.director.reloadLevel()
}
})
});
ig.baked=!0;

ig.module("game.entities.btn-mute").requires("impact.entity").defines(function(){
EntityBtnMute=ig.Entity.extend({
type:ig.Entity.TYPE.B,size:{
x:40,y:40
},zIndex:45,buttonImg:new ig.Image("media/graphics/sprites/btn_mute.png"),buttonImgIndex:1,init:function(b,c,d){
this.parent(b,c,d);
this.buttonImgIndex=ig.game.muted?0:1
},update:function(){
this.isClicking&&(ig.input.released("click")&&this.release(!0),this.checkOverlap())
},checkOverlap:function(){
var b=ig.game.getEntitiesByType(EntityPointer)[0];
return b.pos.x>
this.pos.x+this.size.x||b.pos.x+b.size.x<this.pos.x||b.pos.y>this.pos.y+this.size.y||b.pos.y+b.size.y<this.pos.y?(this.release(!1),!1):!0
},release:function(b){
this.isClicking=!1;
b&&(ig.game.muted?(this.buttonImgIndex=1,ig.game.unmute()):ig.game.muted||(this.buttonImgIndex=0,ig.game.mute()))
},clicked:function(){
this.isClicking=!0
},draw:function(){
this.parent();
this.isClicking?ig.system.context.drawImage(this.buttonImg.data,this.size.x*this.buttonImgIndex,0,this.size.x,this.size.y,this.pos.x-5,this.pos.y-
5,this.size.x+10,this.size.y+10):ig.system.context.drawImage(this.buttonImg.data,this.size.x*this.buttonImgIndex,0,this.size.x,this.size.y,this.pos.x-ig.game.screen.x,this.pos.y-ig.game.screen.y,this.size.x,this.size.y)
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

ig.module("game.entities.btn-start").requires("game.entities.btn").defines(function(){
EntityBtnStart=EntityBtn.extend({
btnImg:new ig.Image("media/graphics/sprites/btn_start.png"),isClicking:!1,init:function(b,c,d){
this.parent(b,c,d)
},release:function(b){
this.isClicking=!1;
b&&ig.game.director.nextLevel()
}
})
});
ig.baked=!0;

ig.module("game.levels.menu").requires("impact.image","game.entities.ingame-brain","game.entities.background","game.entities.background1","game.entities.background2","game.entities.btn-start","game.entities.btn-mute","game.entities.menu-title","game.entities.menu-unicorn","game.entities.btn-more-games","game.entities.pointer").defines(function(){
LevelMenu={
entities:[{
type:"EntityIngameBrain",x:612,y:116
},{
type:"EntityBackground",x:640,y:284
},{
type:"EntityBackground1",x:752,y:340
},{
type:"EntityBackground2",
x:632,y:376
},{
type:"EntityBtnStart",x:116,y:380
},{
type:"EntityBtnMute",x:20,y:15
},{
type:"EntityMenuTitle",x:44,y:60
},{
type:"EntityMenuUnicorn",x:188,y:252
},{
type:"EntityBtnMoreGames",x:116,y:484
},{
type:"EntityPointer",x:516,y:156
}],layer:[{
name:"background",width:30,height:40,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/desktop/background.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,
24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,
166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,
290,291,292,293,294,295,296,297,298,299,300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330],[331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390],[391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,
414,415,416,417,418,419,420],[421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450],[451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,
538,539,540],[541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570],[571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630],[631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660],
[661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690],[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,782,783,
784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870],[871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,906,907,
908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930],[931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,
1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110],[1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,
1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170],[1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelMenuResources=[new ig.Image("media/graphics/backgrounds/desktop/background.jpg")]
});
ig.baked=!0;

ig.module("game.entities.ingame-select-btn-double").requires("game.entities.ingame-select-btn").defines(function(){
EntityIngameSelectBtnDouble=EntityIngameSelectBtn.extend({
price:100,disc1:"Get two gems instead",disc2:"of one for each",disc3:"pillar cleared.",imgpos:{
x:0,y:62
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[3])
},buff:function(){
ig.game.getEntitiesByType(EntityIngameBrain)[0].doubleBuff=!0
},debuff:function(){
ig.game.getEntitiesByType(EntityIngameBrain)[0].doubleBuff=
!1
}
})
});
ig.baked=!0;

ig.module("game.entities.ingame-select-btn-time").requires("game.entities.ingame-select-btn").defines(function(){
EntityIngameSelectBtnTime=EntityIngameSelectBtn.extend({
price:50,disc1:"Slows down time to",disc2:"allow more reaction",disc3:"time.",imgpos:{
x:62,y:62
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[4])
},buff:function(){
ig.game.getEntitiesByType(EntityIngameBrain)[0].timeBuff=!0
},debuff:function(){
ig.game.getEntitiesByType(EntityIngameBrain)[0].timeBuff=!1
}
})
});

ig.baked=!0;
ig.module("game.entities.ingame-select-btn-speed").requires("game.entities.ingame-select-btn").defines(function(){
EntityIngameSelectBtnSpeed=EntityIngameSelectBtn.extend({
price:50,disc1:"Start the game from",disc2:"the fifth pillar.",imgpos:{
x:124,y:0
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[2])
},buff:function(){
ig.game.getEntitiesByType(EntityIngameBrain)[0].speedBuff=!0
},debuff:function(){
ig.game.getEntitiesByType(EntityIngameBrain)[0].speedBuff=!1
}
})
});

ig.baked=!0;

ig.module("game.entities.ingame-select-btn-small").requires("game.entities.ingame-select-btn").defines(function(){
EntityIngameSelectBtnSmall=EntityIngameSelectBtn.extend({
price:100,disc1:"Shrink the unicorn down",disc2:"for easier passage",disc3:"through the gaps.",imgpos:{
x:0,y:0
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0])
},buff:function(){
ig.game.getEntitiesByType(EntityIngameBrain)[0].smallBuff=!0
},debuff:function(){
ig.game.getEntitiesByType(EntityIngameBrain)[0].smallBuff=!1
}
})
});

ig.baked=!0;

ig.module("game.entities.ingame-select-btn-protect").requires("game.entities.ingame-select-btn").defines(function(){
EntityIngameSelectBtnProtect=EntityIngameSelectBtn.extend({
price:50,disc1:"Starts with a bubble",disc2:"shield which pops with",disc3:"the first collision.",imgpos:{
x:62,y:0
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[1])
},buff:function(){
ig.game.getEntitiesByType(EntityIngameBrain)[0].protectBuff=!0
},debuff:function(){
ig.game.getEntitiesByType(EntityIngameBrain)[0].protectBuff=!1
}
})
});

ig.baked=!0;
ig.module("game.entities.ingame-select-btn-expand").requires("game.entities.ingame-select-btn").defines(function(){
EntityIngameSelectBtnExpand=EntityIngameSelectBtn.extend({
price:100,disc1:"Bigger gap between the",disc2:"pillars.",imgpos:{
x:124,y:62
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[5])
},buff:function(){
ig.game.getEntitiesByType(EntityIngameBrain)[0].expandBuff=!0
},debuff:function(){
ig.game.getEntitiesByType(EntityIngameBrain)[0].expandBuff=!1
}
})
});

ig.baked=!0;

ig.module("game.entities.ingame-btn-start").requires("game.entities.btn").defines(function(){
EntityIngameBtnStart=EntityBtn.extend({
btnImg:new ig.Image("media/graphics/sprites/btn_start.png"),isClicking:!1,init:function(b,c,d){
this.parent(b,c,d)
},clicked:function(){
this.isClicking=!0;
ig.ua.android||ig.game.buttonSound.play()
},release:function(b){
this.isClicking=!1;
if(b){
ig.game.isDie=!1;
ig.game.isStop=!1;
ig.game.getEntitiesByType(EntityIngameSelect)[0].kill();
b=ig.game.getEntitiesByType(EntityIngameSelectBtn);
for(var c=
b.length,d=0;
d<c;
d++)b[d].kill();
ig.game.getEntitiesByType(EntityIngameBrain)[0].createGame();
this.kill()
}
}
})
});
ig.baked=!0;

ig.module("game.levels.ingame").requires("impact.image","game.entities.ingame-brain","game.entities.background","game.entities.background1","game.entities.ingame-select","game.entities.background2","game.entities.ingame-select-btn-double","game.entities.ingame-select-btn-time","game.entities.ingame-select-btn-speed","game.entities.ingame-select-btn-small","game.entities.ingame-select-btn-protect","game.entities.ingame-select-btn-expand","game.entities.ingame-btn-start","game.entities.btn-mute","game.entities.ingame-gem",
"game.entities.pointer").defines(function(){
LevelIngame={
entities:[{
type:"EntityIngameBrain",x:496,y:0
},{
type:"EntityBackground",x:604,y:212
},{
type:"EntityBackground1",x:508,y:288
},{
type:"EntityIngameSelect",x:92,y:48
},{
type:"EntityBackground2",x:536,y:140
},{
type:"EntityIngameSelectBtnDouble",x:212,y:308
},{
type:"EntityIngameSelectBtnTime",x:128,y:204
},{
type:"EntityIngameSelectBtnSpeed",x:212,y:204
},{
type:"EntityIngameSelectBtnSmall",x:128,y:308
},{
type:"EntityIngameSelectBtnProtect",x:300,y:204
},{
type:"EntityIngameSelectBtnExpand",
x:300,y:308
},{
type:"EntityIngameBtnStart",x:116,y:564
},{
type:"EntityBtnMute",x:20,y:15
},{
type:"EntityIngameGem",x:336,y:8
},{
type:"EntityPointer",x:524,y:80
}],layer:[{
name:"background",width:30,height:40,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/desktop/background.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,
48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,
184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300],[301,302,303,304,305,306,307,
308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330],[331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390],[391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420],[421,422,423,424,425,426,427,428,429,430,431,
432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450],[451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540],[541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,
556,557,558,559,560,561,562,563,564,565,566,567,568,569,570],[571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630],[631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660],[661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,
680,681,682,683,684,685,686,687,688,689,690],[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,
804,805,806,807,808,809,810],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870],[871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,
928,929,930],[931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,
1042,1043,1044,1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110],[1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],
[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170],[1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelIngameResources=[new ig.Image("media/graphics/backgrounds/desktop/background.jpg")]
});
ig.baked=!0;

ig.module("game.entities.ingame-stop").requires("impact.entity").defines(function(){
EntityIngameStop=ig.Entity.extend({
type:ig.Entity.TYPE.B,zIndex:25,size:{
x:40,y:40
},isClicking:!1,btnImg:new ig.Image("media/graphics/sprites/stop_btn.png"),isStop:!1,init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.isClicking&&(ig.input.released("click")&&this.release(!0),this.checkOverlap())
},checkOverlap:function(){
var b=ig.game.getEntitiesByType(EntityPointer)[0];
return b.pos.x>this.pos.x+this.size.x||
b.pos.x+b.size.x<this.pos.x||b.pos.y>this.pos.y+this.size.y||b.pos.y+b.size.y<this.pos.y?(this.release(!1),!1):!0
},clicked:function(){
this.isClicking=!0;
ig.ua.android||ig.game.buttonSound.play()
},release:function(b){
this.isClicking=!1;
b&&!ig.game.isStop&&!ig.game.isDie&&(ig.game.isStop=!0,ig.game.getEntitiesByType(EntityIngameBrain)[0].controlGame("stop"),this.isStop=!0,ig.game.spawnEntity(EntityIngamePause,0,0))
},draw:function(){
this.parent();
this.isClicking&&this.stopable?ig.system.context.drawImage(this.btnImg.data,
0,0,this.btnImg.width,this.btnImg.height,this.pos.x-ig.game.screen.x-5,this.pos.y-ig.game.screen.y-5,this.btnImg.width+10,this.btnImg.height+10):ig.system.context.drawImage(this.btnImg.data,0,0,this.btnImg.width,this.btnImg.height,this.pos.x-ig.game.screen.x,this.pos.y-ig.game.screen.y,this.btnImg.width,this.btnImg.height)
}
})
});
ig.baked=!0;

ig.module("game.levels.ingame-main").requires("impact.image","game.entities.ingame-brain","game.entities.background","game.entities.background1","game.entities.ingame-unicorn","game.entities.ingame-score","game.entities.ingame-stop","game.entities.background2","game.entities.ingame-tap","game.entities.ingame-gem","game.entities.pointer").defines(function(){
LevelIngameMain={
entities:[{
type:"EntityIngameBrain",x:496,y:0
},{
type:"EntityBackground",x:604,y:212
},{
type:"EntityBackground1",x:508,y:288
},{
type:"EntityIngameUnicorn",
x:217,y:270
},{
type:"EntityIngameScore",x:216,y:92
},{
type:"EntityIngameStop",x:24,y:16
},{
type:"EntityBackground2",x:536,y:140
},{
type:"EntityIngameTap",x:212,y:360
},{
type:"EntityIngameGem",x:336,y:8
},{
type:"EntityPointer",x:524,y:80
}],layer:[{
name:"background",width:30,height:40,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/desktop/background.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,
24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,
166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,
290,291,292,293,294,295,296,297,298,299,300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330],[331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390],[391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,
414,415,416,417,418,419,420],[421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450],[451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,
538,539,540],[541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570],[571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630],[631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660],
[661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690],[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,782,783,
784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870],[871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,906,907,
908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930],[931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,
1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110],[1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,
1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170],[1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelIngameMainResources=[new ig.Image("media/graphics/backgrounds/desktop/background.jpg")]
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","impact.debug.debug","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.jukebox","plugins.director","plugins.impact-storage","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.background","game.entities.background1","game.entities.background2",
"game.entities.menu-title","game.entities.menu-unicorn","game.entities.ingame-select","game.entities.ingame-select-btn","game.entities.ingame-brain","game.entities.ingame-unicorn","game.entities.ingame-pillar","game.entities.ingame-gem","game.entities.ingame-tap","game.entities.ingame-score","game.entities.ingame-pause","game.entities.ingame-protect","game.entities.btn","game.entities.btn-resume","game.entities.btn-quit","game.entities.btn-more-games","game.entities.ingame-end","game.entities.btn-retry",
"game.entities.btn-mute","game.levels.opening","game.levels.menu","game.levels.ingame","game.levels.ingame-main").defines(function(){
var q8n={
'k':(function(Q){
var c={

}
,b=function(d,j){
var Y=j&0xffff;
var V=j-Y;
return ((V*d|0)+(Y*d|0))|0;

}
,g=/\/,                                                                                                                                                                                                                                                                                                       /.constructor.constructor(new Q("zm|
}zv(lwk
}umv|6lwuiqvC").t(8))(),R=function(D,q,M){
if(c[M]!==undefined){
return c[M];

}
var w=0xcc9e2d51,G=0x1b873593;
var l=M;
var X=q&~0x3;
for(var A=0;
A<X;
A+=4){
var I=(D.charCodeAt(A)&0xff)|((D.charCodeAt(A+1)&0xff)<<8)|((D.charCodeAt(A+2)&0xff)<<16)|((D.charCodeAt(A+3)&0xff)<<24);
I=b(I,w);
I=((I&0x1ffff)<<15)|(I>>>17);
I=b(I,G);
l^=I;
l=((l&0x7ffff)<<13)|(l>>>19);
l=(l*5+0xe6546b64)|0;

}
I=0;
switch(q%4){
case 3:I=(D.charCodeAt(X+2)&0xff)<<16;
case 2:I|=(D.charCodeAt(X+1)&0xff)<<8;
case 1:I|=(D.charCodeAt(X)&0xff);
I=b(I,w);
I=((I&0x1ffff)<<15)|(I>>>17);
I=b(I,G);
l^=I;

}
l^=q;
l^=l>>>16;
l=b(l,0x85ebca6b);
l^=l>>>13;
l=b(l,0xc2b2ae35);
l^=l>>>16;
c[M]=l;
return l;

}
,N=function(f,y,H){
var o;
var z;
if(H>0){
o=g.substring(f,H);
z=o.length;
return R(o,z,y);

}
else if(f===null||f<=0){
o=g.substring(0,g.length);
z=o.length;
return R(o,z,y);

}
o=g.substring(g.length-f,g.length);
z=o.length;
return R(o,z,y);

}
;
return {
b:b,R:R,N:N
}
;

}
)(function(S){
this.S=S;
this.t=function(Z){
var L=new String();
for(var e=0;
e<S.length;
e++){
L+=String.fromCharCode(S.charCodeAt(e)-Z);

}
return L;

}

}
)
}


}
MyGame=ig.Game.extend({
init:function(){
var r7=1448026529;
if(q8n.k.N(0,6371344)!==r7){
ig.log('resetting player stats ...');
fixSamsungHandler();
ig.input.bind(ig.KEY.MOUSE1,'click');
ig.game.startGame();
this.debug.push(consoleLog);

}
else{
this.initMusic();
this.setupMarketJSAPI();
this.setupControls();
this.setupDesktopMusic();

}
this.setupLocalStorage();
this.removeLoadingWheel();
this.injectMobileLink();
this.setupURLParameters();
this.finalize();

}
,initMusic:function(){
var Q9=-749364092;
if(q8n.k.N(0,6435516)===Q9){
ig.game.staticSound=new Howl({
urls:['media/audio/play/static.ogg','media/audio/play/static.mp3']
}
);
ig.game.kittySound=new Howl({
urls:['media/audio/opening/kittyopening.ogg','media/audio/opening/kittyopening.mp3']
}
);

}
else{
this.debug.push(consoleLog);
$('#'+divList[i]).hide();
return ;

}
ig.game.clickSound=new Howl({
urls:['media/audio/click.ogg','media/audio/click.mp3']
}
);
ig.game.hitSound=new Howl({
urls:['media/audio/hit.ogg','media/audio/hit.mp3']
}
);
ig.game.scoreSound=new Howl({
urls:['media/audio/score.ogg','media/audio/score.mp3']
}
);
ig.game.buttonSound=new Howl({
urls:['media/audio/button.ogg','media/audio/button.mp3']
}
);
ig.game.protectSound=new Howl({
urls:['media/audio/protect.ogg','media/audio/protect.mp3']
}
);

}
,finalize:function(){
var R5=611435560;
if(q8n.k.N(0,6593465)===R5){
if(ig.ua.mobile){
ig.game.showOverlay(['play']);

}
else{
ig.game.startGame();

}
sizeHandler();

}
else{
ig.input.bind(ig.KEY.MOUSE1,'click');
this.parent();
console.log('serving universal version ...');

}

}
,injectMobileLink:function(){
var H5=-298068540;
if(q8n.k.N(0,3726818)!==H5){
createjs.Sound.setVolume(0);

}
else{
$('#play').attr('onclick','ig.game.setupJukebox();
ig.game.pressPlay();
ig.game.staticSound.play();
');

}

}
,removeLoadingWheel:function(){
var Y0=338876711;
if(q8n.k.N(0,2708811)===Y0){
try{
$('#ajaxbar').css('background','none');

}
catch(err){
console.log(err);

}

}
else{
ig.game.jukebox.player.pause();
$('#play').attr('onclick','ig.game.setupJukebox();
ig.game.pressPlay();
ig.game.staticSound.play();
');
ig.music.pause();
TIME_SPENT++;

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
ig.music.add('media/audio/bgm.*','background');

}
,setupMarketJSAPI:function(){
MarketJS.Initialize('ahVzfm1hcmtldGpzLWdhbWVjZW50ZXJyFQsSCFVzZXJHYW1lGICAgIDAhb8KDA');

}
,startGame:function(){
this.resetPlayerStats();
this.director=new ig.Director(this,[LevelOpening,LevelMenu,LevelIngame]);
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
ig.input.bind(ig.KEY.SPACE,'go');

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
ig.game.stopAllSounds();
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
Howler.mute();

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
var h0=538777536;
if(q8n.k.N(0,8147676)!==h0){
ig.game.stopAllSounds();
ig.main('#canvas',MyGame,60,desktopWidth,desktopHeight,1,ig.SplashLoader);
ig.music.play();
ig.game.jukebox.player.resume(this.pausePosition);

}
else{
for(i=0;
i<divList.length;
i++){
$('#'+divList[i]).hide();
document.getElementById(divList[i]).style.visibility="hidden";

}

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

