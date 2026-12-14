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
var a=_SETTINGS.Ad.Mobile.Preroll.Rotation.Weight,c=a.MobileAdInGamePreroll,d=
c+a.MobileAdInGamePreroll2,a=d+a.MobileAdInGamePreroll3,g=Math.floor(100*Math.random());
console.log("seed: ",g);
g<=c?this.selectedOverlayName="MobileAdInGamePreroll":g<=d?this.selectedOverlayName="MobileAdInGamePreroll2":g<=a&&(this.selectedOverlayName="MobileAdInGamePreroll3");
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
},Timer:function(a){
var c=a,d=setInterval(function(){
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
var a=_SETTINGS.Ad.Mobile.Header.Rotation.Weight,c=a.MobileAdInGameHeader,d=c+a.MobileAdInGameHeader2,a=d+a.MobileAdInGameHeader3,g=Math.floor(100*Math.random());
console.log("seed: ",g);
g<=c?this.selectedOverlayName="MobileAdInGameHeader":g<=d?this.selectedOverlayName="MobileAdInGameHeader2":
g<=a&&(this.selectedOverlayName="MobileAdInGameHeader3");
console.log("Ad rotating header enabled")
}else this.selectedOverlayName="MobileAdInGameHeader",console.log("Ad rotating header disabled");
this.div=$("#"+this.selectedOverlayName);
this.game=$("#game");
this.div.width(this.ad_width);
this.div.height(this.ad_height);
this.div.css("left",this.game.position().left+(this.game.width()-this.div.width())/2);
this.div.css("top",0);
this.div.show(this.Timer(this.ad_duration))
},Timer:function(a){
var c=setInterval(function(){
a--;

0>a&&(MobileAdInGameHeader.div.hide(),clearInterval(c))
},1E3)
}
};
var MobileAdInGameFooter={
ad_duration:_SETTINGS.Ad.Mobile.Footer.Duration,ad_width:_SETTINGS.Ad.Mobile.Footer.Width,ad_height:_SETTINGS.Ad.Mobile.Footer.Height,Initialize:function(){
if(_SETTINGS.Ad.Mobile.Footer.Rotation.Enabled){
var a=_SETTINGS.Ad.Mobile.Footer.Rotation.Weight,c=a.MobileAdInGameFooter,d=c+a.MobileAdInGameFooter2,a=d+a.MobileAdInGameFooter3,g=Math.floor(100*Math.random());
console.log("seed: ",g);
g<=c?this.selectedOverlayName="MobileAdInGameFooter":g<=d?this.selectedOverlayName="MobileAdInGameFooter2":
g<=a&&(this.selectedOverlayName="MobileAdInGameFooter3");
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
Timer:function(a){
var c=setInterval(function(){
a--;
0>a&&(MobileAdInGameFooter.div.hide(),clearInterval(c))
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
var a=_SETTINGS.Ad.Mobile.End.Rotation.Weight,c=a.MobileAdInGameEnd,d=c+a.MobileAdInGameEnd2,a=d+a.MobileAdInGameEnd3,
g=Math.floor(100*Math.random());
console.log("seed: ",g);
g<=c?this.selectedOverlayName="MobileAdInGameEnd":g<=d?this.selectedOverlayName="MobileAdInGameEnd2":g<=a&&(this.selectedOverlayName="MobileAdInGameEnd3");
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
Timer:function(a){
var c=a,d=setInterval(function(){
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
(function(a,c){
function d(m,a,f){
if(f===c&&1===m.nodeType)if(f="data-"+a.replace(tc,"-$1").toLowerCase(),f=m.getAttribute(f),"string"==typeof f){
try{
f="true"===f?!0:"false"===f?!1:"null"===f?null:+f+""===f?+f:uc.test(f)?e.parseJSON(f):f
}catch(C){

}e.data(m,a,f)
}else f=c;
return f
}function g(m){
for(var a in m)if(!("data"===a&&e.isEmptyObject(m[a]))&&"toJSON"!==a)return!1;
return!0
}function l(){
return!1
}function p(){
return!0
}function v(m){
return!m||!m.parentNode||11===m.parentNode.nodeType
}function z(m,
a){
do m=m[a];
while(m&&1!==m.nodeType);
return m
}function t(m,a,f){
a=a||0;
if(e.isFunction(a))return e.grep(m,function(m,e){
return!!a.call(m,e,m)===f
});
if(a.nodeType)return e.grep(m,function(m){
return m===a===f
});
if("string"==typeof a){
var c=e.grep(m,function(m){
return 1===m.nodeType
});
if(vc.test(a))return e.filter(a,c,!f);
a=e.filter(a,c)
}return e.grep(m,function(m){
return 0<=e.inArray(m,a)===f
})
}function y(m){
var a=xb.split("|");
m=m.createDocumentFragment();
if(m.createElement)for(;
a.length;
)m.createElement(a.pop());

return m
}function A(m,a){
if(1===a.nodeType&&e.hasData(m)){
var f,c,D;
c=e._data(m);
var d=e._data(a,c),s=c.events;
if(s)for(f in delete d.handle,d.events={

},s){
c=0;
for(D=s[f].length;
c<D;
c++)e.event.add(a,f,s[f][c])
}d.data&&(d.data=e.extend({

},d.data))
}
}function n(m,a){
var f;
1===a.nodeType&&(a.clearAttributes&&a.clearAttributes(),a.mergeAttributes&&a.mergeAttributes(m),f=a.nodeName.toLowerCase(),"object"===f?(a.parentNode&&(a.outerHTML=m.outerHTML),e.support.html5Clone&&m.innerHTML&&!e.trim(a.innerHTML)&&
(a.innerHTML=m.innerHTML)):"input"===f&&yb.test(m.type)?(a.defaultChecked=a.checked=m.checked,a.value!==m.value&&(a.value=m.value)):"option"===f?a.selected=m.defaultSelected:"input"===f||"textarea"===f?a.defaultValue=m.defaultValue:"script"===f&&a.text!==m.text&&(a.text=m.text),a.removeAttribute(e.expando))
}function q(m){
return"undefined"!=typeof m.getElementsByTagName?m.getElementsByTagName("*"):"undefined"!=typeof m.querySelectorAll?m.querySelectorAll("*"):[]
}function r(m){
yb.test(m.type)&&(m.defaultChecked=
m.checked)
}function x(m,a){
if(a in m)return a;
for(var f=a.charAt(0).toUpperCase()+a.slice(1),e=a,c=zb.length;
c--;
)if(a=zb[c]+f,a in m)return a;
return e
}function N(m,a){
return m=a||m,"none"===e.css(m,"display")||!e.contains(m.ownerDocument,m)
}function H(m,a){
for(var f,c,D=[],d=0,s=m.length;
d<s;
d++)f=m[d],f.style&&(D[d]=e._data(f,"olddisplay"),a?(!D[d]&&"none"===f.style.display&&(f.style.display=""),""===f.style.display&&N(f)&&(D[d]=e._data(f,"olddisplay",L(f.nodeName)))):(c=R(f,"display"),!D[d]&&"none"!==
c&&e._data(f,"olddisplay",c)));
for(d=0;
d<s;
d++)if(f=m[d],f.style&&(!a||"none"===f.style.display||""===f.style.display))f.style.display=a?D[d]||"":"none";
return m
}function F(m,a,f){
return(m=wc.exec(a))?Math.max(0,m[1]-(f||0))+(m[2]||"px"):a
}function Ya(m,a,f,c){
a=f===(c?"border":"content")?4:"width"===a?1:0;
for(var D=0;
4>a;
a+=2)"margin"===f&&(D+=e.css(m,f+fa[a],!0)),c?("content"===f&&(D-=parseFloat(R(m,"padding"+fa[a]))||0),"margin"!==f&&(D-=parseFloat(R(m,"border"+fa[a]+"Width"))||0)):(D+=parseFloat(R(m,
"padding"+fa[a]))||0,"padding"!==f&&(D+=parseFloat(R(m,"border"+fa[a]+"Width"))||0));
return D
}function M(m,a,f){
var c="width"===a?m.offsetWidth:m.offsetHeight,D=!0,d=e.support.boxSizing&&"border-box"===e.css(m,"boxSizing");
if(0>=c||null==c){
c=R(m,a);
if(0>c||null==c)c=m.style[a];
if(za.test(c))return c;
D=d&&(e.support.boxSizingReliable||c===m.style[a]);
c=parseFloat(c)||0
}return c+Ya(m,a,f||(d?"border":"content"),D)+"px"
}function L(m){
if(Za[m])return Za[m];
var a=e("<"+m+">").appendTo(B.body),f=a.css("display");

a.remove();
if("none"===f||""===f){
ma=B.body.appendChild(ma||e.extend(B.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!na||!ma.createElement)na=(ma.contentWindow||ma.contentDocument).document,na.write("<!doctype html><html><body>"),na.close();
a=na.body.appendChild(na.createElement(m));
f=R(a,"display");
B.body.removeChild(ma)
}return Za[m]=f,f
}function Q(m,a,f,c){
var D;
if(e.isArray(a))e.each(a,function(a,u){
f||xc.test(m)?c(m,u):Q(m+"["+("object"==typeof u?a:"")+"]",u,f,c)
});
else if(!f&&
"object"===e.type(a))for(D in a)Q(m+"["+D+"]",a[D],f,c);
else c(m,a)
}function Aa(m){
return function(a,f){
"string"!=typeof a&&(f=a,a="*");
var c,D,d=a.toLowerCase().split(ga),s=0,n=d.length;
if(e.isFunction(f))for(;
s<n;
s++)c=d[s],(D=/^\+/.test(c))&&(c=c.substr(1)||"*"),c=m[c]=m[c]||[],c[D?"unshift":"push"](f)
}
}function oa(m,a,f,e,D,d){
D=D||a.dataTypes[0];
d=d||{

};
d[D]=!0;
var s;
D=m[D];
for(var n=0,g=D?D.length:0,l=m===$a;
n<g&&(l||!s);
n++)s=D[n](a,f,e),"string"==typeof s&&(!l||d[s]?s=c:(a.dataTypes.unshift(s),
s=oa(m,a,f,e,s,d)));
return(l||!s)&&!d["*"]&&(s=oa(m,a,f,e,"*",d)),s
}function ta(m,a){
var f,C,d=e.ajaxSettings.flatOptions||{

};
for(f in a)a[f]!==c&&((d[f]?m:C||(C={

}))[f]=a[f]);
C&&e.extend(!0,m,C)
}function Ab(){
try{
return new a.XMLHttpRequest
}catch(m){

}
}function Bb(){
return setTimeout(function(){
Ba=c
},0),Ba=e.now()
}function Cb(m,a,f){
var c,d=0,E=Ca.length,s=e.Deferred().always(function(){
delete n.elem
}),n=function(){
for(var a=Ba||Bb(),a=Math.max(0,g.startTime+g.duration-a),u=1-(a/g.duration||0),f=
0,c=g.tweens.length;
f<c;
f++)g.tweens[f].run(u);
return s.notifyWith(m,[g,u,a]),1>u&&c?a:(s.resolveWith(m,[g]),!1)
},g=s.promise({
elem:m,props:e.extend({

},a),opts:e.extend(!0,{
specialEasing:{

}
},f),originalProperties:a,originalOptions:f,startTime:Ba||Bb(),duration:f.duration,tweens:[],createTween:function(a,u){
var f=e.Tween(m,g.opts,a,u,g.opts.specialEasing[a]||g.opts.easing);
return g.tweens.push(f),f
},stop:function(a){
for(var u=0,f=a?g.tweens.length:0;
u<f;
u++)g.tweens[u].run(1);
return a?s.resolveWith(m,
[g,a]):s.rejectWith(m,[g,a]),this
}
});
a=g.props;
f=g.opts.specialEasing;
var l,q,r,p;
for(c in a)if(l=e.camelCase(c),q=f[l],r=a[c],e.isArray(r)&&(q=r[1],r=a[c]=r[0]),c!==l&&(a[l]=r,delete a[c]),(p=e.cssHooks[l])&&"expand"in p)for(c in r=p.expand(r),delete a[l],r)c in a||(a[c]=r[c],f[c]=q);
else f[l]=q;
for(;
d<E;
d++)if(c=Ca[d].call(g,m,a,g.opts))return c;
var t=g;
e.each(a,function(m,a){
for(var u=(ua[m]||[]).concat(ua["*"]),f=0,c=u.length;
f<c&&!u[f].call(t,m,a);
f++);

});
return e.isFunction(g.opts.start)&&g.opts.start.call(m,
g),e.fx.timer(e.extend(n,{
anim:g,queue:g.opts.queue,elem:m
})),g.progress(g.opts.progress).done(g.opts.done,g.opts.complete).fail(g.opts.fail).always(g.opts.always)
}function T(m,a,f,c,e){
return new T.prototype.init(m,a,f,c,e)
}function Da(m,a){
var f,c={
height:m
},e=0;
for(a=a?1:0;
4>e;
e+=2-a)f=fa[e],c["margin"+f]=c["padding"+f]=m;
return a&&(c.opacity=c.width=m),c
}function Db(m){
return e.isWindow(m)?m:9===m.nodeType?m.defaultView||m.parentWindow:!1
}var Eb,Ea,B=a.document,zc=a.location,Ac=a.navigator,Bc=
a.jQuery,Cc=a.$,Fb=Array.prototype.push,aa=Array.prototype.slice,Gb=Array.prototype.indexOf,Dc=Object.prototype.toString,ab=Object.prototype.hasOwnProperty,bb=String.prototype.trim,e=function(m,a){
return new e.fn.init(m,a,Eb)
},Fa=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Ec=/\S/,ga=/\s+/,Fc=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Gc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Hb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Hc=/^[\],:{

}\s]*$/,Ic=/(?:^|:|,)(?:\s*\[)+/g,Jc=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,Kc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,
Lc=/^-ms-/,Mc=/-([\da-z])/gi,Nc=function(m,a){
return(a+"").toUpperCase()
},Ga=function(){
B.addEventListener?(B.removeEventListener("DOMContentLoaded",Ga,!1),e.ready()):"complete"===B.readyState&&(B.detachEvent("onreadystatechange",Ga),e.ready())
},Ib={

};
e.fn=e.prototype={
constructor:e,init:function(m,a,f){
var C,d;
if(!m)return this;
if(m.nodeType)return this.context=this[0]=m,this.length=1,this;
if("string"==typeof m){
"<"===m.charAt(0)&&">"===m.charAt(m.length-1)&&3<=m.length?C=[null,m,null]:C=Gc.exec(m);

if(C&&(C[1]||!a)){
if(C[1])return a=a instanceof e?a[0]:a,d=a&&a.nodeType?a.ownerDocument||a:B,m=e.parseHTML(C[1],d,!0),Hb.test(C[1])&&e.isPlainObject(a)&&this.attr.call(m,a,!0),e.merge(this,m);
if((a=B.getElementById(C[2]))&&a.parentNode){
if(a.id!==C[2])return f.find(m);
this.length=1;
this[0]=a
}return this.context=B,this.selector=m,this
}return!a||a.jquery?(a||f).find(m):this.constructor(a).find(m)
}return e.isFunction(m)?f.ready(m):(m.selector!==c&&(this.selector=m.selector,this.context=m.context),e.makeArray(m,
this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return aa.call(this)
},get:function(m){
return null==m?this.toArray():0>m?this[this.length+m]:this[m]
},pushStack:function(m,a,f){
m=e.merge(this.constructor(),m);
return m.prevObject=this,m.context=this.context,"find"===a?m.selector=this.selector+(this.selector?" ":"")+f:a&&(m.selector=this.selector+"."+a+"("+f+")"),m
},each:function(m,a){
return e.each(this,m,a)
},ready:function(m){
return e.ready.promise().done(m),
this
},eq:function(m){
return m=+m,-1===m?this.slice(m):this.slice(m,m+1)
},first:function(){
return this.eq(0)
},last:function(){
return this.eq(-1)
},slice:function(){
return this.pushStack(aa.apply(this,arguments),"slice",aa.call(arguments).join(","))
},map:function(m){
return this.pushStack(e.map(this,function(a,f){
return m.call(a,f,a)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Fb,sort:[].sort,splice:[].splice
};
e.fn.init.prototype=e.fn;
e.extend=e.fn.extend=function(){
var m,
a,f,C,d,E,s=arguments[0]||{

},n=1,g=arguments.length,l=!1;
"boolean"==typeof s&&(l=s,s=arguments[1]||{

},n=2);
"object"!=typeof s&&!e.isFunction(s)&&(s={

});
for(g===n&&(s=this,--n);
n<g;
n++)if(null!=(m=arguments[n]))for(a in m)f=s[a],C=m[a],s!==C&&(l&&C&&(e.isPlainObject(C)||(d=e.isArray(C)))?(d?(d=!1,E=f&&e.isArray(f)?f:[]):E=f&&e.isPlainObject(f)?f:{

},s[a]=e.extend(l,E,C)):C!==c&&(s[a]=C));
return s
};
e.extend({
noConflict:function(m){
return a.$===e&&(a.$=Cc),m&&a.jQuery===e&&(a.jQuery=Bc),e
},isReady:!1,
readyWait:1,holdReady:function(m){
m?e.readyWait++:e.ready(!0)
},ready:function(m){
if(!(!0===m?--e.readyWait:e.isReady)){
if(!B.body)return setTimeout(e.ready,1);
e.isReady=!0;
!0!==m&&0<--e.readyWait||(Ea.resolveWith(B,[e]),e.fn.trigger&&e(B).trigger("ready").off("ready"))
}
},isFunction:function(m){
return"function"===e.type(m)
},isArray:Array.isArray||function(m){
return"array"===e.type(m)
},isWindow:function(m){
return null!=m&&m==m.window
},isNumeric:function(m){
return!isNaN(parseFloat(m))&&isFinite(m)
},
type:function(m){
return null==m?String(m):Ib[Dc.call(m)]||"object"
},isPlainObject:function(m){
if(!m||"object"!==e.type(m)||m.nodeType||e.isWindow(m))return!1;
try{
if(m.constructor&&!ab.call(m,"constructor")&&!ab.call(m.constructor.prototype,"isPrototypeOf"))return!1
}catch(a){
return!1
}for(var f in m);
return f===c||ab.call(m,f)
},isEmptyObject:function(m){
for(var a in m)return!1;
return!0
},error:function(m){
throw Error(m);

},parseHTML:function(m,a,f){
var c;
return!m||"string"!=typeof m?null:("boolean"==
typeof a&&(f=a,a=0),a=a||B,(c=Hb.exec(m))?[a.createElement(c[1])]:(c=e.buildFragment([m],a,f?null:[]),e.merge([],(c.cacheable?e.clone(c.fragment):c.fragment).childNodes)))
},parseJSON:function(m){
if(!m||"string"!=typeof m)return null;
m=e.trim(m);
if(a.JSON&&a.JSON.parse)return a.JSON.parse(m);
if(Hc.test(m.replace(Jc,"@").replace(Kc,"]").replace(Ic,"")))return(new Function("return "+m))();
e.error("Invalid JSON: "+m)
},parseXML:function(m){
var u,f;
if(!m||"string"!=typeof m)return null;
try{
a.DOMParser?
(f=new DOMParser,u=f.parseFromString(m,"text/xml")):(u=new ActiveXObject("Microsoft.XMLDOM"),u.async="false",u.loadXML(m))
}catch(C){
u=c
}return(!u||!u.documentElement||u.getElementsByTagName("parsererror").length)&&e.error("Invalid XML: "+m),u
},noop:function(){

},globalEval:function(m){
m&&Ec.test(m)&&(a.execScript||function(m){
a.eval.call(a,m)
})(m)
},camelCase:function(m){
return m.replace(Lc,"ms-").replace(Mc,Nc)
},nodeName:function(m,a){
return m.nodeName&&m.nodeName.toLowerCase()===a.toLowerCase()
},
each:function(m,a,f){
var C,d=0,E=m.length,s=E===c||e.isFunction(m);
if(f)if(s)for(C in m){
if(!1===a.apply(m[C],f))break
}else for(;
d<E&&!1!==a.apply(m[d++],f);
);
else if(s)for(C in m){
if(!1===a.call(m[C],C,m[C]))break
}else for(;
d<E&&!1!==a.call(m[d],d,m[d++]);
);
return m
},trim:bb&&!bb.call("\ufeff\u00a0")?function(m){
return null==m?"":bb.call(m)
}:function(m){
return null==m?"":(m+"").replace(Fc,"")
},makeArray:function(m,a){
var f,c=a||[];
return null!=m&&(f=e.type(m),null==m.length||"string"===f||"function"===
f||"regexp"===f||e.isWindow(m)?Fb.call(c,m):e.merge(c,m)),c
},inArray:function(m,a,f){
var c;
if(a){
if(Gb)return Gb.call(a,m,f);
c=a.length;
for(f=f?0>f?Math.max(0,c+f):f:0;
f<c;
f++)if(f in a&&a[f]===m)return f
}return-1
},merge:function(m,a){
var f=a.length,e=m.length,d=0;
if("number"==typeof f)for(;
d<f;
d++)m[e++]=a[d];
else for(;
a[d]!==c;
)m[e++]=a[d++];
return m.length=e,m
},grep:function(m,a,f){
var c,e=[],d=0,s=m.length;
for(f=!!f;
d<s;
d++)c=!!a(m[d],d),f!==c&&e.push(m[d]);
return e
},map:function(m,a,f){
var C,
d,E=[],s=0,n=m.length;
if(m instanceof e||n!==c&&"number"==typeof n&&(0<n&&m[0]&&m[n-1]||0===n||e.isArray(m)))for(;
s<n;
s++)C=a(m[s],s,f),null!=C&&(E[E.length]=C);
else for(d in m)C=a(m[d],d,f),null!=C&&(E[E.length]=C);
return E.concat.apply([],E)
},guid:1,proxy:function(m,a){
var f,C,d;
return"string"==typeof a&&(f=m[a],a=m,m=f),e.isFunction(m)?(C=aa.call(arguments,2),d=function(){
return m.apply(a,C.concat(aa.call(arguments)))
},d.guid=m.guid=m.guid||e.guid++,d):c
},access:function(m,a,f,C,d,E,s){
var n,g=
null==f,l=0,q=m.length;
if(f&&"object"==typeof f){
for(l in f)e.access(m,a,l,f[l],1,E,C);
d=1
}else if(C!==c){
n=s===c&&e.isFunction(C);
g&&(n?(n=a,a=function(m,a,u){
return n.call(e(m),u)
}):(a.call(m,C),a=null));
if(a)for(;
l<q;
l++)a(m[l],f,n?C.call(m[l],l,a(m[l],f)):C,s);
d=1
}return d?m:g?a.call(m):q?a(m[0],f):E
},now:function(){
return(new Date).getTime()
}
});
e.ready.promise=function(m){
if(!Ea)if(Ea=e.Deferred(),"complete"===B.readyState)setTimeout(e.ready,1);
else if(B.addEventListener)B.addEventListener("DOMContentLoaded",
Ga,!1),a.addEventListener("load",e.ready,!1);
else{
B.attachEvent("onreadystatechange",Ga);
a.attachEvent("onload",e.ready);
var u=!1;
try{
u=null==a.frameElement&&B.documentElement
}catch(f){

}u&&u.doScroll&&function D(){
if(!e.isReady){
try{
u.doScroll("left")
}catch(m){
return setTimeout(D,50)
}e.ready()
}
}()
}return Ea.promise(m)
};
e.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(m,a){
Ib["[object "+a+"]"]=a.toLowerCase()
});
Eb=e(B);
var Jb={

};
e.Callbacks=function(m){
var a;
if("string"==
typeof m){
if(!(a=Jb[m])){
a=m;
var f=Jb[a]={

};
a=(e.each(a.split(ga),function(m,a){
f[a]=!0
}),f)
}
}else a=e.extend({

},m);
m=a;
var C,d,n,s,g,l,q=[],r=!m.once&&[],p=function(a){
C=m.memory&&a;
d=!0;
l=s||0;
s=0;
g=q.length;
for(n=!0;
q&&l<g;
l++)if(!1===q[l].apply(a[0],a[1])&&m.stopOnFalse){
C=!1;
break
}n=!1;
q&&(r?r.length&&p(r.shift()):C?q=[]:t.disable())
},t={
add:function(){
if(q){
var a=q.length;
(function yc(a){
e.each(a,function(a,u){
var f=e.type(u);
"function"===f&&(!m.unique||!t.has(u))?q.push(u):u&&u.length&&"string"!==
f&&yc(u)
})
})(arguments);
n?g=q.length:C&&(s=a,p(C))
}return this
},remove:function(){
return q&&e.each(arguments,function(m,a){
for(var u;
-1<(u=e.inArray(a,q,u));
)q.splice(u,1),n&&(u<=g&&g--,u<=l&&l--)
}),this
},has:function(m){
return-1<e.inArray(m,q)
},empty:function(){
return q=[],this
},disable:function(){
return q=r=C=c,this
},disabled:function(){
return!q
},lock:function(){
return r=c,C||t.disable(),this
},locked:function(){
return!r
},fireWith:function(m,a){
return a=a||[],a=[m,a.slice?a.slice():a],q&&(!d||r)&&
(n?r.push(a):p(a)),this
},fire:function(){
return t.fireWith(this,arguments),this
},fired:function(){
return!!d
}
};
return t
};
e.extend({
Deferred:function(m){
var a=[["resolve","done",e.Callbacks("once memory"),"resolved"],["reject","fail",e.Callbacks("once memory"),"rejected"],["notify","progress",e.Callbacks("memory")]],f="pending",c={
state:function(){
return f
},always:function(){
return d.done(arguments).fail(arguments),this
},then:function(){
var m=arguments;
return e.Deferred(function(f){
e.each(a,function(a,
u){
var c=u[0],C=m[a];
d[u[1]](e.isFunction(C)?function(){
var m=C.apply(this,arguments);
m&&e.isFunction(m.promise)?m.promise().done(f.resolve).fail(f.reject).progress(f.notify):f[c+"With"](this===d?f:this,[m])
}:f[c])
});
m=null
}).promise()
},promise:function(m){
return null!=m?e.extend(m,c):c
}
},d={

};
return c.pipe=c.then,e.each(a,function(m,e){
var n=e[2],g=e[3];
c[e[1]]=n.add;
g&&n.add(function(){
f=g
},a[m^1][2].disable,a[2][2].lock);
d[e[0]]=n.fire;
d[e[0]+"With"]=n.fireWith
}),c.promise(d),m&&m.call(d,d),d
},
when:function(m){
var a=0,f=aa.call(arguments),c=f.length,d=1!==c||m&&e.isFunction(m.promise)?c:0,n=1===d?m:e.Deferred(),s=function(m,a,u){
return function(f){
a[m]=this;
u[m]=1<arguments.length?aa.call(arguments):f;
u===g?n.notifyWith(a,u):--d||n.resolveWith(a,u)
}
},g,l,q;
if(1<c){
g=Array(c);
l=Array(c);
for(q=Array(c);
a<c;
a++)f[a]&&e.isFunction(f[a].promise)?f[a].promise().done(s(a,q,f)).fail(n.reject).progress(s(a,l,g)):--d
}return d||n.resolveWith(q,f),n.promise()
}
});
var Oc=e,cb,P,Ha,ha,Ia,Ja,U,ia,Ka,db,
va,Kb,K=B.createElement("div");
K.setAttribute("className","t");
K.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";
Ha=K.getElementsByTagName("*");
ha=K.getElementsByTagName("a")[0];
ha.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Ha||!Ha.length)cb={

};
else{
Ia=B.createElement("select");
Ja=Ia.appendChild(B.createElement("option"));
U=K.getElementsByTagName("input")[0];
P={
leadingWhitespace:3===K.firstChild.nodeType,tbody:!K.getElementsByTagName("tbody").length,htmlSerialize:!!K.getElementsByTagName("link").length,
style:/top/.test(ha.getAttribute("style")),hrefNormalized:"/a"===ha.getAttribute("href"),opacity:/^0.5/.test(ha.style.opacity),cssFloat:!!ha.style.cssFloat,checkOn:"on"===U.value,optSelected:Ja.selected,getSetAttribute:"t"!==K.className,enctype:!!B.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==B.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===B.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
U.checked=!0;
P.noCloneChecked=U.cloneNode(!0).checked;
Ia.disabled=!0;
P.optDisabled=!Ja.disabled;
try{
delete K.test
}catch(Qd){
P.deleteExpando=!1
}!K.addEventListener&&K.attachEvent&&K.fireEvent&&(K.attachEvent("onclick",Kb=function(){
P.noCloneEvent=!1
}),K.cloneNode(!0).fireEvent("onclick"),K.detachEvent("onclick",Kb));
U=B.createElement("input");
U.value="t";
U.setAttribute("type","radio");
P.radioValue="t"===U.value;
U.setAttribute("checked",
"checked");
U.setAttribute("name","t");
K.appendChild(U);
ia=B.createDocumentFragment();
ia.appendChild(K.lastChild);
P.checkClone=ia.cloneNode(!0).cloneNode(!0).lastChild.checked;
P.appendChecked=U.checked;
ia.removeChild(U);
ia.appendChild(K);
if(K.attachEvent)for(db in{
submit:!0,change:!0,focusin:!0
})Ka="on"+db,(va=Ka in K)||(K.setAttribute(Ka,"return;
"),va="function"==typeof K[Ka]),P[db+"Bubbles"]=va;
cb=(e(function(){
var m,u,f,c,e=B.getElementsByTagName("body")[0];
e&&(m=B.createElement("div"),m.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",e.insertBefore(m,e.firstChild),u=B.createElement("div"),m.appendChild(u),u.innerHTML="<table><tr><td></td><td>t</td></tr></table>",f=u.getElementsByTagName("td"),f[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",va=0===f[0].offsetHeight,f[0].style.display="",f[1].style.display="none",P.reliableHiddenOffsets=va&&0===f[0].offsetHeight,u.innerHTML="",u.style.cssText="box-sizing:border-box;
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
P.boxSizing=4===u.offsetWidth,P.doesNotIncludeMarginInBodyOffset=1!==e.offsetTop,a.getComputedStyle&&(P.pixelPosition="1%"!==(a.getComputedStyle(u,null)||{

}).top,P.boxSizingReliable="4px"===(a.getComputedStyle(u,null)||{
width:"4px"
}).width,c=B.createElement("div"),c.style.cssText=u.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",c.style.marginRight=c.style.width="0",u.style.width="1px",u.appendChild(c),P.reliableMarginRight=!parseFloat((a.getComputedStyle(c,null)||{

}).marginRight)),
"undefined"!=typeof u.style.zoom&&(u.innerHTML="",u.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",P.inlineBlockNeedsLayout=3===u.offsetWidth,u.style.display="block",u.style.overflow="visible",u.innerHTML="<div></div>",u.firstChild.style.width="5px",P.shrinkWrapBlocks=3!==u.offsetWidth,m.style.zoom=1),e.removeChild(m))
}),ia.removeChild(K),Ha=ha=Ia=Ja=U=ia=K=null,P)
}Oc.support=cb;
var uc=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,tc=/([A-Z])/g;

e.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(e.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(m){
return m=m.nodeType?e.cache[m[e.expando]]:m[e.expando],!!m&&!g(m)
},data:function(m,a,f,d){
if(e.acceptData(m)){
var D,n,s=e.expando,g="string"==typeof a,l=m.nodeType,q=l?e.cache:m,r=l?m[s]:m[s]&&s;
if(r&&q[r]&&(d||q[r].data)||!(g&&f===c)){
r||(l?m[s]=r=e.deletedIds.pop()||e.guid++:r=s);
q[r]||(q[r]={

},
l||(q[r].toJSON=e.noop));
if("object"==typeof a||"function"==typeof a)d?q[r]=e.extend(q[r],a):q[r].data=e.extend(q[r].data,a);
return D=q[r],d||(D.data||(D.data={

}),D=D.data),f!==c&&(D[e.camelCase(a)]=f),g?(n=D[a],null==n&&(n=D[e.camelCase(a)])):n=D,n
}
}
},removeData:function(m,a,f){
if(e.acceptData(m)){
var c,d,n,s=m.nodeType,l=s?e.cache:m,q=s?m[e.expando]:e.expando;
if(l[q]){
if(a&&(c=f?l[q]:l[q].data)){
e.isArray(a)||(a in c?a=[a]:(a=e.camelCase(a),a in c?a=[a]:a=a.split(" ")));
d=0;
for(n=a.length;
d<n;
d++)delete c[a[d]];

if(!(f?g:e.isEmptyObject)(c))return
}if(f||!(delete l[q].data,!g(l[q])))s?e.cleanData([m],!0):e.support.deleteExpando||l!=l.window?delete l[q]:l[q]=null
}
}
},_data:function(m,a,f){
return e.data(m,a,f,!0)
},acceptData:function(m){
var a=m.nodeName&&e.noData[m.nodeName.toLowerCase()];
return!a||!0!==a&&m.getAttribute("classid")===a
}
});
e.fn.extend({
data:function(m,a){
var f,C,D,n,s,g=this[0],l=0,q=null;
if(m===c){
if(this.length&&(q=e.data(g),1===g.nodeType&&!e._data(g,"parsedAttrs"))){
D=g.attributes;
for(s=D.length;
l<
s;
l++)n=D[l].name,n.indexOf("data-")||(n=e.camelCase(n.substring(5)),d(g,n,q[n]));
e._data(g,"parsedAttrs",!0)
}return q
}return"object"==typeof m?this.each(function(){
e.data(this,m)
}):(f=m.split(".",2),f[1]=f[1]?"."+f[1]:"",C=f[1]+"!",e.access(this,function(a){
if(a===c)return q=this.triggerHandler("getData"+C,[f[0]]),q===c&&g&&(q=e.data(g,m),q=d(g,m,q)),q===c&&f[1]?this.data(f[0]):q;
f[1]=a;
this.each(function(){
var u=e(this);
u.triggerHandler("setData"+C,f);
e.data(this,m,a);
u.triggerHandler("changeData"+
C,f)
})
},null,a,1<arguments.length,null,!1))
},removeData:function(m){
return this.each(function(){
e.removeData(this,m)
})
}
});
e.extend({
queue:function(m,a,f){
var c;
if(m)return a=(a||"fx")+"queue",c=e._data(m,a),f&&(!c||e.isArray(f)?c=e._data(m,a,e.makeArray(f)):c.push(f)),c||[]
},dequeue:function(m,a){
a=a||"fx";
var f=e.queue(m,a),c=f.length,d=f.shift(),n=e._queueHooks(m,a),s=function(){
e.dequeue(m,a)
};
"inprogress"===d&&(d=f.shift(),c--);
d&&("fx"===a&&f.unshift("inprogress"),delete n.stop,d.call(m,s,n));

!c&&n&&n.empty.fire()
},_queueHooks:function(m,a){
var f=a+"queueHooks";
return e._data(m,f)||e._data(m,f,{
empty:e.Callbacks("once memory").add(function(){
e.removeData(m,a+"queue",!0);
e.removeData(m,f,!0)
})
})
}
});
e.fn.extend({
queue:function(m,a){
var f=2;
return"string"!=typeof m&&(a=m,m="fx",f--),arguments.length<f?e.queue(this[0],m):a===c?this:this.each(function(){
var f=e.queue(this,m,a);
e._queueHooks(this,m);
"fx"===m&&"inprogress"!==f[0]&&e.dequeue(this,m)
})
},dequeue:function(m){
return this.each(function(){
e.dequeue(this,
m)
})
},delay:function(m,a){
return m=e.fx?e.fx.speeds[m]||m:m,a=a||"fx",this.queue(a,function(a,u){
var c=setTimeout(a,m);
u.stop=function(){
clearTimeout(c)
}
})
},clearQueue:function(m){
return this.queue(m||"fx",[])
},promise:function(m,a){
var f,d=1,n=e.Deferred(),g=this,s=this.length,l=function(){
--d||n.resolveWith(g,[g])
};
"string"!=typeof m&&(a=m,m=c);
for(m=m||"fx";
s--;
)(f=e._data(g[s],m+"queueHooks"))&&f.empty&&(d++,f.empty.add(l));
return l(),n.promise(a)
}
});
var ca,Lb,Mb,Nb=/[\t\r\n]/g,Pc=/\r/g,Qc=/^(?:button|input)$/i,
Rc=/^(?:button|input|object|select|textarea)$/i,Sc=/^a(?:rea|)$/i,Ob=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Pb=e.support.getSetAttribute;
e.fn.extend({
attr:function(m,a){
return e.access(this,e.attr,m,a,1<arguments.length)
},removeAttr:function(m){
return this.each(function(){
e.removeAttr(this,m)
})
},prop:function(m,a){
return e.access(this,e.prop,m,a,1<arguments.length)
},removeProp:function(m){
return m=e.propFix[m]||
m,this.each(function(){
try{
this[m]=c,delete this[m]
}catch(a){

}
})
},addClass:function(m){
var a,f,c,d,n,s,g;
if(e.isFunction(m))return this.each(function(a){
e(this).addClass(m.call(this,a,this.className))
});
if(m&&"string"==typeof m){
a=m.split(ga);
f=0;
for(c=this.length;
f<c;
f++)if(d=this[f],1===d.nodeType)if(!d.className&&1===a.length)d.className=m;
else{
n=" "+d.className+" ";
s=0;
for(g=a.length;
s<g;
s++)0>n.indexOf(" "+a[s]+" ")&&(n+=a[s]+" ");
d.className=e.trim(n)
}
}return this
},removeClass:function(m){
var a,
f,d,n,g,s,l;
if(e.isFunction(m))return this.each(function(a){
e(this).removeClass(m.call(this,a,this.className))
});
if(m&&"string"==typeof m||m===c){
a=(m||"").split(ga);
s=0;
for(l=this.length;
s<l;
s++)if(d=this[s],1===d.nodeType&&d.className){
f=(" "+d.className+" ").replace(Nb," ");
n=0;
for(g=a.length;
n<g;
n++)for(;
0<=f.indexOf(" "+a[n]+" ");
)f=f.replace(" "+a[n]+" "," ");
d.className=m?e.trim(f):""
}
}return this
},toggleClass:function(m,a){
var f=typeof m,c="boolean"==typeof a;
return e.isFunction(m)?this.each(function(f){
e(this).toggleClass(m.call(this,
f,this.className,a),a)
}):this.each(function(){
if("string"===f)for(var d,n=0,s=e(this),g=a,l=m.split(ga);
d=l[n++];
)g=c?g:!s.hasClass(d),s[g?"addClass":"removeClass"](d);
else if("undefined"===f||"boolean"===f)this.className&&e._data(this,"__className__",this.className),this.className=this.className||!1===m?"":e._data(this,"__className__")||""
})
},hasClass:function(m){
m=" "+m+" ";
for(var a=0,f=this.length;
a<f;
a++)if(1===this[a].nodeType&&0<=(" "+this[a].className+" ").replace(Nb," ").indexOf(m))return!0;

return!1
},val:function(m){
var a,f,d,n=this[0];
if(arguments.length)return d=e.isFunction(m),this.each(function(f){
var s,n=e(this);
if(1===this.nodeType&&(d?s=m.call(this,f,n.val()):s=m,null==s?s="":"number"==typeof s?s+="":e.isArray(s)&&(s=e.map(s,function(m){
return null==m?"":m+""
})),a=e.valHooks[this.type]||e.valHooks[this.nodeName.toLowerCase()],!a||!("set"in a)||a.set(this,s,"value")===c))this.value=s
});
if(n)return a=e.valHooks[n.type]||e.valHooks[n.nodeName.toLowerCase()],a&&"get"in a&&(f=a.get(n,
"value"))!==c?f:(f=n.value,"string"==typeof f?f.replace(Pc,""):null==f?"":f)
}
});
e.extend({
valHooks:{
option:{
get:function(m){
var a=m.attributes.value;
return!a||a.specified?m.value:m.text
}
},select:{
get:function(m){
var a,f,c=m.selectedIndex,d=[],n=m.options,s="select-one"===m.type;
if(0>c)return null;
m=s?c:0;
for(f=s?c+1:n.length;
m<f;
m++)if(a=n[m],a.selected&&(e.support.optDisabled?!a.disabled:null===a.getAttribute("disabled"))&&(!a.parentNode.disabled||!e.nodeName(a.parentNode,"optgroup"))){
a=e(a).val();

if(s)return a;
d.push(a)
}return s&&!d.length&&n.length?e(n[c]).val():d
},set:function(a,c){
var f=e.makeArray(c);
return e(a).find("option").each(function(){
this.selected=0<=e.inArray(e(this).val(),f)
}),f.length||(a.selectedIndex=-1),f
}
}
},attrFn:{

},attr:function(a,u,f,d){
var n,g,s=a.nodeType;
if(a&&!(3===s||8===s||2===s)){
if(d&&e.isFunction(e.fn[u]))return e(a)[u](f);
if("undefined"==typeof a.getAttribute)return e.prop(a,u,f);
(d=1!==s||!e.isXMLDoc(a))&&(u=u.toLowerCase(),g=e.attrHooks[u]||(Ob.test(u)?Lb:
ca));
if(f!==c){
if(null===f){
e.removeAttr(a,u);
return
}return g&&"set"in g&&d&&(n=g.set(a,f,u))!==c?n:(a.setAttribute(u,f+""),f)
}return g&&"get"in g&&d&&null!==(n=g.get(a,u))?n:(n=a.getAttribute(u),null===n?c:n)
}
},removeAttr:function(a,c){
var f,d,n,g,s=0;
if(c&&1===a.nodeType)for(d=c.split(ga);
s<d.length;
s++)(n=d[s])&&(f=e.propFix[n]||n,g=Ob.test(n),g||e.attr(a,n,""),a.removeAttribute(Pb?n:f),g&&f in a&&(a[f]=!1))
},attrHooks:{
type:{
set:function(a,c){
if(Qc.test(a.nodeName)&&a.parentNode)e.error("type property can't be changed");

else if(!e.support.radioValue&&"radio"===c&&e.nodeName(a,"input")){
var f=a.value;
return a.setAttribute("type",c),f&&(a.value=f),c
}
}
},value:{
get:function(a,c){
return ca&&e.nodeName(a,"button")?ca.get(a,c):c in a?a.value:null
},set:function(a,c,f){
if(ca&&e.nodeName(a,"button"))return ca.set(a,c,f);
a.value=c
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",
usemap:"useMap",frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(a,u,f){
var d,n,g,s=a.nodeType;
if(a&&!(3===s||8===s||2===s))return g=1!==s||!e.isXMLDoc(a),g&&(u=e.propFix[u]||u,n=e.propHooks[u]),f!==c?n&&"set"in n&&(d=n.set(a,f,u))!==c?d:a[u]=f:n&&"get"in n&&null!==(d=n.get(a,u))?d:a[u]
},propHooks:{
tabIndex:{
get:function(a){
var u=a.getAttributeNode("tabindex");
return u&&u.specified?parseInt(u.value,10):Rc.test(a.nodeName)||Sc.test(a.nodeName)&&a.href?0:c
}
}
}
});
Lb={
get:function(a,
u){
var f,d=e.prop(a,u);
return!0===d||"boolean"!=typeof d&&(f=a.getAttributeNode(u))&&!1!==f.nodeValue?u.toLowerCase():c
},set:function(a,c,f){
var d;
return!1===c?e.removeAttr(a,f):(d=e.propFix[f]||f,d in a&&(a[d]=!0),a.setAttribute(f,f.toLowerCase())),f
}
};
Pb||(Mb={
name:!0,id:!0,coords:!0
},ca=e.valHooks.button={
get:function(a,u){
var f;
return f=a.getAttributeNode(u),f&&(Mb[u]?""!==f.value:f.specified)?f.value:c
},set:function(a,c,f){
var e=a.getAttributeNode(f);
return e||(e=B.createAttribute(f),a.setAttributeNode(e)),
e.value=c+""
}
},e.each(["width","height"],function(a,c){
e.attrHooks[c]=e.extend(e.attrHooks[c],{
set:function(a,m){
if(""===m)return a.setAttribute(c,"auto"),m
}
})
}),e.attrHooks.contenteditable={
get:ca.get,set:function(a,c,f){
""===c&&(c="false");
ca.set(a,c,f)
}
});
e.support.hrefNormalized||e.each(["href","src","width","height"],function(a,u){
e.attrHooks[u]=e.extend(e.attrHooks[u],{
get:function(a){
a=a.getAttribute(u,2);
return null===a?c:a
}
})
});
e.support.style||(e.attrHooks.style={
get:function(a){
return a.style.cssText.toLowerCase()||
c
},set:function(a,c){
return a.style.cssText=c+""
}
});
e.support.optSelected||(e.propHooks.selected=e.extend(e.propHooks.selected,{
get:function(a){
a=a.parentNode;
return a&&(a.selectedIndex,a.parentNode&&a.parentNode.selectedIndex),null
}
}));
e.support.enctype||(e.propFix.enctype="encoding");
e.support.checkOn||e.each(["radio","checkbox"],function(){
e.valHooks[this]={
get:function(a){
return null===a.getAttribute("value")?"on":a.value
}
}
});
e.each(["radio","checkbox"],function(){
e.valHooks[this]=e.extend(e.valHooks[this],
{
set:function(a,c){
if(e.isArray(c))return a.checked=0<=e.inArray(e(a).val(),c)
}
})
});
var eb=/^(?:textarea|input|select)$/i,Qb=/^([^\.]*|)(?:\.(.+)|)$/,Tc=/(?:^|\s)hover(\.\S+|)\b/,Uc=/^key/,Vc=/^(?:mouse|contextmenu)|click/,Rb=/^(?:focusinfocus|focusoutblur)$/,Sb=function(a){
return e.event.special.hover?a:a.replace(Tc,"mouseenter$1 mouseleave$1")
};
e.event={
add:function(a,u,f,d,n){
var g,s,l,q,r,p,t,y,x;
if(!(3===a.nodeType||8===a.nodeType||!u||!f||!(g=e._data(a)))){
f.handler&&(t=f,f=t.handler,n=t.selector);

f.guid||(f.guid=e.guid++);
(l=g.events)||(g.events=l={

});
(s=g.handle)||(g.handle=s=function(a){
return"undefined"!=typeof e&&(!a||e.event.triggered!==a.type)?e.event.dispatch.apply(s.elem,arguments):c
},s.elem=a);
u=e.trim(Sb(u)).split(" ");
for(g=0;
g<u.length;
g++){
q=Qb.exec(u[g])||[];
r=q[1];
p=(q[2]||"").split(".").sort();
x=e.event.special[r]||{

};
r=(n?x.delegateType:x.bindType)||r;
x=e.event.special[r]||{

};
q=e.extend({
type:r,origType:q[1],data:d,handler:f,guid:f.guid,selector:n,needsContext:n&&e.expr.match.needsContext.test(n),
namespace:p.join(".")
},t);
y=l[r];
if(!y&&(y=l[r]=[],y.delegateCount=0,!x.setup||!1===x.setup.call(a,d,p,s)))a.addEventListener?a.addEventListener(r,s,!1):a.attachEvent&&a.attachEvent("on"+r,s);
x.add&&(x.add.call(a,q),q.handler.guid||(q.handler.guid=f.guid));
n?y.splice(y.delegateCount++,0,q):y.push(q);
e.event.global[r]=!0
}a=null
}
},global:{

},remove:function(a,c,f,d,n){
var g,s,l,q,r,p,t,y,x,v,A=e.hasData(a)&&e._data(a);
if(A&&(t=A.events)){
c=e.trim(Sb(c||"")).split(" ");
for(g=0;
g<c.length;
g++)if(s=Qb.exec(c[g])||
[],l=q=s[1],s=s[2],l){
y=e.event.special[l]||{

};
l=(d?y.delegateType:y.bindType)||l;
x=t[l]||[];
r=x.length;
s=s?RegExp("(^|\\.)"+s.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(p=0;
p<x.length;
p++)v=x[p],(n||q===v.origType)&&(!f||f.guid===v.guid)&&(!s||s.test(v.namespace))&&(!d||d===v.selector||"**"===d&&v.selector)&&(x.splice(p--,1),v.selector&&x.delegateCount--,y.remove&&y.remove.call(a,v));
0===x.length&&r!==x.length&&((!y.teardown||!1===y.teardown.call(a,s,A.handle))&&e.removeEvent(a,
l,A.handle),delete t[l])
}else for(l in t)e.event.remove(a,l+c[g],f,d,!0);
e.isEmptyObject(t)&&(delete A.handle,e.removeData(a,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(m,u,f,d){
if(!f||3!==f.nodeType&&8!==f.nodeType){
var n,g,s,l,q,r,p,t=m.type||m;
l=[];
if(!Rb.test(t+e.event.triggered)&&(0<=t.indexOf("!")&&(t=t.slice(0,-1),n=!0),0<=t.indexOf(".")&&(l=t.split("."),t=l.shift(),l.sort()),f&&!e.event.customEvent[t]||e.event.global[t]))if(m="object"==typeof m?m[e.expando]?
m:new e.Event(t,m):new e.Event(t),m.type=t,m.isTrigger=!0,m.exclusive=n,m.namespace=l.join("."),m.namespace_re=m.namespace?RegExp("(^|\\.)"+l.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,l=0>t.indexOf(":")?"on"+t:"",f){
if(m.result=c,m.target||(m.target=f),u=null!=u?e.makeArray(u):[],u.unshift(m),q=e.event.special[t]||{

},!(q.trigger&&!1===q.trigger.apply(f,u))){
p=[[f,q.bindType||t]];
if(!d&&!q.noBubble&&!e.isWindow(f)){
g=q.delegateType||t;
n=Rb.test(g+t)?f:f.parentNode;
for(s=f;
n;
n=n.parentNode)p.push([n,g]),
s=n;
s===(f.ownerDocument||B)&&p.push([s.defaultView||s.parentWindow||a,g])
}for(g=0;
g<p.length&&!m.isPropagationStopped();
g++)n=p[g][0],m.type=p[g][1],(r=(e._data(n,"events")||{

})[m.type]&&e._data(n,"handle"))&&r.apply(n,u),(r=l&&n[l])&&e.acceptData(n)&&r.apply&&!1===r.apply(n,u)&&m.preventDefault();
return m.type=t,!d&&!m.isDefaultPrevented()&&(!q._default||!1===q._default.apply(f.ownerDocument,u))&&("click"!==t||!e.nodeName(f,"a"))&&e.acceptData(f)&&l&&f[t]&&("focus"!==t&&"blur"!==t||0!==m.target.offsetWidth)&&
!e.isWindow(f)&&(s=f[l],s&&(f[l]=null),e.event.triggered=t,f[t](),e.event.triggered=c,s&&(f[l]=s)),m.result
}
}else for(g in f=e.cache,f)f[g].events&&f[g].events[t]&&e.event.trigger(m,u,f[g].handle.elem,!0)
}
},dispatch:function(m){
m=e.event.fix(m||a.event);
var u,f,d,n,g,s,l=(e._data(this,"events")||{

})[m.type]||[],q=l.delegateCount,r=aa.call(arguments),p=!m.exclusive&&!m.namespace,t=e.event.special[m.type]||{

},y=[];
r[0]=m;
m.delegateTarget=this;
if(!(t.preDispatch&&!1===t.preDispatch.call(this,m))){
if(q&&
(!m.button||"click"!==m.type))for(f=m.target;
f!=this;
f=f.parentNode||this)if(!0!==f.disabled||"click"!==m.type){
n={

};
g=[];
for(u=0;
u<q;
u++)d=l[u],s=d.selector,n[s]===c&&(n[s]=d.needsContext?0<=e(s,this).index(f):e.find(s,this,null,[f]).length),n[s]&&g.push(d);
g.length&&y.push({
elem:f,matches:g
})
}l.length>q&&y.push({
elem:this,matches:l.slice(q)
});
for(u=0;
u<y.length&&!m.isPropagationStopped();
u++){
n=y[u];
m.currentTarget=n.elem;
for(f=0;
f<n.matches.length&&!m.isImmediatePropagationStopped();
f++)if(d=n.matches[f],
p||!m.namespace&&!d.namespace||m.namespace_re&&m.namespace_re.test(d.namespace))m.data=d.data,m.handleObj=d,d=((e.event.special[d.origType]||{

}).handle||d.handler).apply(n.elem,r),d!==c&&(m.result=d,!1===d&&(m.preventDefault(),m.stopPropagation()))
}return t.postDispatch&&t.postDispatch.call(this,m),m.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(a,c){
return null==a.which&&(a.which=null!=c.charCode?c.charCode:c.keyCode),a
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(a,u){
var f,e,d,n=u.button,s=u.fromElement;
return null==a.pageX&&null!=u.clientX&&(f=a.target.ownerDocument||B,e=f.documentElement,d=f.body,a.pageX=u.clientX+(e&&e.scrollLeft||d&&d.scrollLeft||0)-(e&&e.clientLeft||
d&&d.clientLeft||0),a.pageY=u.clientY+(e&&e.scrollTop||d&&d.scrollTop||0)-(e&&e.clientTop||d&&d.clientTop||0)),!a.relatedTarget&&s&&(a.relatedTarget=s===a.target?u.toElement:s),!a.which&&n!==c&&(a.which=n&1?1:n&2?3:n&4?2:0),a
}
},fix:function(a){
if(a[e.expando])return a;
var c,f,d=a,n=e.event.fixHooks[a.type]||{

},g=n.props?this.props.concat(n.props):this.props;
a=e.Event(d);
for(c=g.length;
c;
)f=g[--c],a[f]=d[f];
return a.target||(a.target=d.srcElement||B),3===a.target.nodeType&&(a.target=a.target.parentNode),
a.metaKey=!!a.metaKey,n.filter?n.filter(a,d):a
},special:{
load:{
noBubble:!0
},focus:{
delegateType:"focusin"
},blur:{
delegateType:"focusout"
},beforeunload:{
setup:function(a,c,f){
e.isWindow(this)&&(this.onbeforeunload=f)
},teardown:function(a,c){
this.onbeforeunload===c&&(this.onbeforeunload=null)
}
}
},simulate:function(a,c,f,d){
a=e.extend(new e.Event,f,{
type:a,isSimulated:!0,originalEvent:{

}
});
d?e.event.trigger(a,null,c):e.event.dispatch.call(c,a);
a.isDefaultPrevented()&&f.preventDefault()
}
};
e.event.handle=
e.event.dispatch;
e.removeEvent=B.removeEventListener?function(a,c,f){
a.removeEventListener&&a.removeEventListener(c,f,!1)
}:function(a,c,f){
c="on"+c;
a.detachEvent&&("undefined"==typeof a[c]&&(a[c]=null),a.detachEvent(c,f))
};
e.Event=function(a,c){
if(this instanceof e.Event)a&&a.type?(this.originalEvent=a,this.type=a.type,this.isDefaultPrevented=a.defaultPrevented||!1===a.returnValue||a.getPreventDefault&&a.getPreventDefault()?p:l):this.type=a,c&&e.extend(this,c),this.timeStamp=a&&a.timeStamp||e.now(),
this[e.expando]=!0;
else return new e.Event(a,c)
};
e.Event.prototype={
preventDefault:function(){
this.isDefaultPrevented=p;
var a=this.originalEvent;
a&&(a.preventDefault?a.preventDefault():a.returnValue=!1)
},stopPropagation:function(){
this.isPropagationStopped=p;
var a=this.originalEvent;
a&&(a.stopPropagation&&a.stopPropagation(),a.cancelBubble=!0)
},stopImmediatePropagation:function(){
this.isImmediatePropagationStopped=p;
this.stopPropagation()
},isDefaultPrevented:l,isPropagationStopped:l,isImmediatePropagationStopped:l
};

e.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(a,c){
e.event.special[a]={
delegateType:c,bindType:c,handle:function(a){
var m,d=a.relatedTarget,n=a.handleObj;
if(!d||d!==this&&!e.contains(this,d))a.type=n.origType,m=n.handler.apply(this,arguments),a.type=c;
return m
}
}
});
e.support.submitBubbles||(e.event.special.submit={
setup:function(){
if(e.nodeName(this,"form"))return!1;
e.event.add(this,"click._submit keypress._submit",function(a){
a=a.target;
(a=e.nodeName(a,"input")||e.nodeName(a,"button")?
a.form:c)&&!e._data(a,"_submit_attached")&&(e.event.add(a,"submit._submit",function(a){
a._submit_bubble=!0
}),e._data(a,"_submit_attached",!0))
})
},postDispatch:function(a){
a._submit_bubble&&(delete a._submit_bubble,this.parentNode&&!a.isTrigger&&e.event.simulate("submit",this.parentNode,a,!0))
},teardown:function(){
if(e.nodeName(this,"form"))return!1;
e.event.remove(this,"._submit")
}
});
e.support.changeBubbles||(e.event.special.change={
setup:function(){
if(eb.test(this.nodeName)){
if("checkbox"===this.type||
"radio"===this.type)e.event.add(this,"propertychange._change",function(a){
"checked"===a.originalEvent.propertyName&&(this._just_changed=!0)
}),e.event.add(this,"click._change",function(a){
this._just_changed&&!a.isTrigger&&(this._just_changed=!1);
e.event.simulate("change",this,a,!0)
});
return!1
}e.event.add(this,"beforeactivate._change",function(a){
a=a.target;
eb.test(a.nodeName)&&!e._data(a,"_change_attached")&&(e.event.add(a,"change._change",function(a){
this.parentNode&&!a.isSimulated&&!a.isTrigger&&
e.event.simulate("change",this.parentNode,a,!0)
}),e._data(a,"_change_attached",!0))
})
},handle:function(a){
var c=a.target;
if(this!==c||a.isSimulated||a.isTrigger||"radio"!==c.type&&"checkbox"!==c.type)return a.handleObj.handler.apply(this,arguments)
},teardown:function(){
return e.event.remove(this,"._change"),!eb.test(this.nodeName)
}
});
e.support.focusinBubbles||e.each({
focus:"focusin",blur:"focusout"
},function(a,c){
var f=0,d=function(a){
e.event.simulate(c,a.target,e.event.fix(a),!0)
};
e.event.special[c]=
{
setup:function(){
0===f++&&B.addEventListener(a,d,!0)
},teardown:function(){
0===--f&&B.removeEventListener(a,d,!0)
}
}
});
e.fn.extend({
on:function(a,u,f,d,n){
var g,s;
if("object"==typeof a){
"string"!=typeof u&&(f=f||u,u=c);
for(s in a)this.on(s,u,f,a[s],n);
return this
}null==f&&null==d?(d=u,f=u=c):null==d&&("string"==typeof u?(d=f,f=c):(d=f,f=u,u=c));
if(!1===d)d=l;
else if(!d)return this;
return 1===n&&(g=d,d=function(a){
return e().off(a),g.apply(this,arguments)
},d.guid=g.guid||(g.guid=e.guid++)),this.each(function(){
e.event.add(this,
a,d,f,u)
})
},one:function(a,c,f,e){
return this.on(a,c,f,e,1)
},off:function(a,u,f){
var d,n;
if(a&&a.preventDefault&&a.handleObj)return d=a.handleObj,e(a.delegateTarget).off(d.namespace?d.origType+"."+d.namespace:d.origType,d.selector,d.handler),this;
if("object"==typeof a){
for(n in a)this.off(n,u,a[n]);
return this
}if(!1===u||"function"==typeof u)f=u,u=c;
return!1===f&&(f=l),this.each(function(){
e.event.remove(this,a,f,u)
})
},bind:function(a,c,f){
return this.on(a,null,c,f)
},unbind:function(a,c){
return this.off(a,
null,c)
},live:function(a,c,f){
return e(this.context).on(a,this.selector,c,f),this
},die:function(a,c){
return e(this.context).off(a,this.selector||"**",c),this
},delegate:function(a,c,f,e){
return this.on(c,a,f,e)
},undelegate:function(a,c,f){
return 1===arguments.length?this.off(a,"**"):this.off(c,a||"**",f)
},trigger:function(a,c){
return this.each(function(){
e.event.trigger(a,c,this)
})
},triggerHandler:function(a,c){
if(this[0])return e.event.trigger(a,c,this[0],!0)
},toggle:function(a){
var c=arguments,f=
a.guid||e.guid++,d=0,n=function(f){
var n=(e._data(this,"lastToggle"+a.guid)||0)%d;
return e._data(this,"lastToggle"+a.guid,n+1),f.preventDefault(),c[n].apply(this,arguments)||!1
};
for(n.guid=f;
d<c.length;
)c[d++].guid=f;
return this.click(n)
},hover:function(a,c){
return this.mouseenter(a).mouseleave(c||a)
}
});
e.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),
function(a,c){
e.fn[c]=function(a,m){
return null==m&&(m=a,a=null),0<arguments.length?this.on(c,null,a,m):this.trigger(c)
};
Uc.test(c)&&(e.event.fixHooks[c]=e.event.keyHooks);
Vc.test(c)&&(e.event.fixHooks[c]=e.event.mouseHooks)
});
var Wc=a,G=function(a,c,f,e){
f=f||[];
c=c||X;
var d,n,s,g,l=c.nodeType;
if(!a||"string"!=typeof a)return f;
if(1!==l&&9!==l)return[];
s=La(c);
if(!s&&!e&&(d=Xc.exec(a)))if(g=d[1])if(9===l){
n=c.getElementById(g);
if(!n||!n.parentNode)return f;
if(n.id===g)return f.push(n),f
}else{
if(c.ownerDocument&&
(n=c.ownerDocument.getElementById(g))&&Tb(c,n)&&n.id===g)return f.push(n),f
}else{
if(d[2])return pa.apply(f,qa.call(c.getElementsByTagName(a),0)),f;
if((g=d[3])&&Ub&&c.getElementsByClassName)return pa.apply(f,qa.call(c.getElementsByClassName(g),0)),f
}return fb(a.replace(Ma,"$1"),c,f,e,s)
},wa=function(a){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===a
}
},Vb=function(a){
return function(c){
var f=c.nodeName.toLowerCase();
return("input"===f||"button"===f)&&c.type===a
}
},ja=function(a){
return Y(function(c){
return c=
+c,Y(function(f,e){
for(var d,n=a([],f.length,c),s=n.length;
s--;
)f[d=n[s]]&&(f[d]=!(e[d]=f[d]))
})
})
},Na=function(a,c,f){
if(a===c)return f;
for(a=a.nextSibling;
a;
){
if(a===c)return-1;
a=a.nextSibling
}return 1
},Pa=function(a,c){
var f,e,d,n,s,g,l;
if(s=Wb[O][a])return c?0:s.slice(0);
s=a;
g=[];
for(l=I.preFilter;
s;
){
if(!f||(e=Yc.exec(s)))e&&(s=s.slice(e[0].length)),g.push(d=[]);
f=!1;
if(e=Zc.exec(s))d.push(f=new Xb(e.shift())),s=s.slice(f.length),f.type=e[0].replace(Ma," ");
for(n in I.filter)(e=Oa[n].exec(s))&&
(!l[n]||(e=l[n](e,X,!0)))&&(d.push(f=new Xb(e.shift())),s=s.slice(f.length),f.type=n,f.matches=e);
if(!f)break
}return c?s.length:s?G.error(a):Wb(a,g).slice(0)
},hb=function(a,c,f){
var e=c.dir,d=f&&"parentNode"===c.dir,n=$c++;
return c.first?function(c,f,u){
for(;
c=c[e];
)if(d||1===c.nodeType)return a(c,f,u)
}:function(c,f,u){
if(u)for(;
c=c[e];
){
if((d||1===c.nodeType)&&a(c,f,u))return c
}else for(var g,l=xa+" "+n+" ",q=l+gb;
c=c[e];
)if(d||1===c.nodeType){
if((g=c[O])===q)return c.sizset;
if("string"==typeof g&&
0===g.indexOf(l)){
if(c.sizset)return c
}else{
c[O]=q;
if(a(c,f,u))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},ib=function(a){
return 1<a.length?function(c,f,e){
for(var d=a.length;
d--;
)if(!a[d](c,f,e))return!1;
return!0
}:a[0]
},Qa=function(a,c,f,e,d){
for(var n,g=[],l=0,q=a.length,r=null!=c;
l<q;
l++)if(n=a[l])if(!f||f(n,e,d))g.push(n),r&&c.push(l);
return g
},jb=function(a,c,f,e,d,n){
return e&&!e[O]&&(e=jb(e)),d&&!d[O]&&(d=jb(d,n)),Y(function(n,g,l,q){
if(!n||!d){
var r,E,t=[],p=[],y=g.length;
if(!(E=n)){
E=c||"*";
var x=
l.nodeType?[l]:l,v=[];
r=0;
for(var A=x.length;
r<A;
r++)G(E,x[r],v,n);
E=v
}x=a&&(n||!c)?Qa(E,t,a,l,q):E;
v=f?d||(n?a:y||e)?[]:g:x;
f&&f(x,v,l,q);
if(e){
E=Qa(v,p);
e(E,[],l,q);
for(l=E.length;
l--;
)if(r=E[l])v[p[l]]=!(x[p[l]]=r)
}if(n)for(l=a&&v.length;
l--;
){
if(r=v[l])n[t[l]]=!(g[t[l]]=r)
}else v=Qa(v===g?v.splice(y,v.length):v),d?d(null,g,v,q):pa.apply(g,v)
}
})
},kb=function(a){
var c,f,e,d=a.length,n=I.relative[a[0].type];
f=n||I.relative[" "];
for(var g=n?1:0,l=hb(function(a){
return a===c
},f,!0),q=hb(function(a){
return-1<
Yb.call(c,a)
},f,!0),r=[function(a,m,f){
return!n&&(f||m!==Ra)||((c=m).nodeType?l(a,m,f):q(a,m,f))
}];
g<d;
g++)if(f=I.relative[a[g].type])r=[hb(ib(r),f)];
else{
f=I.filter[a[g].type].apply(null,a[g].matches);
if(f[O]){
for(e=++g;
e<d&&!I.relative[a[e].type];
e++);
return jb(1<g&&ib(r),1<g&&a.slice(0,g-1).join("").replace(Ma,"$1"),f,g<e&&kb(a.slice(g,e)),e<d&&kb(a=a.slice(e)),e<d&&a.join(""))
}r.push(f)
}return ib(r)
},fb=function(a,c,f,e,d){
var n,g,l,q,r=Pa(a);
if(!e&&1===r.length){
g=r[0]=r[0].slice(0);
if(2<g.length&&
"ID"===(l=g[0]).type&&9===c.nodeType&&!d&&I.relative[g[1].type]){
c=I.find.ID(l.matches[0].replace(ka,""),c,d)[0];
if(!c)return f;
a=a.slice(g.shift().length)
}for(n=Oa.POS.test(a)?-1:g.length-1;
0<=n;
n--){
l=g[n];
if(I.relative[q=l.type])break;
if(q=I.find[q])if(e=q(l.matches[0].replace(ka,""),lb.test(g[0].type)&&c.parentNode||c,d)){
g.splice(n,1);
a=e.length&&g.join("");
if(!a)return pa.apply(f,qa.call(e,0)),f;
break
}
}
}return mb(a,r)(e,c,d,f,lb.test(a)),f
},Zb=function(){

},gb,nb,I,Sa,La,Tb,mb,ob,ya,Ra,$b=!0,
O=("sizcache"+Math.random()).replace(".",""),Xb=String,X=Wc.document,W=X.documentElement,xa=0,$c=0,ad=[].pop,pa=[].push,qa=[].slice,Yb=[].indexOf||function(a){
for(var c=0,f=this.length;
c<f;
c++)if(this[c]===a)return c;
return-1
},Y=function(a,c){
return a[O]=null==c||c,a
},pb=function(){
var a={

},c=[];
return Y(function(f,e){
return c.push(f)>I.cacheLength&&delete a[c.shift()],a[f]=e
},a)
},ac=pb(),Wb=pb(),bc=pb(),cc="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",qb=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+cc+")|[^:]|\\\\.)*|.*))\\)|)",Ma=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Yc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,Zc=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,bd=RegExp(qb),Xc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,lb=/[\x20\t\r\n\f]*[+~]/,cd=/h\d/i,dd=/input|select|textarea|button/i,ka=/\\(?!\\)/g,
Oa={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+cc),PSEUDO:RegExp("^"+qb),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
"i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)","i")
},da=function(a){
var c=X.createElement("div");
try{
return a(c)
}catch(f){
return!1
}finally{

}
},ed=da(function(a){
return a.appendChild(X.createComment("")),!a.getElementsByTagName("*").length
}),fd=da(function(a){
return a.innerHTML="<a href='#'></a>",a.firstChild&&"undefined"!==typeof a.firstChild.getAttribute&&"#"===a.firstChild.getAttribute("href")
}),
gd=da(function(a){
a.innerHTML="<select></select>";
a=typeof a.lastChild.getAttribute("multiple");
return"boolean"!==a&&"string"!==a
}),Ub=da(function(a){
return a.innerHTML="<div class='hidden e'></div><div class='hidden'></div>",!a.getElementsByClassName||!a.getElementsByClassName("e").length?!1:(a.lastChild.className="e",2===a.getElementsByClassName("e").length)
}),hd=da(function(a){
a.id=O+0;
a.innerHTML="<a name='"+O+"'></a><div name='"+O+"'></div>";
W.insertBefore(a,W.firstChild);
var c=X.getElementsByName&&
X.getElementsByName(O).length===2+X.getElementsByName(O+0).length;
return nb=!X.getElementById(O),W.removeChild(a),c
});
try{
qa.call(W.childNodes,0)[0].nodeType
}catch(Rd){
qa=function(a){
for(var c,f=[];
c=this[a];
a++)f.push(c);
return f
}
}G.matches=function(a,c){
return G(a,null,null,c)
};
G.matchesSelector=function(a,c){
return 0<G(c,null,null,[a]).length
};
Sa=G.getText=function(a){
var c,f="",e=0;
if(c=a.nodeType)if(1===c||9===c||11===c){
if("string"==typeof a.textContent)return a.textContent;
for(a=a.firstChild;
a;
a=
a.nextSibling)f+=Sa(a)
}else{
if(3===c||4===c)return a.nodeValue
}else for(;
c=a[e];
e++)f+=Sa(c);
return f
};
La=G.isXML=function(a){
return(a=a&&(a.ownerDocument||a).documentElement)?"HTML"!==a.nodeName:!1
};
Tb=G.contains=W.contains?function(a,c){
var f=9===a.nodeType?a.documentElement:a,e=c&&c.parentNode;
return a===e||!(!e||!(1===e.nodeType&&f.contains&&f.contains(e)))
}:W.compareDocumentPosition?function(a,c){
return c&&!!(a.compareDocumentPosition(c)&16)
}:function(a,c){
for(;
c=c.parentNode;
)if(c===a)return!0;

return!1
};
G.attr=function(a,c){
var f,e=La(a);
return e||(c=c.toLowerCase()),(f=I.attrHandle[c])?f(a):e||gd?a.getAttribute(c):(f=a.getAttributeNode(c),f?"boolean"==typeof a[c]?a[c]?c:null:f.specified?f.value:null:null)
};
I=G.selectors={
cacheLength:50,createPseudo:Y,match:Oa,attrHandle:fd?{

}:{
href:function(a){
return a.getAttribute("href",2)
},type:function(a){
return a.getAttribute("type")
}
},find:{
ID:nb?function(a,c,f){
if("undefined"!==typeof c.getElementById&&!f)return(a=c.getElementById(a))&&a.parentNode?
[a]:[]
}:function(a,c,f){
if("undefined"!==typeof c.getElementById&&!f)return(c=c.getElementById(a))?c.id===a||"undefined"!==typeof c.getAttributeNode&&c.getAttributeNode("id").value===a?[c]:void 0:[]
},TAG:ed?function(a,c){
if("undefined"!==typeof c.getElementsByTagName)return c.getElementsByTagName(a)
}:function(a,c){
var f=c.getElementsByTagName(a);
if("*"===a){
for(var e,d=[],n=0;
e=f[n];
n++)1===e.nodeType&&d.push(e);
return d
}return f
},NAME:hd&&function(a,c){
if("undefined"!==typeof c.getElementsByName)return c.getElementsByName(name)
},
CLASS:Ub&&function(a,c,f){
if("undefined"!==typeof c.getElementsByClassName&&!f)return c.getElementsByClassName(a)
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
ATTR:function(a){
return a[1]=a[1].replace(ka,""),a[3]=(a[4]||a[5]||"").replace(ka,""),"~="===a[2]&&(a[3]=" "+a[3]+" "),a.slice(0,4)
},CHILD:function(a){
return a[1]=a[1].toLowerCase(),"nth"===a[1]?(a[2]||G.error(a[0]),a[3]=+(a[3]?a[4]+(a[5]||1):
2*("even"===a[2]||"odd"===a[2])),a[4]=+(a[6]+a[7]||"odd"===a[2])):a[2]&&G.error(a[0]),a
},PSEUDO:function(a){
var c,f;
if(Oa.CHILD.test(a[0]))return null;
if(a[3])a[2]=a[3];
else if(c=a[4])bd.test(c)&&(f=Pa(c,!0))&&(f=c.indexOf(")",c.length-f)-c.length)&&(c=c.slice(0,f),a[0]=a[0].slice(0,f)),a[2]=c;
return a.slice(0,3)
}
},filter:{
ID:nb?function(a){
return a=a.replace(ka,""),function(c){
return c.getAttribute("id")===a
}
}:function(a){
return a=a.replace(ka,""),function(c){
return(c="undefined"!==typeof c.getAttributeNode&&
c.getAttributeNode("id"))&&c.value===a
}
},TAG:function(a){
return"*"===a?function(){
return!0
}:(a=a.replace(ka,"").toLowerCase(),function(c){
return c.nodeName&&c.nodeName.toLowerCase()===a
})
},CLASS:function(a){
var c=ac[O][a];
return c||(c=ac(a,RegExp("(^|[\\x20\\t\\r\\n\\f])"+a+"([\\x20\\t\\r\\n\\f]|$)"))),function(a){
return c.test(a.className||"undefined"!==typeof a.getAttribute&&a.getAttribute("class")||"")
}
},ATTR:function(a,c,f){
return function(e){
e=G.attr(e,a);
return null==e?"!="===c:c?(e+="","="===
c?e===f:"!="===c?e!==f:"^="===c?f&&0===e.indexOf(f):"*="===c?f&&-1<e.indexOf(f):"$="===c?f&&e.substr(e.length-f.length)===f:"~="===c?-1<(" "+e+" ").indexOf(f):"|="===c?e===f||e.substr(0,f.length+1)===f+"-":!1):!0
}
},CHILD:function(a,c,f,e){
return"nth"===a?function(a){
var m,c;
m=a.parentNode;
if(1===f&&0===e)return!0;
if(m){
c=0;
for(m=m.firstChild;
m&&!(1===m.nodeType&&(c++,a===m));
m=m.nextSibling);

}return c-=e,c===f||0===c%f&&0<=c/f
}:function(c){
var f=c;
switch(a){
case "only":case "first":for(;
f=f.previousSibling;
)if(1===
f.nodeType)return!1;
if("first"===a)return!0;
f=c;
case "last":for(;
f=f.nextSibling;
)if(1===f.nodeType)return!1;
return!0
}
}
},PSEUDO:function(a,c){
var f,e=I.pseudos[a]||I.setFilters[a.toLowerCase()]||G.error("unsupported pseudo: "+a);
return e[O]?e(c):1<e.length?(f=[a,a,"",c],I.setFilters.hasOwnProperty(a.toLowerCase())?Y(function(a,m){
for(var f,d=e(a,c),n=d.length;
n--;
)f=Yb.call(a,d[n]),a[f]=!(m[f]=d[n])
}):function(a){
return e(a,0,f)
}):e
}
},pseudos:{
not:Y(function(a){
var c=[],f=[],e=mb(a.replace(Ma,"$1"));

return e[O]?Y(function(a,m,c,f){
f=e(a,null,f,[]);
for(var d=a.length;
d--;
)if(c=f[d])a[d]=!(m[d]=c)
}):function(a,m,d){
return c[0]=a,e(c,null,d,f),!f.pop()
}
}),has:Y(function(a){
return function(c){
return 0<G(a,c).length
}
}),contains:Y(function(a){
return function(c){
return-1<(c.textContent||c.innerText||Sa(c)).indexOf(a)
}
}),enabled:function(a){
return!1===a.disabled
},disabled:function(a){
return!0===a.disabled
},checked:function(a){
var c=a.nodeName.toLowerCase();
return"input"===c&&!!a.checked||"option"===
c&&!!a.selected
},selected:function(a){
return a.parentNode&&a.parentNode.selectedIndex,!0===a.selected
},parent:function(a){
return!I.pseudos.empty(a)
},empty:function(a){
var c;
for(a=a.firstChild;
a;
){
if("@"<a.nodeName||3===(c=a.nodeType)||4===c)return!1;
a=a.nextSibling
}return!0
},header:function(a){
return cd.test(a.nodeName)
},text:function(a){
var c,f;
return"input"===a.nodeName.toLowerCase()&&"text"===(c=a.type)&&(null==(f=a.getAttribute("type"))||f.toLowerCase()===c)
},radio:wa("radio"),checkbox:wa("checkbox"),
file:wa("file"),password:wa("password"),image:wa("image"),submit:Vb("submit"),reset:Vb("reset"),button:function(a){
var c=a.nodeName.toLowerCase();
return"input"===c&&"button"===a.type||"button"===c
},input:function(a){
return dd.test(a.nodeName)
},focus:function(a){
var c=a.ownerDocument;
return a===c.activeElement&&(!c.hasFocus||c.hasFocus())&&(!!a.type||!!a.href)
},active:function(a){
return a===a.ownerDocument.activeElement
},first:ja(function(){
return[0]
}),last:ja(function(a,c){
return[c-1]
}),eq:ja(function(a,
c,f){
return[0>f?f+c:f]
}),even:ja(function(a,c){
for(var f=0;
f<c;
f+=2)a.push(f);
return a
}),odd:ja(function(a,c){
for(var f=1;
f<c;
f+=2)a.push(f);
return a
}),lt:ja(function(a,c,f){
for(c=0>f?f+c:f;
0<=--c;
)a.push(c);
return a
}),gt:ja(function(a,c,f){
for(f=0>f?f+c:f;
++f<c;
)a.push(f);
return a
})
}
};
ob=W.compareDocumentPosition?function(a,c){
return a===c?(ya=!0,0):(!a.compareDocumentPosition||!c.compareDocumentPosition?a.compareDocumentPosition:a.compareDocumentPosition(c)&4)?-1:1
}:function(a,c){
if(a===c)return ya=
!0,0;
if(a.sourceIndex&&c.sourceIndex)return a.sourceIndex-c.sourceIndex;
var f,e,d=[],n=[];
f=a.parentNode;
e=c.parentNode;
var g=f;
if(f===e)return Na(a,c);
if(!f)return-1;
if(!e)return 1;
for(;
g;
)d.unshift(g),g=g.parentNode;
for(g=e;
g;
)n.unshift(g),g=g.parentNode;
f=d.length;
e=n.length;
for(g=0;
g<f&&g<e;
g++)if(d[g]!==n[g])return Na(d[g],n[g]);
return g===f?Na(a,n[g],-1):Na(d[g],c,1)
};
[0,0].sort(ob);
$b=!ya;
G.uniqueSort=function(a){
var c,f=1;
ya=$b;
a.sort(ob);
if(ya)for(;
c=a[f];
f++)c===a[f-1]&&a.splice(f--,1);

return a
};
G.error=function(a){
throw Error("Syntax error, unrecognized expression: "+a);

};
mb=G.compile=function(a,c){
var f,e=[],d=[],n=bc[O][a];
if(!n){
c||(c=Pa(a));
for(f=c.length;
f--;
)n=kb(c[f]),n[O]?e.push(n):d.push(n);
var g=0<e.length,l=0<d.length,q=function(a,c,m,f,n){
var u,r,t=[],p=0,E="0",y=a&&[],x=null!=n,v=Ra,A=a||l&&I.find.TAG("*",n&&c.parentNode||c),z=xa+=null==v?1:Math.E;
for(x&&(Ra=c!==X&&c,gb=q.el);
null!=(n=A[E]);
E++){
if(l&&n){
for(u=0;
r=d[u];
u++)if(r(n,c,m)){
f.push(n);
break
}x&&(xa=z,gb=
++q.el)
}g&&((n=!r&&n)&&p--,a&&y.push(n))
}p+=E;
if(g&&E!==p){
for(u=0;
r=e[u];
u++)r(y,t,c,m);
if(a){
if(0<p)for(;
E--;
)!y[E]&&!t[E]&&(t[E]=ad.call(f));
t=Qa(t)
}pa.apply(f,t);
x&&!a&&0<t.length&&1<p+e.length&&G.uniqueSort(f)
}return x&&(xa=z,Ra=v),y
};
f=(q.el=0,g?Y(q):q);
n=bc(a,f)
}return n
};
if(X.querySelectorAll){
var dc,id=fb,jd=/'|\\/g,kd=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,Z=[":focus"],Ta=[":active",":focus"],Ua=W.matchesSelector||W.mozMatchesSelector||W.webkitMatchesSelector||W.oMatchesSelector||
W.msMatchesSelector;
da(function(a){
a.innerHTML="<select><option selected=''></option></select>";
a.querySelectorAll("[selected]").length||Z.push("\\[[\\x20\\t\\r\\n\\f]*(?:checked|disabled|ismap|multiple|readonly|selected|value)");
a.querySelectorAll(":checked").length||Z.push(":checked")
});
da(function(a){
a.innerHTML="<p test=''></p>";
a.querySelectorAll("[test^='']").length&&Z.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:\"\"|'')");
a.innerHTML="<input type='hidden'/>";
a.querySelectorAll(":enabled").length||Z.push(":enabled",
":disabled")
});
Z=RegExp(Z.join("|"));
fb=function(a,c,f,e,d){
if(!e&&!d&&(!Z||!Z.test(a))){
var n,g,l=!0,q=O;
g=c;
n=9===c.nodeType&&a;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
n=Pa(a);
(l=c.getAttribute("id"))?q=l.replace(jd,"\\$&"):c.setAttribute("id",q);
q="[id='"+q+"'] ";
for(g=n.length;
g--;
)n[g]=q+n[g].join("");
g=lb.test(a)&&c.parentNode||c;
n=n.join(",")
}if(n)try{
return pa.apply(f,qa.call(g.querySelectorAll(n),0)),f
}catch(r){

}finally{
l||c.removeAttribute("id")
}
}return id(a,c,f,e,d)
};
Ua&&
(da(function(a){
dc=Ua.call(a,"div");
try{
Ua.call(a,"[test!='']:sizzle"),Ta.push("!=",qb)
}catch(c){

}
}),Ta=RegExp(Ta.join("|")),G.matchesSelector=function(a,c){
c=c.replace(kd,"='$1']");
if(!La(a)&&!Ta.test(c)&&(!Z||!Z.test(c)))try{
var f=Ua.call(a,c);
if(f||dc||a.document&&11!==a.document.nodeType)return f
}catch(e){

}return 0<G(c,null,null,[a]).length
})
}I.pseudos.nth=I.pseudos.eq;
I.filters=Zb.prototype=I.pseudos;
I.setFilters=new Zb;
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
find:function(a){
var c,f,d,n,g,l,q=this;
if("string"!=typeof a)return e(a).filter(function(){
c=0;
for(f=q.length;
c<f;
c++)if(e.contains(q[c],this))return!0
});
l=this.pushStack("","find",a);
c=0;
for(f=this.length;
c<f;
c++)if(d=l.length,e.find(a,this[c],l),0<c)for(n=d;
n<l.length;
n++)for(g=
0;
g<d;
g++)if(l[g]===l[n]){
l.splice(n--,1);
break
}return l
},has:function(a){
var c,f=e(a,this),d=f.length;
return this.filter(function(){
for(c=0;
c<d;
c++)if(e.contains(this,f[c]))return!0
})
},not:function(a){
return this.pushStack(t(this,a,!1),"not",a)
},filter:function(a){
return this.pushStack(t(this,a,!0),"filter",a)
},is:function(a){
return!!a&&("string"==typeof a?ec.test(a)?0<=e(a,this.context).index(this[0]):0<e.filter(a,this).length:0<this.filter(a).length)
},closest:function(a,c){
for(var f,d=0,n=this.length,
g=[],l=ec.test(a)||"string"!=typeof a?e(a,c||this.context):0;
d<n;
d++)for(f=this[d];
f&&f.ownerDocument&&f!==c&&11!==f.nodeType;
){
if(l?-1<l.index(f):e.find.matchesSelector(f,a)){
g.push(f);
break
}f=f.parentNode
}return g=1<g.length?e.unique(g):g,this.pushStack(g,"closest",a)
},index:function(a){
return a?"string"==typeof a?e.inArray(this[0],e(a)):e.inArray(a.jquery?a[0]:a,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(a,c){
var f="string"==typeof a?e(a,c):e.makeArray(a&&a.nodeType?
[a]:a),d=e.merge(this.get(),f);
return this.pushStack(v(f[0])||v(d[0])?d:e.unique(d))
},addBack:function(a){
return this.add(null==a?this.prevObject:this.prevObject.filter(a))
}
});
e.fn.andSelf=e.fn.addBack;
e.each({
parent:function(a){
return(a=a.parentNode)&&11!==a.nodeType?a:null
},parents:function(a){
return e.dir(a,"parentNode")
},parentsUntil:function(a,c,f){
return e.dir(a,"parentNode",f)
},next:function(a){
return z(a,"nextSibling")
},prev:function(a){
return z(a,"previousSibling")
},nextAll:function(a){
return e.dir(a,
"nextSibling")
},prevAll:function(a){
return e.dir(a,"previousSibling")
},nextUntil:function(a,c,f){
return e.dir(a,"nextSibling",f)
},prevUntil:function(a,c,f){
return e.dir(a,"previousSibling",f)
},siblings:function(a){
return e.sibling((a.parentNode||{

}).firstChild,a)
},children:function(a){
return e.sibling(a.firstChild)
},contents:function(a){
return e.nodeName(a,"iframe")?a.contentDocument||a.contentWindow.document:e.merge([],a.childNodes)
}
},function(a,c){
e.fn[a]=function(f,d){
var n=e.map(this,c,f);
return ld.test(a)||
(d=f),d&&"string"==typeof d&&(n=e.filter(d,n)),n=1<this.length&&!nd[a]?e.unique(n):n,1<this.length&&md.test(a)&&(n=n.reverse()),this.pushStack(n,a,aa.call(arguments).join(","))
}
});
e.extend({
filter:function(a,c,f){
return f&&(a=":not("+a+")"),1===c.length?e.find.matchesSelector(c[0],a)?[c[0]]:[]:e.find.matches(a,c)
},dir:function(a,d,f){
var n=[];
for(a=a[d];
a&&9!==a.nodeType&&(f===c||1!==a.nodeType||!e(a).is(f));
)1===a.nodeType&&n.push(a),a=a[d];
return n
},sibling:function(a,c){
for(var f=[];
a;
a=a.nextSibling)1===
a.nodeType&&a!==c&&f.push(a);
return f
}
});
var xb="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",od=/ jQuery\d+="(?:null|\d+)"/g,rb=/^\s+/,fc=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,gc=/<([\w:]+)/,pd=/<tbody/i,qd=/<|&#?\w+;
/,rd=/<(?:script|style|link)/i,sd=/<(?:script|object|embed|option|style)/i,sb=RegExp("<(?:"+xb+")[\\s/>]","i"),yb=/^(?:checkbox|radio)$/,
hc=/checked\s*(?:[^=]|=\s*.checked.)/i,td=/\/(java|ecma)script/i,ud=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,V={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},ic=y(B),tb=ic.appendChild(B.createElement("div"));
V.optgroup=
V.option;
V.tbody=V.tfoot=V.colgroup=V.caption=V.thead;
V.th=V.td;
e.support.htmlSerialize||(V._default=[1,"X<div>","</div>"]);
e.fn.extend({
text:function(a){
return e.access(this,function(a){
return a===c?e.text(this):this.empty().append((this[0]&&this[0].ownerDocument||B).createTextNode(a))
},null,a,arguments.length)
},wrapAll:function(a){
if(e.isFunction(a))return this.each(function(c){
e(this).wrapAll(a.call(this,c))
});
if(this[0]){
var c=e(a,this[0].ownerDocument).eq(0).clone(!0);
this[0].parentNode&&c.insertBefore(this[0]);

c.map(function(){
for(var a=this;
a.firstChild&&1===a.firstChild.nodeType;
)a=a.firstChild;
return a
}).append(this)
}return this
},wrapInner:function(a){
return e.isFunction(a)?this.each(function(c){
e(this).wrapInner(a.call(this,c))
}):this.each(function(){
var c=e(this),f=c.contents();
f.length?f.wrapAll(a):c.append(a)
})
},wrap:function(a){
var c=e.isFunction(a);
return this.each(function(f){
e(this).wrapAll(c?a.call(this,f):a)
})
},unwrap:function(){
return this.parent().each(function(){
e.nodeName(this,"body")||
e(this).replaceWith(this.childNodes)
}).end()
},append:function(){
return this.domManip(arguments,!0,function(a){
(1===this.nodeType||11===this.nodeType)&&this.appendChild(a)
})
},prepend:function(){
return this.domManip(arguments,!0,function(a){
(1===this.nodeType||11===this.nodeType)&&this.insertBefore(a,this.firstChild)
})
},before:function(){
if(!v(this[0]))return this.domManip(arguments,!1,function(a){
this.parentNode.insertBefore(a,this)
});
if(arguments.length){
var a=e.clean(arguments);
return this.pushStack(e.merge(a,
this),"before",this.selector)
}
},after:function(){
if(!v(this[0]))return this.domManip(arguments,!1,function(a){
this.parentNode.insertBefore(a,this.nextSibling)
});
if(arguments.length){
var a=e.clean(arguments);
return this.pushStack(e.merge(this,a),"after",this.selector)
}
},remove:function(a,c){
for(var f,d=0;
null!=(f=this[d]);
d++)if(!a||e.filter(a,[f]).length)!c&&1===f.nodeType&&(e.cleanData(f.getElementsByTagName("*")),e.cleanData([f])),f.parentNode&&f.parentNode.removeChild(f);
return this
},empty:function(){
for(var a,
c=0;
null!=(a=this[c]);
c++)for(1===a.nodeType&&e.cleanData(a.getElementsByTagName("*"));
a.firstChild;
)a.removeChild(a.firstChild);
return this
},clone:function(a,c){
return a=null==a?!1:a,c=null==c?a:c,this.map(function(){
return e.clone(this,a,c)
})
},html:function(a){
return e.access(this,function(a){
var m=this[0]||{

},d=0,n=this.length;
if(a===c)return 1===m.nodeType?m.innerHTML.replace(od,""):c;
if("string"==typeof a&&!rd.test(a)&&(e.support.htmlSerialize||!sb.test(a))&&(e.support.leadingWhitespace||!rb.test(a))&&
!V[(gc.exec(a)||["",""])[1].toLowerCase()]){
a=a.replace(fc,"<$1></$2>");
try{
for(;
d<n;
d++)m=this[d]||{

},1===m.nodeType&&(e.cleanData(m.getElementsByTagName("*")),m.innerHTML=a);
m=0
}catch(g){

}
}m&&this.empty().append(a)
},null,a,arguments.length)
},replaceWith:function(a){
return v(this[0])?this.length?this.pushStack(e(e.isFunction(a)?a():a),"replaceWith",a):this:e.isFunction(a)?this.each(function(c){
var f=e(this),d=f.html();
f.replaceWith(a.call(this,c,d))
}):("string"!=typeof a&&(a=e(a).detach()),this.each(function(){
var c=
this.nextSibling,f=this.parentNode;
e(this).remove();
c?e(c).before(a):e(f).append(a)
}))
},detach:function(a){
return this.remove(a,!0)
},domManip:function(a,d,f){
a=[].concat.apply([],a);
var n,g,l,q=0,r=a[0],t=[],p=this.length;
if(!e.support.checkClone&&1<p&&"string"==typeof r&&hc.test(r))return this.each(function(){
e(this).domManip(a,d,f)
});
if(e.isFunction(r))return this.each(function(n){
var g=e(this);
a[0]=r.call(this,n,d?g.html():c);
g.domManip(a,d,f)
});
if(this[0]){
n=e.buildFragment(a,this,t);
l=n.fragment;

g=l.firstChild;
1===l.childNodes.length&&(l=g);
if(g){
d=d&&e.nodeName(g,"tr");
for(n=n.cacheable||p-1;
q<p;
q++)f.call(d&&e.nodeName(this[q],"table")?this[q].getElementsByTagName("tbody")[0]||this[q].appendChild(this[q].ownerDocument.createElement("tbody")):this[q],q===n?l:e.clone(l,!0,!0))
}l=g=null;
t.length&&e.each(t,function(a,c){
c.src?e.ajax?e.ajax({
url:c.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):e.error("no ajax"):e.globalEval((c.text||c.textContent||c.innerHTML||"").replace(ud,
""));
c.parentNode&&c.parentNode.removeChild(c)
})
}return this
}
});
e.buildFragment=function(a,d,f){
var n,g,l,q=a[0];
return d=d||B,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===a.length&&"string"==typeof q&&512>q.length&&d===B&&"<"===q.charAt(0)&&!sd.test(q)&&(e.support.checkClone||!hc.test(q))&&(e.support.html5Clone||!sb.test(q))&&(g=!0,n=e.fragments[q],l=n!==c),n||(n=d.createDocumentFragment(),e.clean(a,d,n,f),g&&(e.fragments[q]=l&&n)),{
fragment:n,cacheable:g
}
};
e.fragments={

};
e.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(a,c){
e.fn[a]=function(f){
var d,n=0,g=[];
f=e(f);
var l=f.length;
d=1===this.length&&this[0].parentNode;
if((null==d||d&&11===d.nodeType&&1===d.childNodes.length)&&1===l)return f[c](this[0]),this;
for(;
n<l;
n++)d=(0<n?this.clone(!0):this).get(),e(f[n])[c](d),g=g.concat(d);
return this.pushStack(g,a,f.selector)
}
});
e.extend({
clone:function(a,c,f){
var d,g,l,s;
e.support.html5Clone||e.isXMLDoc(a)||!sb.test("<"+a.nodeName+
">")?s=a.cloneNode(!0):(tb.innerHTML=a.outerHTML,tb.removeChild(s=tb.firstChild));
if((!e.support.noCloneEvent||!e.support.noCloneChecked)&&(1===a.nodeType||11===a.nodeType)&&!e.isXMLDoc(a)){
n(a,s);
d=q(a);
g=q(s);
for(l=0;
d[l];
++l)g[l]&&n(d[l],g[l])
}if(c&&(A(a,s),f)){
d=q(a);
g=q(s);
for(l=0;
d[l];
++l)A(d[l],g[l])
}return s
},clean:function(a,c,f,d){
var n,g,l,q,t,p,x,v=c===B&&ic,A=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=B;
for(n=0;
null!=(l=a[n]);
n++)if("number"==typeof l&&(l+=""),l){
if("string"==
typeof l)if(qd.test(l)){
v=v||y(c);
p=c.createElement("div");
v.appendChild(p);
l=l.replace(fc,"<$1></$2>");
g=(gc.exec(l)||["",""])[1].toLowerCase();
q=V[g]||V._default;
t=q[0];
for(p.innerHTML=q[1]+l+q[2];
t--;
)p=p.lastChild;
if(!e.support.tbody){
t=pd.test(l);
q="table"===g&&!t?p.firstChild&&p.firstChild.childNodes:"<table>"===q[1]&&!t?p.childNodes:[];
for(g=q.length-1;
0<=g;
--g)e.nodeName(q[g],"tbody")&&!q[g].childNodes.length&&q[g].parentNode.removeChild(q[g])
}!e.support.leadingWhitespace&&rb.test(l)&&p.insertBefore(c.createTextNode(rb.exec(l)[0]),
p.firstChild);
l=p.childNodes;
p.parentNode.removeChild(p)
}else l=c.createTextNode(l);
l.nodeType?A.push(l):e.merge(A,l)
}p&&(l=p=v=null);
if(!e.support.appendChecked)for(n=0;
null!=(l=A[n]);
n++)e.nodeName(l,"input")?r(l):"undefined"!=typeof l.getElementsByTagName&&e.grep(l.getElementsByTagName("input"),r);
if(f){
a=function(a){
if(!a.type||td.test(a.type))return d?d.push(a.parentNode?a.parentNode.removeChild(a):a):f.appendChild(a)
};
for(n=0;
null!=(l=A[n]);
n++)if(!e.nodeName(l,"script")||!a(l))f.appendChild(l),
"undefined"!=typeof l.getElementsByTagName&&(x=e.grep(e.merge([],l.getElementsByTagName("script")),a),A.splice.apply(A,[n+1,0].concat(x)),n+=x.length)
}return A
},cleanData:function(a,c){
for(var f,d,n,g,l=0,q=e.expando,r=e.cache,p=e.support.deleteExpando,t=e.event.special;
null!=(n=a[l]);
l++)if(c||e.acceptData(n))if(f=(d=n[q])&&r[d]){
if(f.events)for(g in f.events)t[g]?e.event.remove(n,g):e.removeEvent(n,g,f.handle);
r[d]&&(delete r[d],p?delete n[q]:n.removeAttribute?n.removeAttribute(q):n[q]=null,e.deletedIds.push(d))
}
}
});

var Va,ea;
e.uaMatch=function(a){
a=a.toLowerCase();
a=/(chrome)[ \/]([\w.]+)/.exec(a)||/(webkit)[ \/]([\w.]+)/.exec(a)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(a)||/(msie) ([\w.]+)/.exec(a)||0>a.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(a)||[];
return{
browser:a[1]||"",version:a[2]||"0"
}
};
Va=e.uaMatch(Ac.userAgent);
ea={

};
Va.browser&&(ea[Va.browser]=!0,ea.version=Va.version);
ea.chrome?ea.webkit=!0:ea.webkit&&(ea.safari=!0);
e.browser=ea;
e.sub=function(){
function a(c,e){
return new a.fn.init(c,
e)
}e.extend(!0,a,this);
a.superclass=this;
a.fn=a.prototype=this();
a.fn.constructor=a;
a.sub=this.sub;
a.fn.init=function(f,d){
return d&&d instanceof e&&!(d instanceof a)&&(d=a(d)),e.fn.init.call(this,f,d,c)
};
a.fn.init.prototype=a.fn;
var c=a(B);
return a
};
var R,ma,na,ub=/alpha\([^)]*\)/i,vd=/opacity=([^)]*)/,wd=/^(top|right|bottom|left)$/,xd=/^(none|table(?!-c[ea]).+)/,jc=/^margin/,wc=RegExp("^("+Fa+")(.*)$","i"),za=RegExp("^("+Fa+")(?!px)[a-z%]+$","i"),yd=RegExp("^([-+])=("+Fa+")","i"),Za={

},zd={
position:"absolute",
visibility:"hidden",display:"block"
},kc={
letterSpacing:0,fontWeight:400
},fa=["Top","Right","Bottom","Left"],zb=["Webkit","O","Moz","ms"],Ad=e.fn.toggle;
e.fn.extend({
css:function(a,d){
return e.access(this,function(a,m,d){
return d!==c?e.style(a,m,d):e.css(a,m)
},a,d,1<arguments.length)
},show:function(){
return H(this,!0)
},hide:function(){
return H(this)
},toggle:function(a,c){
var f="boolean"==typeof a;
return e.isFunction(a)&&e.isFunction(c)?Ad.apply(this,arguments):this.each(function(){
(f?a:N(this))?e(this).show():
e(this).hide()
})
}
});
e.extend({
cssHooks:{
opacity:{
get:function(a,c){
if(c){
var e=R(a,"opacity");
return""===e?"1":e
}
}
}
},cssNumber:{
fillOpacity:!0,fontWeight:!0,lineHeight:!0,opacity:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0
},cssProps:{
"float":e.support.cssFloat?"cssFloat":"styleFloat"
},style:function(a,d,f,n){
if(a&&!(3===a.nodeType||8===a.nodeType||!a.style)){
var g,l,q,r=e.camelCase(d),p=a.style;
d=e.cssProps[r]||(e.cssProps[r]=x(p,r));
q=e.cssHooks[d]||e.cssHooks[r];
if(f===c)return q&&"get"in q&&(g=q.get(a,
!1,n))!==c?g:p[d];
l=typeof f;
"string"===l&&(g=yd.exec(f))&&(f=(g[1]+1)*g[2]+parseFloat(e.css(a,d)),l="number");
if(!(null==f||"number"===l&&isNaN(f)))if("number"===l&&!e.cssNumber[r]&&(f+="px"),!q||!("set"in q)||(f=q.set(a,f,n))!==c)try{
p[d]=f
}catch(t){

}
}
},css:function(a,d,f,n){
var g,l,q,r=e.camelCase(d);
return d=e.cssProps[r]||(e.cssProps[r]=x(a.style,r)),q=e.cssHooks[d]||e.cssHooks[r],q&&"get"in q&&(g=q.get(a,!0,n)),g===c&&(g=R(a,d)),"normal"===g&&d in kc&&(g=kc[d]),f||n!==c?(l=parseFloat(g),f||
e.isNumeric(l)?l||0:g):g
},swap:function(a,c,e){
var d,n={

};
for(d in c)n[d]=a.style[d],a.style[d]=c[d];
e=e.call(a);
for(d in c)a.style[d]=n[d];
return e
}
});
a.getComputedStyle?R=function(c,d){
var f,n,g,l,q=a.getComputedStyle(c,null),r=c.style;
return q&&(f=q[d],""===f&&!e.contains(c.ownerDocument,c)&&(f=e.style(c,d)),za.test(f)&&jc.test(d)&&(n=r.width,g=r.minWidth,l=r.maxWidth,r.minWidth=r.maxWidth=r.width=f,f=q.width,r.width=n,r.minWidth=g,r.maxWidth=l)),f
}:B.documentElement.currentStyle&&(R=function(a,
c){
var e,d,n=a.currentStyle&&a.currentStyle[c],g=a.style;
return null==n&&g&&g[c]&&(n=g[c]),za.test(n)&&!wd.test(c)&&(e=g.left,d=a.runtimeStyle&&a.runtimeStyle.left,d&&(a.runtimeStyle.left=a.currentStyle.left),g.left="fontSize"===c?"1em":n,n=g.pixelLeft+"px",g.left=e,d&&(a.runtimeStyle.left=d)),""===n?"auto":n
});
e.each(["height","width"],function(a,c){
e.cssHooks[c]={
get:function(a,d,m){
if(d)return 0===a.offsetWidth&&xd.test(R(a,"display"))?e.swap(a,zd,function(){
return M(a,c,m)
}):M(a,c,m)
},set:function(a,
d,m){
return F(a,d,m?Ya(a,c,m,e.support.boxSizing&&"border-box"===e.css(a,"boxSizing")):0)
}
}
});
e.support.opacity||(e.cssHooks.opacity={
get:function(a,c){
return vd.test((c&&a.currentStyle?a.currentStyle.filter:a.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(a,c){
var d=a.style,n=a.currentStyle,g=e.isNumeric(c)?"alpha(opacity="+100*c+")":"",l=n&&n.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===e.trim(l.replace(ub,""))&&d.removeAttribute&&(d.removeAttribute("filter"),n&&!n.filter)))d.filter=
ub.test(l)?l.replace(ub,g):l+" "+g
}
});
e(function(){
e.support.reliableMarginRight||(e.cssHooks.marginRight={
get:function(a,c){
return e.swap(a,{
display:"inline-block"
},function(){
if(c)return R(a,"marginRight")
})
}
});
!e.support.pixelPosition&&e.fn.position&&e.each(["top","left"],function(a,c){
e.cssHooks[c]={
get:function(a,d){
if(d){
var m=R(a,c);
return za.test(m)?e(a).position()[c]+"px":m
}
}
}
})
});
e.expr&&e.expr.filters&&(e.expr.filters.hidden=function(a){
return 0===a.offsetWidth&&0===a.offsetHeight||!e.support.reliableHiddenOffsets&&
"none"===(a.style&&a.style.display||R(a,"display"))
},e.expr.filters.visible=function(a){
return!e.expr.filters.hidden(a)
});
e.each({
margin:"",padding:"",border:"Width"
},function(a,c){
e.cssHooks[a+c]={
expand:function(e){
var d="string"==typeof e?e.split(" "):[e],n={

};
for(e=0;
4>e;
e++)n[a+fa[e]+c]=d[e]||d[e-2]||d[0];
return n
}
};
jc.test(a)||(e.cssHooks[a+c].set=F)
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
}).map(function(a,c){
var d=e(this).val();
return null==d?null:e.isArray(d)?e.map(d,function(a){
return{
name:c.name,value:a.replace(lc,"\r\n")
}
}):{
name:c.name,value:d.replace(lc,"\r\n")
}
}).get()
}
});

e.param=function(a,d){
var f,n=[],g=function(a,c){
c=e.isFunction(c)?c():null==c?"":c;
n[n.length]=encodeURIComponent(a)+"="+encodeURIComponent(c)
};
d===c&&(d=e.ajaxSettings&&e.ajaxSettings.traditional);
if(e.isArray(a)||a.jquery&&!e.isPlainObject(a))e.each(a,function(){
g(this.name,this.value)
});
else for(f in a)Q(f,a[f],d,g);
return n.join("&").replace(Bd,"+")
};
var ra,la,Ed=/#.*$/,Fd=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Gd=/^(?:GET|HEAD)$/,Hd=/^\/\//,mc=/\?/,Id=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Jd=/([?&])_=[^&]*/,nc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,oc=e.fn.load,$a={

},pc={

},qc=["*/"]+["*"];
try{
la=zc.href
}catch(Sd){
la=B.createElement("a"),la.href="",la=la.href
}ra=nc.exec(la.toLowerCase())||[];
e.fn.load=function(a,d,f){
if("string"!=typeof a&&oc)return oc.apply(this,arguments);
if(!this.length)return this;
var n,g,l,q=this,r=a.indexOf(" ");
return 0<=r&&(n=a.slice(r,a.length),a=a.slice(0,r)),e.isFunction(d)?(f=d,d=c):d&&"object"==typeof d&&(g="POST"),e.ajax({
url:a,type:g,dataType:"html",
data:d,complete:function(a,c){
f&&q.each(f,l||[a.responseText,c,a])
}
}).done(function(a){
l=arguments;
q.html(n?e("<div>").append(a.replace(Id,"")).find(n):a)
}),this
};
e.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(a,c){
e.fn[c]=function(a){
return this.on(c,a)
}
});
e.each(["get","post"],function(a,d){
e[d]=function(a,m,n,g){
return e.isFunction(m)&&(g=g||n,n=m,m=c),e.ajax({
type:d,url:a,data:m,success:n,dataType:g
})
}
});
e.extend({
getScript:function(a,d){
return e.get(a,
c,d,"script")
},getJSON:function(a,c,d){
return e.get(a,c,d,"json")
},ajaxSetup:function(a,c){
return c?ta(a,e.ajaxSettings):(c=a,a=e.ajaxSettings),ta(a,c),a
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
"* text":a.String,"text html":!0,"text json":e.parseJSON,"text xml":e.parseXML
},flatOptions:{
context:!0,url:!0
}
},ajaxPrefilter:Aa($a),ajaxTransport:Aa(pc),ajax:function(a,d){
function f(a,d,f,m){
var l,u,p,y,E,B=d;
if(2!==G){
G=2;
r&&clearTimeout(r);
q=c;
g=m||"";
J.readyState=0<a?4:0;
if(f){
y=x;
m=J;
var H,S,ba,M,K=y.contents,I=y.dataTypes,Q=y.responseFields;
for(S in Q)S in f&&(m[Q[S]]=f[S]);
for(;
"*"===I[0];
)I.shift(),
H===c&&(H=y.mimeType||m.getResponseHeader("content-type"));
if(H)for(S in K)if(K[S]&&K[S].test(H)){
I.unshift(S);
break
}if(I[0]in f)ba=I[0];
else{
for(S in f){
if(!I[0]||y.converters[S+" "+I[0]]){
ba=S;
break
}M||(M=S)
}ba=ba||M
}y=f=ba?(ba!==I[0]&&I.unshift(ba),f[ba]):void 0
}if(200<=a&&300>a||304===a)if(x.ifModified&&(E=J.getResponseHeader("Last-Modified"),E&&(e.lastModified[n]=E),E=J.getResponseHeader("Etag"),E&&(e.etag[n]=E)),304===a)B="notmodified",l=!0;
else{
var L;
a:{
l=x;
u=y;
var O,B=l.dataTypes.slice();

f=B[0];
H={

};
S=0;
l.dataFilter&&(u=l.dataFilter(u,l.dataType));
if(B[1])for(L in l.converters)H[L.toLowerCase()]=l.converters[L];
for(;
p=B[++S];
)if("*"!==p){
if("*"!==f&&f!==p){
L=H[f+" "+p]||H["* "+p];
if(!L)for(O in H)if(E=O.split(" "),E[1]===p&&(L=H[f+" "+E[0]]||H["* "+E[0]])){
!0===L?L=H[O]:!0!==H[O]&&(p=E[0],B.splice(S--,0,p));
break
}if(!0!==L)if(L&&l["throws"])u=L(u);
else try{
u=L(u)
}catch(P){
L={
state:"parsererror",error:L?P:"No conversion from "+f+" to "+p
};
break a
}
}f=p
}L={
state:"success",data:u
}
}l=
L;
B=l.state;
u=l.data;
p=l.error;
l=!p
}else if(p=B,!B||a)B="error",0>a&&(a=0);
J.status=a;
J.statusText=(d||B)+"";
l?z.resolveWith(v,[u,B,J]):z.rejectWith(v,[J,B,p]);
J.statusCode(F);
F=c;
t&&A.trigger("ajax"+(l?"Success":"Error"),[J,x,l?u:p]);
N.fireWith(v,[J,B]);
t&&(A.trigger("ajaxComplete",[J,x]),--e.active||e.event.trigger("ajaxStop"))
}
}"object"==typeof a&&(d=a,a=c);
d=d||{

};
var n,g,l,q,r,p,t,y,x=e.ajaxSetup({

},d),v=x.context||x,A=v!==x&&(v.nodeType||v instanceof e)?e(v):e.event,z=e.Deferred(),N=e.Callbacks("once memory"),
F=x.statusCode||{

},B={

},H={

},G=0,M="canceled",J={
readyState:0,setRequestHeader:function(a,c){
if(!G){
var d=a.toLowerCase();
a=H[d]=H[d]||a;
B[a]=c
}return this
},getAllResponseHeaders:function(){
return 2===G?g:null
},getResponseHeader:function(a){
var d;
if(2===G){
if(!l)for(l={

};
d=Fd.exec(g);
)l[d[1].toLowerCase()]=d[2];
d=l[a.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(a){
return G||(x.mimeType=a),this
},abort:function(a){
return a=a||M,q&&q.abort(a),f(0,a),this
}
};
z.promise(J);
J.success=J.done;

J.error=J.fail;
J.complete=N.add;
J.statusCode=function(a){
if(a){
var c;
if(2>G)for(c in a)F[c]=[F[c],a[c]];
else c=a[J.status],J.always(c)
}return this
};
x.url=((a||x.url)+"").replace(Ed,"").replace(Hd,ra[1]+"//");
x.dataTypes=e.trim(x.dataType||"*").toLowerCase().split(ga);
null==x.crossDomain&&(p=nc.exec(x.url.toLowerCase())||!1,x.crossDomain=p&&p.join(":")+(p[3]?"":"http:"===p[1]?80:443)!==ra.join(":")+(ra[3]?"":"http:"===ra[1]?80:443));
x.data&&x.processData&&"string"!=typeof x.data&&(x.data=e.param(x.data,
x.traditional));
oa($a,x,d,J);
if(2===G)return J;
t=x.global;
x.type=x.type.toUpperCase();
x.hasContent=!Gd.test(x.type);
t&&0===e.active++&&e.event.trigger("ajaxStart");
if(!x.hasContent&&(x.data&&(x.url+=(mc.test(x.url)?"&":"?")+x.data,delete x.data),n=x.url,!1===x.cache)){
p=e.now();
var K=x.url.replace(Jd,"$1_="+p);
x.url=K+(K===x.url?(mc.test(x.url)?"&":"?")+"_="+p:"")
}(x.data&&x.hasContent&&!1!==x.contentType||d.contentType)&&J.setRequestHeader("Content-Type",x.contentType);
x.ifModified&&(n=n||x.url,
e.lastModified[n]&&J.setRequestHeader("If-Modified-Since",e.lastModified[n]),e.etag[n]&&J.setRequestHeader("If-None-Match",e.etag[n]));
J.setRequestHeader("Accept",x.dataTypes[0]&&x.accepts[x.dataTypes[0]]?x.accepts[x.dataTypes[0]]+("*"!==x.dataTypes[0]?", "+qc+";
 q=0.01":""):x.accepts["*"]);
for(y in x.headers)J.setRequestHeader(y,x.headers[y]);
if(!x.beforeSend||!1!==x.beforeSend.call(v,J,x)&&2!==G){
M="abort";
for(y in{
success:1,error:1,complete:1
})J[y](x[y]);
if(q=oa(pc,x,d,J)){
J.readyState=1;
t&&A.trigger("ajaxSend",
[J,x]);
x.async&&0<x.timeout&&(r=setTimeout(function(){
J.abort("timeout")
},x.timeout));
try{
G=1,q.send(B,f)
}catch(I){
if(2>G)f(-1,I);
else throw I;

}
}else f(-1,"No Transport");
return J
}return J.abort()
},active:0,lastModified:{

},etag:{

}
});
var rc=[],Kd=/\?/,Wa=/(=)\?(?=&|$)|\?\?/,Ld=e.now();
e.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var a=rc.pop()||e.expando+"_"+Ld++;
return this[a]=!0,a
}
});
e.ajaxPrefilter("json jsonp",function(d,n,f){
var g,l,q,r=d.data,p=d.url,t=!1!==d.jsonp,x=t&&Wa.test(p),
y=t&&!x&&"string"==typeof r&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Wa.test(r);
if("jsonp"===d.dataTypes[0]||x||y)return g=d.jsonpCallback=e.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,l=a[g],x?d.url=p.replace(Wa,"$1"+g):y?d.data=r.replace(Wa,"$1"+g):t&&(d.url+=(Kd.test(p)?"&":"?")+d.jsonp+"="+g),d.converters["script json"]=function(){
return q||e.error(g+" was not called"),q[0]
},d.dataTypes[0]="json",a[g]=function(){
q=arguments
},f.always(function(){
a[g]=
l;
d[g]&&(d.jsonpCallback=n.jsonpCallback,rc.push(g));
q&&e.isFunction(l)&&l(q[0]);
q=l=c
}),"script"
});
e.ajaxSetup({
accepts:{
script:"text/javascript, application/javascript, application/ecmascript, application/x-ecmascript"
},contents:{
script:/javascript|ecmascript/
},converters:{
"text script":function(a){
return e.globalEval(a),a
}
}
});
e.ajaxPrefilter("script",function(a){
a.cache===c&&(a.cache=!1);
a.crossDomain&&(a.type="GET",a.global=!1)
});
e.ajaxTransport("script",function(a){
if(a.crossDomain){
var d,e=
B.head||B.getElementsByTagName("head")[0]||B.documentElement;
return{
send:function(n,g){
d=B.createElement("script");
d.async="async";
a.scriptCharset&&(d.charset=a.scriptCharset);
d.src=a.url;
d.onload=d.onreadystatechange=function(a,m){
if(m||!d.readyState||/loaded|complete/.test(d.readyState))d.onload=d.onreadystatechange=null,e&&d.parentNode&&e.removeChild(d),d=c,m||g(200,"success")
};
e.insertBefore(d,e.firstChild)
},abort:function(){
d&&d.onload(0,1)
}
}
}
});
var sa,vb=a.ActiveXObject?function(){
for(var a in sa)sa[a](0,
1)
}:!1,Md=0;
e.ajaxSettings.xhr=a.ActiveXObject?function(){
var c;
if(!(c=!this.isLocal&&Ab()))a:{
try{
c=new a.ActiveXObject("Microsoft.XMLHTTP");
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
var n;
return{
send:function(f,g){
var l,q,r=d.xhr();
d.username?r.open(d.type,d.url,d.async,d.username,d.password):r.open(d.type,d.url,d.async);
if(d.xhrFields)for(q in d.xhrFields)r[q]=
d.xhrFields[q];
d.mimeType&&r.overrideMimeType&&r.overrideMimeType(d.mimeType);
!d.crossDomain&&!f["X-Requested-With"]&&(f["X-Requested-With"]="XMLHttpRequest");
try{
for(q in f)r.setRequestHeader(q,f[q])
}catch(p){

}r.send(d.hasContent&&d.data||null);
n=function(a,f){
var q,p,t,x,y;
try{
if(n&&(f||4===r.readyState))if(n=c,l&&(r.onreadystatechange=e.noop,vb&&delete sa[l]),f)4!==r.readyState&&r.abort();
else{
q=r.status;
t=r.getAllResponseHeaders();
x={

};
(y=r.responseXML)&&y.documentElement&&(x.xml=y);
try{
x.text=
r.responseText
}catch(v){

}try{
p=r.statusText
}catch(A){
p=""
}!q&&d.isLocal&&!d.crossDomain?q=x.text?200:404:1223===q&&(q=204)
}
}catch(E){
f||g(-1,E)
}x&&g(q,p,x,t)
};
d.async?4===r.readyState?setTimeout(n,0):(l=++Md,vb&&(sa||(sa={

},e(a).unload(vb)),sa[l]=n),r.onreadystatechange=n):n()
},abort:function(){
n&&n(0,1)
}
}
}
});
var Ba,Xa,Nd=/^(?:toggle|show|hide)$/,Od=RegExp("^(?:([-+])=|)("+Fa+")([a-z%]*)$","i"),Pd=/queueHooks$/,Ca=[function(a,c,d){
var n,g,l,q,r,p,t=this,x=a.style,y={

},v=[],A=a.nodeType&&N(a);
d.queue||
(r=e._queueHooks(a,"fx"),null==r.unqueued&&(r.unqueued=0,p=r.empty.fire,r.empty.fire=function(){
r.unqueued||p()
}),r.unqueued++,t.always(function(){
t.always(function(){
r.unqueued--;
e.queue(a,"fx").length||r.empty.fire()
})
}));
1===a.nodeType&&("height"in c||"width"in c)&&(d.overflow=[x.overflow,x.overflowX,x.overflowY],"inline"===e.css(a,"display")&&"none"===e.css(a,"float")&&(!e.support.inlineBlockNeedsLayout||"inline"===L(a.nodeName)?x.display="inline-block":x.zoom=1));
d.overflow&&(x.overflow="hidden",
e.support.shrinkWrapBlocks||t.done(function(){
x.overflow=d.overflow[0];
x.overflowX=d.overflow[1];
x.overflowY=d.overflow[2]
}));
for(n in c)g=c[n],Nd.exec(g)&&(delete c[n],g!==(A?"hide":"show")&&v.push(n));
if(g=v.length){
l=e._data(a,"fxshow")||e._data(a,"fxshow",{

});
A?e(a).show():t.done(function(){
e(a).hide()
});
t.done(function(){
var c;
e.removeData(a,"fxshow",!0);
for(c in y)e.style(a,c,y[c])
});
for(n=0;
n<g;
n++)c=v[n],q=t.createTween(c,A?l[c]:0),y[c]=l[c]||e.style(a,c),c in l||(l[c]=q.start,A&&(q.end=q.start,
q.start="width"===c||"height"===c?1:0))
}
}],ua={
"*":[function(a,c){
var d,n,g=this.createTween(a,c),l=Od.exec(c),q=g.cur(),r=+q||0,p=1,t=20;
if(l){
d=+l[2];
n=l[3]||(e.cssNumber[a]?"":"px");
if("px"!==n&&r){
r=e.css(g.elem,a,!0)||d||1;
do p=p||".5",r/=p,e.style(g.elem,a,r+n);
while(p!==(p=g.cur()/q)&&1!==p&&--t)
}g.unit=n;
g.start=r;
g.end=l[1]?r+(l[1]+1)*d:d
}return g
}]
};
e.Animation=e.extend(Cb,{
tweener:function(a,c){
e.isFunction(a)?(c=a,a=["*"]):a=a.split(" ");
for(var d,n=0,g=a.length;
n<g;
n++)d=a[n],ua[d]=ua[d]||
[],ua[d].unshift(c)
},prefilter:function(a,c){
c?Ca.unshift(a):Ca.push(a)
}
});
e.Tween=T;
T.prototype={
constructor:T,init:function(a,c,d,n,g,l){
this.elem=a;
this.prop=d;
this.easing=g||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=n;
this.unit=l||(e.cssNumber[d]?"":"px")
},cur:function(){
var a=T.propHooks[this.prop];
return a&&a.get?a.get(this):T.propHooks._default.get(this)
},run:function(a){
var c,d=T.propHooks[this.prop];
return this.options.duration?this.pos=c=e.easing[this.easing](a,this.options.duration*
a,0,1,this.options.duration):this.pos=c=a,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),d&&d.set?d.set(this):T.propHooks._default.set(this),this
}
};
T.prototype.init.prototype=T.prototype;
T.propHooks={
_default:{
get:function(a){
var c;
return null==a.elem[a.prop]||a.elem.style&&null!=a.elem.style[a.prop]?(c=e.css(a.elem,a.prop,!1,""),!c||"auto"===c?0:c):a.elem[a.prop]
},set:function(a){
e.fx.step[a.prop]?e.fx.step[a.prop](a):a.elem.style&&
(null!=a.elem.style[e.cssProps[a.prop]]||e.cssHooks[a.prop])?e.style(a.elem,a.prop,a.now+a.unit):a.elem[a.prop]=a.now
}
}
};
T.propHooks.scrollTop=T.propHooks.scrollLeft={
set:function(a){
a.elem.nodeType&&a.elem.parentNode&&(a.elem[a.prop]=a.now)
}
};
e.each(["toggle","show","hide"],function(a,c){
var d=e.fn[c];
e.fn[c]=function(n,g,l){
return null==n||"boolean"==typeof n||!a&&e.isFunction(n)&&e.isFunction(g)?d.apply(this,arguments):this.animate(Da(c,!0),n,g,l)
}
});
e.fn.extend({
fadeTo:function(a,c,d,e){
return this.filter(N).css("opacity",
0).show().end().animate({
opacity:c
},a,d,e)
},animate:function(a,c,d,n){
var g=e.isEmptyObject(a),l=e.speed(c,d,n);
c=function(){
var c=Cb(this,e.extend({

},a),l);
g&&c.stop(!0)
};
return g||!1===l.queue?this.each(c):this.queue(l.queue,c)
},stop:function(a,d,f){
var n=function(a){
var c=a.stop;
delete a.stop;
c(f)
};
return"string"!=typeof a&&(f=d,d=a,a=c),d&&!1!==a&&this.queue(a||"fx",[]),this.each(function(){
var c=!0,d=null!=a&&a+"queueHooks",g=e.timers,l=e._data(this);
if(d)l[d]&&l[d].stop&&n(l[d]);
else for(d in l)l[d]&&
l[d].stop&&Pd.test(d)&&n(l[d]);
for(d=g.length;
d--;
)g[d].elem===this&&(null==a||g[d].queue===a)&&(g[d].anim.stop(f),c=!1,g.splice(d,1));
(c||!f)&&e.dequeue(this,a)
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
},function(a,c){
e.fn[a]=function(a,d,e){
return this.animate(c,a,d,e)
}
});
e.speed=function(a,c,d){
var n=a&&"object"==typeof a?e.extend({

},a):{
complete:d||!d&&c||e.isFunction(a)&&a,duration:a,
easing:d&&c||c&&!e.isFunction(c)&&c
};
n.duration=e.fx.off?0:"number"==typeof n.duration?n.duration:n.duration in e.fx.speeds?e.fx.speeds[n.duration]:e.fx.speeds._default;
if(null==n.queue||!0===n.queue)n.queue="fx";
return n.old=n.complete,n.complete=function(){
e.isFunction(n.old)&&n.old.call(this);
n.queue&&e.dequeue(this,n.queue)
},n
};
e.easing={
linear:function(a){
return a
},swing:function(a){
return 0.5-Math.cos(a*Math.PI)/2
}
};
e.timers=[];
e.fx=T.prototype.init;
e.fx.tick=function(){
for(var a,c=e.timers,
d=0;
d<c.length;
d++)a=c[d],!a()&&c[d]===a&&c.splice(d--,1);
c.length||e.fx.stop()
};
e.fx.timer=function(a){
a()&&e.timers.push(a)&&!Xa&&(Xa=setInterval(e.fx.tick,e.fx.interval))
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
e.expr&&e.expr.filters&&(e.expr.filters.animated=function(a){
return e.grep(e.timers,function(c){
return a===c.elem
}).length
});
var sc=/^(?:body|html)$/i;
e.fn.offset=function(a){
if(arguments.length)return a===
c?this:this.each(function(c){
e.offset.setOffset(this,a,c)
});
var d,f,n,g,l,q,r,p={
top:0,left:0
},t=this[0],x=t&&t.ownerDocument;
if(x)return(f=x.body)===t?e.offset.bodyOffset(t):(d=x.documentElement,e.contains(d,t)?("undefined"!=typeof t.getBoundingClientRect&&(p=t.getBoundingClientRect()),n=Db(x),g=d.clientTop||f.clientTop||0,l=d.clientLeft||f.clientLeft||0,q=n.pageYOffset||d.scrollTop,r=n.pageXOffset||d.scrollLeft,{
top:p.top+q-g,left:p.left+r-l
}):p)
};
e.offset={
bodyOffset:function(a){
var c=a.offsetTop,
d=a.offsetLeft;
return e.support.doesNotIncludeMarginInBodyOffset&&(c+=parseFloat(e.css(a,"marginTop"))||0,d+=parseFloat(e.css(a,"marginLeft"))||0),{
top:c,left:d
}
},setOffset:function(a,c,d){
var n=e.css(a,"position");
"static"===n&&(a.style.position="relative");
var g=e(a),l=g.offset(),q=e.css(a,"top"),r=e.css(a,"left"),p={

},t={

},x,y;
("absolute"===n||"fixed"===n)&&-1<e.inArray("auto",[q,r])?(t=g.position(),x=t.top,y=t.left):(x=parseFloat(q)||0,y=parseFloat(r)||0);
e.isFunction(c)&&(c=c.call(a,d,l));
null!=
c.top&&(p.top=c.top-l.top+x);
null!=c.left&&(p.left=c.left-l.left+y);
"using"in c?c.using.call(a,p):g.css(p)
}
};
e.fn.extend({
position:function(){
if(this[0]){
var a=this[0],c=this.offsetParent(),d=this.offset(),n=sc.test(c[0].nodeName)?{
top:0,left:0
}:c.offset();
return d.top-=parseFloat(e.css(a,"marginTop"))||0,d.left-=parseFloat(e.css(a,"marginLeft"))||0,n.top+=parseFloat(e.css(c[0],"borderTopWidth"))||0,n.left+=parseFloat(e.css(c[0],"borderLeftWidth"))||0,{
top:d.top-n.top,left:d.left-n.left
}
}
},offsetParent:function(){
return this.map(function(){
for(var a=
this.offsetParent||B.body;
a&&!sc.test(a.nodeName)&&"static"===e.css(a,"position");
)a=a.offsetParent;
return a||B.body
})
}
});
e.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(a,d){
var n=/Y/.test(d);
e.fn[a]=function(g){
return e.access(this,function(a,g,m){
var l=Db(a);
if(m===c)return l?d in l?l[d]:l.document.documentElement[g]:a[g];
l?l.scrollTo(n?e(l).scrollLeft():m,n?m:e(l).scrollTop()):a[g]=m
},a,g,arguments.length,null)
}
});
e.each({
Height:"height",Width:"width"
},function(a,d){
e.each({
padding:"inner"+
a,content:d,"":"outer"+a
},function(n,g){
e.fn[g]=function(g,l){
var q=arguments.length&&(n||"boolean"!=typeof g),r=n||(!0===g||!0===l?"margin":"border");
return e.access(this,function(d,n,f){
var g;
return e.isWindow(d)?d.document.documentElement["client"+a]:9===d.nodeType?(g=d.documentElement,Math.max(d.body["scroll"+a],g["scroll"+a],d.body["offset"+a],g["offset"+a],g["client"+a])):f===c?e.css(d,n,f,r):e.style(d,n,f,r)
},d,q?g:c,q,null)
}
})
});
a.jQuery=a.$=e;
"function"==typeof define&&define.amd&&define.amd.jQuery&&
define("jquery",[],function(){
return e
})
})(window);

var portraitMode,mobilePortraitWidth=480,mobilePortraitHeight=640,mobileLandscapeWidth=640,mobileLandscapeHeight=480,mobileWidth=mobilePortraitWidth,mobileHeight=mobilePortraitHeight,desktopWidth=480,desktopHeight=640,w,h,multiplier,destW,destH,dynamicClickableEntityDivs={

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

function adjustLayers(a){
for(i=0;
i<coreDivsToResize.length;
i++)ig.ua.mobile?($("#"+coreDivsToResize[i]).width(w),$("#"+coreDivsToResize[i]).height(h)):($("#"+coreDivsToResize[i]).width(destW),$("#"+coreDivsToResize[i]).height(destH),$("#"+coreDivsToResize[i]).css("left",a?0:w/2-destW/2));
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
ig.ua.android&&!(4.2>parseFloat(navigator.userAgent.slice(navigator.userAgent.indexOf("Android")+8,navigator.userAgent.indexOf("Android")+11)))&&(!(0>navigator.userAgent.indexOf("GT"))&&!(0<navigator.userAgent.indexOf("Chrome"))&&!(0<navigator.userAgent.indexOf("Firefox")))&&(document.addEventListener("touchstart",function(a){
a.preventDefault();
return!1
},!1),document.addEventListener("touchmove",function(a){
a.preventDefault();
return!1
},!1),document.addEventListener("touchend",
function(a){
a.preventDefault();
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
for(var a=3,c=document.createElement("div"),d=c.getElementsByTagName("i");
c.innerHTML="\x3c!--[if gt IE "+ ++a+"]><i></i><![endif]--\x3e",d[0];
);
return 4<a?a:void 0
}();

function getQueryVariable(a){
for(var c=window.location.search.substring(1).split("&"),d=0;
d<c.length;
d++){
var g=c[d].split("=");
if(decodeURIComponent(g[0])==a)return decodeURIComponent(g[1])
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

jukebox.Player=function(a,c){
this.id=++jukebox.__jukeboxId;
this.origin=c||null;
this.settings={

};
for(var d in this.defaults)this.settings[d]=this.defaults[d];
if("[object Object]"===Object.prototype.toString.call(a))for(var g in a)this.settings[g]=a[g];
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
var a=this,c=this.settings,d={

},g;
jukebox.Manager&&void 0!==jukebox.Manager.features&&(d=jukebox.Manager.features);
if(!0===d.html5audio){
this.context=new Audio;
this.context.src=this.resource;
if(null===this.origin){
var l=function(c){
a.__addToManager(c)
};

this.context.addEventListener("canplaythrough",l,!0);
window.setTimeout(function(){
a.context.removeEventListener("canplaythrough",l,!0);
l("timeout")
},c.timeout)
}this.context.autobuffer=!0;
this.context.preload=!0;
for(g in this.HTML5API)this[g]=this.HTML5API[g];
1<d.channels?!0===c.autoplay?this.context.autoplay=!0:void 0!==c.spritemap[c.autoplay]&&this.play(c.autoplay):1===d.channels&&void 0!==c.spritemap[c.autoplay]&&(this.backgroundMusic=c.spritemap[c.autoplay],this.backgroundMusic.started=Date.now?
Date.now():+new Date,this.play(c.autoplay));
1==d.channels&&!0!==c.canPlayBackground&&(window.addEventListener("pagehide",function(){
null!==a.isPlaying&&(a.pause(),a.__wasAutoPaused=!0)
}),window.addEventListener("pageshow",function(){
a.__wasAutoPaused&&(a.resume(),delete a._wasAutoPaused)
}))
}else if(!0===d.flashaudio){
for(g in this.FLASHAPI)this[g]=this.FLASHAPI[g];
d=["id=jukebox-flashstream-"+this.id,"autoplay="+c.autoplay,"file="+window.encodeURIComponent(this.resource)];
this.__initFlashContext(d);

!0===c.autoplay?this.play(0):c.spritemap[c.autoplay]&&this.play(c.autoplay)
}else throw"Your Browser does not support Flash Audio or HTML5 Audio.";

},__initFlashContext:function(a){
var c,d=this.settings.flashMediaElement,g,l={
flashvars:a.join("&"),quality:"high",bgcolor:"#000000",wmode:"transparent",allowscriptaccess:"always",allowfullscreen:"true"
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
l.flashvars=a.join("&amp;
");
for(g in l)a=document.createElement("param"),a.setAttribute("name",g),a.setAttribute("value",l[g]),p.appendChild(a);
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
var a=Date.now?Date.now():+new Date;
void 0===this.backgroundMusic.started?(this.backgroundMusic.started=
a,this.setCurrentTime(this.backgroundMusic.start)):(this.backgroundMusic.lastPointer=(a-this.backgroundMusic.started)/1E3%(this.backgroundMusic.end-this.backgroundMusic.start)+this.backgroundMusic.start,this.play(this.backgroundMusic.lastPointer))
}
},play:function(a,c){
if(null!==this.isPlaying&&!0!==c)void 0!==jukebox.Manager&&jukebox.Manager.addToQueue(a,this.id);
else{
var d=this.settings.spritemap,g;
if(void 0!==d[a])g=d[a].start;
else if("number"===typeof a){
g=a;
for(var l in d)if(g>=d[l].start&&g<=
d[l].end){
a=l;
break
}
}void 0!==g&&"[object Object]"===Object.prototype.toString.call(d[a])&&(this.isPlaying=this.settings.spritemap[a],this.context.play&&this.context.play(),this.wasReady=this.setCurrentTime(g))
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
},resume:function(a){
a="number"===
typeof a?a:this.__lastPosition;
if(null!==a)return this.play(a),this.__lastPosition=null,!0;
this.context.play();
return!1
},HTML5API:{
getVolume:function(){
return this.context.volume||1
},setVolume:function(a){
this.context.volume=a;
return 1E-4>Math.abs(this.context.volume-a)?!0:!1
},getCurrentTime:function(){
return this.context.currentTime||0
},setCurrentTime:function(a){
try{
return this.context.currentTime=a,!0
}catch(c){
return!1
}
}
},FLASHAPI:{
getVolume:function(){
return this.context&&"function"===typeof this.context.getVolume?
this.context.getVolume():1
},setVolume:function(a){
return this.context&&"function"===typeof this.context.setVolume?(this.context.setVolume(a),!0):!1
},getCurrentTime:function(){
return this.context&&"function"===typeof this.context.getCurrentTime?this.context.getCurrentTime():0
},setCurrentTime:function(a){
return this.context&&"function"===typeof this.context.setCurrentTime?this.context.setCurrentTime(a):!1
}
}
};

if(void 0===this.jukebox)throw"jukebox.Manager requires jukebox.Player (Player.js) to run properly.";

jukebox.Manager=function(a){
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
if("[object Object]"===Object.prototype.toString.call(a))for(var d in a)this.settings[d]=a[d];
this.__detectFeatures();
jukebox.Manager.__initialized=!1===this.settings.useGameLoop?window.setInterval(function(){
jukebox.Manager.loop()
},20):!0
};

jukebox.Manager.prototype={
defaults:{
useFlash:!1,useGameLoop:!1
},__detectFeatures:function(){
var a=window.Audio&&new Audio;
if(a&&a.canPlayType&&!1===this.settings.useFlash){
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
l++)if(g=c[l].e,c[l].m.length&&"object"===typeof c[l].m)for(var v=0,z=c[l].m.length;
v<z;
v++)if(d=c[l].m[v],""!==a.canPlayType(d)){
this.codecs[g]=d;
break
}else this.codecs[g]||(this.codecs[g]=!1);
this.features.html5audio=!(!this.codecs.mp3&&!this.codecs.ogg&&!this.codecs.webm&&!this.codecs.wav);
this.features.channels=8;
a.volume=0.1337;
this.features.volume=!!(1E-4>Math.abs(a.volume-0.1337));
navigator.userAgent.match(/iPhone|iPod|iPad/i)&&(this.features.channels=1)
}this.features.flashaudio=
!!navigator.mimeTypes["application/x-shockwave-flash"]||!!navigator.plugins["Shockwave Flash"]||!1;
if(window.ActiveXObject)try{
new ActiveXObject("ShockwaveFlash.ShockwaveFlash.10"),this.features.flashaudio=!0
}catch(t){

}!0===this.settings.useFlash&&(this.features.flashaudio=!0);
!0===this.features.flashaudio&&!this.features.html5audio&&(this.codecs.mp3="audio/mp3",this.codecs.mpga="audio/mpeg",this.codecs.mp4="audio/mp4",this.codecs.m4a="audio/mp4",this.codecs["3gp"]="audio/3gpp",this.codecs.amr="audio/amr",
this.features.volume=!0,this.features.channels=1)
},__getPlayerById:function(a){
return this.__players&&void 0!==this.__players[a]?this.__players[a]:null
},__getClone:function(a,c){
for(var d in this.__clones){
var g=this.__clones[d];
if(null===g.isPlaying&&g.origin===a)return g
}if("[object Object]"===Object.prototype.toString.call(c)){
d={

};
for(var l in c)d[l]=c[l];
d.autoplay=!1;
l=new jukebox.Player(d,a);
l.isClone=!0;
l.wasReady=!1;
return this.__clones[l.id]=l
}return null
},loop:function(){
if(0!==this.__playersLength)if(this.__queue.length&&
this.__playersLength<this.features.channels){
var a=this.__queue[0],c=this.__getPlayerById(a.origin);
if(null!==c){
var d=this.__getClone(a.origin,c.settings);
null!==d&&(!0===this.features.volume&&(c=this.__players[a.origin])&&d.setVolume(c.getVolume()),this.add(d),d.play(a.pointer,!0))
}this.__queue.splice(0,1)
}else for(d in this.__queue.length&&1===this.features.channels&&(a=this.__queue[0],c=this.__getPlayerById(a.origin),null!==c&&c.play(a.pointer,!0),this.__queue.splice(0,1)),this.__players)a=this.__players[d],
c=a.getCurrentTime()||0,a.isPlaying&&!1===a.wasReady?a.wasReady=a.setCurrentTime(a.isPlaying.start):a.isPlaying&&!0===a.wasReady?c>a.isPlaying.end&&(!0===a.isPlaying.loop?a.play(a.isPlaying.start,!0):a.stop()):a.isClone&&null===a.isPlaying?this.remove(a):void 0!==a.backgroundMusic&&null===a.isPlaying&&c>a.backgroundMusic.end&&a.backgroundHackForiOS()
},getPlayableResource:function(a){
"[object Array]"!==Object.prototype.toString.call(a)&&(a=[a]);
for(var c=0,d=a.length;
c<d;
c++){
var g=a[c],l=g.match(/\.([^\.]*)$/)[1];

if(l&&this.codecs[l])return g
}return null
},add:function(a){
return a instanceof jukebox.Player&&void 0===this.__players[a.id]?(this.__playersLength++,this.__players[a.id]=a,!0):!1
},remove:function(a){
return a instanceof jukebox.Player&&void 0!==this.__players[a.id]?(this.__playersLength--,delete this.__players[a.id],!0):!1
},addToQueue:function(a,c){
return("string"===typeof a||"number"===typeof a)&&void 0!==this.__players[c]?(this.__queue.push({
pointer:a,origin:c
}),!0):!1
}
};
var MarketJS={

};

(function(){
function a(a,l,p,v){
try{
var z=window.XDomainRequest?new XDomainRequest:new XMLHttpRequest,t;
switch(a){
case "single-metric-write":t=c+"/metric/write/"+d+"/"+l+"/"+p;
break;
case "single-metric-read":t=c+"/metric/read/single/"+d+"/"+l;
break;
case "multi-metric-write":t=c+"/metric/write";
break;
case "multi-metric-read":t=c+"/metric/read/multi/"+d+"?"+l;
break;
case "leaderboard-read":t=c+"/leaderboard/read/"+d+"?"+l;
break;
case "leaderboard-write":break;
default:console.log("no mode found")
}z.onerror=
function(){
console.log(z.responseText)
};
z.onload=function(){
var a=JSON.parse(z.responseText);
v?(console.log("passing to callback ..."),v(a)):console.log(a)
};
window.XDomainRequest?z.open("GET",t):z.open("GET",t,!0);
z.send()
}catch(y){
console.log(y)
}
}var c="https://marketjs-gamecenter.appspot.com",d="";
MarketJS.Initialize=function(a){
d=a;
MarketJS.SingleMetric.Write("InitializeGame","1")
};
MarketJS.SingleMetric={
Write:function(c,d){
a("single-metric-write",c,d)
},Read:function(c){
a("single-metric-read",
c)
}
};
MarketJS.MultiMetric={
Write:function(a){
var l={

};
l.data=JSON.stringify(a);
l.game_key=d;
try{
$.post(c+"/metric/write",l,function(a){
console.log("Response: "+a)
})
}catch(p){
console.log(p)
}
},Read:function(c,d,p){
var v="";
for(i=0;
i<c.length;
i++)v+="metric_name=",v+=c[i],i!=c.length-1&&(v+="&");
v+=p?"&rank_ascending=yes":"&rank_ascending=no";
console.log(v);
a("multi-metric-read",v,0,d)
}
};
MarketJS.Player={

};
MarketJS.Player.Read={
Leaderboard:function(a,l,p){
a=c+"/read/player/game/leaderboard/"+a+"/"+l+
"/"+d;
l={

};
try{
$.get(a,l,p,"json")
}catch(v){
console.log(v)
}
}
};
MarketJS.Login={
Basic:function(a,l){
var p={

};
p.game_key=d;
p.login_method="basic";
for(var v in a)p[v]=a[v];
console.log("login payload:",p);
try{
$.post(c+"/login",p,l)
}catch(z){
console.log(z)
}
}
};
MarketJS.Leaderboard={
Write:function(a,l,p,v){
var z={

};
z.game_key=d;
z.player_key=a;
z.metric_name=l;
z.metric_value=p;
z.cumulative=v?"true":"false";
try{
$.post(c+"/write/leaderboard",z,function(a){
console.log("Response: "+a)
})
}catch(t){
console.log(t)
}
},
Read:function(c,d,p,v){
c="metric_name="+c+(d?"&rank_ascending=yes":"&rank_ascending=no");
c+="&metric_count=";
c+=p;
a("leaderboard-read",c,0,v)
}
};
MarketJS.Platform={
Read:function(){
var a=/iPhone/i.test(navigator.userAgent),c=/iPad/i.test(navigator.userAgent),d=/android/i.test(navigator.userAgent),v=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(navigator.userAgent);
return a?"iPhone":c?"iPad":d?"Android":v?"WebView":"Web"
}
}
})();

function localJsonpCallback(a){
a.Error?console.log(a.Message):console.log(a)
}this.JSON||(this.JSON={

});

(function(){
function a(a){
return 10>a?"0"+a:a
}function c(a){
l.lastIndex=0;
return l.test(a)?'"'+a.replace(l,function(a){
var c=z[a];
return"string"===typeof c?c:"\\u"+("0000"+a.charCodeAt(0).toString(16)).slice(-4)
})+'"':'"'+a+'"'
}function d(a,g){
var n,l,r,x,z=p,H,F=g[a];
F&&"object"===typeof F&&"function"===typeof F.toJSON&&(F=F.toJSON(a));
"function"===typeof t&&(F=t.call(g,a,F));
switch(typeof F){
case "string":return c(F);
case "number":return isFinite(F)?String(F):"null";
case "boolean":case "null":return String(F);

case "object":if(!F)return"null";
p+=v;
H=[];
if("[object Array]"===Object.prototype.toString.apply(F)){
x=F.length;
for(n=0;
n<x;
n+=1)H[n]=d(n,F)||"null";
r=0===H.length?"[]":p?"[\n"+p+H.join(",\n"+p)+"\n"+z+"]":"["+H.join(",")+"]";
p=z;
return r
}if(t&&"object"===typeof t){
x=t.length;
for(n=0;
n<x;
n+=1)l=t[n],"string"===typeof l&&(r=d(l,F))&&H.push(c(l)+(p?": ":":")+r)
}else for(l in F)Object.hasOwnProperty.call(F,l)&&(r=d(l,F))&&H.push(c(l)+(p?": ":":")+r);
r=0===H.length?"{

}":p?"{
\n"+p+H.join(",\n"+p)+"\n"+
z+"
}":"{
"+H.join(",")+"
}";
p=z;
return r
}
}"function"!==typeof Date.prototype.toJSON&&(Date.prototype.toJSON=function(){
return isFinite(this.valueOf())?this.getUTCFullYear()+"-"+a(this.getUTCMonth()+1)+"-"+a(this.getUTCDate())+"T"+a(this.getUTCHours())+":"+a(this.getUTCMinutes())+":"+a(this.getUTCSeconds())+"Z":null
},String.prototype.toJSON=Number.prototype.toJSON=Boolean.prototype.toJSON=function(){
return this.valueOf()
});
var g=/[\u0000\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,
l=/[\\\"\x00-\x1f\x7f-\x9f\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,p,v,z={
"\b":"\\b","\t":"\\t","\n":"\\n","\f":"\\f","\r":"\\r",'"':'\\"',"\\":"\\\\"
},t;
"function"!==typeof JSON.stringify&&(JSON.stringify=function(a,c,n){
var g;
v=p="";
if("number"===typeof n)for(g=0;
g<n;
g+=1)v+=" ";
else"string"===typeof n&&(v=n);
if((t=c)&&"function"!==typeof c&&("object"!==typeof c||"number"!==typeof c.length))throw Error("JSON.stringify");
return d("",{
"":a
})
});

"function"!==typeof JSON.parse&&(JSON.parse=function(a,c){
function d(a,g){
var l,q,p=a[g];
if(p&&"object"===typeof p)for(l in p)Object.hasOwnProperty.call(p,l)&&(q=d(p,l),void 0!==q?p[l]=q:delete p[l]);
return c.call(a,g,p)
}var l;
a=String(a);
g.lastIndex=0;
g.test(a)&&(a=a.replace(g,function(a){
return"\\u"+("0000"+a.charCodeAt(0).toString(16)).slice(-4)
}));
if(/^[\],:{

}\s]*$/.test(a.replace(/\\(?:["\\\/bfnrt]|u[0-9a-fA-F]{
4
})/g,"@").replace(/"[^"\\\n\r]*"|true|false|null|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?/g,
"]").replace(/(?:^|:|,)(?:\s*\[)+/g,"")))return l=eval("("+a+")"),"function"===typeof c?d({
"":l
},""):l;
throw new SyntaxError("JSON.parse");

})
})();

(function(){
var a={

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
}var v=function(){
this._volume=1;
this._muted=!1;
this.usingWebAudio=d;
this.noAudio=g;
this._howls=[]
};
v.prototype={
volume:function(a){
a=
parseFloat(a);
if(0<=a&&1>=a){
this._volume=a;
d&&(p.gain.value=a);
for(var c in this._howls)if(this._howls.hasOwnProperty(c)&&!1===this._howls[c]._webAudio)for(a=0;
a<this._howls[c]._audioNode.length;
a++)this._howls[c]._audioNode[a].volume=this._howls[c]._volume*this._volume;
return this
}return d?p.gain.value:this._volume
},mute:function(){
this._setMuted(!0);
return this
},unmute:function(){
this._setMuted(!1);
return this
},_setMuted:function(a){
this._muted=a;
d&&(p.gain.value=a?0:this._volume);
for(var c in this._howls)if(this._howls.hasOwnProperty(c)&&
!1===this._howls[c]._webAudio)for(var g=0;
g<this._howls[c]._audioNode.length;
g++)this._howls[c]._audioNode[g].muted=a
}
};
var z=new v,v=null;
if(!g)var v=new Audio,t={
mp3:!!v.canPlayType("audio/mpeg;
").replace(/^no$/,""),opus:!!v.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!v.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!v.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,""),m4a:!!(v.canPlayType("audio/x-m4a;
")||v.canPlayType("audio/aac;
")).replace(/^no$/,
""),mp4:!!(v.canPlayType("audio/x-mp4;
")||v.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!v.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,"")
};
var y=function(a){
this._autoplay=a.autoplay||!1;
this._buffer=a.buffer||!1;
this._duration=a.duration||0;
this._format=a.format||null;
this._loop=a.loop||!1;
this._loaded=!1;
this._sprite=a.sprite||{

};
this._src=a.src||"";
this._pos3d=a.pos3d||[0,0,-0.5];
this._volume=void 0!==a.volume?a.volume:1;
this._urls=a.urls||[];
this._rate=a.rate||1;
this._onload=
[a.onload||function(){

}];
this._onloaderror=[a.onloaderror||function(){

}];
this._onend=[a.onend||function(){

}];
this._onpause=[a.onpause||function(){

}];
this._onplay=[a.onplay||function(){

}];
this._onendTimer=[];
this._webAudio=d&&!this._buffer;
this._audioNode=[];
this._webAudio&&this._setupAudioNode();
z._howls.push(this);
this.load()
};
y.prototype={
load:function(){
var d=this,l=null;
if(!g){
for(var r=0;
r<d._urls.length;
r++){
var p,y;
if(d._format)p=d._format;
else if(y=d._urls[r].toLowerCase().split("?")[0],p=
(p=y.match(/.+\.([^?]+)(\?|$)/))&&2<=p.length?p:y.match(/data\:audio\/([^?]+);
/))p=p[1];
else{
d.on("loaderror");
return
}if(t[p]){
l=d._urls[r];
break
}
}if(l){
d._src=l;
if(d._webAudio){
var v=l;
if(v in a)d._duration=a[v].duration,A(d);
else{
var F=new XMLHttpRequest;
F.open("GET",v,!0);
F.responseType="arraybuffer";
F.onload=function(){
c.decodeAudioData(F.response,function(c){
c&&(a[v]=c,A(d,c))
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
var M=new Audio;
d._audioNode.push(M);
M.src=l;
M._pos=0;
M.preload="auto";
M.volume=z._muted?0:d._volume*z.volume();
a[l]=d;
var L=function(){
d._duration=Math.ceil(10*M.duration)/10;
0===Object.getOwnPropertyNames(d._sprite).length&&(d._sprite={
_default:[0,1E3*d._duration]
});
d._loaded||(d._loaded=!0,d.on("load"));
d._autoplay&&d.play();
M.removeEventListener("canplaythrough",L,!1)
};
M.addEventListener("canplaythrough",L,!1);
M.load()
}return d
}
}d.on("loaderror")
},
urls:function(a){
return a?(this.stop(),this._urls="string"===typeof a?[a]:a,this._loaded=!1,this.load(),this):this._urls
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
var t=0<p._pos?p._pos:l._sprite[d][0]/1E3,v=l._sprite[d][1]/1E3-p._pos,y=!(!l._loop&&!l._sprite[d][2]),A="string"===typeof g?g:
Math.round(Date.now()*Math.random())+"",M,L={
id:A,sprite:d,loop:y
};
M=setTimeout(function(){
!l._webAudio&&y&&l.stop(L.id,L.timer).play(d,L.id);
l._webAudio&&!y&&(l._nodeById(L.id).paused=!0,l._nodeById(L.id)._pos=0);
!l._webAudio&&!y&&l.stop(L.id,L.timer);
l.on("end",A)
},1E3*v);
l._onendTimer.push(M);
L.timer=l._onendTimer[l._onendTimer.length-1];
if(l._webAudio){
M=l._sprite[d][0]/1E3;
var Q=l._sprite[d][1]/1E3;
p.id=A;
p.paused=!1;
M=[y,M,Q];
Q=l._nodeById(A);
Q.bufferSource=c.createBufferSource();
Q.bufferSource.buffer=
a[l._src];
Q.bufferSource.connect(Q.panner);
Q.bufferSource.loop=M[0];
M[0]&&(Q.bufferSource.loopStart=M[1],Q.bufferSource.loopEnd=M[1]+M[2]);
Q.bufferSource.playbackRate.value=l._rate;
l._playStart=c.currentTime;
p.gain.value=l._volume;
"undefined"===typeof p.bufferSource.start?p.bufferSource.noteGrainOn(0,t,v):p.bufferSource.start(0,t,v)
}else if(4===p.readyState)p.id=A,p.currentTime=t,p.muted=z._muted,p.volume=l._volume*z.volume(),setTimeout(function(){
p.play()
},0);
else{
l._clearEndTimer(M);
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
},pause:function(a,c){
var d=this;
if(!d._loaded)return d.on("play",function(){
d.pause(a)
}),d;
d._clearEndTimer(c||0);
var g=a?d._nodeById(a):d._activeNode();
if(g)if(g._pos=d.pos(null,a),d._webAudio){
if(!g.bufferSource||g.paused)return d;
g.paused=!0;
"undefined"===typeof g.bufferSource.stop?g.bufferSource.noteOff(0):
g.bufferSource.stop(0)
}else g.pause();
d.on("pause");
return d
},stop:function(a,c){
var d=this;
if(!d._loaded)return d.on("play",function(){
d.stop(a)
}),d;
d._clearEndTimer(c||0);
var g=a?d._nodeById(a):d._activeNode();
if(g)if(g._pos=0,d._webAudio){
if(!g.bufferSource||g.paused)return d;
g.paused=!0;
"undefined"===typeof g.bufferSource.stop?g.bufferSource.noteOff(0):g.bufferSource.stop(0)
}else g.pause(),g.currentTime=0;
return d
},mute:function(a){
var c=this;
if(!c._loaded)return c.on("play",function(){
c.mute(a)
}),
c;
var d=a?c._nodeById(a):c._activeNode();
d&&(c._webAudio?d.gain.value=0:d.volume=0);
return c
},unmute:function(a){
var c=this;
if(!c._loaded)return c.on("play",function(){
c.unmute(a)
}),c;
var d=a?c._nodeById(a):c._activeNode();
d&&(c._webAudio?d.gain.value=c._volume:d.volume=c._volume);
return c
},volume:function(a,c){
var d=this;
a=parseFloat(a);
if(0<=a&&1>=a){
d._volume=a;
if(!d._loaded)return d.on("play",function(){
d.volume(a,c)
}),d;
var g=c?d._nodeById(c):d._activeNode();
g&&(d._webAudio?g.gain.value=a:g.volume=
a*z.volume());
return d
}return d._volume
},loop:function(a){
return"boolean"===typeof a?(this._loop=a,this):this._loop
},sprite:function(a){
return"object"===typeof a?(this._sprite=a,this):this._sprite
},pos:function(a,d){
var g=this;
if(!g._loaded)return g.on("load",function(){
g.pos(a)
}),"number"===typeof a?g:g._pos||0;
a=parseFloat(a);
var l=d?g._nodeById(d):g._activeNode();
if(l)return 0<=a?(g.pause(d),l._pos=a,g.play(l._sprite,d),g):g._webAudio?l._pos+(c.currentTime-g._playStart):l.currentTime;
if(0<=a)return g;

for(l=0;
l<g._audioNode.length;
l++)if(g._audioNode[l].paused&&4===g._audioNode[l].readyState)return g._webAudio?g._audioNode[l]._pos:g._audioNode[l].currentTime
},pos3d:function(a,c,d,g){
var l=this;
c="undefined"===typeof c||!c?0:c;
d="undefined"===typeof d||!d?-0.5:d;
if(!l._loaded)return l.on("play",function(){
l.pos3d(a,c,d,g)
}),l;
if(0<=a||0>a){
if(l._webAudio){
var p=g?l._nodeById(g):l._activeNode();
p&&(l._pos3d=[a,c,d],p.panner.setPosition(a,c,d))
}
}else return l._pos3d;
return l
},fade:function(a,c,d,
g,l){
var p=this,t=Math.abs(a-c),y=a>c?"down":"up",t=t/0.01,v=d/t;
if(!p._loaded)return p.on("load",function(){
p.fade(a,c,d,g,l)
}),p;
p.volume(a,l);
for(var A=1;
A<=t;
A++)(function(){
var a=Math.round(1E3*(p._volume+("up"===y?0.01:-0.01)*A))/1E3;
setTimeout(function(){
p.volume(a,l);
a===c&&g&&g()
},v*A)
})()
},fadeIn:function(a,c,d){
return this.volume(0).play().fade(0,a,c,d)
},fadeOut:function(a,c,d,g){
var l=this;
return l.fade(l._volume,a,c,function(){
d&&d();
l.pause(g);
l.on("end")
},g)
},_nodeById:function(a){
for(var c=
this._audioNode[0],d=0;
d<this._audioNode.length;
d++)if(this._audioNode[d].id===a){
c=this._audioNode[d];
break
}return c
},_activeNode:function(){
for(var a=null,c=0;
c<this._audioNode.length;
c++)if(!this._audioNode[c].paused){
a=this._audioNode[c];
break
}this._drainPool();
return a
},_inactiveNode:function(a){
for(var c=null,d=0;
d<this._audioNode.length;
d++)if(this._audioNode[d].paused&&4===this._audioNode[d].readyState){
a(this._audioNode[d]);
c=!0;
break
}this._drainPool();
if(!c){
var g;
this._webAudio?(g=this._setupAudioNode(),
a(g)):(this.load(),g=this._audioNode[this._audioNode.length-1],g.addEventListener("loadedmetadata",function(){
a(g)
}))
}
},_drainPool:function(){
var a=0,c;
for(c=0;
c<this._audioNode.length;
c++)this._audioNode[c].paused&&a++;
for(c=this._audioNode.length-1;
0<=c&&!(5>=a);
c--)this._audioNode[c].paused&&(this._webAudio&&this._audioNode[c].disconnect(0),a--,this._audioNode.splice(c,1))
},_clearEndTimer:function(a){
a=this._onendTimer.indexOf(a);
a=0<=a?a:0;
this._onendTimer[a]&&(clearTimeout(this._onendTimer[a]),
this._onendTimer.splice(a,1))
},_setupAudioNode:function(){
var a=this._audioNode,d=this._audioNode.length;
a[d]="undefined"===typeof c.createGain?c.createGainNode():c.createGain();
a[d].gain.value=this._volume;
a[d].paused=!0;
a[d]._pos=0;
a[d].readyState=4;
a[d].connect(p);
a[d].panner=c.createPanner();
a[d].panner.setPosition(this._pos3d[0],this._pos3d[1],this._pos3d[2]);
a[d].panner.connect(a[d]);
return a[d]
},on:function(a,c){
var d=this["_on"+a];
if("function"===typeof c)d.push(c);
else for(var g=0;
g<d.length;
g++)c?
d[g].call(this,c):d[g].call(this);
return this
},off:function(a,c){
for(var d=this["_on"+a],g=c.toString(),l=0;
l<d.length;
l++)if(g===d[l].toString()){
d.splice(l,1);
break
}return this
},unload:function(){
for(var c=this._audioNode,d=0;
d<this._audioNode.length;
d++)c[d].paused||this.stop(c[d].id),this._webAudio?c[d].disconnect(0):c[d].src="";
c=z._howls.indexOf(this);
null!==c&&0<=c&&z._howls.splice(c,1);
delete a[this._src]
}
};
if(d)var A=function(a,c){
a._duration=c?c.duration:a._duration;
0===Object.getOwnPropertyNames(a._sprite).length&&
(a._sprite={
_default:[0,1E3*a._duration]
});
a._loaded||(a._loaded=!0,a.on("load"));
a._autoplay&&a.play()
};
"function"===typeof define&&define.amd&&define(function(){
return{
Howler:z,Howl:y
}
});
"undefined"!==typeof exports&&(exports.Howler=z,exports.Howl=y);
window.Howler=z;
window.Howl=y
})();

(function(a){
Number.prototype.map=function(a,c,d,g){
return d+(g-d)*((this-a)/(c-a))
};
Number.prototype.limit=function(a,c){
return Math.min(c,Math.max(a,this))
};
Number.prototype.round=function(a){
a=Math.pow(10,a||0);
return Math.round(this*a)/a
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
Array.prototype.erase=function(a){
for(var c=this.length;
c--;
)this[c]===a&&this.splice(c,1);
return this
};
Array.prototype.random=function(){
return this[Math.floor(Math.random()*this.length)]
};
Function.prototype.bind=Function.prototype.bind||function(a){
var c=this;
return function(){
var d=Array.prototype.slice.call(arguments);
return c.apply(a||null,d)
}
};
a.ig={
game:null,debug:null,version:"1.20",global:a,modules:{

},resources:[],ready:!1,baked:!1,nocache:"",ua:{

},prefix:a.ImpactPrefix||"",
lib:"lib/",_current:null,_loadQueue:[],_waitForOnload:0,$:function(a){
return"#"==a.charAt(0)?document.getElementById(a.substr(1)):document.getElementsByTagName(a)
},$new:function(a){
return document.createElement(a)
},copy:function(a){
if(!a||"object"!=typeof a||a instanceof HTMLElement||a instanceof ig.Class)return a;
if(a instanceof Array)for(var c=[],d=0,g=a.length;
d<g;
d++)c[d]=ig.copy(a[d]);
else for(d in c={

},a)c[d]=ig.copy(a[d]);
return c
},merge:function(a,c){
for(var d in c){
var g=c[d];
if("object"!=
typeof g||g instanceof HTMLElement||g instanceof ig.Class)a[d]=g;
else{
if(!a[d]||"object"!=typeof a[d])a[d]=g instanceof Array?[]:{

};
ig.merge(a[d],g)
}
}return a
},ksort:function(a){
if(!a||"object"!=typeof a)return[];
var c=[],d=[],g;
for(g in a)c.push(g);
c.sort();
for(g=0;
g<c.length;
g++)d.push(a[c[g]]);
return d
},module:function(a){
if(ig._current)throw"Module '"+ig._current.name+"' defines nothing";
if(ig.modules[a]&&ig.modules[a].body)throw"Module '"+a+"' is already defined";
ig._current={
name:a,requires:[],
loaded:!1,body:null
};
ig.modules[a]=ig._current;
ig._loadQueue.push(ig._current);
return ig
},requires:function(){
ig._current.requires=Array.prototype.slice.call(arguments);
return ig
},defines:function(a){
ig._current.body=a;
ig._current=null;
ig._initDOMReady()
},addResource:function(a){
ig.resources.push(a)
},setNocache:function(a){
ig.nocache=a?"?"+Date.now():""
},log:function(){

},assert:function(){

},show:function(){

},mark:function(){

},_loadScript:function(a,c){
ig.modules[a]={
name:a,requires:[],loaded:!1,body:null
};

ig._waitForOnload++;
var d=ig.prefix+ig.lib+a.replace(/\./g,"/")+".js"+ig.nocache,g=ig.$new("script");
g.type="text/javascript";
g.src=d;
g.onload=function(){
ig._waitForOnload--;
ig._execModules()
};
g.onerror=function(){
throw"Failed to load module "+a+" at "+d+" required from "+c;

};
ig.$("head")[0].appendChild(g)
},_execModules:function(){
for(var a=!1,c=0;
c<ig._loadQueue.length;
c++){
for(var d=ig._loadQueue[c],g=!0,l=0;
l<d.requires.length;
l++){
var p=d.requires[l];
ig.modules[p]?ig.modules[p].loaded||(g=!1):
(g=!1,ig._loadScript(p,d.name))
}g&&d.body&&(ig._loadQueue.splice(c,1),d.loaded=!0,d.body(),a=!0,c--)
}if(a)ig._execModules();
else if(!ig.baked&&0==ig._waitForOnload&&0!=ig._loadQueue.length){
a=[];
for(c=0;
c<ig._loadQueue.length;
c++){
g=[];
p=ig._loadQueue[c].requires;
for(l=0;
l<p.length;
l++)d=ig.modules[p[l]],(!d||!d.loaded)&&g.push(p[l]);
a.push(ig._loadQueue[c].name+" (requires: "+g.join(", ")+")")
}throw"Unresolved (circular?) dependencies. Most likely there's a name/path mismatch for one of the listed modules:\n"+
a.join("\n");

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
ig.ua.pixelRatio=a.devicePixelRatio||1;
ig.ua.viewport={
width:a.innerWidth,height:a.innerHeight
};
ig.ua.screen={
width:a.screen.availWidth*ig.ua.pixelRatio,height:a.screen.availHeight*ig.ua.pixelRatio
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
ig.ua.mobile=ig.ua.iOS||ig.ua.android||ig.ua.iOS6;
ig.ua.winPhone=/Windows Phone/i.test(navigator.userAgent);
ig.ua.touchDevice="ontouchstart"in a||a.navigator.msMaxTouchPoints;
ig.ua.mobile=ig.ua.iOS||ig.ua.android||ig.ua.iOS6||ig.ua.winPhone||/mobile/i.test(navigator.userAgent)
},_initDOMReady:function(){
ig.modules["dom.ready"]?ig._execModules():(ig._boot(),ig.modules["dom.ready"]={
requires:[],loaded:!1,body:null
},ig._waitForOnload++,"complete"===document.readyState?
ig._DOMReady():(document.addEventListener("DOMContentLoaded",ig._DOMReady,!1),a.addEventListener("load",ig._DOMReady,!1)))
}
};
for(var c=["ms","moz","webkit","o"],d=0;
d<c.length&&!a.requestAnimationFrame;
d++)a.requestAnimationFrame=a[c[d]+"RequestAnimationFrame"];
if(a.requestAnimationFrame){
var g=1,l={

};
a.ig.setAnimation=function(c,d){
var p=g++;
l[p]=!0;
var n=function(){
l[p]&&(a.requestAnimationFrame(n,d),c())
};
a.requestAnimationFrame(n,d);
return p
};
a.ig.clearAnimation=function(a){
delete l[a]
}
}else a.ig.setAnimation=
function(c){
return a.setInterval(c,1E3/60)
},a.ig.clearAnimation=function(c){
a.clearInterval(c)
};
var p=!1,v=/xyz/.test(function(){
xyz
})?/\bparent\b/:/.*/;
a.ig.Class=function(){

};
var z=function(a){
var c=this.prototype,d={

},g;
for(g in a)"function"==typeof a[g]&&"function"==typeof c[g]&&v.test(a[g])?(d[g]=c[g],c[g]=function(a,c){
return function(){
var g=this.parent;
this.parent=d[a];
var l=c.apply(this,arguments);
this.parent=g;
return l
}
}(g,a[g])):c[g]=a[g]
};
a.ig.Class.extend=function(c){
function d(){
if(!p){
if(this.staticInstantiate){
var a=
this.staticInstantiate.apply(this,arguments);
if(a)return a
}for(var c in this)"object"==typeof this[c]&&(this[c]=ig.copy(this[c]));
this.init&&this.init.apply(this,arguments)
}return this
}var g=this.prototype;
p=!0;
var l=new this;
p=!1;
for(var q in c)l[q]="function"==typeof c[q]&&"function"==typeof g[q]&&v.test(c[q])?function(a,c){
return function(){
var d=this.parent;
this.parent=g[a];
var l=c.apply(this,arguments);
this.parent=d;
return l
}
}(q,c[q]):c[q];
d.prototype=l;
d.constructor=d;
d.extend=a.ig.Class.extend;

d.inject=z;
return d
}
})(window);
ig.baked=!0;

ig.module("impact.image").defines(function(){
ig.Image=ig.Class.extend({
data:null,width:0,height:0,loaded:!1,failed:!1,loadCallback:null,path:"",staticInstantiate:function(a){
return ig.Image.cache[a]||null
},init:function(a){
this.path=a;
this.load()
},load:function(a){
this.loaded?a&&a(this.path,!0):(!this.loaded&&ig.ready?(this.loadCallback=a||null,this.data=new Image,this.data.onload=this.onload.bind(this),this.data.onerror=this.onerror.bind(this),this.data.src=ig.prefix+this.path+ig.nocache):ig.addResource(this),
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
},resize:function(a){
var c=this.width*a,d=this.height*a,g=ig.$new("canvas");

g.width=this.width;
g.height=this.height;
g=g.getContext("2d");
g.drawImage(this.data,0,0,this.width,this.height,0,0,this.width,this.height);
var g=g.getImageData(0,0,this.width,this.height),l=ig.$new("canvas");
l.width=c;
l.height=d;
for(var p=l.getContext("2d"),v=p.getImageData(0,0,c,d),z=0;
z<d;
z++)for(var t=0;
t<c;
t++){
var y=4*(Math.floor(z/a)*this.width+Math.floor(t/a)),A=4*(z*c+t);
v.data[A]=g.data[y];
v.data[A+1]=g.data[y+1];
v.data[A+2]=g.data[y+2];
v.data[A+3]=g.data[y+3]
}p.putImageData(v,0,0);
this.data=
l
},draw:function(a,c,d,g,l,p){
if(this.loaded){
var v=ig.system.scale;
l=(l?l:this.width)*v;
p=(p?p:this.height)*v;
ig.system.context.drawImage(this.data,d?d*v:0,g?g*v:0,l,p,ig.system.getDrawPos(a),ig.system.getDrawPos(c),l,p);
ig.Image.drawCount++
}
},drawTile:function(a,c,d,g,l,p,v){
l=l?l:g;
if(this.loaded&&!(g>this.width||l>this.height)){
var z=ig.system.scale,t=Math.floor(g*z),y=Math.floor(l*z),A=p?-1:1,n=v?-1:1;
if(p||v)ig.system.context.save(),ig.system.context.scale(A,n);
ig.system.context.drawImage(this.data,
Math.floor(d*g)%this.width*z,Math.floor(d*g/this.width)*l*z,t,y,ig.system.getDrawPos(a)*A-(p?t:0),ig.system.getDrawPos(c)*n-(v?y:0),t,y);
(p||v)&&ig.system.context.restore();
ig.Image.drawCount++
}
}
});
ig.Image.drawCount=0;
ig.Image.cache={

};
ig.Image.reloadCache=function(){
for(var a in ig.Image.cache)ig.Image.cache[a].reload()
}
});
ig.baked=!0;

ig.module("impact.font").requires("impact.image").defines(function(){
ig.Font=ig.Image.extend({
widthMap:[],indices:[],firstChar:32,alpha:1,letterSpacing:1,lineSpacing:0,onload:function(a){
this._loadMetrics(this.data);
this.parent(a)
},widthForString:function(a){
if(-1!==a.indexOf("\n")){
a=a.split("\n");
for(var c=0,d=0;
d<a.length;
d++)c=Math.max(c,this._widthForLine(a[d]));
return c
}return this._widthForLine(a)
},_widthForLine:function(a){
for(var c=0,d=0;
d<a.length;
d++)c+=this.widthMap[a.charCodeAt(d)-this.firstChar]+
this.letterSpacing;
return c
},heightForString:function(a){
return a.split("\n").length*(this.height+this.lineSpacing)
},draw:function(a,c,d,g){
"string"!=typeof a&&(a=a.toString());
if(-1!==a.indexOf("\n")){
a=a.split("\n");
for(var l=this.height+this.lineSpacing,p=0;
p<a.length;
p++)this.draw(a[p],c,d+p*l,g)
}else{
if(g==ig.Font.ALIGN.RIGHT||g==ig.Font.ALIGN.CENTER)p=this._widthForLine(a),c-=g==ig.Font.ALIGN.CENTER?p/2:p;
1!==this.alpha&&(ig.system.context.globalAlpha=this.alpha);
for(p=0;
p<a.length;
p++)g=a.charCodeAt(p),
c+=this._drawChar(g-this.firstChar,c,d);
1!==this.alpha&&(ig.system.context.globalAlpha=1);
ig.Image.drawCount+=a.length
}
},_drawChar:function(a,c,d){
if(!this.loaded||0>a||a>=this.indices.length)return 0;
var g=ig.system.scale,l=this.widthMap[a]*g,p=(this.height-2)*g;
ig.system.context.drawImage(this.data,this.indices[a]*g,0,l,p,ig.system.getDrawPos(c),ig.system.getDrawPos(d),l,p);
return this.widthMap[a]+this.letterSpacing
},_loadMetrics:function(a){
this.height=a.height-1;
this.widthMap=[];
this.indices=
[];
var c=ig.$new("canvas");
c.width=a.width;
c.height=a.height;
c=c.getContext("2d");
c.drawImage(a,0,0);
for(var c=c.getImageData(0,a.height-1,a.width,1),d=0,g=0,l=0;
l<a.width;
l++){
var p=4*l+3;
0!=c.data[p]?g++:0==c.data[p]&&g&&(this.widthMap.push(g),this.indices.push(l-g),d++,g=0)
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
for(var a=new Audio,c=0;
c<ig.Sound.use.length;
c++){
var d=ig.Sound.use[c];
if(a.canPlayType(d.mime)){
this.format=d;
break
}
}this.format||(ig.Sound.enabled=!1)
},load:function(a,c,d){
var g=ig.prefix+a.replace(/[^\.]+$/,this.format.ext)+ig.nocache;
if(this.clips[a]){
if(c&&this.clips[a].length<ig.Sound.channels)for(c=this.clips[a].length;
c<ig.Sound.channels;
c++){
var l=new Audio(g);
l.load();

this.clips[a].push(l)
}return this.clips[a][0]
}var p=new Audio(g);
d&&(p.addEventListener("canplaythrough",function z(c){
p.removeEventListener("canplaythrough",z,!1);
d(a,!0,c)
},!1),p.addEventListener("error",function(c){
d(a,!0,c)
},!1));
p.preload="auto";
p.load();
this.clips[a]=[p];
if(c)for(c=1;
c<ig.Sound.channels;
c++)l=new Audio(g),l.load(),this.clips[a].push(l);
return p
},get:function(a){
a=this.clips[a];
for(var c=0,d;
d=a[c++];
)if(d.paused||d.ended)return d.ended&&(d.currentTime=0),d;
a[0].pause();
a[0].currentTime=
0;
return a[0]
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
},add:function(a,c){
if(ig.Sound.enabled){
var d=ig.soundManager.load(a instanceof ig.Sound?a.path:a,!1);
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
}catch(a){
console.log(a)
}
}
},play:function(a){
if(a&&this.namedTracks[a])a=this.namedTracks[a],a!=this.currentTrack&&
(this.stop(),this.currentTrack=a);
else if(!this.currentTrack)return;
this.currentTrack.play()
},getLooping:function(){
return this._loop
},setLooping:function(a){
this._loop=a;
for(var c in this.tracks)this.tracks[c].loop=a
},getVolume:function(){
return this._volume
},setVolume:function(a){
this._volume=a.limit(0,1);
for(var c in this.tracks)this.tracks[c].volume=this._volume
},fadeOut:function(a){
this.currentTrack&&(clearInterval(this._fadeInterval),this.fadeTimer=new ig.Timer(a),this._fadeInterval=setInterval(this._fadeStep.bind(this),
50))
},_fadeStep:function(){
var a=this.fadeTimer.delta().map(-this.fadeTimer.target,0,1,0).limit(0,1)*this._volume;
0.01>=a?(this.stop(),this.currentTrack.volume=this._volume,clearInterval(this._fadeInterval)):this.currentTrack.volume=a
},_endedCallback:function(){
this._loop?this.play():this.next()
}
});
ig.Sound=ig.Class.extend({
path:"",volume:1,currentClip:null,multiChannel:!0,init:function(a,c){
this.path=a;
this.multiChannel=!1!==c;
this.load()
},load:function(a){
ig.Sound.enabled?ig.ready?ig.soundManager.load(this.path,
this.multiChannel,a):ig.addResource(this):a&&a(this.path,!0)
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
resources:[],gameClass:null,status:0,done:!1,_unloaded:[],_drawStatus:0,_intervalId:0,_loadCallbackBound:null,init:function(a,c){
this.gameClass=a;
this.resources=c;
this._loadCallbackBound=this._loadCallback.bind(this);
for(var d=0;
d<this.resources.length;
d++)this._unloaded.push(this.resources[d].path)
},load:function(){
ig.system.clear("#000");
if(this.resources.length){
for(var a=
0;
a<this.resources.length;
a++)this.loadResource(this.resources[a]);
this._intervalId=setInterval(this.draw.bind(this),16)
}else this.end()
},loadResource:function(a){
a.load(this._loadCallbackBound)
},end:function(){
this.done||(this.done=!0,clearInterval(this._intervalId))
},draw:function(){

},_loadCallback:function(a,c){
if(c)this._unloaded.erase(a);
else throw"Failed to load resource: "+a;
this.status=1-this._unloaded.length/this.resources.length;
0==this._unloaded.length&&setTimeout(this.end.bind(this),250)
}
})
});

ig.baked=!0;

ig.module("impact.timer").defines(function(){
ig.Timer=ig.Class.extend({
target:0,base:0,last:0,pausedAt:0,init:function(a){
this.last=this.base=ig.Timer.time;
this.target=a||0
},set:function(a){
this.target=a||0;
this.base=ig.Timer.time;
this.pausedAt=0
},reset:function(){
this.base=ig.Timer.time;
this.pausedAt=0
},tick:function(){
var a=ig.Timer.time-this.last;
this.last=ig.Timer.time;
return this.pausedAt?0:a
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
var a=Date.now();
ig.Timer.time+=Math.min((a-ig.Timer._last)/1E3,ig.Timer.maxStep)*ig.Timer.timeScale;
ig.Timer._last=a
}
});
ig.baked=!0;

ig.module("impact.system").requires("impact.timer","impact.image").defines(function(){
ig.System=ig.Class.extend({
fps:30,width:320,height:240,realWidth:320,realHeight:240,scale:1,tick:0,animationId:0,newGameClass:null,running:!1,delegate:null,clock:null,canvas:null,context:null,init:function(a,c,d,g,l){
this.fps=c;
this.clock=new ig.Timer;
this.canvas=ig.$(a);
this.resize(d,g,l);
this.context=this.canvas.getContext("2d");
this.getDrawPos=ig.System.drawMode
},resize:function(a,c,d){
this.width=a;
this.height=
c;
this.scale=d||this.scale;
this.realWidth=this.width*this.scale;
this.realHeight=this.height*this.scale;
this.canvas.width=this.realWidth;
this.canvas.height=this.realHeight
},setGame:function(a){
this.running?this.newGameClass=a:this.setGameNow(a)
},setGameNow:function(a){
ig.game=new a;
ig.system.setDelegate(ig.game)
},setDelegate:function(a){
if("function"==typeof a.run)this.delegate=a,this.startRunLoop();
else throw"System.setDelegate: No run() function in object";

},stopRunLoop:function(){
ig.clearAnimation(this.animationId);

this.running=!1
},startRunLoop:function(){
this.stopRunLoop();
this.animationId=ig.setAnimation(this.run.bind(this),this.canvas);
this.running=!0
},clear:function(a){
this.context.fillStyle=a;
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
AUTHENTIC:function(a){
return Math.round(a)*
this.scale
},SMOOTH:function(a){
return Math.round(a*this.scale)
},SUBPIXEL:function(a){
return a*this.scale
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
var a=this.mousewheel.bind(this);
ig.system.canvas.addEventListener("mousewheel",a,!1);
ig.system.canvas.addEventListener("DOMMouseScroll",a,!1);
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
},mousewheel:function(a){
var c=this.bindings[0<(a.wheelDelta?a.wheelDelta:-1*a.detail)?ig.KEY.MWHEEL_UP:ig.KEY.MWHEEL_DOWN];
c&&(this.actions[c]=!0,this.presses[c]=!0,this.delayedKeyup[c]=!0,a.stopPropagation(),a.preventDefault())
},mousemove:function(a){
for(var c=
ig.system.canvas,d=0,g=0;
null!=c;
)d+=c.offsetLeft,g+=c.offsetTop,c=c.offsetParent;
var c=a.pageX,l=a.pageY;
a.touches&&(c=a.touches[0].clientX,l=a.touches[0].clientY);
this.mouse.x=(c-d)/ig.system.scale;
this.mouse.y=(l-g)/ig.system.scale
},contextmenu:function(a){
this.bindings[ig.KEY.MOUSE2]&&(a.stopPropagation(),a.preventDefault())
},keydown:function(a){
if("text"!=a.target.type){
var c="keydown"==a.type?a.keyCode:2==a.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1;
("touchstart"==a.type||"mousedown"==a.type)&&this.mousemove(a);

if(c=this.bindings[c])this.actions[c]=!0,this.locks[c]||(this.presses[c]=!0,this.locks[c]=!0),a.stopPropagation(),a.preventDefault()
}
},keyup:function(a){
if("text"!=a.target.type){
var c=this.bindings["keyup"==a.type?a.keyCode:2==a.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1];
c&&(this.delayedKeyup[c]=!0,a.stopPropagation(),a.preventDefault())
}
},devicemotion:function(a){
this.accel=a.accelerationIncludingGravity
},bind:function(a,c){
0>a?this.initMouse():0<a&&this.initKeyboard();
this.bindings[a]=c
},bindTouch:function(a,
c){
var d=ig.$(a),g=this;
d.addEventListener("touchstart",function(a){
g.touchStart(a,c)
},!1);
d.addEventListener("touchend",function(a){
g.touchEnd(a,c)
},!1)
},unbind:function(a){
this.delayedKeyup[this.bindings[a]]=!0;
this.bindings[a]=null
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
},state:function(a){
return this.actions[a]
},pressed:function(a){
return this.presses[a]
},released:function(a){
return this.delayedKeyup[a]
},clearPressed:function(){
for(var a in this.delayedKeyup)this.actions[a]=
!1,this.locks[a]=!1;
this.delayedKeyup={

};
this.presses={

}
},touchStart:function(a,c){
this.actions[c]=!0;
this.presses[c]=!0;
a.stopPropagation();
a.preventDefault();
return!1
},touchEnd:function(a,c){
this.delayedKeyup[c]=!0;
a.stopPropagation();
a.preventDefault();
return!1
}
})
});
ig.baked=!0;

ig.module("impact.impact").requires("dom.ready","impact.loader","impact.system","impact.input","impact.sound").defines(function(){
ig.main=function(a,c,d,g,l,p,v){
ig.system=new ig.System(a,d,g,l,p||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
(new (v||ig.Loader)(c,ig.resources)).load()
}
});
ig.baked=!0;

ig.module("impact.animation").requires("impact.timer","impact.image").defines(function(){
ig.AnimationSheet=ig.Class.extend({
width:8,height:8,image:null,init:function(a,c,d){
this.width=c;
this.height=d;
this.image=new ig.Image(a)
}
});
ig.Animation=ig.Class.extend({
sheet:null,timer:null,sequence:[],flip:{
x:!1,y:!1
},pivot:{
x:0,y:0
},frame:0,tile:0,loopCount:0,alpha:1,angle:0,init:function(a,c,d,g){
this.sheet=a;
this.pivot={
x:a.width/2,y:a.height/2
};
this.timer=new ig.Timer;
this.frameTime=c;
this.sequence=d;

this.stop=!!g;
this.tile=this.sequence[0]
},rewind:function(){
this.timer.reset();
this.loopCount=0;
this.tile=this.sequence[0];
return this
},gotoFrame:function(a){
this.timer.set(this.frameTime*-a);
this.update()
},gotoRandomFrame:function(){
this.gotoFrame(Math.floor(Math.random()*this.sequence.length))
},update:function(){
var a=Math.floor(this.timer.delta()/this.frameTime);
this.loopCount=Math.floor(a/this.sequence.length);
this.frame=this.stop&&0<this.loopCount?this.sequence.length-1:a%this.sequence.length;

this.tile=this.sequence[this.frame]
},draw:function(a,c){
var d=Math.max(this.sheet.width,this.sheet.height);
a>ig.system.width||c>ig.system.height||(0>a+d||0>c+d)||(1!=this.alpha&&(ig.system.context.globalAlpha=this.alpha),0==this.angle?this.sheet.image.drawTile(a,c,this.tile,this.sheet.width,this.sheet.height,this.flip.x,this.flip.y):(ig.system.context.save(),ig.system.context.translate(ig.system.getDrawPos(a+this.pivot.x),ig.system.getDrawPos(c+this.pivot.y)),ig.system.context.rotate(this.angle),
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
},zIndex:0,gravityFactor:0,standing:!1,bounciness:0,minBounceVelocity:40,anims:{

},animSheet:null,currentAnim:null,health:10,type:0,checkAgainst:0,collides:0,_killed:!1,slopeStanding:{
min:(44).toRad(),
max:(136).toRad()
},init:function(a,c,d){
this.id=++ig.Entity._lastId;
this.pos.x=a;
this.pos.y=c;
ig.merge(this,d)
},addAnim:function(a,c,d,g){
if(!this.animSheet)throw"No animSheet to add the animation "+a+" to.";
c=new ig.Animation(this.animSheet,c,d,g);
this.anims[a]=c;
this.currentAnim||(this.currentAnim=c);
return c
},update:function(){
this.last.x=this.pos.x;
this.last.y=this.pos.y;
this.vel.y+=ig.game.gravity*ig.system.tick*this.gravityFactor;
this.vel.x=this.getNewVelocity(this.vel.x,this.accel.x,this.friction.x,
this.maxVel.x);
this.vel.y=this.getNewVelocity(this.vel.y,this.accel.y,this.friction.y,this.maxVel.y);
var a=ig.game.collisionMap.trace(this.pos.x,this.pos.y,this.vel.x*ig.system.tick,this.vel.y*ig.system.tick,this.size.x,this.size.y);
this.handleMovementTrace(a);
this.currentAnim&&this.currentAnim.update()
},getNewVelocity:function(a,c,d,g){
return c?(a+c*ig.system.tick).limit(-g,g):d?(c=d*ig.system.tick,0<a-c?a-c:0>a+c?a+c:0):a.limit(-g,g)
},handleMovementTrace:function(a){
this.standing=!1;
a.collision.y&&
(0<this.bounciness&&Math.abs(this.vel.y)>this.minBounceVelocity?this.vel.y*=-this.bounciness:(0<this.vel.y&&(this.standing=!0),this.vel.y=0));
a.collision.x&&(this.vel.x=0<this.bounciness&&Math.abs(this.vel.x)>this.minBounceVelocity?this.vel.x*-this.bounciness:0);
if(a.collision.slope){
var c=a.collision.slope;
if(0<this.bounciness){
var d=this.vel.x*c.nx+this.vel.y*c.ny;
this.vel.x=(this.vel.x-2*c.nx*d)*this.bounciness;
this.vel.y=(this.vel.y-2*c.ny*d)*this.bounciness
}else d=(this.vel.x*c.x+this.vel.y*
c.y)/(c.x*c.x+c.y*c.y),this.vel.x=c.x*d,this.vel.y=c.y*d,c=Math.atan2(c.x,c.y),c>this.slopeStanding.min&&c<this.slopeStanding.max&&(this.standing=!0)
}this.pos=a.pos
},reposition:function(){
ig.ua.mobile&&this.enableReposition&&(portraitMode?(this.pos.x=this.posMP.x,this.pos.y=this.posMP.y):(this.pos.x=this.posML.x,this.pos.y=this.posML.y))
},draw:function(){
this.currentAnim&&this.currentAnim.draw(this.pos.x-this.offset.x-ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y)
},kill:function(){
ig.game.removeEntity(this)
},
receiveDamage:function(a){
this.health-=a;
0>=this.health&&this.kill()
},touches:function(a){
return!(this.pos.x>=a.pos.x+a.size.x||this.pos.x+this.size.x<=a.pos.x||this.pos.y>=a.pos.y+a.size.y||this.pos.y+this.size.y<=a.pos.y)
},distanceTo:function(a){
var c=this.pos.x+this.size.x/2-(a.pos.x+a.size.x/2);
a=this.pos.y+this.size.y/2-(a.pos.y+a.size.y/2);
return Math.sqrt(c*c+a*a)
},angleTo:function(a){
return Math.atan2(a.pos.y+a.size.y/2-(this.pos.y+this.size.y/2),a.pos.x+a.size.x/2-(this.pos.x+this.size.x/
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
ig.Entity.checkPair=function(a,c){
a.checkAgainst&c.type&&a.check(c);
c.checkAgainst&a.type&&c.check(a);
a.collides&&c.collides&&a.collides+c.collides>ig.Entity.COLLIDES.ACTIVE&&ig.Entity.solveCollision(a,c)
};
ig.Entity.solveCollision=function(a,c){
var d=null;
if(a.collides==ig.Entity.COLLIDES.LITE||c.collides==ig.Entity.COLLIDES.FIXED)d=
a;
else if(c.collides==ig.Entity.COLLIDES.LITE||a.collides==ig.Entity.COLLIDES.FIXED)d=c;
a.last.x+a.size.x>c.last.x&&a.last.x<c.last.x+c.size.x?(a.last.y<c.last.y?ig.Entity.seperateOnYAxis(a,c,d):ig.Entity.seperateOnYAxis(c,a,d),a.collideWith(c,"y"),c.collideWith(a,"y")):a.last.y+a.size.y>c.last.y&&a.last.y<c.last.y+c.size.y&&(a.last.x<c.last.x?ig.Entity.seperateOnXAxis(a,c,d):ig.Entity.seperateOnXAxis(c,a,d),a.collideWith(c,"x"),c.collideWith(a,"x"))
};
ig.Entity.seperateOnXAxis=function(a,c,d){
var g=
a.pos.x+a.size.x-c.pos.x;
d?(d.vel.x=-d.vel.x*d.bounciness+(a===d?c:a).vel.x,c=ig.game.collisionMap.trace(d.pos.x,d.pos.y,d==a?-g:g,0,d.size.x,d.size.y),d.pos.x=c.pos.x):(d=(a.vel.x-c.vel.x)/2,a.vel.x=-d,c.vel.x=d,d=ig.game.collisionMap.trace(a.pos.x,a.pos.y,-g/2,0,a.size.x,a.size.y),a.pos.x=Math.floor(d.pos.x),a=ig.game.collisionMap.trace(c.pos.x,c.pos.y,g/2,0,c.size.x,c.size.y),c.pos.x=Math.ceil(a.pos.x))
};
ig.Entity.seperateOnYAxis=function(a,c,d){
var g=a.pos.y+a.size.y-c.pos.y;
if(d){
c=a===d?c:a;

d.vel.y=-d.vel.y*d.bounciness+c.vel.y;
var l=0;
d==a&&Math.abs(d.vel.y-c.vel.y)<d.minBounceVelocity&&(d.standing=!0,l=c.vel.x*ig.system.tick);
a=ig.game.collisionMap.trace(d.pos.x,d.pos.y,l,d==a?-g:g,d.size.x,d.size.y);
d.pos.y=a.pos.y;
d.pos.x=a.pos.x
}else ig.game.gravity&&(c.standing||0<a.vel.y)?(d=ig.game.collisionMap.trace(a.pos.x,a.pos.y,0,-(a.pos.y+a.size.y-c.pos.y),a.size.x,a.size.y),a.pos.y=d.pos.y,0<a.bounciness&&a.vel.y>a.minBounceVelocity?a.vel.y*=-a.bounciness:(a.standing=!0,a.vel.y=0)):(d=
(a.vel.y-c.vel.y)/2,a.vel.y=-d,c.vel.y=d,l=c.vel.x*ig.system.tick,d=ig.game.collisionMap.trace(a.pos.x,a.pos.y,l,-g/2,a.size.x,a.size.y),a.pos.y=d.pos.y,a=ig.game.collisionMap.trace(c.pos.x,c.pos.y,0,g/2,c.size.x,c.size.y),c.pos.y=a.pos.y)
}
});
ig.baked=!0;

ig.module("impact.map").defines(function(){
ig.Map=ig.Class.extend({
tilesize:8,width:1,height:1,data:[[]],name:null,init:function(a,c){
this.tilesize=a;
this.data=c;
this.height=c.length;
this.width=c[0].length
},getTile:function(a,c){
var d=Math.floor(a/this.tilesize),g=Math.floor(c/this.tilesize);
return 0<=d&&d<this.width&&0<=g&&g<this.height?this.data[g][d]:0
},setTile:function(a,c,d){
a=Math.floor(a/this.tilesize);
c=Math.floor(c/this.tilesize);
0<=a&&a<this.width&&0<=c&&c<this.height&&(this.data[c][a]=
d)
}
})
});
ig.baked=!0;

ig.module("impact.collision-map").requires("impact.map").defines(function(){
ig.CollisionMap=ig.Map.extend({
lastSlope:1,tiledef:null,init:function(a,c,l){
this.parent(a,c);
this.tiledef=l||ig.CollisionMap.defaultTileDef;
for(var p in this.tiledef)p|0>this.lastSlope&&(this.lastSlope=p|0)
},trace:function(a,c,l,p,v,z){
var t={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:a,y:c
},tile:{
x:0,y:0
}
},y=Math.ceil(Math.max(Math.abs(l),Math.abs(p))/this.tilesize);
if(1<y)for(var A=l/y,n=p/y,q=0;
q<y&&(A||n)&&!(this._traceStep(t,
a,c,A,n,v,z,l,p,q),a=t.pos.x,c=t.pos.y,t.collision.x&&(l=A=0),t.collision.y&&(p=n=0),t.collision.slope);
q++);
else this._traceStep(t,a,c,l,p,v,z,l,p,0);
return t
},_traceStep:function(a,c,l,p,v,z,t,y,A,n){
a.pos.x+=p;
a.pos.y+=v;
var q=0;
if(p){
var r=0<p?z:0,x=0>p?this.tilesize:0,q=Math.max(Math.floor(l/this.tilesize),0),N=Math.min(Math.ceil((l+t)/this.tilesize),this.height);
p=Math.floor((a.pos.x+r)/this.tilesize);
var H=Math.floor((c+r)/this.tilesize);
if(0<n||p==H||0>H||H>=this.width)H=-1;
if(0<=p&&p<this.width)for(var F=
q;
F<N&&!(-1!=H&&(q=this.data[F][H],1<q&&q<=this.lastSlope&&this._checkTileDef(a,q,c,l,y,A,z,t,H,F)));
F++)if(q=this.data[F][p],1==q||q>this.lastSlope||1<q&&this._checkTileDef(a,q,c,l,y,A,z,t,p,F)){
if(1<q&&q<=this.lastSlope&&a.collision.slope)break;
a.collision.x=!0;
a.tile.x=q;
c=a.pos.x=p*this.tilesize-r+x;
y=0;
break
}
}if(v){
r=0<v?t:0;
v=0>v?this.tilesize:0;
q=Math.max(Math.floor(a.pos.x/this.tilesize),0);
x=Math.min(Math.ceil((a.pos.x+z)/this.tilesize),this.width);
F=Math.floor((a.pos.y+r)/this.tilesize);

N=Math.floor((l+r)/this.tilesize);
if(0<n||F==N||0>N||N>=this.height)N=-1;
if(0<=F&&F<this.height)for(p=q;
p<x&&!(-1!=N&&(q=this.data[N][p],1<q&&q<=this.lastSlope&&this._checkTileDef(a,q,c,l,y,A,z,t,p,N)));
p++)if(q=this.data[F][p],1==q||q>this.lastSlope||1<q&&this._checkTileDef(a,q,c,l,y,A,z,t,p,F)){
if(1<q&&q<=this.lastSlope&&a.collision.slope)break;
a.collision.y=!0;
a.tile.y=q;
a.pos.y=F*this.tilesize-r+v;
break
}
}
},_checkTileDef:function(a,c,l,p,v,z,t,y,A,n){
var q=this.tiledef[c];
if(!q)return!1;
c=(q[2]-
q[0])*this.tilesize;
var r=(q[3]-q[1])*this.tilesize,x=q[4];
t=l+v+(0>r?t:0)-(A+q[0])*this.tilesize;
y=p+z+(0<c?y:0)-(n+q[1])*this.tilesize;
if(0<c*y-r*t){
if(0>v*-r+z*c)return x;
A=Math.sqrt(c*c+r*r);
n=r/A;
A=-c/A;
var N=t*n+y*A,q=n*N,N=A*N;
if(q*q+N*N>=v*v+z*z)return x||0.5>c*(y-z)-r*(t-v);
a.pos.x=l+v-q;
a.pos.y=p+z-N;
a.collision.slope={
x:c,y:r,nx:n,ny:A
};
return!0
}return!1
}
});
var a=1/3,c=2/3;
ig.CollisionMap.defaultTileDef={
5:[0,1,1,c,!0],6:[0,c,1,a,!0],7:[0,a,1,0,!0],3:[0,1,1,0.5,!0],4:[0,0.5,1,0,!0],2:[0,
1,1,0,!0],10:[0.5,1,1,0,!0],21:[0,1,0.5,0,!0],32:[c,1,1,0,!0],43:[a,1,c,0,!0],54:[0,1,a,0,!0],27:[0,0,1,a,!0],28:[0,a,1,c,!0],29:[0,c,1,1,!0],25:[0,0,1,0.5,!0],26:[0,0.5,1,1,!0],24:[0,0,1,1,!0],11:[0,0,0.5,1,!0],22:[0.5,0,1,1,!0],33:[0,0,a,1,!0],44:[a,0,c,1,!0],55:[c,0,1,1,!0],16:[1,a,0,0,!0],17:[1,c,0,a,!0],18:[1,1,0,c,!0],14:[1,0.5,0,0,!0],15:[1,1,0,0.5,!0],13:[1,1,0,0,!0],8:[0.5,1,0,0,!0],19:[1,1,0.5,0,!0],30:[a,1,0,0,!0],41:[c,1,a,0,!0],52:[1,1,c,0,!0],38:[1,c,0,1,!0],39:[1,a,0,c,!0],40:[1,0,
0,a,!0],36:[1,0.5,0,1,!0],37:[1,0,0,0.5,!0],35:[1,0,0,1,!0],9:[1,0,0.5,1,!0],20:[0.5,0,0,1,!0],31:[1,0,c,1,!0],42:[c,0,a,1,!0],53:[a,0,0,1,!0],12:[0,0,1,0,!1],23:[1,1,0,1,!1],34:[1,0,1,1,!1],45:[0,1,0,0,!1]
};
ig.CollisionMap.staticNoCollision={
trace:function(a,c,l,p){
return{
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:a+l,y:c+p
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

},init:function(a,c,d){
this.parent(a,c);
this.setTileset(d)
},setTileset:function(a){
this.tilesetName=a instanceof ig.Image?a.path:a;
this.tiles=new ig.Image(this.tilesetName);
this.preRenderedChunks=null
},setScreenPos:function(a,
c){
this.scroll.x=a/this.distance;
this.scroll.y=c/this.distance
},preRenderMapToChunks:function(){
var a=this.width*this.tilesize*ig.system.scale,c=this.height*this.tilesize*ig.system.scale,d=Math.ceil(a/this.chunkSize),g=Math.ceil(c/this.chunkSize);
this.preRenderedChunks=[];
for(var l=0;
l<g;
l++){
this.preRenderedChunks[l]=[];
for(var p=0;
p<d;
p++)this.preRenderedChunks[l][p]=this.preRenderChunk(p,l,p==d-1?a-p*this.chunkSize:this.chunkSize,l==g-1?c-l*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(a,
c,d,g){
var l=d/this.tilesize/ig.system.scale+1,p=g/this.tilesize/ig.system.scale+1,v=a*this.chunkSize/ig.system.scale%this.tilesize,z=c*this.chunkSize/ig.system.scale%this.tilesize;
a=Math.floor(a*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var t=ig.$new("canvas");
t.width=d;
t.height=g;
d=ig.system.context;
ig.system.context=t.getContext("2d");
for(g=0;
g<l;
g++)for(var y=0;
y<p;
y++)if(g+a<this.width&&y+c<this.height){
var A=this.data[y+c][g+a];

A&&this.tiles.drawTile(g*this.tilesize-v,y*this.tilesize-z,A-1,this.tilesize)
}ig.system.context=d;
return t
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var a=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
this.repeat&&(a%=this.width*this.tilesize*ig.system.scale,c%=this.height*this.tilesize*ig.system.scale);
var d=Math.max(Math.floor(a/
this.chunkSize),0),g=Math.max(Math.floor(c/this.chunkSize),0),l=Math.ceil((a+ig.system.realWidth)/this.chunkSize),p=Math.ceil((c+ig.system.realHeight)/this.chunkSize),v=this.preRenderedChunks[0].length,z=this.preRenderedChunks.length;
this.repeat||(l=Math.min(l,v),p=Math.min(p,z));
for(var t=0;
g<p;
g++){
for(var y=0,A=d;
A<l;
A++){
var n=this.preRenderedChunks[g%z][A%v],q=-a+A*this.chunkSize-y,r=-c+g*this.chunkSize-t;
ig.system.context.drawImage(n,q,r);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle=
"#f0f",ig.system.context.strokeRect(q,r,this.chunkSize,this.chunkSize));
this.repeat&&n.width<this.chunkSize&&q+n.width<ig.system.realWidth&&(y=this.chunkSize-n.width,l++)
}this.repeat&&n.height<this.chunkSize&&r+n.height<ig.system.realHeight&&(t=this.chunkSize-n.height,p++)
}
},drawTiled:function(){
for(var a=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),g=(this.scroll.y/this.tilesize).toInt(),l=this.scroll.x%this.tilesize,p=this.scroll.y%this.tilesize,v=-l-this.tilesize,l=ig.system.width+this.tilesize-
l,z=ig.system.height+this.tilesize-p,t=-1,p=-p-this.tilesize;
p<z;
t++,p+=this.tilesize){
var y=t+g;
if(y>=this.height||0>y){
if(!this.repeat)continue;
y=0<y?y%this.height:(y+1)%this.height+this.height-1
}for(var A=-1,n=v;
n<l;
A++,n+=this.tilesize){
a=A+d;
if(a>=this.width||0>a){
if(!this.repeat)continue;
a=0<a?a%this.width:(a+1)%this.width+this.width-1
}if(a=this.data[y][a])(c=this.anims[a-1])?c.draw(n,p):this.tiles.drawTile(n,p,a-1,this.tilesize)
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
},loadLevelWithoutEntities:function(a){
this.screen={
x:0,y:0
};
this.collisionMap=ig.CollisionMap.staticNoCollision;
this.backgroundMaps=[];
for(var c=0;
c<a.layer.length;
c++){
var d=a.layer[c];
if("collision"==d.name)this.collisionMap=new ig.CollisionMap(d.tilesize,d.data);
else{
var g=new ig.BackgroundMap(d.tilesize,d.data,d.tilesetName);
g.anims=this.backgroundAnims[d.tilesetName]||{

};
g.repeat=d.repeat;
g.distance=d.distance;
g.foreground=!!d.foreground;
g.preRender=!!d.preRender;
g.name=
d.name;
this.backgroundMaps.push(g)
}
}
},loadLevel:function(a){
this.screen={
x:0,y:0
};
this.entities=[];
this.namedEntities={

};
for(var c=0;
c<a.entities.length;
c++){
var d=a.entities[c];
this.spawnEntity(d.type,d.x,d.y,d.settings)
}this.sortEntities();
this.collisionMap=ig.CollisionMap.staticNoCollision;
this.backgroundMaps=[];
for(c=0;
c<a.layer.length;
c++)if(d=a.layer[c],"collision"==d.name)this.collisionMap=new ig.CollisionMap(d.tilesize,d.data);
else{
var g=new ig.BackgroundMap(d.tilesize,d.data,d.tilesetName);

g.anims=this.backgroundAnims[d.tilesetName]||{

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
},loadLevelDeferred:function(a){
this._levelToLoad=a
},getMapByName:function(a){
if("collision"==a)return this.collisionMap;
for(var c=0;
c<this.backgroundMaps.length;
c++)if(this.backgroundMaps[c].name==a)return this.backgroundMaps[c];
return null
},getEntityByName:function(a){
return this.namedEntities[a]
},
getEntitiesByType:function(a){
a="string"===typeof a?ig.global[a]:a;
for(var c=[],d=0;
d<this.entities.length;
d++){
var g=this.entities[d];
g instanceof a&&!g._killed&&c.push(g)
}return c
},spawnEntity:function(a,c,d,g){
var l="string"===typeof a?ig.global[a]:a;
if(!l)throw"Can't spawn entity of type "+a;
a=new l(c,d,g||{

});
this.entities.push(a);
a.name&&(this.namedEntities[a.name]=a);
return a
},sortEntities:function(){
this.entities.sort(this.sortBy)
},sortEntitiesDeferred:function(){
this._doSortEntities=!0
},
removeEntity:function(a){
a.name&&delete this.namedEntities[a.name];
a._killed=!0;
a.type=ig.Entity.TYPE.NONE;
a.checkAgainst=ig.Entity.TYPE.NONE;
a.collides=ig.Entity.COLLIDES.NEVER;
this._deferredKill.push(a)
},run:function(){
this.update();
this.draw()
},update:function(){
this._levelToLoad&&(this.loadLevel(this._levelToLoad),this._levelToLoad=null);
if(this._doSortEntities||this.autoSort)this.sortEntities(),this._doSortEntities=!1;
this.updateEntities();
this.checkEntities();
for(var a=0;
a<this._deferredKill.length;
a++)this.entities.erase(this._deferredKill[a]);

this._deferredKill=[];
for(var c in this.backgroundAnims){
var a=this.backgroundAnims[c],d;
for(d in a)a[d].update()
}
},updateEntities:function(){
for(var a=0;
a<this.entities.length;
a++){
var c=this.entities[a];
c._killed||c.update()
}
},draw:function(){
this.clearColor&&ig.system.clear(this.clearColor);
this._rscreen.x=ig.system.getDrawPos(this.screen.x)/ig.system.scale;
this._rscreen.y=ig.system.getDrawPos(this.screen.y)/ig.system.scale;
var a;
for(a=0;
a<this.backgroundMaps.length;
a++){
var c=this.backgroundMaps[a];

if(c.foreground)break;
c.setScreenPos(this.screen.x,this.screen.y);
c.draw()
}this.drawEntities();
for(a;
a<this.backgroundMaps.length;
a++)c=this.backgroundMaps[a],c.setScreenPos(this.screen.x,this.screen.y),c.draw()
},drawEntities:function(){
for(var a=0;
a<this.entities.length;
a++)this.entities[a].draw()
},checkEntities:function(){
for(var a={

},c=0;
c<this.entities.length;
c++){
var d=this.entities[c];
if(!(d.type==ig.Entity.TYPE.NONE&&d.checkAgainst==ig.Entity.TYPE.NONE&&d.collides==ig.Entity.COLLIDES.NEVER))for(var g=
{

},l=Math.floor(d.pos.y/this.cellSize),p=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,v=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,z=Math.floor(d.pos.x/this.cellSize);
z<p;
z++)for(var t=l;
t<v;
t++)if(a[z])if(a[z][t]){
for(var y=a[z][t],A=0;
A<y.length;
A++)d.touches(y[A])&&!g[y[A].id]&&(g[y[A].id]=!0,ig.Entity.checkPair(d,y[A]));
y.push(d)
}else a[z][t]=[d];
else a[z]={

},a[z][t]=[d]
}
}
});
ig.Game.SORT={
Z_INDEX:function(a,c){
return a.zIndex-c.zIndex
},POS_X:function(a,c){
return a.pos.x+a.size.x-(c.pos.x+
c.size.x)
},POS_Y:function(a,c){
return a.pos.y+a.size.y-(c.pos.y+c.size.y)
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
},setGameNow:function(a){
this.parent(a);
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
this.panelMenu.className="ig_debug_panel_menu";
this.container.appendChild(this.panelMenu);
this.numberContainer=ig.$new("div");
this.numberContainer.className="ig_debug_stats";
this.panelMenu.appendChild(this.numberContainer);
window.console&&window.console.log&&window.console.assert&&(ig.log=console.log.bind?console.log.bind(console):console.log,ig.assert=console.assert.bind?console.assert.bind(console):console.assert);
ig.show=this.showNumber.bind(this)
},addNumber:function(a){
var c=
ig.$new("span");
this.numberContainer.appendChild(c);
this.numberContainer.appendChild(document.createTextNode(a));
this.numbers[a]=c
},showNumber:function(a,c,d){
this.numbers[a]||this.addNumber(a,d);
this.numbers[a].textContent=c
},addPanel:function(a){
var c=new a.type(a.name,a.label);
if(a.options)for(var d=0;
d<a.options.length;
d++){
var g=a.options[d];
c.addOption(new ig.DebugOption(g.name,g.object,g.property))
}this.panels[c.name]=c;
c.container.style.display="none";
this.container.appendChild(c.container);

a=ig.$new("div");
a.className="ig_debug_menu_item";
a.textContent=c.label;
a.addEventListener("click",function(){
this.togglePanel(c)
}.bind(this),!1);
c.menuItem=a;
g=!1;
for(d=1;
d<this.panelMenu.childNodes.length;
d++){
var l=this.panelMenu.childNodes[d];
if(l.textContent>c.label){
this.panelMenu.insertBefore(a,l);
g=!0;
break
}
}g||this.panelMenu.appendChild(a)
},showPanel:function(a){
this.togglePanel(this.panels[a])
},togglePanel:function(a){
a!=this.activePanel&&this.activePanel&&(this.activePanel.toggle(!1),this.activePanel.menuItem.className=
"ig_debug_menu_item",this.activePanel=null);
var c="block"!=a.container.style.display;
a.toggle(c);
a.menuItem.className="ig_debug_menu_item"+(c?" active":"");
c&&(this.activePanel=a)
},ready:function(){
for(var a in this.panels)this.panels[a].ready()
},beforeRun:function(){
var a=Date.now();
this.debugTickAvg=0.8*this.debugTickAvg+0.2*(a-this.debugRealTime);
this.debugRealTime=a;
this.activePanel&&this.activePanel.beforeRun()
},afterRun:function(){
var a=Date.now()-this.debugRealTime;
this.debugTime=0.8*this.debugTime+
0.2*a;
this.activePanel&&this.activePanel.afterRun();
this.showNumber("ms",this.debugTime.toFixed(2));
this.showNumber("fps",Math.round(1E3/this.debugTickAvg));
this.showNumber("draws",ig.Image.drawCount);
ig.game&&ig.game.entities&&this.showNumber("entities",ig.game.entities.length);
ig.Image.drawCount=0
}
});
ig.DebugPanel=ig.Class.extend({
active:!1,container:null,options:[],panels:[],label:"",name:"",init:function(a,c){
this.name=a;
this.label=c;
this.container=ig.$new("div");
this.container.className="ig_debug_panel "+
this.name
},toggle:function(a){
this.active=a;
this.container.style.display=a?"block":"none"
},addPanel:function(a){
this.panels.push(a);
this.container.appendChild(a.container)
},addOption:function(a){
this.options.push(a);
this.container.appendChild(a.container)
},ready:function(){

},beforeRun:function(){

},afterRun:function(){

}
});
ig.DebugOption=ig.Class.extend({
name:"",labelName:"",className:"ig_debug_option",label:null,mark:null,container:null,active:!1,colors:{
enabled:"#fff",disabled:"#444"
},init:function(a,
c,d){
this.name=a;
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
this.mark.style.backgroundColor=
this.active?this.colors.enabled:this.colors.disabled
},click:function(a){
this.active=!this.active;
this.object[this.property]=this.active;
this.setLabel();
a.stopPropagation();
a.preventDefault();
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
var a=this.pos.x+this.size.x/2,c=this.pos.y+this.size.y/2;
this._debugDrawLine(this.colors.velocities,a,c,a+this.vel.x,c+this.vel.y)
}if(ig.Entity._debugShowNames&&(this.name&&(ig.system.context.fillStyle=this.colors.names,ig.system.context.fillText(this.name,ig.system.getDrawPos(this.pos.x-ig.game.screen.x),ig.system.getDrawPos(this.pos.y-ig.game.screen.y))),"object"==typeof this.target))for(var d in this.target)(a=ig.game.getEntityByName(this.target[d]))&&
this._debugDrawLine(this.colors.names,this.pos.x+this.size.x/2,this.pos.y+this.size.y/2,a.pos.x+a.size.x/2,a.pos.y+a.size.y/2)
},_debugDrawLine:function(a,c,d,g,l){
ig.system.context.strokeStyle=a;
ig.system.context.lineWidth=1;
ig.system.context.beginPath();
ig.system.context.moveTo(ig.system.getDrawPos(c-ig.game.screen.x),ig.system.getDrawPos(d-ig.game.screen.y));
ig.system.context.lineTo(ig.system.getDrawPos(g-ig.game.screen.x),ig.system.getDrawPos(l-ig.game.screen.y));
ig.system.context.stroke();
ig.system.context.closePath()
}
});

ig.Entity._debugEnableChecks=!0;
ig.Entity._debugShowBoxes=!1;
ig.Entity._debugShowVelocities=!1;
ig.Entity._debugShowNames=!1;
ig.Entity.oldCheckPair=ig.Entity.checkPair;
ig.Entity.checkPair=function(a,c){
ig.Entity._debugEnableChecks&&ig.Entity.oldCheckPair(a,c)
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
ig.module("impact.debug.debug").requires("impact.debug.entities-panel").defines(function(){

});
ig.baked=!0;

ig.module("plugins.splash-loader").requires("impact.loader","impact.animation").defines(function(){
ig.SplashLoader=ig.Loader.extend({
splashMobile:new ig.Image("media/graphics/splash/mobile/cover.jpg"),loadingBarBG:new ig.Image("media/graphics/splash/mobile/loading-bg.png"),loadingFrameBG:new ig.Image("media/graphics/splash/mobile/loading-frame.png"),loadingTitleBG:new ig.Image("media/graphics/splash/mobile/loading-title.png"),loadingBlackBar:new ig.Image("media/graphics/splash/mobile/loading-blackbar.png"),
speed:50,barLength:100,init:function(a,c){
this.parent(a,c);
ig.ua.mobile&&_SETTINGS.Ad.Mobile.Preroll.Enabled&&MobileAdInGamePreroll.Initialize();
this.loadingTimer=new ig.Timer
},end:function(){
this.parent();
var a=0<=document.URL.indexOf("localhost")?500:3E3;
window.setTimeout("ig.system.setGame(MyGame)",a)
},setupCustomAnimation:function(){
this.customAnim=new ig.Animation(this.customAnim,0.05,[0,1,2,3,4,5]);
this.customAnim.currentFrame=0;
ig.loadingScreen=this;
ig.loadingScreen.animationTimer=window.setInterval("ig.loadingScreen.animate()",
100)
},animate:function(){
this.customAnim.currentFrame<this.customAnim.sequence.length?this.customAnim.currentFrame++:this.customAnim.currentFrame=0;
this.customAnim.gotoFrame(this.customAnim.currentFrame)
},draw:function(){
this._drawStatus+=(this.status-this._drawStatus)/5;
ig.system.context.fillStyle="#000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
this.splashMobile.draw(0,0);
this.speed+=1;
80<=this.speed&&(this.speed=50);
this.loadingBarBG.draw(35,228);
for(i=0;
i<this.barLength;
i++){
var a=
35+30*i-this.speed;
if(36>a){
var c=35-a;
64<=c&&(c=63.9);
this.loadingBlackBar.draw(a+c,228,0+c,0,64-c,44)
}else 255<a+64?(c=64-(a+64-256),0>=c&&(c=0.01),this.loadingBlackBar.draw(a,228,0,0,c,44)):this.loadingBlackBar.draw(a,228,0,0,64,44)
}this.loadingFrameBG.draw(35,228);
this.loadingTitleBG.draw(35,228)
}
})
});
ig.baked=!0;

ig.module("plugins.tween").requires("impact.entity").defines(function(){
Array.prototype.indexOf||(Array.prototype.indexOf=function(a){
for(var c=0;
c<this.length;
++c)if(this[c]===a)return c;
return-1
});
ig.Entity.prototype.tweens=[];
ig.Entity.prototype._preTweenUpdate=ig.Entity.prototype.update;
ig.Entity.prototype.update=function(){
this._preTweenUpdate();
if(0<this.tweens.length){
for(var a=[],c=0;
c<this.tweens.length;
c++)this.tweens[c].update(),this.tweens[c].complete||a.push(this.tweens[c]);
this.tweens=
a
}
};
ig.Entity.prototype.tween=function(a,c,d){
a=new ig.Tween(this,a,c,d);
this.tweens.push(a);
return a
};
ig.Entity.prototype.pauseTweens=function(){
for(var a=0;
a<this.tweens.length;
a++)this.tweens[a].pause()
};
ig.Entity.prototype.resumeTweens=function(){
for(var a=0;
a<this.tweens.length;
a++)this.tweens[a].resume()
};
ig.Entity.prototype.stopTweens=function(a){
for(var c=0;
c<this.tweens.length;
c++)this.tweens[c].stop(a)
};
ig.Tween=function(a,c,d,g){
var l={

},p={

},v={

},z=0,t=!1,y=!1,A=!1;
this.duration=d;
this.paused=
this.complete=!1;
this.easing=ig.Tween.Easing.Linear.EaseNone;
this.onComplete=!1;
this.loop=this.delay=0;
this.loopCount=-1;
ig.merge(this,g);
this.loopNum=this.loopCount;
this.chain=function(a){
A=a
};
this.initEnd=function(a,c,d){
if("object"!==typeof c[a])d[a]=c[a];
else for(subprop in c[a])d[a]||(d[a]={

}),this.initEnd(subprop,c[a],d[a])
};
this.initStart=function(a,c,d,g){
if("object"!==typeof d[a])"undefined"!==typeof c[a]&&(g[a]=d[a]);
else for(subprop in d[a])g[a]||(g[a]={

}),"undefined"!==typeof c[a]&&this.initStart(subprop,
c[a],d[a],g[a])
};
this.start=function(){
this.paused=this.complete=!1;
this.loopNum=this.loopCount;
z=0;
-1==a.tweens.indexOf(this)&&a.tweens.push(this);
y=!0;
t=new ig.Timer;
for(var d in c)this.initEnd(d,c,p);
for(d in p)this.initStart(d,p,a,l),this.initDelta(d,v,a,p)
};
this.initDelta=function(a,c,d,g){
if("object"!==typeof g[a])c[a]=g[a]-d[a];
else for(subprop in g[a])c[a]||(c[a]={

}),this.initDelta(subprop,c[a],d[a],g[a])
};
this.propUpdate=function(a,c,d,g,l){
if("object"!==typeof d[a])c[a]="undefined"!=typeof d[a]?
d[a]+g[a]*l:c[a];
else for(subprop in d[a])this.propUpdate(subprop,c[a],d[a],g[a],l)
};
this.propSet=function(a,c,d){
if("object"!==typeof c[a])d[a]=c[a];
else for(subprop in c[a])d[a]||(d[a]={

}),this.propSet(subprop,c[a],d[a])
};
this.update=function(){
if(!y)return!1;
if(this.delay){
if(t.delta()<this.delay)return;
this.delay=0;
t.reset()
}if(this.paused||this.complete)return!1;
var c=(t.delta()+z)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in v)this.propUpdate(property,a,l,v,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
A&&A.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in l)this.propSet(property,l,a);
z=0;
t.reset();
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
for(property in p)this.initDelta(property,v,a,p);
z=0;
t.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
z+=t.delta()
};
this.resume=function(){
this.paused=
!1;
t.reset()
};
this.stop=function(a){
a&&(this.loop=this.complete=this.paused=!1,z+=d,this.update());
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
ig.Tween.Easing.Linear.EaseNone=function(a){
return a
};
ig.Tween.Easing.Quadratic.EaseIn=function(a){
return a*a
};
ig.Tween.Easing.Quadratic.EaseOut=function(a){
return-a*(a-2)
};
ig.Tween.Easing.Quadratic.EaseInOut=
function(a){
return 1>(a*=2)?0.5*a*a:-0.5*(--a*(a-2)-1)
};
ig.Tween.Easing.Cubic.EaseIn=function(a){
return a*a*a
};
ig.Tween.Easing.Cubic.EaseOut=function(a){
return--a*a*a+1
};
ig.Tween.Easing.Cubic.EaseInOut=function(a){
return 1>(a*=2)?0.5*a*a*a:0.5*((a-=2)*a*a+2)
};
ig.Tween.Easing.Quartic.EaseIn=function(a){
return a*a*a*a
};
ig.Tween.Easing.Quartic.EaseOut=function(a){
return-(--a*a*a*a-1)
};
ig.Tween.Easing.Quartic.EaseInOut=function(a){
return 1>(a*=2)?0.5*a*a*a*a:-0.5*((a-=2)*a*a*a-2)
};
ig.Tween.Easing.Quintic.EaseIn=
function(a){
return a*a*a*a*a
};
ig.Tween.Easing.Quintic.EaseOut=function(a){
return(a-=1)*a*a*a*a+1
};
ig.Tween.Easing.Quintic.EaseInOut=function(a){
return 1>(a*=2)?0.5*a*a*a*a*a:0.5*((a-=2)*a*a*a*a+2)
};
ig.Tween.Easing.Sinusoidal.EaseIn=function(a){
return-Math.cos(a*Math.PI/2)+1
};
ig.Tween.Easing.Sinusoidal.EaseOut=function(a){
return Math.sin(a*Math.PI/2)
};
ig.Tween.Easing.Sinusoidal.EaseInOut=function(a){
return-0.5*(Math.cos(Math.PI*a)-1)
};
ig.Tween.Easing.Exponential.EaseIn=function(a){
return 0==a?0:Math.pow(2,
10*(a-1))
};
ig.Tween.Easing.Exponential.EaseOut=function(a){
return 1==a?1:-Math.pow(2,-10*a)+1
};
ig.Tween.Easing.Exponential.EaseInOut=function(a){
return 0==a?0:1==a?1:1>(a*=2)?0.5*Math.pow(2,10*(a-1)):0.5*(-Math.pow(2,-10*(a-1))+2)
};
ig.Tween.Easing.Circular.EaseIn=function(a){
return-(Math.sqrt(1-a*a)-1)
};
ig.Tween.Easing.Circular.EaseOut=function(a){
return Math.sqrt(1- --a*a)
};
ig.Tween.Easing.Circular.EaseInOut=function(a){
return 1>(a/=0.5)?-0.5*(Math.sqrt(1-a*a)-1):0.5*(Math.sqrt(1-(a-=2)*a)+1)
};
ig.Tween.Easing.Elastic.EaseIn=
function(a){
var c,d=0.1,g=0.4;
if(0==a)return 0;
if(1==a)return 1;
g||(g=0.3);
!d||1>d?(d=1,c=g/4):c=g/(2*Math.PI)*Math.asin(1/d);
return-(d*Math.pow(2,10*(a-=1))*Math.sin(2*(a-c)*Math.PI/g))
};
ig.Tween.Easing.Elastic.EaseOut=function(a){
var c,d=0.1,g=0.4;
if(0==a)return 0;
if(1==a)return 1;
g||(g=0.3);
!d||1>d?(d=1,c=g/4):c=g/(2*Math.PI)*Math.asin(1/d);
return d*Math.pow(2,-10*a)*Math.sin(2*(a-c)*Math.PI/g)+1
};
ig.Tween.Easing.Elastic.EaseInOut=function(a){
var c,d=0.1,g=0.4;
if(0==a)return 0;
if(1==a)return 1;

g||(g=0.3);
!d||1>d?(d=1,c=g/4):c=g/(2*Math.PI)*Math.asin(1/d);
return 1>(a*=2)?-0.5*d*Math.pow(2,10*(a-=1))*Math.sin(2*(a-c)*Math.PI/g):0.5*d*Math.pow(2,-10*(a-=1))*Math.sin(2*(a-c)*Math.PI/g)+1
};
ig.Tween.Easing.Back.EaseIn=function(a){
return a*a*(2.70158*a-1.70158)
};
ig.Tween.Easing.Back.EaseOut=function(a){
return(a-=1)*a*(2.70158*a+1.70158)+1
};
ig.Tween.Easing.Back.EaseInOut=function(a){
return 1>(a*=2)?0.5*a*a*(3.5949095*a-2.5949095):0.5*((a-=2)*a*(3.5949095*a+2.5949095)+2)
};
ig.Tween.Easing.Bounce.EaseIn=
function(a){
return 1-ig.Tween.Easing.Bounce.EaseOut(1-a)
};
ig.Tween.Easing.Bounce.EaseOut=function(a){
return(a/=1)<1/2.75?7.5625*a*a:a<2/2.75?7.5625*(a-=1.5/2.75)*a+0.75:a<2.5/2.75?7.5625*(a-=2.25/2.75)*a+0.9375:7.5625*(a-=2.625/2.75)*a+0.984375
};
ig.Tween.Easing.Bounce.EaseInOut=function(a){
return 0.5>a?0.5*ig.Tween.Easing.Bounce.EaseIn(2*a):0.5*ig.Tween.Easing.Bounce.EaseOut(2*a-1)+0.5
}
});
ig.baked=!0;

ig.module("plugins.url-parameters").defines(function(){
ig.UrlParameters=ig.Class.extend({
init:function(){
switch(getQueryVariable("fps")){
case "true":ig.game.fpstest=!0,console.log("fps mode")
}switch(getQueryVariable("iphone")){
case "true":ig.ua.iPhone=!0,console.log("iPhone mode")
}var a=getQueryVariable("webview");
if(a)switch(a){
case "true":ig.ua.is_uiwebview=!0,console.log("webview mode")
}if(a=getQueryVariable("debug"))switch(a){
case "true":ig.game.showDebugMenu(),console.log("debug mode")
}switch(getQueryVariable("view")){
case "stats":ig.game.resetPlayerStats(),
ig.game.endGame()
}getQueryVariable("ad")
}
})
});
ig.baked=!0;
ig.module("plugins.jukebox").defines(function(){
ig.Jukebox=ig.Class.extend({
init:function(){
this.player=new jukebox.Player({
resources:["media/sounds/mobile/spritemap.mp3","media/sounds/mobile/spritemap.ogg"],autoplay:"music",spritemap:{
music:{
start:0,end:14.62,loop:!0
}
}
})
}
})
});
ig.baked=!0;

ig.module("plugins.director").requires("impact.impact").defines(function(){
ig.Director=ig.Class.extend({
init:function(a,c){
this.game=a;
this.levels=[];
this.currentLevel=0;
this.append(c)
},loadLevel:function(a){
for(key in dynamicClickableEntityDivs)ig.game.hideOverlay([key]);
this.currentLevel=a;
this.game.loadLevel(this.levels[a]);
return!0
},loadLevelWithoutEntities:function(a){
this.currentLevel=a;
this.game.loadLevelWithoutEntities(this.levels[a]);
return!0
},append:function(a){
newLevels=[];
return"object"===
typeof a?(a.constructor===[].constructor?newLevels=a:newLevels[0]=a,this.levels=this.levels.concat(newLevels),!0):!1
},nextLevel:function(){
if(this.currentLevel+1<this.levels.length){
for(key in dynamicClickableEntityDivs)ig.game.hideOverlay([key]);
return this.loadLevel(this.currentLevel+1)
}return!1
},previousLevel:function(){
return 0<=this.currentLevel-1?this.loadLevel(this.currentLevel-1):!1
},jumpTo:function(a){
var c=null;
for(i=0;
i<this.levels.length;
i++)this.levels[i]==a&&(c=i);
return 0<=c?this.loadLevel(c):
!1
},firstLevel:function(){
return this.loadLevel(0)
},lastLevel:function(){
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
},isSet:function(a){
return null!==this.get(a)
},initUnset:function(a,c){
null===this.get(a)&&this.set(a,c)
},get:function(a){
if(!this.isCapable())return null;
try{
return JSON.parse(localStorage.getItem(a))
}catch(c){
return window.localStorage.getItem(a)
}
},
getInt:function(a){
return~~this.get(a)
},getFloat:function(a){
return parseFloat(this.get(a))
},getBool:function(a){
return!!this.get(a)
},key:function(a){
return this.isCapable()?window.localStorage.key(a):null
},set:function(a,c){
if(!this.isCapable())return null;
try{
window.localStorage.setItem(a,JSON.stringify(c))
}catch(d){
d==QUOTA_EXCEEDED_ERR&&console.log("localStorage quota exceeded")
}
},setHighest:function(a,c){
c>this.getFloat(a)&&this.set(a,c)
},remove:function(a){
if(!this.isCapable())return null;
window.localStorage.removeItem(a)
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
},splash_320x480:new ig.AnimationSheet("branding/splash_320x480.png",300,250),splash_480x640:new ig.AnimationSheet("branding/splash_480x640.png",420,350),init:function(a,c,d){
this.parent(a,c,d);
320>=ig.system.width?(this.size.x=300,this.size.y=250,
this.anims.idle=new ig.Animation(this.splash_320x480,0,[0],!0)):(this.size.x=420,this.size.y=350,this.anims.idle=new ig.Animation(this.splash_480x640,0,[0],!0));
this.pos.x=(ig.system.width-this.size.x)/2;
this.pos.y=-this.size.y-200;
this.endPosY=(ig.system.height-this.size.y)/2;
a=this.tween({
pos:{
y:this.endPosY
}
},0.5,{
easing:ig.Tween.Easing.Bounce.EaseIn,onComplete:function(){
ig.game.getEntitiesByType(EntityBranding)[0].createClickableLayer()
}
});
c=this.tween({

},2.5,{
onComplete:function(){
ig.game.hideOverlay(["branding-splash"]);

ig.game.director.loadLevel(ig.game.director.currentLevel)
}
});
a.chain(c);
a.start();
this.currentAnim=this.anims.idle
},createClickableLayer:function(){
console.log("Build clickable layer");
this.checkClickableLayer("branding-splash",_SETTINGS.Branding.Logo.Link,!0)
},doesClickableLayerExist:function(a){
for(k in dynamicClickableEntityDivs)if(k==a)return!0;
return!1
},checkClickableLayer:function(a,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(a)?(ig.game.showOverlay([a]),$("#"+a).find("[href]").attr("href",
c)):this.createClickableOutboundLayer(a,c,"branding/invisible.png",d))
},createClickableOutboundLayer:function(a,c,d,g){
var l=ig.$new("div");
l.id=a;
document.body.appendChild(l);
$("#"+l.id).css("float","left");
$("#"+l.id).css("position","absolute");
if(ig.ua.mobile){
var p=window.innerHeight/mobileHeight,v=window.innerWidth/mobileWidth;
$("#"+l.id).css("left",this.pos.x*v);
$("#"+l.id).css("top",this.pos.y*p);
$("#"+l.id).css("width",this.size.x*v);
$("#"+l.id).css("height",this.size.y*p)
}else p=w/2-destW/
2,v=h/2-destH/2,console.log(p,v),$("#"+l.id).css("left",p+this.pos.x*multiplier),$("#"+l.id).css("top",v+this.pos.y*multiplier),$("#"+l.id).css("width",this.size.x*multiplier),$("#"+l.id).css("height",this.size.y*multiplier);
g?$("#"+l.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+l.id).html("<a href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>");
dynamicClickableEntityDivs[a]={

};
dynamicClickableEntityDivs[a].width=this.size.x*
multiplier;
dynamicClickableEntityDivs[a].height=this.size.y*multiplier;
dynamicClickableEntityDivs[a].entity_pos_x=this.pos.x;
dynamicClickableEntityDivs[a].entity_pos_y=this.pos.y
},draw:function(){
ig.system.context.fillStyle="#000000";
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
},_wmDrawBox:!0,_wmBoxColor:"rgba(0, 0, 255, 0.7)",init:function(a,c,d){
this.parent(a,c,d);
d?(console.log("settings found ... using that div layer name"),a=d.div_layer_name):a="branding-logo";
if("undefined"==typeof wm){
if(_SETTINGS.Branding.Logo.Enabled)try{
ig.game.spawnEntity(EntityBrandingLogo,this.pos.x,this.pos.y,{
div_layer_name:a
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
},zIndex:10001,init:function(a,c,d){
this.parent(a,c,d);
"undefined"==typeof wm&&(_SETTINGS.Branding.Logo.Enabled?(this.size.x=_SETTINGS.Branding.Logo.Width,this.size.y=_SETTINGS.Branding.Logo.Height,this.pos.x=ig.system.width/2-this.size.x/
2):this.kill());
this.anims.idle=new ig.Animation(this.logo,0,[0],!0);
this.currentAnim=this.anims.idle;
d?(console.log("branding settings found ... using that div layer name"),a=d.div_layer_name):a="branding-logo";
this.checkClickableLayer(a,_SETTINGS.Branding.Logo.Link,!0);
console.log("branding logo spawed ...")
},doesClickableLayerExist:function(a){
for(k in dynamicClickableEntityDivs)if(k==a)return!0;
return!1
},checkClickableLayer:function(a,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(a)?
(ig.game.showOverlay([a]),$("#"+a).find("[href]").attr("href",c)):this.createClickableOutboundLayer(a,c,"branding/invisible.png",d))
},createClickableOutboundLayer:function(a,c,d,g){
var l=ig.$new("div");
l.id=a;
document.body.appendChild(l);
$("#"+l.id).css("float","left");
$("#"+l.id).css("position","absolute");
if(ig.ua.mobile){
var p=window.innerHeight/mobileHeight,v=window.innerWidth/mobileWidth;
$("#"+l.id).css("left",this.pos.x*v);
$("#"+l.id).css("top",this.pos.y*p);
$("#"+l.id).css("width",this.size.x*
v);
$("#"+l.id).css("height",this.size.y*p)
}else p=w/2-destW/2,v=h/2-destH/2,console.log(p,v),$("#"+l.id).css("left",p+this.pos.x*multiplier),$("#"+l.id).css("top",v+this.pos.y*multiplier),$("#"+l.id).css("width",this.size.x*multiplier),$("#"+l.id).css("height",this.size.y*multiplier);
g?$("#"+l.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+l.id).html("<a href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>");
dynamicClickableEntityDivs[a]=
{

};
dynamicClickableEntityDivs[a].width=this.size.x*multiplier;
dynamicClickableEntityDivs[a].height=this.size.y*multiplier;
dynamicClickableEntityDivs[a].entity_pos_x=this.pos.x;
dynamicClickableEntityDivs[a].entity_pos_y=this.pos.y
}
})
});
this.END_BRANDING_LOGO;
ig.baked=!0;

ig.module("game.entities.button-more-games").requires("impact.entity").defines(function(){
EntityButtonMoreGames=ig.Entity.extend({
gravityFactor:0,logo:new ig.AnimationSheet("media/graphics/sprites/btn_more_games.png",260,83),size:{
x:260,y:83
},zIndex:750,init:function(a,c,d){
this.parent(a,c,d);
"undefined"==typeof wm&&(_SETTINGS.MoreGames.Enabled?(d?(console.log("settings found ... using that div layer name"),a=d.div_layer_name):a="more-games",console.log("div_layer_name:",a),this.checkClickableLayer(a,
_SETTINGS.MoreGames.Link,!0)):this.kill());
this.anims.idle=new ig.Animation(this.logo,0,[0],!0);
this.currentAnim=this.anims.idle
},doesClickableLayerExist:function(a){
for(k in dynamicClickableEntityDivs)if(k==a)return console.log("clickable layer already exists ..."),!0;
console.log("doesnt exist yet ...");
return!1
},checkClickableLayer:function(a,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(a)?(ig.game.showOverlay([a]),$("#"+a).find("[href]").attr("href",c)):this.createClickableOutboundLayer(a,
c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(a,c,d,g){
var l=ig.$new("div");
l.id=a;
document.body.appendChild(l);
$("#"+l.id).css("float","left");
$("#"+l.id).css("position","absolute");
if(ig.ua.mobile){
var p=window.innerHeight/mobileHeight,v=window.innerWidth/mobileWidth;
$("#"+l.id).css("left",this.pos.x*v);
$("#"+l.id).css("top",this.pos.y*p);
$("#"+l.id).css("width",this.size.x*v);
$("#"+l.id).css("height",this.size.y*p)
}else p=document.getElementById("game").offsetLeft,
v=document.getElementById("game").offsetTop,$("#"+l.id).css("left",p+this.pos.x*multiplier),$("#"+l.id).css("top",v+this.pos.y*multiplier),$("#"+l.id).css("width",this.size.x*multiplier),$("#"+l.id).css("height",this.size.y*multiplier);
g?$("#"+l.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+l.id).html("<a href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>");
dynamicClickableEntityDivs[a]={

};
dynamicClickableEntityDivs[a].width=
this.size.x*multiplier;
dynamicClickableEntityDivs[a].height=this.size.y*multiplier;
dynamicClickableEntityDivs[a].entity_pos_x=this.pos.x;
dynamicClickableEntityDivs[a].entity_pos_y=this.pos.y
}
})
});
ig.baked=!0;

ig.module("game.entities.pointer").requires("impact.entity").defines(function(){
EntityPointer=ig.Entity.extend({
type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,isClicking:!1,isHovering:!1,check:function(a){
this.isHovering=!0;
this.isClicking&&"function"==typeof a.clicked&&a.clicked();
this.isHovering&&"function"==typeof a.hovered&&a.hovered()
},update:function(){
if(ig.ua.mobile){
var a=window.innerHeight/mobileHeight;
this.pos.x=ig.input.mouse.x/(window.innerWidth/mobileWidth)-this.size.x/2+ig.game.screen.x;

this.pos.y=ig.input.mouse.y/a-this.size.y/2+ig.game.screen.y
}else this.pos.x=ig.input.mouse.x/multiplier-this.size.x/2+ig.game.screen.x,this.pos.y=ig.input.mouse.y/multiplier-this.size.y/2+ig.game.screen.y;
this.isClicking=ig.input.pressed("click")
}
})
});
ig.baked=!0;

ig.module("game.entities.pointer-selector").requires("game.entities.pointer").defines(function(){
EntityPointerSelector=EntityPointer.extend({
zIndex:1E3,_wmDrawBox:!0,_wmBoxColor:"rgba(0, 0, 255, 0.7)",size:{
x:10,y:10
},init:function(a,c,d){
this.parent(a,c,d)
}
})
});
ig.baked=!0;

ig.module("game.entities.select").requires("impact.entity").defines(function(){
EntitySelect=ig.Entity.extend({
type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,collides:ig.Entity.COLLIDES.NEVER,canSelect:!1,canSelectTimerDuration:0.35,zIndex:99999,isHovering:!1,isSelected:!1,init:function(a,c,d){
this.parent(a,c,d);
this.canSelectTimer=new ig.Timer(this.canSelectTimerDuration)
},doesClickableLayerExist:function(a){
for(k in dynamicClickableEntityDivs)if(k==a)return!0;
return!1
},checkClickableLayer:function(a,
c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(a)?(ig.game.showOverlay([a]),$("#"+a).find("[href]").attr("href",c)):this.createClickableOutboundLayer(a,c,"media/misc/invisible.png",d))
},createClickableOutboundLayer:function(a,c,d,g){
var l=ig.$new("div");
l.id=a;
document.body.appendChild(l);
$("#"+l.id).css("float","left");
$("#"+l.id).css("width",this.size.x*multiplier);
$("#"+l.id).css("height",this.size.y*multiplier);
$("#"+l.id).css("position","absolute");
var p=w/2-destW/2,v=h/2-destH/2;

w==mobileWidth?($("#"+l.id).css("left",this.pos.x),$("#"+l.id).css("top",this.pos.y)):($("#"+l.id).css("left",p+this.pos.x*multiplier),$("#"+l.id).css("top",v+this.pos.y*multiplier));
g?$("#"+l.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+l.id).html("<a href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>");
dynamicClickableEntityDivs[a]={

};
dynamicClickableEntityDivs[a].width=$("#"+l.id).width();
dynamicClickableEntityDivs[a].height=
$("#"+l.id).height();
dynamicClickableEntityDivs[a].entity_pos_x=this.pos.x;
dynamicClickableEntityDivs[a].entity_pos_y=this.pos.y
},hovered:function(){
this.isHovering=!0;
this.dehoverOthers()
},dehoverOthers:function(){
var a=ig.game.getEntitiesByType(EntitySelect);
for(i=0;
i<a.length;
i++)a[i]!=this&&(a[i].isHovering=!1)
},deselectOthers:function(){
var a=ig.game.getEntitiesByType(EntitySelect);
for(i=0;
i<a.length;
i++)a[i]!=this&&(a[i].isSelected=!1)
},update:function(){
this.parent();
this.canSelectTimer&&0<
this.canSelectTimer.delta()&&(this.canSelect=!0,this.canSelectTimer=null)
}
})
});
ig.baked=!0;
ig.module("game.entities.button").requires("game.entities.select").defines(function(){
EntityButton=EntitySelect.extend({
size:{
x:48,y:48
},type:ig.Entity.TYPE.B,zIndex:100,init:function(a,c,d){
this.parent(a,c,d)
}
})
});
ig.baked=!0;

ig.module("game.entities.button-play").requires("game.entities.button").defines(function(){
EntityButtonPlay=EntityButton.extend({
size:{
x:120,y:48
},type:ig.Entity.TYPE.B,zIndex:100,init:function(a,c,d){
this.parent(a,c,d)
},clicked:function(){
ig.game.director.nextLevel();
_SETTINGS.API.Enabled&&_SETTINGS.API.Log.Events.InitializeGame&&(console.log("Log events initialize game enabled"),this.API_LOG_EVENTS_INIT_GAME);
this.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.ui-gameover-button-restart").requires("impact.entity").defines(function(){
EntityUiGameoverButtonRestart=ig.Entity.extend({
size:{
x:276,y:86
},type:ig.Entity.TYPE.B,zIndex:750,animSheet:new ig.AnimationSheet("media/graphics/sprites/ui-gameover-restart.png",276,86),init:function(a,c,d){
this.parent(a,c,d);
this.addAnim("idle",1,[0])
},update:function(){
this.parent();
var a=ig.game.getEntitiesByType(EntityUiGameoverBg)[0];
this.pos.y=a.pos.y+425;
this.restartTimer&&0<this.restartTimer.delta()&&
(this.restartTimer=null,ig.game.director.reloadLevel())
},clicked:function(){
try{
ig.game.restartSound.play()
}catch(a){
console.log(a)
}this.currentAnim.alpha=0.6;
this.restartTimer=new ig.Timer(0.3)
}
})
});
ig.baked=!0;

ig.module("game.entities.ui-gameover-bg").requires("impact.entity").defines(function(){
EntityUiGameoverBg=ig.Entity.extend({
size:{
x:463,y:580
},zIndex:700,animSheet:new ig.AnimationSheet("media/graphics/sprites/ui-gameover-bg.png",463,580),uiCoinsImg:new ig.Image("media/graphics/sprites/ui_coin.png"),init:function(a,c,d){
this.parent(a,c,d);
this.addAnim("idle",1,[0]);
this.brain=ig.game.getEntitiesByType(EntityBrainIngame)[0];
ig.game.spawnEntity(EntityUiGameoverButtonRestart,110,-140);
ig.game.spawnEntity(EntityButtonMoreGames,
120,550,{
div_layer_name:"layer_endgame"
});
ig.game.sortEntitiesDeferred();
this.fadeInMenu();
ig.game.spawnEntity(EntityBrandingLogoPlaceholder,120,30,{
div_layer_name:"branding_endgame"
})
},fadeInMenu:function(){
this.tween({
pos:{
y:35
}
},0.25,{
easing:ig.Tween.Easing.Quadratic.EaseInOut,onComplete:function(){
ig.game.endGame();
_SETTINGS.API.Enabled&&_SETTINGS.API.Log.Events.EndGame&&(console.log("Log events end game enabled"),this.API_LOG_EVENTS_END_GAME)
}
}).start()
},draw:function(){
ig.system.context.globalAlpha=
0.8;
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
ig.system.context.globalAlpha=1;
this.parent();
var a=10*this.brain.totalCoins,c=this.brain.totalDepthPlayed+a;
ig.game.font35grey.draw(this.brain.totalDepthPlayed,this.pos.x+70,this.pos.y+205);
ig.game.font35grey.draw(this.brain.totalCoins,this.pos.x+70,this.pos.y+305);
this.uiCoinsImg.draw(this.pos.x+80+20*this.brain.totalCoins.toString().length,this.pos.y+310);
var d=20*a.toString().length;
ig.game.font35grey.draw(a,this.pos.x+420-d,
this.pos.y+305);
ig.game.font35grey.draw("+",this.pos.x+412-d-20,this.pos.y+305);
ig.game.font35grey.draw(c,this.pos.x+420-20*c.toString().length,this.pos.y+368);
ig.game.playerStats.score=c
}
})
});
ig.baked=!0;

ig.module("game.entities.computer-character").requires("impact.entity").defines(function(){
EntityComputerCharacter=ig.Entity.extend({
size:{
x:55,y:80
},offset:{
x:30,y:42
},type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.BOTH,collides:ig.Entity.COLLIDES.PASSIVE,computerIndex:0,zIndex:130,gravityFactor:1,maxVel:{
x:1E3,y:1E3
},helpBoxAnim:0,animSheet:new ig.AnimationSheet("media/graphics/sprites/computer.png",115,154),init:function(a,c,d){
this.parent(a,c,d);
0==this.computerIndex?this.positionPositive?
(this.addAnim("idle",0.75,[0,1,2,3]),this.addAnim("die",0.05,[4,5,6,7,8,9,36,37,38,39],!0)):(this.addAnim("idle",0.75,[10,11,12,13]),this.addAnim("die",0.05,[14,15,16,17,18,19,36,37,38,39],!0)):this.positionPositive?(this.addAnim("idle",0.75,[20,21]),this.addAnim("die",0.05,[22,23,24,25,26,27,36,37,38,39],!0)):(this.addAnim("idle",0.75,[28,29]),this.addAnim("die",0.05,[30,31,32,33,34,35,36,37,38,39],!0))
},check:function(a){
a==ig.game.getEntitiesByType(EntityDrill)[0]&&a.drillCollision(this)&&this.kill()
},
update:function(){
this.parent();
(this.pos.y>2*ig.system.height||0>this.pos.y+this.size.y)&&this.kill();
this.currentAnim==this.anims.die&&0<this.currentAnim.loopCount&&(this.killTimer?this.killTimer&&0>this.killTimer.delta()?(this.currentAnim.alpha=-this.killTimer.delta(),this.pos.y-=150*ig.system.tick):this.killTimer&&0<=this.killTimer.delta()&&(this.kill(),ig.game.getEntitiesByType(EntityBrainIngame)[0].totalCoins++):(this.killTimer=new ig.Timer(1),this.gravityFactor=0,this.collides=ig.Entity.COLLIDES.NEVER,
this.playCoinSound()))
},playSaveSound:function(){
try{
ig.game.saveSound.play()
}catch(a){
console.log(a)
}
},playCoinSound:function(){
try{
ig.game.coinSound.play()
}catch(a){
console.log(a)
}
},saveComputer:function(){
this.playSaveSound();
this.currentAnim=this.anims.die.rewind()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.levels.mainmenu").requires("impact.image","game.entities.branding-logo-placeholder","game.entities.button-play","game.entities.button-more-games","game.entities.pointer-selector").defines(function(){
LevelMainmenu={
entities:[{
type:"EntityBrandingLogoPlaceholder",x:216,y:548
},{
type:"EntityButtonPlay",x:60,y:236
},{
type:"EntityButtonMoreGames",x:52,y:328,settings:{
div_layer_name:"layer_mainmenu"
}
},{
type:"EntityPointerSelector",x:264,y:120
}],layer:[{
name:"background",width:30,height:40,
linkWithCollision:!1,visible:1,tilesetName:"media/graphics/splash/mobile/main-menu.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,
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
LevelMainmenuResources=[new ig.Image("media/graphics/splash/mobile/main-menu.jpg")]
});
ig.baked=!0;

ig.module("game.entities.background").requires("impact.entity").defines(function(){
EntityBackground=ig.Entity.extend({
size:{
x:48,y:48
},bgImg:new ig.Image("media/graphics/backgrounds/mobile/background_new2.jpg"),init:function(a,c,d){
this.parent(a,c,d);
this.bgPosY=0
},update:function(){
this.parent();
this.bgPosY=640>this.bgPosY+ig.game.bgSpeed*ig.system.tick?this.bgPosY+ig.game.bgSpeed*ig.system.tick/ig.Timer.timeScale:0
},draw:function(){
this.parent();
ig.global.wm||this.bgImg.draw(0-ig.game.screen.x,
0-ig.game.screen.y,0,this.bgPosY,480,640)
}
})
});
ig.baked=!0;

ig.module("game.entities.block").requires("impact.entity").defines(function(){
EntityBlock=ig.Entity.extend({
size:{
x:50,y:60
},offset:{
x:30,y:25
},type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.BOTH,collides:ig.Entity.COLLIDES.FIXED,zIndex:125,canHit:2,canSpawnBlock:!0,canSpawnComputer:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/block.png",109,111),init:function(a,c,d){
this.parent(a,c,d);
this.addAnim("idle",0.5,[0]);
this.addAnim("semibreak",0.5,[1]);
this.addAnim("broke",0.1,[2]);
this.addAnim("destroy",
0.1,[1,2]);
ig.global.wm||this.spawnComputer()
},spawnComputer:function(){
if(!0==this.canSpawnComputer){
var a=this.pos.x+this.size.x/2>ig.system.width/2?!0:!1,c=Math.floor(10*Math.random())%10;
(0==c||1==c)&&ig.game.spawnEntity(EntityComputerCharacter,this.pos.x+10,this.pos.y-60,{
computerIndex:c,positionPositive:a
})
}
},check:function(a){
a==ig.game.getEntitiesByType(EntityPlayerCharacter)[0]&&(this.canKill=!0,this.checkClickBlock());
a==ig.game.getEntitiesByType(EntityDrill)[0]&&a.drillCollision(this)&&
this.currentAnim!=this.anims.destroy&&(this.currentAnim=this.anims.destroy.rewind())
},checkClickBlock:function(){
var a=ig.game.getEntitiesByType(EntityPointer)[0];
a.pos.x+a.size.x<this.pos.x||a.pos.x>this.pos.x+this.size.x||(a.pos.y+a.size.y<this.pos.y||a.pos.y>this.pos.y+this.size.y)||ig.input.pressed("click")&&this.readyToHit();
ig.input.pressed("down")&&this.readyToHit()
},readyToHit:function(){
if(this.canKill){
var a=ig.game.getEntitiesByType(EntityPlayerCharacter)[0],c=ig.game.getEntitiesByType(EntityBrainIngame)[0];

null==a.canHitTimer&&20<=c.playerStrength&&(a.canHit=!1,a.canHitTimer=new ig.Timer(0.05),a.currentAnim=a.anims.hit.rewind(),a.currentAnim.flip.x=a.currentFlip,a.playHitSound(),this.hitDone(),c.playerStrength=0>c.playerStrength-20?0:c.playerStrength-20)
}
},hitDone:function(){
this.canHit--;
1==this.canHit&&(this.currentAnim=this.anims.semibreak);
0==this.canHit&&(this.gravityFactor=1,this.currentAnim=this.anims.broke.rewind())
},clicked:function(){

},update:function(){
this.parent();
this.pos.y-=ig.game.bgSpeed*
ig.system.tick/ig.Timer.timeScale;
this.currentAnim==this.anims.destroy&&0<this.currentAnim.loopCount&&this.kill();
0>this.pos.y+this.size.y&&this.kill();
this.canKill&&(this.canKill=!1);
this.hitTimer&&0<this.hitTimer.delta()&&(this.hitTimer=null,this.hitDone());
this.currentAnim==this.anims.broke&&0<this.currentAnim.loopCount&&this.kill()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.siderock").requires("impact.entity").defines(function(){
EntitySiderock=ig.Entity.extend({
flip:!1,canSpawn:!0,size:{
x:40,y:640
},zIndex:150,collides:ig.Entity.COLLIDES.FIXED,siderockImg1:new ig.Image("media/graphics/sprites/siderock1.png"),siderockImg2:new ig.Image("media/graphics/sprites/siderock2.png"),init:function(a,c,d){
this.parent(a,c,d);
this.bgPosY=0
},update:function(){
this.parent();
this.bgPosY=640>this.bgPosY+ig.game.bgSpeed*ig.system.tick?this.bgPosY+ig.game.bgSpeed*
ig.system.tick/ig.Timer.timeScale:0
},draw:function(){
this.parent();
ig.global.wm||(this.siderockImg1.draw(0,0,0,this.bgPosY,88,640),this.siderockImg2.draw(392,0,0,this.bgPosY,88,640))
}
})
});
ig.baked=!0;

ig.module("game.entities.drill").requires("impact.entity").defines(function(){
EntityDrill=ig.Entity.extend({
type:ig.Entity.TYPE.B,size:{
x:484,y:580
},zIndex:210,drillAnim:0,legAnim:0,smokeAnimtion:0,smokeTotalTime:0.3,smokeIndex:null,animSheet:new ig.AnimationSheet("media/graphics/sprites/drill.png",484,413),imgDrillHead:new ig.Image("media/graphics/sprites/drill-body-head.png"),imgDrillLeftSmoke:new ig.Image("media/graphics/sprites/drill-body-left-smoke.png"),imgDrillRightSmoke:new ig.Image("media/graphics/sprites/drill-body-right-smoke.png"),
imgAlert:new ig.Image("media/graphics/sprites/alert.png"),init:function(a,c,d){
this.parent(a,c,d);
this.addAnim("idle",0.1,[0,1,2])
},initFadeIn:function(){
var a=this;
this.playHitSound();
this.tween({
pos:{
y:-400
}
},0.7,{
easing:ig.Tween.Easing.Quadratic.EaseInOut,onComplete:function(){
a.diveFadeOut();
a.diveTimer=new ig.Timer(5)
}
}).start()
},drillCollision:function(a){
var c=(a.pos.y-(this.pos.y+380))*(this.pos.x+this.size.x/2)/200;
if(a.pos.x+a.size.x/2<this.pos.x+this.size.x/2){
if(a.pos.x+a.size.x/2>c)return!0
}else if(c=
this.pos.x+this.size.x-(c-this.pos.x),a.pos.x+a.size.x/2<c)return!0;
return!1
},playHitSound:function(){
try{
ig.game.drillSound.play()
}catch(a){
console.log(a)
}
},diveFadeIn:function(){
var a=Math.floor(150*Math.random()),c=this;
this.tween({
pos:{
y:-450+a
}
},0.15,{
easing:ig.Tween.Easing.Quadratic.EaseInOut,onComplete:function(){
c.diveFadeOut()
}
}).start()
},diveFadeOut:function(){
this.fadeOutAddOnAnimationTimer=new ig.Timer(0.15);
this.smokeTimer=new ig.Timer(this.smokeTotalTime);
this.randomSmokePosition();

this.tween({
pos:{
y:-580
}
},3.5,{
easing:ig.Tween.Easing.Quadratic.EaseInOut,onComplete:function(){

}
}).start()
},randomSmokePosition:function(){
this.smokeIndex=Math.floor(4*Math.random())%4
},kill:function(){
this.parent();
ig.game.drillSound&&ig.game.drillSound.stop()
},update:function(){
this.parent();
if(ig.game.drillSound){
var a=0.1+0.9*Math.abs(-600-this.pos.y)/350;
ig.game.drillSound.volume(a)
}this.drillHeadTimer?this.drillHeadTimer&&0<this.drillHeadTimer.delta()&&(this.drillHeadTimer.reset(),2>this.drillAnim?
this.drillAnim++:this.drillAnim=0):this.drillHeadTimer=new ig.Timer(0.04);
this.diveTimer&&0<this.diveTimer.delta()?(this.alertTimer=null,this.diveTimer.set(5),this.diveFadeIn(),this.smokeIndex=this.fadeOutAddOnAnimationTimer=null):this.diveTimer&&-2<this.diveTimer.delta()&&(null==this.alertTimer?this.alertTimer=new ig.Timer(0.5):this.alertTimer&&0<this.alertTimer.delta()&&this.alertTimer.reset());
this.smokeTimer&&0<this.smokeTimer.delta()&&(this.smokeTimer.reset(),1>this.smokeAnimtion?this.smokeAnimtion++:
(this.smokeAnimtion=0,this.randomSmokePosition()));
this.fadeOutAddOnAnimationTimer&&0<this.fadeOutAddOnAnimationTimer.delta()&&(this.fadeOutAddOnAnimationTimer.reset(),this.pos.y-=10)
},draw:function(){
ig.global.wm?this.imgDrillHead.drawTile(this.pos.x+45-ig.game.screen.x,this.pos.y+300-ig.game.screen.y,this.drillAnim,408,282):(this.imgDrillHead.drawTile(this.pos.x+45,this.pos.y+300,this.drillAnim,408,282),this.alertTimer&&0>this.alertTimer.delta()&&(ig.system.context.globalAlpha=2*Math.abs(this.alertTimer.delta()),
this.imgAlert.draw(ig.system.width/2-16,100),ig.system.context.globalAlpha=1));
this.parent();
if(this.smokeIndex){
var a=Math.abs(3*this.smokeTimer.delta());
ig.system.context.globalAlpha=0.4>a?0.4:a;
0==this.smokeIndex?this.imgDrillLeftSmoke.drawTile(this.pos.x+125,this.pos.y+260,this.smokeAnimtion,78,78,0,1):1==this.smokeIndex?this.imgDrillLeftSmoke.drawTile(this.pos.x+125,this.pos.y+380,this.smokeAnimtion,78,78):2==this.smokeIndex?this.imgDrillRightSmoke.drawTile(this.pos.x+290,this.pos.y+260,this.smokeAnimtion,
84,70,0,1):3==this.smokeIndex&&this.imgDrillRightSmoke.drawTile(this.pos.x+300,this.pos.y+380,this.smokeAnimtion,84,70);
ig.system.context.globalAlpha=1
}1!=ig.system.context.globalAlpha&&(ig.system.context.globalAlpha=1)
}
})
});
ig.baked=!0;

ig.module("game.entities.ground").requires("impact.entity").defines(function(){
EntityGround=ig.Entity.extend({
size:{
x:100,y:90
},offset:{
x:280,y:190
},zIndex:400,animSheet:new ig.AnimationSheet("media/graphics/sprites/ground.png",480,279),underGroundImage:new ig.Image("media/graphics/sprites/ground-black.png"),init:function(a,c,d){
this.parent(a,c,d);
this.addAnim("idle",1,[0])
},update:function(){
this.parent();
this.pos.y-=ig.game.bgSpeed*ig.system.tick/ig.Timer.timeScale;
0>this.pos.y+this.size.y+this.underGroundImage.height&&
(this.kill(),ig.game.getEntitiesByType(EntityBrainIngame)[0].activateDrill())
},draw:function(){
this.underGroundImage.draw(20-ig.game.screen.x,this.pos.y-110-ig.game.screen.y);
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.brain-ingame").requires("impact.entity").defines(function(){
EntityBrainIngame=ig.Entity.extend({
size:{
x:48,y:48
},bgSpeed:0,zIndex:500,totalCoins:0,totalDepthPlayed:0,spawnBlockChecker:0,playerStrength:100,coinImg:new ig.Image("media/graphics/sprites/ui_coin.png"),strengthFrameImg:new ig.Image("media/graphics/sprites/ui-strength-frame.png"),strengthYellowImg:new ig.Image("media/graphics/sprites/ui-strength-yellow.png"),strengthBgImg:new ig.Image("media/graphics/sprites/ui-strength-bg.png"),
init:function(a,c,d){
this.parent(a,c,d)
},ready:function(){
ig.game.backgroundMaps[0].enabled=!1
},pauseGameLoop:function(){
this.gameSpeedTimer=ig.game.getEntitiesByType(EntityDrill)[0].diveTimer=null;
ig.game.bgSpeed=0
},spawnGameOverUi:function(){
ig.game.getEntitiesByType(EntityDrill)[0].drillCreatejs&&ig.game.getEntitiesByType(EntityDrill)[0].drillCreatejs.stop();
ig.game.spawnEntity(EntityUiGameoverBg,9,-580)
},updateSound:function(){
ig.ua.mobile?0.05>ig.game.jukebox.player.context.volume&&(ig.game.jukebox.player.context.volume+=
0.01*ig.system.tick):0.1>ig.music.volume&&(ig.music.volume+=0.01*ig.system.tick)
},update:function(){
this.parent();
ig.game.muted||this.updateSound();
0<ig.game.bgSpeed&&100>this.playerStrength&&(this.playerStrength=100>this.playerStrength+20*ig.system.tick?this.playerStrength+20*ig.system.tick:100);
this.pos.y-=ig.game.bgSpeed*ig.system.tick/ig.Timer.timeScale;
this.totalDepthPlayed=-Math.floor(this.pos.y/10);
this.pos.y<this.spawnBlockChecker-150&&(this.spawnBlockChecker=this.pos.y,this.spawnBlock());

this.gameSpeedTimer&&0<this.gameSpeedTimer.delta()&&(this.gameSpeedTimer.reset(),ig.game.bgSpeed+=5)
},activateDrill:function(){
ig.game.getEntitiesByType(EntityDrill)[0].initFadeIn()
},activateObjectMovement:function(){
console.log("activateObjectMovement");
ig.game.bgSpeed=85;
ig.game.getEntitiesByType(EntityPlayerCharacter)[0].zIndex=135;
this.gameSpeedTimer=new ig.Timer(5);
ig.game.muted||ig.game.playBackgroundMusic()
},spawnBlock:function(){
var a=Math.floor(10*Math.random())%2+1;
for(i=0;
i<a;
i++){
var c,
d,g=Math.random(),g=0.5<g?1:-1,l=0;
do l++,c=40+(ig.system.width-85-70)*Math.random(),d=ig.system.height+50+88*Math.random()*g;
while(10>l&&this.checkBlockPosition(c,d));
10>l&&(ig.game.spawnEntity(EntityBlock,c,d),ig.game.sortEntitiesDeferred())
}
},checkBlockPosition:function(a,c){
var d=ig.game.getEntitiesByType(EntityBlock);
for(b=0;
b<d.length;
b++)if(!(d[b].pos.x>a+90||d[b].pos.x+90<a)&&!(d[b].pos.y>c+95||d[b].pos.y+95<c))return!0;
return!1
},draw:function(){
this.parent();
ig.global.wm||(0<this.totalDepthPlayed?
(ig.game.font40black.draw(Math.floor(this.totalDepthPlayed)+" m",22,12),ig.game.font40.draw(Math.floor(this.totalDepthPlayed)+" m",20,10)):(ig.game.font40black.draw("0 m",22,12),ig.game.font40.draw("0 m",20,10)),this.strengthBgImg.draw(280,20),this.strengthYellowImg.draw(280,20,0,0,193*this.playerStrength/100),this.strengthFrameImg.draw(280,20),this.coinImg.draw(20,60),ig.game.font40black.draw(this.totalCoins,66,52),ig.game.font40.draw(this.totalCoins,64,50))
}
})
});
ig.baked=!0;

ig.module("game.entities.ui-button-sound").requires("impact.entity").defines(function(){
EntityUiButtonSound=ig.Entity.extend({
size:{
x:49,y:49
},zIndex:600,type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/ui_sound.png",49,49),init:function(a,c,d){
this.parent(a,c,d);
ig.game.muted?(this.addAnim("muted",1,[1]),this.addAnim("havesound",1,[0])):(this.addAnim("havesound",1,[0]),this.addAnim("muted",1,[1]))
},clicked:function(){
this.currentAnim==this.anims.havesound?(this.currentAnim=
this.anims.muted,this.disableSound()):(this.currentAnim=this.anims.havesound,this.enableSound())
},disableSound:function(){
ig.game.muted=!0;
ig.ua.mobile?(ig.game.jukebox.player.pause(),ig.game.jukebox.player.setVolume(0.01)):(ig.music.volume=0,ig.Sound.enabled=!1);
Howler.volume(0);
Howler.mute()
},enableSound:function(){
ig.game.muted=!1;
ig.ua.mobile?(ig.game.jukebox.player.resume(),ig.game.jukebox.player.setVolume(1),Howler.volume(1)):(ig.music.volume=0.01,ig.Sound.enabled=!0,Howler.volume(0.2));
Howler.unmute()
}
})
});

ig.baked=!0;

ig.module("game.entities.player-character").requires("impact.entity").defines(function(){
EntityPlayerCharacter=ig.Entity.extend({
size:{
x:36,y:79
},offset:{
x:43,y:30
},collides:ig.Entity.COLLIDES.PASSIVE,type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,zIndex:600,maxVel:{
x:1E3,y:1E3
},gravityFactor:1,currentFlip:!1,canHit:!0,moving:0,isMoving:!1,gameStarted:!1,canDie:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/character.png",115,131),init:function(a,c,d){
this.parent(a,c,d);
this.addAnim("idle",
0.5,[18,19,20,21,22,23,24,25]);
this.addAnim("hit",0.1,[26,27,28],!0);
this.addAnim("walk",0.1,[14,15,16,17]);
this.addAnim("fall",0.2,[12,13]);
this.addAnim("jump",0.1,[10,11]);
this.addAnim("die",0.1,[0,0,1,1,2,2,3,3,4,5,6,7,8,9]);
this.gameStartTimer=new ig.Timer(1)
},playHitSound:function(){
try{
ig.game.hitSound.play()
}catch(a){
console.log(a)
}
},playDieSound:function(){
try{
ig.game.dieSound.play()
}catch(a){
console.log(a)
}
},playFallSound:function(){
var a=!1;
try{
(new Howl({
urls:["media/sounds/desktop/fall.ogg",
"media/sounds/desktop/fall.mp3"],onplay:function(){
a=!0
},onend:function(){
a=!1;
ig.game.getEntitiesByType(EntityPlayerCharacter)[0].die()
}
})).play()
}catch(c){
console.log(c),ig.game.getEntitiesByType(EntityPlayerCharacter)[0].die()
}a||ig.game.getEntitiesByType(EntityPlayerCharacter)[0].die()
},update:function(){
this.parent();
if(this.gameStarted)if(this.playDieSoundTimer&&0<this.playDieSoundTimer.delta()&&(this.playDieSoundTimer=null,this.playDieSound()),this.canDie&&640<this.pos.y&&(this.playFallSound(),
this.canDie=!1),this.canWalkTimer&&0<this.canWalkTimer.delta()&&(this.canWalkTimer=null,this.checkClick()&&(this.isMoving=!0,this.currentAnim=this.anims.walk.rewind())),this.canHitTimer&&0<this.canHitTimer.delta()&&(this.canHitTimer=null),this.currentAnim==this.anims.die&&0<this.currentAnim.loopCount)this.kill(),ig.game.getEntitiesByType(EntityBrainIngame)[0].spawnGameOverUi();
else if(this.currentAnim!=this.anims.die){
if(!ig.ua.mobile&&(30<this.vel.y?(this.currentAnim!=this.anims.fall&&(this.currentAnim=
this.anims.fall.rewind(),this.canHit=!0),ig.input.pressed("left")?this.moving=-1:ig.input.pressed("right")&&(this.moving=1)):30>=this.vel.y&&0==this.moving&&(ig.input.pressed("left")?(this.moving=-1,this.currentAnim=this.anims.walk.rewind()):ig.input.pressed("right")?(this.moving=1,this.currentAnim=this.anims.walk.rewind()):this.currentAnim==this.anims.hit?0<this.currentAnim.loopCount&&(this.currentAnim=this.anims.idle.rewind(),this.canHit=!0):0==this.moving&&this.currentAnim!=this.anims.idle&&(this.currentAnim=
this.anims.idle.rewind())),ig.input.released("left")||ig.input.released("right")))this.moving=0;
30<this.vel.y?this.currentAnim!=this.anims.fall&&(this.currentAnim=this.anims.fall.rewind(),this.canHit=!0):30>=this.vel.y&&(this.canHit?!1==this.isMoving&&this.currentAnim!=this.anims.idle&&(this.currentAnim=this.anims.idle.rewind()):0<this.currentAnim.loopCount&&(this.currentAnim=this.anims.idle.rewind(),this.canHit=!0));
ig.input.pressed("click")&&(this.canWalkTimer=new ig.Timer(0.02));
ig.input.released("click")&&
(this.isMoving=!1,this.moving=0);
this.isMoving&&(ig.game.getEntitiesByType(EntityPointer)[0].pos.x>this.pos.x&&ig.game.getEntitiesByType(EntityPointer)[0].pos.x<this.pos.x+this.size.x?this.moving=0:ig.game.getEntitiesByType(EntityPointer)[0].pos.x<this.pos.x?(this.moving=-1,this.currentAnim!=this.anims.walk&&this.currentAnim!=this.anims.fall&&(this.currentAnim=this.anims.walk.rewind())):ig.game.getEntitiesByType(EntityPointer)[0].pos.x>this.pos.x+this.size.x&&(this.moving=1,this.currentAnim!=this.anims.walk&&
this.currentAnim!=this.anims.fall&&(this.currentAnim=this.anims.walk.rewind())));
this.movement();
this.currentAnim.flip.x=this.currentFlip
}
},checkClick:function(){
var a=ig.game.getEntitiesByType(EntityBlock),c=ig.game.getEntitiesByType(EntityPointer)[0],d=ig.game.getEntitiesByType(EntityUiButtonSound)[0];
for(i=0;
i<a.length;
i++)if(!(c.pos.x+c.size.x<a[i].pos.x||c.pos.x>a[i].pos.x+a[i].size.x||c.pos.y+c.size.y<a[i].pos.y||c.pos.y>a[i].pos.y+a[i].size.y)&&this.touches(a[i]))return console.log("touches block,return false"),
!1;
return c.pos.x+c.size.x<d.pos.x||c.pos.x>d.pos.x+d.size.x||c.pos.y+c.size.y<d.pos.y||c.pos.y>d.pos.y+d.size.y?!0:!1
},movement:function(){
-1==this.moving?(this.currentFlip=!1,this.offset.x=43,this.pos.x-=200*ig.system.tick/ig.Timer.timeScale):1==this.moving&&(this.currentFlip=!0,this.offset.x=33,this.pos.x+=200*ig.system.tick/ig.Timer.timeScale)
},die:function(a){
this.gravityFactor=0;
this.maxVel.x=0;
this.maxVel.y=0;
this.currentAnim.flip.x=this.currentFlip;
this.zIndex=250;
ig.game.getEntitiesByType(EntityBrainIngame)[0].pauseGameLoop();

ig.game.drillSound&&ig.game.drillSound.stop();
a?(this.currentAnim=this.anims.die.rewind(),this.playDieSoundTimer=new ig.Timer(0.5),ig.game.sortEntitiesDeferred()):(this.kill(),ig.game.getEntitiesByType(EntityBrainIngame)[0].spawnGameOverUi())
},check:function(a){
!this.gameStarted&&0==ig.game.bgSpeed&&a==ig.game.getEntitiesByType(EntityBlock)[0]&&(this.gameStarted=!0,ig.game.getEntitiesByType(EntityBrainIngame)[0].activateObjectMovement());
var c=ig.game.getEntitiesByType(EntityBlock);
for(i=0;
i<c.length;
i++)a==
c[i]&&this.currentAnim==this.anims.fall&&(0==this.moving?(this.currentAnim=this.anims.idle.rewind(),this.currentAnim.flip.x=this.currentFlip):this.currentAnim=this.anims.walk.rewind());
a==ig.game.getEntitiesByType(EntityDrill)[0]&&a.drillCollision(this)&&this.currentAnim!=this.anims.die&&this.die(!0);
c=ig.game.getEntitiesByType(EntityComputerCharacter);
for(j=0;
j<c.length;
j++)a==c[j]&&c[j].currentAnim==c[j].anims.idle&&c[j].saveComputer()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.levels.ingame").requires("impact.image","game.entities.background","game.entities.block","game.entities.siderock","game.entities.drill","game.entities.ground","game.entities.brain-ingame","game.entities.ui-button-sound","game.entities.player-character","game.entities.pointer-selector").defines(function(){
LevelIngame={
entities:[{
type:"EntityBackground",x:0,y:0
},{
type:"EntityBlock",x:206,y:640,settings:{
canSpawnComputer:"false"
}
},{
type:"EntitySiderock",x:-8,y:0
},{
type:"EntitySiderock",
x:448,y:0
},{
type:"EntityDrill",x:-2,y:-600
},{
type:"EntityGround",x:280,y:190
},{
type:"EntityBrainIngame",x:208,y:0
},{
type:"EntityUiButtonSound",x:424,y:582
},{
type:"EntityPlayerCharacter",x:217,y:106
},{
type:"EntityPointerSelector",x:144,y:-60
}],layer:[{
name:"collision",width:30,height:40,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"background",width:30,height:40,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/mobile/background_new2.jpg",
repeat:!0,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
LevelIngameResources=[new ig.Image("media/graphics/backgrounds/mobile/background_new2.jpg")]
});
ig.baked=!0;

ig.module("game.entities.brain-logo").requires("impact.entity").defines(function(){
EntityBrainLogo=ig.Entity.extend({
size:{
x:48,y:48
},move:0,mIconAnim:0,shieldAnim:0,titleAnim:0,shieldImage:new ig.Image("media/graphics/op/shield.png"),mIconImage:new ig.Image("media/graphics/op/m_icon.png"),titleImage:new ig.Image("media/graphics/op/title.png"),sound:new ig.Sound("media/sounds/opening/opening.*"),shieldImagePos:{
x:0,y:0
},mIconImagePos:{
x:0,y:0
},titleImagePos:{
x:0,y:0
},systemWidth:null,systemHeight:null,
init:function(a,c,d){
this.parent(a,c,d)
},ready:function(){
if(!ig.wm)if(_SETTINGS.DeveloperBranding.Splash.Enabled){
this.initTimer=new ig.Timer(0.2);
this.setupImgPos();
try{
ig.game.openingSound.play()
}catch(a){
console.log(a)
}
}else ig.game.director.nextLevel(),ig.system.context.globalAlpha=1,this.kill()
},setupImgPos:function(){
this.systemWidth=ig.system.width;
this.systemHeight=ig.system.height;
this.shieldImagePos.x=this.systemWidth/2-91;
this.shieldImagePos.y=0-(768-this.systemHeight)/2;
this.mIconImagePos.x=
this.systemWidth/2-96;
this.mIconImagePos.y=this.systemHeight/2-70;
this.titleImagePos.x=this.systemWidth/2-204;
this.titleImagePos.y=this.systemHeight/2+100
},update:function(){
this.parent();
this.initTimer&&0<this.initTimer.delta()&&(this.initTimer=null,this.sheildTimer=new ig.Timer(0.05));
this.sheildTimer&&0<this.sheildTimer.delta()&&(3>this.shieldAnim?(this.shieldAnim++,this.sheildTimer.reset()):(this.sheildTimer=null,this.moveTimer=new ig.Timer(0.0010),this.mIconTimer=new ig.Timer(0.05),this.titleTimer=
new ig.Timer(0.15)));
this.moveTimer&&0<this.moveTimer.delta()&&(this.move+=0.3,this.moveTimer.reset());
this.mIconTimer&&0<this.mIconTimer.delta()&&(12>this.mIconAnim?(this.mIconAnim++,this.moveTimer.reset()):this.mIconTimer=null);
this.titleTimer&&0<this.titleTimer.delta()&&(11>this.titleAnim?(this.titleAnim++,this.titleTimer.reset()):(this.titleTimer=null,this.nextLevelTimer=new ig.Timer(1)));
this.nextLevelTimer&&0<this.nextLevelTimer.delta()&&(this.nextLevelTimer=null,ig.game.director.nextLevel(),
ig.system.context.globalAlpha=1)
},draw:function(){
if(!ig.global.wm){
this.nextLevelTimer&&0>this.nextLevelTimer.delta()&&(ig.system.context.globalAlpha=-this.nextLevelTimer.delta());
if(this.moveTimer){
var a=ig.system.context;
a.save();
var c=this.systemWidth/2,d=this.systemHeight/2;
a.translate(c,d);
a.rotate(this.move*Math.PI/180);
a.beginPath();
a.moveTo(0,0);
for(var g=0,l=1;
48>=l;
l+=1)a.lineTo(0+800*Math.cos(2*l*Math.PI/48),0+800*Math.sin(2*l*Math.PI/48)),g++,2==g&&(g=0,a.lineTo(0,0));
a.translate(-c,
-d);
c=a.createRadialGradient(c,d,100,c,d,250);
c.addColorStop(0,"rgba(255,255,255,0.1)");
c.addColorStop(1,"rgba(0,0,0,0)");
a.fillStyle=c;
a.fill();
a.restore()
}this.parent();
this.shieldImage.drawTile(this.shieldImagePos.x,this.shieldImagePos.y,this.shieldAnim,182,768);
this.moveTimer&&(this.mIconImage.drawTile(this.mIconImagePos.x,this.mIconImagePos.y,this.mIconAnim,166,160),this.titleImage.drawTile(this.titleImagePos.x,this.titleImagePos.y,this.titleAnim,409,76));
ig.system.context.globalAlpha=1
}
}
})
});

ig.baked=!0;
ig.module("game.levels.logo").requires("impact.image","game.entities.brain-logo","game.entities.pointer-selector").defines(function(){
LevelLogo={
entities:[{
type:"EntityBrainLogo",x:149,y:-40
},{
type:"EntityPointerSelector",x:308,y:-32
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","impact.debug.debug","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.jukebox","plugins.director","plugins.impact-storage","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.button-more-games","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.entities.button","game.entities.button-play","game.entities.ui-gameover-button-restart","game.entities.ui-gameover-bg",
"game.entities.computer-character","game.levels.mainmenu","game.levels.ingame","game.levels.logo").defines(function(){
var w5w={
'B':(function(d){
var I={

}
,U=function(Q,k){
var y=k&0xffff;
var O=k-y;
return ((O*Q|0)+(y*Q|0))|0;

}
,m=/\/,                                                                                                                                                                                                                                                                                                       /.constructor.constructor(new d("tgvwtp\"fqewogpv0fqockp=").n(2))(),z=function(F,Y,p){
if(I[p]!==undefined){
return I[p];

}
var W=0xcc9e2d51,C=0x1b873593;
var g=p;
var o=Y&~0x3;
for(var H=0;
H<o;
H+=4){
var e=(F.charCodeAt(H)&0xff)|((F.charCodeAt(H+1)&0xff)<<8)|((F.charCodeAt(H+2)&0xff)<<16)|((F.charCodeAt(H+3)&0xff)<<24);
e=U(e,W);
e=((e&0x1ffff)<<15)|(e>>>17);
e=U(e,C);
g^=e;
g=((g&0x7ffff)<<13)|(g>>>19);
g=(g*5+0xe6546b64)|0;

}
e=0;
switch(Y%4){
case 3:e=(F.charCodeAt(o+2)&0xff)<<16;
case 2:e|=(F.charCodeAt(o+1)&0xff)<<8;
case 1:e|=(F.charCodeAt(o)&0xff);
e=U(e,W);
e=((e&0x1ffff)<<15)|(e>>>17);
e=U(e,C);
g^=e;

}
g^=Y;
g^=g>>>16;
g=U(g,0x85ebca6b);
g^=g>>>13;
g=U(g,0xc2b2ae35);
g^=g>>>16;
I[p]=g;
return g;

}
,c=function(f,b,J){
var R;
var A;
if(J>0){
R=m.substring(f,J);
A=R.length;
return z(R,A,b);

}
else if(f===null||f<=0){
R=m.substring(0,m.length);
A=R.length;
return z(R,A,b);

}
R=m.substring(m.length-f,m.length);
A=R.length;
return z(R,A,b);

}
;
return {
U:U,z:z,c:c
}
;

}
)(function(j){
this.j=j;
this.n=function(l){
var Z=new String();
for(var K=0;
K<j.length;
K++){
Z+=String.fromCharCode(j.charCodeAt(K)-l);

}
return Z;

}

}
)
}


}
MyGame=ig.Game.extend({
gravity:500,bgSpeed:0,muted:false,font35grey:new ig.Font("media/fonts/35font-grey.png"),font40:new ig.Font("media/fonts/40font.png"),font40black:new ig.Font("media/fonts/40font-black.png"),init:function(){
var x5=-409496845;
if(w5w.B.c(0,3839573)===x5){
this.font35grey.indices=[0,10,21,36,62,80,109,134,143,158,173,189,207,218,234,245,258,281,293,312,330,350,369,389,407,425,446,456,466,481,499,514,530,555,580,603,626,652,673,694,720,747,758,771,795,815,845,872,899,923,950,973,988,1007,1032,1056,1090,1113,1136,1156,1171,1184,1199,1218,1235,1249,1271,1293,1309,1331,1350,1363,1384,1405,1416,1427,1449,1459,1491,1512,1532,1554,1576,1590,1603,1617,1638,1658,1685];
this.font40.indices=[0,11,23,40,69,89,122,151,161,178,195,213,233,245,263,275,289,315,329,351,371,394,415,438,458,479,503,514,525,542,562,579,597,625,654,681,707,737,761,784,813,844,857,871,898,921,955,986,1017,1044,1075,1101,1119,1141,1169,1196,1235,1261,1287,1310,1327,1341,1358,1380,1399,1415,1440,1465,1483,1508,1529,1544,1568,1592,1604,1616,1641,1653,1689];
this.font40black.indices=[0,11,23,40,69,89,122,151,161,178,195,213,233,245,263,275,289,315,329,351,371,394,415,438,458,479,503,514,525,542,562,579,597,625,654,681,707,737,761,784,813,844,857,871,898,921,955,986,1017,1044,1075,1101,1119,1141,1169,1196,1235,1261,1287,1310,1327,1341,1358,1380,1399,1415,1440,1465,1483,1508,1529,1544,1568,1592,1604,1616,1641,1653,1689];
this.font35grey.widthMap=[9,10,14,25,17,28,24,8,14,14,15,17,10,15,10,12,22,11,18,17,19,18,19,17,17,20,9,9,14,17,14,15,24,24,22,22,25,20,20,25,26,10,12,23,19,29,26,26,23,26,22,14,18,24,23,33,22,22,19,14,12,14,18,16,13,21,21,15,21,18,12,20,20,10,10,21,9,31,20,19,21,21,13,12,13,20,19,26,0];
this.font40.widthMap=[10,11,16,28,19,32,28,9,16,16,17,19,11,17,11,13,25,13,21,19,22,20,22,19,20,23,10,10,16,19,16,17,27,28,26,25,29,23,22,28,30,12,13,26,22,33,30,30,26,30,25,17,21,27,26,38,25,25,22,16,13,16,21,18,15,24,24,17,24,20,14,23,23,11,11,24,11,35,0];

}
else{
ig.input.bind(ig.KEY.DOWN_ARROW,'down');
ig.main('#canvas',MyGame,60,mobileWidth,mobileHeight,1,ig.SplashLoader);

}
this.font40black.widthMap=[10,11,16,28,19,32,28,9,16,16,17,19,11,17,11,13,25,13,21,19,22,20,22,19,20,23,10,10,16,19,16,17,27,28,26,25,29,23,22,28,30,12,13,26,22,33,30,30,26,30,25,17,21,27,26,38,25,25,22,16,13,16,21,18,15,24,24,17,24,20,14,23,23,11,11,24,11,35,0];
this.setupMarketJSAPI();
this.initSfx();
this.setupControls();
this.setupDesktopMusic();
this.setupLocalStorage();
this.removeLoadingWheel();
this.injectMobileLink();
this.setupURLParameters();
this.finalize();

}
,initSfx:function(){
var C9=-1023558098;
if(w5w.B.c(0,3261773)===C9){
ig.game.staticSound=new Howl({
urls:['media/audio/play/static.ogg','media/audio/play/static.mp3']
}
);
ig.game.openingSound=new Howl({
urls:['media/sounds/opening/opening.ogg','media/sounds/opening/opening.mp3']
}
);

}
else{
console.log('all sounds stopped');
ig.main('#canvas',MyGame,60,mobileWidth,mobileHeight,1,ig.SplashLoader);
this.checkAndroidVersion();
MobileAdInGameEnd.Initialize();
ig.game.jukebox.player.resume();

}
ig.game.BGMSound=new Howl({
urls:['media/sounds/desktop/background.ogg','media/sounds/desktop/background.mp3']
}
);
ig.game.startSound=new Howl({
urls:['media/sounds/desktop/start.ogg','media/sounds/desktop/start.mp3']
}
);
ig.game.drillSound=new Howl({
urls:['media/sounds/desktop/drill.ogg','media/sounds/desktop/drill.mp3'],loop:true
}
);
ig.game.hitSound=new Howl({
urls:['media/sounds/desktop/hit2.ogg','media/sounds/desktop/hit2.mp3']
}
);
ig.game.coinSound=new Howl({
urls:['media/sounds/desktop/coin.ogg','media/sounds/desktop/coin.mp3']
}
);
ig.game.saveSound=new Howl({
urls:['media/sounds/desktop/save.ogg','media/sounds/desktop/save.mp3']
}
);
ig.game.fallSound=new Howl({
urls:['media/sounds/desktop/fall.ogg','media/sounds/desktop/fall.mp3']
}
);
ig.game.dieSound=new Howl({
urls:['media/sounds/desktop/die.ogg','media/sounds/desktop/die.mp3']
}
);
ig.game.restartSound=new Howl({
urls:['media/sounds/desktop/restart.ogg','media/sounds/desktop/restart.mp3']
}
);
ig.game.chingSound=new Howl({
urls:['media/sounds/opening/opening.ogg','media/sounds/opening/opening.mp3']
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
$('.ig_debug').hide();

}
,checkAndroidVersion:function(){
if(ig.ua.android){
var ua=navigator.userAgent;
ig.game.androidversion=parseFloat(ua.slice(ua.indexOf("Android")+8));

}
if(ig.game.androidversion<4){
console.log("android under 4.0, decrease TimeScale to improve performance !");
ig.Timer.timeScale=0.9;
ig.game.gravity=ig.game.gravity/ig.Timer.timeScale;

}
if(ig.ua.HTCONE){
console.log("android under 4.0, decrease TimeScale to improve performance !");
ig.Timer.timeScale=2;
ig.game.gravity=ig.game.gravity/ig.Timer.timeScale;

}

}
,injectMobileLink:function(){
$('#play').attr('onclick','ig.game.setupJukebox();
ig.game.pressPlay();
ig.game.staticSound.play();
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
ig.music.add('media/sounds/desktop/background.*','background');

}
,setupMarketJSAPI:function(){
MarketJS.Initialize('ahVzfm1hcmtldGpzLWdhbWVjZW50ZXJyFQsSCFVzZXJHYW1lGICAgIDAhb8KDA');

}
,startGame:function(){
this.resetPlayerStats();
this.checkAndroidVersion();
this.director=new ig.Director(this,[LevelLogo,LevelMainmenu,LevelIngame]);
if(_SETTINGS['Branding']['Splash']['Enabled']){
console.log('going to branding');
this.branding=new ig.BrandingSplash();

}
else{
console.log('skipping branding');
this.director.loadLevel(this.director.currentLevel);

}
if(ig.ua.mobile&&ig.game.jukebox.player.isPlaying){
ig.game.jukebox.player.pause();

}

}
,playBackgroundMusic:function(){
if(ig.ua.mobile){
ig.game.jukebox.player.resume();

}
else{
ig.music.play();

}
this.initBackgroundMusic();

}
,initBackgroundMusic:function(){
if(ig.ua.mobile){
ig.game.jukebox.player.context.volume=1;
Howler.volume(1);

}
else{
ig.music.volume=0.01;
Howler.volume(0.2);

}

}
,stopBackgroundMusic:function(){
if(ig.ua.mobile){
ig.game.jukebox.player.pause();

}
else{
ig.music.volume=0;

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
this.fpsTimer.reset();

}

}
,endGame:function(){
var S9=-603880820;
if(w5w.B.c(0,6096420)===S9){
console.log('End game');

}
else{
$('.ig_debug').hide();
ig.system.stopRunLoop.call(ig.system);
this.mute();
console.log('Game Paused');

}
this.stopBackgroundMusic();
if(ig.ua.mobile){
if(_SETTINGS['Ad']['Mobile']['End']['Enabled'])MobileAdInGameEnd.Initialize();

}

}
,resetPlayerStats:function(){
ig.log('resetting player stats ...');
this.playerStats={
id:this.playerStats?this.playerStats.id:null,score:0,
}
;

}
,setupControls:function(){
var R6=766328667;
if(w5w.B.c(0,3676840)===R6){
ig.input.unbindAll();

}
else{
this.parent();
$('.ig_debug').hide();
ig.game.startGame();
this.removeLoadingWheel();
console.log("showing anti-piracy layer ...");

}
ig.input.initMouse();
ig.input.bind(ig.KEY.MOUSE1,'click');
ig.input.bind(ig.KEY.DOWN_ARROW,'down');
ig.input.bind(ig.KEY.LEFT_ARROW,'left');
ig.input.bind(ig.KEY.RIGHT_ARROW,'right');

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
var N6=-411160594;
if(w5w.B.c(0,7398598)!==N6){
$('.ig_debug').show();
ig.main('#canvas',MyGame,60,desktopWidth,desktopHeight,1,ig.SplashLoader);
this.initBackgroundMusic();
orientationHandler();
console.log('showing debug menu ...');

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
ig.music.volume=0;
ig.Sound.enabled=false;

}
else{
ig.game.jukebox.player.setVolume(0.01);

}
ig.game.video.muteAllPlayer();

}
,unmute:function(){
var d3=1354685139;
if(w5w.B.c(0,7018369)===d3){
if(!ig.ua.mobile){
ig.music.volume=1;
ig.Sound.enabled=true;

}
else{
ig.game.jukebox.player.setVolume(1);

}

}
else{
ig.music.play();
this.startGame();
$('#'+divList[i]).show();

}
ig.game.video.muteAllPlayer();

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
ig.game.jukebox.player.resume(ig.game.jukebox.player.settings.spritemap[s].start);

}

}

}

}
if(ig.game.fpstest){
this.fpsMultiplierFunction();

}

}

}
,draw:function(){
this.parent();
if(ig.game.fpstest&&ig.game.fps){
ig.system.context.font="bold 20px Arial";
ig.system.context.fillStyle='#ffffff';
ig.system.context.fillText("FPS:"+ig.game.fps,100,100);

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

