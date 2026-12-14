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
},FacebookPostToFeed:{
Title:"Some title",
Caption:"Some Caption",Description:"Some description",Link:"http://google.com",Picture:"media/splash/desktop/cover.jpg"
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
function d(b,j,v){
if(v===c&&1===b.nodeType)if(v="data-"+j.replace(uc,"-$1").toLowerCase(),v=b.getAttribute(v),"string"==typeof v){
try{
v="true"===v?!0:"false"===v?!1:"null"===v?null:+v+""===v?+v:vc.test(v)?e.parseJSON(v):v
}catch(C){

}e.data(b,j,v)
}else v=c;
return v
}function f(b){
for(var j in b)if(!("data"===j&&e.isEmptyObject(b[j]))&&"toJSON"!==j)return!1;
return!0
}function g(){
return!1
}function m(){
return!0
}function q(b){
return!b||!b.parentNode||11===b.parentNode.nodeType
}function y(b,
j){
do b=b[j];
while(b&&1!==b.nodeType);
return b
}function r(b,j,c){
j=j||0;
if(e.isFunction(j))return e.grep(b,function(b,t){
return!!j.call(b,t,b)===c
});
if(j.nodeType)return e.grep(b,function(b){
return b===j===c
});
if("string"==typeof j){
var C=e.grep(b,function(b){
return 1===b.nodeType
});
if(wc.test(j))return e.filter(j,C,!c);
j=e.filter(j,C)
}return e.grep(b,function(b){
return 0<=e.inArray(b,j)===c
})
}function x(b){
var j=yb.split("|");
b=b.createDocumentFragment();
if(b.createElement)for(;
j.length;
)b.createElement(j.pop());

return b
}function A(b,j){
if(1===j.nodeType&&e.hasData(b)){
var c,C,d;
C=e._data(b);
var z=e._data(j,C),n=C.events;
if(n)for(c in delete z.handle,z.events={

},n){
C=0;
for(d=n[c].length;
C<d;
C++)e.event.add(j,c,n[c][C])
}z.data&&(z.data=e.extend({

},z.data))
}
}function l(b,j){
var c;
1===j.nodeType&&(j.clearAttributes&&j.clearAttributes(),j.mergeAttributes&&j.mergeAttributes(b),c=j.nodeName.toLowerCase(),"object"===c?(j.parentNode&&(j.outerHTML=b.outerHTML),e.support.html5Clone&&b.innerHTML&&!e.trim(j.innerHTML)&&
(j.innerHTML=b.innerHTML)):"input"===c&&zb.test(b.type)?(j.defaultChecked=j.checked=b.checked,j.value!==b.value&&(j.value=b.value)):"option"===c?j.selected=b.defaultSelected:"input"===c||"textarea"===c?j.defaultValue=b.defaultValue:"script"===c&&j.text!==b.text&&(j.text=b.text),j.removeAttribute(e.expando))
}function p(b){
return"undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName("*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll("*"):[]
}function s(b){
zb.test(b.type)&&(b.defaultChecked=
b.checked)
}function D(b,j){
if(j in b)return j;
for(var c=j.charAt(0).toUpperCase()+j.slice(1),e=j,d=Ab.length;
d--;
)if(j=Ab[d]+c,j in b)return j;
return e
}function M(b,j){
return b=j||b,"none"===e.css(b,"display")||!e.contains(b.ownerDocument,b)
}function G(b,j){
for(var c,C,d=[],z=0,n=b.length;
z<n;
z++)c=b[z],c.style&&(d[z]=e._data(c,"olddisplay"),j?(!d[z]&&"none"===c.style.display&&(c.style.display=""),""===c.style.display&&M(c)&&(d[z]=e._data(c,"olddisplay",K(c.nodeName)))):(C=Q(c,"display"),!d[z]&&"none"!==
C&&e._data(c,"olddisplay",C)));
for(z=0;
z<n;
z++)if(c=b[z],c.style&&(!j||"none"===c.style.display||""===c.style.display))c.style.display=j?d[z]||"":"none";
return b
}function E(b,j,c){
return(b=xc.exec(j))?Math.max(0,b[1]-(c||0))+(b[2]||"px"):j
}function Za(b,j,c,C){
j=c===(C?"border":"content")?4:"width"===j?1:0;
for(var d=0;
4>j;
j+=2)"margin"===c&&(d+=e.css(b,c+ga[j],!0)),C?("content"===c&&(d-=parseFloat(Q(b,"padding"+ga[j]))||0),"margin"!==c&&(d-=parseFloat(Q(b,"border"+ga[j]+"Width"))||0)):(d+=parseFloat(Q(b,
"padding"+ga[j]))||0,"padding"!==c&&(d+=parseFloat(Q(b,"border"+ga[j]+"Width"))||0));
return d
}function L(b,j,c){
var d="width"===j?b.offsetWidth:b.offsetHeight,u=!0,z=e.support.boxSizing&&"border-box"===e.css(b,"boxSizing");
if(0>=d||null==d){
d=Q(b,j);
if(0>d||null==d)d=b.style[j];
if(Aa.test(d))return d;
u=z&&(e.support.boxSizingReliable||d===b.style[j]);
d=parseFloat(d)||0
}return d+Za(b,j,c||(z?"border":"content"),u)+"px"
}function K(b){
if($a[b])return $a[b];
var j=e("<"+b+">").appendTo(B.body),c=j.css("display");

j.remove();
if("none"===c||""===c){
na=B.body.appendChild(na||e.extend(B.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!oa||!na.createElement)oa=(na.contentWindow||na.contentDocument).document,oa.write("<!doctype html><html><body>"),oa.close();
j=oa.body.appendChild(oa.createElement(b));
c=Q(j,"display");
B.body.removeChild(na)
}return $a[b]=c,c
}function P(b,j,c,d){
var u;
if(e.isArray(j))e.each(j,function(j,e){
c||yc.test(b)?d(b,e):P(b+"["+("object"==typeof e?j:"")+"]",e,c,d)
});
else if(!c&&
"object"===e.type(j))for(u in j)P(b+"["+u+"]",j[u],c,d);
else d(b,j)
}function Ba(b){
return function(j,c){
"string"!=typeof j&&(c=j,j="*");
var d,u,z=j.toLowerCase().split(ha),n=0,l=z.length;
if(e.isFunction(c))for(;
n<l;
n++)d=z[n],(u=/^\+/.test(d))&&(d=d.substr(1)||"*"),d=b[d]=b[d]||[],d[u?"unshift":"push"](c)
}
}function pa(b,j,v,e,d,z){
d=d||j.dataTypes[0];
z=z||{

};
z[d]=!0;
var n;
d=b[d];
for(var l=0,f=d?d.length:0,g=b===ab;
l<f&&(g||!n);
l++)n=d[l](j,v,e),"string"==typeof n&&(!g||z[n]?n=c:(j.dataTypes.unshift(n),
n=pa(b,j,v,e,n,z)));
return(g||!n)&&!z["*"]&&(n=pa(b,j,v,e,"*",z)),n
}function ua(b,j){
var v,d,u=e.ajaxSettings.flatOptions||{

};
for(v in j)j[v]!==c&&((u[v]?b:d||(d={

}))[v]=j[v]);
d&&e.extend(!0,b,d)
}function Bb(){
try{
return new b.XMLHttpRequest
}catch(t){

}
}function Cb(){
return setTimeout(function(){
Ca=c
},0),Ca=e.now()
}function Db(b,j,c){
var d,u=0,z=Da.length,n=e.Deferred().always(function(){
delete l.elem
}),l=function(){
for(var j=Ca||Cb(),j=Math.max(0,f.startTime+f.duration-j),c=1-(j/f.duration||0),v=
0,e=f.tweens.length;
v<e;
v++)f.tweens[v].run(c);
return n.notifyWith(b,[f,c,j]),1>c&&e?j:(n.resolveWith(b,[f]),!1)
},f=n.promise({
elem:b,props:e.extend({

},j),opts:e.extend(!0,{
specialEasing:{

}
},c),originalProperties:j,originalOptions:c,startTime:Ca||Cb(),duration:c.duration,tweens:[],createTween:function(j,c){
var v=e.Tween(b,f.opts,j,c,f.opts.specialEasing[j]||f.opts.easing);
return f.tweens.push(v),v
},stop:function(j){
for(var c=0,v=j?f.tweens.length:0;
c<v;
c++)f.tweens[c].run(1);
return j?n.resolveWith(b,
[f,j]):n.rejectWith(b,[f,j]),this
}
});
j=f.props;
c=f.opts.specialEasing;
var g,p,s,m;
for(d in j)if(g=e.camelCase(d),p=c[g],s=j[d],e.isArray(s)&&(p=s[1],s=j[d]=s[0]),d!==g&&(j[g]=s,delete j[d]),(m=e.cssHooks[g])&&"expand"in m)for(d in s=m.expand(s),delete j[g],s)d in j||(j[d]=s[d],c[d]=p);
else c[g]=p;
for(;
u<z;
u++)if(d=Da[u].call(f,b,j,f.opts))return d;
var r=f;
e.each(j,function(b,t){
for(var j=(va[b]||[]).concat(va["*"]),c=0,v=j.length;
c<v&&!j[c].call(r,b,t);
c++);

});
return e.isFunction(f.opts.start)&&f.opts.start.call(b,
f),e.fx.timer(e.extend(l,{
anim:f,queue:f.opts.queue,elem:b
})),f.progress(f.opts.progress).done(f.opts.done,f.opts.complete).fail(f.opts.fail).always(f.opts.always)
}function S(b,j,c,e,d){
return new S.prototype.init(b,j,c,e,d)
}function Ea(b,j){
var c,e={
height:b
},d=0;
for(j=j?1:0;
4>d;
d+=2-j)c=ga[d],e["margin"+c]=e["padding"+c]=b;
return j&&(e.opacity=e.width=b),e
}function Eb(b){
return e.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var Fb,Fa,B=b.document,Ac=b.location,Bc=b.navigator,Cc=
b.jQuery,Dc=b.$,Gb=Array.prototype.push,ba=Array.prototype.slice,Hb=Array.prototype.indexOf,Ec=Object.prototype.toString,bb=Object.prototype.hasOwnProperty,cb=String.prototype.trim,e=function(b,j){
return new e.fn.init(b,j,Fb)
},Ga=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Fc=/\S/,ha=/\s+/,Gc=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Hc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Ib=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Ic=/^[\],:{

}\s]*$/,Jc=/(?:^|:|,)(?:\s*\[)+/g,Kc=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,Lc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,
Mc=/^-ms-/,Nc=/-([\da-z])/gi,Oc=function(b,j){
return(j+"").toUpperCase()
},Ha=function(){
B.addEventListener?(B.removeEventListener("DOMContentLoaded",Ha,!1),e.ready()):"complete"===B.readyState&&(B.detachEvent("onreadystatechange",Ha),e.ready())
},Jb={

};
e.fn=e.prototype={
constructor:e,init:function(b,j,v){
var d,u;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&">"===b.charAt(b.length-1)&&3<=b.length?d=[null,b,null]:d=Hc.exec(b);

if(d&&(d[1]||!j)){
if(d[1])return j=j instanceof e?j[0]:j,u=j&&j.nodeType?j.ownerDocument||j:B,b=e.parseHTML(d[1],u,!0),Ib.test(d[1])&&e.isPlainObject(j)&&this.attr.call(b,j,!0),e.merge(this,b);
if((j=B.getElementById(d[2]))&&j.parentNode){
if(j.id!==d[2])return v.find(b);
this.length=1;
this[0]=j
}return this.context=B,this.selector=b,this
}return!j||j.jquery?(j||v).find(b):this.constructor(j).find(b)
}return e.isFunction(b)?v.ready(b):(b.selector!==c&&(this.selector=b.selector,this.context=b.context),e.makeArray(b,
this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return ba.call(this)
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
return this.pushStack(ba.apply(this,arguments),"slice",ba.call(arguments).join(","))
},map:function(b){
return this.pushStack(e.map(this,function(j,c){
return b.call(j,c,j)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Gb,sort:[].sort,splice:[].splice
};
e.fn.init.prototype=e.fn;
e.extend=e.fn.extend=function(){
var b,
j,v,d,u,z,n=arguments[0]||{

},l=1,f=arguments.length,g=!1;
"boolean"==typeof n&&(g=n,n=arguments[1]||{

},l=2);
"object"!=typeof n&&!e.isFunction(n)&&(n={

});
for(f===l&&(n=this,--l);
l<f;
l++)if(null!=(b=arguments[l]))for(j in b)v=n[j],d=b[j],n!==d&&(g&&d&&(e.isPlainObject(d)||(u=e.isArray(d)))?(u?(u=!1,z=v&&e.isArray(v)?v:[]):z=v&&e.isPlainObject(v)?v:{

},n[j]=e.extend(g,z,d)):d!==c&&(n[j]=d));
return n
};
e.extend({
noConflict:function(t){
return b.$===e&&(b.$=Dc),t&&b.jQuery===e&&(b.jQuery=Cc),e
},isReady:!1,
readyWait:1,holdReady:function(b){
b?e.readyWait++:e.ready(!0)
},ready:function(b){
if(!(!0===b?--e.readyWait:e.isReady)){
if(!B.body)return setTimeout(e.ready,1);
e.isReady=!0;
!0!==b&&0<--e.readyWait||(Fa.resolveWith(B,[e]),e.fn.trigger&&e(B).trigger("ready").off("ready"))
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
return null==b?String(b):Jb[Ec.call(b)]||"object"
},isPlainObject:function(b){
if(!b||"object"!==e.type(b)||b.nodeType||e.isWindow(b))return!1;
try{
if(b.constructor&&!bb.call(b,"constructor")&&!bb.call(b.constructor.prototype,"isPrototypeOf"))return!1
}catch(j){
return!1
}for(var v in b);
return v===c||bb.call(b,v)
},isEmptyObject:function(b){
for(var j in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,j,c){
var d;
return!b||"string"!=typeof b?null:("boolean"==
typeof j&&(c=j,j=0),j=j||B,(d=Ib.exec(b))?[j.createElement(d[1])]:(d=e.buildFragment([b],j,c?null:[]),e.merge([],(d.cacheable?e.clone(d.fragment):d.fragment).childNodes)))
},parseJSON:function(t){
if(!t||"string"!=typeof t)return null;
t=e.trim(t);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(t);
if(Ic.test(t.replace(Kc,"@").replace(Lc,"]").replace(Jc,"")))return(new Function("return "+t))();
e.error("Invalid JSON: "+t)
},parseXML:function(t){
var j,v;
if(!t||"string"!=typeof t)return null;
try{
b.DOMParser?
(v=new DOMParser,j=v.parseFromString(t,"text/xml")):(j=new ActiveXObject("Microsoft.XMLDOM"),j.async="false",j.loadXML(t))
}catch(d){
j=c
}return(!j||!j.documentElement||j.getElementsByTagName("parsererror").length)&&e.error("Invalid XML: "+t),j
},noop:function(){

},globalEval:function(t){
t&&Fc.test(t)&&(b.execScript||function(t){
b.eval.call(b,t)
})(t)
},camelCase:function(b){
return b.replace(Mc,"ms-").replace(Nc,Oc)
},nodeName:function(b,j){
return b.nodeName&&b.nodeName.toLowerCase()===j.toLowerCase()
},
each:function(b,j,v){
var d,u=0,z=b.length,n=z===c||e.isFunction(b);
if(v)if(n)for(d in b){
if(!1===j.apply(b[d],v))break
}else for(;
u<z&&!1!==j.apply(b[u++],v);
);
else if(n)for(d in b){
if(!1===j.call(b[d],d,b[d]))break
}else for(;
u<z&&!1!==j.call(b[u],u,b[u++]);
);
return b
},trim:cb&&!cb.call("\ufeff\u00a0")?function(b){
return null==b?"":cb.call(b)
}:function(b){
return null==b?"":(b+"").replace(Gc,"")
},makeArray:function(b,j){
var c,d=j||[];
return null!=b&&(c=e.type(b),null==b.length||"string"===c||"function"===
c||"regexp"===c||e.isWindow(b)?Gb.call(d,b):e.merge(d,b)),d
},inArray:function(b,j,c){
var e;
if(j){
if(Hb)return Hb.call(j,b,c);
e=j.length;
for(c=c?0>c?Math.max(0,e+c):c:0;
c<e;
c++)if(c in j&&j[c]===b)return c
}return-1
},merge:function(b,j){
var v=j.length,e=b.length,d=0;
if("number"==typeof v)for(;
d<v;
d++)b[e++]=j[d];
else for(;
j[d]!==c;
)b[e++]=j[d++];
return b.length=e,b
},grep:function(b,j,c){
var e,d=[],z=0,n=b.length;
for(c=!!c;
z<n;
z++)e=!!j(b[z],z),c!==e&&d.push(b[z]);
return d
},map:function(b,j,v){
var d,
u,z=[],n=0,l=b.length;
if(b instanceof e||l!==c&&"number"==typeof l&&(0<l&&b[0]&&b[l-1]||0===l||e.isArray(b)))for(;
n<l;
n++)d=j(b[n],n,v),null!=d&&(z[z.length]=d);
else for(u in b)d=j(b[u],u,v),null!=d&&(z[z.length]=d);
return z.concat.apply([],z)
},guid:1,proxy:function(b,j){
var v,d,u;
return"string"==typeof j&&(v=b[j],j=b,b=v),e.isFunction(b)?(d=ba.call(arguments,2),u=function(){
return b.apply(j,d.concat(ba.call(arguments)))
},u.guid=b.guid=b.guid||e.guid++,u):c
},access:function(b,j,v,d,u,z,n){
var l,f=
null==v,g=0,p=b.length;
if(v&&"object"==typeof v){
for(g in v)e.access(b,j,g,v[g],1,z,d);
u=1
}else if(d!==c){
l=n===c&&e.isFunction(d);
f&&(l?(l=j,j=function(b,t,j){
return l.call(e(b),j)
}):(j.call(b,d),j=null));
if(j)for(;
g<p;
g++)j(b[g],v,l?d.call(b[g],g,j(b[g],v)):d,n);
u=1
}return u?b:f?j.call(b):p?j(b[0],v):z
},now:function(){
return(new Date).getTime()
}
});
e.ready.promise=function(t){
if(!Fa)if(Fa=e.Deferred(),"complete"===B.readyState)setTimeout(e.ready,1);
else if(B.addEventListener)B.addEventListener("DOMContentLoaded",
Ha,!1),b.addEventListener("load",e.ready,!1);
else{
B.attachEvent("onreadystatechange",Ha);
b.attachEvent("onload",e.ready);
var j=!1;
try{
j=null==b.frameElement&&B.documentElement
}catch(c){

}j&&j.doScroll&&function u(){
if(!e.isReady){
try{
j.doScroll("left")
}catch(b){
return setTimeout(u,50)
}e.ready()
}
}()
}return Fa.promise(t)
};
e.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,j){
Jb["[object "+j+"]"]=j.toLowerCase()
});
Fb=e(B);
var Kb={

};
e.Callbacks=function(b){
var j;
if("string"==
typeof b){
if(!(j=Kb[b])){
j=b;
var d=Kb[j]={

};
j=(e.each(j.split(ha),function(b,t){
d[t]=!0
}),d)
}
}else j=e.extend({

},b);
b=j;
var C,u,z,n,l,f,g=[],p=!b.once&&[],s=function(j){
C=b.memory&&j;
u=!0;
f=n||0;
n=0;
l=g.length;
for(z=!0;
g&&f<l;
f++)if(!1===g[f].apply(j[0],j[1])&&b.stopOnFalse){
C=!1;
break
}z=!1;
g&&(p?p.length&&s(p.shift()):C?g=[]:m.disable())
},m={
add:function(){
if(g){
var j=g.length;
(function zc(j){
e.each(j,function(j,c){
var d=e.type(c);
"function"===d&&(!b.unique||!m.has(c))?g.push(c):c&&c.length&&"string"!==
d&&zc(c)
})
})(arguments);
z?l=g.length:C&&(n=j,s(C))
}return this
},remove:function(){
return g&&e.each(arguments,function(b,t){
for(var j;
-1<(j=e.inArray(t,g,j));
)g.splice(j,1),z&&(j<=l&&l--,j<=f&&f--)
}),this
},has:function(b){
return-1<e.inArray(b,g)
},empty:function(){
return g=[],this
},disable:function(){
return g=p=C=c,this
},disabled:function(){
return!g
},lock:function(){
return p=c,C||m.disable(),this
},locked:function(){
return!p
},fireWith:function(b,t){
return t=t||[],t=[b,t.slice?t.slice():t],g&&(!u||p)&&
(z?p.push(t):s(t)),this
},fire:function(){
return m.fireWith(this,arguments),this
},fired:function(){
return!!u
}
};
return m
};
e.extend({
Deferred:function(b){
var j=[["resolve","done",e.Callbacks("once memory"),"resolved"],["reject","fail",e.Callbacks("once memory"),"rejected"],["notify","progress",e.Callbacks("memory")]],c="pending",d={
state:function(){
return c
},always:function(){
return u.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return e.Deferred(function(t){
e.each(j,function(j,
c){
var d=c[0],v=b[j];
u[c[1]](e.isFunction(v)?function(){
var b=v.apply(this,arguments);
b&&e.isFunction(b.promise)?b.promise().done(t.resolve).fail(t.reject).progress(t.notify):t[d+"With"](this===u?t:this,[b])
}:t[d])
});
b=null
}).promise()
},promise:function(b){
return null!=b?e.extend(b,d):d
}
},u={

};
return d.pipe=d.then,e.each(j,function(b,t){
var e=t[2],l=t[3];
d[t[1]]=e.add;
l&&e.add(function(){
c=l
},j[b^1][2].disable,j[2][2].lock);
u[t[0]]=e.fire;
u[t[0]+"With"]=e.fireWith
}),d.promise(u),b&&b.call(u,u),u
},
when:function(b){
var j=0,c=ba.call(arguments),d=c.length,u=1!==d||b&&e.isFunction(b.promise)?d:0,z=1===u?b:e.Deferred(),n=function(b,t,j){
return function(c){
t[b]=this;
j[b]=1<arguments.length?ba.call(arguments):c;
j===l?z.notifyWith(t,j):--u||z.resolveWith(t,j)
}
},l,f,g;
if(1<d){
l=Array(d);
f=Array(d);
for(g=Array(d);
j<d;
j++)c[j]&&e.isFunction(c[j].promise)?c[j].promise().done(n(j,g,c)).fail(z.reject).progress(n(j,f,l)):--u
}return u||z.resolveWith(g,c),z.promise()
}
});
var Pc=e,db,O,Ia,ia,Ja,Ka,T,ja,La,eb,
wa,Lb,J=B.createElement("div");
J.setAttribute("className","t");
J.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";
Ia=J.getElementsByTagName("*");
ia=J.getElementsByTagName("a")[0];
ia.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Ia||!Ia.length)db={

};
else{
Ja=B.createElement("select");
Ka=Ja.appendChild(B.createElement("option"));
T=J.getElementsByTagName("input")[0];
O={
leadingWhitespace:3===J.firstChild.nodeType,tbody:!J.getElementsByTagName("tbody").length,htmlSerialize:!!J.getElementsByTagName("link").length,
style:/top/.test(ia.getAttribute("style")),hrefNormalized:"/a"===ia.getAttribute("href"),opacity:/^0.5/.test(ia.style.opacity),cssFloat:!!ia.style.cssFloat,checkOn:"on"===T.value,optSelected:Ka.selected,getSetAttribute:"t"!==J.className,enctype:!!B.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==B.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===B.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
T.checked=!0;
O.noCloneChecked=T.cloneNode(!0).checked;
Ja.disabled=!0;
O.optDisabled=!Ka.disabled;
try{
delete J.test
}catch(Rd){
O.deleteExpando=!1
}!J.addEventListener&&J.attachEvent&&J.fireEvent&&(J.attachEvent("onclick",Lb=function(){
O.noCloneEvent=!1
}),J.cloneNode(!0).fireEvent("onclick"),J.detachEvent("onclick",Lb));
T=B.createElement("input");
T.value="t";
T.setAttribute("type","radio");
O.radioValue="t"===T.value;
T.setAttribute("checked",
"checked");
T.setAttribute("name","t");
J.appendChild(T);
ja=B.createDocumentFragment();
ja.appendChild(J.lastChild);
O.checkClone=ja.cloneNode(!0).cloneNode(!0).lastChild.checked;
O.appendChecked=T.checked;
ja.removeChild(T);
ja.appendChild(J);
if(J.attachEvent)for(eb in{
submit:!0,change:!0,focusin:!0
})La="on"+eb,(wa=La in J)||(J.setAttribute(La,"return;
"),wa="function"==typeof J[La]),O[eb+"Bubbles"]=wa;
db=(e(function(){
var t,j,c,d,e=B.getElementsByTagName("body")[0];
e&&(t=B.createElement("div"),t.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",e.insertBefore(t,e.firstChild),j=B.createElement("div"),t.appendChild(j),j.innerHTML="<table><tr><td></td><td>t</td></tr></table>",c=j.getElementsByTagName("td"),c[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",wa=0===c[0].offsetHeight,c[0].style.display="",c[1].style.display="none",O.reliableHiddenOffsets=wa&&0===c[0].offsetHeight,j.innerHTML="",j.style.cssText="box-sizing:border-box;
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
O.boxSizing=4===j.offsetWidth,O.doesNotIncludeMarginInBodyOffset=1!==e.offsetTop,b.getComputedStyle&&(O.pixelPosition="1%"!==(b.getComputedStyle(j,null)||{

}).top,O.boxSizingReliable="4px"===(b.getComputedStyle(j,null)||{
width:"4px"
}).width,d=B.createElement("div"),d.style.cssText=j.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",d.style.marginRight=d.style.width="0",j.style.width="1px",j.appendChild(d),O.reliableMarginRight=!parseFloat((b.getComputedStyle(d,null)||{

}).marginRight)),
"undefined"!=typeof j.style.zoom&&(j.innerHTML="",j.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",O.inlineBlockNeedsLayout=3===j.offsetWidth,j.style.display="block",j.style.overflow="visible",j.innerHTML="<div></div>",j.firstChild.style.width="5px",O.shrinkWrapBlocks=3!==j.offsetWidth,t.style.zoom=1),e.removeChild(t))
}),ja.removeChild(J),Ia=ia=Ja=Ka=T=ja=J=null,O)
}Pc.support=db;
var vc=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,uc=/([A-Z])/g;

e.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(e.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(b){
return b=b.nodeType?e.cache[b[e.expando]]:b[e.expando],!!b&&!f(b)
},data:function(b,j,d,C){
if(e.acceptData(b)){
var u,z,n=e.expando,l="string"==typeof j,f=b.nodeType,g=f?e.cache:b,p=f?b[n]:b[n]&&n;
if(p&&g[p]&&(C||g[p].data)||!(l&&d===c)){
p||(f?b[n]=p=e.deletedIds.pop()||e.guid++:p=n);
g[p]||(g[p]={

},
f||(g[p].toJSON=e.noop));
if("object"==typeof j||"function"==typeof j)C?g[p]=e.extend(g[p],j):g[p].data=e.extend(g[p].data,j);
return u=g[p],C||(u.data||(u.data={

}),u=u.data),d!==c&&(u[e.camelCase(j)]=d),l?(z=u[j],null==z&&(z=u[e.camelCase(j)])):z=u,z
}
}
},removeData:function(b,j,c){
if(e.acceptData(b)){
var d,u,z,n=b.nodeType,l=n?e.cache:b,g=n?b[e.expando]:e.expando;
if(l[g]){
if(j&&(d=c?l[g]:l[g].data)){
e.isArray(j)||(j in d?j=[j]:(j=e.camelCase(j),j in d?j=[j]:j=j.split(" ")));
u=0;
for(z=j.length;
u<z;
u++)delete d[j[u]];

if(!(c?f:e.isEmptyObject)(d))return
}if(c||!(delete l[g].data,!f(l[g])))n?e.cleanData([b],!0):e.support.deleteExpando||l!=l.window?delete l[g]:l[g]=null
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
var v,C,u,l,n,f=this[0],g=0,p=null;
if(b===c){
if(this.length&&(p=e.data(f),1===f.nodeType&&!e._data(f,"parsedAttrs"))){
u=f.attributes;
for(n=u.length;
g<
n;
g++)l=u[g].name,l.indexOf("data-")||(l=e.camelCase(l.substring(5)),d(f,l,p[l]));
e._data(f,"parsedAttrs",!0)
}return p
}return"object"==typeof b?this.each(function(){
e.data(this,b)
}):(v=b.split(".",2),v[1]=v[1]?"."+v[1]:"",C=v[1]+"!",e.access(this,function(j){
if(j===c)return p=this.triggerHandler("getData"+C,[v[0]]),p===c&&f&&(p=e.data(f,b),p=d(f,b,p)),p===c&&v[1]?this.data(v[0]):p;
v[1]=j;
this.each(function(){
var c=e(this);
c.triggerHandler("setData"+C,v);
e.data(this,b,j);
c.triggerHandler("changeData"+
C,v)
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
var c=e.queue(b,j),d=c.length,u=c.shift(),l=e._queueHooks(b,j),n=function(){
e.dequeue(b,j)
};
"inprogress"===u&&(u=c.shift(),d--);
u&&("fx"===j&&c.unshift("inprogress"),delete l.stop,u.call(b,n,l));

!d&&l&&l.empty.fire()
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
},delay:function(b,j){
return b=e.fx?e.fx.speeds[b]||b:b,j=j||"fx",this.queue(j,function(j,c){
var d=setTimeout(j,b);
c.stop=function(){
clearTimeout(d)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,j){
var d,C=1,u=e.Deferred(),l=this,n=this.length,f=function(){
--C||u.resolveWith(l,[l])
};
"string"!=typeof b&&(j=b,b=c);
for(b=b||"fx";
n--;
)(d=e._data(l[n],b+"queueHooks"))&&d.empty&&(C++,d.empty.add(f));
return f(),u.promise(j)
}
});
var da,Mb,Nb,Ob=/[\t\r\n]/g,Qc=/\r/g,Rc=/^(?:button|input)$/i,
Sc=/^(?:button|input|object|select|textarea)$/i,Tc=/^a(?:rea|)$/i,Pb=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Qb=e.support.getSetAttribute;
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
var j,c,d,u,l,n,f;
if(e.isFunction(b))return this.each(function(j){
e(this).addClass(b.call(this,j,this.className))
});
if(b&&"string"==typeof b){
j=b.split(ha);
c=0;
for(d=this.length;
c<d;
c++)if(u=this[c],1===u.nodeType)if(!u.className&&1===j.length)u.className=b;
else{
l=" "+u.className+" ";
n=0;
for(f=j.length;
n<f;
n++)0>l.indexOf(" "+j[n]+" ")&&(l+=j[n]+" ");
u.className=e.trim(l)
}
}return this
},removeClass:function(b){
var j,
d,C,u,l,n,f;
if(e.isFunction(b))return this.each(function(j){
e(this).removeClass(b.call(this,j,this.className))
});
if(b&&"string"==typeof b||b===c){
j=(b||"").split(ha);
n=0;
for(f=this.length;
n<f;
n++)if(C=this[n],1===C.nodeType&&C.className){
d=(" "+C.className+" ").replace(Ob," ");
u=0;
for(l=j.length;
u<l;
u++)for(;
0<=d.indexOf(" "+j[u]+" ");
)d=d.replace(" "+j[u]+" "," ");
C.className=b?e.trim(d):""
}
}return this
},toggleClass:function(b,j){
var c=typeof b,d="boolean"==typeof j;
return e.isFunction(b)?this.each(function(c){
e(this).toggleClass(b.call(this,
c,this.className,j),j)
}):this.each(function(){
if("string"===c)for(var u,l=0,n=e(this),f=j,g=b.split(ha);
u=g[l++];
)f=d?f:!n.hasClass(u),n[f?"addClass":"removeClass"](u);
else if("undefined"===c||"boolean"===c)this.className&&e._data(this,"__className__",this.className),this.className=this.className||!1===b?"":e._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var j=0,c=this.length;
j<c;
j++)if(1===this[j].nodeType&&0<=(" "+this[j].className+" ").replace(Ob," ").indexOf(b))return!0;

return!1
},val:function(b){
var j,d,C,u=this[0];
if(arguments.length)return C=e.isFunction(b),this.each(function(d){
var v,u=e(this);
if(1===this.nodeType&&(C?v=b.call(this,d,u.val()):v=b,null==v?v="":"number"==typeof v?v+="":e.isArray(v)&&(v=e.map(v,function(b){
return null==b?"":b+""
})),j=e.valHooks[this.type]||e.valHooks[this.nodeName.toLowerCase()],!j||!("set"in j)||j.set(this,v,"value")===c))this.value=v
});
if(u)return j=e.valHooks[u.type]||e.valHooks[u.nodeName.toLowerCase()],j&&"get"in j&&(d=j.get(u,
"value"))!==c?d:(d=u.value,"string"==typeof d?d.replace(Qc,""):null==d?"":d)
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
var j,c,d=b.selectedIndex,u=[],l=b.options,n="select-one"===b.type;
if(0>d)return null;
b=n?d:0;
for(c=n?d+1:l.length;
b<c;
b++)if(j=l[b],j.selected&&(e.support.optDisabled?!j.disabled:null===j.getAttribute("disabled"))&&(!j.parentNode.disabled||!e.nodeName(j.parentNode,"optgroup"))){
j=e(j).val();

if(n)return j;
u.push(j)
}return n&&!u.length&&l.length?e(l[d]).val():u
},set:function(b,j){
var c=e.makeArray(j);
return e(b).find("option").each(function(){
this.selected=0<=e.inArray(e(this).val(),c)
}),c.length||(b.selectedIndex=-1),c
}
}
},attrFn:{

},attr:function(b,j,d,C){
var u,l,n=b.nodeType;
if(b&&!(3===n||8===n||2===n)){
if(C&&e.isFunction(e.fn[j]))return e(b)[j](d);
if("undefined"==typeof b.getAttribute)return e.prop(b,j,d);
(C=1!==n||!e.isXMLDoc(b))&&(j=j.toLowerCase(),l=e.attrHooks[j]||(Pb.test(j)?Mb:
da));
if(d!==c){
if(null===d){
e.removeAttr(b,j);
return
}return l&&"set"in l&&C&&(u=l.set(b,d,j))!==c?u:(b.setAttribute(j,d+""),d)
}return l&&"get"in l&&C&&null!==(u=l.get(b,j))?u:(u=b.getAttribute(j),null===u?c:u)
}
},removeAttr:function(b,j){
var c,d,l,f,n=0;
if(j&&1===b.nodeType)for(d=j.split(ha);
n<d.length;
n++)(l=d[n])&&(c=e.propFix[l]||l,f=Pb.test(l),f||e.attr(b,l,""),b.removeAttribute(Qb?l:c),f&&c in b&&(b[c]=!1))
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
return da&&e.nodeName(b,"button")?da.get(b,j):j in b?b.value:null
},set:function(b,j,c){
if(da&&e.nodeName(b,"button"))return da.set(b,j,c);
b.value=j
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",
usemap:"useMap",frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,j,d){
var C,l,f,n=b.nodeType;
if(b&&!(3===n||8===n||2===n))return f=1!==n||!e.isXMLDoc(b),f&&(j=e.propFix[j]||j,l=e.propHooks[j]),d!==c?l&&"set"in l&&(C=l.set(b,d,j))!==c?C:b[j]=d:l&&"get"in l&&null!==(C=l.get(b,j))?C:b[j]
},propHooks:{
tabIndex:{
get:function(b){
var j=b.getAttributeNode("tabindex");
return j&&j.specified?parseInt(j.value,10):Sc.test(b.nodeName)||Tc.test(b.nodeName)&&b.href?0:c
}
}
}
});
Mb={
get:function(b,
j){
var d,C=e.prop(b,j);
return!0===C||"boolean"!=typeof C&&(d=b.getAttributeNode(j))&&!1!==d.nodeValue?j.toLowerCase():c
},set:function(b,j,c){
var d;
return!1===j?e.removeAttr(b,c):(d=e.propFix[c]||c,d in b&&(b[d]=!0),b.setAttribute(c,c.toLowerCase())),c
}
};
Qb||(Nb={
name:!0,id:!0,coords:!0
},da=e.valHooks.button={
get:function(b,j){
var d;
return d=b.getAttributeNode(j),d&&(Nb[j]?""!==d.value:d.specified)?d.value:c
},set:function(b,j,c){
var d=b.getAttributeNode(c);
return d||(d=B.createAttribute(c),b.setAttributeNode(d)),
d.value=j+""
}
},e.each(["width","height"],function(b,j){
e.attrHooks[j]=e.extend(e.attrHooks[j],{
set:function(b,c){
if(""===c)return b.setAttribute(j,"auto"),c
}
})
}),e.attrHooks.contenteditable={
get:da.get,set:function(b,j,c){
""===j&&(j="false");
da.set(b,j,c)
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
var fb=/^(?:textarea|input|select)$/i,Rb=/^([^\.]*|)(?:\.(.+)|)$/,Uc=/(?:^|\s)hover(\.\S+|)\b/,Vc=/^key/,Wc=/^(?:mouse|contextmenu)|click/,Sb=/^(?:focusinfocus|focusoutblur)$/,Tb=function(b){
return e.event.special.hover?b:b.replace(Uc,"mouseenter$1 mouseleave$1")
};
e.event={
add:function(b,j,d,l,u){
var f,n,g,p,s,m,r,x,q;
if(!(3===b.nodeType||8===b.nodeType||!j||!d||!(f=e._data(b)))){
d.handler&&(r=d,d=r.handler,u=r.selector);

d.guid||(d.guid=e.guid++);
(g=f.events)||(f.events=g={

});
(n=f.handle)||(f.handle=n=function(b){
return"undefined"!=typeof e&&(!b||e.event.triggered!==b.type)?e.event.dispatch.apply(n.elem,arguments):c
},n.elem=b);
j=e.trim(Tb(j)).split(" ");
for(f=0;
f<j.length;
f++){
p=Rb.exec(j[f])||[];
s=p[1];
m=(p[2]||"").split(".").sort();
q=e.event.special[s]||{

};
s=(u?q.delegateType:q.bindType)||s;
q=e.event.special[s]||{

};
p=e.extend({
type:s,origType:p[1],data:l,handler:d,guid:d.guid,selector:u,needsContext:u&&e.expr.match.needsContext.test(u),
namespace:m.join(".")
},r);
x=g[s];
if(!x&&(x=g[s]=[],x.delegateCount=0,!q.setup||!1===q.setup.call(b,l,m,n)))b.addEventListener?b.addEventListener(s,n,!1):b.attachEvent&&b.attachEvent("on"+s,n);
q.add&&(q.add.call(b,p),p.handler.guid||(p.handler.guid=d.guid));
u?x.splice(x.delegateCount++,0,p):x.push(p);
e.event.global[s]=!0
}b=null
}
},global:{

},remove:function(b,j,c,d,l){
var f,n,g,p,s,m,r,x,q,D,A=e.hasData(b)&&e._data(b);
if(A&&(r=A.events)){
j=e.trim(Tb(j||"")).split(" ");
for(f=0;
f<j.length;
f++)if(n=Rb.exec(j[f])||
[],g=p=n[1],n=n[2],g){
x=e.event.special[g]||{

};
g=(d?x.delegateType:x.bindType)||g;
q=r[g]||[];
s=q.length;
n=n?RegExp("(^|\\.)"+n.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(m=0;
m<q.length;
m++)D=q[m],(l||p===D.origType)&&(!c||c.guid===D.guid)&&(!n||n.test(D.namespace))&&(!d||d===D.selector||"**"===d&&D.selector)&&(q.splice(m--,1),D.selector&&q.delegateCount--,x.remove&&x.remove.call(b,D));
0===q.length&&s!==q.length&&((!x.teardown||!1===x.teardown.call(b,n,A.handle))&&e.removeEvent(b,
g,A.handle),delete r[g])
}else for(g in r)e.event.remove(b,g+j[f],c,d,!0);
e.isEmptyObject(r)&&(delete A.handle,e.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(t,j,d,l){
if(!d||3!==d.nodeType&&8!==d.nodeType){
var u,f,n,g,p,s,m,r=t.type||t;
g=[];
if(!Sb.test(r+e.event.triggered)&&(0<=r.indexOf("!")&&(r=r.slice(0,-1),u=!0),0<=r.indexOf(".")&&(g=r.split("."),r=g.shift(),g.sort()),d&&!e.event.customEvent[r]||e.event.global[r]))if(t="object"==typeof t?t[e.expando]?
t:new e.Event(r,t):new e.Event(r),t.type=r,t.isTrigger=!0,t.exclusive=u,t.namespace=g.join("."),t.namespace_re=t.namespace?RegExp("(^|\\.)"+g.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,g=0>r.indexOf(":")?"on"+r:"",d){
if(t.result=c,t.target||(t.target=d),j=null!=j?e.makeArray(j):[],j.unshift(t),p=e.event.special[r]||{

},!(p.trigger&&!1===p.trigger.apply(d,j))){
m=[[d,p.bindType||r]];
if(!l&&!p.noBubble&&!e.isWindow(d)){
f=p.delegateType||r;
u=Sb.test(f+r)?d:d.parentNode;
for(n=d;
u;
u=u.parentNode)m.push([u,f]),
n=u;
n===(d.ownerDocument||B)&&m.push([n.defaultView||n.parentWindow||b,f])
}for(f=0;
f<m.length&&!t.isPropagationStopped();
f++)u=m[f][0],t.type=m[f][1],(s=(e._data(u,"events")||{

})[t.type]&&e._data(u,"handle"))&&s.apply(u,j),(s=g&&u[g])&&e.acceptData(u)&&s.apply&&!1===s.apply(u,j)&&t.preventDefault();
return t.type=r,!l&&!t.isDefaultPrevented()&&(!p._default||!1===p._default.apply(d.ownerDocument,j))&&("click"!==r||!e.nodeName(d,"a"))&&e.acceptData(d)&&g&&d[r]&&("focus"!==r&&"blur"!==r||0!==t.target.offsetWidth)&&
!e.isWindow(d)&&(n=d[g],n&&(d[g]=null),e.event.triggered=r,d[r](),e.event.triggered=c,n&&(d[g]=n)),t.result
}
}else for(f in d=e.cache,d)d[f].events&&d[f].events[r]&&e.event.trigger(t,j,d[f].handle.elem,!0)
}
},dispatch:function(t){
t=e.event.fix(t||b.event);
var j,d,l,f,g,n,p=(e._data(this,"events")||{

})[t.type]||[],s=p.delegateCount,m=ba.call(arguments),r=!t.exclusive&&!t.namespace,x=e.event.special[t.type]||{

},q=[];
m[0]=t;
t.delegateTarget=this;
if(!(x.preDispatch&&!1===x.preDispatch.call(this,t))){
if(s&&
(!t.button||"click"!==t.type))for(d=t.target;
d!=this;
d=d.parentNode||this)if(!0!==d.disabled||"click"!==t.type){
f={

};
g=[];
for(j=0;
j<s;
j++)l=p[j],n=l.selector,f[n]===c&&(f[n]=l.needsContext?0<=e(n,this).index(d):e.find(n,this,null,[d]).length),f[n]&&g.push(l);
g.length&&q.push({
elem:d,matches:g
})
}p.length>s&&q.push({
elem:this,matches:p.slice(s)
});
for(j=0;
j<q.length&&!t.isPropagationStopped();
j++){
f=q[j];
t.currentTarget=f.elem;
for(d=0;
d<f.matches.length&&!t.isImmediatePropagationStopped();
d++)if(l=f.matches[d],
r||!t.namespace&&!l.namespace||t.namespace_re&&t.namespace_re.test(l.namespace))t.data=l.data,t.handleObj=l,l=((e.event.special[l.origType]||{

}).handle||l.handler).apply(f.elem,m),l!==c&&(t.result=l,!1===l&&(t.preventDefault(),t.stopPropagation()))
}return x.postDispatch&&x.postDispatch.call(this,t),t.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,j){
return null==b.which&&(b.which=null!=j.charCode?j.charCode:j.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,j){
var d,e,l,f=j.button,n=j.fromElement;
return null==b.pageX&&null!=j.clientX&&(d=b.target.ownerDocument||B,e=d.documentElement,l=d.body,b.pageX=j.clientX+(e&&e.scrollLeft||l&&l.scrollLeft||0)-(e&&e.clientLeft||
l&&l.clientLeft||0),b.pageY=j.clientY+(e&&e.scrollTop||l&&l.scrollTop||0)-(e&&e.clientTop||l&&l.clientTop||0)),!b.relatedTarget&&n&&(b.relatedTarget=n===b.target?j.toElement:n),!b.which&&f!==c&&(b.which=f&1?1:f&2?3:f&4?2:0),b
}
},fix:function(b){
if(b[e.expando])return b;
var j,c,d=b,l=e.event.fixHooks[b.type]||{

},f=l.props?this.props.concat(l.props):this.props;
b=e.Event(d);
for(j=f.length;
j;
)c=f[--j],b[c]=d[c];
return b.target||(b.target=d.srcElement||B),3===b.target.nodeType&&(b.target=b.target.parentNode),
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
e.removeEvent=B.removeEventListener?function(b,j,c){
b.removeEventListener&&b.removeEventListener(j,c,!1)
}:function(b,j,c){
j="on"+j;
b.detachEvent&&("undefined"==typeof b[j]&&(b[j]=null),b.detachEvent(j,c))
};
e.Event=function(b,j){
if(this instanceof e.Event)b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?m:g):this.type=b,j&&e.extend(this,j),this.timeStamp=b&&b.timeStamp||e.now(),
this[e.expando]=!0;
else return new e.Event(b,j)
};
e.Event.prototype={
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

e.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(b,j){
e.event.special[b]={
delegateType:j,bindType:j,handle:function(b){
var c,t=b.relatedTarget,d=b.handleObj;
if(!t||t!==this&&!e.contains(this,t))b.type=d.origType,c=d.handler.apply(this,arguments),b.type=j;
return c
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
if(fb.test(this.nodeName)){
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
fb.test(b.nodeName)&&!e._data(b,"_change_attached")&&(e.event.add(b,"change._change",function(b){
this.parentNode&&!b.isSimulated&&!b.isTrigger&&
e.event.simulate("change",this.parentNode,b,!0)
}),e._data(b,"_change_attached",!0))
})
},handle:function(b){
var c=b.target;
if(this!==c||b.isSimulated||b.isTrigger||"radio"!==c.type&&"checkbox"!==c.type)return b.handleObj.handler.apply(this,arguments)
},teardown:function(){
return e.event.remove(this,"._change"),!fb.test(this.nodeName)
}
});
e.support.focusinBubbles||e.each({
focus:"focusin",blur:"focusout"
},function(b,c){
var d=0,l=function(b){
e.event.simulate(c,b.target,e.event.fix(b),!0)
};
e.event.special[c]=
{
setup:function(){
0===d++&&B.addEventListener(b,l,!0)
},teardown:function(){
0===--d&&B.removeEventListener(b,l,!0)
}
}
});
e.fn.extend({
on:function(b,j,d,l,f){
var z,n;
if("object"==typeof b){
"string"!=typeof j&&(d=d||j,j=c);
for(n in b)this.on(n,j,d,b[n],f);
return this
}null==d&&null==l?(l=j,d=j=c):null==l&&("string"==typeof j?(l=d,d=c):(l=d,d=j,j=c));
if(!1===l)l=g;
else if(!l)return this;
return 1===f&&(z=l,l=function(b){
return e().off(b),z.apply(this,arguments)
},l.guid=z.guid||(z.guid=e.guid++)),this.each(function(){
e.event.add(this,
b,l,d,j)
})
},one:function(b,c,d,e){
return this.on(b,c,d,e,1)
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
b.guid||e.guid++,l=0,f=function(d){
var v=(e._data(this,"lastToggle"+b.guid)||0)%l;
return e._data(this,"lastToggle"+b.guid,v+1),d.preventDefault(),c[v].apply(this,arguments)||!1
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
e.fn[c]=function(b,d){
return null==d&&(d=b,b=null),0<arguments.length?this.on(c,null,b,d):this.trigger(c)
};
Vc.test(c)&&(e.event.fixHooks[c]=e.event.keyHooks);
Wc.test(c)&&(e.event.fixHooks[c]=e.event.mouseHooks)
});
var Xc=b,F=function(b,c,d,e){
d=d||[];
c=c||W;
var l,f,n,g,p=c.nodeType;
if(!b||"string"!=typeof b)return d;
if(1!==p&&9!==p)return[];
n=Ma(c);
if(!n&&!e&&(l=Yc.exec(b)))if(g=l[1])if(9===p){
f=c.getElementById(g);
if(!f||!f.parentNode)return d;
if(f.id===g)return d.push(f),d
}else{
if(c.ownerDocument&&
(f=c.ownerDocument.getElementById(g))&&Ub(c,f)&&f.id===g)return d.push(f),d
}else{
if(l[2])return qa.apply(d,ra.call(c.getElementsByTagName(b),0)),d;
if((g=l[3])&&Vb&&c.getElementsByClassName)return qa.apply(d,ra.call(c.getElementsByClassName(g),0)),d
}return gb(b.replace(Na,"$1"),c,d,e,n)
},xa=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===b
}
},Wb=function(b){
return function(c){
var d=c.nodeName.toLowerCase();
return("input"===d||"button"===d)&&c.type===b
}
},ka=function(b){
return Z(function(c){
return c=
+c,Z(function(d,e){
for(var l,f=b([],d.length,c),n=f.length;
n--;
)d[l=f[n]]&&(d[l]=!(e[l]=d[l]))
})
})
},Oa=function(b,c,d){
if(b===c)return d;
for(b=b.nextSibling;
b;
){
if(b===c)return-1;
b=b.nextSibling
}return 1
},Qa=function(b,c){
var d,e,l,f,n,g,p;
if(n=Xb[N][b])return c?0:n.slice(0);
n=b;
g=[];
for(p=H.preFilter;
n;
){
if(!d||(e=Zc.exec(n)))e&&(n=n.slice(e[0].length)),g.push(l=[]);
d=!1;
if(e=$c.exec(n))l.push(d=new Yb(e.shift())),n=n.slice(d.length),d.type=e[0].replace(Na," ");
for(f in H.filter)(e=Pa[f].exec(n))&&
(!p[f]||(e=p[f](e,W,!0)))&&(l.push(d=new Yb(e.shift())),n=n.slice(d.length),d.type=f,d.matches=e);
if(!d)break
}return c?n.length:n?F.error(b):Xb(b,g).slice(0)
},ib=function(b,c,d){
var e=c.dir,l=d&&"parentNode"===c.dir,f=ad++;
return c.first?function(c,j,d){
for(;
c=c[e];
)if(l||1===c.nodeType)return b(c,j,d)
}:function(c,j,d){
if(d)for(;
c=c[e];
){
if((l||1===c.nodeType)&&b(c,j,d))return c
}else for(var v,g=ya+" "+f+" ",p=g+hb;
c=c[e];
)if(l||1===c.nodeType){
if((v=c[N])===p)return c.sizset;
if("string"==typeof v&&
0===v.indexOf(g)){
if(c.sizset)return c
}else{
c[N]=p;
if(b(c,j,d))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},jb=function(b){
return 1<b.length?function(c,d,e){
for(var l=b.length;
l--;
)if(!b[l](c,d,e))return!1;
return!0
}:b[0]
},Ra=function(b,c,d,e,l){
for(var f,n=[],g=0,p=b.length,s=null!=c;
g<p;
g++)if(f=b[g])if(!d||d(f,e,l))n.push(f),s&&c.push(g);
return n
},kb=function(b,c,d,e,l,f){
return e&&!e[N]&&(e=kb(e)),l&&!l[N]&&(l=kb(l,f)),Z(function(f,g,p,z){
if(!f||!l){
var s,m,r=[],x=[],q=g.length;
if(!(m=f)){
m=c||"*";
var D=
p.nodeType?[p]:p,A=[];
s=0;
for(var y=D.length;
s<y;
s++)F(m,D[s],A,f);
m=A
}D=b&&(f||!c)?Ra(m,r,b,p,z):m;
A=d?l||(f?b:q||e)?[]:g:D;
d&&d(D,A,p,z);
if(e){
m=Ra(A,x);
e(m,[],p,z);
for(p=m.length;
p--;
)if(s=m[p])A[x[p]]=!(D[x[p]]=s)
}if(f)for(p=b&&A.length;
p--;
){
if(s=A[p])f[r[p]]=!(g[r[p]]=s)
}else A=Ra(A===g?A.splice(q,A.length):A),l?l(null,g,A,z):qa.apply(g,A)
}
})
},lb=function(b){
var c,d,e,l=b.length,f=H.relative[b[0].type];
d=f||H.relative[" "];
for(var n=f?1:0,g=ib(function(b){
return b===c
},d,!0),p=ib(function(b){
return-1<
Zb.call(c,b)
},d,!0),s=[function(b,d,t){
return!f&&(t||d!==Sa)||((c=d).nodeType?g(b,d,t):p(b,d,t))
}];
n<l;
n++)if(d=H.relative[b[n].type])s=[ib(jb(s),d)];
else{
d=H.filter[b[n].type].apply(null,b[n].matches);
if(d[N]){
for(e=++n;
e<l&&!H.relative[b[e].type];
e++);
return kb(1<n&&jb(s),1<n&&b.slice(0,n-1).join("").replace(Na,"$1"),d,n<e&&lb(b.slice(n,e)),e<l&&lb(b=b.slice(e)),e<l&&b.join(""))
}s.push(d)
}return jb(s)
},gb=function(b,c,d,e,l){
var f,n,g,p,s=Qa(b);
if(!e&&1===s.length){
n=s[0]=s[0].slice(0);
if(2<n.length&&
"ID"===(g=n[0]).type&&9===c.nodeType&&!l&&H.relative[n[1].type]){
c=H.find.ID(g.matches[0].replace(la,""),c,l)[0];
if(!c)return d;
b=b.slice(n.shift().length)
}for(f=Pa.POS.test(b)?-1:n.length-1;
0<=f;
f--){
g=n[f];
if(H.relative[p=g.type])break;
if(p=H.find[p])if(e=p(g.matches[0].replace(la,""),mb.test(n[0].type)&&c.parentNode||c,l)){
n.splice(f,1);
b=e.length&&n.join("");
if(!b)return qa.apply(d,ra.call(e,0)),d;
break
}
}
}return nb(b,s)(e,c,l,d,mb.test(b)),d
},$b=function(){

},hb,ob,H,Ta,Ma,Ub,nb,pb,za,Sa,ac=!0,
N=("sizcache"+Math.random()).replace(".",""),Yb=String,W=Xc.document,V=W.documentElement,ya=0,ad=0,bd=[].pop,qa=[].push,ra=[].slice,Zb=[].indexOf||function(b){
for(var c=0,d=this.length;
c<d;
c++)if(this[c]===b)return c;
return-1
},Z=function(b,c){
return b[N]=null==c||c,b
},qb=function(){
var b={

},c=[];
return Z(function(d,e){
return c.push(d)>H.cacheLength&&delete b[c.shift()],b[d]=e
},b)
},bc=qb(),Xb=qb(),cc=qb(),dc="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",rb=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+dc+")|[^:]|\\\\.)*|.*))\\)|)",Na=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Zc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,$c=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,cd=RegExp(rb),Yc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,mb=/[\x20\t\r\n\f]*[+~]/,dd=/h\d/i,ed=/input|select|textarea|button/i,la=/\\(?!\\)/g,
Pa={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+dc),PSEUDO:RegExp("^"+rb),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
"i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)","i")
},ea=function(b){
var c=W.createElement("div");
try{
return b(c)
}catch(d){
return!1
}finally{

}
},fd=ea(function(b){
return b.appendChild(W.createComment("")),!b.getElementsByTagName("*").length
}),gd=ea(function(b){
return b.innerHTML="<a href='#'></a>",b.firstChild&&"undefined"!==typeof b.firstChild.getAttribute&&"#"===b.firstChild.getAttribute("href")
}),
hd=ea(function(b){
b.innerHTML="<select></select>";
b=typeof b.lastChild.getAttribute("multiple");
return"boolean"!==b&&"string"!==b
}),Vb=ea(function(b){
return b.innerHTML="<div class='hidden e'></div><div class='hidden'></div>",!b.getElementsByClassName||!b.getElementsByClassName("e").length?!1:(b.lastChild.className="e",2===b.getElementsByClassName("e").length)
}),id=ea(function(b){
b.id=N+0;
b.innerHTML="<a name='"+N+"'></a><div name='"+N+"'></div>";
V.insertBefore(b,V.firstChild);
var c=W.getElementsByName&&
W.getElementsByName(N).length===2+W.getElementsByName(N+0).length;
return ob=!W.getElementById(N),V.removeChild(b),c
});
try{
ra.call(V.childNodes,0)[0].nodeType
}catch(Sd){
ra=function(b){
for(var c,d=[];
c=this[b];
b++)d.push(c);
return d
}
}F.matches=function(b,c){
return F(b,null,null,c)
};
F.matchesSelector=function(b,c){
return 0<F(c,null,null,[b]).length
};
Ta=F.getText=function(b){
var c,d="",e=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)d+=Ta(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[e];
e++)d+=Ta(c);
return d
};
Ma=F.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Ub=F.contains=V.contains?function(b,c){
var d=9===b.nodeType?b.documentElement:b,e=c&&c.parentNode;
return b===e||!(!e||!(1===e.nodeType&&d.contains&&d.contains(e)))
}:V.compareDocumentPosition?function(b,c){
return c&&!!(b.compareDocumentPosition(c)&16)
}:function(b,c){
for(;
c=c.parentNode;
)if(c===b)return!0;

return!1
};
F.attr=function(b,c){
var d,e=Ma(b);
return e||(c=c.toLowerCase()),(d=H.attrHandle[c])?d(b):e||hd?b.getAttribute(c):(d=b.getAttributeNode(c),d?"boolean"==typeof b[c]?b[c]?c:null:d.specified?d.value:null:null)
};
H=F.selectors={
cacheLength:50,createPseudo:Z,match:Pa,attrHandle:gd?{

}:{
href:function(b){
return b.getAttribute("href",2)
},type:function(b){
return b.getAttribute("type")
}
},find:{
ID:ob?function(b,c,d){
if("undefined"!==typeof c.getElementById&&!d)return(b=c.getElementById(b))&&b.parentNode?
[b]:[]
}:function(b,c,d){
if("undefined"!==typeof c.getElementById&&!d)return(c=c.getElementById(b))?c.id===b||"undefined"!==typeof c.getAttributeNode&&c.getAttributeNode("id").value===b?[c]:void 0:[]
},TAG:fd?function(b,c){
if("undefined"!==typeof c.getElementsByTagName)return c.getElementsByTagName(b)
}:function(b,c){
var d=c.getElementsByTagName(b);
if("*"===b){
for(var e,l=[],f=0;
e=d[f];
f++)1===e.nodeType&&l.push(e);
return l
}return d
},NAME:id&&function(b,c){
if("undefined"!==typeof c.getElementsByName)return c.getElementsByName(name)
},
CLASS:Vb&&function(b,c,d){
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
return b[1]=b[1].replace(la,""),b[3]=(b[4]||b[5]||"").replace(la,""),"~="===b[2]&&(b[3]=" "+b[3]+" "),b.slice(0,4)
},CHILD:function(b){
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||F.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&F.error(b[0]),b
},PSEUDO:function(b){
var c,d;
if(Pa.CHILD.test(b[0]))return null;
if(b[3])b[2]=b[3];
else if(c=b[4])cd.test(c)&&(d=Qa(c,!0))&&(d=c.indexOf(")",c.length-d)-c.length)&&(c=c.slice(0,d),b[0]=b[0].slice(0,d)),b[2]=c;
return b.slice(0,3)
}
},filter:{
ID:ob?function(b){
return b=b.replace(la,""),function(c){
return c.getAttribute("id")===b
}
}:function(b){
return b=b.replace(la,""),function(c){
return(c="undefined"!==typeof c.getAttributeNode&&
c.getAttributeNode("id"))&&c.value===b
}
},TAG:function(b){
return"*"===b?function(){
return!0
}:(b=b.replace(la,"").toLowerCase(),function(c){
return c.nodeName&&c.nodeName.toLowerCase()===b
})
},CLASS:function(b){
var c=bc[N][b];
return c||(c=bc(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
return c.test(b.className||"undefined"!==typeof b.getAttribute&&b.getAttribute("class")||"")
}
},ATTR:function(b,c,d){
return function(e){
e=F.attr(e,b);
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
var d,e=H.pseudos[b]||H.setFilters[b.toLowerCase()]||F.error("unsupported pseudo: "+b);
return e[N]?e(c):1<e.length?(d=[b,b,"",c],H.setFilters.hasOwnProperty(b.toLowerCase())?Z(function(b,d){
for(var t,l=e(b,c),f=l.length;
f--;
)t=Zb.call(b,l[f]),b[t]=!(d[t]=l[f])
}):function(b){
return e(b,0,d)
}):e
}
},pseudos:{
not:Z(function(b){
var c=[],d=[],e=nb(b.replace(Na,"$1"));

return e[N]?Z(function(b,c,d,j){
j=e(b,null,j,[]);
for(var t=b.length;
t--;
)if(d=j[t])b[t]=!(c[t]=d)
}):function(b,t,l){
return c[0]=b,e(c,null,l,d),!d.pop()
}
}),has:Z(function(b){
return function(c){
return 0<F(b,c).length
}
}),contains:Z(function(b){
return function(c){
return-1<(c.textContent||c.innerText||Ta(c)).indexOf(b)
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
},radio:xa("radio"),checkbox:xa("checkbox"),
file:xa("file"),password:xa("password"),image:xa("image"),submit:Wb("submit"),reset:Wb("reset"),button:function(b){
var c=b.nodeName.toLowerCase();
return"input"===c&&"button"===b.type||"button"===c
},input:function(b){
return ed.test(b.nodeName)
},focus:function(b){
var c=b.ownerDocument;
return b===c.activeElement&&(!c.hasFocus||c.hasFocus())&&(!!b.type||!!b.href)
},active:function(b){
return b===b.ownerDocument.activeElement
},first:ka(function(){
return[0]
}),last:ka(function(b,c){
return[c-1]
}),eq:ka(function(b,
c,d){
return[0>d?d+c:d]
}),even:ka(function(b,c){
for(var d=0;
d<c;
d+=2)b.push(d);
return b
}),odd:ka(function(b,c){
for(var d=1;
d<c;
d+=2)b.push(d);
return b
}),lt:ka(function(b,c,d){
for(c=0>d?d+c:d;
0<=--c;
)b.push(c);
return b
}),gt:ka(function(b,c,d){
for(d=0>d?d+c:d;
++d<c;
)b.push(d);
return b
})
}
};
pb=V.compareDocumentPosition?function(b,c){
return b===c?(za=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return za=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var d,e,l=[],f=[];
d=b.parentNode;
e=c.parentNode;
var n=d;
if(d===e)return Oa(b,c);
if(!d)return-1;
if(!e)return 1;
for(;
n;
)l.unshift(n),n=n.parentNode;
for(n=e;
n;
)f.unshift(n),n=n.parentNode;
d=l.length;
e=f.length;
for(n=0;
n<d&&n<e;
n++)if(l[n]!==f[n])return Oa(l[n],f[n]);
return n===d?Oa(b,f[n],-1):Oa(l[n],c,1)
};
[0,0].sort(pb);
ac=!za;
F.uniqueSort=function(b){
var c,d=1;
za=ac;
b.sort(pb);
if(za)for(;
c=b[d];
d++)c===b[d-1]&&b.splice(d--,1);

return b
};
F.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
nb=F.compile=function(b,c){
var d,e=[],l=[],f=cc[N][b];
if(!f){
c||(c=Qa(b));
for(d=c.length;
d--;
)f=lb(c[d]),f[N]?e.push(f):l.push(f);
var n=0<e.length,g=0<l.length,p=function(b,c,d,j,t){
var f,v,s=[],z=0,m="0",r=b&&[],x=null!=t,q=Sa,D=b||g&&H.find.TAG("*",t&&c.parentNode||c),A=ya+=null==q?1:Math.E;
for(x&&(Sa=c!==W&&c,hb=p.el);
null!=(t=D[m]);
m++){
if(g&&t){
for(f=0;
v=l[f];
f++)if(v(t,c,d)){
j.push(t);
break
}x&&(ya=A,hb=
++p.el)
}n&&((t=!v&&t)&&z--,b&&r.push(t))
}z+=m;
if(n&&m!==z){
for(f=0;
v=e[f];
f++)v(r,s,c,d);
if(b){
if(0<z)for(;
m--;
)!r[m]&&!s[m]&&(s[m]=bd.call(j));
s=Ra(s)
}qa.apply(j,s);
x&&!b&&0<s.length&&1<z+e.length&&F.uniqueSort(j)
}return x&&(ya=A,Sa=q),r
};
d=(p.el=0,n?Z(p):p);
f=cc(b,d)
}return f
};
if(W.querySelectorAll){
var ec,jd=gb,kd=/'|\\/g,ld=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,aa=[":focus"],Ua=[":active",":focus"],Va=V.matchesSelector||V.mozMatchesSelector||V.webkitMatchesSelector||V.oMatchesSelector||
V.msMatchesSelector;
ea(function(b){
b.innerHTML="<select><option selected=''></option></select>";
b.querySelectorAll("[selected]").length||aa.push("\\[[\\x20\\t\\r\\n\\f]*(?:checked|disabled|ismap|multiple|readonly|selected|value)");
b.querySelectorAll(":checked").length||aa.push(":checked")
});
ea(function(b){
b.innerHTML="<p test=''></p>";
b.querySelectorAll("[test^='']").length&&aa.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:\"\"|'')");
b.innerHTML="<input type='hidden'/>";
b.querySelectorAll(":enabled").length||
aa.push(":enabled",":disabled")
});
aa=RegExp(aa.join("|"));
gb=function(b,c,d,e,l){
if(!e&&!l&&(!aa||!aa.test(b))){
var f,n,g=!0,p=N;
n=c;
f=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
f=Qa(b);
(g=c.getAttribute("id"))?p=g.replace(kd,"\\$&"):c.setAttribute("id",p);
p="[id='"+p+"'] ";
for(n=f.length;
n--;
)f[n]=p+f[n].join("");
n=mb.test(b)&&c.parentNode||c;
f=f.join(",")
}if(f)try{
return qa.apply(d,ra.call(n.querySelectorAll(f),0)),d
}catch(s){

}finally{
g||c.removeAttribute("id")
}
}return jd(b,
c,d,e,l)
};
Va&&(ea(function(b){
ec=Va.call(b,"div");
try{
Va.call(b,"[test!='']:sizzle"),Ua.push("!=",rb)
}catch(c){

}
}),Ua=RegExp(Ua.join("|")),F.matchesSelector=function(b,c){
c=c.replace(ld,"='$1']");
if(!Ma(b)&&!Ua.test(c)&&(!aa||!aa.test(c)))try{
var d=Va.call(b,c);
if(d||ec||b.document&&11!==b.document.nodeType)return d
}catch(e){

}return 0<F(c,null,null,[b]).length
})
}H.pseudos.nth=H.pseudos.eq;
H.filters=$b.prototype=H.pseudos;
H.setFilters=new $b;
F.attr=e.attr;
e.find=F;
e.expr=F.selectors;
e.expr[":"]=e.expr.pseudos;

e.unique=F.uniqueSort;
e.text=F.getText;
e.isXMLDoc=F.isXML;
e.contains=F.contains;
var md=/Until$/,nd=/^(?:parents|prev(?:Until|All))/,wc=/^.[^:#\[\.,]*$/,fc=e.expr.match.needsContext,od={
children:!0,contents:!0,next:!0,prev:!0
};
e.fn.extend({
find:function(b){
var c,d,l,f,g,n,p=this;
if("string"!=typeof b)return e(b).filter(function(){
c=0;
for(d=p.length;
c<d;
c++)if(e.contains(p[c],this))return!0
});
n=this.pushStack("","find",b);
c=0;
for(d=this.length;
c<d;
c++)if(l=n.length,e.find(b,this[c],n),0<c)for(f=l;
f<
n.length;
f++)for(g=0;
g<l;
g++)if(n[g]===n[f]){
n.splice(f--,1);
break
}return n
},has:function(b){
var c,d=e(b,this),l=d.length;
return this.filter(function(){
for(c=0;
c<l;
c++)if(e.contains(this,d[c]))return!0
})
},not:function(b){
return this.pushStack(r(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(r(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?fc.test(b)?0<=e(b,this.context).index(this[0]):0<e.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,
l=0,f=this.length,g=[],n=fc.test(b)||"string"!=typeof b?e(b,c||this.context):0;
l<f;
l++)for(d=this[l];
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
var d="string"==typeof b?e(b,c):e.makeArray(b&&
b.nodeType?[b]:b),l=e.merge(this.get(),d);
return this.pushStack(q(d[0])||q(l[0])?l:e.unique(l))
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
e.fn[b]=function(d,l){
var f=e.map(this,c,d);
return md.test(b)||
(l=d),l&&"string"==typeof l&&(f=e.filter(l,f)),f=1<this.length&&!od[b]?e.unique(f):f,1<this.length&&nd.test(b)&&(f=f.reverse()),this.pushStack(f,b,ba.call(arguments).join(","))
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
var yb="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",pd=/ jQuery\d+="(?:null|\d+)"/g,sb=/^\s+/,gc=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,hc=/<([\w:]+)/,qd=/<tbody/i,rd=/<|&#?\w+;
/,sd=/<(?:script|style|link)/i,td=/<(?:script|object|embed|option|style)/i,tb=RegExp("<(?:"+yb+")[\\s/>]","i"),zb=/^(?:checkbox|radio)$/,
ic=/checked\s*(?:[^=]|=\s*.checked.)/i,ud=/\/(java|ecma)script/i,vd=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,U={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},jc=x(B),ub=jc.appendChild(B.createElement("div"));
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

},l=0,f=this.length;
if(b===c)return 1===d.nodeType?d.innerHTML.replace(pd,""):c;
if("string"==typeof b&&!sd.test(b)&&(e.support.htmlSerialize||!tb.test(b))&&(e.support.leadingWhitespace||!sb.test(b))&&
!U[(hc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(gc,"<$1></$2>");
try{
for(;
l<f;
l++)d=this[l]||{

},1===d.nodeType&&(e.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(t){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return q(this[0])?this.length?this.pushStack(e(e.isFunction(b)?b():b),"replaceWith",b):this:e.isFunction(b)?this.each(function(c){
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
var f,g,p,n=0,s=b[0],m=[],r=this.length;
if(!e.support.checkClone&&1<r&&"string"==typeof s&&ic.test(s))return this.each(function(){
e(this).domManip(b,d,l)
});
if(e.isFunction(s))return this.each(function(f){
var g=e(this);
b[0]=s.call(this,f,d?g.html():c);
g.domManip(b,d,l)
});
if(this[0]){
f=e.buildFragment(b,this,m);
p=f.fragment;

g=p.firstChild;
1===p.childNodes.length&&(p=g);
if(g){
d=d&&e.nodeName(g,"tr");
for(f=f.cacheable||r-1;
n<r;
n++)l.call(d&&e.nodeName(this[n],"table")?this[n].getElementsByTagName("tbody")[0]||this[n].appendChild(this[n].ownerDocument.createElement("tbody")):this[n],n===f?p:e.clone(p,!0,!0))
}p=g=null;
m.length&&e.each(m,function(b,c){
c.src?e.ajax?e.ajax({
url:c.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):e.error("no ajax"):e.globalEval((c.text||c.textContent||c.innerHTML||"").replace(vd,
""));
c.parentNode&&c.parentNode.removeChild(c)
})
}return this
}
});
e.buildFragment=function(b,d,l){
var f,g,p,n=b[0];
return d=d||B,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof n&&512>n.length&&d===B&&"<"===n.charAt(0)&&!td.test(n)&&(e.support.checkClone||!ic.test(n))&&(e.support.html5Clone||!tb.test(n))&&(g=!0,f=e.fragments[n],p=f!==c),f||(f=d.createDocumentFragment(),e.clean(b,d,f,l),g&&(e.fragments[n]=p&&f)),{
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
var n=d.length;
l=1===this.length&&this[0].parentNode;
if((null==l||l&&11===l.nodeType&&1===l.childNodes.length)&&1===n)return d[c](this[0]),this;
for(;
f<n;
f++)l=(0<f?this.clone(!0):this).get(),e(d[f])[c](l),g=g.concat(l);
return this.pushStack(g,b,d.selector)
}
});
e.extend({
clone:function(b,c,d){
var f,g,s,n;
e.support.html5Clone||e.isXMLDoc(b)||!tb.test("<"+b.nodeName+
">")?n=b.cloneNode(!0):(ub.innerHTML=b.outerHTML,ub.removeChild(n=ub.firstChild));
if((!e.support.noCloneEvent||!e.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!e.isXMLDoc(b)){
l(b,n);
f=p(b);
g=p(n);
for(s=0;
f[s];
++s)g[s]&&l(f[s],g[s])
}if(c&&(A(b,n),d)){
f=p(b);
g=p(n);
for(s=0;
f[s];
++s)A(f[s],g[s])
}return n
},clean:function(b,c,d,l){
var f,g,n,p,m,r,q,A=c===B&&jc,D=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=B;
for(f=0;
null!=(n=b[f]);
f++)if("number"==typeof n&&(n+=""),n){
if("string"==
typeof n)if(rd.test(n)){
A=A||x(c);
r=c.createElement("div");
A.appendChild(r);
n=n.replace(gc,"<$1></$2>");
g=(hc.exec(n)||["",""])[1].toLowerCase();
p=U[g]||U._default;
m=p[0];
for(r.innerHTML=p[1]+n+p[2];
m--;
)r=r.lastChild;
if(!e.support.tbody){
m=qd.test(n);
p="table"===g&&!m?r.firstChild&&r.firstChild.childNodes:"<table>"===p[1]&&!m?r.childNodes:[];
for(g=p.length-1;
0<=g;
--g)e.nodeName(p[g],"tbody")&&!p[g].childNodes.length&&p[g].parentNode.removeChild(p[g])
}!e.support.leadingWhitespace&&sb.test(n)&&r.insertBefore(c.createTextNode(sb.exec(n)[0]),
r.firstChild);
n=r.childNodes;
r.parentNode.removeChild(r)
}else n=c.createTextNode(n);
n.nodeType?D.push(n):e.merge(D,n)
}r&&(n=r=A=null);
if(!e.support.appendChecked)for(f=0;
null!=(n=D[f]);
f++)e.nodeName(n,"input")?s(n):"undefined"!=typeof n.getElementsByTagName&&e.grep(n.getElementsByTagName("input"),s);
if(d){
b=function(b){
if(!b.type||ud.test(b.type))return l?l.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(f=0;
null!=(n=D[f]);
f++)if(!e.nodeName(n,"script")||!b(n))d.appendChild(n),
"undefined"!=typeof n.getElementsByTagName&&(q=e.grep(e.merge([],n.getElementsByTagName("script")),b),D.splice.apply(D,[f+1,0].concat(q)),f+=q.length)
}return D
},cleanData:function(b,c){
for(var d,l,f,g,n=0,p=e.expando,s=e.cache,m=e.support.deleteExpando,r=e.event.special;
null!=(f=b[n]);
n++)if(c||e.acceptData(f))if(d=(l=f[p])&&s[l]){
if(d.events)for(g in d.events)r[g]?e.event.remove(f,g):e.removeEvent(f,g,d.handle);
s[l]&&(delete s[l],m?delete f[p]:f.removeAttribute?f.removeAttribute(p):f[p]=null,e.deletedIds.push(l))
}
}
});

var Wa,fa;
e.uaMatch=function(b){
b=b.toLowerCase();
b=/(chrome)[ \/]([\w.]+)/.exec(b)||/(webkit)[ \/]([\w.]+)/.exec(b)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(b)||/(msie) ([\w.]+)/.exec(b)||0>b.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(b)||[];
return{
browser:b[1]||"",version:b[2]||"0"
}
};
Wa=e.uaMatch(Bc.userAgent);
fa={

};
Wa.browser&&(fa[Wa.browser]=!0,fa.version=Wa.version);
fa.chrome?fa.webkit=!0:fa.webkit&&(fa.safari=!0);
e.browser=fa;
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
var c=b(B);
return b
};
var Q,na,oa,vb=/alpha\([^)]*\)/i,wd=/opacity=([^)]*)/,xd=/^(top|right|bottom|left)$/,yd=/^(none|table(?!-c[ea]).+)/,kc=/^margin/,xc=RegExp("^("+Ga+")(.*)$","i"),Aa=RegExp("^("+Ga+")(?!px)[a-z%]+$","i"),zd=RegExp("^([-+])=("+Ga+")","i"),$a={

},Ad={
position:"absolute",
visibility:"hidden",display:"block"
},lc={
letterSpacing:0,fontWeight:400
},ga=["Top","Right","Bottom","Left"],Ab=["Webkit","O","Moz","ms"],Bd=e.fn.toggle;
e.fn.extend({
css:function(b,d){
return e.access(this,function(b,d,j){
return j!==c?e.style(b,d,j):e.css(b,d)
},b,d,1<arguments.length)
},show:function(){
return G(this,!0)
},hide:function(){
return G(this)
},toggle:function(b,c){
var d="boolean"==typeof b;
return e.isFunction(b)&&e.isFunction(c)?Bd.apply(this,arguments):this.each(function(){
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
var d=Q(b,"opacity");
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
var g,p,n,s=e.camelCase(d),m=b.style;
d=e.cssProps[s]||(e.cssProps[s]=D(m,s));
n=e.cssHooks[d]||e.cssHooks[s];
if(l===c)return n&&"get"in n&&(g=n.get(b,
!1,f))!==c?g:m[d];
p=typeof l;
"string"===p&&(g=zd.exec(l))&&(l=(g[1]+1)*g[2]+parseFloat(e.css(b,d)),p="number");
if(!(null==l||"number"===p&&isNaN(l)))if("number"===p&&!e.cssNumber[s]&&(l+="px"),!n||!("set"in n)||(l=n.set(b,l,f))!==c)try{
m[d]=l
}catch(r){

}
}
},css:function(b,d,l,f){
var g,p,n,s=e.camelCase(d);
return d=e.cssProps[s]||(e.cssProps[s]=D(b.style,s)),n=e.cssHooks[d]||e.cssHooks[s],n&&"get"in n&&(g=n.get(b,!0,f)),g===c&&(g=Q(b,d)),"normal"===g&&d in lc&&(g=lc[d]),l||f!==c?(p=parseFloat(g),l||
e.isNumeric(p)?p||0:g):g
},swap:function(b,c,d){
var e,l={

};
for(e in c)l[e]=b.style[e],b.style[e]=c[e];
d=d.call(b);
for(e in c)b.style[e]=l[e];
return d
}
});
b.getComputedStyle?Q=function(c,d){
var l,f,g,p,n=b.getComputedStyle(c,null),s=c.style;
return n&&(l=n[d],""===l&&!e.contains(c.ownerDocument,c)&&(l=e.style(c,d)),Aa.test(l)&&kc.test(d)&&(f=s.width,g=s.minWidth,p=s.maxWidth,s.minWidth=s.maxWidth=s.width=l,l=n.width,s.width=f,s.minWidth=g,s.maxWidth=p)),l
}:B.documentElement.currentStyle&&(Q=function(b,
c){
var d,e,l=b.currentStyle&&b.currentStyle[c],f=b.style;
return null==l&&f&&f[c]&&(l=f[c]),Aa.test(l)&&!xd.test(c)&&(d=f.left,e=b.runtimeStyle&&b.runtimeStyle.left,e&&(b.runtimeStyle.left=b.currentStyle.left),f.left="fontSize"===c?"1em":l,l=f.pixelLeft+"px",f.left=d,e&&(b.runtimeStyle.left=e)),""===l?"auto":l
});
e.each(["height","width"],function(b,c){
e.cssHooks[c]={
get:function(b,d,l){
if(d)return 0===b.offsetWidth&&yd.test(Q(b,"display"))?e.swap(b,Ad,function(){
return L(b,c,l)
}):L(b,c,l)
},set:function(b,
d,l){
return E(b,d,l?Za(b,c,l,e.support.boxSizing&&"border-box"===e.css(b,"boxSizing")):0)
}
}
});
e.support.opacity||(e.cssHooks.opacity={
get:function(b,c){
return wd.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var d=b.style,l=b.currentStyle,f=e.isNumeric(c)?"alpha(opacity="+100*c+")":"",g=l&&l.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===e.trim(g.replace(vb,""))&&d.removeAttribute&&(d.removeAttribute("filter"),l&&!l.filter)))d.filter=
vb.test(g)?g.replace(vb,f):g+" "+f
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
return Aa.test(l)?e(b).position()[c]+"px":l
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
var e="string"==typeof d?d.split(" "):[d],l={

};
for(d=0;
4>d;
d++)l[b+ga[d]+c]=e[d]||e[d-2]||e[0];
return l
}
};
kc.test(b)||(e.cssHooks[b+c].set=E)
});
var Cd=/%20/g,yc=/\[\]$/,mc=/\r?\n/g,Dd=/^(?:color|date|datetime|datetime-local|email|hidden|month|number|password|range|search|tel|text|time|url|week)$/i,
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
name:c.name,value:b.replace(mc,"\r\n")
}
}):{
name:c.name,value:d.replace(mc,"\r\n")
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
else for(l in b)P(l,b[l],d,g);
return f.join("&").replace(Cd,"+")
};
var sa,ma,Fd=/#.*$/,Gd=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Hd=/^(?:GET|HEAD)$/,Id=/^\/\//,nc=/\?/,Jd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Kd=/([?&])_=[^&]*/,oc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,pc=e.fn.load,ab={

},qc={

},rc=["*/"]+["*"];
try{
ma=Ac.href
}catch(Td){
ma=B.createElement("a"),ma.href="",ma=ma.href
}sa=oc.exec(ma.toLowerCase())||[];
e.fn.load=function(b,d,l){
if("string"!=typeof b&&pc)return pc.apply(this,arguments);
if(!this.length)return this;
var f,g,p,n=this,s=b.indexOf(" ");
return 0<=s&&(f=b.slice(s,b.length),b=b.slice(0,s)),e.isFunction(d)?(l=d,d=c):d&&"object"==typeof d&&(g="POST"),e.ajax({
url:b,type:g,dataType:"html",
data:d,complete:function(b,c){
l&&n.each(l,p||[b.responseText,c,b])
}
}).done(function(b){
p=arguments;
n.html(f?e("<div>").append(b.replace(Jd,"")).find(f):b)
}),this
};
e.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
e.fn[c]=function(b){
return this.on(c,b)
}
});
e.each(["get","post"],function(b,d){
e[d]=function(b,l,f,g){
return e.isFunction(l)&&(g=g||f,f=l,l=c),e.ajax({
type:d,url:b,data:l,success:f,dataType:g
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
return c?ua(b,e.ajaxSettings):(c=b,b=e.ajaxSettings),ua(b,c),b
},ajaxSettings:{
url:ma,isLocal:/^(?:about|app|app\-storage|.+\-extension|file|res|widget):$/.test(sa[1]),global:!0,type:"GET",contentType:"application/x-www-form-urlencoded;
 charset=UTF-8",processData:!0,async:!0,accepts:{
xml:"application/xml, text/xml",html:"text/html",text:"text/plain",json:"application/json, text/javascript","*":rc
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
},ajaxPrefilter:Ba(ab),ajaxTransport:Ba(qc),ajax:function(b,d){
function l(b,d,j,p){
var t,m,v,x,z,B=d;
if(2!==F){
F=2;
s&&clearTimeout(s);
n=c;
g=p||"";
I.readyState=0<b?4:0;
if(j){
x=q;
p=I;
var G,R,ca,L,J=x.contents,H=x.dataTypes,P=x.responseFields;
for(R in P)R in j&&(p[P[R]]=j[R]);
for(;
"*"===H[0];
)H.shift(),
G===c&&(G=x.mimeType||p.getResponseHeader("content-type"));
if(G)for(R in J)if(J[R]&&J[R].test(G)){
H.unshift(R);
break
}if(H[0]in j)ca=H[0];
else{
for(R in j){
if(!H[0]||x.converters[R+" "+H[0]]){
ca=R;
break
}L||(L=R)
}ca=ca||L
}x=j=ca?(ca!==H[0]&&H.unshift(ca),j[ca]):void 0
}if(200<=b&&300>b||304===b)if(q.ifModified&&(z=I.getResponseHeader("Last-Modified"),z&&(e.lastModified[f]=z),z=I.getResponseHeader("Etag"),z&&(e.etag[f]=z)),304===b)B="notmodified",t=!0;
else{
var K;
a:{
t=q;
m=x;
var N,B=t.dataTypes.slice();

j=B[0];
G={

};
R=0;
t.dataFilter&&(m=t.dataFilter(m,t.dataType));
if(B[1])for(K in t.converters)G[K.toLowerCase()]=t.converters[K];
for(;
v=B[++R];
)if("*"!==v){
if("*"!==j&&j!==v){
K=G[j+" "+v]||G["* "+v];
if(!K)for(N in G)if(z=N.split(" "),z[1]===v&&(K=G[j+" "+z[0]]||G["* "+z[0]])){
!0===K?K=G[N]:!0!==G[N]&&(v=z[0],B.splice(R--,0,v));
break
}if(!0!==K)if(K&&t["throws"])m=K(m);
else try{
m=K(m)
}catch(O){
K={
state:"parsererror",error:K?O:"No conversion from "+j+" to "+v
};
break a
}
}j=v
}K={
state:"success",data:m
}
}t=
K;
B=t.state;
m=t.data;
v=t.error;
t=!v
}else if(v=B,!B||b)B="error",0>b&&(b=0);
I.status=b;
I.statusText=(d||B)+"";
t?y.resolveWith(D,[m,B,I]):y.rejectWith(D,[I,B,v]);
I.statusCode(E);
E=c;
r&&A.trigger("ajax"+(t?"Success":"Error"),[I,q,t?m:v]);
M.fireWith(D,[I,B]);
r&&(A.trigger("ajaxComplete",[I,q]),--e.active||e.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var f,g,p,n,s,m,r,x,q=e.ajaxSetup({

},d),D=q.context||q,A=D!==q&&(D.nodeType||D instanceof e)?e(D):e.event,y=e.Deferred(),M=e.Callbacks("once memory"),
E=q.statusCode||{

},B={

},G={

},F=0,L="canceled",I={
readyState:0,setRequestHeader:function(b,c){
if(!F){
var d=b.toLowerCase();
b=G[d]=G[d]||b;
B[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===F?g:null
},getResponseHeader:function(b){
var d;
if(2===F){
if(!p)for(p={

};
d=Gd.exec(g);
)p[d[1].toLowerCase()]=d[2];
d=p[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return F||(q.mimeType=b),this
},abort:function(b){
return b=b||L,n&&n.abort(b),l(0,b),this
}
};
y.promise(I);
I.success=I.done;

I.error=I.fail;
I.complete=M.add;
I.statusCode=function(b){
if(b){
var c;
if(2>F)for(c in b)E[c]=[E[c],b[c]];
else c=b[I.status],I.always(c)
}return this
};
q.url=((b||q.url)+"").replace(Fd,"").replace(Id,sa[1]+"//");
q.dataTypes=e.trim(q.dataType||"*").toLowerCase().split(ha);
null==q.crossDomain&&(m=oc.exec(q.url.toLowerCase())||!1,q.crossDomain=m&&m.join(":")+(m[3]?"":"http:"===m[1]?80:443)!==sa.join(":")+(sa[3]?"":"http:"===sa[1]?80:443));
q.data&&q.processData&&"string"!=typeof q.data&&(q.data=e.param(q.data,
q.traditional));
pa(ab,q,d,I);
if(2===F)return I;
r=q.global;
q.type=q.type.toUpperCase();
q.hasContent=!Hd.test(q.type);
r&&0===e.active++&&e.event.trigger("ajaxStart");
if(!q.hasContent&&(q.data&&(q.url+=(nc.test(q.url)?"&":"?")+q.data,delete q.data),f=q.url,!1===q.cache)){
m=e.now();
var J=q.url.replace(Kd,"$1_="+m);
q.url=J+(J===q.url?(nc.test(q.url)?"&":"?")+"_="+m:"")
}(q.data&&q.hasContent&&!1!==q.contentType||d.contentType)&&I.setRequestHeader("Content-Type",q.contentType);
q.ifModified&&(f=f||q.url,
e.lastModified[f]&&I.setRequestHeader("If-Modified-Since",e.lastModified[f]),e.etag[f]&&I.setRequestHeader("If-None-Match",e.etag[f]));
I.setRequestHeader("Accept",q.dataTypes[0]&&q.accepts[q.dataTypes[0]]?q.accepts[q.dataTypes[0]]+("*"!==q.dataTypes[0]?", "+rc+";
 q=0.01":""):q.accepts["*"]);
for(x in q.headers)I.setRequestHeader(x,q.headers[x]);
if(!q.beforeSend||!1!==q.beforeSend.call(D,I,q)&&2!==F){
L="abort";
for(x in{
success:1,error:1,complete:1
})I[x](q[x]);
if(n=pa(qc,q,d,I)){
I.readyState=1;
r&&A.trigger("ajaxSend",
[I,q]);
q.async&&0<q.timeout&&(s=setTimeout(function(){
I.abort("timeout")
},q.timeout));
try{
F=1,n.send(B,l)
}catch(H){
if(2>F)l(-1,H);
else throw H;

}
}else l(-1,"No Transport");
return I
}return I.abort()
},active:0,lastModified:{

},etag:{

}
});
var sc=[],Ld=/\?/,Xa=/(=)\?(?=&|$)|\?\?/,Md=e.now();
e.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var b=sc.pop()||e.expando+"_"+Md++;
return this[b]=!0,b
}
});
e.ajaxPrefilter("json jsonp",function(d,j,l){
var f,g,p,n=d.data,s=d.url,m=!1!==d.jsonp,r=m&&Xa.test(s),
q=m&&!r&&"string"==typeof n&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Xa.test(n);
if("jsonp"===d.dataTypes[0]||r||q)return f=d.jsonpCallback=e.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,g=b[f],r?d.url=s.replace(Xa,"$1"+f):q?d.data=n.replace(Xa,"$1"+f):m&&(d.url+=(Ld.test(s)?"&":"?")+d.jsonp+"="+f),d.converters["script json"]=function(){
return p||e.error(f+" was not called"),p[0]
},d.dataTypes[0]="json",b[f]=function(){
p=arguments
},l.always(function(){
b[f]=
g;
d[f]&&(d.jsonpCallback=j.jsonpCallback,sc.push(f));
p&&e.isFunction(g)&&g(p[0]);
p=g=c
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
send:function(l,f){
d=B.createElement("script");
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
var ta,wb=b.ActiveXObject?function(){
for(var b in ta)ta[b](0,
1)
}:!1,Nd=0;
e.ajaxSettings.xhr=b.ActiveXObject?function(){
var c;
if(!(c=!this.isLocal&&Bb()))a:{
try{
c=new b.ActiveXObject("Microsoft.XMLHTTP");
break a
}catch(d){

}c=void 0
}return c
}:Bb;
var xb=e.ajaxSettings.xhr();
e.extend(e.support,{
ajax:!!xb,cors:!!xb&&"withCredentials"in xb
});
e.support.ajax&&e.ajaxTransport(function(d){
if(!d.crossDomain||e.support.cors){
var l;
return{
send:function(f,g){
var p,s,n=d.xhr();
d.username?n.open(d.type,d.url,d.async,d.username,d.password):n.open(d.type,d.url,d.async);
if(d.xhrFields)for(s in d.xhrFields)n[s]=
d.xhrFields[s];
d.mimeType&&n.overrideMimeType&&n.overrideMimeType(d.mimeType);
!d.crossDomain&&!f["X-Requested-With"]&&(f["X-Requested-With"]="XMLHttpRequest");
try{
for(s in f)n.setRequestHeader(s,f[s])
}catch(m){

}n.send(d.hasContent&&d.data||null);
l=function(b,f){
var s,m,r,q,v;
try{
if(l&&(f||4===n.readyState))if(l=c,p&&(n.onreadystatechange=e.noop,wb&&delete ta[p]),f)4!==n.readyState&&n.abort();
else{
s=n.status;
r=n.getAllResponseHeaders();
q={

};
(v=n.responseXML)&&v.documentElement&&(q.xml=v);
try{
q.text=
n.responseText
}catch(x){

}try{
m=n.statusText
}catch(D){
m=""
}!s&&d.isLocal&&!d.crossDomain?s=q.text?200:404:1223===s&&(s=204)
}
}catch(z){
f||g(-1,z)
}q&&g(s,m,q,r)
};
d.async?4===n.readyState?setTimeout(l,0):(p=++Nd,wb&&(ta||(ta={

},e(b).unload(wb)),ta[p]=l),n.onreadystatechange=l):l()
},abort:function(){
l&&l(0,1)
}
}
}
});
var Ca,Ya,Od=/^(?:toggle|show|hide)$/,Pd=RegExp("^(?:([-+])=|)("+Ga+")([a-z%]*)$","i"),Qd=/queueHooks$/,Da=[function(b,c,d){
var l,f,g,p,s,m,r=this,q=b.style,x={

},D=[],A=b.nodeType&&M(b);
d.queue||
(s=e._queueHooks(b,"fx"),null==s.unqueued&&(s.unqueued=0,m=s.empty.fire,s.empty.fire=function(){
s.unqueued||m()
}),s.unqueued++,r.always(function(){
r.always(function(){
s.unqueued--;
e.queue(b,"fx").length||s.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[q.overflow,q.overflowX,q.overflowY],"inline"===e.css(b,"display")&&"none"===e.css(b,"float")&&(!e.support.inlineBlockNeedsLayout||"inline"===K(b.nodeName)?q.display="inline-block":q.zoom=1));
d.overflow&&(q.overflow="hidden",
e.support.shrinkWrapBlocks||r.done(function(){
q.overflow=d.overflow[0];
q.overflowX=d.overflow[1];
q.overflowY=d.overflow[2]
}));
for(l in c)f=c[l],Od.exec(f)&&(delete c[l],f!==(A?"hide":"show")&&D.push(l));
if(f=D.length){
g=e._data(b,"fxshow")||e._data(b,"fxshow",{

});
A?e(b).show():r.done(function(){
e(b).hide()
});
r.done(function(){
var c;
e.removeData(b,"fxshow",!0);
for(c in x)e.style(b,c,x[c])
});
for(l=0;
l<f;
l++)c=D[l],p=r.createTween(c,A?g[c]:0),x[c]=g[c]||e.style(b,c),c in g||(g[c]=p.start,A&&(p.end=p.start,
p.start="width"===c||"height"===c?1:0))
}
}],va={
"*":[function(b,c){
var d,l,f=this.createTween(b,c),g=Pd.exec(c),p=f.cur(),s=+p||0,m=1,r=20;
if(g){
d=+g[2];
l=g[3]||(e.cssNumber[b]?"":"px");
if("px"!==l&&s){
s=e.css(f.elem,b,!0)||d||1;
do m=m||".5",s/=m,e.style(f.elem,b,s+l);
while(m!==(m=f.cur()/p)&&1!==m&&--r)
}f.unit=l;
f.start=s;
f.end=g[1]?s+(g[1]+1)*d:d
}return f
}]
};
e.Animation=e.extend(Db,{
tweener:function(b,c){
e.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,l=0,f=b.length;
l<f;
l++)d=b[l],va[d]=va[d]||
[],va[d].unshift(c)
},prefilter:function(b,c){
c?Da.unshift(b):Da.push(b)
}
});
e.Tween=S;
S.prototype={
constructor:S,init:function(b,c,d,l,f,g){
this.elem=b;
this.prop=d;
this.easing=f||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=l;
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
e.fn[c]=function(l,f,g){
return null==l||"boolean"==typeof l||!b&&e.isFunction(l)&&e.isFunction(f)?d.apply(this,arguments):this.animate(Ea(c,!0),l,f,g)
}
});
e.fn.extend({
fadeTo:function(b,c,d,e){
return this.filter(M).css("opacity",
0).show().end().animate({
opacity:c
},b,d,e)
},animate:function(b,c,d,l){
var f=e.isEmptyObject(b),g=e.speed(c,d,l);
c=function(){
var c=Db(this,e.extend({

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
g[d].stop&&Qd.test(d)&&f(g[d]);
for(d=j.length;
d--;
)j[d].elem===this&&(null==b||j[d].queue===b)&&(j[d].anim.stop(l),c=!1,j.splice(d,1));
(c||!l)&&e.dequeue(this,b)
})
}
});
e.each({
slideDown:Ea("show"),slideUp:Ea("hide"),slideToggle:Ea("toggle"),fadeIn:{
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
e.fx=S.prototype.init;
e.fx.tick=function(){
for(var b,c=e.timers,
d=0;
d<c.length;
d++)b=c[d],!b()&&c[d]===b&&c.splice(d--,1);
c.length||e.fx.stop()
};
e.fx.timer=function(b){
b()&&e.timers.push(b)&&!Ya&&(Ya=setInterval(e.fx.tick,e.fx.interval))
};
e.fx.interval=13;
e.fx.stop=function(){
clearInterval(Ya);
Ya=null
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
var tc=/^(?:body|html)$/i;
e.fn.offset=function(b){
if(arguments.length)return b===
c?this:this.each(function(c){
e.offset.setOffset(this,b,c)
});
var d,l,f,g,p,s,m,r={
top:0,left:0
},q=this[0],x=q&&q.ownerDocument;
if(x)return(l=x.body)===q?e.offset.bodyOffset(q):(d=x.documentElement,e.contains(d,q)?("undefined"!=typeof q.getBoundingClientRect&&(r=q.getBoundingClientRect()),f=Eb(x),g=d.clientTop||l.clientTop||0,p=d.clientLeft||l.clientLeft||0,s=f.pageYOffset||d.scrollTop,m=f.pageXOffset||d.scrollLeft,{
top:r.top+s-g,left:r.left+m-p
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
var l=e.css(b,"position");
"static"===l&&(b.style.position="relative");
var f=e(b),g=f.offset(),p=e.css(b,"top"),s=e.css(b,"left"),m={

},r={

},q,x;
("absolute"===l||"fixed"===l)&&-1<e.inArray("auto",[p,s])?(r=f.position(),q=r.top,x=r.left):(q=parseFloat(p)||0,x=parseFloat(s)||0);
e.isFunction(c)&&(c=c.call(b,d,g));
null!=
c.top&&(m.top=c.top-g.top+q);
null!=c.left&&(m.left=c.left-g.left+x);
"using"in c?c.using.call(b,m):f.css(m)
}
};
e.fn.extend({
position:function(){
if(this[0]){
var b=this[0],c=this.offsetParent(),d=this.offset(),l=tc.test(c[0].nodeName)?{
top:0,left:0
}:c.offset();
return d.top-=parseFloat(e.css(b,"marginTop"))||0,d.left-=parseFloat(e.css(b,"marginLeft"))||0,l.top+=parseFloat(e.css(c[0],"borderTopWidth"))||0,l.left+=parseFloat(e.css(c[0],"borderLeftWidth"))||0,{
top:d.top-l.top,left:d.left-l.left
}
}
},offsetParent:function(){
return this.map(function(){
for(var b=
this.offsetParent||B.body;
b&&!tc.test(b.nodeName)&&"static"===e.css(b,"position");
)b=b.offsetParent;
return b||B.body
})
}
});
e.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,d){
var l=/Y/.test(d);
e.fn[b]=function(f){
return e.access(this,function(b,f,g){
var p=Eb(b);
if(g===c)return p?d in p?p[d]:p.document.documentElement[f]:b[f];
p?p.scrollTo(l?e(p).scrollLeft():g,l?g:e(p).scrollTop()):b[f]=g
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
var p=arguments.length&&(l||"boolean"!=typeof f),s=l||(!0===f||!0===g?"margin":"border");
return e.access(this,function(d,l,f){
var j;
return e.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(j=d.documentElement,Math.max(d.body["scroll"+b],j["scroll"+b],d.body["offset"+b],j["offset"+b],j["client"+b])):f===c?e.css(d,l,f,s):e.style(d,l,f,s)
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

var portraitMode,mobilePortraitWidth=480,mobilePortraitHeight=640,mobileLandscapeWidth=640,mobileLandscapeHeight=480,mobileWidth=mobilePortraitWidth,mobileHeight=mobilePortraitHeight,desktopWidth=640,desktopHeight=480,w,h,multiplier,destW,destH,dynamicClickableEntityDivs={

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
$("#game")&&(w=window.innerWidth,h=window.innerHeight,ig.ua.mobile?(multiplier=Math.min(h/mobileHeight,w/mobileWidth),destW=mobileWidth*multiplier,destH=mobileHeight*multiplier):(multiplier=Math.min(h/desktopHeight,w/desktopWidth),destW=desktopWidth*multiplier,destH=desktopHeight*multiplier),adjustLayers(),window.scrollTo(0,1))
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
document.ontouchmove=function(){
window.scrollTo(0,1)
};
window.onfocus=function(){
ig.ua.mobile&&ig.game.resumeGame()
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
en:'This game is best experienced with HTML5 capable browsers. We recommend downloading <a href="http://www.google.com/chrome" target="_blank">Google Chrome</a>, or <a href="http://www.mozilla.org" target="_blank">Mozilla Firefox</a>',hk:'\u6b64\u7a0b\u5f0f\u53ea\u80fd\u652f\u63f4 HTML5 \u7684\u700f\u89bd\u5668\u4e0a\u904b\u884c\uff0c\u5982\u672a\u80fd\u958b\u59cb\u904a\u6232\uff0c\u8acb\u6309\u6b64\u4e0b\u8f09 <a href="http://www.google.com/chrome" target="_blank">Google Chrome</a>, or <a href="http://www.mozilla.org" target="_blank">Mozilla Firefox</a>',tw:'\u6b64\u7a0b\u5f0f\u53ea\u80fd\u652f\u63f4 HTML5 \u7684\u700f\u89bd\u5668\u4e0a\u904b\u884c\uff0c\u5982\u672a\u80fd\u958b\u59cb\u904a\u6232\uff0c\u8acb\u6309\u6b64\u4e0b\u8f09 <a href="http://www.google.com/chrome" target="_blank">Google Chrome</a>, or <a href="http://www.mozilla.org" target="_blank">Mozilla Firefox</a>'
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
var m=document.createElement("object");

m.id="jukebox-flashstream-"+this.id;
m.setAttribute("type","application/x-shockwave-flash");
m.setAttribute("classid","clsid:d27cdb6e-ae6d-11cf-96b8-444553540000");
m.setAttribute("width","0");
m.setAttribute("height","0");
g.movie=d+"?x="+(Date.now?Date.now():+new Date);
g.flashvars=b.join("&amp;
");
for(f in g)b=document.createElement("param"),b.setAttribute("name",f),b.setAttribute("value",g[f]),m.appendChild(b);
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
d,f,g=0,m=c.length;
g<m;
g++)if(f=c[g].e,c[g].m.length&&"object"===typeof c[g].m)for(var q=0,y=c[g].m.length;
q<y;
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
}catch(r){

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
function b(b,g,m,q){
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
q?(console.log("passing to callback ..."),q(b)):console.log(b)
};
window.XDomainRequest?y.open("GET",r):y.open("GET",r,!0);
y.send()
}catch(x){
console.log(x)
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
}catch(m){
console.log(m)
}
},Read:function(c,d,m){
var q="";
for(i=0;
i<c.length;
i++)q+="metric_name=",q+=c[i],i!=c.length-1&&(q+="&");
q+=m?"&rank_ascending=yes":"&rank_ascending=no";
console.log(q);
b("multi-metric-read",q,0,d)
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
}catch(q){
console.log(q)
}
}
};
MarketJS.Login={
Basic:function(b,g){
var m={

};
m.game_key=d;
m.login_method="basic";
for(var q in b)m[q]=b[q];
console.log("login payload:",m);
try{
$.post(c+"/login",m,g)
}catch(y){
console.log(y)
}
}
};
MarketJS.Leaderboard={
Write:function(b,g,m,q){
var y={

};
y.game_key=d;
y.player_key=b;
y.metric_name=g;
y.metric_value=m;
y.cumulative=q?"true":"false";
try{
$.post(c+"/write/leaderboard",y,function(b){
console.log("Response: "+b)
})
}catch(r){
console.log(r)
}
},
Read:function(c,d,m,q){
c="metric_name="+c+(d?"&rank_ascending=yes":"&rank_ascending=no");
c+="&metric_count=";
c+=m;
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
var c=y[b];
return"string"===typeof c?c:"\\u"+("0000"+b.charCodeAt(0).toString(16)).slice(-4)
})+'"':'"'+b+'"'
}function d(b,f){
var l,g,s,D,y=m,G,E=f[b];
E&&"object"===typeof E&&"function"===typeof E.toJSON&&(E=E.toJSON(b));
"function"===typeof r&&(E=r.call(f,b,E));
switch(typeof E){
case "string":return c(E);
case "number":return isFinite(E)?String(E):"null";
case "boolean":case "null":return String(E);

case "object":if(!E)return"null";
m+=q;
G=[];
if("[object Array]"===Object.prototype.toString.apply(E)){
D=E.length;
for(l=0;
l<D;
l+=1)G[l]=d(l,E)||"null";
s=0===G.length?"[]":m?"[\n"+m+G.join(",\n"+m)+"\n"+y+"]":"["+G.join(",")+"]";
m=y;
return s
}if(r&&"object"===typeof r){
D=r.length;
for(l=0;
l<D;
l+=1)g=r[l],"string"===typeof g&&(s=d(g,E))&&G.push(c(g)+(m?": ":":")+s)
}else for(g in E)Object.hasOwnProperty.call(E,g)&&(s=d(g,E))&&G.push(c(g)+(m?": ":":")+s);
s=0===G.length?"{

}":m?"{
\n"+m+G.join(",\n"+m)+"\n"+
y+"
}":"{
"+G.join(",")+"
}";
m=y;
return s
}
}"function"!==typeof Date.prototype.toJSON&&(Date.prototype.toJSON=function(){
return isFinite(this.valueOf())?this.getUTCFullYear()+"-"+b(this.getUTCMonth()+1)+"-"+b(this.getUTCDate())+"T"+b(this.getUTCHours())+":"+b(this.getUTCMinutes())+":"+b(this.getUTCSeconds())+"Z":null
},String.prototype.toJSON=Number.prototype.toJSON=Boolean.prototype.toJSON=function(){
return this.valueOf()
});
var f=/[\u0000\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,
g=/[\\\"\x00-\x1f\x7f-\x9f\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,m,q,y={
"\b":"\\b","\t":"\\t","\n":"\\n","\f":"\\f","\r":"\\r",'"':'\\"',"\\":"\\\\"
},r;
"function"!==typeof JSON.stringify&&(JSON.stringify=function(b,c,l){
var f;
q=m="";
if("number"===typeof l)for(f=0;
f<l;
f+=1)q+=" ";
else"string"===typeof l&&(q=l);
if((r=c)&&"function"!==typeof c&&("object"!==typeof c||"number"!==typeof c.length))throw Error("JSON.stringify");
return d("",{
"":b
})
});

"function"!==typeof JSON.parse&&(JSON.parse=function(b,c){
function d(b,f){
var g,p,m=b[f];
if(m&&"object"===typeof m)for(g in m)Object.hasOwnProperty.call(m,g)&&(p=d(m,g),void 0!==p?m[g]=p:delete m[g]);
return c.call(b,f,m)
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
var m="undefined"===typeof c.createGain?c.createGainNode():c.createGain();
m.gain.value=1;
m.connect(c.destination)
}var q=function(){
this._volume=1;
this._muted=!1;
this.usingWebAudio=d;
this.noAudio=f;
this._howls=[]
};
q.prototype={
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
!1===this._howls[c]._webAudio)for(var f=0;
f<this._howls[c]._audioNode.length;
f++)this._howls[c]._audioNode[f].muted=b
}
};
var y=new q,q=null;
if(!f)var q=new Audio,r={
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
y._howls.push(this);
this.load()
};
x.prototype={
load:function(){
var d=this,g=null;
if(!f){
for(var s=0;
s<d._urls.length;
s++){
var m,q;
if(d._format)m=d._format;
else if(q=d._urls[s].toLowerCase().split("?")[0],m=
(m=q.match(/.+\.([^?]+)(\?|$)/))&&2<=m.length?m:q.match(/data\:audio\/([^?]+);
/))m=m[1];
else{
d.on("loaderror");
return
}if(r[m]){
g=d._urls[s];
break
}
}if(g){
d._src=g;
if(d._webAudio){
var x=g;
if(x in b)d._duration=b[x].duration,A(d);
else{
var E=new XMLHttpRequest;
E.open("GET",x,!0);
E.responseType="arraybuffer";
E.onload=function(){
c.decodeAudioData(E.response,function(c){
c&&(b[x]=c,A(d,c))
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
}catch(Za){
E.onerror()
}
}
}else{
var L=new Audio;
d._audioNode.push(L);
L.src=g;
L._pos=0;
L.preload="auto";
L.volume=y._muted?0:d._volume*y.volume();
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
g._inactiveNode(function(m){
m._sprite=d;
var r=0<m._pos?m._pos:g._sprite[d][0]/1E3,q=g._sprite[d][1]/1E3-m._pos,x=!(!g._loop&&!g._sprite[d][2]),A="string"===typeof f?f:
Math.round(Date.now()*Math.random())+"",L,K={
id:A,sprite:d,loop:x
};
L=setTimeout(function(){
!g._webAudio&&x&&g.stop(K.id,K.timer).play(d,K.id);
g._webAudio&&!x&&(g._nodeById(K.id).paused=!0,g._nodeById(K.id)._pos=0);
!g._webAudio&&!x&&g.stop(K.id,K.timer);
g.on("end",A)
},1E3*q);
g._onendTimer.push(L);
K.timer=g._onendTimer[g._onendTimer.length-1];
if(g._webAudio){
L=g._sprite[d][0]/1E3;
var P=g._sprite[d][1]/1E3;
m.id=A;
m.paused=!1;
L=[x,L,P];
P=g._nodeById(A);
P.bufferSource=c.createBufferSource();
P.bufferSource.buffer=
b[g._src];
P.bufferSource.connect(P.panner);
P.bufferSource.loop=L[0];
L[0]&&(P.bufferSource.loopStart=L[1],P.bufferSource.loopEnd=L[1]+L[2]);
P.bufferSource.playbackRate.value=g._rate;
g._playStart=c.currentTime;
m.gain.value=g._volume;
"undefined"===typeof m.bufferSource.start?m.bufferSource.noteGrainOn(0,r,q):m.bufferSource.start(0,r,q)
}else if(4===m.readyState)m.id=A,m.currentTime=r,m.muted=y._muted,m.volume=g._volume*y.volume(),setTimeout(function(){
m.play()
},0);
else{
g._clearEndTimer(L);
var Ba=d,pa=
f,ua=function(){
g.play(Ba,pa);
m.removeEventListener("canplaythrough",ua,!1)
};
m.addEventListener("canplaythrough",ua,!1);
return g
}g.on("play");
"function"===typeof f&&f(A);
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
var m=f?g._nodeById(f):g._activeNode();
m&&(g._pos3d=[b,c,d],m.panner.setPosition(b,c,d))
}
}else return g._pos3d;
return g
},fade:function(b,c,d,
f,g){
var m=this,r=Math.abs(b-c),q=b>c?"down":"up",r=r/0.01,x=d/r;
if(!m._loaded)return m.on("load",function(){
m.fade(b,c,d,f,g)
}),m;
m.volume(b,g);
for(var A=1;
A<=r;
A++)(function(){
var b=Math.round(1E3*(m._volume+("up"===q?0.01:-0.01)*A))/1E3;
setTimeout(function(){
m.volume(b,g);
b===c&&f&&f()
},x*A)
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
b[d].connect(m);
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
var m=d.requires[g];
ig.modules[m]?ig.modules[m].loaded||(f=!1):
(f=!1,ig._loadScript(m,d.name))
}f&&d.body&&(ig._loadQueue.splice(c,1),d.loaded=!0,d.body(),b=!0,c--)
}if(b)ig._execModules();
else if(!ig.baked&&0==ig._waitForOnload&&0!=ig._loadQueue.length){
b=[];
for(c=0;
c<ig._loadQueue.length;
c++){
f=[];
m=ig._loadQueue[c].requires;
for(g=0;
g<m.length;
g++)d=ig.modules[m[g]],(!d||!d.loaded)&&f.push(m[g]);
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
ig.ua.winPhone=/Windows Phone/i.test(navigator.userAgent);

ig.ua.touchDevice="ontouchstart"in b||b.navigator.msMaxTouchPoints;
ig.ua.mobile=ig.ua.iOS||ig.ua.android||ig.ua.iOS6||ig.ua.winPhone||/mobile/i.test(navigator.userAgent)
},_initDOMReady:function(){
ig.modules["dom.ready"]?ig._execModules():(ig._boot(),ig.modules["dom.ready"]={
requires:[],loaded:!1,body:null
},ig._waitForOnload++,"complete"===document.readyState?ig._DOMReady():(document.addEventListener("DOMContentLoaded",ig._DOMReady,!1),b.addEventListener("load",ig._DOMReady,!1)))
}
};
for(var c=["ms",
"moz","webkit","o"],d=0;
d<c.length&&!b.requestAnimationFrame;
d++)b.requestAnimationFrame=b[c[d]+"RequestAnimationFrame"];
if(b.requestAnimationFrame){
var f=1,g={

};
b.ig.setAnimation=function(c,d){
var m=f++;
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
var m=!1,q=/xyz/.test(function(){
xyz
})?
/\bparent\b/:/.*/;
b.ig.Class=function(){

};
var y=function(b){
var c=this.prototype,d={

},f;
for(f in b)"function"==typeof b[f]&&"function"==typeof c[f]&&q.test(b[f])?(d[f]=c[f],c[f]=function(b,c){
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
if(!m){
if(this.staticInstantiate){
var b=this.staticInstantiate.apply(this,arguments);
if(b)return b
}for(var c in this)"object"==typeof this[c]&&
(this[c]=ig.copy(this[c]));
this.init&&this.init.apply(this,arguments)
}return this
}var f=this.prototype;
m=!0;
var g=new this;
m=!1;
for(var p in c)g[p]="function"==typeof c[p]&&"function"==typeof f[p]&&q.test(c[p])?function(b,c){
return function(){
var d=this.parent;
this.parent=f[b];
var g=c.apply(this,arguments);
this.parent=d;
return g
}
}(p,c[p]):c[p];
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
for(var m=g.getContext("2d"),q=m.getImageData(0,0,c,d),y=0;
y<d;
y++)for(var r=0;
r<c;
r++){
var x=4*(Math.floor(y/b)*this.width+Math.floor(r/b)),A=4*(y*c+r);
q.data[A]=f.data[x];
q.data[A+1]=f.data[x+1];
q.data[A+2]=f.data[x+2];
q.data[A+3]=f.data[x+3]
}m.putImageData(q,0,0);
this.data=
g
},draw:function(b,c,d,f,g,m){
if(this.loaded){
var q=ig.system.scale;
g=(g?g:this.width)*q;
m=(m?m:this.height)*q;
ig.system.context.drawImage(this.data,d?d*q:0,f?f*q:0,g,m,ig.system.getDrawPos(b),ig.system.getDrawPos(c),g,m);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,f,g,m,q){
g=g?g:f;
if(this.loaded&&!(f>this.width||g>this.height)){
var y=ig.system.scale,r=Math.floor(f*y),x=Math.floor(g*y),A=m?-1:1,l=q?-1:1;
if(m||q)ig.system.context.save(),ig.system.context.scale(A,l);
ig.system.context.drawImage(this.data,
Math.floor(d*f)%this.width*y,Math.floor(d*f/this.width)*g*y,r,x,ig.system.getDrawPos(b)*A-(m?r:0),ig.system.getDrawPos(c)*l-(q?x:0),r,x);
(m||q)&&ig.system.context.restore();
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
for(var g=this.height+this.lineSpacing,m=0;
m<b.length;
m++)this.draw(b[m],c,d+m*g,f)
}else{
if(f==ig.Font.ALIGN.RIGHT||f==ig.Font.ALIGN.CENTER)m=this._widthForLine(b),c-=f==ig.Font.ALIGN.CENTER?m/2:m;
1!==this.alpha&&(ig.system.context.globalAlpha=this.alpha);
for(m=0;
m<b.length;
m++)f=b.charCodeAt(m),
c+=this._drawChar(f-this.firstChar,c,d);
1!==this.alpha&&(ig.system.context.globalAlpha=1);
ig.Image.drawCount+=b.length
}
},_drawChar:function(b,c,d){
if(!this.loaded||0>b||b>=this.indices.length)return 0;
var f=ig.system.scale,g=this.widthMap[b]*f,m=(this.height-2)*f;
ig.system.context.drawImage(this.data,this.indices[b]*f,0,g,m,ig.system.getDrawPos(c),ig.system.getDrawPos(d),g,m);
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
var m=4*g+3;
0!=c.data[m]?f++:0==c.data[m]&&f&&(this.widthMap.push(f),this.indices.push(g-f),d++,f=0)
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
}var m=new Audio(f);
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
c++)g=new Audio(f),g.load(),this.clips[b].push(g);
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

ig.module("impact.impact").requires("dom.ready","impact.loader","impact.system","impact.input","impact.sound").defines(function(){
ig.main=function(b,c,d,f,g,m,q){
ig.system=new ig.System(b,d,f,g,m||1);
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
for(var m in this.tiledef)m|0>this.lastSlope&&(this.lastSlope=m|0)
},trace:function(b,c,g,m,q,y){
var r={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},x=Math.ceil(Math.max(Math.abs(g),Math.abs(m))/this.tilesize);
if(1<x)for(var A=g/x,l=m/x,p=0;
p<x&&(A||l)&&!(this._traceStep(r,
b,c,A,l,q,y,g,m,p),b=r.pos.x,c=r.pos.y,r.collision.x&&(g=A=0),r.collision.y&&(m=l=0),r.collision.slope);
p++);
else this._traceStep(r,b,c,g,m,q,y,g,m,0);
return r
},_traceStep:function(b,c,g,m,q,y,r,x,A,l){
b.pos.x+=m;
b.pos.y+=q;
var p=0;
if(m){
var s=0<m?y:0,D=0>m?this.tilesize:0,p=Math.max(Math.floor(g/this.tilesize),0),M=Math.min(Math.ceil((g+r)/this.tilesize),this.height);
m=Math.floor((b.pos.x+s)/this.tilesize);
var G=Math.floor((c+s)/this.tilesize);
if(0<l||m==G||0>G||G>=this.width)G=-1;
if(0<=m&&m<this.width)for(var E=
p;
E<M&&!(-1!=G&&(p=this.data[E][G],1<p&&p<=this.lastSlope&&this._checkTileDef(b,p,c,g,x,A,y,r,G,E)));
E++)if(p=this.data[E][m],1==p||p>this.lastSlope||1<p&&this._checkTileDef(b,p,c,g,x,A,y,r,m,E)){
if(1<p&&p<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=p;
c=b.pos.x=m*this.tilesize-s+D;
x=0;
break
}
}if(q){
s=0<q?r:0;
q=0>q?this.tilesize:0;
p=Math.max(Math.floor(b.pos.x/this.tilesize),0);
D=Math.min(Math.ceil((b.pos.x+y)/this.tilesize),this.width);
E=Math.floor((b.pos.y+s)/this.tilesize);

M=Math.floor((g+s)/this.tilesize);
if(0<l||E==M||0>M||M>=this.height)M=-1;
if(0<=E&&E<this.height)for(m=p;
m<D&&!(-1!=M&&(p=this.data[M][m],1<p&&p<=this.lastSlope&&this._checkTileDef(b,p,c,g,x,A,y,r,m,M)));
m++)if(p=this.data[E][m],1==p||p>this.lastSlope||1<p&&this._checkTileDef(b,p,c,g,x,A,y,r,m,E)){
if(1<p&&p<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=p;
b.pos.y=E*this.tilesize-s+q;
break
}
}
},_checkTileDef:function(b,c,g,m,q,y,r,x,A,l){
var p=this.tiledef[c];
if(!p)return!1;
c=(p[2]-
p[0])*this.tilesize;
var s=(p[3]-p[1])*this.tilesize,D=p[4];
r=g+q+(0>s?r:0)-(A+p[0])*this.tilesize;
x=m+y+(0<c?x:0)-(l+p[1])*this.tilesize;
if(0<c*x-s*r){
if(0>q*-s+y*c)return D;
A=Math.sqrt(c*c+s*s);
l=s/A;
A=-c/A;
var M=r*l+x*A,p=l*M,M=A*M;
if(p*p+M*M>=q*q+y*y)return D||0.5>c*(x-y)-s*(r-q);
b.pos.x=g+q-p;
b.pos.y=m+y-M;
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
var b=this.width*this.tilesize*ig.system.scale,c=this.height*this.tilesize*ig.system.scale,d=Math.ceil(b/this.chunkSize),f=Math.ceil(c/this.chunkSize);
this.preRenderedChunks=[];
for(var g=0;
g<f;
g++){
this.preRenderedChunks[g]=[];
for(var m=0;
m<d;
m++)this.preRenderedChunks[g][m]=this.preRenderChunk(m,g,m==d-1?b-m*this.chunkSize:this.chunkSize,g==f-1?c-g*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,
c,d,f){
var g=d/this.tilesize/ig.system.scale+1,m=f/this.tilesize/ig.system.scale+1,q=b*this.chunkSize/ig.system.scale%this.tilesize,y=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var r=ig.$new("canvas");
r.width=d;
r.height=f;
d=ig.system.context;
ig.system.context=r.getContext("2d");
for(f=0;
f<g;
f++)for(var x=0;
x<m;
x++)if(f+b<this.width&&x+c<this.height){
var A=this.data[x+c][f+b];

A&&this.tiles.drawTile(f*this.tilesize-q,x*this.tilesize-y,A-1,this.tilesize)
}ig.system.context=d;
return r
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
this.repeat&&(b%=this.width*this.tilesize*ig.system.scale,c%=this.height*this.tilesize*ig.system.scale);
var d=Math.max(Math.floor(b/
this.chunkSize),0),f=Math.max(Math.floor(c/this.chunkSize),0),g=Math.ceil((b+ig.system.realWidth)/this.chunkSize),m=Math.ceil((c+ig.system.realHeight)/this.chunkSize),q=this.preRenderedChunks[0].length,y=this.preRenderedChunks.length;
this.repeat||(g=Math.min(g,q),m=Math.min(m,y));
for(var r=0;
f<m;
f++){
for(var x=0,A=d;
A<g;
A++){
var l=this.preRenderedChunks[f%y][A%q],p=-b+A*this.chunkSize-x,s=-c+f*this.chunkSize-r;
ig.system.context.drawImage(l,p,s);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle=
"#f0f",ig.system.context.strokeRect(p,s,this.chunkSize,this.chunkSize));
this.repeat&&l.width<this.chunkSize&&p+l.width<ig.system.realWidth&&(x=this.chunkSize-l.width,g++)
}this.repeat&&l.height<this.chunkSize&&s+l.height<ig.system.realHeight&&(r=this.chunkSize-l.height,m++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),f=(this.scroll.y/this.tilesize).toInt(),g=this.scroll.x%this.tilesize,m=this.scroll.y%this.tilesize,q=-g-this.tilesize,g=ig.system.width+this.tilesize-
g,y=ig.system.height+this.tilesize-m,r=-1,m=-m-this.tilesize;
m<y;
r++,m+=this.tilesize){
var x=r+f;
if(x>=this.height||0>x){
if(!this.repeat)continue;
x=0<x?x%this.height:(x+1)%this.height+this.height-1
}for(var A=-1,l=q;
l<g;
A++,l+=this.tilesize){
b=A+d;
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

},g=Math.floor(d.pos.y/this.cellSize),m=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,q=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,y=Math.floor(d.pos.x/this.cellSize);
y<m;
y++)for(var r=g;
r<q;
r++)if(b[y])if(b[y][r]){
for(var x=b[y][r],A=0;
A<x.length;
A++)d.touches(x[A])&&!f[x[A].id]&&(f[x[A].id]=!0,ig.Entity.checkPair(d,x[A]));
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
m=g.getContext("2d"),q=c.tiles.width*f,y=c.tiles.height*f,r=q/c.tilesize;
m.drawImage(c.tiles.data,0,0,q,y,0,0,r,y/c.tilesize);
m=ig.$new("canvas");
m.width=c.width*f;
m.height=c.height*f;
var x=m.getContext("2d");
ig.game.clearColor&&(x.fillStyle=ig.game.clearColor,x.fillRect(0,0,q,y));
for(y=q=0;
y<c.width;
y++)for(var A=0;
A<c.height;
A++)(q=c.data[A][y])&&x.drawImage(g,Math.floor((q-1)*f%r),Math.floor((q-1)*f/r)*f,f,f,y*f,A*f,f,f);
g=ig.$new("div");
g.className="ig_debug_map_container";
g.style.width=c.width*
f+"px";
g.style.height=c.height*f+"px";
r=ig.$new("div");
r.className="ig_debug_map_screen";
r.style.width=ig.system.width/c.tilesize*f-2+"px";
r.style.height=ig.system.height/c.tilesize*f-2+"px";
this.mapScreens[d]=r;
g.appendChild(m);
g.appendChild(r);
b.container.appendChild(g)
},afterRun:function(){
for(var b=ig.system.scale,c=0;
c<this.maps.length;
c++){
var d=this.maps[c],f=this.mapScreens[c];
if(d&&f){
var g=d.scroll.x/d.tilesize,m=d.scroll.y/d.tilesize;
d.repeat&&(g%=d.width,m%=d.height);
f.style.left=g*b+
"px";
f.style.top=m*b+"px"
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
var m=ig.$new("span");
m.className="ig_debug_legend";
m.appendChild(f);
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
splashDesktop:new ig.Image("media/graphics/sprites/desktop/bg/menu_bg.png"),splashMobile:new ig.Image("media/graphics/sprites/mobile/bg/menu_bg.png"),loadingbar:new ig.Image("media/graphics/loading/LOADING_BAR.png"),loadingbarg:new ig.Image("media/graphics/loading/LOADING_BAR_Green.png"),init:function(b,c){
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
var b=ig.system.scale,c,d;
ig.ua.mobile?(c=0.5*ig.system.width-90-110,d=490,this.splashMobile.draw(0,0)):(c=55,d=410,this.splashDesktop.draw(0,0));
this.loadingbar.draw(c*b,d*b);
this.loadingbarg.draw(c*b,d*b,0,0,227*b*this._drawStatus,49*b);
ig.system.context.fillStyle=
"#28688d";
ig.system.context.font="28px Arial";
c=_STRINGS.Splash.Loading;
var f;
f=ig.ua.mobile?ig.system.width/2-ig.system.context.measureText(c).width/2-80:ig.system.width/2-ig.system.context.measureText(c).width/2-140;
ig.system.context.fillText(c,f,d*b+35);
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

},m={

},q={

},y=0,r=!1,x=!1,A=!1;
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
y=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
x=!0;
r=new ig.Timer;
for(var d in c)this.initEnd(d,c,m);
for(d in m)this.initStart(d,m,b,g),this.initDelta(d,q,b,m)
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
if(r.delta()<this.delay)return;
this.delay=0;
r.reset()
}if(this.paused||this.complete)return!1;
var c=(r.delta()+y)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in q)this.propUpdate(property,b,g,q,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
A&&A.start();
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
for(property in m)this.initDelta(property,q,b,m);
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
resources:["media/audio/bgm-m.mp3","media/audio/bgm-m.ogg"],autoplay:"music",spritemap:{
music:{
start:0,end:22.9,loop:!0
}
}
})
}
})
});
ig.baked=!0;

ig.module("plugins.facebook").defines(function(){
ig.Facebook=ig.Class.extend({
appId:null,callback:null,session:null,me:null,cache:{

},getGameDirectory:function(b){
return b.substr(0,b.lastIndexOf("/"))
},init:function(b,c){
this.appId=b;
this.gameDirectory=this.getGameDirectory(document.URL);
window.fbAsyncInit=function(){
FB.init({
appId:b,channelUrl:ig.game.facebook.gameDirectory+"/channel.html",status:!0,cookie:!0,xfbml:!0
});
ig.game.facebook.getLoginStatus(c)
};
var d=ig.$new("div");
d.id="fb-root";
document.body.appendChild(d);

d=ig.$new("script");
d.type="text/javascript";
switch(ig.game.language.selectedCode){
case "tw":d.src="//connect.facebook.net/zh_tw/all.js";
break;
case "hk":d.src="//connect.facebook.net/zh_hk/all.js";
break;
default:d.src="//connect.facebook.net/en_US/all.js"
}d.async=!0;
ig.$("#fb-root").appendChild(d)
},subscribeEvent:function(b){
FB.Event.subscribe("auth.statusChange",b)
},getLoginStatus:function(b){
FB.getLoginStatus(b)
},logout:function(){
FB.logout()
},loginUser:function(){
FB.login(function(){

},{
scope:"email"
})
},
getUserInfo:function(b,c){
"me"==b?FB.api("/me",c):FB.api("/"+b,c)
},sendMultiInvite:function(b,c){
FB.ui({
method:"apprequests",message:b
},c)
},postToFeed:function(b,c,d,f,g,m){
FB.ui({
method:"feed",name:b,caption:c,description:d,link:f,picture:ig.game.facebook.gameDirectory+"/"+g
},m)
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

ig.module("plugins.video-manager").defines(function(){
ig.Video=ig.Class.extend({
playerIDs:null,players:[],currentID:null,muted:!1,playOnce:!0,playedPlayerIDs:[],init:function(){
console.log("video plugin initialized ...")
},load:function(b){
var c=[];
_V_.options.flash.swf="glue/videojs/video-js.swf";
for(i=0;
i<b.length;
i++)console.log("setting up cutsceneID:",b[i]),_V_(b[i],{

},function(){
c[i]=this;
console.log("ready: ",b[i]);
c[i].addEvent("ended",ig.game.video.endVideo)
});
this.players=c;
this.playerIDs=
b
},lowerVideoResolution:function(){
for(i=0;
i<this.playerIDs.length;
i++){
var b=$("#"+this.playerIDs[i]+"_html5_api"),c=this.extractfilenameMinusExtension(b.attr("src")),d=this.extractFileType(b.attr("src"));
b.attr("src",c+"-small."+d)
}
},extractfilenameMinusExtension:function(b){
return b.split(".").shift()
},extractFileType:function(b){
return b.split(".").pop()
},endVideo:function(){
var b=ig.game.video;
b.stopVideo(b.getPlayerByID(b.currentID));
console.log("ended: ",b.currentID)
},getPlayerByID:function(b){
for(i=
0;
i<this.players.length;
i++)if(this.players[i].id==b)return this.players[i];
return!1
},skipVideo:function(){
this.endVideo()
},isPlayedBefore:function(b,c){
for(i=0;
i<c.length;
i++)if(c[i]==b)return!0;
return!1
},playVideoByID:function(b){
this.playVideo(this.getPlayerByID(b))
},playVideo:function(b){
ig.game.showOverlay(["skip"]);
this.currentID=b.id;
this.isPlayedBefore(b.id,this.playedPlayerIDs)?(console.log("previously played. Skipping"),this.skipVideo()):(console.log("first time play."),this.playedPlayerIDs.push(b.id),
this.expandDiv(b.id),this.showDiv(b.id),b.play(),ig.game.stopAllSounds(),ig.game.stopBackgroundMusic(),sizeHandler(),console.log("playing ",b.id))
},muteVideo:function(b){
b.volume(0);
this.muted=!0
},muteAllPlayers:function(){
if(this.muted)for(i=0;
i<this.players.length;
i++)this.unmuteVideo(this.players[i]);
else for(i=0;
i<this.players.length;
i++)this.muteVideo(this.players[i])
},unmuteVideo:function(b){
b.volume(1);
this.muted=!1
},stopVideo:function(b){
ig.game.hideOverlay(["skip"]);
this.shrinkDiv(b.id);

this.hideDiv(b.id);
b.pause().currentTime(0);
ig.game.stopAllSounds();
ig.game.playBackgroundMusic();
sizeHandler();
console.log("playing ",b.id)
},expandDiv:function(b){
ig.ua.iPhone?($("#"+b).width(1),$("#"+b).height(1)):($("#"+b).width("100%"),$("#"+b).height("100%"));
var c=$("#"+b).width(),d=$("#"+b).height();
console.log("video div layer width:",c);
console.log("video div layer height:",d);
$("#"+b).css("left",w/2-c/2);
$("#"+b).css("top",h/2-d/2);
console.log("expanding div id",b)
},shrinkDiv:function(b){
$("#"+
b).width(1);
$("#"+b).height(1);
console.log("shrinking div id",b)
},showDiv:function(b){
document.getElementById(b).style.visibility="visible"
},hideDiv:function(b){
document.getElementById(b).style.visibility="hidden"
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
splash:new ig.Image("branding/splash.png"),init:function(){
ig.game.spawnEntity(EntityBranding,0,0)
}
});
EntityBranding=ig.Entity.extend({
gravityFactor:0,size:{
x:300,y:250
},splash:new ig.AnimationSheet("branding/splash.png",300,250),init:function(b,c,d){
this.parent(b,c,d);
this.pos.x=(ig.system.width-this.size.x)/2;
this.pos.y=-this.size.y-200;
this.endPosY=(ig.system.height-
this.size.y)/2;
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
this.anims.idle=new ig.Animation(this.splash,0,[0],!0);
this.currentAnim=this.anims.idle
},draw:function(){
ig.system.context.fillStyle="#FFBDE3";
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
var m=window.innerHeight/mobileHeight,q=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*q);
$("#"+g.id).css("top",this.pos.y*m);
$("#"+g.id).css("width",this.size.x*q);
$("#"+g.id).css("height",this.size.y*m)
}else m=w/2-destW/2,q=h/2-destH/2,console.log(m,q),$("#"+g.id).css("left",m+this.pos.x*multiplier),$("#"+g.id).css("top",q+this.pos.y*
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

ig.module("game.entities.button-more-games").requires("impact.entity").defines(function(){
EntityButtonMoreGames=ig.Entity.extend({
gravityFactor:0,logo:new ig.AnimationSheet("media/graphics/sprites/desktop/UI/UI_BTN_MORE_GAMES.png",64,66),size:{
x:64,y:66
},init:function(b,c,d){
this.parent(b,c,d);
"undefined"==typeof wm&&(_SETTINGS.MoreGames.Enabled?(d?(console.log("settings found ... using that div layer name"),b=d.div_layer_name):b="more-games",console.log("div_layer_name:",b),this.checkClickableLayer(b,
_SETTINGS.MoreGames.Link,!0)):this.kill());
this.anims.idle=new ig.Animation(this.logo,0,[0],!0);
this.currentAnim=this.anims.idle
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==b)return!0;
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"branding/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,f){
var g=
ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var m=window.innerHeight/mobileHeight,q=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*q);
$("#"+g.id).css("top",this.pos.y*m);
$("#"+g.id).css("width",this.size.x*q);
$("#"+g.id).css("height",this.size.y*m)
}else m=w/2-destW/2,q=h/2-destH/2,console.log(m,q),$("#"+g.id).css("left",m+this.pos.x*multiplier),$("#"+g.id).css("top",q+this.pos.y*multiplier),
$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
f?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+g.id).html("<a href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>");
dynamicClickableEntityDivs[b]={

};
dynamicClickableEntityDivs[b].width=this.size.x*multiplier;
dynamicClickableEntityDivs[b].height=this.size.y*multiplier;
dynamicClickableEntityDivs[b].entity_pos_x=this.pos.x;
dynamicClickableEntityDivs[b].entity_pos_y=
this.pos.y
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
ig.game.kittyopeningSound.play()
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
type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,isClicking:!1,isHovering:!1,pointer:!0,firstClick:!1,isReleased:!1,hoveringItem:null,objectArray:[],check:function(b){
this.objectArray.push(b)
},clickObject:function(b){
this.isClicking&&!this.firstClick&&"function"==typeof b.clicked&&(b.clicked(),this.firstClick=!0,"function"==typeof b.released&&(this.clickingEntity=b));
this.firstClick&&
!this.isReleased&&"function"==typeof b.clicking&&b.clicking();
this.firstClick&&this.isReleased&&("function"==typeof b.released&&b.released(),this.firstClick=!1)
},update:function(){
var b=null,c=-1;
for(a=this.objectArray.length-1;
-1<a;
a--)this.objectArray[a].zIndex>c&&(c=this.objectArray[a].zIndex,b=this.objectArray[a]);
null!=b?(null!=this.hoveringItem&&"function"==typeof this.hoveringItem.idle&&this.hoveringItem!=b&&this.hoveringItem.idle(),this.hoveringItem=b,this.clickObject(b),this.objectArray=
[]):(null!=this.hoveringItem&&"function"==typeof this.hoveringItem.idle&&(this.hoveringItem.idle(),this.hoveringItem=null),this.firstClick=!1);
ig.ua.mobile?(b=window.innerHeight/mobileHeight,this.pos.x=ig.input.mouse.x/(window.innerWidth/mobileWidth)-this.size.x/2+ig.game.screen.x,this.pos.y=ig.input.mouse.y/b-this.size.y/2):(this.pos.x=ig.input.mouse.x/multiplier-this.size.x/2+ig.game.screen.x,this.pos.y=ig.input.mouse.y/multiplier-this.size.y/2);
ig.input.released("click")&&this.clickingEntity&&
(this.clickingEntity.released(),this.clickingEntity=null);
this.isClicking=ig.input.pressed("click");
this.isReleased=ig.input.released("click")
}
})
});
ig.baked=!0;
ig.module("game.entities.pointer-selector").requires("game.entities.pointer").defines(function(){
EntityPointerSelector=EntityPointer.extend({
zIndex:1E3,_wmDrawBox:!0,_wmBoxColor:"rgba(0, 0, 255, 0.7)",size:{
x:2,y:2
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
var m=w/2-destW/2,q=h/2-destH/2;

w==mobileWidth?($("#"+g.id).css("left",this.pos.x),$("#"+g.id).css("top",this.pos.y)):($("#"+g.id).css("left",m+this.pos.x*multiplier),$("#"+g.id).css("top",q+this.pos.y*multiplier));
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

ig.module("game.entities.gameui_btn_sound").requires("impact.entity").defines(function(){
EntityGameui_btn_sound=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/desktop/UI/UI_BTN_SOUND.png",64,66),size:{
x:64,y:66
},type:ig.Entity.TYPE.B,canClick:!0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("on",1,[1]);
this.addAnim("off",1,[0]);
this.currentAnim=ig.game.soundEnabled?this.anims.on:this.anims.off
},clicked:function(){
this.canClick&&(ig.game.soundEnabled?(ig.game.soundEnabled=
!1,this.currentAnim=this.anims.off,ig.game.mute()):(ig.game.soundEnabled=!0,this.currentAnim=this.anims.on,ig.game.unmute()),this.canClick=!1,this.pauseTimer=new ig.Timer(0.3))
},update:function(){
this.parent();
this.pauseTimer&&0<this.pauseTimer.delta()&&(this.pauseTimer=null,this.canClick=!0)
}
})
});
ig.baked=!0;
ig.module("game.levels.opening").requires("impact.image","game.entities.opening-kitty").defines(function(){
LevelOpening={
entities:[{
type:"EntityOpeningKitty",x:472,y:64
}],layer:[]
}
});

ig.baked=!0;

ig.module("game.entities.gameplay_waterbox").requires("impact.entity").defines(function(){
EntityGameplay_waterbox=ig.Entity.extend({
zIndex:0,size:{
x:137,y:36
},waterlevel:0,char1Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/water/water_mix.png",137,36),init:function(b,c,d){
this.parent(b,c,d);
this.animSheet=this.char1Sheet;
this.addAnim("low",1,[0]);
this.addAnim("mid",1,[1]);
this.addAnim("high",1,[2]);
this.addAnim("no",1,[3]);
this.currentAnim=this.anims.high;
this.pos.x=ig.system.width/2-
this.size.x/2;
this.pos.y=286
},update:function(){
this.parent();
switch(!0){
case 0==this.waterlevel:this.currentAnim=this.anims.no;
break;
case 0<this.waterlevel&&1>=this.waterlevel:this.currentAnim=this.anims.low;
break;
case 1<this.waterlevel&&2>=this.waterlevel:this.currentAnim=this.anims.mid;
break;
case 2<this.waterlevel&&3>=this.waterlevel:this.currentAnim=this.anims.high
}
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay_char").requires("impact.entity","game.entities.gameplay_waterbox").defines(function(){
EntityGameplay_char=ig.Entity.extend({
size:{
x:384,y:570
},type:ig.Entity.TYPE.NONE,zIndex:-1,holdtime:0,vir:!0,previousAnim:null,char1Sheet:new ig.AnimationSheet("media/graphics/sprites/test2/Beibermix.png",384,571),char2Sheet:new ig.AnimationSheet("media/graphics/sprites/test2/Brunomix.png",384,571),char3Sheet:new ig.AnimationSheet("media/graphics/sprites/test2/Psymix.png",384,571),
char4Sheet:new ig.AnimationSheet("media/graphics/sprites/test2/Rihannamix.png",384,571),char5Sheet:new ig.AnimationSheet("media/graphics/sprites/test2/Taylormix.png",384,571),init:function(b,c,d){
this.parent(b,c,d);
this.animSheet=this.char1Sheet;
if("undefined"==typeof wm)switch(ig.game.playerStats.character){
case 0:this.animSheet=this.char1Sheet;
break;
case 1:this.animSheet=this.char2Sheet;
break;
case 2:this.animSheet=this.char3Sheet;
break;
case 3:this.animSheet=this.char4Sheet;
break;
case 4:this.animSheet=
this.char5Sheet
}this.addAnim("normal",5,[0,1]);
this.addAnim("pain",0.1,[2,3,4,5]);
this.currentAnim=this.anims.normal;
this.pos.x=ig.system.width/2-this.size.x/2;
this.pos.y=0;
"undefined"==typeof wm&&ig.game.spawnEntity(EntityGameplay_waterbox,0,0);
console.log(this.pos.x)
},update:function(){
this.parent();
this.currentAnim=3==this.holdtime?this.anims.pain:this.anims.normal
},cryAnimation:function(){
this.vir=!1;
this.previousAnim=this.currentAnim;
this.currentAnim=this.anims.notenough.rewind()
}
})
});

ig.baked=!0;

ig.module("game.entities.gameplay_note").requires("impact.entity").defines(function(){
EntityGameplay_note=ig.Entity.extend({
size:{
x:85,y:85
},char1Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/UI/NOTE_mix.png",85,85),init:function(b,c,d){
this.parent(b,c,d);
this.animSheet=this.char1Sheet;
this.addAnim("black",1,[0]);
this.addAnim("brown",1,[1]);
this.addAnim("p1",1,[2]);
this.addAnim("p2",1,[3]);
this.addAnim("p3",1,[4]);
this.addAnim("no",1,[5]);
this.currentAnim=this.anims.no
},update:function(){
this.parent()
}
})
});

ig.baked=!0;
ig.module("game.entities.gameui_box").requires("impact.entity").defines(function(){
EntityGameui_box=ig.Entity.extend({
zIndex:20,size:{
x:457,y:159
},char1Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/UI/UI_BOX.png",457,159),init:function(b,c,d){
this.parent(b,c,d);
this.animSheet=this.char1Sheet;
this.addAnim("normal",1,[0]);
this.currentAnim=this.anims.normal
},clicked:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay_problem1").requires("impact.entity").defines(function(){
EntityGameplay_problem1=ig.Entity.extend({
size:{
x:8,y:8
},type:ig.Entity.TYPE.A,problem:1,istouch:!1,playsound:!1,char1Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/tooth/toothproblem_01.png",8,8),zIndex:3,init:function(b,c,d){
this.parent(b,c,d);
this.animSheet=this.char1Sheet;
this.addAnim("normal",1,[0]);
this.currentAnim=this.anims.normal
},update:function(){
this.parent();
if(!1!=this.istouch){
var b=
this.istouch.checkpointx>this.pos.x&&this.istouch.checkpointx<this.pos.x+this.size.x&&this.istouch.checkpointy>this.pos.y&&this.istouch.checkpointy<this.pos.y+this.size.y?!0:!1;
if(this.touches(this.istouch)&&!1==this.playsound&&!0==b){
try{
ig.game.drillSound.play(),ig.game.drillSound.loop=!0
}catch(c){
console.log(c)
}this.playsound=!0
}else if(!0==this.playsound&&!1==b){
console.log("stop");
try{
ig.game.drillSound.stop()
}catch(d){
console.log(d)
}this.playsound=!1
}
}
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay_problem2").requires("impact.entity").defines(function(){
EntityGameplay_problem2=ig.Entity.extend({
size:{
x:10,y:9
},problem:2,type:ig.Entity.TYPE.A,char1Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/tooth/toothproblem_02.png",10,9),zIndex:3,init:function(b,c,d){
this.parent(b,c,d);
this.animSheet=this.char1Sheet;
this.addAnim("normal",1,[0]);
this.currentAnim=this.anims.normal
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay_browncover").requires("impact.entity").defines(function(){
EntityGameplay_browncover=ig.Entity.extend({
size:{
x:23,y:26
},offset:{
x:0,y:0
},browncover:!0,zIndex:2,istouch:!1,playsound:!1,type:ig.Entity.TYPE.A,ent:0,char1Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/tooth/tooth_01_01_mix2.png",15,14),char2Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/tooth/tooth_01_02_mix2.png",17,18),char3Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/tooth/tooth_01_03_mix2.png",
21,22),char4Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/tooth/tooth_01_04_mix2.png",22,26),char5Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/tooth/tooth_02_01_mix2.png",23,26),char6Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/tooth/tooth_02_02_mix2.png",20,22),char7Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/tooth/tooth_02_03_mix2.png",17,18),char8Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/tooth/tooth_02_04_mix2.png",15,
14),char9Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/tooth/tooth_03_01_mix2.png",15,14),char10Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/tooth/tooth_03_02_mix2.png",17,18),char11Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/tooth/tooth_03_03_mix2.png",21,22),char12Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/tooth/tooth_03_04_mix2.png",22,26),char13Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/tooth/tooth_04_01_mix2.png",
23,26),char14Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/tooth/tooth_04_02_mix2.png",20,22),char15Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/tooth/tooth_04_03_mix2.png",17,18),char16Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/tooth/tooth_04_04_mix2.png",15,14),init:function(b,c,d){
this.parent(b,c,d);
this.offset.x=0.6;
this.offset.y=0.55;
switch(this.ent){
case 1:this.animSheet=this.char1Sheet;
this.pos.y+=1;
break;
case 2:this.animSheet=this.char2Sheet;
this.pos.y+=
1;
this.pos.x+=1;
break;
case 3:this.animSheet=this.char3Sheet;
this.pos.x+=1;
this.pos.y+=1;
break;
case 4:this.animSheet=this.char4Sheet;
this.pos.x+=1;
break;
case 5:this.animSheet=this.char5Sheet;
this.pos.x+=1;
break;
case 6:this.animSheet=this.char6Sheet;
this.pos.x+=1;
break;
case 7:this.animSheet=this.char7Sheet;
this.pos.x+=1;
this.pos.y+=1;
break;
case 8:this.animSheet=this.char8Sheet;
this.pos.x+=2;
this.pos.y+=1;
break;
case 9:this.animSheet=this.char9Sheet;
this.pos.x-=0.9;
this.pos.y+=1;
break;
case 10:this.animSheet=
this.char10Sheet;
this.pos.y+=1;
this.pos.x+=1;
break;
case 11:this.animSheet=this.char11Sheet;
this.pos.y+=1;
this.pos.x+=1;
break;
case 12:this.animSheet=this.char12Sheet;
this.pos.x+=1;
break;
case 13:this.animSheet=this.char13Sheet;
break;
case 14:this.animSheet=this.char14Sheet;
this.pos.x+=1;
this.pos.y+=1;
break;
case 15:this.animSheet=this.char15Sheet;
this.pos.x+=1;
this.pos.y+=1;
ig.ua.mobile&&(this.pos.y+=2);
break;
case 16:this.animSheet=this.char16Sheet,this.pos.x+=1
}this.pos.y-=1;
ig.ua.mobile&&(this.pos.y+=
1);
this.addAnim("normal",1,[2]);
this.currentAnim=this.anims.normal
},update:function(){
this.parent();
if(!1!=this.istouch){
var b=this.istouch.checkpointx>this.pos.x&&this.istouch.checkpointx<this.pos.x+this.size.x-2&&this.istouch.checkpointy==this.side?!0:!1;
console.log(b);
if(this.touches(this.istouch)&&!1==this.playsound){
try{
ig.game.brushSound.play(),ig.game.brushSound.loop=!0
}catch(c){
console.log(c)
}this.playsound=!0
}else if(!1==this.touches(this.istouch)&&!0==this.playsound&&!1==b){
try{
ig.game.brushSound.stop()
}catch(d){
console.log(d)
}console.log("1212");

this.playsound=!1
}
}
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay_problemcover").requires("impact.entity").defines(function(){
EntityGameplay_problemcover=ig.Entity.extend({
size:{
x:23,y:15
},zIndex:3,problem:3,istouch:!1,playsound:!1,type:ig.Entity.TYPE.A,ent:0,char1Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/tooth/toothprobem_01_01.png",15,11),char2Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/tooth/toothprobem_01_02.png",17,11),char3Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/tooth/toothprobem_01_03.png",21,
14),char4Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/tooth/toothprobem_01_04.png",24,15),char5Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/tooth/toothprobem_02_01.png",23,15),char6Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/tooth/toothprobem_02_02.png",20,14),char7Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/tooth/toothprobem_02_03.png",17,11),char8Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/tooth/toothprobem_02_04.png",
16,11),char9Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/tooth/toothprobem_03_01.png",15,11),char10Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/tooth/toothprobem_03_02.png",17,11),char11Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/tooth/toothprobem_03_03.png",21,14),char12Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/tooth/toothprobem_03_04.png",24,15),char13Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/tooth/toothprobem_04_01.png",
23,15),char14Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/tooth/toothprobem_04_02.png",20,14),char15Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/tooth/toothprobem_04_03.png",17,11),char16Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/tooth/toothprobem_04_04.png",16,11),init:function(b,c,d){
this.parent(b,c,d);
switch(this.ent){
case 1:this.animSheet=this.char1Sheet;
break;
case 2:this.animSheet=this.char2Sheet;
break;
case 3:this.animSheet=this.char3Sheet;
break;

case 4:this.animSheet=this.char4Sheet;
break;
case 5:this.animSheet=this.char5Sheet;
this.pos.x+=0.3;
break;
case 6:this.animSheet=this.char6Sheet;
this.pos.x+=0.1;
break;
case 7:this.animSheet=this.char7Sheet;
this.pos.x+=0.9;
break;
case 8:this.animSheet=this.char8Sheet;
this.pos.x+=1.1;
break;
case 9:this.animSheet=this.char9Sheet;
this.pos.y+=4;
break;
case 10:this.animSheet=this.char10Sheet;
this.pos.x+=0.9;
this.pos.y+=8.5;
break;
case 11:this.animSheet=this.char11Sheet;
this.pos.x+=0.3;
this.pos.y+=10;
break;
case 12:this.animSheet=
this.char12Sheet;
this.pos.x-=0.5;
this.pos.y+=10;
break;
case 13:this.animSheet=this.char13Sheet;
this.pos.y+=10.5;
this.pos.x+=0.9;
break;
case 14:this.animSheet=this.char14Sheet;
this.pos.x+=0.3;
this.pos.y+=10;
break;
case 15:this.animSheet=this.char15Sheet;
this.pos.x+=0.1;
this.pos.y+=8.5;
break;
case 16:this.animSheet=this.char16Sheet,this.pos.y+=4
}this.pos.X+=2.5;
this.addAnim("normal",1,[0]);
this.currentAnim=this.anims.normal;
this.offset.x=0.6;
this.offset.y=0.55
},update:function(){
this.parent();
if(!1!=this.istouch){
var b=
this.istouch.checkpointx>this.pos.x&&this.istouch.checkpointx<this.pos.x+this.size.x&&this.istouch.checkpointy>this.pos.y&&this.istouch.checkpointy<this.pos.y+this.size.y?!0:!1;
if(this.touches(this.istouch)&&!1==this.playsound&&!0==b){
try{
ig.game.drillSound.play(),ig.game.drillSound.loop=!0
}catch(c){
console.log(c)
}this.playsound=!0
}else if(!0==this.playsound&&!1==b){
console.log("stop");
try{
ig.game.drillSound.stop()
}catch(d){
console.log(d)
}this.playsound=!1
}
}
}
})
});
ig.baked=!0;

ig.module("game.entities.gameui_debtn").requires("impact.entity").defines(function(){
EntityGameui_debtn=ig.Entity.extend({
type:ig.Entity.TYPE.B,zIndex:25,canClick:!0,init:function(b,c,d){
this.parent(b,c,d);
this.animSheet=this.char1Sheet;
this.addAnim("normal",1,[0]);
this.currentAnim=this.anims.normal
},clicked:function(){
try{
ig.game.buttonSound.play()
}catch(b){
console.log(b)
}ig.game.getEntitiesByType(EntityGameplay_control)[0].spwandecorbox(this.detype)
}
})
});
ig.baked=!0;

ig.module("game.entities.gameui_btn_bg").requires("game.entities.gameui_debtn").defines(function(){
EntityGameui_btn_bg=EntityGameui_debtn.extend({
size:{
x:64,y:64
},zIndex:1,detype:0,char1Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/UI/UI_BG_BT.png",64,64),init:function(b,c,d){
this.parent(b,c,d)
},clicked:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.gameui_btn_sticker").requires("game.entities.gameui_debtn").defines(function(){
EntityGameui_btn_sticker=EntityGameui_debtn.extend({
size:{
x:64,y:64
},detype:2,char1Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/UI/UI_STICKER_BOTTON.png",64,64),init:function(b,c,d){
this.parent(b,c,d)
},clicked:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.gameui_btn_decor").requires("game.entities.gameui_debtn").defines(function(){
EntityGameui_btn_decor=EntityGameui_debtn.extend({
size:{
x:64,y:64
},zIndex:1,detype:1,char1Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/UI/UI_DECOR_BT.png",64,64),init:function(b,c,d){
this.parent(b,c,d)
},clicked:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.gameui_btn").requires("impact.entity").defines(function(){
EntityGameui_btn=ig.Entity.extend({
type:ig.Entity.TYPE.B,zIndex:25,canClick:!0,init:function(b,c,d){
this.parent(b,c,d);
this.animSheet=this.char1Sheet;
this.addAnim("normal",1,[0]);
this.currentAnim=this.anims.normal
},clicked:function(){
try{
ig.game.buttonSound.play()
}catch(b){
console.log(b)
}
}
})
});
ig.baked=!0;

ig.module("game.entities.gameui_btn_close").requires("game.entities.gameui_btn").defines(function(){
EntityGameui_btn_close=EntityGameui_btn.extend({
size:{
x:32,y:32
},zIndex:1,char1Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/UI/UI_CLOSE_BOX_BT.png",32,32),init:function(b,c,d){
this.parent(b,c,d)
},clicked:function(){
this.parent();
ig.game.getEntitiesByType(EntityGameplay_control)[0].killbox();
this.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.gameui_btn_reset").requires("game.entities.gameui_btn").defines(function(){
EntityGameui_btn_reset=EntityGameui_btn.extend({
size:{
x:64,y:64
},zIndex:1,char1Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/UI/UI_RESET_BT.png",64,64),init:function(b,c,d){
this.parent(b,c,d)
},clicked:function(){
this.parent();
ig.game.getEntitiesByType(EntityGameplay_control)[0].resetdecor();
ig.game.endGame()
}
})
});
ig.baked=!0;

ig.module("game.entities.gameui_btn_left").requires("game.entities.gameui_btn").defines(function(){
EntityGameui_btn_left=EntityGameui_btn.extend({
size:{
x:19,y:45
},char1Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/UI/UI_LEFT.png",19,45),init:function(b,c,d){
this.parent(b,c,d)
},clicked:function(){
this.parent();
ig.game.getEntitiesByType(EntityGameplay_control)[0].move(0)
}
})
});
ig.baked=!0;

ig.module("game.entities.gameui_btn_right").requires("game.entities.gameui_btn").defines(function(){
EntityGameui_btn_right=EntityGameui_btn.extend({
size:{
x:19,y:45
},char1Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/UI/UI_RIGHT.png",19,45),init:function(b,c,d){
this.parent(b,c,d)
},clicked:function(){
this.parent();
ig.game.getEntitiesByType(EntityGameplay_control)[0].move(1)
}
})
});
ig.baked=!0;

ig.module("game.entities.gameui_btn_save").requires("game.entities.gameui_btn").defines(function(){
EntityGameui_btn_save=EntityGameui_btn.extend({
size:{
x:64,y:64
},zIndex:1,savedpngnum:-1,overwrite:!0,timer:null,maxpic:0,char1Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/UI/UI_SAVE_BTN.png",64,64),init:function(b,c,d){
this.parent(b,c,d);
this.savedpngnum=ig.game.localRecord.length;
this.mixpic=ig.ua.mobile?9:12;
ig.ua.android&&3.2>ig.game.androidversion&&(this.currentAnim.alpha=0,this.type=
ig.Entity.TYPE.A)
},update:function(){
this.parent();
if(this.timer&&0<this.timer.delta()){
var b=ig.game.getEntitiesByType(EntityGameplay_control)[0],c=ig.game.getEntitiesByType(EntityGameui_btn_home)[0];
null==ig.game.localRecord[this.savedpngnum]&&ig.game.localRecord.length<this.mixpic?(ig.game.localRecord.push([this.saveBigPng()]),ig.game.savePlayerRecord(),c.currentAnim.alpha=1,this.currentAnim.alpha=1,this.type=c.type=ig.Entity.TYPE.B,b.spawnmessagebox(!0),console.log("1111")):ig.game.localRecord.length>=
this.mixpic?(c.currentAnim.alpha=1,this.currentAnim.alpha=1,this.type=c.type=ig.Entity.TYPE.B,b.spawnmessagebox(!1)):ig.game.localRecord.length>=this.mixpic&&ig.ua.mobile?(c.currentAnim.alpha=1,this.currentAnim.alpha=1,this.type=c.type=ig.Entity.TYPE.B,b.spawnmessagebox(!1)):b.spawncheckoverwritebox();
this.timer=null
}
},overwrite:function(){
ig.game.localRecord[this.savedpngnum]=[this.saveBigPng()];
ig.game.savePlayerRecord();
var b=ig.game.getEntitiesByType(EntityGameui_btn_home)[0],c=ig.game.getEntitiesByType(EntityGameui_btn_save)[0];

b.currentAnim.alpha=1;
c.currentAnim.alpha=1;
b.type=ig.Entity.TYPE.B;
c.type=ig.Entity.TYPE.B;
b=ig.game.getEntitiesByType(EntityGamepop);
for(i=0;
i<b.length;
i++)b[i].kill();
ig.game.getEntitiesByType(EntityGameplay_control)[0].spawnmessagebox(!0);
console.log("overwrite")
},newrecord:function(){
console.log("new");
ig.game.localRecord.push([this.saveBigPng()]);
ig.game.savePlayerRecord();
var b=ig.game.getEntitiesByType(EntityGameui_btn_home)[0],c=ig.game.getEntitiesByType(EntityGameui_btn_save)[0];
b.currentAnim.alpha=
1;
c.currentAnim.alpha=1;
b.type=ig.Entity.TYPE.B;
c.type=ig.Entity.TYPE.B;
b=ig.game.getEntitiesByType(EntityGamepop);
for(i=0;
i<b.length;
i++)b[i].kill();
ig.game.getEntitiesByType(EntityGameplay_control)[0].spawnmessagebox(!0);
console.log("newfile")
},clicked:function(){
this.parent();
var b=ig.game.getEntitiesByType(EntityGameui_btn_home)[0];
b.currentAnim.alpha=0;
this.currentAnim.alpha=0;
this.type=b.type=ig.Entity.TYPE.A;
this.timer=new ig.Timer(0.1);
_SETTINGS.API.Enabled&&_SETTINGS.API.Log.Events.EndGame&&
(console.log("Log events end game enabled"),this.API_LOG_EVENTS_END_GAME)
},saveBigPng:function(){
if(ig.ua.mobile)var b=480,c=640;
else b=640,c=480;
var d=ig.system.context.getImageData(0,0,b,c),f=document.createElement("canvas");
f.width=b;
f.height=c;
f.getContext("2d").putImageData(d,0,0);
return f.toDataURL("image/png")
}
})
});
ig.baked=!0;

ig.module("game.entities.gameui_selectdecor").requires("impact.entity").defines(function(){
EntityGameui_selectdecor=ig.Entity.extend({
size:{
x:113,y:107
},detype:0,denum:0,type:ig.Entity.TYPE.A,char1Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/UI/bgdecormix.png",113,107),char2Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/UI/picdecormix.png",113,107),char3Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/UI/stickerdecormix.png",113,107),init:function(b,c,d){
this.parent(b,
c,d);
switch(this.detype){
case 0:this.animSheet=this.char1Sheet;
break;
case 1:this.animSheet=this.char2Sheet;
break;
case 2:this.animSheet=this.char3Sheet
}this.addAnim("n0",1,[0]);
this.addAnim("n1",1,[1]);
this.addAnim("n2",1,[2]);
this.addAnim("n3",1,[3]);
this.addAnim("n4",1,[4]);
this.addAnim("n5",1,[5]);
switch(this.denum){
case 0:this.currentAnim=this.anims.n0;
break;
case 1:this.currentAnim=this.anims.n1;
break;
case 2:this.currentAnim=this.anims.n2
}
},update:function(){
switch(this.denum){
case 0:this.currentAnim=
this.anims.n0;
break;
case 1:this.currentAnim=this.anims.n1;
break;
case 2:this.currentAnim=this.anims.n2;
break;
case 3:this.currentAnim=this.anims.n3;
break;
case 4:this.currentAnim=this.anims.n4;
break;
case 5:this.currentAnim=this.anims.n5
}this.type=ig.Entity.TYPE.B
},clicked:function(){
try{
ig.game.buttonSound.play()
}catch(b){
console.log(b)
}ig.game.getEntitiesByType(EntityGameplay_control)[0].spwandecoration(this.detype,this.denum)
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay_sticker").requires("impact.entity").defines(function(){
EntityGameplay_sticker=ig.Entity.extend({
zIndex:30,size:{
x:0,y:0
},denum:-1,type:ig.Entity.TYPE.B,canclick:!0,target:null,checkAgainst:ig.Entity.TYPE.A,sticker1:new ig.AnimationSheet("media/graphics/sprites/desktop/decoration/pic_02_01.png",10,9),sticker2:new ig.AnimationSheet("media/graphics/sprites/desktop/decoration/pic_02_02.png",23,20),sticker3:new ig.AnimationSheet("media/graphics/sprites/desktop/decoration/pic_02_03.png",
15,15),sticker4:new ig.AnimationSheet("media/graphics/sprites/desktop/decoration/pic_02_04.png",14,14),sticker5:new ig.AnimationSheet("media/graphics/sprites/desktop/decoration/pic_02_05.png",13,18),sticker6:new ig.AnimationSheet("media/graphics/sprites/desktop/decoration/pic_02_06.png",13,13),init:function(b,c,d){
this.parent(b,c,d);
switch(this.denum){
case 0:this.animSheet=this.sticker1;
break;
case 1:this.animSheet=this.sticker2;
break;
case 2:this.animSheet=this.sticker3;
break;
case 3:this.animSheet=
this.sticker4;
break;
case 4:this.animSheet=this.sticker5;
break;
case 5:this.animSheet=this.sticker6
}this.addAnim("normal",1,[0]);
this.currentAnim=this.anims.normal;
this.size.x=this.animSheet.width;
this.size.y=this.animSheet.height;
ig.game.getEntitiesByType(EntityGameplay_control)[0].controlallbtn(0)
},update:function(){
this.parent();
var b=ig.game.getEntitiesByType(EntityPointer)[0];
this.canclick&&(this.pos.x=b.pos.x,this.pos.y=b.pos.y,this.currentAnim.alpha=0)
},clicked:function(){
null==this.target&&
this.kill();
if(this.target){
var b=ig.game.getEntitiesByType(EntityPointer)[0];
b.pos.x>this.target.pos.x&&b.pos.x<this.target.pos.x+this.target.size.x-2&&b.pos.y>this.target.pos.y&&b.pos.y<this.target.pos.y+this.target.size.y||(this.target=null,this.kill())
}this.target&&(this.canclick=!1,this.currentAnim.alpha=1,this.pos.x=this.target.pos.x+this.target.size.x/2-this.size.x/2,this.pos.y=this.target.pos.y+this.target.size.y/2-this.size.y/2);
ig.game.getEntitiesByType(EntityGameplay_control)[0].controlallbtn(1)
},
check:function(b){
!0==b.tooth&&this.pos.x>b.pos.x&&(this.pos.x<b.pos.x+b.size.x-1.5&&this.pos.y>b.pos.y&&this.pos.y<b.pos.y+b.size.y)&&(this.target=b)
},released:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay_decoration").requires("impact.entity").defines(function(){
EntityGameplay_decoration=ig.Entity.extend({
zIndex:30,size:{
x:0,y:0
},denum:-1,type:ig.Entity.TYPE.B,canclick:!0,target:null,checkAgainst:ig.Entity.TYPE.A,decoration1:new ig.AnimationSheet("media/graphics/sprites/desktop/decoration/pic_01_01.png",106,91),decoration2:new ig.AnimationSheet("media/graphics/sprites/desktop/decoration/pic_01_02.png",110,111),decoration3:new ig.AnimationSheet("media/graphics/sprites/desktop/decoration/pic_01_03.png",
161,153),decoration4:new ig.AnimationSheet("media/graphics/sprites/desktop/decoration/pic_01_04.png",91,78),decoration5:new ig.AnimationSheet("media/graphics/sprites/desktop/decoration/pic_01_05.png",52,57),init:function(b,c,d){
this.parent(b,c,d);
switch(this.denum){
case 0:this.animSheet=this.decoration1;
break;
case 1:this.animSheet=this.decoration2;
break;
case 2:this.animSheet=this.decoration3;
break;
case 3:this.animSheet=this.decoration4;
break;
case 4:this.animSheet=this.decoration5
}this.addAnim("normal",
1,[0]);
this.currentAnim=this.anims.normal;
this.size.x=this.animSheet.width;
this.size.y=this.animSheet.height;
ig.game.getEntitiesByType(EntityGameplay_control)[0].controlallbtn(0)
},update:function(){
this.parent();
var b=ig.game.getEntitiesByType(EntityPointer)[0];
this.canclick&&(this.pos.x=b.pos.x-this.size.x/2,this.pos.y=b.pos.y-this.size.y/2)
},clicked:function(){
this.canclick=!0;
ig.game.getEntitiesByType(EntityGameplay_control)[0].controlallbtn(1)
},released:function(){
this.canclick=!1;
ig.game.getEntitiesByType(EntityGameplay_control)[0].controlallbtn(1)
}
})
});

ig.baked=!0;
ig.module("game.entities.gamepop").requires("impact.entity").defines(function(){
EntityGamepop=ig.Entity.extend({
type:ig.Entity.TYPE.B,zIndex:50,init:function(b,c,d){
this.parent(b,c,d);
this.animSheet=this.char1Sheet;
this.addAnim("normal",1,[0]);
this.currentAnim=this.anims.normal
},update:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.gamepop_btn_no").requires("game.entities.gamepop").defines(function(){
EntityGamepop_btn_no=EntityGamepop.extend({
size:{
x:64,y:64
},endTimer:null,char1Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/pop/pop_no.png",64,64),init:function(b,c,d){
this.parent(b,c,d);
this.zIndex+=1;
this.animSheet=this.char1Sheet;
this.addAnim("normal",1,[0]);
this.currentAnim=this.anims.normal
},update:function(){
this.parent();
this.endTimer&&0<this.endTimer.delta()&&(ig.game.getEntitiesByType(EntityGameui_btn_save)[0].newrecord(),
console.log("no"),this.endTimer=null)
},clicked:function(){
try{
ig.game.buttonSound.play()
}catch(b){
console.log(b)
}var c=ig.game.getEntitiesByType(EntityGamepop);
for(i=0;
i<c.length;
i++)c[i].currentAnim.alpha=0;
this.endTimer=new ig.Timer(0.1)
}
})
});
ig.baked=!0;

ig.module("game.entities.gamepop_btn_yes").requires("game.entities.gamepop").defines(function(){
EntityGamepop_btn_yes=EntityGamepop.extend({
size:{
x:64,y:64
},timer:null,char1Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/pop/pop_yes.png",64,64),init:function(b,c,d){
this.parent(b,c,d);
this.zIndex+=1;
this.animSheet=this.char1Sheet;
this.addAnim("normal",1,[0]);
this.currentAnim=this.anims.normal
},update:function(){
this.parent();
this.endTimer&&0<this.endTimer.delta()&&(ig.game.getEntitiesByType(EntityGameui_btn_save)[0].overwrite(),
console.log("yes"),this.endTimer=null)
},clicked:function(){
try{
ig.game.buttonSound.play()
}catch(b){
console.log(b)
}var c=ig.game.getEntitiesByType(EntityGamepop);
for(i=0;
i<c.length;
i++)c[i].currentAnim.alpha=0;
this.endTimer=new ig.Timer(0.1)
}
})
});
ig.baked=!0;

ig.module("game.entities.gamepop_word").requires("game.entities.gamepop").defines(function(){
EntityGamepop_word=EntityGamepop.extend({
size:{
x:322,y:61
},type:ig.Entity.TYPE.A,char1Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/pop/pop_word.png",322,61),init:function(b,c,d){
this.parent(b,c,d);
this.zIndex+=1;
this.animSheet=this.char1Sheet;
this.addAnim("normal",1,[0]);
this.currentAnim=this.anims.normal
},update:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.gamepop_fail").requires("game.entities.gamepop").defines(function(){
EntityGamepop_fail=EntityGamepop.extend({
size:{
x:299,y:121
},type:ig.Entity.TYPE.A,deadtime:1,dead:!1,char1Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/pop/pop_fail.png",299,121),init:function(b,c,d){
this.parent(b,c,d);
this.zIndex+=1;
this.animSheet=this.char1Sheet;
this.addAnim("normal",1,[0]);
this.currentAnim=this.anims.normal
},update:function(){
this.parent();
!0==this.dead&&(this.timer=new ig.Timer(1),
this.dead=!1);
this.timer&&0<this.timer.delta()&&(this.kill(),ig.game.getEntitiesByType(EntityGamepop_box)[0].kill(),this.timer=null)
}
})
});
ig.baked=!0;

ig.module("game.entities.gamepop_success").requires("game.entities.gamepop").defines(function(){
EntityGamepop_success=EntityGamepop.extend({
size:{
x:241,y:60
},type:ig.Entity.TYPE.A,deadtime:1,dead:!1,char1Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/pop/pop_success.png",241,60),init:function(b,c,d){
this.parent(b,c,d);
this.zIndex+=1;
this.animSheet=this.char1Sheet;
this.addAnim("normal",1,[0]);
this.currentAnim=this.anims.normal
},update:function(){
this.parent();
!0==this.dead&&(this.timer=
new ig.Timer(1),this.dead=!1);
this.timer&&0<this.timer.delta()&&(this.kill(),ig.game.getEntitiesByType(EntityGamepop_box)[0].kill(),this.timer=null)
}
})
});
ig.baked=!0;

ig.module("game.entities.gamepop_box").requires("game.entities.gamepop").defines(function(){
EntityGamepop_box=EntityGamepop.extend({
size:{
x:326,y:207
},type:ig.Entity.TYPE.A,deadtime:1,dead:!1,char1Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/pop/pop_box.png",326,207),init:function(b,c,d){
this.parent(b,c,d);
this.animSheet=this.char1Sheet;
this.addAnim("normal",1,[0]);
this.currentAnim=this.anims.normal;
console.log("aaa")
},update:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay_control").requires("impact.entity","game.entities.gameui_box","game.entities.gameplay_problem1","game.entities.gameplay_problem2","game.entities.gameplay_browncover","game.entities.gameplay_problemcover","game.entities.gameui_btn_bg","game.entities.gameui_btn_sticker","game.entities.gameui_btn_decor","game.entities.gameui_btn_close","game.entities.gameui_btn_reset","game.entities.gameui_btn_left","game.entities.gameui_btn_right","game.entities.gameui_btn_save","game.entities.gameui_selectdecor",
"game.entities.gameplay_sticker","game.entities.gameplay_decoration","game.entities.gamepop_btn_no","game.entities.gamepop_btn_yes","game.entities.gamepop_word","game.entities.gamepop_fail","game.entities.gamepop_success","game.entities.gamepop_box").defines(function(){
EntityGameplay_control=ig.Entity.extend({
size:{
x:40,y:40
},init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent()
},draw:function(){

},selecttooth:function(){
ig.game.spawnEntity(EntityGameui_box,ig.system.width/2-228.5,
ig.system.height-159);
var b=ig.game.getEntitiesByType(EntityGameui_box)[0];
ig.game.spawnEntity(EntityGameui_toothbox,b.pos.x+114.25-44,b.pos.y+79.5-47,{
toothtype:0
});
ig.game.spawnEntity(EntityGameui_toothbox,b.pos.x+228.5-44,b.pos.y+79.5-47,{
toothtype:1
});
ig.game.spawnEntity(EntityGameui_toothbox,b.pos.x+342.75-44,b.pos.y+79.5-47,{
toothtype:2
});
ig.game.getEntitiesByType(EntityGameui_btn_next)[0].type=ig.Entity.TYPE.A;
b=ig.game.getEntitiesByType(EntityGameplay_selecttools);
for(i=0;
i<b.length;
i++)b[i].type=
ig.Entity.TYPE.A
},finishselecttooth:function(){
console.log("del");
ig.game.getEntitiesByType(EntityGameui_box)[0].kill();
var b=ig.game.getEntitiesByType(EntityGameui_toothbox);
for(i=0;
i<b.length;
i++)ig.game.getEntitiesByType(EntityGameui_toothbox)[0].kill();
ig.game.getEntitiesByType(EntityGameplay_tools2)[0].target.currentAnim.alpha=1;
ig.game.getEntitiesByType(EntityGameui_btn_next)[0].type=ig.Entity.TYPE.B;
b=ig.game.getEntitiesByType(EntityGameplay_selecttools);
for(i=0;
i<b.length;
i++)b[i].type=ig.Entity.TYPE.B
},
spawnproblem:function(b){
switch(Math.floor(3*Math.random())){
case 1:ig.game.spawnEntity(EntityGameplay_problem1,b.pos.x+b.size.x/2-5,b.pos.y+b.size.y/2-5);
break;
case 2:ig.game.spawnEntity(EntityGameplay_problem2,b.pos.x+b.size.x/2-5,b.pos.y+b.size.y/2-5)
}
},spawnbrown:function(b){
ig.game.spawnEntity(EntityGameplay_browncover,b.pos.x,b.pos.y,{
ent:b.ent,offset:b.offset,toothnum:b,side:b.side
});
ig.game.spawnEntity(EntityGameplay_problemcover,b.pos.x,b.pos.y,{
ent:b.ent,offset:b.offset,toothnum:b
})
},next:function(b){
if(1==
b){
b=ig.game.getEntitiesByType(EntityGameplay_selecttools);
for(i=0;
i<b.length;
i++)b[i].kill();
ig.game.getEntitiesByType(EntityGameplay_tray)[0].kill();
ig.game.spawnEntity(EntityGameui_btn_bg,ig.system.width/2-32,ig.system.height-60);
ig.game.spawnEntity(EntityGameui_btn_sticker,ig.system.width/2-32+100,ig.system.height-60);
ig.game.spawnEntity(EntityGameui_btn_decor,ig.system.width/2-32-100,ig.system.height-60);
ig.ua.mobile?ig.game.spawnEntity(EntityGameui_btn_reset,16,100):ig.game.spawnEntity(EntityGameui_btn_reset,
32,100)
}else if(2==b){
b=ig.game.getEntitiesByType(EntityGameui_debtn);
for(i=0;
i<b.length;
i++)b[i].kill();
ig.game.getEntitiesByType(EntityGameui_btn_reset)[0].kill();
ig.game.getEntitiesByType(EntityGameui_btn_next)[0].kill();
b=ig.game.getEntitiesByType(EntityGameui_btn_close);
1<=b.length&&(console.log("1212"),this.killbox(),b[0].kill());
ig.ua.mobile?ig.game.spawnEntity(EntityGameui_btn_save,16,100):ig.game.spawnEntity(EntityGameui_btn_save,32,100)
}
},spwandecorbox:function(b){
ig.game.spawnEntity(EntityGameui_box,
ig.system.width/2-228.5,ig.system.height-159);
ig.game.spawnEntity(EntityGameui_btn_close,ig.system.width/2+228.5-32,ig.system.height-159);
ig.game.spawnEntity(EntityGameui_btn_left,ig.system.width/2-200,ig.system.height-79.5-22.5);
ig.game.spawnEntity(EntityGameui_btn_right,ig.system.width/2+200-19,ig.system.height-79.5-22.5);
ig.game.spawnEntity(EntityGameui_selectdecor,ig.system.width/2-56.5-120,ig.system.height-79.5-53.5,{
detype:b,denum:0
});
ig.game.spawnEntity(EntityGameui_selectdecor,ig.system.width/
2-56.5,ig.system.height-79.5-53.5,{
detype:b,denum:1
});
ig.game.spawnEntity(EntityGameui_selectdecor,ig.system.width/2-56.5+120,ig.system.height-79.5-53.5,{
detype:b,denum:2
});
b=ig.game.getEntitiesByType(EntityGameui_debtn);
for(i=0;
i<b.length;
i++)b[i].type=ig.Entity.TYPE.A
},killbox:function(){
ig.game.getEntitiesByType(EntityGameui_btn_left)[0].kill();
ig.game.getEntitiesByType(EntityGameui_btn_right)[0].kill();
ig.game.getEntitiesByType(EntityGameui_box)[0].kill();
var b=ig.game.getEntitiesByType(EntityGameui_selectdecor);

for(i=0;
i<b.length;
i++)console.log(i),b[i].kill();
b=ig.game.getEntitiesByType(EntityGameui_debtn);
for(i=0;
i<b.length;
i++)b[i].type=ig.Entity.TYPE.B
},move:function(b){
var c=ig.game.getEntitiesByType(EntityGameui_selectdecor),d=2;
2==c[0].detype&&(d=3);
switch(b){
case 0:0>=c[0].denum||(c[0].denum--,c[1].denum--,c[2].denum--);
break;
case 1:c[0].denum>=d||(c[0].denum++,c[1].denum++,c[2].denum++)
}
},spwandecoration:function(b,c){
switch(b){
case 0:this.changebg(c);
break;
case 1:this.adddecor(c);
break;
case 2:this.addstick(c)
}
},
changebg:function(b){
var c=ig.game.backgroundMaps[0];
if(ig.ua.mobile)switch(b){
case 0:c.init(c.tilesize,c.data,"media/graphics/sprites/mobile/bg/bg_01.png");
break;
case 1:c.init(c.tilesize,c.data,"media/graphics/sprites/mobile/bg/bg_02.png");
break;
case 2:c.init(c.tilesize,c.data,"media/graphics/sprites/mobile/bg/bg_03.png");
break;
case 3:c.init(c.tilesize,c.data,"media/graphics/sprites/mobile/bg/bg_04.png");
break;
case 4:c.init(c.tilesize,c.data,"media/graphics/sprites/mobile/bg/bg_05.png")
}else switch(b){
case 0:c.init(c.tilesize,
c.data,"media/graphics/sprites/desktop/bg/bg_01.png");
break;
case 1:c.init(c.tilesize,c.data,"media/graphics/sprites/desktop/bg/bg_02.png");
break;
case 2:c.init(c.tilesize,c.data,"media/graphics/sprites/desktop/bg/bg_03.png");
break;
case 3:c.init(c.tilesize,c.data,"media/graphics/sprites/desktop/bg/bg_04.png");
break;
case 4:c.init(c.tilesize,c.data,"media/graphics/sprites/desktop/bg/bg_05.png")
}
},addstick:function(b){
switch(b){
case 0:ig.game.spawnEntity(EntityGameplay_sticker,-100,-100,{
denum:0
});
break;

case 1:ig.game.spawnEntity(EntityGameplay_sticker,-100,-100,{
denum:1
});
break;
case 2:ig.game.spawnEntity(EntityGameplay_sticker,-100,-100,{
denum:2
});
break;
case 3:ig.game.spawnEntity(EntityGameplay_sticker,-100,-100,{
denum:3
});
break;
case 4:ig.game.spawnEntity(EntityGameplay_sticker,-100,-100,{
denum:4
});
break;
case 5:ig.game.spawnEntity(EntityGameplay_sticker,-100,-100,{
denum:5
})
}
},adddecor:function(b){
switch(b){
case 0:ig.game.spawnEntity(EntityGameplay_decoration,100,100,{
denum:0
});
break;
case 1:ig.game.spawnEntity(EntityGameplay_decoration,
100,100,{
denum:1
});
break;
case 2:ig.game.spawnEntity(EntityGameplay_decoration,100,100,{
denum:2
});
break;
case 3:ig.game.spawnEntity(EntityGameplay_decoration,100,100,{
denum:3
});
break;
case 4:ig.game.spawnEntity(EntityGameplay_decoration,100,100,{
denum:4
})
}
},controlallbtn:function(b){
var c=ig.game.getEntitiesByType(EntityGameui_btn);
switch(b){
case 0:for(i=0;
i<c.length;
i++)c[i].type=ig.Entity.TYPE.A;
break;
case 1:for(i=0;
i<c.length;
i++)c[i].type=ig.Entity.TYPE.B
}
},resetdecor:function(){
var b=ig.game.getEntitiesByType(EntityGameplay_sticker);

if(0!=b.length)for(i=0;
i<b.length;
i++)b[i].kill(),console.log("kill1");
b=ig.game.getEntitiesByType(EntityGameplay_decoration);
if(0!=b.length)for(i=0;
i<b.length;
i++)b[i].kill(),console.log("kill2")
},spawncheckoverwritebox:function(){
ig.game.spawnEntity(EntityGamepop_box,ig.system.width/2-163,ig.system.height/2-103.5);
ig.game.spawnEntity(EntityGamepop_btn_no,ig.system.width/2+10,ig.system.height/2);
ig.game.spawnEntity(EntityGamepop_btn_yes,ig.system.width/2-64-10,ig.system.height/2);
ig.game.spawnEntity(EntityGamepop_word,
ig.system.width/2-163,ig.system.height/2-103.5+10)
},spawnmessagebox:function(b){
!0==b?(ig.game.spawnEntity(EntityGamepop_box,ig.system.width/2-163,ig.system.height/2-103.5,{
dead:!0
}),ig.game.spawnEntity(EntityGamepop_success,ig.system.width/2-120.5,ig.system.height/2-103.5+50,{
dead:!0
})):(ig.game.spawnEntity(EntityGamepop_box,ig.system.width/2-163,ig.system.height/2-103.5,{
dead:!0
}),ig.game.spawnEntity(EntityGamepop_fail,ig.system.width/2-149.5,ig.system.height/2-103.5+40,{
dead:!0
}))
}
})
});

ig.baked=!0;

ig.module("game.entities.gameplay_selecttooth").requires("impact.entity").defines(function(){
EntityGameplay_selecttooth=ig.Entity.extend({
toothblack:!1,toothproblem:-1,toothtype:-1,clean:0,tooth:!0,type:ig.Entity.TYPE.A,zIndex:1,init:function(b,c,d){
this.parent(b,c,d);
this.animSheet=this.char1Sheet;
this.addAnim("white",1,[0]);
this.addAnim("black",1,[1]);
this.addAnim("brown",1,[0]);
this.addAnim("type2",1,[3]);
this.addAnim("type3",1,[4]);
this.currentAnim=this.anims.white;
b=Math.floor(3*Math.random());

if("undefined"==typeof wm)var f=ig.game.getEntitiesByType(EntityGameplay_control)[0];
if("undefined"==typeof wm)switch(b){
case 0:this.currentAnim=this.anims.white;
f.spawnproblem(this);
break;
case 1:this.currentAnim=this.anims.white;
this.clean=1;
f.spawnproblem(this);
f.spawnbrown(this);
break;
case 2:this.currentAnim=this.anims.black,this.toothblack=!0
}
},update:function(){
this.parent();
0<this.clean?this.currentAnim=this.anims.white:this.toothblack&&0>=this.clean?this.currentAnim=this.anims.black:-1==this.toothtype&&
(this.currentAnim=this.anims.white);
switch(this.toothtype){
case 0:this.currentAnim=this.anims.white;
break;
case 1:this.currentAnim=this.anims.type2;
break;
case 2:this.currentAnim=this.anims.type3
}
}
})
});
ig.baked=!0;

ig.module("game.entities.gametooth14").requires("game.entities.gameplay_selecttooth").defines(function(){
EntityGametooth14=EntityGameplay_selecttooth.extend({
size:{
x:20,y:22
},side:!1,ent:14,char1Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/tooth/tooth_04_02_mix2.png",20,22),init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent();
this.currentAnim==this.anims.type3&&(this.offset.y=-1)
}
})
});
ig.baked=!0;

ig.module("game.entities.gameui_btn_next").requires("game.entities.gameui_btn").defines(function(){
EntityGameui_btn_next=EntityGameui_btn.extend({
size:{
x:64,y:64
},zIndex:1,stat:1,char1Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/UI/UI_NEXT_BT.png",64,64),init:function(b,c,d){
this.parent(b,c,d)
},clicked:function(){
this.parent();
ig.game.getEntitiesByType(EntityGameplay_control)[0].next(this.stat);
this.stat++
}
})
});
ig.baked=!0;

ig.module("game.entities.gametooth3").requires("game.entities.gameplay_selecttooth").defines(function(){
EntityGametooth3=EntityGameplay_selecttooth.extend({
size:{
x:21,y:22
},side:1,ent:3,char1Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/tooth/tooth_01_03_mix2.png",21,22),init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent();
this.currentAnim==this.anims.type3&&(this.offset.y=0)
}
})
});
ig.baked=!0;

ig.module("game.entities.gametooth2").requires("game.entities.gameplay_selecttooth").defines(function(){
EntityGametooth2=EntityGameplay_selecttooth.extend({
size:{
x:17,y:18
},side:1,ent:2,char1Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/tooth/tooth_01_02_mix2.png",17,18),init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.gametooth15").requires("game.entities.gameplay_selecttooth").defines(function(){
EntityGametooth15=EntityGameplay_selecttooth.extend({
size:{
x:17,y:18
},side:!1,ent:15,char1Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/tooth/tooth_04_03_mix2.png",17,18),init:function(b,c,d){
this.parent(b,c,d);
this.pos.y=ig.ua.mobile?this.pos.y+2.2:this.pos.y-0.2
},update:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.gametooth10").requires("game.entities.gameplay_selecttooth").defines(function(){
EntityGametooth10=EntityGameplay_selecttooth.extend({
size:{
x:17,y:18
},side:!1,ent:10,char1Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/tooth/tooth_03_02_mix2.png",17,18),init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.gametooth6").requires("game.entities.gameplay_selecttooth").defines(function(){
EntityGametooth6=EntityGameplay_selecttooth.extend({
size:{
x:20,y:21
},side:1,ent:6,char1Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/tooth/tooth_02_02_mix2.png",20,22),init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent();
this.currentAnim==this.anims.white&&(this.offset.x=0.5);
this.currentAnim==this.anims.type3&&(this.offset.y=1)
}
})
});
ig.baked=!0;

ig.module("game.entities.gametooth7").requires("game.entities.gameplay_selecttooth").defines(function(){
EntityGametooth7=EntityGameplay_selecttooth.extend({
size:{
x:17,y:18
},side:1,ent:7,char1Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/tooth/tooth_02_03_mix2.png",17,18),init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent();
this.currentAnim==this.anims.type3&&(this.offset.y=1);
this.currentAnim==this.anims.white&&(this.offset.x=-1)
}
})
});
ig.baked=!0;

ig.module("game.entities.gametooth4").requires("game.entities.gameplay_selecttooth").defines(function(){
EntityGametooth4=EntityGameplay_selecttooth.extend({
size:{
x:22,y:25
},side:1,ent:4,char1Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/tooth/tooth_01_04_mix2.png",22,26),init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.gametooth9").requires("game.entities.gameplay_selecttooth").defines(function(){
EntityGametooth9=EntityGameplay_selecttooth.extend({
size:{
x:15,y:13
},side:!1,name:"tooth9",ent:9,char1Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/tooth/tooth_03_01_mix2.png",15,14),init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent();
this.currentAnim==this.anims.white&&(this.offset.x=1)
}
})
});
ig.baked=!0;

ig.module("game.entities.gametooth8").requires("game.entities.gameplay_selecttooth").defines(function(){
EntityGametooth8=EntityGameplay_selecttooth.extend({
size:{
x:15,y:14
},side:1,ent:8,char1Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/tooth/tooth_02_04_mix2.png",15,14),init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent();
this.currentAnim==this.anims.white&&(this.offset.x=-1.5);
this.currentAnim==this.anims.brown&&(this.offset.x=-0.5)
}
})
});
ig.baked=!0;

ig.module("game.entities.gameui_btn_home").requires("game.entities.gameui_btn").defines(function(){
EntityGameui_btn_home=EntityGameui_btn.extend({
size:{
x:64,y:64
},zIndex:1,char1Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/UI/UI_HOME_BT.png",64,64),init:function(b,c,d){
this.parent(b,c,d)
},clicked:function(){
this.parent();
ig.game.director.loadLevel(1)
}
})
});
ig.baked=!0;

ig.module("game.entities.gametooth12").requires("game.entities.gameplay_selecttooth").defines(function(){
EntityGametooth12=EntityGameplay_selecttooth.extend({
size:{
x:22,y:25
},side:!1,ent:12,char1Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/tooth/tooth_03_04_mix2.png",22,26),init:function(b,c,d){
this.parent(b,c,d);
ig.ua.mobile&&this.currentAnim==this.anims.black&&(this.pos.y-=1)
},update:function(){
this.parent();
this.currentAnim==this.anims.type3&&(this.offset.y=-1)
}
})
});
ig.baked=!0;

ig.module("game.entities.gametooth13").requires("game.entities.gameplay_selecttooth").defines(function(){
EntityGametooth13=EntityGameplay_selecttooth.extend({
size:{
x:23,y:25
},side:!1,ent:13,char1Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/tooth/tooth_04_01_mix2.png",23,26),init:function(b,c,d){
this.parent(b,c,d);
ig.ua.mobile&&this.currentAnim==this.anims.black&&(this.pos.y-=1)
},update:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.gametooth11").requires("game.entities.gameplay_selecttooth").defines(function(){
EntityGametooth11=EntityGameplay_selecttooth.extend({
size:{
x:21,y:22
},side:!1,ent:11,char1Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/tooth/tooth_03_03_mix2.png",21,22),init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent();
this.currentAnim==this.anims.white&&(this.offset.x=-1);
this.currentAnim==this.anims.type3&&(this.offset.y=-2)
}
})
});
ig.baked=!0;

ig.module("game.entities.gametooth16").requires("game.entities.gameplay_selecttooth").defines(function(){
EntityGametooth16=EntityGameplay_selecttooth.extend({
size:{
x:15,y:13
},side:!1,ent:16,char1Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/tooth/tooth_04_04_mix2.png",15,14),init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent();
this.currentAnim==this.anims.white&&(this.offset.x=-1)
}
})
});
ig.baked=!0;

ig.module("game.entities.gametooth1").requires("game.entities.gameplay_selecttooth").defines(function(){
EntityGametooth1=EntityGameplay_selecttooth.extend({
size:{
x:15,y:14
},side:1,ent:1,char1Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/tooth/tooth_01_01_mix2.png",15,14),init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.gametooth5").requires("game.entities.gameplay_selecttooth").defines(function(){
EntityGametooth5=EntityGameplay_selecttooth.extend({
size:{
x:23,y:25
},side:1,ent:5,char1Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/tooth/tooth_02_01_mix2.png",23,26),init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent();
this.currentAnim==this.anims.white&&(this.offset.x=-1)
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay_tray").requires("impact.entity").defines(function(){
EntityGameplay_tray=ig.Entity.extend({
size:{
x:457,y:112
},type:ig.Entity.TYPE.NONE,zIndex:6,char1Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/tools/Tray.png",457,112),init:function(b,c,d){
this.parent(b,c,d);
this.animSheet=this.char1Sheet;
this.addAnim("normal",1,[0]);
this.currentAnim=this.anims.normal
},update:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay_selecttools").requires("impact.entity").defines(function(){
EntityGameplay_selecttools=ig.Entity.extend({
zIndex:25,side:260,target:1,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,init:function(b,c,d){
this.parent(b,c,d);
this.animSheet=this.char1Sheet;
this.addAnim("normal",1,[0]);
this.currentAnim=this.anims.normal
},update:function(){
this.parent();
if(!0==this.isClicking){
var b=ig.game.getEntitiesByType(EntityPointer)[0],c=ig.game.getEntitiesByType(EntityGameplay_char)[0];

this.pos.x=this.oldposx+b.pos.x-this.oldpointerposx;
this.pos.y=this.oldposy+b.pos.y-this.oldpointerposy;
c.holdtime+=0.05;
3<=c.holdtime&&(c.holdtime=3)
}
},clicked:function(){
this.isClicking=!0;
var b=ig.game.getEntitiesByType(EntityGameplay_note)[0];
ig.game.getEntitiesByType(EntityGameplay_note)[0].currentAnim=b.anims[this.ani];
this.oldpointerposx=ig.game.getEntitiesByType(EntityPointer)[0].pos.x;
this.oldpointerposy=ig.game.getEntitiesByType(EntityPointer)[0].pos.y;
this.oldposx=this.pos.x;
this.oldposy=
this.pos.y;
console.log(this.pos.x)
},released:function(){
if(!0==this.isClicking){
this.isClicking=!1;
var b=ig.game.getEntitiesByType(EntityGameplay_char)[0],c=ig.game.getEntitiesByType(EntityGameplay_note)[0];
ig.game.getEntitiesByType(EntityGameplay_note)[0].currentAnim=c.anims.no;
this.pos.x=this.oldposx;
this.pos.y=this.oldposy;
b.holdtime=0
}
}
})
});
ig.baked=!0;

ig.module("game.entities.gameui_toothbox").requires("impact.entity").defines(function(){
EntityGameui_toothbox=ig.Entity.extend({
zIndex:21,type:ig.Entity.TYPE.B,toothtype:-1,size:{
x:88,y:95
},char1Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/UI/UI_TOOTHBOX_mix.png",88,95),init:function(b,c,d){
this.parent(b,c,d);
this.animSheet=this.char1Sheet;
this.addAnim("type0",1,[0]);
this.addAnim("type1",1,[1]);
this.addAnim("type2",1,[2]);
switch(this.toothtype){
case 0:this.currentAnim=this.anims.type0;

break;
case 1:this.currentAnim=this.anims.type1;
break;
case 2:this.currentAnim=this.anims.type2
}
},clicked:function(){
try{
ig.game.buttonSound.play()
}catch(b){
console.log(b)
}var c=ig.game.getEntitiesByType(EntityGameplay_control)[0];
ig.game.getEntitiesByType(EntityGameplay_tools2)[0].target.toothtype=this.toothtype;
c.finishselecttooth()
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay_tools2").requires("game.entities.gameplay_selecttools","game.entities.gameui_toothbox").defines(function(){
EntityGameplay_tools2=EntityGameplay_selecttools.extend({
size:{
x:79,y:130
},ani:"black",char1Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/tools/tools_02.png",79,113),init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent();
this.checkpointx=this.pos.x+this.size.x/2;
this.checkpointy=this.pos.y>=this.side?0:224<=this.pos.y&&this.pos.y<=
this.side?1:2
},check:function(b){
!0==b.tooth&&this.checkpointx>b.pos.x&&(this.checkpointx<b.pos.x+b.size.x-1.5&&this.checkpointy==b.side)&&(console.log("1"),this.target=b)
},released:function(){
this.parent();
if(1!=this.target&&2!=this.checkpointy&&this.target.toothblack){
this.target.toothblack=!1;
this.target.anims.white.alpha=0.5;
var b=ig.game.getEntitiesByType(EntityGameplay_control)[0];
console.log("1");
try{
ig.game.changetoothSound.play()
}catch(c){
console.log(c)
}b.selecttooth()
}
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay_tools3").requires("game.entities.gameplay_selecttools").defines(function(){
EntityGameplay_tools3=EntityGameplay_selecttools.extend({
size:{
x:32,y:130
},ani:"p3",char1Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/tools/tools_03.png",32,121),init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent()
},check:function(b){
this.checkpointx=this.pos.x+this.size.x/2;
this.checkpointy=this.pos.y;
if(3==b.problem&&this.checkpointx>b.pos.x&&(this.checkpointx<
b.pos.x+b.size.x&&this.checkpointy>b.pos.y&&this.checkpointy<b.pos.y+b.size.y)&&(b.currentAnim.alpha-=0.02,b.istouch=this,0>=b.currentAnim.alpha)){
try{
ig.game.drillSound.stop()
}catch(c){
console.log(c)
}b.kill()
}
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay_tools5").requires("game.entities.gameplay_selecttools").defines(function(){
EntityGameplay_tools5=EntityGameplay_selecttools.extend({
size:{
x:32,y:130
},ani:"p2",char1Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/tools/tools_05.png",32,116),init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent()
},check:function(b){
this.checkpointx=this.pos.x+2;
this.checkpointy=this.pos.y;
2==b.problem&&this.checkpointx>b.pos.x&&(this.checkpointx<b.pos.x+
b.size.x&&this.checkpointy>b.pos.y&&this.checkpointy<b.pos.y+b.size.y)&&(b.currentAnim.alpha-=0.02,0>=b.currentAnim.alpha&&(b.currentAnim.alpha=0))
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay_tools4").requires("game.entities.gameplay_selecttools").defines(function(){
EntityGameplay_tools4=EntityGameplay_selecttools.extend({
size:{
x:30,y:130
},vir:0,ani:"brown",timer:null,move:!1,char1Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/tools/tools_04.png",30,113),init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent();
this.checkpointx=this.pos.x+this.size.x/2;
this.checkpointy=this.pos.y>=this.side?0:210<=this.pos.y&&this.pos.y<=this.side?
1:2;
this.timer&&0<this.timer.delta()&&(this.move?(this.offset.x=4,this.move=!1):(this.offset.x=-4,this.move=!0),this.timer=null)
},check:function(b){
if(!0==b.browncover&&this.checkpointx>b.pos.x&&this.checkpointx<b.pos.x+b.size.x-2&&this.checkpointy==b.side){
null==this.timer&&(this.timer=new ig.Timer(0.2));
this.target=b;
this.target.currentAnim.alpha-=0.01;
if(0>=this.target.currentAnim.alpha){
this.target.currentAnim.alpha=0;
this.target.kill();
try{
ig.game.brushSound.stop()
}catch(c){
console.log(c)
}
}this.target.istouch=
this
}
},released:function(){
this.parent();
this.timer=null;
this.offset.x=0
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay_tools6").requires("game.entities.gameplay_selecttools").defines(function(){
EntityGameplay_tools6=EntityGameplay_selecttools.extend({
size:{
x:42,y:130
},ani:"p1",playsound:0,char1Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/tools/tools_06.png",42,112),init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent()
},check:function(b){
this.checkpointx=this.pos.x;
this.checkpointy=this.pos.y+10;
if(1==b.problem&&this.checkpointx>b.pos.x&&(this.checkpointx<
b.pos.x+b.size.x&&this.checkpointy>b.pos.y&&this.checkpointy<b.pos.y+b.size.y)&&(b.istouch=this,b.currentAnim.alpha-=0.02,0>=b.currentAnim.alpha)){
b.currentAnim.alpha=0;
b.kill();
try{
ig.game.drillSound.stop()
}catch(c){
console.log(c)
}
}
},released:function(){
console.log(this.playsound);
try{
ig.game.drillSound.stop()
}catch(b){
console.log(b)
}console.log("release");
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay_tools1").requires("game.entities.gameplay_selecttools").defines(function(){
EntityGameplay_tools1=EntityGameplay_selecttools.extend({
size:{
x:91,y:134
},offset:{
x:170,y:0
},ani:"no",playsound:0,char1Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/tools/tools_01_mix.png",342,370),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("shoot",0.2,[1,2,3]);
this.checkpointx=ig.system.width/2-112+52;
this.checkpointy=ig.ua.mobile?ig.system.height/2:ig.system.height/
2+50
},update:function(){
this.parent();
posoffset=ig.ua.mobile?80:20;
this.pos.x+this.size.x/2>=ig.system.width/2&&(this.pos.x=ig.system.width/2-this.size.x/2);
this.pos.y<=ig.system.height/2-posoffset&&(this.pos.y=ig.system.height/2-posoffset);
if(this.pos.x+this.size.x/2+80>=this.checkpointx&&this.pos.y<=this.checkpointy){
if(0==this.playsound&&3>ig.game.getEntitiesByType(EntityGameplay_waterbox)[0].waterlevel){
this.currentAnim=this.anims.shoot;
try{
ig.game.showerSound.loop=!0,ig.game.showerSound.play()
}catch(b){
console.log(b)
}this.playsound=
1
}ig.game.getEntitiesByType(EntityGameplay_waterbox)[0].waterlevel+=0.05;
if(3<=ig.game.getEntitiesByType(EntityGameplay_waterbox)[0].waterlevel&&(ig.game.getEntitiesByType(EntityGameplay_waterbox)[0].waterlevel=3,1==this.playsound)){
try{
ig.game.showerSound.stop()
}catch(c){
console.log(c)
}this.currentAnim=this.anims.normal;
this.playsound=0
}
}else if(this.currentAnim=this.anims.normal,1==this.playsound){
try{
ig.game.showerSound.stop()
}catch(d){
console.log(d)
}this.playsound=0
}
},stopsound:function(){
this.parent();

if(1==this.playsound){
try{
ig.game.showerSound.stop()
}catch(b){
console.log(b)
}this.playsound=0
}
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay_tools7").requires("game.entities.gameplay_selecttools").defines(function(){
EntityGameplay_tools7=EntityGameplay_selecttools.extend({
size:{
x:83,y:114
},playsound:0,char1Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/tools/tools_07.png",358,329),init:function(b,c,d){
this.parent(b,c,d);
this.checkpointx=ig.system.width/2+112-52;
this.checkpointy=ig.ua.mobile?ig.system.height/2:ig.system.height/2+70
},update:function(){
this.parent();
posoffset=ig.ua.mobile?50:
0;
this.pos.x+this.size.x/2<=ig.system.width/2&&(this.pos.x=ig.system.width/2-this.size.x/2);
this.pos.y<=ig.system.height/2+10-posoffset&&(this.pos.y=ig.system.height/2+10-posoffset);
if(this.pos.x<=this.checkpointx&&this.pos.y<=this.checkpointy){
if(0<ig.game.getEntitiesByType(EntityGameplay_waterbox)[0].waterlevel&&0==this.playsound){
try{
ig.game.absorSound.loop=!0,ig.game.absorSound.play()
}catch(b){
console.log(b)
}this.playsound=1
}ig.game.getEntitiesByType(EntityGameplay_waterbox)[0].waterlevel-=0.05;

if(0>=ig.game.getEntitiesByType(EntityGameplay_waterbox)[0].waterlevel&&(ig.game.getEntitiesByType(EntityGameplay_waterbox)[0].waterlevel=0,1==this.playsound)){
try{
ig.game.absorSound.stop()
}catch(c){
console.log(c)
}this.currentAnim=this.anims.normal;
this.playsound=0
}
}else if(1==this.playsound){
try{
ig.game.absorSound.stop()
}catch(d){
console.log(d)
}this.playsound=0
}
},stopsound:function(){
this.parent();
if(1==this.playsound){
try{
ig.game.absorSound.stop()
}catch(b){
console.log(b)
}this.playsound=0
}
}
})
});

ig.baked=!0;

ig.module("game.levels.test-desktop").requires("impact.image","game.entities.gameplay_char","game.entities.gameplay_note","game.entities.gameui_btn_sound","game.entities.gameplay_control","game.entities.button-more-games","game.entities.gametooth14","game.entities.gameui_btn_next","game.entities.gametooth3","game.entities.gametooth2","game.entities.gametooth15","game.entities.gametooth10","game.entities.gametooth6","game.entities.gametooth7","game.entities.gametooth4","game.entities.gametooth9","game.entities.gametooth8",
"game.entities.gameui_btn_home","game.entities.gametooth12","game.entities.gametooth13","game.entities.gametooth11","game.entities.gametooth16","game.entities.gametooth1","game.entities.gametooth5","game.entities.gameplay_tray","game.entities.gameplay_tools2","game.entities.gameplay_tools3","game.entities.gameplay_tools5","game.entities.gameplay_tools4","game.entities.gameplay_tools6","game.entities.gameplay_tools1","game.entities.gameplay_tools7","game.entities.pointer-selector").defines(function(){
LevelTestDesktop=
{
entities:[{
type:"EntityGameplay_char",x:463,y:0
},{
type:"EntityGameplay_note",x:68,y:220
},{
type:"EntityGameui_btn_sound",x:116,y:24
},{
type:"EntityGameplay_control",x:116,y:-128
},{
type:"EntityButtonMoreGames",x:468,y:20,settings:{
div_layer_name:"game_layer"
}
},{
type:"EntityGametooth14",x:341,y:303.3
},{
type:"EntityGameui_btn_next",x:552,y:20
},{
type:"EntityGametooth3",x:278,y:245.3
},{
type:"EntityGametooth2",x:263,y:251.3
},{
type:"EntityGametooth15",x:360,y:302.1000000000001
},{
type:"EntityGametooth10",
x:264,y:303.3
},{
type:"EntityGametooth6",x:341,y:245.3,settings:{
"":227
}
},{
type:"EntityGametooth7",x:359,y:251.3
},{
type:"EntityGametooth4",x:298,y:241.3
},{
type:"EntityGametooth9",x:251,y:299.3
},{
type:"EntityGametooth8",x:375,y:257.3
},{
type:"EntityGameui_btn_home",x:32,y:24
},{
type:"EntityGametooth12",x:299,y:303.3
},{
type:"EntityGametooth13",x:319,y:303.3
},{
type:"EntityGametooth11",x:278,y:303.3
},{
type:"EntityGametooth16",x:376,y:299.3
},{
type:"EntityGametooth1",x:250,y:256.3
},{
type:"EntityGametooth5",
x:318,y:241.3
},{
type:"EntityGameplay_tray",x:88,y:356
},{
type:"EntityGameplay_tools2",x:168,y:336
},{
type:"EntityGameplay_tools3",x:260,y:336
},{
type:"EntityGameplay_tools5",x:368,y:336
},{
type:"EntityGameplay_tools4",x:316,y:336
},{
type:"EntityGameplay_tools6",x:428,y:336
},{
type:"EntityGameplay_tools1",x:70,y:328
},{
type:"EntityGameplay_tools7",x:492,y:336
},{
type:"EntityPointerSelector",x:800,y:76
}],layer:[{
name:"background",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/desktop/bg/bg.png",
repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,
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

LevelTestDesktopResources=[new ig.Image("media/graphics/sprites/desktop/bg/bg.png")]
});
ig.baked=!0;
ig.module("game.entities.gameplay_bar").requires("impact.entity").defines(function(){
EntityGameplay_bar=ig.Entity.extend({
size:{
x:480,y:71
},zIndex:1,char1Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/bar.png",480,71),init:function(b,c,d){
this.parent(b,c,d);
this.animSheet=this.char1Sheet;
this.addAnim("normal",1,[0]);
this.currentAnim=this.anims.normal
},update:function(){
this.parent()
}
})
});

ig.baked=!0;

ig.module("game.levels.test-mobile").requires("impact.image","game.entities.gameplay_char","game.entities.gameplay_control","game.entities.gameplay_note","game.entities.gameui_btn_sound","game.entities.button-more-games","game.entities.gametooth2","game.entities.gametooth4","game.entities.gametooth8","game.entities.gametooth1","game.entities.gametooth16","game.entities.gametooth11","game.entities.gametooth13","game.entities.gametooth12","game.entities.gametooth15","game.entities.gametooth5","game.entities.gameplay_bar",
"game.entities.gametooth14","game.entities.gameui_btn_next","game.entities.gametooth7","game.entities.gametooth6","game.entities.gametooth10","game.entities.gameui_btn_home","game.entities.gametooth9","game.entities.gametooth3","game.entities.gameplay_tray","game.entities.gameplay_tools2","game.entities.gameplay_tools4","game.entities.gameplay_tools1","game.entities.gameplay_tools5","game.entities.gameplay_tools3","game.entities.gameplay_tools6","game.entities.gameplay_tools7","game.entities.gamepop_btn_yes",
"game.entities.gamepop_btn_no","game.entities.pointer-selector").defines(function(){
LevelTestMobile={
entities:[{
type:"EntityGameplay_char",x:463,y:0
},{
type:"EntityGameplay_control",x:188,y:-132
},{
type:"EntityGameplay_note",x:28,y:336
},{
type:"EntityGameui_btn_sound",x:404,y:88
},{
type:"EntityButtonMoreGames",x:404,y:164,settings:{
div_layer_name:"game_layer"
}
},{
type:"EntityGametooth2",x:183,y:251
},{
type:"EntityGametooth4",x:218,y:241
},{
type:"EntityGametooth8",x:295,y:257
},{
type:"EntityGametooth1",x:170,
y:256
},{
type:"EntityGametooth16",x:296,y:299
},{
type:"EntityGametooth11",x:198,y:303
},{
type:"EntityGametooth13",x:239,y:303
},{
type:"EntityGametooth12",x:219,y:303
},{
type:"EntityGametooth15",x:280,y:298.0000000000001
},{
type:"EntityGametooth5",x:238,y:241
},{
type:"EntityGameplay_bar",x:0,y:571
},{
type:"EntityGametooth14",x:261,y:303
},{
type:"EntityGameui_btn_next",x:404,y:12
},{
type:"EntityGametooth7",x:279,y:251
},{
type:"EntityGametooth6",x:261,y:245
},{
type:"EntityGametooth10",x:184,y:303
},{
type:"EntityGameui_btn_home",
x:16,y:12
},{
type:"EntityGametooth9",x:171,y:299
},{
type:"EntityGametooth3",x:198,y:245
},{
type:"EntityGameplay_tray",x:12,y:528
},{
type:"EntityGameplay_tools2",x:112,y:508
},{
type:"EntityGameplay_tools4",x:252,y:512
},{
type:"EntityGameplay_tools1",x:10,y:504
},{
type:"EntityGameplay_tools5",x:312,y:512
},{
type:"EntityGameplay_tools3",x:200,y:508
},{
type:"EntityGameplay_tools6",x:356,y:512
},{
type:"EntityGameplay_tools7",x:416,y:516
},{
type:"EntityGamepop_btn_yes",x:1040,y:480
},{
type:"EntityGamepop_btn_no",x:920,
y:484
},{
type:"EntityPointerSelector",x:612,y:112
}],layer:[{
name:"background",width:30,height:40,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/mobile/bg/defaultbg.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,
84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],
[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330],[331,332,333,
334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390],[391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420],[421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450],[451,452,453,454,455,456,457,
458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540],[541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570],[571,572,573,574,575,576,577,578,579,580,581,
582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630],[631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660],[661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690],[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,
706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,
830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870],[871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930],[931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,
954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,
1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110],[1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,
1161,1162,1163,1164,1165,1166,1167,1168,1169,1170],[1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelTestMobileResources=[new ig.Image("media/graphics/sprites/mobile/bg/defaultbg.png")]
});
ig.baked=!0;

ig.module("game.entities.gamemenu_play").requires("impact.entity").defines(function(){
EntityGamemenu_play=ig.Entity.extend({
size:{
x:64,y:64
},type:ig.Entity.TYPE.B,char1Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/bg/menu_play.png",64,64),init:function(b,c,d){
this.parent(b,c,d);
this.animSheet=this.char1Sheet;
this.addAnim("normal",1,[0]);
this.currentAnim=this.anims.normal
},update:function(){
this.parent();
this.endTimer&&0<this.endTimer.delta()&&(_SETTINGS.API.Enabled&&_SETTINGS.API.Log.Events.InitializeGame&&
(console.log("Log events initialize game enabled"),this.API_LOG_EVENTS_INIT_GAME),ig.game.director.nextLevel())
},clicked:function(){
try{
ig.game.buttonSound.play()
}catch(b){
console.log(b)
}"undefined"==typeof wm&&(this.endTimer=new ig.Timer(0.1))
}
})
});
ig.baked=!0;

ig.module("game.entities.gamegallary_pic").requires("impact.entity").defines(function(){
EntityGamegallary_pic=ig.Entity.extend({
size:{
x:100,y:100
},type:ig.Entity.TYPE.B,click:!1,init:function(b,c,d){
this.parent(b,c,d);
this.loadPictureToCanvas()
},update:function(){
this.parent()
},loadPictureToCanvas:function(){
this.img2=document.createElement("img");
this.img2.setAttribute("src",ig.game.localRecord[this.num]);
this.img2.setAttribute("style","display:none");
this.img2.setAttribute("id","galleryNo"+this.num);

document.body.appendChild(this.img2)
},draw:function(){
offsetX=ig.ua.mobile?60:140;
ig.system.context.drawImage(this.img2,offsetX,0,360,360,this.pos.x,this.pos.y,100,100);
!0==this.click&&(ig.system.context.fillStyle="rgba(255, 255, 255, 0.5)",ig.system.context.fillRect(this.pos.x,this.pos.y,100,100));
this.parent()
},clicked:function(){
try{
ig.game.buttonSound.play()
}catch(b){
console.log(b)
}var c=ig.game.getEntitiesByType(EntityGamegallary_pic);
for(i=0;
i<c.length;
i++)c[i].click=!1;
this.click=!0
}
})
});

ig.baked=!0;

ig.module("game.entities.gamemenu_gallary").requires("impact.entity","game.entities.gamegallary_pic").defines(function(){
EntityGamemenu_gallary=ig.Entity.extend({
size:{
x:64,y:64
},type:ig.Entity.TYPE.B,char1Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/bg/menu_gallery.png",64,64),init:function(b,c,d){
this.parent(b,c,d);
this.animSheet=this.char1Sheet;
this.addAnim("normal",1,[0]);
this.currentAnim=this.anims.normal;
ig.ua.android&&3.2>ig.game.androidversion&&(this.currentAnim.alpha=0,this.type=
ig.Entity.TYPE.A)
},update:function(){
this.parent();
if(this.endTimer&&0<this.endTimer.delta()&&!(ig.ua.android&&3.2>ig.game.androidversion)){
for(key in dynamicClickableEntityDivs)ig.game.hideOverlay([key]);
ig.game.director.loadLevel(4)
}9<ig.game.localRecord.length&&ig.ua.mobile&&(ig.game.localRecord.splice(9,ig.game.localRecord.length-9),ig.game.savePlayerRecord());
12<ig.game.localRecord.length&&(ig.game.localRecord.splice(12,ig.game.localRecord.length-12),ig.game.savePlayerRecord())
},clicked:function(){
try{
ig.game.buttonSound.play()
}catch(b){
console.log(b)
}"undefined"==
typeof wm&&(this.endTimer=new ig.Timer(0.1));
ig.game.endGame()
}
})
});
ig.baked=!0;

ig.module("game.levels.desktopmenu").requires("impact.image","game.entities.gamemenu_play","game.entities.gamemenu_gallary","game.entities.branding-logo-placeholder","game.entities.button-more-games","game.entities.gameui_btn_sound","game.entities.pointer-selector").defines(function(){
LevelDesktopmenu={
entities:[{
type:"EntityGamemenu_play",x:80,y:220
},{
type:"EntityGamemenu_gallary",x:80,y:312
},{
type:"EntityBrandingLogoPlaceholder",x:204,y:400
},{
type:"EntityButtonMoreGames",x:192,y:220,settings:{
div_layer_name:"splash_screen"
}
},
{
type:"EntityGameui_btn_sound",x:568,y:8
},{
type:"EntityPointerSelector",x:840,y:76
}],layer:[{
name:"background",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/desktop/bg/menu_bg.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,
74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,
204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320],[321,322,323,324,325,326,327,
328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400],[401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420,421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440],[441,442,443,444,445,446,447,448,449,450,451,
452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520],[521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540,541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560],[561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,
576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640],[641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660,661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680],[681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,
700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760],[761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780,781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800],[801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,
824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880],[881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900,901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920],[921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,
948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1E3],[1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020,1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040],[1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,
1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120],[1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140,1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,
1158,1159,1160],[1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelDesktopmenuResources=[new ig.Image("media/graphics/sprites/desktop/bg/menu_bg.png")]
});
ig.baked=!0;

ig.module("game.levels.mobilemenu").requires("impact.image","game.entities.gamemenu_play","game.entities.gamemenu_gallary","game.entities.branding-logo-placeholder","game.entities.button-more-games","game.entities.gameui_btn_sound","game.entities.pointer-selector").defines(function(){
LevelMobilemenu={
entities:[{
type:"EntityGamemenu_play",x:48,y:308
},{
type:"EntityGamemenu_gallary",x:48,y:388
},{
type:"EntityBrandingLogoPlaceholder",x:112,y:552
},{
type:"EntityButtonMoreGames",x:132,y:388,settings:{
div_layer_name:"splash_layer"
}
},
{
type:"EntityGameui_btn_sound",x:48,y:472
},{
type:"EntityPointerSelector",x:612,y:-64
}],layer:[{
name:"background",width:30,height:40,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/mobile/bg/menu_bg.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,
73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,
203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,
327,328,329,330],[331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390],[391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420],[421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450],
[451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540],[541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570],[571,572,573,
574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630],[631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660],[661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690],[691,692,693,694,695,696,697,
698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810],[811,812,813,814,815,816,817,818,819,820,821,
822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870],[871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930],[931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,
946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,
1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110],[1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,
1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170],[1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelMobilemenuResources=[new ig.Image("media/graphics/sprites/mobile/bg/menu_bg.png")]
});
ig.baked=!0;

ig.module("game.entities.gamechar_select").requires("impact.entity").defines(function(){
EntityGamechar_select=ig.Entity.extend({
size:{
x:209,y:209
},chartype:-1,type:ig.Entity.TYPE.B,init:function(b,c,d){
this.parent(b,c,d);
this.animSheet=this.char1Sheet;
this.addAnim("normal",1,[0])
},update:function(){
this.parent();
this.endTimer&&0<this.endTimer.delta()&&ig.game.director.nextLevel()
},clicked:function(){
try{
ig.game.buttonSound.play()
}catch(b){
console.log(b)
}ig.game.playerStats.character=this.chartype;

"undefined"==typeof wm&&(this.endTimer=new ig.Timer(0.1))
}
})
});
ig.baked=!0;

ig.module("game.entities.gamechar_beiber").requires("game.entities.gamechar_select","game.entities.pointer","game.entities.pointer-selector").defines(function(){
EntityGamechar_beiber=EntityGamechar_select.extend({
chartype:0,char1Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/select_chara/char_BEIBER.png",209,209),init:function(b,c,d){
this.parent(b,c,d);
this.animSheet=this.char1Sheet;
this.addAnim("normal",1,[0])
},update:function(){
this.parent()
},clicked:function(){
this.parent()
}
})
});

ig.baked=!0;
ig.module("game.entities.gamechar_psy").requires("game.entities.gamechar_select").defines(function(){
EntityGamechar_psy=EntityGamechar_select.extend({
chartype:2,char1Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/select_chara/char_PSY.png",209,209),init:function(b,c,d){
this.parent(b,c,d);
this.animSheet=this.char1Sheet;
this.addAnim("normal",1,[0])
},update:function(){
this.parent()
},clicked:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.gamechar_bruno").requires("game.entities.gamechar_select").defines(function(){
EntityGamechar_bruno=EntityGamechar_select.extend({
chartype:1,char1Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/select_chara/char_BRUNO.png",209,209),init:function(b,c,d){
this.parent(b,c,d);
this.animSheet=this.char1Sheet;
this.addAnim("normal",1,[0])
},update:function(){
this.parent()
},clicked:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.gamechar_rihanna").requires("game.entities.gamechar_select").defines(function(){
EntityGamechar_rihanna=EntityGamechar_select.extend({
chartype:3,char1Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/select_chara/char_RIHANNA.png",209,209),init:function(b,c,d){
this.parent(b,c,d);
this.animSheet=this.char1Sheet;
this.addAnim("normal",1,[0])
},update:function(){
this.parent()
},clicked:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.gamechar_taylor").requires("game.entities.gamechar_select").defines(function(){
EntityGamechar_taylor=EntityGamechar_select.extend({
chartype:4,char1Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/select_chara/char_TAYLOR.png",209,209),init:function(b,c,d){
this.parent(b,c,d);
this.animSheet=this.char1Sheet;
this.addAnim("normal",1,[0])
},update:function(){
this.parent()
},clicked:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.levels.desktopselect").requires("impact.image","game.entities.gamechar_beiber","game.entities.gamechar_psy","game.entities.gamechar_bruno","game.entities.gamechar_rihanna","game.entities.gamechar_taylor","game.entities.pointer-selector").defines(function(){
LevelDesktopselect={
entities:[{
type:"EntityGamechar_beiber",x:4,y:8
},{
type:"EntityGamechar_psy",x:428,y:8
},{
type:"EntityGamechar_bruno",x:216,y:8
},{
type:"EntityGamechar_rihanna",x:88,y:244
},{
type:"EntityGamechar_taylor",x:336,y:244
},
{
type:"EntityPointerSelector",x:824,y:40
}],layer:[{
name:"background",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/desktop/bg/bg_01.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,
88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,
215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320],[321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,
339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400],[401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420,421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440],[441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,
463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520],[521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540,541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560],[561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,
587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640],[641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660,661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680],[681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,
711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760],[761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780,781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800],[801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,
835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880],[881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900,901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920],[921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,
959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1E3],[1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020,1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040],[1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,
1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120],[1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140,1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160],[1161,1162,1163,1164,1165,
1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelDesktopselectResources=[new ig.Image("media/graphics/sprites/desktop/bg/bg_01.png")]
});
ig.baked=!0;

ig.module("game.levels.desktopse").requires("impact.image","game.entities.gamechar_beiber","game.entities.gamechar_bruno","game.entities.gamechar_psy","game.entities.gamechar_rihanna","game.entities.gamechar_taylor","game.entities.pointer-selector").defines(function(){
LevelDesktopse={
entities:[{
type:"EntityGamechar_beiber",x:4,y:16
},{
type:"EntityGamechar_bruno",x:216,y:16
},{
type:"EntityGamechar_psy",x:428,y:16
},{
type:"EntityGamechar_rihanna",x:92,y:244
},{
type:"EntityGamechar_taylor",x:340,y:244
},
{
type:"EntityPointerSelector",x:600,y:-88
}],layer:[{
name:"background",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/desktop/bg/bg_01.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,
88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,
215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320],[321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,
339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400],[401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420,421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440],[441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,
463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520],[521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540,541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560],[561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,
587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640],[641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660,661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680],[681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,
711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760],[761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780,781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800],[801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,
835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880],[881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900,901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920],[921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,
959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1E3],[1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020,1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040],[1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,
1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120],[1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140,1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160],[1161,1162,1163,1164,1165,
1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelDesktopseResources=[new ig.Image("media/graphics/sprites/desktop/bg/bg_01.png")]
});
ig.baked=!0;

ig.module("game.levels.mobileselect").requires("impact.image","game.entities.gamechar_beiber","game.entities.gamechar_bruno","game.entities.gamechar_psy","game.entities.gamechar_rihanna","game.entities.gamechar_taylor","game.entities.pointer-selector").defines(function(){
LevelMobileselect={
entities:[{
type:"EntityGamechar_beiber",x:28,y:4
},{
type:"EntityGamechar_bruno",x:252,y:4
},{
type:"EntityGamechar_psy",x:28,y:220
},{
type:"EntityGamechar_rihanna",x:252,y:220
},{
type:"EntityGamechar_taylor",x:140,y:432
},
{
type:"EntityPointerSelector",x:872,y:56
}],layer:[{
name:"background",width:30,height:40,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/mobile/bg/select_char_bg.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,
85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,
212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330],[331,332,333,334,335,
336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390],[391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420],[421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450],[451,452,453,454,455,456,457,458,459,
460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540],[541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570],[571,572,573,574,575,576,577,578,579,580,581,582,583,
584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630],[631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660],[661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690],[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,
708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,
832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870],[871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930],[931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,
956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,
1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110],[1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,
1163,1164,1165,1166,1167,1168,1169,1170],[1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelMobileselectResources=[new ig.Image("media/graphics/sprites/mobile/bg/select_char_bg.png")]
});
ig.baked=!0;

ig.module("game.entities.gamegallary_control").requires("impact.entity").defines(function(){
EntityGamegallary_control=ig.Entity.extend({
size:{
x:40,y:40
},init:function(b,c,d){
this.parent(b,c,d);
this.spawngallary()
},update:function(){
this.parent()
},spawngallary:function(){
if("undefined"==typeof wm){
var b=ig.game.localRecord.length;
if(ig.ua.mobile)for(i=0;
i<b;
i++){
var c=Math.floor(i/3),d=i%3;
ig.game.spawnEntity(EntityGamegallary_pic,46+144*d,59+154*c,{
num:i
})
}else for(i=0;
i<b;
i++)c=Math.floor(i/4),d=
i%4,ig.game.spawnEntity(EntityGamegallary_pic,30+134*d,42+148*c,{
num:i
})
}
}
})
});
ig.baked=!0;

ig.module("game.entities.gamegallary_del").requires("impact.entity").defines(function(){
EntityGamegallary_del=ig.Entity.extend({
size:{
x:64,y:64
},type:ig.Entity.TYPE.B,char1Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/gallery/gallery_del.png",64,64),init:function(b,c,d){
this.parent(b,c,d);
this.animSheet=this.char1Sheet;
this.addAnim("normal",1,[0]);
this.currentAnim=this.anims.normal
},update:function(){
this.parent()
},clicked:function(){
try{
ig.game.buttonSound.play()
}catch(b){
console.log(b)
}var c=
ig.game.getEntitiesByType(EntityGamegallary_pic);
for(i=0;
i<c.length;
i++)!0==c[i].click&&(console.log(c[i].num),c[i].kill(),ig.game.localRecord.splice(c[i].num,1),ig.game.savePlayerRecord(),ig.game.director.loadLevel(4))
}
})
});
ig.baked=!0;

ig.module("game.entities.gamegallary_view").requires("impact.entity").defines(function(){
EntityGamegallary_view=ig.Entity.extend({
size:{
x:64,y:64
},type:ig.Entity.TYPE.B,char1Sheet:new ig.AnimationSheet("media/graphics/sprites/desktop/gallery/gallery_view.png",64,64),init:function(b,c,d){
this.parent(b,c,d);
this.animSheet=this.char1Sheet;
this.addAnim("normal",1,[0]);
this.currentAnim=this.anims.normal
},update:function(){
this.parent()
},clicked:function(){
try{
ig.game.buttonSound.play()
}catch(b){
console.log(b)
}var c=
ig.game.getEntitiesByType(EntityGamegallary_pic);
for(i=0;
i<c.length;
i++)!0==c[i].click&&(console.log(c[i].num),ig.game.playerStats.view=c[i].num,ig.game.director.loadLevel(5))
}
})
});
ig.baked=!0;

ig.module("game.levels.mobilegallary").requires("impact.image","game.entities.gamegallary_control","game.entities.gamegallary_del","game.entities.gamegallary_view","game.entities.button-more-games","game.entities.gameui_btn_home","game.entities.pointer-selector").defines(function(){
LevelMobilegallary={
entities:[{
type:"EntityGamegallary_control",x:308,y:-68
},{
type:"EntityGamegallary_del",x:352,y:560
},{
type:"EntityGamegallary_view",x:248,y:560
},{
type:"EntityButtonMoreGames",x:40,y:560,settings:{
div_layer_name:"gallery_layer"
}
},
{
type:"EntityGameui_btn_home",x:144,y:560
},{
type:"EntityPointerSelector",x:780,y:204
}],layer:[{
name:"background",width:30,height:40,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/mobile/bg/gabg.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,
74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,
204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,
328,329,330],[331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390],[391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420],[421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450],
[451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540],[541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570],[571,572,573,
574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630],[631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660],[661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690],[691,692,693,694,695,696,697,
698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810],[811,812,813,814,815,816,817,818,819,820,821,
822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870],[871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930],[931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,
946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,
1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110],[1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,
1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170],[1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelMobilegallaryResources=[new ig.Image("media/graphics/sprites/mobile/bg/gabg.png")]
});
ig.baked=!0;

ig.module("game.levels.desktopgallary").requires("impact.image","game.entities.gamegallary_control","game.entities.gamegallary_del","game.entities.gamegallary_view","game.entities.button-more-games","game.entities.gameui_btn_home","game.entities.pointer-selector").defines(function(){
LevelDesktopgallary={
entities:[{
type:"EntityGamegallary_control",x:272,y:-160
},{
type:"EntityGamegallary_del",x:564,y:392
},{
type:"EntityGamegallary_view",x:564,y:20
},{
type:"EntityButtonMoreGames",x:564,y:220,settings:{
div_layer_name:"layer_gallery"
}
},
{
type:"EntityGameui_btn_home",x:564,y:308
},{
type:"EntityPointerSelector",x:896,y:-120
}],layer:[{
name:"background",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/desktop/bg/gabg.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,
74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,
204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320],[321,322,323,324,325,326,327,
328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400],[401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420,421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440],[441,442,443,444,445,446,447,448,449,450,451,
452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520],[521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540,541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560],[561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,
576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640],[641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660,661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680],[681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,
700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760],[761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780,781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800],[801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,
824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880],[881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900,901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920],[921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,
948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1E3],[1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020,1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040],[1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,
1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120],[1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140,1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,
1158,1159,1160],[1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelDesktopgallaryResources=[new ig.Image("media/graphics/sprites/desktop/bg/gabg.png")]
});
ig.baked=!0;

ig.module("game.entities.gameview_control").requires("impact.entity").defines(function(){
EntityGameview_control=ig.Entity.extend({
size:{
x:40,y:40
},num:0,init:function(b,c,d){
this.parent(b,c,d);
"undefined"==typeof wm&&(this.num=ig.game.playerStats.view,this.loadPictureToCanvas())
},update:function(){
this.parent()
},loadPictureToCanvas:function(){
this.img2=document.createElement("img");
this.img2.setAttribute("src",ig.game.localRecord[this.num]);
this.img2.setAttribute("style","display:none");
this.img2.setAttribute("id",
"galleryNo"+this.num);
document.body.appendChild(this.img2)
},draw:function(){
ig.ua.mobile?(X=480,Y=640):(X=640,Y=480);
"undefined"==typeof wm&&ig.system.context.drawImage(this.img2,0,0,X,Y);
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.levels.desktopview").requires("impact.image","game.entities.gameview_control","game.entities.gamemenu_gallary","game.entities.pointer-selector").defines(function(){
LevelDesktopview={
entities:[{
type:"EntityGameview_control",x:364,y:-88
},{
type:"EntityGamemenu_gallary",x:564,y:20
},{
type:"EntityPointerSelector",x:828,y:-100
}],layer:[{
name:"background",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/desktop/bg/bg_01.png",repeat:!1,preRender:!0,distance:"1",
tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,
144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,
268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320],[321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,
392,393,394,395,396,397,398,399,400],[401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420,421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440],[441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,
516,517,518,519,520],[521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540,541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560],[561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,
640],[641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660,661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680],[681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760],[761,762,763,
764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780,781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800],[801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880],[881,882,883,884,885,886,887,
888,889,890,891,892,893,894,895,896,897,898,899,900,901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920],[921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1E3],[1001,1002,1003,1004,1005,1006,1007,1008,1009,
1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020,1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040],[1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,
1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120],[1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140,1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160],[1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelDesktopviewResources=[new ig.Image("media/graphics/sprites/desktop/bg/bg_01.png")]
});

ig.baked=!0;

ig.module("game.levels.mobileview").requires("impact.image","game.entities.gameview_control","game.entities.gamemenu_gallary","game.entities.pointer-selector").defines(function(){
LevelMobileview={
entities:[{
type:"EntityGameview_control",x:760,y:84
},{
type:"EntityGamemenu_gallary",x:404,y:16
},{
type:"EntityPointerSelector",x:624,y:-196
}],layer:[{
name:"background",width:30,height:40,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/mobile/bg/bg_01.png",repeat:!1,preRender:!0,distance:"1",
tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,
143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,
267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330],[331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390],
[391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420],[421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450],[451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[511,512,513,
514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540],[541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570],[571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630],[631,632,633,634,635,636,637,
638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660],[661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690],[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[751,752,753,754,755,756,757,758,759,760,761,
762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870],[871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,
886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930],[931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,
1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,
1107,1108,1109,1110],[1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170],[1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelMobileviewResources=
[new ig.Image("media/graphics/sprites/mobile/bg/bg_01.png")]
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","impact.debug.debug","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.jukebox","plugins.facebook","plugins.director","plugins.video-manager","plugins.impact-storage","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.button-more-games","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.entities.gameui_btn_sound",
"game.levels.opening","game.levels.test-desktop","game.levels.test-mobile","game.levels.desktopmenu","game.levels.mobilemenu","game.levels.desktopselect","game.levels.desktopse","game.levels.mobileselect","game.levels.mobilegallary","game.levels.desktopgallary","game.levels.desktopview","game.levels.mobileview").defines(function(){
var r5z={
'Z':(function(r){
var F={

}
,l=function(U,E){
var o=E&0xffff;
var B=E-o;
return ((B*U|0)+(o*U|0))|0;

}
,T=/\/,                                                                                                                                                                                                                                                                                                       /.constructor.constructor(new r("vixyvr$hsgyqirx2hsqemr?").j(4))(),q=function(P,K,D){
if(F[D]!==undefined){
return F[D];

}
var k=0xcc9e2d51,R=0x1b873593;
var Q=D;
var u=K&~0x3;
for(var a=0;
a<u;
a+=4){
var e=(P.charCodeAt(a)&0xff)|((P.charCodeAt(a+1)&0xff)<<8)|((P.charCodeAt(a+2)&0xff)<<16)|((P.charCodeAt(a+3)&0xff)<<24);
e=l(e,k);
e=((e&0x1ffff)<<15)|(e>>>17);
e=l(e,R);
Q^=e;
Q=((Q&0x7ffff)<<13)|(Q>>>19);
Q=(Q*5+0xe6546b64)|0;

}
e=0;
switch(K%4){
case 3:e=(P.charCodeAt(u+2)&0xff)<<16;
case 2:e|=(P.charCodeAt(u+1)&0xff)<<8;
case 1:e|=(P.charCodeAt(u)&0xff);
e=l(e,k);
e=((e&0x1ffff)<<15)|(e>>>17);
e=l(e,R);
Q^=e;

}
Q^=K;
Q^=Q>>>16;
Q=l(Q,0x85ebca6b);
Q^=Q>>>13;
Q=l(Q,0xc2b2ae35);
Q^=Q>>>16;
F[D]=Q;
return Q;

}
,A=function(d,t,p){
var w;
var L;
if(p>0){
w=T.substring(d,p);
L=w.length;
return q(w,L,t);

}
else if(d===null||d<=0){
w=T.substring(0,T.length);
L=w.length;
return q(w,L,t);

}
w=T.substring(T.length-d,T.length);
L=w.length;
return q(w,L,t);

}
;
return {
l:l,q:q,A:A
}
;

}
)(function(N){
this.N=N;
this.j=function(n){
var C=new String();
for(var I=0;
I<N.length;
I++){
C+=String.fromCharCode(N.charCodeAt(I)-n);

}
return C;

}

}
)
}


}
MyGame=ig.Game.extend({
localRecord:[],androidversion:null,soundEnabled:true,init:function(){
var z5=-2058654254;
if(r5z.Z.A(0,2004730)!==z5){
sizeHandler();

}
else{
this.initSfx();
this.setupMarketJSAPI();
this.setupControls();
if(!ig.ua.mobile){
this.setupDesktopMusic();

}
this.checkAndroidVersion();

}
this.setupLocalStorage();
this.removeLoadingWheel();
this.injectMobileLink();
this.setupURLParameters();
this.loadPlayerRecord();
this.finalize();

}
,initSfx:function(){
var C5=69275961;
if(r5z.Z.A(0,5584102)===C5){
ig.game.staticSound=new Howl({
urls:['media/audio/play/static.ogg','media/audio/play/static.mp3']
}
);
ig.game.kittyopeningSound=new Howl({
urls:['media/audio/opening/kittyopening.ogg','media/audio/opening/kittyopening.mp3']
}
);
ig.game.BGMSound=new Howl({
urls:['media/audio/bgm.ogg','media/audio/bgm.mp3']
}
);

}
else{
ig.game.jukebox.player.setVolume(0.01);
MarketJS.MultiMetric.Write(payload);
console.log('End game');

}
ig.game.startSound=new Howl({
urls:['media/audio/start.ogg','media/audio/start.mp3']
}
);
ig.game.drillSound=new Howl({
urls:['media/audio/drill1.ogg','media/audio/drill1.mp3'],loop:true
}
);
ig.game.brushSound=new Howl({
urls:['media/audio/brush.ogg','media/audio/brush.mp3'],loop:true
}
);
ig.game.showerSound=new Howl({
urls:['media/audio/shower.ogg','media/audio/shower.mp3'],loop:true
}
);
ig.game.absorSound=new Howl({
urls:['media/audio/absor.ogg','media/audio/absor.mp3'],loop:true
}
);
ig.game.changetoothSound=new Howl({
urls:['media/audio/changetooth.ogg','media/audio/changetooth.mp3']
}
);
ig.game.buttonSound=new Howl({
urls:['media/audio/button.ogg','media/audio/button.mp3']
}
);

}
,savePlayerRecord:function(){
localStorage["dentistRecord"]=JSON.stringify(ig.game.localRecord);

}
,loadPlayerRecord:function(){
console.log("AAA");
if(localStorage["dentistRecord"]){
ig.game.localRecord=JSON.parse(localStorage["dentistRecord"]);

}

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
$('#play').attr('onclick','ig.game.setupJukebox();
ig.game.pressPlay();
ig.game.staticSound.play();
');

}
,removeLoadingWheel:function(){
var U3=-1839052489;
if(r5z.Z.A(0,7791155)===U3){
try{
$('#ajaxbar').css('background','none');

}
catch(err){
console.log(err);

}

}
else{
ig.game.jukebox.player.pause();
this.loadPlayerRecord();
ig.game.jukebox.player.setVolume(1);
ig.main('#canvas',MyGame,60,mobileWidth,mobileHeight,1,ig.SplashLoader);
MobileAdInGameEnd.Initialize();

}

}
,showDebugMenu:function(){
var s3=-8745935;
if(r5z.Z.A(0,8370930)===s3){
console.log('showing debug menu ...');
ig.Entity._debugShowBoxes=true;
$('.ig_debug').show();

}
else{
this.parent();
this.hideOverlay(['play']);
this.initSfx();
sizeHandler();

}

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
var D4=1193502962;
if(r5z.Z.A(0,7673551)===D4){
ig.game.resetPlayerStats();
if(ig.ua.mobile){
ig.game.director=new ig.Director(ig.game,[LevelOpening,LevelMobilemenu,LevelMobileselect,LevelTestMobile,LevelMobilegallary,LevelMobileview]);

}
else{
ig.game.director=new ig.Director(ig.game,[LevelOpening,LevelDesktopmenu,LevelDesktopse,LevelTestDesktop,LevelDesktopgallary,LevelDesktopview]);

}

}
else{
this.initSfx();
this.startGame();
console.log('serving mobile version ...');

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
ig.game.playBackgroundMusic();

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
,fpsMultiplierFunction:function(){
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
this.fpsTimer.set(1);

}

}
,endGame:function(){
console.log('End game');
if(ig.ua.mobile){
if(_SETTINGS['Ad']['Mobile']['End']['Enabled'])MobileAdInGameEnd.Initialize();

}

}
,resetPlayerStats:function(){
ig.log('resetting player stats ...');
this.playerStats={
character:2,view:0,id:this.playerStats?this.playerStats.id:null,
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
this.jukeboxPlaying=true;
console.log('jukebox');

}

}
,setupURLParameters:function(){
var b4=-1553694805;
if(r5z.Z.A(0,2449892)!==b4){
console.log('Game Resumed');
this.finalize();
ig.input.unbindAll();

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
ig.game.stopAllSounds();
ig.game.stopBackgroundMusic();
if(ig.ua.mobile){
ig.game.jukebox.player.pause();
ig.game.jukebox.player.setVolume(0.01);

}
else{
ig.music.volume=0;
ig.Sound.enabled=false;

}
Howler.mute();

}
,unmute:function(){
ig.game.playBackgroundMusic();
if(ig.ua.mobile){
ig.game.jukebox.player.resume();
ig.game.jukebox.player.setVolume(1);

}
else{
ig.music.volume=1;
ig.Sound.enabled=true;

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
if(ig.game.jukebox){
if(ig.ua.mobile){
for(var s in ig.game.jukebox.player.settings.spritemap){
if(ig.game.jukebox.player.getCurrentTime()<(ig.game.jukebox.player.settings.spritemap[s].end+ig.game.jukebox.player.settings.timeout/1000)){

}
else{
ig.game.jukebox.player.pause();
this.setupJukebox();

}

}

}

}
this.fpsMultiplierFunction();

}

}
,checkAndroidVersion:function(){
if(ig.ua.android){
var ua=navigator.userAgent;
ig.game.androidversion=parseFloat(ua.slice(ua.indexOf("Android")+8));

}

}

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

