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
SelectPlayer:"Select Player",Win:"You win!",Lose:"You lose!",Score:"your score : ",BestScore:"best score : ",
Time:"Time",taptofly:"tap to fly",floorpassed:"score",gameover:"game over",play:"play",retry:"restart","continue":"continue",tutorial1:"Tap to fly. Remember to avoid the gates.",powerup1:"Collect       to speed past the gates for 5 seconds",powerup2:"Collect       to reduce speed of the gates for 5 seconds",powerup3:"Collect       to destroy the gates",powerup4:"Collect       to continue the game from the same spot",tutorial2:"have fun!",MoreGames:"more games"
},Results:{
Title:"high score"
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
c+b.MobileAdInGamePreroll2,b=d+b.MobileAdInGamePreroll3,g=Math.floor(100*Math.random());
console.log("seed: ",g);
g<=c?this.selectedOverlayName="MobileAdInGamePreroll":g<=d?this.selectedOverlayName="MobileAdInGamePreroll2":g<=b&&(this.selectedOverlayName="MobileAdInGamePreroll3");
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
var b=_SETTINGS.Ad.Mobile.Header.Rotation.Weight,c=b.MobileAdInGameHeader,d=c+b.MobileAdInGameHeader2,b=d+b.MobileAdInGameHeader3,g=Math.floor(100*Math.random());
console.log("seed: ",g);
g<=c?this.selectedOverlayName="MobileAdInGameHeader":g<=d?this.selectedOverlayName="MobileAdInGameHeader2":
g<=b&&(this.selectedOverlayName="MobileAdInGameHeader3");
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
var b=_SETTINGS.Ad.Mobile.Footer.Rotation.Weight,c=b.MobileAdInGameFooter,d=c+b.MobileAdInGameFooter2,b=d+b.MobileAdInGameFooter3,g=Math.floor(100*Math.random());
console.log("seed: ",g);
g<=c?this.selectedOverlayName="MobileAdInGameFooter":g<=d?this.selectedOverlayName="MobileAdInGameFooter2":
g<=b&&(this.selectedOverlayName="MobileAdInGameFooter3");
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
g=Math.floor(100*Math.random());
console.log("seed: ",g);
g<=c?this.selectedOverlayName="MobileAdInGameEnd":g<=d?this.selectedOverlayName="MobileAdInGameEnd2":g<=b&&(this.selectedOverlayName="MobileAdInGameEnd3");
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
function d(j,b,f){
if(f===c&&1===j.nodeType)if(f="data-"+b.replace(tc,"-$1").toLowerCase(),f=j.getAttribute(f),"string"==typeof f){
try{
f="true"===f?!0:"false"===f?!1:"null"===f?null:+f+""===f?+f:uc.test(f)?e.parseJSON(f):f
}catch(B){

}e.data(j,b,f)
}else f=c;
return f
}function g(j){
for(var b in j)if(!("data"===b&&e.isEmptyObject(j[b]))&&"toJSON"!==b)return!1;
return!0
}function l(){
return!1
}function p(){
return!0
}function r(j){
return!j||!j.parentNode||11===j.parentNode.nodeType
}function t(j,
b){
do j=j[b];
while(j&&1!==j.nodeType);
return j
}function v(j,b,f){
b=b||0;
if(e.isFunction(b))return e.grep(j,function(j,e){
return!!b.call(j,e,j)===f
});
if(b.nodeType)return e.grep(j,function(j){
return j===b===f
});
if("string"==typeof b){
var c=e.grep(j,function(j){
return 1===j.nodeType
});
if(vc.test(b))return e.filter(b,c,!f);
b=e.filter(b,c)
}return e.grep(j,function(j){
return 0<=e.inArray(j,b)===f
})
}function x(j){
var b=xb.split("|");
j=j.createDocumentFragment();
if(j.createElement)for(;
b.length;
)j.createElement(b.pop());

return j
}function A(j,b){
if(1===b.nodeType&&e.hasData(j)){
var f,c,z;
c=e._data(j);
var d=e._data(b,c),q=c.events;
if(q)for(f in delete d.handle,d.events={

},q){
c=0;
for(z=q[f].length;
c<z;
c++)e.event.add(b,f,q[f][c])
}d.data&&(d.data=e.extend({

},d.data))
}
}function m(j,b){
var f;
1===b.nodeType&&(b.clearAttributes&&b.clearAttributes(),b.mergeAttributes&&b.mergeAttributes(j),f=b.nodeName.toLowerCase(),"object"===f?(b.parentNode&&(b.outerHTML=j.outerHTML),e.support.html5Clone&&j.innerHTML&&!e.trim(b.innerHTML)&&
(b.innerHTML=j.innerHTML)):"input"===f&&yb.test(j.type)?(b.defaultChecked=b.checked=j.checked,b.value!==j.value&&(b.value=j.value)):"option"===f?b.selected=j.defaultSelected:"input"===f||"textarea"===f?b.defaultValue=j.defaultValue:"script"===f&&b.text!==j.text&&(b.text=j.text),b.removeAttribute(e.expando))
}function n(j){
return"undefined"!=typeof j.getElementsByTagName?j.getElementsByTagName("*"):"undefined"!=typeof j.querySelectorAll?j.querySelectorAll("*"):[]
}function s(j){
yb.test(j.type)&&(j.defaultChecked=
j.checked)
}function P(j,b){
if(b in j)return b;
for(var f=b.charAt(0).toUpperCase()+b.slice(1),e=b,c=zb.length;
c--;
)if(b=zb[c]+f,b in j)return b;
return e
}function M(j,b){
return j=b||j,"none"===e.css(j,"display")||!e.contains(j.ownerDocument,j)
}function L(j,b){
for(var f,c,z=[],d=0,q=j.length;
d<q;
d++)f=j[d],f.style&&(z[d]=e._data(f,"olddisplay"),b?(!z[d]&&"none"===f.style.display&&(f.style.display=""),""===f.style.display&&M(f)&&(z[d]=e._data(f,"olddisplay",J(f.nodeName)))):(c=R(f,"display"),!z[d]&&"none"!==
c&&e._data(f,"olddisplay",c)));
for(d=0;
d<q;
d++)if(f=j[d],f.style&&(!b||"none"===f.style.display||""===f.style.display))f.style.display=b?z[d]||"":"none";
return j
}function D(j,b,f){
return(j=wc.exec(b))?Math.max(0,j[1]-(f||0))+(j[2]||"px"):b
}function Ya(j,b,f,c){
b=f===(c?"border":"content")?4:"width"===b?1:0;
for(var z=0;
4>b;
b+=2)"margin"===f&&(z+=e.css(j,f+fa[b],!0)),c?("content"===f&&(z-=parseFloat(R(j,"padding"+fa[b]))||0),"margin"!==f&&(z-=parseFloat(R(j,"border"+fa[b]+"Width"))||0)):(z+=parseFloat(R(j,
"padding"+fa[b]))||0,"padding"!==f&&(z+=parseFloat(R(j,"border"+fa[b]+"Width"))||0));
return z
}function K(j,b,f){
var c="width"===b?j.offsetWidth:j.offsetHeight,z=!0,d=e.support.boxSizing&&"border-box"===e.css(j,"boxSizing");
if(0>=c||null==c){
c=R(j,b);
if(0>c||null==c)c=j.style[b];
if(za.test(c))return c;
z=d&&(e.support.boxSizingReliable||c===j.style[b]);
c=parseFloat(c)||0
}return c+Ya(j,b,f||(d?"border":"content"),z)+"px"
}function J(j){
if(Za[j])return Za[j];
var b=e("<"+j+">").appendTo(C.body),f=b.css("display");

b.remove();
if("none"===f||""===f){
ma=C.body.appendChild(ma||e.extend(C.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!na||!ma.createElement)na=(ma.contentWindow||ma.contentDocument).document,na.write("<!doctype html><html><body>"),na.close();
b=na.body.appendChild(na.createElement(j));
f=R(b,"display");
C.body.removeChild(ma)
}return Za[j]=f,f
}function Q(j,b,f,c){
var z;
if(e.isArray(b))e.each(b,function(b,u){
f||xc.test(j)?c(j,u):Q(j+"["+("object"==typeof u?b:"")+"]",u,f,c)
});
else if(!f&&
"object"===e.type(b))for(z in b)Q(j+"["+z+"]",b[z],f,c);
else c(j,b)
}function Aa(j){
return function(b,f){
"string"!=typeof b&&(f=b,b="*");
var c,z,d=b.toLowerCase().split(ga),q=0,m=d.length;
if(e.isFunction(f))for(;
q<m;
q++)c=d[q],(z=/^\+/.test(c))&&(c=c.substr(1)||"*"),c=j[c]=j[c]||[],c[z?"unshift":"push"](f)
}
}function oa(j,b,f,e,z,d){
z=z||b.dataTypes[0];
d=d||{

};
d[z]=!0;
var q;
z=j[z];
for(var m=0,g=z?z.length:0,n=j===$a;
m<g&&(n||!q);
m++)q=z[m](b,f,e),"string"==typeof q&&(!n||d[q]?q=c:(b.dataTypes.unshift(q),
q=oa(j,b,f,e,q,d)));
return(n||!q)&&!d["*"]&&(q=oa(j,b,f,e,"*",d)),q
}function ta(j,b){
var f,B,z=e.ajaxSettings.flatOptions||{

};
for(f in b)b[f]!==c&&((z[f]?j:B||(B={

}))[f]=b[f]);
B&&e.extend(!0,j,B)
}function Ab(){
try{
return new b.XMLHttpRequest
}catch(j){

}
}function Bb(){
return setTimeout(function(){
Ba=c
},0),Ba=e.now()
}function Cb(j,b,f){
var c,z=0,d=Ca.length,q=e.Deferred().always(function(){
delete m.elem
}),m=function(){
for(var b=Ba||Bb(),b=Math.max(0,g.startTime+g.duration-b),u=1-(b/g.duration||0),f=
0,c=g.tweens.length;
f<c;
f++)g.tweens[f].run(u);
return q.notifyWith(j,[g,u,b]),1>u&&c?b:(q.resolveWith(j,[g]),!1)
},g=q.promise({
elem:j,props:e.extend({

},b),opts:e.extend(!0,{
specialEasing:{

}
},f),originalProperties:b,originalOptions:f,startTime:Ba||Bb(),duration:f.duration,tweens:[],createTween:function(b,u){
var f=e.Tween(j,g.opts,b,u,g.opts.specialEasing[b]||g.opts.easing);
return g.tweens.push(f),f
},stop:function(b){
for(var u=0,f=b?g.tweens.length:0;
u<f;
u++)g.tweens[u].run(1);
return b?q.resolveWith(j,
[g,b]):q.rejectWith(j,[g,b]),this
}
});
b=g.props;
f=g.opts.specialEasing;
var n,l,s,t;
for(c in b)if(n=e.camelCase(c),l=f[n],s=b[c],e.isArray(s)&&(l=s[1],s=b[c]=s[0]),c!==n&&(b[n]=s,delete b[c]),(t=e.cssHooks[n])&&"expand"in t)for(c in s=t.expand(s),delete b[n],s)c in b||(b[c]=s[c],f[c]=l);
else f[n]=l;
for(;
z<d;
z++)if(c=Ca[z].call(g,j,b,g.opts))return c;
var p=g;
e.each(b,function(j,b){
for(var u=(ua[j]||[]).concat(ua["*"]),f=0,c=u.length;
f<c&&!u[f].call(p,j,b);
f++);

});
return e.isFunction(g.opts.start)&&g.opts.start.call(j,
g),e.fx.timer(e.extend(m,{
anim:g,queue:g.opts.queue,elem:j
})),g.progress(g.opts.progress).done(g.opts.done,g.opts.complete).fail(g.opts.fail).always(g.opts.always)
}function T(j,b,f,c,e){
return new T.prototype.init(j,b,f,c,e)
}function Da(j,b){
var f,c={
height:j
},e=0;
for(b=b?1:0;
4>e;
e+=2-b)f=fa[e],c["margin"+f]=c["padding"+f]=j;
return b&&(c.opacity=c.width=j),c
}function Db(j){
return e.isWindow(j)?j:9===j.nodeType?j.defaultView||j.parentWindow:!1
}var Eb,Ea,C=b.document,zc=b.location,Ac=b.navigator,Bc=
b.jQuery,Cc=b.$,Fb=Array.prototype.push,aa=Array.prototype.slice,Gb=Array.prototype.indexOf,Dc=Object.prototype.toString,ab=Object.prototype.hasOwnProperty,bb=String.prototype.trim,e=function(j,b){
return new e.fn.init(j,b,Eb)
},Fa=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Ec=/\S/,ga=/\s+/,Fc=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Gc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Hb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Hc=/^[\],:{

}\s]*$/,Ic=/(?:^|:|,)(?:\s*\[)+/g,Jc=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,Kc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,
Lc=/^-ms-/,Mc=/-([\da-z])/gi,Nc=function(j,b){
return(b+"").toUpperCase()
},Ga=function(){
C.addEventListener?(C.removeEventListener("DOMContentLoaded",Ga,!1),e.ready()):"complete"===C.readyState&&(C.detachEvent("onreadystatechange",Ga),e.ready())
},Ib={

};
e.fn=e.prototype={
constructor:e,init:function(j,b,f){
var B,z;
if(!j)return this;
if(j.nodeType)return this.context=this[0]=j,this.length=1,this;
if("string"==typeof j){
"<"===j.charAt(0)&&">"===j.charAt(j.length-1)&&3<=j.length?B=[null,j,null]:B=Gc.exec(j);

if(B&&(B[1]||!b)){
if(B[1])return b=b instanceof e?b[0]:b,z=b&&b.nodeType?b.ownerDocument||b:C,j=e.parseHTML(B[1],z,!0),Hb.test(B[1])&&e.isPlainObject(b)&&this.attr.call(j,b,!0),e.merge(this,j);
if((b=C.getElementById(B[2]))&&b.parentNode){
if(b.id!==B[2])return f.find(j);
this.length=1;
this[0]=b
}return this.context=C,this.selector=j,this
}return!b||b.jquery?(b||f).find(j):this.constructor(b).find(j)
}return e.isFunction(j)?f.ready(j):(j.selector!==c&&(this.selector=j.selector,this.context=j.context),e.makeArray(j,
this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return aa.call(this)
},get:function(j){
return null==j?this.toArray():0>j?this[this.length+j]:this[j]
},pushStack:function(j,b,f){
j=e.merge(this.constructor(),j);
return j.prevObject=this,j.context=this.context,"find"===b?j.selector=this.selector+(this.selector?" ":"")+f:b&&(j.selector=this.selector+"."+b+"("+f+")"),j
},each:function(j,b){
return e.each(this,j,b)
},ready:function(j){
return e.ready.promise().done(j),
this
},eq:function(j){
return j=+j,-1===j?this.slice(j):this.slice(j,j+1)
},first:function(){
return this.eq(0)
},last:function(){
return this.eq(-1)
},slice:function(){
return this.pushStack(aa.apply(this,arguments),"slice",aa.call(arguments).join(","))
},map:function(j){
return this.pushStack(e.map(this,function(b,f){
return j.call(b,f,b)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Fb,sort:[].sort,splice:[].splice
};
e.fn.init.prototype=e.fn;
e.extend=e.fn.extend=function(){
var j,
b,f,B,z,d,q=arguments[0]||{

},m=1,g=arguments.length,n=!1;
"boolean"==typeof q&&(n=q,q=arguments[1]||{

},m=2);
"object"!=typeof q&&!e.isFunction(q)&&(q={

});
for(g===m&&(q=this,--m);
m<g;
m++)if(null!=(j=arguments[m]))for(b in j)f=q[b],B=j[b],q!==B&&(n&&B&&(e.isPlainObject(B)||(z=e.isArray(B)))?(z?(z=!1,d=f&&e.isArray(f)?f:[]):d=f&&e.isPlainObject(f)?f:{

},q[b]=e.extend(n,d,B)):B!==c&&(q[b]=B));
return q
};
e.extend({
noConflict:function(j){
return b.$===e&&(b.$=Cc),j&&b.jQuery===e&&(b.jQuery=Bc),e
},isReady:!1,
readyWait:1,holdReady:function(j){
j?e.readyWait++:e.ready(!0)
},ready:function(j){
if(!(!0===j?--e.readyWait:e.isReady)){
if(!C.body)return setTimeout(e.ready,1);
e.isReady=!0;
!0!==j&&0<--e.readyWait||(Ea.resolveWith(C,[e]),e.fn.trigger&&e(C).trigger("ready").off("ready"))
}
},isFunction:function(j){
return"function"===e.type(j)
},isArray:Array.isArray||function(j){
return"array"===e.type(j)
},isWindow:function(j){
return null!=j&&j==j.window
},isNumeric:function(j){
return!isNaN(parseFloat(j))&&isFinite(j)
},
type:function(j){
return null==j?String(j):Ib[Dc.call(j)]||"object"
},isPlainObject:function(j){
if(!j||"object"!==e.type(j)||j.nodeType||e.isWindow(j))return!1;
try{
if(j.constructor&&!ab.call(j,"constructor")&&!ab.call(j.constructor.prototype,"isPrototypeOf"))return!1
}catch(b){
return!1
}for(var f in j);
return f===c||ab.call(j,f)
},isEmptyObject:function(j){
for(var b in j)return!1;
return!0
},error:function(j){
throw Error(j);

},parseHTML:function(j,b,f){
var c;
return!j||"string"!=typeof j?null:("boolean"==
typeof b&&(f=b,b=0),b=b||C,(c=Hb.exec(j))?[b.createElement(c[1])]:(c=e.buildFragment([j],b,f?null:[]),e.merge([],(c.cacheable?e.clone(c.fragment):c.fragment).childNodes)))
},parseJSON:function(j){
if(!j||"string"!=typeof j)return null;
j=e.trim(j);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(j);
if(Hc.test(j.replace(Jc,"@").replace(Kc,"]").replace(Ic,"")))return(new Function("return "+j))();
e.error("Invalid JSON: "+j)
},parseXML:function(j){
var u,f;
if(!j||"string"!=typeof j)return null;
try{
b.DOMParser?
(f=new DOMParser,u=f.parseFromString(j,"text/xml")):(u=new ActiveXObject("Microsoft.XMLDOM"),u.async="false",u.loadXML(j))
}catch(B){
u=c
}return(!u||!u.documentElement||u.getElementsByTagName("parsererror").length)&&e.error("Invalid XML: "+j),u
},noop:function(){

},globalEval:function(j){
j&&Ec.test(j)&&(b.execScript||function(j){
b.eval.call(b,j)
})(j)
},camelCase:function(j){
return j.replace(Lc,"ms-").replace(Mc,Nc)
},nodeName:function(j,b){
return j.nodeName&&j.nodeName.toLowerCase()===b.toLowerCase()
},
each:function(j,b,f){
var B,z=0,d=j.length,q=d===c||e.isFunction(j);
if(f)if(q)for(B in j){
if(!1===b.apply(j[B],f))break
}else for(;
z<d&&!1!==b.apply(j[z++],f);
);
else if(q)for(B in j){
if(!1===b.call(j[B],B,j[B]))break
}else for(;
z<d&&!1!==b.call(j[z],z,j[z++]);
);
return j
},trim:bb&&!bb.call("\ufeff\u00a0")?function(j){
return null==j?"":bb.call(j)
}:function(j){
return null==j?"":(j+"").replace(Fc,"")
},makeArray:function(j,b){
var f,c=b||[];
return null!=j&&(f=e.type(j),null==j.length||"string"===f||"function"===
f||"regexp"===f||e.isWindow(j)?Fb.call(c,j):e.merge(c,j)),c
},inArray:function(j,b,f){
var c;
if(b){
if(Gb)return Gb.call(b,j,f);
c=b.length;
for(f=f?0>f?Math.max(0,c+f):f:0;
f<c;
f++)if(f in b&&b[f]===j)return f
}return-1
},merge:function(j,b){
var f=b.length,e=j.length,z=0;
if("number"==typeof f)for(;
z<f;
z++)j[e++]=b[z];
else for(;
b[z]!==c;
)j[e++]=b[z++];
return j.length=e,j
},grep:function(j,b,f){
var c,e=[],d=0,q=j.length;
for(f=!!f;
d<q;
d++)c=!!b(j[d],d),f!==c&&e.push(j[d]);
return e
},map:function(j,b,f){
var B,
z,d=[],q=0,m=j.length;
if(j instanceof e||m!==c&&"number"==typeof m&&(0<m&&j[0]&&j[m-1]||0===m||e.isArray(j)))for(;
q<m;
q++)B=b(j[q],q,f),null!=B&&(d[d.length]=B);
else for(z in j)B=b(j[z],z,f),null!=B&&(d[d.length]=B);
return d.concat.apply([],d)
},guid:1,proxy:function(j,b){
var f,B,d;
return"string"==typeof b&&(f=j[b],b=j,j=f),e.isFunction(j)?(B=aa.call(arguments,2),d=function(){
return j.apply(b,B.concat(aa.call(arguments)))
},d.guid=j.guid=j.guid||e.guid++,d):c
},access:function(j,b,f,B,d,H,q){
var m,g=
null==f,n=0,l=j.length;
if(f&&"object"==typeof f){
for(n in f)e.access(j,b,n,f[n],1,H,B);
d=1
}else if(B!==c){
m=q===c&&e.isFunction(B);
g&&(m?(m=b,b=function(j,b,u){
return m.call(e(j),u)
}):(b.call(j,B),b=null));
if(b)for(;
n<l;
n++)b(j[n],f,m?B.call(j[n],n,b(j[n],f)):B,q);
d=1
}return d?j:g?b.call(j):l?b(j[0],f):H
},now:function(){
return(new Date).getTime()
}
});
e.ready.promise=function(j){
if(!Ea)if(Ea=e.Deferred(),"complete"===C.readyState)setTimeout(e.ready,1);
else if(C.addEventListener)C.addEventListener("DOMContentLoaded",
Ga,!1),b.addEventListener("load",e.ready,!1);
else{
C.attachEvent("onreadystatechange",Ga);
b.attachEvent("onload",e.ready);
var u=!1;
try{
u=null==b.frameElement&&C.documentElement
}catch(f){

}u&&u.doScroll&&function z(){
if(!e.isReady){
try{
u.doScroll("left")
}catch(j){
return setTimeout(z,50)
}e.ready()
}
}()
}return Ea.promise(j)
};
e.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(j,b){
Ib["[object "+b+"]"]=b.toLowerCase()
});
Eb=e(C);
var Jb={

};
e.Callbacks=function(j){
var b;
if("string"==
typeof j){
if(!(b=Jb[j])){
b=j;
var f=Jb[b]={

};
b=(e.each(b.split(ga),function(j,b){
f[b]=!0
}),f)
}
}else b=e.extend({

},j);
j=b;
var B,d,H,q,m,g,n=[],l=!j.once&&[],s=function(b){
B=j.memory&&b;
d=!0;
g=q||0;
q=0;
m=n.length;
for(H=!0;
n&&g<m;
g++)if(!1===n[g].apply(b[0],b[1])&&j.stopOnFalse){
B=!1;
break
}H=!1;
n&&(l?l.length&&s(l.shift()):B?n=[]:t.disable())
},t={
add:function(){
if(n){
var b=n.length;
(function yc(b){
e.each(b,function(b,u){
var f=e.type(u);
"function"===f&&(!j.unique||!t.has(u))?n.push(u):u&&u.length&&"string"!==
f&&yc(u)
})
})(arguments);
H?m=n.length:B&&(q=b,s(B))
}return this
},remove:function(){
return n&&e.each(arguments,function(j,b){
for(var u;
-1<(u=e.inArray(b,n,u));
)n.splice(u,1),H&&(u<=m&&m--,u<=g&&g--)
}),this
},has:function(j){
return-1<e.inArray(j,n)
},empty:function(){
return n=[],this
},disable:function(){
return n=l=B=c,this
},disabled:function(){
return!n
},lock:function(){
return l=c,B||t.disable(),this
},locked:function(){
return!l
},fireWith:function(j,b){
return b=b||[],b=[j,b.slice?b.slice():b],n&&(!d||l)&&
(H?l.push(b):s(b)),this
},fire:function(){
return t.fireWith(this,arguments),this
},fired:function(){
return!!d
}
};
return t
};
e.extend({
Deferred:function(j){
var b=[["resolve","done",e.Callbacks("once memory"),"resolved"],["reject","fail",e.Callbacks("once memory"),"rejected"],["notify","progress",e.Callbacks("memory")]],f="pending",c={
state:function(){
return f
},always:function(){
return d.done(arguments).fail(arguments),this
},then:function(){
var j=arguments;
return e.Deferred(function(f){
e.each(b,function(b,
u){
var c=u[0],B=j[b];
d[u[1]](e.isFunction(B)?function(){
var j=B.apply(this,arguments);
j&&e.isFunction(j.promise)?j.promise().done(f.resolve).fail(f.reject).progress(f.notify):f[c+"With"](this===d?f:this,[j])
}:f[c])
});
j=null
}).promise()
},promise:function(j){
return null!=j?e.extend(j,c):c
}
},d={

};
return c.pipe=c.then,e.each(b,function(j,e){
var m=e[2],g=e[3];
c[e[1]]=m.add;
g&&m.add(function(){
f=g
},b[j^1][2].disable,b[2][2].lock);
d[e[0]]=m.fire;
d[e[0]+"With"]=m.fireWith
}),c.promise(d),j&&j.call(d,d),d
},
when:function(j){
var b=0,f=aa.call(arguments),c=f.length,d=1!==c||j&&e.isFunction(j.promise)?c:0,m=1===d?j:e.Deferred(),q=function(j,b,u){
return function(f){
b[j]=this;
u[j]=1<arguments.length?aa.call(arguments):f;
u===g?m.notifyWith(b,u):--d||m.resolveWith(b,u)
}
},g,n,l;
if(1<c){
g=Array(c);
n=Array(c);
for(l=Array(c);
b<c;
b++)f[b]&&e.isFunction(f[b].promise)?f[b].promise().done(q(b,l,f)).fail(m.reject).progress(q(b,n,g)):--d
}return d||m.resolveWith(l,f),m.promise()
}
});
var Oc=e,cb,O,Ha,ha,Ia,Ja,U,ia,Ka,db,
va,Kb,I=C.createElement("div");
I.setAttribute("className","t");
I.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";
Ha=I.getElementsByTagName("*");
ha=I.getElementsByTagName("a")[0];
ha.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Ha||!Ha.length)cb={

};
else{
Ia=C.createElement("select");
Ja=Ia.appendChild(C.createElement("option"));
U=I.getElementsByTagName("input")[0];
O={
leadingWhitespace:3===I.firstChild.nodeType,tbody:!I.getElementsByTagName("tbody").length,htmlSerialize:!!I.getElementsByTagName("link").length,
style:/top/.test(ha.getAttribute("style")),hrefNormalized:"/a"===ha.getAttribute("href"),opacity:/^0.5/.test(ha.style.opacity),cssFloat:!!ha.style.cssFloat,checkOn:"on"===U.value,optSelected:Ja.selected,getSetAttribute:"t"!==I.className,enctype:!!C.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==C.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===C.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
U.checked=!0;
O.noCloneChecked=U.cloneNode(!0).checked;
Ia.disabled=!0;
O.optDisabled=!Ja.disabled;
try{
delete I.test
}catch(Qd){
O.deleteExpando=!1
}!I.addEventListener&&I.attachEvent&&I.fireEvent&&(I.attachEvent("onclick",Kb=function(){
O.noCloneEvent=!1
}),I.cloneNode(!0).fireEvent("onclick"),I.detachEvent("onclick",Kb));
U=C.createElement("input");
U.value="t";
U.setAttribute("type","radio");
O.radioValue="t"===U.value;
U.setAttribute("checked",
"checked");
U.setAttribute("name","t");
I.appendChild(U);
ia=C.createDocumentFragment();
ia.appendChild(I.lastChild);
O.checkClone=ia.cloneNode(!0).cloneNode(!0).lastChild.checked;
O.appendChecked=U.checked;
ia.removeChild(U);
ia.appendChild(I);
if(I.attachEvent)for(db in{
submit:!0,change:!0,focusin:!0
})Ka="on"+db,(va=Ka in I)||(I.setAttribute(Ka,"return;
"),va="function"==typeof I[Ka]),O[db+"Bubbles"]=va;
cb=(e(function(){
var j,u,f,c,e=C.getElementsByTagName("body")[0];
e&&(j=C.createElement("div"),j.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",e.insertBefore(j,e.firstChild),u=C.createElement("div"),j.appendChild(u),u.innerHTML="<table><tr><td></td><td>t</td></tr></table>",f=u.getElementsByTagName("td"),f[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",va=0===f[0].offsetHeight,f[0].style.display="",f[1].style.display="none",O.reliableHiddenOffsets=va&&0===f[0].offsetHeight,u.innerHTML="",u.style.cssText="box-sizing:border-box;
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
O.boxSizing=4===u.offsetWidth,O.doesNotIncludeMarginInBodyOffset=1!==e.offsetTop,b.getComputedStyle&&(O.pixelPosition="1%"!==(b.getComputedStyle(u,null)||{

}).top,O.boxSizingReliable="4px"===(b.getComputedStyle(u,null)||{
width:"4px"
}).width,c=C.createElement("div"),c.style.cssText=u.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",c.style.marginRight=c.style.width="0",u.style.width="1px",u.appendChild(c),O.reliableMarginRight=!parseFloat((b.getComputedStyle(c,null)||{

}).marginRight)),
"undefined"!=typeof u.style.zoom&&(u.innerHTML="",u.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",O.inlineBlockNeedsLayout=3===u.offsetWidth,u.style.display="block",u.style.overflow="visible",u.innerHTML="<div></div>",u.firstChild.style.width="5px",O.shrinkWrapBlocks=3!==u.offsetWidth,j.style.zoom=1),e.removeChild(j))
}),ia.removeChild(I),Ha=ha=Ia=Ja=U=ia=I=null,O)
}Oc.support=cb;
var uc=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,tc=/([A-Z])/g;

e.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(e.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(j){
return j=j.nodeType?e.cache[j[e.expando]]:j[e.expando],!!j&&!g(j)
},data:function(j,b,f,B){
if(e.acceptData(j)){
var d,m,q=e.expando,g="string"==typeof b,n=j.nodeType,l=n?e.cache:j,s=n?j[q]:j[q]&&q;
if(s&&l[s]&&(B||l[s].data)||!(g&&f===c)){
s||(n?j[q]=s=e.deletedIds.pop()||e.guid++:s=q);
l[s]||(l[s]={

},
n||(l[s].toJSON=e.noop));
if("object"==typeof b||"function"==typeof b)B?l[s]=e.extend(l[s],b):l[s].data=e.extend(l[s].data,b);
return d=l[s],B||(d.data||(d.data={

}),d=d.data),f!==c&&(d[e.camelCase(b)]=f),g?(m=d[b],null==m&&(m=d[e.camelCase(b)])):m=d,m
}
}
},removeData:function(j,b,f){
if(e.acceptData(j)){
var c,d,m,q=j.nodeType,n=q?e.cache:j,l=q?j[e.expando]:e.expando;
if(n[l]){
if(b&&(c=f?n[l]:n[l].data)){
e.isArray(b)||(b in c?b=[b]:(b=e.camelCase(b),b in c?b=[b]:b=b.split(" ")));
d=0;
for(m=b.length;
d<m;
d++)delete c[b[d]];

if(!(f?g:e.isEmptyObject)(c))return
}if(f||!(delete n[l].data,!g(n[l])))q?e.cleanData([j],!0):e.support.deleteExpando||n!=n.window?delete n[l]:n[l]=null
}
}
},_data:function(j,b,f){
return e.data(j,b,f,!0)
},acceptData:function(j){
var b=j.nodeName&&e.noData[j.nodeName.toLowerCase()];
return!b||!0!==b&&j.getAttribute("classid")===b
}
});
e.fn.extend({
data:function(j,b){
var f,B,z,m,q,g=this[0],n=0,l=null;
if(j===c){
if(this.length&&(l=e.data(g),1===g.nodeType&&!e._data(g,"parsedAttrs"))){
z=g.attributes;
for(q=z.length;
n<
q;
n++)m=z[n].name,m.indexOf("data-")||(m=e.camelCase(m.substring(5)),d(g,m,l[m]));
e._data(g,"parsedAttrs",!0)
}return l
}return"object"==typeof j?this.each(function(){
e.data(this,j)
}):(f=j.split(".",2),f[1]=f[1]?"."+f[1]:"",B=f[1]+"!",e.access(this,function(b){
if(b===c)return l=this.triggerHandler("getData"+B,[f[0]]),l===c&&g&&(l=e.data(g,j),l=d(g,j,l)),l===c&&f[1]?this.data(f[0]):l;
f[1]=b;
this.each(function(){
var u=e(this);
u.triggerHandler("setData"+B,f);
e.data(this,j,b);
u.triggerHandler("changeData"+
B,f)
})
},null,b,1<arguments.length,null,!1))
},removeData:function(j){
return this.each(function(){
e.removeData(this,j)
})
}
});
e.extend({
queue:function(j,b,f){
var c;
if(j)return b=(b||"fx")+"queue",c=e._data(j,b),f&&(!c||e.isArray(f)?c=e._data(j,b,e.makeArray(f)):c.push(f)),c||[]
},dequeue:function(j,b){
b=b||"fx";
var f=e.queue(j,b),c=f.length,d=f.shift(),m=e._queueHooks(j,b),q=function(){
e.dequeue(j,b)
};
"inprogress"===d&&(d=f.shift(),c--);
d&&("fx"===b&&f.unshift("inprogress"),delete m.stop,d.call(j,q,m));

!c&&m&&m.empty.fire()
},_queueHooks:function(j,b){
var f=b+"queueHooks";
return e._data(j,f)||e._data(j,f,{
empty:e.Callbacks("once memory").add(function(){
e.removeData(j,b+"queue",!0);
e.removeData(j,f,!0)
})
})
}
});
e.fn.extend({
queue:function(j,b){
var f=2;
return"string"!=typeof j&&(b=j,j="fx",f--),arguments.length<f?e.queue(this[0],j):b===c?this:this.each(function(){
var f=e.queue(this,j,b);
e._queueHooks(this,j);
"fx"===j&&"inprogress"!==f[0]&&e.dequeue(this,j)
})
},dequeue:function(j){
return this.each(function(){
e.dequeue(this,
j)
})
},delay:function(j,b){
return j=e.fx?e.fx.speeds[j]||j:j,b=b||"fx",this.queue(b,function(b,u){
var c=setTimeout(b,j);
u.stop=function(){
clearTimeout(c)
}
})
},clearQueue:function(j){
return this.queue(j||"fx",[])
},promise:function(j,b){
var f,d=1,z=e.Deferred(),m=this,q=this.length,g=function(){
--d||z.resolveWith(m,[m])
};
"string"!=typeof j&&(b=j,j=c);
for(j=j||"fx";
q--;
)(f=e._data(m[q],j+"queueHooks"))&&f.empty&&(d++,f.empty.add(g));
return g(),z.promise(b)
}
});
var ca,Lb,Mb,Nb=/[\t\r\n]/g,Pc=/\r/g,Qc=/^(?:button|input)$/i,
Rc=/^(?:button|input|object|select|textarea)$/i,Sc=/^a(?:rea|)$/i,Ob=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Pb=e.support.getSetAttribute;
e.fn.extend({
attr:function(j,b){
return e.access(this,e.attr,j,b,1<arguments.length)
},removeAttr:function(j){
return this.each(function(){
e.removeAttr(this,j)
})
},prop:function(j,b){
return e.access(this,e.prop,j,b,1<arguments.length)
},removeProp:function(j){
return j=e.propFix[j]||
j,this.each(function(){
try{
this[j]=c,delete this[j]
}catch(b){

}
})
},addClass:function(j){
var b,f,c,d,m,q,g;
if(e.isFunction(j))return this.each(function(b){
e(this).addClass(j.call(this,b,this.className))
});
if(j&&"string"==typeof j){
b=j.split(ga);
f=0;
for(c=this.length;
f<c;
f++)if(d=this[f],1===d.nodeType)if(!d.className&&1===b.length)d.className=j;
else{
m=" "+d.className+" ";
q=0;
for(g=b.length;
q<g;
q++)0>m.indexOf(" "+b[q]+" ")&&(m+=b[q]+" ");
d.className=e.trim(m)
}
}return this
},removeClass:function(j){
var b,
f,d,z,m,q,g;
if(e.isFunction(j))return this.each(function(b){
e(this).removeClass(j.call(this,b,this.className))
});
if(j&&"string"==typeof j||j===c){
b=(j||"").split(ga);
q=0;
for(g=this.length;
q<g;
q++)if(d=this[q],1===d.nodeType&&d.className){
f=(" "+d.className+" ").replace(Nb," ");
z=0;
for(m=b.length;
z<m;
z++)for(;
0<=f.indexOf(" "+b[z]+" ");
)f=f.replace(" "+b[z]+" "," ");
d.className=j?e.trim(f):""
}
}return this
},toggleClass:function(j,b){
var f=typeof j,c="boolean"==typeof b;
return e.isFunction(j)?this.each(function(f){
e(this).toggleClass(j.call(this,
f,this.className,b),b)
}):this.each(function(){
if("string"===f)for(var d,m=0,q=e(this),g=b,n=j.split(ga);
d=n[m++];
)g=c?g:!q.hasClass(d),q[g?"addClass":"removeClass"](d);
else if("undefined"===f||"boolean"===f)this.className&&e._data(this,"__className__",this.className),this.className=this.className||!1===j?"":e._data(this,"__className__")||""
})
},hasClass:function(j){
j=" "+j+" ";
for(var b=0,f=this.length;
b<f;
b++)if(1===this[b].nodeType&&0<=(" "+this[b].className+" ").replace(Nb," ").indexOf(j))return!0;

return!1
},val:function(j){
var b,f,d,z=this[0];
if(arguments.length)return d=e.isFunction(j),this.each(function(f){
var q,z=e(this);
if(1===this.nodeType&&(d?q=j.call(this,f,z.val()):q=j,null==q?q="":"number"==typeof q?q+="":e.isArray(q)&&(q=e.map(q,function(j){
return null==j?"":j+""
})),b=e.valHooks[this.type]||e.valHooks[this.nodeName.toLowerCase()],!b||!("set"in b)||b.set(this,q,"value")===c))this.value=q
});
if(z)return b=e.valHooks[z.type]||e.valHooks[z.nodeName.toLowerCase()],b&&"get"in b&&(f=b.get(z,
"value"))!==c?f:(f=z.value,"string"==typeof f?f.replace(Pc,""):null==f?"":f)
}
});
e.extend({
valHooks:{
option:{
get:function(j){
var b=j.attributes.value;
return!b||b.specified?j.value:j.text
}
},select:{
get:function(j){
var b,f,c=j.selectedIndex,d=[],m=j.options,q="select-one"===j.type;
if(0>c)return null;
j=q?c:0;
for(f=q?c+1:m.length;
j<f;
j++)if(b=m[j],b.selected&&(e.support.optDisabled?!b.disabled:null===b.getAttribute("disabled"))&&(!b.parentNode.disabled||!e.nodeName(b.parentNode,"optgroup"))){
b=e(b).val();

if(q)return b;
d.push(b)
}return q&&!d.length&&m.length?e(m[c]).val():d
},set:function(j,b){
var f=e.makeArray(b);
return e(j).find("option").each(function(){
this.selected=0<=e.inArray(e(this).val(),f)
}),f.length||(j.selectedIndex=-1),f
}
}
},attrFn:{

},attr:function(j,b,f,d){
var z,m,q=j.nodeType;
if(j&&!(3===q||8===q||2===q)){
if(d&&e.isFunction(e.fn[b]))return e(j)[b](f);
if("undefined"==typeof j.getAttribute)return e.prop(j,b,f);
(d=1!==q||!e.isXMLDoc(j))&&(b=b.toLowerCase(),m=e.attrHooks[b]||(Ob.test(b)?Lb:
ca));
if(f!==c){
if(null===f){
e.removeAttr(j,b);
return
}return m&&"set"in m&&d&&(z=m.set(j,f,b))!==c?z:(j.setAttribute(b,f+""),f)
}return m&&"get"in m&&d&&null!==(z=m.get(j,b))?z:(z=j.getAttribute(b),null===z?c:z)
}
},removeAttr:function(j,b){
var f,c,d,m,q=0;
if(b&&1===j.nodeType)for(c=b.split(ga);
q<c.length;
q++)(d=c[q])&&(f=e.propFix[d]||d,m=Ob.test(d),m||e.attr(j,d,""),j.removeAttribute(Pb?d:f),m&&f in j&&(j[f]=!1))
},attrHooks:{
type:{
set:function(j,b){
if(Qc.test(j.nodeName)&&j.parentNode)e.error("type property can't be changed");

else if(!e.support.radioValue&&"radio"===b&&e.nodeName(j,"input")){
var f=j.value;
return j.setAttribute("type",b),f&&(j.value=f),b
}
}
},value:{
get:function(j,b){
return ca&&e.nodeName(j,"button")?ca.get(j,b):b in j?j.value:null
},set:function(j,b,f){
if(ca&&e.nodeName(j,"button"))return ca.set(j,b,f);
j.value=b
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",
usemap:"useMap",frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(j,b,f){
var d,z,m,q=j.nodeType;
if(j&&!(3===q||8===q||2===q))return m=1!==q||!e.isXMLDoc(j),m&&(b=e.propFix[b]||b,z=e.propHooks[b]),f!==c?z&&"set"in z&&(d=z.set(j,f,b))!==c?d:j[b]=f:z&&"get"in z&&null!==(d=z.get(j,b))?d:j[b]
},propHooks:{
tabIndex:{
get:function(j){
var b=j.getAttributeNode("tabindex");
return b&&b.specified?parseInt(b.value,10):Rc.test(j.nodeName)||Sc.test(j.nodeName)&&j.href?0:c
}
}
}
});
Lb={
get:function(j,
b){
var f,d=e.prop(j,b);
return!0===d||"boolean"!=typeof d&&(f=j.getAttributeNode(b))&&!1!==f.nodeValue?b.toLowerCase():c
},set:function(j,b,f){
var c;
return!1===b?e.removeAttr(j,f):(c=e.propFix[f]||f,c in j&&(j[c]=!0),j.setAttribute(f,f.toLowerCase())),f
}
};
Pb||(Mb={
name:!0,id:!0,coords:!0
},ca=e.valHooks.button={
get:function(j,b){
var f;
return f=j.getAttributeNode(b),f&&(Mb[b]?""!==f.value:f.specified)?f.value:c
},set:function(j,b,f){
var c=j.getAttributeNode(f);
return c||(c=C.createAttribute(f),j.setAttributeNode(c)),
c.value=b+""
}
},e.each(["width","height"],function(j,b){
e.attrHooks[b]=e.extend(e.attrHooks[b],{
set:function(j,c){
if(""===c)return j.setAttribute(b,"auto"),c
}
})
}),e.attrHooks.contenteditable={
get:ca.get,set:function(b,c,f){
""===c&&(c="false");
ca.set(b,c,f)
}
});
e.support.hrefNormalized||e.each(["href","src","width","height"],function(b,u){
e.attrHooks[u]=e.extend(e.attrHooks[u],{
get:function(b){
b=b.getAttribute(u,2);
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
add:function(b,u,f,d,m){
var g,q,n,l,s,t,p,v,x;
if(!(3===b.nodeType||8===b.nodeType||!u||!f||!(g=e._data(b)))){
f.handler&&(p=f,f=p.handler,m=p.selector);

f.guid||(f.guid=e.guid++);
(n=g.events)||(g.events=n={

});
(q=g.handle)||(g.handle=q=function(b){
return"undefined"!=typeof e&&(!b||e.event.triggered!==b.type)?e.event.dispatch.apply(q.elem,arguments):c
},q.elem=b);
u=e.trim(Sb(u)).split(" ");
for(g=0;
g<u.length;
g++){
l=Qb.exec(u[g])||[];
s=l[1];
t=(l[2]||"").split(".").sort();
x=e.event.special[s]||{

};
s=(m?x.delegateType:x.bindType)||s;
x=e.event.special[s]||{

};
l=e.extend({
type:s,origType:l[1],data:d,handler:f,guid:f.guid,selector:m,needsContext:m&&e.expr.match.needsContext.test(m),
namespace:t.join(".")
},p);
v=n[s];
if(!v&&(v=n[s]=[],v.delegateCount=0,!x.setup||!1===x.setup.call(b,d,t,q)))b.addEventListener?b.addEventListener(s,q,!1):b.attachEvent&&b.attachEvent("on"+s,q);
x.add&&(x.add.call(b,l),l.handler.guid||(l.handler.guid=f.guid));
m?v.splice(v.delegateCount++,0,l):v.push(l);
e.event.global[s]=!0
}b=null
}
},global:{

},remove:function(b,c,f,d,m){
var g,q,n,l,s,t,p,v,x,r,A=e.hasData(b)&&e._data(b);
if(A&&(p=A.events)){
c=e.trim(Sb(c||"")).split(" ");
for(g=0;
g<c.length;
g++)if(q=Qb.exec(c[g])||
[],n=l=q[1],q=q[2],n){
v=e.event.special[n]||{

};
n=(d?v.delegateType:v.bindType)||n;
x=p[n]||[];
s=x.length;
q=q?RegExp("(^|\\.)"+q.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(t=0;
t<x.length;
t++)r=x[t],(m||l===r.origType)&&(!f||f.guid===r.guid)&&(!q||q.test(r.namespace))&&(!d||d===r.selector||"**"===d&&r.selector)&&(x.splice(t--,1),r.selector&&x.delegateCount--,v.remove&&v.remove.call(b,r));
0===x.length&&s!==x.length&&((!v.teardown||!1===v.teardown.call(b,q,A.handle))&&e.removeEvent(b,
n,A.handle),delete p[n])
}else for(n in p)e.event.remove(b,n+c[g],f,d,!0);
e.isEmptyObject(p)&&(delete A.handle,e.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(j,u,f,d){
if(!f||3!==f.nodeType&&8!==f.nodeType){
var m,g,q,n,l,s,t,p=j.type||j;
n=[];
if(!Rb.test(p+e.event.triggered)&&(0<=p.indexOf("!")&&(p=p.slice(0,-1),m=!0),0<=p.indexOf(".")&&(n=p.split("."),p=n.shift(),n.sort()),f&&!e.event.customEvent[p]||e.event.global[p]))if(j="object"==typeof j?j[e.expando]?
j:new e.Event(p,j):new e.Event(p),j.type=p,j.isTrigger=!0,j.exclusive=m,j.namespace=n.join("."),j.namespace_re=j.namespace?RegExp("(^|\\.)"+n.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,n=0>p.indexOf(":")?"on"+p:"",f){
if(j.result=c,j.target||(j.target=f),u=null!=u?e.makeArray(u):[],u.unshift(j),l=e.event.special[p]||{

},!(l.trigger&&!1===l.trigger.apply(f,u))){
t=[[f,l.bindType||p]];
if(!d&&!l.noBubble&&!e.isWindow(f)){
g=l.delegateType||p;
m=Rb.test(g+p)?f:f.parentNode;
for(q=f;
m;
m=m.parentNode)t.push([m,g]),
q=m;
q===(f.ownerDocument||C)&&t.push([q.defaultView||q.parentWindow||b,g])
}for(g=0;
g<t.length&&!j.isPropagationStopped();
g++)m=t[g][0],j.type=t[g][1],(s=(e._data(m,"events")||{

})[j.type]&&e._data(m,"handle"))&&s.apply(m,u),(s=n&&m[n])&&e.acceptData(m)&&s.apply&&!1===s.apply(m,u)&&j.preventDefault();
return j.type=p,!d&&!j.isDefaultPrevented()&&(!l._default||!1===l._default.apply(f.ownerDocument,u))&&("click"!==p||!e.nodeName(f,"a"))&&e.acceptData(f)&&n&&f[p]&&("focus"!==p&&"blur"!==p||0!==j.target.offsetWidth)&&
!e.isWindow(f)&&(q=f[n],q&&(f[n]=null),e.event.triggered=p,f[p](),e.event.triggered=c,q&&(f[n]=q)),j.result
}
}else for(g in f=e.cache,f)f[g].events&&f[g].events[p]&&e.event.trigger(j,u,f[g].handle.elem,!0)
}
},dispatch:function(j){
j=e.event.fix(j||b.event);
var u,f,d,m,g,q,n=(e._data(this,"events")||{

})[j.type]||[],l=n.delegateCount,s=aa.call(arguments),p=!j.exclusive&&!j.namespace,t=e.event.special[j.type]||{

},v=[];
s[0]=j;
j.delegateTarget=this;
if(!(t.preDispatch&&!1===t.preDispatch.call(this,j))){
if(l&&
(!j.button||"click"!==j.type))for(f=j.target;
f!=this;
f=f.parentNode||this)if(!0!==f.disabled||"click"!==j.type){
m={

};
g=[];
for(u=0;
u<l;
u++)d=n[u],q=d.selector,m[q]===c&&(m[q]=d.needsContext?0<=e(q,this).index(f):e.find(q,this,null,[f]).length),m[q]&&g.push(d);
g.length&&v.push({
elem:f,matches:g
})
}n.length>l&&v.push({
elem:this,matches:n.slice(l)
});
for(u=0;
u<v.length&&!j.isPropagationStopped();
u++){
m=v[u];
j.currentTarget=m.elem;
for(f=0;
f<m.matches.length&&!j.isImmediatePropagationStopped();
f++)if(d=m.matches[f],
p||!j.namespace&&!d.namespace||j.namespace_re&&j.namespace_re.test(d.namespace))j.data=d.data,j.handleObj=d,d=((e.event.special[d.origType]||{

}).handle||d.handler).apply(m.elem,s),d!==c&&(j.result=d,!1===d&&(j.preventDefault(),j.stopPropagation()))
}return t.postDispatch&&t.postDispatch.call(this,j),j.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,c){
return null==b.which&&(b.which=null!=c.charCode?c.charCode:c.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,e){
var f,d,m,g=e.button,q=e.fromElement;
return null==b.pageX&&null!=e.clientX&&(f=b.target.ownerDocument||C,d=f.documentElement,m=f.body,b.pageX=e.clientX+(d&&d.scrollLeft||m&&m.scrollLeft||0)-(d&&d.clientLeft||
m&&m.clientLeft||0),b.pageY=e.clientY+(d&&d.scrollTop||m&&m.scrollTop||0)-(d&&d.clientTop||m&&m.clientTop||0)),!b.relatedTarget&&q&&(b.relatedTarget=q===b.target?e.toElement:q),!b.which&&g!==c&&(b.which=g&1?1:g&2?3:g&4?2:0),b
}
},fix:function(b){
if(b[e.expando])return b;
var c,f,d=b,m=e.event.fixHooks[b.type]||{

},g=m.props?this.props.concat(m.props):this.props;
b=e.Event(d);
for(c=g.length;
c;
)f=g[--c],b[f]=d[f];
return b.target||(b.target=d.srcElement||C),3===b.target.nodeType&&(b.target=b.target.parentNode),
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
e.removeEvent=C.removeEventListener?function(b,c,f){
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
var j,d=b.relatedTarget,m=b.handleObj;
if(!d||d!==this&&!e.contains(this,d))b.type=m.origType,j=m.handler.apply(this,arguments),b.type=c;
return j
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
var f=0,d=function(b){
e.event.simulate(c,b.target,e.event.fix(b),!0)
};
e.event.special[c]=
{
setup:function(){
0===f++&&C.addEventListener(b,d,!0)
},teardown:function(){
0===--f&&C.removeEventListener(b,d,!0)
}
}
});
e.fn.extend({
on:function(b,u,f,d,m){
var g,q;
if("object"==typeof b){
"string"!=typeof u&&(f=f||u,u=c);
for(q in b)this.on(q,u,f,b[q],m);
return this
}null==f&&null==d?(d=u,f=u=c):null==d&&("string"==typeof u?(d=f,f=c):(d=f,f=u,u=c));
if(!1===d)d=l;
else if(!d)return this;
return 1===m&&(g=d,d=function(b){
return e().off(b),g.apply(this,arguments)
},d.guid=g.guid||(g.guid=e.guid++)),this.each(function(){
e.event.add(this,
b,d,f,u)
})
},one:function(b,c,f,e){
return this.on(b,c,f,e,1)
},off:function(b,u,f){
var d,m;
if(b&&b.preventDefault&&b.handleObj)return d=b.handleObj,e(b.delegateTarget).off(d.namespace?d.origType+"."+d.namespace:d.origType,d.selector,d.handler),this;
if("object"==typeof b){
for(m in b)this.off(m,u,b[m]);
return this
}if(!1===u||"function"==typeof u)f=u,u=c;
return!1===f&&(f=l),this.each(function(){
e.event.remove(this,b,f,u)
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
e.fn[c]=function(b,j){
return null==j&&(j=b,b=null),0<arguments.length?this.on(c,null,b,j):this.trigger(c)
};
Uc.test(c)&&(e.event.fixHooks[c]=e.event.keyHooks);
Vc.test(c)&&(e.event.fixHooks[c]=e.event.mouseHooks)
});
var Wc=b,E=function(b,c,f,e){
f=f||[];
c=c||X;
var d,m,q,g,n=c.nodeType;
if(!b||"string"!=typeof b)return f;
if(1!==n&&9!==n)return[];
q=La(c);
if(!q&&!e&&(d=Xc.exec(b)))if(g=d[1])if(9===n){
m=c.getElementById(g);
if(!m||!m.parentNode)return f;
if(m.id===g)return f.push(m),f
}else{
if(c.ownerDocument&&
(m=c.ownerDocument.getElementById(g))&&Tb(c,m)&&m.id===g)return f.push(m),f
}else{
if(d[2])return pa.apply(f,qa.call(c.getElementsByTagName(b),0)),f;
if((g=d[3])&&Ub&&c.getElementsByClassName)return pa.apply(f,qa.call(c.getElementsByClassName(g),0)),f
}return fb(b.replace(Ma,"$1"),c,f,e,q)
},wa=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===b
}
},Vb=function(b){
return function(c){
var f=c.nodeName.toLowerCase();
return("input"===f||"button"===f)&&c.type===b
}
},ja=function(b){
return Y(function(c){
return c=
+c,Y(function(f,e){
for(var d,m=b([],f.length,c),q=m.length;
q--;
)f[d=m[q]]&&(f[d]=!(e[d]=f[d]))
})
})
},Na=function(b,c,f){
if(b===c)return f;
for(b=b.nextSibling;
b;
){
if(b===c)return-1;
b=b.nextSibling
}return 1
},Pa=function(b,c){
var f,e,d,m,q,g,n;
if(q=Wb[N][b])return c?0:q.slice(0);
q=b;
g=[];
for(n=F.preFilter;
q;
){
if(!f||(e=Yc.exec(q)))e&&(q=q.slice(e[0].length)),g.push(d=[]);
f=!1;
if(e=Zc.exec(q))d.push(f=new Xb(e.shift())),q=q.slice(f.length),f.type=e[0].replace(Ma," ");
for(m in F.filter)(e=Oa[m].exec(q))&&
(!n[m]||(e=n[m](e,X,!0)))&&(d.push(f=new Xb(e.shift())),q=q.slice(f.length),f.type=m,f.matches=e);
if(!f)break
}return c?q.length:q?E.error(b):Wb(b,g).slice(0)
},hb=function(b,c,f){
var e=c.dir,d=f&&"parentNode"===c.dir,m=$c++;
return c.first?function(c,f,u){
for(;
c=c[e];
)if(d||1===c.nodeType)return b(c,f,u)
}:function(c,f,u){
if(u)for(;
c=c[e];
){
if((d||1===c.nodeType)&&b(c,f,u))return c
}else for(var g,n=xa+" "+m+" ",l=n+gb;
c=c[e];
)if(d||1===c.nodeType){
if((g=c[N])===l)return c.sizset;
if("string"==typeof g&&
0===g.indexOf(n)){
if(c.sizset)return c
}else{
c[N]=l;
if(b(c,f,u))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},ib=function(b){
return 1<b.length?function(c,f,e){
for(var d=b.length;
d--;
)if(!b[d](c,f,e))return!1;
return!0
}:b[0]
},Qa=function(b,c,f,e,d){
for(var m,q=[],g=0,n=b.length,l=null!=c;
g<n;
g++)if(m=b[g])if(!f||f(m,e,d))q.push(m),l&&c.push(g);
return q
},jb=function(b,c,f,e,d,m){
return e&&!e[N]&&(e=jb(e)),d&&!d[N]&&(d=jb(d,m)),Y(function(m,g,n,l){
if(!m||!d){
var s,p,t=[],H=[],v=g.length;
if(!(p=m)){
p=c||"*";
var x=
n.nodeType?[n]:n,r=[];
s=0;
for(var A=x.length;
s<A;
s++)E(p,x[s],r,m);
p=r
}x=b&&(m||!c)?Qa(p,t,b,n,l):p;
r=f?d||(m?b:v||e)?[]:g:x;
f&&f(x,r,n,l);
if(e){
p=Qa(r,H);
e(p,[],n,l);
for(n=p.length;
n--;
)if(s=p[n])r[H[n]]=!(x[H[n]]=s)
}if(m)for(n=b&&r.length;
n--;
){
if(s=r[n])m[t[n]]=!(g[t[n]]=s)
}else r=Qa(r===g?r.splice(v,r.length):r),d?d(null,g,r,l):pa.apply(g,r)
}
})
},kb=function(b){
var c,f,e,d=b.length,m=F.relative[b[0].type];
f=m||F.relative[" "];
for(var q=m?1:0,g=hb(function(b){
return b===c
},f,!0),n=hb(function(b){
return-1<
Yb.call(c,b)
},f,!0),l=[function(b,j,f){
return!m&&(f||j!==Ra)||((c=j).nodeType?g(b,j,f):n(b,j,f))
}];
q<d;
q++)if(f=F.relative[b[q].type])l=[hb(ib(l),f)];
else{
f=F.filter[b[q].type].apply(null,b[q].matches);
if(f[N]){
for(e=++q;
e<d&&!F.relative[b[e].type];
e++);
return jb(1<q&&ib(l),1<q&&b.slice(0,q-1).join("").replace(Ma,"$1"),f,q<e&&kb(b.slice(q,e)),e<d&&kb(b=b.slice(e)),e<d&&b.join(""))
}l.push(f)
}return ib(l)
},fb=function(b,c,f,e,d){
var m,q,g,n,l=Pa(b);
if(!e&&1===l.length){
q=l[0]=l[0].slice(0);
if(2<q.length&&
"ID"===(g=q[0]).type&&9===c.nodeType&&!d&&F.relative[q[1].type]){
c=F.find.ID(g.matches[0].replace(ka,""),c,d)[0];
if(!c)return f;
b=b.slice(q.shift().length)
}for(m=Oa.POS.test(b)?-1:q.length-1;
0<=m;
m--){
g=q[m];
if(F.relative[n=g.type])break;
if(n=F.find[n])if(e=n(g.matches[0].replace(ka,""),lb.test(q[0].type)&&c.parentNode||c,d)){
q.splice(m,1);
b=e.length&&q.join("");
if(!b)return pa.apply(f,qa.call(e,0)),f;
break
}
}
}return mb(b,l)(e,c,d,f,lb.test(b)),f
},Zb=function(){

},gb,nb,F,Sa,La,Tb,mb,ob,ya,Ra,$b=!0,
N=("sizcache"+Math.random()).replace(".",""),Xb=String,X=Wc.document,W=X.documentElement,xa=0,$c=0,ad=[].pop,pa=[].push,qa=[].slice,Yb=[].indexOf||function(b){
for(var c=0,f=this.length;
c<f;
c++)if(this[c]===b)return c;
return-1
},Y=function(b,c){
return b[N]=null==c||c,b
},pb=function(){
var b={

},c=[];
return Y(function(f,e){
return c.push(f)>F.cacheLength&&delete b[c.shift()],b[f]=e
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
}catch(f){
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
b.id=N+0;
b.innerHTML="<a name='"+N+"'></a><div name='"+N+"'></div>";
W.insertBefore(b,W.firstChild);
var c=X.getElementsByName&&
X.getElementsByName(N).length===2+X.getElementsByName(N+0).length;
return nb=!X.getElementById(N),W.removeChild(b),c
});
try{
qa.call(W.childNodes,0)[0].nodeType
}catch(Rd){
qa=function(b){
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
Sa=E.getText=function(b){
var c,f="",e=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)f+=Sa(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[e];
e++)f+=Sa(c);
return f
};
La=E.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Tb=E.contains=W.contains?function(b,c){
var f=9===b.nodeType?b.documentElement:b,e=c&&c.parentNode;
return b===e||!(!e||!(1===e.nodeType&&f.contains&&f.contains(e)))
}:W.compareDocumentPosition?function(b,c){
return c&&!!(b.compareDocumentPosition(c)&16)
}:function(b,c){
for(;
c=c.parentNode;
)if(c===b)return!0;

return!1
};
E.attr=function(b,c){
var f,e=La(b);
return e||(c=c.toLowerCase()),(f=F.attrHandle[c])?f(b):e||gd?b.getAttribute(c):(f=b.getAttributeNode(c),f?"boolean"==typeof b[c]?b[c]?c:null:f.specified?f.value:null:null)
};
F=E.selectors={
cacheLength:50,createPseudo:Y,match:Oa,attrHandle:fd?{

}:{
href:function(b){
return b.getAttribute("href",2)
},type:function(b){
return b.getAttribute("type")
}
},find:{
ID:nb?function(b,c,f){
if("undefined"!==typeof c.getElementById&&!f)return(b=c.getElementById(b))&&b.parentNode?
[b]:[]
}:function(b,c,f){
if("undefined"!==typeof c.getElementById&&!f)return(c=c.getElementById(b))?c.id===b||"undefined"!==typeof c.getAttributeNode&&c.getAttributeNode("id").value===b?[c]:void 0:[]
},TAG:ed?function(b,c){
if("undefined"!==typeof c.getElementsByTagName)return c.getElementsByTagName(b)
}:function(b,c){
var f=c.getElementsByTagName(b);
if("*"===b){
for(var e,d=[],m=0;
e=f[m];
m++)1===e.nodeType&&d.push(e);
return d
}return f
},NAME:hd&&function(b,c){
if("undefined"!==typeof c.getElementsByName)return c.getElementsByName(name)
},
CLASS:Ub&&function(b,c,f){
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
return b[1]=b[1].replace(ka,""),b[3]=(b[4]||b[5]||"").replace(ka,""),"~="===b[2]&&(b[3]=" "+b[3]+" "),b.slice(0,4)
},CHILD:function(b){
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||E.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&E.error(b[0]),b
},PSEUDO:function(b){
var c,f;
if(Oa.CHILD.test(b[0]))return null;
if(b[3])b[2]=b[3];
else if(c=b[4])bd.test(c)&&(f=Pa(c,!0))&&(f=c.indexOf(")",c.length-f)-c.length)&&(c=c.slice(0,f),b[0]=b[0].slice(0,f)),b[2]=c;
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
var c=ac[N][b];
return c||(c=ac(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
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
var j,c;
j=b.parentNode;
if(1===f&&0===e)return!0;
if(j){
c=0;
for(j=j.firstChild;
j&&!(1===j.nodeType&&(c++,b===j));
j=j.nextSibling);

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
return e[N]?e(c):1<e.length?(f=[b,b,"",c],F.setFilters.hasOwnProperty(b.toLowerCase())?Y(function(b,j){
for(var f,d=e(b,c),m=d.length;
m--;
)f=Yb.call(b,d[m]),b[f]=!(j[f]=d[m])
}):function(b){
return e(b,0,f)
}):e
}
},pseudos:{
not:Y(function(b){
var c=[],f=[],e=mb(b.replace(Ma,"$1"));

return e[N]?Y(function(b,j,c,f){
f=e(b,null,f,[]);
for(var d=b.length;
d--;
)if(c=f[d])b[d]=!(j[d]=c)
}):function(b,j,d){
return c[0]=b,e(c,null,d,f),!f.pop()
}
}),has:Y(function(b){
return function(c){
return 0<E(b,c).length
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
return cd.test(b.nodeName)
},text:function(b){
var c,f;
return"input"===b.nodeName.toLowerCase()&&"text"===(c=b.type)&&(null==(f=b.getAttribute("type"))||f.toLowerCase()===c)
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
c,f){
return[0>f?f+c:f]
}),even:ja(function(b,c){
for(var f=0;
f<c;
f+=2)b.push(f);
return b
}),odd:ja(function(b,c){
for(var f=1;
f<c;
f+=2)b.push(f);
return b
}),lt:ja(function(b,c,f){
for(c=0>f?f+c:f;
0<=--c;
)b.push(c);
return b
}),gt:ja(function(b,c,f){
for(f=0>f?f+c:f;
++f<c;
)b.push(f);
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
var f,e,d=[],m=[];
f=b.parentNode;
e=c.parentNode;
var g=f;
if(f===e)return Na(b,c);
if(!f)return-1;
if(!e)return 1;
for(;
g;
)d.unshift(g),g=g.parentNode;
for(g=e;
g;
)m.unshift(g),g=g.parentNode;
f=d.length;
e=m.length;
for(g=0;
g<f&&g<e;
g++)if(d[g]!==m[g])return Na(d[g],m[g]);
return g===f?Na(b,m[g],-1):Na(d[g],c,1)
};
[0,0].sort(ob);
$b=!ya;
E.uniqueSort=function(b){
var c,f=1;
ya=$b;
b.sort(ob);
if(ya)for(;
c=b[f];
f++)c===b[f-1]&&b.splice(f--,1);

return b
};
E.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
mb=E.compile=function(b,c){
var f,e=[],d=[],m=bc[N][b];
if(!m){
c||(c=Pa(b));
for(f=c.length;
f--;
)m=kb(c[f]),m[N]?e.push(m):d.push(m);
var g=0<e.length,n=0<d.length,l=function(b,j,c,f,m){
var u,s,p=[],t=0,H="0",v=b&&[],x=null!=m,r=Ra,A=b||n&&F.find.TAG("*",m&&j.parentNode||j),P=xa+=null==r?1:Math.E;
for(x&&(Ra=j!==X&&j,gb=l.el);
null!=(m=A[H]);
H++){
if(n&&m){
for(u=0;
s=d[u];
u++)if(s(m,j,c)){
f.push(m);
break
}x&&(xa=P,gb=
++l.el)
}g&&((m=!s&&m)&&t--,b&&v.push(m))
}t+=H;
if(g&&H!==t){
for(u=0;
s=e[u];
u++)s(v,p,j,c);
if(b){
if(0<t)for(;
H--;
)!v[H]&&!p[H]&&(p[H]=ad.call(f));
p=Qa(p)
}pa.apply(f,p);
x&&!b&&0<p.length&&1<t+e.length&&E.uniqueSort(f)
}return x&&(xa=P,Ra=r),v
};
f=(l.el=0,g?Y(l):l);
m=bc(b,f)
}return m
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
fb=function(b,c,f,e,d){
if(!e&&!d&&(!Z||!Z.test(b))){
var m,g,n=!0,l=N;
g=c;
m=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
m=Pa(b);
(n=c.getAttribute("id"))?l=n.replace(jd,"\\$&"):c.setAttribute("id",l);
l="[id='"+l+"'] ";
for(g=m.length;
g--;
)m[g]=l+m[g].join("");
g=lb.test(b)&&c.parentNode||c;
m=m.join(",")
}if(m)try{
return pa.apply(f,qa.call(g.querySelectorAll(m),0)),f
}catch(s){

}finally{
n||c.removeAttribute("id")
}
}return id(b,c,f,e,d)
};
Ua&&
(da(function(b){
dc=Ua.call(b,"div");
try{
Ua.call(b,"[test!='']:sizzle"),Ta.push("!=",qb)
}catch(c){

}
}),Ta=RegExp(Ta.join("|")),E.matchesSelector=function(b,c){
c=c.replace(kd,"='$1']");
if(!La(b)&&!Ta.test(c)&&(!Z||!Z.test(c)))try{
var f=Ua.call(b,c);
if(f||dc||b.document&&11!==b.document.nodeType)return f
}catch(e){

}return 0<E(c,null,null,[b]).length
})
}F.pseudos.nth=F.pseudos.eq;
F.filters=Zb.prototype=F.pseudos;
F.setFilters=new Zb;
E.attr=e.attr;
e.find=E;
e.expr=E.selectors;
e.expr[":"]=e.expr.pseudos;
e.unique=
E.uniqueSort;
e.text=E.getText;
e.isXMLDoc=E.isXML;
e.contains=E.contains;
var ld=/Until$/,md=/^(?:parents|prev(?:Until|All))/,vc=/^.[^:#\[\.,]*$/,ec=e.expr.match.needsContext,nd={
children:!0,contents:!0,next:!0,prev:!0
};
e.fn.extend({
find:function(b){
var c,f,d,m,g,n,l=this;
if("string"!=typeof b)return e(b).filter(function(){
c=0;
for(f=l.length;
c<f;
c++)if(e.contains(l[c],this))return!0
});
n=this.pushStack("","find",b);
c=0;
for(f=this.length;
c<f;
c++)if(d=n.length,e.find(b,this[c],n),0<c)for(m=d;
m<n.length;
m++)for(g=
0;
g<d;
g++)if(n[g]===n[m]){
n.splice(m--,1);
break
}return n
},has:function(b){
var c,f=e(b,this),d=f.length;
return this.filter(function(){
for(c=0;
c<d;
c++)if(e.contains(this,f[c]))return!0
})
},not:function(b){
return this.pushStack(v(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(v(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?ec.test(b)?0<=e(b,this.context).index(this[0]):0<e.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var f,d=0,m=this.length,
g=[],n=ec.test(b)||"string"!=typeof b?e(b,c||this.context):0;
d<m;
d++)for(f=this[d];
f&&f.ownerDocument&&f!==c&&11!==f.nodeType;
){
if(n?-1<n.index(f):e.find.matchesSelector(f,b)){
g.push(f);
break
}f=f.parentNode
}return g=1<g.length?e.unique(g):g,this.pushStack(g,"closest",b)
},index:function(b){
return b?"string"==typeof b?e.inArray(this[0],e(b)):e.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var f="string"==typeof b?e(b,c):e.makeArray(b&&b.nodeType?
[b]:b),d=e.merge(this.get(),f);
return this.pushStack(r(f[0])||r(d[0])?d:e.unique(d))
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
return t(b,"nextSibling")
},prev:function(b){
return t(b,"previousSibling")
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
return ld.test(b)||
(d=f),d&&"string"==typeof d&&(m=e.filter(d,m)),m=1<this.length&&!nd[b]?e.unique(m):m,1<this.length&&md.test(b)&&(m=m.reverse()),this.pushStack(m,b,aa.call(arguments).join(","))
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
var xb="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",od=/ jQuery\d+="(?:null|\d+)"/g,rb=/^\s+/,fc=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,gc=/<([\w:]+)/,pd=/<tbody/i,qd=/<|&#?\w+;
/,rd=/<(?:script|style|link)/i,sd=/<(?:script|object|embed|option|style)/i,sb=RegExp("<(?:"+xb+")[\\s/>]","i"),yb=/^(?:checkbox|radio)$/,
hc=/checked\s*(?:[^=]|=\s*.checked.)/i,td=/\/(java|ecma)script/i,ud=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,V={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},ic=x(C),tb=ic.appendChild(C.createElement("div"));
V.optgroup=
V.option;
V.tbody=V.tfoot=V.colgroup=V.caption=V.thead;
V.th=V.td;
e.support.htmlSerialize||(V._default=[1,"X<div>","</div>"]);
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
if(!r(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this)
});
if(arguments.length){
var b=e.clean(arguments);
return this.pushStack(e.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!r(this[0]))return this.domManip(arguments,!1,function(b){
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
var j=this[0]||{

},d=0,m=this.length;
if(b===c)return 1===j.nodeType?j.innerHTML.replace(od,""):c;
if("string"==typeof b&&!rd.test(b)&&(e.support.htmlSerialize||!sb.test(b))&&(e.support.leadingWhitespace||!rb.test(b))&&
!V[(gc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(fc,"<$1></$2>");
try{
for(;
d<m;
d++)j=this[d]||{

},1===j.nodeType&&(e.cleanData(j.getElementsByTagName("*")),j.innerHTML=b);
j=0
}catch(g){

}
}j&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return r(this[0])?this.length?this.pushStack(e(e.isFunction(b)?b():b),"replaceWith",b):this:e.isFunction(b)?this.each(function(c){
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
var m,g,n,q=0,l=b[0],s=[],p=this.length;
if(!e.support.checkClone&&1<p&&"string"==typeof l&&hc.test(l))return this.each(function(){
e(this).domManip(b,d,f)
});
if(e.isFunction(l))return this.each(function(m){
var g=e(this);
b[0]=l.call(this,m,d?g.html():c);
g.domManip(b,d,f)
});
if(this[0]){
m=e.buildFragment(b,this,s);
n=m.fragment;

g=n.firstChild;
1===n.childNodes.length&&(n=g);
if(g){
d=d&&e.nodeName(g,"tr");
for(m=m.cacheable||p-1;
q<p;
q++)f.call(d&&e.nodeName(this[q],"table")?this[q].getElementsByTagName("tbody")[0]||this[q].appendChild(this[q].ownerDocument.createElement("tbody")):this[q],q===m?n:e.clone(n,!0,!0))
}n=g=null;
s.length&&e.each(s,function(b,c){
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
var m,g,n,q=b[0];
return d=d||C,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof q&&512>q.length&&d===C&&"<"===q.charAt(0)&&!sd.test(q)&&(e.support.checkClone||!hc.test(q))&&(e.support.html5Clone||!sb.test(q))&&(g=!0,m=e.fragments[q],n=m!==c),m||(m=d.createDocumentFragment(),e.clean(b,d,m,f),g&&(e.fragments[q]=n&&m)),{
fragment:m,cacheable:g
}
};
e.fragments={

};
e.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
e.fn[b]=function(f){
var d,m=0,g=[];
f=e(f);
var n=f.length;
d=1===this.length&&this[0].parentNode;
if((null==d||d&&11===d.nodeType&&1===d.childNodes.length)&&1===n)return f[c](this[0]),this;
for(;
m<n;
m++)d=(0<m?this.clone(!0):this).get(),e(f[m])[c](d),g=g.concat(d);
return this.pushStack(g,b,f.selector)
}
});
e.extend({
clone:function(b,c,f){
var d,g,l,q;
e.support.html5Clone||e.isXMLDoc(b)||!sb.test("<"+b.nodeName+
">")?q=b.cloneNode(!0):(tb.innerHTML=b.outerHTML,tb.removeChild(q=tb.firstChild));
if((!e.support.noCloneEvent||!e.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!e.isXMLDoc(b)){
m(b,q);
d=n(b);
g=n(q);
for(l=0;
d[l];
++l)g[l]&&m(d[l],g[l])
}if(c&&(A(b,q),f)){
d=n(b);
g=n(q);
for(l=0;
d[l];
++l)A(d[l],g[l])
}return q
},clean:function(b,c,f,d){
var m,g,n,l,p,t,v,r=c===C&&ic,A=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=C;
for(m=0;
null!=(n=b[m]);
m++)if("number"==typeof n&&(n+=""),n){
if("string"==
typeof n)if(qd.test(n)){
r=r||x(c);
t=c.createElement("div");
r.appendChild(t);
n=n.replace(fc,"<$1></$2>");
g=(gc.exec(n)||["",""])[1].toLowerCase();
l=V[g]||V._default;
p=l[0];
for(t.innerHTML=l[1]+n+l[2];
p--;
)t=t.lastChild;
if(!e.support.tbody){
p=pd.test(n);
l="table"===g&&!p?t.firstChild&&t.firstChild.childNodes:"<table>"===l[1]&&!p?t.childNodes:[];
for(g=l.length-1;
0<=g;
--g)e.nodeName(l[g],"tbody")&&!l[g].childNodes.length&&l[g].parentNode.removeChild(l[g])
}!e.support.leadingWhitespace&&rb.test(n)&&t.insertBefore(c.createTextNode(rb.exec(n)[0]),
t.firstChild);
n=t.childNodes;
t.parentNode.removeChild(t)
}else n=c.createTextNode(n);
n.nodeType?A.push(n):e.merge(A,n)
}t&&(n=t=r=null);
if(!e.support.appendChecked)for(m=0;
null!=(n=A[m]);
m++)e.nodeName(n,"input")?s(n):"undefined"!=typeof n.getElementsByTagName&&e.grep(n.getElementsByTagName("input"),s);
if(f){
b=function(b){
if(!b.type||td.test(b.type))return d?d.push(b.parentNode?b.parentNode.removeChild(b):b):f.appendChild(b)
};
for(m=0;
null!=(n=A[m]);
m++)if(!e.nodeName(n,"script")||!b(n))f.appendChild(n),
"undefined"!=typeof n.getElementsByTagName&&(v=e.grep(e.merge([],n.getElementsByTagName("script")),b),A.splice.apply(A,[m+1,0].concat(v)),m+=v.length)
}return A
},cleanData:function(b,c){
for(var f,d,m,g,n=0,l=e.expando,s=e.cache,p=e.support.deleteExpando,t=e.event.special;
null!=(m=b[n]);
n++)if(c||e.acceptData(m))if(f=(d=m[l])&&s[d]){
if(f.events)for(g in f.events)t[g]?e.event.remove(m,g):e.removeEvent(m,g,f.handle);
s[d]&&(delete s[d],p?delete m[l]:m.removeAttribute?m.removeAttribute(l):m[l]=null,e.deletedIds.push(d))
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
var c=b(C);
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
return e.access(this,function(b,j,d){
return d!==c?e.style(b,j,d):e.css(b,j)
},b,d,1<arguments.length)
},show:function(){
return L(this,!0)
},hide:function(){
return L(this)
},toggle:function(b,c){
var f="boolean"==typeof b;
return e.isFunction(b)&&e.isFunction(c)?Ad.apply(this,arguments):this.each(function(){
(f?b:M(this))?e(this).show():
e(this).hide()
})
}
});
e.extend({
cssHooks:{
opacity:{
get:function(b,c){
if(c){
var e=R(b,"opacity");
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
var g,n,l,s=e.camelCase(d),p=b.style;
d=e.cssProps[s]||(e.cssProps[s]=P(p,s));
l=e.cssHooks[d]||e.cssHooks[s];
if(f===c)return l&&"get"in l&&(g=l.get(b,
!1,m))!==c?g:p[d];
n=typeof f;
"string"===n&&(g=yd.exec(f))&&(f=(g[1]+1)*g[2]+parseFloat(e.css(b,d)),n="number");
if(!(null==f||"number"===n&&isNaN(f)))if("number"===n&&!e.cssNumber[s]&&(f+="px"),!l||!("set"in l)||(f=l.set(b,f,m))!==c)try{
p[d]=f
}catch(t){

}
}
},css:function(b,d,f,m){
var g,n,l,s=e.camelCase(d);
return d=e.cssProps[s]||(e.cssProps[s]=P(b.style,s)),l=e.cssHooks[d]||e.cssHooks[s],l&&"get"in l&&(g=l.get(b,!0,m)),g===c&&(g=R(b,d)),"normal"===g&&d in kc&&(g=kc[d]),f||m!==c?(n=parseFloat(g),f||
e.isNumeric(n)?n||0:g):g
},swap:function(b,c,e){
var d,m={

};
for(d in c)m[d]=b.style[d],b.style[d]=c[d];
e=e.call(b);
for(d in c)b.style[d]=m[d];
return e
}
});
b.getComputedStyle?R=function(c,d){
var f,m,g,n,l=b.getComputedStyle(c,null),s=c.style;
return l&&(f=l[d],""===f&&!e.contains(c.ownerDocument,c)&&(f=e.style(c,d)),za.test(f)&&jc.test(d)&&(m=s.width,g=s.minWidth,n=s.maxWidth,s.minWidth=s.maxWidth=s.width=f,f=l.width,s.width=m,s.minWidth=g,s.maxWidth=n)),f
}:C.documentElement.currentStyle&&(R=function(b,
c){
var e,d,m=b.currentStyle&&b.currentStyle[c],g=b.style;
return null==m&&g&&g[c]&&(m=g[c]),za.test(m)&&!wd.test(c)&&(e=g.left,d=b.runtimeStyle&&b.runtimeStyle.left,d&&(b.runtimeStyle.left=b.currentStyle.left),g.left="fontSize"===c?"1em":m,m=g.pixelLeft+"px",g.left=e,d&&(b.runtimeStyle.left=d)),""===m?"auto":m
});
e.each(["height","width"],function(b,c){
e.cssHooks[c]={
get:function(b,j,d){
if(j)return 0===b.offsetWidth&&xd.test(R(b,"display"))?e.swap(b,zd,function(){
return K(b,c,d)
}):K(b,c,d)
},set:function(b,
j,d){
return D(b,j,d?Ya(b,c,d,e.support.boxSizing&&"border-box"===e.css(b,"boxSizing")):0)
}
}
});
e.support.opacity||(e.cssHooks.opacity={
get:function(b,c){
return vd.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var f=b.style,d=b.currentStyle,m=e.isNumeric(c)?"alpha(opacity="+100*c+")":"",g=d&&d.filter||f.filter||"";
f.zoom=1;
if(!(1<=c&&""===e.trim(g.replace(ub,""))&&f.removeAttribute&&(f.removeAttribute("filter"),d&&!d.filter)))f.filter=
ub.test(g)?g.replace(ub,m):g+" "+m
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
get:function(b,j){
if(j){
var d=R(b,c);
return za.test(d)?e(b).position()[c]+"px":d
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
expand:function(e){
var d="string"==typeof e?e.split(" "):[e],m={

};
for(e=0;
4>e;
e++)m[b+fa[e]+c]=d[e]||d[e-2]||d[0];
return m
}
};
jc.test(b)||(e.cssHooks[b+c].set=D)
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
var f,m=[],g=function(b,c){
c=e.isFunction(c)?c():null==c?"":c;
m[m.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=e.ajaxSettings&&e.ajaxSettings.traditional);
if(e.isArray(b)||b.jquery&&!e.isPlainObject(b))e.each(b,function(){
g(this.name,this.value)
});
else for(f in b)Q(f,b[f],d,g);
return m.join("&").replace(Bd,"+")
};
var ra,la,Ed=/#.*$/,Fd=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Gd=/^(?:GET|HEAD)$/,Hd=/^\/\//,mc=/\?/,Id=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Jd=/([?&])_=[^&]*/,nc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,oc=e.fn.load,$a={

},pc={

},qc=["*/"]+["*"];
try{
la=zc.href
}catch(Sd){
la=C.createElement("a"),la.href="",la=la.href
}ra=nc.exec(la.toLowerCase())||[];
e.fn.load=function(b,d,f){
if("string"!=typeof b&&oc)return oc.apply(this,arguments);
if(!this.length)return this;
var m,g,n,l=this,s=b.indexOf(" ");
return 0<=s&&(m=b.slice(s,b.length),b=b.slice(0,s)),e.isFunction(d)?(f=d,d=c):d&&"object"==typeof d&&(g="POST"),e.ajax({
url:b,type:g,dataType:"html",
data:d,complete:function(b,c){
f&&l.each(f,n||[b.responseText,c,b])
}
}).done(function(b){
n=arguments;
l.html(m?e("<div>").append(b.replace(Id,"")).find(m):b)
}),this
};
e.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
e.fn[c]=function(b){
return this.on(c,b)
}
});
e.each(["get","post"],function(b,d){
e[d]=function(b,j,m,g){
return e.isFunction(j)&&(g=g||m,m=j,j=c),e.ajax({
type:d,url:b,data:j,success:m,dataType:g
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
function f(b,d,j,f){
var n,p,u,v,H,D=d;
if(2!==E){
E=2;
s&&clearTimeout(s);
l=c;
g=f||"";
G.readyState=0<b?4:0;
if(j){
v=r;
f=G;
var L,S,ba,K,I=v.contents,F=v.dataTypes,Q=v.responseFields;
for(S in Q)S in j&&(f[Q[S]]=j[S]);
for(;
"*"===F[0];
)F.shift(),
L===c&&(L=v.mimeType||f.getResponseHeader("content-type"));
if(L)for(S in I)if(I[S]&&I[S].test(L)){
F.unshift(S);
break
}if(F[0]in j)ba=F[0];
else{
for(S in j){
if(!F[0]||v.converters[S+" "+F[0]]){
ba=S;
break
}K||(K=S)
}ba=ba||K
}v=j=ba?(ba!==F[0]&&F.unshift(ba),j[ba]):void 0
}if(200<=b&&300>b||304===b)if(r.ifModified&&(H=G.getResponseHeader("Last-Modified"),H&&(e.lastModified[m]=H),H=G.getResponseHeader("Etag"),H&&(e.etag[m]=H)),304===b)D="notmodified",n=!0;
else{
var J;
a:{
n=r;
p=v;
var N,D=n.dataTypes.slice();

j=D[0];
L={

};
S=0;
n.dataFilter&&(p=n.dataFilter(p,n.dataType));
if(D[1])for(J in n.converters)L[J.toLowerCase()]=n.converters[J];
for(;
u=D[++S];
)if("*"!==u){
if("*"!==j&&j!==u){
J=L[j+" "+u]||L["* "+u];
if(!J)for(N in L)if(H=N.split(" "),H[1]===u&&(J=L[j+" "+H[0]]||L["* "+H[0]])){
!0===J?J=L[N]:!0!==L[N]&&(u=H[0],D.splice(S--,0,u));
break
}if(!0!==J)if(J&&n["throws"])p=J(p);
else try{
p=J(p)
}catch(O){
J={
state:"parsererror",error:J?O:"No conversion from "+j+" to "+u
};
break a
}
}j=u
}J={
state:"success",data:p
}
}n=
J;
D=n.state;
p=n.data;
u=n.error;
n=!u
}else if(u=D,!D||b)D="error",0>b&&(b=0);
G.status=b;
G.statusText=(d||D)+"";
n?P.resolveWith(x,[p,D,G]):P.rejectWith(x,[G,D,u]);
G.statusCode(C);
C=c;
t&&A.trigger("ajax"+(n?"Success":"Error"),[G,r,n?p:u]);
M.fireWith(x,[G,D]);
t&&(A.trigger("ajaxComplete",[G,r]),--e.active||e.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var m,g,n,l,s,p,t,v,r=e.ajaxSetup({

},d),x=r.context||r,A=x!==r&&(x.nodeType||x instanceof e)?e(x):e.event,P=e.Deferred(),M=e.Callbacks("once memory"),
C=r.statusCode||{

},D={

},L={

},E=0,K="canceled",G={
readyState:0,setRequestHeader:function(b,c){
if(!E){
var e=b.toLowerCase();
b=L[e]=L[e]||b;
D[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===E?g:null
},getResponseHeader:function(b){
var e;
if(2===E){
if(!n)for(n={

};
e=Fd.exec(g);
)n[e[1].toLowerCase()]=e[2];
e=n[b.toLowerCase()]
}return e===c?null:e
},overrideMimeType:function(b){
return E||(r.mimeType=b),this
},abort:function(b){
return b=b||K,l&&l.abort(b),f(0,b),this
}
};
P.promise(G);
G.success=G.done;

G.error=G.fail;
G.complete=M.add;
G.statusCode=function(b){
if(b){
var c;
if(2>E)for(c in b)C[c]=[C[c],b[c]];
else c=b[G.status],G.always(c)
}return this
};
r.url=((b||r.url)+"").replace(Ed,"").replace(Hd,ra[1]+"//");
r.dataTypes=e.trim(r.dataType||"*").toLowerCase().split(ga);
null==r.crossDomain&&(p=nc.exec(r.url.toLowerCase())||!1,r.crossDomain=p&&p.join(":")+(p[3]?"":"http:"===p[1]?80:443)!==ra.join(":")+(ra[3]?"":"http:"===ra[1]?80:443));
r.data&&r.processData&&"string"!=typeof r.data&&(r.data=e.param(r.data,
r.traditional));
oa($a,r,d,G);
if(2===E)return G;
t=r.global;
r.type=r.type.toUpperCase();
r.hasContent=!Gd.test(r.type);
t&&0===e.active++&&e.event.trigger("ajaxStart");
if(!r.hasContent&&(r.data&&(r.url+=(mc.test(r.url)?"&":"?")+r.data,delete r.data),m=r.url,!1===r.cache)){
p=e.now();
var I=r.url.replace(Jd,"$1_="+p);
r.url=I+(I===r.url?(mc.test(r.url)?"&":"?")+"_="+p:"")
}(r.data&&r.hasContent&&!1!==r.contentType||d.contentType)&&G.setRequestHeader("Content-Type",r.contentType);
r.ifModified&&(m=m||r.url,
e.lastModified[m]&&G.setRequestHeader("If-Modified-Since",e.lastModified[m]),e.etag[m]&&G.setRequestHeader("If-None-Match",e.etag[m]));
G.setRequestHeader("Accept",r.dataTypes[0]&&r.accepts[r.dataTypes[0]]?r.accepts[r.dataTypes[0]]+("*"!==r.dataTypes[0]?", "+qc+";
 q=0.01":""):r.accepts["*"]);
for(v in r.headers)G.setRequestHeader(v,r.headers[v]);
if(!r.beforeSend||!1!==r.beforeSend.call(x,G,r)&&2!==E){
K="abort";
for(v in{
success:1,error:1,complete:1
})G[v](r[v]);
if(l=oa(pc,r,d,G)){
G.readyState=1;
t&&A.trigger("ajaxSend",
[G,r]);
r.async&&0<r.timeout&&(s=setTimeout(function(){
G.abort("timeout")
},r.timeout));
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
var rc=[],Kd=/\?/,Wa=/(=)\?(?=&|$)|\?\?/,Ld=e.now();
e.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var b=rc.pop()||e.expando+"_"+Ld++;
return this[b]=!0,b
}
});
e.ajaxPrefilter("json jsonp",function(d,m,f){
var g,n,l,s=d.data,p=d.url,t=!1!==d.jsonp,r=t&&Wa.test(p),
v=t&&!r&&"string"==typeof s&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Wa.test(s);
if("jsonp"===d.dataTypes[0]||r||v)return g=d.jsonpCallback=e.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,n=b[g],r?d.url=p.replace(Wa,"$1"+g):v?d.data=s.replace(Wa,"$1"+g):t&&(d.url+=(Kd.test(p)?"&":"?")+d.jsonp+"="+g),d.converters["script json"]=function(){
return l||e.error(g+" was not called"),l[0]
},d.dataTypes[0]="json",b[g]=function(){
l=arguments
},f.always(function(){
b[g]=
n;
d[g]&&(d.jsonpCallback=m.jsonpCallback,rc.push(g));
l&&e.isFunction(n)&&n(l[0]);
l=n=c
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
C.head||C.getElementsByTagName("head")[0]||C.documentElement;
return{
send:function(m,g){
e=C.createElement("script");
e.async="async";
b.scriptCharset&&(e.charset=b.scriptCharset);
e.src=b.url;
e.onload=e.onreadystatechange=function(b,j){
if(j||!e.readyState||/loaded|complete/.test(e.readyState))e.onload=e.onreadystatechange=null,d&&e.parentNode&&d.removeChild(e),e=c,j||g(200,"success")
};
d.insertBefore(e,d.firstChild)
},abort:function(){
e&&e.onload(0,1)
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
}catch(e){

}c=void 0
}return c
}:Ab;
var wb=e.ajaxSettings.xhr();
e.extend(e.support,{
ajax:!!wb,cors:!!wb&&"withCredentials"in wb
});
e.support.ajax&&e.ajaxTransport(function(d){
if(!d.crossDomain||e.support.cors){
var m;
return{
send:function(f,g){
var n,l,s=d.xhr();
d.username?s.open(d.type,d.url,d.async,d.username,d.password):s.open(d.type,d.url,d.async);
if(d.xhrFields)for(l in d.xhrFields)s[l]=
d.xhrFields[l];
d.mimeType&&s.overrideMimeType&&s.overrideMimeType(d.mimeType);
!d.crossDomain&&!f["X-Requested-With"]&&(f["X-Requested-With"]="XMLHttpRequest");
try{
for(l in f)s.setRequestHeader(l,f[l])
}catch(p){

}s.send(d.hasContent&&d.data||null);
m=function(b,f){
var l,p,t,r,v;
try{
if(m&&(f||4===s.readyState))if(m=c,n&&(s.onreadystatechange=e.noop,vb&&delete sa[n]),f)4!==s.readyState&&s.abort();
else{
l=s.status;
t=s.getAllResponseHeaders();
r={

};
(v=s.responseXML)&&v.documentElement&&(r.xml=v);
try{
r.text=
s.responseText
}catch(x){

}try{
p=s.statusText
}catch(A){
p=""
}!l&&d.isLocal&&!d.crossDomain?l=r.text?200:404:1223===l&&(l=204)
}
}catch(P){
f||g(-1,P)
}r&&g(l,p,r,t)
};
d.async?4===s.readyState?setTimeout(m,0):(n=++Md,vb&&(sa||(sa={

},e(b).unload(vb)),sa[n]=m),s.onreadystatechange=m):m()
},abort:function(){
m&&m(0,1)
}
}
}
});
var Ba,Xa,Nd=/^(?:toggle|show|hide)$/,Od=RegExp("^(?:([-+])=|)("+Fa+")([a-z%]*)$","i"),Pd=/queueHooks$/,Ca=[function(b,c,d){
var m,g,n,l,s,p,t=this,r=b.style,v={

},x=[],A=b.nodeType&&M(b);
d.queue||
(s=e._queueHooks(b,"fx"),null==s.unqueued&&(s.unqueued=0,p=s.empty.fire,s.empty.fire=function(){
s.unqueued||p()
}),s.unqueued++,t.always(function(){
t.always(function(){
s.unqueued--;
e.queue(b,"fx").length||s.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[r.overflow,r.overflowX,r.overflowY],"inline"===e.css(b,"display")&&"none"===e.css(b,"float")&&(!e.support.inlineBlockNeedsLayout||"inline"===J(b.nodeName)?r.display="inline-block":r.zoom=1));
d.overflow&&(r.overflow="hidden",
e.support.shrinkWrapBlocks||t.done(function(){
r.overflow=d.overflow[0];
r.overflowX=d.overflow[1];
r.overflowY=d.overflow[2]
}));
for(m in c)g=c[m],Nd.exec(g)&&(delete c[m],g!==(A?"hide":"show")&&x.push(m));
if(g=x.length){
n=e._data(b,"fxshow")||e._data(b,"fxshow",{

});
A?e(b).show():t.done(function(){
e(b).hide()
});
t.done(function(){
var c;
e.removeData(b,"fxshow",!0);
for(c in v)e.style(b,c,v[c])
});
for(m=0;
m<g;
m++)c=x[m],l=t.createTween(c,A?n[c]:0),v[c]=n[c]||e.style(b,c),c in n||(n[c]=l.start,A&&(l.end=l.start,
l.start="width"===c||"height"===c?1:0))
}
}],ua={
"*":[function(b,c){
var d,m,g=this.createTween(b,c),n=Od.exec(c),l=g.cur(),s=+l||0,p=1,t=20;
if(n){
d=+n[2];
m=n[3]||(e.cssNumber[b]?"":"px");
if("px"!==m&&s){
s=e.css(g.elem,b,!0)||d||1;
do p=p||".5",s/=p,e.style(g.elem,b,s+m);
while(p!==(p=g.cur()/l)&&1!==p&&--t)
}g.unit=m;
g.start=s;
g.end=n[1]?s+(n[1]+1)*d:d
}return g
}]
};
e.Animation=e.extend(Cb,{
tweener:function(b,c){
e.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,m=0,g=b.length;
m<g;
m++)d=b[m],ua[d]=ua[d]||
[],ua[d].unshift(c)
},prefilter:function(b,c){
c?Ca.unshift(b):Ca.push(b)
}
});
e.Tween=T;
T.prototype={
constructor:T,init:function(b,c,d,m,g,n){
this.elem=b;
this.prop=d;
this.easing=g||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=m;
this.unit=n||(e.cssNumber[d]?"":"px")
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
e.fn[c]=function(m,g,n){
return null==m||"boolean"==typeof m||!b&&e.isFunction(m)&&e.isFunction(g)?d.apply(this,arguments):this.animate(Da(c,!0),m,g,n)
}
});
e.fn.extend({
fadeTo:function(b,c,d,e){
return this.filter(M).css("opacity",
0).show().end().animate({
opacity:c
},b,d,e)
},animate:function(b,c,d,m){
var g=e.isEmptyObject(b),n=e.speed(c,d,m);
c=function(){
var c=Cb(this,e.extend({

},b),n);
g&&c.stop(!0)
};
return g||!1===n.queue?this.each(c):this.queue(n.queue,c)
},stop:function(b,d,f){
var m=function(b){
var c=b.stop;
delete b.stop;
c(f)
};
return"string"!=typeof b&&(f=d,d=b,b=c),d&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,d=null!=b&&b+"queueHooks",g=e.timers,n=e._data(this);
if(d)n[d]&&n[d].stop&&m(n[d]);
else for(d in n)n[d]&&
n[d].stop&&Pd.test(d)&&m(n[d]);
for(d=g.length;
d--;
)g[d].elem===this&&(null==b||g[d].queue===b)&&(g[d].anim.stop(f),c=!1,g.splice(d,1));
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
var d,f,m,g,n,l,s,p={
top:0,left:0
},t=this[0],r=t&&t.ownerDocument;
if(r)return(f=r.body)===t?e.offset.bodyOffset(t):(d=r.documentElement,e.contains(d,t)?("undefined"!=typeof t.getBoundingClientRect&&(p=t.getBoundingClientRect()),m=Db(r),g=d.clientTop||f.clientTop||0,n=d.clientLeft||f.clientLeft||0,l=m.pageYOffset||d.scrollTop,s=m.pageXOffset||d.scrollLeft,{
top:p.top+l-g,left:p.left+s-n
}):p)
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
var g=e(b),n=g.offset(),l=e.css(b,"top"),s=e.css(b,"left"),p={

},t={

},r,v;
("absolute"===m||"fixed"===m)&&-1<e.inArray("auto",[l,s])?(t=g.position(),r=t.top,v=t.left):(r=parseFloat(l)||0,v=parseFloat(s)||0);
e.isFunction(c)&&(c=c.call(b,d,n));
null!=
c.top&&(p.top=c.top-n.top+r);
null!=c.left&&(p.left=c.left-n.left+v);
"using"in c?c.using.call(b,p):g.css(p)
}
};
e.fn.extend({
position:function(){
if(this[0]){
var b=this[0],c=this.offsetParent(),d=this.offset(),m=sc.test(c[0].nodeName)?{
top:0,left:0
}:c.offset();
return d.top-=parseFloat(e.css(b,"marginTop"))||0,d.left-=parseFloat(e.css(b,"marginLeft"))||0,m.top+=parseFloat(e.css(c[0],"borderTopWidth"))||0,m.left+=parseFloat(e.css(c[0],"borderLeftWidth"))||0,{
top:d.top-m.top,left:d.left-m.left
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
e.fn[b]=function(m){
return e.access(this,function(b,m,j){
var g=Db(b);
if(j===c)return g?d in g?g[d]:g.document.documentElement[m]:b[m];
g?g.scrollTo(f?e(g).scrollLeft():j,f?j:e(g).scrollTop()):b[m]=j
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
var n=arguments.length&&(f||"boolean"!=typeof m),l=f||(!0===m||!0===g?"margin":"border");
return e.access(this,function(d,f,m){
var g;
return e.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(g=d.documentElement,Math.max(d.body["scroll"+b],g["scroll"+b],d.body["offset"+b],g["offset"+b],g["client"+b])):m===c?e.css(d,f,m,l):e.style(d,f,m,l)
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
var g=c[d].split("=");
if(decodeURIComponent(g[0])==b)return decodeURIComponent(g[1])
}
}this.jukebox={

};

jukebox.Player=function(b,c){
this.id=++jukebox.__jukeboxId;
this.origin=c||null;
this.settings={

};
for(var d in this.defaults)this.settings[d]=this.defaults[d];
if("[object Object]"===Object.prototype.toString.call(b))for(var g in b)this.settings[g]=b[g];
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

},g;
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
for(g in this.HTML5API)this[g]=this.HTML5API[g];
1<d.channels?!0===c.autoplay?this.context.autoplay=!0:void 0!==c.spritemap[c.autoplay]&&this.play(c.autoplay):1===d.channels&&void 0!==c.spritemap[c.autoplay]&&(this.backgroundMusic=c.spritemap[c.autoplay],this.backgroundMusic.started=Date.now?
Date.now():+new Date,this.play(c.autoplay));
1==d.channels&&!0!==c.canPlayBackground&&(window.addEventListener("pagehide",function(){
null!==b.isPlaying&&(b.pause(),b.__wasAutoPaused=!0)
}),window.addEventListener("pageshow",function(){
b.__wasAutoPaused&&(b.resume(),delete b._wasAutoPaused)
}))
}else if(!0===d.flashaudio){
for(g in this.FLASHAPI)this[g]=this.FLASHAPI[g];
d=["id=jukebox-flashstream-"+this.id,"autoplay="+c.autoplay,"file="+window.encodeURIComponent(this.resource)];
this.__initFlashContext(d);

!0===c.autoplay?this.play(0):c.spritemap[c.autoplay]&&this.play(c.autoplay)
}else throw"Your Browser does not support Flash Audio or HTML5 Audio.";

},__initFlashContext:function(b){
var c,d=this.settings.flashMediaElement,g,l={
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
for(g in l)b=document.createElement("param"),b.setAttribute("name",g),b.setAttribute("value",l[g]),p.appendChild(b);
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
for(g in l)c.setAttribute(g,l[g]);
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
var d=this.settings.spritemap,g;
if(void 0!==d[b])g=d[b].start;
else if("number"===typeof b){
g=b;
for(var l in d)if(g>=d[l].start&&g<=
d[l].end){
b=l;
break
}
}void 0!==g&&"[object Object]"===Object.prototype.toString.call(d[b])&&(this.isPlaying=this.settings.spritemap[b],this.context.play&&this.context.play(),this.wasReady=this.setCurrentTime(g))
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
d,g,l=0,p=c.length;
l<p;
l++)if(g=c[l].e,c[l].m.length&&"object"===typeof c[l].m)for(var r=0,t=c[l].m.length;
r<t;
r++)if(d=c[l].m[r],""!==b.canPlayType(d)){
this.codecs[g]=d;
break
}else this.codecs[g]||(this.codecs[g]=!1);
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
var g=this.__clones[d];
if(null===g.isPlaying&&g.origin===b)return g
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
var g=b[c],l=g.match(/\.([^\.]*)$/)[1];

if(l&&this.codecs[l])return g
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

},c=null,d=!0,g=!1;
if("undefined"!==typeof AudioContext)c=new AudioContext;
else if("undefined"!==typeof webkitAudioContext)c=new webkitAudioContext;
else if("undefined"!==typeof Audio){
d=!1;
try{
new Audio
}catch(l){
g=!0
}
}else d=!1,g=!0;
if(d){
var p="undefined"===typeof c.createGain?c.createGainNode():c.createGain();
p.gain.value=1;
p.connect(c.destination)
}var r=function(){
this._volume=1;
this._muted=!1;
this.usingWebAudio=d;
this.noAudio=g;
this._howls=[]
};
r.prototype={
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
!1===this._howls[c]._webAudio)for(var g=0;
g<this._howls[c]._audioNode.length;
g++)this._howls[c]._audioNode[g].muted=b
}
};
var t=new r,r=null;
if(!g)var r=new Audio,v={
mp3:!!r.canPlayType("audio/mpeg;
").replace(/^no$/,""),opus:!!r.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!r.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!r.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,""),m4a:!!(r.canPlayType("audio/x-m4a;
")||r.canPlayType("audio/aac;
")).replace(/^no$/,
""),mp4:!!(r.canPlayType("audio/x-mp4;
")||r.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!r.canPlayType('audio/webm;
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
t._howls.push(this);
this.load()
};
x.prototype={
load:function(){
var d=this,n=null;
if(!g){
for(var l=0;
l<d._urls.length;
l++){
var p,r;
if(d._format)p=d._format;
else if(r=d._urls[l].toLowerCase().split("?")[0],p=
(p=r.match(/.+\.([^?]+)(\?|$)/))&&2<=p.length?p:r.match(/data\:audio\/([^?]+);
/))p=p[1];
else{
d.on("loaderror");
return
}if(v[p]){
n=d._urls[l];
break
}
}if(n){
d._src=n;
if(d._webAudio){
var x=n;
if(x in b)d._duration=b[x].duration,A(d);
else{
var D=new XMLHttpRequest;
D.open("GET",x,!0);
D.responseType="arraybuffer";
D.onload=function(){
c.decodeAudioData(D.response,function(c){
c&&(b[x]=c,A(d,c))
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
}catch(Ya){
D.onerror()
}
}
}else{
var K=new Audio;
d._audioNode.push(K);
K.src=n;
K._pos=0;
K.preload="auto";
K.volume=t._muted?0:d._volume*t.volume();
b[n]=d;
var J=function(){
d._duration=Math.ceil(10*K.duration)/10;
0===Object.getOwnPropertyNames(d._sprite).length&&(d._sprite={
_default:[0,1E3*d._duration]
});
d._loaded||(d._loaded=!0,d.on("load"));
d._autoplay&&d.play();
K.removeEventListener("canplaythrough",J,!1)
};
K.addEventListener("canplaythrough",J,!1);
K.load()
}return d
}
}d.on("loaderror")
},
urls:function(b){
return b?(this.stop(),this._urls="string"===typeof b?[b]:b,this._loaded=!1,this.load(),this):this._urls
},play:function(d,g){
var l=this;
"function"===typeof d&&(g=d);
if(!d||"function"===typeof d)d="_default";
if(!l._loaded)return l.on("load",function(){
l.play(d,g)
}),l;
if(!l._sprite[d])return"function"===typeof g&&g(),l;
l._inactiveNode(function(p){
p._sprite=d;
var r=0<p._pos?p._pos:l._sprite[d][0]/1E3,v=l._sprite[d][1]/1E3-p._pos,x=!(!l._loop&&!l._sprite[d][2]),A="string"===typeof g?g:
Math.round(Date.now()*Math.random())+"",K,J={
id:A,sprite:d,loop:x
};
K=setTimeout(function(){
!l._webAudio&&x&&l.stop(J.id,J.timer).play(d,J.id);
l._webAudio&&!x&&(l._nodeById(J.id).paused=!0,l._nodeById(J.id)._pos=0);
!l._webAudio&&!x&&l.stop(J.id,J.timer);
l.on("end",A)
},1E3*v);
l._onendTimer.push(K);
J.timer=l._onendTimer[l._onendTimer.length-1];
if(l._webAudio){
K=l._sprite[d][0]/1E3;
var Q=l._sprite[d][1]/1E3;
p.id=A;
p.paused=!1;
K=[x,K,Q];
Q=l._nodeById(A);
Q.bufferSource=c.createBufferSource();
Q.bufferSource.buffer=
b[l._src];
Q.bufferSource.connect(Q.panner);
Q.bufferSource.loop=K[0];
K[0]&&(Q.bufferSource.loopStart=K[1],Q.bufferSource.loopEnd=K[1]+K[2]);
Q.bufferSource.playbackRate.value=l._rate;
l._playStart=c.currentTime;
p.gain.value=l._volume;
"undefined"===typeof p.bufferSource.start?p.bufferSource.noteGrainOn(0,r,v):p.bufferSource.start(0,r,v)
}else if(4===p.readyState)p.id=A,p.currentTime=r,p.muted=t._muted,p.volume=l._volume*t.volume(),setTimeout(function(){
p.play()
},0);
else{
l._clearEndTimer(K);
var Aa=d,oa=
g,ta=function(){
l.play(Aa,oa);
p.removeEventListener("canplaythrough",ta,!1)
};
p.addEventListener("canplaythrough",ta,!1);
return l
}l.on("play");
"function"===typeof g&&g(A);
return l
});
return l
},pause:function(b,c){
var d=this;
if(!d._loaded)return d.on("play",function(){
d.pause(b)
}),d;
d._clearEndTimer(c||0);
var g=b?d._nodeById(b):d._activeNode();
if(g)if(g._pos=d.pos(null,b),d._webAudio){
if(!g.bufferSource||g.paused)return d;
g.paused=!0;
"undefined"===typeof g.bufferSource.stop?g.bufferSource.noteOff(0):
g.bufferSource.stop(0)
}else g.pause();
d.on("pause");
return d
},stop:function(b,c){
var d=this;
if(!d._loaded)return d.on("play",function(){
d.stop(b)
}),d;
d._clearEndTimer(c||0);
var g=b?d._nodeById(b):d._activeNode();
if(g)if(g._pos=0,d._webAudio){
if(!g.bufferSource||g.paused)return d;
g.paused=!0;
"undefined"===typeof g.bufferSource.stop?g.bufferSource.noteOff(0):g.bufferSource.stop(0)
}else g.pause(),g.currentTime=0;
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
var g=c?d._nodeById(c):d._activeNode();
g&&(d._webAudio?g.gain.value=b:g.volume=
b*t.volume());
return d
}return d._volume
},loop:function(b){
return"boolean"===typeof b?(this._loop=b,this):this._loop
},sprite:function(b){
return"object"===typeof b?(this._sprite=b,this):this._sprite
},pos:function(b,d){
var g=this;
if(!g._loaded)return g.on("load",function(){
g.pos(b)
}),"number"===typeof b?g:g._pos||0;
b=parseFloat(b);
var l=d?g._nodeById(d):g._activeNode();
if(l)return 0<=b?(g.pause(d),l._pos=b,g.play(l._sprite,d),g):g._webAudio?l._pos+(c.currentTime-g._playStart):l.currentTime;
if(0<=b)return g;

for(l=0;
l<g._audioNode.length;
l++)if(g._audioNode[l].paused&&4===g._audioNode[l].readyState)return g._webAudio?g._audioNode[l]._pos:g._audioNode[l].currentTime
},pos3d:function(b,c,d,g){
var l=this;
c="undefined"===typeof c||!c?0:c;
d="undefined"===typeof d||!d?-0.5:d;
if(!l._loaded)return l.on("play",function(){
l.pos3d(b,c,d,g)
}),l;
if(0<=b||0>b){
if(l._webAudio){
var p=g?l._nodeById(g):l._activeNode();
p&&(l._pos3d=[b,c,d],p.panner.setPosition(b,c,d))
}
}else return l._pos3d;
return l
},fade:function(b,c,d,
g,l){
var p=this,t=Math.abs(b-c),r=b>c?"down":"up",t=t/0.01,v=d/t;
if(!p._loaded)return p.on("load",function(){
p.fade(b,c,d,g,l)
}),p;
p.volume(b,l);
for(var x=1;
x<=t;
x++)(function(){
var b=Math.round(1E3*(p._volume+("up"===r?0.01:-0.01)*x))/1E3;
setTimeout(function(){
p.volume(b,l);
b===c&&g&&g()
},v*x)
})()
},fadeIn:function(b,c,d){
return this.volume(0).play().fade(0,b,c,d)
},fadeOut:function(b,c,d,g){
var l=this;
return l.fade(l._volume,b,c,function(){
d&&d();
l.pause(g);
l.on("end")
},g)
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
var g;
this._webAudio?(g=this._setupAudioNode(),
b(g)):(this.load(),g=this._audioNode[this._audioNode.length-1],g.addEventListener("loadedmetadata",function(){
b(g)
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
else for(var g=0;
g<d.length;
g++)c?
d[g].call(this,c):d[g].call(this);
return this
},off:function(b,c){
for(var d=this["_on"+b],g=c.toString(),l=0;
l<d.length;
l++)if(g===d[l].toString()){
d.splice(l,1);
break
}return this
},unload:function(){
for(var c=this._audioNode,d=0;
d<this._audioNode.length;
d++)c[d].paused||this.stop(c[d].id),this._webAudio?c[d].disconnect(0):c[d].src="";
c=t._howls.indexOf(this);
null!==c&&0<=c&&t._howls.splice(c,1);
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
Howler:t,Howl:x
}
});
"undefined"!==typeof exports&&(exports.Howler=t,exports.Howl=x);
window.Howler=t;
window.Howl=x
})();

(function(b){
Number.prototype.map=function(b,c,d,g){
return d+(g-d)*((this-b)/(c-b))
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
var c=Array.prototype.slice.call(arguments,1),d=this,g=function(){

},m=function(){
return d.apply(this instanceof g&&b?
this:b,c.concat(Array.prototype.slice.call(arguments)))
};
g.prototype=this.prototype;
m.prototype=new g;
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
if(b instanceof Array)for(var c=[],d=0,g=b.length;
d<g;
d++)c[d]=ig.copy(b[d]);
else for(d in c={

},b)c[d]=ig.copy(b[d]);
return c
},merge:function(b,c){
for(var d in c){
var g=c[d];
if("object"!=typeof g||g instanceof HTMLElement||g instanceof ig.Class||null===g)b[d]=g;
else{
if(!b[d]||"object"!=typeof b[d])b[d]=g instanceof Array?[]:{

};
ig.merge(b[d],g)
}
}return b
},ksort:function(b){
if(!b||"object"!=typeof b)return[];
var c=[],d=[],g;
for(g in b)c.push(g);

c.sort();
for(g=0;
g<c.length;
g++)d.push(b[c[g]]);
return d
},setVendorAttribute:function(b,c,d){
var g=c.charAt(0).toUpperCase()+c.substr(1);
b[c]="undefined"!==typeof b.imageSmoothingEnabled?b["ms"+g]=b["moz"+g]=b["o"+g]=d:b["ms"+g]=b["moz"+g]=b["webkit"+g]=b["o"+g]=d
},getVendorAttribute:function(b,c){
var d=c.charAt(0).toUpperCase()+c.substr(1);
return"undefined"!==typeof b.imageSmoothingEnabled?b[c]||b["ms"+d]||b["moz"+d]||b["o"+d]:b[c]||b["ms"+d]||b["moz"+d]||b["webkit"+d]||b["o"+d]
},normalizeVendorAttribute:function(b,
c){
var d=ig.getVendorAttribute(b,c);
!b[c]&&d&&(b[c]=d)
},getImagePixels:function(b,c,d,g,m){
var l=ig.$new("canvas");
l.width=b.width;
l.height=b.height;
var p=l.getContext("2d");
ig.System.SCALE.CRISP(l,p);
var r=ig.getVendorAttribute(p,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(p,"getImageDataHD");
var M=b.width/r,L=b.height/r;
l.width=Math.ceil(M);
l.height=Math.ceil(L);
p.drawImage(b,0,0,M,L);
return 1===r?p.getImageData(c,d,g,m):p.getImageDataHD(c,d,g,m)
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
var d=ig.prefix+ig.lib+b.replace(/\./g,"/")+".js"+ig.nocache,g=ig.$new("script");
g.type="text/javascript";
g.src=d;
g.onload=function(){
ig._waitForOnload--;
ig._execModules()
};
g.onerror=function(){
throw"Failed to load module "+b+" at "+d+" required from "+c;

};
ig.$("head")[0].appendChild(g)
},_execModules:function(){
for(var b=!1,c=
0;
c<ig._loadQueue.length;
c++){
for(var d=ig._loadQueue[c],g=!0,m=0;
m<d.requires.length;
m++){
var l=d.requires[m];
ig.modules[l]?ig.modules[l].loaded||(g=!1):(g=!1,ig._loadScript(l,d.name))
}g&&d.body&&(ig._loadQueue.splice(c,1),d.loaded=!0,d.body(),b=!0,c--)
}if(b)ig._execModules();
else if(!ig.baked&&0==ig._waitForOnload&&0!=ig._loadQueue.length){
b=[];
for(c=0;
c<ig._loadQueue.length;
c++){
g=[];
l=ig._loadQueue[c].requires;
for(m=0;
m<l.length;
m++)d=ig.modules[l[m]],(!d||!d.loaded)&&g.push(l[m]);
b.push(ig._loadQueue[c].name+
" (requires: "+g.join(", ")+")")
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
b.ig.setAnimation=function(g,l){
var p=c++;
d[p]=!0;
var r=function(){
d[p]&&(b.requestAnimationFrame(r,l),g())
};
b.requestAnimationFrame(r,l);
return p
};
b.ig.clearAnimation=function(b){
delete d[b]
}
}else b.ig.setAnimation=function(c){
return b.setInterval(c,1E3/60)
},b.ig.clearAnimation=function(c){
b.clearInterval(c)
};
var g=!1,l=/xyz/.test(function(){
xyz
})?/\bparent\b/:/.*/,p=0;
b.ig.Class=function(){

};
var r=function(b){
var c=this.prototype,d={

},g;
for(g in b)"function"==
typeof b[g]&&"function"==typeof c[g]&&l.test(b[g])?(d[g]=c[g],c[g]=function(b,c){
return function(){
var g=this.parent;
this.parent=d[b];
var l=c.apply(this,arguments);
this.parent=g;
return l
}
}(g,b[g])):c[g]=b[g]
};
b.ig.Class.extend=function(c){
function d(){
if(!g){
if(this.staticInstantiate){
var b=this.staticInstantiate.apply(this,arguments);
if(b)return b
}for(var c in this)"object"==typeof this[c]&&(this[c]=ig.copy(this[c]));
this.init&&this.init.apply(this,arguments)
}return this
}var x=this.prototype;
g=!0;

var A=new this;
g=!1;
for(var m in c)A[m]="function"==typeof c[m]&&"function"==typeof x[m]&&l.test(c[m])?function(b,c){
return function(){
var d=this.parent;
this.parent=x[b];
var g=c.apply(this,arguments);
this.parent=d;
return g
}
}(m,c[m]):c[m];
d.prototype=A;
d.prototype.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=r;
d.classId=A.classId=++p;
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
this.height),d=this.width*b,g=this.height*b,l=ig.$new("canvas");
l.width=d;
l.height=g;
for(var p=l.getContext("2d"),r=p.getImageData(0,0,d,g),t=0;
t<g;
t++)for(var v=0;
v<d;
v++){
var x=4*(Math.floor(t/b)*this.width+Math.floor(v/b)),A=4*(t*d+v);
r.data[A]=c.data[x];
r.data[A+1]=c.data[x+1];
r.data[A+2]=c.data[x+2];
r.data[A+3]=c.data[x+3]
}p.putImageData(r,0,0);
this.data=l
},draw:function(b,c,d,g,l,p){
if(this.loaded){
var r=ig.system.scale;
l=(l?l:this.width)*r;
p=(p?p:this.height)*r;
ig.system.context.drawImage(this.data,
d?d*r:0,g?g*r:0,l,p,ig.system.getDrawPos(b),ig.system.getDrawPos(c),l,p);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,g,l,p,r){
l=l?l:g;
if(this.loaded&&!(g>this.width||l>this.height)){
var t=ig.system.scale,v=Math.floor(g*t),x=Math.floor(l*t),A=p?-1:1,m=r?-1:1;
if(p||r)ig.system.context.save(),ig.system.context.scale(A,m);
ig.system.context.drawImage(this.data,Math.floor(d*g)%this.width*t,Math.floor(d*g/this.width)*l*t,v,x,ig.system.getDrawPos(b)*A-(p?v:0),ig.system.getDrawPos(c)*m-(r?x:0),v,x);
(p||
r)&&ig.system.context.restore();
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
},draw:function(b,c,d,g){
"string"!=typeof b&&(b=b.toString());
if(-1!==b.indexOf("\n")){
b=b.split("\n");
for(var l=this.height+this.lineSpacing,p=0;
p<b.length;
p++)this.draw(b[p],c,d+p*l,g)
}else{
if(g==ig.Font.ALIGN.RIGHT||g==ig.Font.ALIGN.CENTER)p=this._widthForLine(b),c-=g==ig.Font.ALIGN.CENTER?p/2:p;
1!==this.alpha&&(ig.system.context.globalAlpha=this.alpha);
for(p=0;
p<b.length;
p++)g=b.charCodeAt(p),
c+=this._drawChar(g-this.firstChar,c,d);
1!==this.alpha&&(ig.system.context.globalAlpha=1);
ig.Image.drawCount+=b.length
}
},_drawChar:function(b,c,d){
if(!this.loaded||0>b||b>=this.indices.length)return 0;
var g=ig.system.scale,l=this.widthMap[b]*g,p=(this.height-2)*g;
ig.system.context.drawImage(this.data,this.indices[b]*g,0,l,p,ig.system.getDrawPos(c),ig.system.getDrawPos(d),l,p);
return this.widthMap[b]+this.letterSpacing
},_loadMetrics:function(b){
this.height=b.height-1;
this.widthMap=[];
this.indices=
[];
for(var c=ig.getImagePixels(b,0,b.height-1,b.width,1),d=0,g=0,l=0;
l<b.width;
l++){
var p=4*l+3;
127<c.data[p]?g++:128>c.data[p]&&g&&(this.widthMap.push(g),this.indices.push(l-g),d++,g=0)
}this.widthMap.push(g);
this.indices.push(l-g)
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
var g=ig.prefix+b.replace(/[^\.]+$/,this.format.ext)+ig.nocache;
if(this.clips[b]){
if(c&&this.clips[b].length<ig.Sound.channels)for(c=this.clips[b].length;
c<
ig.Sound.channels;
c++){
var l=new Audio(g);
l.load();
this.clips[b].push(l)
}return this.clips[b][0]
}var p=new Audio(g);
d&&(p.addEventListener("canplaythrough",function t(c){
p.removeEventListener("canplaythrough",t,!1);
d(b,!0,c)
},!1),p.addEventListener("error",function(c){
d(b,!1,c)
},!1));
p.preload="auto";
p.load();
this.clips[b]=[p];
if(c)for(c=1;
c<ig.Sound.channels;
c++)l=new Audio(g),l.load(),this.clips[b].push(l);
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
fps:30,width:320,height:240,realWidth:320,realHeight:240,scale:1,tick:0,animationId:0,newGameClass:null,running:!1,delegate:null,clock:null,canvas:null,context:null,init:function(b,c,d,g,l){
this.fps=c;
this.clock=new ig.Timer;
this.canvas=ig.$(b);
this.resize(d,g,l);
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
var d=ig.$(b),g=this;
d.addEventListener("touchstart",function(b){
g.touchStart(b,c)
},!1);
d.addEventListener("touchend",function(b){
g.touchEnd(b,c)
},!1);
d.addEventListener("MSPointerDown",function(b){
g.touchStart(b,c)
},!1);
d.addEventListener("MSPointerUp",function(b){
g.touchEnd(b,c)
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
name:"heart",path:"media/audio/game/powerup"
},{
name:"bomb",path:"media/audio/game/explode"
},{
name:"tick",path:"media/audio/game/ticking"
},{
name:"door",path:"media/audio/game/door"
},{
name:"hit",path:"media/audio/game/hit"
},{
name:"click",path:"media/audio/game/click"
},{
name:"jetpack",path:"media/audio/game/rocket"
}],debug:!1,init:function(){
ig.ua.mobile?(this.initSfx(),this.setupJukebox()):(this.initSfx(),this.setupDesktopMusic());
this.setupWindowHandler()
},allVoSoundLoaded:function(){
if(this.voSoundLoaded.length>=
this.voSoundsToLoad.length){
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
return this.sfxSoundLoaded.length>=this.sfxSoundsToLoad.length?!0:!1
},stopBackgroundMusic:function(){
ig.ua.mobile?
this.pausePosition=this.jukebox.player.pause():ig.music.pause();
this.bgmPlaying=!1
},playBackgroundMusic:function(){
this.bgmPlaying||(this.bgmStarted=!0,ig.ua.mobile?this.pausePosition?this.jukebox.player.resume(this.pausePosition):this.jukebox.player.play(this.jukebox.player.settings.spritemap.music.start,!0):ig.music.play(),this._unMuteBackgroundMusic(),this.bgmPlaying=!0)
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
var g=c+this.formats.ogg;
c+=this.formats.mp3;
this.SOUNDID[b]=b;
this[b]=d?new Howl({
urls:[g,c],onload:d
}):new Howl({
urls:[g,c]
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
this.bgmStarted&&(ig.ua.mobile?(this.pausePosition?this.jukebox.player.resume(this.pausePosition):this.jukebox.player.play(this.jukebox.player.settings.spritemap.music.start,!0),this.jukebox.player.setVolume(1)):ig.music.volume=
1,this.debug&&console.log("BGM can play"),this.bgmPlaying=!0)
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
"true"===getQueryVariable("webview")?($(window).focus(function(){
ig.ua.mobile&&
ig.game&&ig.game.resumeGame();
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
ig.music.add("media/audio/music.*","music")
},setupJukebox:function(){
ig.ua.mobile&&(this.jukebox=new ig.Jukebox,this.pausePosition=this.jukebox.player.settings.spritemap.music.start)
},
forceLoopBGM:function(){
if(ig.ua.winPhone&&!this.forceMuted&&this.bgmPlaying&&this.jukebox&&this.jukebox.player&&this.jukebox.player.settings.spritemap.music&&this.jukebox.player.settings.spritemap.music.loop){
if(0<=this.prevTime)if(this.jukebox.player.getCurrentTime()===this.prevTime){
if(this.silentCounter||(this.silentCounter=0),this.silentCounter++,this.jukebox.player.getCurrentTime()>=this.jukebox.player.settings.spritemap.music.end||this.silentCounter>0.0010*ig.soundHandler.jukebox.player.settings.timeout*
ig.system.fps)this.jukebox.player.pause(),this.jukebox.player.play(this.jukebox.player.settings.spritemap.music.start,!0),this.silentCounter=null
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
ig.main=function(b,c,d,g,l,p,r){
ig.system=new ig.System(b,d,g,l,p||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
ig.soundHandler=new ig.SoundHandler;
(new (r||ig.Loader)(c,ig.resources)).load()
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
},frame:0,tile:0,loopCount:0,alpha:1,angle:0,init:function(b,c,d,g){
this.sheet=b;
this.pivot={
x:b.width/2,y:b.height/2
};
this.timer=new ig.Timer;
this.frameTime=c;
this.sequence=d;

this.stop=!!g;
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
var g=this.constructor.prototype;
this.pos.x=b;
this.pos.y=c;
this.last.x=b;
this.last.y=c;
this.vel.x=g.vel.x;
this.vel.y=g.vel.y;
this.accel.x=g.accel.x;
this.accel.y=g.accel.y;
this.health=g.health;
this._killed=g._killed;
this.standing=g.standing;
this.type=g.type;
this.checkAgainst=g.checkAgainst;
this.collides=g.collides;
ig.merge(this,d)
},addAnim:function(b,c,d,g){
if(!this.animSheet)throw"No animSheet to add the animation "+
b+" to.";
c=new ig.Animation(this.animSheet,c,d,g);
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
},getNewVelocity:function(b,c,d,g){
return c?(b+c*ig.system.tick).limit(-g,g):d?(c=d*ig.system.tick,0<b-c?b-c:0>b+c?b+c:0):b.limit(-g,g)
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
var g=b.pos.x+b.size.x-c.pos.x;
d?(d.vel.x=-d.vel.x*d.bounciness+(b===d?c:b).vel.x,c=ig.game.collisionMap.trace(d.pos.x,d.pos.y,d==b?-g:g,0,d.size.x,d.size.y),d.pos.x=c.pos.x):(d=(b.vel.x-c.vel.x)/2,b.vel.x=-d,c.vel.x=d,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,-g/2,0,b.size.x,b.size.y),b.pos.x=Math.floor(d.pos.x),b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,g/2,0,c.size.x,c.size.y),c.pos.x=Math.ceil(b.pos.x))
};

ig.Entity.seperateOnYAxis=function(b,c,d){
var g=b.pos.y+b.size.y-c.pos.y;
if(d){
c=b===d?c:b;
d.vel.y=-d.vel.y*d.bounciness+c.vel.y;
var l=0;
d==b&&Math.abs(d.vel.y-c.vel.y)<d.minBounceVelocity&&(d.standing=!0,l=c.vel.x*ig.system.tick);
b=ig.game.collisionMap.trace(d.pos.x,d.pos.y,l,d==b?-g:g,d.size.x,d.size.y);
d.pos.y=b.pos.y;
d.pos.x=b.pos.x
}else ig.game.gravity&&(c.standing||0<b.vel.y)?(d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,0,-(b.pos.y+b.size.y-c.pos.y),b.size.x,b.size.y),b.pos.y=d.pos.y,0<b.bounciness&&
b.vel.y>b.minBounceVelocity?b.vel.y*=-b.bounciness:(b.standing=!0,b.vel.y=0)):(d=(b.vel.y-c.vel.y)/2,b.vel.y=-d,c.vel.y=d,l=c.vel.x*ig.system.tick,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,l,-g/2,b.size.x,b.size.y),b.pos.y=d.pos.y,b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,0,g/2,c.size.x,c.size.y),c.pos.y=b.pos.y)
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
var d=Math.floor(b/this.tilesize),g=Math.floor(c/this.tilesize);
return 0<=d&&d<this.width&&0<=g&&g<this.height?this.data[g][d]:0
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
},trace:function(b,c,l,p,r,t){
var v={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},x=Math.ceil(Math.max(Math.abs(l),Math.abs(p))/this.tilesize);
if(1<x)for(var A=l/x,m=p/x,n=0;
n<x&&(A||m)&&!(this._traceStep(v,
b,c,A,m,r,t,l,p,n),b=v.pos.x,c=v.pos.y,v.collision.x&&(l=A=0),v.collision.y&&(p=m=0),v.collision.slope);
n++);
else this._traceStep(v,b,c,l,p,r,t,l,p,0);
return v
},_traceStep:function(b,c,l,p,r,t,v,x,A,m){
b.pos.x+=p;
b.pos.y+=r;
var n=0;
if(p){
var s=0<p?t:0,P=0>p?this.tilesize:0,n=Math.max(Math.floor(l/this.tilesize),0),M=Math.min(Math.ceil((l+v)/this.tilesize),this.height);
p=Math.floor((b.pos.x+s)/this.tilesize);
var L=Math.floor((c+s)/this.tilesize);
if(0<m||p==L||0>L||L>=this.width)L=-1;
if(0<=p&&p<this.width)for(var D=
n;
D<M&&!(-1!=L&&(n=this.data[D][L],1<n&&n<=this.lastSlope&&this._checkTileDef(b,n,c,l,x,A,t,v,L,D)));
D++)if(n=this.data[D][p],1==n||n>this.lastSlope||1<n&&this._checkTileDef(b,n,c,l,x,A,t,v,p,D)){
if(1<n&&n<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=n;
c=b.pos.x=p*this.tilesize-s+P;
x=0;
break
}
}if(r){
s=0<r?v:0;
r=0>r?this.tilesize:0;
n=Math.max(Math.floor(b.pos.x/this.tilesize),0);
P=Math.min(Math.ceil((b.pos.x+t)/this.tilesize),this.width);
D=Math.floor((b.pos.y+s)/this.tilesize);

M=Math.floor((l+s)/this.tilesize);
if(0<m||D==M||0>M||M>=this.height)M=-1;
if(0<=D&&D<this.height)for(p=n;
p<P&&!(-1!=M&&(n=this.data[M][p],1<n&&n<=this.lastSlope&&this._checkTileDef(b,n,c,l,x,A,t,v,p,M)));
p++)if(n=this.data[D][p],1==n||n>this.lastSlope||1<n&&this._checkTileDef(b,n,c,l,x,A,t,v,p,D)){
if(1<n&&n<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=n;
b.pos.y=D*this.tilesize-s+r;
break
}
}
},_checkTileDef:function(b,c,l,p,r,t,v,x,A,m){
var n=this.tiledef[c];
if(!n)return!1;
c=(n[2]-
n[0])*this.tilesize;
var s=(n[3]-n[1])*this.tilesize,P=n[4];
v=l+r+(0>s?v:0)-(A+n[0])*this.tilesize;
x=p+t+(0<c?x:0)-(m+n[1])*this.tilesize;
if(0<c*x-s*v){
if(0>r*-s+t*c)return P;
A=Math.sqrt(c*c+s*s);
m=s/A;
A=-c/A;
var M=v*m+x*A,n=m*M,M=A*M;
if(n*n+M*M>=r*r+t*t)return P||0.5>c*(x-t)-s*(v-r);
b.pos.x=l+r-n;
b.pos.y=p+t-M;
b.collision.slope={
x:c,y:s,nx:m,ny:A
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
var d=Math.ceil(b/this.chunkSize),g=Math.ceil(c/this.chunkSize);
this.preRenderedChunks=[];
for(var l=0;
l<g;
l++){
this.preRenderedChunks[l]=[];
for(var p=0;
p<d;
p++)this.preRenderedChunks[l][p]=this.preRenderChunk(p,l,p==d-1?b-p*this.chunkSize:this.chunkSize,l==g-1?
c-l*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,c,d,g){
var l=d/this.tilesize/ig.system.scale+1,p=g/this.tilesize/ig.system.scale+1,r=b*this.chunkSize/ig.system.scale%this.tilesize,t=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var v=ig.$new("canvas");
v.width=d;
v.height=g;
v.retinaResolutionEnabled=!1;
g=v.getContext("2d");
ig.System.scaleMode(v,g);
d=ig.system.context;

ig.system.context=g;
for(g=0;
g<l;
g++)for(var x=0;
x<p;
x++)if(g+b<this.width&&x+c<this.height){
var A=this.data[x+c][g+b];
A&&this.tiles.drawTile(g*this.tilesize-r,x*this.tilesize-t,A-1,this.tilesize)
}ig.system.context=d;
return v
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
if(this.repeat)var d=
this.width*this.tilesize*ig.system.scale,b=(b%d+d)%d,d=this.height*this.tilesize*ig.system.scale,c=(c%d+d)%d;
var d=Math.max(Math.floor(b/this.chunkSize),0),g=Math.max(Math.floor(c/this.chunkSize),0),l=Math.ceil((b+ig.system.realWidth)/this.chunkSize),p=Math.ceil((c+ig.system.realHeight)/this.chunkSize),r=this.preRenderedChunks[0].length,t=this.preRenderedChunks.length;
this.repeat||(l=Math.min(l,r),p=Math.min(p,t));
for(var v=0;
g<p;
g++){
for(var x=0,A=d;
A<l;
A++){
var m=this.preRenderedChunks[g%t][A%r],
n=-b+A*this.chunkSize-x,s=-c+g*this.chunkSize-v;
ig.system.context.drawImage(m,n,s);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle="#f0f",ig.system.context.strokeRect(n,s,this.chunkSize,this.chunkSize));
this.repeat&&m.width<this.chunkSize&&n+m.width<ig.system.realWidth&&(x+=this.chunkSize-m.width,l++)
}this.repeat&&m.height<this.chunkSize&&s+m.height<ig.system.realHeight&&(v+=this.chunkSize-m.height,p++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),
g=(this.scroll.y/this.tilesize).toInt(),l=this.scroll.x%this.tilesize,p=this.scroll.y%this.tilesize,r=-l-this.tilesize,l=ig.system.width+this.tilesize-l,t=ig.system.height+this.tilesize-p,v=-1,p=-p-this.tilesize;
p<t;
v++,p+=this.tilesize){
var x=v+g;
if(x>=this.height||0>x){
if(!this.repeat)continue;
x=(x%this.height+this.height)%this.height
}for(var A=-1,m=r;
m<l;
A++,m+=this.tilesize){
b=A+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=(b%this.width+this.width)%this.width
}if(b=this.data[x][b])(c=this.anims[b-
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
var g=new ig.BackgroundMap(d.tilesize,d.data,d.tilesetName);
g.anims=this.backgroundAnims[d.tilesetName]||
{

};
g.repeat=d.repeat;
g.distance=d.distance;
g.foreground=!!d.foreground;
g.preRender=!!d.preRender;
g.name=d.name;
this.backgroundMaps.push(g)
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
var g=this.entities[d];
g instanceof b&&!g._killed&&c.push(g)
}return c
},spawnEntity:function(b,c,d,g){
var l="string"===typeof b?ig.global[b]:b;
if(!l)throw"Can't spawn entity of type "+b;
b=new l(c,d,g||{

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
if(!(d.type==ig.Entity.TYPE.NONE&&d.checkAgainst==ig.Entity.TYPE.NONE&&d.collides==ig.Entity.COLLIDES.NEVER))for(var g=
{

},l=Math.floor(d.pos.y/this.cellSize),p=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,r=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,t=Math.floor(d.pos.x/this.cellSize);
t<p;
t++)for(var v=l;
v<r;
v++)if(b[t])if(b[t][v]){
for(var x=b[t][v],A=0;
A<x.length;
A++)d.touches(x[A])&&!g[x[A].id]&&(g[x[A].id]=!0,ig.Entity.checkPair(d,x[A]));
x.push(d)
}else b[t][v]=[d];
else b[t]={

},b[t][v]=[d]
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
splashDesktop:new ig.Image("media/graphics/splash/mobile/cover.jpg"),splashMobile:new ig.Image("media/graphics/splash/mobile/cover.jpg"),barFrame:new ig.Image("media/graphics/game/loadprogress.png"),barFill:new ig.Image("media/graphics/game/loadcomplete.png"),init:function(b,c){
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
ig.system.context.font="1px boombox";
ig.system.context.fillText("boombox",-100,-100);
ig.system.context.font="1px boombox2";
ig.system.context.fillText("boombox2",-100,-100);
this._drawStatus+=(this.status-this._drawStatus)/5;
1<this._drawStatus&&(this._drawStatus=1);
ig.system.context.fillStyle="#000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
var b=ig.system.scale,c,d,g;
ig.ua.mobile?(c=250,d=0.5*ig.system.width-
c/2+40,g=280,this.splashMobile.draw(0,0)):(c=250,d=0.5*ig.system.width-c/2,g=280,d+=40,this.splashDesktop.draw(0,0));
this.barFrame.draw(115,590);
c*=this._drawStatus;
0<c&&this.barFill.draw((d-40)*b,(g+310)*b,0,0,(c+30)*b,27*b);
ig.system.context.fillStyle="#ffffff";
ig.system.context.font="8px boombox";
d=_STRINGS.Splash.Loading;
c=ig.system.width/2+20-ig.system.context.measureText(d).width/2;
ig.system.context.fillText(d,c,g*b+327);
ig.system.context.font="bold 10px boombox";
ig.system.context.fillStyle=
"#000000"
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
ig.Tween=function(b,c,d,g){
var l={

},p={

},r={

},t=0,v=!1,x=!1,A=!1;
this.duration=d;
this.paused=
this.complete=!1;
this.easing=ig.Tween.Easing.Linear.EaseNone;
this.onComplete=!1;
this.loop=this.delay=0;
this.loopCount=-1;
ig.merge(this,g);
this.loopNum=this.loopCount;
this.chain=function(b){
A=b
};
this.initEnd=function(b,c,d){
if("object"!==typeof c[b])d[b]=c[b];
else for(subprop in c[b])d[b]||(d[b]={

}),this.initEnd(subprop,c[b],d[b])
};
this.initStart=function(b,c,d,g){
if("object"!==typeof d[b])"undefined"!==typeof c[b]&&(g[b]=d[b]);
else for(subprop in d[b])g[b]||(g[b]={

}),"undefined"!==typeof c[b]&&this.initStart(subprop,
c[b],d[b],g[b])
};
this.start=function(){
this.paused=this.complete=!1;
this.loopNum=this.loopCount;
t=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
x=!0;
v=new ig.Timer;
for(var d in c)this.initEnd(d,c,p);
for(d in p)this.initStart(d,p,b,l),this.initDelta(d,r,b,p)
};
this.initDelta=function(b,c,d,g){
if("object"!==typeof g[b])c[b]=g[b]-d[b];
else for(subprop in g[b])c[b]||(c[b]={

}),this.initDelta(subprop,c[b],d[b],g[b])
};
this.propUpdate=function(b,c,d,g,l){
if("object"!==typeof d[b])c[b]="undefined"!=typeof d[b]?
d[b]+g[b]*l:c[b];
else for(subprop in d[b])this.propUpdate(subprop,c[b],d[b],g[b],l)
};
this.propSet=function(b,c,d){
if("object"!==typeof c[b])d[b]=c[b];
else for(subprop in c[b])d[b]||(d[b]={

}),this.propSet(subprop,c[b],d[b])
};
this.update=function(){
if(!x)return!1;
if(this.delay){
if(v.delta()<this.delay)return;
this.delay=0;
v.reset()
}if(this.paused||this.complete)return!1;
var c=(v.delta()+t)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in r)this.propUpdate(property,b,l,r,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
A&&A.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in l)this.propSet(property,l,b);
t=0;
v.reset();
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
for(property in p)this.initDelta(property,r,b,p);
t=0;
v.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
t+=v.delta()
};
this.resume=function(){
this.paused=
!1;
v.reset()
};
this.stop=function(b){
b&&(this.loop=this.complete=this.paused=!1,t+=d,this.update());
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
var c,d=0.1,g=0.4;
if(0==b)return 0;
if(1==b)return 1;
g||(g=0.3);
!d||1>d?(d=1,c=g/4):c=g/(2*Math.PI)*Math.asin(1/d);
return-(d*Math.pow(2,10*(b-=1))*Math.sin(2*(b-c)*Math.PI/g))
};
ig.Tween.Easing.Elastic.EaseOut=function(b){
var c,d=0.1,g=0.4;
if(0==b)return 0;
if(1==b)return 1;
g||(g=0.3);
!d||1>d?(d=1,c=g/4):c=g/(2*Math.PI)*Math.asin(1/d);
return d*Math.pow(2,-10*b)*Math.sin(2*(b-c)*Math.PI/g)+1
};
ig.Tween.Easing.Elastic.EaseInOut=function(b){
var c,d=0.1,g=0.4;
if(0==b)return 0;
if(1==b)return 1;

g||(g=0.3);
!d||1>d?(d=1,c=g/4):c=g/(2*Math.PI)*Math.asin(1/d);
return 1>(b*=2)?-0.5*d*Math.pow(2,10*(b-=1))*Math.sin(2*(b-c)*Math.PI/g):0.5*d*Math.pow(2,-10*(b-=1))*Math.sin(2*(b-c)*Math.PI/g)+1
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
resources:["media/audio/music.mp3","media/audio/music.ogg"],autoplay:!1,spritemap:{
music:{
start:0,end:22.69,loop:!0
}
},timeout:0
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
},createClickableOutboundLayer:function(b,c,d,g){
var l=ig.$new("div");
l.id=b;
document.body.appendChild(l);
$("#"+l.id).css("float","left");
$("#"+l.id).css("position","absolute");
if(ig.ua.mobile){
var p=window.innerHeight/mobileHeight,r=window.innerWidth/
mobileWidth;
$("#"+l.id).css("left",this.pos.x*r);
$("#"+l.id).css("top",this.pos.y*p);
$("#"+l.id).css("width",this.size.x*r);
$("#"+l.id).css("height",this.size.y*p)
}else p=w/2-destW/2,r=h/2-destH/2,console.log(p,r),$("#"+l.id).css("left",p+this.pos.x*multiplier),$("#"+l.id).css("top",r+this.pos.y*multiplier),$("#"+l.id).css("width",this.size.x*multiplier),$("#"+l.id).css("height",this.size.y*multiplier);
g?$("#"+l.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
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
}catch(g){
console.log(g)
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
},createClickableOutboundLayer:function(b,c,d,g){
var l=ig.$new("div");
l.id=b;
document.body.appendChild(l);
$("#"+l.id).css("float","left");
$("#"+l.id).css("position","absolute");
if(ig.ua.mobile){
var p=window.innerHeight/mobileHeight,r=window.innerWidth/
mobileWidth;
$("#"+l.id).css("left",this.pos.x*r);
$("#"+l.id).css("top",this.pos.y*p);
$("#"+l.id).css("width",this.size.x*r);
$("#"+l.id).css("height",this.size.y*p)
}else p=w/2-destW/2,r=h/2-destH/2,console.log(p,r),$("#"+l.id).css("left",p+this.pos.x*multiplier),$("#"+l.id).css("top",r+this.pos.y*multiplier),$("#"+l.id).css("width",this.size.x*multiplier),$("#"+l.id).css("height",this.size.y*multiplier);
g?$("#"+l.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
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

ig.module("game.entities.button-more-games").requires("impact.entity").defines(function(){
EntityButtonMoreGames=ig.Entity.extend({
gravityFactor:0,logo:new ig.AnimationSheet("media/graphics/game/btnmoregames.png",172,51),size:{
x:172,y:51
},zIndex:750,init:function(b,c,d){
this.parent(b,c,d);
!1==ig.game.gameover&&"undefined"==typeof wm&&(_SETTINGS.MoreGames.Enabled?(d.div_layer_name?(console.log("settings found ... using that div layer name"),b=d.div_layer_name):b="more-games",console.log("div_layer_name:",
b),this.checkClickableLayer(b,_SETTINGS.MoreGames.Link,_SETTINGS.MoreGames.NewWindow)):this.kill());
this.anims.idle=new ig.Animation(this.logo,0,[0],!0);
this.currentAnim=this.anims.idle
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==b)return console.log("clickable layer already exists ..."),!0;
console.log("doesnt exist yet ...");
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",
c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,g){
var l=ig.$new("div");
l.id=b;
document.body.appendChild(l);
$("#"+l.id).css("float","left");
$("#"+l.id).css("position","absolute");
if(ig.ua.mobile){
var p=window.innerHeight/mobileHeight,r=window.innerWidth/mobileWidth;
$("#"+l.id).css("left",this.pos.x*r);
$("#"+l.id).css("top",this.pos.y*p);
$("#"+l.id).css("width",this.size.x*r);
$("#"+l.id).css("height",this.size.y*p)
}else p=
document.getElementById("game").offsetLeft,r=document.getElementById("game").offsetTop,$("#"+l.id).css("left",p+this.pos.x*multiplier),$("#"+l.id).css("top",r+this.pos.y*multiplier),$("#"+l.id).css("width",this.size.x*multiplier),$("#"+l.id).css("height",this.size.y*multiplier);
g?$("#"+l.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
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
this.parent()
},draw:function(){
this.parent();
this.ctx=ig.system.context;
this.ctx.fillStyle="#ffffff";
this.ctx.textAlign="center";
this.ctx.font="17px boombox";
this.ctx.fillText(_STRINGS.Game.MoreGames,this.pos.x+this.size.x/2,this.pos.y+33)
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
for(var g=0,l=1;
48>=l;
l+=1)b.lineTo(0+800*Math.cos(2*l*Math.PI/48),0+800*Math.sin(2*l*Math.PI/48)),g++,2==g&&(g=0,b.lineTo(0,0));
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
},createClickableOutboundLayer:function(b,c,d,g){
var l=ig.$new("div");
l.id=b;
document.body.appendChild(l);
$("#"+l.id).css("float","left");
$("#"+l.id).css("width",this.size.x*multiplier);
$("#"+l.id).css("height",this.size.y*multiplier);
$("#"+l.id).css("position","absolute");
var p=w/2-destW/2,r=h/
2-destH/2;
w==mobileWidth?($("#"+l.id).css("left",this.pos.x),$("#"+l.id).css("top",this.pos.y)):($("#"+l.id).css("left",p+this.pos.x*multiplier),$("#"+l.id).css("top",r+this.pos.y*multiplier));
g?$("#"+l.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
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

ig.module("game.entities.menu-game").requires("impact.entity").defines(function(){
new ig.Timer;
EntityMenuGame=ig.Entity.extend({
zindex:10,restart:!1,callOne:!1,callOne1:!1,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(ig.game.spawnEntity(EntityPointer,0,0),this.btnsound=ig.game.spawnEntity(EntityBtnsound,435,10),this.chara=ig.game.spawnEntity(EntityCharacter,220,420),this.gameBackground=ig.game.spawnEntity(EntityGameBackground,0,0),this.scorearea=ig.game.spawnEntity(EntityScoreArea,220,-200),
this.indicator=ig.game.spawnEntity(EntityIndicator,0,0),this.score=ig.game.spawnEntity(EntityScore,0,0),this.gameover=ig.game.spawnEntity(EntityGameover,0,0))
},update:function(){
this.parent();
!1==this.restart&&ig.game.restart&&(this.leftDoor=ig.game.getEntitiesByType(EntityLeftDoor)[0],this.rightDoor=ig.game.getEntitiesByType(EntityRightDoor)[0],this.leftDoor.tween({
pos:{
x:-800
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start(),this.rightDoor.tween({
pos:{
x:800
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start(),
this.restart=!0);
ig.game.sortEntitiesDeferred()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.gameover").requires("impact.entity").defines(function(){
var b=new ig.Timer;
EntityGameover=ig.Entity.extend({
zIndex:40,callOne:!1,init:function(b,d,g){
this.parent(b,d,g);
this.leftDoor=ig.game.spawnEntity(EntityLeftDoor,0,0);
this.rightDoor=ig.game.spawnEntity(EntityRightDoor,240,0);
this.scoreBoard=ig.game.spawnEntity(EntityScoreBoard,50,700);
this.btnrestart=ig.game.spawnEntity(EntityBtnrestart,95,330);
this.btncontinue=ig.game.spawnEntity(EntityBtncontinue,248,330);
this.leftDoor.pos.x-=
800;
this.rightDoor.pos.x+=800;
this.btnrestart.pos.y+=500;
this.btncontinue.pos.y+=500;
this.gameover=!0;
this.player=ig.game.getEntitiesByType(EntityCharacter)[0]
},update:function(){
this.parent();
!0==ig.game.gameover1&&(this.leftDoor.tween({
pos:{
x:0
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start(),this.rightDoor.tween({
pos:{
x:240
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start(),this.scoreBoard.tween({
pos:{
y:100
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start(),this.btnrestart.tween({
pos:{
y:330
}
},
0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start(),this.btncontinue.tween({
pos:{
y:330
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start(),ig.game.gameover=!0,ig.game.gameover1=!1,ig.soundHandler.playSound(ig.soundHandler.SOUNDID.door),b.reset());
!0==ig.game.continuegame&&(this.leftDoor.tween({
pos:{
x:-800
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start(),this.rightDoor.tween({
pos:{
x:900
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start(),this.scoreBoard.tween({
pos:{
y:700
}
},0.5,
{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start(),this.btnrestart.tween({
pos:{
y:700
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start(),this.btncontinue.tween({
pos:{
y:700
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start(),ig.game.continuegame=!1,this.player.callOne1=!1,this.player.callOne2=!1,ig.game.gameover=!1,this.player.hiding(),ig.game.fly=!0,this.player.pos.y=330)
}
})
});
ig.baked=!0;

ig.module("game.entities.title").requires("impact.entity").defines(function(){
EntityTitle=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/title.png",450,173),size:{
x:450,y:173
},zIndex:20,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},update:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.btnsound").requires("impact.entity").defines(function(){
var b=new ig.Timer;
EntityBtnsound=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/btnsound.png",41,40),size:{
x:41,y:40
},zIndex:45,type:ig.Entity.TYPE.B,init:function(b,d,g){
this.parent(b,d,g);
this.addAnim("on",1,[0]);
this.addAnim("off",1,[1]);
this.currentAnim=ig.game.muteSound?this.anims.on:this.anims.off
},update:function(){

},clicked:function(){

},clicking:function(){

},released:function(){
ig.game.muteSound?
(ig.game.muteSound=!1,ig.soundHandler.mute(),ig.soundHandler.setForceMuted(!0),ig.game.storage.set("sound-JB",!1),this.currentAnim=this.anims.off):(ig.game.muteSound=!0,ig.soundHandler.unmute(),ig.soundHandler.setForceMuted(!1),ig.game.storage.set("sound-JB",!0),this.currentAnim=this.anims.on);
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click);
b.reset()
}
})
});
ig.baked=!0;

ig.module("game.entities.btnrestart").requires("impact.entity").defines(function(){
var b=new ig.Timer;
EntityBtnrestart=ig.Entity.extend({
type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/score_btnrestart.png",124,43),zIndex:55,size:{
x:124,y:43
},floating:100,upperLimit:!1,init:function(b,d,g){
this.parent(b,d,g);
this.addAnim("idle",1,[0])
},update:function(){
this.parent();
this.upperLimit?(this.floating+=1,this.pos.y+=0.5,100<=this.floating&&(this.upperLimit=!1)):(this.floating-=
1,this.pos.y-=0.5,0>=this.floating&&(this.upperLimit=!0));
900<=this.pos.y&&this.kill()
},clicked:function(){

},clicking:function(){

},released:function(){
this.retry=ig.game.getEntitiesByType(EntityBtnrestart)[0];
this.continue=ig.game.getEntitiesByType(EntityBtncontinue)[0];
this.scoreboard=ig.game.getEntitiesByType(EntityScoreBoard)[0];
this.retry.tween({
pos:{
y:900
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start();
this.continue.tween({
pos:{
y:900
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start();

this.scoreboard.tween({
pos:{
y:800
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start();
ig.game.restart=!0;
ig.game.score=0;
ig.game.speed=!1;
ig.game.checkpoint=0;
ig.game.gameover=!1;
ig.game.gameover1=!1;
ig.game.director.loadLevel(2);
ig.game.tutorial=!1;
ig.game.continuegame=!1;
ig.game.fly=!0;
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click);
b.reset()
},draw:function(){
this.parent();
this.ctx=ig.system.context;
this.ctx.fillStyle="#ffffff";
this.ctx.textAlign="center";
this.ctx.font="17px boombox";

this.ctx.fillText(_STRINGS.Game.retry,this.pos.x+this.size.x/2,this.pos.y+30)
}
})
});
ig.baked=!0;

ig.module("game.entities.btncontinue").requires("impact.entity").defines(function(){
var b=new ig.Timer;
EntityBtncontinue=ig.Entity.extend({
type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,animSheet:new ig.AnimationSheet("media/graphics/game/score_btnmenugrey.png",146,44),zIndex:55,size:{
x:146,y:44
},floating:100,upperLimit:!1,callOne1:!1,btn:{
size:{
x:146,y:44
},sheet:new ig.AnimationSheet("media/graphics/game/score_btnmenu.png",146,44)
},init:function(b,d,g){
this.parent(b,d,g);
this.addAnim("grey",
1,[0]);
this.currentAnim=this.anims.grey;
this.animSheet=this.btn.sheet;
this.addAnim("idle",1,[0])
},update:function(){
this.parent();
this.upperLimit?(this.floating+=1,this.pos.y+=0.5,100<=this.floating&&(this.upperLimit=!1)):(this.floating-=1,this.pos.y-=0.5,0>=this.floating&&(this.upperLimit=!0));
900<=this.pos.y&&this.kill();
this.currentAnim=0<ig.game.checkpoint?this.anims.idle:this.anims.grey
},clicked:function(){

},clicking:function(){

},released:function(){
0<ig.game.checkpoint?(this.player=ig.game.getEntitiesByType(EntityCharacter)[0],
this.retry=ig.game.getEntitiesByType(EntityBtnrestart)[0],this.continue=ig.game.getEntitiesByType(EntityBtncontinue)[0],this.scoreboard=ig.game.getEntitiesByType(EntityScoreBoard)[0],this.retry.tween({
pos:{
y:900
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start(),this.continue.tween({
pos:{
y:900
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start(),ig.game.continuegame=!0,ig.game.checkpoint-=1,ig.game.gameover=!1,ig.game.fly=!0,ig.game.restart=!0,this.player.hiding(),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click),
b.reset()):0>=ig.game.checkpoint&&(ig.game.checkpoint=!1)
},draw:function(){
this.parent();
this.ctx=ig.system.context;
this.ctx.fillStyle="#ffffff";
this.ctx.textAlign="center";
this.ctx.font="17px boombox";
this.ctx.fillText(_STRINGS.Game["continue"],this.pos.x+this.size.x/2,this.pos.y+30)
}
})
});
ig.baked=!0;

ig.module("game.entities.character").requires("impact.entity").defines(function(){
var b=new ig.Timer,c=new ig.Timer,d=new ig.Timer,g=new ig.Timer,l=new ig.Timer;
EntityCharacter=ig.Entity.extend({
type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,collides:ig.Entity.COLLIDES.LITE,indicator1:new ig.Image("media/graphics/game/heartindicator.png"),indicator2:new ig.Image("media/graphics/game/shieldindicator.png"),indicator3:new ig.Image("media/graphics/game/clockindicator.png"),indicator4:new ig.Image("media/graphics/game/bombindicator.png"),
animSheet:new ig.AnimationSheet("media/graphics/game/idle.png",67,119),size:{
x:40,y:78
},offset:{
x:15,y:30
},zIndex:30,floating:20,upperLimit:!1,callOne:!1,callOne1:!1,callOne2:!1,stand:!1,maxVel:{
x:100,y:200
},StopwatchTime:!1,TimerDuration:5,SlowSpeed:3,StartSpeed:!1,ShieldTime:!1,showText:0,nextTutorial:0,timeCount:0,gameBG:null,maxVel:{
x:100,y:1E3
},flyup:{
offset:{
x:15,y:30
},size:{
x:72,y:105
},sheet:new ig.AnimationSheet("media/graphics/game/flying_up.png",72,149)
},flydown:{
offset:{
x:15,y:30
},size:{
x:84,
y:125
},sheet:new ig.AnimationSheet("media/graphics/game/flying_down.png",84,125)
},collect:{
size:{
x:82,y:146
},sheet:new ig.AnimationSheet("media/graphics/game/collect.png",82,146)
},upShield:{
offset:{
x:50,y:30
},size:{
x:153,y:171
},sheet:new ig.AnimationSheet("media/graphics/game/up_shield.png",153,171)
},downShield:{
offset:{
x:50,y:30
},size:{
x:150,y:151
},sheet:new ig.AnimationSheet("media/graphics/game/down_shield.png",150,151)
},collectShield:{
offset:{
x:50,y:30
},size:{
x:146,y:152
},sheet:new ig.AnimationSheet("media/graphics/game/collect_shield.png",
146,152)
},die:{
offset:{
x:50,y:30
},size:{
x:155,y:297
},sheet:new ig.AnimationSheet("media/graphics/game/die.png",155,297)
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.07,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21]);
this.currentAnim=this.anims.idle;
this.animSheet=this.flydown.sheet;
this.addAnim("down",0.07,[0,1,2,3,4,5,6,7,8,9,10]);
this.animSheet=this.flyup.sheet;
this.addAnim("up",0.07,[0,1,2,3,4,5,6,7,8]);
this.animSheet=this.collect.sheet;
this.addAnim("collect",0.07,
[0,1,2,3,4,5]);
this.animSheet=this.upShield.sheet;
this.addAnim("upshield",0.07,[0,1,2,3,4,5,6,7,8]);
this.animSheet=this.downShield.sheet;
this.addAnim("downshield",0.07,[0,1,2,3,4,5,6,7,8,9,10]);
this.animSheet=this.collectShield.sheet;
this.addAnim("collectshield",0.07,[0,1,2,3,4,5]);
this.animSheet=this.die.sheet;
this.addAnim("die",0.07,[1,2,3,4,5,6,7,8,9,10,11,12,13,10,11,12,13,10,11,12,0]);
this.hand=ig.game.spawnEntity(EntityHand,220,300);
this.more=ig.game.spawnEntity(EntityButtonMoreGames,170,550);

this.title=ig.game.spawnEntity(EntityTitle,20,20);
this.tap=ig.game.spawnEntity(EntityTap,240,280);
this.btnnext=ig.game.spawnEntity(EntityBtnnext,360,330);
ig.game.tutorial=!0
},update:function(){
this.parent();
if(ig.game.gameover){
this.vel={
x:0,y:0
};
this.currentAnim=this.anims.die;
this.pos.x=220;
this.offset=this.die.offset;
for(var b=ig.soundHandler.soundBuffer.length-1;
0<=b;
b--)"media/audio/game/ticking.ogg"==ig.soundHandler.soundBuffer[b]._src&&(ig.soundHandler.soundBuffer[b].stop(),ig.soundHandler.soundBuffer.splice(b,
1))
}this.accel.y=!1==ig.game.fly?1500:0;
!1==this.callOne&&(this.callOne=this.stand=!0,ig.game.fly=!0);
ig.input.pressed("click")&&!1==ig.game.tutorial&&!1==ig.game.gameover&&(ig.game.fly=!1,this.vel.y=-400,this.hand.kill(),this.title.kill(),this.tap.kill(),this.more.kill(),ig.game.hideOverlay(["more-games"]),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.jetpack),l.reset());
ig.input.pressed("click")&&ig.input.mouse.x>this.pos.x-200&&(ig.input.mouse.x<this.pos.x-200+this.size.x+350&&ig.input.mouse.y>
this.pos.y-150&&ig.input.mouse.y<this.pos.y-150+this.size.y)&&this.nextTutorial++;
5<this.nextTutorial&&(ig.game.tutorial=!1);
this.stand&&0>this.vel.y?(this.currentAnim=this.anims.up,this.pos.x=220,this.offset=this.flyup.offset):this.stand&&0<this.vel.y&&(this.currentAnim=this.anims.down,this.pos.x=220,this.offset=this.flydown.offset);
ig.game.gameover&&0<this.vel.y?(this.vel={
x:0,y:0
},this.currentAnim=this.anims.die,this.pos.x=220,this.offset=this.die.offset):ig.game.gameover&&0>this.vel.y&&(this.vel=
{
x:0,y:0
},this.currentAnim=this.anims.die,this.pos.x=220,this.offset=this.die.offset);
ig.game.continuegame&&0==this.vel.y&&(this.currentAnim=this.anims.down,this.offset=this.flydown.offset,this.pos.x=220);
!this.stand&&0>this.vel.y?(this.currentAnim=this.anims.upshield,this.pos.x=220,this.offset=this.upShield.offset):!this.stand&&0<this.vel.y&&(this.currentAnim=this.anims.downshield,this.pos.x=220,this.offset=this.downShield.offset);
this.pos.y<0.5*ig.system.height-0.5*this.size.y?this.pos.y=0.5*ig.system.height-
0.5*this.size.y:this.pos.y>=ig.system.height&&!1==this.callOne2&&(ig.game.gameover=!0,this.callOne2=ig.game.gameover1=!0)
},check:function(d){
d instanceof EntityScoreArea&&d&&(d.getscore=!0);
if((d instanceof EntityLeftFloor&&this.stand||d instanceof EntityRightFloor&&this.stand)&&d&&!1==this.callOne1)ig.game.gameover=!0,this.callOne1=ig.game.gameover1=!0,ig.soundHandler.playSound(ig.soundHandler.SOUNDID.hit),g.reset();
if((d instanceof EntityLeftFloor&&!this.stand||d instanceof EntityRightFloor&&!this.stand)&&
d)ig.game.gameover=!1;
d instanceof EntityStopwatch&&d&&(this.currentAnim=this.stand?this.anims.collect:this.anims.collectshield,d.kill(),this.stopwatch());
d instanceof EntityRail&&d&&(ig.game.gateClosed=!0);
d instanceof EntityShield&&d&&(this.currentAnim=this.stand?this.anims.collect:this.anims.collectshield,d.kill(),this.stand=!1,this.shield());
d instanceof EntityHeart&&d&&(this.currentAnim=this.stand?this.anims.collect:this.anims.collectshield,d.kill(),ig.game.checkpoint+=1,this.checkpoint=!0,0<
b.delta()&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.heart),b.reset()));
d instanceof EntityBomb&&d&&(this.currentAnim=this.stand?this.anims.collect:this.anims.collectshield,d.kill(),ig.game.spawnEntity(EntityExplode,30,-150),this.exploded(),0<c.delta()&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.bomb),c.reset()));
this.StopwatchTime&&0<this.StopwatchTime.delta()&&(ig.game.speed=this.StartSpeed,this.stopwatchIndicator=this.StopwatchTime=this.StartSpeed=!1);
this.ShieldTime&&0<this.ShieldTime.delta()&&
(this.stand=!0,this.shieldIndicator=this.ShieldTime=!1)
},stopwatch:function(){
this.timeCount=0;
this.stopwatchIndicator=!0;
this.StopwatchTime||(this.StopwatchTime=new ig.Timer(this.TimerDuration),this.StartSpeed=ig.game.speed,ig.game.speed=this.SlowSpeed,ig.soundHandler.playSound(ig.soundHandler.SOUNDID.tick),d.reset())
},shield:function(){
this.timeCount=0;
this.shieldIndicator=!0;
this.ShieldTime||(this.ShieldTime=new ig.Timer(this.TimerDuration),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.tick),
d.reset())
},hiding:function(){
for(var b=0;
b<this.gameBG.arrayFloorRight.length;
b++){
var c=this.gameBG.arrayFloorRight[b];
if(c.pos.y<this.pos.y||c.pos.y>this.pos.y)c.hidden=!0;
c=this.gameBG.arrayFloorLeft[b];
if(c.pos.y<this.pos.y||c.pos.y>this.pos.y)c.hidden=!0
}
},exploded:function(){
for(var b=0;
b<this.gameBG.arrayFloorRight.length;
b++){
var c=this.gameBG.arrayFloorRight[b];
c.pos.y<this.pos.y&&(c.hidden=!0);
c=this.gameBG.arrayFloorLeft[b];
c.pos.y<this.pos.y&&(c.hidden=!0)
}
},wrapText:function(b,c,d,g,
l,A){
c=c.split(" ");
for(var m="",n=0;
n<c.length;
n++){
var s=m+c[n]+" ";
b.measureText(s).width>l&&0<n?(b.fillText(m,d,g),m=c[n]+" ",g+=A):m=s
}b.fillText(m,d,g)
},draw:function(){
this.parent();
this.ctx=ig.system.context;
var b=(ig.system.width-400)/2;
y=ig.system.height/2-30;
var c=this.showText,d="";
ig.game.tutorial&&(this.title.draw(20,20),this.ctx.fillStyle="black",this.ctx.globalAlpha=0.5,this.ctx.fillRect(this.pos.x-200,this.pos.y-170,this.size.x+380,this.size.y+30),this.ctx.globalAlpha=1,0==this.nextTutorial?
d=_STRINGS.Game.tutorial1.substring(0,c):1==this.nextTutorial?(this.indicator2.draw(110,256),d=_STRINGS.Game.powerup1.substring(0,c)):2==this.nextTutorial?(this.indicator3.draw(110,254),d=_STRINGS.Game.powerup2.substring(0,c)):3==this.nextTutorial?(this.indicator4.draw(110,256),d=_STRINGS.Game.powerup3.substring(0,c)):4==this.nextTutorial?(this.indicator1.draw(110,256),d=_STRINGS.Game.powerup4.substring(0,c)):5==this.nextTutorial&&(d=_STRINGS.Game.tutorial2.substring(0,c)));
this.ctx.font="13px boombox";

this.ctx.textAlign="left";
this.ctx.fillStyle="#FFFFFF";
this.wrapText(ig.system.context,d,b,y,400,25);
this.showText++;
this.showText.length>=_STRINGS.Game.tutorial1.length&&(this.showText=_STRINGS.Game.tutorial1.length-1)
}
})
});
ig.baked=!0;

ig.module("game.entities.left-door").requires("impact.entity").defines(function(){
EntityLeftDoor=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/door_left.png",240,640),size:{
x:240,y:640
},zIndex:40,callOne:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
ig.game.restart&&this.tween({
pos:{
x:-800
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start()
},update:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.right-door").requires("impact.entity").defines(function(){
EntityRightDoor=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/door_right.png",240,640),size:{
x:240,y:640
},zIndex:40,callOne:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
ig.game.restart&&this.tween({
pos:{
x:800
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start()
},update:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.left-floor").requires("impact.entity").defines(function(){
new ig.Timer;
EntityLeftFloor=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/floor_right.png",241,52),size:{
x:240,y:37
},type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.A,zIndex:28,maxRight:0,maxLeft:-190,callOne1:!1,controller:null,index:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("leftFloor",1,[0]);
this.gateMovement=!0
},ready:function(){
this.player=ig.game.getEntitiesByType(EntityCharacter)[0]
},
update:function(){
this.parent();
!0==this.hidden&&(this.currentAnim=null,this.type=ig.Entity.TYPE.NONE,this.hidden=!1);
0>this.player.vel.y?this.pos.y+=5:0<this.vel.y&&(this.pos.y+=0);
!0==this.gateMovement?(this.left?(this.pos.x-=4-1*ig.game.speed,this.pos.x<this.maxLeft&&(this.left=!1)):this.pos.x+=4-1*ig.game.speed,this.pos.x>this.maxRight&&(this.left=!0)):!1==this.gateMovement&&(this.left?(this.pos.x-=4-1*ig.game.speed,this.pos.x<this.maxLeft&&(this.left=!1)):(this.pos.x+=8-1*ig.game.speed,this.pos.x>
this.maxRight&&(this.left=!0)));
this.pos.y>=ig.system.height&&(this.currentAnim=this.anims.leftFloor,this.type=ig.Entity.TYPE.A,this.pos.y-=ig.system.height,1==ig.game.score%3||1==ig.game.score%11?this.gateMovement=!1:1==ig.game.score%5&&(ig.game.speed=3,this.gateMovement=!0),this.player.StopwatchTime?(this.gateMovement=!0,ig.game.speed=3):this.player.StopwatchTime||(this.gateMovement=!1,ig.game.speed=0))
}
})
});
ig.baked=!0;

ig.module("game.entities.right-floor").requires("impact.entity").defines(function(){
EntityRightFloor=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/floor_right.png",241,52),size:{
x:241,y:37
},type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.A,zIndex:28,maxRight:430,maxLeft:240,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("rightFloor",1,[0]);
this.gateMovement=!0
},ready:function(){
this.player=ig.game.getEntitiesByType(EntityCharacter)[0]
},update:function(){
this.parent();

!0==this.hidden&&(this.currentAnim=null,this.type=ig.Entity.TYPE.NONE,this.hidden=!1);
0>this.player.vel.y?this.pos.y+=5:0<this.vel.y&&(this.pos.y+=0);
!0==this.gateMovement?this.right?(this.pos.x+=4-1*ig.game.speed,this.pos.x>this.maxRight&&(this.right=!1)):(this.pos.x-=4-1*ig.game.speed,this.pos.x<this.maxLeft&&(this.right=!0)):!1==this.gateMovement&&(this.right?(this.pos.x+=4-1*ig.game.speed,this.pos.x>this.maxRight&&(this.right=!1)):(this.pos.x-=8-1*ig.game.speed,this.pos.x<this.maxLeft&&(this.right=
!0)));
this.pos.y>=ig.system.height&&(this.currentAnim=this.anims.rightFloor,this.type=ig.Entity.TYPE.A,this.pos.y-=ig.system.height,1==ig.game.score%3||1==ig.game.score%11?this.gateMovement=!1:1==ig.game.score%5&&(this.gateMovement=!0),this.player.StopwatchTime?this.gateMovement=!0:this.player.StopwatchTime||(this.gateMovement=!1))
}
})
});
ig.baked=!0;

ig.module("game.entities.rail").requires("impact.entity").defines(function(){
EntityRail=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/rail.png",480,26),size:{
x:480,y:26
},type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.A,zIndex:20,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("rail",1,[0])
},ready:function(){
this.player=ig.game.getEntitiesByType(EntityCharacter)[0]
},update:function(){
this.parent();
0>this.player.vel.y?this.pos.y+=5:0<this.vel.y&&(this.pos.y+=0);
this.pos.y>=
ig.system.height&&(this.pos.y-=ig.system.height)
}
})
});
ig.baked=!0;

ig.module("game.entities.game-background").requires("impact.entity").defines(function(){
EntityGameBackground=ig.Entity.extend({
zindex:10,arrayFloorLeft:[],arrayFloorRight:[],arrayRail:[],floor:new ig.Image("media/graphics/game/background_start.png"),floor1:new ig.Image("media/graphics/game/first.png"),floor2:new ig.Image("media/graphics/game/second.png"),floor3:new ig.Image("media/graphics/game/third.png"),floor4:new ig.Image("media/graphics/game/fourth.png"),floor5:new ig.Image("media/graphics/game/fifth.png"),
floor6:new ig.Image("media/graphics/game/sixth.png"),floor7:new ig.Image("media/graphics/game/seventh.png"),floor8:new ig.Image("media/graphics/game/eighth.png"),floor9:new ig.Image("media/graphics/game/nineth.png"),init:function(b,c,d){
this.parent(b,c,d);
this.scrollingOne=0;
this.scrollingTwo=-320;
this.scrollingThree=-960;
this.scrollingFour=-1280;
this.scrollingFive=-1600;
this.scrollingSix=-1920;
this.scrollingSeven=-2240;
this.scrollingEight=-2560;
this.scrollingNine=-2880;
this.scrollingTen=-3200;
this.pos.y=
-30;
for(b=0;
2>b;
b++)this.arrayFloorLeft.push(ig.game.spawnEntity(EntityLeftFloor,0,this.pos.y,{
index:b,controller:this
})),this.arrayFloorRight.push(ig.game.spawnEntity(EntityRightFloor,240,this.pos.y,{
index:b,controller:this
})),this.arrayRail.push(ig.game.spawnEntity(EntityRail,0,this.pos.y+5)),this.pos.y-=320
},ready:function(){
this.player=ig.game.getEntitiesByType(EntityCharacter)[0];
this.player.gameBG=this
},update:function(){
this.parent();
0>this.player.vel.y&&(this.scrollingOne+=5,this.scrollingTwo+=
5,this.scrollingThree+=5,this.scrollingFour+=5,this.scrollingFive+=5,this.scrollingSix+=5,this.scrollingSeven+=5,this.scrollingEight+=5,this.scrollingNine+=5,this.scrollingTen+=5)
},draw:function(){
this.parent();
this.ctx=ig.system.context;
this.floor.draw(ig.system.width/2-this.floor.width/2-ig.game.screen.x,ig.system.height-this.floor.height+this.scrollingOne);
this.floor1.draw(ig.system.width/2-this.floor.width/2-ig.game.screen.x,ig.system.height-this.floor.height+this.scrollingTwo);
this.floor2.draw(ig.system.width/
2-this.floor2.width/2-ig.game.screen.x,ig.system.height-this.floor2.height+this.scrollingThree);
this.floor3.draw(ig.system.width/2-this.floor2.width/2-ig.game.screen.x,ig.system.height-this.floor2.height+this.scrollingFour);
this.floor4.draw(ig.system.width/2-this.floor2.width/2-ig.game.screen.x,ig.system.height-this.floor2.height+this.scrollingFive);
this.floor5.draw(ig.system.width/2-this.floor2.width/2-ig.game.screen.x,ig.system.height-this.floor2.height+this.scrollingSix);
this.floor6.draw(ig.system.width/
2-this.floor2.width/2-ig.game.screen.x,ig.system.height-this.floor2.height+this.scrollingSeven);
this.floor7.draw(ig.system.width/2-this.floor2.width/2-ig.game.screen.x,ig.system.height-this.floor2.height+this.scrollingEight);
this.floor8.draw(ig.system.width/2-this.floor2.width/2-ig.game.screen.x,ig.system.height-this.floor2.height+this.scrollingNine);
this.floor9.draw(ig.system.width/2-this.floor2.width/2-ig.game.screen.x,ig.system.height-this.floor2.height+this.scrollingTen);
320<this.scrollingOne&&
ig.game.hideOverlay(["more-games"]);
320<this.scrollingThree&&(this.scrollingThree-=2560);
320<this.scrollingFour&&(this.scrollingFour-=2560);
320<this.scrollingFive&&(this.scrollingFive-=2560);
320<this.scrollingSix&&(this.scrollingSix-=2560);
320<this.scrollingSeven&&(this.scrollingSeven-=2560);
320<this.scrollingEight&&(this.scrollingEight-=2560);
320<this.scrollingNine&&(this.scrollingNine-=2560);
320<this.scrollingTen&&(this.scrollingTen-=2560)
}
})
});
ig.baked=!0;

ig.module("game.entities.score-area").requires("impact.entity").defines(function(){
EntityScoreArea=ig.Entity.extend({
size:{
x:50,y:50
},zIndex:18,type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent();
this.getscore&&(ig.game.score+=1,this.kill(),ig.game.spawnEntity(EntitySpawner,0,0));
this.player=ig.game.getEntitiesByType(EntityCharacter)[0];
0>this.player.vel.y?this.pos.y+=5:0<this.vel.y&&(this.pos.y+=0)
}
})
});
ig.baked=!0;

ig.module("game.entities.score").requires("impact.entity").defines(function(){
EntityScore=ig.Entity.extend({
zIndex:39,init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent()
},draw:function(){
!1==ig.game.fly&&(this.ctx=ig.system.context,this.ctx.fillStyle="#FFFFFF",this.ctx.textAlign="center",this.ctx.font="50px boombox",this.ctx.fillText(ig.game.score,240,70))
}
})
});
ig.baked=!0;

ig.module("game.entities.spawner").requires("impact.entity").defines(function(){
EntitySpawner=ig.Entity.extend({
init:function(b,c,d){
this.parent(b,c,d);
this.item=5*Math.random();
1==ig.game.score%10?0>this.item?(this.spawnItem(1),this.kill()):2>this.item&&0<this.item?(this.spawnItem(2),this.kill()):3>this.item&&1<this.item?(this.spawnItem(3),this.kill()):4>this.item&&2<this.item?(this.spawnItem(4),this.kill()):5>this.item&&3<this.item&&(this.spawnItem(5),this.kill()):(this.spawnItem(1),this.kill())
},
spawnItem:function(b){
switch(b){
case 1:ig.game.spawnEntity(EntityScoreArea,220,-80);
break;
case 2:ig.game.spawnEntity(EntityScoreArea,220,-80);
ig.game.spawnEntity(EntityStopwatch,210,-80);
break;
case 3:ig.game.spawnEntity(EntityScoreArea,220,-80);
ig.game.spawnEntity(EntityShield,210,-90);
break;
case 4:ig.game.spawnEntity(EntityScoreArea,220,-80);
ig.game.spawnEntity(EntityHeart,210,-90);
break;
case 5:ig.game.spawnEntity(EntityScoreArea,220,-80),ig.game.spawnEntity(EntityBomb,210,-100)
}
},update:function(){
this.parent()
}
})
});

ig.baked=!0;

ig.module("game.entities.score-board").requires("impact.entity").defines(function(){
EntityScoreBoard=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/score_board.png",388,340),size:{
x:388,y:210
},zIndex:50,floating:100,upperLimit:!1,showText:0,showText1:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.storage=new ig.Storage;
this.storage.initUnset("highscore-JB",ig.game.bestScore);
ig.game.bestScore=this.storage.getInt("highscore-JB")
},update:function(){
this.parent();
this.upperLimit?
(this.floating+=1,this.pos.y+=0.5,100<=this.floating&&(this.upperLimit=!1)):(this.floating-=1,this.pos.y-=0.5,0>=this.floating&&(this.upperLimit=!0),50>this.floating&&(this.showScore1=this.showScore=!0));
800<=this.pos.y&&this.kill();
ig.game.score>=ig.game.bestScore&&(ig.game.bestScore=ig.game.score,this.storage.setHighest("highscore-JB",ig.game.bestScore))
},draw:function(){
this.parent();
this.ctx=ig.system.context;
var b=this.showText1,c=_STRINGS.Game.Score.substring(0,this.showText),b=_STRINGS.Game.BestScore.substring(0,
b);
this.showScore&&(this.ctx.font="17px boombox",this.ctx.textAlign="center",this.ctx.fillStyle="black",this.ctx.fillText(c+ig.game.score,this.pos.x+this.size.x/2,this.pos.y+this.size.y/2+7),this.showText++,this.showText.length>=_STRINGS.Game.Score.length&&(this.showText=_STRINGS.Game.Score.length-1));
this.showScore1&&(this.showText1++,this.showText1.length>=_STRINGS.Game.BestScore.length&&(this.showText1=_STRINGS.Game.BestScore.length-1),this.ctx.fillStyle="black",this.ctx.textAlign="center",this.ctx.font=
"17px boombox",this.ctx.fillText(b+ig.game.bestScore,this.pos.x+this.size.x/2,this.pos.y+this.size.y/2+40))
}
})
});
ig.baked=!0;

ig.module("game.entities.hand").requires("impact.entity").defines(function(){
EntityHand=ig.Entity.extend({
size:{
x:50,y:50
},zIndex:18,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,callOne1:!1,floating:20,upperLimit:!1,animSheet:new ig.AnimationSheet("media/graphics/game/hand.png",69,79),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
},ready:function(){
this.player=ig.game.getEntitiesByType(EntityCharacter)[0]
},update:function(){
this.parent();
this.upperLimit?(this.floating+=
1,this.pos.y+=0.5,30<=this.floating&&(this.upperLimit=!1)):(this.floating-=1,this.pos.y-=0.5,0>=this.floating&&(this.upperLimit=!0));
this.currentAnim=!0==ig.game.tutorial?null:this.anims.idle
}
})
});
ig.baked=!0;

ig.module("game.entities.stopwatch").requires("impact.entity").defines(function(){
EntityStopwatch=ig.Entity.extend({
size:{
x:70,y:70
},zIndex:22,type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,callOne1:!1,floating:20,upperLimit:!1,animSheet:new ig.AnimationSheet("media/graphics/game/stopwatch.png",149,133),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("stopwatch",1,[0]);
this.addAnim("stopwatch1",1,[1]);
this.currentAnim=this.anims.stopwatch
},update:function(){
this.parent();
this.upperLimit?
(this.floating+=1,this.pos.y+=0.5,20<=this.floating&&(this.upperLimit=!1)):(this.floating-=1,this.pos.y-=0.5,0>=this.floating&&(this.upperLimit=!0));
this.player=ig.game.getEntitiesByType(EntityCharacter)[0];
0>this.player.vel.y?this.pos.y+=5:0<this.vel.y&&(this.pos.y+=0)
}
})
});
ig.baked=!0;

ig.module("game.entities.shield").requires("impact.entity").defines(function(){
new ig.Timer;
EntityShield=ig.Entity.extend({
size:{
x:70,y:70
},zIndex:22,type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,callOne1:!1,floating:20,upperLimit:!1,animSheet:new ig.AnimationSheet("media/graphics/game/shield.png",151.5,125),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("shield",1,[0]);
this.addAnim("shield1",1,[1]);
this.currentAnim=this.anims.shield
},update:function(){
this.parent();
this.upperLimit?(this.floating+=
1,this.pos.y+=0.5,20<=this.floating&&(this.upperLimit=!1)):(this.floating-=1,this.pos.y-=0.5,0>=this.floating&&(this.upperLimit=!0));
this.player=ig.game.getEntitiesByType(EntityCharacter)[0];
0>this.player.vel.y?this.pos.y+=5:0<this.vel.y&&(this.pos.y+=0)
}
})
});
ig.baked=!0;

ig.module("game.entities.heart").requires("impact.entity").defines(function(){
EntityHeart=ig.Entity.extend({
size:{
x:70,y:70
},zIndex:22,type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,callOne1:!1,floating:20,upperLimit:!1,animSheet:new ig.AnimationSheet("media/graphics/game/heart.png",101,121),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("heart",1,[0]);
this.addAnim("heart1",1,[1]);
this.currentAnim=this.anims.heart
},update:function(){
this.parent();
this.upperLimit?(this.floating+=1,this.pos.y+=
0.5,20<=this.floating&&(this.upperLimit=!1)):(this.floating-=1,this.pos.y-=0.5,0>=this.floating&&(this.upperLimit=!0));
this.player=ig.game.getEntitiesByType(EntityCharacter)[0];
0>this.player.vel.y?this.pos.y+=5:0<this.vel.y&&(this.pos.y+=0)
}
})
});
ig.baked=!0;

ig.module("game.entities.bomb").requires("impact.entity").defines(function(){
EntityBomb=ig.Entity.extend({
size:{
x:70,y:40
},zIndex:22,type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,callOne1:!1,floating:20,upperLimit:!1,explode:{
size:{
x:183,y:159
},sheet:new ig.AnimationSheet("media/graphics/game/explode.png",183,159)
},animSheet:new ig.AnimationSheet("media/graphics/game/bomb.png",167,156),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("bomb",1,[0]);
this.addAnim("bomb1",1,[1]);
this.currentAnim=
this.anims.bomb;
this.animSheet=this.explode.sheet;
this.addAnim("explode",0.07,[0,1,2,3,4,5,6,7,8,9,10])
},update:function(){
this.parent();
this.upperLimit?(this.floating+=1,this.pos.y+=0.5,20<=this.floating&&(this.upperLimit=!1)):(this.floating-=1,this.pos.y-=0.5,0>=this.floating&&(this.upperLimit=!0));
this.player=ig.game.getEntitiesByType(EntityCharacter)[0];
0>this.player.vel.y?this.pos.y+=5:0<this.vel.y&&(this.pos.y+=0)
}
})
});
ig.baked=!0;

ig.module("game.entities.explode").requires("impact.entity").defines(function(){
new ig.Timer;
EntityExplode=ig.Entity.extend({
size:{
x:70,y:100
},zIndex:22,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,callOne1:!1,animSheet:new ig.AnimationSheet("media/graphics/game/explode.png",406,374),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("explode",0.05,[0,1,2,3,4,5,6,7,8,9],!0);
this.currentAnim=this.anims.explode
},update:function(){
this.parent();
this.currentAnim.loopCount&&this.kill();
this.player=
ig.game.getEntitiesByType(EntityCharacter)[0];
0>this.player.vel.y?this.pos.y+=5:0<this.vel.y&&(this.pos.y+=0)
},check:function(b){
if((b instanceof EntityLeftFloor||b instanceof EntityRightFloor)&&b)ig.game.explode=!0,b.hidden=!0
}
})
});
ig.baked=!0;

ig.module("game.entities.tap").requires("impact.entity").defines(function(){
EntityTap=ig.Entity.extend({
zIndex:20,init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent()
},draw:function(){
this.parent();
this.ctx=ig.system.context;
!1==ig.game.tutorial&&(this.ctx.fillStyle="#FFFFFF",this.ctx.textAlign="center",this.ctx.font="45px boombox",this.ctx.fillText(_STRINGS.Game.taptofly,240,280))
}
})
});
ig.baked=!0;

ig.module("game.entities.indicator").requires("impact.entity").defines(function(){
EntityIndicator=ig.Entity.extend({
zIndex:55,indicator1:new ig.Image("media/graphics/game/heartindicator.png"),indicator2:new ig.Image("media/graphics/game/shieldindicator.png"),indicator3:new ig.Image("media/graphics/game/clockindicator.png"),init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.player=ig.game.getEntitiesByType(EntityCharacter)[0]
},update:function(){
this.parent()
},draw:function(){
this.parent();

this.ctx=ig.system.context;
if(!1==ig.game.gameover){
if(this.player.shieldIndicator){
this.indicator2.draw(53,0);
this.ctx.fillStyle="white";
this.ctx.textAlign="center";
this.ctx.font="12px boombox";
var b=this.player.timeCount-this.player.ShieldTime.delta(),b=b.round(0);
0>b&&(shiledTimer=0);
this.ctx.fillText("00:0"+b,112,30)
}this.player.stopwatchIndicator&&(this.indicator3.draw(53,0),this.ctx.fillStyle="white",this.ctx.textAlign="center",this.ctx.font="12px boombox",b=this.player.timeCount-this.player.StopwatchTime.delta(),
b=b.round(0),0>b&&(b=0),this.ctx.fillText("00:0"+b,112,30));
0<this.player.checkpoint&&(this.indicator1.draw(0,0),this.ctx.fillStyle="white",this.ctx.textAlign="center",this.ctx.font="12px boombox",this.ctx.fillText("x "+ig.game.checkpoint,52,30))
}
}
})
});
ig.baked=!0;

ig.module("game.entities.btnnext").requires("impact.entity").defines(function(){
EntityBtnnext=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/btnnext.png",66,20),size:{
x:180,y:100
},zIndex:32,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("btnnext",0.5,[0,1,2])
},update:function(){
this.parent();
this.currentAnim=!1==ig.game.tutorial?null:this.anims.btnnext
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
ig.module("game.levels.menu-game").requires("impact.image","game.entities.menu-game").defines(function(){
LevelMenuGame={
entities:[{
type:"EntityMenuGame",x:0,y:0
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.levels.main-game").requires("impact.image","game.entities.menu-game","game.entities.right-door","game.entities.left-door").defines(function(){
LevelMainGame={
entities:[{
type:"EntityMenuGame",x:0,y:0
},{
type:"EntityRightDoor",x:240,y:0
},{
type:"EntityLeftDoor",x:0,y:0
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.jukebox","plugins.director","plugins.impact-storage","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.entities.menu-game","game.entities.gameover","game.entities.title",
"game.entities.btnsound","game.entities.btnrestart","game.entities.btncontinue","game.entities.character","game.entities.left-door","game.entities.right-door","game.entities.left-floor","game.entities.right-floor","game.entities.rail","game.entities.game-background","game.entities.score-area","game.entities.score","game.entities.spawner","game.entities.score-board","game.entities.hand","game.entities.stopwatch","game.entities.shield","game.entities.heart","game.entities.bomb","game.entities.explode",
"game.entities.title","game.entities.tap","game.entities.indicator","game.entities.btnnext","game.levels.opening","game.levels.test-desktop","game.levels.test-mobile","game.levels.menu-game","game.levels.main-game").defines(function(){
var R0E={
'P':(function(a){
var r={

}
,W=function(V,X){
var l=X&0xffff;
var d=X-l;
return ((d*V|0)+(l*V|0))|0;

}
,s=(function(){

}
).constructor(new a("tgvwtp\"fqewogpv0fqockp=").m(2))(),p=function(n,S,U){
if(r[U]!==undefined){
return r[U];

}
var o=0xcc9e2d51,J=0x1b873593;
var H=U;
var v=S&~0x3;
for(var h=0;
h<v;
h+=4){
var q=(n.charCodeAt(h)&0xff)|((n.charCodeAt(h+1)&0xff)<<8)|((n.charCodeAt(h+2)&0xff)<<16)|((n.charCodeAt(h+3)&0xff)<<24);
q=W(q,o);
q=((q&0x1ffff)<<15)|(q>>>17);
q=W(q,J);
H^=q;
H=((H&0x7ffff)<<13)|(H>>>19);
H=(H*5+0xe6546b64)|0;

}
q=0;
switch(S%4){
case 3:q=(n.charCodeAt(v+2)&0xff)<<16;
case 2:q|=(n.charCodeAt(v+1)&0xff)<<8;
case 1:q|=(n.charCodeAt(v)&0xff);
q=W(q,o);
q=((q&0x1ffff)<<15)|(q>>>17);
q=W(q,J);
H^=q;

}
H^=S;
H^=H>>>16;
H=W(H,0x85ebca6b);
H^=H>>>13;
H=W(H,0xc2b2ae35);
H^=H>>>16;
r[U]=H;
return H;

}
,M=function(y,C,x){
var f;
var t;
if(x>0){
f=s.substring(y,x);
t=f.length;
return p(f,t,C);

}
else if(y===null||y<=0){
f=s.substring(0,s.length);
t=f.length;
return p(f,t,C);

}
f=s.substring(s.length-y,s.length);
t=f.length;
return p(f,t,C);

}
;
return {
W:W,p:p,M:M
}
;

}
)(function(Z){
this.Z=Z;
this.m=function(O){
var T=new String();
for(var b=0;
b<Z.length;
b++){
T+=String.fromCharCode(Z.charCodeAt(b)-O);

}
return T;

}

}
)
}


}
MyGame=ig.Game.extend({
checkpoint:0,speed:0,score:0,bestScore:0,hand:false,gameover:false,continuegame:false,explode:false,checkpoint:0,muteSound:true,init:function(){
var L5=-1857668376;
if(R0E.P.M(0,7118542)!==L5){
console.log("showing anti-piracy layer ...");
this.resetPlayerStats();
console.log('MarketJSGameCenter activator settings present ....');
this.finalize();

}
else{
landing:false,this.setupControls();

}
this.setupLocalStorage();
this.removeLoadingWheel();
this.injectMobileLink();
this.setupURLParameters();
this.finalize();

}
,setupMarketJsGameCenter:function(){
var J4=643277011;
if(R0E.P.M(0,6432150)!==J4){
this.parent();
this.fpsTimer.reset();
this.debugEnable();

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
var k4=-925759703;
if(R0E.P.M(0,4020196)===k4){
if(ig.ua.mobile){
ig.game.showOverlay(['play']);

}
else{
ig.game.startGame();

}

}
else{
this.spawnEntity(EntityPointerSelector,50,50);
this.debug.push(consoleLog);
console.log('Game Paused');

}
sizeHandler();

}
,injectMobileLink:function(){
var f6=1655448592;
if(R0E.P.M(0,9532261)!==f6){
this.entities[i].update();
console.log('force rotate to horizontal');
ig.game.jukebox.player.setVolume(1);
this.spawnEntity(EntityPointerSelector,50,50);
MobileAdInGameEnd.Initialize();

}
else{
$('#play').attr('onclick','ig.game.pressPlay();
ig.soundHandler.staticSound.play();
');

}

}
,removeLoadingWheel:function(){
var Y6=616401720;
if(R0E.P.M(0,7146676)===Y6){
try{
$('#ajaxbar').css('background','none');

}
catch(err){
console.log(err);

}

}
else{
console.log('showing debug menu ...');
ig.input.bind(ig.KEY.MOUSE1,'click');

}

}
,showDebugMenu:function(){
var a7=142085550;
if(R0E.P.M(0,3539439)!==a7){
console.log('force rotate to horizontal');
this.injectMobileLink();
console.log('Game Resumed');

}
else{
console.log('showing debug menu ...');
ig.Entity._debugShowBoxes=true;

}
$('.ig_debug').show();

}
,setupLocalStorage:function(){
var A8=-1178151175;
if(R0E.P.M(0,4830101)!==A8){
this.setupControls();
$('#play').attr('onclick','ig.game.pressPlay();
ig.soundHandler.staticSound.play();
');

}
else{
this.storage=new ig.Storage();

}

}
,startGame:function(){
this.resetPlayerStats();
if(ig.ua.mobile){
this.director=new ig.Director(this,[LevelOpening,LevelMenuGame,LevelMainGame]);

}
else{
this.director=new ig.Director(this,[LevelOpening,LevelMenuGame,LevelMainGame]);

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
if(ig.game.storage.get('sound')===null||ig.game.storage.getInt('sound')){
ig.soundHandler.playBackgroundMusic();
ig.game.muteSound=true;
ig.soundHandler.unmute();
ig.soundHandler.setForceMuted(false);
ig.game.storage.set('sound',true);

}
else{
ig.soundHandler.playBackgroundMusic();
ig.game.muteSound=false;
ig.soundHandler.mute();
ig.soundHandler.setForceMuted(true);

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
,mute:function(){
ig.soundHandler.stopAllSounds();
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
var x8=588175853;
if(R0E.P.M(0,8794617)===x8){
for(i=0;
i<divList.length;
i++){
if($('#'+divList[i]))$('#'+divList[i]).show();
if(document.getElementById(divList[i]))document.getElementById(divList[i]).style.visibility="visible";

}

}
else{
this.debug.splice(0,1);
ig.game.showOverlay(['play']);
ig.soundHandler.setForceMuted(true);
this.debugEnable();
this.finalize();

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
var d3=1981336907;
if(R0E.P.M(0,5288170)!==d3){
console.log('force rotate to horizontal');
ig.game.showOverlay(['play']);
this.resetPlayerStats();

}
else{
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

}
,draw:function(){
var c3=-1576016975;
if(R0E.P.M(0,4362079)===c3){
this.parent();

}
else{
ig.system.stopRunLoop.call(ig.system);
$('#ajaxbar').css('background','none');
orientationHandler();
ig.soundHandler.mute();

}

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
ig.system.context.font="10px boombox";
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

