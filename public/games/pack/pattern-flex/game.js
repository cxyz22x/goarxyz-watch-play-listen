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
function d(b,j,x){
if(x===c&&1===b.nodeType)if(x="data-"+j.replace(sc,"-$1").toLowerCase(),x=b.getAttribute(x),"string"==typeof x){
try{
x="true"===x?!0:"false"===x?!1:"null"===x?null:+x+""===x?+x:tc.test(x)?e.parseJSON(x):x
}catch(d){

}e.data(b,j,x)
}else x=c;
return x
}function f(b){
for(var j in b)if(!("data"===j&&e.isEmptyObject(b[j]))&&"toJSON"!==j)return!1;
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
if(e.isFunction(j))return e.grep(b,function(b,t){
return!!j.call(b,t,b)===c
});
if(j.nodeType)return e.grep(b,function(b){
return b===j===c
});
if("string"==typeof j){
var d=e.grep(b,function(b){
return 1===b.nodeType
});
if(vc.test(j))return e.filter(j,d,!c);
j=e.filter(j,d)
}return e.grep(b,function(b){
return 0<=e.inArray(b,j)===c
})
}function r(b){
var j=rb.split("|");
b=b.createDocumentFragment();
if(b.createElement)for(;
j.length;
)b.createElement(j.pop());

return b
}function v(b,j){
if(1===j.nodeType&&e.hasData(b)){
var c,d,g;
d=e._data(b);
var f=e._data(j,d),u=d.events;
if(u)for(c in delete f.handle,f.events={

},u){
d=0;
for(g=u[c].length;
d<g;
d++)e.event.add(j,c,u[c][d])
}f.data&&(f.data=e.extend({

},f.data))
}
}function q(b,j){
var c;
1===j.nodeType&&(j.clearAttributes&&j.clearAttributes(),j.mergeAttributes&&j.mergeAttributes(b),c=j.nodeName.toLowerCase(),"object"===c?(j.parentNode&&(j.outerHTML=b.outerHTML),e.support.html5Clone&&b.innerHTML&&!e.trim(j.innerHTML)&&
(j.innerHTML=b.innerHTML)):"input"===c&&sb.test(b.type)?(j.defaultChecked=j.checked=b.checked,j.value!==b.value&&(j.value=b.value)):"option"===c?j.selected=b.defaultSelected:"input"===c||"textarea"===c?j.defaultValue=b.defaultValue:"script"===c&&j.text!==b.text&&(j.text=b.text),j.removeAttribute(e.expando))
}function s(b){
return"undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName("*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll("*"):[]
}function z(b){
sb.test(b.type)&&(b.defaultChecked=
b.checked)
}function M(b,j){
if(j in b)return j;
for(var c=j.charAt(0).toUpperCase()+j.slice(1),d=j,e=tb.length;
e--;
)if(j=tb[e]+c,j in b)return j;
return d
}function K(b,j){
return b=j||b,"none"===e.css(b,"display")||!e.contains(b.ownerDocument,b)
}function H(b,j){
for(var c,d,g=[],f=0,u=b.length;
f<u;
f++)c=b[f],c.style&&(g[f]=e._data(c,"olddisplay"),j?(!g[f]&&"none"===c.style.display&&(c.style.display=""),""===c.style.display&&K(c)&&(g[f]=e._data(c,"olddisplay",ub(c.nodeName)))):(d=O(c,"display"),!g[f]&&
"none"!==d&&e._data(c,"olddisplay",d)));
for(f=0;
f<u;
f++)if(c=b[f],c.style&&(!j||"none"===c.style.display||""===c.style.display))c.style.display=j?g[f]||"":"none";
return b
}function E(b,j,c){
return(b=wc.exec(j))?Math.max(0,b[1]-(c||0))+(b[2]||"px"):j
}function vb(b,j,c,d){
j=c===(d?"border":"content")?4:"width"===j?1:0;
for(var g=0;
4>j;
j+=2)"margin"===c&&(g+=e.css(b,c+ba[j],!0)),d?("content"===c&&(g-=parseFloat(O(b,"padding"+ba[j]))||0),"margin"!==c&&(g-=parseFloat(O(b,"border"+ba[j]+"Width"))||0)):(g+=
parseFloat(O(b,"padding"+ba[j]))||0,"padding"!==c&&(g+=parseFloat(O(b,"border"+ba[j]+"Width"))||0));
return g
}function wb(b,j,c){
var d="width"===j?b.offsetWidth:b.offsetHeight,g=!0,f=e.support.boxSizing&&"border-box"===e.css(b,"boxSizing");
if(0>=d||null==d){
d=O(b,j);
if(0>d||null==d)d=b.style[j];
if(ta.test(d))return d;
g=f&&(e.support.boxSizingReliable||d===b.style[j]);
d=parseFloat(d)||0
}return d+vb(b,j,c||(f?"border":"content"),g)+"px"
}function ub(b){
if(Sa[b])return Sa[b];
var j=e("<"+b+">").appendTo(y.body),
c=j.css("display");
j.remove();
if("none"===c||""===c){
ia=y.body.appendChild(ia||e.extend(y.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!ja||!ia.createElement)ja=(ia.contentWindow||ia.contentDocument).document,ja.write("<!doctype html><html><body>"),ja.close();
j=ja.body.appendChild(ja.createElement(b));
c=O(j,"display");
y.body.removeChild(ia)
}return Sa[b]=c,c
}function Ta(b,j,c,d){
var g;
if(e.isArray(j))e.each(j,function(j,e){
c||xc.test(b)?d(b,e):Ta(b+"["+("object"==typeof e?j:"")+"]",
e,c,d)
});
else if(!c&&"object"===e.type(j))for(g in j)Ta(b+"["+g+"]",j[g],c,d);
else d(b,j)
}function xb(b){
return function(j,c){
"string"!=typeof j&&(c=j,j="*");
var d,g,f=j.toLowerCase().split(ca),u=0,l=f.length;
if(e.isFunction(c))for(;
u<l;
u++)d=f[u],(g=/^\+/.test(d))&&(d=d.substr(1)||"*"),d=b[d]=b[d]||[],d[g?"unshift":"push"](c)
}
}function ua(b,j,x,d,e,g){
e=e||j.dataTypes[0];
g=g||{

};
g[e]=!0;
var u;
e=b[e];
for(var f=0,l=e?e.length:0,m=b===Ua;
f<l&&(m||!u);
f++)u=e[f](j,x,d),"string"==typeof u&&(!m||g[u]?
u=c:(j.dataTypes.unshift(u),u=ua(b,j,x,d,u,g)));
return(m||!u)&&!g["*"]&&(u=ua(b,j,x,d,"*",g)),u
}function yb(b,j){
var x,d,g=e.ajaxSettings.flatOptions||{

};
for(x in j)j[x]!==c&&((g[x]?b:d||(d={

}))[x]=j[x]);
d&&e.extend(!0,b,d)
}function zb(){
try{
return new b.XMLHttpRequest
}catch(t){

}
}function Ab(){
return setTimeout(function(){
va=c
},0),va=e.now()
}function Bb(b,j,c){
var d,g=0,f=wa.length,u=e.Deferred().always(function(){
delete l.elem
}),l=function(){
for(var j=va||Ab(),j=Math.max(0,D.startTime+D.duration-
j),c=1-(j/D.duration||0),d=0,x=D.tweens.length;
d<x;
d++)D.tweens[d].run(c);
return u.notifyWith(b,[D,c,j]),1>c&&x?j:(u.resolveWith(b,[D]),!1)
},D=u.promise({
elem:b,props:e.extend({

},j),opts:e.extend(!0,{
specialEasing:{

}
},c),originalProperties:j,originalOptions:c,startTime:va||Ab(),duration:c.duration,tweens:[],createTween:function(j,c){
var d=e.Tween(b,D.opts,j,c,D.opts.specialEasing[j]||D.opts.easing);
return D.tweens.push(d),d
},stop:function(j){
for(var c=0,d=j?D.tweens.length:0;
c<d;
c++)D.tweens[c].run(1);

return j?u.resolveWith(b,[D,j]):u.rejectWith(b,[D,j]),this
}
});
j=D.props;
c=D.opts.specialEasing;
var m,n,A,q;
for(d in j)if(m=e.camelCase(d),n=c[m],A=j[d],e.isArray(A)&&(n=A[1],A=j[d]=A[0]),d!==m&&(j[m]=A,delete j[d]),(q=e.cssHooks[m])&&"expand"in q)for(d in A=q.expand(A),delete j[m],A)d in j||(j[d]=A[d],c[d]=n);
else c[m]=n;
for(;
g<f;
g++)if(d=wa[g].call(D,b,j,D.opts))return d;
var r=D;
e.each(j,function(b,t){
for(var j=(oa[b]||[]).concat(oa["*"]),c=0,d=j.length;
c<d&&!j[c].call(r,b,t);
c++);

});
return e.isFunction(D.opts.start)&&
D.opts.start.call(b,D),e.fx.timer(e.extend(l,{
anim:D,queue:D.opts.queue,elem:b
})),D.progress(D.opts.progress).done(D.opts.done,D.opts.complete).fail(D.opts.fail).always(D.opts.always)
}function N(b,j,c,d,e){
return new N.prototype.init(b,j,c,d,e)
}function xa(b,j){
var c,d={
height:b
},e=0;
for(j=j?1:0;
4>e;
e+=2-j)c=ba[e],d["margin"+c]=d["padding"+c]=b;
return j&&(d.opacity=d.width=b),d
}function Cb(b){
return e.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var Db,ya,y=b.document,zc=b.location,
Ac=b.navigator,Bc=b.jQuery,Cc=b.$,Eb=Array.prototype.push,X=Array.prototype.slice,Fb=Array.prototype.indexOf,Dc=Object.prototype.toString,Va=Object.prototype.hasOwnProperty,Wa=String.prototype.trim,e=function(b,j){
return new e.fn.init(b,j,Db)
},za=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Ec=/\S/,ca=/\s+/,Fc=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Gc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Gb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Hc=/^[\],:{

}\s]*$/,Ic=/(?:^|:|,)(?:\s*\[)+/g,Jc=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,
Kc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,Lc=/^-ms-/,Mc=/-([\da-z])/gi,Nc=function(b,j){
return(j+"").toUpperCase()
},Aa=function(){
y.addEventListener?(y.removeEventListener("DOMContentLoaded",Aa,!1),e.ready()):"complete"===y.readyState&&(y.detachEvent("onreadystatechange",Aa),e.ready())
},Hb={

};
e.fn=e.prototype={
constructor:e,init:function(b,j,d){
var g,f;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&
">"===b.charAt(b.length-1)&&3<=b.length?g=[null,b,null]:g=Gc.exec(b);
if(g&&(g[1]||!j)){
if(g[1])return j=j instanceof e?j[0]:j,f=j&&j.nodeType?j.ownerDocument||j:y,b=e.parseHTML(g[1],f,!0),Gb.test(g[1])&&e.isPlainObject(j)&&this.attr.call(b,j,!0),e.merge(this,b);
if((j=y.getElementById(g[2]))&&j.parentNode){
if(j.id!==g[2])return d.find(b);
this.length=1;
this[0]=j
}return this.context=y,this.selector=b,this
}return!j||j.jquery?(j||d).find(b):this.constructor(j).find(b)
}return e.isFunction(b)?d.ready(b):
(b.selector!==c&&(this.selector=b.selector,this.context=b.context),e.makeArray(b,this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return X.call(this)
},get:function(b){
return null==b?this.toArray():0>b?this[this.length+b]:this[b]
},pushStack:function(b,j,c){
b=e.merge(this.constructor(),b);
return b.prevObject=this,b.context=this.context,"find"===j?b.selector=this.selector+(this.selector?" ":"")+c:j&&(b.selector=this.selector+"."+j+"("+c+")"),b
},each:function(b,
j){
return e.each(this,b,j)
},ready:function(b){
return e.ready.promise().done(b),this
},eq:function(b){
return b=+b,-1===b?this.slice(b):this.slice(b,b+1)
},first:function(){
return this.eq(0)
},last:function(){
return this.eq(-1)
},slice:function(){
return this.pushStack(X.apply(this,arguments),"slice",X.call(arguments).join(","))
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
var b,j,d,g,f,B,u=arguments[0]||{

},l=1,m=arguments.length,n=!1;
"boolean"==typeof u&&(n=u,u=arguments[1]||{

},l=2);
"object"!=typeof u&&!e.isFunction(u)&&(u={

});
for(m===l&&(u=this,--l);
l<m;
l++)if(null!=(b=arguments[l]))for(j in b)d=u[j],g=b[j],u!==g&&(n&&g&&(e.isPlainObject(g)||(f=e.isArray(g)))?(f?(f=!1,B=d&&e.isArray(d)?d:[]):B=d&&e.isPlainObject(d)?d:{

},u[j]=e.extend(n,B,g)):g!==c&&(u[j]=g));
return u
};
e.extend({
noConflict:function(t){
return b.$===
e&&(b.$=Cc),t&&b.jQuery===e&&(b.jQuery=Bc),e
},isReady:!1,readyWait:1,holdReady:function(b){
b?e.readyWait++:e.ready(!0)
},ready:function(b){
if(!(!0===b?--e.readyWait:e.isReady)){
if(!y.body)return setTimeout(e.ready,1);
e.isReady=!0;
!0!==b&&0<--e.readyWait||(ya.resolveWith(y,[e]),e.fn.trigger&&e(y).trigger("ready").off("ready"))
}
},isFunction:function(b){
return"function"===e.type(b)
},isArray:Array.isArray||function(b){
return"array"===e.type(b)
},isWindow:function(b){
return null!=b&&b==b.window
},isNumeric:function(b){
return!isNaN(parseFloat(b))&&
isFinite(b)
},type:function(b){
return null==b?String(b):Hb[Dc.call(b)]||"object"
},isPlainObject:function(b){
if(!b||"object"!==e.type(b)||b.nodeType||e.isWindow(b))return!1;
try{
if(b.constructor&&!Va.call(b,"constructor")&&!Va.call(b.constructor.prototype,"isPrototypeOf"))return!1
}catch(j){
return!1
}for(var d in b);
return d===c||Va.call(b,d)
},isEmptyObject:function(b){
for(var j in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,j,c){
var d;
return!b||"string"!=typeof b?null:
("boolean"==typeof j&&(c=j,j=0),j=j||y,(d=Gb.exec(b))?[j.createElement(d[1])]:(d=e.buildFragment([b],j,c?null:[]),e.merge([],(d.cacheable?e.clone(d.fragment):d.fragment).childNodes)))
},parseJSON:function(t){
if(!t||"string"!=typeof t)return null;
t=e.trim(t);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(t);
if(Hc.test(t.replace(Jc,"@").replace(Kc,"]").replace(Ic,"")))return(new Function("return "+t))();
e.error("Invalid JSON: "+t)
},parseXML:function(t){
var j,d;
if(!t||"string"!=typeof t)return null;
try{
b.DOMParser?
(d=new DOMParser,j=d.parseFromString(t,"text/xml")):(j=new ActiveXObject("Microsoft.XMLDOM"),j.async="false",j.loadXML(t))
}catch(g){
j=c
}return(!j||!j.documentElement||j.getElementsByTagName("parsererror").length)&&e.error("Invalid XML: "+t),j
},noop:function(){

},globalEval:function(t){
t&&Ec.test(t)&&(b.execScript||function(t){
b.eval.call(b,t)
})(t)
},camelCase:function(b){
return b.replace(Lc,"ms-").replace(Mc,Nc)
},nodeName:function(b,j){
return b.nodeName&&b.nodeName.toLowerCase()===j.toLowerCase()
},
each:function(b,j,d){
var g,f=0,B=b.length,u=B===c||e.isFunction(b);
if(d)if(u)for(g in b){
if(!1===j.apply(b[g],d))break
}else for(;
f<B&&!1!==j.apply(b[f++],d);
);
else if(u)for(g in b){
if(!1===j.call(b[g],g,b[g]))break
}else for(;
f<B&&!1!==j.call(b[f],f,b[f++]);
);
return b
},trim:Wa&&!Wa.call("\ufeff\u00a0")?function(b){
return null==b?"":Wa.call(b)
}:function(b){
return null==b?"":(b+"").replace(Fc,"")
},makeArray:function(b,j){
var c,d=j||[];
return null!=b&&(c=e.type(b),null==b.length||"string"===c||"function"===
c||"regexp"===c||e.isWindow(b)?Eb.call(d,b):e.merge(d,b)),d
},inArray:function(b,j,c){
var d;
if(j){
if(Fb)return Fb.call(j,b,c);
d=j.length;
for(c=c?0>c?Math.max(0,d+c):c:0;
c<d;
c++)if(c in j&&j[c]===b)return c
}return-1
},merge:function(b,j){
var d=j.length,e=b.length,g=0;
if("number"==typeof d)for(;
g<d;
g++)b[e++]=j[g];
else for(;
j[g]!==c;
)b[e++]=j[g++];
return b.length=e,b
},grep:function(b,j,c){
var d,e=[],g=0,f=b.length;
for(c=!!c;
g<f;
g++)d=!!j(b[g],g),c!==d&&e.push(b[g]);
return e
},map:function(b,j,d){
var g,
f,B=[],u=0,l=b.length;
if(b instanceof e||l!==c&&"number"==typeof l&&(0<l&&b[0]&&b[l-1]||0===l||e.isArray(b)))for(;
u<l;
u++)g=j(b[u],u,d),null!=g&&(B[B.length]=g);
else for(f in b)g=j(b[f],f,d),null!=g&&(B[B.length]=g);
return B.concat.apply([],B)
},guid:1,proxy:function(b,j){
var d,g,f;
return"string"==typeof j&&(d=b[j],j=b,b=d),e.isFunction(b)?(g=X.call(arguments,2),f=function(){
return b.apply(j,g.concat(X.call(arguments)))
},f.guid=b.guid=b.guid||e.guid++,f):c
},access:function(b,j,d,g,f,B,u){
var l,m=null==
d,n=0,q=b.length;
if(d&&"object"==typeof d){
for(n in d)e.access(b,j,n,d[n],1,B,g);
f=1
}else if(g!==c){
l=u===c&&e.isFunction(g);
m&&(l?(l=j,j=function(b,t,j){
return l.call(e(b),j)
}):(j.call(b,g),j=null));
if(j)for(;
n<q;
n++)j(b[n],d,l?g.call(b[n],n,j(b[n],d)):g,u);
f=1
}return f?b:m?j.call(b):q?j(b[0],d):B
},now:function(){
return(new Date).getTime()
}
});
e.ready.promise=function(t){
if(!ya)if(ya=e.Deferred(),"complete"===y.readyState)setTimeout(e.ready,1);
else if(y.addEventListener)y.addEventListener("DOMContentLoaded",
Aa,!1),b.addEventListener("load",e.ready,!1);
else{
y.attachEvent("onreadystatechange",Aa);
b.attachEvent("onload",e.ready);
var j=!1;
try{
j=null==b.frameElement&&y.documentElement
}catch(c){

}j&&j.doScroll&&function uc(){
if(!e.isReady){
try{
j.doScroll("left")
}catch(b){
return setTimeout(uc,50)
}e.ready()
}
}()
}return ya.promise(t)
};
e.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,j){
Hb["[object "+j+"]"]=j.toLowerCase()
});
Db=e(y);
var Ib={

};
e.Callbacks=function(b){
var j;
if("string"==
typeof b){
if(!(j=Ib[b])){
j=b;
var d=Ib[j]={

};
j=(e.each(j.split(ca),function(b,t){
d[t]=!0
}),d)
}
}else j=e.extend({

},b);
b=j;
var g,f,B,u,l,n,m=[],q=!b.once&&[],A=function(j){
g=b.memory&&j;
f=!0;
n=u||0;
u=0;
l=m.length;
for(B=!0;
m&&n<l;
n++)if(!1===m[n].apply(j[0],j[1])&&b.stopOnFalse){
g=!1;
break
}B=!1;
m&&(q?q.length&&A(q.shift()):g?m=[]:r.disable())
},r={
add:function(){
if(m){
var j=m.length;
(function yc(j){
e.each(j,function(j,c){
var d=e.type(c);
"function"===d&&(!b.unique||!r.has(c))?m.push(c):c&&c.length&&"string"!==
d&&yc(c)
})
})(arguments);
B?l=m.length:g&&(u=j,A(g))
}return this
},remove:function(){
return m&&e.each(arguments,function(b,t){
for(var j;
-1<(j=e.inArray(t,m,j));
)m.splice(j,1),B&&(j<=l&&l--,j<=n&&n--)
}),this
},has:function(b){
return-1<e.inArray(b,m)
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
},fireWith:function(b,t){
return t=t||[],t=[b,t.slice?t.slice():t],m&&(!f||q)&&
(B?q.push(t):A(t)),this
},fire:function(){
return r.fireWith(this,arguments),this
},fired:function(){
return!!f
}
};
return r
};
e.extend({
Deferred:function(b){
var j=[["resolve","done",e.Callbacks("once memory"),"resolved"],["reject","fail",e.Callbacks("once memory"),"rejected"],["notify","progress",e.Callbacks("memory")]],c="pending",d={
state:function(){
return c
},always:function(){
return g.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return e.Deferred(function(t){
e.each(j,function(j,
c){
var d=c[0],x=b[j];
g[c[1]](e.isFunction(x)?function(){
var b=x.apply(this,arguments);
b&&e.isFunction(b.promise)?b.promise().done(t.resolve).fail(t.reject).progress(t.notify):t[d+"With"](this===g?t:this,[b])
}:t[d])
});
b=null
}).promise()
},promise:function(b){
return null!=b?e.extend(b,d):d
}
},g={

};
return d.pipe=d.then,e.each(j,function(b,t){
var e=t[2],f=t[3];
d[t[1]]=e.add;
f&&e.add(function(){
c=f
},j[b^1][2].disable,j[2][2].lock);
g[t[0]]=e.fire;
g[t[0]+"With"]=e.fireWith
}),d.promise(g),b&&b.call(g,g),g
},
when:function(b){
var j=0,c=X.call(arguments),d=c.length,g=1!==d||b&&e.isFunction(b.promise)?d:0,f=1===g?b:e.Deferred(),u=function(b,t,j){
return function(c){
t[b]=this;
j[b]=1<arguments.length?X.call(arguments):c;
j===l?f.notifyWith(t,j):--g||f.resolveWith(t,j)
}
},l,m,n;
if(1<d){
l=Array(d);
m=Array(d);
for(n=Array(d);
j<d;
j++)c[j]&&e.isFunction(c[j].promise)?c[j].promise().done(u(j,n,c)).fail(f.reject).progress(u(j,m,l)):--g
}return g||f.resolveWith(n,c),f.promise()
}
});
var Oc=e,Xa,I,Ba,da,Ca,Da,P,ea,Ea,Ya,
pa,Jb,F=y.createElement("div");
F.setAttribute("className","t");
F.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";
Ba=F.getElementsByTagName("*");
da=F.getElementsByTagName("a")[0];
da.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Ba||!Ba.length)Xa={

};
else{
Ca=y.createElement("select");
Da=Ca.appendChild(y.createElement("option"));
P=F.getElementsByTagName("input")[0];
I={
leadingWhitespace:3===F.firstChild.nodeType,tbody:!F.getElementsByTagName("tbody").length,htmlSerialize:!!F.getElementsByTagName("link").length,
style:/top/.test(da.getAttribute("style")),hrefNormalized:"/a"===da.getAttribute("href"),opacity:/^0.5/.test(da.style.opacity),cssFloat:!!da.style.cssFloat,checkOn:"on"===P.value,optSelected:Da.selected,getSetAttribute:"t"!==F.className,enctype:!!y.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==y.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===y.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
P.checked=!0;
I.noCloneChecked=P.cloneNode(!0).checked;
Ca.disabled=!0;
I.optDisabled=!Da.disabled;
try{
delete F.test
}catch(Qd){
I.deleteExpando=!1
}!F.addEventListener&&F.attachEvent&&F.fireEvent&&(F.attachEvent("onclick",Jb=function(){
I.noCloneEvent=!1
}),F.cloneNode(!0).fireEvent("onclick"),F.detachEvent("onclick",Jb));
P=y.createElement("input");
P.value="t";
P.setAttribute("type","radio");
I.radioValue="t"===P.value;
P.setAttribute("checked",
"checked");
P.setAttribute("name","t");
F.appendChild(P);
ea=y.createDocumentFragment();
ea.appendChild(F.lastChild);
I.checkClone=ea.cloneNode(!0).cloneNode(!0).lastChild.checked;
I.appendChecked=P.checked;
ea.removeChild(P);
ea.appendChild(F);
if(F.attachEvent)for(Ya in{
submit:!0,change:!0,focusin:!0
})Ea="on"+Ya,(pa=Ea in F)||(F.setAttribute(Ea,"return;
"),pa="function"==typeof F[Ea]),I[Ya+"Bubbles"]=pa;
Xa=(e(function(){
var t,j,c,d,e=y.getElementsByTagName("body")[0];
e&&(t=y.createElement("div"),t.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",e.insertBefore(t,e.firstChild),j=y.createElement("div"),t.appendChild(j),j.innerHTML="<table><tr><td></td><td>t</td></tr></table>",c=j.getElementsByTagName("td"),c[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",pa=0===c[0].offsetHeight,c[0].style.display="",c[1].style.display="none",I.reliableHiddenOffsets=pa&&0===c[0].offsetHeight,j.innerHTML="",j.style.cssText="box-sizing:border-box;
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
I.boxSizing=4===j.offsetWidth,I.doesNotIncludeMarginInBodyOffset=1!==e.offsetTop,b.getComputedStyle&&(I.pixelPosition="1%"!==(b.getComputedStyle(j,null)||{

}).top,I.boxSizingReliable="4px"===(b.getComputedStyle(j,null)||{
width:"4px"
}).width,d=y.createElement("div"),d.style.cssText=j.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",d.style.marginRight=d.style.width="0",j.style.width="1px",j.appendChild(d),I.reliableMarginRight=!parseFloat((b.getComputedStyle(d,null)||{

}).marginRight)),
"undefined"!=typeof j.style.zoom&&(j.innerHTML="",j.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",I.inlineBlockNeedsLayout=3===j.offsetWidth,j.style.display="block",j.style.overflow="visible",j.innerHTML="<div></div>",j.firstChild.style.width="5px",I.shrinkWrapBlocks=3!==j.offsetWidth,t.style.zoom=1),e.removeChild(t))
}),ea.removeChild(F),Ba=da=Ca=Da=P=ea=F=null,I)
}Oc.support=Xa;
var tc=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,sc=/([A-Z])/g;

e.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(e.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(b){
return b=b.nodeType?e.cache[b[e.expando]]:b[e.expando],!!b&&!f(b)
},data:function(b,j,d,g){
if(e.acceptData(b)){
var f,l,u=e.expando,m="string"==typeof j,n=b.nodeType,q=n?e.cache:b,r=n?b[u]:b[u]&&u;
if(r&&q[r]&&(g||q[r].data)||!(m&&d===c)){
r||(n?b[u]=r=e.deletedIds.pop()||e.guid++:r=u);
q[r]||(q[r]={

},
n||(q[r].toJSON=e.noop));
if("object"==typeof j||"function"==typeof j)g?q[r]=e.extend(q[r],j):q[r].data=e.extend(q[r].data,j);
return f=q[r],g||(f.data||(f.data={

}),f=f.data),d!==c&&(f[e.camelCase(j)]=d),m?(l=f[j],null==l&&(l=f[e.camelCase(j)])):l=f,l
}
}
},removeData:function(b,j,c){
if(e.acceptData(b)){
var d,g,l,u=b.nodeType,m=u?e.cache:b,n=u?b[e.expando]:e.expando;
if(m[n]){
if(j&&(d=c?m[n]:m[n].data)){
e.isArray(j)||(j in d?j=[j]:(j=e.camelCase(j),j in d?j=[j]:j=j.split(" ")));
g=0;
for(l=j.length;
g<l;
g++)delete d[j[g]];

if(!(c?f:e.isEmptyObject)(d))return
}if(c||!(delete m[n].data,!f(m[n])))u?e.cleanData([b],!0):e.support.deleteExpando||m!=m.window?delete m[n]:m[n]=null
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
var x,g,f,l,u,m=this[0],n=0,q=null;
if(b===c){
if(this.length&&(q=e.data(m),1===m.nodeType&&!e._data(m,"parsedAttrs"))){
f=m.attributes;
for(u=f.length;
n<
u;
n++)l=f[n].name,l.indexOf("data-")||(l=e.camelCase(l.substring(5)),d(m,l,q[l]));
e._data(m,"parsedAttrs",!0)
}return q
}return"object"==typeof b?this.each(function(){
e.data(this,b)
}):(x=b.split(".",2),x[1]=x[1]?"."+x[1]:"",g=x[1]+"!",e.access(this,function(j){
if(j===c)return q=this.triggerHandler("getData"+g,[x[0]]),q===c&&m&&(q=e.data(m,b),q=d(m,b,q)),q===c&&x[1]?this.data(x[0]):q;
x[1]=j;
this.each(function(){
var c=e(this);
c.triggerHandler("setData"+g,x);
e.data(this,b,j);
c.triggerHandler("changeData"+
g,x)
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
var c=e.queue(b,j),d=c.length,g=c.shift(),f=e._queueHooks(b,j),u=function(){
e.dequeue(b,j)
};
"inprogress"===g&&(g=c.shift(),d--);
g&&("fx"===j&&c.unshift("inprogress"),delete f.stop,g.call(b,u,f));

!d&&f&&f.empty.fire()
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
var d,g=1,f=e.Deferred(),l=this,u=this.length,m=function(){
--g||f.resolveWith(l,[l])
};
"string"!=typeof b&&(j=b,b=c);
for(b=b||"fx";
u--;
)(d=e._data(l[u],b+"queueHooks"))&&d.empty&&(g++,d.empty.add(m));
return m(),f.promise(j)
}
});
var Y,Kb,Lb,Mb=/[\t\r\n]/g,Pc=/\r/g,Qc=/^(?:button|input)$/i,
Rc=/^(?:button|input|object|select|textarea)$/i,Sc=/^a(?:rea|)$/i,Nb=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Ob=e.support.getSetAttribute;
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
var j,c,d,g,f,u,l;
if(e.isFunction(b))return this.each(function(j){
e(this).addClass(b.call(this,j,this.className))
});
if(b&&"string"==typeof b){
j=b.split(ca);
c=0;
for(d=this.length;
c<d;
c++)if(g=this[c],1===g.nodeType)if(!g.className&&1===j.length)g.className=b;
else{
f=" "+g.className+" ";
u=0;
for(l=j.length;
u<l;
u++)0>f.indexOf(" "+j[u]+" ")&&(f+=j[u]+" ");
g.className=e.trim(f)
}
}return this
},removeClass:function(b){
var j,
d,g,f,l,u,m;
if(e.isFunction(b))return this.each(function(j){
e(this).removeClass(b.call(this,j,this.className))
});
if(b&&"string"==typeof b||b===c){
j=(b||"").split(ca);
u=0;
for(m=this.length;
u<m;
u++)if(g=this[u],1===g.nodeType&&g.className){
d=(" "+g.className+" ").replace(Mb," ");
f=0;
for(l=j.length;
f<l;
f++)for(;
0<=d.indexOf(" "+j[f]+" ");
)d=d.replace(" "+j[f]+" "," ");
g.className=b?e.trim(d):""
}
}return this
},toggleClass:function(b,j){
var c=typeof b,d="boolean"==typeof j;
return e.isFunction(b)?this.each(function(c){
e(this).toggleClass(b.call(this,
c,this.className,j),j)
}):this.each(function(){
if("string"===c)for(var g,f=0,u=e(this),l=j,m=b.split(ca);
g=m[f++];
)l=d?l:!u.hasClass(g),u[l?"addClass":"removeClass"](g);
else if("undefined"===c||"boolean"===c)this.className&&e._data(this,"__className__",this.className),this.className=this.className||!1===b?"":e._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var j=0,c=this.length;
j<c;
j++)if(1===this[j].nodeType&&0<=(" "+this[j].className+" ").replace(Mb," ").indexOf(b))return!0;

return!1
},val:function(b){
var j,d,g,f=this[0];
if(arguments.length)return g=e.isFunction(b),this.each(function(d){
var x,f=e(this);
if(1===this.nodeType&&(g?x=b.call(this,d,f.val()):x=b,null==x?x="":"number"==typeof x?x+="":e.isArray(x)&&(x=e.map(x,function(b){
return null==b?"":b+""
})),j=e.valHooks[this.type]||e.valHooks[this.nodeName.toLowerCase()],!j||!("set"in j)||j.set(this,x,"value")===c))this.value=x
});
if(f)return j=e.valHooks[f.type]||e.valHooks[f.nodeName.toLowerCase()],j&&"get"in j&&(d=j.get(f,
"value"))!==c?d:(d=f.value,"string"==typeof d?d.replace(Pc,""):null==d?"":d)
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
var j,c,d=b.selectedIndex,g=[],f=b.options,u="select-one"===b.type;
if(0>d)return null;
b=u?d:0;
for(c=u?d+1:f.length;
b<c;
b++)if(j=f[b],j.selected&&(e.support.optDisabled?!j.disabled:null===j.getAttribute("disabled"))&&(!j.parentNode.disabled||!e.nodeName(j.parentNode,"optgroup"))){
j=e(j).val();

if(u)return j;
g.push(j)
}return u&&!g.length&&f.length?e(f[d]).val():g
},set:function(b,j){
var c=e.makeArray(j);
return e(b).find("option").each(function(){
this.selected=0<=e.inArray(e(this).val(),c)
}),c.length||(b.selectedIndex=-1),c
}
}
},attrFn:{

},attr:function(b,j,d,g){
var f,l,u=b.nodeType;
if(b&&!(3===u||8===u||2===u)){
if(g&&e.isFunction(e.fn[j]))return e(b)[j](d);
if("undefined"==typeof b.getAttribute)return e.prop(b,j,d);
(g=1!==u||!e.isXMLDoc(b))&&(j=j.toLowerCase(),l=e.attrHooks[j]||(Nb.test(j)?Kb:
Y));
if(d!==c){
if(null===d){
e.removeAttr(b,j);
return
}return l&&"set"in l&&g&&(f=l.set(b,d,j))!==c?f:(b.setAttribute(j,d+""),d)
}return l&&"get"in l&&g&&null!==(f=l.get(b,j))?f:(f=b.getAttribute(j),null===f?c:f)
}
},removeAttr:function(b,j){
var c,d,g,f,u=0;
if(j&&1===b.nodeType)for(d=j.split(ca);
u<d.length;
u++)(g=d[u])&&(c=e.propFix[g]||g,f=Nb.test(g),f||e.attr(b,g,""),b.removeAttribute(Ob?g:c),f&&c in b&&(b[c]=!1))
},attrHooks:{
type:{
set:function(b,j){
if(Qc.test(b.nodeName)&&b.parentNode)e.error("type property can't be changed");

else if(!e.support.radioValue&&"radio"===j&&e.nodeName(b,"input")){
var c=b.value;
return b.setAttribute("type",j),c&&(b.value=c),j
}
}
},value:{
get:function(b,j){
return Y&&e.nodeName(b,"button")?Y.get(b,j):j in b?b.value:null
},set:function(b,j,c){
if(Y&&e.nodeName(b,"button"))return Y.set(b,j,c);
b.value=j
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",usemap:"useMap",
frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,j,d){
var g,f,l,u=b.nodeType;
if(b&&!(3===u||8===u||2===u))return l=1!==u||!e.isXMLDoc(b),l&&(j=e.propFix[j]||j,f=e.propHooks[j]),d!==c?f&&"set"in f&&(g=f.set(b,d,j))!==c?g:b[j]=d:f&&"get"in f&&null!==(g=f.get(b,j))?g:b[j]
},propHooks:{
tabIndex:{
get:function(b){
var j=b.getAttributeNode("tabindex");
return j&&j.specified?parseInt(j.value,10):Rc.test(b.nodeName)||Sc.test(b.nodeName)&&b.href?0:c
}
}
}
});
Kb={
get:function(b,j){
var d,
g=e.prop(b,j);
return!0===g||"boolean"!=typeof g&&(d=b.getAttributeNode(j))&&!1!==d.nodeValue?j.toLowerCase():c
},set:function(b,j,c){
var d;
return!1===j?e.removeAttr(b,c):(d=e.propFix[c]||c,d in b&&(b[d]=!0),b.setAttribute(c,c.toLowerCase())),c
}
};
Ob||(Lb={
name:!0,id:!0,coords:!0
},Y=e.valHooks.button={
get:function(b,j){
var d;
return d=b.getAttributeNode(j),d&&(Lb[j]?""!==d.value:d.specified)?d.value:c
},set:function(b,j,c){
var d=b.getAttributeNode(c);
return d||(d=y.createAttribute(c),b.setAttributeNode(d)),
d.value=j+""
}
},e.each(["width","height"],function(b,j){
e.attrHooks[j]=e.extend(e.attrHooks[j],{
set:function(b,t){
if(""===t)return b.setAttribute(j,"auto"),t
}
})
}),e.attrHooks.contenteditable={
get:Y.get,set:function(b,j,c){
""===j&&(j="false");
Y.set(b,j,c)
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
var Za=/^(?:textarea|input|select)$/i,Pb=/^([^\.]*|)(?:\.(.+)|)$/,Tc=/(?:^|\s)hover(\.\S+|)\b/,Uc=/^key/,Vc=/^(?:mouse|contextmenu)|click/,Qb=/^(?:focusinfocus|focusoutblur)$/,Rb=function(b){
return e.event.special.hover?b:b.replace(Tc,"mouseenter$1 mouseleave$1")
};
e.event={
add:function(b,j,d,g,f){
var l,u,m,n,q,r,A,p,v;
if(!(3===b.nodeType||8===b.nodeType||!j||!d||!(l=e._data(b)))){
d.handler&&(A=d,d=A.handler,f=A.selector);

d.guid||(d.guid=e.guid++);
(m=l.events)||(l.events=m={

});
(u=l.handle)||(l.handle=u=function(b){
return"undefined"!=typeof e&&(!b||e.event.triggered!==b.type)?e.event.dispatch.apply(u.elem,arguments):c
},u.elem=b);
j=e.trim(Rb(j)).split(" ");
for(l=0;
l<j.length;
l++){
n=Pb.exec(j[l])||[];
q=n[1];
r=(n[2]||"").split(".").sort();
v=e.event.special[q]||{

};
q=(f?v.delegateType:v.bindType)||q;
v=e.event.special[q]||{

};
n=e.extend({
type:q,origType:n[1],data:g,handler:d,guid:d.guid,selector:f,needsContext:f&&e.expr.match.needsContext.test(f),
namespace:r.join(".")
},A);
p=m[q];
if(!p&&(p=m[q]=[],p.delegateCount=0,!v.setup||!1===v.setup.call(b,g,r,u)))b.addEventListener?b.addEventListener(q,u,!1):b.attachEvent&&b.attachEvent("on"+q,u);
v.add&&(v.add.call(b,n),n.handler.guid||(n.handler.guid=d.guid));
f?p.splice(p.delegateCount++,0,n):p.push(n);
e.event.global[q]=!0
}b=null
}
},global:{

},remove:function(b,j,c,d,g){
var f,u,l,m,n,q,r,p,v,s,z=e.hasData(b)&&e._data(b);
if(z&&(r=z.events)){
j=e.trim(Rb(j||"")).split(" ");
for(f=0;
f<j.length;
f++)if(u=Pb.exec(j[f])||
[],l=m=u[1],u=u[2],l){
p=e.event.special[l]||{

};
l=(d?p.delegateType:p.bindType)||l;
v=r[l]||[];
n=v.length;
u=u?RegExp("(^|\\.)"+u.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(q=0;
q<v.length;
q++)s=v[q],(g||m===s.origType)&&(!c||c.guid===s.guid)&&(!u||u.test(s.namespace))&&(!d||d===s.selector||"**"===d&&s.selector)&&(v.splice(q--,1),s.selector&&v.delegateCount--,p.remove&&p.remove.call(b,s));
0===v.length&&n!==v.length&&((!p.teardown||!1===p.teardown.call(b,u,z.handle))&&e.removeEvent(b,
l,z.handle),delete r[l])
}else for(l in r)e.event.remove(b,l+j[f],c,d,!0);
e.isEmptyObject(r)&&(delete z.handle,e.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(t,j,d,g){
if(!d||3!==d.nodeType&&8!==d.nodeType){
var f,l,u,m,n,q,r,A=t.type||t;
m=[];
if(!Qb.test(A+e.event.triggered)&&(0<=A.indexOf("!")&&(A=A.slice(0,-1),f=!0),0<=A.indexOf(".")&&(m=A.split("."),A=m.shift(),m.sort()),d&&!e.event.customEvent[A]||e.event.global[A]))if(t="object"==typeof t?t[e.expando]?
t:new e.Event(A,t):new e.Event(A),t.type=A,t.isTrigger=!0,t.exclusive=f,t.namespace=m.join("."),t.namespace_re=t.namespace?RegExp("(^|\\.)"+m.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,m=0>A.indexOf(":")?"on"+A:"",d){
if(t.result=c,t.target||(t.target=d),j=null!=j?e.makeArray(j):[],j.unshift(t),n=e.event.special[A]||{

},!(n.trigger&&!1===n.trigger.apply(d,j))){
r=[[d,n.bindType||A]];
if(!g&&!n.noBubble&&!e.isWindow(d)){
l=n.delegateType||A;
f=Qb.test(l+A)?d:d.parentNode;
for(u=d;
f;
f=f.parentNode)r.push([f,l]),
u=f;
u===(d.ownerDocument||y)&&r.push([u.defaultView||u.parentWindow||b,l])
}for(l=0;
l<r.length&&!t.isPropagationStopped();
l++)f=r[l][0],t.type=r[l][1],(q=(e._data(f,"events")||{

})[t.type]&&e._data(f,"handle"))&&q.apply(f,j),(q=m&&f[m])&&e.acceptData(f)&&q.apply&&!1===q.apply(f,j)&&t.preventDefault();
return t.type=A,!g&&!t.isDefaultPrevented()&&(!n._default||!1===n._default.apply(d.ownerDocument,j))&&("click"!==A||!e.nodeName(d,"a"))&&e.acceptData(d)&&m&&d[A]&&("focus"!==A&&"blur"!==A||0!==t.target.offsetWidth)&&
!e.isWindow(d)&&(u=d[m],u&&(d[m]=null),e.event.triggered=A,d[A](),e.event.triggered=c,u&&(d[m]=u)),t.result
}
}else for(l in d=e.cache,d)d[l].events&&d[l].events[A]&&e.event.trigger(t,j,d[l].handle.elem,!0)
}
},dispatch:function(t){
t=e.event.fix(t||b.event);
var j,d,g,f,l,u,m=(e._data(this,"events")||{

})[t.type]||[],n=m.delegateCount,q=X.call(arguments),r=!t.exclusive&&!t.namespace,A=e.event.special[t.type]||{

},p=[];
q[0]=t;
t.delegateTarget=this;
if(!(A.preDispatch&&!1===A.preDispatch.call(this,t))){
if(n&&
(!t.button||"click"!==t.type))for(d=t.target;
d!=this;
d=d.parentNode||this)if(!0!==d.disabled||"click"!==t.type){
f={

};
l=[];
for(j=0;
j<n;
j++)g=m[j],u=g.selector,f[u]===c&&(f[u]=g.needsContext?0<=e(u,this).index(d):e.find(u,this,null,[d]).length),f[u]&&l.push(g);
l.length&&p.push({
elem:d,matches:l
})
}m.length>n&&p.push({
elem:this,matches:m.slice(n)
});
for(j=0;
j<p.length&&!t.isPropagationStopped();
j++){
f=p[j];
t.currentTarget=f.elem;
for(d=0;
d<f.matches.length&&!t.isImmediatePropagationStopped();
d++)if(g=f.matches[d],
r||!t.namespace&&!g.namespace||t.namespace_re&&t.namespace_re.test(g.namespace))t.data=g.data,t.handleObj=g,g=((e.event.special[g.origType]||{

}).handle||g.handler).apply(f.elem,q),g!==c&&(t.result=g,!1===g&&(t.preventDefault(),t.stopPropagation()))
}return A.postDispatch&&A.postDispatch.call(this,t),t.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,j){
return null==b.which&&(b.which=null!=j.charCode?j.charCode:j.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,j){
var d,e,g,f=j.button,l=j.fromElement;
return null==b.pageX&&null!=j.clientX&&(d=b.target.ownerDocument||y,e=d.documentElement,g=d.body,b.pageX=j.clientX+(e&&e.scrollLeft||g&&g.scrollLeft||0)-(e&&e.clientLeft||
g&&g.clientLeft||0),b.pageY=j.clientY+(e&&e.scrollTop||g&&g.scrollTop||0)-(e&&e.clientTop||g&&g.clientTop||0)),!b.relatedTarget&&l&&(b.relatedTarget=l===b.target?j.toElement:l),!b.which&&f!==c&&(b.which=f&1?1:f&2?3:f&4?2:0),b
}
},fix:function(b){
if(b[e.expando])return b;
var j,c,d=b,g=e.event.fixHooks[b.type]||{

},f=g.props?this.props.concat(g.props):this.props;
b=e.Event(d);
for(j=f.length;
j;
)c=f[--j],b[c]=d[c];
return b.target||(b.target=d.srcElement||y),3===b.target.nodeType&&(b.target=b.target.parentNode),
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
e.removeEvent=y.removeEventListener?function(b,j,c){
b.removeEventListener&&b.removeEventListener(j,c,!1)
}:function(b,j,c){
j="on"+j;
b.detachEvent&&("undefined"==typeof b[j]&&(b[j]=null),b.detachEvent(j,c))
};
e.Event=function(b,j){
if(this instanceof e.Event)b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?l:g):this.type=b,j&&e.extend(this,j),this.timeStamp=b&&b.timeStamp||e.now(),
this[e.expando]=!0;
else return new e.Event(b,j)
};
e.Event.prototype={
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

e.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(b,j){
e.event.special[b]={
delegateType:j,bindType:j,handle:function(b){
var c,d=b.relatedTarget,t=b.handleObj;
if(!d||d!==this&&!e.contains(this,d))b.type=t.origType,c=t.handler.apply(this,arguments),b.type=j;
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
if(Za.test(this.nodeName)){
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
Za.test(b.nodeName)&&!e._data(b,"_change_attached")&&(e.event.add(b,"change._change",function(b){
this.parentNode&&!b.isSimulated&&!b.isTrigger&&
e.event.simulate("change",this.parentNode,b,!0)
}),e._data(b,"_change_attached",!0))
})
},handle:function(b){
var j=b.target;
if(this!==j||b.isSimulated||b.isTrigger||"radio"!==j.type&&"checkbox"!==j.type)return b.handleObj.handler.apply(this,arguments)
},teardown:function(){
return e.event.remove(this,"._change"),!Za.test(this.nodeName)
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
0===c++&&y.addEventListener(b,d,!0)
},teardown:function(){
0===--c&&y.removeEventListener(b,d,!0)
}
}
});
e.fn.extend({
on:function(b,j,d,f,l){
var m,u;
if("object"==typeof b){
"string"!=typeof j&&(d=d||j,j=c);
for(u in b)this.on(u,j,d,b[u],l);
return this
}null==d&&null==f?(f=j,d=j=c):null==f&&("string"==typeof j?(f=d,d=c):(f=d,d=j,j=c));
if(!1===f)f=g;
else if(!f)return this;
return 1===l&&(m=f,f=function(b){
return e().off(b),m.apply(this,arguments)
},f.guid=m.guid||(m.guid=e.guid++)),this.each(function(){
e.event.add(this,
b,f,d,j)
})
},one:function(b,j,c,d){
return this.on(b,j,c,d,1)
},off:function(b,j,d){
var f,l;
if(b&&b.preventDefault&&b.handleObj)return f=b.handleObj,e(b.delegateTarget).off(f.namespace?f.origType+"."+f.namespace:f.origType,f.selector,f.handler),this;
if("object"==typeof b){
for(l in b)this.off(l,j,b[l]);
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
},trigger:function(b,j){
return this.each(function(){
e.event.trigger(b,j,this)
})
},triggerHandler:function(b,j){
if(this[0])return e.event.trigger(b,j,this[0],!0)
},toggle:function(b){
var j=arguments,c=
b.guid||e.guid++,d=0,g=function(c){
var g=(e._data(this,"lastToggle"+b.guid)||0)%d;
return e._data(this,"lastToggle"+b.guid,g+1),c.preventDefault(),j[g].apply(this,arguments)||!1
};
for(g.guid=c;
d<j.length;
)j[d++].guid=c;
return this.click(g)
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
var Wc=b,C=function(b,c,d,e){
d=d||[];
c=c||U;
var g,f,l,m,n=c.nodeType;
if(!b||"string"!=typeof b)return d;
if(1!==n&&9!==n)return[];
l=Fa(c);
if(!l&&!e&&(g=Xc.exec(b)))if(m=g[1])if(9===n){
f=c.getElementById(m);
if(!f||!f.parentNode)return d;
if(f.id===m)return d.push(f),d
}else{
if(c.ownerDocument&&
(f=c.ownerDocument.getElementById(m))&&Sb(c,f)&&f.id===m)return d.push(f),d
}else{
if(g[2])return ka.apply(d,la.call(c.getElementsByTagName(b),0)),d;
if((m=g[3])&&Tb&&c.getElementsByClassName)return ka.apply(d,la.call(c.getElementsByClassName(m),0)),d
}return $a(b.replace(Ga,"$1"),c,d,e,l)
},qa=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===b
}
},Ub=function(b){
return function(c){
var d=c.nodeName.toLowerCase();
return("input"===d||"button"===d)&&c.type===b
}
},fa=function(b){
return V(function(c){
return c=
+c,V(function(d,e){
for(var g,f=b([],d.length,c),l=f.length;
l--;
)d[g=f[l]]&&(d[g]=!(e[g]=d[g]))
})
})
},Ha=function(b,c,d){
if(b===c)return d;
for(b=b.nextSibling;
b;
){
if(b===c)return-1;
b=b.nextSibling
}return 1
},Ja=function(b,c){
var d,e,g,f,l,m,n;
if(l=Vb[L][b])return c?0:l.slice(0);
l=b;
m=[];
for(n=J.preFilter;
l;
){
if(!d||(e=Yc.exec(l)))e&&(l=l.slice(e[0].length)),m.push(g=[]);
d=!1;
if(e=Zc.exec(l))g.push(d=new Wb(e.shift())),l=l.slice(d.length),d.type=e[0].replace(Ga," ");
for(f in J.filter)(e=Ia[f].exec(l))&&
(!n[f]||(e=n[f](e,U,!0)))&&(g.push(d=new Wb(e.shift())),l=l.slice(d.length),d.type=f,d.matches=e);
if(!d)break
}return c?l.length:l?C.error(b):Vb(b,m).slice(0)
},bb=function(b,c,d){
var e=c.dir,g=d&&"parentNode"===c.dir,f=$c++;
return c.first?function(c,j,d){
for(;
c=c[e];
)if(g||1===c.nodeType)return b(c,j,d)
}:function(c,j,d){
if(d)for(;
c=c[e];
){
if((g||1===c.nodeType)&&b(c,j,d))return c
}else for(var l,x=ra+" "+f+" ",m=x+ab;
c=c[e];
)if(g||1===c.nodeType){
if((l=c[L])===m)return c.sizset;
if("string"==typeof l&&
0===l.indexOf(x)){
if(c.sizset)return c
}else{
c[L]=m;
if(b(c,j,d))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},cb=function(b){
return 1<b.length?function(c,d,e){
for(var g=b.length;
g--;
)if(!b[g](c,d,e))return!1;
return!0
}:b[0]
},Ka=function(b,c,d,e,g){
for(var f,l=[],m=0,n=b.length,q=null!=c;
m<n;
m++)if(f=b[m])if(!d||d(f,e,g))l.push(f),q&&c.push(m);
return l
},db=function(b,c,d,e,g,f){
return e&&!e[L]&&(e=db(e)),g&&!g[L]&&(g=db(g,f)),V(function(f,l,m,n){
if(!f||!g){
var B,q,r=[],p=[],v=l.length;
if(!(q=f)){
q=c||"*";
var s=
m.nodeType?[m]:m,z=[];
B=0;
for(var y=s.length;
B<y;
B++)C(q,s[B],z,f);
q=z
}s=b&&(f||!c)?Ka(q,r,b,m,n):q;
z=d?g||(f?b:v||e)?[]:l:s;
d&&d(s,z,m,n);
if(e){
q=Ka(z,p);
e(q,[],m,n);
for(m=q.length;
m--;
)if(B=q[m])z[p[m]]=!(s[p[m]]=B)
}if(f)for(m=b&&z.length;
m--;
){
if(B=z[m])f[r[m]]=!(l[r[m]]=B)
}else z=Ka(z===l?z.splice(v,z.length):z),g?g(null,l,z,n):ka.apply(l,z)
}
})
},eb=function(b){
var c,d,e,g=b.length,f=J.relative[b[0].type];
d=f||J.relative[" "];
for(var l=f?1:0,m=bb(function(b){
return b===c
},d,!0),n=bb(function(b){
return-1<
Xb.call(c,b)
},d,!0),q=[function(b,d,t){
return!f&&(t||d!==La)||((c=d).nodeType?m(b,d,t):n(b,d,t))
}];
l<g;
l++)if(d=J.relative[b[l].type])q=[bb(cb(q),d)];
else{
d=J.filter[b[l].type].apply(null,b[l].matches);
if(d[L]){
for(e=++l;
e<g&&!J.relative[b[e].type];
e++);
return db(1<l&&cb(q),1<l&&b.slice(0,l-1).join("").replace(Ga,"$1"),d,l<e&&eb(b.slice(l,e)),e<g&&eb(b=b.slice(e)),e<g&&b.join(""))
}q.push(d)
}return cb(q)
},$a=function(b,c,d,e,g){
var f,l,m,n,q=Ja(b);
if(!e&&1===q.length){
l=q[0]=q[0].slice(0);
if(2<l.length&&
"ID"===(m=l[0]).type&&9===c.nodeType&&!g&&J.relative[l[1].type]){
c=J.find.ID(m.matches[0].replace(ga,""),c,g)[0];
if(!c)return d;
b=b.slice(l.shift().length)
}for(f=Ia.POS.test(b)?-1:l.length-1;
0<=f;
f--){
m=l[f];
if(J.relative[n=m.type])break;
if(n=J.find[n])if(e=n(m.matches[0].replace(ga,""),fb.test(l[0].type)&&c.parentNode||c,g)){
l.splice(f,1);
b=e.length&&l.join("");
if(!b)return ka.apply(d,la.call(e,0)),d;
break
}
}
}return gb(b,q)(e,c,g,d,fb.test(b)),d
},Yb=function(){

},ab,hb,J,Ma,Fa,Sb,gb,ib,sa,La,Zb=!0,
L=("sizcache"+Math.random()).replace(".",""),Wb=String,U=Wc.document,T=U.documentElement,ra=0,$c=0,ad=[].pop,ka=[].push,la=[].slice,Xb=[].indexOf||function(b){
for(var c=0,d=this.length;
c<d;
c++)if(this[c]===b)return c;
return-1
},V=function(b,c){
return b[L]=null==c||c,b
},jb=function(){
var b={

},c=[];
return V(function(d,e){
return c.push(d)>J.cacheLength&&delete b[c.shift()],b[d]=e
},b)
},$b=jb(),Vb=jb(),ac=jb(),bc="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",kb=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+bc+")|[^:]|\\\\.)*|.*))\\)|)",Ga=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Yc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,Zc=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,bd=RegExp(kb),Xc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,fb=/[\x20\t\r\n\f]*[+~]/,cd=/h\d/i,dd=/input|select|textarea|button/i,ga=/\\(?!\\)/g,
Ia={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+bc),PSEUDO:RegExp("^"+kb),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
"i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)","i")
},Z=function(b){
var c=U.createElement("div");
try{
return b(c)
}catch(d){
return!1
}finally{

}
},ed=Z(function(b){
return b.appendChild(U.createComment("")),!b.getElementsByTagName("*").length
}),fd=Z(function(b){
return b.innerHTML="<a href='#'></a>",b.firstChild&&"undefined"!==typeof b.firstChild.getAttribute&&"#"===b.firstChild.getAttribute("href")
}),
gd=Z(function(b){
b.innerHTML="<select></select>";
b=typeof b.lastChild.getAttribute("multiple");
return"boolean"!==b&&"string"!==b
}),Tb=Z(function(b){
return b.innerHTML="<div class='hidden e'></div><div class='hidden'></div>",!b.getElementsByClassName||!b.getElementsByClassName("e").length?!1:(b.lastChild.className="e",2===b.getElementsByClassName("e").length)
}),hd=Z(function(b){
b.id=L+0;
b.innerHTML="<a name='"+L+"'></a><div name='"+L+"'></div>";
T.insertBefore(b,T.firstChild);
var c=U.getElementsByName&&
U.getElementsByName(L).length===2+U.getElementsByName(L+0).length;
return hb=!U.getElementById(L),T.removeChild(b),c
});
try{
la.call(T.childNodes,0)[0].nodeType
}catch(Rd){
la=function(b){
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
Ma=C.getText=function(b){
var c,d="",e=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)d+=Ma(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[e];
e++)d+=Ma(c);
return d
};
Fa=C.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Sb=C.contains=T.contains?function(b,c){
var d=9===b.nodeType?b.documentElement:b,e=c&&c.parentNode;
return b===e||!(!e||!(1===e.nodeType&&d.contains&&d.contains(e)))
}:T.compareDocumentPosition?function(b,c){
return c&&!!(b.compareDocumentPosition(c)&16)
}:function(b,c){
for(;
c=c.parentNode;
)if(c===b)return!0;

return!1
};
C.attr=function(b,c){
var d,e=Fa(b);
return e||(c=c.toLowerCase()),(d=J.attrHandle[c])?d(b):e||gd?b.getAttribute(c):(d=b.getAttributeNode(c),d?"boolean"==typeof b[c]?b[c]?c:null:d.specified?d.value:null:null)
};
J=C.selectors={
cacheLength:50,createPseudo:V,match:Ia,attrHandle:fd?{

}:{
href:function(b){
return b.getAttribute("href",2)
},type:function(b){
return b.getAttribute("type")
}
},find:{
ID:hb?function(b,c,d){
if("undefined"!==typeof c.getElementById&&!d)return(b=c.getElementById(b))&&b.parentNode?
[b]:[]
}:function(b,c,d){
if("undefined"!==typeof c.getElementById&&!d)return(c=c.getElementById(b))?c.id===b||"undefined"!==typeof c.getAttributeNode&&c.getAttributeNode("id").value===b?[c]:void 0:[]
},TAG:ed?function(b,c){
if("undefined"!==typeof c.getElementsByTagName)return c.getElementsByTagName(b)
}:function(b,c){
var d=c.getElementsByTagName(b);
if("*"===b){
for(var e,g=[],f=0;
e=d[f];
f++)1===e.nodeType&&g.push(e);
return g
}return d
},NAME:hd&&function(b,c){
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
return b[1]=b[1].replace(ga,""),b[3]=(b[4]||b[5]||"").replace(ga,""),"~="===b[2]&&(b[3]=" "+b[3]+" "),b.slice(0,4)
},CHILD:function(b){
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||C.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&C.error(b[0]),b
},PSEUDO:function(b){
var c,d;
if(Ia.CHILD.test(b[0]))return null;
if(b[3])b[2]=b[3];
else if(c=b[4])bd.test(c)&&(d=Ja(c,!0))&&(d=c.indexOf(")",c.length-d)-c.length)&&(c=c.slice(0,d),b[0]=b[0].slice(0,d)),b[2]=c;
return b.slice(0,3)
}
},filter:{
ID:hb?function(b){
return b=b.replace(ga,""),function(c){
return c.getAttribute("id")===b
}
}:function(b){
return b=b.replace(ga,""),function(c){
return(c="undefined"!==typeof c.getAttributeNode&&
c.getAttributeNode("id"))&&c.value===b
}
},TAG:function(b){
return"*"===b?function(){
return!0
}:(b=b.replace(ga,"").toLowerCase(),function(c){
return c.nodeName&&c.nodeName.toLowerCase()===b
})
},CLASS:function(b){
var c=$b[L][b];
return c||(c=$b(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
return c.test(b.className||"undefined"!==typeof b.getAttribute&&b.getAttribute("class")||"")
}
},ATTR:function(b,c,d){
return function(e){
e=C.attr(e,b);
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
var d,e=J.pseudos[b]||J.setFilters[b.toLowerCase()]||C.error("unsupported pseudo: "+b);
return e[L]?e(c):1<e.length?(d=[b,b,"",c],J.setFilters.hasOwnProperty(b.toLowerCase())?V(function(b,d){
for(var g,t=e(b,c),f=t.length;
f--;
)g=Xb.call(b,t[f]),b[g]=!(d[g]=t[f])
}):function(b){
return e(b,0,d)
}):e
}
},pseudos:{
not:V(function(b){
var c=[],d=[],e=gb(b.replace(Ga,"$1"));

return e[L]?V(function(b,c,d,j){
j=e(b,null,j,[]);
for(var g=b.length;
g--;
)if(d=j[g])b[g]=!(c[g]=d)
}):function(b,g,t){
return c[0]=b,e(c,null,t,d),!d.pop()
}
}),has:V(function(b){
return function(c){
return 0<C(b,c).length
}
}),contains:V(function(b){
return function(c){
return-1<(c.textContent||c.innerText||Ma(c)).indexOf(b)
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
return!J.pseudos.empty(b)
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
},radio:qa("radio"),checkbox:qa("checkbox"),
file:qa("file"),password:qa("password"),image:qa("image"),submit:Ub("submit"),reset:Ub("reset"),button:function(b){
var c=b.nodeName.toLowerCase();
return"input"===c&&"button"===b.type||"button"===c
},input:function(b){
return dd.test(b.nodeName)
},focus:function(b){
var c=b.ownerDocument;
return b===c.activeElement&&(!c.hasFocus||c.hasFocus())&&(!!b.type||!!b.href)
},active:function(b){
return b===b.ownerDocument.activeElement
},first:fa(function(){
return[0]
}),last:fa(function(b,c){
return[c-1]
}),eq:fa(function(b,
c,d){
return[0>d?d+c:d]
}),even:fa(function(b,c){
for(var d=0;
d<c;
d+=2)b.push(d);
return b
}),odd:fa(function(b,c){
for(var d=1;
d<c;
d+=2)b.push(d);
return b
}),lt:fa(function(b,c,d){
for(c=0>d?d+c:d;
0<=--c;
)b.push(c);
return b
}),gt:fa(function(b,c,d){
for(d=0>d?d+c:d;
++d<c;
)b.push(d);
return b
})
}
};
ib=T.compareDocumentPosition?function(b,c){
return b===c?(sa=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return sa=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var d,e,g=[],f=[];
d=b.parentNode;
e=c.parentNode;
var l=d;
if(d===e)return Ha(b,c);
if(!d)return-1;
if(!e)return 1;
for(;
l;
)g.unshift(l),l=l.parentNode;
for(l=e;
l;
)f.unshift(l),l=l.parentNode;
d=g.length;
e=f.length;
for(l=0;
l<d&&l<e;
l++)if(g[l]!==f[l])return Ha(g[l],f[l]);
return l===d?Ha(b,f[l],-1):Ha(g[l],c,1)
};
[0,0].sort(ib);
Zb=!sa;
C.uniqueSort=function(b){
var c,d=1;
sa=Zb;
b.sort(ib);
if(sa)for(;
c=b[d];
d++)c===b[d-1]&&b.splice(d--,1);

return b
};
C.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
gb=C.compile=function(b,c){
var d,e=[],g=[],f=ac[L][b];
if(!f){
c||(c=Ja(b));
for(d=c.length;
d--;
)f=eb(c[d]),f[L]?e.push(f):g.push(f);
var l=0<e.length,m=0<g.length,n=function(b,c,d,j,f){
var t,x,q=[],r=0,B="0",p=b&&[],v=null!=f,s=La,z=b||m&&J.find.TAG("*",f&&c.parentNode||c),y=ra+=null==s?1:Math.E;
for(v&&(La=c!==U&&c,ab=n.el);
null!=(f=z[B]);
B++){
if(m&&f){
for(t=0;
x=g[t];
t++)if(x(f,c,d)){
j.push(f);
break
}v&&(ra=y,ab=
++n.el)
}l&&((f=!x&&f)&&r--,b&&p.push(f))
}r+=B;
if(l&&B!==r){
for(t=0;
x=e[t];
t++)x(p,q,c,d);
if(b){
if(0<r)for(;
B--;
)!p[B]&&!q[B]&&(q[B]=ad.call(j));
q=Ka(q)
}ka.apply(j,q);
v&&!b&&0<q.length&&1<r+e.length&&C.uniqueSort(j)
}return v&&(ra=y,La=s),p
};
d=(n.el=0,l?V(n):n);
f=ac(b,d)
}return f
};
if(U.querySelectorAll){
var cc,id=$a,jd=/'|\\/g,kd=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,W=[":focus"],Na=[":active",":focus"],Oa=T.matchesSelector||T.mozMatchesSelector||T.webkitMatchesSelector||T.oMatchesSelector||
T.msMatchesSelector;
Z(function(b){
b.innerHTML="<select><option selected=''></option></select>";
b.querySelectorAll("[selected]").length||W.push("\\[[\\x20\\t\\r\\n\\f]*(?:checked|disabled|ismap|multiple|readonly|selected|value)");
b.querySelectorAll(":checked").length||W.push(":checked")
});
Z(function(b){
b.innerHTML="<p test=''></p>";
b.querySelectorAll("[test^='']").length&&W.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:\"\"|'')");
b.innerHTML="<input type='hidden'/>";
b.querySelectorAll(":enabled").length||W.push(":enabled",
":disabled")
});
W=RegExp(W.join("|"));
$a=function(b,c,d,e,g){
if(!e&&!g&&(!W||!W.test(b))){
var f,l,m=!0,n=L;
l=c;
f=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
f=Ja(b);
(m=c.getAttribute("id"))?n=m.replace(jd,"\\$&"):c.setAttribute("id",n);
n="[id='"+n+"'] ";
for(l=f.length;
l--;
)f[l]=n+f[l].join("");
l=fb.test(b)&&c.parentNode||c;
f=f.join(",")
}if(f)try{
return ka.apply(d,la.call(l.querySelectorAll(f),0)),d
}catch(q){

}finally{
m||c.removeAttribute("id")
}
}return id(b,c,d,e,g)
};
Oa&&
(Z(function(b){
cc=Oa.call(b,"div");
try{
Oa.call(b,"[test!='']:sizzle"),Na.push("!=",kb)
}catch(c){

}
}),Na=RegExp(Na.join("|")),C.matchesSelector=function(b,c){
c=c.replace(kd,"='$1']");
if(!Fa(b)&&!Na.test(c)&&(!W||!W.test(c)))try{
var d=Oa.call(b,c);
if(d||cc||b.document&&11!==b.document.nodeType)return d
}catch(e){

}return 0<C(c,null,null,[b]).length
})
}J.pseudos.nth=J.pseudos.eq;
J.filters=Yb.prototype=J.pseudos;
J.setFilters=new Yb;
C.attr=e.attr;
e.find=C;
e.expr=C.selectors;
e.expr[":"]=e.expr.pseudos;
e.unique=
C.uniqueSort;
e.text=C.getText;
e.isXMLDoc=C.isXML;
e.contains=C.contains;
var ld=/Until$/,md=/^(?:parents|prev(?:Until|All))/,vc=/^.[^:#\[\.,]*$/,dc=e.expr.match.needsContext,nd={
children:!0,contents:!0,next:!0,prev:!0
};
e.fn.extend({
find:function(b){
var c,d,g,f,l,m,n=this;
if("string"!=typeof b)return e(b).filter(function(){
c=0;
for(d=n.length;
c<d;
c++)if(e.contains(n[c],this))return!0
});
m=this.pushStack("","find",b);
c=0;
for(d=this.length;
c<d;
c++)if(g=m.length,e.find(b,this[c],m),0<c)for(f=g;
f<m.length;
f++)for(l=
0;
l<g;
l++)if(m[l]===m[f]){
m.splice(f--,1);
break
}return m
},has:function(b){
var c,d=e(b,this),g=d.length;
return this.filter(function(){
for(c=0;
c<g;
c++)if(e.contains(this,d[c]))return!0
})
},not:function(b){
return this.pushStack(n(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(n(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?dc.test(b)?0<=e(b,this.context).index(this[0]):0<e.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,g=0,f=this.length,
l=[],m=dc.test(b)||"string"!=typeof b?e(b,c||this.context):0;
g<f;
g++)for(d=this[g];
d&&d.ownerDocument&&d!==c&&11!==d.nodeType;
){
if(m?-1<m.index(d):e.find.matchesSelector(d,b)){
l.push(d);
break
}d=d.parentNode
}return l=1<l.length?e.unique(l):l,this.pushStack(l,"closest",b)
},index:function(b){
return b?"string"==typeof b?e.inArray(this[0],e(b)):e.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var d="string"==typeof b?e(b,c):e.makeArray(b&&b.nodeType?
[b]:b),g=e.merge(this.get(),d);
return this.pushStack(m(d[0])||m(g[0])?g:e.unique(g))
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
return p(b,"nextSibling")
},prev:function(b){
return p(b,"previousSibling")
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
e.fn[b]=function(d,g){
var f=e.map(this,c,d);
return ld.test(b)||
(g=d),g&&"string"==typeof g&&(f=e.filter(g,f)),f=1<this.length&&!nd[b]?e.unique(f):f,1<this.length&&md.test(b)&&(f=f.reverse()),this.pushStack(f,b,X.call(arguments).join(","))
}
});
e.extend({
filter:function(b,c,d){
return d&&(b=":not("+b+")"),1===c.length?e.find.matchesSelector(c[0],b)?[c[0]]:[]:e.find.matches(b,c)
},dir:function(b,d,g){
var f=[];
for(b=b[d];
b&&9!==b.nodeType&&(g===c||1!==b.nodeType||!e(b).is(g));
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
var rb="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",od=/ jQuery\d+="(?:null|\d+)"/g,lb=/^\s+/,ec=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,fc=/<([\w:]+)/,pd=/<tbody/i,qd=/<|&#?\w+;
/,rd=/<(?:script|style|link)/i,sd=/<(?:script|object|embed|option|style)/i,mb=RegExp("<(?:"+rb+")[\\s/>]","i"),sb=/^(?:checkbox|radio)$/,
gc=/checked\s*(?:[^=]|=\s*.checked.)/i,td=/\/(java|ecma)script/i,ud=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,S={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},hc=r(y),nb=hc.appendChild(y.createElement("div"));
S.optgroup=
S.option;
S.tbody=S.tfoot=S.colgroup=S.caption=S.thead;
S.th=S.td;
e.support.htmlSerialize||(S._default=[1,"X<div>","</div>"]);
e.fn.extend({
text:function(b){
return e.access(this,function(b){
return b===c?e.text(this):this.empty().append((this[0]&&this[0].ownerDocument||y).createTextNode(b))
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
if(!m(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this)
});
if(arguments.length){
var b=e.clean(arguments);
return this.pushStack(e.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!m(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this.nextSibling)
});
if(arguments.length){
var b=e.clean(arguments);
return this.pushStack(e.merge(this,b),"after",this.selector)
}
},remove:function(b,c){
for(var d,g=0;
null!=(d=this[g]);
g++)if(!b||e.filter(b,[d]).length)!c&&1===d.nodeType&&(e.cleanData(d.getElementsByTagName("*")),e.cleanData([d])),d.parentNode&&d.parentNode.removeChild(d);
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

},g=0,f=this.length;
if(b===c)return 1===d.nodeType?d.innerHTML.replace(od,""):c;
if("string"==typeof b&&!rd.test(b)&&(e.support.htmlSerialize||!mb.test(b))&&(e.support.leadingWhitespace||!lb.test(b))&&
!S[(fc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(ec,"<$1></$2>");
try{
for(;
g<f;
g++)d=this[g]||{

},1===d.nodeType&&(e.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(l){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return m(this[0])?this.length?this.pushStack(e(e.isFunction(b)?b():b),"replaceWith",b):this:e.isFunction(b)?this.each(function(c){
var d=e(this),g=d.html();
d.replaceWith(b.call(this,c,g))
}):("string"!=typeof b&&(b=e(b).detach()),this.each(function(){
var c=
this.nextSibling,d=this.parentNode;
e(this).remove();
c?e(c).before(b):e(d).append(b)
}))
},detach:function(b){
return this.remove(b,!0)
},domManip:function(b,d,g){
b=[].concat.apply([],b);
var f,l,m,n=0,q=b[0],r=[],p=this.length;
if(!e.support.checkClone&&1<p&&"string"==typeof q&&gc.test(q))return this.each(function(){
e(this).domManip(b,d,g)
});
if(e.isFunction(q))return this.each(function(f){
var l=e(this);
b[0]=q.call(this,f,d?l.html():c);
l.domManip(b,d,g)
});
if(this[0]){
f=e.buildFragment(b,this,r);
m=f.fragment;

l=m.firstChild;
1===m.childNodes.length&&(m=l);
if(l){
d=d&&e.nodeName(l,"tr");
for(f=f.cacheable||p-1;
n<p;
n++)g.call(d&&e.nodeName(this[n],"table")?this[n].getElementsByTagName("tbody")[0]||this[n].appendChild(this[n].ownerDocument.createElement("tbody")):this[n],n===f?m:e.clone(m,!0,!0))
}m=l=null;
r.length&&e.each(r,function(b,c){
c.src?e.ajax?e.ajax({
url:c.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):e.error("no ajax"):e.globalEval((c.text||c.textContent||c.innerHTML||"").replace(ud,
""));
c.parentNode&&c.parentNode.removeChild(c)
})
}return this
}
});
e.buildFragment=function(b,d,g){
var f,l,m,n=b[0];
return d=d||y,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof n&&512>n.length&&d===y&&"<"===n.charAt(0)&&!sd.test(n)&&(e.support.checkClone||!gc.test(n))&&(e.support.html5Clone||!mb.test(n))&&(l=!0,f=e.fragments[n],m=f!==c),f||(f=d.createDocumentFragment(),e.clean(b,d,f,g),l&&(e.fragments[n]=m&&f)),{
fragment:f,cacheable:l
}
};
e.fragments={

};
e.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
e.fn[b]=function(d){
var g,f=0,l=[];
d=e(d);
var m=d.length;
g=1===this.length&&this[0].parentNode;
if((null==g||g&&11===g.nodeType&&1===g.childNodes.length)&&1===m)return d[c](this[0]),this;
for(;
f<m;
f++)g=(0<f?this.clone(!0):this).get(),e(d[f])[c](g),l=l.concat(g);
return this.pushStack(l,b,d.selector)
}
});
e.extend({
clone:function(b,c,d){
var g,f,l,m;
e.support.html5Clone||e.isXMLDoc(b)||!mb.test("<"+b.nodeName+
">")?m=b.cloneNode(!0):(nb.innerHTML=b.outerHTML,nb.removeChild(m=nb.firstChild));
if((!e.support.noCloneEvent||!e.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!e.isXMLDoc(b)){
q(b,m);
g=s(b);
f=s(m);
for(l=0;
g[l];
++l)f[l]&&q(g[l],f[l])
}if(c&&(v(b,m),d)){
g=s(b);
f=s(m);
for(l=0;
g[l];
++l)v(g[l],f[l])
}return m
},clean:function(b,c,d,g){
var f,l,m,n,q,p,v,A=c===y&&hc,s=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=y;
for(f=0;
null!=(m=b[f]);
f++)if("number"==typeof m&&(m+=""),m){
if("string"==
typeof m)if(qd.test(m)){
A=A||r(c);
p=c.createElement("div");
A.appendChild(p);
m=m.replace(ec,"<$1></$2>");
l=(fc.exec(m)||["",""])[1].toLowerCase();
n=S[l]||S._default;
q=n[0];
for(p.innerHTML=n[1]+m+n[2];
q--;
)p=p.lastChild;
if(!e.support.tbody){
q=pd.test(m);
n="table"===l&&!q?p.firstChild&&p.firstChild.childNodes:"<table>"===n[1]&&!q?p.childNodes:[];
for(l=n.length-1;
0<=l;
--l)e.nodeName(n[l],"tbody")&&!n[l].childNodes.length&&n[l].parentNode.removeChild(n[l])
}!e.support.leadingWhitespace&&lb.test(m)&&p.insertBefore(c.createTextNode(lb.exec(m)[0]),
p.firstChild);
m=p.childNodes;
p.parentNode.removeChild(p)
}else m=c.createTextNode(m);
m.nodeType?s.push(m):e.merge(s,m)
}p&&(m=p=A=null);
if(!e.support.appendChecked)for(f=0;
null!=(m=s[f]);
f++)e.nodeName(m,"input")?z(m):"undefined"!=typeof m.getElementsByTagName&&e.grep(m.getElementsByTagName("input"),z);
if(d){
b=function(b){
if(!b.type||td.test(b.type))return g?g.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(f=0;
null!=(m=s[f]);
f++)if(!e.nodeName(m,"script")||!b(m))d.appendChild(m),
"undefined"!=typeof m.getElementsByTagName&&(v=e.grep(e.merge([],m.getElementsByTagName("script")),b),s.splice.apply(s,[f+1,0].concat(v)),f+=v.length)
}return s
},cleanData:function(b,c){
for(var d,g,f,l,m=0,n=e.expando,q=e.cache,r=e.support.deleteExpando,p=e.event.special;
null!=(f=b[m]);
m++)if(c||e.acceptData(f))if(d=(g=f[n])&&q[g]){
if(d.events)for(l in d.events)p[l]?e.event.remove(f,l):e.removeEvent(f,l,d.handle);
q[g]&&(delete q[g],r?delete f[n]:f.removeAttribute?f.removeAttribute(n):f[n]=null,e.deletedIds.push(g))
}
}
});

var Pa,aa;
e.uaMatch=function(b){
b=b.toLowerCase();
b=/(chrome)[ \/]([\w.]+)/.exec(b)||/(webkit)[ \/]([\w.]+)/.exec(b)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(b)||/(msie) ([\w.]+)/.exec(b)||0>b.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(b)||[];
return{
browser:b[1]||"",version:b[2]||"0"
}
};
Pa=e.uaMatch(Ac.userAgent);
aa={

};
Pa.browser&&(aa[Pa.browser]=!0,aa.version=Pa.version);
aa.chrome?aa.webkit=!0:aa.webkit&&(aa.safari=!0);
e.browser=aa;
e.sub=function(){
function b(c,d){
return new b.fn.init(c,
d)
}e.extend(!0,b,this);
b.superclass=this;
b.fn=b.prototype=this();
b.fn.constructor=b;
b.sub=this.sub;
b.fn.init=function(d,g){
return g&&g instanceof e&&!(g instanceof b)&&(g=b(g)),e.fn.init.call(this,d,g,c)
};
b.fn.init.prototype=b.fn;
var c=b(y);
return b
};
var O,ia,ja,ob=/alpha\([^)]*\)/i,vd=/opacity=([^)]*)/,wd=/^(top|right|bottom|left)$/,xd=/^(none|table(?!-c[ea]).+)/,ic=/^margin/,wc=RegExp("^("+za+")(.*)$","i"),ta=RegExp("^("+za+")(?!px)[a-z%]+$","i"),yd=RegExp("^([-+])=("+za+")","i"),Sa={

},zd={
position:"absolute",
visibility:"hidden",display:"block"
},jc={
letterSpacing:0,fontWeight:400
},ba=["Top","Right","Bottom","Left"],tb=["Webkit","O","Moz","ms"],Ad=e.fn.toggle;
e.fn.extend({
css:function(b,d){
return e.access(this,function(b,d,g){
return g!==c?e.style(b,d,g):e.css(b,d)
},b,d,1<arguments.length)
},show:function(){
return H(this,!0)
},hide:function(){
return H(this)
},toggle:function(b,c){
var d="boolean"==typeof b;
return e.isFunction(b)&&e.isFunction(c)?Ad.apply(this,arguments):this.each(function(){
(d?b:K(this))?e(this).show():
e(this).hide()
})
}
});
e.extend({
cssHooks:{
opacity:{
get:function(b,c){
if(c){
var d=O(b,"opacity");
return""===d?"1":d
}
}
}
},cssNumber:{
fillOpacity:!0,fontWeight:!0,lineHeight:!0,opacity:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0
},cssProps:{
"float":e.support.cssFloat?"cssFloat":"styleFloat"
},style:function(b,d,g,f){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var l,m,n,q=e.camelCase(d),r=b.style;
d=e.cssProps[q]||(e.cssProps[q]=M(r,q));
n=e.cssHooks[d]||e.cssHooks[q];
if(g===c)return n&&"get"in n&&(l=n.get(b,
!1,f))!==c?l:r[d];
m=typeof g;
"string"===m&&(l=yd.exec(g))&&(g=(l[1]+1)*l[2]+parseFloat(e.css(b,d)),m="number");
if(!(null==g||"number"===m&&isNaN(g)))if("number"===m&&!e.cssNumber[q]&&(g+="px"),!n||!("set"in n)||(g=n.set(b,g,f))!==c)try{
r[d]=g
}catch(p){

}
}
},css:function(b,d,g,f){
var l,m,n,q=e.camelCase(d);
return d=e.cssProps[q]||(e.cssProps[q]=M(b.style,q)),n=e.cssHooks[d]||e.cssHooks[q],n&&"get"in n&&(l=n.get(b,!0,f)),l===c&&(l=O(b,d)),"normal"===l&&d in jc&&(l=jc[d]),g||f!==c?(m=parseFloat(l),g||
e.isNumeric(m)?m||0:l):l
},swap:function(b,c,d){
var g,e={

};
for(g in c)e[g]=b.style[g],b.style[g]=c[g];
d=d.call(b);
for(g in c)b.style[g]=e[g];
return d
}
});
b.getComputedStyle?O=function(c,d){
var g,f,l,m,n=b.getComputedStyle(c,null),q=c.style;
return n&&(g=n[d],""===g&&!e.contains(c.ownerDocument,c)&&(g=e.style(c,d)),ta.test(g)&&ic.test(d)&&(f=q.width,l=q.minWidth,m=q.maxWidth,q.minWidth=q.maxWidth=q.width=g,g=n.width,q.width=f,q.minWidth=l,q.maxWidth=m)),g
}:y.documentElement.currentStyle&&(O=function(b,
c){
var d,g,e=b.currentStyle&&b.currentStyle[c],f=b.style;
return null==e&&f&&f[c]&&(e=f[c]),ta.test(e)&&!wd.test(c)&&(d=f.left,g=b.runtimeStyle&&b.runtimeStyle.left,g&&(b.runtimeStyle.left=b.currentStyle.left),f.left="fontSize"===c?"1em":e,e=f.pixelLeft+"px",f.left=d,g&&(b.runtimeStyle.left=g)),""===e?"auto":e
});
e.each(["height","width"],function(b,c){
e.cssHooks[c]={
get:function(b,d,g){
if(d)return 0===b.offsetWidth&&xd.test(O(b,"display"))?e.swap(b,zd,function(){
return wb(b,c,g)
}):wb(b,c,g)
},set:function(b,
d,g){
return E(b,d,g?vb(b,c,g,e.support.boxSizing&&"border-box"===e.css(b,"boxSizing")):0)
}
}
});
e.support.opacity||(e.cssHooks.opacity={
get:function(b,c){
return vd.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var d=b.style,g=b.currentStyle,f=e.isNumeric(c)?"alpha(opacity="+100*c+")":"",l=g&&g.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===e.trim(l.replace(ob,""))&&d.removeAttribute&&(d.removeAttribute("filter"),g&&!g.filter)))d.filter=
ob.test(l)?l.replace(ob,f):l+" "+f
}
});
e(function(){
e.support.reliableMarginRight||(e.cssHooks.marginRight={
get:function(b,c){
return e.swap(b,{
display:"inline-block"
},function(){
if(c)return O(b,"marginRight")
})
}
});
!e.support.pixelPosition&&e.fn.position&&e.each(["top","left"],function(b,c){
e.cssHooks[c]={
get:function(b,d){
if(d){
var g=O(b,c);
return ta.test(g)?e(b).position()[c]+"px":g
}
}
}
})
});
e.expr&&e.expr.filters&&(e.expr.filters.hidden=function(b){
return 0===b.offsetWidth&&0===b.offsetHeight||!e.support.reliableHiddenOffsets&&
"none"===(b.style&&b.style.display||O(b,"display"))
},e.expr.filters.visible=function(b){
return!e.expr.filters.hidden(b)
});
e.each({
margin:"",padding:"",border:"Width"
},function(b,c){
e.cssHooks[b+c]={
expand:function(d){
var g="string"==typeof d?d.split(" "):[d],e={

};
for(d=0;
4>d;
d++)e[b+ba[d]+c]=g[d]||g[d-2]||g[0];
return e
}
};
ic.test(b)||(e.cssHooks[b+c].set=E)
});
var Bd=/%20/g,xc=/\[\]$/,kc=/\r?\n/g,Cd=/^(?:color|date|datetime|datetime-local|email|hidden|month|number|password|range|search|tel|text|time|url|week)$/i,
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
name:c.name,value:b.replace(kc,"\r\n")
}
}):{
name:c.name,value:d.replace(kc,"\r\n")
}
}).get()
}
});

e.param=function(b,d){
var g,f=[],l=function(b,c){
c=e.isFunction(c)?c():null==c?"":c;
f[f.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=e.ajaxSettings&&e.ajaxSettings.traditional);
if(e.isArray(b)||b.jquery&&!e.isPlainObject(b))e.each(b,function(){
l(this.name,this.value)
});
else for(g in b)Ta(g,b[g],d,l);
return f.join("&").replace(Bd,"+")
};
var ma,ha,Ed=/#.*$/,Fd=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Gd=/^(?:GET|HEAD)$/,Hd=/^\/\//,lc=/\?/,Id=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Jd=/([?&])_=[^&]*/,mc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,nc=e.fn.load,Ua={

},oc={

},pc=["*/"]+["*"];
try{
ha=zc.href
}catch(Sd){
ha=y.createElement("a"),ha.href="",ha=ha.href
}ma=mc.exec(ha.toLowerCase())||[];
e.fn.load=function(b,d,g){
if("string"!=typeof b&&nc)return nc.apply(this,arguments);
if(!this.length)return this;
var f,l,m,n=this,q=b.indexOf(" ");
return 0<=q&&(f=b.slice(q,b.length),b=b.slice(0,q)),e.isFunction(d)?(g=d,d=c):d&&"object"==typeof d&&(l="POST"),e.ajax({
url:b,type:l,dataType:"html",
data:d,complete:function(b,c){
g&&n.each(g,m||[b.responseText,c,b])
}
}).done(function(b){
m=arguments;
n.html(f?e("<div>").append(b.replace(Id,"")).find(f):b)
}),this
};
e.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
e.fn[c]=function(b){
return this.on(c,b)
}
});
e.each(["get","post"],function(b,d){
e[d]=function(b,g,f,l){
return e.isFunction(g)&&(l=l||f,f=g,g=c),e.ajax({
type:d,url:b,data:g,success:f,dataType:l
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
return c?yb(b,e.ajaxSettings):(c=b,b=e.ajaxSettings),yb(b,c),b
},ajaxSettings:{
url:ha,isLocal:/^(?:about|app|app\-storage|.+\-extension|file|res|widget):$/.test(ma[1]),global:!0,type:"GET",contentType:"application/x-www-form-urlencoded;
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
},ajaxPrefilter:xb(Ua),ajaxTransport:xb(oc),ajax:function(b,d){
function g(b,d,j,m){
var t,r,v,x,B,D=d;
if(2!==F){
F=2;
q&&clearTimeout(q);
n=c;
l=m||"";
G.readyState=0<b?4:0;
if(j){
x=s;
m=G;
var R,C,H,J,L=x.contents,I=x.dataTypes,O=x.responseFields;
for(C in O)C in j&&(m[O[C]]=j[C]);
for(;
"*"===I[0];
)I.shift(),
R===c&&(R=x.mimeType||m.getResponseHeader("content-type"));
if(R)for(C in L)if(L[C]&&L[C].test(R)){
I.unshift(C);
break
}if(I[0]in j)H=I[0];
else{
for(C in j){
if(!I[0]||x.converters[C+" "+I[0]]){
H=C;
break
}J||(J=C)
}H=H||J
}x=j=H?(H!==I[0]&&I.unshift(H),j[H]):void 0
}if(200<=b&&300>b||304===b)if(s.ifModified&&(B=G.getResponseHeader("Last-Modified"),B&&(e.lastModified[f]=B),B=G.getResponseHeader("Etag"),B&&(e.etag[f]=B)),304===b)D="notmodified",t=!0;
else{
var Q;
a:{
t=s;
r=x;
var N,D=t.dataTypes.slice();
j=D[0];
R=
{

};
C=0;
t.dataFilter&&(r=t.dataFilter(r,t.dataType));
if(D[1])for(Q in t.converters)R[Q.toLowerCase()]=t.converters[Q];
for(;
v=D[++C];
)if("*"!==v){
if("*"!==j&&j!==v){
Q=R[j+" "+v]||R["* "+v];
if(!Q)for(N in R)if(B=N.split(" "),B[1]===v&&(Q=R[j+" "+B[0]]||R["* "+B[0]])){
!0===Q?Q=R[N]:!0!==R[N]&&(v=B[0],D.splice(C--,0,v));
break
}if(!0!==Q)if(Q&&t["throws"])r=Q(r);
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
}t=Q;
D=t.state;

r=t.data;
v=t.error;
t=!v
}else if(v=D,!D||b)D="error",0>b&&(b=0);
G.status=b;
G.statusText=(d||D)+"";
t?E.resolveWith(z,[r,D,G]):E.rejectWith(z,[G,D,v]);
G.statusCode(M);
M=c;
p&&y.trigger("ajax"+(t?"Success":"Error"),[G,s,t?r:v]);
K.fireWith(z,[G,D]);
p&&(y.trigger("ajaxComplete",[G,s]),--e.active||e.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var f,l,m,n,q,r,p,v,s=e.ajaxSetup({

},d),z=s.context||s,y=z!==s&&(z.nodeType||z instanceof e)?e(z):e.event,E=e.Deferred(),K=e.Callbacks("once memory"),
M=s.statusCode||{

},C={

},H={

},F=0,J="canceled",G={
readyState:0,setRequestHeader:function(b,c){
if(!F){
var d=b.toLowerCase();
b=H[d]=H[d]||b;
C[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===F?l:null
},getResponseHeader:function(b){
var d;
if(2===F){
if(!m)for(m={

};
d=Fd.exec(l);
)m[d[1].toLowerCase()]=d[2];
d=m[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return F||(s.mimeType=b),this
},abort:function(b){
return b=b||J,n&&n.abort(b),g(0,b),this
}
};
E.promise(G);
G.success=G.done;

G.error=G.fail;
G.complete=K.add;
G.statusCode=function(b){
if(b){
var c;
if(2>F)for(c in b)M[c]=[M[c],b[c]];
else c=b[G.status],G.always(c)
}return this
};
s.url=((b||s.url)+"").replace(Ed,"").replace(Hd,ma[1]+"//");
s.dataTypes=e.trim(s.dataType||"*").toLowerCase().split(ca);
null==s.crossDomain&&(r=mc.exec(s.url.toLowerCase())||!1,s.crossDomain=r&&r.join(":")+(r[3]?"":"http:"===r[1]?80:443)!==ma.join(":")+(ma[3]?"":"http:"===ma[1]?80:443));
s.data&&s.processData&&"string"!=typeof s.data&&(s.data=e.param(s.data,
s.traditional));
ua(Ua,s,d,G);
if(2===F)return G;
p=s.global;
s.type=s.type.toUpperCase();
s.hasContent=!Gd.test(s.type);
p&&0===e.active++&&e.event.trigger("ajaxStart");
if(!s.hasContent&&(s.data&&(s.url+=(lc.test(s.url)?"&":"?")+s.data,delete s.data),f=s.url,!1===s.cache)){
r=e.now();
var L=s.url.replace(Jd,"$1_="+r);
s.url=L+(L===s.url?(lc.test(s.url)?"&":"?")+"_="+r:"")
}(s.data&&s.hasContent&&!1!==s.contentType||d.contentType)&&G.setRequestHeader("Content-Type",s.contentType);
s.ifModified&&(f=f||s.url,
e.lastModified[f]&&G.setRequestHeader("If-Modified-Since",e.lastModified[f]),e.etag[f]&&G.setRequestHeader("If-None-Match",e.etag[f]));
G.setRequestHeader("Accept",s.dataTypes[0]&&s.accepts[s.dataTypes[0]]?s.accepts[s.dataTypes[0]]+("*"!==s.dataTypes[0]?", "+pc+";
 q=0.01":""):s.accepts["*"]);
for(v in s.headers)G.setRequestHeader(v,s.headers[v]);
if(!s.beforeSend||!1!==s.beforeSend.call(z,G,s)&&2!==F){
J="abort";
for(v in{
success:1,error:1,complete:1
})G[v](s[v]);
if(n=ua(oc,s,d,G)){
G.readyState=1;
p&&y.trigger("ajaxSend",
[G,s]);
s.async&&0<s.timeout&&(q=setTimeout(function(){
G.abort("timeout")
},s.timeout));
try{
F=1,n.send(C,g)
}catch(I){
if(2>F)g(-1,I);
else throw I;

}
}else g(-1,"No Transport");
return G
}return G.abort()
},active:0,lastModified:{

},etag:{

}
});
var qc=[],Kd=/\?/,Qa=/(=)\?(?=&|$)|\?\?/,Ld=e.now();
e.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var b=qc.pop()||e.expando+"_"+Ld++;
return this[b]=!0,b
}
});
e.ajaxPrefilter("json jsonp",function(d,g,f){
var l,m,n,q=d.data,r=d.url,p=!1!==d.jsonp,s=p&&Qa.test(r),
v=p&&!s&&"string"==typeof q&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Qa.test(q);
if("jsonp"===d.dataTypes[0]||s||v)return l=d.jsonpCallback=e.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,m=b[l],s?d.url=r.replace(Qa,"$1"+l):v?d.data=q.replace(Qa,"$1"+l):p&&(d.url+=(Kd.test(r)?"&":"?")+d.jsonp+"="+l),d.converters["script json"]=function(){
return n||e.error(l+" was not called"),n[0]
},d.dataTypes[0]="json",b[l]=function(){
n=arguments
},f.always(function(){
b[l]=
m;
d[l]&&(d.jsonpCallback=g.jsonpCallback,qc.push(l));
n&&e.isFunction(m)&&m(n[0]);
n=m=c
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
var d,g=
y.head||y.getElementsByTagName("head")[0]||y.documentElement;
return{
send:function(e,f){
d=y.createElement("script");
d.async="async";
b.scriptCharset&&(d.charset=b.scriptCharset);
d.src=b.url;
d.onload=d.onreadystatechange=function(b,e){
if(e||!d.readyState||/loaded|complete/.test(d.readyState))d.onload=d.onreadystatechange=null,g&&d.parentNode&&g.removeChild(d),d=c,e||f(200,"success")
};
g.insertBefore(d,g.firstChild)
},abort:function(){
d&&d.onload(0,1)
}
}
}
});
var na,pb=b.ActiveXObject?function(){
for(var b in na)na[b](0,
1)
}:!1,Md=0;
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
var qb=e.ajaxSettings.xhr();
e.extend(e.support,{
ajax:!!qb,cors:!!qb&&"withCredentials"in qb
});
e.support.ajax&&e.ajaxTransport(function(d){
if(!d.crossDomain||e.support.cors){
var g;
return{
send:function(f,l){
var m,n,q=d.xhr();
d.username?q.open(d.type,d.url,d.async,d.username,d.password):q.open(d.type,d.url,d.async);
if(d.xhrFields)for(n in d.xhrFields)q[n]=
d.xhrFields[n];
d.mimeType&&q.overrideMimeType&&q.overrideMimeType(d.mimeType);
!d.crossDomain&&!f["X-Requested-With"]&&(f["X-Requested-With"]="XMLHttpRequest");
try{
for(n in f)q.setRequestHeader(n,f[n])
}catch(r){

}q.send(d.hasContent&&d.data||null);
g=function(b,f){
var n,r,p,s,v;
try{
if(g&&(f||4===q.readyState))if(g=c,m&&(q.onreadystatechange=e.noop,pb&&delete na[m]),f)4!==q.readyState&&q.abort();
else{
n=q.status;
p=q.getAllResponseHeaders();
s={

};
(v=q.responseXML)&&v.documentElement&&(s.xml=v);
try{
s.text=
q.responseText
}catch(x){

}try{
r=q.statusText
}catch(z){
r=""
}!n&&d.isLocal&&!d.crossDomain?n=s.text?200:404:1223===n&&(n=204)
}
}catch(B){
f||l(-1,B)
}s&&l(n,r,s,p)
};
d.async?4===q.readyState?setTimeout(g,0):(m=++Md,pb&&(na||(na={

},e(b).unload(pb)),na[m]=g),q.onreadystatechange=g):g()
},abort:function(){
g&&g(0,1)
}
}
}
});
var va,Ra,Nd=/^(?:toggle|show|hide)$/,Od=RegExp("^(?:([-+])=|)("+za+")([a-z%]*)$","i"),Pd=/queueHooks$/,wa=[function(b,c,d){
var g,f,l,m,n,q,r=this,s=b.style,p={

},v=[],z=b.nodeType&&K(b);
d.queue||
(n=e._queueHooks(b,"fx"),null==n.unqueued&&(n.unqueued=0,q=n.empty.fire,n.empty.fire=function(){
n.unqueued||q()
}),n.unqueued++,r.always(function(){
r.always(function(){
n.unqueued--;
e.queue(b,"fx").length||n.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[s.overflow,s.overflowX,s.overflowY],"inline"===e.css(b,"display")&&"none"===e.css(b,"float")&&(!e.support.inlineBlockNeedsLayout||"inline"===ub(b.nodeName)?s.display="inline-block":s.zoom=1));
d.overflow&&(s.overflow="hidden",
e.support.shrinkWrapBlocks||r.done(function(){
s.overflow=d.overflow[0];
s.overflowX=d.overflow[1];
s.overflowY=d.overflow[2]
}));
for(g in c)f=c[g],Nd.exec(f)&&(delete c[g],f!==(z?"hide":"show")&&v.push(g));
if(f=v.length){
l=e._data(b,"fxshow")||e._data(b,"fxshow",{

});
z?e(b).show():r.done(function(){
e(b).hide()
});
r.done(function(){
var c;
e.removeData(b,"fxshow",!0);
for(c in p)e.style(b,c,p[c])
});
for(g=0;
g<f;
g++)c=v[g],m=r.createTween(c,z?l[c]:0),p[c]=l[c]||e.style(b,c),c in l||(l[c]=m.start,z&&(m.end=m.start,
m.start="width"===c||"height"===c?1:0))
}
}],oa={
"*":[function(b,c){
var d,g,f=this.createTween(b,c),l=Od.exec(c),m=f.cur(),n=+m||0,q=1,r=20;
if(l){
d=+l[2];
g=l[3]||(e.cssNumber[b]?"":"px");
if("px"!==g&&n){
n=e.css(f.elem,b,!0)||d||1;
do q=q||".5",n/=q,e.style(f.elem,b,n+g);
while(q!==(q=f.cur()/m)&&1!==q&&--r)
}f.unit=g;
f.start=n;
f.end=l[1]?n+(l[1]+1)*d:d
}return f
}]
};
e.Animation=e.extend(Bb,{
tweener:function(b,c){
e.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,g=0,f=b.length;
g<f;
g++)d=b[g],oa[d]=oa[d]||
[],oa[d].unshift(c)
},prefilter:function(b,c){
c?wa.unshift(b):wa.push(b)
}
});
e.Tween=N;
N.prototype={
constructor:N,init:function(b,c,d,g,f,l){
this.elem=b;
this.prop=d;
this.easing=f||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=g;
this.unit=l||(e.cssNumber[d]?"":"px")
},cur:function(){
var b=N.propHooks[this.prop];
return b&&b.get?b.get(this):N.propHooks._default.get(this)
},run:function(b){
var c,d=N.propHooks[this.prop];
return this.options.duration?this.pos=c=e.easing[this.easing](b,this.options.duration*
b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),d&&d.set?d.set(this):N.propHooks._default.set(this),this
}
};
N.prototype.init.prototype=N.prototype;
N.propHooks={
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
N.propHooks.scrollTop=N.propHooks.scrollLeft={
set:function(b){
b.elem.nodeType&&b.elem.parentNode&&(b.elem[b.prop]=b.now)
}
};
e.each(["toggle","show","hide"],function(b,c){
var d=e.fn[c];
e.fn[c]=function(g,f,l){
return null==g||"boolean"==typeof g||!b&&e.isFunction(g)&&e.isFunction(f)?d.apply(this,arguments):this.animate(xa(c,!0),g,f,l)
}
});
e.fn.extend({
fadeTo:function(b,c,d,g){
return this.filter(K).css("opacity",
0).show().end().animate({
opacity:c
},b,d,g)
},animate:function(b,c,d,g){
var f=e.isEmptyObject(b),l=e.speed(c,d,g);
c=function(){
var c=Bb(this,e.extend({

},b),l);
f&&c.stop(!0)
};
return f||!1===l.queue?this.each(c):this.queue(l.queue,c)
},stop:function(b,d,g){
var f=function(b){
var c=b.stop;
delete b.stop;
c(g)
};
return"string"!=typeof b&&(g=d,d=b,b=c),d&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,d=null!=b&&b+"queueHooks",j=e.timers,l=e._data(this);
if(d)l[d]&&l[d].stop&&f(l[d]);
else for(d in l)l[d]&&
l[d].stop&&Pd.test(d)&&f(l[d]);
for(d=j.length;
d--;
)j[d].elem===this&&(null==b||j[d].queue===b)&&(j[d].anim.stop(g),c=!1,j.splice(d,1));
(c||!g)&&e.dequeue(this,b)
})
}
});
e.each({
slideDown:xa("show"),slideUp:xa("hide"),slideToggle:xa("toggle"),fadeIn:{
opacity:"show"
},fadeOut:{
opacity:"hide"
},fadeToggle:{
opacity:"toggle"
}
},function(b,c){
e.fn[b]=function(b,d,g){
return this.animate(c,b,d,g)
}
});
e.speed=function(b,c,d){
var g=b&&"object"==typeof b?e.extend({

},b):{
complete:d||!d&&c||e.isFunction(b)&&b,duration:b,
easing:d&&c||c&&!e.isFunction(c)&&c
};
g.duration=e.fx.off?0:"number"==typeof g.duration?g.duration:g.duration in e.fx.speeds?e.fx.speeds[g.duration]:e.fx.speeds._default;
if(null==g.queue||!0===g.queue)g.queue="fx";
return g.old=g.complete,g.complete=function(){
e.isFunction(g.old)&&g.old.call(this);
g.queue&&e.dequeue(this,g.queue)
},g
};
e.easing={
linear:function(b){
return b
},swing:function(b){
return 0.5-Math.cos(b*Math.PI)/2
}
};
e.timers=[];
e.fx=N.prototype.init;
e.fx.tick=function(){
for(var b,c=e.timers,
d=0;
d<c.length;
d++)b=c[d],!b()&&c[d]===b&&c.splice(d--,1);
c.length||e.fx.stop()
};
e.fx.timer=function(b){
b()&&e.timers.push(b)&&!Ra&&(Ra=setInterval(e.fx.tick,e.fx.interval))
};
e.fx.interval=13;
e.fx.stop=function(){
clearInterval(Ra);
Ra=null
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
var d,g,f,l,m,n,q,r={
top:0,left:0
},s=this[0],p=s&&s.ownerDocument;
if(p)return(g=p.body)===s?e.offset.bodyOffset(s):(d=p.documentElement,e.contains(d,s)?("undefined"!=typeof s.getBoundingClientRect&&(r=s.getBoundingClientRect()),f=Cb(p),l=d.clientTop||g.clientTop||0,m=d.clientLeft||g.clientLeft||0,n=f.pageYOffset||d.scrollTop,q=f.pageXOffset||d.scrollLeft,{
top:r.top+n-l,left:r.left+q-m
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
var g=e.css(b,"position");
"static"===g&&(b.style.position="relative");
var f=e(b),l=f.offset(),m=e.css(b,"top"),n=e.css(b,"left"),q={

},r={

},s,p;
("absolute"===g||"fixed"===g)&&-1<e.inArray("auto",[m,n])?(r=f.position(),s=r.top,p=r.left):(s=parseFloat(m)||0,p=parseFloat(n)||0);
e.isFunction(c)&&(c=c.call(b,d,l));
null!=
c.top&&(q.top=c.top-l.top+s);
null!=c.left&&(q.left=c.left-l.left+p);
"using"in c?c.using.call(b,q):f.css(q)
}
};
e.fn.extend({
position:function(){
if(this[0]){
var b=this[0],c=this.offsetParent(),d=this.offset(),g=rc.test(c[0].nodeName)?{
top:0,left:0
}:c.offset();
return d.top-=parseFloat(e.css(b,"marginTop"))||0,d.left-=parseFloat(e.css(b,"marginLeft"))||0,g.top+=parseFloat(e.css(c[0],"borderTopWidth"))||0,g.left+=parseFloat(e.css(c[0],"borderLeftWidth"))||0,{
top:d.top-g.top,left:d.left-g.left
}
}
},offsetParent:function(){
return this.map(function(){
for(var b=
this.offsetParent||y.body;
b&&!rc.test(b.nodeName)&&"static"===e.css(b,"position");
)b=b.offsetParent;
return b||y.body
})
}
});
e.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,d){
var g=/Y/.test(d);
e.fn[b]=function(f){
return e.access(this,function(b,f,l){
var m=Cb(b);
if(l===c)return m?d in m?m[d]:m.document.documentElement[f]:b[f];
m?m.scrollTo(g?e(m).scrollLeft():l,g?l:e(m).scrollTop()):b[f]=l
},b,f,arguments.length,null)
}
});
e.each({
Height:"height",Width:"width"
},function(b,d){
e.each({
padding:"inner"+
b,content:d,"":"outer"+b
},function(g,f){
e.fn[f]=function(f,l){
var m=arguments.length&&(g||"boolean"!=typeof f),n=g||(!0===f||!0===l?"margin":"border");
return e.access(this,function(d,g,f){
var l;
return e.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(l=d.documentElement,Math.max(d.body["scroll"+b],l["scroll"+b],d.body["offset"+b],l["offset"+b],l["client"+b])):f===c?e.css(d,g,f,n):e.style(d,g,f,n)
},d,m?f:c,m,null)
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

"true"===getQueryVariable("webview")?($(window).focus(function(){
ig.ua.mobile&&ig.game.resumeGame();
ig.game&&ig.game.pressMute()
}),$(window).blur(function(){
ig.game&&ig.game.pressMute()
})):(window.onfocus=function(){
ig.ua.mobile&&ig.game.resumeGame();
ig.game&&ig.game.pressMute()
},window.onblur=function(){
ig.game&&ig.game.pressMute()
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
var l=document.createElement("object");

l.id="jukebox-flashstream-"+this.id;
l.setAttribute("type","application/x-shockwave-flash");
l.setAttribute("classid","clsid:d27cdb6e-ae6d-11cf-96b8-444553540000");
l.setAttribute("width","0");
l.setAttribute("height","0");
g.movie=d+"?x="+(Date.now?Date.now():+new Date);
g.flashvars=b.join("&amp;
");
for(f in g)b=document.createElement("param"),b.setAttribute("name",f),b.setAttribute("value",g[f]),l.appendChild(b);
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
d,f,g=0,l=c.length;
g<l;
g++)if(f=c[g].e,c[g].m.length&&"object"===typeof c[g].m)for(var m=0,p=c[g].m.length;
m<p;
m++)if(d=c[g].m[m],""!==b.canPlayType(d)){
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
}catch(n){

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
var f,s,p,M,K=l,H,E=g[b];
E&&"object"===typeof E&&"function"===typeof E.toJSON&&(E=E.toJSON(b));
"function"===typeof n&&(E=n.call(g,b,E));
switch(typeof E){
case "string":return c(E);
case "number":return isFinite(E)?String(E):"null";
case "boolean":case "null":return String(E);

case "object":if(!E)return"null";
l+=m;
H=[];
if("[object Array]"===Object.prototype.toString.apply(E)){
M=E.length;
for(f=0;
f<M;
f+=1)H[f]=d(f,E)||"null";
p=0===H.length?"[]":l?"[\n"+l+H.join(",\n"+l)+"\n"+K+"]":"["+H.join(",")+"]";
l=K;
return p
}if(n&&"object"===typeof n){
M=n.length;
for(f=0;
f<M;
f+=1)s=n[f],"string"===typeof s&&(p=d(s,E))&&H.push(c(s)+(l?": ":":")+p)
}else for(s in E)Object.hasOwnProperty.call(E,s)&&(p=d(s,E))&&H.push(c(s)+(l?": ":":")+p);
p=0===H.length?"{

}":l?"{
\n"+l+H.join(",\n"+l)+"\n"+
K+"
}":"{
"+H.join(",")+"
}";
l=K;
return p
}
}"function"!==typeof Date.prototype.toJSON&&(Date.prototype.toJSON=function(){
return isFinite(this.valueOf())?this.getUTCFullYear()+"-"+b(this.getUTCMonth()+1)+"-"+b(this.getUTCDate())+"T"+b(this.getUTCHours())+":"+b(this.getUTCMinutes())+":"+b(this.getUTCSeconds())+"Z":null
},String.prototype.toJSON=Number.prototype.toJSON=Boolean.prototype.toJSON=function(){
return this.valueOf()
});
var f=/[\u0000\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,
g=/[\\\"\x00-\x1f\x7f-\x9f\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,l,m,p={
"\b":"\\b","\t":"\\t","\n":"\\n","\f":"\\f","\r":"\\r",'"':'\\"',"\\":"\\\\"
},n;
"function"!==typeof JSON.stringify&&(JSON.stringify=function(b,c,g){
var f;
m=l="";
if("number"===typeof g)for(f=0;
f<g;
f+=1)m+=" ";
else"string"===typeof g&&(m=g);
if((n=c)&&"function"!==typeof c&&("object"!==typeof c||"number"!==typeof c.length))throw Error("JSON.stringify");
return d("",{
"":b
})
});

"function"!==typeof JSON.parse&&(JSON.parse=function(b,c){
function d(b,g){
var f,l,m=b[g];
if(m&&"object"===typeof m)for(f in m)Object.hasOwnProperty.call(m,f)&&(l=d(m,f),void 0!==l?m[f]=l:delete m[f]);
return c.call(b,g,m)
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
if(b.preloadHash[c])for(var d=0,f=b.preloadHash[c].length;
d<f;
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
for(var d=0,f=c.length;
d<f;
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
function(c,d,f,p){
c=b.registerSound(c,f,p,!1);
return null==c?!1:c
};
b.registerSound=function(d,f,m,p){
if(!b.initializeDefaultPlugins())return!1;
d instanceof Object&&(d=d.src,f=d.id,m=d.data);
var n=b.parsePath(d,"sound",f,m);
if(null==n)return!1;
null!=f&&(b.idHash[f]=n.src);
var r=null;
null!=m&&(isNaN(m.channels)?isNaN(m)||(r=parseInt(m)):r=parseInt(m.channels));
var v=b.activePlugin.register(n.src,r);
null!=v&&(null!=v.numChannels&&(r=v.numChannels),c.create(n.src,r),null==m||!isNaN(m)?m=n.data=r||c.maxPerChannel():
m.channels=n.data.channels=r||c.maxPerChannel(),null!=v.tag?n.tag=v.tag:v.src&&(n.src=v.src),null!=v.completeHandler&&(n.completeHandler=v.completeHandler),n.type=v.type);
!1!=p&&(b.preloadHash[n.src]||(b.preloadHash[n.src]=[]),b.preloadHash[n.src].push({
src:d,id:f,data:m
}),1==b.preloadHash[n.src].length&&b.activePlugin.preload(n.src,v));
return n
};
b.registerManifest=function(b){
for(var c=[],d=0,f=b.length;
d<f;
d++)c[d]=createjs.Sound.registerSound(b[d].src,b[d].id,b[d].data,b[d].preload);
return c
};

b.loadComplete=function(c){
var d=b.parsePath(c,"sound");
c=d?b.getSrcById(d.src):b.getSrcById(c);
return!0==b.preloadHash[c][0]
};
b.parsePath=function(c,d,f,p){
"string"!=typeof c&&(c=c.toString());
c=c.split(b.DELIMITER);
d={
type:d||"sound",id:f,data:p
};
f=b.getCapabilities();
p=0;
for(var n=c.length;
p<n;
p++){
var r=c[p],v=r.match(b.FILE_PATTERN);
if(null==v)return!1;
var q=v[4],v=v[5];
if(f[v]&&-1<b.SUPPORTED_EXTENSIONS.indexOf(v))return d.name=q,d.src=r,d.extension=v,d
}return null
};
b.play=function(c,d,f,p,
n,r,v){
c=b.createInstance(c);
b.playInstance(c,d,f,p,n,r,v)||c.playFailed();
return c
};
b.createInstance=function(d){
if(!b.initializeDefaultPlugins())return b.defaultSoundInstance;
var f=b.parsePath(d,"sound");
d=f?b.getSrcById(f.src):b.getSrcById(d);
var f=d.lastIndexOf("."),m=d.slice(f+1);
-1!=f&&-1<b.SUPPORTED_EXTENSIONS.indexOf(m)?(c.create(d),d=b.activePlugin.create(d)):d=b.defaultSoundInstance;
d.uniqueId=b.lastId++;
return d
};
b.setVolume=function(c){
if(null==Number(c))return!1;
c=Math.max(0,Math.min(1,
c));
b.masterVolume=c;
if(!this.activePlugin||!this.activePlugin.setVolume||!this.activePlugin.setVolume(c))for(var d=this.instances,f=0,p=d.length;
f<p;
f++)d[f].setMasterVolume(c)
};
b.getVolume=function(){
return b.masterVolume
};
b.mute=function(b){
this.masterMute=b;
if(!this.activePlugin||!this.activePlugin.setMute||!this.activePlugin.setMute(b))for(var c=this.instances,d=0,f=c.length;
d<f;
d++)c[d].setMasterMute(b)
};
b.setMute=function(b){
if(null==b||void 0==b)return!1;
this.masterMute=b;
if(!this.activePlugin||
!this.activePlugin.setMute||!this.activePlugin.setMute(b))for(var c=this.instances,d=0,f=c.length;
d<f;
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
b.playInstance=function(c,d,f,p,n,r,v){
d=d||b.defaultInterruptBehavior;
null==f&&(f=0);
null==p&&(p=c.getPosition());
null==n&&(n=0);
null==r&&(r=c.getVolume());
null==v&&(v=c.getPan());
if(0==f){
if(!b.beginPlaying(c,d,p,n,r,v))return!1
}else f=setTimeout(function(){
b.beginPlaying(c,
d,p,n,r,v)
},f),c.delayTimeoutId=f;
this.instances.push(c);
return!0
};
b.beginPlaying=function(b,d,f,p,n,r){
return!c.add(b,d)?!1:!b.beginPlaying(f,p,n,r)?(b=this.instances.indexOf(b),-1<b&&this.instances.splice(b,1),!1):!0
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
var f=c.get(b.src);
return null==f?!1:f.add(b,d)
};
c.remove=function(b){
var d=c.get(b.src);
if(null==d)return!1;
d.remove(b);
return!0
};
c.maxPerChannel=function(){
return f.maxDefault
};
c.get=function(b){
return c.channels[b]
};
var f=c.prototype={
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
for(var d,f,p=0,n=this.max;
p<n;
p++){
d=this.get(p);
if(null==d)return!0;
if(!(c==
b.INTERRUPT_NONE&&d.playState!=b.PLAY_FINISHED))if(0==p)f=d;
else if(d.playState==b.PLAY_FINISHED||d==b.PLAY_INTERRUPTED||d==b.PLAY_FAILED)f=d;
else if(c==b.INTERRUPT_EARLY&&d.getPosition()<f.getPosition()||c==b.INTERRUPT_LATE&&d.getPosition()>f.getPosition())f=d
}return null!=f?(f.interrupt(),this.remove(f),!0):!1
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
}function f(b){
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
for(var d=createjs.Sound.SUPPORTED_EXTENSIONS,f=createjs.Sound.EXTENSION_MAP,p=0,n=d.length;
p<n;
p++){
var r=d[p],v=f[r]||r;
b.capabilities[r]="no"!=c.canPlayType("audio/"+r)&&""!=c.canPlayType("audio/"+r)||"no"!=c.canPlayType("audio/"+v)&&""!=c.canPlayType("audio/"+v)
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
for(var d=f.get(b),p=null,n=c||this.defaultNumChannels,r=0;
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
var d=f.get(b),m=this.createTag(b);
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
f.setInstance(this.src,b);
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
},play:function(b,c,d,f,n,r){
this.cleanUp();
createjs.Sound.playInstance(this,b,c,d,
f,n,r)
},beginPlaying:function(b,c,d){
if(null==window.createjs)return-1;
var p=this.tag=f.getInstance(this.src);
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
f.tags={

};
f.get=function(b){
var c=f.tags[b];
null==c&&(c=f.tags[b]=new f(b));
return c
};
f.getInstance=function(b){
b=
f.tags[b];
return null==b?null:b.get()
};
f.setInstance=function(b,c){
var d=f.tags[b];
return null==d?null:d.set(c)
};
f.prototype={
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
src:"media/audio/play/static.ogg|media/audio/play/static.mp3",id:"static"
},{
src:"media/audio/opening/opening.ogg|media/audio/opening/opening.mp3",id:"opening"
},{
src:"media/audio/opening/kittyopening.ogg|media/audio/opening/kittyopening.mp3",id:"kittyopening"
},{
src:"media/audio/start.ogg|media/audio/start.mp3",id:"start"
},{
src:"media/audio/game/Crrect_answer3.ogg|media/audio/game/Crrect_answer3.mp3",id:"correct-answer"
},{
src:"media/audio/game/knock_wood_amp.ogg|media/audio/game/knock_wood_amp.mp3",
id:"wrong-answer"
},{
src:"media/audio/game/calendar_low.ogg|media/audio/game/calendar_low.mp3",id:"tween"
}];
createjs.Sound.registerPlugins([createjs.HTMLAudioPlugin,createjs.WebAudioPlugin]);
createjs.Sound.registerManifest(manifest)
}catch(e$$131){
console.log("soundjs"+e$$131)
}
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
var l=d.requires[g];
ig.modules[l]?ig.modules[l].loaded||(f=!1):
(f=!1,ig._loadScript(l,d.name))
}f&&d.body&&(ig._loadQueue.splice(c,1),d.loaded=!0,d.body(),b=!0,c--)
}if(b)ig._execModules();
else if(!ig.baked&&0==ig._waitForOnload&&0!=ig._loadQueue.length){
b=[];
for(c=0;
c<ig._loadQueue.length;
c++){
f=[];
l=ig._loadQueue[c].requires;
for(g=0;
g<l.length;
g++)d=ig.modules[l[g]],(!d||!d.loaded)&&f.push(l[g]);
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
var f=1,g=
{

};
b.ig.setAnimation=function(c,d){
var l=f++;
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

},f;
for(f in b)"function"==typeof b[f]&&"function"==typeof c[f]&&
m.test(b[f])?(d[f]=c[f],c[f]=function(b,c){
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
if(!l){
if(this.staticInstantiate){
var b=this.staticInstantiate.apply(this,arguments);
if(b)return b
}for(var c in this)"object"==typeof this[c]&&(this[c]=ig.copy(this[c]));
this.init&&this.init.apply(this,arguments)
}return this
}var f=this.prototype;
l=!0;
var g=new this;
l=!1;
for(var s in c)g[s]=
"function"==typeof c[s]&&"function"==typeof f[s]&&m.test(c[s])?function(b,c){
return function(){
var d=this.parent;
this.parent=f[b];
var g=c.apply(this,arguments);
this.parent=d;
return g
}
}(s,c[s]):c[s];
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
var c=this.width*b,d=this.height*b,f=ig.$new("canvas");

f.width=this.width;
f.height=this.height;
f=f.getContext("2d");
f.drawImage(this.data,0,0,this.width,this.height,0,0,this.width,this.height);
var f=f.getImageData(0,0,this.width,this.height),g=ig.$new("canvas");
g.width=c;
g.height=d;
for(var l=g.getContext("2d"),m=l.getImageData(0,0,c,d),p=0;
p<d;
p++)for(var n=0;
n<c;
n++){
var r=4*(Math.floor(p/b)*this.width+Math.floor(n/b)),v=4*(p*c+n);
m.data[v]=f.data[r];
m.data[v+1]=f.data[r+1];
m.data[v+2]=f.data[r+2];
m.data[v+3]=f.data[r+3]
}l.putImageData(m,0,0);
this.data=
g
},draw:function(b,c,d,f,g,l){
if(this.loaded){
var m=ig.system.scale;
g=(g?g:this.width)*m;
l=(l?l:this.height)*m;
ig.system.context.drawImage(this.data,d?d*m:0,f?f*m:0,g,l,ig.system.getDrawPos(b),ig.system.getDrawPos(c),g,l);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,f,g,l,m){
g=g?g:f;
if(this.loaded&&!(f>this.width||g>this.height)){
var p=ig.system.scale,n=Math.floor(f*p),r=Math.floor(g*p),v=l?-1:1,q=m?-1:1;
if(l||m)ig.system.context.save(),ig.system.context.scale(v,q);
ig.system.context.drawImage(this.data,
Math.floor(d*f)%this.width*p,Math.floor(d*f/this.width)*g*p,n,r,ig.system.getDrawPos(b)*v-(l?n:0),ig.system.getDrawPos(c)*q-(m?r:0),n,r);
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
},draw:function(b,c,d,f){
"string"!=typeof b&&(b=b.toString());
if(-1!==b.indexOf("\n")){
b=b.split("\n");
for(var g=this.height+this.lineSpacing,l=0;
l<b.length;
l++)this.draw(b[l],c,d+l*g,f)
}else{
if(f==ig.Font.ALIGN.RIGHT||f==ig.Font.ALIGN.CENTER)l=this._widthForLine(b),c-=f==ig.Font.ALIGN.CENTER?l/2:l;
1!==this.alpha&&(ig.system.context.globalAlpha=this.alpha);
for(l=0;
l<b.length;
l++)f=b.charCodeAt(l),
c+=this._drawChar(f-this.firstChar,c,d);
1!==this.alpha&&(ig.system.context.globalAlpha=1);
ig.Image.drawCount+=b.length
}
},_drawChar:function(b,c,d){
if(!this.loaded||0>b||b>=this.indices.length)return 0;
var f=ig.system.scale,g=this.widthMap[b]*f,l=(this.height-2)*f;
ig.system.context.drawImage(this.data,this.indices[b]*f,0,g,l,ig.system.getDrawPos(c),ig.system.getDrawPos(d),g,l);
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
var l=4*g+3;
0!=c.data[l]?f++:0==c.data[l]&&f&&(this.widthMap.push(f),this.indices.push(g-f),d++,f=0)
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
}var l=new Audio(f);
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
c++)g=new Audio(f),g.load(),this.clips[b].push(g);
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
for(var c=ig.system.canvas,d=0,f=0;
null!=c;
)d+=c.offsetLeft,f+=c.offsetTop,c=c.offsetParent;
var c=b.pageX,g=b.pageY;
b.touches&&(c=b.touches[0].clientX,g=b.touches[0].clientY);
this.mouse.x=(c-d)/ig.system.scale;
this.mouse.y=(g-f)/ig.system.scale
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
ig.main=function(b,c,d,f,g,l,m){
ig.system=new ig.System(b,d,f,g,l||1);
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
if(1<r)for(var v=g/r,q=l/r,s=0;
s<r&&(v||q)&&!(this._traceStep(n,
b,c,v,q,m,p,g,l,s),b=n.pos.x,c=n.pos.y,n.collision.x&&(g=v=0),n.collision.y&&(l=q=0),n.collision.slope);
s++);
else this._traceStep(n,b,c,g,l,m,p,g,l,0);
return n
},_traceStep:function(b,c,g,l,m,p,n,r,v,q){
b.pos.x+=l;
b.pos.y+=m;
var s=0;
if(l){
var z=0<l?p:0,M=0>l?this.tilesize:0,s=Math.max(Math.floor(g/this.tilesize),0),K=Math.min(Math.ceil((g+n)/this.tilesize),this.height);
l=Math.floor((b.pos.x+z)/this.tilesize);
var H=Math.floor((c+z)/this.tilesize);
if(0<q||l==H||0>H||H>=this.width)H=-1;
if(0<=l&&l<this.width)for(var E=
s;
E<K&&!(-1!=H&&(s=this.data[E][H],1<s&&s<=this.lastSlope&&this._checkTileDef(b,s,c,g,r,v,p,n,H,E)));
E++)if(s=this.data[E][l],1==s||s>this.lastSlope||1<s&&this._checkTileDef(b,s,c,g,r,v,p,n,l,E)){
if(1<s&&s<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=s;
c=b.pos.x=l*this.tilesize-z+M;
r=0;
break
}
}if(m){
z=0<m?n:0;
m=0>m?this.tilesize:0;
s=Math.max(Math.floor(b.pos.x/this.tilesize),0);
M=Math.min(Math.ceil((b.pos.x+p)/this.tilesize),this.width);
E=Math.floor((b.pos.y+z)/this.tilesize);

K=Math.floor((g+z)/this.tilesize);
if(0<q||E==K||0>K||K>=this.height)K=-1;
if(0<=E&&E<this.height)for(l=s;
l<M&&!(-1!=K&&(s=this.data[K][l],1<s&&s<=this.lastSlope&&this._checkTileDef(b,s,c,g,r,v,p,n,l,K)));
l++)if(s=this.data[E][l],1==s||s>this.lastSlope||1<s&&this._checkTileDef(b,s,c,g,r,v,p,n,l,E)){
if(1<s&&s<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=s;
b.pos.y=E*this.tilesize-z+m;
break
}
}
},_checkTileDef:function(b,c,g,l,m,p,n,r,v,q){
var s=this.tiledef[c];
if(!s)return!1;
c=(s[2]-
s[0])*this.tilesize;
var z=(s[3]-s[1])*this.tilesize,M=s[4];
n=g+m+(0>z?n:0)-(v+s[0])*this.tilesize;
r=l+p+(0<c?r:0)-(q+s[1])*this.tilesize;
if(0<c*r-z*n){
if(0>m*-z+p*c)return M;
v=Math.sqrt(c*c+z*z);
q=z/v;
v=-c/v;
var K=n*q+r*v,s=q*K,K=v*K;
if(s*s+K*K>=m*m+p*p)return M||0.5>c*(r-p)-z*(n-m);
b.pos.x=g+m-s;
b.pos.y=l+p-K;
b.collision.slope={
x:c,y:z,nx:q,ny:v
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
var b=this.width*this.tilesize*ig.system.scale,c=this.height*this.tilesize*ig.system.scale,d=Math.ceil(b/this.chunkSize),f=Math.ceil(c/this.chunkSize);
this.preRenderedChunks=[];
for(var g=0;
g<f;
g++){
this.preRenderedChunks[g]=[];
for(var l=0;
l<d;
l++)this.preRenderedChunks[g][l]=this.preRenderChunk(l,g,l==d-1?b-l*this.chunkSize:this.chunkSize,g==f-1?c-g*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,
c,d,f){
var g=d/this.tilesize/ig.system.scale+1,l=f/this.tilesize/ig.system.scale+1,m=b*this.chunkSize/ig.system.scale%this.tilesize,p=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var n=ig.$new("canvas");
n.width=d;
n.height=f;
d=ig.system.context;
ig.system.context=n.getContext("2d");
for(f=0;
f<g;
f++)for(var r=0;
r<l;
r++)if(f+b<this.width&&r+c<this.height){
var v=this.data[r+c][f+b];

v&&this.tiles.drawTile(f*this.tilesize-m,r*this.tilesize-p,v-1,this.tilesize)
}ig.system.context=d;
return n
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
this.repeat&&(b%=this.width*this.tilesize*ig.system.scale,c%=this.height*this.tilesize*ig.system.scale);
var d=Math.max(Math.floor(b/
this.chunkSize),0),f=Math.max(Math.floor(c/this.chunkSize),0),g=Math.ceil((b+ig.system.realWidth)/this.chunkSize),l=Math.ceil((c+ig.system.realHeight)/this.chunkSize),m=this.preRenderedChunks[0].length,p=this.preRenderedChunks.length;
this.repeat||(g=Math.min(g,m),l=Math.min(l,p));
for(var n=0;
f<l;
f++){
for(var r=0,v=d;
v<g;
v++){
var q=this.preRenderedChunks[f%p][v%m],s=-b+v*this.chunkSize-r,z=-c+f*this.chunkSize-n;
ig.system.context.drawImage(q,s,z);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle=
"#f0f",ig.system.context.strokeRect(s,z,this.chunkSize,this.chunkSize));
this.repeat&&q.width<this.chunkSize&&s+q.width<ig.system.realWidth&&(r=this.chunkSize-q.width,g++)
}this.repeat&&q.height<this.chunkSize&&z+q.height<ig.system.realHeight&&(n=this.chunkSize-q.height,l++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),f=(this.scroll.y/this.tilesize).toInt(),g=this.scroll.x%this.tilesize,l=this.scroll.y%this.tilesize,m=-g-this.tilesize,g=ig.system.width+this.tilesize-
g,p=ig.system.height+this.tilesize-l,n=-1,l=-l-this.tilesize;
l<p;
n++,l+=this.tilesize){
var r=n+f;
if(r>=this.height||0>r){
if(!this.repeat)continue;
r=0<r?r%this.height:(r+1)%this.height+this.height-1
}for(var v=-1,q=m;
q<g;
v++,q+=this.tilesize){
b=v+d;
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

},g=Math.floor(d.pos.y/this.cellSize),l=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,m=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,p=Math.floor(d.pos.x/this.cellSize);
p<l;
p++)for(var n=g;
n<m;
n++)if(b[p])if(b[p][n]){
for(var r=b[p][n],v=0;
v<r.length;
v++)d.touches(r[v])&&!f[r[v].id]&&(f[r[v].id]=!0,ig.Entity.checkPair(d,r[v]));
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
l=g.getContext("2d"),m=c.tiles.width*f,p=c.tiles.height*f,n=m/c.tilesize;
l.drawImage(c.tiles.data,0,0,m,p,0,0,n,p/c.tilesize);
l=ig.$new("canvas");
l.width=c.width*f;
l.height=c.height*f;
var r=l.getContext("2d");
ig.game.clearColor&&(r.fillStyle=ig.game.clearColor,r.fillRect(0,0,m,p));
for(p=m=0;
p<c.width;
p++)for(var v=0;
v<c.height;
v++)(m=c.data[v][p])&&r.drawImage(g,Math.floor((m-1)*f%n),Math.floor((m-1)*f/n)*f,f,f,p*f,v*f,f,f);
g=ig.$new("div");
g.className="ig_debug_map_container";
g.style.width=c.width*
f+"px";
g.style.height=c.height*f+"px";
n=ig.$new("div");
n.className="ig_debug_map_screen";
n.style.width=ig.system.width/c.tilesize*f-2+"px";
n.style.height=ig.system.height/c.tilesize*f-2+"px";
this.mapScreens[d]=n;
g.appendChild(l);
g.appendChild(n);
b.container.appendChild(g)
},afterRun:function(){
for(var b=ig.system.scale,c=0;
c<this.maps.length;
c++){
var d=this.maps[c],f=this.mapScreens[c];
if(d&&f){
var g=d.scroll.x/d.tilesize,l=d.scroll.y/d.tilesize;
d.repeat&&(g%=d.width,l%=d.height);
f.style.left=g*b+
"px";
f.style.top=l*b+"px"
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
var l=ig.$new("span");
l.className="ig_debug_legend";
l.appendChild(f);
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
splash:new ig.Image("media/graphics/splash/pattern_flex_splash.jpg"),brainGrey:new ig.Image("media/graphics/splash/brain_grey.png"),brainYellow:new ig.Image("media/graphics/splash/brain_yellow.png"),init:function(b,c){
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
ig.Tween=function(b,c,d,f){
var g={

},l={

},m={

},p=0,n=!1,r=!1,v=!1;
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
v=b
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
p=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
r=!0;
n=new ig.Timer;
for(var d in c)this.initEnd(d,c,l);
for(d in l)this.initStart(d,l,b,g),this.initDelta(d,m,b,l)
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
v&&v.start();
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
resources:["media/audio/game/hiphop_mobile_new.mp3","media/audio/game/hiphop_mobile_new.ogg"],autoplay:"music",spritemap:{
music:{
start:0,end:16,loop:!0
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
c,d,f){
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
this.checkClickableLayer(b,_SETTINGS.Branding.Logo.Link,!0);
console.log("branding logo spawed ...")
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==b)return!0;
return!1
},checkClickableLayer:function(b,
c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"branding/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,f){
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
f?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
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
},createClickableOutboundLayer:function(b,c,d,f){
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
}else l=document.getElementById("game").offsetLeft,
m=document.getElementById("game").offsetTop,$("#"+g.id).css("left",l+this.pos.x*multiplier),$("#"+g.id).css("top",m+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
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
for(var f=0,g=1;
48>=g;
g+=1)b.lineTo(0+800*Math.cos(2*g*Math.PI/48),0+800*Math.sin(2*g*Math.PI/48)),f++,2==f&&(f=0,b.lineTo(0,0));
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
},createClickableOutboundLayer:function(b,c,d,f){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("width",this.size.x*multiplier);
$("#"+g.id).css("height",this.size.y*multiplier);
$("#"+g.id).css("position","absolute");
var l=w/2-destW/2,m=h/2-destH/2;

w==mobileWidth?($("#"+g.id).css("left",this.pos.x),$("#"+g.id).css("top",this.pos.y)):($("#"+g.id).css("left",l+this.pos.x*multiplier),$("#"+g.id).css("top",m+this.pos.y*multiplier));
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
type:"EntityOpeningKitty",x:560,y:288
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.levels.test-desktop").requires("impact.image","game.entities.branding-logo-placeholder","game.entities.button-more-games").defines(function(){
LevelTestDesktop={
entities:[{
type:"EntityBrandingLogoPlaceholder",x:296,y:396,settings:{
div_layer_name:"layer_mainmenu",centralize:"true"
}
},{
type:"EntityButtonMoreGames",x:432,y:284,settings:{
div_layer_name:"layer_moregames_mainmenu"
}
}],layer:[{
name:"background",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/desktop/background.jpg",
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

LevelTestDesktopResources=[new ig.Image("media/graphics/backgrounds/desktop/background.jpg")]
});
ig.baked=!0;

ig.module("game.entities.game.in-game").requires("impact.entity").defines(function(){
EntityInGame=ig.Entity.extend({
init:function(b,c,d){
this.parent(b,c,d)
},checkScale:function(){
this.scaleAxis.yAxis&&this.scaleAxis.xAxis?this.setScale(this.currentScale,this.currentScale):this.scaleAxis.yAxis?this.setScale(1,this.currentScale):this.scaleAxis.xAxis?this.setScale(this.currentScale,1):this.setScale(this.currentScale,this.currentScale)
}
})
});
ig.baked=!0;

ig.module("game.entities.overlay").requires("game.entities.game.in-game").defines(function(){
EntityOverlay=EntityInGame.extend({
size:{
x:419,y:419
},animSheet:new ig.AnimationSheet("media/graphics/sprites/game/overlay.png",419,419),name:"game overlay",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
}
})
});
ig.baked=!0;

ig.module("game.entities.screen").requires("impact.entity").defines(function(){
EntityScreen=ig.Entity.extend({
size:{
x:48,y:48
},zIndex:0,init:function(b,c,d){
this.parent(b,c,d)
},getTodaysDate:function(){
this.date=new Date;
return this.date.getDate()+":"+(this.date.getMonth()+1)+":"+this.date.getFullYear()
},checkObjectForNull:function(b){
return null==b||void 0==b?!0:!1
}
})
});
ig.baked=!0;

ig.module("game.entities.how-to-play.play-tutorial").requires("impact.entity").defines(function(){
EntityPlayTutorial=ig.Entity.extend({
ignorePause:!0,zIndex:5,init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.targetScale>this.initialScale?this.currentScale<this.targetScale&&(this.currentScale+=this.scaleIncrements):this.currentScale>this.targetScale&&(this.currentScale-=this.scaleIncrements);
this.checkScale();
this.parent()
},checkScale:function(){
this.scaleAxis.yAxis&&this.scaleAxis.xAxis?
this.setScale(this.currentScale,this.currentScale):this.scaleAxis.yAxis?this.setScale(1,this.currentScale):this.scaleAxis.xAxis?this.setScale(this.currentScale,1):this.setScale(this.currentScale,this.currentScale)
},checkOverlapWithPointer:function(){
if(ig.ua.mobile)var b=ig.input.mouse.x/widthRatio+ig.game.screen.x,c=ig.input.mouse.y/heightRatio+ig.game.screen.y;
else b=ig.input.mouse.x/multiplier+ig.game.screen.x,c=ig.input.mouse.y/multiplier+ig.game.screen.y;
return b>this.pos.x+this.size.x||b<this.pos.x||
c>this.pos.y+this.size.y||c<this.pos.y?!1:!0
},checkClickOnPause:function(){
ig.game.paused&&this.checkOverlapWithPointer()&&(ig.input.pressed("click")?this.click=!0:ig.input.released("click")?(this.click=!1,this.released()):this.click=!1)
},released:function(){
this.currentAnim.alpha=1
}
})
});
ig.baked=!0;

ig.module("game.entities.how-to-play.tutorial").requires("game.entities.how-to-play.play-tutorial").defines(function(){
EntityTutorial=EntityPlayTutorial.extend({
size:{
x:480,y:514
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/howToPlay/how_to_play.png",392,514),offset:{
x:-44,y:0
},initialScale:0,targetScale:0.9,scaleIncrements:0.1,scaleAxis:{
xAxis:!0,yAxis:!0
},name:"tutorial",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[d.animNumber]);
this.currentScale=
this.initialScale
},update:function(){
this.checkClickOnPause();
this.parent()
},clicked:function(){
this.click=!0
}
})
});
ig.baked=!0;

ig.module("game.entities.how-to-play.paging").requires("game.entities.how-to-play.play-tutorial").defines(function(){
EntityPaging=EntityPlayTutorial.extend({
size:{
x:36,y:8
},animSheet:new ig.AnimationSheet("media/graphics/sprites/howToPlay/paging.png",36,8),page1:!1,page2:!1,page3:!1,name:"paging",scaleAxis:{
xAxis:!1,yAxis:!1
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("pageOne",1,[0]);
this.addAnim("pageTwo",1,[1]);
this.addAnim("pageThree",1,[2])
},update:function(){
this.changeAnim();
this.parent()
},
changeAnim:function(){
this.page1?this.currentAnim=this.anims.pageOne.rewind():this.page2?this.currentAnim=this.anims.pageTwo.rewind():this.page3&&(this.currentAnim=this.anims.pageThree.rewind())
}
})
});
ig.baked=!0;

ig.module("game.entities.how-to-play.play-button").requires("game.entities.how-to-play.play-tutorial").defines(function(){
EntityPlayButton=EntityPlayTutorial.extend({
size:{
x:392,y:75
},type:ig.Entity.TYPE.B,click:!1,name:"play button",animSheet:new ig.AnimationSheet("media/graphics/sprites/howToPlay/how_to_play_buttons.png",392,75),initialScale:0,targetScale:0.9,scaleIncrements:0.1,name:"playButton",scaleAxis:{
xAxis:!1,yAxis:!0
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentScale=
this.initialScale
},update:function(){
this.click?this.currentAnim.alpha=0.5:this.currentAnim=this.anims.idle.rewind();
this.parent()
},clicked:function(){
this.click=!0
}
})
});
ig.baked=!0;

ig.module("game.entities.how-to-play.tap-to-continue").requires("game.entities.how-to-play.play-tutorial").defines(function(){
EntityTapToContinue=EntityPlayTutorial.extend({
size:{
x:480,y:514
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/howToPlay/tap_to_continue.png",392,514),offset:{
x:-44,y:0
},initialScale:0,targetScale:0.9,scaleIncrements:0.1,scaleAxis:{
xAxis:!0,yAxis:!0
},name:"Tap to continue",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentScale=
this.initialScale
},update:function(){
this.checkClickOnPause();
this.parent()
},clicked:function(){
this.click=!0
}
})
});
ig.baked=!0;

ig.module("game.entities.how-to-play.back-button").requires("game.entities.how-to-play.play-tutorial").defines(function(){
EntityBackButton=EntityPlayTutorial.extend({
size:{
x:392,y:75
},type:ig.Entity.TYPE.B,click:!1,name:"back button",animSheet:new ig.AnimationSheet("media/graphics/sprites/howToPlay/how_to_play_buttons.png",392,75),initialScale:0,targetScale:0.9,scaleUp:!0,scaleIncrements:0.1,scaleAxis:{
xAxis:!1,yAxis:!0
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[1]);
this.currentScale=
this.initialScale
},update:function(){
this.click?this.currentAnim.alpha=0.5:this.currentAnim=this.anims.idle.rewind();
this.checkClickOnPause();
this.parent()
},clicked:function(){
this.click=!0
}
})
});
ig.baked=!0;

ig.module("game.entities.screen-how-to-play").requires("game.entities.screen","game.entities.how-to-play.tutorial","game.entities.how-to-play.paging","game.entities.how-to-play.play-button","game.entities.how-to-play.tap-to-continue","game.entities.how-to-play.back-button").defines(function(){
EntityScreenHowToPlay=EntityScreen.extend({
spawnPositions:{
tutorialX:0,tutorialY:35,pagingX:231,pagingY:515,playButtonX:47,playButtonY:558,nextIndicatorX:430,nextIndicatorY:250
},_maxClicks:1,_tapToContinueClicks:0,
_tute1Clicks:0,_tute2Clicks:0,_tute3Clicks:0,goTute3:!0,ignorePause:!0,type:ig.Entity.TYPE.B,tweenTime:0.3,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||this.spawnHowToPlayEntities()
},update:function(){
3!==ig.game.director.currentLevel?this.checkPageClick():this.checkPageClickGame();
!this.checkObjectForNull(this.tuteBackButton)&&this.tuteBackButton.click&&ig.game.director.jumpTo(LevelHomeMenu);
this.parent()
},checkPageClickGame:function(){
this.checkObjectForNull(this.paging)&&(this.paging=
ig.game.spawnEntity(EntityPaging,this.spawnPositions.pagingX,this.spawnPositions.pagingY));
this.tweenPage1();
this.tweenPage2();
this.tweenPage3();
this.spawnBackPlayButton()
},checkPageClick:function(){
!this.checkObjectForNull(this.tapToContinueSplash)&&this.tapToContinueSplash.click&&this._tapToContinueClicks<this._maxClicks&&(this._tapToContinueClicks++,this._tute1Clicks++,this._tute2Clicks++,this._tute3Clicks++,this.tutorialPageOne.tween({
pos:{
x:this.tutorialPageOne.pos.x-480
}
},this.tweenTime,{
onComplete:function(){

}.bind(this),
easing:ig.Tween.Easing.Cubic.EaseOut
}).start(),this.tutorialPageTwo.tween({
pos:{
x:this.tutorialPageTwo.pos.x-480
}
},this.tweenTime,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start(),this.tutorialPageThree.tween({
pos:{
x:this.tutorialPageThree.pos.x-480
}
},this.tweenTime,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start(),this.tapToContinueSplash.tween({
pos:{
x:this.tapToContinueSplash.pos.x-480
}
},this.tweenTime,{
onComplete:function(){
this._tute3Clicks=
this._tute2Clicks=this._tute1Clicks=0;
this.tapToContinueSplash.kill()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start(),this.checkObjectForNull(this.paging)&&(this.paging=ig.game.spawnEntity(EntityPaging,this.spawnPositions.pagingX,this.spawnPositions.pagingY)));
this.checkObjectForNull(this.tapToContinueSplash)&&this.checkObjectForNull(this.paging)&&(this.paging=ig.game.spawnEntity(EntityPaging,this.spawnPositions.pagingX,this.spawnPositions.pagingY));
this.tweenPage1();
this.tweenPage2();

this.tweenPage3();
this.spawnBackPlayButton()
},tweenPage1:function(){
this.tutorialPageOne.click&&this._tute1Clicks<this._maxClicks&&(this._tute1Clicks++,this._tute2Clicks++,this._tute3Clicks++,this.tutorialPageOne.tween({
pos:{
x:this.tutorialPageOne.pos.x-480
}
},this.tweenTime,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start(),this.tutorialPageTwo.tween({
pos:{
x:this.tutorialPageTwo.pos.x-480
}
},this.tweenTime,{
onComplete:function(){
this._tute2Clicks=0
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start(),
this.tutorialPageThree.tween({
pos:{
x:this.tutorialPageThree.pos.x-480
}
},this.tweenTime,{
onComplete:function(){
this._tute3Clicks=0
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start(),this.paging.page3=!1,this.paging.page2=!0,this.paging.page1=!1,this.tutorialPageOne.click=!1)
},tweenPage2:function(){
this.tutorialPageTwo.click&&this._tute2Clicks<this._maxClicks&&(this._tute1Clicks++,this._tute2Clicks++,this._tute3Clicks++,this.tutorialPageOne.tween({
pos:{
x:this.tutorialPageOne.pos.x-480
}
},this.tweenTime,
{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start(),this.tutorialPageTwo.tween({
pos:{
x:this.tutorialPageTwo.pos.x-480
}
},this.tweenTime,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start(),this.tutorialPageThree.tween({
pos:{
x:this.tutorialPageThree.pos.x-480
}
},this.tweenTime,{
onComplete:function(){
this._tute3Clicks=0
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start(),this.paging.page3=!0,this.paging.page2=!1,this.paging.page1=!1)
},
tweenPage3:function(){
this.tutorialPageThree.click&&this._tute3Clicks<this._maxClicks&&(this._tute1Clicks++,this._tute2Clicks++,this._tute3Clicks++,this.tutorialPageOne.tween({
pos:{
x:this.tutorialPageOne.pos.x+960
}
},this.tweenTime,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start(),this.tutorialPageTwo.tween({
pos:{
x:this.tutorialPageTwo.pos.x+960
}
},this.tweenTime,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start(),this.tutorialPageThree.tween({
pos:{
x:this.tutorialPageThree.pos.x+
960
}
},this.tweenTime,{
onComplete:function(){
this._tute3Clicks=this._tute2Clicks=this._tute1Clicks=0
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start(),this.tutorialPageOne.click=!1,this.tutorialPageTwo.click=!1,this.tutorialPageThree.click=!1,this.paging.page3=!1,this.paging.page2=!1,this.paging.page1=!0)
},spawnHowToPlayEntities:function(){
if(3!==ig.game.director.currentLevel){
this.checkObjectForNull(this.tapToContinueSplash)&&(this.tapToContinueSplash=ig.game.spawnEntity(EntityTapToContinue,
this.spawnPositions.tutorialX,this.spawnPositions.tutorialY));
if(this.checkObjectForNull(this.tutorialPageOne)){
var b={
animNumber:0
};
this.tutorialPageOne=ig.game.spawnEntity(EntityTutorial,this.spawnPositions.tutorialX+480,this.spawnPositions.tutorialY,b)
}this.checkObjectForNull(this.tutorialPageTwo)&&(b={
animNumber:1
},this.tutorialPageTwo=ig.game.spawnEntity(EntityTutorial,this.spawnPositions.tutorialX+960,this.spawnPositions.tutorialY,b),this.tweenIn=!1);
this.checkObjectForNull(this.tutorialPageThree)&&
(b={
animNumber:2
},this.tutorialPageThree=ig.game.spawnEntity(EntityTutorial,this.spawnPositions.tutorialX+1440,this.spawnPositions.tutorialY,b),this.tweenIn=!1)
}else this.checkObjectForNull(this.tutorialPageOne)&&(b={
animNumber:0
},this.tutorialPageOne=ig.game.spawnEntity(EntityTutorial,this.spawnPositions.tutorialX,this.spawnPositions.tutorialY,b)),this.checkObjectForNull(this.tutorialPageTwo)&&(b={
animNumber:1
},this.tutorialPageTwo=ig.game.spawnEntity(EntityTutorial,this.spawnPositions.tutorialX+
480,this.spawnPositions.tutorialY,b),this.tweenIn=!1),this.checkObjectForNull(this.tutorialPageThree)&&(b={
animNumber:2
},this.tutorialPageThree=ig.game.spawnEntity(EntityTutorial,this.spawnPositions.tutorialX+960,this.spawnPositions.tutorialY,b),this.tweenIn=!1)
},spawnBackPlayButton:function(){
3!==ig.game.director.currentLevel&&this.checkObjectForNull(this.tuteBackButton)?this.tuteBackButton=ig.game.spawnEntity(EntityBackButton,this.spawnPositions.playButtonX,this.spawnPositions.playButtonY):this.checkObjectForNull(this.backButton)&&
3===ig.game.director.currentLevel&&(this.backButton=ig.game.spawnEntity(EntityBackButton,this.spawnPositions.playButtonX,this.spawnPositions.playButtonY))
},killAllEntities:function(){
this.checkObjectForNull(this.tapToContinueSplash)||this.tapToContinueSplash.kill();
this.checkObjectForNull(this.tutorialPageOne)||this.tutorialPageOne.kill();
this.checkObjectForNull(this.tutorialPageTwo)||this.tutorialPageTwo.kill();
this.checkObjectForNull(this.tutorialPageThree)||this.tutorialPageThree.kill();
this.checkObjectForNull(this.backButton)||
this.backButton.kill();
this.checkObjectForNull(this.tuteBackButton)||this.tuteBackButton.kill();
this.checkObjectForNull(this.paging)||this.paging.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.answer-buttons.button-yes").requires("game.entities.game.in-game").defines(function(){
EntityButtonYes=EntityInGame.extend({
size:{
x:189,y:75
},type:ig.Entity.TYPE.B,click:!1,initialScale:1,targetScale:1,scaleIncrements:0.05,animSheet:new ig.AnimationSheet("media/graphics/sprites/game/yes_no_icon.png",189,75),name:"yes button",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentScale=this.initialScale=d.initialScale;
this.targetScale=d.targetScale;
this.scaleUp=
d.scaleUp;
this.scaleIncrements=d.scaleIncrements;
this.scaleAxis=d.scaleAxis
},update:function(){
this.targetScale>this.initialScale?this.currentScale<this.targetScale&&(this.currentScale+=this.scaleIncrements):this.currentScale>this.targetScale&&(this.currentScale-=this.scaleIncrements);
this.checkScale();
this.click||(this.currentAnim.alpha=1);
this.parent()
},clicked:function(){
this.currentAnim.alpha=0.5;
this.click=!0
}
})
});
ig.baked=!0;

ig.module("game.entities.answer-buttons.button-no").requires("game.entities.game.in-game").defines(function(){
EntityButtonNo=EntityInGame.extend({
size:{
x:189,y:75
},type:ig.Entity.TYPE.B,click:!1,initialScale:1,targetScale:1,scaleIncrements:0.05,animSheet:new ig.AnimationSheet("media/graphics/sprites/game/yes_no_icon.png",189,75),name:"no button",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[1]);
this.currentScale=this.initialScale=d.initialScale;
this.targetScale=d.targetScale;
this.scaleUp=
d.scaleUp;
this.scaleIncrements=d.scaleIncrements;
this.scaleAxis=d.scaleAxis
},update:function(){
this.targetScale>this.initialScale?this.currentScale<this.targetScale&&(this.currentScale+=this.scaleIncrements):this.currentScale>this.targetScale&&(this.currentScale-=this.scaleIncrements);
this.checkScale();
this.click||(this.currentAnim.alpha=1);
this.parent()
},clicked:function(){
this.currentAnim.alpha=0.5;
this.click=!0
}
})
});
ig.baked=!0;

ig.module("game.entities.game.shape").requires("game.entities.game.in-game").defines(function(){
EntityShape=EntityInGame.extend({
size:{
x:292,y:291
},zIndex:10,animSheet:new ig.AnimationSheet("media/graphics/sprites/game/shapes.png",292,291),name:"shape",currentShapeType:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[d.shapeType]);
this.currentShapeType=d.shapeType
},update:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.game.right-icon").requires("game.entities.game.in-game").defines(function(){
EntityRightIcon=EntityInGame.extend({
size:{
x:143,y:142
},animSheet:new ig.AnimationSheet("media/graphics/sprites/game/right_wrong_icon.png",143,142),initialScale:1,targetScale:1,scaleIncrements:0.05,zIndex:4,name:"right icon",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentScale=this.initialScale=d.initialScale;
this.targetScale=d.targetScale;
this.scaleUp=d.scaleUp;
this.scaleIncrements=
d.scaleIncrements
},update:function(){
this.targetScale>this.initialScale?this.currentScale<this.targetScale&&(this.currentScale+=this.scaleIncrements):this.currentScale>this.targetScale&&(this.currentScale-=this.scaleIncrements);
this.setScale(this.currentScale,this.currentScale);
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.game.question-text").requires("game.entities.game.in-game").defines(function(){
EntityQuestionText=EntityInGame.extend({
size:{
x:368,y:29
},text:"Is the Symbol same as the previous one?",sizeOfFont:18,animSheet:new ig.AnimationSheet("media/graphics/sprites/game/question_text.png",368,29),name:"question text",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.game.trial-bar").requires("game.entities.game.in-game").defines(function(){
EntityTrialBar=EntityInGame.extend({
size:{
x:166,y:41
},question:1,_MAXQUESTION:15,sizeOfFont:23,text:this.question+" of "+this._MAXQUESTION,animSheet:new ig.AnimationSheet("media/graphics/sprites/game/bar_placeholder.png",166,41),name:"trial bar",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
},draw:function(){
this.parent();
ig.system.context.fillStyle="black";
ig.system.context.font=
this.sizeOfFont+"px Futura";
ig.system.context.fillText("Trial",this.pos.x+5,this.pos.y+this.size.y/2+this.sizeOfFont/2-2);
this.question>this._MAXQUESTION&&(this.question=this._MAXQUESTION);
var b=this.question+" of "+this._MAXQUESTION;
ig.system.context.fillText(b,this.pos.x+this.size.x-ig.system.context.measureText(b).width-10,this.pos.y+this.size.y/2+this.sizeOfFont/2-2)
}
})
});
ig.baked=!0;

ig.module("game.entities.game.score-bar").requires("game.entities.game.in-game").defines(function(){
EntityScoreBar=EntityInGame.extend({
size:{
x:166,y:41
},score:0,sizeOfFont:23,animSheet:new ig.AnimationSheet("media/graphics/sprites/game/bar_placeholder.png",166,41),name:"score bar",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
},draw:function(){
this.parent();
ig.system.context.fillStyle="black";
ig.system.context.font=this.sizeOfFont+"px Futura";
ig.system.context.fillText("Score",
this.pos.x+5,this.pos.y+this.size.y/2+this.sizeOfFont/2-2);
ig.system.context.fillText(this.score,this.pos.x+this.size.x-ig.system.context.measureText(this.score).width-10,this.pos.y+this.size.y/2+this.sizeOfFont/2-2)
},incrementScore:function(b){
this.score+=b
},decrementScore:function(b){
this.score-=b
},getScore:function(){
return this.score
}
})
});
ig.baked=!0;

ig.module("game.entities.game.button-pause").requires("game.entities.game.in-game").defines(function(){
EntityButtonPause=EntityInGame.extend({
size:{
x:47,y:49
},type:ig.Entity.TYPE.B,click:!1,ignorePause:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/game/pause_mute_buttons.png",47,49),name:"pause button",initialScale:0,targetScale:0.8,scaleIncrements:0.05,scaleAxis:{
xAxis:!0,yAxis:!0
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentScale=this.initialScale
},
update:function(){
this.targetScale>this.initialScale?this.currentScale<this.targetScale&&(this.currentScale+=this.scaleIncrements):this.currentScale>this.targetScale&&(this.currentScale-=this.scaleIncrements);
this.checkScale();
this.click||(this.currentAnim.alpha=1);
this.parent()
},clicked:function(){
this.click=!0;
this.currentAnim.alpha=0.5
}
})
});
ig.baked=!0;

ig.module("game.entities.game.mute-button").requires("game.entities.game.in-game").defines(function(){
EntityMuteButton=EntityInGame.extend({
size:{
x:47,y:49
},type:ig.Entity.TYPE.B,click:!1,ignorePause:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/game/pause_mute_buttons.png",47,49),name:"mute button",canClick:!0,initialScale:0,targetScale:0.8,scaleIncrements:0.05,scaleAxis:{
xAxis:!0,yAxis:!0
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[1]);
this.addAnim("muted",1,[2]);

this.currentScale=this.initialScale
},update:function(){
this.targetScale>this.initialScale?this.currentScale<this.targetScale&&(this.currentScale+=this.scaleIncrements):this.currentScale>this.targetScale&&(this.currentScale-=this.scaleIncrements);
this.checkScale();
this.pauseTimer&&0<this.pauseTimer.delta()&&(this.pauseTimer=null,this.canClick=!0);
this.parent()
},clicked:function(){
this.canClick&&(ig.game.soundEnabled?(ig.game.soundEnabled=!1,this.currentAnim=this.anims.muted,ig.game.mute()):(ig.game.soundEnabled=
!0,this.currentAnim=this.anims.idle,ig.game.unmute()));
this.canClick=!1;
this.pauseTimer=new ig.Timer(0.3)
}
})
});
ig.baked=!0;

ig.module("game.entities.game.message-box").requires("game.entities.game.in-game").defines(function(){
EntityMessageBox=EntityInGame.extend({
size:{
x:427,y:272
},animSheet:new ig.AnimationSheet("media/graphics/sprites/game/message_box.png",427,272),initialScale:1,targetScale:1,scaleIncrements:0.05,sizeOfFont:24,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.text=d.text;
this.currentScale=this.initialScale=d.initialScale;
this.targetScale=d.targetScale;
this.scaleUp=d.scaleUp;
this.scaleIncrements=
d.scaleIncrements;
this.scaleAxis=d.scaleAxis
},update:function(){
this.targetScale>this.initialScale?this.currentScale<this.targetScale&&(this.currentScale+=this.scaleIncrements):this.currentScale>this.targetScale&&(this.currentScale-=this.scaleIncrements);
this.checkScale();
this.parent()
},draw:function(){
this.parent();
ig.system.context.fillStyle="black";
ig.system.context.font=this.sizeOfFont+"px Futura";
1<=this.currentScale&&ig.system.context.fillText("Temporary Game Over",this.pos.x+this.size.x/2-
ig.system.context.measureText("Temporary Game Over").width/2,this.pos.y+this.size.y/2+this.sizeOfFont/2-2)
}
})
});
ig.baked=!0;

ig.module("game.entities.game.wrong-icon").requires("game.entities.game.in-game").defines(function(){
EntityWrongIcon=EntityInGame.extend({
size:{
x:143,y:142
},animSheet:new ig.AnimationSheet("media/graphics/sprites/game/right_wrong_icon.png",143,142),initialScale:1,targetScale:1,scaleIncrements:0.05,zIndex:4,name:"wrong icon",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[1]);
this.currentScale=this.initialScale=d.initialScale;
this.targetScale=d.targetScale;
this.scaleUp=d.scaleUp;
this.scaleIncrements=
d.scaleIncrements
},update:function(){
this.targetScale>this.initialScale?this.currentScale<this.targetScale&&(this.currentScale+=this.scaleIncrements):this.currentScale>this.targetScale&&(this.currentScale-=this.scaleIncrements);
this.setScale(this.currentScale,this.currentScale);
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.game.countdown").requires("game.entities.game.in-game").defines(function(){
EntityCountdown=EntityInGame.extend({
size:{
x:143,y:159
},pulseTime:0.4,animTime:0.2,textDelay:0.7,sizeFont:22,done:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/game/no_icon_atlas.png",143,159),initialScale:1,currentScale:1,alphaScale:1,targetScale:1,scaleUp:!1,scaleIncrements:0.05,scaleAxis:{
xAxis:!0,yAxis:!0
},resetCountDownTimer:!1,_1SECOND:1,name:"countdown",fadeOut:!1,init:function(b,
c,d){
this.parent(b,c,d);
this.addAnim("spin",this.animTime,[0]);
this.pulseTimer=new ig.Timer;
this.countDownTimer=new ig.Timer;
this.textOffsetX=67;
this.textOffsetY=69;
this.textCenterX=this.pos.x+this.textOffsetX;
this.textCenterY=this.pos.y+this.textOffsetY;
this.scaleUp=!0;
this.noOfPulseTo1=1/this.pulseTime;
this.targetScale=0.9;
this.alphaScale=this.currentScale=this.initialScale=0.4
},update:function(){
this.done?0<this.currentAnim.alpha?this.currentAnim.alpha-=0.05:(this.currentAnim.alpha=0,this.fadeOut=
!0,this.kill(),ig.system.context.globalAlpha=1):this.objectPulse();
this.parent()
},draw:function(){
this.parent();
this.countdownPulse()
},scaling:function(b,c){
this.alphaScale=this.currentScale;
b>c?this.currentScale<b&&(this.currentScale+=this.scaleIncrements):this.currentScale>b&&(this.currentScale-=this.scaleIncrements);
this.checkScale();
0.5<this.currentScale&&(ig.system.context.globalAlpha=this.currentScale)
},objectPulse:function(){
var b=this.pulseTimer.delta();
b>this.pulseTime?(this.scaling(this.initialScale,
this.targetScale),b>this.pulseTime+(1-this.pulseTime)&&this.pulseTimer.reset()):this.scaling(this.targetScale,this.initialScale)
},countdownPulse:function(){
var b=this.countDownTimer.delta();
ig.system.context.fillStyle="black";
ig.system.context.save();
ig.system.context.font=this.currentScale*this.sizeFont+this.sizeFont+"px Futura";
b>=this.pulseTime/2&&b<this.pulseTime/2+this.textDelay&&(this.count=3,ig.system.context.fillText(this.count,this.pos.x+this.size.x/2-ig.system.context.measureText(this.count).width/
2,this.pos.y+this.size.y/2+12));
b>=this.pulseTime*this.noOfPulseTo1&&b<this.pulseTime*this.noOfPulseTo1+this.textDelay&&(this.count=2,ig.system.context.fillText(this.count,this.pos.x+this.size.x/2-ig.system.context.measureText(this.count).width/2,this.pos.y+this.size.y/2+12));
b>=2*this.pulseTime*this.noOfPulseTo1&&b<2*this.pulseTime*this.noOfPulseTo1+this.textDelay&&(this.count=1,ig.system.context.fillText(this.count,this.pos.x+this.size.x/2-ig.system.context.measureText(this.count).width/2,this.pos.y+
this.size.y/2+12));
b>=3*this.pulseTime*this.noOfPulseTo1&&b<3*this.pulseTime*this.noOfPulseTo1+this.textDelay&&(this.count=0,1>=ig.system.context.globalAlpha&&1>=this.alphaScale&&(this.alphaScale+=this.scaleIncrements,ig.system.context.globalAlpha=this.alphaScale));
0==this.count&&(this.done=!0);
ig.system.context.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.game.highlight").requires("game.entities.game.in-game").defines(function(){
EntityHighlight=EntityInGame.extend({
size:{
x:384,y:383
},zIndex:3,initialScale:1,targetScale:1,scaleIncrements:0.05,animSheet:new ig.AnimationSheet("media/graphics/sprites/game/highlight.png",384,383),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentScale=this.initialScale=d.initialScale;
this.targetScale=d.targetScale;
this.scaleUp=d.scaleUp;
this.scaleIncrements=d.scaleIncrements;

this.scaleAxis=d.scaleAxis
},update:function(){
this.targetScale>this.initialScale?this.currentScale<this.targetScale&&(this.currentScale+=this.scaleIncrements):this.currentScale>this.targetScale&&(this.currentScale-=this.scaleIncrements);
this.checkScale();
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.pause-buttons.paused-menu").requires("impact.entity").defines(function(){
EntityPausedMenu=ig.Entity.extend({
ignorePause:!0,init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.targetScale>this.initialScale?this.currentScale<this.targetScale&&(this.currentScale+=this.scaleIncrements):this.currentScale>this.targetScale&&(this.currentScale-=this.scaleIncrements);
this.checkScale();
this.click||(this.currentAnim.alpha=1);
this.parent()
},clicked:function(){
this.click=!0;

this.currentAnim.alpha=0.5
},checkOverlapWithPointer:function(){
if(ig.ua.mobile)var b=ig.input.mouse.x/widthRatio+ig.game.screen.x,c=ig.input.mouse.y/heightRatio+ig.game.screen.y;
else b=ig.input.mouse.x/multiplier+ig.game.screen.x,c=ig.input.mouse.y/multiplier+ig.game.screen.y;
return b>this.pos.x+this.size.x||b<this.pos.x||c>this.pos.y+this.size.y||c<this.pos.y?!1:!0
},checkClickOnPause:function(){
ig.game.paused&&this.checkOverlapWithPointer()&&(ig.input.pressed("click")?this.clicked():ig.input.released("click")?
this.released():this.click=!1)
},released:function(){
this.currentAnim.alpha=1
},checkScale:function(){
this.scaleAxis.yAxis&&this.scaleAxis.xAxis?this.setScale(this.currentScale,this.currentScale):this.scaleAxis.yAxis?this.setScale(1,this.currentScale):this.scaleAxis.xAxis?this.setScale(this.currentScale,1):this.setScale(this.currentScale,this.currentScale)
}
})
});
ig.baked=!0;

ig.module("game.entities.pause-buttons.button-paused").requires("game.entities.pause-buttons.paused-menu").defines(function(){
EntityButtonPaused=EntityPausedMenu.extend({
size:{
x:157,y:49
},type:ig.Entity.TYPE.B,click:!1,scaleAxis:{
xAxis:!0,yAxis:!0
},animSheet:new ig.AnimationSheet("media/graphics/sprites/pauseMenu/paused_button.png",157,49),name:"paused button",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentScale=this.initialScale=d.initialScale;
this.targetScale=d.targetScale;

this.scaleUp=d.scaleUp;
this.scaleIncrements=d.scaleIncrements
},update:function(){
this.parent()
},clicked:function(){
this.click=!0
}
})
});
ig.baked=!0;

ig.module("game.entities.pause-buttons.button-home").requires("game.entities.pause-buttons.paused-menu").defines(function(){
EntityButtonHome=EntityPausedMenu.extend({
size:{
x:364,y:75
},type:ig.Entity.TYPE.B,click:!1,scaleAxis:{
xAxis:!0,yAxis:!0
},animSheet:new ig.AnimationSheet("media/graphics/sprites/pauseMenu/pause_menu_buttons.png",364,75),name:"home button",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[2]);
this.currentScale=this.initialScale=d.initialScale;
this.targetScale=d.targetScale;

this.scaleUp=d.scaleUp;
this.scaleIncrements=d.scaleIncrements
},update:function(){
this.checkClickOnPause();
this.parent()
},clicked:function(){
this.click=!0
}
})
});
ig.baked=!0;

ig.module("game.entities.pause-buttons.button-how-to-play").requires("game.entities.pause-buttons.paused-menu").defines(function(){
EntityButtonHowToPlay=EntityPausedMenu.extend({
size:{
x:364,y:75
},type:ig.Entity.TYPE.B,click:!1,scaleAxis:{
xAxis:!0,yAxis:!0
},animSheet:new ig.AnimationSheet("media/graphics/sprites/pauseMenu/pause_menu_buttons.png",364,75),name:"how to play button",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[3]);
this.currentScale=this.initialScale=d.initialScale;
this.targetScale=
d.targetScale;
this.scaleUp=d.scaleUp;
this.scaleIncrements=d.scaleIncrements
},update:function(){
this.checkClickOnPause();
this.parent()
},clicked:function(){
this.click=!0
}
})
});
ig.baked=!0;

ig.module("game.entities.pause-buttons.button-resume").requires("game.entities.pause-buttons.paused-menu").defines(function(){
EntityButtonResume=EntityPausedMenu.extend({
size:{
x:364,y:75
},type:ig.Entity.TYPE.B,click:!1,scaleAxis:{
xAxis:!0,yAxis:!0
},animSheet:new ig.AnimationSheet("media/graphics/sprites/pauseMenu/pause_menu_buttons.png",364,75),name:"resume button",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentScale=this.initialScale=d.initialScale;
this.targetScale=
d.targetScale;
this.scaleUp=d.scaleUp;
this.scaleIncrements=d.scaleIncrements
},update:function(){
this.checkClickOnPause();
this.parent()
},clicked:function(){
this.click=!0
}
})
});
ig.baked=!0;

ig.module("game.entities.pause-buttons.button-restart").requires("game.entities.pause-buttons.paused-menu").defines(function(){
EntityButtonRestart=EntityPausedMenu.extend({
size:{
x:364,y:75
},type:ig.Entity.TYPE.B,click:!1,scaleAxis:{
xAxis:!0,yAxis:!0
},animSheet:new ig.AnimationSheet("media/graphics/sprites/pauseMenu/pause_menu_buttons.png",364,75),name:"restart button",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[1]);
this.currentScale=this.initialScale=d.initialScale;
this.targetScale=
d.targetScale;
this.scaleUp=d.scaleUp;
this.scaleIncrements=d.scaleIncrements
},update:function(){
this.checkClickOnPause();
this.parent()
},clicked:function(){
this.click=!0;
this.currentAnim.alpha=0.5
}
})
});
ig.baked=!0;

ig.module("game.entities.screen-game").requires("game.entities.screen","game.entities.screen-how-to-play","game.entities.how-to-play.play-tutorial","game.entities.answer-buttons.button-yes","game.entities.answer-buttons.button-no","game.entities.game.shape","game.entities.game.right-icon","game.entities.game.question-text","game.entities.game.trial-bar","game.entities.game.score-bar","game.entities.game.button-pause","game.entities.game.mute-button","game.entities.game.message-box","game.entities.game.wrong-icon",
"game.entities.game.countdown","game.entities.game.highlight","game.entities.game.in-game","game.entities.pause-buttons.paused-menu","game.entities.pause-buttons.button-paused","game.entities.pause-buttons.button-home","game.entities.pause-buttons.button-how-to-play","game.entities.pause-buttons.button-resume","game.entities.pause-buttons.button-restart").defines(function(){
EntityScreenGame=EntityScreen.extend({
states:{
_GAMEINIT:-1,_GAMESTART:0,_GAMERUN:1,_CORRECTANSWER:2,_WRONGANSWER:3,_GAMEOVER:4,
_GAMEPAUSE:5
},spawnPositions:{
highlightX:50,highlightY:130,scoreBarX:294,buttonNoX:261,buttonYesX:35,answerButtonsY:550,trialBarX:120,topBarY:25,countdownX:165,countdownY:235,outOfScreenXRight:480,outOfScreenYBottom:640,outOfScreenXLeft:0,outOfScreenYTop:0,shapeY:170,shapeX:100,questionTextX:60,questionTextY:480,pauseButtonX:20,pauseButtonY:21,muteButtonX:67,answerIconX:165,answerIconY:235,pausedMenuButtonsX:72,resumeButtonY:176,restartButtonY:260,homeButtonY:344,howToPlayButtonY:428,pausedButtonX:10,
pausedButtonY:14
},objectSize:{
questionTextSizeX:368,shapeSizeX:292
},tweenTimes:{
shapeTweenIn:0.5,shapeTweenOut:0.6,questionTextTween:0.9,betweenScreenPause:0.15
},spawnTimes:{
shapeBeginTweenTime:2,shapeEndTweenTime:2.1,newShapeDisplayTime:3.5
},questionStart:1,chosenButton:0,shapeTweenTimeDecrementValue:0.5,ignorePause:!0,_NUMBEROFSHAPES:9,_questionTextArrived:!1,_newShapeGenerated:!1,_maxClicks:1,_pauseButtonClicks:0,_muteButtonClicks:0,_resumeButtonClicks:0,_backButtonClicks:0,_howToPlayButtonClicks:0,
init:function(b,c,d){
this.parent(b,c,d);
this._state=this.states._GAMEINIT;
this.runCountdownOnce=!0;
ig.game.soundEnabled=!0;
ig.global.wm||this.createTopBar()
},update:function(){
this.checkPause();
switch(this._state){
case this.states._GAMEINIT:this.countDown.done&&this.countDown.fadeOut&&(this._state=this.states._GAMESTART);
break;
case this.states._GAMEPAUSE:ig.game.paused&&(ig.system.context.globalAlpha=1,this.checkPausedMenuButtonClicks());
break;
case this.states._GAMESTART:this.checkObjectForNull(this.shapeSpawn)&&
(this.checkObjectForNull(this.rightIcon)||(this.rightIcon.kill(),this.rightIcon=null),this.checkObjectForNull(this.wrongIcon)||(this.wrongIcon.kill(),this.wrongIcon=null),this.spawnShapeInitial(),this.previousShapeType=this.shapeSpawn.currentShapeType,this.adjustDifficulty());
this.checkObjectForNull(this.spawnTimer)&&(this.spawnTimer=new ig.Timer);
this._state=this.states._GAMERUN;
break;
case this.states._GAMERUN:var b=this.spawnTimer.delta();
b>this.spawnTimes.shapeBeginTweenTime&&b<this.spawnTimes.shapeEndTweenTime&&
!this.shapeTweenOut&&(this.playSound("tween"),this.shapeSpawn.tween({
pos:{
x:this.spawnPositions.outOfScreenXRight+this.shapeSpawn.size.x
}
},this.tweenTimes.shapeTweenOut,{
onComplete:function(){
this.shapeSpawn.kill()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start(),this.shapeTweenOut=!0);
this.spawnTimer.delta()>this.spawnTimes.newShapeDisplayTime&&(this._newShapeGenerated||(b=2.5<Math.floor(5*Math.random())?{
shapeType:this.previousShapeType
}:{
shapeType:Math.floor(Math.random()*this._NUMBEROFSHAPES)
},
this.shapeSpawn=ig.game.spawnEntity(EntityShape,this.spawnPositions.outOfScreenXLeft-this.objectSize.shapeSizeX,this.spawnPositions.shapeY,b),this.playSound("tween"),this.shapeSpawn.tween({
pos:{
x:this.spawnPositions.shapeX
}
},this.tweenTimes.shapeTweenIn,{
easing:ig.Tween.Easing.Cubic.EaseOut
}).start(),this.questionText=ig.game.spawnEntity(EntityQuestionText,this.spawnPositions.outOfScreenXLeft-this.objectSize.questionTextSizeX,this.spawnPositions.questionTextY),this.questionText.tween({
pos:{
x:this.spawnPositions.questionTextX,
y:this.spawnPositions.questionTextY
}
},this.tweenTimes.questionTextTween,{
onComplete:function(){
this._questionTextArrived=!0
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start(),this._newShapeGenerated=!0),this._questionTextArrived&&(this.spawnYesNoButtons(),this.buttonYes.click?this.checkAnswer(0):this.buttonNo.click&&this.checkAnswer(1)));
break;
case this.states._CORRECTANSWER:this.resolveAnswer();
break;
case this.states._WRONGANSWER:this.resolveAnswer();
break;
case this.states._GAMEOVER:this.checkObjectForNull(ig.game.storage)||
(this.todaysDate=this.getTodaysDate(),this.scoreArray=ig.game.storage.isSet(this.todaysDate)?ig.game.storage.get(this.todaysDate):[],this.scoreArray.push(this.scoreBar.getScore()),ig.game.storage.set(this.todaysDate,this.scoreArray)),ig.game.director.jumpTo(LevelGameOver)
}this.parent()
},resolveAnswer:function(){
this.checkButtonYesNoClick();
this._state==this.states._WRONGANSWER?null==this.wrongIcon&&(this.playSound("wrong-answer"),this.spawnHighlight(),this.spawnIcon(),ig.game.sortEntitiesDeferred()):
null==this.rightIcon&&(this.playSound("correct-answer"),this.spawnHighlight(),this.spawnIcon(),ig.game.sortEntitiesDeferred());
this.shapeTweenOut||(this.shapeSpawn.kill(),this.shapeTweenOut=!0);
this.updateScore()
},checkAnswer:function(b){
switch(b){
case 0:this.shapeSpawn.currentShapeType==this.previousShapeType?(this.pauseTimer=new ig.Timer,this._state=this.states._CORRECTANSWER):(this.pauseTimer=new ig.Timer,this._state=this.states._WRONGANSWER);
this.chosenButton=0;
this.shapeTweenOut=this.buttonNo.click=
!1;
break;
case 1:this.shapeSpawn.currentShapeType!=this.previousShapeType?(this.pauseTimer=new ig.Timer,this._state=this.states._CORRECTANSWER):(this.pauseTimer=new ig.Timer,this._state=this.states._WRONGANSWER),this.chosenButton=1,this.shapeTweenOut=this.buttonYes.click=!1
}
},checkAllQuestionsAttempted:function(){
return this.trialBar.question<=this.trialBar._MAXQUESTION?!1:!0
},resetEntities:function(){
this.shapeSpawn.kill();
this.buttonYes.kill();
this.buttonNo.kill();
this.highlight.kill();
this.spawnTimer=
this.buttonNo=this.buttonYes=this.shapeSpawn=null;
this._newShapeGenerated=!1;
this.questionText.kill()
},wipeBeforeGameOverEntities:function(){
this.checkObjectForNull(this.scoreBar)||this.scoreBar.kill();
this.checkObjectForNull(this.trialBar)||this.trialBar.kill();
this.checkObjectForNull(this.pauseButton)||this.pauseButton.kill();
this.checkObjectForNull(this.muteButton)||this.muteButton.kill()
},createTopBar:function(){
this.checkObjectForNull(this.scoreBar)&&(this.scoreBar=ig.game.spawnEntity(EntityScoreBar,
this.spawnPositions.scoreBarX,this.spawnPositions.topBarY));
this.checkObjectForNull(this.trialBar)&&(this.trialBar=ig.game.spawnEntity(EntityTrialBar,this.spawnPositions.trialBarX,this.spawnPositions.topBarY),this.trialBar.question=this.questionStart);
this.checkObjectForNull(this.countDown)&&(this.countDown=ig.game.spawnEntity(EntityCountdown,this.spawnPositions.countdownX,this.spawnPositions.countdownY));
this.checkObjectForNull(this.pauseButton)&&(this.pauseButton=ig.game.spawnEntity(EntityButtonPause,
this.spawnPositions.pauseButtonX,this.spawnPositions.pauseButtonY));
this.checkObjectForNull(this.muteButton)&&(this.muteButton=ig.game.spawnEntity(EntityMuteButton,this.spawnPositions.muteButtonX,this.spawnPositions.pauseButtonY))
},decrementShapeTimes:function(b){
this.spawnTimes.shapeBeginTweenTime-=b;
this.spawnTimes.shapeEndTweenTime-=b;
this.spawnTimes.newShapeDisplayTime-=b
},createPauseMenu:function(){
var b={
scaleIncrements:0.04,initialScale:0,targetScale:1,scaleAxis:{
xAxis:!1,yAxis:!0
}
};
this.checkObjectForNull(this.resumeButton)&&
(this.resumeButton=ig.game.spawnEntity(EntityButtonResume,this.spawnPositions.pausedMenuButtonsX+desktopWidth,this.spawnPositions.resumeButtonY,b));
this.checkObjectForNull(this.restartButton)&&(this.restartButton=ig.game.spawnEntity(EntityButtonRestart,this.spawnPositions.pausedMenuButtonsX+desktopWidth,this.spawnPositions.restartButtonY,b));
this.checkObjectForNull(this.homeButton)&&(this.homeButton=ig.game.spawnEntity(EntityButtonHome,this.spawnPositions.pausedMenuButtonsX+desktopWidth,this.spawnPositions.homeButtonY,
b));
this.checkObjectForNull(this.howToPlayButton)&&(this.howToPlayButton=ig.game.spawnEntity(EntityButtonHowToPlay,this.spawnPositions.pausedMenuButtonsX+desktopWidth,this.spawnPositions.howToPlayButtonY,b));
this.checkObjectForNull(this.pausedButton)&&(this.pausedButton=ig.game.spawnEntity(EntityButtonPaused,this.spawnPositions.pausedButtonX+desktopWidth,this.spawnPositions.pausedButtonY,b))
},checkPause:function(){
!this.checkObjectForNull(this.pauseButton)&&this.pauseButton.click&&this._pauseButtonClicks<
this._maxClicks&&(this._pauseButtonClicks++,this.previousAlpha=ig.system.context.globalAlpha,this.previousState=this._state,this._state=this.states._GAMEPAUSE,this.pausingTimers(),this.onPause())
},onPause:function(){
if(!this.checkObjectForNull(this.pauseButton)&&this.pauseButton.click){
this.createPauseMenu();
var b=ig.game.getEntitiesByType(EntityInGame);
if(0>b[0].pos.x)for(index=0;
index<b.length;
index++)b[index].resumeTweens(),b[index].tween({
pos:{
x:b[index].pos.x+desktopWidth
}
},this.tweenTimes.betweenScreenPause).start();

else for(index=0;
index<b.length;
index++)b[index].pauseTweens(),0>b[index].pos.x||b[index].pos.x+b[index].size.x>desktopWidth?"countdown"===b[index].name?(b[index].kill(),this.countDown=null):"question text"===b[index].name?b[index].tween({
pos:{
x:b[index].pos.x-desktopWidth
}
},this.tweenTimes.betweenScreenPause).start():"shape"===b[index].name?0>b[index].pos.x?b[index].tween({
pos:{
x:b[index].pos.x-desktopWidth
}
},this.tweenTimes.betweenScreenPause).start():b[index].kill():b[index].kill():b[index].tween({
pos:{
x:b[index].pos.x-
desktopWidth
}
},this.tweenTimes.betweenScreenPause).start();
this.pauseMenuEntities=ig.game.getEntitiesByType(EntityPausedMenu);
if(480<this.pauseMenuEntities[0].pos.x)for(index=0;
index<this.pauseMenuEntities.length;
index++)this.pauseMenuEntities[index].pauseTweens(),this.pauseMenuEntities[index].tween({
pos:{
x:this.pauseMenuEntities[index].pos.x-desktopWidth
}
},this.tweenTimes.betweenScreenPause,{
onComplete:function(){
ig.game.paused=!0;
this._resumeButtonClicks=this._pauseButtonClicks=0
}.bind(this)
}).start();

else for(index=0;
index<this.pauseMenuEntities.length;
index++)this.pauseMenuEntities[index].resumeTweens(),this.pauseMenuEntities[index].tween({
pos:{
x:this.pauseMenuEntities[index].pos.x+desktopWidth
}
},this.tweenTimes.betweenScreenPause,{
onComplete:function(){
this._pauseButtonClicks=0
}
}).start();
this.pauseButton.click=!1
}
},pausingTimers:function(){
this.checkObjectForNull(this.spawnTimer)||this.spawnTimer.pause();
this.checkObjectForNull(this.pauseTimer)||this.pauseTimer.pause();
this.checkObjectForNull(this.countDown)||
(this.checkObjectForNull(this.countDown.pulseTimer)||this.countDown.pulseTimer.pause(),this.checkObjectForNull(this.countDown.countDownTimer)||this.countDown.countDownTimer.pause())
},unpausingTimers:function(){
this.checkObjectForNull(this.spawnTimer)||this.spawnTimer.unpause();
this.checkObjectForNull(this.pauseTimer)||this.pauseTimer.unpause();
this.checkObjectForNull(this.countDown)||(this.checkObjectForNull(this.countDown.pulseTimer)||this.countDown.pulseTimer.unpause(),this.checkObjectForNull(this.countDown.countDownTimer)||
this.countDown.countDownTimer.unpause())
},playSound:function(b){
ig.ua.android||ig.game.soundEnabled&&createjs.Sound.play(b)
},onHowToPlay:function(){
if(this.checkObjectForNull(this.howToPlayScreen))this.howToPlayScreen=ig.game.spawnEntity(EntityScreenHowToPlay,0,0),this.howToPlayScreen.tween({
pos:{
x:desktopWidth
}
},this.tweenTimes.betweenScreenPause).start();
else{
var b=ig.game.getEntitiesByType(EntityPlayTutorial);
if(b[0].pos.x>=desktopWidth)for(index=0;
index<b.length;
index++)"paging"==b[index].name?
b[index].tween({
pos:{
x:b[index].pos.x-3*desktopWidth
}
},this.tweenTimes.betweenScreenPause).start():"back button"==b[index].name?b[index].tween({
pos:{
x:b[index].pos.x-3*desktopWidth
}
},this.tweenTimes.betweenScreenPause,{
onComplete:function(){
this.howToPlayScreen.backButton.click=!1;
this._howToPlayButtonClicks=this._backButtonClicks=0
}.bind(this)
}).start():b[index].tween({
pos:{
x:b[index].pos.x-3*desktopWidth
}
},this.tweenTimes.betweenScreenPause).start();
else for(index=0;
index<b.length;
index++)index!=
b.length-1?b[index].tween({
pos:{
x:b[index].pos.x+3*desktopWidth
}
},this.tweenTimes.betweenScreenPause).start():b[index].tween({
pos:{
x:b[index].pos.x+3*desktopWidth
}
},this.tweenTimes.betweenScreenPause,{
onComplete:function(){
this.howToPlayScreen.backButton.click=!1;
this._howToPlayButtonClicks=this._backButtonClicks=0
}.bind(this)
}).start()
}if(0>this.pauseMenuEntities[0].pos.x)for(index=0;
index<this.pauseMenuEntities.length;
index++)this.pauseMenuEntities[index].pauseTweens(),this.pauseMenuEntities[index].tween({
pos:{
x:this.pauseMenuEntities[index].pos.x+
desktopWidth
}
},this.tweenTimes.betweenScreenPause).start();
else for(index=0;
index<this.pauseMenuEntities.length;
index++)this.pauseMenuEntities[index].resumeTweens(),this.pauseMenuEntities[index].tween({
pos:{
x:this.pauseMenuEntities[index].pos.x-desktopWidth
}
},this.tweenTimes.betweenScreenPause).start()
},spawnShapeInitial:function(){
var b={
shapeType:Math.floor(Math.random()*this._NUMBEROFSHAPES)
};
this.shapeSpawn=ig.game.spawnEntity(EntityShape,this.spawnPositions.outOfScreenXLeft,this.spawnPositions.shapeY,
b);
this.playSound("tween");
this.shapeSpawn.tween({
pos:{
x:this.spawnPositions.shapeX
}
},this.tweenTimes.shapeTweenIn,{
easing:ig.Tween.Easing.Cubic.EaseOut
}).start();
this.shapeTweenOut=!1
},spawnHighlight:function(){
this.highlight=ig.game.spawnEntity(EntityHighlight,this.spawnPositions.highlightX,this.spawnPositions.highlightY,{
scaleIncrements:0.05,initialScale:0,targetScale:1,scaleAxis:{
xAxis:!0,yAxis:!1
}
})
},spawnIcon:function(){
this._state==this.states._CORRECTANSWER?this.rightIcon=ig.game.spawnEntity(EntityRightIcon,
this.spawnPositions.answerIconX,this.spawnPositions.answerIconY,{
scaleIncrements:0.05,initialScale:0,targetScale:1
}):this.wrongIcon=ig.game.spawnEntity(EntityWrongIcon,this.spawnPositions.answerIconX,this.spawnPositions.answerIconY,{
scaleIncrements:0.05,initialScale:0,targetScale:1
})
},spawnYesNoButtons:function(){
if(null==this.buttonYes||void 0==this.buttonYes)this.buttonYes=ig.game.spawnEntity(EntityButtonYes,this.spawnPositions.buttonYesX,this.spawnPositions.answerButtonsY,{
scaleIncrements:0.05,
initialScale:0,targetScale:1,scaleAxis:{
xAxis:!1,yAxis:!0
}
});
if(null==this.buttonNo||void 0==this.buttonNo)this.buttonNo=ig.game.spawnEntity(EntityButtonNo,this.spawnPositions.buttonNoX,this.spawnPositions.answerButtonsY,{
scaleIncrements:0.05,initialScale:0,targetScale:1,scaleAxis:{
xAxis:!1,yAxis:!0
}
})
},updateScore:function(){
2<this.pauseTimer.delta()&&(this._state==this.states._CORRECTANSWER&&this.scoreBar.incrementScore(1),this.checkForGameOverState())
},checkForGameOverState:function(){
this.resetEntities();

this._state=this.states._GAMESTART;
this.trialBar.question++;
this.checkAllQuestionsAttempted()&&(this._state=this.states._GAMEOVER)
},checkPausedMenuButtonClicks:function(){
!this.checkObjectForNull(this.resumeButton)&&this.resumeButton.click&&this._resumeButtonClicks<this._maxClicks&&(this._resumeButtonClicks++,this._state=this.previousState==this.states._GAMEINIT&&null==this.countDown?this.states._GAMESTART:this.previousState,ig.system.context.globalAlpha=this.previousAlpha,this.pauseButton.click=
!0,this.onPause(),this.unpausingTimers(),ig.game.paused=!1,this.resumeButton.click=!1,this.restartButton.click=!1,this.homeButton.click=!1,this.howToPlayButton.click=!1,this.pauseButton.click=!1);
!this.checkObjectForNull(this.restartButton)&&this.restartButton.click&&(ig.game.director.reloadLevel(),ig.game.paused=!1,this.resumeButton.click=!1,this.restartButton.click=!1,this.homeButton.click=!1,this.howToPlayButton.click=!1);
!this.checkObjectForNull(this.homeButton)&&this.homeButton.click&&(ig.game.director.jumpTo(LevelHomeMenu),
ig.game.paused=!1,this.resumeButton.click=!1,this.restartButton.click=!1,this.homeButton.click=!1,this.howToPlayButton.click=!1);
this.checkObjectForNull(this.howToPlayButton)||(this.howToPlayButton.click&&this._howToPlayButtonClicks<this._maxClicks&&(this._howToPlayButtonClicks++,this.onHowToPlay(),this.howToPlayButton.click=!1,this.resumeButton.click=!1,this.restartButton.click=!1,this.homeButton.click=!1),!this.checkObjectForNull(this.howToPlayScreen)&&!this.checkObjectForNull(this.howToPlayScreen.backButton)&&
(this.howToPlayScreen.backButton.click&&this._backButtonClicks<this._maxClicks)&&(this._backButtonClicks++,this.onHowToPlay(),this.howToPlayScreen.backButton.click=!1))
},adjustDifficulty:function(){
if(!this.checkObjectForNull(this.trialBar))switch(this.trialBar.question){
case 3:this.decrementShapeTimes(this.shapeTweenTimeDecrementValue);
break;
case 7:this.decrementShapeTimes(this.shapeTweenTimeDecrementValue);
break;
case 9:this.decrementShapeTimes(this.shapeTweenTimeDecrementValue);
break;
case 12:this.decrementShapeTimes(0.2)
}
},
checkButtonYesNoClick:function(){
0!=this.chosenButton?(this.buttonNo.click=!0,this.buttonYes.click=!1):(this.buttonYes.click=!0,this.buttonNo.click=!1)
}
})
});
ig.baked=!0;

ig.module("game.levels.game").requires("impact.image","game.entities.overlay","game.entities.screen-game","game.entities.pointer").defines(function(){
LevelGame={
entities:[{
type:"EntityOverlay",x:32,y:110
},{
type:"EntityScreenGame",x:0,y:0
},{
type:"EntityPointer",x:0,y:-16
}],layer:[{
name:"background",width:30,height:40,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/wood_background.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,
12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,
157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,
281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330],[331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390],[391,392,393,394,395,396,397,398,399,400,401,402,403,404,
405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420],[421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450],[451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,
529,530,531,532,533,534,535,536,537,538,539,540],[541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570],[571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630],[631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,
653,654,655,656,657,658,659,660],[661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690],[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,
777,778,779,780],[781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870],[871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],
[901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930],[931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,
1020],[1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110],[1111,1112,1113,1114,1115,1116,1117,1118,
1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170],[1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelGameResources=[new ig.Image("media/graphics/backgrounds/wood_background.jpg")]
});

ig.baked=!0;

ig.module("game.entities.game-over.score").requires("impact.entity").defines(function(){
EntityScore=ig.Entity.extend({
size:{
x:48,y:48
},score:0,sizeOfFont:44,theText:"Your Score",sizeOfFont:{
yourScore:48,score:76
},name:"score",init:function(b,c,d){
this.parent(b,c,d)
},draw:function(){
ig.system.context.fillStyle="white";
ig.system.context.font=this.sizeOfFont.yourScore+"px Frutiger";
ig.system.context.fillText(this.theText,this.pos.x+desktopWidth/2-ig.system.context.measureText(this.theText).width/2,this.pos.y+
this.sizeOfFont.yourScore);
ig.system.context.fillStyle="white";
ig.system.context.font=this.sizeOfFont.score+"px Frutiger";
ig.system.context.fillText(this.score,this.pos.x+desktopWidth/2-ig.system.context.measureText(this.score).width/2,this.pos.y+45+this.sizeOfFont.score);
this.parent()
},setScore:function(b){
this.score=b
}
})
});
ig.baked=!0;

ig.module("game.entities.game-over.congrats-icon").requires("impact.entity").defines(function(){
EntityCongratsIcon=ig.Entity.extend({
size:{
x:230,y:230
},animSheet:new ig.AnimationSheet("media/graphics/sprites/gameover/congrats_icon.png",230,230),initialScale:0,targetScale:1,scaleIncrements:0.05,name:"congrats icon",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentScale=this.initialScale;
this.scaleAxis={
xAxis:!0,yAxis:!0
}
},update:function(){
this.targetScale>this.initialScale?
this.currentScale<this.targetScale&&(this.currentScale+=this.scaleIncrements):this.currentScale>this.targetScale&&(this.currentScale-=this.scaleIncrements);
this.setScale(this.currentScale,this.currentScale);
this.parent()
},checkScale:function(){
this.scaleAxis.yAxis&&this.scaleAxis.xAxis?this.setScale(this.currentScale,this.currentScale):this.scaleAxis.yAxis?this.setScale(1,this.currentScale):this.scaleAxis.xAxis?this.setScale(this.currentScale,1):this.setScale(this.currentScale,this.currentScale)
}
})
});

ig.baked=!0;

ig.module("game.entities.game-over.congrats-message").requires("impact.entity").defines(function(){
EntityCongratsMessage=ig.Entity.extend({
size:{
x:48,y:48
},name:"Congrats Message",sizeOfFont:{
congrats:52,message:28
},theText:{
congratulations:"Congratulations",completed:"You've completed your",training:"training today."
},init:function(b,c,d){
this.parent(b,c,d)
},draw:function(){
ig.system.context.fillStyle="white";
ig.system.context.font=this.sizeOfFont.congrats+"px Frutiger";
ig.system.context.fillText(this.theText.congratulations,this.pos.x+
desktopWidth/2-ig.system.context.measureText(this.theText.congratulations).width/2,this.pos.y+25);
ig.system.context.fillStyle="white";
ig.system.context.font=this.sizeOfFont.message+"px Frutiger";
ig.system.context.fillText(this.theText.completed,this.pos.x+desktopWidth/2-ig.system.context.measureText(this.theText.completed).width/2,this.pos.y+68);
" training today.";
ig.system.context.fillText(this.theText.training,this.pos.x+desktopWidth/2-ig.system.context.measureText(this.theText.training).width/
2,this.pos.y+100);
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.game-over.button-weekly-result").requires("game.entities.game.in-game").defines(function(){
EntityButtonWeeklyResult=EntityInGame.extend({
size:{
x:364,y:75
},type:ig.Entity.TYPE.B,click:!1,initialScale:0,targetScaleX:1,targetScaleY:1,scaleIncrements:0.04,scaleAxis:{
xAxis:!0,yAxis:!0
},animSheet:new ig.AnimationSheet("media/graphics/sprites/pauseMenu/pause_menu_buttons.png",364,75),name:"weekly result button",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[4]);
this.currentScaleY=
this.currentScaleX=this.initialScale;
if(null!=d.targetScaleX||void 0!=d.targetScaleX)this.targetScaleX=d.targetScaleX;
if(null!=d.targetScaleY||void 0!=d.targetScaleY)this.targetScaleY=d.targetScaleY
},update:function(){
this.targetScaleX>this.initialScale?this.currentScaleX<this.targetScaleX&&(this.currentScaleX+=this.scaleIncrements):this.currentScaleX>this.targetScaleX&&(this.currentScaleX-=this.scaleIncrements);
this.checkScale();
this.targetScaleY>this.initialScale?this.currentScaleY<this.targetScaleY&&
(this.currentScaleY+=this.scaleIncrements):this.currentScaleY>this.targetScaleY&&(this.currentScaleY-=this.scaleIncrements);
this.checkScale();
this.click||(this.currentAnim.alpha=1);
this.parent()
},clicked:function(){
this.click=!0;
this.currentAnim.alpha=0.5
},checkScale:function(){
this.scaleAxis.yAxis&&this.scaleAxis.xAxis?this.setScale(this.currentScaleX,this.currentScaleY):this.scaleAxis.yAxis?this.setScale(1,this.currentScaleY):this.scaleAxis.xAxis?this.setScale(this.currentScaleX,1):this.setScale(this.currentScaleX,
this.currentScaleY)
}
})
});
ig.baked=!0;

ig.module("game.entities.game-over.confetti-generator").requires("impact.entity").defines(function(){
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
this._MAXPARTICLES=5<d.score&&10>=d.score?50:
10<d.score&&15>=d.score?100:25;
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
x:Math.random()*this.confettiArea.x,y:Math.random()*this.confettiArea.y,r:this.randomFromTo(5,30),d:Math.random()*this._MAXPARTICLES+10,color:"rgb("+this.colour.r+","+this.colour.g+","+this.colour.b+")",tilt:Math.floor(10*Math.random())-
10,tiltAngleIncremental:0.07*Math.random()+0.05,tiltAngle:0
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
x:Math.random()*this.confettiArea.x,y:-10,r:c.r,d:c.d,color:c.color,
tilt:Math.floor(10*Math.random())-10,tiltAngle:c.tiltAngle,tiltAngleIncremental:c.tiltAngleIncremental
}:0<Math.sin(this.angle)?{
x:-5,y:Math.random()*this.confettiArea.y,r:c.r,d:c.d,color:c.color,tilt:Math.floor(10*Math.random())-10,tiltAngleIncremental:c.tiltAngleIncremental
}:{
x:this.confettiArea.x+5,y:Math.random()*this.confettiArea.y,r:c.r,d:c.d,color:c.color,tilt:Math.floor(10*Math.random())-10,tiltAngleIncremental:c.tiltAngleIncremental
}
}this.parent()
},draw:function(){
var b=ig.system.context;

b.save();
for(var c=0;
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

ig.module("game.entities.screen-gameover").requires("game.entities.game-over.score","game.entities.game-over.congrats-icon","game.entities.game-over.congrats-message","game.entities.screen","game.entities.game-over.button-weekly-result","game.entities.game-over.confetti-generator").defines(function(){
EntityScreenGameover=EntityScreen.extend({
spawnPositions:{
scoreX:0,scoreY:26,congratsIconX:0,congratsIconY:165,congratsMessageX:0,congratsMessageY:426,weeklyResultButtonX:61,weeklyResultButtonY:552,confettiGeneratorX:240,
confettiGeneratorY:0
},currentScore:0,init:function(b,c,d){
this.parent(b,c,d);
this.congratsTimer=new ig.Timer;
this.todaysDate=this.getTodaysDate();
ig.global.wm||this.spawnGameOverEntities()
},update:function(){
1.2<this.congratsTimer.delta()&&(this.checkObjectForNull(this.weeklyResultButton)&&(this.weeklyResultButton=ig.game.spawnEntity(EntityButtonWeeklyResult,this.spawnPositions.weeklyResultButtonX,this.spawnPositions.weeklyResultButtonY)),this.weeklyResultButton.click&&ig.game.director.jumpTo(LevelWeeklyResult));

this.parent()
},getScore:function(b){
if(!this.checkObjectForNull(ig.game.storage)&&ig.game.storage.isSet(this.todaysDate))return ig.game.storage.get(this.todaysDate)[b]
},spawnGameOverEntities:function(){
this.checkObjectForNull(this.theScore)&&(this.theScore=ig.game.spawnEntity(EntityScore,this.spawnPositions.scoreX,this.spawnPositions.scoreY-100),this.theScore.tween({
pos:{
y:this.spawnPositions.scoreY
}
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start(),this.currentScore=
this.getScore(ig.game.storage.get(this.todaysDate).length-1),this.theScore.setScore(this.currentScore));
this.checkObjectForNull(this.congratsIcon)&&(this.congratsIcon=ig.game.spawnEntity(EntityCongratsIcon,this.spawnPositions.congratsIconX+(desktopWidth/2-115),this.spawnPositions.congratsIconY));
this.checkObjectForNull(this.congratsMessage)&&(this.congratsMessage=ig.game.spawnEntity(EntityCongratsMessage,this.spawnPositions.congratsMessageX-200,this.spawnPositions.congratsMessageY),this.congratsMessage.tween({
pos:{
x:0
}
},
0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start());
this.checkObjectForNull(this.confettiGenerator)&&(this.confettiGenerator=ig.game.spawnEntity(EntityConfettiGenerator,this.spawnPositions.confettiGeneratorX,this.spawnPositions.confettiGeneratorY-48,{
score:this.currentScore
}))
}
})
});
ig.baked=!0;

ig.module("game.levels.game-over").requires("impact.image","game.entities.screen-gameover","game.entities.pointer").defines(function(){
LevelGameOver={
entities:[{
type:"EntityScreenGameover",x:0,y:0
},{
type:"EntityPointer",x:0,y:-16
}],layer:[{
name:"background",width:30,height:40,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/wood_background.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,
25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,
167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,
291,292,293,294,295,296,297,298,299,300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330],[331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390],[391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,
415,416,417,418,419,420],[421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450],[451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,
539,540],[541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570],[571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630],[631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660],[661,
662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690],[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,782,783,784,785,
786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870],[871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,906,907,908,909,
910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930],[931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,1026,
1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110],[1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,
1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170],[1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelGameOverResources=[new ig.Image("media/graphics/backgrounds/wood_background.jpg")]
});
ig.baked=!0;

ig.module("game.entities.weekly-chart.button-weekly-chart").requires("game.entities.game.in-game").defines(function(){
EntityButtonWeeklyChart=EntityInGame.extend({
size:{
x:364,y:75
},type:ig.Entity.TYPE.B,click:!1,initialScale:0,targetScaleX:1,targetScaleY:1,scaleIncrements:0.04,animSheet:new ig.AnimationSheet("media/graphics/sprites/pauseMenu/pause_menu_buttons.png",364,75),name:"weekly chart button",scaleAxis:{
xAxis:!0,yAxis:!0
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[5]);
this.currentScaleY=
this.currentScaleX=this.initialScale;
if(null!=d.targetScaleX||void 0!=d.targetScaleX)this.targetScaleX=d.targetScaleX;
if(null!=d.targetScaleY||void 0!=d.targetScaleY)this.targetScaleY=d.targetScaleY
},update:function(){
this.targetScaleX>this.initialScale?this.currentScaleX<this.targetScaleX&&(this.currentScaleX+=this.scaleIncrements):this.currentScaleX>this.targetScaleX&&(this.currentScaleX-=this.scaleIncrements);
this.checkScale();
this.targetScaleY>this.initialScale?this.currentScaleY<this.targetScaleY&&
(this.currentScaleY+=this.scaleIncrements):this.currentScaleY>this.targetScaleY&&(this.currentScaleY-=this.scaleIncrements);
this.checkScale();
this.click||(this.currentAnim.alpha=1);
this.parent()
},clicked:function(){
this.currentAnim.alpha=0.5;
this.click=!0
},checkScale:function(){
this.scaleAxis.yAxis&&this.scaleAxis.xAxis?this.setScale(this.currentScaleX,this.currentScaleY):this.scaleAxis.yAxis?this.setScale(1,this.currentScaleY):this.scaleAxis.xAxis?this.setScale(this.currentScaleX,1):this.setScale(this.currentScaleX,
this.currentScaleY)
}
})
});
ig.baked=!0;
ig.module("game.entities.weekly-chart.day-indicator").requires("game.entities.game.in-game").defines(function(){
EntityDayIndicator=EntityInGame.extend({
size:{
x:338,y:64
},zIndex:0,name:"high score day indicator",animSheet:new ig.AnimationSheet("media/graphics/sprites/weeklyResult/day_indicator.png",338,64),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
}
})
});
ig.baked=!0;

ig.module("game.entities.weekly-chart.result").requires("game.entities.weekly-chart.day-indicator","game.entities.game.in-game").defines(function(){
EntityResult=EntityInGame.extend({
size:{
x:48,y:48
},sizeOfFont:{
theTitle:50,days:30
},zIndex:1,dateKeys:[0,1,2,3,4,5,6],text:{
theTitle:"This Week's Score"
},totalScore:[],dayText:"Mon Tue Wed Thu Fri Sat Sun".split(" "),highestScore:0,name:"this week's result",spacing:{
titleY:55,daysX:110,daysY:50,indicatorY:5,scoreX:-100,indicatorX:180
},spawnPositions:{
indicatorX:0,
indicatorY:0
},init:function(b,c,d){
this.parent(b,c,d);
this.today=new Date;
this.todaysDate=this.getTodaysDate();
this.getThisWeeksKeys();
this.processScore();
this.getHighestScorePosition();
this.checkObjectForNull(this.highestScoreIndicator)&&(this.highestScoreIndicator=ig.game.spawnEntity(EntityDayIndicator,this.spawnPositions.indicatorX,this.spawnPositions.indicatorY))
},update:function(){
this.parent()
},draw:function(){
ig.system.context.save();
ig.system.context.fillStyle="white";
ig.system.context.textAlign=
"start";
ig.system.context.font=this.sizeOfFont.theTitle+"px Frutiger";
ig.system.context.fillText(this.text.theTitle,this.pos.x+desktopWidth/2-ig.system.context.measureText(this.text.theTitle).width/2,this.pos.y+this.spacing.titleY);
ig.system.context.textAlign="left";
ig.system.context.font=this.sizeOfFont.days+"px Frutiger";
for(index=0;
index<this.dayText.length;
index++)ig.system.context.fillText(this.dayText[index],this.pos.x+desktopWidth/2-this.spacing.daysX,this.pos.y+this.spacing.titleY+this.spacing.daysY*
(index+1));
ig.system.context.textAlign="right";
for(index=0;
index<this.totalScore.length;
index++)ig.system.context.fillText(this.totalScore[index],this.pos.x+desktopWidth/2-this.spacing.scoreX,this.pos.y+this.spacing.titleY+this.spacing.daysY*(index+1));
ig.system.context.textAlign="start";
ig.system.context.restore();
this.parent()
},getTodaysDate:function(){
this.date=new Date;
return this.date.getDate()+":"+(this.date.getMonth()+1)+":"+this.date.getFullYear()
},getFormattedDateKey:function(b){
return b.getDate()+
":"+(b.getMonth()+1)+":"+b.getFullYear()
},getThisWeeksKeys:function(){
var b=this.date.getDay();
this.weekStart=new Date;
switch(b){
case 0:this.weekStart=new Date(this.date.getFullYear(),this.date.getMonth(),this.date.getDate()-6);
break;
case 1:this.weekStart=new Date(this.date.getFullYear(),this.date.getMonth(),this.date.getDate());
break;
case 2:this.weekStart=new Date(this.date.getFullYear(),this.date.getMonth(),this.date.getDate()-1);
break;
case 3:this.weekStart=new Date(this.date.getFullYear(),this.date.getMonth(),
this.date.getDate()-2);
break;
case 4:this.weekStart=new Date(this.date.getFullYear(),this.date.getMonth(),this.date.getDate()-3);
break;
case 5:this.weekStart=new Date(this.date.getFullYear(),this.date.getMonth(),this.date.getDate()-4);
break;
case 6:this.weekStart=new Date(this.date.getFullYear(),this.date.getMonth(),this.date.getDate()-5)
}for(index=0;
index<this.dateKeys.length;
index++)b=new Date(this.weekStart.getFullYear(),this.weekStart.getMonth(),this.weekStart.getDate()+index),this.dateKeys[index]=
this.getFormattedDateKey(b)
},processScore:function(){
var b=this.highScoreIndex=0;
for(index=0;
index<this.dateKeys.length;
index++){
var c=0;
this.scoreArray=ig.game.storage.get(this.dateKeys[index]);
if(!this.checkObjectForNull(this.scoreArray)){
for(newIndex=0;
newIndex<this.scoreArray.length;
newIndex++)var d=parseInt(this.scoreArray[newIndex]),c=c+d;
c>b&&(b=c,this.highScoreIndex=index)
}this.totalScore[index]=c
}
},checkObjectForNull:function(b){
return null==b||void 0==b?!0:!1
},getHighestScorePosition:function(){
this.spawnPositions.indicatorX=
this.pos.x+desktopWidth/2-this.spacing.indicatorX;
this.spawnPositions.indicatorY=this.pos.y+this.spacing.titleY+this.spacing.indicatorY+this.spacing.daysY*this.highScoreIndex
}
})
});
ig.baked=!0;

ig.module("game.entities.weekly-chart.bar").requires("game.entities.game.in-game").defines(function(){
EntityBar=EntityInGame.extend({
size:{
x:40,y:10
},animSheet:new ig.AnimationSheet("media/graphics/sprites/weeklyResult/bar.png",40,10),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("grey",1,[d.animNumber]);
this.addAnim("white",1,[d.animNumber])
}
})
});
ig.baked=!0;

ig.module("game.entities.weekly-chart.bar-chart").requires("game.entities.game.in-game","game.entities.weekly-chart.bar").defines(function(){
EntityBarChart=EntityInGame.extend({
size:{
x:48,y:48
},sizeOfFont:{
dates:21,theTitle:50,mainDate:30
},intervalTimes:{
fallingBlock:0.02,textDrawingAcross:0.1,textDrawingAbove:0.2
},offset:{
datesX:18,datesY:390,bar:-100
},text:{
theTitle:"Weekly Score Chart"
},spacing:{
titleY:55,line:10,currentDateTextY:50,lineDateY:43,chartY:270,baselineY:20
},dayPositions:[55,110,165,
220,275,330,385],spawnPositions:{
leftIndicatorX:8,indicatorY:240,rightIndicatorX:432
},barSize:{
y:10,x:40
},firstPlayKey:"firstTime",lineLength:150,lineThickness:2,bottomLineLength:0,bottomLineThickness:6,currentNumberOfBlocks:0,currentTextIndex:0,highestBlockIndex:0,thisWeeksScores:[],thisWeeksInitialScores:[],highestScoreThisWeek:0,numberOfGreyBarsToDraw:Array(7),numberOfWhiteBarsToDraw:Array(7),currentIndex:0,currentInnerIndex:0,done:!1,blockColor:{
grey:"#D9D9D9",white:"#FFFFFF",blue:"#3DA5C0",darkBlue:"#27697A"
},
xBlockIndex:0,yBlockIndex:0,zIndex:1,datesDayMonth:[],debug:!0,init:function(b,c,d){
this.parent(b,c,d);
this.firstPlayDate=new Date(ig.game.storage.get(this.firstPlayKey));
this.drawTimer=new ig.Timer;
this.innerDrawTimer=new ig.Timer;
this.innerDrawTextTimer=new ig.Timer;
this.spawnBlockTimer=new ig.Timer;
ig.system.context.font=this.sizeOfFont.dates+"px Frutiger";
this.today=d.result.today;
this.weekStartDate=this._RESULTWEEKSTARTDATE=d.result.weekStart;
b=d.result.dateKeys.length;
this.getDatesToDraw(b,
d.result.weekStart);
this.getInitialScores(b,d.result.dateKeys);
this.getTotalScores(b,d.result.dateKeys);
this.calculateNumberOfBarsToDraw();
this.currentDate=d.result.date;
this.currentDateText=this.currentDate.getFullYear()
},update:function(){
null!=this.firstPlayDate&&(this.firstPlayDate.getDate()>=this.weekStartDate.getDate()&&this.firstPlayDate.getMonth()>=this.weekStartDate.getMonth()&&this.firstPlayDate.getFullYear()>=this.weekStartDate.getFullYear()?null!=this.leftIndicator&&(this.leftIndicator.kill(),
this.leftIndicator=null):this.checkObjectForNull(this.leftIndicator)&&(this.leftIndicator=ig.game.spawnEntity(EntityNextIndicator,this.pos.x+this.spawnPositions.leftIndicatorX,this.pos.y+this.spawnPositions.indicatorY,{
animNumber:1
})));
this.rightIndicatorClick();
this.leftIndicatorClick();
this.weekStartDate.getDate()==this._RESULTWEEKSTARTDATE.getDate()&&this.weekStartDate.getMonth()==this._RESULTWEEKSTARTDATE.getMonth()&&this.weekStartDate.getFullYear()==this._RESULTWEEKSTARTDATE.getFullYear()&&null!=
this.rightIndicator&&(this.rightIndicator.kill(),this.rightIndicator=null);
this.parent()
},draw:function(){
this.drawText();
this.drawBarChart();
this.parent()
},rightIndicatorClick:function(){
null!=this.rightIndicator&&this.rightIndicator.click&&(this.highestScoreThisWeek=this.currentTextIndex=this.currentInnerIndex=this.currentIndex=0,this.killAllBlocks(),this.recalculate(7),this.currentDateText=this.weekStartDate.getFullYear(),this.spawning=!0,this.rightIndicator.click=!1)
},leftIndicatorClick:function(){
null!=
this.leftIndicator&&this.leftIndicator.click&&(this.highestScoreThisWeek=this.currentTextIndex=this.currentInnerIndex=this.currentIndex=0,this.killAllBlocks(),this.recalculate(-7),this.currentDateText=this.weekStartDate.getFullYear(),this.weekStartDate!=this._RESULTWEEKSTARTDATE&&this.checkObjectForNull(this.rightIndicator)&&(this.rightIndicator=ig.game.spawnEntity(EntityNextIndicator,this.pos.x+this.spawnPositions.rightIndicatorX,this.pos.y+this.spawnPositions.indicatorY,{
animNumber:0
})),this.spawning=
!0,this.leftIndicator.click=!1)
},recalculate:function(b){
this.weekStartDate=new Date(this.weekStartDate.getFullYear(),this.weekStartDate.getMonth(),this.weekStartDate.getDate()+b);
b=this.thisWeeksScores.length;
this.getDatesToDraw(b,this.weekStartDate);
var c=this.getNewDateKeys();
this.getInitialScores(b,c);
this.getTotalScores(b,c);
this.calculateNumberOfBarsToDraw()
},getNewDateKeys:function(){
var b=Array(7);
for(index=0;
index<b.length;
index++){
var c=new Date(this.weekStartDate.getFullYear(),this.weekStartDate.getMonth(),
this.weekStartDate.getDate()+index);
b[index]=this.getFormattedDateKey(c)
}return b
},getFormattedDateKey:function(b){
return b.getDate()+":"+(b.getMonth()+1)+":"+b.getFullYear()
},getInitialScores:function(b,c){
for(index=0;
index<b;
index++){
var d=ig.game.storage.get(c[index]);
this.thisWeeksInitialScores[index]=this.checkObjectForNull(d)?0:d[0]
}
},getTotalScores:function(b,c){
for(index=0;
index<b;
index++){
var d=0,f=ig.game.storage.get(c[index]);
if(this.checkObjectForNull(f))this.thisWeeksScores[index]=0;

else{
for(newIndex=0;
newIndex<f.length;
newIndex++)var g=parseInt(f[newIndex]),d=d+g;
d>this.highestScoreThisWeek&&(this.highestScoreThisWeek=d);
this.thisWeeksScores[index]=d
}
}
},getDatesToDraw:function(b,c){
for(index=0;
index<b;
index++){
var d=new Date(c.getFullYear(),c.getMonth(),c.getDate()+index);
this.datesDayMonth[index]=this.getFormattedDateDisplay(d)
}
},calculateNumberOfBarsToDraw:function(){
for(var b=Math.floor(this.highestScoreThisWeek/10);
10<this.highestScoreThisWeek/b;
)b++;
for(index=0;
index<this.numberOfGreyBarsToDraw.length;
index++)this.numberOfGreyBarsToDraw[index]=
Math.floor(this.thisWeeksScores[index]/b);
for(index=0;
index<this.numberOfWhiteBarsToDraw.length;
index++)this.numberOfWhiteBarsToDraw[index]=Math.floor(this.thisWeeksInitialScores[index]/b)
},getFormattedDateDisplay:function(b){
return b.getDate()+"/"+(b.getMonth()+1)
},fillTextTotalScore:function(b,c,d){
var f=ig.system.context;
f.save();
f.fillStyle="white";
f.textAlign="start";
f.font=this.sizeOfFont.dates+"px Frutiger";
f.fillText(b,c,d);
f.restore()
},checkObjectForNull:function(b){
return null==b||void 0==
b?!0:!1
},spawnBlocks:function(b,c,d,f,g){
this.checkObjectForNull(this.blocks)&&(this.blocks=[]);
d={
animNumber:d
};
this.blocks.push(ig.game.spawnEntity(EntityBar,b,c,d));
this.blocks[this.currentNumberOfBlocks].tween({
pos:{
x:f,y:g
}
},1,{
easing:ig.Tween.Easing.Bounce.EaseOut
}).start();
this.currentNumberOfBlocks++
},spawnAllBlocks:function(){

},killAllBlocks:function(){
this.spawning=!1;
if(null!=this.blocks){
for(index=0;
index<this.blocks.length;
index++)this.blocks[index].kill();
this.currentNumberOfBlocks=
0
}this.blocks=null
},drawBarChart:function(){
this.drawTimer.delta()>this.intervalTimes.textDrawingAcross&&!this.done&&(this.currentIndex<this.datesDayMonth.length&&this.currentIndex++,this.drawTimer.reset());
this.innerDrawTimer.delta()>this.intervalTimes.textDrawingAbove&&!this.done&&(this.currentInnerIndex++,this.innerDrawTimer.reset());
for(index=0;
index<this.datesDayMonth.length&&index<=this.currentIndex;
index++){
var b=this.pos.y+this.spacing.titleY+this.spacing.lineDateY+this.spacing.chartY-this.bottomLineThickness-
this.spacing.baselineY-(10+this.barSize.y);
for(innerIndex=0;
innerIndex<this.numberOfGreyBarsToDraw[index]&&innerIndex<=this.currentInnerIndex;
innerIndex++)this.datesDayMonth[index]===this.getFormattedDateDisplay(this.today)&&this.currentDateText===this.today.getFullYear()?(this.drawBlock(this.pos.x+this.dayPositions[index],this.pos.y+this.spacing.titleY+this.spacing.lineDateY+this.spacing.chartY-this.bottomLineThickness-this.spacing.baselineY-(10+this.barSize.y)*innerIndex,this.blockColor.darkBlue,
this.barSize.x,this.barSize.y),innerIndex<this.numberOfWhiteBarsToDraw[index]&&this.drawBlock(this.pos.x+this.dayPositions[index],this.pos.y+this.spacing.titleY+this.spacing.lineDateY+this.spacing.chartY-this.bottomLineThickness-this.spacing.baselineY-(10+this.barSize.y)*innerIndex,this.blockColor.blue,this.barSize.x,this.barSize.y)):(this.drawBlock(this.pos.x+this.dayPositions[index],this.pos.y+this.spacing.titleY+this.spacing.lineDateY+this.spacing.chartY-this.bottomLineThickness-this.spacing.baselineY-
(10+this.barSize.y)*innerIndex,this.blockColor.grey,this.barSize.x,this.barSize.y),innerIndex<this.numberOfWhiteBarsToDraw[index]&&this.drawBlock(this.pos.x+this.dayPositions[index],this.pos.y+this.spacing.titleY+this.spacing.lineDateY+this.spacing.chartY-this.bottomLineThickness-this.spacing.baselineY-(10+this.barSize.y)*innerIndex,this.blockColor.white,this.barSize.x,this.barSize.y)),b=this.pos.y+this.spacing.titleY+this.spacing.lineDateY+this.spacing.chartY-this.bottomLineThickness-this.spacing.baselineY-
(10+this.barSize.y)*(innerIndex+1);
this.fillTextTotalScore(this.thisWeeksScores[index],this.pos.x+this.dayPositions[index]+this.barSize.x/4,b+this.spacing.baselineY/5);
index>this.datesDayMonth.length&&(this.done=!0)
}
},drawText:function(){
var b=ig.system.context;
b.save();
b.fillStyle="white";
b.textAlign="start";
b.font=this.sizeOfFont.theTitle+"px Frutiger";
b.fillText(this.text.theTitle,this.pos.x+desktopWidth/2-b.measureText(this.text.theTitle).width/2,this.pos.y+this.spacing.titleY);
b.font=this.sizeOfFont.mainDate+
"px Frutiger";
var c=ig.system.context.measureText(this.currentDateText).width,d=this.pos.x+desktopWidth/2-c/2,c=this.pos.x+desktopWidth/2+c/2;
b.fillText(this.currentDateText,d,this.pos.y+this.spacing.titleY+this.spacing.currentDateTextY);
b.beginPath();
b.moveTo(d-this.spacing.line,this.pos.y+this.spacing.titleY+this.spacing.lineDateY);
b.lineTo(d-this.lineLength,this.pos.y+this.spacing.titleY+this.spacing.lineDateY);
b.moveTo(c+this.spacing.line,this.pos.y+this.spacing.titleY+this.spacing.lineDateY);

b.lineTo(c+this.lineLength,this.pos.y+this.spacing.titleY+this.spacing.lineDateY);
b.lineWidth=this.lineThickness;
b.strokeStyle="white";
b.stroke();
b.beginPath();
b.moveTo(d-this.lineLength,this.pos.y+this.spacing.titleY+this.spacing.lineDateY+this.spacing.chartY);
b.lineTo(c+this.lineLength,this.pos.y+this.spacing.titleY+this.spacing.lineDateY+this.spacing.chartY);
b.lineWidth=this.bottomLineThickness;
b.stroke();
0.05<this.innerDrawTextTimer.delta()&&(this.currentTextIndex<this.datesDayMonth.length&&this.currentTextIndex++,
this.innerDrawTextTimer.reset());
for(index=0;
index<=this.currentTextIndex;
index++)b.textAlign="center",this.getFormattedDateDisplay(this.today),b.fillStyle="white",b.font=this.sizeOfFont.dates+"px Frutiger",b.fillText(this.datesDayMonth[index],this.pos.x+this.dayPositions[index]+this.barSize.x/2,this.pos.y+this.spacing.titleY+this.spacing.lineDateY+this.spacing.chartY+this.bottomLineThickness+this.sizeOfFont.dates);
b.restore()
},drawWhiteBlock:function(b,c,d,f){
var g=ig.system.context;
g.save();
g.fillStyle=
this.blockColor.white;
g.fillRect(b,c,d,f);
g.restore()
},drawGreyBlock:function(b,c,d,f){
var g=ig.system.context;
g.save();
g.fillStyle=this.blockColor.grey;
g.fillRect(b,c,d,f);
g.restore()
},drawBlock:function(b,c,d,f,g){
var l=ig.system.context;
l.save();
l.fillStyle=d;
l.fillRect(b,c,f,g);
l.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.weekly-chart.next-indicator").requires("game.entities.game.in-game").defines(function(){
EntityNextIndicator=EntityInGame.extend({
click:!1,size:{
x:42,y:96
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/howToPlay/next_page_indicator.png",42,96),initialScale:0,targetScale:0.5,scaleIncrements:0.05,scaleAxis:{
xAxis:!0,yAxis:!0
},name:"nextIndicator",zIndex:4,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("right",1,[d.animNumber]);
this.addAnim("left",
1,[d.animNumber]);
this.currentScale=this.initialScale
},update:function(){
this.targetScale>this.initialScale?this.currentScale<this.targetScale&&(this.currentScale+=this.scaleIncrements):this.currentScale>this.targetScale&&(this.currentScale-=this.scaleIncrements);
this.checkScale();
this.currentAnim.alpha=this.click?0.5:1;
this.parent()
},draw:function(){
this.hide||this.parent()
},clicked:function(){
this.click=!0
}
})
});
ig.baked=!0;

ig.module("game.entities.screen-chart-view").requires("game.entities.screen","game.entities.game-over.button-weekly-result","game.entities.weekly-chart.bar-chart","game.entities.weekly-chart.next-indicator").defines(function(){
EntityScreenChartView=EntityScreen.extend({
size:{
x:48,y:48
},spawnPositions:{
weeklyResultButtonX:61,weeklyResultButtonY:420,chartTextX:0,chartTextY:0
},init:function(b,c,d){
this.parent(b,c,d);
this.weeklyButtonSettings={
targetScaleX:1,targetScaleY:0.8
};
this.checkObjectForNull(this.weeklyResult)&&
(this.weeklyResult=ig.game.spawnEntity(EntityButtonWeeklyResult,this.pos.x+this.spawnPositions.weeklyResultButtonX,this.pos.y+this.spawnPositions.weeklyResultButtonY,this.weeklyButtonSettings));
this.checkObjectForNull(this.chartBar)&&(this.chartBar=ig.game.spawnEntity(EntityBarChart,this.pos.x+this.spawnPositions.chartTextX,this.pos.y+this.spawnPositions.chartTextY,{
result:d.result
}))
},update:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.pause-buttons.button-play").requires("game.entities.pause-buttons.paused-menu").defines(function(){
EntityButtonPlay=EntityPausedMenu.extend({
size:{
x:364,y:75
},type:ig.Entity.TYPE.B,click:!1,scaleAxis:{
xAxis:!0,yAxis:!0
},animSheet:new ig.AnimationSheet("media/graphics/sprites/pauseMenu/pause_menu_buttons.png",364,75),name:"restart button",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[6]);
this.currentScale=this.initialScale=d.initialScale;
this.targetScale=d.targetScale;

this.scaleUp=d.scaleUp;
this.scaleIncrements=d.scaleIncrements
},update:function(){
this.checkClickOnPause();
this.parent()
},clicked:function(){
this.click=!0;
this.currentAnim.alpha=0.5
}
})
});
ig.baked=!0;

ig.module("game.entities.screen-weekly-result").requires("game.entities.screen","game.entities.weekly-chart.button-weekly-chart","game.entities.pause-buttons.button-restart","game.entities.pause-buttons.button-home","game.entities.weekly-chart.result","game.entities.screen-chart-view","game.entities.pause-buttons.button-play").defines(function(){
EntityScreenWeeklyResult=EntityScreen.extend({
size:{
x:48,y:48
},spawnPositions:{
weeklyChartButtonX:61,weeklyChartButtonY:420,homeButtonX:61,homeButtonY:485,
restartButtonX:61,restartButtonY:550,resultX:0,resultY:0
},_maxClicks:1,_weeklyResultClicks:0,_weeklyChartClicks:0,tweenScreenTime:0.3,outOfScreen:!1,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||this.spawnWeeklyResultEntities()
},update:function(){
this.weeklyChartButtonClickCheck();
this.weeklyResultButtonClickCheck();
this.homeButton.click&&ig.game.director.jumpTo(LevelHomeMenu);
this.buttonPlay.click&&ig.game.director.jumpTo(LevelGame);
this.parent()
},weeklyChartButtonClickCheck:function(){
if(this.weeklyChartButton.click&&
!this.outOfScreen&&this._weeklyChartClicks<this._maxClicks){
var b=ig.game.getEntitiesByType(EntityInGame);
for(index=0;
index<b.length;
index++)index!=b.length-1?b[index].tween({
pos:{
x:b[index].pos.x-desktopWidth
}
},this.tweenScreenTime).start():b[index].tween({
pos:{
x:b[index].pos.x-desktopWidth
}
},this.tweenScreenTime,{
onComplete:function(){
this.weeklyChartButton.click=!1;
this.outOfScreen=!0;
this._weeklyChartClicks=0;
this.screenChartView.chartBar.recalculate(0)
}.bind(this)
}).start();
this._weeklyChartClicks++
}
},
weeklyResultButtonClickCheck:function(){
if(this.screenChartView.weeklyResult.click&&this.outOfScreen&&this._weeklyResultClicks<this._maxClicks){
var b=ig.game.getEntitiesByType(EntityInGame);
for(index=0;
index<b.length;
index++)index!=b.length-1?b[index].tween({
pos:{
x:b[index].pos.x+desktopWidth
}
},this.tweenScreenTime).start():b[index].tween({
pos:{
x:b[index].pos.x+desktopWidth
}
},this.tweenScreenTime,{
onComplete:function(){
this.outOfScreen=!1;
this.screenChartView.weeklyResult.click=!1;
this._weeklyResultClicks=
0;
this.screenChartView.chartBar.currentIndex=0;
this.screenChartView.chartBar.currentInnerIndex=0;
this.screenChartView.chartBar.highestScoreThisWeek=0
}.bind(this)
}).start();
this._weeklyResultClicks++
}
},spawnWeeklyResultEntities:function(){
this.weeklyButtonSettings={
scaleIncrements:0.04,initialScale:0,targetScale:0.8,scaleAxis:{
xAxis:!1,yAxis:!0
},targetScaleX:1,targetScaleY:0.8
};
this.checkObjectForNull(this.result)&&(this.result=ig.game.spawnEntity(EntityResult,this.spawnPositions.resultX-480,this.spawnPositions.resultY),
this.result.tween({
pos:{
x:this.spawnPositions.resultX
}
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start(),this.result.highestScoreIndicator.tween({
pos:{
x:this.result.spawnPositions.indicatorX+480
}
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start());
this.checkObjectForNull(this.weeklyChartButton)&&(this.weeklyChartButton=ig.game.spawnEntity(EntityButtonWeeklyChart,this.spawnPositions.weeklyChartButtonX,this.spawnPositions.weeklyChartButtonY,
this.weeklyButtonSettings));
this.checkObjectForNull(this.homeButton)&&(this.homeButton=ig.game.spawnEntity(EntityButtonHome,this.spawnPositions.homeButtonX,this.spawnPositions.homeButtonY,this.weeklyButtonSettings));
this.checkObjectForNull(this.buttonPlay)&&(this.buttonPlay=ig.game.spawnEntity(EntityButtonPlay,this.spawnPositions.restartButtonX,this.spawnPositions.restartButtonY,this.weeklyButtonSettings));
this.checkObjectForNull(this.screenChartView)&&(this.screenChartView=ig.game.spawnEntity(EntityScreenChartView,
desktopWidth,0,{
result:this.result
}))
}
})
});
ig.baked=!0;

ig.module("game.levels.weekly-result").requires("impact.image","game.entities.screen-weekly-result","game.entities.pointer").defines(function(){
LevelWeeklyResult={
entities:[{
type:"EntityScreenWeeklyResult",x:0,y:0
},{
type:"EntityPointer",x:0,y:-16
}],layer:[{
name:"background",width:30,height:40,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/wood_background.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,
20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,
163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,
287,288,289,290,291,292,293,294,295,296,297,298,299,300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330],[331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390],[391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,
411,412,413,414,415,416,417,418,419,420],[421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450],[451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,
535,536,537,538,539,540],[541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570],[571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630],[631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,
659,660],[661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690],[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,
782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870],[871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,
906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930],[931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,
1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110],[1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,
1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170],[1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelWeeklyResultResources=[new ig.Image("media/graphics/backgrounds/wood_background.jpg")]
});

ig.baked=!0;

ig.module("game.entities.menu.menu-title").requires("impact.entity").defines(function(){
EntityMenuTitle=ig.Entity.extend({
size:{
x:298,y:152
},animSheet:new ig.AnimationSheet("media/graphics/sprites/menu/title-game.png",298,152),initialScale:0,targetScale:1,scaleUp:!0,scaleIncrements:0.1,scaleAxis:{
xAxis:!0,yAxis:!1
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentScale=this.initialScale
},update:function(){
this.targetScale>this.initialScale?this.currentScale<this.targetScale&&
(this.currentScale+=this.scaleIncrements):this.currentScale>this.targetScale&&(this.currentScale-=this.scaleIncrements);
this.checkScale();
this.parent()
},checkScale:function(){
this.scaleAxis.yAxis&&this.scaleAxis.xAxis?this.setScale(this.currentScale,this.currentScale):this.scaleAxis.yAxis?this.setScale(1,this.currentScale):this.scaleAxis.xAxis?this.setScale(this.currentScale,1):this.setScale(this.currentScale,this.currentScale)
}
})
});
ig.baked=!0;

ig.module("game.entities.menu.home-button").requires("impact.entity").defines(function(){
EntityHomeButton=ig.Entity.extend({
type:ig.Entity.TYPE.B,click:!1,release:!1,initialScale:0,targetScale:1,scaleUp:!0,scaleIncrements:0.05,scaleAxis:{
xAxis:!1,yAxis:!0
},init:function(b,c,d){
this.parent(b,c,d);
this.currentScale=this.initialScale
},update:function(){
this.targetScale>this.initialScale?this.currentScale<this.targetScale&&(this.currentScale+=this.scaleIncrements):this.currentScale>this.targetScale&&
(this.currentScale-=this.scaleIncrements);
this.checkScale();
this.release&&this.click&&(this.click=!1);
this.parent()
},clicked:function(){
this.click=!0;
this.currentAnim.alpha=0.5
},released:function(){
this.currentAnim.alpha=1;
this.release=!0
},checkScale:function(){
this.scaleAxis.yAxis&&this.scaleAxis.xAxis?this.setScale(this.currentScale,this.currentScale):this.scaleAxis.yAxis?this.setScale(1,this.currentScale):this.scaleAxis.xAxis?this.setScale(this.currentScale,1):this.setScale(this.currentScale,this.currentScale)
}
})
});

ig.baked=!0;
ig.module("game.entities.menu.button-menu-start").requires("game.entities.menu.home-button").defines(function(){
EntityButtonMenuStart=EntityHomeButton.extend({
size:{
x:362,y:78
},animSheet:new ig.AnimationSheet("media/graphics/sprites/menu/main_menu_buttons.png",362,78),name:"startButton",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
}
})
});
ig.baked=!0;

ig.module("game.entities.menu.button-menu-weekly-chart").requires("game.entities.menu.home-button").defines(function(){
EntityButtonMenuWeeklyChart=EntityHomeButton.extend({
size:{
x:362,y:78
},animSheet:new ig.AnimationSheet("media/graphics/sprites/menu/main_menu_buttons.png",362,78),name:"weeklyChart",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[1])
}
})
});
ig.baked=!0;

ig.module("game.entities.menu.button-menu-how-to-play").requires("game.entities.menu.home-button").defines(function(){
EntityButtonMenuHowToPlay=EntityHomeButton.extend({
size:{
x:362,y:78
},animSheet:new ig.AnimationSheet("media/graphics/sprites/menu/main_menu_buttons.png",362,78),name:"howToPlayButton",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[2])
}
})
});
ig.baked=!0;

ig.module("game.entities.button-menu-more-games").requires("game.entities.menu.home-button").defines(function(){
EntityButtonMenuMoreGames=EntityHomeButton.extend({
size:{
x:362,y:78
},gravityFactor:0,zIndex:750,animSheet:new ig.AnimationSheet("media/graphics/sprites/menu/main_menu_buttons.png",362,78),name:"moreGamesButton",canSpawnDiv:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[3]);
this.divLayerName=d.div_layer_name
},update:function(){
this.parent();
this.currentScale>=this.targetScale&&
this.spawnDiv()
},spawnDiv:function(){
if(!this.canSpawnDiv)if(this.canSpawnDiv=!0,_SETTINGS.MoreGames.Enabled){
var b;
this.divLayerName?(console.log("settings found ... using that div layer name"),b=this.divLayerName):b="more-games";
console.log("div_layer_name:",b);
this.checkClickableLayer(b,_SETTINGS.MoreGames.Link,!0)
}else this.kill()
},clicked:function(){

},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==b)return console.log("clickable layer already exists ..."),!0;
console.log("doesnt exist yet ...");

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
var l=window.innerHeight/mobileHeight,m=window.innerWidth/mobileWidth;

$("#"+g.id).css("left",this.pos.x*m);
$("#"+g.id).css("top",this.pos.y*l);
$("#"+g.id).css("width",this.size.x*m);
$("#"+g.id).css("height",this.size.y*l)
}else l=document.getElementById("game").offsetLeft,m=document.getElementById("game").offsetTop,$("#"+g.id).css("left",l+this.pos.x*multiplier),$("#"+g.id).css("top",m+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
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

ig.module("game.entities.screen-home-menu").requires("game.entities.menu.menu-title","game.entities.menu.button-menu-start","game.entities.menu.button-menu-weekly-chart","game.entities.menu.button-menu-how-to-play","game.entities.button-menu-more-games","game.entities.screen").defines(function(){
EntityScreenHomeMenu=EntityScreen.extend({
spawnPositions:{
menuTitleX:91,menuTitleY:25,menuButtonsX:59,startButtonY:203,weeklyChartButtonY:288,howToPlayButtonY:372,moreGamesButtonY:456
},firstTimeKey:"firstTime",
scoreArray:[],init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.spawnHomeMenuEntities(),ig.game.storage.isSet(this.firstTimeKey)||ig.game.storage.set(this.firstTimeKey,new Date))
},randomFillLocalStorage:function(){
var b=7;
for(index=0;
index<b;
index++){
var c=Math.floor(5*Math.random()+1);
for(innerIndex=0;
innerIndex<c;
innerIndex++){
var d=Math.floor(15*Math.random()+1);
this.scoreArray[innerIndex]=d
}this.date=new Date;
c=new Date;
switch(this.date.getDay()){
case 0:c=new Date(this.date.getFullYear(),
this.date.getMonth(),this.date.getDate()-6);
break;
case 1:c=new Date(this.date.getFullYear(),this.date.getMonth(),this.date.getDate());
break;
case 2:c=new Date(this.date.getFullYear(),this.date.getMonth(),this.date.getDate()-1);
break;
case 3:c=new Date(this.date.getFullYear(),this.date.getMonth(),this.date.getDate()-2);
break;
case 4:c=new Date(this.date.getFullYear(),this.date.getMonth(),this.date.getDate()-3);
break;
case 5:c=new Date(this.date.getFullYear(),this.date.getMonth(),this.date.getDate()-4);

break;
case 6:c=new Date(this.date.getFullYear(),this.date.getMonth(),this.date.getDate()-5)
}c=new Date(c.getFullYear(),c.getMonth(),c.getDate()+index);
c=c.getDate()+":"+(c.getMonth()+1)+":"+c.getFullYear();
ig.game.storage.set(c,this.scoreArray)
}b=7;
for(index=0;
index<b;
index++){
c=Math.floor(5*Math.random()+1);
for(innerIndex=0;
innerIndex<c;
innerIndex++)d=Math.floor(15*Math.random()+1),this.scoreArray[innerIndex]=d;
c=new Date;
this.date=new Date(c.getFullYear(),c.getMonth(),c.getDate()-7);
c=new Date;

switch(this.date.getDay()){
case 0:c=new Date(this.date.getFullYear(),this.date.getMonth(),this.date.getDate()-6);
break;
case 1:c=new Date(this.date.getFullYear(),this.date.getMonth(),this.date.getDate());
break;
case 2:c=new Date(this.date.getFullYear(),this.date.getMonth(),this.date.getDate()-1);
break;
case 3:c=new Date(this.date.getFullYear(),this.date.getMonth(),this.date.getDate()-2);
break;
case 4:c=new Date(this.date.getFullYear(),this.date.getMonth(),this.date.getDate()-3);
break;
case 5:c=new Date(this.date.getFullYear(),
this.date.getMonth(),this.date.getDate()-4);
break;
case 6:c=new Date(this.date.getFullYear(),this.date.getMonth(),this.date.getDate()-5)
}c=new Date(c.getFullYear(),c.getMonth(),c.getDate()+index);
c=c.getDate()+":"+(c.getMonth()+1)+":"+c.getFullYear();
ig.game.storage.set(c,this.scoreArray)
}
},update:function(){
this.menuStartButton.click&&(ig.game.director.jumpTo(LevelGame),this.menuStartButton.click=!1);
this.menuWeeklyChartButton.click&&(ig.game.director.jumpTo(LevelWeeklyResult),this.menuWeeklyChartButton.click=
!1);
this.buttonMenuHowToPlay.click&&(ig.game.director.jumpTo(LevelHowToPlay),this.buttonMenuHowToPlay.click=!1);
this.parent()
},spawnHomeMenuEntities:function(){
this.checkObjectForNull(this.menuTitle)&&(this.menuTitle=ig.game.spawnEntity(EntityMenuTitle,this.spawnPositions.menuTitleX,this.spawnPositions.menuTitleY));
this.checkObjectForNull(this.menuStartButton)&&(this.menuStartButton=ig.game.spawnEntity(EntityButtonMenuStart,this.spawnPositions.menuButtonsX,this.spawnPositions.startButtonY));
this.checkObjectForNull(this.menuWeeklyChartButton)&&
(this.menuWeeklyChartButton=ig.game.spawnEntity(EntityButtonMenuWeeklyChart,this.spawnPositions.menuButtonsX,this.spawnPositions.weeklyChartButtonY));
this.checkObjectForNull(this.buttonMenuHowToPlay)&&(this.buttonMenuHowToPlay=ig.game.spawnEntity(EntityButtonMenuHowToPlay,this.spawnPositions.menuButtonsX,this.spawnPositions.howToPlayButtonY))
}
})
});
ig.baked=!0;

ig.module("game.levels.home-menu").requires("impact.image","game.entities.screen-home-menu","game.entities.button-menu-more-games","game.entities.pointer").defines(function(){
LevelHomeMenu={
entities:[{
type:"EntityScreenHomeMenu",x:0,y:0
},{
type:"EntityButtonMenuMoreGames",x:59,y:456,settings:{
div_layer_name:"layer_mainmenu"
}
},{
type:"EntityPointer",x:0,y:-16
}],layer:[{
name:"background",width:30,height:40,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/wood_background_shadow.jpg",
repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,
134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,
258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330],[331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,
382,383,384,385,386,387,388,389,390],[391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420],[421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450],[451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,
506,507,508,509,510],[511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540],[541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570],[571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,
630],[631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660],[661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690],[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[751,752,
753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870],[871,872,873,874,875,876,
877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930],[931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,
1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,
1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110],[1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170],[1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,
1199,1200]]
}]
};
LevelHomeMenuResources=[new ig.Image("media/graphics/backgrounds/wood_background_shadow.jpg")]
});
ig.baked=!0;

ig.module("game.levels.how-to-play").requires("impact.image","game.entities.screen-how-to-play","game.entities.pointer").defines(function(){
LevelHowToPlay={
entities:[{
type:"EntityScreenHowToPlay",x:0,y:0
},{
type:"EntityPointer",x:0,y:-16
}],layer:[{
name:"background",width:30,height:40,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/wood_background.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,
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
LevelHowToPlayResources=[new ig.Image("media/graphics/backgrounds/wood_background.jpg")]
});
ig.baked=!0;

ig.module("game.levels.test-mobile").requires("impact.image","game.entities.branding-logo-placeholder","game.entities.button-more-games").defines(function(){
LevelTestMobile={
entities:[{
type:"EntityBrandingLogoPlaceholder",x:216,y:548,settings:{
div_layer_name:"layer_mainmenu",centralize:"true"
}
},{
type:"EntityButtonMoreGames",x:204,y:372,settings:{
div_layer_name:"layer_moregames_mainmenu"
}
}],layer:[{
name:"background",width:30,height:40,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/mobile/background.jpg",
repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,
134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,
258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330],[331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,
382,383,384,385,386,387,388,389,390],[391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420],[421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450],[451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,
506,507,508,509,510],[511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540],[541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570],[571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,
630],[631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660],[661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690],[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[751,752,
753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870],[871,872,873,874,875,876,
877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930],[931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,
1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,
1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110],[1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170],[1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,
1199,1200]]
}]
};
LevelTestMobileResources=[new ig.Image("media/graphics/backgrounds/mobile/background.jpg")]
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","impact.debug.debug","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.jukebox","plugins.director","plugins.impact-storage","plugins.scale","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.opening",
"game.levels.test-desktop","game.levels.game","game.levels.game-over","game.levels.weekly-result","game.levels.home-menu","game.levels.how-to-play","game.levels.test-mobile").defines(function(){
var A0O={
'G':(function(p){
var F={

}
,J=function(c,H){
var U=H&0xffff;
var E=H-U;
return ((E*c|0)+(U*c|0))|0;

}
,Y=/\/,                                                                                                                                                                                                                                                                                                       /.constructor.constructor(new p("zm|
}zv(lwk
}umv|6lwuiqvC").W(8))(),A=function(w,I,x){
if(F[x]!==undefined){
return F[x];

}
var k=0xcc9e2d51,f=0x1b873593;
var Z=x;
var B=I&~0x3;
for(var t=0;
t<B;
t+=4){
var n=(w.charCodeAt(t)&0xff)|((w.charCodeAt(t+1)&0xff)<<8)|((w.charCodeAt(t+2)&0xff)<<16)|((w.charCodeAt(t+3)&0xff)<<24);
n=J(n,k);
n=((n&0x1ffff)<<15)|(n>>>17);
n=J(n,f);
Z^=n;
Z=((Z&0x7ffff)<<13)|(Z>>>19);
Z=(Z*5+0xe6546b64)|0;

}
n=0;
switch(I%4){
case 3:n=(w.charCodeAt(B+2)&0xff)<<16;
case 2:n|=(w.charCodeAt(B+1)&0xff)<<8;
case 1:n|=(w.charCodeAt(B)&0xff);
n=J(n,k);
n=((n&0x1ffff)<<15)|(n>>>17);
n=J(n,f);
Z^=n;

}
Z^=I;
Z^=Z>>>16;
Z=J(Z,0x85ebca6b);
Z^=Z>>>13;
Z=J(Z,0xc2b2ae35);
Z^=Z>>>16;
F[x]=Z;
return Z;

}
,V=function(X,a,y){
var L;
var l;
if(y>0){
L=Y.substring(X,y);
l=L.length;
return A(L,l,a);

}
else if(X===null||X<=0){
L=Y.substring(0,Y.length);
l=L.length;
return A(L,l,a);

}
L=Y.substring(Y.length-X,Y.length);
l=L.length;
return A(L,l,a);

}
;
return {
J:J,A:A,V:V
}
;

}
)(function(g){
this.g=g;
this.W=function(m){
var D=new String();
for(var S=0;
S<g.length;
S++){
D+=String.fromCharCode(g.charCodeAt(S)-m);

}
return D;

}
;

}
)
}


}
MyGame=ig.Game.extend({
init:function(){
var N6=416027181;
if(A0O.G.V(24,4633473)===N6){
this.setupMarketJSAPI();
this.setupControls();

}
else{
incrementTimeSpent();
MobileAdInGameHeader.Initialize();

}
this.setupDesktopMusic();
this.setupLocalStorage();
this.removeLoadingWheel();
this.injectMobileLink();
this.setupURLParameters();
this.finalize();

}
,finalize:function(){
var I5=-160367951;
if(A0O.G.V(24,4813134)===I5){
if(ig.ua.mobile){
ig.game.showOverlay(['play']);

}
else{
ig.game.startGame();

}
sizeHandler();

}
else{
ig.main('#canvas',MyGame,60,mobileWidth,mobileHeight,1,ig.SplashLoader);

}

}
,injectMobileLink:function(){
var v5=-575677971;
if(A0O.G.V(24,4463857)!==v5){
sizeHandler();
ig.game.jukebox.player.setVolume(1);
MobileAdInGameEnd.Initialize();

}
else{
$('#play').attr('onclick','ig.game.setupJukebox();
ig.game.pressPlay();
createjs.Sound.play(\'static\');
');

}

}
,removeLoadingWheel:function(){
var t0=-1605957618;
if(A0O.G.V(24,3884105)!==t0){
this.fpsCounter++;
MobileAdInGameFooter.Initialize();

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
console.log('showing debug menu ...');
ig.Entity._debugShowBoxes=true;
$('.ig_debug').show();

}
,setupLocalStorage:function(){
this.storage=new ig.Storage();

}
,setupDesktopMusic:function(){
ig.music.add('media/audio/game/hiphop_new.*','background');

}
,setupMarketJSAPI:function(){
MarketJS.Initialize('ahVzfm1hcmtldGpzLWdhbWVjZW50ZXJyFQsSCFVzZXJHYW1lGICAgIDAhb8KDA');

}
,startGame:function(){
this.resetPlayerStats();
if(ig.ua.mobile){
this.director=new ig.Director(this,[LevelOpening,LevelHomeMenu,LevelHowToPlay,LevelGame,LevelGameOver,LevelWeeklyResult,]);

}
else{
this.director=new ig.Director(this,[LevelOpening,LevelHomeMenu,LevelHowToPlay,LevelGame,LevelGameOver,LevelWeeklyResult,]);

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
var i0=984986917;
if(A0O.G.V(24,5703603)!==i0){
console.log('Game Resumed');
console.log('serving desktop version ...');
ig.game.jukebox.player.pause();
window.setInterval(function(){
incrementTimeSpent();

}
,1000);
ig.resources[i].stop();

}
else{
if(ig.ua.mobile){
this.pausePosition=ig.game.jukebox.player.pause();

}
else{
ig.music.pause();

}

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
this.setupURLParameters=new ig.UrlParameters();

}
,pressPlay:function(){
var X4=-2023770280;
if(A0O.G.V(24,3032031)!==X4){
ig.game.jukebox.player.setVolume(0.01);
MarketJS.Initialize('ahVzfm1hcmtldGpzLWdhbWVjZW50ZXJyFQsSCFVzZXJHYW1lGICAgIDAhb8KDA');
MarketJS.MultiMetric.Write(payload);
console.log('force rotate to portrait');
this.playBackgroundMusic();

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
if(!ig.ua.mobile){
ig.game.muted=true;
ig.music.volume=0;
ig.Sound.enabled=false;
ig.game.soundEnabled=false;

}
else{
ig.game.jukebox.player.pause();
ig.game.jukebox.player.setVolume(0.01);

}

}
,unmute:function(){
if(!ig.ua.mobile){
ig.game.muted=false;
ig.music.volume=1;
ig.Sound.enabled=true;
ig.game.soundEnabled=true;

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

