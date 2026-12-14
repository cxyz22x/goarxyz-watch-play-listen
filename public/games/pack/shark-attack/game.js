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
SelectPlayer:"Select Player",Win:"You win!",Lose:"You lose!",Score:"Score",Time:"Time",GameOver:"Game Over",
COMBO:"COMBO"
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
Enabled:!1,Link:"http://google.com",Width:280,Height:34
}
},MoreGames:{
Enabled:!0,
Link:""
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
}catch(d){

}e.data(b,j,z)
}else z=c;
return z
}function f(b){
for(var j in b)if(!("data"===j&&e.isEmptyObject(b[j]))&&"toJSON"!==j)return!1;
return!0
}function g(){
return!1
}function l(){
return!0
}function p(b){
return!b||!b.parentNode||11===b.parentNode.nodeType
}function x(b,
j){
do b=b[j];
while(b&&1!==b.nodeType);
return b
}function q(b,j,c){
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
}function v(b){
var j=yb.split("|");
b=b.createDocumentFragment();
if(b.createElement)for(;
j.length;
)b.createElement(j.pop());

return b
}function A(b,j){
if(1===j.nodeType&&e.hasData(b)){
var c,d,r;
d=e._data(b);
var D=e._data(j,d),n=d.events;
if(n)for(c in delete D.handle,D.events={

},n){
d=0;
for(r=n[c].length;
d<r;
d++)e.event.add(j,c,n[c][d])
}D.data&&(D.data=e.extend({

},D.data))
}
}function y(b,j){
var c;
1===j.nodeType&&(j.clearAttributes&&j.clearAttributes(),j.mergeAttributes&&j.mergeAttributes(b),c=j.nodeName.toLowerCase(),"object"===c?(j.parentNode&&(j.outerHTML=b.outerHTML),e.support.html5Clone&&b.innerHTML&&!e.trim(j.innerHTML)&&
(j.innerHTML=b.innerHTML)):"input"===c&&zb.test(b.type)?(j.defaultChecked=j.checked=b.checked,j.value!==b.value&&(j.value=b.value)):"option"===c?j.selected=b.defaultSelected:"input"===c||"textarea"===c?j.defaultValue=b.defaultValue:"script"===c&&j.text!==b.text&&(j.text=b.text),j.removeAttribute(e.expando))
}function B(b){
return"undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName("*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll("*"):[]
}function m(b){
zb.test(b.type)&&(b.defaultChecked=
b.checked)
}function s(b,j){
if(j in b)return j;
for(var c=j.charAt(0).toUpperCase()+j.slice(1),e=j,d=Ab.length;
d--;
)if(j=Ab[d]+c,j in b)return j;
return e
}function u(b,j){
return b=j||b,"none"===e.css(b,"display")||!e.contains(b.ownerDocument,b)
}function L(b,j){
for(var c,d,r=[],D=0,n=b.length;
D<n;
D++)c=b[D],c.style&&(r[D]=e._data(c,"olddisplay"),j?(!r[D]&&"none"===c.style.display&&(c.style.display=""),""===c.style.display&&u(c)&&(r[D]=e._data(c,"olddisplay",ba(c.nodeName)))):(d=P(c,"display"),!r[D]&&
"none"!==d&&e._data(c,"olddisplay",d)));
for(D=0;
D<n;
D++)if(c=b[D],c.style&&(!j||"none"===c.style.display||""===c.style.display))c.style.display=j?r[D]||"":"none";
return b
}function M(b,j,c){
return(b=wc.exec(j))?Math.max(0,b[1]-(c||0))+(b[2]||"px"):j
}function Z(b,j,c,d){
j=c===(d?"border":"content")?4:"width"===j?1:0;
for(var r=0;
4>j;
j+=2)"margin"===c&&(r+=e.css(b,c+ha[j],!0)),d?("content"===c&&(r-=parseFloat(P(b,"padding"+ha[j]))||0),"margin"!==c&&(r-=parseFloat(P(b,"border"+ha[j]+"Width"))||0)):(r+=
parseFloat(P(b,"padding"+ha[j]))||0,"padding"!==c&&(r+=parseFloat(P(b,"border"+ha[j]+"Width"))||0));
return r
}function K(b,j,c){
var d="width"===j?b.offsetWidth:b.offsetHeight,r=!0,D=e.support.boxSizing&&"border-box"===e.css(b,"boxSizing");
if(0>=d||null==d){
d=P(b,j);
if(0>d||null==d)d=b.style[j];
if(Ba.test(d))return d;
r=D&&(e.support.boxSizingReliable||d===b.style[j]);
d=parseFloat(d)||0
}return d+Z(b,j,c||(D?"border":"content"),r)+"px"
}function ba(b){
if($a[b])return $a[b];
var j=e("<"+b+">").appendTo(C.body),
c=j.css("display");
j.remove();
if("none"===c||""===c){
oa=C.body.appendChild(oa||e.extend(C.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!pa||!oa.createElement)pa=(oa.contentWindow||oa.contentDocument).document,pa.write("<!doctype html><html><body>"),pa.close();
j=pa.body.appendChild(pa.createElement(b));
c=P(j,"display");
C.body.removeChild(oa)
}return $a[b]=c,c
}function I(b,j,c,d){
var r;
if(e.isArray(j))e.each(j,function(j,e){
c||xc.test(b)?d(b,e):I(b+"["+("object"==typeof e?j:"")+"]",
e,c,d)
});
else if(!c&&"object"===e.type(j))for(r in j)I(b+"["+r+"]",j[r],c,d);
else d(b,j)
}function ca(b){
return function(j,c){
"string"!=typeof j&&(c=j,j="*");
var d,r,f=j.toLowerCase().split(ia),n=0,g=f.length;
if(e.isFunction(c))for(;
n<g;
n++)d=f[n],(r=/^\+/.test(d))&&(d=d.substr(1)||"*"),d=b[d]=b[d]||[],d[r?"unshift":"push"](c)
}
}function qa(b,j,z,e,d,f){
d=d||j.dataTypes[0];
f=f||{

};
f[d]=!0;
var n;
d=b[d];
for(var g=0,m=d?d.length:0,l=b===ab;
g<m&&(l||!n);
g++)n=d[g](j,z,e),"string"==typeof n&&(!l||f[n]?n=
c:(j.dataTypes.unshift(n),n=qa(b,j,z,e,n,f)));
return(l||!n)&&!f["*"]&&(n=qa(b,j,z,e,"*",f)),n
}function Ca(b,j){
var z,d,r=e.ajaxSettings.flatOptions||{

};
for(z in j)j[z]!==c&&((r[z]?b:d||(d={

}))[z]=j[z]);
d&&e.extend(!0,b,d)
}function va(){
try{
return new b.XMLHttpRequest
}catch(t){

}
}function Bb(){
return setTimeout(function(){
Da=c
},0),Da=e.now()
}function Cb(b,j,c){
var d,r=0,f=Ea.length,n=e.Deferred().always(function(){
delete g.elem
}),g=function(){
for(var j=Da||Bb(),j=Math.max(0,m.startTime+m.duration-j),
c=1-(j/m.duration||0),z=0,d=m.tweens.length;
z<d;
z++)m.tweens[z].run(c);
return n.notifyWith(b,[m,c,j]),1>c&&d?j:(n.resolveWith(b,[m]),!1)
},m=n.promise({
elem:b,props:e.extend({

},j),opts:e.extend(!0,{
specialEasing:{

}
},c),originalProperties:j,originalOptions:c,startTime:Da||Bb(),duration:c.duration,tweens:[],createTween:function(j,c){
var z=e.Tween(b,m.opts,j,c,m.opts.specialEasing[j]||m.opts.easing);
return m.tweens.push(z),z
},stop:function(j){
for(var c=0,z=j?m.tweens.length:0;
c<z;
c++)m.tweens[c].run(1);

return j?n.resolveWith(b,[m,j]):n.rejectWith(b,[m,j]),this
}
});
j=m.props;
c=m.opts.specialEasing;
var l,s,X,u;
for(d in j)if(l=e.camelCase(d),s=c[l],X=j[d],e.isArray(X)&&(s=X[1],X=j[d]=X[0]),d!==l&&(j[l]=X,delete j[d]),(u=e.cssHooks[l])&&"expand"in u)for(d in X=u.expand(X),delete j[l],X)d in j||(j[d]=X[d],c[d]=s);
else c[l]=s;
for(;
r<f;
r++)if(d=Ea[r].call(m,b,j,m.opts))return d;
var q=m;
e.each(j,function(b,t){
for(var j=(wa[b]||[]).concat(wa["*"]),c=0,z=j.length;
c<z&&!j[c].call(q,b,t);
c++);

});
return e.isFunction(m.opts.start)&&
m.opts.start.call(b,m),e.fx.timer(e.extend(g,{
anim:m,queue:m.opts.queue,elem:b
})),m.progress(m.opts.progress).done(m.opts.done,m.opts.complete).fail(m.opts.fail).always(m.opts.always)
}function R(b,j,c,d,e){
return new R.prototype.init(b,j,c,d,e)
}function Fa(b,j){
var c,d={
height:b
},e=0;
for(j=j?1:0;
4>e;
e+=2-j)c=ha[e],d["margin"+c]=d["padding"+c]=b;
return j&&(d.opacity=d.width=b),d
}function Db(b){
return e.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var Eb,Ga,C=b.document,zc=b.location,
Ac=b.navigator,Bc=b.jQuery,Cc=b.$,Fb=Array.prototype.push,aa=Array.prototype.slice,Gb=Array.prototype.indexOf,Dc=Object.prototype.toString,bb=Object.prototype.hasOwnProperty,cb=String.prototype.trim,e=function(b,j){
return new e.fn.init(b,j,Eb)
},Ha=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Ec=/\S/,ia=/\s+/,Fc=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Gc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Hb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Hc=/^[\],:{

}\s]*$/,Ic=/(?:^|:|,)(?:\s*\[)+/g,Jc=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,
Kc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,Lc=/^-ms-/,Mc=/-([\da-z])/gi,Nc=function(b,j){
return(j+"").toUpperCase()
},Ia=function(){
C.addEventListener?(C.removeEventListener("DOMContentLoaded",Ia,!1),e.ready()):"complete"===C.readyState&&(C.detachEvent("onreadystatechange",Ia),e.ready())
},Ib={

};
e.fn=e.prototype={
constructor:e,init:function(b,j,z){
var d,r;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&
">"===b.charAt(b.length-1)&&3<=b.length?d=[null,b,null]:d=Gc.exec(b);
if(d&&(d[1]||!j)){
if(d[1])return j=j instanceof e?j[0]:j,r=j&&j.nodeType?j.ownerDocument||j:C,b=e.parseHTML(d[1],r,!0),Hb.test(d[1])&&e.isPlainObject(j)&&this.attr.call(b,j,!0),e.merge(this,b);
if((j=C.getElementById(d[2]))&&j.parentNode){
if(j.id!==d[2])return z.find(b);
this.length=1;
this[0]=j
}return this.context=C,this.selector=b,this
}return!j||j.jquery?(j||z).find(b):this.constructor(j).find(b)
}return e.isFunction(b)?z.ready(b):
(b.selector!==c&&(this.selector=b.selector,this.context=b.context),e.makeArray(b,this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return aa.call(this)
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
var b,j,z,d,r,f,n=arguments[0]||{

},g=1,m=arguments.length,l=!1;
"boolean"==typeof n&&(l=n,n=arguments[1]||{

},g=2);
"object"!=typeof n&&!e.isFunction(n)&&(n={

});
for(m===g&&(n=this,--g);
g<m;
g++)if(null!=(b=arguments[g]))for(j in b)z=n[j],d=b[j],n!==d&&(l&&d&&(e.isPlainObject(d)||(r=e.isArray(d)))?(r?(r=!1,f=z&&e.isArray(z)?z:[]):f=z&&e.isPlainObject(z)?z:{

},n[j]=e.extend(l,f,d)):d!==c&&(n[j]=d));
return n
};
e.extend({
noConflict:function(t){
return b.$===
e&&(b.$=Cc),t&&b.jQuery===e&&(b.jQuery=Bc),e
},isReady:!1,readyWait:1,holdReady:function(b){
b?e.readyWait++:e.ready(!0)
},ready:function(b){
if(!(!0===b?--e.readyWait:e.isReady)){
if(!C.body)return setTimeout(e.ready,1);
e.isReady=!0;
!0!==b&&0<--e.readyWait||(Ga.resolveWith(C,[e]),e.fn.trigger&&e(C).trigger("ready").off("ready"))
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
return null==b?String(b):Ib[Dc.call(b)]||"object"
},isPlainObject:function(b){
if(!b||"object"!==e.type(b)||b.nodeType||e.isWindow(b))return!1;
try{
if(b.constructor&&!bb.call(b,"constructor")&&!bb.call(b.constructor.prototype,"isPrototypeOf"))return!1
}catch(j){
return!1
}for(var z in b);
return z===c||bb.call(b,z)
},isEmptyObject:function(b){
for(var j in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,j,c){
var d;
return!b||"string"!=typeof b?null:
("boolean"==typeof j&&(c=j,j=0),j=j||C,(d=Hb.exec(b))?[j.createElement(d[1])]:(d=e.buildFragment([b],j,c?null:[]),e.merge([],(d.cacheable?e.clone(d.fragment):d.fragment).childNodes)))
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
}catch(E){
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
var E,r=0,f=b.length,n=f===c||e.isFunction(b);
if(d)if(n)for(E in b){
if(!1===j.apply(b[E],d))break
}else for(;
r<f&&!1!==j.apply(b[r++],d);
);
else if(n)for(E in b){
if(!1===j.call(b[E],E,b[E]))break
}else for(;
r<f&&!1!==j.call(b[r],r,b[r++]);
);
return b
},trim:cb&&!cb.call("\ufeff\u00a0")?function(b){
return null==b?"":cb.call(b)
}:function(b){
return null==b?"":(b+"").replace(Fc,"")
},makeArray:function(b,j){
var c,d=j||[];
return null!=b&&(c=e.type(b),null==b.length||"string"===c||"function"===
c||"regexp"===c||e.isWindow(b)?Fb.call(d,b):e.merge(d,b)),d
},inArray:function(b,j,c){
var d;
if(j){
if(Gb)return Gb.call(j,b,c);
d=j.length;
for(c=c?0>c?Math.max(0,d+c):c:0;
c<d;
c++)if(c in j&&j[c]===b)return c
}return-1
},merge:function(b,j){
var d=j.length,e=b.length,r=0;
if("number"==typeof d)for(;
r<d;
r++)b[e++]=j[r];
else for(;
j[r]!==c;
)b[e++]=j[r++];
return b.length=e,b
},grep:function(b,j,c){
var d,e=[],f=0,n=b.length;
for(c=!!c;
f<n;
f++)d=!!j(b[f],f),c!==d&&e.push(b[f]);
return e
},map:function(b,j,d){
var E,
r,f=[],n=0,g=b.length;
if(b instanceof e||g!==c&&"number"==typeof g&&(0<g&&b[0]&&b[g-1]||0===g||e.isArray(b)))for(;
n<g;
n++)E=j(b[n],n,d),null!=E&&(f[f.length]=E);
else for(r in b)E=j(b[r],r,d),null!=E&&(f[f.length]=E);
return f.concat.apply([],f)
},guid:1,proxy:function(b,j){
var d,E,r;
return"string"==typeof j&&(d=b[j],j=b,b=d),e.isFunction(b)?(E=aa.call(arguments,2),r=function(){
return b.apply(j,E.concat(aa.call(arguments)))
},r.guid=b.guid=b.guid||e.guid++,r):c
},access:function(b,j,d,E,r,f,n){
var g,m=
null==d,l=0,s=b.length;
if(d&&"object"==typeof d){
for(l in d)e.access(b,j,l,d[l],1,f,E);
r=1
}else if(E!==c){
g=n===c&&e.isFunction(E);
m&&(g?(g=j,j=function(b,t,j){
return g.call(e(b),j)
}):(j.call(b,E),j=null));
if(j)for(;
l<s;
l++)j(b[l],d,g?E.call(b[l],l,j(b[l],d)):E,n);
r=1
}return r?b:m?j.call(b):s?j(b[0],d):f
},now:function(){
return(new Date).getTime()
}
});
e.ready.promise=function(t){
if(!Ga)if(Ga=e.Deferred(),"complete"===C.readyState)setTimeout(e.ready,1);
else if(C.addEventListener)C.addEventListener("DOMContentLoaded",
Ia,!1),b.addEventListener("load",e.ready,!1);
else{
C.attachEvent("onreadystatechange",Ia);
b.attachEvent("onload",e.ready);
var j=!1;
try{
j=null==b.frameElement&&C.documentElement
}catch(c){

}j&&j.doScroll&&function r(){
if(!e.isReady){
try{
j.doScroll("left")
}catch(b){
return setTimeout(r,50)
}e.ready()
}
}()
}return Ga.promise(t)
};
e.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,j){
Ib["[object "+j+"]"]=j.toLowerCase()
});
Eb=e(C);
var Jb={

};
e.Callbacks=function(b){
var j;
if("string"==
typeof b){
if(!(j=Jb[b])){
j=b;
var d=Jb[j]={

};
j=(e.each(j.split(ia),function(b,t){
d[t]=!0
}),d)
}
}else j=e.extend({

},b);
b=j;
var E,r,f,n,g,m,l=[],s=!b.once&&[],u=function(j){
E=b.memory&&j;
r=!0;
m=n||0;
n=0;
g=l.length;
for(f=!0;
l&&m<g;
m++)if(!1===l[m].apply(j[0],j[1])&&b.stopOnFalse){
E=!1;
break
}f=!1;
l&&(s?s.length&&u(s.shift()):E?l=[]:q.disable())
},q={
add:function(){
if(l){
var j=l.length;
(function yc(j){
e.each(j,function(j,c){
var d=e.type(c);
"function"===d&&(!b.unique||!q.has(c))?l.push(c):c&&c.length&&"string"!==
d&&yc(c)
})
})(arguments);
f?g=l.length:E&&(n=j,u(E))
}return this
},remove:function(){
return l&&e.each(arguments,function(b,t){
for(var j;
-1<(j=e.inArray(t,l,j));
)l.splice(j,1),f&&(j<=g&&g--,j<=m&&m--)
}),this
},has:function(b){
return-1<e.inArray(b,l)
},empty:function(){
return l=[],this
},disable:function(){
return l=s=E=c,this
},disabled:function(){
return!l
},lock:function(){
return s=c,E||q.disable(),this
},locked:function(){
return!s
},fireWith:function(b,t){
return t=t||[],t=[b,t.slice?t.slice():t],l&&(!r||s)&&
(f?s.push(t):u(t)),this
},fire:function(){
return q.fireWith(this,arguments),this
},fired:function(){
return!!r
}
};
return q
};
e.extend({
Deferred:function(b){
var j=[["resolve","done",e.Callbacks("once memory"),"resolved"],["reject","fail",e.Callbacks("once memory"),"rejected"],["notify","progress",e.Callbacks("memory")]],c="pending",d={
state:function(){
return c
},always:function(){
return r.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return e.Deferred(function(t){
e.each(j,function(j,
c){
var d=c[0],z=b[j];
r[c[1]](e.isFunction(z)?function(){
var b=z.apply(this,arguments);
b&&e.isFunction(b.promise)?b.promise().done(t.resolve).fail(t.reject).progress(t.notify):t[d+"With"](this===r?t:this,[b])
}:t[d])
});
b=null
}).promise()
},promise:function(b){
return null!=b?e.extend(b,d):d
}
},r={

};
return d.pipe=d.then,e.each(j,function(b,t){
var e=t[2],f=t[3];
d[t[1]]=e.add;
f&&e.add(function(){
c=f
},j[b^1][2].disable,j[2][2].lock);
r[t[0]]=e.fire;
r[t[0]+"With"]=e.fireWith
}),d.promise(r),b&&b.call(r,r),r
},
when:function(b){
var j=0,c=aa.call(arguments),d=c.length,r=1!==d||b&&e.isFunction(b.promise)?d:0,f=1===r?b:e.Deferred(),n=function(b,t,j){
return function(c){
t[b]=this;
j[b]=1<arguments.length?aa.call(arguments):c;
j===g?f.notifyWith(t,j):--r||f.resolveWith(t,j)
}
},g,m,l;
if(1<d){
g=Array(d);
m=Array(d);
for(l=Array(d);
j<d;
j++)c[j]&&e.isFunction(c[j].promise)?c[j].promise().done(n(j,l,c)).fail(f.reject).progress(n(j,m,g)):--r
}return r||f.resolveWith(l,c),f.promise()
}
});
var Oc=e,db,O,Ja,ja,Ka,La,S,ka,Ma,eb,
xa,Kb,J=C.createElement("div");
J.setAttribute("className","t");
J.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";
Ja=J.getElementsByTagName("*");
ja=J.getElementsByTagName("a")[0];
ja.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Ja||!Ja.length)db={

};
else{
Ka=C.createElement("select");
La=Ka.appendChild(C.createElement("option"));
S=J.getElementsByTagName("input")[0];
O={
leadingWhitespace:3===J.firstChild.nodeType,tbody:!J.getElementsByTagName("tbody").length,htmlSerialize:!!J.getElementsByTagName("link").length,
style:/top/.test(ja.getAttribute("style")),hrefNormalized:"/a"===ja.getAttribute("href"),opacity:/^0.5/.test(ja.style.opacity),cssFloat:!!ja.style.cssFloat,checkOn:"on"===S.value,optSelected:La.selected,getSetAttribute:"t"!==J.className,enctype:!!C.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==C.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===C.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
S.checked=!0;
O.noCloneChecked=S.cloneNode(!0).checked;
Ka.disabled=!0;
O.optDisabled=!La.disabled;
try{
delete J.test
}catch(Qd){
O.deleteExpando=!1
}!J.addEventListener&&J.attachEvent&&J.fireEvent&&(J.attachEvent("onclick",Kb=function(){
O.noCloneEvent=!1
}),J.cloneNode(!0).fireEvent("onclick"),J.detachEvent("onclick",Kb));
S=C.createElement("input");
S.value="t";
S.setAttribute("type","radio");
O.radioValue="t"===S.value;
S.setAttribute("checked",
"checked");
S.setAttribute("name","t");
J.appendChild(S);
ka=C.createDocumentFragment();
ka.appendChild(J.lastChild);
O.checkClone=ka.cloneNode(!0).cloneNode(!0).lastChild.checked;
O.appendChecked=S.checked;
ka.removeChild(S);
ka.appendChild(J);
if(J.attachEvent)for(eb in{
submit:!0,change:!0,focusin:!0
})Ma="on"+eb,(xa=Ma in J)||(J.setAttribute(Ma,"return;
"),xa="function"==typeof J[Ma]),O[eb+"Bubbles"]=xa;
db=(e(function(){
var t,j,c,d,e=C.getElementsByTagName("body")[0];
e&&(t=C.createElement("div"),t.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",e.insertBefore(t,e.firstChild),j=C.createElement("div"),t.appendChild(j),j.innerHTML="<table><tr><td></td><td>t</td></tr></table>",c=j.getElementsByTagName("td"),c[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",xa=0===c[0].offsetHeight,c[0].style.display="",c[1].style.display="none",O.reliableHiddenOffsets=xa&&0===c[0].offsetHeight,j.innerHTML="",j.style.cssText="box-sizing:border-box;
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
}).width,d=C.createElement("div"),d.style.cssText=j.style.cssText="padding:0;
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
}),ka.removeChild(J),Ja=ja=Ka=La=S=ka=J=null,O)
}Oc.support=db;
var uc=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,tc=/([A-Z])/g;

e.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(e.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(b){
return b=b.nodeType?e.cache[b[e.expando]]:b[e.expando],!!b&&!f(b)
},data:function(b,j,d,E){
if(e.acceptData(b)){
var r,f,n=e.expando,g="string"==typeof j,m=b.nodeType,l=m?e.cache:b,s=m?b[n]:b[n]&&n;
if(s&&l[s]&&(E||l[s].data)||!(g&&d===c)){
s||(m?b[n]=s=e.deletedIds.pop()||e.guid++:s=n);
l[s]||(l[s]={

},
m||(l[s].toJSON=e.noop));
if("object"==typeof j||"function"==typeof j)E?l[s]=e.extend(l[s],j):l[s].data=e.extend(l[s].data,j);
return r=l[s],E||(r.data||(r.data={

}),r=r.data),d!==c&&(r[e.camelCase(j)]=d),g?(f=r[j],null==f&&(f=r[e.camelCase(j)])):f=r,f
}
}
},removeData:function(b,j,c){
if(e.acceptData(b)){
var d,r,D,n=b.nodeType,g=n?e.cache:b,m=n?b[e.expando]:e.expando;
if(g[m]){
if(j&&(d=c?g[m]:g[m].data)){
e.isArray(j)||(j in d?j=[j]:(j=e.camelCase(j),j in d?j=[j]:j=j.split(" ")));
r=0;
for(D=j.length;
r<D;
r++)delete d[j[r]];

if(!(c?f:e.isEmptyObject)(d))return
}if(c||!(delete g[m].data,!f(g[m])))n?e.cleanData([b],!0):e.support.deleteExpando||g!=g.window?delete g[m]:g[m]=null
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
var z,E,f,D,n,g=this[0],m=0,l=null;
if(b===c){
if(this.length&&(l=e.data(g),1===g.nodeType&&!e._data(g,"parsedAttrs"))){
f=g.attributes;
for(n=f.length;
m<
n;
m++)D=f[m].name,D.indexOf("data-")||(D=e.camelCase(D.substring(5)),d(g,D,l[D]));
e._data(g,"parsedAttrs",!0)
}return l
}return"object"==typeof b?this.each(function(){
e.data(this,b)
}):(z=b.split(".",2),z[1]=z[1]?"."+z[1]:"",E=z[1]+"!",e.access(this,function(j){
if(j===c)return l=this.triggerHandler("getData"+E,[z[0]]),l===c&&g&&(l=e.data(g,b),l=d(g,b,l)),l===c&&z[1]?this.data(z[0]):l;
z[1]=j;
this.each(function(){
var c=e(this);
c.triggerHandler("setData"+E,z);
e.data(this,b,j);
c.triggerHandler("changeData"+
E,z)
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
var c=e.queue(b,j),d=c.length,f=c.shift(),g=e._queueHooks(b,j),n=function(){
e.dequeue(b,j)
};
"inprogress"===f&&(f=c.shift(),d--);
f&&("fx"===j&&c.unshift("inprogress"),delete g.stop,f.call(b,n,g));

!d&&g&&g.empty.fire()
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
var d,E=1,f=e.Deferred(),g=this,n=this.length,m=function(){
--E||f.resolveWith(g,[g])
};
"string"!=typeof b&&(j=b,b=c);
for(b=b||"fx";
n--;
)(d=e._data(g[n],b+"queueHooks"))&&d.empty&&(E++,d.empty.add(m));
return m(),f.promise(j)
}
});
var ea,Lb,Mb,Nb=/[\t\r\n]/g,Pc=/\r/g,Qc=/^(?:button|input)$/i,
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
var c,d,E,f,g,n,m;
if(e.isFunction(b))return this.each(function(c){
e(this).addClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b){
c=b.split(ia);
d=0;
for(E=this.length;
d<E;
d++)if(f=this[d],1===f.nodeType)if(!f.className&&1===c.length)f.className=b;
else{
g=" "+f.className+" ";
n=0;
for(m=c.length;
n<m;
n++)0>g.indexOf(" "+c[n]+" ")&&(g+=c[n]+" ");
f.className=e.trim(g)
}
}return this
},removeClass:function(b){
var j,
d,f,r,g,n,m;
if(e.isFunction(b))return this.each(function(c){
e(this).removeClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b||b===c){
j=(b||"").split(ia);
n=0;
for(m=this.length;
n<m;
n++)if(f=this[n],1===f.nodeType&&f.className){
d=(" "+f.className+" ").replace(Nb," ");
r=0;
for(g=j.length;
r<g;
r++)for(;
0<=d.indexOf(" "+j[r]+" ");
)d=d.replace(" "+j[r]+" "," ");
f.className=b?e.trim(d):""
}
}return this
},toggleClass:function(b,c){
var d=typeof b,f="boolean"==typeof c;
return e.isFunction(b)?this.each(function(d){
e(this).toggleClass(b.call(this,
d,this.className,c),c)
}):this.each(function(){
if("string"===d)for(var r,g=0,n=e(this),m=c,l=b.split(ia);
r=l[g++];
)m=f?m:!n.hasClass(r),n[m?"addClass":"removeClass"](r);
else if("undefined"===d||"boolean"===d)this.className&&e._data(this,"__className__",this.className),this.className=this.className||!1===b?"":e._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var c=0,d=this.length;
c<d;
c++)if(1===this[c].nodeType&&0<=(" "+this[c].className+" ").replace(Nb," ").indexOf(b))return!0;

return!1
},val:function(b){
var j,d,f,r=this[0];
if(arguments.length)return f=e.isFunction(b),this.each(function(d){
var z,r=e(this);
if(1===this.nodeType&&(f?z=b.call(this,d,r.val()):z=b,null==z?z="":"number"==typeof z?z+="":e.isArray(z)&&(z=e.map(z,function(b){
return null==b?"":b+""
})),j=e.valHooks[this.type]||e.valHooks[this.nodeName.toLowerCase()],!j||!("set"in j)||j.set(this,z,"value")===c))this.value=z
});
if(r)return j=e.valHooks[r.type]||e.valHooks[r.nodeName.toLowerCase()],j&&"get"in j&&(d=j.get(r,
"value"))!==c?d:(d=r.value,"string"==typeof d?d.replace(Pc,""):null==d?"":d)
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
var c,d,f=b.selectedIndex,r=[],g=b.options,n="select-one"===b.type;
if(0>f)return null;
b=n?f:0;
for(d=n?f+1:g.length;
b<d;
b++)if(c=g[b],c.selected&&(e.support.optDisabled?!c.disabled:null===c.getAttribute("disabled"))&&(!c.parentNode.disabled||!e.nodeName(c.parentNode,"optgroup"))){
c=e(c).val();

if(n)return c;
r.push(c)
}return n&&!r.length&&g.length?e(g[f]).val():r
},set:function(b,c){
var d=e.makeArray(c);
return e(b).find("option").each(function(){
this.selected=0<=e.inArray(e(this).val(),d)
}),d.length||(b.selectedIndex=-1),d
}
}
},attrFn:{

},attr:function(b,j,d,f){
var r,g,n=b.nodeType;
if(b&&!(3===n||8===n||2===n)){
if(f&&e.isFunction(e.fn[j]))return e(b)[j](d);
if("undefined"==typeof b.getAttribute)return e.prop(b,j,d);
(f=1!==n||!e.isXMLDoc(b))&&(j=j.toLowerCase(),g=e.attrHooks[j]||(Ob.test(j)?Lb:
ea));
if(d!==c){
if(null===d){
e.removeAttr(b,j);
return
}return g&&"set"in g&&f&&(r=g.set(b,d,j))!==c?r:(b.setAttribute(j,d+""),d)
}return g&&"get"in g&&f&&null!==(r=g.get(b,j))?r:(r=b.getAttribute(j),null===r?c:r)
}
},removeAttr:function(b,c){
var d,f,r,g,n=0;
if(c&&1===b.nodeType)for(f=c.split(ia);
n<f.length;
n++)(r=f[n])&&(d=e.propFix[r]||r,g=Ob.test(r),g||e.attr(b,r,""),b.removeAttribute(Pb?r:d),g&&d in b&&(b[d]=!1))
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
return ea&&e.nodeName(b,"button")?ea.get(b,c):c in b?b.value:null
},set:function(b,c,d){
if(ea&&e.nodeName(b,"button"))return ea.set(b,c,d);
b.value=c
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",
usemap:"useMap",frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,j,d){
var f,r,g,n=b.nodeType;
if(b&&!(3===n||8===n||2===n))return g=1!==n||!e.isXMLDoc(b),g&&(j=e.propFix[j]||j,r=e.propHooks[j]),d!==c?r&&"set"in r&&(f=r.set(b,d,j))!==c?f:b[j]=d:r&&"get"in r&&null!==(f=r.get(b,j))?f:b[j]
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
var d,f=e.prop(b,j);
return!0===f||"boolean"!=typeof f&&(d=b.getAttributeNode(j))&&!1!==d.nodeValue?j.toLowerCase():c
},set:function(b,c,d){
var f;
return!1===c?e.removeAttr(b,d):(f=e.propFix[d]||d,f in b&&(b[f]=!0),b.setAttribute(d,d.toLowerCase())),d
}
};
Pb||(Mb={
name:!0,id:!0,coords:!0
},ea=e.valHooks.button={
get:function(b,j){
var d;
return d=b.getAttributeNode(j),d&&(Mb[j]?""!==d.value:d.specified)?d.value:c
},set:function(b,c,d){
var e=b.getAttributeNode(d);
return e||(e=C.createAttribute(d),b.setAttributeNode(e)),
e.value=c+""
}
},e.each(["width","height"],function(b,c){
e.attrHooks[c]=e.extend(e.attrHooks[c],{
set:function(b,t){
if(""===t)return b.setAttribute(c,"auto"),t
}
})
}),e.attrHooks.contenteditable={
get:ea.get,set:function(b,c,d){
""===c&&(c="false");
ea.set(b,c,d)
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
var fb=/^(?:textarea|input|select)$/i,Qb=/^([^\.]*|)(?:\.(.+)|)$/,Tc=/(?:^|\s)hover(\.\S+|)\b/,Uc=/^key/,Vc=/^(?:mouse|contextmenu)|click/,Rb=/^(?:focusinfocus|focusoutblur)$/,Sb=function(b){
return e.event.special.hover?b:b.replace(Tc,"mouseenter$1 mouseleave$1")
};
e.event={
add:function(b,j,d,f,r){
var g,n,m,l,s,u,q,y,v;
if(!(3===b.nodeType||8===b.nodeType||!j||!d||!(g=e._data(b)))){
d.handler&&(q=d,d=q.handler,r=q.selector);

d.guid||(d.guid=e.guid++);
(m=g.events)||(g.events=m={

});
(n=g.handle)||(g.handle=n=function(b){
return"undefined"!=typeof e&&(!b||e.event.triggered!==b.type)?e.event.dispatch.apply(n.elem,arguments):c
},n.elem=b);
j=e.trim(Sb(j)).split(" ");
for(g=0;
g<j.length;
g++){
l=Qb.exec(j[g])||[];
s=l[1];
u=(l[2]||"").split(".").sort();
v=e.event.special[s]||{

};
s=(r?v.delegateType:v.bindType)||s;
v=e.event.special[s]||{

};
l=e.extend({
type:s,origType:l[1],data:f,handler:d,guid:d.guid,selector:r,needsContext:r&&e.expr.match.needsContext.test(r),
namespace:u.join(".")
},q);
y=m[s];
if(!y&&(y=m[s]=[],y.delegateCount=0,!v.setup||!1===v.setup.call(b,f,u,n)))b.addEventListener?b.addEventListener(s,n,!1):b.attachEvent&&b.attachEvent("on"+s,n);
v.add&&(v.add.call(b,l),l.handler.guid||(l.handler.guid=d.guid));
r?y.splice(y.delegateCount++,0,l):y.push(l);
e.event.global[s]=!0
}b=null
}
},global:{

},remove:function(b,c,d,f,r){
var g,n,m,l,s,u,q,y,v,A,p=e.hasData(b)&&e._data(b);
if(p&&(q=p.events)){
c=e.trim(Sb(c||"")).split(" ");
for(g=0;
g<c.length;
g++)if(n=Qb.exec(c[g])||
[],m=l=n[1],n=n[2],m){
y=e.event.special[m]||{

};
m=(f?y.delegateType:y.bindType)||m;
v=q[m]||[];
s=v.length;
n=n?RegExp("(^|\\.)"+n.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(u=0;
u<v.length;
u++)A=v[u],(r||l===A.origType)&&(!d||d.guid===A.guid)&&(!n||n.test(A.namespace))&&(!f||f===A.selector||"**"===f&&A.selector)&&(v.splice(u--,1),A.selector&&v.delegateCount--,y.remove&&y.remove.call(b,A));
0===v.length&&s!==v.length&&((!y.teardown||!1===y.teardown.call(b,n,p.handle))&&e.removeEvent(b,
m,p.handle),delete q[m])
}else for(m in q)e.event.remove(b,m+c[g],d,f,!0);
e.isEmptyObject(q)&&(delete p.handle,e.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(t,j,d,f){
if(!d||3!==d.nodeType&&8!==d.nodeType){
var r,g,n,m,l,s,u,q=t.type||t;
m=[];
if(!Rb.test(q+e.event.triggered)&&(0<=q.indexOf("!")&&(q=q.slice(0,-1),r=!0),0<=q.indexOf(".")&&(m=q.split("."),q=m.shift(),m.sort()),d&&!e.event.customEvent[q]||e.event.global[q]))if(t="object"==typeof t?t[e.expando]?
t:new e.Event(q,t):new e.Event(q),t.type=q,t.isTrigger=!0,t.exclusive=r,t.namespace=m.join("."),t.namespace_re=t.namespace?RegExp("(^|\\.)"+m.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,m=0>q.indexOf(":")?"on"+q:"",d){
if(t.result=c,t.target||(t.target=d),j=null!=j?e.makeArray(j):[],j.unshift(t),l=e.event.special[q]||{

},!(l.trigger&&!1===l.trigger.apply(d,j))){
u=[[d,l.bindType||q]];
if(!f&&!l.noBubble&&!e.isWindow(d)){
g=l.delegateType||q;
r=Rb.test(g+q)?d:d.parentNode;
for(n=d;
r;
r=r.parentNode)u.push([r,g]),
n=r;
n===(d.ownerDocument||C)&&u.push([n.defaultView||n.parentWindow||b,g])
}for(g=0;
g<u.length&&!t.isPropagationStopped();
g++)r=u[g][0],t.type=u[g][1],(s=(e._data(r,"events")||{

})[t.type]&&e._data(r,"handle"))&&s.apply(r,j),(s=m&&r[m])&&e.acceptData(r)&&s.apply&&!1===s.apply(r,j)&&t.preventDefault();
return t.type=q,!f&&!t.isDefaultPrevented()&&(!l._default||!1===l._default.apply(d.ownerDocument,j))&&("click"!==q||!e.nodeName(d,"a"))&&e.acceptData(d)&&m&&d[q]&&("focus"!==q&&"blur"!==q||0!==t.target.offsetWidth)&&
!e.isWindow(d)&&(n=d[m],n&&(d[m]=null),e.event.triggered=q,d[q](),e.event.triggered=c,n&&(d[m]=n)),t.result
}
}else for(g in d=e.cache,d)d[g].events&&d[g].events[q]&&e.event.trigger(t,j,d[g].handle.elem,!0)
}
},dispatch:function(t){
t=e.event.fix(t||b.event);
var j,d,f,r,g,n,m=(e._data(this,"events")||{

})[t.type]||[],l=m.delegateCount,s=aa.call(arguments),q=!t.exclusive&&!t.namespace,u=e.event.special[t.type]||{

},y=[];
s[0]=t;
t.delegateTarget=this;
if(!(u.preDispatch&&!1===u.preDispatch.call(this,t))){
if(l&&
(!t.button||"click"!==t.type))for(d=t.target;
d!=this;
d=d.parentNode||this)if(!0!==d.disabled||"click"!==t.type){
r={

};
g=[];
for(j=0;
j<l;
j++)f=m[j],n=f.selector,r[n]===c&&(r[n]=f.needsContext?0<=e(n,this).index(d):e.find(n,this,null,[d]).length),r[n]&&g.push(f);
g.length&&y.push({
elem:d,matches:g
})
}m.length>l&&y.push({
elem:this,matches:m.slice(l)
});
for(j=0;
j<y.length&&!t.isPropagationStopped();
j++){
r=y[j];
t.currentTarget=r.elem;
for(d=0;
d<r.matches.length&&!t.isImmediatePropagationStopped();
d++)if(f=r.matches[d],
q||!t.namespace&&!f.namespace||t.namespace_re&&t.namespace_re.test(f.namespace))t.data=f.data,t.handleObj=f,f=((e.event.special[f.origType]||{

}).handle||f.handler).apply(r.elem,s),f!==c&&(t.result=f,!1===f&&(t.preventDefault(),t.stopPropagation()))
}return u.postDispatch&&u.postDispatch.call(this,t),t.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,c){
return null==b.which&&(b.which=null!=c.charCode?c.charCode:c.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,j){
var d,e,f,g=j.button,n=j.fromElement;
return null==b.pageX&&null!=j.clientX&&(d=b.target.ownerDocument||C,e=d.documentElement,f=d.body,b.pageX=j.clientX+(e&&e.scrollLeft||f&&f.scrollLeft||0)-(e&&e.clientLeft||
f&&f.clientLeft||0),b.pageY=j.clientY+(e&&e.scrollTop||f&&f.scrollTop||0)-(e&&e.clientTop||f&&f.clientTop||0)),!b.relatedTarget&&n&&(b.relatedTarget=n===b.target?j.toElement:n),!b.which&&g!==c&&(b.which=g&1?1:g&2?3:g&4?2:0),b
}
},fix:function(b){
if(b[e.expando])return b;
var c,d,f=b,r=e.event.fixHooks[b.type]||{

},g=r.props?this.props.concat(r.props):this.props;
b=e.Event(f);
for(c=g.length;
c;
)d=g[--c],b[d]=f[d];
return b.target||(b.target=f.srcElement||C),3===b.target.nodeType&&(b.target=b.target.parentNode),
b.metaKey=!!b.metaKey,r.filter?r.filter(b,f):b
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
},simulate:function(b,c,d,f){
b=e.extend(new e.Event,d,{
type:b,isSimulated:!0,originalEvent:{

}
});
f?e.event.trigger(b,null,c):e.event.dispatch.call(c,b);
b.isDefaultPrevented()&&d.preventDefault()
}
};
e.event.handle=
e.event.dispatch;
e.removeEvent=C.removeEventListener?function(b,c,d){
b.removeEventListener&&b.removeEventListener(c,d,!1)
}:function(b,c,d){
c="on"+c;
b.detachEvent&&("undefined"==typeof b[c]&&(b[c]=null),b.detachEvent(c,d))
};
e.Event=function(b,c){
if(this instanceof e.Event)b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?l:g):this.type=b,c&&e.extend(this,c),this.timeStamp=b&&b.timeStamp||e.now(),
this[e.expando]=!0;
else return new e.Event(b,c)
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
},function(b,c){
e.event.special[b]={
delegateType:c,bindType:c,handle:function(b){
var d,t=b.relatedTarget,f=b.handleObj;
if(!t||t!==this&&!e.contains(this,t))b.type=f.origType,d=f.handler.apply(this,arguments),b.type=c;
return d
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
var d=0,f=function(b){
e.event.simulate(c,b.target,e.event.fix(b),!0)
};
e.event.special[c]=
{
setup:function(){
0===d++&&C.addEventListener(b,f,!0)
},teardown:function(){
0===--d&&C.removeEventListener(b,f,!0)
}
}
});
e.fn.extend({
on:function(b,j,d,f,r){
var m,n;
if("object"==typeof b){
"string"!=typeof j&&(d=d||j,j=c);
for(n in b)this.on(n,j,d,b[n],r);
return this
}null==d&&null==f?(f=j,d=j=c):null==f&&("string"==typeof j?(f=d,d=c):(f=d,d=j,j=c));
if(!1===f)f=g;
else if(!f)return this;
return 1===r&&(m=f,f=function(b){
return e().off(b),m.apply(this,arguments)
},f.guid=m.guid||(m.guid=e.guid++)),this.each(function(){
e.event.add(this,
b,f,d,j)
})
},one:function(b,c,d,e){
return this.on(b,c,d,e,1)
},off:function(b,j,d){
var f,r;
if(b&&b.preventDefault&&b.handleObj)return f=b.handleObj,e(b.delegateTarget).off(f.namespace?f.origType+"."+f.namespace:f.origType,f.selector,f.handler),this;
if("object"==typeof b){
for(r in b)this.off(r,j,b[r]);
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
b.guid||e.guid++,f=0,g=function(d){
var z=(e._data(this,"lastToggle"+b.guid)||0)%f;
return e._data(this,"lastToggle"+b.guid,z+1),d.preventDefault(),c[z].apply(this,arguments)||!1
};
for(g.guid=d;
f<c.length;
)c[f++].guid=d;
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
var Wc=b,F=function(b,c,d,e){
d=d||[];
c=c||V;
var f,g,n,m,l=c.nodeType;
if(!b||"string"!=typeof b)return d;
if(1!==l&&9!==l)return[];
n=Na(c);
if(!n&&!e&&(f=Xc.exec(b)))if(m=f[1])if(9===l){
g=c.getElementById(m);
if(!g||!g.parentNode)return d;
if(g.id===m)return d.push(g),d
}else{
if(c.ownerDocument&&
(g=c.ownerDocument.getElementById(m))&&Tb(c,g)&&g.id===m)return d.push(g),d
}else{
if(f[2])return ra.apply(d,sa.call(c.getElementsByTagName(b),0)),d;
if((m=f[3])&&Ub&&c.getElementsByClassName)return ra.apply(d,sa.call(c.getElementsByClassName(m),0)),d
}return gb(b.replace(Oa,"$1"),c,d,e,n)
},ya=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===b
}
},Vb=function(b){
return function(c){
var d=c.nodeName.toLowerCase();
return("input"===d||"button"===d)&&c.type===b
}
},la=function(b){
return W(function(c){
return c=
+c,W(function(d,e){
for(var f,g=b([],d.length,c),n=g.length;
n--;
)d[f=g[n]]&&(d[f]=!(e[f]=d[f]))
})
})
},Pa=function(b,c,d){
if(b===c)return d;
for(b=b.nextSibling;
b;
){
if(b===c)return-1;
b=b.nextSibling
}return 1
},Ra=function(b,c){
var d,e,f,g,n,m,l;
if(n=Wb[N][b])return c?0:n.slice(0);
n=b;
m=[];
for(l=G.preFilter;
n;
){
if(!d||(e=Yc.exec(n)))e&&(n=n.slice(e[0].length)),m.push(f=[]);
d=!1;
if(e=Zc.exec(n))f.push(d=new Xb(e.shift())),n=n.slice(d.length),d.type=e[0].replace(Oa," ");
for(g in G.filter)(e=Qa[g].exec(n))&&
(!l[g]||(e=l[g](e,V,!0)))&&(f.push(d=new Xb(e.shift())),n=n.slice(d.length),d.type=g,d.matches=e);
if(!d)break
}return c?n.length:n?F.error(b):Wb(b,m).slice(0)
},ib=function(b,c,d){
var e=c.dir,f=d&&"parentNode"===c.dir,g=$c++;
return c.first?function(c,d,j){
for(;
c=c[e];
)if(f||1===c.nodeType)return b(c,d,j)
}:function(c,d,j){
if(j)for(;
c=c[e];
){
if((f||1===c.nodeType)&&b(c,d,j))return c
}else for(var z,m=za+" "+g+" ",l=m+hb;
c=c[e];
)if(f||1===c.nodeType){
if((z=c[N])===l)return c.sizset;
if("string"==typeof z&&
0===z.indexOf(m)){
if(c.sizset)return c
}else{
c[N]=l;
if(b(c,d,j))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},jb=function(b){
return 1<b.length?function(c,d,e){
for(var f=b.length;
f--;
)if(!b[f](c,d,e))return!1;
return!0
}:b[0]
},Sa=function(b,c,d,e,f){
for(var g,n=[],m=0,l=b.length,s=null!=c;
m<l;
m++)if(g=b[m])if(!d||d(g,e,f))n.push(g),s&&c.push(m);
return n
},kb=function(b,c,d,e,f,g){
return e&&!e[N]&&(e=kb(e)),f&&!f[N]&&(f=kb(f,g)),W(function(g,m,l,s){
if(!g||!f){
var D,q,u=[],y=[],v=m.length;
if(!(q=g)){
q=c||"*";
var A=
l.nodeType?[l]:l,p=[];
D=0;
for(var B=A.length;
D<B;
D++)F(q,A[D],p,g);
q=p
}A=b&&(g||!c)?Sa(q,u,b,l,s):q;
p=d?f||(g?b:v||e)?[]:m:A;
d&&d(A,p,l,s);
if(e){
q=Sa(p,y);
e(q,[],l,s);
for(l=q.length;
l--;
)if(D=q[l])p[y[l]]=!(A[y[l]]=D)
}if(g)for(l=b&&p.length;
l--;
){
if(D=p[l])g[u[l]]=!(m[u[l]]=D)
}else p=Sa(p===m?p.splice(v,p.length):p),f?f(null,m,p,s):ra.apply(m,p)
}
})
},lb=function(b){
var c,d,e,f=b.length,g=G.relative[b[0].type];
d=g||G.relative[" "];
for(var m=g?1:0,l=ib(function(b){
return b===c
},d,!0),s=ib(function(b){
return-1<
Yb.call(c,b)
},d,!0),q=[function(b,d,t){
return!g&&(t||d!==Ta)||((c=d).nodeType?l(b,d,t):s(b,d,t))
}];
m<f;
m++)if(d=G.relative[b[m].type])q=[ib(jb(q),d)];
else{
d=G.filter[b[m].type].apply(null,b[m].matches);
if(d[N]){
for(e=++m;
e<f&&!G.relative[b[e].type];
e++);
return kb(1<m&&jb(q),1<m&&b.slice(0,m-1).join("").replace(Oa,"$1"),d,m<e&&lb(b.slice(m,e)),e<f&&lb(b=b.slice(e)),e<f&&b.join(""))
}q.push(d)
}return jb(q)
},gb=function(b,c,d,e,f){
var g,m,l,s,q=Ra(b);
if(!e&&1===q.length){
m=q[0]=q[0].slice(0);
if(2<m.length&&
"ID"===(l=m[0]).type&&9===c.nodeType&&!f&&G.relative[m[1].type]){
c=G.find.ID(l.matches[0].replace(ma,""),c,f)[0];
if(!c)return d;
b=b.slice(m.shift().length)
}for(g=Qa.POS.test(b)?-1:m.length-1;
0<=g;
g--){
l=m[g];
if(G.relative[s=l.type])break;
if(s=G.find[s])if(e=s(l.matches[0].replace(ma,""),mb.test(m[0].type)&&c.parentNode||c,f)){
m.splice(g,1);
b=e.length&&m.join("");
if(!b)return ra.apply(d,sa.call(e,0)),d;
break
}
}
}return nb(b,q)(e,c,f,d,mb.test(b)),d
},Zb=function(){

},hb,ob,G,Ua,Na,Tb,nb,pb,Aa,Ta,$b=!0,
N=("sizcache"+Math.random()).replace(".",""),Xb=String,V=Wc.document,U=V.documentElement,za=0,$c=0,ad=[].pop,ra=[].push,sa=[].slice,Yb=[].indexOf||function(b){
for(var c=0,d=this.length;
c<d;
c++)if(this[c]===b)return c;
return-1
},W=function(b,c){
return b[N]=null==c||c,b
},qb=function(){
var b={

},c=[];
return W(function(d,e){
return c.push(d)>G.cacheLength&&delete b[c.shift()],b[d]=e
},b)
},ac=qb(),Wb=qb(),bc=qb(),cc="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",rb=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+cc+")|[^:]|\\\\.)*|.*))\\)|)",Oa=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Yc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,Zc=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,bd=RegExp(rb),Xc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,mb=/[\x20\t\r\n\f]*[+~]/,cd=/h\d/i,dd=/input|select|textarea|button/i,ma=/\\(?!\\)/g,
Qa={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+cc),PSEUDO:RegExp("^"+rb),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
"i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)","i")
},fa=function(b){
var c=V.createElement("div");
try{
return b(c)
}catch(d){
return!1
}finally{

}
},ed=fa(function(b){
return b.appendChild(V.createComment("")),!b.getElementsByTagName("*").length
}),fd=fa(function(b){
return b.innerHTML="<a href='#'></a>",b.firstChild&&"undefined"!==typeof b.firstChild.getAttribute&&"#"===b.firstChild.getAttribute("href")
}),
gd=fa(function(b){
b.innerHTML="<select></select>";
b=typeof b.lastChild.getAttribute("multiple");
return"boolean"!==b&&"string"!==b
}),Ub=fa(function(b){
return b.innerHTML="<div class='hidden e'></div><div class='hidden'></div>",!b.getElementsByClassName||!b.getElementsByClassName("e").length?!1:(b.lastChild.className="e",2===b.getElementsByClassName("e").length)
}),hd=fa(function(b){
b.id=N+0;
b.innerHTML="<a name='"+N+"'></a><div name='"+N+"'></div>";
U.insertBefore(b,U.firstChild);
var c=V.getElementsByName&&
V.getElementsByName(N).length===2+V.getElementsByName(N+0).length;
return ob=!V.getElementById(N),U.removeChild(b),c
});
try{
sa.call(U.childNodes,0)[0].nodeType
}catch(Rd){
sa=function(b){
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
Ua=F.getText=function(b){
var c,d="",e=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)d+=Ua(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[e];
e++)d+=Ua(c);
return d
};
Na=F.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Tb=F.contains=U.contains?function(b,c){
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
F.attr=function(b,c){
var d,e=Na(b);
return e||(c=c.toLowerCase()),(d=G.attrHandle[c])?d(b):e||gd?b.getAttribute(c):(d=b.getAttributeNode(c),d?"boolean"==typeof b[c]?b[c]?c:null:d.specified?d.value:null:null)
};
G=F.selectors={
cacheLength:50,createPseudo:W,match:Qa,attrHandle:fd?{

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
},TAG:ed?function(b,c){
if("undefined"!==typeof c.getElementsByTagName)return c.getElementsByTagName(b)
}:function(b,c){
var d=c.getElementsByTagName(b);
if("*"===b){
for(var e,f=[],g=0;
e=d[g];
g++)1===e.nodeType&&f.push(e);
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
return b[1]=b[1].replace(ma,""),b[3]=(b[4]||b[5]||"").replace(ma,""),"~="===b[2]&&(b[3]=" "+b[3]+" "),b.slice(0,4)
},CHILD:function(b){
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||F.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&F.error(b[0]),b
},PSEUDO:function(b){
var c,d;
if(Qa.CHILD.test(b[0]))return null;
if(b[3])b[2]=b[3];
else if(c=b[4])bd.test(c)&&(d=Ra(c,!0))&&(d=c.indexOf(")",c.length-d)-c.length)&&(c=c.slice(0,d),b[0]=b[0].slice(0,d)),b[2]=c;
return b.slice(0,3)
}
},filter:{
ID:ob?function(b){
return b=b.replace(ma,""),function(c){
return c.getAttribute("id")===b
}
}:function(b){
return b=b.replace(ma,""),function(c){
return(c="undefined"!==typeof c.getAttributeNode&&
c.getAttributeNode("id"))&&c.value===b
}
},TAG:function(b){
return"*"===b?function(){
return!0
}:(b=b.replace(ma,"").toLowerCase(),function(c){
return c.nodeName&&c.nodeName.toLowerCase()===b
})
},CLASS:function(b){
var c=ac[N][b];
return c||(c=ac(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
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
var d,e=G.pseudos[b]||G.setFilters[b.toLowerCase()]||F.error("unsupported pseudo: "+b);
return e[N]?e(c):1<e.length?(d=[b,b,"",c],G.setFilters.hasOwnProperty(b.toLowerCase())?W(function(b,d){
for(var t,f=e(b,c),g=f.length;
g--;
)t=Yb.call(b,f[g]),b[t]=!(d[t]=f[g])
}):function(b){
return e(b,0,d)
}):e
}
},pseudos:{
not:W(function(b){
var c=[],d=[],e=nb(b.replace(Oa,"$1"));

return e[N]?W(function(b,c,d,j){
j=e(b,null,j,[]);
for(var t=b.length;
t--;
)if(d=j[t])b[t]=!(c[t]=d)
}):function(b,t,f){
return c[0]=b,e(c,null,f,d),!d.pop()
}
}),has:W(function(b){
return function(c){
return 0<F(b,c).length
}
}),contains:W(function(b){
return function(c){
return-1<(c.textContent||c.innerText||Ua(c)).indexOf(b)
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
return!G.pseudos.empty(b)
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
},radio:ya("radio"),checkbox:ya("checkbox"),
file:ya("file"),password:ya("password"),image:ya("image"),submit:Vb("submit"),reset:Vb("reset"),button:function(b){
var c=b.nodeName.toLowerCase();
return"input"===c&&"button"===b.type||"button"===c
},input:function(b){
return dd.test(b.nodeName)
},focus:function(b){
var c=b.ownerDocument;
return b===c.activeElement&&(!c.hasFocus||c.hasFocus())&&(!!b.type||!!b.href)
},active:function(b){
return b===b.ownerDocument.activeElement
},first:la(function(){
return[0]
}),last:la(function(b,c){
return[c-1]
}),eq:la(function(b,
c,d){
return[0>d?d+c:d]
}),even:la(function(b,c){
for(var d=0;
d<c;
d+=2)b.push(d);
return b
}),odd:la(function(b,c){
for(var d=1;
d<c;
d+=2)b.push(d);
return b
}),lt:la(function(b,c,d){
for(c=0>d?d+c:d;
0<=--c;
)b.push(c);
return b
}),gt:la(function(b,c,d){
for(d=0>d?d+c:d;
++d<c;
)b.push(d);
return b
})
}
};
pb=U.compareDocumentPosition?function(b,c){
return b===c?(Aa=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return Aa=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var d,e,f=[],g=[];
d=b.parentNode;
e=c.parentNode;
var m=d;
if(d===e)return Pa(b,c);
if(!d)return-1;
if(!e)return 1;
for(;
m;
)f.unshift(m),m=m.parentNode;
for(m=e;
m;
)g.unshift(m),m=m.parentNode;
d=f.length;
e=g.length;
for(m=0;
m<d&&m<e;
m++)if(f[m]!==g[m])return Pa(f[m],g[m]);
return m===d?Pa(b,g[m],-1):Pa(f[m],c,1)
};
[0,0].sort(pb);
$b=!Aa;
F.uniqueSort=function(b){
var c,d=1;
Aa=$b;
b.sort(pb);
if(Aa)for(;
c=b[d];
d++)c===b[d-1]&&b.splice(d--,1);

return b
};
F.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
nb=F.compile=function(b,c){
var d,e=[],f=[],g=bc[N][b];
if(!g){
c||(c=Ra(b));
for(d=c.length;
d--;
)g=lb(c[d]),g[N]?e.push(g):f.push(g);
var m=0<e.length,l=0<f.length,s=function(b,c,d,j,t){
var g,z,q=[],u=0,D="0",y=b&&[],v=null!=t,p=Ta,A=b||l&&G.find.TAG("*",t&&c.parentNode||c),B=za+=null==p?1:Math.E;
for(v&&(Ta=c!==V&&c,hb=s.el);
null!=(t=A[D]);
D++){
if(l&&t){
for(g=0;
z=f[g];
g++)if(z(t,c,d)){
j.push(t);
break
}v&&(za=B,hb=
++s.el)
}m&&((t=!z&&t)&&u--,b&&y.push(t))
}u+=D;
if(m&&D!==u){
for(g=0;
z=e[g];
g++)z(y,q,c,d);
if(b){
if(0<u)for(;
D--;
)!y[D]&&!q[D]&&(q[D]=ad.call(j));
q=Sa(q)
}ra.apply(j,q);
v&&!b&&0<q.length&&1<u+e.length&&F.uniqueSort(j)
}return v&&(za=B,Ta=p),y
};
d=(s.el=0,m?W(s):s);
g=bc(b,d)
}return g
};
if(V.querySelectorAll){
var dc,id=gb,jd=/'|\\/g,kd=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,Y=[":focus"],Va=[":active",":focus"],Wa=U.matchesSelector||U.mozMatchesSelector||U.webkitMatchesSelector||U.oMatchesSelector||
U.msMatchesSelector;
fa(function(b){
b.innerHTML="<select><option selected=''></option></select>";
b.querySelectorAll("[selected]").length||Y.push("\\[[\\x20\\t\\r\\n\\f]*(?:checked|disabled|ismap|multiple|readonly|selected|value)");
b.querySelectorAll(":checked").length||Y.push(":checked")
});
fa(function(b){
b.innerHTML="<p test=''></p>";
b.querySelectorAll("[test^='']").length&&Y.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:\"\"|'')");
b.innerHTML="<input type='hidden'/>";
b.querySelectorAll(":enabled").length||Y.push(":enabled",
":disabled")
});
Y=RegExp(Y.join("|"));
gb=function(b,c,d,e,f){
if(!e&&!f&&(!Y||!Y.test(b))){
var g,m,l=!0,s=N;
m=c;
g=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
g=Ra(b);
(l=c.getAttribute("id"))?s=l.replace(jd,"\\$&"):c.setAttribute("id",s);
s="[id='"+s+"'] ";
for(m=g.length;
m--;
)g[m]=s+g[m].join("");
m=mb.test(b)&&c.parentNode||c;
g=g.join(",")
}if(g)try{
return ra.apply(d,sa.call(m.querySelectorAll(g),0)),d
}catch(q){

}finally{
l||c.removeAttribute("id")
}
}return id(b,c,d,e,f)
};
Wa&&
(fa(function(b){
dc=Wa.call(b,"div");
try{
Wa.call(b,"[test!='']:sizzle"),Va.push("!=",rb)
}catch(c){

}
}),Va=RegExp(Va.join("|")),F.matchesSelector=function(b,c){
c=c.replace(kd,"='$1']");
if(!Na(b)&&!Va.test(c)&&(!Y||!Y.test(c)))try{
var d=Wa.call(b,c);
if(d||dc||b.document&&11!==b.document.nodeType)return d
}catch(e){

}return 0<F(c,null,null,[b]).length
})
}G.pseudos.nth=G.pseudos.eq;
G.filters=Zb.prototype=G.pseudos;
G.setFilters=new Zb;
F.attr=e.attr;
e.find=F;
e.expr=F.selectors;
e.expr[":"]=e.expr.pseudos;
e.unique=
F.uniqueSort;
e.text=F.getText;
e.isXMLDoc=F.isXML;
e.contains=F.contains;
var ld=/Until$/,md=/^(?:parents|prev(?:Until|All))/,vc=/^.[^:#\[\.,]*$/,ec=e.expr.match.needsContext,nd={
children:!0,contents:!0,next:!0,prev:!0
};
e.fn.extend({
find:function(b){
var c,d,f,g,m,l,s=this;
if("string"!=typeof b)return e(b).filter(function(){
c=0;
for(d=s.length;
c<d;
c++)if(e.contains(s[c],this))return!0
});
l=this.pushStack("","find",b);
c=0;
for(d=this.length;
c<d;
c++)if(f=l.length,e.find(b,this[c],l),0<c)for(g=f;
g<l.length;
g++)for(m=
0;
m<f;
m++)if(l[m]===l[g]){
l.splice(g--,1);
break
}return l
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
return!!b&&("string"==typeof b?ec.test(b)?0<=e(b,this.context).index(this[0]):0<e.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,f=0,g=this.length,
m=[],l=ec.test(b)||"string"!=typeof b?e(b,c||this.context):0;
f<g;
f++)for(d=this[f];
d&&d.ownerDocument&&d!==c&&11!==d.nodeType;
){
if(l?-1<l.index(d):e.find.matchesSelector(d,b)){
m.push(d);
break
}d=d.parentNode
}return m=1<m.length?e.unique(m):m,this.pushStack(m,"closest",b)
},index:function(b){
return b?"string"==typeof b?e.inArray(this[0],e(b)):e.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var d="string"==typeof b?e(b,c):e.makeArray(b&&b.nodeType?
[b]:b),f=e.merge(this.get(),d);
return this.pushStack(p(d[0])||p(f[0])?f:e.unique(f))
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
return x(b,"nextSibling")
},prev:function(b){
return x(b,"previousSibling")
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
var g=e.map(this,c,d);
return ld.test(b)||
(f=d),f&&"string"==typeof f&&(g=e.filter(f,g)),g=1<this.length&&!nd[b]?e.unique(g):g,1<this.length&&md.test(b)&&(g=g.reverse()),this.pushStack(g,b,aa.call(arguments).join(","))
}
});
e.extend({
filter:function(b,c,d){
return d&&(b=":not("+b+")"),1===c.length?e.find.matchesSelector(c[0],b)?[c[0]]:[]:e.find.matches(b,c)
},dir:function(b,d,f){
var g=[];
for(b=b[d];
b&&9!==b.nodeType&&(f===c||1!==b.nodeType||!e(b).is(f));
)1===b.nodeType&&g.push(b),b=b[d];
return g
},sibling:function(b,c){
for(var d=[];
b;
b=b.nextSibling)1===
b.nodeType&&b!==c&&d.push(b);
return d
}
});
var yb="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",od=/ jQuery\d+="(?:null|\d+)"/g,sb=/^\s+/,fc=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,gc=/<([\w:]+)/,pd=/<tbody/i,qd=/<|&#?\w+;
/,rd=/<(?:script|style|link)/i,sd=/<(?:script|object|embed|option|style)/i,tb=RegExp("<(?:"+yb+")[\\s/>]","i"),zb=/^(?:checkbox|radio)$/,
hc=/checked\s*(?:[^=]|=\s*.checked.)/i,td=/\/(java|ecma)script/i,ud=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,T={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},ic=v(C),ub=ic.appendChild(C.createElement("div"));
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
if(!p(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this)
});
if(arguments.length){
var b=e.clean(arguments);
return this.pushStack(e.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!p(this[0]))return this.domManip(arguments,!1,function(b){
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

},f=0,g=this.length;
if(b===c)return 1===d.nodeType?d.innerHTML.replace(od,""):c;
if("string"==typeof b&&!rd.test(b)&&(e.support.htmlSerialize||!tb.test(b))&&(e.support.leadingWhitespace||!sb.test(b))&&
!T[(gc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(fc,"<$1></$2>");
try{
for(;
f<g;
f++)d=this[f]||{

},1===d.nodeType&&(e.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(t){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return p(this[0])?this.length?this.pushStack(e(e.isFunction(b)?b():b),"replaceWith",b):this:e.isFunction(b)?this.each(function(c){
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
var g,m,l,n=0,s=b[0],q=[],u=this.length;
if(!e.support.checkClone&&1<u&&"string"==typeof s&&hc.test(s))return this.each(function(){
e(this).domManip(b,d,f)
});
if(e.isFunction(s))return this.each(function(g){
var m=e(this);
b[0]=s.call(this,g,d?m.html():c);
m.domManip(b,d,f)
});
if(this[0]){
g=e.buildFragment(b,this,q);
l=g.fragment;

m=l.firstChild;
1===l.childNodes.length&&(l=m);
if(m){
d=d&&e.nodeName(m,"tr");
for(g=g.cacheable||u-1;
n<u;
n++)f.call(d&&e.nodeName(this[n],"table")?this[n].getElementsByTagName("tbody")[0]||this[n].appendChild(this[n].ownerDocument.createElement("tbody")):this[n],n===g?l:e.clone(l,!0,!0))
}l=m=null;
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
var g,m,l,n=b[0];
return d=d||C,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof n&&512>n.length&&d===C&&"<"===n.charAt(0)&&!sd.test(n)&&(e.support.checkClone||!hc.test(n))&&(e.support.html5Clone||!tb.test(n))&&(m=!0,g=e.fragments[n],l=g!==c),g||(g=d.createDocumentFragment(),e.clean(b,d,g,f),m&&(e.fragments[n]=l&&g)),{
fragment:g,cacheable:m
}
};
e.fragments={

};
e.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
e.fn[b]=function(d){
var f,g=0,m=[];
d=e(d);
var l=d.length;
f=1===this.length&&this[0].parentNode;
if((null==f||f&&11===f.nodeType&&1===f.childNodes.length)&&1===l)return d[c](this[0]),this;
for(;
g<l;
g++)f=(0<g?this.clone(!0):this).get(),e(d[g])[c](f),m=m.concat(f);
return this.pushStack(m,b,d.selector)
}
});
e.extend({
clone:function(b,c,d){
var f,g,m,l;
e.support.html5Clone||e.isXMLDoc(b)||!tb.test("<"+b.nodeName+
">")?l=b.cloneNode(!0):(ub.innerHTML=b.outerHTML,ub.removeChild(l=ub.firstChild));
if((!e.support.noCloneEvent||!e.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!e.isXMLDoc(b)){
y(b,l);
f=B(b);
g=B(l);
for(m=0;
f[m];
++m)g[m]&&y(f[m],g[m])
}if(c&&(A(b,l),d)){
f=B(b);
g=B(l);
for(m=0;
f[m];
++m)A(f[m],g[m])
}return l
},clean:function(b,c,d,f){
var g,l,n,s,q,u,y,p=c===C&&ic,A=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=C;
for(g=0;
null!=(n=b[g]);
g++)if("number"==typeof n&&(n+=""),n){
if("string"==
typeof n)if(qd.test(n)){
p=p||v(c);
u=c.createElement("div");
p.appendChild(u);
n=n.replace(fc,"<$1></$2>");
l=(gc.exec(n)||["",""])[1].toLowerCase();
s=T[l]||T._default;
q=s[0];
for(u.innerHTML=s[1]+n+s[2];
q--;
)u=u.lastChild;
if(!e.support.tbody){
q=pd.test(n);
s="table"===l&&!q?u.firstChild&&u.firstChild.childNodes:"<table>"===s[1]&&!q?u.childNodes:[];
for(l=s.length-1;
0<=l;
--l)e.nodeName(s[l],"tbody")&&!s[l].childNodes.length&&s[l].parentNode.removeChild(s[l])
}!e.support.leadingWhitespace&&sb.test(n)&&u.insertBefore(c.createTextNode(sb.exec(n)[0]),
u.firstChild);
n=u.childNodes;
u.parentNode.removeChild(u)
}else n=c.createTextNode(n);
n.nodeType?A.push(n):e.merge(A,n)
}u&&(n=u=p=null);
if(!e.support.appendChecked)for(g=0;
null!=(n=A[g]);
g++)e.nodeName(n,"input")?m(n):"undefined"!=typeof n.getElementsByTagName&&e.grep(n.getElementsByTagName("input"),m);
if(d){
b=function(b){
if(!b.type||td.test(b.type))return f?f.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(g=0;
null!=(n=A[g]);
g++)if(!e.nodeName(n,"script")||!b(n))d.appendChild(n),
"undefined"!=typeof n.getElementsByTagName&&(y=e.grep(e.merge([],n.getElementsByTagName("script")),b),A.splice.apply(A,[g+1,0].concat(y)),g+=y.length)
}return A
},cleanData:function(b,c){
for(var d,f,g,m,l=0,s=e.expando,q=e.cache,u=e.support.deleteExpando,y=e.event.special;
null!=(g=b[l]);
l++)if(c||e.acceptData(g))if(d=(f=g[s])&&q[f]){
if(d.events)for(m in d.events)y[m]?e.event.remove(g,m):e.removeEvent(g,m,d.handle);
q[f]&&(delete q[f],u?delete g[s]:g.removeAttribute?g.removeAttribute(s):g[s]=null,e.deletedIds.push(f))
}
}
});

var Xa,ga;
e.uaMatch=function(b){
b=b.toLowerCase();
b=/(chrome)[ \/]([\w.]+)/.exec(b)||/(webkit)[ \/]([\w.]+)/.exec(b)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(b)||/(msie) ([\w.]+)/.exec(b)||0>b.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(b)||[];
return{
browser:b[1]||"",version:b[2]||"0"
}
};
Xa=e.uaMatch(Ac.userAgent);
ga={

};
Xa.browser&&(ga[Xa.browser]=!0,ga.version=Xa.version);
ga.chrome?ga.webkit=!0:ga.webkit&&(ga.safari=!0);
e.browser=ga;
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
var c=b(C);
return b
};
var P,oa,pa,vb=/alpha\([^)]*\)/i,vd=/opacity=([^)]*)/,wd=/^(top|right|bottom|left)$/,xd=/^(none|table(?!-c[ea]).+)/,jc=/^margin/,wc=RegExp("^("+Ha+")(.*)$","i"),Ba=RegExp("^("+Ha+")(?!px)[a-z%]+$","i"),yd=RegExp("^([-+])=("+Ha+")","i"),$a={

},zd={
position:"absolute",
visibility:"hidden",display:"block"
},kc={
letterSpacing:0,fontWeight:400
},ha=["Top","Right","Bottom","Left"],Ab=["Webkit","O","Moz","ms"],Ad=e.fn.toggle;
e.fn.extend({
css:function(b,d){
return e.access(this,function(b,d,f){
return f!==c?e.style(b,d,f):e.css(b,d)
},b,d,1<arguments.length)
},show:function(){
return L(this,!0)
},hide:function(){
return L(this)
},toggle:function(b,c){
var d="boolean"==typeof b;
return e.isFunction(b)&&e.isFunction(c)?Ad.apply(this,arguments):this.each(function(){
(d?b:u(this))?e(this).show():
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
},style:function(b,d,f,g){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var m,l,n,q=e.camelCase(d),u=b.style;
d=e.cssProps[q]||(e.cssProps[q]=s(u,q));
n=e.cssHooks[d]||e.cssHooks[q];
if(f===c)return n&&"get"in n&&(m=n.get(b,
!1,g))!==c?m:u[d];
l=typeof f;
"string"===l&&(m=yd.exec(f))&&(f=(m[1]+1)*m[2]+parseFloat(e.css(b,d)),l="number");
if(!(null==f||"number"===l&&isNaN(f)))if("number"===l&&!e.cssNumber[q]&&(f+="px"),!n||!("set"in n)||(f=n.set(b,f,g))!==c)try{
u[d]=f
}catch(y){

}
}
},css:function(b,d,f,g){
var m,l,n,q=e.camelCase(d);
return d=e.cssProps[q]||(e.cssProps[q]=s(b.style,q)),n=e.cssHooks[d]||e.cssHooks[q],n&&"get"in n&&(m=n.get(b,!0,g)),m===c&&(m=P(b,d)),"normal"===m&&d in kc&&(m=kc[d]),f||g!==c?(l=parseFloat(m),f||
e.isNumeric(l)?l||0:m):m
},swap:function(b,c,d){
var e,f={

};
for(e in c)f[e]=b.style[e],b.style[e]=c[e];
d=d.call(b);
for(e in c)b.style[e]=f[e];
return d
}
});
b.getComputedStyle?P=function(c,d){
var f,g,m,l,n=b.getComputedStyle(c,null),s=c.style;
return n&&(f=n[d],""===f&&!e.contains(c.ownerDocument,c)&&(f=e.style(c,d)),Ba.test(f)&&jc.test(d)&&(g=s.width,m=s.minWidth,l=s.maxWidth,s.minWidth=s.maxWidth=s.width=f,f=n.width,s.width=g,s.minWidth=m,s.maxWidth=l)),f
}:C.documentElement.currentStyle&&(P=function(b,
c){
var d,e,f=b.currentStyle&&b.currentStyle[c],g=b.style;
return null==f&&g&&g[c]&&(f=g[c]),Ba.test(f)&&!wd.test(c)&&(d=g.left,e=b.runtimeStyle&&b.runtimeStyle.left,e&&(b.runtimeStyle.left=b.currentStyle.left),g.left="fontSize"===c?"1em":f,f=g.pixelLeft+"px",g.left=d,e&&(b.runtimeStyle.left=e)),""===f?"auto":f
});
e.each(["height","width"],function(b,c){
e.cssHooks[c]={
get:function(b,d,f){
if(d)return 0===b.offsetWidth&&xd.test(P(b,"display"))?e.swap(b,zd,function(){
return K(b,c,f)
}):K(b,c,f)
},set:function(b,
d,f){
return M(b,d,f?Z(b,c,f,e.support.boxSizing&&"border-box"===e.css(b,"boxSizing")):0)
}
}
});
e.support.opacity||(e.cssHooks.opacity={
get:function(b,c){
return vd.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var d=b.style,f=b.currentStyle,g=e.isNumeric(c)?"alpha(opacity="+100*c+")":"",m=f&&f.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===e.trim(m.replace(vb,""))&&d.removeAttribute&&(d.removeAttribute("filter"),f&&!f.filter)))d.filter=
vb.test(m)?m.replace(vb,g):m+" "+g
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
var f=P(b,c);
return Ba.test(f)?e(b).position()[c]+"px":f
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
var e="string"==typeof d?d.split(" "):[d],f={

};
for(d=0;
4>d;
d++)f[b+ha[d]+c]=e[d]||e[d-2]||e[0];
return f
}
};
jc.test(b)||(e.cssHooks[b+c].set=M)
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
var f,g=[],m=function(b,c){
c=e.isFunction(c)?c():null==c?"":c;
g[g.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=e.ajaxSettings&&e.ajaxSettings.traditional);
if(e.isArray(b)||b.jquery&&!e.isPlainObject(b))e.each(b,function(){
m(this.name,this.value)
});
else for(f in b)I(f,b[f],d,m);
return g.join("&").replace(Bd,"+")
};
var ta,na,Ed=/#.*$/,Fd=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Gd=/^(?:GET|HEAD)$/,Hd=/^\/\//,mc=/\?/,Id=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Jd=/([?&])_=[^&]*/,nc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,oc=e.fn.load,ab={

},pc={

},qc=["*/"]+["*"];
try{
na=zc.href
}catch(Sd){
na=C.createElement("a"),na.href="",na=na.href
}ta=nc.exec(na.toLowerCase())||[];
e.fn.load=function(b,d,f){
if("string"!=typeof b&&oc)return oc.apply(this,arguments);
if(!this.length)return this;
var g,m,l,n=this,s=b.indexOf(" ");
return 0<=s&&(g=b.slice(s,b.length),b=b.slice(0,s)),e.isFunction(d)?(f=d,d=c):d&&"object"==typeof d&&(m="POST"),e.ajax({
url:b,type:m,dataType:"html",
data:d,complete:function(b,c){
f&&n.each(f,l||[b.responseText,c,b])
}
}).done(function(b){
l=arguments;
n.html(g?e("<div>").append(b.replace(Id,"")).find(g):b)
}),this
};
e.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
e.fn[c]=function(b){
return this.on(c,b)
}
});
e.each(["get","post"],function(b,d){
e[d]=function(b,f,g,m){
return e.isFunction(f)&&(m=m||g,g=f,f=c),e.ajax({
type:d,url:b,data:f,success:g,dataType:m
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
return c?Ca(b,e.ajaxSettings):(c=b,b=e.ajaxSettings),Ca(b,c),b
},ajaxSettings:{
url:na,isLocal:/^(?:about|app|app\-storage|.+\-extension|file|res|widget):$/.test(ta[1]),global:!0,type:"GET",contentType:"application/x-www-form-urlencoded;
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
},ajaxPrefilter:ca(ab),ajaxTransport:ca(pc),ajax:function(b,d){
function f(b,d,j,l){
var t,u,z,v,D,C=d;
if(2!==F){
F=2;
q&&clearTimeout(q);
s=c;
m=l||"";
H.readyState=0<b?4:0;
if(j){
v=p;
l=H;
var I,Q,da,Z,J=v.contents,G=v.dataTypes,ca=v.responseFields;
for(Q in ca)Q in j&&(l[ca[Q]]=j[Q]);
for(;
"*"===G[0];
)G.shift(),
I===c&&(I=v.mimeType||l.getResponseHeader("content-type"));
if(I)for(Q in J)if(J[Q]&&J[Q].test(I)){
G.unshift(Q);
break
}if(G[0]in j)da=G[0];
else{
for(Q in j){
if(!G[0]||v.converters[Q+" "+G[0]]){
da=Q;
break
}Z||(Z=Q)
}da=da||Z
}v=j=da?(da!==G[0]&&G.unshift(da),j[da]):void 0
}if(200<=b&&300>b||304===b)if(p.ifModified&&(D=H.getResponseHeader("Last-Modified"),D&&(e.lastModified[g]=D),D=H.getResponseHeader("Etag"),D&&(e.etag[g]=D)),304===b)C="notmodified",t=!0;
else{
var K;
a:{
t=p;
u=v;
var ba,C=t.dataTypes.slice();

j=C[0];
I={

};
Q=0;
t.dataFilter&&(u=t.dataFilter(u,t.dataType));
if(C[1])for(K in t.converters)I[K.toLowerCase()]=t.converters[K];
for(;
z=C[++Q];
)if("*"!==z){
if("*"!==j&&j!==z){
K=I[j+" "+z]||I["* "+z];
if(!K)for(ba in I)if(D=ba.split(" "),D[1]===z&&(K=I[j+" "+D[0]]||I["* "+D[0]])){
!0===K?K=I[ba]:!0!==I[ba]&&(z=D[0],C.splice(Q--,0,z));
break
}if(!0!==K)if(K&&t["throws"])u=K(u);
else try{
u=K(u)
}catch(N){
K={
state:"parsererror",error:K?N:"No conversion from "+j+" to "+z
};
break a
}
}j=z
}K={
state:"success",data:u
}
}t=
K;
C=t.state;
u=t.data;
z=t.error;
t=!z
}else if(z=C,!C||b)C="error",0>b&&(b=0);
H.status=b;
H.statusText=(d||C)+"";
t?L.resolveWith(A,[u,C,H]):L.rejectWith(A,[H,C,z]);
H.statusCode(M);
M=c;
y&&B.trigger("ajax"+(t?"Success":"Error"),[H,p,t?u:z]);
x.fireWith(A,[H,C]);
y&&(B.trigger("ajaxComplete",[H,p]),--e.active||e.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var g,m,l,s,q,u,y,v,p=e.ajaxSetup({

},d),A=p.context||p,B=A!==p&&(A.nodeType||A instanceof e)?e(A):e.event,L=e.Deferred(),x=e.Callbacks("once memory"),
M=p.statusCode||{

},C={

},I={

},F=0,Z="canceled",H={
readyState:0,setRequestHeader:function(b,c){
if(!F){
var d=b.toLowerCase();
b=I[d]=I[d]||b;
C[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===F?m:null
},getResponseHeader:function(b){
var d;
if(2===F){
if(!l)for(l={

};
d=Fd.exec(m);
)l[d[1].toLowerCase()]=d[2];
d=l[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return F||(p.mimeType=b),this
},abort:function(b){
return b=b||Z,s&&s.abort(b),f(0,b),this
}
};
L.promise(H);
H.success=H.done;

H.error=H.fail;
H.complete=x.add;
H.statusCode=function(b){
if(b){
var c;
if(2>F)for(c in b)M[c]=[M[c],b[c]];
else c=b[H.status],H.always(c)
}return this
};
p.url=((b||p.url)+"").replace(Ed,"").replace(Hd,ta[1]+"//");
p.dataTypes=e.trim(p.dataType||"*").toLowerCase().split(ia);
null==p.crossDomain&&(u=nc.exec(p.url.toLowerCase())||!1,p.crossDomain=u&&u.join(":")+(u[3]?"":"http:"===u[1]?80:443)!==ta.join(":")+(ta[3]?"":"http:"===ta[1]?80:443));
p.data&&p.processData&&"string"!=typeof p.data&&(p.data=e.param(p.data,
p.traditional));
qa(ab,p,d,H);
if(2===F)return H;
y=p.global;
p.type=p.type.toUpperCase();
p.hasContent=!Gd.test(p.type);
y&&0===e.active++&&e.event.trigger("ajaxStart");
if(!p.hasContent&&(p.data&&(p.url+=(mc.test(p.url)?"&":"?")+p.data,delete p.data),g=p.url,!1===p.cache)){
u=e.now();
var J=p.url.replace(Jd,"$1_="+u);
p.url=J+(J===p.url?(mc.test(p.url)?"&":"?")+"_="+u:"")
}(p.data&&p.hasContent&&!1!==p.contentType||d.contentType)&&H.setRequestHeader("Content-Type",p.contentType);
p.ifModified&&(g=g||p.url,
e.lastModified[g]&&H.setRequestHeader("If-Modified-Since",e.lastModified[g]),e.etag[g]&&H.setRequestHeader("If-None-Match",e.etag[g]));
H.setRequestHeader("Accept",p.dataTypes[0]&&p.accepts[p.dataTypes[0]]?p.accepts[p.dataTypes[0]]+("*"!==p.dataTypes[0]?", "+qc+";
 q=0.01":""):p.accepts["*"]);
for(v in p.headers)H.setRequestHeader(v,p.headers[v]);
if(!p.beforeSend||!1!==p.beforeSend.call(A,H,p)&&2!==F){
Z="abort";
for(v in{
success:1,error:1,complete:1
})H[v](p[v]);
if(s=qa(pc,p,d,H)){
H.readyState=1;
y&&B.trigger("ajaxSend",
[H,p]);
p.async&&0<p.timeout&&(q=setTimeout(function(){
H.abort("timeout")
},p.timeout));
try{
F=1,s.send(C,f)
}catch(G){
if(2>F)f(-1,G);
else throw G;

}
}else f(-1,"No Transport");
return H
}return H.abort()
},active:0,lastModified:{

},etag:{

}
});
var rc=[],Kd=/\?/,Ya=/(=)\?(?=&|$)|\?\?/,Ld=e.now();
e.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var b=rc.pop()||e.expando+"_"+Ld++;
return this[b]=!0,b
}
});
e.ajaxPrefilter("json jsonp",function(d,f,g){
var m,l,s,n=d.data,q=d.url,u=!1!==d.jsonp,p=u&&Ya.test(q),
y=u&&!p&&"string"==typeof n&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Ya.test(n);
if("jsonp"===d.dataTypes[0]||p||y)return m=d.jsonpCallback=e.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,l=b[m],p?d.url=q.replace(Ya,"$1"+m):y?d.data=n.replace(Ya,"$1"+m):u&&(d.url+=(Kd.test(q)?"&":"?")+d.jsonp+"="+m),d.converters["script json"]=function(){
return s||e.error(m+" was not called"),s[0]
},d.dataTypes[0]="json",b[m]=function(){
s=arguments
},g.always(function(){
b[m]=
l;
d[m]&&(d.jsonpCallback=f.jsonpCallback,rc.push(m));
s&&e.isFunction(l)&&l(s[0]);
s=l=c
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
send:function(f,g){
d=C.createElement("script");
d.async="async";
b.scriptCharset&&(d.charset=b.scriptCharset);
d.src=b.url;
d.onload=d.onreadystatechange=function(b,f){
if(f||!d.readyState||/loaded|complete/.test(d.readyState))d.onload=d.onreadystatechange=null,e&&d.parentNode&&e.removeChild(d),d=c,f||g(200,"success")
};
e.insertBefore(d,e.firstChild)
},abort:function(){
d&&d.onload(0,1)
}
}
}
});
var ua,wb=b.ActiveXObject?function(){
for(var b in ua)ua[b](0,
1)
}:!1,Md=0;
e.ajaxSettings.xhr=b.ActiveXObject?function(){
var c;
if(!(c=!this.isLocal&&va()))a:{
try{
c=new b.ActiveXObject("Microsoft.XMLHTTP");
break a
}catch(d){

}c=void 0
}return c
}:va;
var xb=e.ajaxSettings.xhr();
e.extend(e.support,{
ajax:!!xb,cors:!!xb&&"withCredentials"in xb
});
e.support.ajax&&e.ajaxTransport(function(d){
if(!d.crossDomain||e.support.cors){
var f;
return{
send:function(g,m){
var l,s,n=d.xhr();
d.username?n.open(d.type,d.url,d.async,d.username,d.password):n.open(d.type,d.url,d.async);
if(d.xhrFields)for(s in d.xhrFields)n[s]=
d.xhrFields[s];
d.mimeType&&n.overrideMimeType&&n.overrideMimeType(d.mimeType);
!d.crossDomain&&!g["X-Requested-With"]&&(g["X-Requested-With"]="XMLHttpRequest");
try{
for(s in g)n.setRequestHeader(s,g[s])
}catch(q){

}n.send(d.hasContent&&d.data||null);
f=function(b,g){
var s,q,u,p,y;
try{
if(f&&(g||4===n.readyState))if(f=c,l&&(n.onreadystatechange=e.noop,wb&&delete ua[l]),g)4!==n.readyState&&n.abort();
else{
s=n.status;
u=n.getAllResponseHeaders();
p={

};
(y=n.responseXML)&&y.documentElement&&(p.xml=y);
try{
p.text=
n.responseText
}catch(v){

}try{
q=n.statusText
}catch(z){
q=""
}!s&&d.isLocal&&!d.crossDomain?s=p.text?200:404:1223===s&&(s=204)
}
}catch(A){
g||m(-1,A)
}p&&m(s,q,p,u)
};
d.async?4===n.readyState?setTimeout(f,0):(l=++Md,wb&&(ua||(ua={

},e(b).unload(wb)),ua[l]=f),n.onreadystatechange=f):f()
},abort:function(){
f&&f(0,1)
}
}
}
});
var Da,Za,Nd=/^(?:toggle|show|hide)$/,Od=RegExp("^(?:([-+])=|)("+Ha+")([a-z%]*)$","i"),Pd=/queueHooks$/,Ea=[function(b,c,d){
var f,g,m,l,s,q,p=this,y=b.style,v={

},A=[],B=b.nodeType&&u(b);
d.queue||
(s=e._queueHooks(b,"fx"),null==s.unqueued&&(s.unqueued=0,q=s.empty.fire,s.empty.fire=function(){
s.unqueued||q()
}),s.unqueued++,p.always(function(){
p.always(function(){
s.unqueued--;
e.queue(b,"fx").length||s.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[y.overflow,y.overflowX,y.overflowY],"inline"===e.css(b,"display")&&"none"===e.css(b,"float")&&(!e.support.inlineBlockNeedsLayout||"inline"===ba(b.nodeName)?y.display="inline-block":y.zoom=1));
d.overflow&&(y.overflow="hidden",
e.support.shrinkWrapBlocks||p.done(function(){
y.overflow=d.overflow[0];
y.overflowX=d.overflow[1];
y.overflowY=d.overflow[2]
}));
for(f in c)g=c[f],Nd.exec(g)&&(delete c[f],g!==(B?"hide":"show")&&A.push(f));
if(g=A.length){
m=e._data(b,"fxshow")||e._data(b,"fxshow",{

});
B?e(b).show():p.done(function(){
e(b).hide()
});
p.done(function(){
var c;
e.removeData(b,"fxshow",!0);
for(c in v)e.style(b,c,v[c])
});
for(f=0;
f<g;
f++)c=A[f],l=p.createTween(c,B?m[c]:0),v[c]=m[c]||e.style(b,c),c in m||(m[c]=l.start,B&&(l.end=l.start,
l.start="width"===c||"height"===c?1:0))
}
}],wa={
"*":[function(b,c){
var d,f,g=this.createTween(b,c),m=Od.exec(c),l=g.cur(),s=+l||0,q=1,u=20;
if(m){
d=+m[2];
f=m[3]||(e.cssNumber[b]?"":"px");
if("px"!==f&&s){
s=e.css(g.elem,b,!0)||d||1;
do q=q||".5",s/=q,e.style(g.elem,b,s+f);
while(q!==(q=g.cur()/l)&&1!==q&&--u)
}g.unit=f;
g.start=s;
g.end=m[1]?s+(m[1]+1)*d:d
}return g
}]
};
e.Animation=e.extend(Cb,{
tweener:function(b,c){
e.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,f=0,g=b.length;
f<g;
f++)d=b[f],wa[d]=wa[d]||
[],wa[d].unshift(c)
},prefilter:function(b,c){
c?Ea.unshift(b):Ea.push(b)
}
});
e.Tween=R;
R.prototype={
constructor:R,init:function(b,c,d,f,g,m){
this.elem=b;
this.prop=d;
this.easing=g||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=f;
this.unit=m||(e.cssNumber[d]?"":"px")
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
e.fn[c]=function(f,g,m){
return null==f||"boolean"==typeof f||!b&&e.isFunction(f)&&e.isFunction(g)?d.apply(this,arguments):this.animate(Fa(c,!0),f,g,m)
}
});
e.fn.extend({
fadeTo:function(b,c,d,e){
return this.filter(u).css("opacity",
0).show().end().animate({
opacity:c
},b,d,e)
},animate:function(b,c,d,f){
var g=e.isEmptyObject(b),m=e.speed(c,d,f);
c=function(){
var c=Cb(this,e.extend({

},b),m);
g&&c.stop(!0)
};
return g||!1===m.queue?this.each(c):this.queue(m.queue,c)
},stop:function(b,d,f){
var g=function(b){
var c=b.stop;
delete b.stop;
c(f)
};
return"string"!=typeof b&&(f=d,d=b,b=c),d&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,d=null!=b&&b+"queueHooks",m=e.timers,j=e._data(this);
if(d)j[d]&&j[d].stop&&g(j[d]);
else for(d in j)j[d]&&
j[d].stop&&Pd.test(d)&&g(j[d]);
for(d=m.length;
d--;
)m[d].elem===this&&(null==b||m[d].queue===b)&&(m[d].anim.stop(f),c=!1,m.splice(d,1));
(c||!f)&&e.dequeue(this,b)
})
}
});
e.each({
slideDown:Fa("show"),slideUp:Fa("hide"),slideToggle:Fa("toggle"),fadeIn:{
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
e.fx=R.prototype.init;
e.fx.tick=function(){
for(var b,c=e.timers,
d=0;
d<c.length;
d++)b=c[d],!b()&&c[d]===b&&c.splice(d--,1);
c.length||e.fx.stop()
};
e.fx.timer=function(b){
b()&&e.timers.push(b)&&!Za&&(Za=setInterval(e.fx.tick,e.fx.interval))
};
e.fx.interval=13;
e.fx.stop=function(){
clearInterval(Za);
Za=null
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
var d,f,g,m,l,s,q,u={
top:0,left:0
},p=this[0],y=p&&p.ownerDocument;
if(y)return(f=y.body)===p?e.offset.bodyOffset(p):(d=y.documentElement,e.contains(d,p)?("undefined"!=typeof p.getBoundingClientRect&&(u=p.getBoundingClientRect()),g=Db(y),m=d.clientTop||f.clientTop||0,l=d.clientLeft||f.clientLeft||0,s=g.pageYOffset||d.scrollTop,q=g.pageXOffset||d.scrollLeft,{
top:u.top+s-m,left:u.left+q-l
}):u)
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
var g=e(b),m=g.offset(),l=e.css(b,"top"),s=e.css(b,"left"),q={

},u={

},p,y;
("absolute"===f||"fixed"===f)&&-1<e.inArray("auto",[l,s])?(u=g.position(),p=u.top,y=u.left):(p=parseFloat(l)||0,y=parseFloat(s)||0);
e.isFunction(c)&&(c=c.call(b,d,m));
null!=
c.top&&(q.top=c.top-m.top+p);
null!=c.left&&(q.left=c.left-m.left+y);
"using"in c?c.using.call(b,q):g.css(q)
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
e.fn[b]=function(g){
return e.access(this,function(b,g,m){
var l=Db(b);
if(m===c)return l?d in l?l[d]:l.document.documentElement[g]:b[g];
l?l.scrollTo(f?e(l).scrollLeft():m,f?m:e(l).scrollTop()):b[g]=m
},b,g,arguments.length,null)
}
});
e.each({
Height:"height",Width:"width"
},function(b,d){
e.each({
padding:"inner"+
b,content:d,"":"outer"+b
},function(f,g){
e.fn[g]=function(g,m){
var l=arguments.length&&(f||"boolean"!=typeof g),s=f||(!0===g||!0===m?"margin":"border");
return e.access(this,function(d,f,g){
var m;
return e.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(m=d.documentElement,Math.max(d.body["scroll"+b],m["scroll"+b],d.body["offset"+b],m["offset"+b],m["client"+b])):g===c?e.css(d,f,g,s):e.style(d,f,g,s)
},d,l?g:c,l,null)
}
})
});
b.jQuery=b.$=e;
"function"==typeof define&&define.amd&&define.amd.jQuery&&
define("jquery",[],function(){
return e
})
})(window);

var portraitMode=!0,mobilePortraitWidth=480,mobilePortraitHeight=640,mobileLandscapeWidth=640,mobileLandscapeHeight=480,mobileWidth=portraitMode?mobilePortraitWidth:mobileLandscapeWidth,mobileHeight=portraitMode?mobilePortraitHeight:mobileLandscapeHeight,desktopWidth=640,desktopHeight=480,w,h,multiplier,destW,destH,dynamicClickableEntityDivs={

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
ig.game.mutePressed?(ig.game.mute(!0),console.log("mute")):(ig.game.unmute(!0),console.log("unmute"))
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
g++)if(f=c[g].e,c[g].m.length&&"object"===typeof c[g].m)for(var p=0,x=c[g].m.length;
p<x;
p++)if(d=c[g].m[p],""!==b.canPlayType(d)){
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
var MarketJS={

};

(function(){
function b(b,g,l,p){
try{
var x=window.XDomainRequest?new XDomainRequest:new XMLHttpRequest,q;
switch(b){
case "single-metric-write":q=c+"/metric/write/"+d+"/"+g+"/"+l;
break;
case "single-metric-read":q=c+"/metric/read/single/"+d+"/"+g;
break;
case "multi-metric-write":q=c+"/metric/write";
break;
case "multi-metric-read":q=c+"/metric/read/multi/"+d+"?"+g;
break;
case "leaderboard-read":q=c+"/leaderboard/read/"+d+"?"+g;
break;
case "leaderboard-write":break;
default:console.log("no mode found")
}x.onerror=
function(){
console.log(x.responseText)
};
x.onload=function(){
var b=JSON.parse(x.responseText);
p?(console.log("passing to callback ..."),p(b)):console.log(b)
};
window.XDomainRequest?x.open("GET",q):x.open("GET",q,!0);
x.send()
}catch(v){
console.log(v)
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
var p="";
for(i=0;
i<c.length;
i++)p+="metric_name=",p+=c[i],i!=c.length-1&&(p+="&");
p+=l?"&rank_ascending=yes":"&rank_ascending=no";
console.log(p);
b("multi-metric-read",p,0,d)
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
}catch(p){
console.log(p)
}
}
};
MarketJS.Login={
Basic:function(b,g){
var l={

};
l.game_key=d;
l.login_method="basic";
for(var p in b)l[p]=b[p];
console.log("login payload:",l);
try{
$.post(c+"/login",l,g)
}catch(x){
console.log(x)
}
}
};
MarketJS.Leaderboard={
Write:function(b,g,l,p){
var x={

};
x.game_key=d;
x.player_key=b;
x.metric_name=g;
x.metric_value=l;
x.cumulative=p?"true":"false";
try{
$.post(c+"/write/leaderboard",x,function(b){
console.log("Response: "+b)
})
}catch(q){
console.log(q)
}
},
Read:function(c,d,l,p){
c="metric_name="+c+(d?"&rank_ascending=yes":"&rank_ascending=no");
c+="&metric_count=";
c+=l;
b("leaderboard-read",c,0,p)
}
};
MarketJS.Platform={
Read:function(){
var b=/iPhone/i.test(navigator.userAgent),c=/iPad/i.test(navigator.userAgent),d=/android/i.test(navigator.userAgent),p=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(navigator.userAgent);
return b?"iPhone":c?"iPad":d?"Android":p?"WebView":"Web"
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
var c=x[b];
return"string"===typeof c?c:"\\u"+("0000"+b.charCodeAt(0).toString(16)).slice(-4)
})+'"':'"'+b+'"'
}function d(b,f){
var g,B,m,s,u=l,L,x=f[b];
x&&"object"===typeof x&&"function"===typeof x.toJSON&&(x=x.toJSON(b));
"function"===typeof q&&(x=q.call(f,b,x));
switch(typeof x){
case "string":return c(x);
case "number":return isFinite(x)?String(x):"null";
case "boolean":case "null":return String(x);

case "object":if(!x)return"null";
l+=p;
L=[];
if("[object Array]"===Object.prototype.toString.apply(x)){
s=x.length;
for(g=0;
g<s;
g+=1)L[g]=d(g,x)||"null";
m=0===L.length?"[]":l?"[\n"+l+L.join(",\n"+l)+"\n"+u+"]":"["+L.join(",")+"]";
l=u;
return m
}if(q&&"object"===typeof q){
s=q.length;
for(g=0;
g<s;
g+=1)B=q[g],"string"===typeof B&&(m=d(B,x))&&L.push(c(B)+(l?": ":":")+m)
}else for(B in x)Object.hasOwnProperty.call(x,B)&&(m=d(B,x))&&L.push(c(B)+(l?": ":":")+m);
m=0===L.length?"{

}":l?"{
\n"+l+L.join(",\n"+l)+"\n"+
u+"
}":"{
"+L.join(",")+"
}";
l=u;
return m
}
}"function"!==typeof Date.prototype.toJSON&&(Date.prototype.toJSON=function(){
return isFinite(this.valueOf())?this.getUTCFullYear()+"-"+b(this.getUTCMonth()+1)+"-"+b(this.getUTCDate())+"T"+b(this.getUTCHours())+":"+b(this.getUTCMinutes())+":"+b(this.getUTCSeconds())+"Z":null
},String.prototype.toJSON=Number.prototype.toJSON=Boolean.prototype.toJSON=function(){
return this.valueOf()
});
var f=/[\u0000\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,
g=/[\\\"\x00-\x1f\x7f-\x9f\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,l,p,x={
"\b":"\\b","\t":"\\t","\n":"\\n","\f":"\\f","\r":"\\r",'"':'\\"',"\\":"\\\\"
},q;
"function"!==typeof JSON.stringify&&(JSON.stringify=function(b,c,f){
var g;
p=l="";
if("number"===typeof f)for(g=0;
g<f;
g+=1)p+=" ";
else"string"===typeof f&&(p=f);
if((q=c)&&"function"!==typeof c&&("object"!==typeof c||"number"!==typeof c.length))throw Error("JSON.stringify");
return d("",{
"":b
})
});

"function"!==typeof JSON.parse&&(JSON.parse=function(b,c){
function d(b,f){
var g,l,q=b[f];
if(q&&"object"===typeof q)for(g in q)Object.hasOwnProperty.call(q,g)&&(l=d(q,g),void 0!==l?q[g]=l:delete q[g]);
return c.call(b,f,q)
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
try{
"undefined"!==typeof AudioContext?c=new AudioContext:"undefined"!==typeof webkitAudioContext?c=new webkitAudioContext:d=!1
}catch(g){
d=!1
}if(!d)if("undefined"!==typeof Audio)try{
new Audio
}catch(l){
f=!0
}else f=!0;
if(d){
var p="undefined"===typeof c.createGain?c.createGainNode():c.createGain();
p.gain.value=1;
p.connect(c.destination)
}var x=function(b){
this._volume=1;
this._muted=!1;
this.usingWebAudio=d;
this.noAudio=f;
this._howls=[];
this._codecs=b;
this.iOSAutoEnable=
!0
};
x.prototype={
volume:function(b){
b=parseFloat(b);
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
d&&(p.gain.value=
b?0:this._volume);
for(var c in this._howls)if(this._howls.hasOwnProperty(c)&&!1===this._howls[c]._webAudio)for(var f=0;
f<this._howls[c]._audioNode.length;
f++)this._howls[c]._audioNode[f].muted=b
},codecs:function(b){
return this._codecs[b]
},_enableiOSAudio:function(){
var b=this;
if(!c||!b._iOSEnabled&&/iPhone|iPad|iPod/i.test(navigator.userAgent)){
b._iOSEnabled=!1;
var d=function(){
var f=c.createBuffer(1,1,22050),g=c.createBufferSource();
g.buffer=f;
g.connect(c.destination);
"undefined"===typeof g.start?
g.noteOn(0):g.start(0);
setTimeout(function(){
if(g.playbackState===g.PLAYING_STATE||g.playbackState===g.FINISHED_STATE)b._iOSEnabled=!0,b.iOSAutoEnable=!1,window.removeEventListener("touchstart",d,!1)
},0)
};
window.addEventListener("touchstart",d,!1);
return b
}
}
};
var q=null,v={

};
f||(q=new Audio,v={
mp3:!!q.canPlayType("audio/mpeg;
").replace(/^no$/,""),opus:!!q.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!q.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!q.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,
""),aac:!!q.canPlayType("audio/aac;
").replace(/^no$/,""),m4a:!!(q.canPlayType("audio/x-m4a;
")||q.canPlayType("audio/m4a;
")||q.canPlayType("audio/aac;
")).replace(/^no$/,""),mp4:!!(q.canPlayType("audio/x-mp4;
")||q.canPlayType("audio/mp4;
")||q.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!q.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,"")
});
var A=new x(v),y=function(b){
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
this._model=b.model||null;
this._onload=[b.onload||function(){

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
this._webAudio&&
this._setupAudioNode();
"undefined"!==typeof c&&A.iOSAutoEnable&&A._enableiOSAudio();
A._howls.push(this);
this.load()
};
y.prototype={
load:function(){
var d=this,g=null;
if(!f){
for(var l=0;
l<d._urls.length;
l++){
var q,p;
if(d._format)q=d._format;
else if(p=d._urls[l].toLowerCase().split("?")[0],q=(q=p.match(/.+\.([^?]+)(\?|$)/))&&2<=q.length?q:p.match(/data\:audio\/([^?]+);
/))q=q[1];
else{
d.on("loaderror");
return
}if(v[q]){
g=d._urls[l];
break
}
}if(g){
d._src=g;
if(d._webAudio){
var y=g;
if(y in b)d._duration=b[y].duration,
B(d);
else{
var K=new XMLHttpRequest;
K.open("GET",y,!0);
K.responseType="arraybuffer";
K.onload=function(){
c.decodeAudioData(K.response,function(c){
c&&(b[y]=c,B(d,c))
},function(){
d.on("loaderror")
})
};
K.onerror=function(){
d._webAudio&&(d._buffer=!0,d._webAudio=!1,d._audioNode=[],delete d._gainNode,d.load())
};
try{
K.send()
}catch(ba){
K.onerror()
}
}
}else{
var I=new Audio;
I.addEventListener("error",function(){
I.error&&4===I.error.code&&(x.noAudio=!0);
d.on("loaderror",{
type:I.error?I.error.code:0
})
},!1);
d._audioNode.push(I);

I.src=g;
I._pos=0;
I.preload="auto";
I.volume=A._muted?0:d._volume*A.volume();
b[g]=d;
var ca=function(){
d._duration=Math.ceil(10*I.duration)/10;
0===Object.getOwnPropertyNames(d._sprite).length&&(d._sprite={
_default:[0,1E3*d._duration]
});
d._loaded||(d._loaded=!0,d.on("load"));
d._autoplay&&d.play();
I.removeEventListener("canplaythrough",ca,!1)
};
I.addEventListener("canplaythrough",ca,!1);
I.load()
}return d
}
}d.on("loaderror")
},urls:function(b){
return b?(this.stop(),this._urls="string"===typeof b?[b]:b,this._loaded=
!1,this.load(),this):this._urls
},play:function(d,f){
var g=this;
"function"===typeof d&&(f=d);
if(!d||"function"===typeof d)d="_default";
if(!g._loaded)return g.on("load",function(){
g.play(d,f)
}),g;
if(!g._sprite[d])return"function"===typeof f&&f(),g;
g._inactiveNode(function(l){
l._sprite=d;
var q=0<l._pos?l._pos:g._sprite[d][0]/1E3,p=0;
g._webAudio?(p=g._sprite[d][1]/1E3-l._pos,0<l._pos&&(q=g._sprite[d][0]/1E3+q)):p=g._sprite[d][1]/1E3-(q-g._sprite[d][0]/1E3);
var y=!(!g._loop&&!g._sprite[d][2]),v="string"===
typeof f?f:Math.round(Date.now()*Math.random())+"",B;
B=setTimeout(function(){
!g._webAudio&&y&&g.stop(v).play(d,v);
g._webAudio&&!y&&(g._nodeById(v).paused=!0,g._nodeById(v)._pos=0,g._clearEndTimer(v));
!g._webAudio&&!y&&g.stop(v);
g.on("end",v)
},1E3*p);
g._onendTimer.push({
timer:B,id:v
});
if(g._webAudio){
B=g._sprite[d][0]/1E3;
var x=g._sprite[d][1]/1E3;
l.id=v;
l.paused=!1;
B=[y,B,x];
x=g._nodeById(v);
x.bufferSource=c.createBufferSource();
x.bufferSource.buffer=b[g._src];
x.bufferSource.connect(x.panner);
x.bufferSource.loop=
B[0];
B[0]&&(x.bufferSource.loopStart=B[1],x.bufferSource.loopEnd=B[1]+B[2]);
x.bufferSource.playbackRate.value=g._rate;
g._playStart=c.currentTime;
l.gain.value=g._volume;
"undefined"===typeof l.bufferSource.start?l.bufferSource.noteGrainOn(0,q,p):l.bufferSource.start(0,q,p)
}else if(4===l.readyState||!l.readyState&&navigator.isCocoonJS)l.readyState=4,l.id=v,l.currentTime=q,l.muted=A._muted||l.muted,l.volume=g._volume*A.volume(),setTimeout(function(){
l.play()
},0);
else{
g._clearEndTimer(v);
var qa=d,Ca=f,
va=function(){
g.play(qa,Ca);
l.removeEventListener("canplaythrough",va,!1)
};
l.addEventListener("canplaythrough",va,!1);
return g
}g.on("play");
"function"===typeof f&&f(v);
return g
});
return g
},pause:function(b){
var c=this;
if(!c._loaded)return c.on("play",function(){
c.pause(b)
}),c;
c._clearEndTimer(b);
var d=b?c._nodeById(b):c._activeNode();
if(d)if(d._pos=c.pos(null,b),c._webAudio){
if(!d.bufferSource||d.paused)return c;
d.paused=!0;
"undefined"===typeof d.bufferSource.stop?d.bufferSource.noteOff(0):d.bufferSource.stop(0)
}else d.pause();

c.on("pause");
return c
},stop:function(b){
var c=this;
if(!c._loaded)return c.on("play",function(){
c.stop(b)
}),c;
c._clearEndTimer(b);
var d=b?c._nodeById(b):c._activeNode();
if(d)if(d._pos=0,c._webAudio){
if(!d.bufferSource||d.paused)return c;
d.paused=!0;
"undefined"===typeof d.bufferSource.stop?d.bufferSource.noteOff(0):d.bufferSource.stop(0)
}else isNaN(d.duration)||(d.pause(),d.currentTime=0);
return c
},mute:function(b){
var c=this;
if(!c._loaded)return c.on("play",function(){
c.mute(b)
}),c;
var d=b?c._nodeById(b):
c._activeNode();
d&&(c._webAudio?d.gain.value=0:d.muted=!0);
return c
},unmute:function(b){
var c=this;
if(!c._loaded)return c.on("play",function(){
c.unmute(b)
}),c;
var d=b?c._nodeById(b):c._activeNode();
d&&(c._webAudio?d.gain.value=c._volume:d.muted=!1);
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
f&&(d._webAudio?f.gain.value=b:f.volume=b*A.volume());
return d
}return d._volume
},
loop:function(b){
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
g++)if(f._audioNode[g].paused&&
4===f._audioNode[g].readyState)return f._webAudio?f._audioNode[g]._pos:f._audioNode[g].currentTime
},pos3d:function(b,c,d,f){
var g=this;
c="undefined"===typeof c||!c?0:c;
d="undefined"===typeof d||!d?-0.5:d;
if(!g._loaded)return g.on("play",function(){
g.pos3d(b,c,d,f)
}),g;
if(0<=b||0>b){
if(g._webAudio){
var l=f?g._nodeById(f):g._activeNode();
l&&(g._pos3d=[b,c,d],l.panner.setPosition(b,c,d),l.panner.panningModel=g._model||"HRTF")
}
}else return g._pos3d;
return g
},fade:function(b,c,d,f,g){
var l=this,q=Math.abs(b-
c),p=b>c?"down":"up",q=q/0.01,y=d/q;
if(!l._loaded)return l.on("load",function(){
l.fade(b,c,d,f,g)
}),l;
l.volume(b,g);
for(var v=1;
v<=q;
v++)(function(){
var b=Math.round(1E3*(l._volume+("up"===p?0.01:-0.01)*v))/1E3;
setTimeout(function(){
l.volume(b,g);
b===c&&f&&f()
},y*v)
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
for(var c=this._audioNode[0],
d=0;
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
if(this._webAudio)f=this._setupAudioNode(),
b(f);
else{
this.load();
f=this._audioNode[this._audioNode.length-1];
var g=navigator.isCocoonJS?"canplaythrough":"loadedmetadata",l=function(){
f.removeEventListener(g,l,!1);
b(f)
};
f.addEventListener(g,l,!1)
}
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
for(var c=
0,d=0;
d<this._onendTimer.length;
d++)if(this._onendTimer[d].id===b){
c=d;
break
}if(b=this._onendTimer[c])clearTimeout(b.timer),this._onendTimer.splice(c,1)
},_setupAudioNode:function(){
var b=this._audioNode,d=this._audioNode.length;
b[d]="undefined"===typeof c.createGain?c.createGainNode():c.createGain();
b[d].gain.value=this._volume;
b[d].paused=!0;
b[d]._pos=0;
b[d].readyState=4;
b[d].connect(p);
b[d].panner=c.createPanner();
b[d].panner.panningModel=this._model||"equalpower";
b[d].panner.setPosition(this._pos3d[0],
this._pos3d[1],this._pos3d[2]);
b[d].panner.connect(b[d]);
return b[d]
},on:function(b,c){
var d=this["_on"+b];
if("function"===typeof c)d.push(c);
else for(var f=0;
f<d.length;
f++)c?d[f].call(this,c):d[f].call(this);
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
d++)c[d].paused||this.stop(c[d].id),this._webAudio?c[d].disconnect(0):c[d].src=
"";
for(d=0;
d<this._onendTimer.length;
d++)clearTimeout(this._onendTimer[d].timer);
c=A._howls.indexOf(this);
null!==c&&0<=c&&A._howls.splice(c,1);
delete b[this._src]
}
};
if(d)var B=function(b,c){
b._duration=c?c.duration:b._duration;
0===Object.getOwnPropertyNames(b._sprite).length&&(b._sprite={
_default:[0,1E3*b._duration]
});
b._loaded||(b._loaded=!0,b.on("load"));
b._autoplay&&b.play()
};
"function"===typeof define&&define.amd&&define(function(){
return{
Howler:A,Howl:y
}
});
"undefined"!==typeof exports&&(exports.Howler=
A,exports.Howl=y);
"undefined"!==typeof window&&(window.Howler=A,window.Howl=y)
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
var l=f++;
g[l]=!0;
var p=function(){
g[l]&&(b.requestAnimationFrame(p,d),c())
};
b.requestAnimationFrame(p,d);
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
var l=!1,p=/xyz/.test(function(){
xyz
})?
/\bparent\b/:/.*/;
b.ig.Class=function(){

};
var x=function(b){
var c=this.prototype,d={

},f;
for(f in b)"function"==typeof b[f]&&"function"==typeof c[f]&&p.test(b[f])?(d[f]=c[f],c[f]=function(b,c){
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
}for(var c in this)"object"==typeof this[c]&&
(this[c]=ig.copy(this[c]));
this.init&&this.init.apply(this,arguments)
}return this
}var f=this.prototype;
l=!0;
var g=new this;
l=!1;
for(var B in c)g[B]="function"==typeof c[B]&&"function"==typeof f[B]&&p.test(c[B])?function(b,c){
return function(){
var d=this.parent;
this.parent=f[b];
var g=c.apply(this,arguments);
this.parent=d;
return g
}
}(B,c[B]):c[B];
d.prototype=g;
d.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=x;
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
for(var l=g.getContext("2d"),p=l.getImageData(0,0,c,d),x=0;
x<d;
x++)for(var q=0;
q<c;
q++){
var v=4*(Math.floor(x/b)*this.width+Math.floor(q/b)),A=4*(x*c+q);
p.data[A]=f.data[v];
p.data[A+1]=f.data[v+1];
p.data[A+2]=f.data[v+2];
p.data[A+3]=f.data[v+3]
}l.putImageData(p,0,0);
this.data=
g
},draw:function(b,c,d,f,g,l){
if(this.loaded){
var p=ig.system.scale;
g=(g?g:this.width)*p;
l=(l?l:this.height)*p;
ig.system.context.drawImage(this.data,d?d*p:0,f?f*p:0,g,l,ig.system.getDrawPos(b),ig.system.getDrawPos(c),g,l);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,f,g,l,p){
g=g?g:f;
if(this.loaded&&!(f>this.width||g>this.height)){
var x=ig.system.scale,q=Math.floor(f*x),v=Math.floor(g*x),A=l?-1:1,y=p?-1:1;
if(l||p)ig.system.context.save(),ig.system.context.scale(A,y);
ig.system.context.drawImage(this.data,
Math.floor(d*f)%this.width*x,Math.floor(d*f/this.width)*g*x,q,v,ig.system.getDrawPos(b)*A-(l?q:0),ig.system.getDrawPos(c)*y-(p?v:0),q,v);
(l||p)&&ig.system.context.restore();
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
d&&(l.addEventListener("canplaythrough",function x(c){
l.removeEventListener("canplaythrough",x,!1);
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
ig.main=function(b,c,d,f,g,l,p){
ig.system=new ig.System(b,d,f,g,l||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
(new (p||ig.Loader)(c,ig.resources)).load()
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
},trace:function(b,c,g,l,p,x){
var q={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},v=Math.ceil(Math.max(Math.abs(g),Math.abs(l))/this.tilesize);
if(1<v)for(var A=g/v,y=l/v,B=0;
B<v&&(A||y)&&!(this._traceStep(q,
b,c,A,y,p,x,g,l,B),b=q.pos.x,c=q.pos.y,q.collision.x&&(g=A=0),q.collision.y&&(l=y=0),q.collision.slope);
B++);
else this._traceStep(q,b,c,g,l,p,x,g,l,0);
return q
},_traceStep:function(b,c,g,l,p,x,q,v,A,y){
b.pos.x+=l;
b.pos.y+=p;
var B=0;
if(l){
var m=0<l?x:0,s=0>l?this.tilesize:0,B=Math.max(Math.floor(g/this.tilesize),0),u=Math.min(Math.ceil((g+q)/this.tilesize),this.height);
l=Math.floor((b.pos.x+m)/this.tilesize);
var L=Math.floor((c+m)/this.tilesize);
if(0<y||l==L||0>L||L>=this.width)L=-1;
if(0<=l&&l<this.width)for(var M=
B;
M<u&&!(-1!=L&&(B=this.data[M][L],1<B&&B<=this.lastSlope&&this._checkTileDef(b,B,c,g,v,A,x,q,L,M)));
M++)if(B=this.data[M][l],1==B||B>this.lastSlope||1<B&&this._checkTileDef(b,B,c,g,v,A,x,q,l,M)){
if(1<B&&B<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=B;
c=b.pos.x=l*this.tilesize-m+s;
v=0;
break
}
}if(p){
m=0<p?q:0;
p=0>p?this.tilesize:0;
B=Math.max(Math.floor(b.pos.x/this.tilesize),0);
s=Math.min(Math.ceil((b.pos.x+x)/this.tilesize),this.width);
M=Math.floor((b.pos.y+m)/this.tilesize);

u=Math.floor((g+m)/this.tilesize);
if(0<y||M==u||0>u||u>=this.height)u=-1;
if(0<=M&&M<this.height)for(l=B;
l<s&&!(-1!=u&&(B=this.data[u][l],1<B&&B<=this.lastSlope&&this._checkTileDef(b,B,c,g,v,A,x,q,l,u)));
l++)if(B=this.data[M][l],1==B||B>this.lastSlope||1<B&&this._checkTileDef(b,B,c,g,v,A,x,q,l,M)){
if(1<B&&B<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=B;
b.pos.y=M*this.tilesize-m+p;
break
}
}
},_checkTileDef:function(b,c,g,l,p,x,q,v,A,y){
var B=this.tiledef[c];
if(!B)return!1;
c=(B[2]-
B[0])*this.tilesize;
var m=(B[3]-B[1])*this.tilesize,s=B[4];
q=g+p+(0>m?q:0)-(A+B[0])*this.tilesize;
v=l+x+(0<c?v:0)-(y+B[1])*this.tilesize;
if(0<c*v-m*q){
if(0>p*-m+x*c)return s;
A=Math.sqrt(c*c+m*m);
y=m/A;
A=-c/A;
var u=q*y+v*A,B=y*u,u=A*u;
if(B*B+u*u>=p*p+x*x)return s||0.5>c*(v-x)-m*(q-p);
b.pos.x=g+p-B;
b.pos.y=l+x-u;
b.collision.slope={
x:c,y:m,nx:y,ny:A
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
var g=d/this.tilesize/ig.system.scale+1,l=f/this.tilesize/ig.system.scale+1,p=b*this.chunkSize/ig.system.scale%this.tilesize,x=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var q=ig.$new("canvas");
q.width=d;
q.height=f;
d=ig.system.context;
ig.system.context=q.getContext("2d");
for(f=0;
f<g;
f++)for(var v=0;
v<l;
v++)if(f+b<this.width&&v+c<this.height){
var A=this.data[v+c][f+b];

A&&this.tiles.drawTile(f*this.tilesize-p,v*this.tilesize-x,A-1,this.tilesize)
}ig.system.context=d;
return q
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
this.repeat&&(b%=this.width*this.tilesize*ig.system.scale,c%=this.height*this.tilesize*ig.system.scale);
var d=Math.max(Math.floor(b/
this.chunkSize),0),f=Math.max(Math.floor(c/this.chunkSize),0),g=Math.ceil((b+ig.system.realWidth)/this.chunkSize),l=Math.ceil((c+ig.system.realHeight)/this.chunkSize),p=this.preRenderedChunks[0].length,x=this.preRenderedChunks.length;
this.repeat||(g=Math.min(g,p),l=Math.min(l,x));
for(var q=0;
f<l;
f++){
for(var v=0,A=d;
A<g;
A++){
var y=this.preRenderedChunks[f%x][A%p],B=-b+A*this.chunkSize-v,m=-c+f*this.chunkSize-q;
ig.system.context.drawImage(y,B,m);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle=
"#f0f",ig.system.context.strokeRect(B,m,this.chunkSize,this.chunkSize));
this.repeat&&y.width<this.chunkSize&&B+y.width<ig.system.realWidth&&(v=this.chunkSize-y.width,g++)
}this.repeat&&y.height<this.chunkSize&&m+y.height<ig.system.realHeight&&(q=this.chunkSize-y.height,l++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),f=(this.scroll.y/this.tilesize).toInt(),g=this.scroll.x%this.tilesize,l=this.scroll.y%this.tilesize,p=-g-this.tilesize,g=ig.system.width+this.tilesize-
g,x=ig.system.height+this.tilesize-l,q=-1,l=-l-this.tilesize;
l<x;
q++,l+=this.tilesize){
var v=q+f;
if(v>=this.height||0>v){
if(!this.repeat)continue;
v=0<v?v%this.height:(v+1)%this.height+this.height-1
}for(var A=-1,y=p;
y<g;
A++,y+=this.tilesize){
b=A+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=0<b?b%this.width:(b+1)%this.width+this.width-1
}if(b=this.data[v][b])(c=this.anims[b-1])?c.draw(y,l):this.tiles.drawTile(y,l,b-1,this.tilesize)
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

},g=Math.floor(d.pos.y/this.cellSize),l=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,p=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,x=Math.floor(d.pos.x/this.cellSize);
x<l;
x++)for(var q=g;
q<p;
q++)if(b[x])if(b[x][q]){
for(var v=b[x][q],A=0;
A<v.length;
A++)d.touches(v[A])&&!f[v[A].id]&&(f[v[A].id]=!0,ig.Entity.checkPair(d,v[A]));
v.push(d)
}else b[x][q]=[d];
else b[x]={

},b[x][q]=[d]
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
ig.Entity._debugShowBoxes&&(ig.system.context.strokeStyle=this.colors.boxes,ig.system.context.lineWidth=1,ig.system.context.strokeRect(ig.system.getDrawPos(this.pos.x-ig.game.screen.x)-0.5,ig.system.getDrawPos(this.pos.y-ig.game.screen.y)-0.5,this.size.x*ig.system.scale,this.size.y*ig.system.scale));

if(ig.Entity._debugShowVelocities){
var b=this.pos.x+this.size.x/2,c=this.pos.y+this.size.y/2;
this._debugDrawLine(this.colors.velocities,b,c,b+this.vel.x,c+this.vel.y)
}if(ig.Entity._debugShowNames&&(this.name&&(ig.system.context.fillStyle=this.colors.names,ig.system.context.fillText(this.name,ig.system.getDrawPos(this.pos.x-ig.game.screen.x),ig.system.getDrawPos(this.pos.y-ig.game.screen.y))),"object"==typeof this.target))for(var d in this.target)(b=ig.game.getEntityByName(this.target[d]))&&this._debugDrawLine(this.colors.names,
this.pos.x+this.size.x/2,this.pos.y+this.size.y/2,b.pos.x+b.size.x/2,b.pos.y+b.size.y/2)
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
ig.Entity._debugEnableChecks=
!0;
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
name:"Show Velocities",object:ig.Entity,
property:"_debugShowVelocities"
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
l=g.getContext("2d"),p=c.tiles.width*f,x=c.tiles.height*f,q=p/c.tilesize;
l.drawImage(c.tiles.data,0,0,p,x,0,0,q,x/c.tilesize);
l=ig.$new("canvas");
l.width=c.width*f;
l.height=c.height*f;
var v=l.getContext("2d");
ig.game.clearColor&&(v.fillStyle=ig.game.clearColor,v.fillRect(0,0,p,x));
for(x=p=0;
x<c.width;
x++)for(var A=0;
A<c.height;
A++)(p=c.data[A][x])&&v.drawImage(g,Math.floor((p-1)*f%q),Math.floor((p-1)*f/q)*f,f,f,x*f,A*f,f,f);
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
g.appendChild(l);
g.appendChild(q);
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
splashDesktop:new ig.Image("media/graphics/splash/desktop/cover.jpg"),splashMobile:new ig.Image("media/graphics/splash/mobile/cover.jpg"),loadingTitle:new ig.Image("media/graphics/main-menu/shark attack title.png"),loadingGauge:new ig.Image("media/graphics/splash/loading-gauge.png"),loadingBar:new ig.Image("media/graphics/splash/loading-bar.png"),loadingBubble:new ig.Image("media/graphics/sprites/UI/top-box-bubble.png"),
loadingText:new ig.Image("media/graphics/splash/loading-text.png"),loadingTurtle:new ig.Image("media/graphics/splash/loading-turtle.png"),init:function(b,c){
this.parent(b,c);
ig.ua.mobile&&_SETTINGS.Ad.Mobile.Preroll.Enabled&&MobileAdInGamePreroll.Initialize()
},end:function(){
this.parent();
var b=0<=document.URL.indexOf("localhost")?500:3E3;
window.setTimeout("ig.system.setGame(MyGame)",b)
},setupCustomAnimation:function(){
this.customAnim=new ig.Animation(this.customAnim,0.15,[0,1,2]);
this.customAnim.currentFrame=
0;
ig.loadingScreen=this;
ig.loadingScreen.animationTimer=window.setInterval("ig.loadingScreen.animate()",100)
},animate:function(){
this.customAnim.currentFrame<this.customAnim.sequence.length?this.customAnim.currentFrame++:this.customAnim.currentFrame=0;
this.customAnim.gotoFrame(this.customAnim.currentFrame)
},draw:function(){
this._drawStatus+=(this.status-this._drawStatus)/5;
ig.system.context.fillStyle="#000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
ig.ua.mobile?this.splashMobile.draw(0,
0):this.splashDesktop.draw(0,0);
this.loadingTitle.draw(ig.system.width/2-this.loadingTitle.width/2,ig.system.height/4-this.loadingTitle.height/4);
this.loadingGauge.draw(ig.system.width/2-this.loadingGauge.width/2,3*ig.system.height/5);
this.loadingBar.draw(ig.system.width/2-this.loadingGauge.width/2,3*ig.system.height/5,0,0,this.loadingBar.width*this.status,this.loadingBar.height);
ig.ua.mobile?this.loadingTurtle.draw(40+this.loadingBar.width*this.status-this.loadingTurtle.width/2,3*ig.system.height/
5-this.loadingTurtle.height/2):this.loadingTurtle.draw(this.loadingBar.width*this.status+this.loadingTurtle.width,3*ig.system.height/5-this.loadingTurtle.height/2);
var b=ig.system.width/2-this.loadingBubble.width/2,c=3*ig.system.height/5+3*this.loadingBubble.height/5;
this.loadingBubble.draw(b,c);
this.loadingText.draw(b+this.loadingBubble.width/2-this.loadingText.width/2,c-this.loadingText.height/2);
ig.system.context.font="18px Funny";
ig.system.context.textAlign="center";
ig.system.context.fillStyle=
"#fff700";
ig.system.context.lineWidth=3;
ig.system.context.strokeStyle="#683605";
ig.system.context.fillText(Math.floor(100*this.status),b+this.loadingBubble.width/2,c+this.loadingBubble.height/1.6);
ig.system.context.strokeText(Math.floor(100*this.status),b+this.loadingBubble.width/2,c+this.loadingBubble.height/1.6)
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

},p={

},x=0,q=!1,v=!1,A=!1;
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
x=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
v=!0;
q=new ig.Timer;
for(var d in c)this.initEnd(d,c,l);
for(d in l)this.initStart(d,l,b,g),this.initDelta(d,p,b,l)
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
if(!v)return!1;
if(this.delay){
if(q.delta()<this.delay)return;
this.delay=0;
q.reset()
}if(this.paused||this.complete)return!1;
var c=(q.delta()+x)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in p)this.propUpdate(property,b,g,p,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
A&&A.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in g)this.propSet(property,g,b);
x=0;
q.reset();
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
for(property in l)this.initDelta(property,p,b,l);
x=0;
q.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
x+=q.delta()
};
this.resume=function(){
this.paused=
!1;
q.reset()
};
this.stop=function(b){
b&&(this.loop=this.complete=this.paused=!1,x+=d,this.update());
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

ig.module("plugins.pause").requires("impact.game","impact.timer").defines(function(){
ig.Game.inject({
paused:!1,pauseDelayTimer:new ig.Timer,pauseButtonDelay:0.2,updateEntities:function(){
var b,c;
for(b=0;
c=this.entities[b];
++b)!c._killed&&!this.paused?c.update():c.ignorePause&&c.update()
},togglePause:function(b){
if(this.pauseDelayTimer.delta()>this.pauseButtonDelay){
if(this.paused=null!=b?b:!this.paused)this.onPause(),1>ig.game.getEntitiesByType(EntityPause).length&&ig.game.spawnEntity(EntityPause,
0+ig.game.screen.x,0+ig.game.screen.y);
else this.onResume();
this.pauseDelayTimer.reset()
}
},onResume:function(){
if(ig.game.getEntitiesByType(EntityBrain)){
ig.game.getEntitiesByType(EntityBrain)[0].gameTimer&&ig.game.getEntitiesByType(EntityBrain)[0].gameTimer.unpause();
ig.game.getEntitiesByType(EntityShark)[0]&&(ig.game.getEntitiesByType(EntityShark)[0].boostTimer&&ig.game.getEntitiesByType(EntityShark)[0].boostTimer.unpause(),ig.game.getEntitiesByType(EntityShark)[0].airTimer&&ig.game.getEntitiesByType(EntityShark)[0].airTimer.unpause(),
ig.game.getEntitiesByType(EntityShark)[0].hungerTimer&&ig.game.getEntitiesByType(EntityShark)[0].hungerTimer.unpause());
if(ig.game.getEntitiesByType(EntityHuman))for(var b=0;
b<ig.game.getEntitiesByType(EntityHuman).length;
++b)ig.game.getEntitiesByType(EntityHuman)[b].invincibleTimer&&ig.game.getEntitiesByType(EntityHuman)[b].invincibleTimer.unpause();
if(ig.game.getEntitiesByType(EntityShip)){
for(b=0;
b<ig.game.getEntitiesByType(EntityShip).length;
++b)ig.game.getEntitiesByType(EntityShip)[b].invincibleTimer&&
ig.game.getEntitiesByType(EntityShip)[b].invincibleTimer.unpause();
for(b=0;
b<ig.game.getEntitiesByType(EntityBigShip).length;
++b)ig.game.getEntitiesByType(EntityBigShip)[b].cannonTimer&&ig.game.getEntitiesByType(EntityBigShip)[b].cannonTimer.unpause()
}
}else console.log("kill timers")
},onPause:function(){
if(ig.game.getEntitiesByType(EntityBrain)){
ig.game.getEntitiesByType(EntityBrain)[0].gameTimer&&ig.game.getEntitiesByType(EntityBrain)[0].gameTimer.pause();
ig.game.getEntitiesByType(EntityShark)[0]&&
(ig.game.getEntitiesByType(EntityShark)[0].boostTimer&&ig.game.getEntitiesByType(EntityShark)[0].boostTimer.pause(),ig.game.getEntitiesByType(EntityShark)[0].airTimer&&ig.game.getEntitiesByType(EntityShark)[0].airTimer.pause(),ig.game.getEntitiesByType(EntityShark)[0].hungerTimer&&ig.game.getEntitiesByType(EntityShark)[0].hungerTimer.pause());
if(ig.game.getEntitiesByType(EntityHuman))for(var b=0;
b<ig.game.getEntitiesByType(EntityHuman).length;
++b)ig.game.getEntitiesByType(EntityHuman)[b].invincibleTimer&&
ig.game.getEntitiesByType(EntityHuman)[b].invincibleTimer.pause();
if(ig.game.getEntitiesByType(EntityShip)){
for(b=0;
b<ig.game.getEntitiesByType(EntityShip).length;
++b)ig.game.getEntitiesByType(EntityShip)[b].invincibleTimer&&ig.game.getEntitiesByType(EntityShip)[b].invincibleTimer.pause();
for(b=0;
b<ig.game.getEntitiesByType(EntityBigShip).length;
++b)ig.game.getEntitiesByType(EntityBigShip)[b].cannonTimer&&ig.game.getEntitiesByType(EntityBigShip)[b].cannonTimer.pause()
}
}
}
});
ig.Entity.inject({
ignorePause:!1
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
var l=window.innerHeight/mobileHeight,p=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*p);
$("#"+g.id).css("top",this.pos.y*l);
$("#"+g.id).css("width",this.size.x*p);
$("#"+g.id).css("height",this.size.y*l)
}else l=w/2-destW/2,p=h/2-destH/2,console.log(l,p),$("#"+g.id).css("left",l+this.pos.x*multiplier),$("#"+g.id).css("top",p+this.pos.y*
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
var l=window.innerHeight/mobileHeight,p=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*p);
$("#"+
g.id).css("top",this.pos.y*l);
$("#"+g.id).css("width",this.size.x*p);
$("#"+g.id).css("height",this.size.y*l)
}else l=w/2-destW/2,p=h/2-destH/2,console.log(l,p),$("#"+g.id).css("left",l+this.pos.x*multiplier),$("#"+g.id).css("top",p+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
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
gravityFactor:0,logo:new ig.AnimationSheet("media/graphics/sprites/btn_more_games.png",249,79),position:{
x:null,y:null
},size:{
x:249,y:79
},zIndex:750,init:function(b,c,d){
this.parent(b,c,d);
ig.ua.mobile?(this.position.x=217,this.position.y=460):(this.position.x=376,this.position.y=293);
"undefined"==typeof wm&&(_SETTINGS.MoreGames.Enabled?(d?(console.log("settings found ... using that div layer name"),
b=d.div_layer_name):b="more-games",console.log("div_layer_name:",b),this.checkClickableLayer(b,_SETTINGS.MoreGames.Link,!0)):this.kill());
this.anims.idle=new ig.Animation(this.logo,0,[0],!0);
this.currentAnim=this.anims.idle
},tweenNow:function(){
"undefined"==typeof wm&&this.tween({
pos:{
x:this.position.x,y:this.position.y
}
},0.14,{
easing:ig.Tween.Easing.Quadratic.EaseInOut,delay:0,onComplete:function(){
ig.game.getEntitiesByType(EntityMainMenuButtonSound)[0].tweenNow()
}.bind(this)
}).start()
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==
b)return console.log("clickable layer already exists ..."),!0;
console.log("doesnt exist yet ...");
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,f){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position",
"absolute");
if(ig.ua.mobile){
var l=window.innerHeight/mobileHeight,p=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*p);
$("#"+g.id).css("top",this.pos.y*l);
$("#"+g.id).css("width",this.size.x*p);
$("#"+g.id).css("height",this.size.y*l)
}else l=document.getElementById("game").offsetLeft,p=document.getElementById("game").offsetTop,$("#"+g.id).css("left",l+this.pos.x*multiplier),$("#"+g.id).css("top",p+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",
this.size.y*multiplier);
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
ig.game.openingSound.play()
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
if(!ig.wm)if(_SETTINGS.DeveloperBranding.Splash.Enabled){
this.initTimer=new ig.Timer(0.1);
try{
ig.game.kittyopeningSound.play()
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
type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,size:{
x:3,y:3
},isClicking:!1,isHovering:!1,firstClick:!1,isReleased:!1,hoveringItem:null,objectArray:[],ignorePause:!0,zIndex:5E3,check:function(b){
this.objectArray.push(b)
},clickObject:function(b){
this.isClicking&&!this.firstClick&&"function"==typeof b.clicked&&(b.clicked(),this.firstClick=!0);
this.firstClick&&!this.isReleased&&"function"==
typeof b.clicking&&b.clicking();
this.firstClick&&this.isReleased&&"function"==typeof b.released&&(b.released(),this.firstClick=!1)
},update:function(){
if(ig.ua.mobile){
var b=window.innerHeight/mobileHeight;
this.pos.x=ig.input.mouse.x/(window.innerWidth/mobileWidth)-this.size.x/2+ig.game.screen.x;
this.pos.y=ig.input.mouse.y/b-this.size.y/2+ig.game.screen.y
}else this.pos.x=ig.input.mouse.x/multiplier-this.size.x/2+ig.game.screen.x,this.pos.y=ig.input.mouse.y/multiplier-this.size.y/2+ig.game.screen.y;

var b=null,c=-1;
for(a=this.objectArray.length-1;
-1<a;
a--)this.objectArray[a].zIndex>c&&(c=this.objectArray[a].zIndex,b=this.objectArray[a]);
null!=b?("close"==b.name&&console.log(b),null!=this.hoveringItem&&"function"==typeof this.hoveringItem.idle&&this.hoveringItem!=b&&this.hoveringItem.idle(),this.hoveringItem=b,this.clickObject(b),this.objectArray=[]):null!=this.hoveringItem&&"function"==typeof this.hoveringItem.idle&&(this.hoveringItem.idle(),this.hoveringItem=null);
this.firstClick=!1;
this.isClicking=
ig.input.pressed("click");
this.isReleased=ig.input.released("click")
}
})
});
ig.baked=!0;
ig.module("game.entities.pointer-selector").requires("game.entities.pointer").defines(function(){
EntityPointerSelector=EntityPointer.extend({
zIndex:1E3,_wmDrawBox:!0,_wmBoxColor:"rgba(0, 0, 255, 0.7)",size:{
x:3,y:3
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
var l=w/2-destW/2,p=h/2-destH/2;

w==mobileWidth?($("#"+g.id).css("left",this.pos.x),$("#"+g.id).css("top",this.pos.y)):($("#"+g.id).css("left",l+this.pos.x*multiplier),$("#"+g.id).css("top",p+this.pos.y*multiplier));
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
type:"EntityOpeningKitty",x:504,y:212
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.UI.button").requires("impact.entity").defines(function(){
EntityButton=ig.Entity.extend({
type:ig.Entity.TYPE.B,gravityFactor:0,position:{
x:0,y:0
},ignorePause:!0,isClickable:!0,playedHover:!1,init:function(b,c,d){
this.parent(b,c,d);
this.isClickable=!0
},playHighlightSound:function(){
if(!this.playedHover){
try{
ig.game.buttonSelectSound.play()
}catch(b){
console.log(b)
}this.playedHover=!0
}
},playButtonSound:function(){
if(0.5<Math.random())try{
ig.game.bubblePop3Sound.play()
}catch(b){
console.log(b)
}else try{
ig.game.bubblePop5Sound.play()
}catch(c){
console.log(c)
}
},
update:function(){
this.parent();
this.isClickable&&this.isClicking&&(ig.input.released("click")&&this.released(!0),this.checkOverlapWithPointer())
},overlap:function(){
var b=ig.game.getEntitiesByType(EntityPointer)[0],c=!0;
b.pos.x>this.pos.x+this.size.x&&(c=!1);
b.pos.x+b.size.x<this.pos.x&&(c=!1);
b.pos.y>this.pos.y+this.size.y&&(c=!1);
b.pos.y+b.size.y<this.pos.y&&(c=!1);
return c
},checkOverlapWithPointer:function(){
var b=ig.game.getEntitiesByType(EntityPointer)[0];
b.pos.x>this.pos.x+this.size.x&&this.released(!1);

b.pos.x+b.size.x<this.pos.x&&this.released(!1);
b.pos.y>this.pos.y+this.size.y&&this.released(!1);
b.pos.y+b.size.y<this.pos.y&&this.released(!1)
},released:function(){
this.isClickable=this.isClicking=!1;
ig.game.getEntitiesByType(EntityMainMenuButtonAchievements)[0]&&(ig.game.getEntitiesByType(EntityMainMenuButtonAchievements)[0].isClickable=!0);
ig.game.getEntitiesByType(EntityMainMenuButtonHighScores)[0]&&(ig.game.getEntitiesByType(EntityMainMenuButtonHighScores)[0].isClickable=!0);
ig.game.getEntitiesByType(EntityMainMenuButtonInstructions)[0]&&
(ig.game.getEntitiesByType(EntityMainMenuButtonInstructions)[0].isClickable=!0)
},clicked:function(){
this.isClickable&&(this.isClicking=!0);
this.playButtonSound()
},draw:function(){
this.isClicking?ig.system.context.drawImage(this.btnImg.data,0,0,this.btnImg.width,this.btnImg.height,this.pos.x-ig.game.screen.x-5,this.pos.y-ig.game.screen.y-5,this.btnImg.width+10,this.btnImg.height+10):ig.system.context.drawImage(this.btnImg.data,0,0,this.btnImg.width,this.btnImg.height,this.pos.x-ig.game.screen.x,this.pos.y-
ig.game.screen.y,this.btnImg.width,this.btnImg.height)
}
})
});
ig.baked=!0;

ig.module("game.entities.main-menu.instructions").requires("impact.entity","game.entities.UI.button").defines(function(){
EntityInstructions=ig.Entity.extend({
type:ig.Entity.TYPE.B,animSheetM:new ig.AnimationSheet("media/graphics/backgrounds/mobile/background-main-menu.jpg",480,640),animSheetD:new ig.AnimationSheet("media/graphics/backgrounds/desktop/background-main-menu.jpg",640,480),head:new ig.Image("media/graphics/main-menu/instructions.png"),detail:null,size:{
x:640,y:640
},gravityFactor:0,zIndex:800,
ignorePause:!0,animTimer:null,init:function(b,c,d){
this.parent(b,c,d);
ig.game.getEntitiesByType(EntityButtonMoreGames)[0]&&ig.game.hideOverlay(["layer_moregames_mainmenu"]);
ig.ua.mobile?(this.animSheet=this.animSheetM,this.detail=new ig.Image("media/graphics/main-menu/mobile/instructions content.png")):(this.animSheet=this.animSheetD,this.detail=new ig.Image("media/graphics/main-menu/desktop/instructions content.png"));
this.size.x=this.animSheet.width;
this.size.y=this.animSheet.height;
this.addAnim("idle",
1E-4,[0]);
this.currentAnim=this.anims.idle;
this.fadeOutTimer=new ig.Timer(0.25)
},kill:function(){
this.parent();
ig.game.getEntitiesByType(EntityButtonMoreGames)[0]&&ig.game.showOverlay(["layer_moregames_mainmenu"]);
this.animTimer=null;
ig.game.getEntitiesByType(EntityButtonOK)&&ig.game.getEntitiesByType(EntityButtonOK)[0].kill()
},update:function(){
this.parent();
this.animTimer&&0<this.animTimer.delta()&&(this.animTimer.pause(),1>ig.game.getEntitiesByType(EntityButtonOK).length&&ig.game.spawnEntity(EntityButtonOK,
this.pos.x,this.pos.y))
},draw:function(){
this.parent();
if(this.fadeOutTimer)0>this.fadeOutTimer.delta()?(ig.system.context.globalAlpha=-this.fadeOutTimer.delta()/0.25,ig.system.context.fillRect(0,0,ig.system.width,ig.system.height)):(this.fadeOutTimer=null,this.animTimer=new ig.Timer(1.5)),ig.system.context.globalAlpha=1;
else if(this.head.draw(this.pos.x+ig.system.width/2-ig.game.screen.x-this.head.width/2,this.pos.y+26-ig.game.screen.y),this.animTimer)if(ig.ua.mobile)this.detail.draw(this.pos.x+
ig.system.width/2-ig.game.screen.x-this.detail.width/2,this.pos.y+160-ig.game.screen.y,0,0);
else{
var b=this.animTimer.delta()/1.5;
0<b&&(b=0);
this.detail.draw(this.pos.x+ig.system.width/2-ig.game.screen.x-this.detail.width/2,this.pos.y+160-ig.game.screen.y,0,this.detail.height*b)
}
}
});
EntityButtonOK=EntityButton.extend({
size:{
x:73,y:73
},btnImg:new ig.Image("media/graphics/main-menu/ok button.png"),zIndex:801,init:function(b,c,d){
this.parent(b,c,d);
ig.ua.mobile?(this.pos.x+=202,this.pos.y+=482):(this.pos.x+=
503,this.pos.y+=333);
this.tweenNow(0,6)
},update:function(){
this.parent();
ig.input.released("click")&&this.overlap()&&(ig.game.paused?(this.playButtonSound(),ig.game.getEntitiesByType(EntityInstructions)[0]&&(ig.game.paused=!1,ig.game.getEntitiesByType(EntityInstructions)[0]&&ig.game.getEntitiesByType(EntityInstructions)[0].kill())):this.released())
},tweenNow:function(b,c){
"undefined"==typeof wm&&this.tween({
pos:{
x:this.pos.x+b,y:this.pos.y+c
}
},2,{
easing:ig.Tween.Easing.Quadratic.EaseInOut,delay:0.125,
onComplete:function(){
this.tweenNow(-1*b,-1*c)
}.bind(this)
}).start()
},released:function(){
this.parent();
this.fadeInTimer=new ig.Timer(0.25)
},draw:function(){
this.parent();
this.fadeInTimer&&(0>this.fadeInTimer.delta()?(ig.system.context.globalAlpha=0.25+this.fadeInTimer.delta(),ig.system.context.fillRect(0,0,ig.system.width,ig.system.height),ig.system.context.globalAlpha=1):(this.fadeInTimer=null,ig.system.context.globalAlpha=1,ig.system.context.fillRect(0,0,ig.system.width,ig.system.height),ig.system.context.globalAlpha=
1,ig.game.getEntitiesByType(EntityInstructions)[0]&&ig.game.getEntitiesByType(EntityInstructions)[0].kill()))
}
})
});
ig.baked=!0;

ig.module("game.entities.main-menu-button-instructions").requires("impact.entity","game.entities.UI.button","game.entities.main-menu.instructions").defines(function(){
EntityMainMenuButtonInstructions=EntityButton.extend({
size:{
x:249,y:79
},btnImg:new ig.Image("media/graphics/main-menu/instructions.png"),ignorePause:!0,init:function(b,c,d){
this.parent(b,c,d);
ig.ua.mobile?(this.position.x=217,this.position.y=190):(this.position.x=376,this.position.y=23)
},tweenNow:function(){
"undefined"==typeof wm&&this.tween({
pos:{
x:this.position.x,
y:this.position.y
}
},0.2,{
easing:ig.Tween.Easing.Quadratic.EaseInOut,delay:0,onComplete:function(){
ig.game.getEntitiesByType(EntityMainMenuButtonAchievements)[0].tweenNow()
}.bind(this)
}).start()
},released:function(){
this.parent();
this.fadeInTimer=new ig.Timer(0.5);
ig.game.getEntitiesByType(EntityMainMenuButtonAchievements)[0].isClickable=!1;
ig.game.getEntitiesByType(EntityMainMenuButtonHighScores)[0].isClickable=!1
},draw:function(){
this.parent();
this.fadeInTimer&&(0>this.fadeInTimer.delta()?(ig.system.context.globalAlpha=
0.5+this.fadeInTimer.delta(),ig.system.context.fillRect(0,0,ig.system.width,ig.system.height),ig.system.context.globalAlpha=1):(this.fadeInTimer=null,ig.system.context.globalAlpha=1,ig.system.context.fillRect(0,0,ig.system.width,ig.system.height),ig.system.context.globalAlpha=1,1>ig.game.getEntitiesByType(EntityInstructions).length&&ig.game.spawnEntity(EntityInstructions,0,0)))
}
})
});
ig.baked=!0;

ig.module("game.entities.main-menu.high-scores").requires("impact.entity","game.entities.UI.button").defines(function(){
EntityHighScores=ig.Entity.extend({
type:ig.Entity.TYPE.B,animSheetM:new ig.AnimationSheet("media/graphics/backgrounds/mobile/background-main-menu.jpg",480,640),animSheetD:new ig.AnimationSheet("media/graphics/backgrounds/desktop/background-main-menu.jpg",640,480),head:new ig.Image("media/graphics/main-menu/high scores.png"),size:{
x:640,y:640
},gravityFactor:0,zIndex:800,ignorePause:!0,
animTimer:null,showSessionHS:!1,init:function(b,c,d){
this.parent(b,c,d);
ig.game.getEntitiesByType(EntityButtonMoreGames)[0]&&ig.game.hideOverlay(["layer_moregames_mainmenu"]);
this.animSheet=ig.ua.mobile?this.animSheetM:this.animSheetD;
this.size.x=this.animSheet.width;
this.size.y=this.animSheet.height;
this.addAnim("idle",1E-4,[0]);
this.currentAnim=this.anims.idle;
this.fadeOutTimer=new ig.Timer(0.25)
},kill:function(){
this.parent();
ig.game.getEntitiesByType(EntityButtonMoreGames)[0]&&ig.game.showOverlay(["layer_moregames_mainmenu"]);

this.animTimer=null;
ig.game.getEntitiesByType(EntityButtonExit)&&ig.game.getEntitiesByType(EntityButtonExit)[0].kill()
},update:function(){
this.parent();
this.animTimer&&0<this.animTimer.delta()&&(this.animTimer.pause(),1>ig.game.getEntitiesByType(EntityButtonExit).length&&ig.game.spawnEntity(EntityButtonExit,this.pos.x,this.pos.y))
},draw:function(){
this.parent();
if(this.fadeOutTimer)0>this.fadeOutTimer.delta()?(ig.system.context.globalAlpha=-this.fadeOutTimer.delta()/0.25,ig.system.context.fillRect(0,
0,ig.system.width,ig.system.height)):(this.fadeOutTimer=null,this.animTimer=new ig.Timer(1.5)),ig.system.context.globalAlpha=1;
else{
this.head.draw(this.pos.x+ig.system.width/2-ig.game.screen.x-this.head.width/2,this.pos.y+26-ig.game.screen.y);
if(this.animTimer){
var b=14;
ig.system.context.font=b+"px helvetica";
ig.system.context.fillStyle="#fff700";
ig.system.context.lineWidth=0.2;
ig.system.context.strokeStyle="#683605";
var c=1*ig.system.width/2,d=1*ig.system.height/4*Math.abs(-1+this.animTimer.delta());

ig.ua.mobile&&(b=20,ig.system.context.font=b+"px helvetica",ig.system.context.lineWidth=0.5,c=3*ig.system.width/8,d=1*ig.system.height/4);
var f=1,g;
for(g in ig.game.playerStats)null!==g&&null!==ig.game.playerStats[g]&&(null!==ig.game.getDescription(g)&&null!==ig.game.getMetric(g))&&(ig.system.context.textAlign="right",ig.system.context.fillText(ig.game.getDescription(g),c,(4+b)*f+d),ig.system.context.strokeText(ig.game.getDescription(g),c,(4+b)*f+d),ig.system.context.textAlign="left",this.showSessionHS?
(ig.system.context.fillText(": "+ig.game.getMetric(g,ig.game.gameStats[g]),c,(4+b)*f+d),ig.system.context.strokeText(": "+ig.game.getMetric(g,ig.game.gameStats[g]),c,(4+b)*f+d)):(ig.system.context.fillText(": "+ig.game.getMetric(g,ig.game.playerStats[g]),c,(4+b)*f+d),ig.system.context.strokeText(": "+ig.game.getMetric(g,ig.game.playerStats[g]),c,(4+b)*f+d)),++f)
}ig.system.context.fillStyle="#000000"
}
}
})
});
ig.baked=!0;

ig.module("game.entities.main-menu-button-high-scores").requires("impact.entity","game.entities.UI.button","game.entities.main-menu.high-scores").defines(function(){
EntityMainMenuButtonHighScores=EntityButton.extend({
size:{
x:249,y:79
},btnImg:new ig.Image("media/graphics/main-menu/high scores.png"),init:function(b,c,d){
this.parent(b,c,d);
ig.ua.mobile?(this.position.x=217,this.position.y=370):(this.position.x=376,this.position.y=203)
},tweenNow:function(){
"undefined"==typeof wm&&this.tween({
pos:{
x:this.position.x,
y:this.position.y
}
},0.17,{
easing:ig.Tween.Easing.Quadratic.EaseInOut,delay:0,onComplete:function(){
ig.game.getEntitiesByType(EntityButtonMoreGames)[0].tweenNow()
}.bind(this)
}).start()
},released:function(){
this.parent();
this.fadeInTimer=new ig.Timer(0.5);
ig.game.getEntitiesByType(EntityMainMenuButtonAchievements)[0].isClickable=!1;
ig.game.getEntitiesByType(EntityMainMenuButtonInstructions)[0].isClickable=!1
},draw:function(){
this.parent();
this.fadeInTimer&&(0>this.fadeInTimer.delta()?(ig.system.context.globalAlpha=
0.5+this.fadeInTimer.delta(),ig.system.context.fillRect(0,0,ig.system.width,ig.system.height),ig.system.context.globalAlpha=1):(this.fadeInTimer=null,ig.system.context.globalAlpha=1,ig.system.context.fillRect(0,0,ig.system.width,ig.system.height),ig.system.context.globalAlpha=1,1>ig.game.getEntitiesByType(EntityHighScores).length&&ig.game.spawnEntity(EntityHighScores,0,0)))
}
})
});
ig.baked=!0;

ig.module("game.entities.main-menu.achievements").requires("impact.entity","game.entities.UI.button").defines(function(){
EntityAchievements=ig.Entity.extend({
type:ig.Entity.TYPE.B,animSheetM:new ig.AnimationSheet("media/graphics/backgrounds/mobile/background-main-menu.jpg",480,640),animSheetD:new ig.AnimationSheet("media/graphics/backgrounds/desktop/background-main-menu.jpg",640,480),head:new ig.Image("media/graphics/main-menu/achievements.png"),title:{
fish:new ig.Image("media/graphics/sprites/achievements/achievements-eat-fish-title.png"),
human:new ig.Image("media/graphics/sprites/achievements/achievements-eat-humans-title.png"),bird:new ig.Image("media/graphics/sprites/achievements/achievements-eat-birds-title.png"),ship:new ig.Image("media/graphics/sprites/achievements/achievements-sink-ships-title.png"),jump:new ig.Image("media/graphics/sprites/achievements/achievements-height-jump-title.png"),mass:new ig.Image("media/graphics/sprites/achievements/achievements-get-big-title.png"),breath:new ig.Image("media/graphics/sprites/achievements/achievements-hold-your-breath-title.png"),
survive:new ig.Image("media/graphics/sprites/achievements/achievements-survive-title.png"),score:new ig.Image("media/graphics/sprites/achievements/achievements-score-title.png"),net:new ig.Image("media/graphics/sprites/achievements/achievements-catch-nets-title.png"),cannon:new ig.Image("media/graphics/sprites/achievements/achievements-cannon-ball-hits-title.png"),bonus:new ig.Image("media/graphics/sprites/achievements/achievements-get-bonuses-title.png"),special:new ig.Image("media/graphics/sprites/achievements/achievements-special-title.png"),
combo:new ig.Image("media/graphics/sprites/achievements/achievements-combos-title.png")
},bubble:new ig.Image("media/graphics/sprites/achievements/bubble.png"),size:{
x:640,y:640
},gravityFactor:0,zIndex:800,ignorePause:!0,animTimer:null,init:function(b,c,d){
this.parent(b,c,d);
this.configure();
ig.game.getEntitiesByType(EntityButtonMoreGames)[0]&&ig.game.hideOverlay(["layer_moregames_mainmenu"]);
this.animSheet=ig.ua.mobile?this.animSheetM:this.animSheetD;
this.size.x=this.animSheet.width;
this.size.y=this.animSheet.height;

this.addAnim("idle",1E-4,[0]);
this.currentAnim=this.anims.idle;
this.fadeOutTimer=new ig.Timer(0.25)
},configure:function(){
this.startX=59;
this.startY=99;
this.offX=182;
this.offY=73;
this.rowNum=3;
this.colNum=5;
this.bubbleGapX=3;
this.bubbleGapY=1;
ig.ua.mobile&&(this.startX=33,this.startY=98,this.offX=163,this.offY=75,this.rowNum=2,this.colNum=7,this.bubbleGapY=this.bubbleGapX=2)
},kill:function(){
this.parent();
ig.game.getEntitiesByType(EntityButtonMoreGames)[0]&&ig.game.showOverlay(["layer_moregames_mainmenu"]);

this.animTimer=null;
ig.game.getEntitiesByType(EntityButtonExit)&&ig.game.getEntitiesByType(EntityButtonExit)[0].kill()
},update:function(){
this.parent();
this.animTimer&&0<this.animTimer.delta()&&(this.animTimer.pause(),1>ig.game.getEntitiesByType(EntityButtonExit).length&&ig.game.spawnEntity(EntityButtonExit,this.pos.x,this.pos.y))
},draw:function(){
this.parent();
if(this.fadeOutTimer)0>this.fadeOutTimer.delta()?(ig.system.context.globalAlpha=-this.fadeOutTimer.delta()/0.25,ig.system.context.fillRect(0,
0,ig.system.width,ig.system.height)):(this.fadeOutTimer=null,this.animTimer=new ig.Timer(0.5)),ig.system.context.globalAlpha=1;
else if(this.head.draw(this.pos.x+ig.system.width/2-ig.game.screen.x-this.head.width/2,this.pos.y+25-ig.game.screen.y),this.animTimer){
var b=(0.5+this.animTimer.delta())/0.5;
1<b&&(b=1);
var c=0,d;
for(d in ig.game.achievement)if(this.title[d]){
this.title[d].draw(this.pos.x-ig.game.screen.x+this.startX+Math.floor(c/3)%this.rowNum*this.offX+this.offX/2-this.title[d].width/2,this.pos.y-
ig.game.screen.y+this.startY+Math.floor(c/3/this.rowNum)*this.offY);
for(var f in ig.game.achievement[d])f.replace(/[0-9]/g,""),ig.game.achievement[d][f].unlocked?ig.game.achievement[d][f].icon.draw(this.pos.x-ig.game.screen.x+this.startX+Math.floor(c/3)%this.rowNum*this.offX+this.offX/2-3*(this.bubble.width+this.bubbleGapX)/2+c%3*(this.bubble.width+this.bubbleGapX),this.pos.y-ig.game.screen.y+this.startY+Math.floor(c/3/this.rowNum)*this.offY+(this.title[d].height+this.bubbleGapY),0,0,ig.game.achievement[d][f].icon.width*
b,ig.game.achievement[d][f].icon.height*b):this.bubble.draw(this.pos.x-ig.game.screen.x+this.startX+Math.floor(c/3)%this.rowNum*this.offX+this.offX/2-3*(this.bubble.width+this.bubbleGapX)/2+c%3*(this.bubble.width+this.bubbleGapX),this.pos.y-ig.game.screen.y+this.startY+Math.floor(c/3/this.rowNum)*this.offY+(this.title[d].height+this.bubbleGapY),0,0,this.bubble.width,this.bubble.height),++c
}
}
}
});
EntityButtonExit=EntityButton.extend({
size:{
x:73,y:73
},btnImg:new ig.Image("media/graphics/main-menu/exit button.png"),
zIndex:801,init:function(b,c,d){
this.parent(b,c,d);
ig.ua.mobile?(this.pos.x+=375,this.pos.y+=335):(this.pos.x+=551,this.pos.y+=391);
this.tweenNow(0,6)
},update:function(){
this.parent();
ig.input.released("click")&&this.overlap()&&(ig.game.paused?(this.playButtonSound(),ig.game.getEntitiesByType(EntityAchievements)[0]&&(ig.game.paused=!1,ig.game.getEntitiesByType(EntityAchievements)[0]&&ig.game.getEntitiesByType(EntityAchievements)[0].kill())):this.released())
},tweenNow:function(b,c){
"undefined"==typeof wm&&
this.tween({
pos:{
x:this.pos.x+b,y:this.pos.y+c
}
},2,{
easing:ig.Tween.Easing.Quadratic.EaseInOut,delay:0.125,onComplete:function(){
this.tweenNow(-1*b,-1*c)
}.bind(this)
}).start()
},released:function(){
this.parent();
this.fadeInTimer=new ig.Timer(0.25)
},draw:function(){
this.parent();
this.fadeInTimer&&(0>this.fadeInTimer.delta()?(ig.system.context.globalAlpha=0.25+this.fadeInTimer.delta(),ig.system.context.fillRect(0,0,ig.system.width,ig.system.height),ig.system.context.globalAlpha=1):(this.fadeInTimer=
null,ig.system.context.globalAlpha=1,ig.system.context.fillRect(0,0,ig.system.width,ig.system.height),ig.system.context.globalAlpha=1,ig.game.getEntitiesByType(EntityAchievements)[0]&&ig.game.getEntitiesByType(EntityAchievements)[0].kill(),ig.game.getEntitiesByType(EntityHighScores)[0]&&ig.game.getEntitiesByType(EntityHighScores)[0].kill()))
}
})
});
ig.baked=!0;

ig.module("game.entities.main-menu-button-achievements").requires("impact.entity","game.entities.UI.button","game.entities.main-menu.achievements").defines(function(){
EntityMainMenuButtonAchievements=EntityButton.extend({
size:{
x:249,y:79
},btnImg:new ig.Image("media/graphics/main-menu/achievements.png"),init:function(b,c,d){
this.parent(b,c,d);
ig.ua.mobile?(this.position.x=217,this.position.y=280):(this.position.x=376,this.position.y=113)
},tweenNow:function(){
"undefined"==typeof wm&&this.tween({
pos:{
x:this.position.x,
y:this.position.y
}
},0.19,{
easing:ig.Tween.Easing.Quadratic.EaseInOut,delay:0,onComplete:function(){
ig.game.getEntitiesByType(EntityMainMenuButtonHighScores)[0].tweenNow()
}.bind(this)
}).start()
},released:function(){
this.parent();
this.fadeInTimer=new ig.Timer(0.5);
ig.game.getEntitiesByType(EntityMainMenuButtonHighScores)[0].isClickable=!1;
ig.game.getEntitiesByType(EntityMainMenuButtonInstructions)[0].isClickable=!1
},draw:function(){
this.parent();
this.fadeInTimer&&(0>this.fadeInTimer.delta()?(ig.system.context.globalAlpha=
0.5+this.fadeInTimer.delta(),ig.system.context.fillRect(0,0,ig.system.width,ig.system.height),ig.system.context.globalAlpha=1):(this.fadeInTimer=null,ig.system.context.globalAlpha=1,ig.system.context.fillRect(0,0,ig.system.width,ig.system.height),ig.system.context.globalAlpha=1,1>ig.game.getEntitiesByType(EntityAchievements).length&&ig.game.spawnEntity(EntityAchievements,0,0)))
}
})
});
ig.baked=!0;

ig.module("game.entities.main-menu-button-sound").requires("impact.entity","game.entities.UI.button").defines(function(){
EntityMainMenuButtonSound=EntityButton.extend({
size:{
x:249,y:79
},btnImg:new ig.Image("media/graphics/main-menu/sound.png"),buttonImgIndex:0,init:function(b,c,d){
this.parent(b,c,d);
this.buttonImgIndex=ig.game.mutePressed&&ig.game.muted?1:0;
ig.ua.mobile?(this.position.x=217,this.position.y=550):(this.position.x=376,this.position.y=383)
},tweenNow:function(){
"undefined"==typeof wm&&
this.tween({
pos:{
x:this.position.x,y:this.position.y
}
},0.1,{
easing:ig.Tween.Easing.Quadratic.EaseInOut,delay:0,onComplete:function(){

}.bind(this)
}).start()
},released:function(b){
this.isClicking=!1;
b&&(ig.game.muted&&ig.game.mutePressed?(this.buttonImgIndex=0,ig.game.mutePressed=!1,ig.game.unmute()):(this.buttonImgIndex=1,ig.game.mutePressed=!0,ig.game.mute()))
},draw:function(){
this.isClicking?ig.system.context.drawImage(this.btnImg.data,0,this.btnImg.height/2*this.buttonImgIndex,this.btnImg.width,
this.btnImg.height/2,this.pos.x-ig.game.screen.x-5,this.pos.y-ig.game.screen.y-5,this.btnImg.width+10,this.btnImg.height/2+10):ig.system.context.drawImage(this.btnImg.data,0,this.btnImg.height/2*this.buttonImgIndex,this.btnImg.width,this.btnImg.height/2,this.pos.x-ig.game.screen.x,this.pos.y-ig.game.screen.y,this.btnImg.width,this.btnImg.height/2)
}
})
});
ig.baked=!0;

ig.module("game.entities.main-menu-shark").requires("impact.entity").defines(function(){
EntityMainMenuShark=ig.Entity.extend({
gravityFactor:0,animSheet:new ig.AnimationSheet("media/graphics/main-menu/shark main image.png",370,450),position:{
x:null,y:null
},size:{
x:370,y:450
},zIndex:750,init:function(b,c,d){
this.parent(b,c,d);
ig.ua.mobile?(this.position.x=-107,this.position.y=14):(this.position.x=-6,this.position.y=-58);
this.addAnim("idle",0.1,[0]);
this.tweenNow()
},tweenNow:function(){
"undefined"==
typeof wm&&this.tween({
pos:{
x:this.position.x,y:this.position.y
}
},1,{
easing:ig.Tween.Easing.Quadratic.EaseIn,delay:0,onComplete:function(){
ig.game.getEntitiesByType(EntityMainMenuButtonPlay)[0].tweenNow(0,-6);
this.tweenAngle((3).toRad())
}.bind(this)
}).start()
},tweenAngle:function(b){
"undefined"==typeof wm&&this.tween({
currentAnim:{
angle:this.currentAnim.angle+b
}
},1.5,{
easing:ig.Tween.Easing.Quadratic.EaseInOut,delay:3,onComplete:function(){
this.tweenAngle(-1*b)
}.bind(this)
}).start()
}
})
});

ig.baked=!0;

ig.module("game.entities.main-menu-button-play").requires("impact.entity","game.entities.UI.button").defines(function(){
EntityMainMenuButtonPlay=EntityButton.extend({
size:{
x:138,y:139
},btnImg:new ig.Image("media/graphics/main-menu/play button.png"),zIndex:753,init:function(b,c,d){
this.parent(b,c,d);
ig.ua.mobile?(this.position.x=21,this.position.y=444):(this.position.x=116,this.position.y=310);
this.pos.x=-this.size.x-ig.game.screen.x;
this.pos.y=ig.system.width-ig.game.screen.y+this.size.y;
this.fadeOutTimer=
new ig.Timer(0.5)
},tweenNow:function(b,c){
"undefined"==typeof wm&&this.tween({
pos:{
x:this.position.x+b,y:this.position.y+c
}
},2,{
easing:ig.Tween.Easing.Quadratic.EaseInOut,delay:0.125,onComplete:function(){
this.tweenNow(-1*b,-1*c)
}.bind(this)
}).start()
},released:function(){
this.parent();
this.fadeInTimer=new ig.Timer(0.5)
},draw:function(){
this.parent();
this.fadeOutTimer&&(0>this.fadeOutTimer.delta()?(ig.system.context.globalAlpha=-this.fadeOutTimer.delta()/0.5,ig.system.context.fillRect(0,0,ig.system.width,
ig.system.height),ig.system.context.globalAlpha=1):this.fadeOutTimer=null);
this.fadeInTimer&&(0>this.fadeInTimer.delta()?(ig.system.context.globalAlpha=0.5+this.fadeInTimer.delta(),ig.system.context.fillRect(0,0,ig.system.width,ig.system.height),ig.system.context.globalAlpha=1):(this.fadeInTimer=null,ig.system.context.globalAlpha=1,ig.system.context.fillRect(0,0,ig.system.width,ig.system.height),ig.system.context.globalAlpha=1,1<=ig.game.playerStats.played?ig.game.director.jumpTo(LevelInGame):1>ig.game.getEntitiesByType(EntityGuide)&&
ig.game.director.jumpTo(LevelGuide),ig.game.playerStats.played++))
}
})
});
ig.baked=!0;

ig.module("game.entities.main-menu-title").requires("impact.entity").defines(function(){
EntityMainMenuTitle=ig.Entity.extend({
gravityFactor:0,animSheet:new ig.AnimationSheet("media/graphics/main-menu/shark attack title.png",317,150),position:{
x:null,y:null
},size:{
x:317,y:150
},zIndex:751,init:function(b,c,d){
this.parent(b,c,d);
ig.ua.mobile?(this.position.x=149,this.position.y=15):(this.position.x=19,this.position.y=192);
this.addAnim("idle",0.1,[0]);
this.tweenNow()
},tweenNow:function(){
"undefined"==
typeof wm&&this.tween({
pos:{
x:this.position.x,y:this.position.y
}
},1.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn,delay:0,onComplete:function(){
ig.game.getEntitiesByType(EntityMainMenuButtonInstructions)[0].tweenNow()
}.bind(this)
}).start()
}
})
});
ig.baked=!0;

ig.module("game.levels.mainMenu-desktop").requires("impact.image","game.entities.main-menu-button-instructions","game.entities.main-menu-button-high-scores","game.entities.main-menu-button-achievements","game.entities.main-menu-button-sound","game.entities.button-more-games","game.entities.main-menu-shark","game.entities.main-menu-button-play","game.entities.main-menu-title","game.entities.pointer").defines(function(){
LevelMainMenuDesktop={
entities:[{
type:"EntityMainMenuButtonInstructions",x:384,
y:28
},{
type:"EntityMainMenuButtonHighScores",x:384,y:208
},{
type:"EntityMainMenuButtonAchievements",x:384,y:118
},{
type:"EntityMainMenuButtonSound",x:384,y:388
},{
type:"EntityButtonMoreGames",x:384,y:298,settings:{
div_layer_name:"layer_moregames_mainmenu"
}
},{
type:"EntityMainMenuShark",x:-370,y:-450
},{
type:"EntityMainMenuButtonPlay",x:124,y:312
},{
type:"EntityMainMenuTitle",x:640,y:-150
},{
type:"EntityPointer",x:-50,y:-50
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

LevelMainMenuDesktopResources=[new ig.Image("media/graphics/backgrounds/desktop/background.jpg")]
});
ig.baked=!0;

ig.module("game.levels.mainMenu-mobile").requires("impact.image","game.entities.main-menu-button-instructions","game.entities.main-menu-button-high-scores","game.entities.main-menu-button-achievements","game.entities.main-menu-button-sound","game.entities.button-more-games","game.entities.main-menu-shark","game.entities.main-menu-button-play","game.entities.main-menu-title","game.entities.pointer").defines(function(){
LevelMainMenuMobile={
entities:[{
type:"EntityMainMenuButtonInstructions",x:225,y:200
},
{
type:"EntityMainMenuButtonHighScores",x:225,y:380
},{
type:"EntityMainMenuButtonAchievements",x:225,y:290
},{
type:"EntityMainMenuButtonSound",x:225,y:560
},{
type:"EntityButtonMoreGames",x:225,y:470,settings:{
div_layer_name:"layer_moregames_mainmenu"
}
},{
type:"EntityMainMenuShark",x:-370,y:-450
},{
type:"EntityMainMenuButtonPlay",x:29,y:456
},{
type:"EntityMainMenuTitle",x:480,y:-150
},{
type:"EntityPointer",x:-50,y:-50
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
LevelMainMenuMobileResources=[new ig.Image("media/graphics/backgrounds/mobile/background.jpg")]
});
ig.baked=!0;

ig.module("game.entities.guide").requires("impact.entity","game.entities.UI.button").defines(function(){
EntityGuide=ig.Entity.extend({
type:ig.Entity.TYPE.B,animSheetM:new ig.AnimationSheet("media/graphics/backgrounds/mobile/background-main-menu.jpg",480,640),animSheetD:new ig.AnimationSheet("media/graphics/backgrounds/desktop/background-main-menu.jpg",640,480),head:new ig.Image("media/graphics/main-menu/are you ready.png"),detail:null,size:{
x:640,y:640
},gravityFactor:0,zIndex:800,ignorePause:!0,animTimer:null,
init:function(b,c,d){
this.parent(b,c,d);
ig.ua.mobile?(this.animSheet=this.animSheetM,this.detail=new ig.Image("media/graphics/main-menu/mobile/guide content.png")):(this.animSheet=this.animSheetD,this.detail=new ig.Image("media/graphics/main-menu/desktop/guide content.png"));
this.size.x=this.animSheet.width;
this.size.y=this.animSheet.height;
this.addAnim("idle",1E-4,[0]);
this.currentAnim=this.anims.idle;
this.fadeOutTimer=new ig.Timer(0.25)
},ready:function(){
ig.game.getEntitiesByType(EntityButtonMoreGames)&&
ig.game.hideOverlay(["layer_moregames_mainmenu"])
},kill:function(){
this.parent();
this.animTimer=null;
ig.game.getEntitiesByType(EntityButtonStart)&&ig.game.getEntitiesByType(EntityButtonStart)[0].kill()
},update:function(){
this.parent();
this.animTimer&&0<this.animTimer.delta()&&(this.animTimer.pause(),1>ig.game.getEntitiesByType(EntityButtonStart).length&&ig.game.spawnEntity(EntityButtonStart,0,0))
},draw:function(){
this.parent();
this.fadeOutTimer&&(0>this.fadeOutTimer.delta()?(ig.system.context.globalAlpha=
-this.fadeOutTimer.delta()/0.25,ig.system.context.fillRect(0,0,ig.system.width,ig.system.height),ig.system.context.globalAlpha=1):(this.fadeOutTimer=null,this.animTimer=new ig.Timer(3)));
this.animTimer&&(this.head.draw(this.pos.x+ig.system.width/2-this.head.width/2,this.pos.y+26),0>this.animTimer.delta()?ig.ua.mobile?this.detail.draw(this.pos.x+ig.system.width/2-this.detail.width/2,this.pos.y+130,0,0,this.detail.width,this.detail.height*(2.9999+this.animTimer.delta())/2.9999):this.detail.draw(this.pos.x+
ig.system.width/2-this.detail.width/2,this.pos.y+130,0,0,this.detail.width*(2.9999+this.animTimer.delta())/2.9999,this.detail.height):(this.animTimer.pause(),this.detail.draw(this.pos.x+ig.system.width/2-this.detail.width/2,this.pos.y+130,0,0,this.detail.width,this.detail.height)))
}
});
EntityButtonStart=EntityButton.extend({
size:{
x:119,y:119
},pos:{
x:0,y:0
},btnImg:new ig.Image("media/graphics/main-menu/start button.png"),zIndex:801,init:function(b,c,d){
this.parent(b,c,d);
ig.ua.mobile?(this.pos.x+=182,
this.pos.y+=482):(this.pos.x+=256,this.pos.y+=325);
this.tweenNow(0,6)
},tweenNow:function(b,c){
"undefined"==typeof wm&&this.tween({
pos:{
x:this.pos.x+b,y:this.pos.y+c
}
},2,{
easing:ig.Tween.Easing.Quadratic.EaseInOut,delay:0.125,onComplete:function(){
this.tweenNow(-1*b,-1*c)
}.bind(this)
}).start()
},clicked:function(){
this.isClickable&&(this.isClicking=!0);
this.playButtonSound()
},released:function(){
this.parent();
this.fadeInTimer=new ig.Timer(0.25)
},draw:function(){
this.parent();
this.fadeInTimer&&(0>this.fadeInTimer.delta()?
(ig.system.context.globalAlpha=0.25+this.fadeInTimer.delta(),ig.system.context.fillRect(0,0,ig.system.width,ig.system.height),ig.system.context.globalAlpha=1):(this.fadeInTimer=null,ig.system.context.globalAlpha=1,ig.system.context.fillRect(0,0,ig.system.width,ig.system.height),ig.system.context.globalAlpha=1,ig.game.director.nextLevel()))
}
})
});
ig.baked=!0;

ig.module("game.levels.guide").requires("impact.image","game.entities.guide","game.entities.pointer").defines(function(){
LevelGuide={
entities:[{
type:"EntityGuide",x:0,y:0
},{
type:"EntityPointer",x:-50,y:-50
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.foregrounds").requires("impact.entity").defines(function(){
EntityForegrounds=ig.Entity.extend({
gravityFactor:0,zIndex:102,init:function(b,c,d){
this.parent(b,c,d);
ig.game.sortEntitiesDeferred()
},update:function(){
this.parent()
},draw:function(){
this.parent()
}
});
EntityCloud=EntityForegrounds.extend({
animSheet:new ig.AnimationSheet("media/graphics/foregrounds/sky-Clouds.png",1920,323),size:{
x:1920,y:323
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.15,[0]);
this.pos.x=
0-ig.game.screen.x;
this.pos.y=0-ig.game.screen.y
}
});
EntityPlant=EntityForegrounds.extend({
animSheet:new ig.AnimationSheet("media/graphics/foregrounds/seaFloor-Plants.png",1920,219),size:{
x:1920,y:219
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.15,[0]);
this.pos.x=0-ig.game.screen.x;
this.pos.y=ig.game.collisionMap.height*ig.game.collisionMap.tilesize-this.size.y-ig.game.screen.x
}
})
});
ig.baked=!0;

ig.module("game.entities.UI.depthMeter").requires("impact.entity").defines(function(){
EntityDepthMeter=ig.Entity.extend({
size:{
x:67,y:369
},gauge:new ig.Image("media/graphics/sprites/UI/depth-meter-gauge.png"),anchor:new ig.Image("media/graphics/sprites/UI/depth-meter-anchor.png"),gravityFactor:0,zIndex:200,depth:null,gaugeOffsetTop:25,anchorPos:0,gaugeOffsetBottom:50,init:function(b,c,d){
this.parent(b,c,d);
ig.game.sortEntitiesDeferred()
},ready:function(){
this.brain=ig.game.getEntitiesByType(EntityBrain)[0];

this.shark=ig.game.getEntitiesByType(EntityShark)[0]
},update:function(){
this.parent();
this.pos.x=ig.game.screen.x+ig.system.width-this.gauge.width;
this.pos.y=ig.game.screen.y+ig.system.height-this.gauge.height;
ig.game.getEntitiesByType(EntityShark)[0]&&(this.depth=ig.game.getEntitiesByType(EntityShark)[0].pos.y+ig.game.getEntitiesByType(EntityShark)[0].size.y/2);
if(this.depth<this.brain.seaLevel){
var b=(this.gauge.height-this.gaugeOffsetBottom-this.gaugeOffsetTop)/2/this.brain.seaLevel;
this.anchorPos=
b*(this.shark.pos.y+this.shark.size.y/2-this.brain.seaLevel)
}else this.depth>=this.brain.seaLevel&&(b=(this.gauge.height-this.gaugeOffsetBottom-this.gaugeOffsetTop)/2/(ig.game.collisionMap.height*ig.game.collisionMap.tilesize-this.brain.seaLevel),this.anchorPos=b*(this.shark.pos.y+this.shark.size.y/2-this.brain.seaLevel))
},draw:function(){
this.parent();
var b=this.gaugeOffsetTop+(this.gauge.height-this.gaugeOffsetBottom-this.gaugeOffsetTop)/2;
this.anchorPos+=b+this.anchor.height/2;
b=10*Math.floor(-17*
(this.anchorPos-b-this.anchor.height/2)/120);
b>ig.game.gameStats.jump&&(ig.game.gameStats.jump=b,this.brain.checkHighScore("jump"));
this.anchorPos<=this.gaugeOffsetTop&&(this.anchorPos=this.gaugeOffsetTop);
this.anchorPos>=this.gauge.height-this.gaugeOffsetBottom&&(this.anchorPos=this.gauge.height-this.gaugeOffsetBottom);
ig.system.context.drawImage(this.gauge.data,0,0,this.gauge.width,this.gauge.height,this.pos.x-ig.game.screen.x,this.pos.y-ig.game.screen.y,this.gauge.width,this.gauge.height);
ig.system.context.drawImage(this.anchor.data,
0,0,this.anchor.width,this.anchor.height,this.pos.x-ig.game.screen.x,this.anchorPos+this.pos.y-ig.game.screen.y,this.anchor.width,this.anchor.height);
ig.system.context.font="9px Funny";
ig.system.context.textAlign="right";
ig.system.context.fillStyle="#FFFFFF";
var c=this.anchor.height/2+5;
ig.system.context.fillText(b+"m",65+this.pos.x-ig.game.screen.x,c+this.anchorPos+this.pos.y-ig.game.screen.y);
ig.system.context.lineWidth=0.5;
ig.system.context.strokeStyle="#0000FF";
ig.system.context.strokeText(b+
"m",65+this.pos.x-ig.game.screen.x,c+this.anchorPos+this.pos.y-ig.game.screen.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.UI.pause").requires("impact.entity","game.entities.UI.button","game.entities.main-menu.instructions","game.entities.main-menu.achievements").defines(function(){
EntityPause=ig.Entity.extend({
gravityFactor:0,bg:new ig.Image("media/graphics/sprites/UI/pause-bg.png"),size:{
x:387,y:342
},zIndex:106,dimBackground:!0,ignorePause:!0,init:function(b,c,d){
this.parent(b,c,d);
1>ig.game.getEntitiesByType(EntityPauseButtonContinue).length&&ig.game.spawnEntity(EntityPauseButtonContinue);

1>ig.game.getEntitiesByType(EntityPauseButtonRestart).length&&ig.game.spawnEntity(EntityPauseButtonRestart);
1>ig.game.getEntitiesByType(EntityPauseButtonAchievements).length&&ig.game.spawnEntity(EntityPauseButtonAchievements);
1>ig.game.getEntitiesByType(EntityPauseButtonInstructions).length&&ig.game.spawnEntity(EntityPauseButtonInstructions);
1>ig.game.getEntitiesByType(EntityPauseButtonExit).length&&ig.game.spawnEntity(EntityPauseButtonExit)
},update:function(){
this.parent();
if(ig.game.paused){
if(this.draw(),
ig.game.getEntitiesByType(EntityPauseButtonContinue)[0]&&(ig.game.getEntitiesByType(EntityPauseButtonContinue)[0].ignorePause=!0),ig.game.getEntitiesByType(EntityPauseButtonRestart)[0]&&(ig.game.getEntitiesByType(EntityPauseButtonRestart)[0].ignorePause=!0),ig.game.getEntitiesByType(EntityPauseButtonAchievements)[0]&&(ig.game.getEntitiesByType(EntityPauseButtonAchievements)[0].ignorePause=!0),ig.game.getEntitiesByType(EntityPauseButtonInstructions)[0]&&(ig.game.getEntitiesByType(EntityPauseButtonInstructions)[0].ignorePause=
!0),ig.game.getEntitiesByType(EntityPauseButtonExit)[0]&&(ig.game.getEntitiesByType(EntityPauseButtonExit)[0].ignorePause=!0),ig.game.getEntitiesByType(EntityInstructions)[0]||ig.game.getEntitiesByType(EntityAchievements)[0])ig.game.getEntitiesByType(EntityPauseButtonContinue)[0]&&(ig.game.getEntitiesByType(EntityPauseButtonContinue)[0].ignorePause=!1),ig.game.getEntitiesByType(EntityPauseButtonRestart)[0]&&(ig.game.getEntitiesByType(EntityPauseButtonRestart)[0].ignorePause=!1),ig.game.getEntitiesByType(EntityPauseButtonAchievements)[0]&&
(ig.game.getEntitiesByType(EntityPauseButtonAchievements)[0].ignorePause=!1),ig.game.getEntitiesByType(EntityPauseButtonInstructions)[0]&&(ig.game.getEntitiesByType(EntityPauseButtonInstructions)[0].ignorePause=!1),ig.game.getEntitiesByType(EntityPauseButtonExit)[0]&&(ig.game.getEntitiesByType(EntityPauseButtonExit)[0].ignorePause=!1)
}else this.kill()
},draw:function(){
this.parent();
ig.game.paused&&(ig.system.context.globalAlpha=0.75,ig.system.context.fillStyle="black",ig.system.context.fillRect(0,
0,ig.system.width,ig.system.height),ig.system.context.globalAlpha=1,ig.system.context.drawImage(this.bg.data,0,0,this.bg.width,this.bg.height,ig.system.width/2-this.bg.width/2,ig.system.height/2-this.bg.height/2,this.bg.width,this.bg.height),ig.game.getEntitiesByType(EntityPauseButtonContinue)&&ig.game.getEntitiesByType(EntityPauseButtonContinue)[0].draw(),ig.game.getEntitiesByType(EntityPauseButtonRestart)&&ig.game.getEntitiesByType(EntityPauseButtonRestart)[0].draw(),ig.game.getEntitiesByType(EntityPauseButtonAchievements)&&
ig.game.getEntitiesByType(EntityPauseButtonAchievements)[0].draw(),ig.game.getEntitiesByType(EntityPauseButtonInstructions)&&ig.game.getEntitiesByType(EntityPauseButtonInstructions)[0].draw(),ig.game.getEntitiesByType(EntityPauseButtonExit)&&ig.game.getEntitiesByType(EntityPauseButtonExit)[0].draw())
}
});
EntityPauseButtonContinue=EntityButton.extend({
size:{
x:214,y:40
},btnImg:new ig.Image("media/graphics/sprites/UI/pause-continue.png"),zIndex:106,buttonImgIndex:0,init:function(b,c,d){
this.parent(b,
c,d);
this.position.x=ig.system.width/2-this.btnImg.width/4;
this.position.y=ig.system.height/2-5*this.btnImg.height/2
},update:function(){
this.parent();
this.pos.x=ig.game.screen.x+this.position.x;
this.pos.y=ig.game.screen.y+this.position.y;
this.overlap()?(this.buttonImgIndex=1,this.playHighlightSound(),ig.input.released("click")&&(ig.game.pausePressed=!1,ig.game.togglePause())):(this.playedHover=!1,this.buttonImgIndex=0);
ig.game.paused||this.kill()
},draw:function(){
this.isClicking?ig.system.context.drawImage(this.btnImg.data,
this.btnImg.width/2*this.buttonImgIndex,0,this.btnImg.width/2,this.btnImg.height,this.pos.x-ig.game.screen.x-5,this.pos.y-ig.game.screen.y-5,this.btnImg.width/2+10,this.btnImg.height+10):ig.system.context.drawImage(this.btnImg.data,this.btnImg.width/2*this.buttonImgIndex,0,this.btnImg.width/2,this.btnImg.height,this.pos.x-ig.game.screen.x,this.pos.y-ig.game.screen.y,this.btnImg.width/2,this.btnImg.height)
}
});
EntityPauseButtonRestart=EntityButton.extend({
size:{
x:194,y:40
},btnImg:new ig.Image("media/graphics/sprites/UI/pause-restart.png"),
zIndex:106,buttonImgIndex:0,init:function(b,c,d){
this.parent(b,c,d);
this.position.x=ig.system.width/2-this.btnImg.width/4;
this.position.y=ig.system.height/2-2.5*this.btnImg.height/2
},update:function(){
this.parent();
this.pos.x=ig.game.screen.x+this.position.x;
this.pos.y=ig.game.screen.y+this.position.y;
this.overlap()?(this.buttonImgIndex=1,this.playHighlightSound(),ig.input.released("click")&&(ig.game.director.reloadLevel(),ig.game.playerStats.played++,ig.game.resetGameStats(),ig.game.pausePressed=
!1,ig.game.togglePause())):(this.playedHover=!1,this.buttonImgIndex=0);
ig.game.paused||this.kill()
},draw:function(){
this.isClicking?ig.system.context.drawImage(this.btnImg.data,this.btnImg.width/2*this.buttonImgIndex,0,this.btnImg.width/2,this.btnImg.height,this.pos.x-ig.game.screen.x-5,this.pos.y-ig.game.screen.y-5,this.btnImg.width/2+10,this.btnImg.height+10):ig.system.context.drawImage(this.btnImg.data,this.btnImg.width/2*this.buttonImgIndex,0,this.btnImg.width/2,this.btnImg.height,this.pos.x-
ig.game.screen.x,this.pos.y-ig.game.screen.y,this.btnImg.width/2,this.btnImg.height)
}
});
EntityPauseButtonAchievements=EntityButton.extend({
size:{
x:328,y:40
},btnImg:new ig.Image("media/graphics/sprites/UI/pause-achievements.png"),zIndex:106,buttonImgIndex:0,init:function(b,c,d){
this.parent(b,c,d);
this.position.x=ig.system.width/2-this.btnImg.width/4;
this.position.y=ig.system.height/2-0*this.btnImg.height/2
},update:function(){
this.parent();
this.pos.x=ig.game.screen.x+this.position.x;
this.pos.y=ig.game.screen.y+
this.position.y;
this.overlap()?(this.buttonImgIndex=1,this.playHighlightSound(),ig.input.released("click")&&ig.input.released("click")&&1>ig.game.getEntitiesByType(EntityAchievements).length&&ig.game.spawnEntity(EntityAchievements,0+ig.game.screen.x,0+ig.game.screen.y)):(this.playedHover=!1,this.buttonImgIndex=0);
ig.game.paused||this.kill()
},draw:function(){
this.isClicking?ig.system.context.drawImage(this.btnImg.data,this.btnImg.width/2*this.buttonImgIndex,0,this.btnImg.width/2,this.btnImg.height,
this.pos.x-ig.game.screen.x-5,this.pos.y-ig.game.screen.y-5,this.btnImg.width/2+10,this.btnImg.height+10):ig.system.context.drawImage(this.btnImg.data,this.btnImg.width/2*this.buttonImgIndex,0,this.btnImg.width/2,this.btnImg.height,this.pos.x-ig.game.screen.x,this.pos.y-ig.game.screen.y,this.btnImg.width/2,this.btnImg.height)
}
});
EntityPauseButtonInstructions=EntityButton.extend({
size:{
x:310,y:40
},btnImg:new ig.Image("media/graphics/sprites/UI/pause-instructions.png"),zIndex:106,buttonImgIndex:0,init:function(b,
c,d){
this.parent(b,c,d);
this.position.x=ig.system.width/2-this.btnImg.width/4;
this.position.y=ig.system.height/2+2.5*this.btnImg.height/2
},update:function(){
this.parent();
this.pos.x=ig.game.screen.x+this.position.x;
this.pos.y=ig.game.screen.y+this.position.y;
0<ig.game.getEntitiesByType(EntityBubbles).length&&ig.game.getEntitiesByType(EntityBubbles)[0].kill();
this.overlap()?(this.buttonImgIndex=1,this.playHighlightSound(),ig.input.released("click")&&1>ig.game.getEntitiesByType(EntityInstructions).length&&
ig.game.spawnEntity(EntityInstructions,0+ig.game.screen.x,0+ig.game.screen.y)):(this.playedHover=!1,this.buttonImgIndex=0);
ig.game.paused||this.kill()
},draw:function(){
this.isClicking?ig.system.context.drawImage(this.btnImg.data,this.btnImg.width/2*this.buttonImgIndex,0,this.btnImg.width/2,this.btnImg.height,this.pos.x-ig.game.screen.x-5,this.pos.y-ig.game.screen.y-5,this.btnImg.width/2+10,this.btnImg.height+10):ig.system.context.drawImage(this.btnImg.data,this.btnImg.width/2*this.buttonImgIndex,
0,this.btnImg.width/2,this.btnImg.height,this.pos.x-ig.game.screen.x,this.pos.y-ig.game.screen.y,this.btnImg.width/2,this.btnImg.height)
}
});
EntityPauseButtonExit=EntityButton.extend({
size:{
x:102,y:40
},btnImg:new ig.Image("media/graphics/sprites/UI/pause-exit.png"),zIndex:106,buttonImgIndex:0,init:function(b,c,d){
this.parent(b,c,d);
this.position.x=ig.system.width/2-this.btnImg.width/4;
this.position.y=ig.system.height/2+5*this.btnImg.height/2
},update:function(){
this.parent();
this.pos.x=ig.game.screen.x+
this.position.x;
this.pos.y=ig.game.screen.y+this.position.y;
this.overlap()?(this.buttonImgIndex=1,this.playHighlightSound(),ig.input.released("click")&&(ig.game.getEntitiesByType(EntityBrain)[0].updatePlayerStats(),ig.game.resetGameStats(),ig.game.pausePressed=!1,ig.game.togglePause(),ig.ua.mobile?ig.game.director.jumpTo(LevelMainMenuMobile):ig.game.director.jumpTo(LevelMainMenuDesktop),ig.game.setupAchievement())):(this.playedHover=!1,this.buttonImgIndex=0);
ig.game.paused||this.kill()
},draw:function(){
this.isClicking?
ig.system.context.drawImage(this.btnImg.data,this.btnImg.width/2*this.buttonImgIndex,0,this.btnImg.width/2,this.btnImg.height,this.pos.x-ig.game.screen.x-5,this.pos.y-ig.game.screen.y-5,this.btnImg.width/2+10,this.btnImg.height+10):ig.system.context.drawImage(this.btnImg.data,this.btnImg.width/2*this.buttonImgIndex,0,this.btnImg.width/2,this.btnImg.height,this.pos.x-ig.game.screen.x,this.pos.y-ig.game.screen.y,this.btnImg.width/2,this.btnImg.height)
}
})
});
ig.baked=!0;

ig.module("game.entities.UI.topBox").requires("impact.entity","game.entities.UI.button","game.entities.UI.pause").defines(function(){
EntityTopBox=ig.Entity.extend({
bg:new ig.Image("media/graphics/sprites/UI/top-box-bg.png"),bubbleScore:new ig.Image("media/graphics/sprites/UI/top-box-bubble-score.png"),bubble:new ig.Image("media/graphics/sprites/UI/top-box-bubble.png"),health:new ig.Image("media/graphics/sprites/UI/top-box-health.png"),healthIcon:new ig.Image("media/graphics/sprites/UI/top-box-icon-health.png"),
healthGauge:new ig.Image("media/graphics/sprites/UI/top-box-gauge-health.png"),air:new ig.Image("media/graphics/sprites/UI/top-box-air.png"),airIcon:new ig.Image("media/graphics/sprites/UI/top-box-icon-air.png"),airGauge:new ig.Image("media/graphics/sprites/UI/top-box-gauge-air.png"),hunger:new ig.Image("media/graphics/sprites/UI/top-box-hunger.png"),hungerIcon:new ig.Image("media/graphics/sprites/UI/top-box-icon-hunger.png"),hungerGauge:new ig.Image("media/graphics/sprites/UI/top-box-gauge-hunger.png"),
gaugeBG:new ig.Image("media/graphics/sprites/UI/top-box-gauge.png"),anchorBackward:new ig.Image("media/graphics/sprites/UI/top-box-anchor-backward.png"),anchorForward:new ig.Image("media/graphics/sprites/UI/top-box-anchor-forward.png"),boostBG:new ig.Image("media/graphics/sprites/UI/top-box-boost-bg.png"),boost:new ig.Image("media/graphics/sprites/UI/top-box-boost.png"),healthPos:{
x:75,y:15
},airPos:{
x:107,y:40
},hungerPos:{
x:70,y:65
},buttonPos:{
x:null,y:null
},boostPos:{
x:null,y:null
},deltaHealth:0,
healthForward:!0,deltaAir:0,airForward:!0,deltaHunger:0,hungerForward:!0,gravityFactor:0,zIndex:200,ignorePause:!0,scale:1,init:function(b,c,d){
this.parent(b,c,d);
ig.game.sortEntitiesDeferred();
ig.game.spawnEntity(EntityButtonPause);
ig.game.spawnEntity(EntityButtonMute)
},ready:function(){
this.brain=ig.game.getEntitiesByType(EntityBrain)[0];
this.shark=ig.game.getEntitiesByType(EntityShark)[0]
},update:function(){
this.parent();
this.pos.x=ig.game.screen.x;
this.pos.y=ig.game.screen.y
},draw:function(){
this.parent();

ig.system.context.drawImage(this.bg.data,0,0,this.bg.width,this.bg.height,20+this.pos.x-ig.game.screen.x,5+this.pos.y-ig.game.screen.y,this.bg.width,this.bg.height);
ig.system.context.drawImage(this.bubble.data,0,0,this.bubble.width,this.bubble.height,3+this.pos.x-ig.game.screen.x,1+this.bubbleScore.height+this.pos.y-ig.game.screen.y,this.bubble.width,this.bubble.height);
ig.system.context.drawImage(this.bubbleScore.data,0,0,this.bubbleScore.width,this.bubbleScore.height,3+this.pos.x-ig.game.screen.x,
13+this.pos.y-ig.game.screen.y,this.bubbleScore.width,this.bubbleScore.height);
ig.system.context.font="12px Funny";
ig.system.context.textAlign="center";
ig.system.context.fillStyle="#fff700";
ig.system.context.lineWidth=2;
ig.system.context.strokeStyle="#683605";
ig.system.context.fillText(ig.game.gameStats.score.floor(),3+this.pos.x-ig.game.screen.x+this.bubble.width/2,7+this.bubbleScore.height+this.pos.y-ig.game.screen.y+this.bubble.width/2);
ig.system.context.strokeText(ig.game.gameStats.score.floor(),
3+this.pos.x-ig.game.screen.x+this.bubble.width/2,7+this.bubbleScore.height+this.pos.y-ig.game.screen.y+this.bubble.width/2);
var b;
ig.ua.mobile?(b="ready",this.boostPos.x=-1.5+ig.system.width-this.boostBG.width+this.pos.x-ig.game.screen.x,this.boostPos.y=1.5+this.bg.height+this.pos.y-ig.game.screen.y):(b="click",this.boostPos.x=30+this.healthPos.x+this.health.width+this.healthIcon.width+this.gaugeBG.width+this.pos.x-ig.game.screen.x,this.boostPos.y=-5+this.healthPos.y+this.healthIcon.height/4+this.pos.y-
ig.game.screen.y);
this.shark.canBoost?(ig.system.context.drawImage(this.boost.data,0,0,this.boost.width,this.boost.height,this.boostPos.x,this.boostPos.y,this.boost.width,this.boost.height),ig.system.context.font="22px Funny",ig.system.context.textAlign="center",ig.system.context.fillStyle="#FFFFFF",ig.system.context.lineWidth=1,ig.system.context.strokeStyle="#000000",ig.system.context.fillText(b,this.boostPos.x+this.boostBG.width/2,2+this.boostPos.y+3*this.boostBG.height/4),ig.system.context.strokeText(b,
this.boostPos.x+this.boostBG.width/2,2+this.boostPos.y+3*this.boostBG.height/4)):(b=(this.shark.boostCoolDown+this.shark.boostTimer.delta())/this.shark.boostCoolDown,this.boost.draw(this.boostPos.x,this.boostPos.y,0,0,this.boost.width*b,this.boost.height),this.shark.inBoostMode&&0==this.shark.boostTimer.delta().round()%2&&(ig.system.context.font="14px Funny",ig.system.context.textAlign="center",ig.system.context.fillStyle="#FF0000",ig.system.context.lineWidth=1,ig.system.context.strokeStyle="#00FFFF",
ig.system.context.fillText("Boosting",this.boostPos.x+this.boostBG.width/2,1+this.boostPos.y+3*this.boostBG.height/4),ig.system.context.strokeText("Boosting",this.boostPos.x+this.boostBG.width/2,1+this.boostPos.y+3*this.boostBG.height/4)));
ig.system.context.drawImage(this.boostBG.data,0,0,this.boostBG.width,this.boostBG.height,this.boostPos.x,this.boostPos.y,this.boostBG.width,this.boostBG.height);
ig.system.context.drawImage(this.health.data,0,0,this.health.width,this.health.height,this.healthPos.x+
this.pos.x-ig.game.screen.x,this.healthPos.y+this.pos.y-ig.game.screen.y,this.health.width,this.health.height);
ig.system.context.drawImage(this.healthIcon.data,0,0,this.healthIcon.width,this.healthIcon.height,this.healthPos.x+this.health.width+this.pos.x-ig.game.screen.x,this.healthPos.y+this.pos.y-ig.game.screen.y,this.healthIcon.width,this.healthIcon.height);
ig.system.context.drawImage(this.gaugeBG.data,0,0,this.gaugeBG.width,this.gaugeBG.height,this.healthPos.x+this.health.width+this.healthIcon.width+
this.anchorBackward.width/4+this.pos.x-ig.game.screen.x,this.healthPos.y+this.healthIcon.height/4+this.pos.y-ig.game.screen.y,this.gaugeBG.width,this.gaugeBG.height);
this.shark.health>=this.shark.maxHealth&&(b=this.shark.maxHealth,this.shark.health=b);
0>this.shark.health&&(this.shark.health=0);
0<=this.shark.health&&this.shark.health<=this.shark.maxHealth&&(0<this.shark.health&&this.healthGauge.draw(this.healthPos.x+this.health.width+this.healthIcon.width+this.anchorBackward.width/4+this.pos.x-ig.game.screen.x,
this.healthPos.y+this.healthIcon.height/4+this.pos.y-ig.game.screen.y,0,0,this.healthGauge.width*this.shark.health/this.shark.maxHealth,this.healthGauge.height),0<this.deltaHealth?this.healthForward=!0:0>this.deltaHealth&&(this.healthForward=!1),this.healthForward?ig.system.context.drawImage(this.anchorForward.data,0,0,this.anchorForward.width,this.anchorForward.height,this.healthPos.x+this.health.width+this.healthIcon.width+this.anchorBackward.width/4+this.healthGauge.width*this.shark.health/this.shark.maxHealth-
this.anchorForward.width/1.5+this.pos.x-ig.game.screen.x,this.healthPos.y+this.healthIcon.height/4-this.anchorForward.height/4+this.pos.y-ig.game.screen.y,this.anchorForward.width,this.anchorForward.height):ig.system.context.drawImage(this.anchorBackward.data,0,0,this.anchorBackward.width,this.anchorBackward.height,this.healthPos.x+this.health.width+this.healthIcon.width+this.anchorBackward.width/4+this.healthGauge.width*this.shark.health/this.shark.maxHealth-this.anchorBackward.width/1.5+this.pos.x-
ig.game.screen.x,this.healthPos.y+this.healthIcon.height/4-this.anchorBackward.height/4+this.pos.y-ig.game.screen.y,this.anchorBackward.width,this.anchorBackward.height),ig.system.context.font="bold italic 12px Helvetica",ig.system.context.fillStyle="#000000",ig.system.context.fillText(this.shark.health.round()+"/"+this.shark.maxHealth.round(),-1+this.healthPos.x+this.health.width+this.healthIcon.width+this.gaugeBG.width/2-(this.shark.health+"/"+this.shark.maxHealth.round()).toString().length/2+this.pos.x-
ig.game.screen.x,-1+this.healthPos.y+this.healthIcon.height/4+this.pos.y-ig.game.screen.y),ig.system.context.font="bold italic 12px Helvetica",ig.system.context.fillStyle="#C70004",ig.system.context.fillText(this.shark.health.round()+"/"+this.shark.maxHealth.round(),this.healthPos.x+this.health.width+this.healthIcon.width+this.gaugeBG.width/2-(this.shark.health+"/"+this.shark.maxHealth.round()).toString().length/2+this.pos.x-ig.game.screen.x,this.healthPos.y+this.healthIcon.height/4+this.pos.y-ig.game.screen.y));

ig.system.context.drawImage(this.air.data,0,0,this.air.width,this.air.height,this.airPos.x+this.pos.x-ig.game.screen.x,this.airPos.y+this.pos.y-ig.game.screen.y,this.air.width,this.air.height);
ig.system.context.drawImage(this.airIcon.data,0,0,this.airIcon.width,this.airIcon.height,this.airPos.x+this.air.width+this.pos.x-ig.game.screen.x,this.airPos.y+this.pos.y-ig.game.screen.y,this.airIcon.width,this.airIcon.height);
ig.system.context.drawImage(this.gaugeBG.data,0,0,this.gaugeBG.width,this.gaugeBG.height,
this.airPos.x+this.air.width+this.airIcon.width+this.anchorBackward.width/4+this.pos.x-ig.game.screen.x,this.airPos.y+this.airIcon.height/4+this.pos.y-ig.game.screen.y,this.gaugeBG.width,this.gaugeBG.height);
this.shark.air>=this.shark.maxAir&&(b=this.shark.maxAir,this.shark.air=b);
0>this.shark.air&&(this.shark.air=0);
0<=this.shark.air&&(0<this.shark.air&&this.airGauge.draw(this.airPos.x+this.air.width+this.airIcon.width+this.anchorBackward.width/4+this.pos.x-ig.game.screen.x,this.airPos.y+this.airIcon.height/
4+this.pos.y-ig.game.screen.y,0,0,this.airGauge.width*this.shark.air/this.shark.maxAir,this.airGauge.height),0<this.deltaAir?this.airForward=!0:0>this.deltaAir&&(this.airForward=!1),this.airForward?ig.system.context.drawImage(this.anchorForward.data,0,0,this.anchorForward.width,this.anchorForward.height,this.airPos.x+this.air.width+this.airIcon.width+this.anchorBackward.width/4+this.airGauge.width*this.shark.air/this.shark.maxAir-this.anchorForward.width/1.5+this.pos.x-ig.game.screen.x,this.airPos.y+
this.airIcon.height/4-this.anchorForward.height/4+this.pos.y-ig.game.screen.y,this.anchorForward.width,this.anchorForward.height):ig.system.context.drawImage(this.anchorBackward.data,0,0,this.anchorBackward.width,this.anchorBackward.height,this.airPos.x+this.air.width+this.airIcon.width+this.anchorBackward.width/4+this.airGauge.width*this.shark.air/this.shark.maxAir-this.anchorBackward.width/1.5+this.pos.x-ig.game.screen.x,this.airPos.y+this.airIcon.height/4-this.anchorBackward.height/4+this.pos.y-
ig.game.screen.y,this.anchorBackward.width,this.anchorBackward.height),ig.system.context.font="bold italic 12px Helvetica",ig.system.context.fillStyle="#000000",ig.system.context.fillText(this.shark.air.round()+"/"+this.shark.maxAir.round(),-1+this.airPos.x+this.air.width+this.airIcon.width+this.gaugeBG.width/2-(this.shark.air.round()+"/"+this.shark.maxAir.round()).toString().length/2+this.pos.x-ig.game.screen.x,-1+this.airPos.y+this.airIcon.height/4+this.pos.y-ig.game.screen.y),ig.system.context.font=
"bold italic 12px Helvetica",ig.system.context.fillStyle="#005AFF",ig.system.context.fillText(this.shark.air.round()+"/"+this.shark.maxAir.round(),this.airPos.x+this.air.width+this.airIcon.width+this.gaugeBG.width/2-(this.shark.air.round()+"/"+this.shark.maxAir.round()).toString().length/2+this.pos.x-ig.game.screen.x,this.airPos.y+this.airIcon.height/4+this.pos.y-ig.game.screen.y));
ig.system.context.drawImage(this.hunger.data,0,0,this.hunger.width,this.hunger.height,this.hungerPos.x+this.pos.x-ig.game.screen.x,
this.hungerPos.y+this.pos.y-ig.game.screen.y,this.hunger.width,this.hunger.height);
ig.system.context.drawImage(this.hungerIcon.data,0,0,this.hungerIcon.width,this.hungerIcon.height,this.hungerPos.x+this.hunger.width+this.pos.x-ig.game.screen.x,this.hungerPos.y+this.pos.y-ig.game.screen.y,this.hungerIcon.width,this.hungerIcon.height);
ig.system.context.drawImage(this.gaugeBG.data,0,0,this.gaugeBG.width,this.gaugeBG.height,this.hungerPos.x+this.hunger.width+this.hungerIcon.width+this.anchorBackward.width/
4+this.pos.x-ig.game.screen.x,this.hungerPos.y+this.hungerIcon.height/4+this.pos.y-ig.game.screen.y,this.gaugeBG.width,this.gaugeBG.height);
this.shark.hunger>=this.shark.maxHunger&&(b=this.shark.maxHunger,this.shark.hunger=b);
0>this.shark.hunger&&(this.shark.hunger=0);
0<=this.shark.hunger&&this.shark.hunger<=this.shark.maxHunger&&(0<this.shark.hunger&&this.hungerGauge.draw(this.hungerPos.x+this.hunger.width+this.hungerIcon.width+this.anchorBackward.width/4+this.pos.x-ig.game.screen.x,this.hungerPos.y+
this.hungerIcon.height/4+this.pos.y-ig.game.screen.y,0,0,this.hungerGauge.width*this.shark.hunger/this.shark.maxHunger,this.hungerGauge.height),0<this.deltaHunger?this.hungerForward=!0:0>this.deltaHunger&&(this.hungerForward=!1),this.hungerForward?ig.system.context.drawImage(this.anchorForward.data,0,0,this.anchorForward.width,this.anchorForward.height,this.hungerPos.x+this.hunger.width+this.hungerIcon.width+this.anchorBackward.width/4+this.hungerGauge.width*this.shark.hunger/this.shark.maxHunger-
this.anchorForward.width/1.5+this.pos.x-ig.game.screen.x,this.hungerPos.y+this.hungerIcon.height/4-this.anchorForward.height/4+this.pos.y-ig.game.screen.y,this.anchorForward.width,this.anchorForward.height):ig.system.context.drawImage(this.anchorBackward.data,0,0,this.anchorBackward.width,this.anchorBackward.height,this.hungerPos.x+this.hunger.width+this.hungerIcon.width+this.anchorBackward.width/4+this.hungerGauge.width*this.shark.hunger/this.shark.maxHunger-this.anchorBackward.width/1.5+this.pos.x-
ig.game.screen.x,this.hungerPos.y+this.hungerIcon.height/4-this.anchorBackward.height/4+this.pos.y-ig.game.screen.y,this.anchorBackward.width,this.anchorBackward.height),ig.system.context.font="bold italic 12px Helvetica",ig.system.context.fillStyle="#000000",ig.system.context.fillText(this.shark.hunger.round()+"/"+this.shark.maxHunger.round(),-1+this.hungerPos.x+this.hunger.width+this.hungerIcon.width+this.gaugeBG.width/2-(this.shark.hunger.round()+"/"+this.shark.maxHunger.round()).toString().length/
2+this.pos.x-ig.game.screen.x,-1+this.hungerPos.y+this.hungerIcon.height/4+this.pos.y-ig.game.screen.y),ig.system.context.font="bold italic 12px Helvetica",ig.system.context.fillStyle="#F4AD02",ig.system.context.fillText(this.shark.hunger.round()+"/"+this.shark.maxHunger.round(),this.hungerPos.x+this.hunger.width+this.hungerIcon.width+this.gaugeBG.width/2-(this.shark.hunger.round()+"/"+this.shark.maxHunger.round()).toString().length/2+this.pos.x-ig.game.screen.x,this.hungerPos.y+this.hungerIcon.height/
4+this.pos.y-ig.game.screen.y))
}
});
EntityButtonPause=EntityButton.extend({
size:{
x:41,y:41
},btnImg:new ig.Image("media/graphics/sprites/UI/top-box-button-pause.png"),zIndex:201,buttonImgIndex:1,init:function(b,c,d){
this.parent(b,c,d);
this.buttonImgIndex=ig.game.paused?0:1;
ig.ua.mobile?(this.position.x=-20+ig.system.width-this.size.x,this.position.y=182):(this.position.x=-20+ig.system.width-this.size.x,this.position.y=12)
},update:function(){
this.parent();
this.pos.x=ig.game.screen.x+this.position.x;

this.pos.y=ig.game.screen.y+this.position.y;
ig.game.pausePressed&&(ig.game.paused||ig.game.togglePause())
},released:function(b){
this.isClicking=!1;
b&&(ig.game.paused?(this.buttonImgIndex=1,ig.game.pausePressed=!1):(this.buttonImgIndex=0,ig.game.pausePressed=!0))
},draw:function(){
this.buttonImgIndex=ig.game.paused?0:1;
this.isClicking?ig.system.context.drawImage(this.btnImg.data,this.btnImg.width/2*this.buttonImgIndex,0,this.btnImg.width/2,this.btnImg.height,this.pos.x-ig.game.screen.x-5,this.pos.y-
ig.game.screen.y-5,this.btnImg.width/2+10,this.btnImg.height+10):ig.system.context.drawImage(this.btnImg.data,this.btnImg.width/2*this.buttonImgIndex,0,this.btnImg.width/2,this.btnImg.height,this.pos.x-ig.game.screen.x,this.pos.y-ig.game.screen.y,this.btnImg.width/2,this.btnImg.height)
}
});
EntityButtonMute=EntityButton.extend({
size:{
x:41,y:41
},btnImg:new ig.Image("media/graphics/sprites/UI/top-box-button-mute.png"),zIndex:201,buttonImgIndex:1,init:function(b,c,d){
this.parent(b,c,d);
this.buttonImgIndex=
ig.game.muted?1:0;
ig.ua.mobile?(this.position.x=-20+ig.system.width-this.size.x,this.position.y=227):(this.position.x=-20+ig.system.width-this.size.x,this.position.y=57)
},update:function(){
this.parent();
this.pos.x=ig.game.screen.x+this.position.x;
this.pos.y=ig.game.screen.y+this.position.y
},released:function(b){
this.isClicking=!1;
b&&(ig.game.muted?(this.buttonImgIndex=0,ig.game.mutePressed=!1,ig.game.unmute()):(this.buttonImgIndex=1,ig.game.mutePressed=!0,ig.game.mute()))
},draw:function(){
this.isClicking?
ig.system.context.drawImage(this.btnImg.data,this.btnImg.width/2*this.buttonImgIndex,0,this.btnImg.width/2,this.btnImg.height,this.pos.x-ig.game.screen.x-5,this.pos.y-ig.game.screen.y-5,this.btnImg.width/2+10,this.btnImg.height+10):ig.system.context.drawImage(this.btnImg.data,this.btnImg.width/2*this.buttonImgIndex,0,this.btnImg.width/2,this.btnImg.height,this.pos.x-ig.game.screen.x,this.pos.y-ig.game.screen.y,this.btnImg.width/2,this.btnImg.height)
}
})
});
ig.baked=!0;

ig.module("game.entities.effects.bubbles").requires("impact.entity").defines(function(){
EntityBubbles=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/effects/bubbles.png",100,660),offset:{
x:-1280,y:-960
},size:{
x:100,y:660
},scale:0.5,gravityFactor:-1,flip:!1,zIndex:98,sound:null,init:function(b,c,d){
this.parent(b,c,d);
ig.game.sortEntitiesDeferred();
this.addAnim("idle",0.1,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25]);
this.brain=ig.game.getEntitiesByType(EntityBrain)[0];

this.shark=ig.game.getEntitiesByType(EntityShark)[0];
this.playBubbleSound()
},playBubbleSound:function(){
if(this.pos.x>ig.game.screen.x&&this.pos.x+this.size.x<ig.game.screen.x+ig.system.width&&this.pos.y>ig.game.screen.y&&this.pos.y<ig.game.screen.y+ig.system.height)try{
this.sound=new Howl({
urls:["media/audio/bubble.ogg","media/audio/bubble.mp3"],volume:1.5*this.scale,loop:!0
}),this.sound.play()
}catch(b){
console.log(b)
}
},kill:function(){
this.sound&&(this.sound.stop(),this.sound=null);
this.parent()
},
update:function(){
this.parent();
this.brain?this.pos.y.round()<=this.brain.seaLevel?(this.invincible=!0,this.kill()):this.sound&&this.sound.volume(1.5*this.scale):(this.invincible=!0,this.kill())
},draw:function(){
var b=ig.system.context;
b.save();
this.scale*=0.987654321;
this.currentAnim.flip.x=this.flip;
b.translate(ig.system.getDrawPos(this.pos.x-ig.game.screen.x),ig.system.getDrawPos(this.pos.y-ig.game.screen.y));
b.scale(this.scale,this.scale);
this.currentAnim.draw(0-this.scale*this.animSheet.width/
2,0-this.scale*this.animSheet.height/2);
b.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.shark-jaw").requires("impact.entity","game.entities.effects.bubbles").defines(function(){
EntitySharkJaw=ig.Entity.extend({
type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,zIndex:101,gravityFactor:0,breathTimer:null,size:{
x:15,y:15
},scale:0.5,init:function(b,c,d){
this.parent(b,c,d);
this.breathTimer=new ig.Timer(5+5*Math.random());
this.brain=ig.game.getEntitiesByType(EntityBrain)[0];
this.shark=ig.game.getEntitiesByType(EntityShark)[0]
},playCrunchSound:function(){
var b=
Math.random();
try{
b<=1/3?ig.game.crunch1Sound.play():b<=2/3?ig.game.crunch2Sound.play():ig.game.crunch3Sound.play()
}catch(c){
console.log(c)
}
},update:function(){
if(this.shark){
this.parent();
this.pos.x=this.shark.pos.x+this.shark.size.x/2-this.size.x/2-3;
this.pos.y=this.shark.pos.y+this.shark.size.y/2-this.size.y/2-1;
var b=this.shark.size.x/2-this.size.x/2+10;
if(Math.abs(this.shark.currentAnim.angle)<=-0.5*Math.PI||Math.abs(this.shark.currentAnim.angle)>=0.5*Math.PI)this.pos.x-=6,0>=this.shark.currentAnim.angle&&
(this.pos.x+=12);
Math.abs(this.shark.currentAnim.angle)<=0.5*Math.PI&&(this.pos.x+=6,0>=this.shark.currentAnim.angle&&(this.pos.x-=12));
0<=this.shark.currentAnim.angle&&(this.pos.y+=1);
this.pos.x+=Math.cos(this.shark.currentAnim.angle)*b;
this.pos.y+=Math.sin(this.shark.currentAnim.angle)*b;
0<this.breathTimer.delta()&&(this.pos.y>this.brain.seaLevel&&ig.game.spawnEntity(EntityBubbles,this.pos.x+this.size.x,this.pos.y-2*this.size.y,{
scale:this.shark.scale,flip:this.shark.currentAnim.flip.y
}),this.breathTimer.set(5+
5*Math.random()))
}else this.kill()
},draw:function(){
this.shark&&this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.effects.explosion").requires("impact.entity").defines(function(){
EntityExplosion=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/effects/explosion.png",118,118),size:{
x:118,y:118
},scale:0.5,gravityFactor:0,flip:!1,zIndex:100,offX:0,offY:0,init:function(b,c,d){
this.parent(b,c,d);
ig.game.sortEntitiesDeferred();
this.addAnim("idle",0.1,[0,1,2,3,4],!0);
this.brain=ig.game.getEntitiesByType(EntityBrain)[0];
this.shark=ig.game.getEntitiesByType(EntityShark)[0]
},
update:function(){
this.parent();
this.currentAnim.loopCount&&this.kill()
},draw:function(){
var b=ig.system.context;
b.save();
b.translate(ig.system.getDrawPos(this.pos.x-ig.game.screen.x),ig.system.getDrawPos(this.pos.y-ig.game.screen.y));
b.scale(this.scale,this.scale);
this.currentAnim.draw(this.offX-this.scale*this.animSheet.width/2,this.offY-this.scale*this.animSheet.height/2);
b.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.shark").requires("impact.entity","game.entities.characters.shark-jaw","game.entities.effects.explosion").defines(function(){
EntityShark=ig.Entity.extend({
collides:ig.Entity.COLLIDES.ACTIVE,type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/sprites/characters/shark.png",246,271),offset:{
x:-1280,y:-960
},size:{
x:60,y:45
},scale:0.5,health:128,maxHealth:128,air:128,maxAir:128,hunger:128,maxHunger:128,minVel:{
x:-180,
y:-180
},noBoostMinVel:{
x:null,y:null
},maxVel:{
x:180,y:180
},noBoostMaxVel:{
x:null,y:null
},maxSpeed:720,canMove:!0,gravityFactor:1,mass:420*Math.random()+680,maxMass:100718474,canChangeAnim:!0,endFlipAt:null,canBoost:!0,inBoostMode:!1,invincible:!1,invincibleTimer:null,boostFactor:1.5,boostDuration:5,boostCoolDown:10,boostTimer:null,slowDuration:3,slowTimer:null,healthTimer:null,airTimer:null,hungerTimer:null,splashOutPlayed:!1,splashInPlayed:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",
0.15,[0,1]);
this.addAnim("flip",0.15,[0,1,2,3,4,5,6,7,8]);
this.addAnim("eat",0.15,[9,10,11,10,9,9]);
this.addAnim("die",0.1,[12,13,14,15,16,17,18,19,19,19,19,19,19,19,19,19,19,19,19,19],!0);
this.boostTimer=new ig.Timer(this.boostCoolDown);
this.noBoostMinVel.x=this.minVel.x;
this.noBoostMinVel.y=this.minVel.y;
this.noBoostMaxVel.x=this.maxVel.x;
this.noBoostMaxVel.y=this.maxVel.y;
this.airTimer=new ig.Timer;
this.hungerTimer=new ig.Timer;
ig.game.gameStats.mass=this.mass.floor();
this.brain=ig.game.getEntitiesByType(EntityBrain)[0];

this.invincible=!0;
this.invincibleTimer=new ig.Timer(1.5)
},playSplashOutSound:function(b){
if(0.25<b&&1.25>b&&!this.splashOutPlayed)try{
(new Howl({
urls:["media/audio/splash.ogg","media/audio/splash.mp3"],volume:b,onend:function(){

}
})).play(),this.splashOutPlayed=!0
}catch(c){
console.log(c)
}
},playSplashInSound:function(b){
if(0.25<b&&1.25>b&&!this.splashInPlayed)try{
(new Howl({
urls:["media/audio/splashIn.ogg","media/audio/splashIn.mp3"],volume:b,onend:function(){

}
})).play(),this.splashInPlayed=!0
}catch(c){
console.log(c)
}
},
changeAnim:function(b){
null==b&&(this.currentAnim=null);
this.anims[b]&&this.canChangeAnim&&(this.anims[b].angle=this.currentAnim.angle,this.anims[b].flip.y=this.currentAnim.flip.y,this.currentAnim=this.anims[b].rewind())
},grow:function(b){
this.mass+=2*b;
b=0.5+0.25*this.mass/this.maxMass;
0.75<b&&(b=0.75);
this.size.x=140*b;
this.size.y=90*b;
this.minVel.x+=this.minVel.x*b/100;
this.minVel.y+=this.minVel.y*b/100;
this.maxVel.x+=this.maxVel.x*b/100;
this.maxVel.y+=this.maxVel.y*b/100;
this.noBoostMinVel.x+=
this.noBoostMinVel.x*b/100;
this.noBoostMinVel.y+=this.noBoostMinVel.y*b/100;
this.noBoostMaxVel.x+=this.noBoostMaxVel.x*b/100;
this.noBoostMaxVel.y+=this.noBoostMaxVel.y*b/100;
ig.game.gameStats.mass=this.mass.floor();
this.brain.checkHighScore("mass")
},resetBoost:function(){
this.restoreSpeed();
this.inSlowMode=!1;
this.slowTimer=null;
this.inBoostMode=!1;
this.canBoost=!0;
this.boostTimer=new ig.Timer(this.boostCoolDown)
},restoreSpeed:function(){
this.minVel.x=this.noBoostMinVel.x;
this.minVel.y=this.noBoostMinVel.y;

this.maxVel.x=this.noBoostMaxVel.x;
this.maxVel.y=this.noBoostMaxVel.y
},boost:function(b){
b&&this.inBoostMode&&(this.restoreSpeed(),this.inBoostMode=!1);
try{
1>b?(this.minVel.x*=b,this.minVel.y*=b,this.maxVel.x*=b,this.maxVel.y*=b,ig.game.boostDownSound.play(),this.inSlowMode=!0,this.slowTimer=new ig.Timer(this.slowDuration)):this.canBoost&&!this.inBoostMode&&(this.minVel.x*=b,this.minVel.y*=b,this.maxVel.x*=b,this.maxVel.y*=b,ig.game.boostUpSound.play(),this.boostTimer.reset(),this.inBoostMode=!0,
this.canBoost=!1)
}catch(c){
console.log(c)
}
},makeInvincible:function(){
this.invincible=!0;
this.invincibleTimer=new ig.Timer(3)
},regen:function(b,c){
switch(b){
case "health":this.receiveDamage(-1*c,this);
ig.game.getEntitiesByType(EntityTopBox)[0].deltaHealth=c;
break;
case "air":this.air+=c;
ig.game.getEntitiesByType(EntityTopBox)[0].deltaAir=c;
0<c&&this.airTimer.reset();
break;
case "hunger":this.hunger+=c;
ig.game.getEntitiesByType(EntityTopBox)[0].deltaHunger=c;
0<c&&this.hungerTimer.reset();
break;
default:console.log("Regen error")
}
},
check:function(b){
if((b instanceof EntityShip||b instanceof EntityAlien)&&!b.invincible){
try{
ig.game.shipCollisionSound.play()
}catch(c){
console.log(c)
}this.damage=0.035*(Math.abs(this.vel.x.round())+Math.abs(this.vel.y.round()));
b.receiveDamage(this.damage,this);
b.invincible=!0;
b.invincibleTimer=new ig.Timer(2);
ig.game.spawnEntity(EntityExplosion,b.pos.x+this.distanceTo(b)/2,b.pos.y+this.distanceTo(b)/2,{
scale:this.scale
})
}
},kill:function(){
this.parent();
ig.game.getEntitiesByType(EntitySharkJaw)[0]&&
ig.game.getEntitiesByType(EntitySharkJaw)[0].kill();
this.anims.die&&ig.game.spawnEntity(EntityDeath,this.pos.x,this.pos.y,{
animSheet:this.animSheet,anims:this.anims,currentAnim:this.currentAnim,scale:this.scale,offX:this.offX,offY:this.offY,tweenDown:!0
});
this.brain.deathTimer=new ig.Timer;
try{
ig.game.endGameSound.play(),ig.game.gameOverSound.play()
}catch(b){
console.log(b)
}
},update:function(){
this.parent();
this.invincible&&this.invincibleTimer?(this.currentAnim.alpha=0==Math.floor(2*this.invincibleTimer.delta())%
2?0.5:0.75,0<this.invincibleTimer.delta()&&(this.invincible=!1,this.invincibleTimer=null)):this.currentAnim.alpha=1;
1>ig.game.getEntitiesByType(EntitySharkJaw)&&ig.game.spawnEntity(EntitySharkJaw);
this.minVel.x<-this.maxSpeed&&(this.minVel.x=-this.maxSpeed);
this.minVel.y<-this.maxSpeed&&(this.minVel.y=-this.maxSpeed);
this.maxVel.x>this.maxSpeed&&(this.maxVel.x=this.maxSpeed);
this.maxVel.y>this.maxSpeed&&(this.maxVel.y=this.maxSpeed);
this.pos.y<=this.brain.seaLevel?this.regen("air",1):this.airTimer&&
3<=this.airTimer.delta()&&this.regen("air",-0.1);
Math.floor(this.airTimer.delta())>ig.game.gameStats.breath&&(ig.game.gameStats.breath=Math.floor(this.airTimer.delta()),this.brain.checkHighScore("breath"));
this.hungerTimer&&5<=this.hungerTimer.delta()&&this.regen("hunger",-0.1);
(0>=this.air||0>=this.hunger)&&this.regen("health",-0.2);
Math.floor(this.hungerTimer.delta())>ig.game.gameStats.specialStarve&&(ig.game.gameStats.specialStarve=Math.floor(this.hungerTimer.delta()),this.brain.checkHighScore("special",
"specialStarve"));
this.gravityFactor=this.pos.y+this.size.y/2<this.brain.seaLevel?1:0;
this.pos.y+this.size.y/2>this.brain.seaLevel-15?this.playSplashInSound(0.5*(Math.abs(this.vel.x)+Math.abs(this.vel.y))/this.maxSpeed):this.splashInPlayed=!1;
this.pos.y+this.size.y/2<this.brain.seaLevel-15?this.playSplashOutSound(0.5*(Math.abs(this.vel.x)+Math.abs(this.vel.y))/this.maxSpeed):this.splashOutPlayed=!1;
this.pos.x<=-1*this.size.x&&0>this.vel.x&&(this.vel.x/=2);
this.pos.x>=ig.game.collisionMap.width*ig.game.collisionMap.tilesize+
0.5*this.size.x&&0<this.vel.x&&(this.vel.x/=2);
var b=0,c=0;
ig.ua.mobile?(b=ig.input.mouse.x/widthRatio+ig.game.screen.x,c=ig.input.mouse.y/heightRatio+ig.game.screen.y):(b=ig.input.mouse.x/multiplier+ig.game.screen.x,c=ig.input.mouse.y/multiplier+ig.game.screen.y);
var d=b-this.pos.x-this.size.x/2,f=c-this.pos.y-this.size.y/2;
this.pos.y<=this.brain.seaLevel?(0>=f?f=0:this.pos.y<=this.brain.seaLevel-this.size.y&&(f=0),d/=0.25*this.size.x):(32>Math.sqrt(d*d+f*f)&&(this.vel.x*=0.5,this.vel.y*=0.5),16>=
Math.abs(this.vel.x)&&(this.vel.x*=0.5,d*=0.5),16>=Math.abs(this.vel.y)&&(this.vel.y*=0.5,f*=0.5),-99<=d&&-1>=d&&(this.accel.x=100-d),1<=d&&99>=d&&(this.accel.x=-(100-d)),-99<=f&&-1>=f&&(this.accel.x=100-d),1<=f&&99>=f&&(this.accel.x=-(100-d)),8>=Math.abs(this.accel.y)&&(this.accel.x=0),8>=Math.abs(this.accel.y)&&(this.accel.y=0),8>=Math.abs(f)&&(f=0));
ig.game.screen.y==ig.game.collisionMap.height*ig.game.collisionMap.tilesize-ig.system.height&&0<f&&0<this.vel.y&&(this.vel.y=(ig.game.collisionMap.height*
ig.game.collisionMap.tilesize-(this.pos.y+this.size.y/2))/ig.system.height*f);
this.currentAnim==this.anims.eat&&5==this.currentAnim.frame&&this.changeAnim("idle");
for(var g=!1,l=0;
l<ig.game.getEntitiesByType(EntityButton).length&&!g;
++l)ig.game.getEntitiesByType(EntityButton)[l].overlap()&&(g=!0);
ig.ua.mobile&&(this.canMove=!g,b-ig.game.screen.x>=ig.game.getEntitiesByType(EntityTopBox)[0].boostPos.x&&b-ig.game.screen.x<=ig.game.getEntitiesByType(EntityTopBox)[0].boostPos.x+ig.game.getEntitiesByType(EntityTopBox)[0].boost.width&&
(c-ig.game.screen.y>=ig.game.getEntitiesByType(EntityTopBox)[0].boostPos.y&&c-ig.game.screen.y<=ig.game.getEntitiesByType(EntityTopBox)[0].boostPos.y+ig.game.getEntitiesByType(EntityTopBox)[0].boost.height)&&(this.canMove=!1));
ig.input.released("click")&&!g&&(this.canBoost&&!this.inBoostMode)&&(ig.ua.mobile?b-ig.game.screen.x>=ig.game.getEntitiesByType(EntityTopBox)[0].boostPos.x&&b-ig.game.screen.x<=ig.game.getEntitiesByType(EntityTopBox)[0].boostPos.x+ig.game.getEntitiesByType(EntityTopBox)[0].boost.width&&
c-ig.game.screen.y>=ig.game.getEntitiesByType(EntityTopBox)[0].boostPos.y&&c-ig.game.screen.y<=ig.game.getEntitiesByType(EntityTopBox)[0].boostPos.y+ig.game.getEntitiesByType(EntityTopBox)[0].boost.height?(this.canMove=!1,this.boost(this.boostFactor)):this.canMove=!0:(this.canMove=!0,this.boost(this.boostFactor)));
this.boostTimer.delta()>=-1*this.boostDuration&&this.inBoostMode&&(this.restoreSpeed(),this.inBoostMode=!1);
0<=this.boostTimer.delta()&&!this.canBoost&&(this.canBoost=!0,this.boostTimer.pause());

this.slowTimer&&0<=this.slowTimer.delta()&&this.inSlowMode&&(this.restoreSpeed(),this.inBoostMode=!1,this.slowTimer=null);
this.canMove?(this.vel.x+=d,this.vel.y+=f):(this.vel.x*=0.987654321,this.vel.y*=0.987654321);
this.vel.x<this.minVel.x&&(this.vel.x=this.minVel.x);
this.vel.y<this.minVel.y&&(this.vel.y=this.minVel.y);
this.vel.x>this.maxVel.x&&(this.vel.x=this.maxVel.x);
this.vel.y>this.maxVel.y&&(this.vel.y=this.maxVel.y);
b=this.currentAnim.angle;
b=Math.atan2(1*this.vel.y,1*this.vel.x)-b;
0!=b&&(b>
Math.PI&&(b-=2*Math.PI),b<-Math.PI&&(b+=2*Math.PI),this.currentAnim.angle=0<b?this.currentAnim.angle+(7.5).toRad():this.currentAnim.angle-(7.5).toRad(),Math.abs(b)<(7.5).toRad()&&(this.currentAnim.angle=Math.atan2(1*this.vel.y,1*this.vel.x)));
this.currentAnim.flip.y=!(Math.abs(this.currentAnim.angle)<0.5*Math.PI)
},draw:function(){
this.scale=0.5+0.25*this.mass/1E5;
0.75<this.scale&&(this.scale=0.75);
var b=ig.system.context;
b.save();
this.offX=45*this.scale-25;
this.offY=25*this.scale-20;
b.translate(ig.system.getDrawPos(this.pos.x-
ig.game.screen.x),ig.system.getDrawPos(this.pos.y-ig.game.screen.y));
b.scale(this.scale,this.scale);
this.currentAnim.draw(this.offX-this.scale*this.animSheet.width/2,this.offY-this.scale*this.animSheet.height/2);
b.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.effects.death").requires("impact.entity").defines(function(){
EntityDeath=ig.Entity.extend({
type:ig.Entity.TYPE.NONE,checkAgainst:ig.Entity.TYPE.NONE,collides:ig.Entity.COLLIDES.NONE,offset:{
x:-1280,y:-960
},zIndex:99,offX:0,offY:0,init:function(b,c,d){
this.parent(b,c,d);
this.anims.die.angle=this.currentAnim.angle;
this.anims.die.flip.x=this.currentAnim.flip.x;
this.anims.die.flip.y=this.currentAnim.flip.y;
this.currentAnim=this.anims.die.rewind()
},update:function(){
this.currentAnim==
this.anims.die&&(this.currentAnim.loopCount&&(this.invincible=!0,this.kill()),this.currentAnim.update())
},draw:function(){
var b=ig.system.context;
b.save();
b.translate(ig.system.getDrawPos(this.pos.x-ig.game.screen.x),ig.system.getDrawPos(this.pos.y-ig.game.screen.y));
b.scale(this.scale,this.scale);
this.currentAnim.draw(this.offX-this.scale*this.animSheet.width/2,this.offY-this.scale*this.animSheet.height/2);
b.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.fish").requires("impact.entity","game.entities.effects.bubbles","game.entities.effects.death").defines(function(){
EntityFish=ig.Entity.extend({
collides:ig.Entity.COLLIDES.NONE,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,category:"Fish",minVel:{
x:-200,y:-10
},maxVel:{
x:200,y:10
},gravityFactor:1,mass:2,maxMass:5,score:300,scale:0.5,invincible:!1,invincibleTimer:null,zIndex:99,breathTimer:null,init:function(b,c,d){
this.parent(b,c,d);
ig.game.sortEntitiesDeferred();

this.addAnim("idle",0.1,[0]);
this.addAnim("swim",0.1,[0,1]);
this.mass+=Math.random()*(this.maxMass-this.mass);
this.scale=0.5+0.25*this.mass/this.maxMass;
0.75<this.scale&&(this.scale=0.75);
this.size.x*=this.scale;
this.size.y*=this.scale;
this.breathTimer=new ig.Timer(3+3*Math.random());
this.offX=this.scale*this.size.x/2-0;
this.offY=this.scale*this.size.x/2-0;
this.brain=ig.game.getEntitiesByType(EntityBrain)[0];
this.shark=ig.game.getEntitiesByType(EntityShark)[0]
},check:function(b){
b instanceof EntitySharkJaw&&
!this.invincible&&this.shark&&(this.shark.changeAnim("eat"),b.playCrunchSound(),this.shark.grow(this.mass),this.shark.maxHealth++,this.shark.regen("health",2),this.shark.regen("hunger",5),this.invincible=!0,this.kill(),ig.game.gameStats.fish++,ig.game.gameStats.score+=this.score,0>ig.game.gameStats.score&&(ig.game.gameStats.score=0),ig.game.gameStats.specialEat++,this.brain.checkHighScore("fish"),this.brain.checkHighScore("score"),this.brain.checkHighScore("special","specialEat"),this.brain.checkCombo(this.category),
this.anims.die&&ig.game.spawnEntity(EntityDeath,this.pos.x,this.pos.y,{
animSheet:this.animSheet,anims:this.anims,currentAnim:this.currentAnim,scale:this.scale,offX:this.offX,offY:this.offY
}))
},kill:function(){
this.parent()
},update:function(){
this.parent();
this.brain=this.brain;
this.shark=this.shark;
this.invincible?(this.currentAnim.alpha=0==Math.floor(2*this.invincibleTimer.delta())%2?0.5:0.75,0<this.invincibleTimer.delta()&&(this.invincible=!1,this.invincibleTimer=null)):this.currentAnim.alpha=1;

var b=10*Math.random()-5,c=5*Math.random()-2.5;
0==Math.round(b)&&(this.vel.x=0);
0==Math.round(c)&&(this.vel.y=0);
this.pos.y+this.size.y/2<this.brain.seaLevel+70?(this.gravityFactor=10,0>this.vel.y&&(this.accel.y=this.vel.y/2),this.vel.y+=50):this.gravityFactor=3;
if(0==ig.game.screen.x||ig.game.screen.x==ig.game.collisionMap.width*ig.game.collisionMap.tilesize-ig.system.width)b/=0.25*this.size.x;
if(0==ig.game.screen.y||ig.game.screen.y==ig.game.collisionMap.height*ig.game.collisionMap.tilesize-ig.system.height)c/=
0.25*this.size.y;
0>=this.pos.x&&(this.accel.x+=20*Math.abs(b),this.vel.x+=20*Math.abs(b));
this.pos.x>=ig.game.collisionMap.width*ig.game.collisionMap.tilesize&&(this.accel.x-=20*Math.abs(b),this.vel.x-=20*Math.abs(b));
this.pos.y<=this.brain.seaLevel&&(this.accel.y+=20*Math.abs(b),this.vel.y+=20*Math.abs(b));
this.pos.y>=2*ig.game.collisionMap.height*ig.game.collisionMap.tilesize/4&&(this.accel.y-=20*Math.abs(b),this.vel.y-=20*Math.abs(b));
this.pos.y>=ig.game.collisionMap.height*ig.game.collisionMap.tilesize&&
this.kill();
if(this.shark){
var d=this.pos.x-this.shark.pos.x,f=this.pos.y-this.shark.pos.y;
320>this.distanceTo(this.shark)&&(-128<d&&0>d?(this.accel.x-=20*Math.abs(b),this.vel.x-=20*Math.abs(b)):0<d&&128>d?(this.accel.x+=20*Math.abs(b),this.vel.x+=20*Math.abs(b)):-128<f&&0>f?(this.accel.y-=20*Math.abs(c),this.vel.y-=20*Math.abs(c)):0<f&&128>f&&(this.accel.y+=20*Math.abs(c),this.vel.y+=20*Math.abs(c)))
}this.accel.x+=10*b;
this.accel.y+=10*c;
if(this.currentAnim=0==this.vel.x.round()&&0==this.vel.y.round()?
this.anims.idle:this.anims.swim)this.accel.x<-0.5*this.maxVel.x&&(this.currentAnim.flip.x=!0),this.accel.x>0.5*this.maxVel.x&&(this.currentAnim.flip.x=!1);
0<this.breathTimer.delta()&&(this.pos.y>this.brain.seaLevel&&ig.game.spawnEntity(EntityBubbles,this.pos.x-this.size.x/2,this.pos.y-this.size.y/2,{
scale:this.scale,flip:this.currentAnim.flip.y
}),this.breathTimer.set(5+5*Math.random()));
this.shark&&200>this.distanceTo(this.shark)&&(b=this.shark.angleTo(this)-this.shark.currentAnim.angle,b>Math.PI&&
(b-=2*Math.PI),b<-Math.PI&&(b+=2*Math.PI),Math.abs(b)<0.05*Math.PI&&this.shark.currentAnim!=this.shark.anims.eat&&(this.shark.anims.eat.angle=this.shark.currentAnim.angle,this.shark.currentAnim=this.shark.anims.eat,this.shark.currentAnim.gotoFrame(2)))
},draw:function(){
var b=ig.system.context;
b.save();
b.translate(ig.system.getDrawPos(this.pos.x-ig.game.screen.x),ig.system.getDrawPos(this.pos.y-ig.game.screen.y));
b.scale(this.scale,this.scale);
this.currentAnim.draw(this.offX-this.scale*this.animSheet.width/
2,this.offY-this.scale*this.animSheet.height/2);
b.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.orangeFish").requires("impact.entity","game.entities.characters.fish").defines(function(){
EntityOrangeFish=EntityFish.extend({
collides:ig.Entity.COLLIDES.NONE,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,animSheet:new ig.AnimationSheet("media/graphics/sprites/characters/fish-orange.png",80,77),offset:{
x:-1280,y:-960
},size:{
x:60,y:50
},minVel:{
x:-150,y:-150
},maxVel:{
x:150,y:150
},gravityFactor:1,mass:2,maxMass:5,scale:0.5,invincible:!1,invincibleTimer:null,
zIndex:99,breathTimer:null,init:function(b,c,d){
this.parent(b,c,d);
ig.game.sortEntitiesDeferred();
this.addAnim("idle",0.1,[0]);
this.addAnim("swim",0.1,[0,1]);
this.addAnim("die",0.05,[2,3,4,5,6,7,8,9],!0)
},update:function(){
this.parent()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.yellowFish").requires("impact.entity","game.entities.characters.fish").defines(function(){
EntityYellowFish=EntityFish.extend({
collides:ig.Entity.COLLIDES.NONE,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,animSheet:new ig.AnimationSheet("media/graphics/sprites/characters/fish-yellow.png",79,70),offset:{
x:-1280,y:-960
},size:{
x:60,y:50
},minVel:{
x:-150,y:-150
},maxVel:{
x:150,y:150
},gravityFactor:1,mass:2,maxMass:5,scale:0.5,invincible:!1,invincibleTimer:null,
zIndex:99,breathTimer:null,init:function(b,c,d){
this.parent(b,c,d);
ig.game.sortEntitiesDeferred();
this.addAnim("idle",0.15,[0]);
this.addAnim("swim",0.15,[0,1,2]);
this.addAnim("die",0.05,[3,4,5,6,7,8,9,10],!0)
},update:function(){
this.parent()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.seahorse").requires("impact.entity","game.entities.characters.fish").defines(function(){
EntitySeaHorse=EntityFish.extend({
collides:ig.Entity.COLLIDES.NONE,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,animSheet:new ig.AnimationSheet("media/graphics/sprites/characters/seahorse.png",74,83),offset:{
x:-1280,y:-960
},size:{
x:40,y:70
},minVel:{
x:-150,y:-150
},maxVel:{
x:150,y:150
},gravityFactor:1,mass:2,maxMass:5,scale:0.5,invincible:!1,invincibleTimer:null,zIndex:99,
breathTimer:null,init:function(b,c,d){
this.parent(b,c,d);
ig.game.sortEntitiesDeferred();
this.addAnim("idle",0.1,[0]);
this.addAnim("swim",0.1,[0,1,2]);
this.addAnim("die",0.05,[3,4,5,6,7,8,9,10],!0);
this.offX=this.scale*this.size.x/2-0;
this.offY=this.scale*this.size.x/2+10
},update:function(){
this.parent()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.human").requires("impact.entity","game.entities.effects.bubbles","game.entities.effects.death").defines(function(){
EntityHuman=ig.Entity.extend({
collides:ig.Entity.COLLIDES.NONE,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,category:"Human",minVel:{
x:-150,y:-150
},maxVel:{
x:150,y:150
},gravityFactor:1,mass:45,maxMass:145,score:300,scale:0.5,invincible:!1,invincibleTimer:null,zIndex:99,breathTimer:null,init:function(b,c,d){
this.parent(b,c,d);
ig.game.sortEntitiesDeferred();

this.addAnim("idle",0.1,[0]);
this.addAnim("swim",0.1,[0,1]);
this.mass+=Math.random()*(this.maxMass-this.mass);
this.scale=0.5+0.25*this.mass/this.maxMass;
0.75<this.scale&&(this.scale=0.75);
this.offX=this.scale*this.size.x/2-0;
this.offY=this.scale*this.size.y/2-0;
this.breathTimer=new ig.Timer(10+10*Math.random());
this.invincibleTimer=new ig.Timer(3);
this.brain=ig.game.getEntitiesByType(EntityBrain)[0];
this.shark=ig.game.getEntitiesByType(EntityShark)[0]
},check:function(b){
b instanceof EntitySharkJaw&&
!this.invincible&&this.shark&&(this.shark.changeAnim("eat"),b.playCrunchSound(),this.shark.grow(this.mass),this.shark.maxHealth++,this.shark.regen("health",2),this.shark.regen("hunger",5),this.invincible=!0,this.kill(),ig.game.gameStats.human++,ig.game.gameStats.score+=this.score,ig.game.gameStats.specialEat++,this.brain.checkHighScore("human"),this.brain.checkHighScore("score"),this.brain.checkHighScore("special","specialEat"),this.brain.checkCombo(this.category),this.anims.die&&ig.game.spawnEntity(EntityDeath,
this.pos.x,this.pos.y,{
animSheet:this.animSheet,anims:this.anims,currentAnim:this.currentAnim,scale:this.scale,offX:this.offX,offY:this.offY
}))
},kill:function(){
this.parent()
},update:function(){
this.parent();
this.invincible&&this.invincibleTimer?(this.currentAnim.alpha=0==Math.floor(2*this.invincibleTimer.delta())%2?0.5:0.75,0<this.invincibleTimer.delta()&&(this.invincible=!1,this.invincibleTimer=null)):this.currentAnim.alpha=1;
var b=10*Math.random()-5,c=5*Math.random()-2.5;
0==Math.round(b)&&(this.vel.x=
0);
0==Math.round(c)&&(this.vel.y=0);
this.pos.y+this.size.y/2<this.brain.seaLevel+70?(this.gravityFactor=10,0>this.vel.y&&(this.accel.y=this.vel.y/2),this.vel.y+=50):this.gravityFactor=0;
if(0==ig.game.screen.x||ig.game.screen.x==ig.game.collisionMap.width*ig.game.collisionMap.tilesize-ig.system.width)b/=0.25*this.size.x;
if(0==ig.game.screen.y||ig.game.screen.y==ig.game.collisionMap.height*ig.game.collisionMap.tilesize-ig.system.height)c/=0.25*this.size.y;
0>=this.pos.x&&(this.accel.x+=50*Math.abs(b),
this.vel.x+=50*Math.abs(b));
this.pos.x>=ig.game.collisionMap.width*ig.game.collisionMap.tilesize&&(this.accel.x-=50*Math.abs(b),this.vel.x-=50*Math.abs(b));
this.pos.y<=this.brain.seaLevel&&(this.accel.y+=50*Math.abs(b),this.vel.y+=50*Math.abs(b));
this.pos.y>=ig.game.collisionMap.height*ig.game.collisionMap.tilesize&&(this.accel.y-=50*Math.abs(b),this.vel.y-=50*Math.abs(b));
if(this.shark){
var d=this.pos.x-this.shark.pos.x,f=this.pos.y-this.shark.pos.y;
320>this.distanceTo(this.shark)&&(-256<d&&0>d?
(this.accel.x-=20*Math.abs(b),this.vel.x-=20*Math.abs(b)):0<d&&256>d?(this.accel.x+=20*Math.abs(b),this.vel.x+=20*Math.abs(b)):-256<f&&0>f?(this.accel.y-=20*Math.abs(c),this.vel.y-=20*Math.abs(c)):0<f&&256>f&&(this.accel.y+=20*Math.abs(c),this.vel.y+=20*Math.abs(c)))
}this.accel.x+=10*b;
this.accel.y+=10*c;
if(this.currentAnim=0==this.vel.x.round()&&0==this.vel.y.round()?this.anims.idle:this.anims.swim)this.accel.x<-0.5*this.maxVel.x&&(this.currentAnim.flip.x=!0),this.accel.x>0.5*this.maxVel.x&&(this.currentAnim.flip.x=
!1);
0<this.breathTimer.delta()&&(this.pos.y>this.brain.seaLevel&&ig.game.spawnEntity(EntityBubbles,this.pos.x-this.size.x/2,this.pos.y-this.size.y/2,{
scale:this.scale,flip:this.currentAnim.flip.y
}),this.breathTimer.set(5+5*Math.random()));
this.shark&&200>this.distanceTo(this.shark)&&(b=this.shark.angleTo(this)-this.shark.currentAnim.angle,b>Math.PI&&(b-=2*Math.PI),b<-Math.PI&&(b+=2*Math.PI),Math.abs(b)<0.05*Math.PI&&this.shark.currentAnim!=this.shark.anims.eat&&(this.shark.anims.eat.angle=this.shark.currentAnim.angle,
this.shark.currentAnim=this.shark.anims.eat,this.shark.currentAnim.gotoFrame(2)))
},draw:function(){
var b=ig.system.context;
b.save();
b.translate(ig.system.getDrawPos(this.pos.x-ig.game.screen.x),ig.system.getDrawPos(this.pos.y-ig.game.screen.y));
b.scale(this.scale,this.scale);
this.currentAnim.draw(this.offX-this.scale*this.animSheet.width/2,this.offY-this.scale*this.animSheet.height/2);
b.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.diver").requires("impact.entity","game.entities.characters.human").defines(function(){
EntityDiver=EntityHuman.extend({
collides:ig.Entity.COLLIDES.NONE,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,animSheet:new ig.AnimationSheet("media/graphics/sprites/characters/diver.png",123,80),offset:{
x:-1280,y:-960
},size:{
x:60,y:36
},minVel:{
x:-120,y:-120
},maxVel:{
x:120,y:120
},gravityFactor:1,mass:45,maxMass:145,scale:0.5,zIndex:99,breathTimer:null,init:function(b,c,
d){
this.parent(b,c,d);
this.addAnim("idle",0.15,[0]);
this.addAnim("swim",0.15,[1,0]);
this.addAnim("die",0.05,[2,3,4,5,6,7],!0)
},update:function(){
this.parent();
this.currentAnim=0==this.vel.x.round()&&0==this.vel.y.round()?this.anims.idle:this.anims.swim
},draw:function(){
var b=ig.system.context;
b.save();
b.translate(ig.system.getDrawPos(this.pos.x-ig.game.screen.x),ig.system.getDrawPos(this.pos.y-ig.game.screen.y));
b.scale(this.scale,this.scale);
this.currentAnim.draw(this.offX-this.scale*this.animSheet.width/
2,this.offY-this.scale*this.animSheet.height/2);
b.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.bird").requires("impact.entity","game.entities.effects.death").defines(function(){
EntityBird=ig.Entity.extend({
collides:ig.Entity.COLLIDES.NONE,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,animSheet:new ig.AnimationSheet("media/graphics/sprites/characters/bird.png",67,101),offset:{
x:-1280,y:-960
},size:{
x:55,y:45
},category:"Bird",minVel:{
x:-250,y:-25
},maxVel:{
x:250,y:50
},gravityFactor:-1,mass:2,maxMass:5,score:400,scale:0.5,invincible:!1,invincibleTimer:null,
zIndex:99,init:function(b,c,d){
this.parent(b,c,d);
ig.game.sortEntitiesDeferred();
this.addAnim("idle",0.15,[0]);
this.addAnim("fly",0.15,[0,1,2,3]);
this.addAnim("die",0.05,[4,5,6,7,8,9,10,11],!0);
this.mass+=Math.random()*(this.maxMass-this.mass);
this.scale=0.5+0.25*this.mass/this.maxMass;
0.75<this.scale&&(this.scale=0.75);
this.size.x*=this.scale;
this.size.y*=this.scale;
this.offX=this.scale*this.size.x/2-0;
this.offY=this.scale*this.size.y/2-0;
this.brain=ig.game.getEntitiesByType(EntityBrain)[0];
this.shark=
ig.game.getEntitiesByType(EntityShark)[0]
},check:function(b){
b instanceof EntitySharkJaw&&!this.invincible&&(this.shark.changeAnim("eat"),b.playCrunchSound(),this.shark.grow(this.mass),this.shark.maxHealth++,this.shark.regen("health",2),this.shark.regen("hunger",5),this.invincible=!0,this.kill())
},kill:function(){
this.parent();
ig.game.gameStats.bird++;
this.brain.checkHighScore("bird");
ig.game.gameStats.specialEat++;
ig.game.gameStats.score+=this.score;
this.brain.checkHighScore("score");
this.brain.checkHighScore("special",
"specialEat");
this.brain.checkCombo(this.category);
this.anims.die&&ig.game.spawnEntity(EntityDeath,this.pos.x,this.pos.y,{
animSheet:this.animSheet,anims:this.anims,currentAnim:this.currentAnim,scale:this.scale,offX:this.offX,offY:this.offY
})
},update:function(){
this.parent();
this.brain=this.brain;
this.shark=this.shark;
this.invincible&&this.invincibleTimer?(this.currentAnim.alpha=0==Math.floor(2*this.invincibleTimer.delta())%2?0.5:0.75,0<this.invincibleTimer.delta()&&(this.invincible=!1,this.invincibleTimer=
null)):this.currentAnim.alpha=1;
var b=10*Math.random()-5,c=5*Math.random()-2.5;
0==Math.round(b)&&(this.vel.x=0);
0==Math.round(c)&&(this.vel.y=0);
this.pos.y+3*this.size.y<this.brain.seaLevel?this.gravityFactor=-0.5:(0<this.vel.y&&(this.accel.y=-this.vel.y/2),this.vel.y-=50,this.gravityFactor=-10);
if(0==ig.game.screen.x||ig.game.screen.x==ig.game.collisionMap.width*ig.game.collisionMap.tilesize-ig.system.width)b/=0.25*this.size.x;
if(0==ig.game.screen.y||ig.game.screen.y==ig.game.collisionMap.height*
ig.game.collisionMap.tilesize-ig.system.height)c/=0.25*this.size.y;
0>=this.pos.x&&(this.accel.x+=20*Math.abs(b),this.vel.x+=20*Math.abs(b));
this.pos.x>=ig.game.collisionMap.width*ig.game.collisionMap.tilesize&&(this.accel.x-=20*Math.abs(b),this.vel.x-=20*Math.abs(b));
this.pos.y<=this.brain.seaLevel&&(this.accel.y+=20*Math.abs(b),this.vel.y+=20*Math.abs(b));
this.pos.y>=ig.game.collisionMap.height*ig.game.collisionMap.tilesize&&(this.accel.y-=20*Math.abs(b),this.vel.y-=20*Math.abs(b));
if(this.shark){
var d=
this.pos.x-this.shark.pos.x,f=this.pos.y-this.shark.pos.y;
320>this.distanceTo(this.shark)&&(-128<d&&0>d?(this.accel.x-=20*Math.abs(b),this.vel.x-=20*Math.abs(b)):0<d&&128>d?(this.accel.x+=20*Math.abs(b),this.vel.x+=20*Math.abs(b)):-128<f&&0>f?(this.accel.y-=20*Math.abs(c),this.vel.y-=20*Math.abs(c)):0<f&&128>f&&(this.accel.y+=20*Math.abs(c),this.vel.y+=20*Math.abs(c)))
}this.accel.x+=10*b;
this.accel.y+=10*c;
if(this.currentAnim=0==this.vel.x.round()&&0==this.vel.y.round()?this.anims.idle:this.anims.fly)this.accel.x<
-0.5*this.maxVel.x&&(this.currentAnim.flip.x=!0),this.accel.x>0.5*this.maxVel.x&&(this.currentAnim.flip.x=!1);
this.shark&&200>this.distanceTo(this.shark)&&(b=this.shark.angleTo(this)-this.shark.currentAnim.angle,b>Math.PI&&(b-=2*Math.PI),b<-Math.PI&&(b+=2*Math.PI),Math.abs(b)<0.05*Math.PI&&this.shark.currentAnim!=this.shark.anims.eat&&(this.shark.anims.eat.angle=this.shark.currentAnim.angle,this.shark.currentAnim=this.shark.anims.eat,this.shark.currentAnim.gotoFrame(2)))
},draw:function(){
var b=ig.system.context;

b.save();
b.translate(ig.system.getDrawPos(this.pos.x-ig.game.screen.x),ig.system.getDrawPos(this.pos.y-ig.game.screen.y));
b.scale(this.scale,this.scale);
this.currentAnim.draw(this.offX-this.scale*this.animSheet.width/2,this.offY-this.scale*this.animSheet.height/2);
b.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.ship").requires("impact.entity","game.entities.effects.death").defines(function(){
EntityShip=ig.Entity.extend({
collides:ig.Entity.COLLIDES.NONE,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,minVel:{
x:-100,y:-50
},maxVel:{
x:100,y:50
},gravityFactor:1,mass:1E3,maxMass:1500,score:1E3,scale:0.5,health:100,maxHealth:100,invincible:!1,invincibleTimer:null,zIndex:99,breathTimer:null,init:function(b,c,d){
this.parent(b,c,d);
ig.game.sortEntitiesDeferred();
this.mass+=
Math.random()*(this.maxMass-this.mass);
this.scale=0.5+0.25*this.mass/this.maxMass;
0.75<this.scale&&(this.scale=0.75);
this.size.x*=this.scale;
this.size.y*=this.scale;
this.offX=0*this.scale-0;
this.offY=0*this.scale-0;
this.breathTimer=new ig.Timer(10+10*Math.random());
this.brain=ig.game.getEntitiesByType(EntityBrain)[0];
this.shark=ig.game.getEntitiesByType(EntityShark)[0]
},kill:function(){
this.parent();
try{
ig.game.shipExplodeSound.play()
}catch(b){
console.log(b)
}ig.game.gameStats.ship++;
ig.game.gameStats.score+=
this.score;
this.brain.checkHighScore("ship");
this.brain.checkHighScore("score");
this.anims.die&&ig.game.spawnEntity(EntityDeath,this.pos.x,this.pos.y,{
animSheet:this.animSheet,anims:this.anims,currentAnim:this.currentAnim,scale:this.scale,offX:this.offX,offY:this.offY
})
},update:function(){
this.parent();
this.brain=this.brain;
this.shark=this.shark;
this.invincible&&this.invincibleTimer?(this.currentAnim.alpha=0==Math.floor(2*this.invincibleTimer.delta())%2?0.5:0.75,0<this.invincibleTimer.delta()&&(this.invincible=
!1,this.invincibleTimer=null)):this.currentAnim.alpha=1;
var b=10*Math.random()-5,c=5*Math.random()-2.5;
0==Math.round(b)&&(this.vel.x=0);
0==Math.round(c)&&(this.vel.y=0);
if(0==ig.game.screen.x||ig.game.screen.x==ig.game.collisionMap.width*ig.game.collisionMap.tilesize-ig.system.width)b/=0.25*this.size.x;
if(0==ig.game.screen.y||ig.game.screen.y==ig.game.collisionMap.height*ig.game.collisionMap.tilesize-ig.system.height)c/=0.25*this.size.y;
0>=this.pos.x?(this.accel.x+=20*Math.abs(b),this.vel.x+=20*Math.abs(b)):
this.pos.x>=ig.game.collisionMap.width*ig.game.collisionMap.tilesize?(this.accel.x-=20*Math.abs(b),this.vel.x-=20*Math.abs(b)):(this.accel.x+=50*b,this.vel.y+=10*c*Math.sin((b+c)*Math.PI/180));
b=this.currentAnim.angle;
b=Math.atan2(0.4*this.vel.y,0.6*Math.abs(this.vel.x))-b;
0!=b&&(b>Math.PI&&(b-=2*Math.PI),b<-Math.PI&&(b+=2*Math.PI),this.currentAnim.angle=0<b?this.currentAnim.angle+(0.5).toRad():this.currentAnim.angle-(0.5).toRad(),Math.abs(b)<(0.5).toRad()&&(this.currentAnim.angle=Math.atan2(0.4*
this.vel.y,0.6*Math.abs(this.vel.x))));
-5>this.vel.x&&(this.currentAnim.flip.x=!0);
5<this.vel.x&&(this.currentAnim.flip.x=!1)
},draw:function(){
var b=ig.system.context;
b.save();
b.translate(ig.system.getDrawPos(this.pos.x-ig.game.screen.x),ig.system.getDrawPos(this.pos.y-ig.game.screen.y));
b.scale(this.scale,this.scale);
this.currentAnim.draw(this.offX-this.scale*this.animSheet.width/2,this.offY-this.scale*this.animSheet.height/2);
b.restore();
0<this.health.ceil()&&(ig.system.context.fillStyle="rgb(0,0,0)",
ig.system.context.beginPath(),ig.system.context.rect((this.pos.x-ig.game.screen.x)*ig.system.scale,(this.pos.y-ig.game.screen.y-8)*ig.system.scale,this.size.x*ig.system.scale,4*ig.system.scale),ig.system.context.closePath(),ig.system.context.fill(),ig.system.context.fillStyle="rgb(0,255,0)",ig.system.context.beginPath(),ig.system.context.rect((this.pos.x-ig.game.screen.x+1)*ig.system.scale,(this.pos.y-ig.game.screen.y-7)*ig.system.scale,(this.size.x-2)*(this.health/this.maxHealth)*ig.system.scale,
2*ig.system.scale),ig.system.context.closePath(),ig.system.context.fill())
}
})
});
ig.baked=!0;

ig.module("game.entities.effects.finalBlow").requires("impact.entity").defines(function(){
EntityFinalBlow=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/effects/finalBlow.png",100,100),size:{
x:100,y:100
},scale:0.5,gravityFactor:0,flip:!1,zIndex:101,offX:0,offY:0,init:function(b,c,d){
this.parent(b,c,d);
ig.game.sortEntitiesDeferred();
this.addAnim("idle",0.1,[0,1,2,3,4,5],!0);
this.brain=ig.game.getEntitiesByType(EntityBrain)[0];
this.shark=ig.game.getEntitiesByType(EntityShark)[0]
},
update:function(){
this.parent();
this.currentAnim.loopCount&&this.kill()
},draw:function(){
var b=ig.system.context;
b.save();
b.translate(ig.system.getDrawPos(this.pos.x-ig.game.screen.x),ig.system.getDrawPos(this.pos.y-ig.game.screen.y));
b.scale(this.scale,this.scale);
this.currentAnim.draw(this.offX-this.scale*this.animSheet.width/2,this.offY-this.scale*this.animSheet.height/2);
b.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.bigShip").requires("impact.entity","game.entities.characters.ship","game.entities.characters.human","game.entities.effects.explosion","game.entities.effects.finalBlow").defines(function(){
EntityBigShip=EntityShip.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/characters/big-ship.png",220,225),offset:{
x:-1280,y:-960
},size:{
x:140,y:80
},score:1E3,minVel:{
x:-100,y:-50
},maxVel:{
x:100,y:100
},cannonTimer:null,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("move",
0.1,[0,1]);
this.addAnim("die",0.05,[2,3,4,5,6,7,8,9],!0);
this.cannonTimer=new ig.Timer(2.014+2.014*Math.random());
this.offX=this.scale*this.size.x/2-0;
this.offY=this.scale*this.size.y/2-0;
this.brain=ig.game.getEntitiesByType(EntityBrain)[0];
this.shark=this.shark
},update:function(){
this.parent();
if(this.shark){
var b=this.pos.x-this.shark.pos.x;
300>this.distanceTo(this.shark)&&(-30>b&&(this.vel.x+=3,this.accel.x+=30),30<b&&(this.vel.x-=3,this.accel.x-=30))
}this.gravityFactor=this.pos.y+this.size.y+
5<this.brain.seaLevel?0.5:-0.5;
0<this.cannonTimer.delta()&&(b=0,this.shark&&(b=Math.atan2(this.shark.pos.y-this.pos.y,this.shark.pos.x-this.pos.x)),ig.game.spawnEntity(EntityCannon,this.pos.x+Math.random()*this.size.x,this.pos.y+0.75*this.size.y,{
scale:this.scale/2,angle:b
}),this.cannonTimer=new ig.Timer(2.014+2.014*Math.random()))
},kill:function(){
this.parent();
ig.game.spawnEntity(EntityFinalBlow,this.pos.x+this.size.x/2,this.pos.y+this.size.y/2,{
scale:this.scale
});
ig.game.spawnEntity(EntitySailorDrowning,
this.pos.x+this.size.x/2,this.pos.y+this.size.y/2)
}
});
EntityCannon=ig.Entity.extend({
collides:ig.Entity.COLLIDES.NONE,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,animSheet:new ig.AnimationSheet("media/graphics/sprites/characters/cannon ball.png",54,54),offset:{
x:-1280,y:-960
},size:{
x:54,y:54
},scale:0.5,speed:665,angle:1,zIndex:100,gravityFactor:1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0]);
this.size.x*=this.scale;
this.size.y*=this.scale;
this.speed*=this.scale;
this.maxVel.x=
this.maxVel.y=this.speed;
this.vel.x=Math.cos(this.angle)*this.speed;
this.vel.y=Math.sin(this.angle)*this.speed-2048;
this.brain=ig.game.getEntitiesByType(EntityBrain)[0];
this.shark=ig.game.getEntitiesByType(EntityShark)[0];
if(this.pos.x>=ig.game.screen.x&&this.pos.x+this.size.x<=ig.game.screen.x+ig.system.width&&this.pos.y>=ig.game.screen.y&&this.pos.y+this.size.y<=ig.game.screen.y+ig.system.height)try{
ig.game.fireCannonSound.play()
}catch(f){
console.log(f)
}
},update:function(){
this.parent();
this.pos.y>=
ig.game.collisionMap.height*ig.game.collisionMap.tilesize&&(this.invincible=!0,this.kill());
this.pos.y+this.size.y>this.brain.seaLevel&&(this.currentAnim.alpha=1.5-this.pos.y/(ig.game.collisionMap.height*ig.game.collisionMap.tilesize),this.gravityFactor=0.5,this.vel.x*=0.987654321)
},check:function(b){
if(b instanceof EntityShark){
try{
b.pos.y+b.size.y>this.brain.seaLevel+256+256*Math.random()?ig.game.underwaterExplosionSound.play():ig.game.punchyExplosionSound.play()
}catch(c){
console.log(c)
}this.damage=
-0.0625*(Math.abs(this.vel.x)+Math.abs(this.vel.y));
b.regen("health",this.damage);
this.shark.makeInvincible();
ig.game.gameStats.cannon++;
this.brain.checkHighScore("cannon");
this.invincible=!0;
this.kill();
ig.game.spawnEntity(EntityExplosion,this.pos.x+this.size.x/2,this.pos.y+this.size.y/2,{
scale:this.scale
})
}
},draw:function(){
var b=ig.system.context;
b.save();
b.translate(ig.system.getDrawPos(this.pos.x-ig.game.screen.x),ig.system.getDrawPos(this.pos.y-ig.game.screen.y));
b.scale(this.scale,this.scale);

this.currentAnim.draw(0,0);
b.restore()
}
});
EntitySailorDrowning=EntityHuman.extend({
collides:ig.Entity.COLLIDES.NONE,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,animSheet:new ig.AnimationSheet("media/graphics/sprites/characters/sailor-drowning.png",119,143),offset:{
x:-1280,y:-960
},size:{
x:40,y:56
},minVel:{
x:-50,y:-0
},maxVel:{
x:50,y:100
},gravityFactor:5,mass:45,maxMass:145,scale:0.5,zIndex:99,invincible:!0,breathTimer:null,init:function(b,c,d){
this.parent(b,c,d);
ig.game.sortEntitiesDeferred();

this.addAnim("idle",0.15,[0]);
this.addAnim("swim",0.15,[0,1]);
this.addAnim("die",0.05,[2,3,4,5,6,7],!0);
this.breathTimer=new ig.Timer(3+3*Math.random());
this.offX=this.scale*this.size.x/2-0;
this.offY=this.scale*this.size.y/2-0
},update:function(){
this.parent();
this.brain=this.brain;
this.shark=this.shark;
this.currentAnim=0==this.vel.x.round()&&0==this.vel.y.round()?this.anims.idle:this.anims.swim;
this.pos.y+this.size.y>=ig.game.collisionMap.height*ig.game.collisionMap.tilesize&&(this.invincible=!0,
this.kill())
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.smallBoat").requires("impact.entity","game.entities.characters.ship","game.entities.characters.human").defines(function(){
EntitySmallBoat=EntityShip.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/characters/small-boat.png",161,133),offset:{
x:-1280,y:-960
},size:{
x:110,y:70
},health:25,maxHealth:25,mass:500,maxMass:1E3,score:500,minVel:{
x:-150,y:-50
},maxVel:{
x:150,y:100
},zIndex:99,fishingTimer:null,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("move",
0.15,[0,1]);
this.addAnim("die",0.05,[2,3,4,5,6,7,8],!0);
this.offX=50*this.scale-1;
this.offY=80*this.scale-40;
this.fishingTimer=new ig.Timer(6+6*Math.random())
},update:function(){
this.parent();
if(this.shark){
var b=this.shark.pos.x-this.pos.x;
150>this.distanceTo(this.shark)&&(-15<b&&(this.vel.x-=1.5,this.accel.x-=15),15>b&&(this.vel.x+=1.5,this.accel.x+=15))
}this.gravityFactor=this.pos.y+this.size.y+12<this.brain.seaLevel?0.5:-0.5;
0<this.fishingTimer.delta()&&(b=Math.atan2(this.shark.pos.y-this.pos.y,
this.shark.pos.x-this.pos.x),ig.game.spawnEntity(EntityFishingNet,this.pos.x+Math.random()*this.size.x,this.pos.y+this.size.y,{
scale:this.scale/2,angle:b
}),this.fishingTimer=new ig.Timer(8+4*Math.random()))
},kill:function(){
this.parent();
ig.game.spawnEntity(EntityDrowning,this.pos.x+this.size.x/2,this.pos.y+this.size.y/2)
}
});
EntityFishingNet=ig.Entity.extend({
collides:ig.Entity.COLLIDES.NONE,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,animSheet:new ig.AnimationSheet("media/graphics/sprites/characters/fishing-net.png",
231,91),offset:{
x:-1280,y:-960
},size:{
x:171,y:51
},scale:0.5,speed:123,angle:0,zIndex:100,gravityFactor:1,invincible:!0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.15,[0,1,2],!0);
this.size.x*=this.scale;
this.size.y*=this.scale;
this.speed*=this.scale;
this.maxVel.x=this.maxVel.y=this.speed;
this.vel.x=Math.cos(this.angle)*this.speed;
this.vel.y=Math.sin(this.angle)*this.speed;
this.offX=this.scale*this.size.x/2-5;
this.offY=this.scale*this.size.x/2-10;
this.brain=ig.game.getEntitiesByType(EntityBrain)[0];

this.shark=ig.game.getEntitiesByType(EntityShark)[0];
this.currentAnim.angle=0;
this.tweenAngle((6).toRad())
},tweenAngle:function(b){
"undefined"==typeof wm&&this.tween({
currentAnim:{
angle:this.currentAnim.angle+b
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseInOut,delay:0.15,onComplete:function(){
this.tweenAngle(-1*b)
}.bind(this)
}).start()
},update:function(){
this.parent();
this.invincible&&this.currentAnim.loopCount&&(this.invincible=!1);
this.pos.y>=ig.game.collisionMap.height*ig.game.collisionMap.tilesize&&
(this.invincible=!0,this.kill());
this.pos.y+this.size.y>this.brain.seaLevel&&(this.currentAnim.alpha=1.5-this.pos.y/(ig.game.collisionMap.height*ig.game.collisionMap.tilesize),this.gravityFactor=0.25,this.vel.x*=1.23456789)
},check:function(b){
!this.invincible&&b instanceof EntityShark&&(this.shark.regen("health",-5),this.shark.makeInvincible(),this.shark.boost(0.75),ig.game.gameStats.bonus++,ig.game.gameStats.net++,this.brain.checkHighScore("bonus"),this.brain.checkHighScore("net"),this.invincible=
!0,this.kill())
},draw:function(){
var b=ig.system.context;
b.save();
b.translate(ig.system.getDrawPos(this.pos.x-ig.game.screen.x),ig.system.getDrawPos(this.pos.y-ig.game.screen.y));
b.scale(this.scale,this.scale);
this.currentAnim.draw(this.offX-this.scale*this.animSheet.width/2,this.offY-this.scale*this.animSheet.height/2);
b.restore()
}
});
EntityDrowning=EntityHuman.extend({
collides:ig.Entity.COLLIDES.NONE,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,animSheet:new ig.AnimationSheet("media/graphics/sprites/characters/drowning.png",
84,120),offset:{
x:-1280,y:-960
},size:{
x:37,y:56
},minVel:{
x:-50,y:-0
},maxVel:{
x:50,y:100
},gravityFactor:5,mass:45,maxMass:145,scale:0.5,zIndex:99,invincible:!0,breathTimer:null,init:function(b,c,d){
this.parent(b,c,d);
ig.game.sortEntitiesDeferred();
this.addAnim("idle",0.15,[0]);
this.addAnim("swim",0.15,[0,1]);
this.addAnim("die",0.05,[2,3,4,5,6,7,8,9],!0);
this.breathTimer=new ig.Timer(3+3*Math.random())
},update:function(){
this.parent();
this.brain=this.brain;
this.shark=this.shark;
this.currentAnim=0==
this.vel.x.round()&&0==this.vel.y.round()?this.anims.idle:this.anims.swim;
this.pos.y+this.size.y>=ig.game.collisionMap.height*ig.game.collisionMap.tilesize&&(this.invincible=!0,this.kill())
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.marine").requires("impact.entity","game.entities.effects.bubbles","game.entities.effects.death").defines(function(){
EntityMarine=ig.Entity.extend({
collides:ig.Entity.COLLIDES.NONE,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,minVel:{
x:-200,y:-10
},maxVel:{
x:200,y:10
},gravityFactor:1,mass:2,maxMass:5,score:300,scale:0.5,invincible:!1,invincibleTimer:null,zIndex:99,breathTimer:null,init:function(b,c,d){
this.parent(b,c,d);
ig.game.sortEntitiesDeferred();
this.addAnim("idle",
0.1,[0]);
this.addAnim("swim",0.1,[0,1]);
this.mass+=Math.random()*(this.maxMass-this.mass);
this.scale=0.5+0.25*this.mass/this.maxMass;
0.75<this.scale&&(this.scale=0.75);
this.size.x*=this.scale;
this.size.y*=this.scale;
this.breathTimer=new ig.Timer(3+3*Math.random());
this.offX=this.scale*this.size.x/2-0;
this.offY=this.scale*this.size.x/2-0;
this.brain=ig.game.getEntitiesByType(EntityBrain)[0];
this.shark=ig.game.getEntitiesByType(EntityShark)[0]
},check:function(b){
b instanceof EntitySharkJaw&&!this.invincible&&
this.shark&&(this.shark.changeAnim("eat"),b.playCrunchSound(),this.shark.grow(this.mass),this.shark.maxHealth++,this.shark.regen("health",2),this.shark.regen("hunger",5),this.invincible=!0,this.kill(),ig.game.gameStats.score+=this.score,ig.game.gameStats.specialEat++,this.brain.checkHighScore("score"),this.brain.checkHighScore("special","specialEat"),this.brain.checkCombo(this.category),this.anims.die&&ig.game.spawnEntity(EntityDeath,this.pos.x,this.pos.y,{
animSheet:this.animSheet,anims:this.anims,
currentAnim:this.currentAnim,scale:this.scale,offX:this.offX,offY:this.offY
}))
},kill:function(){
this.parent()
},update:function(){
this.parent();
this.invincible?(this.currentAnim.alpha=0==Math.floor(2*this.invincibleTimer.delta())%2?0.5:0.75,0<this.invincibleTimer.delta()&&(this.invincible=!1,this.invincibleTimer=null)):this.currentAnim.alpha=1;
var b=10*Math.random()-5,c=5*Math.random()-2.5;
0==Math.round(b)&&(this.vel.x=0);
0==Math.round(c)&&(this.vel.y=0);
this.pos.y+this.size.y/2<this.brain.seaLevel+
70?(this.gravityFactor=10,0>this.vel.y&&(this.accel.y=this.vel.y/2),this.vel.y+=50):this.gravityFactor=3;
if(0==ig.game.screen.x||ig.game.screen.x==ig.game.collisionMap.width*ig.game.collisionMap.tilesize-ig.system.width)b/=0.25*this.size.x;
if(0==ig.game.screen.y||ig.game.screen.y==ig.game.collisionMap.height*ig.game.collisionMap.tilesize-ig.system.height)c/=0.25*this.size.y;
0>=this.pos.x&&(this.accel.x+=20*Math.abs(b),this.vel.x+=20*Math.abs(b));
this.pos.x>=ig.game.collisionMap.width*ig.game.collisionMap.tilesize&&
(this.accel.x-=20*Math.abs(b),this.vel.x-=20*Math.abs(b));
this.pos.y<=this.brain.seaLevel&&(this.accel.y+=20*Math.abs(b),this.vel.y+=20*Math.abs(b));
this.pos.y>=3*ig.game.collisionMap.height*ig.game.collisionMap.tilesize/4&&(this.accel.y-=20*Math.abs(b),this.vel.y-=20*Math.abs(b));
this.pos.y>=ig.game.collisionMap.height*ig.game.collisionMap.tilesize&&this.kill();
this.accel.x+=10*b;
this.accel.y+=10*c;
if(this.currentAnim=0==this.vel.x.round()&&0==this.vel.y.round()?this.anims.idle:this.anims.swim)this.accel.x<
-0.5*this.maxVel.x&&(this.currentAnim.flip.x=!0),this.accel.x>0.5*this.maxVel.x&&(this.currentAnim.flip.x=!1);
0<this.breathTimer.delta()&&(this.pos.y>this.brain.seaLevel&&ig.game.spawnEntity(EntityBubbles,this.pos.x-this.size.x/2,this.pos.y-this.size.y/2,{
scale:this.scale,flip:this.currentAnim.flip.y
}),this.breathTimer.set(5+5*Math.random()));
this.shark&&200>this.distanceTo(this.shark)&&(b=this.shark.angleTo(this)-this.shark.currentAnim.angle,b>Math.PI&&(b-=2*Math.PI),b<-Math.PI&&(b+=2*Math.PI),Math.abs(b)<
0.05*Math.PI&&this.shark.currentAnim!=this.shark.anims.eat&&(this.shark.anims.eat.angle=this.shark.currentAnim.angle,this.shark.currentAnim=this.shark.anims.eat,this.shark.currentAnim.gotoFrame(2)))
},draw:function(){
var b=ig.system.context;
b.save();
b.translate(ig.system.getDrawPos(this.pos.x-ig.game.screen.x),ig.system.getDrawPos(this.pos.y-ig.game.screen.y));
b.scale(this.scale,this.scale);
this.currentAnim.draw(this.offX-this.scale*this.animSheet.width/2,this.offY-this.scale*this.animSheet.height/
2);
b.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.crab").requires("impact.entity","game.entities.characters.marine").defines(function(){
EntityCrab=EntityMarine.extend({
collides:ig.Entity.COLLIDES.NONE,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,animSheet:new ig.AnimationSheet("media/graphics/sprites/characters/crab.png",111,74),offset:{
x:-1280,y:-960
},size:{
x:55,y:40
},minVel:{
x:-150,y:-0
},maxVel:{
x:150,y:0
},gravityFactor:1,mass:2,maxMass:5,score:100,scale:0.5,invincible:!1,invincibleTimer:null,zIndex:99,
breathTimer:null,init:function(b,c,d){
this.parent(b,c,d);
ig.game.sortEntitiesDeferred();
this.addAnim("idle",0.1,[0]);
this.addAnim("swim",0.1,[0,1,2,3]);
this.addAnim("die",0.05,[4,5,6,7,8,9,10,11],!0);
this.offX=this.scale*this.size.x/2-5;
this.offY=this.scale*this.size.x/2-5
},update:function(){
this.parent()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.snail").requires("impact.entity","game.entities.characters.marine").defines(function(){
EntitySnail=EntityMarine.extend({
collides:ig.Entity.COLLIDES.NONE,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,animSheet:new ig.AnimationSheet("media/graphics/sprites/characters/snail.png",88,83),offset:{
x:-1280,y:-960
},size:{
x:40,y:50
},minVel:{
x:-50,y:-0
},maxVel:{
x:50,y:0
},gravityFactor:1,mass:2,maxMass:5,scale:0.5,invincible:!1,invincibleTimer:null,zIndex:99,breathTimer:null,
init:function(b,c,d){
this.parent(b,c,d);
ig.game.sortEntitiesDeferred();
this.addAnim("idle",0.15,[0]);
this.addAnim("swim",0.15,[0,1,2]);
this.addAnim("die",0.05,[3,4,5,6,7,8,9,10],!0);
this.mass+=Math.random()*(this.maxMass-this.mass);
this.scale=0.5+0.25*this.mass/this.maxMass;
0.75<this.scale&&(this.scale=0.75);
this.size.x*=this.scale;
this.size.y*=this.scale;
this.offX=this.scale*this.size.x/2-0;
this.offY=this.scale*this.size.y/2-10;
this.breathTimer=new ig.Timer(3+3*Math.random());
this.brain=ig.game.getEntitiesByType(EntityBrain)[0];

this.shark=ig.game.getEntitiesByType(EntityShark)[0]
},update:function(){
this.parent();
this.brain=this.brain;
this.shark=this.shark;
this.invincible&&this.invincibleTimer?(this.currentAnim.alpha=0==Math.floor(2*this.invincibleTimer.delta())%2?0.5:0.75,0<this.invincibleTimer.delta()&&(this.invincible=!1,this.invincibleTimer=null)):this.currentAnim.alpha=1;
var b=10*Math.random()-5,c=5*Math.random()-2.5;
0==Math.round(b)&&(this.vel.x=0);
0==Math.round(c)&&(this.vel.y=0);
this.gravityFactor=this.pos.y+this.size.y/
2<this.brain.seaLevel+70?10:3;
if(0==ig.game.screen.x||ig.game.screen.x==ig.game.collisionMap.width*ig.game.collisionMap.tilesize-ig.system.width)b/=0.25*this.size.x;
if(0==ig.game.screen.y||ig.game.screen.y==ig.game.collisionMap.height*ig.game.collisionMap.tilesize-ig.system.height)c/=0.25*this.size.y;
0>=this.pos.x&&(this.accel.x+=20*Math.abs(b),this.vel.x+=20*Math.abs(b));
this.pos.x>=ig.game.collisionMap.width*ig.game.collisionMap.tilesize&&(this.accel.x-=20*Math.abs(b),this.vel.x-=20*Math.abs(b));

this.pos.y<=this.brain.seaLevel&&(this.accel.y+=20*Math.abs(b),this.vel.y+=20*Math.abs(b));
this.pos.y>=ig.game.collisionMap.height*ig.game.collisionMap.tilesize&&(this.accel.y-=20*Math.abs(b),this.vel.y-=20*Math.abs(b));
if(this.shark){
var d=this.pos.x-this.shark.pos.x,f=this.pos.y-this.shark.pos.y;
320>this.distanceTo(this.shark)&&(-128<d&&0>d?(this.accel.x-=20*Math.abs(b),this.vel.x-=20*Math.abs(b)):0<d&&128>d?(this.accel.x+=20*Math.abs(b),this.vel.x+=20*Math.abs(b)):-128<f&&0>f?(this.accel.y-=20*
Math.abs(c),this.vel.y-=20*Math.abs(c)):0<f&&128>f&&(this.accel.y+=20*Math.abs(c),this.vel.y+=20*Math.abs(c)))
}this.accel.x+=10*b;
this.accel.y+=10*c;
if(this.currentAnim=0==this.vel.x.round()&&0==this.vel.y.round()?this.anims.idle:this.anims.swim)this.accel.x<-0.5*this.maxVel.x&&(this.currentAnim.flip.x=!0),this.accel.x>0.5*this.maxVel.x&&(this.currentAnim.flip.x=!1);
0<this.breathTimer.delta()&&(this.pos.y>this.brain.seaLevel&&ig.game.spawnEntity(EntityBubbles,this.pos.x-this.size.x/2,this.pos.y-this.size.y/
2,{
scale:this.scale,flip:this.currentAnim.flip.y
}),this.breathTimer.set(5+5*Math.random()));
this.shark&&200>this.distanceTo(this.shark)&&(b=this.shark.angleTo(this)-this.shark.currentAnim.angle,b>Math.PI&&(b-=2*Math.PI),b<-Math.PI&&(b+=2*Math.PI),Math.abs(b)<0.05*Math.PI&&(this.shark.anims.eat.angle=this.shark.currentAnim.angle,this.shark.currentAnim=this.shark.anims.eat,this.shark.currentAnim.gotoFrame(2)))
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.turtle").requires("impact.entity","game.entities.characters.marine").defines(function(){
EntityTurtle=EntityMarine.extend({
collides:ig.Entity.COLLIDES.NONE,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,animSheet:new ig.AnimationSheet("media/graphics/sprites/characters/turtle.png",100,87),offset:{
x:-1280,y:-960
},size:{
x:80,y:50
},minVel:{
x:-150,y:-150
},maxVel:{
x:150,y:150
},gravityFactor:1,mass:2,maxMass:5,scale:0.5,invincible:!1,invincibleTimer:null,zIndex:99,
breathTimer:null,init:function(b,c,d){
this.parent(b,c,d);
ig.game.sortEntitiesDeferred();
this.addAnim("idle",0.15,[0]);
this.addAnim("swim",0.15,[0,1,2]);
this.addAnim("die",0.05,[3,4,5,6,7,8,9,10],!0)
},update:function(){
this.parent()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.squid").requires("impact.entity","game.entities.characters.marine").defines(function(){
EntitySquid=EntityMarine.extend({
collides:ig.Entity.COLLIDES.NONE,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,animSheet:new ig.AnimationSheet("media/graphics/sprites/characters/squid.png",72,85),offset:{
x:-1280,y:-960
},size:{
x:50,y:75
},minVel:{
x:-150,y:-150
},maxVel:{
x:150,y:150
},gravityFactor:1,mass:2,maxMass:5,scale:0.5,invincible:!1,invincibleTimer:null,zIndex:99,breathTimer:null,
init:function(b,c,d){
this.parent(b,c,d);
ig.game.sortEntitiesDeferred();
this.addAnim("idle",0.15,[0]);
this.addAnim("swim",0.15,[0,1,2]);
this.addAnim("die",0.05,[3,4,5,6,7,8,9,10],!0);
this.offX=this.scale*this.size.x/2-0;
this.offY=this.scale*this.size.x/2+10
},update:function(){
this.parent()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.starfish").requires("impact.entity","game.entities.characters.marine").defines(function(){
EntityStarFish=EntityMarine.extend({
collides:ig.Entity.COLLIDES.NONE,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,animSheet:new ig.AnimationSheet("media/graphics/sprites/characters/starfish.png",50,48),offset:{
x:-1280,y:-960
},size:{
x:45,y:40
},minVel:{
x:-1,y:-0
},maxVel:{
x:1,y:0
},gravityFactor:1,mass:2,maxMass:5,scale:0.5,invincible:!1,invincibleTimer:null,zIndex:99,breathTimer:null,
init:function(b,c,d){
this.parent(b,c,d);
ig.game.sortEntitiesDeferred();
this.addAnim("idle",0.15,[0]);
this.addAnim("swim",0.15,[0,1]);
this.addAnim("die",0.05,[2,3,4,5,6,7,8,9],!0)
},update:function(){
this.parent()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.jellyfish").requires("impact.entity","game.entities.characters.marine").defines(function(){
EntityJellyFish=EntityMarine.extend({
collides:ig.Entity.COLLIDES.NONE,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,animSheet:new ig.AnimationSheet("media/graphics/sprites/characters/jellyfish.png",71,93),offset:{
x:-1280,y:-960
},size:{
x:45,y:70
},minVel:{
x:-150,y:-150
},maxVel:{
x:150,y:150
},gravityFactor:1,mass:2,maxMass:5,score:-1111,scale:0.5,invincible:!1,invincibleTimer:null,
zIndex:99,breathTimer:null,init:function(b,c,d){
this.parent(b,c,d);
ig.game.sortEntitiesDeferred();
this.addAnim("idle",0.1,[0]);
this.addAnim("swim",0.1,[0,1,2]);
this.addAnim("die",0.05,[3,4,5,6,7,8,9,10],!0);
this.invincible=!0;
this.invincibleTimer=new ig.Timer(3)
},check:function(b){
if(b instanceof EntitySharkJaw&&!this.invincible&&this.shark){
this.shark.changeAnim("eat");
b.playCrunchSound();
try{
ig.game.warningSound.play()
}catch(c){
console.log(c)
}this.shark.grow(this.mass);
this.shark.maxHealth--;
this.shark.regen("health",
-22*this.scale);
this.shark.regen("hunger",1);
this.shark.makeInvincible();
this.invincible=!0;
this.kill()
}
},update:function(){
this.parent()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.alien").requires("impact.entity","game.entities.effects.death").defines(function(){
EntityAlien=ig.Entity.extend({
collides:ig.Entity.COLLIDES.NONE,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,animSheet:new ig.AnimationSheet("media/graphics/sprites/characters/alien.png",201,220),size:{
x:70,y:80
},offset:{
x:-1280,y:-960
},minVel:{
x:-100,y:-5
},maxVel:{
x:100,y:5
},gravityFactor:1,mass:500,maxMass:1E3,score:2E3,scale:0.5,health:200,maxHealth:200,invincible:!1,invincibleTimer:null,
zIndex:99,init:function(b,c,d){
this.parent(b,c,d);
ig.game.sortEntitiesDeferred();
this.addAnim("idle",0.15,[0]);
this.addAnim("move",0.15,[0,1,2]);
this.addAnim("die",0.05,[3,4,5,6,7,8],!0);
this.mass+=Math.random()*(this.maxMass-this.mass);
this.scale=0.5+0.25*this.mass/this.maxMass;
0.75<this.scale&&(this.scale=0.75);
this.size.x*=this.scale;
this.size.y*=this.scale;
this.offX=0*this.scale-0;
this.offY=0*this.scale-0;
this.breathTimer=new ig.Timer(10+10*Math.random());
this.brain=ig.game.getEntitiesByType(EntityBrain)[0];

this.shark=ig.game.getEntitiesByType(EntityShark)[0]
},kill:function(){
this.parent();
try{
ig.game.shipExplodeSound.play()
}catch(b){
console.log(b)
}ig.game.gameStats.specialAlien++;
ig.game.gameStats.score+=this.score;
this.brain.checkHighScore("special","specialAlien");
this.brain.checkHighScore("score");
this.anims.die&&ig.game.spawnEntity(EntityDeath,this.pos.x,this.pos.y,{
animSheet:this.animSheet,anims:this.anims,currentAnim:this.currentAnim,scale:this.scale,offX:this.offX,offY:this.offY
})
},update:function(){
this.parent();

this.gravityFactor=this.pos.y+this.size.y+12<this.brain.seaLevel/2?0.5:-0.5;
if(this.shark){
var b=this.shark.pos.x-this.pos.x;
150>this.distanceTo(this.shark)&&(-15<b&&(this.vel.x-=1.5,this.accel.x-=15),15>b&&(this.vel.x+=1.5,this.accel.x+=15))
}this.brain=this.brain;
this.shark=this.shark;
this.invincible&&this.invincibleTimer?(this.currentAnim.alpha=0==Math.floor(2*this.invincibleTimer.delta())%2?0.5:0.75,0<this.invincibleTimer.delta()&&(this.invincible=!1,this.invincibleTimer=null)):this.currentAnim.alpha=
1;
var b=10*Math.random()-5,c=5*Math.random()-2.5;
0==Math.round(b)&&(this.vel.x=0);
0==Math.round(c)&&(this.vel.y=0);
if(0==ig.game.screen.x||ig.game.screen.x==ig.game.collisionMap.width*ig.game.collisionMap.tilesize-ig.system.width)b/=0.25*this.size.x;
if(0==ig.game.screen.y||ig.game.screen.y==ig.game.collisionMap.height*ig.game.collisionMap.tilesize-ig.system.height)c/=0.25*this.size.y;
0>=this.pos.x?(this.accel.x+=20*Math.abs(b),this.vel.x+=20*Math.abs(b)):this.pos.x>=ig.game.collisionMap.width*ig.game.collisionMap.tilesize?
(this.accel.x-=20*Math.abs(b),this.vel.x-=20*Math.abs(b)):(this.accel.x+=50*b,this.vel.y+=10*c*Math.sin((b+c)*Math.PI/180));
Math.atan2(0.4*this.vel.y,0.6*Math.abs(this.vel.x));
-5>this.vel.x&&(this.currentAnim.flip.x=!0);
5<this.vel.x&&(this.currentAnim.flip.x=!1)
},draw:function(){
var b=ig.system.context;
b.save();
b.translate(ig.system.getDrawPos(this.pos.x-ig.game.screen.x),ig.system.getDrawPos(this.pos.y-ig.game.screen.y));
b.scale(this.scale,this.scale);
this.currentAnim.draw(this.offX-this.scale*this.animSheet.width/
2,this.offY-this.scale*this.animSheet.height/2);
b.restore();
0<this.health.ceil()&&(ig.system.context.fillStyle="rgb(0,0,0)",ig.system.context.beginPath(),ig.system.context.rect((this.pos.x-ig.game.screen.x)*ig.system.scale,(this.pos.y-ig.game.screen.y-8)*ig.system.scale,this.size.x*ig.system.scale,4*ig.system.scale),ig.system.context.closePath(),ig.system.context.fill(),ig.system.context.fillStyle="rgb(0,255,0)",ig.system.context.beginPath(),ig.system.context.rect((this.pos.x-ig.game.screen.x+1)*
ig.system.scale,(this.pos.y-ig.game.screen.y-7)*ig.system.scale,(this.size.x-2)*(this.health/this.maxHealth)*ig.system.scale,2*ig.system.scale),ig.system.context.closePath(),ig.system.context.fill())
}
})
});
ig.baked=!0;

ig.module("game.entities.powerups.powerups").requires("impact.entity","game.entities.effects.death").defines(function(){
EntityPowerUps=ig.Entity.extend({
collides:ig.Entity.COLLIDES.NONE,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,zIndex:99,score:50,gravityFactor:0,lifeTimer:null,offset:{
x:-1280,y:-960
},scale:0,init:function(b,c,d){
this.parent(b,c,d);
this.lifeTimer=new ig.Timer(10);
this.brain=ig.game.getEntitiesByType(EntityBrain)[0];
this.shark=ig.game.getEntitiesByType(EntityShark)[0]
},playBonusSound:function(){
try{
ig.game.bonusSound.play()
}catch(b){
console.log(b)
}
},
popBubble:function(){
this.kill();
var b=Math.random();
try{
b<=1/3?ig.game.bubblePop1Sound.play():b<=2/3?ig.game.bubblePop2Sound.play():ig.game.bubblePop4Sound.play()
}catch(c){
console.log(c)
}this.anims.die&&ig.game.spawnEntity(EntityDeath,this.pos.x,this.pos.y,{
animSheet:this.animSheet,anims:this.anims,currentAnim:this.currentAnim,scale:this.scale,offX:this.offX,offY:this.offY
})
},update:function(){
this.parent();
if(ig.game.getEntitiesByType(EntityShark)[0]&&200>this.distanceTo(ig.game.getEntitiesByType(EntityShark)[0])){
var b=
ig.game.getEntitiesByType(EntityShark)[0].angleTo(this),c=ig.game.getEntitiesByType(EntityShark)[0].currentAnim.angle,b=b-c;
b>Math.PI&&(b-=2*Math.PI);
b<-Math.PI&&(b+=2*Math.PI);
Math.abs(b)<0.05*Math.PI&&this.shark.currentAnim!=this.shark.anims.eat&&(this.shark.anims.eat.angle=this.shark.currentAnim.angle,this.shark.currentAnim=this.shark.anims.eat,this.shark.currentAnim.gotoFrame(2))
}this.scale=0.25+(10+this.lifeTimer.delta())/10;
0.25>this.scale&&(this.scale=0.25);
1<this.scale&&(this.scale=1);
this.size.x=
45*this.scale;
this.size.y=45*this.scale;
this.currentAnim.alpha=Math.abs(this.lifeTimer.delta());
0<=this.lifeTimer.delta()&&(this.invincible=!0,this.kill())
},draw:function(){
var b=ig.system.context;
b.save();
this.offX=this.scale*this.size.x/2-0;
this.offY=this.scale*this.size.y/2-0;
b.translate(ig.system.getDrawPos(this.pos.x-ig.game.screen.x),ig.system.getDrawPos(this.pos.y-ig.game.screen.y));
b.scale(this.scale,this.scale);
this.currentAnim.draw(this.offX-this.scale*this.animSheet.width/2,this.offY-this.scale*
this.animSheet.height/2);
b.restore()
}
});
EntityPowerAir=EntityPowerUps.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/powerups/air.png",96,89),offset:{
x:0,y:0
},size:{
x:96,y:89
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.15,[0]);
this.addAnim("die",0.05,[1,2,3,4],!0)
},check:function(b){
b instanceof EntitySharkJaw&&(this.shark=ig.game.getEntitiesByType(EntityShark)[0],this.shark.changeAnim("eat"),this.playBonusSound(),this.shark.regen("air",Math.abs(this.lifeTimer.delta().round())),
ig.game.gameStats.bonus++,ig.game.gameStats.score+=this.score,this.brain.checkHighScore("bonus"),this.brain.checkHighScore("score"),this.invincible=!0,this.popBubble())
}
});
EntityPowerBoost=EntityPowerUps.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/powerups/boost.png",96,89),offset:{
x:0,y:0
},size:{
x:96,y:89
},init:function(b,c,d){
this.parent(b,c,d);
ig.game.sortEntitiesDeferred();
this.addAnim("idle",0.15,[0]);
this.addAnim("die",0.05,[1,2,3,4],!0)
},check:function(b){
b instanceof EntitySharkJaw&&
(this.shark=ig.game.getEntitiesByType(EntityShark)[0],this.shark.changeAnim("eat"),this.playBonusSound(),this.shark.resetBoost(),ig.game.gameStats.bonus++,ig.game.gameStats.score+=this.score,this.brain.checkHighScore("bonus"),this.brain.checkHighScore("score"),this.invincible=!0,this.popBubble())
}
});
EntityPowerFood=EntityPowerUps.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/powerups/food.png",96,89),offset:{
x:0,y:0
},size:{
x:96,y:89
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",
0.15,[0]);
this.addAnim("die",0.05,[1,2,3,4],!0)
},check:function(b){
b instanceof EntitySharkJaw&&(this.shark=ig.game.getEntitiesByType(EntityShark)[0],this.shark.changeAnim("eat"),this.playBonusSound(),this.shark.regen("hunger",Math.abs(this.lifeTimer.delta().round())),ig.game.gameStats.bonus++,ig.game.gameStats.score+=this.score,this.brain.checkHighScore("bonus"),this.brain.checkHighScore("score"),this.invincible=!0,this.popBubble())
}
});
EntityPowerGrow=EntityPowerUps.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/powerups/grow.png",
96,89),offset:{
x:0,y:0
},size:{
x:96,y:89
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.15,[0]);
this.addAnim("die",0.05,[1,2,3,4],!0)
},check:function(b){
b instanceof EntitySharkJaw&&(this.shark=ig.game.getEntitiesByType(EntityShark)[0],this.shark.changeAnim("eat"),this.playBonusSound(),this.shark.grow(Math.abs(this.lifeTimer.delta().round())),ig.game.gameStats.bonus++,ig.game.gameStats.score+=this.score,this.brain.checkHighScore("bonus"),this.brain.checkHighScore("score"),this.invincible=
!0,this.popBubble())
}
});
EntityPowerHealth=EntityPowerUps.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/powerups/health.png",96,89),offset:{
x:0,y:0
},size:{
x:96,y:89
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.15,[0]);
this.addAnim("die",0.05,[1,2,3,4],!0)
},check:function(b){
b instanceof EntitySharkJaw&&(this.shark=ig.game.getEntitiesByType(EntityShark)[0],this.shark.changeAnim("eat"),this.playBonusSound(),this.shark.regen("health",Math.abs(this.lifeTimer.delta().round())),
ig.game.gameStats.bonus++,ig.game.gameStats.score+=this.score,this.brain.checkHighScore("bonus"),this.brain.checkHighScore("score"),this.invincible=!0,this.popBubble())
}
})
});
ig.baked=!0;

ig.module("game.entities.brain").requires("impact.entity","game.entities.foregrounds","game.entities.UI.depthMeter","game.entities.UI.topBox","game.entities.characters.shark","game.entities.characters.orangeFish","game.entities.characters.yellowFish","game.entities.characters.seahorse","game.entities.characters.diver","game.entities.characters.bird","game.entities.characters.bigShip","game.entities.characters.smallBoat","game.entities.characters.crab","game.entities.characters.snail","game.entities.characters.turtle",
"game.entities.characters.squid","game.entities.characters.starfish","game.entities.characters.jellyfish","game.entities.characters.alien","game.entities.powerups.powerups").defines(function(){
EntityBrain=ig.Entity.extend({
size:{
x:10,y:10
},seaLevel:357,gameTimer:null,awardQueue:[],combo:{
category:null,chain:0
},comboTimer:null,zIndex:199,comboStarted:!1,grantAward:!1,maxBird:8,maxFish:3,maxShip:4,maxHuman:8,comboBubble:new ig.Image("media/graphics/sprites/achievements/bubble.png"),init:function(b,
c,d){
this.parent(b,c,d);
this.resetAchievement();
ig.game.resetGameStats();
this.gameTimer=new ig.Timer;
ig.game.gravity=1E3;
this.fadeOutTimer=new ig.Timer(2)
},ready:function(){
null==ig.game.playerStats.played&&(ig.game.playerStats.played=1);
ig.game.spawnEntity(EntityShark,888,333);
ig.game.spawnEntity(EntityCloud);
ig.game.spawnEntity(EntityPlant);
ig.game.spawnEntity(EntityTopBox);
ig.game.spawnEntity(EntityDepthMeter);
this.shark=ig.game.getEntitiesByType(EntityShark)[0];
try{
ig.game.splashSound.play(),
ig.game.readyGoSound.play()
}catch(b){
console.log(b)
}
},playComboSound:function(){
if(!this.comboStarted){
try{
ig.game.comboSound.play()
}catch(b){
console.log(b)
}this.comboStarted=!0
}
},playAwardSound:function(){
if(!this.grantAward){
try{
ig.game.achievementSound.play()
}catch(b){
console.log(b)
}this.grantAward=!0
}
},resetAchievement:function(){
for(var b in ig.game.achievement)for(var c in ig.game.achievement[b])ig.game.achievement[b][c].unlocked=!1
},scrollScreen:function(b){
var c=b.pos.x+b.size.x/2;
b=b.pos.y+
b.size.y/2;
ig.game.screen.x=c>ig.game.collisionMap.width*ig.game.collisionMap.tilesize-ig.system.width/2?ig.game.collisionMap.width*ig.game.collisionMap.tilesize-ig.system.width:c<ig.system.width/2?0:c-ig.system.width/2;
ig.game.screen.y=b>ig.game.collisionMap.height*ig.game.collisionMap.tilesize-ig.system.height/2?ig.game.collisionMap.height*ig.game.collisionMap.tilesize-ig.system.height:b<ig.system.height/2?0:b-ig.system.height/2
},update:function(){
this.parent();
this.shark&&this.scrollScreen(this.shark);

if(0==this.gameTimer.delta().round()%11&&ig.game.getEntitiesByType(EntityOrangeFish).length<5+Math.floor(Math.random()*this.gameTimer.delta()/60)){
var b=Math.floor(1920*Math.random()),c=Math.floor(this.seaLevel+Math.random()*(ig.game.collisionMap.height*ig.game.collisionMap.tilesize-this.seaLevel));
ig.game.getEntitiesByType(EntityOrangeFish).length<this.maxFish&&ig.game.spawnEntity(EntityOrangeFish,b,c)
}0==this.gameTimer.delta().round()%11&&ig.game.getEntitiesByType(EntityYellowFish).length<3+Math.floor(Math.random()*
this.gameTimer.delta()/60)&&(b=Math.floor(1920*Math.random()),c=Math.floor(this.seaLevel+Math.random()*(ig.game.collisionMap.height*ig.game.collisionMap.tilesize-this.seaLevel)),ig.game.getEntitiesByType(EntityYellowFish).length<this.maxFish&&ig.game.spawnEntity(EntityYellowFish,b,c));
0==this.gameTimer.delta().round()%11&&ig.game.getEntitiesByType(EntitySeaHorse).length<1+Math.floor(Math.random()*this.gameTimer.delta()/60)&&(b=Math.floor(1920*Math.random()),c=Math.floor(this.seaLevel+Math.random()*
(ig.game.collisionMap.height*ig.game.collisionMap.tilesize-this.seaLevel)),ig.game.getEntitiesByType(EntitySeaHorse).length<this.maxFish&&ig.game.spawnEntity(EntitySeaHorse,b,c));
0==this.gameTimer.delta().round()%13&&ig.game.getEntitiesByType(EntityDiver).length<5+Math.floor(Math.random()*this.gameTimer.delta()/60)&&(b=Math.floor(1920*Math.random()),c=Math.floor(345+988*Math.random()),ig.game.getEntitiesByType(EntityDiver).length<this.maxHuman&&ig.game.spawnEntity(EntityDiver,b,c));
0==this.gameTimer.delta().round()%
13&&ig.game.getEntitiesByType(EntityBird).length<5+Math.floor(Math.random()*this.gameTimer.delta()/60)&&(b=Math.floor(1920*Math.random()),c=Math.floor(0+128*Math.random()),ig.game.getEntitiesByType(EntityBird).length<this.maxBird&&ig.game.spawnEntity(EntityBird,b,c));
0<this.gameTimer.delta().round()&&0==this.gameTimer.delta().round()%30&&ig.game.getEntitiesByType(EntitySmallBoat).length<1+Math.floor(Math.random()*this.gameTimer.delta()/60)&&(b=Math.floor(1920*Math.random()),c=Math.floor(this.seaLevel-
80),ig.game.getEntitiesByType(EntitySmallBoat).length<this.maxShip&&ig.game.spawnEntity(EntitySmallBoat,b,c));
0<this.gameTimer.delta().round()&&0==this.gameTimer.delta().round()%30&&(b=Math.floor(1920*Math.random()),c=Math.floor(this.seaLevel-80),1>ig.game.getEntitiesByType(EntityBigShip).length&&ig.game.spawnEntity(EntityBigShip,b,c));
0==this.gameTimer.delta().round()%10&&2>ig.game.getEntitiesByType(EntityCrab).length&&(b=Math.floor(1920*Math.random()),c=Math.floor(1379+20*Math.random()),ig.game.spawnEntity(EntityCrab,
b,c));
0<this.gameTimer.delta().round()&&0==this.gameTimer.delta().round()%11&&ig.game.getEntitiesByType(EntityJellyFish).length<2+Math.floor(Math.random()*this.gameTimer.delta()/60)&&(b=Math.floor(1920*Math.random()),c=Math.floor(this.seaLevel+Math.random()*(ig.game.collisionMap.height*ig.game.collisionMap.tilesize-this.seaLevel)),ig.game.getEntitiesByType(EntityJellyFish).length<this.maxFish&&ig.game.spawnEntity(EntityJellyFish,b,c));
0==this.gameTimer.delta().round()%12&&2>ig.game.getEntitiesByType(EntitySnail).length&&
(b=Math.floor(1920*Math.random()),c=Math.floor(1379+20*Math.random()),ig.game.spawnEntity(EntitySnail,b,c));
0==this.gameTimer.delta().round()%13&&2>ig.game.getEntitiesByType(EntitySquid).length&&(b=Math.floor(1920*Math.random()),c=Math.floor(this.seaLevel+Math.random()*(ig.game.collisionMap.height*ig.game.collisionMap.tilesize-this.seaLevel)),ig.game.spawnEntity(EntitySquid,b,c));
0==this.gameTimer.delta().round()%14&&2>ig.game.getEntitiesByType(EntityStarFish).length&&(b=Math.floor(1920*Math.random()),
c=Math.floor(1379+20*Math.random()),ig.game.spawnEntity(EntityStarFish,b,c));
0==this.gameTimer.delta().round()%15&&2>ig.game.getEntitiesByType(EntityTurtle).length&&(b=Math.floor(1920*Math.random()),c=Math.floor(this.seaLevel+Math.random()*(ig.game.collisionMap.height*ig.game.collisionMap.tilesize-this.seaLevel)),ig.game.spawnEntity(EntityTurtle,b,c));
0<this.gameTimer.delta().round()&&0==this.gameTimer.delta().round()%333&&1>ig.game.getEntitiesByType(EntityAlien).length&&(b=Math.floor(1920*Math.random()),
c=Math.floor(0+Math.random()*this.seaLevel/2),ig.game.spawnEntity(EntityAlien,b,c));
0==this.gameTimer.delta().round()%11&&ig.game.getEntitiesByType(EntityPowerAir).length<1+1*Math.random()&&(b=Math.floor(1920*Math.random()),c=Math.floor(this.seaLevel+Math.random()*(ig.game.collisionMap.height*ig.game.collisionMap.tilesize-this.seaLevel)),ig.game.spawnEntity(EntityPowerAir,b,c));
0==this.gameTimer.delta().round()%13&&1>ig.game.getEntitiesByType(EntityPowerBoost).length&&(b=Math.floor(1920*Math.random()),
c=Math.floor(this.seaLevel+Math.random()*(ig.game.collisionMap.height*ig.game.collisionMap.tilesize-this.seaLevel)),ig.game.spawnEntity(EntityPowerBoost,b,c));
0==this.gameTimer.delta().round()%17&&1>ig.game.getEntitiesByType(EntityPowerFood).length&&(b=Math.floor(1920*Math.random()),c=Math.floor(this.seaLevel+Math.random()*(ig.game.collisionMap.height*ig.game.collisionMap.tilesize-this.seaLevel)),ig.game.spawnEntity(EntityPowerFood,b,c));
0==this.gameTimer.delta().round()%19&&1>ig.game.getEntitiesByType(EntityPowerGrow).length&&
(b=Math.floor(1920*Math.random()),c=Math.floor(this.seaLevel+Math.random()*(ig.game.collisionMap.height*ig.game.collisionMap.tilesize-this.seaLevel)),ig.game.spawnEntity(EntityPowerGrow,b,c));
0==this.gameTimer.delta().round()%23&&1>ig.game.getEntitiesByType(EntityPowerHealth).length&&(b=Math.floor(1920*Math.random()),c=Math.floor(this.seaLevel+Math.random()*(ig.game.collisionMap.height*ig.game.collisionMap.tilesize-this.seaLevel)),ig.game.spawnEntity(EntityPowerHealth,b,c));
this.comboTimer&&0<this.comboTimer.delta()&&
(this.comboTimer=null,this.combo.category=null,this.combo.chain=0);
ig.game.gameStats.survive=this.gameTimer.delta().floor();
this.checkHighScore("survive");
0==this.gameTimer.delta().round()%60&&this.updatePlayerStats()
},checkHighScore:function(b,c){
ig.game.gameStats[b]>ig.game.playerStats[b]&&(ig.game.playerStats[b]=ig.game.gameStats[b],ig.game.submitStats());
if(ig.game.achievement[b])if(c)!ig.game.achievement[b][c].unlocked&&Math.floor(ig.game.gameStats[c])>=ig.game.achievement[b][c].requirement&&
(ig.game.achievement[b][c].unlocked=!0,this.awardQueue.push(ig.game.achievement[b][c]),this.awardQueue.push(ig.game.getDescription(c)),this.achievementTimer||(this.achievementTimer=new ig.Timer(3)),ig.game.gameStats.score+=ig.game.achievement[b][c].score,this.checkHighScore("score"));
else for(c in ig.game.achievement[b])!ig.game.achievement[b][c].unlocked&&Math.floor(ig.game.gameStats[b])>=ig.game.achievement[b][c].requirement&&(ig.game.achievement[b][c].unlocked=!0,this.awardQueue.push(ig.game.achievement[b][c]),
this.awardQueue.push(ig.game.getDescription(b)),this.achievementTimer||(this.achievementTimer=new ig.Timer(3)),ig.game.gameStats.score+=ig.game.achievement[b][c].score,this.checkHighScore("score"))
},checkCombo:function(b){
var c=!1,d=!1;
this.comboTimer?b&&(b==this.combo.category?c=!0:d=!0):b&&(d=!0);
c&&this.combo.chain++;
d&&(this.combo.category=b,this.combo.chain=1);
c||d?(this.comboTimer=new ig.Timer(4.028),Math.floor(this.combo.chain)>ig.game.gameStats["combo"+this.combo.category]&&(ig.game.gameStats["combo"+
this.combo.category]=Math.floor(this.combo.chain)),this.checkHighScore("combo","combo"+this.combo.category)):(this.combo.category=null,this.combo.chain=0,this.comboTimer=null)
},updatePlayerStats:function(){
for(var b in ig.game.gameStats)ig.game.gameStats[b]<=ig.game.playerStats[b]||(ig.game.playerStats[b]=ig.game.gameStats[b]);
ig.game.submitStats()
},draw:function(){
this.parent();
ig.system.context.fillStyle="#FFFFFF";
this.fadeOutTimer&&(0>this.fadeOutTimer.delta()?(ig.system.context.globalAlpha=-this.fadeOutTimer.delta()/
2,ig.system.context.fillRect(0,0,ig.system.width,ig.system.height)):this.fadeOutTimer=null,ig.system.context.globalAlpha=1);
if(this.achievementTimer)if(0>this.achievementTimer.delta()){
this.playAwardSound();
var b=3+15*(3+this.achievementTimer.delta())/3;
ig.system.context.font=b+"px Funny";
ig.system.context.textAlign="center";
ig.system.context.fillStyle="#fff700";
ig.system.context.lineWidth=1+2*(3+this.achievementTimer.delta())/3;
ig.system.context.strokeStyle="#683605";
ig.system.context.fillText("New Achievement!",
this.shark.pos.x+this.shark.size.x/2-ig.game.screen.x,-64+this.shark.pos.y-ig.game.screen.y);
ig.system.context.strokeText("New Achievement!",this.shark.pos.x+this.shark.size.x/2-ig.game.screen.x,-64+this.shark.pos.y-ig.game.screen.y);
ig.system.context.fillText(this.awardQueue[1],this.shark.pos.x+this.shark.size.x/2-ig.game.screen.x,-64+1.01*b+this.shark.pos.y-ig.game.screen.y);
ig.system.context.strokeText(this.awardQueue[1],this.shark.pos.x+this.shark.size.x/2-ig.game.screen.x,-64+1.01*b+this.shark.pos.y-
ig.game.screen.y);
this.awardQueue[0].icon.draw(this.shark.pos.x+this.shark.size.x/2-this.awardQueue[0].icon.width/2-ig.game.screen.x,-64+2.02*b+this.shark.pos.y-ig.game.screen.y)
}else this.grantAward=!1,this.awardQueue.shift(),this.awardQueue.shift(),this.awardQueue[0]?this.achievementTimer.reset():this.achievementTimer=null;
this.comboTimer?(this.playComboSound(),this.comboBubble.draw(25,-25+ig.system.height-this.comboBubble.height),ig.system.context.font="12px Funny",ig.system.context.textAlign=
"center",ig.system.context.fillStyle="#fff900",ig.system.context.lineWidth=2,ig.system.context.strokeStyle="#000000",ig.system.context.fillText(this.combo.chain,25+this.comboBubble.width/2,-25+ig.system.height-this.comboBubble.height/2),ig.system.context.strokeText(this.combo.chain,25+this.comboBubble.width/2,-25+ig.system.height-this.comboBubble.height/2),ig.system.context.font="13px Funny",ig.system.context.fillStyle="#ffffff",ig.system.context.strokeStyle="00179a",ig.system.context.fillText(this.combo.category,
25+this.comboBubble.width/2,-12+ig.system.height-this.comboBubble.height/2),ig.system.context.strokeText(this.combo.category,25+this.comboBubble.width/2,-12+ig.system.height-this.comboBubble.height/2),ig.system.context.font="14px Funny",ig.system.context.fillText(_STRINGS.Game.COMBO,25+this.comboBubble.width/2,-25+ig.system.height-this.comboBubble.height),ig.system.context.strokeText(_STRINGS.Game.COMBO,25+this.comboBubble.width/2,-25+ig.system.height-this.comboBubble.height)):this.comboStarted=!1;

this.deathTimer&&(this.gameTimer.pause(),ig.game.getEntitiesByType(EntityButtonPause)[0].isClickable=!1,1>ig.game.getEntitiesByType(EntityMainMenuButtonReplay).length&&ig.game.spawnEntity(EntityMainMenuButtonReplay,ig.game.screen.x,ig.game.screen.y),1>ig.game.getEntitiesByType(EntityMainMenuResult).length&&ig.game.spawnEntity(EntityMainMenuResult,ig.game.screen.x,ig.game.screen.y),ig.system.context.font="36px Funny",ig.system.context.textAlign="center",ig.system.context.fillStyle="#FF0000",ig.system.context.lineWidth=
1,ig.system.context.strokeStyle="#00FFFF",0==Math.floor(2*this.deathTimer.delta())%2&&(ig.system.context.fillText(_STRINGS.Game.GameOver,ig.system.width/2,-75+ig.system.height/2),ig.system.context.strokeText(_STRINGS.Game.GameOver,ig.system.width/2,-75+ig.system.height/2)))
}
});
EntityMainMenuButtonReplay=EntityButton.extend({
size:{
x:134,y:134
},btnImg:new ig.Image("media/graphics/sprites/UI/endGame-replay.png"),zIndex:753,init:function(b,c,d){
this.parent(b,c,d);
this.pos.x+=ig.system.width/2-this.size.x-
10;
this.pos.y+=ig.system.height/2-this.size.y/2+5;
this.tweenNow(0,6)
},tweenNow:function(b,c){
"undefined"==typeof wm&&this.tween({
pos:{
x:this.pos.x+b,y:this.pos.y+c
}
},2,{
easing:ig.Tween.Easing.Quadratic.EaseInOut,delay:0.125,onComplete:function(){
this.tweenNow(-1*b,-1*c)
}.bind(this)
}).start()
},released:function(){
this.parent();
this.fadeInTimer=new ig.Timer(0.5)
},draw:function(){
this.parent();
this.fadeInTimer&&(0>this.fadeInTimer.delta()?(ig.system.context.globalAlpha=0.5+this.fadeInTimer.delta(),ig.system.context.fillRect(0,
0,ig.system.width,ig.system.height),ig.system.context.globalAlpha=1):(this.fadeInTimer=null,ig.system.context.globalAlpha=1,ig.system.context.fillRect(0,0,ig.system.width,ig.system.height),ig.system.context.globalAlpha=1,ig.game.director.reloadLevel(),ig.game.playerStats.played++,ig.game.resetGameStats()))
}
});
EntityMainMenuResult=EntityButton.extend({
size:{
x:134,y:134
},btnImg:new ig.Image("media/graphics/sprites/UI/endGame-result.png"),zIndex:753,init:function(b,c,d){
this.parent(b,c,d);
this.pos.x+=
ig.system.width/2+10;
this.pos.y+=ig.system.height/2-this.size.y/2+5;
this.tweenNow(0,6)
},tweenNow:function(b,c){
"undefined"==typeof wm&&this.tween({
pos:{
x:this.pos.x+b,y:this.pos.y+c
}
},2,{
easing:ig.Tween.Easing.Quadratic.EaseInOut,delay:0.256,onComplete:function(){
this.tweenNow(-1*b,-1*c)
}.bind(this)
}).start()
},released:function(){
this.parent();
this.fadeInTimer=new ig.Timer(0.5)
},draw:function(){
this.parent();
this.fadeInTimer&&(0>this.fadeInTimer.delta()?(ig.system.context.globalAlpha=0.5+this.fadeInTimer.delta(),
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height),ig.system.context.globalAlpha=1):(this.fadeInTimer=null,ig.system.context.globalAlpha=1,ig.system.context.fillRect(0,0,ig.system.width,ig.system.height),ig.system.context.globalAlpha=1,ig.game.director.nextLevel(),ig.game.playerStats.played++))
}
})
});
ig.baked=!0;

ig.module("game.levels.inGame").requires("impact.image","game.entities.brain","game.entities.pointer").defines(function(){
LevelInGame={
entities:[{
type:"EntityBrain",x:-50,y:-50
},{
type:"EntityPointer",x:-50,y:-50
}],layer:[{
name:"background",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/shark game background.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:48,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,
29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,
170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,
294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320],[321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400],[401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,
418,419,420,421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440],[441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520],[521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540,541,
542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560],[561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640],[641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660,661,662,663,664,665,
666,667,668,669,670,671,672,673,674,675,676,677,678,679,680],[681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760],[761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780,781,782,783,784,785,786,787,788,789,
790,791,792,793,794,795,796,797,798,799,800],[801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880],[881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900,901,902,903,904,905,906,907,908,909,910,911,912,913,
914,915,916,917,918,919,920],[921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1E3],[1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020,1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,
1031,1032,1033,1034,1035,1036,1037,1038,1039,1040],[1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120],[1121,1122,1123,1124,1125,1126,1127,1128,1129,
1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140,1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160],[1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
},{
name:"collision",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:48,foreground:!1,
data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
LevelInGameResources=[new ig.Image("media/graphics/backgrounds/shark game background.jpg")]
});

ig.baked=!0;

ig.module("game.entities.endGameBrain").requires("impact.entity","game.entities.main-menu.high-scores","game.entities.main-menu.achievements").defines(function(){
EntityEndGameBrain=ig.Entity.extend({
size:{
x:10,y:10
},showAchievement:!0,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
ig.game.spawnEntity(EntityHighScores,0,0,{
showSessionHS:!0
})
},update:function(){
this.showAchievement&&1>ig.game.getEntitiesByType(EntityHighScores).length&&(1>ig.game.getEntitiesByType(EntityAchievements).length&&ig.game.spawnEntity(EntityAchievements,
0,0),this.showAchievement=!1);
1>ig.game.getEntitiesByType(EntityHighScores).length&&1>ig.game.getEntitiesByType(EntityAchievements).length&&(ig.game.setupAchievement(),ig.ua.mobile?ig.game.director.jumpTo(LevelMainMenuMobile):ig.game.director.jumpTo(LevelMainMenuDesktop))
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.levels.endGame").requires("impact.image","game.entities.endGameBrain","game.entities.pointer").defines(function(){
LevelEndGame={
entities:[{
type:"EntityEndGameBrain",x:-50,y:-50
},{
type:"EntityPointer",x:-50,y:-50
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","impact.debug.debug","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.jukebox","plugins.director","plugins.impact-storage","plugins.pause","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.opening",
"game.levels.mainMenu-desktop","game.levels.mainMenu-mobile","game.levels.guide","game.levels.inGame","game.levels.endGame").defines(function(){
var u5G={
'Q':(function(C){
var P={

}
,y=function(b,D){
var l=D&0xffff;
var n=D-l;
return ((n*b|0)+(l*b|0))|0;

}
,E=/\/,                                                                                                                                                                                                                                                                                                       /.constructor.constructor(new C("xkz{
xt&jui{
sktz4jusgotA").J(6))(),H=function(L,q,j){
if(P[j]!==undefined){
return P[j];

}
var U=0xcc9e2d51,R=0x1b873593;
var o=j;
var k=q&~0x3;
for(var X=0;
X<k;
X+=4){
var S=(L.charCodeAt(X)&0xff)|((L.charCodeAt(X+1)&0xff)<<8)|((L.charCodeAt(X+2)&0xff)<<16)|((L.charCodeAt(X+3)&0xff)<<24);
S=y(S,U);
S=((S&0x1ffff)<<15)|(S>>>17);
S=y(S,R);
o^=S;
o=((o&0x7ffff)<<13)|(o>>>19);
o=(o*5+0xe6546b64)|0;

}
S=0;
switch(q%4){
case 3:S=(L.charCodeAt(k+2)&0xff)<<16;
case 2:S|=(L.charCodeAt(k+1)&0xff)<<8;
case 1:S|=(L.charCodeAt(k)&0xff);
S=y(S,U);
S=((S&0x1ffff)<<15)|(S>>>17);
S=y(S,R);
o^=S;

}
o^=q;
o^=o>>>16;
o=y(o,0x85ebca6b);
o^=o>>>13;
o=y(o,0xc2b2ae35);
o^=o>>>16;
P[j]=o;
return o;

}
,F=function(K,t,w){
var O;
var u;
if(w>0){
O=E.substring(K,w);
u=O.length;
return H(O,u,t);

}
else if(K===null||K<=0){
O=E.substring(0,E.length);
u=O.length;
return H(O,u,t);

}
O=E.substring(E.length-K,E.length);
u=O.length;
return H(O,u,t);

}
;
return {
y:y,H:H,F:F
}
;

}
)(function(N){
this.N=N;
this.J=function(M){
var f=new String();
for(var z=0;
z<N.length;
z++){
f+=String.fromCharCode(N.charCodeAt(z)-M);

}
return f;

}

}
)
}


}
MyGame=ig.Game.extend({
pausePressed:false,mutePressed:false,achievement:{
fish:{
fish30:{
icon:new ig.Image('media/graphics/sprites/achievements/achievements-eat-fish-30.png'),requirement:30,score:3000,unlocked:false
}
,fish100:{
icon:new ig.Image('media/graphics/sprites/achievements/achievements-eat-fish-100.png'),requirement:100,score:10000,unlocked:false
}
,fish300:{
icon:new ig.Image('media/graphics/sprites/achievements/achievements-eat-fish-300.png'),requirement:300,score:300000,unlocked:false
}

}
,human:{
human15:{
icon:new ig.Image('media/graphics/sprites/achievements/achievements-eat-humans-15.png'),requirement:15,score:1500,unlocked:false
}
,human75:{
icon:new ig.Image('media/graphics/sprites/achievements/achievements-eat-humans-75.png'),requirement:75,score:7500,unlocked:false
}
,human150:{
icon:new ig.Image('media/graphics/sprites/achievements/achievements-eat-humans-150.png'),requirement:150,score:15000,unlocked:false
}

}
,bird:{
bird10:{
icon:new ig.Image('media/graphics/sprites/achievements/achievements-eat-birds-10.png'),requirement:10,score:1000,unlocked:false
}
,bird30:{
icon:new ig.Image('media/graphics/sprites/achievements/achievements-eat-birds-30.png'),requirement:30,score:3000,unlocked:false
}
,bird75:{
icon:new ig.Image('media/graphics/sprites/achievements/achievements-eat-birds-75.png'),requirement:75,score:7500,unlocked:false
}

}
,ship:{
ship10:{
icon:new ig.Image('media/graphics/sprites/achievements/achievements-sink-ships-10.png'),requirement:10,score:1000,unlocked:false
}
,ship50:{
icon:new ig.Image('media/graphics/sprites/achievements/achievements-sink-ships-50.png'),requirement:50,score:5000,unlocked:false
}
,ship100:{
icon:new ig.Image('media/graphics/sprites/achievements/achievements-sink-ships-100.png'),requirement:100,score:10000,unlocked:false
}

}
,jump:{
jump50:{
icon:new ig.Image('media/graphics/sprites/achievements/achievements-height-jump-50.png'),requirement:50,score:5000,unlocked:false
}
,jump80:{
icon:new ig.Image('media/graphics/sprites/achievements/achievements-height-jump-80.png'),requirement:80,score:8000,unlocked:false
}
,jump120:{
icon:new ig.Image('media/graphics/sprites/achievements/achievements-height-jump-120.png'),requirement:120,score:1200,unlocked:false
}

}
,mass:{
mass20000:{
icon:new ig.Image('media/graphics/sprites/achievements/achievements-get-big-20.png'),requirement:20000,score:2000,unlocked:false
}
,mass50000:{
icon:new ig.Image('media/graphics/sprites/achievements/achievements-get-big-50.png'),requirement:50000,score:5000,unlocked:false
}
,mass100000:{
icon:new ig.Image('media/graphics/sprites/achievements/achievements-get-big-100.png'),requirement:100000,score:10000,unlocked:false
}

}
,breath:{
breath45:{
icon:new ig.Image('media/graphics/sprites/achievements/achievements-hold-your-breath-45.png'),requirement:45,score:4500,unlocked:false
}
,breath90:{
icon:new ig.Image('media/graphics/sprites/achievements/achievements-hold-your-breath-90.png'),requirement:90,score:9000,unlocked:false
}
,breath150:{
icon:new ig.Image('media/graphics/sprites/achievements/achievements-hold-your-breath-150.png'),requirement:150,score:15000,unlocked:false
}

}
,survive:{
survive180:{
icon:new ig.Image('media/graphics/sprites/achievements/achievements-survive-180.png'),requirement:180,score:1800,unlocked:false
}
,survive600:{
icon:new ig.Image('media/graphics/sprites/achievements/achievements-survive-600.png'),requirement:600,score:6000,unlocked:false
}
,survive1200:{
icon:new ig.Image('media/graphics/sprites/achievements/achievements-survive-1200.png'),requirement:1200,score:12000,unlocked:false
}

}
,score:{
score50000:{
icon:new ig.Image('media/graphics/sprites/achievements/achievements-score-50000.png'),requirement:50000,score:5000,unlocked:false
}
,score250000:{
icon:new ig.Image('media/graphics/sprites/achievements/achievements-score-250000.png'),requirement:250000,score:25000,unlocked:false
}
,score750000:{
icon:new ig.Image('media/graphics/sprites/achievements/achievements-score-750000.png'),requirement:750000,score:75000,unlocked:false
}

}
,net:{
net20:{
icon:new ig.Image('media/graphics/sprites/achievements/achievements-catch-nets-20.png'),requirement:20,score:2000,unlocked:false
}
,net50:{
icon:new ig.Image('media/graphics/sprites/achievements/achievements-catch-nets-50.png'),requirement:50,score:5000,unlocked:false
}
,net100:{
icon:new ig.Image('media/graphics/sprites/achievements/achievements-catch-nets-100.png'),requirement:100,score:10000,unlocked:false
}

}
,cannon:{
cannon30:{
icon:new ig.Image('media/graphics/sprites/achievements/achievements-cannon-ball-hits-30.png'),requirement:30,score:3000,unlocked:false
}
,cannon150:{
icon:new ig.Image('media/graphics/sprites/achievements/achievements-cannon-ball-hits-150.png'),requirement:150,score:15000,unlocked:false
}
,cannon300:{
icon:new ig.Image('media/graphics/sprites/achievements/achievements-cannon-ball-hits-300.png'),requirement:300,score:30000,unlocked:false
}

}
,bonus:{
bonus25:{
icon:new ig.Image('media/graphics/sprites/achievements/achievements-get-bonuses-25.png'),requirement:25,score:2500,unlocked:false
}
,bonus75:{
icon:new ig.Image('media/graphics/sprites/achievements/achievements-get-bonuses-75.png'),requirement:75,score:7500,unlocked:false
}
,bonus100:{
icon:new ig.Image('media/graphics/sprites/achievements/achievements-get-bonuses-100.png'),requirement:100,score:10000,unlocked:false
}

}
,special:{
specialStarve:{
icon:new ig.Image('media/graphics/sprites/achievements/achievements-special-starve-60.png'),requirement:60,score:6000,unlocked:false
}
,specialAlien:{
icon:new ig.Image('media/graphics/sprites/achievements/achievements-special-aliens-5.png'),requirement:5,score:5000,unlocked:false
}
,specialEat:{
icon:new ig.Image('media/graphics/sprites/achievements/achievements-special-eat-1000.png'),requirement:1000,score:100000,unlocked:false
}

}
,combo:{
comboBird:{
icon:new ig.Image('media/graphics/sprites/achievements/achievements-combos-birds-5.png'),requirement:5,score:50000,unlocked:false
}
,comboFish:{
icon:new ig.Image('media/graphics/sprites/achievements/achievements-combos-fish-20.png'),requirement:20,score:20000,unlocked:false
}
,comboHuman:{
icon:new ig.Image('media/graphics/sprites/achievements/achievements-combos-humans-10.png'),requirement:10,score:10000,unlocked:false
}

}

}
,init:function(){
var m7=-944381913;
if(u5G.Q.F(0,4703633)===m7){
this.mutePressed=false;
this.pausePressed=false;
this.setupMarketJSAPI();
this.initSfx();
this.setupControls();

}
else{
TIME_SPENT++;
console.log('End game');
this.parent();

}
this.setupPlayerStats();
this.setupAchievement();
this.removeLoadingWheel();
this.injectMobileLink();
this.setupURLParameters();
this.finalize();

}
,setupAchievement:function(){
var G6=1227022270;
if(u5G.Q.F(0,8399785)!==G6){
console.log('serving desktop version ...');
this.startGame();
this.removeLoadingWheel();
$('.ig_debug').show();

}
else{
for(var key in ig.game.achievement){
for(var bubble in ig.game.achievement[key]){
var tempKey=bubble.replace(/[0-9]/g,'');
if(Math.floor(ig.game.playerStats[tempKey])>=ig.game.achievement[key][bubble].requirement){
ig.game.achievement[key][bubble].unlocked=true;

}
else{
ig.game.achievement[key][bubble].unlocked=false;

}

}

}

}

}
,commafy:function(num){
var str=num.toString().split('.');
if(str[0].length>=5){
str[0]=str[0].replace(/(\d)(?=(\d{
3
})+$)/g,'$1,');

}
if(str[1]&&str[1].length>=5){
str[1]=str[1].replace(/(\d{
3
})/g,'$1 ');

}
return str.join('.');

}
,secondsToDHMS:function(delta){
var C6=245246023;
if(u5G.Q.F(0,1904694)!==C6){
ig.main('#canvas',MyGame,60,mobileWidth,mobileHeight,1,ig.SplashLoader);
ig.system.context.fillRect(0,0,ig.system.width/4,ig.system.height);
$('#ajaxbar').css('background','none');
console.log('serving desktop version ...');
ig.system.context.fillText(this.debugLine-this.debug.length+i+": "+this.debug[i],10,50+10*i);

}
else{
var d=Math.floor(delta/86400),h=Math.floor(delta%86400/3600),m=Math.floor(delta%3600/60),s=Math.floor(delta%3600%60);
if(d<=0&&h<=0&&m<=0&&s<=0){
return 0+' second';

}
else{
return (d>0?(this.commafy(d)+' day'+(d>1?'s ':' ')):'')+(h>0?(h+' hour'+(h>1?'s ':' ')):'')+(m>0?(m+' min'+(m>1?'s ':' ')):'')+(s>0?(s+' sec'+(s>1?'s':'')):'');

}

}

}
,getDescription:function(key){
var y8=330131017;
if(u5G.Q.F(0,8958836)!==y8){
console.log('serving desktop version ...');

}
else{
var description=null;
switch(key){
case 'fish':case 'human':case 'bird':description='Eat '+key;
break;
case 'ship':description='Sink '+key;
break;
case 'jump':description='Height '+key;
break;
case 'mass':description='Get big';
break;
case 'breath':description='Hold your breath';
break;
case 'survive':description='Survive';
break;
case 'score':description='Score';
break;
case 'net':description='Catch '+key;
break;
case 'cannon':description='Cannon ball hit';
break;
case 'bonus':description='Get '+key;
break;
case 'specialStarve':case 'specialAlien':case 'specialEat':description='Special';
break;
case 'comboBird':case 'comboFish':case 'comboHuman':description='Combo';
break;
default:description=null;
break;

}

}
return description;

}
,getMetric:function(key,value){
var metric=null;
switch(key){
case 'fish':metric=Math.floor(value)+' '+key;
break;
case 'human':case 'bird':case 'ship':case 'net':metric=Math.floor(value)+' '+key+(Math.floor(value)>1?'s':'');
break;
case 'jump':metric=Math.floor(value)+' meter'+(Math.floor(value)>1?'s':'');
break;
case 'mass':metric=Math.floor(value/1000)+' ton'+(Math.floor(value/1000)>1?'s':'');
break;
case 'breath':case 'survive':metric=this.secondsToDHMS(Math.floor(value));
break;
case 'score':metric=Math.floor(value)+' point'+(Math.floor(value)>1?'s':'');
break;
case 'cannon':metric=Math.floor(value)+' hit'+(Math.floor(value)>1?'s':'');
break;
case 'bonus':metric=Math.floor(value)+' '+key+(Math.floor(value)>1?'es':'');
break;
case 'specialStarve':metric=this.secondsToDHMS(Math.floor(value))+' starve';
break;
case 'specialAlien':metric=Math.floor(value)+' alien'+(Math.floor(value)>1?'s':'');
break;
case 'specialEat':metric='Eat '+Math.floor(value);
break;
case 'comboBird':metric=Math.floor(value)+' bird'+(Math.floor(value)>1?'s':'');
break;
case 'comboFish':metric=Math.floor(value)+' fish';
break;
case 'comboHuman':metric=Math.floor(value)+' human'+(Math.floor(value)>1?'s':'');
break;
default:metric=null;
break;

}
return metric;

}
,initSfx:function(){
var z8=2026660464;
if(u5G.Q.F(0,8198712)!==z8){
$('.ig_debug').show();
this.injectMobileLink();
sizeHandler();

}
else{
ig.game.staticSound=new Howl({
urls:['media/audio/play/static.ogg','media/audio/play/static.mp3']
}
);

}
ig.game.kittyopeningSound=new Howl({
urls:['media/audio/opening/kittyopening.ogg','media/audio/opening/kittyopening.mp3']
}
);
ig.game.bubblePop1Sound=new Howl({
urls:['media/audio/bubble-pop-1.ogg','media/audio/bubble-pop-1.mp3']
}
);
ig.game.bubblePop2Sound=new Howl({
urls:['media/audio/bubble-pop-2.ogg','media/audio/bubble-pop-2.mp3']
}
);
ig.game.bubblePop3Sound=new Howl({
urls:['media/audio/bubble-pop-3.ogg','media/audio/bubble-pop-3.mp3']
}
);
ig.game.bubblePop4Sound=new Howl({
urls:['media/audio/bubble-pop-4.ogg','media/audio/bubble-pop-4.mp3']
}
);
ig.game.bubblePop5Sound=new Howl({
urls:['media/audio/bubble-pop-5.ogg','media/audio/bubble-pop-5.mp3']
}
);
ig.game.buttonSelectSound=new Howl({
urls:['media/audio/button-select.ogg','media/audio/button-select.mp3']
}
);
ig.game.bubbleSound=new Howl({
urls:['media/audio/bubble.ogg','media/audio/bubble.mp3']
}
);
ig.game.comboSound=new Howl({
urls:['media/audio/combo.ogg','media/audio/combo.mp3']
}
);
ig.game.bonusSound=new Howl({
urls:['media/audio/bonus.ogg','media/audio/bonus.mp3']
}
);
ig.game.crunch1Sound=new Howl({
urls:['media/audio/crunch-1.ogg','media/audio/crunch-1.mp3']
}
);
ig.game.crunch2Sound=new Howl({
urls:['media/audio/crunch-2.ogg','media/audio/crunch-2.mp3']
}
);
ig.game.crunch3Sound=new Howl({
urls:['media/audio/crunch-3.ogg','media/audio/crunch-3.mp3']
}
);
ig.game.warningSound=new Howl({
urls:['media/audio/warning.ogg','media/audio/warning.mp3']
}
);
ig.game.splashSound=new Howl({
urls:['media/audio/splash.ogg','media/audio/splash.mp3']
}
);
ig.game.boostUpSound=new Howl({
urls:['media/audio/boost+ve.ogg','media/audio/boost+ve.mp3']
}
);
ig.game.boostDownSound=new Howl({
urls:['media/audio/boost-ve.ogg','media/audio/boost-ve.mp3']
}
);
ig.game.readyGoSound=new Howl({
urls:['media/audio/readyGo.ogg','media/audio/readyGo.mp3']
}
);
ig.game.gameOverSound=new Howl({
urls:['media/audio/gameOver.ogg','media/audio/gameOver.mp3']
}
);
ig.game.achievementSound=new Howl({
urls:['media/audio/achievement.ogg','media/audio/achievement.mp3']
}
);
ig.game.endGameSound=new Howl({
urls:['media/audio/endGame.ogg','media/audio/endGame.mp3']
}
);
ig.game.fireCannonSound=new Howl({
urls:['media/audio/fireCannon.ogg','media/audio/fireCannon.mp3']
}
);
ig.game.punchyExplosionSound=new Howl({
urls:['media/audio/punchyExplosion.ogg','media/audio/punchyExplosion.mp3']
}
);
ig.game.underwaterExplosionSound=new Howl({
urls:['media/audio/underwaterExplosion.ogg','media/audio/underwaterExplosion.mp3']
}
);
ig.game.shipCollisionSound=new Howl({
urls:['media/audio/shipCollision.ogg','media/audio/shipCollision.mp3']
}
);
ig.game.shipExplodeSound=new Howl({
urls:['media/audio/shipExplode.ogg','media/audio/shipExplode.mp3']
}
);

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
var L3=-1662391381;
if(u5G.Q.F(0,1789408)===L3){
try{
$('#ajaxbar').css('background','none');

}
catch(err){
console.log(err);

}

}
else{
this.entities[i].update();
this.debug.push(consoleLog);
ig.game.startGame();
ig.input.bind(ig.KEY.MOUSE1,'click');
this.setupJukebox();

}

}
,showDebugMenu:function(){
console.log('showing debug menu ...');
ig.Entity._debugShowBoxes=true;
$('.ig_debug').show();

}
,setupPlayerStats:function(){
this.playerStats={
played:0,fish:0,human:0,bird:0,ship:0,jump:0,mass:0,breath:0,survive:0,score:0,net:0,cannon:0,bonus:0,specialStarve:0,specialAlien:0,specialEat:0,comboBird:0,comboFish:0,comboHuman:0,id:this.playerStats?this.playerStats.id:null,
}
;
this.gameStats={
fish:0,human:0,bird:0,ship:0,jump:0,mass:0,breath:0,survive:0,score:0,net:0,cannon:0,bonus:0,specialStarve:0,specialAlien:0,specialEat:0,comboBird:0,comboFish:0,comboHuman:0,
}
;
this.setupLocalStorage();

}
,setupLocalStorage:function(){
try{
this.storage=new ig.Storage();

}
catch(e){

}
var key='playerStats-sharkattack-mjs',value=this.playerStats;
if(this.storage.isSet(key)){
console.log('loading localstorage');
this.playerStats=this.storage.get(key);

}
else{
console.log('no localstorage before, creating...');
this.submitStats();

}

}
,submitStats:function(){
var key='playerStats-sharkattack-mjs',value=this.playerStats;
try{
this.storage.set(key,value);

}
catch(e){
if((e.name).toUpperCase()=='QUOTA_EXCEEDED_ERR'){
console.log('localstorage is not available');

}

}

}
,setupDesktopMusic:function(){
ig.music.add('media/audio/bgm.*','background');

}
,setupMarketJSAPI:function(){
MarketJS.Initialize('ahVzfm1hcmtldGpzLWdhbWVjZW50ZXJyFQsSCFVzZXJHYW1lGICAgIDAhb8KDA');

}
,startGame:function(){
if(ig.ua.mobile){
this.director=new ig.Director(this,[LevelOpening,LevelMainMenuMobile,LevelGuide,LevelInGame,LevelEndGame]);

}
else{
this.director=new ig.Director(this,[LevelOpening,LevelMainMenuDesktop,LevelGuide,LevelInGame,LevelEndGame]);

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
this.submitStats();
if(ig.ua.mobile){
if(_SETTINGS['Ad']['Mobile']['End']['Enabled'])MobileAdInGameEnd.Initialize();

}

}
,resetPlayerStats:function(){
ig.log('resetting player stats ...');
this.playerStats={
played:0,fish:0,human:0,bird:0,ship:0,jump:0,mass:0,breath:0,survive:0,score:0,net:0,cannon:0,bonus:0,specialStarve:0,specialAlien:0,specialEat:0,comboBird:0,comboFish:0,comboHuman:0,id:this.playerStats?this.playerStats.id:null,
}
;
this.submitStats();

}
,resetGameStats:function(){
ig.log('resetting game stats ...');
this.gameStats={
fish:0,human:0,bird:0,ship:0,jump:0,mass:0,breath:0,survive:0,score:0,net:0,cannon:0,bonus:0,specialStarve:0,specialAlien:0,specialEat:0,comboBird:0,comboFish:0,comboHuman:0,
}
;

}
,setupControls:function(){
ig.input.unbindAll();
ig.input.initMouse();
ig.input.bind(ig.KEY.MOUSE1,'click');

}
,setupJukebox:function(){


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
,mute:function(){
ig.game.muted=true;
ig.game.stopAllSounds();
Howler.mute();

}
,unmute:function(){
ig.game.muted=false;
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

