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
SelectPlayer:"Select Player",Win:"You win!",Lose:"You lose!",Score:"Score",Time:"Time",sheepjump:"Sheep Jump",
taptostart:"- TAP TO START -",shop:"SHOP",selected:"Selected",highscore:"Highscore: ",distancetravelled:"SCORE",gameover:"GAME OVER",furthestdistance:"Highscore:",retry:"Retry",menu:"Menu",unlock1:"Score",unlock2:"to",unlock3:"unlock.",moregames:"More Games"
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
}function q(){
return!0
}function z(l){
return!l||!l.parentNode||11===l.parentNode.nodeType
}function s(l,
b){
do l=l[b];
while(l&&1!==l.nodeType);
return l
}function v(l,b,j){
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
}function A(l){
var b=wb.split("|");
l=l.createDocumentFragment();
if(l.createElement)for(;
b.length;
)l.createElement(b.pop());

return l
}function t(l,b){
if(1===b.nodeType&&e.hasData(l)){
var j,c,y;
c=e._data(l);
var d=e._data(b,c),n=c.events;
if(n)for(j in delete d.handle,d.events={

},n){
c=0;
for(y=n[j].length;
c<y;
c++)e.event.add(b,j,n[j][c])
}d.data&&(d.data=e.extend({

},d.data))
}
}function m(l,b){
var j;
1===b.nodeType&&(b.clearAttributes&&b.clearAttributes(),b.mergeAttributes&&b.mergeAttributes(l),j=b.nodeName.toLowerCase(),"object"===j?(b.parentNode&&(b.outerHTML=l.outerHTML),e.support.html5Clone&&l.innerHTML&&!e.trim(b.innerHTML)&&
(b.innerHTML=l.innerHTML)):"input"===j&&xb.test(l.type)?(b.defaultChecked=b.checked=l.checked,b.value!==l.value&&(b.value=l.value)):"option"===j?b.selected=l.defaultSelected:"input"===j||"textarea"===j?b.defaultValue=l.defaultValue:"script"===j&&b.text!==l.text&&(b.text=l.text),b.removeAttribute(e.expando))
}function r(l){
return"undefined"!=typeof l.getElementsByTagName?l.getElementsByTagName("*"):"undefined"!=typeof l.querySelectorAll?l.querySelectorAll("*"):[]
}function x(l){
xb.test(l.type)&&(l.defaultChecked=
l.checked)
}function M(l,b){
if(b in l)return b;
for(var j=b.charAt(0).toUpperCase()+b.slice(1),c=b,e=yb.length;
e--;
)if(b=yb[e]+j,b in l)return b;
return c
}function L(l,b){
return l=b||l,"none"===e.css(l,"display")||!e.contains(l.ownerDocument,l)
}function K(l,b){
for(var j,c,d=[],u=0,n=l.length;
u<n;
u++)j=l[u],j.style&&(d[u]=e._data(j,"olddisplay"),b?(!d[u]&&"none"===j.style.display&&(j.style.display=""),""===j.style.display&&L(j)&&(d[u]=e._data(j,"olddisplay",I(j.nodeName)))):(c=Q(j,"display"),!d[u]&&"none"!==
c&&e._data(j,"olddisplay",c)));
for(u=0;
u<n;
u++)if(j=l[u],j.style&&(!b||"none"===j.style.display||""===j.style.display))j.style.display=b?d[u]||"":"none";
return l
}function C(l,b,j){
return(l=vc.exec(b))?Math.max(0,l[1]-(j||0))+(l[2]||"px"):b
}function Xa(l,b,j,c){
b=j===(c?"border":"content")?4:"width"===b?1:0;
for(var d=0;
4>b;
b+=2)"margin"===j&&(d+=e.css(l,j+ea[b],!0)),c?("content"===j&&(d-=parseFloat(Q(l,"padding"+ea[b]))||0),"margin"!==j&&(d-=parseFloat(Q(l,"border"+ea[b]+"Width"))||0)):(d+=parseFloat(Q(l,
"padding"+ea[b]))||0,"padding"!==j&&(d+=parseFloat(Q(l,"border"+ea[b]+"Width"))||0));
return d
}function J(l,b,j){
var c="width"===b?l.offsetWidth:l.offsetHeight,d=!0,u=e.support.boxSizing&&"border-box"===e.css(l,"boxSizing");
if(0>=c||null==c){
c=Q(l,b);
if(0>c||null==c)c=l.style[b];
if(ya.test(c))return c;
d=u&&(e.support.boxSizingReliable||c===l.style[b]);
c=parseFloat(c)||0
}return c+Xa(l,b,j||(u?"border":"content"),d)+"px"
}function I(l){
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
}function P(l,b,j,c){
var d;
if(e.isArray(b))e.each(b,function(b,p){
j||wc.test(l)?c(l,p):P(l+"["+("object"==typeof p?b:"")+"]",p,j,c)
});
else if(!j&&
"object"===e.type(b))for(d in b)P(l+"["+d+"]",b[d],j,c);
else c(l,b)
}function za(l){
return function(b,j){
"string"!=typeof b&&(j=b,b="*");
var c,d,u=b.toLowerCase().split(fa),n=0,m=u.length;
if(e.isFunction(j))for(;
n<m;
n++)c=u[n],(d=/^\+/.test(c))&&(c=c.substr(1)||"*"),c=l[c]=l[c]||[],c[d?"unshift":"push"](j)
}
}function na(l,b,j,e,d,u){
d=d||b.dataTypes[0];
u=u||{

};
u[d]=!0;
var n;
d=l[d];
for(var m=0,f=d?d.length:0,g=l===Za;
m<f&&(g||!n);
m++)n=d[m](b,j,e),"string"==typeof n&&(!g||u[n]?n=c:(b.dataTypes.unshift(n),
n=na(l,b,j,e,n,u)));
return(g||!n)&&!u["*"]&&(n=na(l,b,j,e,"*",u)),n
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
var c,d=0,u=Ba.length,n=e.Deferred().always(function(){
delete m.elem
}),m=function(){
for(var b=Aa||Ab(),b=Math.max(0,f.startTime+f.duration-b),p=1-(b/f.duration||0),j=
0,c=f.tweens.length;
j<c;
j++)f.tweens[j].run(p);
return n.notifyWith(l,[f,p,b]),1>p&&c?b:(n.resolveWith(l,[f]),!1)
},f=n.promise({
elem:l,props:e.extend({

},b),opts:e.extend(!0,{
specialEasing:{

}
},j),originalProperties:b,originalOptions:j,startTime:Aa||Ab(),duration:j.duration,tweens:[],createTween:function(b,p){
var j=e.Tween(l,f.opts,b,p,f.opts.specialEasing[b]||f.opts.easing);
return f.tweens.push(j),j
},stop:function(b){
for(var p=0,j=b?f.tweens.length:0;
p<j;
p++)f.tweens[p].run(1);
return b?n.resolveWith(l,
[f,b]):n.rejectWith(l,[f,b]),this
}
});
b=f.props;
j=f.opts.specialEasing;
var g,r,x,s;
for(c in b)if(g=e.camelCase(c),r=j[g],x=b[c],e.isArray(x)&&(r=x[1],x=b[c]=x[0]),c!==g&&(b[g]=x,delete b[c]),(s=e.cssHooks[g])&&"expand"in s)for(c in x=s.expand(x),delete b[g],x)c in b||(b[c]=x[c],j[c]=r);
else j[g]=r;
for(;
d<u;
d++)if(c=Ba[d].call(f,l,b,f.opts))return c;
var q=f;
e.each(b,function(l,b){
for(var p=(ta[l]||[]).concat(ta["*"]),j=0,c=p.length;
j<c&&!p[j].call(q,l,b);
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
b.jQuery,Bc=b.$,Eb=Array.prototype.push,Z=Array.prototype.slice,Fb=Array.prototype.indexOf,Cc=Object.prototype.toString,$a=Object.prototype.hasOwnProperty,ab=String.prototype.trim,e=function(l,b){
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
return Z.call(this)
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
return this.pushStack(Z.apply(this,arguments),"slice",Z.call(arguments).join(","))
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
var l,b,
j,E,d,u,n=arguments[0]||{

},f=1,m=arguments.length,g=!1;
"boolean"==typeof n&&(g=n,n=arguments[1]||{

},f=2);
"object"!=typeof n&&!e.isFunction(n)&&(n={

});
for(m===f&&(n=this,--f);
f<m;
f++)if(null!=(l=arguments[f]))for(b in l)j=n[b],E=l[b],n!==E&&(g&&E&&(e.isPlainObject(E)||(d=e.isArray(E)))?(d?(d=!1,u=j&&e.isArray(j)?j:[]):u=j&&e.isPlainObject(j)?j:{

},n[b]=e.extend(g,u,E)):E!==c&&(n[b]=E));
return n
};
e.extend({
noConflict:function(l){
return b.$===e&&(b.$=Bc),l&&b.jQuery===e&&(b.jQuery=Ac),e
},isReady:!1,readyWait:1,
holdReady:function(l){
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
},type:function(l){
return null==
l?String(l):Hb[Cc.call(l)]||"object"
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
return!l||"string"!=typeof l?null:("boolean"==typeof b&&(j=b,b=0),b=b||B,(c=
Gb.exec(l))?[b.createElement(c[1])]:(c=e.buildFragment([l],b,j?null:[]),e.merge([],(c.cacheable?e.clone(c.fragment):c.fragment).childNodes)))
},parseJSON:function(l){
if(!l||"string"!=typeof l)return null;
l=e.trim(l);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(l);
if(Gc.test(l.replace(Ic,"@").replace(Jc,"]").replace(Hc,"")))return(new Function("return "+l))();
e.error("Invalid JSON: "+l)
},parseXML:function(l){
var p,j;
if(!l||"string"!=typeof l)return null;
try{
b.DOMParser?(j=new DOMParser,p=j.parseFromString(l,
"text/xml")):(p=new ActiveXObject("Microsoft.XMLDOM"),p.async="false",p.loadXML(l))
}catch(E){
p=c
}return(!p||!p.documentElement||p.getElementsByTagName("parsererror").length)&&e.error("Invalid XML: "+l),p
},noop:function(){

},globalEval:function(l){
l&&Dc.test(l)&&(b.execScript||function(l){
b.eval.call(b,l)
})(l)
},camelCase:function(l){
return l.replace(Kc,"ms-").replace(Lc,Mc)
},nodeName:function(l,b){
return l.nodeName&&l.nodeName.toLowerCase()===b.toLowerCase()
},each:function(l,b,j){
var E,d=0,u=l.length,
n=u===c||e.isFunction(l);
if(j)if(n)for(E in l){
if(!1===b.apply(l[E],j))break
}else for(;
d<u&&!1!==b.apply(l[d++],j);
);
else if(n)for(E in l){
if(!1===b.call(l[E],E,l[E]))break
}else for(;
d<u&&!1!==b.call(l[d],d,l[d++]);
);
return l
},trim:ab&&!ab.call("\ufeff\u00a0")?function(l){
return null==l?"":ab.call(l)
}:function(l){
return null==l?"":(l+"").replace(Ec,"")
},makeArray:function(l,b){
var j,c=b||[];
return null!=l&&(j=e.type(l),null==l.length||"string"===j||"function"===j||"regexp"===j||e.isWindow(l)?Eb.call(c,
l):e.merge(c,l)),c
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
var c,e=[],d=0,n=l.length;
for(j=!!j;
d<n;
d++)c=!!b(l[d],d),j!==c&&e.push(l[d]);
return e
},map:function(l,b,j){
var d,y,u=[],n=0,f=l.length;
if(l instanceof e||
f!==c&&"number"==typeof f&&(0<f&&l[0]&&l[f-1]||0===f||e.isArray(l)))for(;
n<f;
n++)d=b(l[n],n,j),null!=d&&(u[u.length]=d);
else for(y in l)d=b(l[y],y,j),null!=d&&(u[u.length]=d);
return u.concat.apply([],u)
},guid:1,proxy:function(l,b){
var j,d,y;
return"string"==typeof b&&(j=l[b],b=l,l=j),e.isFunction(l)?(d=Z.call(arguments,2),y=function(){
return l.apply(b,d.concat(Z.call(arguments)))
},y.guid=l.guid=l.guid||e.guid++,y):c
},access:function(l,b,j,d,y,u,n){
var f,m=null==j,g=0,r=l.length;
if(j&&"object"==typeof j){
for(g in j)e.access(l,
b,g,j[g],1,u,d);
y=1
}else if(d!==c){
f=n===c&&e.isFunction(d);
m&&(f?(f=b,b=function(l,b,p){
return f.call(e(l),p)
}):(b.call(l,d),b=null));
if(b)for(;
g<r;
g++)b(l[g],j,f?d.call(l[g],g,b(l[g],j)):d,n);
y=1
}return y?l:m?b.call(l):r?b(l[0],j):u
},now:function(){
return(new Date).getTime()
}
});
e.ready.promise=function(l){
if(!Da)if(Da=e.Deferred(),"complete"===B.readyState)setTimeout(e.ready,1);
else if(B.addEventListener)B.addEventListener("DOMContentLoaded",Fa,!1),b.addEventListener("load",e.ready,!1);
else{
B.attachEvent("onreadystatechange",
Fa);
b.attachEvent("onload",e.ready);
var p=!1;
try{
p=null==b.frameElement&&B.documentElement
}catch(j){

}p&&p.doScroll&&function y(){
if(!e.isReady){
try{
p.doScroll("left")
}catch(l){
return setTimeout(y,50)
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
if("string"==typeof l){
if(!(b=Ib[l])){
b=l;
var j=Ib[b]={

};
b=(e.each(b.split(fa),function(l,
b){
j[b]=!0
}),j)
}
}else b=e.extend({

},l);
l=b;
var d,y,u,n,f,m,g=[],r=!l.once&&[],x=function(b){
d=l.memory&&b;
y=!0;
m=n||0;
n=0;
f=g.length;
for(u=!0;
g&&m<f;
m++)if(!1===g[m].apply(b[0],b[1])&&l.stopOnFalse){
d=!1;
break
}u=!1;
g&&(r?r.length&&x(r.shift()):d?g=[]:s.disable())
},s={
add:function(){
if(g){
var b=g.length;
(function xc(b){
e.each(b,function(b,p){
var j=e.type(p);
"function"===j&&(!l.unique||!s.has(p))?g.push(p):p&&p.length&&"string"!==j&&xc(p)
})
})(arguments);
u?f=g.length:d&&(n=b,x(d))
}return this
},remove:function(){
return g&&
e.each(arguments,function(l,b){
for(var p;
-1<(p=e.inArray(b,g,p));
)g.splice(p,1),u&&(p<=f&&f--,p<=m&&m--)
}),this
},has:function(l){
return-1<e.inArray(l,g)
},empty:function(){
return g=[],this
},disable:function(){
return g=r=d=c,this
},disabled:function(){
return!g
},lock:function(){
return r=c,d||s.disable(),this
},locked:function(){
return!r
},fireWith:function(l,b){
return b=b||[],b=[l,b.slice?b.slice():b],g&&(!y||r)&&(u?r.push(b):x(b)),this
},fire:function(){
return s.fireWith(this,arguments),this
},fired:function(){
return!!y
}
};

return s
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
e.each(b,function(b,p){
var c=p[0],E=l[b];
d[p[1]](e.isFunction(E)?function(){
var b=E.apply(this,arguments);
b&&e.isFunction(b.promise)?
b.promise().done(j.resolve).fail(j.reject).progress(j.notify):j[c+"With"](this===d?j:this,[b])
}:j[c])
});
l=null
}).promise()
},promise:function(b){
return null!=b?e.extend(b,c):c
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
},when:function(b){
var p=0,j=Z.call(arguments),c=j.length,d=1!==c||b&&e.isFunction(b.promise)?c:0,u=1===d?b:e.Deferred(),
n=function(b,l,p){
return function(c){
l[b]=this;
p[b]=1<arguments.length?Z.call(arguments):c;
p===f?u.notifyWith(l,p):--d||u.resolveWith(l,p)
}
},f,m,g;
if(1<c){
f=Array(c);
m=Array(c);
for(g=Array(c);
p<c;
p++)j[p]&&e.isFunction(j[p].promise)?j[p].promise().done(n(p,g,j)).fail(u.reject).progress(n(p,m,f)):--d
}return d||u.resolveWith(g,j),u.promise()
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
var l,p,c,e,d=B.getElementsByTagName("body")[0];
d&&(l=B.createElement("div"),l.style.cssText="visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",d.insertBefore(l,d.firstChild),p=B.createElement("div"),
l.appendChild(p),p.innerHTML="<table><tr><td></td><td>t</td></tr></table>",c=p.getElementsByTagName("td"),c[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",ua=0===c[0].offsetHeight,c[0].style.display="",c[1].style.display="none",O.reliableHiddenOffsets=ua&&0===c[0].offsetHeight,p.innerHTML="",p.style.cssText="box-sizing:border-box;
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
4===p.offsetWidth,O.doesNotIncludeMarginInBodyOffset=1!==d.offsetTop,b.getComputedStyle&&(O.pixelPosition="1%"!==(b.getComputedStyle(p,null)||{

}).top,O.boxSizingReliable="4px"===(b.getComputedStyle(p,null)||{
width:"4px"
}).width,e=B.createElement("div"),e.style.cssText=p.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",e.style.marginRight=e.style.width="0",p.style.width="1px",p.appendChild(e),O.reliableMarginRight=!parseFloat((b.getComputedStyle(e,null)||{

}).marginRight)),
"undefined"!=typeof p.style.zoom&&(p.innerHTML="",p.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",O.inlineBlockNeedsLayout=3===p.offsetWidth,p.style.display="block",p.style.overflow="visible",p.innerHTML="<div></div>",p.firstChild.style.width="5px",O.shrinkWrapBlocks=3!==p.offsetWidth,l.style.zoom=1),d.removeChild(l))
}),ha.removeChild(H),Ga=ga=Ha=Ia=T=ha=H=null,O)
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
},data:function(b,p,j,d){
if(e.acceptData(b)){
var y,u,n=e.expando,f="string"==typeof p,m=b.nodeType,g=m?e.cache:b,r=m?b[n]:b[n]&&n;
if(r&&g[r]&&(d||g[r].data)||!(f&&j===c)){
r||(m?b[n]=r=e.deletedIds.pop()||e.guid++:r=n);
g[r]||(g[r]={

},
m||(g[r].toJSON=e.noop));
if("object"==typeof p||"function"==typeof p)d?g[r]=e.extend(g[r],p):g[r].data=e.extend(g[r].data,p);
return y=g[r],d||(y.data||(y.data={

}),y=y.data),j!==c&&(y[e.camelCase(p)]=j),f?(u=y[p],null==u&&(u=y[e.camelCase(p)])):u=y,u
}
}
},removeData:function(b,p,c){
if(e.acceptData(b)){
var d,y,u,n=b.nodeType,m=n?e.cache:b,g=n?b[e.expando]:e.expando;
if(m[g]){
if(p&&(d=c?m[g]:m[g].data)){
e.isArray(p)||(p in d?p=[p]:(p=e.camelCase(p),p in d?p=[p]:p=p.split(" ")));
y=0;
for(u=p.length;
y<u;
y++)delete d[p[y]];

if(!(c?f:e.isEmptyObject)(d))return
}if(c||!(delete m[g].data,!f(m[g])))n?e.cleanData([b],!0):e.support.deleteExpando||m!=m.window?delete m[g]:m[g]=null
}
}
},_data:function(b,p,c){
return e.data(b,p,c,!0)
},acceptData:function(b){
var p=b.nodeName&&e.noData[b.nodeName.toLowerCase()];
return!p||!0!==p&&b.getAttribute("classid")===p
}
});
e.fn.extend({
data:function(b,p){
var j,E,y,u,n,f=this[0],m=0,g=null;
if(b===c){
if(this.length&&(g=e.data(f),1===f.nodeType&&!e._data(f,"parsedAttrs"))){
y=f.attributes;
for(n=y.length;
m<
n;
m++)u=y[m].name,u.indexOf("data-")||(u=e.camelCase(u.substring(5)),d(f,u,g[u]));
e._data(f,"parsedAttrs",!0)
}return g
}return"object"==typeof b?this.each(function(){
e.data(this,b)
}):(j=b.split(".",2),j[1]=j[1]?"."+j[1]:"",E=j[1]+"!",e.access(this,function(p){
if(p===c)return g=this.triggerHandler("getData"+E,[j[0]]),g===c&&f&&(g=e.data(f,b),g=d(f,b,g)),g===c&&j[1]?this.data(j[0]):g;
j[1]=p;
this.each(function(){
var c=e(this);
c.triggerHandler("setData"+E,j);
e.data(this,b,p);
c.triggerHandler("changeData"+
E,j)
})
},null,p,1<arguments.length,null,!1))
},removeData:function(b){
return this.each(function(){
e.removeData(this,b)
})
}
});
e.extend({
queue:function(b,p,c){
var d;
if(b)return p=(p||"fx")+"queue",d=e._data(b,p),c&&(!d||e.isArray(c)?d=e._data(b,p,e.makeArray(c)):d.push(c)),d||[]
},dequeue:function(b,p){
p=p||"fx";
var c=e.queue(b,p),d=c.length,y=c.shift(),u=e._queueHooks(b,p),n=function(){
e.dequeue(b,p)
};
"inprogress"===y&&(y=c.shift(),d--);
y&&("fx"===p&&c.unshift("inprogress"),delete u.stop,y.call(b,n,u));

!d&&u&&u.empty.fire()
},_queueHooks:function(b,p){
var c=p+"queueHooks";
return e._data(b,c)||e._data(b,c,{
empty:e.Callbacks("once memory").add(function(){
e.removeData(b,p+"queue",!0);
e.removeData(b,c,!0)
})
})
}
});
e.fn.extend({
queue:function(b,p){
var j=2;
return"string"!=typeof b&&(p=b,b="fx",j--),arguments.length<j?e.queue(this[0],b):p===c?this:this.each(function(){
var c=e.queue(this,b,p);
e._queueHooks(this,b);
"fx"===b&&"inprogress"!==c[0]&&e.dequeue(this,b)
})
},dequeue:function(b){
return this.each(function(){
e.dequeue(this,
b)
})
},delay:function(b,p){
return b=e.fx?e.fx.speeds[b]||b:b,p=p||"fx",this.queue(p,function(p,c){
var e=setTimeout(p,b);
c.stop=function(){
clearTimeout(e)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,p){
var j,d=1,y=e.Deferred(),u=this,n=this.length,f=function(){
--d||y.resolveWith(u,[u])
};
"string"!=typeof b&&(p=b,b=c);
for(b=b||"fx";
n--;
)(j=e._data(u[n],b+"queueHooks"))&&j.empty&&(d++,j.empty.add(f));
return f(),y.promise(p)
}
});
var ba,Kb,Lb,Mb=/[\t\r\n]/g,Oc=/\r/g,Pc=/^(?:button|input)$/i,
Qc=/^(?:button|input|object|select|textarea)$/i,Rc=/^a(?:rea|)$/i,Nb=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Ob=e.support.getSetAttribute;
e.fn.extend({
attr:function(b,p){
return e.access(this,e.attr,b,p,1<arguments.length)
},removeAttr:function(b){
return this.each(function(){
e.removeAttr(this,b)
})
},prop:function(b,p){
return e.access(this,e.prop,b,p,1<arguments.length)
},removeProp:function(b){
return b=e.propFix[b]||
b,this.each(function(){
try{
this[b]=c,delete this[b]
}catch(p){

}
})
},addClass:function(b){
var p,c,d,y,u,n,f;
if(e.isFunction(b))return this.each(function(p){
e(this).addClass(b.call(this,p,this.className))
});
if(b&&"string"==typeof b){
p=b.split(fa);
c=0;
for(d=this.length;
c<d;
c++)if(y=this[c],1===y.nodeType)if(!y.className&&1===p.length)y.className=b;
else{
u=" "+y.className+" ";
n=0;
for(f=p.length;
n<f;
n++)0>u.indexOf(" "+p[n]+" ")&&(u+=p[n]+" ");
y.className=e.trim(u)
}
}return this
},removeClass:function(b){
var p,
j,d,y,u,n,f;
if(e.isFunction(b))return this.each(function(p){
e(this).removeClass(b.call(this,p,this.className))
});
if(b&&"string"==typeof b||b===c){
p=(b||"").split(fa);
n=0;
for(f=this.length;
n<f;
n++)if(d=this[n],1===d.nodeType&&d.className){
j=(" "+d.className+" ").replace(Mb," ");
y=0;
for(u=p.length;
y<u;
y++)for(;
0<=j.indexOf(" "+p[y]+" ");
)j=j.replace(" "+p[y]+" "," ");
d.className=b?e.trim(j):""
}
}return this
},toggleClass:function(b,p){
var c=typeof b,d="boolean"==typeof p;
return e.isFunction(b)?this.each(function(c){
e(this).toggleClass(b.call(this,
c,this.className,p),p)
}):this.each(function(){
if("string"===c)for(var y,u=0,n=e(this),f=p,m=b.split(fa);
y=m[u++];
)f=d?f:!n.hasClass(y),n[f?"addClass":"removeClass"](y);
else if("undefined"===c||"boolean"===c)this.className&&e._data(this,"__className__",this.className),this.className=this.className||!1===b?"":e._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var p=0,c=this.length;
p<c;
p++)if(1===this[p].nodeType&&0<=(" "+this[p].className+" ").replace(Mb," ").indexOf(b))return!0;

return!1
},val:function(b){
var p,j,d,y=this[0];
if(arguments.length)return d=e.isFunction(b),this.each(function(j){
var n,y=e(this);
if(1===this.nodeType&&(d?n=b.call(this,j,y.val()):n=b,null==n?n="":"number"==typeof n?n+="":e.isArray(n)&&(n=e.map(n,function(b){
return null==b?"":b+""
})),p=e.valHooks[this.type]||e.valHooks[this.nodeName.toLowerCase()],!p||!("set"in p)||p.set(this,n,"value")===c))this.value=n
});
if(y)return p=e.valHooks[y.type]||e.valHooks[y.nodeName.toLowerCase()],p&&"get"in p&&(j=p.get(y,
"value"))!==c?j:(j=y.value,"string"==typeof j?j.replace(Oc,""):null==j?"":j)
}
});
e.extend({
valHooks:{
option:{
get:function(b){
var p=b.attributes.value;
return!p||p.specified?b.value:b.text
}
},select:{
get:function(b){
var p,c,d=b.selectedIndex,y=[],u=b.options,n="select-one"===b.type;
if(0>d)return null;
b=n?d:0;
for(c=n?d+1:u.length;
b<c;
b++)if(p=u[b],p.selected&&(e.support.optDisabled?!p.disabled:null===p.getAttribute("disabled"))&&(!p.parentNode.disabled||!e.nodeName(p.parentNode,"optgroup"))){
p=e(p).val();

if(n)return p;
y.push(p)
}return n&&!y.length&&u.length?e(u[d]).val():y
},set:function(b,p){
var c=e.makeArray(p);
return e(b).find("option").each(function(){
this.selected=0<=e.inArray(e(this).val(),c)
}),c.length||(b.selectedIndex=-1),c
}
}
},attrFn:{

},attr:function(b,p,j,d){
var y,u,n=b.nodeType;
if(b&&!(3===n||8===n||2===n)){
if(d&&e.isFunction(e.fn[p]))return e(b)[p](j);
if("undefined"==typeof b.getAttribute)return e.prop(b,p,j);
(d=1!==n||!e.isXMLDoc(b))&&(p=p.toLowerCase(),u=e.attrHooks[p]||(Nb.test(p)?Kb:
ba));
if(j!==c){
if(null===j){
e.removeAttr(b,p);
return
}return u&&"set"in u&&d&&(y=u.set(b,j,p))!==c?y:(b.setAttribute(p,j+""),j)
}return u&&"get"in u&&d&&null!==(y=u.get(b,p))?y:(y=b.getAttribute(p),null===y?c:y)
}
},removeAttr:function(b,p){
var c,d,y,u,n=0;
if(p&&1===b.nodeType)for(d=p.split(fa);
n<d.length;
n++)(y=d[n])&&(c=e.propFix[y]||y,u=Nb.test(y),u||e.attr(b,y,""),b.removeAttribute(Ob?y:c),u&&c in b&&(b[c]=!1))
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
},prop:function(b,p,j){
var d,y,u,n=b.nodeType;
if(b&&!(3===n||8===n||2===n))return u=1!==n||!e.isXMLDoc(b),u&&(p=e.propFix[p]||p,y=e.propHooks[p]),j!==c?y&&"set"in y&&(d=y.set(b,j,p))!==c?d:b[p]=j:y&&"get"in y&&null!==(d=y.get(b,p))?d:b[p]
},propHooks:{
tabIndex:{
get:function(b){
var p=b.getAttributeNode("tabindex");
return p&&p.specified?parseInt(p.value,10):Qc.test(b.nodeName)||Rc.test(b.nodeName)&&b.href?0:c
}
}
}
});
Kb={
get:function(b,
p){
var j,d=e.prop(b,p);
return!0===d||"boolean"!=typeof d&&(j=b.getAttributeNode(p))&&!1!==j.nodeValue?p.toLowerCase():c
},set:function(b,c,j){
var d;
return!1===c?e.removeAttr(b,j):(d=e.propFix[j]||j,d in b&&(b[d]=!0),b.setAttribute(j,j.toLowerCase())),j
}
};
Ob||(Lb={
name:!0,id:!0,coords:!0
},ba=e.valHooks.button={
get:function(b,p){
var j;
return j=b.getAttributeNode(p),j&&(Lb[p]?""!==j.value:j.specified)?j.value:c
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
e.support.hrefNormalized||e.each(["href","src","width","height"],function(b,p){
e.attrHooks[p]=e.extend(e.attrHooks[p],{
get:function(b){
b=b.getAttribute(p,2);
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
add:function(b,p,j,d,y){
var u,n,f,m,g,r,x,s,q;
if(!(3===b.nodeType||8===b.nodeType||!p||!j||!(u=e._data(b)))){
j.handler&&(x=j,j=x.handler,y=x.selector);

j.guid||(j.guid=e.guid++);
(f=u.events)||(u.events=f={

});
(n=u.handle)||(u.handle=n=function(b){
return"undefined"!=typeof e&&(!b||e.event.triggered!==b.type)?e.event.dispatch.apply(n.elem,arguments):c
},n.elem=b);
p=e.trim(Rb(p)).split(" ");
for(u=0;
u<p.length;
u++){
m=Pb.exec(p[u])||[];
g=m[1];
r=(m[2]||"").split(".").sort();
q=e.event.special[g]||{

};
g=(y?q.delegateType:q.bindType)||g;
q=e.event.special[g]||{

};
m=e.extend({
type:g,origType:m[1],data:d,handler:j,guid:j.guid,selector:y,needsContext:y&&e.expr.match.needsContext.test(y),
namespace:r.join(".")
},x);
s=f[g];
if(!s&&(s=f[g]=[],s.delegateCount=0,!q.setup||!1===q.setup.call(b,d,r,n)))b.addEventListener?b.addEventListener(g,n,!1):b.attachEvent&&b.attachEvent("on"+g,n);
q.add&&(q.add.call(b,m),m.handler.guid||(m.handler.guid=j.guid));
y?s.splice(s.delegateCount++,0,m):s.push(m);
e.event.global[g]=!0
}b=null
}
},global:{

},remove:function(b,c,j,d,y){
var u,n,f,m,g,r,x,s,q,v,A=e.hasData(b)&&e._data(b);
if(A&&(x=A.events)){
c=e.trim(Rb(c||"")).split(" ");
for(u=0;
u<c.length;
u++)if(n=Pb.exec(c[u])||
[],f=m=n[1],n=n[2],f){
s=e.event.special[f]||{

};
f=(d?s.delegateType:s.bindType)||f;
q=x[f]||[];
g=q.length;
n=n?RegExp("(^|\\.)"+n.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(r=0;
r<q.length;
r++)v=q[r],(y||m===v.origType)&&(!j||j.guid===v.guid)&&(!n||n.test(v.namespace))&&(!d||d===v.selector||"**"===d&&v.selector)&&(q.splice(r--,1),v.selector&&q.delegateCount--,s.remove&&s.remove.call(b,v));
0===q.length&&g!==q.length&&((!s.teardown||!1===s.teardown.call(b,n,A.handle))&&e.removeEvent(b,
f,A.handle),delete x[f])
}else for(f in x)e.event.remove(b,f+c[u],j,d,!0);
e.isEmptyObject(x)&&(delete A.handle,e.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(l,p,j,d){
if(!j||3!==j.nodeType&&8!==j.nodeType){
var y,f,n,m,g,r,x,s=l.type||l;
m=[];
if(!Qb.test(s+e.event.triggered)&&(0<=s.indexOf("!")&&(s=s.slice(0,-1),y=!0),0<=s.indexOf(".")&&(m=s.split("."),s=m.shift(),m.sort()),j&&!e.event.customEvent[s]||e.event.global[s]))if(l="object"==typeof l?l[e.expando]?
l:new e.Event(s,l):new e.Event(s),l.type=s,l.isTrigger=!0,l.exclusive=y,l.namespace=m.join("."),l.namespace_re=l.namespace?RegExp("(^|\\.)"+m.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,m=0>s.indexOf(":")?"on"+s:"",j){
if(l.result=c,l.target||(l.target=j),p=null!=p?e.makeArray(p):[],p.unshift(l),g=e.event.special[s]||{

},!(g.trigger&&!1===g.trigger.apply(j,p))){
x=[[j,g.bindType||s]];
if(!d&&!g.noBubble&&!e.isWindow(j)){
f=g.delegateType||s;
y=Qb.test(f+s)?j:j.parentNode;
for(n=j;
y;
y=y.parentNode)x.push([y,f]),
n=y;
n===(j.ownerDocument||B)&&x.push([n.defaultView||n.parentWindow||b,f])
}for(f=0;
f<x.length&&!l.isPropagationStopped();
f++)y=x[f][0],l.type=x[f][1],(r=(e._data(y,"events")||{

})[l.type]&&e._data(y,"handle"))&&r.apply(y,p),(r=m&&y[m])&&e.acceptData(y)&&r.apply&&!1===r.apply(y,p)&&l.preventDefault();
return l.type=s,!d&&!l.isDefaultPrevented()&&(!g._default||!1===g._default.apply(j.ownerDocument,p))&&("click"!==s||!e.nodeName(j,"a"))&&e.acceptData(j)&&m&&j[s]&&("focus"!==s&&"blur"!==s||0!==l.target.offsetWidth)&&
!e.isWindow(j)&&(n=j[m],n&&(j[m]=null),e.event.triggered=s,j[s](),e.event.triggered=c,n&&(j[m]=n)),l.result
}
}else for(f in j=e.cache,j)j[f].events&&j[f].events[s]&&e.event.trigger(l,p,j[f].handle.elem,!0)
}
},dispatch:function(l){
l=e.event.fix(l||b.event);
var p,j,d,f,m,n,g=(e._data(this,"events")||{

})[l.type]||[],r=g.delegateCount,s=Z.call(arguments),x=!l.exclusive&&!l.namespace,q=e.event.special[l.type]||{

},v=[];
s[0]=l;
l.delegateTarget=this;
if(!(q.preDispatch&&!1===q.preDispatch.call(this,l))){
if(r&&
(!l.button||"click"!==l.type))for(j=l.target;
j!=this;
j=j.parentNode||this)if(!0!==j.disabled||"click"!==l.type){
f={

};
m=[];
for(p=0;
p<r;
p++)d=g[p],n=d.selector,f[n]===c&&(f[n]=d.needsContext?0<=e(n,this).index(j):e.find(n,this,null,[j]).length),f[n]&&m.push(d);
m.length&&v.push({
elem:j,matches:m
})
}g.length>r&&v.push({
elem:this,matches:g.slice(r)
});
for(p=0;
p<v.length&&!l.isPropagationStopped();
p++){
f=v[p];
l.currentTarget=f.elem;
for(j=0;
j<f.matches.length&&!l.isImmediatePropagationStopped();
j++)if(d=f.matches[j],
x||!l.namespace&&!d.namespace||l.namespace_re&&l.namespace_re.test(d.namespace))l.data=d.data,l.handleObj=d,d=((e.event.special[d.origType]||{

}).handle||d.handler).apply(f.elem,s),d!==c&&(l.result=d,!1===d&&(l.preventDefault(),l.stopPropagation()))
}return q.postDispatch&&q.postDispatch.call(this,l),l.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,c){
return null==b.which&&(b.which=null!=c.charCode?c.charCode:c.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,p){
var j,e,d,f=p.button,n=p.fromElement;
return null==b.pageX&&null!=p.clientX&&(j=b.target.ownerDocument||B,e=j.documentElement,d=j.body,b.pageX=p.clientX+(e&&e.scrollLeft||d&&d.scrollLeft||0)-(e&&e.clientLeft||
d&&d.clientLeft||0),b.pageY=p.clientY+(e&&e.scrollTop||d&&d.scrollTop||0)-(e&&e.clientTop||d&&d.clientTop||0)),!b.relatedTarget&&n&&(b.relatedTarget=n===b.target?p.toElement:n),!b.which&&f!==c&&(b.which=f&1?1:f&2?3:f&4?2:0),b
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
if(this instanceof e.Event)b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?q:g):this.type=b,c&&e.extend(this,c),this.timeStamp=b&&b.timeStamp||e.now(),
this[e.expando]=!0;
else return new e.Event(b,c)
};
e.Event.prototype={
preventDefault:function(){
this.isDefaultPrevented=q;
var b=this.originalEvent;
b&&(b.preventDefault?b.preventDefault():b.returnValue=!1)
},stopPropagation:function(){
this.isPropagationStopped=q;
var b=this.originalEvent;
b&&(b.stopPropagation&&b.stopPropagation(),b.cancelBubble=!0)
},stopImmediatePropagation:function(){
this.isImmediatePropagationStopped=q;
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
on:function(b,p,j,d,f){
var m,n;
if("object"==typeof b){
"string"!=typeof p&&(j=j||p,p=c);
for(n in b)this.on(n,p,j,b[n],f);
return this
}null==j&&null==d?(d=p,j=p=c):null==d&&("string"==typeof p?(d=j,j=c):(d=j,j=p,p=c));
if(!1===d)d=g;
else if(!d)return this;
return 1===f&&(m=d,d=function(b){
return e().off(b),m.apply(this,arguments)
},d.guid=m.guid||(m.guid=e.guid++)),this.each(function(){
e.event.add(this,
b,d,j,p)
})
},one:function(b,c,j,e){
return this.on(b,c,j,e,1)
},off:function(b,p,j){
var d,f;
if(b&&b.preventDefault&&b.handleObj)return d=b.handleObj,e(b.delegateTarget).off(d.namespace?d.origType+"."+d.namespace:d.origType,d.selector,d.handler),this;
if("object"==typeof b){
for(f in b)this.off(f,p,b[f]);
return this
}if(!1===p||"function"==typeof p)j=p,p=c;
return!1===j&&(j=g),this.each(function(){
e.event.remove(this,b,j,p)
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
var n=(e._data(this,"lastToggle"+b.guid)||0)%d;
return e._data(this,"lastToggle"+b.guid,n+1),j.preventDefault(),c[n].apply(this,arguments)||!1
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
c=c||W;
var d,f,n,m,g=c.nodeType;
if(!b||"string"!=typeof b)return j;
if(1!==g&&9!==g)return[];
n=Ka(c);
if(!n&&!e&&(d=Wc.exec(b)))if(m=d[1])if(9===g){
f=c.getElementById(m);
if(!f||!f.parentNode)return j;
if(f.id===m)return j.push(f),j
}else{
if(c.ownerDocument&&
(f=c.ownerDocument.getElementById(m))&&Sb(c,f)&&f.id===m)return j.push(f),j
}else{
if(d[2])return oa.apply(j,pa.call(c.getElementsByTagName(b),0)),j;
if((m=d[3])&&Tb&&c.getElementsByClassName)return oa.apply(j,pa.call(c.getElementsByClassName(m),0)),j
}return eb(b.replace(La,"$1"),c,j,e,n)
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
return X(function(c){
return c=
+c,X(function(j,e){
for(var d,f=b([],j.length,c),n=f.length;
n--;
)j[d=f[n]]&&(j[d]=!(e[d]=j[d]))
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
var j,e,d,f,n,m,g;
if(n=Vb[N][b])return c?0:n.slice(0);
n=b;
m=[];
for(g=F.preFilter;
n;
){
if(!j||(e=Xc.exec(n)))e&&(n=n.slice(e[0].length)),m.push(d=[]);
j=!1;
if(e=Yc.exec(n))d.push(j=new Wb(e.shift())),n=n.slice(j.length),j.type=e[0].replace(La," ");
for(f in F.filter)(e=Na[f].exec(n))&&
(!g[f]||(e=g[f](e,W,!0)))&&(d.push(j=new Wb(e.shift())),n=n.slice(j.length),j.type=f,j.matches=e);
if(!j)break
}return c?n.length:n?D.error(b):Vb(b,m).slice(0)
},gb=function(b,c,j){
var e=c.dir,d=j&&"parentNode"===c.dir,f=Zc++;
return c.first?function(c,j,p){
for(;
c=c[e];
)if(d||1===c.nodeType)return b(c,j,p)
}:function(c,j,p){
if(p)for(;
c=c[e];
){
if((d||1===c.nodeType)&&b(c,j,p))return c
}else for(var m,g=wa+" "+f+" ",r=g+fb;
c=c[e];
)if(d||1===c.nodeType){
if((m=c[N])===r)return c.sizset;
if("string"==typeof m&&
0===m.indexOf(g)){
if(c.sizset)return c
}else{
c[N]=r;
if(b(c,j,p))return c.sizset=!0,c;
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
for(var f,n=[],m=0,g=b.length,r=null!=c;
m<g;
m++)if(f=b[m])if(!j||j(f,e,d))n.push(f),r&&c.push(m);
return n
},ib=function(b,c,j,e,d,f){
return e&&!e[N]&&(e=ib(e)),d&&!d[N]&&(d=ib(d,f)),X(function(f,m,g,u){
if(!f||!d){
var r,s,x=[],q=[],v=m.length;
if(!(s=f)){
s=c||"*";
var A=
g.nodeType?[g]:g,t=[];
r=0;
for(var M=A.length;
r<M;
r++)D(s,A[r],t,f);
s=t
}A=b&&(f||!c)?Pa(s,x,b,g,u):s;
t=j?d||(f?b:v||e)?[]:m:A;
j&&j(A,t,g,u);
if(e){
s=Pa(t,q);
e(s,[],g,u);
for(g=s.length;
g--;
)if(r=s[g])t[q[g]]=!(A[q[g]]=r)
}if(f)for(g=b&&t.length;
g--;
){
if(r=t[g])f[x[g]]=!(m[x[g]]=r)
}else t=Pa(t===m?t.splice(v,t.length):t),d?d(null,m,t,u):oa.apply(m,t)
}
})
},jb=function(b){
var c,j,e,d=b.length,f=F.relative[b[0].type];
j=f||F.relative[" "];
for(var m=f?1:0,g=gb(function(b){
return b===c
},j,!0),r=gb(function(b){
return-1<
Xb.call(c,b)
},j,!0),s=[function(b,l,e){
return!f&&(e||l!==Qa)||((c=l).nodeType?g(b,l,e):r(b,l,e))
}];
m<d;
m++)if(j=F.relative[b[m].type])s=[gb(hb(s),j)];
else{
j=F.filter[b[m].type].apply(null,b[m].matches);
if(j[N]){
for(e=++m;
e<d&&!F.relative[b[e].type];
e++);
return ib(1<m&&hb(s),1<m&&b.slice(0,m-1).join("").replace(La,"$1"),j,m<e&&jb(b.slice(m,e)),e<d&&jb(b=b.slice(e)),e<d&&b.join(""))
}s.push(j)
}return hb(s)
},eb=function(b,c,e,d,f){
var m,n,g,r,s=Oa(b);
if(!d&&1===s.length){
n=s[0]=s[0].slice(0);
if(2<n.length&&
"ID"===(g=n[0]).type&&9===c.nodeType&&!f&&F.relative[n[1].type]){
c=F.find.ID(g.matches[0].replace(ja,""),c,f)[0];
if(!c)return e;
b=b.slice(n.shift().length)
}for(m=Na.POS.test(b)?-1:n.length-1;
0<=m;
m--){
g=n[m];
if(F.relative[r=g.type])break;
if(r=F.find[r])if(d=r(g.matches[0].replace(ja,""),kb.test(n[0].type)&&c.parentNode||c,f)){
n.splice(m,1);
b=d.length&&n.join("");
if(!b)return oa.apply(e,pa.call(d,0)),e;
break
}
}
}return lb(b,s)(d,c,f,e,kb.test(b)),e
},Yb=function(){

},fb,mb,F,Ra,Ka,Sb,lb,nb,xa,Qa,Zb=!0,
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
return c.push(e)>F.cacheLength&&delete b[c.shift()],b[e]=d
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
}D.matches=function(b,c){
return D(b,null,null,c)
};
D.matchesSelector=function(b,c){
return 0<D(c,null,null,[b]).length
};
Ra=D.getText=function(b){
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
Ka=D.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Sb=D.contains=V.contains?function(b,c){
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
D.attr=function(b,c){
var e,d=Ka(b);
return d||(c=c.toLowerCase()),(e=F.attrHandle[c])?e(b):d||fd?b.getAttribute(c):(e=b.getAttributeNode(c),e?"boolean"==typeof b[c]?b[c]?c:null:e.specified?e.value:null:null)
};
F=D.selectors={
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
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||D.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&D.error(b[0]),b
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
d=D.attr(d,b);
return null==d?"!="===c:c?(d+="","="===
c?d===e:"!="===c?d!==e:"^="===c?e&&0===d.indexOf(e):"*="===c?e&&-1<d.indexOf(e):"$="===c?e&&d.substr(d.length-e.length)===e:"~="===c?-1<(" "+d+" ").indexOf(e):"|="===c?d===e||d.substr(0,e.length+1)===e+"-":!1):!0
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
var e,d=F.pseudos[b]||F.setFilters[b.toLowerCase()]||D.error("unsupported pseudo: "+b);
return d[N]?d(c):1<d.length?(e=[b,b,"",c],F.setFilters.hasOwnProperty(b.toLowerCase())?X(function(b,l){
for(var e,j=d(b,c),f=j.length;
f--;
)e=Xb.call(b,j[f]),b[e]=!(l[e]=j[f])
}):function(b){
return d(b,0,e)
}):d
}
},pseudos:{
not:X(function(b){
var c=[],e=[],d=lb(b.replace(La,"$1"));

return d[N]?X(function(b,c,l,e){
e=d(b,null,e,[]);
for(var j=b.length;
j--;
)if(l=e[j])b[j]=!(c[j]=l)
}):function(b,l,f){
return c[0]=b,d(c,null,f,e),!e.pop()
}
}),has:X(function(b){
return function(c){
return 0<D(b,c).length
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
var n=e;
if(e===d)return Ma(b,c);
if(!e)return-1;
if(!d)return 1;
for(;
n;
)f.unshift(n),n=n.parentNode;
for(n=d;
n;
)m.unshift(n),n=n.parentNode;
e=f.length;
d=m.length;
for(n=0;
n<e&&n<d;
n++)if(f[n]!==m[n])return Ma(f[n],m[n]);
return n===e?Ma(b,m[n],-1):Ma(f[n],c,1)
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
var e,d=[],f=[],m=ac[N][b];
if(!m){
c||(c=Oa(b));
for(e=c.length;
e--;
)m=jb(c[e]),m[N]?d.push(m):f.push(m);
var n=0<d.length,g=0<f.length,r=function(b,c,l,e,j){
var p,m,u=[],s=0,x="0",q=b&&[],v=null!=j,A=Qa,t=b||g&&F.find.TAG("*",j&&c.parentNode||c),M=wa+=null==A?1:Math.E;
for(v&&(Qa=c!==W&&c,fb=r.el);
null!=(j=t[x]);
x++){
if(g&&j){
for(p=0;
m=f[p];
p++)if(m(j,c,l)){
e.push(j);
break
}v&&(wa=M,fb=
++r.el)
}n&&((j=!m&&j)&&s--,b&&q.push(j))
}s+=x;
if(n&&x!==s){
for(p=0;
m=d[p];
p++)m(q,u,c,l);
if(b){
if(0<s)for(;
x--;
)!q[x]&&!u[x]&&(u[x]=$c.call(e));
u=Pa(u)
}oa.apply(e,u);
v&&!b&&0<u.length&&1<s+d.length&&D.uniqueSort(e)
}return v&&(wa=M,Qa=A),q
};
e=(r.el=0,n?X(r):r);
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
var m,n,g=!0,r=N;
n=c;
m=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
m=Oa(b);
(g=c.getAttribute("id"))?r=g.replace(id,"\\$&"):c.setAttribute("id",r);
r="[id='"+r+"'] ";
for(n=m.length;
n--;
)m[n]=r+m[n].join("");
n=kb.test(b)&&c.parentNode||c;
m=m.join(",")
}if(m)try{
return oa.apply(e,pa.call(n.querySelectorAll(m),0)),e
}catch(s){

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
}),Sa=RegExp(Sa.join("|")),D.matchesSelector=function(b,c){
c=c.replace(jd,"='$1']");
if(!Ka(b)&&!Sa.test(c)&&(!Y||!Y.test(c)))try{
var e=Ta.call(b,c);
if(e||cc||b.document&&11!==b.document.nodeType)return e
}catch(d){

}return 0<D(c,null,null,[b]).length
})
}F.pseudos.nth=F.pseudos.eq;
F.filters=Yb.prototype=F.pseudos;
F.setFilters=new Yb;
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
return this.pushStack(v(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(v(this,b,!0),"filter",b)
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
return s(b,"nextSibling")
},prev:function(b){
return s(b,"previousSibling")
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
}>\s*$/g,U={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},hc=A(B),sb=hc.appendChild(B.createElement("div"));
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

},l=0,f=this.length;
if(b===c)return 1===d.nodeType?d.innerHTML.replace(nd,""):c;
if("string"==typeof b&&!qd.test(b)&&(e.support.htmlSerialize||!rb.test(b))&&(e.support.leadingWhitespace||!qb.test(b))&&
!U[(fc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(ec,"<$1></$2>");
try{
for(;
l<f;
l++)d=this[l]||{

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
},domManip:function(b,d,j){
b=[].concat.apply([],b);
var f,m,g,n=0,r=b[0],s=[],x=this.length;
if(!e.support.checkClone&&1<x&&"string"==typeof r&&gc.test(r))return this.each(function(){
e(this).domManip(b,d,j)
});
if(e.isFunction(r))return this.each(function(f){
var m=e(this);
b[0]=r.call(this,f,d?m.html():c);
m.domManip(b,d,j)
});
if(this[0]){
f=e.buildFragment(b,this,s);
g=f.fragment;

m=g.firstChild;
1===g.childNodes.length&&(g=m);
if(m){
d=d&&e.nodeName(m,"tr");
for(f=f.cacheable||x-1;
n<x;
n++)j.call(d&&e.nodeName(this[n],"table")?this[n].getElementsByTagName("tbody")[0]||this[n].appendChild(this[n].ownerDocument.createElement("tbody")):this[n],n===f?g:e.clone(g,!0,!0))
}g=m=null;
s.length&&e.each(s,function(b,c){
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
var f,g,s,n;
e.support.html5Clone||e.isXMLDoc(b)||!rb.test("<"+b.nodeName+
">")?n=b.cloneNode(!0):(sb.innerHTML=b.outerHTML,sb.removeChild(n=sb.firstChild));
if((!e.support.noCloneEvent||!e.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!e.isXMLDoc(b)){
m(b,n);
f=r(b);
g=r(n);
for(s=0;
f[s];
++s)g[s]&&m(f[s],g[s])
}if(c&&(t(b,n),d)){
f=r(b);
g=r(n);
for(s=0;
f[s];
++s)t(f[s],g[s])
}return n
},clean:function(b,c,d,f){
var m,g,n,r,s,q,v,t=c===B&&hc,M=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=B;
for(m=0;
null!=(n=b[m]);
m++)if("number"==typeof n&&(n+=""),n){
if("string"==
typeof n)if(pd.test(n)){
t=t||A(c);
q=c.createElement("div");
t.appendChild(q);
n=n.replace(ec,"<$1></$2>");
g=(fc.exec(n)||["",""])[1].toLowerCase();
r=U[g]||U._default;
s=r[0];
for(q.innerHTML=r[1]+n+r[2];
s--;
)q=q.lastChild;
if(!e.support.tbody){
s=od.test(n);
r="table"===g&&!s?q.firstChild&&q.firstChild.childNodes:"<table>"===r[1]&&!s?q.childNodes:[];
for(g=r.length-1;
0<=g;
--g)e.nodeName(r[g],"tbody")&&!r[g].childNodes.length&&r[g].parentNode.removeChild(r[g])
}!e.support.leadingWhitespace&&qb.test(n)&&q.insertBefore(c.createTextNode(qb.exec(n)[0]),
q.firstChild);
n=q.childNodes;
q.parentNode.removeChild(q)
}else n=c.createTextNode(n);
n.nodeType?M.push(n):e.merge(M,n)
}q&&(n=q=t=null);
if(!e.support.appendChecked)for(m=0;
null!=(n=M[m]);
m++)e.nodeName(n,"input")?x(n):"undefined"!=typeof n.getElementsByTagName&&e.grep(n.getElementsByTagName("input"),x);
if(d){
b=function(b){
if(!b.type||sd.test(b.type))return f?f.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(m=0;
null!=(n=M[m]);
m++)if(!e.nodeName(n,"script")||!b(n))d.appendChild(n),
"undefined"!=typeof n.getElementsByTagName&&(v=e.grep(e.merge([],n.getElementsByTagName("script")),b),M.splice.apply(M,[m+1,0].concat(v)),m+=v.length)
}return M
},cleanData:function(b,c){
for(var d,f,m,g,n=0,r=e.expando,s=e.cache,x=e.support.deleteExpando,q=e.event.special;
null!=(m=b[n]);
n++)if(c||e.acceptData(m))if(d=(f=m[r])&&s[f]){
if(d.events)for(g in d.events)q[g]?e.event.remove(m,g):e.removeEvent(m,g,d.handle);
s[f]&&(delete s[f],x?delete m[r]:m.removeAttribute?m.removeAttribute(r):m[r]=null,e.deletedIds.push(f))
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
(d?b:L(this))?e(this).show():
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
var m,g,n,r=e.camelCase(d),s=b.style;
d=e.cssProps[r]||(e.cssProps[r]=M(s,r));
n=e.cssHooks[d]||e.cssHooks[r];
if(j===c)return n&&"get"in n&&(m=n.get(b,
!1,f))!==c?m:s[d];
g=typeof j;
"string"===g&&(m=xd.exec(j))&&(j=(m[1]+1)*m[2]+parseFloat(e.css(b,d)),g="number");
if(!(null==j||"number"===g&&isNaN(j)))if("number"===g&&!e.cssNumber[r]&&(j+="px"),!n||!("set"in n)||(j=n.set(b,j,f))!==c)try{
s[d]=j
}catch(x){

}
}
},css:function(b,d,j,f){
var m,g,n,r=e.camelCase(d);
return d=e.cssProps[r]||(e.cssProps[r]=M(b.style,r)),n=e.cssHooks[d]||e.cssHooks[r],n&&"get"in n&&(m=n.get(b,!0,f)),m===c&&(m=Q(b,d)),"normal"===m&&d in jc&&(m=jc[d]),j||f!==c?(g=parseFloat(m),j||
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
return J(b,c,l)
}):J(b,c,l)
},set:function(b,
d,l){
return C(b,d,l?Xa(b,c,l,e.support.boxSizing&&"border-box"===e.css(b,"boxSizing")):0)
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
expand:function(d){
var e="string"==typeof d?d.split(" "):[d],f={

};
for(d=0;
4>d;
d++)f[b+ea[d]+c]=e[d]||e[d-2]||e[0];
return f
}
};
ic.test(b)||(e.cssHooks[b+c].set=C)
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
ka=B.createElement("a"),ka.href="",ka=ka.href
}qa=mc.exec(ka.toLowerCase())||[];
e.fn.load=function(b,d,f){
if("string"!=typeof b&&nc)return nc.apply(this,arguments);
if(!this.length)return this;
var m,g,r,n=this,s=b.indexOf(" ");
return 0<=s&&(m=b.slice(s,b.length),b=b.slice(0,s)),e.isFunction(d)?(f=d,d=c):d&&"object"==typeof d&&(g="POST"),e.ajax({
url:b,type:g,dataType:"html",
data:d,complete:function(b,c){
f&&n.each(f,r||[b.responseText,c,b])
}
}).done(function(b){
r=arguments;
n.html(m?e("<div>").append(b.replace(Hd,"")).find(m):b)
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
var p,r,x,u,v,C=d;
if(2!==D){
D=2;
s&&clearTimeout(s);
n=c;
g=j||"";
G.readyState=0<b?4:0;
if(l){
u=t;
j=G;
var K,R,aa,J,H=u.contents,F=u.dataTypes,P=u.responseFields;
for(R in P)R in l&&(j[P[R]]=l[R]);
for(;
"*"===F[0];
)F.shift(),
K===c&&(K=u.mimeType||j.getResponseHeader("content-type"));
if(K)for(R in H)if(H[R]&&H[R].test(K)){
F.unshift(R);
break
}if(F[0]in l)aa=F[0];
else{
for(R in l){
if(!F[0]||u.converters[R+" "+F[0]]){
aa=R;
break
}J||(J=R)
}aa=aa||J
}u=l=aa?(aa!==F[0]&&F.unshift(aa),l[aa]):void 0
}if(200<=b&&300>b||304===b)if(t.ifModified&&(v=G.getResponseHeader("Last-Modified"),v&&(e.lastModified[m]=v),v=G.getResponseHeader("Etag"),v&&(e.etag[m]=v)),304===b)C="notmodified",p=!0;
else{
var I;
a:{
p=t;
r=u;
var N,C=p.dataTypes.slice();

l=C[0];
K={

};
R=0;
p.dataFilter&&(r=p.dataFilter(r,p.dataType));
if(C[1])for(I in p.converters)K[I.toLowerCase()]=p.converters[I];
for(;
x=C[++R];
)if("*"!==x){
if("*"!==l&&l!==x){
I=K[l+" "+x]||K["* "+x];
if(!I)for(N in K)if(v=N.split(" "),v[1]===x&&(I=K[l+" "+v[0]]||K["* "+v[0]])){
!0===I?I=K[N]:!0!==K[N]&&(x=v[0],C.splice(R--,0,x));
break
}if(!0!==I)if(I&&p["throws"])r=I(r);
else try{
r=I(r)
}catch(O){
I={
state:"parsererror",error:I?O:"No conversion from "+l+" to "+x
};
break a
}
}l=x
}I={
state:"success",data:r
}
}p=
I;
C=p.state;
r=p.data;
x=p.error;
p=!x
}else if(x=C,!C||b)C="error",0>b&&(b=0);
G.status=b;
G.statusText=(d||C)+"";
p?z.resolveWith(A,[r,C,G]):z.rejectWith(A,[G,C,x]);
G.statusCode(B);
B=c;
q&&M.trigger("ajax"+(p?"Success":"Error"),[G,t,p?r:x]);
L.fireWith(A,[G,C]);
q&&(M.trigger("ajaxComplete",[G,t]),--e.active||e.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var m,g,r,n,s,x,q,v,t=e.ajaxSetup({

},d),A=t.context||t,M=A!==t&&(A.nodeType||A instanceof e)?e(A):e.event,z=e.Deferred(),L=e.Callbacks("once memory"),
B=t.statusCode||{

},C={

},K={

},D=0,J="canceled",G={
readyState:0,setRequestHeader:function(b,c){
if(!D){
var d=b.toLowerCase();
b=K[d]=K[d]||b;
C[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===D?g:null
},getResponseHeader:function(b){
var d;
if(2===D){
if(!r)for(r={

};
d=Ed.exec(g);
)r[d[1].toLowerCase()]=d[2];
d=r[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return D||(t.mimeType=b),this
},abort:function(b){
return b=b||J,n&&n.abort(b),f(0,b),this
}
};
z.promise(G);
G.success=G.done;

G.error=G.fail;
G.complete=L.add;
G.statusCode=function(b){
if(b){
var c;
if(2>D)for(c in b)B[c]=[B[c],b[c]];
else c=b[G.status],G.always(c)
}return this
};
t.url=((b||t.url)+"").replace(Dd,"").replace(Gd,qa[1]+"//");
t.dataTypes=e.trim(t.dataType||"*").toLowerCase().split(fa);
null==t.crossDomain&&(x=mc.exec(t.url.toLowerCase())||!1,t.crossDomain=x&&x.join(":")+(x[3]?"":"http:"===x[1]?80:443)!==qa.join(":")+(qa[3]?"":"http:"===qa[1]?80:443));
t.data&&t.processData&&"string"!=typeof t.data&&(t.data=e.param(t.data,
t.traditional));
na(Za,t,d,G);
if(2===D)return G;
q=t.global;
t.type=t.type.toUpperCase();
t.hasContent=!Fd.test(t.type);
q&&0===e.active++&&e.event.trigger("ajaxStart");
if(!t.hasContent&&(t.data&&(t.url+=(lc.test(t.url)?"&":"?")+t.data,delete t.data),m=t.url,!1===t.cache)){
x=e.now();
var H=t.url.replace(Id,"$1_="+x);
t.url=H+(H===t.url?(lc.test(t.url)?"&":"?")+"_="+x:"")
}(t.data&&t.hasContent&&!1!==t.contentType||d.contentType)&&G.setRequestHeader("Content-Type",t.contentType);
t.ifModified&&(m=m||t.url,
e.lastModified[m]&&G.setRequestHeader("If-Modified-Since",e.lastModified[m]),e.etag[m]&&G.setRequestHeader("If-None-Match",e.etag[m]));
G.setRequestHeader("Accept",t.dataTypes[0]&&t.accepts[t.dataTypes[0]]?t.accepts[t.dataTypes[0]]+("*"!==t.dataTypes[0]?", "+pc+";
 q=0.01":""):t.accepts["*"]);
for(v in t.headers)G.setRequestHeader(v,t.headers[v]);
if(!t.beforeSend||!1!==t.beforeSend.call(A,G,t)&&2!==D){
J="abort";
for(v in{
success:1,error:1,complete:1
})G[v](t[v]);
if(n=na(oc,t,d,G)){
G.readyState=1;
q&&M.trigger("ajaxSend",
[G,t]);
t.async&&0<t.timeout&&(s=setTimeout(function(){
G.abort("timeout")
},t.timeout));
try{
D=1,n.send(C,f)
}catch(F){
if(2>D)f(-1,F);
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
e.ajaxPrefilter("json jsonp",function(d,f,m){
var g,r,s,n=d.data,x=d.url,q=!1!==d.jsonp,t=q&&Va.test(x),
v=q&&!t&&"string"==typeof n&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Va.test(n);
if("jsonp"===d.dataTypes[0]||t||v)return g=d.jsonpCallback=e.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,r=b[g],t?d.url=x.replace(Va,"$1"+g):v?d.data=n.replace(Va,"$1"+g):q&&(d.url+=(Jd.test(x)?"&":"?")+d.jsonp+"="+g),d.converters["script json"]=function(){
return s||e.error(g+" was not called"),s[0]
},d.dataTypes[0]="json",b[g]=function(){
s=arguments
},m.always(function(){
b[g]=
r;
d[g]&&(d.jsonpCallback=f.jsonpCallback,qc.push(g));
s&&e.isFunction(r)&&r(s[0]);
s=r=c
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
var r,s,n=d.xhr();
d.username?n.open(d.type,d.url,d.async,d.username,d.password):n.open(d.type,d.url,d.async);
if(d.xhrFields)for(s in d.xhrFields)n[s]=
d.xhrFields[s];
d.mimeType&&n.overrideMimeType&&n.overrideMimeType(d.mimeType);
!d.crossDomain&&!m["X-Requested-With"]&&(m["X-Requested-With"]="XMLHttpRequest");
try{
for(s in m)n.setRequestHeader(s,m[s])
}catch(x){

}n.send(d.hasContent&&d.data||null);
f=function(b,m){
var j,s,x,q,t;
try{
if(f&&(m||4===n.readyState))if(f=c,r&&(n.onreadystatechange=e.noop,ub&&delete ra[r]),m)4!==n.readyState&&n.abort();
else{
j=n.status;
x=n.getAllResponseHeaders();
q={

};
(t=n.responseXML)&&t.documentElement&&(q.xml=t);
try{
q.text=
n.responseText
}catch(u){

}try{
s=n.statusText
}catch(v){
s=""
}!j&&d.isLocal&&!d.crossDomain?j=q.text?200:404:1223===j&&(j=204)
}
}catch(A){
m||g(-1,A)
}q&&g(j,s,q,x)
};
d.async?4===n.readyState?setTimeout(f,0):(r=++Ld,ub&&(ra||(ra={

},e(b).unload(ub)),ra[r]=f),n.onreadystatechange=f):f()
},abort:function(){
f&&f(0,1)
}
}
}
});
var Aa,Wa,Md=/^(?:toggle|show|hide)$/,Nd=RegExp("^(?:([-+])=|)("+Ea+")([a-z%]*)$","i"),Od=/queueHooks$/,Ba=[function(b,c,d){
var f,m,g,n,r,s,x=this,q=b.style,t={

},v=[],A=b.nodeType&&L(b);
d.queue||
(r=e._queueHooks(b,"fx"),null==r.unqueued&&(r.unqueued=0,s=r.empty.fire,r.empty.fire=function(){
r.unqueued||s()
}),r.unqueued++,x.always(function(){
x.always(function(){
r.unqueued--;
e.queue(b,"fx").length||r.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[q.overflow,q.overflowX,q.overflowY],"inline"===e.css(b,"display")&&"none"===e.css(b,"float")&&(!e.support.inlineBlockNeedsLayout||"inline"===I(b.nodeName)?q.display="inline-block":q.zoom=1));
d.overflow&&(q.overflow="hidden",
e.support.shrinkWrapBlocks||x.done(function(){
q.overflow=d.overflow[0];
q.overflowX=d.overflow[1];
q.overflowY=d.overflow[2]
}));
for(f in c)m=c[f],Md.exec(m)&&(delete c[f],m!==(A?"hide":"show")&&v.push(f));
if(m=v.length){
g=e._data(b,"fxshow")||e._data(b,"fxshow",{

});
A?e(b).show():x.done(function(){
e(b).hide()
});
x.done(function(){
var c;
e.removeData(b,"fxshow",!0);
for(c in t)e.style(b,c,t[c])
});
for(f=0;
f<m;
f++)c=v[f],n=x.createTween(c,A?g[c]:0),t[c]=g[c]||e.style(b,c),c in g||(g[c]=n.start,A&&(n.end=n.start,
n.start="width"===c||"height"===c?1:0))
}
}],ta={
"*":[function(b,c){
var d,f,m=this.createTween(b,c),g=Nd.exec(c),r=m.cur(),s=+r||0,x=1,q=20;
if(g){
d=+g[2];
f=g[3]||(e.cssNumber[b]?"":"px");
if("px"!==f&&s){
s=e.css(m.elem,b,!0)||d||1;
do x=x||".5",s/=x,e.style(m.elem,b,s+f);
while(x!==(x=m.cur()/r)&&1!==x&&--q)
}m.unit=f;
m.start=s;
m.end=g[1]?s+(g[1]+1)*d:d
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
return this.filter(L).css("opacity",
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
var d,f,m,g,r,n,s,x={
top:0,left:0
},q=this[0],t=q&&q.ownerDocument;
if(t)return(f=t.body)===q?e.offset.bodyOffset(q):(d=t.documentElement,e.contains(d,q)?("undefined"!=typeof q.getBoundingClientRect&&(x=q.getBoundingClientRect()),m=Cb(t),g=d.clientTop||f.clientTop||0,r=d.clientLeft||f.clientLeft||0,n=m.pageYOffset||d.scrollTop,s=m.pageXOffset||d.scrollLeft,{
top:x.top+n-g,left:x.left+s-r
}):x)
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
var m=e(b),g=m.offset(),r=e.css(b,"top"),s=e.css(b,"left"),x={

},q={

},t,v;
("absolute"===f||"fixed"===f)&&-1<e.inArray("auto",[r,s])?(q=m.position(),t=q.top,v=q.left):(t=parseFloat(r)||0,v=parseFloat(s)||0);
e.isFunction(c)&&(c=c.call(b,d,g));
null!=
c.top&&(x.top=c.top-g.top+t);
null!=c.left&&(x.left=c.left-g.left+v);
"using"in c?c.using.call(b,x):m.css(x)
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
return e.access(this,function(b,m,g){
var l=Cb(b);
if(g===c)return l?d in l?l[d]:l.document.documentElement[m]:b[m];
l?l.scrollTo(f?e(l).scrollLeft():g,f?g:e(l).scrollTop()):b[m]=g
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
var r=arguments.length&&(f||"boolean"!=typeof m),s=f||(!0===m||!0===g?"margin":"border");
return e.access(this,function(d,f,m){
var g;
return e.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(g=d.documentElement,Math.max(d.body["scroll"+b],g["scroll"+b],d.body["offset"+b],g["offset"+b],g["client"+b])):m===c?e.css(d,f,m,s):e.style(d,f,m,s)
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
var b=window.chrome,d=navigator.userAgent.indexOf("wv"),f=navigator.userAgent.indexOf("SamsungBrowser");
-1<navigator.userAgent.indexOf("Chrome")&&null==c&&-1>=d&&-1>=f?ig.ua.mobile&&null!==b&&void 0!==b&&$(window)&&(c=document.getElementById("scrollDown"),c.src="media/graphics/orientate/scroll_down.png",c.style.height="40%",c.style.width="20%",c.style.backgroundColor="rgba(11,156,49,0.4)",0==window.orientation&&$("#scrollDown").hide(),
90==Math.abs(window.orientation)&&(c=document.body.offsetHeight,c<minHeight&&(minHeight=c),c=portraitMode?document.getElementById("orientate"):document.getElementById("game"),b=document.getElementById("tempdiv"),c=c.clientHeight+b.clientHeight,console.log(c+","+minHeight),c>minHeight?$("#scrollDown").hide():$("#scrollDown").show()),$(window).on("orientationchange",function(){
0==window.orientation&&$("#scrollDown").hide();
Math.abs(window.orientation);
$("#scrollDown").show();
0==window.orientation&&
$("#scrollDown").hide()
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
var q=document.createElement("object");

q.id="jukebox-flashstream-"+this.id;
q.setAttribute("type","application/x-shockwave-flash");
q.setAttribute("classid","clsid:d27cdb6e-ae6d-11cf-96b8-444553540000");
q.setAttribute("width","0");
q.setAttribute("height","0");
g.movie=d+"?x="+(Date.now?Date.now():+new Date);
g.flashvars=b.join("&amp;
");
for(f in g)b=document.createElement("param"),b.setAttribute("name",f),b.setAttribute("value",g[f]),q.appendChild(b);
c.outerHTML=q.outerHTML;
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
d,f,g=0,q=c.length;
g<q;
g++)if(f=c[g].e,c[g].m.length&&"object"===typeof c[g].m)for(var z=0,s=c[g].m.length;
z<s;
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
}catch(v){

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
var q="undefined"===typeof c.createGain?c.createGainNode():c.createGain();
q.gain.value=1;
q.connect(c.destination)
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
d&&(q.gain.value=b);
for(var c in this._howls)if(this._howls.hasOwnProperty(c)&&!1===this._howls[c]._webAudio)for(b=0;
b<this._howls[c]._audioNode.length;
b++)this._howls[c]._audioNode[b].volume=this._howls[c]._volume*this._volume;
return this
}return d?q.gain.value:this._volume
},mute:function(){
this._setMuted(!0);
return this
},unmute:function(){
this._setMuted(!1);
return this
},_setMuted:function(b){
this._muted=b;
d&&(q.gain.value=b?0:this._volume);
for(var c in this._howls)if(this._howls.hasOwnProperty(c)&&
!1===this._howls[c]._webAudio)for(var f=0;
f<this._howls[c]._audioNode.length;
f++)this._howls[c]._audioNode[f].muted=b
}
};
var s=new z,z=null;
if(!f)var z=new Audio,v={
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
s._howls.push(this);
this.load()
};
A.prototype={
load:function(){
var d=this,g=null;
if(!f){
for(var x=0;
x<d._urls.length;
x++){
var q,A;
if(d._format)q=d._format;
else if(A=d._urls[x].toLowerCase().split("?")[0],q=
(q=A.match(/.+\.([^?]+)(\?|$)/))&&2<=q.length?q:A.match(/data\:audio\/([^?]+);
/))q=q[1];
else{
d.on("loaderror");
return
}if(v[q]){
g=d._urls[x];
break
}
}if(g){
d._src=g;
if(d._webAudio){
var z=g;
if(z in b)d._duration=b[z].duration,t(d);
else{
var C=new XMLHttpRequest;
C.open("GET",z,!0);
C.responseType="arraybuffer";
C.onload=function(){
c.decodeAudioData(C.response,function(c){
c&&(b[z]=c,t(d,c))
},function(){
d.on("loaderror")
})
};
C.onerror=function(){
d._webAudio&&(d._buffer=!0,d._webAudio=!1,d._audioNode=[],delete d._gainNode,
d.load())
};
try{
C.send()
}catch(Xa){
C.onerror()
}
}
}else{
var J=new Audio;
d._audioNode.push(J);
J.src=g;
J._pos=0;
J.preload="auto";
J.volume=s._muted?0:d._volume*s.volume();
b[g]=d;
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
var t=0<q._pos?q._pos:g._sprite[d][0]/1E3,v=g._sprite[d][1]/1E3-q._pos,A=!(!g._loop&&!g._sprite[d][2]),z="string"===typeof f?f:
Math.round(Date.now()*Math.random())+"",J,I={
id:z,sprite:d,loop:A
};
J=setTimeout(function(){
!g._webAudio&&A&&g.stop(I.id,I.timer).play(d,I.id);
g._webAudio&&!A&&(g._nodeById(I.id).paused=!0,g._nodeById(I.id)._pos=0);
!g._webAudio&&!A&&g.stop(I.id,I.timer);
g.on("end",z)
},1E3*v);
g._onendTimer.push(J);
I.timer=g._onendTimer[g._onendTimer.length-1];
if(g._webAudio){
J=g._sprite[d][0]/1E3;
var P=g._sprite[d][1]/1E3;
q.id=z;
q.paused=!1;
J=[A,J,P];
P=g._nodeById(z);
P.bufferSource=c.createBufferSource();
P.bufferSource.buffer=
b[g._src];
P.bufferSource.connect(P.panner);
P.bufferSource.loop=J[0];
J[0]&&(P.bufferSource.loopStart=J[1],P.bufferSource.loopEnd=J[1]+J[2]);
P.bufferSource.playbackRate.value=g._rate;
g._playStart=c.currentTime;
q.gain.value=g._volume;
"undefined"===typeof q.bufferSource.start?q.bufferSource.noteGrainOn(0,t,v):q.bufferSource.start(0,t,v)
}else if(4===q.readyState)q.id=z,q.currentTime=t,q.muted=s._muted,q.volume=g._volume*s.volume(),setTimeout(function(){
q.play()
},0);
else{
g._clearEndTimer(J);
var za=d,na=
f,sa=function(){
g.play(za,na);
q.removeEventListener("canplaythrough",sa,!1)
};
q.addEventListener("canplaythrough",sa,!1);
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
b*s.volume());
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
var s=f?g._nodeById(f):g._activeNode();
s&&(g._pos3d=[b,c,d],s.panner.setPosition(b,c,d))
}
}else return g._pos3d;
return g
},fade:function(b,c,d,
f,g){
var s=this,q=Math.abs(b-c),t=b>c?"down":"up",q=q/0.01,v=d/q;
if(!s._loaded)return s.on("load",function(){
s.fade(b,c,d,f,g)
}),s;
s.volume(b,g);
for(var A=1;
A<=q;
A++)(function(){
var b=Math.round(1E3*(s._volume+("up"===t?0.01:-0.01)*A))/1E3;
setTimeout(function(){
s.volume(b,g);
b===c&&f&&f()
},v*A)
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
b[d].connect(q);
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
c=s._howls.indexOf(this);
null!==c&&0<=c&&s._howls.splice(c,1);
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
Howler:s,Howl:A
}
});
"undefined"!==typeof exports&&(exports.Howler=s,exports.Howl=A);
window.Howler=s;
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
var r=ig.$new("canvas");
r.width=b.width;
r.height=b.height;
var q=r.getContext("2d");
ig.System.SCALE.CRISP(r,q);
var z=ig.getVendorAttribute(q,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(q,"getImageDataHD");
var L=b.width/z,K=b.height/z;
r.width=Math.ceil(L);
r.height=Math.ceil(K);
q.drawImage(b,0,0,L,K);
return 1===z?q.getImageData(c,d,f,g):q.getImageDataHD(c,d,f,g)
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
var q=d.requires[g];
ig.modules[q]?ig.modules[q].loaded||(f=!1):(f=!1,ig._loadScript(q,d.name))
}f&&d.body&&(ig._loadQueue.splice(c,1),d.loaded=!0,d.body(),b=!0,c--)
}if(b)ig._execModules();
else if(!ig.baked&&0==ig._waitForOnload&&0!=ig._loadQueue.length){
b=[];
for(c=0;
c<ig._loadQueue.length;
c++){
f=[];
q=ig._loadQueue[c].requires;
for(g=0;
g<q.length;
g++)d=ig.modules[q[g]],(!d||!d.loaded)&&f.push(q[g]);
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
var q=c++;
d[q]=!0;
var t=function(){
d[q]&&(b.requestAnimationFrame(t,g),f())
};
b.requestAnimationFrame(t,g);
return q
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
})?/\bparent\b/:/.*/,q=0;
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

var t=new this;
f=!1;
for(var m in c)t[m]="function"==typeof c[m]&&"function"==typeof A[m]&&g.test(c[m])?function(b,c){
return function(){
var d=this.parent;
this.parent=A[b];
var f=c.apply(this,arguments);
this.parent=d;
return f
}
}(m,c[m]):c[m];
d.prototype=t;
d.prototype.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=z;
d.classId=t.classId=++q;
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
for(var q=g.getContext("2d"),z=q.getImageData(0,0,d,f),s=0;
s<f;
s++)for(var v=0;
v<d;
v++){
var A=4*(Math.floor(s/b)*this.width+Math.floor(v/b)),t=4*(s*d+v);
z.data[t]=c.data[A];
z.data[t+1]=c.data[A+1];
z.data[t+2]=c.data[A+2];
z.data[t+3]=c.data[A+3]
}q.putImageData(z,0,0);
this.data=g
},draw:function(b,c,d,f,g,q){
if(this.loaded){
var z=ig.system.scale;
g=(g?g:this.width)*z;
q=(q?q:this.height)*z;
ig.system.context.drawImage(this.data,
d?d*z:0,f?f*z:0,g,q,ig.system.getDrawPos(b),ig.system.getDrawPos(c),g,q);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,f,g,q,z){
g=g?g:f;
if(this.loaded&&!(f>this.width||g>this.height)){
var s=ig.system.scale,v=Math.floor(f*s),A=Math.floor(g*s),t=q?-1:1,m=z?-1:1;
if(q||z)ig.system.context.save(),ig.system.context.scale(t,m);
ig.system.context.drawImage(this.data,Math.floor(d*f)%this.width*s,Math.floor(d*f/this.width)*g*s,v,A,ig.system.getDrawPos(b)*t-(q?v:0),ig.system.getDrawPos(c)*m-(z?A:0),v,A);
(q||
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
for(var g=this.height+this.lineSpacing,q=0;
q<b.length;
q++)this.draw(b[q],c,d+q*g,f)
}else{
if(f==ig.Font.ALIGN.RIGHT||f==ig.Font.ALIGN.CENTER)q=this._widthForLine(b),c-=f==ig.Font.ALIGN.CENTER?q/2:q;
1!==this.alpha&&(ig.system.context.globalAlpha=this.alpha);
for(q=0;
q<b.length;
q++)f=b.charCodeAt(q),
c+=this._drawChar(f-this.firstChar,c,d);
1!==this.alpha&&(ig.system.context.globalAlpha=1);
ig.Image.drawCount+=b.length
}
},_drawChar:function(b,c,d){
if(!this.loaded||0>b||b>=this.indices.length)return 0;
var f=ig.system.scale,g=this.widthMap[b]*f,q=(this.height-2)*f;
ig.system.context.drawImage(this.data,this.indices[b]*f,0,g,q,ig.system.getDrawPos(c),ig.system.getDrawPos(d),g,q);
return this.widthMap[b]+this.letterSpacing
},_loadMetrics:function(b){
this.height=b.height-1;
this.widthMap=[];
this.indices=
[];
for(var c=ig.getImagePixels(b,0,b.height-1,b.width,1),d=0,f=0,g=0;
g<b.width;
g++){
var q=4*g+3;
127<c.data[q]?f++:128>c.data[q]&&f&&(this.widthMap.push(f),this.indices.push(g-f),d++,f=0)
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
}var q=new Audio(f);
d&&(q.addEventListener("canplaythrough",function s(c){
q.removeEventListener("canplaythrough",s,!1);
d(b,!0,c)
},!1),q.addEventListener("error",function(c){
d(b,!1,c)
},!1));
q.preload="auto";
q.load();
this.clips[b]=[q];
if(c)for(c=1;
c<ig.Sound.channels;
c++)g=new Audio(f),g.load(),this.clips[b].push(g);
return q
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
name:"baa",path:"media/audio/game/baa"
},{
name:"oink",path:"media/audio/game/oink"
},{
name:"cluck",path:"media/audio/game/cluck"
},{
name:"moo",path:"media/audio/game/moo"
},{
name:"splash",path:"media/audio/game/watersplash"
},{
name:"button",path:"media/audio/game/button"
},{
name:"squeak",path:"media/audio/game/squeak"
},{
name:"knock",path:"media/audio/game/knock"
}],debug:!1,init:function(){
ig.ua.mobile?(this.initSfx(),this.setupJukebox()):(this.initSfx(),this.setupDesktopMusic());
this.setupWindowHandler()
},
allVoSoundLoaded:function(){
if(this.voSoundLoaded.length>=this.voSoundsToLoad.length){
this.debug&&console.log("Vo ready");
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
return this.sfxSoundLoaded.length>=this.sfxSoundsToLoad.length?
!0:!1
},stopBackgroundMusic:function(){
ig.ua.mobile?this.pausePosition=this.jukebox.player.pause():ig.music.pause();
this.bgmPlaying=!1
},playBackgroundMusic:function(){
this.bgmPlaying||(this.bgmStarted=!0,ig.ua.mobile?this.pausePosition?this.jukebox.player.resume(this.pausePosition):this.jukebox.player.play(this.jukebox.player.settings.spritemap.music.start,!0):ig.music.play(),this._unMuteBackgroundMusic(),this.bgmPlaying=!0)
},playSound:function(b){
if((b=this[b])&&(!this.forceMuted||!this.muted)&&!b.isPlaying)this.soundBuffer.push(b),
b.play()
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
this.bgmPlaying=!1
},_unMuteBackgroundMusic:function(){
this.bgmStarted&&(ig.ua.mobile?(this.pausePosition?this.jukebox.player.resume(this.pausePosition):this.jukebox.player.play(this.jukebox.player.settings.spritemap.music.start,
!0),this.jukebox.player.setVolume(1)):ig.music.volume=1,this.debug&&console.log("BGM can play"),this.bgmPlaying=!0)
},focusBlurMute:function(){
this.forceMuted||this.mute()
},focusBlurUnmute:function(){
this.forceMuted||this.unmute()
},setForceMuted:function(b){
this.forceMuted=b
},mute:function(){
this.muted||(this._muteSounds(),this._muteBackgroundMusic(),this.muted=!0)
},unmute:function(){
this.muted&&(this._unMuteSounds(),this._unMuteBackgroundMusic(),this.muted=!1)
},setupWindowHandler:function(){
"true"===
getQueryVariable("webview")?($(window).focus(function(){
ig.ua.mobile&&ig.game&&ig.game.resumeGame();
ig.soundHandler&&ig.soundHandler.focusBlurUnmute()
}),$(window).blur(function(){
ig.soundHandler&&ig.soundHandler.focusBlurMute()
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
var b=
function(b){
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
this.addSound(this.voSoundsToLoad[index].name,this.voSoundsToLoad[index].path,b)
}
},setupDesktopMusic:function(){
ig.music.add("media/audio/background.*","background")
},
setupJukebox:function(){
ig.ua.mobile&&(this.jukebox=new ig.Jukebox,this.pausePosition=this.jukebox.player.settings.spritemap.music.start)
},forceLoopBGM:function(){
if(ig.ua.winPhone&&!this.forceMuted&&this.bgmPlaying&&this.jukebox&&this.jukebox.player&&this.jukebox.player.settings.spritemap.music&&this.jukebox.player.settings.spritemap.music.loop){
if(0<=this.prevTime)if(this.jukebox.player.getCurrentTime()===this.prevTime){
if(this.silentCounter||(this.silentCounter=0),this.silentCounter++,this.jukebox.player.getCurrentTime()>=
this.jukebox.player.settings.spritemap.music.end||this.silentCounter>0.0010*ig.soundHandler.jukebox.player.settings.timeout*ig.system.fps)this.jukebox.player.pause(),this.jukebox.player.play(this.jukebox.player.settings.spritemap.music.start,!0),this.silentCounter=null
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
ig.main=function(b,c,d,f,g,q,z){
ig.system=new ig.System(b,d,f,g,q||1);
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
for(var q in this.tiledef)q|0>this.lastSlope&&(this.lastSlope=q|0)
},trace:function(b,c,g,q,z,s){
var v={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},A=Math.ceil(Math.max(Math.abs(g),Math.abs(q))/this.tilesize);
if(1<A)for(var t=g/A,m=q/A,r=0;
r<A&&(t||m)&&!(this._traceStep(v,
b,c,t,m,z,s,g,q,r),b=v.pos.x,c=v.pos.y,v.collision.x&&(g=t=0),v.collision.y&&(q=m=0),v.collision.slope);
r++);
else this._traceStep(v,b,c,g,q,z,s,g,q,0);
return v
},_traceStep:function(b,c,g,q,z,s,v,A,t,m){
b.pos.x+=q;
b.pos.y+=z;
var r=0;
if(q){
var x=0<q?s:0,M=0>q?this.tilesize:0,r=Math.max(Math.floor(g/this.tilesize),0),L=Math.min(Math.ceil((g+v)/this.tilesize),this.height);
q=Math.floor((b.pos.x+x)/this.tilesize);
var K=Math.floor((c+x)/this.tilesize);
if(0<m||q==K||0>K||K>=this.width)K=-1;
if(0<=q&&q<this.width)for(var C=
r;
C<L&&!(-1!=K&&(r=this.data[C][K],1<r&&r<=this.lastSlope&&this._checkTileDef(b,r,c,g,A,t,s,v,K,C)));
C++)if(r=this.data[C][q],1==r||r>this.lastSlope||1<r&&this._checkTileDef(b,r,c,g,A,t,s,v,q,C)){
if(1<r&&r<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=r;
c=b.pos.x=q*this.tilesize-x+M;
A=0;
break
}
}if(z){
x=0<z?v:0;
z=0>z?this.tilesize:0;
r=Math.max(Math.floor(b.pos.x/this.tilesize),0);
M=Math.min(Math.ceil((b.pos.x+s)/this.tilesize),this.width);
C=Math.floor((b.pos.y+x)/this.tilesize);

L=Math.floor((g+x)/this.tilesize);
if(0<m||C==L||0>L||L>=this.height)L=-1;
if(0<=C&&C<this.height)for(q=r;
q<M&&!(-1!=L&&(r=this.data[L][q],1<r&&r<=this.lastSlope&&this._checkTileDef(b,r,c,g,A,t,s,v,q,L)));
q++)if(r=this.data[C][q],1==r||r>this.lastSlope||1<r&&this._checkTileDef(b,r,c,g,A,t,s,v,q,C)){
if(1<r&&r<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=r;
b.pos.y=C*this.tilesize-x+z;
break
}
}
},_checkTileDef:function(b,c,g,q,z,s,v,A,t,m){
var r=this.tiledef[c];
if(!r)return!1;
c=(r[2]-
r[0])*this.tilesize;
var x=(r[3]-r[1])*this.tilesize,M=r[4];
v=g+z+(0>x?v:0)-(t+r[0])*this.tilesize;
A=q+s+(0<c?A:0)-(m+r[1])*this.tilesize;
if(0<c*A-x*v){
if(0>z*-x+s*c)return M;
t=Math.sqrt(c*c+x*x);
m=x/t;
t=-c/t;
var L=v*m+A*t,r=m*L,L=t*L;
if(r*r+L*L>=z*z+s*s)return M||0.5>c*(A-s)-x*(v-z);
b.pos.x=g+z-r;
b.pos.y=q+s-L;
b.collision.slope={
x:c,y:x,nx:m,ny:t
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
trace:function(b,c,g,q){
return{
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b+g,y:c+q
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
for(var q=0;
q<d;
q++)this.preRenderedChunks[g][q]=this.preRenderChunk(q,g,q==d-1?b-q*this.chunkSize:this.chunkSize,g==f-1?
c-g*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,c,d,f){
var g=d/this.tilesize/ig.system.scale+1,q=f/this.tilesize/ig.system.scale+1,z=b*this.chunkSize/ig.system.scale%this.tilesize,s=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var v=ig.$new("canvas");
v.width=d;
v.height=f;
v.retinaResolutionEnabled=!1;
f=v.getContext("2d");
ig.System.scaleMode(v,f);
d=ig.system.context;

ig.system.context=f;
for(f=0;
f<g;
f++)for(var A=0;
A<q;
A++)if(f+b<this.width&&A+c<this.height){
var t=this.data[A+c][f+b];
t&&this.tiles.drawTile(f*this.tilesize-z,A*this.tilesize-s,t-1,this.tilesize)
}ig.system.context=d;
return v
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
if(this.repeat)var d=
this.width*this.tilesize*ig.system.scale,b=(b%d+d)%d,d=this.height*this.tilesize*ig.system.scale,c=(c%d+d)%d;
var d=Math.max(Math.floor(b/this.chunkSize),0),f=Math.max(Math.floor(c/this.chunkSize),0),g=Math.ceil((b+ig.system.realWidth)/this.chunkSize),q=Math.ceil((c+ig.system.realHeight)/this.chunkSize),z=this.preRenderedChunks[0].length,s=this.preRenderedChunks.length;
this.repeat||(g=Math.min(g,z),q=Math.min(q,s));
for(var v=0;
f<q;
f++){
for(var A=0,t=d;
t<g;
t++){
var m=this.preRenderedChunks[f%s][t%z],
r=-b+t*this.chunkSize-A,x=-c+f*this.chunkSize-v;
ig.system.context.drawImage(m,r,x);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle="#f0f",ig.system.context.strokeRect(r,x,this.chunkSize,this.chunkSize));
this.repeat&&m.width<this.chunkSize&&r+m.width<ig.system.realWidth&&(A+=this.chunkSize-m.width,g++)
}this.repeat&&m.height<this.chunkSize&&x+m.height<ig.system.realHeight&&(v+=this.chunkSize-m.height,q++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),
f=(this.scroll.y/this.tilesize).toInt(),g=this.scroll.x%this.tilesize,q=this.scroll.y%this.tilesize,z=-g-this.tilesize,g=ig.system.width+this.tilesize-g,s=ig.system.height+this.tilesize-q,v=-1,q=-q-this.tilesize;
q<s;
v++,q+=this.tilesize){
var A=v+f;
if(A>=this.height||0>A){
if(!this.repeat)continue;
A=(A%this.height+this.height)%this.height
}for(var t=-1,m=z;
m<g;
t++,m+=this.tilesize){
b=t+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=(b%this.width+this.width)%this.width
}if(b=this.data[A][b])(c=this.anims[b-
1])?c.draw(m,q):this.tiles.drawTile(m,q,b-1,this.tilesize)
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

},g=Math.floor(d.pos.y/this.cellSize),q=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,z=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,s=Math.floor(d.pos.x/this.cellSize);
s<q;
s++)for(var v=g;
v<z;
v++)if(b[s])if(b[s][v]){
for(var A=b[s][v],t=0;
t<A.length;
t++)d.touches(A[t])&&!f[A[t].id]&&(f[A[t].id]=!0,ig.Entity.checkPair(d,A[t]));
A.push(d)
}else b[s][v]=[d];
else b[s]={

},b[s][v]=[d]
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
var b=ig.$new("link");
b.rel="stylesheet";
b.type="text/css";
b.href=ig.prefix+"lib/impact/debug/debug.css";

ig.$("body")[0].appendChild(b);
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
window.console&&window.console.log&&
window.console.assert&&(ig.log=console.log.bind?console.log.bind(console):console.log,ig.assert=console.assert.bind?console.assert.bind(console):console.assert);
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
}this.panels[c.name]=c;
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
this.panelMenu.insertBefore(b,
g);
f=!0;
break
}
}f||this.panelMenu.appendChild(b)
},showPanel:function(b){
this.togglePanel(this.panels[b])
},togglePanel:function(b){
b!=this.activePanel&&this.activePanel&&(this.activePanel.toggle(!1),this.activePanel.menuItem.className="ig_debug_menu_item",this.activePanel=null);
var c="block"!=b.container.style.display;
b.toggle(c);
b.menuItem.className="ig_debug_menu_item"+(c?" active":"");
c&&(this.activePanel=b)
},ready:function(){
for(var b in this.panels)this.panels[b].ready()
},beforeRun:function(){
var b=
Date.now();
this.debugTickAvg=0.8*this.debugTickAvg+0.2*(b-this.debugRealTime);
this.debugRealTime=b;
this.activePanel&&this.activePanel.beforeRun()
},afterRun:function(){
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
active:!1,container:null,options:[],panels:[],label:"",name:"",init:function(b,c){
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

},
beforeRun:function(){

},afterRun:function(){

}
});
ig.DebugOption=ig.Class.extend({
name:"",labelName:"",className:"ig_debug_option",label:null,mark:null,container:null,active:!1,colors:{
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
q=g.getContext("2d"),z=c.tiles.width*f,s=c.tiles.height*f,v=z/c.tilesize,A=s/c.tilesize;
g.width=v;
g.height=A;
q.drawImage(c.tiles.data,0,0,z,s,0,0,v,A);
q=ig.$new("canvas");
q.width=c.width*f;
q.height=c.height*f;
A=q.getContext("2d");
ig.game.clearColor&&(A.fillStyle=ig.game.clearColor,A.fillRect(0,0,z,s));
for(s=z=0;
s<c.width;
s++)for(var t=0;
t<c.height;
t++)(z=c.data[t][s])&&A.drawImage(g,Math.floor((z-1)*f%v),Math.floor((z-1)*f/v)*f,f,f,s*f,t*f,f,f);
g=ig.$new("div");
g.className="ig_debug_map_container";

g.style.width=c.width*f+"px";
g.style.height=c.height*f+"px";
v=ig.$new("div");
v.className="ig_debug_map_screen";
v.style.width=ig.system.width/c.tilesize*f-2+"px";
v.style.height=ig.system.height/c.tilesize*f-2+"px";
this.mapScreens[d]=v;
g.appendChild(q);
g.appendChild(v);
b.container.appendChild(g)
},afterRun:function(){
for(var b=ig.system.scale,c=0;
c<this.maps.length;
c++){
var d=this.maps[c],f=this.mapScreens[c];
if(d&&f){
var g=d.scroll.x/d.tilesize,q=d.scroll.y/d.tilesize;
d.repeat&&(g%=d.width,q%=d.height);

f.style.left=g*b+"px";
f.style.top=q*b+"px"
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
var q=ig.$new("span");
q.className="ig_debug_legend";
q.appendChild(f);
q.appendChild(document.createTextNode(c+" ("));
q.appendChild(g);
q.appendChild(document.createTextNode("ms)"));
this.container.appendChild(q);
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
splashDesktop:new ig.Image("media/graphics/splash/desktop/cover.jpg"),splashMobile:new ig.Image("media/graphics/splash/mobile/cover.jpg"),loadProgress:new ig.Image("media/graphics/game/load-progress.png"),loadComplete:new ig.Image("media/graphics/game/load-complete.png"),init:function(b,c){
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
this.splashDesktop.draw(0,0);
this.ctx=ig.system.context;
this.ctx.drawImage(this.loadProgress.data,0,0,393,72,43.5,300,393,72);
0>=this._drawStatus||this.ctx.drawImage(this.loadComplete.data,0,0,393*this._drawStatus,72,43.5,300,393*this._drawStatus,72);
var b=ig.system.scale;
ig.system.context.fillStyle="#fff";
ig.system.context.fillRect(NaN*b,NaN*b,NaN*b,NaN*b);
ig.system.context.fillStyle=
"#000";
ig.system.context.fillRect(NaN*b+b,NaN*b+b,NaN*b-b-b,NaN*b-b-b);
ig.system.context.fillStyle="#A00A2D";
ig.system.context.fillRect(NaN*b,NaN*b,NaN*b*this._drawStatus,NaN*b);
ig.system.context.fillStyle="#ffffff";
ig.system.context.font="16px square";
var c=_STRINGS.Splash.Loading,d;
d=ig.system.width/2-ig.system.context.measureText(c).width/2;
ig.system.context.fillText(c,d,NaN*b+18);
ig.system.context.font="14px square";
ig.system.context.fillStyle="#000000";
ig.system.context.measureText(c);
ig.system.context.font=
"bold 12px Arial";
ig.system.context.measureText(c);
ig.system.context.font="bold 12px Arial"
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

},q={

},z={

},s=0,v=!1,A=!1,t=!1;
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
s=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
A=!0;
v=new ig.Timer;
for(var d in c)this.initEnd(d,c,q);
for(d in q)this.initStart(d,q,b,g),this.initDelta(d,z,b,q)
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
if(v.delta()<this.delay)return;
this.delay=0;
v.reset()
}if(this.paused||this.complete)return!1;
var c=(v.delta()+s)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in z)this.propUpdate(property,b,g,z,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
t&&t.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in g)this.propSet(property,g,b);
s=0;
v.reset();
-1!=this.loopNum&&this.loopNum--
}else if(this.loop==ig.Tween.Loop.Reverse){
c={

};
d={

};
ig.merge(c,q);
ig.merge(d,g);
ig.merge(g,c);
ig.merge(q,d);
for(property in q)this.initDelta(property,z,b,q);
s=0;
v.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
s+=v.delta()
};
this.resume=function(){
this.paused=
!1;
v.reset()
};
this.stop=function(b){
b&&(this.loop=this.complete=this.paused=!1,s+=d,this.update());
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
start:0,end:31.978,loop:!0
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
},createClickableOutboundLayer:function(b,c,d,f){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var q=window.innerHeight/mobileHeight,z=window.innerWidth/
mobileWidth;
$("#"+g.id).css("left",this.pos.x*z);
$("#"+g.id).css("top",this.pos.y*q);
$("#"+g.id).css("width",this.size.x*z);
$("#"+g.id).css("height",this.size.y*q)
}else q=w/2-destW/2,z=h/2-destH/2,console.log(q,z),$("#"+g.id).css("left",q+this.pos.x*multiplier),$("#"+g.id).css("top",z+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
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
var q=window.innerHeight/mobileHeight,z=window.innerWidth/
mobileWidth;
$("#"+g.id).css("left",this.pos.x*z);
$("#"+g.id).css("top",this.pos.y*q);
$("#"+g.id).css("width",this.size.x*z);
$("#"+g.id).css("height",this.size.y*q)
}else q=w/2-destW/2,z=h/2-destH/2,console.log(q,z),$("#"+g.id).css("left",q+this.pos.x*multiplier),$("#"+g.id).css("top",z+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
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
gravityFactor:0,logo:new ig.AnimationSheet("media/graphics/game/button.png",177,69),size:{
x:177,y:69
},zIndex:900,shopOpened:!1,callOnce:!0,init:function(b,c,d){
this.parent(b,c,d);
"undefined"==typeof wm&&(_SETTINGS.MoreGames.Enabled?(d.div_layer_name?(console.log("settings found ... using that div layer name"),b=d.div_layer_name):b="more-games",console.log("div_layer_name:",
b),this.checkClickableLayer(b,_SETTINGS.MoreGames.Link,_SETTINGS.MoreGames.NewWindow)):this.kill());
this.anims.idle=new ig.Animation(this.logo,0,[0],!0);
this.currentAnim=this.anims.idle
},update:function(){
this.parent();
this.menuCentral=ig.game.getEntitiesByType(EntityMenuCentral)[0];
(this.shopOpened=this.menuCentral.shopOpened)?this.callOnce&&(ig.game.hideOverlay(["more-games"]),this.tween({
pos:{
y:800
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseOut
}).start(),this.callOnce=!1):this.callOnce||(ig.game.showOverlay(["more-games"]),
this.tween({
pos:{
y:500
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseOut
}).start(),this.callOnce=!0)
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==b)return console.log("clickable layer already exists ..."),!0;
console.log("doesnt exist yet ...");
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",
d))
},createClickableOutboundLayer:function(b,c,d,f){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var q=window.innerHeight/mobileHeight,z=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*z);
$("#"+g.id).css("top",this.pos.y*q);
$("#"+g.id).css("width",this.size.x*z);
$("#"+g.id).css("height",this.size.y*q)
}else q=document.getElementById("game").offsetLeft,z=document.getElementById("game").offsetTop,
$("#"+g.id).css("left",q+this.pos.x*multiplier),$("#"+g.id).css("top",z+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
f?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+g.id).html("<a href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>");
dynamicClickableEntityDivs[b]={

};
dynamicClickableEntityDivs[b].width=this.size.x*multiplier;
dynamicClickableEntityDivs[b].height=
this.size.y*multiplier;
dynamicClickableEntityDivs[b].entity_pos_x=this.pos.x;
dynamicClickableEntityDivs[b].entity_pos_y=this.pos.y
},draw:function(){
this.parent();
this.ctx=ig.system.context;
this.ctx.fillStyle="#ffffff";
this.ctx.textAlign="center";
this.ctx.font="28px square";
this.ctx.fillText(_STRINGS.Game.moregames,this.pos.x+this.size.x/2,this.pos.y+45)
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
zIndex:5E3,_wmDrawBox:!0,_wmBoxColor:"rgba(0, 0, 255, 0.7)",size:{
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
var q=w/2-destW/2,z=h/
2-destH/2;
w==mobileWidth?($("#"+g.id).css("left",this.pos.x),$("#"+g.id).css("top",this.pos.y)):($("#"+g.id).css("left",q+this.pos.x*multiplier),$("#"+g.id).css("top",z+this.pos.y*multiplier));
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

ig.module("game.levels.test-desktop").requires("impact.image","game.entities.branding-logo-placeholder","game.entities.button-more-games","game.entities.pointer").defines(function(){
LevelTestDesktop={
entities:[{
type:"EntityBrandingLogoPlaceholder",x:296,y:396,settings:{
div_layer_name:"layer_mainmenu",centralize:"true"
}
},{
type:"EntityButtonMoreGames",x:432,y:284,settings:{
div_layer_name:"layer_moregames_mainmenu"
}
},{
type:"EntityPointer",x:608,y:120
}],layer:[{
name:"background",width:40,height:30,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/backgrounds/desktop/background.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,
117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],
[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320],[321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,
365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400],[401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420,421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440],[441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,
489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520],[521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540,541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560],[561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,
613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640],[641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660,661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680],[681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,
737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760],[761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780,781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800],[801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,
861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880],[881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900,901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920],[921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,
985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1E3],[1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020,1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040],[1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,
1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120],[1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140,1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160],[1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,
1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelTestDesktopResources=[new ig.Image("media/graphics/backgrounds/desktop/background.jpg")]
});
ig.baked=!0;

ig.module("game.levels.test-mobile").requires("impact.image","game.entities.branding-logo-placeholder","game.entities.button-more-games","game.entities.pointer").defines(function(){
LevelTestMobile={
entities:[{
type:"EntityBrandingLogoPlaceholder",x:216,y:548,settings:{
div_layer_name:"layer_mainmenu",centralize:"true"
}
},{
type:"EntityButtonMoreGames",x:204,y:372,settings:{
div_layer_name:"layer_moregames_mainmenu"
}
},{
type:"EntityPointer",x:444,y:192
}],layer:[{
name:"background",width:30,height:40,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/backgrounds/mobile/background.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,
117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],
[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330],[331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,
364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390],[391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420],[421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450],[451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,
488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540],[541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570],[571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,
612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630],[631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660],[661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690],[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,
736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,
860,861,862,863,864,865,866,867,868,869,870],[871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930],[931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,
984,985,986,987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,
1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110],[1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170],[1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,
1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelTestMobileResources=[new ig.Image("media/graphics/backgrounds/mobile/background.jpg")]
});
ig.baked=!0;

ig.module("game.entities.cloud").requires("impact.entity").defines(function(){
EntityCloud=ig.Entity.extend({
size:{
x:480,y:50
},zIndex:15,maxVel:{
x:1E4,y:1E4
},vel:{
x:0,y:0
},gravityFactor:0,cloud:new ig.Image("media/graphics/game/cloud.png"),cloudID:1,init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent();
this.vel.x=-ig.game.platformVelX/10;
1==this.cloudID?ig.game.cloud1=this.pos.x:2==this.cloudID&&(ig.game.cloud2=this.pos.x);
0>this.pos.x+this.size.x&&(this.pos.x=1==this.cloudID?ig.game.cloud2+
this.size.x-2:ig.game.cloud1+this.size.x-2)
},draw:function(){
this.parent();
this.ctx=ig.system.context;
this.ctx.drawImage(this.cloud.data,this.pos.x,this.pos.y)
}
})
});
ig.baked=!0;

ig.module("impact.entity-pool").requires("impact.game").defines(function(){
ig.EntityPool={
pools:{

},mixin:{
staticInstantiate:function(b,c,d){
return ig.EntityPool.getFromPool(this.classId,b,c,d)
},erase:function(){
ig.EntityPool.putInPool(this)
}
},enableFor:function(b){
b.inject(this.mixin)
},getFromPool:function(b,c,d,f){
b=this.pools[b];
if(!b||!b.length)return null;
b=b.pop();
b.reset(c,d,f);
return b
},putInPool:function(b){
this.pools[b.classId]?this.pools[b.classId].push(b):this.pools[b.classId]=[b]
},drainPool:function(b){
delete this.pools[b]
},
drainAllPools:function(){
this.pools={

}
}
};
ig.Game.inject({
loadLevel:function(b){
ig.EntityPool.drainAllPools();
this.parent(b)
}
})
});
ig.baked=!0;

ig.module("game.entities.trail-effect").requires("impact.game","impact.entity-pool").defines(function(){
EntityTrailEffect=ig.Entity.extend({
size:{
x:60,y:60
},zIndex:490,gravityFactor:0,type:ig.Entity.TYPE.B,globalAlpha:1,animSheet:new ig.AnimationSheet("media/graphics/game/sheep.png",54,36),maxVel:{
x:1E4,y:1E4
},vel:{
x:0,y:0
},sheepDark:{
size:{
x:35,y:36
},sheet:new ig.AnimationSheet("media/graphics/game/sheep-dark.png",54,36),offset:{
x:5,y:0
}
},pigDark:{
size:{
x:35,y:36
},sheet:new ig.AnimationSheet("media/graphics/game/pig-dark.png",
57,39),offset:{
x:15,y:3
}
},chickenDark:{
size:{
x:20,y:39
},sheet:new ig.AnimationSheet("media/graphics/game/chicken-dark.png",45,39),offset:{
x:15,y:0
}
},rabbitDark:{
size:{
x:28,y:36
},sheet:new ig.AnimationSheet("media/graphics/game/rabbit-dark.png",39,36),offset:{
x:5,y:0
}
},cowDark:{
size:{
x:33,y:45
},sheet:new ig.AnimationSheet("media/graphics/game/cow-dark.png",69,45),offset:{
x:13,y:0
}
},init:function(b,c,d){
this.parent(b,c,d);
switch(ig.game.selectedAnimal){
case "sheep-dark":this.animSheet=this.sheepDark.sheet;

this.size.x=this.sheepDark.size.x;
this.size.y=this.sheepDark.size.y;
this.offset=this.sheepDark.offset;
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.shadowEffect=!0;
break;
case "pig-dark":this.animSheet=this.pigDark.sheet;
this.size.x=this.pigDark.size.x;
this.size.y=this.pigDark.size.y;
this.offset=this.pigDark.offset;
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
break;
case "chicken-dark":this.animSheet=this.chickenDark.sheet;
this.size.x=this.chickenDark.size.x;
this.size.y=
this.chickenDark.size.y;
this.offset=this.chickenDark.offset;
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
break;
case "rabbit-dark":this.animSheet=this.rabbitDark.sheet;
this.size.x=this.rabbitDark.size.x;
this.size.y=this.rabbitDark.size.y;
this.offset=this.rabbitDark.offset;
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
break;
case "cow-dark":this.animSheet=this.cowDark.sheet,this.size.x=this.cowDark.size.x,this.size.y=this.cowDark.size.y,this.offset=this.cowDark.offset,this.addAnim("idle",
1,[0]),this.currentAnim=this.anims.idle
}this.currentAnim.alpha=0.4;
this.tween({
currentAnim:{
alpha:0
}
},0.2,{
onComplete:function(){
this.kill()
}.bind(this)
}).start()
},update:function(){
this.parent();
this.vel.x=-ig.game.platformVelX;
if(this.character=ig.game.getEntitiesByType(EntityCharacter)[0])this.currentAnim.angle=this.character.currentAnim.angle
},draw:function(){
this.parent();
this.ctx=ig.system.context
},reset:function(b,c,d){
this.parent(b,c,d);
switch(ig.game.selectedAnimal){
case "sheep-dark":this.animSheet=
this.sheepDark.sheet;
this.size.x=this.sheepDark.size.x;
this.size.y=this.sheepDark.size.y;
this.offset=this.sheepDark.offset;
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.shadowEffect=!0;
break;
case "pig-dark":this.animSheet=this.pigDark.sheet;
this.size.x=this.pigDark.size.x;
this.size.y=this.pigDark.size.y;
this.offset=this.pigDark.offset;
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
break;
case "chicken-dark":this.animSheet=this.chickenDark.sheet;
this.size.x=this.chickenDark.size.x;

this.size.y=this.chickenDark.size.y;
this.offset=this.chickenDark.offset;
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
break;
case "rabbit-dark":this.animSheet=this.rabbitDark.sheet;
this.size.x=this.rabbitDark.size.x;
this.size.y=this.rabbitDark.size.y;
this.offset=this.rabbitDark.offset;
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
break;
case "cow-dark":this.animSheet=this.cowDark.sheet,this.size.x=this.cowDark.size.x,this.size.y=this.cowDark.size.y,this.offset=this.cowDark.offset,
this.addAnim("idle",1,[0]),this.currentAnim=this.anims.idle
}this.currentAnim.alpha=0.4;
this.tween({
currentAnim:{
alpha:0
}
},0.2,{
onComplete:function(){
this.kill()
}.bind(this)
}).start()
}
});
ig.EntityPool.enableFor(EntityTrailEffect)
});
ig.baked=!0;

ig.module("game.entities.sparkle-effect").requires("impact.game","impact.entity-pool").defines(function(){
EntitySparkleEffect=ig.Entity.extend({
size:{
x:12,y:11
},zIndex:520,gravityFactor:0,maxVel:{
x:1E4,y:1E4
},vel:{
x:0,y:0
},animSheet:new ig.AnimationSheet("media/graphics/game/sparkle.png",12,11),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.05,[0,1,2,3,4]);
this.currentAnim=this.anims.idle
},update:function(){
this.parent();
this.vel.x=-ig.game.platformVelX;
this.currentAnim.loopCount&&
this.kill()
},draw:function(){
this.parent()
},reset:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.05,[0,1,2,3,4]);
this.currentAnim=this.anims.idle
}
});
ig.EntityPool.enableFor(EntitySparkleEffect)
});
ig.baked=!0;

ig.module("game.entities.character").requires("impact.game","game.entities.trail-effect","game.entities.sparkle-effect").defines(function(){
EntityCharacter=ig.Entity.extend({
size:{
x:60,y:60
},offset:{
x:5,y:0
},zIndex:500,gravityFactor:1,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,collides:ig.Entity.COLLIDES.LITE,animSheet:new ig.AnimationSheet("media/graphics/game/sheep.png",54,36),maxVel:{
x:1E4,y:1E4
},vel:{
x:0,y:0
},bounciness:0,chargeUp:0,beginCharging:!1,canJump:!1,sheep:{
size:{
x:35,y:36
},
sheet:new ig.AnimationSheet("media/graphics/game/sheep.png",54,36),offset:{
x:5,y:0
}
},pig:{
size:{
x:35,y:36
},sheet:new ig.AnimationSheet("media/graphics/game/pig.png",57,39),offset:{
x:15,y:3
}
},chicken:{
size:{
x:20,y:39
},sheet:new ig.AnimationSheet("media/graphics/game/chicken.png",45,39),offset:{
x:15,y:0
}
},rabbit:{
size:{
x:28,y:36
},sheet:new ig.AnimationSheet("media/graphics/game/rabbit.png",39,36),offset:{
x:5,y:0
}
},cow:{
size:{
x:33,y:45
},sheet:new ig.AnimationSheet("media/graphics/game/cow.png",69,45),
offset:{
x:13,y:0
}
},sheepDark:{
size:{
x:35,y:36
},sheet:new ig.AnimationSheet("media/graphics/game/sheep-dark.png",54,36),offset:{
x:5,y:0
},image:new ig.Image("media/graphics/game/sheep-dark.png")
},pigDark:{
size:{
x:35,y:36
},sheet:new ig.AnimationSheet("media/graphics/game/pig-dark.png",57,39),offset:{
x:15,y:3
}
},chickenDark:{
size:{
x:20,y:39
},sheet:new ig.AnimationSheet("media/graphics/game/chicken-dark.png",45,39),offset:{
x:15,y:0
}
},rabbitDark:{
size:{
x:28,y:36
},sheet:new ig.AnimationSheet("media/graphics/game/rabbit-dark.png",
39,36),offset:{
x:5,y:0
}
},cowDark:{
size:{
x:33,y:45
},sheet:new ig.AnimationSheet("media/graphics/game/cow-dark.png",69,45),offset:{
x:13,y:0
}
},sheepGold:{
size:{
x:35,y:36
},sheet:new ig.AnimationSheet("media/graphics/game/sheep-gold.png",54,36),offset:{
x:5,y:0
}
},pigGold:{
size:{
x:35,y:36
},sheet:new ig.AnimationSheet("media/graphics/game/pig-gold.png",57,39),offset:{
x:15,y:3
}
},chickenGold:{
size:{
x:20,y:39
},sheet:new ig.AnimationSheet("media/graphics/game/chicken-gold.png",45,39),offset:{
x:15,y:0
}
},rabbitGold:{
size:{
x:28,
y:36
},sheet:new ig.AnimationSheet("media/graphics/game/rabbit-gold.png",39,36),offset:{
x:5,y:0
}
},cowGold:{
size:{
x:33,y:45
},sheet:new ig.AnimationSheet("media/graphics/game/cow-gold.png",69,45),offset:{
x:13,y:0
}
},init:function(b,c,d){
this.parent(b,c,d);
switch(ig.game.selectedAnimal){
case "sheep":this.animSheet=this.sheep.sheet;
this.size.x=this.sheep.size.x;
this.size.y=this.sheep.size.y;
this.offset=this.sheep.offset;
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.voice=ig.soundHandler.SOUNDID.baa;

break;
case "pig":this.animSheet=this.pig.sheet;
this.size.x=this.pig.size.x;
this.size.y=this.pig.size.y;
this.offset=this.pig.offset;
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.voice=ig.soundHandler.SOUNDID.oink;
break;
case "chicken":this.animSheet=this.chicken.sheet;
this.size.x=this.chicken.size.x;
this.size.y=this.chicken.size.y;
this.offset=this.chicken.offset;
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.voice=ig.soundHandler.SOUNDID.cluck;
break;
case "rabbit":this.animSheet=
this.rabbit.sheet;
this.size.x=this.rabbit.size.x;
this.size.y=this.rabbit.size.y;
this.offset=this.rabbit.offset;
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.voice=ig.soundHandler.SOUNDID.squeak;
break;
case "cow":this.animSheet=this.cow.sheet;
this.size.x=this.cow.size.x;
this.size.y=this.cow.size.y;
this.offset=this.cow.offset;
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.voice=ig.soundHandler.SOUNDID.moo;
break;
case "sheep-dark":this.animSheet=this.sheepDark.sheet;

this.size.x=this.sheepDark.size.x;
this.size.y=this.sheepDark.size.y;
this.offset=this.sheepDark.offset;
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.shadowEffect=!0;
this.voice=ig.soundHandler.SOUNDID.baa;
break;
case "pig-dark":this.animSheet=this.pigDark.sheet;
this.size.x=this.pigDark.size.x;
this.size.y=this.pigDark.size.y;
this.offset=this.pigDark.offset;
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.shadowEffect=!0;
this.voice=ig.soundHandler.SOUNDID.oink;
break;

case "chicken-dark":this.animSheet=this.chickenDark.sheet;
this.size.x=this.chickenDark.size.x;
this.size.y=this.chickenDark.size.y;
this.offset=this.chickenDark.offset;
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.shadowEffect=!0;
this.voice=ig.soundHandler.SOUNDID.cluck;
break;
case "rabbit-dark":this.animSheet=this.rabbitDark.sheet;
this.size.x=this.rabbitDark.size.x;
this.size.y=this.rabbitDark.size.y;
this.offset=this.rabbitDark.offset;
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;

this.shadowEffect=!0;
this.voice=ig.soundHandler.SOUNDID.squeak;
break;
case "cow-dark":this.animSheet=this.cowDark.sheet;
this.size.x=this.cowDark.size.x;
this.size.y=this.cowDark.size.y;
this.offset=this.cowDark.offset;
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.shadowEffect=!0;
this.voice=ig.soundHandler.SOUNDID.moo;
break;
case "sheep-gold":this.animSheet=this.sheepGold.sheet;
this.size.x=this.sheepGold.size.x;
this.size.y=this.sheepGold.size.y;
this.offset=this.sheepGold.offset;
this.addAnim("idle",
1,[0]);
this.currentAnim=this.anims.idle;
this.sparkleEffect=!0;
this.voice=ig.soundHandler.SOUNDID.baa;
break;
case "pig-gold":this.animSheet=this.pigGold.sheet;
this.size.x=this.pigGold.size.x;
this.size.y=this.pigGold.size.y;
this.offset=this.pigGold.offset;
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.sparkleEffect=!0;
this.voice=ig.soundHandler.SOUNDID.oink;
break;
case "chicken-gold":this.animSheet=this.chickenGold.sheet;
this.size.x=this.chickenGold.size.x;
this.size.y=this.chickenGold.size.y;

this.offset=this.chickenGold.offset;
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.sparkleEffect=!0;
this.voice=ig.soundHandler.SOUNDID.cluck;
break;
case "rabbit-gold":this.animSheet=this.rabbitGold.sheet;
this.size.x=this.rabbitGold.size.x;
this.size.y=this.rabbitGold.size.y;
this.offset=this.rabbitGold.offset;
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.sparkleEffect=!0;
this.voice=ig.soundHandler.SOUNDID.squeak;
break;
case "cow-gold":this.animSheet=this.cowGold.sheet;

this.size.x=this.cowGold.size.x;
this.size.y=this.cowGold.size.y;
this.offset=this.cowGold.offset;
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.sparkleEffect=!0;
this.voice=ig.soundHandler.SOUNDID.moo;
break;
default:this.animSheet=this.sheep.sheet,this.size.x=this.sheep.size.x,this.size.y=this.sheep.size.y,this.offset=this.sheep.offset,this.addAnim("idle",1,[0]),this.currentAnim=this.anims.idle
}this.sparkleEffect&&(this.sparkleFrequency2=this.sparkleFrequency=0)
},update:function(){
this.parent();

this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.arrow=ig.game.getEntitiesByType(EntityArrow)[0];
this.distanceBetweenX=this.pointer.pos.x-this.pos.x;
this.distanceBetweenY=this.pointer.pos.y-this.pos.y;
this.pos.x=this.last.x;
this.sparkleEffect&&(this.sparkleFrequency++,this.sparkleFrequency2++,5<this.sparkleFrequency&&(ig.game.spawnEntity(EntitySparkleEffect,this.pos.x-5+30*Math.random(),this.pos.y-5+25*Math.random(),{
zIndex:510
}),this.sparkleFrequency=0));
640<this.pos.y&&(ig.game.getEntitiesByType(EntityGameoverBox)[0]||
ig.game.spawnEntity(EntityGameoverBox,78,700),ig.game.storage.setHighest("highscore-sheep-jump",ig.game.score),this.arrow=ig.game.getEntitiesByType(EntityArrow)[0],this.arrow.kill(),ig.game.platformVelX=0,ig.soundHandler.playSound(this.voice),this.kill());
if(this.canJump)if(this.pointer.update(),this.callOnce2=this.callOnce=!0,this.currentAnim.angle=0,this.pointer.pos.x+this.pointer.size.x>this.pos.x&&this.pointer.pos.x<this.pos.x+this.size.x&&this.pointer.pos.y+this.pointer.size.y/2>this.pos.y&&
this.pointer.pos.y-this.pointer.size.y<this.pos.y+this.size.y&&ig.input.pressed("click")&&(this.beginCharging=!0),0.05<this.arrow.xLength&&-0.05>this.arrow.yLength&&this.beginCharging){
if(ig.input.state("click")){
ig.game.tutorial&&(ig.game.tutorial=!1);
var b=2*this.distanceTo(this.pointer);
400<b&&(b=400);
this.chargeUp=1.8*-b
}ig.input.released("click")&&(this.pos.y-=1,this.pos.x=80,this.vel.y=Math.abs(this.arrow.yLength)*this.chargeUp,ig.game.platformVelX=this.arrow.xLength*Math.abs(this.chargeUp),
this.chargeUp=0,this.beginCharging=this.canJump=!1,ig.soundHandler.playSound(this.voice))
}else ig.input.state("click")&&(b=2*this.distanceTo(this.pointer),400<b&&(b=400),this.chargeUp=1.8*-b),ig.input.released("click")&&(this.chargeUp=0,this.beginCharging=!1);
else this.shadowEffect&&ig.game.spawnEntity(EntityTrailEffect,this.pos.x,this.pos.y),this.sparkleFrequency2&&(ig.game.spawnEntity(EntitySparkleEffect,this.pos.x-5+30*Math.random(),this.pos.y-5+25*Math.random(),{
zIndex:490
}),this.sparkleFrequency2=
0),0>this.vel.y?this.callOnce2&&(this.tween({
currentAnim:{
angle:-Math.PI/5
}
},0.2,{
easing:ig.Tween.Easing.Cubic.EaseOut
}).start(),this.callOnce2=!1):this.callOnce&&(this.tween({
currentAnim:{
angle:Math.PI/10
}
},0.4,{
easing:ig.Tween.Easing.Cubic.EaseIn
}).start(),this.callOnce=!1)
},check:function(b){
b instanceof EntityPlatform&&(this.vel.x=0,ig.game.platformVelX=0,Math.floor(this.pos.y)==Math.floor(this.last.y)&&(this.canJump=!0))
},draw:function(){
this.parent();
this.ctx=ig.system.context
}
})
});

ig.baked=!0;

ig.module("game.entities.platform").requires("impact.game").defines(function(){
EntityPlatform=ig.Entity.extend({
size:{
x:48,y:550
},zIndex:510,gravityFactor:0,type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,collides:ig.Entity.COLLIDES.FIXED,maxVel:{
x:1E4,y:1E4
},vel:{
x:0,y:0
},platformGrass:new ig.AnimationSheet("media/graphics/game/platform-grass.png",48,550),platformSand:new ig.AnimationSheet("media/graphics/game/platform-sand.png",48,550),platformIce:new ig.AnimationSheet("media/graphics/game/platform-ice.png",48,
550),animSheet:new ig.AnimationSheet("media/graphics/game/platform-grass.png",48,550),addOnce:!0,soundOnce:!0,init:function(b,c,d){
this.parent(b,c,d);
switch(ig.game.platformType){
case 1:this.animSheet=this.platformGrass;
break;
case 2:this.animSheet=this.platformGrass;
break;
case 3:this.animSheet=this.platformGrass
}this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},update:function(){
this.parent();
this.vel.x=-ig.game.platformVelX;
0>this.pos.x+this.size.x&&this.kill();
if((this.character=ig.game.getEntitiesByType(EntityCharacter)[0])&&
this.character.pos.x>this.pos.x&&this.addOnce)ig.game.score++,this.addOnce=!1
},check:function(b){
b instanceof EntityCharacter&&(b.vel.x=0,b.pos.x+b.size.x-10<this.pos.x&&this.soundOnce&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.knock),this.soundOnce=!1));
b instanceof EntityPlatform&&b.pos.y>this.pos.y&&b.pos.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.platform-chunk").requires("impact.game").defines(function(){
EntityPlatformChunk=ig.Entity.extend({
size:{
x:1920,y:640
},zIndex:510,gravityFactor:0,patternRNG:0,maxVel:{
x:1E4,y:1E4
},vel:{
x:0,y:0
},difficulty:1,init:function(b,c,d){
this.parent(b,c,d);
this.difficulty=1;
this.patternRNG=Math.random();
if(ig.game.firstSpawn)this.spawnPlatform(0);
else switch(this.difficulty){
case 1:0.2>this.patternRNG?this.spawnPlatform(1):0.4>this.patternRNG?this.spawnPlatform(1):0.6>this.patternRNG?
this.spawnPlatform(2):0.8>this.patternRNG?this.spawnPlatform(3):this.spawnPlatform(4);
break;
case 2:0.2>this.patternRNG?this.spawnPlatform(4):0.4>this.patternRNG?this.spawnPlatform(5):0.6>this.patternRNG?this.spawnPlatform(6):0.8>this.patternRNG?this.spawnPlatform(7):this.spawnPlatform(8);
break;
case 3:0.2>this.patternRNG?this.spawnPlatform(8):0.4>this.patternRNG?this.spawnPlatform(9):0.6>this.patternRNG?this.spawnPlatform(10):0.8>this.patternRNG?this.spawnPlatform(11):this.spawnPlatform(12);
break;

case 4:0.2>this.patternRNG?this.spawnPlatform(13):0.4>this.patternRNG?this.spawnPlatform(14):0.6>this.patternRNG?this.spawnPlatform(15):0.8>this.patternRNG?this.spawnPlatform(16):this.spawnPlatform(17);
break;
case 5:0.3>this.patternRNG?this.spawnPlatform(15):0.6>this.patternRNG?this.spawnPlatform(16):this.spawnPlatform(17);
break;
default:console.log("Something gone wrong!")
}
},update:function(){
this.parent();
this.vel.x=-ig.game.platformVelX;
0>=this.pos.x+this.size.x&&(ig.game.spawnAnotherPlatform=!0,
this.kill());
this.difficulty=400<ig.game.distanceTravelled?5:320<ig.game.distanceTravelled?4:240<ig.game.distanceTravelled?3:160<ig.game.distanceTravelled?2:80<ig.game.distanceTravelled?1:0
},spawnPlatform:function(b){
switch(b){
case 0:ig.game.spawnEntity(EntityPlatform,this.pos.x+80,200);
ig.game.spawnEntity(EntityPlatform,this.pos.x+80+49,200);
ig.game.spawnEntity(EntityPlatform,this.pos.x+80+98,250);
ig.game.spawnEntity(EntityPlatform,this.pos.x+80+147,250);
ig.game.spawnEntity(EntityPlatform,this.pos.x+
80+196,300);
ig.game.spawnEntity(EntityPlatform,this.pos.x+80+245,300);
ig.game.spawnEntity(EntityPlatform,this.pos.x+80+294,350);
ig.game.spawnEntity(EntityPlatform,this.pos.x+80+343,350);
ig.game.spawnEntity(EntityPlatform,this.pos.x+80+392,380);
ig.game.spawnEntity(EntityPlatform,this.pos.x+80+441,380);
ig.game.spawnEntity(EntityPlatform,this.pos.x+80+490,410);
ig.game.spawnEntity(EntityPlatform,this.pos.x+80+539,410);
ig.game.spawnEntity(EntityPlatform,this.pos.x+80+588,430);
ig.game.spawnEntity(EntityPlatform,
this.pos.x+80+637,430);
ig.game.spawnEntity(EntityPlatform,this.pos.x+80+686,435);
ig.game.spawnEntity(EntityPlatform,this.pos.x+800,435);
ig.game.spawnEntity(EntityPlatform,this.pos.x+800+49,435);
ig.game.spawnEntity(EntityPlatform,this.pos.x+800+98,435);
ig.game.spawnEntity(EntityPlatform,this.pos.x+1E3,440);
ig.game.spawnEntity(EntityPlatform,this.pos.x+1E3+49,440);
ig.game.spawnEntity(EntityPlatform,this.pos.x+1E3+98,440);
ig.game.spawnEntity(EntityPlatform,this.pos.x+1200,400);
ig.game.spawnEntity(EntityPlatform,
this.pos.x+1200+49,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+1200+98,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+1400,410);
ig.game.spawnEntity(EntityPlatform,this.pos.x+1400+49,410);
ig.game.spawnEntity(EntityPlatform,this.pos.x+1400+98,410);
ig.game.spawnEntity(EntityPlatform,this.pos.x+1600,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+1600+49,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+1800,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+1800+49,400);
break;
case 1:ig.game.spawnEntity(EntityPlatform,
this.pos.x+100,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+49,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+98,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+300,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+300+49,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+300+98,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+500,350);
ig.game.spawnEntity(EntityPlatform,this.pos.x+500+49,350);
ig.game.spawnEntity(EntityPlatform,this.pos.x+500+98,350);
ig.game.spawnEntity(EntityPlatform,
this.pos.x+800,200);
ig.game.spawnEntity(EntityPlatform,this.pos.x+800+49,200);
ig.game.spawnEntity(EntityPlatform,this.pos.x+800+98,200);
ig.game.spawnEntity(EntityPlatform,this.pos.x+1100,500);
ig.game.spawnEntity(EntityPlatform,this.pos.x+1100+49,500);
ig.game.spawnEntity(EntityPlatform,this.pos.x+1100+98,500);
ig.game.spawnEntity(EntityPlatform,this.pos.x+1400,500);
ig.game.spawnEntity(EntityPlatform,this.pos.x+1400+49,500);
ig.game.spawnEntity(EntityPlatform,this.pos.x+1400+98,500);
ig.game.spawnEntity(EntityPlatform,
this.pos.x+1600,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+1600+49,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+1600+98,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+1800,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+1800+49,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+1800+98,400);
break;
case 2:ig.game.spawnEntity(EntityPlatform,this.pos.x+0+49,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+0+98,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+0+147,400);
ig.game.spawnEntity(EntityPlatform,
this.pos.x+300,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+300+49,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+300+98,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+600,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+600+49,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+600+98,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+900,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+900+49,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+900+98,400);
ig.game.spawnEntity(EntityPlatform,
this.pos.x+1100,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+1100+49,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+1100+98,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+1300,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+1300+49,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+1300+98,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+1500,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+1500+49,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+1500+98,400);
ig.game.spawnEntity(EntityPlatform,
this.pos.x+1800,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+1800+49,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+1800+98,400);
break;
case 3:ig.game.spawnEntity(EntityPlatform,this.pos.x+100+49,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+98,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+147,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+343,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+392,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+441,400);

ig.game.spawnEntity(EntityPlatform,this.pos.x+100+490,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+686,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+735,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+784,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+833,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1029,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1078,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1127,400);
ig.game.spawnEntity(EntityPlatform,
this.pos.x+100+1176,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1225,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1421,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1470,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1519,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1568,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1666,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1715,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1764,400);

ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1813,400);
break;
case 4:ig.game.spawnEntity(EntityPlatform,this.pos.x+100+49,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+98,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+147,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+294,450);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+343,450);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+392,450);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+441,450);
ig.game.spawnEntity(EntityPlatform,
this.pos.x+100+588,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+637,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+686,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+735,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+882,350);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+931,350);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+980,350);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1029,350);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1176,400);
ig.game.spawnEntity(EntityPlatform,
this.pos.x+100+1225,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1274,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1323,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1470,450);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1519,450);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1568,450);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1617,450);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1715,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1764,400);

break;
case 5:ig.game.spawnEntity(EntityPlatform,this.pos.x+100+49,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+98,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+147,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+245,450);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+294,450);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+343,450);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+392,450);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+490,500);
ig.game.spawnEntity(EntityPlatform,
this.pos.x+100+539,500);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+588,500);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+637,500);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+735,550);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+784,550);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+833,550);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+882,550);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+980,600);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1029,600);
ig.game.spawnEntity(EntityPlatform,
this.pos.x+100+1078,600);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1127,600);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1225,500);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1274,500);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1323,500);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1372,500);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1470,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1519,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1568,400);

ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1617,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1715,300);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1764,300);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1813,300);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1862,300);
break;
case 6:ig.game.spawnEntity(EntityPlatform,this.pos.x+100+49,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+98,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+245,500);
ig.game.spawnEntity(EntityPlatform,
this.pos.x+100+294,500);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+343,500);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+490,450);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+539,450);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+588,450);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+735,350);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+784,350);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+833,350);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+980,400);
ig.game.spawnEntity(EntityPlatform,
this.pos.x+100+1029,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1078,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1225,500);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1274,500);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1323,500);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1470,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1519,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1568,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1715,600);

ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1764,600);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1813,600);
break;
case 7:ig.game.spawnEntity(EntityPlatform,this.pos.x+100+49,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+98,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+294,500);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+343,500);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+392,500);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+490,450);
ig.game.spawnEntity(EntityPlatform,
this.pos.x+100+539,450);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+588,450);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+784,500);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+833,500);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+882,500);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1029,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1078,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1127,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1274,250);
ig.game.spawnEntity(EntityPlatform,
this.pos.x+100+1323,250);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1372,250);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1617,300);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1666,300);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1715,300);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1813,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1862,400);
break;
case 8:ig.game.spawnEntity(EntityPlatform,this.pos.x+100+49,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+
100+98,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+343,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+392,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+441,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+637,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+686,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+735,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+931,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+980,400);
ig.game.spawnEntity(EntityPlatform,
this.pos.x+100+1029,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1225,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1274,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1323,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1519,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1568,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1617,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1764,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1813,400);

ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1862,400);
break;
case 9:ig.game.spawnEntity(EntityPlatform,this.pos.x+100+49,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+98,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+392,600);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+441,600);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+490,600);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+637,500);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+686,500);
ig.game.spawnEntity(EntityPlatform,
this.pos.x+100+735,500);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+882,450);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+931,450);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+980,450);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1225,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1274,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1323,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1519,380);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1568,380);

ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1617,380);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1764,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1813,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1862,400);
break;
case 10:ig.game.spawnEntity(EntityPlatform,this.pos.x+100+49,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+245,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+294,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+490,400);
ig.game.spawnEntity(EntityPlatform,
this.pos.x+100+539,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+735,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+784,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+980,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1029,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1225,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1274,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1470,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1519,400);

ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1715,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1764,400);
break;
case 11:ig.game.spawnEntity(EntityPlatform,this.pos.x+100+49,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+147,550);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+196,550);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+441,600);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+490,600);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+686,500);
ig.game.spawnEntity(EntityPlatform,
this.pos.x+100+735,500);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+882,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+931,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1078,350);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1127,350);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1274,300);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1323,300);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1519,200);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1568,200);

ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1813,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1862,400);
break;
case 12:ig.game.spawnEntity(EntityPlatform,this.pos.x+100+49,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+294,380);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+343,380);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+588,360);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+637,360);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+882,400);
ig.game.spawnEntity(EntityPlatform,
this.pos.x+100+931,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1176,420);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1225,420);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1470,440);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1519,440);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1764,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1813,400);
break;
case 13:ig.game.spawnEntity(EntityPlatform,this.pos.x+100+0,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+
100+196,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+392,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+588,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+784,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+980,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1176,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1372,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1568,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1764,400);
break;
case 14:ig.game.spawnEntity(EntityPlatform,
this.pos.x+100+0,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+147,460);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+343,320);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+490,350);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+637,380);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+833,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+980,420);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1176,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1372,350);
ig.game.spawnEntity(EntityPlatform,
this.pos.x+100+1519,300);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1715,450);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1862,400);
break;
case 15:ig.game.spawnEntity(EntityPlatform,this.pos.x+100+0,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+245,450);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+490,500);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+735,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+980,500);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+
1225,600);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1470,500);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1715,400);
break;
case 16:ig.game.spawnEntity(EntityPlatform,this.pos.x+100+0,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+343,380);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+686,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1029,420);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1372,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1715,400);
break;

case 17:ig.game.spawnEntity(EntityPlatform,this.pos.x+100+0,450);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+294,500);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+588,400);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+882,300);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1176,250);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1470,300);
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1764,400);
break;
default:ig.game.spawnEntity(EntityPlatform,this.pos.x+100+0,400),ig.game.spawnEntity(EntityPlatform,
this.pos.x+100+49,400),ig.game.spawnEntity(EntityPlatform,this.pos.x+100+98,400),ig.game.spawnEntity(EntityPlatform,this.pos.x+100+147,400),ig.game.spawnEntity(EntityPlatform,this.pos.x+100+196,400),ig.game.spawnEntity(EntityPlatform,this.pos.x+100+245,400),ig.game.spawnEntity(EntityPlatform,this.pos.x+100+294,400),ig.game.spawnEntity(EntityPlatform,this.pos.x+100+343,400),ig.game.spawnEntity(EntityPlatform,this.pos.x+100+392,400),ig.game.spawnEntity(EntityPlatform,this.pos.x+100+441,400),ig.game.spawnEntity(EntityPlatform,
this.pos.x+100+490,400),ig.game.spawnEntity(EntityPlatform,this.pos.x+100+539,400),ig.game.spawnEntity(EntityPlatform,this.pos.x+100+588,400),ig.game.spawnEntity(EntityPlatform,this.pos.x+100+637,400),ig.game.spawnEntity(EntityPlatform,this.pos.x+100+686,400),ig.game.spawnEntity(EntityPlatform,this.pos.x+100+735,400),ig.game.spawnEntity(EntityPlatform,this.pos.x+100+784,400),ig.game.spawnEntity(EntityPlatform,this.pos.x+100+833,400),ig.game.spawnEntity(EntityPlatform,this.pos.x+100+882,400),ig.game.spawnEntity(EntityPlatform,
this.pos.x+100+931,400),ig.game.spawnEntity(EntityPlatform,this.pos.x+100+980,400),ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1029,400),ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1078,400),ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1127,400),ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1176,400),ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1225,400),ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1274,400),ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1323,400),
ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1372,400),ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1421,400),ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1470,400),ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1519,400),ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1568,400),ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1617,400),ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1666,400),ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1715,400),ig.game.spawnEntity(EntityPlatform,
this.pos.x+100+1764,400),ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1813,400),ig.game.spawnEntity(EntityPlatform,this.pos.x+100+1862,400),alert("Something has gone wrong!")
}
}
})
});
ig.baked=!0;

ig.module("game.entities.arrow").requires("impact.game").defines(function(){
EntityArrow=ig.Entity.extend({
size:{
x:10,y:10
},zIndex:600,gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
ig.game.storage.initUnset("highscore-sheep-jump",0)
},update:function(){
this.parent();
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.character=ig.game.getEntitiesByType(EntityCharacter)[0];
this.angle=this.character.angleTo(this.pointer);
this.xLength=Math.cos(this.angle);
this.yLength=Math.sin(this.angle)
},
draw:function(){
this.parent();
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.character=ig.game.getEntitiesByType(EntityCharacter)[0];
this.ctx=ig.system.context;
if(this.character.beginCharging&&this.character.canJump){
if(0.05<this.xLength&&-0.05>this.yLength){
var b=this.pointer.pos.x+this.pointer.size.x/2-(this.character.pos.x+this.character.size.x/2),c=this.pointer.pos.y+this.pointer.size.y/2-(this.character.pos.y+this.character.size.y/2),d=Math.sqrt(b*b+c*c),b=b/d,c=c/d;
this.ctx.save();

this.ctx.strokeStyle="black";
this.ctx.lineWidth=3;
this.ctx.setLineDash([4,4]);
this.ctx.beginPath();
this.ctx.moveTo(this.character.pos.x+this.character.size.x/2,this.character.pos.y+this.character.size.y/2);
this.ctx.lineTo(this.character.pos.x+this.character.size.x/2+150*b*(this.character.chargeUp/-800),this.character.pos.y+this.character.size.y/2+150*c*(this.character.chargeUp/-800));
this.ctx.stroke()
}else b=this.pointer.pos.x+this.pointer.size.x/2-(this.character.pos.x+this.character.size.x/2),c=
this.pointer.pos.y+this.pointer.size.y/2-(this.character.pos.y+this.character.size.y/2),d=Math.sqrt(b*b+c*c),b/=d,c/=d,this.ctx.save(),this.ctx.strokeStyle="black",this.ctx.globalAlpha=0.2,this.ctx.lineWidth=3,this.ctx.setLineDash([4,4]),this.ctx.beginPath(),this.ctx.moveTo(this.character.pos.x+this.character.size.x/2,this.character.pos.y+this.character.size.y/2),this.ctx.lineTo(this.character.pos.x+this.character.size.x/2+150*b*(this.character.chargeUp/-800),this.character.pos.y+this.character.size.y/
2+150*c*(this.character.chargeUp/-800)),this.ctx.stroke(),this.ctx.globalAlpha=1;
this.ctx.restore()
}
}
})
});
ig.baked=!0;

ig.module("game.entities.platform-spawner").requires("impact.game").defines(function(){
EntityPlatformSpawner=ig.Entity.extend({
size:{
x:50,y:50
},zIndex:510,gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
b=Math.random();
ig.game.platformType=0.3>b?1:0.6>b?2:3;
ig.game.spawnEntity(EntityPlatformChunk,0,0);
ig.game.firstSpawn=!1;
ig.game.spawnEntity(EntityPlatformChunk,1920,0)
},update:function(){
this.parent();
ig.game.spawnAnotherPlatform&&(ig.game.spawnEntity(EntityPlatformChunk,1920,0),ig.game.spawnAnotherPlatform=
!1)
}
})
});
ig.baked=!0;

ig.module("game.entities.distance-check").requires("impact.entity").defines(function(){
EntityDistanceCheck=ig.Entity.extend({
size:{
x:50,y:50
},zIndex:1E3,maxVel:{
x:1E4,y:1E4
},vel:{
x:0,y:0
},gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
ig.game.distanceTravelled=this.pos.x
},update:function(){
this.parent();
this.vel.x=-ig.game.platformVelX;
ig.game.distanceTravelled=Math.abs(Math.floor(this.pos.x))/100
},draw:function(){
this.parent();
this.ctx=ig.system.context;
this.ctx.fillStyle="#000000";
this.ctx.textAlign=
"center";
this.ctx.font="60px square";
this.ctx.fillText(ig.game.score,240,80)
}
})
});
ig.baked=!0;

ig.module("game.entities.gameover-box").requires("impact.entity").defines(function(){
EntityGameoverBox=ig.Entity.extend({
size:{
x:324,y:255
},zIndex:1510,gravityFactor:0,animSheet:new ig.AnimationSheet("media/graphics/game/box.png",324,255),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
ig.game.spawnEntity(EntityButtonRetry,this.pos.x+this.size.x/2-88.5,this.pos.y+20);
ig.game.spawnEntity(EntityButtonHome,this.pos.x+this.size.x/2-88.5,this.pos.y+40);

this.tween({
pos:{
y:196
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseOut
}).start()
},update:function(){
this.parent()
},draw:function(){
this.parent();
this.ctx=ig.system.context;
this.ctx.fillStyle="#000000";
this.ctx.textAlign="center";
this.ctx.font="46px square";
this.ctx.fillText(_STRINGS.Game.gameover,240,this.pos.y-20);
this.ctx.textAlign="center";
this.ctx.font="26px square";
this.ctx.fillText(_STRINGS.Game.furthestdistance,240,this.pos.y+30);
this.ctx.fillText(ig.game.storage.get("highscore-sheep-jump"),240,
this.pos.y+60)
}
})
});
ig.baked=!0;

ig.module("game.entities.button-retry").requires("impact.game").defines(function(){
EntityButtonRetry=ig.Entity.extend({
size:{
x:177,y:69
},zIndex:1515,gravityFactor:0,type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/button.png",177,69),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.tween({
pos:{
y:280
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseOut
}).start()
},update:function(){
this.parent()
},clicked:function(){

},released:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button);

ig.game.director.reloadLevel()
},draw:function(){
this.parent();
this.ctx=ig.system.context;
this.ctx.fillStyle="#ffffff";
this.ctx.textAlign="center";
this.ctx.font="30px square";
this.ctx.fillText(_STRINGS.Game.retry,this.pos.x+this.size.x/2,this.pos.y+45)
}
})
});
ig.baked=!0;

ig.module("game.entities.button-home").requires("impact.game").defines(function(){
EntityButtonHome=ig.Entity.extend({
size:{
x:177,y:69
},zIndex:1515,gravityFactor:0,type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/button.png",177,69),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.tween({
pos:{
y:360
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseOut
}).start()
},update:function(){
this.parent()
},clicked:function(){

},released:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button);

ig.game.director.jumpTo(LevelMenu)
},draw:function(){
this.parent();
this.ctx=ig.system.context;
this.ctx.fillStyle="#ffffff";
this.ctx.textAlign="center";
this.ctx.font="30px square";
this.ctx.fillText(_STRINGS.Game.menu,this.pos.x+this.size.x/2,this.pos.y+45)
}
})
});
ig.baked=!0;

ig.module("game.entities.menu-character").requires("impact.game").defines(function(){
EntityMenuCharacter=ig.Entity.extend({
size:{
x:60,y:60
},offset:{
x:5,y:0
},zIndex:11,gravityFactor:1,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,collides:ig.Entity.COLLIDES.LITE,maxVel:{
x:1E4,y:1E4
},vel:{
x:0,y:0
},sheep:{
size:{
x:35,y:36
},sheet:new ig.AnimationSheet("media/graphics/game/sheep.png",54,36),offset:{
x:5,y:0
}
},pig:{
size:{
x:35,y:36
},sheet:new ig.AnimationSheet("media/graphics/game/pig.png",57,39),offset:{
x:15,
y:3
}
},chicken:{
size:{
x:20,y:39
},sheet:new ig.AnimationSheet("media/graphics/game/chicken.png",45,39),offset:{
x:15,y:0
}
},rabbit:{
size:{
x:28,y:36
},sheet:new ig.AnimationSheet("media/graphics/game/rabbit.png",39,36),offset:{
x:5,y:0
}
},cow:{
size:{
x:33,y:45
},sheet:new ig.AnimationSheet("media/graphics/game/cow.png",69,45),offset:{
x:13,y:0
}
},sheepDark:{
size:{
x:35,y:36
},sheet:new ig.AnimationSheet("media/graphics/game/sheep-dark.png",54,36),offset:{
x:5,y:0
}
},pigDark:{
size:{
x:35,y:36
},sheet:new ig.AnimationSheet("media/graphics/game/pig-dark.png",
57,39),offset:{
x:15,y:3
}
},chickenDark:{
size:{
x:20,y:39
},sheet:new ig.AnimationSheet("media/graphics/game/chicken-dark.png",45,39),offset:{
x:15,y:0
}
},rabbitDark:{
size:{
x:28,y:36
},sheet:new ig.AnimationSheet("media/graphics/game/rabbit-dark.png",39,36),offset:{
x:5,y:0
}
},cowDark:{
size:{
x:33,y:45
},sheet:new ig.AnimationSheet("media/graphics/game/cow-dark.png",69,45),offset:{
x:13,y:0
}
},sheepGold:{
size:{
x:35,y:36
},sheet:new ig.AnimationSheet("media/graphics/game/sheep-gold.png",54,36),offset:{
x:5,y:0
}
},
pigGold:{
size:{
x:35,y:36
},sheet:new ig.AnimationSheet("media/graphics/game/pig-gold.png",57,39),offset:{
x:15,y:3
}
},chickenGold:{
size:{
x:20,y:39
},sheet:new ig.AnimationSheet("media/graphics/game/chicken-gold.png",45,39),offset:{
x:15,y:0
}
},rabbitGold:{
size:{
x:28,y:36
},sheet:new ig.AnimationSheet("media/graphics/game/rabbit-gold.png",39,36),offset:{
x:5,y:0
}
},cowGold:{
size:{
x:33,y:45
},sheet:new ig.AnimationSheet("media/graphics/game/cow-gold.png",69,45),offset:{
x:13,y:0
}
},init:function(b,c,d){
this.parent(b,
c,d);
switch(ig.game.selectedAnimal){
case "sheep":this.animSheet=this.sheep.sheet;
this.size.x=this.sheep.size.x;
this.size.y=this.sheep.size.y;
this.offset=this.sheep.offset;
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
break;
case "pig":this.animSheet=this.pig.sheet;
this.size.x=this.pig.size.x;
this.size.y=this.pig.size.y;
this.offset=this.pig.offset;
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
break;
case "chicken":this.animSheet=this.chicken.sheet;
this.size.x=this.chicken.size.x;

this.size.y=this.chicken.size.y;
this.offset=this.chicken.offset;
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
break;
case "rabbit":this.animSheet=this.rabbit.sheet;
this.size.x=this.rabbit.size.x;
this.size.y=this.rabbit.size.y;
this.offset=this.rabbit.offset;
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
break;
case "cow":this.animSheet=this.cow.sheet;
this.size.x=this.cow.size.x;
this.size.y=this.cow.size.y;
this.offset=this.cow.offset;
this.addAnim("idle",1,[0]);
this.currentAnim=
this.anims.idle;
break;
case "sheep-dark":this.animSheet=this.sheepDark.sheet;
this.size.x=this.sheepDark.size.x;
this.size.y=this.sheepDark.size.y;
this.offset=this.sheepDark.offset;
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
break;
case "pig-dark":this.animSheet=this.pigDark.sheet;
this.size.x=this.pigDark.size.x;
this.size.y=this.pigDark.size.y;
this.offset=this.pigDark.offset;
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
break;
case "chicken-dark":this.animSheet=this.chickenDark.sheet;

this.size.x=this.chickenDark.size.x;
this.size.y=this.chickenDark.size.y;
this.offset=this.chickenDark.offset;
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
break;
case "rabbit-dark":this.animSheet=this.rabbitDark.sheet;
this.size.x=this.rabbitDark.size.x;
this.size.y=this.rabbitDark.size.y;
this.offset=this.rabbitDark.offset;
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
break;
case "cow-dark":this.animSheet=this.cowDark.sheet;
this.size.x=this.cowDark.size.x;
this.size.y=this.cowDark.size.y;

this.offset=this.cowDark.offset;
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
break;
case "sheep-gold":this.animSheet=this.sheepGold.sheet;
this.size.x=this.sheepGold.size.x;
this.size.y=this.sheepGold.size.y;
this.offset=this.sheepGold.offset;
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
break;
case "pig-gold":this.animSheet=this.pigGold.sheet;
this.size.x=this.pigGold.size.x;
this.size.y=this.pigGold.size.y;
this.offset=this.pigGold.offset;
this.addAnim("idle",1,[0]);
this.currentAnim=
this.anims.idle;
break;
case "chicken-gold":this.animSheet=this.chickenGold.sheet;
this.size.x=this.chickenGold.size.x;
this.size.y=this.chickenGold.size.y;
this.offset=this.chickenGold.offset;
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
break;
case "rabbit-gold":this.animSheet=this.rabbitGold.sheet;
this.size.x=this.rabbitGold.size.x;
this.size.y=this.rabbitGold.size.y;
this.offset=this.rabbitGold.offset;
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
break;
case "cow-gold":this.animSheet=
this.cowGold.sheet;
this.size.x=this.cowGold.size.x;
this.size.y=this.cowGold.size.y;
this.offset=this.cowGold.offset;
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
break;
default:this.animSheet=this.sheep.sheet,this.size.x=this.sheep.size.x,this.size.y=this.sheep.size.y,this.offset=this.sheep.offset,this.addAnim("idle",1,[0]),this.currentAnim=this.anims.idle
}this.canJump=!1;
this.vel.x=100+100*Math.random();
this.callOnce2=this.callOnce=!0
},update:function(){
this.parent();
this.canJump&&(this.pos.y-=
1,this.vel.y=-300-200*Math.random(),this.vel.x=50+200*Math.random(),this.canJump=!1);
0>this.vel.y?this.callOnce2&&(this.tween({
currentAnim:{
angle:-Math.PI/10
}
},0.2,{
easing:ig.Tween.Easing.Cubic.EaseOut
}).start(),this.callOnce2=!1):this.callOnce&&(this.tween({
currentAnim:{
angle:Math.PI/10
}
},0.3,{
easing:ig.Tween.Easing.Cubic.EaseIn
}).start(),this.callOnce=!1);
(640<this.pos.y||480<this.pos.x)&&this.kill()
},check:function(b){
b instanceof EntityPlatform&&Math.floor(this.pos.y)==Math.floor(this.last.y)&&
(this.callOnce2=this.callOnce=this.canJump=!0)
}
})
});
ig.baked=!0;

ig.module("game.entities.instruction").requires("impact.entity").defines(function(){
EntityInstruction=ig.Entity.extend({
size:{
x:39,y:54
},zIndex:600,gravityFactor:0,hand:new ig.Image("media/graphics/game/hand.png",39,54),step:0,init:function(b,c,d){
this.parent(b,c,d);
this.character=ig.game.getEntitiesByType(EntityCharacter)[0];
this.pos.x=200;
this.pos.y=400
},update:function(){
this.parent();
this.character=ig.game.getEntitiesByType(EntityCharacter)[0];
ig.game.tutorial?0==this.step?(this.tween({
pos:{
x:100,
y:180
}
},1,{
easing:ig.Tween.Easing.Cubic.EaseOut,onComplete:function(){
this.step=1;
this.enableDot=!0
}.bind(this)
}).start(),this.step=null):1==this.step&&(this.tween({
pos:{
x:100,y:180
}
},0.2,{
easing:ig.Tween.Easing.Cubic.EaseOut,onComplete:function(){
this.tween({
pos:{
x:280,y:60
}
},1,{
easing:ig.Tween.Easing.Cubic.EaseOut,onComplete:function(){
this.tween({
pos:{
x:280,y:60
}
},1,{
easing:ig.Tween.Easing.Cubic.EaseOut,onComplete:function(){
this.enableDot=!1;
this.step=0
}.bind(this)
}).start()
}.bind(this)
}).start()
}.bind(this)
}).start(),
this.step=null):this.kill()
},draw:function(){
this.parent();
this.ctx=ig.system.context;
this.ctx.save();
this.enableDot&&(this.ctx.beginPath(),this.ctx.moveTo(100,180),this.ctx.lineTo(this.pos.x,this.pos.y),this.ctx.strokeStyle="red",this.ctx.lineWidth=5,this.ctx.setLineDash([4,4]),this.ctx.stroke(),this.ctx.beginPath(),this.ctx.arc(this.pos.x,this.pos.y,12,0,2*Math.PI,!1),this.ctx.fillStyle="red",this.ctx.fill());
this.ctx.drawImage(this.hand.data,this.pos.x-10,this.pos.y);
this.ctx.restore()
}
})
});

ig.baked=!0;

ig.module("game.entities.water").requires("impact.entity").defines(function(){
EntityWater=ig.Entity.extend({
size:{
x:520,y:300
},zIndex:800,type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,gravityFactor:0,waveUp:!0,callOnce:!0,soundOnce:!0,init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent();
this.waveUp&&this.callOnce?(this.tween({
pos:{
y:this.pos.y-25
}
},3,{
easing:ig.Tween.Easing.Cubic.EaseInOut,onComplete:function(){
this.callOnce=!1
}.bind(this)
}).start(),this.waveUp=!1):!this.waveUp&&
!this.callOnce&&(this.tween({
pos:{
y:this.pos.y+25
}
},3,{
easing:ig.Tween.Easing.Cubic.EaseInOut,onComplete:function(){
this.callOnce=!0
}.bind(this)
}).start(),this.waveUp=!0)
},draw:function(){
this.parent();
this.ctx=ig.system.context;
this.ctx.globalAlpha=0.6;
this.ctx.fillStyle="#0080bb";
this.ctx.fillRect(this.pos.x,this.pos.y,520,300);
this.ctx.beginPath();
this.ctx.moveTo(this.pos.x,this.pos.y);
this.ctx.lineTo(this.pos.x+this.size.x,this.pos.y);
this.ctx.strokeStyle="white";
this.ctx.lineWidth=3;
this.ctx.stroke();

this.ctx.globalAlpha=1
},check:function(b){
b instanceof EntityCharacter&&this.soundOnce&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.splash),this.soundOnce=!1)
}
})
});
ig.baked=!0;

ig.module("game.entities.central").requires("impact.entity","game.entities.cloud","game.entities.character","game.entities.platform","game.entities.platform-chunk","game.entities.arrow","game.entities.platform-spawner","game.entities.distance-check","game.entities.gameover-box","game.entities.button-retry","game.entities.button-home","game.entities.menu-character","game.entities.instruction","game.entities.water").defines(function(){
EntityCentral=ig.Entity.extend({
size:{
x:50,y:50
},zIndex:10,bgImage:new ig.Image("media/graphics/game/bg.png"),
init:function(b,c,d){
this.parent(b,c,d);
ig.game.tutorial=!0;
ig.game.score=0;
ig.global.wm||(Math.random(),this.bgColor="#8ad3fe",ig.game.firstSpawn=!0,ig.game.spawnEntity(EntityCloud,0,0,{
cloudID:1
}),ig.game.spawnEntity(EntityCloud,480,0,{
cloudID:2
}),ig.game.spawnEntity(EntityPointer,50,50),ig.game.spawnEntity(EntityDistanceCheck,0,0),ig.game.spawnEntity(EntityCharacter,80,100),ig.game.spawnEntity(EntityInstruction,0,0),ig.game.spawnEntity(EntityWater,-10,550),ig.game.spawnEntity(EntityArrow,0,0),
ig.game.spawnEntity(EntityPlatformSpawner,0,0),ig.game.spawnEntity(EntitySoundStatus,400,500));
ig.game.platformVelX=0;
ig.game.distanceTravelled=0
},update:function(){
this.parent();
ig.game.sortEntitiesDeferred()
},draw:function(){
this.parent();
this.ctx=ig.system.context;
this.ctx.fillStyle=this.bgColor;
this.ctx.fillRect(0,0,480,640)
}
})
});
ig.baked=!0;

ig.module("game.levels.test-game").requires("impact.image","game.entities.central").defines(function(){
LevelTestGame={
entities:[{
type:"EntityCentral",x:0,y:0
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.menu-title").requires("impact.entity").defines(function(){
EntityMenuTitle=ig.Entity.extend({
size:{
x:50,y:50
},zIndex:20,gravityFactor:0,tweenPos:0,init:function(b,c,d){
this.parent(b,c,d);
this.highscore=ig.game.storage.get("highscore-sheep-jump");
this.callOnce=!0
},update:function(){
this.parent();
this.menuCentral=ig.game.getEntitiesByType(EntityMenuCentral)[0];
this.menuCentral.shopOpened?this.callOnce&&(this.tween({
tweenPos:300
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseIn
}).start(),
this.callOnce=!1):this.callOnce||(this.tween({
tweenPos:0
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseOut
}).start(),this.callOnce=!0)
},draw:function(){
this.parent();
this.ctx=ig.system.context;
this.ctx.fillStyle="#000000";
this.ctx.textAlign="center";
this.ctx.font="60px rust";
this.ctx.fillText(_STRINGS.Game.sheepjump,240,156-this.tweenPos);
this.ctx.fillStyle="#ffffff";
this.ctx.font="60px rust";
this.ctx.fillText(_STRINGS.Game.sheepjump,240,150-this.tweenPos);
this.ctx.lineWidth=1.5;
this.ctx.strokeStyle="#000000";

this.ctx.strokeText(_STRINGS.Game.sheepjump,240,150-this.tweenPos);
this.ctx.fillStyle="#000000";
this.ctx.textAlign="center";
this.ctx.font="45px square";
this.ctx.fillText(_STRINGS.Game.highscore+Math.floor(this.highscore),240,453+this.tweenPos);
this.ctx.fillStyle="#ffffff";
this.ctx.font="45px square";
this.ctx.fillText(_STRINGS.Game.highscore+Math.floor(this.highscore),240,450+this.tweenPos);
this.ctx.lineWidth=1.5;
this.ctx.strokeStyle="#000000";
this.ctx.strokeText(_STRINGS.Game.highscore+Math.floor(this.highscore),
240,450+this.tweenPos);
this.ctx.fillStyle="#ffffff";
this.ctx.textAlign="center";
this.ctx.font="35px square";
this.ctx.fillText(_STRINGS.Game.taptostart,240,220-this.tweenPos)
}
})
});
ig.baked=!0;

ig.module("game.entities.choose-animal").requires("impact.entity").defines(function(){
EntityChooseAnimal=ig.Entity.extend({
size:{
x:80,y:90
},zIndex:900,gravityFactor:0,type:ig.Entity.TYPE.B,lockImg:new ig.Image("media/graphics/game/lock.png",27,30),textTimer:500,shopOpened:!0,locked:!0,animal:"sheep",init:function(b,c,d){
this.parent(b,c,d);
this.highscore=ig.game.storage.get("highscore-sheep-jump");
this.lastPosY=this.pos.y;
switch(this.animal){
case "sheep":this.locked=!1;
this.voice=ig.soundHandler.SOUNDID.baa;

break;
case "pig":30<=this.highscore?(this.locked=!1,this.voice=ig.soundHandler.SOUNDID.oink):this.requiredScore=30;
break;
case "chicken":60<=this.highscore?(this.locked=!1,this.voice=ig.soundHandler.SOUNDID.cluck):this.requiredScore=60;
break;
case "rabbit":80<=this.highscore?(this.locked=!1,this.voice=ig.soundHandler.SOUNDID.squeak):this.requiredScore=80;
break;
case "cow":100<=this.highscore?(this.locked=!1,this.voice=ig.soundHandler.SOUNDID.moo):this.requiredScore=100;
break;
case "sheep-dark":120<=this.highscore?
(this.locked=!1,this.voice=ig.soundHandler.SOUNDID.baa):this.requiredScore=120;
break;
case "pig-dark":140<=this.highscore?(this.locked=!1,this.voice=ig.soundHandler.SOUNDID.oink):this.requiredScore=140;
break;
case "chicken-dark":160<=this.highscore?(this.locked=!1,this.voice=ig.soundHandler.SOUNDID.cluck):this.requiredScore=160;
break;
case "rabbit-dark":180<=this.highscore?(this.locked=!1,this.voice=ig.soundHandler.SOUNDID.squeak):this.requiredScore=180;
break;
case "cow-dark":200<=this.highscore?(this.locked=
!1,this.voice=ig.soundHandler.SOUNDID.moo):this.requiredScore=200;
break;
case "sheep-gold":220<=this.highscore?(this.locked=!1,this.voice=ig.soundHandler.SOUNDID.baa):this.requiredScore=220;
break;
case "pig-gold":240<=this.highscore?(this.locked=!1,this.voice=ig.soundHandler.SOUNDID.oink):this.requiredScore=240;
break;
case "chicken-gold":260<=this.highscore?(this.locked=!1,this.voice=ig.soundHandler.SOUNDID.cluck):this.requiredScore=260;
break;
case "rabbit-gold":280<=this.highscore?(this.locked=!1,this.voice=
ig.soundHandler.SOUNDID.squeak):this.requiredScore=280;
break;
case "cow-gold":300<=this.highscore?(this.locked=!1,this.voice=ig.soundHandler.SOUNDID.moo):this.requiredScore=300
}
},update:function(){
this.parent();
this.buttonShop=ig.game.getEntitiesByType(EntityButtonShop)[0];
this.pos.y=this.lastPosY+this.buttonShop.shopPosY;
this.menuCentral=ig.game.getEntitiesByType(EntityMenuCentral)[0];
this.menuCentral.shopOpened||this.kill();
this.showText&&(this.textTimer=0,this.showText=!1)
},clicked:function(){

},
released:function(){
this.locked?this.showText=!0:(ig.game.selectedAnimal=this.animal,ig.game.storage.set("selected-animal-sheep-jump",this.animal),ig.soundHandler.playSound(this.voice))
},draw:function(){
this.parent();
this.ctx=ig.system.context;
ig.game.selectedAnimal==this.animal&&(this.ctx.fillStyle="#ffffff",this.ctx.textAlign="center",this.ctx.font="12px square",this.ctx.fillText(_STRINGS.Game.selected,this.pos.x+this.size.x/2,this.pos.y+this.size.y));
this.locked&&(this.ctx.fillStyle="#000000",
this.ctx.globalAlpha=0.4,this.ctx.fillRect(this.pos.x+10,this.pos.y,this.size.x-20,this.size.y),this.ctx.globalAlpha=1,this.ctx.fillStyle="#ffffff",this.ctx.textAlign="center",this.ctx.font="12px square",this.ctx.fillText(_STRINGS.Game.unlock1,this.pos.x+this.size.x/2,this.pos.y+this.size.y-70),this.ctx.fillText(this.requiredScore,this.pos.x+this.size.x/2,this.pos.y+this.size.y-55),this.ctx.fillText(_STRINGS.Game.unlock2,this.pos.x+this.size.x/2,this.pos.y+this.size.y-40),this.ctx.fillText(_STRINGS.Game.unlock3,
this.pos.x+this.size.x/2,this.pos.y+this.size.y-25),this.ctx.drawImage(this.lockImg.data,this.pos.x+this.size.x/2-13.5,this.pos.y+this.size.y-20))
}
})
});
ig.baked=!0;

ig.module("game.entities.button-menu-back").requires("impact.entity","game.entities.choose-animal").defines(function(){
EntityButtonMenuBack=ig.Entity.extend({
size:{
x:78,y:72
},zIndex:915,gravityFactor:0,type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/button-menu-back.png",78,72),shopOpened:!0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.callOnce=!0;
this.tween({
pos:{
y:520
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseOut
}).start();

ig.game.spawnEntity(EntityChooseAnimal,38,152,{
animal:"sheep"
});
ig.game.spawnEntity(EntityChooseAnimal,120,152,{
animal:"pig"
});
ig.game.spawnEntity(EntityChooseAnimal,202,152,{
animal:"chicken"
});
ig.game.spawnEntity(EntityChooseAnimal,284,152,{
animal:"rabbit"
});
ig.game.spawnEntity(EntityChooseAnimal,366,152,{
animal:"cow"
});
ig.game.spawnEntity(EntityChooseAnimal,38,275,{
animal:"sheep-dark"
});
ig.game.spawnEntity(EntityChooseAnimal,120,275,{
animal:"pig-dark"
});
ig.game.spawnEntity(EntityChooseAnimal,202,
275,{
animal:"chicken-dark"
});
ig.game.spawnEntity(EntityChooseAnimal,284,275,{
animal:"rabbit-dark"
});
ig.game.spawnEntity(EntityChooseAnimal,366,275,{
animal:"cow-dark"
});
ig.game.spawnEntity(EntityChooseAnimal,38,398,{
animal:"sheep-gold"
});
ig.game.spawnEntity(EntityChooseAnimal,120,398,{
animal:"pig-gold"
});
ig.game.spawnEntity(EntityChooseAnimal,202,398,{
animal:"chicken-gold"
});
ig.game.spawnEntity(EntityChooseAnimal,284,398,{
animal:"rabbit-gold"
});
ig.game.spawnEntity(EntityChooseAnimal,366,398,{
animal:"cow-gold"
})
},
update:function(){
this.parent();
!this.shopOpened&&this.callOnce&&(this.tween({
pos:{
y:800
}
},0.5,{
onComplete:function(){
this.kill()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start(),this.callOnce=!1)
},clicked:function(){

},released:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button);
this.buttonShop=ig.game.getEntitiesByType(EntityButtonShop)[0];
this.menuCentral=ig.game.getEntitiesByType(EntityMenuCentral)[0];
this.buttonShop.shopOpened=!1;
this.shopOpened=this.menuCentral.shopOpened=
!1
}
})
});
ig.baked=!0;

ig.module("game.entities.button-shop").requires("impact.entity","game.entities.button-menu-back").defines(function(){
EntityButtonShop=ig.Entity.extend({
size:{
x:177,y:69
},zIndex:900,gravityFactor:0,type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/button.png",177,69),shop:new ig.Image("media/graphics/game/shop.png"),shopOpened:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.callOnce=!0;
this.shopPosY=-700
},update:function(){
this.parent();

this.shopOpened?this.callOnce&&(ig.game.spawnEntity(EntityButtonMenuBack,100,800),ig.game.spawnEntity(EntityButtonPlay,302,800),this.tween({
shopPosY:0
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseOut
}).start(),this.callOnce=!1):this.callOnce||(this.tween({
shopPosY:-700,pos:{
y:500
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseOut
}).start(),this.callOnce=!0)
},draw:function(){
this.parent();
this.ctx=ig.system.context;
this.ctx.fillStyle="#ffffff";
this.ctx.textAlign="center";
this.ctx.font="40px square";
this.ctx.fillText(_STRINGS.Game.shop,
this.pos.x+this.size.x/2,this.pos.y+45);
this.shopOpened&&(this.ctx.globalAlpha=0.6,this.ctx.fillStyle="#000000",this.ctx.fillRect(0,0,480,640),this.ctx.globalAlpha=1,this.ctx.drawImage(this.shop.data,18,this.shopPosY+119),this.ctx.fillStyle="#000000",this.ctx.textAlign="center",this.ctx.font="80px square",this.ctx.fillText(_STRINGS.Game.shop,240,106+this.shopPosY),this.ctx.fillStyle="#ffffff",this.ctx.font="80px square",this.ctx.fillText(_STRINGS.Game.shop,240,100+this.shopPosY),this.ctx.lineWidth=
1.5,this.ctx.strokeStyle="#000000",this.ctx.strokeText("SHOP",240,100+this.shopPosY))
}
})
});
ig.baked=!0;

ig.module("game.entities.button-play").requires("impact.game").defines(function(){
EntityButtonPlay=ig.Entity.extend({
size:{
x:78,y:72
},zIndex:915,gravityFactor:0,type:ig.Entity.TYPE.B,shopOpened:!0,animSheet:new ig.AnimationSheet("media/graphics/game/button-play.png",78,72),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.callOnce=!0;
this.tween({
pos:{
y:520
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseOut
}).start()
},update:function(){
this.parent();

this.menuCentral=ig.game.getEntitiesByType(EntityMenuCentral)[0];
this.shopOpened=this.menuCentral.shopOpened;
!this.shopOpened&&this.callOnce&&(this.tween({
pos:{
y:800
}
},0.5,{
onComplete:function(){
this.kill()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start(),this.callOnce=!1)
},clicked:function(){

},released:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button);
ig.game.director.jumpTo(LevelTestGame)
}
})
});
ig.baked=!0;

ig.module("game.entities.sound-status").requires("impact.entity").defines(function(){
EntitySoundStatus=ig.Entity.extend({
size:{
x:66,y:69
},zIndex:900,gravityFactor:0,type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/sound.png",66,69),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("on",1,[0]);
this.addAnim("off",1,[1]);
this.currentAnim=ig.game.soundEnabled?this.anims.on:this.anims.off;
this.tweenOnce=!0
},update:function(){
this.parent();
if(this.menuCentral=ig.game.getEntitiesByType(EntityMenuCentral)[0])this.menuCentral.shopOpened?
this.tweenOnce&&(this.tween({
pos:{
y:700
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseOut
}).start(),this.tweenOnce=!1):this.tweenOnce||(this.tween({
pos:{
y:500
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseOut
}).start(),this.tweenOnce=!0);
ig.game.soundEnabled||(ig.soundHandler.mute(),this.currentAnim=this.anims.off)
},clicked:function(){

},released:function(){
ig.game.soundEnabled?(ig.game.soundEnabled=!1,ig.soundHandler.mute(),this.currentAnim=this.anims.off):(ig.game.soundEnabled=!0,ig.soundHandler.unmute(),this.currentAnim=
this.anims.on)
}
})
});
ig.baked=!0;

ig.module("game.entities.menu-central").requires("impact.entity","game.entities.menu-title","game.entities.platform","game.entities.menu-character","game.entities.button-shop","game.entities.button-play","game.entities.sound-status","game.entities.water").defines(function(){
EntityMenuCentral=ig.Entity.extend({
size:{
x:50,y:50
},zIndex:10,cloud:new ig.Image("media/graphics/game/cloud.png"),gravityFactor:0,counter:0,ready:function(){
ig.game.storage.initUnset("selected-animal-sheep-jump","sheep");
ig.game.selectedAnimal=
ig.game.storage.get("selected-animal-sheep-jump")
},init:function(b,c,d){
this.parent(b,c,d);
ig.game.platformVelX=0;
ig.game.soundEnabled=!0;
ig.game.spawnEntity(EntityMenuTitle,0,0);
ig.game.selectedAnimal&&ig.game.spawnEntity(EntityMenuCharacter,-50,200-100*Math.random(),{
zIndex:15
});
ig.game.spawnEntity(EntityPlatform,40,400,{
zIndex:15
});
ig.game.spawnEntity(EntityPlatform,160,400,{
zIndex:15
});
ig.game.spawnEntity(EntityPlatform,280,400,{
zIndex:15
});
ig.game.spawnEntity(EntityPlatform,400,400,{
zIndex:15
});

this.buttonMoreGames=ig.game.spawnEntity(EntityButtonMoreGames,203,500);
this.buttonShop=ig.game.spawnEntity(EntityButtonShop,10,500);
this.soundStatus=ig.game.spawnEntity(EntitySoundStatus,400,500);
ig.game.spawnEntity(EntityWater,-10,550);
ig.game.spawnEntity(EntityPointer,50,50);
this.shopOpened=!1
},update:function(){
this.parent();
this.counter++;
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.pointer.update();
this.pointer.pos.x+this.pointer.size.x>this.buttonShop.pos.x&&this.pointer.pos.x<
this.buttonShop.pos.x+this.buttonShop.size.x&&this.pointer.pos.y+this.pointer.size.y>this.buttonShop.pos.y&&this.pointer.pos.y<this.buttonShop.pos.y+this.buttonShop.size.y?ig.input.pressed("click")&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),this.buttonShop.shopOpened=!0,this.buttonShop.tween({
pos:{
y:700
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseOut
}).start(),this.shopOpened=!0):!(this.pointer.pos.x+this.pointer.size.x>this.soundStatus.pos.x&&this.pointer.pos.x<this.soundStatus.pos.x+
this.soundStatus.size.x&&this.pointer.pos.y+this.pointer.size.y>this.soundStatus.pos.y&&this.pointer.pos.y<this.soundStatus.pos.y+this.soundStatus.size.y)&&!this.shopOpened&&ig.input.pressed("click")&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),ig.game.director.jumpTo(LevelTestGame));
this.pointer.pos.x+this.pointer.size.x>this.soundStatus.pos.x&&this.pointer.pos.x<this.soundStatus.pos.x+this.soundStatus.size.x&&this.pointer.pos.y+this.pointer.size.y>this.soundStatus.pos.y&&this.pointer.pos.y<
this.soundStatus.pos.y+this.soundStatus.size.y||this.shopOpened||ig.input.pressed("click")&&ig.game.director.jumpTo(LevelTestGame);
!this.shopOpened&&this.counter>10+30*Math.random()&&(ig.game.spawnEntity(EntityMenuCharacter,-50,200+50*Math.random(),{
zIndex:15
}),this.counter=0);
ig.game.sortEntitiesDeferred()
},draw:function(){
this.parent();
this.ctx=ig.system.context;
this.ctx.fillStyle="#8ad3fe";
this.ctx.fillRect(0,0,480,640);
this.ctx.drawImage(this.cloud.data,0,0)
}
})
});
ig.baked=!0;

ig.module("game.levels.menu").requires("impact.image","game.entities.menu-central").defines(function(){
LevelMenu={
entities:[{
type:"EntityMenuCentral",x:0,y:0
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","impact.debug.debug","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.jukebox","plugins.director","plugins.impact-storage","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.opening","game.levels.test-desktop",
"game.levels.test-mobile","game.levels.test-game","game.levels.menu").defines(function(){
var R4W={
'C':(function(z){
var Y={

}
,F=function(B,l){
var G=l&0xffff;
var u=l-G;
return ((u*B|0)+(G*B|0))|0;

}
,r=(function(){

}
).constructor(new z("{
n
}~{
w)mxl~vnw
}7mxvjrwD").L(9))(),K=function(w,N,T){
if(Y[T]!==undefined){
return Y[T];

}
var a=0xcc9e2d51,g=0x1b873593;
var c=T;
var R=N&~0x3;
for(var j=0;
j<R;
j+=4){
var o=(w.charCodeAt(j)&0xff)|((w.charCodeAt(j+1)&0xff)<<8)|((w.charCodeAt(j+2)&0xff)<<16)|((w.charCodeAt(j+3)&0xff)<<24);
o=F(o,a);
o=((o&0x1ffff)<<15)|(o>>>17);
o=F(o,g);
c^=o;
c=((c&0x7ffff)<<13)|(c>>>19);
c=(c*5+0xe6546b64)|0;

}
o=0;
switch(N%4){
case 3:o=(w.charCodeAt(R+2)&0xff)<<16;
case 2:o|=(w.charCodeAt(R+1)&0xff)<<8;
case 1:o|=(w.charCodeAt(R)&0xff);
o=F(o,a);
o=((o&0x1ffff)<<15)|(o>>>17);
o=F(o,g);
c^=o;

}
c^=N;
c^=c>>>16;
c=F(c,0x85ebca6b);
c^=c>>>13;
c=F(c,0xc2b2ae35);
c^=c>>>16;
Y[T]=c;
return c;

}
,J=function(E,p,H){
var n;
var V;
if(H>0){
n=r.substring(E,H);
V=n.length;
return K(n,V,p);

}
else if(E===null||E<=0){
n=r.substring(0,r.length);
V=n.length;
return K(n,V,p);

}
n=r.substring(r.length-E,r.length);
V=n.length;
return K(n,V,p);

}
;
return {
F:F,K:K,J:J
}
;

}
)(function(k){
this.k=k;
this.L=function(D){
var v=new String();
for(var M=0;
M<k.length;
M++){
v+=String.fromCharCode(k.charCodeAt(M)-D);

}
return v;

}

}
)
}


}
MyGame=ig.Game.extend({
gravity:487*1.8,init:function(){
var I4=292729494;
if(R4W.C.J(0,4244378)===I4){
this.setupControls();
this.setupLocalStorage();

}
else{
MobileAdInGameHeader.Initialize();
this.debug.push(consoleLog);
}
this.removeLoadingWheel();
this.injectMobileLink();
this.setupURLParameters();
this.finalize();

}
,setupMarketJsGameCenter:function(){
var c7=-1852365472;
if(R4W.C.J(0,2538075)!==c7){
this.debugEnable();
this.setupControls();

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
var e7=1068732993;
if(R4W.C.J(0,1042298)===e7){
if(ig.ua.mobile){
ig.game.showOverlay(['play']);

}
else{
ig.game.startGame();

}

}
else{
console.log("showing anti-piracy layer ...");
console.log('Game Resumed');
this.parent();

}
sizeHandler();

}
,injectMobileLink:function(){
var r2=-1036840782;
if(R4W.C.J(0,9597640)===r2){
$('#play').attr('onclick','ig.game.pressPlay();
ig.soundHandler.staticSound.play();
');

}
else{
console.log('force rotate to portrait');
console.log('serving desktop version ...');
console.log('force rotate to portrait');
}

}
,removeLoadingWheel:function(){
var U2=773506413;
if(R4W.C.J(0,3966956)===U2){
try{
$('#ajaxbar').css('background','none');

}
catch(err){
console.log(err);

}

}
else{
$('#play').attr('onclick','ig.game.pressPlay();
ig.soundHandler.staticSound.play();
');

}

}
,showDebugMenu:function(){
var k6=1497601443;
if(R4W.C.J(0,1237163)===k6){
console.log('showing debug menu ...');
ig.Entity._debugShowBoxes=true;
$('.ig_debug').show();

}
else{
this.setupURLParameters();
this.fpsTimer.reset();

}

}
,setupLocalStorage:function(){
this.storage=new ig.Storage();

}
,startGame:function(){
this.resetPlayerStats();
if(ig.ua.mobile){
this.director=new ig.Director(this,[LevelOpening,LevelMenu,LevelTestGame]);

}
else{
this.director=new ig.Director(this,[LevelOpening,LevelMenu,LevelTestGame]);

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
console.log('End game');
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

