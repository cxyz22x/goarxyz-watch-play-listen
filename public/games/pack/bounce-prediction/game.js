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
function d(b,B,d){
if(d===c&&1===b.nodeType)if(d="data-"+B.replace(uc,"-$1").toLowerCase(),d=b.getAttribute(d),"string"==typeof d){
try{
d="true"===d?!0:"false"===d?!1:"null"===d?null:+d+""===d?+d:vc.test(d)?f.parseJSON(d):d
}catch(r){

}f.data(b,B,d)
}else d=c;
return d
}function j(b){
for(var c in b)if(!("data"===c&&f.isEmptyObject(b[c]))&&"toJSON"!==c)return!1;
return!0
}function e(){
return!1
}function m(){
return!0
}function p(b){
return!b||!b.parentNode||11===b.parentNode.nodeType
}function v(b,
c){
do b=b[c];
while(b&&1!==b.nodeType);
return b
}function g(b,c,d){
c=c||0;
if(f.isFunction(c))return f.grep(b,function(b,A){
return!!c.call(b,A,b)===d
});
if(c.nodeType)return f.grep(b,function(b){
return b===c===d
});
if("string"==typeof c){
var r=f.grep(b,function(b){
return 1===b.nodeType
});
if(wc.test(c))return f.filter(c,r,!d);
c=f.filter(c,r)
}return f.grep(b,function(b){
return 0<=f.inArray(b,c)===d
})
}function l(b){
var c=yb.split("|");
b=b.createDocumentFragment();
if(b.createElement)for(;
c.length;
)b.createElement(c.pop());

return b
}function s(b,c){
if(1===c.nodeType&&f.hasData(b)){
var d,r,z;
r=f._data(b);
var E=f._data(c,r),C=r.events;
if(C)for(d in delete E.handle,E.events={

},C){
r=0;
for(z=C[d].length;
r<z;
r++)f.event.add(c,d,C[d][r])
}E.data&&(E.data=f.extend({

},E.data))
}
}function n(b,c){
var d;
1===c.nodeType&&(c.clearAttributes&&c.clearAttributes(),c.mergeAttributes&&c.mergeAttributes(b),d=c.nodeName.toLowerCase(),"object"===d?(c.parentNode&&(c.outerHTML=b.outerHTML),f.support.html5Clone&&b.innerHTML&&!f.trim(c.innerHTML)&&
(c.innerHTML=b.innerHTML)):"input"===d&&zb.test(b.type)?(c.defaultChecked=c.checked=b.checked,c.value!==b.value&&(c.value=b.value)):"option"===d?c.selected=b.defaultSelected:"input"===d||"textarea"===d?c.defaultValue=b.defaultValue:"script"===d&&c.text!==b.text&&(c.text=b.text),c.removeAttribute(f.expando))
}function q(b){
return"undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName("*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll("*"):[]
}function t(b){
zb.test(b.type)&&(b.defaultChecked=
b.checked)
}function K(b,c){
if(c in b)return c;
for(var d=c.charAt(0).toUpperCase()+c.slice(1),f=c,z=Ab.length;
z--;
)if(c=Ab[z]+d,c in b)return c;
return f
}function P(b,c){
return b=c||b,"none"===f.css(b,"display")||!f.contains(b.ownerDocument,b)
}function G(b,c){
for(var d,r,z=[],E=0,C=b.length;
E<C;
E++)d=b[E],d.style&&(z[E]=f._data(d,"olddisplay"),c?(!z[E]&&"none"===d.style.display&&(d.style.display=""),""===d.style.display&&P(d)&&(z[E]=f._data(d,"olddisplay",R(d.nodeName)))):(r=S(d,"display"),!z[E]&&"none"!==
r&&f._data(d,"olddisplay",r)));
for(E=0;
E<C;
E++)if(d=b[E],d.style&&(!c||"none"===d.style.display||""===d.style.display))d.style.display=c?z[E]||"":"none";
return b
}function L(b,c,d){
return(b=xc.exec(c))?Math.max(0,b[1]-(d||0))+(b[2]||"px"):c
}function Za(b,c,d,r){
c=d===(r?"border":"content")?4:"width"===c?1:0;
for(var z=0;
4>c;
c+=2)"margin"===d&&(z+=f.css(b,d+ga[c],!0)),r?("content"===d&&(z-=parseFloat(S(b,"padding"+ga[c]))||0),"margin"!==d&&(z-=parseFloat(S(b,"border"+ga[c]+"Width"))||0)):(z+=parseFloat(S(b,
"padding"+ga[c]))||0,"padding"!==d&&(z+=parseFloat(S(b,"border"+ga[c]+"Width"))||0));
return z
}function H(b,c,d){
var r="width"===c?b.offsetWidth:b.offsetHeight,z=!0,E=f.support.boxSizing&&"border-box"===f.css(b,"boxSizing");
if(0>=r||null==r){
r=S(b,c);
if(0>r||null==r)r=b.style[c];
if(Aa.test(r))return r;
z=E&&(f.support.boxSizingReliable||r===b.style[c]);
r=parseFloat(r)||0
}return r+Za(b,c,d||(E?"border":"content"),z)+"px"
}function R(b){
if($a[b])return $a[b];
var c=f("<"+b+">").appendTo(D.body),d=c.css("display");

c.remove();
if("none"===d||""===d){
na=D.body.appendChild(na||f.extend(D.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!oa||!na.createElement)oa=(na.contentWindow||na.contentDocument).document,oa.write("<!doctype html><html><body>"),oa.close();
c=oa.body.appendChild(oa.createElement(b));
d=S(c,"display");
D.body.removeChild(na)
}return $a[b]=d,d
}function O(b,c,d,r){
var z;
if(f.isArray(c))f.each(c,function(c,B){
d||yc.test(b)?r(b,B):O(b+"["+("object"==typeof B?c:"")+"]",B,d,r)
});
else if(!d&&
"object"===f.type(c))for(z in c)O(b+"["+z+"]",c[z],d,r);
else r(b,c)
}function Ba(b){
return function(c,d){
"string"!=typeof c&&(d=c,c="*");
var r,z,E=c.toLowerCase().split(ha),C=0,g=E.length;
if(f.isFunction(d))for(;
C<g;
C++)r=E[C],(z=/^\+/.test(r))&&(r=r.substr(1)||"*"),r=b[r]=b[r]||[],r[z?"unshift":"push"](d)
}
}function pa(b,B,d,f,z,E){
z=z||B.dataTypes[0];
E=E||{

};
E[z]=!0;
var C;
z=b[z];
for(var g=0,e=z?z.length:0,j=b===ab;
g<e&&(j||!C);
g++)C=z[g](B,d,f),"string"==typeof C&&(!j||E[C]?C=c:(B.dataTypes.unshift(C),
C=pa(b,B,d,f,C,E)));
return(j||!C)&&!E["*"]&&(C=pa(b,B,d,f,"*",E)),C
}function ua(b,B){
var d,r,z=f.ajaxSettings.flatOptions||{

};
for(d in B)B[d]!==c&&((z[d]?b:r||(r={

}))[d]=B[d]);
r&&f.extend(!0,b,r)
}function Bb(){
try{
return new b.XMLHttpRequest
}catch(A){

}
}function Cb(){
return setTimeout(function(){
Ca=c
},0),Ca=f.now()
}function Db(b,c,d){
var r,z=0,E=Da.length,C=f.Deferred().always(function(){
delete g.elem
}),g=function(){
for(var c=Ca||Cb(),c=Math.max(0,e.startTime+e.duration-c),B=1-(c/e.duration||0),d=
0,u=e.tweens.length;
d<u;
d++)e.tweens[d].run(B);
return C.notifyWith(b,[e,B,c]),1>B&&u?c:(C.resolveWith(b,[e]),!1)
},e=C.promise({
elem:b,props:f.extend({

},c),opts:f.extend(!0,{
specialEasing:{

}
},d),originalProperties:c,originalOptions:d,startTime:Ca||Cb(),duration:d.duration,tweens:[],createTween:function(c,B){
var d=f.Tween(b,e.opts,c,B,e.opts.specialEasing[c]||e.opts.easing);
return e.tweens.push(d),d
},stop:function(c){
for(var d=0,B=c?e.tweens.length:0;
d<B;
d++)e.tweens[d].run(1);
return c?C.resolveWith(b,
[e,c]):C.rejectWith(b,[e,c]),this
}
});
c=e.props;
d=e.opts.specialEasing;
var j,n,l,q;
for(r in c)if(j=f.camelCase(r),n=d[j],l=c[r],f.isArray(l)&&(n=l[1],l=c[r]=l[0]),r!==j&&(c[j]=l,delete c[r]),(q=f.cssHooks[j])&&"expand"in q)for(r in l=q.expand(l),delete c[j],l)r in c||(c[r]=l[r],d[r]=n);
else d[j]=n;
for(;
z<E;
z++)if(r=Da[z].call(e,b,c,e.opts))return r;
var t=e;
f.each(c,function(b,A){
for(var c=(va[b]||[]).concat(va["*"]),d=0,B=c.length;
d<B&&!c[d].call(t,b,A);
d++);

});
return f.isFunction(e.opts.start)&&e.opts.start.call(b,
e),f.fx.timer(f.extend(g,{
anim:e,queue:e.opts.queue,elem:b
})),e.progress(e.opts.progress).done(e.opts.done,e.opts.complete).fail(e.opts.fail).always(e.opts.always)
}function U(b,c,d,f,z){
return new U.prototype.init(b,c,d,f,z)
}function Ea(b,c){
var d,f={
height:b
},z=0;
for(c=c?1:0;
4>z;
z+=2-c)d=ga[z],f["margin"+d]=f["padding"+d]=b;
return c&&(f.opacity=f.width=b),f
}function Eb(b){
return f.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var Fb,Fa,D=b.document,Ac=b.location,Bc=b.navigator,Cc=
b.jQuery,Dc=b.$,Gb=Array.prototype.push,ca=Array.prototype.slice,Hb=Array.prototype.indexOf,Ec=Object.prototype.toString,bb=Object.prototype.hasOwnProperty,cb=String.prototype.trim,f=function(b,c){
return new f.fn.init(b,c,Fb)
},Ga=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Fc=/\S/,ha=/\s+/,Gc=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Hc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Ib=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Ic=/^[\],:{

}\s]*$/,Jc=/(?:^|:|,)(?:\s*\[)+/g,Kc=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,Lc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,
Mc=/^-ms-/,Nc=/-([\da-z])/gi,Oc=function(b,c){
return(c+"").toUpperCase()
},Ha=function(){
D.addEventListener?(D.removeEventListener("DOMContentLoaded",Ha,!1),f.ready()):"complete"===D.readyState&&(D.detachEvent("onreadystatechange",Ha),f.ready())
},Jb={

};
f.fn=f.prototype={
constructor:f,init:function(b,d,u){
var r,z;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&">"===b.charAt(b.length-1)&&3<=b.length?r=[null,b,null]:r=Hc.exec(b);

if(r&&(r[1]||!d)){
if(r[1])return d=d instanceof f?d[0]:d,z=d&&d.nodeType?d.ownerDocument||d:D,b=f.parseHTML(r[1],z,!0),Ib.test(r[1])&&f.isPlainObject(d)&&this.attr.call(b,d,!0),f.merge(this,b);
if((d=D.getElementById(r[2]))&&d.parentNode){
if(d.id!==r[2])return u.find(b);
this.length=1;
this[0]=d
}return this.context=D,this.selector=b,this
}return!d||d.jquery?(d||u).find(b):this.constructor(d).find(b)
}return f.isFunction(b)?u.ready(b):(b.selector!==c&&(this.selector=b.selector,this.context=b.context),f.makeArray(b,
this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return ca.call(this)
},get:function(b){
return null==b?this.toArray():0>b?this[this.length+b]:this[b]
},pushStack:function(b,c,d){
b=f.merge(this.constructor(),b);
return b.prevObject=this,b.context=this.context,"find"===c?b.selector=this.selector+(this.selector?" ":"")+d:c&&(b.selector=this.selector+"."+c+"("+d+")"),b
},each:function(b,c){
return f.each(this,b,c)
},ready:function(b){
return f.ready.promise().done(b),
this
},eq:function(b){
return b=+b,-1===b?this.slice(b):this.slice(b,b+1)
},first:function(){
return this.eq(0)
},last:function(){
return this.eq(-1)
},slice:function(){
return this.pushStack(ca.apply(this,arguments),"slice",ca.call(arguments).join(","))
},map:function(b){
return this.pushStack(f.map(this,function(c,d){
return b.call(c,d,c)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Gb,sort:[].sort,splice:[].splice
};
f.fn.init.prototype=f.fn;
f.extend=f.fn.extend=function(){
var b,
d,u,r,z,e,C=arguments[0]||{

},g=1,j=arguments.length,n=!1;
"boolean"==typeof C&&(n=C,C=arguments[1]||{

},g=2);
"object"!=typeof C&&!f.isFunction(C)&&(C={

});
for(j===g&&(C=this,--g);
g<j;
g++)if(null!=(b=arguments[g]))for(d in b)u=C[d],r=b[d],C!==r&&(n&&r&&(f.isPlainObject(r)||(z=f.isArray(r)))?(z?(z=!1,e=u&&f.isArray(u)?u:[]):e=u&&f.isPlainObject(u)?u:{

},C[d]=f.extend(n,e,r)):r!==c&&(C[d]=r));
return C
};
f.extend({
noConflict:function(A){
return b.$===f&&(b.$=Dc),A&&b.jQuery===f&&(b.jQuery=Cc),f
},isReady:!1,
readyWait:1,holdReady:function(b){
b?f.readyWait++:f.ready(!0)
},ready:function(b){
if(!(!0===b?--f.readyWait:f.isReady)){
if(!D.body)return setTimeout(f.ready,1);
f.isReady=!0;
!0!==b&&0<--f.readyWait||(Fa.resolveWith(D,[f]),f.fn.trigger&&f(D).trigger("ready").off("ready"))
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
return null==b?String(b):Jb[Ec.call(b)]||"object"
},isPlainObject:function(b){
if(!b||"object"!==f.type(b)||b.nodeType||f.isWindow(b))return!1;
try{
if(b.constructor&&!bb.call(b,"constructor")&&!bb.call(b.constructor.prototype,"isPrototypeOf"))return!1
}catch(d){
return!1
}for(var u in b);
return u===c||bb.call(b,u)
},isEmptyObject:function(b){
for(var c in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,c,d){
var r;
return!b||"string"!=typeof b?null:("boolean"==
typeof c&&(d=c,c=0),c=c||D,(r=Ib.exec(b))?[c.createElement(r[1])]:(r=f.buildFragment([b],c,d?null:[]),f.merge([],(r.cacheable?f.clone(r.fragment):r.fragment).childNodes)))
},parseJSON:function(A){
if(!A||"string"!=typeof A)return null;
A=f.trim(A);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(A);
if(Ic.test(A.replace(Kc,"@").replace(Lc,"]").replace(Jc,"")))return(new Function("return "+A))();
f.error("Invalid JSON: "+A)
},parseXML:function(A){
var d,u;
if(!A||"string"!=typeof A)return null;
try{
b.DOMParser?
(u=new DOMParser,d=u.parseFromString(A,"text/xml")):(d=new ActiveXObject("Microsoft.XMLDOM"),d.async="false",d.loadXML(A))
}catch(r){
d=c
}return(!d||!d.documentElement||d.getElementsByTagName("parsererror").length)&&f.error("Invalid XML: "+A),d
},noop:function(){

},globalEval:function(A){
A&&Fc.test(A)&&(b.execScript||function(A){
b.eval.call(b,A)
})(A)
},camelCase:function(b){
return b.replace(Mc,"ms-").replace(Nc,Oc)
},nodeName:function(b,c){
return b.nodeName&&b.nodeName.toLowerCase()===c.toLowerCase()
},
each:function(b,d,u){
var r,z=0,e=b.length,C=e===c||f.isFunction(b);
if(u)if(C)for(r in b){
if(!1===d.apply(b[r],u))break
}else for(;
z<e&&!1!==d.apply(b[z++],u);
);
else if(C)for(r in b){
if(!1===d.call(b[r],r,b[r]))break
}else for(;
z<e&&!1!==d.call(b[z],z,b[z++]);
);
return b
},trim:cb&&!cb.call("\ufeff\u00a0")?function(b){
return null==b?"":cb.call(b)
}:function(b){
return null==b?"":(b+"").replace(Gc,"")
},makeArray:function(b,c){
var d,r=c||[];
return null!=b&&(d=f.type(b),null==b.length||"string"===d||"function"===
d||"regexp"===d||f.isWindow(b)?Gb.call(r,b):f.merge(r,b)),r
},inArray:function(b,c,d){
var f;
if(c){
if(Hb)return Hb.call(c,b,d);
f=c.length;
for(d=d?0>d?Math.max(0,f+d):d:0;
d<f;
d++)if(d in c&&c[d]===b)return d
}return-1
},merge:function(b,d){
var f=d.length,r=b.length,z=0;
if("number"==typeof f)for(;
z<f;
z++)b[r++]=d[z];
else for(;
d[z]!==c;
)b[r++]=d[z++];
return b.length=r,b
},grep:function(b,c,d){
var f,z=[],e=0,C=b.length;
for(d=!!d;
e<C;
e++)f=!!c(b[e],e),d!==f&&z.push(b[e]);
return z
},map:function(b,d,u){
var r,
z,e=[],C=0,g=b.length;
if(b instanceof f||g!==c&&"number"==typeof g&&(0<g&&b[0]&&b[g-1]||0===g||f.isArray(b)))for(;
C<g;
C++)r=d(b[C],C,u),null!=r&&(e[e.length]=r);
else for(z in b)r=d(b[z],z,u),null!=r&&(e[e.length]=r);
return e.concat.apply([],e)
},guid:1,proxy:function(b,d){
var u,r,z;
return"string"==typeof d&&(u=b[d],d=b,b=u),f.isFunction(b)?(r=ca.call(arguments,2),z=function(){
return b.apply(d,r.concat(ca.call(arguments)))
},z.guid=b.guid=b.guid||f.guid++,z):c
},access:function(b,d,u,r,z,e,C){
var g,j=
null==u,n=0,l=b.length;
if(u&&"object"==typeof u){
for(n in u)f.access(b,d,n,u[n],1,e,r);
z=1
}else if(r!==c){
g=C===c&&f.isFunction(r);
j&&(g?(g=d,d=function(b,c,A){
return g.call(f(b),A)
}):(d.call(b,r),d=null));
if(d)for(;
n<l;
n++)d(b[n],u,g?r.call(b[n],n,d(b[n],u)):r,C);
z=1
}return z?b:j?d.call(b):l?d(b[0],u):e
},now:function(){
return(new Date).getTime()
}
});
f.ready.promise=function(c){
if(!Fa)if(Fa=f.Deferred(),"complete"===D.readyState)setTimeout(f.ready,1);
else if(D.addEventListener)D.addEventListener("DOMContentLoaded",
Ha,!1),b.addEventListener("load",f.ready,!1);
else{
D.attachEvent("onreadystatechange",Ha);
b.attachEvent("onload",f.ready);
var d=!1;
try{
d=null==b.frameElement&&D.documentElement
}catch(u){

}d&&d.doScroll&&function z(){
if(!f.isReady){
try{
d.doScroll("left")
}catch(b){
return setTimeout(z,50)
}f.ready()
}
}()
}return Fa.promise(c)
};
f.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,c){
Jb["[object "+c+"]"]=c.toLowerCase()
});
Fb=f(D);
var Kb={

};
f.Callbacks=function(b){
var d;
if("string"==
typeof b){
if(!(d=Kb[b])){
d=b;
var u=Kb[d]={

};
d=(f.each(d.split(ha),function(b,c){
u[c]=!0
}),u)
}
}else d=f.extend({

},b);
b=d;
var r,z,e,C,g,j,n=[],l=!b.once&&[],q=function(c){
r=b.memory&&c;
z=!0;
j=C||0;
C=0;
g=n.length;
for(e=!0;
n&&j<g;
j++)if(!1===n[j].apply(c[0],c[1])&&b.stopOnFalse){
r=!1;
break
}e=!1;
n&&(l?l.length&&q(l.shift()):r?n=[]:t.disable())
},t={
add:function(){
if(n){
var c=n.length;
(function zc(c){
f.each(c,function(c,d){
var B=f.type(d);
"function"===B&&(!b.unique||!t.has(d))?n.push(d):d&&d.length&&"string"!==
B&&zc(d)
})
})(arguments);
e?g=n.length:r&&(C=c,q(r))
}return this
},remove:function(){
return n&&f.each(arguments,function(b,c){
for(var A;
-1<(A=f.inArray(c,n,A));
)n.splice(A,1),e&&(A<=g&&g--,A<=j&&j--)
}),this
},has:function(b){
return-1<f.inArray(b,n)
},empty:function(){
return n=[],this
},disable:function(){
return n=l=r=c,this
},disabled:function(){
return!n
},lock:function(){
return l=c,r||t.disable(),this
},locked:function(){
return!l
},fireWith:function(b,c){
return c=c||[],c=[b,c.slice?c.slice():c],n&&(!z||l)&&
(e?l.push(c):q(c)),this
},fire:function(){
return t.fireWith(this,arguments),this
},fired:function(){
return!!z
}
};
return t
};
f.extend({
Deferred:function(b){
var c=[["resolve","done",f.Callbacks("once memory"),"resolved"],["reject","fail",f.Callbacks("once memory"),"rejected"],["notify","progress",f.Callbacks("memory")]],d="pending",r={
state:function(){
return d
},always:function(){
return z.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return f.Deferred(function(A){
f.each(c,function(c,
d){
var B=d[0],u=b[c];
z[d[1]](f.isFunction(u)?function(){
var b=u.apply(this,arguments);
b&&f.isFunction(b.promise)?b.promise().done(A.resolve).fail(A.reject).progress(A.notify):A[B+"With"](this===z?A:this,[b])
}:A[B])
});
b=null
}).promise()
},promise:function(b){
return null!=b?f.extend(b,r):r
}
},z={

};
return r.pipe=r.then,f.each(c,function(b,A){
var f=A[2],e=A[3];
r[A[1]]=f.add;
e&&f.add(function(){
d=e
},c[b^1][2].disable,c[2][2].lock);
z[A[0]]=f.fire;
z[A[0]+"With"]=f.fireWith
}),r.promise(z),b&&b.call(z,z),z
},
when:function(b){
var c=0,d=ca.call(arguments),r=d.length,z=1!==r||b&&f.isFunction(b.promise)?r:0,e=1===z?b:f.Deferred(),C=function(b,c,A){
return function(d){
c[b]=this;
A[b]=1<arguments.length?ca.call(arguments):d;
A===g?e.notifyWith(c,A):--z||e.resolveWith(c,A)
}
},g,j,n;
if(1<r){
g=Array(r);
j=Array(r);
for(n=Array(r);
c<r;
c++)d[c]&&f.isFunction(d[c].promise)?d[c].promise().done(C(c,n,d)).fail(e.reject).progress(C(c,j,g)):--z
}return z||e.resolveWith(n,d),e.promise()
}
});
var Pc=f,db,Q,Ia,ia,Ja,Ka,V,ja,La,eb,
wa,Lb,M=D.createElement("div");
M.setAttribute("className","t");
M.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";
Ia=M.getElementsByTagName("*");
ia=M.getElementsByTagName("a")[0];
ia.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Ia||!Ia.length)db={

};
else{
Ja=D.createElement("select");
Ka=Ja.appendChild(D.createElement("option"));
V=M.getElementsByTagName("input")[0];
Q={
leadingWhitespace:3===M.firstChild.nodeType,tbody:!M.getElementsByTagName("tbody").length,htmlSerialize:!!M.getElementsByTagName("link").length,
style:/top/.test(ia.getAttribute("style")),hrefNormalized:"/a"===ia.getAttribute("href"),opacity:/^0.5/.test(ia.style.opacity),cssFloat:!!ia.style.cssFloat,checkOn:"on"===V.value,optSelected:Ka.selected,getSetAttribute:"t"!==M.className,enctype:!!D.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==D.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===D.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
V.checked=!0;
Q.noCloneChecked=V.cloneNode(!0).checked;
Ja.disabled=!0;
Q.optDisabled=!Ka.disabled;
try{
delete M.test
}catch(Rd){
Q.deleteExpando=!1
}!M.addEventListener&&M.attachEvent&&M.fireEvent&&(M.attachEvent("onclick",Lb=function(){
Q.noCloneEvent=!1
}),M.cloneNode(!0).fireEvent("onclick"),M.detachEvent("onclick",Lb));
V=D.createElement("input");
V.value="t";
V.setAttribute("type","radio");
Q.radioValue="t"===V.value;
V.setAttribute("checked",
"checked");
V.setAttribute("name","t");
M.appendChild(V);
ja=D.createDocumentFragment();
ja.appendChild(M.lastChild);
Q.checkClone=ja.cloneNode(!0).cloneNode(!0).lastChild.checked;
Q.appendChecked=V.checked;
ja.removeChild(V);
ja.appendChild(M);
if(M.attachEvent)for(eb in{
submit:!0,change:!0,focusin:!0
})La="on"+eb,(wa=La in M)||(M.setAttribute(La,"return;
"),wa="function"==typeof M[La]),Q[eb+"Bubbles"]=wa;
db=(f(function(){
var c,d,f,r,z=D.getElementsByTagName("body")[0];
z&&(c=D.createElement("div"),c.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",z.insertBefore(c,z.firstChild),d=D.createElement("div"),c.appendChild(d),d.innerHTML="<table><tr><td></td><td>t</td></tr></table>",f=d.getElementsByTagName("td"),f[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",wa=0===f[0].offsetHeight,f[0].style.display="",f[1].style.display="none",Q.reliableHiddenOffsets=wa&&0===f[0].offsetHeight,d.innerHTML="",d.style.cssText="box-sizing:border-box;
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
Q.boxSizing=4===d.offsetWidth,Q.doesNotIncludeMarginInBodyOffset=1!==z.offsetTop,b.getComputedStyle&&(Q.pixelPosition="1%"!==(b.getComputedStyle(d,null)||{

}).top,Q.boxSizingReliable="4px"===(b.getComputedStyle(d,null)||{
width:"4px"
}).width,r=D.createElement("div"),r.style.cssText=d.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",r.style.marginRight=r.style.width="0",d.style.width="1px",d.appendChild(r),Q.reliableMarginRight=!parseFloat((b.getComputedStyle(r,null)||{

}).marginRight)),
"undefined"!=typeof d.style.zoom&&(d.innerHTML="",d.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",Q.inlineBlockNeedsLayout=3===d.offsetWidth,d.style.display="block",d.style.overflow="visible",d.innerHTML="<div></div>",d.firstChild.style.width="5px",Q.shrinkWrapBlocks=3!==d.offsetWidth,c.style.zoom=1),z.removeChild(c))
}),ja.removeChild(M),Ia=ia=Ja=Ka=V=ja=M=null,Q)
}Pc.support=db;
var vc=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,uc=/([A-Z])/g;

f.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(f.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(b){
return b=b.nodeType?f.cache[b[f.expando]]:b[f.expando],!!b&&!j(b)
},data:function(b,d,u,r){
if(f.acceptData(b)){
var z,e,C=f.expando,g="string"==typeof d,j=b.nodeType,n=j?f.cache:b,l=j?b[C]:b[C]&&C;
if(l&&n[l]&&(r||n[l].data)||!(g&&u===c)){
l||(j?b[C]=l=f.deletedIds.pop()||f.guid++:l=C);
n[l]||(n[l]={

},
j||(n[l].toJSON=f.noop));
if("object"==typeof d||"function"==typeof d)r?n[l]=f.extend(n[l],d):n[l].data=f.extend(n[l].data,d);
return z=n[l],r||(z.data||(z.data={

}),z=z.data),u!==c&&(z[f.camelCase(d)]=u),g?(e=z[d],null==e&&(e=z[f.camelCase(d)])):e=z,e
}
}
},removeData:function(b,c,d){
if(f.acceptData(b)){
var r,z,e,C=b.nodeType,g=C?f.cache:b,n=C?b[f.expando]:f.expando;
if(g[n]){
if(c&&(r=d?g[n]:g[n].data)){
f.isArray(c)||(c in r?c=[c]:(c=f.camelCase(c),c in r?c=[c]:c=c.split(" ")));
z=0;
for(e=c.length;
z<e;
z++)delete r[c[z]];

if(!(d?j:f.isEmptyObject)(r))return
}if(d||!(delete g[n].data,!j(g[n])))C?f.cleanData([b],!0):f.support.deleteExpando||g!=g.window?delete g[n]:g[n]=null
}
}
},_data:function(b,c,d){
return f.data(b,c,d,!0)
},acceptData:function(b){
var c=b.nodeName&&f.noData[b.nodeName.toLowerCase()];
return!c||!0!==c&&b.getAttribute("classid")===c
}
});
f.fn.extend({
data:function(b,B){
var u,r,z,e,C,g=this[0],j=0,n=null;
if(b===c){
if(this.length&&(n=f.data(g),1===g.nodeType&&!f._data(g,"parsedAttrs"))){
z=g.attributes;
for(C=z.length;
j<
C;
j++)e=z[j].name,e.indexOf("data-")||(e=f.camelCase(e.substring(5)),d(g,e,n[e]));
f._data(g,"parsedAttrs",!0)
}return n
}return"object"==typeof b?this.each(function(){
f.data(this,b)
}):(u=b.split(".",2),u[1]=u[1]?"."+u[1]:"",r=u[1]+"!",f.access(this,function(B){
if(B===c)return n=this.triggerHandler("getData"+r,[u[0]]),n===c&&g&&(n=f.data(g,b),n=d(g,b,n)),n===c&&u[1]?this.data(u[0]):n;
u[1]=B;
this.each(function(){
var c=f(this);
c.triggerHandler("setData"+r,u);
f.data(this,b,B);
c.triggerHandler("changeData"+
r,u)
})
},null,B,1<arguments.length,null,!1))
},removeData:function(b){
return this.each(function(){
f.removeData(this,b)
})
}
});
f.extend({
queue:function(b,c,d){
var r;
if(b)return c=(c||"fx")+"queue",r=f._data(b,c),d&&(!r||f.isArray(d)?r=f._data(b,c,f.makeArray(d)):r.push(d)),r||[]
},dequeue:function(b,c){
c=c||"fx";
var d=f.queue(b,c),r=d.length,z=d.shift(),e=f._queueHooks(b,c),g=function(){
f.dequeue(b,c)
};
"inprogress"===z&&(z=d.shift(),r--);
z&&("fx"===c&&d.unshift("inprogress"),delete e.stop,z.call(b,g,e));

!r&&e&&e.empty.fire()
},_queueHooks:function(b,c){
var d=c+"queueHooks";
return f._data(b,d)||f._data(b,d,{
empty:f.Callbacks("once memory").add(function(){
f.removeData(b,c+"queue",!0);
f.removeData(b,d,!0)
})
})
}
});
f.fn.extend({
queue:function(b,d){
var u=2;
return"string"!=typeof b&&(d=b,b="fx",u--),arguments.length<u?f.queue(this[0],b):d===c?this:this.each(function(){
var c=f.queue(this,b,d);
f._queueHooks(this,b);
"fx"===b&&"inprogress"!==c[0]&&f.dequeue(this,b)
})
},dequeue:function(b){
return this.each(function(){
f.dequeue(this,
b)
})
},delay:function(b,c){
return b=f.fx?f.fx.speeds[b]||b:b,c=c||"fx",this.queue(c,function(c,d){
var B=setTimeout(c,b);
d.stop=function(){
clearTimeout(B)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,d){
var u,r=1,z=f.Deferred(),e=this,g=this.length,j=function(){
--r||z.resolveWith(e,[e])
};
"string"!=typeof b&&(d=b,b=c);
for(b=b||"fx";
g--;
)(u=f._data(e[g],b+"queueHooks"))&&u.empty&&(r++,u.empty.add(j));
return j(),z.promise(d)
}
});
var da,Mb,Nb,Ob=/[\t\r\n]/g,Qc=/\r/g,Rc=/^(?:button|input)$/i,
Sc=/^(?:button|input|object|select|textarea)$/i,Tc=/^a(?:rea|)$/i,Pb=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Qb=f.support.getSetAttribute;
f.fn.extend({
attr:function(b,c){
return f.access(this,f.attr,b,c,1<arguments.length)
},removeAttr:function(b){
return this.each(function(){
f.removeAttr(this,b)
})
},prop:function(b,c){
return f.access(this,f.prop,b,c,1<arguments.length)
},removeProp:function(b){
return b=f.propFix[b]||
b,this.each(function(){
try{
this[b]=c,delete this[b]
}catch(d){

}
})
},addClass:function(b){
var c,d,r,z,e,g,j;
if(f.isFunction(b))return this.each(function(c){
f(this).addClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b){
c=b.split(ha);
d=0;
for(r=this.length;
d<r;
d++)if(z=this[d],1===z.nodeType)if(!z.className&&1===c.length)z.className=b;
else{
e=" "+z.className+" ";
g=0;
for(j=c.length;
g<j;
g++)0>e.indexOf(" "+c[g]+" ")&&(e+=c[g]+" ");
z.className=f.trim(e)
}
}return this
},removeClass:function(b){
var d,
u,r,z,e,g,j;
if(f.isFunction(b))return this.each(function(c){
f(this).removeClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b||b===c){
d=(b||"").split(ha);
g=0;
for(j=this.length;
g<j;
g++)if(r=this[g],1===r.nodeType&&r.className){
u=(" "+r.className+" ").replace(Ob," ");
z=0;
for(e=d.length;
z<e;
z++)for(;
0<=u.indexOf(" "+d[z]+" ");
)u=u.replace(" "+d[z]+" "," ");
r.className=b?f.trim(u):""
}
}return this
},toggleClass:function(b,c){
var d=typeof b,r="boolean"==typeof c;
return f.isFunction(b)?this.each(function(d){
f(this).toggleClass(b.call(this,
d,this.className,c),c)
}):this.each(function(){
if("string"===d)for(var z,e=0,g=f(this),j=c,n=b.split(ha);
z=n[e++];
)j=r?j:!g.hasClass(z),g[j?"addClass":"removeClass"](z);
else if("undefined"===d||"boolean"===d)this.className&&f._data(this,"__className__",this.className),this.className=this.className||!1===b?"":f._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var c=0,d=this.length;
c<d;
c++)if(1===this[c].nodeType&&0<=(" "+this[c].className+" ").replace(Ob," ").indexOf(b))return!0;

return!1
},val:function(b){
var d,u,r,e=this[0];
if(arguments.length)return r=f.isFunction(b),this.each(function(u){
var e,z=f(this);
if(1===this.nodeType&&(r?e=b.call(this,u,z.val()):e=b,null==e?e="":"number"==typeof e?e+="":f.isArray(e)&&(e=f.map(e,function(b){
return null==b?"":b+""
})),d=f.valHooks[this.type]||f.valHooks[this.nodeName.toLowerCase()],!d||!("set"in d)||d.set(this,e,"value")===c))this.value=e
});
if(e)return d=f.valHooks[e.type]||f.valHooks[e.nodeName.toLowerCase()],d&&"get"in d&&(u=d.get(e,
"value"))!==c?u:(u=e.value,"string"==typeof u?u.replace(Qc,""):null==u?"":u)
}
});
f.extend({
valHooks:{
option:{
get:function(b){
var c=b.attributes.value;
return!c||c.specified?b.value:b.text
}
},select:{
get:function(b){
var c,d,r=b.selectedIndex,e=[],g=b.options,j="select-one"===b.type;
if(0>r)return null;
b=j?r:0;
for(d=j?r+1:g.length;
b<d;
b++)if(c=g[b],c.selected&&(f.support.optDisabled?!c.disabled:null===c.getAttribute("disabled"))&&(!c.parentNode.disabled||!f.nodeName(c.parentNode,"optgroup"))){
c=f(c).val();

if(j)return c;
e.push(c)
}return j&&!e.length&&g.length?f(g[r]).val():e
},set:function(b,c){
var d=f.makeArray(c);
return f(b).find("option").each(function(){
this.selected=0<=f.inArray(f(this).val(),d)
}),d.length||(b.selectedIndex=-1),d
}
}
},attrFn:{

},attr:function(b,d,u,r){
var e,g,j=b.nodeType;
if(b&&!(3===j||8===j||2===j)){
if(r&&f.isFunction(f.fn[d]))return f(b)[d](u);
if("undefined"==typeof b.getAttribute)return f.prop(b,d,u);
(r=1!==j||!f.isXMLDoc(b))&&(d=d.toLowerCase(),g=f.attrHooks[d]||(Pb.test(d)?Mb:
da));
if(u!==c){
if(null===u){
f.removeAttr(b,d);
return
}return g&&"set"in g&&r&&(e=g.set(b,u,d))!==c?e:(b.setAttribute(d,u+""),u)
}return g&&"get"in g&&r&&null!==(e=g.get(b,d))?e:(e=b.getAttribute(d),null===e?c:e)
}
},removeAttr:function(b,c){
var d,r,e,g,j=0;
if(c&&1===b.nodeType)for(r=c.split(ha);
j<r.length;
j++)(e=r[j])&&(d=f.propFix[e]||e,g=Pb.test(e),g||f.attr(b,e,""),b.removeAttribute(Qb?e:d),g&&d in b&&(b[d]=!1))
},attrHooks:{
type:{
set:function(b,c){
if(Rc.test(b.nodeName)&&b.parentNode)f.error("type property can't be changed");

else if(!f.support.radioValue&&"radio"===c&&f.nodeName(b,"input")){
var d=b.value;
return b.setAttribute("type",c),d&&(b.value=d),c
}
}
},value:{
get:function(b,c){
return da&&f.nodeName(b,"button")?da.get(b,c):c in b?b.value:null
},set:function(b,c,d){
if(da&&f.nodeName(b,"button"))return da.set(b,c,d);
b.value=c
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",
usemap:"useMap",frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,d,u){
var r,e,g,j=b.nodeType;
if(b&&!(3===j||8===j||2===j))return g=1!==j||!f.isXMLDoc(b),g&&(d=f.propFix[d]||d,e=f.propHooks[d]),u!==c?e&&"set"in e&&(r=e.set(b,u,d))!==c?r:b[d]=u:e&&"get"in e&&null!==(r=e.get(b,d))?r:b[d]
},propHooks:{
tabIndex:{
get:function(b){
var d=b.getAttributeNode("tabindex");
return d&&d.specified?parseInt(d.value,10):Sc.test(b.nodeName)||Tc.test(b.nodeName)&&b.href?0:c
}
}
}
});
Mb={
get:function(b,
d){
var u,r=f.prop(b,d);
return!0===r||"boolean"!=typeof r&&(u=b.getAttributeNode(d))&&!1!==u.nodeValue?d.toLowerCase():c
},set:function(b,c,d){
var r;
return!1===c?f.removeAttr(b,d):(r=f.propFix[d]||d,r in b&&(b[r]=!0),b.setAttribute(d,d.toLowerCase())),d
}
};
Qb||(Nb={
name:!0,id:!0,coords:!0
},da=f.valHooks.button={
get:function(b,d){
var f;
return f=b.getAttributeNode(d),f&&(Nb[d]?""!==f.value:f.specified)?f.value:c
},set:function(b,c,d){
var f=b.getAttributeNode(d);
return f||(f=D.createAttribute(d),b.setAttributeNode(f)),
f.value=c+""
}
},f.each(["width","height"],function(b,c){
f.attrHooks[c]=f.extend(f.attrHooks[c],{
set:function(b,d){
if(""===d)return b.setAttribute(c,"auto"),d
}
})
}),f.attrHooks.contenteditable={
get:da.get,set:function(b,c,d){
""===c&&(c="false");
da.set(b,c,d)
}
});
f.support.hrefNormalized||f.each(["href","src","width","height"],function(b,d){
f.attrHooks[d]=f.extend(f.attrHooks[d],{
get:function(b){
b=b.getAttribute(d,2);
return null===b?c:b
}
})
});
f.support.style||(f.attrHooks.style={
get:function(b){
return b.style.cssText.toLowerCase()||
c
},set:function(b,c){
return b.style.cssText=c+""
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
set:function(b,c){
if(f.isArray(c))return b.checked=0<=f.inArray(f(b).val(),c)
}
})
});
var fb=/^(?:textarea|input|select)$/i,Rb=/^([^\.]*|)(?:\.(.+)|)$/,Uc=/(?:^|\s)hover(\.\S+|)\b/,Vc=/^key/,Wc=/^(?:mouse|contextmenu)|click/,Sb=/^(?:focusinfocus|focusoutblur)$/,Tb=function(b){
return f.event.special.hover?b:b.replace(Uc,"mouseenter$1 mouseleave$1")
};
f.event={
add:function(b,d,u,r,e){
var g,j,n,l,q,t,m,p,s;
if(!(3===b.nodeType||8===b.nodeType||!d||!u||!(g=f._data(b)))){
u.handler&&(m=u,u=m.handler,e=m.selector);

u.guid||(u.guid=f.guid++);
(n=g.events)||(g.events=n={

});
(j=g.handle)||(g.handle=j=function(b){
return"undefined"!=typeof f&&(!b||f.event.triggered!==b.type)?f.event.dispatch.apply(j.elem,arguments):c
},j.elem=b);
d=f.trim(Tb(d)).split(" ");
for(g=0;
g<d.length;
g++){
l=Rb.exec(d[g])||[];
q=l[1];
t=(l[2]||"").split(".").sort();
s=f.event.special[q]||{

};
q=(e?s.delegateType:s.bindType)||q;
s=f.event.special[q]||{

};
l=f.extend({
type:q,origType:l[1],data:r,handler:u,guid:u.guid,selector:e,needsContext:e&&f.expr.match.needsContext.test(e),
namespace:t.join(".")
},m);
p=n[q];
if(!p&&(p=n[q]=[],p.delegateCount=0,!s.setup||!1===s.setup.call(b,r,t,j)))b.addEventListener?b.addEventListener(q,j,!1):b.attachEvent&&b.attachEvent("on"+q,j);
s.add&&(s.add.call(b,l),l.handler.guid||(l.handler.guid=u.guid));
e?p.splice(p.delegateCount++,0,l):p.push(l);
f.event.global[q]=!0
}b=null
}
},global:{

},remove:function(b,c,d,r,e){
var g,j,n,l,q,t,m,p,s,v,K=f.hasData(b)&&f._data(b);
if(K&&(m=K.events)){
c=f.trim(Tb(c||"")).split(" ");
for(g=0;
g<c.length;
g++)if(j=Rb.exec(c[g])||
[],n=l=j[1],j=j[2],n){
p=f.event.special[n]||{

};
n=(r?p.delegateType:p.bindType)||n;
s=m[n]||[];
q=s.length;
j=j?RegExp("(^|\\.)"+j.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(t=0;
t<s.length;
t++)v=s[t],(e||l===v.origType)&&(!d||d.guid===v.guid)&&(!j||j.test(v.namespace))&&(!r||r===v.selector||"**"===r&&v.selector)&&(s.splice(t--,1),v.selector&&s.delegateCount--,p.remove&&p.remove.call(b,v));
0===s.length&&q!==s.length&&((!p.teardown||!1===p.teardown.call(b,j,K.handle))&&f.removeEvent(b,
n,K.handle),delete m[n])
}else for(n in m)f.event.remove(b,n+c[g],d,r,!0);
f.isEmptyObject(m)&&(delete K.handle,f.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(d,B,u,r){
if(!u||3!==u.nodeType&&8!==u.nodeType){
var e,g,j,n,l,q,t,m=d.type||d;
n=[];
if(!Sb.test(m+f.event.triggered)&&(0<=m.indexOf("!")&&(m=m.slice(0,-1),e=!0),0<=m.indexOf(".")&&(n=m.split("."),m=n.shift(),n.sort()),u&&!f.event.customEvent[m]||f.event.global[m]))if(d="object"==typeof d?d[f.expando]?
d:new f.Event(m,d):new f.Event(m),d.type=m,d.isTrigger=!0,d.exclusive=e,d.namespace=n.join("."),d.namespace_re=d.namespace?RegExp("(^|\\.)"+n.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,n=0>m.indexOf(":")?"on"+m:"",u){
if(d.result=c,d.target||(d.target=u),B=null!=B?f.makeArray(B):[],B.unshift(d),l=f.event.special[m]||{

},!(l.trigger&&!1===l.trigger.apply(u,B))){
t=[[u,l.bindType||m]];
if(!r&&!l.noBubble&&!f.isWindow(u)){
g=l.delegateType||m;
e=Sb.test(g+m)?u:u.parentNode;
for(j=u;
e;
e=e.parentNode)t.push([e,g]),
j=e;
j===(u.ownerDocument||D)&&t.push([j.defaultView||j.parentWindow||b,g])
}for(g=0;
g<t.length&&!d.isPropagationStopped();
g++)e=t[g][0],d.type=t[g][1],(q=(f._data(e,"events")||{

})[d.type]&&f._data(e,"handle"))&&q.apply(e,B),(q=n&&e[n])&&f.acceptData(e)&&q.apply&&!1===q.apply(e,B)&&d.preventDefault();
return d.type=m,!r&&!d.isDefaultPrevented()&&(!l._default||!1===l._default.apply(u.ownerDocument,B))&&("click"!==m||!f.nodeName(u,"a"))&&f.acceptData(u)&&n&&u[m]&&("focus"!==m&&"blur"!==m||0!==d.target.offsetWidth)&&
!f.isWindow(u)&&(j=u[n],j&&(u[n]=null),f.event.triggered=m,u[m](),f.event.triggered=c,j&&(u[n]=j)),d.result
}
}else for(g in u=f.cache,u)u[g].events&&u[g].events[m]&&f.event.trigger(d,B,u[g].handle.elem,!0)
}
},dispatch:function(d){
d=f.event.fix(d||b.event);
var B,u,r,e,g,j,n=(f._data(this,"events")||{

})[d.type]||[],l=n.delegateCount,q=ca.call(arguments),t=!d.exclusive&&!d.namespace,m=f.event.special[d.type]||{

},p=[];
q[0]=d;
d.delegateTarget=this;
if(!(m.preDispatch&&!1===m.preDispatch.call(this,d))){
if(l&&
(!d.button||"click"!==d.type))for(u=d.target;
u!=this;
u=u.parentNode||this)if(!0!==u.disabled||"click"!==d.type){
e={

};
g=[];
for(B=0;
B<l;
B++)r=n[B],j=r.selector,e[j]===c&&(e[j]=r.needsContext?0<=f(j,this).index(u):f.find(j,this,null,[u]).length),e[j]&&g.push(r);
g.length&&p.push({
elem:u,matches:g
})
}n.length>l&&p.push({
elem:this,matches:n.slice(l)
});
for(B=0;
B<p.length&&!d.isPropagationStopped();
B++){
e=p[B];
d.currentTarget=e.elem;
for(u=0;
u<e.matches.length&&!d.isImmediatePropagationStopped();
u++)if(r=e.matches[u],
t||!d.namespace&&!r.namespace||d.namespace_re&&d.namespace_re.test(r.namespace))d.data=r.data,d.handleObj=r,r=((f.event.special[r.origType]||{

}).handle||r.handler).apply(e.elem,q),r!==c&&(d.result=r,!1===r&&(d.preventDefault(),d.stopPropagation()))
}return m.postDispatch&&m.postDispatch.call(this,d),d.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,c){
return null==b.which&&(b.which=null!=c.charCode?c.charCode:c.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,d){
var f,r,e,g=d.button,j=d.fromElement;
return null==b.pageX&&null!=d.clientX&&(f=b.target.ownerDocument||D,r=f.documentElement,e=f.body,b.pageX=d.clientX+(r&&r.scrollLeft||e&&e.scrollLeft||0)-(r&&r.clientLeft||
e&&e.clientLeft||0),b.pageY=d.clientY+(r&&r.scrollTop||e&&e.scrollTop||0)-(r&&r.clientTop||e&&e.clientTop||0)),!b.relatedTarget&&j&&(b.relatedTarget=j===b.target?d.toElement:j),!b.which&&g!==c&&(b.which=g&1?1:g&2?3:g&4?2:0),b
}
},fix:function(b){
if(b[f.expando])return b;
var c,d,r=b,e=f.event.fixHooks[b.type]||{

},g=e.props?this.props.concat(e.props):this.props;
b=f.Event(r);
for(c=g.length;
c;
)d=g[--c],b[d]=r[d];
return b.target||(b.target=r.srcElement||D),3===b.target.nodeType&&(b.target=b.target.parentNode),
b.metaKey=!!b.metaKey,e.filter?e.filter(b,r):b
},special:{
load:{
noBubble:!0
},focus:{
delegateType:"focusin"
},blur:{
delegateType:"focusout"
},beforeunload:{
setup:function(b,c,d){
f.isWindow(this)&&(this.onbeforeunload=d)
},teardown:function(b,c){
this.onbeforeunload===c&&(this.onbeforeunload=null)
}
}
},simulate:function(b,c,d,r){
b=f.extend(new f.Event,d,{
type:b,isSimulated:!0,originalEvent:{

}
});
r?f.event.trigger(b,null,c):f.event.dispatch.call(c,b);
b.isDefaultPrevented()&&d.preventDefault()
}
};
f.event.handle=
f.event.dispatch;
f.removeEvent=D.removeEventListener?function(b,c,d){
b.removeEventListener&&b.removeEventListener(c,d,!1)
}:function(b,c,d){
c="on"+c;
b.detachEvent&&("undefined"==typeof b[c]&&(b[c]=null),b.detachEvent(c,d))
};
f.Event=function(b,c){
if(this instanceof f.Event)b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?m:e):this.type=b,c&&f.extend(this,c),this.timeStamp=b&&b.timeStamp||f.now(),
this[f.expando]=!0;
else return new f.Event(b,c)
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
},isDefaultPrevented:e,isPropagationStopped:e,isImmediatePropagationStopped:e
};

f.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(b,c){
f.event.special[b]={
delegateType:c,bindType:c,handle:function(b){
var d,A=b.relatedTarget,e=b.handleObj;
if(!A||A!==this&&!f.contains(this,A))b.type=e.origType,d=e.handler.apply(this,arguments),b.type=c;
return d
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
if(fb.test(this.nodeName)){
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
fb.test(b.nodeName)&&!f._data(b,"_change_attached")&&(f.event.add(b,"change._change",function(b){
this.parentNode&&!b.isSimulated&&!b.isTrigger&&
f.event.simulate("change",this.parentNode,b,!0)
}),f._data(b,"_change_attached",!0))
})
},handle:function(b){
var c=b.target;
if(this!==c||b.isSimulated||b.isTrigger||"radio"!==c.type&&"checkbox"!==c.type)return b.handleObj.handler.apply(this,arguments)
},teardown:function(){
return f.event.remove(this,"._change"),!fb.test(this.nodeName)
}
});
f.support.focusinBubbles||f.each({
focus:"focusin",blur:"focusout"
},function(b,c){
var d=0,r=function(b){
f.event.simulate(c,b.target,f.event.fix(b),!0)
};
f.event.special[c]=
{
setup:function(){
0===d++&&D.addEventListener(b,r,!0)
},teardown:function(){
0===--d&&D.removeEventListener(b,r,!0)
}
}
});
f.fn.extend({
on:function(b,d,u,r,g){
var j,n;
if("object"==typeof b){
"string"!=typeof d&&(u=u||d,d=c);
for(n in b)this.on(n,d,u,b[n],g);
return this
}null==u&&null==r?(r=d,u=d=c):null==r&&("string"==typeof d?(r=u,u=c):(r=u,u=d,d=c));
if(!1===r)r=e;
else if(!r)return this;
return 1===g&&(j=r,r=function(b){
return f().off(b),j.apply(this,arguments)
},r.guid=j.guid||(j.guid=f.guid++)),this.each(function(){
f.event.add(this,
b,r,u,d)
})
},one:function(b,c,d,f){
return this.on(b,c,d,f,1)
},off:function(b,d,u){
var r,g;
if(b&&b.preventDefault&&b.handleObj)return r=b.handleObj,f(b.delegateTarget).off(r.namespace?r.origType+"."+r.namespace:r.origType,r.selector,r.handler),this;
if("object"==typeof b){
for(g in b)this.off(g,d,b[g]);
return this
}if(!1===d||"function"==typeof d)u=d,d=c;
return!1===u&&(u=e),this.each(function(){
f.event.remove(this,b,u,d)
})
},bind:function(b,c,d){
return this.on(b,null,c,d)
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
b.guid||f.guid++,r=0,e=function(d){
var u=(f._data(this,"lastToggle"+b.guid)||0)%r;
return f._data(this,"lastToggle"+b.guid,u+1),d.preventDefault(),c[u].apply(this,arguments)||!1
};
for(e.guid=d;
r<c.length;
)c[r++].guid=d;
return this.click(e)
},hover:function(b,c){
return this.mouseenter(b).mouseleave(c||b)
}
});
f.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),
function(b,c){
f.fn[c]=function(b,d){
return null==d&&(d=b,b=null),0<arguments.length?this.on(c,null,b,d):this.trigger(c)
};
Vc.test(c)&&(f.event.fixHooks[c]=f.event.keyHooks);
Wc.test(c)&&(f.event.fixHooks[c]=f.event.mouseHooks)
});
var Xc=b,F=function(b,c,d,f){
d=d||[];
c=c||Z;
var e,g,j,n,l=c.nodeType;
if(!b||"string"!=typeof b)return d;
if(1!==l&&9!==l)return[];
j=Ma(c);
if(!j&&!f&&(e=Yc.exec(b)))if(n=e[1])if(9===l){
g=c.getElementById(n);
if(!g||!g.parentNode)return d;
if(g.id===n)return d.push(g),d
}else{
if(c.ownerDocument&&
(g=c.ownerDocument.getElementById(n))&&Ub(c,g)&&g.id===n)return d.push(g),d
}else{
if(e[2])return qa.apply(d,ra.call(c.getElementsByTagName(b),0)),d;
if((n=e[3])&&Vb&&c.getElementsByClassName)return qa.apply(d,ra.call(c.getElementsByClassName(n),0)),d
}return gb(b.replace(Na,"$1"),c,d,f,j)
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
return aa(function(c){
return c=
+c,aa(function(d,f){
for(var e,g=b([],d.length,c),j=g.length;
j--;
)d[e=g[j]]&&(d[e]=!(f[e]=d[e]))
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
var d,f,e,g,j,n,l;
if(j=Xb[I][b])return c?0:j.slice(0);
j=b;
n=[];
for(l=N.preFilter;
j;
){
if(!d||(f=Zc.exec(j)))f&&(j=j.slice(f[0].length)),n.push(e=[]);
d=!1;
if(f=$c.exec(j))e.push(d=new Yb(f.shift())),j=j.slice(d.length),d.type=f[0].replace(Na," ");
for(g in N.filter)(f=Pa[g].exec(j))&&
(!l[g]||(f=l[g](f,Z,!0)))&&(e.push(d=new Yb(f.shift())),j=j.slice(d.length),d.type=g,d.matches=f);
if(!d)break
}return c?j.length:j?F.error(b):Xb(b,n).slice(0)
},ib=function(b,c,d){
var f=c.dir,e=d&&"parentNode"===c.dir,g=ad++;
return c.first?function(c,d,B){
for(;
c=c[f];
)if(e||1===c.nodeType)return b(c,d,B)
}:function(c,d,B){
if(B)for(;
c=c[f];
){
if((e||1===c.nodeType)&&b(c,d,B))return c
}else for(var u,j=ya+" "+g+" ",n=j+hb;
c=c[f];
)if(e||1===c.nodeType){
if((u=c[I])===n)return c.sizset;
if("string"==typeof u&&
0===u.indexOf(j)){
if(c.sizset)return c
}else{
c[I]=n;
if(b(c,d,B))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},jb=function(b){
return 1<b.length?function(c,d,f){
for(var e=b.length;
e--;
)if(!b[e](c,d,f))return!1;
return!0
}:b[0]
},Ra=function(b,c,d,f,e){
for(var g,j=[],n=0,l=b.length,q=null!=c;
n<l;
n++)if(g=b[n])if(!d||d(g,f,e))j.push(g),q&&c.push(n);
return j
},kb=function(b,c,d,f,e,g){
return f&&!f[I]&&(f=kb(f)),e&&!e[I]&&(e=kb(e,g)),aa(function(g,j,n,l){
if(!g||!e){
var q,t,m=[],E=[],p=j.length;
if(!(t=g)){
t=c||"*";
var s=
n.nodeType?[n]:n,v=[];
q=0;
for(var K=s.length;
q<K;
q++)F(t,s[q],v,g);
t=v
}s=b&&(g||!c)?Ra(t,m,b,n,l):t;
v=d?e||(g?b:p||f)?[]:j:s;
d&&d(s,v,n,l);
if(f){
t=Ra(v,E);
f(t,[],n,l);
for(n=t.length;
n--;
)if(q=t[n])v[E[n]]=!(s[E[n]]=q)
}if(g)for(n=b&&v.length;
n--;
){
if(q=v[n])g[m[n]]=!(j[m[n]]=q)
}else v=Ra(v===j?v.splice(p,v.length):v),e?e(null,j,v,l):qa.apply(j,v)
}
})
},lb=function(b){
var c,d,f,e=b.length,g=N.relative[b[0].type];
d=g||N.relative[" "];
for(var j=g?1:0,n=ib(function(b){
return b===c
},d,!0),l=ib(function(b){
return-1<
Zb.call(c,b)
},d,!0),q=[function(b,d,A){
return!g&&(A||d!==Sa)||((c=d).nodeType?n(b,d,A):l(b,d,A))
}];
j<e;
j++)if(d=N.relative[b[j].type])q=[ib(jb(q),d)];
else{
d=N.filter[b[j].type].apply(null,b[j].matches);
if(d[I]){
for(f=++j;
f<e&&!N.relative[b[f].type];
f++);
return kb(1<j&&jb(q),1<j&&b.slice(0,j-1).join("").replace(Na,"$1"),d,j<f&&lb(b.slice(j,f)),f<e&&lb(b=b.slice(f)),f<e&&b.join(""))
}q.push(d)
}return jb(q)
},gb=function(b,c,d,f,e){
var g,j,n,l,q=Qa(b);
if(!f&&1===q.length){
j=q[0]=q[0].slice(0);
if(2<j.length&&
"ID"===(n=j[0]).type&&9===c.nodeType&&!e&&N.relative[j[1].type]){
c=N.find.ID(n.matches[0].replace(la,""),c,e)[0];
if(!c)return d;
b=b.slice(j.shift().length)
}for(g=Pa.POS.test(b)?-1:j.length-1;
0<=g;
g--){
n=j[g];
if(N.relative[l=n.type])break;
if(l=N.find[l])if(f=l(n.matches[0].replace(la,""),mb.test(j[0].type)&&c.parentNode||c,e)){
j.splice(g,1);
b=f.length&&j.join("");
if(!b)return qa.apply(d,ra.call(f,0)),d;
break
}
}
}return nb(b,q)(f,c,e,d,mb.test(b)),d
},$b=function(){

},hb,ob,N,Ta,Ma,Ub,nb,pb,za,Sa,ac=!0,
I=("sizcache"+Math.random()).replace(".",""),Yb=String,Z=Xc.document,Y=Z.documentElement,ya=0,ad=0,bd=[].pop,qa=[].push,ra=[].slice,Zb=[].indexOf||function(b){
for(var c=0,d=this.length;
c<d;
c++)if(this[c]===b)return c;
return-1
},aa=function(b,c){
return b[I]=null==c||c,b
},qb=function(){
var b={

},c=[];
return aa(function(d,f){
return c.push(d)>N.cacheLength&&delete b[c.shift()],b[d]=f
},b)
},bc=qb(),Xb=qb(),cc=qb(),dc="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",rb=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+dc+")|[^:]|\\\\.)*|.*))\\)|)",Na=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Zc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,$c=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,cd=RegExp(rb),Yc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,mb=/[\x20\t\r\n\f]*[+~]/,dd=/h\d/i,ed=/input|select|textarea|button/i,la=/\\(?!\\)/g,
Pa={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+dc),PSEUDO:RegExp("^"+rb),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
"i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)","i")
},ea=function(b){
var c=Z.createElement("div");
try{
return b(c)
}catch(d){
return!1
}finally{

}
},fd=ea(function(b){
return b.appendChild(Z.createComment("")),!b.getElementsByTagName("*").length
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
b.id=I+0;
b.innerHTML="<a name='"+I+"'></a><div name='"+I+"'></div>";
Y.insertBefore(b,Y.firstChild);
var c=Z.getElementsByName&&
Z.getElementsByName(I).length===2+Z.getElementsByName(I+0).length;
return ob=!Z.getElementById(I),Y.removeChild(b),c
});
try{
ra.call(Y.childNodes,0)[0].nodeType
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
var c,d="",f=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)d+=Ta(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[f];
f++)d+=Ta(c);
return d
};
Ma=F.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Ub=F.contains=Y.contains?function(b,c){
var d=9===b.nodeType?b.documentElement:b,f=c&&c.parentNode;
return b===f||!(!f||!(1===f.nodeType&&d.contains&&d.contains(f)))
}:Y.compareDocumentPosition?function(b,c){
return c&&!!(b.compareDocumentPosition(c)&16)
}:function(b,c){
for(;
c=c.parentNode;
)if(c===b)return!0;

return!1
};
F.attr=function(b,c){
var d,f=Ma(b);
return f||(c=c.toLowerCase()),(d=N.attrHandle[c])?d(b):f||hd?b.getAttribute(c):(d=b.getAttributeNode(c),d?"boolean"==typeof b[c]?b[c]?c:null:d.specified?d.value:null:null)
};
N=F.selectors={
cacheLength:50,createPseudo:aa,match:Pa,attrHandle:gd?{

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
for(var f,e=[],g=0;
f=d[g];
g++)1===f.nodeType&&e.push(f);
return e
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
var c=bc[I][b];
return c||(c=bc(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
return c.test(b.className||"undefined"!==typeof b.getAttribute&&b.getAttribute("class")||"")
}
},ATTR:function(b,c,d){
return function(f){
f=F.attr(f,b);
return null==f?"!="===c:c?(f+="","="===
c?f===d:"!="===c?f!==d:"^="===c?d&&0===f.indexOf(d):"*="===c?d&&-1<f.indexOf(d):"$="===c?d&&f.substr(f.length-d.length)===d:"~="===c?-1<(" "+f+" ").indexOf(d):"|="===c?f===d||f.substr(0,d.length+1)===d+"-":!1):!0
}
},CHILD:function(b,c,d,f){
return"nth"===b?function(b){
var c,A;
c=b.parentNode;
if(1===d&&0===f)return!0;
if(c){
A=0;
for(c=c.firstChild;
c&&!(1===c.nodeType&&(A++,b===c));
c=c.nextSibling);

}return A-=f,A===d||0===A%d&&0<=A/d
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
var d,f=N.pseudos[b]||N.setFilters[b.toLowerCase()]||F.error("unsupported pseudo: "+b);
return f[I]?f(c):1<f.length?(d=[b,b,"",c],N.setFilters.hasOwnProperty(b.toLowerCase())?aa(function(b,d){
for(var A,e=f(b,c),g=e.length;
g--;
)A=Zb.call(b,e[g]),b[A]=!(d[A]=e[g])
}):function(b){
return f(b,0,d)
}):f
}
},pseudos:{
not:aa(function(b){
var c=[],d=[],f=nb(b.replace(Na,"$1"));

return f[I]?aa(function(b,c,d,A){
A=f(b,null,A,[]);
for(var e=b.length;
e--;
)if(d=A[e])b[e]=!(c[e]=d)
}):function(b,A,e){
return c[0]=b,f(c,null,e,d),!d.pop()
}
}),has:aa(function(b){
return function(c){
return 0<F(b,c).length
}
}),contains:aa(function(b){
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
return!N.pseudos.empty(b)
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
pb=Y.compareDocumentPosition?function(b,c){
return b===c?(za=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return za=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var d,f,e=[],g=[];
d=b.parentNode;
f=c.parentNode;
var j=d;
if(d===f)return Oa(b,c);
if(!d)return-1;
if(!f)return 1;
for(;
j;
)e.unshift(j),j=j.parentNode;
for(j=f;
j;
)g.unshift(j),j=j.parentNode;
d=e.length;
f=g.length;
for(j=0;
j<d&&j<f;
j++)if(e[j]!==g[j])return Oa(e[j],g[j]);
return j===d?Oa(b,g[j],-1):Oa(e[j],c,1)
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
var d,f=[],e=[],g=cc[I][b];
if(!g){
c||(c=Qa(b));
for(d=c.length;
d--;
)g=lb(c[d]),g[I]?f.push(g):e.push(g);
var j=0<f.length,n=0<e.length,l=function(b,c,d,A,g){
var u,B,q=[],t=0,m="0",p=b&&[],E=null!=g,s=Sa,v=b||n&&N.find.TAG("*",g&&c.parentNode||c),K=ya+=null==s?1:Math.E;
for(E&&(Sa=c!==Z&&c,hb=l.el);
null!=(g=v[m]);
m++){
if(n&&g){
for(u=0;
B=e[u];
u++)if(B(g,c,d)){
A.push(g);
break
}E&&(ya=K,hb=
++l.el)
}j&&((g=!B&&g)&&t--,b&&p.push(g))
}t+=m;
if(j&&m!==t){
for(u=0;
B=f[u];
u++)B(p,q,c,d);
if(b){
if(0<t)for(;
m--;
)!p[m]&&!q[m]&&(q[m]=bd.call(A));
q=Ra(q)
}qa.apply(A,q);
E&&!b&&0<q.length&&1<t+f.length&&F.uniqueSort(A)
}return E&&(ya=K,Sa=s),p
};
d=(l.el=0,j?aa(l):l);
g=cc(b,d)
}return g
};
if(Z.querySelectorAll){
var ec,jd=gb,kd=/'|\\/g,ld=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,ba=[":focus"],Ua=[":active",":focus"],Va=Y.matchesSelector||Y.mozMatchesSelector||Y.webkitMatchesSelector||Y.oMatchesSelector||
Y.msMatchesSelector;
ea(function(b){
b.innerHTML="<select><option selected=''></option></select>";
b.querySelectorAll("[selected]").length||ba.push("\\[[\\x20\\t\\r\\n\\f]*(?:checked|disabled|ismap|multiple|readonly|selected|value)");
b.querySelectorAll(":checked").length||ba.push(":checked")
});
ea(function(b){
b.innerHTML="<p test=''></p>";
b.querySelectorAll("[test^='']").length&&ba.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:\"\"|'')");
b.innerHTML="<input type='hidden'/>";
b.querySelectorAll(":enabled").length||
ba.push(":enabled",":disabled")
});
ba=RegExp(ba.join("|"));
gb=function(b,c,d,f,e){
if(!f&&!e&&(!ba||!ba.test(b))){
var g,j,n=!0,l=I;
j=c;
g=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
g=Qa(b);
(n=c.getAttribute("id"))?l=n.replace(kd,"\\$&"):c.setAttribute("id",l);
l="[id='"+l+"'] ";
for(j=g.length;
j--;
)g[j]=l+g[j].join("");
j=mb.test(b)&&c.parentNode||c;
g=g.join(",")
}if(g)try{
return qa.apply(d,ra.call(j.querySelectorAll(g),0)),d
}catch(q){

}finally{
n||c.removeAttribute("id")
}
}return jd(b,
c,d,f,e)
};
Va&&(ea(function(b){
ec=Va.call(b,"div");
try{
Va.call(b,"[test!='']:sizzle"),Ua.push("!=",rb)
}catch(c){

}
}),Ua=RegExp(Ua.join("|")),F.matchesSelector=function(b,c){
c=c.replace(ld,"='$1']");
if(!Ma(b)&&!Ua.test(c)&&(!ba||!ba.test(c)))try{
var d=Va.call(b,c);
if(d||ec||b.document&&11!==b.document.nodeType)return d
}catch(f){

}return 0<F(c,null,null,[b]).length
})
}N.pseudos.nth=N.pseudos.eq;
N.filters=$b.prototype=N.pseudos;
N.setFilters=new $b;
F.attr=f.attr;
f.find=F;
f.expr=F.selectors;
f.expr[":"]=f.expr.pseudos;

f.unique=F.uniqueSort;
f.text=F.getText;
f.isXMLDoc=F.isXML;
f.contains=F.contains;
var md=/Until$/,nd=/^(?:parents|prev(?:Until|All))/,wc=/^.[^:#\[\.,]*$/,fc=f.expr.match.needsContext,od={
children:!0,contents:!0,next:!0,prev:!0
};
f.fn.extend({
find:function(b){
var c,d,e,g,j,n,l=this;
if("string"!=typeof b)return f(b).filter(function(){
c=0;
for(d=l.length;
c<d;
c++)if(f.contains(l[c],this))return!0
});
n=this.pushStack("","find",b);
c=0;
for(d=this.length;
c<d;
c++)if(e=n.length,f.find(b,this[c],n),0<c)for(g=e;
g<
n.length;
g++)for(j=0;
j<e;
j++)if(n[j]===n[g]){
n.splice(g--,1);
break
}return n
},has:function(b){
var c,d=f(b,this),e=d.length;
return this.filter(function(){
for(c=0;
c<e;
c++)if(f.contains(this,d[c]))return!0
})
},not:function(b){
return this.pushStack(g(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(g(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?fc.test(b)?0<=f(b,this.context).index(this[0]):0<f.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,
e=0,g=this.length,j=[],n=fc.test(b)||"string"!=typeof b?f(b,c||this.context):0;
e<g;
e++)for(d=this[e];
d&&d.ownerDocument&&d!==c&&11!==d.nodeType;
){
if(n?-1<n.index(d):f.find.matchesSelector(d,b)){
j.push(d);
break
}d=d.parentNode
}return j=1<j.length?f.unique(j):j,this.pushStack(j,"closest",b)
},index:function(b){
return b?"string"==typeof b?f.inArray(this[0],f(b)):f.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var d="string"==typeof b?f(b,c):f.makeArray(b&&
b.nodeType?[b]:b),e=f.merge(this.get(),d);
return this.pushStack(p(d[0])||p(e[0])?e:f.unique(e))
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
return v(b,"nextSibling")
},prev:function(b){
return v(b,"previousSibling")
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
var g=f.map(this,c,d);
return md.test(b)||
(e=d),e&&"string"==typeof e&&(g=f.filter(e,g)),g=1<this.length&&!od[b]?f.unique(g):g,1<this.length&&nd.test(b)&&(g=g.reverse()),this.pushStack(g,b,ca.call(arguments).join(","))
}
});
f.extend({
filter:function(b,c,d){
return d&&(b=":not("+b+")"),1===c.length?f.find.matchesSelector(c[0],b)?[c[0]]:[]:f.find.matches(b,c)
},dir:function(b,d,e){
var g=[];
for(b=b[d];
b&&9!==b.nodeType&&(e===c||1!==b.nodeType||!f(b).is(e));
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
var yb="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",pd=/ jQuery\d+="(?:null|\d+)"/g,sb=/^\s+/,gc=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,hc=/<([\w:]+)/,qd=/<tbody/i,rd=/<|&#?\w+;
/,sd=/<(?:script|style|link)/i,td=/<(?:script|object|embed|option|style)/i,tb=RegExp("<(?:"+yb+")[\\s/>]","i"),zb=/^(?:checkbox|radio)$/,
ic=/checked\s*(?:[^=]|=\s*.checked.)/i,ud=/\/(java|ecma)script/i,vd=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,X={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},jc=l(D),ub=jc.appendChild(D.createElement("div"));
X.optgroup=
X.option;
X.tbody=X.tfoot=X.colgroup=X.caption=X.thead;
X.th=X.td;
f.support.htmlSerialize||(X._default=[1,"X<div>","</div>"]);
f.fn.extend({
text:function(b){
return f.access(this,function(b){
return b===c?f.text(this):this.empty().append((this[0]&&this[0].ownerDocument||D).createTextNode(b))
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
if(!p(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this)
});
if(arguments.length){
var b=f.clean(arguments);
return this.pushStack(f.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!p(this[0]))return this.domManip(arguments,!1,function(b){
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

},e=0,g=this.length;
if(b===c)return 1===d.nodeType?d.innerHTML.replace(pd,""):c;
if("string"==typeof b&&!sd.test(b)&&(f.support.htmlSerialize||!tb.test(b))&&(f.support.leadingWhitespace||!sb.test(b))&&
!X[(hc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(gc,"<$1></$2>");
try{
for(;
e<g;
e++)d=this[e]||{

},1===d.nodeType&&(f.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(j){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return p(this[0])?this.length?this.pushStack(f(f.isFunction(b)?b():b),"replaceWith",b):this:f.isFunction(b)?this.each(function(c){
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
var g,j,n,l=0,q=b[0],t=[],m=this.length;
if(!f.support.checkClone&&1<m&&"string"==typeof q&&ic.test(q))return this.each(function(){
f(this).domManip(b,d,e)
});
if(f.isFunction(q))return this.each(function(g){
var j=f(this);
b[0]=q.call(this,g,d?j.html():c);
j.domManip(b,d,e)
});
if(this[0]){
g=f.buildFragment(b,this,t);
n=g.fragment;

j=n.firstChild;
1===n.childNodes.length&&(n=j);
if(j){
d=d&&f.nodeName(j,"tr");
for(g=g.cacheable||m-1;
l<m;
l++)e.call(d&&f.nodeName(this[l],"table")?this[l].getElementsByTagName("tbody")[0]||this[l].appendChild(this[l].ownerDocument.createElement("tbody")):this[l],l===g?n:f.clone(n,!0,!0))
}n=j=null;
t.length&&f.each(t,function(b,c){
c.src?f.ajax?f.ajax({
url:c.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):f.error("no ajax"):f.globalEval((c.text||c.textContent||c.innerHTML||"").replace(vd,
""));
c.parentNode&&c.parentNode.removeChild(c)
})
}return this
}
});
f.buildFragment=function(b,d,e){
var g,j,n,l=b[0];
return d=d||D,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof l&&512>l.length&&d===D&&"<"===l.charAt(0)&&!td.test(l)&&(f.support.checkClone||!ic.test(l))&&(f.support.html5Clone||!tb.test(l))&&(j=!0,g=f.fragments[l],n=g!==c),g||(g=d.createDocumentFragment(),f.clean(b,d,g,e),j&&(f.fragments[l]=n&&g)),{
fragment:g,cacheable:j
}
};
f.fragments={

};
f.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
f.fn[b]=function(d){
var e,g=0,j=[];
d=f(d);
var n=d.length;
e=1===this.length&&this[0].parentNode;
if((null==e||e&&11===e.nodeType&&1===e.childNodes.length)&&1===n)return d[c](this[0]),this;
for(;
g<n;
g++)e=(0<g?this.clone(!0):this).get(),f(d[g])[c](e),j=j.concat(e);
return this.pushStack(j,b,d.selector)
}
});
f.extend({
clone:function(b,c,d){
var e,g,j,l;
f.support.html5Clone||f.isXMLDoc(b)||!tb.test("<"+b.nodeName+
">")?l=b.cloneNode(!0):(ub.innerHTML=b.outerHTML,ub.removeChild(l=ub.firstChild));
if((!f.support.noCloneEvent||!f.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!f.isXMLDoc(b)){
n(b,l);
e=q(b);
g=q(l);
for(j=0;
e[j];
++j)g[j]&&n(e[j],g[j])
}if(c&&(s(b,l),d)){
e=q(b);
g=q(l);
for(j=0;
e[j];
++j)s(e[j],g[j])
}return l
},clean:function(b,c,d,e){
var g,j,n,q,m,p,s,v=c===D&&jc,K=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=D;
for(g=0;
null!=(n=b[g]);
g++)if("number"==typeof n&&(n+=""),n){
if("string"==
typeof n)if(rd.test(n)){
v=v||l(c);
p=c.createElement("div");
v.appendChild(p);
n=n.replace(gc,"<$1></$2>");
j=(hc.exec(n)||["",""])[1].toLowerCase();
q=X[j]||X._default;
m=q[0];
for(p.innerHTML=q[1]+n+q[2];
m--;
)p=p.lastChild;
if(!f.support.tbody){
m=qd.test(n);
q="table"===j&&!m?p.firstChild&&p.firstChild.childNodes:"<table>"===q[1]&&!m?p.childNodes:[];
for(j=q.length-1;
0<=j;
--j)f.nodeName(q[j],"tbody")&&!q[j].childNodes.length&&q[j].parentNode.removeChild(q[j])
}!f.support.leadingWhitespace&&sb.test(n)&&p.insertBefore(c.createTextNode(sb.exec(n)[0]),
p.firstChild);
n=p.childNodes;
p.parentNode.removeChild(p)
}else n=c.createTextNode(n);
n.nodeType?K.push(n):f.merge(K,n)
}p&&(n=p=v=null);
if(!f.support.appendChecked)for(g=0;
null!=(n=K[g]);
g++)f.nodeName(n,"input")?t(n):"undefined"!=typeof n.getElementsByTagName&&f.grep(n.getElementsByTagName("input"),t);
if(d){
b=function(b){
if(!b.type||ud.test(b.type))return e?e.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(g=0;
null!=(n=K[g]);
g++)if(!f.nodeName(n,"script")||!b(n))d.appendChild(n),
"undefined"!=typeof n.getElementsByTagName&&(s=f.grep(f.merge([],n.getElementsByTagName("script")),b),K.splice.apply(K,[g+1,0].concat(s)),g+=s.length)
}return K
},cleanData:function(b,c){
for(var d,e,g,j,n=0,l=f.expando,q=f.cache,t=f.support.deleteExpando,m=f.event.special;
null!=(g=b[n]);
n++)if(c||f.acceptData(g))if(d=(e=g[l])&&q[e]){
if(d.events)for(j in d.events)m[j]?f.event.remove(g,j):f.removeEvent(g,j,d.handle);
q[e]&&(delete q[e],t?delete g[l]:g.removeAttribute?g.removeAttribute(l):g[l]=null,f.deletedIds.push(e))
}
}
});

var Wa,fa;
f.uaMatch=function(b){
b=b.toLowerCase();
b=/(chrome)[ \/]([\w.]+)/.exec(b)||/(webkit)[ \/]([\w.]+)/.exec(b)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(b)||/(msie) ([\w.]+)/.exec(b)||0>b.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(b)||[];
return{
browser:b[1]||"",version:b[2]||"0"
}
};
Wa=f.uaMatch(Bc.userAgent);
fa={

};
Wa.browser&&(fa[Wa.browser]=!0,fa.version=Wa.version);
fa.chrome?fa.webkit=!0:fa.webkit&&(fa.safari=!0);
f.browser=fa;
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
var c=b(D);
return b
};
var S,na,oa,vb=/alpha\([^)]*\)/i,wd=/opacity=([^)]*)/,xd=/^(top|right|bottom|left)$/,yd=/^(none|table(?!-c[ea]).+)/,kc=/^margin/,xc=RegExp("^("+Ga+")(.*)$","i"),Aa=RegExp("^("+Ga+")(?!px)[a-z%]+$","i"),zd=RegExp("^([-+])=("+Ga+")","i"),$a={

},Ad={
position:"absolute",
visibility:"hidden",display:"block"
},lc={
letterSpacing:0,fontWeight:400
},ga=["Top","Right","Bottom","Left"],Ab=["Webkit","O","Moz","ms"],Bd=f.fn.toggle;
f.fn.extend({
css:function(b,d){
return f.access(this,function(b,d,e){
return e!==c?f.style(b,d,e):f.css(b,d)
},b,d,1<arguments.length)
},show:function(){
return G(this,!0)
},hide:function(){
return G(this)
},toggle:function(b,c){
var d="boolean"==typeof b;
return f.isFunction(b)&&f.isFunction(c)?Bd.apply(this,arguments):this.each(function(){
(d?b:P(this))?f(this).show():
f(this).hide()
})
}
});
f.extend({
cssHooks:{
opacity:{
get:function(b,c){
if(c){
var d=S(b,"opacity");
return""===d?"1":d
}
}
}
},cssNumber:{
fillOpacity:!0,fontWeight:!0,lineHeight:!0,opacity:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0
},cssProps:{
"float":f.support.cssFloat?"cssFloat":"styleFloat"
},style:function(b,d,e,g){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var j,n,l,q=f.camelCase(d),t=b.style;
d=f.cssProps[q]||(f.cssProps[q]=K(t,q));
l=f.cssHooks[d]||f.cssHooks[q];
if(e===c)return l&&"get"in l&&(j=l.get(b,
!1,g))!==c?j:t[d];
n=typeof e;
"string"===n&&(j=zd.exec(e))&&(e=(j[1]+1)*j[2]+parseFloat(f.css(b,d)),n="number");
if(!(null==e||"number"===n&&isNaN(e)))if("number"===n&&!f.cssNumber[q]&&(e+="px"),!l||!("set"in l)||(e=l.set(b,e,g))!==c)try{
t[d]=e
}catch(m){

}
}
},css:function(b,d,e,g){
var j,n,l,q=f.camelCase(d);
return d=f.cssProps[q]||(f.cssProps[q]=K(b.style,q)),l=f.cssHooks[d]||f.cssHooks[q],l&&"get"in l&&(j=l.get(b,!0,g)),j===c&&(j=S(b,d)),"normal"===j&&d in lc&&(j=lc[d]),e||g!==c?(n=parseFloat(j),e||
f.isNumeric(n)?n||0:j):j
},swap:function(b,c,d){
var f,e={

};
for(f in c)e[f]=b.style[f],b.style[f]=c[f];
d=d.call(b);
for(f in c)b.style[f]=e[f];
return d
}
});
b.getComputedStyle?S=function(c,d){
var e,g,j,n,l=b.getComputedStyle(c,null),q=c.style;
return l&&(e=l[d],""===e&&!f.contains(c.ownerDocument,c)&&(e=f.style(c,d)),Aa.test(e)&&kc.test(d)&&(g=q.width,j=q.minWidth,n=q.maxWidth,q.minWidth=q.maxWidth=q.width=e,e=l.width,q.width=g,q.minWidth=j,q.maxWidth=n)),e
}:D.documentElement.currentStyle&&(S=function(b,
c){
var d,f,e=b.currentStyle&&b.currentStyle[c],g=b.style;
return null==e&&g&&g[c]&&(e=g[c]),Aa.test(e)&&!xd.test(c)&&(d=g.left,f=b.runtimeStyle&&b.runtimeStyle.left,f&&(b.runtimeStyle.left=b.currentStyle.left),g.left="fontSize"===c?"1em":e,e=g.pixelLeft+"px",g.left=d,f&&(b.runtimeStyle.left=f)),""===e?"auto":e
});
f.each(["height","width"],function(b,c){
f.cssHooks[c]={
get:function(b,d,e){
if(d)return 0===b.offsetWidth&&yd.test(S(b,"display"))?f.swap(b,Ad,function(){
return H(b,c,e)
}):H(b,c,e)
},set:function(b,
d,e){
return L(b,d,e?Za(b,c,e,f.support.boxSizing&&"border-box"===f.css(b,"boxSizing")):0)
}
}
});
f.support.opacity||(f.cssHooks.opacity={
get:function(b,c){
return wd.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var d=b.style,e=b.currentStyle,g=f.isNumeric(c)?"alpha(opacity="+100*c+")":"",j=e&&e.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===f.trim(j.replace(vb,""))&&d.removeAttribute&&(d.removeAttribute("filter"),e&&!e.filter)))d.filter=
vb.test(j)?j.replace(vb,g):j+" "+g
}
});
f(function(){
f.support.reliableMarginRight||(f.cssHooks.marginRight={
get:function(b,c){
return f.swap(b,{
display:"inline-block"
},function(){
if(c)return S(b,"marginRight")
})
}
});
!f.support.pixelPosition&&f.fn.position&&f.each(["top","left"],function(b,c){
f.cssHooks[c]={
get:function(b,d){
if(d){
var e=S(b,c);
return Aa.test(e)?f(b).position()[c]+"px":e
}
}
}
})
});
f.expr&&f.expr.filters&&(f.expr.filters.hidden=function(b){
return 0===b.offsetWidth&&0===b.offsetHeight||!f.support.reliableHiddenOffsets&&
"none"===(b.style&&b.style.display||S(b,"display"))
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
d++)e[b+ga[d]+c]=f[d]||f[d-2]||f[0];
return e
}
};
kc.test(b)||(f.cssHooks[b+c].set=L)
});
var Cd=/%20/g,yc=/\[\]$/,mc=/\r?\n/g,Dd=/^(?:color|date|datetime|datetime-local|email|hidden|month|number|password|range|search|tel|text|time|url|week)$/i,
Ed=/^(?:select|textarea)/i;
f.fn.extend({
serialize:function(){
return f.param(this.serializeArray())
},serializeArray:function(){
return this.map(function(){
return this.elements?f.makeArray(this.elements):this
}).filter(function(){
return this.name&&!this.disabled&&(this.checked||Ed.test(this.nodeName)||Dd.test(this.type))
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
var e,g=[],j=function(b,c){
c=f.isFunction(c)?c():null==c?"":c;
g[g.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=f.ajaxSettings&&f.ajaxSettings.traditional);
if(f.isArray(b)||b.jquery&&!f.isPlainObject(b))f.each(b,function(){
j(this.name,this.value)
});
else for(e in b)O(e,b[e],d,j);
return g.join("&").replace(Cd,"+")
};
var sa,ma,Fd=/#.*$/,Gd=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Hd=/^(?:GET|HEAD)$/,Id=/^\/\//,nc=/\?/,Jd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Kd=/([?&])_=[^&]*/,oc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,pc=f.fn.load,ab={

},qc={

},rc=["*/"]+["*"];
try{
ma=Ac.href
}catch(Td){
ma=D.createElement("a"),ma.href="",ma=ma.href
}sa=oc.exec(ma.toLowerCase())||[];
f.fn.load=function(b,d,e){
if("string"!=typeof b&&pc)return pc.apply(this,arguments);
if(!this.length)return this;
var g,j,n,l=this,q=b.indexOf(" ");
return 0<=q&&(g=b.slice(q,b.length),b=b.slice(0,q)),f.isFunction(d)?(e=d,d=c):d&&"object"==typeof d&&(j="POST"),f.ajax({
url:b,type:j,dataType:"html",
data:d,complete:function(b,c){
e&&l.each(e,n||[b.responseText,c,b])
}
}).done(function(b){
n=arguments;
l.html(g?f("<div>").append(b.replace(Jd,"")).find(g):b)
}),this
};
f.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
f.fn[c]=function(b){
return this.on(c,b)
}
});
f.each(["get","post"],function(b,d){
f[d]=function(b,e,g,j){
return f.isFunction(e)&&(j=j||g,g=e,e=c),f.ajax({
type:d,url:b,data:e,success:g,dataType:j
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
return c?ua(b,f.ajaxSettings):(c=b,b=f.ajaxSettings),ua(b,c),b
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
"* text":b.String,"text html":!0,"text json":f.parseJSON,"text xml":f.parseXML
},flatOptions:{
context:!0,url:!0
}
},ajaxPrefilter:Ba(ab),ajaxTransport:Ba(qc),ajax:function(b,d){
function e(b,d,n,t){
var A,u,p,B,E,G=d;
if(2!==H){
H=2;
q&&clearTimeout(q);
l=c;
j=t||"";
J.readyState=0<b?4:0;
if(n){
B=s;
t=J;
var W,T,F,M,N=B.contents,O=B.dataTypes,R=B.responseFields;
for(T in R)T in n&&(t[R[T]]=n[T]);
for(;
"*"===O[0];
)O.shift(),
W===c&&(W=B.mimeType||t.getResponseHeader("content-type"));
if(W)for(T in N)if(N[T]&&N[T].test(W)){
O.unshift(T);
break
}if(O[0]in n)F=O[0];
else{
for(T in n){
if(!O[0]||B.converters[T+" "+O[0]]){
F=T;
break
}M||(M=T)
}F=F||M
}B=n=F?(F!==O[0]&&O.unshift(F),n[F]):void 0
}if(200<=b&&300>b||304===b)if(s.ifModified&&(E=J.getResponseHeader("Last-Modified"),E&&(f.lastModified[g]=E),E=J.getResponseHeader("Etag"),E&&(f.etag[g]=E)),304===b)G="notmodified",A=!0;
else{
var I;
a:{
A=s;
u=B;
var Q,G=A.dataTypes.slice();
n=G[0];
W=
{

};
T=0;
A.dataFilter&&(u=A.dataFilter(u,A.dataType));
if(G[1])for(I in A.converters)W[I.toLowerCase()]=A.converters[I];
for(;
p=G[++T];
)if("*"!==p){
if("*"!==n&&n!==p){
I=W[n+" "+p]||W["* "+p];
if(!I)for(Q in W)if(E=Q.split(" "),E[1]===p&&(I=W[n+" "+E[0]]||W["* "+E[0]])){
!0===I?I=W[Q]:!0!==W[Q]&&(p=E[0],G.splice(T--,0,p));
break
}if(!0!==I)if(I&&A["throws"])u=I(u);
else try{
u=I(u)
}catch(S){
I={
state:"parsererror",error:I?S:"No conversion from "+n+" to "+p
};
break a
}
}n=p
}I={
state:"success",data:u
}
}A=I;
G=A.state;

u=A.data;
p=A.error;
A=!p
}else if(p=G,!G||b)G="error",0>b&&(b=0);
J.status=b;
J.statusText=(d||G)+"";
A?P.resolveWith(v,[u,G,J]):P.rejectWith(v,[J,G,p]);
J.statusCode(L);
L=c;
m&&K.trigger("ajax"+(A?"Success":"Error"),[J,s,A?u:p]);
D.fireWith(v,[J,G]);
m&&(K.trigger("ajaxComplete",[J,s]),--f.active||f.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var g,j,n,l,q,t,m,p,s=f.ajaxSetup({

},d),v=s.context||s,K=v!==s&&(v.nodeType||v instanceof f)?f(v):f.event,P=f.Deferred(),D=f.Callbacks("once memory"),
L=s.statusCode||{

},G={

},F={

},H=0,M="canceled",J={
readyState:0,setRequestHeader:function(b,c){
if(!H){
var d=b.toLowerCase();
b=F[d]=F[d]||b;
G[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===H?j:null
},getResponseHeader:function(b){
var d;
if(2===H){
if(!n)for(n={

};
d=Gd.exec(j);
)n[d[1].toLowerCase()]=d[2];
d=n[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return H||(s.mimeType=b),this
},abort:function(b){
return b=b||M,l&&l.abort(b),e(0,b),this
}
};
P.promise(J);
J.success=J.done;

J.error=J.fail;
J.complete=D.add;
J.statusCode=function(b){
if(b){
var c;
if(2>H)for(c in b)L[c]=[L[c],b[c]];
else c=b[J.status],J.always(c)
}return this
};
s.url=((b||s.url)+"").replace(Fd,"").replace(Id,sa[1]+"//");
s.dataTypes=f.trim(s.dataType||"*").toLowerCase().split(ha);
null==s.crossDomain&&(t=oc.exec(s.url.toLowerCase())||!1,s.crossDomain=t&&t.join(":")+(t[3]?"":"http:"===t[1]?80:443)!==sa.join(":")+(sa[3]?"":"http:"===sa[1]?80:443));
s.data&&s.processData&&"string"!=typeof s.data&&(s.data=f.param(s.data,
s.traditional));
pa(ab,s,d,J);
if(2===H)return J;
m=s.global;
s.type=s.type.toUpperCase();
s.hasContent=!Hd.test(s.type);
m&&0===f.active++&&f.event.trigger("ajaxStart");
if(!s.hasContent&&(s.data&&(s.url+=(nc.test(s.url)?"&":"?")+s.data,delete s.data),g=s.url,!1===s.cache)){
t=f.now();
var N=s.url.replace(Kd,"$1_="+t);
s.url=N+(N===s.url?(nc.test(s.url)?"&":"?")+"_="+t:"")
}(s.data&&s.hasContent&&!1!==s.contentType||d.contentType)&&J.setRequestHeader("Content-Type",s.contentType);
s.ifModified&&(g=g||s.url,
f.lastModified[g]&&J.setRequestHeader("If-Modified-Since",f.lastModified[g]),f.etag[g]&&J.setRequestHeader("If-None-Match",f.etag[g]));
J.setRequestHeader("Accept",s.dataTypes[0]&&s.accepts[s.dataTypes[0]]?s.accepts[s.dataTypes[0]]+("*"!==s.dataTypes[0]?", "+rc+";
 q=0.01":""):s.accepts["*"]);
for(p in s.headers)J.setRequestHeader(p,s.headers[p]);
if(!s.beforeSend||!1!==s.beforeSend.call(v,J,s)&&2!==H){
M="abort";
for(p in{
success:1,error:1,complete:1
})J[p](s[p]);
if(l=pa(qc,s,d,J)){
J.readyState=1;
m&&K.trigger("ajaxSend",
[J,s]);
s.async&&0<s.timeout&&(q=setTimeout(function(){
J.abort("timeout")
},s.timeout));
try{
H=1,l.send(G,e)
}catch(O){
if(2>H)e(-1,O);
else throw O;

}
}else e(-1,"No Transport");
return J
}return J.abort()
},active:0,lastModified:{

},etag:{

}
});
var sc=[],Ld=/\?/,Xa=/(=)\?(?=&|$)|\?\?/,Md=f.now();
f.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var b=sc.pop()||f.expando+"_"+Md++;
return this[b]=!0,b
}
});
f.ajaxPrefilter("json jsonp",function(d,e,g){
var j,n,l,q=d.data,t=d.url,m=!1!==d.jsonp,p=m&&Xa.test(t),
s=m&&!p&&"string"==typeof q&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Xa.test(q);
if("jsonp"===d.dataTypes[0]||p||s)return j=d.jsonpCallback=f.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,n=b[j],p?d.url=t.replace(Xa,"$1"+j):s?d.data=q.replace(Xa,"$1"+j):m&&(d.url+=(Ld.test(t)?"&":"?")+d.jsonp+"="+j),d.converters["script json"]=function(){
return l||f.error(j+" was not called"),l[0]
},d.dataTypes[0]="json",b[j]=function(){
l=arguments
},g.always(function(){
b[j]=
n;
d[j]&&(d.jsonpCallback=e.jsonpCallback,sc.push(j));
l&&f.isFunction(n)&&n(l[0]);
l=n=c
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
D.head||D.getElementsByTagName("head")[0]||D.documentElement;
return{
send:function(e,g){
d=D.createElement("script");
d.async="async";
b.scriptCharset&&(d.charset=b.scriptCharset);
d.src=b.url;
d.onload=d.onreadystatechange=function(b,e){
if(e||!d.readyState||/loaded|complete/.test(d.readyState))d.onload=d.onreadystatechange=null,f&&d.parentNode&&f.removeChild(d),d=c,e||g(200,"success")
};
f.insertBefore(d,f.firstChild)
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
var xb=f.ajaxSettings.xhr();
f.extend(f.support,{
ajax:!!xb,cors:!!xb&&"withCredentials"in xb
});
f.support.ajax&&f.ajaxTransport(function(d){
if(!d.crossDomain||f.support.cors){
var e;
return{
send:function(g,j){
var n,l,q=d.xhr();
d.username?q.open(d.type,d.url,d.async,d.username,d.password):q.open(d.type,d.url,d.async);
if(d.xhrFields)for(l in d.xhrFields)q[l]=
d.xhrFields[l];
d.mimeType&&q.overrideMimeType&&q.overrideMimeType(d.mimeType);
!d.crossDomain&&!g["X-Requested-With"]&&(g["X-Requested-With"]="XMLHttpRequest");
try{
for(l in g)q.setRequestHeader(l,g[l])
}catch(t){

}q.send(d.hasContent&&d.data||null);
e=function(b,g){
var l,t,m,p,s;
try{
if(e&&(g||4===q.readyState))if(e=c,n&&(q.onreadystatechange=f.noop,wb&&delete ta[n]),g)4!==q.readyState&&q.abort();
else{
l=q.status;
m=q.getAllResponseHeaders();
p={

};
(s=q.responseXML)&&s.documentElement&&(p.xml=s);
try{
p.text=
q.responseText
}catch(u){

}try{
t=q.statusText
}catch(v){
t=""
}!l&&d.isLocal&&!d.crossDomain?l=p.text?200:404:1223===l&&(l=204)
}
}catch(K){
g||j(-1,K)
}p&&j(l,t,p,m)
};
d.async?4===q.readyState?setTimeout(e,0):(n=++Nd,wb&&(ta||(ta={

},f(b).unload(wb)),ta[n]=e),q.onreadystatechange=e):e()
},abort:function(){
e&&e(0,1)
}
}
}
});
var Ca,Ya,Od=/^(?:toggle|show|hide)$/,Pd=RegExp("^(?:([-+])=|)("+Ga+")([a-z%]*)$","i"),Qd=/queueHooks$/,Da=[function(b,c,d){
var e,g,j,n,l,q,t=this,m=b.style,p={

},s=[],v=b.nodeType&&P(b);
d.queue||
(l=f._queueHooks(b,"fx"),null==l.unqueued&&(l.unqueued=0,q=l.empty.fire,l.empty.fire=function(){
l.unqueued||q()
}),l.unqueued++,t.always(function(){
t.always(function(){
l.unqueued--;
f.queue(b,"fx").length||l.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[m.overflow,m.overflowX,m.overflowY],"inline"===f.css(b,"display")&&"none"===f.css(b,"float")&&(!f.support.inlineBlockNeedsLayout||"inline"===R(b.nodeName)?m.display="inline-block":m.zoom=1));
d.overflow&&(m.overflow="hidden",
f.support.shrinkWrapBlocks||t.done(function(){
m.overflow=d.overflow[0];
m.overflowX=d.overflow[1];
m.overflowY=d.overflow[2]
}));
for(e in c)g=c[e],Od.exec(g)&&(delete c[e],g!==(v?"hide":"show")&&s.push(e));
if(g=s.length){
j=f._data(b,"fxshow")||f._data(b,"fxshow",{

});
v?f(b).show():t.done(function(){
f(b).hide()
});
t.done(function(){
var c;
f.removeData(b,"fxshow",!0);
for(c in p)f.style(b,c,p[c])
});
for(e=0;
e<g;
e++)c=s[e],n=t.createTween(c,v?j[c]:0),p[c]=j[c]||f.style(b,c),c in j||(j[c]=n.start,v&&(n.end=n.start,
n.start="width"===c||"height"===c?1:0))
}
}],va={
"*":[function(b,c){
var d,e,g=this.createTween(b,c),j=Pd.exec(c),n=g.cur(),l=+n||0,q=1,t=20;
if(j){
d=+j[2];
e=j[3]||(f.cssNumber[b]?"":"px");
if("px"!==e&&l){
l=f.css(g.elem,b,!0)||d||1;
do q=q||".5",l/=q,f.style(g.elem,b,l+e);
while(q!==(q=g.cur()/n)&&1!==q&&--t)
}g.unit=e;
g.start=l;
g.end=j[1]?l+(j[1]+1)*d:d
}return g
}]
};
f.Animation=f.extend(Db,{
tweener:function(b,c){
f.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,e=0,g=b.length;
e<g;
e++)d=b[e],va[d]=va[d]||
[],va[d].unshift(c)
},prefilter:function(b,c){
c?Da.unshift(b):Da.push(b)
}
});
f.Tween=U;
U.prototype={
constructor:U,init:function(b,c,d,e,g,j){
this.elem=b;
this.prop=d;
this.easing=g||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=e;
this.unit=j||(f.cssNumber[d]?"":"px")
},cur:function(){
var b=U.propHooks[this.prop];
return b&&b.get?b.get(this):U.propHooks._default.get(this)
},run:function(b){
var c,d=U.propHooks[this.prop];
return this.options.duration?this.pos=c=f.easing[this.easing](b,this.options.duration*
b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),d&&d.set?d.set(this):U.propHooks._default.set(this),this
}
};
U.prototype.init.prototype=U.prototype;
U.propHooks={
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
U.propHooks.scrollTop=U.propHooks.scrollLeft={
set:function(b){
b.elem.nodeType&&b.elem.parentNode&&(b.elem[b.prop]=b.now)
}
};
f.each(["toggle","show","hide"],function(b,c){
var d=f.fn[c];
f.fn[c]=function(e,g,j){
return null==e||"boolean"==typeof e||!b&&f.isFunction(e)&&f.isFunction(g)?d.apply(this,arguments):this.animate(Ea(c,!0),e,g,j)
}
});
f.fn.extend({
fadeTo:function(b,c,d,f){
return this.filter(P).css("opacity",
0).show().end().animate({
opacity:c
},b,d,f)
},animate:function(b,c,d,e){
var g=f.isEmptyObject(b),j=f.speed(c,d,e);
c=function(){
var c=Db(this,f.extend({

},b),j);
g&&c.stop(!0)
};
return g||!1===j.queue?this.each(c):this.queue(j.queue,c)
},stop:function(b,d,e){
var g=function(b){
var c=b.stop;
delete b.stop;
c(e)
};
return"string"!=typeof b&&(e=d,d=b,b=c),d&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,d=null!=b&&b+"queueHooks",j=f.timers,n=f._data(this);
if(d)n[d]&&n[d].stop&&g(n[d]);
else for(d in n)n[d]&&
n[d].stop&&Qd.test(d)&&g(n[d]);
for(d=j.length;
d--;
)j[d].elem===this&&(null==b||j[d].queue===b)&&(j[d].anim.stop(e),c=!1,j.splice(d,1));
(c||!e)&&f.dequeue(this,b)
})
}
});
f.each({
slideDown:Ea("show"),slideUp:Ea("hide"),slideToggle:Ea("toggle"),fadeIn:{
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
f.fx=U.prototype.init;
f.fx.tick=function(){
for(var b,c=f.timers,
d=0;
d<c.length;
d++)b=c[d],!b()&&c[d]===b&&c.splice(d--,1);
c.length||f.fx.stop()
};
f.fx.timer=function(b){
b()&&f.timers.push(b)&&!Ya&&(Ya=setInterval(f.fx.tick,f.fx.interval))
};
f.fx.interval=13;
f.fx.stop=function(){
clearInterval(Ya);
Ya=null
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
var d,e,g,j,n,l,q,t={
top:0,left:0
},m=this[0],p=m&&m.ownerDocument;
if(p)return(e=p.body)===m?f.offset.bodyOffset(m):(d=p.documentElement,f.contains(d,m)?("undefined"!=typeof m.getBoundingClientRect&&(t=m.getBoundingClientRect()),g=Eb(p),j=d.clientTop||e.clientTop||0,n=d.clientLeft||e.clientLeft||0,l=g.pageYOffset||d.scrollTop,q=g.pageXOffset||d.scrollLeft,{
top:t.top+l-j,left:t.left+q-n
}):t)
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
var g=f(b),j=g.offset(),n=f.css(b,"top"),l=f.css(b,"left"),q={

},t={

},m,p;
("absolute"===e||"fixed"===e)&&-1<f.inArray("auto",[n,l])?(t=g.position(),m=t.top,p=t.left):(m=parseFloat(n)||0,p=parseFloat(l)||0);
f.isFunction(c)&&(c=c.call(b,d,j));
null!=
c.top&&(q.top=c.top-j.top+m);
null!=c.left&&(q.left=c.left-j.left+p);
"using"in c?c.using.call(b,q):g.css(q)
}
};
f.fn.extend({
position:function(){
if(this[0]){
var b=this[0],c=this.offsetParent(),d=this.offset(),e=tc.test(c[0].nodeName)?{
top:0,left:0
}:c.offset();
return d.top-=parseFloat(f.css(b,"marginTop"))||0,d.left-=parseFloat(f.css(b,"marginLeft"))||0,e.top+=parseFloat(f.css(c[0],"borderTopWidth"))||0,e.left+=parseFloat(f.css(c[0],"borderLeftWidth"))||0,{
top:d.top-e.top,left:d.left-e.left
}
}
},offsetParent:function(){
return this.map(function(){
for(var b=
this.offsetParent||D.body;
b&&!tc.test(b.nodeName)&&"static"===f.css(b,"position");
)b=b.offsetParent;
return b||D.body
})
}
});
f.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,d){
var e=/Y/.test(d);
f.fn[b]=function(g){
return f.access(this,function(b,g,j){
var n=Eb(b);
if(j===c)return n?d in n?n[d]:n.document.documentElement[g]:b[g];
n?n.scrollTo(e?f(n).scrollLeft():j,e?j:f(n).scrollTop()):b[g]=j
},b,g,arguments.length,null)
}
});
f.each({
Height:"height",Width:"width"
},function(b,d){
f.each({
padding:"inner"+
b,content:d,"":"outer"+b
},function(e,g){
f.fn[g]=function(g,j){
var n=arguments.length&&(e||"boolean"!=typeof g),l=e||(!0===g||!0===j?"margin":"border");
return f.access(this,function(d,e,g){
var j;
return f.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(j=d.documentElement,Math.max(d.body["scroll"+b],j["scroll"+b],d.body["offset"+b],j["offset"+b],j["client"+b])):g===c?f.css(d,e,g,l):f.style(d,e,g,l)
},d,n?g:c,n,null)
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
b=window.chrome;
-1<navigator.userAgent.indexOf("Chrome")&&null==c?ig.ua.mobile&&null!==b&&void 0!==b&&$(window)&&(c=document.getElementById("scrollDown"),c.src="media/graphics/orientate/scroll_down.png",c.style.height="40%",c.style.width="20%",c.style.backgroundColor="rgba(11,156,49,0.4)",0==window.orientation&&$("#scrollDown").hide(),90==Math.abs(window.orientation)&&(c=document.body.offsetHeight,c<minHeight&&(minHeight=c),c=portraitMode?
document.getElementById("orientate"):document.getElementById("game"),b=document.getElementById("tempdiv"),c=c.clientHeight+b.clientHeight,console.log(c+","+minHeight),c>minHeight?$("#scrollDown").hide():$("#scrollDown").show()),$(window).on("orientationchange",function(){
0==window.orientation&&$("#scrollDown").hide();
Math.abs(window.orientation);
$("#scrollDown").show();
0==window.orientation&&$("#scrollDown").hide()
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
var e=function(c){
b.__addToManager(c)
};

this.context.addEventListener("canplaythrough",e,!0);
window.setTimeout(function(){
b.context.removeEventListener("canplaythrough",e,!0);
e("timeout")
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
var c,d=this.settings.flashMediaElement,j,e={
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
e.movie=d+"?x="+(Date.now?Date.now():+new Date);
e.flashvars=b.join("&amp;
");
for(j in e)b=document.createElement("param"),b.setAttribute("name",j),b.setAttribute("value",e[j]),m.appendChild(b);
c.outerHTML=m.outerHTML;
this.context=document.getElementById("jukebox-flashstream-"+this.id)
}else{
c=
document.createElement("embed");
c.id="jukebox-flashstream-"+this.id;
c.setAttribute("type","application/x-shockwave-flash");
c.setAttribute("width","100");
c.setAttribute("height","100");
e.play=!1;
e.loop=!1;
e.src=d+"?x="+(Date.now?Date.now():+new Date);
for(j in e)c.setAttribute(j,e[j]);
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
for(var e in d)if(j>=d[e].start&&j<=
d[e].end){
b=e;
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
d,j,e=0,m=c.length;
e<m;
e++)if(j=c[e].e,c[e].m.length&&"object"===typeof c[e].m)for(var p=0,v=c[e].m.length;
p<v;
p++)if(d=c[e].m[p],""!==b.canPlayType(d)){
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
}catch(g){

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
for(var e in c)d[e]=c[e];
d.autoplay=!1;
e=new jukebox.Player(d,b);
e.isClone=!0;
e.wasReady=!1;
return this.__clones[e.id]=e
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
var j=b[c],e=j.match(/\.([^\.]*)$/)[1];

if(e&&this.codecs[e])return j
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
}catch(e){
j=!0
}
}else d=!1,j=!0;
if(d){
var m="undefined"===typeof c.createGain?c.createGainNode():c.createGain();
m.gain.value=1;
m.connect(c.destination)
}var p=function(){
this._volume=1;
this._muted=!1;
this.usingWebAudio=d;
this.noAudio=j;
this._howls=[]
};
p.prototype={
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
var v=new p,p=null;
if(!j)var p=new Audio,g={
mp3:!!p.canPlayType("audio/mpeg;
").replace(/^no$/,""),opus:!!p.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!p.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!p.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,""),m4a:!!(p.canPlayType("audio/x-m4a;
")||p.canPlayType("audio/aac;
")).replace(/^no$/,
""),mp4:!!(p.canPlayType("audio/x-mp4;
")||p.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!p.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,"")
};
var l=function(b){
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
v._howls.push(this);
this.load()
};
l.prototype={
load:function(){
var d=this,e=null;
if(!j){
for(var l=0;
l<d._urls.length;
l++){
var m,p;
if(d._format)m=d._format;
else if(p=d._urls[l].toLowerCase().split("?")[0],m=
(m=p.match(/.+\.([^?]+)(\?|$)/))&&2<=m.length?m:p.match(/data\:audio\/([^?]+);
/))m=m[1];
else{
d.on("loaderror");
return
}if(g[m]){
e=d._urls[l];
break
}
}if(e){
d._src=e;
if(d._webAudio){
var G=e;
if(G in b)d._duration=b[G].duration,s(d);
else{
var L=new XMLHttpRequest;
L.open("GET",G,!0);
L.responseType="arraybuffer";
L.onload=function(){
c.decodeAudioData(L.response,function(c){
c&&(b[G]=c,s(d,c))
},function(){
d.on("loaderror")
})
};
L.onerror=function(){
d._webAudio&&(d._buffer=!0,d._webAudio=!1,d._audioNode=[],delete d._gainNode,
d.load())
};
try{
L.send()
}catch(Za){
L.onerror()
}
}
}else{
var H=new Audio;
d._audioNode.push(H);
H.src=e;
H._pos=0;
H.preload="auto";
H.volume=v._muted?0:d._volume*v.volume();
b[e]=d;
var R=function(){
d._duration=Math.ceil(10*H.duration)/10;
0===Object.getOwnPropertyNames(d._sprite).length&&(d._sprite={
_default:[0,1E3*d._duration]
});
d._loaded||(d._loaded=!0,d.on("load"));
d._autoplay&&d.play();
H.removeEventListener("canplaythrough",R,!1)
};
H.addEventListener("canplaythrough",R,!1);
H.load()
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
g._inactiveNode(function(j){
j._sprite=d;
var l=0<j._pos?j._pos:g._sprite[d][0]/1E3,m=g._sprite[d][1]/1E3-j._pos,p=!(!g._loop&&!g._sprite[d][2]),s="string"===typeof e?e:
Math.round(Date.now()*Math.random())+"",H,R={
id:s,sprite:d,loop:p
};
H=setTimeout(function(){
!g._webAudio&&p&&g.stop(R.id,R.timer).play(d,R.id);
g._webAudio&&!p&&(g._nodeById(R.id).paused=!0,g._nodeById(R.id)._pos=0);
!g._webAudio&&!p&&g.stop(R.id,R.timer);
g.on("end",s)
},1E3*m);
g._onendTimer.push(H);
R.timer=g._onendTimer[g._onendTimer.length-1];
if(g._webAudio){
H=g._sprite[d][0]/1E3;
var O=g._sprite[d][1]/1E3;
j.id=s;
j.paused=!1;
H=[p,H,O];
O=g._nodeById(s);
O.bufferSource=c.createBufferSource();
O.bufferSource.buffer=
b[g._src];
O.bufferSource.connect(O.panner);
O.bufferSource.loop=H[0];
H[0]&&(O.bufferSource.loopStart=H[1],O.bufferSource.loopEnd=H[1]+H[2]);
O.bufferSource.playbackRate.value=g._rate;
g._playStart=c.currentTime;
j.gain.value=g._volume;
"undefined"===typeof j.bufferSource.start?j.bufferSource.noteGrainOn(0,l,m):j.bufferSource.start(0,l,m)
}else if(4===j.readyState)j.id=s,j.currentTime=l,j.muted=v._muted,j.volume=g._volume*v.volume(),setTimeout(function(){
j.play()
},0);
else{
g._clearEndTimer(H);
var Ba=d,pa=
e,ua=function(){
g.play(Ba,pa);
j.removeEventListener("canplaythrough",ua,!1)
};
j.addEventListener("canplaythrough",ua,!1);
return g
}g.on("play");
"function"===typeof e&&e(s);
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
b*v.volume());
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
var j=e?g._nodeById(e):g._activeNode();
j&&(g._pos3d=[b,c,d],j.panner.setPosition(b,c,d))
}
}else return g._pos3d;
return g
},fade:function(b,c,d,
e,g){
var j=this,l=Math.abs(b-c),m=b>c?"down":"up",l=l/0.01,p=d/l;
if(!j._loaded)return j.on("load",function(){
j.fade(b,c,d,e,g)
}),j;
j.volume(b,g);
for(var s=1;
s<=l;
s++)(function(){
var b=Math.round(1E3*(j._volume+("up"===m?0.01:-0.01)*s))/1E3;
setTimeout(function(){
j.volume(b,g);
b===c&&e&&e()
},p*s)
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
c=v._howls.indexOf(this);
null!==c&&0<=c&&v._howls.splice(c,1);
delete b[this._src]
}
};
if(d)var s=function(b,c){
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
Howler:v,Howl:l
}
});
"undefined"!==typeof exports&&(exports.Howler=v,exports.Howl=l);
window.Howler=v;
window.Howl=l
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
},setVendorAttribute:function(b,c,d){
var e=c.charAt(0).toUpperCase()+c.substr(1);
b[c]=b["ms"+e]=b["moz"+e]=b["webkit"+e]=b["o"+e]=d
},getVendorAttribute:function(b,c){
var d=c.charAt(0).toUpperCase()+
c.substr(1);
return b[c]||b["ms"+d]||b["moz"+d]||b["webkit"+d]||b["o"+d]
},normalizeVendorAttribute:function(b,c){
var d=ig.getVendorAttribute(b,c);
!b[c]&&d&&(b[c]=d)
},getImagePixels:function(b,c,d,e,j){
var m=ig.$new("canvas");
m.width=b.width;
m.height=b.height;
var p=m.getContext("2d");
ig.System.SCALE.CRISP(m,p);
var v=ig.getVendorAttribute(p,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(p,"getImageDataHD");
var G=b.width/v,L=b.height/v;
m.width=Math.ceil(G);
m.height=Math.ceil(L);
p.drawImage(b,
0,0,G,L);
return 1===v?p.getImageData(c,d,e,j):p.getImageDataHD(c,d,e,j)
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
var d=ig.prefix+ig.lib+b.replace(/\./g,"/")+".js"+ig.nocache,e=ig.$new("script");
e.type="text/javascript";
e.src=d;
e.onload=function(){
ig._waitForOnload--;
ig._execModules()
};
e.onerror=function(){
throw"Failed to load module "+
b+" at "+d+" required from "+c;

};
ig.$("head")[0].appendChild(e)
},_execModules:function(){
for(var b=!1,c=0;
c<ig._loadQueue.length;
c++){
for(var d=ig._loadQueue[c],e=!0,j=0;
j<d.requires.length;
j++){
var m=d.requires[j];
ig.modules[m]?ig.modules[m].loaded||(e=!1):(e=!1,ig._loadScript(m,d.name))
}e&&d.body&&(ig._loadQueue.splice(c,1),d.loaded=!0,d.body(),b=!0,c--)
}if(b)ig._execModules();
else if(!ig.baked&&0==ig._waitForOnload&&0!=ig._loadQueue.length){
b=[];
for(c=0;
c<ig._loadQueue.length;
c++){
e=[];
m=ig._loadQueue[c].requires;

for(j=0;
j<m.length;
j++)d=ig.modules[m[j]],(!d||!d.loaded)&&e.push(m[j]);
b.push(ig._loadQueue[c].name+" (requires: "+e.join(", ")+")")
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
var j=1,e={

};
b.ig.setAnimation=function(c,d){
var m=j++;
e[m]=!0;
var n=function(){
e[m]&&(b.requestAnimationFrame(n,d),c())
};
b.requestAnimationFrame(n,d);
return m
};
b.ig.clearAnimation=function(b){
delete e[b]
}
}else b.ig.setAnimation=function(c){
return b.setInterval(c,1E3/60)
},b.ig.clearAnimation=function(c){
b.clearInterval(c)
};
var m=!1,p=/xyz/.test(function(){
xyz
})?/\bparent\b/:
/.*/;
b.ig.Class=function(){

};
var v=function(b){
var c=this.prototype,d={

},e;
for(e in b)"function"==typeof b[e]&&"function"==typeof c[e]&&p.test(b[e])?(d[e]=c[e],c[e]=function(b,c){
return function(){
var e=this.parent;
this.parent=d[b];
var j=c.apply(this,arguments);
this.parent=e;
return j
}
}(e,b[e])):c[e]=b[e]
};
b.ig.Class.extend=function(c){
function d(){
if(!m){
if(this.staticInstantiate){
var b=this.staticInstantiate.apply(this,arguments);
if(b)return b
}for(var c in this)"object"==typeof this[c]&&(this[c]=
ig.copy(this[c]));
this.init&&this.init.apply(this,arguments)
}return this
}var e=this.prototype;
m=!0;
var j=new this;
m=!1;
for(var q in c)j[q]="function"==typeof c[q]&&"function"==typeof e[q]&&p.test(c[q])?function(b,c){
return function(){
var d=this.parent;
this.parent=e[b];
var j=c.apply(this,arguments);
this.parent=d;
return j
}
}(q,c[q]):c[q];
d.prototype=j;
d.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=v;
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
var c=this.width*b,d=this.height*b,j=ig.$new("canvas");

j.width=this.width;
j.height=this.height;
j=j.getContext("2d");
j.drawImage(this.data,0,0,this.width,this.height,0,0,this.width,this.height);
var j=j.getImageData(0,0,this.width,this.height),e=ig.$new("canvas");
e.width=c;
e.height=d;
for(var m=e.getContext("2d"),p=m.getImageData(0,0,c,d),v=0;
v<d;
v++)for(var g=0;
g<c;
g++){
var l=4*(Math.floor(v/b)*this.width+Math.floor(g/b)),s=4*(v*c+g);
p.data[s]=j.data[l];
p.data[s+1]=j.data[l+1];
p.data[s+2]=j.data[l+2];
p.data[s+3]=j.data[l+3]
}m.putImageData(p,0,0);
this.data=
e
},draw:function(b,c,d,j,e,m){
if(this.loaded){
var p=ig.system.scale;
e=(e?e:this.width)*p;
m=(m?m:this.height)*p;
ig.system.context.drawImage(this.data,d?d*p:0,j?j*p:0,e,m,ig.system.getDrawPos(b),ig.system.getDrawPos(c),e,m);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,j,e,m,p){
e=e?e:j;
if(this.loaded&&!(j>this.width||e>this.height)){
var v=ig.system.scale,g=Math.floor(j*v),l=Math.floor(e*v),s=m?-1:1,n=p?-1:1;
if(m||p)ig.system.context.save(),ig.system.context.scale(s,n);
ig.system.context.drawImage(this.data,
Math.floor(d*j)%this.width*v,Math.floor(d*j/this.width)*e*v,g,l,ig.system.getDrawPos(b)*s-(m?g:0),ig.system.getDrawPos(c)*n-(p?l:0),g,l);
(m||p)&&ig.system.context.restore();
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
for(var e=this.height+this.lineSpacing,m=0;
m<b.length;
m++)this.draw(b[m],c,d+m*e,j)
}else{
if(j==ig.Font.ALIGN.RIGHT||j==ig.Font.ALIGN.CENTER)m=this._widthForLine(b),c-=j==ig.Font.ALIGN.CENTER?m/2:m;
1!==this.alpha&&(ig.system.context.globalAlpha=this.alpha);
for(m=0;
m<b.length;
m++)j=b.charCodeAt(m),
c+=this._drawChar(j-this.firstChar,c,d);
1!==this.alpha&&(ig.system.context.globalAlpha=1);
ig.Image.drawCount+=b.length
}
},_drawChar:function(b,c,d){
if(!this.loaded||0>b||b>=this.indices.length)return 0;
var j=ig.system.scale,e=this.widthMap[b]*j,m=(this.height-2)*j;
ig.system.context.drawImage(this.data,this.indices[b]*j,0,e,m,ig.system.getDrawPos(c),ig.system.getDrawPos(d),e,m);
return this.widthMap[b]+this.letterSpacing
},_loadMetrics:function(b){
this.height=b.height-1;
this.widthMap=[];
this.indices=
[];
for(var c=ig.getImagePixels(b,0,b.height-1,b.width,1),d=0,j=0,e=0;
e<b.width;
e++){
var m=4*e+3;
0!=c.data[m]?j++:0==c.data[m]&&j&&(this.widthMap.push(j),this.indices.push(e-j),d++,j=0)
}this.widthMap.push(j);
this.indices.push(e-j)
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
var j=ig.prefix+b.replace(/[^\.]+$/,this.format.ext)+ig.nocache;
if(this.clips[b]){
if(c&&this.clips[b].length<ig.Sound.channels)for(c=this.clips[b].length;
c<ig.Sound.channels;
c++){
var e=new Audio(j);
e.load();

this.clips[b].push(e)
}return this.clips[b][0]
}var m=new Audio(j);
d&&(m.addEventListener("canplaythrough",function v(c){
m.removeEventListener("canplaythrough",v,!1);
d(b,!0,c)
},!1),m.addEventListener("error",function(c){
d(b,!0,c)
},!1));
m.preload="auto";
m.load();
this.clips[b]=[m];
if(c)for(c=1;
c<ig.Sound.channels;
c++)e=new Audio(j),e.load(),this.clips[b].push(e);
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
fps:30,width:320,height:240,realWidth:320,realHeight:240,scale:1,tick:0,animationId:0,newGameClass:null,running:!1,delegate:null,clock:null,canvas:null,context:null,init:function(b,c,d,j,e){
this.fps=c;
this.clock=new ig.Timer;
this.canvas=ig.$(b);
this.resize(d,j,e);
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
ig.system.canvas,d=0,j=0;
null!=c;
)d+=c.offsetLeft,j+=c.offsetTop,c=c.offsetParent;
var c=b.pageX,e=b.pageY;
b.touches&&(c=b.touches[0].clientX,e=b.touches[0].clientY);
this.mouse.x=(c-d)/ig.system.scale;
this.mouse.y=(e-j)/ig.system.scale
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
var d=ig.$(b),j=this;
d.addEventListener("touchstart",function(b){
j.touchStart(b,c)
},!1);
d.addEventListener("touchend",function(b){
j.touchEnd(b,c)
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
name:"boing",path:"media/audio/boing"
},{
name:"button",path:"media/audio/button"
}],debug:!1,init:function(){
ig.ua.mobile?(this.initSfx(),this.setupJukebox()):(this.initSfx(),this.setupDesktopMusic());
this.setupWindowHandler()
},allVoSoundLoaded:function(){
if(this.voSoundLoaded.length>=this.voSoundsToLoad.length){
this.debug&&console.log("Vo ready");
for(index=0;
index<this.voSoundLoaded.length;
index++)this.voSoundLoaded[index].on("end",function(b){
b.isPlaying=!1;
this.soundBuffer.pop()
}.bind(this,this.voSoundLoaded[index])),
this.voSoundLoaded[index].on("play",function(b){
b.isPlaying=!0
}.bind(this,this.voSoundLoaded[index]));
return!0
}return!1
},allSfxSoundLoaded:function(){
return this.sfxSoundLoaded.length>=this.sfxSoundsToLoad.length?!0:!1
},stopBackgroundMusic:function(){
ig.ua.mobile?(this.pausePosition=this.jukebox.player.pause(),this.bgmPlaying=!1):(this.bgmPlaying=!1,ig.music.pause())
},playBackgroundMusic:function(){
ig.ua.mobile?(this.pausePosition?this.jukebox.player.resume(this.pausePosition):this.jukebox.player.play(this.jukebox.player.settings.spritemap.music.start,
!0),this.bgmPlaying=!0):(this.bgmPlaying=!0,ig.music.play())
},playSound:function(b){
if((b=this[b])&&(!this.forceMuted||!this.muted)&&!b.isPlaying)this.soundBuffer.push(b),b.play()
},stopAllAndPlaySound:function(b){
this.stopAllSounds();
this.playSound(b)
},stopAllSounds:function(){
for(index=0;
index<this.soundBuffer.length;
index++)this.soundBuffer[index].isPlaying=!1,this.soundBuffer.splice(0,1)[0].stop()
},addSound:function(b,c,d){
var j=c+this.formats.ogg;
c+=this.formats.mp3;
this.SOUNDID[b]=b;
this[b]=
d?new Howl({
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
},focusBlurMute:function(){
this.forceMuted||this.mute()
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
ig.music.add("media/audio/bgm.*","background")
},setupJukebox:function(){
ig.ua.mobile&&(this.jukebox=new ig.Jukebox)
},forceLoopBGM:function(){
!this.forceMuted&&this.jukebox&&this.jukebox.player&&(this.jukebox.player.getCurrentTime()||this.jukebox.player.resume(),
this.jukebox.player.settings.spritemap.music&&this.jukebox.player.settings.spritemap.music.loop?this.jukebox.player.getCurrentTime()>=this.jukebox.player.settings.spritemap.music.end&&this.jukebox.player.resume(this.jukebox.player.settings.spritemap.music.start):this.jukebox.player.isPlaying&&this.jukebox.player.isPlaying.loop?this.jukebox.player.getCurrentTime()>=this.jukebox.player.isPlaying.end&&this.jukebox.player.resume(this.jukebox.player.isPlaying.start):this.jukebox.player.backgroundMusic&&
this.jukebox.player.backgroundMusic.loop&&this.jukebox.player.getCurrentTime()>=this.jukebox.player.backgroundMusic.end&&this.jukebox.player.resume(this.jukebox.player.backgroundMusic.start))
}
})
});
ig.baked=!0;

ig.module("impact.impact").requires("dom.ready","impact.loader","impact.system","impact.input","impact.sound","impact.sound-handler").defines(function(){
ig.main=function(b,c,d,j,e,m,p){
ig.system=new ig.System(b,d,j,e,m||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
ig.soundHandler=new ig.SoundHandler;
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
},addAnim:function(b,c,d,j){
if(!this.animSheet)throw"No animSheet to add the animation "+b+" to.";
c=new ig.Animation(this.animSheet,c,d,j);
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
},getNewVelocity:function(b,c,d,j){
return c?(b+c*ig.system.tick).limit(-j,j):d?(c=d*ig.system.tick,0<b-c?b-c:0>b+c?b+c:0):b.limit(-j,j)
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
var j=
b.pos.x+b.size.x-c.pos.x;
d?(d.vel.x=-d.vel.x*d.bounciness+(b===d?c:b).vel.x,c=ig.game.collisionMap.trace(d.pos.x,d.pos.y,d==b?-j:j,0,d.size.x,d.size.y),d.pos.x=c.pos.x):(d=(b.vel.x-c.vel.x)/2,b.vel.x=-d,c.vel.x=d,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,-j/2,0,b.size.x,b.size.y),b.pos.x=Math.floor(d.pos.x),b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,j/2,0,c.size.x,c.size.y),c.pos.x=Math.ceil(b.pos.x))
};
ig.Entity.seperateOnYAxis=function(b,c,d){
var j=b.pos.y+b.size.y-c.pos.y;
if(d){
c=b===d?c:b;

d.vel.y=-d.vel.y*d.bounciness+c.vel.y;
var e=0;
d==b&&Math.abs(d.vel.y-c.vel.y)<d.minBounceVelocity&&(d.standing=!0,e=c.vel.x*ig.system.tick);
b=ig.game.collisionMap.trace(d.pos.x,d.pos.y,e,d==b?-j:j,d.size.x,d.size.y);
d.pos.y=b.pos.y;
d.pos.x=b.pos.x
}else ig.game.gravity&&(c.standing||0<b.vel.y)?(d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,0,-(b.pos.y+b.size.y-c.pos.y),b.size.x,b.size.y),b.pos.y=d.pos.y,0<b.bounciness&&b.vel.y>b.minBounceVelocity?b.vel.y*=-b.bounciness:(b.standing=!0,b.vel.y=0)):(d=
(b.vel.y-c.vel.y)/2,b.vel.y=-d,c.vel.y=d,e=c.vel.x*ig.system.tick,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,e,-j/2,b.size.x,b.size.y),b.pos.y=d.pos.y,b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,0,j/2,c.size.x,c.size.y),c.pos.y=b.pos.y)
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
var d=Math.floor(b/this.tilesize),j=Math.floor(c/this.tilesize);
return 0<=d&&d<this.width&&0<=j&&j<this.height?this.data[j][d]:0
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
lastSlope:1,tiledef:null,init:function(b,c,e){
this.parent(b,c);
this.tiledef=e||ig.CollisionMap.defaultTileDef;
for(var m in this.tiledef)m|0>this.lastSlope&&(this.lastSlope=m|0)
},trace:function(b,c,e,m,p,v){
var g={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},l=Math.ceil(Math.max(Math.abs(e),Math.abs(m))/this.tilesize);
if(1<l)for(var s=e/l,n=m/l,q=0;
q<l&&(s||n)&&!(this._traceStep(g,
b,c,s,n,p,v,e,m,q),b=g.pos.x,c=g.pos.y,g.collision.x&&(e=s=0),g.collision.y&&(m=n=0),g.collision.slope);
q++);
else this._traceStep(g,b,c,e,m,p,v,e,m,0);
return g
},_traceStep:function(b,c,e,m,p,v,g,l,s,n){
b.pos.x+=m;
b.pos.y+=p;
var q=0;
if(m){
var t=0<m?v:0,K=0>m?this.tilesize:0,q=Math.max(Math.floor(e/this.tilesize),0),P=Math.min(Math.ceil((e+g)/this.tilesize),this.height);
m=Math.floor((b.pos.x+t)/this.tilesize);
var G=Math.floor((c+t)/this.tilesize);
if(0<n||m==G||0>G||G>=this.width)G=-1;
if(0<=m&&m<this.width)for(var L=
q;
L<P&&!(-1!=G&&(q=this.data[L][G],1<q&&q<=this.lastSlope&&this._checkTileDef(b,q,c,e,l,s,v,g,G,L)));
L++)if(q=this.data[L][m],1==q||q>this.lastSlope||1<q&&this._checkTileDef(b,q,c,e,l,s,v,g,m,L)){
if(1<q&&q<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=q;
c=b.pos.x=m*this.tilesize-t+K;
l=0;
break
}
}if(p){
t=0<p?g:0;
p=0>p?this.tilesize:0;
q=Math.max(Math.floor(b.pos.x/this.tilesize),0);
K=Math.min(Math.ceil((b.pos.x+v)/this.tilesize),this.width);
L=Math.floor((b.pos.y+t)/this.tilesize);

P=Math.floor((e+t)/this.tilesize);
if(0<n||L==P||0>P||P>=this.height)P=-1;
if(0<=L&&L<this.height)for(m=q;
m<K&&!(-1!=P&&(q=this.data[P][m],1<q&&q<=this.lastSlope&&this._checkTileDef(b,q,c,e,l,s,v,g,m,P)));
m++)if(q=this.data[L][m],1==q||q>this.lastSlope||1<q&&this._checkTileDef(b,q,c,e,l,s,v,g,m,L)){
if(1<q&&q<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=q;
b.pos.y=L*this.tilesize-t+p;
break
}
}
},_checkTileDef:function(b,c,e,m,p,v,g,l,s,n){
var q=this.tiledef[c];
if(!q)return!1;
c=(q[2]-
q[0])*this.tilesize;
var t=(q[3]-q[1])*this.tilesize,K=q[4];
g=e+p+(0>t?g:0)-(s+q[0])*this.tilesize;
l=m+v+(0<c?l:0)-(n+q[1])*this.tilesize;
if(0<c*l-t*g){
if(0>p*-t+v*c)return K;
s=Math.sqrt(c*c+t*t);
n=t/s;
s=-c/s;
var P=g*n+l*s,q=n*P,P=s*P;
if(q*q+P*P>=p*p+v*v)return K||0.5>c*(l-v)-t*(g-p);
b.pos.x=e+p-q;
b.pos.y=m+v-P;
b.collision.slope={
x:c,y:t,nx:n,ny:s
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
trace:function(b,c,e,m){
return{
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b+e,y:c+m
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
var b=this.width*this.tilesize*ig.system.scale,c=this.height*this.tilesize*ig.system.scale,d=Math.ceil(b/this.chunkSize),j=Math.ceil(c/this.chunkSize);
this.preRenderedChunks=[];
for(var e=0;
e<j;
e++){
this.preRenderedChunks[e]=[];
for(var m=0;
m<d;
m++)this.preRenderedChunks[e][m]=this.preRenderChunk(m,e,m==d-1?b-m*this.chunkSize:this.chunkSize,e==j-1?c-e*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,
c,d,j){
var e=d/this.tilesize/ig.system.scale+1,m=j/this.tilesize/ig.system.scale+1,p=b*this.chunkSize/ig.system.scale%this.tilesize,v=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var g=ig.$new("canvas");
g.width=d;
g.height=j;
d=ig.system.context;
ig.system.context=g.getContext("2d");
for(j=0;
j<e;
j++)for(var l=0;
l<m;
l++)if(j+b<this.width&&l+c<this.height){
var s=this.data[l+c][j+b];

s&&this.tiles.drawTile(j*this.tilesize-p,l*this.tilesize-v,s-1,this.tilesize)
}ig.system.context=d;
return g
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
this.repeat&&(b%=this.width*this.tilesize*ig.system.scale,c%=this.height*this.tilesize*ig.system.scale);
var d=Math.max(Math.floor(b/
this.chunkSize),0),j=Math.max(Math.floor(c/this.chunkSize),0),e=Math.ceil((b+ig.system.realWidth)/this.chunkSize),m=Math.ceil((c+ig.system.realHeight)/this.chunkSize),p=this.preRenderedChunks[0].length,v=this.preRenderedChunks.length;
this.repeat||(e=Math.min(e,p),m=Math.min(m,v));
for(var g=0;
j<m;
j++){
for(var l=0,s=d;
s<e;
s++){
var n=this.preRenderedChunks[j%v][s%p],q=-b+s*this.chunkSize-l,t=-c+j*this.chunkSize-g;
ig.system.context.drawImage(n,q,t);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle=
"#f0f",ig.system.context.strokeRect(q,t,this.chunkSize,this.chunkSize));
this.repeat&&n.width<this.chunkSize&&q+n.width<ig.system.realWidth&&(l=this.chunkSize-n.width,e++)
}this.repeat&&n.height<this.chunkSize&&t+n.height<ig.system.realHeight&&(g=this.chunkSize-n.height,m++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),j=(this.scroll.y/this.tilesize).toInt(),e=this.scroll.x%this.tilesize,m=this.scroll.y%this.tilesize,p=-e-this.tilesize,e=ig.system.width+this.tilesize-
e,v=ig.system.height+this.tilesize-m,g=-1,m=-m-this.tilesize;
m<v;
g++,m+=this.tilesize){
var l=g+j;
if(l>=this.height||0>l){
if(!this.repeat)continue;
l=0<l?l%this.height:(l+1)%this.height+this.height-1
}for(var s=-1,n=p;
n<e;
s++,n+=this.tilesize){
b=s+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=0<b?b%this.width:(b+1)%this.width+this.width-1
}if(b=this.data[l][b])(c=this.anims[b-1])?c.draw(n,m):this.tiles.drawTile(n,m,b-1,this.tilesize)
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
var j=new ig.BackgroundMap(d.tilesize,d.data,d.tilesetName);
j.anims=this.backgroundAnims[d.tilesetName]||{

};
j.repeat=d.repeat;
j.distance=d.distance;
j.foreground=!!d.foreground;
j.preRender=!!d.preRender;
j.name=
d.name;
this.backgroundMaps.push(j)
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
var j=new ig.BackgroundMap(d.tilesize,d.data,d.tilesetName);

j.anims=this.backgroundAnims[d.tilesetName]||{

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
},
getEntitiesByType:function(b){
b="string"===typeof b?ig.global[b]:b;
for(var c=[],d=0;
d<this.entities.length;
d++){
var j=this.entities[d];
j instanceof b&&!j._killed&&c.push(j)
}return c
},spawnEntity:function(b,c,d,j){
var e="string"===typeof b?ig.global[b]:b;
if(!e)throw"Can't spawn entity of type "+b;
b=new e(c,d,j||{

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
if(!(d.type==ig.Entity.TYPE.NONE&&d.checkAgainst==ig.Entity.TYPE.NONE&&d.collides==ig.Entity.COLLIDES.NEVER))for(var j=
{

},e=Math.floor(d.pos.y/this.cellSize),m=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,p=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,v=Math.floor(d.pos.x/this.cellSize);
v<m;
v++)for(var g=e;
g<p;
g++)if(b[v])if(b[v][g]){
for(var l=b[v][g],s=0;
s<l.length;
s++)d.touches(l[s])&&!j[l[s].id]&&(j[l[s].id]=!0,ig.Entity.checkPair(d,l[s]));
l.push(d)
}else b[v][g]=[d];
else b[v]={

},b[v][g]=[d]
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
var j=b.options[d];
c.addOption(new ig.DebugOption(j.name,j.object,j.property))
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
j=!1;
for(d=1;
d<this.panelMenu.childNodes.length;
d++){
var e=this.panelMenu.childNodes[d];
if(e.textContent>c.label){
this.panelMenu.insertBefore(b,e);
j=!0;
break
}
}j||this.panelMenu.appendChild(b)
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
},_debugDrawLine:function(b,c,d,j,e){
ig.system.context.strokeStyle=b;
ig.system.context.lineWidth=1;
ig.system.context.beginPath();
ig.system.context.moveTo(ig.system.getDrawPos(c-ig.game.screen.x),ig.system.getDrawPos(d-ig.game.screen.y));
ig.system.context.lineTo(ig.system.getDrawPos(j-ig.game.screen.x),ig.system.getDrawPos(e-ig.game.screen.y));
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
var c=this.maps[b],d=new ig.DebugPanel(b,"Layer "+b),j=new ig.$new("strong");
j.textContent=b+": "+c.tiles.path;
d.container.appendChild(j);
d.addOption(new ig.DebugOption("Enabled",c,"enabled"));
d.addOption(new ig.DebugOption("Pre Rendered",c,"preRender"));
d.addOption(new ig.DebugOption("Show Chunks",c,"debugChunks"));
this.generateMiniMap(d,c,b);
this.addPanel(d)
}
}
},generateMiniMap:function(b,c,d){
var j=ig.system.scale,e=ig.$new("canvas"),
m=e.getContext("2d"),p=c.tiles.width*j,v=c.tiles.height*j,g=p/c.tilesize;
m.drawImage(c.tiles.data,0,0,p,v,0,0,g,v/c.tilesize);
m=ig.$new("canvas");
m.width=c.width*j;
m.height=c.height*j;
var l=m.getContext("2d");
ig.game.clearColor&&(l.fillStyle=ig.game.clearColor,l.fillRect(0,0,p,v));
for(v=p=0;
v<c.width;
v++)for(var s=0;
s<c.height;
s++)(p=c.data[s][v])&&l.drawImage(e,Math.floor((p-1)*j%g),Math.floor((p-1)*j/g)*j,j,j,v*j,s*j,j,j);
e=ig.$new("div");
e.className="ig_debug_map_container";
e.style.width=c.width*
j+"px";
e.style.height=c.height*j+"px";
g=ig.$new("div");
g.className="ig_debug_map_screen";
g.style.width=ig.system.width/c.tilesize*j-2+"px";
g.style.height=ig.system.height/c.tilesize*j-2+"px";
this.mapScreens[d]=g;
e.appendChild(m);
e.appendChild(g);
b.container.appendChild(e)
},afterRun:function(){
for(var b=ig.system.scale,c=0;
c<this.maps.length;
c++){
var d=this.maps[c],j=this.mapScreens[c];
if(d&&j){
var e=d.scroll.x/d.tilesize,m=d.scroll.y/d.tilesize;
d.repeat&&(e%=d.width,m%=d.height);
j.style.left=e*b+
"px";
j.style.top=m*b+"px"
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
var j=ig.$new("span");
j.className="ig_debug_legend_color";
j.style.backgroundColor=d;
var e=ig.$new("span");
e.className="ig_debug_legend_number";
e.appendChild(document.createTextNode("0"));
var m=ig.$new("span");
m.className="ig_debug_legend";
m.appendChild(j);
m.appendChild(document.createTextNode(c+" ("));
m.appendChild(e);
m.appendChild(document.createTextNode("ms)"));
this.container.appendChild(m);
this.clocks[b]={
description:c,color:d,current:0,start:Date.now(),avg:0,html:e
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
var j=this.clocks[d];
j.html.textContent=j.avg.toFixed(2);
if(j.color&&0<j.current){
this.ctx.fillStyle=j.color;
var e=j.current*this.msHeight,c=c-e;
this.ctx.fillRect(b,c,1,e);
j.current=0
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
splashDesktop:new ig.Image("media/graphics/backgrounds/BG.jpg"),splashMobile:new ig.Image("media/graphics/backgrounds/BG.jpg"),base:new ig.Image("media/graphics/title/button-base.png"),customAnim:new ig.AnimationSheet("media/graphics/splash/desktop/Bounce01_8x1.png",41,75),init:function(b,c){
this.parent(b,c);
this.setupCustomAnimation();
ig.ua.mobile&&_SETTINGS.Ad.Mobile.Preroll.Enabled&&
MobileAdInGamePreroll.Initialize()
},update:function(){
this.animate()
},end:function(){
this.parent();
var b=0<=document.URL.indexOf("localhost")?500:3E3;
window.setTimeout("ig.system.setGame(MyGame)",b)
},setupCustomAnimation:function(){
this.customAnim=new ig.Animation(this.customAnim,0.05,[0,1,2,3,4,5,6,7,6,5,4,3,2,1]);
this.customAnim.currentFrame=0;
ig.loadingScreen=this;
ig.loadingScreen.animationTimer=window.setInterval("ig.loadingScreen.animate()",100)
},animate:function(){
this.customAnim.currentFrame<
this.customAnim.sequence.length?this.customAnim.currentFrame++:this.customAnim.currentFrame=0;
this.customAnim.gotoFrame(this.customAnim.currentFrame)
},draw:function(){
ig.system.context.font="35px GOTHIC";
ig.system.context.fillText("test",-50,-50);
ig.system.context.font="35px GOTHIC";
ig.system.context.fillText("test",-50,-50);
var b=ig.system.context;
b.clearRect(0,0,480,640);
this._drawStatus+=(this.status-this._drawStatus)/5;
ig.ua.mobile?(w=180,h=24,x=0.5*ig.system.width-w/2,y=320,this.splashMobile.draw(0,
0)):(w=250,h=30,x=0.5*ig.system.width-w/2,y=280,this.splashDesktop.draw(0,0));
b.drawImage(this.base.data,0,350,this.base.width,this.base.height);
b.font="40px GOTHIC";
b.fillStyle="##593001";
b.textAlign="center";
b.textBaseline="top";
b.fillText(Math.ceil(100*this._drawStatus)+"%",240,350);
this.customAnim.draw(204.5,250)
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
var e={

},m={

},p={

},v=0,g=!1,l=!1,s=!1;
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
s=b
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
v=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
l=!0;
g=new ig.Timer;
for(var d in c)this.initEnd(d,c,m);
for(d in m)this.initStart(d,m,b,e),this.initDelta(d,p,b,m)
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
if(!l)return!1;
if(this.delay){
if(g.delta()<this.delay)return;
this.delay=0;
g.reset()
}if(this.paused||this.complete)return!1;
var c=(g.delta()+v)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in p)this.propUpdate(property,b,e,p,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
s&&s.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in e)this.propSet(property,e,b);
v=0;
g.reset();
-1!=this.loopNum&&this.loopNum--
}else if(this.loop==ig.Tween.Loop.Reverse){
c={

};
d={

};
ig.merge(c,m);
ig.merge(d,e);
ig.merge(e,c);
ig.merge(m,d);
for(property in m)this.initDelta(property,p,b,m);
v=0;
g.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
v+=g.delta()
};
this.resume=function(){
this.paused=
!1;
g.reset()
};
this.stop=function(b){
b&&(this.loop=this.complete=this.paused=!1,v+=d,this.update());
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
resources:["media/audio/bgm.mp3","media/audio/bgm.ogg"],autoplay:"music",spritemap:{
music:{
start:0,end:15.125,loop:!0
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
null!=this.currentAnim&&this.currentAnim.draw(0,0);
b.restore()
},setScale:function(b,c){
var d=this.size.x,j=this.size.y;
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
this.pos.y+=(j-this.size.y)/2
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
c,d,j){
var e=ig.$new("div");
e.id=b;
document.body.appendChild(e);
$("#"+e.id).css("float","left");
$("#"+e.id).css("position","absolute");
if(ig.ua.mobile){
var m=window.innerHeight/mobileHeight,p=window.innerWidth/mobileWidth;
$("#"+e.id).css("left",this.pos.x*p);
$("#"+e.id).css("top",this.pos.y*m);
$("#"+e.id).css("width",this.size.x*p);
$("#"+e.id).css("height",this.size.y*m)
}else m=w/2-destW/2,p=h/2-destH/2,console.log(m,p),$("#"+e.id).css("left",m+this.pos.x*multiplier),$("#"+e.id).css("top",p+this.pos.y*
multiplier),$("#"+e.id).css("width",this.size.x*multiplier),$("#"+e.id).css("height",this.size.y*multiplier);
j?$("#"+e.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+e.id).html("<a href='"+c+"'><img style='width:100%;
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
_SETTINGS.Branding.Logo.LinkEnabled&&(console.log("logo link enabled"),this.checkClickableLayer(b,_SETTINGS.Branding.Logo.Link,!0));
console.log("branding logo spawed ...")
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==
b)return!0;
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,j){
var e=ig.$new("div");
e.id=b;
document.body.appendChild(e);
$("#"+e.id).css("float","left");
$("#"+e.id).css("position","absolute");
if(ig.ua.mobile){
var m=window.innerHeight/mobileHeight,p=window.innerWidth/
mobileWidth;
$("#"+e.id).css("left",this.pos.x*p);
$("#"+e.id).css("top",this.pos.y*m);
$("#"+e.id).css("width",this.size.x*p);
$("#"+e.id).css("height",this.size.y*m)
}else m=w/2-destW/2,p=h/2-destH/2,console.log(m,p),$("#"+e.id).css("left",m+this.pos.x*multiplier),$("#"+e.id).css("top",p+this.pos.y*multiplier),$("#"+e.id).css("width",this.size.x*multiplier),$("#"+e.id).css("height",this.size.y*multiplier);
j?$("#"+e.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+
d+"'></a>"):$("#"+e.id).html("<a href='"+c+"'><img style='width:100%;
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
},createClickableOutboundLayer:function(b,c,d,j){
var e=ig.$new("div");
e.id=b;
document.body.appendChild(e);
$("#"+e.id).css("float","left");
$("#"+e.id).css("position","absolute");
if(ig.ua.mobile){
var m=window.innerHeight/mobileHeight,p=window.innerWidth/mobileWidth;
$("#"+e.id).css("left",this.pos.x*p);
$("#"+e.id).css("top",this.pos.y*m);
$("#"+e.id).css("width",this.size.x*p);
$("#"+e.id).css("height",this.size.y*m)
}else m=document.getElementById("game").offsetLeft,
p=document.getElementById("game").offsetTop,$("#"+e.id).css("left",m+this.pos.x*multiplier),$("#"+e.id).css("top",p+this.pos.y*multiplier),$("#"+e.id).css("width",this.size.x*multiplier),$("#"+e.id).css("height",this.size.y*multiplier);
j?$("#"+e.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+e.id).html("<a href='"+c+"'><img style='width:100%;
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
for(var j=0,e=1;
48>=e;
e+=1)b.lineTo(0+800*Math.cos(2*e*Math.PI/48),0+800*Math.sin(2*e*Math.PI/48)),j++,2==j&&(j=0,b.lineTo(0,0));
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
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,j){
var e=ig.$new("div");
e.id=b;
document.body.appendChild(e);
$("#"+e.id).css("float","left");
$("#"+e.id).css("width",this.size.x*multiplier);
$("#"+e.id).css("height",this.size.y*multiplier);
$("#"+e.id).css("position","absolute");
var m=w/2-destW/2,p=h/
2-destH/2;
w==mobileWidth?($("#"+e.id).css("left",this.pos.x),$("#"+e.id).css("top",this.pos.y)):($("#"+e.id).css("left",m+this.pos.x*multiplier),$("#"+e.id).css("top",p+this.pos.y*multiplier));
j?$("#"+e.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+e.id).html("<a href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>");
dynamicClickableEntityDivs[b]={

};
dynamicClickableEntityDivs[b].width=$("#"+e.id).width();
dynamicClickableEntityDivs[b].height=
$("#"+e.id).height();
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

ig.module("game.entities.score-bar").requires("impact.entity").defines(function(){
EntityScoreBar=ig.Entity.extend({
size:{
x:480,y:62
},score:0,sizeOfFont:23,zIndex:0,wooden:new ig.Image("media/graphics/gameplay/wooden-upper.png"),name:"score bar",init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
if(this.screenGame=ig.game.getEntityByName("screenGame"))this.pos.x=this.screenGame.pos.x
},draw:function(){
this.parent();
ig.system.context.drawImage(this.wooden.data,this.pos.x,this.pos.y,this.wooden.width,
this.wooden.height)
}
})
});
ig.baked=!0;

ig.module("game.entities.btn-pause").requires("impact.entity").defines(function(){
EntityBtnPause=ig.Entity.extend({
size:{
x:40,y:35
},zIndex:2,pause:new ig.Image("media/graphics/gameplay/pause-button.png"),init:function(b,c,d){
this.parent(b,c,d);
this.pos.y+=5
},update:function(){
this.parent();
ig.input.pressed("click")&&this.overlapWithMouseCursor()&&!ig.game.cantPause&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),ig.game.director.jumpTo(LevelPause));
if(this.screenGame=ig.game.getEntityByName("screenGame"))this.pos.x=
this.screenGame.pos.x+4
},overlapWithMouseCursor:function(){
if(ig.ua.mobile)var b=ig.input.mouse.x/widthRatio+ig.game.screen.x,c=ig.input.mouse.y/heightRatio+ig.game.screen.y;
else b=ig.input.mouse.x/multiplier+ig.game.screen.x,c=ig.input.mouse.y/multiplier+ig.game.screen.y;
return b>this.pos.x+this.size.x||b<this.pos.x||c>this.pos.y+this.size.y||c<this.pos.y?!1:!0
},draw:function(){
ig.system.context.drawImage(this.pause.data,this.pos.x,this.pos.y,this.pause.width,this.pause.height)
}
})
});
ig.baked=!0;

ig.module("game.entities.grid").requires("impact.entity").defines(function(){
EntityGrid=ig.Entity.extend({
size:{
x:225,y:226
},zIndex:2,grid:new ig.Image("media/graphics/gameplay/grid.png"),init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
if(this.screenGame=ig.game.getEntityByName("screenGame"))this.pos.x=this.screenGame.pos.x
},draw:function(){
ig.system.context.drawImage(this.grid.data,this.pos.x+240-this.size.x/2,this.pos.y+320-this.size.y/2,this.grid.width,this.grid.height)
}
})
});

ig.baked=!0;
ig.module("game.entities.grid2").requires("impact.entity").defines(function(){
EntityGrid2=ig.Entity.extend({
size:{
x:151,y:151
},zIndex:2,grid:new ig.Image("media/graphics/gameplay/grid2.png"),init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
if(this.screenGame=ig.game.getEntityByName("screenGame"))this.pos.x=this.screenGame.pos.x
},draw:function(){
ig.system.context.drawImage(this.grid.data,this.pos.x+240-this.size.x/2,this.pos.y+320-this.size.y/2,this.grid.width,this.grid.height)
}
})
});

ig.baked=!0;
ig.module("game.entities.grid4").requires("impact.entity").defines(function(){
EntityGrid4=ig.Entity.extend({
size:{
x:299,y:301
},zIndex:2,grid:new ig.Image("media/graphics/gameplay/grid4.png"),init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
if(this.screenGame=ig.game.getEntityByName("screenGame"))this.pos.x=this.screenGame.pos.x
},draw:function(){
ig.system.context.drawImage(this.grid.data,this.pos.x+240-this.size.x/2,this.pos.y+320-this.size.y/2,this.grid.width,this.grid.height)
}
})
});

ig.baked=!0;
ig.module("game.entities.grid5").requires("impact.entity").defines(function(){
EntityGrid5=ig.Entity.extend({
size:{
x:374,y:375
},zIndex:2,grid:new ig.Image("media/graphics/gameplay/grid5.png"),init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
if(this.screenGame=ig.game.getEntityByName("screenGame"))this.pos.x=this.screenGame.pos.x
},draw:function(){
ig.system.context.drawImage(this.grid.data,this.pos.x+240-this.size.x/2,this.pos.y+320-this.size.y/2,this.grid.width,this.grid.height)
}
})
});

ig.baked=!0;

ig.module("game.entities.outer-field").requires("impact.entity").defines(function(){
EntityOuterField=ig.Entity.extend({
size:{
x:323,y:323
},zIndex:1,field:new ig.Image("media/graphics/gameplay/outer-field.png"),init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
if(this.screenGame=ig.game.getEntityByName("screenGame"))this.pos.x=this.screenGame.pos.x
},draw:function(){
ig.system.context.drawImage(this.field.data,this.pos.x+240-this.size.x/2,this.pos.y+320-this.size.y/2,this.field.width,this.field.height)
}
})
});

ig.baked=!0;

ig.module("game.entities.score-try-base").requires("impact.entity").defines(function(){
EntityScoreTryBase=ig.Entity.extend({
size:{
x:157,y:33
},zIndex:3,scoreBase:new ig.Image("media/graphics/gameplay/gui-score-base.png"),tryBase:new ig.Image("media/graphics/gameplay/gui-try-base.png"),init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent();
if(this.screenGame=ig.game.getEntityByName("screenGame"))this.pos.x=this.screenGame.pos.x
},draw:function(){
var b=ig.system.context;
b.drawImage(this.scoreBase.data,
this.pos.x+310,this.pos.y+8,this.scoreBase.width,this.scoreBase.height);
b.drawImage(this.tryBase.data,this.pos.x+140,this.pos.y+8,this.tryBase.width,this.tryBase.height)
}
})
});
ig.baked=!0;

ig.module("game.entities.point-mark").requires("impact.entity").defines(function(){
EntityPointMark=ig.Entity.extend({
size:{
x:20,y:19
},zIndex:4,mark:new ig.Image("media/graphics/gameplay/point-mark.png"),init:function(b,c,d){
this.parent(b,c,d);
this.x=b;
this.pos.y=c
},update:function(){
this.parent();
if(this.screenGame=ig.game.getEntityByName("screenGame"))this.pos.x=this.screenGame.pos.x+this.x
},draw:function(){
ig.system.context.drawImage(this.mark.data,this.pos.x+5,this.pos.y+5,this.mark.width,this.mark.height)
}
})
});

ig.baked=!0;

ig.module("game.entities.path-marker").requires("impact.entity").defines(function(){
EntityPathMarker=ig.Entity.extend({
size:{
x:29,y:29
},zIndex:4,marker:new ig.Image("media/graphics/gameplay/path-marker.png"),init:function(b,c,d){
this.parent(b,c,d);
this.x=b;
this.pos.y=c
},update:function(){
this.parent();
if(this.screenGame=ig.game.getEntityByName("screenGame"))this.pos.x=this.screenGame.pos.x+this.x
},draw:function(){
ig.system.context.drawImage(this.marker.data,this.pos.x-this.size.x/2,this.pos.y-this.size.y/
2,this.marker.width,this.marker.height)
}
})
});
ig.baked=!0;

ig.module("game.entities.ball").requires("impact.entity","game.entities.path-marker").defines(function(){
EntityBall=ig.Entity.extend({
size:{
x:24,y:25
},zIndex:5,ball:new ig.Image("media/graphics/gameplay/ball.png"),shadow:new ig.Image("media/graphics/gameplay/ball-shadow.png"),timer:new ig.Timer,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,init:function(b,c,d){
this.parent(b,c,d);
this.x=b;
this.pos.y=c;
this.timer.reset();
ig.game.sortEntitiesDeferred();
c=b=null;
for(d=0;
d<ig.game.trailArray.length;
d++){
var j,
e;
if(3==ig.game.gridType){
switch(ig.game.trailArray[d][0]){
case -1:j=105.5;
break;
case 0:j=127.5;
break;
case 1:j=165;
break;
case 2:j=202.5;
break;
case 3:j=240;
break;
case 4:j=277.5;
break;
case 5:j=315;
break;
case 6:j=352.5;
break;
case 7:j=374.5
}switch(ig.game.trailArray[d][1]){
case -1:e=185;
break;
case 0:e=207;
break;
case 1:e=244.6;
break;
case 2:e=282.2;
break;
case 3:e=320;
break;
case 4:e=357.6;
break;
case 5:e=395.2;
break;
case 6:e=433;
break;
case 7:e=455
}
}else if(2==ig.game.gridType){
switch(ig.game.trailArray[d][0]){
case -1:j=
142.5;
break;
case 0:j=164.5;
break;
case 1:j=202.25;
break;
case 2:j=240;
break;
case 3:j=277.75;
break;
case 4:j=315.5;
break;
case 5:j=337.5
}switch(ig.game.trailArray[d][1]){
case -1:e=222.5;
break;
case 0:e=244.5;
break;
case 1:e=282.25;
break;
case 2:e=320;
break;
case 3:e=357.75;
break;
case 4:e=395.5;
break;
case 5:e=417.5
}
}else if(4==ig.game.gridType){
switch(ig.game.trailArray[d][0]){
case -1:j=68.5;
break;
case 0:j=90.5;
break;
case 1:j=127.875;
break;
case 2:j=165.25;
break;
case 3:j=202.625;
break;
case 4:j=240;
break;
case 5:j=
277.375;
break;
case 6:j=314.75;
break;
case 7:j=352.125;
break;
case 8:j=389.5;
break;
case 9:j=411.5
}switch(ig.game.trailArray[d][1]){
case -1:e=147.5;
break;
case 0:e=169.5;
break;
case 1:e=207.125;
break;
case 2:e=244.75;
break;
case 3:e=282.375;
break;
case 4:e=320;
break;
case 5:e=357.625;
break;
case 6:e=395.25;
break;
case 7:e=432.875;
break;
case 8:e=470.5;
break;
case 9:e=492.5
}
}else if(5==ig.game.gridType){
switch(ig.game.trailArray[d][0]){
case -1:j=31;
break;
case 0:j=53;
break;
case 1:j=90.4;
break;
case 2:j=127.8;
break;

case 3:j=165.2;
break;
case 4:j=202.6;
break;
case 5:j=240;
break;
case 6:j=277.4;
break;
case 7:j=314.8;
break;
case 8:j=352.2;
break;
case 9:j=389.6;
break;
case 10:j=427;
break;
case 11:j=449
}switch(ig.game.trailArray[d][1]){
case -1:e=110.5;
break;
case 0:e=132.5;
break;
case 1:e=170;
break;
case 2:e=207.5;
break;
case 3:e=245;
break;
case 4:e=282.5;
break;
case 5:e=320;
break;
case 6:e=357.5;
break;
case 7:e=395;
break;
case 8:e=432.5;
break;
case 9:e=470;
break;
case 10:e=507.5;
break;
case 11:e=529.5
}
}var m=ig.game.trailArray[d][2]?
this.tween({
pos:{
x:j,y:e
}
},0.2,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
ig.game.bounce=!0;
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.boing)
}.bind(this)
}):this.tween({
pos:{
x:j,y:e
}
},0.2,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){

}.bind(this)
});
null==b?c=b=m:(c.chain(m),c=m)
}m=this.tween({
pos:{
x:j,y:e
}
},0.2,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
ig.game.ballMoving=!1;
ig.game.trialOver=!0
}.bind(this)
});
c.chain(m);
c=m;
ig.game.ballMoving=
!0;
b.start()
},update:function(){
this.parent();
if((this.screenGame=ig.game.getEntityByName("screenGame"))&&ig.game.pausedGame)this.pos.x=this.screenGame.pos.x+this.x;
ig.game.resumedGame&&(this.pos.x=this.screenGame.pos.x+this.x);
ig.game.ballMoving&&0.2<this.timer.delta()&&(this.timer.reset(),ig.game.spawnEntity(EntityPathMarker,this.pos.x,this.pos.y))
},draw:function(){
this.parent();
var b=ig.system.context;
b.drawImage(this.shadow.data,this.pos.x-20,this.pos.y+2,this.shadow.width,this.shadow.height);

b.drawImage(this.ball.data,this.pos.x-this.size.x/2,this.pos.y-this.size.y/2,this.ball.width,this.ball.height)
}
})
});
ig.baked=!0;

ig.module("game.entities.point").requires("impact.entity","game.entities.point-mark","game.entities.ball").defines(function(){
EntityPoint=ig.Entity.extend({
size:{
x:30,y:30
},point:new ig.Image("media/graphics/gameplay/point.png"),zIndex:3,init:function(b,c,d){
this.parent(b,c,d);
this.x=b;
this.pos.y=c
},update:function(){
this.parent();
if(this.screenGame=ig.game.getEntityByName("screenGame"))this.pos.x=this.screenGame.pos.x+this.x;
if(ig.input.pressed("click")&&this.overlapWithMouseCursor()&&!ig.game.trialOver&&
!ig.game.clicked&&1<ig.game.pointLock.delta()){
ig.game.clicked=!0;
ig.game.cantPause=!0;
this.pointMark=ig.game.spawnEntity(EntityPointMark,this.pos.x,this.pos.y);
ig.game.ballSpawn=!0;
var b,c;
if(3==ig.game.gridType){
switch(ig.game.trailArray[0][0]){
case -1:b=105.5;
break;
case 0:b=127.5;
break;
case 1:b=165;
break;
case 2:b=202.5;
break;
case 3:b=240;
break;
case 4:b=277.5;
break;
case 5:b=315;
break;
case 6:b=352.5;
break;
case 7:b=374.5
}switch(ig.game.trailArray[0][1]){
case -1:c=185;
break;
case 0:c=207;
break;
case 1:c=
244.6;
break;
case 2:c=282.2;
break;
case 3:c=320;
break;
case 4:c=357.6;
break;
case 5:c=395.2;
break;
case 6:c=433;
break;
case 7:c=455
}
}else if(2==ig.game.gridType){
switch(ig.game.trailArray[0][0]){
case -1:b=142.5;
break;
case 0:b=164.5;
break;
case 1:b=202.25;
break;
case 2:b=240;
break;
case 3:b=277.75;
break;
case 4:b=315.5;
break;
case 5:b=337.5
}switch(ig.game.trailArray[0][1]){
case -1:c=222.5;
break;
case 0:c=244.5;
break;
case 1:c=282.25;
break;
case 2:c=320;
break;
case 3:c=357.75;
break;
case 4:c=395.5;
break;
case 5:c=417.5
}
}else if(4==
ig.game.gridType){
switch(ig.game.trailArray[0][0]){
case -1:b=68.5;
break;
case 0:b=90.5;
break;
case 1:b=127.875;
break;
case 2:b=165.25;
break;
case 3:b=202.625;
break;
case 4:b=240;
break;
case 5:b=277.375;
break;
case 6:b=314.75;
break;
case 7:b=352.125;
break;
case 8:b=389.5;
break;
case 9:b=411.5
}switch(ig.game.trailArray[0][1]){
case -1:c=147.5;
break;
case 0:c=169.5;
break;
case 1:c=207.125;
break;
case 2:c=244.75;
break;
case 3:c=282.375;
break;
case 4:c=320;
break;
case 5:c=357.625;
break;
case 6:c=395.25;
break;
case 7:c=432.875;

break;
case 8:c=470.5;
break;
case 9:c=492.5
}
}else if(5==ig.game.gridType){
switch(ig.game.trailArray[0][0]){
case -1:b=31;
break;
case 0:b=53;
break;
case 1:b=90.4;
break;
case 2:b=127.8;
break;
case 3:b=165.2;
break;
case 4:b=202.6;
break;
case 5:b=240;
break;
case 6:b=277.4;
break;
case 7:b=314.8;
break;
case 8:b=352.2;
break;
case 9:b=389.6;
break;
case 10:b=427;
break;
case 11:b=449
}switch(ig.game.trailArray[0][1]){
case -1:c=110.5;
break;
case 0:c=132.5;
break;
case 1:c=170;
break;
case 2:c=207.5;
break;
case 3:c=245;
break;
case 4:c=
282.5;
break;
case 5:c=320;
break;
case 6:c=357.5;
break;
case 7:c=395;
break;
case 8:c=432.5;
break;
case 9:c=470;
break;
case 10:c=507.5;
break;
case 11:c=529.5
}
}ig.game.spawnEntity(EntityBall,b,c)
}
},overlapWithMouseCursor:function(){
if(ig.ua.mobile)var b=ig.input.mouse.x/widthRatio+ig.game.screen.x,c=ig.input.mouse.y/heightRatio+ig.game.screen.y;
else b=ig.input.mouse.x/multiplier+ig.game.screen.x,c=ig.input.mouse.y/multiplier+ig.game.screen.y;
return b>this.pos.x+this.size.x||b<this.pos.x||c>this.pos.y+this.size.y||
c<this.pos.y?!1:!0
},draw:function(){
ig.system.context.drawImage(this.point.data,this.pos.x,this.pos.y,this.point.width,this.point.height)
}
})
});
ig.baked=!0;

ig.module("game.entities.arrow-up").requires("impact.entity").defines(function(){
EntityArrowUp=ig.Entity.extend({
size:{
x:54,y:42
},zIndex:3,arrow:new ig.Image("media/graphics/gameplay/start-point-up.png"),init:function(b,c,d){
this.parent(b,c,d);
this.x=b;
this.pos.y=c
},update:function(){
this.parent();
if(this.screenGame=ig.game.getEntityByName("screenGame"))this.pos.x=this.screenGame.pos.x+this.x
},draw:function(){
ig.system.context.drawImage(this.arrow.data,this.pos.x-this.size.x/2,this.pos.y-this.size.y/
2,this.arrow.width,this.arrow.height)
}
})
});
ig.baked=!0;

ig.module("game.entities.arrow-down").requires("impact.entity").defines(function(){
EntityArrowDown=ig.Entity.extend({
size:{
x:54,y:42
},zIndex:3,arrow:new ig.Image("media/graphics/gameplay/start-point-down.png"),init:function(b,c,d){
this.parent(b,c,d);
this.x=b;
this.pos.y=c
},update:function(){
this.parent();
if(this.screenGame=ig.game.getEntityByName("screenGame"))this.pos.x=this.screenGame.pos.x+this.x
},draw:function(){
ig.system.context.drawImage(this.arrow.data,this.pos.x-this.size.x/2,this.pos.y-this.size.y/
2,this.arrow.width,this.arrow.height)
}
})
});
ig.baked=!0;

ig.module("game.entities.arrow-left").requires("impact.entity").defines(function(){
EntityArrowLeft=ig.Entity.extend({
size:{
x:42,y:54
},zIndex:3,arrow:new ig.Image("media/graphics/gameplay/start-point-left.png"),init:function(b,c,d){
this.parent(b,c,d);
this.x=b;
this.pos.y=c
},update:function(){
this.parent();
if(this.screenGame=ig.game.getEntityByName("screenGame"))this.pos.x=this.screenGame.pos.x+this.x
},draw:function(){
ig.system.context.drawImage(this.arrow.data,this.pos.x-this.size.x/2,this.pos.y-this.size.y/
2,this.arrow.width,this.arrow.height)
}
})
});
ig.baked=!0;

ig.module("game.entities.arrow-right").requires("impact.entity").defines(function(){
EntityArrowRight=ig.Entity.extend({
size:{
x:42,y:54
},zIndex:3,arrow:new ig.Image("media/graphics/gameplay/start-point-right.png"),init:function(b,c,d){
this.parent(b,c,d);
this.x=b;
this.pos.y=c
},update:function(){
this.parent();
if(this.screenGame=ig.game.getEntityByName("screenGame"))this.pos.x=this.screenGame.pos.x+this.x
},draw:function(){
ig.system.context.drawImage(this.arrow.data,this.pos.x-this.size.x/2,this.pos.y-
this.size.y/2,this.arrow.width,this.arrow.height)
}
})
});
ig.baked=!0;

ig.module("game.entities.bumper1").requires("impact.entity").defines(function(){
EntityBumper1=ig.Entity.extend({
size:{
x:53,y:53
},zIndex:4,bumper:new ig.Image("media/graphics/gameplay/bumper1.png"),bounceTimer:new ig.Timer,scaleX:1,scaleY:1,type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,init:function(b,c,d){
this.parent(b,c,d);
this.x=b;
this.y=c;
this.pos.y=this.y;
ig.game.timerOnce||ig.game.timer.reset();
ig.game.timerOnce=!0
},update:function(){
this.parent();
if(this.screenGame=ig.game.getEntityByName("screenGame"))this.pos.x=
this.screenGame.pos.x+this.x;
if(8==ig.game.trialNum||9==ig.game.trialNum||12==ig.game.trialNum||15==ig.game.trialNum)2.5<ig.game.timer.delta()&&(ig.game.blinkOnce=!0,this.kill()),0.5<ig.game.timer.delta()&&(this.pos.y=1E3),1<ig.game.timer.delta()&&(this.pos.y=this.y),1.5<ig.game.timer.delta()&&(this.pos.y=1E3),2<ig.game.timer.delta()&&(this.pos.y=this.y);
!0==ig.game.blinkOnce&&this.kill();
this.setScale(this.scaleX,this.scaleY)
},check:function(){
ig.game.bounce&&(this.bounceTimer.reset(),this.tween({
scaleX:1.1,
scaleY:1.1
},0.2,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.tween({
scaleX:1,scaleY:1
},0.2,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){

}.bind(this)
}).start()
}.bind(this)
}).start(),ig.game.bounce=!1)
},draw:function(){
this.parent();
ig.system.context.drawImage(this.bumper.data,this.pos.x-this.size.x/2,this.pos.y-this.size.y/2,this.size.x,this.size.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.bumper2").requires("impact.entity").defines(function(){
EntityBumper2=ig.Entity.extend({
size:{
x:53,y:53
},zIndex:4,bumper:new ig.Image("media/graphics/gameplay/bumper2.png"),bounceTimer:new ig.Timer,scaleX:1,scaleY:1,type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,init:function(b,c,d){
this.parent(b,c,d);
this.x=b;
this.y=c;
this.pos.y=this.y;
ig.game.timerOnce||ig.game.timer.reset();
ig.game.timerOnce=!0
},update:function(){
this.parent();
if(this.screenGame=ig.game.getEntityByName("screenGame"))this.pos.x=
this.screenGame.pos.x+this.x;
if(8==ig.game.trialNum||9==ig.game.trialNum||12==ig.game.trialNum||15==ig.game.trialNum)2.5<ig.game.timer.delta()&&(ig.game.blinkOnce=!0,this.kill()),0.5<ig.game.timer.delta()&&(this.pos.y=1E3),1<ig.game.timer.delta()&&(this.pos.y=this.y),1.5<ig.game.timer.delta()&&(this.pos.y=1E3),2<ig.game.timer.delta()&&(this.pos.y=this.y);
!0==ig.game.blinkOnce&&this.kill();
this.setScale(this.scaleX,this.scaleY)
},check:function(){
ig.game.bounce&&(this.bounceTimer.reset(),this.tween({
scaleX:1.1,
scaleY:1.1
},0.2,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.tween({
scaleX:1,scaleY:1
},0.2,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){

}.bind(this)
}).start()
}.bind(this)
}).start(),ig.game.bounce=!1)
},draw:function(){
this.parent();
ig.system.context.drawImage(this.bumper.data,this.pos.x-this.size.x/2,this.pos.y-this.size.y/2,this.size.x,this.size.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.bumper-curve1").requires("impact.entity").defines(function(){
EntityBumperCurve1=ig.Entity.extend({
size:{
x:53,y:56
},zIndex:4,bounceTimer:new ig.Timer,scaleX:1,scaleY:1,type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,bumper:new ig.Image("media/graphics/gameplay/bumper-curve1.png"),init:function(b,c,d){
this.parent(b,c,d);
this.x=b;
this.y=c;
this.pos.y=this.y;
ig.game.timerOnce||ig.game.timer.reset();
ig.game.timerOnce=!0;
this.bounceTimer.reset()
},update:function(){
this.parent();

if(this.screenGame=ig.game.getEntityByName("screenGame"))this.pos.x=this.screenGame.pos.x+this.x;
if(8==ig.game.trialNum||9==ig.game.trialNum||12==ig.game.trialNum||15==ig.game.trialNum)2.5<ig.game.timer.delta()&&(ig.game.blinkOnce=!0,this.kill()),0.5<ig.game.timer.delta()&&(this.pos.y=1E3),1<ig.game.timer.delta()&&(this.pos.y=this.y),1.5<ig.game.timer.delta()&&(this.pos.y=1E3),2<ig.game.timer.delta()&&(this.pos.y=this.y),!0==ig.game.blinkOnce&&this.kill(),this.setScale(this.scaleX,this.scaleY)
},check:function(){
ig.game.bounce&&
(this.bounceTimer.reset(),this.tween({
scaleX:1.1,scaleY:1.1
},0.2,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.tween({
scaleX:1,scaleY:1
},0.2,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){

}.bind(this)
}).start()
}.bind(this)
}).start(),ig.game.bounce=!1)
},draw:function(){
this.parent();
ig.system.context.drawImage(this.bumper.data,this.pos.x-this.size.x/2,this.pos.y-this.size.y/2,this.bumper.width,this.bumper.height)
}
})
});
ig.baked=!0;

ig.module("game.entities.bumper-curve2").requires("impact.entity").defines(function(){
EntityBumperCurve2=ig.Entity.extend({
size:{
x:56,y:53
},zIndex:4,bounceTimer:new ig.Timer,scaleX:1,scaleY:1,type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,bumper:new ig.Image("media/graphics/gameplay/bumper-curve2.png"),init:function(b,c,d){
this.parent(b,c,d);
this.x=b;
this.y=c;
this.pos.y=this.y;
ig.game.timerOnce||ig.game.timer.reset();
ig.game.timerOnce=!0;
this.bounceTimer.reset()
},update:function(){
this.parent();

if(this.screenGame=ig.game.getEntityByName("screenGame"))this.pos.x=this.screenGame.pos.x+this.x;
if(8==ig.game.trialNum||9==ig.game.trialNum||12==ig.game.trialNum||15==ig.game.trialNum)2.5<ig.game.timer.delta()&&(ig.game.blinkOnce=!0,this.kill()),0.5<ig.game.timer.delta()&&(this.pos.y=1E3),1<ig.game.timer.delta()&&(this.pos.y=this.y),1.5<ig.game.timer.delta()&&(this.pos.y=1E3),2<ig.game.timer.delta()&&(this.pos.y=this.y);
!0==ig.game.blinkOnce&&this.kill();
this.setScale(this.scaleX,this.scaleY)
},check:function(){
ig.game.bounce&&
(this.bounceTimer.reset(),this.tween({
scaleX:1.1,scaleY:1.1
},0.2,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.tween({
scaleX:1,scaleY:1
},0.2,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){

}.bind(this)
}).start()
}.bind(this)
}).start(),ig.game.bounce=!1)
},draw:function(){
this.parent();
ig.system.context.drawImage(this.bumper.data,this.pos.x-this.size.x/2,this.pos.y-this.size.y/2,this.bumper.width,this.bumper.height)
}
})
});
ig.baked=!0;

ig.module("game.entities.bumper-curve3").requires("impact.entity").defines(function(){
EntityBumperCurve3=ig.Entity.extend({
size:{
x:53,y:56
},zIndex:4,bounceTimer:new ig.Timer,scaleX:1,scaleY:1,type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,bumper:new ig.Image("media/graphics/gameplay/bumper-curve3.png"),init:function(b,c,d){
this.parent(b,c,d);
this.x=b;
this.y=c;
this.pos.y=this.y;
ig.game.timerOnce||ig.game.timer.reset();
ig.game.timerOnce=!0;
this.bounceTimer.reset()
},update:function(){
this.parent();

if(this.screenGame=ig.game.getEntityByName("screenGame"))this.pos.x=this.screenGame.pos.x+this.x;
if(8==ig.game.trialNum||9==ig.game.trialNum||12==ig.game.trialNum||15==ig.game.trialNum)2.5<ig.game.timer.delta()&&(ig.game.blinkOnce=!0,this.kill()),0.5<ig.game.timer.delta()&&(this.pos.y=1E3),1<ig.game.timer.delta()&&(this.pos.y=this.y),1.5<ig.game.timer.delta()&&(this.pos.y=1E3),2<ig.game.timer.delta()&&(this.pos.y=this.y);
!0==ig.game.blinkOnce&&this.kill();
this.setScale(this.scaleX,this.scaleY)
},check:function(){
ig.game.bounce&&
(this.bounceTimer.reset(),this.tween({
scaleX:1.1,scaleY:1.1
},0.2,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.tween({
scaleX:1,scaleY:1
},0.2,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){

}.bind(this)
}).start()
}.bind(this)
}).start(),ig.game.bounce=!1)
},draw:function(){
this.parent();
ig.system.context.drawImage(this.bumper.data,this.pos.x-this.size.x/2,this.pos.y-this.size.y/2,this.bumper.width,this.bumper.height)
}
})
});
ig.baked=!0;

ig.module("game.entities.bumper-curve4").requires("impact.entity").defines(function(){
EntityBumperCurve4=ig.Entity.extend({
size:{
x:56,y:53
},zIndex:4,bounceTimer:new ig.Timer,scaleX:1,scaleY:1,type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,bumper:new ig.Image("media/graphics/gameplay/bumper-curve4.png"),init:function(b,c,d){
this.parent(b,c,d);
this.x=b;
this.y=c;
this.pos.y=this.y;
ig.game.timerOnce||ig.game.timer.reset();
ig.game.timerOnce=!0
},update:function(){
this.parent();
if(this.screenGame=ig.game.getEntityByName("screenGame"))this.pos.x=
this.screenGame.pos.x+this.x;
if(8==ig.game.trialNum||9==ig.game.trialNum||12==ig.game.trialNum||15==ig.game.trialNum)2.5<ig.game.timer.delta()&&(ig.game.blinkOnce=!0,this.kill()),0.5<ig.game.timer.delta()&&(this.pos.y=1E3),1<ig.game.timer.delta()&&(this.pos.y=this.y),1.5<ig.game.timer.delta()&&(this.pos.y=1E3),2<ig.game.timer.delta()&&(this.pos.y=this.y);
!0==ig.game.blinkOnce&&this.kill();
this.setScale(this.scaleX,this.scaleY)
},check:function(){
ig.game.bounce&&(this.bounceTimer.reset(),this.tween({
scaleX:1.1,
scaleY:1.1
},0.2,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.tween({
scaleX:1,scaleY:1
},0.2,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){

}.bind(this)
}).start()
}.bind(this)
}).start(),ig.game.bounce=!1)
},draw:function(){
this.parent();
ig.system.context.drawImage(this.bumper.data,this.pos.x-this.size.x/2,this.pos.y-this.size.y/2,this.bumper.width,this.bumper.height)
}
})
});
ig.baked=!0;

ig.module("game.entities.correct").requires("impact.entity").defines(function(){
EntityCorrect=ig.Entity.extend({
size:{
x:190,y:183
},zIndex:4,correct:new ig.Image("media/graphics/gameplay/result-correct.png"),delay:new ig.Timer,timer:new ig.Timer,init:function(b,c,d){
this.parent(b,c,d);
this.x=b;
this.pos.y=c;
this.delay.reset();
this.timer.reset();
ig.game.scoreNum+=ig.game.scoreAdd;
ig.game.scoreAdd+=10
},update:function(){
this.parent();
if(this.screenGame=ig.game.getEntityByName("screenGame"))this.pos.x=
this.screenGame.pos.x+this.x;
2<this.timer.delta()&&(ig.game.trialOver=!1,ig.game.trialNum+=1,ig.game.clicked=!1,ig.game.randomSpot=0,ig.game.straightBumperNum=0,ig.game.straightBumperOrientation=0,ig.game.curveBumperNum=0,ig.game.curveBumperOrientation=0,ig.game.straight=[],ig.game.curve=[],ig.game.straightPos=[],ig.game.curvePos=[],ig.game.cantPause=!1,ig.game.blinkOnce=!1,ig.game.timerOnce=!1,16==ig.game.trialNum?ig.game.director.jumpTo(LevelGameOver):ig.game.director.reloadLevel())
},draw:function(){
var b=
ig.system.context;
0.5<this.delay.delta()&&b.drawImage(this.correct.data,this.pos.x-this.size.x/2,this.pos.y-this.size.y/2,this.correct.width,this.correct.height)
}
})
});
ig.baked=!0;

ig.module("game.entities.incorrect").requires("impact.entity").defines(function(){
EntityIncorrect=ig.Entity.extend({
size:{
x:159,y:160
},zIndex:4,incorrect:new ig.Image("media/graphics/gameplay/result-incorrect.png"),delay:new ig.Timer,timer:new ig.Timer,init:function(b,c,d){
this.parent(b,c,d);
this.x=b;
this.pos.y=c;
this.delay.reset();
this.timer.reset();
ig.game.scoreAdd+=10
},update:function(){
this.parent();
if(this.screenGame=ig.game.getEntityByName("screenGame"))this.pos.x=this.screenGame.pos.x+this.x;

2<this.timer.delta()&&(ig.game.trialOver=!1,ig.game.trialNum+=1,ig.game.clicked=!1,ig.game.randomSpot=0,ig.game.straightBumperNum=0,ig.game.straightBumperOrientation=0,ig.game.curveBumperNum=0,ig.game.curveBumperOrientation=0,ig.game.straight=[],ig.game.curve=[],ig.game.straightPos=[],ig.game.curvePos=[],ig.game.bounceStraight=!1,ig.game.bounceCurve=!1,ig.game.cantPause=!1,ig.game.blinkOnce=!1,ig.game.timerOnce=!1,16==ig.game.trialNum?ig.game.director.jumpTo(LevelGameOver):ig.game.director.reloadLevel())
},
draw:function(){
var b=ig.system.context;
0.5<this.delay.delta()&&b.drawImage(this.incorrect.data,this.pos.x-this.size.x/2,this.pos.y-this.size.y/2,this.incorrect.width,this.incorrect.height)
}
})
});
ig.baked=!0;

ig.module("game.entities.try").requires("impact.entity").defines(function(){
EntityTry=ig.Entity.extend({
size:{
x:48,y:48
},zIndex:5,init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
if(this.screenGame=ig.game.getEntityByName("screenGame"))this.pos.x=this.screenGame.pos.x+4
},draw:function(){
var b=ig.system.context;
b.font="25px GOTHIC";
b.fillStyle="#FFFFFF";
b.textAlign="center";
b.textBaseline="top";
b.fillText("TRY",this.pos.x+175,this.pos.y+10);
b.fillStyle="#FFB32F";
b.fillText(ig.game.trialNum+
" of 15",this.pos.x+245,this.pos.y+10)
}
})
});
ig.baked=!0;

ig.module("game.entities.score").requires("impact.entity").defines(function(){
EntityScore=ig.Entity.extend({
size:{
x:48,y:48
},zIndex:5,init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
if(this.screenGame=ig.game.getEntityByName("screenGame"))this.pos.x=this.screenGame.pos.x+4
},draw:function(){
var b=ig.system.context;
b.font="25px GOTHIC";
b.fillStyle="#FFFFFF";
b.textAlign="center";
b.textBaseline="top";
b.fillText("SCORE",this.pos.x+355,this.pos.y+10);
b.fillStyle="#FFB32F";
b.fillText(ig.game.scoreNum,
this.pos.x+425,this.pos.y+10)
}
})
});
ig.baked=!0;

ig.module("game.entities.btn-sound").requires("impact.entity").defines(function(){
EntityBtnSound=ig.Entity.extend({
name:"buttonSound",size:{
x:40,y:40
},soundOn:new ig.Image("media/graphics/gameplay/icon-sound.png"),soundOff:new ig.Image("media/graphics/gameplay/icon-sound-off.png"),init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent();
ig.input.pressed("click")&&this.overlapWithMouseCursor()&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),!0==ig.game.on?(this.supports_local_storage()&&
ig.game.storage.set("sound",!1),ig.game.on=!1,ig.soundHandler.setForceMuted(!0),ig.soundHandler.mute()):!1==ig.game.on&&(this.supports_local_storage()&&ig.game.storage.set("sound",!0),ig.game.on=!0,ig.soundHandler.setForceMuted(!1),ig.soundHandler.unmute()))
},supports_local_storage:function(){
try{
return localStorage.setItem("test","test"),localStorage.removeItem("test"),"localStorage"in window&&null!==window.localStorage
}catch(b){
return!1
}
},overlapWithMouseCursor:function(){
if(ig.ua.mobile)var b=
ig.input.mouse.x/widthRatio+ig.game.screen.x,c=ig.input.mouse.y/heightRatio+ig.game.screen.y;
else b=ig.input.mouse.x/multiplier+ig.game.screen.x,c=ig.input.mouse.y/multiplier+ig.game.screen.y;
return b>this.pos.x+this.size.x||b<this.pos.x||c>this.pos.y+this.size.y||c<this.pos.y?!1:!0
},draw:function(){
this.parent();
var b=ig.system.context;
!0==ig.game.on?b.drawImage(this.soundOn.data,this.pos.x,this.pos.y,this.soundOn.width,this.soundOn.height):!1==ig.game.on&&b.drawImage(this.soundOff.data,this.pos.x,
this.pos.y,this.soundOff.width,this.soundOff.height)
}
})
});
ig.baked=!0;

ig.module("game.entities.screen-game").requires("impact.entity","game.entities.score-bar","game.entities.btn-pause","game.entities.grid","game.entities.grid2","game.entities.grid4","game.entities.grid5","game.entities.outer-field","game.entities.score-try-base","game.entities.point","game.entities.arrow-up","game.entities.arrow-down","game.entities.arrow-left","game.entities.arrow-right","game.entities.bumper1","game.entities.bumper2","game.entities.bumper-curve1","game.entities.bumper-curve2","game.entities.bumper-curve3",
"game.entities.bumper-curve4","game.entities.correct","game.entities.incorrect","game.entities.try","game.entities.score","game.entities.btn-sound").defines(function(){
EntityScreenGame=ig.Entity.extend({
size:{
x:48,y:48
},name:"screenGame",scaleX:1,scaleY:1,init:function(b,c,d){
this.parent(b,c,d);
this.executeOnce=!1;
4==ig.game.trialNum?ig.game.gridType=3:10==ig.game.trialNum?ig.game.gridType=4:13==ig.game.trialNum&&(ig.game.gridType=5);
ig.global.wm||(this.createTopBar(),this.createGame())
},update:function(){
ig.game.pausedGame&&
-480<this.pos.x&&(this.pos.x-=40);
ig.game.resumedGame&&0>this.pos.x&&(this.pos.x+=40);
if(ig.game.trialOver&&!this.executeOnce){
if(3==ig.game.gridType){
if(this.point_1.pointMark)var b=1;
this.point_2.pointMark&&(b=2);
this.point_3.pointMark&&(b=3);
this.point_4.pointMark&&(b=4);
this.point_5.pointMark&&(b=5);
this.point_6.pointMark&&(b=6);
this.point_7.pointMark&&(b=7);
this.point_8.pointMark&&(b=8);
this.point_9.pointMark&&(b=9);
this.point_10.pointMark&&(b=10);
this.point_11.pointMark&&(b=11);
this.point_12.pointMark&&
(b=12)
}else 2==ig.game.gridType?(this.point_1.pointMark&&(b=1),this.point_2.pointMark&&(b=2),this.point_3.pointMark&&(b=3),this.point_4.pointMark&&(b=4),this.point_5.pointMark&&(b=5),this.point_6.pointMark&&(b=6),this.point_7.pointMark&&(b=7),this.point_8.pointMark&&(b=8)):4==ig.game.gridType?(this.point_1.pointMark&&(b=1),this.point_2.pointMark&&(b=2),this.point_3.pointMark&&(b=3),this.point_4.pointMark&&(b=4),this.point_5.pointMark&&(b=5),this.point_6.pointMark&&(b=6),this.point_7.pointMark&&(b=
7),this.point_8.pointMark&&(b=8),this.point_9.pointMark&&(b=9),this.point_10.pointMark&&(b=10),this.point_11.pointMark&&(b=11),this.point_12.pointMark&&(b=12),this.point_13.pointMark&&(b=13),this.point_14.pointMark&&(b=14),this.point_15.pointMark&&(b=15),this.point_16.pointMark&&(b=16)):5==ig.game.gridType&&(this.point_1.pointMark&&(b=1),this.point_2.pointMark&&(b=2),this.point_3.pointMark&&(b=3),this.point_4.pointMark&&(b=4),this.point_5.pointMark&&(b=5),this.point_6.pointMark&&(b=6),this.point_7.pointMark&&
(b=7),this.point_8.pointMark&&(b=8),this.point_9.pointMark&&(b=9),this.point_10.pointMark&&(b=10),this.point_11.pointMark&&(b=11),this.point_12.pointMark&&(b=12),this.point_13.pointMark&&(b=13),this.point_14.pointMark&&(b=14),this.point_15.pointMark&&(b=15),this.point_16.pointMark&&(b=16),this.point_17.pointMark&&(b=17),this.point_18.pointMark&&(b=18),this.point_19.pointMark&&(b=19),this.point_20.pointMark&&(b=20));
if(3==ig.game.gridType)switch(ig.game.trailArray[ig.game.trailArray.length-1][0]){
case -1:switch(ig.game.trailArray[ig.game.trailArray.length-
1][1]){
case 1:var c=4;
break;
case 3:c=6;
break;
case 5:c=8
}break;
case 1:switch(ig.game.trailArray[ig.game.trailArray.length-1][1]){
case -1:c=1;
break;
case 7:c=10
}break;
case 3:switch(ig.game.trailArray[ig.game.trailArray.length-1][1]){
case -1:c=2;
break;
case 7:c=11
}break;
case 5:switch(ig.game.trailArray[ig.game.trailArray.length-1][1]){
case -1:c=3;
break;
case 7:c=12
}break;
case 7:switch(ig.game.trailArray[ig.game.trailArray.length-1][1]){
case 1:c=5;
break;
case 3:c=7;
break;
case 5:c=9
}
}else if(2==ig.game.gridType)switch(ig.game.trailArray[ig.game.trailArray.length-
1][0]){
case -1:switch(ig.game.trailArray[ig.game.trailArray.length-1][1]){
case 1:c=3;
break;
case 3:c=5
}break;
case 1:switch(ig.game.trailArray[ig.game.trailArray.length-1][1]){
case -1:c=1;
break;
case 5:c=7
}break;
case 3:switch(ig.game.trailArray[ig.game.trailArray.length-1][1]){
case -1:c=2;
break;
case 5:c=8
}break;
case 5:switch(ig.game.trailArray[ig.game.trailArray.length-1][1]){
case 1:c=4;
break;
case 3:c=6
}
}else if(4==ig.game.gridType)switch(ig.game.trailArray[ig.game.trailArray.length-1][0]){
case -1:switch(ig.game.trailArray[ig.game.trailArray.length-
1][1]){
case 1:c=5;
break;
case 3:c=7;
break;
case 5:c=9;
break;
case 7:c=11
}break;
case 1:switch(ig.game.trailArray[ig.game.trailArray.length-1][1]){
case -1:c=1;
break;
case 9:c=13
}break;
case 3:switch(ig.game.trailArray[ig.game.trailArray.length-1][1]){
case -1:c=2;
break;
case 9:c=14
}break;
case 5:switch(ig.game.trailArray[ig.game.trailArray.length-1][1]){
case -1:c=3;
break;
case 9:c=15
}break;
case 7:switch(ig.game.trailArray[ig.game.trailArray.length-1][1]){
case -1:c=4;
break;
case 9:c=16
}break;
case 9:switch(ig.game.trailArray[ig.game.trailArray.length-
1][1]){
case 1:c=6;
break;
case 3:c=8;
break;
case 5:c=10;
break;
case 7:c=12
}
}else if(5==ig.game.gridType)switch(ig.game.trailArray[ig.game.trailArray.length-1][0]){
case -1:switch(ig.game.trailArray[ig.game.trailArray.length-1][1]){
case 1:c=6;
break;
case 3:c=8;
break;
case 5:c=10;
break;
case 7:c=12;
break;
case 9:c=14
}break;
case 1:switch(ig.game.trailArray[ig.game.trailArray.length-1][1]){
case -1:c=1;
break;
case 11:c=16
}break;
case 3:switch(ig.game.trailArray[ig.game.trailArray.length-1][1]){
case -1:c=2;
break;

case 11:c=17
}break;
case 5:switch(ig.game.trailArray[ig.game.trailArray.length-1][1]){
case -1:c=3;
break;
case 11:c=18
}break;
case 7:switch(ig.game.trailArray[ig.game.trailArray.length-1][1]){
case -1:c=4;
break;
case 11:c=19
}break;
case 9:switch(ig.game.trailArray[ig.game.trailArray.length-1][1]){
case -1:c=5;
break;
case 11:c=20
}break;
case 11:switch(ig.game.trailArray[ig.game.trailArray.length-1][1]){
case 1:c=7;
break;
case 3:c=9;
break;
case 5:c=11;
break;
case 7:c=13;
break;
case 9:c=15
}
}this.answer=b==c?ig.game.spawnEntity(EntityCorrect,
this.pos.x+240,this.pos.y+320):ig.game.spawnEntity(EntityIncorrect,this.pos.x+240,this.pos.y+320);
this.executeOnce=!0
}
},createTopBar:function(){
this.scoreBar=ig.game.spawnEntity(EntityScoreBar,this.pos.x,this.pos.y);
this.pauseButton=ig.game.spawnEntity(EntityBtnPause,this.pos.x,this.pos.y);
this.scoreTryBase=ig.game.spawnEntity(EntityScoreTryBase,this.pos.x,this.pos.y);
this.tries=ig.game.spawnEntity(EntityTry,this.pos.x,this.pos.y);
this.score=ig.game.spawnEntity(EntityScore,this.pos.x,this.pos.y);

this.sound=ig.game.spawnEntity(EntityBtnSound,this.pos.x+50,this.pos.y+9)
},createGame:function(){
3==ig.game.gridType?(this.field=ig.game.spawnEntity(EntityOuterField,this.pos.x,this.pos.y),this.grid=ig.game.spawnEntity(EntityGrid,this.pos.x,this.pos.y),this.spawnBumper(this.startPosition())):2==ig.game.gridType?(this.field=ig.game.spawnEntity(EntityOuterField,this.pos.x,this.pos.y),this.spawnBumper2(this.startPosition2()),this.grid2=ig.game.spawnEntity(EntityGrid2,this.pos.x,this.pos.y)):4==ig.game.gridType?
(this.spawnBumper4(this.startPosition4()),this.grid4=ig.game.spawnEntity(EntityGrid4,this.pos.x,this.pos.y)):5==ig.game.gridType&&(this.spawnBumper5(this.startPosition5()),this.grid5=ig.game.spawnEntity(EntityGrid5,this.pos.x,this.pos.y))
},startPosition:function(){
this.randomSpot=ig.game.grid3Array[Math.floor(Math.random()*ig.game.grid3Array.length)];
0!=ig.game.randomSpot?this.randomSpot=ig.game.randomSpot:ig.game.grid3Array.splice(ig.game.grid3Array.indexOf(this.randomSpot),1);
this.point_1=ig.game.spawnEntity(EntityPoint,
this.pos.x+165-15,this.pos.y+185-15);
this.point_2=ig.game.spawnEntity(EntityPoint,this.pos.x+240-15,this.pos.y+185-15);
this.point_3=ig.game.spawnEntity(EntityPoint,this.pos.x+315-15,this.pos.y+185-15);
this.point_4=ig.game.spawnEntity(EntityPoint,this.pos.x+103-15,this.pos.y+244.6-15);
this.point_5=ig.game.spawnEntity(EntityPoint,this.pos.x+375-15,this.pos.y+244.6-15);
this.point_6=ig.game.spawnEntity(EntityPoint,this.pos.x+103-15,this.pos.y+320-15);
this.point_7=ig.game.spawnEntity(EntityPoint,this.pos.x+
375-15,this.pos.y+320-15);
this.point_8=ig.game.spawnEntity(EntityPoint,this.pos.x+103-15,this.pos.y+395.2-15);
this.point_9=ig.game.spawnEntity(EntityPoint,this.pos.x+375-15,this.pos.y+395.2-15);
this.point_10=ig.game.spawnEntity(EntityPoint,this.pos.x+165-15,this.pos.y+455-15);
this.point_11=ig.game.spawnEntity(EntityPoint,this.pos.x+240-15,this.pos.y+455-15);
this.point_12=ig.game.spawnEntity(EntityPoint,this.pos.x+315-15,this.pos.y+455-15);
ig.game.randomSpot=this.randomSpot;
switch(this.randomSpot){
case 1:this.point_1.kill();

break;
case 2:this.point_2.kill();
break;
case 3:this.point_3.kill();
break;
case 4:this.point_4.kill();
break;
case 5:this.point_5.kill();
break;
case 6:this.point_6.kill();
break;
case 7:this.point_7.kill();
break;
case 8:this.point_8.kill();
break;
case 9:this.point_9.kill();
break;
case 10:this.point_10.kill();
break;
case 11:this.point_11.kill();
break;
case 12:this.point_12.kill()
}switch(this.randomSpot){
case 1:this.arrow_1=ig.game.spawnEntity(EntityArrowDown,this.pos.x+165,this.pos.y+185);
break;
case 2:this.arrow_2=
ig.game.spawnEntity(EntityArrowDown,this.pos.x+240,this.pos.y+185);
break;
case 3:this.arrow_3=ig.game.spawnEntity(EntityArrowDown,this.pos.x+315,this.pos.y+185);
break;
case 4:this.arrow_4=ig.game.spawnEntity(EntityArrowRight,this.pos.x+105,this.pos.y+244.6);
break;
case 5:this.arrow_5=ig.game.spawnEntity(EntityArrowLeft,this.pos.x+377,this.pos.y+244.6);
break;
case 6:this.arrow_6=ig.game.spawnEntity(EntityArrowRight,this.pos.x+105,this.pos.y+320);
break;
case 7:this.arrow_7=ig.game.spawnEntity(EntityArrowLeft,
this.pos.x+377,this.pos.y+320);
break;
case 8:this.arrow_8=ig.game.spawnEntity(EntityArrowRight,this.pos.x+105,this.pos.y+395.2);
break;
case 9:this.arrow_9=ig.game.spawnEntity(EntityArrowLeft,this.pos.x+377,this.pos.y+395.2);
break;
case 10:this.arrow_10=ig.game.spawnEntity(EntityArrowUp,this.pos.x+165,this.pos.y+455);
break;
case 11:this.arrow_11=ig.game.spawnEntity(EntityArrowUp,this.pos.x+240,this.pos.y+455);
break;
case 12:this.arrow_12=ig.game.spawnEntity(EntityArrowUp,this.pos.x+315,this.pos.y+455)
}return this.randomSpot
},
startPosition2:function(){
this.randomSpot=this.getRandomInt(1,8);
0!=ig.game.randomSpot&&(this.randomSpot=ig.game.randomSpot);
this.point_1=ig.game.spawnEntity(EntityPoint,this.pos.x+202.25-15,this.pos.y+222.5-15);
this.point_2=ig.game.spawnEntity(EntityPoint,this.pos.x+277.75-15,this.pos.y+222.5-15);
this.point_3=ig.game.spawnEntity(EntityPoint,this.pos.x+142.5-15,this.pos.y+282.25-15);
this.point_4=ig.game.spawnEntity(EntityPoint,this.pos.x+337.5-15,this.pos.y+282.25-15);
this.point_5=ig.game.spawnEntity(EntityPoint,
this.pos.x+142.5-15,this.pos.y+357.75-15);
this.point_6=ig.game.spawnEntity(EntityPoint,this.pos.x+337.5-15,this.pos.y+357.75-15);
this.point_7=ig.game.spawnEntity(EntityPoint,this.pos.x+202.25-15,this.pos.y+417.5-15);
this.point_8=ig.game.spawnEntity(EntityPoint,this.pos.x+277.75-15,this.pos.y+417.5-15);
ig.game.randomSpot=this.randomSpot;
switch(this.randomSpot){
case 1:this.point_1.kill();
break;
case 2:this.point_2.kill();
break;
case 3:this.point_3.kill();
break;
case 4:this.point_4.kill();
break;
case 5:this.point_5.kill();

break;
case 6:this.point_6.kill();
break;
case 7:this.point_7.kill();
break;
case 8:this.point_8.kill()
}switch(this.randomSpot){
case 1:this.arrow_1=ig.game.spawnEntity(EntityArrowDown,this.pos.x+202.25,this.pos.y+222.5);
break;
case 2:this.arrow_2=ig.game.spawnEntity(EntityArrowDown,this.pos.x+277.75,this.pos.y+222.5);
break;
case 3:this.arrow_3=ig.game.spawnEntity(EntityArrowRight,this.pos.x+142.5,this.pos.y+282.25);
break;
case 4:this.arrow_4=ig.game.spawnEntity(EntityArrowLeft,this.pos.x+337.5,this.pos.y+
282.25);
break;
case 5:this.arrow_5=ig.game.spawnEntity(EntityArrowRight,this.pos.x+142.5,this.pos.y+357.75);
break;
case 6:this.arrow_6=ig.game.spawnEntity(EntityArrowLeft,this.pos.x+337.5,this.pos.y+357.75);
break;
case 7:this.arrow_7=ig.game.spawnEntity(EntityArrowUp,this.pos.x+202.25,this.pos.y+417.5);
break;
case 8:this.arrow_8=ig.game.spawnEntity(EntityArrowUp,this.pos.x+277.75,this.pos.y+417.5)
}return this.randomSpot
},startPosition4:function(){
this.randomSpot=ig.game.grid4Array[Math.floor(Math.random()*
ig.game.grid4Array.length)];
0!=ig.game.randomSpot?this.randomSpot=ig.game.randomSpot:ig.game.grid4Array.splice(ig.game.grid4Array.indexOf(this.randomSpot),1);
this.point_1=ig.game.spawnEntity(EntityPoint,this.pos.x+127.875-15,this.pos.y+147.5-15);
this.point_2=ig.game.spawnEntity(EntityPoint,this.pos.x+202.625-15,this.pos.y+147.5-15);
this.point_3=ig.game.spawnEntity(EntityPoint,this.pos.x+277.375-15,this.pos.y+147.5-15);
this.point_4=ig.game.spawnEntity(EntityPoint,this.pos.x+352.125-15,this.pos.y+147.5-
15);
this.point_5=ig.game.spawnEntity(EntityPoint,this.pos.x+68.5-15,this.pos.y+207.125-15);
this.point_6=ig.game.spawnEntity(EntityPoint,this.pos.x+411.5-15,this.pos.y+207.125-15);
this.point_7=ig.game.spawnEntity(EntityPoint,this.pos.x+68.5-15,this.pos.y+282.375-15);
this.point_8=ig.game.spawnEntity(EntityPoint,this.pos.x+411.5-15,this.pos.y+282.375-15);
this.point_9=ig.game.spawnEntity(EntityPoint,this.pos.x+68.5-15,this.pos.y+357.625-15);
this.point_10=ig.game.spawnEntity(EntityPoint,this.pos.x+411.5-
15,this.pos.y+357.625-15);
this.point_11=ig.game.spawnEntity(EntityPoint,this.pos.x+68.5-15,this.pos.y+432.875-15);
this.point_12=ig.game.spawnEntity(EntityPoint,this.pos.x+411.5-15,this.pos.y+432.875-15);
this.point_13=ig.game.spawnEntity(EntityPoint,this.pos.x+127.875-15,this.pos.y+492.5-15);
this.point_14=ig.game.spawnEntity(EntityPoint,this.pos.x+202.625-15,this.pos.y+492.5-15);
this.point_15=ig.game.spawnEntity(EntityPoint,this.pos.x+277.375-15,this.pos.y+492.5-15);
this.point_16=ig.game.spawnEntity(EntityPoint,
this.pos.x+352.125-15,this.pos.y+492.5-15);
ig.game.randomSpot=this.randomSpot;
switch(this.randomSpot){
case 1:this.point_1.kill();
break;
case 2:this.point_2.kill();
break;
case 3:this.point_3.kill();
break;
case 4:this.point_4.kill();
break;
case 5:this.point_5.kill();
break;
case 6:this.point_6.kill();
break;
case 7:this.point_7.kill();
break;
case 8:this.point_8.kill();
break;
case 9:this.point_9.kill();
break;
case 10:this.point_10.kill();
break;
case 11:this.point_11.kill();
break;
case 12:this.point_12.kill();
break;

case 13:this.point_13.kill();
break;
case 14:this.point_14.kill();
break;
case 15:this.point_15.kill();
break;
case 16:this.point_16.kill()
}switch(this.randomSpot){
case 1:this.arrow_1=ig.game.spawnEntity(EntityArrowDown,this.pos.x+127.875,this.pos.y+147.5);
break;
case 2:this.arrow_2=ig.game.spawnEntity(EntityArrowDown,this.pos.x+202.625,this.pos.y+147.5);
break;
case 3:this.arrow_3=ig.game.spawnEntity(EntityArrowDown,this.pos.x+277.375,this.pos.y+147.5);
break;
case 4:this.arrow_4=ig.game.spawnEntity(EntityArrowDown,
this.pos.x+352.125,this.pos.y+147.5);
break;
case 5:this.arrow_5=ig.game.spawnEntity(EntityArrowRight,this.pos.x+68.5,this.pos.y+207.125);
break;
case 6:this.arrow_6=ig.game.spawnEntity(EntityArrowLeft,this.pos.x+411.5,this.pos.y+207.125);
break;
case 7:this.arrow_7=ig.game.spawnEntity(EntityArrowRight,this.pos.x+68.5,this.pos.y+282.375);
break;
case 8:this.arrow_8=ig.game.spawnEntity(EntityArrowLeft,this.pos.x+411.5,this.pos.y+282.375);
break;
case 9:this.arrow_9=ig.game.spawnEntity(EntityArrowRight,this.pos.x+
68.5,this.pos.y+357.625);
break;
case 10:this.arrow_10=ig.game.spawnEntity(EntityArrowLeft,this.pos.x+411.5,this.pos.y+357.625);
break;
case 11:this.arrow_11=ig.game.spawnEntity(EntityArrowRight,this.pos.x+68.5,this.pos.y+432.875);
break;
case 12:this.arrow_12=ig.game.spawnEntity(EntityArrowLeft,this.pos.x+411.5,this.pos.y+432.875);
break;
case 13:this.arrow_13=ig.game.spawnEntity(EntityArrowUp,this.pos.x+127.875,this.pos.y+492.5);
break;
case 14:this.arrow_14=ig.game.spawnEntity(EntityArrowUp,this.pos.x+202.625,
this.pos.y+492.5);
break;
case 15:this.arrow_15=ig.game.spawnEntity(EntityArrowUp,this.pos.x+277.375,this.pos.y+492.5);
break;
case 16:this.arrow_16=ig.game.spawnEntity(EntityArrowUp,this.pos.x+352.125,this.pos.y+492.5)
}return this.randomSpot
},startPosition5:function(){
this.randomSpot=ig.game.grid5Array[Math.floor(Math.random()*ig.game.grid5Array.length)];
0!=ig.game.randomSpot?this.randomSpot=ig.game.randomSpot:ig.game.grid5Array.splice(ig.game.grid5Array.indexOf(this.randomSpot),1);
this.point_1=ig.game.spawnEntity(EntityPoint,
this.pos.x+90.4-15,this.pos.y+110.5-15);
this.point_2=ig.game.spawnEntity(EntityPoint,this.pos.x+165.2-15,this.pos.y+110.5-15);
this.point_3=ig.game.spawnEntity(EntityPoint,this.pos.x+240-15,this.pos.y+110.5-15);
this.point_4=ig.game.spawnEntity(EntityPoint,this.pos.x+314.8-15,this.pos.y+110.5-15);
this.point_5=ig.game.spawnEntity(EntityPoint,this.pos.x+389.6-15,this.pos.y+110.5-15);
this.point_6=ig.game.spawnEntity(EntityPoint,this.pos.x+31-15,this.pos.y+170-15);
this.point_7=ig.game.spawnEntity(EntityPoint,
this.pos.x+449-15,this.pos.y+170-15);
this.point_8=ig.game.spawnEntity(EntityPoint,this.pos.x+31-15,this.pos.y+245-15);
this.point_9=ig.game.spawnEntity(EntityPoint,this.pos.x+449-15,this.pos.y+245-15);
this.point_10=ig.game.spawnEntity(EntityPoint,this.pos.x+31-15,this.pos.y+320-15);
this.point_11=ig.game.spawnEntity(EntityPoint,this.pos.x+449-15,this.pos.y+320-15);
this.point_12=ig.game.spawnEntity(EntityPoint,this.pos.x+31-15,this.pos.y+395-15);
this.point_13=ig.game.spawnEntity(EntityPoint,this.pos.x+
449-15,this.pos.y+395-15);
this.point_14=ig.game.spawnEntity(EntityPoint,this.pos.x+31-15,this.pos.y+470-15);
this.point_15=ig.game.spawnEntity(EntityPoint,this.pos.x+449-15,this.pos.y+470-15);
this.point_16=ig.game.spawnEntity(EntityPoint,this.pos.x+90.4-15,this.pos.y+529.5-15);
this.point_17=ig.game.spawnEntity(EntityPoint,this.pos.x+165.2-15,this.pos.y+529.5-15);
this.point_18=ig.game.spawnEntity(EntityPoint,this.pos.x+240-15,this.pos.y+529.5-15);
this.point_19=ig.game.spawnEntity(EntityPoint,this.pos.x+
314.8-15,this.pos.y+529.5-15);
this.point_20=ig.game.spawnEntity(EntityPoint,this.pos.x+389.6-15,this.pos.y+529.5-15);
ig.game.randomSpot=this.randomSpot;
switch(this.randomSpot){
case 1:this.point_1.kill();
break;
case 2:this.point_2.kill();
break;
case 3:this.point_3.kill();
break;
case 4:this.point_4.kill();
break;
case 5:this.point_5.kill();
break;
case 6:this.point_6.kill();
break;
case 7:this.point_7.kill();
break;
case 8:this.point_8.kill();
break;
case 9:this.point_9.kill();
break;
case 10:this.point_10.kill();

break;
case 11:this.point_11.kill();
break;
case 12:this.point_12.kill();
break;
case 13:this.point_13.kill();
break;
case 14:this.point_14.kill();
break;
case 15:this.point_15.kill();
break;
case 16:this.point_16.kill();
break;
case 17:this.point_17.kill();
break;
case 18:this.point_18.kill();
break;
case 19:this.point_19.kill();
break;
case 20:this.point_20.kill()
}switch(this.randomSpot){
case 1:this.arrow_1=ig.game.spawnEntity(EntityArrowDown,this.pos.x+90.4,this.pos.y+110.5);
break;
case 2:this.arrow_2=ig.game.spawnEntity(EntityArrowDown,
this.pos.x+165.2,this.pos.y+110.5);
break;
case 3:this.arrow_3=ig.game.spawnEntity(EntityArrowDown,this.pos.x+240,this.pos.y+110.5);
break;
case 4:this.arrow_4=ig.game.spawnEntity(EntityArrowDown,this.pos.x+314.8,this.pos.y+110.5);
break;
case 5:this.arrow_5=ig.game.spawnEntity(EntityArrowDown,this.pos.x+389.6,this.pos.y+110.5);
break;
case 6:this.arrow_6=ig.game.spawnEntity(EntityArrowRight,this.pos.x+31,this.pos.y+170);
break;
case 7:this.arrow_7=ig.game.spawnEntity(EntityArrowLeft,this.pos.x+449,this.pos.y+
170);
break;
case 8:this.arrow_8=ig.game.spawnEntity(EntityArrowRight,this.pos.x+31,this.pos.y+245);
break;
case 9:this.arrow_9=ig.game.spawnEntity(EntityArrowLeft,this.pos.x+449,this.pos.y+245);
break;
case 10:this.arrow_10=ig.game.spawnEntity(EntityArrowRight,this.pos.x+31,this.pos.y+320);
break;
case 11:this.arrow_11=ig.game.spawnEntity(EntityArrowLeft,this.pos.x+449,this.pos.y+320);
break;
case 12:this.arrow_12=ig.game.spawnEntity(EntityArrowRight,this.pos.x+31,this.pos.y+395);
break;
case 13:this.arrow_13=
ig.game.spawnEntity(EntityArrowLeft,this.pos.x+449,this.pos.y+395);
break;
case 14:this.arrow_14=ig.game.spawnEntity(EntityArrowRight,this.pos.x+31,this.pos.y+470);
break;
case 15:this.arrow_15=ig.game.spawnEntity(EntityArrowLeft,this.pos.x+449,this.pos.y+470);
break;
case 16:this.arrow_16=ig.game.spawnEntity(EntityArrowUp,this.pos.x+90.4,this.pos.y+529.5);
break;
case 17:this.arrow_17=ig.game.spawnEntity(EntityArrowUp,this.pos.x+165.2,this.pos.y+529.5);
break;
case 18:this.arrow_18=ig.game.spawnEntity(EntityArrowUp,
this.pos.x+240,this.pos.y+529.5);
break;
case 19:this.arrow_19=ig.game.spawnEntity(EntityArrowUp,this.pos.x+314.8,this.pos.y+529.5);
break;
case 20:this.arrow_20=ig.game.spawnEntity(EntityArrowUp,this.pos.x+389.6,this.pos.y+529.5)
}return this.randomSpot
},spawnBumper:function(b){
this.set=this.getRandomInt(1,2);
switch(b){
case 1:if(1==this.set){
this.straightBumperNum=7;
this.straightBumperOrientation=2;
this.curveBumperNum=8;
this.curveBumperOrientation=3;
break
}else if(2==this.set){
this.straightBumperNum=4;

this.straightBumperOrientation=2;
this.curveBumperNum=6;
this.curveBumperOrientation=2;
break
}case 2:if(1==this.set){
this.straightBumperNum=5;
this.straightBumperOrientation=1;
this.curveBumperOrientation=this.curveBumperNum=4;
break
}else if(2==this.set){
this.straightBumperNum=5;
this.straightBumperOrientation=2;
this.curveBumperNum=6;
this.curveBumperOrientation=3;
break
}case 3:if(1==this.set){
this.straightBumperNum=9;
this.straightBumperOrientation=1;
this.curveBumperNum=8;
this.curveBumperOrientation=4;
break
}else if(2==
this.set){
this.straightBumperNum=6;
this.straightBumperOrientation=1;
this.curveBumperNum=4;
this.curveBumperOrientation=1;
break
}case 4:if(1==this.set){
this.straightBumperNum=3;
this.straightBumperOrientation=2;
this.curveBumperNum=6;
this.curveBumperOrientation=3;
break
}else if(2==this.set){
this.straightBumperOrientation=this.straightBumperNum=2;
this.curveBumperNum=8;
this.curveBumperOrientation=4;
break
}case 5:if(1==this.set){
this.straightBumperOrientation=this.straightBumperNum=1;
this.curveBumperOrientation=
this.curveBumperNum=4;
break
}else if(2==this.set){
this.straightBumperNum=1;
this.straightBumperOrientation=2;
this.curveBumperOrientation=this.curveBumperNum=4;
break
}case 6:if(1==this.set){
this.straightBumperNum=5;
this.straightBumperOrientation=2;
this.curveBumperNum=8;
this.curveBumperOrientation=3;
break
}else if(2==this.set){
this.straightBumperNum=6;
this.straightBumperOrientation=1;
this.curveBumperNum=3;
this.curveBumperOrientation=1;
break
}case 7:if(1==this.set){
this.straightBumperNum=5;
this.straightBumperOrientation=
1;
this.curveBumperNum=8;
this.curveBumperOrientation=4;
break
}else if(2==this.set){
this.straightBumperNum=4;
this.straightBumperOrientation=2;
this.curveBumperNum=1;
this.curveBumperOrientation=2;
break
}case 8:if(1==this.set){
this.straightBumperNum=9;
this.straightBumperOrientation=1;
this.curveBumperNum=6;
this.curveBumperOrientation=1;
break
}else if(2==this.set){
this.straightBumperNum=8;
this.straightBumperOrientation=1;
this.curveBumperNum=2;
this.curveBumperOrientation=1;
break
}case 9:if(1==this.set){
this.straightBumperNum=
8;
this.curveBumperOrientation=this.curveBumperNum=this.straightBumperOrientation=2;
break
}else if(2==this.set){
this.straightBumperNum=7;
this.straightBumperOrientation=2;
this.curveBumperNum=4;
this.curveBumperOrientation=1;
break
}case 10:if(1==this.set){
this.straightBumperOrientation=this.straightBumperNum=1;
this.curveBumperNum=2;
this.curveBumperOrientation=3;
break
}else if(2==this.set){
this.straightBumperNum=4;
this.straightBumperOrientation=1;
this.curveBumperNum=6;
this.curveBumperOrientation=2;
break
}case 11:if(1==
this.set){
this.straightBumperNum=5;
this.straightBumperOrientation=1;
this.curveBumperNum=6;
this.curveBumperOrientation=3;
break
}else if(2==this.set){
this.straightBumperOrientation=this.straightBumperNum=2;
this.curveBumperNum=1;
this.curveBumperOrientation=4;
break
}case 12:1==this.set?(this.straightBumperNum=6,this.straightBumperOrientation=2,this.curveBumperOrientation=this.curveBumperNum=4):2==this.set&&(this.straightBumperNum=3,this.curveBumperNum=this.straightBumperOrientation=2,this.curveBumperOrientation=
1)
}for(0!=ig.game.straightBumperNum&&(this.straightBumperNum=ig.game.straightBumperNum,this.straightBumperOrientation=ig.game.straightBumperOrientation,this.curveBumperNum=ig.game.curveBumperNum,this.curveBumperOrientation=ig.game.curveBumperOrientation);
!this.feasible(this.straightBumperNum,this.straightBumperOrientation,this.curveBumperNum,this.curveBumperOrientation,b)||this.straightBumperNum==this.curveBumperNum;
){
switch(b){
case 1:case 10:var c=[1,4,7];
this.straightBumperNum=c[Math.floor(Math.random()*
c.length)];
break;
case 2:case 11:c=[2,5,8],this.straightBumperNum=c[Math.floor(Math.random()*c.length)];
case 3:case 12:c=[3,6,9];
this.straightBumperNum=c[Math.floor(Math.random()*c.length)];
break;
case 4:case 5:c=[1,2,3];
this.straightBumperNum=c[Math.floor(Math.random()*c.length)];
break;
case 6:case 7:c=[4,5,6];
this.straightBumperNum=c[Math.floor(Math.random()*c.length)];
break;
case 8:case 9:c=[7,8,9],this.straightBumperNum=c[Math.floor(Math.random()*c.length)]
}this.straightBumperOrientation=this.getRandomInt(1,
2);
this.curveBumperNum=this.getRandomInt(1,9);
this.curveBumperOrientation=this.getRandomInt(1,4)
}ig.game.straightBumperNum=this.straightBumperNum;
ig.game.straightBumperOrientation=this.straightBumperOrientation;
ig.game.curveBumperNum=this.curveBumperNum;
ig.game.curveBumperOrientation=this.curveBumperOrientation;
switch(this.straightBumperNum){
case 1:this.straightBumper=1==this.straightBumperOrientation?ig.game.spawnEntity(EntityBumper1,this.pos.x+165,this.pos.y+244.6):ig.game.spawnEntity(EntityBumper2,
this.pos.x+165,this.pos.y+244.6);
break;
case 2:this.straightBumper=1==this.straightBumperOrientation?ig.game.spawnEntity(EntityBumper1,this.pos.x+240,this.pos.y+244.6):ig.game.spawnEntity(EntityBumper2,this.pos.x+240,this.pos.y+244.6);
break;
case 3:this.straightBumper=1==this.straightBumperOrientation?ig.game.spawnEntity(EntityBumper1,this.pos.x+315,this.pos.y+244.6):ig.game.spawnEntity(EntityBumper2,this.pos.x+315,this.pos.y+244.6);
break;
case 4:this.straightBumper=1==this.straightBumperOrientation?
ig.game.spawnEntity(EntityBumper1,this.pos.x+165,this.pos.y+320):ig.game.spawnEntity(EntityBumper2,this.pos.x+165,this.pos.y+320);
break;
case 5:this.straightBumper=1==this.straightBumperOrientation?ig.game.spawnEntity(EntityBumper1,this.pos.x+240,this.pos.y+320):ig.game.spawnEntity(EntityBumper2,this.pos.x+240,this.pos.y+320);
break;
case 6:this.straightBumper=1==this.straightBumperOrientation?ig.game.spawnEntity(EntityBumper1,this.pos.x+315,this.pos.y+320):ig.game.spawnEntity(EntityBumper2,this.pos.x+
315,this.pos.y+320);
break;
case 7:this.straightBumper=1==this.straightBumperOrientation?ig.game.spawnEntity(EntityBumper1,this.pos.x+165,this.pos.y+395.2):ig.game.spawnEntity(EntityBumper2,this.pos.x+165,this.pos.y+395.2);
break;
case 8:this.straightBumper=1==this.straightBumperOrientation?ig.game.spawnEntity(EntityBumper1,this.pos.x+240,this.pos.y+395.2):ig.game.spawnEntity(EntityBumper2,this.pos.x+240,this.pos.y+395.2);
break;
case 9:this.straightBumper=1==this.straightBumperOrientation?ig.game.spawnEntity(EntityBumper1,
this.pos.x+315,this.pos.y+395.2):ig.game.spawnEntity(EntityBumper2,this.pos.x+315,this.pos.y+395.2)
}switch(this.curveBumperNum){
case 1:1==this.curveBumperOrientation?this.curveBumper=ig.game.spawnEntity(EntityBumperCurve1,this.pos.x+165,this.pos.y+244.6):2==this.curveBumperOrientation?this.curveBumper=ig.game.spawnEntity(EntityBumperCurve2,this.pos.x+165,this.pos.y+244.6):3==this.curveBumperOrientation?this.curveBumper=ig.game.spawnEntity(EntityBumperCurve3,this.pos.x+165,this.pos.y+244.6):4==this.curveBumperOrientation&&
(this.curveBumper=ig.game.spawnEntity(EntityBumperCurve4,this.pos.x+165,this.pos.y+244.6));
break;
case 2:1==this.curveBumperOrientation?this.curveBumper=ig.game.spawnEntity(EntityBumperCurve1,this.pos.x+240,this.pos.y+244.6):2==this.curveBumperOrientation?this.curveBumper=ig.game.spawnEntity(EntityBumperCurve2,this.pos.x+240,this.pos.y+244.6):3==this.curveBumperOrientation?this.curveBumper=ig.game.spawnEntity(EntityBumperCurve3,this.pos.x+240,this.pos.y+244.6):4==this.curveBumperOrientation&&(this.curveBumper=
ig.game.spawnEntity(EntityBumperCurve4,this.pos.x+240,this.pos.y+244.6));
break;
case 3:1==this.curveBumperOrientation?this.curveBumper=ig.game.spawnEntity(EntityBumperCurve1,this.pos.x+315,this.pos.y+244.6):2==this.curveBumperOrientation?this.curveBumper=ig.game.spawnEntity(EntityBumperCurve2,this.pos.x+315,this.pos.y+244.6):3==this.curveBumperOrientation?this.curveBumper=ig.game.spawnEntity(EntityBumperCurve3,this.pos.x+315,this.pos.y+244.6):4==this.curveBumperOrientation&&(this.curveBumper=ig.game.spawnEntity(EntityBumperCurve4,
this.pos.x+315,this.pos.y+244.6));
break;
case 4:1==this.curveBumperOrientation?this.curveBumper=ig.game.spawnEntity(EntityBumperCurve1,this.pos.x+165,this.pos.y+320):2==this.curveBumperOrientation?this.curveBumper=ig.game.spawnEntity(EntityBumperCurve2,this.pos.x+165,this.pos.y+320):3==this.curveBumperOrientation?this.curveBumper=ig.game.spawnEntity(EntityBumperCurve3,this.pos.x+165,this.pos.y+320):4==this.curveBumperOrientation&&(this.curveBumper=ig.game.spawnEntity(EntityBumperCurve4,this.pos.x+
165,this.pos.y+320));
break;
case 5:1==this.curveBumperOrientation?this.curveBumper=ig.game.spawnEntity(EntityBumperCurve1,this.pos.x+240,this.pos.y+320):2==this.curveBumperOrientation?this.curveBumper=ig.game.spawnEntity(EntityBumperCurve2,this.pos.x+240,this.pos.y+320):3==this.curveBumperOrientation?this.curveBumper=ig.game.spawnEntity(EntityBumperCurve3,this.pos.x+240,this.pos.y+320):4==this.curveBumperOrientation&&(this.curveBumper=ig.game.spawnEntity(EntityBumperCurve4,this.pos.x+240,this.pos.y+
320));
break;
case 6:1==this.curveBumperOrientation?this.curveBumper=ig.game.spawnEntity(EntityBumperCurve1,this.pos.x+315,this.pos.y+320):2==this.curveBumperOrientation?this.curveBumper=ig.game.spawnEntity(EntityBumperCurve2,this.pos.x+315,this.pos.y+320):3==this.curveBumperOrientation?this.curveBumper=ig.game.spawnEntity(EntityBumperCurve3,this.pos.x+315,this.pos.y+320):4==this.curveBumperOrientation&&(this.curveBumper=ig.game.spawnEntity(EntityBumperCurve4,this.pos.x+315,this.pos.y+320));
break;
case 7:1==
this.curveBumperOrientation?this.curveBumper=ig.game.spawnEntity(EntityBumperCurve1,this.pos.x+165,this.pos.y+395.2):2==this.curveBumperOrientation?this.curveBumper=ig.game.spawnEntity(EntityBumperCurve2,this.pos.x+165,this.pos.y+395.2):3==this.curveBumperOrientation?this.curveBumper=ig.game.spawnEntity(EntityBumperCurve3,this.pos.x+165,this.pos.y+395.2):4==this.curveBumperOrientation&&(this.curveBumper=ig.game.spawnEntity(EntityBumperCurve4,this.pos.x+165,this.pos.y+395.2));
break;
case 8:1==this.curveBumperOrientation?
this.curveBumper=ig.game.spawnEntity(EntityBumperCurve1,this.pos.x+240,this.pos.y+395.2):2==this.curveBumperOrientation?this.curveBumper=ig.game.spawnEntity(EntityBumperCurve2,this.pos.x+240,this.pos.y+395.2):3==this.curveBumperOrientation?this.curveBumper=ig.game.spawnEntity(EntityBumperCurve3,this.pos.x+240,this.pos.y+395.2):4==this.curveBumperOrientation&&(this.curveBumper=ig.game.spawnEntity(EntityBumperCurve4,this.pos.x+240,this.pos.y+395.2));
break;
case 9:1==this.curveBumperOrientation?this.curveBumper=
ig.game.spawnEntity(EntityBumperCurve1,this.pos.x+315,this.pos.y+395.2):2==this.curveBumperOrientation?this.curveBumper=ig.game.spawnEntity(EntityBumperCurve2,this.pos.x+315,this.pos.y+395.2):3==this.curveBumperOrientation?this.curveBumper=ig.game.spawnEntity(EntityBumperCurve3,this.pos.x+315,this.pos.y+395.2):4==this.curveBumperOrientation&&(this.curveBumper=ig.game.spawnEntity(EntityBumperCurve4,this.pos.x+315,this.pos.y+395.2))
}
},spawnBumper2:function(b){
switch(b){
case 1:case 7:var c=[1,3];
this.straightBumperNum=
c[Math.floor(Math.random()*c.length)];
break;
case 2:case 8:c=[2,4];
this.straightBumperNum=c[Math.floor(Math.random()*c.length)];
break;
case 3:case 4:c=[1,2];
this.straightBumperNum=c[Math.floor(Math.random()*c.length)];
break;
case 5:case 6:c=[3,4],this.straightBumperNum=c[Math.floor(Math.random()*c.length)]
}this.straightBumperOrientation=this.getRandomInt(1,2);
for(0!=ig.game.straightBumperNum&&(this.straightBumperNum=ig.game.straightBumperNum,this.straightBumperOrientation=ig.game.straightBumperOrientation);
!this.feasible2(this.straightBumperNum,
this.straightBumperOrientation,b);
){
switch(b){
case 1:case 7:c=[1,3];
this.straightBumperNum=c[Math.floor(Math.random()*c.length)];
break;
case 2:case 8:c=[2,4];
this.straightBumperNum=c[Math.floor(Math.random()*c.length)];
break;
case 3:case 4:c=[1,2];
this.straightBumperNum=c[Math.floor(Math.random()*c.length)];
break;
case 5:case 6:c=[3,4],this.straightBumperNum=c[Math.floor(Math.random()*c.length)]
}this.straightBumperOrientation=this.getRandomInt(1,2)
}ig.game.straightBumperNum=this.straightBumperNum;
ig.game.straightBumperOrientation=
this.straightBumperOrientation;
switch(this.straightBumperNum){
case 1:this.straightBumper=1==this.straightBumperOrientation?ig.game.spawnEntity(EntityBumper1,this.pos.x+202.25,this.pos.y+282.25):ig.game.spawnEntity(EntityBumper2,this.pos.x+202.25,this.pos.y+282.25);
break;
case 2:this.straightBumper=1==this.straightBumperOrientation?ig.game.spawnEntity(EntityBumper1,this.pos.x+277.75,this.pos.y+282.25):ig.game.spawnEntity(EntityBumper2,this.pos.x+277.75,this.pos.y+282.25);
break;
case 3:this.straightBumper=
1==this.straightBumperOrientation?ig.game.spawnEntity(EntityBumper1,this.pos.x+202.25,this.pos.y+357.75):ig.game.spawnEntity(EntityBumper2,this.pos.x+202.25,this.pos.y+357.75);
break;
case 4:this.straightBumper=1==this.straightBumperOrientation?ig.game.spawnEntity(EntityBumper1,this.pos.x+277.75,this.pos.y+357.75):ig.game.spawnEntity(EntityBumper2,this.pos.x+277.75,this.pos.y+357.75)
}
},spawnBumper4:function(b){
if(0==ig.game.straight.length){
this.set=this.getRandomInt(1,2);
switch(b){
case 1:if(1==this.set){
ig.game.numberStraight=
3;
ig.game.numberCurve=0;
ig.game.straight=[[13,2],[15,1],[7,1]];
ig.game.curve=[];
break
}else if(2==this.set){
ig.game.numberStraight=4;
ig.game.numberCurve=1;
ig.game.straight=[[9,2],[12,1],[4,2],[2,1]];
ig.game.curve=[[14,4]];
break
}case 2:1==this.set?(ig.game.numberStraight=4,ig.game.numberCurve=0,ig.game.straight=[[10,2],[11,1],[7,2],[5,1]],ig.game.curve=[]):2==this.set&&(ig.game.numberStraight=4,ig.game.numberCurve=0,ig.game.straight=[[6,2],[7,2],[11,2],[12,1]],ig.game.curve=[]);
break;
case 3:1==this.set?
(ig.game.numberStraight=4,ig.game.numberCurve=0,ig.game.straight=[[11,2],[12,1],[4,2],[1,1]],ig.game.curve=[]):2==this.set&&(ig.game.numberStraight=4,ig.game.numberCurve=1,ig.game.straight=[[15,1],[13,2],[5,1],[8,2]],ig.game.curve=[[12,3]]);
break;
case 4:if(1==this.set){
ig.game.numberStraight=2;
ig.game.numberCurve=1;
ig.game.straight=[[12,1],[9,2]];
ig.game.curve=[[5,1]];
break
}else if(2==this.set){
ig.game.numberStraight=6;
ig.game.numberCurve=1;
ig.game.straight=[[8,1],[6,1],[14,2],[15,1],[3,2],[1,1]];

ig.game.curve=[[13,3]];
break
}case 5:1==this.set?(ig.game.numberStraight=2,ig.game.numberCurve=1,ig.game.straight=[[3,2],[11,1]],ig.game.curve=[[10,1]]):2==this.set&&(ig.game.numberStraight=6,ig.game.numberCurve=0,ig.game.straight=[[4,2],[16,1],[13,2],[5,1],[7,2],[11,1]],ig.game.curve=[]);
break;
case 6:if(1==this.set){
ig.game.numberStraight=3;
ig.game.numberCurve=1;
ig.game.straight=[[4,1],[16,1],[13,2]];
ig.game.curve=[[5,1]];
break
}else if(2==this.set){
ig.game.numberStraight=4;
ig.game.numberCurve=0;
ig.game.straight=
[[1,1],[9,2],[11,1],[7,2]];
ig.game.curve=[];
break
}case 7:if(1==this.set){
ig.game.numberStraight=2;
ig.game.numberCurve=1;
ig.game.straight=[[8,2],[12,1]];
ig.game.curve=[[10,1]];
break
}else if(2==this.set){
ig.game.numberStraight=4;
ig.game.numberCurve=1;
ig.game.straight=[[6,2],[14,2],[16,1],[4,2]];
ig.game.curve=[[2,1]];
break
}case 8:if(1==this.set){
ig.game.numberStraight=2;
ig.game.numberCurve=1;
ig.game.straight=[[6,1],[14,1]];
ig.game.curve=[[13,1]];
break
}else if(2==this.set){
ig.game.numberStraight=5;
ig.game.numberCurve=
0;
ig.game.straight=[[5,2],[1,1],[3,2],[11,1],[9,1]];
ig.game.curve=[];
break
}case 9:if(1==this.set){
ig.game.numberStraight=4;
ig.game.numberCurve=1;
ig.game.straight=[[11,1],[7,1],[8,2],[16,1]];
ig.game.curve=[[14,1]];
break
}else if(2==this.set){
ig.game.numberStraight=5;
ig.game.numberCurve=1;
ig.game.straight=[[10,1],[6,1],[7,2],[11,2],[12,1]];
ig.game.curve=[[4,1]];
break
}case 10:if(1==this.set){
ig.game.numberStraight=2;
ig.game.numberCurve=1;
ig.game.straight=[[10,2],[2,2]];
ig.game.curve=[[1,4]];
break
}else if(2==
this.set){
ig.game.numberStraight=3;
ig.game.numberCurve=1;
ig.game.straight=[[9,2],[1,1],[3,2]];
ig.game.curve=[[7,3]];
break
}case 11:if(1==this.set){
ig.game.numberStraight=3;
ig.game.numberCurve=0;
ig.game.straight=[[15,1],[7,2],[6,2]];
ig.game.curve=[];
break
}else if(2==this.set){
ig.game.numberStraight=4;
ig.game.numberCurve=0;
ig.game.straight=[[14,1],[6,1],[7,2],[15,2]];
ig.game.curve=[];
break
}case 12:if(1==this.set){
ig.game.numberStraight=2;
ig.game.numberCurve=1;
ig.game.straight=[[14,2],[2,1]];
ig.game.curve=
[[3,2]];
break
}else if(2==this.set){
ig.game.numberStraight=5;
ig.game.numberCurve=0;
ig.game.straight=[[13,2],[1,1],[4,2],[12,1],[10,2]];
ig.game.curve=[];
break
}case 13:if(1==this.set){
ig.game.numberStraight=4;
ig.game.numberCurve=1;
ig.game.straight=[[9,1],[11,1],[7,2],[6,2]];
ig.game.curve=[[2,1]];
break
}else if(2==this.set){
ig.game.numberStraight=5;
ig.game.numberCurve=1;
ig.game.straight=[[1,1],[3,2],[11,1],[10,2],[6,1]];
ig.game.curve=[[8,2]];
break
}case 14:if(1==this.set){
ig.game.numberStraight=3;
ig.game.numberCurve=
0;
ig.game.straight=[[2,1],[3,2],[7,1]];
ig.game.curve=[];
break
}else if(2==this.set){
ig.game.numberStraight=4;
ig.game.numberCurve=0;
ig.game.straight=[[6,1],[7,2],[11,1],[9,2]];
ig.game.curve=[];
break
}case 15:if(1==this.set){
ig.game.numberStraight=4;
ig.game.numberCurve=1;
ig.game.straight=[[7,1],[8,1],[4,2],[1,1]];
ig.game.curve=[[9,4]];
break
}else if(2==this.set){
ig.game.numberStraight=3;
ig.game.numberCurve=0;
ig.game.straight=[[3,1],[4,2],[12,1]];
ig.game.curve=[];
break
}case 16:1==this.set?(ig.game.numberStraight=
3,ig.game.numberCurve=0,ig.game.straight=[[8,2],[6,1],[10,1]],ig.game.curve=[]):2==this.set&&(ig.game.numberStraight=3,ig.game.numberCurve=1,ig.game.straight=[[4,2],[1,1],[9,2]],ig.game.curve=[[10,3]])
}for(;
!this.feasible4(b);
){
ig.game.numberStraight=this.getRandomInt(1,4);
ig.game.numberCurve=this.getRandomInt(1,4);
var c=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16];
ig.game.straight=[];
ig.game.curve=[];
for(var d=0;
d<ig.game.numberStraight;
d++)number=c[Math.floor(Math.random()*c.length)],ig.game.straight.push([number,
this.getRandomInt(1,2)]),c.splice(c.indexOf(number),1);
for(d=0;
d<ig.game.numberCurve;
d++)number=c[Math.floor(Math.random()*c.length)],ig.game.curve.push([number,this.getRandomInt(1,4)]),c.splice(c.indexOf(number),1)
}
}for(d=0;
d<ig.game.numberStraight;
d++)switch(ig.game.straight[d][0]){
case 1:1==ig.game.straight[d][1]?ig.game.spawnEntity(EntityBumper1,this.pos.x+127.875,this.pos.y+207.125):ig.game.spawnEntity(EntityBumper2,this.pos.x+127.875,this.pos.y+207.125);
break;
case 2:1==ig.game.straight[d][1]?
ig.game.spawnEntity(EntityBumper1,this.pos.x+202.625,this.pos.y+207.125):ig.game.spawnEntity(EntityBumper2,this.pos.x+202.625,this.pos.y+207.125);
break;
case 3:1==ig.game.straight[d][1]?ig.game.spawnEntity(EntityBumper1,this.pos.x+277.375,this.pos.y+207.125):ig.game.spawnEntity(EntityBumper2,this.pos.x+277.375,this.pos.y+207.125);
break;
case 4:1==ig.game.straight[d][1]?ig.game.spawnEntity(EntityBumper1,this.pos.x+352.125,this.pos.y+207.125):ig.game.spawnEntity(EntityBumper2,this.pos.x+352.125,this.pos.y+
207.125);
break;
case 5:1==ig.game.straight[d][1]?ig.game.spawnEntity(EntityBumper1,this.pos.x+127.875,this.pos.y+282.375):ig.game.spawnEntity(EntityBumper2,this.pos.x+127.875,this.pos.y+282.375);
break;
case 6:1==ig.game.straight[d][1]?ig.game.spawnEntity(EntityBumper1,this.pos.x+202.625,this.pos.y+282.375):ig.game.spawnEntity(EntityBumper2,this.pos.x+202.625,this.pos.y+282.375);
break;
case 7:1==ig.game.straight[d][1]?ig.game.spawnEntity(EntityBumper1,this.pos.x+277.375,this.pos.y+282.375):ig.game.spawnEntity(EntityBumper2,
this.pos.x+277.375,this.pos.y+282.375);
break;
case 8:1==ig.game.straight[d][1]?ig.game.spawnEntity(EntityBumper1,this.pos.x+352.125,this.pos.y+282.375):ig.game.spawnEntity(EntityBumper2,this.pos.x+352.125,this.pos.y+282.375);
break;
case 9:1==ig.game.straight[d][1]?ig.game.spawnEntity(EntityBumper1,this.pos.x+127.875,this.pos.y+357.625):ig.game.spawnEntity(EntityBumper2,this.pos.x+127.875,this.pos.y+357.625);
break;
case 10:1==ig.game.straight[d][1]?ig.game.spawnEntity(EntityBumper1,this.pos.x+202.625,
this.pos.y+357.625):ig.game.spawnEntity(EntityBumper2,this.pos.x+202.625,this.pos.y+357.625);
break;
case 11:1==ig.game.straight[d][1]?ig.game.spawnEntity(EntityBumper1,this.pos.x+277.375,this.pos.y+357.625):ig.game.spawnEntity(EntityBumper2,this.pos.x+277.375,this.pos.y+357.625);
break;
case 12:1==ig.game.straight[d][1]?ig.game.spawnEntity(EntityBumper1,this.pos.x+352.125,this.pos.y+357.625):ig.game.spawnEntity(EntityBumper2,this.pos.x+352.125,this.pos.y+357.625);
break;
case 13:1==ig.game.straight[d][1]?
ig.game.spawnEntity(EntityBumper1,this.pos.x+127.875,this.pos.y+432.875):ig.game.spawnEntity(EntityBumper2,this.pos.x+127.875,this.pos.y+432.875);
break;
case 14:1==ig.game.straight[d][1]?ig.game.spawnEntity(EntityBumper1,this.pos.x+202.625,this.pos.y+432.875):ig.game.spawnEntity(EntityBumper2,this.pos.x+202.625,this.pos.y+432.875);
break;
case 15:1==ig.game.straight[d][1]?ig.game.spawnEntity(EntityBumper1,this.pos.x+277.375,this.pos.y+432.875):ig.game.spawnEntity(EntityBumper2,this.pos.x+277.375,this.pos.y+
432.875);
break;
case 16:1==ig.game.straight[d][1]?ig.game.spawnEntity(EntityBumper1,this.pos.x+352.125,this.pos.y+432.875):ig.game.spawnEntity(EntityBumper2,this.pos.x+352.125,this.pos.y+432.875)
}for(d=0;
d<ig.game.numberCurve;
d++)switch(ig.game.curve[d][0]){
case 1:1==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve1,this.pos.x+127.875,this.pos.y+207.125):2==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve2,this.pos.x+127.875,this.pos.y+207.125):3==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve3,
this.pos.x+127.875,this.pos.y+207.125):4==ig.game.curve[d][1]&&ig.game.spawnEntity(EntityBumperCurve4,this.pos.x+127.875,this.pos.y+207.125);
break;
case 2:1==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve1,this.pos.x+202.625,this.pos.y+207.125):2==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve2,this.pos.x+202.625,this.pos.y+207.125):3==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve3,this.pos.x+202.625,this.pos.y+207.125):4==ig.game.curve[d][1]&&ig.game.spawnEntity(EntityBumperCurve4,
this.pos.x+202.625,this.pos.y+207.125);
break;
case 3:1==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve1,this.pos.x+277.375,this.pos.y+207.125):2==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve2,this.pos.x+277.375,this.pos.y+207.125):3==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve3,this.pos.x+277.375,this.pos.y+207.125):4==ig.game.curve[d][1]&&ig.game.spawnEntity(EntityBumperCurve4,this.pos.x+277.375,this.pos.y+207.125);
break;
case 4:1==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve1,
this.pos.x+352.125,this.pos.y+207.125):2==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve2,this.pos.x+352.125,this.pos.y+207.125):3==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve3,this.pos.x+352.125,this.pos.y+207.125):4==ig.game.curve[d][1]&&ig.game.spawnEntity(EntityBumperCurve4,this.pos.x+352.125,this.pos.y+207.125);
break;
case 5:1==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve1,this.pos.x+127.875,this.pos.y+282.375):2==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve2,
this.pos.x+127.875,this.pos.y+282.375):3==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve3,this.pos.x+127.875,this.pos.y+282.375):4==ig.game.curve[d][1]&&ig.game.spawnEntity(EntityBumperCurve4,this.pos.x+127.875,this.pos.y+282.375);
break;
case 6:1==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve1,this.pos.x+202.625,this.pos.y+282.375):2==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve2,this.pos.x+202.625,this.pos.y+282.375):3==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve3,
this.pos.x+202.625,this.pos.y+282.375):4==ig.game.curve[d][1]&&ig.game.spawnEntity(EntityBumperCurve4,this.pos.x+202.625,this.pos.y+282.375);
break;
case 7:1==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve1,this.pos.x+277.375,this.pos.y+282.375):2==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve2,this.pos.x+277.375,this.pos.y+282.375):3==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve3,this.pos.x+277.375,this.pos.y+282.375):4==ig.game.curve[d][1]&&ig.game.spawnEntity(EntityBumperCurve4,
this.pos.x+277.375,this.pos.y+282.375);
break;
case 8:1==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve1,this.pos.x+352.125,this.pos.y+282.375):2==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve2,this.pos.x+352.125,this.pos.y+282.375):3==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve3,this.pos.x+352.125,this.pos.y+282.375):4==ig.game.curve[d][1]&&ig.game.spawnEntity(EntityBumperCurve4,this.pos.x+352.125,this.pos.y+282.375);
break;
case 9:1==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve1,
this.pos.x+127.875,this.pos.y+357.625):2==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve2,this.pos.x+127.875,this.pos.y+357.625):3==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve3,this.pos.x+127.875,this.pos.y+357.625):4==ig.game.curve[d][1]&&ig.game.spawnEntity(EntityBumperCurve4,this.pos.x+127.875,this.pos.y+357.625);
break;
case 10:1==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve1,this.pos.x+202.625,this.pos.y+357.625):2==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve2,
this.pos.x+202.625,this.pos.y+357.625):3==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve3,this.pos.x+202.625,this.pos.y+357.625):4==ig.game.curve[d][1]&&ig.game.spawnEntity(EntityBumperCurve4,this.pos.x+202.625,this.pos.y+357.625);
break;
case 11:1==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve1,this.pos.x+277.375,this.pos.y+357.625):2==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve2,this.pos.x+277.375,this.pos.y+357.625):3==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve3,
this.pos.x+277.375,this.pos.y+357.625):4==ig.game.curve[d][1]&&ig.game.spawnEntity(EntityBumperCurve4,this.pos.x+277.375,this.pos.y+357.625);
break;
case 12:1==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve1,this.pos.x+352.125,this.pos.y+357.625):2==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve2,this.pos.x+352.125,this.pos.y+357.625):3==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve3,this.pos.x+352.125,this.pos.y+357.625):4==ig.game.curve[d][1]&&ig.game.spawnEntity(EntityBumperCurve4,
this.pos.x+352.125,this.pos.y+357.625);
break;
case 13:1==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve1,this.pos.x+127.875,this.pos.y+432.875):2==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve2,this.pos.x+127.875,this.pos.y+432.875):3==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve3,this.pos.x+127.875,this.pos.y+432.875):4==ig.game.curve[d][1]&&ig.game.spawnEntity(EntityBumperCurve4,this.pos.x+127.875,this.pos.y+432.875);
break;
case 14:1==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve1,
this.pos.x+202.625,this.pos.y+432.875):2==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve2,this.pos.x+202.625,this.pos.y+432.875):3==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve3,this.pos.x+202.625,this.pos.y+432.875):4==ig.game.curve[d][1]&&ig.game.spawnEntity(EntityBumperCurve4,this.pos.x+202.625,this.pos.y+432.875);
break;
case 15:1==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve1,this.pos.x+277.375,this.pos.y+432.875):2==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve2,
this.pos.x+277.375,this.pos.y+432.875):3==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve3,this.pos.x+277.375,this.pos.y+432.875):4==ig.game.curve[d][1]&&ig.game.spawnEntity(EntityBumperCurve4,this.pos.x+277.375,this.pos.y+432.875);
break;
case 16:1==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve1,this.pos.x+352.125,this.pos.y+432.875):2==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve2,this.pos.x+352.125,this.pos.y+432.875):3==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve3,
this.pos.x+352.125,this.pos.y+432.875):4==ig.game.curve[d][1]&&ig.game.spawnEntity(EntityBumperCurve4,this.pos.x+352.125,this.pos.y+432.875)
}
},spawnBumper5:function(b){
if(0==ig.game.straight.length){
this.set=this.getRandomInt(1,2);
switch(b){
case 1:if(1==this.set){
ig.game.numberStraight=1;
ig.game.numberCurve=0;
ig.game.straight=[[11,2],[14,1],[9,2],[7,1]];
ig.game.curve=[];
break
}else if(2==this.set){
ig.game.numberStraight=4;
ig.game.numberCurve=0;
ig.game.straight=[[16,2],[19,1],[9,2],[7,1]];
ig.game.curve=
[];
break
}case 2:if(1==this.set){
ig.game.numberStraight=3;
ig.game.numberCurve=0;
ig.game.straight=[[17,2],[19,1],[9,1]];
ig.game.curve=[];
break
}else if(2==this.set){
ig.game.numberStraight=4;
ig.game.numberCurve=0;
ig.game.straight=[[12,2],[14,2],[24,1],[21,2]];
ig.game.curve=[];
break
}case 3:if(1==this.set){
ig.game.numberStraight=5;
ig.game.numberCurve=1;
ig.game.straight=[[18,2],[17,1],[22,2],[25,1],[5,2]];
ig.game.curve=[[2,1]];
break
}else if(2==this.set){
ig.game.numberStraight=5;
ig.game.numberCurve=0;
ig.game.straight=
[[13,1],[11,2],[6,1],[9,2],[24,1]];
ig.game.curve=[];
break
}case 4:if(1==this.set){
ig.game.numberStraight=5;
ig.game.numberCurve=0;
ig.game.straight=[[19,2],[20,1],[10,2],[6,1],[21,2]];
ig.game.curve=[];
break
}else if(2==this.set){
ig.game.numberStraight=5;
ig.game.numberCurve=0;
ig.game.straight=[[24,1],[21,2],[6,1],[8,2],[18,2]];
ig.game.curve=[];
break
}case 5:if(1==this.set){
ig.game.numberStraight=2;
ig.game.numberCurve=1;
ig.game.straight=[[20,1],[17,2]];
ig.game.curve=[[12,1]];
break
}else if(2==this.set){
ig.game.numberStraight=
4;
ig.game.numberCurve=0;
ig.game.straight=[[15,1],[11,1],[21,2],[23,1]];
ig.game.curve=[];
break
}case 6:if(1==this.set){
ig.game.numberStraight=3;
ig.game.numberCurve=0;
ig.game.straight=[[4,2],[14,2],[15,1]];
ig.game.curve=[];
break
}else if(2==this.set){
ig.game.numberStraight=4;
ig.game.numberCurve=0;
ig.game.straight=[[3,2],[13,2],[15,2],[25,1]];
ig.game.curve=[];
break
}case 7:if(1==this.set){
ig.game.numberStraight=7;
ig.game.numberCurve=0;
ig.game.straight=[[1,1],[21,2],[25,1],[10,2],[7,1],[17,2],[19,1]];
ig.game.curve=
[];
break
}else if(2==this.set){
ig.game.numberStraight=5;
ig.game.numberCurve=0;
ig.game.straight=[[3,1],[8,2],[10,2],[20,1],[17,1]];
ig.game.curve=[];
break
}case 8:if(1==this.set){
ig.game.numberStraight=3;
ig.game.numberCurve=1;
ig.game.straight=[[8,2],[18,2],[20,1]];
ig.game.curve=[[10,2]];
break
}else if(2==this.set){
ig.game.numberStraight=4;
ig.game.numberCurve=1;
ig.game.straight=[[7,2],[17,2],[19,1],[4,2]];
ig.game.curve=[[2,1]];
break
}case 9:if(1==this.set){
ig.game.numberStraight=5;
ig.game.numberCurve=0;

ig.game.straight=[[7,1],[17,2],[19,1],[4,2],[1,1]];
ig.game.curve=[];
break
}else if(2==this.set){
ig.game.numberStraight=6;
ig.game.numberCurve=0;
ig.game.straight=[[6,1],[16,2],[19,1],[4,2],[2,1],[22,2]];
ig.game.curve=[];
break
}case 10:if(1==this.set){
ig.game.numberStraight=4;
ig.game.numberCurve=0;
ig.game.straight=[[13,1],[3,1],[5,2],[25,1]];
ig.game.curve=[];
break
}else if(2==this.set){
ig.game.numberStraight=5;
ig.game.numberCurve=0;
ig.game.straight=[[15,2],[25,1],[22,2],[2,1],[5,2]];
ig.game.curve=[];
break
}case 11:if(1==
this.set){
ig.game.numberStraight=3;
ig.game.numberCurve=1;
ig.game.straight=[[13,2],[3,1],[5,2]];
ig.game.curve=[[20,3]];
break
}else if(2==this.set){
ig.game.numberStraight=3;
ig.game.numberCurve=1;
ig.game.straight=[[11,1],[21,2],[23,1]];
ig.game.curve=[[3,1]];
break
}case 12:if(1==this.set){
ig.game.numberStraight=4;
ig.game.numberCurve=1;
ig.game.straight=[[17,1],[7,1],[9,2],[19,1]];
ig.game.curve=[[18,4]];
break
}else if(2==this.set){
ig.game.numberStraight=5;
ig.game.numberCurve=0;
ig.game.straight=[[19,1],[9,
2],[7,1],[22,2],[24,1]];
ig.game.curve=[];
break
}case 13:if(1==this.set){
ig.game.numberStraight=3;
ig.game.numberCurve=0;
ig.game.straight=[[17,2],[7,1],[10,1]];
ig.game.curve=[];
break
}else if(2==this.set){
ig.game.numberStraight=5;
ig.game.numberCurve=0;
ig.game.straight=[[18,2],[8,1],[10,1],[5,2],[1,1]];
ig.game.curve=[];
break
}case 14:if(1==this.set){
ig.game.numberStraight=4;
ig.game.numberCurve=1;
ig.game.straight=[[23,1],[8,2],[7,1],[17,2]];
ig.game.curve=[[20,3]];
break
}else if(2==this.set){
ig.game.numberStraight=
6;
ig.game.numberCurve=0;
ig.game.straight=[[24,1],[9,1],[10,1],[5,2],[2,1],[17,1]];
ig.game.curve=[];
break
}case 15:if(1==this.set){
ig.game.numberStraight=7;
ig.game.numberCurve=0;
ig.game.straight=[[22,2],[2,1],[5,2],[20,1],[17,2],[7,1],[9,2]];
ig.game.curve=[];
break
}else if(2==this.set){
ig.game.numberStraight=3;
ig.game.numberCurve=1;
ig.game.straight=[[23,2],[13,2],[11,2]];
ig.game.curve=[[6,1]];
break
}case 16:if(1==this.set){
ig.game.numberStraight=3;
ig.game.numberCurve=1;
ig.game.straight=[[6,1],[9,2],[14,
1]];
ig.game.curve=[[12,1]];
break
}else if(2==this.set){
ig.game.numberStraight=5;
ig.game.numberCurve=0;
ig.game.straight=[[1,1],[4,2],[19,1],[17,2],[7,1]];
ig.game.curve=[];
break
}case 17:if(1==this.set){
ig.game.numberStraight=4;
ig.game.numberCurve=0;
ig.game.straight=[[12,1],[14,2],[24,1],[21,2]];
ig.game.curve=[];
break
}else if(2==this.set){
ig.game.numberStraight=4;
ig.game.numberCurve=0;
ig.game.straight=[[7,2],[6,2],[1,1],[4,2]];
ig.game.curve=[];
break
}case 18:if(1==this.set){
ig.game.numberStraight=4;
ig.game.numberCurve=
0;
ig.game.straight=[[3,1],[5,2],[20,1],[16,2]];
ig.game.curve=[];
break
}else if(2==this.set){
ig.game.numberStraight=4;
ig.game.numberCurve=1;
ig.game.straight=[[8,2],[6,1],[16,2],[20,1]];
ig.game.curve=[[15,1]];
break
}case 19:if(1==this.set){
ig.game.numberStraight=5;
ig.game.numberCurve=0;
ig.game.straight=[[14,2],[12,1],[2,1],[5,2],[20,2]];
ig.game.curve=[];
break
}else if(2==this.set){
ig.game.numberStraight=3;
ig.game.numberCurve=0;
ig.game.straight=[[4,2],[2,1],[17,2]];
ig.game.curve=[];
break
}case 20:1==this.set?
(ig.game.numberStraight=7,ig.game.numberCurve=0,ig.game.straight=[[5,2],[1,1],[16,2],[19,1],[9,2],[7,1],[12,2]],ig.game.curve=[]):2==this.set&&(ig.game.numberStraight=4,ig.game.numberCurve=1,ig.game.straight=[[15,2],[12,1],[17,2],[16,2]],ig.game.curve=[[11,2]])
}for(;
!this.feasible5(b);
){
ig.game.numberStraight=this.getRandomInt(1,5);
ig.game.numberCurve=this.getRandomInt(1,5);
var c=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25];
ig.game.straight=[];
ig.game.curve=[];
for(var d=0;
d<
ig.game.numberStraight;
d++)number=c[Math.floor(Math.random()*c.length)],ig.game.straight.push([number,this.getRandomInt(1,2)]),c.splice(c.indexOf(number),1);
for(d=0;
d<ig.game.numberCurve;
d++)number=c[Math.floor(Math.random()*c.length)],ig.game.curve.push([number,this.getRandomInt(1,4)]),c.splice(c.indexOf(number),1)
}
}for(d=0;
d<ig.game.numberStraight;
d++)switch(ig.game.straight[d][0]){
case 1:1==ig.game.straight[d][1]?ig.game.spawnEntity(EntityBumper1,this.pos.x+90.4,this.pos.y+170):ig.game.spawnEntity(EntityBumper2,
this.pos.x+90.4,this.pos.y+170);
break;
case 2:1==ig.game.straight[d][1]?ig.game.spawnEntity(EntityBumper1,this.pos.x+165.2,this.pos.y+170):ig.game.spawnEntity(EntityBumper2,this.pos.x+165.2,this.pos.y+170);
break;
case 3:1==ig.game.straight[d][1]?ig.game.spawnEntity(EntityBumper1,this.pos.x+240,this.pos.y+170):ig.game.spawnEntity(EntityBumper2,this.pos.x+240,this.pos.y+170);
break;
case 4:1==ig.game.straight[d][1]?ig.game.spawnEntity(EntityBumper1,this.pos.x+314.8,this.pos.y+170):ig.game.spawnEntity(EntityBumper2,
this.pos.x+314.8,this.pos.y+170);
break;
case 5:1==ig.game.straight[d][1]?ig.game.spawnEntity(EntityBumper1,this.pos.x+389.6,this.pos.y+170):ig.game.spawnEntity(EntityBumper2,this.pos.x+389.6,this.pos.y+170);
break;
case 6:1==ig.game.straight[d][1]?ig.game.spawnEntity(EntityBumper1,this.pos.x+90.4,this.pos.y+245):ig.game.spawnEntity(EntityBumper2,this.pos.x+90.4,this.pos.y+245);
break;
case 7:1==ig.game.straight[d][1]?ig.game.spawnEntity(EntityBumper1,this.pos.x+165.2,this.pos.y+245):ig.game.spawnEntity(EntityBumper2,
this.pos.x+165.2,this.pos.y+245);
break;
case 8:1==ig.game.straight[d][1]?ig.game.spawnEntity(EntityBumper1,this.pos.x+240,this.pos.y+245):ig.game.spawnEntity(EntityBumper2,this.pos.x+240,this.pos.y+245);
break;
case 9:1==ig.game.straight[d][1]?ig.game.spawnEntity(EntityBumper1,this.pos.x+314.8,this.pos.y+245):ig.game.spawnEntity(EntityBumper2,this.pos.x+314.8,this.pos.y+245);
break;
case 10:1==ig.game.straight[d][1]?ig.game.spawnEntity(EntityBumper1,this.pos.x+389.6,this.pos.y+245):ig.game.spawnEntity(EntityBumper2,
this.pos.x+389.6,this.pos.y+245);
break;
case 11:1==ig.game.straight[d][1]?ig.game.spawnEntity(EntityBumper1,this.pos.x+90.4,this.pos.y+320):ig.game.spawnEntity(EntityBumper2,this.pos.x+90.4,this.pos.y+320);
break;
case 12:1==ig.game.straight[d][1]?ig.game.spawnEntity(EntityBumper1,this.pos.x+165.2,this.pos.y+320):ig.game.spawnEntity(EntityBumper2,this.pos.x+165.2,this.pos.y+320);
break;
case 13:1==ig.game.straight[d][1]?ig.game.spawnEntity(EntityBumper1,this.pos.x+240,this.pos.y+320):ig.game.spawnEntity(EntityBumper2,
this.pos.x+240,this.pos.y+320);
break;
case 14:1==ig.game.straight[d][1]?ig.game.spawnEntity(EntityBumper1,this.pos.x+314.8,this.pos.y+320):ig.game.spawnEntity(EntityBumper2,this.pos.x+314.8,this.pos.y+320);
break;
case 15:1==ig.game.straight[d][1]?ig.game.spawnEntity(EntityBumper1,this.pos.x+389.6,this.pos.y+320):ig.game.spawnEntity(EntityBumper2,this.pos.x+389.6,this.pos.y+320);
break;
case 16:1==ig.game.straight[d][1]?ig.game.spawnEntity(EntityBumper1,this.pos.x+90.4,this.pos.y+395):ig.game.spawnEntity(EntityBumper2,
this.pos.x+90.4,this.pos.y+395);
break;
case 17:1==ig.game.straight[d][1]?ig.game.spawnEntity(EntityBumper1,this.pos.x+165.2,this.pos.y+395):ig.game.spawnEntity(EntityBumper2,this.pos.x+165.2,this.pos.y+395);
break;
case 18:1==ig.game.straight[d][1]?ig.game.spawnEntity(EntityBumper1,this.pos.x+240,this.pos.y+395):ig.game.spawnEntity(EntityBumper2,this.pos.x+240,this.pos.y+395);
break;
case 19:1==ig.game.straight[d][1]?ig.game.spawnEntity(EntityBumper1,this.pos.x+314.8,this.pos.y+395):ig.game.spawnEntity(EntityBumper2,
this.pos.x+314.8,this.pos.y+395);
break;
case 20:1==ig.game.straight[d][1]?ig.game.spawnEntity(EntityBumper1,this.pos.x+389.6,this.pos.y+395):ig.game.spawnEntity(EntityBumper2,this.pos.x+389.6,this.pos.y+395);
break;
case 21:1==ig.game.straight[d][1]?ig.game.spawnEntity(EntityBumper1,this.pos.x+90.4,this.pos.y+470):ig.game.spawnEntity(EntityBumper2,this.pos.x+90.4,this.pos.y+470);
break;
case 22:1==ig.game.straight[d][1]?ig.game.spawnEntity(EntityBumper1,this.pos.x+165.2,this.pos.y+470):ig.game.spawnEntity(EntityBumper2,
this.pos.x+165.2,this.pos.y+470);
break;
case 23:1==ig.game.straight[d][1]?ig.game.spawnEntity(EntityBumper1,this.pos.x+240,this.pos.y+470):ig.game.spawnEntity(EntityBumper2,this.pos.x+240,this.pos.y+470);
break;
case 24:1==ig.game.straight[d][1]?ig.game.spawnEntity(EntityBumper1,this.pos.x+314.8,this.pos.y+470):ig.game.spawnEntity(EntityBumper2,this.pos.x+314.8,this.pos.y+470);
break;
case 25:1==ig.game.straight[d][1]?ig.game.spawnEntity(EntityBumper1,this.pos.x+389.6,this.pos.y+470):ig.game.spawnEntity(EntityBumper2,
this.pos.x+389.6,this.pos.y+470)
}for(d=0;
d<ig.game.numberCurve;
d++)switch(ig.game.curve[d][0]){
case 1:1==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve1,this.pos.x+90.4,this.pos.y+170):2==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve2,this.pos.x+90.4,this.pos.y+170):3==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve3,this.pos.x+90.4,this.pos.y+170):4==ig.game.curve[d][1]&&ig.game.spawnEntity(EntityBumperCurve4,this.pos.x+90.4,this.pos.y+170);
break;
case 2:1==ig.game.curve[d][1]?
ig.game.spawnEntity(EntityBumperCurve1,this.pos.x+165.2,this.pos.y+170):2==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve2,this.pos.x+165.2,this.pos.y+170):3==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve3,this.pos.x+165.2,this.pos.y+170):4==ig.game.curve[d][1]&&ig.game.spawnEntity(EntityBumperCurve4,this.pos.x+165.2,this.pos.y+170);
break;
case 3:1==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve1,this.pos.x+240,this.pos.y+170):2==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve2,
this.pos.x+240,this.pos.y+170):3==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve3,this.pos.x+240,this.pos.y+170):4==ig.game.curve[d][1]&&ig.game.spawnEntity(EntityBumperCurve4,this.pos.x+240,this.pos.y+170);
break;
case 4:1==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve1,this.pos.x+314.8,this.pos.y+170):2==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve2,this.pos.x+314.8,this.pos.y+170):3==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve3,this.pos.x+314.8,this.pos.y+
170):4==ig.game.curve[d][1]&&ig.game.spawnEntity(EntityBumperCurve4,this.pos.x+314.8,this.pos.y+170);
break;
case 5:1==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve1,this.pos.x+389.6,this.pos.y+170):2==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve2,this.pos.x+389.6,this.pos.y+170):3==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve3,this.pos.x+389.6,this.pos.y+170):4==ig.game.curve[d][1]&&ig.game.spawnEntity(EntityBumperCurve4,this.pos.x+389.6,this.pos.y+170);
break;

case 6:1==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve1,this.pos.x+90.4,this.pos.y+245):2==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve2,this.pos.x+90.4,this.pos.y+245):3==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve3,this.pos.x+90.4,this.pos.y+245):4==ig.game.curve[d][1]&&ig.game.spawnEntity(EntityBumperCurve4,this.pos.x+90.4,this.pos.y+245);
break;
case 7:1==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve1,this.pos.x+165.2,this.pos.y+245):2==ig.game.curve[d][1]?
ig.game.spawnEntity(EntityBumperCurve2,this.pos.x+165.2,this.pos.y+245):3==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve3,this.pos.x+165.2,this.pos.y+245):4==ig.game.curve[d][1]&&ig.game.spawnEntity(EntityBumperCurve4,this.pos.x+165.2,this.pos.y+245);
break;
case 8:1==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve1,this.pos.x+240,this.pos.y+245):2==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve2,this.pos.x+240,this.pos.y+245):3==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve3,
this.pos.x+240,this.pos.y+245):4==ig.game.curve[d][1]&&ig.game.spawnEntity(EntityBumperCurve4,this.pos.x+240,this.pos.y+245);
break;
case 9:1==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve1,this.pos.x+314.8,this.pos.y+245):2==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve2,this.pos.x+314.8,this.pos.y+245):3==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve3,this.pos.x+314.8,this.pos.y+245):4==ig.game.curve[d][1]&&ig.game.spawnEntity(EntityBumperCurve4,this.pos.x+314.8,
this.pos.y+245);
break;
case 10:1==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve1,this.pos.x+389.6,this.pos.y+245):2==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve2,this.pos.x+389.6,this.pos.y+245):3==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve3,this.pos.x+389.6,this.pos.y+245):4==ig.game.curve[d][1]&&ig.game.spawnEntity(EntityBumperCurve4,this.pos.x+389.6,this.pos.y+245);
break;
case 11:1==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve1,this.pos.x+90.4,
this.pos.y+320):2==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve2,this.pos.x+90.4,this.pos.y+320):3==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve3,this.pos.x+90.4,this.pos.y+320):4==ig.game.curve[d][1]&&ig.game.spawnEntity(EntityBumperCurve4,this.pos.x+90.4,this.pos.y+320);
break;
case 12:1==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve1,this.pos.x+165.2,this.pos.y+320):2==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve2,this.pos.x+165.2,this.pos.y+320):
3==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve3,this.pos.x+165.2,this.pos.y+320):4==ig.game.curve[d][1]&&ig.game.spawnEntity(EntityBumperCurve4,this.pos.x+165.2,this.pos.y+320);
break;
case 13:1==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve1,this.pos.x+240,this.pos.y+320):2==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve2,this.pos.x+240,this.pos.y+320):3==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve3,this.pos.x+240,this.pos.y+320):4==ig.game.curve[d][1]&&
ig.game.spawnEntity(EntityBumperCurve4,this.pos.x+240,this.pos.y+320);
break;
case 14:1==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve1,this.pos.x+314.8,this.pos.y+320):2==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve2,this.pos.x+314.8,this.pos.y+320):3==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve3,this.pos.x+314.8,this.pos.y+320):4==ig.game.curve[d][1]&&ig.game.spawnEntity(EntityBumperCurve4,this.pos.x+314.8,this.pos.y+320);
break;
case 15:1==ig.game.curve[d][1]?
ig.game.spawnEntity(EntityBumperCurve1,this.pos.x+389.6,this.pos.y+320):2==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve2,this.pos.x+389.6,this.pos.y+320):3==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve3,this.pos.x+389.6,this.pos.y+320):4==ig.game.curve[d][1]&&ig.game.spawnEntity(EntityBumperCurve4,this.pos.x+389.6,this.pos.y+320);
break;
case 16:1==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve1,this.pos.x+90.4,this.pos.y+395):2==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve2,
this.pos.x+90.4,this.pos.y+395):3==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve3,this.pos.x+90.4,this.pos.y+395):4==ig.game.curve[d][1]&&ig.game.spawnEntity(EntityBumperCurve4,this.pos.x+90.4,this.pos.y+395);
break;
case 17:1==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve1,this.pos.x+165.2,this.pos.y+395):2==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve2,this.pos.x+165.2,this.pos.y+395):3==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve3,this.pos.x+165.2,
this.pos.y+395):4==ig.game.curve[d][1]&&ig.game.spawnEntity(EntityBumperCurve4,this.pos.x+165.2,this.pos.y+395);
break;
case 18:1==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve1,this.pos.x+240,this.pos.y+395):2==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve2,this.pos.x+240,this.pos.y+395):3==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve3,this.pos.x+240,this.pos.y+395):4==ig.game.curve[d][1]&&ig.game.spawnEntity(EntityBumperCurve4,this.pos.x+240,this.pos.y+395);
break;

case 19:1==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve1,this.pos.x+314.8,this.pos.y+395):2==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve2,this.pos.x+314.8,this.pos.y+395):3==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve3,this.pos.x+314.8,this.pos.y+395):4==ig.game.curve[d][1]&&ig.game.spawnEntity(EntityBumperCurve4,this.pos.x+314.8,this.pos.y+395);
break;
case 20:1==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve1,this.pos.x+389.6,this.pos.y+395):2==
ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve2,this.pos.x+389.6,this.pos.y+395):3==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve3,this.pos.x+389.6,this.pos.y+395):4==ig.game.curve[d][1]&&ig.game.spawnEntity(EntityBumperCurve4,this.pos.x+389.6,this.pos.y+395);
break;
case 21:1==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve1,this.pos.x+90.4,this.pos.y+470):2==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve2,this.pos.x+90.4,this.pos.y+470):3==ig.game.curve[d][1]?
ig.game.spawnEntity(EntityBumperCurve3,this.pos.x+90.4,this.pos.y+470):4==ig.game.curve[d][1]&&ig.game.spawnEntity(EntityBumperCurve4,this.pos.x+90.4,this.pos.y+470);
break;
case 22:1==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve1,this.pos.x+165.2,this.pos.y+470):2==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve2,this.pos.x+165.2,this.pos.y+470):3==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve3,this.pos.x+165.2,this.pos.y+470):4==ig.game.curve[d][1]&&ig.game.spawnEntity(EntityBumperCurve4,
this.pos.x+165.2,this.pos.y+470);
break;
case 23:1==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve1,this.pos.x+240,this.pos.y+470):2==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve2,this.pos.x+240,this.pos.y+470):3==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve3,this.pos.x+240,this.pos.y+470):4==ig.game.curve[d][1]&&ig.game.spawnEntity(EntityBumperCurve4,this.pos.x+240,this.pos.y+470);
break;
case 24:1==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve1,this.pos.x+
314.8,this.pos.y+470):2==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve2,this.pos.x+314.8,this.pos.y+470):3==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve3,this.pos.x+314.8,this.pos.y+470):4==ig.game.curve[d][1]&&ig.game.spawnEntity(EntityBumperCurve4,this.pos.x+314.8,this.pos.y+470);
break;
case 25:1==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve1,this.pos.x+389.6,this.pos.y+470):2==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve2,this.pos.x+389.6,this.pos.y+
470):3==ig.game.curve[d][1]?ig.game.spawnEntity(EntityBumperCurve3,this.pos.x+389.6,this.pos.y+470):4==ig.game.curve[d][1]&&ig.game.spawnEntity(EntityBumperCurve4,this.pos.x+389.6,this.pos.y+470)
}
},getRandomInt:function(b,c){
return Math.floor(Math.random()*(c-b+1))+b
},feasible:function(b,c,d,j,e){
var m,p,v,g,l,s,n,q,t;
ig.game.trailArray=[];
switch(e){
case 1:m=1;
p=-1;
q=0;
t=1;
break;
case 2:m=3;
p=-1;
q=0;
t=1;
break;
case 3:m=5;
p=-1;
q=0;
t=1;
break;
case 4:m=-1;
q=p=1;
t=0;
break;
case 5:m=7;
p=1;
q=-1;
t=0;
break;
case 6:m=
-1;
p=3;
q=1;
t=0;
break;
case 7:m=7;
p=3;
q=-1;
t=0;
break;
case 8:m=-1;
p=5;
q=1;
t=0;
break;
case 9:m=7;
p=5;
q=-1;
t=0;
break;
case 10:m=1;
p=7;
q=0;
t=-1;
break;
case 11:m=3;
p=7;
q=0;
t=-1;
break;
case 12:m=5,p=7,q=0,t=-1
}e=m;
v=p;
switch(b){
case 1:l=g=1;
break;
case 2:g=3;
l=1;
break;
case 3:g=5;
l=1;
break;
case 4:g=1;
l=3;
break;
case 5:l=g=3;
break;
case 6:g=5;
l=3;
break;
case 7:g=1;
l=5;
break;
case 8:g=3;
l=5;
break;
case 9:l=g=5
}switch(d){
case 1:n=s=1;
break;
case 2:s=3;
n=1;
break;
case 3:s=5;
n=1;
break;
case 4:s=1;
n=3;
break;
case 5:n=s=3;
break;

case 6:s=5;
n=3;
break;
case 7:s=1;
n=5;
break;
case 8:s=3;
n=5;
break;
case 9:n=s=5;
break
}do{
ig.game.trailArray.push([m,p]);
if(m==g&&p==l){
if(1==c)1==q&&-1==t||-1==q&&1==t||(0==q&&1==t?(q=-1,t=0):1==q&&1==t?t=q=-1:1==q&&0==t?(q=0,t=-1):-1==q&&0==t?(q=0,t=1):-1==q&&-1==t?t=q=1:0==q&&-1==t&&(q=1,t=0)),ig.game.trailArray[ig.game.trailArray.length-1].push("bounce");
else if(2==c&&!(1==q&&1==t||-1==q&&-1==t))0==q&&1==t?(q=1,t=0):-1==q&&1==t?(q=1,t=-1):-1==q&&0==t?(q=0,t=-1):1==q&&0==t?(q=0,t=1):1==q&&-1==t?(q=
-1,t=1):0==q&&-1==t&&(q=-1,t=0);
ig.game.trailArray[ig.game.trailArray.length-1].push("bounce")
}if(m==s&&p==n)if(1==j){
if(1==q&&1==t||0==q&&1==t||-1==q&&1==t||1==q&&0==t||1==q&&-1==t)return!1;
-1==q&&0==t?t=q=1:-1==q&&-1==t?t=q=1:0==q&&-1==t&&(t=q=1);
ig.game.trailArray[ig.game.trailArray.length-1].push("bounce")
}else if(2==j){
if(1==q&&1==t||0==q&&1==t||-1==q&&1==t||-1==q&&0==t||-1==q&&-1==t)return!1;
1==q&&0==t?(q=-1,t=1):1==q&&-1==t?(q=-1,t=1):0==q&&-1==t&&(q=-1,t=1);
ig.game.trailArray[ig.game.trailArray.length-
1].push("bounce")
}else if(3==j){
if(-1==q&&1==t||-1==q&&0==t||-1==q&&-1==t||0==q&&-1==t||1==q&&-1==t)return!1;
1==q&&0==t?t=q=-1:1==q&&1==t?t=q=-1:0==q&&1==t&&(t=q=-1);
ig.game.trailArray[ig.game.trailArray.length-1].push("bounce")
}else if(4==j){
if(1==q&&1==t||1==q&&0==t||1==q&&-1==t||0==q&&-1==t||-1==q&&-1==t)return!1;
0==q&&1==t?(q=1,t=-1):-1==q&&1==t?(q=1,t=-1):-1==q&&0==t&&(q=1,t=-1);
ig.game.trailArray[ig.game.trailArray.length-1].push("bounce")
}m+=q;
p+=t
}while(-1<=m&&7>=m&&-1<=p&&7>=p&&(1!=m||-1!=
p)&&(3!=m||-1!=p)&&(5!=m||-1!=p)&&(-1!=m||1!=p)&&(-1!=m||3!=p)&&(-1!=m||5!=p)&&(7!=m||1!=p)&&(7!=m||3!=p)&&(7!=m||5!=p)&&(1!=m||7!=p)&&(3!=m||7!=p)&&(5!=m||7!=p));
if(-1<=m&&7>=m&&-1<=p&&7>=p)return ig.game.trailArray.push([m,p]),ig.game.trailArray[ig.game.trailArray.length-1][0]==e&&ig.game.trailArray[ig.game.trailArray.length-1][1]==v?!1:!0;
ig.game.trailArray=[];
return!1
},feasible2:function(b,c,d){
var j,e,m,p,v,g,l;
ig.game.trailArray=[];
switch(d){
case 1:j=1;
e=-1;
g=0;
l=1;
break;
case 2:j=3;
e=-1;
g=0;

l=1;
break;
case 3:j=-1;
g=e=1;
l=0;
break;
case 4:j=5;
e=1;
g=-1;
l=0;
break;
case 5:j=-1;
e=3;
g=1;
l=0;
break;
case 6:j=5;
e=3;
g=-1;
l=0;
break;
case 7:j=1;
e=5;
g=0;
l=-1;
break;
case 8:j=3,e=5,g=0,l=-1
}d=j;
m=e;
switch(b){
case 1:v=p=1;
break;
case 2:p=3;
v=1;
break;
case 3:p=1;
v=3;
break;
case 4:v=p=3;
break
}do ig.game.trailArray.push([j,e]),j==p&&e==v&&(1==c?(1==g&&-1==l||-1==g&&1==l||(0==g&&1==l?(g=-1,l=0):1==g&&1==l?l=g=-1:1==g&&0==l?(g=0,l=-1):-1==g&&0==l?(g=0,l=1):-1==g&&-1==l?l=g=1:0==g&&-1==l&&(g=1,l=0)),ig.game.trailArray[ig.game.trailArray.length-
1].push("bounce")):2==c&&(1==g&&1==l||-1==g&&-1==l||(0==g&&1==l?(g=1,l=0):-1==g&&1==l?(g=1,l=-1):-1==g&&0==l?(g=0,l=-1):1==g&&0==l?(g=0,l=1):1==g&&-1==l?(g=-1,l=1):0==g&&-1==l&&(g=-1,l=0)),ig.game.trailArray[ig.game.trailArray.length-1].push("bounce"))),j+=g,e+=l;
while(-1<=j&&5>=j&&-1<=e&&5>=e&&(-1!=j||1!=e)&&(-1!=j||3!=e)&&(1!=j||-1!=e)&&(3!=j||-1!=e)&&(5!=j||1!=e)&&(5!=j||3!=e)&&(1!=j||5!=e)&&(3!=j||5!=e));
if(-1<=j&&5>=j&&-1<=e&&5>=e)return ig.game.trailArray.push([j,e]),ig.game.trailArray[ig.game.trailArray.length-
1][0]==d&&ig.game.trailArray[ig.game.trailArray.length-1][1]==m?!1:!0;
ig.game.trailArray=[];
return!1
},feasible4:function(b){
var c,d,j,e,m,p,v,g,l;
ig.game.trailArray=[];
switch(b){
case 1:c=1;
d=-1;
g=0;
l=1;
break;
case 2:c=3;
d=-1;
g=0;
l=1;
break;
case 3:c=5;
d=-1;
g=0;
l=1;
break;
case 4:c=7;
d=-1;
g=0;
l=1;
break;
case 5:c=-1;
g=d=1;
l=0;
break;
case 6:c=9;
d=1;
g=-1;
l=0;
break;
case 7:c=-1;
d=3;
g=1;
l=0;
break;
case 8:c=9;
d=3;
g=-1;
l=0;
break;
case 9:c=-1;
d=5;
g=1;
l=0;
break;
case 10:c=9;
d=5;
g=-1;
l=0;
break;
case 11:c=-1;
d=7;
g=1;
l=0;

break;
case 12:c=9;
d=7;
g=-1;
l=0;
break;
case 13:c=1;
d=9;
g=0;
l=-1;
break;
case 14:c=3;
d=9;
g=0;
l=-1;
break;
case 15:c=5;
d=9;
g=0;
l=-1;
break;
case 16:c=7,d=9,g=0,l=-1
}b=c;
j=d;
ig.game.straightPos=[];
ig.game.curvePos=[];
for(var s=0;
s<ig.game.numberStraight;
s++){
switch(ig.game.straight[s][0]){
case 1:m=e=1;
break;
case 2:e=3;
m=1;
break;
case 3:e=5;
m=1;
break;
case 4:e=7;
m=1;
break;
case 5:e=1;
m=3;
break;
case 6:m=e=3;
break;
case 7:e=5;
m=3;
break;
case 8:e=7;
m=3;
break;
case 9:e=1;
m=5;
break;
case 10:e=3;
m=5;
break;
case 11:m=e=5;
break;

case 12:e=7;
m=5;
break;
case 13:e=1;
m=7;
break;
case 14:e=3;
m=7;
break;
case 15:e=5;
m=7;
break;
case 16:m=e=7
}ig.game.straightPos.push([e,m])
}for(s=0;
s<ig.game.numberCurve;
s++){
switch(ig.game.curve[s][0]){
case 1:v=p=1;
break;
case 2:p=3;
v=1;
break;
case 3:p=5;
v=1;
break;
case 4:p=7;
v=1;
break;
case 5:p=1;
v=3;
break;
case 6:v=p=3;
break;
case 7:p=5;
v=3;
break;
case 8:p=7;
v=3;
break;
case 9:p=1;
v=5;
break;
case 10:p=3;
v=5;
break;
case 11:v=p=5;
break;
case 12:p=7;
v=5;
break;
case 13:p=1;
v=7;
break;
case 14:p=3;
v=7;
break;
case 15:p=5;

v=7;
break;
case 16:v=p=7
}ig.game.curvePos.push([p,v])
}do{
ig.game.trailArray.push([c,d]);
for(s=0;
s<ig.game.numberStraight;
s++)e=ig.game.straightPos[s][0],m=ig.game.straightPos[s][1],p=ig.game.straight[s][1],c==e&&d==m&&(1==p?(1==g&&-1==l||-1==g&&1==l||(0==g&&1==l?(g=-1,l=0):1==g&&1==l?l=g=-1:1==g&&0==l?(g=0,l=-1):-1==g&&0==l?(g=0,l=1):-1==g&&-1==l?l=g=1:0==g&&-1==l&&(g=1,l=0)),ig.game.trailArray[ig.game.trailArray.length-1].push("bounce")):2==p&&(1==g&&1==l||-1==g&&-1==l||(0==g&&1==l?(g=1,l=0):-1==
g&&1==l?(g=1,l=-1):-1==g&&0==l?(g=0,l=-1):1==g&&0==l?(g=0,l=1):1==g&&-1==l?(g=-1,l=1):0==g&&-1==l&&(g=-1,l=0)),ig.game.trailArray[ig.game.trailArray.length-1].push("bounce")));
for(s=0;
s<ig.game.numberCurve;
s++)if(p=ig.game.curvePos[s][0],v=ig.game.curvePos[s][1],e=ig.game.curve[s][1],c==p&&d==v)if(1==e){
if(1==g&&1==l||0==g&&1==l||-1==g&&1==l||1==g&&0==l||1==g&&-1==l)return!1;
-1==g&&0==l?l=g=1:-1==g&&-1==l?l=g=1:0==g&&-1==l&&(l=g=1);
ig.game.trailArray[ig.game.trailArray.length-1].push("bounce")
}else if(2==
e){
if(1==g&&1==l||0==g&&1==l||-1==g&&1==l||-1==g&&0==l||-1==g&&-1==l)return!1;
1==g&&0==l?(g=-1,l=1):1==g&&-1==l?(g=-1,l=1):0==g&&-1==l&&(g=-1,l=1);
ig.game.trailArray[ig.game.trailArray.length-1].push("bounce")
}else if(3==e){
if(-1==g&&1==l||-1==g&&0==l||-1==g&&-1==l||0==g&&-1==l||1==g&&-1==l)return!1;
1==g&&0==l?l=g=-1:1==g&&1==l?l=g=-1:0==g&&1==l&&(l=g=-1);
ig.game.trailArray[ig.game.trailArray.length-1].push("bounce")
}else if(4==e){
if(1==g&&1==l||1==g&&0==l||1==g&&-1==l||0==g&&-1==l||-1==g&&-1==l)return!1;

0==g&&1==l?(g=1,l=-1):-1==g&&1==l?(g=1,l=-1):-1==g&&0==l&&(g=1,l=-1);
ig.game.trailArray[ig.game.trailArray.length-1].push("bounce")
}c+=g;
d+=l
}while(-1<=c&&9>=c&&-1<=d&&9>=d&&(1!=c||-1!=d)&&(3!=c||-1!=d)&&(5!=c||-1!=d)&&(7!=c||-1!=d)&&(-1!=c||1!=d)&&(-1!=c||3!=d)&&(-1!=c||5!=d)&&(-1!=c||7!=d)&&(9!=c||1!=d)&&(9!=c||3!=d)&&(9!=c||5!=d)&&(9!=c||7!=d)&&(1!=c||9!=d)&&(3!=c||9!=d)&&(5!=c||9!=d)&&(7!=c||9!=d));
if(-1<=c&&9>=c&&-1<=d&&9>=d)return ig.game.trailArray.push([c,d]),ig.game.trailArray[ig.game.trailArray.length-
1][0]==b&&ig.game.trailArray[ig.game.trailArray.length-1][1]==j?!1:!0;
ig.game.trailArray=[];
return!1
},feasible5:function(b){
var c,d,j,e,m,p,v,g,l;
ig.game.trailArray=[];
switch(b){
case 1:c=1;
d=-1;
g=0;
l=1;
break;
case 2:c=3;
d=-1;
g=0;
l=1;
break;
case 3:c=5;
d=-1;
g=0;
l=1;
break;
case 4:c=7;
d=-1;
g=0;
l=1;
break;
case 5:c=9;
d=-1;
g=0;
l=1;
break;
case 6:c=-1;
g=d=1;
l=0;
break;
case 7:c=11;
d=1;
g=-1;
l=0;
break;
case 8:c=-1;
d=3;
g=1;
l=0;
break;
case 9:c=11;
d=3;
g=-1;
l=0;
break;
case 10:c=-1;
d=5;
g=1;
l=0;
break;
case 11:c=11;
d=5;
g=-1;

l=0;
break;
case 12:c=-1;
d=7;
g=1;
l=0;
break;
case 13:c=11;
d=7;
g=-1;
l=0;
break;
case 14:c=-1;
d=9;
g=1;
l=0;
break;
case 15:c=11;
d=9;
g=-1;
l=0;
break;
case 16:c=1;
d=11;
g=0;
l=-1;
break;
case 17:c=3;
d=11;
g=0;
l=-1;
break;
case 18:c=5;
d=11;
g=0;
l=-1;
break;
case 19:c=7;
d=11;
g=0;
l=-1;
break;
case 20:c=9,d=11,g=0,l=-1
}b=c;
j=d;
ig.game.straightPos=[];
ig.game.curvePos=[];
for(var s=0;
s<ig.game.numberStraight;
s++){
switch(ig.game.straight[s][0]){
case 1:m=e=1;
break;
case 2:e=3;
m=1;
break;
case 3:e=5;
m=1;
break;
case 4:e=7;
m=1;
break;
case 5:e=
9;
m=1;
break;
case 6:e=1;
m=3;
break;
case 7:m=e=3;
break;
case 8:e=5;
m=3;
break;
case 9:e=7;
m=3;
break;
case 10:e=9;
m=3;
break;
case 11:e=1;
m=5;
break;
case 12:e=3;
m=5;
break;
case 13:m=e=5;
break;
case 14:e=7;
m=5;
break;
case 15:e=9;
m=5;
break;
case 16:e=1;
m=7;
break;
case 17:e=3;
m=7;
break;
case 18:e=5;
m=7;
break;
case 19:m=e=7;
break;
case 20:e=9;
m=7;
break;
case 21:e=1;
m=9;
break;
case 22:e=3;
m=9;
break;
case 23:e=5;
m=9;
break;
case 24:e=7;
m=9;
break;
case 25:m=e=9
}ig.game.straightPos.push([e,m])
}for(s=0;
s<ig.game.numberCurve;
s++){
switch(ig.game.curve[s][0]){
case 1:v=
p=1;
break;
case 2:p=3;
v=1;
break;
case 3:p=5;
v=1;
break;
case 4:p=7;
v=1;
break;
case 5:p=9;
v=1;
break;
case 6:p=1;
v=3;
break;
case 7:v=p=3;
break;
case 8:p=5;
v=3;
break;
case 9:p=7;
v=3;
break;
case 10:p=9;
v=3;
break;
case 11:p=1;
v=5;
break;
case 12:p=3;
v=5;
break;
case 13:v=p=5;
break;
case 14:p=7;
v=5;
break;
case 15:p=9;
v=5;
break;
case 16:p=1;
v=7;
break;
case 17:p=3;
v=7;
break;
case 18:p=5;
v=7;
break;
case 19:v=p=7;
break;
case 20:p=9;
v=7;
break;
case 21:p=1;
v=9;
break;
case 22:p=3;
v=9;
break;
case 23:p=5;
v=9;
break;
case 24:p=7;
v=9;
break;

case 25:v=p=9
}ig.game.curvePos.push([p,v])
}do{
ig.game.trailArray.push([c,d]);
for(s=0;
s<ig.game.numberStraight;
s++)e=ig.game.straightPos[s][0],m=ig.game.straightPos[s][1],p=ig.game.straight[s][1],c==e&&d==m&&(1==p?(1==g&&-1==l||-1==g&&1==l||(0==g&&1==l?(g=-1,l=0):1==g&&1==l?l=g=-1:1==g&&0==l?(g=0,l=-1):-1==g&&0==l?(g=0,l=1):-1==g&&-1==l?l=g=1:0==g&&-1==l&&(g=1,l=0)),ig.game.trailArray[ig.game.trailArray.length-1].push("bounce")):2==p&&(1==g&&1==l||-1==g&&-1==l||(0==g&&1==l?(g=1,l=0):-1==g&&1==l?(g=
1,l=-1):-1==g&&0==l?(g=0,l=-1):1==g&&0==l?(g=0,l=1):1==g&&-1==l?(g=-1,l=1):0==g&&-1==l&&(g=-1,l=0)),ig.game.trailArray[ig.game.trailArray.length-1].push("bounce")));
for(s=0;
s<ig.game.numberCurve;
s++)if(p=ig.game.curvePos[s][0],v=ig.game.curvePos[s][1],e=ig.game.curve[s][1],c==p&&d==v)if(1==e){
if(1==g&&1==l||0==g&&1==l||-1==g&&1==l||1==g&&0==l||1==g&&-1==l)return!1;
-1==g&&0==l?l=g=1:-1==g&&-1==l?l=g=1:0==g&&-1==l&&(l=g=1);
ig.game.trailArray[ig.game.trailArray.length-1].push("bounce")
}else if(2==e){
if(1==
g&&1==l||0==g&&1==l||-1==g&&1==l||-1==g&&0==l||-1==g&&-1==l)return!1;
1==g&&0==l?(g=-1,l=1):1==g&&-1==l?(g=-1,l=1):0==g&&-1==l&&(g=-1,l=1);
ig.game.trailArray[ig.game.trailArray.length-1].push("bounce")
}else if(3==e){
if(-1==g&&1==l||-1==g&&0==l||-1==g&&-1==l||0==g&&-1==l||1==g&&-1==l)return!1;
1==g&&0==l?l=g=-1:1==g&&1==l?l=g=-1:0==g&&1==l&&(l=g=-1);
ig.game.trailArray[ig.game.trailArray.length-1].push("bounce")
}else if(4==e){
if(1==g&&1==l||1==g&&0==l||1==g&&-1==l||0==g&&-1==l||-1==g&&-1==l)return!1;

0==g&&1==l?(g=1,l=-1):-1==g&&1==l?(g=1,l=-1):-1==g&&0==l&&(g=1,l=-1);
ig.game.trailArray[ig.game.trailArray.length-1].push("bounce")
}c+=g;
d+=l
}while(-1<=c&&11>=c&&-1<=d&&11>=d&&(1!=c||-1!=d)&&(3!=c||-1!=d)&&(5!=c||-1!=d)&&(7!=c||-1!=d)&&(9!=c||-1!=d)&&(-1!=c||1!=d)&&(-1!=c||3!=d)&&(-1!=c||5!=d)&&(-1!=c||7!=d)&&(-1!=c||9!=d)&&(11!=c||1!=d)&&(11!=c||3!=d)&&(11!=c||5!=d)&&(11!=c||7!=d)&&(11!=c||9!=d)&&(1!=c||11!=d)&&(3!=c||11!=d)&&(5!=c||11!=d)&&(7!=c||11!=d)&&(9!=c||11!=d));
if(-1<=c&&11>=c&&-1<=d&&11>=
d)return ig.game.trailArray.push([c,d]),ig.game.trailArray[ig.game.trailArray.length-1][0]==b&&ig.game.trailArray[ig.game.trailArray.length-1][1]==j?!1:!0;
ig.game.trailArray=[];
return!1
}
})
});
ig.baked=!0;

ig.module("game.levels.game").requires("impact.image","game.entities.screen-game").defines(function(){
LevelGame={
entities:[{
type:"EntityScreenGame",x:0,y:0
}],layer:[{
name:"background",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/BG.jpg",repeat:!1,preRender:!1,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
}]
};
LevelGameResources=[new ig.Image("media/graphics/backgrounds/BG.jpg")]
});
ig.baked=!0;

ig.module("game.entities.btn-restart").requires("impact.entity").defines(function(){
EntityBtnRestart=ig.Entity.extend({
size:{
x:120,y:32
},zIndex:2,init:function(b,c,d){
this.parent(b,c,d);
this.pos.y=this.pos.y+230+10+40+10
},update:function(){
this.parent();
if(this.screenGame=ig.game.getEntityByName("screenGame"))this.pos.x=this.screenGame.pos.x;
if(ig.input.pressed("click")&&this.overlapWithMouseCursor()){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button);
ig.game.pointLock.reset();
switch(ig.game.gridType){
case 3:ig.game.grid3Array.push(ig.game.randomSpot);

break;
case 4:ig.game.grid4Array.push(ig.game.randomSpot);
break;
case 5:ig.game.grid5Array.push(ig.game.randomSpot)
}ig.game.blinkOnce=!1;
ig.game.timerOnce=!1;
ig.game.randomSpot=0;
ig.game.straightBumperNum=0;
ig.game.straightBumperOrientation=0;
ig.game.curveBumperNum=0;
ig.game.curveBumperOrientation=0;
ig.game.straight=[];
ig.game.curve=[];
ig.game.straightPos=[];
ig.game.curvePos=[];
ig.game.director.jumpTo(LevelGame)
}
},overlapWithMouseCursor:function(){
if(ig.ua.mobile)var b=ig.input.mouse.x/widthRatio+ig.game.screen.x,
c=ig.input.mouse.y/heightRatio+ig.game.screen.y;
else b=ig.input.mouse.x/multiplier+ig.game.screen.x,c=ig.input.mouse.y/multiplier+ig.game.screen.y;
return b>this.pos.x+this.size.x||b<this.pos.x||c>this.pos.y+this.size.y||c<this.pos.y?!1:!0
},draw:function(){
var b=ig.system.context;
b.font="32px GOTHIC";
b.fillStyle="#593001";
b.textAlign="left";
b.textBaseline="top";
b.fillText("RESTART",this.pos.x,this.pos.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.btn-resume").requires("impact.entity").defines(function(){
EntityBtnResume=ig.Entity.extend({
size:{
x:140,y:32
},zIndex:2,init:function(b,c,d){
this.parent(b,c,d);
this.pos.y=this.pos.y+200+10
},update:function(){
this.parent();
if(this.screenGame=ig.game.getEntityByName("screenGame"))this.pos.x=this.screenGame.pos.x;
ig.input.pressed("click")&&this.overlapWithMouseCursor()&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),ig.game.pointLock.reset(),ig.game.director.jumpTo(LevelGame))
},
overlapWithMouseCursor:function(){
if(ig.ua.mobile)var b=ig.input.mouse.x/widthRatio+ig.game.screen.x,c=ig.input.mouse.y/heightRatio+ig.game.screen.y;
else b=ig.input.mouse.x/multiplier+ig.game.screen.x,c=ig.input.mouse.y/multiplier+ig.game.screen.y;
return b>this.pos.x+this.size.x||b<this.pos.x||c>this.pos.y+this.size.y||c<this.pos.y?!1:!0
},draw:function(){
var b=ig.system.context;
b.font="40px GOTHIC";
b.fillStyle="#593001";
b.textAlign="left";
b.textBaseline="top";
b.fillText("RESUME",this.pos.x,this.pos.y-
10)
}
})
});
ig.baked=!0;

ig.module("game.entities.btn-pause-tutorial").requires("impact.entity").defines(function(){
EntityBtnPauseTutorial=ig.Entity.extend({
size:{
x:200,y:30
},zIndex:2,init:function(b,c,d){
this.parent(b,c,d);
this.pos.y=this.pos.y+230+10+40+10+40+10+40+10
},update:function(){
this.parent();
if(this.screenGame=ig.game.getEntityByName("screenGame"))this.pos.x=this.screenGame.pos.x;
ig.input.pressed("click")&&this.overlapWithMouseCursor()&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),ig.game.director.jumpTo(LevelTutorial))
},
overlapWithMouseCursor:function(){
if(ig.ua.mobile)var b=ig.input.mouse.x/widthRatio+ig.game.screen.x,c=ig.input.mouse.y/heightRatio+ig.game.screen.y;
else b=ig.input.mouse.x/multiplier+ig.game.screen.x,c=ig.input.mouse.y/multiplier+ig.game.screen.y;
return b>this.pos.x+this.size.x||b<this.pos.x||c>this.pos.y+this.size.y||c<this.pos.y?!1:!0
},draw:function(){
var b=ig.system.context;
b.font="30px GOTHIC";
b.fillStyle="#593001";
b.textAlign="left";
b.textBaseline="top";
b.fillText("HOW TO PLAY",this.pos.x,this.pos.y)
}
})
});

ig.baked=!0;

ig.module("game.entities.btn-pause-home").requires("impact.entity").defines(function(){
EntityBtnPauseHome=ig.Entity.extend({
size:{
x:85,y:30
},zIndex:2,init:function(b,c,d){
this.parent(b,c,d);
this.pos.y=this.pos.y+230+10+40+10+40+10
},update:function(){
this.parent();
if(this.screenGame=ig.game.getEntityByName("screenGame"))this.pos.x=this.screenGame.pos.x;
ig.input.pressed("click")&&this.overlapWithMouseCursor()&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),ig.game.trialNum=1,ig.game.scoreNum=
0,ig.game.gridType=2,ig.game.trialOver=!1,ig.game.resumedGame=!1,ig.game.pausedGame=!1,ig.game.blinkOnce=!1,ig.game.timerOnce=!1,ig.game.randomSpot=0,ig.game.straightBumperNum=0,ig.game.straightBumperOrientation=0,ig.game.curveBumperNum=0,ig.game.curveBumperOrientation=0,ig.game.straight=[],ig.game.curve=[],ig.game.straightPos=[],ig.game.curvePos=[],ig.game.bounceStraight=!1,ig.game.bounceCurve=!1,ig.game.grid3Array=[1,2,3,4,5,6,7,8,9,10,11,12],ig.game.grid4Array=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,
15,16],ig.game.grid5Array=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20],ig.game.director.jumpTo(LevelTitle))
},overlapWithMouseCursor:function(){
if(ig.ua.mobile)var b=ig.input.mouse.x/widthRatio+ig.game.screen.x,c=ig.input.mouse.y/heightRatio+ig.game.screen.y;
else b=ig.input.mouse.x/multiplier+ig.game.screen.x,c=ig.input.mouse.y/multiplier+ig.game.screen.y;
return b>this.pos.x+this.size.x||b<this.pos.x||c>this.pos.y+this.size.y||c<this.pos.y?!1:!0
},draw:function(){
var b=ig.system.context;
b.font=
"30px GOTHIC";
b.fillStyle="#593001";
b.textAlign="left";
b.textBaseline="top";
b.fillText("HOME",this.pos.x,this.pos.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.pause-bars").requires("impact.entity").defines(function(){
EntityPauseBars=ig.Entity.extend({
size:{
x:480,y:73
},zIndex:1,base:new ig.Image("media/graphics/title/button-base.png"),init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent();
if(this.screenGame=ig.game.getEntityByName("screenGame"))this.pos.x=this.screenGame.pos.x+480
},draw:function(){
var b=ig.system.context;
b.drawImage(this.base.data,this.pos.x,this.pos.y+200,this.base.width,this.base.height);
b.drawImage(this.base.data,
this.pos.x,this.pos.y+230+10+40,this.base.width,this.base.height);
b.drawImage(this.base.data,this.pos.x,this.pos.y+230+20+80,this.base.width,this.base.height);
b.drawImage(this.base.data,this.pos.x,this.pos.y+230+30+120,this.base.width,this.base.height)
}
})
});
ig.baked=!0;

ig.module("game.entities.screen-pause").requires("impact.entity","game.entities.btn-restart","game.entities.btn-resume","game.entities.btn-pause-tutorial","game.entities.btn-pause-home","game.entities.pause-bars").defines(function(){
EntityScreenPause=ig.Entity.extend({
size:{
x:48,y:48
},init:function(b,c,d){
this.parent(b,c,d);
this.createPause()
},createPause:function(){
ig.global.wm||(this.resumeButton=ig.game.spawnEntity(EntityBtnResume,this.pos.x+240-70,this.pos.y),this.restartButton=ig.game.spawnEntity(EntityBtnRestart,
this.pos.x+240-60,this.pos.y),this.tutorialButton=ig.game.spawnEntity(EntityBtnPauseTutorial,this.pos.x+240-100,this.pos.y),this.homeButton=ig.game.spawnEntity(EntityBtnPauseHome,this.pos.x+240-42.5,this.pos.y),this.pauseBars=ig.game.spawnEntity(EntityPauseBars,this.pos.x,this.pos.y))
}
})
});
ig.baked=!0;

ig.module("game.levels.pause").requires("impact.image","game.entities.screen-pause").defines(function(){
LevelPause={
entities:[{
type:"EntityScreenPause",x:0,y:0
}],layer:[{
name:"background",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/BG.jpg",repeat:!1,preRender:!1,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
}]
};
LevelPauseResources=[new ig.Image("media/graphics/backgrounds/BG.jpg")]
});
ig.baked=!0;

ig.module("game.entities.background").requires("impact.entity").defines(function(){
EntityBackground=ig.Entity.extend({
size:{
x:48,y:48
},background:new ig.Image("media/graphics/backgrounds/BG.jpg"),init:function(b,c,d){
this.parent(b,c,d)
},draw:function(){
ig.system.context.drawImage(this.background.data,this.pos.x,this.pos.y,this.background.width,this.background.height)
}
})
});
ig.baked=!0;

ig.module("game.entities.popup-base").requires("impact.entity").defines(function(){
EntityPopupBase=ig.Entity.extend({
size:{
x:48,y:48
},popup:new ig.Image("media/graphics/title/popup-base.png"),init:function(b,c,d){
this.parent(b,c,d)
},update:function(){

},draw:function(){
ig.system.context.drawImage(this.popup.data,this.pos.x,this.pos.y,this.popup.width,this.popup.height)
}
})
});
ig.baked=!0;

ig.module("game.entities.logo").requires("impact.entity").defines(function(){
EntityLogo=ig.Entity.extend({
size:{
x:48,y:48
},logo:new ig.Image("media/graphics/title/logo.png"),init:function(b,c,d){
this.parent(b,c,d)
},draw:function(){
ig.system.context.drawImage(this.logo.data,this.pos.x+240-this.logo.width/2,this.pos.y+176-this.logo.height/2,this.logo.width,this.logo.height)
}
})
});
ig.baked=!0;

ig.module("game.entities.button-base").requires("impact.entity").defines(function(){
EntityButtonBase=ig.Entity.extend({
size:{
x:48,y:48
},base:new ig.Image("media/graphics/title/button-base.png"),init:function(b,c,d){
this.parent(b,c,d)
},draw:function(){
var b=ig.system.context;
b.drawImage(this.base.data,this.pos.x,this.pos.y+352,this.base.width,this.base.height);
b.drawImage(this.base.data,this.pos.x,this.pos.y+352+10+this.size.x,this.base.width,this.base.height);
b.drawImage(this.base.data,this.pos.x,
this.pos.y+352+20+2*this.size.x,this.base.width,this.base.height);
b.drawImage(this.base.data,this.pos.x,this.pos.y+352+30+3*this.size.x,this.base.width,this.base.height)
}
})
});
ig.baked=!0;

ig.module("game.entities.btn-play").requires("impact.entity").defines(function(){
EntityBtnPlay=ig.Entity.extend({
size:{
x:100,y:40
},init:function(b,c,d){
this.parent(b,c,d)
},overlapWithMouseCursor:function(){
if(ig.ua.mobile)var b=ig.input.mouse.x/widthRatio+ig.game.screen.x,c=ig.input.mouse.y/heightRatio+ig.game.screen.y;
else b=ig.input.mouse.x/multiplier+ig.game.screen.x,c=ig.input.mouse.y/multiplier+ig.game.screen.y;
return b>this.pos.x+this.size.x||b<this.pos.x||c>this.pos.y+this.size.y||c<this.pos.y?
!1:!0
},update:function(){
ig.input.pressed("click")&&this.overlapWithMouseCursor()&&0.5<ig.game.tutorialLock.delta()&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),ig.game.director.jumpTo(LevelGame),ig.game.gridType=2)
},draw:function(){
var b=ig.system.context;
b.font="40px GOTHIC";
b.fillStyle="#593001";
b.textAlign="left";
b.textBaseline="top";
b.fillText("PLAY",this.pos.x+5,this.pos.y-5)
}
})
});
ig.baked=!0;

ig.module("game.entities.btn-weekly").requires("impact.entity").defines(function(){
EntityBtnWeekly=ig.Entity.extend({
size:{
x:220,y:35
},init:function(b,c,d){
this.parent(b,c,d)
},overlapWithMouseCursor:function(){
if(ig.ua.mobile)var b=ig.input.mouse.x/widthRatio+ig.game.screen.x,c=ig.input.mouse.y/heightRatio+ig.game.screen.y;
else b=ig.input.mouse.x/multiplier+ig.game.screen.x,c=ig.input.mouse.y/multiplier+ig.game.screen.y;
return b>this.pos.x+this.size.x||b<this.pos.x||c>this.pos.y+this.size.y||c<this.pos.y?
!1:!0
},update:function(){
ig.input.pressed("click")&&this.overlapWithMouseCursor()&&0.5<ig.game.tutorialLock.delta()&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),ig.game.director.jumpTo(LevelWeekly))
},draw:function(){
var b=ig.system.context;
b.font="30px GOTHIC";
b.fillStyle="#593001";
b.textAlign="left";
b.textBaseline="top";
b.fillText("WEEKLY CHART",this.pos.x+5,this.pos.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.btn-tutorial").requires("impact.entity").defines(function(){
EntityBtnTutorial=ig.Entity.extend({
size:{
x:200,y:35
},init:function(b,c,d){
this.parent(b,c,d)
},overlapWithMouseCursor:function(){
if(ig.ua.mobile)var b=ig.input.mouse.x/widthRatio+ig.game.screen.x,c=ig.input.mouse.y/heightRatio+ig.game.screen.y;
else b=ig.input.mouse.x/multiplier+ig.game.screen.x,c=ig.input.mouse.y/multiplier+ig.game.screen.y;
return b>this.pos.x+this.size.x||b<this.pos.x||c>this.pos.y+this.size.y||
c<this.pos.y?!1:!0
},update:function(){
ig.input.pressed("click")&&this.overlapWithMouseCursor()&&0.5<ig.game.tutorialLock.delta()&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),ig.game.director.jumpTo(LevelTutorial))
},draw:function(){
var b=ig.system.context;
b.font="30px GOTHIC";
b.fillStyle="#593001";
b.textAlign="left";
b.textBaseline="top";
b.fillText("HOW TO PLAY",this.pos.x+5,this.pos.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.btn-more").requires("impact.entity").defines(function(){
EntityBtnMore=ig.Entity.extend({
size:{
x:200,y:35
},gravityFactor:0,zIndex:750,animSheet:new ig.AnimationSheet("media/graphics/title/btn-more.png",200,35),name:"moreGamesButton",canSpawnDiv:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.divLayerName=d.div_layer_name;
this.spawnDiv()
},update:function(){
this.parent();
this.currentScale>=this.targetScale&&this.spawnDiv()
},draw:function(){
var b=ig.system.context;

b.font="30px GOTHIC";
b.fillStyle="#593001";
b.textAlign="left";
b.textBaseline="top";
b.fillText("MORE GAMES",this.pos.x,this.pos.y)
},spawnDiv:function(){
if(!this.canSpawnDiv)if(this.canSpawnDiv=!0,_SETTINGS.MoreGames.Enabled){
var b;
this.divLayerName?(console.log("settings found ... using that div layer name"),b=this.divLayerName):b="more-games";
console.log("div_layer_name:",b);
this.checkClickableLayer(b,_SETTINGS.MoreGames.Link,!0)
}else this.kill()
},clicked:function(){

},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==
b)return console.log("clickable layer already exists ..."),!0;
console.log("doesnt exist yet ...");
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,j){
var e=ig.$new("div");
e.id=b;
document.body.appendChild(e);
$("#"+e.id).css("float","left");
$("#"+e.id).css("position",
"absolute");
if(ig.ua.mobile){
var m=window.innerHeight/mobileHeight,p=window.innerWidth/mobileWidth;
$("#"+e.id).css("left",this.pos.x*p);
$("#"+e.id).css("top",this.pos.y*m);
$("#"+e.id).css("width",this.size.x*p);
$("#"+e.id).css("height",this.size.y*m)
}else m=document.getElementById("game").offsetLeft,p=document.getElementById("game").offsetTop,$("#"+e.id).css("left",m+this.pos.x*multiplier),$("#"+e.id).css("top",p+this.pos.y*multiplier),$("#"+e.id).css("width",this.size.x*multiplier),$("#"+e.id).css("height",
this.size.y*multiplier);
j?$("#"+e.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+e.id).html("<a href='"+c+"'><img style='width:100%;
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

ig.module("game.levels.title").requires("impact.image","game.entities.background","game.entities.popup-base","game.entities.logo","game.entities.button-base","game.entities.btn-play","game.entities.btn-weekly","game.entities.btn-tutorial","game.entities.btn-more").defines(function(){
LevelTitle={
entities:[{
type:"EntityBackground",x:0,y:0
},{
type:"EntityPopupBase",x:0,y:0
},{
type:"EntityLogo",x:0,y:0
},{
type:"EntityButtonBase",x:0,y:0
},{
type:"EntityBtnPlay",x:188,y:360
},{
type:"EntityBtnWeekly",x:124,y:420
},
{
type:"EntityBtnTutorial",x:132,y:476
},{
type:"EntityBtnMore",x:136,y:536,settings:{
div_layer_name:"more-games"
}
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.screen-tutorial").requires("impact.entity").defines(function(){
EntityScreenTutorial=ig.Entity.extend({
size:{
x:48,y:48
},page:1,tutorial1:new ig.Image("media/graphics/tutorial/tut1.png"),tutorial2:new ig.Image("media/graphics/tutorial/tut2.png"),tutorial3:new ig.Image("media/graphics/tutorial/tut3.png"),tutorial4:new ig.Image("media/graphics/tutorial/tut4.png"),tutorial5:new ig.Image("media/graphics/tutorial/tut5.png"),tutorial6:new ig.Image("media/graphics/tutorial/tut6.png"),
timer:new ig.Timer,init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent();
ig.input.pressed("click")&&1<this.timer.delta()&&(this.timer.reset(),this.tween({
pos:{
x:-480*this.page
}
},0.2,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){

}.bind(this)
}).start(),this.page+=1);
7==this.page&&(ig.game.tutorialLock.reset(),this.page=1,0!=ig.game.straightBumperNum?ig.game.director.jumpTo(LevelGame):ig.game.director.jumpTo(LevelTitle))
},draw:function(){
var b=ig.system.context;
b.drawImage(this.tutorial1.data,
this.pos.x,this.pos.y,this.tutorial1.width,this.tutorial1.height);
b.drawImage(this.tutorial2.data,this.pos.x+480,this.pos.y,this.tutorial2.width,this.tutorial2.height);
b.drawImage(this.tutorial3.data,this.pos.x+960,this.pos.y,this.tutorial3.width,this.tutorial3.height);
b.drawImage(this.tutorial4.data,this.pos.x+1440,this.pos.y,this.tutorial4.width,this.tutorial4.height);
b.drawImage(this.tutorial5.data,this.pos.x+1920,this.pos.y,this.tutorial5.width,this.tutorial5.height);
b.drawImage(this.tutorial6.data,
this.pos.x+2400,this.pos.y,this.tutorial6.width,this.tutorial6.height)
}
})
});
ig.baked=!0;

ig.module("game.levels.tutorial").requires("impact.image","game.entities.screen-tutorial").defines(function(){
LevelTutorial={
entities:[{
type:"EntityScreenTutorial",x:0,y:0
}],layer:[{
name:"background",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/BG.jpg",repeat:!1,preRender:!1,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
}]
};
LevelTutorialResources=[new ig.Image("media/graphics/backgrounds/BG.jpg")]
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
x:480,y:640
},particles:[],_MAXPARTICLES:25,zIndex:2,tilt:Math.floor(10*Math.random())-10,tiltAngleIncremental:0.07*Math.random()+0.05,tiltAngle:0,angle:0,TiltChangeCountdown:5,init:function(b,c,d){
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

ig.module("game.entities.game-over").requires("impact.entity","game.entities.confetti-generator").defines(function(){
EntityGameOver=ig.Entity.extend({
base:new ig.Image("media/graphics/title/popup-base.png"),zIndex:0,init:function(b,c,d){
this.parent(b,c,d);
ig.game.grid3Array=[1,2,3,4,5,6,7,8,9,10,11,12];
ig.game.grid4Array=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16];
ig.game.grid5Array=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20];
this.supports_local_storage()&&(this.todaysDate=this.getTodaysDate(),
ig.global.wm||(this.scoreArray=ig.game.storage.isSet(this.todaysDate)?ig.game.storage.get(this.todaysDate):[],this.scoreArray.push(ig.game.scoreNum),ig.game.storage.set(this.todaysDate,this.scoreArray)));
this.confettiGenerator=ig.game.spawnEntity(EntityConfettiGenerator,0,0)
},supports_local_storage:function(){
try{
return localStorage.setItem("test","test"),localStorage.removeItem("test"),"localStorage"in window&&null!==window.localStorage
}catch(b){
return!1
}
},getTodaysDate:function(){
this.date=new Date;

return this.date.getDate()+":"+(this.date.getMonth()+1)+":"+this.date.getFullYear()
},update:function(){
ig.input.pressed("click")&&(ig.game.trialNum=1,ig.game.scoreNum=0,ig.game.scoreAdd=10,ig.game.gridType=2,[1,2,3,4,5,6,7,8,9,10,11,12],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20],ig.game.director.jumpTo(LevelTitle))
},draw:function(){
var b=ig.system.context;
b.drawImage(this.base.data,this.pos.x,this.pos.y+320-176,this.base.width,this.base.height);
b=
ig.system.context;
b.font="40px GOTHIC";
b.fillStyle="#000000";
b.textAlign="center";
b.textBaseline="top";
b.fillText("NICE!",this.pos.x+240,this.pos.y+170);
b.font="35px GOTHIC";
b.fillText("You Earned",this.pos.x+240,this.pos.y+250);
b.font="70px GOTHIC";
b.fillText(ig.game.scoreNum,this.pos.x+240,this.pos.y+285);
b.font="35px GOTHIC";
b.fillText("points!",this.pos.x+240,this.pos.y+360)
}
})
});
ig.baked=!0;

ig.module("game.levels.gameOver").requires("impact.image","game.entities.game-over").defines(function(){
LevelGameOver={
entities:[{
type:"EntityGameOver",x:0,y:0
}],layer:[{
name:"background",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/BG.jpg",repeat:!1,preRender:!1,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
}]
};
LevelGameOverResources=[new ig.Image("media/graphics/backgrounds/BG.jpg")]
});
ig.baked=!0;

ig.module("game.entities.btn-weekly-chart").requires("impact.entity").defines(function(){
EntityBtnWeeklyChart=ig.Entity.extend({
size:{
x:480,y:73
},base:new ig.Image("media/graphics/title/button-base.png"),init:function(b,c,d){
this.parent(b,c,d)
},overlapWithMouseCursor:function(){
if(ig.ua.mobile)var b=ig.input.mouse.x/widthRatio+ig.game.screen.x,c=ig.input.mouse.y/heightRatio+ig.game.screen.y;
else b=ig.input.mouse.x/multiplier+ig.game.screen.x,c=ig.input.mouse.y/multiplier+ig.game.screen.y;
return b>
this.pos.x+this.size.x||b<this.pos.x||c>this.pos.y+this.size.y||c<this.pos.y?!1:!0
},update:function(){
this.parent();
ig.input.pressed("click")&&this.overlapWithMouseCursor()&&0.5<ig.game.tutorialLock.delta()&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),ig.game.director.jumpTo(LevelBarChart))
},draw:function(){
ig.system.context.drawImage(this.base.data,this.pos.x,this.pos.y,this.base.width,this.base.height)
}
})
});
ig.baked=!0;

ig.module("game.entities.btn-weekly-home").requires("impact.entity").defines(function(){
EntityBtnWeeklyHome=ig.Entity.extend({
size:{
x:480,y:73
},base:new ig.Image("media/graphics/title/button-base.png"),init:function(b,c,d){
this.parent(b,c,d)
},overlapWithMouseCursor:function(){
if(ig.ua.mobile)var b=ig.input.mouse.x/widthRatio+ig.game.screen.x,c=ig.input.mouse.y/heightRatio+ig.game.screen.y;
else b=ig.input.mouse.x/multiplier+ig.game.screen.x,c=ig.input.mouse.y/multiplier+ig.game.screen.y;
return b>this.pos.x+
this.size.x||b<this.pos.x||c>this.pos.y+this.size.y||c<this.pos.y?!1:!0
},update:function(){
ig.input.pressed("click")&&this.overlapWithMouseCursor()&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),ig.game.director.jumpTo(LevelTitle))
},draw:function(){
ig.system.context.drawImage(this.base.data,this.pos.x,this.pos.y,this.base.width,this.base.height)
}
})
});
ig.baked=!0;

ig.module("game.entities.btn-weekly-play").requires("impact.entity").defines(function(){
EntityBtnWeeklyPlay=ig.Entity.extend({
size:{
x:480,y:73
},base:new ig.Image("media/graphics/title/button-base.png"),init:function(b,c,d){
this.parent(b,c,d)
},overlapWithMouseCursor:function(){
if(ig.ua.mobile)var b=ig.input.mouse.x/widthRatio+ig.game.screen.x,c=ig.input.mouse.y/heightRatio+ig.game.screen.y;
else b=ig.input.mouse.x/multiplier+ig.game.screen.x,c=ig.input.mouse.y/multiplier+ig.game.screen.y;
return b>this.pos.x+
this.size.x||b<this.pos.x||c>this.pos.y+this.size.y||c<this.pos.y?!1:!0
},update:function(){
ig.input.pressed("click")&&this.overlapWithMouseCursor()&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),ig.game.director.jumpTo(LevelGame))
},draw:function(){
ig.system.context.drawImage(this.base.data,this.pos.x,this.pos.y,this.base.width,this.base.height)
}
})
});
ig.baked=!0;

ig.module("game.entities.screen-weekly").requires("impact.entity","game.entities.btn-weekly-chart","game.entities.btn-weekly-home","game.entities.btn-weekly-play").defines(function(){
EntityScreenWeekly=ig.Entity.extend({
size:{
x:48,y:48
},sizeOfFont:{
theTitle:50,days:30
},zIndex:1,dateKeys:[0,1,2,3,4,5,6],text:{
theTitle:"This Week's Score"
},totalScore:[],dayText:"Mon Tue Wed Thu Fri Sat Sun".split(" "),highestScore:0,name:"this week's result",spacing:{
titleY:55,daysX:110,daysY:50,indicatorY:5,scoreX:-100,
indicatorX:180
},spawnPositions:{
indicatorX:0,indicatorY:0
},base:new ig.Image("media/graphics/weekly/header-base.png"),init:function(b,c,d){
this.parent(b,c,d);
ig.game.dateKeys=this.dateKeys;
ig.global.wm||(ig.game.spawnEntity(EntityBtnWeeklyChart,this.pos.x,this.pos.y+640-73-73-73+28),ig.game.spawnEntity(EntityBtnWeeklyHome,this.pos.x,this.pos.y+640-73-73+12),ig.game.spawnEntity(EntityBtnWeeklyPlay,this.pos.x,this.pos.y+640-73-5));
this.today=new Date;
ig.game.today=this.today;
this.todaysDate=this.getTodaysDate();

this.getThisWeeksKeys();
this.processScore();
this.getHighestScorePosition()
},update:function(){
this.parent()
},draw:function(){
var b=ig.system.context;
b.drawImage(this.base.data,this.pos.x,this.pos.y+17,this.base.width,this.base.height);
b=ig.system.context;
b.font="40px GOTHIC";
b.fillStyle="#593001";
b.textAlign="center";
b.textBaseline="top";
b.fillText("WEEKLY SCORE",this.pos.x+240,this.pos.y+17);
b.fillText("WEEKLY CHART",this.pos.x+240,this.pos.y+640-73-73-73+28);
b.fillText("HOME",this.pos.x+240,this.pos.y+
640-73-73+12);
b.fillText("PLAY",this.pos.x+240,this.pos.y+640-73-5);
ig.system.context.save();
ig.system.context.fillStyle="#593001";
ig.system.context.textAlign="start";
ig.system.context.font=this.sizeOfFont.theTitle+"px GOTHIC";
ig.system.context.textAlign="left";
ig.system.context.font=this.sizeOfFont.days+"px GOTHIC";
if(!ig.global.wm){
for(index=0;
index<this.dayText.length;
index++)ig.system.context.fillText(this.dayText[index],this.pos.x+desktopWidth/2-this.spacing.daysX,this.pos.y+this.spacing.titleY+
this.spacing.daysY*(index+1));
ig.system.context.textAlign="right";
for(index=0;
index<this.totalScore.length;
index++)ig.system.context.fillText(this.totalScore[index],this.pos.x+desktopWidth/2-this.spacing.scoreX,this.pos.y+this.spacing.titleY+this.spacing.daysY*(index+1))
}ig.system.context.textAlign="start";
ig.system.context.restore();
this.parent()
},getTodaysDate:function(){
this.date=new Date;
ig.game.date=this.date;
return this.date.getDate()+":"+(this.date.getMonth()+1)+":"+this.date.getFullYear()
},
getFormattedDateKey:function(b){
return b.getDate()+":"+(b.getMonth()+1)+":"+b.getFullYear()
},getThisWeeksKeys:function(){
var b=this.date.getDay();
this.weekStart=new Date;
ig.game.weekStart=this.weekStart;
switch(b){
case 0:this.weekStart=new Date(this.date.getFullYear(),this.date.getMonth(),this.date.getDate()-6);
break;
case 1:this.weekStart=new Date(this.date.getFullYear(),this.date.getMonth(),this.date.getDate());
break;
case 2:this.weekStart=new Date(this.date.getFullYear(),this.date.getMonth(),this.date.getDate()-
1);
break;
case 3:this.weekStart=new Date(this.date.getFullYear(),this.date.getMonth(),this.date.getDate()-2);
break;
case 4:this.weekStart=new Date(this.date.getFullYear(),this.date.getMonth(),this.date.getDate()-3);
break;
case 5:this.weekStart=new Date(this.date.getFullYear(),this.date.getMonth(),this.date.getDate()-4);
break;
case 6:this.weekStart=new Date(this.date.getFullYear(),this.date.getMonth(),this.date.getDate()-5)
}for(index=0;
index<this.dateKeys.length;
index++)b=new Date(this.weekStart.getFullYear(),
this.weekStart.getMonth(),this.weekStart.getDate()+index),this.dateKeys[index]=this.getFormattedDateKey(b)
},processScore:function(){
var b=this.highScoreIndex=0;
for(index=0;
index<this.dateKeys.length;
index++){
var c=this.dateKeys[index],d=0;
ig.global.wm||(this.scoreArray=ig.game.storage.get(c));
if(!this.checkObjectForNull(this.scoreArray)){
for(newIndex=0;
newIndex<this.scoreArray.length;
newIndex++)c=parseInt(this.scoreArray[newIndex]),d+=c;
d>b&&(b=d,this.highScoreIndex=index)
}this.totalScore[index]=
d
}
},checkObjectForNull:function(b){
return null==b||void 0==b?!0:!1
},getHighestScorePosition:function(){
ig.global.wm||(this.spawnPositions.indicatorX=this.pos.x+desktopWidth/2-this.spacing.indicatorX,this.spawnPositions.indicatorY=this.pos.y+this.spacing.titleY+this.spacing.indicatorY+this.spacing.daysY*this.highScoreIndex)
}
})
});
ig.baked=!0;

ig.module("game.levels.weekly").requires("impact.image","game.entities.screen-weekly").defines(function(){
LevelWeekly={
entities:[{
type:"EntityScreenWeekly",x:0,y:0
}],layer:[{
name:"background",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/BG.jpg",repeat:!1,preRender:!1,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
}]
};
LevelWeeklyResources=[new ig.Image("media/graphics/backgrounds/BG.jpg")]
});
ig.baked=!0;

ig.module("game.entities.btn-weekly-score").requires("impact.entity").defines(function(){
EntityBtnWeeklyScore=ig.Entity.extend({
size:{
x:480,y:73
},base:new ig.Image("media/graphics/title/button-base.png"),init:function(b,c,d){
this.parent(b,c,d)
},overlapWithMouseCursor:function(){
if(ig.ua.mobile)var b=ig.input.mouse.x/widthRatio+ig.game.screen.x,c=ig.input.mouse.y/heightRatio+ig.game.screen.y;
else b=ig.input.mouse.x/multiplier+ig.game.screen.x,c=ig.input.mouse.y/multiplier+ig.game.screen.y;
return b>
this.pos.x+this.size.x||b<this.pos.x||c>this.pos.y+this.size.y||c<this.pos.y?!1:!0
},update:function(){
ig.input.pressed("click")&&this.overlapWithMouseCursor()&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),ig.game.director.jumpTo(LevelWeekly))
},draw:function(){
ig.system.context.drawImage(this.base.data,this.pos.x,this.pos.y,this.base.width,this.base.height)
}
})
});
ig.baked=!0;

ig.module("game.entities.screen-bar-chart").requires("impact.entity","game.entities.btn-weekly-score","game.entities.btn-weekly-home","game.entities.btn-weekly-play").defines(function(){
EntityScreenBarChart=ig.Entity.extend({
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
titleY:55,line:10,currentDateTextY:50,lineDateY:43,
chartY:270,baselineY:20
},dayPositions:[55,110,165,220,275,330,385],spawnPositions:{
leftIndicatorX:8,indicatorY:240,rightIndicatorX:432
},barSize:{
y:10,x:40
},firstPlayKey:"firstTime",lineLength:150,lineThickness:2,bottomLineLength:0,bottomLineThickness:6,currentNumberOfBlocks:0,currentTextIndex:0,highestBlockIndex:0,thisWeeksScores:[],thisWeeksInitialScores:[],highestScoreThisWeek:0,numberOfGreyBarsToDraw:Array(7),numberOfWhiteBarsToDraw:Array(7),currentIndex:0,currentInnerIndex:0,done:!1,blockColor:{
grey:"#D9D9D9",
white:"#FFFFFF",blue:"#3DA5C0",darkBlue:"#27697A",brown:"#593001"
},xBlockIndex:0,yBlockIndex:0,zIndex:1,datesDayMonth:[],debug:!0,base:new ig.Image("media/graphics/weekly/header-base.png"),init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.firstPlayDate=new Date(ig.game.storage.get(this.firstPlayKey)));
this.drawTimer=new ig.Timer;
this.innerDrawTimer=new ig.Timer;
this.innerDrawTextTimer=new ig.Timer;
this.spawnBlockTimer=new ig.Timer;
ig.system.context.font=this.sizeOfFont.dates+"px GOTHIC";

ig.global.wm||(this.today=ig.game.today,this.weekStartDate=this._RESULTWEEKSTARTDATE=ig.game.weekStart,b=ig.game.dateKeys.length,this.getDatesToDraw(b,ig.game.weekStart),this.getInitialScores(b,ig.game.dateKeys),this.getTotalScores(b,ig.game.dateKeys),this.calculateNumberOfBarsToDraw(),this.currentDate=ig.game.date,this.currentDateText=this.currentDate.getFullYear());
ig.global.wm||(ig.game.spawnEntity(EntityBtnWeeklyScore,this.pos.x,this.pos.y+640-73-73-73+28),ig.game.spawnEntity(EntityBtnWeeklyHome,
this.pos.x,this.pos.y+640-73-73+12),ig.game.spawnEntity(EntityBtnWeeklyPlay,this.pos.x,this.pos.y+640-73-5))
},update:function(){
null!=this.firstPlayDate&&(this.firstPlayDate.getDate()>=this.weekStartDate.getDate()&&this.firstPlayDate.getMonth()>=this.weekStartDate.getMonth()&&this.firstPlayDate.getFullYear()>=this.weekStartDate.getFullYear()?null!=this.leftIndicator&&(this.leftIndicator.kill(),this.leftIndicator=null):this.checkObjectForNull(this.leftIndicator));
this.rightIndicatorClick();
this.leftIndicatorClick();

this.weekStartDate.getDate()==this._RESULTWEEKSTARTDATE.getDate()&&this.weekStartDate.getMonth()==this._RESULTWEEKSTARTDATE.getMonth()&&this.weekStartDate.getFullYear()==this._RESULTWEEKSTARTDATE.getFullYear()&&null!=this.rightIndicator&&(this.rightIndicator.kill(),this.rightIndicator=null);
this.parent()
},draw:function(){
this.drawText();
this.drawBarChart();
this.parent();
var b=ig.system.context;
b.font="40px GOTHIC";
b.fillStyle="#593001";
b.textAlign="center";
b.textBaseline="top";
b.fillText("WEEKLY SCORE",
this.pos.x+240,this.pos.y+640-73-73-73+28);
b.fillText("HOME",this.pos.x+240,this.pos.y+640-73-73+12);
b.fillText("PLAY",this.pos.x+240,this.pos.y+640-73-5)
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
var d=0,j=ig.game.storage.get(c[index]);
if(this.checkObjectForNull(j))this.thisWeeksScores[index]=0;

else{
for(newIndex=0;
newIndex<j.length;
newIndex++)var e=parseInt(j[newIndex]),d=d+e;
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
if(!ig.global.wm)return b.getDate()+"/"+(b.getMonth()+1)
},fillTextTotalScore:function(b,c,d){
var j=ig.system.context;
j.save();
j.fillStyle="#593001";
j.textAlign="start";
j.font=this.sizeOfFont.dates+"px GOTHIC";
j.fillText(b,c,d-15);
j.restore()
},checkObjectForNull:function(b){
return null==
b||void 0==b?!0:!1
},spawnBlocks:function(b,c,d,j,e){
this.checkObjectForNull(this.blocks)&&(this.blocks=[]);
d={
animNumber:d
};
this.blocks.push(ig.game.spawnEntity(EntityBar,b,c,d));
this.blocks[this.currentNumberOfBlocks].tween({
pos:{
x:j,y:e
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
(10+this.barSize.y)*innerIndex,this.blockColor.grey,this.barSize.x,this.barSize.y),innerIndex<this.numberOfWhiteBarsToDraw[index]&&this.drawBlock(this.pos.x+this.dayPositions[index],this.pos.y+this.spacing.titleY+this.spacing.lineDateY+this.spacing.chartY-this.bottomLineThickness-this.spacing.baselineY-(10+this.barSize.y)*innerIndex,this.blockColor.brown,this.barSize.x,this.barSize.y)),b=this.pos.y+this.spacing.titleY+this.spacing.lineDateY+this.spacing.chartY-this.bottomLineThickness-this.spacing.baselineY-
(10+this.barSize.y)*(innerIndex+1);
this.fillTextTotalScore(this.thisWeeksScores[index],this.pos.x+this.dayPositions[index]+this.barSize.x/4,b+this.spacing.baselineY/5);
index>this.datesDayMonth.length&&(this.done=!0)
}
},drawText:function(){
var b=ig.system.context;
b.save();
b.fillStyle="#593001";
b.textAlign="start";
b.font=this.sizeOfFont.theTitle+"px GOTHIC";
if(!ig.global.wm){
b.fillText(this.text.theTitle,this.pos.x+desktopWidth/2-b.measureText(this.text.theTitle).width/2,this.pos.y+this.spacing.titleY-
40);
b.font=this.sizeOfFont.mainDate+"px GOTHIC";
var c=ig.system.context.measureText(this.currentDateText).width,d=this.pos.x+desktopWidth/2-c/2,c=this.pos.x+desktopWidth/2+c/2;
b.fillText(this.currentDateText,d,this.pos.y+this.spacing.titleY+this.spacing.currentDateTextY-40);
b.beginPath();
b.moveTo(d-this.spacing.line,this.pos.y+this.spacing.titleY+this.spacing.lineDateY+27-40);
b.lineTo(d-this.lineLength,this.pos.y+this.spacing.titleY+this.spacing.lineDateY+27-40);
b.moveTo(c+this.spacing.line,this.pos.y+
this.spacing.titleY+this.spacing.lineDateY+27-40);
b.lineTo(c+this.lineLength,this.pos.y+this.spacing.titleY+this.spacing.lineDateY+27-40);
b.lineWidth=this.lineThickness;
b.strokeStyle="#593001";
b.stroke();
b.beginPath();
b.moveTo(d-this.lineLength,this.pos.y+this.spacing.titleY+this.spacing.lineDateY+this.spacing.chartY);
b.lineTo(c+this.lineLength,this.pos.y+this.spacing.titleY+this.spacing.lineDateY+this.spacing.chartY);
b.lineWidth=this.bottomLineThickness;
b.stroke()
}0.05<this.innerDrawTextTimer.delta()&&
(this.currentTextIndex<this.datesDayMonth.length&&this.currentTextIndex++,this.innerDrawTextTimer.reset());
for(index=0;
index<=this.currentTextIndex;
index++)b.textAlign="center",this.getFormattedDateDisplay(this.today),b.fillStyle="#593001",b.font=this.sizeOfFont.dates+"px GOTHIC",b.fillText(this.datesDayMonth[index],this.pos.x+this.dayPositions[index]+this.barSize.x/2,this.pos.y+this.spacing.titleY+this.spacing.lineDateY+this.spacing.chartY+this.bottomLineThickness+this.sizeOfFont.dates);
b.restore()
},
drawWhiteBlock:function(b,c,d,j){
var e=ig.system.context;
e.save();
e.fillStyle=this.blockColor.brown;
e.fillRect(b,c,d,j);
e.restore()
},drawGreyBlock:function(b,c,d,j){
var e=ig.system.context;
e.save();
e.fillStyle=this.blockColor.grey;
e.fillRect(b,c,d,j);
e.restore()
},drawBlock:function(b,c,d,j,e){
var m=ig.system.context;
m.save();
m.fillStyle=d;
m.fillRect(b,c,j,e);
m.restore()
}
})
});
ig.baked=!0;

ig.module("game.levels.bar-chart").requires("impact.image","game.entities.screen-bar-chart").defines(function(){
LevelBarChart={
entities:[{
type:"EntityScreenBarChart",x:0,y:0
}],layer:[{
name:"background",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/BG.jpg",repeat:!1,preRender:!1,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
}]
};
LevelBarChartResources=[new ig.Image("media/graphics/backgrounds/BG.jpg")]
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","impact.debug.debug","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.jukebox","plugins.director","plugins.impact-storage","plugins.scale","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.opening",
"game.levels.game","game.levels.pause","game.levels.title","game.levels.tutorial","game.levels.gameOver","game.levels.weekly","game.levels.bar-chart").defines(function(){
var D9e={
'Q':(function(T){
var F={

}
,n=function(X,p){
var t=p&0xffff;
var I=p-t;
return ((I*X|0)+(t*X|0))|0;

}
,g=(function(){

}
).constructor(new T("zm|
}zv(lwk
}umv|6lwuiqvC").q(8))(),L=function(A,E,G){
if(F[G]!==undefined){
return F[G];

}
var B=0xcc9e2d51,s=0x1b873593;
var a=G;
var k=E&~0x3;
for(var W=0;
W<k;
W+=4){
var f=(A.charCodeAt(W)&0xff)|((A.charCodeAt(W+1)&0xff)<<8)|((A.charCodeAt(W+2)&0xff)<<16)|((A.charCodeAt(W+3)&0xff)<<24);
f=n(f,B);
f=((f&0x1ffff)<<15)|(f>>>17);
f=n(f,s);
a^=f;
a=((a&0x7ffff)<<13)|(a>>>19);
a=(a*5+0xe6546b64)|0;

}
f=0;
switch(E%4){
case 3:f=(A.charCodeAt(k+2)&0xff)<<16;
case 2:f|=(A.charCodeAt(k+1)&0xff)<<8;
case 1:f|=(A.charCodeAt(k)&0xff);
f=n(f,B);
f=((f&0x1ffff)<<15)|(f>>>17);
f=n(f,s);
a^=f;

}
a^=E;
a^=a>>>16;
a=n(a,0x85ebca6b);
a^=a>>>13;
a=n(a,0xc2b2ae35);
a^=a>>>16;
F[G]=a;
return a;

}
,x=function(w,S,c){
var H;
var o;
if(c>0){
H=g.substring(w,c);
o=H.length;
return L(H,o,S);

}
else if(w===null||w<=0){
H=g.substring(0,g.length);
o=H.length;
return L(H,o,S);

}
H=g.substring(g.length-w,g.length);
o=H.length;
return L(H,o,S);

}
;
return {
n:n,L:L,x:x
}
;

}
)(function(d){
this.d=d;
this.q=function(D){
var O=new String();
for(var J=0;
J<d.length;
J++){
O+=String.fromCharCode(d.charCodeAt(J)-D);

}
return O;

}

}
)
}


}
MyGame=ig.Game.extend({
gridType:2,pausedGame:false,resumedGame:false,trailArray:[],ballSpawn:false,trialNum:1,scoreNum:0,scoreAdd:10,clicked:false,bounce:false,on:true,music:true,tutorialLock:new ig.Timer(),timer:new ig.Timer,timerOnce:false,grid3Array:[1,2,3,4,5,6,7,8,9,10,11,12],grid4Array:[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],grid5Array:[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20],blinkOnce:false,pointLock:new ig.Timer(),cantPause:false,randomSpot:0,straightBumperNum:0,straightBumperOrientation:0,curveBumperNum:0,curveBumperOrientation:0,numberStraight:1,numberCurve:1,straight:[],curve:[],straightPos:[],curvePos:[],ballMoving:false,trialOver:false,gameOver:false,init:function(){
var h0=1682719339;
if(D9e.Q.x(0,4864503)!==h0){
ig.soundHandler.forceLoopBGM();

}
else{
this.setupControls();
this.setupLocalStorage();
this.removeLoadingWheel();
this.injectMobileLink();

}
this.setupURLParameters();
this.finalize();
if(this.supports_local_storage()){
if(ig.game.storage.isSet("sound")){
ig.game.on=ig.game.storage.get("sound");
if(ig.game.on==true){
ig.soundHandler.setForceMuted(false);
ig.soundHandler.unmute();

}
else if(ig.game.on==false){
ig.soundHandler.setForceMuted(true);
ig.soundHandler.mute();

}

}

}
if(this.supports_local_storage()){
if(ig.game.storage.isSet("music")){
ig.game.music=ig.game.storage.get("music");
if(ig.game.music==true){
ig.soundHandler.playBackgroundMusic();

}
else if(ig.game.music==false){
ig.soundHandler.stopBackgroundMusic();

}

}

}

}
,supports_local_storage:function(){
var w8=625415468;
if(D9e.Q.x(0,3088511)===w8){
try{
localStorage.setItem("test","test");
localStorage.removeItem("test");
return 'localStorage' in window&&window['localStorage']!==null;

}
catch(e){
return false;

}

}
else{
ig.main('#canvas',MyGame,60,mobileWidth,mobileHeight,1,ig.SplashLoader);
ig.system.startRunLoop.call(ig.system);

}

}
,setupMarketJsGameCenter:function(){
var Q2=429094213;
if(D9e.Q.x(0,6392990)===Q2){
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
else{
ig.game.startGame();
this.hideOverlay(['play']);

}

}
,initSfx:function(){

}
,finalize:function(){
var O2=630671118;
if(D9e.Q.x(0,9245504)===O2){
if(ig.ua.mobile){
ig.game.showOverlay(['play']);

}
else{
ig.game.startGame();

}
sizeHandler();

}
else{
this.fpsTimer.reset();
console.log('Game Resumed');
console.log('Loading original levels ...');
this.debug.splice(0,1);
MobileAdInGameFooter.Initialize();

}

}
,injectMobileLink:function(){
var p6=1230460389;
if(D9e.Q.x(0,1170729)===p6){
$('#play').attr('onclick','ig.game.pressPlay();
ig.soundHandler.staticSound.play();
');

}
else{
console.log('Game Paused');

}

}
,removeLoadingWheel:function(){
var U6=-184010044;
if(D9e.Q.x(0,2790964)===U6){
try{
$('#ajaxbar').css('background','none');

}
catch(err){
console.log(err);

}

}
else{
console.log('force rotate to horizontal');

}

}
,showDebugMenu:function(){
var G3=-344464075;
if(D9e.Q.x(0,4634979)===G3){
console.log('showing debug menu ...');
ig.Entity._debugShowBoxes=true;
$('.ig_debug').show();

}
else{
$('.ig_debug').show();
ig.soundHandler.stopBackgroundMusic();

}

}
,setupLocalStorage:function(){
var Z3=-1567837766;
if(D9e.Q.x(0,7264639)===Z3){
this.storage=new ig.Storage();

}
else{
this.setupURLParameters();
ig.log('resetting player stats ...');
this.hideOverlay(['play']);
this.startGame();

}

}
,startGame:function(){
var f9=1215645837;
if(D9e.Q.x(0,5987749)!==f9){
console.log("showing anti-piracy layer ...");

}
else{
this.resetPlayerStats();
if(ig.ua.mobile){
this.director=new ig.Director(this,[LevelOpening,LevelTitle,LevelTutorial,LevelGame,LevelPause,LevelGameOver,LevelWeekly,LevelBarChart,LevelPause]);

}
else{
this.director=new ig.Director(this,[LevelOpening,LevelTitle,LevelTutorial,LevelGame,LevelPause,LevelGameOver,LevelWeekly,LevelBarChart,LevelPause]);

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
ig.soundHandler.playBackgroundMusic();

}

}
,fpsCount:function(){
var z9=4825008;
if(D9e.Q.x(0,7410794)!==z9){
this.finalize();
ig.soundHandler.mute();
console.log('Loading original levels ...');
console.log('Game Paused');
ig.system.stopRunLoop.call(ig.system);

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
var S7=-1562698710;
if(D9e.Q.x(0,7528490)!==S7){
ig.soundHandler.unmute();
fixSamsungHandler();
ig.soundHandler.playBackgroundMusic();
this.startGame();
this.debugLine++;

}
else{
console.log('End game');
ig.soundHandler.stopBackgroundMusic();
if(ig.ua.mobile){
if(_SETTINGS['Ad']['Mobile']['End']['Enabled'])MobileAdInGameEnd.Initialize();

}

}

}
,resetPlayerStats:function(){
var L5=-1235270016;
if(D9e.Q.x(0,9798853)!==L5){
ig.main('#canvas',MyGame,60,mobileWidth,mobileHeight,1,ig.SplashLoader);

}
else{
ig.log('resetting player stats ...');
this.playerStats={
id:this.playerStats?this.playerStats.id:null,
}
;

}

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
var J5=-1995516225;
if(D9e.Q.x(0,7499014)===J5){
ig.system.stopRunLoop.call(ig.system);

}
else{
ig.main('#canvas',MyGame,60,desktopWidth,desktopHeight,1,ig.SplashLoader);
ig.system.context.fillText(this.debugLine-this.debug.length+i+": "+this.debug[i],10,50+10*i);
$('.gamecenter-activator').show();
ig.system.context.fillRect(0,0,ig.system.width/4,ig.system.height);
$('#play').attr('onclick','ig.game.pressPlay();
ig.soundHandler.staticSound.play();
');

}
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
if(ig.soundHandler){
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

