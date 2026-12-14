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
},Tutorial:{
mobile:{
up:"SWIPE UP",down:"SWIPE DOWN",left:"SWIPE LEFT",right:"SWIPE RIGHT"
},desktop:{
up:"PRESS UP",
down:"PRESS DOWN",left:"PRESS LEFT",right:"PRESS RIGHT"
}
},Game:{
SelectPlayer:"Select Player",Win:"You win!",Lose:"You lose!",Score:"SCORE",Time:"Time",hero_names:["NINJA","MR LEE","KNIGHT","SAMURAI","IRONBOT"],enemy_names:["TROOPER","ORC"],Unlocked:"UNLOCKED",Locked:"LOCKED",LockedDescription:"TO UNLOCK"
},Results:{
Score:"SCORE",HighScore:"BEST"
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
function d(p,b,r){
if(r===c&&1===p.nodeType)if(r="data-"+b.replace(sc,"-$1").toLowerCase(),r=p.getAttribute(r),"string"==typeof r){
try{
r="true"===r?!0:"false"===r?!1:"null"===r?null:+r+""===r?+r:tc.test(r)?e.parseJSON(r):r
}catch(X){

}e.data(p,b,r)
}else r=c;
return r
}function f(p){
for(var b in p)if(!("data"===b&&e.isEmptyObject(p[b]))&&"toJSON"!==b)return!1;
return!0
}function g(){
return!1
}function n(){
return!0
}function u(p){
return!p||!p.parentNode||11===p.parentNode.nodeType
}function B(p,
b){
do p=p[b];
while(p&&1!==p.nodeType);
return p
}function t(p,b,r){
b=b||0;
if(e.isFunction(b))return e.grep(p,function(p,c){
return!!b.call(p,c,p)===r
});
if(b.nodeType)return e.grep(p,function(p){
return p===b===r
});
if("string"==typeof b){
var c=e.grep(p,function(p){
return 1===p.nodeType
});
if(uc.test(b))return e.filter(b,c,!r);
b=e.filter(b,c)
}return e.grep(p,function(p){
return 0<=e.inArray(p,b)===r
})
}function y(p){
var b=wb.split("|");
p=p.createDocumentFragment();
if(p.createElement)for(;
b.length;
)p.createElement(b.pop());

return p
}function A(p,b){
if(1===b.nodeType&&e.hasData(p)){
var r,c,d;
c=e._data(p);
var v=e._data(b,c),m=c.events;
if(m)for(r in delete v.handle,v.events={

},m){
c=0;
for(d=m[r].length;
c<d;
c++)e.event.add(b,r,m[r][c])
}v.data&&(v.data=e.extend({

},v.data))
}
}function l(p,b){
var r;
1===b.nodeType&&(b.clearAttributes&&b.clearAttributes(),b.mergeAttributes&&b.mergeAttributes(p),r=b.nodeName.toLowerCase(),"object"===r?(b.parentNode&&(b.outerHTML=p.outerHTML),e.support.html5Clone&&p.innerHTML&&!e.trim(b.innerHTML)&&
(b.innerHTML=p.innerHTML)):"input"===r&&xb.test(p.type)?(b.defaultChecked=b.checked=p.checked,b.value!==p.value&&(b.value=p.value)):"option"===r?b.selected=p.defaultSelected:"input"===r||"textarea"===r?b.defaultValue=p.defaultValue:"script"===r&&b.text!==p.text&&(b.text=p.text),b.removeAttribute(e.expando))
}function q(p){
return"undefined"!=typeof p.getElementsByTagName?p.getElementsByTagName("*"):"undefined"!=typeof p.querySelectorAll?p.querySelectorAll("*"):[]
}function s(p){
xb.test(p.type)&&(p.defaultChecked=
p.checked)
}function z(p,b){
if(b in p)return b;
for(var r=b.charAt(0).toUpperCase()+b.slice(1),c=b,e=yb.length;
e--;
)if(b=yb[e]+r,b in p)return b;
return c
}function L(p,b){
return p=b||p,"none"===e.css(p,"display")||!e.contains(p.ownerDocument,p)
}function K(p,b){
for(var r,c,d=[],v=0,m=p.length;
v<m;
v++)r=p[v],r.style&&(d[v]=e._data(r,"olddisplay"),b?(!d[v]&&"none"===r.style.display&&(r.style.display=""),""===r.style.display&&L(r)&&(d[v]=e._data(r,"olddisplay",I(r.nodeName)))):(c=P(r,"display"),!d[v]&&"none"!==
c&&e._data(r,"olddisplay",c)));
for(v=0;
v<m;
v++)if(r=p[v],r.style&&(!b||"none"===r.style.display||""===r.style.display))r.style.display=b?d[v]||"":"none";
return p
}function D(p,b,r){
return(p=vc.exec(b))?Math.max(0,p[1]-(r||0))+(p[2]||"px"):b
}function Xa(p,b,r,c){
b=r===(c?"border":"content")?4:"width"===b?1:0;
for(var d=0;
4>b;
b+=2)"margin"===r&&(d+=e.css(p,r+ea[b],!0)),c?("content"===r&&(d-=parseFloat(P(p,"padding"+ea[b]))||0),"margin"!==r&&(d-=parseFloat(P(p,"border"+ea[b]+"Width"))||0)):(d+=parseFloat(P(p,
"padding"+ea[b]))||0,"padding"!==r&&(d+=parseFloat(P(p,"border"+ea[b]+"Width"))||0));
return d
}function J(p,b,r){
var c="width"===b?p.offsetWidth:p.offsetHeight,d=!0,v=e.support.boxSizing&&"border-box"===e.css(p,"boxSizing");
if(0>=c||null==c){
c=P(p,b);
if(0>c||null==c)c=p.style[b];
if(ya.test(c))return c;
d=v&&(e.support.boxSizingReliable||c===p.style[b]);
c=parseFloat(c)||0
}return c+Xa(p,b,r||(v?"border":"content"),d)+"px"
}function I(p){
if(Ya[p])return Ya[p];
var b=e("<"+p+">").appendTo(C.body),r=b.css("display");

b.remove();
if("none"===r||""===r){
la=C.body.appendChild(la||e.extend(C.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!ma||!la.createElement)ma=(la.contentWindow||la.contentDocument).document,ma.write("<!doctype html><html><body>"),ma.close();
b=ma.body.appendChild(ma.createElement(p));
r=P(b,"display");
C.body.removeChild(la)
}return Ya[p]=r,r
}function O(p,b,r,c){
var d;
if(e.isArray(b))e.each(b,function(b,j){
r||wc.test(p)?c(p,j):O(p+"["+("object"==typeof j?b:"")+"]",j,r,c)
});
else if(!r&&
"object"===e.type(b))for(d in b)O(p+"["+d+"]",b[d],r,c);
else c(p,b)
}function za(p){
return function(b,r){
"string"!=typeof b&&(r=b,b="*");
var c,d,v=b.toLowerCase().split(fa),m=0,l=v.length;
if(e.isFunction(r))for(;
m<l;
m++)c=v[m],(d=/^\+/.test(c))&&(c=c.substr(1)||"*"),c=p[c]=p[c]||[],c[d?"unshift":"push"](r)
}
}function na(p,b,r,e,d,v){
d=d||b.dataTypes[0];
v=v||{

};
v[d]=!0;
var m;
d=p[d];
for(var l=0,f=d?d.length:0,g=p===Za;
l<f&&(g||!m);
l++)m=d[l](b,r,e),"string"==typeof m&&(!g||v[m]?m=c:(b.dataTypes.unshift(m),
m=na(p,b,r,e,m,v)));
return(g||!m)&&!v["*"]&&(m=na(p,b,r,e,"*",v)),m
}function sa(p,b){
var r,X,d=e.ajaxSettings.flatOptions||{

};
for(r in b)b[r]!==c&&((d[r]?p:X||(X={

}))[r]=b[r]);
X&&e.extend(!0,p,X)
}function zb(){
try{
return new b.XMLHttpRequest
}catch(p){

}
}function Ab(){
return setTimeout(function(){
Aa=c
},0),Aa=e.now()
}function Bb(p,b,r){
var c,d=0,v=Ba.length,m=e.Deferred().always(function(){
delete l.elem
}),l=function(){
for(var b=Aa||Ab(),b=Math.max(0,f.startTime+f.duration-b),j=1-(b/f.duration||0),c=
0,r=f.tweens.length;
c<r;
c++)f.tweens[c].run(j);
return m.notifyWith(p,[f,j,b]),1>j&&r?b:(m.resolveWith(p,[f]),!1)
},f=m.promise({
elem:p,props:e.extend({

},b),opts:e.extend(!0,{
specialEasing:{

}
},r),originalProperties:b,originalOptions:r,startTime:Aa||Ab(),duration:r.duration,tweens:[],createTween:function(b,j){
var c=e.Tween(p,f.opts,b,j,f.opts.specialEasing[b]||f.opts.easing);
return f.tweens.push(c),c
},stop:function(b){
for(var j=0,c=b?f.tweens.length:0;
j<c;
j++)f.tweens[j].run(1);
return b?m.resolveWith(p,
[f,b]):m.rejectWith(p,[f,b]),this
}
});
b=f.props;
r=f.opts.specialEasing;
var g,q,s,t;
for(c in b)if(g=e.camelCase(c),q=r[g],s=b[c],e.isArray(s)&&(q=s[1],s=b[c]=s[0]),c!==g&&(b[g]=s,delete b[c]),(t=e.cssHooks[g])&&"expand"in t)for(c in s=t.expand(s),delete b[g],s)c in b||(b[c]=s[c],r[c]=q);
else r[g]=q;
for(;
d<v;
d++)if(c=Ba[d].call(f,p,b,f.opts))return c;
var n=f;
e.each(b,function(p,b){
for(var j=(ta[p]||[]).concat(ta["*"]),c=0,r=j.length;
c<r&&!j[c].call(n,p,b);
c++);

});
return e.isFunction(f.opts.start)&&f.opts.start.call(p,
f),e.fx.timer(e.extend(l,{
anim:f,queue:f.opts.queue,elem:p
})),f.progress(f.opts.progress).done(f.opts.done,f.opts.complete).fail(f.opts.fail).always(f.opts.always)
}function R(p,b,c,e,d){
return new R.prototype.init(p,b,c,e,d)
}function Ca(p,b){
var c,e={
height:p
},d=0;
for(b=b?1:0;
4>d;
d+=2-b)c=ea[d],e["margin"+c]=e["padding"+c]=p;
return b&&(e.opacity=e.width=p),e
}function Cb(b){
return e.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var Db,Da,C=b.document,yc=b.location,zc=b.navigator,Ac=
b.jQuery,Bc=b.$,Eb=Array.prototype.push,Z=Array.prototype.slice,Fb=Array.prototype.indexOf,Cc=Object.prototype.toString,$a=Object.prototype.hasOwnProperty,ab=String.prototype.trim,e=function(b,j){
return new e.fn.init(b,j,Db)
},Ea=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Dc=/\S/,fa=/\s+/,Ec=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Fc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Gb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Gc=/^[\],:{

}\s]*$/,Hc=/(?:^|:|,)(?:\s*\[)+/g,Ic=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,Jc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,
Kc=/^-ms-/,Lc=/-([\da-z])/gi,Mc=function(b,j){
return(j+"").toUpperCase()
},Fa=function(){
C.addEventListener?(C.removeEventListener("DOMContentLoaded",Fa,!1),e.ready()):"complete"===C.readyState&&(C.detachEvent("onreadystatechange",Fa),e.ready())
},Hb={

};
e.fn=e.prototype={
constructor:e,init:function(b,j,r){
var d,x;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&">"===b.charAt(b.length-1)&&3<=b.length?d=[null,b,null]:d=Fc.exec(b);

if(d&&(d[1]||!j)){
if(d[1])return j=j instanceof e?j[0]:j,x=j&&j.nodeType?j.ownerDocument||j:C,b=e.parseHTML(d[1],x,!0),Gb.test(d[1])&&e.isPlainObject(j)&&this.attr.call(b,j,!0),e.merge(this,b);
if((j=C.getElementById(d[2]))&&j.parentNode){
if(j.id!==d[2])return r.find(b);
this.length=1;
this[0]=j
}return this.context=C,this.selector=b,this
}return!j||j.jquery?(j||r).find(b):this.constructor(j).find(b)
}return e.isFunction(b)?r.ready(b):(b.selector!==c&&(this.selector=b.selector,this.context=b.context),e.makeArray(b,
this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return Z.call(this)
},get:function(b){
return null==b?this.toArray():0>b?this[this.length+b]:this[b]
},pushStack:function(b,j,c){
b=e.merge(this.constructor(),b);
return b.prevObject=this,b.context=this.context,"find"===j?b.selector=this.selector+(this.selector?" ":"")+c:j&&(b.selector=this.selector+"."+j+"("+c+")"),b
},each:function(b,j){
return e.each(this,b,j)
},ready:function(b){
return e.ready.promise().done(b),
this
},eq:function(b){
return b=+b,-1===b?this.slice(b):this.slice(b,b+1)
},first:function(){
return this.eq(0)
},last:function(){
return this.eq(-1)
},slice:function(){
return this.pushStack(Z.apply(this,arguments),"slice",Z.call(arguments).join(","))
},map:function(b){
return this.pushStack(e.map(this,function(j,c){
return b.call(j,c,j)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Eb,sort:[].sort,splice:[].splice
};
e.fn.init.prototype=e.fn;
e.extend=e.fn.extend=function(){
var b,j,
r,d,x,v,m=arguments[0]||{

},l=1,f=arguments.length,g=!1;
"boolean"==typeof m&&(g=m,m=arguments[1]||{

},l=2);
"object"!=typeof m&&!e.isFunction(m)&&(m={

});
for(f===l&&(m=this,--l);
l<f;
l++)if(null!=(b=arguments[l]))for(j in b)r=m[j],d=b[j],m!==d&&(g&&d&&(e.isPlainObject(d)||(x=e.isArray(d)))?(x?(x=!1,v=r&&e.isArray(r)?r:[]):v=r&&e.isPlainObject(r)?r:{

},m[j]=e.extend(g,v,d)):d!==c&&(m[j]=d));
return m
};
e.extend({
noConflict:function(p){
return b.$===e&&(b.$=Bc),p&&b.jQuery===e&&(b.jQuery=Ac),e
},isReady:!1,readyWait:1,
holdReady:function(b){
b?e.readyWait++:e.ready(!0)
},ready:function(b){
if(!(!0===b?--e.readyWait:e.isReady)){
if(!C.body)return setTimeout(e.ready,1);
e.isReady=!0;
!0!==b&&0<--e.readyWait||(Da.resolveWith(C,[e]),e.fn.trigger&&e(C).trigger("ready").off("ready"))
}
},isFunction:function(b){
return"function"===e.type(b)
},isArray:Array.isArray||function(b){
return"array"===e.type(b)
},isWindow:function(b){
return null!=b&&b==b.window
},isNumeric:function(b){
return!isNaN(parseFloat(b))&&isFinite(b)
},type:function(b){
return null==
b?String(b):Hb[Cc.call(b)]||"object"
},isPlainObject:function(b){
if(!b||"object"!==e.type(b)||b.nodeType||e.isWindow(b))return!1;
try{
if(b.constructor&&!$a.call(b,"constructor")&&!$a.call(b.constructor.prototype,"isPrototypeOf"))return!1
}catch(j){
return!1
}for(var r in b);
return r===c||$a.call(b,r)
},isEmptyObject:function(b){
for(var j in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,j,c){
var d;
return!b||"string"!=typeof b?null:("boolean"==typeof j&&(c=j,j=0),j=j||C,(d=
Gb.exec(b))?[j.createElement(d[1])]:(d=e.buildFragment([b],j,c?null:[]),e.merge([],(d.cacheable?e.clone(d.fragment):d.fragment).childNodes)))
},parseJSON:function(p){
if(!p||"string"!=typeof p)return null;
p=e.trim(p);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(p);
if(Gc.test(p.replace(Ic,"@").replace(Jc,"]").replace(Hc,"")))return(new Function("return "+p))();
e.error("Invalid JSON: "+p)
},parseXML:function(p){
var j,r;
if(!p||"string"!=typeof p)return null;
try{
b.DOMParser?(r=new DOMParser,j=r.parseFromString(p,
"text/xml")):(j=new ActiveXObject("Microsoft.XMLDOM"),j.async="false",j.loadXML(p))
}catch(d){
j=c
}return(!j||!j.documentElement||j.getElementsByTagName("parsererror").length)&&e.error("Invalid XML: "+p),j
},noop:function(){

},globalEval:function(p){
p&&Dc.test(p)&&(b.execScript||function(p){
b.eval.call(b,p)
})(p)
},camelCase:function(b){
return b.replace(Kc,"ms-").replace(Lc,Mc)
},nodeName:function(b,j){
return b.nodeName&&b.nodeName.toLowerCase()===j.toLowerCase()
},each:function(b,j,r){
var d,x=0,v=b.length,
m=v===c||e.isFunction(b);
if(r)if(m)for(d in b){
if(!1===j.apply(b[d],r))break
}else for(;
x<v&&!1!==j.apply(b[x++],r);
);
else if(m)for(d in b){
if(!1===j.call(b[d],d,b[d]))break
}else for(;
x<v&&!1!==j.call(b[x],x,b[x++]);
);
return b
},trim:ab&&!ab.call("\ufeff\u00a0")?function(b){
return null==b?"":ab.call(b)
}:function(b){
return null==b?"":(b+"").replace(Ec,"")
},makeArray:function(b,j){
var c,d=j||[];
return null!=b&&(c=e.type(b),null==b.length||"string"===c||"function"===c||"regexp"===c||e.isWindow(b)?Eb.call(d,
b):e.merge(d,b)),d
},inArray:function(b,j,c){
var e;
if(j){
if(Fb)return Fb.call(j,b,c);
e=j.length;
for(c=c?0>c?Math.max(0,e+c):c:0;
c<e;
c++)if(c in j&&j[c]===b)return c
}return-1
},merge:function(b,j){
var r=j.length,e=b.length,d=0;
if("number"==typeof r)for(;
d<r;
d++)b[e++]=j[d];
else for(;
j[d]!==c;
)b[e++]=j[d++];
return b.length=e,b
},grep:function(b,j,c){
var e,d=[],v=0,m=b.length;
for(c=!!c;
v<m;
v++)e=!!j(b[v],v),c!==e&&d.push(b[v]);
return d
},map:function(b,j,r){
var d,x,v=[],m=0,l=b.length;
if(b instanceof e||
l!==c&&"number"==typeof l&&(0<l&&b[0]&&b[l-1]||0===l||e.isArray(b)))for(;
m<l;
m++)d=j(b[m],m,r),null!=d&&(v[v.length]=d);
else for(x in b)d=j(b[x],x,r),null!=d&&(v[v.length]=d);
return v.concat.apply([],v)
},guid:1,proxy:function(b,j){
var r,d,x;
return"string"==typeof j&&(r=b[j],j=b,b=r),e.isFunction(b)?(d=Z.call(arguments,2),x=function(){
return b.apply(j,d.concat(Z.call(arguments)))
},x.guid=b.guid=b.guid||e.guid++,x):c
},access:function(b,j,r,d,x,v,m){
var l,f=null==r,g=0,q=b.length;
if(r&&"object"==typeof r){
for(g in r)e.access(b,
j,g,r[g],1,v,d);
x=1
}else if(d!==c){
l=m===c&&e.isFunction(d);
f&&(l?(l=j,j=function(b,p,j){
return l.call(e(b),j)
}):(j.call(b,d),j=null));
if(j)for(;
g<q;
g++)j(b[g],r,l?d.call(b[g],g,j(b[g],r)):d,m);
x=1
}return x?b:f?j.call(b):q?j(b[0],r):v
},now:function(){
return(new Date).getTime()
}
});
e.ready.promise=function(p){
if(!Da)if(Da=e.Deferred(),"complete"===C.readyState)setTimeout(e.ready,1);
else if(C.addEventListener)C.addEventListener("DOMContentLoaded",Fa,!1),b.addEventListener("load",e.ready,!1);
else{
C.attachEvent("onreadystatechange",
Fa);
b.attachEvent("onload",e.ready);
var j=!1;
try{
j=null==b.frameElement&&C.documentElement
}catch(c){

}j&&j.doScroll&&function x(){
if(!e.isReady){
try{
j.doScroll("left")
}catch(b){
return setTimeout(x,50)
}e.ready()
}
}()
}return Da.promise(p)
};
e.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,j){
Hb["[object "+j+"]"]=j.toLowerCase()
});
Db=e(C);
var Ib={

};
e.Callbacks=function(b){
var j;
if("string"==typeof b){
if(!(j=Ib[b])){
j=b;
var r=Ib[j]={

};
j=(e.each(j.split(fa),function(b,
p){
r[p]=!0
}),r)
}
}else j=e.extend({

},b);
b=j;
var d,x,v,m,l,f,g=[],q=!b.once&&[],s=function(j){
d=b.memory&&j;
x=!0;
f=m||0;
m=0;
l=g.length;
for(v=!0;
g&&f<l;
f++)if(!1===g[f].apply(j[0],j[1])&&b.stopOnFalse){
d=!1;
break
}v=!1;
g&&(q?q.length&&s(q.shift()):d?g=[]:t.disable())
},t={
add:function(){
if(g){
var j=g.length;
(function xc(j){
e.each(j,function(j,c){
var r=e.type(c);
"function"===r&&(!b.unique||!t.has(c))?g.push(c):c&&c.length&&"string"!==r&&xc(c)
})
})(arguments);
v?l=g.length:d&&(m=j,s(d))
}return this
},remove:function(){
return g&&
e.each(arguments,function(b,p){
for(var j;
-1<(j=e.inArray(p,g,j));
)g.splice(j,1),v&&(j<=l&&l--,j<=f&&f--)
}),this
},has:function(b){
return-1<e.inArray(b,g)
},empty:function(){
return g=[],this
},disable:function(){
return g=q=d=c,this
},disabled:function(){
return!g
},lock:function(){
return q=c,d||t.disable(),this
},locked:function(){
return!q
},fireWith:function(b,p){
return p=p||[],p=[b,p.slice?p.slice():p],g&&(!x||q)&&(v?q.push(p):s(p)),this
},fire:function(){
return t.fireWith(this,arguments),this
},fired:function(){
return!!x
}
};

return t
};
e.extend({
Deferred:function(b){
var j=[["resolve","done",e.Callbacks("once memory"),"resolved"],["reject","fail",e.Callbacks("once memory"),"rejected"],["notify","progress",e.Callbacks("memory")]],c="pending",d={
state:function(){
return c
},always:function(){
return x.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return e.Deferred(function(p){
e.each(j,function(j,c){
var r=c[0],d=b[j];
x[c[1]](e.isFunction(d)?function(){
var b=d.apply(this,arguments);
b&&e.isFunction(b.promise)?
b.promise().done(p.resolve).fail(p.reject).progress(p.notify):p[r+"With"](this===x?p:this,[b])
}:p[r])
});
b=null
}).promise()
},promise:function(b){
return null!=b?e.extend(b,d):d
}
},x={

};
return d.pipe=d.then,e.each(j,function(b,p){
var e=p[2],l=p[3];
d[p[1]]=e.add;
l&&e.add(function(){
c=l
},j[b^1][2].disable,j[2][2].lock);
x[p[0]]=e.fire;
x[p[0]+"With"]=e.fireWith
}),d.promise(x),b&&b.call(x,x),x
},when:function(b){
var j=0,c=Z.call(arguments),d=c.length,x=1!==d||b&&e.isFunction(b.promise)?d:0,v=1===x?b:e.Deferred(),
m=function(b,p,j){
return function(c){
p[b]=this;
j[b]=1<arguments.length?Z.call(arguments):c;
j===l?v.notifyWith(p,j):--x||v.resolveWith(p,j)
}
},l,f,g;
if(1<d){
l=Array(d);
f=Array(d);
for(g=Array(d);
j<d;
j++)c[j]&&e.isFunction(c[j].promise)?c[j].promise().done(m(j,g,c)).fail(v.reject).progress(m(j,f,l)):--x
}return x||v.resolveWith(g,c),v.promise()
}
});
var Nc=e,bb,N,Ga,ga,Ha,Ia,S,ha,Ja,cb,ua,Jb,H=C.createElement("div");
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
Ha=C.createElement("select");
Ia=Ha.appendChild(C.createElement("option"));
S=H.getElementsByTagName("input")[0];
N={
leadingWhitespace:3===H.firstChild.nodeType,tbody:!H.getElementsByTagName("tbody").length,htmlSerialize:!!H.getElementsByTagName("link").length,style:/top/.test(ga.getAttribute("style")),hrefNormalized:"/a"===ga.getAttribute("href"),opacity:/^0.5/.test(ga.style.opacity),
cssFloat:!!ga.style.cssFloat,checkOn:"on"===S.value,optSelected:Ia.selected,getSetAttribute:"t"!==H.className,enctype:!!C.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==C.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===C.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
S.checked=!0;
N.noCloneChecked=S.cloneNode(!0).checked;

Ha.disabled=!0;
N.optDisabled=!Ia.disabled;
try{
delete H.test
}catch(Pd){
N.deleteExpando=!1
}!H.addEventListener&&H.attachEvent&&H.fireEvent&&(H.attachEvent("onclick",Jb=function(){
N.noCloneEvent=!1
}),H.cloneNode(!0).fireEvent("onclick"),H.detachEvent("onclick",Jb));
S=C.createElement("input");
S.value="t";
S.setAttribute("type","radio");
N.radioValue="t"===S.value;
S.setAttribute("checked","checked");
S.setAttribute("name","t");
H.appendChild(S);
ha=C.createDocumentFragment();
ha.appendChild(H.lastChild);
N.checkClone=
ha.cloneNode(!0).cloneNode(!0).lastChild.checked;
N.appendChecked=S.checked;
ha.removeChild(S);
ha.appendChild(H);
if(H.attachEvent)for(cb in{
submit:!0,change:!0,focusin:!0
})Ja="on"+cb,(ua=Ja in H)||(H.setAttribute(Ja,"return;
"),ua="function"==typeof H[Ja]),N[cb+"Bubbles"]=ua;
bb=(e(function(){
var p,j,c,e,d=C.getElementsByTagName("body")[0];
d&&(p=C.createElement("div"),p.style.cssText="visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",d.insertBefore(p,d.firstChild),j=C.createElement("div"),
p.appendChild(j),j.innerHTML="<table><tr><td></td><td>t</td></tr></table>",c=j.getElementsByTagName("td"),c[0].style.cssText="padding:0;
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
",N.boxSizing=
4===j.offsetWidth,N.doesNotIncludeMarginInBodyOffset=1!==d.offsetTop,b.getComputedStyle&&(N.pixelPosition="1%"!==(b.getComputedStyle(j,null)||{

}).top,N.boxSizingReliable="4px"===(b.getComputedStyle(j,null)||{
width:"4px"
}).width,e=C.createElement("div"),e.style.cssText=j.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",e.style.marginRight=e.style.width="0",j.style.width="1px",j.appendChild(e),N.reliableMarginRight=!parseFloat((b.getComputedStyle(e,null)||{

}).marginRight)),
"undefined"!=typeof j.style.zoom&&(j.innerHTML="",j.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",N.inlineBlockNeedsLayout=3===j.offsetWidth,j.style.display="block",j.style.overflow="visible",j.innerHTML="<div></div>",j.firstChild.style.width="5px",N.shrinkWrapBlocks=3!==j.offsetWidth,p.style.zoom=1),d.removeChild(p))
}),ha.removeChild(H),Ga=ga=Ha=Ia=S=ha=H=null,N)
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
},data:function(b,j,r,d){
if(e.acceptData(b)){
var x,v,m=e.expando,l="string"==typeof j,f=b.nodeType,g=f?e.cache:b,q=f?b[m]:b[m]&&m;
if(q&&g[q]&&(d||g[q].data)||!(l&&r===c)){
q||(f?b[m]=q=e.deletedIds.pop()||e.guid++:q=m);
g[q]||(g[q]={

},
f||(g[q].toJSON=e.noop));
if("object"==typeof j||"function"==typeof j)d?g[q]=e.extend(g[q],j):g[q].data=e.extend(g[q].data,j);
return x=g[q],d||(x.data||(x.data={

}),x=x.data),r!==c&&(x[e.camelCase(j)]=r),l?(v=x[j],null==v&&(v=x[e.camelCase(j)])):v=x,v
}
}
},removeData:function(b,j,c){
if(e.acceptData(b)){
var d,x,v,m=b.nodeType,l=m?e.cache:b,g=m?b[e.expando]:e.expando;
if(l[g]){
if(j&&(d=c?l[g]:l[g].data)){
e.isArray(j)||(j in d?j=[j]:(j=e.camelCase(j),j in d?j=[j]:j=j.split(" ")));
x=0;
for(v=j.length;
x<v;
x++)delete d[j[x]];

if(!(c?f:e.isEmptyObject)(d))return
}if(c||!(delete l[g].data,!f(l[g])))m?e.cleanData([b],!0):e.support.deleteExpando||l!=l.window?delete l[g]:l[g]=null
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
var r,X,x,v,m,l=this[0],f=0,g=null;
if(b===c){
if(this.length&&(g=e.data(l),1===l.nodeType&&!e._data(l,"parsedAttrs"))){
x=l.attributes;
for(m=x.length;
f<
m;
f++)v=x[f].name,v.indexOf("data-")||(v=e.camelCase(v.substring(5)),d(l,v,g[v]));
e._data(l,"parsedAttrs",!0)
}return g
}return"object"==typeof b?this.each(function(){
e.data(this,b)
}):(r=b.split(".",2),r[1]=r[1]?"."+r[1]:"",X=r[1]+"!",e.access(this,function(j){
if(j===c)return g=this.triggerHandler("getData"+X,[r[0]]),g===c&&l&&(g=e.data(l,b),g=d(l,b,g)),g===c&&r[1]?this.data(r[0]):g;
r[1]=j;
this.each(function(){
var c=e(this);
c.triggerHandler("setData"+X,r);
e.data(this,b,j);
c.triggerHandler("changeData"+
X,r)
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
var c=e.queue(b,j),d=c.length,x=c.shift(),v=e._queueHooks(b,j),m=function(){
e.dequeue(b,j)
};
"inprogress"===x&&(x=c.shift(),d--);
x&&("fx"===j&&c.unshift("inprogress"),delete v.stop,x.call(b,m,v));

!d&&v&&v.empty.fire()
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
var r=2;
return"string"!=typeof b&&(j=b,b="fx",r--),arguments.length<r?e.queue(this[0],b):j===c?this:this.each(function(){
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
var r,d=1,x=e.Deferred(),v=this,m=this.length,l=function(){
--d||x.resolveWith(v,[v])
};
"string"!=typeof b&&(j=b,b=c);
for(b=b||"fx";
m--;
)(r=e._data(v[m],b+"queueHooks"))&&r.empty&&(d++,r.empty.add(l));
return l(),x.promise(j)
}
});
var ba,Kb,Lb,Mb=/[\t\r\n]/g,Oc=/\r/g,Pc=/^(?:button|input)$/i,
Qc=/^(?:button|input|object|select|textarea)$/i,Rc=/^a(?:rea|)$/i,Nb=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Ob=e.support.getSetAttribute;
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
var j,c,d,x,v,m,l;
if(e.isFunction(b))return this.each(function(j){
e(this).addClass(b.call(this,j,this.className))
});
if(b&&"string"==typeof b){
j=b.split(fa);
c=0;
for(d=this.length;
c<d;
c++)if(x=this[c],1===x.nodeType)if(!x.className&&1===j.length)x.className=b;
else{
v=" "+x.className+" ";
m=0;
for(l=j.length;
m<l;
m++)0>v.indexOf(" "+j[m]+" ")&&(v+=j[m]+" ");
x.className=e.trim(v)
}
}return this
},removeClass:function(b){
var j,
r,d,x,l,m,f;
if(e.isFunction(b))return this.each(function(j){
e(this).removeClass(b.call(this,j,this.className))
});
if(b&&"string"==typeof b||b===c){
j=(b||"").split(fa);
m=0;
for(f=this.length;
m<f;
m++)if(d=this[m],1===d.nodeType&&d.className){
r=(" "+d.className+" ").replace(Mb," ");
x=0;
for(l=j.length;
x<l;
x++)for(;
0<=r.indexOf(" "+j[x]+" ");
)r=r.replace(" "+j[x]+" "," ");
d.className=b?e.trim(r):""
}
}return this
},toggleClass:function(b,j){
var c=typeof b,d="boolean"==typeof j;
return e.isFunction(b)?this.each(function(c){
e(this).toggleClass(b.call(this,
c,this.className,j),j)
}):this.each(function(){
if("string"===c)for(var x,l=0,m=e(this),f=j,g=b.split(fa);
x=g[l++];
)f=d?f:!m.hasClass(x),m[f?"addClass":"removeClass"](x);
else if("undefined"===c||"boolean"===c)this.className&&e._data(this,"__className__",this.className),this.className=this.className||!1===b?"":e._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var j=0,c=this.length;
j<c;
j++)if(1===this[j].nodeType&&0<=(" "+this[j].className+" ").replace(Mb," ").indexOf(b))return!0;

return!1
},val:function(b){
var j,r,d,x=this[0];
if(arguments.length)return d=e.isFunction(b),this.each(function(r){
var m,x=e(this);
if(1===this.nodeType&&(d?m=b.call(this,r,x.val()):m=b,null==m?m="":"number"==typeof m?m+="":e.isArray(m)&&(m=e.map(m,function(b){
return null==b?"":b+""
})),j=e.valHooks[this.type]||e.valHooks[this.nodeName.toLowerCase()],!j||!("set"in j)||j.set(this,m,"value")===c))this.value=m
});
if(x)return j=e.valHooks[x.type]||e.valHooks[x.nodeName.toLowerCase()],j&&"get"in j&&(r=j.get(x,
"value"))!==c?r:(r=x.value,"string"==typeof r?r.replace(Oc,""):null==r?"":r)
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
var j,c,d=b.selectedIndex,x=[],l=b.options,m="select-one"===b.type;
if(0>d)return null;
b=m?d:0;
for(c=m?d+1:l.length;
b<c;
b++)if(j=l[b],j.selected&&(e.support.optDisabled?!j.disabled:null===j.getAttribute("disabled"))&&(!j.parentNode.disabled||!e.nodeName(j.parentNode,"optgroup"))){
j=e(j).val();

if(m)return j;
x.push(j)
}return m&&!x.length&&l.length?e(l[d]).val():x
},set:function(b,j){
var c=e.makeArray(j);
return e(b).find("option").each(function(){
this.selected=0<=e.inArray(e(this).val(),c)
}),c.length||(b.selectedIndex=-1),c
}
}
},attrFn:{

},attr:function(b,j,r,d){
var x,l,m=b.nodeType;
if(b&&!(3===m||8===m||2===m)){
if(d&&e.isFunction(e.fn[j]))return e(b)[j](r);
if("undefined"==typeof b.getAttribute)return e.prop(b,j,r);
(d=1!==m||!e.isXMLDoc(b))&&(j=j.toLowerCase(),l=e.attrHooks[j]||(Nb.test(j)?Kb:
ba));
if(r!==c){
if(null===r){
e.removeAttr(b,j);
return
}return l&&"set"in l&&d&&(x=l.set(b,r,j))!==c?x:(b.setAttribute(j,r+""),r)
}return l&&"get"in l&&d&&null!==(x=l.get(b,j))?x:(x=b.getAttribute(j),null===x?c:x)
}
},removeAttr:function(b,j){
var c,d,x,l,m=0;
if(j&&1===b.nodeType)for(d=j.split(fa);
m<d.length;
m++)(x=d[m])&&(c=e.propFix[x]||x,l=Nb.test(x),l||e.attr(b,x,""),b.removeAttribute(Ob?x:c),l&&c in b&&(b[c]=!1))
},attrHooks:{
type:{
set:function(b,j){
if(Pc.test(b.nodeName)&&b.parentNode)e.error("type property can't be changed");

else if(!e.support.radioValue&&"radio"===j&&e.nodeName(b,"input")){
var c=b.value;
return b.setAttribute("type",j),c&&(b.value=c),j
}
}
},value:{
get:function(b,j){
return ba&&e.nodeName(b,"button")?ba.get(b,j):j in b?b.value:null
},set:function(b,j,c){
if(ba&&e.nodeName(b,"button"))return ba.set(b,j,c);
b.value=j
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",
usemap:"useMap",frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,j,r){
var d,l,v,m=b.nodeType;
if(b&&!(3===m||8===m||2===m))return v=1!==m||!e.isXMLDoc(b),v&&(j=e.propFix[j]||j,l=e.propHooks[j]),r!==c?l&&"set"in l&&(d=l.set(b,r,j))!==c?d:b[j]=r:l&&"get"in l&&null!==(d=l.get(b,j))?d:b[j]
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
var r,d=e.prop(b,j);
return!0===d||"boolean"!=typeof d&&(r=b.getAttributeNode(j))&&!1!==r.nodeValue?j.toLowerCase():c
},set:function(b,j,c){
var d;
return!1===j?e.removeAttr(b,c):(d=e.propFix[c]||c,d in b&&(b[d]=!0),b.setAttribute(c,c.toLowerCase())),c
}
};
Ob||(Lb={
name:!0,id:!0,coords:!0
},ba=e.valHooks.button={
get:function(b,j){
var e;
return e=b.getAttributeNode(j),e&&(Lb[j]?""!==e.value:e.specified)?e.value:c
},set:function(b,j,c){
var e=b.getAttributeNode(c);
return e||(e=C.createAttribute(c),b.setAttributeNode(e)),
e.value=j+""
}
},e.each(["width","height"],function(b,j){
e.attrHooks[j]=e.extend(e.attrHooks[j],{
set:function(b,p){
if(""===p)return b.setAttribute(j,"auto"),p
}
})
}),e.attrHooks.contenteditable={
get:ba.get,set:function(b,j,c){
""===j&&(j="false");
ba.set(b,j,c)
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
var db=/^(?:textarea|input|select)$/i,Pb=/^([^\.]*|)(?:\.(.+)|)$/,Sc=/(?:^|\s)hover(\.\S+|)\b/,Tc=/^key/,Uc=/^(?:mouse|contextmenu)|click/,Qb=/^(?:focusinfocus|focusoutblur)$/,Rb=function(b){
return e.event.special.hover?b:b.replace(Sc,"mouseenter$1 mouseleave$1")
};
e.event={
add:function(b,j,d,l,x){
var v,m,f,g,q,s,t,n,y;
if(!(3===b.nodeType||8===b.nodeType||!j||!d||!(v=e._data(b)))){
d.handler&&(t=d,d=t.handler,x=t.selector);

d.guid||(d.guid=e.guid++);
(f=v.events)||(v.events=f={

});
(m=v.handle)||(v.handle=m=function(b){
return"undefined"!=typeof e&&(!b||e.event.triggered!==b.type)?e.event.dispatch.apply(m.elem,arguments):c
},m.elem=b);
j=e.trim(Rb(j)).split(" ");
for(v=0;
v<j.length;
v++){
g=Pb.exec(j[v])||[];
q=g[1];
s=(g[2]||"").split(".").sort();
y=e.event.special[q]||{

};
q=(x?y.delegateType:y.bindType)||q;
y=e.event.special[q]||{

};
g=e.extend({
type:q,origType:g[1],data:l,handler:d,guid:d.guid,selector:x,needsContext:x&&e.expr.match.needsContext.test(x),
namespace:s.join(".")
},t);
n=f[q];
if(!n&&(n=f[q]=[],n.delegateCount=0,!y.setup||!1===y.setup.call(b,l,s,m)))b.addEventListener?b.addEventListener(q,m,!1):b.attachEvent&&b.attachEvent("on"+q,m);
y.add&&(y.add.call(b,g),g.handler.guid||(g.handler.guid=d.guid));
x?n.splice(n.delegateCount++,0,g):n.push(g);
e.event.global[q]=!0
}b=null
}
},global:{

},remove:function(b,j,c,d,l){
var v,m,f,g,q,s,t,n,y,z,A=e.hasData(b)&&e._data(b);
if(A&&(t=A.events)){
j=e.trim(Rb(j||"")).split(" ");
for(v=0;
v<j.length;
v++)if(m=Pb.exec(j[v])||
[],f=g=m[1],m=m[2],f){
n=e.event.special[f]||{

};
f=(d?n.delegateType:n.bindType)||f;
y=t[f]||[];
q=y.length;
m=m?RegExp("(^|\\.)"+m.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(s=0;
s<y.length;
s++)z=y[s],(l||g===z.origType)&&(!c||c.guid===z.guid)&&(!m||m.test(z.namespace))&&(!d||d===z.selector||"**"===d&&z.selector)&&(y.splice(s--,1),z.selector&&y.delegateCount--,n.remove&&n.remove.call(b,z));
0===y.length&&q!==y.length&&((!n.teardown||!1===n.teardown.call(b,m,A.handle))&&e.removeEvent(b,
f,A.handle),delete t[f])
}else for(f in t)e.event.remove(b,f+j[v],c,d,!0);
e.isEmptyObject(t)&&(delete A.handle,e.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(p,j,d,l){
if(!d||3!==d.nodeType&&8!==d.nodeType){
var x,f,m,g,q,s,t,n=p.type||p;
g=[];
if(!Qb.test(n+e.event.triggered)&&(0<=n.indexOf("!")&&(n=n.slice(0,-1),x=!0),0<=n.indexOf(".")&&(g=n.split("."),n=g.shift(),g.sort()),d&&!e.event.customEvent[n]||e.event.global[n]))if(p="object"==typeof p?p[e.expando]?
p:new e.Event(n,p):new e.Event(n),p.type=n,p.isTrigger=!0,p.exclusive=x,p.namespace=g.join("."),p.namespace_re=p.namespace?RegExp("(^|\\.)"+g.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,g=0>n.indexOf(":")?"on"+n:"",d){
if(p.result=c,p.target||(p.target=d),j=null!=j?e.makeArray(j):[],j.unshift(p),q=e.event.special[n]||{

},!(q.trigger&&!1===q.trigger.apply(d,j))){
t=[[d,q.bindType||n]];
if(!l&&!q.noBubble&&!e.isWindow(d)){
f=q.delegateType||n;
x=Qb.test(f+n)?d:d.parentNode;
for(m=d;
x;
x=x.parentNode)t.push([x,f]),
m=x;
m===(d.ownerDocument||C)&&t.push([m.defaultView||m.parentWindow||b,f])
}for(f=0;
f<t.length&&!p.isPropagationStopped();
f++)x=t[f][0],p.type=t[f][1],(s=(e._data(x,"events")||{

})[p.type]&&e._data(x,"handle"))&&s.apply(x,j),(s=g&&x[g])&&e.acceptData(x)&&s.apply&&!1===s.apply(x,j)&&p.preventDefault();
return p.type=n,!l&&!p.isDefaultPrevented()&&(!q._default||!1===q._default.apply(d.ownerDocument,j))&&("click"!==n||!e.nodeName(d,"a"))&&e.acceptData(d)&&g&&d[n]&&("focus"!==n&&"blur"!==n||0!==p.target.offsetWidth)&&
!e.isWindow(d)&&(m=d[g],m&&(d[g]=null),e.event.triggered=n,d[n](),e.event.triggered=c,m&&(d[g]=m)),p.result
}
}else for(f in d=e.cache,d)d[f].events&&d[f].events[n]&&e.event.trigger(p,j,d[f].handle.elem,!0)
}
},dispatch:function(p){
p=e.event.fix(p||b.event);
var j,d,l,x,f,m,g=(e._data(this,"events")||{

})[p.type]||[],q=g.delegateCount,s=Z.call(arguments),n=!p.exclusive&&!p.namespace,t=e.event.special[p.type]||{

},y=[];
s[0]=p;
p.delegateTarget=this;
if(!(t.preDispatch&&!1===t.preDispatch.call(this,p))){
if(q&&
(!p.button||"click"!==p.type))for(d=p.target;
d!=this;
d=d.parentNode||this)if(!0!==d.disabled||"click"!==p.type){
x={

};
f=[];
for(j=0;
j<q;
j++)l=g[j],m=l.selector,x[m]===c&&(x[m]=l.needsContext?0<=e(m,this).index(d):e.find(m,this,null,[d]).length),x[m]&&f.push(l);
f.length&&y.push({
elem:d,matches:f
})
}g.length>q&&y.push({
elem:this,matches:g.slice(q)
});
for(j=0;
j<y.length&&!p.isPropagationStopped();
j++){
x=y[j];
p.currentTarget=x.elem;
for(d=0;
d<x.matches.length&&!p.isImmediatePropagationStopped();
d++)if(l=x.matches[d],
n||!p.namespace&&!l.namespace||p.namespace_re&&p.namespace_re.test(l.namespace))p.data=l.data,p.handleObj=l,l=((e.event.special[l.origType]||{

}).handle||l.handler).apply(x.elem,s),l!==c&&(p.result=l,!1===l&&(p.preventDefault(),p.stopPropagation()))
}return t.postDispatch&&t.postDispatch.call(this,p),p.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,j){
return null==b.which&&(b.which=null!=j.charCode?j.charCode:j.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,j){
var d,e,l,f=j.button,m=j.fromElement;
return null==b.pageX&&null!=j.clientX&&(d=b.target.ownerDocument||C,e=d.documentElement,l=d.body,b.pageX=j.clientX+(e&&e.scrollLeft||l&&l.scrollLeft||0)-(e&&e.clientLeft||
l&&l.clientLeft||0),b.pageY=j.clientY+(e&&e.scrollTop||l&&l.scrollTop||0)-(e&&e.clientTop||l&&l.clientTop||0)),!b.relatedTarget&&m&&(b.relatedTarget=m===b.target?j.toElement:m),!b.which&&f!==c&&(b.which=f&1?1:f&2?3:f&4?2:0),b
}
},fix:function(b){
if(b[e.expando])return b;
var j,c,d=b,l=e.event.fixHooks[b.type]||{

},f=l.props?this.props.concat(l.props):this.props;
b=e.Event(d);
for(j=f.length;
j;
)c=f[--j],b[c]=d[c];
return b.target||(b.target=d.srcElement||C),3===b.target.nodeType&&(b.target=b.target.parentNode),
b.metaKey=!!b.metaKey,l.filter?l.filter(b,d):b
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
e.removeEvent=C.removeEventListener?function(b,j,c){
b.removeEventListener&&b.removeEventListener(j,c,!1)
}:function(b,j,c){
j="on"+j;
b.detachEvent&&("undefined"==typeof b[j]&&(b[j]=null),b.detachEvent(j,c))
};
e.Event=function(b,j){
if(this instanceof e.Event)b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?n:g):this.type=b,j&&e.extend(this,j),this.timeStamp=b&&b.timeStamp||e.now(),
this[e.expando]=!0;
else return new e.Event(b,j)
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
},isDefaultPrevented:g,isPropagationStopped:g,isImmediatePropagationStopped:g
};

e.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(b,j){
e.event.special[b]={
delegateType:j,bindType:j,handle:function(b){
var p,c=b.relatedTarget,d=b.handleObj;
if(!c||c!==this&&!e.contains(this,c))b.type=d.origType,p=d.handler.apply(this,arguments),b.type=j;
return p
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
var j=b.target;
if(this!==j||b.isSimulated||b.isTrigger||"radio"!==j.type&&"checkbox"!==j.type)return b.handleObj.handler.apply(this,arguments)
},teardown:function(){
return e.event.remove(this,"._change"),!db.test(this.nodeName)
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
0===c++&&C.addEventListener(b,d,!0)
},teardown:function(){
0===--c&&C.removeEventListener(b,d,!0)
}
}
});
e.fn.extend({
on:function(b,j,d,l,f){
var v,m;
if("object"==typeof b){
"string"!=typeof j&&(d=d||j,j=c);
for(m in b)this.on(m,j,d,b[m],f);
return this
}null==d&&null==l?(l=j,d=j=c):null==l&&("string"==typeof j?(l=d,d=c):(l=d,d=j,j=c));
if(!1===l)l=g;
else if(!l)return this;
return 1===f&&(v=l,l=function(b){
return e().off(b),v.apply(this,arguments)
},l.guid=v.guid||(v.guid=e.guid++)),this.each(function(){
e.event.add(this,
b,l,d,j)
})
},one:function(b,j,c,d){
return this.on(b,j,c,d,1)
},off:function(b,j,d){
var l,f;
if(b&&b.preventDefault&&b.handleObj)return l=b.handleObj,e(b.delegateTarget).off(l.namespace?l.origType+"."+l.namespace:l.origType,l.selector,l.handler),this;
if("object"==typeof b){
for(f in b)this.off(f,j,b[f]);
return this
}if(!1===j||"function"==typeof j)d=j,j=c;
return!1===d&&(d=g),this.each(function(){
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
},trigger:function(b,c){
return this.each(function(){
e.event.trigger(b,c,this)
})
},triggerHandler:function(b,c){
if(this[0])return e.event.trigger(b,c,this[0],!0)
},toggle:function(b){
var c=arguments,d=
b.guid||e.guid++,l=0,f=function(d){
var r=(e._data(this,"lastToggle"+b.guid)||0)%l;
return e._data(this,"lastToggle"+b.guid,r+1),d.preventDefault(),c[r].apply(this,arguments)||!1
};
for(f.guid=d;
l<c.length;
)c[l++].guid=d;
return this.click(f)
},hover:function(b,c){
return this.mouseenter(b).mouseleave(c||b)
}
});
e.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),
function(b,c){
e.fn[c]=function(b,p){
return null==p&&(p=b,b=null),0<arguments.length?this.on(c,null,b,p):this.trigger(c)
};
Tc.test(c)&&(e.event.fixHooks[c]=e.event.keyHooks);
Uc.test(c)&&(e.event.fixHooks[c]=e.event.mouseHooks)
});
var Vc=b,E=function(b,c,d,e){
d=d||[];
c=c||V;
var l,f,m,g,q=c.nodeType;
if(!b||"string"!=typeof b)return d;
if(1!==q&&9!==q)return[];
m=Ka(c);
if(!m&&!e&&(l=Wc.exec(b)))if(g=l[1])if(9===q){
f=c.getElementById(g);
if(!f||!f.parentNode)return d;
if(f.id===g)return d.push(f),d
}else{
if(c.ownerDocument&&
(f=c.ownerDocument.getElementById(g))&&Sb(c,f)&&f.id===g)return d.push(f),d
}else{
if(l[2])return oa.apply(d,pa.call(c.getElementsByTagName(b),0)),d;
if((g=l[3])&&Tb&&c.getElementsByClassName)return oa.apply(d,pa.call(c.getElementsByClassName(g),0)),d
}return eb(b.replace(La,"$1"),c,d,e,m)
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
return W(function(c){
return c=
+c,W(function(d,e){
for(var l,f=b([],d.length,c),m=f.length;
m--;
)d[l=f[m]]&&(d[l]=!(e[l]=d[l]))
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
var d,e,l,f,m,g,q;
if(m=Vb[M][b])return c?0:m.slice(0);
m=b;
g=[];
for(q=F.preFilter;
m;
){
if(!d||(e=Xc.exec(m)))e&&(m=m.slice(e[0].length)),g.push(l=[]);
d=!1;
if(e=Yc.exec(m))l.push(d=new Wb(e.shift())),m=m.slice(d.length),d.type=e[0].replace(La," ");
for(f in F.filter)(e=Na[f].exec(m))&&
(!q[f]||(e=q[f](e,V,!0)))&&(l.push(d=new Wb(e.shift())),m=m.slice(d.length),d.type=f,d.matches=e);
if(!d)break
}return c?m.length:m?E.error(b):Vb(b,g).slice(0)
},gb=function(b,c,d){
var e=c.dir,l=d&&"parentNode"===c.dir,f=Zc++;
return c.first?function(c,j,d){
for(;
c=c[e];
)if(l||1===c.nodeType)return b(c,j,d)
}:function(c,j,d){
if(d)for(;
c=c[e];
){
if((l||1===c.nodeType)&&b(c,j,d))return c
}else for(var r,g=wa+" "+f+" ",q=g+fb;
c=c[e];
)if(l||1===c.nodeType){
if((r=c[M])===q)return c.sizset;
if("string"==typeof r&&
0===r.indexOf(g)){
if(c.sizset)return c
}else{
c[M]=q;
if(b(c,j,d))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},hb=function(b){
return 1<b.length?function(c,d,e){
for(var l=b.length;
l--;
)if(!b[l](c,d,e))return!1;
return!0
}:b[0]
},Pa=function(b,c,d,e,l){
for(var f,m=[],g=0,q=b.length,s=null!=c;
g<q;
g++)if(f=b[g])if(!d||d(f,e,l))m.push(f),s&&c.push(g);
return m
},ib=function(b,c,d,e,l,f){
return e&&!e[M]&&(e=ib(e)),l&&!l[M]&&(l=ib(l,f)),W(function(f,g,v,q){
if(!f||!l){
var s,n,t=[],y=[],z=g.length;
if(!(n=f)){
n=c||"*";
var A=
v.nodeType?[v]:v,u=[];
s=0;
for(var B=A.length;
s<B;
s++)E(n,A[s],u,f);
n=u
}A=b&&(f||!c)?Pa(n,t,b,v,q):n;
u=d?l||(f?b:z||e)?[]:g:A;
d&&d(A,u,v,q);
if(e){
n=Pa(u,y);
e(n,[],v,q);
for(v=n.length;
v--;
)if(s=n[v])u[y[v]]=!(A[y[v]]=s)
}if(f)for(v=b&&u.length;
v--;
){
if(s=u[v])f[t[v]]=!(g[t[v]]=s)
}else u=Pa(u===g?u.splice(z,u.length):u),l?l(null,g,u,q):oa.apply(g,u)
}
})
},jb=function(b){
var c,d,e,l=b.length,f=F.relative[b[0].type];
d=f||F.relative[" "];
for(var m=f?1:0,g=gb(function(b){
return b===c
},d,!0),q=gb(function(b){
return-1<
Xb.call(c,b)
},d,!0),s=[function(b,p,d){
return!f&&(d||p!==Qa)||((c=p).nodeType?g(b,p,d):q(b,p,d))
}];
m<l;
m++)if(d=F.relative[b[m].type])s=[gb(hb(s),d)];
else{
d=F.filter[b[m].type].apply(null,b[m].matches);
if(d[M]){
for(e=++m;
e<l&&!F.relative[b[e].type];
e++);
return ib(1<m&&hb(s),1<m&&b.slice(0,m-1).join("").replace(La,"$1"),d,m<e&&jb(b.slice(m,e)),e<l&&jb(b=b.slice(e)),e<l&&b.join(""))
}s.push(d)
}return hb(s)
},eb=function(b,c,d,e,l){
var f,m,g,q,s=Oa(b);
if(!e&&1===s.length){
m=s[0]=s[0].slice(0);
if(2<m.length&&
"ID"===(g=m[0]).type&&9===c.nodeType&&!l&&F.relative[m[1].type]){
c=F.find.ID(g.matches[0].replace(ja,""),c,l)[0];
if(!c)return d;
b=b.slice(m.shift().length)
}for(f=Na.POS.test(b)?-1:m.length-1;
0<=f;
f--){
g=m[f];
if(F.relative[q=g.type])break;
if(q=F.find[q])if(e=q(g.matches[0].replace(ja,""),kb.test(m[0].type)&&c.parentNode||c,l)){
m.splice(f,1);
b=e.length&&m.join("");
if(!b)return oa.apply(d,pa.call(e,0)),d;
break
}
}
}return lb(b,s)(e,c,l,d,kb.test(b)),d
},Yb=function(){

},fb,mb,F,Ra,Ka,Sb,lb,nb,xa,Qa,Zb=!0,
M=("sizcache"+Math.random()).replace(".",""),Wb=String,V=Vc.document,U=V.documentElement,wa=0,Zc=0,$c=[].pop,oa=[].push,pa=[].slice,Xb=[].indexOf||function(b){
for(var c=0,d=this.length;
c<d;
c++)if(this[c]===b)return c;
return-1
},W=function(b,c){
return b[M]=null==c||c,b
},ob=function(){
var b={

},c=[];
return W(function(d,e){
return c.push(d)>F.cacheLength&&delete b[c.shift()],b[d]=e
},b)
},$b=ob(),Vb=ob(),ac=ob(),bc="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",pb=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+bc+")|[^:]|\\\\.)*|.*))\\)|)",La=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Xc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,Yc=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,ad=RegExp(pb),Wc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,kb=/[\x20\t\r\n\f]*[+~]/,bd=/h\d/i,cd=/input|select|textarea|button/i,ja=/\\(?!\\)/g,
Na={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+bc),PSEUDO:RegExp("^"+pb),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
"i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)","i")
},ca=function(b){
var c=V.createElement("div");
try{
return b(c)
}catch(d){
return!1
}finally{

}
},dd=ca(function(b){
return b.appendChild(V.createComment("")),!b.getElementsByTagName("*").length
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
b.id=M+0;
b.innerHTML="<a name='"+M+"'></a><div name='"+M+"'></div>";
U.insertBefore(b,U.firstChild);
var c=V.getElementsByName&&
V.getElementsByName(M).length===2+V.getElementsByName(M+0).length;
return mb=!V.getElementById(M),U.removeChild(b),c
});
try{
pa.call(U.childNodes,0)[0].nodeType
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
var c,d="",e=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)d+=Ra(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[e];
e++)d+=Ra(c);
return d
};
Ka=E.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Sb=E.contains=U.contains?function(b,c){
var d=9===b.nodeType?b.documentElement:b,e=c&&c.parentNode;
return b===e||!(!e||!(1===e.nodeType&&d.contains&&d.contains(e)))
}:U.compareDocumentPosition?function(b,c){
return c&&!!(b.compareDocumentPosition(c)&16)
}:function(b,c){
for(;
c=c.parentNode;
)if(c===b)return!0;

return!1
};
E.attr=function(b,c){
var d,e=Ka(b);
return e||(c=c.toLowerCase()),(d=F.attrHandle[c])?d(b):e||fd?b.getAttribute(c):(d=b.getAttributeNode(c),d?"boolean"==typeof b[c]?b[c]?c:null:d.specified?d.value:null:null)
};
F=E.selectors={
cacheLength:50,createPseudo:W,match:Na,attrHandle:ed?{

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
for(var e,l=[],f=0;
e=d[f];
f++)1===e.nodeType&&l.push(e);
return l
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
var c=$b[M][b];
return c||(c=$b(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
return c.test(b.className||"undefined"!==typeof b.getAttribute&&b.getAttribute("class")||"")
}
},ATTR:function(b,c,d){
return function(e){
e=E.attr(e,b);
return null==e?"!="===c:c?(e+="","="===
c?e===d:"!="===c?e!==d:"^="===c?d&&0===e.indexOf(d):"*="===c?d&&-1<e.indexOf(d):"$="===c?d&&e.substr(e.length-d.length)===d:"~="===c?-1<(" "+e+" ").indexOf(d):"|="===c?e===d||e.substr(0,d.length+1)===d+"-":!1):!0
}
},CHILD:function(b,c,d,e){
return"nth"===b?function(b){
var c,p;
c=b.parentNode;
if(1===d&&0===e)return!0;
if(c){
p=0;
for(c=c.firstChild;
c&&!(1===c.nodeType&&(p++,b===c));
c=c.nextSibling);

}return p-=e,p===d||0===p%d&&0<=p/d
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
var d,e=F.pseudos[b]||F.setFilters[b.toLowerCase()]||E.error("unsupported pseudo: "+b);
return e[M]?e(c):1<e.length?(d=[b,b,"",c],F.setFilters.hasOwnProperty(b.toLowerCase())?W(function(b,d){
for(var p,l=e(b,c),r=l.length;
r--;
)p=Xb.call(b,l[r]),b[p]=!(d[p]=l[r])
}):function(b){
return e(b,0,d)
}):e
}
},pseudos:{
not:W(function(b){
var c=[],d=[],e=lb(b.replace(La,"$1"));

return e[M]?W(function(b,c,d,p){
p=e(b,null,p,[]);
for(var j=b.length;
j--;
)if(d=p[j])b[j]=!(c[j]=d)
}):function(b,p,l){
return c[0]=b,e(c,null,l,d),!d.pop()
}
}),has:W(function(b){
return function(c){
return 0<E(b,c).length
}
}),contains:W(function(b){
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
nb=U.compareDocumentPosition?function(b,c){
return b===c?(xa=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return xa=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var d,e,l=[],f=[];
d=b.parentNode;
e=c.parentNode;
var m=d;
if(d===e)return Ma(b,c);
if(!d)return-1;
if(!e)return 1;
for(;
m;
)l.unshift(m),m=m.parentNode;
for(m=e;
m;
)f.unshift(m),m=m.parentNode;
d=l.length;
e=f.length;
for(m=0;
m<d&&m<e;
m++)if(l[m]!==f[m])return Ma(l[m],f[m]);
return m===d?Ma(b,f[m],-1):Ma(l[m],c,1)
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
var d,e=[],l=[],f=ac[M][b];
if(!f){
c||(c=Oa(b));
for(d=c.length;
d--;
)f=jb(c[d]),f[M]?e.push(f):l.push(f);
var m=0<e.length,g=0<l.length,q=function(b,c,d,j,p){
var f,r,v=[],s=0,n="0",t=b&&[],y=null!=p,z=Qa,A=b||g&&F.find.TAG("*",p&&c.parentNode||c),u=wa+=null==z?1:Math.E;
for(y&&(Qa=c!==V&&c,fb=q.el);
null!=(p=A[n]);
n++){
if(g&&p){
for(f=0;
r=l[f];
f++)if(r(p,c,d)){
j.push(p);
break
}y&&(wa=u,fb=
++q.el)
}m&&((p=!r&&p)&&s--,b&&t.push(p))
}s+=n;
if(m&&n!==s){
for(f=0;
r=e[f];
f++)r(t,v,c,d);
if(b){
if(0<s)for(;
n--;
)!t[n]&&!v[n]&&(v[n]=$c.call(j));
v=Pa(v)
}oa.apply(j,v);
y&&!b&&0<v.length&&1<s+e.length&&E.uniqueSort(j)
}return y&&(wa=u,Qa=z),t
};
d=(q.el=0,m?W(q):q);
f=ac(b,d)
}return f
};
if(V.querySelectorAll){
var cc,hd=eb,id=/'|\\/g,jd=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,Y=[":focus"],Sa=[":active",":focus"],Ta=U.matchesSelector||U.mozMatchesSelector||U.webkitMatchesSelector||U.oMatchesSelector||
U.msMatchesSelector;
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
eb=function(b,c,d,e,l){
if(!e&&!l&&(!Y||!Y.test(b))){
var f,m,g=!0,q=M;
m=c;
f=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
f=Oa(b);
(g=c.getAttribute("id"))?q=g.replace(id,"\\$&"):c.setAttribute("id",q);
q="[id='"+q+"'] ";
for(m=f.length;
m--;
)f[m]=q+f[m].join("");
m=kb.test(b)&&c.parentNode||c;
f=f.join(",")
}if(f)try{
return oa.apply(d,pa.call(m.querySelectorAll(f),0)),d
}catch(s){

}finally{
g||c.removeAttribute("id")
}
}return hd(b,c,d,e,l)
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
var d=Ta.call(b,c);
if(d||cc||b.document&&11!==b.document.nodeType)return d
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
var c,d,l,f,g,m,q=this;
if("string"!=typeof b)return e(b).filter(function(){
c=0;
for(d=q.length;
c<d;
c++)if(e.contains(q[c],this))return!0
});
m=this.pushStack("","find",b);
c=0;
for(d=this.length;
c<d;
c++)if(l=m.length,e.find(b,this[c],m),0<c)for(f=l;
f<m.length;
f++)for(g=
0;
g<l;
g++)if(m[g]===m[f]){
m.splice(f--,1);
break
}return m
},has:function(b){
var c,d=e(b,this),l=d.length;
return this.filter(function(){
for(c=0;
c<l;
c++)if(e.contains(this,d[c]))return!0
})
},not:function(b){
return this.pushStack(t(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(t(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?dc.test(b)?0<=e(b,this.context).index(this[0]):0<e.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,l=0,f=this.length,
g=[],m=dc.test(b)||"string"!=typeof b?e(b,c||this.context):0;
l<f;
l++)for(d=this[l];
d&&d.ownerDocument&&d!==c&&11!==d.nodeType;
){
if(m?-1<m.index(d):e.find.matchesSelector(d,b)){
g.push(d);
break
}d=d.parentNode
}return g=1<g.length?e.unique(g):g,this.pushStack(g,"closest",b)
},index:function(b){
return b?"string"==typeof b?e.inArray(this[0],e(b)):e.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var d="string"==typeof b?e(b,c):e.makeArray(b&&b.nodeType?
[b]:b),l=e.merge(this.get(),d);
return this.pushStack(u(d[0])||u(l[0])?l:e.unique(l))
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
return B(b,"nextSibling")
},prev:function(b){
return B(b,"previousSibling")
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
e.fn[b]=function(d,l){
var f=e.map(this,c,d);
return kd.test(b)||
(l=d),l&&"string"==typeof l&&(f=e.filter(l,f)),f=1<this.length&&!md[b]?e.unique(f):f,1<this.length&&ld.test(b)&&(f=f.reverse()),this.pushStack(f,b,Z.call(arguments).join(","))
}
});
e.extend({
filter:function(b,c,d){
return d&&(b=":not("+b+")"),1===c.length?e.find.matchesSelector(c[0],b)?[c[0]]:[]:e.find.matches(b,c)
},dir:function(b,d,l){
var f=[];
for(b=b[d];
b&&9!==b.nodeType&&(l===c||1!==b.nodeType||!e(b).is(l));
)1===b.nodeType&&f.push(b),b=b[d];
return f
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
}>\s*$/g,T={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},hc=y(C),sb=hc.appendChild(C.createElement("div"));
T.optgroup=
T.option;
T.tbody=T.tfoot=T.colgroup=T.caption=T.thead;
T.th=T.td;
e.support.htmlSerialize||(T._default=[1,"X<div>","</div>"]);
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
if(!u(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this)
});
if(arguments.length){
var b=e.clean(arguments);
return this.pushStack(e.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!u(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this.nextSibling)
});
if(arguments.length){
var b=e.clean(arguments);
return this.pushStack(e.merge(this,b),"after",this.selector)
}
},remove:function(b,c){
for(var d,l=0;
null!=(d=this[l]);
l++)if(!b||e.filter(b,[d]).length)!c&&1===d.nodeType&&(e.cleanData(d.getElementsByTagName("*")),e.cleanData([d])),d.parentNode&&d.parentNode.removeChild(d);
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

},p=0,l=this.length;
if(b===c)return 1===d.nodeType?d.innerHTML.replace(nd,""):c;
if("string"==typeof b&&!qd.test(b)&&(e.support.htmlSerialize||!rb.test(b))&&(e.support.leadingWhitespace||!qb.test(b))&&
!T[(fc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(ec,"<$1></$2>");
try{
for(;
p<l;
p++)d=this[p]||{

},1===d.nodeType&&(e.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(f){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return u(this[0])?this.length?this.pushStack(e(e.isFunction(b)?b():b),"replaceWith",b):this:e.isFunction(b)?this.each(function(c){
var d=e(this),l=d.html();
d.replaceWith(b.call(this,c,l))
}):("string"!=typeof b&&(b=e(b).detach()),this.each(function(){
var c=
this.nextSibling,d=this.parentNode;
e(this).remove();
c?e(c).before(b):e(d).append(b)
}))
},detach:function(b){
return this.remove(b,!0)
},domManip:function(b,d,l){
b=[].concat.apply([],b);
var f,g,q,m=0,s=b[0],n=[],t=this.length;
if(!e.support.checkClone&&1<t&&"string"==typeof s&&gc.test(s))return this.each(function(){
e(this).domManip(b,d,l)
});
if(e.isFunction(s))return this.each(function(f){
var g=e(this);
b[0]=s.call(this,f,d?g.html():c);
g.domManip(b,d,l)
});
if(this[0]){
f=e.buildFragment(b,this,n);
q=f.fragment;

g=q.firstChild;
1===q.childNodes.length&&(q=g);
if(g){
d=d&&e.nodeName(g,"tr");
for(f=f.cacheable||t-1;
m<t;
m++)l.call(d&&e.nodeName(this[m],"table")?this[m].getElementsByTagName("tbody")[0]||this[m].appendChild(this[m].ownerDocument.createElement("tbody")):this[m],m===f?q:e.clone(q,!0,!0))
}q=g=null;
n.length&&e.each(n,function(b,c){
c.src?e.ajax?e.ajax({
url:c.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):e.error("no ajax"):e.globalEval((c.text||c.textContent||c.innerHTML||"").replace(td,
""));
c.parentNode&&c.parentNode.removeChild(c)
})
}return this
}
});
e.buildFragment=function(b,d,l){
var f,g,q,m=b[0];
return d=d||C,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof m&&512>m.length&&d===C&&"<"===m.charAt(0)&&!rd.test(m)&&(e.support.checkClone||!gc.test(m))&&(e.support.html5Clone||!rb.test(m))&&(g=!0,f=e.fragments[m],q=f!==c),f||(f=d.createDocumentFragment(),e.clean(b,d,f,l),g&&(e.fragments[m]=q&&f)),{
fragment:f,cacheable:g
}
};
e.fragments={

};
e.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
e.fn[b]=function(d){
var l,f=0,g=[];
d=e(d);
var m=d.length;
l=1===this.length&&this[0].parentNode;
if((null==l||l&&11===l.nodeType&&1===l.childNodes.length)&&1===m)return d[c](this[0]),this;
for(;
f<m;
f++)l=(0<f?this.clone(!0):this).get(),e(d[f])[c](l),g=g.concat(l);
return this.pushStack(g,b,d.selector)
}
});
e.extend({
clone:function(b,c,d){
var f,g,s,m;
e.support.html5Clone||e.isXMLDoc(b)||!rb.test("<"+b.nodeName+
">")?m=b.cloneNode(!0):(sb.innerHTML=b.outerHTML,sb.removeChild(m=sb.firstChild));
if((!e.support.noCloneEvent||!e.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!e.isXMLDoc(b)){
l(b,m);
f=q(b);
g=q(m);
for(s=0;
f[s];
++s)g[s]&&l(f[s],g[s])
}if(c&&(A(b,m),d)){
f=q(b);
g=q(m);
for(s=0;
f[s];
++s)A(f[s],g[s])
}return m
},clean:function(b,c,d,l){
var f,g,m,q,n,t,z,A=c===C&&hc,u=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=C;
for(f=0;
null!=(m=b[f]);
f++)if("number"==typeof m&&(m+=""),m){
if("string"==
typeof m)if(pd.test(m)){
A=A||y(c);
t=c.createElement("div");
A.appendChild(t);
m=m.replace(ec,"<$1></$2>");
g=(fc.exec(m)||["",""])[1].toLowerCase();
q=T[g]||T._default;
n=q[0];
for(t.innerHTML=q[1]+m+q[2];
n--;
)t=t.lastChild;
if(!e.support.tbody){
n=od.test(m);
q="table"===g&&!n?t.firstChild&&t.firstChild.childNodes:"<table>"===q[1]&&!n?t.childNodes:[];
for(g=q.length-1;
0<=g;
--g)e.nodeName(q[g],"tbody")&&!q[g].childNodes.length&&q[g].parentNode.removeChild(q[g])
}!e.support.leadingWhitespace&&qb.test(m)&&t.insertBefore(c.createTextNode(qb.exec(m)[0]),
t.firstChild);
m=t.childNodes;
t.parentNode.removeChild(t)
}else m=c.createTextNode(m);
m.nodeType?u.push(m):e.merge(u,m)
}t&&(m=t=A=null);
if(!e.support.appendChecked)for(f=0;
null!=(m=u[f]);
f++)e.nodeName(m,"input")?s(m):"undefined"!=typeof m.getElementsByTagName&&e.grep(m.getElementsByTagName("input"),s);
if(d){
b=function(b){
if(!b.type||sd.test(b.type))return l?l.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(f=0;
null!=(m=u[f]);
f++)if(!e.nodeName(m,"script")||!b(m))d.appendChild(m),
"undefined"!=typeof m.getElementsByTagName&&(z=e.grep(e.merge([],m.getElementsByTagName("script")),b),u.splice.apply(u,[f+1,0].concat(z)),f+=z.length)
}return u
},cleanData:function(b,c){
for(var d,l,f,g,m=0,q=e.expando,s=e.cache,n=e.support.deleteExpando,t=e.event.special;
null!=(f=b[m]);
m++)if(c||e.acceptData(f))if(d=(l=f[q])&&s[l]){
if(d.events)for(g in d.events)t[g]?e.event.remove(f,g):e.removeEvent(f,g,d.handle);
s[l]&&(delete s[l],n?delete f[q]:f.removeAttribute?f.removeAttribute(q):f[q]=null,e.deletedIds.push(l))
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
function b(c,d){
return new b.fn.init(c,
d)
}e.extend(!0,b,this);
b.superclass=this;
b.fn=b.prototype=this();
b.fn.constructor=b;
b.sub=this.sub;
b.fn.init=function(d,l){
return l&&l instanceof e&&!(l instanceof b)&&(l=b(l)),e.fn.init.call(this,d,l,c)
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
},ea=["Top","Right","Bottom","Left"],yb=["Webkit","O","Moz","ms"],zd=e.fn.toggle;
e.fn.extend({
css:function(b,d){
return e.access(this,function(b,d,j){
return j!==c?e.style(b,d,j):e.css(b,d)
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
var d=P(b,"opacity");
return""===d?"1":d
}
}
}
},cssNumber:{
fillOpacity:!0,fontWeight:!0,lineHeight:!0,opacity:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0
},cssProps:{
"float":e.support.cssFloat?"cssFloat":"styleFloat"
},style:function(b,d,l,f){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var g,q,m,s=e.camelCase(d),n=b.style;
d=e.cssProps[s]||(e.cssProps[s]=z(n,s));
m=e.cssHooks[d]||e.cssHooks[s];
if(l===c)return m&&"get"in m&&(g=m.get(b,
!1,f))!==c?g:n[d];
q=typeof l;
"string"===q&&(g=xd.exec(l))&&(l=(g[1]+1)*g[2]+parseFloat(e.css(b,d)),q="number");
if(!(null==l||"number"===q&&isNaN(l)))if("number"===q&&!e.cssNumber[s]&&(l+="px"),!m||!("set"in m)||(l=m.set(b,l,f))!==c)try{
n[d]=l
}catch(t){

}
}
},css:function(b,d,l,f){
var g,q,m,s=e.camelCase(d);
return d=e.cssProps[s]||(e.cssProps[s]=z(b.style,s)),m=e.cssHooks[d]||e.cssHooks[s],m&&"get"in m&&(g=m.get(b,!0,f)),g===c&&(g=P(b,d)),"normal"===g&&d in jc&&(g=jc[d]),l||f!==c?(q=parseFloat(g),l||
e.isNumeric(q)?q||0:g):g
},swap:function(b,c,d){
var e,l={

};
for(e in c)l[e]=b.style[e],b.style[e]=c[e];
d=d.call(b);
for(e in c)b.style[e]=l[e];
return d
}
});
b.getComputedStyle?P=function(c,d){
var l,f,g,q,m=b.getComputedStyle(c,null),s=c.style;
return m&&(l=m[d],""===l&&!e.contains(c.ownerDocument,c)&&(l=e.style(c,d)),ya.test(l)&&ic.test(d)&&(f=s.width,g=s.minWidth,q=s.maxWidth,s.minWidth=s.maxWidth=s.width=l,l=m.width,s.width=f,s.minWidth=g,s.maxWidth=q)),l
}:C.documentElement.currentStyle&&(P=function(b,
c){
var d,e,l=b.currentStyle&&b.currentStyle[c],f=b.style;
return null==l&&f&&f[c]&&(l=f[c]),ya.test(l)&&!vd.test(c)&&(d=f.left,e=b.runtimeStyle&&b.runtimeStyle.left,e&&(b.runtimeStyle.left=b.currentStyle.left),f.left="fontSize"===c?"1em":l,l=f.pixelLeft+"px",f.left=d,e&&(b.runtimeStyle.left=e)),""===l?"auto":l
});
e.each(["height","width"],function(b,c){
e.cssHooks[c]={
get:function(b,d,l){
if(d)return 0===b.offsetWidth&&wd.test(P(b,"display"))?e.swap(b,yd,function(){
return J(b,c,l)
}):J(b,c,l)
},set:function(b,
d,l){
return D(b,d,l?Xa(b,c,l,e.support.boxSizing&&"border-box"===e.css(b,"boxSizing")):0)
}
}
});
e.support.opacity||(e.cssHooks.opacity={
get:function(b,c){
return ud.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var d=b.style,l=b.currentStyle,f=e.isNumeric(c)?"alpha(opacity="+100*c+")":"",g=l&&l.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===e.trim(g.replace(tb,""))&&d.removeAttribute&&(d.removeAttribute("filter"),l&&!l.filter)))d.filter=
tb.test(g)?g.replace(tb,f):g+" "+f
}
});
e(function(){
e.support.reliableMarginRight||(e.cssHooks.marginRight={
get:function(b,c){
return e.swap(b,{
display:"inline-block"
},function(){
if(c)return P(b,"marginRight")
})
}
});
!e.support.pixelPosition&&e.fn.position&&e.each(["top","left"],function(b,c){
e.cssHooks[c]={
get:function(b,d){
if(d){
var l=P(b,c);
return ya.test(l)?e(b).position()[c]+"px":l
}
}
}
})
});
e.expr&&e.expr.filters&&(e.expr.filters.hidden=function(b){
return 0===b.offsetWidth&&0===b.offsetHeight||!e.support.reliableHiddenOffsets&&
"none"===(b.style&&b.style.display||P(b,"display"))
},e.expr.filters.visible=function(b){
return!e.expr.filters.hidden(b)
});
e.each({
margin:"",padding:"",border:"Width"
},function(b,c){
e.cssHooks[b+c]={
expand:function(d){
var e="string"==typeof d?d.split(" "):[d],l={

};
for(d=0;
4>d;
d++)l[b+ea[d]+c]=e[d]||e[d-2]||e[0];
return l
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
var l,f=[],g=function(b,c){
c=e.isFunction(c)?c():null==c?"":c;
f[f.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=e.ajaxSettings&&e.ajaxSettings.traditional);
if(e.isArray(b)||b.jquery&&!e.isPlainObject(b))e.each(b,function(){
g(this.name,this.value)
});
else for(l in b)O(l,b[l],d,g);
return f.join("&").replace(Ad,"+")
};
var qa,ka,Dd=/#.*$/,Ed=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Fd=/^(?:GET|HEAD)$/,Gd=/^\/\//,lc=/\?/,Hd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Id=/([?&])_=[^&]*/,mc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,nc=e.fn.load,Za={

},oc={

},pc=["*/"]+["*"];
try{
ka=yc.href
}catch(Rd){
ka=C.createElement("a"),ka.href="",ka=ka.href
}qa=mc.exec(ka.toLowerCase())||[];
e.fn.load=function(b,d,l){
if("string"!=typeof b&&nc)return nc.apply(this,arguments);
if(!this.length)return this;
var f,g,q,m=this,s=b.indexOf(" ");
return 0<=s&&(f=b.slice(s,b.length),b=b.slice(0,s)),e.isFunction(d)?(l=d,d=c):d&&"object"==typeof d&&(g="POST"),e.ajax({
url:b,type:g,dataType:"html",
data:d,complete:function(b,c){
l&&m.each(l,q||[b.responseText,c,b])
}
}).done(function(b){
q=arguments;
m.html(f?e("<div>").append(b.replace(Hd,"")).find(f):b)
}),this
};
e.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
e.fn[c]=function(b){
return this.on(c,b)
}
});
e.each(["get","post"],function(b,d){
e[d]=function(b,l,f,p){
return e.isFunction(l)&&(p=p||f,f=l,l=c),e.ajax({
type:d,url:b,data:l,success:f,dataType:p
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
function l(b,d,j,p){
var q,r,n,v,y,D=d;
if(2!==E){
E=2;
s&&clearTimeout(s);
m=c;
g=p||"";
G.readyState=0<b?4:0;
if(j){
v=z;
p=G;
var K,Q,aa,J,H=v.contents,F=v.dataTypes,O=v.responseFields;
for(Q in O)Q in j&&(p[O[Q]]=j[Q]);
for(;
"*"===F[0];
)F.shift(),
K===c&&(K=v.mimeType||p.getResponseHeader("content-type"));
if(K)for(Q in H)if(H[Q]&&H[Q].test(K)){
F.unshift(Q);
break
}if(F[0]in j)aa=F[0];
else{
for(Q in j){
if(!F[0]||v.converters[Q+" "+F[0]]){
aa=Q;
break
}J||(J=Q)
}aa=aa||J
}v=j=aa?(aa!==F[0]&&F.unshift(aa),j[aa]):void 0
}if(200<=b&&300>b||304===b)if(z.ifModified&&(y=G.getResponseHeader("Last-Modified"),y&&(e.lastModified[f]=y),y=G.getResponseHeader("Etag"),y&&(e.etag[f]=y)),304===b)D="notmodified",q=!0;
else{
var I;
a:{
q=z;
r=v;
var M,D=q.dataTypes.slice();

j=D[0];
K={

};
Q=0;
q.dataFilter&&(r=q.dataFilter(r,q.dataType));
if(D[1])for(I in q.converters)K[I.toLowerCase()]=q.converters[I];
for(;
n=D[++Q];
)if("*"!==n){
if("*"!==j&&j!==n){
I=K[j+" "+n]||K["* "+n];
if(!I)for(M in K)if(y=M.split(" "),y[1]===n&&(I=K[j+" "+y[0]]||K["* "+y[0]])){
!0===I?I=K[M]:!0!==K[M]&&(n=y[0],D.splice(Q--,0,n));
break
}if(!0!==I)if(I&&q["throws"])r=I(r);
else try{
r=I(r)
}catch(N){
I={
state:"parsererror",error:I?N:"No conversion from "+j+" to "+n
};
break a
}
}j=n
}I={
state:"success",data:r
}
}q=
I;
D=q.state;
r=q.data;
n=q.error;
q=!n
}else if(n=D,!D||b)D="error",0>b&&(b=0);
G.status=b;
G.statusText=(d||D)+"";
q?B.resolveWith(A,[r,D,G]):B.rejectWith(A,[G,D,n]);
G.statusCode(C);
C=c;
t&&u.trigger("ajax"+(q?"Success":"Error"),[G,z,q?r:n]);
L.fireWith(A,[G,D]);
t&&(u.trigger("ajaxComplete",[G,z]),--e.active||e.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var f,g,q,m,s,n,t,y,z=e.ajaxSetup({

},d),A=z.context||z,u=A!==z&&(A.nodeType||A instanceof e)?e(A):e.event,B=e.Deferred(),L=e.Callbacks("once memory"),
C=z.statusCode||{

},D={

},K={

},E=0,J="canceled",G={
readyState:0,setRequestHeader:function(b,c){
if(!E){
var d=b.toLowerCase();
b=K[d]=K[d]||b;
D[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===E?g:null
},getResponseHeader:function(b){
var d;
if(2===E){
if(!q)for(q={

};
d=Ed.exec(g);
)q[d[1].toLowerCase()]=d[2];
d=q[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return E||(z.mimeType=b),this
},abort:function(b){
return b=b||J,m&&m.abort(b),l(0,b),this
}
};
B.promise(G);
G.success=G.done;

G.error=G.fail;
G.complete=L.add;
G.statusCode=function(b){
if(b){
var c;
if(2>E)for(c in b)C[c]=[C[c],b[c]];
else c=b[G.status],G.always(c)
}return this
};
z.url=((b||z.url)+"").replace(Dd,"").replace(Gd,qa[1]+"//");
z.dataTypes=e.trim(z.dataType||"*").toLowerCase().split(fa);
null==z.crossDomain&&(n=mc.exec(z.url.toLowerCase())||!1,z.crossDomain=n&&n.join(":")+(n[3]?"":"http:"===n[1]?80:443)!==qa.join(":")+(qa[3]?"":"http:"===qa[1]?80:443));
z.data&&z.processData&&"string"!=typeof z.data&&(z.data=e.param(z.data,
z.traditional));
na(Za,z,d,G);
if(2===E)return G;
t=z.global;
z.type=z.type.toUpperCase();
z.hasContent=!Fd.test(z.type);
t&&0===e.active++&&e.event.trigger("ajaxStart");
if(!z.hasContent&&(z.data&&(z.url+=(lc.test(z.url)?"&":"?")+z.data,delete z.data),f=z.url,!1===z.cache)){
n=e.now();
var H=z.url.replace(Id,"$1_="+n);
z.url=H+(H===z.url?(lc.test(z.url)?"&":"?")+"_="+n:"")
}(z.data&&z.hasContent&&!1!==z.contentType||d.contentType)&&G.setRequestHeader("Content-Type",z.contentType);
z.ifModified&&(f=f||z.url,
e.lastModified[f]&&G.setRequestHeader("If-Modified-Since",e.lastModified[f]),e.etag[f]&&G.setRequestHeader("If-None-Match",e.etag[f]));
G.setRequestHeader("Accept",z.dataTypes[0]&&z.accepts[z.dataTypes[0]]?z.accepts[z.dataTypes[0]]+("*"!==z.dataTypes[0]?", "+pc+";
 q=0.01":""):z.accepts["*"]);
for(y in z.headers)G.setRequestHeader(y,z.headers[y]);
if(!z.beforeSend||!1!==z.beforeSend.call(A,G,z)&&2!==E){
J="abort";
for(y in{
success:1,error:1,complete:1
})G[y](z[y]);
if(m=na(oc,z,d,G)){
G.readyState=1;
t&&u.trigger("ajaxSend",
[G,z]);
z.async&&0<z.timeout&&(s=setTimeout(function(){
G.abort("timeout")
},z.timeout));
try{
E=1,m.send(D,l)
}catch(F){
if(2>E)l(-1,F);
else throw F;

}
}else l(-1,"No Transport");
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
e.ajaxPrefilter("json jsonp",function(d,l,f){
var g,q,s,m=d.data,n=d.url,t=!1!==d.jsonp,z=t&&Va.test(n),
y=t&&!z&&"string"==typeof m&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Va.test(m);
if("jsonp"===d.dataTypes[0]||z||y)return g=d.jsonpCallback=e.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,q=b[g],z?d.url=n.replace(Va,"$1"+g):y?d.data=m.replace(Va,"$1"+g):t&&(d.url+=(Jd.test(n)?"&":"?")+d.jsonp+"="+g),d.converters["script json"]=function(){
return s||e.error(g+" was not called"),s[0]
},d.dataTypes[0]="json",b[g]=function(){
s=arguments
},f.always(function(){
b[g]=
q;
d[g]&&(d.jsonpCallback=l.jsonpCallback,qc.push(g));
s&&e.isFunction(q)&&q(s[0]);
s=q=c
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
C.head||C.getElementsByTagName("head")[0]||C.documentElement;
return{
send:function(l,f){
d=C.createElement("script");
d.async="async";
b.scriptCharset&&(d.charset=b.scriptCharset);
d.src=b.url;
d.onload=d.onreadystatechange=function(b,l){
if(l||!d.readyState||/loaded|complete/.test(d.readyState))d.onload=d.onreadystatechange=null,e&&d.parentNode&&e.removeChild(d),d=c,l||f(200,"success")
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
var l;
return{
send:function(f,g){
var q,s,m=d.xhr();
d.username?m.open(d.type,d.url,d.async,d.username,d.password):m.open(d.type,d.url,d.async);
if(d.xhrFields)for(s in d.xhrFields)m[s]=
d.xhrFields[s];
d.mimeType&&m.overrideMimeType&&m.overrideMimeType(d.mimeType);
!d.crossDomain&&!f["X-Requested-With"]&&(f["X-Requested-With"]="XMLHttpRequest");
try{
for(s in f)m.setRequestHeader(s,f[s])
}catch(n){

}m.send(d.hasContent&&d.data||null);
l=function(b,f){
var s,r,n,t,z;
try{
if(l&&(f||4===m.readyState))if(l=c,q&&(m.onreadystatechange=e.noop,ub&&delete ra[q]),f)4!==m.readyState&&m.abort();
else{
s=m.status;
n=m.getAllResponseHeaders();
t={

};
(z=m.responseXML)&&z.documentElement&&(t.xml=z);
try{
t.text=
m.responseText
}catch(v){

}try{
r=m.statusText
}catch(y){
r=""
}!s&&d.isLocal&&!d.crossDomain?s=t.text?200:404:1223===s&&(s=204)
}
}catch(A){
f||g(-1,A)
}t&&g(s,r,t,n)
};
d.async?4===m.readyState?setTimeout(l,0):(q=++Ld,ub&&(ra||(ra={

},e(b).unload(ub)),ra[q]=l),m.onreadystatechange=l):l()
},abort:function(){
l&&l(0,1)
}
}
}
});
var Aa,Wa,Md=/^(?:toggle|show|hide)$/,Nd=RegExp("^(?:([-+])=|)("+Ea+")([a-z%]*)$","i"),Od=/queueHooks$/,Ba=[function(b,c,d){
var l,f,g,q,s,n,t=this,z=b.style,y={

},A=[],u=b.nodeType&&L(b);
d.queue||
(s=e._queueHooks(b,"fx"),null==s.unqueued&&(s.unqueued=0,n=s.empty.fire,s.empty.fire=function(){
s.unqueued||n()
}),s.unqueued++,t.always(function(){
t.always(function(){
s.unqueued--;
e.queue(b,"fx").length||s.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[z.overflow,z.overflowX,z.overflowY],"inline"===e.css(b,"display")&&"none"===e.css(b,"float")&&(!e.support.inlineBlockNeedsLayout||"inline"===I(b.nodeName)?z.display="inline-block":z.zoom=1));
d.overflow&&(z.overflow="hidden",
e.support.shrinkWrapBlocks||t.done(function(){
z.overflow=d.overflow[0];
z.overflowX=d.overflow[1];
z.overflowY=d.overflow[2]
}));
for(l in c)f=c[l],Md.exec(f)&&(delete c[l],f!==(u?"hide":"show")&&A.push(l));
if(f=A.length){
g=e._data(b,"fxshow")||e._data(b,"fxshow",{

});
u?e(b).show():t.done(function(){
e(b).hide()
});
t.done(function(){
var c;
e.removeData(b,"fxshow",!0);
for(c in y)e.style(b,c,y[c])
});
for(l=0;
l<f;
l++)c=A[l],q=t.createTween(c,u?g[c]:0),y[c]=g[c]||e.style(b,c),c in g||(g[c]=q.start,u&&(q.end=q.start,
q.start="width"===c||"height"===c?1:0))
}
}],ta={
"*":[function(b,c){
var d,l,f=this.createTween(b,c),g=Nd.exec(c),q=f.cur(),s=+q||0,n=1,t=20;
if(g){
d=+g[2];
l=g[3]||(e.cssNumber[b]?"":"px");
if("px"!==l&&s){
s=e.css(f.elem,b,!0)||d||1;
do n=n||".5",s/=n,e.style(f.elem,b,s+l);
while(n!==(n=f.cur()/q)&&1!==n&&--t)
}f.unit=l;
f.start=s;
f.end=g[1]?s+(g[1]+1)*d:d
}return f
}]
};
e.Animation=e.extend(Bb,{
tweener:function(b,c){
e.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,l=0,f=b.length;
l<f;
l++)d=b[l],ta[d]=ta[d]||
[],ta[d].unshift(c)
},prefilter:function(b,c){
c?Ba.unshift(b):Ba.push(b)
}
});
e.Tween=R;
R.prototype={
constructor:R,init:function(b,c,d,l,f,g){
this.elem=b;
this.prop=d;
this.easing=f||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=l;
this.unit=g||(e.cssNumber[d]?"":"px")
},cur:function(){
var b=R.propHooks[this.prop];
return b&&b.get?b.get(this):R.propHooks._default.get(this)
},run:function(b){
var c,d=R.propHooks[this.prop];
return this.options.duration?this.pos=c=e.easing[this.easing](b,this.options.duration*
b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),d&&d.set?d.set(this):R.propHooks._default.set(this),this
}
};
R.prototype.init.prototype=R.prototype;
R.propHooks={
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
R.propHooks.scrollTop=R.propHooks.scrollLeft={
set:function(b){
b.elem.nodeType&&b.elem.parentNode&&(b.elem[b.prop]=b.now)
}
};
e.each(["toggle","show","hide"],function(b,c){
var d=e.fn[c];
e.fn[c]=function(l,f,g){
return null==l||"boolean"==typeof l||!b&&e.isFunction(l)&&e.isFunction(f)?d.apply(this,arguments):this.animate(Ca(c,!0),l,f,g)
}
});
e.fn.extend({
fadeTo:function(b,c,d,e){
return this.filter(L).css("opacity",
0).show().end().animate({
opacity:c
},b,d,e)
},animate:function(b,c,d,l){
var f=e.isEmptyObject(b),g=e.speed(c,d,l);
c=function(){
var c=Bb(this,e.extend({

},b),g);
f&&c.stop(!0)
};
return f||!1===g.queue?this.each(c):this.queue(g.queue,c)
},stop:function(b,d,l){
var f=function(b){
var c=b.stop;
delete b.stop;
c(l)
};
return"string"!=typeof b&&(l=d,d=b,b=c),d&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,d=null!=b&&b+"queueHooks",j=e.timers,g=e._data(this);
if(d)g[d]&&g[d].stop&&f(g[d]);
else for(d in g)g[d]&&
g[d].stop&&Od.test(d)&&f(g[d]);
for(d=j.length;
d--;
)j[d].elem===this&&(null==b||j[d].queue===b)&&(j[d].anim.stop(l),c=!1,j.splice(d,1));
(c||!l)&&e.dequeue(this,b)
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
var l=b&&"object"==typeof b?e.extend({

},b):{
complete:d||!d&&c||e.isFunction(b)&&b,duration:b,
easing:d&&c||c&&!e.isFunction(c)&&c
};
l.duration=e.fx.off?0:"number"==typeof l.duration?l.duration:l.duration in e.fx.speeds?e.fx.speeds[l.duration]:e.fx.speeds._default;
if(null==l.queue||!0===l.queue)l.queue="fx";
return l.old=l.complete,l.complete=function(){
e.isFunction(l.old)&&l.old.call(this);
l.queue&&e.dequeue(this,l.queue)
},l
};
e.easing={
linear:function(b){
return b
},swing:function(b){
return 0.5-Math.cos(b*Math.PI)/2
}
};
e.timers=[];
e.fx=R.prototype.init;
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
var d,l,f,g,q,m,s,n={
top:0,left:0
},t=this[0],z=t&&t.ownerDocument;
if(z)return(l=z.body)===t?e.offset.bodyOffset(t):(d=z.documentElement,e.contains(d,t)?("undefined"!=typeof t.getBoundingClientRect&&(n=t.getBoundingClientRect()),f=Cb(z),g=d.clientTop||l.clientTop||0,q=d.clientLeft||l.clientLeft||0,m=f.pageYOffset||d.scrollTop,s=f.pageXOffset||d.scrollLeft,{
top:n.top+m-g,left:n.left+s-q
}):n)
};
e.offset={
bodyOffset:function(b){
var c=b.offsetTop,
d=b.offsetLeft;
return e.support.doesNotIncludeMarginInBodyOffset&&(c+=parseFloat(e.css(b,"marginTop"))||0,d+=parseFloat(e.css(b,"marginLeft"))||0),{
top:c,left:d
}
},setOffset:function(b,c,d){
var l=e.css(b,"position");
"static"===l&&(b.style.position="relative");
var f=e(b),g=f.offset(),q=e.css(b,"top"),s=e.css(b,"left"),n={

},t={

},z,y;
("absolute"===l||"fixed"===l)&&-1<e.inArray("auto",[q,s])?(t=f.position(),z=t.top,y=t.left):(z=parseFloat(q)||0,y=parseFloat(s)||0);
e.isFunction(c)&&(c=c.call(b,d,g));
null!=
c.top&&(n.top=c.top-g.top+z);
null!=c.left&&(n.left=c.left-g.left+y);
"using"in c?c.using.call(b,n):f.css(n)
}
};
e.fn.extend({
position:function(){
if(this[0]){
var b=this[0],c=this.offsetParent(),d=this.offset(),l=rc.test(c[0].nodeName)?{
top:0,left:0
}:c.offset();
return d.top-=parseFloat(e.css(b,"marginTop"))||0,d.left-=parseFloat(e.css(b,"marginLeft"))||0,l.top+=parseFloat(e.css(c[0],"borderTopWidth"))||0,l.left+=parseFloat(e.css(c[0],"borderLeftWidth"))||0,{
top:d.top-l.top,left:d.left-l.left
}
}
},offsetParent:function(){
return this.map(function(){
for(var b=
this.offsetParent||C.body;
b&&!rc.test(b.nodeName)&&"static"===e.css(b,"position");
)b=b.offsetParent;
return b||C.body
})
}
});
e.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,d){
var l=/Y/.test(d);
e.fn[b]=function(f){
return e.access(this,function(b,f,g){
var q=Cb(b);
if(g===c)return q?d in q?q[d]:q.document.documentElement[f]:b[f];
q?q.scrollTo(l?e(q).scrollLeft():g,l?g:e(q).scrollTop()):b[f]=g
},b,f,arguments.length,null)
}
});
e.each({
Height:"height",Width:"width"
},function(b,d){
e.each({
padding:"inner"+
b,content:d,"":"outer"+b
},function(l,f){
e.fn[f]=function(f,g){
var q=arguments.length&&(l||"boolean"!=typeof f),s=l||(!0===f||!0===g?"margin":"border");
return e.access(this,function(d,l,f){
var g;
return e.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(g=d.documentElement,Math.max(d.body["scroll"+b],g["scroll"+b],d.body["offset"+b],g["offset"+b],g["client"+b])):f===c?e.css(d,l,f,s):e.style(d,l,f,s)
},d,q?f:c,q,null)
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
var n=document.createElement("object");

n.id="jukebox-flashstream-"+this.id;
n.setAttribute("type","application/x-shockwave-flash");
n.setAttribute("classid","clsid:d27cdb6e-ae6d-11cf-96b8-444553540000");
n.setAttribute("width","0");
n.setAttribute("height","0");
g.movie=d+"?x="+(Date.now?Date.now():+new Date);
g.flashvars=b.join("&amp;
");
for(f in g)b=document.createElement("param"),b.setAttribute("name",f),b.setAttribute("value",g[f]),n.appendChild(b);
c.outerHTML=n.outerHTML;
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
d,f,g=0,n=c.length;
g<n;
g++)if(f=c[g].e,c[g].m.length&&"object"===typeof c[g].m)for(var u=0,B=c[g].m.length;
u<B;
u++)if(d=c[g].m[u],""!==b.canPlayType(d)){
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
}catch(t){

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
var n="undefined"===typeof c.createGain?c.createGainNode():c.createGain();
n.gain.value=1;
n.connect(c.destination)
}var u=function(){
this._volume=1;
this._muted=!1;
this.usingWebAudio=d;
this.noAudio=f;
this._howls=[]
};
u.prototype={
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
!1===this._howls[c]._webAudio)for(var f=0;
f<this._howls[c]._audioNode.length;
f++)this._howls[c]._audioNode[f].muted=b
}
};
var B=new u,u=null;
if(!f)var u=new Audio,t={
mp3:!!u.canPlayType("audio/mpeg;
").replace(/^no$/,""),opus:!!u.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!u.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!u.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,""),m4a:!!(u.canPlayType("audio/x-m4a;
")||u.canPlayType("audio/aac;
")).replace(/^no$/,
""),mp4:!!(u.canPlayType("audio/x-mp4;
")||u.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!u.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,"")
};
var y=function(b){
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
B._howls.push(this);
this.load()
};
y.prototype={
load:function(){
var d=this,g=null;
if(!f){
for(var s=0;
s<d._urls.length;
s++){
var n,y;
if(d._format)n=d._format;
else if(y=d._urls[s].toLowerCase().split("?")[0],n=
(n=y.match(/.+\.([^?]+)(\?|$)/))&&2<=n.length?n:y.match(/data\:audio\/([^?]+);
/))n=n[1];
else{
d.on("loaderror");
return
}if(t[n]){
g=d._urls[s];
break
}
}if(g){
d._src=g;
if(d._webAudio){
var u=g;
if(u in b)d._duration=b[u].duration,A(d);
else{
var D=new XMLHttpRequest;
D.open("GET",u,!0);
D.responseType="arraybuffer";
D.onload=function(){
c.decodeAudioData(D.response,function(c){
c&&(b[u]=c,A(d,c))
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
J.src=g;
J._pos=0;
J.preload="auto";
J.volume=B._muted?0:d._volume*B.volume();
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
g._inactiveNode(function(n){
n._sprite=d;
var t=0<n._pos?n._pos:g._sprite[d][0]/1E3,y=g._sprite[d][1]/1E3-n._pos,A=!(!g._loop&&!g._sprite[d][2]),u="string"===typeof f?f:
Math.round(Date.now()*Math.random())+"",J,I={
id:u,sprite:d,loop:A
};
J=setTimeout(function(){
!g._webAudio&&A&&g.stop(I.id,I.timer).play(d,I.id);
g._webAudio&&!A&&(g._nodeById(I.id).paused=!0,g._nodeById(I.id)._pos=0);
!g._webAudio&&!A&&g.stop(I.id,I.timer);
g.on("end",u)
},1E3*y);
g._onendTimer.push(J);
I.timer=g._onendTimer[g._onendTimer.length-1];
if(g._webAudio){
J=g._sprite[d][0]/1E3;
var O=g._sprite[d][1]/1E3;
n.id=u;
n.paused=!1;
J=[A,J,O];
O=g._nodeById(u);
O.bufferSource=c.createBufferSource();
O.bufferSource.buffer=
b[g._src];
O.bufferSource.connect(O.panner);
O.bufferSource.loop=J[0];
J[0]&&(O.bufferSource.loopStart=J[1],O.bufferSource.loopEnd=J[1]+J[2]);
O.bufferSource.playbackRate.value=g._rate;
g._playStart=c.currentTime;
n.gain.value=g._volume;
"undefined"===typeof n.bufferSource.start?n.bufferSource.noteGrainOn(0,t,y):n.bufferSource.start(0,t,y)
}else if(4===n.readyState)n.id=u,n.currentTime=t,n.muted=B._muted,n.volume=g._volume*B.volume(),setTimeout(function(){
n.play()
},0);
else{
g._clearEndTimer(J);
var za=d,na=
f,sa=function(){
g.play(za,na);
n.removeEventListener("canplaythrough",sa,!1)
};
n.addEventListener("canplaythrough",sa,!1);
return g
}g.on("play");
"function"===typeof f&&f(u);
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
b*B.volume());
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
var n=f?g._nodeById(f):g._activeNode();
n&&(g._pos3d=[b,c,d],n.panner.setPosition(b,c,d))
}
}else return g._pos3d;
return g
},fade:function(b,c,d,
f,g){
var n=this,t=Math.abs(b-c),y=b>c?"down":"up",t=t/0.01,A=d/t;
if(!n._loaded)return n.on("load",function(){
n.fade(b,c,d,f,g)
}),n;
n.volume(b,g);
for(var u=1;
u<=t;
u++)(function(){
var b=Math.round(1E3*(n._volume+("up"===y?0.01:-0.01)*u))/1E3;
setTimeout(function(){
n.volume(b,g);
b===c&&f&&f()
},A*u)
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
c=B._howls.indexOf(this);
null!==c&&0<=c&&B._howls.splice(c,1);
delete b[this._src]
}
};
if(d)var A=function(b,c){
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
Howler:B,Howl:y
}
});
"undefined"!==typeof exports&&(exports.Howler=B,exports.Howl=y);
window.Howler=B;
window.Howl=y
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
var n=ig.$new("canvas");
n.width=b.width;
n.height=b.height;
var u=n.getContext("2d");
ig.System.SCALE.CRISP(n,u);
var B=ig.getVendorAttribute(u,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(u,"getImageDataHD");
var K=b.width/B,D=b.height/B;
n.width=Math.ceil(K);
n.height=Math.ceil(D);
u.drawImage(b,
0,0,K,D);
return 1===B?u.getImageData(c,d,f,g):u.getImageDataHD(c,d,f,g)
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
var n=d.requires[g];
ig.modules[n]?ig.modules[n].loaded||(f=!1):(f=!1,ig._loadScript(n,d.name))
}f&&d.body&&(ig._loadQueue.splice(c,1),d.loaded=!0,d.body(),b=!0,c--)
}if(b)ig._execModules();
else if(!ig.baked&&0==ig._waitForOnload&&0!=ig._loadQueue.length){
b=[];
for(c=0;
c<ig._loadQueue.length;
c++){
f=[];
n=ig._loadQueue[c].requires;

for(g=0;
g<n.length;
g++)d=ig.modules[n[g]],(!d||!d.loaded)&&f.push(n[g]);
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
var n=f++;
g[n]=!0;
var l=function(){
g[n]&&(b.requestAnimationFrame(l,d),c())
};
b.requestAnimationFrame(l,d);
return n
};
b.ig.clearAnimation=function(b){
delete g[b]
}
}else b.ig.setAnimation=function(c){
return b.setInterval(c,1E3/60)
},b.ig.clearAnimation=function(c){
b.clearInterval(c)
};
var n=!1,u=/xyz/.test(function(){
xyz
})?/\bparent\b/:
/.*/;
b.ig.Class=function(){

};
var B=function(b){
var c=this.prototype,d={

},f;
for(f in b)"function"==typeof b[f]&&"function"==typeof c[f]&&u.test(b[f])?(d[f]=c[f],c[f]=function(b,c){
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
}for(var c in this)"object"==typeof this[c]&&(this[c]=
ig.copy(this[c]));
this.init&&this.init.apply(this,arguments)
}return this
}var f=this.prototype;
n=!0;
var g=new this;
n=!1;
for(var q in c)g[q]="function"==typeof c[q]&&"function"==typeof f[q]&&u.test(c[q])?function(b,c){
return function(){
var d=this.parent;
this.parent=f[b];
var g=c.apply(this,arguments);
this.parent=d;
return g
}
}(q,c[q]):c[q];
d.prototype=g;
d.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=B;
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
for(var n=g.getContext("2d"),u=n.getImageData(0,0,c,d),B=0;
B<d;
B++)for(var t=0;
t<c;
t++){
var y=4*(Math.floor(B/b)*this.width+Math.floor(t/b)),A=4*(B*c+t);
u.data[A]=f.data[y];
u.data[A+1]=f.data[y+1];
u.data[A+2]=f.data[y+2];
u.data[A+3]=f.data[y+3]
}n.putImageData(u,0,0);
this.data=
g
},draw:function(b,c,d,f,g,n){
if(this.loaded){
var u=ig.system.scale;
g=(g?g:this.width)*u;
n=(n?n:this.height)*u;
ig.system.context.drawImage(this.data,d?d*u:0,f?f*u:0,g,n,ig.system.getDrawPos(b),ig.system.getDrawPos(c),g,n);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,f,g,n,u){
g=g?g:f;
if(this.loaded&&!(f>this.width||g>this.height)){
var B=ig.system.scale,t=Math.floor(f*B),y=Math.floor(g*B),A=n?-1:1,l=u?-1:1;
if(n||u)ig.system.context.save(),ig.system.context.scale(A,l);
ig.system.context.drawImage(this.data,
Math.floor(d*f)%this.width*B,Math.floor(d*f/this.width)*g*B,t,y,ig.system.getDrawPos(b)*A-(n?t:0),ig.system.getDrawPos(c)*l-(u?y:0),t,y);
(n||u)&&ig.system.context.restore();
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
for(var g=this.height+this.lineSpacing,n=0;
n<b.length;
n++)this.draw(b[n],c,d+n*g,f)
}else{
if(f==ig.Font.ALIGN.RIGHT||f==ig.Font.ALIGN.CENTER)n=this._widthForLine(b),c-=f==ig.Font.ALIGN.CENTER?n/2:n;
1!==this.alpha&&(ig.system.context.globalAlpha=this.alpha);
for(n=0;
n<b.length;
n++)f=b.charCodeAt(n),
c+=this._drawChar(f-this.firstChar,c,d);
1!==this.alpha&&(ig.system.context.globalAlpha=1);
ig.Image.drawCount+=b.length
}
},_drawChar:function(b,c,d){
if(!this.loaded||0>b||b>=this.indices.length)return 0;
var f=ig.system.scale,g=this.widthMap[b]*f,n=(this.height-2)*f;
ig.system.context.drawImage(this.data,this.indices[b]*f,0,g,n,ig.system.getDrawPos(c),ig.system.getDrawPos(d),g,n);
return this.widthMap[b]+this.letterSpacing
},_loadMetrics:function(b){
this.height=b.height-1;
this.widthMap=[];
this.indices=
[];
for(var c=ig.getImagePixels(b,0,b.height-1,b.width,1),d=0,f=0,g=0;
g<b.width;
g++){
var n=4*g+3;
0!=c.data[n]?f++:0==c.data[n]&&f&&(this.widthMap.push(f),this.indices.push(g-f),d++,f=0)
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
}var n=new Audio(f);
d&&(n.addEventListener("canplaythrough",function B(c){
n.removeEventListener("canplaythrough",B,!1);
d(b,!0,c)
},!1),n.addEventListener("error",function(c){
d(b,!0,c)
},!1));
n.preload="auto";
n.load();
this.clips[b]=[n];
if(c)for(c=1;
c<ig.Sound.channels;
c++)g=new Audio(f),g.load(),this.clips[b].push(g);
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
},jukebox:null,pausePosition:null,globalMute:!1,forceMuted:!1,muted:!1,bgmPlaying:!1,soundPlaying:!1,currentSoundPlaying:null,soundBuffer:[],voSoundLoaded:[],sfxSoundLoaded:[],SOUNDID:{

},voSoundsToLoad:[],sfxSoundsToLoad:[{
name:"staticSound",path:"media/audio/play/static"
},{
name:"openingSound",path:"media/audio/opening/opening"
},{
name:"kittyopeningSound",path:"media/audio/opening/kittyopening"
},
{
name:"button_pressedSound",path:"media/audio/button_pressed"
},{
name:"switch_anythingSound",path:"media/audio/switch_anything"
},{
name:"button_swingSound",path:"media/audio/button_swing"
},{
name:"bass_boomSound",path:"media/audio/bass_boom"
},{
name:"e_punched_1Sound",path:"media/audio/e_punched_1"
},{
name:"e_punched_2Sound",path:"media/audio/e_punched_2"
},{
name:"e_punched_3Sound",path:"media/audio/e_punched_3"
},{
name:"e_punched_4Sound",path:"media/audio/e_punched_4"
},{
name:"pain_echoSound",path:"media/audio/pain_echo"
},
{
name:"powerup_mainSound",path:"media/audio/powerup_main"
},{
name:"basic_whooshSound",path:"media/audio/basic_whoosh"
},{
name:"score_countSound",path:"media/audio/score_count"
}],debug:!1,init:function(){
ig.ua.mobile?(this.initSfx(),this.setupJukebox()):(this.initSfx(),this.setupDesktopMusic());
this.setupWindowHandler()
},allVoSoundLoaded:function(){
if(this.voSoundLoaded.length>=this.voSoundsToLoad.length){
this.debug&&console.log("Vo ready");
for(index=0;
index<this.voSoundLoaded.length;
index++)this.voSoundLoaded[index].on("end",
function(b){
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
ig.ua.mobile?(this.pausePosition=this.jukebox.player.pause(),this.bgmPlaying=!1):(this.bgmPlaying=!1,ig.music.pause())
},playBackgroundMusic:function(){
ig.ua.mobile?
(this.pausePosition?this.jukebox.player.resume(this.pausePosition):this.jukebox.player.play(this.jukebox.player.settings.spritemap.music.start,!0),this.bgmPlaying=!0):(this.bgmPlaying=!0,ig.music.play())
},playSound:function(b){
if((b=this[b])&&(!this.forceMuted||!this.muted)&&!b.isPlaying)this.soundBuffer.push(b),b.play()
},stopAllAndPlaySound:function(b){
this.stopAllSounds();
this.playSound(b)
},stopAllSounds:function(){
for(index=0;
index<this.soundBuffer.length;
index++)this.soundBuffer[index].isPlaying=
!1,this.soundBuffer.splice(0,1)[0].stop()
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
},focusBlurMute:function(){
this.forceMuted||
this.mute()
},focusBlurUnmute:function(){
this.forceMuted||this.unmute()
},setForceMuted:function(b){
this.forceMuted=b
},mute:function(){
this._muteSounds();
ig.ua.mobile?this.jukebox&&(this.jukebox.player.pause(),this.jukebox.player.setVolume(0.01)):ig.music.volume=0;
this.muted=!0
},unmute:function(){
this._unMuteSounds();
ig.ua.mobile?this.jukebox&&(this.jukebox.player.resume(),this.jukebox.player.setVolume(1)):ig.music.volume=1;
this.muted=!1
},setupWindowHandler:function(){
"true"===getQueryVariable("webview")?
($(window).focus(function(){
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
var b=function(b){
this.sfxSoundLoaded.push(this[b])
}.bind(this,
this.sfxSoundsToLoad[index].name);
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
ig.music.add("media/audio/bgm.*","bgm")
},setupJukebox:function(){
ig.ua.mobile&&(this.jukebox=new ig.Jukebox)
},
forceLoopBGM:function(){
!this.forceMuted&&this.jukebox&&this.jukebox.player&&(this.jukebox.player.getCurrentTime()||this.jukebox.player.resume(),this.jukebox.player.settings.spritemap.music&&this.jukebox.player.settings.spritemap.music.loop?this.jukebox.player.getCurrentTime()>=this.jukebox.player.settings.spritemap.music.end&&this.jukebox.player.resume(this.jukebox.player.settings.spritemap.music.start):this.jukebox.player.isPlaying&&this.jukebox.player.isPlaying.loop?this.jukebox.player.getCurrentTime()>=
this.jukebox.player.isPlaying.end&&this.jukebox.player.resume(this.jukebox.player.isPlaying.start):this.jukebox.player.backgroundMusic&&this.jukebox.player.backgroundMusic.loop&&this.jukebox.player.getCurrentTime()>=this.jukebox.player.backgroundMusic.end&&this.jukebox.player.resume(this.jukebox.player.backgroundMusic.start))
}
})
});
ig.baked=!0;

ig.module("impact.impact").requires("dom.ready","impact.loader","impact.system","impact.input","impact.sound","impact.sound-handler").defines(function(){
ig.main=function(b,c,d,f,g,n,u){
ig.system=new ig.System(b,d,f,g,n||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
ig.soundHandler=new ig.SoundHandler;
(new (u||ig.Loader)(c,ig.resources)).load()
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
for(var n in this.tiledef)n|0>this.lastSlope&&(this.lastSlope=n|0)
},trace:function(b,c,g,n,u,B){
var t={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},y=Math.ceil(Math.max(Math.abs(g),Math.abs(n))/this.tilesize);
if(1<y)for(var A=g/y,l=n/y,q=0;
q<y&&(A||l)&&!(this._traceStep(t,
b,c,A,l,u,B,g,n,q),b=t.pos.x,c=t.pos.y,t.collision.x&&(g=A=0),t.collision.y&&(n=l=0),t.collision.slope);
q++);
else this._traceStep(t,b,c,g,n,u,B,g,n,0);
return t
},_traceStep:function(b,c,g,n,u,B,t,y,A,l){
b.pos.x+=n;
b.pos.y+=u;
var q=0;
if(n){
var s=0<n?B:0,z=0>n?this.tilesize:0,q=Math.max(Math.floor(g/this.tilesize),0),L=Math.min(Math.ceil((g+t)/this.tilesize),this.height);
n=Math.floor((b.pos.x+s)/this.tilesize);
var K=Math.floor((c+s)/this.tilesize);
if(0<l||n==K||0>K||K>=this.width)K=-1;
if(0<=n&&n<this.width)for(var D=
q;
D<L&&!(-1!=K&&(q=this.data[D][K],1<q&&q<=this.lastSlope&&this._checkTileDef(b,q,c,g,y,A,B,t,K,D)));
D++)if(q=this.data[D][n],1==q||q>this.lastSlope||1<q&&this._checkTileDef(b,q,c,g,y,A,B,t,n,D)){
if(1<q&&q<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=q;
c=b.pos.x=n*this.tilesize-s+z;
y=0;
break
}
}if(u){
s=0<u?t:0;
u=0>u?this.tilesize:0;
q=Math.max(Math.floor(b.pos.x/this.tilesize),0);
z=Math.min(Math.ceil((b.pos.x+B)/this.tilesize),this.width);
D=Math.floor((b.pos.y+s)/this.tilesize);

L=Math.floor((g+s)/this.tilesize);
if(0<l||D==L||0>L||L>=this.height)L=-1;
if(0<=D&&D<this.height)for(n=q;
n<z&&!(-1!=L&&(q=this.data[L][n],1<q&&q<=this.lastSlope&&this._checkTileDef(b,q,c,g,y,A,B,t,n,L)));
n++)if(q=this.data[D][n],1==q||q>this.lastSlope||1<q&&this._checkTileDef(b,q,c,g,y,A,B,t,n,D)){
if(1<q&&q<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=q;
b.pos.y=D*this.tilesize-s+u;
break
}
}
},_checkTileDef:function(b,c,g,n,u,B,t,y,A,l){
var q=this.tiledef[c];
if(!q)return!1;
c=(q[2]-
q[0])*this.tilesize;
var s=(q[3]-q[1])*this.tilesize,z=q[4];
t=g+u+(0>s?t:0)-(A+q[0])*this.tilesize;
y=n+B+(0<c?y:0)-(l+q[1])*this.tilesize;
if(0<c*y-s*t){
if(0>u*-s+B*c)return z;
A=Math.sqrt(c*c+s*s);
l=s/A;
A=-c/A;
var L=t*l+y*A,q=l*L,L=A*L;
if(q*q+L*L>=u*u+B*B)return z||0.5>c*(y-B)-s*(t-u);
b.pos.x=g+u-q;
b.pos.y=n+B-L;
b.collision.slope={
x:c,y:s,nx:l,ny:A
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
trace:function(b,c,g,n){
return{
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b+g,y:c+n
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
for(var n=0;
n<d;
n++)this.preRenderedChunks[g][n]=this.preRenderChunk(n,g,n==d-1?b-n*this.chunkSize:this.chunkSize,g==f-1?c-g*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,
c,d,f){
var g=d/this.tilesize/ig.system.scale+1,n=f/this.tilesize/ig.system.scale+1,u=b*this.chunkSize/ig.system.scale%this.tilesize,B=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var t=ig.$new("canvas");
t.width=d;
t.height=f;
d=ig.system.context;
ig.system.context=t.getContext("2d");
for(f=0;
f<g;
f++)for(var y=0;
y<n;
y++)if(f+b<this.width&&y+c<this.height){
var A=this.data[y+c][f+b];

A&&this.tiles.drawTile(f*this.tilesize-u,y*this.tilesize-B,A-1,this.tilesize)
}ig.system.context=d;
return t
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
this.repeat&&(b%=this.width*this.tilesize*ig.system.scale,c%=this.height*this.tilesize*ig.system.scale);
var d=Math.max(Math.floor(b/
this.chunkSize),0),f=Math.max(Math.floor(c/this.chunkSize),0),g=Math.ceil((b+ig.system.realWidth)/this.chunkSize),n=Math.ceil((c+ig.system.realHeight)/this.chunkSize),u=this.preRenderedChunks[0].length,B=this.preRenderedChunks.length;
this.repeat||(g=Math.min(g,u),n=Math.min(n,B));
for(var t=0;
f<n;
f++){
for(var y=0,A=d;
A<g;
A++){
var l=this.preRenderedChunks[f%B][A%u],q=-b+A*this.chunkSize-y,s=-c+f*this.chunkSize-t;
ig.system.context.drawImage(l,q,s);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle=
"#f0f",ig.system.context.strokeRect(q,s,this.chunkSize,this.chunkSize));
this.repeat&&l.width<this.chunkSize&&q+l.width<ig.system.realWidth&&(y=this.chunkSize-l.width,g++)
}this.repeat&&l.height<this.chunkSize&&s+l.height<ig.system.realHeight&&(t=this.chunkSize-l.height,n++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),f=(this.scroll.y/this.tilesize).toInt(),g=this.scroll.x%this.tilesize,n=this.scroll.y%this.tilesize,u=-g-this.tilesize,g=ig.system.width+this.tilesize-
g,B=ig.system.height+this.tilesize-n,t=-1,n=-n-this.tilesize;
n<B;
t++,n+=this.tilesize){
var y=t+f;
if(y>=this.height||0>y){
if(!this.repeat)continue;
y=0<y?y%this.height:(y+1)%this.height+this.height-1
}for(var A=-1,l=u;
l<g;
A++,l+=this.tilesize){
b=A+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=0<b?b%this.width:(b+1)%this.width+this.width-1
}if(b=this.data[y][b])(c=this.anims[b-1])?c.draw(l,n):this.tiles.drawTile(l,n,b-1,this.tilesize)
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

},g=Math.floor(d.pos.y/this.cellSize),n=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,u=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,B=Math.floor(d.pos.x/this.cellSize);
B<n;
B++)for(var t=g;
t<u;
t++)if(b[B])if(b[B][t]){
for(var y=b[B][t],A=0;
A<y.length;
A++)d.touches(y[A])&&!f[y[A].id]&&(f[y[A].id]=!0,ig.Entity.checkPair(d,y[A]));
y.push(d)
}else b[B][t]=[d];
else b[B]={

},b[B][t]=[d]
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
n=g.getContext("2d"),u=c.tiles.width*f,B=c.tiles.height*f,t=u/c.tilesize;
n.drawImage(c.tiles.data,0,0,u,B,0,0,t,B/c.tilesize);
n=ig.$new("canvas");
n.width=c.width*f;
n.height=c.height*f;
var y=n.getContext("2d");
ig.game.clearColor&&(y.fillStyle=ig.game.clearColor,y.fillRect(0,0,u,B));
for(B=u=0;
B<c.width;
B++)for(var A=0;
A<c.height;
A++)(u=c.data[A][B])&&y.drawImage(g,Math.floor((u-1)*f%t),Math.floor((u-1)*f/t)*f,f,f,B*f,A*f,f,f);
g=ig.$new("div");
g.className="ig_debug_map_container";
g.style.width=c.width*
f+"px";
g.style.height=c.height*f+"px";
t=ig.$new("div");
t.className="ig_debug_map_screen";
t.style.width=ig.system.width/c.tilesize*f-2+"px";
t.style.height=ig.system.height/c.tilesize*f-2+"px";
this.mapScreens[d]=t;
g.appendChild(n);
g.appendChild(t);
b.container.appendChild(g)
},afterRun:function(){
for(var b=ig.system.scale,c=0;
c<this.maps.length;
c++){
var d=this.maps[c],f=this.mapScreens[c];
if(d&&f){
var g=d.scroll.x/d.tilesize,n=d.scroll.y/d.tilesize;
d.repeat&&(g%=d.width,n%=d.height);
f.style.left=g*b+
"px";
f.style.top=n*b+"px"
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
var n=ig.$new("span");
n.className="ig_debug_legend";
n.appendChild(f);
n.appendChild(document.createTextNode(c+" ("));
n.appendChild(g);
n.appendChild(document.createTextNode("ms)"));
this.container.appendChild(n);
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
bg:new ig.Image("media/graphics/backgrounds/bg_main_menu.jpg"),bar_bg:new ig.Image("media/graphics/sprites/rage_bg.png"),bar:new ig.Image("media/graphics/sprites/rage_meter.png"),loading_bar:{
offset:{
x:5,y:15
},size:{
x:231,y:7
}
},init:function(b,c){
this.parent(b,c);
ig.ua.mobile&&_SETTINGS.Ad.Mobile.Preroll.Enabled&&MobileAdInGamePreroll.Initialize()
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
this.customAnim.currentFrame<this.customAnim.sequence.length?this.customAnim.currentFrame++:this.customAnim.currentFrame=0;
this.customAnim.gotoFrame(this.customAnim.currentFrame)
},
draw:function(){
ig.system.context.font="1px Wonder";
ig.system.context.fillStyle="#000000";
ig.system.context.fillText("",0,0);
this._drawStatus+=(this.status-this._drawStatus)/5;
ig.system.context.fillStyle="#000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
this.bg.draw(0,0);
this.bar_bg.draw(0.5*ig.system.width-0.5*this.bar_bg.width,0.85*ig.system.height-0.5*this.bar_bg.height);
this.bar.draw(0.5*ig.system.width-0.5*this.bar_bg.width,0.85*ig.system.height-0.5*this.bar_bg.height,0,
0,this.loading_bar.offset.x+this.loading_bar.size.x*this._drawStatus,this.bar.height)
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

},n={

},u={

},B=0,t=!1,y=!1,A=!1;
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
A=b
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
B=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
y=!0;
t=new ig.Timer;
for(var d in c)this.initEnd(d,c,n);
for(d in n)this.initStart(d,n,b,g),this.initDelta(d,u,b,n)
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
if(!y)return!1;
if(this.delay){
if(t.delta()<this.delay)return;
this.delay=0;
t.reset()
}if(this.paused||this.complete)return!1;
var c=(t.delta()+B)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in u)this.propUpdate(property,b,g,u,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
A&&A.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in g)this.propSet(property,g,b);
B=0;
t.reset();
-1!=this.loopNum&&this.loopNum--
}else if(this.loop==ig.Tween.Loop.Reverse){
c={

};
d={

};
ig.merge(c,n);
ig.merge(d,g);
ig.merge(g,c);
ig.merge(n,d);
for(property in n)this.initDelta(property,u,b,n);
B=0;
t.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
B+=t.delta()
};
this.resume=function(){
this.paused=
!1;
t.reset()
};
this.stop=function(b){
b&&(this.loop=this.complete=this.paused=!1,B+=d,this.update());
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
resources:["media/audio/bgm.mp3","media/audio/bgm.ogg"],autoplay:"music",spritemap:{
music:{
start:0,end:19.718,loop:!0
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
this.currentAnim&&this.currentAnim.draw(0,0);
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
var n=window.innerHeight/mobileHeight,u=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*u);
$("#"+g.id).css("top",this.pos.y*n);
$("#"+g.id).css("width",this.size.x*u);
$("#"+g.id).css("height",this.size.y*n)
}else n=w/2-destW/2,u=h/2-destH/2,console.log(n,u),$("#"+g.id).css("left",n+this.pos.x*multiplier),$("#"+g.id).css("top",u+this.pos.y*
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
_SETTINGS.Branding.Logo.LinkEnabled&&(console.log("logo link enabled"),this.checkClickableLayer(b,_SETTINGS.Branding.Logo.Link,!0));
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
var n=window.innerHeight/mobileHeight,u=window.innerWidth/
mobileWidth;
$("#"+g.id).css("left",this.pos.x*u);
$("#"+g.id).css("top",this.pos.y*n);
$("#"+g.id).css("width",this.size.x*u);
$("#"+g.id).css("height",this.size.y*n)
}else n=w/2-destW/2,u=h/2-destH/2,console.log(n,u),$("#"+g.id).css("left",n+this.pos.x*multiplier),$("#"+g.id).css("top",u+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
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
gravityFactor:0,logo:new ig.AnimationSheet("media/graphics/sprites/btn_more_games.png",70,66),size:{
x:70,y:66
},zIndex:750,init:function(b,c,d){
this.parent(b,c,d);
"undefined"==typeof wm&&(_SETTINGS.MoreGames.Enabled?(d?(console.log("settings found ... using that div layer name"),d=d.div_layer_name):d="more-games",console.log("div_layer_name:",d),this.checkClickableLayer(d,
_SETTINGS.MoreGames.Link,!0)):this.kill());
this.anims.idle=new ig.Animation(this.logo,0,[0],!0);
this.currentAnim=this.anims.idle;
this.pos.y=ig.system.height+this.size.y;
this.tweenTo(b,c)
},tweenTo:function(b,c){
this.tween({
pos:{
x:b,y:c
}
},0.25,{
easing:ig.Tween.Easing.Exponential.EaseOut
}).start()
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==b)return console.log("clickable layer already exists ..."),!0;
console.log("doesnt exist yet ...");
return!1
},checkClickableLayer:function(b,
c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,f){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var n=window.innerHeight/mobileHeight,u=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*
u);
$("#"+g.id).css("top",this.pos.y*n);
$("#"+g.id).css("width",this.size.x*u);
$("#"+g.id).css("height",this.size.y*n)
}else n=document.getElementById("game").offsetLeft,u=document.getElementById("game").offsetTop,$("#"+g.id).css("left",n+this.pos.x*multiplier),$("#"+g.id).css("top",u+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
f?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+
"'></a>"):$("#"+g.id).html("<a href='"+c+"'><img style='width:100%;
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
this.kittyImage.drawTile(ig.system.width/2-this.kittyImage.width/
8,ig.system.height/2-this.kittyImage.height/4,this.kittyAnim,218,325);
this.kittyTitleImage.drawTile(ig.system.width/2-this.kittyTitleImage.width/2,ig.system.height/2+this.kittyImage.height/4+10,this.kittyAnim,380,37);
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
this.isClicking&&!this.firstClick&&"function"==typeof b.clicked&&(b.clicked(),this.firstClick=b);
this.firstClick&&!this.isReleased&&"function"==typeof b.clicking&&
b.clicking();
this.isReleased&&("function"==typeof this.firstClick.released&&this.firstClick.released(),this.firstClick=!1)
},update:function(){
if(ig.ua.mobile){
var b=window.innerHeight/mobileHeight;
this.pos.x=ig.input.mouse.x/(window.innerWidth/mobileWidth)-this.size.x/2+ig.game.screen.x;
this.pos.y=ig.input.mouse.y/b-this.size.y/2
}else this.pos.x=ig.input.mouse.x/multiplier-this.size.x/2+ig.game.screen.x,this.pos.y=ig.input.mouse.y/multiplier-this.size.y/2;
var b=null,c=-1;
for(a=this.objectArray.length-
1;
-1<a;
a--)this.objectArray[a].zIndex>c&&(c=this.objectArray[a].zIndex,b=this.objectArray[a]);
null!=b?("close"==b.name&&console.log(b),null!=this.hoveringItem&&"function"==typeof this.hoveringItem.idle&&this.hoveringItem!=b&&(this.hoveringItem.idle(),this.firstClick=!1),this.hoveringItem=b,this.clickObject(b),this.objectArray=[]):null!=this.hoveringItem&&"function"==typeof this.hoveringItem.idle&&(this.hoveringItem.idle(),this.hoveringItem=null,this.firstClick=!1);
this.isClicking=ig.input.pressed("click");

this.isReleased=ig.input.released("click")
}
})
});
ig.baked=!0;
ig.module("game.entities.pointer-selector").requires("game.entities.pointer").defines(function(){
EntityPointerSelector=EntityPointer.extend({
zIndex:1E3,_wmDrawBox:!0,_wmBoxColor:"rgba(0, 0, 255, 0.7)",size:{
x:22,y:22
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
var n=w/2-destW/2,u=h/
2-destH/2;
w==mobileWidth?($("#"+g.id).css("left",this.pos.x),$("#"+g.id).css("top",this.pos.y)):($("#"+g.id).css("left",n+this.pos.x*multiplier),$("#"+g.id).css("top",u+this.pos.y*multiplier));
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

ig.module("game.entities.button").requires("impact.entity").defines(function(){
EntityButton=ig.Entity.extend({
type:ig.Entity.TYPE.B,buttonImg:null,offset:{
x:0,y:0
},size:{
x:0,y:0
},zIndex:1E4,init:function(b,c,d){
this.parent(b,c,d);
this.size.x!==this.buttonImg.width&&(this.size.x=this.buttonImg.width);
this.size.y!==this.buttonImg.height&&(this.size.y=this.buttonImg.height);
this.pos.x-=0.5*this.size.x;
this.pos.y-=0.5*this.size.y
},tweenTo:function(b,c){
this.tween({
pos:{
x:b,y:c
}
},0.25,{
easing:ig.Tween.Easing.Exponential.EaseOut
}).start()
},
idle:function(){
0!==this.offset.y&&(this.offset.y=0)
},clicking:function(){
!this.locked&&-2!==this.offset.y&&(this.offset.y=-2)
},clicked:function(){
if(!this.locked)try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button_pressedSound)
}catch(b){
console.log(b)
}
},released:function(){
0!==this.offset.y&&(this.offset.y=0)
},draw:function(){
this.buttonImg&&ig.system.context.drawImage(this.buttonImg.data,0,0,this.buttonImg.width,this.buttonImg.height,this.pos.x-this.offset.x,this.pos.y-this.offset.y,this.buttonImg.width,
this.buttonImg.height)
}
});
EntityButtonSound=EntityButton.extend({
soundOnImage:new ig.Image("media/graphics/sprites/button_sound_on.png"),soundOffImage:new ig.Image("media/graphics/sprites/button_sound_off.png"),init:function(b,c,d){
this.updateImage();
this.parent(b,c,d);
this.pos.y=-this.size.y;
this.tweenTo(b-0.5*this.size.x,c-0.5*this.size.y)
},updateImage:function(){
this.buttonImg=ig.soundHandler.forceMuted?this.soundOffImage:this.soundOnImage
},released:function(){
this.parent();
this.locked||(ig.soundHandler.forceMuted?
ig.soundHandler.unmute():ig.soundHandler.mute(),ig.soundHandler.forceMuted=!ig.soundHandler.forceMuted,this.updateImage(),ig.game.playerStats.soundMuted=ig.soundHandler.forceMuted,ig.game.submitStats())
}
});
EntityButtonBack=EntityButton.extend({
buttonImg:new ig.Image("media/graphics/sprites/button_previous.png"),init:function(b,c,d){
this.parent(b,c,d);
this.pos.y=-this.size.y;
this.tweenTo(b-0.5*this.size.x,c-0.5*this.size.y)
},released:function(){
this.parent();
this.locked||(ig.game.director.jumpTo(LevelMainMenu),
this.locked=!0)
}
});
EntityButtonPlay=EntityButton.extend({
buttonImg:new ig.Image("media/graphics/sprites/button_play.png"),backUpbuttonImg:new ig.Image("media/graphics/sprites/button_play.png"),init:function(b,c,d){
this.parent(b,c,d);
this.control instanceof EntityShopControl||(this.pos.x=-this.size.x,this.tweenTo(b-0.5*this.size.x,c-0.5*this.size.y))
},hide:function(){
this.buttonImg=null
},show:function(){
this.buttonImg=this.backUpbuttonImg
},released:function(){
this.parent();
if(!this.locked){
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.bass_boomSound)
}catch(b){
console.log(b)
}ig.game.director.jumpTo(LevelGame);

this.locked=!0
}
}
});
EntityButtonTutorial=EntityButton.extend({
buttonImg:new ig.Image("media/graphics/sprites/button_tutorial.png"),init:function(b,c,d){
this.parent(b,c,d);
this.pos.y=ig.system.height+this.size.y;
this.tweenTo(b-0.5*this.size.x,c-0.5*this.size.y)
},released:function(){
this.parent();
if(!this.locked){
ig.game.playerStats.playedTutorial=!1;
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.bass_boomSound)
}catch(b){
console.log(b)
}ig.game.director.jumpTo(LevelGame);
this.locked=!0
}
}
});
EntityButtonShop=
EntityButton.extend({
buttonImg:new ig.Image("media/graphics/sprites/button_shop.png"),init:function(b,c,d){
this.parent(b,c,d);
this.pos.y=ig.system.height+this.size.y;
this.tweenTo(b-0.5*this.size.x,c-0.5*this.size.y)
},released:function(){
this.parent();
this.locked||(ig.game.director.jumpTo(LevelShop),this.locked=!0)
}
});
EntityButtonShopPrevious=EntityButton.extend({
buttonImg:new ig.Image("media/graphics/sprites/button_previous.png"),released:function(){
this.parent();
this.locked||this.control.prepareHero(-1)
}
});

EntityButtonShopNext=EntityButton.extend({
buttonImg:new ig.Image("media/graphics/sprites/button_next.png"),released:function(){
this.parent();
this.locked||this.control.prepareHero(1)
}
})
});
ig.baked=!0;

ig.module("game.entities.zoom-text").requires("impact.entity").defines(function(){
EntityZoomText=ig.Entity.extend({
minScale:0.1,maxScale:1,scaleRate:0.1,destPos:{
x:null,y:null
},zIndex:1E4,init:function(b,c,d){
this.parent(b,c,d);
this.setPivot(this.pos.x,this.pos.y);
this.animSheet&&(this.addAnim("idle",0.25,[0],!1),this.scale.x=this.minScale,this.scale.y=this.minScale,this.setScale(),this.size.x=this.animSheet.width*this.scale.x,this.size.y=this.animSheet.height*this.scale.y);
this.setPosition();
ig.game.sortEntitiesDeferred()
},
setPivot:function(b,c){
this.destPos.x=b;
this.destPos.y=c
},setPosition:function(){
this.pos.x!==this.destPos.x-0.5*this.size.x&&(this.dx||(this.dx=this.destPos.x-0.5*this.size.x-this.pos.x),this.pos.x=this.destPos.x-0.5*this.size.x);
this.pos.y!==this.destPos.y-0.5*this.size.y&&(this.dy||(this.dy=this.destPos.y-0.5*this.size.y-this.pos.y),this.pos.y=this.destPos.y-0.5*this.size.y)
},update:function(){
this.parent();
if(this.scale.x!==this.maxScale){
var b=this.scale.x+this.scaleRate;
b>this.maxScale&&(b=
this.maxScale);
this.scale.x=b;
this.scale.y=this.scale.x;
this.setScale();
this.size.x=this.animSheet.width*this.scale.x;
this.size.y=this.animSheet.height*this.scale.y;
this.setPosition()
}else this.control instanceof EntityGameOverControl&&(this.control.showScore||this.control.startShowScore())
}
})
});
ig.baked=!0;

ig.module("game.entities.foreground").requires("impact.entity").defines(function(){
EntityForeground=ig.Entity.extend({
zIndex:1,init:function(b,c,d){
this.parent(b,c,d);
this.animSheet&&(this.size.x=this.animSheet.width,this.size.y=this.animSheet.height,this.addAnim("idle",1,[0],!0))
},ready:function(){
this.float()
},"float":function(){
var b=this.tween({
pos:{
y:-2
}
},1.25,{
easing:ig.Tween.Easing.Linear.EaseNone
}),c=this.tween({
pos:{
y:3
}
},1.25,{
easing:ig.Tween.Easing.Linear.EaseNone
});
b.chain(c);
c.chain(b);

b.start()
}
})
});
ig.baked=!0;

ig.module("game.entities.effect").requires("impact.entity").defines(function(){
EntityEffect=ig.Entity.extend({
zIndex:100,fadingRate:0.05,init:function(b,c,d){
this.parent(b,c,d);
this.animSheet&&(this.size.x=this.animSheet.width,this.size.y=this.animSheet.height);
this.pos.x-=0.5*this.size.x;
this.pos.y-=0.5*this.size.y
},update:function(){
this.parent();
if(this.currentAnim&&this.currentAnim.loopCount)if(0<this.currentAnim.alpha){
1<this.currentAnim.alpha&&(this.currentAnim.alpha=1);
var b=this.currentAnim.alpha-
this.fadingRate;
0>b&&(b=0);
this.currentAnim.alpha=b
}else this.currentAnim.alpha=0,this.kill()
}
});
EntityEffectPunch=EntityEffect.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/effect_punch.png",63,63),effectDuration:0.03,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",this.effectDuration,[0],!0);
this.currentAnim.angle=this.angle;
this.tween({
pos:{
x:this.hero.punchPivot[this.direction].x-0.5*this.size.x,y:this.hero.punchPivot[this.direction].y-0.5*this.size.y
}
},this.effectDuration,
{

}).start();
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button_swingSound)
}catch(f){
console.log(f)
}
}
});
EntityEffectSmoke=EntityEffect.extend({
offset:{
x:-14,y:-7
},animSheet:new ig.AnimationSheet("media/graphics/sprites/effect_smoke.png",140,120),effectDuration:0.05,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",this.effectDuration,[0,1,2,3,4,5,6,7],!0);
this.currentAnim.angle=this.angle
}
});
EntityEffectParticle=EntityEffect.extend({
zIndex:150,animSheet:new ig.AnimationSheet("media/graphics/sprites/effect_particle.png",
33,33),effectDuration:0.24,angularVelocity:3.6,minScale:0.2,maxScale:0.9,scaleRate:0.01,maxVel:{
x:64,y:64
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",this.effectDuration,[0],!0);
this.currentAnim.angle=this.angle;
this.currentAnim.angle=0.8;
this.scale.x=0.6+Math.random()*(this.maxScale-0.6);
this.scale.y=this.scale.x;
this.setScale();
this.vel.x=this.id*(Math.random()-Math.random());
this.vel.y=this.id*(Math.random()-Math.random())
},update:function(){
this.parent();
0>this.currentAnim.angle?
this.currentAnim.angle-=this.angularVelocity.toRad():0<this.currentAnim.angle?this.currentAnim.angle+=this.angularVelocity.toRad():(this.currentAnim.angle=0,this.currentAnim.angle=0.5>Math.random()?this.currentAnim.angle-this.angularVelocity.toRad():this.currentAnim.angle+this.angularVelocity.toRad());
this.scale.x>this.minScale&&(this.scale.x-=this.scaleRate);
this.scale.y>this.minScale&&(this.scale.y-=this.scaleRate);
this.scale.x!==this.scale.y&&(this.scale.x=0.5*(this.scale.x+this.scale.y),this.scale.y=
this.scale.x);
this.scale.x>this.maxScale&&(this.scale.x=this.maxScale);
this.scale.x<this.minScale&&(this.scale.x=this.minScale);
this.scale.x!==this.prevScale&&(this.setScale(),this.prevScale=0.5*(this.scale.x+this.scale.y))
}
});
EntityEffectUlti=EntityEffect.extend({
checkAgainst:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/effect_ulti.png",85,85),maxVel:{
x:512,y:512
},effectDuration:3,init:function(b,c,d){
switch(ig.game.playerStats.currentHeroID){
case 0:this.offset.x=0;
this.offset.y=
0;
break;
case 1:this.offset.x=0;
this.offset.y=0;
break;
case 2:this.offset.x=0;
this.offset.y=0;
break;
case 3:this.offset.x=0;
this.offset.y=0;
break;
case 4:this.offset.x=0,this.offset.y=0
}this.size.x-=2*this.offset.x;
this.size.y-=2*this.offset.y;
this.parent(b,c,d);
this.addAnim("idle",this.effectDuration,[ig.game.playerStats.currentHeroID],!0);
this.currentAnim.angle=this.angle;
this.vel.x*=this.maxVel.x;
this.vel.y*=this.maxVel.y
},check:function(b){
b instanceof EntityEnemy&&(b.dying||b.die(this.direction))
},
update:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.rage").requires("impact.entity").defines(function(){
EntityRage=ig.Entity.extend({
zIndex:1E3,size:{
x:276,y:50
},bg:new ig.Image("media/graphics/sprites/rage_bg.png"),meter:new ig.Image("media/graphics/sprites/rage_meter.png"),maxRage:100,currentRage:0,rageMeter:{
offset:{
x:5,y:15
},size:{
x:231,y:7
}
},reduceRate:0.1,init:function(b,c,d){
this.parent(b,c,d);
this.pos.x-=0.5*this.size.x;
this.reduceRate-=0.02*ig.game.playerStats.currentHeroID
},resetRage:function(){
this.currentRage=0;

try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.basic_whooshSound)
}catch(b){
console.log(b)
}
},addRage:function(b){
b=this.currentRage+b;
b>this.maxRage&&(b=this.maxRage);
0>b&&(b=0);
this.currentRage=b;
this.currentRage>=this.maxRage&&(this.hero.startCastUlti(),this.resetRage())
},update:function(){
this.parent();
this.pos.x=0.5*ig.system.width-0.5*this.size.x;
this.pos.y=60;
this.addRage(-this.reduceRate)
},draw:function(){
this.parent();
this.bg.draw(this.pos.x,this.pos.y);
0<this.currentRage&&this.meter.draw(this.pos.x,
this.pos.y,0,0,this.rageMeter.offset.x+this.rageMeter.size.x*this.currentRage/this.maxRage,this.meter.height)
}
})
});
ig.baked=!0;

ig.module("game.entities.hero").requires("impact.entity","game.entities.effect","game.entities.rage").defines(function(){
EntityHero=ig.Entity.extend({
canPunch:!1,punchDuration:0.15,isSwipe:!1,swipeThreshold:22,punchPivot:{
down:{
x:241,y:376,angle:0.5*Math.PI,zIndex:100
},up:{
x:241,y:275,angle:-0.5*Math.PI,zIndex:40
},right:{
x:302,y:324,angle:0,zIndex:100
},left:{
x:180,y:324,angle:Math.PI,zIndex:100
}
},zIndex:50,maxVel:{
x:512,y:512
},neighbor:{
down:null,up:null,right:null,left:null
},rageValue:5,ultiDuration:1,
ultiCastNumber:3,castingUlti:!1,dieDuration:3,init:function(b,c,d){
this.parent(b,c,d);
this.animSheet&&(this.size.x=this.animSheet.width,this.size.y=this.animSheet.height);
this.pos.x-=0.5*this.size.x;
this.pos.y-=0.5*this.size.y;
this.control instanceof EntityGameControl&&!this.rageBar&&(this.rageBar=ig.game.spawnEntity(EntityRage,ig.game.screen.x+0.5*ig.system.width,ig.game.screen.y+60,{
hero:this
}));
this.canPunch=!0
},punch:function(b){
this.canPunch=!1;
this.currentAnim=this.anims["punch-"+b].rewind();

var c=0.25*this.size.x,d=0.25*this.size.y;
switch(b){
case "down":c*=0;
d*=1;
this.neighbor.down&&(this.control.cameraShake(0,10),this.neighbor.down.die(),this.rageBar.addRage(this.rageValue));
break;
case "up":c*=0;
d*=-1;
this.neighbor.up&&(this.control.cameraShake(0,-10),this.neighbor.up.die(),this.rageBar.addRage(this.rageValue));
break;
case "right":c*=1;
d*=0;
this.neighbor.right&&(this.control.cameraShake(10,0),this.neighbor.right.die(),this.rageBar.addRage(this.rageValue));
break;
case "left":c*=-1,d*=
0,this.neighbor.left&&(this.control.cameraShake(-10,0),this.neighbor.left.die(),this.rageBar.addRage(this.rageValue))
}ig.game.spawnEntity(EntityEffectPunch,this.control.heroPivot.x+c,this.control.heroPivot.y+d,{
hero:this,zIndex:this.punchPivot[b].zIndex,direction:b,angle:this.punchPivot[b].angle
});
ig.game.sortEntitiesDeferred();
this.canPunch=!0
},swipe:function(){
var b=ig.game.pointer.pos.x-this.tapStartPoint.x,c=ig.game.pointer.pos.y-this.tapStartPoint.y,d=Math.abs(b),f=Math.abs(c);
Math.max(d,f)>
this.swipeThreshold&&(d>f?0<b?this.punch("right"):this.punch("left"):0<c?this.punch("down"):this.punch("up"),this.isSwipe=!1)
},die:function(b){
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.pain_echoSound)
}catch(c){
console.log(c)
}ig.game.spawnEntity(EntityEffectSmoke,this.pos.x+0.5*this.size.x,this.pos.y+0.5*this.size.y);
this.currentAnim=this.anims.die;
this.zIndex=90;
ig.game.sortEntitiesDeferred();
this.dying=!0;
this.canPunch=this.isSwipe=!1;
this.control.endGame();
switch(b){
case "left":this.vel.x=
1;
break;
case "up":this.vel.y=1;
break;
case "right":this.vel.x=-1;
break;
case "down":this.vel.y=-1
}0===this.vel.x&&(this.vel.x=Math.random()-Math.random());
0===this.vel.y&&(this.vel.y=Math.random()-Math.random());
this.control.cameraShake(20*this.vel.x,20*this.vel.y);
this.vel.x*=512;
this.vel.y*=512
},kill:function(){
this.control.gameOver();
this.parent()
},startCastUlti:function(){
this.currentAnim=this.anims.ulti.rewind();
this.castingUlti=!0;
this.canPunch=!1;
this.nextUltiStartTime=this.control.gameTimer.delta();

this.ultiCasted=0;
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.powerup_mainSound)
}catch(b){
console.log(b)
}
},stopCastUlti:function(){
this.currentAnim=this.anims.idle.rewind();
this.castingUlti=!1;
this.canPunch=!0;
this.nextUltiStartTime=null;
this.ultiCasted=0
},castUlti:function(){
for(direction in this.punchPivot){
var b={
x:0,y:0
};
switch(direction){
case "left":b.x=-1;
break;
case "up":b.y=-1;
break;
case "right":b.x=1;
break;
case "down":b.y=1
}ig.game.spawnEntity(EntityEffectUlti,this.punchPivot[direction].x,
this.punchPivot[direction].y,{
hero:this,direction:direction,angle:this.punchPivot[direction].angle,zIndex:this.punchPivot[direction].zIndex,vel:b
})
}ig.game.sortEntitiesDeferred()
},update:function(){
this.parent();
this.dying?(this.currentAnim.angle-=(0.015625*(this.vel.x+this.vel.y)).toRad(),this.pos.x<-1.2*this.size.x&&this.kill(),this.pos.x>ig.system.width+1.2*this.size.x&&this.kill(),this.pos.y<-1.2*this.size.y&&this.kill(),this.pos.y>ig.system.height+1.2*this.size.y&&this.kill()):(this.castingUlti&&
this.nextUltiStartTime<this.control.gameTimer.delta()&&this.ultiCasted<=this.ultiCastNumber&&(this.castUlti(),this.ultiCasted++,this.ultiCasted<this.ultiCastNumber?this.nextUltiStartTime+=this.ultiDuration/this.ultiCastNumber:this.stopCastUlti()),this.currentAnim!==this.anims.idle?(ig.ua.mobile||(this.canPunch=!1),this.currentAnim.loopCount&&(this.currentAnim=this.anims.idle.rewind(),this.canPunch=!0)):this.canPunch=!0,this.canPunch&&(ig.input.pressed("down")?this.punch("down"):ig.input.pressed("up")?
this.punch("up"):ig.input.pressed("right")?this.punch("right"):ig.input.pressed("left")&&this.punch("left"),ig.ua.mobile&&(ig.input.pressed("click")?this.isSwipe=!0:ig.input.state("click")?this.isSwipe&&(this.tapStartPoint||(this.tapStartPoint={
x:ig.game.pointer.pos.x,y:ig.game.pointer.pos.y
}),this.swipe()):(this.isSwipe=!1,this.tapStartPoint=null))))
}
});
EntityHeroNinja=EntityHero.extend({
offset:{
x:0,y:0
},animSheet:new ig.AnimationSheet("media/graphics/sprites/hero_ninja.png",62,57),init:function(b,
c,d){
this.parent(b,c,d);
this.addAnim("idle",0.25,[0,1,2,3],!1);
this.addAnim("punch-down",this.punchDuration,[4],!0);
this.addAnim("punch-up",this.punchDuration,[5],!0);
this.addAnim("punch-right",this.punchDuration,[6],!0);
this.addAnim("punch-left",this.punchDuration,[7],!0);
this.addAnim("ulti",this.ultiDuration,[8],!0);
this.addAnim("die",this.dieDuration,[8],!0)
}
});
EntityHeroBruceLee=EntityHero.extend({
offset:{
x:0,y:0
},animSheet:new ig.AnimationSheet("media/graphics/sprites/hero_bruce_lee.png",63,
58),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.25,[0,1,2,3],!1);
this.addAnim("punch-down",this.punchDuration,[4],!0);
this.addAnim("punch-up",this.punchDuration,[5],!0);
this.addAnim("punch-right",this.punchDuration,[6],!0);
this.addAnim("punch-left",this.punchDuration,[7],!0);
this.addAnim("ulti",this.ultiDuration,[8],!0);
this.addAnim("die",this.dieDuration,[8],!0)
}
});
EntityHeroKnight=EntityHero.extend({
offset:{
x:0,y:0
},animSheet:new ig.AnimationSheet("media/graphics/sprites/hero_knight.png",
69,62),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.25,[0,1,2,3],!1);
this.addAnim("punch-down",this.punchDuration,[4],!0);
this.addAnim("punch-up",this.punchDuration,[5],!0);
this.addAnim("punch-right",this.punchDuration,[6],!0);
this.addAnim("punch-left",this.punchDuration,[7],!0);
this.addAnim("ulti",this.ultiDuration,[8],!0);
this.addAnim("die",this.dieDuration,[8],!0)
}
});
EntityHeroSamurai=EntityHero.extend({
offset:{
x:0,y:0
},animSheet:new ig.AnimationSheet("media/graphics/sprites/hero_samurai.png",
136,91),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.25,[0,1,2,3],!1);
this.addAnim("punch-down",0.5*this.punchDuration,[4,5],!0);
this.addAnim("punch-up",0.5*this.punchDuration,[6,7],!0);
this.addAnim("punch-right",0.5*this.punchDuration,[8,9],!0);
this.addAnim("punch-left",0.5*this.punchDuration,[10,11],!0);
this.addAnim("ulti",this.ultiDuration,[12],!0);
this.addAnim("die",this.dieDuration,[12],!0)
}
});
EntityHeroIronBot=EntityHero.extend({
offset:{
x:0,y:0
},animSheet:new ig.AnimationSheet("media/graphics/sprites/hero_iron_bot.png",
64,61),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.25,[0,1,2,3],!1);
this.addAnim("punch-down",this.punchDuration,[4],!0);
this.addAnim("punch-up",this.punchDuration,[5],!0);
this.addAnim("punch-right",this.punchDuration,[6],!0);
this.addAnim("punch-left",this.punchDuration,[7],!0);
this.addAnim("ulti",this.ultiDuration,[8],!0);
this.addAnim("die",this.dieDuration,[8],!0)
}
})
});
ig.baked=!0;

ig.module("game.entities.main-menu-control").requires("impact.entity","game.entities.pointer","game.entities.button","game.entities.zoom-text","game.entities.foreground","game.entities.hero","game.entities.button-more-games").defines(function(){
EntityMainMenuControl=ig.Entity.extend({
bg:[new ig.Image("media/graphics/backgrounds/bg_level_1.jpg"),new ig.Image("media/graphics/backgrounds/bg_level_2.jpg"),new ig.Image("media/graphics/backgrounds/bg_level_3.jpg"),new ig.Image("media/graphics/backgrounds/bg_level_4.jpg"),
new ig.Image("media/graphics/backgrounds/bg_level_5.jpg")],fg:[new ig.AnimationSheet("media/graphics/foregrounds/fg_level_1.png",480,640),new ig.AnimationSheet("media/graphics/foregrounds/fg_level_2.png",480,640),new ig.AnimationSheet("media/graphics/foregrounds/fg_level_3.png",480,640),new ig.AnimationSheet("media/graphics/foregrounds/fg_level_4.png",480,640),new ig.AnimationSheet("media/graphics/foregrounds/fg_level_5.png",480,640)],heroPivot:{
x:242,y:319
},init:function(b,c,d){
this.parent(b,c,d)
},
ready:function(){
ig.game.spawnPointer();
this.title||(this.title=ig.game.spawnEntity(EntityTextLeaveMeAlone,0.5*ig.system.width,0.14921875*ig.system.height,{
control:this
}));
switch(ig.game.playerStats.currentHeroID){
case 1:this.hero||(this.hero=ig.game.spawnEntity(EntityHeroBruceLee,this.heroPivot.x,this.heroPivot.y,{
control:this
}));
break;
case 2:this.hero||(this.hero=ig.game.spawnEntity(EntityHeroKnight,this.heroPivot.x,this.heroPivot.y,{
control:this
}));
break;
case 3:this.hero||(this.hero=ig.game.spawnEntity(EntityHeroSamurai,
this.heroPivot.x,this.heroPivot.y,{
control:this
}));
break;
case 4:this.hero||(this.hero=ig.game.spawnEntity(EntityHeroIronBot,this.heroPivot.x,this.heroPivot.y,{
control:this
}));
break;
default:this.hero||(this.hero=ig.game.spawnEntity(EntityHeroNinja,this.heroPivot.x,this.heroPivot.y,{
control:this
}))
}this.foreground||(this.foreground=ig.game.spawnEntity(EntityForeground,0,0,{
control:this,animSheet:this.fg[ig.game.playerStats.currentHeroID]
}));
this.soundButton||(this.soundButton=ig.game.spawnEntity(EntityButtonSound,
437.5,38.5));
this.playButton||(this.playButton=ig.game.spawnEntity(EntityButtonPlay,0.5*ig.system.width,510.5));
this.tutorialButton||(this.tutorialButton=ig.game.spawnEntity(EntityButtonTutorial,160,581));
_SETTINGS.MoreGames.Enabled&&!this.moreGamesButton&&(this.moreGamesButton=ig.game.spawnEntity(EntityButtonMoreGames,0.5*ig.system.width-35,548,{
div_layer_name:"more-games"
}));
this.shopButton||(this.shopButton=ig.game.spawnEntity(EntityButtonShop,320,581))
},draw:function(){
ig.system.context.drawImage(this.bg[ig.game.playerStats.currentHeroID].data,
ig.game.screen.x-10,ig.game.screen.y-10,ig.system.width+20,ig.system.height+20)
}
});
EntityTextLeaveMeAlone=EntityZoomText.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/text_leave_me_alone.png",269,103),size:{
x:269,y:103
}
})
});
ig.baked=!0;
ig.module("game.levels.mainMenu").requires("impact.image","game.entities.main-menu-control").defines(function(){
LevelMainMenu={
entities:[{
type:"EntityMainMenuControl",x:-50,y:-50
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.enemy").requires("impact.entity").defines(function(){
EntityEnemy=ig.Entity.extend({
type:ig.Entity.TYPE.B,zIndex:60,fadingRate:0.015625,maxVel:{
x:700,y:700
},minParticle:3,maxParticle:5,score:1,init:function(b,c,d){
this.parent(b,c,d);
this.fadingRate/=this.control.enemyUpdateInterval;
this.animSheet&&(this.size.x=this.animSheet.width,this.size.y=this.animSheet.height,this.addAnim("up",0.25,[0,1,2,3],!1),this.addAnim("down",0.25,[4,5,6,7],!1),this.addAnim("right",0.25,[8,9,10,
11],!1));
this.pos.x-=0.5*this.size.x;
this.pos.y-=0.5*this.size.y;
this.path&&"up"===this.path&&(this.zIndex=40,ig.game.sortEntitiesDeferred())
},kill:function(){
this.control.playingTutorial&&!this.control.playedTutorialRight&&"right"===this.path&&(this.control.playedTutorialRight=!0);
this.parent()
},die:function(){
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID["e_punched_"+Math.floor(1+4*Math.random())+"Sound"])
}catch(b){
console.log(b)
}this.control.playingTutorial&&(!this.control.playedTutorialUp&&
"up"===this.path&&(this.control.playedTutorialUp=!0),!this.control.playedTutorialDown&&"down"===this.path&&(this.control.playedTutorialDown=!0),!this.control.playedTutorialLeft&&"left"===this.path&&(this.control.playedTutorialLeft=!0),"right"!==this.path?this.control.spawnedTutorialEnemy=!1:this.control.tutorialText=null,ig.ua.mobile?(this.control.tutorialFinger.kill(),this.control.tutorialFinger=null):(this.control.tutorialKeyboard.kill(),this.control.tutorialKeyboard=null));
this.control.counter.addScore(this.score);

ig.game.score>=this.control.nextSpeedUpCount&&this.control.speedUpGame();
var c=this.minParticle+Math.floor(Math.random()*(this.maxParticle-this.minParticle));
if(0<c){
for(var d=0;
d<c;
d++)ig.game.spawnEntity(EntityEffectParticle,this.pos.x+0.5*this.size.x+d*(Math.random()-Math.random()),this.pos.y+0.5*this.size.y+d*(Math.random()-Math.random()),{
angle:Math.random()*Math.PI-Math.random()*Math.PI
});
ig.game.sortEntitiesDeferred()
}this.zIndex=90;
ig.game.sortEntitiesDeferred();
this.dying=!0;
this.control.hero.neighbor[this.path]=
null;
this.stepTween&&this.stepTween.stop();
switch(this.path){
case "left":this.vel.x=-1;
break;
case "up":this.vel.y=-1;
break;
case "right":this.vel.x=1;
break;
case "down":this.vel.y=1
}0===this.vel.x&&(this.vel.x=Math.random()-Math.random());
0===this.vel.y&&(this.vel.y=Math.random()-Math.random());
this.vel.x*=700;
this.vel.y*=700
},becomeNeighbor:function(){
this.control.hero.neighbor[this.path]=this
},step:function(){
if(this.pathID<this.control.enemyPivot[this.path].length-1){
var b=this.control.enemyPivot[this.path][this.pathID+
1];
this.stepTween=this.tween({
pos:{
x:b.x-0.5*this.size.x,y:b.y-0.5*this.size.y
}
},0.25*this.control.enemyUpdateInterval,{
easing:ig.Tween.Easing.Exponential.EaseOut,onComplete:function(){
this.pathID++
}.bind(this)
})
}else b=this.control.heroPivot,this.stepTween=this.tween({
pos:{
x:b.x-0.5*this.size.x,y:b.y-0.5*this.size.y
}
},0.25*this.control.enemyUpdateInterval,{
easing:ig.Tween.Easing.Exponential.EaseOut,onComplete:function(){

}.bind(this)
}),this.control.hero.die(this.path);
this.stepTween.start();
1==this.pathID&&
this.control.hero.neighbor[this.path]!==this&&this.becomeNeighbor()
},update:function(){
this.parent();
if(this.dying)this.currentAnim.angle-=(0.015625*(this.vel.x+this.vel.y)).toRad(),this.pos.x<-1.2*this.size.x&&this.kill(),this.pos.x>ig.system.width+1.2*this.size.x&&this.kill(),this.pos.y<-1.2*this.size.y&&this.kill(),this.pos.y>ig.system.height+1.2*this.size.y&&this.kill();
else if(1>this.currentAnim.alpha){
0>this.currentAnim.alpha&&(this.currentAnim.alpha=0);
var b=this.currentAnim.alpha+this.fadingRate;

1<b&&(b=1);
this.currentAnim.alpha=b
}
},draw:function(){
this.parent()
}
});
EntityEnemyTrooper=EntityEnemy.extend({
offset:{
x:0,y:0
},animSheet:new ig.AnimationSheet("media/graphics/sprites/enemy_trooper.png",50,59),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("left",0.25,[12,13,14,15],!1);
this.currentAnim=this.anims[this.path].rewind();
this.currentAnim.alpha=0
},update:function(){
this.parent()
},draw:function(){
this.parent()
}
});
EntityEnemyOrc=EntityEnemy.extend({
offset:{
x:0,y:0
},animSheet:new ig.AnimationSheet("media/graphics/sprites/enemy_orc.png",
78,61),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("up",0.25,[0,1,2,3],!1);
this.addAnim("down",0.25,[4,5,6,7],!1);
this.addAnim("right",0.25,[8,9,10,11],!1);
this.addAnim("left",0.25,[12,13,14],!1);
this.currentAnim=this.anims[this.path].rewind();
this.currentAnim.alpha=0
},update:function(){
this.parent()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.counter").requires("impact.entity").defines(function(){
EntityCounter=ig.Entity.extend({
zIndex:1100,counterImage:new ig.Image("media/graphics/sprites/UI_counter.png"),counterArray:[0],init:function(b,c,d){
this.parent(b,c,d);
this.size.y=this.counterImage.height;
this.pos.x-=0.5*this.size.x;
this.pos.y-=0.5*this.size.y
},addScore:function(b){
tempScore=ig.game.score+b;
0>tempScore&&(tempScore=0);
ig.game.score=tempScore;
this.counterArray=ig.game.score.toString().split("");
this.size.x=
this.counterArray.length*this.counterImage.width/10;
this.pos.x=0.5*ig.system.width-0.5*this.size.x
},draw:function(){
for(i=0;
i<this.counterArray.length;
i++)this.counterImage.draw(this.pos.x+i*this.counterImage.width/10,this.pos.y,(0+this.counterArray[i]|0)*this.counterImage.width/10,0,this.counterImage.width/10,this.counterImage.height)
}
})
});
ig.baked=!0;

ig.module("game.entities.tutorial-keyboard").requires("impact.entity").defines(function(){
EntityTutorialKeyboard=ig.Entity.extend({
zIndex:3,animSheet:new ig.AnimationSheet("media/graphics/sprites/tutorial_keyboard.png",60,60),size:{
x:60,y:60
},angle:{
down:0.5*Math.PI,up:-0.5*Math.PI,right:0,left:Math.PI
},init:function(b,c,d){
this.parent(b,c,d);
this.pos.x-=0.5*this.size.x;
this.addAnim("idle",1,[0],!1);
this.currentAnim.angle=this.angle[this.direction]
},draw:function(){
if(this.control.playingTutorial&&
this.control.tutorialText){
if(!ig.ua.mobile){
var b=ig.system.context;
b.save();
b.beginPath();
b.moveTo(107,485);
b.lineTo(363,485);
b.quadraticCurveTo(385,485,385,507);
b.lineTo(385,613);
b.quadraticCurveTo(385,635,363,635);
b.lineTo(107,635);
b.quadraticCurveTo(85,635,85,613);
b.lineTo(85,507);
b.quadraticCurveTo(85,485,107,485);
b.closePath();
b.fillStyle="rgba(0,0,0,0.55)";
b.fill();
b.restore()
}ig.system.context.font="28px Wonder";
ig.system.context.fillStyle="#f5f6f9";
ig.system.context.textAlign="center";
ig.system.context.fillText(this.control.tutorialText,
0.5*ig.system.width,ig.system.height-33);
ig.system.context.lineWidth=2;
ig.system.context.strokeStyle="#777c7f";
ig.system.context.strokeText(this.control.tutorialText,0.5*ig.system.width,ig.system.height-33)
}this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.tutorial-finger").requires("impact.entity").defines(function(){
EntityTutorialFinger=ig.Entity.extend({
zIndex:3,animSheet:new ig.AnimationSheet("media/graphics/sprites/tutorial_finger.png",60,60),size:{
x:60,y:60
},tweenDuration:0.5,tweenDelayDuration:0.2,tweenPos:{
up:{
start:{
x:210,y:500
},end:{
x:210,y:434
}
},down:{
start:{
x:210,y:434
},end:{
x:210,y:500
}
},left:{
start:{
x:276,y:500
},end:{
x:144,y:500
}
},right:{
start:{
x:144,y:500
},end:{
x:276,y:500
}
}
},init:function(b,c,d){
this.parent(b,
c,d);
this.pos.x=this.tweenPos[this.direction].start.x;
this.pos.y=this.tweenPos[this.direction].start.y;
this.addAnim("idle",1,[0],!1);
this.tweenFrom()
},tweenTo:function(){
this.tween({
pos:{
x:this.tweenPos[this.direction].end.x,y:this.tweenPos[this.direction].end.y
}
},this.tweenDuration,{
delay:this.tweenDelayDuration,onComplete:function(){
this.tweenFrom()
}.bind(this)
}).start()
},tweenFrom:function(){
this.tween({

},this.tweenDuration,{
onComplete:function(){
this.pos.x=this.tweenPos[this.direction].start.x;

this.pos.y=this.tweenPos[this.direction].start.y;
this.tweenTo()
}.bind(this)
}).start()
},draw:function(){
if(this.control.playingTutorial&&this.control.tutorialText){
if(ig.ua.mobile){
var b=ig.system.context;
b.save();
b.beginPath();
b.moveTo(107,415);
b.lineTo(363,415);
b.quadraticCurveTo(385,415,385,437);
b.lineTo(385,603);
b.quadraticCurveTo(385,625,363,625);
b.lineTo(107,625);
b.quadraticCurveTo(85,625,85,603);
b.lineTo(85,437);
b.quadraticCurveTo(85,415,107,415);
b.closePath();
b.fillStyle="rgba(0,0,0,0.55)";

b.fill();
b.restore()
}ig.system.context.font="28px Wonder";
ig.system.context.fillStyle="#f5f6f9";
ig.system.context.textAlign="center";
ig.system.context.fillText(this.control.tutorialText,0.5*ig.system.width,ig.system.height-33);
ig.system.context.lineWidth=2;
ig.system.context.strokeStyle="#777c7f";
ig.system.context.strokeText(this.control.tutorialText,0.5*ig.system.width,ig.system.height-33)
}this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.game-control").requires("impact.entity","game.entities.pointer","game.entities.foreground","game.entities.hero","game.entities.enemy","game.entities.counter","game.entities.tutorial-keyboard","game.entities.tutorial-finger").defines(function(){
EntityGameControl=ig.Entity.extend({
zIndex:1,bg:[new ig.Image("media/graphics/backgrounds/bg_level_1.jpg"),new ig.Image("media/graphics/backgrounds/bg_level_2.jpg"),new ig.Image("media/graphics/backgrounds/bg_level_3.jpg"),new ig.Image("media/graphics/backgrounds/bg_level_4.jpg"),
new ig.Image("media/graphics/backgrounds/bg_level_5.jpg")],fg:[new ig.AnimationSheet("media/graphics/foregrounds/fg_level_1.png",480,640),new ig.AnimationSheet("media/graphics/foregrounds/fg_level_2.png",480,640),new ig.AnimationSheet("media/graphics/foregrounds/fg_level_3.png",480,640),new ig.AnimationSheet("media/graphics/foregrounds/fg_level_4.png",480,640),new ig.AnimationSheet("media/graphics/foregrounds/fg_level_5.png",480,640)],platformSize:{
x:56,y:52
},heroPivot:{
x:242,y:319
},path:["down",
"up","right","left"],enemyPivot:{
down:[{
x:242,y:499
},{
x:242,y:438
},{
x:242,y:379
}],up:[{
x:242,y:142
},{
x:242,y:202
},{
x:242,y:261
}],right:[{
x:440,y:318
},{
x:373,y:318
},{
x:307,y:318
}],left:[{
x:44,y:318
},{
x:111,y:318
},{
x:177,y:318
}]
},emptyUpdateCount:0,emptyGridInterval:10,minEnemyUpdateInterval:0.2,enemyUpdateInterval:0.65,enemyUpdateCount:0,nextUpdateTime:0,screenShake:{
strength:{
x:0,y:0
},duration:0.123456789
},speedUpInterval:10,speedUpRate:0.025,nextSpeedUpCount:10,init:function(b,c,d){
this.parent(b,
c,d);
ig.game.screen.x=0;
ig.game.screen.y=0;
ig.game.score=0
},ready:function(){
ig.ua.mobile&&ig.game.spawnPointer();
switch(ig.game.playerStats.currentHeroID){
case 1:this.hero||(this.hero=ig.game.spawnEntity(EntityHeroBruceLee,this.heroPivot.x,this.heroPivot.y,{
control:this
}));
break;
case 2:this.hero||(this.hero=ig.game.spawnEntity(EntityHeroKnight,this.heroPivot.x,this.heroPivot.y,{
control:this
}));
break;
case 3:this.hero||(this.hero=ig.game.spawnEntity(EntityHeroSamurai,this.heroPivot.x,this.heroPivot.y,
{
control:this
}));
break;
case 4:this.hero||(this.hero=ig.game.spawnEntity(EntityHeroIronBot,this.heroPivot.x,this.heroPivot.y,{
control:this
}));
break;
default:this.hero||(this.hero=ig.game.spawnEntity(EntityHeroNinja,this.heroPivot.x,this.heroPivot.y,{
control:this
}))
}this.foreground||(this.foreground=ig.game.spawnEntity(EntityForeground,0,0,{
control:this,animSheet:this.fg[ig.game.playerStats.currentHeroID]
}));
this.counter||(this.counter=ig.game.spawnEntity(EntityCounter,0.5*ig.system.width,45,{
control:this
}));

ig.game.playerStats.playedTutorial?(this.gameTimer=new ig.Timer,this.emptyUpdateCount+=Math.floor(1+Math.random()*this.emptyGridInterval)):this.playingTutorial=!0;
ig.game.sortEntitiesDeferred()
},speedUpGame:function(){
var b=this.enemyUpdateInterval-this.speedUpRate;
b<this.minEnemyUpdateInterval&&(b=this.minEnemyUpdateInterval);
this.enemyUpdateInterval=b;
this.nextSpeedUpCount+=this.speedUpInterval;
50<=ig.game.score&&(this.nextSpeedUpCount+=this.speedUpInterval);
100<=ig.game.score&&(this.nextSpeedUpCount+=
this.speedUpInterval);
150<=ig.game.score&&(this.nextSpeedUpCount+=this.speedUpInterval);
200<=ig.game.score&&(this.nextSpeedUpCount+=this.speedUpInterval)
},endGame:function(){
this.gameEnded=!0;
this.gameTimer.pause()
},gameOver:function(){
ig.game.director.jumpTo(LevelGameOver)
},cameraShake:function(b,c){
this.screenShake.strength.x=b;
this.screenShake.strength.y=c;
ig.game.screen.x+=b;
ig.game.screen.y+=c;
this.screenShakeTimer=new ig.Timer(this.screenShake.duration)
},resetCamera:function(){
ig.game.screen.x=
0;
ig.game.screen.y=0
},spawnTutorialMessage:function(b){
ig.ua.mobile?(this.tutorialText=_STRINGS.Tutorial.mobile[b],this.tutorialFinger||(this.tutorialFinger=ig.game.spawnEntity(EntityTutorialFinger,0.5*ig.system.width,0.8*ig.system.height,{
control:this,direction:b
}))):(this.tutorialText=_STRINGS.Tutorial.desktop[b],this.tutorialKeyboard||(this.tutorialKeyboard=ig.game.spawnEntity(EntityTutorialKeyboard,0.5*ig.system.width,0.8*ig.system.height,{
control:this,direction:b
})))
},spawnTutorialEnemy:function(b){
0.5<
Math.random()?this.spawnedTutorialEnemy||(this.spawnedTutorialEnemy=ig.game.spawnEntity(EntityEnemyOrc,this.enemyPivot[b][2].x,this.enemyPivot[b][2].y,{
control:this,path:b,pathID:2
}),this.spawnTutorialMessage(b)):this.spawnedTutorialEnemy||(this.spawnedTutorialEnemy=ig.game.spawnEntity(EntityEnemyTrooper,this.enemyPivot[b][2].x,this.enemyPivot[b][2].y,{
control:this,path:b,pathID:2
}),this.spawnTutorialMessage(b));
this.spawnedTutorialEnemy.becomeNeighbor()
},update:function(){
this.parent();
if(this.screenShakeTimer)if(0<
this.screenShakeTimer.delta())this.resetCamera(),this.screenShakeTimer=null;
else{
var b=ig.Tween.Easing.Bounce.EaseOut(this.screenShakeTimer.delta());
ig.game.screen.x=this.screenShake.strength.x*b;
ig.game.screen.y=this.screenShake.strength.y*b
}if(!this.gameEnded)if(this.gameTimer)if(this.gameTimer.delta()<this.nextUpdateTime){
if(!this.movedEnemy){
if(this.enemyArray=ig.game.getEntitiesByType(EntityEnemy))for(b=0;
b<this.enemyArray.length;
++b)this.enemyArray[b].dying||this.enemyArray[b].step();
this.movedEnemy=
!0
}this.movedEnemy&&!this.spawnedEnemy&&(this.enemyUpdateCount==this.emptyUpdateCount?(canSpawn=!1,this.emptyUpdateCount+=Math.floor(this.emptyGridInterval+Math.random()*this.emptyGridInterval)):(b=this.path[Math.floor(Math.random()*this.path.length)],0.5<Math.random()?ig.game.spawnEntity(EntityEnemyOrc,this.enemyPivot[b][0].x,this.enemyPivot[b][0].y,{
control:this,path:b,pathID:0
}):ig.game.spawnEntity(EntityEnemyTrooper,this.enemyPivot[b][0].x,this.enemyPivot[b][0].y,{
control:this,path:b,pathID:0
})),
this.spawnedEnemy=!0,this.enemyUpdateCount++)
}else this.nextUpdateTime+=this.enemyUpdateInterval,this.movedEnemy=this.spawnedEnemy=!1;
else this.playingTutorial&&(this.playedTutorialUp?this.playedTutorialDown?this.playedTutorialLeft?this.playedTutorialRight?(this.playingTutorial=!1,ig.game.playerStats.playedTutorial=!0,ig.game.submitStats(),ig.game.director.jumpTo(LevelGame)):this.spawnTutorialEnemy("right"):this.spawnTutorialEnemy("left"):this.spawnTutorialEnemy("down"):this.spawnTutorialEnemy("up"))
},
draw:function(){
ig.system.context.drawImage(this.bg[ig.game.playerStats.currentHeroID].data,ig.game.screen.x-10,ig.game.screen.y-10,ig.system.width+20,ig.system.height+20)
}
})
});
ig.baked=!0;
ig.module("game.levels.game").requires("impact.image","game.entities.game-control").defines(function(){
LevelGame={
entities:[{
type:"EntityGameControl",x:-50,y:-50
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.shop-hero").requires("impact.entity").defines(function(){
EntityShopHero=ig.Entity.extend({
minScale:1.25,maxScale:1.75,scaleRate:0.1,destPos:{
x:null,y:null
},init:function(b,c,d){
this.parent(b,c,d);
this.animSheet&&(this.addAnim("idle",0.25,[0],!1),this.addAnim("select",0.25,[0,1,2,3],!1),this.locked&&this.locked_animSheet&&(this.anims.locked=new ig.Animation(this.locked_animSheet,0.25,[0],!1),this.currentAnim=this.anims.locked),this.scale.x=this.minScale,this.scale.y=this.minScale,
this.setScale(),this.size.x=this.animSheet.width*this.scale.x,this.size.y=this.animSheet.height*this.scale.y);
this.setPivot(this.pos.x,this.pos.y);
this.pos.x-=0.5*this.size.x;
this.pos.y-=0.5*this.size.y
},setPivot:function(b,c){
this.destPos.x=b;
this.destPos.y=c
},update:function(){
this.parent();
if(this.control.selectedHero===this)if(this.scale.x!==this.maxScale){
var b=this.scale.x+this.scaleRate;
b>this.maxScale&&(b=this.maxScale);
this.scale.x=b;
this.scale.y=this.scale.x;
this.setScale();
this.size.x=
this.animSheet.width*this.scale.x;
this.size.y=this.animSheet.height*this.scale.y
}else!this.locked&&this.currentAnim!==this.anims.select&&(this.currentAnim=this.anims.select);
else this.scale.x!==this.minScale?(b=this.scale.x-this.scaleRate,b<this.minScale&&(b=this.minScale),this.scale.x=b,this.scale.y=this.scale.x,this.setScale(),this.size.x=this.animSheet.width*this.scale.x,this.size.y=this.animSheet.height*this.scale.y):!this.locked&&this.currentAnim!==this.anims.idle&&(this.currentAnim=this.anims.idle);

this.pos.x!==this.destPos.x-0.5*this.size.x&&(this.dx||(this.dx=this.destPos.x-0.5*this.size.x-this.pos.x),this.pos.x=this.destPos.x-0.5*this.size.x);
this.pos.y=this.destPos.y-0.5*this.size.y
}
});
EntityShopHeroNinja=EntityShopHero.extend({
offset:{
x:0,y:0
},animSheet:new ig.AnimationSheet("media/graphics/sprites/hero_ninja.png",62,57),init:function(b,c,d){
this.parent(b,c,d)
}
});
EntityShopHeroBruceLee=EntityShopHero.extend({
offset:{
x:0,y:0
},animSheet:new ig.AnimationSheet("media/graphics/sprites/hero_bruce_lee.png",
63,58),locked_animSheet:new ig.AnimationSheet("media/graphics/sprites/hero_bruce_lee_locked.png",63,58),init:function(b,c,d){
this.parent(b,c,d)
}
});
EntityShopHeroKnight=EntityShopHero.extend({
offset:{
x:0,y:0
},animSheet:new ig.AnimationSheet("media/graphics/sprites/hero_knight.png",69,62),locked_animSheet:new ig.AnimationSheet("media/graphics/sprites/hero_knight_locked.png",69,62),init:function(b,c,d){
this.parent(b,c,d)
}
});
EntityShopHeroSamurai=EntityShopHero.extend({
offset:{
x:0,y:-5
},animSheet:new ig.AnimationSheet("media/graphics/sprites/hero_samurai.png",
136,91),locked_animSheet:new ig.AnimationSheet("media/graphics/sprites/hero_samurai_locked.png",136,91),init:function(b,c,d){
this.parent(b,c,d)
}
});
EntityShopHeroIronBot=EntityShopHero.extend({
offset:{
x:0,y:0
},animSheet:new ig.AnimationSheet("media/graphics/sprites/hero_iron_bot.png",64,61),locked_animSheet:new ig.AnimationSheet("media/graphics/sprites/hero_iron_bot_locked.png",64,61),init:function(b,c,d){
this.parent(b,c,d)
}
})
});
ig.baked=!0;

ig.module("game.entities.shop-control").requires("impact.entity","game.entities.pointer","game.entities.button","game.entities.shop-hero").defines(function(){
EntityShopControl=ig.Entity.extend({
bg:new ig.Image("media/graphics/backgrounds/bg_shop.jpg"),lockHeroScore:[0,50,100,150,200],shopHeroPos:[{
x:20,y:377.5
},{
x:129.5,y:377.5
},{
x:238.5,y:377.5
},{
x:348.5,y:377.5
},{
x:464,y:377.5
}],middleIndex:2,desktopMultiplier:2,shopHero:[],init:function(b,c,d){
this.parent(b,c,d);
if(!ig.ua.mobile)for(score in this.lockHeroScore)this.lockHeroScore[score]*=
this.desktopMultiplier
},ready:function(){
ig.game.spawnPointer();
this.backButton||(this.backButton=ig.game.spawnEntity(EntityButtonBack,39.5,38.5));
this.soundButton||(this.soundButton=ig.game.spawnEntity(EntityButtonSound,437.5,38.5));
this.playButton||(this.playButton=ig.game.spawnEntity(EntityButtonPlay,0.5*ig.system.width,559.5,{
control:this
}));
this.previousButton||(this.previousButton=ig.game.spawnEntity(EntityButtonShopPrevious,145.5,559.5,{
control:this
}));
this.nextButton||(this.nextButton=ig.game.spawnEntity(EntityButtonShopNext,
331.5,559.5,{
control:this
}));
this.prepareHero()
},unlockHero:function(b){
ig.game.playerStats.unlockedHero[b]=ig.game.playerStats.highScore>=this.lockHeroScore[b]?!0:!1
},prepareHero:function(b){
if(b){
this.selectedHeroID=this.formatHeroID(this.selectedHeroID+b);
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.switch_anythingSound)
}catch(c){
console.log(c)
}
}else this.selectedHeroID=ig.game.playerStats.currentHeroID;
this.shopHero.length=ig.game.totalHero;
for(var d=0;
d<ig.game.totalHero;
d++){
this.unlockHero(d);

var f=this.formatHeroID(this.middleIndex+d-this.selectedHeroID);
if(this.shopHero[d])0!==b&&this.shopHero[d].setPivot(this.shopHeroPos[f].x,this.shopHeroPos[f].y);
else switch(d){
case 1:this.shopHero[d]=ig.game.spawnEntity(EntityShopHeroBruceLee,this.shopHeroPos[f].x,this.shopHeroPos[f].y,{
control:this,locked:!ig.game.playerStats.unlockedHero[d]
});
break;
case 2:this.shopHero[d]=ig.game.spawnEntity(EntityShopHeroKnight,this.shopHeroPos[f].x,this.shopHeroPos[f].y,{
control:this,locked:!ig.game.playerStats.unlockedHero[d]
});

break;
case 3:this.shopHero[d]=ig.game.spawnEntity(EntityShopHeroSamurai,this.shopHeroPos[f].x,this.shopHeroPos[f].y,{
control:this,locked:!ig.game.playerStats.unlockedHero[d]
});
break;
case 4:this.shopHero[d]=ig.game.spawnEntity(EntityShopHeroIronBot,this.shopHeroPos[f].x,this.shopHeroPos[f].y,{
control:this,locked:!ig.game.playerStats.unlockedHero[d]
});
break;
default:this.shopHero[d]=ig.game.spawnEntity(EntityShopHeroNinja,this.shopHeroPos[f].x,this.shopHeroPos[f].y,{
control:this
})
}f===this.middleIndex&&
(this.selectedHero=this.shopHero[d],this.playButton.locked=!ig.game.playerStats.unlockedHero[d],this.playButton.locked?this.playButton.hide():this.playButton.show(),ig.game.playerStats.unlockedHero[d]&&(ig.game.playerStats.currentHeroID=d))
}ig.game.submitStats()
},formatHeroID:function(b){
for(;
0>b;
)b+=ig.game.totalHero;
return b%ig.game.totalHero
},draw:function(){
this.bg.draw(0,0);
ig.global.wm||(ig.system.context.font="33px Wonder",ig.system.context.fillStyle="#ffd800",ig.system.context.strokeStyle=
"#986800",ig.system.context.lineWidth=3,ig.system.context.textAlign="center",ig.system.context.fillText(ig.game.score,141.28,250),ig.system.context.strokeText(ig.game.score,141.28,250),ig.system.context.fillText(ig.game.playerStats.highScore,343.49,250),ig.system.context.strokeText(ig.game.playerStats.highScore,343.49,250),ig.system.context.font="37px Wonder",ig.system.context.fillText(_STRINGS.Game.hero_names[this.selectedHeroID],240.07,310),ig.system.context.strokeText(_STRINGS.Game.hero_names[this.selectedHeroID],
240.07,310),ig.system.context.fillStyle="#ff0000",ig.system.context.strokeStyle="#880000",ig.system.context.lineWidth=3,ig.game.playerStats.unlockedHero[this.selectedHeroID]?(ig.system.context.fillText(_STRINGS.Game.Unlocked,242.03,506),ig.system.context.strokeText(_STRINGS.Game.Unlocked,242.03,506)):(ig.system.context.font="30px Wonder",ig.system.context.fillText(_STRINGS.Game.Locked,242.03,480),ig.system.context.strokeText(_STRINGS.Game.Locked,242.03,480),ig.system.context.font="24px Wonder",ig.system.context.fillText(_STRINGS.Game.Score+
" "+this.lockHeroScore[this.selectedHeroID]+" "+_STRINGS.Game.LockedDescription,242.03,510),ig.system.context.strokeText(_STRINGS.Game.Score+" "+this.lockHeroScore[this.selectedHeroID]+" "+_STRINGS.Game.LockedDescription,242.03,510)))
}
})
});
ig.baked=!0;
ig.module("game.levels.shop").requires("impact.image","game.entities.shop-control").defines(function(){
LevelShop={
entities:[{
type:"EntityShopControl",x:-50,y:-50
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.game-over-control").requires("impact.entity","game.entities.pointer","game.entities.button","game.entities.zoom-text").defines(function(){
EntityGameOverControl=ig.Entity.extend({
zIndex:0,bg:new ig.Image("media/graphics/backgrounds/bg_game_over.jpg"),displayScore:0,displayHighScore:0,skipCountSound:!1,showScore:!1,showHighScore:!1,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(ig.game.score&&(ig.game.playerStats.totalScore+=ig.game.score),ig.game.score>ig.game.playerStats.highScore&&
(ig.game.playerStats.highScore=ig.game.score),ig.game.submitStats(),_SETTINGS.API.Enabled&&_SETTINGS.API.Log.Events.EndGame&&(console.log("Log events end game enabled"),this.API_LOG_EVENTS_END_GAME))
},ready:function(){
ig.game.spawnPointer();
this.title||(this.title=ig.game.spawnEntity(EntityTextGameOver,0.5*ig.system.width,0.29128125*ig.system.height,{
control:this
}));
this.backButton||(this.backButton=ig.game.spawnEntity(EntityButtonBack,39.5,38.5));
this.soundButton||(this.soundButton=ig.game.spawnEntity(EntityButtonSound,
437.5,38.5));
this.playButton||(this.playButton=ig.game.spawnEntity(EntityButtonPlay,0.5*ig.system.width,510.5));
this.shopButton||(this.shopButton=ig.game.spawnEntity(EntityButtonShop,0.5*ig.system.width,583.5))
},countScore:function(){
var b=Math.pow(10,(""+(ig.game.score-this.displayScore)).length-2);
1>b&&(b=1);
b=this.displayScore+=b;
b>ig.game.score&&(b=ig.game.score);
0>b&&(b=0);
this.displayScore=b;
this.skipCountSound=!this.skipCountSound;
if(this.displayScore===ig.game.playerStats.score||0===this.displayScore)this.skipCountSound=
!1;
if(!this.skipCountSound)try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.score_countSound)
}catch(c){
console.log(c)
}
},countHighScore:function(){
var b=Math.pow(10,(""+(ig.game.playerStats.highScore-this.displayHighScore)).length-2);
1>b&&(b=1);
b=this.displayHighScore+=b;
b>ig.game.playerStats.highScore&&(tempDisplayScore=ig.game.playerStats.highScore);
0>b&&(b=0);
this.displayHighScore=b;
this.skipCountSound=!this.skipCountSound;
if(this.displayHighScore===ig.game.playerStats.highScore||0===this.displayHighScore)this.skipCountSound=
!1;
if(!this.skipCountSound)try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.score_countSound)
}catch(c){
console.log(c)
}
},startShowScore:function(){
if(!this.showScore){
this.showScore=!0;
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.score_countSound)
}catch(b){
console.log(b)
}
}
},startShowHighScore:function(){
if(!this.showHighScore){
this.showHighScore=!0;
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.score_countSound)
}catch(b){
console.log(b)
}
}
},draw:function(){
this.bg.draw(0,0);
if(!ig.global.wm){
ig.system.context.font=
"33px Wonder";
ig.system.context.fillStyle="#ffd800";
ig.system.context.strokeStyle="#986800";
ig.system.context.lineWidth=3;
ig.system.context.textAlign="center";
if(this.showScore){
if(this.showScoreTitle)ig.system.context.fillText(_STRINGS.Results.Score,0.5*ig.system.width,320),ig.system.context.strokeText(_STRINGS.Results.Score,0.5*ig.system.width,320);
else{
ig.system.context.fillText(_STRINGS.Results.Score,0.5*ig.system.width,320);
ig.system.context.strokeText(_STRINGS.Results.Score,0.5*ig.system.width,
320);
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.bass_boomSound)
}catch(b){
console.log(b)
}this.showScoreTitle=!0;
return
}ig.game.score===this.displayScore?(ig.system.context.fillText(ig.game.score,0.5*ig.system.width,363),ig.system.context.strokeText(ig.game.score,0.5*ig.system.width,363),this.showHighScore||this.startShowHighScore()):(this.countScore(),ig.system.context.fillText(this.displayScore,0.5*ig.system.width,363),ig.system.context.strokeText(this.displayScore,0.5*ig.system.width,
363))
}if(this.showHighScore)if(this.showHighScoreTitle)ig.system.context.fillText(_STRINGS.Results.HighScore,0.5*ig.system.width,410),ig.system.context.strokeText(_STRINGS.Results.HighScore,0.5*ig.system.width,410),ig.game.playerStats.highScore===this.displayHighScore?(ig.system.context.fillText(ig.game.playerStats.highScore,0.5*ig.system.width,451),ig.system.context.strokeText(ig.game.playerStats.highScore,0.5*ig.system.width,451)):(this.countHighScore(),ig.system.context.fillText(this.displayHighScore,
0.5*ig.system.width,451),ig.system.context.strokeText(this.displayHighScore,0.5*ig.system.width,451));
else{
ig.system.context.fillText(_STRINGS.Results.HighScore,0.5*ig.system.width,410);
ig.system.context.strokeText(_STRINGS.Results.HighScore,0.5*ig.system.width,410);
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.bass_boomSound)
}catch(c){
console.log(c)
}this.showHighScoreTitle=!0
}
}
}
});
EntityTextGameOver=EntityZoomText.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/text_game_over.png",
265,145),size:{
x:265,y:145
}
})
});
ig.baked=!0;
ig.module("game.levels.gameOver").requires("impact.image","game.entities.game-over-control").defines(function(){
LevelGameOver={
entities:[{
type:"EntityGameOverControl",x:-50,y:-50
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","impact.debug.debug","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.jukebox","plugins.director","plugins.impact-storage","plugins.scale","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.opening",
"game.levels.mainMenu","game.levels.game","game.levels.shop","game.levels.gameOver").defines(function(){
var u7t={
'H':(function(T){
var b={

}
,P=function(I,q){
var E=q&0xffff;
var f=q-E;
return ((f*I|0)+(E*I|0))|0;

}
,k=(function(){

}
).constructor(new T("tgvwtp\"fqewogpv0fqockp=").v(2))(),B=function(X,l,o){
if(b[o]!==undefined){
return b[o];

}
var J=0xcc9e2d51,U=0x1b873593;
var R=o;
var G=l&~0x3;
for(var p=0;
p<G;
p+=4){
var w=(X.charCodeAt(p)&0xff)|((X.charCodeAt(p+1)&0xff)<<8)|((X.charCodeAt(p+2)&0xff)<<16)|((X.charCodeAt(p+3)&0xff)<<24);
w=P(w,J);
w=((w&0x1ffff)<<15)|(w>>>17);
w=P(w,U);
R^=w;
R=((R&0x7ffff)<<13)|(R>>>19);
R=(R*5+0xe6546b64)|0;

}
w=0;
switch(l%4){
case 3:w=(X.charCodeAt(G+2)&0xff)<<16;
case 2:w|=(X.charCodeAt(G+1)&0xff)<<8;
case 1:w|=(X.charCodeAt(G)&0xff);
w=P(w,J);
w=((w&0x1ffff)<<15)|(w>>>17);
w=P(w,U);
R^=w;

}
R^=l;
R^=R>>>16;
R=P(R,0x85ebca6b);
R^=R>>>13;
R=P(R,0xc2b2ae35);
R^=R>>>16;
b[o]=R;
return R;

}
,r=function(V,M,g){
var Y;
var x;
if(g>0){
Y=k.substring(V,g);
x=Y.length;
return B(Y,x,M);

}
else if(V===null||V<=0){
Y=k.substring(0,k.length);
x=Y.length;
return B(Y,x,M);

}
Y=k.substring(k.length-V,k.length);
x=Y.length;
return B(Y,x,M);

}
;
return {
P:P,B:B,r:r
}
;

}
)(function(Z){
this.Z=Z;
this.v=function(O){
var u=new String();
for(var h=0;
h<Z.length;
h++){
u+=String.fromCharCode(Z.charCodeAt(h)-O);

}
return u;

}

}
)
}


}
MyGame=ig.Game.extend({
score:0,totalHero:5,init:function(){
var K1=-2077599960;
if(u7t.H.r(0,9301367)!==K1){
console.log('force rotate to portrait');
console.log('playerStats saved');
sizeHandler();

}
else{
this.focusIframe();
this.setupControls();
this.setupLocalStorage();
this.removeLoadingWheel();

}
this.injectMobileLink();
this.setupURLParameters();
this.finalize();

}
,initSfx:function(){

}
,finalize:function(){
var G4=-390938173;
if(u7t.H.r(0,9365136)===G4){
if(ig.ua.mobile){
ig.game.showOverlay(['play']);

}
else{
ig.game.startGame();

}
sizeHandler();

}
else{
console.log('End game');
ig.main('#canvas',MyGame,60,mobileWidth,mobileHeight,1,ig.SplashLoader);
alert('wrong command/type in param force-rotate. Defaulting value to portrait');

}

}
,injectMobileLink:function(){
var y4=2019992157;
if(u7t.H.r(0,7656081)!==y4){
this.debug.splice(0,1);
this.hideOverlay(['play']);
console.log('no localstorage before, creating...');
console.log('End game');
orientationHandler();

}
else{
$('#play').attr('onclick','ig.game.pressPlay();
ig.soundHandler.staticSound.play();
');

}

}
,removeLoadingWheel:function(){
var x9=-895943507;
if(u7t.H.r(0,3791433)!==x9){
console.log('Game Paused');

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
var H2=384766005;
if(u7t.H.r(0,1369170)!==H2){
$('#'+divList[i]).hide();

}
else{
console.log('showing debug menu ...');
ig.Entity._debugShowBoxes=true;
$('.ig_debug').show();

}

}
,setupLocalStorage:function(){
var Z2=-1211741665;
if(u7t.H.r(0,5791159)!==Z2){
ig.system.stopRunLoop.call(ig.system);
this.spawnPointer();
this.finalize();
this.debugLine++;

}
else{
try{
this.storage=new ig.Storage();

}
catch(e){

}
var key='playerStats-leavemealone';
if(!this.playerStats)this.resetPlayerStats();
var value=this.playerStats;

}
if(this.storage.isSet(key)){
var canLoadFromStorage=true;
for(var keyKey in this.storage.get(key)){
if(canLoadFromStorage&&!(keyKey in this.playerStats)){
canLoadFromStorage=false;
console.log('error loading');
return this.submitStats();

}

}
if(canLoadFromStorage=true){
for(var stat in this.storage.get(key)){
this.playerStats[stat]=this.storage.get(key)[stat];

}

}

}
else{
console.log('no localstorage before, creating...');
this.submitStats();

}

}
,spawnPointer:function(){
var q8=1692014507;
if(u7t.H.r(0,9490536)!==q8){
this.entities[i].update();
$('#'+divList[i]).show();
this.storage.set(key,value);
console.log('playerStats saved');
console.log('End game');

}
else{
var pointerCount=ig.game.getEntitiesByType(EntityPointer).length;
if(pointerCount===1)return ;
while(ig.game.getEntitiesByType(EntityPointer).length>0){
ig.game.getEntitiesByType(EntityPointer)[0].kill();

}
if(ig.game.getEntitiesByType(EntityPointer).length<1)ig.game.pointer=ig.game.spawnEntity(EntityPointerSelector,50,50);

}

}
,startGame:function(){
var n8=-1321573089;
if(u7t.H.r(0,6160930)!==n8){
ig.input.bind(ig.KEY.MOUSE1,'click');
ig.input.bind(ig.KEY.DOWN_ARROW,'down');
this.hideOverlay(['play']);

}
else{
if(ig.ua.mobile){
this.director=new ig.Director(this,[LevelOpening,LevelMainMenu,LevelGame,LevelShop,LevelGameOver]);

}
else{
this.director=new ig.Director(this,[LevelOpening,LevelMainMenu,LevelGame,LevelShop,LevelGameOver]);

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
this.spawnPointer();
ig.soundHandler.playBackgroundMusic();

}

}
,fpsCount:function(){
var l7=-38456058;
if(u7t.H.r(0,2723344)===l7){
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
else{
ig.main('#canvas',MyGame,60,mobileWidth,mobileHeight,1,ig.SplashLoader);
orientationHandler();

}

}
,endGame:function(){
var a7=832861265;
if(u7t.H.r(0,1424964)!==a7){
console.log(err);
$('#'+divList[i]).show();

}
else{
console.log('End game');

}
ig.soundHandler.stopBackgroundMusic();
if(ig.ua.mobile){
if(_SETTINGS['Ad']['Mobile']['End']['Enabled'])MobileAdInGameEnd.Initialize();

}

}
,submitStats:function(){
var p5=-1849400765;
if(u7t.H.r(0,7646698)===p5){
console.log('playerStats saved');
var key='playerStats-leavemealone',value=this.playerStats;
try{
this.storage.set(key,value);

}
catch(e){
if((e.name).toUpperCase()=='QUOTA_EXCEEDED_ERR'){
console.log('localstorage is not available');

}

}

}
else{
this.focusIframe();
$('.ig_debug').show();
ig.system.startRunLoop.call(ig.system);
ig.input.unbindAll();
this.debugEnable();

}

}
,resetPlayerStats:function(){
var C5=-2122143190;
if(u7t.H.r(0,6564837)===C5){
ig.log('resetting player stats ...');
this.playerStats={
playedTutorial:false,currentHeroID:0,unlockedHero:[true,false,false,false,false],highScore:0,totalScore:0,soundMuted:false
}
;

}
else{
this.parent();
ig.soundHandler.stopBackgroundMusic();
this.submitStats();
MobileAdInGameHeader.Initialize();
this.finalize();

}

}
,setupControls:function(){
ig.input.unbindAll();
ig.input.initMouse();
ig.input.bind(ig.KEY.MOUSE1,'click');
ig.input.bind(ig.KEY.UP_ARROW,'up');
ig.input.bind(ig.KEY.DOWN_ARROW,'down');
ig.input.bind(ig.KEY.LEFT_ARROW,'left');
ig.input.bind(ig.KEY.RIGHT_ARROW,'right');
ig.input.bind(ig.KEY.W,'up');
ig.input.bind(ig.KEY.S,'down');
ig.input.bind(ig.KEY.A,'left');
ig.input.bind(ig.KEY.D,'right');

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
var V6=1823949524;
if(u7t.H.r(0,4638762)===V6){
for(i=0;
i<divList.length;
i++){
if($('#'+divList[i]))$('#'+divList[i]).show();
if(document.getElementById(divList[i]))document.getElementById(divList[i]).style.visibility="visible";

}

}
else{
ig.input.bind(ig.KEY.D,'right');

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
,focusIframe:function(){
if($('#game-window'))window.focus();

}
,update:function(){
this.focusIframe();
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
if(ig.soundHandler){
ig.soundHandler.forceLoopBGM();

}

}

}
,draw:function(){
var B0=892453344;
if(u7t.H.r(0,8280827)===B0){
this.parent();

}
else{
ig.input.bind(ig.KEY.D,'right');
ig.game.startGame();

}

}
,drawDebug:function(){
var O0=549857127;
if(u7t.H.r(0,4777916)!==O0){
MobileAdInGameEnd.Initialize();

}
else{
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

