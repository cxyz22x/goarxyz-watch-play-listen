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
excellent:"Excellent!",towergod:"TOWER GOD!",perfect:"PERFECT!",good:"GOOD!",coindoubling:"Coin doubling...",
tap:"Tap...",tap2:"Tap when correctly aligned"
},Button:{
best:"BEST: ",coinx2:"COINS X2",insurance:"INSURANCE",insurance2:"Insurance"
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
Enabled:!0,Link:"https://example.invalid/game/links/mobile"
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
function d(r,b,x){
if(x===c&&1===r.nodeType)if(x="data-"+b.replace(sc,"-$1").toLowerCase(),x=r.getAttribute(x),"string"==typeof x){
try{
x="true"===x?!0:"false"===x?!1:"null"===x?null:+x+""===x?+x:tc.test(x)?f.parseJSON(x):x
}catch(e){

}f.data(r,b,x)
}else x=c;
return x
}function j(r){
for(var b in r)if(!("data"===b&&f.isEmptyObject(r[b]))&&"toJSON"!==b)return!1;
return!0
}function g(){
return!1
}function n(){
return!0
}function q(r){
return!r||!r.parentNode||11===r.parentNode.nodeType
}function u(r,
b){
do r=r[b];
while(r&&1!==r.nodeType);
return r
}function e(r,b,c){
b=b||0;
if(f.isFunction(b))return f.grep(r,function(r,f){
return!!b.call(r,f,r)===c
});
if(b.nodeType)return f.grep(r,function(r){
return r===b===c
});
if("string"==typeof b){
var e=f.grep(r,function(r){
return 1===r.nodeType
});
if(uc.test(b))return f.filter(b,e,!c);
b=f.filter(b,e)
}return f.grep(r,function(r){
return 0<=f.inArray(r,b)===c
})
}function l(r){
var b=ub.split("|");
r=r.createDocumentFragment();
if(r.createElement)for(;
b.length;
)r.createElement(b.pop());

return r
}function p(r,b){
if(1===b.nodeType&&f.hasData(r)){
var c,e,d;
e=f._data(r);
var A=f._data(b,e),v=e.events;
if(v)for(c in delete A.handle,A.events={

},v){
e=0;
for(d=v[c].length;
e<d;
e++)f.event.add(b,c,v[c][e])
}A.data&&(A.data=f.extend({

},A.data))
}
}function s(r,b){
var c;
1===b.nodeType&&(b.clearAttributes&&b.clearAttributes(),b.mergeAttributes&&b.mergeAttributes(r),c=b.nodeName.toLowerCase(),"object"===c?(b.parentNode&&(b.outerHTML=r.outerHTML),f.support.html5Clone&&r.innerHTML&&!f.trim(b.innerHTML)&&
(b.innerHTML=r.innerHTML)):"input"===c&&vb.test(r.type)?(b.defaultChecked=b.checked=r.checked,b.value!==r.value&&(b.value=r.value)):"option"===c?b.selected=r.defaultSelected:"input"===c||"textarea"===c?b.defaultValue=r.defaultValue:"script"===c&&b.text!==r.text&&(b.text=r.text),b.removeAttribute(f.expando))
}function t(r){
return"undefined"!=typeof r.getElementsByTagName?r.getElementsByTagName("*"):"undefined"!=typeof r.querySelectorAll?r.querySelectorAll("*"):[]
}function y(r){
vb.test(r.type)&&(r.defaultChecked=
r.checked)
}function F(r,b){
if(b in r)return b;
for(var c=b.charAt(0).toUpperCase()+b.slice(1),f=b,e=wb.length;
e--;
)if(b=wb[e]+c,b in r)return b;
return f
}function K(r,b){
return r=b||r,"none"===f.css(r,"display")||!f.contains(r.ownerDocument,r)
}function G(r,b){
for(var c,e,d=[],A=0,v=r.length;
A<v;
A++)c=r[A],c.style&&(d[A]=f._data(c,"olddisplay"),b?(!d[A]&&"none"===c.style.display&&(c.style.display=""),""===c.style.display&&K(c)&&(d[A]=f._data(c,"olddisplay",da(c.nodeName)))):(e=N(c,"display"),!d[A]&&
"none"!==e&&f._data(c,"olddisplay",e)));
for(A=0;
A<v;
A++)if(c=r[A],c.style&&(!b||"none"===c.style.display||""===c.style.display))c.style.display=b?d[A]||"":"none";
return r
}function E(r,b,c){
return(r=vc.exec(b))?Math.max(0,r[1]-(c||0))+(r[2]||"px"):b
}function C(r,b,c,e){
b=c===(e?"border":"content")?4:"width"===b?1:0;
for(var d=0;
4>b;
b+=2)"margin"===c&&(d+=f.css(r,c+ea[b],!0)),e?("content"===c&&(d-=parseFloat(N(r,"padding"+ea[b]))||0),"margin"!==c&&(d-=parseFloat(N(r,"border"+ea[b]+"Width"))||0)):(d+=
parseFloat(N(r,"padding"+ea[b]))||0,"padding"!==c&&(d+=parseFloat(N(r,"border"+ea[b]+"Width"))||0));
return d
}function Z(r,b,c){
var e="width"===b?r.offsetWidth:r.offsetHeight,d=!0,A=f.support.boxSizing&&"border-box"===f.css(r,"boxSizing");
if(0>=e||null==e){
e=N(r,b);
if(0>e||null==e)e=r.style[b];
if(xa.test(e))return e;
d=A&&(f.support.boxSizingReliable||e===r.style[b]);
e=parseFloat(e)||0
}return e+C(r,b,c||(A?"border":"content"),d)+"px"
}function da(r){
if(Wa[r])return Wa[r];
var b=f("<"+r+">").appendTo(z.body),
c=b.css("display");
b.remove();
if("none"===c||""===c){
la=z.body.appendChild(la||f.extend(z.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!ma||!la.createElement)ma=(la.contentWindow||la.contentDocument).document,ma.write("<!doctype html><html><body>"),ma.close();
b=ma.body.appendChild(ma.createElement(r));
c=N(b,"display");
z.body.removeChild(la)
}return Wa[r]=c,c
}function H(b,m,c,e){
var d;
if(f.isArray(m))f.each(m,function(m,f){
c||wc.test(b)?e(b,f):H(b+"["+("object"==typeof f?m:"")+"]",
f,c,e)
});
else if(!c&&"object"===f.type(m))for(d in m)H(b+"["+d+"]",m[d],c,e);
else e(b,m)
}function xb(b){
return function(m,c){
"string"!=typeof m&&(c=m,m="*");
var e,d,A=m.toLowerCase().split(fa),v=0,l=A.length;
if(f.isFunction(c))for(;
v<l;
v++)e=A[v],(d=/^\+/.test(e))&&(e=e.substr(1)||"*"),e=b[e]=b[e]||[],e[d?"unshift":"push"](c)
}
}function ya(b,m,x,f,e,d){
e=e||m.dataTypes[0];
d=d||{

};
d[e]=!0;
var v;
e=b[e];
for(var l=0,g=e?e.length:0,p=b===Xa;
l<g&&(p||!v);
l++)v=e[l](m,x,f),"string"==typeof v&&(!p||d[v]?v=
c:(m.dataTypes.unshift(v),v=ya(b,m,x,f,v,d)));
return(p||!v)&&!d["*"]&&(v=ya(b,m,x,f,"*",d)),v
}function yb(b,m){
var x,e,d=f.ajaxSettings.flatOptions||{

};
for(x in m)m[x]!==c&&((d[x]?b:e||(e={

}))[x]=m[x]);
e&&f.extend(!0,b,e)
}function zb(){
try{
return new b.XMLHttpRequest
}catch(r){

}
}function Ab(){
return setTimeout(function(){
za=c
},0),za=f.now()
}function Bb(b,m,c){
var e,d=0,A=Aa.length,v=f.Deferred().always(function(){
delete l.elem
}),l=function(){
for(var m=za||Ab(),m=Math.max(0,g.startTime+g.duration-m),
c=1-(m/g.duration||0),x=0,f=g.tweens.length;
x<f;
x++)g.tweens[x].run(c);
return v.notifyWith(b,[g,c,m]),1>c&&f?m:(v.resolveWith(b,[g]),!1)
},g=v.promise({
elem:b,props:f.extend({

},m),opts:f.extend(!0,{
specialEasing:{

}
},c),originalProperties:m,originalOptions:c,startTime:za||Ab(),duration:c.duration,tweens:[],createTween:function(m,c){
var x=f.Tween(b,g.opts,m,c,g.opts.specialEasing[m]||g.opts.easing);
return g.tweens.push(x),x
},stop:function(m){
for(var c=0,x=m?g.tweens.length:0;
c<x;
c++)g.tweens[c].run(1);

return m?v.resolveWith(b,[g,m]):v.rejectWith(b,[g,m]),this
}
});
m=g.props;
c=g.opts.specialEasing;
var p,j,s,n;
for(e in m)if(p=f.camelCase(e),j=c[p],s=m[e],f.isArray(s)&&(j=s[1],s=m[e]=s[0]),e!==p&&(m[p]=s,delete m[e]),(n=f.cssHooks[p])&&"expand"in n)for(e in s=n.expand(s),delete m[p],s)e in m||(m[e]=s[e],c[e]=j);
else c[p]=j;
for(;
d<A;
d++)if(e=Aa[d].call(g,b,m,g.opts))return e;
var t=g;
f.each(m,function(b,r){
for(var m=(ra[b]||[]).concat(ra["*"]),c=0,x=m.length;
c<x&&!m[c].call(t,b,r);
c++);

});
return f.isFunction(g.opts.start)&&
g.opts.start.call(b,g),f.fx.timer(f.extend(l,{
anim:g,queue:g.opts.queue,elem:b
})),g.progress(g.opts.progress).done(g.opts.done,g.opts.complete).fail(g.opts.fail).always(g.opts.always)
}function P(b,m,c,f,e){
return new P.prototype.init(b,m,c,f,e)
}function Ba(b,m){
var c,f={
height:b
},e=0;
for(m=m?1:0;
4>e;
e+=2-m)c=ea[e],f["margin"+c]=f["padding"+c]=b;
return m&&(f.opacity=f.width=b),f
}function Cb(b){
return f.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var Db,Ca,z=b.document,yc=b.location,
zc=b.navigator,Ac=b.jQuery,Bc=b.$,Eb=Array.prototype.push,Y=Array.prototype.slice,Fb=Array.prototype.indexOf,Cc=Object.prototype.toString,Ya=Object.prototype.hasOwnProperty,Za=String.prototype.trim,f=function(b,m){
return new f.fn.init(b,m,Db)
},Da=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Dc=/\S/,fa=/\s+/,Ec=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Fc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Gb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Gc=/^[\],:{

}\s]*$/,Hc=/(?:^|:|,)(?:\s*\[)+/g,Ic=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,
Jc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,Kc=/^-ms-/,Lc=/-([\da-z])/gi,Mc=function(b,m){
return(m+"").toUpperCase()
},Ea=function(){
z.addEventListener?(z.removeEventListener("DOMContentLoaded",Ea,!1),f.ready()):"complete"===z.readyState&&(z.detachEvent("onreadystatechange",Ea),f.ready())
},Hb={

};
f.fn=f.prototype={
constructor:f,init:function(b,m,x){
var e,d;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&
">"===b.charAt(b.length-1)&&3<=b.length?e=[null,b,null]:e=Fc.exec(b);
if(e&&(e[1]||!m)){
if(e[1])return m=m instanceof f?m[0]:m,d=m&&m.nodeType?m.ownerDocument||m:z,b=f.parseHTML(e[1],d,!0),Gb.test(e[1])&&f.isPlainObject(m)&&this.attr.call(b,m,!0),f.merge(this,b);
if((m=z.getElementById(e[2]))&&m.parentNode){
if(m.id!==e[2])return x.find(b);
this.length=1;
this[0]=m
}return this.context=z,this.selector=b,this
}return!m||m.jquery?(m||x).find(b):this.constructor(m).find(b)
}return f.isFunction(b)?x.ready(b):
(b.selector!==c&&(this.selector=b.selector,this.context=b.context),f.makeArray(b,this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return Y.call(this)
},get:function(b){
return null==b?this.toArray():0>b?this[this.length+b]:this[b]
},pushStack:function(b,m,c){
b=f.merge(this.constructor(),b);
return b.prevObject=this,b.context=this.context,"find"===m?b.selector=this.selector+(this.selector?" ":"")+c:m&&(b.selector=this.selector+"."+m+"("+c+")"),b
},each:function(b,
m){
return f.each(this,b,m)
},ready:function(b){
return f.ready.promise().done(b),this
},eq:function(b){
return b=+b,-1===b?this.slice(b):this.slice(b,b+1)
},first:function(){
return this.eq(0)
},last:function(){
return this.eq(-1)
},slice:function(){
return this.pushStack(Y.apply(this,arguments),"slice",Y.call(arguments).join(","))
},map:function(b){
return this.pushStack(f.map(this,function(m,c){
return b.call(m,c,m)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Eb,sort:[].sort,splice:[].splice
};

f.fn.init.prototype=f.fn;
f.extend=f.fn.extend=function(){
var b,m,x,e,d,A,v=arguments[0]||{

},g=1,l=arguments.length,p=!1;
"boolean"==typeof v&&(p=v,v=arguments[1]||{

},g=2);
"object"!=typeof v&&!f.isFunction(v)&&(v={

});
for(l===g&&(v=this,--g);
g<l;
g++)if(null!=(b=arguments[g]))for(m in b)x=v[m],e=b[m],v!==e&&(p&&e&&(f.isPlainObject(e)||(d=f.isArray(e)))?(d?(d=!1,A=x&&f.isArray(x)?x:[]):A=x&&f.isPlainObject(x)?x:{

},v[m]=f.extend(p,A,e)):e!==c&&(v[m]=e));
return v
};
f.extend({
noConflict:function(r){
return b.$===
f&&(b.$=Bc),r&&b.jQuery===f&&(b.jQuery=Ac),f
},isReady:!1,readyWait:1,holdReady:function(b){
b?f.readyWait++:f.ready(!0)
},ready:function(b){
if(!(!0===b?--f.readyWait:f.isReady)){
if(!z.body)return setTimeout(f.ready,1);
f.isReady=!0;
!0!==b&&0<--f.readyWait||(Ca.resolveWith(z,[f]),f.fn.trigger&&f(z).trigger("ready").off("ready"))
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
return null==b?String(b):Hb[Cc.call(b)]||"object"
},isPlainObject:function(b){
if(!b||"object"!==f.type(b)||b.nodeType||f.isWindow(b))return!1;
try{
if(b.constructor&&!Ya.call(b,"constructor")&&!Ya.call(b.constructor.prototype,"isPrototypeOf"))return!1
}catch(m){
return!1
}for(var x in b);
return x===c||Ya.call(b,x)
},isEmptyObject:function(b){
for(var m in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,m,c){
var e;
return!b||"string"!=typeof b?null:
("boolean"==typeof m&&(c=m,m=0),m=m||z,(e=Gb.exec(b))?[m.createElement(e[1])]:(e=f.buildFragment([b],m,c?null:[]),f.merge([],(e.cacheable?f.clone(e.fragment):e.fragment).childNodes)))
},parseJSON:function(r){
if(!r||"string"!=typeof r)return null;
r=f.trim(r);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(r);
if(Gc.test(r.replace(Ic,"@").replace(Jc,"]").replace(Hc,"")))return(new Function("return "+r))();
f.error("Invalid JSON: "+r)
},parseXML:function(r){
var m,x;
if(!r||"string"!=typeof r)return null;
try{
b.DOMParser?
(x=new DOMParser,m=x.parseFromString(r,"text/xml")):(m=new ActiveXObject("Microsoft.XMLDOM"),m.async="false",m.loadXML(r))
}catch(e){
m=c
}return(!m||!m.documentElement||m.getElementsByTagName("parsererror").length)&&f.error("Invalid XML: "+r),m
},noop:function(){

},globalEval:function(r){
r&&Dc.test(r)&&(b.execScript||function(r){
b.eval.call(b,r)
})(r)
},camelCase:function(b){
return b.replace(Kc,"ms-").replace(Lc,Mc)
},nodeName:function(b,m){
return b.nodeName&&b.nodeName.toLowerCase()===m.toLowerCase()
},
each:function(b,m,x){
var e,d=0,g=b.length,v=g===c||f.isFunction(b);
if(x)if(v)for(e in b){
if(!1===m.apply(b[e],x))break
}else for(;
d<g&&!1!==m.apply(b[d++],x);
);
else if(v)for(e in b){
if(!1===m.call(b[e],e,b[e]))break
}else for(;
d<g&&!1!==m.call(b[d],d,b[d++]);
);
return b
},trim:Za&&!Za.call("\ufeff\u00a0")?function(b){
return null==b?"":Za.call(b)
}:function(b){
return null==b?"":(b+"").replace(Ec,"")
},makeArray:function(b,m){
var c,e=m||[];
return null!=b&&(c=f.type(b),null==b.length||"string"===c||"function"===
c||"regexp"===c||f.isWindow(b)?Eb.call(e,b):f.merge(e,b)),e
},inArray:function(b,m,c){
var e;
if(m){
if(Fb)return Fb.call(m,b,c);
e=m.length;
for(c=c?0>c?Math.max(0,e+c):c:0;
c<e;
c++)if(c in m&&m[c]===b)return c
}return-1
},merge:function(b,m){
var e=m.length,f=b.length,d=0;
if("number"==typeof e)for(;
d<e;
d++)b[f++]=m[d];
else for(;
m[d]!==c;
)b[f++]=m[d++];
return b.length=f,b
},grep:function(b,m,c){
var e,f=[],d=0,v=b.length;
for(c=!!c;
d<v;
d++)e=!!m(b[d],d),c!==e&&f.push(b[d]);
return f
},map:function(b,m,e){
var d,
O,g=[],v=0,l=b.length;
if(b instanceof f||l!==c&&"number"==typeof l&&(0<l&&b[0]&&b[l-1]||0===l||f.isArray(b)))for(;
v<l;
v++)d=m(b[v],v,e),null!=d&&(g[g.length]=d);
else for(O in b)d=m(b[O],O,e),null!=d&&(g[g.length]=d);
return g.concat.apply([],g)
},guid:1,proxy:function(b,m){
var e,d,O;
return"string"==typeof m&&(e=b[m],m=b,b=e),f.isFunction(b)?(d=Y.call(arguments,2),O=function(){
return b.apply(m,d.concat(Y.call(arguments)))
},O.guid=b.guid=b.guid||f.guid++,O):c
},access:function(b,m,e,d,O,g,v){
var l,p=null==
e,j=0,s=b.length;
if(e&&"object"==typeof e){
for(j in e)f.access(b,m,j,e[j],1,g,d);
O=1
}else if(d!==c){
l=v===c&&f.isFunction(d);
p&&(l?(l=m,m=function(b,r,m){
return l.call(f(b),m)
}):(m.call(b,d),m=null));
if(m)for(;
j<s;
j++)m(b[j],e,l?d.call(b[j],j,m(b[j],e)):d,v);
O=1
}return O?b:p?m.call(b):s?m(b[0],e):g
},now:function(){
return(new Date).getTime()
}
});
f.ready.promise=function(r){
if(!Ca)if(Ca=f.Deferred(),"complete"===z.readyState)setTimeout(f.ready,1);
else if(z.addEventListener)z.addEventListener("DOMContentLoaded",
Ea,!1),b.addEventListener("load",f.ready,!1);
else{
z.attachEvent("onreadystatechange",Ea);
b.attachEvent("onload",f.ready);
var m=!1;
try{
m=null==b.frameElement&&z.documentElement
}catch(c){

}m&&m.doScroll&&function O(){
if(!f.isReady){
try{
m.doScroll("left")
}catch(b){
return setTimeout(O,50)
}f.ready()
}
}()
}return Ca.promise(r)
};
f.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,m){
Hb["[object "+m+"]"]=m.toLowerCase()
});
Db=f(z);
var Ib={

};
f.Callbacks=function(b){
var m;
if("string"==
typeof b){
if(!(m=Ib[b])){
m=b;
var e=Ib[m]={

};
m=(f.each(m.split(fa),function(b,r){
e[r]=!0
}),e)
}
}else m=f.extend({

},b);
b=m;
var d,O,g,v,l,p,j=[],s=!b.once&&[],n=function(m){
d=b.memory&&m;
O=!0;
p=v||0;
v=0;
l=j.length;
for(g=!0;
j&&p<l;
p++)if(!1===j[p].apply(m[0],m[1])&&b.stopOnFalse){
d=!1;
break
}g=!1;
j&&(s?s.length&&n(s.shift()):d?j=[]:t.disable())
},t={
add:function(){
if(j){
var m=j.length;
(function xc(m){
f.each(m,function(m,c){
var e=f.type(c);
"function"===e&&(!b.unique||!t.has(c))?j.push(c):c&&c.length&&"string"!==
e&&xc(c)
})
})(arguments);
g?l=j.length:d&&(v=m,n(d))
}return this
},remove:function(){
return j&&f.each(arguments,function(b,r){
for(var m;
-1<(m=f.inArray(r,j,m));
)j.splice(m,1),g&&(m<=l&&l--,m<=p&&p--)
}),this
},has:function(b){
return-1<f.inArray(b,j)
},empty:function(){
return j=[],this
},disable:function(){
return j=s=d=c,this
},disabled:function(){
return!j
},lock:function(){
return s=c,d||t.disable(),this
},locked:function(){
return!s
},fireWith:function(b,r){
return r=r||[],r=[b,r.slice?r.slice():r],j&&(!O||s)&&
(g?s.push(r):n(r)),this
},fire:function(){
return t.fireWith(this,arguments),this
},fired:function(){
return!!O
}
};
return t
};
f.extend({
Deferred:function(b){
var m=[["resolve","done",f.Callbacks("once memory"),"resolved"],["reject","fail",f.Callbacks("once memory"),"rejected"],["notify","progress",f.Callbacks("memory")]],c="pending",e={
state:function(){
return c
},always:function(){
return d.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return f.Deferred(function(r){
f.each(m,function(m,
c){
var e=c[0],x=b[m];
d[c[1]](f.isFunction(x)?function(){
var b=x.apply(this,arguments);
b&&f.isFunction(b.promise)?b.promise().done(r.resolve).fail(r.reject).progress(r.notify):r[e+"With"](this===d?r:this,[b])
}:r[e])
});
b=null
}).promise()
},promise:function(b){
return null!=b?f.extend(b,e):e
}
},d={

};
return e.pipe=e.then,f.each(m,function(b,r){
var f=r[2],g=r[3];
e[r[1]]=f.add;
g&&f.add(function(){
c=g
},m[b^1][2].disable,m[2][2].lock);
d[r[0]]=f.fire;
d[r[0]+"With"]=f.fireWith
}),e.promise(d),b&&b.call(d,d),d
},
when:function(b){
var m=0,c=Y.call(arguments),e=c.length,d=1!==e||b&&f.isFunction(b.promise)?e:0,g=1===d?b:f.Deferred(),v=function(b,r,m){
return function(c){
r[b]=this;
m[b]=1<arguments.length?Y.call(arguments):c;
m===l?g.notifyWith(r,m):--d||g.resolveWith(r,m)
}
},l,p,j;
if(1<e){
l=Array(e);
p=Array(e);
for(j=Array(e);
m<e;
m++)c[m]&&f.isFunction(c[m].promise)?c[m].promise().done(v(m,j,c)).fail(g.reject).progress(v(m,p,l)):--d
}return d||g.resolveWith(j,c),g.promise()
}
});
var Nc=f,$a,M,Fa,ga,Ga,Ha,R,ha,Ia,ab,
sa,Jb,I=z.createElement("div");
I.setAttribute("className","t");
I.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";
Fa=I.getElementsByTagName("*");
ga=I.getElementsByTagName("a")[0];
ga.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Fa||!Fa.length)$a={

};
else{
Ga=z.createElement("select");
Ha=Ga.appendChild(z.createElement("option"));
R=I.getElementsByTagName("input")[0];
M={
leadingWhitespace:3===I.firstChild.nodeType,tbody:!I.getElementsByTagName("tbody").length,htmlSerialize:!!I.getElementsByTagName("link").length,
style:/top/.test(ga.getAttribute("style")),hrefNormalized:"/a"===ga.getAttribute("href"),opacity:/^0.5/.test(ga.style.opacity),cssFloat:!!ga.style.cssFloat,checkOn:"on"===R.value,optSelected:Ha.selected,getSetAttribute:"t"!==I.className,enctype:!!z.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==z.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===z.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
R.checked=!0;
M.noCloneChecked=R.cloneNode(!0).checked;
Ga.disabled=!0;
M.optDisabled=!Ha.disabled;
try{
delete I.test
}catch(Pd){
M.deleteExpando=!1
}!I.addEventListener&&I.attachEvent&&I.fireEvent&&(I.attachEvent("onclick",Jb=function(){
M.noCloneEvent=!1
}),I.cloneNode(!0).fireEvent("onclick"),I.detachEvent("onclick",Jb));
R=z.createElement("input");
R.value="t";
R.setAttribute("type","radio");
M.radioValue="t"===R.value;
R.setAttribute("checked",
"checked");
R.setAttribute("name","t");
I.appendChild(R);
ha=z.createDocumentFragment();
ha.appendChild(I.lastChild);
M.checkClone=ha.cloneNode(!0).cloneNode(!0).lastChild.checked;
M.appendChecked=R.checked;
ha.removeChild(R);
ha.appendChild(I);
if(I.attachEvent)for(ab in{
submit:!0,change:!0,focusin:!0
})Ia="on"+ab,(sa=Ia in I)||(I.setAttribute(Ia,"return;
"),sa="function"==typeof I[Ia]),M[ab+"Bubbles"]=sa;
$a=(f(function(){
var r,m,c,e,f=z.getElementsByTagName("body")[0];
f&&(r=z.createElement("div"),r.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",f.insertBefore(r,f.firstChild),m=z.createElement("div"),r.appendChild(m),m.innerHTML="<table><tr><td></td><td>t</td></tr></table>",c=m.getElementsByTagName("td"),c[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",sa=0===c[0].offsetHeight,c[0].style.display="",c[1].style.display="none",M.reliableHiddenOffsets=sa&&0===c[0].offsetHeight,m.innerHTML="",m.style.cssText="box-sizing:border-box;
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
M.boxSizing=4===m.offsetWidth,M.doesNotIncludeMarginInBodyOffset=1!==f.offsetTop,b.getComputedStyle&&(M.pixelPosition="1%"!==(b.getComputedStyle(m,null)||{

}).top,M.boxSizingReliable="4px"===(b.getComputedStyle(m,null)||{
width:"4px"
}).width,e=z.createElement("div"),e.style.cssText=m.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",e.style.marginRight=e.style.width="0",m.style.width="1px",m.appendChild(e),M.reliableMarginRight=!parseFloat((b.getComputedStyle(e,null)||{

}).marginRight)),
"undefined"!=typeof m.style.zoom&&(m.innerHTML="",m.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",M.inlineBlockNeedsLayout=3===m.offsetWidth,m.style.display="block",m.style.overflow="visible",m.innerHTML="<div></div>",m.firstChild.style.width="5px",M.shrinkWrapBlocks=3!==m.offsetWidth,r.style.zoom=1),f.removeChild(r))
}),ha.removeChild(I),Fa=ga=Ga=Ha=R=ha=I=null,M)
}Nc.support=$a;
var tc=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,sc=/([A-Z])/g;

f.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(f.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(b){
return b=b.nodeType?f.cache[b[f.expando]]:b[f.expando],!!b&&!j(b)
},data:function(b,m,e,d){
if(f.acceptData(b)){
var g,l,v=f.expando,p="string"==typeof m,j=b.nodeType,s=j?f.cache:b,n=j?b[v]:b[v]&&v;
if(n&&s[n]&&(d||s[n].data)||!(p&&e===c)){
n||(j?b[v]=n=f.deletedIds.pop()||f.guid++:n=v);
s[n]||(s[n]={

},
j||(s[n].toJSON=f.noop));
if("object"==typeof m||"function"==typeof m)d?s[n]=f.extend(s[n],m):s[n].data=f.extend(s[n].data,m);
return g=s[n],d||(g.data||(g.data={

}),g=g.data),e!==c&&(g[f.camelCase(m)]=e),p?(l=g[m],null==l&&(l=g[f.camelCase(m)])):l=g,l
}
}
},removeData:function(b,m,c){
if(f.acceptData(b)){
var e,d,g,v=b.nodeType,l=v?f.cache:b,p=v?b[f.expando]:f.expando;
if(l[p]){
if(m&&(e=c?l[p]:l[p].data)){
f.isArray(m)||(m in e?m=[m]:(m=f.camelCase(m),m in e?m=[m]:m=m.split(" ")));
d=0;
for(g=m.length;
d<g;
d++)delete e[m[d]];

if(!(c?j:f.isEmptyObject)(e))return
}if(c||!(delete l[p].data,!j(l[p])))v?f.cleanData([b],!0):f.support.deleteExpando||l!=l.window?delete l[p]:l[p]=null
}
}
},_data:function(b,m,c){
return f.data(b,m,c,!0)
},acceptData:function(b){
var m=b.nodeName&&f.noData[b.nodeName.toLowerCase()];
return!m||!0!==m&&b.getAttribute("classid")===m
}
});
f.fn.extend({
data:function(b,m){
var e,wa,g,l,v,p=this[0],j=0,s=null;
if(b===c){
if(this.length&&(s=f.data(p),1===p.nodeType&&!f._data(p,"parsedAttrs"))){
g=p.attributes;
for(v=
g.length;
j<v;
j++)l=g[j].name,l.indexOf("data-")||(l=f.camelCase(l.substring(5)),d(p,l,s[l]));
f._data(p,"parsedAttrs",!0)
}return s
}return"object"==typeof b?this.each(function(){
f.data(this,b)
}):(e=b.split(".",2),e[1]=e[1]?"."+e[1]:"",wa=e[1]+"!",f.access(this,function(m){
if(m===c)return s=this.triggerHandler("getData"+wa,[e[0]]),s===c&&p&&(s=f.data(p,b),s=d(p,b,s)),s===c&&e[1]?this.data(e[0]):s;
e[1]=m;
this.each(function(){
var c=f(this);
c.triggerHandler("setData"+wa,e);
f.data(this,b,m);
c.triggerHandler("changeData"+
wa,e)
})
},null,m,1<arguments.length,null,!1))
},removeData:function(b){
return this.each(function(){
f.removeData(this,b)
})
}
});
f.extend({
queue:function(b,m,c){
var e;
if(b)return m=(m||"fx")+"queue",e=f._data(b,m),c&&(!e||f.isArray(c)?e=f._data(b,m,f.makeArray(c)):e.push(c)),e||[]
},dequeue:function(b,m){
m=m||"fx";
var c=f.queue(b,m),e=c.length,d=c.shift(),g=f._queueHooks(b,m),v=function(){
f.dequeue(b,m)
};
"inprogress"===d&&(d=c.shift(),e--);
d&&("fx"===m&&c.unshift("inprogress"),delete g.stop,d.call(b,v,g));

!e&&g&&g.empty.fire()
},_queueHooks:function(b,m){
var c=m+"queueHooks";
return f._data(b,c)||f._data(b,c,{
empty:f.Callbacks("once memory").add(function(){
f.removeData(b,m+"queue",!0);
f.removeData(b,c,!0)
})
})
}
});
f.fn.extend({
queue:function(b,m){
var e=2;
return"string"!=typeof b&&(m=b,b="fx",e--),arguments.length<e?f.queue(this[0],b):m===c?this:this.each(function(){
var c=f.queue(this,b,m);
f._queueHooks(this,b);
"fx"===b&&"inprogress"!==c[0]&&f.dequeue(this,b)
})
},dequeue:function(b){
return this.each(function(){
f.dequeue(this,
b)
})
},delay:function(b,m){
return b=f.fx?f.fx.speeds[b]||b:b,m=m||"fx",this.queue(m,function(m,c){
var e=setTimeout(m,b);
c.stop=function(){
clearTimeout(e)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,m){
var e,d=1,g=f.Deferred(),l=this,v=this.length,p=function(){
--d||g.resolveWith(l,[l])
};
"string"!=typeof b&&(m=b,b=c);
for(b=b||"fx";
v--;
)(e=f._data(l[v],b+"queueHooks"))&&e.empty&&(d++,e.empty.add(p));
return p(),g.promise(m)
}
});
var aa,Kb,Lb,Mb=/[\t\r\n]/g,Oc=/\r/g,Pc=/^(?:button|input)$/i,
Qc=/^(?:button|input|object|select|textarea)$/i,Rc=/^a(?:rea|)$/i,Nb=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Ob=f.support.getSetAttribute;
f.fn.extend({
attr:function(b,m){
return f.access(this,f.attr,b,m,1<arguments.length)
},removeAttr:function(b){
return this.each(function(){
f.removeAttr(this,b)
})
},prop:function(b,m){
return f.access(this,f.prop,b,m,1<arguments.length)
},removeProp:function(b){
return b=f.propFix[b]||
b,this.each(function(){
try{
this[b]=c,delete this[b]
}catch(m){

}
})
},addClass:function(b){
var m,c,e,d,g,v,l;
if(f.isFunction(b))return this.each(function(m){
f(this).addClass(b.call(this,m,this.className))
});
if(b&&"string"==typeof b){
m=b.split(fa);
c=0;
for(e=this.length;
c<e;
c++)if(d=this[c],1===d.nodeType)if(!d.className&&1===m.length)d.className=b;
else{
g=" "+d.className+" ";
v=0;
for(l=m.length;
v<l;
v++)0>g.indexOf(" "+m[v]+" ")&&(g+=m[v]+" ");
d.className=f.trim(g)
}
}return this
},removeClass:function(b){
var m,
e,d,g,l,v,p;
if(f.isFunction(b))return this.each(function(m){
f(this).removeClass(b.call(this,m,this.className))
});
if(b&&"string"==typeof b||b===c){
m=(b||"").split(fa);
v=0;
for(p=this.length;
v<p;
v++)if(d=this[v],1===d.nodeType&&d.className){
e=(" "+d.className+" ").replace(Mb," ");
g=0;
for(l=m.length;
g<l;
g++)for(;
0<=e.indexOf(" "+m[g]+" ");
)e=e.replace(" "+m[g]+" "," ");
d.className=b?f.trim(e):""
}
}return this
},toggleClass:function(b,m){
var c=typeof b,e="boolean"==typeof m;
return f.isFunction(b)?this.each(function(c){
f(this).toggleClass(b.call(this,
c,this.className,m),m)
}):this.each(function(){
if("string"===c)for(var d,g=0,v=f(this),l=m,p=b.split(fa);
d=p[g++];
)l=e?l:!v.hasClass(d),v[l?"addClass":"removeClass"](d);
else if("undefined"===c||"boolean"===c)this.className&&f._data(this,"__className__",this.className),this.className=this.className||!1===b?"":f._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var m=0,c=this.length;
m<c;
m++)if(1===this[m].nodeType&&0<=(" "+this[m].className+" ").replace(Mb," ").indexOf(b))return!0;

return!1
},val:function(b){
var m,e,d,g=this[0];
if(arguments.length)return d=f.isFunction(b),this.each(function(e){
var x,g=f(this);
if(1===this.nodeType&&(d?x=b.call(this,e,g.val()):x=b,null==x?x="":"number"==typeof x?x+="":f.isArray(x)&&(x=f.map(x,function(b){
return null==b?"":b+""
})),m=f.valHooks[this.type]||f.valHooks[this.nodeName.toLowerCase()],!m||!("set"in m)||m.set(this,x,"value")===c))this.value=x
});
if(g)return m=f.valHooks[g.type]||f.valHooks[g.nodeName.toLowerCase()],m&&"get"in m&&(e=m.get(g,
"value"))!==c?e:(e=g.value,"string"==typeof e?e.replace(Oc,""):null==e?"":e)
}
});
f.extend({
valHooks:{
option:{
get:function(b){
var m=b.attributes.value;
return!m||m.specified?b.value:b.text
}
},select:{
get:function(b){
var m,c,e=b.selectedIndex,d=[],g=b.options,l="select-one"===b.type;
if(0>e)return null;
b=l?e:0;
for(c=l?e+1:g.length;
b<c;
b++)if(m=g[b],m.selected&&(f.support.optDisabled?!m.disabled:null===m.getAttribute("disabled"))&&(!m.parentNode.disabled||!f.nodeName(m.parentNode,"optgroup"))){
m=f(m).val();

if(l)return m;
d.push(m)
}return l&&!d.length&&g.length?f(g[e]).val():d
},set:function(b,m){
var c=f.makeArray(m);
return f(b).find("option").each(function(){
this.selected=0<=f.inArray(f(this).val(),c)
}),c.length||(b.selectedIndex=-1),c
}
}
},attrFn:{

},attr:function(b,m,e,d){
var g,l,v=b.nodeType;
if(b&&!(3===v||8===v||2===v)){
if(d&&f.isFunction(f.fn[m]))return f(b)[m](e);
if("undefined"==typeof b.getAttribute)return f.prop(b,m,e);
(d=1!==v||!f.isXMLDoc(b))&&(m=m.toLowerCase(),l=f.attrHooks[m]||(Nb.test(m)?Kb:
aa));
if(e!==c){
if(null===e){
f.removeAttr(b,m);
return
}return l&&"set"in l&&d&&(g=l.set(b,e,m))!==c?g:(b.setAttribute(m,e+""),e)
}return l&&"get"in l&&d&&null!==(g=l.get(b,m))?g:(g=b.getAttribute(m),null===g?c:g)
}
},removeAttr:function(b,m){
var c,e,d,g,l=0;
if(m&&1===b.nodeType)for(e=m.split(fa);
l<e.length;
l++)(d=e[l])&&(c=f.propFix[d]||d,g=Nb.test(d),g||f.attr(b,d,""),b.removeAttribute(Ob?d:c),g&&c in b&&(b[c]=!1))
},attrHooks:{
type:{
set:function(b,c){
if(Pc.test(b.nodeName)&&b.parentNode)f.error("type property can't be changed");

else if(!f.support.radioValue&&"radio"===c&&f.nodeName(b,"input")){
var e=b.value;
return b.setAttribute("type",c),e&&(b.value=e),c
}
}
},value:{
get:function(b,c){
return aa&&f.nodeName(b,"button")?aa.get(b,c):c in b?b.value:null
},set:function(b,c,e){
if(aa&&f.nodeName(b,"button"))return aa.set(b,c,e);
b.value=c
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",
usemap:"useMap",frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,m,e){
var d,g,l,v=b.nodeType;
if(b&&!(3===v||8===v||2===v))return l=1!==v||!f.isXMLDoc(b),l&&(m=f.propFix[m]||m,g=f.propHooks[m]),e!==c?g&&"set"in g&&(d=g.set(b,e,m))!==c?d:b[m]=e:g&&"get"in g&&null!==(d=g.get(b,m))?d:b[m]
},propHooks:{
tabIndex:{
get:function(b){
var m=b.getAttributeNode("tabindex");
return m&&m.specified?parseInt(m.value,10):Qc.test(b.nodeName)||Rc.test(b.nodeName)&&b.href?0:c
}
}
}
});
Kb={
get:function(b,
m){
var e,d=f.prop(b,m);
return!0===d||"boolean"!=typeof d&&(e=b.getAttributeNode(m))&&!1!==e.nodeValue?m.toLowerCase():c
},set:function(b,c,e){
var d;
return!1===c?f.removeAttr(b,e):(d=f.propFix[e]||e,d in b&&(b[d]=!0),b.setAttribute(e,e.toLowerCase())),e
}
};
Ob||(Lb={
name:!0,id:!0,coords:!0
},aa=f.valHooks.button={
get:function(b,m){
var e;
return e=b.getAttributeNode(m),e&&(Lb[m]?""!==e.value:e.specified)?e.value:c
},set:function(b,c,e){
var f=b.getAttributeNode(e);
return f||(f=z.createAttribute(e),b.setAttributeNode(f)),
f.value=c+""
}
},f.each(["width","height"],function(b,c){
f.attrHooks[c]=f.extend(f.attrHooks[c],{
set:function(b,r){
if(""===r)return b.setAttribute(c,"auto"),r
}
})
}),f.attrHooks.contenteditable={
get:aa.get,set:function(b,c,e){
""===c&&(c="false");
aa.set(b,c,e)
}
});
f.support.hrefNormalized||f.each(["href","src","width","height"],function(b,m){
f.attrHooks[m]=f.extend(f.attrHooks[m],{
get:function(b){
b=b.getAttribute(m,2);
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
add:function(b,m,e,d,g){
var l,v,p,j,s,n,t,y,q;
if(!(3===b.nodeType||8===b.nodeType||!m||!e||!(l=f._data(b)))){
e.handler&&(t=e,e=t.handler,g=t.selector);

e.guid||(e.guid=f.guid++);
(p=l.events)||(l.events=p={

});
(v=l.handle)||(l.handle=v=function(b){
return"undefined"!=typeof f&&(!b||f.event.triggered!==b.type)?f.event.dispatch.apply(v.elem,arguments):c
},v.elem=b);
m=f.trim(Rb(m)).split(" ");
for(l=0;
l<m.length;
l++){
j=Pb.exec(m[l])||[];
s=j[1];
n=(j[2]||"").split(".").sort();
q=f.event.special[s]||{

};
s=(g?q.delegateType:q.bindType)||s;
q=f.event.special[s]||{

};
j=f.extend({
type:s,origType:j[1],data:d,handler:e,guid:e.guid,selector:g,needsContext:g&&f.expr.match.needsContext.test(g),
namespace:n.join(".")
},t);
y=p[s];
if(!y&&(y=p[s]=[],y.delegateCount=0,!q.setup||!1===q.setup.call(b,d,n,v)))b.addEventListener?b.addEventListener(s,v,!1):b.attachEvent&&b.attachEvent("on"+s,v);
q.add&&(q.add.call(b,j),j.handler.guid||(j.handler.guid=e.guid));
g?y.splice(y.delegateCount++,0,j):y.push(j);
f.event.global[s]=!0
}b=null
}
},global:{

},remove:function(b,c,e,d,g){
var l,v,p,j,s,n,t,y,q,u,F=f.hasData(b)&&f._data(b);
if(F&&(t=F.events)){
c=f.trim(Rb(c||"")).split(" ");
for(l=0;
l<c.length;
l++)if(v=Pb.exec(c[l])||
[],p=j=v[1],v=v[2],p){
y=f.event.special[p]||{

};
p=(d?y.delegateType:y.bindType)||p;
q=t[p]||[];
s=q.length;
v=v?RegExp("(^|\\.)"+v.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(n=0;
n<q.length;
n++)u=q[n],(g||j===u.origType)&&(!e||e.guid===u.guid)&&(!v||v.test(u.namespace))&&(!d||d===u.selector||"**"===d&&u.selector)&&(q.splice(n--,1),u.selector&&q.delegateCount--,y.remove&&y.remove.call(b,u));
0===q.length&&s!==q.length&&((!y.teardown||!1===y.teardown.call(b,v,F.handle))&&f.removeEvent(b,
p,F.handle),delete t[p])
}else for(p in t)f.event.remove(b,p+c[l],e,d,!0);
f.isEmptyObject(t)&&(delete F.handle,f.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(r,m,e,d){
if(!e||3!==e.nodeType&&8!==e.nodeType){
var g,l,v,p,j,s,n,t=r.type||r;
p=[];
if(!Qb.test(t+f.event.triggered)&&(0<=t.indexOf("!")&&(t=t.slice(0,-1),g=!0),0<=t.indexOf(".")&&(p=t.split("."),t=p.shift(),p.sort()),e&&!f.event.customEvent[t]||f.event.global[t]))if(r="object"==typeof r?r[f.expando]?
r:new f.Event(t,r):new f.Event(t),r.type=t,r.isTrigger=!0,r.exclusive=g,r.namespace=p.join("."),r.namespace_re=r.namespace?RegExp("(^|\\.)"+p.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,p=0>t.indexOf(":")?"on"+t:"",e){
if(r.result=c,r.target||(r.target=e),m=null!=m?f.makeArray(m):[],m.unshift(r),j=f.event.special[t]||{

},!(j.trigger&&!1===j.trigger.apply(e,m))){
n=[[e,j.bindType||t]];
if(!d&&!j.noBubble&&!f.isWindow(e)){
l=j.delegateType||t;
g=Qb.test(l+t)?e:e.parentNode;
for(v=e;
g;
g=g.parentNode)n.push([g,l]),
v=g;
v===(e.ownerDocument||z)&&n.push([v.defaultView||v.parentWindow||b,l])
}for(l=0;
l<n.length&&!r.isPropagationStopped();
l++)g=n[l][0],r.type=n[l][1],(s=(f._data(g,"events")||{

})[r.type]&&f._data(g,"handle"))&&s.apply(g,m),(s=p&&g[p])&&f.acceptData(g)&&s.apply&&!1===s.apply(g,m)&&r.preventDefault();
return r.type=t,!d&&!r.isDefaultPrevented()&&(!j._default||!1===j._default.apply(e.ownerDocument,m))&&("click"!==t||!f.nodeName(e,"a"))&&f.acceptData(e)&&p&&e[t]&&("focus"!==t&&"blur"!==t||0!==r.target.offsetWidth)&&
!f.isWindow(e)&&(v=e[p],v&&(e[p]=null),f.event.triggered=t,e[t](),f.event.triggered=c,v&&(e[p]=v)),r.result
}
}else for(l in e=f.cache,e)e[l].events&&e[l].events[t]&&f.event.trigger(r,m,e[l].handle.elem,!0)
}
},dispatch:function(r){
r=f.event.fix(r||b.event);
var m,e,d,g,l,v,p=(f._data(this,"events")||{

})[r.type]||[],j=p.delegateCount,s=Y.call(arguments),t=!r.exclusive&&!r.namespace,n=f.event.special[r.type]||{

},y=[];
s[0]=r;
r.delegateTarget=this;
if(!(n.preDispatch&&!1===n.preDispatch.call(this,r))){
if(j&&
(!r.button||"click"!==r.type))for(e=r.target;
e!=this;
e=e.parentNode||this)if(!0!==e.disabled||"click"!==r.type){
g={

};
l=[];
for(m=0;
m<j;
m++)d=p[m],v=d.selector,g[v]===c&&(g[v]=d.needsContext?0<=f(v,this).index(e):f.find(v,this,null,[e]).length),g[v]&&l.push(d);
l.length&&y.push({
elem:e,matches:l
})
}p.length>j&&y.push({
elem:this,matches:p.slice(j)
});
for(m=0;
m<y.length&&!r.isPropagationStopped();
m++){
g=y[m];
r.currentTarget=g.elem;
for(e=0;
e<g.matches.length&&!r.isImmediatePropagationStopped();
e++)if(d=g.matches[e],
t||!r.namespace&&!d.namespace||r.namespace_re&&r.namespace_re.test(d.namespace))r.data=d.data,r.handleObj=d,d=((f.event.special[d.origType]||{

}).handle||d.handler).apply(g.elem,s),d!==c&&(r.result=d,!1===d&&(r.preventDefault(),r.stopPropagation()))
}return n.postDispatch&&n.postDispatch.call(this,r),r.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,c){
return null==b.which&&(b.which=null!=c.charCode?c.charCode:c.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,m){
var e,f,d,g=m.button,l=m.fromElement;
return null==b.pageX&&null!=m.clientX&&(e=b.target.ownerDocument||z,f=e.documentElement,d=e.body,b.pageX=m.clientX+(f&&f.scrollLeft||d&&d.scrollLeft||0)-(f&&f.clientLeft||
d&&d.clientLeft||0),b.pageY=m.clientY+(f&&f.scrollTop||d&&d.scrollTop||0)-(f&&f.clientTop||d&&d.clientTop||0)),!b.relatedTarget&&l&&(b.relatedTarget=l===b.target?m.toElement:l),!b.which&&g!==c&&(b.which=g&1?1:g&2?3:g&4?2:0),b
}
},fix:function(b){
if(b[f.expando])return b;
var c,e,d=b,g=f.event.fixHooks[b.type]||{

},l=g.props?this.props.concat(g.props):this.props;
b=f.Event(d);
for(c=l.length;
c;
)e=l[--c],b[e]=d[e];
return b.target||(b.target=d.srcElement||z),3===b.target.nodeType&&(b.target=b.target.parentNode),
b.metaKey=!!b.metaKey,g.filter?g.filter(b,d):b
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
if(this instanceof f.Event)b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?n:g):this.type=b,c&&f.extend(this,c),this.timeStamp=b&&b.timeStamp||f.now(),
this[f.expando]=!0;
else return new f.Event(b,c)
};
f.Event.prototype={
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

f.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(b,c){
f.event.special[b]={
delegateType:c,bindType:c,handle:function(b){
var r,e=b.relatedTarget,d=b.handleObj;
if(!e||e!==this&&!f.contains(this,e))b.type=d.origType,r=d.handler.apply(this,arguments),b.type=c;
return r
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
on:function(b,e,d,l,p){
var j,v;
if("object"==typeof b){
"string"!=typeof e&&(d=d||e,e=c);
for(v in b)this.on(v,e,d,b[v],p);
return this
}null==d&&null==l?(l=e,d=e=c):null==l&&("string"==typeof e?(l=d,d=c):(l=d,d=e,e=c));
if(!1===l)l=g;
else if(!l)return this;
return 1===p&&(j=l,l=function(b){
return f().off(b),j.apply(this,arguments)
},l.guid=j.guid||(j.guid=f.guid++)),this.each(function(){
f.event.add(this,
b,l,d,e)
})
},one:function(b,c,e,f){
return this.on(b,c,e,f,1)
},off:function(b,e,d){
var l,p;
if(b&&b.preventDefault&&b.handleObj)return l=b.handleObj,f(b.delegateTarget).off(l.namespace?l.origType+"."+l.namespace:l.origType,l.selector,l.handler),this;
if("object"==typeof b){
for(p in b)this.off(p,e,b[p]);
return this
}if(!1===e||"function"==typeof e)d=e,e=c;
return!1===d&&(d=g),this.each(function(){
f.event.remove(this,b,d,e)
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
b.guid||f.guid++,d=0,g=function(e){
var g=(f._data(this,"lastToggle"+b.guid)||0)%d;
return f._data(this,"lastToggle"+b.guid,g+1),e.preventDefault(),c[g].apply(this,arguments)||!1
};
for(g.guid=e;
d<c.length;
)c[d++].guid=e;
return this.click(g)
},hover:function(b,c){
return this.mouseenter(b).mouseleave(c||b)
}
});
f.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),
function(b,c){
f.fn[c]=function(b,r){
return null==r&&(r=b,b=null),0<arguments.length?this.on(c,null,b,r):this.trigger(c)
};
Tc.test(c)&&(f.event.fixHooks[c]=f.event.keyHooks);
Uc.test(c)&&(f.event.fixHooks[c]=f.event.mouseHooks)
});
var Vc=b,B=function(b,c,e,f){
e=e||[];
c=c||V;
var d,g,l,p,j=c.nodeType;
if(!b||"string"!=typeof b)return e;
if(1!==j&&9!==j)return[];
l=Ja(c);
if(!l&&!f&&(d=Wc.exec(b)))if(p=d[1])if(9===j){
g=c.getElementById(p);
if(!g||!g.parentNode)return e;
if(g.id===p)return e.push(g),e
}else{
if(c.ownerDocument&&
(g=c.ownerDocument.getElementById(p))&&Sb(c,g)&&g.id===p)return e.push(g),e
}else{
if(d[2])return na.apply(e,oa.call(c.getElementsByTagName(b),0)),e;
if((p=d[3])&&Tb&&c.getElementsByClassName)return na.apply(e,oa.call(c.getElementsByClassName(p),0)),e
}return cb(b.replace(Ka,"$1"),c,e,f,l)
},ta=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===b
}
},Ub=function(b){
return function(c){
var e=c.nodeName.toLowerCase();
return("input"===e||"button"===e)&&c.type===b
}
},ia=function(b){
return W(function(c){
return c=
+c,W(function(e,f){
for(var d,g=b([],e.length,c),l=g.length;
l--;
)e[d=g[l]]&&(e[d]=!(f[d]=e[d]))
})
})
},La=function(b,c,e){
if(b===c)return e;
for(b=b.nextSibling;
b;
){
if(b===c)return-1;
b=b.nextSibling
}return 1
},Na=function(b,c){
var e,f,d,g,l,p,j;
if(l=Vb[J][b])return c?0:l.slice(0);
l=b;
p=[];
for(j=L.preFilter;
l;
){
if(!e||(f=Xc.exec(l)))f&&(l=l.slice(f[0].length)),p.push(d=[]);
e=!1;
if(f=Yc.exec(l))d.push(e=new Wb(f.shift())),l=l.slice(e.length),e.type=f[0].replace(Ka," ");
for(g in L.filter)(f=Ma[g].exec(l))&&
(!j[g]||(f=j[g](f,V,!0)))&&(d.push(e=new Wb(f.shift())),l=l.slice(e.length),e.type=g,e.matches=f);
if(!e)break
}return c?l.length:l?B.error(b):Vb(b,p).slice(0)
},eb=function(b,c,e){
var f=c.dir,d=e&&"parentNode"===c.dir,g=Zc++;
return c.first?function(c,e,m){
for(;
c=c[f];
)if(d||1===c.nodeType)return b(c,e,m)
}:function(c,e,m){
if(m)for(;
c=c[f];
){
if((d||1===c.nodeType)&&b(c,e,m))return c
}else for(var l,x=ua+" "+g+" ",p=x+db;
c=c[f];
)if(d||1===c.nodeType){
if((l=c[J])===p)return c.sizset;
if("string"==typeof l&&
0===l.indexOf(x)){
if(c.sizset)return c
}else{
c[J]=p;
if(b(c,e,m))return c.sizset=!0,c;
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
},Oa=function(b,c,e,f,d){
for(var g,l=[],p=0,j=b.length,s=null!=c;
p<j;
p++)if(g=b[p])if(!e||e(g,f,d))l.push(g),s&&c.push(p);
return l
},gb=function(b,c,e,f,d,g){
return f&&!f[J]&&(f=gb(f)),d&&!d[J]&&(d=gb(d,g)),W(function(g,l,p,j){
if(!g||!d){
var s,n,t=[],A=[],y=l.length;
if(!(n=g)){
n=c||"*";
var q=
p.nodeType?[p]:p,u=[];
s=0;
for(var F=q.length;
s<F;
s++)B(n,q[s],u,g);
n=u
}q=b&&(g||!c)?Oa(n,t,b,p,j):n;
u=e?d||(g?b:y||f)?[]:l:q;
e&&e(q,u,p,j);
if(f){
n=Oa(u,A);
f(n,[],p,j);
for(p=n.length;
p--;
)if(s=n[p])u[A[p]]=!(q[A[p]]=s)
}if(g)for(p=b&&u.length;
p--;
){
if(s=u[p])g[t[p]]=!(l[t[p]]=s)
}else u=Oa(u===l?u.splice(y,u.length):u),d?d(null,l,u,j):na.apply(l,u)
}
})
},hb=function(b){
var c,e,f,d=b.length,g=L.relative[b[0].type];
e=g||L.relative[" "];
for(var l=g?1:0,p=eb(function(b){
return b===c
},e,!0),j=eb(function(b){
return-1<
Xb.call(c,b)
},e,!0),s=[function(b,e,r){
return!g&&(r||e!==Pa)||((c=e).nodeType?p(b,e,r):j(b,e,r))
}];
l<d;
l++)if(e=L.relative[b[l].type])s=[eb(fb(s),e)];
else{
e=L.filter[b[l].type].apply(null,b[l].matches);
if(e[J]){
for(f=++l;
f<d&&!L.relative[b[f].type];
f++);
return gb(1<l&&fb(s),1<l&&b.slice(0,l-1).join("").replace(Ka,"$1"),e,l<f&&hb(b.slice(l,f)),f<d&&hb(b=b.slice(f)),f<d&&b.join(""))
}s.push(e)
}return fb(s)
},cb=function(b,c,e,f,d){
var g,l,p,j,s=Na(b);
if(!f&&1===s.length){
l=s[0]=s[0].slice(0);
if(2<l.length&&
"ID"===(p=l[0]).type&&9===c.nodeType&&!d&&L.relative[l[1].type]){
c=L.find.ID(p.matches[0].replace(ja,""),c,d)[0];
if(!c)return e;
b=b.slice(l.shift().length)
}for(g=Ma.POS.test(b)?-1:l.length-1;
0<=g;
g--){
p=l[g];
if(L.relative[j=p.type])break;
if(j=L.find[j])if(f=j(p.matches[0].replace(ja,""),ib.test(l[0].type)&&c.parentNode||c,d)){
l.splice(g,1);
b=f.length&&l.join("");
if(!b)return na.apply(e,oa.call(f,0)),e;
break
}
}
}return jb(b,s)(f,c,d,e,ib.test(b)),e
},Yb=function(){

},db,kb,L,Qa,Ja,Sb,jb,lb,va,Pa,Zb=!0,
J=("sizcache"+Math.random()).replace(".",""),Wb=String,V=Vc.document,U=V.documentElement,ua=0,Zc=0,$c=[].pop,na=[].push,oa=[].slice,Xb=[].indexOf||function(b){
for(var c=0,e=this.length;
c<e;
c++)if(this[c]===b)return c;
return-1
},W=function(b,c){
return b[J]=null==c||c,b
},mb=function(){
var b={

},c=[];
return W(function(e,f){
return c.push(e)>L.cacheLength&&delete b[c.shift()],b[e]=f
},b)
},$b=mb(),Vb=mb(),ac=mb(),bc="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",nb=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+bc+")|[^:]|\\\\.)*|.*))\\)|)",Ka=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Xc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,Yc=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,ad=RegExp(nb),Wc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,ib=/[\x20\t\r\n\f]*[+~]/,bd=/h\d/i,cd=/input|select|textarea|button/i,ja=/\\(?!\\)/g,
Ma={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+bc),PSEUDO:RegExp("^"+nb),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
"i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)","i")
},ba=function(b){
var c=V.createElement("div");
try{
return b(c)
}catch(e){
return!1
}finally{

}
},dd=ba(function(b){
return b.appendChild(V.createComment("")),!b.getElementsByTagName("*").length
}),ed=ba(function(b){
return b.innerHTML="<a href='#'></a>",b.firstChild&&"undefined"!==typeof b.firstChild.getAttribute&&"#"===b.firstChild.getAttribute("href")
}),
fd=ba(function(b){
b.innerHTML="<select></select>";
b=typeof b.lastChild.getAttribute("multiple");
return"boolean"!==b&&"string"!==b
}),Tb=ba(function(b){
return b.innerHTML="<div class='hidden e'></div><div class='hidden'></div>",!b.getElementsByClassName||!b.getElementsByClassName("e").length?!1:(b.lastChild.className="e",2===b.getElementsByClassName("e").length)
}),gd=ba(function(b){
b.id=J+0;
b.innerHTML="<a name='"+J+"'></a><div name='"+J+"'></div>";
U.insertBefore(b,U.firstChild);
var c=V.getElementsByName&&
V.getElementsByName(J).length===2+V.getElementsByName(J+0).length;
return kb=!V.getElementById(J),U.removeChild(b),c
});
try{
oa.call(U.childNodes,0)[0].nodeType
}catch(Qd){
oa=function(b){
for(var c,e=[];
c=this[b];
b++)e.push(c);
return e
}
}B.matches=function(b,c){
return B(b,null,null,c)
};
B.matchesSelector=function(b,c){
return 0<B(c,null,null,[b]).length
};
Qa=B.getText=function(b){
var c,e="",f=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)e+=Qa(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[f];
f++)e+=Qa(c);
return e
};
Ja=B.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Sb=B.contains=U.contains?function(b,c){
var e=9===b.nodeType?b.documentElement:b,f=c&&c.parentNode;
return b===f||!(!f||!(1===f.nodeType&&e.contains&&e.contains(f)))
}:U.compareDocumentPosition?function(b,c){
return c&&!!(b.compareDocumentPosition(c)&16)
}:function(b,c){
for(;
c=c.parentNode;
)if(c===b)return!0;

return!1
};
B.attr=function(b,c){
var e,f=Ja(b);
return f||(c=c.toLowerCase()),(e=L.attrHandle[c])?e(b):f||fd?b.getAttribute(c):(e=b.getAttributeNode(c),e?"boolean"==typeof b[c]?b[c]?c:null:e.specified?e.value:null:null)
};
L=B.selectors={
cacheLength:50,createPseudo:W,match:Ma,attrHandle:ed?{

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
for(var f,d=[],g=0;
f=e[g];
g++)1===f.nodeType&&d.push(f);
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
return b[1]=b[1].replace(ja,""),b[3]=(b[4]||b[5]||"").replace(ja,""),"~="===b[2]&&(b[3]=" "+b[3]+" "),b.slice(0,4)
},CHILD:function(b){
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||B.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&B.error(b[0]),b
},PSEUDO:function(b){
var c,e;
if(Ma.CHILD.test(b[0]))return null;
if(b[3])b[2]=b[3];
else if(c=b[4])ad.test(c)&&(e=Na(c,!0))&&(e=c.indexOf(")",c.length-e)-c.length)&&(c=c.slice(0,e),b[0]=b[0].slice(0,e)),b[2]=c;
return b.slice(0,3)
}
},filter:{
ID:kb?function(b){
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
var c=$b[J][b];
return c||(c=$b(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
return c.test(b.className||"undefined"!==typeof b.getAttribute&&b.getAttribute("class")||"")
}
},ATTR:function(b,c,e){
return function(f){
f=B.attr(f,b);
return null==f?"!="===c:c?(f+="","="===
c?f===e:"!="===c?f!==e:"^="===c?e&&0===f.indexOf(e):"*="===c?e&&-1<f.indexOf(e):"$="===c?e&&f.substr(f.length-e.length)===e:"~="===c?-1<(" "+f+" ").indexOf(e):"|="===c?f===e||f.substr(0,e.length+1)===e+"-":!1):!0
}
},CHILD:function(b,c,e,f){
return"nth"===b?function(b){
var c,r;
c=b.parentNode;
if(1===e&&0===f)return!0;
if(c){
r=0;
for(c=c.firstChild;
c&&!(1===c.nodeType&&(r++,b===c));
c=c.nextSibling);

}return r-=f,r===e||0===r%e&&0<=r/e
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
var e,f=L.pseudos[b]||L.setFilters[b.toLowerCase()]||B.error("unsupported pseudo: "+b);
return f[J]?f(c):1<f.length?(e=[b,b,"",c],L.setFilters.hasOwnProperty(b.toLowerCase())?W(function(b,e){
for(var r,d=f(b,c),g=d.length;
g--;
)r=Xb.call(b,d[g]),b[r]=!(e[r]=d[g])
}):function(b){
return f(b,0,e)
}):f
}
},pseudos:{
not:W(function(b){
var c=[],e=[],f=jb(b.replace(Ka,"$1"));

return f[J]?W(function(b,c,e,r){
r=f(b,null,r,[]);
for(var m=b.length;
m--;
)if(e=r[m])b[m]=!(c[m]=e)
}):function(b,r,d){
return c[0]=b,f(c,null,d,e),!e.pop()
}
}),has:W(function(b){
return function(c){
return 0<B(b,c).length
}
}),contains:W(function(b){
return function(c){
return-1<(c.textContent||c.innerText||Qa(c)).indexOf(b)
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
return!L.pseudos.empty(b)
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
},radio:ta("radio"),checkbox:ta("checkbox"),
file:ta("file"),password:ta("password"),image:ta("image"),submit:Ub("submit"),reset:Ub("reset"),button:function(b){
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
c,e){
return[0>e?e+c:e]
}),even:ia(function(b,c){
for(var e=0;
e<c;
e+=2)b.push(e);
return b
}),odd:ia(function(b,c){
for(var e=1;
e<c;
e+=2)b.push(e);
return b
}),lt:ia(function(b,c,e){
for(c=0>e?e+c:e;
0<=--c;
)b.push(c);
return b
}),gt:ia(function(b,c,e){
for(e=0>e?e+c:e;
++e<c;
)b.push(e);
return b
})
}
};
lb=U.compareDocumentPosition?function(b,c){
return b===c?(va=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return va=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var e,f,d=[],g=[];
e=b.parentNode;
f=c.parentNode;
var l=e;
if(e===f)return La(b,c);
if(!e)return-1;
if(!f)return 1;
for(;
l;
)d.unshift(l),l=l.parentNode;
for(l=f;
l;
)g.unshift(l),l=l.parentNode;
e=d.length;
f=g.length;
for(l=0;
l<e&&l<f;
l++)if(d[l]!==g[l])return La(d[l],g[l]);
return l===e?La(b,g[l],-1):La(d[l],c,1)
};
[0,0].sort(lb);
Zb=!va;
B.uniqueSort=function(b){
var c,e=1;
va=Zb;
b.sort(lb);
if(va)for(;
c=b[e];
e++)c===b[e-1]&&b.splice(e--,1);

return b
};
B.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
jb=B.compile=function(b,c){
var e,f=[],d=[],g=ac[J][b];
if(!g){
c||(c=Na(b));
for(e=c.length;
e--;
)g=hb(c[e]),g[J]?f.push(g):d.push(g);
var l=0<f.length,p=0<d.length,j=function(b,c,e,r,m){
var g,s,x=[],n=0,t="0",A=b&&[],y=null!=m,q=Pa,u=b||p&&L.find.TAG("*",m&&c.parentNode||c),F=ua+=null==q?1:Math.E;
for(y&&(Pa=c!==V&&c,db=j.el);
null!=(m=u[t]);
t++){
if(p&&m){
for(g=0;
s=d[g];
g++)if(s(m,c,e)){
r.push(m);
break
}y&&(ua=F,db=
++j.el)
}l&&((m=!s&&m)&&n--,b&&A.push(m))
}n+=t;
if(l&&t!==n){
for(g=0;
s=f[g];
g++)s(A,x,c,e);
if(b){
if(0<n)for(;
t--;
)!A[t]&&!x[t]&&(x[t]=$c.call(r));
x=Oa(x)
}na.apply(r,x);
y&&!b&&0<x.length&&1<n+f.length&&B.uniqueSort(r)
}return y&&(ua=F,Pa=q),A
};
e=(j.el=0,l?W(j):j);
g=ac(b,e)
}return g
};
if(V.querySelectorAll){
var cc,hd=cb,id=/'|\\/g,jd=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,X=[":focus"],Ra=[":active",":focus"],Sa=U.matchesSelector||U.mozMatchesSelector||U.webkitMatchesSelector||U.oMatchesSelector||
U.msMatchesSelector;
ba(function(b){
b.innerHTML="<select><option selected=''></option></select>";
b.querySelectorAll("[selected]").length||X.push("\\[[\\x20\\t\\r\\n\\f]*(?:checked|disabled|ismap|multiple|readonly|selected|value)");
b.querySelectorAll(":checked").length||X.push(":checked")
});
ba(function(b){
b.innerHTML="<p test=''></p>";
b.querySelectorAll("[test^='']").length&&X.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:\"\"|'')");
b.innerHTML="<input type='hidden'/>";
b.querySelectorAll(":enabled").length||X.push(":enabled",
":disabled")
});
X=RegExp(X.join("|"));
cb=function(b,c,e,f,d){
if(!f&&!d&&(!X||!X.test(b))){
var g,l,p=!0,j=J;
l=c;
g=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
g=Na(b);
(p=c.getAttribute("id"))?j=p.replace(id,"\\$&"):c.setAttribute("id",j);
j="[id='"+j+"'] ";
for(l=g.length;
l--;
)g[l]=j+g[l].join("");
l=ib.test(b)&&c.parentNode||c;
g=g.join(",")
}if(g)try{
return na.apply(e,oa.call(l.querySelectorAll(g),0)),e
}catch(s){

}finally{
p||c.removeAttribute("id")
}
}return hd(b,c,e,f,d)
};
Sa&&
(ba(function(b){
cc=Sa.call(b,"div");
try{
Sa.call(b,"[test!='']:sizzle"),Ra.push("!=",nb)
}catch(c){

}
}),Ra=RegExp(Ra.join("|")),B.matchesSelector=function(b,c){
c=c.replace(jd,"='$1']");
if(!Ja(b)&&!Ra.test(c)&&(!X||!X.test(c)))try{
var e=Sa.call(b,c);
if(e||cc||b.document&&11!==b.document.nodeType)return e
}catch(f){

}return 0<B(c,null,null,[b]).length
})
}L.pseudos.nth=L.pseudos.eq;
L.filters=Yb.prototype=L.pseudos;
L.setFilters=new Yb;
B.attr=f.attr;
f.find=B;
f.expr=B.selectors;
f.expr[":"]=f.expr.pseudos;
f.unique=
B.uniqueSort;
f.text=B.getText;
f.isXMLDoc=B.isXML;
f.contains=B.contains;
var kd=/Until$/,ld=/^(?:parents|prev(?:Until|All))/,uc=/^.[^:#\[\.,]*$/,dc=f.expr.match.needsContext,md={
children:!0,contents:!0,next:!0,prev:!0
};
f.fn.extend({
find:function(b){
var c,e,d,g,l,p,j=this;
if("string"!=typeof b)return f(b).filter(function(){
c=0;
for(e=j.length;
c<e;
c++)if(f.contains(j[c],this))return!0
});
p=this.pushStack("","find",b);
c=0;
for(e=this.length;
c<e;
c++)if(d=p.length,f.find(b,this[c],p),0<c)for(g=d;
g<p.length;
g++)for(l=
0;
l<d;
l++)if(p[l]===p[g]){
p.splice(g--,1);
break
}return p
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
for(var e,d=0,g=this.length,
l=[],p=dc.test(b)||"string"!=typeof b?f(b,c||this.context):0;
d<g;
d++)for(e=this[d];
e&&e.ownerDocument&&e!==c&&11!==e.nodeType;
){
if(p?-1<p.index(e):f.find.matchesSelector(e,b)){
l.push(e);
break
}e=e.parentNode
}return l=1<l.length?f.unique(l):l,this.pushStack(l,"closest",b)
},index:function(b){
return b?"string"==typeof b?f.inArray(this[0],f(b)):f.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var e="string"==typeof b?f(b,c):f.makeArray(b&&b.nodeType?
[b]:b),d=f.merge(this.get(),e);
return this.pushStack(q(e[0])||q(d[0])?d:f.unique(d))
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
var g=f.map(this,c,e);
return kd.test(b)||
(d=e),d&&"string"==typeof d&&(g=f.filter(d,g)),g=1<this.length&&!md[b]?f.unique(g):g,1<this.length&&ld.test(b)&&(g=g.reverse()),this.pushStack(g,b,Y.call(arguments).join(","))
}
});
f.extend({
filter:function(b,c,e){
return e&&(b=":not("+b+")"),1===c.length?f.find.matchesSelector(c[0],b)?[c[0]]:[]:f.find.matches(b,c)
},dir:function(b,e,d){
var g=[];
for(b=b[e];
b&&9!==b.nodeType&&(d===c||1!==b.nodeType||!f(b).is(d));
)1===b.nodeType&&g.push(b),b=b[e];
return g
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
}>\s*$/g,T={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},hc=l(z),qb=hc.appendChild(z.createElement("div"));
T.optgroup=
T.option;
T.tbody=T.tfoot=T.colgroup=T.caption=T.thead;
T.th=T.td;
f.support.htmlSerialize||(T._default=[1,"X<div>","</div>"]);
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
if(!q(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this)
});
if(arguments.length){
var b=f.clean(arguments);
return this.pushStack(f.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!q(this[0]))return this.domManip(arguments,!1,function(b){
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

},d=0,g=this.length;
if(b===c)return 1===e.nodeType?e.innerHTML.replace(nd,""):c;
if("string"==typeof b&&!qd.test(b)&&(f.support.htmlSerialize||!pb.test(b))&&(f.support.leadingWhitespace||!ob.test(b))&&
!T[(fc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(ec,"<$1></$2>");
try{
for(;
d<g;
d++)e=this[d]||{

},1===e.nodeType&&(f.cleanData(e.getElementsByTagName("*")),e.innerHTML=b);
e=0
}catch(l){

}
}e&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return q(this[0])?this.length?this.pushStack(f(f.isFunction(b)?b():b),"replaceWith",b):this:f.isFunction(b)?this.each(function(c){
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
var g,l,p,j=0,s=b[0],n=[],t=this.length;
if(!f.support.checkClone&&1<t&&"string"==typeof s&&gc.test(s))return this.each(function(){
f(this).domManip(b,e,d)
});
if(f.isFunction(s))return this.each(function(g){
var l=f(this);
b[0]=s.call(this,g,e?l.html():c);
l.domManip(b,e,d)
});
if(this[0]){
g=f.buildFragment(b,this,n);
p=g.fragment;

l=p.firstChild;
1===p.childNodes.length&&(p=l);
if(l){
e=e&&f.nodeName(l,"tr");
for(g=g.cacheable||t-1;
j<t;
j++)d.call(e&&f.nodeName(this[j],"table")?this[j].getElementsByTagName("tbody")[0]||this[j].appendChild(this[j].ownerDocument.createElement("tbody")):this[j],j===g?p:f.clone(p,!0,!0))
}p=l=null;
n.length&&f.each(n,function(b,c){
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
var g,l,p,j=b[0];
return e=e||z,e=!e.nodeType&&e[0]||e,e=e.ownerDocument||e,1===b.length&&"string"==typeof j&&512>j.length&&e===z&&"<"===j.charAt(0)&&!rd.test(j)&&(f.support.checkClone||!gc.test(j))&&(f.support.html5Clone||!pb.test(j))&&(l=!0,g=f.fragments[j],p=g!==c),g||(g=e.createDocumentFragment(),f.clean(b,e,g,d),l&&(f.fragments[j]=p&&g)),{
fragment:g,cacheable:l
}
};
f.fragments={

};
f.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
f.fn[b]=function(e){
var d,g=0,l=[];
e=f(e);
var p=e.length;
d=1===this.length&&this[0].parentNode;
if((null==d||d&&11===d.nodeType&&1===d.childNodes.length)&&1===p)return e[c](this[0]),this;
for(;
g<p;
g++)d=(0<g?this.clone(!0):this).get(),f(e[g])[c](d),l=l.concat(d);
return this.pushStack(l,b,e.selector)
}
});
f.extend({
clone:function(b,c,e){
var d,g,l,j;
f.support.html5Clone||f.isXMLDoc(b)||!pb.test("<"+b.nodeName+
">")?j=b.cloneNode(!0):(qb.innerHTML=b.outerHTML,qb.removeChild(j=qb.firstChild));
if((!f.support.noCloneEvent||!f.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!f.isXMLDoc(b)){
s(b,j);
d=t(b);
g=t(j);
for(l=0;
d[l];
++l)g[l]&&s(d[l],g[l])
}if(c&&(p(b,j),e)){
d=t(b);
g=t(j);
for(l=0;
d[l];
++l)p(d[l],g[l])
}return j
},clean:function(b,c,e,d){
var g,p,j,s,n,t,q,u=c===z&&hc,F=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=z;
for(g=0;
null!=(j=b[g]);
g++)if("number"==typeof j&&(j+=""),j){
if("string"==
typeof j)if(pd.test(j)){
u=u||l(c);
t=c.createElement("div");
u.appendChild(t);
j=j.replace(ec,"<$1></$2>");
p=(fc.exec(j)||["",""])[1].toLowerCase();
s=T[p]||T._default;
n=s[0];
for(t.innerHTML=s[1]+j+s[2];
n--;
)t=t.lastChild;
if(!f.support.tbody){
n=od.test(j);
s="table"===p&&!n?t.firstChild&&t.firstChild.childNodes:"<table>"===s[1]&&!n?t.childNodes:[];
for(p=s.length-1;
0<=p;
--p)f.nodeName(s[p],"tbody")&&!s[p].childNodes.length&&s[p].parentNode.removeChild(s[p])
}!f.support.leadingWhitespace&&ob.test(j)&&t.insertBefore(c.createTextNode(ob.exec(j)[0]),
t.firstChild);
j=t.childNodes;
t.parentNode.removeChild(t)
}else j=c.createTextNode(j);
j.nodeType?F.push(j):f.merge(F,j)
}t&&(j=t=u=null);
if(!f.support.appendChecked)for(g=0;
null!=(j=F[g]);
g++)f.nodeName(j,"input")?y(j):"undefined"!=typeof j.getElementsByTagName&&f.grep(j.getElementsByTagName("input"),y);
if(e){
b=function(b){
if(!b.type||sd.test(b.type))return d?d.push(b.parentNode?b.parentNode.removeChild(b):b):e.appendChild(b)
};
for(g=0;
null!=(j=F[g]);
g++)if(!f.nodeName(j,"script")||!b(j))e.appendChild(j),
"undefined"!=typeof j.getElementsByTagName&&(q=f.grep(f.merge([],j.getElementsByTagName("script")),b),F.splice.apply(F,[g+1,0].concat(q)),g+=q.length)
}return F
},cleanData:function(b,c){
for(var e,d,g,l,p=0,j=f.expando,s=f.cache,t=f.support.deleteExpando,n=f.event.special;
null!=(g=b[p]);
p++)if(c||f.acceptData(g))if(e=(d=g[j])&&s[d]){
if(e.events)for(l in e.events)n[l]?f.event.remove(g,l):f.removeEvent(g,l,e.handle);
s[d]&&(delete s[d],t?delete g[j]:g.removeAttribute?g.removeAttribute(j):g[j]=null,f.deletedIds.push(d))
}
}
});

var Ta,ca;
f.uaMatch=function(b){
b=b.toLowerCase();
b=/(chrome)[ \/]([\w.]+)/.exec(b)||/(webkit)[ \/]([\w.]+)/.exec(b)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(b)||/(msie) ([\w.]+)/.exec(b)||0>b.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(b)||[];
return{
browser:b[1]||"",version:b[2]||"0"
}
};
Ta=f.uaMatch(zc.userAgent);
ca={

};
Ta.browser&&(ca[Ta.browser]=!0,ca.version=Ta.version);
ca.chrome?ca.webkit=!0:ca.webkit&&(ca.safari=!0);
f.browser=ca;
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
var N,la,ma,rb=/alpha\([^)]*\)/i,ud=/opacity=([^)]*)/,vd=/^(top|right|bottom|left)$/,wd=/^(none|table(?!-c[ea]).+)/,ic=/^margin/,vc=RegExp("^("+Da+")(.*)$","i"),xa=RegExp("^("+Da+")(?!px)[a-z%]+$","i"),xd=RegExp("^([-+])=("+Da+")","i"),Wa={

},yd={
position:"absolute",
visibility:"hidden",display:"block"
},jc={
letterSpacing:0,fontWeight:400
},ea=["Top","Right","Bottom","Left"],wb=["Webkit","O","Moz","ms"],zd=f.fn.toggle;
f.fn.extend({
css:function(b,e){
return f.access(this,function(b,e,d){
return d!==c?f.style(b,e,d):f.css(b,e)
},b,e,1<arguments.length)
},show:function(){
return G(this,!0)
},hide:function(){
return G(this)
},toggle:function(b,c){
var e="boolean"==typeof b;
return f.isFunction(b)&&f.isFunction(c)?zd.apply(this,arguments):this.each(function(){
(e?b:K(this))?f(this).show():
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
},style:function(b,e,d,g){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var l,p,j,s=f.camelCase(e),t=b.style;
e=f.cssProps[s]||(f.cssProps[s]=F(t,s));
j=f.cssHooks[e]||f.cssHooks[s];
if(d===c)return j&&"get"in j&&(l=j.get(b,
!1,g))!==c?l:t[e];
p=typeof d;
"string"===p&&(l=xd.exec(d))&&(d=(l[1]+1)*l[2]+parseFloat(f.css(b,e)),p="number");
if(!(null==d||"number"===p&&isNaN(d)))if("number"===p&&!f.cssNumber[s]&&(d+="px"),!j||!("set"in j)||(d=j.set(b,d,g))!==c)try{
t[e]=d
}catch(n){

}
}
},css:function(b,e,d,g){
var l,p,j,s=f.camelCase(e);
return e=f.cssProps[s]||(f.cssProps[s]=F(b.style,s)),j=f.cssHooks[e]||f.cssHooks[s],j&&"get"in j&&(l=j.get(b,!0,g)),l===c&&(l=N(b,e)),"normal"===l&&e in jc&&(l=jc[e]),d||g!==c?(p=parseFloat(l),d||
f.isNumeric(p)?p||0:l):l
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
var d,g,l,p,j=b.getComputedStyle(c,null),s=c.style;
return j&&(d=j[e],""===d&&!f.contains(c.ownerDocument,c)&&(d=f.style(c,e)),xa.test(d)&&ic.test(e)&&(g=s.width,l=s.minWidth,p=s.maxWidth,s.minWidth=s.maxWidth=s.width=d,d=j.width,s.width=g,s.minWidth=l,s.maxWidth=p)),d
}:z.documentElement.currentStyle&&(N=function(b,
c){
var e,f,d=b.currentStyle&&b.currentStyle[c],g=b.style;
return null==d&&g&&g[c]&&(d=g[c]),xa.test(d)&&!vd.test(c)&&(e=g.left,f=b.runtimeStyle&&b.runtimeStyle.left,f&&(b.runtimeStyle.left=b.currentStyle.left),g.left="fontSize"===c?"1em":d,d=g.pixelLeft+"px",g.left=e,f&&(b.runtimeStyle.left=f)),""===d?"auto":d
});
f.each(["height","width"],function(b,c){
f.cssHooks[c]={
get:function(b,e,d){
if(e)return 0===b.offsetWidth&&wd.test(N(b,"display"))?f.swap(b,yd,function(){
return Z(b,c,d)
}):Z(b,c,d)
},set:function(b,
e,d){
return E(b,e,d?C(b,c,d,f.support.boxSizing&&"border-box"===f.css(b,"boxSizing")):0)
}
}
});
f.support.opacity||(f.cssHooks.opacity={
get:function(b,c){
return ud.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var e=b.style,d=b.currentStyle,g=f.isNumeric(c)?"alpha(opacity="+100*c+")":"",l=d&&d.filter||e.filter||"";
e.zoom=1;
if(!(1<=c&&""===f.trim(l.replace(rb,""))&&e.removeAttribute&&(e.removeAttribute("filter"),d&&!d.filter)))e.filter=
rb.test(l)?l.replace(rb,g):l+" "+g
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
var d=N(b,c);
return xa.test(d)?f(b).position()[c]+"px":d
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
var d="string"==typeof e?e.split(" "):[e],f={

};
for(e=0;
4>e;
e++)f[b+ea[e]+c]=d[e]||d[e-2]||d[0];
return f
}
};
ic.test(b)||(f.cssHooks[b+c].set=E)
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
var d,g=[],l=function(b,c){
c=f.isFunction(c)?c():null==c?"":c;
g[g.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
e===c&&(e=f.ajaxSettings&&f.ajaxSettings.traditional);
if(f.isArray(b)||b.jquery&&!f.isPlainObject(b))f.each(b,function(){
l(this.name,this.value)
});
else for(d in b)H(d,b[d],e,l);
return g.join("&").replace(Ad,"+")
};
var pa,ka,Dd=/#.*$/,Ed=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Fd=/^(?:GET|HEAD)$/,Gd=/^\/\//,lc=/\?/,Hd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Id=/([?&])_=[^&]*/,mc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,nc=f.fn.load,Xa={

},oc={

},pc=["*/"]+["*"];
try{
ka=yc.href
}catch(Rd){
ka=z.createElement("a"),ka.href="",ka=ka.href
}pa=mc.exec(ka.toLowerCase())||[];
f.fn.load=function(b,e,d){
if("string"!=typeof b&&nc)return nc.apply(this,arguments);
if(!this.length)return this;
var g,l,p,j=this,s=b.indexOf(" ");
return 0<=s&&(g=b.slice(s,b.length),b=b.slice(0,s)),f.isFunction(e)?(d=e,e=c):e&&"object"==typeof e&&(l="POST"),f.ajax({
url:b,type:l,dataType:"html",
data:e,complete:function(b,c){
d&&j.each(d,p||[b.responseText,c,b])
}
}).done(function(b){
p=arguments;
j.html(g?f("<div>").append(b.replace(Hd,"")).find(g):b)
}),this
};
f.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
f.fn[c]=function(b){
return this.on(c,b)
}
});
f.each(["get","post"],function(b,e){
f[e]=function(b,d,g,l){
return f.isFunction(d)&&(l=l||g,g=d,d=c),f.ajax({
type:e,url:b,data:d,success:g,dataType:l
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
url:ka,isLocal:/^(?:about|app|app\-storage|.+\-extension|file|res|widget):$/.test(pa[1]),global:!0,type:"GET",contentType:"application/x-www-form-urlencoded;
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
function d(b,e,m,p){
var r,t,y,x,A,Q=e;
if(2!==C){
C=2;
s&&clearTimeout(s);
j=c;
l=p||"";
D.readyState=0<b?4:0;
if(m){
x=q;
p=D;
var S,B,G,I,L=x.contents,J=x.dataTypes,M=x.responseFields;
for(B in M)B in m&&(p[M[B]]=m[B]);
for(;
"*"===J[0];
)J.shift(),
S===c&&(S=x.mimeType||p.getResponseHeader("content-type"));
if(S)for(B in L)if(L[B]&&L[B].test(S)){
J.unshift(B);
break
}if(J[0]in m)G=J[0];
else{
for(B in m){
if(!J[0]||x.converters[B+" "+J[0]]){
G=B;
break
}I||(I=B)
}G=G||I
}x=m=G?(G!==J[0]&&J.unshift(G),m[G]):void 0
}if(200<=b&&300>b||304===b)if(q.ifModified&&(A=D.getResponseHeader("Last-Modified"),A&&(f.lastModified[g]=A),A=D.getResponseHeader("Etag"),A&&(f.etag[g]=A)),304===b)Q="notmodified",r=!0;
else{
var H;
a:{
r=q;
t=x;
var N,Q=r.dataTypes.slice();
m=Q[0];
S=
{

};
B=0;
r.dataFilter&&(t=r.dataFilter(t,r.dataType));
if(Q[1])for(H in r.converters)S[H.toLowerCase()]=r.converters[H];
for(;
y=Q[++B];
)if("*"!==y){
if("*"!==m&&m!==y){
H=S[m+" "+y]||S["* "+y];
if(!H)for(N in S)if(A=N.split(" "),A[1]===y&&(H=S[m+" "+A[0]]||S["* "+A[0]])){
!0===H?H=S[N]:!0!==S[N]&&(y=A[0],Q.splice(B--,0,y));
break
}if(!0!==H)if(H&&r["throws"])t=H(t);
else try{
t=H(t)
}catch(P){
H={
state:"parsererror",error:H?P:"No conversion from "+m+" to "+y
};
break a
}
}m=y
}H={
state:"success",data:t
}
}r=H;
Q=r.state;

t=r.data;
y=r.error;
r=!y
}else if(y=Q,!Q||b)Q="error",0>b&&(b=0);
D.status=b;
D.statusText=(e||Q)+"";
r?z.resolveWith(u,[t,Q,D]):z.rejectWith(u,[D,Q,y]);
D.statusCode(E);
E=c;
n&&F.trigger("ajax"+(r?"Success":"Error"),[D,q,r?t:y]);
K.fireWith(u,[D,Q]);
n&&(F.trigger("ajaxComplete",[D,q]),--f.active||f.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(e=b,b=c);
e=e||{

};
var g,l,p,j,s,t,n,y,q=f.ajaxSetup({

},e),u=q.context||q,F=u!==q&&(u.nodeType||u instanceof f)?f(u):f.event,z=f.Deferred(),K=f.Callbacks("once memory"),
E=q.statusCode||{

},B={

},G={

},C=0,I="canceled",D={
readyState:0,setRequestHeader:function(b,c){
if(!C){
var e=b.toLowerCase();
b=G[e]=G[e]||b;
B[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===C?l:null
},getResponseHeader:function(b){
var e;
if(2===C){
if(!p)for(p={

};
e=Ed.exec(l);
)p[e[1].toLowerCase()]=e[2];
e=p[b.toLowerCase()]
}return e===c?null:e
},overrideMimeType:function(b){
return C||(q.mimeType=b),this
},abort:function(b){
return b=b||I,j&&j.abort(b),d(0,b),this
}
};
z.promise(D);
D.success=D.done;

D.error=D.fail;
D.complete=K.add;
D.statusCode=function(b){
if(b){
var c;
if(2>C)for(c in b)E[c]=[E[c],b[c]];
else c=b[D.status],D.always(c)
}return this
};
q.url=((b||q.url)+"").replace(Dd,"").replace(Gd,pa[1]+"//");
q.dataTypes=f.trim(q.dataType||"*").toLowerCase().split(fa);
null==q.crossDomain&&(t=mc.exec(q.url.toLowerCase())||!1,q.crossDomain=t&&t.join(":")+(t[3]?"":"http:"===t[1]?80:443)!==pa.join(":")+(pa[3]?"":"http:"===pa[1]?80:443));
q.data&&q.processData&&"string"!=typeof q.data&&(q.data=f.param(q.data,
q.traditional));
ya(Xa,q,e,D);
if(2===C)return D;
n=q.global;
q.type=q.type.toUpperCase();
q.hasContent=!Fd.test(q.type);
n&&0===f.active++&&f.event.trigger("ajaxStart");
if(!q.hasContent&&(q.data&&(q.url+=(lc.test(q.url)?"&":"?")+q.data,delete q.data),g=q.url,!1===q.cache)){
t=f.now();
var L=q.url.replace(Id,"$1_="+t);
q.url=L+(L===q.url?(lc.test(q.url)?"&":"?")+"_="+t:"")
}(q.data&&q.hasContent&&!1!==q.contentType||e.contentType)&&D.setRequestHeader("Content-Type",q.contentType);
q.ifModified&&(g=g||q.url,
f.lastModified[g]&&D.setRequestHeader("If-Modified-Since",f.lastModified[g]),f.etag[g]&&D.setRequestHeader("If-None-Match",f.etag[g]));
D.setRequestHeader("Accept",q.dataTypes[0]&&q.accepts[q.dataTypes[0]]?q.accepts[q.dataTypes[0]]+("*"!==q.dataTypes[0]?", "+pc+";
 q=0.01":""):q.accepts["*"]);
for(y in q.headers)D.setRequestHeader(y,q.headers[y]);
if(!q.beforeSend||!1!==q.beforeSend.call(u,D,q)&&2!==C){
I="abort";
for(y in{
success:1,error:1,complete:1
})D[y](q[y]);
if(j=ya(oc,q,e,D)){
D.readyState=1;
n&&F.trigger("ajaxSend",
[D,q]);
q.async&&0<q.timeout&&(s=setTimeout(function(){
D.abort("timeout")
},q.timeout));
try{
C=1,j.send(B,d)
}catch(J){
if(2>C)d(-1,J);
else throw J;

}
}else d(-1,"No Transport");
return D
}return D.abort()
},active:0,lastModified:{

},etag:{

}
});
var qc=[],Jd=/\?/,Ua=/(=)\?(?=&|$)|\?\?/,Kd=f.now();
f.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var b=qc.pop()||f.expando+"_"+Kd++;
return this[b]=!0,b
}
});
f.ajaxPrefilter("json jsonp",function(e,d,g){
var l,p,j,s=e.data,t=e.url,n=!1!==e.jsonp,q=n&&Ua.test(t),
y=n&&!q&&"string"==typeof s&&!(e.contentType||"").indexOf("application/x-www-form-urlencoded")&&Ua.test(s);
if("jsonp"===e.dataTypes[0]||q||y)return l=e.jsonpCallback=f.isFunction(e.jsonpCallback)?e.jsonpCallback():e.jsonpCallback,p=b[l],q?e.url=t.replace(Ua,"$1"+l):y?e.data=s.replace(Ua,"$1"+l):n&&(e.url+=(Jd.test(t)?"&":"?")+e.jsonp+"="+l),e.converters["script json"]=function(){
return j||f.error(l+" was not called"),j[0]
},e.dataTypes[0]="json",b[l]=function(){
j=arguments
},g.always(function(){
b[l]=
p;
e[l]&&(e.jsonpCallback=d.jsonpCallback,qc.push(l));
j&&f.isFunction(p)&&p(j[0]);
j=p=c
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
var e,d=
z.head||z.getElementsByTagName("head")[0]||z.documentElement;
return{
send:function(f,g){
e=z.createElement("script");
e.async="async";
b.scriptCharset&&(e.charset=b.scriptCharset);
e.src=b.url;
e.onload=e.onreadystatechange=function(b,f){
if(f||!e.readyState||/loaded|complete/.test(e.readyState))e.onload=e.onreadystatechange=null,d&&e.parentNode&&d.removeChild(e),e=c,f||g(200,"success")
};
d.insertBefore(e,d.firstChild)
},abort:function(){
e&&e.onload(0,1)
}
}
}
});
var qa,sb=b.ActiveXObject?function(){
for(var b in qa)qa[b](0,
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
send:function(g,l){
var p,j,s=e.xhr();
e.username?s.open(e.type,e.url,e.async,e.username,e.password):s.open(e.type,e.url,e.async);
if(e.xhrFields)for(j in e.xhrFields)s[j]=
e.xhrFields[j];
e.mimeType&&s.overrideMimeType&&s.overrideMimeType(e.mimeType);
!e.crossDomain&&!g["X-Requested-With"]&&(g["X-Requested-With"]="XMLHttpRequest");
try{
for(j in g)s.setRequestHeader(j,g[j])
}catch(t){

}s.send(e.hasContent&&e.data||null);
d=function(b,g){
var j,t,n,q,y;
try{
if(d&&(g||4===s.readyState))if(d=c,p&&(s.onreadystatechange=f.noop,sb&&delete qa[p]),g)4!==s.readyState&&s.abort();
else{
j=s.status;
n=s.getAllResponseHeaders();
q={

};
(y=s.responseXML)&&y.documentElement&&(q.xml=y);
try{
q.text=
s.responseText
}catch(x){

}try{
t=s.statusText
}catch(u){
t=""
}!j&&e.isLocal&&!e.crossDomain?j=q.text?200:404:1223===j&&(j=204)
}
}catch(F){
g||l(-1,F)
}q&&l(j,t,q,n)
};
e.async?4===s.readyState?setTimeout(d,0):(p=++Ld,sb&&(qa||(qa={

},f(b).unload(sb)),qa[p]=d),s.onreadystatechange=d):d()
},abort:function(){
d&&d(0,1)
}
}
}
});
var za,Va,Md=/^(?:toggle|show|hide)$/,Nd=RegExp("^(?:([-+])=|)("+Da+")([a-z%]*)$","i"),Od=/queueHooks$/,Aa=[function(b,c,e){
var d,g,l,p,j,s,t=this,n=b.style,q={

},y=[],u=b.nodeType&&K(b);
e.queue||
(j=f._queueHooks(b,"fx"),null==j.unqueued&&(j.unqueued=0,s=j.empty.fire,j.empty.fire=function(){
j.unqueued||s()
}),j.unqueued++,t.always(function(){
t.always(function(){
j.unqueued--;
f.queue(b,"fx").length||j.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(e.overflow=[n.overflow,n.overflowX,n.overflowY],"inline"===f.css(b,"display")&&"none"===f.css(b,"float")&&(!f.support.inlineBlockNeedsLayout||"inline"===da(b.nodeName)?n.display="inline-block":n.zoom=1));
e.overflow&&(n.overflow="hidden",
f.support.shrinkWrapBlocks||t.done(function(){
n.overflow=e.overflow[0];
n.overflowX=e.overflow[1];
n.overflowY=e.overflow[2]
}));
for(d in c)g=c[d],Md.exec(g)&&(delete c[d],g!==(u?"hide":"show")&&y.push(d));
if(g=y.length){
l=f._data(b,"fxshow")||f._data(b,"fxshow",{

});
u?f(b).show():t.done(function(){
f(b).hide()
});
t.done(function(){
var c;
f.removeData(b,"fxshow",!0);
for(c in q)f.style(b,c,q[c])
});
for(d=0;
d<g;
d++)c=y[d],p=t.createTween(c,u?l[c]:0),q[c]=l[c]||f.style(b,c),c in l||(l[c]=p.start,u&&(p.end=p.start,
p.start="width"===c||"height"===c?1:0))
}
}],ra={
"*":[function(b,c){
var e,d,g=this.createTween(b,c),l=Nd.exec(c),p=g.cur(),j=+p||0,s=1,t=20;
if(l){
e=+l[2];
d=l[3]||(f.cssNumber[b]?"":"px");
if("px"!==d&&j){
j=f.css(g.elem,b,!0)||e||1;
do s=s||".5",j/=s,f.style(g.elem,b,j+d);
while(s!==(s=g.cur()/p)&&1!==s&&--t)
}g.unit=d;
g.start=j;
g.end=l[1]?j+(l[1]+1)*e:e
}return g
}]
};
f.Animation=f.extend(Bb,{
tweener:function(b,c){
f.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var e,d=0,g=b.length;
d<g;
d++)e=b[d],ra[e]=ra[e]||
[],ra[e].unshift(c)
},prefilter:function(b,c){
c?Aa.unshift(b):Aa.push(b)
}
});
f.Tween=P;
P.prototype={
constructor:P,init:function(b,c,e,d,g,l){
this.elem=b;
this.prop=e;
this.easing=g||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=d;
this.unit=l||(f.cssNumber[e]?"":"px")
},cur:function(){
var b=P.propHooks[this.prop];
return b&&b.get?b.get(this):P.propHooks._default.get(this)
},run:function(b){
var c,e=P.propHooks[this.prop];
return this.options.duration?this.pos=c=f.easing[this.easing](b,this.options.duration*
b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),e&&e.set?e.set(this):P.propHooks._default.set(this),this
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
var e=f.fn[c];
f.fn[c]=function(d,g,l){
return null==d||"boolean"==typeof d||!b&&f.isFunction(d)&&f.isFunction(g)?e.apply(this,arguments):this.animate(Ba(c,!0),d,g,l)
}
});
f.fn.extend({
fadeTo:function(b,c,e,d){
return this.filter(K).css("opacity",
0).show().end().animate({
opacity:c
},b,e,d)
},animate:function(b,c,e,d){
var g=f.isEmptyObject(b),l=f.speed(c,e,d);
c=function(){
var c=Bb(this,f.extend({

},b),l);
g&&c.stop(!0)
};
return g||!1===l.queue?this.each(c):this.queue(l.queue,c)
},stop:function(b,e,d){
var g=function(b){
var c=b.stop;
delete b.stop;
c(d)
};
return"string"!=typeof b&&(d=e,e=b,b=c),e&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,e=null!=b&&b+"queueHooks",l=f.timers,p=f._data(this);
if(e)p[e]&&p[e].stop&&g(p[e]);
else for(e in p)p[e]&&
p[e].stop&&Od.test(e)&&g(p[e]);
for(e=l.length;
e--;
)l[e].elem===this&&(null==b||l[e].queue===b)&&(l[e].anim.stop(d),c=!1,l.splice(e,1));
(c||!d)&&f.dequeue(this,b)
})
}
});
f.each({
slideDown:Ba("show"),slideUp:Ba("hide"),slideToggle:Ba("toggle"),fadeIn:{
opacity:"show"
},fadeOut:{
opacity:"hide"
},fadeToggle:{
opacity:"toggle"
}
},function(b,c){
f.fn[b]=function(b,e,d){
return this.animate(c,b,e,d)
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
f.fx=P.prototype.init;
f.fx.tick=function(){
for(var b,c=f.timers,
e=0;
e<c.length;
e++)b=c[e],!b()&&c[e]===b&&c.splice(e--,1);
c.length||f.fx.stop()
};
f.fx.timer=function(b){
b()&&f.timers.push(b)&&!Va&&(Va=setInterval(f.fx.tick,f.fx.interval))
};
f.fx.interval=13;
f.fx.stop=function(){
clearInterval(Va);
Va=null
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
var e,d,g,l,p,j,s,t={
top:0,left:0
},n=this[0],q=n&&n.ownerDocument;
if(q)return(d=q.body)===n?f.offset.bodyOffset(n):(e=q.documentElement,f.contains(e,n)?("undefined"!=typeof n.getBoundingClientRect&&(t=n.getBoundingClientRect()),g=Cb(q),l=e.clientTop||d.clientTop||0,p=e.clientLeft||d.clientLeft||0,j=g.pageYOffset||e.scrollTop,s=g.pageXOffset||e.scrollLeft,{
top:t.top+j-l,left:t.left+s-p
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
var g=f(b),l=g.offset(),p=f.css(b,"top"),j=f.css(b,"left"),s={

},t={

},n,q;
("absolute"===d||"fixed"===d)&&-1<f.inArray("auto",[p,j])?(t=g.position(),n=t.top,q=t.left):(n=parseFloat(p)||0,q=parseFloat(j)||0);
f.isFunction(c)&&(c=c.call(b,e,l));
null!=
c.top&&(s.top=c.top-l.top+n);
null!=c.left&&(s.left=c.left-l.left+q);
"using"in c?c.using.call(b,s):g.css(s)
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
f.fn[b]=function(g){
return f.access(this,function(b,g,l){
var p=Cb(b);
if(l===c)return p?e in p?p[e]:p.document.documentElement[g]:b[g];
p?p.scrollTo(d?f(p).scrollLeft():l,d?l:f(p).scrollTop()):b[g]=l
},b,g,arguments.length,null)
}
});
f.each({
Height:"height",Width:"width"
},function(b,e){
f.each({
padding:"inner"+
b,content:e,"":"outer"+b
},function(d,g){
f.fn[g]=function(g,l){
var p=arguments.length&&(d||"boolean"!=typeof g),j=d||(!0===g||!0===l?"margin":"border");
return f.access(this,function(e,d,g){
var l;
return f.isWindow(e)?e.document.documentElement["client"+b]:9===e.nodeType?(l=e.documentElement,Math.max(e.body["scroll"+b],l["scroll"+b],e.body["offset"+b],l["offset"+b],l["client"+b])):g===c?f.css(e,d,g,j):f.style(e,d,g,j)
},e,p?g:c,p,null)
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
}orientationTimeout=orientationInterval=null;
function orientationDelayHandler(){
ig.ua.iOS?(null==orientationInterval&&(orientationInterval=window.setInterval(orientationHandler,100)),null==orientationTimeout&&(orientationTimeout=window.setTimeout(function(){
clearAllIntervals()
},2E3))):orientationHandler()
}
function clearAllIntervals(){
window.clearInterval(orientationInterval);
orientationInterval=null;
window.clearTimeout(orientationTimeout);
orientationTimeout=null
}window.addEventListener("orientationchange",orientationDelayHandler);
window.addEventListener("resize",orientationDelayHandler);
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
var n=document.createElement("object");

n.id="jukebox-flashstream-"+this.id;
n.setAttribute("type","application/x-shockwave-flash");
n.setAttribute("classid","clsid:d27cdb6e-ae6d-11cf-96b8-444553540000");
n.setAttribute("width","0");
n.setAttribute("height","0");
g.movie=d+"?x="+(Date.now?Date.now():+new Date);
g.flashvars=b.join("&amp;
");
for(j in g)b=document.createElement("param"),b.setAttribute("name",j),b.setAttribute("value",g[j]),n.appendChild(b);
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
d,j,g=0,n=c.length;
g<n;
g++)if(j=c[g].e,c[g].m.length&&"object"===typeof c[g].m)for(var q=0,u=c[g].m.length;
q<u;
q++)if(d=c[g].m[q],""!==b.canPlayType(d)){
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
var n=d._howls[g]._soundById(j[t]);
n&&n._node&&(n._node.volume=n._volume*b)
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
var n=d._howls[g]._soundById(j[t]);

n&&n._node&&(n._node.muted=b?!0:n._muted)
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
var p,s;
if(this._format&&this._format[d])p=this._format[d];
else{
s=this._src[d];
if("string"!==typeof s){
this._emit("loaderror",null,"Non-string found in selected audio sources - ignoring.");
continue
}(p=/^data:audio\/([^;
,]+);
/i.exec(s))||(p=/\.([^.]+)$/.exec(s.split("?",1)[0]));
p&&(p=p[1].toLowerCase())
}if(c.codecs(p)){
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
if(g[y])t._duration=g[y].duration,q(t);
else if(/^data:[^;
]+;
base64,/.test(y)){
b=atob(y.split(",")[1]);
d=new Uint8Array(b.length);
for(p=0;
p<b.length;
++p)d[p]=b.charCodeAt(p);
n(d.buffer,t)
}else{
var u=new XMLHttpRequest;
u.open("GET",y,!0);
u.responseType="arraybuffer";
u.onload=function(){
var b=(u.status+"")[0];
"0"!==b&&"2"!==b&&"3"!==b?t._emit("loaderror",null,"Failed loading audio file with status: "+
u.status+"."):n(u.response,t)
};
u.onerror=function(){
t._webAudio&&(t._html5=!0,t._webAudio=!1,t._sounds=[],delete g[y],t.load())
};
try{
u.send()
}catch(K){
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
for(var t=0,n=0;
n<g._sounds.length;
n++)g._sounds[n]._paused&&
!g._sounds[n]._ended&&(t++,j=g._sounds[n]._id);
1===t?b=null:j=null
}
}var q=j?g._soundById(j):g._inactiveSound();
if(!q)return null;
j&&!b&&(b=q._sprite||"__default");
if("loaded"!==g._state&&!g._sprite[b])return g._queue.push({
event:"play",action:function(){
g.play(g._soundById(q._id)?q._id:void 0)
}
}),q._id;
if(j&&!q._paused)return d||setTimeout(function(){
g._emit("play",q._id)
},0),q._id;
g._webAudio&&c._autoResume();
var u=Math.max(0,0<q._seek?q._seek:g._sprite[b][0]/1E3),G=Math.max(0,(g._sprite[b][0]+g._sprite[b][1])/
1E3-u),E=1E3*G/Math.abs(q._rate);
q._paused=!1;
q._ended=!1;
q._sprite=b;
q._seek=u;
q._start=g._sprite[b][0]/1E3;
q._stop=(g._sprite[b][0]+g._sprite[b][1])/1E3;
q._loop=!(!q._loop&&!g._sprite[b][2]);
var C=q._node;
if(g._webAudio)j=function(){
g._refreshBuffer(q);
C.gain.setValueAtTime(q._muted||g._muted?0:q._volume,c.ctx.currentTime);
q._playStart=c.ctx.currentTime;
"undefined"===typeof C.bufferSource.start?q._loop?C.bufferSource.noteGrainOn(0,u,86400):C.bufferSource.noteGrainOn(0,u,G):q._loop?C.bufferSource.start(0,
u,86400):C.bufferSource.start(0,u,G);
Infinity!==E&&(g._endTimers[q._id]=setTimeout(g._ended.bind(g,q),E));
d||setTimeout(function(){
g._emit("play",q._id)
},0)
},t="running"===c.state,"loaded"===g._state&&t?j():(g.once(t?"load":"resume",j,t?q._id:null),g._clearTimer(q._id));
else{
var Z=function(){
C.currentTime=u;
C.muted=q._muted||g._muted||c._muted||C.muted;
C.volume=q._volume*c.volume();
C.playbackRate=q._rate;
setTimeout(function(){
C.play();
Infinity!==E&&(g._endTimers[q._id]=setTimeout(g._ended.bind(g,
q),E));
d||g._emit("play",q._id)
},0)
},j="loaded"===g._state&&(window&&window.ejecta||!C.readyState&&c._navigator.isCocoonJS);
if(4===C.readyState||j)Z();
else{
var da=function(){
Z();
C.removeEventListener(c._canPlayEvent,da,!1)
};
C.addEventListener(c._canPlayEvent,da,!1);
g._clearTimer(q._id)
}
}return q._id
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
var n=d._soundById(g[j]);

if(n&&!n._paused&&(n._seek=d.seek(g[j]),n._rateSeek=0,n._paused=!0,d._stopFade(g[j]),n._node))if(d._webAudio){
if(!n._node.bufferSource)break;
"undefined"===typeof n._node.bufferSource.stop?n._node.bufferSource.noteOff(0):n._node.bufferSource.stop(0);
d._cleanBuffer(n._node)
}else(!isNaN(n._node.duration)||Infinity===n._node.duration)&&n._node.pause();
c||d._emit("pause",n?n._id:null)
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
var n=d._soundById(g[j]);
if(n&&(n._seek=n._start||0,n._rateSeek=0,n._paused=!0,n._ended=!0,d._stopFade(g[j]),n._node))if(d._webAudio){
if(!n._node.bufferSource){
c||d._emit("stop",n._id);
break
}"undefined"===typeof n._node.bufferSource.stop?n._node.bufferSource.noteOff(0):n._node.bufferSource.stop(0);
d._cleanBuffer(n._node)
}else if(!isNaN(n._node.duration)||Infinity===n._node.duration)n._node.currentTime=n._start||0,n._node.pause();

n&&!c&&d._emit("stop",n._id)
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
for(var j=g._getSoundIds(d),n=0;
n<j.length;
n++){
var q=g._soundById(j[n]);
q&&(q._muted=b,g._webAudio&&q._node?q._node.gain.setValueAtTime(b?0:q._volume,c.ctx.currentTime):q._node&&(q._node.muted=c._muted?!0:b),g._emit("mute",q._id))
}return g
},volume:function(){
var b=
this,d=arguments,g,j;
if(0===d.length)return b._volume;
1===d.length||2===d.length&&"undefined"===typeof d[1]?0<=b._getSoundIds().indexOf(d[0])?j=parseInt(d[0],10):g=parseFloat(d[0]):2<=d.length&&(g=parseFloat(d[0]),j=parseInt(d[1],10));
var n;
if("undefined"!==typeof g&&0<=g&&1>=g){
if("loaded"!==b._state)return b._queue.push({
event:"volume",action:function(){
b.volume.apply(b,d)
}
}),b;
"undefined"===typeof j&&(b._volume=g);
j=b._getSoundIds(j);
for(var q=0;
q<j.length;
q++)if(n=b._soundById(j[q]))n._volume=
g,d[2]||b._stopFade(j[q]),b._webAudio&&n._node&&!n._muted?n._node.gain.setValueAtTime(g,c.ctx.currentTime):n._node&&!n._muted&&(n._node.volume=g*c.volume()),b._emit("volume",n._id)
}else return(n=j?b._soundById(j):b._sounds[0])?n._volume:0;
return b
},fade:function(b,d,g,j){
var n=this,q=Math.abs(b-d),u=b>d?"out":"in",K=q/0.01,q=0<K?g/K:g;
4>q&&(K=Math.ceil(K/(4/q)),q=4);
if("loaded"!==n._state)return n._queue.push({
event:"fade",action:function(){
n.fade(b,d,g,j)
}
}),n;
n.volume(b,j);
for(var G=n._getSoundIds(j),
E=0;
E<G.length;
E++){
var C=n._soundById(G[E]);
if(C){
j||n._stopFade(G[E]);
if(n._webAudio&&!C._muted){
var Z=c.ctx.currentTime,da=Z+g/1E3;
C._volume=b;
C._node.gain.setValueAtTime(b,Z);
C._node.gain.linearRampToValueAtTime(d,da)
}var H=b;
C._interval=setInterval(function(b,c){
0<K&&(H+="in"===u?0.01:-0.01);
H=Math.max(0,H);
H=Math.min(1,H);
H=Math.round(100*H)/100;
n._webAudio?("undefined"===typeof j&&(n._volume=H),c._volume=H):n.volume(H,b,!0);
H===d&&(clearInterval(c._interval),c._interval=null,n.volume(H,b),
n._emit("fade",b))
}.bind(n,G[E],C),q)
}
}return n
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
var n;
if("number"===typeof g){
if("loaded"!==
b._state)return b._queue.push({
event:"rate",action:function(){
b.rate.apply(b,d)
}
}),b;
"undefined"===typeof j&&(b._rate=g);
j=b._getSoundIds(j);
for(var q=0;
q<j.length;
q++)if(n=b._soundById(j[q])){
n._rateSeek=b.seek(j[q]);
n._playStart=b._webAudio?c.ctx.currentTime:n._playStart;
n._rate=g;
b._webAudio&&n._node&&n._node.bufferSource?n._node.bufferSource.playbackRate.value=g:n._node&&(n._node.playbackRate=g);
var u=b.seek(j[q]),u=1E3*((b._sprite[n._sprite][0]+b._sprite[n._sprite][1])/1E3-u)/Math.abs(n._rate);

if(b._endTimers[j[q]]||!n._paused)b._clearTimer(j[q]),b._endTimers[j[q]]=setTimeout(b._ended.bind(b,n),u);
b._emit("rate",n._id)
}
}else return(n=b._soundById(j))?n._rate:b._rate;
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
var n=b._soundById(j);
if(n)if("number"===typeof g&&0<=g){
var q=b.playing(j);
q&&b.pause(j,!0);
n._seek=g;
n._ended=!1;
b._clearTimer(j);
q&&b.play(j,!0);
!b._webAudio&&n._node&&(n._node.currentTime=g);
b._emit("seek",j)
}else return b._webAudio?(g=b.playing(j)?c.ctx.currentTime-n._playStart:0,n._seek+((n._rateSeek?n._rateSeek-n._seek:0)+g*Math.abs(n._rate))):n._node.currentTime;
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

},n=function(b,d){
c.ctx.decodeAudioData(b,function(b){
b&&0<d._sounds.length&&(g[d._src]=b,q(d,b))
},function(){
d._emit("loaderror",null,"Decoding audio data failed.")
})
},q=function(b,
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
HowlerGlobal.prototype.orientation=function(b,c,d,j,e,l){
if(!this.ctx||!this.ctx.listener)return this;
var p=this._orientation;
c="number"!==typeof c?p[1]:c;
d="number"!==typeof d?p[2]:d;
j="number"!==typeof j?p[3]:j;
e="number"!==typeof e?p[4]:e;
l="number"!==typeof l?p[5]:l;
if("number"===typeof b)this._orientation=[b,c,d,j,e,l],this.ctx.listener.setOrientation(b,c,d,j,e,l);
else return p;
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
for(var e=d._getSoundIds(c),l=0;
l<e.length;
l++){
var p=d._soundById(e[l]);
if(p)if("number"===typeof b)p._stereo=b,p._pos=[b,0,0],p._node&&(p._pannerAttr.panningModel="equalpower",(!p._panner||!p._panner.pan)&&j(p,u),"spatial"===u?p._panner.setPosition(b,0,0):p._panner.pan.value=b),d._emit("stereo",p._id);
else return p._stereo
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
for(var l=e._getSoundIds(u),p=0;
p<l.length;
p++){
var s=e._soundById(l[p]);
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
for(var l=e._getSoundIds(u),p=0;
p<l.length;
p++){
var s=e._soundById(l[p]);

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
},l=b._panner;
l?(l.coneInnerAngle=
e.coneInnerAngle,l.coneOuterAngle=e.coneOuterAngle,l.coneOuterGain=e.coneOuterGain,l.distanceModel=e.distanceModel,l.maxDistance=e.maxDistance,l.panningModel=e.panningModel,l.refDistance=e.refDistance,l.rolloffFactor=e.rolloffFactor):(b._pos||(b._pos=this._pos||[0,0,-0.5]),j(b,"spatial"))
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
},setVendorAttribute:function(b,c,d){
var g=c.charAt(0).toUpperCase()+c.substr(1);
b[c]=b["ms"+g]=b["moz"+g]=b["webkit"+g]=b["o"+g]=d
},getVendorAttribute:function(b,c){
var d=c.charAt(0).toUpperCase()+
c.substr(1);
return b[c]||b["ms"+d]||b["moz"+d]||b["webkit"+d]||b["o"+d]
},normalizeVendorAttribute:function(b,c){
var d=ig.getVendorAttribute(b,c);
!b[c]&&d&&(b[c]=d)
},getImagePixels:function(b,c,d,g,j){
var n=ig.$new("canvas");
n.width=b.width;
n.height=b.height;
var q=n.getContext("2d");
ig.System.SCALE.CRISP(n,q);
var u=ig.getVendorAttribute(q,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(q,"getImageDataHD");
var G=b.width/u,E=b.height/u;
n.width=Math.ceil(G);
n.height=Math.ceil(E);
q.drawImage(b,
0,0,G,E);
return 1===u?q.getImageData(c,d,g,j):q.getImageDataHD(c,d,g,j)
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
var d=ig.prefix+ig.lib+b.replace(/\./g,"/")+".js"+ig.nocache,g=ig.$new("script");
g.type="text/javascript";
g.src=d;
g.onload=function(){
ig._waitForOnload--;
ig._execModules()
};
g.onerror=function(){
throw"Failed to load module "+
b+" at "+d+" required from "+c;

};
ig.$("head")[0].appendChild(g)
},_execModules:function(){
for(var b=!1,c=0;
c<ig._loadQueue.length;
c++){
for(var d=ig._loadQueue[c],g=!0,j=0;
j<d.requires.length;
j++){
var n=d.requires[j];
ig.modules[n]?ig.modules[n].loaded||(g=!1):(g=!1,ig._loadScript(n,d.name))
}g&&d.body&&(ig._loadQueue.splice(c,1),d.loaded=!0,d.body(),b=!0,c--)
}if(b)ig._execModules();
else if(!ig.baked&&0==ig._waitForOnload&&0!=ig._loadQueue.length){
b=[];
for(c=0;
c<ig._loadQueue.length;
c++){
g=[];
n=ig._loadQueue[c].requires;

for(j=0;
j<n.length;
j++)d=ig.modules[n[j]],(!d||!d.loaded)&&g.push(n[j]);
b.push(ig._loadQueue[c].name+" (requires: "+g.join(", ")+")")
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
var j=1,g={

};
b.ig.setAnimation=function(c,d){
var n=j++;
g[n]=!0;
var s=function(){
g[n]&&(b.requestAnimationFrame(s,d),c())
};
b.requestAnimationFrame(s,d);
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
var n=!1,q=/xyz/.test(function(){
xyz
})?/\bparent\b/:
/.*/;
b.ig.Class=function(){

};
var u=function(b){
var c=this.prototype,d={

},g;
for(g in b)"function"==typeof b[g]&&"function"==typeof c[g]&&q.test(b[g])?(d[g]=c[g],c[g]=function(b,c){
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
if(!n){
if(this.staticInstantiate){
var b=this.staticInstantiate.apply(this,arguments);
if(b)return b
}for(var c in this)"object"==typeof this[c]&&(this[c]=
ig.copy(this[c]));
this.init&&this.init.apply(this,arguments)
}return this
}var g=this.prototype;
n=!0;
var j=new this;
n=!1;
for(var t in c)j[t]="function"==typeof c[t]&&"function"==typeof g[t]&&q.test(c[t])?function(b,c){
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
for(var n=g.getContext("2d"),q=n.getImageData(0,0,c,d),u=0;
u<d;
u++)for(var e=0;
e<c;
e++){
var l=4*(Math.floor(u/b)*this.width+Math.floor(e/b)),p=4*(u*c+e);
q.data[p]=j.data[l];
q.data[p+1]=j.data[l+1];
q.data[p+2]=j.data[l+2];
q.data[p+3]=j.data[l+3]
}n.putImageData(q,0,0);
this.data=
g
},draw:function(b,c,d,j,g,n){
if(this.loaded){
var q=ig.system.scale;
g=(g?g:this.width)*q;
n=(n?n:this.height)*q;
ig.system.context.drawImage(this.data,d?d*q:0,j?j*q:0,g,n,ig.system.getDrawPos(b),ig.system.getDrawPos(c),g,n);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,j,g,n,q){
g=g?g:j;
if(this.loaded&&!(j>this.width||g>this.height)){
var u=ig.system.scale,e=Math.floor(j*u),l=Math.floor(g*u),p=n?-1:1,s=q?-1:1;
if(n||q)ig.system.context.save(),ig.system.context.scale(p,s);
ig.system.context.drawImage(this.data,
Math.floor(d*j)%this.width*u,Math.floor(d*j/this.width)*g*u,e,l,ig.system.getDrawPos(b)*p-(n?e:0),ig.system.getDrawPos(c)*s-(q?l:0),e,l);
(n||q)&&ig.system.context.restore();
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
for(var g=this.height+this.lineSpacing,n=0;
n<b.length;
n++)this.draw(b[n],c,d+n*g,j)
}else{
if(j==ig.Font.ALIGN.RIGHT||j==ig.Font.ALIGN.CENTER)n=this._widthForLine(b),c-=j==ig.Font.ALIGN.CENTER?n/2:n;
1!==this.alpha&&(ig.system.context.globalAlpha=this.alpha);
for(n=0;
n<b.length;
n++)j=b.charCodeAt(n),
c+=this._drawChar(j-this.firstChar,c,d);
1!==this.alpha&&(ig.system.context.globalAlpha=1);
ig.Image.drawCount+=b.length
}
},_drawChar:function(b,c,d){
if(!this.loaded||0>b||b>=this.indices.length)return 0;
var j=ig.system.scale,g=this.widthMap[b]*j,n=(this.height-2)*j;
ig.system.context.drawImage(this.data,this.indices[b]*j,0,g,n,ig.system.getDrawPos(c),ig.system.getDrawPos(d),g,n);
return this.widthMap[b]+this.letterSpacing
},_loadMetrics:function(b){
this.height=b.height-1;
this.widthMap=[];
this.indices=
[];
for(var c=ig.getImagePixels(b,0,b.height-1,b.width,1),d=0,j=0,g=0;
g<b.width;
g++){
var n=4*g+3;
0!=c.data[n]?j++:0==c.data[n]&&j&&(this.widthMap.push(j),this.indices.push(g-j),d++,j=0)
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
}var n=new Audio(j);
d&&(n.addEventListener("canplaythrough",function u(c){
n.removeEventListener("canplaythrough",u,!1);
d(b,!0,c)
},!1),n.addEventListener("error",function(c){
d(b,!0,c)
},!1));
n.preload="auto";
n.load();
this.clips[b]=[n];
if(c)for(c=1;
c<ig.Sound.channels;
c++)g=new Audio(j),g.load(),this.clips[b].push(g);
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
b||(console.log(b),console.log(c));
if(c)this._unloaded.erase(b);
else throw"Failed to load resource: "+b;
this.status=1-this._unloaded.length/this.resources.length;
0==this._unloaded.length&&
setTimeout(this.end.bind(this),250)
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
this.pausedAt||
(this.pausedAt=ig.Timer.time)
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
var c=b.pageX,g=b.pageY;
b.touches&&(c=b.touches[0].clientX,g=b.touches[0].clientY);
this.mouse.x=(c-d)/ig.system.scale;
this.mouse.y=(g-j)/ig.system.scale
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
name:"stackingSound",path:"media/music/wood_hit_brick_1"
},{
name:"sparkle",path:"media/music/sparkle"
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
}.bind(this,
this.voSoundLoaded[index])),this.voSoundLoaded[index].on("play",function(b){
b.isPlaying=!0
}.bind(this,this.voSoundLoaded[index]));
return!0
}return!1
},allSfxSoundLoaded:function(){
return this.sfxSoundLoaded.length>=this.sfxSoundsToLoad.length?!0:!1
},stopBackgroundMusic:function(){
ig.ua.mobile?(this.pausePosition=this.jukebox.player.pause(),this.bgmPlaying=!1):(this.bgmPlaying=!1,ig.music.pause())
},playBackgroundMusic:function(){
ig.ua.mobile?(this.pausePosition?this.jukebox.player.resume(this.pausePosition):
this.jukebox.player.play(this.jukebox.player.settings.spritemap.music.start,!0),this.bgmPlaying=!0):(this.bgmPlaying=!0,ig.music.play())
},playSound:function(b){
if((b=this[b])&&(!this.forceMuted||!this.muted)&&!b.isPlaying)this.soundBuffer.push(b),b.play()
},stopAllAndPlaySound:function(b){
this.stopAllSounds();
this.playSound(b)
},stopAllSounds:function(){
for(index=0;
index<this.soundBuffer.length;
index++)this.soundBuffer[index].isPlaying=!1,this.soundBuffer.splice(0,1)[0].stop()
},addSound:function(b,
c,d){
var j=c+this.formats.ogg;
c+=this.formats.mp3;
this.SOUNDID[b]=b;
this[b]=d?new Howl({
src:[j,c],onload:d
}):new Howl({
src:[j,c]
})
},_muteSounds:function(){
for(i=0;
i<ig.resources.length;
i++)ig.resources[i].multiChannel&&ig.resources[i].stop();
Howler.mute(!0);
this.debug&&console.log("Sounds muted")
},_unMuteSounds:function(){
Howler.mute(!1);
ig.Sound.enabled=!0;
this.debug&&console.log("Sounds can play")
},focusBlurMute:function(){
this.forceMuted||this.mute()
},focusBlurUnmute:function(){
this.forceMuted||
this.unmute()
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
ig.ua.mobile&&ig.game&&
ig.game.resumeGame();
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
ig.music.add("media/music/sunlight2537.*","background")
},setupJukebox:function(){
ig.ua.mobile&&(this.jukebox=new ig.Jukebox)
},forceLoopBGM:function(){
!this.forceMuted&&
this.jukebox&&this.jukebox.player&&(this.jukebox.player.getCurrentTime()||this.jukebox.player.resume(),this.jukebox.player.settings.spritemap.music&&this.jukebox.player.settings.spritemap.music.loop?this.jukebox.player.getCurrentTime()>=this.jukebox.player.settings.spritemap.music.end&&this.jukebox.player.resume(this.jukebox.player.settings.spritemap.music.start):this.jukebox.player.isPlaying&&this.jukebox.player.isPlaying.loop?this.jukebox.player.getCurrentTime()>=this.jukebox.player.isPlaying.end&&
this.jukebox.player.resume(this.jukebox.player.isPlaying.start):this.jukebox.player.backgroundMusic&&this.jukebox.player.backgroundMusic.loop&&this.jukebox.player.getCurrentTime()>=this.jukebox.player.backgroundMusic.end&&this.jukebox.player.resume(this.jukebox.player.backgroundMusic.start))
}
})
});
ig.baked=!0;

ig.module("impact.impact").requires("dom.ready","impact.loader","impact.system","impact.input","impact.sound","impact.sound-handler").defines(function(){
ig.main=function(b,c,d,j,g,n,q){
ig.system=new ig.System(b,d,j,g,n||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
ig.soundHandler=new ig.SoundHandler;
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
},inView:!0,ignoreInView:!1,init:function(b,c,d){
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
this.ignoreInView||(this.inView=-250<=this.pos.x&&680>=this.pos.x&&-80<=this.pos.y&&840>=this.pos.y?!0:!1);
this.last.x=this.pos.x;
this.last.y=this.pos.y;

this.vel.y+=ig.game.gravity*ig.system.tick*this.gravityFactor;
this.vel.x=this.getNewVelocity(this.vel.x,this.accel.x,this.friction.x,this.maxVel.x);
this.vel.y=this.getNewVelocity(this.vel.y,this.accel.y,this.friction.y,this.maxVel.y);
var b=ig.game.collisionMap.trace(this.pos.x,this.pos.y,this.vel.x*ig.system.tick,this.vel.y*ig.system.tick,this.size.x,this.size.y);
this.handleMovementTrace(b);
this.currentAnim&&this.currentAnim.update()
},getNewVelocity:function(b,c,d,j){
return c?(b+c*ig.system.tick).limit(-j,
j):d?(c=d*ig.system.tick,0<b-c?b-c:0>b+c?b+c:0):b.limit(-j,j)
},handleMovementTrace:function(b){
this.standing=!1;
b.collision.y&&(0<this.bounciness&&Math.abs(this.vel.y)>this.minBounceVelocity?this.vel.y*=-this.bounciness:(0<this.vel.y&&(this.standing=!0),this.vel.y=0));
b.collision.x&&(this.vel.x=0<this.bounciness&&Math.abs(this.vel.x)>this.minBounceVelocity?this.vel.x*-this.bounciness:0);
if(b.collision.slope){
var c=b.collision.slope;
if(0<this.bounciness){
var d=this.vel.x*c.nx+this.vel.y*c.ny;
this.vel.x=
(this.vel.x-2*c.nx*d)*this.bounciness;
this.vel.y=(this.vel.y-2*c.ny*d)*this.bounciness
}else d=(this.vel.x*c.x+this.vel.y*c.y)/(c.x*c.x+c.y*c.y),this.vel.x=c.x*d,this.vel.y=c.y*d,c=Math.atan2(c.x,c.y),c>this.slopeStanding.min&&c<this.slopeStanding.max&&(this.standing=!0)
}this.pos=b.pos
},reposition:function(){
ig.ua.mobile&&this.enableReposition&&(portraitMode?(this.pos.x=this.posMP.x,this.pos.y=this.posMP.y):(this.pos.x=this.posML.x,this.pos.y=this.posML.y))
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
var j=b.pos.x+b.size.x-c.pos.x;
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
}else ig.game.gravity&&(c.standing||0<b.vel.y)?(d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,0,-(b.pos.y+b.size.y-c.pos.y),b.size.x,b.size.y),b.pos.y=d.pos.y,0<b.bounciness&&
b.vel.y>b.minBounceVelocity?b.vel.y*=-b.bounciness:(b.standing=!0,b.vel.y=0)):(d=(b.vel.y-c.vel.y)/2,b.vel.y=-d,c.vel.y=d,g=c.vel.x*ig.system.tick,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,g,-j/2,b.size.x,b.size.y),b.pos.y=d.pos.y,b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,0,j/2,c.size.x,c.size.y),c.pos.y=b.pos.y)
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
for(var n in this.tiledef)n|0>this.lastSlope&&(this.lastSlope=n|0)
},trace:function(b,c,g,n,q,u){
var e={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},l=Math.ceil(Math.max(Math.abs(g),Math.abs(n))/this.tilesize);
if(1<l)for(var p=g/l,s=n/l,t=0;
t<l&&(p||s)&&!(this._traceStep(e,
b,c,p,s,q,u,g,n,t),b=e.pos.x,c=e.pos.y,e.collision.x&&(g=p=0),e.collision.y&&(n=s=0),e.collision.slope);
t++);
else this._traceStep(e,b,c,g,n,q,u,g,n,0);
return e
},_traceStep:function(b,c,g,n,q,u,e,l,p,s){
b.pos.x+=n;
b.pos.y+=q;
var t=0;
if(n){
var y=0<n?u:0,F=0>n?this.tilesize:0,t=Math.max(Math.floor(g/this.tilesize),0),K=Math.min(Math.ceil((g+e)/this.tilesize),this.height);
n=Math.floor((b.pos.x+y)/this.tilesize);
var G=Math.floor((c+y)/this.tilesize);
if(0<s||n==G||0>G||G>=this.width)G=-1;
if(0<=n&&n<this.width)for(var E=
t;
E<K&&!(-1!=G&&(t=this.data[E][G],1<t&&t<=this.lastSlope&&this._checkTileDef(b,t,c,g,l,p,u,e,G,E)));
E++)if(t=this.data[E][n],1==t||t>this.lastSlope||1<t&&this._checkTileDef(b,t,c,g,l,p,u,e,n,E)){
if(1<t&&t<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=t;
c=b.pos.x=n*this.tilesize-y+F;
l=0;
break
}
}if(q){
y=0<q?e:0;
q=0>q?this.tilesize:0;
t=Math.max(Math.floor(b.pos.x/this.tilesize),0);
F=Math.min(Math.ceil((b.pos.x+u)/this.tilesize),this.width);
E=Math.floor((b.pos.y+y)/this.tilesize);

K=Math.floor((g+y)/this.tilesize);
if(0<s||E==K||0>K||K>=this.height)K=-1;
if(0<=E&&E<this.height)for(n=t;
n<F&&!(-1!=K&&(t=this.data[K][n],1<t&&t<=this.lastSlope&&this._checkTileDef(b,t,c,g,l,p,u,e,n,K)));
n++)if(t=this.data[E][n],1==t||t>this.lastSlope||1<t&&this._checkTileDef(b,t,c,g,l,p,u,e,n,E)){
if(1<t&&t<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=t;
b.pos.y=E*this.tilesize-y+q;
break
}
}
},_checkTileDef:function(b,c,g,n,q,u,e,l,p,s){
var t=this.tiledef[c];
if(!t)return!1;
c=(t[2]-
t[0])*this.tilesize;
var y=(t[3]-t[1])*this.tilesize,F=t[4];
e=g+q+(0>y?e:0)-(p+t[0])*this.tilesize;
l=n+u+(0<c?l:0)-(s+t[1])*this.tilesize;
if(0<c*l-y*e){
if(0>q*-y+u*c)return F;
p=Math.sqrt(c*c+y*y);
s=y/p;
p=-c/p;
var K=e*s+l*p,t=s*K,K=p*K;
if(t*t+K*K>=q*q+u*u)return F||0.5>c*(l-u)-y*(e-q);
b.pos.x=g+q-t;
b.pos.y=n+u-K;
b.collision.slope={
x:c,y:y,nx:s,ny:p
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
var b=this.width*this.tilesize*ig.system.scale,c=this.height*this.tilesize*ig.system.scale,d=Math.ceil(b/this.chunkSize),j=Math.ceil(c/this.chunkSize);
this.preRenderedChunks=[];
for(var g=0;
g<j;
g++){
this.preRenderedChunks[g]=[];
for(var n=0;
n<d;
n++)this.preRenderedChunks[g][n]=this.preRenderChunk(n,g,n==d-1?b-n*this.chunkSize:this.chunkSize,g==j-1?c-g*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,
c,d,j){
var g=d/this.tilesize/ig.system.scale+1,n=j/this.tilesize/ig.system.scale+1,q=b*this.chunkSize/ig.system.scale%this.tilesize,u=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var e=ig.$new("canvas");
e.width=d;
e.height=j;
d=ig.system.context;
ig.system.context=e.getContext("2d");
for(j=0;
j<g;
j++)for(var l=0;
l<n;
l++)if(j+b<this.width&&l+c<this.height){
var p=this.data[l+c][j+b];

p&&this.tiles.drawTile(j*this.tilesize-q,l*this.tilesize-u,p-1,this.tilesize)
}ig.system.context=d;
return e
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
this.repeat&&(b%=this.width*this.tilesize*ig.system.scale,c%=this.height*this.tilesize*ig.system.scale);
var d=Math.max(Math.floor(b/
this.chunkSize),0),j=Math.max(Math.floor(c/this.chunkSize),0),g=Math.ceil((b+ig.system.realWidth)/this.chunkSize),n=Math.ceil((c+ig.system.realHeight)/this.chunkSize),q=this.preRenderedChunks[0].length,u=this.preRenderedChunks.length;
this.repeat||(g=Math.min(g,q),n=Math.min(n,u));
for(var e=0;
j<n;
j++){
for(var l=0,p=d;
p<g;
p++){
var s=this.preRenderedChunks[j%u][p%q],t=-b+p*this.chunkSize-l,y=-c+j*this.chunkSize-e;
ig.system.context.drawImage(s,t,y);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle=
"#f0f",ig.system.context.strokeRect(t,y,this.chunkSize,this.chunkSize));
this.repeat&&s.width<this.chunkSize&&t+s.width<ig.system.realWidth&&(l=this.chunkSize-s.width,g++)
}this.repeat&&s.height<this.chunkSize&&y+s.height<ig.system.realHeight&&(e=this.chunkSize-s.height,n++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),j=(this.scroll.y/this.tilesize).toInt(),g=this.scroll.x%this.tilesize,n=this.scroll.y%this.tilesize,q=-g-this.tilesize,g=ig.system.width+this.tilesize-
g,u=ig.system.height+this.tilesize-n,e=-1,n=-n-this.tilesize;
n<u;
e++,n+=this.tilesize){
var l=e+j;
if(l>=this.height||0>l){
if(!this.repeat)continue;
l=0<l?l%this.height:(l+1)%this.height+this.height-1
}for(var p=-1,s=q;
s<g;
p++,s+=this.tilesize){
b=p+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=0<b?b%this.width:(b+1)%this.width+this.width-1
}if(b=this.data[l][b])(c=this.anims[b-1])?c.draw(s,n):this.tiles.drawTile(s,n,b-1,this.tilesize)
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

},autoSort:!1,sortBy:null,cellSize:64,_deferredKill:[],_levelToLoad:null,_doSortEntities:!1,entitiesInView:[],staticInstantiate:function(){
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
for(;
0<this.entitiesInView.length;
)this.entitiesInView.pop();
for(var b=0;
b<this.entities.length;
b++){
var c=this.entities[b];
c.inView&&this.entitiesInView.push(c);
c._killed||c.update()
}
},draw:function(){
this.clearColor&&ig.system.clear(this.clearColor);
this._rscreen.x=ig.system.getDrawPos(this.screen.x)/ig.system.scale;
this._rscreen.y=ig.system.getDrawPos(this.screen.y)/
ig.system.scale;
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
b<this.entitiesInView.length;
b++)this.entitiesInView[b].draw()
},checkEntities:function(){
for(var b={

},c=0;
c<this.entities.length;
c++){
var d=this.entities[c];
if(!(d.type==
ig.Entity.TYPE.NONE&&d.checkAgainst==ig.Entity.TYPE.NONE&&d.collides==ig.Entity.COLLIDES.NEVER))for(var j={

},g=Math.floor(d.pos.y/this.cellSize),n=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,q=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,u=Math.floor(d.pos.x/this.cellSize);
u<n;
u++)for(var e=g;
e<q;
e++)if(b[u])if(b[u][e]){
for(var l=b[u][e],p=0;
p<l.length;
p++)d.touches(l[p])&&!j[l[p].id]&&(j[l[p].id]=!0,ig.Entity.checkPair(d,l[p]));
l.push(d)
}else b[u][e]=[d];
else b[u]={

},b[u][e]=[d]
}
}
});
ig.Game.SORT=
{
Z_INDEX:function(b,c){
return b.zIndex-c.zIndex
},POS_X:function(b,c){
return b.pos.x+b.size.x-(c.pos.x+c.size.x)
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
n=g.getContext("2d"),q=c.tiles.width*j,u=c.tiles.height*j,e=q/c.tilesize;
n.drawImage(c.tiles.data,0,0,q,u,0,0,e,u/c.tilesize);
n=ig.$new("canvas");
n.width=c.width*j;
n.height=c.height*j;
var l=n.getContext("2d");
ig.game.clearColor&&(l.fillStyle=ig.game.clearColor,l.fillRect(0,0,q,u));
for(u=q=0;
u<c.width;
u++)for(var p=0;
p<c.height;
p++)(q=c.data[p][u])&&l.drawImage(g,Math.floor((q-1)*j%e),Math.floor((q-1)*j/e)*j,j,j,u*j,p*j,j,j);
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
g.appendChild(n);
g.appendChild(e);
b.container.appendChild(g)
},afterRun:function(){
for(var b=ig.system.scale,c=0;
c<this.maps.length;
c++){
var d=this.maps[c],j=this.mapScreens[c];
if(d&&j){
var g=d.scroll.x/d.tilesize,n=d.scroll.y/d.tilesize;
d.repeat&&(g%=d.width,n%=d.height);
j.style.left=g*b+
"px";
j.style.top=n*b+"px"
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
var n=ig.$new("span");
n.className="ig_debug_legend";
n.appendChild(j);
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
splashDesktop:new ig.Image("media/graphics/splash/desktop/cover.jpg"),splashMobile:new ig.Image("media/graphics/splash/mobile/cover.jpg"),init:function(b,c){
this.parent(b,c);
ig.ua.mobile&&_SETTINGS.Ad.Mobile.Preroll.Enabled&&MobileAdInGamePreroll.Initialize()
},end:function(){
this.parent();
var b=0<=document.URL.indexOf("localhost")?500:3E3;
window.setTimeout("ig.system.setGame(MyGame)",
b)
},setupCustomAnimation:function(){
this.customAnim=new ig.Animation(this.customAnim,0.05,[0,1,2,3,4,5]);
this.customAnim.currentFrame=0;
ig.loadingScreen=this;
ig.loadingScreen.animationTimer=window.setInterval("ig.loadingScreen.animate()",100)
},animate:function(){
this.customAnim.currentFrame<this.customAnim.sequence.length?this.customAnim.currentFrame++:this.customAnim.currentFrame=0;
this.customAnim.gotoFrame(this.customAnim.currentFrame)
},draw:function(){
ig.system.context.fillText("test",-50,-50);

this._drawStatus+=(this.status-this._drawStatus)/5;
ig.system.context.fillStyle="#FFFFFF";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
ig.ua.mobile?this.splashMobile.draw(0,0):this.splashDesktop.draw(0,0);
var b=Math.ceil(100*this._drawStatus)+"%",c;
c=ig.system.width/2-ig.system.context.measureText(b).width/2;
ig.system.context.font="bold 45px GILC____";
ig.system.context.fillText(b,c,380)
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

},n={

},q={

},u=0,e=!1,l=!1,p=!1;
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
p=b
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
l=!0;
e=new ig.Timer;
for(var d in c)this.initEnd(d,c,n);
for(d in n)this.initStart(d,n,b,g),this.initDelta(d,q,b,n)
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
if(e.delta()<this.delay)return;
this.delay=0;
e.reset()
}if(this.paused||this.complete)return!1;
var c=(e.delta()+u)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in q)this.propUpdate(property,b,g,q,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
p&&p.start();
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
ig.merge(c,n);
ig.merge(d,g);
ig.merge(g,c);
ig.merge(n,d);
for(property in n)this.initDelta(property,q,b,n);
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
resources:["media/music/sunlight2537.mp3","media/music/sunlight2537.ogg"],autoplay:"music",spritemap:{
music:{
start:0,end:18.65,loop:!0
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
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var n=window.innerHeight/mobileHeight,q=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*q);
$("#"+g.id).css("top",this.pos.y*n);
$("#"+g.id).css("width",this.size.x*q);
$("#"+g.id).css("height",this.size.y*n)
}else n=w/2-destW/2,q=h/2-destH/2,console.log(n,q),$("#"+g.id).css("left",n+this.pos.x*multiplier),$("#"+g.id).css("top",q+this.pos.y*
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
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var n=window.innerHeight/mobileHeight,q=window.innerWidth/
mobileWidth;
$("#"+g.id).css("left",this.pos.x*q);
$("#"+g.id).css("top",this.pos.y*n);
$("#"+g.id).css("width",this.size.x*q);
$("#"+g.id).css("height",this.size.y*n)
}else n=w/2-destW/2,q=h/2-destH/2,console.log(n,q),$("#"+g.id).css("left",n+this.pos.x*multiplier),$("#"+g.id).css("top",q+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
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
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var n=window.innerHeight/mobileHeight,q=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*q);
$("#"+g.id).css("top",this.pos.y*n);
$("#"+g.id).css("width",this.size.x*q);
$("#"+g.id).css("height",this.size.y*n)
}else n=document.getElementById("game").offsetLeft,
q=document.getElementById("game").offsetTop,$("#"+g.id).css("left",n+this.pos.x*multiplier),$("#"+g.id).css("top",q+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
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

ig.module("game.entities.opening-kitty").requires("impact.entity").defines(function(){
EntityOpeningKitty=ig.Entity.extend({
size:{
x:48,y:48
},kittyAnim:0,kittyImage:new ig.Image("media/graphics/opening/kitty.png"),kittyTitleImage:new ig.Image("media/graphics/opening/kittytitle.png"),init:function(b,c,d){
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
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("width",this.size.x*multiplier);
$("#"+g.id).css("height",this.size.y*multiplier);
$("#"+g.id).css("position","absolute");
var n=w/2-destW/2,q=h/
2-destH/2;
w==mobileWidth?($("#"+g.id).css("left",this.pos.x),$("#"+g.id).css("top",this.pos.y)):($("#"+g.id).css("left",n+this.pos.x*multiplier),$("#"+g.id).css("top",q+this.pos.y*multiplier));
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
ig.module("game.levels.opening").requires("impact.image","game.entities.opening-kitty").defines(function(){
LevelOpening={
entities:[{
type:"EntityOpeningKitty",x:424,y:88
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.base").requires("impact.entity").defines(function(){
EntityBase=ig.Entity.extend({
name:"base",size:{
x:241,y:58
},type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.B,panel27:new ig.Image("media/graphics/floors/panel2-241.png"),zIndex:1,init:function(b,c,d){
this.parent(b,c,d);
this.vel.x=0;
this.vel.y=0
},ready:function(){
this.gameBackground=ig.game.getEntityByName("gameBackground");
ig.game.panelPosX1=this.pos.x;
ig.game.panelPosX2=this.pos.x+this.size.x
},update:function(){
this.parent();

this.pos.y=this.gameBackground.pos.y+320+60
},draw:function(){
this.parent()
},check:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.building").requires("impact.entity").defines(function(){
EntityBuilding=ig.Entity.extend({
name:"house",size:{
x:48,y:48
},zIndex:2,building:new ig.Image("media/graphics/base-building.png"),ground:new ig.Image("media/graphics/ground.png"),init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent()
},ready:function(){
this.gameBackground=ig.game.getEntityByName("gameBackground")
},draw:function(){
ig.system.context.drawImage(this.building.data,this.gameBackground.pos.x+
240-this.building.width/2,this.gameBackground.pos.y+640-this.ground.height-this.building.height,this.building.width,this.building.height)
}
})
});
ig.baked=!0;

ig.module("game.entities.best-text").requires("impact.entity").defines(function(){
EntityBestText=ig.Entity.extend({
size:{
x:48,y:48
},zIndex:6,init:function(b,c,d){
this.parent(b,c,d);
ig.game.sortEntitiesDeferred();
this.supports_local_storage()&&ig.game.storage.isSet("SkyHigh-score")&&(this.bestScoreStored=ig.game.storage.get("SkyHigh-score"))
},supports_local_storage:function(){
try{
return localStorage.setItem("test","test"),localStorage.removeItem("test"),"localStorage"in window&&null!==window.localStorage
}catch(b){
return!1
}
},
draw:function(){
var b=ig.system.context;
b.font="50px GILC____";
b.fillStyle="#FFCD70";
b.textAlign="right";
b.textBaseline="top";
b.fillText(_STRINGS.Button.best+this.bestScoreStored,this.pos.x+240+35,this.pos.y-150+50);
b.fillStyle="#FFFFFF";
b.fillText(this.bestScoreStored,this.pos.x+240+35,this.pos.y-150+50)
}
})
});
ig.baked=!0;

ig.module("game.entities.leaderboard").requires("impact.entity","game.entities.best-text").defines(function(){
EntityLeaderboard=ig.Entity.extend({
size:{
x:55,y:55
},zIndex:10,facebook:new ig.Image("media/graphics/GUI/button-leaderboard.png"),base:new ig.Image("media/graphics/GUI/button-base-small.png"),name:"leaderboard",init:function(b,c,d){
this.parent(b,c,d);
this.gameBackground=ig.game.getEntityByName("gameBackground");
ig.game.sortEntitiesDeferred()
},update:function(){
ig.game.gameOver||(this.gameBackground.leaderboard=
void 0,this.kill());
ig.input.pressed("click")&&this.overlapWithMouseCursor()&&!this.bestText&&(this.bestText=ig.game.spawnEntity(EntityBestText,this.pos.x-200,this.pos.y))
},draw:function(){
this.parent();
var b=ig.system.context;
b.drawImage(this.base.data,this.pos.x-12,this.pos.y-10,this.base.width,this.base.height);
b.drawImage(this.facebook.data,this.pos.x,this.pos.y,this.facebook.width,this.facebook.height)
},overlapWithMouseCursor:function(){
if(ig.ua.mobile)var b=ig.input.mouse.x/widthRatio+ig.game.screen.x,
c=ig.input.mouse.y/heightRatio+ig.game.screen.y;
else b=ig.input.mouse.x/multiplier+ig.game.screen.x,c=ig.input.mouse.y/multiplier+ig.game.screen.y;
return b>this.pos.x+this.size.x||b<this.pos.x||c>this.pos.y+this.size.y||c<this.pos.y?!1:!0
}
})
});
ig.baked=!0;

ig.module("game.entities.button-undo").requires("impact.entity").defines(function(){
EntityButtonUndo=ig.Entity.extend({
name:"buttonundo",zIndex:3E4,buttonUndo:new ig.Image("media/graphics/GUI/button-undo.png"),buttonBase:new ig.Image("media/graphics/GUI/button-base-medium.png"),coin:new ig.Image("media/graphics/GUI/coin-small.png"),timer:new ig.Timer,init:function(b,c,d){
this.parent(b,c,d);
this.slidingPanel=ig.game.getEntityByName("slidingpanel");
this.gameBackground=ig.game.getEntityByName("gameBackground");

this.gameController=ig.game.getEntityByName("gameController");
this.size.x=this.buttonUndo.width;
this.size.y=this.buttonUndo.height
},update:function(){
ig.input.pressed("click")&&this.overlapWithMouseCursor()&&!ig.game.undoDelay&&0!=ig.game.entityArray.length&&(!ig.game.gameOver&&500<=ig.game.coinScore&&1.5<this.timer.delta())&&(this.timer.reset(),ig.game.clickDelay=!0,0!=ig.game.entityArray.length&&("panel"==ig.game.entityArray[ig.game.entityArray.length-1].name?this.slidingPanel.pos.y+=56:"pillar"==
ig.game.entityArray[ig.game.entityArray.length-1].name&&(this.slidingPanel.pos.y+=54)),this.slidingPanel.resetSlidingPanel(),this.gameBackground.isTweening||("panel"==ig.game.entityArray[ig.game.entityArray.length-1].name?this.gameBackground.tweenDown(-56,1):"pillar"==ig.game.entityArray[ig.game.entityArray.length-1].name?this.gameBackground.tweenDown(-54,1):this.gameBackground.tweenDown(-56,1),this.gameBackground.isTweening=!0),ig.game.entityArray[ig.game.entityArray.length-1].kill(),ig.game.entityArray.pop(),
ig.game.number-=1,this.slidingPanel.slideSpeed-=this.gameController.slideSpeedFactor,ig.game.panelPosArray.pop(),ig.game.panelPosX1=ig.game.panelPosArray[ig.game.panelPosArray.length-1][0],ig.game.panelPosX2=ig.game.panelPosArray[ig.game.panelPosArray.length-1][1],ig.game.slidingLength.pop(),this.slidingPanel.slider=ig.game.slidingLength[ig.game.slidingLength.length-1],this.gameController.panelOrPillar+=1,ig.game.coinScore-=500);
ig.game.gameOver&&this.kill();
1<this.timer.delta()&&(ig.game.clickDelay=
!1)
},overlapWithMouseCursor:function(){
if(ig.ua.mobile)var b=ig.input.mouse.x/widthRatio+ig.game.screen.x,c=ig.input.mouse.y/heightRatio+ig.game.screen.y;
else b=ig.input.mouse.x/multiplier+ig.game.screen.x,c=ig.input.mouse.y/multiplier+ig.game.screen.y;
return b>this.pos.x+this.size.x||b<this.pos.x||c>this.pos.y+this.size.y||c<this.pos.y?!1:!0
},draw:function(){
var b=ig.system.context;
b.drawImage(this.buttonBase.data,this.pos.x-10,this.pos.y-10,this.buttonBase.width,this.buttonBase.height);
b.drawImage(this.buttonUndo.data,
this.pos.x,this.pos.y,this.buttonUndo.width,this.buttonUndo.height);
b.drawImage(this.coin.data,this.pos.x+40,this.pos.y+65,this.coin.width,this.coin.height);
b.font="30px GILC____";
b.fillStyle="#FFFFFF";
b.textAlign="right";
b.textBaseline="top";
b.fillText("500",this.pos.x+35,this.pos.y+60)
}
})
});
ig.baked=!0;

ig.module("game.entities.regeneration").requires("impact.entity","game.entities.button-undo").defines(function(){
EntityRegeneration=ig.Entity.extend({
size:{
x:60,y:60
},name:"regeneration",zIndex:10,regeneration:new ig.Image("media/graphics/GUI/button-thingie.png"),base:new ig.Image("media/graphics/GUI/button-base-small.png"),init:function(b,c,d){
this.parent(b,c,d);
this.slidingPanel=ig.game.getEntityByName("slidingpanel");
this.gameBackground=ig.game.getEntityByName("gameBackground");
this.gameController=
ig.game.getEntityByName("gameController");
ig.game.sortEntitiesDeferred()
},update:function(){
ig.game.gameOver||this.kill();
ig.input.pressed("click")&&this.overlapWithMouseCursor()&&(this.regenerationPress=!0,this.gameBackground.isTweening=!1,ig.game.gameOver=!1,ig.game.slidingLength.pop(),this.slidingPanel.slider=31>ig.game.slidingLength[ig.game.slidingLength.length-1]?31:ig.game.slidingLength[ig.game.slidingLength.length-1],this.slidingPanel.pos.y+=55,ig.game.regeneration=!0,this.gameController.panelOrPillar+=
1,this.buttonUndoSpawn=ig.game.spawnEntity(EntityButtonUndo,this.pos.x+15-480+80,this.pos.y+640-108-15-240),ig.game.entityArray[ig.game.entityArray.length-1].kill(),ig.game.entityArray.pop(),this.gameBackground.isTweening||(this.gameBackground.tweenDown(ig.game.gameOverPosY,2),this.gameBackground.isTweening=!0))
},draw:function(){
this.parent();
var b=ig.system.context;
b.drawImage(this.base.data,this.pos.x-10,this.pos.y-9,this.base.width,this.base.height);
b.drawImage(this.regeneration.data,this.pos.x,
this.pos.y,this.regeneration.width,this.regeneration.height)
},overlapWithMouseCursor:function(){
if(ig.ua.mobile)var b=ig.input.mouse.x/widthRatio+ig.game.screen.x,c=ig.input.mouse.y/heightRatio+ig.game.screen.y;
else b=ig.input.mouse.x/multiplier+ig.game.screen.x,c=ig.input.mouse.y/multiplier+ig.game.screen.y;
return b>this.pos.x+this.size.x||b<this.pos.x||c>this.pos.y+this.size.y||c<this.pos.y?!1:!0
}
})
});
ig.baked=!0;

ig.module("game.entities.background").requires("impact.entity","game.entities.base","game.entities.building","game.entities.leaderboard","game.entities.regeneration").defines(function(){
EntityBackground=ig.Entity.extend({
size:{
x:48,y:48
},gamePos:{
x:0,y:0
},name:"gameBackground",zIndex:0,bg1:new ig.Image("media/graphics/bg-day.png"),bg2:new ig.Image("media/graphics/bg-day-to-night-transition.png"),bg3:new ig.Image("media/graphics/bg-night.png"),ground:new ig.Image("media/graphics/ground.png"),tree1:new ig.Image("media/graphics/tree1.png"),
tree2:new ig.Image("media/graphics/tree2.png"),mountains:new ig.Image("media/graphics/mountains.png"),cloud1:new ig.Image("media/graphics/cloud1.png"),cloud2:new ig.Image("media/graphics/cloud2.png"),cloud3:new ig.Image("media/graphics/cloud3.png"),panel27:new ig.Image("media/graphics/floors/panel2-241.png"),building:new ig.Image("media/graphics/base-building.png"),velocityY:1E3,temp:!0,bgDrawBuffer:[],cloudDrawBuffer:[],firstSet:!1,bgDy:0,isTweening:!1,ignoreInView:!0,cloudBaseLine:960,init:function(b,
c,d){
this.parent(b,c,d);
this.bgDrawBuffer.push(this.bg1);
this.bgDrawBuffer.push(this.bg1);
this.bgDrawBuffer.push(this.bg1);
this.bgDrawBuffer.push(this.bg2);
this.bgDrawBuffer.push(this.bg3);
this.bgDrawBuffer.push(this.bg3);
this.bgDrawBuffer.push(this.bg3);
this.bgDrawBuffer.push(this.bg3);
this.bgDrawBuffer.push(this.bg3)
},ready:function(){
this.panel=ig.game.getEntityByName("panel");
ig.game.spawnEntity(EntityBase,this.pos.x+240-this.panel27.width/2,this.pos.y+640-this.ground.height-this.building.height);

ig.game.spawnEntity(EntityBuilding,this.pos.x,this.pos.y)
},tweenDown:function(b,c){
this.tween({
pos:{
y:this.pos.y+b
}
},c,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
if(1600<=this.gamePos.y&&1920>this.gamePos.y)this.bgDrawBuffer.push(this.bg3);
else if(1920<=this.gamePos.y)this.bgDrawBuffer.push(this.bg3);
else if(1600>this.gamePos.y&&ig.game.gameOver){
0>this.pos.y&&(this.pos.y=this.gamePos.y);
for(var b=0;
b<this.bgDrawBuffer.length;
b++)this.bgDrawBuffer[b]=3>b?this.bg1:3==b?this.bg2:
this.bg3;
this.firstSet||(this.pos.y=this.gamePos.y,this.firstSet=!0)
}0.1>this.gamePos.y&&(this.gamePos.y=0,this.pos.y=0);
0>=this.pos.y&&0>=this.gamePos.y&&ig.game.gameOver&&(this.redo||(this.redo=ig.game.spawnEntity(EntityButtonRedo,400,330)),this.leaderboard||(this.leaderboard=ig.game.spawnEntity(EntityLeaderboard,400,150)),this.regeneration||(this.regeneration=ig.game.spawnEntity(EntityRegeneration,400,240)));
this.isTweening=!1
}.bind(this)
}).start()
},update:function(){
this.parent();
0>this.pos.y&&
ig.game.gameOver&&(this.gamePos.y=0,this.pos.y=0);
this.bgDy=this.isTweening?this.pos.y-this.last.y:0;
this.gamePos.y+=this.bgDy;
ig.game.gameOver&&0!=this.gamePos.y&&this.temp&&(ig.game.gameOverPosY=this.gamePos.y,this.temp=!1)
},draw:function(){
this.parent();
for(var b=ig.system.context,c=0;
c<this.bgDrawBuffer.length;
c++){
var d=this.pos.y+-320*(c-1);
if(960>d&&-320<d)b.drawImage(this.bgDrawBuffer[c].data,this.pos.x,d,this.bgDrawBuffer[c].width,this.bgDrawBuffer[c].height);
else if(-320>d)break
}this.drawCloud(0,
-960);
this.drawCloud(0,-1920);
this.drawCloud(0,-2880);
640>this.gamePos.y&&(b.drawImage(this.mountains.data,this.pos.x,this.pos.y+640-this.mountains.height,this.mountains.width,this.mountains.height),b.drawImage(this.ground.data,this.pos.x,this.pos.y+640-this.ground.height,this.ground.width,this.ground.height),b.drawImage(this.tree1.data,this.pos.x,this.pos.y+640-this.ground.height-this.tree1.height,this.tree1.width,this.tree1.height),b.drawImage(this.tree2.data,this.pos.x+6*this.tree2.width,this.pos.y+
640-this.ground.height-this.tree2.height,this.tree2.width,this.tree2.height))
},drawCloud:function(b,c){
var d=ig.system.context;
d.drawImage(this.cloud1.data,this.pos.x+b,this.pos.y+80+c,this.cloud1.width,this.cloud1.height);
d.drawImage(this.cloud2.data,this.pos.x+480-this.cloud2.width+120+b,this.pos.y+80+c,this.cloud2.width,this.cloud2.height);
d.drawImage(this.cloud3.data,this.pos.x+480-this.cloud3.width-120+b,this.pos.y+240+c,this.cloud3.width,this.cloud3.height)
}
})
});
ig.baked=!0;

ig.module("game.entities.button-redo").requires("impact.entity").defines(function(){
EntityButtonRedo=ig.Entity.extend({
size:{
x:60,y:60
},name:"redo button",zIndex:8,redo:new ig.Image("media/graphics/GUI/button-redo.png"),base:new ig.Image("media/graphics/GUI/button-base-small.png"),init:function(b,c,d){
this.parent(b,c,d);
this.gameController=ig.game.getEntityByName("gameController");
this.gameBackground=ig.game.getEntityByName("gameBackground");
ig.game.sortEntitiesDeferred()
},update:function(){
ig.input.pressed("click")&&
this.overlapWithMouseCursor()&&(ig.game.gameOver=!1,ig.game.entityArray=[],ig.game.slidingLength=[241],panelPosArray=[{
x1:0,x2:241
}],ig.game.number=0,ig.game.insuranceNumber=3,ig.game.insurance=!1,ig.game.gameOverPosY=0,ig.game.coinScore=0,ig.game.director.reloadLevel());
ig.game.gameOver||(this.gameBackground.redo=void 0,this.kill())
},draw:function(){
this.parent();
var b=ig.system.context;
b.drawImage(this.base.data,this.pos.x-10,this.pos.y-9,this.base.width,this.base.height);
b.drawImage(this.redo.data,
this.pos.x,this.pos.y,this.redo.width,this.redo.height)
},overlapWithMouseCursor:function(){
if(ig.ua.mobile)var b=ig.input.mouse.x/widthRatio+ig.game.screen.x,c=ig.input.mouse.y/heightRatio+ig.game.screen.y;
else b=ig.input.mouse.x/multiplier+ig.game.screen.x,c=ig.input.mouse.y/multiplier+ig.game.screen.y;
return b>this.pos.x+this.size.x||b<this.pos.x||c>this.pos.y+this.size.y||c<this.pos.y?!1:!0
}
})
});
ig.baked=!0;

ig.module("game.entities.coin-counter").requires("impact.entity").defines(function(){
EntityCoinCounter=ig.Entity.extend({
size:{
x:48,y:48
},name:"coincounter",zIndex:6,coin:new ig.Image("media/graphics/GUI/coin-large.png"),base:new ig.Image("media/graphics/GUI/coin-counter-base.png"),init:function(b,c,d){
this.parent(b,c,d)
},draw:function(){
var b=ig.system.context;
b.drawImage(this.base.data,this.pos.x+480-this.base.width,this.pos.y,this.base.width,this.base.height);
b.drawImage(this.coin.data,this.pos.x+
480-this.coin.width,this.pos.y+5,this.coin.width,this.coin.height);
b.font="40px GILC____";
b.fillStyle="#FFCD70";
b.textAlign="right";
b.textBaseline="top";
b.fillText(ig.game.coinScore,this.pos.x+480-this.coin.width-3,this.pos.y+1)
}
})
});
ig.baked=!0;

ig.module("game.entities.button-pause").requires("impact.entity").defines(function(){
EntityButtonPause=ig.Entity.extend({
size:{
x:53,y:51
},ignorePause:!0,zIndex:7,name:"pause",pauseButton:new ig.Image("media/graphics/GUI/button-pause.png"),init:function(b,c,d){
this.parent(b,c,d);
ig.game.sortEntitiesDeferred()
},update:function(){
ig.input.pressed("click")&&this.overlapWithMouseCursor()&&(ig.game.paused?ig.game.resumeGame():ig.game.pauseGame())
},overlapWithMouseCursor:function(){
if(ig.ua.mobile)var b=
ig.input.mouse.x/widthRatio+ig.game.screen.x,c=ig.input.mouse.y/heightRatio+ig.game.screen.y;
else b=ig.input.mouse.x/multiplier+ig.game.screen.x,c=ig.input.mouse.y/multiplier+ig.game.screen.y;
return b>this.pos.x+this.size.x||b<this.pos.x||c>this.pos.y+this.size.y||c<this.pos.y?!1:!0
},draw:function(){
var b=ig.system.context;
ig.game.paused&&(b.fillStyle="rgba(0,0,0,0.5)",b.fillRect(0,0,480,640));
b.drawImage(this.pauseButton.data,this.pos.x+3,this.pos.y+3,this.pauseButton.width,this.pauseButton.height)
}
})
});

ig.baked=!0;
ig.module("game.entities.high-score-cloud").requires("impact.entity").defines(function(){
EntityHighScoreCloud=ig.Entity.extend({
size:{
x:48,y:48
},zIndex:-3,cloud:new ig.Image("media/graphics/cloud-highscore.png"),init:function(b,c,d){
this.parent(b,c,d);
this.vel.y=100
},update:function(){
this.parent();
640<this.pos.y-this.cloud.height&&this.kill()
},draw:function(){
ig.system.context.drawImage(this.cloud.data,this.pos.x+240-this.cloud.width/2,this.pos.y-this.cloud.height,this.cloud.width,this.cloud.height)
}
})
});

ig.baked=!0;

ig.module("game.entities.text").requires("impact.entity").defines(function(){
EntityText=ig.Entity.extend({
size:{
x:48,y:48
},zIndex:5,name:"text",init:function(b,c,d){
this.parent(b,c,d);
this.scribble=d.scribble;
this.timer=new ig.Timer;
ig.game.babelicious=!0
},update:function(){
3<this.timer.delta()&&(ig.game.babelicious=!1,this.kill())
},draw:function(){
var b=ig.system.context;
b.font="60px GILC____";
b.fillStyle="#FFFFFF";
b.textAlign="right";
b.textBaseline="bottom";
b.fillText(this.scribble,this.pos.x+240+
b.measureText(this.scribble).width/2,this.pos.y+200)
}
})
});
ig.baked=!0;

ig.module("game.entities.popup-insurance").requires("impact.entity").defines(function(){
EntityPopupInsurance=ig.Entity.extend({
name:"popupInsurance",size:{
x:48,y:48
},zIndex:5,popup:new ig.Image("media/graphics/GUI/misc-popup-header.png"),init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent();
0==ig.game.insuranceNumber&&(ig.game.insurance=!1,ig.game.insuranceNumber=3,this.kill());
ig.game.gameOver&&this.kill()
},draw:function(){
var b=ig.system.context;
b.drawImage(this.popup.data,this.pos.x,
this.pos.y,this.popup.width,this.popup.height);
b.font="30px GILC____";
b.fillStyle="#FFFFFF";
b.textAlign="right";
b.textBaseline="top";
b.fillText(_STRINGS.Button.insurance2+" x"+ig.game.insuranceNumber,this.pos.x+240-30,this.pos.y+5)
}
})
});
ig.baked=!0;

ig.module("game.entities.button-insurance").requires("impact.entity","game.entities.popup-insurance").defines(function(){
EntityButtonInsurance=ig.Entity.extend({
name:"buttonInsurance",size:{
x:77,y:78
},zIndex:3,buttonInsurance:new ig.Image("media/graphics/GUI/button-insurance.png"),buttonBase:new ig.Image("media/graphics/GUI/button-base-large.png"),coin:new ig.Image("media/graphics/GUI/coin-small.png"),init:function(b,c,d){
this.parent(b,c,d);
this.gameController=ig.game.getEntityByName("gameController")
},
update:function(){
500>ig.game.coinScore&&(this.gameController.insuranceSpawn=!1,this.kill());
ig.game.gameOver&&this.kill();
ig.game.babelicious&&(this.gameController.insuranceSpawn=!1,this.kill());
ig.input.pressed("click")&&this.overlapWithMouseCursor()&&!ig.game.insurance&&(ig.game.insurance=!0,ig.game.coinScore-=500,this.popupInsurance=ig.game.spawnEntity(EntityPopupInsurance,this.pos.x-240+348-152.5-140,this.pos.y-105+640-48))
},overlapWithMouseCursor:function(){
if(ig.ua.mobile)var b=ig.input.mouse.x/
widthRatio+ig.game.screen.x,c=ig.input.mouse.y/heightRatio+ig.game.screen.y;
else b=ig.input.mouse.x/multiplier+ig.game.screen.x,c=ig.input.mouse.y/multiplier+ig.game.screen.y;
return b>this.pos.x+this.size.x||b<this.pos.x||c>this.pos.y+this.size.y||c<this.pos.y?!1:!0
},draw:function(){
var b=ig.system.context;
b.drawImage(this.buttonBase.data,this.pos.x-8,this.pos.y-10,this.buttonBase.width,this.buttonBase.height);
b.drawImage(this.buttonInsurance.data,this.pos.x,this.pos.y,this.buttonInsurance.width,
this.buttonInsurance.height);
b.drawImage(this.coin.data,this.pos.x+52,this.pos.y+85,this.coin.width,this.coin.height);
b.font="30px GILC____";
b.fillStyle="#FFFFFF";
b.textAlign="right";
b.textBaseline="top";
b.fillText("500",this.pos.x+48,this.pos.y+80);
b.font="30px GILC____";
b.fillStyle="#FFFFFF";
b.textAlign="right";
b.textBaseline="top";
b.fillText(_STRINGS.Button.insurance,this.pos.x+87,this.pos.y-40)
}
})
});
ig.baked=!0;

ig.module("game.entities.popup").requires("impact.entity").defines(function(){
EntityPopup=ig.Entity.extend({
size:{
x:48,y:48
},zIndex:5,scribble:"",popup:new ig.Image("media/graphics/GUI/misc-popup-header.png"),timer:new ig.Timer,name:"popup",init:function(b,c,d){
this.scribble=_STRINGS.Game.coindoubling;
this.parent(b,c,d);
this.timer.reset()
},update:function(){
this.parent();
10<this.timer.delta()&&(ig.game.doubleScore=!1,this.kill());
ig.game.gameOver&&this.kill()
},draw:function(){
var b=ig.system.context;

b.drawImage(this.popup.data,this.pos.x,this.pos.y,this.popup.width,this.popup.height);
b.font="30px GILC____";
b.fillStyle="#FFFFFF";
b.textAlign="right";
b.textBaseline="top";
b.fillText(_STRINGS.Game.coindoubling,this.pos.x+240-15,this.pos.y+5)
}
})
});
ig.baked=!0;

ig.module("game.entities.button-coin-doubler").requires("impact.entity","game.entities.popup").defines(function(){
EntityButtonCoinDoubler=ig.Entity.extend({
name:"buttonCoinDoubler",size:{
x:78,y:78
},zIndex:3,buttonCoinDoubler:new ig.Image("media/graphics/GUI/button-coin-doubler.png"),buttonBase:new ig.Image("media/graphics/GUI/button-base-large.png"),coin:new ig.Image("media/graphics/GUI/coin-small.png"),init:function(b,c,d){
this.parent(b,c,d);
this.gameController=ig.game.getEntityByName("gameController")
},
update:function(){
1E3>ig.game.coinScore&&(this.gameController.doublerSpawn=!1,this.kill());
ig.game.gameOver&&this.kill();
ig.game.babelicious&&(this.gameController.doublerSpawn=!1,this.kill());
ig.input.pressed("click")&&this.overlapWithMouseCursor()&&!ig.game.doubleScore&&(ig.game.doubleScore=!0,ig.game.coinScore-=1E3,this.popup=ig.game.spawnEntity(EntityPopup,this.pos.x-240+348-152.5,this.pos.y-105+640-48))
},overlapWithMouseCursor:function(){
if(ig.ua.mobile)var b=ig.input.mouse.x/widthRatio+ig.game.screen.x,
c=ig.input.mouse.y/heightRatio+ig.game.screen.y;
else b=ig.input.mouse.x/multiplier+ig.game.screen.x,c=ig.input.mouse.y/multiplier+ig.game.screen.y;
return b>this.pos.x+this.size.x||b<this.pos.x||c>this.pos.y+this.size.y||c<this.pos.y?!1:!0
},draw:function(){
var b=ig.system.context;
b.drawImage(this.buttonBase.data,this.pos.x-8,this.pos.y-10,this.buttonBase.width,this.buttonBase.height);
b.drawImage(this.buttonCoinDoubler.data,this.pos.x,this.pos.y,this.buttonCoinDoubler.width,this.buttonCoinDoubler.height);

b.drawImage(this.coin.data,this.pos.x+52,this.pos.y+85,this.coin.width,this.coin.height);
b.font="30px GILC____";
b.fillStyle="#FFFFFF";
b.textAlign="right";
b.textBaseline="top";
b.fillText("1000",this.pos.x+48,this.pos.y+80);
b.font="30px GILC____";
b.fillStyle="#FFFFFF";
b.textAlign="right";
b.textBaseline="top";
b.fillText(_STRINGS.Button.coinx2,this.pos.x+80,this.pos.y-40)
}
})
});
ig.baked=!0;

ig.module("game.entities.number").requires("impact.entity").defines(function(){
EntityNumber=ig.Entity.extend({
size:{
x:48,y:48
},zIndex:5,init:function(b,c,d){
this.parent(b,c,d)
},draw:function(){
var b=ig.system.context;
b.font="50px GILC____";
b.fillStyle="#FFFFFF";
b.textAlign="right";
b.textBaseline="top";
b.fillText(ig.game.number,this.pos.x,this.pos.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.button-sound").requires("impact.entity").defines(function(){
EntityButtonSound=ig.Entity.extend({
name:"buttonSound",size:{
x:40,y:40
},soundOn:new ig.Image("media/graphics/GUI/sound-on.png"),soundOff:new ig.Image("media/graphics/GUI/sound-off.png"),init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent();
ig.input.pressed("click")&&this.overlapWithMouseCursor()&&(!0==ig.game.on?(this.supports_local_storage()&&ig.game.storage.set("sound",!1),ig.game.on=!1,ig.soundHandler.setForceMuted(!0),
ig.soundHandler.mute()):!1==ig.game.on&&(this.supports_local_storage()&&ig.game.storage.set("sound",!0),ig.game.on=!0,ig.soundHandler.setForceMuted(!1),ig.soundHandler.unmute()))
},supports_local_storage:function(){
try{
return localStorage.setItem("test","test"),localStorage.removeItem("test"),"localStorage"in window&&null!==window.localStorage
}catch(b){
return!1
}
},overlapWithMouseCursor:function(){
if(ig.ua.mobile)var b=ig.input.mouse.x/widthRatio+ig.game.screen.x,c=ig.input.mouse.y/heightRatio+ig.game.screen.y;

else b=ig.input.mouse.x/multiplier+ig.game.screen.x,c=ig.input.mouse.y/multiplier+ig.game.screen.y;
return b>this.pos.x+this.size.x||b<this.pos.x||c>this.pos.y+this.size.y||c<this.pos.y?!1:!0
},draw:function(){
var b=ig.system.context;
!0==ig.game.on?b.drawImage(this.soundOn.data,this.pos.x,this.pos.y,this.soundOn.width,this.soundOn.height):!1==ig.game.on&&b.drawImage(this.soundOff.data,this.pos.x,this.pos.y,this.soundOff.width,this.soundOff.height)
}
})
});
ig.baked=!0;

ig.module("game.entities.tutorial").requires("impact.entity").defines(function(){
EntityTutorial=ig.Entity.extend({
name:"tutorial",size:{
x:48,y:48
},zIndex:5,popup:new ig.Image("media/graphics/GUI/misc-popup-header.png"),secondSentence:!1,init:function(b,c,d){
this.parent(b,c,d);
this.waitTimer=new ig.Timer;
this.waitTimer.reset()
},update:function(){
this.parent();
this.waitTimer&&0.1<this.waitTimer.delta()&&(ig.game.gameOver&&this.kill(),this.secondSentence&&ig.input.pressed("click")&&this.kill(),ig.input.pressed("click")&&
(this.secondSentence=!0))
},draw:function(){
var b=ig.system.context;
b.drawImage(this.popup.data,this.pos.x,this.pos.y,this.popup.width,this.popup.height);
b.font="30px GILC____";
b.fillStyle="#FFFFFF";
b.textAlign="right";
b.textBaseline="top";
this.secondSentence?b.fillText(_STRINGS.Game.tap2,this.pos.x+240+32,this.pos.y):b.fillText(_STRINGS.Game.tap,this.pos.x+240-60,this.pos.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.game-controller").requires("impact.entity","game.entities.button-redo","game.entities.button-undo","game.entities.coin-counter","game.entities.button-pause","game.entities.high-score-cloud","game.entities.text","game.entities.button-insurance","game.entities.button-coin-doubler","game.entities.number","game.entities.button-sound","game.entities.tutorial").defines(function(){
EntityGameController=ig.Entity.extend({
size:{
x:48,y:48
},name:"gameController",gameBackground:null,maxVel:{
x:100,
y:1E3
},waitTimer:null,canClick:!1,panelOrPillar:2,temp:!0,insuranceSpawn:!1,doublerSpawn:!1,slideSpeedFactor:5,cheat:!1,clicks:0,clickTimer:new ig.Timer,init:function(b,c,d){
this.parent(b,c,d);
this.waitTimer=new ig.Timer;
this.waitTimer.reset();
this.planeTimer=new ig.Timer;
this.planeTimer.reset()
},ready:function(){
this.gameBackground=ig.game.getEntityByName("gameBackground");
this.panel=ig.game.getEntityByName("panel");
this.slidingPanel=ig.game.getEntityByName("slidingpanel");
this.buttonUndoSpawn=ig.game.spawnEntity(EntityButtonUndo,
this.pos.x+15-200,this.pos.y+640-108-15);
this.buttonUndo=ig.game.getEntityByName("buttonundo");
this.buttonSound=ig.game.getEntityByName("buttonSound");
this.coinCounter=ig.game.spawnEntity(EntityCoinCounter,this.pos.x,this.pos.y);
this.buttonPause=ig.game.spawnEntity(EntityButtonPause,this.pos.x,this.pos.y);
this.buttonSound=ig.game.spawnEntity(EntityButtonSound,this.pos.x+8,this.pos.y+51+10);
this.number=ig.game.spawnEntity(EntityNumber,this.pos.x+240,this.pos.y);
this.tutorial=ig.game.spawnEntity(EntityTutorial,
this.pos.x+240-152.5,this.pos.y+640-48);
this.canClick=!0;
this.supports_local_storage()&&ig.game.storage.isSet("SkyHigh-score")&&(ig.game.highestScore=ig.game.storage.get("SkyHigh-score"))
},supports_local_storage:function(){
try{
return localStorage.setItem("test","test"),localStorage.removeItem("test"),"localStorage"in window&&null!==window.localStorage
}catch(b){
return!1
}
},update:function(){
this.parent();
ig.game.getEntitiesByType("EntityPillar");
if(this.waitTimer&&0.1<this.waitTimer.delta()){
if("undefined"!==
ig.game.highestScore&&ig.game.number>ig.game.highestScore)for(;
this.temp;
)this.highScoreCloud=ig.game.spawnEntity(EntityHighScoreCloud,this.pos.x,this.pos.y),this.text=ig.game.spawnEntity(EntityText,this.pos.x,this.pos.y+100,{
scribble:_STRINGS.Game.excellent
}),this.temp=!1;
if(ig.game.gameOver)!this.gameBackground.isTweening&&0==!this.gameBackground.gamePos.y&&(this.gameBackground.tweenDown(-1*this.gameBackground.gamePos.y,2),this.gameBackground.isTweening=!0);
else{
if(this.cheat)this.clickTimer&&3<
this.clickTimer.delta()&&this.clickTimer.reset(),114<=this.slidingPanel.pos.x&&120>=this.slidingPanel.pos.x&&this.activateOnClick(),this.clickOverride();
else if(this.checkClicks()&&!this.buttonUndo.overlapWithMouseCursor()&&!this.buttonSound.overlapWithMouseCursor()&&(ig.game.paused||!this.buttonPause.overlapWithMouseCursor()))this.buttonCoinDoubler=ig.game.getEntityByName("buttonCoinDoubler"),this.buttonInsurance=ig.game.getEntityByName("buttonInsurance"),this.buttonCoinDoubler?this.buttonInsurance?
!this.buttonCoinDoubler.overlapWithMouseCursor()&&!this.buttonInsurance.overlapWithMouseCursor()&&(this.activateOnClick(),this.timer=new ig.Timer,this.timer.reset(),ig.game.undoDelay=!0):this.buttonCoinDoubler.overlapWithMouseCursor()||(this.activateOnClick(),this.timer=new ig.Timer,this.timer.reset(),ig.game.undoDelay=!0):this.buttonInsurance?this.buttonInsurance.overlapWithMouseCursor()||(this.activateOnClick(),this.timer=new ig.Timer,this.timer.reset(),ig.game.undoDelay=!0):(this.regeneration=
ig.game.getEntityByName("regeneration"))?this.regeneration.regenerationPress||(this.activateOnClick(),this.timer=new ig.Timer,this.timer.reset(),ig.game.undoDelay=!0):(this.activateOnClick(),this.timer=new ig.Timer,this.timer.reset(),ig.game.undoDelay=!0);
3==this.clicks&&(this.buttonUndo.pos.x=this.pos.x+15)
}
}this.timer&&1<this.timer.delta()&&(ig.game.undoDelay=!1);
500<ig.game.coinScore&&!this.insuranceSpawn&&(this.buttonInsurance=ig.game.spawnEntity(EntityButtonInsurance,this.pos.x+240+30,this.pos.y+
105),this.insuranceSpawn=!0);
1E3<ig.game.coinScore&&!this.doublerSpawn&&(this.buttonDoubler=ig.game.spawnEntity(EntityButtonCoinDoubler,this.pos.x+240-78-30,this.pos.y+105),this.doublerSpawn=!0)
},clickOverride:function(){
if(this.checkClicks()&&!this.buttonUndo.overlapWithMouseCursor()&&!this.buttonSound.overlapWithMouseCursor()&&(ig.game.paused||!this.buttonPause.overlapWithMouseCursor()))this.buttonCoinDoubler=ig.game.getEntityByName("buttonCoinDoubler"),this.buttonInsurance=ig.game.getEntityByName("buttonInsurance"),
this.buttonCoinDoubler?this.buttonInsurance?!this.buttonCoinDoubler.overlapWithMouseCursor()&&!this.buttonInsurance.overlapWithMouseCursor()&&(this.activateOnClick(),this.timer=new ig.Timer,this.timer.reset(),ig.game.undoDelay=!0):this.buttonCoinDoubler.overlapWithMouseCursor()||(this.activateOnCLick(),this.timer=new ig.Timer,this.timer.reset(),ig.game.undoDelay=!0):this.buttonInsurance?this.buttonInsurance.overlapWithMouseCursor()||(this.activateOnClick(),this.timer=new ig.Timer,this.timer.reset(),
ig.game.undoDelay=!0):(this.regeneration=ig.game.getEntityByName("regeneration"))?this.regeneration.regenerationPress||(this.activateOnClick(),this.timer=new ig.Timer,this.timer.reset(),ig.game.undoDelay=!0):(this.activateOnClick(),this.timer=new ig.Timer,this.timer.reset(),ig.game.undoDelay=!0)
},activateOnClick:function(){
ig.game.clickDelay||(500>this.slidingPanel.slideSpeed&&(this.slidingPanel.slideSpeed+=this.slideSpeedFactor),0==this.panelOrPillar%2?this.slidingPanel.putPanel():this.slidingPanel.putPillar(),
this.panelOrPillar+=1,this.slidingPanel.resetSlidingPanel(),this.gameBackground.isTweening||("panel"==ig.game.entityArray[ig.game.entityArray.length-1].name?this.gameBackground.tweenDown(54,0.5):this.gameBackground.tweenDown(56,0.5),this.gameBackground.isTweening=!0),ig.game.insurance&&(ig.game.insuranceNumber-=1),this.clicks+=1)
},checkWinCondition:function(){

},check:function(){

},checkClicks:function(){
if(ig.input.pressed("click")&&this.canClick)return!0
},draw:function(){
this.parent()
}
})
});

ig.baked=!0;

ig.module("game.entities.pillar").requires("impact.entity").defines(function(){
EntityPillar=ig.Entity.extend({
size:{
x:48,y:48
},zIndex:1,gameBackground:null,isTweening:!1,tween1:null,posToTween:10,name:"pillar",column:0,toTheLeft:!1,numOfPillarInBetween:0,spaceWidth:5,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.B,gameController:null,currentPosition:{
x:0,y:0
},panel1col:new ig.Image("media/graphics/floors/column1.png"),panel2col:new ig.Image("media/graphics/floors/column2.png"),panel3col:new ig.Image("media/graphics/floors/column3.png"),panel4col:new ig.Image("media/graphics/floors/column4.png"),
statue1:new ig.Image("media/graphics/misc elements on floors/statue.png"),statue2:new ig.Image("media/graphics/misc elements on floors/statue2.png"),bush1:new ig.Image("media/graphics/misc elements on floors/bush1.png"),bush2:new ig.Image("media/graphics/misc elements on floors/bush2.png"),tree1:new ig.Image("media/graphics/misc elements on floors/tree1.png"),tree2:new ig.Image("media/graphics/misc elements on floors/tree2.png"),init:function(b,c,d){
this.parent(b,c,d);
this.stackingSound=!1;
ig.game.sortEntitiesDeferred();

ig.game.entityArray.push(this);
d.velocityY&&(this.velocityY=d.velocityY,this.vel.y=this.velocityY);
this.gameController=ig.game.getEntityByName("gameController");
this.gameBackground=ig.game.getEntityByName("gameBackground");
this.panel=ig.game.getEntityByName("panel");
ig.game.insurance?(this.column=Math.floor(4*Math.random()+1),this.pillarLength=ig.game.slidingLength[ig.game.slidingLength.length-1],ig.game.number+=1):this.pillarLength=this.pillarToUse(this.pillarLengthFn());
!ig.game.gameOver&&!ig.game.insurance?
(this.toTheLeft?(b=ig.game.panelPosX1-ig.game.sliderPosX1,c=ig.game.sliderPosX1):(b=ig.game.sliderPosX2-ig.game.panelPosX2,c=ig.game.panelPosX2),this.chopRect=ig.game.spawnEntity(EntityChopRect,c,this.pos.y,{
spawnLength:b,toTheLeft:this.toTheLeft,panel:!1
})):ig.game.gameOver&&(c=ig.game.sliderPosX1,this.chopRect=ig.game.spawnEntity(EntityChopRect,c,this.pos.y,{
spawnLength:21,toTheLeft:this.toTheLeft,panel:!1
}));
this.size.x=this.pillarLength;
this.size.y=56;
switch(this.column){
case 1:this.numOfPillarInBetween=
Math.floor((this.size.x-2*this.panel1col.width-this.spaceWidth)/(this.spaceWidth+this.panel1col.width));
this.spaceWidth=(this.size.x-2*this.panel1col.width-this.numOfPillarInBetween*this.panel1col.width)/(this.numOfPillarInBetween+1);
ig.game.brazierPos1=this.pos.x+this.panel1col.width+this.spaceWidth/2;
ig.game.brazierPos2=this.pos.x+this.size.x-this.panel1col.width-this.spaceWidth/2;
break;
case 2:this.numOfPillarInBetween=Math.floor((this.size.x-2*this.panel2col.width-this.spaceWidth)/(this.spaceWidth+
this.panel2col.width));
this.spaceWidth=(this.size.x-2*this.panel2col.width-this.numOfPillarInBetween*this.panel2col.width)/(this.numOfPillarInBetween+1);
ig.game.brazierPos1=this.pos.x+this.panel2col.width+this.spaceWidth/2;
ig.game.brazierPos2=this.pos.x+this.size.x-this.panel2col.width-this.spaceWidth/2;
break;
case 3:this.numOfPillarInBetween=Math.floor((this.size.x-2*this.panel3col.width-this.spaceWidth)/(this.spaceWidth+this.panel3col.width));
this.spaceWidth=(this.size.x-2*this.panel3col.width-this.numOfPillarInBetween*
this.panel3col.width)/(this.numOfPillarInBetween+1);
ig.game.brazierPos1=this.pos.x+this.panel3col.width+this.spaceWidth/2;
ig.game.brazierPos2=this.pos.x+this.size.x-this.panel3col.width-this.spaceWidth/2;
break;
case 4:this.numOfPillarInBetween=Math.floor((this.size.x-2*this.panel4col.width-this.spaceWidth)/(this.spaceWidth+this.panel4col.width)),this.spaceWidth=(this.size.x-2*this.panel4col.width-this.numOfPillarInBetween*this.panel4col.width)/(this.numOfPillarInBetween+1),ig.game.brazierPos1=this.pos.x+
this.panel4col.width+this.spaceWidth/2,ig.game.brazierPos2=this.pos.x+this.size.x-this.panel4col.width-this.spaceWidth/2
}1==ig.game.insuranceNumber&&(ig.game.panelPosX1=this.pos.x,ig.game.panelPosX2=ig.game.sliderPosX2);
!ig.game.insurance&&!ig.game.gameOver&&(this.toTheLeft?(this.pos.x=ig.game.sliderPosX2-this.size.x,ig.game.panelPosX1=this.pos.x,ig.game.panelPosX2=ig.game.sliderPosX2):(ig.game.panelPosX1=this.pos.x,ig.game.panelPosX2=this.pos.x+this.size.x),ig.game.panelPosArray.push([ig.game.panelPosX1,
ig.game.panelPosX2]));
this.statueDice=2*Math.random()+1;
this.greenDice1=this.getRandomInt(0,this.size.x-31);
this.greenDice2=this.getRandomInt(0,this.size.x-31);
20==ig.game.number&&(this.sparkle=ig.game.spawnEntity(EntitySparkle,this.pos.x+(x2-x1)/2-101,this.pos.y),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.sparkle),this.perfectText=ig.game.spawnEntity(EntityPerfectText,this.pos.x+(x2-x1)/2,this.pos.y+58,{
scribble:_STRINGS.Game.towergod
}))
},getRandomInt:function(b,c){
return Math.floor(Math.random()*
(c-b+1))+b
},pillarLengthFn:function(){
x1=ig.game.sliderPosX1;
x2=ig.game.sliderPosX2;
x3=ig.game.panelPosX1;
x4=ig.game.panelPosX2;
if(1>Math.pow(x1-x3,2)&&1>Math.pow(x2-x4,2)){
if(11<=x2-x1)return 19!=ig.game.number&&(this.sparkle=ig.game.spawnEntity(EntitySparkle,this.pos.x+(x2-x1)/2-101,this.pos.y),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.sparkle),this.perfectText=ig.game.spawnEntity(EntityPerfectText,this.pos.x+(x2-x1)/2,this.pos.y+58,{
scribble:_STRINGS.Game.perfect
})),x2-x1
}else{
if(0<x1-
x3&&0<x1-x4&&0<x2-x3&&0<x2-x4||0>x1-x3&&0>x1-x4&&0>x2-x3&&0>x2-x4)return 0;
if(0>x1-x4&&0<x1-x3)return 11<=x4-x1&&(5>=Math.abs(x2-x4)?19!=ig.game.number&&(this.sparkle=ig.game.spawnEntity(EntitySparkle,this.pos.x+(x4-x1)/2-101,this.pos.y),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.sparkle),this.perfectText=ig.game.spawnEntity(EntityPerfectText,this.pos.x+(x4-x1)/2,this.pos.y+58,{
scribble:_STRINGS.Game.perfect
})):10>=Math.abs(x2-x4)&&19!=ig.game.number&&(this.sparkle=ig.game.spawnEntity(EntitySparkle,
this.pos.x+(x4-x1)/2-101,this.pos.y),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.sparkle),this.perfectText=ig.game.spawnEntity(EntityPerfectText,this.pos.x+(x4-x1)/2,this.pos.y+58,{
scribble:_STRINGS.Game.good
}))),x4-x1;
if(0<x2-x3&&0>x1-x3)return 11<=x2-x3&&(5>=Math.abs(x3-x1)?19!=ig.game.number&&(this.sparkle=ig.game.spawnEntity(EntitySparkle,this.pos.x+(x2-x3)/2-101,this.pos.y),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.sparkle),this.perfectText=ig.game.spawnEntity(EntityPerfectText,
this.pos.x+(x2-x3)/2,this.pos.y+58,{
scribble:_STRINGS.Game.perfect
})):10>=Math.abs(x3-x1)&&19!=ig.game.number&&(this.sparkle=ig.game.spawnEntity(EntitySparkle,this.pos.x+(x2-x3)/2-101,this.pos.y),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.sparkle),this.perfectText=ig.game.spawnEntity(EntityPerfectText,this.pos.x+(x2-x3)/2,this.pos.y+58,{
scribble:_STRINGS.Game.good
}))),this.toTheLeft=!0,x2-x3
}
},pillarToUse:function(b){
this.column=Math.floor(4*Math.random()+1);
11>b?(ig.game.gameOver=!0,this.supports_local_storage()&&
(ig.game.storage.isSet("SkyHigh-score")?ig.game.number>ig.game.storage.get("SkyHigh-score")&&ig.game.storage.set("SkyHigh-score",ig.game.number):ig.game.storage.set("SkyHigh-score",ig.game.number)),this.kill()):11<=b&&31>b?(ig.game.coinScore+=20,ig.game.number+=1,ig.game.doubleScore&&(ig.game.coinScore+=20)):31<=b&&71>b?(ig.game.coinScore+=40,ig.game.number+=1,ig.game.doubleScore&&(ig.game.coinScore+=40)):71<=b&&111>b?(ig.game.coinScore+=60,ig.game.number+=1,ig.game.doubleScore&&(ig.game.coinScore+=
60)):111<=b&&151>b?(ig.game.coinScore+=80,ig.game.number+=1,ig.game.doubleScore&&(ig.game.coinScore+=80)):151<=b&&191>b?(ig.game.coinScore+=100,ig.game.number+=1,ig.game.doubleScore&&(ig.game.coinScore+=100)):191<=b&&231>b?(ig.game.coinScore+=120,ig.game.number+=1,ig.game.doubleScore&&(ig.game.coinScore+=120)):231<=b&&(ig.game.coinScore+=140,ig.game.number+=1,ig.game.doubleScore&&(ig.game.coinScore+=140));
return b
},supports_local_storage:function(){
try{
return localStorage.setItem("test","test"),localStorage.removeItem("test"),
"localStorage"in window&&null!==window.localStorage
}catch(b){
return!1
}
},update:function(){
this.parent();
this.gameBackground&&(this.pos.y+=this.gameBackground.bgDy);
this.vel.y=0
},draw:function(){
var b=ig.system.context;
if(39>=this.pillarLength)switch(this.column){
case 1:b.drawImage(this.panel1col.data,this.pos.x,this.pos.y,this.panel1col.width,this.panel1col.height);
break;
case 2:b.drawImage(this.panel1col.data,this.pos.x,this.pos.y,this.panel1col.width,this.panel1col.height);
break;
case 3:b.drawImage(this.panel3col.data,
this.pos.x,this.pos.y,this.panel3col.width,this.panel3col.height);
break;
case 4:b.drawImage(this.panel4col.data,this.pos.x,this.pos.y,this.panel4col.width,this.panel4col.height)
}else switch(this.column){
case 1:b.drawImage(this.panel1col.data,this.pos.x,this.pos.y,this.panel1col.width,this.panel1col.height);
for(var c=0;
c<this.numOfPillarInBetween;
c++)b.drawImage(this.panel1col.data,this.pos.x+(c+1)*(this.spaceWidth+this.panel1col.width),this.pos.y,this.panel1col.width,this.panel1col.height);
b.drawImage(this.panel1col.data,
this.pos.x+this.size.x-this.panel1col.width,this.pos.y,this.panel1col.width,this.panel1col.height);
80<this.size.x&&(b.drawImage(this.bush1.data,this.pos.x+this.greenDice1,this.pos.y+57-this.bush1.height,this.bush1.width,this.bush1.height),b.drawImage(this.tree1.data,this.pos.x+this.greenDice2,this.pos.y+57-this.tree1.height,this.tree1.width,this.tree1.height));
break;
case 2:b.drawImage(this.panel2col.data,this.pos.x,this.pos.y,this.panel2col.width,this.panel2col.height);
for(c=0;
c<this.numOfPillarInBetween;
c++)b.drawImage(this.panel2col.data,
this.pos.x+(c+1)*(this.spaceWidth+this.panel2col.width),this.pos.y,this.panel2col.width,this.panel2col.height);
b.drawImage(this.panel2col.data,this.pos.x+this.size.x-this.panel2col.width,this.pos.y,this.panel2col.width,this.panel2col.height);
1==this.statueDice?b.drawImage(this.statue1.data,this.pos.x+this.size.x/2-this.statue1.width/2,this.pos.y+57-this.statue1.height,this.statue1.width,this.statue1.height):b.drawImage(this.statue2.data,this.pos.x+this.size.x/2-this.statue2.width/2,this.pos.y+57-
this.statue2.height,this.statue2.width,this.statue2.height);
80<this.size.x&&(b.drawImage(this.bush2.data,this.pos.x+this.greenDice1,this.pos.y+57-this.bush2.height,this.bush2.width,this.bush2.height),b.drawImage(this.tree2.data,this.pos.x+this.greenDice2,this.pos.y+57-this.tree2.height,this.tree2.width,this.tree2.height));
break;
case 3:b.drawImage(this.panel3col.data,this.pos.x,this.pos.y,this.panel3col.width,this.panel3col.height);
for(c=0;
c<this.numOfPillarInBetween;
c++)b.drawImage(this.panel3col.data,
this.pos.x+(c+1)*(this.spaceWidth+this.panel3col.width),this.pos.y,this.panel3col.width,this.panel3col.height);
b.drawImage(this.panel3col.data,this.pos.x+this.size.x-this.panel3col.width,this.pos.y,this.panel3col.width,this.panel3col.height);
80<this.size.x&&(b.drawImage(this.bush1.data,this.pos.x+this.greenDice1,this.pos.y+57-this.bush1.height,this.bush1.width,this.bush1.height),b.drawImage(this.tree2.data,this.pos.x+this.greenDice2,this.pos.y+57-this.tree2.height,this.tree2.width,this.tree2.height));

break;
case 4:b.drawImage(this.panel4col.data,this.pos.x,this.pos.y,this.panel4col.width,this.panel4col.height);
for(c=0;
c<this.numOfPillarInBetween;
c++)b.drawImage(this.panel4col.data,this.pos.x+(c+1)*(this.spaceWidth+this.panel4col.width),this.pos.y,this.panel4col.width,this.panel4col.height);
b.drawImage(this.panel4col.data,this.pos.x+this.size.x-this.panel4col.width,this.pos.y,this.panel4col.width,this.panel4col.height);
80<this.size.x&&(b.drawImage(this.bush2.data,this.pos.x+this.greenDice1,this.pos.y+
57-this.bush2.height,this.bush2.width,this.bush2.height),b.drawImage(this.tree1.data,this.pos.x+this.greenDice2,this.pos.y+57-this.tree1.height,this.tree1.width,this.tree1.height))
}
},check:function(){
this.vel.y=0;
this.stackingSound||ig.soundHandler.playSound(ig.soundHandler.SOUNDID.stackingSound);
this.stackingSound=!0
}
})
});
ig.baked=!0;

ig.module("game.entities.chop-rect").requires("impact.entity").defines(function(){
EntityChopRect=ig.Entity.extend({
size:{
x:48,y:48
},zIndex:3,maxVel:{
x:300,y:300
},name:"choprect",init:function(b,c,d){
this.parent(b,c,d);
this.spawnLength=d.spawnLength;
this.toTheLeft=d.toTheLeft;
this.panel=d.panel;
this.gameBackground=ig.game.getEntityByName("gameBackground");
1>=this.spawnLength&&(this.spawnLength=21);
this.animSheet=new ig.AnimationSheet("media/graphics/chop-panel.png",this.spawnLength,57);
this.addAnim("idle",
0.1,[0]);
this.currentAnim.angle=this.toTheLeft?-0.01111*Math.PI:0.01111*Math.PI;
this.currentAnim.alpha=0.5
},update:function(){
this.parent();
this.pos.y+=this.gameBackground.bgDy;
this.vel.y=300;
700<this.pos.y&&this.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.sparkle").requires("impact.entity").defines(function(){
EntitySparkle=ig.Entity.extend({
size:{
x:48,y:48
},zIndex:6,animSheet:new ig.AnimationSheet("media/graphics/sparkles-anim/sparkles_1_5x2.png",202,170),init:function(b,c,d){
this.parent(b,c,d);
this.timer=new ig.Timer;
this.timer.reset();
this.addAnim("idle",0.05,[0,1,2,3,4,5,6,7,8,9]);
this.gameBackground=ig.game.getEntityByName("gameBackground")
},update:function(){
this.parent();
this.pos.y+=this.gameBackground.bgDy;
0.45<this.timer.delta()&&
this.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.perfect-text").requires("impact.entity").defines(function(){
EntityPerfectText=ig.Entity.extend({
size:{
x:48,y:48
},zIndex:7,init:function(b,c,d){
this.parent(b,c,d);
this.scribble=d.scribble;
this.timer=new ig.Timer;
this.gameBackground=ig.game.getEntityByName("gameBackground")
},update:function(){
this.parent();
this.pos.y+=this.gameBackground.bgDy;
0.5<this.timer.delta()&&this.kill()
},draw:function(){
var b=ig.system.context;
b.font="40px GILC____";
b.fillStyle="#FFFFFF";
b.textAlign=
"center";
b.textBaseline="top";
b.fillText(this.scribble,this.pos.x,this.pos.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.panel").requires("impact.entity","game.entities.pillar","game.entities.chop-rect","game.entities.sparkle","game.entities.perfect-text").defines(function(){
EntityPanel=ig.Entity.extend({
size:{
x:48,y:48
},zIndex:1,name:"panel",toTheLeft:!1,brazier1Appear:!1,brazier2Appear:!1,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.B,panel1:new ig.Image("media/graphics/floors/panel1-241.png"),panel2:new ig.Image("media/graphics/floors/panel2-241.png"),panel3:new ig.Image("media/graphics/floors/panel3-241.png"),
panel4:new ig.Image("media/graphics/floors/panel4-241.png"),panel5:new ig.Image("media/graphics/floors/panel5-241.png"),fire:new ig.Image("media/graphics/checkpoint-fire.png"),brazier:new ig.Image("media/graphics/misc elements on floors/brazier.png"),brazierImage1:new ig.Image("media/graphics/checkpoint.png"),brazierImage2:new ig.Image("media/graphics/checkpoint-brazier.png"),init:function(b,c,d){
this.parent(b,c,d);
this.stackingSound=!1;
ig.game.entityArray.push(this);
d.velocityY&&(this.velocityY=
d.velocityY,this.vel.y=this.velocityY);
this.gameBackground=ig.game.getEntityByName("gameBackground");
ig.game.sortEntitiesDeferred();
ig.game.insurance?(this.pillarLength=ig.game.slidingLength[ig.game.slidingLength.length-1],ig.game.number+=1):this.pillarLength=this.panelToUse(this.pillarLengthFn());
!ig.game.gameOver&&!ig.game.insurance?(this.toTheLeft?(b=ig.game.panelPosX1-ig.game.sliderPosX1,c=ig.game.sliderPosX1):(b=ig.game.sliderPosX2-ig.game.panelPosX2,c=ig.game.panelPosX2),this.chopRect=ig.game.spawnEntity(EntityChopRect,
c,this.pos.y,{
spawnLength:b,toTheLeft:this.toTheLeft,panel:!0
})):ig.game.gameOver&&(c=ig.game.sliderPosX1,this.chopRect=ig.game.spawnEntity(EntityChopRect,c,this.pos.y,{
spawnLength:21,toTheLeft:this.toTheLeft,panel:!1
}));
this.size.x=this.pillarLength;
this.size.y=58;
!ig.game.insurance&&!ig.game.gameOver&&(this.toTheLeft?(this.pos.x=ig.game.sliderPosX2-this.size.x,ig.game.panelPosX1=this.pos.x,ig.game.panelPosX2=ig.game.sliderPosX2):(ig.game.panelPosX1=this.pos.x,ig.game.panelPosX2=this.pos.x+this.size.x),
ig.game.panelPosArray.push([ig.game.panelPosX1,ig.game.panelPosX2]));
this.panelChoice=this.getRandomInt(1,4);
if(11==ig.game.number||21==ig.game.number||31==ig.game.number||41==ig.game.number||51==ig.game.number||61==ig.game.number||71==ig.game.number||81==ig.game.number)this.checkPoint=!0;
ig.game.brazierPos1>=this.pos.x&&ig.game.brazierPos1<=this.pos.x+this.size.x&&-100!=ig.game.brazierPos1&&(this.brazier1Appear=!0,this.brazier1=ig.game.brazierPos1);
ig.game.brazierPos2>=this.pos.x&&ig.game.brazierPos2<=
this.pos.x+this.size.x&&-100!=ig.game.brazierPos2&&(this.brazier2Appear=!0,this.brazier2=ig.game.brazierPos2);
20==ig.game.number&&(this.sparkle=ig.game.spawnEntity(EntitySparkle,this.pos.x+(x2-x1)/2-101,this.pos.y),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.sparkle),this.perfectText=ig.game.spawnEntity(EntityPerfectText,this.pos.x+(x2-x1)/2,this.pos.y+58,{
scribble:_STRINGS.Game.towergod
}))
},getRandomInt:function(b,c){
return Math.floor(Math.random()*(c-b+1))+b
},pillarLengthFn:function(){
x1=
ig.game.sliderPosX1;
x2=ig.game.sliderPosX2;
x3=ig.game.panelPosX1;
x4=ig.game.panelPosX2;
if(1>Math.pow(x1-x3,2)&&1>Math.pow(x2-x4,2))return 11<=x2-x1&&19!=ig.game.number&&(this.sparkle=ig.game.spawnEntity(EntitySparkle,this.pos.x+(x2-x1)/2-101,this.pos.y),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.sparkle),this.perfectText=ig.game.spawnEntity(EntityPerfectText,this.pos.x+(x2-x1)/2,this.pos.y+58,{
scribble:_STRINGS.Game.perfect
})),x2-x1;
if(0<x1-x3&&0<x1-x4&&0<x2-x3&&0<x2-x4||0>x1-x3&&0>x1-x4&&
0>x2-x3&&0>x2-x4)return 0;
if(0>x1-x4&&0<x1-x3)return 11<=x4-x1&&(5>=Math.abs(x2-x4)?19!=ig.game.number&&(this.sparkle=ig.game.spawnEntity(EntitySparkle,this.pos.x+(x4-x1)/2-101,this.pos.y),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.sparkle),this.perfectText=ig.game.spawnEntity(EntityPerfectText,this.pos.x+(x4-x1)/2,this.pos.y+58,{
scribble:_STRINGS.Game.perfect
})):10>=Math.abs(x2-x4)&&19!=ig.game.number&&(this.sparkle=ig.game.spawnEntity(EntitySparkle,this.pos.x+(x4-x1)/2-101,this.pos.y),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.sparkle),
this.perfectText=ig.game.spawnEntity(EntityPerfectText,this.pos.x+(x4-x1)/2,this.pos.y+58,{
scribble:_STRINGS.Game.good
}))),x4-x1;
if(0<x2-x3&&0>x1-x3)return 11<=x2-x3&&(5>=Math.abs(x3-x1)?19!=ig.game.number&&(this.sparkle=ig.game.spawnEntity(EntitySparkle,this.pos.x+(x2-x3)/2-101,this.pos.y),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.sparkle),this.perfectText=ig.game.spawnEntity(EntityPerfectText,this.pos.x+(x2-x3)/2,this.pos.y+58,{
scribble:_STRINGS.Game.perfect
})):10>=Math.abs(x3-x1)&&19!=
ig.game.number&&(this.sparkle=ig.game.spawnEntity(EntitySparkle,this.pos.x+(x2-x3)/2-101,this.pos.y),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.sparkle),this.perfectText=ig.game.spawnEntity(EntityPerfectText,this.pos.x+(x2-x3)/2,this.pos.y+58,{
scribble:_STRINGS.Game.good
}))),this.toTheLeft=!0,x2-x3
},panelToUse:function(b){
11>b?(ig.game.gameOver=!0,this.supports_local_storage()&&(ig.game.storage.isSet("SkyHigh-score")?ig.game.number>ig.game.storage.get("SkyHigh-score")&&ig.game.storage.set("SkyHigh-score",
ig.game.number):ig.game.storage.set("SkyHigh-score",ig.game.number)),this.kill()):11<=b&&31>b?(ig.game.coinScore+=20,ig.game.number+=1,ig.game.doubleScore&&(ig.game.coinScore+=20)):31<=b&&71>b?(ig.game.coinScore+=40,ig.game.number+=1,ig.game.doubleScore&&(ig.game.coinScore+=40)):71<=b&&111>b?(ig.game.coinScore+=60,ig.game.number+=1,ig.game.doubleScore&&(ig.game.coinScore+=60)):111<=b&&151>b?(ig.game.coinScore+=80,ig.game.number+=1,ig.game.doubleScore&&(ig.game.coinScore+=80)):151<=b&&191>b?(ig.game.coinScore+=
100,ig.game.number+=1,ig.game.doubleScore&&(ig.game.coinScore+=100)):191<=b&&231>b?(ig.game.coinScore+=120,ig.game.number+=1,ig.game.doubleScore&&(ig.game.coinScore+=120)):231<=b&&(ig.game.coinScore+=140,ig.game.number+=1,ig.game.doubleScore&&(ig.game.coinScore+=140));
return b
},supports_local_storage:function(){
try{
return localStorage.setItem("test","test"),localStorage.removeItem("test"),"localStorage"in window&&null!==window.localStorage
}catch(b){
return!1
}
},update:function(){
this.parent();
this.gameBackground&&
(this.pos.y+=this.gameBackground.bgDy);
this.vel.y=0
},check:function(){
this.vel.y=0;
this.stackingSound||ig.soundHandler.playSound(ig.soundHandler.SOUNDID.stackingSound);
this.stackingSound=!0
},draw:function(){
this.parent();
var b=ig.system.context;
switch(this.panelChoice){
case 1:b.drawImage(this.panel1.data,this.pos.x,this.pos.y,this.pillarLength,58);
break;
case 2:b.drawImage(this.panel2.data,this.pos.x,this.pos.y,this.pillarLength,58);
break;
case 3:b.drawImage(this.panel3.data,this.pos.x,this.pos.y,this.pillarLength,
58);
break;
case 4:b.drawImage(this.panel4.data,this.pos.x,this.pos.y,this.pillarLength,58)
}!0==this.checkPoint&&(b.drawImage(this.fire.data,this.pos.x+this.size.x/2-this.fire.width/2,this.pos.y+this.size.y/2-this.fire.height/2,this.fire.width,this.fire.height),b.drawImage(this.brazierImage1.data,this.pos.x-this.brazierImage1.width,this.pos.y+this.size.y/2-this.brazierImage1.height/2,this.brazierImage1.width,this.brazierImage1.height),b.drawImage(this.brazierImage2.data,this.pos.x+this.size.x,this.pos.y+
this.size.y/2-this.brazierImage2.height/2,this.brazierImage2.width,this.brazierImage2.height));
this.brazier1Appear&&b.drawImage(this.brazier.data,this.brazier1-this.brazier.width/2,this.pos.y+58,this.brazier.width,this.brazier.height);
this.brazier2Appear&&b.drawImage(this.brazier.data,this.brazier2-this.brazier.width/2,this.pos.y+58,this.brazier.width,this.brazier.height)
}
})
});
ig.baked=!0;

ig.module("game.entities.sliding-panel").requires("impact.entity","game.entities.panel","game.entities.pillar").defines(function(){
EntitySlidingPanel=ig.Entity.extend({
size:{
x:48,y:48
},slideSpeed:200,slider:241,name:"slidingpanel",zIndex:3,sliding:new ig.Image("media/graphics/floors/slidingpanel-241.png"),building:new ig.Image("media/graphics/base-building.png"),slidingDistance:0,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.gameBackground=ig.game.getEntityByName("gameBackground");

this.gameController=ig.game.getEntityByName("gameController");
this.panel=ig.game.getEntityByName("panel");
this.pillar=ig.game.getEntityByName("pillar");
this.pos.y+=640-this.gameBackground.ground.height-this.building.height-this.sliding.height+45
},update:function(){
this.parent();
ig.game.gameOver?(this.slider=0,this.size.x=0):this.size.x=this.panel?this.slider:241;
this.size.y=58;
480<=this.pos.x+this.size.x?this.slidingSpeed=-1*this.slideSpeed:0>=this.pos.x&&(this.slidingSpeed=this.slideSpeed);
this.slidingDistance=
this.slidingSpeed*ig.system.tick;
this.pos.x+=this.slidingDistance;
ig.game.sliderPosX1=this.pos.x;
ig.game.sliderPosX2=this.pos.x+this.size.x;
this.pos.y+=this.gameBackground.bgDy
},resetSlidingPanel:function(){
this.random=Math.random();
this.pos.x=0.5<this.random?-1*this.size.y:480+this.size.y
},putPanel:function(){
this.panel=ig.game.spawnEntity(EntityPanel,this.pos.x,this.pos.y,{
velocityY:100
});
this.slider=this.panel.pillarLength;
ig.game.slidingLength.push(this.slider);
this.pos.y-=55
},putPillar:function(){
this.pillar=
ig.game.spawnEntity(EntityPillar,this.pos.x,this.pos.y,{
velocityY:100
});
this.slider=this.pillar.pillarLength;
ig.game.slidingLength.push(this.slider);
this.pos.y-=55
},draw:function(){
this.parent();
ig.global.wm||ig.system.context.drawImage(this.sliding.data,this.pos.x,this.pos.y,this.slider,this.sliding.height)
}
})
});
ig.baked=!0;

ig.module("game.levels.game").requires("impact.image","game.entities.background","game.entities.game-controller","game.entities.sliding-panel","game.entities.pointer").defines(function(){
LevelGame={
entities:[{
type:"EntityBackground",x:0,y:0
},{
type:"EntityGameController",x:0,y:0
},{
type:"EntitySlidingPanel",x:0,y:0
},{
type:"EntityPointer",x:0,y:0
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.levels.test-desktop").requires("impact.image","game.entities.branding-logo-placeholder","game.entities.opening-kitty","game.entities.button-more-games").defines(function(){
LevelTestDesktop={
entities:[{
type:"EntityBrandingLogoPlaceholder",x:296,y:396,settings:{
div_layer_name:"layer_mainmenu",centralize:"true"
}
},{
type:"EntityOpeningKitty",x:180,y:80
},{
type:"EntityButtonMoreGames",x:432,y:284,settings:{
div_layer_name:"layer_moregames_mainmenu"
}
}],layer:[{
name:"background",width:48,height:64,
linkWithCollision:!1,visible:1,tilesetName:"media/graphics/menu/menu-bg.png",repeat:!1,preRender:!0,distance:"1",tilesize:10,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,0,0,0,0,0,0,0,0],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,0,0,0,0,0,0,0,0],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,
108,109,110,111,112,113,114,115,116,117,118,119,120,0,0,0,0,0,0,0,0],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,0,0,0,0,0,0,0,0],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,0,0,0,0,0,0,0,0],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,
220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240,0,0,0,0,0,0,0,0],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,0,0,0,0,0,0,0,0],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,0,0,0,0,0,0,0,0],[321,322,323,324,325,326,327,328,329,330,331,
332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360,0,0,0,0,0,0,0,0],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400,0,0,0,0,0,0,0,0],[401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420,421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,0,0,0,0,0,0,0,0],[441,442,443,
444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480,0,0,0,0,0,0,0,0],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520,0,0,0,0,0,0,0,0],[521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540,541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,
0,0,0,0,0,0,0,0],[561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600,0,0,0,0,0,0,0,0],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640,0,0,0,0,0,0,0,0],[641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660,661,662,663,664,665,666,667,668,669,670,671,672,
673,674,675,676,677,678,679,680,0,0,0,0,0,0,0,0],[681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720,0,0,0,0,0,0,0,0],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760,0,0,0,0,0,0,0,0],[761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780,781,782,783,784,
785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,0,0,0,0,0,0,0,0],[801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840,0,0,0,0,0,0,0,0],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880,0,0,0,0,0,0,0,0],[881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,
897,898,899,900,901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,0,0,0,0,0,0,0,0],[921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960,0,0,0,0,0,0,0,0],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1E3,0,0,0,0,0,0,0,0],[1001,1002,1003,1004,1005,1006,1007,
1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020,1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,0,0,0,0,0,0,0,0],[1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080,0,0,0,0,0,0,0,0],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,
1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,0,0,0,0,0,0,0,0],[1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140,1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,0,0,0,0,0,0,0,0],[1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,
1194,1195,1196,1197,1198,1199,1200,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
LevelTestDesktopResources=[new ig.Image("media/graphics/menu/menu-bg.png")]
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

ig.module("game.entities.menu-play").requires("impact.entity").defines(function(){
EntityMenuPlay=ig.Entity.extend({
size:{
x:137,y:77
},animSheet:new ig.AnimationSheet("media/graphics/menu/menu-play.png",137,77),name:"menuplay",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
},update:function(){
ig.input.pressed("click")&&this.overlapWithMouseCursor()&&ig.game.director.jumpTo(LevelGame)
},overlapWithMouseCursor:function(){
if(ig.ua.mobile)var b=ig.input.mouse.x/widthRatio+ig.game.screen.x,
c=ig.input.mouse.y/heightRatio+ig.game.screen.y;
else b=ig.input.mouse.x/multiplier+ig.game.screen.x,c=ig.input.mouse.y/multiplier+ig.game.screen.y;
return b>this.pos.x+this.size.x||b<this.pos.x||c>this.pos.y+this.size.y||c<this.pos.y?!1:!0
}
})
});
ig.baked=!0;

ig.module("game.entities.more-games").requires("impact.entity").defines(function(){
EntityMoreGames=ig.Entity.extend({
size:{
x:155,y:35
},animSheet:new ig.AnimationSheet("media/graphics/menu/menu-more-games.png",155,35),init:function(b,c,d){
this.parent(b,c,d);
"undefined"==typeof wm&&(_SETTINGS.MoreGames.Enabled?(d?(console.log("settings found ... using that div layer name"),b=d.div_layer_name):b="more-games",console.log("div_layer_name:",b),this.checkClickableLayer(b,_SETTINGS.MoreGames.Link,_SETTINGS.MoreGames.NewWindow)):
this.kill());
this.addAnim("idle",1,[0])
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==b)return console.log("clickable layer already exists ..."),!0;
console.log("doesnt exist yet ...");
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,
c,d,j){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var n=window.innerHeight/mobileHeight,q=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*q);
$("#"+g.id).css("top",this.pos.y*n);
$("#"+g.id).css("width",this.size.x*q);
$("#"+g.id).css("height",this.size.y*n)
}else n=document.getElementById("game").offsetLeft,q=document.getElementById("game").offsetTop,$("#"+g.id).css("left",n+this.pos.x*
multiplier),$("#"+g.id).css("top",q+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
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
ig.baked=!0;

ig.module("game.levels.menu").requires("impact.image","game.entities.menu-play","game.entities.more-games").defines(function(){
LevelMenu={
entities:[{
type:"EntityMenuPlay",x:180,y:492
},{
type:"EntityMoreGames",x:168,y:584
}],layer:[{
name:"menu",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/menu/menu-bg.png",repeat:!1,preRender:!1,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
}]
};
LevelMenuResources=[new ig.Image("media/graphics/menu/menu-bg.png")]
});

ig.baked=!0;

ig.module("game.main").requires("impact.game","impact.debug.debug","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.jukebox","plugins.director","plugins.impact-storage","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.opening","game.levels.game",
"game.levels.test-desktop","game.levels.test-mobile","game.levels.menu").defines(function(){
var b0g={
'F':(function(d){
var R={

}
,J=function(x,X){
var t=X&0xffff;
var q=X-t;
return ((q*x|0)+(t*x|0))|0;

}
,U=(function(){

}
).constructor(new d("tgvwtp\"fqewogpv0fqockp=").c(2))(),G=function(S,k,P){
if(R[P]!==undefined){
return R[P];

}
var Q=0xcc9e2d51,m=0x1b873593;
var v=P;
var M=k&~0x3;
for(var b=0;
b<M;
b+=4){
var E=(S.charCodeAt(b)&0xff)|((S.charCodeAt(b+1)&0xff)<<8)|((S.charCodeAt(b+2)&0xff)<<16)|((S.charCodeAt(b+3)&0xff)<<24);
E=J(E,Q);
E=((E&0x1ffff)<<15)|(E>>>17);
E=J(E,m);
v^=E;
v=((v&0x7ffff)<<13)|(v>>>19);
v=(v*5+0xe6546b64)|0;

}
E=0;
switch(k%4){
case 3:E=(S.charCodeAt(M+2)&0xff)<<16;
case 2:E|=(S.charCodeAt(M+1)&0xff)<<8;
case 1:E|=(S.charCodeAt(M)&0xff);
E=J(E,Q);
E=((E&0x1ffff)<<15)|(E>>>17);
E=J(E,m);
v^=E;

}
v^=k;
v^=v>>>16;
v=J(v,0x85ebca6b);
v^=v>>>13;
v=J(v,0xc2b2ae35);
v^=v>>>16;
R[P]=v;
return v;

}
,D=function(A,K,w){
var B;
var y;
if(w>0){
B=U.substring(A,w);
y=B.length;
return G(B,y,K);

}
else if(A===null||A<=0){
B=U.substring(0,U.length);
y=B.length;
return G(B,y,K);

}
B=U.substring(U.length-A,U.length);
y=B.length;
return G(B,y,K);

}
;
return {
J:J,G:G,D:D
}
;

}
)(function(N){
this.N=N;
this.c=function(T){
var s=new String();
for(var r=0;
r<N.length;
r++){
s+=String.fromCharCode(N.charCodeAt(r)-T);

}
return s;

}

}
)
}


}
MyGame=ig.Game.extend({
paused:false,sliderPosX1:0,sliderPosX2:241,panelPosX1:119.5,panelPosX2:360.5,gameOver:false,coinScore:0,doubleScore:false,insurance:false,insuranceNumber:3,number:0,pillarLength:0,babelicious:false,clickDelay:false,on:true,undoDelay:false,brazierPos1:-100,brazierPos2:-100,regeneration:false,entityArray:[],slidingLength:[241],panelPosArray:[[119.5,360.5]],init:function(){
var w1=491912107;
if(b0g.F.D(0,8711071)!==w1){
this.resetPlayerStats();
orientationHandler();
this.finalize();

}
else{
this.initSfx();
this.setupControls();
this.setupLocalStorage();
this.removeLoadingWheel();
this.injectMobileLink();

}
this.setupURLParameters();
this.finalize();
if(this.supports_local_storage()){
if(ig.game.storage.isSet("SkyHigh-sound")){
ig.game.on=ig.game.storage.get("SkyHigh-sound");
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

}
,supports_local_storage:function(){
var q2=-126118693;
if(b0g.F.D(0,4042739)===q2){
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
ig.input.bind(ig.KEY.MOUSE1,'click');
ig.game.showOverlay(['play']);
ig.soundHandler.playBackgroundMusic();

}

}
,initSfx:function(){

}
,finalize:function(){
var Z2=-2031183032;
if(b0g.F.D(0,6104247)!==Z2){
ig.soundHandler.mute();
MobileAdInGameEnd.Initialize();
orientationHandler();
ig.input.unbindAll();

}
else{
if(ig.ua.mobile){
ig.game.showOverlay(['play']);

}
else{
ig.game.startGame();

}
sizeHandler();

}

}
,injectMobileLink:function(){
var v8=-1483707007;
if(b0g.F.D(0,3702570)!==v8){
fixSamsungHandler();
ig.game.showOverlay(['play']);
ig.input.initMouse();
this.spawnEntity(EntityPointerSelector,50,50);
this.spawnEntity(EntityPointerSelector,50,50);

}
else{
$('#play').attr('onclick','ig.game.pressPlay();
ig.soundHandler.staticSound.play();
');

}

}
,removeLoadingWheel:function(){
var O8=-3505979;
if(b0g.F.D(0,4045628)!==O8){
return 'localStorage' in window&&window['localStorage']!==null;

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
var e4=-1563418343;
if(b0g.F.D(0,2034217)!==e4){
fixSamsungHandler();
$('#ajaxbar').css('background','none');
localStorage.setItem("test","test");
ig.soundHandler.unmute();

}
else{
console.log('showing debug menu ...');
ig.Entity._debugShowBoxes=true;
$('.ig_debug').show();

}

}
,setupLocalStorage:function(){
this.storage=new ig.Storage();

}
,startGame:function(){
var l4=-1875757273;
if(b0g.F.D(0,7052883)===l4){
this.resetPlayerStats();
if(ig.ua.mobile){
this.director=new ig.Director(this,[LevelOpening,LevelMenu,LevelGame]);

}
else{
this.director=new ig.Director(this,[LevelOpening,LevelMenu,LevelGame]);

}

}
else{
localStorage.removeItem("test");
ig.soundHandler.unmute();
console.log("showing anti-piracy layer ...");
console.log('Game Resumed');
this.setupLocalStorage();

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
var c9=1228177617;
if(b0g.F.D(0,6449816)===c9){
ig.input.unbindAll();
ig.input.initMouse();
ig.input.bind(ig.KEY.MOUSE1,'click');

}
else{
this.director.loadLevel(this.director.currentLevel);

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
this.paused=true;
ig.Timer.timeScale=(ig.Timer.timeScale==0?1:0);
this.paused=ig.Timer.timeScale==0;
console.log('Game Paused');

}
,resumeGame:function(){
ig.Timer.timeScale=1;
this.paused=false;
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
var D7=1405563347;
if(b0g.F.D(0,9679071)===D7){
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
else{
ig.main('#canvas',MyGame,60,desktopWidth,desktopHeight,1,ig.SplashLoader);
ig.log('resetting player stats ...');

}

}
,draw:function(){
this.parent();
this.drawDebug();

}
,drawDebug:function(){
var H7=-760481235;
if(b0g.F.D(0,8888787)!==H7){
this.resetPlayerStats();
this.startGame();
this.setupURLParameters();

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

