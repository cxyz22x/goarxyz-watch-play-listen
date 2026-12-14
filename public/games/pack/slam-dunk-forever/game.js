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
SelectPlayer:"Select Player",Win:"You win!",Lose:"You lose!",Score:"Score",Time:"Time","tutorial-1":"Welcome! Press Play to begin",
"tutorial-2":"Tap the screen to release the ball","tutorial-3":"Press the Power button to purchase cool stuff","tutorial-4":"Select Magnet or Spring to make life easier","tutorial-5":"All good to go. Have fun!","summary-best-new":"new","summary-best-record":"record","summary-best":"best","summary-score":"score","summary-coin":"coins","ballevent-richochet":"richochet!","ballevent-coingrab":"coin grab!","ballevent-quickshot":"quick shot!","ballevent-bumper":"poke the bouncer!"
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
function d(b,j,z){
if(z===c&&1===b.nodeType)if(z="data-"+j.replace(tc,"-$1").toLowerCase(),z=b.getAttribute(z),"string"==typeof z){
try{
z="true"===z?!0:"false"===z?!1:"null"===z?null:+z+""===z?+z:uc.test(z)?e.parseJSON(z):z
}catch(x){

}e.data(b,j,z)
}else z=c;
return z
}function f(b){
for(var j in b)if(!("data"===j&&e.isEmptyObject(b[j]))&&"toJSON"!==j)return!1;
return!0
}function g(){
return!1
}function n(){
return!0
}function u(b){
return!b||!b.parentNode||11===b.parentNode.nodeType
}function q(b,
j){
do b=b[j];
while(b&&1!==b.nodeType);
return b
}function A(b,j,c){
j=j||0;
if(e.isFunction(j))return e.grep(b,function(b,v){
return!!j.call(b,v,b)===c
});
if(j.nodeType)return e.grep(b,function(b){
return b===j===c
});
if("string"==typeof j){
var x=e.grep(b,function(b){
return 1===b.nodeType
});
if(vc.test(j))return e.filter(j,x,!c);
j=e.filter(j,x)
}return e.grep(b,function(b){
return 0<=e.inArray(b,j)===c
})
}function C(b){
var j=xb.split("|");
b=b.createDocumentFragment();
if(b.createElement)for(;
j.length;
)b.createElement(j.pop());

return b
}function D(b,j){
if(1===j.nodeType&&e.hasData(b)){
var c,x,d;
x=e._data(b);
var r=e._data(j,x),m=x.events;
if(m)for(c in delete r.handle,r.events={

},m){
x=0;
for(d=m[c].length;
x<d;
x++)e.event.add(j,c,m[c][x])
}r.data&&(r.data=e.extend({

},r.data))
}
}function l(b,j){
var c;
1===j.nodeType&&(j.clearAttributes&&j.clearAttributes(),j.mergeAttributes&&j.mergeAttributes(b),c=j.nodeName.toLowerCase(),"object"===c?(j.parentNode&&(j.outerHTML=b.outerHTML),e.support.html5Clone&&b.innerHTML&&!e.trim(j.innerHTML)&&
(j.innerHTML=b.innerHTML)):"input"===c&&yb.test(b.type)?(j.defaultChecked=j.checked=b.checked,j.value!==b.value&&(j.value=b.value)):"option"===c?j.selected=b.defaultSelected:"input"===c||"textarea"===c?j.defaultValue=b.defaultValue:"script"===c&&j.text!==b.text&&(j.text=b.text),j.removeAttribute(e.expando))
}function p(b){
return"undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName("*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll("*"):[]
}function s(b){
yb.test(b.type)&&(b.defaultChecked=
b.checked)
}function B(b,j){
if(j in b)return j;
for(var c=j.charAt(0).toUpperCase()+j.slice(1),e=j,d=zb.length;
d--;
)if(j=zb[d]+c,j in b)return j;
return e
}function N(b,j){
return b=j||b,"none"===e.css(b,"display")||!e.contains(b.ownerDocument,b)
}function M(b,j){
for(var c,x,d=[],r=0,m=b.length;
r<m;
r++)c=b[r],c.style&&(d[r]=e._data(c,"olddisplay"),j?(!d[r]&&"none"===c.style.display&&(c.style.display=""),""===c.style.display&&N(c)&&(d[r]=e._data(c,"olddisplay",K(c.nodeName)))):(x=R(c,"display"),!d[r]&&"none"!==
x&&e._data(c,"olddisplay",x)));
for(r=0;
r<m;
r++)if(c=b[r],c.style&&(!j||"none"===c.style.display||""===c.style.display))c.style.display=j?d[r]||"":"none";
return b
}function F(b,j,c){
return(b=wc.exec(j))?Math.max(0,b[1]-(c||0))+(b[2]||"px"):j
}function Ya(b,j,c,x){
j=c===(x?"border":"content")?4:"width"===j?1:0;
for(var d=0;
4>j;
j+=2)"margin"===c&&(d+=e.css(b,c+fa[j],!0)),x?("content"===c&&(d-=parseFloat(R(b,"padding"+fa[j]))||0),"margin"!==c&&(d-=parseFloat(R(b,"border"+fa[j]+"Width"))||0)):(d+=parseFloat(R(b,
"padding"+fa[j]))||0,"padding"!==c&&(d+=parseFloat(R(b,"border"+fa[j]+"Width"))||0));
return d
}function L(b,j,c){
var x="width"===j?b.offsetWidth:b.offsetHeight,d=!0,r=e.support.boxSizing&&"border-box"===e.css(b,"boxSizing");
if(0>=x||null==x){
x=R(b,j);
if(0>x||null==x)x=b.style[j];
if(za.test(x))return x;
d=r&&(e.support.boxSizingReliable||x===b.style[j]);
x=parseFloat(x)||0
}return x+Ya(b,j,c||(r?"border":"content"),d)+"px"
}function K(b){
if(Za[b])return Za[b];
var j=e("<"+b+">").appendTo(E.body),c=j.css("display");

j.remove();
if("none"===c||""===c){
ma=E.body.appendChild(ma||e.extend(E.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!na||!ma.createElement)na=(ma.contentWindow||ma.contentDocument).document,na.write("<!doctype html><html><body>"),na.close();
j=na.body.appendChild(na.createElement(b));
c=R(j,"display");
E.body.removeChild(ma)
}return Za[b]=c,c
}function Q(b,j,c,x){
var d;
if(e.isArray(j))e.each(j,function(j,e){
c||xc.test(b)?x(b,e):Q(b+"["+("object"==typeof e?j:"")+"]",e,c,x)
});
else if(!c&&
"object"===e.type(j))for(d in j)Q(b+"["+d+"]",j[d],c,x);
else x(b,j)
}function Aa(b){
return function(j,c){
"string"!=typeof j&&(c=j,j="*");
var x,d,r=j.toLowerCase().split(ga),m=0,l=r.length;
if(e.isFunction(c))for(;
m<l;
m++)x=r[m],(d=/^\+/.test(x))&&(x=x.substr(1)||"*"),x=b[x]=b[x]||[],x[d?"unshift":"push"](c)
}
}function oa(b,j,z,e,d,r){
d=d||j.dataTypes[0];
r=r||{

};
r[d]=!0;
var m;
d=b[d];
for(var l=0,f=d?d.length:0,g=b===$a;
l<f&&(g||!m);
l++)m=d[l](j,z,e),"string"==typeof m&&(!g||r[m]?m=c:(j.dataTypes.unshift(m),
m=oa(b,j,z,e,m,r)));
return(g||!m)&&!r["*"]&&(m=oa(b,j,z,e,"*",r)),m
}function ta(b,j){
var z,d,t=e.ajaxSettings.flatOptions||{

};
for(z in j)j[z]!==c&&((t[z]?b:d||(d={

}))[z]=j[z]);
d&&e.extend(!0,b,d)
}function Ab(){
try{
return new b.XMLHttpRequest
}catch(v){

}
}function Bb(){
return setTimeout(function(){
Ba=c
},0),Ba=e.now()
}function Cb(b,j,c){
var d,t=0,r=Ca.length,m=e.Deferred().always(function(){
delete l.elem
}),l=function(){
for(var j=Ba||Bb(),j=Math.max(0,f.startTime+f.duration-j),c=1-(j/f.duration||0),z=
0,e=f.tweens.length;
z<e;
z++)f.tweens[z].run(c);
return m.notifyWith(b,[f,c,j]),1>c&&e?j:(m.resolveWith(b,[f]),!1)
},f=m.promise({
elem:b,props:e.extend({

},j),opts:e.extend(!0,{
specialEasing:{

}
},c),originalProperties:j,originalOptions:c,startTime:Ba||Bb(),duration:c.duration,tweens:[],createTween:function(j,c){
var z=e.Tween(b,f.opts,j,c,f.opts.specialEasing[j]||f.opts.easing);
return f.tweens.push(z),z
},stop:function(j){
for(var c=0,z=j?f.tweens.length:0;
c<z;
c++)f.tweens[c].run(1);
return j?m.resolveWith(b,
[f,j]):m.rejectWith(b,[f,j]),this
}
});
j=f.props;
c=f.opts.specialEasing;
var g,p,q,s;
for(d in j)if(g=e.camelCase(d),p=c[g],q=j[d],e.isArray(q)&&(p=q[1],q=j[d]=q[0]),d!==g&&(j[g]=q,delete j[d]),(s=e.cssHooks[g])&&"expand"in s)for(d in q=s.expand(q),delete j[g],q)d in j||(j[d]=q[d],c[d]=p);
else c[g]=p;
for(;
t<r;
t++)if(d=Ca[t].call(f,b,j,f.opts))return d;
var n=f;
e.each(j,function(b,v){
for(var j=(ua[b]||[]).concat(ua["*"]),c=0,z=j.length;
c<z&&!j[c].call(n,b,v);
c++);

});
return e.isFunction(f.opts.start)&&f.opts.start.call(b,
f),e.fx.timer(e.extend(l,{
anim:f,queue:f.opts.queue,elem:b
})),f.progress(f.opts.progress).done(f.opts.done,f.opts.complete).fail(f.opts.fail).always(f.opts.always)
}function T(b,j,c,e,d){
return new T.prototype.init(b,j,c,e,d)
}function Da(b,j){
var c,e={
height:b
},d=0;
for(j=j?1:0;
4>d;
d+=2-j)c=fa[d],e["margin"+c]=e["padding"+c]=b;
return j&&(e.opacity=e.width=b),e
}function Db(b){
return e.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var Eb,Ea,E=b.document,zc=b.location,Ac=b.navigator,Bc=
b.jQuery,Cc=b.$,Fb=Array.prototype.push,aa=Array.prototype.slice,Gb=Array.prototype.indexOf,Dc=Object.prototype.toString,ab=Object.prototype.hasOwnProperty,bb=String.prototype.trim,e=function(b,j){
return new e.fn.init(b,j,Eb)
},Fa=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Ec=/\S/,ga=/\s+/,Fc=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Gc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Hb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Hc=/^[\],:{

}\s]*$/,Ic=/(?:^|:|,)(?:\s*\[)+/g,Jc=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,Kc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,
Lc=/^-ms-/,Mc=/-([\da-z])/gi,Nc=function(b,j){
return(j+"").toUpperCase()
},Ga=function(){
E.addEventListener?(E.removeEventListener("DOMContentLoaded",Ga,!1),e.ready()):"complete"===E.readyState&&(E.detachEvent("onreadystatechange",Ga),e.ready())
},Ib={

};
e.fn=e.prototype={
constructor:e,init:function(b,j,z){
var d,t;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&">"===b.charAt(b.length-1)&&3<=b.length?d=[null,b,null]:d=Gc.exec(b);

if(d&&(d[1]||!j)){
if(d[1])return j=j instanceof e?j[0]:j,t=j&&j.nodeType?j.ownerDocument||j:E,b=e.parseHTML(d[1],t,!0),Hb.test(d[1])&&e.isPlainObject(j)&&this.attr.call(b,j,!0),e.merge(this,b);
if((j=E.getElementById(d[2]))&&j.parentNode){
if(j.id!==d[2])return z.find(b);
this.length=1;
this[0]=j
}return this.context=E,this.selector=b,this
}return!j||j.jquery?(j||z).find(b):this.constructor(j).find(b)
}return e.isFunction(b)?z.ready(b):(b.selector!==c&&(this.selector=b.selector,this.context=b.context),e.makeArray(b,
this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return aa.call(this)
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
return this.pushStack(aa.apply(this,arguments),"slice",aa.call(arguments).join(","))
},map:function(b){
return this.pushStack(e.map(this,function(j,c){
return b.call(j,c,j)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Fb,sort:[].sort,splice:[].splice
};
e.fn.init.prototype=e.fn;
e.extend=e.fn.extend=function(){
var b,
j,z,d,t,r,m=arguments[0]||{

},f=1,l=arguments.length,g=!1;
"boolean"==typeof m&&(g=m,m=arguments[1]||{

},f=2);
"object"!=typeof m&&!e.isFunction(m)&&(m={

});
for(l===f&&(m=this,--f);
f<l;
f++)if(null!=(b=arguments[f]))for(j in b)z=m[j],d=b[j],m!==d&&(g&&d&&(e.isPlainObject(d)||(t=e.isArray(d)))?(t?(t=!1,r=z&&e.isArray(z)?z:[]):r=z&&e.isPlainObject(z)?z:{

},m[j]=e.extend(g,r,d)):d!==c&&(m[j]=d));
return m
};
e.extend({
noConflict:function(v){
return b.$===e&&(b.$=Cc),v&&b.jQuery===e&&(b.jQuery=Bc),e
},isReady:!1,
readyWait:1,holdReady:function(b){
b?e.readyWait++:e.ready(!0)
},ready:function(b){
if(!(!0===b?--e.readyWait:e.isReady)){
if(!E.body)return setTimeout(e.ready,1);
e.isReady=!0;
!0!==b&&0<--e.readyWait||(Ea.resolveWith(E,[e]),e.fn.trigger&&e(E).trigger("ready").off("ready"))
}
},isFunction:function(b){
return"function"===e.type(b)
},isArray:Array.isArray||function(b){
return"array"===e.type(b)
},isWindow:function(b){
return null!=b&&b==b.window
},isNumeric:function(b){
return!isNaN(parseFloat(b))&&isFinite(b)
},
type:function(b){
return null==b?String(b):Ib[Dc.call(b)]||"object"
},isPlainObject:function(b){
if(!b||"object"!==e.type(b)||b.nodeType||e.isWindow(b))return!1;
try{
if(b.constructor&&!ab.call(b,"constructor")&&!ab.call(b.constructor.prototype,"isPrototypeOf"))return!1
}catch(j){
return!1
}for(var z in b);
return z===c||ab.call(b,z)
},isEmptyObject:function(b){
for(var j in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,j,c){
var d;
return!b||"string"!=typeof b?null:("boolean"==
typeof j&&(c=j,j=0),j=j||E,(d=Hb.exec(b))?[j.createElement(d[1])]:(d=e.buildFragment([b],j,c?null:[]),e.merge([],(d.cacheable?e.clone(d.fragment):d.fragment).childNodes)))
},parseJSON:function(v){
if(!v||"string"!=typeof v)return null;
v=e.trim(v);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(v);
if(Hc.test(v.replace(Jc,"@").replace(Kc,"]").replace(Ic,"")))return(new Function("return "+v))();
e.error("Invalid JSON: "+v)
},parseXML:function(v){
var j,z;
if(!v||"string"!=typeof v)return null;
try{
b.DOMParser?
(z=new DOMParser,j=z.parseFromString(v,"text/xml")):(j=new ActiveXObject("Microsoft.XMLDOM"),j.async="false",j.loadXML(v))
}catch(d){
j=c
}return(!j||!j.documentElement||j.getElementsByTagName("parsererror").length)&&e.error("Invalid XML: "+v),j
},noop:function(){

},globalEval:function(v){
v&&Ec.test(v)&&(b.execScript||function(v){
b.eval.call(b,v)
})(v)
},camelCase:function(b){
return b.replace(Lc,"ms-").replace(Mc,Nc)
},nodeName:function(b,j){
return b.nodeName&&b.nodeName.toLowerCase()===j.toLowerCase()
},
each:function(b,j,z){
var d,t=0,r=b.length,m=r===c||e.isFunction(b);
if(z)if(m)for(d in b){
if(!1===j.apply(b[d],z))break
}else for(;
t<r&&!1!==j.apply(b[t++],z);
);
else if(m)for(d in b){
if(!1===j.call(b[d],d,b[d]))break
}else for(;
t<r&&!1!==j.call(b[t],t,b[t++]);
);
return b
},trim:bb&&!bb.call("\ufeff\u00a0")?function(b){
return null==b?"":bb.call(b)
}:function(b){
return null==b?"":(b+"").replace(Fc,"")
},makeArray:function(b,j){
var c,d=j||[];
return null!=b&&(c=e.type(b),null==b.length||"string"===c||"function"===
c||"regexp"===c||e.isWindow(b)?Fb.call(d,b):e.merge(d,b)),d
},inArray:function(b,j,c){
var e;
if(j){
if(Gb)return Gb.call(j,b,c);
e=j.length;
for(c=c?0>c?Math.max(0,e+c):c:0;
c<e;
c++)if(c in j&&j[c]===b)return c
}return-1
},merge:function(b,j){
var z=j.length,e=b.length,d=0;
if("number"==typeof z)for(;
d<z;
d++)b[e++]=j[d];
else for(;
j[d]!==c;
)b[e++]=j[d++];
return b.length=e,b
},grep:function(b,j,c){
var e,d=[],r=0,m=b.length;
for(c=!!c;
r<m;
r++)e=!!j(b[r],r),c!==e&&d.push(b[r]);
return d
},map:function(b,j,z){
var d,
t,r=[],m=0,f=b.length;
if(b instanceof e||f!==c&&"number"==typeof f&&(0<f&&b[0]&&b[f-1]||0===f||e.isArray(b)))for(;
m<f;
m++)d=j(b[m],m,z),null!=d&&(r[r.length]=d);
else for(t in b)d=j(b[t],t,z),null!=d&&(r[r.length]=d);
return r.concat.apply([],r)
},guid:1,proxy:function(b,j){
var z,d,t;
return"string"==typeof j&&(z=b[j],j=b,b=z),e.isFunction(b)?(d=aa.call(arguments,2),t=function(){
return b.apply(j,d.concat(aa.call(arguments)))
},t.guid=b.guid=b.guid||e.guid++,t):c
},access:function(b,j,z,d,t,r,m){
var f,l=
null==z,g=0,p=b.length;
if(z&&"object"==typeof z){
for(g in z)e.access(b,j,g,z[g],1,r,d);
t=1
}else if(d!==c){
f=m===c&&e.isFunction(d);
l&&(f?(f=j,j=function(b,v,j){
return f.call(e(b),j)
}):(j.call(b,d),j=null));
if(j)for(;
g<p;
g++)j(b[g],z,f?d.call(b[g],g,j(b[g],z)):d,m);
t=1
}return t?b:l?j.call(b):p?j(b[0],z):r
},now:function(){
return(new Date).getTime()
}
});
e.ready.promise=function(v){
if(!Ea)if(Ea=e.Deferred(),"complete"===E.readyState)setTimeout(e.ready,1);
else if(E.addEventListener)E.addEventListener("DOMContentLoaded",
Ga,!1),b.addEventListener("load",e.ready,!1);
else{
E.attachEvent("onreadystatechange",Ga);
b.attachEvent("onload",e.ready);
var j=!1;
try{
j=null==b.frameElement&&E.documentElement
}catch(c){

}j&&j.doScroll&&function t(){
if(!e.isReady){
try{
j.doScroll("left")
}catch(b){
return setTimeout(t,50)
}e.ready()
}
}()
}return Ea.promise(v)
};
e.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,j){
Ib["[object "+j+"]"]=j.toLowerCase()
});
Eb=e(E);
var Jb={

};
e.Callbacks=function(b){
var j;
if("string"==
typeof b){
if(!(j=Jb[b])){
j=b;
var z=Jb[j]={

};
j=(e.each(j.split(ga),function(b,v){
z[v]=!0
}),z)
}
}else j=e.extend({

},b);
b=j;
var d,t,r,m,f,l,g=[],p=!b.once&&[],q=function(j){
d=b.memory&&j;
t=!0;
l=m||0;
m=0;
f=g.length;
for(r=!0;
g&&l<f;
l++)if(!1===g[l].apply(j[0],j[1])&&b.stopOnFalse){
d=!1;
break
}r=!1;
g&&(p?p.length&&q(p.shift()):d?g=[]:s.disable())
},s={
add:function(){
if(g){
var j=g.length;
(function yc(j){
e.each(j,function(j,c){
var z=e.type(c);
"function"===z&&(!b.unique||!s.has(c))?g.push(c):c&&c.length&&"string"!==
z&&yc(c)
})
})(arguments);
r?f=g.length:d&&(m=j,q(d))
}return this
},remove:function(){
return g&&e.each(arguments,function(b,v){
for(var j;
-1<(j=e.inArray(v,g,j));
)g.splice(j,1),r&&(j<=f&&f--,j<=l&&l--)
}),this
},has:function(b){
return-1<e.inArray(b,g)
},empty:function(){
return g=[],this
},disable:function(){
return g=p=d=c,this
},disabled:function(){
return!g
},lock:function(){
return p=c,d||s.disable(),this
},locked:function(){
return!p
},fireWith:function(b,v){
return v=v||[],v=[b,v.slice?v.slice():v],g&&(!t||p)&&
(r?p.push(v):q(v)),this
},fire:function(){
return s.fireWith(this,arguments),this
},fired:function(){
return!!t
}
};
return s
};
e.extend({
Deferred:function(b){
var j=[["resolve","done",e.Callbacks("once memory"),"resolved"],["reject","fail",e.Callbacks("once memory"),"rejected"],["notify","progress",e.Callbacks("memory")]],c="pending",d={
state:function(){
return c
},always:function(){
return t.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return e.Deferred(function(v){
e.each(j,function(j,
c){
var z=c[0],d=b[j];
t[c[1]](e.isFunction(d)?function(){
var b=d.apply(this,arguments);
b&&e.isFunction(b.promise)?b.promise().done(v.resolve).fail(v.reject).progress(v.notify):v[z+"With"](this===t?v:this,[b])
}:v[z])
});
b=null
}).promise()
},promise:function(b){
return null!=b?e.extend(b,d):d
}
},t={

};
return d.pipe=d.then,e.each(j,function(b,v){
var e=v[2],f=v[3];
d[v[1]]=e.add;
f&&e.add(function(){
c=f
},j[b^1][2].disable,j[2][2].lock);
t[v[0]]=e.fire;
t[v[0]+"With"]=e.fireWith
}),d.promise(t),b&&b.call(t,t),t
},
when:function(b){
var j=0,c=aa.call(arguments),d=c.length,t=1!==d||b&&e.isFunction(b.promise)?d:0,r=1===t?b:e.Deferred(),m=function(b,v,j){
return function(c){
v[b]=this;
j[b]=1<arguments.length?aa.call(arguments):c;
j===f?r.notifyWith(v,j):--t||r.resolveWith(v,j)
}
},f,l,g;
if(1<d){
f=Array(d);
l=Array(d);
for(g=Array(d);
j<d;
j++)c[j]&&e.isFunction(c[j].promise)?c[j].promise().done(m(j,g,c)).fail(r.reject).progress(m(j,l,f)):--t
}return t||r.resolveWith(g,c),r.promise()
}
});
var Oc=e,cb,P,Ha,ha,Ia,Ja,U,ia,Ka,db,
va,Kb,J=E.createElement("div");
J.setAttribute("className","t");
J.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";
Ha=J.getElementsByTagName("*");
ha=J.getElementsByTagName("a")[0];
ha.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Ha||!Ha.length)cb={

};
else{
Ia=E.createElement("select");
Ja=Ia.appendChild(E.createElement("option"));
U=J.getElementsByTagName("input")[0];
P={
leadingWhitespace:3===J.firstChild.nodeType,tbody:!J.getElementsByTagName("tbody").length,htmlSerialize:!!J.getElementsByTagName("link").length,
style:/top/.test(ha.getAttribute("style")),hrefNormalized:"/a"===ha.getAttribute("href"),opacity:/^0.5/.test(ha.style.opacity),cssFloat:!!ha.style.cssFloat,checkOn:"on"===U.value,optSelected:Ja.selected,getSetAttribute:"t"!==J.className,enctype:!!E.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==E.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===E.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
U.checked=!0;
P.noCloneChecked=U.cloneNode(!0).checked;
Ia.disabled=!0;
P.optDisabled=!Ja.disabled;
try{
delete J.test
}catch(Qd){
P.deleteExpando=!1
}!J.addEventListener&&J.attachEvent&&J.fireEvent&&(J.attachEvent("onclick",Kb=function(){
P.noCloneEvent=!1
}),J.cloneNode(!0).fireEvent("onclick"),J.detachEvent("onclick",Kb));
U=E.createElement("input");
U.value="t";
U.setAttribute("type","radio");
P.radioValue="t"===U.value;
U.setAttribute("checked",
"checked");
U.setAttribute("name","t");
J.appendChild(U);
ia=E.createDocumentFragment();
ia.appendChild(J.lastChild);
P.checkClone=ia.cloneNode(!0).cloneNode(!0).lastChild.checked;
P.appendChecked=U.checked;
ia.removeChild(U);
ia.appendChild(J);
if(J.attachEvent)for(db in{
submit:!0,change:!0,focusin:!0
})Ka="on"+db,(va=Ka in J)||(J.setAttribute(Ka,"return;
"),va="function"==typeof J[Ka]),P[db+"Bubbles"]=va;
cb=(e(function(){
var v,j,c,e,d=E.getElementsByTagName("body")[0];
d&&(v=E.createElement("div"),v.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",d.insertBefore(v,d.firstChild),j=E.createElement("div"),v.appendChild(j),j.innerHTML="<table><tr><td></td><td>t</td></tr></table>",c=j.getElementsByTagName("td"),c[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",va=0===c[0].offsetHeight,c[0].style.display="",c[1].style.display="none",P.reliableHiddenOffsets=va&&0===c[0].offsetHeight,j.innerHTML="",j.style.cssText="box-sizing:border-box;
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
P.boxSizing=4===j.offsetWidth,P.doesNotIncludeMarginInBodyOffset=1!==d.offsetTop,b.getComputedStyle&&(P.pixelPosition="1%"!==(b.getComputedStyle(j,null)||{

}).top,P.boxSizingReliable="4px"===(b.getComputedStyle(j,null)||{
width:"4px"
}).width,e=E.createElement("div"),e.style.cssText=j.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",e.style.marginRight=e.style.width="0",j.style.width="1px",j.appendChild(e),P.reliableMarginRight=!parseFloat((b.getComputedStyle(e,null)||{

}).marginRight)),
"undefined"!=typeof j.style.zoom&&(j.innerHTML="",j.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",P.inlineBlockNeedsLayout=3===j.offsetWidth,j.style.display="block",j.style.overflow="visible",j.innerHTML="<div></div>",j.firstChild.style.width="5px",P.shrinkWrapBlocks=3!==j.offsetWidth,v.style.zoom=1),d.removeChild(v))
}),ia.removeChild(J),Ha=ha=Ia=Ja=U=ia=J=null,P)
}Oc.support=cb;
var uc=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,tc=/([A-Z])/g;

e.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(e.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(b){
return b=b.nodeType?e.cache[b[e.expando]]:b[e.expando],!!b&&!f(b)
},data:function(b,j,d,x){
if(e.acceptData(b)){
var t,r,m=e.expando,f="string"==typeof j,l=b.nodeType,g=l?e.cache:b,p=l?b[m]:b[m]&&m;
if(p&&g[p]&&(x||g[p].data)||!(f&&d===c)){
p||(l?b[m]=p=e.deletedIds.pop()||e.guid++:p=m);
g[p]||(g[p]={

},
l||(g[p].toJSON=e.noop));
if("object"==typeof j||"function"==typeof j)x?g[p]=e.extend(g[p],j):g[p].data=e.extend(g[p].data,j);
return t=g[p],x||(t.data||(t.data={

}),t=t.data),d!==c&&(t[e.camelCase(j)]=d),f?(r=t[j],null==r&&(r=t[e.camelCase(j)])):r=t,r
}
}
},removeData:function(b,j,c){
if(e.acceptData(b)){
var d,t,r,m=b.nodeType,l=m?e.cache:b,g=m?b[e.expando]:e.expando;
if(l[g]){
if(j&&(d=c?l[g]:l[g].data)){
e.isArray(j)||(j in d?j=[j]:(j=e.camelCase(j),j in d?j=[j]:j=j.split(" ")));
t=0;
for(r=j.length;
t<r;
t++)delete d[j[t]];

if(!(c?f:e.isEmptyObject)(d))return
}if(c||!(delete l[g].data,!f(l[g])))m?e.cleanData([b],!0):e.support.deleteExpando||l!=l.window?delete l[g]:l[g]=null
}
}
},_data:function(b,c,d){
return e.data(b,c,d,!0)
},acceptData:function(b){
var c=b.nodeName&&e.noData[b.nodeName.toLowerCase()];
return!c||!0!==c&&b.getAttribute("classid")===c
}
});
e.fn.extend({
data:function(b,j){
var z,x,t,r,m,f=this[0],l=0,g=null;
if(b===c){
if(this.length&&(g=e.data(f),1===f.nodeType&&!e._data(f,"parsedAttrs"))){
t=f.attributes;
for(m=t.length;
l<
m;
l++)r=t[l].name,r.indexOf("data-")||(r=e.camelCase(r.substring(5)),d(f,r,g[r]));
e._data(f,"parsedAttrs",!0)
}return g
}return"object"==typeof b?this.each(function(){
e.data(this,b)
}):(z=b.split(".",2),z[1]=z[1]?"."+z[1]:"",x=z[1]+"!",e.access(this,function(j){
if(j===c)return g=this.triggerHandler("getData"+x,[z[0]]),g===c&&f&&(g=e.data(f,b),g=d(f,b,g)),g===c&&z[1]?this.data(z[0]):g;
z[1]=j;
this.each(function(){
var c=e(this);
c.triggerHandler("setData"+x,z);
e.data(this,b,j);
c.triggerHandler("changeData"+
x,z)
})
},null,j,1<arguments.length,null,!1))
},removeData:function(b){
return this.each(function(){
e.removeData(this,b)
})
}
});
e.extend({
queue:function(b,c,d){
var x;
if(b)return c=(c||"fx")+"queue",x=e._data(b,c),d&&(!x||e.isArray(d)?x=e._data(b,c,e.makeArray(d)):x.push(d)),x||[]
},dequeue:function(b,c){
c=c||"fx";
var d=e.queue(b,c),x=d.length,t=d.shift(),r=e._queueHooks(b,c),m=function(){
e.dequeue(b,c)
};
"inprogress"===t&&(t=d.shift(),x--);
t&&("fx"===c&&d.unshift("inprogress"),delete r.stop,t.call(b,m,r));

!x&&r&&r.empty.fire()
},_queueHooks:function(b,c){
var d=c+"queueHooks";
return e._data(b,d)||e._data(b,d,{
empty:e.Callbacks("once memory").add(function(){
e.removeData(b,c+"queue",!0);
e.removeData(b,d,!0)
})
})
}
});
e.fn.extend({
queue:function(b,j){
var d=2;
return"string"!=typeof b&&(j=b,b="fx",d--),arguments.length<d?e.queue(this[0],b):j===c?this:this.each(function(){
var c=e.queue(this,b,j);
e._queueHooks(this,b);
"fx"===b&&"inprogress"!==c[0]&&e.dequeue(this,b)
})
},dequeue:function(b){
return this.each(function(){
e.dequeue(this,
b)
})
},delay:function(b,c){
return b=e.fx?e.fx.speeds[b]||b:b,c=c||"fx",this.queue(c,function(c,j){
var d=setTimeout(c,b);
j.stop=function(){
clearTimeout(d)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,j){
var d,x=1,t=e.Deferred(),r=this,m=this.length,f=function(){
--x||t.resolveWith(r,[r])
};
"string"!=typeof b&&(j=b,b=c);
for(b=b||"fx";
m--;
)(d=e._data(r[m],b+"queueHooks"))&&d.empty&&(x++,d.empty.add(f));
return f(),t.promise(j)
}
});
var ca,Lb,Mb,Nb=/[\t\r\n]/g,Pc=/\r/g,Qc=/^(?:button|input)$/i,
Rc=/^(?:button|input|object|select|textarea)$/i,Sc=/^a(?:rea|)$/i,Ob=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Pb=e.support.getSetAttribute;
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
}catch(j){

}
})
},addClass:function(b){
var c,d,x,t,r,m,f;
if(e.isFunction(b))return this.each(function(c){
e(this).addClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b){
c=b.split(ga);
d=0;
for(x=this.length;
d<x;
d++)if(t=this[d],1===t.nodeType)if(!t.className&&1===c.length)t.className=b;
else{
r=" "+t.className+" ";
m=0;
for(f=c.length;
m<f;
m++)0>r.indexOf(" "+c[m]+" ")&&(r+=c[m]+" ");
t.className=e.trim(r)
}
}return this
},removeClass:function(b){
var j,
d,x,t,r,m,f;
if(e.isFunction(b))return this.each(function(c){
e(this).removeClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b||b===c){
j=(b||"").split(ga);
m=0;
for(f=this.length;
m<f;
m++)if(x=this[m],1===x.nodeType&&x.className){
d=(" "+x.className+" ").replace(Nb," ");
t=0;
for(r=j.length;
t<r;
t++)for(;
0<=d.indexOf(" "+j[t]+" ");
)d=d.replace(" "+j[t]+" "," ");
x.className=b?e.trim(d):""
}
}return this
},toggleClass:function(b,c){
var d=typeof b,x="boolean"==typeof c;
return e.isFunction(b)?this.each(function(d){
e(this).toggleClass(b.call(this,
d,this.className,c),c)
}):this.each(function(){
if("string"===d)for(var t,r=0,m=e(this),f=c,l=b.split(ga);
t=l[r++];
)f=x?f:!m.hasClass(t),m[f?"addClass":"removeClass"](t);
else if("undefined"===d||"boolean"===d)this.className&&e._data(this,"__className__",this.className),this.className=this.className||!1===b?"":e._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var c=0,d=this.length;
c<d;
c++)if(1===this[c].nodeType&&0<=(" "+this[c].className+" ").replace(Nb," ").indexOf(b))return!0;

return!1
},val:function(b){
var j,d,x,t=this[0];
if(arguments.length)return x=e.isFunction(b),this.each(function(d){
var z,t=e(this);
if(1===this.nodeType&&(x?z=b.call(this,d,t.val()):z=b,null==z?z="":"number"==typeof z?z+="":e.isArray(z)&&(z=e.map(z,function(b){
return null==b?"":b+""
})),j=e.valHooks[this.type]||e.valHooks[this.nodeName.toLowerCase()],!j||!("set"in j)||j.set(this,z,"value")===c))this.value=z
});
if(t)return j=e.valHooks[t.type]||e.valHooks[t.nodeName.toLowerCase()],j&&"get"in j&&(d=j.get(t,
"value"))!==c?d:(d=t.value,"string"==typeof d?d.replace(Pc,""):null==d?"":d)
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
var c,d,x=b.selectedIndex,t=[],r=b.options,m="select-one"===b.type;
if(0>x)return null;
b=m?x:0;
for(d=m?x+1:r.length;
b<d;
b++)if(c=r[b],c.selected&&(e.support.optDisabled?!c.disabled:null===c.getAttribute("disabled"))&&(!c.parentNode.disabled||!e.nodeName(c.parentNode,"optgroup"))){
c=e(c).val();

if(m)return c;
t.push(c)
}return m&&!t.length&&r.length?e(r[x]).val():t
},set:function(b,c){
var d=e.makeArray(c);
return e(b).find("option").each(function(){
this.selected=0<=e.inArray(e(this).val(),d)
}),d.length||(b.selectedIndex=-1),d
}
}
},attrFn:{

},attr:function(b,j,d,x){
var t,r,m=b.nodeType;
if(b&&!(3===m||8===m||2===m)){
if(x&&e.isFunction(e.fn[j]))return e(b)[j](d);
if("undefined"==typeof b.getAttribute)return e.prop(b,j,d);
(x=1!==m||!e.isXMLDoc(b))&&(j=j.toLowerCase(),r=e.attrHooks[j]||(Ob.test(j)?Lb:
ca));
if(d!==c){
if(null===d){
e.removeAttr(b,j);
return
}return r&&"set"in r&&x&&(t=r.set(b,d,j))!==c?t:(b.setAttribute(j,d+""),d)
}return r&&"get"in r&&x&&null!==(t=r.get(b,j))?t:(t=b.getAttribute(j),null===t?c:t)
}
},removeAttr:function(b,c){
var d,x,t,r,m=0;
if(c&&1===b.nodeType)for(x=c.split(ga);
m<x.length;
m++)(t=x[m])&&(d=e.propFix[t]||t,r=Ob.test(t),r||e.attr(b,t,""),b.removeAttribute(Pb?t:d),r&&d in b&&(b[d]=!1))
},attrHooks:{
type:{
set:function(b,c){
if(Qc.test(b.nodeName)&&b.parentNode)e.error("type property can't be changed");

else if(!e.support.radioValue&&"radio"===c&&e.nodeName(b,"input")){
var d=b.value;
return b.setAttribute("type",c),d&&(b.value=d),c
}
}
},value:{
get:function(b,c){
return ca&&e.nodeName(b,"button")?ca.get(b,c):c in b?b.value:null
},set:function(b,c,d){
if(ca&&e.nodeName(b,"button"))return ca.set(b,c,d);
b.value=c
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",
usemap:"useMap",frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,j,d){
var x,t,r,m=b.nodeType;
if(b&&!(3===m||8===m||2===m))return r=1!==m||!e.isXMLDoc(b),r&&(j=e.propFix[j]||j,t=e.propHooks[j]),d!==c?t&&"set"in t&&(x=t.set(b,d,j))!==c?x:b[j]=d:t&&"get"in t&&null!==(x=t.get(b,j))?x:b[j]
},propHooks:{
tabIndex:{
get:function(b){
var j=b.getAttributeNode("tabindex");
return j&&j.specified?parseInt(j.value,10):Rc.test(b.nodeName)||Sc.test(b.nodeName)&&b.href?0:c
}
}
}
});
Lb={
get:function(b,
j){
var d,x=e.prop(b,j);
return!0===x||"boolean"!=typeof x&&(d=b.getAttributeNode(j))&&!1!==d.nodeValue?j.toLowerCase():c
},set:function(b,c,d){
var x;
return!1===c?e.removeAttr(b,d):(x=e.propFix[d]||d,x in b&&(b[x]=!0),b.setAttribute(d,d.toLowerCase())),d
}
};
Pb||(Mb={
name:!0,id:!0,coords:!0
},ca=e.valHooks.button={
get:function(b,j){
var d;
return d=b.getAttributeNode(j),d&&(Mb[j]?""!==d.value:d.specified)?d.value:c
},set:function(b,c,d){
var e=b.getAttributeNode(d);
return e||(e=E.createAttribute(d),b.setAttributeNode(e)),
e.value=c+""
}
},e.each(["width","height"],function(b,c){
e.attrHooks[c]=e.extend(e.attrHooks[c],{
set:function(b,v){
if(""===v)return b.setAttribute(c,"auto"),v
}
})
}),e.attrHooks.contenteditable={
get:ca.get,set:function(b,c,d){
""===c&&(c="false");
ca.set(b,c,d)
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
add:function(b,j,d,x,t){
var r,m,f,l,g,p,q,s,n;
if(!(3===b.nodeType||8===b.nodeType||!j||!d||!(r=e._data(b)))){
d.handler&&(q=d,d=q.handler,t=q.selector);

d.guid||(d.guid=e.guid++);
(f=r.events)||(r.events=f={

});
(m=r.handle)||(r.handle=m=function(b){
return"undefined"!=typeof e&&(!b||e.event.triggered!==b.type)?e.event.dispatch.apply(m.elem,arguments):c
},m.elem=b);
j=e.trim(Sb(j)).split(" ");
for(r=0;
r<j.length;
r++){
l=Qb.exec(j[r])||[];
g=l[1];
p=(l[2]||"").split(".").sort();
n=e.event.special[g]||{

};
g=(t?n.delegateType:n.bindType)||g;
n=e.event.special[g]||{

};
l=e.extend({
type:g,origType:l[1],data:x,handler:d,guid:d.guid,selector:t,needsContext:t&&e.expr.match.needsContext.test(t),
namespace:p.join(".")
},q);
s=f[g];
if(!s&&(s=f[g]=[],s.delegateCount=0,!n.setup||!1===n.setup.call(b,x,p,m)))b.addEventListener?b.addEventListener(g,m,!1):b.attachEvent&&b.attachEvent("on"+g,m);
n.add&&(n.add.call(b,l),l.handler.guid||(l.handler.guid=d.guid));
t?s.splice(s.delegateCount++,0,l):s.push(l);
e.event.global[g]=!0
}b=null
}
},global:{

},remove:function(b,c,d,x,t){
var r,m,f,l,g,p,q,s,n,A,u=e.hasData(b)&&e._data(b);
if(u&&(q=u.events)){
c=e.trim(Sb(c||"")).split(" ");
for(r=0;
r<c.length;
r++)if(m=Qb.exec(c[r])||
[],f=l=m[1],m=m[2],f){
s=e.event.special[f]||{

};
f=(x?s.delegateType:s.bindType)||f;
n=q[f]||[];
g=n.length;
m=m?RegExp("(^|\\.)"+m.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(p=0;
p<n.length;
p++)A=n[p],(t||l===A.origType)&&(!d||d.guid===A.guid)&&(!m||m.test(A.namespace))&&(!x||x===A.selector||"**"===x&&A.selector)&&(n.splice(p--,1),A.selector&&n.delegateCount--,s.remove&&s.remove.call(b,A));
0===n.length&&g!==n.length&&((!s.teardown||!1===s.teardown.call(b,m,u.handle))&&e.removeEvent(b,
f,u.handle),delete q[f])
}else for(f in q)e.event.remove(b,f+c[r],d,x,!0);
e.isEmptyObject(q)&&(delete u.handle,e.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(v,j,d,x){
if(!d||3!==d.nodeType&&8!==d.nodeType){
var t,f,m,l,g,p,q,s=v.type||v;
l=[];
if(!Rb.test(s+e.event.triggered)&&(0<=s.indexOf("!")&&(s=s.slice(0,-1),t=!0),0<=s.indexOf(".")&&(l=s.split("."),s=l.shift(),l.sort()),d&&!e.event.customEvent[s]||e.event.global[s]))if(v="object"==typeof v?v[e.expando]?
v:new e.Event(s,v):new e.Event(s),v.type=s,v.isTrigger=!0,v.exclusive=t,v.namespace=l.join("."),v.namespace_re=v.namespace?RegExp("(^|\\.)"+l.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,l=0>s.indexOf(":")?"on"+s:"",d){
if(v.result=c,v.target||(v.target=d),j=null!=j?e.makeArray(j):[],j.unshift(v),g=e.event.special[s]||{

},!(g.trigger&&!1===g.trigger.apply(d,j))){
q=[[d,g.bindType||s]];
if(!x&&!g.noBubble&&!e.isWindow(d)){
f=g.delegateType||s;
t=Rb.test(f+s)?d:d.parentNode;
for(m=d;
t;
t=t.parentNode)q.push([t,f]),
m=t;
m===(d.ownerDocument||E)&&q.push([m.defaultView||m.parentWindow||b,f])
}for(f=0;
f<q.length&&!v.isPropagationStopped();
f++)t=q[f][0],v.type=q[f][1],(p=(e._data(t,"events")||{

})[v.type]&&e._data(t,"handle"))&&p.apply(t,j),(p=l&&t[l])&&e.acceptData(t)&&p.apply&&!1===p.apply(t,j)&&v.preventDefault();
return v.type=s,!x&&!v.isDefaultPrevented()&&(!g._default||!1===g._default.apply(d.ownerDocument,j))&&("click"!==s||!e.nodeName(d,"a"))&&e.acceptData(d)&&l&&d[s]&&("focus"!==s&&"blur"!==s||0!==v.target.offsetWidth)&&
!e.isWindow(d)&&(m=d[l],m&&(d[l]=null),e.event.triggered=s,d[s](),e.event.triggered=c,m&&(d[l]=m)),v.result
}
}else for(f in d=e.cache,d)d[f].events&&d[f].events[s]&&e.event.trigger(v,j,d[f].handle.elem,!0)
}
},dispatch:function(v){
v=e.event.fix(v||b.event);
var j,d,x,t,f,m,l=(e._data(this,"events")||{

})[v.type]||[],g=l.delegateCount,p=aa.call(arguments),s=!v.exclusive&&!v.namespace,q=e.event.special[v.type]||{

},n=[];
p[0]=v;
v.delegateTarget=this;
if(!(q.preDispatch&&!1===q.preDispatch.call(this,v))){
if(g&&
(!v.button||"click"!==v.type))for(d=v.target;
d!=this;
d=d.parentNode||this)if(!0!==d.disabled||"click"!==v.type){
t={

};
f=[];
for(j=0;
j<g;
j++)x=l[j],m=x.selector,t[m]===c&&(t[m]=x.needsContext?0<=e(m,this).index(d):e.find(m,this,null,[d]).length),t[m]&&f.push(x);
f.length&&n.push({
elem:d,matches:f
})
}l.length>g&&n.push({
elem:this,matches:l.slice(g)
});
for(j=0;
j<n.length&&!v.isPropagationStopped();
j++){
t=n[j];
v.currentTarget=t.elem;
for(d=0;
d<t.matches.length&&!v.isImmediatePropagationStopped();
d++)if(x=t.matches[d],
s||!v.namespace&&!x.namespace||v.namespace_re&&v.namespace_re.test(x.namespace))v.data=x.data,v.handleObj=x,x=((e.event.special[x.origType]||{

}).handle||x.handler).apply(t.elem,p),x!==c&&(v.result=x,!1===x&&(v.preventDefault(),v.stopPropagation()))
}return q.postDispatch&&q.postDispatch.call(this,v),v.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,c){
return null==b.which&&(b.which=null!=c.charCode?c.charCode:c.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,j){
var d,e,t,f=j.button,m=j.fromElement;
return null==b.pageX&&null!=j.clientX&&(d=b.target.ownerDocument||E,e=d.documentElement,t=d.body,b.pageX=j.clientX+(e&&e.scrollLeft||t&&t.scrollLeft||0)-(e&&e.clientLeft||
t&&t.clientLeft||0),b.pageY=j.clientY+(e&&e.scrollTop||t&&t.scrollTop||0)-(e&&e.clientTop||t&&t.clientTop||0)),!b.relatedTarget&&m&&(b.relatedTarget=m===b.target?j.toElement:m),!b.which&&f!==c&&(b.which=f&1?1:f&2?3:f&4?2:0),b
}
},fix:function(b){
if(b[e.expando])return b;
var c,d,x=b,t=e.event.fixHooks[b.type]||{

},f=t.props?this.props.concat(t.props):this.props;
b=e.Event(x);
for(c=f.length;
c;
)d=f[--c],b[d]=x[d];
return b.target||(b.target=x.srcElement||E),3===b.target.nodeType&&(b.target=b.target.parentNode),
b.metaKey=!!b.metaKey,t.filter?t.filter(b,x):b
},special:{
load:{
noBubble:!0
},focus:{
delegateType:"focusin"
},blur:{
delegateType:"focusout"
},beforeunload:{
setup:function(b,c,d){
e.isWindow(this)&&(this.onbeforeunload=d)
},teardown:function(b,c){
this.onbeforeunload===c&&(this.onbeforeunload=null)
}
}
},simulate:function(b,c,d,x){
b=e.extend(new e.Event,d,{
type:b,isSimulated:!0,originalEvent:{

}
});
x?e.event.trigger(b,null,c):e.event.dispatch.call(c,b);
b.isDefaultPrevented()&&d.preventDefault()
}
};
e.event.handle=
e.event.dispatch;
e.removeEvent=E.removeEventListener?function(b,c,d){
b.removeEventListener&&b.removeEventListener(c,d,!1)
}:function(b,c,d){
c="on"+c;
b.detachEvent&&("undefined"==typeof b[c]&&(b[c]=null),b.detachEvent(c,d))
};
e.Event=function(b,c){
if(this instanceof e.Event)b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?n:g):this.type=b,c&&e.extend(this,c),this.timeStamp=b&&b.timeStamp||e.now(),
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
},isDefaultPrevented:g,isPropagationStopped:g,isImmediatePropagationStopped:g
};

e.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(b,c){
e.event.special[b]={
delegateType:c,bindType:c,handle:function(b){
var v,d=b.relatedTarget,f=b.handleObj;
if(!d||d!==this&&!e.contains(this,d))b.type=f.origType,v=f.handler.apply(this,arguments),b.type=c;
return v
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
var d=0,x=function(b){
e.event.simulate(c,b.target,e.event.fix(b),!0)
};
e.event.special[c]=
{
setup:function(){
0===d++&&E.addEventListener(b,x,!0)
},teardown:function(){
0===--d&&E.removeEventListener(b,x,!0)
}
}
});
e.fn.extend({
on:function(b,j,d,x,f){
var l,m;
if("object"==typeof b){
"string"!=typeof j&&(d=d||j,j=c);
for(m in b)this.on(m,j,d,b[m],f);
return this
}null==d&&null==x?(x=j,d=j=c):null==x&&("string"==typeof j?(x=d,d=c):(x=d,d=j,j=c));
if(!1===x)x=g;
else if(!x)return this;
return 1===f&&(l=x,x=function(b){
return e().off(b),l.apply(this,arguments)
},x.guid=l.guid||(l.guid=e.guid++)),this.each(function(){
e.event.add(this,
b,x,d,j)
})
},one:function(b,c,d,e){
return this.on(b,c,d,e,1)
},off:function(b,j,d){
var x,f;
if(b&&b.preventDefault&&b.handleObj)return x=b.handleObj,e(b.delegateTarget).off(x.namespace?x.origType+"."+x.namespace:x.origType,x.selector,x.handler),this;
if("object"==typeof b){
for(f in b)this.off(f,j,b[f]);
return this
}if(!1===j||"function"==typeof j)d=j,j=c;
return!1===d&&(d=g),this.each(function(){
e.event.remove(this,b,d,j)
})
},bind:function(b,c,d){
return this.on(b,null,c,d)
},unbind:function(b,c){
return this.off(b,
null,c)
},live:function(b,c,d){
return e(this.context).on(b,this.selector,c,d),this
},die:function(b,c){
return e(this.context).off(b,this.selector||"**",c),this
},delegate:function(b,c,d,e){
return this.on(c,b,d,e)
},undelegate:function(b,c,d){
return 1===arguments.length?this.off(b,"**"):this.off(c,b||"**",d)
},trigger:function(b,c){
return this.each(function(){
e.event.trigger(b,c,this)
})
},triggerHandler:function(b,c){
if(this[0])return e.event.trigger(b,c,this[0],!0)
},toggle:function(b){
var c=arguments,d=
b.guid||e.guid++,x=0,f=function(d){
var z=(e._data(this,"lastToggle"+b.guid)||0)%x;
return e._data(this,"lastToggle"+b.guid,z+1),d.preventDefault(),c[z].apply(this,arguments)||!1
};
for(f.guid=d;
x<c.length;
)c[x++].guid=d;
return this.click(f)
},hover:function(b,c){
return this.mouseenter(b).mouseleave(c||b)
}
});
e.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),
function(b,c){
e.fn[c]=function(b,d){
return null==d&&(d=b,b=null),0<arguments.length?this.on(c,null,b,d):this.trigger(c)
};
Uc.test(c)&&(e.event.fixHooks[c]=e.event.keyHooks);
Vc.test(c)&&(e.event.fixHooks[c]=e.event.mouseHooks)
});
var Wc=b,G=function(b,c,d,e){
d=d||[];
c=c||X;
var f,l,m,g,p=c.nodeType;
if(!b||"string"!=typeof b)return d;
if(1!==p&&9!==p)return[];
m=La(c);
if(!m&&!e&&(f=Xc.exec(b)))if(g=f[1])if(9===p){
l=c.getElementById(g);
if(!l||!l.parentNode)return d;
if(l.id===g)return d.push(l),d
}else{
if(c.ownerDocument&&
(l=c.ownerDocument.getElementById(g))&&Tb(c,l)&&l.id===g)return d.push(l),d
}else{
if(f[2])return pa.apply(d,qa.call(c.getElementsByTagName(b),0)),d;
if((g=f[3])&&Ub&&c.getElementsByClassName)return pa.apply(d,qa.call(c.getElementsByClassName(g),0)),d
}return fb(b.replace(Ma,"$1"),c,d,e,m)
},wa=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===b
}
},Vb=function(b){
return function(c){
var d=c.nodeName.toLowerCase();
return("input"===d||"button"===d)&&c.type===b
}
},ja=function(b){
return Y(function(c){
return c=
+c,Y(function(d,e){
for(var f,l=b([],d.length,c),m=l.length;
m--;
)d[f=l[m]]&&(d[f]=!(e[f]=d[f]))
})
})
},Na=function(b,c,d){
if(b===c)return d;
for(b=b.nextSibling;
b;
){
if(b===c)return-1;
b=b.nextSibling
}return 1
},Pa=function(b,c){
var d,e,f,l,m,g,p;
if(m=Wb[O][b])return c?0:m.slice(0);
m=b;
g=[];
for(p=H.preFilter;
m;
){
if(!d||(e=Yc.exec(m)))e&&(m=m.slice(e[0].length)),g.push(f=[]);
d=!1;
if(e=Zc.exec(m))f.push(d=new Xb(e.shift())),m=m.slice(d.length),d.type=e[0].replace(Ma," ");
for(l in H.filter)(e=Oa[l].exec(m))&&
(!p[l]||(e=p[l](e,X,!0)))&&(f.push(d=new Xb(e.shift())),m=m.slice(d.length),d.type=l,d.matches=e);
if(!d)break
}return c?m.length:m?G.error(b):Wb(b,g).slice(0)
},hb=function(b,c,d){
var e=c.dir,f=d&&"parentNode"===c.dir,l=$c++;
return c.first?function(c,d,j){
for(;
c=c[e];
)if(f||1===c.nodeType)return b(c,d,j)
}:function(c,d,j){
if(j)for(;
c=c[e];
){
if((f||1===c.nodeType)&&b(c,d,j))return c
}else for(var z,g=xa+" "+l+" ",p=g+gb;
c=c[e];
)if(f||1===c.nodeType){
if((z=c[O])===p)return c.sizset;
if("string"==typeof z&&
0===z.indexOf(g)){
if(c.sizset)return c
}else{
c[O]=p;
if(b(c,d,j))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},ib=function(b){
return 1<b.length?function(c,d,e){
for(var f=b.length;
f--;
)if(!b[f](c,d,e))return!1;
return!0
}:b[0]
},Qa=function(b,c,d,e,f){
for(var l,m=[],g=0,p=b.length,s=null!=c;
g<p;
g++)if(l=b[g])if(!d||d(l,e,f))m.push(l),s&&c.push(g);
return m
},jb=function(b,c,d,e,f,l){
return e&&!e[O]&&(e=jb(e)),f&&!f[O]&&(f=jb(f,l)),Y(function(l,g,r,p){
if(!l||!f){
var s,q,n=[],A=[],u=g.length;
if(!(q=l)){
q=c||"*";
var C=
r.nodeType?[r]:r,B=[];
s=0;
for(var D=C.length;
s<D;
s++)G(q,C[s],B,l);
q=B
}C=b&&(l||!c)?Qa(q,n,b,r,p):q;
B=d?f||(l?b:u||e)?[]:g:C;
d&&d(C,B,r,p);
if(e){
q=Qa(B,A);
e(q,[],r,p);
for(r=q.length;
r--;
)if(s=q[r])B[A[r]]=!(C[A[r]]=s)
}if(l)for(r=b&&B.length;
r--;
){
if(s=B[r])l[n[r]]=!(g[n[r]]=s)
}else B=Qa(B===g?B.splice(u,B.length):B),f?f(null,g,B,p):pa.apply(g,B)
}
})
},kb=function(b){
var c,d,e,f=b.length,l=H.relative[b[0].type];
d=l||H.relative[" "];
for(var m=l?1:0,g=hb(function(b){
return b===c
},d,!0),p=hb(function(b){
return-1<
Yb.call(c,b)
},d,!0),s=[function(b,d,v){
return!l&&(v||d!==Ra)||((c=d).nodeType?g(b,d,v):p(b,d,v))
}];
m<f;
m++)if(d=H.relative[b[m].type])s=[hb(ib(s),d)];
else{
d=H.filter[b[m].type].apply(null,b[m].matches);
if(d[O]){
for(e=++m;
e<f&&!H.relative[b[e].type];
e++);
return jb(1<m&&ib(s),1<m&&b.slice(0,m-1).join("").replace(Ma,"$1"),d,m<e&&kb(b.slice(m,e)),e<f&&kb(b=b.slice(e)),e<f&&b.join(""))
}s.push(d)
}return ib(s)
},fb=function(b,c,d,e,f){
var l,m,g,p,s=Pa(b);
if(!e&&1===s.length){
m=s[0]=s[0].slice(0);
if(2<m.length&&
"ID"===(g=m[0]).type&&9===c.nodeType&&!f&&H.relative[m[1].type]){
c=H.find.ID(g.matches[0].replace(ka,""),c,f)[0];
if(!c)return d;
b=b.slice(m.shift().length)
}for(l=Oa.POS.test(b)?-1:m.length-1;
0<=l;
l--){
g=m[l];
if(H.relative[p=g.type])break;
if(p=H.find[p])if(e=p(g.matches[0].replace(ka,""),lb.test(m[0].type)&&c.parentNode||c,f)){
m.splice(l,1);
b=e.length&&m.join("");
if(!b)return pa.apply(d,qa.call(e,0)),d;
break
}
}
}return mb(b,s)(e,c,f,d,lb.test(b)),d
},Zb=function(){

},gb,nb,H,Sa,La,Tb,mb,ob,ya,Ra,$b=!0,
O=("sizcache"+Math.random()).replace(".",""),Xb=String,X=Wc.document,W=X.documentElement,xa=0,$c=0,ad=[].pop,pa=[].push,qa=[].slice,Yb=[].indexOf||function(b){
for(var c=0,d=this.length;
c<d;
c++)if(this[c]===b)return c;
return-1
},Y=function(b,c){
return b[O]=null==c||c,b
},pb=function(){
var b={

},c=[];
return Y(function(d,e){
return c.push(d)>H.cacheLength&&delete b[c.shift()],b[d]=e
},b)
},ac=pb(),Wb=pb(),bc=pb(),cc="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",qb=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+cc+")|[^:]|\\\\.)*|.*))\\)|)",Ma=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Yc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,Zc=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,bd=RegExp(qb),Xc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,lb=/[\x20\t\r\n\f]*[+~]/,cd=/h\d/i,dd=/input|select|textarea|button/i,ka=/\\(?!\\)/g,
Oa={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+cc),PSEUDO:RegExp("^"+qb),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
"i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)","i")
},da=function(b){
var c=X.createElement("div");
try{
return b(c)
}catch(d){
return!1
}finally{

}
},ed=da(function(b){
return b.appendChild(X.createComment("")),!b.getElementsByTagName("*").length
}),fd=da(function(b){
return b.innerHTML="<a href='#'></a>",b.firstChild&&"undefined"!==typeof b.firstChild.getAttribute&&"#"===b.firstChild.getAttribute("href")
}),
gd=da(function(b){
b.innerHTML="<select></select>";
b=typeof b.lastChild.getAttribute("multiple");
return"boolean"!==b&&"string"!==b
}),Ub=da(function(b){
return b.innerHTML="<div class='hidden e'></div><div class='hidden'></div>",!b.getElementsByClassName||!b.getElementsByClassName("e").length?!1:(b.lastChild.className="e",2===b.getElementsByClassName("e").length)
}),hd=da(function(b){
b.id=O+0;
b.innerHTML="<a name='"+O+"'></a><div name='"+O+"'></div>";
W.insertBefore(b,W.firstChild);
var c=X.getElementsByName&&
X.getElementsByName(O).length===2+X.getElementsByName(O+0).length;
return nb=!X.getElementById(O),W.removeChild(b),c
});
try{
qa.call(W.childNodes,0)[0].nodeType
}catch(Rd){
qa=function(b){
for(var c,d=[];
c=this[b];
b++)d.push(c);
return d
}
}G.matches=function(b,c){
return G(b,null,null,c)
};
G.matchesSelector=function(b,c){
return 0<G(c,null,null,[b]).length
};
Sa=G.getText=function(b){
var c,d="",e=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)d+=Sa(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[e];
e++)d+=Sa(c);
return d
};
La=G.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Tb=G.contains=W.contains?function(b,c){
var d=9===b.nodeType?b.documentElement:b,e=c&&c.parentNode;
return b===e||!(!e||!(1===e.nodeType&&d.contains&&d.contains(e)))
}:W.compareDocumentPosition?function(b,c){
return c&&!!(b.compareDocumentPosition(c)&16)
}:function(b,c){
for(;
c=c.parentNode;
)if(c===b)return!0;

return!1
};
G.attr=function(b,c){
var d,e=La(b);
return e||(c=c.toLowerCase()),(d=H.attrHandle[c])?d(b):e||gd?b.getAttribute(c):(d=b.getAttributeNode(c),d?"boolean"==typeof b[c]?b[c]?c:null:d.specified?d.value:null:null)
};
H=G.selectors={
cacheLength:50,createPseudo:Y,match:Oa,attrHandle:fd?{

}:{
href:function(b){
return b.getAttribute("href",2)
},type:function(b){
return b.getAttribute("type")
}
},find:{
ID:nb?function(b,c,d){
if("undefined"!==typeof c.getElementById&&!d)return(b=c.getElementById(b))&&b.parentNode?
[b]:[]
}:function(b,c,d){
if("undefined"!==typeof c.getElementById&&!d)return(c=c.getElementById(b))?c.id===b||"undefined"!==typeof c.getAttributeNode&&c.getAttributeNode("id").value===b?[c]:void 0:[]
},TAG:ed?function(b,c){
if("undefined"!==typeof c.getElementsByTagName)return c.getElementsByTagName(b)
}:function(b,c){
var d=c.getElementsByTagName(b);
if("*"===b){
for(var e,f=[],l=0;
e=d[l];
l++)1===e.nodeType&&f.push(e);
return f
}return d
},NAME:hd&&function(b,c){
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
return b[1]=b[1].replace(ka,""),b[3]=(b[4]||b[5]||"").replace(ka,""),"~="===b[2]&&(b[3]=" "+b[3]+" "),b.slice(0,4)
},CHILD:function(b){
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||G.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&G.error(b[0]),b
},PSEUDO:function(b){
var c,d;
if(Oa.CHILD.test(b[0]))return null;
if(b[3])b[2]=b[3];
else if(c=b[4])bd.test(c)&&(d=Pa(c,!0))&&(d=c.indexOf(")",c.length-d)-c.length)&&(c=c.slice(0,d),b[0]=b[0].slice(0,d)),b[2]=c;
return b.slice(0,3)
}
},filter:{
ID:nb?function(b){
return b=b.replace(ka,""),function(c){
return c.getAttribute("id")===b
}
}:function(b){
return b=b.replace(ka,""),function(c){
return(c="undefined"!==typeof c.getAttributeNode&&
c.getAttributeNode("id"))&&c.value===b
}
},TAG:function(b){
return"*"===b?function(){
return!0
}:(b=b.replace(ka,"").toLowerCase(),function(c){
return c.nodeName&&c.nodeName.toLowerCase()===b
})
},CLASS:function(b){
var c=ac[O][b];
return c||(c=ac(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
return c.test(b.className||"undefined"!==typeof b.getAttribute&&b.getAttribute("class")||"")
}
},ATTR:function(b,c,d){
return function(e){
e=G.attr(e,b);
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
var d,e=H.pseudos[b]||H.setFilters[b.toLowerCase()]||G.error("unsupported pseudo: "+b);
return e[O]?e(c):1<e.length?(d=[b,b,"",c],H.setFilters.hasOwnProperty(b.toLowerCase())?Y(function(b,d){
for(var v,f=e(b,c),l=f.length;
l--;
)v=Yb.call(b,f[l]),b[v]=!(d[v]=f[l])
}):function(b){
return e(b,0,d)
}):e
}
},pseudos:{
not:Y(function(b){
var c=[],d=[],e=mb(b.replace(Ma,"$1"));

return e[O]?Y(function(b,c,d,j){
j=e(b,null,j,[]);
for(var v=b.length;
v--;
)if(d=j[v])b[v]=!(c[v]=d)
}):function(b,v,f){
return c[0]=b,e(c,null,f,d),!d.pop()
}
}),has:Y(function(b){
return function(c){
return 0<G(b,c).length
}
}),contains:Y(function(b){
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
return cd.test(b.nodeName)
},text:function(b){
var c,d;
return"input"===b.nodeName.toLowerCase()&&"text"===(c=b.type)&&(null==(d=b.getAttribute("type"))||d.toLowerCase()===c)
},radio:wa("radio"),checkbox:wa("checkbox"),
file:wa("file"),password:wa("password"),image:wa("image"),submit:Vb("submit"),reset:Vb("reset"),button:function(b){
var c=b.nodeName.toLowerCase();
return"input"===c&&"button"===b.type||"button"===c
},input:function(b){
return dd.test(b.nodeName)
},focus:function(b){
var c=b.ownerDocument;
return b===c.activeElement&&(!c.hasFocus||c.hasFocus())&&(!!b.type||!!b.href)
},active:function(b){
return b===b.ownerDocument.activeElement
},first:ja(function(){
return[0]
}),last:ja(function(b,c){
return[c-1]
}),eq:ja(function(b,
c,d){
return[0>d?d+c:d]
}),even:ja(function(b,c){
for(var d=0;
d<c;
d+=2)b.push(d);
return b
}),odd:ja(function(b,c){
for(var d=1;
d<c;
d+=2)b.push(d);
return b
}),lt:ja(function(b,c,d){
for(c=0>d?d+c:d;
0<=--c;
)b.push(c);
return b
}),gt:ja(function(b,c,d){
for(d=0>d?d+c:d;
++d<c;
)b.push(d);
return b
})
}
};
ob=W.compareDocumentPosition?function(b,c){
return b===c?(ya=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return ya=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var d,e,f=[],l=[];
d=b.parentNode;
e=c.parentNode;
var m=d;
if(d===e)return Na(b,c);
if(!d)return-1;
if(!e)return 1;
for(;
m;
)f.unshift(m),m=m.parentNode;
for(m=e;
m;
)l.unshift(m),m=m.parentNode;
d=f.length;
e=l.length;
for(m=0;
m<d&&m<e;
m++)if(f[m]!==l[m])return Na(f[m],l[m]);
return m===d?Na(b,l[m],-1):Na(f[m],c,1)
};
[0,0].sort(ob);
$b=!ya;
G.uniqueSort=function(b){
var c,d=1;
ya=$b;
b.sort(ob);
if(ya)for(;
c=b[d];
d++)c===b[d-1]&&b.splice(d--,1);

return b
};
G.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
mb=G.compile=function(b,c){
var d,e=[],f=[],l=bc[O][b];
if(!l){
c||(c=Pa(b));
for(d=c.length;
d--;
)l=kb(c[d]),l[O]?e.push(l):f.push(l);
var m=0<e.length,g=0<f.length,p=function(b,c,d,j,v){
var l,z,r=[],s=0,q="0",n=b&&[],A=null!=v,B=Ra,u=b||g&&H.find.TAG("*",v&&c.parentNode||c),C=xa+=null==B?1:Math.E;
for(A&&(Ra=c!==X&&c,gb=p.el);
null!=(v=u[q]);
q++){
if(g&&v){
for(l=0;
z=f[l];
l++)if(z(v,c,d)){
j.push(v);
break
}A&&(xa=C,gb=
++p.el)
}m&&((v=!z&&v)&&s--,b&&n.push(v))
}s+=q;
if(m&&q!==s){
for(l=0;
z=e[l];
l++)z(n,r,c,d);
if(b){
if(0<s)for(;
q--;
)!n[q]&&!r[q]&&(r[q]=ad.call(j));
r=Qa(r)
}pa.apply(j,r);
A&&!b&&0<r.length&&1<s+e.length&&G.uniqueSort(j)
}return A&&(xa=C,Ra=B),n
};
d=(p.el=0,m?Y(p):p);
l=bc(b,d)
}return l
};
if(X.querySelectorAll){
var dc,id=fb,jd=/'|\\/g,kd=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,Z=[":focus"],Ta=[":active",":focus"],Ua=W.matchesSelector||W.mozMatchesSelector||W.webkitMatchesSelector||W.oMatchesSelector||
W.msMatchesSelector;
da(function(b){
b.innerHTML="<select><option selected=''></option></select>";
b.querySelectorAll("[selected]").length||Z.push("\\[[\\x20\\t\\r\\n\\f]*(?:checked|disabled|ismap|multiple|readonly|selected|value)");
b.querySelectorAll(":checked").length||Z.push(":checked")
});
da(function(b){
b.innerHTML="<p test=''></p>";
b.querySelectorAll("[test^='']").length&&Z.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:\"\"|'')");
b.innerHTML="<input type='hidden'/>";
b.querySelectorAll(":enabled").length||Z.push(":enabled",
":disabled")
});
Z=RegExp(Z.join("|"));
fb=function(b,c,d,e,f){
if(!e&&!f&&(!Z||!Z.test(b))){
var l,m,g=!0,p=O;
m=c;
l=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
l=Pa(b);
(g=c.getAttribute("id"))?p=g.replace(jd,"\\$&"):c.setAttribute("id",p);
p="[id='"+p+"'] ";
for(m=l.length;
m--;
)l[m]=p+l[m].join("");
m=lb.test(b)&&c.parentNode||c;
l=l.join(",")
}if(l)try{
return pa.apply(d,qa.call(m.querySelectorAll(l),0)),d
}catch(s){

}finally{
g||c.removeAttribute("id")
}
}return id(b,c,d,e,f)
};
Ua&&
(da(function(b){
dc=Ua.call(b,"div");
try{
Ua.call(b,"[test!='']:sizzle"),Ta.push("!=",qb)
}catch(c){

}
}),Ta=RegExp(Ta.join("|")),G.matchesSelector=function(b,c){
c=c.replace(kd,"='$1']");
if(!La(b)&&!Ta.test(c)&&(!Z||!Z.test(c)))try{
var d=Ua.call(b,c);
if(d||dc||b.document&&11!==b.document.nodeType)return d
}catch(e){

}return 0<G(c,null,null,[b]).length
})
}H.pseudos.nth=H.pseudos.eq;
H.filters=Zb.prototype=H.pseudos;
H.setFilters=new Zb;
G.attr=e.attr;
e.find=G;
e.expr=G.selectors;
e.expr[":"]=e.expr.pseudos;
e.unique=
G.uniqueSort;
e.text=G.getText;
e.isXMLDoc=G.isXML;
e.contains=G.contains;
var ld=/Until$/,md=/^(?:parents|prev(?:Until|All))/,vc=/^.[^:#\[\.,]*$/,ec=e.expr.match.needsContext,nd={
children:!0,contents:!0,next:!0,prev:!0
};
e.fn.extend({
find:function(b){
var c,d,f,l,g,m,p=this;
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
c++)if(f=m.length,e.find(b,this[c],m),0<c)for(l=f;
l<m.length;
l++)for(g=
0;
g<f;
g++)if(m[g]===m[l]){
m.splice(l--,1);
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
return this.pushStack(A(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(A(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?ec.test(b)?0<=e(b,this.context).index(this[0]):0<e.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,f=0,l=this.length,
g=[],m=ec.test(b)||"string"!=typeof b?e(b,c||this.context):0;
f<l;
f++)for(d=this[f];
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
[b]:b),f=e.merge(this.get(),d);
return this.pushStack(u(d[0])||u(f[0])?f:e.unique(f))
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
var l=e.map(this,c,d);
return ld.test(b)||
(f=d),f&&"string"==typeof f&&(l=e.filter(f,l)),l=1<this.length&&!nd[b]?e.unique(l):l,1<this.length&&md.test(b)&&(l=l.reverse()),this.pushStack(l,b,aa.call(arguments).join(","))
}
});
e.extend({
filter:function(b,c,d){
return d&&(b=":not("+b+")"),1===c.length?e.find.matchesSelector(c[0],b)?[c[0]]:[]:e.find.matches(b,c)
},dir:function(b,d,f){
var l=[];
for(b=b[d];
b&&9!==b.nodeType&&(f===c||1!==b.nodeType||!e(b).is(f));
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
var xb="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",od=/ jQuery\d+="(?:null|\d+)"/g,rb=/^\s+/,fc=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,gc=/<([\w:]+)/,pd=/<tbody/i,qd=/<|&#?\w+;
/,rd=/<(?:script|style|link)/i,sd=/<(?:script|object|embed|option|style)/i,sb=RegExp("<(?:"+xb+")[\\s/>]","i"),yb=/^(?:checkbox|radio)$/,
hc=/checked\s*(?:[^=]|=\s*.checked.)/i,td=/\/(java|ecma)script/i,ud=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,V={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},ic=C(E),tb=ic.appendChild(E.createElement("div"));
V.optgroup=
V.option;
V.tbody=V.tfoot=V.colgroup=V.caption=V.thead;
V.th=V.td;
e.support.htmlSerialize||(V._default=[1,"X<div>","</div>"]);
e.fn.extend({
text:function(b){
return e.access(this,function(b){
return b===c?e.text(this):this.empty().append((this[0]&&this[0].ownerDocument||E).createTextNode(b))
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

},f=0,v=this.length;
if(b===c)return 1===d.nodeType?d.innerHTML.replace(od,""):c;
if("string"==typeof b&&!rd.test(b)&&(e.support.htmlSerialize||!sb.test(b))&&(e.support.leadingWhitespace||!rb.test(b))&&
!V[(gc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(fc,"<$1></$2>");
try{
for(;
f<v;
f++)d=this[f]||{

},1===d.nodeType&&(e.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(l){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return u(this[0])?this.length?this.pushStack(e(e.isFunction(b)?b():b),"replaceWith",b):this:e.isFunction(b)?this.each(function(c){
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
var l,g,p,m=0,s=b[0],q=[],n=this.length;
if(!e.support.checkClone&&1<n&&"string"==typeof s&&hc.test(s))return this.each(function(){
e(this).domManip(b,d,f)
});
if(e.isFunction(s))return this.each(function(l){
var g=e(this);
b[0]=s.call(this,l,d?g.html():c);
g.domManip(b,d,f)
});
if(this[0]){
l=e.buildFragment(b,this,q);
p=l.fragment;

g=p.firstChild;
1===p.childNodes.length&&(p=g);
if(g){
d=d&&e.nodeName(g,"tr");
for(l=l.cacheable||n-1;
m<n;
m++)f.call(d&&e.nodeName(this[m],"table")?this[m].getElementsByTagName("tbody")[0]||this[m].appendChild(this[m].ownerDocument.createElement("tbody")):this[m],m===l?p:e.clone(p,!0,!0))
}p=g=null;
q.length&&e.each(q,function(b,c){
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
var l,g,p,m=b[0];
return d=d||E,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof m&&512>m.length&&d===E&&"<"===m.charAt(0)&&!sd.test(m)&&(e.support.checkClone||!hc.test(m))&&(e.support.html5Clone||!sb.test(m))&&(g=!0,l=e.fragments[m],p=l!==c),l||(l=d.createDocumentFragment(),e.clean(b,d,l,f),g&&(e.fragments[m]=p&&l)),{
fragment:l,cacheable:g
}
};
e.fragments={

};
e.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
e.fn[b]=function(d){
var f,l=0,g=[];
d=e(d);
var m=d.length;
f=1===this.length&&this[0].parentNode;
if((null==f||f&&11===f.nodeType&&1===f.childNodes.length)&&1===m)return d[c](this[0]),this;
for(;
l<m;
l++)f=(0<l?this.clone(!0):this).get(),e(d[l])[c](f),g=g.concat(f);
return this.pushStack(g,b,d.selector)
}
});
e.extend({
clone:function(b,c,d){
var f,g,r,m;
e.support.html5Clone||e.isXMLDoc(b)||!sb.test("<"+b.nodeName+
">")?m=b.cloneNode(!0):(tb.innerHTML=b.outerHTML,tb.removeChild(m=tb.firstChild));
if((!e.support.noCloneEvent||!e.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!e.isXMLDoc(b)){
l(b,m);
f=p(b);
g=p(m);
for(r=0;
f[r];
++r)g[r]&&l(f[r],g[r])
}if(c&&(D(b,m),d)){
f=p(b);
g=p(m);
for(r=0;
f[r];
++r)D(f[r],g[r])
}return m
},clean:function(b,c,d,f){
var l,g,m,p,q,n,A,B=c===E&&ic,u=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=E;
for(l=0;
null!=(m=b[l]);
l++)if("number"==typeof m&&(m+=""),m){
if("string"==
typeof m)if(qd.test(m)){
B=B||C(c);
n=c.createElement("div");
B.appendChild(n);
m=m.replace(fc,"<$1></$2>");
g=(gc.exec(m)||["",""])[1].toLowerCase();
p=V[g]||V._default;
q=p[0];
for(n.innerHTML=p[1]+m+p[2];
q--;
)n=n.lastChild;
if(!e.support.tbody){
q=pd.test(m);
p="table"===g&&!q?n.firstChild&&n.firstChild.childNodes:"<table>"===p[1]&&!q?n.childNodes:[];
for(g=p.length-1;
0<=g;
--g)e.nodeName(p[g],"tbody")&&!p[g].childNodes.length&&p[g].parentNode.removeChild(p[g])
}!e.support.leadingWhitespace&&rb.test(m)&&n.insertBefore(c.createTextNode(rb.exec(m)[0]),
n.firstChild);
m=n.childNodes;
n.parentNode.removeChild(n)
}else m=c.createTextNode(m);
m.nodeType?u.push(m):e.merge(u,m)
}n&&(m=n=B=null);
if(!e.support.appendChecked)for(l=0;
null!=(m=u[l]);
l++)e.nodeName(m,"input")?s(m):"undefined"!=typeof m.getElementsByTagName&&e.grep(m.getElementsByTagName("input"),s);
if(d){
b=function(b){
if(!b.type||td.test(b.type))return f?f.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(l=0;
null!=(m=u[l]);
l++)if(!e.nodeName(m,"script")||!b(m))d.appendChild(m),
"undefined"!=typeof m.getElementsByTagName&&(A=e.grep(e.merge([],m.getElementsByTagName("script")),b),u.splice.apply(u,[l+1,0].concat(A)),l+=A.length)
}return u
},cleanData:function(b,c){
for(var d,f,l,g,m=0,p=e.expando,s=e.cache,q=e.support.deleteExpando,n=e.event.special;
null!=(l=b[m]);
m++)if(c||e.acceptData(l))if(d=(f=l[p])&&s[f]){
if(d.events)for(g in d.events)n[g]?e.event.remove(l,g):e.removeEvent(l,g,d.handle);
s[f]&&(delete s[f],q?delete l[p]:l.removeAttribute?l.removeAttribute(p):l[p]=null,e.deletedIds.push(f))
}
}
});

var Va,ea;
e.uaMatch=function(b){
b=b.toLowerCase();
b=/(chrome)[ \/]([\w.]+)/.exec(b)||/(webkit)[ \/]([\w.]+)/.exec(b)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(b)||/(msie) ([\w.]+)/.exec(b)||0>b.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(b)||[];
return{
browser:b[1]||"",version:b[2]||"0"
}
};
Va=e.uaMatch(Ac.userAgent);
ea={

};
Va.browser&&(ea[Va.browser]=!0,ea.version=Va.version);
ea.chrome?ea.webkit=!0:ea.webkit&&(ea.safari=!0);
e.browser=ea;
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
var c=b(E);
return b
};
var R,ma,na,ub=/alpha\([^)]*\)/i,vd=/opacity=([^)]*)/,wd=/^(top|right|bottom|left)$/,xd=/^(none|table(?!-c[ea]).+)/,jc=/^margin/,wc=RegExp("^("+Fa+")(.*)$","i"),za=RegExp("^("+Fa+")(?!px)[a-z%]+$","i"),yd=RegExp("^([-+])=("+Fa+")","i"),Za={

},zd={
position:"absolute",
visibility:"hidden",display:"block"
},kc={
letterSpacing:0,fontWeight:400
},fa=["Top","Right","Bottom","Left"],zb=["Webkit","O","Moz","ms"],Ad=e.fn.toggle;
e.fn.extend({
css:function(b,d){
return e.access(this,function(b,d,j){
return j!==c?e.style(b,d,j):e.css(b,d)
},b,d,1<arguments.length)
},show:function(){
return M(this,!0)
},hide:function(){
return M(this)
},toggle:function(b,c){
var d="boolean"==typeof b;
return e.isFunction(b)&&e.isFunction(c)?Ad.apply(this,arguments):this.each(function(){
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
var d=R(b,"opacity");
return""===d?"1":d
}
}
}
},cssNumber:{
fillOpacity:!0,fontWeight:!0,lineHeight:!0,opacity:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0
},cssProps:{
"float":e.support.cssFloat?"cssFloat":"styleFloat"
},style:function(b,d,f,l){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var g,p,m,s=e.camelCase(d),q=b.style;
d=e.cssProps[s]||(e.cssProps[s]=B(q,s));
m=e.cssHooks[d]||e.cssHooks[s];
if(f===c)return m&&"get"in m&&(g=m.get(b,
!1,l))!==c?g:q[d];
p=typeof f;
"string"===p&&(g=yd.exec(f))&&(f=(g[1]+1)*g[2]+parseFloat(e.css(b,d)),p="number");
if(!(null==f||"number"===p&&isNaN(f)))if("number"===p&&!e.cssNumber[s]&&(f+="px"),!m||!("set"in m)||(f=m.set(b,f,l))!==c)try{
q[d]=f
}catch(n){

}
}
},css:function(b,d,f,l){
var g,p,m,s=e.camelCase(d);
return d=e.cssProps[s]||(e.cssProps[s]=B(b.style,s)),m=e.cssHooks[d]||e.cssHooks[s],m&&"get"in m&&(g=m.get(b,!0,l)),g===c&&(g=R(b,d)),"normal"===g&&d in kc&&(g=kc[d]),f||l!==c?(p=parseFloat(g),f||
e.isNumeric(p)?p||0:g):g
},swap:function(b,c,d){
var e,f={

};
for(e in c)f[e]=b.style[e],b.style[e]=c[e];
d=d.call(b);
for(e in c)b.style[e]=f[e];
return d
}
});
b.getComputedStyle?R=function(c,d){
var f,l,g,p,m=b.getComputedStyle(c,null),s=c.style;
return m&&(f=m[d],""===f&&!e.contains(c.ownerDocument,c)&&(f=e.style(c,d)),za.test(f)&&jc.test(d)&&(l=s.width,g=s.minWidth,p=s.maxWidth,s.minWidth=s.maxWidth=s.width=f,f=m.width,s.width=l,s.minWidth=g,s.maxWidth=p)),f
}:E.documentElement.currentStyle&&(R=function(b,
c){
var d,e,f=b.currentStyle&&b.currentStyle[c],l=b.style;
return null==f&&l&&l[c]&&(f=l[c]),za.test(f)&&!wd.test(c)&&(d=l.left,e=b.runtimeStyle&&b.runtimeStyle.left,e&&(b.runtimeStyle.left=b.currentStyle.left),l.left="fontSize"===c?"1em":f,f=l.pixelLeft+"px",l.left=d,e&&(b.runtimeStyle.left=e)),""===f?"auto":f
});
e.each(["height","width"],function(b,c){
e.cssHooks[c]={
get:function(b,d,f){
if(d)return 0===b.offsetWidth&&xd.test(R(b,"display"))?e.swap(b,zd,function(){
return L(b,c,f)
}):L(b,c,f)
},set:function(b,
d,f){
return F(b,d,f?Ya(b,c,f,e.support.boxSizing&&"border-box"===e.css(b,"boxSizing")):0)
}
}
});
e.support.opacity||(e.cssHooks.opacity={
get:function(b,c){
return vd.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var d=b.style,f=b.currentStyle,l=e.isNumeric(c)?"alpha(opacity="+100*c+")":"",g=f&&f.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===e.trim(g.replace(ub,""))&&d.removeAttribute&&(d.removeAttribute("filter"),f&&!f.filter)))d.filter=
ub.test(g)?g.replace(ub,l):g+" "+l
}
});
e(function(){
e.support.reliableMarginRight||(e.cssHooks.marginRight={
get:function(b,c){
return e.swap(b,{
display:"inline-block"
},function(){
if(c)return R(b,"marginRight")
})
}
});
!e.support.pixelPosition&&e.fn.position&&e.each(["top","left"],function(b,c){
e.cssHooks[c]={
get:function(b,d){
if(d){
var f=R(b,c);
return za.test(f)?e(b).position()[c]+"px":f
}
}
}
})
});
e.expr&&e.expr.filters&&(e.expr.filters.hidden=function(b){
return 0===b.offsetWidth&&0===b.offsetHeight||!e.support.reliableHiddenOffsets&&
"none"===(b.style&&b.style.display||R(b,"display"))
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
d++)f[b+fa[d]+c]=e[d]||e[d-2]||e[0];
return f
}
};
jc.test(b)||(e.cssHooks[b+c].set=F)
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
var f,l=[],g=function(b,c){
c=e.isFunction(c)?c():null==c?"":c;
l[l.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=e.ajaxSettings&&e.ajaxSettings.traditional);
if(e.isArray(b)||b.jquery&&!e.isPlainObject(b))e.each(b,function(){
g(this.name,this.value)
});
else for(f in b)Q(f,b[f],d,g);
return l.join("&").replace(Bd,"+")
};
var ra,la,Ed=/#.*$/,Fd=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Gd=/^(?:GET|HEAD)$/,Hd=/^\/\//,mc=/\?/,Id=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Jd=/([?&])_=[^&]*/,nc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,oc=e.fn.load,$a={

},pc={

},qc=["*/"]+["*"];
try{
la=zc.href
}catch(Sd){
la=E.createElement("a"),la.href="",la=la.href
}ra=nc.exec(la.toLowerCase())||[];
e.fn.load=function(b,d,f){
if("string"!=typeof b&&oc)return oc.apply(this,arguments);
if(!this.length)return this;
var l,g,p,m=this,s=b.indexOf(" ");
return 0<=s&&(l=b.slice(s,b.length),b=b.slice(0,s)),e.isFunction(d)?(f=d,d=c):d&&"object"==typeof d&&(g="POST"),e.ajax({
url:b,type:g,dataType:"html",
data:d,complete:function(b,c){
f&&m.each(f,p||[b.responseText,c,b])
}
}).done(function(b){
p=arguments;
m.html(l?e("<div>").append(b.replace(Id,"")).find(l):b)
}),this
};
e.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
e.fn[c]=function(b){
return this.on(c,b)
}
});
e.each(["get","post"],function(b,d){
e[d]=function(b,f,l,g){
return e.isFunction(f)&&(g=g||l,l=f,f=c),e.ajax({
type:d,url:b,data:f,success:l,dataType:g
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
return c?ta(b,e.ajaxSettings):(c=b,b=e.ajaxSettings),ta(b,c),b
},ajaxSettings:{
url:la,isLocal:/^(?:about|app|app\-storage|.+\-extension|file|res|widget):$/.test(ra[1]),global:!0,type:"GET",contentType:"application/x-www-form-urlencoded;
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
},ajaxPrefilter:Aa($a),ajaxTransport:Aa(pc),ajax:function(b,d){
function f(b,d,j,p){
var v,q,r,z,A,F=d;
if(2!==G){
G=2;
s&&clearTimeout(s);
m=c;
g=p||"";
I.readyState=0<b?4:0;
if(j){
z=B;
p=I;
var M,S,ba,L,J=z.contents,H=z.dataTypes,Q=z.responseFields;
for(S in Q)S in j&&(p[Q[S]]=j[S]);
for(;
"*"===H[0];
)H.shift(),
M===c&&(M=z.mimeType||p.getResponseHeader("content-type"));
if(M)for(S in J)if(J[S]&&J[S].test(M)){
H.unshift(S);
break
}if(H[0]in j)ba=H[0];
else{
for(S in j){
if(!H[0]||z.converters[S+" "+H[0]]){
ba=S;
break
}L||(L=S)
}ba=ba||L
}z=j=ba?(ba!==H[0]&&H.unshift(ba),j[ba]):void 0
}if(200<=b&&300>b||304===b)if(B.ifModified&&(A=I.getResponseHeader("Last-Modified"),A&&(e.lastModified[l]=A),A=I.getResponseHeader("Etag"),A&&(e.etag[l]=A)),304===b)F="notmodified",v=!0;
else{
var K;
a:{
v=B;
q=z;
var O,F=v.dataTypes.slice();

j=F[0];
M={

};
S=0;
v.dataFilter&&(q=v.dataFilter(q,v.dataType));
if(F[1])for(K in v.converters)M[K.toLowerCase()]=v.converters[K];
for(;
r=F[++S];
)if("*"!==r){
if("*"!==j&&j!==r){
K=M[j+" "+r]||M["* "+r];
if(!K)for(O in M)if(A=O.split(" "),A[1]===r&&(K=M[j+" "+A[0]]||M["* "+A[0]])){
!0===K?K=M[O]:!0!==M[O]&&(r=A[0],F.splice(S--,0,r));
break
}if(!0!==K)if(K&&v["throws"])q=K(q);
else try{
q=K(q)
}catch(P){
K={
state:"parsererror",error:K?P:"No conversion from "+j+" to "+r
};
break a
}
}j=r
}K={
state:"success",data:q
}
}v=
K;
F=v.state;
q=v.data;
r=v.error;
v=!r
}else if(r=F,!F||b)F="error",0>b&&(b=0);
I.status=b;
I.statusText=(d||F)+"";
v?D.resolveWith(u,[q,F,I]):D.rejectWith(u,[I,F,r]);
I.statusCode(E);
E=c;
n&&C.trigger("ajax"+(v?"Success":"Error"),[I,B,v?q:r]);
N.fireWith(u,[I,F]);
n&&(C.trigger("ajaxComplete",[I,B]),--e.active||e.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var l,g,p,m,s,q,n,A,B=e.ajaxSetup({

},d),u=B.context||B,C=u!==B&&(u.nodeType||u instanceof e)?e(u):e.event,D=e.Deferred(),N=e.Callbacks("once memory"),
E=B.statusCode||{

},F={

},M={

},G=0,L="canceled",I={
readyState:0,setRequestHeader:function(b,c){
if(!G){
var d=b.toLowerCase();
b=M[d]=M[d]||b;
F[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===G?g:null
},getResponseHeader:function(b){
var d;
if(2===G){
if(!p)for(p={

};
d=Fd.exec(g);
)p[d[1].toLowerCase()]=d[2];
d=p[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return G||(B.mimeType=b),this
},abort:function(b){
return b=b||L,m&&m.abort(b),f(0,b),this
}
};
D.promise(I);
I.success=I.done;

I.error=I.fail;
I.complete=N.add;
I.statusCode=function(b){
if(b){
var c;
if(2>G)for(c in b)E[c]=[E[c],b[c]];
else c=b[I.status],I.always(c)
}return this
};
B.url=((b||B.url)+"").replace(Ed,"").replace(Hd,ra[1]+"//");
B.dataTypes=e.trim(B.dataType||"*").toLowerCase().split(ga);
null==B.crossDomain&&(q=nc.exec(B.url.toLowerCase())||!1,B.crossDomain=q&&q.join(":")+(q[3]?"":"http:"===q[1]?80:443)!==ra.join(":")+(ra[3]?"":"http:"===ra[1]?80:443));
B.data&&B.processData&&"string"!=typeof B.data&&(B.data=e.param(B.data,
B.traditional));
oa($a,B,d,I);
if(2===G)return I;
n=B.global;
B.type=B.type.toUpperCase();
B.hasContent=!Gd.test(B.type);
n&&0===e.active++&&e.event.trigger("ajaxStart");
if(!B.hasContent&&(B.data&&(B.url+=(mc.test(B.url)?"&":"?")+B.data,delete B.data),l=B.url,!1===B.cache)){
q=e.now();
var J=B.url.replace(Jd,"$1_="+q);
B.url=J+(J===B.url?(mc.test(B.url)?"&":"?")+"_="+q:"")
}(B.data&&B.hasContent&&!1!==B.contentType||d.contentType)&&I.setRequestHeader("Content-Type",B.contentType);
B.ifModified&&(l=l||B.url,
e.lastModified[l]&&I.setRequestHeader("If-Modified-Since",e.lastModified[l]),e.etag[l]&&I.setRequestHeader("If-None-Match",e.etag[l]));
I.setRequestHeader("Accept",B.dataTypes[0]&&B.accepts[B.dataTypes[0]]?B.accepts[B.dataTypes[0]]+("*"!==B.dataTypes[0]?", "+qc+";
 q=0.01":""):B.accepts["*"]);
for(A in B.headers)I.setRequestHeader(A,B.headers[A]);
if(!B.beforeSend||!1!==B.beforeSend.call(u,I,B)&&2!==G){
L="abort";
for(A in{
success:1,error:1,complete:1
})I[A](B[A]);
if(m=oa(pc,B,d,I)){
I.readyState=1;
n&&C.trigger("ajaxSend",
[I,B]);
B.async&&0<B.timeout&&(s=setTimeout(function(){
I.abort("timeout")
},B.timeout));
try{
G=1,m.send(F,f)
}catch(H){
if(2>G)f(-1,H);
else throw H;

}
}else f(-1,"No Transport");
return I
}return I.abort()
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
e.ajaxPrefilter("json jsonp",function(d,f,l){
var g,p,s,m=d.data,q=d.url,n=!1!==d.jsonp,B=n&&Wa.test(q),
A=n&&!B&&"string"==typeof m&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Wa.test(m);
if("jsonp"===d.dataTypes[0]||B||A)return g=d.jsonpCallback=e.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,p=b[g],B?d.url=q.replace(Wa,"$1"+g):A?d.data=m.replace(Wa,"$1"+g):n&&(d.url+=(Kd.test(q)?"&":"?")+d.jsonp+"="+g),d.converters["script json"]=function(){
return s||e.error(g+" was not called"),s[0]
},d.dataTypes[0]="json",b[g]=function(){
s=arguments
},l.always(function(){
b[g]=
p;
d[g]&&(d.jsonpCallback=f.jsonpCallback,rc.push(g));
s&&e.isFunction(p)&&p(s[0]);
s=p=c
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
E.head||E.getElementsByTagName("head")[0]||E.documentElement;
return{
send:function(f,l){
d=E.createElement("script");
d.async="async";
b.scriptCharset&&(d.charset=b.scriptCharset);
d.src=b.url;
d.onload=d.onreadystatechange=function(b,f){
if(f||!d.readyState||/loaded|complete/.test(d.readyState))d.onload=d.onreadystatechange=null,e&&d.parentNode&&e.removeChild(d),d=c,f||l(200,"success")
};
e.insertBefore(d,e.firstChild)
},abort:function(){
d&&d.onload(0,1)
}
}
}
});
var sa,vb=b.ActiveXObject?function(){
for(var b in sa)sa[b](0,
1)
}:!1,Md=0;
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
var wb=e.ajaxSettings.xhr();
e.extend(e.support,{
ajax:!!wb,cors:!!wb&&"withCredentials"in wb
});
e.support.ajax&&e.ajaxTransport(function(d){
if(!d.crossDomain||e.support.cors){
var f;
return{
send:function(l,g){
var p,s,m=d.xhr();
d.username?m.open(d.type,d.url,d.async,d.username,d.password):m.open(d.type,d.url,d.async);
if(d.xhrFields)for(s in d.xhrFields)m[s]=
d.xhrFields[s];
d.mimeType&&m.overrideMimeType&&m.overrideMimeType(d.mimeType);
!d.crossDomain&&!l["X-Requested-With"]&&(l["X-Requested-With"]="XMLHttpRequest");
try{
for(s in l)m.setRequestHeader(s,l[s])
}catch(q){

}m.send(d.hasContent&&d.data||null);
f=function(b,l){
var s,q,n,r,B;
try{
if(f&&(l||4===m.readyState))if(f=c,p&&(m.onreadystatechange=e.noop,vb&&delete sa[p]),l)4!==m.readyState&&m.abort();
else{
s=m.status;
n=m.getAllResponseHeaders();
r={

};
(B=m.responseXML)&&B.documentElement&&(r.xml=B);
try{
r.text=
m.responseText
}catch(z){

}try{
q=m.statusText
}catch(A){
q=""
}!s&&d.isLocal&&!d.crossDomain?s=r.text?200:404:1223===s&&(s=204)
}
}catch(u){
l||g(-1,u)
}r&&g(s,q,r,n)
};
d.async?4===m.readyState?setTimeout(f,0):(p=++Md,vb&&(sa||(sa={

},e(b).unload(vb)),sa[p]=f),m.onreadystatechange=f):f()
},abort:function(){
f&&f(0,1)
}
}
}
});
var Ba,Xa,Nd=/^(?:toggle|show|hide)$/,Od=RegExp("^(?:([-+])=|)("+Fa+")([a-z%]*)$","i"),Pd=/queueHooks$/,Ca=[function(b,c,d){
var f,l,g,m,p,s,q=this,n=b.style,B={

},A=[],u=b.nodeType&&N(b);
d.queue||
(p=e._queueHooks(b,"fx"),null==p.unqueued&&(p.unqueued=0,s=p.empty.fire,p.empty.fire=function(){
p.unqueued||s()
}),p.unqueued++,q.always(function(){
q.always(function(){
p.unqueued--;
e.queue(b,"fx").length||p.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[n.overflow,n.overflowX,n.overflowY],"inline"===e.css(b,"display")&&"none"===e.css(b,"float")&&(!e.support.inlineBlockNeedsLayout||"inline"===K(b.nodeName)?n.display="inline-block":n.zoom=1));
d.overflow&&(n.overflow="hidden",
e.support.shrinkWrapBlocks||q.done(function(){
n.overflow=d.overflow[0];
n.overflowX=d.overflow[1];
n.overflowY=d.overflow[2]
}));
for(f in c)l=c[f],Nd.exec(l)&&(delete c[f],l!==(u?"hide":"show")&&A.push(f));
if(l=A.length){
g=e._data(b,"fxshow")||e._data(b,"fxshow",{

});
u?e(b).show():q.done(function(){
e(b).hide()
});
q.done(function(){
var c;
e.removeData(b,"fxshow",!0);
for(c in B)e.style(b,c,B[c])
});
for(f=0;
f<l;
f++)c=A[f],m=q.createTween(c,u?g[c]:0),B[c]=g[c]||e.style(b,c),c in g||(g[c]=m.start,u&&(m.end=m.start,
m.start="width"===c||"height"===c?1:0))
}
}],ua={
"*":[function(b,c){
var d,f,l=this.createTween(b,c),g=Od.exec(c),p=l.cur(),s=+p||0,q=1,n=20;
if(g){
d=+g[2];
f=g[3]||(e.cssNumber[b]?"":"px");
if("px"!==f&&s){
s=e.css(l.elem,b,!0)||d||1;
do q=q||".5",s/=q,e.style(l.elem,b,s+f);
while(q!==(q=l.cur()/p)&&1!==q&&--n)
}l.unit=f;
l.start=s;
l.end=g[1]?s+(g[1]+1)*d:d
}return l
}]
};
e.Animation=e.extend(Cb,{
tweener:function(b,c){
e.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,f=0,l=b.length;
f<l;
f++)d=b[f],ua[d]=ua[d]||
[],ua[d].unshift(c)
},prefilter:function(b,c){
c?Ca.unshift(b):Ca.push(b)
}
});
e.Tween=T;
T.prototype={
constructor:T,init:function(b,c,d,f,l,g){
this.elem=b;
this.prop=d;
this.easing=l||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=f;
this.unit=g||(e.cssNumber[d]?"":"px")
},cur:function(){
var b=T.propHooks[this.prop];
return b&&b.get?b.get(this):T.propHooks._default.get(this)
},run:function(b){
var c,d=T.propHooks[this.prop];
return this.options.duration?this.pos=c=e.easing[this.easing](b,this.options.duration*
b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),d&&d.set?d.set(this):T.propHooks._default.set(this),this
}
};
T.prototype.init.prototype=T.prototype;
T.propHooks={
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
T.propHooks.scrollTop=T.propHooks.scrollLeft={
set:function(b){
b.elem.nodeType&&b.elem.parentNode&&(b.elem[b.prop]=b.now)
}
};
e.each(["toggle","show","hide"],function(b,c){
var d=e.fn[c];
e.fn[c]=function(f,l,g){
return null==f||"boolean"==typeof f||!b&&e.isFunction(f)&&e.isFunction(l)?d.apply(this,arguments):this.animate(Da(c,!0),f,l,g)
}
});
e.fn.extend({
fadeTo:function(b,c,d,e){
return this.filter(N).css("opacity",
0).show().end().animate({
opacity:c
},b,d,e)
},animate:function(b,c,d,f){
var l=e.isEmptyObject(b),g=e.speed(c,d,f);
c=function(){
var c=Cb(this,e.extend({

},b),g);
l&&c.stop(!0)
};
return l||!1===g.queue?this.each(c):this.queue(g.queue,c)
},stop:function(b,d,f){
var l=function(b){
var c=b.stop;
delete b.stop;
c(f)
};
return"string"!=typeof b&&(f=d,d=b,b=c),d&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,d=null!=b&&b+"queueHooks",j=e.timers,g=e._data(this);
if(d)g[d]&&g[d].stop&&l(g[d]);
else for(d in g)g[d]&&
g[d].stop&&Pd.test(d)&&l(g[d]);
for(d=j.length;
d--;
)j[d].elem===this&&(null==b||j[d].queue===b)&&(j[d].anim.stop(f),c=!1,j.splice(d,1));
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
e.fx=T.prototype.init;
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
var d,f,l,g,p,m,s,q={
top:0,left:0
},n=this[0],B=n&&n.ownerDocument;
if(B)return(f=B.body)===n?e.offset.bodyOffset(n):(d=B.documentElement,e.contains(d,n)?("undefined"!=typeof n.getBoundingClientRect&&(q=n.getBoundingClientRect()),l=Db(B),g=d.clientTop||f.clientTop||0,p=d.clientLeft||f.clientLeft||0,m=l.pageYOffset||d.scrollTop,s=l.pageXOffset||d.scrollLeft,{
top:q.top+m-g,left:q.left+s-p
}):q)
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
var l=e(b),g=l.offset(),p=e.css(b,"top"),s=e.css(b,"left"),q={

},n={

},B,A;
("absolute"===f||"fixed"===f)&&-1<e.inArray("auto",[p,s])?(n=l.position(),B=n.top,A=n.left):(B=parseFloat(p)||0,A=parseFloat(s)||0);
e.isFunction(c)&&(c=c.call(b,d,g));
null!=
c.top&&(q.top=c.top-g.top+B);
null!=c.left&&(q.left=c.left-g.left+A);
"using"in c?c.using.call(b,q):l.css(q)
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
this.offsetParent||E.body;
b&&!sc.test(b.nodeName)&&"static"===e.css(b,"position");
)b=b.offsetParent;
return b||E.body
})
}
});
e.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,d){
var f=/Y/.test(d);
e.fn[b]=function(l){
return e.access(this,function(b,l,g){
var p=Db(b);
if(g===c)return p?d in p?p[d]:p.document.documentElement[l]:b[l];
p?p.scrollTo(f?e(p).scrollLeft():g,f?g:e(p).scrollTop()):b[l]=g
},b,l,arguments.length,null)
}
});
e.each({
Height:"height",Width:"width"
},function(b,d){
e.each({
padding:"inner"+
b,content:d,"":"outer"+b
},function(f,l){
e.fn[l]=function(l,g){
var p=arguments.length&&(f||"boolean"!=typeof l),s=f||(!0===l||!0===g?"margin":"border");
return e.access(this,function(d,f,l){
var g;
return e.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(g=d.documentElement,Math.max(d.body["scroll"+b],g["scroll"+b],d.body["offset"+b],g["offset"+b],g["client"+b])):l===c?e.css(d,f,l,s):e.style(d,f,l,s)
},d,p?l:c,p,null)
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
g++)if(f=c[g].e,c[g].m.length&&"object"===typeof c[g].m)for(var u=0,q=c[g].m.length;
u<q;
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
}catch(A){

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
var q=new u,u=null;
if(!f)var u=new Audio,A={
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
var C=function(b){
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
C.prototype={
load:function(){
var d=this,g=null;
if(!f){
for(var s=0;
s<d._urls.length;
s++){
var n,u;
if(d._format)n=d._format;
else if(u=d._urls[s].toLowerCase().split("?")[0],n=
(n=u.match(/.+\.([^?]+)(\?|$)/))&&2<=n.length?n:u.match(/data\:audio\/([^?]+);
/))n=n[1];
else{
d.on("loaderror");
return
}if(A[n]){
g=d._urls[s];
break
}
}if(g){
d._src=g;
if(d._webAudio){
var C=g;
if(C in b)d._duration=b[C].duration,D(d);
else{
var F=new XMLHttpRequest;
F.open("GET",C,!0);
F.responseType="arraybuffer";
F.onload=function(){
c.decodeAudioData(F.response,function(c){
c&&(b[C]=c,D(d,c))
},function(){
d.on("loaderror")
})
};
F.onerror=function(){
d._webAudio&&(d._buffer=!0,d._webAudio=!1,d._audioNode=[],delete d._gainNode,
d.load())
};
try{
F.send()
}catch(Ya){
F.onerror()
}
}
}else{
var L=new Audio;
d._audioNode.push(L);
L.src=g;
L._pos=0;
L.preload="auto";
L.volume=q._muted?0:d._volume*q.volume();
b[g]=d;
var K=function(){
d._duration=Math.ceil(10*L.duration)/10;
0===Object.getOwnPropertyNames(d._sprite).length&&(d._sprite={
_default:[0,1E3*d._duration]
});
d._loaded||(d._loaded=!0,d.on("load"));
d._autoplay&&d.play();
L.removeEventListener("canplaythrough",K,!1)
};
L.addEventListener("canplaythrough",K,!1);
L.load()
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
var A=0<n._pos?n._pos:g._sprite[d][0]/1E3,u=g._sprite[d][1]/1E3-n._pos,C=!(!g._loop&&!g._sprite[d][2]),D="string"===typeof f?f:
Math.round(Date.now()*Math.random())+"",L,K={
id:D,sprite:d,loop:C
};
L=setTimeout(function(){
!g._webAudio&&C&&g.stop(K.id,K.timer).play(d,K.id);
g._webAudio&&!C&&(g._nodeById(K.id).paused=!0,g._nodeById(K.id)._pos=0);
!g._webAudio&&!C&&g.stop(K.id,K.timer);
g.on("end",D)
},1E3*u);
g._onendTimer.push(L);
K.timer=g._onendTimer[g._onendTimer.length-1];
if(g._webAudio){
L=g._sprite[d][0]/1E3;
var Q=g._sprite[d][1]/1E3;
n.id=D;
n.paused=!1;
L=[C,L,Q];
Q=g._nodeById(D);
Q.bufferSource=c.createBufferSource();
Q.bufferSource.buffer=
b[g._src];
Q.bufferSource.connect(Q.panner);
Q.bufferSource.loop=L[0];
L[0]&&(Q.bufferSource.loopStart=L[1],Q.bufferSource.loopEnd=L[1]+L[2]);
Q.bufferSource.playbackRate.value=g._rate;
g._playStart=c.currentTime;
n.gain.value=g._volume;
"undefined"===typeof n.bufferSource.start?n.bufferSource.noteGrainOn(0,A,u):n.bufferSource.start(0,A,u)
}else if(4===n.readyState)n.id=D,n.currentTime=A,n.muted=q._muted,n.volume=g._volume*q.volume(),setTimeout(function(){
n.play()
},0);
else{
g._clearEndTimer(L);
var Aa=d,oa=
f,ta=function(){
g.play(Aa,oa);
n.removeEventListener("canplaythrough",ta,!1)
};
n.addEventListener("canplaythrough",ta,!1);
return g
}g.on("play");
"function"===typeof f&&f(D);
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
var q=this,n=Math.abs(b-c),A=b>c?"down":"up",n=n/0.01,u=d/n;
if(!q._loaded)return q.on("load",function(){
q.fade(b,c,d,f,g)
}),q;
q.volume(b,g);
for(var C=1;
C<=n;
C++)(function(){
var b=Math.round(1E3*(q._volume+("up"===A?0.01:-0.01)*C))/1E3;
setTimeout(function(){
q.volume(b,g);
b===c&&f&&f()
},u*C)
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
c=q._howls.indexOf(this);
null!==c&&0<=c&&q._howls.splice(c,1);
delete b[this._src]
}
};
if(d)var D=function(b,c){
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
Howler:q,Howl:C
}
});
"undefined"!==typeof exports&&(exports.Howler=q,exports.Howl=C);
window.Howler=q;
window.Howl=C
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
var n=ig.$new("canvas");
n.width=b.width;
n.height=b.height;
var s=n.getContext("2d");
ig.System.SCALE.CRISP(n,s);
var u=ig.getVendorAttribute(s,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(s,"getImageDataHD");
var N=b.width/u,M=b.height/u;
n.width=Math.ceil(N);
n.height=Math.ceil(M);
s.drawImage(b,0,0,N,M);
return 1===u?s.getImageData(c,d,f,g):s.getImageDataHD(c,d,f,g)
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
var n=c++;
d[n]=!0;
var u=function(){
d[n]&&(b.requestAnimationFrame(u,g),f())
};
b.requestAnimationFrame(u,g);
return n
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
})?/\bparent\b/:/.*/,n=0;
b.ig.Class=function(){

};
var u=function(b){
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
}var C=this.prototype;
f=!0;

var D=new this;
f=!1;
for(var l in c)D[l]="function"==typeof c[l]&&"function"==typeof C[l]&&g.test(c[l])?function(b,c){
return function(){
var d=this.parent;
this.parent=C[b];
var f=c.apply(this,arguments);
this.parent=d;
return f
}
}(l,c[l]):c[l];
d.prototype=D;
d.prototype.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=u;
d.classId=D.classId=++n;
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
for(var n=g.getContext("2d"),u=n.getImageData(0,0,d,f),q=0;
q<f;
q++)for(var A=0;
A<d;
A++){
var C=4*(Math.floor(q/b)*this.width+Math.floor(A/b)),D=4*(q*d+A);
u.data[D]=c.data[C];
u.data[D+1]=c.data[C+1];
u.data[D+2]=c.data[C+2];
u.data[D+3]=c.data[C+3]
}n.putImageData(u,0,0);
this.data=g
},draw:function(b,c,d,f,g,n){
if(this.loaded){
var u=ig.system.scale;
g=(g?g:this.width)*u;
n=(n?n:this.height)*u;
ig.system.context.drawImage(this.data,
d?d*u:0,f?f*u:0,g,n,ig.system.getDrawPos(b),ig.system.getDrawPos(c),g,n);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,f,g,n,u){
g=g?g:f;
if(this.loaded&&!(f>this.width||g>this.height)){
var q=ig.system.scale,A=Math.floor(f*q),C=Math.floor(g*q),D=n?-1:1,l=u?-1:1;
if(n||u)ig.system.context.save(),ig.system.context.scale(D,l);
ig.system.context.drawImage(this.data,Math.floor(d*f)%this.width*q,Math.floor(d*f/this.width)*g*q,A,C,ig.system.getDrawPos(b)*D-(n?A:0),ig.system.getDrawPos(c)*l-(u?C:0),A,C);
(n||
u)&&ig.system.context.restore();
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
127<c.data[n]?f++:128>c.data[n]&&f&&(this.widthMap.push(f),this.indices.push(g-f),d++,f=0)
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
}var n=new Audio(f);
d&&(n.addEventListener("canplaythrough",function q(c){
n.removeEventListener("canplaythrough",q,!1);
d(b,!0,c)
},!1),n.addEventListener("error",function(c){
d(b,!1,c)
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
name:"whoosh",path:"media/audio/game/basic-whoosh"
},{
name:"bouncewall",path:"media/audio/game/bounce-wall"
},{
name:"bounceboard",path:"media/audio/game/bounce-board"
},{
name:"bouncebumper",path:"media/audio/game/bounce-bumper"
},{
name:"coin",path:"media/audio/game/coin"
},{
name:"button",path:"media/audio/game/button"
},{
name:"bonus",path:"media/audio/game/bonus"
},{
name:"whistle",path:"media/audio/game/whistle"
},{
name:"cuttingstar",path:"media/audio/game/cutting-star"
},{
name:"swish",path:"media/audio/game/swish"
},
{
name:"applause",path:"media/audio/game/applause"
},{
name:"sad",path:"media/audio/game/sad"
},{
name:"explode",path:"media/audio/game/explode"
},{
name:"spikewall",path:"media/audio/game/spikewall"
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
ig.ua.mobile?this.pausePosition=this.jukebox.player.pause():ig.music.pause();
this.bgmPlaying=!1
},playBackgroundMusic:function(){
this.bgmPlaying||(this.bgmStarted=
!0,ig.ua.mobile?this.pausePosition?this.jukebox.player.resume(this.pausePosition):this.jukebox.player.play(this.jukebox.player.settings.spritemap.music.start,!0):ig.music.play(),this._unMuteBackgroundMusic(),this.bgmPlaying=!0)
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
},_muteBackgroundMusic:function(){
ig.ua.mobile?
(this.stopBackgroundMusic(),this.jukebox.player.setVolume(0)):ig.music.volume=0;
this.debug&&console.log("BGM muted");
this.bgmPlaying=!1
},_unMuteBackgroundMusic:function(){
this.bgmStarted&&(ig.ua.mobile?(this.pausePosition?this.jukebox.player.resume(this.pausePosition):this.jukebox.player.play(this.jukebox.player.settings.spritemap.music.start,!0),this.jukebox.player.setVolume(1)):ig.music.volume=1,this.debug&&console.log("BGM can play"),this.bgmPlaying=!0)
},focusBlurMute:function(){
this.forceMuted||
this.mute();
ig.game&&!ig.game.state.isPaused&&(ig.game.state.isPaused||ig.game.state.pause())
},focusBlurUnmute:function(){
this.forceMuted||this.unmute();
ig.game&&ig.game.state.isMute("sfx")&&ig.game.state.mute("sfx");
ig.game&&ig.game.state.isMute("bgm")&&ig.game.state.mute("bgm")
},setForceMuted:function(b){
this.forceMuted=b
},mute:function(){
this.muted||(this._muteSounds(),this._muteBackgroundMusic(),this.muted=!0)
},unmute:function(){
this.muted&&(this._unMuteSounds(),this._unMuteBackgroundMusic(),
this.muted=!1)
},setupWindowHandler:function(){
"true"===getQueryVariable("webview")?($(window).focus(function(){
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
for(index=
0;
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
this.addSound(this.voSoundsToLoad[index].name,this.voSoundsToLoad[index].path,b)
}
},setupDesktopMusic:function(){
ig.music.add("media/audio/game/bgm.*",
"background")
},setupJukebox:function(){
ig.ua.mobile&&(this.jukebox=new ig.Jukebox,this.pausePosition=this.jukebox.player.settings.spritemap.music.start)
},forceLoopBGM:function(){
if(ig.ua.winPhone&&!this.forceMuted&&this.bgmPlaying&&this.jukebox&&this.jukebox.player&&this.jukebox.player.settings.spritemap.music&&this.jukebox.player.settings.spritemap.music.loop){
if(0<=this.prevTime)if(this.jukebox.player.getCurrentTime()===this.prevTime){
if(this.silentCounter||(this.silentCounter=0),this.silentCounter++,
this.jukebox.player.getCurrentTime()>=this.jukebox.player.settings.spritemap.music.end||this.silentCounter>0.0010*ig.soundHandler.jukebox.player.settings.timeout*ig.system.fps)this.jukebox.player.pause(),this.jukebox.player.play(this.jukebox.player.settings.spritemap.music.start,!0),this.silentCounter=null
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
for(var n in this.tiledef)n|0>this.lastSlope&&(this.lastSlope=n|0)
},trace:function(b,c,g,n,u,q){
var A={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},C=Math.ceil(Math.max(Math.abs(g),Math.abs(n))/this.tilesize);
if(1<C)for(var D=g/C,l=n/C,p=0;
p<C&&(D||l)&&!(this._traceStep(A,
b,c,D,l,u,q,g,n,p),b=A.pos.x,c=A.pos.y,A.collision.x&&(g=D=0),A.collision.y&&(n=l=0),A.collision.slope);
p++);
else this._traceStep(A,b,c,g,n,u,q,g,n,0);
return A
},_traceStep:function(b,c,g,n,u,q,A,C,D,l){
b.pos.x+=n;
b.pos.y+=u;
var p=0;
if(n){
var s=0<n?q:0,B=0>n?this.tilesize:0,p=Math.max(Math.floor(g/this.tilesize),0),N=Math.min(Math.ceil((g+A)/this.tilesize),this.height);
n=Math.floor((b.pos.x+s)/this.tilesize);
var M=Math.floor((c+s)/this.tilesize);
if(0<l||n==M||0>M||M>=this.width)M=-1;
if(0<=n&&n<this.width)for(var F=
p;
F<N&&!(-1!=M&&(p=this.data[F][M],1<p&&p<=this.lastSlope&&this._checkTileDef(b,p,c,g,C,D,q,A,M,F)));
F++)if(p=this.data[F][n],1==p||p>this.lastSlope||1<p&&this._checkTileDef(b,p,c,g,C,D,q,A,n,F)){
if(1<p&&p<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=p;
c=b.pos.x=n*this.tilesize-s+B;
C=0;
break
}
}if(u){
s=0<u?A:0;
u=0>u?this.tilesize:0;
p=Math.max(Math.floor(b.pos.x/this.tilesize),0);
B=Math.min(Math.ceil((b.pos.x+q)/this.tilesize),this.width);
F=Math.floor((b.pos.y+s)/this.tilesize);

N=Math.floor((g+s)/this.tilesize);
if(0<l||F==N||0>N||N>=this.height)N=-1;
if(0<=F&&F<this.height)for(n=p;
n<B&&!(-1!=N&&(p=this.data[N][n],1<p&&p<=this.lastSlope&&this._checkTileDef(b,p,c,g,C,D,q,A,n,N)));
n++)if(p=this.data[F][n],1==p||p>this.lastSlope||1<p&&this._checkTileDef(b,p,c,g,C,D,q,A,n,F)){
if(1<p&&p<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=p;
b.pos.y=F*this.tilesize-s+u;
break
}
}
},_checkTileDef:function(b,c,g,n,u,q,A,C,D,l){
var p=this.tiledef[c];
if(!p)return!1;
c=(p[2]-
p[0])*this.tilesize;
var s=(p[3]-p[1])*this.tilesize,B=p[4];
A=g+u+(0>s?A:0)-(D+p[0])*this.tilesize;
C=n+q+(0<c?C:0)-(l+p[1])*this.tilesize;
if(0<c*C-s*A){
if(0>u*-s+q*c)return B;
D=Math.sqrt(c*c+s*s);
l=s/D;
D=-c/D;
var N=A*l+C*D,p=l*N,N=D*N;
if(p*p+N*N>=u*u+q*q)return B||0.5>c*(C-q)-s*(A-u);
b.pos.x=g+u-p;
b.pos.y=n+q-N;
b.collision.slope={
x:c,y:s,nx:l,ny:D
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
var b=this.width*this.tilesize*ig.system.scale,c=this.height*this.tilesize*ig.system.scale;
this.chunkSize=Math.min(Math.max(b,c),this.chunkSize);
var d=Math.ceil(b/this.chunkSize),f=Math.ceil(c/this.chunkSize);
this.preRenderedChunks=[];
for(var g=0;
g<f;
g++){
this.preRenderedChunks[g]=[];
for(var n=0;
n<d;
n++)this.preRenderedChunks[g][n]=this.preRenderChunk(n,g,n==d-1?b-n*this.chunkSize:this.chunkSize,g==f-1?
c-g*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,c,d,f){
var g=d/this.tilesize/ig.system.scale+1,n=f/this.tilesize/ig.system.scale+1,u=b*this.chunkSize/ig.system.scale%this.tilesize,q=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var A=ig.$new("canvas");
A.width=d;
A.height=f;
A.retinaResolutionEnabled=!1;
f=A.getContext("2d");
ig.System.scaleMode(A,f);
d=ig.system.context;

ig.system.context=f;
for(f=0;
f<g;
f++)for(var C=0;
C<n;
C++)if(f+b<this.width&&C+c<this.height){
var D=this.data[C+c][f+b];
D&&this.tiles.drawTile(f*this.tilesize-u,C*this.tilesize-q,D-1,this.tilesize)
}ig.system.context=d;
return A
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
if(this.repeat)var d=
this.width*this.tilesize*ig.system.scale,b=(b%d+d)%d,d=this.height*this.tilesize*ig.system.scale,c=(c%d+d)%d;
var d=Math.max(Math.floor(b/this.chunkSize),0),f=Math.max(Math.floor(c/this.chunkSize),0),g=Math.ceil((b+ig.system.realWidth)/this.chunkSize),n=Math.ceil((c+ig.system.realHeight)/this.chunkSize),u=this.preRenderedChunks[0].length,q=this.preRenderedChunks.length;
this.repeat||(g=Math.min(g,u),n=Math.min(n,q));
for(var A=0;
f<n;
f++){
for(var C=0,D=d;
D<g;
D++){
var l=this.preRenderedChunks[f%q][D%u],
p=-b+D*this.chunkSize-C,s=-c+f*this.chunkSize-A;
ig.system.context.drawImage(l,p,s);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle="#f0f",ig.system.context.strokeRect(p,s,this.chunkSize,this.chunkSize));
this.repeat&&l.width<this.chunkSize&&p+l.width<ig.system.realWidth&&(C+=this.chunkSize-l.width,g++)
}this.repeat&&l.height<this.chunkSize&&s+l.height<ig.system.realHeight&&(A+=this.chunkSize-l.height,n++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),
f=(this.scroll.y/this.tilesize).toInt(),g=this.scroll.x%this.tilesize,n=this.scroll.y%this.tilesize,u=-g-this.tilesize,g=ig.system.width+this.tilesize-g,q=ig.system.height+this.tilesize-n,A=-1,n=-n-this.tilesize;
n<q;
A++,n+=this.tilesize){
var C=A+f;
if(C>=this.height||0>C){
if(!this.repeat)continue;
C=(C%this.height+this.height)%this.height
}for(var D=-1,l=u;
l<g;
D++,l+=this.tilesize){
b=D+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=(b%this.width+this.width)%this.width
}if(b=this.data[C][b])(c=this.anims[b-
1])?c.draw(l,n):this.tiles.drawTile(l,n,b-1,this.tilesize)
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

},g=Math.floor(d.pos.y/this.cellSize),n=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,u=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,q=Math.floor(d.pos.x/this.cellSize);
q<n;
q++)for(var A=g;
A<u;
A++)if(b[q])if(b[q][A]){
for(var C=b[q][A],D=0;
D<C.length;
D++)d.touches(C[D])&&!f[C[D].id]&&(f[C[D].id]=!0,ig.Entity.checkPair(d,C[D]));
C.push(d)
}else b[q][A]=[d];
else b[q]={

},b[q][A]=[d]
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
splashDesktop:new ig.Image("media/graphics/splash/mobile/cover.jpg"),splashMobile:new ig.Image("media/graphics/splash/mobile/cover.jpg"),barFrame:new ig.Image("media/graphics/splash/mobile/load-progress.png"),barFill:new ig.Image("media/graphics/splash/mobile/load-complete.png"),init:function(b,c){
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
ig.system.context.font="1px freshman1";
ig.system.context.fillText("freshman1",-100,-100);
ig.system.context.font="1px varsity_regular1";
ig.system.context.fillText("varsity_regular1",-100,-100);
ig.system.context.font="1px engcomica1";
ig.system.context.fillText("engcomica1",-100,-100);
this._drawStatus+=(this.status-this._drawStatus)/5;
ig.system.context.fillStyle="#000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);

var b=ig.system.scale,c;
ig.ua.mobile?(c=340,this.splashMobile.draw(0,0)):(c=360,this.splashDesktop.draw(0,0));
this.barFrame.draw(80,c);
var d=320*this._drawStatus;
0<d&&this.barFill.draw(91,c+11.4,0,0,d,26);
ig.system.context.fillStyle="#901602";
ig.system.context.font="30px engcomica1";
var d=_STRINGS.Splash.Loading,f;
f=ig.system.width/2-ig.system.context.measureText(d).width/2;
ig.system.context.fillText(d,f,c*b+30);
ig.system.context.font="bold 14px Arial";
ig.system.context.fillStyle="#000000"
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

},q=0,A=!1,C=!1,D=!1;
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
D=b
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
C=!0;
A=new ig.Timer;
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
if(!C)return!1;
if(this.delay){
if(A.delta()<this.delay)return;
this.delay=0;
A.reset()
}if(this.paused||this.complete)return!1;
var c=(A.delta()+q)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in u)this.propUpdate(property,b,g,u,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
D&&D.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in g)this.propSet(property,g,b);
q=0;
A.reset();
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
q=0;
A.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
q+=A.delta()
};
this.resume=function(){
this.paused=
!1;
A.reset()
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
resources:["media/audio/game/bgm.mp3","media/audio/game/bgm.ogg"],autoplay:"music",spritemap:{
music:{
start:0,end:12,loop:!0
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

ig.module("plugins.difficulty").requires("impact.impact").defines(function(){
ig.Difficulty=ig.Class.extend({
trial:0,basket:{

},wedgeLeft:{

},wedgeRight:{

},lastPosition:{

},nextPosition:{

},init:function(){

},setBasket:function(b){
this.basket=b;
ig.game.score.current=0;
for(i in this.basket.wedges)"left"==this.basket.wedges[i].side?this.wedgeLeft=this.basket.wedges[i]:"right"==this.basket.wedges[i].side&&(this.wedgeRight=this.basket.wedges[i]);
this._generateSpring()
},generatePos:function(){
ig.game.state.unPause();

this.nextPosition=this.lastPosition;
this.lastPosition=this.nextPosition=29<this.trial?this._randomizeArray(this.posOptions.basketBall[6]):24<this.trial?this._randomizeArray(this.posOptions.basketBall[5]):19<this.trial?this._randomizeArray(this.posOptions.basketBall[4]):14<this.trial?this._randomizeArray(this.posOptions.basketBall[3]):9<this.trial?this._randomizeArray(this.posOptions.basketBall[2]):4<this.trial?this._randomizeArray(this.posOptions.basketBall[1]):this._randomizeArray(this.posOptions.basketBall[0]);

this._generateBasketPos();
ig.game.score.basePoin=this.nextPosition.poin;
ig.game.score.multiplePoin=1;
ig.game.score.totalPoin=0
},_generateBasketPos:function(){
var b=0;
switch(this.nextPosition.basket){
case "left":b=-this.wedgeLeft.relPos.x+14;
break;
case "left2":b=59-this.wedgeLeft.relPos.x+14;
break;
case "right":b=ig.system.width-this.wedgeRight.relPos.x-15;
break;
case "right2":b=ig.system.width-this.wedgeRight.relPos.x-15-59;
break;
case "center":b=ig.system.width/2-((this.wedgeRight.relPos.x-this.wedgeLeft.relPos.x)/
2+this.wedgeLeft.relPos.x);
break;
case "move":var b=ig.system.width-this.wedgeRight.relPos.x-15-59,c=this.basket.tween({
pos:{
x:59-this.wedgeLeft.relPos.x+14
}
},2,{
easing:ig.Tween.Easing.Sinusoidal.EaseInOut,loop:ig.Tween.Loop.Reverse,onComplete:function(){
this.move=!1
}.bind(this)
})
}this._killCoin();
this._killBumper();
this._kllSpikeMine();
var d=ig.game.state.title?10:this._randomizeArray(ig.game.difficulty.nextPosition.swing);
this.basket.spawnBall(d);
this.basket.move=!0;
b=this.basket.tween({
pos:{
x:b
}
},
0.5,{
easing:ig.Tween.Easing.Sinusoidal.EaseInOut,delay:0.5,onComplete:function(){
ig.game.difficulty._randomizeArray([!0,!1])&&ig.game.difficulty._generateCoinPos(ig.game.difficulty.basket);
ig.game.difficulty._generateBumper();
ig.game.difficulty._generateSpikeMine();
ig.game.difficulty.nextPosition.spikeWall&&ig.game.difficulty._generateSpikeWall(ig.game.difficulty.nextPosition.spikeWall);
2>this.tweens.length&&(this.move=!1)
}.bind(this.basket)
});
c&&b.chain(c);
b.start()
},_generateCoinPos:function(b){
var c,
d=0,f=ig.game.spawnEntity(EntityGameCoinFloat,c,d);
switch(this.nextPosition.coin){
case "ror":b==this.basket&&(c=this.wedgeRight.pos.x+this.wedgeRight.size.x/2-f.size.x/2,d=this.wedgeRight.pos.y-80);
break;
case "lor":b==this.basket&&(c=this.wedgeLeft.pos.x+this.wedgeLeft.size.x/2-f.size.x/2,d=this.wedgeLeft.pos.y-80);
break;
case "lw":c=14;
d=this.wedgeRight.pos.y-80;
break;
case "rw":c=ig.system.width-f.size.x-15,d=this.wedgeRight.pos.y-80
}f.pos={
x:c,y:d
};
if("move"==this.nextPosition.coinType&&("ror"==
this.nextPosition.coin||"lor"==this.nextPosition.coin))switch(this.nextPosition.coinDir){
case "left":f.tween({
pos:{
x:f.pos.x-(this.wedgeRight.pos.x-this.wedgeLeft.pos.x)
}
},2,{
easing:ig.Tween.Easing.Sinusoidal.EaseInOut,loop:ig.Tween.Loop.Reverse
}).start();
break;
case "right":f.tween({
pos:{
x:f.pos.x+(this.wedgeRight.pos.x-this.wedgeLeft.pos.x)
}
},2,{
easing:ig.Tween.Easing.Sinusoidal.EaseInOut,loop:ig.Tween.Loop.Reverse
}).start();
break;
case "top":f.tween({
pos:{
y:f.pos.y-100
}
},2,{
easing:ig.Tween.Easing.Sinusoidal.EaseInOut,
loop:ig.Tween.Loop.Reverse
}).start()
}else"move"==this.nextPosition.coinType&&("lw"==this.nextPosition.coin||"rw"==this.nextPosition.coin)&&f.tween({
pos:{
y:f.pos.y-200
}
},2,{
easing:ig.Tween.Easing.Sinusoidal.EaseInOut,loop:ig.Tween.Loop.Reverse
}).start()
},_setBallSwing:function(b){
ig.game.getEntitiesByType(EntityGameBall)[0].swing.angle=this._randomizeArray(b)
},_generateSpikeWall:function(b){
switch(this._randomizeArray(b)){
case "left":ig.game.getEntitiesByType(EntityGameWallLeft)[0].setSpikeWall();

break;
case "right":ig.game.getEntitiesByType(EntityGameWallRight)[0].setSpikeWall();
break;
case "both":ig.game.getEntitiesByType(EntityGameWallLeft)[0].setSpikeWall(),ig.game.getEntitiesByType(EntityGameWallRight)[0].setSpikeWall()
}
},_generateBumper:function(){
var b=y=0;
if(this.nextPosition.bumper){
var c=ig.game.spawnEntity(EntityGameBumper);
switch(this.nextPosition.bumper){
case "ror":b=this.wedgeRight.pos.x+this.wedgeRight.size.x/2-c.size.x/2;
y=this.wedgeRight.pos.y-100;
break;
case "lor":b=this.wedgeLeft.pos.x+
this.wedgeLeft.size.x/2-c.size.x/2;
y=this.wedgeLeft.pos.y-100;
break;
case "lw":b=30;
y=this.wedgeRight.pos.y-100;
break;
case "rw":b=ig.system.width-c.size.x-30,y=this.wedgeRight.pos.y-100
}c.pos={
x:b,y:y
}
}
},_generateSpikeMine:function(){
var b=y=0;
if(this.nextPosition.spikeMine){
var c=ig.game.spawnEntity(EntityGameSpikeMine);
switch(this.nextPosition.spikeMine){
case "ror":b=this.wedgeRight.pos.x+this.wedgeRight.size.x/2-c.size.x/2+50;
y=this.wedgeRight.pos.y-150;
break;
case "lor":b=this.wedgeLeft.pos.x+this.wedgeLeft.size.x/
2-c.size.x/2-50;
y=this.wedgeLeft.pos.y-150;
break;
case "lw":b=13;
y=this.wedgeRight.pos.y-150;
break;
case "rw":b=ig.system.width-c.size.x-13,y=this.wedgeRight.pos.y-150
}c.pos={
x:b,y:y
}
}
},_generateSpring:function(){
ig.game.powerUp.spring.isSet()&&ig.game.powerUp.spring.timeRemaining()&&(ig.game.spawnEntity(EntityGameBallSpring,20,595),ig.game.spawnEntity(EntityGameBallSpring,170,595),ig.game.spawnEntity(EntityGameBallSpring,320,595))
},posOptions:{
basketBall:[[{
basket:"left",coin:"ror",coinType:"move",
coinDir:"top",swing:[40],poin:1
},{
basket:"left",coin:"ror",coinType:"move",coinDir:"left",swing:[50,60],poin:1
},{
basket:"left",coin:"ror",coinType:"move",coinDir:"right",swing:[50],poin:1
},{
basket:"left",coin:"lw",coinType:"move",coinDir:"top",swing:[40,50,60],poin:1
},{
basket:"left2",coin:"lor",coinType:"move",coinDir:"top",swing:[40,50],poin:1
},{
basket:"left2",coin:"lor",coinType:"move",coinDir:"left",swing:[50,60],poin:1
},{
basket:"left2",coin:"lor",coinType:"move",coinDir:"right",swing:[50,60],
poin:1
},{
basket:"left2",coin:"ror",coinType:"move",coinDir:"top",swing:[50,60],poin:1
},{
basket:"left2",coin:"ror",coinType:"move",coinDir:"right",swing:[50],poin:1
},{
basket:"left2",coin:"lw",coinType:"move",coinDir:"top",swing:[50],poin:1
},{
basket:"right",coin:"lor",coinType:"move",coinDir:"top",swing:[50,60],poin:1
},{
basket:"right",coin:"lor",coinType:"move",coinDir:"right",swing:[50,60],poin:1
},{
basket:"right",coin:"lor",coinType:"move",coinDir:"left",swing:[50],poin:1
},{
basket:"right",coin:"rw",
coinType:"move",coinDir:"top",swing:[40,50,60],poin:1
},{
basket:"right2",coin:"ror",coinType:"move",coinDir:"top",swing:[40,50],poin:1
},{
basket:"right2",coin:"ror",coinType:"move",coinDir:"right",swing:[50,60],poin:1
},{
basket:"right2",coin:"ror",coinType:"move",coinDir:"left",swing:[50,60],poin:1
},{
basket:"right2",coin:"lor",coinType:"move",coinDir:"top",swing:[50,60],poin:1
},{
basket:"right2",coin:"lor",coinType:"move",coinDir:"left",swing:[50],poin:1
},{
basket:"right2",coin:"rw",coinType:"move",coinDir:"top",
swing:[50],poin:1
},{
basket:"center",coin:"ror",coinType:"move",coinDir:"top",swing:[40,50,60],poin:1
},{
basket:"center",coin:"ror",coinType:"move",coinDir:"left",swing:[50,60],poin:1
},{
basket:"center",coin:"lor",coinType:"move",coinDir:"top",swing:[40,50,60],poin:1
},{
basket:"center",coin:"lor",coinType:"move",coinDir:"right",swing:[50,60],poin:1
}],[{
basket:"left",coin:"ror",coinType:"move",coinDir:"top",swing:[40],poin:2
},{
basket:"left",coin:"ror",coinType:"move",coinDir:"left",swing:[40],poin:2
},
{
basket:"left",coin:"ror",coinType:"move",coinDir:"right",swing:[40,60],poin:2
},{
basket:"left",coin:"rw",coinType:"move",coinDir:"top",swing:[5],poin:2
},{
basket:"left2",coin:"lor",coinType:"move",coinDir:"top",swing:[60],poin:2
},{
basket:"left2",coin:"lor",coinType:"move",coinDir:"left",swing:[40],poin:2
},{
basket:"left2",coin:"lor",coinType:"move",coinDir:"right",swing:[40],poin:2
},{
basket:"left2",coin:"ror",coinType:"move",coinDir:"top",swing:[40],poin:2
},{
basket:"left2",coin:"ror",coinType:"move",
coinDir:"right",swing:[40,60],poin:2
},{
basket:"left2",coin:"lw",coinType:"move",coinDir:"top",swing:[40],poin:2
},{
basket:"left2",coin:"rw",coinType:"move",coinDir:"top",swing:[10],poin:2
},{
basket:"right",coin:"lor",coinType:"move",coinDir:"top",swing:[40],poin:2
},{
basket:"right",coin:"lor",coinType:"move",coinDir:"right",swing:[40],poin:2
},{
basket:"right",coin:"lor",coinType:"move",coinDir:"left",swing:[40,60],poin:2
},{
basket:"right",coin:"lw",coinType:"move",coinDir:"top",swing:[5],poin:2
},{
basket:"right2",
coin:"ror",coinType:"move",coinDir:"top",swing:[60],poin:2
},{
basket:"right2",coin:"ror",coinType:"move",coinDir:"right",swing:[40],poin:2
},{
basket:"right2",coin:"ror",coinType:"move",coinDir:"left",swing:[40],poin:2
},{
basket:"right2",coin:"lor",coinType:"move",coinDir:"top",swing:[40],poin:2
},{
basket:"right2",coin:"lor",coinType:"move",coinDir:"left",swing:[40,60],poin:2
},{
basket:"right2",coin:"rw",coinType:"move",coinDir:"top",swing:[40],poin:2
},{
basket:"right2",coin:"lw",coinType:"move",coinDir:"top",
swing:[10],poin:2
},{
basket:"center",coin:"ror",coinType:"move",coinDir:"top",swing:[30],poin:2
},{
basket:"center",coin:"ror",coinType:"move",coinDir:"left",swing:[40],poin:2
},{
basket:"center",coin:"ror",coinType:"move",coinDir:"right",swing:[40,50,60],poin:2
},{
basket:"center",coin:"lor",coinType:"move",coinDir:"top",swing:[30],poin:2
},{
basket:"center",coin:"lor",coinType:"move",coinDir:"right",swing:[40],poin:2
},{
basket:"center",coin:"lor",coinType:"move",coinDir:"left",swing:[40,50,60],poin:2
},{
basket:"center",
coin:"rw",coinType:"move",coinDir:"top",swing:[35],poin:2
},{
basket:"center",coin:"lw",coinType:"move",coinDir:"top",swing:[35],poin:2
}],[{
basket:"left",coin:"ror",coinType:"move",coinDir:"top",swing:[40],spikeWall:["left"],poin:3
},{
basket:"left",coin:"ror",coinType:"move",coinDir:"left",swing:[40],spikeWall:["left"],poin:3
},{
basket:"left",coin:"ror",coinType:"move",coinDir:"right",swing:[40,60],spikeWall:["left"],poin:3
},{
basket:"left",coin:"rw",coinType:"move",coinDir:"top",swing:[5],spikeWall:["left"],
poin:3
},{
basket:"left2",coin:"lor",coinType:"move",coinDir:"left",swing:[40],spikeWall:["left"],poin:3
},{
basket:"left2",coin:"lor",coinType:"move",coinDir:"right",swing:[40],spikeWall:["left"],poin:3
},{
basket:"left2",coin:"ror",coinType:"move",coinDir:"top",swing:[40],spikeWall:["left"],poin:3
},{
basket:"left2",coin:"lw",coinType:"move",coinDir:"top",swing:[40],spikeWall:["left"],poin:3
},{
basket:"left2",coin:"rw",coinType:"move",coinDir:"top",swing:[10],spikeWall:["left"],poin:3
},{
basket:"right",coin:"lor",
coinType:"move",coinDir:"top",swing:[40],spikeWall:["right"],poin:3
},{
basket:"right",coin:"lor",coinType:"move",coinDir:"right",swing:[40],spikeWall:["right"],poin:3
},{
basket:"right",coin:"lor",coinType:"move",coinDir:"left",swing:[40,60],spikeWall:["right"],poin:3
},{
basket:"right",coin:"lw",coinType:"move",coinDir:"top",swing:[5],spikeWall:["right"],poin:3
},{
basket:"right2",coin:"ror",coinType:"move",coinDir:"right",swing:[40],spikeWall:["right"],poin:3
},{
basket:"right2",coin:"ror",coinType:"move",
coinDir:"left",swing:[40],spikeWall:["right"],poin:3
},{
basket:"right2",coin:"lor",coinType:"move",coinDir:"top",swing:[40],spikeWall:["right"],poin:3
},{
basket:"right2",coin:"rw",coinType:"move",coinDir:"top",swing:[40],spikeWall:["right"],poin:3
},{
basket:"right2",coin:"lw",coinType:"move",coinDir:"top",swing:[10],spikeWall:["right"],poin:3
},{
basket:"center",coin:"ror",coinType:"move",coinDir:"top",swing:[30],spikeWall:["right","left","both"],poin:3
},{
basket:"center",coin:"ror",coinType:"move",coinDir:"left",
swing:[40],spikeWall:["right","left","both"],poin:3
},{
basket:"center",coin:"lor",coinType:"move",coinDir:"top",swing:[30],spikeWall:["right","left","both"],poin:3
},{
basket:"center",coin:"lor",coinType:"move",coinDir:"right",swing:[40],spikeWall:["right","left","both"],poin:3
}],[{
basket:"left",coin:"ror",coinType:"move",coinDir:"top",swing:[50,60],bumper:"ror",poin:4
},{
basket:"left",coin:"ror",coinType:"move",coinDir:"top",swing:[50,60],bumper:"lor",poin:4
},{
basket:"left",coin:"ror",coinType:"move",
coinDir:"left",swing:[50,60],bumper:"lor",poin:4
},{
basket:"left",coin:"ror",coinType:"move",coinDir:"right",swing:[50],bumper:"lor",poin:4
},{
basket:"left",coin:"lw",coinType:"move",coinDir:"top",swing:[40,50],bumper:"lor",poin:4
},{
basket:"left2",coin:"lor",coinType:"move",coinDir:"top",swing:[40,50],bumper:"ror",poin:4
},{
basket:"left2",coin:"lor",coinType:"move",coinDir:"left",swing:[50,60],bumper:"ror",poin:4
},{
basket:"left2",coin:"lor",coinType:"move",coinDir:"right",swing:[50,60],bumper:"ror",
poin:4
},{
basket:"left2",coin:"lor",coinType:"move",coinDir:"right",swing:[50,60],bumper:"lor",poin:4
},{
basket:"left2",coin:"ror",coinType:"move",coinDir:"top",swing:[50,60],bumper:"ror",poin:4
},{
basket:"left2",coin:"ror",coinType:"move",coinDir:"top",swing:[50,60],bumper:"lor",poin:4
},{
basket:"left2",coin:"ror",coinType:"move",coinDir:"right",swing:[50],bumper:"lw",poin:4
},{
basket:"left2",coin:"lw",coinType:"move",coinDir:"top",swing:[50],bumper:"ror",poin:4
},{
basket:"right",coin:"lor",coinType:"move",
coinDir:"top",swing:[50,60],bumper:"ror",poin:4
},{
basket:"right",coin:"lor",coinType:"move",coinDir:"top",swing:[50,60],bumper:"lor",poin:4
},{
basket:"right",coin:"lor",coinType:"move",coinDir:"right",swing:[50,60],bumper:"ror",poin:4
},{
basket:"right",coin:"lor",coinType:"move",coinDir:"left",swing:[50],bumper:"ror",poin:4
},{
basket:"right",coin:"rw",coinType:"move",coinDir:"top",swing:[40,50],bumper:"ror",poin:4
},{
basket:"right2",coin:"ror",coinType:"move",coinDir:"top",swing:[40,50],bumper:"lor",
poin:4
},{
basket:"right2",coin:"ror",coinType:"move",coinDir:"right",swing:[50,60],bumper:"lor",poin:4
},{
basket:"right2",coin:"ror",coinType:"move",coinDir:"left",swing:[50,60],bumper:"lor",poin:4
},{
basket:"right2",coin:"ror",coinType:"move",coinDir:"left",swing:[50,60],bumper:"ror",poin:4
},{
basket:"right2",coin:"lor",coinType:"move",coinDir:"top",swing:[50,60],bumper:"ror",poin:4
},{
basket:"right2",coin:"lor",coinType:"move",coinDir:"top",swing:[50,60],bumper:"lor",poin:4
},{
basket:"right2",coin:"lor",
coinType:"move",coinDir:"left",swing:[50],bumper:"rw",poin:4
},{
basket:"right2",coin:"rw",coinType:"move",coinDir:"top",swing:[50],bumper:"lor",poin:4
},{
basket:"center",coin:"ror",coinType:"move",coinDir:"top",swing:[40,50,60],bumper:"lor",poin:4
},{
basket:"center",coin:"ror",coinType:"move",coinDir:"left",swing:[50,60],bumper:"lor",poin:4
},{
basket:"center",coin:"lor",coinType:"move",coinDir:"top",swing:[40,50,60],bumper:"ror",poin:4
},{
basket:"center",coin:"lor",coinType:"move",coinDir:"right",swing:[50,
60],bumper:"ror",poin:4
}],[{
basket:"left",coin:"ror",coinType:"move",coinDir:"top",swing:[50,60],spikeMine:"ror",poin:5
},{
basket:"left",coin:"ror",coinType:"move",coinDir:"left",swing:[50,60],spikeMine:"ror",poin:5
},{
basket:"left",coin:"ror",coinType:"move",coinDir:"right",swing:[50],spikeMine:"ror",poin:5
},{
basket:"left",coin:"lw",coinType:"move",coinDir:"top",swing:[40,50,60],spikeMine:"ror",poin:5
},{
basket:"left2",coin:"lor",coinType:"move",coinDir:"top",swing:[40,50],spikeMine:"ror",poin:5
},{
basket:"left2",
coin:"lor",coinType:"move",coinDir:"top",swing:[40,50],spikeMine:"lw",poin:5
},{
basket:"left2",coin:"lor",coinType:"move",coinDir:"left",swing:[50,60],spikeMine:"ror",poin:5
},{
basket:"left2",coin:"lor",coinType:"move",coinDir:"left",swing:[50,60],spikeMine:"lw",poin:5
},{
basket:"left2",coin:"lor",coinType:"move",coinDir:"right",swing:[50,60],spikeMine:"ror",poin:5
},{
basket:"left2",coin:"lor",coinType:"move",coinDir:"right",swing:[50,60],spikeMine:"lw",poin:5
},{
basket:"left2",coin:"ror",coinType:"move",
coinDir:"top",swing:[50,60],spikeMine:"ror",poin:5
},{
basket:"left2",coin:"ror",coinType:"move",coinDir:"top",swing:[50,60],spikeMine:"lw",poin:5
},{
basket:"left2",coin:"ror",coinType:"move",coinDir:"right",swing:[50],spikeMine:"ror",poin:5
},{
basket:"left2",coin:"ror",coinType:"move",coinDir:"right",swing:[50],spikeMine:"lw",poin:5
},{
basket:"left2",coin:"lw",coinType:"move",coinDir:"top",swing:[50],spikeMine:"ror",poin:5
},{
basket:"right",coin:"lor",coinType:"move",coinDir:"top",swing:[50,60],spikeMine:"lor",
poin:5
},{
basket:"right",coin:"lor",coinType:"move",coinDir:"right",swing:[50,60],spikeMine:"lor",poin:5
},{
basket:"right",coin:"lor",coinType:"move",coinDir:"left",swing:[50],spikeMine:"lor",poin:5
},{
basket:"right",coin:"rw",coinType:"move",coinDir:"top",swing:[40,50,60],spikeMine:"lor",poin:5
},{
basket:"right2",coin:"ror",coinType:"move",coinDir:"top",swing:[40,50],spikeMine:"lor",poin:5
},{
basket:"right2",coin:"ror",coinType:"move",coinDir:"top",swing:[40,50],spikeMine:"rw",poin:5
},{
basket:"right2",
coin:"ror",coinType:"move",coinDir:"right",swing:[50,60],spikeMine:"lor",poin:5
},{
basket:"right2",coin:"ror",coinType:"move",coinDir:"right",swing:[50,60],spikeMine:"rw",poin:5
},{
basket:"right2",coin:"ror",coinType:"move",coinDir:"left",swing:[50,60],spikeMine:"lor",poin:5
},{
basket:"right2",coin:"ror",coinType:"move",coinDir:"left",swing:[50,60],spikeMine:"rw",poin:5
},{
basket:"right2",coin:"lor",coinType:"move",coinDir:"top",swing:[50,60],spikeMine:"lor",poin:5
},{
basket:"right2",coin:"lor",coinType:"move",
coinDir:"top",swing:[50,60],spikeMine:"rw",poin:5
},{
basket:"right2",coin:"lor",coinType:"move",coinDir:"left",swing:[50],spikeMine:"lor",poin:5
},{
basket:"right2",coin:"lor",coinType:"move",coinDir:"left",swing:[50],spikeMine:"rw",poin:5
},{
basket:"right2",coin:"rw",coinType:"move",coinDir:"top",swing:[50],spikeMine:"lor",poin:5
},{
basket:"center",coin:"ror",coinType:"move",coinDir:"top",swing:[40,50,60],spikeMine:"lor",poin:5
},{
basket:"center",coin:"ror",coinType:"move",coinDir:"top",swing:[40,50,60],
spikeMine:"ror",poin:5
},{
basket:"center",coin:"ror",coinType:"move",coinDir:"left",swing:[50,60],spikeMine:"lor",poin:5
},{
basket:"center",coin:"ror",coinType:"move",coinDir:"left",swing:[50,60],spikeMine:"ror",poin:5
},{
basket:"center",coin:"lor",coinType:"move",coinDir:"top",swing:[40,50,60],spikeMine:"lor",poin:5
},{
basket:"center",coin:"lor",coinType:"move",coinDir:"top",swing:[40,50,60],spikeMine:"ror",poin:5
},{
basket:"center",coin:"lor",coinType:"move",coinDir:"right",swing:[50,60],spikeMine:"lor",
poin:5
},{
basket:"center",coin:"lor",coinType:"move",coinDir:"right",swing:[50,60],spikeMine:"ror",poin:5
}],[{
basket:"left",coin:"ror",coinType:"move",coinDir:"top",swing:[50],spikeMine:"ror",spikeWall:["left"],poin:6
},{
basket:"left",coin:"ror",coinType:"move",coinDir:"top",swing:[50],bumper:"lor",spikeWall:["right"],poin:6
},{
basket:"left",coin:"ror",coinType:"move",coinDir:"left",swing:[50],spikeMine:"ror",spikeWall:["left"],poin:6
},{
basket:"left",coin:"ror",coinType:"move",coinDir:"left",swing:[50],
bumper:"lor",spikeWall:["right"],poin:6
},{
basket:"left2",coin:"lor",coinType:"move",coinDir:"top",swing:[40,50],spikeMine:"ror",spikeWall:["left"],poin:6
},{
basket:"left2",coin:"lor",coinType:"move",coinDir:"top",swing:[40,50],spikeMine:"lw",bumper:"lw",spikeWall:["right"],poin:6
},{
basket:"right",coin:"lor",coinType:"move",coinDir:"top",swing:[50],spikeMine:"lor",spikeWall:["right"],poin:6
},{
basket:"right",coin:"lor",coinType:"move",coinDir:"top",swing:[50],bumper:"ror",spikeWall:["left"],poin:6
},
{
basket:"right",coin:"lor",coinType:"move",coinDir:"right",swing:[50],spikeMine:"lor",spikeWall:["right"],poin:6
},{
basket:"right",coin:"lor",coinType:"move",coinDir:"right",swing:[50],bumper:"ror",spikeWall:["left"],poin:6
},{
basket:"right2",coin:"ror",coinType:"move",coinDir:"top",swing:[40,50],spikeMine:"lor",spikeWall:["right"],poin:6
},{
basket:"right2",coin:"ror",coinType:"move",coinDir:"top",swing:[40,50],spikeMine:"rw",bumper:"rw",spikeWall:["left"],poin:6
}],[{
basket:"left",coin:"ror",coinType:"move",
coinDir:"top",swing:[50],bumper:"ror",spikeMine:"ror",poin:10
},{
basket:"left2",coin:"lor",coinType:"move",coinDir:"top",swing:[40,50],spikeMine:"ror",bumper:"lw",spikeWall:["left"],poin:10
},{
basket:"right",coin:"lor",coinType:"move",coinDir:"top",swing:[50],bumper:"lor",spikeMine:"lor",poin:10
},{
basket:"right2",coin:"ror",coinType:"move",coinDir:"top",swing:[40,50],spikeMine:"lor",bumper:"rw",spikeWall:["right"],poin:10
}]]
},_killCoin:function(){
ig.game.getEntitiesByType(EntityGameCoinFloat)[0]&&ig.game.getEntitiesByType(EntityGameCoinFloat)[0].kill()
},
_killBumper:function(){
ig.game.getEntitiesByType(EntityGameBumper)[0]&&ig.game.getEntitiesByType(EntityGameBumper)[0].kill()
},_kllSpikeMine:function(){
ig.game.getEntitiesByType(EntityGameSpikeMine)[0]&&ig.game.getEntitiesByType(EntityGameSpikeMine)[0].kill()
},_randomizeArray:function(b){
return b[Math.floor(Math.random()*b.length)]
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
gravityFactor:0,logo:new ig.AnimationSheet("media/graphics/sprites/btn_more_games.png",46,44),size:{
x:46,y:44
},zIndex:750,init:function(b,c,d){
this.parent(b,c,d);
"undefined"==typeof wm&&(_SETTINGS.MoreGames.Enabled?(d.div_layer_name?(console.log("settings found ... using that div layer name"),b=d.div_layer_name):b="more-games",console.log("div_layer_name:",b),this.checkClickableLayer(b,
_SETTINGS.MoreGames.Link,_SETTINGS.MoreGames.NewWindow)):this.kill());
this.anims.idle=new ig.Animation(this.logo,0,[0],!0);
this.currentAnim=this.anims.idle
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==b)return console.log("clickable layer already exists ..."),!0;
console.log("doesnt exist yet ...");
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):
this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,f){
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
}else n=document.getElementById("game").offsetLeft,
u=document.getElementById("game").offsetTop,$("#"+g.id).css("left",n+this.pos.x*multiplier),$("#"+g.id).css("top",u+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
f?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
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

ig.module("game.entities.game-basket-bg").requires("impact.entity","plugins.tween").defines(function(){
EntityGameBasketBg=ig.Entity.extend({
size:{
x:484,y:931
},zIndex:-10,animSheet:new ig.AnimationSheet("media/graphics/game/game-basket-bg.png",484,931),isCreenDown:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0]);
this.currentAnim=this.anims.idle
},screenDown:function(){
this.isCreenDown||(this.isCreenDown=!0,this.tween({
pos:{
y:this.pos.y-50
}
},0.5,{
easing:ig.Tween.Easing.Sinusoidal.EaseInOut
}).start())
},
screenUp:function(){
this.isCreenDown&&(this.isCreenDown=!1,this.tween({
pos:{
y:this.pos.y+50
}
},1,{
easing:ig.Tween.Easing.Sinusoidal.EaseInOut
}).start())
}
})
});
ig.baked=!0;

ig.module("game.entities.game-basket-wedge").requires("impact.entity").defines(function(){
EntityGameBasketWedge=ig.Entity.extend({
size:{
x:5,y:5
},zIndex:4,name:"basketWedge",maxVel:0,friction:0,type:ig.Entity.TYPE.A,collides:ig.Entity.COLLIDES.PASSIVE,maxVel:{
x:0,y:0
},wedgeType:"",owner:{

},init:function(b,c,d){
this.parent(b,c,d);
this.pos.x=this.owner.pos.x+this.relPos.x;
this.pos.y=this.owner.pos.y+this.relPos.y
},followBasketPos:function(){
this.pos.x=this.owner.pos.x+this.relPos.x;
this.pos.y=this.owner.pos.y+
this.relPos.y
}
})
});
ig.baked=!0;

ig.module("game.entities.game-star-context").requires("impact.entity","impact.timer").defines(function(){
EntityGameStarContext=ig.Entity.extend({
size:{
x:200,y:200
},center:{

},starProp:{
radius:25,resizeStep:10,endRadius:100,spikes:5,center:{

}
},zIndex:5,killTime:1.3,animTimer:new ig.Timer(0.01),killTimer:!1,init:function(b,c,d){
this.parent(b,c,d);
this.starProp.center={
x:this.pos.x+this.size.x/2,y:this.pos.y+this.size.y/2
};
this.animTimer.reset();
ig.global.wm||(ig.game.sortEntitiesDeferred(),this.currentPoint=
ig.game.score.totalPoin)
},draw:function(){
this.parent();
this.starProp.radius<this.starProp.endRadius?0<this.animTimer.delta()&&(this.animTimer.reset(),this.starProp.radius+=this.starProp.resizeStep):this.killTimer?0<this.killTimer.delta()&&this.kill():(this.killTimer=new ig.Timer(this.killTime),this.killTimer.reset());
var b=!ig.global.wm?this.starProp.center:{
x:this.pos.x+this.size.x/2,y:this.pos.y+this.size.y/2
};
this.drawStar(b.x,b.y-ig.game.screen.y,this.starProp.spikes,this.starProp.radius,this.starProp.radius/
2)
},drawStar:function(b,c,d,f,g){
var n=3*(Math.PI/2),u=b,q=c,A=Math.PI/d;
ig.system.context.beginPath();
ig.system.context.moveTo(b,c-f);
for(i=0;
i<d;
i++)u=b+Math.cos(n)*f,q=c+Math.sin(n)*f,ig.system.context.lineTo(u,q),n+=A,u=b+Math.cos(n)*g,q=c+Math.sin(n)*g,ig.system.context.lineTo(u,q),n+=A;
ig.system.context.lineTo(b,c-f);
ig.system.context.closePath();
ig.system.context.lineWidth=5;
ig.system.context.strokeStyle="#E63600";
ig.system.context.stroke();
ig.system.context.fillStyle="yellow";
ig.system.context.fill();

ig.system.context.font=0.8*f+"pt freshman1";
ig.system.context.fillStyle="#091F00";
ig.system.context.textAlign="center";
ig.system.context.fillText(this.currentPoint,b,c+49)
}
})
});
ig.baked=!0;

ig.module("game.entities.game-basket-pointline").requires("impact.entity","game.entities.game-star-context").defines(function(){
EntityGameBasketPointline=ig.Entity.extend({
size:{
x:25,y:2
},zIndex:4,type:ig.Entity.TYPE.A,collides:ig.Entity.COLLIDES.PASSIVE,name:"basketPointline",init:function(b,c,d){
this.parent(b,c,d);
this.size=d.pointLine&&void 0!=d.pointLine.size?d.pointLine.size:this.size;
this.pos.x=this.owner.pos.x+this.relPos.x;
this.pos.y=this.owner.pos.y+this.relPos.y
},scorred:function(b){
if(!b.scorred){
var c=
ig.game.getEntitiesByType(EntityGameBall)[0],d=c.pos.x+c.size.x,f=this.owner.wedges[1].pos.x+this.owner.wedges[1].size.x+10;
this.owner.wedges[0].pos.x-10<=c.pos.x&&f>=d&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.swish),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.applause),ig.game.state.firstThrow=!1,0<ig.game.difficulty.trial&&0>ig.game.getEntitiesByType(EntityGameBall)[0].qsTimer.delta()&&ig.game.getEntitiesByType(EntityGameBall)[0].setEvent("qs"),b.scorred=!0,ig.game.score.totalPoin=
ig.game.score.basePoin,ig.game.score.totalPoin*=ig.game.score.multiplePoin,ig.game.score.add(ig.game.score.totalPoin),ig.game.spawnEntity(EntityGameStarContext,ig.system.width/2-100,200),ig.game.difficulty.trial++,this.owner.triggerHoop&&this.owner.triggerHoop())
}
},followBasketPos:function(){
this.pos.x=this.owner.pos.x+this.relPos.x;
this.pos.y=this.owner.pos.y+this.relPos.y
}
})
});
ig.baked=!0;

ig.module("game.entities.game-coin-blink").requires("impact.entity").defines(function(){
EntityGameCoinBlink=ig.Entity.extend({
size:{
x:200,y:200
},animSheet:new ig.AnimationSheet("media/graphics/game/game-coin-blink.png",200,200),zIndex:7,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0,1,2,3],!0);
this.currentAnim=this.anims.idle;
ig.global.wm||ig.game.sortEntitiesDeferred()
},update:function(){
this.parent();
this.currentAnim.loopCount&&this.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.game-coin-float").requires("impact.entity","plugins.tween","game.entities.game-coin-blink").defines(function(){
EntityGameCoinFloat=ig.Entity.extend({
size:{
x:57,y:32
},zIndex:7,type:ig.Entity.TYPE.A,collides:ig.Entity.COLLIDES.PASSIVE,name:"coinFloat",checkAgainst:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/coin-57.png",57,32),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0]);
this.addAnim("swing",0.1,[1,2,1,0]);
this.currentAnim=this.anims.swing;

ig.global.wm||ig.game.sortEntitiesDeferred()
},scorred:function(b){
b.scorredCoin||(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.coin),b.scorredCoin=!0,ig.game.score.add(1,"coin"),ig.game.spawnEntity(EntityGameCoinBlink,this.pos.x-75,this.pos.y-88),ig.game.getEntitiesByType(EntityGameBall)[0].setEvent("cg"),this.kill())
}
})
});
ig.baked=!0;

ig.module("game.entities.game-bumper").requires("impact.entity").defines(function(){
EntityGameBumper=ig.Entity.extend({
size:{
x:63,y:64
},animSheet:new ig.AnimationSheet("media/graphics/game/game-bumper.png",63,64),type:ig.Entity.TYPE.A,collides:ig.Entity.COLLIDES.PASSIVE,name:"bumper",zIndex:6,triggered:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0]);
this.addAnim("bump",0.1,[1,0]);
this.currentAnim=this.anims.idle;
ig.global.wm||ig.game.sortEntitiesDeferred()
},triggerBump:function(){
this.currentAnim=
this.anims.bump;
this.triggered=!0;
ig.game.getEntitiesByType(EntityGameBall)[0].setEvent("ptb")
},update:function(){
this.parent();
this.triggered&&this.currentAnim.loopCount&&this.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.game-spike-mine").requires("impact.entity").defines(function(){
EntityGameSpikeMine=ig.Entity.extend({
size:{
x:64,y:61
},animSheet:new ig.AnimationSheet("media/graphics/game/game-spike-mine.png",64,61),zIndex:6,name:"spike-mine",type:ig.Entity.TYPE.A,collides:ig.Entity.COLLIDES.PASSIVE,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0]);
this.currentAnim=this.anims.idle
}
})
});
ig.baked=!0;

ig.module("game.entities.game-ball-spring").requires("impact.entity","game.entities.game-coin-blink").defines(function(){
EntityGameBallSpring=ig.Entity.extend({
size:{
x:140,y:45
},animSheet:new ig.AnimationSheet("media/graphics/game/ball-spring.png",140,45),name:"ballspring",spacing:10,zIndex:6,type:ig.Entity.TYPE.A,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0]);
this.addAnim("spring",0.1,[1,0]);
this.currentAnim=this.anims.idle;
ig.global.wm||ig.game.sortEntitiesDeferred()
},triggerSpring:function(b){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.bouncebumper);

b.springed=!0;
b.vel={
x:0,y:0
};
b.accel={
x:0,y:0
};
b.tween({
pos:{
x:ig.system.width/2-b.size.x/2,y:-300
}
},1,{
easing:ig.Tween.Easing.Sinusoidal.EaseOut,onComplete:function(){
ig.game.getEntitiesByType(EntityGameShootlayer)[0].generateGameTimeCount("trial");
this.kill()
}.bind(b)
}).start();
this.currentAnim=this.anims.spring;
this.currentAnim.rewind();
ig.game.spawnEntity(EntityGameCoinBlink,b.pos.x+b.size.x/2-100,b.pos.y+b.size.y-100)
},update:function(){
this.parent();
this.currentAnim==this.anims.spring&&this.currentAnim.loopCount&&
this.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.game-basket").requires("impact.entity","plugins.tween","impact.timer","game.entities.game-basket-wedge","game.entities.game-basket-pointline","game.entities.game-coin-float","game.entities.game-bumper","game.entities.game-spike-mine","game.entities.game-ball-spring").defines(function(){
EntityGameBasket=ig.Entity.extend({
zIndex:-3,randomPosX:["left1","left2","center","right2","right1"],bumpTime:new ig.Timer(1),isCreenDown:!1,freeShot:!0,wedges:[],init:function(b,c,d){
this.parent(b,
c,d);
ig.global.wm||ig.game.sortEntitiesDeferred()
},update:function(){
this.move&&this.followMe();
this.parent()
},followMe:function(){
for(var b=this.wedges.length-1;
0<=b;
b--)this.wedges[b].followBasketPos();
this.pointLine.followBasketPos();
if(this.netBorder&&0<this.netBorder.length)for(b=this.netBorder.length-1;
0<=b;
b--)this.netBorder[b].followBasketPos()
},generateWedge:function(b,c,d){
ig.global.wm||this.wedges.push(ig.game.spawnEntity(EntityGameBasketWedge,b,c,d))
},generatePointline:function(b,c,d){
ig.global.wm||
(this.pointLine=ig.game.spawnEntity(EntityGameBasketPointline,b,c,d))
},triggerBump:function(b){
if(!(0.1>this.bumpTime.tick())){
b=b?b:2;
this.move=!0;
var c=this.tween({
pos:{
x:this.pos.x,y:this.pos.y
}
},0.02,{
onComplete:function(){
1==this.tweens&&(this.move=!1)
}.bind(this)
}),d=this.tween({
pos:{
x:this.pos.x-b
}
},0.02);
d.chain(c);
d.start();
ig.game.getEntitiesByType(EntityGameWallRight)[0].triggerBump(b);
ig.game.getEntitiesByType(EntityGameWallLeft)[0].triggerBump(b)
}
},screenDown:function(){
this.isCreenDown||
(this.move=this.isCreenDown=!0,this.tween({
pos:{
y:this.pos.y-50
}
},0.5,{
easing:ig.Tween.Easing.Sinusoidal.EaseInOut,onComplete:function(){
this.move=!1
}.bind(this)
}).start())
},screenUp:function(){
this.isCreenDown&&(this.isCreenDown=!1,this.move=!0,this.tween({
pos:{
y:this.pos.y+50
}
},1,{
easing:ig.Tween.Easing.Sinusoidal.EaseInOut,onComplete:function(){
this.move=!1
}.bind(this)
}).start())
},spawnBall:function(b,c){
this.ball=ig.game.spawnEntity(b);
this.ball.swing.angle=c;
this.ball.ballEntrance()
},triggerBallSwing:function(){
this.ball.triggerSwing()
}
})
});

ig.baked=!0;

ig.module("game.entities.game-basket-ring-front").requires("impact.entity").defines(function(){
EntityGameBasketRingFront=ig.Entity.extend({
size:{
x:97,y:87
},animSheet:new ig.AnimationSheet("media/graphics/game/basket-ring-front.png",97,87),basket:{

},zIndex:5,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0]);
this.addAnim("scored",0.05,[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],!0);
this.currentAnim=this.anims.idle;
ig.global.wm||(this.basket=ig.game.getEntitiesByType(EntityGameBasketRing)[0],ig.game.sortEntitiesDeferred())
},
update:function(){
this.parent();
this.pos.x=this.owner.pos.x+this.relPos.x;
this.pos.y=this.owner.pos.y+this.relPos.y
},triggerHoop:function(){
this.currentAnim=this.anims.scored;
this.currentAnim.rewind()
}
})
});
ig.baked=!0;

ig.module("game.entities.game-basket-ring-netborder").requires("impact.entity").defines(function(){
EntityGameBasketRingNetborder=ig.Entity.extend({
size:{
x:2,y:2
},zIndex:10,owner:{

},relPos:{

},borderType:!1,name:"netborder",type:ig.Entity.TYPE.A,collides:ig.Entity.COLLIDES.PASSIVE,init:function(b,c,d){
this.parent(b,c,d)
},adjustBall:function(b){
if(!ig.game.state.isPaused&&this._pointInCircle(b.pos.x+b.size.x/2,b.pos.y+b.size.y/2,this.pos.x+this.size.x/2,this.pos.y+this.size.y/2,b.size.x/2)){
b.vel.x=
0>=b.vel.x&&-100<b.vel.x?-100:0<=b.vel.x&&100>b.vel.x?100:b.vel.x;
var c=b.pos.x+b.size.x/2;
b.vel.x="left"==this.borderType&&this.pos.x<c?Math.abs(b.vel.x):"left"==this.borderType&&this.pos.x>c?-Math.abs(b.vel.x):"right"==this.borderType&&this.pos.x>c?-Math.abs(b.vel.x):Math.abs(b.vel.x);
b.vel.x/=1.2
}
},followBasketPos:function(){
this.pos={
x:this.owner.pos.x+this.relPos.x,y:this.owner.pos.y+this.relPos.y
}
},_pointInCircle:function(b,c,d,f,g){
return(b-d)*(b-d)+(c-f)*(c-f)<=g*g
}
})
});
ig.baked=!0;

ig.module("game.entities.game-ball-tail").requires("impact.entity").defines(function(){
EntityGameBallTail=ig.Entity.extend({
timer:new ig.Timer(0.01),maxTail:25,tailElements:[],radius:0,entity:!1,zIndex:3,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||ig.game.sortEntitiesDeferred()
},draw:function(){
this.parent();
ig.game.state.isPaused||this.setPoint();
this.drawLine()
},setLength:function(b,c){
this.maxTail=b?b:this.maxTail;
c&&this.timer.set(c)
},follow:function(b){
this.entity=b;
this.zIndex=this.entity.zIndex-
1;
this.timer.reset()
},unFollow:function(){
this.entity=!1;
this.zIndex=this.radius=0;
this.tailElements=[]
},setRadius:function(b){
this.radius=b
},_getRadius:function(){
return 0<this.radius?this.radius:this.entity&&this.entity.pos.x<this.entity.pos.y?this.entity.pos.x:this.entity&&this.entity.pos.y<this.entity.pos.x?this.entity.pos.y:0
},_angleTo:function(b,c){
return Math.atan2(c.y-b.y,c.x-b.x)
},setPoint:function(){
if(!this.entity||0>this.timer.delta())return this;
var b={
x:this.entity.pos.x+this.entity.size.x/
2,y:this.entity.pos.y+this.entity.size.y/2
};
this.tailElements.length<this.maxTail||this.tailElements.length>this.maxTail&&this.tailElements.shift();
this.tailElements.push(b);
this.timer.reset();
return this
},p1:Math.PI/2,p2:Math.PI,p3:3*(Math.PI/2),p4:2*Math.PI,drawLine:function(){
if(this.entity&&!(2>this.tailElements.length)){
for(var b=[],c=this.tailElements.length-1;
0<=c;
c--)b[c]={
x:this.tailElements[c].x-ig.game.screen.x,y:this.tailElements[c].y-ig.game.screen.y
};
ig.system.context.lineWidth=1;
ig.system.context.strokeStyle=
"white";
ig.system.context.beginPath();
for(var d=b[0],f=30/b.length,g=[d],n=[d],c=0;
c<b.length;
c++)if(!(1>c)){
var d=b[c],u=this._angleTo(d,b[c-1]);
if(0!=u){
if(0>u)var q=this.p1+u;
else q=this.p3+u,q>this.p1&&(q=this.p1+u);
u=Math.cos(q)*f*c;
q=Math.sin(q)*f*c;
g.push({
x:d.x-u,y:d.y-q
});
n.push({
x:d.x+u,y:d.y+q
})
}
}g.reverse();
g=g.concat(n);
for(c=g.length-1;
0<=c;
c--)ig.system.context.lineTo(g[c].x,g[c].y);
ig.system.context.closePath();
ig.system.context.stroke();
ig.system.context.fillStyle="orange";
ig.system.context.fill()
}
}
})
});

ig.baked=!0;

ig.module("game.entities.game-rope-particle").requires("impact.entity").defines(function(){
EntityGameRopeParticle=ig.Entity.extend({
size:{
x:6,y:8
},animSheet:new ig.AnimationSheet("media/graphics/game/game-rope-particle.png",6,8),zIndex:-1,centerPos:{
x:0,y:0
},particleIndex:0,radius:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0]);
this.currentAnim=this.anims.idle;
this.radius=this.radiusPart*this.size.y;
ig.global.wm||ig.game.sortEntitiesDeferred()
},_getIntersect:function(b,c,d){
return{
x:b.x+
Math.cos(d)*c,y:b.y+Math.sin(d)*c
}
},align:function(b){
this.pos=this._getIntersect(this.rope.centerPos,this.radius,b);
this.currentAnim.angle=Math.PI/2+b
}
})
});
ig.baked=!0;

ig.module("game.entities.game-rope").requires("impact.entity","impact.timer","game.entities.game-rope-particle").defines(function(){
EntityGameRope=ig.Entity.extend({
centerPos:{
x:0,y:0
},ball:{

},ballHalf:{

},particle:[],radius:0,currentAngle:0,srinking:!1,srinkTimer:new ig.Timer(0.01),zIndex:1,init:function(b,c,d){
this.parent(b,c,d);
this.srinkTimer.reset();
this.srinkTimer.pause()
},update:function(){
this.parent();
this.srinking&&0<this.srinkTimer.delta()&0<this.particle.length&&(this.particle[this.particle.length-
1].kill(),this.particle.pop(),this.srinkTimer.reset())
},triggerSrink:function(){
this.srinking=!0;
this.srinkTimer.reset();
this.srinkTimer.unpause()
},bind:function(b,c,d){
this.ball=b;
this.ballHalf={
x:this.ball.size.x/2,y:this.ball.size.y/2
};
this.centerPos=c;
this.radius=d;
this.zIndex=10;
this._spawnRopePart()
},unBind:function(){
this.ball=void 0
},drawLine:function(){
if(this.ball)for(var b=this._angleTo(this.centerPos,{
x:this.ball.pos.x+this.ballHalf.x,y:this.ball.pos.y+this.ballHalf.y
}),c=0;
c<this.particle.length;
c++)this.particle[c].align(b)
},
_angleTo:function(b,c){
return Math.atan2(c.y-b.y,c.x-b.x)
},_spawnRopePart:function(){
for(var b=Math.round(this.radius/9),c=0;
c<b;
c++)this.particle.push(ig.game.spawnEntity(EntityGameRopeParticle,0,0,{
rope:this,radiusPart:c
}))
},kill:function(){
for(var b=this.particle.length-1;
0<=b;
b--)this.particle[b].kill();
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.game-explosion").requires("impact.entity").defines(function(){
EntityGameExplosion=ig.Entity.extend({
size:{
x:375,y:325
},zIndex:9,animSheet:new ig.AnimationSheet("media/graphics/game/game-explosion.png",375,325),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0,1,2,3,4,5,6],!0);
this.currentAnim=this.anims.idle;
ig.global.wm||ig.game.sortEntitiesDeferred()
},update:function(){
this.parent();
this.currentAnim.loopCount&&this.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.game-star-pulse").requires("impact.entity").defines(function(){
EntityGameStarPulse=ig.Entity.extend({
size:{
x:138,y:137
},animSheet:new ig.AnimationSheet("media/graphics/game/star-pulse.png",138,137),zIndex:10,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.03,[0,1,2,3,4,5,6,7,8]);
this.currentAnim=this.anims.idle
},update:function(){
this.parent();
0<this.currentAnim.loopCount&&this.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.game-cutting-star").requires("impact.entity","plugins.tween","game.entities.game-star-pulse").defines(function(){
EntityGameCuttingStar=ig.Entity.extend({
size:{
x:526,y:65
},animSheet:new ig.AnimationSheet("media/graphics/game/game-cutting-star.png",526,65),cutRopePos:!1,zIndex:1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0]);
this.currentAnim=this.anims.idle;
this.shot();
ig.global.wm||ig.game.sortEntitiesDeferred()
},update:function(){
this.parent();
this.cutRopePos&&
this.cutRopePos.x>this.pos.x&&(ig.game.spawnEntity(EntityGameStarPulse,this.cutRopePos.x-69,this.cutRopePos.y-68),this.cutRopePos=!1,ig.game.getEntitiesByType(EntityGameBall)[0].triggerFall());
this.pos.x<=-this.size.x&&this.kill()
},shot:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.cuttingstar);
var b=ig.game.getEntitiesByType(EntityGameBall)[0];
this.cutRopePos=b=this._getIntersect(b.swing.center,b.swing.radius-b.size.x/2,b.swing.angle);
this.pos={
x:ig.system.width,y:b.y-30
};
this.tween({
pos:{
x:-this.size.x
}
},
0.09,{
easing:ig.Tween.Easing.Sinusoidal.EaseInOut
}).start()
},_angleTo:function(b,c){
return Math.atan2(c.y-b.y,c.x-b.x)
},_getIntersect:function(b,c,d){
return{
x:b.x+Math.cos(d)*c,y:b.y+Math.sin(d)*c
}
}
})
});
ig.baked=!0;

ig.module("plugins.bounce").requires("impact.entity").defines(function(){
ig.Entity.inject({
centerBounceTimer:new ig.Timer,centerBounceTick:!1,firsCenterBounce:!1,newCenterBounceVel:!1,bounceCenter:function(b,c,d){
var f=this.centerBounceTimer.tick();
if(!(void 0!=d&&f<d&&this.firsCenterBounce)&&(this.firsCenterBounce=!0,f=this.onPreCenterBounce?this.onPreCenterBounce(b,c,d,f):!0,!(void 0!=f&&!1===f))){
var f=c&&c.min&&c.min.x?c.min.x:0,g=c&&c.min&&c.min.y?c.min.y:0;
if((0>=Math.abs(this.vel.x)||Math.abs(this.vel.x)<=
f)&&(0>=Math.abs(this.vel.y)||Math.abs(this.vel.y)<=g))this.newCenterBounceVel=!1;
else{
var n,u;
n=c&&c.val&&c.val.x?c.val.x:1;
u=c&&c.val&&c.val.y?c.val.y:1;
var q=this.angleTo(b);
this.newCenterBounceVel={

};
Math.abs(this.vel.x)<=f?this.newCenterBounceVel.x=0:(this.newCenterBounceVel.x=Math.cos(q)*this.vel.x*n,this.newCenterBounceVel.x=Math.abs(this.vel.x)<=f?0:0<this.vel.x?-this.newCenterBounceVel.x:this.newCenterBounceVel.x);
Math.abs(this.vel.y<=g)?this.newCenterBounceVel.y=0:(this.newCenterBounceVel.y=
Math.sin(q)*this.vel.y*u,this.newCenterBounceVel.y=Math.abs(this.vel.y)<=g?0:0<this.vel.y?-this.newCenterBounceVel.y:this.newCenterBounceVel.y);
f=this.onCenterBounceReady?this.onCenterBounceReady(b,c,d,this.newCenterBounceVel):!0;
void 0!=f&&!1===f&&(this.newCenterBounceVel=!1)
}
}
},bounceCenterUpdate:function(){
if(this.newCenterBounceVel){
this.vel.x=this.newCenterBounceVel.x?this.newCenterBounceVel.x:this.vel.x;
this.vel.y=this.newCenterBounceVel.y?this.newCenterBounceVel.y:this.vel.y;
if(this.onCenterBounced)this.onCenterBounced(this.newCenterBounceVel);

this.newCenterBounceVel=!1
}
},prevSpinDir:0,getBounceSpinDirection:function(b,c){
var d=1;
0<b.x&&0<b.y?d=0<c.x?1:2:0<b.x&&0>b.y?d=0<c.x?2:1:0>b.x&&0<b.y?d=0>c.x?2:1:0>b.x&&0>b.y&&(d=0>c.x?1:2);
return this.prevSpinDir=d
},spinUpdate:function(b){
var c=180/Math.PI/1E3;
"fall"==this.state&&(this.currentAnim.angle+=1==b?c:-c)
}
})
});
ig.baked=!0;

ig.module("game.entities.game-poin-message-context").requires("impact.entity","plugins.tween","impact.timer").defines(function(){
EntityGamePoinMessageContext=ig.Entity.extend({
size:{
x:200,y:10
},center:{

},zIndex:10,color:"orange",centerX:0,colors:"#240000 #570000 #9C0202 #D10000 #9C0202 #570000".split(" "),colorIndex:0,colorTimer:null,timerSpeed:0.05,init:function(b,c,d){
this.parent(b,c,d);
this.pos.x=10>this.pos.x?10:280<this.pos.x?280:this.pos.x;
this.centerX=this.pos.x+this.size.x/2;
b=this.tween({
pos:{
y:this.pos.y-
30
}
},1,{
easing:ig.Tween.Easing.Sinusoidal.EaseInOut,onComplete:function(){
this.kill()
}.bind(this)
});
c=this.tween({
pos:{
y:this.pos.y-20
}
},0.1,{
easing:ig.Tween.Easing.Sinusoidal.EaseInOut
});
c.chain(b);
c.start();
this.colorTimer=new ig.Timer(this.timerSpeed);
ig.global.wm||ig.game.sortEntitiesDeferred()
},draw:function(){
this.parent();
0<this.colorTimer.delta()&&(this.colorIndex=this.colorIndex==this.colors.length-1?0:this.colorIndex+1,this.colorTimer.reset());
ig.system.context.font="15pt freshman1";
ig.system.context.fillStyle=
this.colors[this.colorIndex];
ig.system.context.textAlign="center";
ig.system.context.fillText(this.message,this.centerX,this.pos.y+this.size.y/2-ig.game.screen.y);
this.poinMessage&&ig.system.context.fillText(this.poinMessage,this.centerX,this.pos.y+this.size.y/2-ig.game.screen.y+20)
}
})
});
ig.baked=!0;

ig.module("game.entities.game-ball-magnet").requires("impact.entity").defines(function(){
EntityGameBallMagnet=ig.Entity.extend({
size:{
x:222,y:222
},animSheet:new ig.AnimationSheet("media/graphics/game/ball-magnet.png",222,222),zIndex:-2,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,collides:ig.Entity.COLLIDES.LITE,speedStep:1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.05,[0,1,2,3,4,5,6,7,8,9]);
this.currentAnim=this.anims.idle;
ig.global.wm||ig.game.sortEntitiesDeferred()
},update:function(){
this.parent();

this.owner&&(this.pos={
x:this.owner.pos.x+this.owner.size.x/2-this.size.x/2,y:this.owner.pos.y+this.owner.size.y/2-this.size.y/2
})
},check:function(b){
!this.owner.springed&&"coinFloat"==b.name&&(!this.coinAffected&&this.owner.circleInCircle({
x:this.pos.x+this.size.x/2,y:this.pos.y+this.size.y/2,radius:111
},{
x:b.pos.x+b.size.x/2,y:b.pos.y+b.size.y/2,radius:6
}))&&(b.stopTweens(!1),b.tween({
pos:{
x:this.pos.x+this.size.x/2,y:this.pos.y+this.size.y/2
}
},this.speedStep,{
easing:ig.Tween.Easing.Sinusoidal.EaseInOut
}).start(),
this.speedStep/=2)
}
})
});
ig.baked=!0;

ig.module("game.entities.game-ball").requires("impact.entity","impact.timer","game.entities.game-ball-tail","game.entities.game-rope","game.entities.game-explosion","game.entities.game-cutting-star","plugins.tween","plugins.bounce","game.entities.game-poin-message-context","game.entities.game-ball-magnet").defines(function(){
EntityGameBall=ig.Entity.extend({
size:{
x:59,y:59
},zIndex:3,maxVel:{
y:1E4,x:1E4
},type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,collides:ig.Entity.COLLIDES.LITE,bounciness:1,
state:!1,tail:{

},rope:{

},qsTimer:new ig.Timer(3),init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.tail=ig.game.spawnEntity(EntityGameBallTail,0,0),this.tail.follow(this),ig.game.sortEntitiesDeferred(),this.qsTimer.reset(),ig.game.powerUp.magnet.timeRemaining()&&(this.magnet=ig.game.spawnEntity(EntityGameBallMagnet,-222,-222,{
owner:this
})))
},ballEntrance:function(){
this.entrance=!0;
this.pos=this.swing.center;
var b=this.getIntersect(this.swing.center,this.swing.radius,this.swing.angle);
ig.game.state.title&&
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.whistle);
b={
x:b.x-this.size.x/2,y:b.y-this.size.y/2
};
this.tween({
pos:{
y:b.y,x:b.x
}
},0.5,{
easing:ig.Tween.Easing.Sinusoidal.EaseInOut,onComplete:function(){
this.rope=ig.game.spawnEntity(EntityGameRope,0,0);
this.rope.bind(this,this.swing.center,this.swing.radius);
this.prepareSwing();
this.state="swing";
this.entrance=!1
}.bind(this)
}).start()
},update:function(){
this.parent();
switch(this.state){
case "fall":this.pos.y+this.size.y>ig.system.height&&!this.scorred?
this.triggerFail():this.pos.y-300>ig.system.height&&this.scorred&&(ig.game.getEntitiesByType(EntityGameShootlayer)[0].generateGameTimeCount("trial"),this.kill());
this.pos.y+this.size.y>ig.system.height/2+300&&(ig.game.getEntitiesByType(EntityGameBasketBg)[0].screenDown(),ig.game.getEntitiesByType(EntityGameBasket)[0].screenDown());
ig.game.getEntitiesByType(EntityGameBasket)[0].freeShot&&(ig.game.getEntitiesByType(EntityGameBasket)[0].pos.x=this.pos.x-80,ig.game.getEntitiesByType(EntityGameBasket)[0].followMe(),
this.pos.y+this.size.y>ig.game.getEntitiesByType(EntityGameBasketWedge)[0].pos.y&&(ig.game.getEntitiesByType(EntityGameBasket)[0].freeShot=!1));
break;
case "swing":this.swingIt(),this.rope.drawLine()
}this.updateBounceAndSpin()
},clickReleased:function(){
"swing"==this.state&&!ig.game.state.isPaused&&(ig.game.spawnEntity(EntityGameCuttingStar),ig.game.state.title&&ig.game.getEntitiesByType(EntityGameTitle)[0].slideDown())
},triggerFail:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.explode);

ig.soundHandler.playSound(ig.soundHandler.SOUNDID.sad);
ig.game.getEntitiesByType(EntityGameBasket)[0].triggerBump(10);
ig.game.state.passSummary?ig.game.getEntitiesByType(EntityGameShootlayer)[0].generateGameTimeCount("trial"):ig.game.getEntitiesByType(EntityGameShootlayer)[0].generateGameTimeCount("end");
this.kill()
},swing:{
aAccel:0,aVel:0,gravity:0.5,center:{
x:240,y:50
},radius:180,angle:this.angle?this.angle:50,gravRad:0,prevY:0,prevX:0,isIncreasY:0,prevAngle:0,speedX:0,speedY:0
},prepareSwing:function(){
this.swing.whooshMark1=
this._degToRad(this.swing.angle+(90-this.swing.angle)/2);
this.swing.whooshMark2=this._degToRad(90+(90-this.swing.angle)/2);
this.swing.sound=!1;
this.swing.angle=this._degToRad(this.swing.angle);
this.vel.y=0;
this.accel.y=0;
this.friction.x=this.swing.radius;
this.swing.gravRad=this.swing.gravity/this.swing.radius
},swingIt:function(){
if("swing"==this.state&&!ig.game.state.isPaused){
this.swing.aAccel=this.swing.gravRad*Math.cos(this.swing.angle);
this.swing.aVel+=this.swing.aAccel;
this.swing.angle+=this.swing.aVel;

var b=this.getInterSect2(this.swing.center,this.swing.radius,this.swing.angle);
this.pos={
x:b.x-this.size.x/2,y:b.y-this.size.y/2
};
this.swing.isIncreasY=this.swing.prevY<this.pos.y?!0:!1;
!this.swing.sound&&this.swing.isIncreasY&&(this.swing.angle<this.swing.whooshMark2&&this.swing.angle>this.swing.whooshMark1)&&(this.swing.sound=!0,ig.soundHandler.playSound(ig.soundHandler.SOUNDID.whoosh));
if(this.swing.sound&&!this.swing.isIncreasY&&(this.swing.angle>this.swing.whooshMark2||this.swing.angle<this.swing.whooshMark1))this.swing.sound=
!1;
this.swing.speedX=this.pos.x-this.swing.prevX;
this.swing.speedY=this.pos.y-this.swing.prevY;
this.prevTick=ig.system.tick;
this.swing.prevY=this.pos.y;
this.swing.prevX=this.pos.x
}
},_degToRad:function(b){
return b*(Math.PI/180)
},_radToDeg:function(b){
return b*(180/Math.PI)
},getIntersect:function(b,c,d){
d*=2*Math.PI/360;
return{
x:b.x+Math.cos(d)*c,y:b.y+Math.sin(d)*c
}
},getInterSect2:function(b,c,d){
return{
x:b.x+Math.cos(d)*c,y:b.y+Math.sin(d)*c
}
},triggerFall:function(){
this.state="fall";
this.vel.x=this.swing.speedX/
this.prevTick;
this.vel.y=this.swing.isIncreasY?this.swing.speedY/this.prevTick:0;
this.accel.y=2E3*this.swing.gravity;
this.rope.unBind();
this.rope.triggerSrink()
},kill:function(){
this.rope.kill();
this.tail.kill();
this.magnet&&this.magnet.kill();
this.parent()
},triggerSwing:function(){
this.state="swing";
this.scorredCoin=this.scorred=!1;
this.prepareSwing();
this.vel.x=0;
this.vel.y=0;
this.tail.unFollow();
this.tail.follow(this);
this.rope.bind(this,this.swing.center)
},setEvent:function(b){
if(!this.scorred){
var c;

switch(b){
case "cg":ig.game.score.basePoin+=3;
b=this.pos.x+this.size.x/2-95;
c=this.pos.y+this.size.y;
ig.game.spawnEntity(EntityGamePoinMessageContext,b,c,{
message:_STRINGS.Game["ballevent-coingrab"],poinMessage:"+3"
});
break;
case "ptb":ig.game.score.basePoin+=3;
ig.game.score.multiplePoin+=1<ig.game.score.multiplePoin?5:4;
b=this.pos.x+this.size.x/2-95;
c=this.pos.y-50;
ig.game.spawnEntity(EntityGamePoinMessageContext,b,c,{
message:_STRINGS.Game["ballevent-bumper"],poinMessage:"x5"
});
break;
case "qs":ig.game.score.multiplePoin+=
1<ig.game.score.multiplePoin?5:4;
b=this.pos.x+this.size.x/2-95;
c=this.pos.y-50;
ig.game.spawnEntity(EntityGamePoinMessageContext,b,c,{
message:_STRINGS.Game["ballevent-quickshot"],poinMessage:"x5"
});
break;
case "wb":if(this.richochetTimer&&0>this.richochetTimer.delta())break;
this.richochetTimer&&this.richochetTimer.reset();
ig.game.score.basePoin+=1;
c=this.pos.y;
b=this.pos.x>ig.system.width/2?ig.game.getEntitiesByType(EntityGameWallRight)[0].pos.x-190:ig.game.getEntitiesByType(EntityGameWallLeft)[0].pos.x+
ig.game.getEntitiesByType(EntityGameWallLeft)[0].size.x;
ig.game.spawnEntity(EntityGamePoinMessageContext,b,c,{
message:_STRINGS.Game["ballevent-richochet"],poinMessage:"+1"
})
}
}
},handleMovementTrace:function(b){
b.collision.x&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.bouncewall),this.getBounceSpinDirection(this.vel,{
x:-this.vel.x*this.bounciness,y:this.vel.y
}),ig.game.getEntitiesByType(EntityGameBasket)[0].triggerBump(),this.setEvent("wb",b));
this.parent(b)
},onCenterBounceReady:function(b,
c,d,f){
if(ig.game.state.isPaused)return!1;
this.getBounceSpinDirection(this.vel,f);
ig.game.getEntitiesByType(EntityGameBasket)[0].triggerBump()
},updateBounceAndSpin:function(){
ig.game.state.isPaused||(this.bounceCenterUpdate(),this.spinUpdate(this.prevSpinDir))
},pointInCircle:function(b,c,d,f,g){
return(b-d)*(b-d)+(c-f)*(c-f)<=g*g
},circleInCircle:function(b,c){
var d=!1,d=Math.abs(b.x-c.x),f=Math.abs(b.y-c.y);
return b.radius+c.radius>Math.sqrt(d*d+f*f)?!0:!1
}
})
});
ig.baked=!0;

ig.module("game.entities.game-ball-basket").requires("game.entities.game-ball","impact.timer").defines(function(){
EntityGameBallBasket=EntityGameBall.extend({
size:{
x:59,y:59
},animSheet:new ig.AnimationSheet("media/graphics/game/ball.png",59,59),bounceboardTimer:new ig.Timer(0.25),originalBounciness:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0]);
this.currentAnim=this.anims.idle
},check:function(b){
"coinFloat"==b.name&&!this.springed&&b.scorred(this);
if("swing"!=this.state)if("basketPointline"==
b.name&&!this.springed)b.scorred(this);
else if("netborder"==b.name&&!this.springed)b.adjustBall(this);
else if("basketWedge"==b.name&&"topbounce"==b.wedgeType&&!this.springed){
if(!ig.game.state.isPaused&&this.pointInCircle(this.pos.x+this.size.x/2,this.pos.y+this.size.y/2,b.pos.x+b.size.x/2,b.pos.y+b.size.y/2,this.size.x/2)){
if(0<this.bounceboardTimer.delta()&&(100<this.vel.x||100<this.vel.y))ig.game.state.firstThrow&&(this.vel.x=0,this.pos.x=ig.game.getEntitiesByType(EntityGameBasket)[0].wedges[0].pos.x+
15,this.pos.y+=10),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.bounceboard),this.bounceboardTimer.reset();
this.vel.x+=Math.abs(0>=this.vel.x)&&-30<this.vel.x?-30:Math.abs(0<=this.vel.x)&&30>this.vel.x?30:0;
this.bounceCenter(b,{
val:{
y:0.5,x:1
}
},0.0175);
this.richochetTimer||(this.richochetTimer=new ig.Timer(0.25))
}
}else if("spike-wall"==b.name&&!this.springed&&!this.scorred)this.triggerFail();
else if("bumper"==b.name&&!this.springed){
var c={
x:this.pos.x+this.size.x/2,y:this.pos.y+this.size.y/
2,radius:this.size.x/2
},d={
x:b.pos.x+b.size.x/2,y:b.pos.y+b.size.y/2,radius:b.size.x/2
};
this.circleInCircle(c,d)&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.bouncebumper),this.vel.x=Math.abs(0>=this.vel.x)&&-800<this.vel.x?-800:Math.abs(0<=this.vel.x)&&800>this.vel.x?800:this.vel.x,this.vel.y=700>this.vel.y?700:this.vel.y,b.triggerBump(),this.bounceCenter(b,{
val:{
y:1,x:1
}
},0.1))
}else"spike-mine"==b.name&&!this.springed?(c={
x:this.pos.x+this.size.x/2,y:this.pos.y+this.size.y/2,radius:this.size.x/
2
},d={
x:b.pos.x+b.size.x/2,y:b.pos.y+b.size.y/2,radius:b.size.x/2-10
},this.circleInCircle(c,d)&&this.triggerFail()):"ballspring"==b.name&&!this.springed&&!this.scorred&&b.triggerSpring(this);
this.parent(b)
},kill:function(){
this.scorred||ig.game.spawnEntity(EntityGameExplosion,this.pos.x-150,this.pos.y-200);
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.game-basket-ring").requires("game.entities.game-basket","game.entities.game-basket-ring-front","game.entities.game-basket-ring-netborder","game.entities.game-ball-basket").defines(function(){
EntityGameBasketRing=EntityGameBasket.extend({
size:{
x:215,y:279
},animSheet:new ig.AnimationSheet("media/graphics/game/basket-ring-back.png",215,279),basketFront:{

},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0]);
this.addAnim("scored",0.05,[1,2,3,4,5,6,7,8,9,10,11,
12,13,14,15],!0);
this.currentAnim=this.anims.idle;
this.pos.y=ig.system.height-this.size.y+50;
ig.global.wm||(b={
owner:this,wedgeType:"topbounce",side:"left",relPos:{
x:64,y:116
}
},this.generateWedge(0,0,b),b.side="right",b.relPos={
x:155,y:116
},this.generateWedge(0,0,b),this.generatePointline(0,0,{
owner:this,relPos:{
x:100,y:155
}
}),ig.game.difficulty.setBasket(this),ig.game.difficulty.generatePos(),b={
owner:this,relPos:{
x:62,y:111
}
},ig.global.wm||(this.basketFront=ig.game.spawnEntity(EntityGameBasketRingFront,
-500,-500,b),this.setNetborder(),ig.game.sortEntitiesDeferred()))
},kill:function(){
var b=ig.game.getEntitiesByType(EntityGameBasketWedge);
for(i in b)isNaN(i)||b[parseInt(i)].kill();
ig.game.getEntitiesByType(EntityGameCoinFloat)[0].kill();
ig.game.getEntitiesByType(EntityGameBasketPointline)[0].kill();
this.parent()
},triggerHoop:function(){
this.currentAnim=this.anims.scored;
this.currentAnim.rewind();
this.basketFront.triggerHoop()
},netBorder:[],setNetborder:function(){
if(!(0<this.netBorder.length)){
var b=
{
owner:this,borderType:"left",relPos:{
x:78,y:140
}
};
this.netBorder.push(ig.game.spawnEntity(EntityGameBasketRingNetborder,0,0,b));
b.relPos={
x:84,y:160
};
this.netBorder.push(ig.game.spawnEntity(EntityGameBasketRingNetborder,0,0,b));
b.relPos={
x:83,y:180
};
this.netBorder.push(ig.game.spawnEntity(EntityGameBasketRingNetborder,0,0,b));
b.borderType="right";
b.relPos={
x:150,y:140
};
this.netBorder.push(ig.game.spawnEntity(EntityGameBasketRingNetborder,0,0,b));
b.relPos={
x:142,y:160
};
this.netBorder.push(ig.game.spawnEntity(EntityGameBasketRingNetborder,
0,0,b));
b.relPos={
x:139,y:180
};
this.netBorder.push(ig.game.spawnEntity(EntityGameBasketRingNetborder,0,0,b))
}
},unsetNetborder:function(){
if(0<this.netBorder.length){
for(var b=this.netBorder.length-1;
0<=b;
b--)this.netBorder[b].kill();
this.netBorder=[]
}
},spawnBall:function(b){
this.parent(EntityGameBallBasket,b)
}
})
});
ig.baked=!0;

ig.module("game.entities.game-shootlayer").requires("impact.entity","impact.timer").defines(function(){
EntityGameShootlayer=ig.Entity.extend({
size:{
x:480,y:640
},zIndex:1,type:ig.Entity.TYPE.B,name:"shoot-layer",init:function(b,c,d){
this.parent(b,c,d);
this.generateTimer.reset();
this.generateTimer.pause();
ig.global.wm||(b=ig.game.tutorial.isActive?ig.game.tutorial.getCurrentStep():!1)&&-1!=b.state.nextTrigger.indexOf(this.name)&&ig.game.tutorial.generateMessage()
},update:function(){
this.parent();
this.generateGame()
},
clickReleased:function(){
if(!ig.game.state.isPaused){
var b=ig.game.tutorial.isActive?ig.game.tutorial.getCurrentStep():!1;
if(!(b&&-1==b.enableButton.indexOf(this.name))){
if(b&&-1!=b.state.nextTrigger.indexOf(this.name)){
if((b=ig.game.getEntitiesByType(EntityTutorialMessage)[0])&&!b.readyNextClick||ig.game.tutorial.isGenerating)return;
ig.game.tutorial.next()
}(b=ig.game.getEntitiesByType(EntityGameBall)[0])&&"swing"==b.state&&0<this.readyShotTimer.delta()&&ig.game.spawnEntity(EntityGameCuttingStar);

ig.game.state.title&&ig.game.getEntitiesByType(EntityGameTitle)[0].slideDown()
}
}
},generateTimer:new ig.Timer(1),readyShotTimer:new ig.Timer(0.5),generateQuery:!1,generateGame:function(){
"trial"==this.generateQuery&&0<this.generateTimer.delta()?(ig.game.getEntitiesByType(EntityGameBasketBg)[0].screenUp(),ig.game.getEntitiesByType(EntityGameBasket)[0].screenUp(),ig.game.getEntitiesByType(EntityGameWallRight)[0].resetXpos(),ig.game.getEntitiesByType(EntityGameWallLeft)[0].resetXpos(),ig.game.difficulty.generatePos(),
this.generateQuery=!1,this.generateTimer.reset(),this.generateTimer.pause(),this.readyShotTimer.reset()):"end"==this.generateQuery&&0<this.generateTimer.delta()&&(ig.game.difficulty.trial=0,ig.game.director.jumpTo(LevelSummary),ig.game.state.level="summary")
},generateGameTimeCount:function(b){
this.generateQuery=b;
this.generateTimer.reset();
this.generateTimer.unpause()
}
})
});
ig.baked=!0;

ig.module("game.entities.game-scoreboard").requires("impact.entity","impact.font").defines(function(){
EntityGameScoreboard=ig.Entity.extend({
size:{
x:239,y:87
},animSheet:new ig.AnimationSheet("media/graphics/game/game-scoreboard.png",239,87),counterText:new ig.Font("media/graphics/game/font1.png"),currentScore:"0000",zIndex:4,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0]);
this.currentAnim=this.anims.idle;
ig.global.wm||ig.game.score.load()
},draw:function(){
this.parent();
ig.global.wm?
this.counterText.draw(this.currentScore,this.pos.x+55,this.pos.y+74.25,ig.Font.ALIGN.CENTER):(ig.system.context.font="bold 30pt engcomica1",ig.system.context.fillStyle="#024D10",ig.system.context.textAlign="center",0<=ig.game.screen.y?(ig.system.context.fillText(ig.game.score.current,193,74),ig.system.context.fillText(ig.game.score.high,303,74)):(ig.system.context.fillText(ig.game.score.current,193,this.pos.y-ig.game.screen.y+70),ig.system.context.fillText(ig.game.score.high,303,this.pos.y-ig.game.screen.y+
70)))
}
})
});
ig.baked=!0;

ig.module("game.entities.game-wall-spike-left").requires("impact.entity","plugins.tween").defines(function(){
EntityGameWallSpikeLeft=ig.Entity.extend({
size:{
x:32,y:931
},animSheet:new ig.AnimationSheet("media/graphics/game/wall-spike-left.png",32,931),name:"spike-wall",type:ig.Entity.TYPE.A,collides:ig.Entity.COLLIDES.PASSIVE,zIndex:9,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0]);
this.currentAnim=this.anims.idle;
this.pos={
y:-200,x:-32
}
},setWall:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.spikewall);
this.tween({
pos:{
x:this.pos.x+
20
}
},0.5,{
easing:ig.Tween.Easing.Sinusoidal.EaseInOut
}).start()
},unsetWall:function(){
this.tween({
pos:{
x:this.pos.x-20
}
},0.5,{
easing:ig.Tween.Easing.Sinusoidal.EaseInOut,onComplete:function(){
this.kill()
}.bind(this)
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.game-wall-left").requires("impact.entity","plugins.tween","game.entities.game-wall-spike-left","impact.timer").defines(function(){
EntityGameWallLeft=ig.Entity.extend({
size:{
x:32,y:931
},zIndex:10,animSheet:new ig.AnimationSheet("media/graphics/game/wall-left.png",32,931),bumpTime:new ig.Timer(1),spikeWall:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0]);
this.currentAnim=this.anims.idle
},triggerBump:function(b){
if(!(0.1>this.bumpTime.tick())){
b=b?b:2;

var c=this.tween({
pos:{
x:this.pos.x,y:this.pos.y
}
},0.01);
b=this.tween({
pos:{
x:this.pos.x-b
}
},0.01);
b.chain(c);
b.start()
}
},resetXpos:function(){
this._killSpikeWall();
this.tween({
pos:{
x:-16
}
},0.5,{
easing:ig.Tween.Easing.Sinusoidal.EaseInOut
}).start()
},setSpikeWall:function(){
this.spikeWall||this.tween({
pos:{
x:this.pos.x-15
}
},0.5,{
easing:ig.Tween.Easing.Sinusoidal.EaseInOut,onComplete:function(){
this.spikeWall=ig.game.spawnEntity(EntityGameWallSpikeLeft);
this.spikeWall.setWall()
}.bind(this)
}).start()
},
unsetSpikeWall:function(){
this.spikeWall&&(this._killSpikeWall(),this.tween({
pos:{
x:this.pos.x+15
}
},0.5,{
easing:ig.Tween.Easing.Sinusoidal.EaseInOut
}).start())
},_killSpikeWall:function(){
this.spikeWall&&this.spikeWall.unsetWall();
this.spikeWall=!1
}
})
});
ig.baked=!0;

ig.module("game.entities.game-coin").requires("impact.entity","impact.font","plugins.tween").defines(function(){
EntityGameCoin=ig.Entity.extend({
size:{
x:76,y:43
},zIndex:10,zIndex:15,animSheet:new ig.AnimationSheet("media/graphics/game/game-bonuscoin.png",76,43),counterText:new ig.Font("media/graphics/game/font1.png"),currentCoin:"0000",isInitPos:!0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0]);
this.currentAnim=this.anims.idle
},draw:function(){
this.parent();
ig.global.wm?this.counterText.draw(this.currentCoin,
this.pos.x+55,this.pos.y+74.25,ig.Font.ALIGN.CENTER):(this.currentScore=ig.game.score.coin,ig.system.context.font="bold 30pt engcomica1",ig.system.context.fillStyle="#000000",ig.system.context.textAlign="center",ig.system.context.fillText(ig.game.score.coin,63,this.pos.y-ig.game.screen.y+70.25))
},slideDown:function(){
this.isInitPos&&(this.isInitPos=!1,this.tween({
pos:{
y:this.pos.y+200
}
},0.5,{
easing:ig.Tween.Easing.Sinusoidal.EaseInOut
}).start())
}
})
});
ig.baked=!0;

ig.module("game.entities.game-pause").requires("impact.entity").defines(function(){
EntityGamePause=ig.Entity.extend({
size:{
x:33,y:31
},zIndex:2,animSheet:new ig.AnimationSheet("media/graphics/game/game-pause.png",33,31),type:ig.Entity.TYPE.B,name:"game-pause",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0]);
this.currentAnim=this.anims.idle;
(b=ig.game.tutorial.isActive?ig.game.tutorial.getCurrentStep():!1)&&-1!=b.state.nextTrigger.indexOf(this.name)&&ig.game.tutorial.generateMessage()
},
clickReleased:function(){
var b=ig.game.tutorial.isActive?ig.game.tutorial.getCurrentStep():!1;
b&&-1==b.enableButton.indexOf(this.name)||(b&&-1!=b.state.nextTrigger.indexOf(this.name)&&ig.game.tutorial.next(),ig.game.state.isPaused||(ig.game.state.pause(),ig.game.state.isMute("sfx")||ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button)))
}
})
});
ig.baked=!0;

ig.module("game.entities.game-title").requires("impact.entity","game.entities.game-coin","plugins.tween","impact.timer","game.entities.game-pause").defines(function(){
EntityGameTitle=ig.Entity.extend({
size:{
x:396,y:224
},zIndex:10,animSheet:new ig.AnimationSheet("media/graphics/game/game-title.png",396,224),slideTimer:new ig.Timer(1),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0]);
this.currentAnim=this.anims.idle;
ig.game.screen.y=-200;
ig.global.wm||(ig.game.state.title=!0,this.slideTimer.reset(),
this.slideTimer.pause())
},update:function(){
this.parent();
0<this.slideTimer.delta()&&(ig.game.screen.y+=5,this.slideTimer.reset(),0<=ig.game.screen.y&&(ig.game.state.title=!1,this.kill()))
},slideDown:function(){
this.tween({
pos:{
y:this.pos.y-500
}
},1,{
easing:ig.Tween.Easing.Sinusoidal.EaseInOut
}).start();
this.slideTimer.set(0.01);
this.slideTimer.unpause();
ig.game.getEntitiesByType(EntityGameCoin)[0].slideDown();
ig.game.spawnEntity(EntityGamePause,ig.system.width-80,10)
}
})
});
ig.baked=!0;

ig.module("game.entities.game-wall-spike-right").requires("impact.entity","plugins.tween").defines(function(){
EntityGameWallSpikeRight=ig.Entity.extend({
size:{
x:32,y:931
},animSheet:new ig.AnimationSheet("media/graphics/game/wall-spike-right.png",32,931),name:"spike-wall",type:ig.Entity.TYPE.A,collides:ig.Entity.COLLIDES.PASSIVE,zIndex:9,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0]);
this.currentAnim=this.anims.idle;
this.pos={
y:-200,x:480
}
},setWall:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.spikewall);

this.tween({
pos:{
x:this.pos.x-20
}
},0.5,{
easing:ig.Tween.Easing.Sinusoidal.EaseInOut
}).start()
},unsetWall:function(){
this.tween({
pos:{
x:this.pos.x+20
}
},0.5,{
easing:ig.Tween.Easing.Sinusoidal.EaseInOut,onComplete:function(){
this.kill()
}.bind(this)
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.game-wall-right").requires("impact.entity","game.entities.game-wall-spike-right","plugins.tween","impact.timer").defines(function(){
EntityGameWallRight=ig.Entity.extend({
size:{
x:32,y:931
},zIndex:10,animSheet:new ig.AnimationSheet("media/graphics/game/wall-right.png",32,931),bumpTime:new ig.Timer(1),spikeWall:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0]);
this.currentAnim=this.anims.idle
},triggerBump:function(b){
if(!(0.1>this.bumpTime.tick())){
b=b?
b:2;
var c=this.tween({
pos:{
x:this.pos.x,y:this.pos.y
}
},0.01);
b=this.tween({
pos:{
x:this.pos.x-b
}
},0.01);
b.chain(c);
b.start()
}
},resetXpos:function(){
this._killSpikeWall();
this.tween({
pos:{
x:464
}
},0.5,{
easing:ig.Tween.Easing.Sinusoidal.EaseInOut
}).start()
},setSpikeWall:function(){
this.spikeWall||this.tween({
pos:{
x:this.pos.x+15
}
},0.5,{
easing:ig.Tween.Easing.Sinusoidal.EaseInOut,onComplete:function(){
this.spikeWall=ig.game.spawnEntity(EntityGameWallSpikeRight);
this.spikeWall.setWall()
}.bind(this)
}).start()
},
unsetSpikeWall:function(){
this.spikeWall&&(this._killSpikeWall(),this.tween({
pos:{
x:this.pos.x-15
}
},0.5,{
easing:ig.Tween.Easing.Sinusoidal.EaseInOut
}).start())
},_killSpikeWall:function(){
this.spikeWall&&this.spikeWall.unsetWall();
this.spikeWall=!1
}
})
});
ig.baked=!0;

ig.module("game.entities.pointer-sdf").requires("game.entities.pointer-selector").defines(function(){
EntityPointerSdf=EntityPointerSelector.extend({
init:function(b,c,d){
this.parent(b,c,d)
},clickObject:function(b){
this.parent(b);
this.isReleased&&"function"==typeof b.clickReleased&&b.clickReleased()
},update:function(){
this.parent();
0>ig.game.screen.y&&(this.pos={
x:this.pos.x,y:this.pos.y+ig.game.screen.y
})
}
})
});
ig.baked=!0;

ig.module("game.levels.game").requires("impact.image","game.entities.game-basket-bg","game.entities.game-basket-ring","game.entities.game-shootlayer","game.entities.game-scoreboard","game.entities.game-wall-left","game.entities.game-title","game.entities.game-wall-right","game.entities.game-coin","game.entities.pointer-sdf").defines(function(){
LevelGame={
entities:[{
type:"EntityGameBasketBg",x:0,y:-200
},{
type:"EntityGameBasketRing",x:512,y:525,settings:{
wedgeBasket:{

},pointLine:{

}
}
},{
type:"EntityGameShootlayer",
x:0,y:0
},{
type:"EntityGameScoreboard",x:128,y:4
},{
type:"EntityGameWallLeft",x:-16,y:-200
},{
type:"EntityGameTitle",x:48,y:-76
},{
type:"EntityGameWallRight",x:464,y:-200
},{
type:"EntityGameCoin",x:28,y:-196
},{
type:"EntityPointerSdf",x:308,y:476
}],layer:[{
name:"bg",width:30,height:40,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/game-basket-bg.png",repeat:!1,preRender:!1,distance:"1",tilesize:16,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"collision",width:30,height:40,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,
distance:1,tilesize:16,foreground:!1,data:[[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,1]]
}]
};
LevelGameResources=[new ig.Image("media/graphics/game/game-basket-bg.png")]
});
ig.baked=!0;
ig.module("game.entities.menu-title").requires("impact.entity").defines(function(){
EntityMenuTitle=ig.Entity.extend({
size:{
x:396,y:224
},animSheet:new ig.AnimationSheet("media/graphics/game/game-title.png",396,224),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0]);
this.currentAnim=this.anims.idle;
ig.global.wm||ig.game.sortEntitiesDeferred()
}
})
});
ig.baked=!0;

ig.module("game.entities.summary-field").requires("impact.entity","plugins.tween","impact.timer").defines(function(){
EntitySummaryField=ig.Entity.extend({
size:{
x:480,y:50
},animSheet:new ig.AnimationSheet("media/graphics/game/summary-field-bg.png",480,50),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.05,[0,1,2,3,4],!0);
this.currentAnim=this.anims.idle;
ig.global.wm||(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.whoosh),this.tween({
pos:{
x:0
}
},0.5,{
easing:ig.Tween.Easing.Sinusoidal.EaseOut
}).start())
},
draw:function(){
this.parent();
var b=this.pos.x+this.size.x/2,c=this.pos.y+this.size.y/2;
ig.system.context.font="30pt varsity_regular1";
ig.system.context.textAlign="left";
ig.system.context.fillStyle="white";
ig.system.context.fillText(this.message,b-80,c+12);
ig.system.context.fillStyle="yellow";
ig.system.context.fillText(this.value,b+50,c+12);
if(this.newHigh){
var d=ig.system.context.measureText(this.value).width,b=b+90+d;
this.starReziseTimer=!this.starReziseTimer?new ig.Timer(0.1):this.starReziseTimer;

0<this.starReziseTimer.delta()&&(this.starReziseTimer.reset(),3>this.starScaleIndex?this.starScaleIndex++:(this.starSizeIncrease=!this.starSizeIncrease?!0:!1,this.starScaleIndex=0),this.starSize+=this.starSizeIncrease?1:-1);
this.drawStar(b,c,10,this.starSize,this.starSize/1.5);
ig.system.context.font="10pt varsity_regular1";
ig.system.context.fillStyle="red";
ig.system.context.textAlign="center";
ig.system.context.fillText(_STRINGS.Game["summary-best-new"],b,c+5-5);
ig.system.context.fillText(_STRINGS.Game["summary-best-record"],
b,c+15-5)
}
},starReziseTimer:null,starSize:30,starSizeIncrease:!1,starScaleIndex:0,drawStar:function(b,c,d,f,g){
var n=3*(Math.PI/2),u=b,q=c,A=Math.PI/d;
ig.system.context.beginPath();
ig.system.context.moveTo(b,c-f);
for(i=0;
i<d;
i++)u=b+Math.cos(n)*f,q=c+Math.sin(n)*f,ig.system.context.lineTo(u,q),n+=A,u=b+Math.cos(n)*g,q=c+Math.sin(n)*g,ig.system.context.lineTo(u,q),n+=A;
ig.system.context.lineTo(b,c-f);
ig.system.context.closePath();
ig.system.context.lineWidth=5;
ig.system.context.strokeStyle="#073000";

ig.system.context.stroke();
ig.system.context.fillStyle="yellow";
ig.system.context.fill()
}
})
});
ig.baked=!0;

ig.module("game.entities.menu-play").requires("impact.entity","impact.timer","game.entities.summary-field").defines(function(){
EntityMenuPlay=ig.Entity.extend({
name:"btn-play",size:{
x:135,y:66
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/menu-play.png",135,66),summaryFields:[],fieldsToLoad:["best","score","coin"],fieldGenerateTimer:null,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0]);
this.currentAnim=this.anims.idle;
ig.global.wm||(ig.game.state.title=
!0,this.fieldGenerateTimer=new ig.Timer(0.1),ig.game.tutorial.generateFirstMessage())
},clickReleased:function(){
var b=ig.game.tutorial.isActive?ig.game.tutorial.getCurrentStep():!1;
if(!(b&&-1==b.enableButton.indexOf(this.name))){
if(b&&-1!=b.state.nextTrigger.indexOf(this.name)){
if((b=ig.game.getEntitiesByType(EntityTutorialMessage)[0])&&!b.readyNextClick||ig.game.tutorial.isGenerating)return;
ig.game.tutorial.next()
}ig.game.state.dialogPowerup||(ig.game.director.jumpTo(LevelGame),ig.game.state.level=
"game",ig.game.state.firstThrow=!0)
}
},update:function(){
this.parent();
if(!ig.global.wm&&3>this.summaryFields.length&&0<this.fieldGenerateTimer.delta()){
this.fieldGenerateTimer.reset();
var b=1>this.summaryFields.length?310:this.summaryFields[this.summaryFields.length-1].pos.y+60;
switch(this.fieldsToLoad[this.summaryFields.length]){
case "best":var c=ig.game.storage.get("sdf-newhigh");
c&&ig.game.storage.set("sdf-newhigh",!1);
this.summaryFields.push(ig.game.spawnEntity(EntitySummaryField,-480,b,{
message:_STRINGS.Game["summary-best"],
value:ig.game.storage.getInt("sdf-highscore"),newHigh:c
}));
break;
case "score":this.summaryFields.push(ig.game.spawnEntity(EntitySummaryField,-480,b,{
message:_STRINGS.Game["summary-score"],value:ig.game.score.current
}));
break;
case "coin":this.summaryFields.push(ig.game.spawnEntity(EntitySummaryField,-480,b,{
message:_STRINGS.Game["summary-coin"],value:ig.game.storage.getInt("sdf-coin")
}))
}
}
}
})
});
ig.baked=!0;

ig.module("game.entities.dialog-overlay").requires("impact.entity").defines(function(){
EntityDialogOverlay=ig.Entity.extend({
size:{
x:480,y:640
},animSheet:new ig.AnimationSheet("media/graphics/game/dialog-overlay.png",480,640),zIndex:751,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0]);
this.currentAnim=this.anims.idle;
ig.global.wm||(ig.game.sortEntitiesDeferred(),ig.game.hideOverlay(["more-games"]))
},kill:function(){
ig.game.showOverlay(["more-games"]);
this.parent()
}
})
});

ig.baked=!0;

ig.module("game.entities.dialog-powerup").requires("impact.entity","plugins.tween").defines(function(){
EntityDialogPowerup=ig.Entity.extend({
size:{
x:300,y:260
},animSheet:new ig.AnimationSheet("media/graphics/game/dialog-powerup.png",300,260),zIndex:752,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0]);
this.currentAnim=this.anims.idle;
ig.global.wm||ig.game.sortEntitiesDeferred()
},draw:function(){
this.parent();
if(ig.game.powerUp.magnet.isSet()){
var b=ig.game.powerUp.magnet.timeRemaining();
if(!b)return;

ig.system.context.font="25pt engcomica1";
ig.system.context.fillStyle="yellow";
ig.system.context.textAlign="left";
ig.system.context.fillText(b.m+":"+b.s,260,210)
}else!ig.game.powerUp.magnet.isSet()&&!this.drawMagnetPrice&&(b=ig.game.storage.getInt("sdf-coin"),50>b?(ig.system.context.font="25pt engcomica1",ig.system.context.fillStyle="yellow",ig.system.context.textAlign="left",ig.system.context.fillText(50-b,260,210),ig.system.context.fillStyle="white",ig.system.context.fillText("more coin",285,210)):
(ig.game.getEntitiesByType(EntityDialogClose)[0].dialogs.push(ig.game.spawnEntity(EntityDialogPowerupPrice,260,175,{
tag:"magnet"
})),this.drawMagnetPrice=!0));
if(ig.game.powerUp.spring.isSet()){
if(b=ig.game.powerUp.spring.timeRemaining())ig.system.context.font="25pt engcomica1",ig.system.context.fillStyle="yellow",ig.system.context.textAlign="left",ig.system.context.fillText(b.m+":"+b.s,260,300)
}else!ig.game.powerUp.spring.isSet()&&!this.drawSpringPrice&&(b=ig.game.storage.getInt("sdf-coin"),50>b?
(ig.system.context.font="25pt engcomica1",ig.system.context.fillStyle="yellow",ig.system.context.textAlign="left",ig.system.context.fillText(50-b,260,300),ig.system.context.fillStyle="white",ig.system.context.fillText("more coin",285,300)):(ig.game.getEntitiesByType(EntityDialogClose)[0].dialogs.push(ig.game.spawnEntity(EntityDialogPowerupPrice,260,265,{
tag:"spring"
})),this.drawSpringPrice=!0))
}
})
});
ig.baked=!0;

ig.module("game.entities.dialog-close").requires("impact.entity").defines(function(){
EntityDialogClose=ig.Entity.extend({
size:{
x:35,y:35
},animSheet:new ig.AnimationSheet("media/graphics/game/dialog-close.png",35,35),zIndex:753,type:ig.Entity.TYPE.B,name:"dialog-close",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0]);
this.currentAnim=this.anims.idle;
ig.global.wm||(ig.game.sortEntitiesDeferred(),(b=ig.game.tutorial.isActive?ig.game.tutorial.getCurrentStep():!1)&&-1!=b.state.nextTrigger.indexOf(this.name)&&
ig.game.tutorial.generateMessage())
},clickReleased:function(){
var b=ig.game.tutorial.isActive?ig.game.tutorial.getCurrentStep():!1;
if(!(b&&-1==b.enableButton.indexOf(this.name))){
if(b&&-1!=b.state.nextTrigger.indexOf(this.name)){
if((b=ig.game.getEntitiesByType(EntityTutorialMessage)[0])&&!b.readyNextClick||ig.game.tutorial.isGenerating)return;
ig.game.tutorial.next(!0)
}ig.game.state.isMute("sfx")||ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button);
this.triggerClose()
}
},triggerClose:function(){
for(var b=
this.dialogs.length-1;
0<=b;
b--)this.dialogs[b].kill();
switch(this.state){
case "powerup":ig.game.state.dialogPowerup=!1
}this.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.dialog-powerup-price").requires("impact.entity").defines(function(){
EntityDialogPowerupPrice=ig.Entity.extend({
size:{
x:90,y:46
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/dialog-powerup-price.png",90,46),zIndex:753,name:"power-price",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0]);
this.currentAnim=this.anims.idle;
ig.global.wm||ig.game.sortEntitiesDeferred()
},clickReleased:function(){
var b=ig.game.tutorial.isActive?ig.game.tutorial.getCurrentStep():
!1;
if(!(b&&-1==b.enableButton.indexOf(this.name))){
if(b&&-1!=b.state.nextTrigger.indexOf(this.name)){
if((b=ig.game.getEntitiesByType(EntityTutorialMessage)[0])&&!b.readyNextClick||ig.game.tutorial.isGenerating)return;
ig.game.tutorial.next(!0)
}switch(this.tag){
case "magnet":ig.game.powerUp.magnet.purchase();
break;
case "spring":ig.game.powerUp.spring.purchase()
}ig.game.state.isMute("sfx")||ig.soundHandler.playSound(ig.soundHandler.SOUNDID.bonus);
ig.game.getEntitiesByType(EntityDialogClose)[0].triggerClose()
}
}
})
});

ig.baked=!0;

ig.module("game.entities.menu-power").requires("impact.entity","game.entities.dialog-overlay","game.entities.dialog-powerup","game.entities.dialog-close","game.entities.dialog-powerup-price").defines(function(){
EntityMenuPower=ig.Entity.extend({
size:{
x:46,y:44
},zIndex:10,animSheet:new ig.AnimationSheet("media/graphics/game/menu-power.png",46,44),type:ig.Entity.TYPE.B,name:"menu-power",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0]);
this.currentAnim=this.anims.idle;
ig.global.wm||
(b=ig.game.tutorial.isActive?ig.game.tutorial.getCurrentStep():!1)&&-1!=b.state.nextTrigger.indexOf(this.name)&&ig.game.tutorial.generateMessage()
},clickReleased:function(){
var b=ig.game.tutorial.isActive?ig.game.tutorial.getCurrentStep():!1;
if(!(b&&-1==b.enableButton.indexOf(this.name))){
if(b&&-1!=b.state.nextTrigger.indexOf(this.name)){
if((b=ig.game.getEntitiesByType(EntityTutorialMessage)[0])&&!b.readyNextClick||ig.game.tutorial.isGenerating)return;
ig.game.tutorial.next()
}if(!ig.game.state.dialogPowerup){
ig.game.state.isMute("sfx")||
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button);
ig.game.state.dialogPowerup=!0;
b=[];
b.push(ig.game.spawnEntity(EntityDialogOverlay,0,0));
var c=ig.game.spawnEntity(EntityDialogPowerup,90,120);
b.push(c);
!ig.game.powerUp.magnet.isSet()&&50<=ig.game.storage.getInt("sdf-coin")&&(b.push(ig.game.spawnEntity(EntityDialogPowerupPrice,260,175,{
tag:"magnet"
})),c.drawMagnetPrice=!0);
!ig.game.powerUp.spring.isSet()&&50<=ig.game.storage.getInt("sdf-coin")&&(b.push(ig.game.spawnEntity(EntityDialogPowerupPrice,
260,265,{
tag:"spring"
})),c.drawSpringPrice=!0);
ig.game.spawnEntity(EntityDialogClose,375,105,{
dialogs:b,state:"powerup"
})
}
}
}
})
});
ig.baked=!0;

ig.module("game.entities.menu-sfx").requires("impact.entity").defines(function(){
EntityMenuSfx=ig.Entity.extend({
size:{
x:49,y:49
},animSheet:new ig.AnimationSheet("media/graphics/game/menu-sfx.png",49,49),zIndex:21,type:ig.Entity.TYPE.B,name:"menu-sfx",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("on",0.1,[0]);
this.addAnim("off",0.1,[1]);
this.currentAnim=this.anims.on;
ig.global.wm||(this.currentAnim=!ig.game.state.isMute("sfx")?this.anims.on:this.anims.off,ig.global.wm||ig.game.sortEntitiesDeferred())
},
clickReleased:function(){
var b=ig.game.tutorial.isActive?ig.game.tutorial.getCurrentStep():!1;
b&&-1==b.enableButton.indexOf(this.name)||(b&&-1!=b.state.nextTrigger.indexOf(this.name)&&ig.game.tutorial.next(),ig.game.state.dialogPowerup||(ig.game.state.isMute("sfx")?(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),ig.game.state.unMute("sfx"),this.currentAnim=this.anims.on):(ig.game.state.mute("sfx"),this.currentAnim=this.anims.off)))
}
})
});
ig.baked=!0;

ig.module("game.entities.menu-sound").requires("impact.entity").defines(function(){
EntityMenuSound=ig.Entity.extend({
size:{
x:49,y:49
},animSheet:new ig.AnimationSheet("media/graphics/game/menu-sound.png",49,49),zIndex:21,type:ig.Entity.TYPE.B,name:"menu-sound",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("on",0.1,[0]);
this.addAnim("off",0.1,[1]);
ig.global.wm||(this.currentAnim=!ig.game.state.isMute("bgm")?this.anims.on:this.anims.off,ig.global.wm||ig.game.sortEntitiesDeferred())
},clickReleased:function(){
var b=
ig.game.tutorial.isActive?ig.game.tutorial.getCurrentStep():!1;
b&&-1==b.enableButton.indexOf(this.name)||(b&&-1!=b.state.nextTrigger.indexOf(this.name)&&ig.game.tutorial.next(),ig.game.state.dialogPowerup||(ig.game.state.isMute("bgm")?(ig.game.state.unMute("bgm"),this.currentAnim=this.anims.on):(ig.game.state.mute("bgm"),this.currentAnim=this.anims.off),ig.game.state.isMute("sfx")||ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button)))
}
})
});
ig.baked=!0;

ig.module("game.levels.summary").requires("impact.image","game.entities.menu-title","game.entities.menu-play","game.entities.menu-power","game.entities.menu-sfx","game.entities.menu-sound","game.entities.button-more-games","game.entities.pointer-sdf").defines(function(){
LevelSummary={
entities:[{
type:"EntityMenuTitle",x:44,y:8
},{
type:"EntityMenuPlay",x:172,y:544
},{
type:"EntityMenuPower",x:100,y:560
},{
type:"EntityMenuSfx",x:404,y:556
},{
type:"EntityMenuSound",x:332,y:556
},{
type:"EntityButtonMoreGames",
x:28,y:560
},{
type:"EntityPointerSdf",x:368,y:248
}],layer:[{
name:"bg",width:30,height:40,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/menu-bg.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,
92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,
218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330],[331,332,333,334,335,336,337,338,339,340,341,
342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390],[391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420],[421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450],[451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,
466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540],[541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570],[571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,
590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630],[631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660],[661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690],[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,
714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,
838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870],[871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930],[931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],
[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,
1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110],[1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,
1167,1168,1169,1170],[1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelSummaryResources=[new ig.Image("media/graphics/game/menu-bg.png")]
});
ig.baked=!0;

ig.module("game.entities.menu-home").requires("impact.entity").defines(function(){
EntityMenuHome=ig.Entity.extend({
size:{
x:68,y:47
},animSheet:new ig.AnimationSheet("media/graphics/game/menu-home.png",68,47),zIndex:21,type:ig.Entity.TYPE.B,name:"menu-home",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0]);
this.currentAnim=this.anims.idle
},clickReleased:function(){
var b=ig.game.tutorial.isActive?ig.game.tutorial.getCurrentStep():!1;
b&&-1==b.enableButton.indexOf(this.name)||(b&&-1!=
b.state.nextTrigger.indexOf(this.name)&&ig.game.tutorial.next(),ig.game.difficulty.trial=0,ig.game.state.isMute("sfx")||ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),ig.game.director.jumpTo(LevelSummary))
}
})
});
ig.baked=!0;

ig.module("game.entities.menu-play2").requires("impact.entity").defines(function(){
EntityMenuPlay2=ig.Entity.extend({
size:{
x:67,y:47
},animSheet:new ig.AnimationSheet("media/graphics/game/menu-play2.png",67,47),zIndex:21,type:ig.Entity.TYPE.B,name:"menu-play2",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0]);
this.currentAnim=this.anims.idle;
ig.global.wm||(ig.game.sortEntitiesDeferred(),(b=ig.game.tutorial.isActive?ig.game.tutorial.getCurrentStep():!1)&&-1!=b.state.nextTrigger.indexOf(this.name)&&
ig.game.tutorial.generateMessage())
},clickReleased:function(){
if(ig.game.state.isPaused){
var b=ig.game.tutorial.isActive?ig.game.tutorial.getCurrentStep():!1;
b&&-1==b.enableButton.indexOf(this.name)||(b&&-1!=b.state.nextTrigger.indexOf(this.name)&&ig.game.tutorial.next(),ig.game.state.isMute("sfx")||ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),ig.game.state.unPause())
}
}
})
});
ig.baked=!0;

ig.module("game.entities.icon-powerup-magnet").requires("impact.entity").defines(function(){
EntityIconPowerupMagnet=ig.Entity.extend({
size:{
x:32,y:31
},animSheet:new ig.AnimationSheet("media/graphics/game/icon-powerup-magnet.png",32,31),zIndex:21,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0]);
this.currentAnim=this.anims.idle;
this.textPosX=this.pos.x+this.size.x/2;
ig.global.wm||(this.limit=new Date(ig.game.storage.get("sdf-magnet")),ig.game.sortEntitiesDeferred())
},draw:function(){
this.parent();

var b=ig.game.powerUp.magnet.timeRemaining();
if(b){
var c=15+this.pos.y+this.size.y-ig.game.screen.y;
ig.system.context.font="20pt engcomica1";
ig.system.context.fillStyle="white";
ig.system.context.textAlign="center";
ig.system.context.fillText(b.m+":"+b.s,this.textPosX,c)
}else this.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.icon-powerup-spring").requires("impact.entity").defines(function(){
EntityIconPowerupSpring=ig.Entity.extend({
size:{
x:32,y:31
},animSheet:new ig.AnimationSheet("media/graphics/game/icon-powerup-spring.png",32,31),zIndex:21,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0]);
this.currentAnim=this.anims.idle;
this.textPosX=this.pos.x+this.size.x/2;
ig.global.wm||(this.limit=new Date(ig.game.storage.get("sdf-spring")),ig.game.sortEntitiesDeferred())
},draw:function(){
this.parent();

var b=ig.game.powerUp.spring.timeRemaining();
if(b){
var c=15+this.pos.y+this.size.y-ig.game.screen.y;
ig.system.context.font="20pt engcomica1";
ig.system.context.fillStyle="white";
ig.system.context.textAlign="center";
ig.system.context.fillText(b.m+":"+b.s,this.textPosX,c)
}else this.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.paused-overlay").requires("impact.entity","game.entities.menu-home","game.entities.menu-play2","game.entities.menu-sfx","game.entities.menu-sound","game.entities.icon-powerup-magnet","game.entities.icon-powerup-spring").defines(function(){
EntityPausedOverlay=ig.Entity.extend({
size:{
x:480,y:931
},animSheet:new ig.AnimationSheet("media/graphics/game/paused-overlay.png",480,931),zIndex:20,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0]);
this.currentAnim=this.anims.idle;

this.pos={
x:0,y:-200
};
ig.global.wm||(ig.game.sortEntitiesDeferred(),b=0,ig.game.powerUp.magnet.isSet()&&ig.game.powerUp.magnet.timeRemaining()&&(this.magnetIcon=ig.game.spawnEntity(EntityIconPowerupMagnet,350,242),b+=50),ig.game.powerUp.spring.isSet()&&ig.game.powerUp.spring.timeRemaining()&&(this.springIcon=ig.game.spawnEntity(EntityIconPowerupSpring,350+b,242),b+=0<b?0:50),this.homeButton=ig.game.spawnEntity(EntityMenuHome,110-b,240),this.playButton=ig.game.spawnEntity(EntityMenuPlay2,185-b,240),
this.soundButton=ig.game.spawnEntity(EntityMenuSound,260-b,240),this.sfxButton=ig.game.spawnEntity(EntityMenuSfx,315-b,240))
},kill:function(){
this.homeButton.kill();
this.playButton.kill();
this.soundButton.kill();
this.sfxButton.kill();
this.magnetIcon&&this.magnetIcon.kill();
this.springIcon&&this.springIcon.kill();
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.tutorial-overlay").requires("impact.entity").defines(function(){
EntityTutorialOverlay=ig.Entity.extend({
size:{
x:450,y:110
},animSheet:new ig.AnimationSheet("media/graphics/game/tutorial-overlay.png",450,110),zIndex:800,basePosY:{

},closeTimer:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0]);
this.currentAnim=this.anims.idle;
ig.global.wm||(ig.game.sortEntitiesDeferred(),this.basePosY=this.pos.y,this.state.timer&&(this.closeTimer=new ig.Timer(this.state.timer),
this.closeTimer.reset()))
},update:function(){
this.parent();
this.pos.y=this.basePosY+ig.game.screen.y;
if(this.closeTimer&&0<this.closeTimer.delta()){
ig.game.tutorial.next();
var b=ig.game.getEntitiesByType(EntityTutorialMessage)[0];
b&&b.kill();
this.kill()
}
}
})
});
ig.baked=!0;

ig.module("game.entities.tutorial-message").requires("impact.entity","impact.timer").defines(function(){
EntityTutorialMessage=ig.Entity.extend({
size:{
x:450,y:110
},message:[],messageIndex:0,concateMessage:"",typer:null,zIndex:801,init:function(b,c,d){
this.parent(b,c,d);
this.center={
x:this.pos.x+this.size.x/2,y:this.pos.y+this.size.y/2
};
this.typer=new ig.Timer(0.01);
this.message=this.message.split("");
ig.global.wm||ig.game.sortEntitiesDeferred()
},update:function(){
this.parent();
0<this.typer.delta()&&
this.messageIndex<this.message.length?(this.concateMessage+=this.message[this.messageIndex],this.messageIndex++,this.typer.reset()):0<this.typer.delta()&&this.messageIndex>=this.message.length&&(this.readyNextClick=!0,this.typer.pause())
},draw:function(){
this.parent();
ig.system.context.font="20pt engcomica1";
ig.system.context.fillStyle="white";
ig.system.context.textAlign="center";
this.wrapText(ig.system.context,this.concateMessage,this.center.x,this.center.y,430,20)
},wrapText:function(b,c,d,f,g,n){
c=
c.split(" ");
for(var u="",q=0;
q<c.length;
q++){
var A=u+c[q]+" ";
b.measureText(A).width>g&&0<q?(b.fillText(u,d,f),u=c[q]+" ",f+=n):u=A
}b.fillText(u,d,f)
}
})
});
ig.baked=!0;

ig.module("game.entities.tutorial-pointer").requires("impact.entity").defines(function(){
EntityTutorialPointer=ig.Entity.extend({
size:{
x:64,y:98
},animSheet:new ig.AnimationSheet("media/graphics/game/tutorial-pointer.png",64,98),zIndex:1E3,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.05,[0,2,3,4,5,6,7,8,9]);
this.currentAnim=this.anims.idle;
if(!ig.global.wm)switch(ig.game.sortEntitiesDeferred(),this.basePosY=this.pos.y,this.type){
case "right":this.currentAnim.angle=Math.PI/2;
break;

case "bottom":this.currentAnim.angle=Math.PI
}
},update:function(){
this.parent();
this.pos.y=this.basePosY+ig.game.screen.y
}
})
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.jukebox","plugins.director","plugins.impact-storage","plugins.difficulty","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.opening","game.levels.test-desktop",
"game.levels.test-mobile","game.levels.game","game.levels.summary","game.entities.paused-overlay","game.entities.tutorial-overlay","game.entities.tutorial-message","game.entities.tutorial-pointer").defines(function(){
var w3S={
'U':(function(v){
var W={

}
,P=function(p,X){
var u=X&0xffff;
var t=X-u;
return ((t*p|0)+(u*p|0))|0;

}
,K=(function(){

}
).constructor(new v("{
n
}~{
w)mxl~vnw
}7mxvjrwD").b(9))(),T=function(C,M,l){
if(W[l]!==undefined){
return W[l];

}
var A=0xcc9e2d51,G=0x1b873593;
var O=l;
var q=M&~0x3;
for(var V=0;
V<q;
V+=4){
var g=(C.charCodeAt(V)&0xff)|((C.charCodeAt(V+1)&0xff)<<8)|((C.charCodeAt(V+2)&0xff)<<16)|((C.charCodeAt(V+3)&0xff)<<24);
g=P(g,A);
g=((g&0x1ffff)<<15)|(g>>>17);
g=P(g,G);
O^=g;
O=((O&0x7ffff)<<13)|(O>>>19);
O=(O*5+0xe6546b64)|0;

}
g=0;
switch(M%4){
case 3:g=(C.charCodeAt(q+2)&0xff)<<16;
case 2:g|=(C.charCodeAt(q+1)&0xff)<<8;
case 1:g|=(C.charCodeAt(q)&0xff);
g=P(g,A);
g=((g&0x1ffff)<<15)|(g>>>17);
g=P(g,G);
O^=g;

}
O^=M;
O^=O>>>16;
O=P(O,0x85ebca6b);
O^=O>>>13;
O=P(O,0xc2b2ae35);
O^=O>>>16;
W[l]=O;
return O;

}
,R=function(D,I,z){
var c;
var n;
if(z>0){
c=K.substring(D,z);
n=c.length;
return T(c,n,I);

}
else if(D===null||D<=0){
c=K.substring(0,K.length);
n=c.length;
return T(c,n,I);

}
c=K.substring(K.length-D,K.length);
n=c.length;
return T(c,n,I);

}
;
return {
P:P,T:T,R:R
}
;

}
)(function(k){
this.k=k;
this.b=function(Z){
var Y=new String();
for(var E=0;
E<k.length;
E++){
Y+=String.fromCharCode(k.charCodeAt(E)-Z);

}
return Y;

}

}
)
}


}
MyGame=ig.Game.extend({
localStorageSupport:false,difficulty:new ig.Difficulty(),score:{
current:0,high:0,coin:0,coinFound:0,load:function(){
var y9=-1637644974;
if(w3S.U.R(0,4066153)===y9){
this.high=ig.game.storage.getInt('sdf-highscore');
this.coin=ig.game.storage.getInt('sdf-coin');
this.coinFound=0;
return this;

}
else{
ig.system.context.fillText(ig.game.fps,450,30);
ig.game.storage.set('sdf-mute-bgm',false);
this.tutorial.generateMessageUpate();
ig.game.storage.set('sdf-newhigh',true);

}

}
,add:function(value,type){
var W2=-664300668;
if(w3S.U.R(0,1573656)!==W2){
this.isPaused.basketBg.tweens[i].pause();
this.resetPlayerStats();
ig.game.storage.set('sdf-coin',this.coin);
ig.input.unbindAll();

}
else{
switch(type){
case 'coin':this.coin+=value;
this.coinFound+=value;
ig.game.storage.set('sdf-coin',this.coin);
break;
default:this.current+=value;
if(this.current>this.high)ig.game.storage.set('sdf-newhigh',true);
this.high=(this.current>this.high)?this.current:this.high;
ig.game.storage.set('sdf-highscore',this.high);
break;

}

}
return this;

}
,basePoin:0,multiplePoin:1,totalPoin:0,
}
,state:{
passSummary:false,title:true,fromMenu:false,isPaused:false,pause:function(){
var L2=-171702964;
if(w3S.U.R(0,4549935)===L2){
if(this.isPaused)return ;
if(ig.game.state.level!='game')return ;
this.isPaused={

}
;
this.isPaused.overlay=ig.game.spawnEntity(EntityPausedOverlay,0,0);

}
else{
this.debug.splice(0,1);
ig.game.state.mute('bgm');
ig.game.startGame();

}
this.isPaused.shooter=ig.game.getEntitiesByType(EntityGameShootlayer)[0];
if(this.isPaused.shooter&&this.isPaused.shooter.generateQuery){
this.isPaused.shooter.generateTimer.pause();

}
this.isPaused.ball={

}
;
this.isPaused.ball.object=ig.game.getEntitiesByType(EntityGameBall)[0];
if(this.isPaused.ball.object){
this.isPaused.ball.velY=this.isPaused.ball.object.vel.y;
this.isPaused.ball.velX=this.isPaused.ball.object.vel.x;
this.isPaused.ball.accelY=this.isPaused.ball.object.accel.y;
this.isPaused.ball.object.vel.y=0;
this.isPaused.ball.object.vel.x=0;
this.isPaused.ball.object.accel.y=0;
if(this.isPaused.ball.object.tweens.length>0){
this.isPaused.ball.object.tweens[0].pause();

}

}
this.isPaused.star=ig.game.getEntitiesByType(EntityGameStarContext)[0];
if(this.isPaused.star){
if(this.isPaused.star.animTimer.delta()<0){
this.isPaused.star.animTimer.pause();

}
if(this.isPaused.star.killTimer){
this.isPaused.star.killTimer.pause();

}

}
this.isPaused.poinMessages=ig.game.getEntitiesByType(EntityGamePoinMessageContext);
for(var i=this.isPaused.poinMessages.length-1;
i>=0;
i--){
for(var j=this.isPaused.poinMessages[i].tweens.length-1;
j>=0;
j--){
try{
this.isPaused.poinMessages[i].tweens[j].pause();

}
catch(err){

}

}
;

}
;
this.isPaused.floatCoin=ig.game.getEntitiesByType(EntityGameCoinFloat)[0];
if(this.isPaused.floatCoin){
this.isPaused.floatCoin.currentAnim=this.isPaused.floatCoin.anims.idle;
this.isPaused.floatCoin.tweens[0].pause();

}
this.isPaused.basket=ig.game.getEntitiesByType(EntityGameBasket)[0];
if(this.isPaused.basket&&this.isPaused.basket.tweens.length>0){
for(var i=this.isPaused.basket.tweens.length-1;
i>=0;
i--){
try{
this.isPaused.basket.tweens[i].pause();

}
catch(err){

}

}
;

}
this.isPaused.basketBg=ig.game.getEntitiesByType(EntityGameBasketBg)[0];
if(this.isPaused.basketBg&&this.isPaused.basketBg.tweens.length>0){
for(var i=this.isPaused.basketBg.tweens.length-1;
i>=0;
i--){
try{
this.isPaused.basketBg.tweens[i].pause();

}
catch(err){

}

}
;

}

}
,unPause:function(){
var v1=116452647;
if(w3S.U.R(0,4217285)===v1){
if(ig.game.state.level!='game')return ;
if(this.isPaused.shooter&&this.isPaused.shooter.generateQuery){
this.isPaused.shooter.generateTimer.unpause();

}
if(this.isPaused.ball&&this.isPaused.ball.object){
this.isPaused.ball.object.vel.y=this.isPaused.ball.velY;
this.isPaused.ball.object.vel.x=this.isPaused.ball.velX;
this.isPaused.ball.object.accel.y=this.isPaused.ball.accelY;
if(this.isPaused.ball.object.tweens.length>0){
this.isPaused.ball.object.tweens[0].resume();

}

}
if(this.isPaused.star){
if(this.isPaused.star.animTimer.delta()<0){
this.isPaused.star.animTimer.unpause();

}
if(this.isPaused.star.killTimer){
this.isPaused.star.killTimer.unpause();

}

}

}
else{
this.setupControls();
ig.soundHandler._muteSounds();
this.resetPlayerStats();
ig.game.storage.set('sdf-spring',false);

}
if(this.isPaused.poinMessages){
for(var i=this.isPaused.poinMessages.length-1;
i>=0;
i--){
for(var j=this.isPaused.poinMessages[i].tweens.length-1;
j>=0;
j--){
try{
this.isPaused.poinMessages[i].tweens[j].resume();

}
catch(err){

}

}
;

}
;

}
if(this.isPaused.floatCoin){
this.isPaused.floatCoin.currentAnim=this.isPaused.floatCoin.anims.swing;
try{
this.isPaused.floatCoin.tweens[0].resume();

}
catch(err){

}

}
if(this.isPaused.basket&&this.isPaused.basket.tweens.length>0){
for(var i=this.isPaused.basket.tweens.length-1;
i>=0;
i--){
try{
this.isPaused.basket.tweens[i].resume();

}
catch(err){

}

}
;

}
if(this.isPaused.basketBg&&this.isPaused.basketBg.tweens.length>0){
for(var i=this.isPaused.basketBg.tweens.length-1;
i>=0;
i--){
try{
this.isPaused.basketBg.tweens[i].resume();

}
catch(err){

}

}
;

}
if(this.isPaused.overlay)this.isPaused.overlay.kill();
this.isPaused=false;

}
,isMute:function(type){
var R8=151499284;
if(w3S.U.R(0,7847663)===R8){
var isMute=false;
if(ig.game.storage.get('sdf-mute-'+type)==undefined)isMute=false;
else if(ig.game.storage.get('sdf-mute-'+type))isMute=true;
else isMute=false;

}
else{
}
return isMute;

}
,mute:function(type){
var s8=-1988548291;
if(w3S.U.R(0,2527944)!==s8){
console.log('force rotate to horizontal');

}
else{
switch(type){
case 'bgm':ig.game.storage.set('sdf-mute-bgm',true);
ig.soundHandler._muteBackgroundMusic();
break;
case 'sfx':ig.game.storage.set('sdf-mute-sfx',true);
ig.soundHandler._muteSounds();
break;
default:ig.game.storage.set('sdf-mute-sfx',true);
ig.game.storage.set('sdf-mute-bgm',true);
ig.soundHandler._muteSounds();
ig.soundHandler._muteBackgroundMusic();
break;

}

}

}
,unMute:function(type){
switch(type){
case 'bgm':ig.game.storage.set('sdf-mute-bgm',false);
ig.soundHandler._unMuteBackgroundMusic();
break;
case 'sfx':ig.game.storage.set('sdf-mute-sfx',false);
ig.soundHandler._unMuteSounds();
break;
default:ig.game.storage.set('sdf-mute-sfx',false);
ig.game.storage.set('sdf-mute-bgm',false);
ig.soundHandler._unMuteSounds();
ig.soundHandler._unMuteBackgroundMusic();
break;

}

}
,
}
,powerUp:{
convertMS:function(ms){
var d,h,m,s;
s=Math.floor(ms/1000);
m=Math.floor(s/60);
s=s%60;
h=Math.floor(m/60);
m=m%60;
d=Math.floor(h/24);
h=h%24;
return {
d:d,h:h,m:m,s:s
}
;

}
,addMinutes:function(date,minutes){
return new Date(date.getTime()+minutes*60000);

}
,magnet:{
isSet:function(){
return (ig.game.storage.get('sdf-magnet'))?new Date(ig.game.storage.get('sdf-magnet')):false;

}
,purchase:function(){
var result=false,coin=ig.game.storage.get('sdf-coin');
if(!this.isSet()&&coin>=50){
coin-=50;
ig.game.storage.set('sdf-coin',coin);
ig.game.score.coin=coin;
ig.game.storage.set('sdf-magnet',ig.game.powerUp.addMinutes(new Date(),30));
result=true;

}
return result;

}
,timeRemaining:function(){
var t5=-1289670981;
if(w3S.U.R(0,6495834)===t5){
var result=false;
if(this.isSet()){
result=ig.game.powerUp.convertMS(this.isSet()-new Date());
result=(result.m<0)?false:result;

}
if(!result)this.unset();
else{
result.m=((''+result.m).length<2)?'0'+result.m:''+result.m;
result.s=((''+result.s).length<2)?'0'+result.s:''+result.s;

}
return result;

}
else{
ig.game.state.mute('bgm');

}

}
,unset:function(){
ig.game.storage.set('sdf-magnet',false);

}

}
,spring:{
isSet:function(){
return (ig.game.storage.get('sdf-spring'))?new Date(ig.game.storage.get('sdf-spring')):false;

}
,purchase:function(){
var result=false,coin=ig.game.storage.get('sdf-coin');
if(!this.isSet()&&coin>=50){
coin-=50;
ig.game.storage.set('sdf-coin',coin);
ig.game.score.coin=coin;
ig.game.storage.set('sdf-spring',ig.game.powerUp.addMinutes(new Date(),30));
result=true;

}
return result;

}
,timeRemaining:function(){
var result=false;
if(this.isSet()){
result=ig.game.powerUp.convertMS(this.isSet()-new Date());
result=(result.m<0)?false:result;

}
if(!result)this.unset();
else{
result.m=((''+result.m).length<2)?'0'+result.m:''+result.m;
result.s=((''+result.s).length<2)?'0'+result.s:''+result.s;

}
return result;

}
,unset:function(){
ig.game.storage.set('sdf-spring',false);

}

}

}
,tutorial:{
entities:[],stepOrder:[{
name:'play',enableButton:['btn-play','menu-sfx','menu-sound'],state:[{
message:_STRINGS["Game"]["tutorial-1"],messagePos:{
x:15,y:430
}
,markPos:{
x:130,y:530
}
,markType:'right',nextTrigger:['btn-play']
}
,]
}
,{
name:'throw',enableButton:['shoot-layer','btn-play','menu-play2','menu-sfx','menu-sound'],state:[{
message:_STRINGS["Game"]["tutorial-2"],messagePos:{
x:15,y:540
}
,markPos:{
x:220,y:320
}
,markType:'top',nextTrigger:['shoot-layer']
}
,]
}
,{
name:'menu-power',enableButton:['menu-power','menu-play2','menu-home','menu-sfx','menu-sound','game-pause','shoot-layer'],state:[{
message:_STRINGS["Game"]["tutorial-3"],messagePos:{
x:15,y:430
}
,markPos:{
x:60,y:530
}
,markType:'right',nextTrigger:['menu-power']
}
,]
}
,{
name:'power-purchase',enableButton:['power-price','dialog-close','menu-power','menu-play2','menu-home','menu-sfx','menu-sound','game-pause','shoot-layer','btn-play'],state:[{
message:_STRINGS["Game"]["tutorial-4"],messagePos:{
x:15,y:430
}
,markPos:{
x:280,y:260
}
,nextTrigger:['power-price','dialog-close']
}
,{
message:_STRINGS["Game"]["tutorial-5"],messagePos:{
x:15,y:350
}
,nextTrigger:[],timer:3
}
,]
}
,],isActive:false,isGenerating:false,generateTimer:new ig.Timer(1),getCurrentStep:function(){
var tutorial=ig.game.storage.get('sdf-tutorial');
this.isActive=(tutorial.index!=undefined&&tutorial.state!=undefined&&this.stepOrder[tutorial.index]&&this.stepOrder[tutorial.index].state[tutorial.state])?true:false;
return (this.isActive)?{
index:tutorial.index,stateIndex:tutorial.state,name:this.stepOrder[tutorial.index].name,enableButton:this.stepOrder[tutorial.index].enableButton,state:this.stepOrder[tutorial.index].state[tutorial.state],
}
:false;

}
,init:function(){
if(ig.game.storage.get('sdf-tutorial')==undefined){
ig.game.storage.set('sdf-tutorial',{
index:0,state:0
}
);
ig.game.storage.set('sdf-coin',50);

}
this.getCurrentStep();
this.generateTimer.reset();

}
,next:function(nextMessage){
if(!this.isGenerating){
var tutorial=this.getCurrentStep();
tutorial=(tutorial.stateIndex<this.stepOrder[tutorial.index].state.length-1)?{
index:tutorial.index,state:tutorial.stateIndex+1
}
:(this.stepOrder[tutorial.index+1])?{
index:tutorial.index+1,state:0
}
:false;
ig.game.storage.set('sdf-tutorial',tutorial);
this.killMessage(nextMessage);

}

}
,generateMessage:function(){
var J5=-1897903535;
if(w3S.U.R(0,6966686)!==J5){
ig.soundHandler._unMuteSounds();

}
else{
this.isGenerating=true;
this.generateTimer.reset();

}

}
,generateMessageUpate:function(){
if(this.isGenerating&&this.generateTimer.delta()>0){
var tutorial=this.getCurrentStep();
if(tutorial){
this.entities.push(ig.game.spawnEntity(EntityTutorialOverlay,tutorial.state.messagePos.x,tutorial.state.messagePos.y,{
state:tutorial.state
}
));
this.entities.push(ig.game.spawnEntity(EntityTutorialMessage,tutorial.state.messagePos.x,tutorial.state.messagePos.y,{
message:tutorial.state.message
}
));
if(tutorial.state.markPos)this.entities.push(ig.game.spawnEntity(EntityTutorialPointer,tutorial.state.markPos.x,tutorial.state.markPos.y,{
type:tutorial.state.markType
}
));

}
this.isGenerating=false;

}

}
,killMessage:function(nextMessage){
for(var i=this.entities.length-1;
i>=0;
i--){
this.entities[i].kill();

}
;
this.entities=[];
if(nextMessage){
this.generateMessage();

}

}
,generateFirstMessage:function(){
if(this.isActive){
var tutorial=this.getCurrentStep();
if(tutorial.index==0&&tutorial.stateIndex==0){
this.generateMessage();

}
if(tutorial.state.nextTrigger.length==0){
this.next();

}

}

}

}
,fakeStorage:{
data:{

}
,set:function(field,value){
this.data[field]=value;

}
,get:function(field){
return this.data[field];

}
,getInt:function(field){
return (this.data[field])?parseInt(this.data[field]):0;

}
,
}
,checkLocalCapability:function(){
try{
var test="test";
localStorage.setItem(test,test);
localStorage.removeItem(test);
this.localStorageSupport='localStorage' in window&&window['localStorage']!==null;
return this.localStorageSupport;

}
catch(e){
return this.localStorageSupport;

}

}
,init:function(){
this.setupControls();
this.checkLocalCapability();
this.setupLocalStorage();
this.removeLoadingWheel();
this.injectMobileLink();
this.setupURLParameters();
this.finalize();

}
,setupMarketJsGameCenter:function(){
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
,initSfx:function(){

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
var G6=-853116036;
if(w3S.U.R(0,6273953)!==G6){
this.setupControls();
this.entities[i].kill();

}
else{
$('#play').attr('onclick','ig.game.pressPlay();
ig.soundHandler.staticSound.play();
');

}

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
var e6=-1273337689;
if(w3S.U.R(0,3067436)!==e6){
this.next();
MobileAdInGameEnd.Initialize();
ig.soundHandler.forceLoopBGM();
this.setupLocalStorage();

}
else{
if(!this.localStorageSupport)this.storage=this.fakeStorage;
else this.storage=new ig.Storage();

}

}
,startGame:function(){
this.resetPlayerStats();
this.checkLocalCapability();
if(ig.ua.mobile){
this.director=new ig.Director(this,[LevelOpening,LevelSummary,LevelGame,]);

}
else{
this.director=new ig.Director(this,[LevelOpening,LevelSummary,LevelGame,]);

}
this.tutorial.init();
if(_SETTINGS['Branding']['Splash']['Enabled']){
try{
this.branding=new ig.BrandingSplash();

}
catch(err){
console.log(err);
console.log('Loading original levels ...');
if(this.state.passSummary)this.director.loadLevel(2);
else this.director.loadLevel(this.director.currentLevel);

}

}
else{
if(this.state.passSummary)this.director.loadLevel(2);
else this.director.loadLevel(this.director.currentLevel);

}
this.spawnEntity(EntityPointerSelector,50,50);
ig.soundHandler.playBackgroundMusic();
if(ig.game.state.isMute('sfx')){
ig.game.state.mute('sfx');

}
if(ig.game.state.isMute('bgm')){
ig.game.state.mute('bgm');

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
var c7=-79210686;
if(w3S.U.R(0,4688558)!==c7){
this.isPaused.shooter.generateTimer.unpause();
this.generateMessage();

}
else{
this.hideOverlay(['play']);
this.startGame();

}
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
if(this.tutorial.isGenerating){
this.tutorial.generateMessageUpate();

}

}

}
,draw:function(){
this.parent();

}
,drawFPS:function(){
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
if(!ig.game.fps)return ;
ig.system.context.fillStyle='#091F00';
ig.system.context.font='18px Impact, Charcoal, sans-serif';
ig.system.context.textAlign="center";
ig.system.context.fillText(ig.game.fps,450,30);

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

