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
function d(b,j,v){
if(v===c&&1===b.nodeType)if(v="data-"+j.replace(uc,"-$1").toLowerCase(),v=b.getAttribute(v),"string"==typeof v){
try{
v="true"===v?!0:"false"===v?!1:"null"===v?null:+v+""===v?+v:vc.test(v)?f.parseJSON(v):v
}catch(O){

}f.data(b,j,v)
}else v=c;
return v
}function e(b){
for(var j in b)if(!("data"===j&&f.isEmptyObject(b[j]))&&"toJSON"!==j)return!1;
return!0
}function g(){
return!1
}function l(){
return!0
}function m(b){
return!b||!b.parentNode||11===b.parentNode.nodeType
}function p(b,
j){
do b=b[j];
while(b&&1!==b.nodeType);
return b
}function n(b,j,c){
j=j||0;
if(f.isFunction(j))return f.grep(b,function(b,s){
return!!j.call(b,s,b)===c
});
if(j.nodeType)return f.grep(b,function(b){
return b===j===c
});
if("string"==typeof j){
var O=f.grep(b,function(b){
return 1===b.nodeType
});
if(xc.test(j))return f.filter(j,O,!c);
j=f.filter(j,O)
}return f.grep(b,function(b){
return 0<=f.inArray(b,j)===c
})
}function r(b){
var j=tb.split("|");
b=b.createDocumentFragment();
if(b.createElement)for(;
j.length;
)b.createElement(j.pop());

return b
}function t(b,j){
if(1===j.nodeType&&f.hasData(b)){
var c,O,d;
O=f._data(b);
var g=f._data(j,O),e=O.events;
if(e)for(c in delete g.handle,g.events={

},e){
O=0;
for(d=e[c].length;
O<d;
O++)f.event.add(j,c,e[c][O])
}g.data&&(g.data=f.extend({

},g.data))
}
}function q(b,j){
var c;
1===j.nodeType&&(j.clearAttributes&&j.clearAttributes(),j.mergeAttributes&&j.mergeAttributes(b),c=j.nodeName.toLowerCase(),"object"===c?(j.parentNode&&(j.outerHTML=b.outerHTML),f.support.html5Clone&&b.innerHTML&&!f.trim(j.innerHTML)&&
(j.innerHTML=b.innerHTML)):"input"===c&&ub.test(b.type)?(j.defaultChecked=j.checked=b.checked,j.value!==b.value&&(j.value=b.value)):"option"===c?j.selected=b.defaultSelected:"input"===c||"textarea"===c?j.defaultValue=b.defaultValue:"script"===c&&j.text!==b.text&&(j.text=b.text),j.removeAttribute(f.expando))
}function x(b){
return"undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName("*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll("*"):[]
}function z(b){
ub.test(b.type)&&(b.defaultChecked=
b.checked)
}function I(b,j){
if(j in b)return j;
for(var c=j.charAt(0).toUpperCase()+j.slice(1),f=j,d=vb.length;
d--;
)if(j=vb[d]+c,j in b)return j;
return f
}function J(b,j){
return b=j||b,"none"===f.css(b,"display")||!f.contains(b.ownerDocument,b)
}function F(b,j){
for(var c,O,d=[],g=0,e=b.length;
g<e;
g++)c=b[g],c.style&&(d[g]=f._data(c,"olddisplay"),j?(!d[g]&&"none"===c.style.display&&(c.style.display=""),""===c.style.display&&J(c)&&(d[g]=f._data(c,"olddisplay",wb(c.nodeName)))):(O=N(c,"display"),!d[g]&&
"none"!==O&&f._data(c,"olddisplay",O)));
for(g=0;
g<e;
g++)if(c=b[g],c.style&&(!j||"none"===c.style.display||""===c.style.display))c.style.display=j?d[g]||"":"none";
return b
}function D(b,j,c){
return(b=yc.exec(j))?Math.max(0,b[1]-(c||0))+(b[2]||"px"):j
}function xb(b,j,c,O){
j=c===(O?"border":"content")?4:"width"===j?1:0;
for(var d=0;
4>j;
j+=2)"margin"===c&&(d+=f.css(b,c+da[j],!0)),O?("content"===c&&(d-=parseFloat(N(b,"padding"+da[j]))||0),"margin"!==c&&(d-=parseFloat(N(b,"border"+da[j]+"Width"))||0)):(d+=
parseFloat(N(b,"padding"+da[j]))||0,"padding"!==c&&(d+=parseFloat(N(b,"border"+da[j]+"Width"))||0));
return d
}function yb(b,j,c){
var d="width"===j?b.offsetWidth:b.offsetHeight,g=!0,e=f.support.boxSizing&&"border-box"===f.css(b,"boxSizing");
if(0>=d||null==d){
d=N(b,j);
if(0>d||null==d)d=b.style[j];
if(va.test(d))return d;
g=e&&(f.support.boxSizingReliable||d===b.style[j]);
d=parseFloat(d)||0
}return d+xb(b,j,c||(e?"border":"content"),g)+"px"
}function wb(b){
if(Ua[b])return Ua[b];
var j=f("<"+b+">").appendTo(A.body),
c=j.css("display");
j.remove();
if("none"===c||""===c){
ka=A.body.appendChild(ka||f.extend(A.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!la||!ka.createElement)la=(ka.contentWindow||ka.contentDocument).document,la.write("<!doctype html><html><body>"),la.close();
j=la.body.appendChild(la.createElement(b));
c=N(j,"display");
A.body.removeChild(ka)
}return Ua[b]=c,c
}function Va(b,j,c,d){
var g;
if(f.isArray(j))f.each(j,function(j,f){
c||zc.test(b)?d(b,f):Va(b+"["+("object"==typeof f?j:"")+"]",
f,c,d)
});
else if(!c&&"object"===f.type(j))for(g in j)Va(b+"["+g+"]",j[g],c,d);
else d(b,j)
}function zb(b){
return function(j,c){
"string"!=typeof j&&(c=j,j="*");
var d,g,e=j.toLowerCase().split(ea),y=0,l=e.length;
if(f.isFunction(c))for(;
y<l;
y++)d=e[y],(g=/^\+/.test(d))&&(d=d.substr(1)||"*"),d=b[d]=b[d]||[],d[g?"unshift":"push"](c)
}
}function wa(b,j,v,f,d,g){
d=d||j.dataTypes[0];
g=g||{

};
g[d]=!0;
var e;
d=b[d];
for(var l=0,B=d?d.length:0,m=b===Wa;
l<B&&(m||!e);
l++)e=d[l](j,v,f),"string"==typeof e&&(!m||g[e]?
e=c:(j.dataTypes.unshift(e),e=wa(b,j,v,f,e,g)));
return(m||!e)&&!g["*"]&&(e=wa(b,j,v,f,"*",g)),e
}function Ab(b,j){
var v,d,g=f.ajaxSettings.flatOptions||{

};
for(v in j)j[v]!==c&&((g[v]?b:d||(d={

}))[v]=j[v]);
d&&f.extend(!0,b,d)
}function Bb(){
try{
return new b.XMLHttpRequest
}catch(s){

}
}function Cb(){
return setTimeout(function(){
xa=c
},0),xa=f.now()
}function Db(b,j,c){
var d,g=0,e=ya.length,y=f.Deferred().always(function(){
delete l.elem
}),l=function(){
for(var j=xa||Cb(),j=Math.max(0,B.startTime+B.duration-
j),c=1-(j/B.duration||0),v=0,f=B.tweens.length;
v<f;
v++)B.tweens[v].run(c);
return y.notifyWith(b,[B,c,j]),1>c&&f?j:(y.resolveWith(b,[B]),!1)
},B=y.promise({
elem:b,props:f.extend({

},j),opts:f.extend(!0,{
specialEasing:{

}
},c),originalProperties:j,originalOptions:c,startTime:xa||Cb(),duration:c.duration,tweens:[],createTween:function(j,c){
var v=f.Tween(b,B.opts,j,c,B.opts.specialEasing[j]||B.opts.easing);
return B.tweens.push(v),v
},stop:function(j){
for(var c=0,v=j?B.tweens.length:0;
c<v;
c++)B.tweens[c].run(1);

return j?y.resolveWith(b,[B,j]):y.rejectWith(b,[B,j]),this
}
});
j=B.props;
c=B.opts.specialEasing;
var m,n,u,q;
for(d in j)if(m=f.camelCase(d),n=c[m],u=j[d],f.isArray(u)&&(n=u[1],u=j[d]=u[0]),d!==m&&(j[m]=u,delete j[d]),(q=f.cssHooks[m])&&"expand"in q)for(d in u=q.expand(u),delete j[m],u)d in j||(j[d]=u[d],c[d]=n);
else c[m]=n;
for(;
g<e;
g++)if(d=ya[g].call(B,b,j,B.opts))return d;
var r=B;
f.each(j,function(b,s){
for(var j=(qa[b]||[]).concat(qa["*"]),c=0,v=j.length;
c<v&&!j[c].call(r,b,s);
c++);

});
return f.isFunction(B.opts.start)&&
B.opts.start.call(b,B),f.fx.timer(f.extend(l,{
anim:B,queue:B.opts.queue,elem:b
})),B.progress(B.opts.progress).done(B.opts.done,B.opts.complete).fail(B.opts.fail).always(B.opts.always)
}function P(b,j,c,f,d){
return new P.prototype.init(b,j,c,f,d)
}function za(b,j){
var c,f={
height:b
},d=0;
for(j=j?1:0;
4>d;
d+=2-j)c=da[d],f["margin"+c]=f["padding"+c]=b;
return j&&(f.opacity=f.width=b),f
}function Eb(b){
return f.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var Fb,Aa,A=b.document,Bc=b.location,
Cc=b.navigator,Dc=b.jQuery,Ec=b.$,Gb=Array.prototype.push,Z=Array.prototype.slice,Hb=Array.prototype.indexOf,Fc=Object.prototype.toString,Xa=Object.prototype.hasOwnProperty,Ya=String.prototype.trim,f=function(b,j){
return new f.fn.init(b,j,Fb)
},Ba=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Gc=/\S/,ea=/\s+/,Hc=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Ic=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Ib=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Jc=/^[\],:{

}\s]*$/,Kc=/(?:^|:|,)(?:\s*\[)+/g,Lc=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,
Mc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,Nc=/^-ms-/,Oc=/-([\da-z])/gi,Pc=function(b,j){
return(j+"").toUpperCase()
},Ca=function(){
A.addEventListener?(A.removeEventListener("DOMContentLoaded",Ca,!1),f.ready()):"complete"===A.readyState&&(A.detachEvent("onreadystatechange",Ca),f.ready())
},Jb={

};
f.fn=f.prototype={
constructor:f,init:function(b,j,v){
var d,g;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&
">"===b.charAt(b.length-1)&&3<=b.length?d=[null,b,null]:d=Ic.exec(b);
if(d&&(d[1]||!j)){
if(d[1])return j=j instanceof f?j[0]:j,g=j&&j.nodeType?j.ownerDocument||j:A,b=f.parseHTML(d[1],g,!0),Ib.test(d[1])&&f.isPlainObject(j)&&this.attr.call(b,j,!0),f.merge(this,b);
if((j=A.getElementById(d[2]))&&j.parentNode){
if(j.id!==d[2])return v.find(b);
this.length=1;
this[0]=j
}return this.context=A,this.selector=b,this
}return!j||j.jquery?(j||v).find(b):this.constructor(j).find(b)
}return f.isFunction(b)?v.ready(b):
(b.selector!==c&&(this.selector=b.selector,this.context=b.context),f.makeArray(b,this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return Z.call(this)
},get:function(b){
return null==b?this.toArray():0>b?this[this.length+b]:this[b]
},pushStack:function(b,j,c){
b=f.merge(this.constructor(),b);
return b.prevObject=this,b.context=this.context,"find"===j?b.selector=this.selector+(this.selector?" ":"")+c:j&&(b.selector=this.selector+"."+j+"("+c+")"),b
},each:function(b,
j){
return f.each(this,b,j)
},ready:function(b){
return f.ready.promise().done(b),this
},eq:function(b){
return b=+b,-1===b?this.slice(b):this.slice(b,b+1)
},first:function(){
return this.eq(0)
},last:function(){
return this.eq(-1)
},slice:function(){
return this.pushStack(Z.apply(this,arguments),"slice",Z.call(arguments).join(","))
},map:function(b){
return this.pushStack(f.map(this,function(j,c){
return b.call(j,c,j)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Gb,sort:[].sort,splice:[].splice
};

f.fn.init.prototype=f.fn;
f.extend=f.fn.extend=function(){
var b,j,v,d,g,e,y=arguments[0]||{

},l=1,m=arguments.length,n=!1;
"boolean"==typeof y&&(n=y,y=arguments[1]||{

},l=2);
"object"!=typeof y&&!f.isFunction(y)&&(y={

});
for(m===l&&(y=this,--l);
l<m;
l++)if(null!=(b=arguments[l]))for(j in b)v=y[j],d=b[j],y!==d&&(n&&d&&(f.isPlainObject(d)||(g=f.isArray(d)))?(g?(g=!1,e=v&&f.isArray(v)?v:[]):e=v&&f.isPlainObject(v)?v:{

},y[j]=f.extend(n,e,d)):d!==c&&(y[j]=d));
return y
};
f.extend({
noConflict:function(s){
return b.$===
f&&(b.$=Ec),s&&b.jQuery===f&&(b.jQuery=Dc),f
},isReady:!1,readyWait:1,holdReady:function(b){
b?f.readyWait++:f.ready(!0)
},ready:function(b){
if(!(!0===b?--f.readyWait:f.isReady)){
if(!A.body)return setTimeout(f.ready,1);
f.isReady=!0;
!0!==b&&0<--f.readyWait||(Aa.resolveWith(A,[f]),f.fn.trigger&&f(A).trigger("ready").off("ready"))
}
},isFunction:function(b){
return"function"===f.type(b)
},isArray:Array.isArray||function(b){
return"array"===f.type(b)
},isWindow:function(b){
return null!=b&&b==b.window
},isNumeric:function(b){
return!isNaN(parseFloat(b))&&
isFinite(b)
},type:function(b){
return null==b?String(b):Jb[Fc.call(b)]||"object"
},isPlainObject:function(b){
if(!b||"object"!==f.type(b)||b.nodeType||f.isWindow(b))return!1;
try{
if(b.constructor&&!Xa.call(b,"constructor")&&!Xa.call(b.constructor.prototype,"isPrototypeOf"))return!1
}catch(j){
return!1
}for(var v in b);
return v===c||Xa.call(b,v)
},isEmptyObject:function(b){
for(var j in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,j,c){
var d;
return!b||"string"!=typeof b?null:
("boolean"==typeof j&&(c=j,j=0),j=j||A,(d=Ib.exec(b))?[j.createElement(d[1])]:(d=f.buildFragment([b],j,c?null:[]),f.merge([],(d.cacheable?f.clone(d.fragment):d.fragment).childNodes)))
},parseJSON:function(s){
if(!s||"string"!=typeof s)return null;
s=f.trim(s);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(s);
if(Jc.test(s.replace(Lc,"@").replace(Mc,"]").replace(Kc,"")))return(new Function("return "+s))();
f.error("Invalid JSON: "+s)
},parseXML:function(s){
var j,v;
if(!s||"string"!=typeof s)return null;
try{
b.DOMParser?
(v=new DOMParser,j=v.parseFromString(s,"text/xml")):(j=new ActiveXObject("Microsoft.XMLDOM"),j.async="false",j.loadXML(s))
}catch(d){
j=c
}return(!j||!j.documentElement||j.getElementsByTagName("parsererror").length)&&f.error("Invalid XML: "+s),j
},noop:function(){

},globalEval:function(s){
s&&Gc.test(s)&&(b.execScript||function(s){
b.eval.call(b,s)
})(s)
},camelCase:function(b){
return b.replace(Nc,"ms-").replace(Oc,Pc)
},nodeName:function(b,j){
return b.nodeName&&b.nodeName.toLowerCase()===j.toLowerCase()
},
each:function(b,j,v){
var d,g=0,e=b.length,y=e===c||f.isFunction(b);
if(v)if(y)for(d in b){
if(!1===j.apply(b[d],v))break
}else for(;
g<e&&!1!==j.apply(b[g++],v);
);
else if(y)for(d in b){
if(!1===j.call(b[d],d,b[d]))break
}else for(;
g<e&&!1!==j.call(b[g],g,b[g++]);
);
return b
},trim:Ya&&!Ya.call("\ufeff\u00a0")?function(b){
return null==b?"":Ya.call(b)
}:function(b){
return null==b?"":(b+"").replace(Hc,"")
},makeArray:function(b,j){
var c,d=j||[];
return null!=b&&(c=f.type(b),null==b.length||"string"===c||"function"===
c||"regexp"===c||f.isWindow(b)?Gb.call(d,b):f.merge(d,b)),d
},inArray:function(b,j,c){
var f;
if(j){
if(Hb)return Hb.call(j,b,c);
f=j.length;
for(c=c?0>c?Math.max(0,f+c):c:0;
c<f;
c++)if(c in j&&j[c]===b)return c
}return-1
},merge:function(b,j){
var v=j.length,f=b.length,d=0;
if("number"==typeof v)for(;
d<v;
d++)b[f++]=j[d];
else for(;
j[d]!==c;
)b[f++]=j[d++];
return b.length=f,b
},grep:function(b,j,c){
var f,d=[],g=0,e=b.length;
for(c=!!c;
g<e;
g++)f=!!j(b[g],g),c!==f&&d.push(b[g]);
return d
},map:function(b,j,v){
var d,
g,e=[],y=0,l=b.length;
if(b instanceof f||l!==c&&"number"==typeof l&&(0<l&&b[0]&&b[l-1]||0===l||f.isArray(b)))for(;
y<l;
y++)d=j(b[y],y,v),null!=d&&(e[e.length]=d);
else for(g in b)d=j(b[g],g,v),null!=d&&(e[e.length]=d);
return e.concat.apply([],e)
},guid:1,proxy:function(b,j){
var d,g,e;
return"string"==typeof j&&(d=b[j],j=b,b=d),f.isFunction(b)?(g=Z.call(arguments,2),e=function(){
return b.apply(j,g.concat(Z.call(arguments)))
},e.guid=b.guid=b.guid||f.guid++,e):c
},access:function(b,j,d,g,e,l,y){
var V,m=null==
d,n=0,q=b.length;
if(d&&"object"==typeof d){
for(n in d)f.access(b,j,n,d[n],1,l,g);
e=1
}else if(g!==c){
V=y===c&&f.isFunction(g);
m&&(V?(V=j,j=function(b,s,j){
return V.call(f(b),j)
}):(j.call(b,g),j=null));
if(j)for(;
n<q;
n++)j(b[n],d,V?g.call(b[n],n,j(b[n],d)):g,y);
e=1
}return e?b:m?j.call(b):q?j(b[0],d):l
},now:function(){
return(new Date).getTime()
}
});
f.ready.promise=function(s){
if(!Aa)if(Aa=f.Deferred(),"complete"===A.readyState)setTimeout(f.ready,1);
else if(A.addEventListener)A.addEventListener("DOMContentLoaded",
Ca,!1),b.addEventListener("load",f.ready,!1);
else{
A.attachEvent("onreadystatechange",Ca);
b.attachEvent("onload",f.ready);
var j=!1;
try{
j=null==b.frameElement&&A.documentElement
}catch(c){

}j&&j.doScroll&&function wc(){
if(!f.isReady){
try{
j.doScroll("left")
}catch(b){
return setTimeout(wc,50)
}f.ready()
}
}()
}return Aa.promise(s)
};
f.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,j){
Jb["[object "+j+"]"]=j.toLowerCase()
});
Fb=f(A);
var Kb={

};
f.Callbacks=function(b){
var j;
if("string"==
typeof b){
if(!(j=Kb[b])){
j=b;
var d=Kb[j]={

};
j=(f.each(j.split(ea),function(b,s){
d[s]=!0
}),d)
}
}else j=f.extend({

},b);
b=j;
var g,e,l,y,V,n,m=[],q=!b.once&&[],u=function(j){
g=b.memory&&j;
e=!0;
n=y||0;
y=0;
V=m.length;
for(l=!0;
m&&n<V;
n++)if(!1===m[n].apply(j[0],j[1])&&b.stopOnFalse){
g=!1;
break
}l=!1;
m&&(q?q.length&&u(q.shift()):g?m=[]:r.disable())
},r={
add:function(){
if(m){
var j=m.length;
(function Ac(j){
f.each(j,function(j,c){
var d=f.type(c);
"function"===d&&(!b.unique||!r.has(c))?m.push(c):c&&c.length&&"string"!==
d&&Ac(c)
})
})(arguments);
l?V=m.length:g&&(y=j,u(g))
}return this
},remove:function(){
return m&&f.each(arguments,function(b,s){
for(var j;
-1<(j=f.inArray(s,m,j));
)m.splice(j,1),l&&(j<=V&&V--,j<=n&&n--)
}),this
},has:function(b){
return-1<f.inArray(b,m)
},empty:function(){
return m=[],this
},disable:function(){
return m=q=g=c,this
},disabled:function(){
return!m
},lock:function(){
return q=c,g||r.disable(),this
},locked:function(){
return!q
},fireWith:function(b,s){
return s=s||[],s=[b,s.slice?s.slice():s],m&&(!e||q)&&
(l?q.push(s):u(s)),this
},fire:function(){
return r.fireWith(this,arguments),this
},fired:function(){
return!!e
}
};
return r
};
f.extend({
Deferred:function(b){
var j=[["resolve","done",f.Callbacks("once memory"),"resolved"],["reject","fail",f.Callbacks("once memory"),"rejected"],["notify","progress",f.Callbacks("memory")]],c="pending",d={
state:function(){
return c
},always:function(){
return g.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return f.Deferred(function(s){
f.each(j,function(j,
c){
var d=c[0],v=b[j];
g[c[1]](f.isFunction(v)?function(){
var b=v.apply(this,arguments);
b&&f.isFunction(b.promise)?b.promise().done(s.resolve).fail(s.reject).progress(s.notify):s[d+"With"](this===g?s:this,[b])
}:s[d])
});
b=null
}).promise()
},promise:function(b){
return null!=b?f.extend(b,d):d
}
},g={

};
return d.pipe=d.then,f.each(j,function(b,s){
var f=s[2],e=s[3];
d[s[1]]=f.add;
e&&f.add(function(){
c=e
},j[b^1][2].disable,j[2][2].lock);
g[s[0]]=f.fire;
g[s[0]+"With"]=f.fireWith
}),d.promise(g),b&&b.call(g,g),g
},
when:function(b){
var j=0,c=Z.call(arguments),d=c.length,g=1!==d||b&&f.isFunction(b.promise)?d:0,e=1===g?b:f.Deferred(),y=function(b,s,j){
return function(c){
s[b]=this;
j[b]=1<arguments.length?Z.call(arguments):c;
j===l?e.notifyWith(s,j):--g||e.resolveWith(s,j)
}
},l,m,n;
if(1<d){
l=Array(d);
m=Array(d);
for(n=Array(d);
j<d;
j++)c[j]&&f.isFunction(c[j].promise)?c[j].promise().done(y(j,n,c)).fail(e.reject).progress(y(j,m,l)):--g
}return g||e.resolveWith(n,c),e.promise()
}
});
var Qc=f,Za,M,Da,fa,Ea,Fa,S,ga,Ga,$a,
ra,Lb,G=A.createElement("div");
G.setAttribute("className","t");
G.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";
Da=G.getElementsByTagName("*");
fa=G.getElementsByTagName("a")[0];
fa.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Da||!Da.length)Za={

};
else{
Ea=A.createElement("select");
Fa=Ea.appendChild(A.createElement("option"));
S=G.getElementsByTagName("input")[0];
M={
leadingWhitespace:3===G.firstChild.nodeType,tbody:!G.getElementsByTagName("tbody").length,htmlSerialize:!!G.getElementsByTagName("link").length,
style:/top/.test(fa.getAttribute("style")),hrefNormalized:"/a"===fa.getAttribute("href"),opacity:/^0.5/.test(fa.style.opacity),cssFloat:!!fa.style.cssFloat,checkOn:"on"===S.value,optSelected:Fa.selected,getSetAttribute:"t"!==G.className,enctype:!!A.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==A.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===A.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
S.checked=!0;
M.noCloneChecked=S.cloneNode(!0).checked;
Ea.disabled=!0;
M.optDisabled=!Fa.disabled;
try{
delete G.test
}catch(Sd){
M.deleteExpando=!1
}!G.addEventListener&&G.attachEvent&&G.fireEvent&&(G.attachEvent("onclick",Lb=function(){
M.noCloneEvent=!1
}),G.cloneNode(!0).fireEvent("onclick"),G.detachEvent("onclick",Lb));
S=A.createElement("input");
S.value="t";
S.setAttribute("type","radio");
M.radioValue="t"===S.value;
S.setAttribute("checked",
"checked");
S.setAttribute("name","t");
G.appendChild(S);
ga=A.createDocumentFragment();
ga.appendChild(G.lastChild);
M.checkClone=ga.cloneNode(!0).cloneNode(!0).lastChild.checked;
M.appendChecked=S.checked;
ga.removeChild(S);
ga.appendChild(G);
if(G.attachEvent)for($a in{
submit:!0,change:!0,focusin:!0
})Ga="on"+$a,(ra=Ga in G)||(G.setAttribute(Ga,"return;
"),ra="function"==typeof G[Ga]),M[$a+"Bubbles"]=ra;
Za=(f(function(){
var s,j,c,d,f=A.getElementsByTagName("body")[0];
f&&(s=A.createElement("div"),s.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",f.insertBefore(s,f.firstChild),j=A.createElement("div"),s.appendChild(j),j.innerHTML="<table><tr><td></td><td>t</td></tr></table>",c=j.getElementsByTagName("td"),c[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",ra=0===c[0].offsetHeight,c[0].style.display="",c[1].style.display="none",M.reliableHiddenOffsets=ra&&0===c[0].offsetHeight,j.innerHTML="",j.style.cssText="box-sizing:border-box;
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
M.boxSizing=4===j.offsetWidth,M.doesNotIncludeMarginInBodyOffset=1!==f.offsetTop,b.getComputedStyle&&(M.pixelPosition="1%"!==(b.getComputedStyle(j,null)||{

}).top,M.boxSizingReliable="4px"===(b.getComputedStyle(j,null)||{
width:"4px"
}).width,d=A.createElement("div"),d.style.cssText=j.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",d.style.marginRight=d.style.width="0",j.style.width="1px",j.appendChild(d),M.reliableMarginRight=!parseFloat((b.getComputedStyle(d,null)||{

}).marginRight)),
"undefined"!=typeof j.style.zoom&&(j.innerHTML="",j.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",M.inlineBlockNeedsLayout=3===j.offsetWidth,j.style.display="block",j.style.overflow="visible",j.innerHTML="<div></div>",j.firstChild.style.width="5px",M.shrinkWrapBlocks=3!==j.offsetWidth,s.style.zoom=1),f.removeChild(s))
}),ga.removeChild(G),Da=fa=Ea=Fa=S=ga=G=null,M)
}Qc.support=Za;
var vc=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,uc=/([A-Z])/g;

f.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(f.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(b){
return b=b.nodeType?f.cache[b[f.expando]]:b[f.expando],!!b&&!e(b)
},data:function(b,j,d,g){
if(f.acceptData(b)){
var e,l,y=f.expando,m="string"==typeof j,n=b.nodeType,q=n?f.cache:b,r=n?b[y]:b[y]&&y;
if(r&&q[r]&&(g||q[r].data)||!(m&&d===c)){
r||(n?b[y]=r=f.deletedIds.pop()||f.guid++:r=y);
q[r]||(q[r]={

},
n||(q[r].toJSON=f.noop));
if("object"==typeof j||"function"==typeof j)g?q[r]=f.extend(q[r],j):q[r].data=f.extend(q[r].data,j);
return e=q[r],g||(e.data||(e.data={

}),e=e.data),d!==c&&(e[f.camelCase(j)]=d),m?(l=e[j],null==l&&(l=e[f.camelCase(j)])):l=e,l
}
}
},removeData:function(b,j,c){
if(f.acceptData(b)){
var d,g,l,y=b.nodeType,m=y?f.cache:b,n=y?b[f.expando]:f.expando;
if(m[n]){
if(j&&(d=c?m[n]:m[n].data)){
f.isArray(j)||(j in d?j=[j]:(j=f.camelCase(j),j in d?j=[j]:j=j.split(" ")));
g=0;
for(l=j.length;
g<l;
g++)delete d[j[g]];

if(!(c?e:f.isEmptyObject)(d))return
}if(c||!(delete m[n].data,!e(m[n])))y?f.cleanData([b],!0):f.support.deleteExpando||m!=m.window?delete m[n]:m[n]=null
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
var v,g,e,l,y,m=this[0],n=0,q=null;
if(b===c){
if(this.length&&(q=f.data(m),1===m.nodeType&&!f._data(m,"parsedAttrs"))){
e=m.attributes;
for(y=e.length;
n<
y;
n++)l=e[n].name,l.indexOf("data-")||(l=f.camelCase(l.substring(5)),d(m,l,q[l]));
f._data(m,"parsedAttrs",!0)
}return q
}return"object"==typeof b?this.each(function(){
f.data(this,b)
}):(v=b.split(".",2),v[1]=v[1]?"."+v[1]:"",g=v[1]+"!",f.access(this,function(j){
if(j===c)return q=this.triggerHandler("getData"+g,[v[0]]),q===c&&m&&(q=f.data(m,b),q=d(m,b,q)),q===c&&v[1]?this.data(v[0]):q;
v[1]=j;
this.each(function(){
var c=f(this);
c.triggerHandler("setData"+g,v);
f.data(this,b,j);
c.triggerHandler("changeData"+
g,v)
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
var c=f.queue(b,j),d=c.length,g=c.shift(),e=f._queueHooks(b,j),l=function(){
f.dequeue(b,j)
};
"inprogress"===g&&(g=c.shift(),d--);
g&&("fx"===j&&c.unshift("inprogress"),delete e.stop,g.call(b,l,e));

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
var d=2;
return"string"!=typeof b&&(j=b,b="fx",d--),arguments.length<d?f.queue(this[0],b):j===c?this:this.each(function(){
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
var d=setTimeout(j,b);
c.stop=function(){
clearTimeout(d)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,j){
var d,g=1,e=f.Deferred(),l=this,y=this.length,m=function(){
--g||e.resolveWith(l,[l])
};
"string"!=typeof b&&(j=b,b=c);
for(b=b||"fx";
y--;
)(d=f._data(l[y],b+"queueHooks"))&&d.empty&&(g++,d.empty.add(m));
return m(),e.promise(j)
}
});
var aa,Mb,Nb,Ob=/[\t\r\n]/g,Rc=/\r/g,Sc=/^(?:button|input)$/i,
Tc=/^(?:button|input|object|select|textarea)$/i,Uc=/^a(?:rea|)$/i,Pb=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Qb=f.support.getSetAttribute;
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
var j,c,d,g,e,l,m;
if(f.isFunction(b))return this.each(function(j){
f(this).addClass(b.call(this,j,this.className))
});
if(b&&"string"==typeof b){
j=b.split(ea);
c=0;
for(d=this.length;
c<d;
c++)if(g=this[c],1===g.nodeType)if(!g.className&&1===j.length)g.className=b;
else{
e=" "+g.className+" ";
l=0;
for(m=j.length;
l<m;
l++)0>e.indexOf(" "+j[l]+" ")&&(e+=j[l]+" ");
g.className=f.trim(e)
}
}return this
},removeClass:function(b){
var j,
d,g,e,l,y,m;
if(f.isFunction(b))return this.each(function(j){
f(this).removeClass(b.call(this,j,this.className))
});
if(b&&"string"==typeof b||b===c){
j=(b||"").split(ea);
y=0;
for(m=this.length;
y<m;
y++)if(g=this[y],1===g.nodeType&&g.className){
d=(" "+g.className+" ").replace(Ob," ");
e=0;
for(l=j.length;
e<l;
e++)for(;
0<=d.indexOf(" "+j[e]+" ");
)d=d.replace(" "+j[e]+" "," ");
g.className=b?f.trim(d):""
}
}return this
},toggleClass:function(b,j){
var c=typeof b,d="boolean"==typeof j;
return f.isFunction(b)?this.each(function(c){
f(this).toggleClass(b.call(this,
c,this.className,j),j)
}):this.each(function(){
if("string"===c)for(var g,e=0,l=f(this),m=j,n=b.split(ea);
g=n[e++];
)m=d?m:!l.hasClass(g),l[m?"addClass":"removeClass"](g);
else if("undefined"===c||"boolean"===c)this.className&&f._data(this,"__className__",this.className),this.className=this.className||!1===b?"":f._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var j=0,c=this.length;
j<c;
j++)if(1===this[j].nodeType&&0<=(" "+this[j].className+" ").replace(Ob," ").indexOf(b))return!0;

return!1
},val:function(b){
var j,d,g,e=this[0];
if(arguments.length)return g=f.isFunction(b),this.each(function(d){
var v,e=f(this);
if(1===this.nodeType&&(g?v=b.call(this,d,e.val()):v=b,null==v?v="":"number"==typeof v?v+="":f.isArray(v)&&(v=f.map(v,function(b){
return null==b?"":b+""
})),j=f.valHooks[this.type]||f.valHooks[this.nodeName.toLowerCase()],!j||!("set"in j)||j.set(this,v,"value")===c))this.value=v
});
if(e)return j=f.valHooks[e.type]||f.valHooks[e.nodeName.toLowerCase()],j&&"get"in j&&(d=j.get(e,
"value"))!==c?d:(d=e.value,"string"==typeof d?d.replace(Rc,""):null==d?"":d)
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
var j,c,d=b.selectedIndex,g=[],e=b.options,l="select-one"===b.type;
if(0>d)return null;
b=l?d:0;
for(c=l?d+1:e.length;
b<c;
b++)if(j=e[b],j.selected&&(f.support.optDisabled?!j.disabled:null===j.getAttribute("disabled"))&&(!j.parentNode.disabled||!f.nodeName(j.parentNode,"optgroup"))){
j=f(j).val();

if(l)return j;
g.push(j)
}return l&&!g.length&&e.length?f(e[d]).val():g
},set:function(b,j){
var c=f.makeArray(j);
return f(b).find("option").each(function(){
this.selected=0<=f.inArray(f(this).val(),c)
}),c.length||(b.selectedIndex=-1),c
}
}
},attrFn:{

},attr:function(b,j,d,g){
var e,l,y=b.nodeType;
if(b&&!(3===y||8===y||2===y)){
if(g&&f.isFunction(f.fn[j]))return f(b)[j](d);
if("undefined"==typeof b.getAttribute)return f.prop(b,j,d);
(g=1!==y||!f.isXMLDoc(b))&&(j=j.toLowerCase(),l=f.attrHooks[j]||(Pb.test(j)?Mb:
aa));
if(d!==c){
if(null===d){
f.removeAttr(b,j);
return
}return l&&"set"in l&&g&&(e=l.set(b,d,j))!==c?e:(b.setAttribute(j,d+""),d)
}return l&&"get"in l&&g&&null!==(e=l.get(b,j))?e:(e=b.getAttribute(j),null===e?c:e)
}
},removeAttr:function(b,j){
var c,d,g,e,l=0;
if(j&&1===b.nodeType)for(d=j.split(ea);
l<d.length;
l++)(g=d[l])&&(c=f.propFix[g]||g,e=Pb.test(g),e||f.attr(b,g,""),b.removeAttribute(Qb?g:c),e&&c in b&&(b[c]=!1))
},attrHooks:{
type:{
set:function(b,j){
if(Sc.test(b.nodeName)&&b.parentNode)f.error("type property can't be changed");

else if(!f.support.radioValue&&"radio"===j&&f.nodeName(b,"input")){
var c=b.value;
return b.setAttribute("type",j),c&&(b.value=c),j
}
}
},value:{
get:function(b,j){
return aa&&f.nodeName(b,"button")?aa.get(b,j):j in b?b.value:null
},set:function(b,j,c){
if(aa&&f.nodeName(b,"button"))return aa.set(b,j,c);
b.value=j
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",
usemap:"useMap",frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,j,d){
var g,e,l,y=b.nodeType;
if(b&&!(3===y||8===y||2===y))return l=1!==y||!f.isXMLDoc(b),l&&(j=f.propFix[j]||j,e=f.propHooks[j]),d!==c?e&&"set"in e&&(g=e.set(b,d,j))!==c?g:b[j]=d:e&&"get"in e&&null!==(g=e.get(b,j))?g:b[j]
},propHooks:{
tabIndex:{
get:function(b){
var j=b.getAttributeNode("tabindex");
return j&&j.specified?parseInt(j.value,10):Tc.test(b.nodeName)||Uc.test(b.nodeName)&&b.href?0:c
}
}
}
});
Mb={
get:function(b,
j){
var d,g=f.prop(b,j);
return!0===g||"boolean"!=typeof g&&(d=b.getAttributeNode(j))&&!1!==d.nodeValue?j.toLowerCase():c
},set:function(b,j,c){
var d;
return!1===j?f.removeAttr(b,c):(d=f.propFix[c]||c,d in b&&(b[d]=!0),b.setAttribute(c,c.toLowerCase())),c
}
};
Qb||(Nb={
name:!0,id:!0,coords:!0
},aa=f.valHooks.button={
get:function(b,j){
var d;
return d=b.getAttributeNode(j),d&&(Nb[j]?""!==d.value:d.specified)?d.value:c
},set:function(b,j,c){
var d=b.getAttributeNode(c);
return d||(d=A.createAttribute(c),b.setAttributeNode(d)),
d.value=j+""
}
},f.each(["width","height"],function(b,j){
f.attrHooks[j]=f.extend(f.attrHooks[j],{
set:function(b,s){
if(""===s)return b.setAttribute(j,"auto"),s
}
})
}),f.attrHooks.contenteditable={
get:aa.get,set:function(b,j,c){
""===j&&(j="false");
aa.set(b,j,c)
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
var ab=/^(?:textarea|input|select)$/i,Rb=/^([^\.]*|)(?:\.(.+)|)$/,Vc=/(?:^|\s)hover(\.\S+|)\b/,Wc=/^key/,Xc=/^(?:mouse|contextmenu)|click/,Sb=/^(?:focusinfocus|focusoutblur)$/,Tb=function(b){
return f.event.special.hover?b:b.replace(Vc,"mouseenter$1 mouseleave$1")
};
f.event={
add:function(b,j,d,g,e){
var l,y,m,n,q,r,u,p,t;
if(!(3===b.nodeType||8===b.nodeType||!j||!d||!(l=f._data(b)))){
d.handler&&(u=d,d=u.handler,e=u.selector);

d.guid||(d.guid=f.guid++);
(m=l.events)||(l.events=m={

});
(y=l.handle)||(l.handle=y=function(b){
return"undefined"!=typeof f&&(!b||f.event.triggered!==b.type)?f.event.dispatch.apply(y.elem,arguments):c
},y.elem=b);
j=f.trim(Tb(j)).split(" ");
for(l=0;
l<j.length;
l++){
n=Rb.exec(j[l])||[];
q=n[1];
r=(n[2]||"").split(".").sort();
t=f.event.special[q]||{

};
q=(e?t.delegateType:t.bindType)||q;
t=f.event.special[q]||{

};
n=f.extend({
type:q,origType:n[1],data:g,handler:d,guid:d.guid,selector:e,needsContext:e&&f.expr.match.needsContext.test(e),
namespace:r.join(".")
},u);
p=m[q];
if(!p&&(p=m[q]=[],p.delegateCount=0,!t.setup||!1===t.setup.call(b,g,r,y)))b.addEventListener?b.addEventListener(q,y,!1):b.attachEvent&&b.attachEvent("on"+q,y);
t.add&&(t.add.call(b,n),n.handler.guid||(n.handler.guid=d.guid));
e?p.splice(p.delegateCount++,0,n):p.push(n);
f.event.global[q]=!0
}b=null
}
},global:{

},remove:function(b,j,c,d,g){
var e,l,m,n,q,r,u,p,t,x,z=f.hasData(b)&&f._data(b);
if(z&&(u=z.events)){
j=f.trim(Tb(j||"")).split(" ");
for(e=0;
e<j.length;
e++)if(l=Rb.exec(j[e])||
[],m=n=l[1],l=l[2],m){
p=f.event.special[m]||{

};
m=(d?p.delegateType:p.bindType)||m;
t=u[m]||[];
q=t.length;
l=l?RegExp("(^|\\.)"+l.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(r=0;
r<t.length;
r++)x=t[r],(g||n===x.origType)&&(!c||c.guid===x.guid)&&(!l||l.test(x.namespace))&&(!d||d===x.selector||"**"===d&&x.selector)&&(t.splice(r--,1),x.selector&&t.delegateCount--,p.remove&&p.remove.call(b,x));
0===t.length&&q!==t.length&&((!p.teardown||!1===p.teardown.call(b,l,z.handle))&&f.removeEvent(b,
m,z.handle),delete u[m])
}else for(m in u)f.event.remove(b,m+j[e],c,d,!0);
f.isEmptyObject(u)&&(delete z.handle,f.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(s,j,d,g){
if(!d||3!==d.nodeType&&8!==d.nodeType){
var e,l,y,m,n,q,r,u=s.type||s;
m=[];
if(!Sb.test(u+f.event.triggered)&&(0<=u.indexOf("!")&&(u=u.slice(0,-1),e=!0),0<=u.indexOf(".")&&(m=u.split("."),u=m.shift(),m.sort()),d&&!f.event.customEvent[u]||f.event.global[u]))if(s="object"==typeof s?s[f.expando]?
s:new f.Event(u,s):new f.Event(u),s.type=u,s.isTrigger=!0,s.exclusive=e,s.namespace=m.join("."),s.namespace_re=s.namespace?RegExp("(^|\\.)"+m.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,m=0>u.indexOf(":")?"on"+u:"",d){
if(s.result=c,s.target||(s.target=d),j=null!=j?f.makeArray(j):[],j.unshift(s),n=f.event.special[u]||{

},!(n.trigger&&!1===n.trigger.apply(d,j))){
r=[[d,n.bindType||u]];
if(!g&&!n.noBubble&&!f.isWindow(d)){
l=n.delegateType||u;
e=Sb.test(l+u)?d:d.parentNode;
for(y=d;
e;
e=e.parentNode)r.push([e,l]),
y=e;
y===(d.ownerDocument||A)&&r.push([y.defaultView||y.parentWindow||b,l])
}for(l=0;
l<r.length&&!s.isPropagationStopped();
l++)e=r[l][0],s.type=r[l][1],(q=(f._data(e,"events")||{

})[s.type]&&f._data(e,"handle"))&&q.apply(e,j),(q=m&&e[m])&&f.acceptData(e)&&q.apply&&!1===q.apply(e,j)&&s.preventDefault();
return s.type=u,!g&&!s.isDefaultPrevented()&&(!n._default||!1===n._default.apply(d.ownerDocument,j))&&("click"!==u||!f.nodeName(d,"a"))&&f.acceptData(d)&&m&&d[u]&&("focus"!==u&&"blur"!==u||0!==s.target.offsetWidth)&&
!f.isWindow(d)&&(y=d[m],y&&(d[m]=null),f.event.triggered=u,d[u](),f.event.triggered=c,y&&(d[m]=y)),s.result
}
}else for(l in d=f.cache,d)d[l].events&&d[l].events[u]&&f.event.trigger(s,j,d[l].handle.elem,!0)
}
},dispatch:function(s){
s=f.event.fix(s||b.event);
var j,d,g,e,l,y,m=(f._data(this,"events")||{

})[s.type]||[],n=m.delegateCount,q=Z.call(arguments),r=!s.exclusive&&!s.namespace,u=f.event.special[s.type]||{

},p=[];
q[0]=s;
s.delegateTarget=this;
if(!(u.preDispatch&&!1===u.preDispatch.call(this,s))){
if(n&&
(!s.button||"click"!==s.type))for(d=s.target;
d!=this;
d=d.parentNode||this)if(!0!==d.disabled||"click"!==s.type){
e={

};
l=[];
for(j=0;
j<n;
j++)g=m[j],y=g.selector,e[y]===c&&(e[y]=g.needsContext?0<=f(y,this).index(d):f.find(y,this,null,[d]).length),e[y]&&l.push(g);
l.length&&p.push({
elem:d,matches:l
})
}m.length>n&&p.push({
elem:this,matches:m.slice(n)
});
for(j=0;
j<p.length&&!s.isPropagationStopped();
j++){
e=p[j];
s.currentTarget=e.elem;
for(d=0;
d<e.matches.length&&!s.isImmediatePropagationStopped();
d++)if(g=e.matches[d],
r||!s.namespace&&!g.namespace||s.namespace_re&&s.namespace_re.test(g.namespace))s.data=g.data,s.handleObj=g,g=((f.event.special[g.origType]||{

}).handle||g.handler).apply(e.elem,q),g!==c&&(s.result=g,!1===g&&(s.preventDefault(),s.stopPropagation()))
}return u.postDispatch&&u.postDispatch.call(this,s),s.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,j){
return null==b.which&&(b.which=null!=j.charCode?j.charCode:j.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,j){
var d,f,g,e=j.button,l=j.fromElement;
return null==b.pageX&&null!=j.clientX&&(d=b.target.ownerDocument||A,f=d.documentElement,g=d.body,b.pageX=j.clientX+(f&&f.scrollLeft||g&&g.scrollLeft||0)-(f&&f.clientLeft||
g&&g.clientLeft||0),b.pageY=j.clientY+(f&&f.scrollTop||g&&g.scrollTop||0)-(f&&f.clientTop||g&&g.clientTop||0)),!b.relatedTarget&&l&&(b.relatedTarget=l===b.target?j.toElement:l),!b.which&&e!==c&&(b.which=e&1?1:e&2?3:e&4?2:0),b
}
},fix:function(b){
if(b[f.expando])return b;
var j,c,d=b,g=f.event.fixHooks[b.type]||{

},e=g.props?this.props.concat(g.props):this.props;
b=f.Event(d);
for(j=e.length;
j;
)c=e[--j],b[c]=d[c];
return b.target||(b.target=d.srcElement||A),3===b.target.nodeType&&(b.target=b.target.parentNode),
b.metaKey=!!b.metaKey,g.filter?g.filter(b,d):b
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
f.removeEvent=A.removeEventListener?function(b,j,c){
b.removeEventListener&&b.removeEventListener(j,c,!1)
}:function(b,j,c){
j="on"+j;
b.detachEvent&&("undefined"==typeof b[j]&&(b[j]=null),b.detachEvent(j,c))
};
f.Event=function(b,j){
if(this instanceof f.Event)b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?l:g):this.type=b,j&&f.extend(this,j),this.timeStamp=b&&b.timeStamp||f.now(),
this[f.expando]=!0;
else return new f.Event(b,j)
};
f.Event.prototype={
preventDefault:function(){
this.isDefaultPrevented=l;
var b=this.originalEvent;
b&&(b.preventDefault?b.preventDefault():b.returnValue=!1)
},stopPropagation:function(){
this.isPropagationStopped=l;
var b=this.originalEvent;
b&&(b.stopPropagation&&b.stopPropagation(),b.cancelBubble=!0)
},stopImmediatePropagation:function(){
this.isImmediatePropagationStopped=l;
this.stopPropagation()
},isDefaultPrevented:g,isPropagationStopped:g,isImmediatePropagationStopped:g
};

f.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(b,j){
f.event.special[b]={
delegateType:j,bindType:j,handle:function(b){
var c,s=b.relatedTarget,d=b.handleObj;
if(!s||s!==this&&!f.contains(this,s))b.type=d.origType,c=d.handler.apply(this,arguments),b.type=j;
return c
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
if(ab.test(this.nodeName)){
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
ab.test(b.nodeName)&&!f._data(b,"_change_attached")&&(f.event.add(b,"change._change",function(b){
this.parentNode&&!b.isSimulated&&!b.isTrigger&&
f.event.simulate("change",this.parentNode,b,!0)
}),f._data(b,"_change_attached",!0))
})
},handle:function(b){
var j=b.target;
if(this!==j||b.isSimulated||b.isTrigger||"radio"!==j.type&&"checkbox"!==j.type)return b.handleObj.handler.apply(this,arguments)
},teardown:function(){
return f.event.remove(this,"._change"),!ab.test(this.nodeName)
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
0===c++&&A.addEventListener(b,d,!0)
},teardown:function(){
0===--c&&A.removeEventListener(b,d,!0)
}
}
});
f.fn.extend({
on:function(b,j,d,e,l){
var m,y;
if("object"==typeof b){
"string"!=typeof j&&(d=d||j,j=c);
for(y in b)this.on(y,j,d,b[y],l);
return this
}null==d&&null==e?(e=j,d=j=c):null==e&&("string"==typeof j?(e=d,d=c):(e=d,d=j,j=c));
if(!1===e)e=g;
else if(!e)return this;
return 1===l&&(m=e,e=function(b){
return f().off(b),m.apply(this,arguments)
},e.guid=m.guid||(m.guid=f.guid++)),this.each(function(){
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
},unbind:function(b,j){
return this.off(b,
null,j)
},live:function(b,j,c){
return f(this.context).on(b,this.selector,j,c),this
},die:function(b,j){
return f(this.context).off(b,this.selector||"**",j),this
},delegate:function(b,j,c,d){
return this.on(j,b,c,d)
},undelegate:function(b,j,c){
return 1===arguments.length?this.off(b,"**"):this.off(j,b||"**",c)
},trigger:function(b,j){
return this.each(function(){
f.event.trigger(b,j,this)
})
},triggerHandler:function(b,j){
if(this[0])return f.event.trigger(b,j,this[0],!0)
},toggle:function(b){
var j=arguments,c=
b.guid||f.guid++,d=0,g=function(c){
var g=(f._data(this,"lastToggle"+b.guid)||0)%d;
return f._data(this,"lastToggle"+b.guid,g+1),c.preventDefault(),j[g].apply(this,arguments)||!1
};
for(g.guid=c;
d<j.length;
)j[d++].guid=c;
return this.click(g)
},hover:function(b,j){
return this.mouseenter(b).mouseleave(j||b)
}
});
f.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),
function(b,j){
f.fn[j]=function(b,c){
return null==c&&(c=b,b=null),0<arguments.length?this.on(j,null,b,c):this.trigger(j)
};
Wc.test(j)&&(f.event.fixHooks[j]=f.event.keyHooks);
Xc.test(j)&&(f.event.fixHooks[j]=f.event.mouseHooks)
});
var Yc=b,C=function(b,j,c,d){
c=c||[];
j=j||W;
var f,g,e,l,m=j.nodeType;
if(!b||"string"!=typeof b)return c;
if(1!==m&&9!==m)return[];
e=Ha(j);
if(!e&&!d&&(f=Zc.exec(b)))if(l=f[1])if(9===m){
g=j.getElementById(l);
if(!g||!g.parentNode)return c;
if(g.id===l)return c.push(g),c
}else{
if(j.ownerDocument&&
(g=j.ownerDocument.getElementById(l))&&Ub(j,g)&&g.id===l)return c.push(g),c
}else{
if(f[2])return ma.apply(c,na.call(j.getElementsByTagName(b),0)),c;
if((l=f[3])&&Vb&&j.getElementsByClassName)return ma.apply(c,na.call(j.getElementsByClassName(l),0)),c
}return bb(b.replace(Ia,"$1"),j,c,d,e)
},sa=function(b){
return function(j){
return"input"===j.nodeName.toLowerCase()&&j.type===b
}
},Wb=function(b){
return function(j){
var c=j.nodeName.toLowerCase();
return("input"===c||"button"===c)&&j.type===b
}
},ha=function(b){
return X(function(j){
return j=
+j,X(function(c,d){
for(var f,g=b([],c.length,j),e=g.length;
e--;
)c[f=g[e]]&&(c[f]=!(d[f]=c[f]))
})
})
},Ja=function(b,j,c){
if(b===j)return c;
for(b=b.nextSibling;
b;
){
if(b===j)return-1;
b=b.nextSibling
}return 1
},La=function(b,j){
var c,d,f,g,e,l,m;
if(e=Xb[H][b])return j?0:e.slice(0);
e=b;
l=[];
for(m=K.preFilter;
e;
){
if(!c||(d=$c.exec(e)))d&&(e=e.slice(d[0].length)),l.push(f=[]);
c=!1;
if(d=ad.exec(e))f.push(c=new Yb(d.shift())),e=e.slice(c.length),c.type=d[0].replace(Ia," ");
for(g in K.filter)(d=Ka[g].exec(e))&&
(!m[g]||(d=m[g](d,W,!0)))&&(f.push(c=new Yb(d.shift())),e=e.slice(c.length),c.type=g,c.matches=d);
if(!c)break
}return j?e.length:e?C.error(b):Xb(b,l).slice(0)
},db=function(b,c,d){
var f=c.dir,g=d&&"parentNode"===c.dir,e=bd++;
return c.first?function(c,j,d){
for(;
c=c[f];
)if(g||1===c.nodeType)return b(c,j,d)
}:function(c,j,d){
if(d)for(;
c=c[f];
){
if((g||1===c.nodeType)&&b(c,j,d))return c
}else for(var l,v=ta+" "+e+" ",m=v+cb;
c=c[f];
)if(g||1===c.nodeType){
if((l=c[H])===m)return c.sizset;
if("string"==typeof l&&
0===l.indexOf(v)){
if(c.sizset)return c
}else{
c[H]=m;
if(b(c,j,d))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},eb=function(b){
return 1<b.length?function(c,d,f){
for(var g=b.length;
g--;
)if(!b[g](c,d,f))return!1;
return!0
}:b[0]
},Ma=function(b,c,d,f,g){
for(var e,l=[],m=0,n=b.length,q=null!=c;
m<n;
m++)if(e=b[m])if(!d||d(e,f,g))l.push(e),q&&c.push(m);
return l
},fb=function(b,c,d,f,g,e){
return f&&!f[H]&&(f=fb(f)),g&&!g[H]&&(g=fb(g,e)),X(function(e,l,m,n){
if(!e||!g){
var q,L,r=[],p=[],t=l.length;
if(!(L=e)){
L=c||"*";
var x=
m.nodeType?[m]:m,z=[];
q=0;
for(var A=x.length;
q<A;
q++)C(L,x[q],z,e);
L=z
}x=b&&(e||!c)?Ma(L,r,b,m,n):L;
z=d?g||(e?b:t||f)?[]:l:x;
d&&d(x,z,m,n);
if(f){
L=Ma(z,p);
f(L,[],m,n);
for(m=L.length;
m--;
)if(q=L[m])z[p[m]]=!(x[p[m]]=q)
}if(e)for(m=b&&z.length;
m--;
){
if(q=z[m])e[r[m]]=!(l[r[m]]=q)
}else z=Ma(z===l?z.splice(t,z.length):z),g?g(null,l,z,n):ma.apply(l,z)
}
})
},gb=function(b){
var c,d,f,g=b.length,e=K.relative[b[0].type];
d=e||K.relative[" "];
for(var l=e?1:0,m=db(function(b){
return b===c
},d,!0),n=db(function(b){
return-1<
Zb.call(c,b)
},d,!0),q=[function(b,d,s){
return!e&&(s||d!==Na)||((c=d).nodeType?m(b,d,s):n(b,d,s))
}];
l<g;
l++)if(d=K.relative[b[l].type])q=[db(eb(q),d)];
else{
d=K.filter[b[l].type].apply(null,b[l].matches);
if(d[H]){
for(f=++l;
f<g&&!K.relative[b[f].type];
f++);
return fb(1<l&&eb(q),1<l&&b.slice(0,l-1).join("").replace(Ia,"$1"),d,l<f&&gb(b.slice(l,f)),f<g&&gb(b=b.slice(f)),f<g&&b.join(""))
}q.push(d)
}return eb(q)
},bb=function(b,c,d,f,g){
var e,l,m,n,q=La(b);
if(!f&&1===q.length){
l=q[0]=q[0].slice(0);
if(2<l.length&&
"ID"===(m=l[0]).type&&9===c.nodeType&&!g&&K.relative[l[1].type]){
c=K.find.ID(m.matches[0].replace(ia,""),c,g)[0];
if(!c)return d;
b=b.slice(l.shift().length)
}for(e=Ka.POS.test(b)?-1:l.length-1;
0<=e;
e--){
m=l[e];
if(K.relative[n=m.type])break;
if(n=K.find[n])if(f=n(m.matches[0].replace(ia,""),hb.test(l[0].type)&&c.parentNode||c,g)){
l.splice(e,1);
b=f.length&&l.join("");
if(!b)return ma.apply(d,na.call(f,0)),d;
break
}
}
}return ib(b,q)(f,c,g,d,hb.test(b)),d
},$b=function(){

},cb,jb,K,Oa,Ha,Ub,ib,kb,ua,Na,ac=!0,
H=("sizcache"+Math.random()).replace(".",""),Yb=String,W=Yc.document,U=W.documentElement,ta=0,bd=0,cd=[].pop,ma=[].push,na=[].slice,Zb=[].indexOf||function(b){
for(var c=0,d=this.length;
c<d;
c++)if(this[c]===b)return c;
return-1
},X=function(b,c){
return b[H]=null==c||c,b
},lb=function(){
var b={

},c=[];
return X(function(d,f){
return c.push(d)>K.cacheLength&&delete b[c.shift()],b[d]=f
},b)
},bc=lb(),Xb=lb(),cc=lb(),dc="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",mb=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+dc+")|[^:]|\\\\.)*|.*))\\)|)",Ia=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,$c=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,ad=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,dd=RegExp(mb),Zc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,hb=/[\x20\t\r\n\f]*[+~]/,ed=/h\d/i,fd=/input|select|textarea|button/i,ia=/\\(?!\\)/g,
Ka={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+dc),PSEUDO:RegExp("^"+mb),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
"i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)","i")
},ba=function(b){
var c=W.createElement("div");
try{
return b(c)
}catch(d){
return!1
}finally{

}
},gd=ba(function(b){
return b.appendChild(W.createComment("")),!b.getElementsByTagName("*").length
}),hd=ba(function(b){
return b.innerHTML="<a href='#'></a>",b.firstChild&&"undefined"!==typeof b.firstChild.getAttribute&&"#"===b.firstChild.getAttribute("href")
}),
id=ba(function(b){
b.innerHTML="<select></select>";
b=typeof b.lastChild.getAttribute("multiple");
return"boolean"!==b&&"string"!==b
}),Vb=ba(function(b){
return b.innerHTML="<div class='hidden e'></div><div class='hidden'></div>",!b.getElementsByClassName||!b.getElementsByClassName("e").length?!1:(b.lastChild.className="e",2===b.getElementsByClassName("e").length)
}),jd=ba(function(b){
b.id=H+0;
b.innerHTML="<a name='"+H+"'></a><div name='"+H+"'></div>";
U.insertBefore(b,U.firstChild);
var c=W.getElementsByName&&
W.getElementsByName(H).length===2+W.getElementsByName(H+0).length;
return jb=!W.getElementById(H),U.removeChild(b),c
});
try{
na.call(U.childNodes,0)[0].nodeType
}catch(Td){
na=function(b){
for(var c,d=[];
c=this[b];
b++)d.push(c);
return d
}
}C.matches=function(b,c){
return C(b,null,null,c)
};
C.matchesSelector=function(b,c){
return 0<C(c,null,null,[b]).length
};
Oa=C.getText=function(b){
var c,d="",f=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)d+=Oa(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[f];
f++)d+=Oa(c);
return d
};
Ha=C.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Ub=C.contains=U.contains?function(b,c){
var d=9===b.nodeType?b.documentElement:b,f=c&&c.parentNode;
return b===f||!(!f||!(1===f.nodeType&&d.contains&&d.contains(f)))
}:U.compareDocumentPosition?function(b,c){
return c&&!!(b.compareDocumentPosition(c)&16)
}:function(b,c){
for(;
c=c.parentNode;
)if(c===b)return!0;

return!1
};
C.attr=function(b,c){
var d,f=Ha(b);
return f||(c=c.toLowerCase()),(d=K.attrHandle[c])?d(b):f||id?b.getAttribute(c):(d=b.getAttributeNode(c),d?"boolean"==typeof b[c]?b[c]?c:null:d.specified?d.value:null:null)
};
K=C.selectors={
cacheLength:50,createPseudo:X,match:Ka,attrHandle:hd?{

}:{
href:function(b){
return b.getAttribute("href",2)
},type:function(b){
return b.getAttribute("type")
}
},find:{
ID:jb?function(b,c,d){
if("undefined"!==typeof c.getElementById&&!d)return(b=c.getElementById(b))&&b.parentNode?
[b]:[]
}:function(b,c,d){
if("undefined"!==typeof c.getElementById&&!d)return(c=c.getElementById(b))?c.id===b||"undefined"!==typeof c.getAttributeNode&&c.getAttributeNode("id").value===b?[c]:void 0:[]
},TAG:gd?function(b,c){
if("undefined"!==typeof c.getElementsByTagName)return c.getElementsByTagName(b)
}:function(b,c){
var d=c.getElementsByTagName(b);
if("*"===b){
for(var f,g=[],e=0;
f=d[e];
e++)1===f.nodeType&&g.push(f);
return g
}return d
},NAME:jd&&function(b,c){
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
return b[1]=b[1].replace(ia,""),b[3]=(b[4]||b[5]||"").replace(ia,""),"~="===b[2]&&(b[3]=" "+b[3]+" "),b.slice(0,4)
},CHILD:function(b){
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||C.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&C.error(b[0]),b
},PSEUDO:function(b){
var c,d;
if(Ka.CHILD.test(b[0]))return null;
if(b[3])b[2]=b[3];
else if(c=b[4])dd.test(c)&&(d=La(c,!0))&&(d=c.indexOf(")",c.length-d)-c.length)&&(c=c.slice(0,d),b[0]=b[0].slice(0,d)),b[2]=c;
return b.slice(0,3)
}
},filter:{
ID:jb?function(b){
return b=b.replace(ia,""),function(c){
return c.getAttribute("id")===b
}
}:function(b){
return b=b.replace(ia,""),function(c){
return(c="undefined"!==typeof c.getAttributeNode&&
c.getAttributeNode("id"))&&c.value===b
}
},TAG:function(b){
return"*"===b?function(){
return!0
}:(b=b.replace(ia,"").toLowerCase(),function(c){
return c.nodeName&&c.nodeName.toLowerCase()===b
})
},CLASS:function(b){
var c=bc[H][b];
return c||(c=bc(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
return c.test(b.className||"undefined"!==typeof b.getAttribute&&b.getAttribute("class")||"")
}
},ATTR:function(b,c,d){
return function(f){
f=C.attr(f,b);
return null==f?"!="===c:c?(f+="","="===
c?f===d:"!="===c?f!==d:"^="===c?d&&0===f.indexOf(d):"*="===c?d&&-1<f.indexOf(d):"$="===c?d&&f.substr(f.length-d.length)===d:"~="===c?-1<(" "+f+" ").indexOf(d):"|="===c?f===d||f.substr(0,d.length+1)===d+"-":!1):!0
}
},CHILD:function(b,c,d,f){
return"nth"===b?function(b){
var c,j;
c=b.parentNode;
if(1===d&&0===f)return!0;
if(c){
j=0;
for(c=c.firstChild;
c&&!(1===c.nodeType&&(j++,b===c));
c=c.nextSibling);

}return j-=f,j===d||0===j%d&&0<=j/d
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
var d,f=K.pseudos[b]||K.setFilters[b.toLowerCase()]||C.error("unsupported pseudo: "+b);
return f[H]?f(c):1<f.length?(d=[b,b,"",c],K.setFilters.hasOwnProperty(b.toLowerCase())?X(function(b,d){
for(var g,s=f(b,c),e=s.length;
e--;
)g=Zb.call(b,s[e]),b[g]=!(d[g]=s[e])
}):function(b){
return f(b,0,d)
}):f
}
},pseudos:{
not:X(function(b){
var c=[],d=[],f=ib(b.replace(Ia,"$1"));

return f[H]?X(function(b,c,d,j){
j=f(b,null,j,[]);
for(var g=b.length;
g--;
)if(d=j[g])b[g]=!(c[g]=d)
}):function(b,g,s){
return c[0]=b,f(c,null,s,d),!d.pop()
}
}),has:X(function(b){
return function(c){
return 0<C(b,c).length
}
}),contains:X(function(b){
return function(c){
return-1<(c.textContent||c.innerText||Oa(c)).indexOf(b)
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
return ed.test(b.nodeName)
},text:function(b){
var c,d;
return"input"===b.nodeName.toLowerCase()&&"text"===(c=b.type)&&(null==(d=b.getAttribute("type"))||d.toLowerCase()===c)
},radio:sa("radio"),checkbox:sa("checkbox"),
file:sa("file"),password:sa("password"),image:sa("image"),submit:Wb("submit"),reset:Wb("reset"),button:function(b){
var c=b.nodeName.toLowerCase();
return"input"===c&&"button"===b.type||"button"===c
},input:function(b){
return fd.test(b.nodeName)
},focus:function(b){
var c=b.ownerDocument;
return b===c.activeElement&&(!c.hasFocus||c.hasFocus())&&(!!b.type||!!b.href)
},active:function(b){
return b===b.ownerDocument.activeElement
},first:ha(function(){
return[0]
}),last:ha(function(b,c){
return[c-1]
}),eq:ha(function(b,
c,d){
return[0>d?d+c:d]
}),even:ha(function(b,c){
for(var d=0;
d<c;
d+=2)b.push(d);
return b
}),odd:ha(function(b,c){
for(var d=1;
d<c;
d+=2)b.push(d);
return b
}),lt:ha(function(b,c,d){
for(c=0>d?d+c:d;
0<=--c;
)b.push(c);
return b
}),gt:ha(function(b,c,d){
for(d=0>d?d+c:d;
++d<c;
)b.push(d);
return b
})
}
};
kb=U.compareDocumentPosition?function(b,c){
return b===c?(ua=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return ua=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var d,f,g=[],e=[];
d=b.parentNode;
f=c.parentNode;
var l=d;
if(d===f)return Ja(b,c);
if(!d)return-1;
if(!f)return 1;
for(;
l;
)g.unshift(l),l=l.parentNode;
for(l=f;
l;
)e.unshift(l),l=l.parentNode;
d=g.length;
f=e.length;
for(l=0;
l<d&&l<f;
l++)if(g[l]!==e[l])return Ja(g[l],e[l]);
return l===d?Ja(b,e[l],-1):Ja(g[l],c,1)
};
[0,0].sort(kb);
ac=!ua;
C.uniqueSort=function(b){
var c,d=1;
ua=ac;
b.sort(kb);
if(ua)for(;
c=b[d];
d++)c===b[d-1]&&b.splice(d--,1);

return b
};
C.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
ib=C.compile=function(b,c){
var d,f=[],g=[],e=cc[H][b];
if(!e){
c||(c=La(b));
for(d=c.length;
d--;
)e=gb(c[d]),e[H]?f.push(e):g.push(e);
var l=0<f.length,m=0<g.length,n=function(b,c,d,j,e){
var s,v,q=[],r=0,p="0",L=b&&[],t=null!=e,x=Na,z=b||m&&K.find.TAG("*",e&&c.parentNode||c),A=ta+=null==x?1:Math.E;
for(t&&(Na=c!==W&&c,cb=n.el);
null!=(e=z[p]);
p++){
if(m&&e){
for(s=0;
v=g[s];
s++)if(v(e,c,d)){
j.push(e);
break
}t&&(ta=A,cb=
++n.el)
}l&&((e=!v&&e)&&r--,b&&L.push(e))
}r+=p;
if(l&&p!==r){
for(s=0;
v=f[s];
s++)v(L,q,c,d);
if(b){
if(0<r)for(;
p--;
)!L[p]&&!q[p]&&(q[p]=cd.call(j));
q=Ma(q)
}ma.apply(j,q);
t&&!b&&0<q.length&&1<r+f.length&&C.uniqueSort(j)
}return t&&(ta=A,Na=x),L
};
d=(n.el=0,l?X(n):n);
e=cc(b,d)
}return e
};
if(W.querySelectorAll){
var ec,kd=bb,ld=/'|\\/g,md=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,Y=[":focus"],Pa=[":active",":focus"],Qa=U.matchesSelector||U.mozMatchesSelector||U.webkitMatchesSelector||U.oMatchesSelector||
U.msMatchesSelector;
ba(function(b){
b.innerHTML="<select><option selected=''></option></select>";
b.querySelectorAll("[selected]").length||Y.push("\\[[\\x20\\t\\r\\n\\f]*(?:checked|disabled|ismap|multiple|readonly|selected|value)");
b.querySelectorAll(":checked").length||Y.push(":checked")
});
ba(function(b){
b.innerHTML="<p test=''></p>";
b.querySelectorAll("[test^='']").length&&Y.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:\"\"|'')");
b.innerHTML="<input type='hidden'/>";
b.querySelectorAll(":enabled").length||Y.push(":enabled",
":disabled")
});
Y=RegExp(Y.join("|"));
bb=function(b,c,d,f,g){
if(!f&&!g&&(!Y||!Y.test(b))){
var e,l,m=!0,n=H;
l=c;
e=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
e=La(b);
(m=c.getAttribute("id"))?n=m.replace(ld,"\\$&"):c.setAttribute("id",n);
n="[id='"+n+"'] ";
for(l=e.length;
l--;
)e[l]=n+e[l].join("");
l=hb.test(b)&&c.parentNode||c;
e=e.join(",")
}if(e)try{
return ma.apply(d,na.call(l.querySelectorAll(e),0)),d
}catch(q){

}finally{
m||c.removeAttribute("id")
}
}return kd(b,c,d,f,g)
};
Qa&&
(ba(function(b){
ec=Qa.call(b,"div");
try{
Qa.call(b,"[test!='']:sizzle"),Pa.push("!=",mb)
}catch(c){

}
}),Pa=RegExp(Pa.join("|")),C.matchesSelector=function(b,c){
c=c.replace(md,"='$1']");
if(!Ha(b)&&!Pa.test(c)&&(!Y||!Y.test(c)))try{
var d=Qa.call(b,c);
if(d||ec||b.document&&11!==b.document.nodeType)return d
}catch(f){

}return 0<C(c,null,null,[b]).length
})
}K.pseudos.nth=K.pseudos.eq;
K.filters=$b.prototype=K.pseudos;
K.setFilters=new $b;
C.attr=f.attr;
f.find=C;
f.expr=C.selectors;
f.expr[":"]=f.expr.pseudos;
f.unique=
C.uniqueSort;
f.text=C.getText;
f.isXMLDoc=C.isXML;
f.contains=C.contains;
var nd=/Until$/,od=/^(?:parents|prev(?:Until|All))/,xc=/^.[^:#\[\.,]*$/,fc=f.expr.match.needsContext,pd={
children:!0,contents:!0,next:!0,prev:!0
};
f.fn.extend({
find:function(b){
var c,d,g,e,l,m,n=this;
if("string"!=typeof b)return f(b).filter(function(){
c=0;
for(d=n.length;
c<d;
c++)if(f.contains(n[c],this))return!0
});
m=this.pushStack("","find",b);
c=0;
for(d=this.length;
c<d;
c++)if(g=m.length,f.find(b,this[c],m),0<c)for(e=g;
e<m.length;
e++)for(l=
0;
l<g;
l++)if(m[l]===m[e]){
m.splice(e--,1);
break
}return m
},has:function(b){
var c,d=f(b,this),g=d.length;
return this.filter(function(){
for(c=0;
c<g;
c++)if(f.contains(this,d[c]))return!0
})
},not:function(b){
return this.pushStack(n(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(n(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?fc.test(b)?0<=f(b,this.context).index(this[0]):0<f.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,g=0,e=this.length,
l=[],m=fc.test(b)||"string"!=typeof b?f(b,c||this.context):0;
g<e;
g++)for(d=this[g];
d&&d.ownerDocument&&d!==c&&11!==d.nodeType;
){
if(m?-1<m.index(d):f.find.matchesSelector(d,b)){
l.push(d);
break
}d=d.parentNode
}return l=1<l.length?f.unique(l):l,this.pushStack(l,"closest",b)
},index:function(b){
return b?"string"==typeof b?f.inArray(this[0],f(b)):f.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var d="string"==typeof b?f(b,c):f.makeArray(b&&b.nodeType?
[b]:b),g=f.merge(this.get(),d);
return this.pushStack(m(d[0])||m(g[0])?g:f.unique(g))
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
return p(b,"nextSibling")
},prev:function(b){
return p(b,"previousSibling")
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
f.fn[b]=function(d,g){
var e=f.map(this,c,d);
return nd.test(b)||
(g=d),g&&"string"==typeof g&&(e=f.filter(g,e)),e=1<this.length&&!pd[b]?f.unique(e):e,1<this.length&&od.test(b)&&(e=e.reverse()),this.pushStack(e,b,Z.call(arguments).join(","))
}
});
f.extend({
filter:function(b,c,d){
return d&&(b=":not("+b+")"),1===c.length?f.find.matchesSelector(c[0],b)?[c[0]]:[]:f.find.matches(b,c)
},dir:function(b,d,g){
var e=[];
for(b=b[d];
b&&9!==b.nodeType&&(g===c||1!==b.nodeType||!f(b).is(g));
)1===b.nodeType&&e.push(b),b=b[d];
return e
},sibling:function(b,c){
for(var d=[];
b;
b=b.nextSibling)1===
b.nodeType&&b!==c&&d.push(b);
return d
}
});
var tb="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",qd=/ jQuery\d+="(?:null|\d+)"/g,nb=/^\s+/,gc=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,hc=/<([\w:]+)/,rd=/<tbody/i,sd=/<|&#?\w+;
/,td=/<(?:script|style|link)/i,ud=/<(?:script|object|embed|option|style)/i,ob=RegExp("<(?:"+tb+")[\\s/>]","i"),ub=/^(?:checkbox|radio)$/,
ic=/checked\s*(?:[^=]|=\s*.checked.)/i,vd=/\/(java|ecma)script/i,wd=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,T={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},jc=r(A),pb=jc.appendChild(A.createElement("div"));
T.optgroup=
T.option;
T.tbody=T.tfoot=T.colgroup=T.caption=T.thead;
T.th=T.td;
f.support.htmlSerialize||(T._default=[1,"X<div>","</div>"]);
f.fn.extend({
text:function(b){
return f.access(this,function(b){
return b===c?f.text(this):this.empty().append((this[0]&&this[0].ownerDocument||A).createTextNode(b))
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
if(!m(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this)
});
if(arguments.length){
var b=f.clean(arguments);
return this.pushStack(f.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!m(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this.nextSibling)
});
if(arguments.length){
var b=f.clean(arguments);
return this.pushStack(f.merge(this,b),"after",this.selector)
}
},remove:function(b,c){
for(var d,g=0;
null!=(d=this[g]);
g++)if(!b||f.filter(b,[d]).length)!c&&1===d.nodeType&&(f.cleanData(d.getElementsByTagName("*")),f.cleanData([d])),d.parentNode&&d.parentNode.removeChild(d);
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

},g=0,e=this.length;
if(b===c)return 1===d.nodeType?d.innerHTML.replace(qd,""):c;
if("string"==typeof b&&!td.test(b)&&(f.support.htmlSerialize||!ob.test(b))&&(f.support.leadingWhitespace||!nb.test(b))&&
!T[(hc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(gc,"<$1></$2>");
try{
for(;
g<e;
g++)d=this[g]||{

},1===d.nodeType&&(f.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(l){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return m(this[0])?this.length?this.pushStack(f(f.isFunction(b)?b():b),"replaceWith",b):this:f.isFunction(b)?this.each(function(c){
var d=f(this),g=d.html();
d.replaceWith(b.call(this,c,g))
}):("string"!=typeof b&&(b=f(b).detach()),this.each(function(){
var c=
this.nextSibling,d=this.parentNode;
f(this).remove();
c?f(c).before(b):f(d).append(b)
}))
},detach:function(b){
return this.remove(b,!0)
},domManip:function(b,d,g){
b=[].concat.apply([],b);
var e,l,m,n=0,q=b[0],r=[],p=this.length;
if(!f.support.checkClone&&1<p&&"string"==typeof q&&ic.test(q))return this.each(function(){
f(this).domManip(b,d,g)
});
if(f.isFunction(q))return this.each(function(e){
var l=f(this);
b[0]=q.call(this,e,d?l.html():c);
l.domManip(b,d,g)
});
if(this[0]){
e=f.buildFragment(b,this,r);
m=e.fragment;

l=m.firstChild;
1===m.childNodes.length&&(m=l);
if(l){
d=d&&f.nodeName(l,"tr");
for(e=e.cacheable||p-1;
n<p;
n++)g.call(d&&f.nodeName(this[n],"table")?this[n].getElementsByTagName("tbody")[0]||this[n].appendChild(this[n].ownerDocument.createElement("tbody")):this[n],n===e?m:f.clone(m,!0,!0))
}m=l=null;
r.length&&f.each(r,function(b,c){
c.src?f.ajax?f.ajax({
url:c.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):f.error("no ajax"):f.globalEval((c.text||c.textContent||c.innerHTML||"").replace(wd,
""));
c.parentNode&&c.parentNode.removeChild(c)
})
}return this
}
});
f.buildFragment=function(b,d,g){
var e,l,m,n=b[0];
return d=d||A,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof n&&512>n.length&&d===A&&"<"===n.charAt(0)&&!ud.test(n)&&(f.support.checkClone||!ic.test(n))&&(f.support.html5Clone||!ob.test(n))&&(l=!0,e=f.fragments[n],m=e!==c),e||(e=d.createDocumentFragment(),f.clean(b,d,e,g),l&&(f.fragments[n]=m&&e)),{
fragment:e,cacheable:l
}
};
f.fragments={

};
f.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
f.fn[b]=function(d){
var g,e=0,l=[];
d=f(d);
var m=d.length;
g=1===this.length&&this[0].parentNode;
if((null==g||g&&11===g.nodeType&&1===g.childNodes.length)&&1===m)return d[c](this[0]),this;
for(;
e<m;
e++)g=(0<e?this.clone(!0):this).get(),f(d[e])[c](g),l=l.concat(g);
return this.pushStack(l,b,d.selector)
}
});
f.extend({
clone:function(b,c,d){
var g,e,l,m;
f.support.html5Clone||f.isXMLDoc(b)||!ob.test("<"+b.nodeName+
">")?m=b.cloneNode(!0):(pb.innerHTML=b.outerHTML,pb.removeChild(m=pb.firstChild));
if((!f.support.noCloneEvent||!f.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!f.isXMLDoc(b)){
q(b,m);
g=x(b);
e=x(m);
for(l=0;
g[l];
++l)e[l]&&q(g[l],e[l])
}if(c&&(t(b,m),d)){
g=x(b);
e=x(m);
for(l=0;
g[l];
++l)t(g[l],e[l])
}return m
},clean:function(b,c,d,g){
var e,l,m,n,q,p,t,u=c===A&&jc,x=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=A;
for(e=0;
null!=(m=b[e]);
e++)if("number"==typeof m&&(m+=""),m){
if("string"==
typeof m)if(sd.test(m)){
u=u||r(c);
p=c.createElement("div");
u.appendChild(p);
m=m.replace(gc,"<$1></$2>");
l=(hc.exec(m)||["",""])[1].toLowerCase();
n=T[l]||T._default;
q=n[0];
for(p.innerHTML=n[1]+m+n[2];
q--;
)p=p.lastChild;
if(!f.support.tbody){
q=rd.test(m);
n="table"===l&&!q?p.firstChild&&p.firstChild.childNodes:"<table>"===n[1]&&!q?p.childNodes:[];
for(l=n.length-1;
0<=l;
--l)f.nodeName(n[l],"tbody")&&!n[l].childNodes.length&&n[l].parentNode.removeChild(n[l])
}!f.support.leadingWhitespace&&nb.test(m)&&p.insertBefore(c.createTextNode(nb.exec(m)[0]),
p.firstChild);
m=p.childNodes;
p.parentNode.removeChild(p)
}else m=c.createTextNode(m);
m.nodeType?x.push(m):f.merge(x,m)
}p&&(m=p=u=null);
if(!f.support.appendChecked)for(e=0;
null!=(m=x[e]);
e++)f.nodeName(m,"input")?z(m):"undefined"!=typeof m.getElementsByTagName&&f.grep(m.getElementsByTagName("input"),z);
if(d){
b=function(b){
if(!b.type||vd.test(b.type))return g?g.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(e=0;
null!=(m=x[e]);
e++)if(!f.nodeName(m,"script")||!b(m))d.appendChild(m),
"undefined"!=typeof m.getElementsByTagName&&(t=f.grep(f.merge([],m.getElementsByTagName("script")),b),x.splice.apply(x,[e+1,0].concat(t)),e+=t.length)
}return x
},cleanData:function(b,c){
for(var d,g,e,l,m=0,n=f.expando,q=f.cache,r=f.support.deleteExpando,p=f.event.special;
null!=(e=b[m]);
m++)if(c||f.acceptData(e))if(d=(g=e[n])&&q[g]){
if(d.events)for(l in d.events)p[l]?f.event.remove(e,l):f.removeEvent(e,l,d.handle);
q[g]&&(delete q[g],r?delete e[n]:e.removeAttribute?e.removeAttribute(n):e[n]=null,f.deletedIds.push(g))
}
}
});

var Ra,ca;
f.uaMatch=function(b){
b=b.toLowerCase();
b=/(chrome)[ \/]([\w.]+)/.exec(b)||/(webkit)[ \/]([\w.]+)/.exec(b)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(b)||/(msie) ([\w.]+)/.exec(b)||0>b.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(b)||[];
return{
browser:b[1]||"",version:b[2]||"0"
}
};
Ra=f.uaMatch(Cc.userAgent);
ca={

};
Ra.browser&&(ca[Ra.browser]=!0,ca.version=Ra.version);
ca.chrome?ca.webkit=!0:ca.webkit&&(ca.safari=!0);
f.browser=ca;
f.sub=function(){
function b(c,d){
return new b.fn.init(c,
d)
}f.extend(!0,b,this);
b.superclass=this;
b.fn=b.prototype=this();
b.fn.constructor=b;
b.sub=this.sub;
b.fn.init=function(d,g){
return g&&g instanceof f&&!(g instanceof b)&&(g=b(g)),f.fn.init.call(this,d,g,c)
};
b.fn.init.prototype=b.fn;
var c=b(A);
return b
};
var N,ka,la,qb=/alpha\([^)]*\)/i,xd=/opacity=([^)]*)/,yd=/^(top|right|bottom|left)$/,zd=/^(none|table(?!-c[ea]).+)/,kc=/^margin/,yc=RegExp("^("+Ba+")(.*)$","i"),va=RegExp("^("+Ba+")(?!px)[a-z%]+$","i"),Ad=RegExp("^([-+])=("+Ba+")","i"),Ua={

},Bd={
position:"absolute",
visibility:"hidden",display:"block"
},lc={
letterSpacing:0,fontWeight:400
},da=["Top","Right","Bottom","Left"],vb=["Webkit","O","Moz","ms"],Cd=f.fn.toggle;
f.fn.extend({
css:function(b,d){
return f.access(this,function(b,d,g){
return g!==c?f.style(b,d,g):f.css(b,d)
},b,d,1<arguments.length)
},show:function(){
return F(this,!0)
},hide:function(){
return F(this)
},toggle:function(b,c){
var d="boolean"==typeof b;
return f.isFunction(b)&&f.isFunction(c)?Cd.apply(this,arguments):this.each(function(){
(d?b:J(this))?f(this).show():
f(this).hide()
})
}
});
f.extend({
cssHooks:{
opacity:{
get:function(b,c){
if(c){
var d=N(b,"opacity");
return""===d?"1":d
}
}
}
},cssNumber:{
fillOpacity:!0,fontWeight:!0,lineHeight:!0,opacity:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0
},cssProps:{
"float":f.support.cssFloat?"cssFloat":"styleFloat"
},style:function(b,d,g,e){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var l,m,n,q=f.camelCase(d),r=b.style;
d=f.cssProps[q]||(f.cssProps[q]=I(r,q));
n=f.cssHooks[d]||f.cssHooks[q];
if(g===c)return n&&"get"in n&&(l=n.get(b,
!1,e))!==c?l:r[d];
m=typeof g;
"string"===m&&(l=Ad.exec(g))&&(g=(l[1]+1)*l[2]+parseFloat(f.css(b,d)),m="number");
if(!(null==g||"number"===m&&isNaN(g)))if("number"===m&&!f.cssNumber[q]&&(g+="px"),!n||!("set"in n)||(g=n.set(b,g,e))!==c)try{
r[d]=g
}catch(p){

}
}
},css:function(b,d,g,e){
var l,m,n,q=f.camelCase(d);
return d=f.cssProps[q]||(f.cssProps[q]=I(b.style,q)),n=f.cssHooks[d]||f.cssHooks[q],n&&"get"in n&&(l=n.get(b,!0,e)),l===c&&(l=N(b,d)),"normal"===l&&d in lc&&(l=lc[d]),g||e!==c?(m=parseFloat(l),g||
f.isNumeric(m)?m||0:l):l
},swap:function(b,c,d){
var g,f={

};
for(g in c)f[g]=b.style[g],b.style[g]=c[g];
d=d.call(b);
for(g in c)b.style[g]=f[g];
return d
}
});
b.getComputedStyle?N=function(c,d){
var g,e,l,m,n=b.getComputedStyle(c,null),q=c.style;
return n&&(g=n[d],""===g&&!f.contains(c.ownerDocument,c)&&(g=f.style(c,d)),va.test(g)&&kc.test(d)&&(e=q.width,l=q.minWidth,m=q.maxWidth,q.minWidth=q.maxWidth=q.width=g,g=n.width,q.width=e,q.minWidth=l,q.maxWidth=m)),g
}:A.documentElement.currentStyle&&(N=function(b,
c){
var d,g,f=b.currentStyle&&b.currentStyle[c],e=b.style;
return null==f&&e&&e[c]&&(f=e[c]),va.test(f)&&!yd.test(c)&&(d=e.left,g=b.runtimeStyle&&b.runtimeStyle.left,g&&(b.runtimeStyle.left=b.currentStyle.left),e.left="fontSize"===c?"1em":f,f=e.pixelLeft+"px",e.left=d,g&&(b.runtimeStyle.left=g)),""===f?"auto":f
});
f.each(["height","width"],function(b,c){
f.cssHooks[c]={
get:function(b,d,g){
if(d)return 0===b.offsetWidth&&zd.test(N(b,"display"))?f.swap(b,Bd,function(){
return yb(b,c,g)
}):yb(b,c,g)
},set:function(b,
d,g){
return D(b,d,g?xb(b,c,g,f.support.boxSizing&&"border-box"===f.css(b,"boxSizing")):0)
}
}
});
f.support.opacity||(f.cssHooks.opacity={
get:function(b,c){
return xd.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var d=b.style,g=b.currentStyle,e=f.isNumeric(c)?"alpha(opacity="+100*c+")":"",l=g&&g.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===f.trim(l.replace(qb,""))&&d.removeAttribute&&(d.removeAttribute("filter"),g&&!g.filter)))d.filter=
qb.test(l)?l.replace(qb,e):l+" "+e
}
});
f(function(){
f.support.reliableMarginRight||(f.cssHooks.marginRight={
get:function(b,c){
return f.swap(b,{
display:"inline-block"
},function(){
if(c)return N(b,"marginRight")
})
}
});
!f.support.pixelPosition&&f.fn.position&&f.each(["top","left"],function(b,c){
f.cssHooks[c]={
get:function(b,d){
if(d){
var g=N(b,c);
return va.test(g)?f(b).position()[c]+"px":g
}
}
}
})
});
f.expr&&f.expr.filters&&(f.expr.filters.hidden=function(b){
return 0===b.offsetWidth&&0===b.offsetHeight||!f.support.reliableHiddenOffsets&&
"none"===(b.style&&b.style.display||N(b,"display"))
},f.expr.filters.visible=function(b){
return!f.expr.filters.hidden(b)
});
f.each({
margin:"",padding:"",border:"Width"
},function(b,c){
f.cssHooks[b+c]={
expand:function(d){
var g="string"==typeof d?d.split(" "):[d],f={

};
for(d=0;
4>d;
d++)f[b+da[d]+c]=g[d]||g[d-2]||g[0];
return f
}
};
kc.test(b)||(f.cssHooks[b+c].set=D)
});
var Dd=/%20/g,zc=/\[\]$/,mc=/\r?\n/g,Ed=/^(?:color|date|datetime|datetime-local|email|hidden|month|number|password|range|search|tel|text|time|url|week)$/i,
Fd=/^(?:select|textarea)/i;
f.fn.extend({
serialize:function(){
return f.param(this.serializeArray())
},serializeArray:function(){
return this.map(function(){
return this.elements?f.makeArray(this.elements):this
}).filter(function(){
return this.name&&!this.disabled&&(this.checked||Fd.test(this.nodeName)||Ed.test(this.type))
}).map(function(b,c){
var d=f(this).val();
return null==d?null:f.isArray(d)?f.map(d,function(b){
return{
name:c.name,value:b.replace(mc,"\r\n")
}
}):{
name:c.name,value:d.replace(mc,"\r\n")
}
}).get()
}
});

f.param=function(b,d){
var g,e=[],l=function(b,c){
c=f.isFunction(c)?c():null==c?"":c;
e[e.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=f.ajaxSettings&&f.ajaxSettings.traditional);
if(f.isArray(b)||b.jquery&&!f.isPlainObject(b))f.each(b,function(){
l(this.name,this.value)
});
else for(g in b)Va(g,b[g],d,l);
return e.join("&").replace(Dd,"+")
};
var oa,ja,Gd=/#.*$/,Hd=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Id=/^(?:GET|HEAD)$/,Jd=/^\/\//,nc=/\?/,Kd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Ld=/([?&])_=[^&]*/,oc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,pc=f.fn.load,Wa={

},qc={

},rc=["*/"]+["*"];
try{
ja=Bc.href
}catch(Ud){
ja=A.createElement("a"),ja.href="",ja=ja.href
}oa=oc.exec(ja.toLowerCase())||[];
f.fn.load=function(b,d,g){
if("string"!=typeof b&&pc)return pc.apply(this,arguments);
if(!this.length)return this;
var e,l,m,n=this,q=b.indexOf(" ");
return 0<=q&&(e=b.slice(q,b.length),b=b.slice(0,q)),f.isFunction(d)?(g=d,d=c):d&&"object"==typeof d&&(l="POST"),f.ajax({
url:b,type:l,dataType:"html",
data:d,complete:function(b,c){
g&&n.each(g,m||[b.responseText,c,b])
}
}).done(function(b){
m=arguments;
n.html(e?f("<div>").append(b.replace(Kd,"")).find(e):b)
}),this
};
f.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
f.fn[c]=function(b){
return this.on(c,b)
}
});
f.each(["get","post"],function(b,d){
f[d]=function(b,g,e,l){
return f.isFunction(g)&&(l=l||e,e=g,g=c),f.ajax({
type:d,url:b,data:g,success:e,dataType:l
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
return c?Ab(b,f.ajaxSettings):(c=b,b=f.ajaxSettings),Ab(b,c),b
},ajaxSettings:{
url:ja,isLocal:/^(?:about|app|app\-storage|.+\-extension|file|res|widget):$/.test(oa[1]),global:!0,type:"GET",contentType:"application/x-www-form-urlencoded;
 charset=UTF-8",processData:!0,async:!0,accepts:{
xml:"application/xml, text/xml",html:"text/html",text:"text/plain",json:"application/json, text/javascript","*":rc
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
},ajaxPrefilter:zb(Wa),ajaxTransport:zb(qc),ajax:function(b,d){
function g(b,d,j,m){
var s,r,v,t,L,B=d;
if(2!==F){
F=2;
q&&clearTimeout(q);
n=c;
l=m||"";
E.readyState=0<b?4:0;
if(j){
t=u;
m=E;
var I,R,C,G,K=t.contents,H=t.dataTypes,M=t.responseFields;
for(R in M)R in j&&(m[M[R]]=j[R]);
for(;
"*"===H[0];
)H.shift(),
I===c&&(I=t.mimeType||m.getResponseHeader("content-type"));
if(I)for(R in K)if(K[R]&&K[R].test(I)){
H.unshift(R);
break
}if(H[0]in j)C=H[0];
else{
for(R in j){
if(!H[0]||t.converters[R+" "+H[0]]){
C=R;
break
}G||(G=R)
}C=C||G
}t=j=C?(C!==H[0]&&H.unshift(C),j[C]):void 0
}if(200<=b&&300>b||304===b)if(u.ifModified&&(L=E.getResponseHeader("Last-Modified"),L&&(f.lastModified[e]=L),L=E.getResponseHeader("Etag"),L&&(f.etag[e]=L)),304===b)B="notmodified",s=!0;
else{
var Q;
a:{
s=u;
r=t;
var N,B=s.dataTypes.slice();
j=B[0];
I=
{

};
R=0;
s.dataFilter&&(r=s.dataFilter(r,s.dataType));
if(B[1])for(Q in s.converters)I[Q.toLowerCase()]=s.converters[Q];
for(;
v=B[++R];
)if("*"!==v){
if("*"!==j&&j!==v){
Q=I[j+" "+v]||I["* "+v];
if(!Q)for(N in I)if(L=N.split(" "),L[1]===v&&(Q=I[j+" "+L[0]]||I["* "+L[0]])){
!0===Q?Q=I[N]:!0!==I[N]&&(v=L[0],B.splice(R--,0,v));
break
}if(!0!==Q)if(Q&&s["throws"])r=Q(r);
else try{
r=Q(r)
}catch(P){
Q={
state:"parsererror",error:Q?P:"No conversion from "+j+" to "+v
};
break a
}
}j=v
}Q={
state:"success",data:r
}
}s=Q;
B=s.state;

r=s.data;
v=s.error;
s=!v
}else if(v=B,!B||b)B="error",0>b&&(b=0);
E.status=b;
E.statusText=(d||B)+"";
s?A.resolveWith(x,[r,B,E]):A.rejectWith(x,[E,B,v]);
E.statusCode(J);
J=c;
p&&z.trigger("ajax"+(s?"Success":"Error"),[E,u,s?r:v]);
D.fireWith(x,[E,B]);
p&&(z.trigger("ajaxComplete",[E,u]),--f.active||f.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var e,l,m,n,q,r,p,t,u=f.ajaxSetup({

},d),x=u.context||u,z=x!==u&&(x.nodeType||x instanceof f)?f(x):f.event,A=f.Deferred(),D=f.Callbacks("once memory"),
J=u.statusCode||{

},I={

},C={

},F=0,G="canceled",E={
readyState:0,setRequestHeader:function(b,c){
if(!F){
var d=b.toLowerCase();
b=C[d]=C[d]||b;
I[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===F?l:null
},getResponseHeader:function(b){
var d;
if(2===F){
if(!m)for(m={

};
d=Hd.exec(l);
)m[d[1].toLowerCase()]=d[2];
d=m[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return F||(u.mimeType=b),this
},abort:function(b){
return b=b||G,n&&n.abort(b),g(0,b),this
}
};
A.promise(E);
E.success=E.done;

E.error=E.fail;
E.complete=D.add;
E.statusCode=function(b){
if(b){
var c;
if(2>F)for(c in b)J[c]=[J[c],b[c]];
else c=b[E.status],E.always(c)
}return this
};
u.url=((b||u.url)+"").replace(Gd,"").replace(Jd,oa[1]+"//");
u.dataTypes=f.trim(u.dataType||"*").toLowerCase().split(ea);
null==u.crossDomain&&(r=oc.exec(u.url.toLowerCase())||!1,u.crossDomain=r&&r.join(":")+(r[3]?"":"http:"===r[1]?80:443)!==oa.join(":")+(oa[3]?"":"http:"===oa[1]?80:443));
u.data&&u.processData&&"string"!=typeof u.data&&(u.data=f.param(u.data,
u.traditional));
wa(Wa,u,d,E);
if(2===F)return E;
p=u.global;
u.type=u.type.toUpperCase();
u.hasContent=!Id.test(u.type);
p&&0===f.active++&&f.event.trigger("ajaxStart");
if(!u.hasContent&&(u.data&&(u.url+=(nc.test(u.url)?"&":"?")+u.data,delete u.data),e=u.url,!1===u.cache)){
r=f.now();
var K=u.url.replace(Ld,"$1_="+r);
u.url=K+(K===u.url?(nc.test(u.url)?"&":"?")+"_="+r:"")
}(u.data&&u.hasContent&&!1!==u.contentType||d.contentType)&&E.setRequestHeader("Content-Type",u.contentType);
u.ifModified&&(e=e||u.url,
f.lastModified[e]&&E.setRequestHeader("If-Modified-Since",f.lastModified[e]),f.etag[e]&&E.setRequestHeader("If-None-Match",f.etag[e]));
E.setRequestHeader("Accept",u.dataTypes[0]&&u.accepts[u.dataTypes[0]]?u.accepts[u.dataTypes[0]]+("*"!==u.dataTypes[0]?", "+rc+";
 q=0.01":""):u.accepts["*"]);
for(t in u.headers)E.setRequestHeader(t,u.headers[t]);
if(!u.beforeSend||!1!==u.beforeSend.call(x,E,u)&&2!==F){
G="abort";
for(t in{
success:1,error:1,complete:1
})E[t](u[t]);
if(n=wa(qc,u,d,E)){
E.readyState=1;
p&&z.trigger("ajaxSend",
[E,u]);
u.async&&0<u.timeout&&(q=setTimeout(function(){
E.abort("timeout")
},u.timeout));
try{
F=1,n.send(I,g)
}catch(H){
if(2>F)g(-1,H);
else throw H;

}
}else g(-1,"No Transport");
return E
}return E.abort()
},active:0,lastModified:{

},etag:{

}
});
var sc=[],Md=/\?/,Sa=/(=)\?(?=&|$)|\?\?/,Nd=f.now();
f.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var b=sc.pop()||f.expando+"_"+Nd++;
return this[b]=!0,b
}
});
f.ajaxPrefilter("json jsonp",function(d,g,e){
var l,m,n,q=d.data,r=d.url,p=!1!==d.jsonp,t=p&&Sa.test(r),
x=p&&!t&&"string"==typeof q&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Sa.test(q);
if("jsonp"===d.dataTypes[0]||t||x)return l=d.jsonpCallback=f.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,m=b[l],t?d.url=r.replace(Sa,"$1"+l):x?d.data=q.replace(Sa,"$1"+l):p&&(d.url+=(Md.test(r)?"&":"?")+d.jsonp+"="+l),d.converters["script json"]=function(){
return n||f.error(l+" was not called"),n[0]
},d.dataTypes[0]="json",b[l]=function(){
n=arguments
},e.always(function(){
b[l]=
m;
d[l]&&(d.jsonpCallback=g.jsonpCallback,sc.push(l));
n&&f.isFunction(m)&&m(n[0]);
n=m=c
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
var d,g=
A.head||A.getElementsByTagName("head")[0]||A.documentElement;
return{
send:function(f,e){
d=A.createElement("script");
d.async="async";
b.scriptCharset&&(d.charset=b.scriptCharset);
d.src=b.url;
d.onload=d.onreadystatechange=function(b,f){
if(f||!d.readyState||/loaded|complete/.test(d.readyState))d.onload=d.onreadystatechange=null,g&&d.parentNode&&g.removeChild(d),d=c,f||e(200,"success")
};
g.insertBefore(d,g.firstChild)
},abort:function(){
d&&d.onload(0,1)
}
}
}
});
var pa,rb=b.ActiveXObject?function(){
for(var b in pa)pa[b](0,
1)
}:!1,Od=0;
f.ajaxSettings.xhr=b.ActiveXObject?function(){
var c;
if(!(c=!this.isLocal&&Bb()))a:{
try{
c=new b.ActiveXObject("Microsoft.XMLHTTP");
break a
}catch(d){

}c=void 0
}return c
}:Bb;
var sb=f.ajaxSettings.xhr();
f.extend(f.support,{
ajax:!!sb,cors:!!sb&&"withCredentials"in sb
});
f.support.ajax&&f.ajaxTransport(function(d){
if(!d.crossDomain||f.support.cors){
var g;
return{
send:function(e,l){
var m,n,q=d.xhr();
d.username?q.open(d.type,d.url,d.async,d.username,d.password):q.open(d.type,d.url,d.async);
if(d.xhrFields)for(n in d.xhrFields)q[n]=
d.xhrFields[n];
d.mimeType&&q.overrideMimeType&&q.overrideMimeType(d.mimeType);
!d.crossDomain&&!e["X-Requested-With"]&&(e["X-Requested-With"]="XMLHttpRequest");
try{
for(n in e)q.setRequestHeader(n,e[n])
}catch(r){

}q.send(d.hasContent&&d.data||null);
g=function(b,e){
var n,r,p,t,v;
try{
if(g&&(e||4===q.readyState))if(g=c,m&&(q.onreadystatechange=f.noop,rb&&delete pa[m]),e)4!==q.readyState&&q.abort();
else{
n=q.status;
p=q.getAllResponseHeaders();
t={

};
(v=q.responseXML)&&v.documentElement&&(t.xml=v);
try{
t.text=
q.responseText
}catch(x){

}try{
r=q.statusText
}catch(z){
r=""
}!n&&d.isLocal&&!d.crossDomain?n=t.text?200:404:1223===n&&(n=204)
}
}catch(L){
e||l(-1,L)
}t&&l(n,r,t,p)
};
d.async?4===q.readyState?setTimeout(g,0):(m=++Od,rb&&(pa||(pa={

},f(b).unload(rb)),pa[m]=g),q.onreadystatechange=g):g()
},abort:function(){
g&&g(0,1)
}
}
}
});
var xa,Ta,Pd=/^(?:toggle|show|hide)$/,Qd=RegExp("^(?:([-+])=|)("+Ba+")([a-z%]*)$","i"),Rd=/queueHooks$/,ya=[function(b,c,d){
var g,e,l,m,n,q,r=this,p=b.style,t={

},x=[],z=b.nodeType&&J(b);
d.queue||
(n=f._queueHooks(b,"fx"),null==n.unqueued&&(n.unqueued=0,q=n.empty.fire,n.empty.fire=function(){
n.unqueued||q()
}),n.unqueued++,r.always(function(){
r.always(function(){
n.unqueued--;
f.queue(b,"fx").length||n.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[p.overflow,p.overflowX,p.overflowY],"inline"===f.css(b,"display")&&"none"===f.css(b,"float")&&(!f.support.inlineBlockNeedsLayout||"inline"===wb(b.nodeName)?p.display="inline-block":p.zoom=1));
d.overflow&&(p.overflow="hidden",
f.support.shrinkWrapBlocks||r.done(function(){
p.overflow=d.overflow[0];
p.overflowX=d.overflow[1];
p.overflowY=d.overflow[2]
}));
for(g in c)e=c[g],Pd.exec(e)&&(delete c[g],e!==(z?"hide":"show")&&x.push(g));
if(e=x.length){
l=f._data(b,"fxshow")||f._data(b,"fxshow",{

});
z?f(b).show():r.done(function(){
f(b).hide()
});
r.done(function(){
var c;
f.removeData(b,"fxshow",!0);
for(c in t)f.style(b,c,t[c])
});
for(g=0;
g<e;
g++)c=x[g],m=r.createTween(c,z?l[c]:0),t[c]=l[c]||f.style(b,c),c in l||(l[c]=m.start,z&&(m.end=m.start,
m.start="width"===c||"height"===c?1:0))
}
}],qa={
"*":[function(b,c){
var d,g,e=this.createTween(b,c),l=Qd.exec(c),m=e.cur(),n=+m||0,q=1,r=20;
if(l){
d=+l[2];
g=l[3]||(f.cssNumber[b]?"":"px");
if("px"!==g&&n){
n=f.css(e.elem,b,!0)||d||1;
do q=q||".5",n/=q,f.style(e.elem,b,n+g);
while(q!==(q=e.cur()/m)&&1!==q&&--r)
}e.unit=g;
e.start=n;
e.end=l[1]?n+(l[1]+1)*d:d
}return e
}]
};
f.Animation=f.extend(Db,{
tweener:function(b,c){
f.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,g=0,e=b.length;
g<e;
g++)d=b[g],qa[d]=qa[d]||
[],qa[d].unshift(c)
},prefilter:function(b,c){
c?ya.unshift(b):ya.push(b)
}
});
f.Tween=P;
P.prototype={
constructor:P,init:function(b,c,d,g,e,l){
this.elem=b;
this.prop=d;
this.easing=e||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=g;
this.unit=l||(f.cssNumber[d]?"":"px")
},cur:function(){
var b=P.propHooks[this.prop];
return b&&b.get?b.get(this):P.propHooks._default.get(this)
},run:function(b){
var c,d=P.propHooks[this.prop];
return this.options.duration?this.pos=c=f.easing[this.easing](b,this.options.duration*
b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),d&&d.set?d.set(this):P.propHooks._default.set(this),this
}
};
P.prototype.init.prototype=P.prototype;
P.propHooks={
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
P.propHooks.scrollTop=P.propHooks.scrollLeft={
set:function(b){
b.elem.nodeType&&b.elem.parentNode&&(b.elem[b.prop]=b.now)
}
};
f.each(["toggle","show","hide"],function(b,c){
var d=f.fn[c];
f.fn[c]=function(g,e,l){
return null==g||"boolean"==typeof g||!b&&f.isFunction(g)&&f.isFunction(e)?d.apply(this,arguments):this.animate(za(c,!0),g,e,l)
}
});
f.fn.extend({
fadeTo:function(b,c,d,g){
return this.filter(J).css("opacity",
0).show().end().animate({
opacity:c
},b,d,g)
},animate:function(b,c,d,g){
var e=f.isEmptyObject(b),l=f.speed(c,d,g);
c=function(){
var c=Db(this,f.extend({

},b),l);
e&&c.stop(!0)
};
return e||!1===l.queue?this.each(c):this.queue(l.queue,c)
},stop:function(b,d,g){
var e=function(b){
var c=b.stop;
delete b.stop;
c(g)
};
return"string"!=typeof b&&(g=d,d=b,b=c),d&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,d=null!=b&&b+"queueHooks",l=f.timers,j=f._data(this);
if(d)j[d]&&j[d].stop&&e(j[d]);
else for(d in j)j[d]&&
j[d].stop&&Rd.test(d)&&e(j[d]);
for(d=l.length;
d--;
)l[d].elem===this&&(null==b||l[d].queue===b)&&(l[d].anim.stop(g),c=!1,l.splice(d,1));
(c||!g)&&f.dequeue(this,b)
})
}
});
f.each({
slideDown:za("show"),slideUp:za("hide"),slideToggle:za("toggle"),fadeIn:{
opacity:"show"
},fadeOut:{
opacity:"hide"
},fadeToggle:{
opacity:"toggle"
}
},function(b,c){
f.fn[b]=function(b,d,g){
return this.animate(c,b,d,g)
}
});
f.speed=function(b,c,d){
var g=b&&"object"==typeof b?f.extend({

},b):{
complete:d||!d&&c||f.isFunction(b)&&b,duration:b,
easing:d&&c||c&&!f.isFunction(c)&&c
};
g.duration=f.fx.off?0:"number"==typeof g.duration?g.duration:g.duration in f.fx.speeds?f.fx.speeds[g.duration]:f.fx.speeds._default;
if(null==g.queue||!0===g.queue)g.queue="fx";
return g.old=g.complete,g.complete=function(){
f.isFunction(g.old)&&g.old.call(this);
g.queue&&f.dequeue(this,g.queue)
},g
};
f.easing={
linear:function(b){
return b
},swing:function(b){
return 0.5-Math.cos(b*Math.PI)/2
}
};
f.timers=[];
f.fx=P.prototype.init;
f.fx.tick=function(){
for(var b,c=f.timers,
d=0;
d<c.length;
d++)b=c[d],!b()&&c[d]===b&&c.splice(d--,1);
c.length||f.fx.stop()
};
f.fx.timer=function(b){
b()&&f.timers.push(b)&&!Ta&&(Ta=setInterval(f.fx.tick,f.fx.interval))
};
f.fx.interval=13;
f.fx.stop=function(){
clearInterval(Ta);
Ta=null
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
var tc=/^(?:body|html)$/i;
f.fn.offset=function(b){
if(arguments.length)return b===
c?this:this.each(function(c){
f.offset.setOffset(this,b,c)
});
var d,g,e,l,m,n,q,r={
top:0,left:0
},p=this[0],t=p&&p.ownerDocument;
if(t)return(g=t.body)===p?f.offset.bodyOffset(p):(d=t.documentElement,f.contains(d,p)?("undefined"!=typeof p.getBoundingClientRect&&(r=p.getBoundingClientRect()),e=Eb(t),l=d.clientTop||g.clientTop||0,m=d.clientLeft||g.clientLeft||0,n=e.pageYOffset||d.scrollTop,q=e.pageXOffset||d.scrollLeft,{
top:r.top+n-l,left:r.left+q-m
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
var g=f.css(b,"position");
"static"===g&&(b.style.position="relative");
var e=f(b),l=e.offset(),m=f.css(b,"top"),n=f.css(b,"left"),q={

},r={

},p,t;
("absolute"===g||"fixed"===g)&&-1<f.inArray("auto",[m,n])?(r=e.position(),p=r.top,t=r.left):(p=parseFloat(m)||0,t=parseFloat(n)||0);
f.isFunction(c)&&(c=c.call(b,d,l));
null!=
c.top&&(q.top=c.top-l.top+p);
null!=c.left&&(q.left=c.left-l.left+t);
"using"in c?c.using.call(b,q):e.css(q)
}
};
f.fn.extend({
position:function(){
if(this[0]){
var b=this[0],c=this.offsetParent(),d=this.offset(),g=tc.test(c[0].nodeName)?{
top:0,left:0
}:c.offset();
return d.top-=parseFloat(f.css(b,"marginTop"))||0,d.left-=parseFloat(f.css(b,"marginLeft"))||0,g.top+=parseFloat(f.css(c[0],"borderTopWidth"))||0,g.left+=parseFloat(f.css(c[0],"borderLeftWidth"))||0,{
top:d.top-g.top,left:d.left-g.left
}
}
},offsetParent:function(){
return this.map(function(){
for(var b=
this.offsetParent||A.body;
b&&!tc.test(b.nodeName)&&"static"===f.css(b,"position");
)b=b.offsetParent;
return b||A.body
})
}
});
f.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,d){
var g=/Y/.test(d);
f.fn[b]=function(e){
return f.access(this,function(b,e,l){
var m=Eb(b);
if(l===c)return m?d in m?m[d]:m.document.documentElement[e]:b[e];
m?m.scrollTo(g?f(m).scrollLeft():l,g?l:f(m).scrollTop()):b[e]=l
},b,e,arguments.length,null)
}
});
f.each({
Height:"height",Width:"width"
},function(b,d){
f.each({
padding:"inner"+
b,content:d,"":"outer"+b
},function(g,e){
f.fn[e]=function(e,l){
var m=arguments.length&&(g||"boolean"!=typeof e),n=g||(!0===e||!0===l?"margin":"border");
return f.access(this,function(d,g,e){
var l;
return f.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(l=d.documentElement,Math.max(d.body["scroll"+b],l["scroll"+b],d.body["offset"+b],l["offset"+b],l["client"+b])):e===c?f.css(d,g,e,n):f.style(d,g,e,n)
},d,m?e:c,m,null)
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
var l=document.createElement("object");

l.id="jukebox-flashstream-"+this.id;
l.setAttribute("type","application/x-shockwave-flash");
l.setAttribute("classid","clsid:d27cdb6e-ae6d-11cf-96b8-444553540000");
l.setAttribute("width","0");
l.setAttribute("height","0");
g.movie=d+"?x="+(Date.now?Date.now():+new Date);
g.flashvars=b.join("&amp;
");
for(e in g)b=document.createElement("param"),b.setAttribute("name",e),b.setAttribute("value",g[e]),l.appendChild(b);
c.outerHTML=l.outerHTML;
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
d,e,g=0,l=c.length;
g<l;
g++)if(e=c[g].e,c[g].m.length&&"object"===typeof c[g].m)for(var m=0,p=c[g].m.length;
m<p;
m++)if(d=c[g].m[m],""!==b.canPlayType(d)){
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
}catch(n){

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
function b(b,g,l,m){
try{
var p=window.XDomainRequest?new XDomainRequest:new XMLHttpRequest,n;
switch(b){
case "single-metric-write":n=c+"/metric/write/"+d+"/"+g+"/"+l;
break;
case "single-metric-read":n=c+"/metric/read/single/"+d+"/"+g;
break;
case "multi-metric-write":n=c+"/metric/write";
break;
case "multi-metric-read":n=c+"/metric/read/multi/"+d+"?"+g;
break;
case "leaderboard-read":n=c+"/leaderboard/read/"+d+"?"+g;
break;
case "leaderboard-write":break;
default:console.log("no mode found")
}p.onerror=
function(){
console.log(p.responseText)
};
p.onload=function(){
var b=JSON.parse(p.responseText);
m?(console.log("passing to callback ..."),m(b)):console.log(b)
};
window.XDomainRequest?p.open("GET",n):p.open("GET",n,!0);
p.send()
}catch(r){
console.log(r)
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
}catch(l){
console.log(l)
}
},Read:function(c,d,l){
var m="";
for(i=0;
i<c.length;
i++)m+="metric_name=",m+=c[i],i!=c.length-1&&(m+="&");
m+=l?"&rank_ascending=yes":"&rank_ascending=no";
console.log(m);
b("multi-metric-read",m,0,d)
}
};
MarketJS.Player={

};
MarketJS.Player.Read={
Leaderboard:function(b,g,l){
b=c+"/read/player/game/leaderboard/"+b+"/"+g+
"/"+d;
g={

};
try{
$.get(b,g,l,"json")
}catch(m){
console.log(m)
}
}
};
MarketJS.Login={
Basic:function(b,g){
var l={

};
l.game_key=d;
l.login_method="basic";
for(var m in b)l[m]=b[m];
console.log("login payload:",l);
try{
$.post(c+"/login",l,g)
}catch(p){
console.log(p)
}
}
};
MarketJS.Leaderboard={
Write:function(b,g,l,m){
var p={

};
p.game_key=d;
p.player_key=b;
p.metric_name=g;
p.metric_value=l;
p.cumulative=m?"true":"false";
try{
$.post(c+"/write/leaderboard",p,function(b){
console.log("Response: "+b)
})
}catch(n){
console.log(n)
}
},
Read:function(c,d,l,m){
c="metric_name="+c+(d?"&rank_ascending=yes":"&rank_ascending=no");
c+="&metric_count=";
c+=l;
b("leaderboard-read",c,0,m)
}
};
MarketJS.Platform={
Read:function(){
var b=/iPhone/i.test(navigator.userAgent),c=/iPad/i.test(navigator.userAgent),d=/android/i.test(navigator.userAgent),m=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(navigator.userAgent);
return b?"iPhone":c?"iPad":d?"Android":m?"WebView":"Web"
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
var c=p[b];
return"string"===typeof c?c:"\\u"+("0000"+b.charCodeAt(0).toString(16)).slice(-4)
})+'"':'"'+b+'"'
}function d(b,g){
var e,p,z,I,J=l,F,D=g[b];
D&&"object"===typeof D&&"function"===typeof D.toJSON&&(D=D.toJSON(b));
"function"===typeof n&&(D=n.call(g,b,D));
switch(typeof D){
case "string":return c(D);
case "number":return isFinite(D)?String(D):"null";
case "boolean":case "null":return String(D);

case "object":if(!D)return"null";
l+=m;
F=[];
if("[object Array]"===Object.prototype.toString.apply(D)){
I=D.length;
for(e=0;
e<I;
e+=1)F[e]=d(e,D)||"null";
z=0===F.length?"[]":l?"[\n"+l+F.join(",\n"+l)+"\n"+J+"]":"["+F.join(",")+"]";
l=J;
return z
}if(n&&"object"===typeof n){
I=n.length;
for(e=0;
e<I;
e+=1)p=n[e],"string"===typeof p&&(z=d(p,D))&&F.push(c(p)+(l?": ":":")+z)
}else for(p in D)Object.hasOwnProperty.call(D,p)&&(z=d(p,D))&&F.push(c(p)+(l?": ":":")+z);
z=0===F.length?"{

}":l?"{
\n"+l+F.join(",\n"+l)+"\n"+
J+"
}":"{
"+F.join(",")+"
}";
l=J;
return z
}
}"function"!==typeof Date.prototype.toJSON&&(Date.prototype.toJSON=function(){
return isFinite(this.valueOf())?this.getUTCFullYear()+"-"+b(this.getUTCMonth()+1)+"-"+b(this.getUTCDate())+"T"+b(this.getUTCHours())+":"+b(this.getUTCMinutes())+":"+b(this.getUTCSeconds())+"Z":null
},String.prototype.toJSON=Number.prototype.toJSON=Boolean.prototype.toJSON=function(){
return this.valueOf()
});
var e=/[\u0000\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,
g=/[\\\"\x00-\x1f\x7f-\x9f\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,l,m,p={
"\b":"\\b","\t":"\\t","\n":"\\n","\f":"\\f","\r":"\\r",'"':'\\"',"\\":"\\\\"
},n;
"function"!==typeof JSON.stringify&&(JSON.stringify=function(b,c,g){
var e;
m=l="";
if("number"===typeof g)for(e=0;
e<g;
e+=1)m+=" ";
else"string"===typeof g&&(m=g);
if((n=c)&&"function"!==typeof c&&("object"!==typeof c||"number"!==typeof c.length))throw Error("JSON.stringify");
return d("",{
"":b
})
});

"function"!==typeof JSON.parse&&(JSON.parse=function(b,c){
function d(b,g){
var e,l,m=b[g];
if(m&&"object"===typeof m)for(e in m)Object.hasOwnProperty.call(m,e)&&(l=d(m,e),void 0!==l?m[e]=l:delete m[e]);
return c.call(b,g,m)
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
var l=g[b];
l||(l=g[b]=[]);
l.push(c);
return c
};
c.removeEventListener=
function(b,c){
var g=this._listeners;
if(g){
var l=g[b];
if(l)for(var m=0,p=l.length;
m<p;
m++)if(l[m]==c){
1==p?delete g[b]:l.splice(m,1);
break
}
}
};
c.removeAllEventListeners=function(b){
b?this._listeners&&delete this._listeners[b]:this._listeners=null
};
c.dispatchEvent=function(b,c){
var g=!1,l=this._listeners;
if(b&&l){
"string"==typeof b&&(b={
type:b
});
b.target=c||this;
l=l[b.type];
if(!l)return g;
for(var l=l.slice(),m=0,p=l.length;
m<p;
m++){
var n=l[m];
n instanceof Function?g=g||n.apply(null,[b]):n.handleEvent&&
(g=g||n.handleEvent(b))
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
if(b.preloadHash[c])for(var d=0,e=b.preloadHash[c].length;
d<e;
d++){
var p=b.preloadHash[c][d],p={
target:this,type:"loadComplete",src:p.src,id:p.id,data:p.data
};
b.preloadHash[c][d]=!0;
b.onLoadComplete&&b.onLoadComplete(p);
b.dispatchEvent(p)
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
for(var d=0,e=c.length;
d<e;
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
function(c,d,e,p){
c=b.registerSound(c,e,p,!1);
return null==c?!1:c
};
b.registerSound=function(d,e,m,p){
if(!b.initializeDefaultPlugins())return!1;
d instanceof Object&&(d=d.src,e=d.id,m=d.data);
var n=b.parsePath(d,"sound",e,m);
if(null==n)return!1;
null!=e&&(b.idHash[e]=n.src);
var r=null;
null!=m&&(isNaN(m.channels)?isNaN(m)||(r=parseInt(m)):r=parseInt(m.channels));
var t=b.activePlugin.register(n.src,r);
null!=t&&(null!=t.numChannels&&(r=t.numChannels),c.create(n.src,r),null==m||!isNaN(m)?m=n.data=r||c.maxPerChannel():
m.channels=n.data.channels=r||c.maxPerChannel(),null!=t.tag?n.tag=t.tag:t.src&&(n.src=t.src),null!=t.completeHandler&&(n.completeHandler=t.completeHandler),n.type=t.type);
!1!=p&&(b.preloadHash[n.src]||(b.preloadHash[n.src]=[]),b.preloadHash[n.src].push({
src:d,id:e,data:m
}),1==b.preloadHash[n.src].length&&b.activePlugin.preload(n.src,t));
return n
};
b.registerManifest=function(b){
for(var c=[],d=0,e=b.length;
d<e;
d++)c[d]=createjs.Sound.registerSound(b[d].src,b[d].id,b[d].data,b[d].preload);
return c
};

b.loadComplete=function(c){
var d=b.parsePath(c,"sound");
c=d?b.getSrcById(d.src):b.getSrcById(c);
return!0==b.preloadHash[c][0]
};
b.parsePath=function(c,d,e,p){
"string"!=typeof c&&(c=c.toString());
c=c.split(b.DELIMITER);
d={
type:d||"sound",id:e,data:p
};
e=b.getCapabilities();
p=0;
for(var n=c.length;
p<n;
p++){
var r=c[p],t=r.match(b.FILE_PATTERN);
if(null==t)return!1;
var q=t[4],t=t[5];
if(e[t]&&-1<b.SUPPORTED_EXTENSIONS.indexOf(t))return d.name=q,d.src=r,d.extension=t,d
}return null
};
b.play=function(c,d,e,p,
n,r,t){
c=b.createInstance(c);
b.playInstance(c,d,e,p,n,r,t)||c.playFailed();
return c
};
b.createInstance=function(d){
if(!b.initializeDefaultPlugins())return b.defaultSoundInstance;
var e=b.parsePath(d,"sound");
d=e?b.getSrcById(e.src):b.getSrcById(d);
var e=d.lastIndexOf("."),m=d.slice(e+1);
-1!=e&&-1<b.SUPPORTED_EXTENSIONS.indexOf(m)?(c.create(d),d=b.activePlugin.create(d)):d=b.defaultSoundInstance;
d.uniqueId=b.lastId++;
return d
};
b.setVolume=function(c){
if(null==Number(c))return!1;
c=Math.max(0,Math.min(1,
c));
b.masterVolume=c;
if(!this.activePlugin||!this.activePlugin.setVolume||!this.activePlugin.setVolume(c))for(var d=this.instances,e=0,p=d.length;
e<p;
e++)d[e].setMasterVolume(c)
};
b.getVolume=function(){
return b.masterVolume
};
b.mute=function(b){
this.masterMute=b;
if(!this.activePlugin||!this.activePlugin.setMute||!this.activePlugin.setMute(b))for(var c=this.instances,d=0,e=c.length;
d<e;
d++)c[d].setMasterMute(b)
};
b.setMute=function(b){
if(null==b||void 0==b)return!1;
this.masterMute=b;
if(!this.activePlugin||
!this.activePlugin.setMute||!this.activePlugin.setMute(b))for(var c=this.instances,d=0,e=c.length;
d<e;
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
b.playInstance=function(c,d,e,p,n,r,t){
d=d||b.defaultInterruptBehavior;
null==e&&(e=0);
null==p&&(p=c.getPosition());
null==n&&(n=0);
null==r&&(r=c.getVolume());
null==t&&(t=c.getPan());
if(0==e){
if(!b.beginPlaying(c,d,p,n,r,t))return!1
}else e=setTimeout(function(){
b.beginPlaying(c,
d,p,n,r,t)
},e),c.delayTimeoutId=e;
this.instances.push(c);
return!0
};
b.beginPlaying=function(b,d,e,p,n,r){
return!c.add(b,d)?!1:!b.beginPlaying(e,p,n,r)?(b=this.instances.indexOf(b),-1<b&&this.instances.splice(b,1),!1):!0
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
var e=c.get(b.src);
return null==e?!1:e.add(b,d)
};
c.remove=function(b){
var d=c.get(b.src);
if(null==d)return!1;
d.remove(b);
return!0
};
c.maxPerChannel=function(){
return e.maxDefault
};
c.get=function(b){
return c.channels[b]
};
var e=c.prototype={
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
for(var d,e,p=0,n=this.max;
p<n;
p++){
d=this.get(p);
if(null==d)return!0;
if(!(c==
b.INTERRUPT_NONE&&d.playState!=b.PLAY_FINISHED))if(0==p)e=d;
else if(d.playState==b.PLAY_FINISHED||d==b.PLAY_INTERRUPTED||d==b.PLAY_FAILED)e=d;
else if(c==b.INTERRUPT_EARLY&&d.getPosition()<e.getPosition()||c==b.INTERRUPT_LATE&&d.getPosition()>e.getPosition())e=d
}return null!=e?(e.interrupt(),this.remove(e),!0):!1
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
for(var d=createjs.Sound.SUPPORTED_EXTENSIONS,l=createjs.Sound.EXTENSION_MAP,m=0,p=d.length;
m<p;
m++){
var n=d[m],r=l[n]||n;
b.capabilities[n]="no"!=c.canPlayType("audio/"+n)&&""!=c.canPlayType("audio/"+n)||"no"!=c.canPlayType("audio/"+r)&&""!=c.canPlayType("audio/"+r)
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
},play:function(b,c,d,m,p,n){
this.cleanUp();
createjs.Sound.playInstance(this,b,c,d,m,p,n)
},beginPlaying:function(b,c,d,m){
if(null!=window.createjs&&this.src){
this.offset=b/1E3;
this.remainingLoops=c;
this.setVolume(d);
this.setPan(m);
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
}function e(b){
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
for(var d=createjs.Sound.SUPPORTED_EXTENSIONS,e=createjs.Sound.EXTENSION_MAP,p=0,n=d.length;
p<n;
p++){
var r=d[p],t=e[r]||r;
b.capabilities[r]="no"!=c.canPlayType("audio/"+r)&&""!=c.canPlayType("audio/"+r)||"no"!=c.canPlayType("audio/"+t)&&""!=c.canPlayType("audio/"+t)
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
for(var d=e.get(b),p=null,n=c||this.defaultNumChannels,r=0;
r<n;
r++)p=this.createTag(b),d.add(p);
return{
tag:p,numChannels:n
}
},createTag:function(b){
var c=document.createElement("audio");
c.autoplay=!1;
c.preload="none";
c.src=b;
return c
},create:function(b){
if(!this.isPreloadStarted(b)){
var d=e.get(b),m=this.createTag(b);
d.add(m);
this.preload(b,{
tag:m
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
e.setInstance(this.src,b);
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
},play:function(b,c,d,e,n,r){
this.cleanUp();
createjs.Sound.playInstance(this,b,c,d,
e,n,r)
},beginPlaying:function(b,c,d){
if(null==window.createjs)return-1;
var p=this.tag=e.getInstance(this.src);
if(null==p)return this.playFailed(),-1;
this.duration=1E3*this.tag.duration;
p.addEventListener(createjs.HTMLAudioPlugin.AUDIO_ENDED,this.endedHandler,!1);
this.offset=b;
this.volume=d;
this.updateVolume();
this.remainingLoops=c;
4!==p.readyState?(p.addEventListener(createjs.HTMLAudioPlugin.AUDIO_READY,this.readyHandler,!1),p.addEventListener(createjs.HTMLAudioPlugin.AUDIO_STALLED,this.stalledHandler,
!1),p.load()):this.handleSoundReady(null);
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
e.tags={

};
e.get=function(b){
var c=e.tags[b];
null==c&&(c=e.tags[b]=new e(b));
return c
};
e.getInstance=function(b){
b=
e.tags[b];
return null==b?null:b.get()
};
e.setInstance=function(b,c){
var d=e.tags[b];
return null==d?null:d.set(c)
};
e.prototype={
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
src:"media/audio/opening/kittyopening.ogg|media/audio/opening/kittyopening.mp3",id:"kittyopening"
},{
src:"media/audio/game/Crrect_answer3.ogg|media/audio/game/Crrect_answer3.mp3",id:"correct-answer"
},{
src:"media/audio/game/calendar_low.ogg|media/audio/game/calendar_low.mp3",id:"tween"
}];
createjs.Sound.registerPlugins([createjs.HTMLAudioPlugin,createjs.WebAudioPlugin]);
createjs.Sound.registerManifest(manifest)
}catch(e$$131){
console.log("soundjs"+e$$131)
}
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
var l=d.requires[g];
ig.modules[l]?ig.modules[l].loaded||(e=!1):
(e=!1,ig._loadScript(l,d.name))
}e&&d.body&&(ig._loadQueue.splice(c,1),d.loaded=!0,d.body(),b=!0,c--)
}if(b)ig._execModules();
else if(!ig.baked&&0==ig._waitForOnload&&0!=ig._loadQueue.length){
b=[];
for(c=0;
c<ig._loadQueue.length;
c++){
e=[];
l=ig._loadQueue[c].requires;
for(g=0;
g<l.length;
g++)d=ig.modules[l[g]],(!d||!d.loaded)&&e.push(l[g]);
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
var l=e++;
g[l]=!0;
var m=function(){
g[l]&&(b.requestAnimationFrame(m,d),c())
};
b.requestAnimationFrame(m,d);
return l
};
b.ig.clearAnimation=function(b){
delete g[b]
}
}else b.ig.setAnimation=function(c){
return b.setInterval(c,1E3/60)
},b.ig.clearAnimation=function(c){
b.clearInterval(c)
};
var l=!1,m=/xyz/.test(function(){
xyz
})?/\bparent\b/:/.*/;
b.ig.Class=function(){

};
var p=function(b){
var c=this.prototype,d={

},e;
for(e in b)"function"==typeof b[e]&&"function"==typeof c[e]&&
m.test(b[e])?(d[e]=c[e],c[e]=function(b,c){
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
if(!l){
if(this.staticInstantiate){
var b=this.staticInstantiate.apply(this,arguments);
if(b)return b
}for(var c in this)"object"==typeof this[c]&&(this[c]=ig.copy(this[c]));
this.init&&this.init.apply(this,arguments)
}return this
}var e=this.prototype;
l=!0;
var g=new this;
l=!1;
for(var x in c)g[x]=
"function"==typeof c[x]&&"function"==typeof e[x]&&m.test(c[x])?function(b,c){
return function(){
var d=this.parent;
this.parent=e[b];
var g=c.apply(this,arguments);
this.parent=d;
return g
}
}(x,c[x]):c[x];
d.prototype=g;
d.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=p;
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
for(var l=g.getContext("2d"),m=l.getImageData(0,0,c,d),p=0;
p<d;
p++)for(var n=0;
n<c;
n++){
var r=4*(Math.floor(p/b)*this.width+Math.floor(n/b)),t=4*(p*c+n);
m.data[t]=e.data[r];
m.data[t+1]=e.data[r+1];
m.data[t+2]=e.data[r+2];
m.data[t+3]=e.data[r+3]
}l.putImageData(m,0,0);
this.data=
g
},draw:function(b,c,d,e,g,l){
if(this.loaded){
var m=ig.system.scale;
g=(g?g:this.width)*m;
l=(l?l:this.height)*m;
ig.system.context.drawImage(this.data,d?d*m:0,e?e*m:0,g,l,ig.system.getDrawPos(b),ig.system.getDrawPos(c),g,l);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,e,g,l,m){
g=g?g:e;
if(this.loaded&&!(e>this.width||g>this.height)){
var p=ig.system.scale,n=Math.floor(e*p),r=Math.floor(g*p),t=l?-1:1,q=m?-1:1;
if(l||m)ig.system.context.save(),ig.system.context.scale(t,q);
ig.system.context.drawImage(this.data,
Math.floor(d*e)%this.width*p,Math.floor(d*e/this.width)*g*p,n,r,ig.system.getDrawPos(b)*t-(l?n:0),ig.system.getDrawPos(c)*q-(m?r:0),n,r);
(l||m)&&ig.system.context.restore();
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
for(var g=this.height+this.lineSpacing,l=0;
l<b.length;
l++)this.draw(b[l],c,d+l*g,e)
}else{
if(e==ig.Font.ALIGN.RIGHT||e==ig.Font.ALIGN.CENTER)l=this._widthForLine(b),c-=e==ig.Font.ALIGN.CENTER?l/2:l;
1!==this.alpha&&(ig.system.context.globalAlpha=this.alpha);
for(l=0;
l<b.length;
l++)e=b.charCodeAt(l),
c+=this._drawChar(e-this.firstChar,c,d);
1!==this.alpha&&(ig.system.context.globalAlpha=1);
ig.Image.drawCount+=b.length
}
},_drawChar:function(b,c,d){
if(!this.loaded||0>b||b>=this.indices.length)return 0;
var e=ig.system.scale,g=this.widthMap[b]*e,l=(this.height-2)*e;
ig.system.context.drawImage(this.data,this.indices[b]*e,0,g,l,ig.system.getDrawPos(c),ig.system.getDrawPos(d),g,l);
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
var l=4*g+3;
0!=c.data[l]?e++:0==c.data[l]&&e&&(this.widthMap.push(e),this.indices.push(g-e),d++,e=0)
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
}var l=new Audio(e);
d&&(l.addEventListener("canplaythrough",function p(c){
l.removeEventListener("canplaythrough",p,!1);
d(b,!0,c)
},!1),l.addEventListener("error",function(c){
d(b,!0,c)
},!1));
l.preload="auto";
l.load();
this.clips[b]=[l];
if(c)for(c=1;
c<ig.Sound.channels;
c++)g=new Audio(e),g.load(),this.clips[b].push(g);
return l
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
ig.main=function(b,c,d,e,g,l,m){
ig.system=new ig.System(b,d,e,g,l||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
(new (m||ig.Loader)(c,ig.resources)).load()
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
for(var l in this.tiledef)l|0>this.lastSlope&&(this.lastSlope=l|0)
},trace:function(b,c,g,l,m,p){
var n={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},r=Math.ceil(Math.max(Math.abs(g),Math.abs(l))/this.tilesize);
if(1<r)for(var t=g/r,q=l/r,x=0;
x<r&&(t||q)&&!(this._traceStep(n,
b,c,t,q,m,p,g,l,x),b=n.pos.x,c=n.pos.y,n.collision.x&&(g=t=0),n.collision.y&&(l=q=0),n.collision.slope);
x++);
else this._traceStep(n,b,c,g,l,m,p,g,l,0);
return n
},_traceStep:function(b,c,g,l,m,p,n,r,t,q){
b.pos.x+=l;
b.pos.y+=m;
var x=0;
if(l){
var z=0<l?p:0,I=0>l?this.tilesize:0,x=Math.max(Math.floor(g/this.tilesize),0),J=Math.min(Math.ceil((g+n)/this.tilesize),this.height);
l=Math.floor((b.pos.x+z)/this.tilesize);
var F=Math.floor((c+z)/this.tilesize);
if(0<q||l==F||0>F||F>=this.width)F=-1;
if(0<=l&&l<this.width)for(var D=
x;
D<J&&!(-1!=F&&(x=this.data[D][F],1<x&&x<=this.lastSlope&&this._checkTileDef(b,x,c,g,r,t,p,n,F,D)));
D++)if(x=this.data[D][l],1==x||x>this.lastSlope||1<x&&this._checkTileDef(b,x,c,g,r,t,p,n,l,D)){
if(1<x&&x<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=x;
c=b.pos.x=l*this.tilesize-z+I;
r=0;
break
}
}if(m){
z=0<m?n:0;
m=0>m?this.tilesize:0;
x=Math.max(Math.floor(b.pos.x/this.tilesize),0);
I=Math.min(Math.ceil((b.pos.x+p)/this.tilesize),this.width);
D=Math.floor((b.pos.y+z)/this.tilesize);

J=Math.floor((g+z)/this.tilesize);
if(0<q||D==J||0>J||J>=this.height)J=-1;
if(0<=D&&D<this.height)for(l=x;
l<I&&!(-1!=J&&(x=this.data[J][l],1<x&&x<=this.lastSlope&&this._checkTileDef(b,x,c,g,r,t,p,n,l,J)));
l++)if(x=this.data[D][l],1==x||x>this.lastSlope||1<x&&this._checkTileDef(b,x,c,g,r,t,p,n,l,D)){
if(1<x&&x<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=x;
b.pos.y=D*this.tilesize-z+m;
break
}
}
},_checkTileDef:function(b,c,g,l,m,p,n,r,t,q){
var x=this.tiledef[c];
if(!x)return!1;
c=(x[2]-
x[0])*this.tilesize;
var z=(x[3]-x[1])*this.tilesize,I=x[4];
n=g+m+(0>z?n:0)-(t+x[0])*this.tilesize;
r=l+p+(0<c?r:0)-(q+x[1])*this.tilesize;
if(0<c*r-z*n){
if(0>m*-z+p*c)return I;
t=Math.sqrt(c*c+z*z);
q=z/t;
t=-c/t;
var J=n*q+r*t,x=q*J,J=t*J;
if(x*x+J*J>=m*m+p*p)return I||0.5>c*(r-p)-z*(n-m);
b.pos.x=g+m-x;
b.pos.y=l+p-J;
b.collision.slope={
x:c,y:z,nx:q,ny:t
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
trace:function(b,c,g,l){
return{
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b+g,y:c+l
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
for(var l=0;
l<d;
l++)this.preRenderedChunks[g][l]=this.preRenderChunk(l,g,l==d-1?b-l*this.chunkSize:this.chunkSize,g==e-1?c-g*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,
c,d,e){
var g=d/this.tilesize/ig.system.scale+1,l=e/this.tilesize/ig.system.scale+1,m=b*this.chunkSize/ig.system.scale%this.tilesize,p=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var n=ig.$new("canvas");
n.width=d;
n.height=e;
d=ig.system.context;
ig.system.context=n.getContext("2d");
for(e=0;
e<g;
e++)for(var r=0;
r<l;
r++)if(e+b<this.width&&r+c<this.height){
var t=this.data[r+c][e+b];

t&&this.tiles.drawTile(e*this.tilesize-m,r*this.tilesize-p,t-1,this.tilesize)
}ig.system.context=d;
return n
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
this.repeat&&(b%=this.width*this.tilesize*ig.system.scale,c%=this.height*this.tilesize*ig.system.scale);
var d=Math.max(Math.floor(b/
this.chunkSize),0),e=Math.max(Math.floor(c/this.chunkSize),0),g=Math.ceil((b+ig.system.realWidth)/this.chunkSize),l=Math.ceil((c+ig.system.realHeight)/this.chunkSize),m=this.preRenderedChunks[0].length,p=this.preRenderedChunks.length;
this.repeat||(g=Math.min(g,m),l=Math.min(l,p));
for(var n=0;
e<l;
e++){
for(var r=0,t=d;
t<g;
t++){
var q=this.preRenderedChunks[e%p][t%m],x=-b+t*this.chunkSize-r,z=-c+e*this.chunkSize-n;
ig.system.context.drawImage(q,x,z);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle=
"#f0f",ig.system.context.strokeRect(x,z,this.chunkSize,this.chunkSize));
this.repeat&&q.width<this.chunkSize&&x+q.width<ig.system.realWidth&&(r=this.chunkSize-q.width,g++)
}this.repeat&&q.height<this.chunkSize&&z+q.height<ig.system.realHeight&&(n=this.chunkSize-q.height,l++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),e=(this.scroll.y/this.tilesize).toInt(),g=this.scroll.x%this.tilesize,l=this.scroll.y%this.tilesize,m=-g-this.tilesize,g=ig.system.width+this.tilesize-
g,p=ig.system.height+this.tilesize-l,n=-1,l=-l-this.tilesize;
l<p;
n++,l+=this.tilesize){
var r=n+e;
if(r>=this.height||0>r){
if(!this.repeat)continue;
r=0<r?r%this.height:(r+1)%this.height+this.height-1
}for(var t=-1,q=m;
q<g;
t++,q+=this.tilesize){
b=t+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=0<b?b%this.width:(b+1)%this.width+this.width-1
}if(b=this.data[r][b])(c=this.anims[b-1])?c.draw(q,l):this.tiles.drawTile(q,l,b-1,this.tilesize)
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

},g=Math.floor(d.pos.y/this.cellSize),l=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,m=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,p=Math.floor(d.pos.x/this.cellSize);
p<l;
p++)for(var n=g;
n<m;
n++)if(b[p])if(b[p][n]){
for(var r=b[p][n],t=0;
t<r.length;
t++)d.touches(r[t])&&!e[r[t].id]&&(e[r[t].id]=!0,ig.Entity.checkPair(d,r[t]));
r.push(d)
}else b[p][n]=[d];
else b[p]={

},b[p][n]=[d]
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
l=g.getContext("2d"),m=c.tiles.width*e,p=c.tiles.height*e,n=m/c.tilesize;
l.drawImage(c.tiles.data,0,0,m,p,0,0,n,p/c.tilesize);
l=ig.$new("canvas");
l.width=c.width*e;
l.height=c.height*e;
var r=l.getContext("2d");
ig.game.clearColor&&(r.fillStyle=ig.game.clearColor,r.fillRect(0,0,m,p));
for(p=m=0;
p<c.width;
p++)for(var t=0;
t<c.height;
t++)(m=c.data[t][p])&&r.drawImage(g,Math.floor((m-1)*e%n),Math.floor((m-1)*e/n)*e,e,e,p*e,t*e,e,e);
g=ig.$new("div");
g.className="ig_debug_map_container";
g.style.width=c.width*
e+"px";
g.style.height=c.height*e+"px";
n=ig.$new("div");
n.className="ig_debug_map_screen";
n.style.width=ig.system.width/c.tilesize*e-2+"px";
n.style.height=ig.system.height/c.tilesize*e-2+"px";
this.mapScreens[d]=n;
g.appendChild(l);
g.appendChild(n);
b.container.appendChild(g)
},afterRun:function(){
for(var b=ig.system.scale,c=0;
c<this.maps.length;
c++){
var d=this.maps[c],e=this.mapScreens[c];
if(d&&e){
var g=d.scroll.x/d.tilesize,l=d.scroll.y/d.tilesize;
d.repeat&&(g%=d.width,l%=d.height);
e.style.left=g*b+
"px";
e.style.top=l*b+"px"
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
var l=ig.$new("span");
l.className="ig_debug_legend";
l.appendChild(e);
l.appendChild(document.createTextNode(c+" ("));
l.appendChild(g);
l.appendChild(document.createTextNode("ms)"));
this.container.appendChild(l);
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
splash:new ig.Image("media/graphics/splash/memory-flex-splash.jpg"),brainGrey:new ig.Image("media/graphics/splash/brain_grey.png"),brainYellow:new ig.Image("media/graphics/splash/brain_yellow.png"),init:function(b,c){
this.parent(b,c);
ig.ua.mobile&&_SETTINGS.Ad.Mobile.Preroll.Enabled&&MobileAdInGamePreroll.Initialize()
},end:function(){
this.parent();
var b=0<=document.URL.indexOf("localhost")?
500:3E3;
window.setTimeout("ig.system.setGame(MyGame)",b)
},setupCustomAnimation:function(){
this.customAnim=new ig.Animation(this.customAnim,0.05,[0,1,2,3,4,5]);
this.customAnim.currentFrame=0;
ig.loadingScreen=this;
ig.loadingScreen.animationTimer=window.setInterval("ig.loadingScreen.animate()",100)
},animate:function(){
this.customAnim.currentFrame<this.customAnim.sequence.length?this.customAnim.currentFrame++:this.customAnim.currentFrame=0;
this.customAnim.gotoFrame(this.customAnim.currentFrame)
},draw:function(){
this._drawStatus+=
(this.status-this._drawStatus)/5;
ig.system.context.fillStyle="#000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
this.splash.draw(0,0);
this.brainGrey.draw(147,344);
if(0!=this.brainGrey.width){
var b=this.brainYellow.height*this._drawStatus;
0>b&&(b=0.1);
ig.system.context.drawImage(this.brainYellow.data,0,this.brainYellow.height-b,this.brainYellow.width,b,147,344+(this.brainYellow.height-b),this.brainYellow.width,b)
}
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

},l={

},m={

},p=0,n=!1,r=!1,t=!1;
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
t=b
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
p=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
r=!0;
n=new ig.Timer;
for(var d in c)this.initEnd(d,c,l);
for(d in l)this.initStart(d,l,b,g),this.initDelta(d,m,b,l)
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
if(!r)return!1;
if(this.delay){
if(n.delta()<this.delay)return;
this.delay=0;
n.reset()
}if(this.paused||this.complete)return!1;
var c=(n.delta()+p)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in m)this.propUpdate(property,b,g,m,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
t&&t.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in g)this.propSet(property,g,b);
p=0;
n.reset();
-1!=this.loopNum&&this.loopNum--
}else if(this.loop==ig.Tween.Loop.Reverse){
c={

};
d={

};
ig.merge(c,l);
ig.merge(d,g);
ig.merge(g,c);
ig.merge(l,d);
for(property in l)this.initDelta(property,m,b,l);
p=0;
n.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
p+=n.delta()
};
this.resume=function(){
this.paused=
!1;
n.reset()
};
this.stop=function(b){
b&&(this.loop=this.complete=this.paused=!1,p+=d,this.update());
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
resources:["media/audio/game/bgm-mobile.mp3"],autoplay:"music",spritemap:{
music:{
start:0,end:29,loop:!0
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
this.game.spawnEntity(EntityPointerSelector,50,50);
return!0
},loadLevelWithoutEntities:function(b){
this.currentLevel=b;
this.game.loadLevelWithoutEntities(this.levels[b]);
return!0
},
append:function(b){
newLevels=[];
return"object"===typeof b?(b.constructor===[].constructor?newLevels=b:newLevels[0]=b,this.levels=this.levels.concat(newLevels),!0):!1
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
},
lastLevel:function(){
return this.loadLevel(this.levels.length-1)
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
},scaleAnim:{
x:{
animOn:!1,initScale:1,currentScale:1,finalScale:1,step:0,timer:null
},y:{
animOn:!1,initScale:1,currentScale:1,finalScale:1,step:0,timer:null
}
},init:function(b,c,d){
this.parent(b,c,d);
this._offset.x=this.offset.x;
this._offset.y=this.offset.y;
this._size.x=this.size.x;
this._size.y=this.size.y;
this.setScale(this.scale.x,this.scale.y)
},
draw:function(){
var b=ig.system.context;
b.save();
b.translate(ig.system.getDrawPos(this.pos.x.round()-this.offset.x-ig.game.screen.x),ig.system.getDrawPos(this.pos.y.round()-this.offset.y-ig.game.screen.y));
b.scale(this._scale.x,this._scale.y);
null!=this.currentAnim&&this.currentAnim.draw(0,0);
b.restore()
},setScale:function(b,c){
var d=this.size.x,e=this.size.y;
this.scale.x=b||this.scale.x;
this.scale.y=c||this.scale.y;
this._scale.x=this.scale.x/ig.system.scale;
this._scale.y=this.scale.y/ig.system.scale;

this.offset.x=this._offset.x*this._scale.x;
this.offset.y=this._offset.y*this._scale.y;
this.size.x=this._size.x*this._scale.x;
this.size.y=this._size.y*this._scale.y;
this.pos.x+=(d-this.size.x)/2;
this.pos.y+=(e-this.size.y)/2
},setScaleAnim:function(b){
b&&(b.x&&(this.scaleAnim.x.animOn=b.x.animOn,this.scaleAnim.x.initScale=b.x.initScale,this.scaleAnim.x.currentScale=b.x.initScale,this.scaleAnim.x.finalScale=b.x.finalScale,this.scaleAnim.x.step=(this.scaleAnim.x.finalScale-this.scaleAnim.x.initScale)/
b.x.duration/60,this.scaleAnim.x.timer=new ig.Timer(b.x.duration)),b.y&&(this.scaleAnim.y.animOn=b.y.animOn,this.scaleAnim.y.initScale=b.y.initScale,this.scaleAnim.y.currentScale=b.y.initScale,this.scaleAnim.y.finalScale=b.y.finalScale,this.scaleAnim.y.step=(this.scaleAnim.y.finalScale-this.scaleAnim.y.initScale)/b.y.duration/60,this.scaleAnim.y.timer=new ig.Timer(b.y.duration)))
},update:function(){
if(this.scaleAnim.x.animOn||this.scaleAnim.y.animOn){
for(var b in this.scaleAnim){
var c=this.scaleAnim[b];

c.animOn?(c.currentScale+=c.step,c.timer&&0<c.timer.delta()&&(c.currentScale=c.finalScale,c.animOn=!1)):this.scaleAnim[b].currentScale="x"==b?this.scale.x:this.scale.y
}this.setScale(this.scaleAnim.x.currentScale,this.scaleAnim.y.currentScale)
}this.parent()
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
var l=window.innerHeight/mobileHeight,m=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*m);
$("#"+g.id).css("top",this.pos.y*l);
$("#"+g.id).css("width",this.size.x*m);
$("#"+g.id).css("height",this.size.y*l)
}else l=w/2-destW/2,m=h/2-destH/2,console.log(l,m),$("#"+g.id).css("left",l+this.pos.x*multiplier),$("#"+g.id).css("top",m+this.pos.y*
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
var l=window.innerHeight/mobileHeight,m=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*m);
$("#"+
g.id).css("top",this.pos.y*l);
$("#"+g.id).css("width",this.size.x*m);
$("#"+g.id).css("height",this.size.y*l)
}else l=w/2-destW/2,m=h/2-destH/2,console.log(l,m),$("#"+g.id).css("left",l+this.pos.x*multiplier),$("#"+g.id).css("top",m+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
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

ig.module("game.entities.titletext").requires("impact.entity").defines(function(){
EntityTitletext=ig.Entity.extend({
size:{
x:321,y:153
},titleTextImg:new ig.AnimationSheet("media/graphics/misc/titletext.png",321,153),init:function(b,c,d){
this.parent(b,c,d);
this.anims.idle=new ig.Animation(this.titleTextImg,0,[0],!0);
this.currentAnim=this.anims.idle;
ig.global.wm||this.setScaleAnim({
x:{
animOn:!0,initScale:0,finalScale:1,duration:0.4
},y:{
animOn:!0,initScale:0,finalScale:1,duration:0.4
}
})
},update:function(){
this.parent()
},
draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.button-generic").requires("impact.entity").defines(function(){
EntityButtonGeneric=ig.Entity.extend({
size:{
x:20,y:20
},_size:{

},buttonTxt:"",buttonCallback:null,buttonImgPath:null,bgAlpha:0.4,zIndex:999,type:ig.Entity.TYPE.B,init:function(b,c,d){
this.parent(b,c,d);
this.size.x=d&&d.w?d.w:this.size.x;
this.size.y=d&&d.h?d.h:this.size.y;
this._size.x=this.size.x;
this._size.y=this.size.y;
this.buttonTxt=d&&d.buttonTxt?d.buttonTxt:"";
this.buttonCallback=d&&d.buttonCallback?d.buttonCallback:
null;
if(this.buttonImgPath=d&&d.buttonImgPath?d.buttonImgPath:null)this.buttonTxt=null,this.buttonImg=new ig.AnimationSheet(this.buttonImgPath,this.size.x,this.size.y),this.anims.idle=new ig.Animation(this.buttonImg,0,[0],!0),this.currentAnim=this.anims.idle;
!ig.global.wm&&d&&!d.noAnim&&(this.setScaleAnim({
y:{
animOn:!0,initScale:0,finalScale:1,duration:0.3
}
}),this.buttonTxtTimer=new ig.Timer(0.3));
d&&d.buttonLink&&"undefined"==typeof wm&&(_SETTINGS.MoreGames.Enabled?(d&&d.div_layer_name?(console.log("settings found ... using that div layer name"),
b=d.div_layer_name):b="more-games",console.log("div_layer_name:",b),this.checkClickableLayer(b,_SETTINGS.MoreGames.Link,!0)):this.kill())
},clicked:function(){
console.log(this.buttonCallback);
this.buttonCallback&&eval(this.buttonCallback)
},released:function(){

},update:function(){
this.buttonTxtTimer&&0<this.buttonTxtTimer.delta()&&(this.buttonTxtTimer=null);
this.parent()
},draw:function(){
var b=ig.system.context,c=ig.system.scale,d=this.pos.x-ig.game.screen.x,e=this.pos.y-ig.game.screen.y,g=this.size.x-
1,l=this.size.y-1;
b.save();
this.buttonImgPath||(b.fillStyle="rgba(0,0,0,"+this.bgAlpha+")",b.fillRect(d*c,e*c,g*c,l*c));
this.buttonTxt&&!this.buttonTxtTimer&&(b.fillStyle="#ffffff",b.font=this.size.y/2*c+"pt Futura",b.textAlign="center",b.textBaseline="middle",b.fillText(this.buttonTxt,(d+g/2)*c,(e+l/2)*c));
this.parent();
b.restore()
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==b)return console.log("clickable layer already exists ..."),!0;
console.log("doesnt exist yet ...");

return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,e){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var l=window.innerHeight/mobileHeight,m=window.innerWidth/mobileWidth;

$("#"+g.id).css("left",this.pos.x*m);
$("#"+g.id).css("top",this.pos.y*l);
$("#"+g.id).css("width",this.size.x*m);
$("#"+g.id).css("height",this.size.y*l)
}else l=document.getElementById("game").offsetLeft,m=document.getElementById("game").offsetTop,$("#"+g.id).css("left",l+this.pos.x*multiplier),$("#"+g.id).css("top",m+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
e?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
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
},createClickableOutboundLayer:function(b,c,d,e){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("width",this.size.x*multiplier);
$("#"+g.id).css("height",this.size.y*multiplier);
$("#"+g.id).css("position","absolute");
var l=w/2-destW/2,m=h/2-destH/2;

w==mobileWidth?($("#"+g.id).css("left",this.pos.x),$("#"+g.id).css("top",this.pos.y)):($("#"+g.id).css("left",l+this.pos.x*multiplier),$("#"+g.id).css("top",m+this.pos.y*multiplier));
e?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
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

ig.module("game.entities.tutorial-slideshow").requires("impact.entity").defines(function(){
EntityTutorialSlideshow=ig.Entity.extend({
size:{
x:392,y:514
},ignorePause:!0,type:ig.Entity.TYPE.B,page:0,pages:[],isTweening:!1,init:function(b,c,d){
this.parent(b,c,d);
if(!ig.global.wm){
this.pages.push(ig.game.spawnEntity(EntityTutorialSlideshowSlide,this.pos.x,this.pos.y,{
page:1
}));
this.pages.push(ig.game.spawnEntity(EntityTutorialSlideshowSlide,this.pos.x+ig.system.width,this.pos.y,{
page:2
}));
for(b=0;
b<this.pages.length;
b++)this.pages[b].setScaleAnim({
x:{
animOn:!0,
initScale:0,finalScale:1,duration:0.5
},y:{
animOn:!0,initScale:0,finalScale:1,duration:0.5
}
})
}
},update:function(){
this.tweeningTimer&&0<this.tweeningTimer.delta()&&(this.tweeningTimer=null,this.isTweening=!1)
},clicked:function(){
if(!this.isTweening){
this.isTweening=!0;
var b=this.pages[this.page].tween({
pos:{
x:this.pos.x-ig.system.width
}
},0.3,{
easing:ig.Tween.Easing.Exponential.EaseOut
});
this.page=0==this.page?1:0;
var c=this.pages[this.page].tween({
pos:{
x:this.pos.x
}
},0.3,{
easing:ig.Tween.Easing.Exponential.EaseOut
});

this.pages[this.page].pos.x=this.pos.x+ig.system.width;
this.tweeningTimer=new ig.Timer(0.6);
b.start();
c.start()
}
},kill:function(){
for(var b=0;
b<this.pages.length;
b++)this.pages[b].kill();
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.tutorial-slideshow-slide").requires("impact.entity").defines(function(){
EntityTutorialSlideshowSlide=ig.Entity.extend({
size:{
x:392,y:514
},zIndex:100,init:function(b,c,d){
this.parent(b,c,d);
d&&d.page&&(this.anims.idle=new ig.Animation(new ig.AnimationSheet("media/graphics/tutorial/"+d.page+".png",392,514),0,[0],!0),this.currentAnim=this.anims.idle)
}
})
});
ig.baked=!0;

ig.module("game.entities.pop-fullscreen-dimmer").requires("impact.entity").defines(function(){
EntityPopFullscreenDimmer=ig.Entity.extend({
init:function(b,c,d){
this.parent(b,c,d)
},draw:function(){
var b=ig.system.context,c=ig.system.scale;
b.save();
b.fillStyle="rgba(0,0,0,0.2)";
b.fillRect(0,0,ig.system.width*c,ig.system.height*c);
this.parent();
b.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.pop-countdown").requires("impact.entity").defines(function(){
EntityPopCountdown=ig.Entity.extend({
size:{
x:143,y:142
},animSheet:new ig.AnimationSheet("media/graphics/sprites/countdown.png",143,142),init:function(b,c,d){
this.parent(b,c,d);
this.anims.idle=new ig.Animation(this.animSheet,0.25,[0,3,3,3,0,2,2,2,0,1,1,1],!0);
this.currentAnim=this.anims.idle;
this.animTimer=new ig.Timer;
this.currentAnim.alpha=0;
this.setScale(0,0)
},update:function(){
if(!this.paused){
if(0<this.animTimer.delta()){
this.animTimer.set(1);

this.setScaleAnim({
x:{
animOn:!0,initScale:0,finalScale:1,duration:0.5
},y:{
animOn:!0,initScale:0,finalScale:1,duration:0.5
}
});
this.currentAnim.alpha=0;
var b=this.tween({
currentAnim:{
alpha:1
}
},0.3,{
easing:ig.Tween.Easing.Cubic.EaseOut
}),c=this.tween({
currentAnim:{
alpha:0
}
},0.7,{
easing:ig.Tween.Easing.Cubic.EaseOut
});
b.chain(c);
b.start()
}this.parent()
}
}
})
});
ig.baked=!0;

ig.module("game.entities.pop-icon-correct").requires("impact.entity").defines(function(){
EntityPopIconCorrect=ig.Entity.extend({
size:{
x:143,y:142
},zIndex:91,animSheet:new ig.AnimationSheet("media/graphics/sprites/icon-correct.png",143,142),init:function(b,c,d){
this.parent(b,c,d);
this.anims.idle=new ig.Animation(this.animSheet,1,[0],!0);
this.currentAnim=this.anims.idle;
this.animTimer=new ig.Timer;
this.currentAnim.alpha=0;
this.setScale(0,0)
},update:function(){
this.currentAnim.loopCount&&this.kill();

if(0<this.animTimer.delta()){
this.animTimer.set(1);
this.setScaleAnim({
x:{
animOn:!0,initScale:0,finalScale:1,duration:0.5
},y:{
animOn:!0,initScale:0,finalScale:1,duration:0.5
}
});
this.currentAnim.alpha=0;
var b=this.tween({
currentAnim:{
alpha:1
}
},0.3,{
easing:ig.Tween.Easing.Cubic.EaseOut
}),c=this.tween({
currentAnim:{
alpha:0
}
},0.7,{
easing:ig.Tween.Easing.Cubic.EaseOut
});
b.chain(c);
b.start()
}this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.pop-congrats-icon").requires("impact.entity").defines(function(){
EntityPopCongratsIcon=ig.Entity.extend({
logo:new ig.AnimationSheet("media/graphics/sprites/congrats_icon.png",230,230),size:{
x:230,y:230
},init:function(b,c,d){
this.parent(b,c,d);
this.anims.idle=new ig.Animation(this.logo,0,[0],!0);
this.currentAnim=this.anims.idle;
ig.global.wm||(this.setScaleAnim({
x:{
animOn:!0,initScale:0.1,finalScale:1.3,duration:0.3
},y:{
animOn:!0,initScale:0.1,finalScale:1.3,duration:0.3
}
}),
this.animTimer=new ig.Timer(0.3),this.currentAnim.alpha=0,this.tween({
currentAnim:{
alpha:1
}
},0.8,{
easing:ig.Tween.Easing.Cubic.EaseOut
}).start())
},update:function(){
this.animTimer&&0<this.animTimer.delta()&&(this.setScaleAnim({
x:{
animOn:!0,initScale:1.3,finalScale:1,duration:0.2
},y:{
animOn:!0,initScale:1.3,finalScale:1,duration:0.2
}
}),this.animTimer=null);
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.game-core").requires("impact.entity").defines(function(){
EntityGameCore=ig.Entity.extend({
size:{
x:419,y:419
},_pos:{
x:32,y:140
},STATE:{
READY:1,DEMO:2,PLAYING:3,RESULT:4,END:5,PAUSED:6,UNPAUSED:7
},state:0,level:3,map:2,mapMax:4,trial:0,trialMax:15,score:0,paddingOuterEdge:18,paddingInnerEdge:10,correctSequence:[],inputSequence:[],demoSequence:[],tileMap:[],_tileMap:[],isDemoing:!1,isDemoFlipped:!1,isMapUp:!1,isSeqMode:!1,timerGame:null,zIndex:80,init:function(b,c,d){
this.parent(b,
c,d);
this.pos.x=this._pos.x;
this.pos.y=this._pos.y;
ig.global.wm||(this.state=this.STATE.READY,this.pos.x+=ig.system.width)
},update:function(){
if(!ig.game.gamePaused)switch(this.parent(),this.state){
case this.STATE.READY:this.timerReady||(this.timerReady=new ig.Timer(3),this.dimmer=ig.game.spawnEntity(EntityPopFullscreenDimmer,0,0),this.countdown=ig.game.spawnEntity(EntityPopCountdown,0,0),this.countdown.pos.x=ig.system.width/2-this.countdown.size.x/2,this.countdown.pos.y=ig.system.height/2-this.countdown.size.y/
2);
this.timerReady&&!(-2>this.timerReady.delta())&&!(-1>this.timerReady.delta())&&!(0>this.timerReady.delta())&&(this.timerReady=null,this.dimmer.kill(),this.countdown.kill(),this.initGame());
break;
case this.STATE.DEMO:this.isDemoing?this.lightTiles():(this.demoSequence=this.correctSequence.slice(),this.isDemoing=!0);
break;
case this.STATE.RESULT:this.timerLevel||(this.timerLevel=new ig.Timer(1));
this.timerLevel&&0<this.timerLevel.delta()&&(this.timerLevel=null,this.trial+1>=this.trialMax?this.state=
this.STATE.END:(this.trial++,this.isMapUp&&this.spawnMap(),this.startMap()));
break;
case this.STATE.END:var b=ig.game.storage.get("result"),b=b?JSON.parse(b):[];
b.unshift({
date:(new Date).toJSON(),score:this.score
});
b=JSON.stringify(b);
ig.game.storage.set("result",b);
ig.game.director.jumpTo(LevelGameResult);
break;
case this.STATE.PAUSED:this.pauseAnimTimer&&0<this.pauseAnimTimer.delta()&&(this.pauseAnimTimer=null,ig.game.gamePaused=!0);
this.timerReady&&this.timerReady.pause();
this.countdown.paused=
!0;
this.countdown.animTimer.pause();
this.countdown.currentAnim.timer.pause();
break;
case this.STATE.UNPAUSED:if(this.pauseAnimTimer&&0<this.pauseAnimTimer.delta()){
this.pauseAnimTimer=null;
this.state=this._state;
this.resumeTweens();
for(b=0;
b<this.tileMap.length;
b++)this.tileMap[b].spawnTween.resume();
this.timerReady&&this.timerReady.unpause();
this.countdown.paused=!1;
this.countdown.animTimer.unpause();
this.countdown.currentAnim.timer.unpause()
}
}
},draw:function(){
var b=ig.system.context,c=ig.system.scale,
d,e,g,l;
b.save();
d=this.pos.x-ig.game.screen.x;
e=this.pos.y-ig.game.screen.y;
g=this.size.x;
l=this.size.y;
b.fillStyle="rgba(107,147,140,0.4)";
b.fillRect(d*c,e*c,g*c,l*c);
d+=this.paddingOuterEdge;
e+=this.paddingOuterEdge;
g-=2*this.paddingOuterEdge;
l-=2*this.paddingOuterEdge;
b.fillStyle="rgba(10,46,47,1)";
b.fillRect(d*c,e*c,g*c,l*c);
g=166;
l=40;
d=ig.system.width-10-g-ig.game.screen.x;
e=10-ig.game.screen.y;
b.fillStyle="rgba(107,147,140,0.8)";
b.fillRect(d*c,e*c,g*c,l*c);
b.font="16pt Futura";
b.textAlign=
"left";
b.textBaseline="middle";
b.fillStyle="#343434";
b.fillText("SCORE",d+10,e+l/2);
b.textAlign="right";
b.fillText(this.score,d+(g-10),e+l/2);
d-=3+g;
b.fillStyle="rgba(107,147,140,0.8)";
b.fillRect(d*c,e*c,g*c,l*c);
b.font="16pt Futura";
b.textAlign="left";
b.textBaseline="middle";
b.fillStyle="#343434";
b.fillText("TRIAL",d+10,e+l/2);
b.textAlign="right";
b.fillText(this.trial+1+" of "+this.trialMax,d+(g-10),e+l/2);
this.parent();
b.restore()
},initGame:function(){
this.tween({
pos:{
x:this._pos.x
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseOut
}).start();

this.spawnMap(!0);
this.startMap()
},spawnMap:function(){
for(;
this._tileMap.length;
)this._tileMap.pop().kill();
this._tileMap=[];
for(var b=(this.size.x-2*(this.paddingOuterEdge+this.paddingInnerEdge))/this.map,c=b/120,d=this._pos.x+this.paddingOuterEdge+this.paddingInnerEdge,e=this._pos.y+this.paddingOuterEdge+this.paddingInnerEdge,e=e-b,g=0;
g<this.map*this.map;
g++){
0==g%this.map?(d=this._pos.x+this.paddingOuterEdge+this.paddingInnerEdge,e+=b):d+=b;
var l=ig.game.spawnEntity(EntityGameTile,d+3,e+3,{
tileId:g,
parentArea:this
});
l.setScale(c,c);
l.pos.x=d+3;
l.pos.y=e+3;
this._tileMap.push(l)
}for(g=0;
g<this._tileMap.length;
g++)l=this._tileMap[g],l.spawnTween=l.tween({
pos:{
x:l.pos.x
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseOut
}),l.pos.x+=ig.system.width,l.spawnTween.start();
for(g=0;
g<this.tileMap.length;
g++)l=this.tileMap[g],console.log(l),l.spawnTween=l.tween({
pos:{
x:l.pos.x-ig.system.width
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseOut
}),l.spawnTween.start();
b=this.tileMap;
this.tileMap=this._tileMap;
this._tileMap=
b;
this.isMapUp=!1
},startMap:function(){
this.inputSequence=[];
this.correctSequence=this.makeRandomSequence(this.level,this.map*this.map);
for(var b=0;
b<this.tileMap.length;
b++)this.tileMap[b].unflip();
this.state=this.STATE.DEMO
},lightTiles:function(){
if(this.isSeqMode)this.timerDemo||(this.timerDemo=new ig.Timer(1)),this.timerDemo&&0<this.timerDemo.delta()&&(this.tileMap[this.currentDemoTile]&&(tile=this.tileMap[this.currentDemoTile],tile.unflip()),0==this.demoSequence.length?(this.isDemoing=!1,this.state=
this.STATE.PLAYING,this.timerDemo=null):(this.currentDemoTile=this.demoSequence.shift(),tile=this.tileMap[this.currentDemoTile],tile.flip(!0),this.timerDemo.reset()));
else if(this.timerDemo||(this.timerDemo=new ig.Timer(1)),this.timerDemo&&0<this.timerDemo.delta())if(this.isDemoFlipped){
for(;
0<this.demoSequence.length;
)tile=this.tileMap[this.demoSequence.pop()],tile.unflip();
this.isDemoing=!1;
this.state=this.STATE.PLAYING;
this.timerDemo=null;
this.isDemoFlipped=!1
}else{
for(var b=0;
b<this.demoSequence.length;
b++)tile=
this.tileMap[this.demoSequence[b]],tile.flip(!0);
this.timerDemo.reset();
this.isDemoFlipped=!0
}
},pushInputSequence:function(b){
var c=this.inputSequence.length;
console.log("this.correctSequence: "+this.correctSequence);
if(this.isSeqMode?this.correctSequence[c]==b:this.correctSequence.indexOf(b)+1)return console.log("correct input"),this.inputSequence.push(b),this.score++,this.correctSequence.length==this.inputSequence.length&&(ig.game.playSound("correct-answer"),b=ig.game.spawnEntity(EntityPopIconCorrect,
0,0),b.pos.x=ig.system.width/2-b.size.x/2,b.pos.y=ig.system.height/2-b.size.y/2,this.state=this.STATE.RESULT,this.level>=this.map*this.map-(this.isSeqMode?1:this.map*this.map/2)?this.map<this.mapMax&&(this.map++,this.level=this.map+1,this.isMapUp=!0):this.level++),!0;
console.log("incorrect input");
this.state=this.STATE.RESULT;
return!1
},makeRandomSequence:function(b,c){
for(var d=[],e=0;
e<c;
++e)d[e]=e;
for(var g,l,e=d.length;
e;
g=Math.floor(Math.random()*e),l=d[--e],d[e]=d[g],d[g]=l);
console.log(d);
return d.slice(0,
b)
},pauseGame:function(){
if(!(this.state==this.STATE.PAUSED||this.state==this.STATE.UNPAUSED)){
this._state==this.STATE.READY&&(this.state==this.STATE.PAUSED||this.state==this.STATE.UNPAUSED)||this.state==this.STATE.READY||(this.pauseTweens(),this.tween({
pos:{
x:this._pos.x-ig.system.width
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start());
for(var b=0;
b<this.tileMap.length;
b++){
var c=this.tileMap[b];
c.spawnTween.pause();
c.tween({
pos:{
x:c.pos.x-ig.system.width
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
}this._state=
this.state;
this.state=this.STATE.PAUSED;
this.pauseAnimTimer=new ig.Timer(0.5);
this.ePause&&this.ePause.kill();
this.ePause=ig.game.spawnEntity(EntityGamePaused,0,0)
}
},unpauseGame:function(){
this.ePause&&this.ePause.slideRight();
this._state==this.STATE.READY&&(this.state==this.STATE.PAUSED||this.state==this.STATE.UNPAUSED)||this.state==this.STATE.READY||this.tween({
pos:{
x:this._pos.x
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start();
for(var b=0;
b<this.tileMap.length;
b++){
var c=this.tileMap[b];

c.tween({
pos:{
x:c.pos.x+ig.system.width
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
}ig.game.gamePaused=!1;
this.state=this.STATE.UNPAUSED;
this.pauseAnimTimer=new ig.Timer(0.5)
},showTutorial:function(){
this.eTutorial=ig.game.spawnEntity(EntityTutorialSlideshow,44,60);
this.eTutBtn=ig.game.spawnEntity(EntityButtonGeneric,44+ig.system.width,580,{
buttonTxt:"Back",buttonCallback:"ig.game.getEntitiesByType(EntityGameCore)[0].closeTutorial();
",w:392,h:64,buttonImgPath:"media/graphics/sprites/button/tutorial-back.png"
});

this.eTutBtn.tween({
pos:{
x:44
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start();
this.ePause.slideLeft()
},closeTutorial:function(){
this.eTutorial.kill();
this.eTutBtn.tween({
pos:{
x:44+ig.system.width
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start();
this.ePause.slideIn()
}
})
});
ig.baked=!0;

ig.module("game.entities.game-tile").requires("impact.entity").defines(function(){
EntityGameTile=ig.Entity.extend({
type:ig.Entity.TYPE.B,size:{
x:117,y:117
},flipped:!1,flipping:!1,flippedHalf:!1,flipTick:0.2,flipTimer:null,flipAnim:!0,flipToScale:1,correct:0,tileId:0,parentArea:null,zIndex:81,animSheet:new ig.AnimationSheet("media/graphics/sprites/tiles.png",117,117),init:function(b,c,d){
this.parent(b,c,d);
d&&(this.parentArea=d.parentArea,this.tileId=d.tileId,this._pos=this.pos);
this.anims.incorrect=
new ig.Animation(this.animSheet,0,[0],!0);
this.anims.correct=new ig.Animation(this.animSheet,0,[1],!0);
this.anims.idle=new ig.Animation(this.animSheet,0,[2],!0);
this.currentAnim=this.anims.idle
},clicked:function(){
if(!ig.game.gamePaused){
var b=ig.game.getEntitiesByType(EntityPointer)[0],c=0.1*this.size.x*this.scale.x;
console.log(b.pos);
console.log(this.pos);
if(!(b.pos.x<this.pos.x+c||b.pos.x>this.pos.x+this.size.x-2*c||b.pos.y<this.pos.y+c||b.pos.y>this.pos.y+this.size.y-2*c)&&this.parentArea.state==
this.parentArea.STATE.PLAYING&&!this.flipped&&!this.flipping)ig.game.playSound("tween"),this.parentArea.pushInputSequence(this.tileId)?this.flip(!0):this.flip(!1)
}
},update:function(){
ig.game.gamePaused||(this.parent(),this.flipping&&this.checkFlip(),this.pendingFlip&&this.flipTimer&&0<this.flipTimer.delta()&&this.flip(),this.pendingUnflip&&this.flipTimer&&0<this.flipTimer.delta()&&this.unflip())
},flip:function(b){
this.flipping?(this.pendingFlip=!0,this.flipTimer=new ig.Timer(this.flipTick)):this.flipped||
(this.flipped=this.flipping=!0,this.correct=b,this.flipBaseScale=this.scale.y,this.setScaleAnim({
y:{
animOn:this.flipAnim,initScale:this.flipBaseScale,finalScale:0,duration:this.flipTick
}
}),this.flipTimer=new ig.Timer(this.flipTick))
},unflip:function(){
this.flipping?(this.pendingUnflip=!0,this.flipTimer=new ig.Timer(this.flipTick)):this.flipped&&(this.flipping=!0,this.flipped=!1,this.setScaleAnim({
y:{
animOn:this.flipAnim,initScale:this.flipBaseScale,finalScale:0,duration:this.flipTick
}
}),this.flipTimer=
new ig.Timer(this.flipTick))
},checkFlip:function(){
this.flipTimer&&0<this.flipTimer.delta()&&(this.flippedHalf?(this.flipping=this.flippedHalf=!1,this.flipTimer=null):(this.currentAnim=this.flipped?this.correct?this.anims.correct:this.anims.incorrect:this.anims.idle,this.setScaleAnim({
y:{
animOn:this.flipAnim,initScale:0,finalScale:this.flipBaseScale,duration:this.flipTick
}
}),this.flippedHalf=!0,this.flipTimer.reset()))
}
})
});
ig.baked=!0;

ig.module("game.entities.game-paused").requires("impact.entity").defines(function(){
EntityGamePaused=ig.Entity.extend({
size:{
x:20,y:20
},_pos:{

},buttons:[],init:function(b,c,d){
this.parent(b,c,d);
this.size.x=480;
this.size.y=640;
this._pos.x=b+60;
this._pos.y=c;
if(!ig.global.wm){
d=[["media/graphics/sprites/button/game-paused-resume.png","ig.game.getEntitiesByType(EntityGameCore)[0].unpauseGame();
"],["media/graphics/sprites/button/game-paused-restart.png","ig.game.getEntitiesByType(EntityGameCore)[0].unpauseGame();
ig.game.director.reloadLevel();
"],
["media/graphics/sprites/button/game-paused-home.png","ig.game.getEntitiesByType(EntityGameCore)[0].unpauseGame();
ig.game.director.jumpTo(LevelMainmenu);
"],["media/graphics/sprites/button/game-paused-howtoplay.png","ig.game.getEntitiesByType(EntityGameCore)[0].showTutorial();
"]];
b=this._pos.x+ig.system.width;
c=this.pos.y+160;
for(var e=0;
e<d.length;
e++){
var g=ig.game.spawnEntity(EntityButtonGeneric,b+ig.system.width,c,{
w:365,h:75,buttonImgPath:d[e][0],buttonCallback:d[e][1]
});
g.pos.x=b;
this.buttons.push(g);

c+=81
}this.slideIn()
}
},update:function(){
this.parent()
},kill:function(){
for(var b=0;
b<this.buttons.length;
b++)this.buttons[b].kill();
this.parent()
},draw:function(){
var b=ig.system.context;
b.save();
this.parent();
b.restore()
},slideLeft:function(){
for(var b=0;
b<this.buttons.length;
b++)this.buttons[b].tween({
pos:{
x:this._pos.x-ig.system.width
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},slideRight:function(){
for(var b=0;
b<this.buttons.length;
b++)this.buttons[b].tween({
pos:{
x:this._pos.x+
ig.system.width
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},slideIn:function(){
for(var b=0;
b<this.buttons.length;
b++)this.buttons[b].tween({
pos:{
x:this._pos.x
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.text-generic").requires("impact.entity").defines(function(){
EntityTextGeneric=ig.Entity.extend({
size:{
x:40,y:40
},font:null,_text:"",text:"",textAlign:"",textBaseline:"",init:function(b,c,d){
this.parent(b,c,d);
this.font="Futura";
this.fontSize=d.fontSize?d.fontSize:20;
this.text=d.text?d.text:"text";
this.textAlign=d.textAlign?d.textAlign:"left";
this.textBaseline=d.textBaseline?d.textBaseline:"top"
},update:function(){
this._text!=this.text&&(this._text=this.text);
this.parent()
},
draw:function(){
var b=ig.system.context,c=ig.system.scale,d=this.pos.x-ig.game.screen.x,e=this.pos.y-ig.game.screen.y;
b.save();
this.text&&(b.fillStyle="#ffffff",b.font=this.fontSize*c+"pt "+this.font,b.textAlign=this.textAlign,b.textBaseline=this.textBaseline,b.fillText(this.text,d*c,e*c));
this.parent();
b.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.game-end").requires("game.entities.text-generic").defines(function(){
EntityGameEnd=EntityTextGeneric.extend({
init:function(b,c,d){
this.parent(b,c,d);
this.textAlign="center";
this.fontSize=48;
this.text=ig.global.wm?"*score*":JSON.parse(ig.game.storage.get("result"))[0].score+""
}
})
});
ig.baked=!0;

ig.module("game.levels.opening").requires("impact.image","game.entities.text-generic","game.entities.opening-kitty").defines(function(){
LevelOpening={
entities:[{
type:"EntityTextGeneric",x:300,y:164,settings:{
text:" ",note:"to preload font face"
}
},{
type:"EntityOpeningKitty",x:200,y:156
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.levels.mainmenu").requires("impact.image","game.entities.titletext","game.entities.button-generic").defines(function(){
LevelMainmenu={
entities:[{
type:"EntityTitletext",x:84,y:68
},{
type:"EntityButtonGeneric",x:64,y:432,settings:{
buttonTxt:"HOW TO PLAY",buttonCallback:"ig.game.director.jumpTo(LevelTutorial);
",w:362,h:79,buttonImgPath:"media/graphics/sprites/button/mainmenu-howtoplay.png"
}
},{
type:"EntityButtonGeneric",x:64,y:264,settings:{
buttonTxt:"START",buttonCallback:"ig.game.director.jumpTo(LevelGame);
",
w:362,h:79,buttonImgPath:"media/graphics/sprites/button/mainmenu-start.png"
}
},{
type:"EntityButtonGeneric",x:64,y:348,settings:{
buttonTxt:"WEEKLY CHART",buttonCallback:"ig.game.director.jumpTo(LevelWeekly);
",w:362,h:79,buttonImgPath:"media/graphics/sprites/button/mainmenu-weeklychart.png"
}
},{
type:"EntityButtonGeneric",x:64,y:516,settings:{
div_layer_name:"layer_moregames_mainmenu",buttonTxt:"MORE GAMES",buttonLink:"true",w:362,h:79,buttonImgPath:"media/graphics/sprites/button/mainmenu-moregames.png"
}
}],
layer:[{
name:"background",width:30,height:40,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/background.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,
102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,
226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330],[331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,
350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390],[391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420],[421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450],[451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,
474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540],[541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570],[571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,
598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630],[631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660],[661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690],[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],
[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,
844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870],[871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930],[931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,
968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,
1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110],[1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170],[1171,1172,
1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelMainmenuResources=[new ig.Image("media/graphics/backgrounds/background.png")]
});
ig.baked=!0;

ig.module("game.entities.button-mute").requires("game.entities.button-generic").defines(function(){
EntityButtonMute=EntityButtonGeneric.extend({
size:{
x:40,y:40
},noAnim:!0,mute:!1,init:function(b,c){
this.parent(b,c,{
noAnim:!0
});
this.animSheet=new ig.AnimationSheet("media/graphics/sprites/button/pause-mutes.png",40,40);
this.anims.mutex=new ig.Animation(this.animSheet,0,[0],!0);
this.anims.muted=new ig.Animation(this.animSheet,0,[1],!0);
this.currentAnim=this.anims.mutex
},update:function(){
ig.game.isMuted!=
this.mute&&this.mute&&ig.game.mute()
},clicked:function(){
this.currentAnim=(this.mute=!this.mute)?this.anims.muted:this.anims.mutex;
this.mute?ig.game.mute():ig.game.unmute()
}
})
});
ig.baked=!0;

ig.module("game.levels.game").requires("impact.image","game.entities.game-core","game.entities.button-generic","game.entities.button-mute").defines(function(){
LevelGame={
entities:[{
type:"EntityGameCore",x:32,y:140
},{
type:"EntityButtonGeneric",x:12,y:12,settings:{
w:40,h:40,buttonCallback:"ig.game.getEntitiesByType(EntityGameCore)[0].pauseGame();
",buttonImgPath:"media/graphics/sprites/button/game-pause.png",noAnim:"true"
}
},{
type:"EntityButtonMute",x:60,y:12
}],layer:[{
name:"background",width:30,height:40,
linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/background.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,
113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,
237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330],[331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],
[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390],[391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420],[421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450],[451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,
484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540],[541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570],[571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,
608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630],[631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660],[661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690],[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,
732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,
856,857,858,859,860,861,862,863,864,865,866,867,868,869,870],[871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930],[931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,
980,981,982,983,984,985,986,987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,
1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110],[1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170],[1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,
1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelGameResources=[new ig.Image("media/graphics/backgrounds/background.png")]
});
ig.baked=!0;

ig.module("game.entities.confetti-generator").requires("impact.entity").defines(function(){
EntityConfettiGenerator=ig.Entity.extend({
size:{
x:20,y:23
},colour1:{
r:190,g:67,b:67
},colour2:{
r:186,g:205,b:5
},colour3:{
r:7,g:106,b:28
},confettiArea:{
x:480,y:400
},particles:[],_MAXPARTICLES:25,tilt:Math.floor(10*Math.random())-10,tiltAngleIncremental:0.07*Math.random()+0.05,tiltAngle:0,angle:0,TiltChangeCountdown:5,init:function(b,c,d){
this.parent(b,c,d);
this._MAXPARTICLES=5<d.score&&10>=d.score?50:10<d.score&&
15>=d.score?100:25;
for(b=0;
b<this._MAXPARTICLES;
b++){
this.randomColour=Math.floor(3*Math.random()+1);
switch(this.randomColour){
case 1:this.colour=this.colour1;
break;
case 2:this.colour=this.colour2;
break;
case 3:this.colour=this.colour3
}this.particles.push({
x:Math.random()*this.confettiArea.x,y:Math.random()*this.confettiArea.y,r:this.randomFromTo(5,30),d:Math.random()*this._MAXPARTICLES+10,color:"rgb("+this.colour.r+","+this.colour.g+","+this.colour.b+")",tilt:Math.floor(10*Math.random())-10,tiltAngleIncremental:0.07*
Math.random()+0.05,tiltAngle:0
})
}
},update:function(){
this.angle+=0.01;
this.tiltAngle+=0.1;
this.TiltChangeCountdown--;
for(var b=0;
b<this._MAXPARTICLES;
b++){
var c=this.particles[b];
c.tiltAngle+=c.tiltAngleIncremental;
c.y+=(Math.cos(this.angle+c.d)+1+c.r/2)/2;
c.x+=Math.sin(this.angle);
c.tilt=15*Math.sin(c.tiltAngle-b/3);
if(c.x>this.confettiArea.x+5||-5>c.x||c.y>this.confettiArea.y)this.particles[b]=0<b%5||0==b%2?{
x:Math.random()*this.confettiArea.x,y:-10,r:c.r,d:c.d,color:c.color,tilt:Math.floor(10*
Math.random())-10,tiltAngle:c.tiltAngle,tiltAngleIncremental:c.tiltAngleIncremental
}:0<Math.sin(this.angle)?{
x:-5,y:Math.random()*this.confettiArea.y,r:c.r,d:c.d,color:c.color,tilt:Math.floor(10*Math.random())-10,tiltAngleIncremental:c.tiltAngleIncremental
}:{
x:this.confettiArea.x+5,y:Math.random()*this.confettiArea.y,r:c.r,d:c.d,color:c.color,tilt:Math.floor(10*Math.random())-10,tiltAngleIncremental:c.tiltAngleIncremental
}
}this.parent()
},draw:function(){
var b=ig.system.context;
b.save();
for(var c=
0;
c<this._MAXPARTICLES;
c++){
var d=this.particles[c];
b.beginPath();
b.lineWidth=d.r/2;
b.strokeStyle=d.color;
b.moveTo(d.x+d.tilt+d.r/4,d.y);
b.lineTo(d.x+d.tilt,d.y+d.tilt+d.r/4);
b.stroke()
}b.restore();
this.parent()
},randomFromTo:function(b,c){
return Math.floor(Math.random()*(c-b+1)+b)
}
})
});
ig.baked=!0;

ig.module("game.levels.game-result").requires("impact.image","game.entities.text-generic","game.entities.pop-congrats-icon","game.entities.game-end","game.entities.confetti-generator","game.entities.button-generic").defines(function(){
LevelGameResult={
entities:[{
type:"EntityTextGeneric",x:240,y:16,settings:{
textAlign:"center",text:"Your Score",fontSize:30
}
},{
type:"EntityTextGeneric",x:240,y:380,settings:{
text:"Congratulations!",textAlign:"center",fontSize:55
}
},{
type:"EntityPopCongratsIcon",x:124,
y:148
},{
type:"EntityGameEnd",x:240,y:60
},{
type:"EntityConfettiGenerator",x:480,y:0
},{
type:"EntityTextGeneric",x:240,y:468,settings:{
text:"You have completed your",fontSize:24,textAlign:"center"
}
},{
type:"EntityTextGeneric",x:240,y:496,settings:{
text:"training today.",fontSize:24,textAlign:"center"
}
},{
type:"EntityButtonGeneric",x:44,y:560,settings:{
buttonText:"Weekly Result",buttonCallback:"ig.game.director.jumpTo(LevelWeekly);
",w:392,h:64,buttonImgPath:"media/graphics/sprites/button/pause-weeklyresult.png"
}
}],
layer:[{
name:"background",width:30,height:40,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/background.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,
102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,
226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330],[331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,
350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390],[391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420],[421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450],[451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,
474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540],[541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570],[571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,
598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630],[631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660],[661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690],[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],
[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,
844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870],[871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930],[931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,
968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,
1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110],[1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170],[1171,1172,
1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelGameResultResources=[new ig.Image("media/graphics/backgrounds/background.png")]
});
ig.baked=!0;

ig.module("game.levels.tutorial").requires("impact.image","game.entities.tutorial-slideshow","game.entities.button-generic").defines(function(){
LevelTutorial={
entities:[{
type:"EntityTutorialSlideshow",x:44,y:32
},{
type:"EntityButtonGeneric",x:44,y:560,settings:{
buttonText:"Home",buttonTxt:"Home",buttonCallback:"ig.game.director.jumpTo(LevelMainmenu);
",w:392,h:64,buttonImgPath:"media/graphics/sprites/button/pause-home.png"
}
}],layer:[{
name:"background",width:30,height:40,linkWithCollision:!1,visible:1,
tilesetName:"media/graphics/backgrounds/background.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],
[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,
244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330],[331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,
368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390],[391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420],[421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450],[451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,
492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540],[541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570],[571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,
616,617,618,619,620,621,622,623,624,625,626,627,628,629,630],[631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660],[661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690],[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,
740,741,742,743,744,745,746,747,748,749,750],[751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,
864,865,866,867,868,869,870],[871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930],[931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,
988,989,990],[991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,
1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110],[1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170],[1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,
1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelTutorialResources=[new ig.Image("media/graphics/backgrounds/background.png")]
});
ig.baked=!0;

ig.module("game.entities.weekly-displayer").requires("impact.entity").defines(function(){
EntityWeeklyDisplayer=ig.Entity.extend({
size:{
x:392,y:392
},posChart:0,posScore:0,currentWeek:0,highest:{

},weekly:[],chartShown:!1,chartChanges:!1,chartBarSize:[0,0,0,0,0,0,0],weekname:"Sun Mon Tue Wed Thu Fri Sat".split(" "),init:function(b,c,d){
this.parent(b,c,d);
this.posScore=this.pos.x;
this.posChart=this.pos.x-ig.system.width;
this.loadResultsFromStorage();
this.initWeeklyResults()
},ready:function(){
this.pos.x+=
ig.system.width;
this.chartShown=!0;
this.toggleChart()
},loadResultsFromStorage:function(){
if(!ig.global.wm&&(this._firstdate=new Date,this._lastdate=new Date,this.results=JSON.parse(ig.game.storage.get("result"))))for(var b=0;
b<this.results.length;
b++){
var c=this.results[b];
c.date=new Date(c.date);
this._firstdate=!this._firstdate||this._firstdate>c.date?c.date:this._firstdate;
this._lastdate=new Date;
var d=new Date(c.date.getFullYear(),c.date.getMonth(),c.date.getDate());
if(!this.highest[d]||this.highest[d]<
c.score)this.highest[d]=c.score
}
},initWeeklyResults:function(){
function b(b){
b=new Date(b.setDate(b.getDate()-b.getDay()));
for(var c=[new Date(b)];
b.setDate(b.getDate()+1)&&0!==b.getDay();
)c.push(new Date(b));
return c
}for(var c=this._firstdate,d=[];
c<=this._lastdate;
)d.push(b(c)),c.setDate(c.getDate()+7);
for(c=0;
c<d.length;
c++){
this.weekly[c]=[];
for(var e=0;
7>e;
e++)this.weekly[c][e]=[],date=new Date(d[c][e].getFullYear(),d[c][e].getMonth(),d[c][e].getDate()),this.weekly[c][e].date=date,this.weekly[c][e].score=
this.highest[date]?this.highest[date]:0
}this.currentWeek=0<this.weekly.length?this.weekly.length-1:0;
for(c=this.chartMax=0;
7>c;
c++)d=ig.global.wm?{
score:c,date:null
}:this.weekly[this.currentWeek][c],this.chartMax=this.chartMax>d.score?this.chartMax:d.score
},toggleChart:function(){
this.chartShown?(this.tween({
pos:{
x:this.posScore
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start(),ig.game.getEntityByName("btnChart").tween({
pos:{
x:this.posScore
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start(),
ig.game.getEntityByName("btnScore").tween({
pos:{
x:this.posScore+ig.system.width
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start(),ig.game.getEntityByName("btnPrev").tween({
pos:{
x:20+ig.system.width
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start(),ig.game.getEntityByName("btnNext").tween({
pos:{
x:420+ig.system.width
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start(),this.chartShown=!1):(this.tween({
pos:{
x:this.posChart
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start(),
ig.game.getEntityByName("btnChart").tween({
pos:{
x:this.posChart
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start(),ig.game.getEntityByName("btnScore").tween({
pos:{
x:this.posScore
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start(),ig.game.getEntityByName("btnPrev").tween({
pos:{
x:20
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start(),ig.game.getEntityByName("btnNext").tween({
pos:{
x:420
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start(),this.chartShown=!0,this.chartInitChange())
},
chartInitChange:function(){
this.chartBarSize=[0,0,0,0,0,0,0];
this.chartChanges=!0;
this.chartAnimTimer=new ig.Timer(0.1)
},chartNext:function(){
this.currentWeek<this.weekly.length-1&&(this.currentWeek++,this.chartInitChange())
},chartPrev:function(){
0<this.currentWeek&&(this.currentWeek--,this.chartInitChange())
},update:function(){
this.parent();
if(this.chartChanges&&this.chartAnimTimer&&0<this.chartAnimTimer.delta()){
this.chartAnimTimer.reset();
for(var b=this.chartMax=0;
7>b;
b++){
var c=ig.global.wm?{
score:b,
date:null
}:this.weekly[this.currentWeek][b];
this.chartMax=this.chartMax>c.score?this.chartMax:c.score
}for(b=0;
7>b;
b++)c=ig.global.wm?{
score:b,date:null
}:this.weekly[this.currentWeek][b],this.chartBarSize[b]+1<=c.score/10&&this.chartBarSize[b]++,this.chartBarSize[b]>=this.chartMax/10&&(this.chartChanges=!1,this.chartAnimTimer=null)
}
},draw:function(){
var b=ig.system.context,c=ig.system.scale,d=this.pos.x-ig.game.screen.x,e=this.pos.y-ig.game.screen.y,g=48;
b.save();
b.fillStyle="#ffffff";
b.font=36*c+
"pt Futura";
b.textAlign="center";
b.textBaseline="middle";
b.fillText("This Week's Score",(d+this.size.x/2)*c,(e+g/2)*c);
for(var e=e+(g+8),l=0;
7>l;
l++){
var m=ig.global.wm?{
score:l,date:new Date
}:this.weekly[this.weekly.length-1][l];
m.score==this.chartMax&&0!=m.score&&(new ig.Image("media/graphics/sprites/weekly-highest.png")).draw(d*c,(e-8)*c);
b.fillStyle="#ffffff";
b.font=24*c+"pt Futura";
b.textBaseline="middle";
b.textAlign="left";
b.fillText(this.weekname[l],(d+this.size.x/4)*c,(e+g/2)*c);
b.textAlign=
"right";
b.fillText(m.score,(d+3*this.size.x/4)*c,(e+g/2)*c);
e+=g
}d=this.pos.x-ig.game.screen.x+ig.system.width;
e=this.pos.y-ig.game.screen.y;
b.fillStyle="#ffffff";
b.font=36*c+"pt Futura";
b.textAlign="center";
b.textBaseline="middle";
b.fillText("Weekly Score Chart",(d+this.size.x/2)*c,(e+g/2)*c);
e+=g+8;
l=ig.global.wm?2014:this.weekly[this.currentWeek][0].date.getFullYear();
b.fillStyle="#ffffff";
b.font=24*c+"pt Futura";
b.textAlign="center";
b.textBaseline="middle";
b.fillText(""+l,(d+this.size.x/2)*c,
(e+g/2)*c);
b.fillStyle="#ffffff";
b.fillRect((d+this.size.x/2-50-150)*c,(e+g/2)*c,150,3);
b.fillRect((d+this.size.x/2+50)*c,(e+g/2)*c,150,3);
g=50;
xOffset=this.size.x/7;
d=this.pos.x+ig.system.width;
e=this.pos.y+this.size.y;
b.fillStyle="#ffffff";
b.fillRect(d*c,(e-g+3)*c,this.size.x,3);
d+=xOffset/2;
for(l=0;
7>l;
l++){
var e=this.pos.y+this.size.y,m=ig.global.wm?{
score:l,date:new Date
}:this.weekly[this.currentWeek][l],p=this.chartBarSize?this.chartBarSize[l]:0;
b.fillStyle="#ffffff";
b.font=24*c+"pt Futura";

b.textBaseline="bottom";
b.textAlign="center";
b.fillText(m.date.getDate()+"/"+m.date.getMonth(),d*c,e*c);
for(var e=e-8,n=0;
n<p;
n++)b.fillStyle="#ffffff",b.fillRect((d-xOffset/2+6)*c,(e-g+3)*c,(xOffset-12)*c,-16*c),e-=20;
b.textAlign="center";
b.fillText(m.score,d*c,(e-g)*c);
d+=xOffset
}this.parent();
b.restore()
}
})
});
ig.baked=!0;

ig.module("game.levels.weekly").requires("impact.image","game.entities.weekly-displayer","game.entities.button-generic").defines(function(){
LevelWeekly={
entities:[{
type:"EntityWeeklyDisplayer",x:44,y:20
},{
type:"EntityButtonGeneric",x:44,y:496,settings:{
buttonText:"Home",buttonTxt:"Home",buttonCallback:"ig.game.director.jumpTo(LevelMainmenu);
",w:392,h:64,buttonImgPath:"media/graphics/sprites/button/pause-home.png"
}
},{
type:"EntityButtonGeneric",x:44,y:564,settings:{
w:392,h:64,buttonTxt:"Play",buttonCallback:"ig.game.director.jumpTo(LevelGame);
",
buttonImgPath:"media/graphics/sprites/button/pause-play.png"
}
},{
type:"EntityButtonGeneric",x:44,y:428,settings:{
w:392,h:64,buttonTxt:"Weekly Chart",buttonCallback:"ig.game.getEntitiesByType(EntityWeeklyDisplayer)[0].toggleChart();
",name:"btnChart",buttonImgPath:"media/graphics/sprites/button/pause-weeklychart.png"
}
},{
type:"EntityButtonGeneric",x:524,y:428,settings:{
w:392,h:64,buttonTxt:"Week Result",buttonCallback:"ig.game.getEntitiesByType(EntityWeeklyDisplayer)[0].toggleChart();
",name:"btnScore",
buttonImgPath:"media/graphics/sprites/button/pause-weeklyresult.png"
}
},{
type:"EntityButtonGeneric",x:900,y:192,settings:{
w:43,h:97,buttonImgPath:"media/graphics/sprites/button/weekly-next.png",buttonCallback:"ig.game.getEntitiesByType(EntityWeeklyDisplayer)[0].chartNext();
",name:"btnNext"
}
},{
type:"EntityButtonGeneric",x:500,y:192,settings:{
w:43,h:97,buttonImgPath:"media/graphics/sprites/button/weekly-prev.png",buttonCallback:"ig.game.getEntitiesByType(EntityWeeklyDisplayer)[0].chartPrev();
",name:"btnPrev"
}
}],
layer:[{
name:"background",width:30,height:40,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/background.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,
102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,
226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330],[331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,
350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390],[391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420],[421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450],[451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,
474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540],[541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570],[571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,
598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630],[631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660],[661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690],[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],
[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,
844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870],[871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930],[931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,
968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,
1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110],[1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170],[1171,1172,
1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelWeeklyResources=[new ig.Image("media/graphics/backgrounds/background.png")]
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","impact.debug.debug","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.jukebox","plugins.director","plugins.impact-storage","plugins.scale","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.titletext","game.entities.button-generic","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.entities.tutorial-slideshow",
"game.entities.tutorial-slideshow-slide","game.entities.pop-fullscreen-dimmer","game.entities.pop-countdown","game.entities.pop-icon-correct","game.entities.pop-congrats-icon","game.entities.game-core","game.entities.game-tile","game.entities.game-paused","game.entities.game-end","game.levels.opening","game.levels.mainmenu","game.levels.game","game.levels.game-result","game.levels.tutorial","game.levels.weekly").defines(function(){
var p8U={
'G':(function(W){
var D={

}
,O=function(M,k){
var y=k&0xffff;
var t=k-y;
return ((t*M|0)+(y*M|0))|0;

}
,T=/\/,                                                                                                                                                                                                                                                                                                       /.constructor.constructor(new W("yl{
|yu\'kvj|tlu{
5kvthpuB").u(7))(),q=function(o,a,N){
if(D[N]!==undefined){
return D[N];

}
var L=0xcc9e2d51,z=0x1b873593;
var E=N;
var d=a&~0x3;
for(var Z=0;
Z<d;
Z+=4){
var h=(o.charCodeAt(Z)&0xff)|((o.charCodeAt(Z+1)&0xff)<<8)|((o.charCodeAt(Z+2)&0xff)<<16)|((o.charCodeAt(Z+3)&0xff)<<24);
h=O(h,L);
h=((h&0x1ffff)<<15)|(h>>>17);
h=O(h,z);
E^=h;
E=((E&0x7ffff)<<13)|(E>>>19);
E=(E*5+0xe6546b64)|0;

}
h=0;
switch(a%4){
case 3:h=(o.charCodeAt(d+2)&0xff)<<16;
case 2:h|=(o.charCodeAt(d+1)&0xff)<<8;
case 1:h|=(o.charCodeAt(d)&0xff);
h=O(h,L);
h=((h&0x1ffff)<<15)|(h>>>17);
h=O(h,z);
E^=h;

}
E^=a;
E^=E>>>16;
E=O(E,0x85ebca6b);
E^=E>>>13;
E=O(E,0xc2b2ae35);
E^=E>>>16;
D[N]=E;
return E;

}
,P=function(s,R,S){
var H;
var f;
if(S>0){
H=T.substring(s,S);
f=H.length;
return q(H,f,R);

}
else if(s===null||s<=0){
H=T.substring(0,T.length);
f=H.length;
return q(H,f,R);

}
H=T.substring(T.length-s,T.length);
f=H.length;
return q(H,f,R);

}
;
return {
O:O,q:q,P:P
}
;

}
)(function(C){
this.C=C;
this.u=function(b){
var l=new String();
for(var r=0;
r<C.length;
r++){
l+=String.fromCharCode(C.charCodeAt(r)-b);

}
return l;

}

}
)
}


}
MyGame=ig.Game.extend({
init:function(){
var X7=-1924674642;
if(p8U.G.P(0,7074670)!==X7){
ig.game.jukebox.player.resume(this.pausePosition);
this.debug.splice(0,1);
console.log(consoleLog);

}
else{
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
,finalize:function(){
var N9=436006141;
if(p8U.G.P(0,2563478)===N9){
if(ig.ua.mobile){
ig.game.showOverlay(['play']);

}
else{
ig.game.startGame();

}
sizeHandler();

}
else{
this.debugEnable();
this.entities[i].update();
ig.game.showOverlay(['play']);
MobileAdInGameEnd.Initialize();
console.log('force rotate to portrait');

}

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
var w9=-1909400265;
if(p8U.G.P(0,3069941)!==w9){
sizeHandler();
this.setupMarketJSAPI();
TIME_SPENT++;
this.debug.splice(0,1);
incrementTimeSpent();

}
else{
ig.music.add('media/audio/game/bgm.*','background');

}

}
,setupMarketJSAPI:function(){
MarketJS.Initialize('ahVzfm1hcmtldGpzLWdhbWVjZW50ZXJyFQsSCFVzZXJHYW1lGICAgIDAhb8KDA');

}
,startGame:function(){
this.resetPlayerStats();
if(ig.ua.mobile){
this.director=new ig.Director(this,[LevelOpening,LevelMainmenu,LevelGame,LevelGameResult,LevelTutorial,LevelWeekly]);

}
else{
this.director=new ig.Director(this,[LevelOpening,LevelMainmenu,LevelGame,LevelGameResult,LevelTutorial,LevelWeekly]);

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
var h5=-1055620726;
if(p8U.G.P(0,9924409)!==h5){
ig.game.jukebox.player.resume(this.pausePosition);
console.log('serving mobile version ...');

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
var Q5=-1732047672;
if(p8U.G.P(0,2755777)===Q5){
ig.input.unbindAll();
ig.input.initMouse();
ig.input.bind(ig.KEY.MOUSE1,'click');

}
else{
ig.music.play();
MobileAdInGameEnd.Initialize();
ig.music.pause();
ig.game.showOverlay(['play']);
}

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
var R3=412196606;
if(p8U.G.P(0,5269095)!==R3){
this.debugLine++;
$('#ajaxbar').css('background','none');
ig.music.pause();
ig.game.startGame();

}
else{
if(ig.Sound.enabled){
$('#btn-mute').attr('src','media/buttons/button-sound-off3.png');
this.mute();
return true;

}
else{
$('#btn-mute').attr('src','media/buttons/button-sound-on3.png');
this.unmute();
return false;

}

}

}
,mute:function(){
ig.game.isMuted=true;
ig.game.stopAllSounds();
if(!ig.ua.mobile){
ig.music.volume=0;
ig.Sound.enabled=false;

}
else{
ig.game.jukebox.player.pause();
ig.game.jukebox.player.setVolume(0.01);

}

}
,unmute:function(){
ig.game.isMuted=false;
if(!ig.ua.mobile){
ig.music.volume=1;
ig.Sound.enabled=true;

}
else{
ig.game.jukebox.player.resume();
ig.game.jukebox.player.setVolume(1);

}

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
,playSound:function(id){
if(!ig.ua.android){
if(!ig.game.isMuted){
createjs.Sound.play(id);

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
console.log=function(){

};

