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
Enabled:!1,Link:"http://google.com",LinkEnabled:!1,Width:166,Height:61
}
},Branding:{
Splash:{
Enabled:!1
},Logo:{
Enabled:!1,Link:"http://google.com",LinkEnabled:!1,Width:228,Height:58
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
function d(l,b,n){
if(n===c&&1===l.nodeType)if(n="data-"+b.replace(sc,"-$1").toLowerCase(),n=l.getAttribute(n),"string"==typeof n){
try{
n="true"===n?!0:"false"===n?!1:"null"===n?null:+n+""===n?+n:tc.test(n)?f.parseJSON(n):n
}catch(Ua){

}f.data(l,b,n)
}else n=c;
return n
}function j(l){
for(var b in l)if(!("data"===b&&f.isEmptyObject(l[b]))&&"toJSON"!==b)return!1;
return!0
}function g(){
return!1
}function p(){
return!0
}function r(l){
return!l||!l.parentNode||11===l.parentNode.nodeType
}function u(l,
b){
do l=l[b];
while(l&&1!==l.nodeType);
return l
}function e(l,b,n){
b=b||0;
if(f.isFunction(b))return f.grep(l,function(l,c){
return!!b.call(l,c,l)===n
});
if(b.nodeType)return f.grep(l,function(l){
return l===b===n
});
if("string"==typeof b){
var c=f.grep(l,function(l){
return 1===l.nodeType
});
if(uc.test(b))return f.filter(b,c,!n);
b=f.filter(b,c)
}return f.grep(l,function(l){
return 0<=f.inArray(l,b)===n
})
}function m(l){
var b=ub.split("|");
l=l.createDocumentFragment();
if(l.createElement)for(;
b.length;
)l.createElement(b.pop());

return l
}function q(l,b){
if(1===b.nodeType&&f.hasData(l)){
var n,c,e;
c=f._data(l);
var d=f._data(b,c),v=c.events;
if(v)for(n in delete d.handle,d.events={

},v){
c=0;
for(e=v[n].length;
c<e;
c++)f.event.add(b,n,v[n][c])
}d.data&&(d.data=f.extend({

},d.data))
}
}function s(l,b){
var n;
1===b.nodeType&&(b.clearAttributes&&b.clearAttributes(),b.mergeAttributes&&b.mergeAttributes(l),n=b.nodeName.toLowerCase(),"object"===n?(b.parentNode&&(b.outerHTML=l.outerHTML),f.support.html5Clone&&l.innerHTML&&!f.trim(b.innerHTML)&&
(b.innerHTML=l.innerHTML)):"input"===n&&vb.test(l.type)?(b.defaultChecked=b.checked=l.checked,b.value!==l.value&&(b.value=l.value)):"option"===n?b.selected=l.defaultSelected:"input"===n||"textarea"===n?b.defaultValue=l.defaultValue:"script"===n&&b.text!==l.text&&(b.text=l.text),b.removeAttribute(f.expando))
}function t(l){
return"undefined"!=typeof l.getElementsByTagName?l.getElementsByTagName("*"):"undefined"!=typeof l.querySelectorAll?l.querySelectorAll("*"):[]
}function y(l){
vb.test(l.type)&&(l.defaultChecked=
l.checked)
}function D(l,b){
if(b in l)return b;
for(var n=b.charAt(0).toUpperCase()+b.slice(1),c=b,f=wb.length;
f--;
)if(b=wb[f]+n,b in l)return b;
return c
}function I(l,b){
return l=b||l,"none"===f.css(l,"display")||!f.contains(l.ownerDocument,l)
}function J(l,b){
for(var n,c,e=[],d=0,v=l.length;
d<v;
d++)n=l[d],n.style&&(e[d]=f._data(n,"olddisplay"),b?(!e[d]&&"none"===n.style.display&&(n.style.display=""),""===n.style.display&&I(n)&&(e[d]=f._data(n,"olddisplay",ca(n.nodeName)))):(c=N(n,"display"),!e[d]&&
"none"!==c&&f._data(n,"olddisplay",c)));
for(d=0;
d<v;
d++)if(n=l[d],n.style&&(!b||"none"===n.style.display||""===n.style.display))n.style.display=b?e[d]||"":"none";
return l
}function A(l,b,n){
return(l=vc.exec(b))?Math.max(0,l[1]-(n||0))+(l[2]||"px"):b
}function B(l,b,n,c){
b=n===(c?"border":"content")?4:"width"===b?1:0;
for(var e=0;
4>b;
b+=2)"margin"===n&&(e+=f.css(l,n+da[b],!0)),c?("content"===n&&(e-=parseFloat(N(l,"padding"+da[b]))||0),"margin"!==n&&(e-=parseFloat(N(l,"border"+da[b]+"Width"))||0)):(e+=
parseFloat(N(l,"padding"+da[b]))||0,"padding"!==n&&(e+=parseFloat(N(l,"border"+da[b]+"Width"))||0));
return e
}function Y(l,b,n){
var c="width"===b?l.offsetWidth:l.offsetHeight,e=!0,d=f.support.boxSizing&&"border-box"===f.css(l,"boxSizing");
if(0>=c||null==c){
c=N(l,b);
if(0>c||null==c)c=l.style[b];
if(va.test(c))return c;
e=d&&(f.support.boxSizingReliable||c===l.style[b]);
c=parseFloat(c)||0
}return c+B(l,b,n||(d?"border":"content"),e)+"px"
}function ca(l){
if(Wa[l])return Wa[l];
var b=f("<"+l+">").appendTo(z.body),
n=b.css("display");
b.remove();
if("none"===n||""===n){
ka=z.body.appendChild(ka||f.extend(z.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!la||!ka.createElement)la=(ka.contentWindow||ka.contentDocument).document,la.write("<!doctype html><html><body>"),la.close();
b=la.body.appendChild(la.createElement(l));
n=N(b,"display");
z.body.removeChild(ka)
}return Wa[l]=n,n
}function E(l,b,n,c){
var e;
if(f.isArray(b))f.each(b,function(b,x){
n||wc.test(l)?c(l,x):E(l+"["+("object"==typeof x?b:"")+"]",
x,n,c)
});
else if(!n&&"object"===f.type(b))for(e in b)E(l+"["+e+"]",b[e],n,c);
else c(l,b)
}function xb(l){
return function(b,n){
"string"!=typeof b&&(n=b,b="*");
var c,e,d=b.toLowerCase().split(ea),v=0,g=d.length;
if(f.isFunction(n))for(;
v<g;
v++)c=d[v],(e=/^\+/.test(c))&&(c=c.substr(1)||"*"),c=l[c]=l[c]||[],c[e?"unshift":"push"](n)
}
}function wa(l,b,n,f,e,d){
e=e||b.dataTypes[0];
d=d||{

};
d[e]=!0;
var v;
e=l[e];
for(var g=0,m=e?e.length:0,q=l===Xa;
g<m&&(q||!v);
g++)v=e[g](b,n,f),"string"==typeof v&&(!q||d[v]?v=
c:(b.dataTypes.unshift(v),v=wa(l,b,n,f,v,d)));
return(q||!v)&&!d["*"]&&(v=wa(l,b,n,f,"*",d)),v
}function yb(l,b){
var n,e,Va=f.ajaxSettings.flatOptions||{

};
for(n in b)b[n]!==c&&((Va[n]?l:e||(e={

}))[n]=b[n]);
e&&f.extend(!0,l,e)
}function zb(){
try{
return new b.XMLHttpRequest
}catch(l){

}
}function Ab(){
return setTimeout(function(){
xa=c
},0),xa=f.now()
}function Bb(l,b,n){
var c,e=0,d=ya.length,v=f.Deferred().always(function(){
delete g.elem
}),g=function(){
for(var b=xa||Ab(),b=Math.max(0,m.startTime+m.duration-
b),x=1-(b/m.duration||0),n=0,c=m.tweens.length;
n<c;
n++)m.tweens[n].run(x);
return v.notifyWith(l,[m,x,b]),1>x&&c?b:(v.resolveWith(l,[m]),!1)
},m=v.promise({
elem:l,props:f.extend({

},b),opts:f.extend(!0,{
specialEasing:{

}
},n),originalProperties:b,originalOptions:n,startTime:xa||Ab(),duration:n.duration,tweens:[],createTween:function(b,x){
var n=f.Tween(l,m.opts,b,x,m.opts.specialEasing[b]||m.opts.easing);
return m.tweens.push(n),n
},stop:function(b){
for(var x=0,n=b?m.tweens.length:0;
x<n;
x++)m.tweens[x].run(1);

return b?v.resolveWith(l,[m,b]):v.rejectWith(l,[m,b]),this
}
});
b=m.props;
n=m.opts.specialEasing;
var q,j,s,p;
for(c in b)if(q=f.camelCase(c),j=n[q],s=b[c],f.isArray(s)&&(j=s[1],s=b[c]=s[0]),c!==q&&(b[q]=s,delete b[c]),(p=f.cssHooks[q])&&"expand"in p)for(c in s=p.expand(s),delete b[q],s)c in b||(b[c]=s[c],n[c]=j);
else n[q]=j;
for(;
e<d;
e++)if(c=ya[e].call(m,l,b,m.opts))return c;
var t=m;
f.each(b,function(l,b){
for(var x=(qa[l]||[]).concat(qa["*"]),n=0,c=x.length;
n<c&&!x[n].call(t,l,b);
n++);

});
return f.isFunction(m.opts.start)&&
m.opts.start.call(l,m),f.fx.timer(f.extend(g,{
anim:m,queue:m.opts.queue,elem:l
})),m.progress(m.opts.progress).done(m.opts.done,m.opts.complete).fail(m.opts.fail).always(m.opts.always)
}function O(l,b,n,c,f){
return new O.prototype.init(l,b,n,c,f)
}function za(l,b){
var n,c={
height:l
},f=0;
for(b=b?1:0;
4>f;
f+=2-b)n=da[f],c["margin"+n]=c["padding"+n]=l;
return b&&(c.opacity=c.width=l),c
}function Cb(l){
return f.isWindow(l)?l:9===l.nodeType?l.defaultView||l.parentWindow:!1
}var Db,Aa,z=b.document,yc=b.location,
zc=b.navigator,Ac=b.jQuery,Bc=b.$,Eb=Array.prototype.push,X=Array.prototype.slice,Fb=Array.prototype.indexOf,Cc=Object.prototype.toString,Ya=Object.prototype.hasOwnProperty,Za=String.prototype.trim,f=function(l,b){
return new f.fn.init(l,b,Db)
},Ba=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Dc=/\S/,ea=/\s+/,Ec=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Fc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Gb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Gc=/^[\],:{

}\s]*$/,Hc=/(?:^|:|,)(?:\s*\[)+/g,Ic=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,
Jc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,Kc=/^-ms-/,Lc=/-([\da-z])/gi,Mc=function(l,b){
return(b+"").toUpperCase()
},Ca=function(){
z.addEventListener?(z.removeEventListener("DOMContentLoaded",Ca,!1),f.ready()):"complete"===z.readyState&&(z.detachEvent("onreadystatechange",Ca),f.ready())
},Hb={

};
f.fn=f.prototype={
constructor:f,init:function(l,b,n){
var e,d;
if(!l)return this;
if(l.nodeType)return this.context=this[0]=l,this.length=1,this;
if("string"==typeof l){
"<"===l.charAt(0)&&
">"===l.charAt(l.length-1)&&3<=l.length?e=[null,l,null]:e=Fc.exec(l);
if(e&&(e[1]||!b)){
if(e[1])return b=b instanceof f?b[0]:b,d=b&&b.nodeType?b.ownerDocument||b:z,l=f.parseHTML(e[1],d,!0),Gb.test(e[1])&&f.isPlainObject(b)&&this.attr.call(l,b,!0),f.merge(this,l);
if((b=z.getElementById(e[2]))&&b.parentNode){
if(b.id!==e[2])return n.find(l);
this.length=1;
this[0]=b
}return this.context=z,this.selector=l,this
}return!b||b.jquery?(b||n).find(l):this.constructor(b).find(l)
}return f.isFunction(l)?n.ready(l):
(l.selector!==c&&(this.selector=l.selector,this.context=l.context),f.makeArray(l,this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return X.call(this)
},get:function(l){
return null==l?this.toArray():0>l?this[this.length+l]:this[l]
},pushStack:function(l,b,n){
l=f.merge(this.constructor(),l);
return l.prevObject=this,l.context=this.context,"find"===b?l.selector=this.selector+(this.selector?" ":"")+n:b&&(l.selector=this.selector+"."+b+"("+n+")"),l
},each:function(l,
b){
return f.each(this,l,b)
},ready:function(l){
return f.ready.promise().done(l),this
},eq:function(l){
return l=+l,-1===l?this.slice(l):this.slice(l,l+1)
},first:function(){
return this.eq(0)
},last:function(){
return this.eq(-1)
},slice:function(){
return this.pushStack(X.apply(this,arguments),"slice",X.call(arguments).join(","))
},map:function(l){
return this.pushStack(f.map(this,function(b,n){
return l.call(b,n,b)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Eb,sort:[].sort,splice:[].splice
};

f.fn.init.prototype=f.fn;
f.extend=f.fn.extend=function(){
var l,b,n,e,d,m,v=arguments[0]||{

},g=1,q=arguments.length,j=!1;
"boolean"==typeof v&&(j=v,v=arguments[1]||{

},g=2);
"object"!=typeof v&&!f.isFunction(v)&&(v={

});
for(q===g&&(v=this,--g);
g<q;
g++)if(null!=(l=arguments[g]))for(b in l)n=v[b],e=l[b],v!==e&&(j&&e&&(f.isPlainObject(e)||(d=f.isArray(e)))?(d?(d=!1,m=n&&f.isArray(n)?n:[]):m=n&&f.isPlainObject(n)?n:{

},v[b]=f.extend(j,m,e)):e!==c&&(v[b]=e));
return v
};
f.extend({
noConflict:function(l){
return b.$===
f&&(b.$=Bc),l&&b.jQuery===f&&(b.jQuery=Ac),f
},isReady:!1,readyWait:1,holdReady:function(l){
l?f.readyWait++:f.ready(!0)
},ready:function(l){
if(!(!0===l?--f.readyWait:f.isReady)){
if(!z.body)return setTimeout(f.ready,1);
f.isReady=!0;
!0!==l&&0<--f.readyWait||(Aa.resolveWith(z,[f]),f.fn.trigger&&f(z).trigger("ready").off("ready"))
}
},isFunction:function(l){
return"function"===f.type(l)
},isArray:Array.isArray||function(l){
return"array"===f.type(l)
},isWindow:function(l){
return null!=l&&l==l.window
},isNumeric:function(l){
return!isNaN(parseFloat(l))&&
isFinite(l)
},type:function(l){
return null==l?String(l):Hb[Cc.call(l)]||"object"
},isPlainObject:function(l){
if(!l||"object"!==f.type(l)||l.nodeType||f.isWindow(l))return!1;
try{
if(l.constructor&&!Ya.call(l,"constructor")&&!Ya.call(l.constructor.prototype,"isPrototypeOf"))return!1
}catch(b){
return!1
}for(var n in l);
return n===c||Ya.call(l,n)
},isEmptyObject:function(l){
for(var b in l)return!1;
return!0
},error:function(l){
throw Error(l);

},parseHTML:function(l,b,n){
var c;
return!l||"string"!=typeof l?null:
("boolean"==typeof b&&(n=b,b=0),b=b||z,(c=Gb.exec(l))?[b.createElement(c[1])]:(c=f.buildFragment([l],b,n?null:[]),f.merge([],(c.cacheable?f.clone(c.fragment):c.fragment).childNodes)))
},parseJSON:function(l){
if(!l||"string"!=typeof l)return null;
l=f.trim(l);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(l);
if(Gc.test(l.replace(Ic,"@").replace(Jc,"]").replace(Hc,"")))return(new Function("return "+l))();
f.error("Invalid JSON: "+l)
},parseXML:function(l){
var x,n;
if(!l||"string"!=typeof l)return null;
try{
b.DOMParser?
(n=new DOMParser,x=n.parseFromString(l,"text/xml")):(x=new ActiveXObject("Microsoft.XMLDOM"),x.async="false",x.loadXML(l))
}catch(e){
x=c
}return(!x||!x.documentElement||x.getElementsByTagName("parsererror").length)&&f.error("Invalid XML: "+l),x
},noop:function(){

},globalEval:function(l){
l&&Dc.test(l)&&(b.execScript||function(l){
b.eval.call(b,l)
})(l)
},camelCase:function(l){
return l.replace(Kc,"ms-").replace(Lc,Mc)
},nodeName:function(l,b){
return l.nodeName&&l.nodeName.toLowerCase()===b.toLowerCase()
},
each:function(l,b,n){
var e,d=0,m=l.length,v=m===c||f.isFunction(l);
if(n)if(v)for(e in l){
if(!1===b.apply(l[e],n))break
}else for(;
d<m&&!1!==b.apply(l[d++],n);
);
else if(v)for(e in l){
if(!1===b.call(l[e],e,l[e]))break
}else for(;
d<m&&!1!==b.call(l[d],d,l[d++]);
);
return l
},trim:Za&&!Za.call("\ufeff\u00a0")?function(l){
return null==l?"":Za.call(l)
}:function(l){
return null==l?"":(l+"").replace(Ec,"")
},makeArray:function(l,b){
var n,c=b||[];
return null!=l&&(n=f.type(l),null==l.length||"string"===n||"function"===
n||"regexp"===n||f.isWindow(l)?Eb.call(c,l):f.merge(c,l)),c
},inArray:function(l,b,n){
var c;
if(b){
if(Fb)return Fb.call(b,l,n);
c=b.length;
for(n=n?0>n?Math.max(0,c+n):n:0;
n<c;
n++)if(n in b&&b[n]===l)return n
}return-1
},merge:function(l,b){
var n=b.length,f=l.length,e=0;
if("number"==typeof n)for(;
e<n;
e++)l[f++]=b[e];
else for(;
b[e]!==c;
)l[f++]=b[e++];
return l.length=f,l
},grep:function(l,b,n){
var c,f=[],e=0,d=l.length;
for(n=!!n;
e<d;
e++)c=!!b(l[e],e),n!==c&&f.push(l[e]);
return f
},map:function(l,b,n){
var e,
d,m=[],v=0,g=l.length;
if(l instanceof f||g!==c&&"number"==typeof g&&(0<g&&l[0]&&l[g-1]||0===g||f.isArray(l)))for(;
v<g;
v++)e=b(l[v],v,n),null!=e&&(m[m.length]=e);
else for(d in l)e=b(l[d],d,n),null!=e&&(m[m.length]=e);
return m.concat.apply([],m)
},guid:1,proxy:function(l,b){
var n,e,d;
return"string"==typeof b&&(n=l[b],b=l,l=n),f.isFunction(l)?(e=X.call(arguments,2),d=function(){
return l.apply(b,e.concat(X.call(arguments)))
},d.guid=l.guid=l.guid||f.guid++,d):c
},access:function(l,b,n,e,d,m,v){
var g,q=null==
n,j=0,s=l.length;
if(n&&"object"==typeof n){
for(j in n)f.access(l,b,j,n[j],1,m,e);
d=1
}else if(e!==c){
g=v===c&&f.isFunction(e);
q&&(g?(g=b,b=function(l,b,x){
return g.call(f(l),x)
}):(b.call(l,e),b=null));
if(b)for(;
j<s;
j++)b(l[j],n,g?e.call(l[j],j,b(l[j],n)):e,v);
d=1
}return d?l:q?b.call(l):s?b(l[0],n):m
},now:function(){
return(new Date).getTime()
}
});
f.ready.promise=function(l){
if(!Aa)if(Aa=f.Deferred(),"complete"===z.readyState)setTimeout(f.ready,1);
else if(z.addEventListener)z.addEventListener("DOMContentLoaded",
Ca,!1),b.addEventListener("load",f.ready,!1);
else{
z.attachEvent("onreadystatechange",Ca);
b.attachEvent("onload",f.ready);
var x=!1;
try{
x=null==b.frameElement&&z.documentElement
}catch(n){

}x&&x.doScroll&&function Va(){
if(!f.isReady){
try{
x.doScroll("left")
}catch(l){
return setTimeout(Va,50)
}f.ready()
}
}()
}return Aa.promise(l)
};
f.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(l,b){
Hb["[object "+b+"]"]=b.toLowerCase()
});
Db=f(z);
var Ib={

};
f.Callbacks=function(l){
var b;
if("string"==
typeof l){
if(!(b=Ib[l])){
b=l;
var n=Ib[b]={

};
b=(f.each(b.split(ea),function(l,b){
n[b]=!0
}),n)
}
}else b=f.extend({

},l);
l=b;
var e,d,m,v,g,q,j=[],s=!l.once&&[],p=function(b){
e=l.memory&&b;
d=!0;
q=v||0;
v=0;
g=j.length;
for(m=!0;
j&&q<g;
q++)if(!1===j[q].apply(b[0],b[1])&&l.stopOnFalse){
e=!1;
break
}m=!1;
j&&(s?s.length&&p(s.shift()):e?j=[]:t.disable())
},t={
add:function(){
if(j){
var b=j.length;
(function xc(b){
f.each(b,function(b,x){
var n=f.type(x);
"function"===n&&(!l.unique||!t.has(x))?j.push(x):x&&x.length&&"string"!==
n&&xc(x)
})
})(arguments);
m?g=j.length:e&&(v=b,p(e))
}return this
},remove:function(){
return j&&f.each(arguments,function(l,b){
for(var x;
-1<(x=f.inArray(b,j,x));
)j.splice(x,1),m&&(x<=g&&g--,x<=q&&q--)
}),this
},has:function(l){
return-1<f.inArray(l,j)
},empty:function(){
return j=[],this
},disable:function(){
return j=s=e=c,this
},disabled:function(){
return!j
},lock:function(){
return s=c,e||t.disable(),this
},locked:function(){
return!s
},fireWith:function(l,b){
return b=b||[],b=[l,b.slice?b.slice():b],j&&(!d||s)&&
(m?s.push(b):p(b)),this
},fire:function(){
return t.fireWith(this,arguments),this
},fired:function(){
return!!d
}
};
return t
};
f.extend({
Deferred:function(l){
var b=[["resolve","done",f.Callbacks("once memory"),"resolved"],["reject","fail",f.Callbacks("once memory"),"rejected"],["notify","progress",f.Callbacks("memory")]],n="pending",c={
state:function(){
return n
},always:function(){
return e.done(arguments).fail(arguments),this
},then:function(){
var l=arguments;
return f.Deferred(function(n){
f.each(b,function(b,
x){
var c=x[0],Ua=l[b];
e[x[1]](f.isFunction(Ua)?function(){
var l=Ua.apply(this,arguments);
l&&f.isFunction(l.promise)?l.promise().done(n.resolve).fail(n.reject).progress(n.notify):n[c+"With"](this===e?n:this,[l])
}:n[c])
});
l=null
}).promise()
},promise:function(l){
return null!=l?f.extend(l,c):c
}
},e={

};
return c.pipe=c.then,f.each(b,function(l,f){
var d=f[2],m=f[3];
c[f[1]]=d.add;
m&&d.add(function(){
n=m
},b[l^1][2].disable,b[2][2].lock);
e[f[0]]=d.fire;
e[f[0]+"With"]=d.fireWith
}),c.promise(e),l&&l.call(e,e),
e
},when:function(l){
var b=0,n=X.call(arguments),c=n.length,e=1!==c||l&&f.isFunction(l.promise)?c:0,d=1===e?l:f.Deferred(),v=function(l,b,x){
return function(n){
b[l]=this;
x[l]=1<arguments.length?X.call(arguments):n;
x===m?d.notifyWith(b,x):--e||d.resolveWith(b,x)
}
},m,g,j;
if(1<c){
m=Array(c);
g=Array(c);
for(j=Array(c);
b<c;
b++)n[b]&&f.isFunction(n[b].promise)?n[b].promise().done(v(b,j,n)).fail(d.reject).progress(v(b,g,m)):--e
}return e||d.resolveWith(j,n),d.promise()
}
});
var Nc=f,$a,L,Da,fa,Ea,Fa,Q,ga,Ga,
ab,ra,Jb,G=z.createElement("div");
G.setAttribute("className","t");
G.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";
Da=G.getElementsByTagName("*");
fa=G.getElementsByTagName("a")[0];
fa.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Da||!Da.length)$a={

};
else{
Ea=z.createElement("select");
Fa=Ea.appendChild(z.createElement("option"));
Q=G.getElementsByTagName("input")[0];
L={
leadingWhitespace:3===G.firstChild.nodeType,tbody:!G.getElementsByTagName("tbody").length,htmlSerialize:!!G.getElementsByTagName("link").length,
style:/top/.test(fa.getAttribute("style")),hrefNormalized:"/a"===fa.getAttribute("href"),opacity:/^0.5/.test(fa.style.opacity),cssFloat:!!fa.style.cssFloat,checkOn:"on"===Q.value,optSelected:Fa.selected,getSetAttribute:"t"!==G.className,enctype:!!z.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==z.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===z.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
Q.checked=!0;
L.noCloneChecked=Q.cloneNode(!0).checked;
Ea.disabled=!0;
L.optDisabled=!Fa.disabled;
try{
delete G.test
}catch(Pd){
L.deleteExpando=!1
}!G.addEventListener&&G.attachEvent&&G.fireEvent&&(G.attachEvent("onclick",Jb=function(){
L.noCloneEvent=!1
}),G.cloneNode(!0).fireEvent("onclick"),G.detachEvent("onclick",Jb));
Q=z.createElement("input");
Q.value="t";
Q.setAttribute("type","radio");
L.radioValue="t"===Q.value;
Q.setAttribute("checked",
"checked");
Q.setAttribute("name","t");
G.appendChild(Q);
ga=z.createDocumentFragment();
ga.appendChild(G.lastChild);
L.checkClone=ga.cloneNode(!0).cloneNode(!0).lastChild.checked;
L.appendChecked=Q.checked;
ga.removeChild(Q);
ga.appendChild(G);
if(G.attachEvent)for(ab in{
submit:!0,change:!0,focusin:!0
})Ga="on"+ab,(ra=Ga in G)||(G.setAttribute(Ga,"return;
"),ra="function"==typeof G[Ga]),L[ab+"Bubbles"]=ra;
$a=(f(function(){
var l,x,n,c,e=z.getElementsByTagName("body")[0];
e&&(l=z.createElement("div"),l.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",e.insertBefore(l,e.firstChild),x=z.createElement("div"),l.appendChild(x),x.innerHTML="<table><tr><td></td><td>t</td></tr></table>",n=x.getElementsByTagName("td"),n[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",ra=0===n[0].offsetHeight,n[0].style.display="",n[1].style.display="none",L.reliableHiddenOffsets=ra&&0===n[0].offsetHeight,x.innerHTML="",x.style.cssText="box-sizing:border-box;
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
L.boxSizing=4===x.offsetWidth,L.doesNotIncludeMarginInBodyOffset=1!==e.offsetTop,b.getComputedStyle&&(L.pixelPosition="1%"!==(b.getComputedStyle(x,null)||{

}).top,L.boxSizingReliable="4px"===(b.getComputedStyle(x,null)||{
width:"4px"
}).width,c=z.createElement("div"),c.style.cssText=x.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",c.style.marginRight=c.style.width="0",x.style.width="1px",x.appendChild(c),L.reliableMarginRight=!parseFloat((b.getComputedStyle(c,null)||{

}).marginRight)),
"undefined"!=typeof x.style.zoom&&(x.innerHTML="",x.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",L.inlineBlockNeedsLayout=3===x.offsetWidth,x.style.display="block",x.style.overflow="visible",x.innerHTML="<div></div>",x.firstChild.style.width="5px",L.shrinkWrapBlocks=3!==x.offsetWidth,l.style.zoom=1),e.removeChild(l))
}),ga.removeChild(G),Da=fa=Ea=Fa=Q=ga=G=null,L)
}Nc.support=$a;
var tc=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,sc=/([A-Z])/g;

f.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(f.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(l){
return l=l.nodeType?f.cache[l[f.expando]]:l[f.expando],!!l&&!j(l)
},data:function(l,b,n,e){
if(f.acceptData(l)){
var d,m,v=f.expando,g="string"==typeof b,j=l.nodeType,q=j?f.cache:l,s=j?l[v]:l[v]&&v;
if(s&&q[s]&&(e||q[s].data)||!(g&&n===c)){
s||(j?l[v]=s=f.deletedIds.pop()||f.guid++:s=v);
q[s]||(q[s]={

},
j||(q[s].toJSON=f.noop));
if("object"==typeof b||"function"==typeof b)e?q[s]=f.extend(q[s],b):q[s].data=f.extend(q[s].data,b);
return d=q[s],e||(d.data||(d.data={

}),d=d.data),n!==c&&(d[f.camelCase(b)]=n),g?(m=d[b],null==m&&(m=d[f.camelCase(b)])):m=d,m
}
}
},removeData:function(l,b,n){
if(f.acceptData(l)){
var c,e,d,v=l.nodeType,m=v?f.cache:l,g=v?l[f.expando]:f.expando;
if(m[g]){
if(b&&(c=n?m[g]:m[g].data)){
f.isArray(b)||(b in c?b=[b]:(b=f.camelCase(b),b in c?b=[b]:b=b.split(" ")));
e=0;
for(d=b.length;
e<d;
e++)delete c[b[e]];

if(!(n?j:f.isEmptyObject)(c))return
}if(n||!(delete m[g].data,!j(m[g])))v?f.cleanData([l],!0):f.support.deleteExpando||m!=m.window?delete m[g]:m[g]=null
}
}
},_data:function(l,b,c){
return f.data(l,b,c,!0)
},acceptData:function(l){
var b=l.nodeName&&f.noData[l.nodeName.toLowerCase()];
return!b||!0!==b&&l.getAttribute("classid")===b
}
});
f.fn.extend({
data:function(l,b){
var n,e,m,g,v,j=this[0],q=0,s=null;
if(l===c){
if(this.length&&(s=f.data(j),1===j.nodeType&&!f._data(j,"parsedAttrs"))){
m=j.attributes;
for(v=m.length;
q<
v;
q++)g=m[q].name,g.indexOf("data-")||(g=f.camelCase(g.substring(5)),d(j,g,s[g]));
f._data(j,"parsedAttrs",!0)
}return s
}return"object"==typeof l?this.each(function(){
f.data(this,l)
}):(n=l.split(".",2),n[1]=n[1]?"."+n[1]:"",e=n[1]+"!",f.access(this,function(b){
if(b===c)return s=this.triggerHandler("getData"+e,[n[0]]),s===c&&j&&(s=f.data(j,l),s=d(j,l,s)),s===c&&n[1]?this.data(n[0]):s;
n[1]=b;
this.each(function(){
var x=f(this);
x.triggerHandler("setData"+e,n);
f.data(this,l,b);
x.triggerHandler("changeData"+
e,n)
})
},null,b,1<arguments.length,null,!1))
},removeData:function(l){
return this.each(function(){
f.removeData(this,l)
})
}
});
f.extend({
queue:function(l,b,c){
var e;
if(l)return b=(b||"fx")+"queue",e=f._data(l,b),c&&(!e||f.isArray(c)?e=f._data(l,b,f.makeArray(c)):e.push(c)),e||[]
},dequeue:function(l,b){
b=b||"fx";
var c=f.queue(l,b),e=c.length,d=c.shift(),m=f._queueHooks(l,b),v=function(){
f.dequeue(l,b)
};
"inprogress"===d&&(d=c.shift(),e--);
d&&("fx"===b&&c.unshift("inprogress"),delete m.stop,d.call(l,v,m));

!e&&m&&m.empty.fire()
},_queueHooks:function(l,b){
var c=b+"queueHooks";
return f._data(l,c)||f._data(l,c,{
empty:f.Callbacks("once memory").add(function(){
f.removeData(l,b+"queue",!0);
f.removeData(l,c,!0)
})
})
}
});
f.fn.extend({
queue:function(l,b){
var n=2;
return"string"!=typeof l&&(b=l,l="fx",n--),arguments.length<n?f.queue(this[0],l):b===c?this:this.each(function(){
var c=f.queue(this,l,b);
f._queueHooks(this,l);
"fx"===l&&"inprogress"!==c[0]&&f.dequeue(this,l)
})
},dequeue:function(l){
return this.each(function(){
f.dequeue(this,
l)
})
},delay:function(l,b){
return l=f.fx?f.fx.speeds[l]||l:l,b=b||"fx",this.queue(b,function(b,c){
var x=setTimeout(b,l);
c.stop=function(){
clearTimeout(x)
}
})
},clearQueue:function(l){
return this.queue(l||"fx",[])
},promise:function(l,b){
var n,e=1,d=f.Deferred(),m=this,v=this.length,g=function(){
--e||d.resolveWith(m,[m])
};
"string"!=typeof l&&(b=l,l=c);
for(l=l||"fx";
v--;
)(n=f._data(m[v],l+"queueHooks"))&&n.empty&&(e++,n.empty.add(g));
return g(),d.promise(b)
}
});
var Z,Kb,Lb,Mb=/[\t\r\n]/g,Oc=/\r/g,Pc=/^(?:button|input)$/i,
Qc=/^(?:button|input|object|select|textarea)$/i,Rc=/^a(?:rea|)$/i,Nb=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Ob=f.support.getSetAttribute;
f.fn.extend({
attr:function(l,b){
return f.access(this,f.attr,l,b,1<arguments.length)
},removeAttr:function(l){
return this.each(function(){
f.removeAttr(this,l)
})
},prop:function(l,b){
return f.access(this,f.prop,l,b,1<arguments.length)
},removeProp:function(l){
return l=f.propFix[l]||
l,this.each(function(){
try{
this[l]=c,delete this[l]
}catch(b){

}
})
},addClass:function(l){
var b,c,e,d,m,v,g;
if(f.isFunction(l))return this.each(function(b){
f(this).addClass(l.call(this,b,this.className))
});
if(l&&"string"==typeof l){
b=l.split(ea);
c=0;
for(e=this.length;
c<e;
c++)if(d=this[c],1===d.nodeType)if(!d.className&&1===b.length)d.className=l;
else{
m=" "+d.className+" ";
v=0;
for(g=b.length;
v<g;
v++)0>m.indexOf(" "+b[v]+" ")&&(m+=b[v]+" ");
d.className=f.trim(m)
}
}return this
},removeClass:function(l){
var b,
n,e,d,m,v,g;
if(f.isFunction(l))return this.each(function(b){
f(this).removeClass(l.call(this,b,this.className))
});
if(l&&"string"==typeof l||l===c){
b=(l||"").split(ea);
v=0;
for(g=this.length;
v<g;
v++)if(e=this[v],1===e.nodeType&&e.className){
n=(" "+e.className+" ").replace(Mb," ");
d=0;
for(m=b.length;
d<m;
d++)for(;
0<=n.indexOf(" "+b[d]+" ");
)n=n.replace(" "+b[d]+" "," ");
e.className=l?f.trim(n):""
}
}return this
},toggleClass:function(l,b){
var c=typeof l,e="boolean"==typeof b;
return f.isFunction(l)?this.each(function(c){
f(this).toggleClass(l.call(this,
c,this.className,b),b)
}):this.each(function(){
if("string"===c)for(var d,m=0,v=f(this),g=b,j=l.split(ea);
d=j[m++];
)g=e?g:!v.hasClass(d),v[g?"addClass":"removeClass"](d);
else if("undefined"===c||"boolean"===c)this.className&&f._data(this,"__className__",this.className),this.className=this.className||!1===l?"":f._data(this,"__className__")||""
})
},hasClass:function(l){
l=" "+l+" ";
for(var b=0,c=this.length;
b<c;
b++)if(1===this[b].nodeType&&0<=(" "+this[b].className+" ").replace(Mb," ").indexOf(l))return!0;

return!1
},val:function(l){
var b,n,e,d=this[0];
if(arguments.length)return e=f.isFunction(l),this.each(function(n){
var d,m=f(this);
if(1===this.nodeType&&(e?d=l.call(this,n,m.val()):d=l,null==d?d="":"number"==typeof d?d+="":f.isArray(d)&&(d=f.map(d,function(l){
return null==l?"":l+""
})),b=f.valHooks[this.type]||f.valHooks[this.nodeName.toLowerCase()],!b||!("set"in b)||b.set(this,d,"value")===c))this.value=d
});
if(d)return b=f.valHooks[d.type]||f.valHooks[d.nodeName.toLowerCase()],b&&"get"in b&&(n=b.get(d,
"value"))!==c?n:(n=d.value,"string"==typeof n?n.replace(Oc,""):null==n?"":n)
}
});
f.extend({
valHooks:{
option:{
get:function(l){
var b=l.attributes.value;
return!b||b.specified?l.value:l.text
}
},select:{
get:function(l){
var b,c,e=l.selectedIndex,d=[],m=l.options,g="select-one"===l.type;
if(0>e)return null;
l=g?e:0;
for(c=g?e+1:m.length;
l<c;
l++)if(b=m[l],b.selected&&(f.support.optDisabled?!b.disabled:null===b.getAttribute("disabled"))&&(!b.parentNode.disabled||!f.nodeName(b.parentNode,"optgroup"))){
b=f(b).val();

if(g)return b;
d.push(b)
}return g&&!d.length&&m.length?f(m[e]).val():d
},set:function(l,b){
var c=f.makeArray(b);
return f(l).find("option").each(function(){
this.selected=0<=f.inArray(f(this).val(),c)
}),c.length||(l.selectedIndex=-1),c
}
}
},attrFn:{

},attr:function(l,b,n,e){
var d,m,g=l.nodeType;
if(l&&!(3===g||8===g||2===g)){
if(e&&f.isFunction(f.fn[b]))return f(l)[b](n);
if("undefined"==typeof l.getAttribute)return f.prop(l,b,n);
(e=1!==g||!f.isXMLDoc(l))&&(b=b.toLowerCase(),m=f.attrHooks[b]||(Nb.test(b)?Kb:
Z));
if(n!==c){
if(null===n){
f.removeAttr(l,b);
return
}return m&&"set"in m&&e&&(d=m.set(l,n,b))!==c?d:(l.setAttribute(b,n+""),n)
}return m&&"get"in m&&e&&null!==(d=m.get(l,b))?d:(d=l.getAttribute(b),null===d?c:d)
}
},removeAttr:function(l,b){
var c,e,d,m,g=0;
if(b&&1===l.nodeType)for(e=b.split(ea);
g<e.length;
g++)(d=e[g])&&(c=f.propFix[d]||d,m=Nb.test(d),m||f.attr(l,d,""),l.removeAttribute(Ob?d:c),m&&c in l&&(l[c]=!1))
},attrHooks:{
type:{
set:function(b,c){
if(Pc.test(b.nodeName)&&b.parentNode)f.error("type property can't be changed");

else if(!f.support.radioValue&&"radio"===c&&f.nodeName(b,"input")){
var n=b.value;
return b.setAttribute("type",c),n&&(b.value=n),c
}
}
},value:{
get:function(b,c){
return Z&&f.nodeName(b,"button")?Z.get(b,c):c in b?b.value:null
},set:function(b,c,n){
if(Z&&f.nodeName(b,"button"))return Z.set(b,c,n);
b.value=c
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",usemap:"useMap",
frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,e,n){
var d,m,g,v=b.nodeType;
if(b&&!(3===v||8===v||2===v))return g=1!==v||!f.isXMLDoc(b),g&&(e=f.propFix[e]||e,m=f.propHooks[e]),n!==c?m&&"set"in m&&(d=m.set(b,n,e))!==c?d:b[e]=n:m&&"get"in m&&null!==(d=m.get(b,e))?d:b[e]
},propHooks:{
tabIndex:{
get:function(b){
var e=b.getAttributeNode("tabindex");
return e&&e.specified?parseInt(e.value,10):Qc.test(b.nodeName)||Rc.test(b.nodeName)&&b.href?0:c
}
}
}
});
Kb={
get:function(b,e){
var n,
d=f.prop(b,e);
return!0===d||"boolean"!=typeof d&&(n=b.getAttributeNode(e))&&!1!==n.nodeValue?e.toLowerCase():c
},set:function(b,c,n){
var e;
return!1===c?f.removeAttr(b,n):(e=f.propFix[n]||n,e in b&&(b[e]=!0),b.setAttribute(n,n.toLowerCase())),n
}
};
Ob||(Lb={
name:!0,id:!0,coords:!0
},Z=f.valHooks.button={
get:function(b,e){
var n;
return n=b.getAttributeNode(e),n&&(Lb[e]?""!==n.value:n.specified)?n.value:c
},set:function(b,c,e){
var f=b.getAttributeNode(e);
return f||(f=z.createAttribute(e),b.setAttributeNode(f)),
f.value=c+""
}
},f.each(["width","height"],function(b,c){
f.attrHooks[c]=f.extend(f.attrHooks[c],{
set:function(b,l){
if(""===l)return b.setAttribute(c,"auto"),l
}
})
}),f.attrHooks.contenteditable={
get:Z.get,set:function(b,c,e){
""===c&&(c="false");
Z.set(b,c,e)
}
});
f.support.hrefNormalized||f.each(["href","src","width","height"],function(b,e){
f.attrHooks[e]=f.extend(f.attrHooks[e],{
get:function(b){
b=b.getAttribute(e,2);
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
var bb=/^(?:textarea|input|select)$/i,Pb=/^([^\.]*|)(?:\.(.+)|)$/,Sc=/(?:^|\s)hover(\.\S+|)\b/,Tc=/^key/,Uc=/^(?:mouse|contextmenu)|click/,Qb=/^(?:focusinfocus|focusoutblur)$/,Rb=function(b){
return f.event.special.hover?b:b.replace(Sc,"mouseenter$1 mouseleave$1")
};
f.event={
add:function(b,e,n,d,m){
var g,v,j,q,s,p,t,y,r;
if(!(3===b.nodeType||8===b.nodeType||!e||!n||!(g=f._data(b)))){
n.handler&&(t=n,n=t.handler,m=t.selector);

n.guid||(n.guid=f.guid++);
(j=g.events)||(g.events=j={

});
(v=g.handle)||(g.handle=v=function(b){
return"undefined"!=typeof f&&(!b||f.event.triggered!==b.type)?f.event.dispatch.apply(v.elem,arguments):c
},v.elem=b);
e=f.trim(Rb(e)).split(" ");
for(g=0;
g<e.length;
g++){
q=Pb.exec(e[g])||[];
s=q[1];
p=(q[2]||"").split(".").sort();
r=f.event.special[s]||{

};
s=(m?r.delegateType:r.bindType)||s;
r=f.event.special[s]||{

};
q=f.extend({
type:s,origType:q[1],data:d,handler:n,guid:n.guid,selector:m,needsContext:m&&f.expr.match.needsContext.test(m),
namespace:p.join(".")
},t);
y=j[s];
if(!y&&(y=j[s]=[],y.delegateCount=0,!r.setup||!1===r.setup.call(b,d,p,v)))b.addEventListener?b.addEventListener(s,v,!1):b.attachEvent&&b.attachEvent("on"+s,v);
r.add&&(r.add.call(b,q),q.handler.guid||(q.handler.guid=n.guid));
m?y.splice(y.delegateCount++,0,q):y.push(q);
f.event.global[s]=!0
}b=null
}
},global:{

},remove:function(b,c,e,d,m){
var g,v,j,q,s,p,t,y,r,u,D=f.hasData(b)&&f._data(b);
if(D&&(t=D.events)){
c=f.trim(Rb(c||"")).split(" ");
for(g=0;
g<c.length;
g++)if(v=Pb.exec(c[g])||
[],j=q=v[1],v=v[2],j){
y=f.event.special[j]||{

};
j=(d?y.delegateType:y.bindType)||j;
r=t[j]||[];
s=r.length;
v=v?RegExp("(^|\\.)"+v.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(p=0;
p<r.length;
p++)u=r[p],(m||q===u.origType)&&(!e||e.guid===u.guid)&&(!v||v.test(u.namespace))&&(!d||d===u.selector||"**"===d&&u.selector)&&(r.splice(p--,1),u.selector&&r.delegateCount--,y.remove&&y.remove.call(b,u));
0===r.length&&s!==r.length&&((!y.teardown||!1===y.teardown.call(b,v,D.handle))&&f.removeEvent(b,
j,D.handle),delete t[j])
}else for(j in t)f.event.remove(b,j+c[g],e,d,!0);
f.isEmptyObject(t)&&(delete D.handle,f.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(l,e,n,d){
if(!n||3!==n.nodeType&&8!==n.nodeType){
var m,g,v,j,q,s,p,t=l.type||l;
j=[];
if(!Qb.test(t+f.event.triggered)&&(0<=t.indexOf("!")&&(t=t.slice(0,-1),m=!0),0<=t.indexOf(".")&&(j=t.split("."),t=j.shift(),j.sort()),n&&!f.event.customEvent[t]||f.event.global[t]))if(l="object"==typeof l?l[f.expando]?
l:new f.Event(t,l):new f.Event(t),l.type=t,l.isTrigger=!0,l.exclusive=m,l.namespace=j.join("."),l.namespace_re=l.namespace?RegExp("(^|\\.)"+j.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,j=0>t.indexOf(":")?"on"+t:"",n){
if(l.result=c,l.target||(l.target=n),e=null!=e?f.makeArray(e):[],e.unshift(l),q=f.event.special[t]||{

},!(q.trigger&&!1===q.trigger.apply(n,e))){
p=[[n,q.bindType||t]];
if(!d&&!q.noBubble&&!f.isWindow(n)){
g=q.delegateType||t;
m=Qb.test(g+t)?n:n.parentNode;
for(v=n;
m;
m=m.parentNode)p.push([m,g]),
v=m;
v===(n.ownerDocument||z)&&p.push([v.defaultView||v.parentWindow||b,g])
}for(g=0;
g<p.length&&!l.isPropagationStopped();
g++)m=p[g][0],l.type=p[g][1],(s=(f._data(m,"events")||{

})[l.type]&&f._data(m,"handle"))&&s.apply(m,e),(s=j&&m[j])&&f.acceptData(m)&&s.apply&&!1===s.apply(m,e)&&l.preventDefault();
return l.type=t,!d&&!l.isDefaultPrevented()&&(!q._default||!1===q._default.apply(n.ownerDocument,e))&&("click"!==t||!f.nodeName(n,"a"))&&f.acceptData(n)&&j&&n[t]&&("focus"!==t&&"blur"!==t||0!==l.target.offsetWidth)&&
!f.isWindow(n)&&(v=n[j],v&&(n[j]=null),f.event.triggered=t,n[t](),f.event.triggered=c,v&&(n[j]=v)),l.result
}
}else for(g in n=f.cache,n)n[g].events&&n[g].events[t]&&f.event.trigger(l,e,n[g].handle.elem,!0)
}
},dispatch:function(l){
l=f.event.fix(l||b.event);
var e,n,d,m,g,v,j=(f._data(this,"events")||{

})[l.type]||[],q=j.delegateCount,s=X.call(arguments),t=!l.exclusive&&!l.namespace,p=f.event.special[l.type]||{

},y=[];
s[0]=l;
l.delegateTarget=this;
if(!(p.preDispatch&&!1===p.preDispatch.call(this,l))){
if(q&&
(!l.button||"click"!==l.type))for(n=l.target;
n!=this;
n=n.parentNode||this)if(!0!==n.disabled||"click"!==l.type){
m={

};
g=[];
for(e=0;
e<q;
e++)d=j[e],v=d.selector,m[v]===c&&(m[v]=d.needsContext?0<=f(v,this).index(n):f.find(v,this,null,[n]).length),m[v]&&g.push(d);
g.length&&y.push({
elem:n,matches:g
})
}j.length>q&&y.push({
elem:this,matches:j.slice(q)
});
for(e=0;
e<y.length&&!l.isPropagationStopped();
e++){
m=y[e];
l.currentTarget=m.elem;
for(n=0;
n<m.matches.length&&!l.isImmediatePropagationStopped();
n++)if(d=m.matches[n],
t||!l.namespace&&!d.namespace||l.namespace_re&&l.namespace_re.test(d.namespace))l.data=d.data,l.handleObj=d,d=((f.event.special[d.origType]||{

}).handle||d.handler).apply(m.elem,s),d!==c&&(l.result=d,!1===d&&(l.preventDefault(),l.stopPropagation()))
}return p.postDispatch&&p.postDispatch.call(this,l),l.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,c){
return null==b.which&&(b.which=null!=c.charCode?c.charCode:c.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,e){
var n,f,d,m=e.button,g=e.fromElement;
return null==b.pageX&&null!=e.clientX&&(n=b.target.ownerDocument||z,f=n.documentElement,d=n.body,b.pageX=e.clientX+(f&&f.scrollLeft||d&&d.scrollLeft||0)-(f&&f.clientLeft||
d&&d.clientLeft||0),b.pageY=e.clientY+(f&&f.scrollTop||d&&d.scrollTop||0)-(f&&f.clientTop||d&&d.clientTop||0)),!b.relatedTarget&&g&&(b.relatedTarget=g===b.target?e.toElement:g),!b.which&&m!==c&&(b.which=m&1?1:m&2?3:m&4?2:0),b
}
},fix:function(b){
if(b[f.expando])return b;
var c,e,d=b,m=f.event.fixHooks[b.type]||{

},g=m.props?this.props.concat(m.props):this.props;
b=f.Event(d);
for(c=g.length;
c;
)e=g[--c],b[e]=d[e];
return b.target||(b.target=d.srcElement||z),3===b.target.nodeType&&(b.target=b.target.parentNode),
b.metaKey=!!b.metaKey,m.filter?m.filter(b,d):b
},special:{
load:{
noBubble:!0
},focus:{
delegateType:"focusin"
},blur:{
delegateType:"focusout"
},beforeunload:{
setup:function(b,c,e){
f.isWindow(this)&&(this.onbeforeunload=e)
},teardown:function(b,c){
this.onbeforeunload===c&&(this.onbeforeunload=null)
}
}
},simulate:function(b,c,e,d){
b=f.extend(new f.Event,e,{
type:b,isSimulated:!0,originalEvent:{

}
});
d?f.event.trigger(b,null,c):f.event.dispatch.call(c,b);
b.isDefaultPrevented()&&e.preventDefault()
}
};
f.event.handle=
f.event.dispatch;
f.removeEvent=z.removeEventListener?function(b,c,e){
b.removeEventListener&&b.removeEventListener(c,e,!1)
}:function(b,c,e){
c="on"+c;
b.detachEvent&&("undefined"==typeof b[c]&&(b[c]=null),b.detachEvent(c,e))
};
f.Event=function(b,c){
if(this instanceof f.Event)b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?p:g):this.type=b,c&&f.extend(this,c),this.timeStamp=b&&b.timeStamp||f.now(),
this[f.expando]=!0;
else return new f.Event(b,c)
};
f.Event.prototype={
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
},isDefaultPrevented:g,isPropagationStopped:g,isImmediatePropagationStopped:g
};

f.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(b,c){
f.event.special[b]={
delegateType:c,bindType:c,handle:function(b){
var l,e=b.relatedTarget,d=b.handleObj;
if(!e||e!==this&&!f.contains(this,e))b.type=d.origType,l=d.handler.apply(this,arguments),b.type=c;
return l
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
if(bb.test(this.nodeName)){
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
bb.test(b.nodeName)&&!f._data(b,"_change_attached")&&(f.event.add(b,"change._change",function(b){
this.parentNode&&!b.isSimulated&&!b.isTrigger&&
f.event.simulate("change",this.parentNode,b,!0)
}),f._data(b,"_change_attached",!0))
})
},handle:function(b){
var c=b.target;
if(this!==c||b.isSimulated||b.isTrigger||"radio"!==c.type&&"checkbox"!==c.type)return b.handleObj.handler.apply(this,arguments)
},teardown:function(){
return f.event.remove(this,"._change"),!bb.test(this.nodeName)
}
});
f.support.focusinBubbles||f.each({
focus:"focusin",blur:"focusout"
},function(b,c){
var e=0,d=function(b){
f.event.simulate(c,b.target,f.event.fix(b),!0)
};
f.event.special[c]=
{
setup:function(){
0===e++&&z.addEventListener(b,d,!0)
},teardown:function(){
0===--e&&z.removeEventListener(b,d,!0)
}
}
});
f.fn.extend({
on:function(b,e,n,d,m){
var j,v;
if("object"==typeof b){
"string"!=typeof e&&(n=n||e,e=c);
for(v in b)this.on(v,e,n,b[v],m);
return this
}null==n&&null==d?(d=e,n=e=c):null==d&&("string"==typeof e?(d=n,n=c):(d=n,n=e,e=c));
if(!1===d)d=g;
else if(!d)return this;
return 1===m&&(j=d,d=function(b){
return f().off(b),j.apply(this,arguments)
},d.guid=j.guid||(j.guid=f.guid++)),this.each(function(){
f.event.add(this,
b,d,n,e)
})
},one:function(b,c,e,f){
return this.on(b,c,e,f,1)
},off:function(b,e,n){
var d,m;
if(b&&b.preventDefault&&b.handleObj)return d=b.handleObj,f(b.delegateTarget).off(d.namespace?d.origType+"."+d.namespace:d.origType,d.selector,d.handler),this;
if("object"==typeof b){
for(m in b)this.off(m,e,b[m]);
return this
}if(!1===e||"function"==typeof e)n=e,e=c;
return!1===n&&(n=g),this.each(function(){
f.event.remove(this,b,n,e)
})
},bind:function(b,c,e){
return this.on(b,null,c,e)
},unbind:function(b,c){
return this.off(b,
null,c)
},live:function(b,c,e){
return f(this.context).on(b,this.selector,c,e),this
},die:function(b,c){
return f(this.context).off(b,this.selector||"**",c),this
},delegate:function(b,c,e,f){
return this.on(c,b,e,f)
},undelegate:function(b,c,e){
return 1===arguments.length?this.off(b,"**"):this.off(c,b||"**",e)
},trigger:function(b,c){
return this.each(function(){
f.event.trigger(b,c,this)
})
},triggerHandler:function(b,c){
if(this[0])return f.event.trigger(b,c,this[0],!0)
},toggle:function(b){
var c=arguments,e=
b.guid||f.guid++,d=0,m=function(e){
var n=(f._data(this,"lastToggle"+b.guid)||0)%d;
return f._data(this,"lastToggle"+b.guid,n+1),e.preventDefault(),c[n].apply(this,arguments)||!1
};
for(m.guid=e;
d<c.length;
)c[d++].guid=e;
return this.click(m)
},hover:function(b,c){
return this.mouseenter(b).mouseleave(c||b)
}
});
f.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),
function(b,c){
f.fn[c]=function(b,l){
return null==l&&(l=b,b=null),0<arguments.length?this.on(c,null,b,l):this.trigger(c)
};
Tc.test(c)&&(f.event.fixHooks[c]=f.event.keyHooks);
Uc.test(c)&&(f.event.fixHooks[c]=f.event.mouseHooks)
});
var Vc=b,F=function(b,c,e,f){
e=e||[];
c=c||U;
var d,m,g,j,q=c.nodeType;
if(!b||"string"!=typeof b)return e;
if(1!==q&&9!==q)return[];
g=Ha(c);
if(!g&&!f&&(d=Wc.exec(b)))if(j=d[1])if(9===q){
m=c.getElementById(j);
if(!m||!m.parentNode)return e;
if(m.id===j)return e.push(m),e
}else{
if(c.ownerDocument&&
(m=c.ownerDocument.getElementById(j))&&Sb(c,m)&&m.id===j)return e.push(m),e
}else{
if(d[2])return ma.apply(e,na.call(c.getElementsByTagName(b),0)),e;
if((j=d[3])&&Tb&&c.getElementsByClassName)return ma.apply(e,na.call(c.getElementsByClassName(j),0)),e
}return cb(b.replace(Ia,"$1"),c,e,f,g)
},sa=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===b
}
},Ub=function(b){
return function(c){
var e=c.nodeName.toLowerCase();
return("input"===e||"button"===e)&&c.type===b
}
},ha=function(b){
return V(function(c){
return c=
+c,V(function(e,f){
for(var d,m=b([],e.length,c),g=m.length;
g--;
)e[d=m[g]]&&(e[d]=!(f[d]=e[d]))
})
})
},Ja=function(b,c,e){
if(b===c)return e;
for(b=b.nextSibling;
b;
){
if(b===c)return-1;
b=b.nextSibling
}return 1
},La=function(b,c){
var e,f,d,m,g,j,q;
if(g=Vb[H][b])return c?0:g.slice(0);
g=b;
j=[];
for(q=K.preFilter;
g;
){
if(!e||(f=Xc.exec(g)))f&&(g=g.slice(f[0].length)),j.push(d=[]);
e=!1;
if(f=Yc.exec(g))d.push(e=new Wb(f.shift())),g=g.slice(e.length),e.type=f[0].replace(Ia," ");
for(m in K.filter)(f=Ka[m].exec(g))&&
(!q[m]||(f=q[m](f,U,!0)))&&(d.push(e=new Wb(f.shift())),g=g.slice(e.length),e.type=m,e.matches=f);
if(!e)break
}return c?g.length:g?F.error(b):Vb(b,j).slice(0)
},eb=function(b,c,e){
var f=c.dir,d=e&&"parentNode"===c.dir,m=Zc++;
return c.first?function(c,e,n){
for(;
c=c[f];
)if(d||1===c.nodeType)return b(c,e,n)
}:function(c,e,n){
if(n)for(;
c=c[f];
){
if((d||1===c.nodeType)&&b(c,e,n))return c
}else for(var x,g=ta+" "+m+" ",j=g+db;
c=c[f];
)if(d||1===c.nodeType){
if((x=c[H])===j)return c.sizset;
if("string"==typeof x&&
0===x.indexOf(g)){
if(c.sizset)return c
}else{
c[H]=j;
if(b(c,e,n))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},fb=function(b){
return 1<b.length?function(c,e,f){
for(var d=b.length;
d--;
)if(!b[d](c,e,f))return!1;
return!0
}:b[0]
},Ma=function(b,c,e,f,d){
for(var m,g=[],j=0,q=b.length,s=null!=c;
j<q;
j++)if(m=b[j])if(!e||e(m,f,d))g.push(m),s&&c.push(j);
return g
},gb=function(b,c,e,f,d,m){
return f&&!f[H]&&(f=gb(f)),d&&!d[H]&&(d=gb(d,m)),V(function(m,g,j,q){
if(!m||!d){
var s,t,p=[],M=[],y=g.length;
if(!(t=m)){
t=c||"*";
var r=
j.nodeType?[j]:j,u=[];
s=0;
for(var D=r.length;
s<D;
s++)F(t,r[s],u,m);
t=u
}r=b&&(m||!c)?Ma(t,p,b,j,q):t;
u=e?d||(m?b:y||f)?[]:g:r;
e&&e(r,u,j,q);
if(f){
t=Ma(u,M);
f(t,[],j,q);
for(j=t.length;
j--;
)if(s=t[j])u[M[j]]=!(r[M[j]]=s)
}if(m)for(j=b&&u.length;
j--;
){
if(s=u[j])m[p[j]]=!(g[p[j]]=s)
}else u=Ma(u===g?u.splice(y,u.length):u),d?d(null,g,u,q):ma.apply(g,u)
}
})
},hb=function(b){
var c,e,f,d=b.length,m=K.relative[b[0].type];
e=m||K.relative[" "];
for(var g=m?1:0,j=eb(function(b){
return b===c
},e,!0),q=eb(function(b){
return-1<
Xb.call(c,b)
},e,!0),s=[function(b,l,e){
return!m&&(e||l!==Na)||((c=l).nodeType?j(b,l,e):q(b,l,e))
}];
g<d;
g++)if(e=K.relative[b[g].type])s=[eb(fb(s),e)];
else{
e=K.filter[b[g].type].apply(null,b[g].matches);
if(e[H]){
for(f=++g;
f<d&&!K.relative[b[f].type];
f++);
return gb(1<g&&fb(s),1<g&&b.slice(0,g-1).join("").replace(Ia,"$1"),e,g<f&&hb(b.slice(g,f)),f<d&&hb(b=b.slice(f)),f<d&&b.join(""))
}s.push(e)
}return fb(s)
},cb=function(b,c,e,f,d){
var m,g,j,q,s=La(b);
if(!f&&1===s.length){
g=s[0]=s[0].slice(0);
if(2<g.length&&
"ID"===(j=g[0]).type&&9===c.nodeType&&!d&&K.relative[g[1].type]){
c=K.find.ID(j.matches[0].replace(ia,""),c,d)[0];
if(!c)return e;
b=b.slice(g.shift().length)
}for(m=Ka.POS.test(b)?-1:g.length-1;
0<=m;
m--){
j=g[m];
if(K.relative[q=j.type])break;
if(q=K.find[q])if(f=q(j.matches[0].replace(ia,""),ib.test(g[0].type)&&c.parentNode||c,d)){
g.splice(m,1);
b=f.length&&g.join("");
if(!b)return ma.apply(e,na.call(f,0)),e;
break
}
}
}return jb(b,s)(f,c,d,e,ib.test(b)),e
},Yb=function(){

},db,kb,K,Oa,Ha,Sb,jb,lb,ua,Na,Zb=!0,
H=("sizcache"+Math.random()).replace(".",""),Wb=String,U=Vc.document,T=U.documentElement,ta=0,Zc=0,$c=[].pop,ma=[].push,na=[].slice,Xb=[].indexOf||function(b){
for(var c=0,e=this.length;
c<e;
c++)if(this[c]===b)return c;
return-1
},V=function(b,c){
return b[H]=null==c||c,b
},mb=function(){
var b={

},c=[];
return V(function(e,f){
return c.push(e)>K.cacheLength&&delete b[c.shift()],b[e]=f
},b)
},$b=mb(),Vb=mb(),ac=mb(),bc="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",nb=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+bc+")|[^:]|\\\\.)*|.*))\\)|)",Ia=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Xc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,Yc=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,ad=RegExp(nb),Wc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,ib=/[\x20\t\r\n\f]*[+~]/,bd=/h\d/i,cd=/input|select|textarea|button/i,ia=/\\(?!\\)/g,
Ka={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+bc),PSEUDO:RegExp("^"+nb),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
"i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)","i")
},aa=function(b){
var c=U.createElement("div");
try{
return b(c)
}catch(e){
return!1
}finally{

}
},dd=aa(function(b){
return b.appendChild(U.createComment("")),!b.getElementsByTagName("*").length
}),ed=aa(function(b){
return b.innerHTML="<a href='#'></a>",b.firstChild&&"undefined"!==typeof b.firstChild.getAttribute&&"#"===b.firstChild.getAttribute("href")
}),
fd=aa(function(b){
b.innerHTML="<select></select>";
b=typeof b.lastChild.getAttribute("multiple");
return"boolean"!==b&&"string"!==b
}),Tb=aa(function(b){
return b.innerHTML="<div class='hidden e'></div><div class='hidden'></div>",!b.getElementsByClassName||!b.getElementsByClassName("e").length?!1:(b.lastChild.className="e",2===b.getElementsByClassName("e").length)
}),gd=aa(function(b){
b.id=H+0;
b.innerHTML="<a name='"+H+"'></a><div name='"+H+"'></div>";
T.insertBefore(b,T.firstChild);
var c=U.getElementsByName&&
U.getElementsByName(H).length===2+U.getElementsByName(H+0).length;
return kb=!U.getElementById(H),T.removeChild(b),c
});
try{
na.call(T.childNodes,0)[0].nodeType
}catch(Qd){
na=function(b){
for(var c,e=[];
c=this[b];
b++)e.push(c);
return e
}
}F.matches=function(b,c){
return F(b,null,null,c)
};
F.matchesSelector=function(b,c){
return 0<F(c,null,null,[b]).length
};
Oa=F.getText=function(b){
var c,e="",f=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)e+=Oa(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[f];
f++)e+=Oa(c);
return e
};
Ha=F.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Sb=F.contains=T.contains?function(b,c){
var e=9===b.nodeType?b.documentElement:b,f=c&&c.parentNode;
return b===f||!(!f||!(1===f.nodeType&&e.contains&&e.contains(f)))
}:T.compareDocumentPosition?function(b,c){
return c&&!!(b.compareDocumentPosition(c)&16)
}:function(b,c){
for(;
c=c.parentNode;
)if(c===b)return!0;

return!1
};
F.attr=function(b,c){
var e,f=Ha(b);
return f||(c=c.toLowerCase()),(e=K.attrHandle[c])?e(b):f||fd?b.getAttribute(c):(e=b.getAttributeNode(c),e?"boolean"==typeof b[c]?b[c]?c:null:e.specified?e.value:null:null)
};
K=F.selectors={
cacheLength:50,createPseudo:V,match:Ka,attrHandle:ed?{

}:{
href:function(b){
return b.getAttribute("href",2)
},type:function(b){
return b.getAttribute("type")
}
},find:{
ID:kb?function(b,c,e){
if("undefined"!==typeof c.getElementById&&!e)return(b=c.getElementById(b))&&b.parentNode?
[b]:[]
}:function(b,c,e){
if("undefined"!==typeof c.getElementById&&!e)return(c=c.getElementById(b))?c.id===b||"undefined"!==typeof c.getAttributeNode&&c.getAttributeNode("id").value===b?[c]:void 0:[]
},TAG:dd?function(b,c){
if("undefined"!==typeof c.getElementsByTagName)return c.getElementsByTagName(b)
}:function(b,c){
var e=c.getElementsByTagName(b);
if("*"===b){
for(var f,d=[],m=0;
f=e[m];
m++)1===f.nodeType&&d.push(f);
return d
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
return b[1]=b[1].replace(ia,""),b[3]=(b[4]||b[5]||"").replace(ia,""),"~="===b[2]&&(b[3]=" "+b[3]+" "),b.slice(0,4)
},CHILD:function(b){
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||F.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&F.error(b[0]),b
},PSEUDO:function(b){
var c,e;
if(Ka.CHILD.test(b[0]))return null;
if(b[3])b[2]=b[3];
else if(c=b[4])ad.test(c)&&(e=La(c,!0))&&(e=c.indexOf(")",c.length-e)-c.length)&&(c=c.slice(0,e),b[0]=b[0].slice(0,e)),b[2]=c;
return b.slice(0,3)
}
},filter:{
ID:kb?function(b){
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
var c=$b[H][b];
return c||(c=$b(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
return c.test(b.className||"undefined"!==typeof b.getAttribute&&b.getAttribute("class")||"")
}
},ATTR:function(b,c,e){
return function(f){
f=F.attr(f,b);
return null==f?"!="===c:c?(f+="","="===
c?f===e:"!="===c?f!==e:"^="===c?e&&0===f.indexOf(e):"*="===c?e&&-1<f.indexOf(e):"$="===c?e&&f.substr(f.length-e.length)===e:"~="===c?-1<(" "+f+" ").indexOf(e):"|="===c?f===e||f.substr(0,e.length+1)===e+"-":!1):!0
}
},CHILD:function(b,c,e,f){
return"nth"===b?function(b){
var l,c;
l=b.parentNode;
if(1===e&&0===f)return!0;
if(l){
c=0;
for(l=l.firstChild;
l&&!(1===l.nodeType&&(c++,b===l));
l=l.nextSibling);

}return c-=f,c===e||0===c%e&&0<=c/e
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
var e,f=K.pseudos[b]||K.setFilters[b.toLowerCase()]||F.error("unsupported pseudo: "+b);
return f[H]?f(c):1<f.length?(e=[b,b,"",c],K.setFilters.hasOwnProperty(b.toLowerCase())?V(function(b,l){
for(var e,d=f(b,c),n=d.length;
n--;
)e=Xb.call(b,d[n]),b[e]=!(l[e]=d[n])
}):function(b){
return f(b,0,e)
}):f
}
},pseudos:{
not:V(function(b){
var c=[],e=[],f=jb(b.replace(Ia,"$1"));

return f[H]?V(function(b,c,l,e){
e=f(b,null,e,[]);
for(var d=b.length;
d--;
)if(l=e[d])b[d]=!(c[d]=l)
}):function(b,l,d){
return c[0]=b,f(c,null,d,e),!e.pop()
}
}),has:V(function(b){
return function(c){
return 0<F(b,c).length
}
}),contains:V(function(b){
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
return bd.test(b.nodeName)
},text:function(b){
var c,e;
return"input"===b.nodeName.toLowerCase()&&"text"===(c=b.type)&&(null==(e=b.getAttribute("type"))||e.toLowerCase()===c)
},radio:sa("radio"),checkbox:sa("checkbox"),
file:sa("file"),password:sa("password"),image:sa("image"),submit:Ub("submit"),reset:Ub("reset"),button:function(b){
var c=b.nodeName.toLowerCase();
return"input"===c&&"button"===b.type||"button"===c
},input:function(b){
return cd.test(b.nodeName)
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
c,e){
return[0>e?e+c:e]
}),even:ha(function(b,c){
for(var e=0;
e<c;
e+=2)b.push(e);
return b
}),odd:ha(function(b,c){
for(var e=1;
e<c;
e+=2)b.push(e);
return b
}),lt:ha(function(b,c,e){
for(c=0>e?e+c:e;
0<=--c;
)b.push(c);
return b
}),gt:ha(function(b,c,e){
for(e=0>e?e+c:e;
++e<c;
)b.push(e);
return b
})
}
};
lb=T.compareDocumentPosition?function(b,c){
return b===c?(ua=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return ua=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var e,f,d=[],m=[];
e=b.parentNode;
f=c.parentNode;
var g=e;
if(e===f)return Ja(b,c);
if(!e)return-1;
if(!f)return 1;
for(;
g;
)d.unshift(g),g=g.parentNode;
for(g=f;
g;
)m.unshift(g),g=g.parentNode;
e=d.length;
f=m.length;
for(g=0;
g<e&&g<f;
g++)if(d[g]!==m[g])return Ja(d[g],m[g]);
return g===e?Ja(b,m[g],-1):Ja(d[g],c,1)
};
[0,0].sort(lb);
Zb=!ua;
F.uniqueSort=function(b){
var c,e=1;
ua=Zb;
b.sort(lb);
if(ua)for(;
c=b[e];
e++)c===b[e-1]&&b.splice(e--,1);

return b
};
F.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
jb=F.compile=function(b,c){
var e,f=[],d=[],m=ac[H][b];
if(!m){
c||(c=La(b));
for(e=c.length;
e--;
)m=hb(c[e]),m[H]?f.push(m):d.push(m);
var g=0<f.length,j=0<d.length,q=function(b,c,e,l,n){
var m,x,s=[],t=0,p="0",y=b&&[],M=null!=n,r=Na,u=b||j&&K.find.TAG("*",n&&c.parentNode||c),D=ta+=null==r?1:Math.E;
for(M&&(Na=c!==U&&c,db=q.el);
null!=(n=u[p]);
p++){
if(j&&n){
for(m=0;
x=d[m];
m++)if(x(n,c,e)){
l.push(n);
break
}M&&(ta=D,db=
++q.el)
}g&&((n=!x&&n)&&t--,b&&y.push(n))
}t+=p;
if(g&&p!==t){
for(m=0;
x=f[m];
m++)x(y,s,c,e);
if(b){
if(0<t)for(;
p--;
)!y[p]&&!s[p]&&(s[p]=$c.call(l));
s=Ma(s)
}ma.apply(l,s);
M&&!b&&0<s.length&&1<t+f.length&&F.uniqueSort(l)
}return M&&(ta=D,Na=r),y
};
e=(q.el=0,g?V(q):q);
m=ac(b,e)
}return m
};
if(U.querySelectorAll){
var cc,hd=cb,id=/'|\\/g,jd=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,W=[":focus"],Pa=[":active",":focus"],Qa=T.matchesSelector||T.mozMatchesSelector||T.webkitMatchesSelector||T.oMatchesSelector||
T.msMatchesSelector;
aa(function(b){
b.innerHTML="<select><option selected=''></option></select>";
b.querySelectorAll("[selected]").length||W.push("\\[[\\x20\\t\\r\\n\\f]*(?:checked|disabled|ismap|multiple|readonly|selected|value)");
b.querySelectorAll(":checked").length||W.push(":checked")
});
aa(function(b){
b.innerHTML="<p test=''></p>";
b.querySelectorAll("[test^='']").length&&W.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:\"\"|'')");
b.innerHTML="<input type='hidden'/>";
b.querySelectorAll(":enabled").length||W.push(":enabled",
":disabled")
});
W=RegExp(W.join("|"));
cb=function(b,c,e,f,d){
if(!f&&!d&&(!W||!W.test(b))){
var m,g,j=!0,q=H;
g=c;
m=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
m=La(b);
(j=c.getAttribute("id"))?q=j.replace(id,"\\$&"):c.setAttribute("id",q);
q="[id='"+q+"'] ";
for(g=m.length;
g--;
)m[g]=q+m[g].join("");
g=ib.test(b)&&c.parentNode||c;
m=m.join(",")
}if(m)try{
return ma.apply(e,na.call(g.querySelectorAll(m),0)),e
}catch(s){

}finally{
j||c.removeAttribute("id")
}
}return hd(b,c,e,f,d)
};
Qa&&
(aa(function(b){
cc=Qa.call(b,"div");
try{
Qa.call(b,"[test!='']:sizzle"),Pa.push("!=",nb)
}catch(c){

}
}),Pa=RegExp(Pa.join("|")),F.matchesSelector=function(b,c){
c=c.replace(jd,"='$1']");
if(!Ha(b)&&!Pa.test(c)&&(!W||!W.test(c)))try{
var e=Qa.call(b,c);
if(e||cc||b.document&&11!==b.document.nodeType)return e
}catch(f){

}return 0<F(c,null,null,[b]).length
})
}K.pseudos.nth=K.pseudos.eq;
K.filters=Yb.prototype=K.pseudos;
K.setFilters=new Yb;
F.attr=f.attr;
f.find=F;
f.expr=F.selectors;
f.expr[":"]=f.expr.pseudos;
f.unique=
F.uniqueSort;
f.text=F.getText;
f.isXMLDoc=F.isXML;
f.contains=F.contains;
var kd=/Until$/,ld=/^(?:parents|prev(?:Until|All))/,uc=/^.[^:#\[\.,]*$/,dc=f.expr.match.needsContext,md={
children:!0,contents:!0,next:!0,prev:!0
};
f.fn.extend({
find:function(b){
var c,e,d,m,g,j,q=this;
if("string"!=typeof b)return f(b).filter(function(){
c=0;
for(e=q.length;
c<e;
c++)if(f.contains(q[c],this))return!0
});
j=this.pushStack("","find",b);
c=0;
for(e=this.length;
c<e;
c++)if(d=j.length,f.find(b,this[c],j),0<c)for(m=d;
m<j.length;
m++)for(g=
0;
g<d;
g++)if(j[g]===j[m]){
j.splice(m--,1);
break
}return j
},has:function(b){
var c,e=f(b,this),d=e.length;
return this.filter(function(){
for(c=0;
c<d;
c++)if(f.contains(this,e[c]))return!0
})
},not:function(b){
return this.pushStack(e(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(e(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?dc.test(b)?0<=f(b,this.context).index(this[0]):0<f.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var e,d=0,m=this.length,
g=[],j=dc.test(b)||"string"!=typeof b?f(b,c||this.context):0;
d<m;
d++)for(e=this[d];
e&&e.ownerDocument&&e!==c&&11!==e.nodeType;
){
if(j?-1<j.index(e):f.find.matchesSelector(e,b)){
g.push(e);
break
}e=e.parentNode
}return g=1<g.length?f.unique(g):g,this.pushStack(g,"closest",b)
},index:function(b){
return b?"string"==typeof b?f.inArray(this[0],f(b)):f.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var e="string"==typeof b?f(b,c):f.makeArray(b&&b.nodeType?
[b]:b),d=f.merge(this.get(),e);
return this.pushStack(r(e[0])||r(d[0])?d:f.unique(d))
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
},parentsUntil:function(b,c,e){
return f.dir(b,"parentNode",e)
},next:function(b){
return u(b,"nextSibling")
},prev:function(b){
return u(b,"previousSibling")
},nextAll:function(b){
return f.dir(b,
"nextSibling")
},prevAll:function(b){
return f.dir(b,"previousSibling")
},nextUntil:function(b,c,e){
return f.dir(b,"nextSibling",e)
},prevUntil:function(b,c,e){
return f.dir(b,"previousSibling",e)
},siblings:function(b){
return f.sibling((b.parentNode||{

}).firstChild,b)
},children:function(b){
return f.sibling(b.firstChild)
},contents:function(b){
return f.nodeName(b,"iframe")?b.contentDocument||b.contentWindow.document:f.merge([],b.childNodes)
}
},function(b,c){
f.fn[b]=function(e,d){
var m=f.map(this,c,e);
return kd.test(b)||
(d=e),d&&"string"==typeof d&&(m=f.filter(d,m)),m=1<this.length&&!md[b]?f.unique(m):m,1<this.length&&ld.test(b)&&(m=m.reverse()),this.pushStack(m,b,X.call(arguments).join(","))
}
});
f.extend({
filter:function(b,c,e){
return e&&(b=":not("+b+")"),1===c.length?f.find.matchesSelector(c[0],b)?[c[0]]:[]:f.find.matches(b,c)
},dir:function(b,e,d){
var m=[];
for(b=b[e];
b&&9!==b.nodeType&&(d===c||1!==b.nodeType||!f(b).is(d));
)1===b.nodeType&&m.push(b),b=b[e];
return m
},sibling:function(b,c){
for(var e=[];
b;
b=b.nextSibling)1===
b.nodeType&&b!==c&&e.push(b);
return e
}
});
var ub="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",nd=/ jQuery\d+="(?:null|\d+)"/g,ob=/^\s+/,ec=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,fc=/<([\w:]+)/,od=/<tbody/i,pd=/<|&#?\w+;
/,qd=/<(?:script|style|link)/i,rd=/<(?:script|object|embed|option|style)/i,pb=RegExp("<(?:"+ub+")[\\s/>]","i"),vb=/^(?:checkbox|radio)$/,
gc=/checked\s*(?:[^=]|=\s*.checked.)/i,sd=/\/(java|ecma)script/i,td=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,S={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},hc=m(z),qb=hc.appendChild(z.createElement("div"));
S.optgroup=
S.option;
S.tbody=S.tfoot=S.colgroup=S.caption=S.thead;
S.th=S.td;
f.support.htmlSerialize||(S._default=[1,"X<div>","</div>"]);
f.fn.extend({
text:function(b){
return f.access(this,function(b){
return b===c?f.text(this):this.empty().append((this[0]&&this[0].ownerDocument||z).createTextNode(b))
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
var c=f(this),e=c.contents();
e.length?e.wrapAll(b):c.append(b)
})
},wrap:function(b){
var c=f.isFunction(b);
return this.each(function(e){
f(this).wrapAll(c?b.call(this,e):b)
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
if(!r(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this)
});
if(arguments.length){
var b=f.clean(arguments);
return this.pushStack(f.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!r(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this.nextSibling)
});
if(arguments.length){
var b=f.clean(arguments);
return this.pushStack(f.merge(this,b),"after",this.selector)
}
},remove:function(b,c){
for(var e,d=0;
null!=(e=this[d]);
d++)if(!b||f.filter(b,[e]).length)!c&&1===e.nodeType&&(f.cleanData(e.getElementsByTagName("*")),f.cleanData([e])),e.parentNode&&e.parentNode.removeChild(e);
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
var e=this[0]||{

},l=0,d=this.length;
if(b===c)return 1===e.nodeType?e.innerHTML.replace(nd,""):c;
if("string"==typeof b&&!qd.test(b)&&(f.support.htmlSerialize||!pb.test(b))&&(f.support.leadingWhitespace||!ob.test(b))&&
!S[(fc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(ec,"<$1></$2>");
try{
for(;
l<d;
l++)e=this[l]||{

},1===e.nodeType&&(f.cleanData(e.getElementsByTagName("*")),e.innerHTML=b);
e=0
}catch(m){

}
}e&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return r(this[0])?this.length?this.pushStack(f(f.isFunction(b)?b():b),"replaceWith",b):this:f.isFunction(b)?this.each(function(c){
var e=f(this),d=e.html();
e.replaceWith(b.call(this,c,d))
}):("string"!=typeof b&&(b=f(b).detach()),this.each(function(){
var c=
this.nextSibling,e=this.parentNode;
f(this).remove();
c?f(c).before(b):f(e).append(b)
}))
},detach:function(b){
return this.remove(b,!0)
},domManip:function(b,e,d){
b=[].concat.apply([],b);
var m,g,j,q=0,s=b[0],t=[],p=this.length;
if(!f.support.checkClone&&1<p&&"string"==typeof s&&gc.test(s))return this.each(function(){
f(this).domManip(b,e,d)
});
if(f.isFunction(s))return this.each(function(m){
var g=f(this);
b[0]=s.call(this,m,e?g.html():c);
g.domManip(b,e,d)
});
if(this[0]){
m=f.buildFragment(b,this,t);
j=m.fragment;

g=j.firstChild;
1===j.childNodes.length&&(j=g);
if(g){
e=e&&f.nodeName(g,"tr");
for(m=m.cacheable||p-1;
q<p;
q++)d.call(e&&f.nodeName(this[q],"table")?this[q].getElementsByTagName("tbody")[0]||this[q].appendChild(this[q].ownerDocument.createElement("tbody")):this[q],q===m?j:f.clone(j,!0,!0))
}j=g=null;
t.length&&f.each(t,function(b,c){
c.src?f.ajax?f.ajax({
url:c.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):f.error("no ajax"):f.globalEval((c.text||c.textContent||c.innerHTML||"").replace(td,
""));
c.parentNode&&c.parentNode.removeChild(c)
})
}return this
}
});
f.buildFragment=function(b,e,d){
var m,g,j,q=b[0];
return e=e||z,e=!e.nodeType&&e[0]||e,e=e.ownerDocument||e,1===b.length&&"string"==typeof q&&512>q.length&&e===z&&"<"===q.charAt(0)&&!rd.test(q)&&(f.support.checkClone||!gc.test(q))&&(f.support.html5Clone||!pb.test(q))&&(g=!0,m=f.fragments[q],j=m!==c),m||(m=e.createDocumentFragment(),f.clean(b,e,m,d),g&&(f.fragments[q]=j&&m)),{
fragment:m,cacheable:g
}
};
f.fragments={

};
f.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
f.fn[b]=function(e){
var d,m=0,g=[];
e=f(e);
var j=e.length;
d=1===this.length&&this[0].parentNode;
if((null==d||d&&11===d.nodeType&&1===d.childNodes.length)&&1===j)return e[c](this[0]),this;
for(;
m<j;
m++)d=(0<m?this.clone(!0):this).get(),f(e[m])[c](d),g=g.concat(d);
return this.pushStack(g,b,e.selector)
}
});
f.extend({
clone:function(b,c,e){
var d,m,g,j;
f.support.html5Clone||f.isXMLDoc(b)||!pb.test("<"+b.nodeName+
">")?j=b.cloneNode(!0):(qb.innerHTML=b.outerHTML,qb.removeChild(j=qb.firstChild));
if((!f.support.noCloneEvent||!f.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!f.isXMLDoc(b)){
s(b,j);
d=t(b);
m=t(j);
for(g=0;
d[g];
++g)m[g]&&s(d[g],m[g])
}if(c&&(q(b,j),e)){
d=t(b);
m=t(j);
for(g=0;
d[g];
++g)q(d[g],m[g])
}return j
},clean:function(b,c,e,d){
var g,j,q,s,t,p,r,u=c===z&&hc,D=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=z;
for(g=0;
null!=(q=b[g]);
g++)if("number"==typeof q&&(q+=""),q){
if("string"==
typeof q)if(pd.test(q)){
u=u||m(c);
p=c.createElement("div");
u.appendChild(p);
q=q.replace(ec,"<$1></$2>");
j=(fc.exec(q)||["",""])[1].toLowerCase();
s=S[j]||S._default;
t=s[0];
for(p.innerHTML=s[1]+q+s[2];
t--;
)p=p.lastChild;
if(!f.support.tbody){
t=od.test(q);
s="table"===j&&!t?p.firstChild&&p.firstChild.childNodes:"<table>"===s[1]&&!t?p.childNodes:[];
for(j=s.length-1;
0<=j;
--j)f.nodeName(s[j],"tbody")&&!s[j].childNodes.length&&s[j].parentNode.removeChild(s[j])
}!f.support.leadingWhitespace&&ob.test(q)&&p.insertBefore(c.createTextNode(ob.exec(q)[0]),
p.firstChild);
q=p.childNodes;
p.parentNode.removeChild(p)
}else q=c.createTextNode(q);
q.nodeType?D.push(q):f.merge(D,q)
}p&&(q=p=u=null);
if(!f.support.appendChecked)for(g=0;
null!=(q=D[g]);
g++)f.nodeName(q,"input")?y(q):"undefined"!=typeof q.getElementsByTagName&&f.grep(q.getElementsByTagName("input"),y);
if(e){
b=function(b){
if(!b.type||sd.test(b.type))return d?d.push(b.parentNode?b.parentNode.removeChild(b):b):e.appendChild(b)
};
for(g=0;
null!=(q=D[g]);
g++)if(!f.nodeName(q,"script")||!b(q))e.appendChild(q),
"undefined"!=typeof q.getElementsByTagName&&(r=f.grep(f.merge([],q.getElementsByTagName("script")),b),D.splice.apply(D,[g+1,0].concat(r)),g+=r.length)
}return D
},cleanData:function(b,c){
for(var e,d,m,g,j=0,q=f.expando,s=f.cache,t=f.support.deleteExpando,p=f.event.special;
null!=(m=b[j]);
j++)if(c||f.acceptData(m))if(e=(d=m[q])&&s[d]){
if(e.events)for(g in e.events)p[g]?f.event.remove(m,g):f.removeEvent(m,g,e.handle);
s[d]&&(delete s[d],t?delete m[q]:m.removeAttribute?m.removeAttribute(q):m[q]=null,f.deletedIds.push(d))
}
}
});

var Ra,ba;
f.uaMatch=function(b){
b=b.toLowerCase();
b=/(chrome)[ \/]([\w.]+)/.exec(b)||/(webkit)[ \/]([\w.]+)/.exec(b)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(b)||/(msie) ([\w.]+)/.exec(b)||0>b.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(b)||[];
return{
browser:b[1]||"",version:b[2]||"0"
}
};
Ra=f.uaMatch(zc.userAgent);
ba={

};
Ra.browser&&(ba[Ra.browser]=!0,ba.version=Ra.version);
ba.chrome?ba.webkit=!0:ba.webkit&&(ba.safari=!0);
f.browser=ba;
f.sub=function(){
function b(c,e){
return new b.fn.init(c,
e)
}f.extend(!0,b,this);
b.superclass=this;
b.fn=b.prototype=this();
b.fn.constructor=b;
b.sub=this.sub;
b.fn.init=function(e,d){
return d&&d instanceof f&&!(d instanceof b)&&(d=b(d)),f.fn.init.call(this,e,d,c)
};
b.fn.init.prototype=b.fn;
var c=b(z);
return b
};
var N,ka,la,rb=/alpha\([^)]*\)/i,ud=/opacity=([^)]*)/,vd=/^(top|right|bottom|left)$/,wd=/^(none|table(?!-c[ea]).+)/,ic=/^margin/,vc=RegExp("^("+Ba+")(.*)$","i"),va=RegExp("^("+Ba+")(?!px)[a-z%]+$","i"),xd=RegExp("^([-+])=("+Ba+")","i"),Wa={

},yd={
position:"absolute",
visibility:"hidden",display:"block"
},jc={
letterSpacing:0,fontWeight:400
},da=["Top","Right","Bottom","Left"],wb=["Webkit","O","Moz","ms"],zd=f.fn.toggle;
f.fn.extend({
css:function(b,e){
return f.access(this,function(b,e,l){
return l!==c?f.style(b,e,l):f.css(b,e)
},b,e,1<arguments.length)
},show:function(){
return J(this,!0)
},hide:function(){
return J(this)
},toggle:function(b,c){
var e="boolean"==typeof b;
return f.isFunction(b)&&f.isFunction(c)?zd.apply(this,arguments):this.each(function(){
(e?b:I(this))?f(this).show():
f(this).hide()
})
}
});
f.extend({
cssHooks:{
opacity:{
get:function(b,c){
if(c){
var e=N(b,"opacity");
return""===e?"1":e
}
}
}
},cssNumber:{
fillOpacity:!0,fontWeight:!0,lineHeight:!0,opacity:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0
},cssProps:{
"float":f.support.cssFloat?"cssFloat":"styleFloat"
},style:function(b,e,d,m){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var g,j,q,s=f.camelCase(e),t=b.style;
e=f.cssProps[s]||(f.cssProps[s]=D(t,s));
q=f.cssHooks[e]||f.cssHooks[s];
if(d===c)return q&&"get"in q&&(g=q.get(b,
!1,m))!==c?g:t[e];
j=typeof d;
"string"===j&&(g=xd.exec(d))&&(d=(g[1]+1)*g[2]+parseFloat(f.css(b,e)),j="number");
if(!(null==d||"number"===j&&isNaN(d)))if("number"===j&&!f.cssNumber[s]&&(d+="px"),!q||!("set"in q)||(d=q.set(b,d,m))!==c)try{
t[e]=d
}catch(p){

}
}
},css:function(b,e,d,m){
var g,j,q,s=f.camelCase(e);
return e=f.cssProps[s]||(f.cssProps[s]=D(b.style,s)),q=f.cssHooks[e]||f.cssHooks[s],q&&"get"in q&&(g=q.get(b,!0,m)),g===c&&(g=N(b,e)),"normal"===g&&e in jc&&(g=jc[e]),d||m!==c?(j=parseFloat(g),d||
f.isNumeric(j)?j||0:g):g
},swap:function(b,c,e){
var f,d={

};
for(f in c)d[f]=b.style[f],b.style[f]=c[f];
e=e.call(b);
for(f in c)b.style[f]=d[f];
return e
}
});
b.getComputedStyle?N=function(c,e){
var d,m,g,j,q=b.getComputedStyle(c,null),s=c.style;
return q&&(d=q[e],""===d&&!f.contains(c.ownerDocument,c)&&(d=f.style(c,e)),va.test(d)&&ic.test(e)&&(m=s.width,g=s.minWidth,j=s.maxWidth,s.minWidth=s.maxWidth=s.width=d,d=q.width,s.width=m,s.minWidth=g,s.maxWidth=j)),d
}:z.documentElement.currentStyle&&(N=function(b,
c){
var e,f,d=b.currentStyle&&b.currentStyle[c],m=b.style;
return null==d&&m&&m[c]&&(d=m[c]),va.test(d)&&!vd.test(c)&&(e=m.left,f=b.runtimeStyle&&b.runtimeStyle.left,f&&(b.runtimeStyle.left=b.currentStyle.left),m.left="fontSize"===c?"1em":d,d=m.pixelLeft+"px",m.left=e,f&&(b.runtimeStyle.left=f)),""===d?"auto":d
});
f.each(["height","width"],function(b,c){
f.cssHooks[c]={
get:function(b,e,l){
if(e)return 0===b.offsetWidth&&wd.test(N(b,"display"))?f.swap(b,yd,function(){
return Y(b,c,l)
}):Y(b,c,l)
},set:function(b,
e,l){
return A(b,e,l?B(b,c,l,f.support.boxSizing&&"border-box"===f.css(b,"boxSizing")):0)
}
}
});
f.support.opacity||(f.cssHooks.opacity={
get:function(b,c){
return ud.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var e=b.style,d=b.currentStyle,m=f.isNumeric(c)?"alpha(opacity="+100*c+")":"",g=d&&d.filter||e.filter||"";
e.zoom=1;
if(!(1<=c&&""===f.trim(g.replace(rb,""))&&e.removeAttribute&&(e.removeAttribute("filter"),d&&!d.filter)))e.filter=
rb.test(g)?g.replace(rb,m):g+" "+m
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
get:function(b,e){
if(e){
var l=N(b,c);
return va.test(l)?f(b).position()[c]+"px":l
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
expand:function(e){
var f="string"==typeof e?e.split(" "):[e],d={

};
for(e=0;
4>e;
e++)d[b+da[e]+c]=f[e]||f[e-2]||f[0];
return d
}
};
ic.test(b)||(f.cssHooks[b+c].set=A)
});
var Ad=/%20/g,wc=/\[\]$/,kc=/\r?\n/g,Bd=/^(?:color|date|datetime|datetime-local|email|hidden|month|number|password|range|search|tel|text|time|url|week)$/i,
Cd=/^(?:select|textarea)/i;
f.fn.extend({
serialize:function(){
return f.param(this.serializeArray())
},serializeArray:function(){
return this.map(function(){
return this.elements?f.makeArray(this.elements):this
}).filter(function(){
return this.name&&!this.disabled&&(this.checked||Cd.test(this.nodeName)||Bd.test(this.type))
}).map(function(b,c){
var e=f(this).val();
return null==e?null:f.isArray(e)?f.map(e,function(b){
return{
name:c.name,value:b.replace(kc,"\r\n")
}
}):{
name:c.name,value:e.replace(kc,"\r\n")
}
}).get()
}
});

f.param=function(b,e){
var d,m=[],g=function(b,c){
c=f.isFunction(c)?c():null==c?"":c;
m[m.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
e===c&&(e=f.ajaxSettings&&f.ajaxSettings.traditional);
if(f.isArray(b)||b.jquery&&!f.isPlainObject(b))f.each(b,function(){
g(this.name,this.value)
});
else for(d in b)E(d,b[d],e,g);
return m.join("&").replace(Ad,"+")
};
var oa,ja,Dd=/#.*$/,Ed=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Fd=/^(?:GET|HEAD)$/,Gd=/^\/\//,lc=/\?/,Hd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Id=/([?&])_=[^&]*/,mc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,nc=f.fn.load,Xa={

},oc={

},pc=["*/"]+["*"];
try{
ja=yc.href
}catch(Rd){
ja=z.createElement("a"),ja.href="",ja=ja.href
}oa=mc.exec(ja.toLowerCase())||[];
f.fn.load=function(b,e,d){
if("string"!=typeof b&&nc)return nc.apply(this,arguments);
if(!this.length)return this;
var m,g,j,q=this,s=b.indexOf(" ");
return 0<=s&&(m=b.slice(s,b.length),b=b.slice(0,s)),f.isFunction(e)?(d=e,e=c):e&&"object"==typeof e&&(g="POST"),f.ajax({
url:b,type:g,dataType:"html",
data:e,complete:function(b,c){
d&&q.each(d,j||[b.responseText,c,b])
}
}).done(function(b){
j=arguments;
q.html(m?f("<div>").append(b.replace(Hd,"")).find(m):b)
}),this
};
f.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
f.fn[c]=function(b){
return this.on(c,b)
}
});
f.each(["get","post"],function(b,e){
f[e]=function(b,l,d,m){
return f.isFunction(l)&&(m=m||d,d=l,l=c),f.ajax({
type:e,url:b,data:l,success:d,dataType:m
})
}
});
f.extend({
getScript:function(b,e){
return f.get(b,
c,e,"script")
},getJSON:function(b,c,e){
return f.get(b,c,e,"json")
},ajaxSetup:function(b,c){
return c?yb(b,f.ajaxSettings):(c=b,b=f.ajaxSettings),yb(b,c),b
},ajaxSettings:{
url:ja,isLocal:/^(?:about|app|app\-storage|.+\-extension|file|res|widget):$/.test(oa[1]),global:!0,type:"GET",contentType:"application/x-www-form-urlencoded;
 charset=UTF-8",processData:!0,async:!0,accepts:{
xml:"application/xml, text/xml",html:"text/html",text:"text/plain",json:"application/json, text/javascript","*":pc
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
},ajaxPrefilter:xb(Xa),ajaxTransport:xb(oc),ajax:function(b,e){
function d(b,e,l,j){
var n,t,x,y,M,P=e;
if(2!==J){
J=2;
s&&clearTimeout(s);
q=c;
g=j||"";
C.readyState=0<b?4:0;
if(l){
y=r;
j=C;
var R,A,B,G,K=y.contents,H=y.dataTypes,L=y.responseFields;
for(A in L)A in l&&(j[L[A]]=l[A]);
for(;
"*"===H[0];
)H.shift(),
R===c&&(R=y.mimeType||j.getResponseHeader("content-type"));
if(R)for(A in K)if(K[A]&&K[A].test(R)){
H.unshift(A);
break
}if(H[0]in l)B=H[0];
else{
for(A in l){
if(!H[0]||y.converters[A+" "+H[0]]){
B=A;
break
}G||(G=A)
}B=B||G
}y=l=B?(B!==H[0]&&H.unshift(B),l[B]):void 0
}if(200<=b&&300>b||304===b)if(r.ifModified&&(M=C.getResponseHeader("Last-Modified"),M&&(f.lastModified[m]=M),M=C.getResponseHeader("Etag"),M&&(f.etag[m]=M)),304===b)P="notmodified",n=!0;
else{
var E;
a:{
n=r;
t=y;
var N,P=n.dataTypes.slice();
l=P[0];
R=
{

};
A=0;
n.dataFilter&&(t=n.dataFilter(t,n.dataType));
if(P[1])for(E in n.converters)R[E.toLowerCase()]=n.converters[E];
for(;
x=P[++A];
)if("*"!==x){
if("*"!==l&&l!==x){
E=R[l+" "+x]||R["* "+x];
if(!E)for(N in R)if(M=N.split(" "),M[1]===x&&(E=R[l+" "+M[0]]||R["* "+M[0]])){
!0===E?E=R[N]:!0!==R[N]&&(x=M[0],P.splice(A--,0,x));
break
}if(!0!==E)if(E&&n["throws"])t=E(t);
else try{
t=E(t)
}catch(O){
E={
state:"parsererror",error:E?O:"No conversion from "+l+" to "+x
};
break a
}
}l=x
}E={
state:"success",data:t
}
}n=E;
P=n.state;

t=n.data;
x=n.error;
n=!x
}else if(x=P,!P||b)P="error",0>b&&(b=0);
C.status=b;
C.statusText=(e||P)+"";
n?z.resolveWith(u,[t,P,C]):z.rejectWith(u,[C,P,x]);
C.statusCode(F);
F=c;
p&&D.trigger("ajax"+(n?"Success":"Error"),[C,r,n?t:x]);
I.fireWith(u,[C,P]);
p&&(D.trigger("ajaxComplete",[C,r]),--f.active||f.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(e=b,b=c);
e=e||{

};
var m,g,j,q,s,t,p,y,r=f.ajaxSetup({

},e),u=r.context||r,D=u!==r&&(u.nodeType||u instanceof f)?f(u):f.event,z=f.Deferred(),I=f.Callbacks("once memory"),
F=r.statusCode||{

},A={

},B={

},J=0,G="canceled",C={
readyState:0,setRequestHeader:function(b,c){
if(!J){
var e=b.toLowerCase();
b=B[e]=B[e]||b;
A[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===J?g:null
},getResponseHeader:function(b){
var e;
if(2===J){
if(!j)for(j={

};
e=Ed.exec(g);
)j[e[1].toLowerCase()]=e[2];
e=j[b.toLowerCase()]
}return e===c?null:e
},overrideMimeType:function(b){
return J||(r.mimeType=b),this
},abort:function(b){
return b=b||G,q&&q.abort(b),d(0,b),this
}
};
z.promise(C);
C.success=C.done;

C.error=C.fail;
C.complete=I.add;
C.statusCode=function(b){
if(b){
var c;
if(2>J)for(c in b)F[c]=[F[c],b[c]];
else c=b[C.status],C.always(c)
}return this
};
r.url=((b||r.url)+"").replace(Dd,"").replace(Gd,oa[1]+"//");
r.dataTypes=f.trim(r.dataType||"*").toLowerCase().split(ea);
null==r.crossDomain&&(t=mc.exec(r.url.toLowerCase())||!1,r.crossDomain=t&&t.join(":")+(t[3]?"":"http:"===t[1]?80:443)!==oa.join(":")+(oa[3]?"":"http:"===oa[1]?80:443));
r.data&&r.processData&&"string"!=typeof r.data&&(r.data=f.param(r.data,
r.traditional));
wa(Xa,r,e,C);
if(2===J)return C;
p=r.global;
r.type=r.type.toUpperCase();
r.hasContent=!Fd.test(r.type);
p&&0===f.active++&&f.event.trigger("ajaxStart");
if(!r.hasContent&&(r.data&&(r.url+=(lc.test(r.url)?"&":"?")+r.data,delete r.data),m=r.url,!1===r.cache)){
t=f.now();
var K=r.url.replace(Id,"$1_="+t);
r.url=K+(K===r.url?(lc.test(r.url)?"&":"?")+"_="+t:"")
}(r.data&&r.hasContent&&!1!==r.contentType||e.contentType)&&C.setRequestHeader("Content-Type",r.contentType);
r.ifModified&&(m=m||r.url,
f.lastModified[m]&&C.setRequestHeader("If-Modified-Since",f.lastModified[m]),f.etag[m]&&C.setRequestHeader("If-None-Match",f.etag[m]));
C.setRequestHeader("Accept",r.dataTypes[0]&&r.accepts[r.dataTypes[0]]?r.accepts[r.dataTypes[0]]+("*"!==r.dataTypes[0]?", "+pc+";
 q=0.01":""):r.accepts["*"]);
for(y in r.headers)C.setRequestHeader(y,r.headers[y]);
if(!r.beforeSend||!1!==r.beforeSend.call(u,C,r)&&2!==J){
G="abort";
for(y in{
success:1,error:1,complete:1
})C[y](r[y]);
if(q=wa(oc,r,e,C)){
C.readyState=1;
p&&D.trigger("ajaxSend",
[C,r]);
r.async&&0<r.timeout&&(s=setTimeout(function(){
C.abort("timeout")
},r.timeout));
try{
J=1,q.send(A,d)
}catch(H){
if(2>J)d(-1,H);
else throw H;

}
}else d(-1,"No Transport");
return C
}return C.abort()
},active:0,lastModified:{

},etag:{

}
});
var qc=[],Jd=/\?/,Sa=/(=)\?(?=&|$)|\?\?/,Kd=f.now();
f.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var b=qc.pop()||f.expando+"_"+Kd++;
return this[b]=!0,b
}
});
f.ajaxPrefilter("json jsonp",function(e,d,m){
var g,j,q,s=e.data,t=e.url,p=!1!==e.jsonp,r=p&&Sa.test(t),
y=p&&!r&&"string"==typeof s&&!(e.contentType||"").indexOf("application/x-www-form-urlencoded")&&Sa.test(s);
if("jsonp"===e.dataTypes[0]||r||y)return g=e.jsonpCallback=f.isFunction(e.jsonpCallback)?e.jsonpCallback():e.jsonpCallback,j=b[g],r?e.url=t.replace(Sa,"$1"+g):y?e.data=s.replace(Sa,"$1"+g):p&&(e.url+=(Jd.test(t)?"&":"?")+e.jsonp+"="+g),e.converters["script json"]=function(){
return q||f.error(g+" was not called"),q[0]
},e.dataTypes[0]="json",b[g]=function(){
q=arguments
},m.always(function(){
b[g]=
j;
e[g]&&(e.jsonpCallback=d.jsonpCallback,qc.push(g));
q&&f.isFunction(j)&&j(q[0]);
q=j=c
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
var e,f=
z.head||z.getElementsByTagName("head")[0]||z.documentElement;
return{
send:function(d,m){
e=z.createElement("script");
e.async="async";
b.scriptCharset&&(e.charset=b.scriptCharset);
e.src=b.url;
e.onload=e.onreadystatechange=function(b,d){
if(d||!e.readyState||/loaded|complete/.test(e.readyState))e.onload=e.onreadystatechange=null,f&&e.parentNode&&f.removeChild(e),e=c,d||m(200,"success")
};
f.insertBefore(e,f.firstChild)
},abort:function(){
e&&e.onload(0,1)
}
}
}
});
var pa,sb=b.ActiveXObject?function(){
for(var b in pa)pa[b](0,
1)
}:!1,Ld=0;
f.ajaxSettings.xhr=b.ActiveXObject?function(){
var c;
if(!(c=!this.isLocal&&zb()))a:{
try{
c=new b.ActiveXObject("Microsoft.XMLHTTP");
break a
}catch(e){

}c=void 0
}return c
}:zb;
var tb=f.ajaxSettings.xhr();
f.extend(f.support,{
ajax:!!tb,cors:!!tb&&"withCredentials"in tb
});
f.support.ajax&&f.ajaxTransport(function(e){
if(!e.crossDomain||f.support.cors){
var d;
return{
send:function(m,g){
var j,q,s=e.xhr();
e.username?s.open(e.type,e.url,e.async,e.username,e.password):s.open(e.type,e.url,e.async);
if(e.xhrFields)for(q in e.xhrFields)s[q]=
e.xhrFields[q];
e.mimeType&&s.overrideMimeType&&s.overrideMimeType(e.mimeType);
!e.crossDomain&&!m["X-Requested-With"]&&(m["X-Requested-With"]="XMLHttpRequest");
try{
for(q in m)s.setRequestHeader(q,m[q])
}catch(t){

}s.send(e.hasContent&&e.data||null);
d=function(b,m){
var q,n,t,p,r;
try{
if(d&&(m||4===s.readyState))if(d=c,j&&(s.onreadystatechange=f.noop,sb&&delete pa[j]),m)4!==s.readyState&&s.abort();
else{
q=s.status;
t=s.getAllResponseHeaders();
p={

};
(r=s.responseXML)&&r.documentElement&&(p.xml=r);
try{
p.text=
s.responseText
}catch(y){

}try{
n=s.statusText
}catch(u){
n=""
}!q&&e.isLocal&&!e.crossDomain?q=p.text?200:404:1223===q&&(q=204)
}
}catch(D){
m||g(-1,D)
}p&&g(q,n,p,t)
};
e.async?4===s.readyState?setTimeout(d,0):(j=++Ld,sb&&(pa||(pa={

},f(b).unload(sb)),pa[j]=d),s.onreadystatechange=d):d()
},abort:function(){
d&&d(0,1)
}
}
}
});
var xa,Ta,Md=/^(?:toggle|show|hide)$/,Nd=RegExp("^(?:([-+])=|)("+Ba+")([a-z%]*)$","i"),Od=/queueHooks$/,ya=[function(b,c,e){
var d,m,g,j,q,s,t=this,p=b.style,r={

},y=[],u=b.nodeType&&I(b);
e.queue||
(q=f._queueHooks(b,"fx"),null==q.unqueued&&(q.unqueued=0,s=q.empty.fire,q.empty.fire=function(){
q.unqueued||s()
}),q.unqueued++,t.always(function(){
t.always(function(){
q.unqueued--;
f.queue(b,"fx").length||q.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(e.overflow=[p.overflow,p.overflowX,p.overflowY],"inline"===f.css(b,"display")&&"none"===f.css(b,"float")&&(!f.support.inlineBlockNeedsLayout||"inline"===ca(b.nodeName)?p.display="inline-block":p.zoom=1));
e.overflow&&(p.overflow="hidden",
f.support.shrinkWrapBlocks||t.done(function(){
p.overflow=e.overflow[0];
p.overflowX=e.overflow[1];
p.overflowY=e.overflow[2]
}));
for(d in c)m=c[d],Md.exec(m)&&(delete c[d],m!==(u?"hide":"show")&&y.push(d));
if(m=y.length){
g=f._data(b,"fxshow")||f._data(b,"fxshow",{

});
u?f(b).show():t.done(function(){
f(b).hide()
});
t.done(function(){
var c;
f.removeData(b,"fxshow",!0);
for(c in r)f.style(b,c,r[c])
});
for(d=0;
d<m;
d++)c=y[d],j=t.createTween(c,u?g[c]:0),r[c]=g[c]||f.style(b,c),c in g||(g[c]=j.start,u&&(j.end=j.start,
j.start="width"===c||"height"===c?1:0))
}
}],qa={
"*":[function(b,c){
var e,d,m=this.createTween(b,c),g=Nd.exec(c),j=m.cur(),q=+j||0,s=1,t=20;
if(g){
e=+g[2];
d=g[3]||(f.cssNumber[b]?"":"px");
if("px"!==d&&q){
q=f.css(m.elem,b,!0)||e||1;
do s=s||".5",q/=s,f.style(m.elem,b,q+d);
while(s!==(s=m.cur()/j)&&1!==s&&--t)
}m.unit=d;
m.start=q;
m.end=g[1]?q+(g[1]+1)*e:e
}return m
}]
};
f.Animation=f.extend(Bb,{
tweener:function(b,c){
f.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var e,d=0,m=b.length;
d<m;
d++)e=b[d],qa[e]=qa[e]||
[],qa[e].unshift(c)
},prefilter:function(b,c){
c?ya.unshift(b):ya.push(b)
}
});
f.Tween=O;
O.prototype={
constructor:O,init:function(b,c,e,d,m,g){
this.elem=b;
this.prop=e;
this.easing=m||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=d;
this.unit=g||(f.cssNumber[e]?"":"px")
},cur:function(){
var b=O.propHooks[this.prop];
return b&&b.get?b.get(this):O.propHooks._default.get(this)
},run:function(b){
var c,e=O.propHooks[this.prop];
return this.options.duration?this.pos=c=f.easing[this.easing](b,this.options.duration*
b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),e&&e.set?e.set(this):O.propHooks._default.set(this),this
}
};
O.prototype.init.prototype=O.prototype;
O.propHooks={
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
O.propHooks.scrollTop=O.propHooks.scrollLeft={
set:function(b){
b.elem.nodeType&&b.elem.parentNode&&(b.elem[b.prop]=b.now)
}
};
f.each(["toggle","show","hide"],function(b,c){
var e=f.fn[c];
f.fn[c]=function(d,m,g){
return null==d||"boolean"==typeof d||!b&&f.isFunction(d)&&f.isFunction(m)?e.apply(this,arguments):this.animate(za(c,!0),d,m,g)
}
});
f.fn.extend({
fadeTo:function(b,c,e,f){
return this.filter(I).css("opacity",
0).show().end().animate({
opacity:c
},b,e,f)
},animate:function(b,c,e,d){
var m=f.isEmptyObject(b),g=f.speed(c,e,d);
c=function(){
var c=Bb(this,f.extend({

},b),g);
m&&c.stop(!0)
};
return m||!1===g.queue?this.each(c):this.queue(g.queue,c)
},stop:function(b,e,d){
var m=function(b){
var c=b.stop;
delete b.stop;
c(d)
};
return"string"!=typeof b&&(d=e,e=b,b=c),e&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,e=null!=b&&b+"queueHooks",g=f.timers,j=f._data(this);
if(e)j[e]&&j[e].stop&&m(j[e]);
else for(e in j)j[e]&&
j[e].stop&&Od.test(e)&&m(j[e]);
for(e=g.length;
e--;
)g[e].elem===this&&(null==b||g[e].queue===b)&&(g[e].anim.stop(d),c=!1,g.splice(e,1));
(c||!d)&&f.dequeue(this,b)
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
f.fn[b]=function(b,e,f){
return this.animate(c,b,e,f)
}
});
f.speed=function(b,c,e){
var d=b&&"object"==typeof b?f.extend({

},b):{
complete:e||!e&&c||f.isFunction(b)&&b,duration:b,
easing:e&&c||c&&!f.isFunction(c)&&c
};
d.duration=f.fx.off?0:"number"==typeof d.duration?d.duration:d.duration in f.fx.speeds?f.fx.speeds[d.duration]:f.fx.speeds._default;
if(null==d.queue||!0===d.queue)d.queue="fx";
return d.old=d.complete,d.complete=function(){
f.isFunction(d.old)&&d.old.call(this);
d.queue&&f.dequeue(this,d.queue)
},d
};
f.easing={
linear:function(b){
return b
},swing:function(b){
return 0.5-Math.cos(b*Math.PI)/2
}
};
f.timers=[];
f.fx=O.prototype.init;
f.fx.tick=function(){
for(var b,c=f.timers,
e=0;
e<c.length;
e++)b=c[e],!b()&&c[e]===b&&c.splice(e--,1);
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
var rc=/^(?:body|html)$/i;
f.fn.offset=function(b){
if(arguments.length)return b===
c?this:this.each(function(c){
f.offset.setOffset(this,b,c)
});
var e,d,m,g,j,q,s,t={
top:0,left:0
},p=this[0],r=p&&p.ownerDocument;
if(r)return(d=r.body)===p?f.offset.bodyOffset(p):(e=r.documentElement,f.contains(e,p)?("undefined"!=typeof p.getBoundingClientRect&&(t=p.getBoundingClientRect()),m=Cb(r),g=e.clientTop||d.clientTop||0,j=e.clientLeft||d.clientLeft||0,q=m.pageYOffset||e.scrollTop,s=m.pageXOffset||e.scrollLeft,{
top:t.top+q-g,left:t.left+s-j
}):t)
};
f.offset={
bodyOffset:function(b){
var c=b.offsetTop,
e=b.offsetLeft;
return f.support.doesNotIncludeMarginInBodyOffset&&(c+=parseFloat(f.css(b,"marginTop"))||0,e+=parseFloat(f.css(b,"marginLeft"))||0),{
top:c,left:e
}
},setOffset:function(b,c,e){
var d=f.css(b,"position");
"static"===d&&(b.style.position="relative");
var m=f(b),g=m.offset(),j=f.css(b,"top"),q=f.css(b,"left"),s={

},t={

},p,r;
("absolute"===d||"fixed"===d)&&-1<f.inArray("auto",[j,q])?(t=m.position(),p=t.top,r=t.left):(p=parseFloat(j)||0,r=parseFloat(q)||0);
f.isFunction(c)&&(c=c.call(b,e,g));
null!=
c.top&&(s.top=c.top-g.top+p);
null!=c.left&&(s.left=c.left-g.left+r);
"using"in c?c.using.call(b,s):m.css(s)
}
};
f.fn.extend({
position:function(){
if(this[0]){
var b=this[0],c=this.offsetParent(),e=this.offset(),d=rc.test(c[0].nodeName)?{
top:0,left:0
}:c.offset();
return e.top-=parseFloat(f.css(b,"marginTop"))||0,e.left-=parseFloat(f.css(b,"marginLeft"))||0,d.top+=parseFloat(f.css(c[0],"borderTopWidth"))||0,d.left+=parseFloat(f.css(c[0],"borderLeftWidth"))||0,{
top:e.top-d.top,left:e.left-d.left
}
}
},offsetParent:function(){
return this.map(function(){
for(var b=
this.offsetParent||z.body;
b&&!rc.test(b.nodeName)&&"static"===f.css(b,"position");
)b=b.offsetParent;
return b||z.body
})
}
});
f.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,e){
var d=/Y/.test(e);
f.fn[b]=function(m){
return f.access(this,function(b,m,g){
var l=Cb(b);
if(g===c)return l?e in l?l[e]:l.document.documentElement[m]:b[m];
l?l.scrollTo(d?f(l).scrollLeft():g,d?g:f(l).scrollTop()):b[m]=g
},b,m,arguments.length,null)
}
});
f.each({
Height:"height",Width:"width"
},function(b,e){
f.each({
padding:"inner"+
b,content:e,"":"outer"+b
},function(d,m){
f.fn[m]=function(m,g){
var j=arguments.length&&(d||"boolean"!=typeof m),q=d||(!0===m||!0===g?"margin":"border");
return f.access(this,function(e,d,m){
var g;
return f.isWindow(e)?e.document.documentElement["client"+b]:9===e.nodeType?(g=e.documentElement,Math.max(e.body["scroll"+b],g["scroll"+b],e.body["offset"+b],g["offset"+b],g["client"+b])):m===c?f.css(e,d,m,q):f.style(e,d,m,q)
},e,j?m:c,j,null)
}
})
});
b.jQuery=b.$=f;
"function"==typeof define&&define.amd&&define.amd.jQuery&&
define("jquery",[],function(){
return f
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
$("#game")&&(w=window.innerWidth,h=window.innerHeight,ig.ua.mobile?(multiplier=Math.min(h/mobileHeight,w/mobileWidth),destW=mobileWidth*multiplier,destH=mobileHeight*multiplier):(multiplier=Math.min(h/desktopHeight,w/desktopWidth),destW=desktopWidth*multiplier,destH=desktopHeight*multiplier),widthRatio=window.innerWidth/mobileWidth,heightRatio=window.innerHeight/mobileHeight,adjustLayers(),window.scrollTo(0,1))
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
document.ontouchmove=function(b){
window.scrollTo(0,1);
b.preventDefault()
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
var j=c[d].split("=");
if(decodeURIComponent(j[0])==b)return decodeURIComponent(j[1])
}
}
var nohtml5_message={
en:'This game is best experienced with HTML5 capable browsers. We recommend downloading <a href="http://www.google.com/chrome" target="_blank">Google Chrome</a>, or <a href="http://www.mozilla.org" target="_blank">Mozilla Firefox</a>',hk:'\u6b64\u7a0b\u5f0f\u53ea\u80fd\u652f\u63f4 HTML5 \u7684\u700f\u89bd\u5668\u4e0a\u904b\u884c\uff0c\u5982\u672a\u80fd\u958b\u59cb\u904a\u6232\uff0c\u8acb\u6309\u6b64\u4e0b\u8f09 <a href="http://www.google.com/chrome" target="_blank">Google Chrome</a>, or <a href="http://www.mozilla.org" target="_blank">Mozilla Firefox</a>',
tw:'\u6b64\u7a0b\u5f0f\u53ea\u80fd\u652f\u63f4 HTML5 \u7684\u700f\u89bd\u5668\u4e0a\u904b\u884c\uff0c\u5982\u672a\u80fd\u958b\u59cb\u904a\u6232\uff0c\u8acb\u6309\u6b64\u4e0b\u8f09 <a href="http://www.google.com/chrome" target="_blank">Google Chrome</a>, or <a href="http://www.mozilla.org" target="_blank">Mozilla Firefox</a>'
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
var c,d=this.settings.flashMediaElement,j,g={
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
g.movie=d+"?x="+(Date.now?Date.now():+new Date);
g.flashvars=b.join("&amp;
");
for(j in g)b=document.createElement("param"),b.setAttribute("name",j),b.setAttribute("value",g[j]),p.appendChild(b);
c.outerHTML=p.outerHTML;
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
for(j in g)c.setAttribute(j,g[j]);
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
for(var g in d)if(j>=d[g].start&&j<=
d[g].end){
b=g;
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
d,j,g=0,p=c.length;
g<p;
g++)if(j=c[g].e,c[g].m.length&&"object"===typeof c[g].m)for(var r=0,u=c[g].m.length;
r<u;
r++)if(d=c[g].m[r],""!==b.canPlayType(d)){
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
}catch(e){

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
var j=b[c],g=j.match(/\.([^\.]*)$/)[1];

if(g&&this.codecs[g])return j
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
var b=function(){
this.init()
};
b.prototype={
init:function(){
var b=this||c;
b._codecs={

};
b._howls=[];
b._muted=!1;
b._volume=1;
b._canPlayEvent="canplaythrough";
b._navigator="undefined"!==typeof window&&window.navigator?window.navigator:null;
b.masterGain=null;
b.noAudio=!1;
b.usingWebAudio=!0;
b.autoSuspend=!0;
b.ctx=null;
b.mobileAutoEnable=!0;
b._setup();
return b
},volume:function(b){
var d=this||c;
b=parseFloat(b);
d.ctx||u();
if("undefined"!==typeof b&&0<=b&&1>=b){
d._volume=b;
if(d._muted)return d;

d.usingWebAudio&&(d.masterGain.gain.value=b);
for(var g=0;
g<d._howls.length;
g++)if(!d._howls[g]._webAudio)for(var j=d._howls[g]._getSoundIds(),t=0;
t<j.length;
t++){
var p=d._howls[g]._soundById(j[t]);
p&&p._node&&(p._node.volume=p._volume*b)
}return d
}return d._volume
},mute:function(b){
var d=this||c;
d.ctx||u();
d._muted=b;
d.usingWebAudio&&(d.masterGain.gain.value=b?0:d._volume);
for(var g=0;
g<d._howls.length;
g++)if(!d._howls[g]._webAudio)for(var j=d._howls[g]._getSoundIds(),t=0;
t<j.length;
t++){
var p=d._howls[g]._soundById(j[t]);

p&&p._node&&(p._node.muted=b?!0:p._muted)
}return d
},unload:function(){
for(var b=this||c,d=b._howls.length-1;
0<=d;
d--)b._howls[d].unload();
b.usingWebAudio&&b.ctx&&"undefined"!==typeof b.ctx.close&&(b.ctx.close(),b.ctx=null,u());
return b
},codecs:function(b){
return(this||c)._codecs[b.replace(/^x-/,"")]
},_setup:function(){
var b=this||c;
b.state=b.ctx?b.ctx.state||"running":"running";
b._autoSuspend();
if(!b.usingWebAudio)if("undefined"!==typeof Audio)try{
var d=new Audio;
"undefined"===typeof d.oncanplaythrough&&
(b._canPlayEvent="canplay")
}catch(g){
b.noAudio=!0
}else b.noAudio=!0;
try{
d=new Audio,d.muted&&(b.noAudio=!0)
}catch(j){

}b.noAudio||b._setupCodecs();
return b
},_setupCodecs:function(){
var b=this||c,d=null;
try{
d="undefined"!==typeof Audio?new Audio:null
}catch(g){
return b
}if(!d||"function"!==typeof d.canPlayType)return b;
var j=d.canPlayType("audio/mpeg;
").replace(/^no$/,""),t=b._navigator&&b._navigator.userAgent.match(/OPR\/([0-6].)/g),t=t&&33>parseInt(t[0].split("/")[1],10);
b._codecs={
mp3:!(t||!j&&!d.canPlayType("audio/mp3;
").replace(/^no$/,
"")),mpeg:!!j,opus:!!d.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!d.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),oga:!!d.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!d.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,""),aac:!!d.canPlayType("audio/aac;
").replace(/^no$/,""),caf:!!d.canPlayType("audio/x-caf;
").replace(/^no$/,""),m4a:!!(d.canPlayType("audio/x-m4a;
")||d.canPlayType("audio/m4a;
")||d.canPlayType("audio/aac;
")).replace(/^no$/,
""),mp4:!!(d.canPlayType("audio/x-mp4;
")||d.canPlayType("audio/mp4;
")||d.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!d.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,""),webm:!!d.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,""),dolby:!!d.canPlayType('audio/mp4;
 codecs="ec-3"').replace(/^no$/,""),flac:!!(d.canPlayType("audio/x-flac;
")||d.canPlayType("audio/flac;
")).replace(/^no$/,"")
};
return b
},_enableMobileAudio:function(){
var b=this||c,d=/iPhone|iPad|iPod|Android|BlackBerry|BB10|Silk|Mobi/i.test(b._navigator&&
b._navigator.userAgent),g=!!("ontouchend"in window||b._navigator&&0<b._navigator.maxTouchPoints||b._navigator&&0<b._navigator.msMaxTouchPoints);
if(!b._mobileEnabled&&b.ctx&&(d||g)){
b._mobileEnabled=!1;
!b._mobileUnloaded&&44100!==b.ctx.sampleRate&&(b._mobileUnloaded=!0,b.unload());
b._scratchBuffer=b.ctx.createBuffer(1,1,22050);
var j=function(){
var c=b.ctx.createBufferSource();
c.buffer=b._scratchBuffer;
c.connect(b.ctx.destination);
"undefined"===typeof c.start?c.noteOn(0):c.start(0);
c.onended=function(){
c.disconnect(0);

b._mobileEnabled=!0;
b.mobileAutoEnable=!1;
document.removeEventListener("touchend",j,!0)
}
};
document.addEventListener("touchend",j,!0);
return b
}
},_autoSuspend:function(){
var b=this;
if(b.autoSuspend&&b.ctx&&"undefined"!==typeof b.ctx.suspend&&c.usingWebAudio){
for(var d=0;
d<b._howls.length;
d++)if(b._howls[d]._webAudio)for(var g=0;
g<b._howls[d]._sounds.length;
g++)if(!b._howls[d]._sounds[g]._paused)return b;
b._suspendTimer&&clearTimeout(b._suspendTimer);
b._suspendTimer=setTimeout(function(){
b.autoSuspend&&
(b._suspendTimer=null,b.state="suspending",b.ctx.suspend().then(function(){
b.state="suspended";
b._resumeAfterSuspend&&(delete b._resumeAfterSuspend,b._autoResume())
}))
},3E4);
return b
}
},_autoResume:function(){
var b=this;
if(b.ctx&&"undefined"!==typeof b.ctx.resume&&c.usingWebAudio)return"running"===b.state&&b._suspendTimer?(clearTimeout(b._suspendTimer),b._suspendTimer=null):"suspended"===b.state?(b.state="resuming",b.ctx.resume().then(function(){
b.state="running";
for(var c=0;
c<b._howls.length;
c++)b._howls[c]._emit("resume")
}),
b._suspendTimer&&(clearTimeout(b._suspendTimer),b._suspendTimer=null)):"suspending"===b.state&&(b._resumeAfterSuspend=!0),b
}
};
var c=new b,d=function(b){
!b.src||0===b.src.length?console.error("An array of source files must be passed with any new Howl."):this.init(b)
};
d.prototype={
init:function(b){
var d=this;
c.ctx||u();
d._autoplay=b.autoplay||!1;
d._format="string"!==typeof b.format?b.format:[b.format];
d._html5=b.html5||!1;
d._muted=b.mute||!1;
d._loop=b.loop||!1;
d._pool=b.pool||5;
d._preload="boolean"===
typeof b.preload?b.preload:!0;
d._rate=b.rate||1;
d._sprite=b.sprite||{

};
d._src="string"!==typeof b.src?b.src:[b.src];
d._volume=void 0!==b.volume?b.volume:1;
d._duration=0;
d._state="unloaded";
d._sounds=[];
d._endTimers={

};
d._queue=[];
d._onend=b.onend?[{
fn:b.onend
}]:[];
d._onfade=b.onfade?[{
fn:b.onfade
}]:[];
d._onload=b.onload?[{
fn:b.onload
}]:[];
d._onloaderror=b.onloaderror?[{
fn:b.onloaderror
}]:[];
d._onpause=b.onpause?[{
fn:b.onpause
}]:[];
d._onplay=b.onplay?[{
fn:b.onplay
}]:[];
d._onstop=b.onstop?[{
fn:b.onstop
}]:
[];
d._onmute=b.onmute?[{
fn:b.onmute
}]:[];
d._onvolume=b.onvolume?[{
fn:b.onvolume
}]:[];
d._onrate=b.onrate?[{
fn:b.onrate
}]:[];
d._onseek=b.onseek?[{
fn:b.onseek
}]:[];
d._onresume=[];
d._webAudio=c.usingWebAudio&&!d._html5;
"undefined"!==typeof c.ctx&&c.ctx&&c.mobileAutoEnable&&c._enableMobileAudio();
c._howls.push(d);
d._autoplay&&d._queue.push({
event:"play",action:function(){
d.play()
}
});
d._preload&&d.load();
return d
},load:function(){
var b=null;
if(c.noAudio)this._emit("loaderror",null,"No audio support.");

else{
"string"===typeof this._src&&(this._src=[this._src]);
for(var d=0;
d<this._src.length;
d++){
var q,s;
if(this._format&&this._format[d])q=this._format[d];
else{
s=this._src[d];
if("string"!==typeof s){
this._emit("loaderror",null,"Non-string found in selected audio sources - ignoring.");
continue
}(q=/^data:audio\/([^;
,]+);
/i.exec(s))||(q=/\.([^.]+)$/.exec(s.split("?",1)[0]));
q&&(q=q[1].toLowerCase())
}if(c.codecs(q)){
b=this._src[d];
break
}
}if(b){
this._src=b;
this._state="loading";
"https:"===window.location.protocol&&
"http:"===b.slice(0,5)&&(this._html5=!0,this._webAudio=!1);
new j(this);
if(this._webAudio){
var t=this,y=t._src;
if(g[y])t._duration=g[y].duration,r(t);
else if(/^data:[^;
]+;
base64,/.test(y)){
b=atob(y.split(",")[1]);
d=new Uint8Array(b.length);
for(q=0;
q<b.length;
++q)d[q]=b.charCodeAt(q);
p(d.buffer,t)
}else{
var u=new XMLHttpRequest;
u.open("GET",y,!0);
u.responseType="arraybuffer";
u.onload=function(){
var b=(u.status+"")[0];
"0"!==b&&"2"!==b&&"3"!==b?t._emit("loaderror",null,"Failed loading audio file with status: "+
u.status+"."):p(u.response,t)
};
u.onerror=function(){
t._webAudio&&(t._html5=!0,t._webAudio=!1,t._sounds=[],delete g[y],t.load())
};
try{
u.send()
}catch(I){
u.onerror()
}
}
}return this
}this._emit("loaderror",null,"No codec support for selected audio sources.")
}
},play:function(b,d){
var g=this,j=null;
if("number"===typeof b)j=b,b=null;
else{
if("string"===typeof b&&"loaded"===g._state&&!g._sprite[b])return null;
if("undefined"===typeof b){
b="__default";
for(var t=0,p=0;
p<g._sounds.length;
p++)g._sounds[p]._paused&&
!g._sounds[p]._ended&&(t++,j=g._sounds[p]._id);
1===t?b=null:j=null
}
}var r=j?g._soundById(j):g._inactiveSound();
if(!r)return null;
j&&!b&&(b=r._sprite||"__default");
if("loaded"!==g._state&&!g._sprite[b])return g._queue.push({
event:"play",action:function(){
g.play(g._soundById(r._id)?r._id:void 0)
}
}),r._id;
if(j&&!r._paused)return d||setTimeout(function(){
g._emit("play",r._id)
},0),r._id;
g._webAudio&&c._autoResume();
var u=Math.max(0,0<r._seek?r._seek:g._sprite[b][0]/1E3),J=Math.max(0,(g._sprite[b][0]+g._sprite[b][1])/
1E3-u),A=1E3*J/Math.abs(r._rate);
r._paused=!1;
r._ended=!1;
r._sprite=b;
r._seek=u;
r._start=g._sprite[b][0]/1E3;
r._stop=(g._sprite[b][0]+g._sprite[b][1])/1E3;
r._loop=!(!r._loop&&!g._sprite[b][2]);
var B=r._node;
if(g._webAudio)j=function(){
g._refreshBuffer(r);
B.gain.setValueAtTime(r._muted||g._muted?0:r._volume,c.ctx.currentTime);
r._playStart=c.ctx.currentTime;
"undefined"===typeof B.bufferSource.start?r._loop?B.bufferSource.noteGrainOn(0,u,86400):B.bufferSource.noteGrainOn(0,u,J):r._loop?B.bufferSource.start(0,
u,86400):B.bufferSource.start(0,u,J);
Infinity!==A&&(g._endTimers[r._id]=setTimeout(g._ended.bind(g,r),A));
d||setTimeout(function(){
g._emit("play",r._id)
},0)
},t="running"===c.state,"loaded"===g._state&&t?j():(g.once(t?"load":"resume",j,t?r._id:null),g._clearTimer(r._id));
else{
var Y=function(){
B.currentTime=u;
B.muted=r._muted||g._muted||c._muted||B.muted;
B.volume=r._volume*c.volume();
B.playbackRate=r._rate;
setTimeout(function(){
B.play();
Infinity!==A&&(g._endTimers[r._id]=setTimeout(g._ended.bind(g,
r),A));
d||g._emit("play",r._id)
},0)
},j="loaded"===g._state&&(window&&window.ejecta||!B.readyState&&c._navigator.isCocoonJS);
if(4===B.readyState||j)Y();
else{
var ca=function(){
Y();
B.removeEventListener(c._canPlayEvent,ca,!1)
};
B.addEventListener(c._canPlayEvent,ca,!1);
g._clearTimer(r._id)
}
}return r._id
},pause:function(b,c){
var d=this;
if("loaded"!==d._state)return d._queue.push({
event:"pause",action:function(){
d.pause(b)
}
}),d;
for(var g=d._getSoundIds(b),j=0;
j<g.length;
j++){
d._clearTimer(g[j]);
var p=d._soundById(g[j]);

if(p&&!p._paused&&(p._seek=d.seek(g[j]),p._rateSeek=0,p._paused=!0,d._stopFade(g[j]),p._node))if(d._webAudio){
if(!p._node.bufferSource)break;
"undefined"===typeof p._node.bufferSource.stop?p._node.bufferSource.noteOff(0):p._node.bufferSource.stop(0);
d._cleanBuffer(p._node)
}else(!isNaN(p._node.duration)||Infinity===p._node.duration)&&p._node.pause();
c||d._emit("pause",p?p._id:null)
}return d
},stop:function(b,c){
var d=this;
if("loaded"!==d._state)return d._queue.push({
event:"stop",action:function(){
d.stop(b)
}
}),
d;
for(var g=d._getSoundIds(b),j=0;
j<g.length;
j++){
d._clearTimer(g[j]);
var p=d._soundById(g[j]);
if(p&&(p._seek=p._start||0,p._rateSeek=0,p._paused=!0,p._ended=!0,d._stopFade(g[j]),p._node))if(d._webAudio){
if(!p._node.bufferSource){
c||d._emit("stop",p._id);
break
}"undefined"===typeof p._node.bufferSource.stop?p._node.bufferSource.noteOff(0):p._node.bufferSource.stop(0);
d._cleanBuffer(p._node)
}else if(!isNaN(p._node.duration)||Infinity===p._node.duration)p._node.currentTime=p._start||0,p._node.pause();

p&&!c&&d._emit("stop",p._id)
}return d
},mute:function(b,d){
var g=this;
if("loaded"!==g._state)return g._queue.push({
event:"mute",action:function(){
g.mute(b,d)
}
}),g;
if("undefined"===typeof d)if("boolean"===typeof b)g._muted=b;
else return g._muted;
for(var j=g._getSoundIds(d),p=0;
p<j.length;
p++){
var r=g._soundById(j[p]);
r&&(r._muted=b,g._webAudio&&r._node?r._node.gain.setValueAtTime(b?0:r._volume,c.ctx.currentTime):r._node&&(r._node.muted=c._muted?!0:b),g._emit("mute",r._id))
}return g
},volume:function(){
var b=
this,d=arguments,g,j;
if(0===d.length)return b._volume;
1===d.length||2===d.length&&"undefined"===typeof d[1]?0<=b._getSoundIds().indexOf(d[0])?j=parseInt(d[0],10):g=parseFloat(d[0]):2<=d.length&&(g=parseFloat(d[0]),j=parseInt(d[1],10));
var p;
if("undefined"!==typeof g&&0<=g&&1>=g){
if("loaded"!==b._state)return b._queue.push({
event:"volume",action:function(){
b.volume.apply(b,d)
}
}),b;
"undefined"===typeof j&&(b._volume=g);
j=b._getSoundIds(j);
for(var r=0;
r<j.length;
r++)if(p=b._soundById(j[r]))p._volume=
g,d[2]||b._stopFade(j[r]),b._webAudio&&p._node&&!p._muted?p._node.gain.setValueAtTime(g,c.ctx.currentTime):p._node&&!p._muted&&(p._node.volume=g*c.volume()),b._emit("volume",p._id)
}else return(p=j?b._soundById(j):b._sounds[0])?p._volume:0;
return b
},fade:function(b,d,g,j){
var p=this,r=Math.abs(b-d),u=b>d?"out":"in",I=r/0.01,r=0<I?g/I:g;
4>r&&(I=Math.ceil(I/(4/r)),r=4);
if("loaded"!==p._state)return p._queue.push({
event:"fade",action:function(){
p.fade(b,d,g,j)
}
}),p;
p.volume(b,j);
for(var J=p._getSoundIds(j),
A=0;
A<J.length;
A++){
var B=p._soundById(J[A]);
if(B){
j||p._stopFade(J[A]);
if(p._webAudio&&!B._muted){
var Y=c.ctx.currentTime,ca=Y+g/1E3;
B._volume=b;
B._node.gain.setValueAtTime(b,Y);
B._node.gain.linearRampToValueAtTime(d,ca)
}var E=b;
B._interval=setInterval(function(b,c){
0<I&&(E+="in"===u?0.01:-0.01);
E=Math.max(0,E);
E=Math.min(1,E);
E=Math.round(100*E)/100;
p._webAudio?("undefined"===typeof j&&(p._volume=E),c._volume=E):p.volume(E,b,!0);
E===d&&(clearInterval(c._interval),c._interval=null,p.volume(E,b),
p._emit("fade",b))
}.bind(p,J[A],B),r)
}
}return p
},_stopFade:function(b){
var d=this._soundById(b);
d&&d._interval&&(this._webAudio&&d._node.gain.cancelScheduledValues(c.ctx.currentTime),clearInterval(d._interval),d._interval=null,this._emit("fade",b));
return this
},loop:function(){
var b=arguments,c,d;
if(0===b.length)return this._loop;
if(1===b.length)if("boolean"===typeof b[0])this._loop=c=b[0];
else return(b=this._soundById(parseInt(b[0],10)))?b._loop:!1;
else 2===b.length&&(c=b[0],d=parseInt(b[1],10));

d=this._getSoundIds(d);
for(var g=0;
g<d.length;
g++)if(b=this._soundById(d[g]))if(b._loop=c,this._webAudio&&b._node&&b._node.bufferSource&&(b._node.bufferSource.loop=c))b._node.bufferSource.loopStart=b._start||0,b._node.bufferSource.loopEnd=b._stop;
return this
},rate:function(){
var b=this,d=arguments,g,j;
0===d.length?j=b._sounds[0]._id:1===d.length?0<=b._getSoundIds().indexOf(d[0])?j=parseInt(d[0],10):g=parseFloat(d[0]):2===d.length&&(g=parseFloat(d[0]),j=parseInt(d[1],10));
var p;
if("number"===typeof g){
if("loaded"!==
b._state)return b._queue.push({
event:"rate",action:function(){
b.rate.apply(b,d)
}
}),b;
"undefined"===typeof j&&(b._rate=g);
j=b._getSoundIds(j);
for(var r=0;
r<j.length;
r++)if(p=b._soundById(j[r])){
p._rateSeek=b.seek(j[r]);
p._playStart=b._webAudio?c.ctx.currentTime:p._playStart;
p._rate=g;
b._webAudio&&p._node&&p._node.bufferSource?p._node.bufferSource.playbackRate.value=g:p._node&&(p._node.playbackRate=g);
var u=b.seek(j[r]),u=1E3*((b._sprite[p._sprite][0]+b._sprite[p._sprite][1])/1E3-u)/Math.abs(p._rate);

if(b._endTimers[j[r]]||!p._paused)b._clearTimer(j[r]),b._endTimers[j[r]]=setTimeout(b._ended.bind(b,p),u);
b._emit("rate",p._id)
}
}else return(p=b._soundById(j))?p._rate:b._rate;
return b
},seek:function(){
var b=this,d=arguments,g,j;
0===d.length?j=b._sounds[0]._id:1===d.length?0<=b._getSoundIds().indexOf(d[0])?j=parseInt(d[0],10):(j=b._sounds[0]._id,g=parseFloat(d[0])):2===d.length&&(g=parseFloat(d[0]),j=parseInt(d[1],10));
if("undefined"===typeof j)return b;
if("loaded"!==b._state)return b._queue.push({
event:"seek",
action:function(){
b.seek.apply(b,d)
}
}),b;
var p=b._soundById(j);
if(p)if("number"===typeof g&&0<=g){
var r=b.playing(j);
r&&b.pause(j,!0);
p._seek=g;
p._ended=!1;
b._clearTimer(j);
r&&b.play(j,!0);
!b._webAudio&&p._node&&(p._node.currentTime=g);
b._emit("seek",j)
}else return b._webAudio?(g=b.playing(j)?c.ctx.currentTime-p._playStart:0,p._seek+((p._rateSeek?p._rateSeek-p._seek:0)+g*Math.abs(p._rate))):p._node.currentTime;
return b
},playing:function(b){
if("number"===typeof b)return(b=this._soundById(b))?!b._paused:
!1;
for(b=0;
b<this._sounds.length;
b++)if(!this._sounds[b]._paused)return!0;
return!1
},duration:function(b){
var c=this._duration;
(b=this._soundById(b))&&(c=this._sprite[b._sprite][1]/1E3);
return c
},state:function(){
return this._state
},unload:function(){
for(var b=this._sounds,d=0;
d<b.length;
d++){
b[d]._paused||(this.stop(b[d]._id),this._emit("end",b[d]._id));
this._webAudio||(b[d]._node.src="data:audio/wav;
base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=",b[d]._node.removeEventListener("error",
b[d]._errorFn,!1),b[d]._node.removeEventListener(c._canPlayEvent,b[d]._loadFn,!1));
delete b[d]._node;
this._clearTimer(b[d]._id);
var j=c._howls.indexOf(this);
0<=j&&c._howls.splice(j,1)
}b=!0;
for(d=0;
d<c._howls.length;
d++)if(c._howls[d]._src===this._src){
b=!1;
break
}g&&b&&delete g[this._src];
c.noAudio=!1;
this._state="unloaded";
this._sounds=[];
return null
},on:function(b,c,d,g){
b=this["_on"+b];
"function"===typeof c&&b.push(g?{
id:d,fn:c,once:g
}:{
id:d,fn:c
});
return this
},off:function(b,c,d){
var g=this["_on"+
b],j=0;
if(c)for(j=0;
j<g.length;
j++){
if(c===g[j].fn&&d===g[j].id){
g.splice(j,1);
break
}
}else if(b)this["_on"+b]=[];
else{
b=Object.keys(this);
for(j=0;
j<b.length;
j++)0===b[j].indexOf("_on")&&Array.isArray(this[b[j]])&&(this[b[j]]=[])
}return this
},once:function(b,c,d){
this.on(b,c,d,1);
return this
},_emit:function(b,c,d){
for(var g=this["_on"+b],j=g.length-1;
0<=j;
j--)if(!g[j].id||g[j].id===c||"load"===b)setTimeout(function(b){
b.call(this,c,d)
}.bind(this,g[j].fn),0),g[j].once&&this.off(b,g[j].fn,g[j].id);
return this
},
_loadQueue:function(){
var b=this;
if(0<b._queue.length){
var c=b._queue[0];
b.once(c.event,function(){
b._queue.shift();
b._loadQueue()
});
c.action()
}return b
},_ended:function(b){
var d=b._sprite,d=!(!b._loop&&!this._sprite[d][2]);
this._emit("end",b._id);
!this._webAudio&&d&&this.stop(b._id,!0).play(b._id);
if(this._webAudio&&d){
this._emit("play",b._id);
b._seek=b._start||0;
b._rateSeek=0;
b._playStart=c.ctx.currentTime;
var g=1E3*(b._stop-b._start)/Math.abs(b._rate);
this._endTimers[b._id]=setTimeout(this._ended.bind(this,
b),g)
}this._webAudio&&!d&&(b._paused=!0,b._ended=!0,b._seek=b._start||0,b._rateSeek=0,this._clearTimer(b._id),this._cleanBuffer(b._node),c._autoSuspend());
!this._webAudio&&!d&&this.stop(b._id);
return this
},_clearTimer:function(b){
this._endTimers[b]&&(clearTimeout(this._endTimers[b]),delete this._endTimers[b]);
return this
},_soundById:function(b){
for(var c=0;
c<this._sounds.length;
c++)if(b===this._sounds[c]._id)return this._sounds[c];
return null
},_inactiveSound:function(){
this._drain();
for(var b=0;
b<
this._sounds.length;
b++)if(this._sounds[b]._ended)return this._sounds[b].reset();
return new j(this)
},_drain:function(){
var b=this._pool,c=0,d=0;
if(!(this._sounds.length<b)){
for(d=0;
d<this._sounds.length;
d++)this._sounds[d]._ended&&c++;
for(d=this._sounds.length-1;
0<=d&&!(c<=b);
d--)this._sounds[d]._ended&&(this._webAudio&&this._sounds[d]._node&&this._sounds[d]._node.disconnect(0),this._sounds.splice(d,1),c--)
}
},_getSoundIds:function(b){
if("undefined"===typeof b){
b=[];
for(var c=0;
c<this._sounds.length;
c++)b.push(this._sounds[c]._id);

return b
}return[b]
},_refreshBuffer:function(b){
b._node.bufferSource=c.ctx.createBufferSource();
b._node.bufferSource.buffer=g[this._src];
b._panner?b._node.bufferSource.connect(b._panner):b._node.bufferSource.connect(b._node);
if(b._node.bufferSource.loop=b._loop)b._node.bufferSource.loopStart=b._start||0,b._node.bufferSource.loopEnd=b._stop;
b._node.bufferSource.playbackRate.value=b._rate;
return this
},_cleanBuffer:function(b){
if(this._scratchBuffer){
b.bufferSource.onended=null;
b.bufferSource.disconnect(0);

try{
b.bufferSource.buffer=this._scratchBuffer
}catch(c){

}
}b.bufferSource=null;
return this
}
};
var j=function(b){
this._parent=b;
this.init()
};
j.prototype={
init:function(){
var b=this._parent;
this._muted=b._muted;
this._loop=b._loop;
this._volume=b._volume;
this._muted=b._muted;
this._rate=b._rate;
this._seek=0;
this._ended=this._paused=!0;
this._sprite="__default";
this._id=Math.round(Date.now()*Math.random());
b._sounds.push(this);
this.create();
return this
},create:function(){
var b=this._parent,d=c._muted||this._muted||
this._parent._muted?0:this._volume;
b._webAudio?(this._node="undefined"===typeof c.ctx.createGain?c.ctx.createGainNode():c.ctx.createGain(),this._node.gain.setValueAtTime(d,c.ctx.currentTime),this._node.paused=!0,this._node.connect(c.masterGain)):(this._node=new Audio,this._errorFn=this._errorListener.bind(this),this._node.addEventListener("error",this._errorFn,!1),this._loadFn=this._loadListener.bind(this),this._node.addEventListener(c._canPlayEvent,this._loadFn,!1),this._node.src=b._src,this._node.preload=
"auto",this._node.volume=d*c.volume(),this._node.load());
return this
},reset:function(){
var b=this._parent;
this._muted=b._muted;
this._loop=b._loop;
this._volume=b._volume;
this._muted=b._muted;
this._rate=b._rate;
this._rateSeek=this._seek=0;
this._ended=this._paused=!0;
this._sprite="__default";
this._id=Math.round(Date.now()*Math.random());
return this
},_errorListener:function(){
this._parent._emit("loaderror",this._id,this._node.error?this._node.error.code:0);
this._node.removeEventListener("error",this._errorListener,
!1)
},_loadListener:function(){
var b=this._parent;
b._duration=Math.ceil(10*this._node.duration)/10;
0===Object.keys(b._sprite).length&&(b._sprite={
__default:[0,1E3*b._duration]
});
"loaded"!==b._state&&(b._state="loaded",b._emit("load"),b._loadQueue());
this._node.removeEventListener(c._canPlayEvent,this._loadFn,!1)
}
};
var g={

},p=function(b,d){
c.ctx.decodeAudioData(b,function(b){
b&&0<d._sounds.length&&(g[d._src]=b,r(d,b))
},function(){
d._emit("loaderror",null,"Decoding audio data failed.")
})
},r=function(b,
c){
c&&!b._duration&&(b._duration=c.duration);
0===Object.keys(b._sprite).length&&(b._sprite={
__default:[0,1E3*b._duration]
});
"loaded"!==b._state&&(b._state="loaded",b._emit("load"),b._loadQueue())
},u=function(){
try{
"undefined"!==typeof AudioContext?c.ctx=new AudioContext:"undefined"!==typeof webkitAudioContext?c.ctx=new webkitAudioContext:c.usingWebAudio=!1
}catch(b){
c.usingWebAudio=!1
}var d=/iP(hone|od|ad)/.test(c._navigator&&c._navigator.platform),g=c._navigator&&c._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
g=g?parseInt(g[1],10):null;
if(d&&g&&9>g&&(d=/safari/.test(c._navigator&&c._navigator.userAgent.toLowerCase()),c._navigator&&c._navigator.standalone&&!d||c._navigator&&!c._navigator.standalone&&!d))c.usingWebAudio=!1;
c.usingWebAudio&&(c.masterGain="undefined"===typeof c.ctx.createGain?c.ctx.createGainNode():c.ctx.createGain(),c.masterGain.gain.value=1,c.masterGain.connect(c.ctx.destination));
c._setup()
};
"function"===typeof define&&define.amd&&define([],function(){
return{
Howler:c,Howl:d
}
});
"undefined"!==
typeof exports&&(exports.Howler=c,exports.Howl=d);
"undefined"!==typeof window?(window.HowlerGlobal=b,window.Howler=c,window.Howl=d,window.Sound=j):"undefined"!==typeof global&&(global.HowlerGlobal=b,global.Howler=c,global.Howl=d,global.Sound=j)
})();

(function(){
HowlerGlobal.prototype._pos=[0,0,0];
HowlerGlobal.prototype._orientation=[0,0,-1,0,1,0];
HowlerGlobal.prototype.stereo=function(b){
if(!this.ctx||!this.ctx.listener)return this;
for(var c=this._howls.length-1;
0<=c;
c--)this._howls[c].stereo(b);
return this
};
HowlerGlobal.prototype.pos=function(b,c,d){
if(!this.ctx||!this.ctx.listener)return this;
c="number"!==typeof c?this._pos[1]:c;
d="number"!==typeof d?this._pos[2]:d;
if("number"===typeof b)this._pos=[b,c,d],this.ctx.listener.setPosition(this._pos[0],
this._pos[1],this._pos[2]);
else return this._pos;
return this
};
HowlerGlobal.prototype.orientation=function(b,c,d,j,e,m){
if(!this.ctx||!this.ctx.listener)return this;
var q=this._orientation;
c="number"!==typeof c?q[1]:c;
d="number"!==typeof d?q[2]:d;
j="number"!==typeof j?q[3]:j;
e="number"!==typeof e?q[4]:e;
m="number"!==typeof m?q[5]:m;
if("number"===typeof b)this._orientation=[b,c,d,j,e,m],this.ctx.listener.setOrientation(b,c,d,j,e,m);
else return q;
return this
};
var b=Howl.prototype.init;
Howl.prototype.init=
function(c){
this._orientation=c.orientation||[1,0,0];
this._stereo=c.stereo||null;
this._pos=c.pos||null;
this._pannerAttr={
coneInnerAngle:"undefined"!==typeof c.coneInnerAngle?c.coneInnerAngle:360,coneOuterAngle:"undefined"!==typeof c.coneOuterAngle?c.coneOuterAngle:360,coneOuterGain:"undefined"!==typeof c.coneOuterGain?c.coneOuterGain:0,distanceModel:"undefined"!==typeof c.distanceModel?c.distanceModel:"inverse",maxDistance:"undefined"!==typeof c.maxDistance?c.maxDistance:1E4,panningModel:"undefined"!==
typeof c.panningModel?c.panningModel:"HRTF",refDistance:"undefined"!==typeof c.refDistance?c.refDistance:1,rolloffFactor:"undefined"!==typeof c.rolloffFactor?c.rolloffFactor:1
};
this._onstereo=c.onstereo?[{
fn:c.onstereo
}]:[];
this._onpos=c.onpos?[{
fn:c.onpos
}]:[];
this._onorientation=c.onorientation?[{
fn:c.onorientation
}]:[];
return b.call(this,c)
};
Howl.prototype.stereo=function(b,c){
var d=this;
if(!d._webAudio)return d;
if("loaded"!==d._state)return d._queue.push({
event:"stereo",action:function(){
d.stereo(b,
c)
}
}),d;
var u="undefined"===typeof Howler.ctx.createStereoPanner?"spatial":"stereo";
if("undefined"===typeof c)if("number"===typeof b)d._stereo=b,d._pos=[b,0,0];
else return d._stereo;
for(var e=d._getSoundIds(c),m=0;
m<e.length;
m++){
var q=d._soundById(e[m]);
if(q)if("number"===typeof b)q._stereo=b,q._pos=[b,0,0],q._node&&(q._pannerAttr.panningModel="equalpower",(!q._panner||!q._panner.pan)&&j(q,u),"spatial"===u?q._panner.setPosition(b,0,0):q._panner.pan.value=b),d._emit("stereo",q._id);
else return q._stereo
}return d
};

Howl.prototype.pos=function(b,c,d,u){
var e=this;
if(!e._webAudio)return e;
if("loaded"!==e._state)return e._queue.push({
event:"pos",action:function(){
e.pos(b,c,d,u)
}
}),e;
c="number"!==typeof c?0:c;
d="number"!==typeof d?-0.5:d;
if("undefined"===typeof u)if("number"===typeof b)e._pos=[b,c,d];
else return e._pos;
for(var m=e._getSoundIds(u),q=0;
q<m.length;
q++){
var s=e._soundById(m[q]);
if(s)if("number"===typeof b)s._pos=[b,c,d],s._node&&((!s._panner||s._panner.pan)&&j(s,"spatial"),s._panner.setPosition(b,c,
d)),e._emit("pos",s._id);
else return s._pos
}return e
};
Howl.prototype.orientation=function(b,c,d,u){
var e=this;
if(!e._webAudio)return e;
if("loaded"!==e._state)return e._queue.push({
event:"orientation",action:function(){
e.orientation(b,c,d,u)
}
}),e;
c="number"!==typeof c?e._orientation[1]:c;
d="number"!==typeof d?e._orientation[2]:d;
if("undefined"===typeof u)if("number"===typeof b)e._orientation=[b,c,d];
else return e._orientation;
for(var m=e._getSoundIds(u),q=0;
q<m.length;
q++){
var s=e._soundById(m[q]);

if(s)if("number"===typeof b)s._orientation=[b,c,d],s._node&&(s._panner||(s._pos||(s._pos=e._pos||[0,0,-0.5]),j(s,"spatial")),s._panner.setOrientation(b,c,d)),e._emit("orientation",s._id);
else return s._orientation
}return e
};
Howl.prototype.pannerAttr=function(){
var b=arguments,c,d;
if(!this._webAudio)return this;
if(0===b.length)return this._pannerAttr;
if(1===b.length)if("object"===typeof b[0])c=b[0],"undefined"===typeof d&&(this._pannerAttr={
coneInnerAngle:"undefined"!==typeof c.coneInnerAngle?c.coneInnerAngle:
this._coneInnerAngle,coneOuterAngle:"undefined"!==typeof c.coneOuterAngle?c.coneOuterAngle:this._coneOuterAngle,coneOuterGain:"undefined"!==typeof c.coneOuterGain?c.coneOuterGain:this._coneOuterGain,distanceModel:"undefined"!==typeof c.distanceModel?c.distanceModel:this._distanceModel,maxDistance:"undefined"!==typeof c.maxDistance?c.maxDistance:this._maxDistance,panningModel:"undefined"!==typeof c.panningModel?c.panningModel:this._panningModel,refDistance:"undefined"!==typeof c.refDistance?c.refDistance:
this._refDistance,rolloffFactor:"undefined"!==typeof c.rolloffFactor?c.rolloffFactor:this._rolloffFactor
});
else return(b=this._soundById(parseInt(b[0],10)))?b._pannerAttr:this._pannerAttr;
else 2===b.length&&(c=b[0],d=parseInt(b[1],10));
d=this._getSoundIds(d);
for(var u=0;
u<d.length;
u++)if(b=this._soundById(d[u])){
var e=b._pannerAttr,e={
coneInnerAngle:"undefined"!==typeof c.coneInnerAngle?c.coneInnerAngle:e.coneInnerAngle,coneOuterAngle:"undefined"!==typeof c.coneOuterAngle?c.coneOuterAngle:e.coneOuterAngle,
coneOuterGain:"undefined"!==typeof c.coneOuterGain?c.coneOuterGain:e.coneOuterGain,distanceModel:"undefined"!==typeof c.distanceModel?c.distanceModel:e.distanceModel,maxDistance:"undefined"!==typeof c.maxDistance?c.maxDistance:e.maxDistance,panningModel:"undefined"!==typeof c.panningModel?c.panningModel:e.panningModel,refDistance:"undefined"!==typeof c.refDistance?c.refDistance:e.refDistance,rolloffFactor:"undefined"!==typeof c.rolloffFactor?c.rolloffFactor:e.rolloffFactor
},m=b._panner;
m?(m.coneInnerAngle=
e.coneInnerAngle,m.coneOuterAngle=e.coneOuterAngle,m.coneOuterGain=e.coneOuterGain,m.distanceModel=e.distanceModel,m.maxDistance=e.maxDistance,m.panningModel=e.panningModel,m.refDistance=e.refDistance,m.rolloffFactor=e.rolloffFactor):(b._pos||(b._pos=this._pos||[0,0,-0.5]),j(b,"spatial"))
}return this
};
var c=Sound.prototype.init;
Sound.prototype.init=function(){
var b=this._parent;
this._orientation=b._orientation;
this._stereo=b._stereo;
this._pos=b._pos;
this._pannerAttr=b._pannerAttr;
c.call(this);
this._stereo?
b.stereo(this._stereo):this._pos&&b.pos(this._pos[0],this._pos[1],this._pos[2],this._id)
};
var d=Sound.prototype.reset;
Sound.prototype.reset=function(){
var b=this._parent;
this._orientation=b._orientation;
this._pos=b._pos;
this._pannerAttr=b._pannerAttr;
return d.call(this)
};
var j=function(b,c){
"spatial"===(c||"spatial")?(b._panner=Howler.ctx.createPanner(),b._panner.coneInnerAngle=b._pannerAttr.coneInnerAngle,b._panner.coneOuterAngle=b._pannerAttr.coneOuterAngle,b._panner.coneOuterGain=b._pannerAttr.coneOuterGain,
b._panner.distanceModel=b._pannerAttr.distanceModel,b._panner.maxDistance=b._pannerAttr.maxDistance,b._panner.panningModel=b._pannerAttr.panningModel,b._panner.refDistance=b._pannerAttr.refDistance,b._panner.rolloffFactor=b._pannerAttr.rolloffFactor,b._panner.setPosition(b._pos[0],b._pos[1],b._pos[2]),b._panner.setOrientation(b._orientation[0],b._orientation[1],b._orientation[2])):(b._panner=Howler.ctx.createStereoPanner(),b._panner.pan.value=b._stereo);
b._panner.connect(b._node);
b._paused||b._parent.pause(b._id,
!0).play(b._id)
}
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
if(b instanceof Array)for(var c=[],d=0,g=b.length;
d<g;
d++)c[d]=ig.copy(b[d]);
else for(d in c={

},b)c[d]=ig.copy(b[d]);
return c
},merge:function(b,c){
for(var d in c){
var g=c[d];
if("object"!=
typeof g||g instanceof HTMLElement||g instanceof ig.Class)b[d]=g;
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
for(var b=!1,c=0;
c<ig._loadQueue.length;
c++){
for(var d=ig._loadQueue[c],g=!0,j=0;
j<d.requires.length;
j++){
var p=d.requires[j];
ig.modules[p]?ig.modules[p].loaded||(g=!1):
(g=!1,ig._loadScript(p,d.name))
}g&&d.body&&(ig._loadQueue.splice(c,1),d.loaded=!0,d.body(),b=!0,c--)
}if(b)ig._execModules();
else if(!ig.baked&&0==ig._waitForOnload&&0!=ig._loadQueue.length){
b=[];
for(c=0;
c<ig._loadQueue.length;
c++){
g=[];
p=ig._loadQueue[c].requires;
for(j=0;
j<p.length;
j++)d=ig.modules[p[j]],(!d||!d.loaded)&&g.push(p[j]);
b.push(ig._loadQueue[c].name+" (requires: "+g.join(", ")+")")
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
var j=1,g=
{

};
b.ig.setAnimation=function(c,d){
var p=j++;
g[p]=!0;
var s=function(){
g[p]&&(b.requestAnimationFrame(s,d),c())
};
b.requestAnimationFrame(s,d);
return p
};
b.ig.clearAnimation=function(b){
delete g[b]
}
}else b.ig.setAnimation=function(c){
return b.setInterval(c,1E3/60)
},b.ig.clearAnimation=function(c){
b.clearInterval(c)
};
var p=!1,r=/xyz/.test(function(){
xyz
})?/\bparent\b/:/.*/;
b.ig.Class=function(){

};
var u=function(b){
var c=this.prototype,d={

},g;
for(g in b)"function"==typeof b[g]&&"function"==typeof c[g]&&
r.test(b[g])?(d[g]=c[g],c[g]=function(b,c){
return function(){
var e=this.parent;
this.parent=d[b];
var g=c.apply(this,arguments);
this.parent=e;
return g
}
}(g,b[g])):c[g]=b[g]
};
b.ig.Class.extend=function(c){
function d(){
if(!p){
if(this.staticInstantiate){
var b=this.staticInstantiate.apply(this,arguments);
if(b)return b
}for(var c in this)"object"==typeof this[c]&&(this[c]=ig.copy(this[c]));
this.init&&this.init.apply(this,arguments)
}return this
}var g=this.prototype;
p=!0;
var j=new this;
p=!1;
for(var t in c)j[t]=
"function"==typeof c[t]&&"function"==typeof g[t]&&r.test(c[t])?function(b,c){
return function(){
var d=this.parent;
this.parent=g[b];
var e=c.apply(this,arguments);
this.parent=d;
return e
}
}(t,c[t]):c[t];
d.prototype=j;
d.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=u;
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
var j=j.getImageData(0,0,this.width,this.height),g=ig.$new("canvas");
g.width=c;
g.height=d;
for(var p=g.getContext("2d"),r=p.getImageData(0,0,c,d),u=0;
u<d;
u++)for(var e=0;
e<c;
e++){
var m=4*(Math.floor(u/b)*this.width+Math.floor(e/b)),q=4*(u*c+e);
r.data[q]=j.data[m];
r.data[q+1]=j.data[m+1];
r.data[q+2]=j.data[m+2];
r.data[q+3]=j.data[m+3]
}p.putImageData(r,0,0);
this.data=
g
},draw:function(b,c,d,j,g,p){
if(this.loaded){
var r=ig.system.scale;
g=(g?g:this.width)*r;
p=(p?p:this.height)*r;
ig.system.context.drawImage(this.data,d?d*r:0,j?j*r:0,g,p,ig.system.getDrawPos(b),ig.system.getDrawPos(c),g,p);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,j,g,p,r){
g=g?g:j;
if(this.loaded&&!(j>this.width||g>this.height)){
var u=ig.system.scale,e=Math.floor(j*u),m=Math.floor(g*u),q=p?-1:1,s=r?-1:1;
if(p||r)ig.system.context.save(),ig.system.context.scale(q,s);
ig.system.context.drawImage(this.data,
Math.floor(d*j)%this.width*u,Math.floor(d*j/this.width)*g*u,e,m,ig.system.getDrawPos(b)*q-(p?e:0),ig.system.getDrawPos(c)*s-(r?m:0),e,m);
(p||r)&&ig.system.context.restore();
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
for(var g=this.height+this.lineSpacing,p=0;
p<b.length;
p++)this.draw(b[p],c,d+p*g,j)
}else{
if(j==ig.Font.ALIGN.RIGHT||j==ig.Font.ALIGN.CENTER)p=this._widthForLine(b),c-=j==ig.Font.ALIGN.CENTER?p/2:p;
1!==this.alpha&&(ig.system.context.globalAlpha=this.alpha);
for(p=0;
p<b.length;
p++)j=b.charCodeAt(p),
c+=this._drawChar(j-this.firstChar,c,d);
1!==this.alpha&&(ig.system.context.globalAlpha=1);
ig.Image.drawCount+=b.length
}
},_drawChar:function(b,c,d){
if(!this.loaded||0>b||b>=this.indices.length)return 0;
var j=ig.system.scale,g=this.widthMap[b]*j,p=(this.height-2)*j;
ig.system.context.drawImage(this.data,this.indices[b]*j,0,g,p,ig.system.getDrawPos(c),ig.system.getDrawPos(d),g,p);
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
for(var c=c.getImageData(0,b.height-1,b.width,1),d=0,j=0,g=0;
g<b.width;
g++){
var p=4*g+3;
0!=c.data[p]?j++:0==c.data[p]&&j&&(this.widthMap.push(j),this.indices.push(g-j),d++,j=0)
}this.widthMap.push(j);
this.indices.push(g-j)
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
var g=new Audio(j);
g.load();

this.clips[b].push(g)
}return this.clips[b][0]
}var p=new Audio(j);
d&&(p.addEventListener("canplaythrough",function u(c){
p.removeEventListener("canplaythrough",u,!1);
d(b,!0,c)
},!1),p.addEventListener("error",function(c){
d(b,!0,c)
},!1));
p.preload="auto";
p.load();
this.clips[b]=[p];
if(c)for(c=1;
c<ig.Sound.channels;
c++)g=new Audio(j),g.load(),this.clips[b].push(g);
return p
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
fps:30,width:320,height:240,realWidth:320,realHeight:240,scale:1,tick:0,animationId:0,newGameClass:null,running:!1,delegate:null,clock:null,canvas:null,context:null,init:function(b,c,d,j,g){
this.fps=c;
this.clock=new ig.Timer;
this.canvas=ig.$(b);
this.resize(d,j,g);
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
for(var c=ig.system.canvas,d=0,j=0;
null!=c;
)d+=c.offsetLeft,j+=c.offsetTop,c=c.offsetParent;
var c=b.pageX,g=b.pageY;
b.touches&&(c=b.touches[0].clientX,g=b.touches[0].clientY);
this.mouse.x=(c-d)/ig.system.scale;
this.mouse.y=(g-j)/ig.system.scale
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
ig.main=function(b,c,d,j,g,p,r){
ig.system=new ig.System(b,d,j,g,p||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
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
var g=0;
d==b&&Math.abs(d.vel.y-c.vel.y)<d.minBounceVelocity&&(d.standing=!0,g=c.vel.x*ig.system.tick);
b=ig.game.collisionMap.trace(d.pos.x,d.pos.y,g,d==b?-j:j,d.size.x,d.size.y);
d.pos.y=b.pos.y;
d.pos.x=b.pos.x
}else ig.game.gravity&&(c.standing||0<b.vel.y)?(d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,0,-(b.pos.y+b.size.y-c.pos.y),b.size.x,b.size.y),b.pos.y=d.pos.y,0<b.bounciness&&b.vel.y>b.minBounceVelocity?b.vel.y*=-b.bounciness:(b.standing=!0,b.vel.y=0)):(d=
(b.vel.y-c.vel.y)/2,b.vel.y=-d,c.vel.y=d,g=c.vel.x*ig.system.tick,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,g,-j/2,b.size.x,b.size.y),b.pos.y=d.pos.y,b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,0,j/2,c.size.x,c.size.y),c.pos.y=b.pos.y)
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
lastSlope:1,tiledef:null,init:function(b,c,g){
this.parent(b,c);
this.tiledef=g||ig.CollisionMap.defaultTileDef;
for(var p in this.tiledef)p|0>this.lastSlope&&(this.lastSlope=p|0)
},trace:function(b,c,g,p,r,u){
var e={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},m=Math.ceil(Math.max(Math.abs(g),Math.abs(p))/this.tilesize);
if(1<m)for(var q=g/m,s=p/m,t=0;
t<m&&(q||s)&&!(this._traceStep(e,
b,c,q,s,r,u,g,p,t),b=e.pos.x,c=e.pos.y,e.collision.x&&(g=q=0),e.collision.y&&(p=s=0),e.collision.slope);
t++);
else this._traceStep(e,b,c,g,p,r,u,g,p,0);
return e
},_traceStep:function(b,c,g,p,r,u,e,m,q,s){
b.pos.x+=p;
b.pos.y+=r;
var t=0;
if(p){
var y=0<p?u:0,D=0>p?this.tilesize:0,t=Math.max(Math.floor(g/this.tilesize),0),I=Math.min(Math.ceil((g+e)/this.tilesize),this.height);
p=Math.floor((b.pos.x+y)/this.tilesize);
var J=Math.floor((c+y)/this.tilesize);
if(0<s||p==J||0>J||J>=this.width)J=-1;
if(0<=p&&p<this.width)for(var A=
t;
A<I&&!(-1!=J&&(t=this.data[A][J],1<t&&t<=this.lastSlope&&this._checkTileDef(b,t,c,g,m,q,u,e,J,A)));
A++)if(t=this.data[A][p],1==t||t>this.lastSlope||1<t&&this._checkTileDef(b,t,c,g,m,q,u,e,p,A)){
if(1<t&&t<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=t;
c=b.pos.x=p*this.tilesize-y+D;
m=0;
break
}
}if(r){
y=0<r?e:0;
r=0>r?this.tilesize:0;
t=Math.max(Math.floor(b.pos.x/this.tilesize),0);
D=Math.min(Math.ceil((b.pos.x+u)/this.tilesize),this.width);
A=Math.floor((b.pos.y+y)/this.tilesize);

I=Math.floor((g+y)/this.tilesize);
if(0<s||A==I||0>I||I>=this.height)I=-1;
if(0<=A&&A<this.height)for(p=t;
p<D&&!(-1!=I&&(t=this.data[I][p],1<t&&t<=this.lastSlope&&this._checkTileDef(b,t,c,g,m,q,u,e,p,I)));
p++)if(t=this.data[A][p],1==t||t>this.lastSlope||1<t&&this._checkTileDef(b,t,c,g,m,q,u,e,p,A)){
if(1<t&&t<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=t;
b.pos.y=A*this.tilesize-y+r;
break
}
}
},_checkTileDef:function(b,c,g,p,r,u,e,m,q,s){
var t=this.tiledef[c];
if(!t)return!1;
c=(t[2]-
t[0])*this.tilesize;
var y=(t[3]-t[1])*this.tilesize,D=t[4];
e=g+r+(0>y?e:0)-(q+t[0])*this.tilesize;
m=p+u+(0<c?m:0)-(s+t[1])*this.tilesize;
if(0<c*m-y*e){
if(0>r*-y+u*c)return D;
q=Math.sqrt(c*c+y*y);
s=y/q;
q=-c/q;
var I=e*s+m*q,t=s*I,I=q*I;
if(t*t+I*I>=r*r+u*u)return D||0.5>c*(m-u)-y*(e-r);
b.pos.x=g+r-t;
b.pos.y=p+u-I;
b.collision.slope={
x:c,y:y,nx:s,ny:q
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
trace:function(b,c,g,p){
return{
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b+g,y:c+p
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
for(var g=0;
g<j;
g++){
this.preRenderedChunks[g]=[];
for(var p=0;
p<d;
p++)this.preRenderedChunks[g][p]=this.preRenderChunk(p,g,p==d-1?b-p*this.chunkSize:this.chunkSize,g==j-1?c-g*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,
c,d,j){
var g=d/this.tilesize/ig.system.scale+1,p=j/this.tilesize/ig.system.scale+1,r=b*this.chunkSize/ig.system.scale%this.tilesize,u=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var e=ig.$new("canvas");
e.width=d;
e.height=j;
d=ig.system.context;
ig.system.context=e.getContext("2d");
for(j=0;
j<g;
j++)for(var m=0;
m<p;
m++)if(j+b<this.width&&m+c<this.height){
var q=this.data[m+c][j+b];

q&&this.tiles.drawTile(j*this.tilesize-r,m*this.tilesize-u,q-1,this.tilesize)
}ig.system.context=d;
return e
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
this.repeat&&(b%=this.width*this.tilesize*ig.system.scale,c%=this.height*this.tilesize*ig.system.scale);
var d=Math.max(Math.floor(b/
this.chunkSize),0),j=Math.max(Math.floor(c/this.chunkSize),0),g=Math.ceil((b+ig.system.realWidth)/this.chunkSize),p=Math.ceil((c+ig.system.realHeight)/this.chunkSize),r=this.preRenderedChunks[0].length,u=this.preRenderedChunks.length;
this.repeat||(g=Math.min(g,r),p=Math.min(p,u));
for(var e=0;
j<p;
j++){
for(var m=0,q=d;
q<g;
q++){
var s=this.preRenderedChunks[j%u][q%r],t=-b+q*this.chunkSize-m,y=-c+j*this.chunkSize-e;
ig.system.context.drawImage(s,t,y);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle=
"#f0f",ig.system.context.strokeRect(t,y,this.chunkSize,this.chunkSize));
this.repeat&&s.width<this.chunkSize&&t+s.width<ig.system.realWidth&&(m=this.chunkSize-s.width,g++)
}this.repeat&&s.height<this.chunkSize&&y+s.height<ig.system.realHeight&&(e=this.chunkSize-s.height,p++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),j=(this.scroll.y/this.tilesize).toInt(),g=this.scroll.x%this.tilesize,p=this.scroll.y%this.tilesize,r=-g-this.tilesize,g=ig.system.width+this.tilesize-
g,u=ig.system.height+this.tilesize-p,e=-1,p=-p-this.tilesize;
p<u;
e++,p+=this.tilesize){
var m=e+j;
if(m>=this.height||0>m){
if(!this.repeat)continue;
m=0<m?m%this.height:(m+1)%this.height+this.height-1
}for(var q=-1,s=r;
s<g;
q++,s+=this.tilesize){
b=q+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=0<b?b%this.width:(b+1)%this.width+this.width-1
}if(b=this.data[m][b])(c=this.anims[b-1])?c.draw(s,p):this.tiles.drawTile(s,p,b-1,this.tilesize)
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
var g="string"===typeof b?ig.global[b]:b;
if(!g)throw"Can't spawn entity of type "+b;
b=new g(c,d,j||{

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

},g=Math.floor(d.pos.y/this.cellSize),p=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,r=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,u=Math.floor(d.pos.x/this.cellSize);
u<p;
u++)for(var e=g;
e<r;
e++)if(b[u])if(b[u][e]){
for(var m=b[u][e],q=0;
q<m.length;
q++)d.touches(m[q])&&!j[m[q].id]&&(j[m[q].id]=!0,ig.Entity.checkPair(d,m[q]));
m.push(d)
}else b[u][e]=[d];
else b[u]={

},b[u][e]=[d]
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
var g=this.panelMenu.childNodes[d];
if(g.textContent>c.label){
this.panelMenu.insertBefore(b,g);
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
},_debugDrawLine:function(b,c,d,j,g){
ig.system.context.strokeStyle=b;
ig.system.context.lineWidth=1;
ig.system.context.beginPath();
ig.system.context.moveTo(ig.system.getDrawPos(c-ig.game.screen.x),ig.system.getDrawPos(d-ig.game.screen.y));
ig.system.context.lineTo(ig.system.getDrawPos(j-ig.game.screen.x),ig.system.getDrawPos(g-ig.game.screen.y));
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
var j=ig.system.scale,g=ig.$new("canvas"),
p=g.getContext("2d"),r=c.tiles.width*j,u=c.tiles.height*j,e=r/c.tilesize;
p.drawImage(c.tiles.data,0,0,r,u,0,0,e,u/c.tilesize);
p=ig.$new("canvas");
p.width=c.width*j;
p.height=c.height*j;
var m=p.getContext("2d");
ig.game.clearColor&&(m.fillStyle=ig.game.clearColor,m.fillRect(0,0,r,u));
for(u=r=0;
u<c.width;
u++)for(var q=0;
q<c.height;
q++)(r=c.data[q][u])&&m.drawImage(g,Math.floor((r-1)*j%e),Math.floor((r-1)*j/e)*j,j,j,u*j,q*j,j,j);
g=ig.$new("div");
g.className="ig_debug_map_container";
g.style.width=c.width*
j+"px";
g.style.height=c.height*j+"px";
e=ig.$new("div");
e.className="ig_debug_map_screen";
e.style.width=ig.system.width/c.tilesize*j-2+"px";
e.style.height=ig.system.height/c.tilesize*j-2+"px";
this.mapScreens[d]=e;
g.appendChild(p);
g.appendChild(e);
b.container.appendChild(g)
},afterRun:function(){
for(var b=ig.system.scale,c=0;
c<this.maps.length;
c++){
var d=this.maps[c],j=this.mapScreens[c];
if(d&&j){
var g=d.scroll.x/d.tilesize,p=d.scroll.y/d.tilesize;
d.repeat&&(g%=d.width,p%=d.height);
j.style.left=g*b+
"px";
j.style.top=p*b+"px"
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
var g=ig.$new("span");
g.className="ig_debug_legend_number";
g.appendChild(document.createTextNode("0"));
var p=ig.$new("span");
p.className="ig_debug_legend";
p.appendChild(j);
p.appendChild(document.createTextNode(c+" ("));
p.appendChild(g);
p.appendChild(document.createTextNode("ms)"));
this.container.appendChild(p);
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
var j=this.clocks[d];
j.html.textContent=j.avg.toFixed(2);
if(j.color&&0<j.current){
this.ctx.fillStyle=j.color;
var g=j.current*this.msHeight,c=c-g;
this.ctx.fillRect(b,c,1,g);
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
splashDesktop:new ig.Image("media/graphics/splash/desktop/cover.jpg"),splashMobile:new ig.Image("media/graphics/splash/mobile/cover.jpg"),loadingFrame:new ig.Image("media/graphics/splash/loadingFrame.png"),loadingBar:new ig.Image("media/graphics/splash/loadingBar.png"),init:function(b,c){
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
ig.system.context.fillStyle="#000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
this.splashMobile.draw(0,0);
var b=this._drawStatus;
0>=b&&(b=0.1);
ig.system.context.drawImage(this.loadingBar.data,0,0,this.loadingBar.width*b,this.loadingBar.height,26,296,this.loadingBar.width*b,this.loadingBar.height);
ig.system.context.drawImage(this.loadingFrame.data,0,0,
this.loadingFrame.width,this.loadingFrame.height,26,296,this.loadingFrame.width,this.loadingFrame.height)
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
var g={

},p={

},r={

},u=0,e=!1,m=!1,q=!1;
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
q=b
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
u=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
m=!0;
e=new ig.Timer;
for(var d in c)this.initEnd(d,c,p);
for(d in p)this.initStart(d,p,b,g),this.initDelta(d,r,b,p)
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
if(!m)return!1;
if(this.delay){
if(e.delta()<this.delay)return;
this.delay=0;
e.reset()
}if(this.paused||this.complete)return!1;
var c=(e.delta()+u)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in r)this.propUpdate(property,b,g,r,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
q&&q.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in g)this.propSet(property,g,b);
u=0;
e.reset();
-1!=this.loopNum&&this.loopNum--
}else if(this.loop==ig.Tween.Loop.Reverse){
c={

};
d={

};
ig.merge(c,p);
ig.merge(d,g);
ig.merge(g,c);
ig.merge(p,d);
for(property in p)this.initDelta(property,r,b,p);
u=0;
e.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
u+=e.delta()
};
this.resume=function(){
this.paused=
!1;
e.reset()
};
this.stop=function(b){
b&&(this.loop=this.complete=this.paused=!1,u+=d,this.update());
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
resources:["media/audio/bgm_mobile.mp3","media/audio/bgm_mobile.ogg"],autoplay:"music",spritemap:{
music:{
start:0,end:10,loop:!0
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
},createClickableOutboundLayer:function(b,c,d,j){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var p=window.innerHeight/mobileHeight,r=window.innerWidth/
mobileWidth;
$("#"+g.id).css("left",this.pos.x*r);
$("#"+g.id).css("top",this.pos.y*p);
$("#"+g.id).css("width",this.size.x*r);
$("#"+g.id).css("height",this.size.y*p)
}else p=w/2-destW/2,r=h/2-destH/2,console.log(p,r),$("#"+g.id).css("left",p+this.pos.x*multiplier),$("#"+g.id).css("top",r+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
j?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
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
if("undefined"==typeof wm){
if(_SETTINGS.Branding.Logo.Enabled)try{
ig.game.spawnEntity(EntityBrandingLogo,this.pos.x,this.pos.y)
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
c,d,j){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var p=window.innerHeight/mobileHeight,r=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*r);
$("#"+g.id).css("top",this.pos.y*p);
$("#"+g.id).css("width",this.size.x*r);
$("#"+g.id).css("height",this.size.y*p)
}else p=w/2-destW/2,r=h/2-destH/2,console.log(p,r),$("#"+g.id).css("left",p+this.pos.x*multiplier),$("#"+g.id).css("top",r+this.pos.y*
multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
j?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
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
gravityFactor:0,logo:new ig.AnimationSheet("media/graphics/sprites/btn_more_games.png",224,72),size:{
x:224,y:72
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
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var p=window.innerHeight/mobileHeight,r=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*r);
$("#"+g.id).css("top",this.pos.y*p);
$("#"+g.id).css("width",this.size.x*r);
$("#"+g.id).css("height",this.size.y*p)
}else p=document.getElementById("game").offsetLeft,
r=document.getElementById("game").offsetTop,$("#"+g.id).css("left",p+this.pos.x*multiplier),$("#"+g.id).css("top",r+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
j?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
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

ig.module("game.entities.opening").requires("impact.entity").defines(function(){
EntityOpening=ig.Entity.extend({
size:{
x:48,y:48
},move:0,mIconAnim:0,shieldAnim:0,titleAnim:0,kittyAnim:-1,kittyImage:new ig.Image("media/graphics/opening/kitty.png"),kittyTitleImage:new ig.Image("media/graphics/opening/kittytitle.png"),kittyOpening:!0,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
if(!ig.wm)if(_SETTINGS.DeveloperBranding.Splash.Enabled){
this.initTimer=new ig.Timer(0.1);
try{
this.kittyOpening?
ig.game.kittyopening.play():createjs.Sound.play("opening")
}catch(b){
console.log(b)
}
}else ig.game.director.nextLevel(),ig.system.context.globalAlpha=1,this.kill()
},update:function(){
this.parent();
this.kittyOpening?this.updateKittyOpening():this.updateOriginalShieldOpening()
},draw:function(){
this.parent();
ig.global.wm||(this.nextLevelTimer&&0>this.nextLevelTimer.delta()&&(ig.system.context.globalAlpha=-this.nextLevelTimer.delta()),this.kittyOpening?this.drawKittyOpening():this.drawOriginalShieldOpening())
},
updateKittyOpening:function(){
this.initTimer&&0<this.initTimer.delta()&&(this.initTimer=null,this.kittyTimer=new ig.Timer(0.15));
this.kittyTimer&&0<this.kittyTimer.delta()&&(7>this.kittyAnim?(this.kittyAnim++,this.kittyTimer.reset()):(this.kittyTimer=null,this.nextLevelTimer=new ig.Timer(2)));
this.nextLevelTimer&&0<this.nextLevelTimer.delta()&&(this.nextLevelTimer=null,ig.game.director.nextLevel(),ig.system.context.globalAlpha=1)
},updateOriginalShieldOpening:function(){
this.initTimer&&0<this.initTimer.delta()&&
(this.initTimer=null,this.sheildTimer=new ig.Timer(0.05));
this.sheildTimer&&0<this.sheildTimer.delta()&&(3>this.shieldAnim?(this.shieldAnim++,this.sheildTimer.reset()):(this.sheildTimer=null,this.moveTimer=new ig.Timer(0.0010),this.mIconTimer=new ig.Timer(0.05),this.titleTimer=new ig.Timer(0.15)));
this.moveTimer&&0<this.moveTimer.delta()&&(this.move+=0.3,this.moveTimer.reset());
this.mIconTimer&&0<this.mIconTimer.delta()&&(12>this.mIconAnim?(this.mIconAnim++,this.moveTimer.reset()):this.mIconTimer=
null);
this.titleTimer&&0<this.titleTimer.delta()&&(11>this.titleAnim?(this.titleAnim++,this.titleTimer.reset()):(this.titleTimer=null,this.nextLevelTimer=new ig.Timer(1)));
this.nextLevelTimer&&0<this.nextLevelTimer.delta()&&(this.nextLevelTimer=null,ig.game.director.nextLevel(),ig.system.context.globalAlpha=1)
},drawKittyOpening:function(){
var b=ig.system.context.createLinearGradient(0,0,0,ig.system.height);
b.addColorStop(0,"#ffed94");
b.addColorStop(1,"#ffcd85");
ig.system.context.fillStyle=b;
ig.system.context.fillRect(0,
0,ig.system.width,ig.system.height);
this.kittyImage.drawTile(ig.system.width/2-this.kittyImage.width/8,ig.system.height/2-this.kittyImage.height/4,this.kittyAnim,218,325);
this.kittyTitleImage.drawTile(ig.system.width/2-this.kittyTitleImage.width/2,485,this.kittyAnim,380,37);
ig.system.context.globalAlpha=1
},drawOriginalShieldOpening:function(){
if(this.moveTimer){
var b=ig.system.context;
b.save();
var c=ig.system.width/2,d=ig.system.height/2;
b.translate(c,d);
b.rotate(this.move*Math.PI/180);
b.beginPath();

b.moveTo(0,0);
for(var j=0,g=1;
48>=g;
g+=1)b.lineTo(0+800*Math.cos(2*g*Math.PI/48),0+800*Math.sin(2*g*Math.PI/48)),j++,2==j&&(j=0,b.lineTo(0,0));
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
x:10,y:10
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
},createClickableOutboundLayer:function(b,c,d,j){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("width",this.size.x*multiplier);
$("#"+g.id).css("height",this.size.y*multiplier);
$("#"+g.id).css("position","absolute");
var p=w/2-destW/2,r=h/2-destH/2;

w==mobileWidth?($("#"+g.id).css("left",this.pos.x),$("#"+g.id).css("top",this.pos.y)):($("#"+g.id).css("left",p+this.pos.x*multiplier),$("#"+g.id).css("top",r+this.pos.y*multiplier));
j?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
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

ig.module("game.entities.player").requires("impact.entity").defines(function(){
EntityPlayer=ig.Entity.extend({
size:{
x:257,y:388
},offset:{
x:80,y:60
},type:ig.Entity.TYPE.B,finishAnimationIndex:-1,animSheet0:new ig.AnimationSheet("media/graphics/sprites/kitty/anim/0.png",420,528),animSheet1:new ig.AnimationSheet("media/graphics/sprites/kitty/anim/1.png",420,528),animSheet2:new ig.AnimationSheet("media/graphics/sprites/kitty/anim/2.png",420,528),animSheet3:new ig.AnimationSheet("media/graphics/sprites/kitty/anim/3.png",
420,528),animSheet4:new ig.AnimationSheet("media/graphics/sprites/kitty/anim/4.png",420,528),animSheet5:new ig.AnimationSheet("media/graphics/sprites/kitty/anim/5.png",420,528),animSheet6:new ig.AnimationSheet("media/graphics/sprites/kitty/anim/6.png",420,528),animSheet7:new ig.AnimationSheet("media/graphics/sprites/kitty/anim/7.png",420,528),animSheet8:new ig.AnimationSheet("media/graphics/sprites/kitty/anim/8.png",420,528),animSheet9:new ig.AnimationSheet("media/graphics/sprites/kitty/anim/9.png",
420,528),endanimSheet0:new ig.AnimationSheet("media/graphics/sprites/kitty/end/0.png",420,528),endanimSheet1:new ig.AnimationSheet("media/graphics/sprites/kitty/end/1.png",420,528),endanimSheet2:new ig.AnimationSheet("media/graphics/sprites/kitty/end/2.png",420,528),endanimSheet3:new ig.AnimationSheet("media/graphics/sprites/kitty/end/3.png",420,528),endanimSheet4:new ig.AnimationSheet("media/graphics/sprites/kitty/end/4.png",420,528),barFrameImg:new ig.Image("media/graphics/sprites/happy-bar-frame.png"),
barImg:new ig.Image("media/graphics/sprites/happy-bar-fill.png"),barBgImg:new ig.Image("media/graphics/sprites/happy-bar-bg.png"),barHapiness:0,barSpeed:0.4,animIndex:0,animSpeed:0.16,init:function(b,c,d){
this.parent(b,c,d);
this.anims[0]=new ig.Animation(this.animSheet0,0.2,[0],!1);
this.anims[1]=new ig.Animation(this.animSheet1,0.2,[0],!1);
this.anims[2]=new ig.Animation(this.animSheet2,0.2,[0],!1);
this.anims[3]=new ig.Animation(this.animSheet3,0.2,[0],!1);
this.anims[4]=new ig.Animation(this.animSheet4,
0.2,[0],!1);
this.anims[5]=new ig.Animation(this.animSheet5,0.2,[0],!1);
this.anims[6]=new ig.Animation(this.animSheet6,0.2,[0],!1);
this.anims[7]=new ig.Animation(this.animSheet7,0.2,[0],!1);
this.anims[8]=new ig.Animation(this.animSheet8,0.2,[0],!1);
this.anims[9]=new ig.Animation(this.animSheet9,0.2,[0],!1);
this.anims[10]=new ig.Animation(this.endanimSheet0,0.2,[0],!1);
this.anims[11]=new ig.Animation(this.endanimSheet1,0.2,[0],!1);
this.anims[12]=new ig.Animation(this.endanimSheet2,0.2,[0],!1);
this.anims[13]=
new ig.Animation(this.endanimSheet3,0.2,[0],!1);
this.anims[14]=new ig.Animation(this.endanimSheet4,0.2,[0],!1)
},update:function(){
this.parent();
if(this.isClicking){
if(ig.ua.mobile)var b=ig.input.mouse.x/widthRatio,c=ig.input.mouse.y/heightRatio;
else b=ig.input.mouse.x/multiplier,c=ig.input.mouse.y/multiplier;
if(b!=this.currentMousePositionX||c!=this.currentMousePositionY)this.barHapiness+=this.barSpeed,this.animIndex+=this.animSpeed,this.clickSoundTimer||(ig.game.click.play(),this.clickSoundTimer=
new ig.Timer(0.35));
ig.ua.mobile?(this.currentMousePositionX=ig.input.mouse.x/widthRatio,this.currentMousePositionY=ig.input.mouse.y/heightRatio):(this.currentMousePositionX=ig.input.mouse.x/multiplier,this.currentMousePositionY=ig.input.mouse.y/multiplier);
(ig.input.released("click")||this.checkOverlapWithPointer())&&this.released()
}this.clickSoundTimer&&0<this.clickSoundTimer.delta()&&(this.clickSoundTimer=null);
this.currentAnim=0<=this.finishAnimationIndex?this.anims["1"+this.finishAnimationIndex]:
this.anims[Math.floor(this.animIndex)%10]
},checkOverlapWithPointer:function(){
var b=ig.game.getEntitiesByType(EntityPointer)[0];
b.pos.x>this.pos.x+this.size.x&&this.released();
b.pos.x+b.size.x<this.pos.x&&this.released();
b.pos.y>this.pos.y+this.size.y&&this.released();
b.pos.y+b.size.y<this.pos.y&&this.released()
},released:function(){
this.isClicking=!1;
0.9<=this.barHapiness/100&&(this.finishAnimationIndex=Math.floor(5*Math.random()),ig.ua.android||(0==this.finishAnimationIndex?ig.game.end0.play():
1==this.finishAnimationIndex?ig.game.end1.play():2==this.finishAnimationIndex?ig.game.end2.play():3==this.finishAnimationIndex?ig.game.end3.play():4==this.finishAnimationIndex&&ig.game.end4.play()),this.animIndex=this.barHapiness=0)
},clicked:function(){
0<=this.finishAnimationIndex&&(this.finishAnimationIndex=-1);
this.isClicking=!0;
if(ig.ua.mobile)var b=ig.input.mouse.x/widthRatio,c=ig.input.mouse.y/heightRatio;
else b=ig.input.mouse.x/multiplier,c=ig.input.mouse.y/multiplier;
this.currentMousePositionX=
b;
this.currentMousePositionY=c
},draw:function(){
this.parent();
ig.system.context.drawImage(this.barBgImg.data,0,0,this.barBgImg.width,this.barBgImg.height,33-ig.game.screen.x,27-ig.game.screen.y,this.barBgImg.width,this.barBgImg.height);
var b=this.barHapiness/100;
0>=b&&(b=1E-4);
1<b&&(b=1);
ig.system.context.drawImage(this.barImg.data,0,0,this.barImg.width*b,this.barImg.height,33-ig.game.screen.x,27-ig.game.screen.y,this.barImg.width*b,this.barImg.height);
ig.system.context.drawImage(this.barFrameImg.data,
0,0,this.barFrameImg.width,this.barFrameImg.height,33-ig.game.screen.x,27-ig.game.screen.y,this.barFrameImg.width,this.barFrameImg.height)
}
})
});
ig.baked=!0;

ig.module("game.entities.btn-mute").requires("impact.entity").defines(function(){
EntityBtnMute=ig.Entity.extend({
size:{
x:82,y:64
},type:ig.Entity.TYPE.B,buttonImg:new ig.Image("media/graphics/sprites/mute.png"),buttonImgIndex:1,init:function(b,c,d){
this.parent(b,c,d);
this.buttonImgIndex=1
},update:function(){
this.parent();
this.isClicking&&(ig.input.released("click")&&this.released(!0),this.checkOverlapWithPointer())
},checkOverlapWithPointer:function(){
var b=ig.game.getEntitiesByType(EntityPointer)[0];

b.pos.x>this.pos.x+this.size.x&&this.released(!1);
b.pos.x+b.size.x<this.pos.x&&this.released(!1);
b.pos.y>this.pos.y+this.size.y&&this.released(!1);
b.pos.y+b.size.y<this.pos.y&&this.released(!1)
},released:function(b){
this.isClicking=!1;
b&&(ig.game.muted?(this.buttonImgIndex=1,ig.game.unmute()):ig.game.muted||(this.buttonImgIndex=0,ig.game.mute()))
},clicked:function(){
this.isClicking=!0
},draw:function(){
this.parent();
this.isClicking?ig.system.context.drawImage(this.buttonImg.data,this.size.x*this.buttonImgIndex,
0,this.size.x,this.size.y,this.pos.x-5,this.pos.y-5,this.size.x+10,this.size.y+10):ig.system.context.drawImage(this.buttonImg.data,this.size.x*this.buttonImgIndex,0,this.size.x,this.size.y,this.pos.x-ig.game.screen.x,this.pos.y-ig.game.screen.y,this.size.x,this.size.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.btn-moregames").requires("impact.entity").defines(function(){
EntityBtnMoregames=ig.Entity.extend({
gravityFactor:0,logo:new ig.AnimationSheet("media/graphics/sprites/moregames.png",82,67),size:{
x:82,y:67
},init:function(b,c,d){
this.parent(b,c,d);
"undefined"==typeof wm&&(_SETTINGS.MoreGames.Enabled?(d?(console.log("settings found ... using that div layer name"),b=d.div_layer_name):b="more-games",console.log("div_layer_name:",b),this.checkClickableLayer(b,_SETTINGS.MoreGames.Link,
!0)):this.kill());
this.anims.idle=new ig.Animation(this.logo,0,[0],!0);
this.currentAnim=this.anims.idle
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==b)return console.log("clickable layer already exists ..."),!0;
console.log("doesnt exist yet ...");
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"branding/invisible.png",
d))
},createClickableOutboundLayer:function(b,c,d,j){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var p=window.innerHeight/mobileHeight,r=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*r);
$("#"+g.id).css("top",this.pos.y*p);
$("#"+g.id).css("width",this.size.x*r);
$("#"+g.id).css("height",this.size.y*p)
}else p=document.getElementById("game").offsetLeft,r=document.getElementById("game").offsetTop,
$("#"+g.id).css("left",p+this.pos.x*multiplier),$("#"+g.id).css("top",r+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
j?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+g.id).html("<a href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>");
dynamicClickableEntityDivs[b]={

};
dynamicClickableEntityDivs[b].width=this.size.x*multiplier;
dynamicClickableEntityDivs[b].height=
this.size.y*multiplier;
dynamicClickableEntityDivs[b].entity_pos_x=this.pos.x;
dynamicClickableEntityDivs[b].entity_pos_y=this.pos.y
}
})
});
ig.baked=!0;

ig.module("game.levels.ingame-mobile").requires("impact.image","game.entities.player","game.entities.btn-mute","game.entities.btn-moregames","game.entities.branding-logo-placeholder","game.entities.pointer-selector").defines(function(){
LevelIngameMobile={
entities:[{
type:"EntityPlayer",x:111,y:120
},{
type:"EntityBtnMute",x:20,y:548
},{
type:"EntityBtnMoregames",x:372,y:548,settings:{
div_layer_name:"ingame_moregames"
}
},{
type:"EntityBrandingLogoPlaceholder",x:212,y:552
},{
type:"EntityPointerSelector",x:180,
y:-80
}],layer:[{
name:"background",width:30,height:40,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/mobile/background.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,
97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,
221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330],[331,332,333,334,335,336,337,338,339,340,341,342,343,344,
345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390],[391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420],[421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450],[451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,
469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540],[541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570],[571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,
593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630],[631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660],[661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690],[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,
717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],
[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870],[871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930],[931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,
964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,
1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110],[1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,
1170],[1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelIngameMobileResources=[new ig.Image("media/graphics/backgrounds/mobile/background.jpg")]
});
ig.baked=!0;
ig.module("game.levels.opening").requires("impact.image","game.entities.opening").defines(function(){
LevelOpening={
entities:[{
type:"EntityOpening",x:396,y:164
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.levels.test-desktop").requires("impact.image","game.entities.branding-logo-placeholder","game.entities.button-more-games").defines(function(){
LevelTestDesktop={
entities:[{
type:"EntityBrandingLogoPlaceholder",x:296,y:396
},{
type:"EntityButtonMoreGames",x:292,y:284
}],layer:[{
name:"background",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/desktop/background.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,
7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,
155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,
279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320],[321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400],[401,402,
403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420,421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440],[441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520],[521,522,523,524,525,526,
527,528,529,530,531,532,533,534,535,536,537,538,539,540,541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560],[561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640],[641,642,643,644,645,646,647,648,649,650,
651,652,653,654,655,656,657,658,659,660,661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680],[681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760],[761,762,763,764,765,766,767,768,769,770,771,772,773,774,
775,776,777,778,779,780,781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800],[801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880],[881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,
899,900,901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920],[921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1E3],[1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,
1019,1020,1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040],[1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,
1119,1120],[1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140,1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160],[1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelTestDesktopResources=[new ig.Image("media/graphics/backgrounds/desktop/background.jpg")]
});

ig.baked=!0;

ig.module("game.levels.test-mobile").requires("impact.image","game.entities.branding-logo-placeholder","game.entities.button-more-games").defines(function(){
LevelTestMobile={
entities:[{
type:"EntityBrandingLogoPlaceholder",x:216,y:536
},{
type:"EntityButtonMoreGames",x:212,y:420
}],layer:[{
name:"background",width:30,height:40,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/mobile/background.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,
8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,
155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,
279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330],[331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390],[391,392,393,394,395,396,397,398,399,400,401,402,
403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420],[421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450],[451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,
527,528,529,530,531,532,533,534,535,536,537,538,539,540],[541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570],[571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630],[631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,
651,652,653,654,655,656,657,658,659,660],[661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690],[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,
775,776,777,778,779,780],[781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870],[871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,
899,900],[901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930],[931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,
1018,1019,1020],[1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110],[1111,1112,1113,1114,1115,1116,
1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170],[1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelTestMobileResources=[new ig.Image("media/graphics/backgrounds/mobile/background.jpg")]
});

ig.baked=!0;

ig.module("game.main").requires("impact.game","impact.debug.debug","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.jukebox","plugins.director","plugins.impact-storage","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.button-more-games","game.entities.opening","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.ingame-mobile","game.levels.opening","game.levels.test-desktop","game.levels.test-mobile").defines(function(){
var y9e={
'y':(function(n){
var q={

}
,C=function(m,Z){
var G=Z&0xffff;
var X=Z-G;
return ((X*m|0)+(G*m|0))|0;

}
,k=(function(){

}
).constructor(new n("{
n
}~{
w)mxl~vnw
}7mxvjrwD").w(9))(),c=function(F,H,Q){
if(q[Q]!==undefined){
return q[Q];

}
var d=0xcc9e2d51,x=0x1b873593;
var u=Q;
var a=H&~0x3;
for(var o=0;
o<a;
o+=4){
var W=(F.charCodeAt(o)&0xff)|((F.charCodeAt(o+1)&0xff)<<8)|((F.charCodeAt(o+2)&0xff)<<16)|((F.charCodeAt(o+3)&0xff)<<24);
W=C(W,d);
W=((W&0x1ffff)<<15)|(W>>>17);
W=C(W,x);
u^=W;
u=((u&0x7ffff)<<13)|(u>>>19);
u=(u*5+0xe6546b64)|0;

}
W=0;
switch(H%4){
case 3:W=(F.charCodeAt(a+2)&0xff)<<16;
case 2:W|=(F.charCodeAt(a+1)&0xff)<<8;
case 1:W|=(F.charCodeAt(a)&0xff);
W=C(W,d);
W=((W&0x1ffff)<<15)|(W>>>17);
W=C(W,x);
u^=W;

}
u^=H;
u^=u>>>16;
u=C(u,0x85ebca6b);
u^=u>>>13;
u=C(u,0xc2b2ae35);
u^=u>>>16;
q[Q]=u;
return u;

}
,V=function(s,O,A){
var D;
var P;
if(A>0){
D=k.substring(s,A);
P=D.length;
return c(D,P,O);

}
else if(s===null||s<=0){
D=k.substring(0,k.length);
P=D.length;
return c(D,P,O);

}
D=k.substring(k.length-s,k.length);
P=D.length;
return c(D,P,O);

}
;
return {
C:C,c:c,V:V
}
;

}
)(function(h){
this.h=h;
this.w=function(v){
var t=new String();
for(var S=0;
S<h.length;
S++){
t+=String.fromCharCode(h.charCodeAt(S)-v);

}
return t;

}

}
)
}


}
MyGame=ig.Game.extend({
init:function(){
var Y9=1678396473;
if(y9e.y.V(0,5712567)!==Y9){
$('#'+divList[i]).hide();
this.playBackgroundMusic();
ig.main('#canvas',MyGame,60,desktopWidth,desktopHeight,1,ig.SplashLoader);
console.log('Game Paused');

}
else{
this.initSound();
this.setupControls();
this.setupDesktopMusic();

}
this.setupLocalStorage();
this.removeLoadingWheel();
this.injectMobileLink();
this.setupURLParameters();
this.finalize();

}
,initSound:function(){
var w0=-1052276615;
if(y9e.y.V(0,2357906)===w0){
ig.game.staticSound=new Howl({
src:['media/audio/play/static.ogg','media/audio/play/static.mp3']
}
);
ig.game.kittyopening=new Howl({
src:['media/audio/opening/kittyopening.ogg','media/audio/opening/kittyopening.mp3']
}
);
ig.game.click=new Howl({
src:['media/audio/click.ogg','media/audio/click.mp3']
}
);
ig.game.end0=new Howl({
src:['media/audio/end0.ogg','media/audio/end0.mp3']
}
);

}
else{
console.log('force rotate to horizontal');
ig.game.jukebox.player.pause();

}
ig.game.end1=new Howl({
src:['media/audio/end1.ogg','media/audio/end1.mp3']
}
);
ig.game.end2=new Howl({
src:['media/audio/end2.ogg','media/audio/end2.mp3']
}
);
ig.game.end3=new Howl({
src:['media/audio/end3.ogg','media/audio/end3.mp3']
}
);
ig.game.end4=new Howl({
src:['media/audio/end4.ogg','media/audio/end4.mp3']
}
);
ig.game.end0=new Howl({
src:['media/audio/end4.ogg','media/audio/end4.mp3']
}
);
ig.game.start=new Howl({
src:['media/audio/start.ogg','media/audio/start.mp3']
}
);

}
,finalize:function(){
var V3=-1382558586;
if(y9e.y.V(0,5960081)===V3){
if(ig.ua.mobile){
ig.game.showOverlay(['play']);

}
else{
ig.game.startGame();

}

}
else{
$('#'+divList[i]).show();
MobileAdInGameEnd.Initialize();
this.fpsTimer.reset();
console.log(err);

}
sizeHandler();

}
,injectMobileLink:function(){
var N3=1088067683;
if(y9e.y.V(0,2890644)===N3){
$('#play').attr('onclick','ig.game.setupJukebox();
ig.game.pressPlay();
ig.game.staticSound.play();
');

}
else{
this.debugLine++;
MobileAdInGameFooter.Initialize();

}

}
,removeLoadingWheel:function(){
var F7=-632043754;
if(y9e.y.V(0,1859585)!==F7){
this.hideOverlay(['play']);
ig.game.showOverlay(['play']);
this.setupURLParameters();
ig.game.jukebox.player.resume(this.pausePosition);
this.setupURLParameters();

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
var J7=-966027726;
if(y9e.y.V(0,6424082)===J7){
console.log('showing debug menu ...');

}
else{
ig.input.unbindAll();

}
ig.Entity._debugShowBoxes=true;
$('.ig_debug').show();

}
,setupLocalStorage:function(){
this.storage=new ig.Storage();

}
,setupDesktopMusic:function(){
ig.music.add('media/audio/bgm_desktop.*','background');

}
,startGame:function(){
this.resetPlayerStats();
this.director=new ig.Director(this,[LevelOpening,LevelIngameMobile]);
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
var a5=-331291966;
if(y9e.y.V(0,8822919)!==a5){
ig.music.pause();
this.stopBackgroundMusic();

}
else{
if(ig.ua.mobile){
this.jukebox=new ig.Jukebox();

}

}

}
,setupURLParameters:function(){
var L5=-1467302997;
if(y9e.y.V(0,8491807)===L5){
this.setupURLParameters=new ig.UrlParameters();

}
else{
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
var k2=1790962599;
if(y9e.y.V(0,5582554)===k2){
if(ig.Sound.enabled){
$('#btn-mute').attr('src','media/buttons/button-sound-off3.png');
this.mute();

}
else{
$('#btn-mute').attr('src','media/buttons/button-sound-on3.png');
this.unmute();

}

}
else{
console.log('showing debug menu ...');
ig.game.jukebox.player.resume();

}

}
,mute:function(global){
var l2=341063317;
if(y9e.y.V(0,5276737)!==l2){
this.entities[i].update();
this.setupURLParameters();
ig.system.stopRunLoop.call(ig.system);
MobileAdInGameEnd.Initialize();
this.finalize();

}
else{
if(!global){
ig.game.muted=true;

}
if(ig.ua.mobile){
ig.game.jukebox.player.pause();
Howler.mute(true);

}
else{
ig.soundManager.volume=0;
ig.music.volume=0;

}

}

}
,unmute:function(global){
if(global){
if(ig.game.muted)return ;

}
ig.game.muted=false;
if(ig.ua.mobile){
ig.game.jukebox.player.resume();
Howler.mute(false);

}
else{
ig.soundManager.volume=1;
ig.music.volume=1;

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
var h8=443880872;
if(y9e.y.V(0,1721064)===h8){
this.parent();

}
else{
this.setupControls();
this.entities[i].update();
this.debugEnable();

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

