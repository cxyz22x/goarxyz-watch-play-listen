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
var c=_SETTINGS.Ad.Mobile.Preroll.Rotation.Weight,b=c.MobileAdInGamePreroll,d=
b+c.MobileAdInGamePreroll2,c=d+c.MobileAdInGamePreroll3,j=Math.floor(100*Math.random());
console.log("seed: ",j);
j<=b?this.selectedOverlayName="MobileAdInGamePreroll":j<=d?this.selectedOverlayName="MobileAdInGamePreroll2":j<=c&&(this.selectedOverlayName="MobileAdInGamePreroll3");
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
},Timer:function(c){
var b=c,d=setInterval(function(){
MobileAdInGamePreroll.boxContents.header.text(MobileAdInGamePreroll.ready_in+b+"...");
MobileAdInGamePreroll.boxContents.footer.text(MobileAdInGamePreroll.loading);
b--;
0>b&&(clearInterval(d),MobileAdInGamePreroll.boxContents.close.css("left",MobileAdInGamePreroll.boxContents.body.width()-23),MobileAdInGamePreroll.boxContents.close.show(),MobileAdInGamePreroll.boxContents.header.html(MobileAdInGamePreroll.close),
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
var c=_SETTINGS.Ad.Mobile.Header.Rotation.Weight,b=c.MobileAdInGameHeader,d=b+c.MobileAdInGameHeader2,c=d+c.MobileAdInGameHeader3,j=Math.floor(100*Math.random());
console.log("seed: ",j);
j<=b?this.selectedOverlayName="MobileAdInGameHeader":j<=d?this.selectedOverlayName="MobileAdInGameHeader2":
j<=c&&(this.selectedOverlayName="MobileAdInGameHeader3");
console.log("Ad rotating header enabled")
}else this.selectedOverlayName="MobileAdInGameHeader",console.log("Ad rotating header disabled");
this.div=$("#"+this.selectedOverlayName);
this.game=$("#game");
this.div.width(this.ad_width);
this.div.height(this.ad_height);
this.div.css("left",this.game.position().left+(this.game.width()-this.div.width())/2);
this.div.css("top",0);
this.div.show(this.Timer(this.ad_duration))
},Timer:function(c){
var b=setInterval(function(){
c--;

0>c&&(MobileAdInGameHeader.div.hide(),clearInterval(b))
},1E3)
}
};
var MobileAdInGameFooter={
ad_duration:_SETTINGS.Ad.Mobile.Footer.Duration,ad_width:_SETTINGS.Ad.Mobile.Footer.Width,ad_height:_SETTINGS.Ad.Mobile.Footer.Height,Initialize:function(){
if(_SETTINGS.Ad.Mobile.Footer.Rotation.Enabled){
var c=_SETTINGS.Ad.Mobile.Footer.Rotation.Weight,b=c.MobileAdInGameFooter,d=b+c.MobileAdInGameFooter2,c=d+c.MobileAdInGameFooter3,j=Math.floor(100*Math.random());
console.log("seed: ",j);
j<=b?this.selectedOverlayName="MobileAdInGameFooter":j<=d?this.selectedOverlayName="MobileAdInGameFooter2":
j<=c&&(this.selectedOverlayName="MobileAdInGameFooter3");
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
Timer:function(c){
var b=setInterval(function(){
c--;
0>c&&(MobileAdInGameFooter.div.hide(),clearInterval(b))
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
var c=_SETTINGS.Ad.Mobile.End.Rotation.Weight,b=c.MobileAdInGameEnd,d=b+c.MobileAdInGameEnd2,c=d+c.MobileAdInGameEnd3,
j=Math.floor(100*Math.random());
console.log("seed: ",j);
j<=b?this.selectedOverlayName="MobileAdInGameEnd":j<=d?this.selectedOverlayName="MobileAdInGameEnd2":j<=c&&(this.selectedOverlayName="MobileAdInGameEnd3");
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
Timer:function(c){
var b=c,d=setInterval(function(){
MobileAdInGameEnd.boxContents.header.text(MobileAdInGameEnd.ready_in+b+"...");
MobileAdInGameEnd.boxContents.footer.text(MobileAdInGameEnd.loading);
b--;
0>b&&(clearInterval(d),MobileAdInGameEnd.boxContents.close.css("left",MobileAdInGameEnd.boxContents.body.width()-23),MobileAdInGameEnd.boxContents.close.show(),MobileAdInGameEnd.boxContents.header.html(MobileAdInGameEnd.close),MobileAdInGameEnd.boxContents.footer.text(""))
},1E3)
},Close:function(){
this.boxContents.close.hide();

this.overlay.hide()
}
};
(function(c,b){
function d(c,q,n){
if(n===b&&1===c.nodeType)if(n="data-"+q.replace(rc,"-$1").toLowerCase(),n=c.getAttribute(n),"string"==typeof n){
try{
n="true"===n?!0:"false"===n?!1:"null"===n?null:+n+""===n?+n:sc.test(n)?f.parseJSON(n):n
}catch(K){

}f.data(c,q,n)
}else n=b;
return n
}function j(b){
for(var c in b)if(!("data"===c&&f.isEmptyObject(b[c]))&&"toJSON"!==c)return!1;
return!0
}function g(){
return!1
}function m(){
return!0
}function v(b){
return!b||!b.parentNode||11===b.parentNode.nodeType
}function s(b,
c){
do b=b[c];
while(b&&1!==b.nodeType);
return b
}function e(b,c,n){
c=c||0;
if(f.isFunction(c))return f.grep(b,function(b,x){
return!!c.call(b,x,b)===n
});
if(c.nodeType)return f.grep(b,function(b){
return b===c===n
});
if("string"==typeof c){
var K=f.grep(b,function(b){
return 1===b.nodeType
});
if(uc.test(c))return f.filter(c,K,!n);
c=f.filter(c,K)
}return f.grep(b,function(b){
return 0<=f.inArray(b,c)===n
})
}function l(b){
var c=tb.split("|");
b=b.createDocumentFragment();
if(b.createElement)for(;
c.length;
)b.createElement(c.pop());

return b
}function p(b,c){
if(1===c.nodeType&&f.hasData(b)){
var n,K,e;
K=f._data(b);
var d=f._data(c,K),y=K.events;
if(y)for(n in delete d.handle,d.events={

},y){
K=0;
for(e=y[n].length;
K<e;
K++)f.event.add(c,n,y[n][K])
}d.data&&(d.data=f.extend({

},d.data))
}
}function r(b,c){
var n;
1===c.nodeType&&(c.clearAttributes&&c.clearAttributes(),c.mergeAttributes&&c.mergeAttributes(b),n=c.nodeName.toLowerCase(),"object"===n?(c.parentNode&&(c.outerHTML=b.outerHTML),f.support.html5Clone&&b.innerHTML&&!f.trim(c.innerHTML)&&
(c.innerHTML=b.innerHTML)):"input"===n&&ub.test(b.type)?(c.defaultChecked=c.checked=b.checked,c.value!==b.value&&(c.value=b.value)):"option"===n?c.selected=b.defaultSelected:"input"===n||"textarea"===n?c.defaultValue=b.defaultValue:"script"===n&&c.text!==b.text&&(c.text=b.text),c.removeAttribute(f.expando))
}function u(b){
return"undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName("*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll("*"):[]
}function t(b){
ub.test(b.type)&&(b.defaultChecked=
b.checked)
}function D(b,c){
if(c in b)return c;
for(var n=c.charAt(0).toUpperCase()+c.slice(1),f=c,e=vb.length;
e--;
)if(c=vb[e]+n,c in b)return c;
return f
}function E(b,c){
return b=c||b,"none"===f.css(b,"display")||!f.contains(b.ownerDocument,b)
}function F(b,c){
for(var n,K,e=[],d=0,y=b.length;
d<y;
d++)n=b[d],n.style&&(e[d]=f._data(n,"olddisplay"),c?(!e[d]&&"none"===n.style.display&&(n.style.display=""),""===n.style.display&&E(n)&&(e[d]=f._data(n,"olddisplay",da(n.nodeName)))):(K=O(n,"display"),!e[d]&&
"none"!==K&&f._data(n,"olddisplay",K)));
for(d=0;
d<y;
d++)if(n=b[d],n.style&&(!c||"none"===n.style.display||""===n.style.display))n.style.display=c?e[d]||"":"none";
return b
}function A(b,c,n){
return(b=vc.exec(c))?Math.max(0,b[1]-(n||0))+(b[2]||"px"):c
}function B(b,c,n,K){
c=n===(K?"border":"content")?4:"width"===c?1:0;
for(var e=0;
4>c;
c+=2)"margin"===n&&(e+=f.css(b,n+ea[c],!0)),K?("content"===n&&(e-=parseFloat(O(b,"padding"+ea[c]))||0),"margin"!==n&&(e-=parseFloat(O(b,"border"+ea[c]+"Width"))||0)):(e+=
parseFloat(O(b,"padding"+ea[c]))||0,"padding"!==n&&(e+=parseFloat(O(b,"border"+ea[c]+"Width"))||0));
return e
}function Z(b,c,n){
var K="width"===c?b.offsetWidth:b.offsetHeight,e=!0,d=f.support.boxSizing&&"border-box"===f.css(b,"boxSizing");
if(0>=K||null==K){
K=O(b,c);
if(0>K||null==K)K=b.style[c];
if(wa.test(K))return K;
e=d&&(f.support.boxSizingReliable||K===b.style[c]);
K=parseFloat(K)||0
}return K+B(b,c,n||(d?"border":"content"),e)+"px"
}function da(b){
if(Va[b])return Va[b];
var c=f("<"+b+">").appendTo(z.body),
n=c.css("display");
c.remove();
if("none"===n||""===n){
la=z.body.appendChild(la||f.extend(z.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!ma||!la.createElement)ma=(la.contentWindow||la.contentDocument).document,ma.write("<!doctype html><html><body>"),ma.close();
c=ma.body.appendChild(ma.createElement(b));
n=O(c,"display");
z.body.removeChild(la)
}return Va[b]=n,n
}function G(b,c,n,e){
var d;
if(f.isArray(c))f.each(c,function(c,q){
n||wc.test(b)?e(b,q):G(b+"["+("object"==typeof q?c:"")+"]",
q,n,e)
});
else if(!n&&"object"===f.type(c))for(d in c)G(b+"["+d+"]",c[d],n,e);
else e(b,c)
}function wb(b){
return function(c,n){
"string"!=typeof c&&(n=c,c="*");
var e,d,M=c.toLowerCase().split(fa),y=0,l=M.length;
if(f.isFunction(n))for(;
y<l;
y++)e=M[y],(d=/^\+/.test(e))&&(e=e.substr(1)||"*"),e=b[e]=b[e]||[],e[d?"unshift":"push"](n)
}
}function xa(c,q,n,f,e,d){
e=e||q.dataTypes[0];
d=d||{

};
d[e]=!0;
var y;
e=c[e];
for(var l=0,g=e?e.length:0,p=c===Wa;
l<g&&(p||!y);
l++)y=e[l](q,n,f),"string"==typeof y&&(!p||d[y]?y=
b:(q.dataTypes.unshift(y),y=xa(c,q,n,f,y,d)));
return(p||!y)&&!d["*"]&&(y=xa(c,q,n,f,"*",d)),y
}function xb(c,q){
var n,e,d=f.ajaxSettings.flatOptions||{

};
for(n in q)q[n]!==b&&((d[n]?c:e||(e={

}))[n]=q[n]);
e&&f.extend(!0,c,e)
}function yb(){
try{
return new c.XMLHttpRequest
}catch(b){

}
}function zb(){
return setTimeout(function(){
ya=b
},0),ya=f.now()
}function Ab(b,c,n){
var e,d=0,M=za.length,y=f.Deferred().always(function(){
delete l.elem
}),l=function(){
for(var c=ya||zb(),c=Math.max(0,g.startTime+g.duration-c),
q=1-(c/g.duration||0),n=0,f=g.tweens.length;
n<f;
n++)g.tweens[n].run(q);
return y.notifyWith(b,[g,q,c]),1>q&&f?c:(y.resolveWith(b,[g]),!1)
},g=y.promise({
elem:b,props:f.extend({

},c),opts:f.extend(!0,{
specialEasing:{

}
},n),originalProperties:c,originalOptions:n,startTime:ya||zb(),duration:n.duration,tweens:[],createTween:function(c,q){
var n=f.Tween(b,g.opts,c,q,g.opts.specialEasing[c]||g.opts.easing);
return g.tweens.push(n),n
},stop:function(c){
for(var q=0,n=c?g.tweens.length:0;
q<n;
q++)g.tweens[q].run(1);

return c?y.resolveWith(b,[g,c]):y.rejectWith(b,[g,c]),this
}
});
c=g.props;
n=g.opts.specialEasing;
var p,j,r,u;
for(e in c)if(p=f.camelCase(e),j=n[p],r=c[e],f.isArray(r)&&(j=r[1],r=c[e]=r[0]),e!==p&&(c[p]=r,delete c[e]),(u=f.cssHooks[p])&&"expand"in u)for(e in r=u.expand(r),delete c[p],r)e in c||(c[e]=r[e],n[e]=j);
else n[p]=j;
for(;
d<M;
d++)if(e=za[d].call(g,b,c,g.opts))return e;
var m=g;
f.each(c,function(b,c){
for(var x=(ra[b]||[]).concat(ra["*"]),q=0,n=x.length;
q<n&&!x[q].call(m,b,c);
q++);

});
return f.isFunction(g.opts.start)&&
g.opts.start.call(b,g),f.fx.timer(f.extend(l,{
anim:g,queue:g.opts.queue,elem:b
})),g.progress(g.opts.progress).done(g.opts.done,g.opts.complete).fail(g.opts.fail).always(g.opts.always)
}function P(b,c,n,f,e){
return new P.prototype.init(b,c,n,f,e)
}function Aa(b,c){
var n,f={
height:b
},e=0;
for(c=c?1:0;
4>e;
e+=2-c)n=ea[e],f["margin"+n]=f["padding"+n]=b;
return c&&(f.opacity=f.width=b),f
}function Bb(b){
return f.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var Cb,Ba,z=c.document,yc=c.location,
zc=c.navigator,Ac=c.jQuery,Bc=c.$,Db=Array.prototype.push,Y=Array.prototype.slice,Eb=Array.prototype.indexOf,Cc=Object.prototype.toString,Xa=Object.prototype.hasOwnProperty,Ya=String.prototype.trim,f=function(b,c){
return new f.fn.init(b,c,Cb)
},Ca=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Dc=/\S/,fa=/\s+/,Ec=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Fc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Fb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Gc=/^[\],:{

}\s]*$/,Hc=/(?:^|:|,)(?:\s*\[)+/g,Ic=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,
Jc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,Kc=/^-ms-/,Lc=/-([\da-z])/gi,Mc=function(b,c){
return(c+"").toUpperCase()
},Da=function(){
z.addEventListener?(z.removeEventListener("DOMContentLoaded",Da,!1),f.ready()):"complete"===z.readyState&&(z.detachEvent("onreadystatechange",Da),f.ready())
},Gb={

};
f.fn=f.prototype={
constructor:f,init:function(c,q,n){
var e,d;
if(!c)return this;
if(c.nodeType)return this.context=this[0]=c,this.length=1,this;
if("string"==typeof c){
"<"===c.charAt(0)&&
">"===c.charAt(c.length-1)&&3<=c.length?e=[null,c,null]:e=Fc.exec(c);
if(e&&(e[1]||!q)){
if(e[1])return q=q instanceof f?q[0]:q,d=q&&q.nodeType?q.ownerDocument||q:z,c=f.parseHTML(e[1],d,!0),Fb.test(e[1])&&f.isPlainObject(q)&&this.attr.call(c,q,!0),f.merge(this,c);
if((q=z.getElementById(e[2]))&&q.parentNode){
if(q.id!==e[2])return n.find(c);
this.length=1;
this[0]=q
}return this.context=z,this.selector=c,this
}return!q||q.jquery?(q||n).find(c):this.constructor(q).find(c)
}return f.isFunction(c)?n.ready(c):
(c.selector!==b&&(this.selector=c.selector,this.context=c.context),f.makeArray(c,this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return Y.call(this)
},get:function(b){
return null==b?this.toArray():0>b?this[this.length+b]:this[b]
},pushStack:function(b,c,n){
b=f.merge(this.constructor(),b);
return b.prevObject=this,b.context=this.context,"find"===c?b.selector=this.selector+(this.selector?" ":"")+n:c&&(b.selector=this.selector+"."+c+"("+n+")"),b
},each:function(b,
c){
return f.each(this,b,c)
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
return this.pushStack(f.map(this,function(c,n){
return b.call(c,n,c)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Db,sort:[].sort,splice:[].splice
};

f.fn.init.prototype=f.fn;
f.extend=f.fn.extend=function(){
var c,q,n,e,d,M,y=arguments[0]||{

},g=1,l=arguments.length,p=!1;
"boolean"==typeof y&&(p=y,y=arguments[1]||{

},g=2);
"object"!=typeof y&&!f.isFunction(y)&&(y={

});
for(l===g&&(y=this,--g);
g<l;
g++)if(null!=(c=arguments[g]))for(q in c)n=y[q],e=c[q],y!==e&&(p&&e&&(f.isPlainObject(e)||(d=f.isArray(e)))?(d?(d=!1,M=n&&f.isArray(n)?n:[]):M=n&&f.isPlainObject(n)?n:{

},y[q]=f.extend(p,M,e)):e!==b&&(y[q]=e));
return y
};
f.extend({
noConflict:function(b){
return c.$===
f&&(c.$=Bc),b&&c.jQuery===f&&(c.jQuery=Ac),f
},isReady:!1,readyWait:1,holdReady:function(b){
b?f.readyWait++:f.ready(!0)
},ready:function(b){
if(!(!0===b?--f.readyWait:f.isReady)){
if(!z.body)return setTimeout(f.ready,1);
f.isReady=!0;
!0!==b&&0<--f.readyWait||(Ba.resolveWith(z,[f]),f.fn.trigger&&f(z).trigger("ready").off("ready"))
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
return null==b?String(b):Gb[Cc.call(b)]||"object"
},isPlainObject:function(c){
if(!c||"object"!==f.type(c)||c.nodeType||f.isWindow(c))return!1;
try{
if(c.constructor&&!Xa.call(c,"constructor")&&!Xa.call(c.constructor.prototype,"isPrototypeOf"))return!1
}catch(q){
return!1
}for(var n in c);
return n===b||Xa.call(c,n)
},isEmptyObject:function(b){
for(var c in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,c,n){
var e;
return!b||"string"!=typeof b?null:
("boolean"==typeof c&&(n=c,c=0),c=c||z,(e=Fb.exec(b))?[c.createElement(e[1])]:(e=f.buildFragment([b],c,n?null:[]),f.merge([],(e.cacheable?f.clone(e.fragment):e.fragment).childNodes)))
},parseJSON:function(b){
if(!b||"string"!=typeof b)return null;
b=f.trim(b);
if(c.JSON&&c.JSON.parse)return c.JSON.parse(b);
if(Gc.test(b.replace(Ic,"@").replace(Jc,"]").replace(Hc,"")))return(new Function("return "+b))();
f.error("Invalid JSON: "+b)
},parseXML:function(x){
var q,n;
if(!x||"string"!=typeof x)return null;
try{
c.DOMParser?
(n=new DOMParser,q=n.parseFromString(x,"text/xml")):(q=new ActiveXObject("Microsoft.XMLDOM"),q.async="false",q.loadXML(x))
}catch(e){
q=b
}return(!q||!q.documentElement||q.getElementsByTagName("parsererror").length)&&f.error("Invalid XML: "+x),q
},noop:function(){

},globalEval:function(b){
b&&Dc.test(b)&&(c.execScript||function(b){
c.eval.call(c,b)
})(b)
},camelCase:function(b){
return b.replace(Kc,"ms-").replace(Lc,Mc)
},nodeName:function(b,c){
return b.nodeName&&b.nodeName.toLowerCase()===c.toLowerCase()
},
each:function(c,q,n){
var e,d=0,g=c.length,y=g===b||f.isFunction(c);
if(n)if(y)for(e in c){
if(!1===q.apply(c[e],n))break
}else for(;
d<g&&!1!==q.apply(c[d++],n);
);
else if(y)for(e in c){
if(!1===q.call(c[e],e,c[e]))break
}else for(;
d<g&&!1!==q.call(c[d],d,c[d++]);
);
return c
},trim:Ya&&!Ya.call("\ufeff\u00a0")?function(b){
return null==b?"":Ya.call(b)
}:function(b){
return null==b?"":(b+"").replace(Ec,"")
},makeArray:function(b,c){
var n,e=c||[];
return null!=b&&(n=f.type(b),null==b.length||"string"===n||"function"===
n||"regexp"===n||f.isWindow(b)?Db.call(e,b):f.merge(e,b)),e
},inArray:function(b,c,n){
var f;
if(c){
if(Eb)return Eb.call(c,b,n);
f=c.length;
for(n=n?0>n?Math.max(0,f+n):n:0;
n<f;
n++)if(n in c&&c[n]===b)return n
}return-1
},merge:function(c,q){
var n=q.length,f=c.length,e=0;
if("number"==typeof n)for(;
e<n;
e++)c[f++]=q[e];
else for(;
q[e]!==b;
)c[f++]=q[e++];
return c.length=f,c
},grep:function(b,c,n){
var f,e=[],d=0,y=b.length;
for(n=!!n;
d<y;
d++)f=!!c(b[d],d),n!==f&&e.push(b[d]);
return e
},map:function(c,q,n){
var e,
d,g=[],y=0,l=c.length;
if(c instanceof f||l!==b&&"number"==typeof l&&(0<l&&c[0]&&c[l-1]||0===l||f.isArray(c)))for(;
y<l;
y++)e=q(c[y],y,n),null!=e&&(g[g.length]=e);
else for(d in c)e=q(c[d],d,n),null!=e&&(g[g.length]=e);
return g.concat.apply([],g)
},guid:1,proxy:function(c,q){
var n,e,d;
return"string"==typeof q&&(n=c[q],q=c,c=n),f.isFunction(c)?(e=Y.call(arguments,2),d=function(){
return c.apply(q,e.concat(Y.call(arguments)))
},d.guid=c.guid=c.guid||f.guid++,d):b
},access:function(c,q,n,e,d,g,y){
var l,p=null==
n,j=0,r=c.length;
if(n&&"object"==typeof n){
for(j in n)f.access(c,q,j,n[j],1,g,e);
d=1
}else if(e!==b){
l=y===b&&f.isFunction(e);
p&&(l?(l=q,q=function(b,c,x){
return l.call(f(b),x)
}):(q.call(c,e),q=null));
if(q)for(;
j<r;
j++)q(c[j],n,l?e.call(c[j],j,q(c[j],n)):e,y);
d=1
}return d?c:p?q.call(c):r?q(c[0],n):g
},now:function(){
return(new Date).getTime()
}
});
f.ready.promise=function(b){
if(!Ba)if(Ba=f.Deferred(),"complete"===z.readyState)setTimeout(f.ready,1);
else if(z.addEventListener)z.addEventListener("DOMContentLoaded",
Da,!1),c.addEventListener("load",f.ready,!1);
else{
z.attachEvent("onreadystatechange",Da);
c.attachEvent("onload",f.ready);
var q=!1;
try{
q=null==c.frameElement&&z.documentElement
}catch(n){

}q&&q.doScroll&&function tc(){
if(!f.isReady){
try{
q.doScroll("left")
}catch(b){
return setTimeout(tc,50)
}f.ready()
}
}()
}return Ba.promise(b)
};
f.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,c){
Gb["[object "+c+"]"]=c.toLowerCase()
});
Cb=f(z);
var Hb={

};
f.Callbacks=function(c){
var q;
if("string"==
typeof c){
if(!(q=Hb[c])){
q=c;
var n=Hb[q]={

};
q=(f.each(q.split(fa),function(b,c){
n[c]=!0
}),n)
}
}else q=f.extend({

},c);
c=q;
var e,d,g,y,l,p,j=[],r=!c.once&&[],u=function(b){
e=c.memory&&b;
d=!0;
p=y||0;
y=0;
l=j.length;
for(g=!0;
j&&p<l;
p++)if(!1===j[p].apply(b[0],b[1])&&c.stopOnFalse){
e=!1;
break
}g=!1;
j&&(r?r.length&&u(r.shift()):e?j=[]:m.disable())
},m={
add:function(){
if(j){
var b=j.length;
(function xc(b){
f.each(b,function(b,q){
var n=f.type(q);
"function"===n&&(!c.unique||!m.has(q))?j.push(q):q&&q.length&&"string"!==
n&&xc(q)
})
})(arguments);
g?l=j.length:e&&(y=b,u(e))
}return this
},remove:function(){
return j&&f.each(arguments,function(b,c){
for(var x;
-1<(x=f.inArray(c,j,x));
)j.splice(x,1),g&&(x<=l&&l--,x<=p&&p--)
}),this
},has:function(b){
return-1<f.inArray(b,j)
},empty:function(){
return j=[],this
},disable:function(){
return j=r=e=b,this
},disabled:function(){
return!j
},lock:function(){
return r=b,e||m.disable(),this
},locked:function(){
return!r
},fireWith:function(b,c){
return c=c||[],c=[b,c.slice?c.slice():c],j&&(!d||r)&&
(g?r.push(c):u(c)),this
},fire:function(){
return m.fireWith(this,arguments),this
},fired:function(){
return!!d
}
};
return m
};
f.extend({
Deferred:function(b){
var c=[["resolve","done",f.Callbacks("once memory"),"resolved"],["reject","fail",f.Callbacks("once memory"),"rejected"],["notify","progress",f.Callbacks("memory")]],n="pending",e={
state:function(){
return n
},always:function(){
return d.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return f.Deferred(function(x){
f.each(c,function(c,
q){
var n=q[0],e=b[c];
d[q[1]](f.isFunction(e)?function(){
var b=e.apply(this,arguments);
b&&f.isFunction(b.promise)?b.promise().done(x.resolve).fail(x.reject).progress(x.notify):x[n+"With"](this===d?x:this,[b])
}:x[n])
});
b=null
}).promise()
},promise:function(b){
return null!=b?f.extend(b,e):e
}
},d={

};
return e.pipe=e.then,f.each(c,function(b,x){
var f=x[2],g=x[3];
e[x[1]]=f.add;
g&&f.add(function(){
n=g
},c[b^1][2].disable,c[2][2].lock);
d[x[0]]=f.fire;
d[x[0]+"With"]=f.fireWith
}),e.promise(d),b&&b.call(d,d),d
},
when:function(b){
var c=0,n=Y.call(arguments),e=n.length,d=1!==e||b&&f.isFunction(b.promise)?e:0,g=1===d?b:f.Deferred(),y=function(b,c,x){
return function(q){
c[b]=this;
x[b]=1<arguments.length?Y.call(arguments):q;
x===l?g.notifyWith(c,x):--d||g.resolveWith(c,x)
}
},l,j,p;
if(1<e){
l=Array(e);
j=Array(e);
for(p=Array(e);
c<e;
c++)n[c]&&f.isFunction(n[c].promise)?n[c].promise().done(y(c,p,n)).fail(g.reject).progress(y(c,j,l)):--d
}return d||g.resolveWith(p,n),g.promise()
}
});
var Nc=f,Za,N,Ea,ga,Fa,Ga,R,ha,Ha,$a,
sa,Ib,I=z.createElement("div");
I.setAttribute("className","t");
I.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";
Ea=I.getElementsByTagName("*");
ga=I.getElementsByTagName("a")[0];
ga.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Ea||!Ea.length)Za={

};
else{
Fa=z.createElement("select");
Ga=Fa.appendChild(z.createElement("option"));
R=I.getElementsByTagName("input")[0];
N={
leadingWhitespace:3===I.firstChild.nodeType,tbody:!I.getElementsByTagName("tbody").length,htmlSerialize:!!I.getElementsByTagName("link").length,
style:/top/.test(ga.getAttribute("style")),hrefNormalized:"/a"===ga.getAttribute("href"),opacity:/^0.5/.test(ga.style.opacity),cssFloat:!!ga.style.cssFloat,checkOn:"on"===R.value,optSelected:Ga.selected,getSetAttribute:"t"!==I.className,enctype:!!z.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==z.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===z.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
R.checked=!0;
N.noCloneChecked=R.cloneNode(!0).checked;
Fa.disabled=!0;
N.optDisabled=!Ga.disabled;
try{
delete I.test
}catch(Pd){
N.deleteExpando=!1
}!I.addEventListener&&I.attachEvent&&I.fireEvent&&(I.attachEvent("onclick",Ib=function(){
N.noCloneEvent=!1
}),I.cloneNode(!0).fireEvent("onclick"),I.detachEvent("onclick",Ib));
R=z.createElement("input");
R.value="t";
R.setAttribute("type","radio");
N.radioValue="t"===R.value;
R.setAttribute("checked",
"checked");
R.setAttribute("name","t");
I.appendChild(R);
ha=z.createDocumentFragment();
ha.appendChild(I.lastChild);
N.checkClone=ha.cloneNode(!0).cloneNode(!0).lastChild.checked;
N.appendChecked=R.checked;
ha.removeChild(R);
ha.appendChild(I);
if(I.attachEvent)for($a in{
submit:!0,change:!0,focusin:!0
})Ha="on"+$a,(sa=Ha in I)||(I.setAttribute(Ha,"return;
"),sa="function"==typeof I[Ha]),N[$a+"Bubbles"]=sa;
Za=(f(function(){
var b,q,n,e,f=z.getElementsByTagName("body")[0];
f&&(b=z.createElement("div"),b.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",f.insertBefore(b,f.firstChild),q=z.createElement("div"),b.appendChild(q),q.innerHTML="<table><tr><td></td><td>t</td></tr></table>",n=q.getElementsByTagName("td"),n[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",sa=0===n[0].offsetHeight,n[0].style.display="",n[1].style.display="none",N.reliableHiddenOffsets=sa&&0===n[0].offsetHeight,q.innerHTML="",q.style.cssText="box-sizing:border-box;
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
N.boxSizing=4===q.offsetWidth,N.doesNotIncludeMarginInBodyOffset=1!==f.offsetTop,c.getComputedStyle&&(N.pixelPosition="1%"!==(c.getComputedStyle(q,null)||{

}).top,N.boxSizingReliable="4px"===(c.getComputedStyle(q,null)||{
width:"4px"
}).width,e=z.createElement("div"),e.style.cssText=q.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",e.style.marginRight=e.style.width="0",q.style.width="1px",q.appendChild(e),N.reliableMarginRight=!parseFloat((c.getComputedStyle(e,null)||{

}).marginRight)),
"undefined"!=typeof q.style.zoom&&(q.innerHTML="",q.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",N.inlineBlockNeedsLayout=3===q.offsetWidth,q.style.display="block",q.style.overflow="visible",q.innerHTML="<div></div>",q.firstChild.style.width="5px",N.shrinkWrapBlocks=3!==q.offsetWidth,b.style.zoom=1),f.removeChild(b))
}),ha.removeChild(I),Ea=ga=Fa=Ga=R=ha=I=null,N)
}Nc.support=Za;
var sc=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,rc=/([A-Z])/g;

f.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(f.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(b){
return b=b.nodeType?f.cache[b[f.expando]]:b[f.expando],!!b&&!j(b)
},data:function(c,q,n,e){
if(f.acceptData(c)){
var d,g,y=f.expando,l="string"==typeof q,j=c.nodeType,p=j?f.cache:c,r=j?c[y]:c[y]&&y;
if(r&&p[r]&&(e||p[r].data)||!(l&&n===b)){
r||(j?c[y]=r=f.deletedIds.pop()||f.guid++:r=y);
p[r]||(p[r]={

},
j||(p[r].toJSON=f.noop));
if("object"==typeof q||"function"==typeof q)e?p[r]=f.extend(p[r],q):p[r].data=f.extend(p[r].data,q);
return d=p[r],e||(d.data||(d.data={

}),d=d.data),n!==b&&(d[f.camelCase(q)]=n),l?(g=d[q],null==g&&(g=d[f.camelCase(q)])):g=d,g
}
}
},removeData:function(b,c,n){
if(f.acceptData(b)){
var e,d,g,y=b.nodeType,l=y?f.cache:b,p=y?b[f.expando]:f.expando;
if(l[p]){
if(c&&(e=n?l[p]:l[p].data)){
f.isArray(c)||(c in e?c=[c]:(c=f.camelCase(c),c in e?c=[c]:c=c.split(" ")));
d=0;
for(g=c.length;
d<g;
d++)delete e[c[d]];

if(!(n?j:f.isEmptyObject)(e))return
}if(n||!(delete l[p].data,!j(l[p])))y?f.cleanData([b],!0):f.support.deleteExpando||l!=l.window?delete l[p]:l[p]=null
}
}
},_data:function(b,c,n){
return f.data(b,c,n,!0)
},acceptData:function(b){
var c=b.nodeName&&f.noData[b.nodeName.toLowerCase()];
return!c||!0!==c&&b.getAttribute("classid")===c
}
});
f.fn.extend({
data:function(c,q){
var n,e,g,l,y,p=this[0],j=0,r=null;
if(c===b){
if(this.length&&(r=f.data(p),1===p.nodeType&&!f._data(p,"parsedAttrs"))){
g=p.attributes;
for(y=g.length;
j<
y;
j++)l=g[j].name,l.indexOf("data-")||(l=f.camelCase(l.substring(5)),d(p,l,r[l]));
f._data(p,"parsedAttrs",!0)
}return r
}return"object"==typeof c?this.each(function(){
f.data(this,c)
}):(n=c.split(".",2),n[1]=n[1]?"."+n[1]:"",e=n[1]+"!",f.access(this,function(q){
if(q===b)return r=this.triggerHandler("getData"+e,[n[0]]),r===b&&p&&(r=f.data(p,c),r=d(p,c,r)),r===b&&n[1]?this.data(n[0]):r;
n[1]=q;
this.each(function(){
var b=f(this);
b.triggerHandler("setData"+e,n);
f.data(this,c,q);
b.triggerHandler("changeData"+
e,n)
})
},null,q,1<arguments.length,null,!1))
},removeData:function(b){
return this.each(function(){
f.removeData(this,b)
})
}
});
f.extend({
queue:function(b,c,n){
var e;
if(b)return c=(c||"fx")+"queue",e=f._data(b,c),n&&(!e||f.isArray(n)?e=f._data(b,c,f.makeArray(n)):e.push(n)),e||[]
},dequeue:function(b,c){
c=c||"fx";
var n=f.queue(b,c),e=n.length,d=n.shift(),g=f._queueHooks(b,c),y=function(){
f.dequeue(b,c)
};
"inprogress"===d&&(d=n.shift(),e--);
d&&("fx"===c&&n.unshift("inprogress"),delete g.stop,d.call(b,y,g));

!e&&g&&g.empty.fire()
},_queueHooks:function(b,c){
var n=c+"queueHooks";
return f._data(b,n)||f._data(b,n,{
empty:f.Callbacks("once memory").add(function(){
f.removeData(b,c+"queue",!0);
f.removeData(b,n,!0)
})
})
}
});
f.fn.extend({
queue:function(c,q){
var n=2;
return"string"!=typeof c&&(q=c,c="fx",n--),arguments.length<n?f.queue(this[0],c):q===b?this:this.each(function(){
var b=f.queue(this,c,q);
f._queueHooks(this,c);
"fx"===c&&"inprogress"!==b[0]&&f.dequeue(this,c)
})
},dequeue:function(b){
return this.each(function(){
f.dequeue(this,
b)
})
},delay:function(b,c){
return b=f.fx?f.fx.speeds[b]||b:b,c=c||"fx",this.queue(c,function(c,q){
var e=setTimeout(c,b);
q.stop=function(){
clearTimeout(e)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(c,q){
var n,e=1,d=f.Deferred(),g=this,y=this.length,l=function(){
--e||d.resolveWith(g,[g])
};
"string"!=typeof c&&(q=c,c=b);
for(c=c||"fx";
y--;
)(n=f._data(g[y],c+"queueHooks"))&&n.empty&&(e++,n.empty.add(l));
return l(),d.promise(q)
}
});
var aa,Jb,Kb,Lb=/[\t\r\n]/g,Oc=/\r/g,Pc=/^(?:button|input)$/i,
Qc=/^(?:button|input|object|select|textarea)$/i,Rc=/^a(?:rea|)$/i,Mb=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Nb=f.support.getSetAttribute;
f.fn.extend({
attr:function(b,c){
return f.access(this,f.attr,b,c,1<arguments.length)
},removeAttr:function(b){
return this.each(function(){
f.removeAttr(this,b)
})
},prop:function(b,c){
return f.access(this,f.prop,b,c,1<arguments.length)
},removeProp:function(c){
return c=f.propFix[c]||
c,this.each(function(){
try{
this[c]=b,delete this[c]
}catch(q){

}
})
},addClass:function(b){
var c,n,e,d,g,y,l;
if(f.isFunction(b))return this.each(function(c){
f(this).addClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b){
c=b.split(fa);
n=0;
for(e=this.length;
n<e;
n++)if(d=this[n],1===d.nodeType)if(!d.className&&1===c.length)d.className=b;
else{
g=" "+d.className+" ";
y=0;
for(l=c.length;
y<l;
y++)0>g.indexOf(" "+c[y]+" ")&&(g+=c[y]+" ");
d.className=f.trim(g)
}
}return this
},removeClass:function(c){
var q,
n,e,d,g,y,l;
if(f.isFunction(c))return this.each(function(b){
f(this).removeClass(c.call(this,b,this.className))
});
if(c&&"string"==typeof c||c===b){
q=(c||"").split(fa);
y=0;
for(l=this.length;
y<l;
y++)if(e=this[y],1===e.nodeType&&e.className){
n=(" "+e.className+" ").replace(Lb," ");
d=0;
for(g=q.length;
d<g;
d++)for(;
0<=n.indexOf(" "+q[d]+" ");
)n=n.replace(" "+q[d]+" "," ");
e.className=c?f.trim(n):""
}
}return this
},toggleClass:function(b,c){
var n=typeof b,e="boolean"==typeof c;
return f.isFunction(b)?this.each(function(n){
f(this).toggleClass(b.call(this,
n,this.className,c),c)
}):this.each(function(){
if("string"===n)for(var d,g=0,y=f(this),l=c,p=b.split(fa);
d=p[g++];
)l=e?l:!y.hasClass(d),y[l?"addClass":"removeClass"](d);
else if("undefined"===n||"boolean"===n)this.className&&f._data(this,"__className__",this.className),this.className=this.className||!1===b?"":f._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var c=0,n=this.length;
c<n;
c++)if(1===this[c].nodeType&&0<=(" "+this[c].className+" ").replace(Lb," ").indexOf(b))return!0;

return!1
},val:function(c){
var q,n,e,d=this[0];
if(arguments.length)return e=f.isFunction(c),this.each(function(n){
var d,g=f(this);
if(1===this.nodeType&&(e?d=c.call(this,n,g.val()):d=c,null==d?d="":"number"==typeof d?d+="":f.isArray(d)&&(d=f.map(d,function(b){
return null==b?"":b+""
})),q=f.valHooks[this.type]||f.valHooks[this.nodeName.toLowerCase()],!q||!("set"in q)||q.set(this,d,"value")===b))this.value=d
});
if(d)return q=f.valHooks[d.type]||f.valHooks[d.nodeName.toLowerCase()],q&&"get"in q&&(n=q.get(d,
"value"))!==b?n:(n=d.value,"string"==typeof n?n.replace(Oc,""):null==n?"":n)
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
var c,n,e=b.selectedIndex,d=[],g=b.options,l="select-one"===b.type;
if(0>e)return null;
b=l?e:0;
for(n=l?e+1:g.length;
b<n;
b++)if(c=g[b],c.selected&&(f.support.optDisabled?!c.disabled:null===c.getAttribute("disabled"))&&(!c.parentNode.disabled||!f.nodeName(c.parentNode,"optgroup"))){
c=f(c).val();

if(l)return c;
d.push(c)
}return l&&!d.length&&g.length?f(g[e]).val():d
},set:function(b,c){
var n=f.makeArray(c);
return f(b).find("option").each(function(){
this.selected=0<=f.inArray(f(this).val(),n)
}),n.length||(b.selectedIndex=-1),n
}
}
},attrFn:{

},attr:function(c,q,n,e){
var d,g,l=c.nodeType;
if(c&&!(3===l||8===l||2===l)){
if(e&&f.isFunction(f.fn[q]))return f(c)[q](n);
if("undefined"==typeof c.getAttribute)return f.prop(c,q,n);
(e=1!==l||!f.isXMLDoc(c))&&(q=q.toLowerCase(),g=f.attrHooks[q]||(Mb.test(q)?Jb:
aa));
if(n!==b){
if(null===n){
f.removeAttr(c,q);
return
}return g&&"set"in g&&e&&(d=g.set(c,n,q))!==b?d:(c.setAttribute(q,n+""),n)
}return g&&"get"in g&&e&&null!==(d=g.get(c,q))?d:(d=c.getAttribute(q),null===d?b:d)
}
},removeAttr:function(b,c){
var n,e,d,g,l=0;
if(c&&1===b.nodeType)for(e=c.split(fa);
l<e.length;
l++)(d=e[l])&&(n=f.propFix[d]||d,g=Mb.test(d),g||f.attr(b,d,""),b.removeAttribute(Nb?d:n),g&&n in b&&(b[n]=!1))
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
return aa&&f.nodeName(b,"button")?aa.get(b,c):c in b?b.value:null
},set:function(b,c,n){
if(aa&&f.nodeName(b,"button"))return aa.set(b,c,n);
b.value=c
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",
usemap:"useMap",frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(c,q,n){
var e,d,g,l=c.nodeType;
if(c&&!(3===l||8===l||2===l))return g=1!==l||!f.isXMLDoc(c),g&&(q=f.propFix[q]||q,d=f.propHooks[q]),n!==b?d&&"set"in d&&(e=d.set(c,n,q))!==b?e:c[q]=n:d&&"get"in d&&null!==(e=d.get(c,q))?e:c[q]
},propHooks:{
tabIndex:{
get:function(c){
var q=c.getAttributeNode("tabindex");
return q&&q.specified?parseInt(q.value,10):Qc.test(c.nodeName)||Rc.test(c.nodeName)&&c.href?0:b
}
}
}
});
Jb={
get:function(c,
q){
var n,e=f.prop(c,q);
return!0===e||"boolean"!=typeof e&&(n=c.getAttributeNode(q))&&!1!==n.nodeValue?q.toLowerCase():b
},set:function(b,c,n){
var e;
return!1===c?f.removeAttr(b,n):(e=f.propFix[n]||n,e in b&&(b[e]=!0),b.setAttribute(n,n.toLowerCase())),n
}
};
Nb||(Kb={
name:!0,id:!0,coords:!0
},aa=f.valHooks.button={
get:function(c,q){
var n;
return n=c.getAttributeNode(q),n&&(Kb[q]?""!==n.value:n.specified)?n.value:b
},set:function(b,c,n){
var e=b.getAttributeNode(n);
return e||(e=z.createAttribute(n),b.setAttributeNode(e)),
e.value=c+""
}
},f.each(["width","height"],function(b,c){
f.attrHooks[c]=f.extend(f.attrHooks[c],{
set:function(b,x){
if(""===x)return b.setAttribute(c,"auto"),x
}
})
}),f.attrHooks.contenteditable={
get:aa.get,set:function(b,c,n){
""===c&&(c="false");
aa.set(b,c,n)
}
});
f.support.hrefNormalized||f.each(["href","src","width","height"],function(c,q){
f.attrHooks[q]=f.extend(f.attrHooks[q],{
get:function(c){
c=c.getAttribute(q,2);
return null===c?b:c
}
})
});
f.support.style||(f.attrHooks.style={
get:function(c){
return c.style.cssText.toLowerCase()||
b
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
var ab=/^(?:textarea|input|select)$/i,Ob=/^([^\.]*|)(?:\.(.+)|)$/,Sc=/(?:^|\s)hover(\.\S+|)\b/,Tc=/^key/,Uc=/^(?:mouse|contextmenu)|click/,Pb=/^(?:focusinfocus|focusoutblur)$/,Qb=function(b){
return f.event.special.hover?b:b.replace(Sc,"mouseenter$1 mouseleave$1")
};
f.event={
add:function(c,q,n,e,d){
var g,l,p,j,r,u,m,s,t;
if(!(3===c.nodeType||8===c.nodeType||!q||!n||!(g=f._data(c)))){
n.handler&&(m=n,n=m.handler,d=m.selector);

n.guid||(n.guid=f.guid++);
(p=g.events)||(g.events=p={

});
(l=g.handle)||(g.handle=l=function(c){
return"undefined"!=typeof f&&(!c||f.event.triggered!==c.type)?f.event.dispatch.apply(l.elem,arguments):b
},l.elem=c);
q=f.trim(Qb(q)).split(" ");
for(g=0;
g<q.length;
g++){
j=Ob.exec(q[g])||[];
r=j[1];
u=(j[2]||"").split(".").sort();
t=f.event.special[r]||{

};
r=(d?t.delegateType:t.bindType)||r;
t=f.event.special[r]||{

};
j=f.extend({
type:r,origType:j[1],data:e,handler:n,guid:n.guid,selector:d,needsContext:d&&f.expr.match.needsContext.test(d),
namespace:u.join(".")
},m);
s=p[r];
if(!s&&(s=p[r]=[],s.delegateCount=0,!t.setup||!1===t.setup.call(c,e,u,l)))c.addEventListener?c.addEventListener(r,l,!1):c.attachEvent&&c.attachEvent("on"+r,l);
t.add&&(t.add.call(c,j),j.handler.guid||(j.handler.guid=n.guid));
d?s.splice(s.delegateCount++,0,j):s.push(j);
f.event.global[r]=!0
}c=null
}
},global:{

},remove:function(b,c,n,e,d){
var g,l,p,j,r,u,m,s,t,v,D=f.hasData(b)&&f._data(b);
if(D&&(m=D.events)){
c=f.trim(Qb(c||"")).split(" ");
for(g=0;
g<c.length;
g++)if(l=Ob.exec(c[g])||
[],p=j=l[1],l=l[2],p){
s=f.event.special[p]||{

};
p=(e?s.delegateType:s.bindType)||p;
t=m[p]||[];
r=t.length;
l=l?RegExp("(^|\\.)"+l.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(u=0;
u<t.length;
u++)v=t[u],(d||j===v.origType)&&(!n||n.guid===v.guid)&&(!l||l.test(v.namespace))&&(!e||e===v.selector||"**"===e&&v.selector)&&(t.splice(u--,1),v.selector&&t.delegateCount--,s.remove&&s.remove.call(b,v));
0===t.length&&r!==t.length&&((!s.teardown||!1===s.teardown.call(b,l,D.handle))&&f.removeEvent(b,
p,D.handle),delete m[p])
}else for(p in m)f.event.remove(b,p+c[g],n,e,!0);
f.isEmptyObject(m)&&(delete D.handle,f.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(x,q,n,e){
if(!n||3!==n.nodeType&&8!==n.nodeType){
var d,g,l,p,j,r,u,m=x.type||x;
p=[];
if(!Pb.test(m+f.event.triggered)&&(0<=m.indexOf("!")&&(m=m.slice(0,-1),d=!0),0<=m.indexOf(".")&&(p=m.split("."),m=p.shift(),p.sort()),n&&!f.event.customEvent[m]||f.event.global[m]))if(x="object"==typeof x?x[f.expando]?
x:new f.Event(m,x):new f.Event(m),x.type=m,x.isTrigger=!0,x.exclusive=d,x.namespace=p.join("."),x.namespace_re=x.namespace?RegExp("(^|\\.)"+p.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,p=0>m.indexOf(":")?"on"+m:"",n){
if(x.result=b,x.target||(x.target=n),q=null!=q?f.makeArray(q):[],q.unshift(x),j=f.event.special[m]||{

},!(j.trigger&&!1===j.trigger.apply(n,q))){
u=[[n,j.bindType||m]];
if(!e&&!j.noBubble&&!f.isWindow(n)){
g=j.delegateType||m;
d=Pb.test(g+m)?n:n.parentNode;
for(l=n;
d;
d=d.parentNode)u.push([d,g]),
l=d;
l===(n.ownerDocument||z)&&u.push([l.defaultView||l.parentWindow||c,g])
}for(g=0;
g<u.length&&!x.isPropagationStopped();
g++)d=u[g][0],x.type=u[g][1],(r=(f._data(d,"events")||{

})[x.type]&&f._data(d,"handle"))&&r.apply(d,q),(r=p&&d[p])&&f.acceptData(d)&&r.apply&&!1===r.apply(d,q)&&x.preventDefault();
return x.type=m,!e&&!x.isDefaultPrevented()&&(!j._default||!1===j._default.apply(n.ownerDocument,q))&&("click"!==m||!f.nodeName(n,"a"))&&f.acceptData(n)&&p&&n[m]&&("focus"!==m&&"blur"!==m||0!==x.target.offsetWidth)&&
!f.isWindow(n)&&(l=n[p],l&&(n[p]=null),f.event.triggered=m,n[m](),f.event.triggered=b,l&&(n[p]=l)),x.result
}
}else for(g in n=f.cache,n)n[g].events&&n[g].events[m]&&f.event.trigger(x,q,n[g].handle.elem,!0)
}
},dispatch:function(x){
x=f.event.fix(x||c.event);
var q,e,d,g,l,p,j=(f._data(this,"events")||{

})[x.type]||[],r=j.delegateCount,u=Y.call(arguments),m=!x.exclusive&&!x.namespace,s=f.event.special[x.type]||{

},t=[];
u[0]=x;
x.delegateTarget=this;
if(!(s.preDispatch&&!1===s.preDispatch.call(this,x))){
if(r&&
(!x.button||"click"!==x.type))for(e=x.target;
e!=this;
e=e.parentNode||this)if(!0!==e.disabled||"click"!==x.type){
g={

};
l=[];
for(q=0;
q<r;
q++)d=j[q],p=d.selector,g[p]===b&&(g[p]=d.needsContext?0<=f(p,this).index(e):f.find(p,this,null,[e]).length),g[p]&&l.push(d);
l.length&&t.push({
elem:e,matches:l
})
}j.length>r&&t.push({
elem:this,matches:j.slice(r)
});
for(q=0;
q<t.length&&!x.isPropagationStopped();
q++){
g=t[q];
x.currentTarget=g.elem;
for(e=0;
e<g.matches.length&&!x.isImmediatePropagationStopped();
e++)if(d=g.matches[e],
m||!x.namespace&&!d.namespace||x.namespace_re&&x.namespace_re.test(d.namespace))x.data=d.data,x.handleObj=d,d=((f.event.special[d.origType]||{

}).handle||d.handler).apply(g.elem,u),d!==b&&(x.result=d,!1===d&&(x.preventDefault(),x.stopPropagation()))
}return s.postDispatch&&s.postDispatch.call(this,x),x.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,c){
return null==b.which&&(b.which=null!=c.charCode?c.charCode:c.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(c,e){
var n,f,d,g=e.button,l=e.fromElement;
return null==c.pageX&&null!=e.clientX&&(n=c.target.ownerDocument||z,f=n.documentElement,d=n.body,c.pageX=e.clientX+(f&&f.scrollLeft||d&&d.scrollLeft||0)-(f&&f.clientLeft||
d&&d.clientLeft||0),c.pageY=e.clientY+(f&&f.scrollTop||d&&d.scrollTop||0)-(f&&f.clientTop||d&&d.clientTop||0)),!c.relatedTarget&&l&&(c.relatedTarget=l===c.target?e.toElement:l),!c.which&&g!==b&&(c.which=g&1?1:g&2?3:g&4?2:0),c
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
if(this instanceof f.Event)b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?m:g):this.type=b,c&&f.extend(this,c),this.timeStamp=b&&b.timeStamp||f.now(),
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
},isDefaultPrevented:g,isPropagationStopped:g,isImmediatePropagationStopped:g
};

f.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(b,c){
f.event.special[b]={
delegateType:c,bindType:c,handle:function(b){
var x,e=b.relatedTarget,d=b.handleObj;
if(!e||e!==this&&!f.contains(this,e))b.type=d.origType,x=d.handler.apply(this,arguments),b.type=c;
return x
}
}
});
f.support.submitBubbles||(f.event.special.submit={
setup:function(){
if(f.nodeName(this,"form"))return!1;
f.event.add(this,"click._submit keypress._submit",function(c){
c=c.target;
(c=f.nodeName(c,"input")||f.nodeName(c,"button")?
c.form:b)&&!f._data(c,"_submit_attached")&&(f.event.add(c,"submit._submit",function(b){
b._submit_bubble=!0
}),f._data(c,"_submit_attached",!0))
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
var c=b.target;
if(this!==c||b.isSimulated||b.isTrigger||"radio"!==c.type&&"checkbox"!==c.type)return b.handleObj.handler.apply(this,arguments)
},teardown:function(){
return f.event.remove(this,"._change"),!ab.test(this.nodeName)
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
on:function(c,e,n,d,l){
var p,j;
if("object"==typeof c){
"string"!=typeof e&&(n=n||e,e=b);
for(j in c)this.on(j,e,n,c[j],l);
return this
}null==n&&null==d?(d=e,n=e=b):null==d&&("string"==typeof e?(d=n,n=b):(d=n,n=e,e=b));
if(!1===d)d=g;
else if(!d)return this;
return 1===l&&(p=d,d=function(b){
return f().off(b),p.apply(this,arguments)
},d.guid=p.guid||(p.guid=f.guid++)),this.each(function(){
f.event.add(this,
c,d,n,e)
})
},one:function(b,c,e,d){
return this.on(b,c,e,d,1)
},off:function(c,e,n){
var d,l;
if(c&&c.preventDefault&&c.handleObj)return d=c.handleObj,f(c.delegateTarget).off(d.namespace?d.origType+"."+d.namespace:d.origType,d.selector,d.handler),this;
if("object"==typeof c){
for(l in c)this.off(l,e,c[l]);
return this
}if(!1===e||"function"==typeof e)n=e,e=b;
return!1===n&&(n=g),this.each(function(){
f.event.remove(this,c,n,e)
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
},delegate:function(b,c,e,d){
return this.on(c,b,e,d)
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
var n=(f._data(this,"lastToggle"+b.guid)||0)%d;
return f._data(this,"lastToggle"+b.guid,n+1),e.preventDefault(),c[n].apply(this,arguments)||!1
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
f.fn[c]=function(b,e){
return null==e&&(e=b,b=null),0<arguments.length?this.on(c,null,b,e):this.trigger(c)
};
Tc.test(c)&&(f.event.fixHooks[c]=f.event.keyHooks);
Uc.test(c)&&(f.event.fixHooks[c]=f.event.mouseHooks)
});
var Vc=c,H=function(b,c,e,d){
e=e||[];
c=c||V;
var f,g,l,p,j=c.nodeType;
if(!b||"string"!=typeof b)return e;
if(1!==j&&9!==j)return[];
l=Ia(c);
if(!l&&!d&&(f=Wc.exec(b)))if(p=f[1])if(9===j){
g=c.getElementById(p);
if(!g||!g.parentNode)return e;
if(g.id===p)return e.push(g),e
}else{
if(c.ownerDocument&&
(g=c.ownerDocument.getElementById(p))&&Rb(c,g)&&g.id===p)return e.push(g),e
}else{
if(f[2])return na.apply(e,oa.call(c.getElementsByTagName(b),0)),e;
if((p=f[3])&&Sb&&c.getElementsByClassName)return na.apply(e,oa.call(c.getElementsByClassName(p),0)),e
}return bb(b.replace(Ja,"$1"),c,e,d,l)
},ta=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===b
}
},Tb=function(b){
return function(c){
var e=c.nodeName.toLowerCase();
return("input"===e||"button"===e)&&c.type===b
}
},ia=function(b){
return W(function(c){
return c=
+c,W(function(e,d){
for(var f,g=b([],e.length,c),l=g.length;
l--;
)e[f=g[l]]&&(e[f]=!(d[f]=e[f]))
})
})
},Ka=function(b,c,e){
if(b===c)return e;
for(b=b.nextSibling;
b;
){
if(b===c)return-1;
b=b.nextSibling
}return 1
},Ma=function(b,c){
var e,d,f,g,l,p,j;
if(l=Ub[J][b])return c?0:l.slice(0);
l=b;
p=[];
for(j=L.preFilter;
l;
){
if(!e||(d=Xc.exec(l)))d&&(l=l.slice(d[0].length)),p.push(f=[]);
e=!1;
if(d=Yc.exec(l))f.push(e=new Vb(d.shift())),l=l.slice(e.length),e.type=d[0].replace(Ja," ");
for(g in L.filter)(d=La[g].exec(l))&&
(!j[g]||(d=j[g](d,V,!0)))&&(f.push(e=new Vb(d.shift())),l=l.slice(e.length),e.type=g,e.matches=d);
if(!e)break
}return c?l.length:l?H.error(b):Ub(b,p).slice(0)
},db=function(b,c,e){
var d=c.dir,f=e&&"parentNode"===c.dir,g=Zc++;
return c.first?function(c,e,n){
for(;
c=c[d];
)if(f||1===c.nodeType)return b(c,e,n)
}:function(c,e,n){
if(n)for(;
c=c[d];
){
if((f||1===c.nodeType)&&b(c,e,n))return c
}else for(var q,l=ua+" "+g+" ",p=l+cb;
c=c[d];
)if(f||1===c.nodeType){
if((q=c[J])===p)return c.sizset;
if("string"==typeof q&&
0===q.indexOf(l)){
if(c.sizset)return c
}else{
c[J]=p;
if(b(c,e,n))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},eb=function(b){
return 1<b.length?function(c,e,d){
for(var f=b.length;
f--;
)if(!b[f](c,e,d))return!1;
return!0
}:b[0]
},Na=function(b,c,e,d,f){
for(var g,l=[],p=0,j=b.length,r=null!=c;
p<j;
p++)if(g=b[p])if(!e||e(g,d,f))l.push(g),r&&c.push(p);
return l
},fb=function(b,c,e,d,f,g){
return d&&!d[J]&&(d=fb(d)),f&&!f[J]&&(f=fb(f,g)),W(function(g,l,p,j){
if(!g||!f){
var r,u,m=[],M=[],s=l.length;
if(!(u=g)){
u=c||"*";
var t=
p.nodeType?[p]:p,v=[];
r=0;
for(var D=t.length;
r<D;
r++)H(u,t[r],v,g);
u=v
}t=b&&(g||!c)?Na(u,m,b,p,j):u;
v=e?f||(g?b:s||d)?[]:l:t;
e&&e(t,v,p,j);
if(d){
u=Na(v,M);
d(u,[],p,j);
for(p=u.length;
p--;
)if(r=u[p])v[M[p]]=!(t[M[p]]=r)
}if(g)for(p=b&&v.length;
p--;
){
if(r=v[p])g[m[p]]=!(l[m[p]]=r)
}else v=Na(v===l?v.splice(s,v.length):v),f?f(null,l,v,j):na.apply(l,v)
}
})
},gb=function(b){
var c,e,d,f=b.length,g=L.relative[b[0].type];
e=g||L.relative[" "];
for(var l=g?1:0,p=db(function(b){
return b===c
},e,!0),j=db(function(b){
return-1<
Wb.call(c,b)
},e,!0),r=[function(b,e,x){
return!g&&(x||e!==Oa)||((c=e).nodeType?p(b,e,x):j(b,e,x))
}];
l<f;
l++)if(e=L.relative[b[l].type])r=[db(eb(r),e)];
else{
e=L.filter[b[l].type].apply(null,b[l].matches);
if(e[J]){
for(d=++l;
d<f&&!L.relative[b[d].type];
d++);
return fb(1<l&&eb(r),1<l&&b.slice(0,l-1).join("").replace(Ja,"$1"),e,l<d&&gb(b.slice(l,d)),d<f&&gb(b=b.slice(d)),d<f&&b.join(""))
}r.push(e)
}return eb(r)
},bb=function(b,c,e,d,f){
var g,l,p,j,r=Ma(b);
if(!d&&1===r.length){
l=r[0]=r[0].slice(0);
if(2<l.length&&
"ID"===(p=l[0]).type&&9===c.nodeType&&!f&&L.relative[l[1].type]){
c=L.find.ID(p.matches[0].replace(ja,""),c,f)[0];
if(!c)return e;
b=b.slice(l.shift().length)
}for(g=La.POS.test(b)?-1:l.length-1;
0<=g;
g--){
p=l[g];
if(L.relative[j=p.type])break;
if(j=L.find[j])if(d=j(p.matches[0].replace(ja,""),hb.test(l[0].type)&&c.parentNode||c,f)){
l.splice(g,1);
b=d.length&&l.join("");
if(!b)return na.apply(e,oa.call(d,0)),e;
break
}
}
}return ib(b,r)(d,c,f,e,hb.test(b)),e
},Xb=function(){

},cb,jb,L,Pa,Ia,Rb,ib,kb,va,Oa,Yb=!0,
J=("sizcache"+Math.random()).replace(".",""),Vb=String,V=Vc.document,U=V.documentElement,ua=0,Zc=0,$c=[].pop,na=[].push,oa=[].slice,Wb=[].indexOf||function(b){
for(var c=0,e=this.length;
c<e;
c++)if(this[c]===b)return c;
return-1
},W=function(b,c){
return b[J]=null==c||c,b
},lb=function(){
var b={

},c=[];
return W(function(e,d){
return c.push(e)>L.cacheLength&&delete b[c.shift()],b[e]=d
},b)
},Zb=lb(),Ub=lb(),$b=lb(),ac="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",mb=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+ac+")|[^:]|\\\\.)*|.*))\\)|)",Ja=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Xc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,Yc=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,ad=RegExp(mb),Wc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,hb=/[\x20\t\r\n\f]*[+~]/,bd=/h\d/i,cd=/input|select|textarea|button/i,ja=/\\(?!\\)/g,
La={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+ac),PSEUDO:RegExp("^"+mb),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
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
}),Sb=ba(function(b){
return b.innerHTML="<div class='hidden e'></div><div class='hidden'></div>",!b.getElementsByClassName||!b.getElementsByClassName("e").length?!1:(b.lastChild.className="e",2===b.getElementsByClassName("e").length)
}),gd=ba(function(b){
b.id=J+0;
b.innerHTML="<a name='"+J+"'></a><div name='"+J+"'></div>";
U.insertBefore(b,U.firstChild);
var c=V.getElementsByName&&
V.getElementsByName(J).length===2+V.getElementsByName(J+0).length;
return jb=!V.getElementById(J),U.removeChild(b),c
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
}H.matches=function(b,c){
return H(b,null,null,c)
};
H.matchesSelector=function(b,c){
return 0<H(c,null,null,[b]).length
};
Pa=H.getText=function(b){
var c,e="",d=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)e+=Pa(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[d];
d++)e+=Pa(c);
return e
};
Ia=H.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Rb=H.contains=U.contains?function(b,c){
var e=9===b.nodeType?b.documentElement:b,d=c&&c.parentNode;
return b===d||!(!d||!(1===d.nodeType&&e.contains&&e.contains(d)))
}:U.compareDocumentPosition?function(b,c){
return c&&!!(b.compareDocumentPosition(c)&16)
}:function(b,c){
for(;
c=c.parentNode;
)if(c===b)return!0;

return!1
};
H.attr=function(b,c){
var e,d=Ia(b);
return d||(c=c.toLowerCase()),(e=L.attrHandle[c])?e(b):d||fd?b.getAttribute(c):(e=b.getAttributeNode(c),e?"boolean"==typeof b[c]?b[c]?c:null:e.specified?e.value:null:null)
};
L=H.selectors={
cacheLength:50,createPseudo:W,match:La,attrHandle:ed?{

}:{
href:function(b){
return b.getAttribute("href",2)
},type:function(b){
return b.getAttribute("type")
}
},find:{
ID:jb?function(b,c,e){
if("undefined"!==typeof c.getElementById&&!e)return(b=c.getElementById(b))&&b.parentNode?
[b]:[]
}:function(b,c,e){
if("undefined"!==typeof c.getElementById&&!e)return(c=c.getElementById(b))?c.id===b||"undefined"!==typeof c.getAttributeNode&&c.getAttributeNode("id").value===b?[c]:void 0:[]
},TAG:dd?function(b,c){
if("undefined"!==typeof c.getElementsByTagName)return c.getElementsByTagName(b)
}:function(b,c){
var e=c.getElementsByTagName(b);
if("*"===b){
for(var d,f=[],g=0;
d=e[g];
g++)1===d.nodeType&&f.push(d);
return f
}return e
},NAME:gd&&function(b,c){
if("undefined"!==typeof c.getElementsByName)return c.getElementsByName(name)
},
CLASS:Sb&&function(b,c,e){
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
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||H.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&H.error(b[0]),b
},PSEUDO:function(b){
var c,e;
if(La.CHILD.test(b[0]))return null;
if(b[3])b[2]=b[3];
else if(c=b[4])ad.test(c)&&(e=Ma(c,!0))&&(e=c.indexOf(")",c.length-e)-c.length)&&(c=c.slice(0,e),b[0]=b[0].slice(0,e)),b[2]=c;
return b.slice(0,3)
}
},filter:{
ID:jb?function(b){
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
var c=Zb[J][b];
return c||(c=Zb(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
return c.test(b.className||"undefined"!==typeof b.getAttribute&&b.getAttribute("class")||"")
}
},ATTR:function(b,c,e){
return function(d){
d=H.attr(d,b);
return null==d?"!="===c:c?(d+="","="===
c?d===e:"!="===c?d!==e:"^="===c?e&&0===d.indexOf(e):"*="===c?e&&-1<d.indexOf(e):"$="===c?e&&d.substr(d.length-e.length)===e:"~="===c?-1<(" "+d+" ").indexOf(e):"|="===c?d===e||d.substr(0,e.length+1)===e+"-":!1):!0
}
},CHILD:function(b,c,e,d){
return"nth"===b?function(b){
var c,f;
c=b.parentNode;
if(1===e&&0===d)return!0;
if(c){
f=0;
for(c=c.firstChild;
c&&!(1===c.nodeType&&(f++,b===c));
c=c.nextSibling);

}return f-=d,f===e||0===f%e&&0<=f/e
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
var e,d=L.pseudos[b]||L.setFilters[b.toLowerCase()]||H.error("unsupported pseudo: "+b);
return d[J]?d(c):1<d.length?(e=[b,b,"",c],L.setFilters.hasOwnProperty(b.toLowerCase())?W(function(b,e){
for(var f,x=d(b,c),n=x.length;
n--;
)f=Wb.call(b,x[n]),b[f]=!(e[f]=x[n])
}):function(b){
return d(b,0,e)
}):d
}
},pseudos:{
not:W(function(b){
var c=[],e=[],d=ib(b.replace(Ja,"$1"));

return d[J]?W(function(b,c,e,f){
f=d(b,null,f,[]);
for(var x=b.length;
x--;
)if(e=f[x])b[x]=!(c[x]=e)
}):function(b,f,x){
return c[0]=b,d(c,null,x,e),!e.pop()
}
}),has:W(function(b){
return function(c){
return 0<H(b,c).length
}
}),contains:W(function(b){
return function(c){
return-1<(c.textContent||c.innerText||Pa(c)).indexOf(b)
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
file:ta("file"),password:ta("password"),image:ta("image"),submit:Tb("submit"),reset:Tb("reset"),button:function(b){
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
kb=U.compareDocumentPosition?function(b,c){
return b===c?(va=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return va=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var e,d,f=[],g=[];
e=b.parentNode;
d=c.parentNode;
var l=e;
if(e===d)return Ka(b,c);
if(!e)return-1;
if(!d)return 1;
for(;
l;
)f.unshift(l),l=l.parentNode;
for(l=d;
l;
)g.unshift(l),l=l.parentNode;
e=f.length;
d=g.length;
for(l=0;
l<e&&l<d;
l++)if(f[l]!==g[l])return Ka(f[l],g[l]);
return l===e?Ka(b,g[l],-1):Ka(f[l],c,1)
};
[0,0].sort(kb);
Yb=!va;
H.uniqueSort=function(b){
var c,e=1;
va=Yb;
b.sort(kb);
if(va)for(;
c=b[e];
e++)c===b[e-1]&&b.splice(e--,1);

return b
};
H.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
ib=H.compile=function(b,c){
var e,d=[],f=[],l=$b[J][b];
if(!l){
c||(c=Ma(b));
for(e=c.length;
e--;
)l=gb(c[e]),l[J]?d.push(l):f.push(l);
var g=0<d.length,p=0<f.length,j=function(b,c,e,n,x){
var l,q,r=[],u=0,m="0",s=b&&[],t=null!=x,M=Oa,v=b||p&&L.find.TAG("*",x&&c.parentNode||c),D=ua+=null==M?1:Math.E;
for(t&&(Oa=c!==V&&c,cb=j.el);
null!=(x=v[m]);
m++){
if(p&&x){
for(l=0;
q=f[l];
l++)if(q(x,c,e)){
n.push(x);
break
}t&&(ua=D,cb=
++j.el)
}g&&((x=!q&&x)&&u--,b&&s.push(x))
}u+=m;
if(g&&m!==u){
for(l=0;
q=d[l];
l++)q(s,r,c,e);
if(b){
if(0<u)for(;
m--;
)!s[m]&&!r[m]&&(r[m]=$c.call(n));
r=Na(r)
}na.apply(n,r);
t&&!b&&0<r.length&&1<u+d.length&&H.uniqueSort(n)
}return t&&(ua=D,Oa=M),s
};
e=(j.el=0,g?W(j):j);
l=$b(b,e)
}return l
};
if(V.querySelectorAll){
var bc,hd=bb,id=/'|\\/g,jd=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,X=[":focus"],Qa=[":active",":focus"],Ra=U.matchesSelector||U.mozMatchesSelector||U.webkitMatchesSelector||U.oMatchesSelector||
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
bb=function(b,c,e,d,f){
if(!d&&!f&&(!X||!X.test(b))){
var l,g,p=!0,j=J;
g=c;
l=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
l=Ma(b);
(p=c.getAttribute("id"))?j=p.replace(id,"\\$&"):c.setAttribute("id",j);
j="[id='"+j+"'] ";
for(g=l.length;
g--;
)l[g]=j+l[g].join("");
g=hb.test(b)&&c.parentNode||c;
l=l.join(",")
}if(l)try{
return na.apply(e,oa.call(g.querySelectorAll(l),0)),e
}catch(r){

}finally{
p||c.removeAttribute("id")
}
}return hd(b,c,e,d,f)
};
Ra&&
(ba(function(b){
bc=Ra.call(b,"div");
try{
Ra.call(b,"[test!='']:sizzle"),Qa.push("!=",mb)
}catch(c){

}
}),Qa=RegExp(Qa.join("|")),H.matchesSelector=function(b,c){
c=c.replace(jd,"='$1']");
if(!Ia(b)&&!Qa.test(c)&&(!X||!X.test(c)))try{
var e=Ra.call(b,c);
if(e||bc||b.document&&11!==b.document.nodeType)return e
}catch(d){

}return 0<H(c,null,null,[b]).length
})
}L.pseudos.nth=L.pseudos.eq;
L.filters=Xb.prototype=L.pseudos;
L.setFilters=new Xb;
H.attr=f.attr;
f.find=H;
f.expr=H.selectors;
f.expr[":"]=f.expr.pseudos;
f.unique=
H.uniqueSort;
f.text=H.getText;
f.isXMLDoc=H.isXML;
f.contains=H.contains;
var kd=/Until$/,ld=/^(?:parents|prev(?:Until|All))/,uc=/^.[^:#\[\.,]*$/,cc=f.expr.match.needsContext,md={
children:!0,contents:!0,next:!0,prev:!0
};
f.fn.extend({
find:function(b){
var c,e,d,l,g,p,j=this;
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
c++)if(d=p.length,f.find(b,this[c],p),0<c)for(l=d;
l<p.length;
l++)for(g=
0;
g<d;
g++)if(p[g]===p[l]){
p.splice(l--,1);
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
return!!b&&("string"==typeof b?cc.test(b)?0<=f(b,this.context).index(this[0]):0<f.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var e,d=0,l=this.length,
g=[],p=cc.test(b)||"string"!=typeof b?f(b,c||this.context):0;
d<l;
d++)for(e=this[d];
e&&e.ownerDocument&&e!==c&&11!==e.nodeType;
){
if(p?-1<p.index(e):f.find.matchesSelector(e,b)){
g.push(e);
break
}e=e.parentNode
}return g=1<g.length?f.unique(g):g,this.pushStack(g,"closest",b)
},index:function(b){
return b?"string"==typeof b?f.inArray(this[0],f(b)):f.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var e="string"==typeof b?f(b,c):f.makeArray(b&&b.nodeType?
[b]:b),d=f.merge(this.get(),e);
return this.pushStack(v(e[0])||v(d[0])?d:f.unique(d))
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
return s(b,"nextSibling")
},prev:function(b){
return s(b,"previousSibling")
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
var l=f.map(this,c,e);
return kd.test(b)||
(d=e),d&&"string"==typeof d&&(l=f.filter(d,l)),l=1<this.length&&!md[b]?f.unique(l):l,1<this.length&&ld.test(b)&&(l=l.reverse()),this.pushStack(l,b,Y.call(arguments).join(","))
}
});
f.extend({
filter:function(b,c,e){
return e&&(b=":not("+b+")"),1===c.length?f.find.matchesSelector(c[0],b)?[c[0]]:[]:f.find.matches(b,c)
},dir:function(c,e,d){
var l=[];
for(c=c[e];
c&&9!==c.nodeType&&(d===b||1!==c.nodeType||!f(c).is(d));
)1===c.nodeType&&l.push(c),c=c[e];
return l
},sibling:function(b,c){
for(var e=[];
b;
b=b.nextSibling)1===
b.nodeType&&b!==c&&e.push(b);
return e
}
});
var tb="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",nd=/ jQuery\d+="(?:null|\d+)"/g,nb=/^\s+/,dc=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,ec=/<([\w:]+)/,od=/<tbody/i,pd=/<|&#?\w+;
/,qd=/<(?:script|style|link)/i,rd=/<(?:script|object|embed|option|style)/i,ob=RegExp("<(?:"+tb+")[\\s/>]","i"),ub=/^(?:checkbox|radio)$/,
fc=/checked\s*(?:[^=]|=\s*.checked.)/i,sd=/\/(java|ecma)script/i,td=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,T={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},gc=l(z),pb=gc.appendChild(z.createElement("div"));
T.optgroup=
T.option;
T.tbody=T.tfoot=T.colgroup=T.caption=T.thead;
T.th=T.td;
f.support.htmlSerialize||(T._default=[1,"X<div>","</div>"]);
f.fn.extend({
text:function(c){
return f.access(this,function(c){
return c===b?f.text(this):this.empty().append((this[0]&&this[0].ownerDocument||z).createTextNode(c))
},null,c,arguments.length)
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
if(!v(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this)
});
if(arguments.length){
var b=f.clean(arguments);
return this.pushStack(f.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!v(this[0]))return this.domManip(arguments,!1,function(b){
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
},html:function(c){
return f.access(this,function(c){
var e=this[0]||{

},d=0,l=this.length;
if(c===b)return 1===e.nodeType?e.innerHTML.replace(nd,""):b;
if("string"==typeof c&&!qd.test(c)&&(f.support.htmlSerialize||!ob.test(c))&&(f.support.leadingWhitespace||!nb.test(c))&&
!T[(ec.exec(c)||["",""])[1].toLowerCase()]){
c=c.replace(dc,"<$1></$2>");
try{
for(;
d<l;
d++)e=this[d]||{

},1===e.nodeType&&(f.cleanData(e.getElementsByTagName("*")),e.innerHTML=c);
e=0
}catch(g){

}
}e&&this.empty().append(c)
},null,c,arguments.length)
},replaceWith:function(b){
return v(this[0])?this.length?this.pushStack(f(f.isFunction(b)?b():b),"replaceWith",b):this:f.isFunction(b)?this.each(function(c){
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
},domManip:function(c,e,d){
c=[].concat.apply([],c);
var l,g,p,j=0,r=c[0],u=[],m=this.length;
if(!f.support.checkClone&&1<m&&"string"==typeof r&&fc.test(r))return this.each(function(){
f(this).domManip(c,e,d)
});
if(f.isFunction(r))return this.each(function(l){
var g=f(this);
c[0]=r.call(this,l,e?g.html():b);
g.domManip(c,e,d)
});
if(this[0]){
l=f.buildFragment(c,this,u);
p=l.fragment;

g=p.firstChild;
1===p.childNodes.length&&(p=g);
if(g){
e=e&&f.nodeName(g,"tr");
for(l=l.cacheable||m-1;
j<m;
j++)d.call(e&&f.nodeName(this[j],"table")?this[j].getElementsByTagName("tbody")[0]||this[j].appendChild(this[j].ownerDocument.createElement("tbody")):this[j],j===l?p:f.clone(p,!0,!0))
}p=g=null;
u.length&&f.each(u,function(b,c){
c.src?f.ajax?f.ajax({
url:c.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):f.error("no ajax"):f.globalEval((c.text||c.textContent||c.innerHTML||"").replace(td,
""));
c.parentNode&&c.parentNode.removeChild(c)
})
}return this
}
});
f.buildFragment=function(c,e,d){
var l,g,p,j=c[0];
return e=e||z,e=!e.nodeType&&e[0]||e,e=e.ownerDocument||e,1===c.length&&"string"==typeof j&&512>j.length&&e===z&&"<"===j.charAt(0)&&!rd.test(j)&&(f.support.checkClone||!fc.test(j))&&(f.support.html5Clone||!ob.test(j))&&(g=!0,l=f.fragments[j],p=l!==b),l||(l=e.createDocumentFragment(),f.clean(c,e,l,d),g&&(f.fragments[j]=p&&l)),{
fragment:l,cacheable:g
}
};
f.fragments={

};
f.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
f.fn[b]=function(e){
var d,l=0,g=[];
e=f(e);
var p=e.length;
d=1===this.length&&this[0].parentNode;
if((null==d||d&&11===d.nodeType&&1===d.childNodes.length)&&1===p)return e[c](this[0]),this;
for(;
l<p;
l++)d=(0<l?this.clone(!0):this).get(),f(e[l])[c](d),g=g.concat(d);
return this.pushStack(g,b,e.selector)
}
});
f.extend({
clone:function(b,c,e){
var d,l,g,j;
f.support.html5Clone||f.isXMLDoc(b)||!ob.test("<"+b.nodeName+
">")?j=b.cloneNode(!0):(pb.innerHTML=b.outerHTML,pb.removeChild(j=pb.firstChild));
if((!f.support.noCloneEvent||!f.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!f.isXMLDoc(b)){
r(b,j);
d=u(b);
l=u(j);
for(g=0;
d[g];
++g)l[g]&&r(d[g],l[g])
}if(c&&(p(b,j),e)){
d=u(b);
l=u(j);
for(g=0;
d[g];
++g)p(d[g],l[g])
}return j
},clean:function(b,c,e,d){
var g,p,j,r,u,m,s,v=c===z&&gc,D=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=z;
for(g=0;
null!=(j=b[g]);
g++)if("number"==typeof j&&(j+=""),j){
if("string"==
typeof j)if(pd.test(j)){
v=v||l(c);
m=c.createElement("div");
v.appendChild(m);
j=j.replace(dc,"<$1></$2>");
p=(ec.exec(j)||["",""])[1].toLowerCase();
r=T[p]||T._default;
u=r[0];
for(m.innerHTML=r[1]+j+r[2];
u--;
)m=m.lastChild;
if(!f.support.tbody){
u=od.test(j);
r="table"===p&&!u?m.firstChild&&m.firstChild.childNodes:"<table>"===r[1]&&!u?m.childNodes:[];
for(p=r.length-1;
0<=p;
--p)f.nodeName(r[p],"tbody")&&!r[p].childNodes.length&&r[p].parentNode.removeChild(r[p])
}!f.support.leadingWhitespace&&nb.test(j)&&m.insertBefore(c.createTextNode(nb.exec(j)[0]),
m.firstChild);
j=m.childNodes;
m.parentNode.removeChild(m)
}else j=c.createTextNode(j);
j.nodeType?D.push(j):f.merge(D,j)
}m&&(j=m=v=null);
if(!f.support.appendChecked)for(g=0;
null!=(j=D[g]);
g++)f.nodeName(j,"input")?t(j):"undefined"!=typeof j.getElementsByTagName&&f.grep(j.getElementsByTagName("input"),t);
if(e){
b=function(b){
if(!b.type||sd.test(b.type))return d?d.push(b.parentNode?b.parentNode.removeChild(b):b):e.appendChild(b)
};
for(g=0;
null!=(j=D[g]);
g++)if(!f.nodeName(j,"script")||!b(j))e.appendChild(j),
"undefined"!=typeof j.getElementsByTagName&&(s=f.grep(f.merge([],j.getElementsByTagName("script")),b),D.splice.apply(D,[g+1,0].concat(s)),g+=s.length)
}return D
},cleanData:function(b,c){
for(var e,d,l,g,p=0,j=f.expando,r=f.cache,m=f.support.deleteExpando,u=f.event.special;
null!=(l=b[p]);
p++)if(c||f.acceptData(l))if(e=(d=l[j])&&r[d]){
if(e.events)for(g in e.events)u[g]?f.event.remove(l,g):f.removeEvent(l,g,e.handle);
r[d]&&(delete r[d],m?delete l[j]:l.removeAttribute?l.removeAttribute(j):l[j]=null,f.deletedIds.push(d))
}
}
});

var Sa,ca;
f.uaMatch=function(b){
b=b.toLowerCase();
b=/(chrome)[ \/]([\w.]+)/.exec(b)||/(webkit)[ \/]([\w.]+)/.exec(b)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(b)||/(msie) ([\w.]+)/.exec(b)||0>b.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(b)||[];
return{
browser:b[1]||"",version:b[2]||"0"
}
};
Sa=f.uaMatch(zc.userAgent);
ca={

};
Sa.browser&&(ca[Sa.browser]=!0,ca.version=Sa.version);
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
var O,la,ma,qb=/alpha\([^)]*\)/i,ud=/opacity=([^)]*)/,vd=/^(top|right|bottom|left)$/,wd=/^(none|table(?!-c[ea]).+)/,hc=/^margin/,vc=RegExp("^("+Ca+")(.*)$","i"),wa=RegExp("^("+Ca+")(?!px)[a-z%]+$","i"),xd=RegExp("^([-+])=("+Ca+")","i"),Va={

},yd={
position:"absolute",
visibility:"hidden",display:"block"
},ic={
letterSpacing:0,fontWeight:400
},ea=["Top","Right","Bottom","Left"],vb=["Webkit","O","Moz","ms"],zd=f.fn.toggle;
f.fn.extend({
css:function(c,e){
return f.access(this,function(c,e,d){
return d!==b?f.style(c,e,d):f.css(c,e)
},c,e,1<arguments.length)
},show:function(){
return F(this,!0)
},hide:function(){
return F(this)
},toggle:function(b,c){
var e="boolean"==typeof b;
return f.isFunction(b)&&f.isFunction(c)?zd.apply(this,arguments):this.each(function(){
(e?b:E(this))?f(this).show():
f(this).hide()
})
}
});
f.extend({
cssHooks:{
opacity:{
get:function(b,c){
if(c){
var e=O(b,"opacity");
return""===e?"1":e
}
}
}
},cssNumber:{
fillOpacity:!0,fontWeight:!0,lineHeight:!0,opacity:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0
},cssProps:{
"float":f.support.cssFloat?"cssFloat":"styleFloat"
},style:function(c,e,d,l){
if(c&&!(3===c.nodeType||8===c.nodeType||!c.style)){
var g,p,j,r=f.camelCase(e),m=c.style;
e=f.cssProps[r]||(f.cssProps[r]=D(m,r));
j=f.cssHooks[e]||f.cssHooks[r];
if(d===b)return j&&"get"in j&&(g=j.get(c,
!1,l))!==b?g:m[e];
p=typeof d;
"string"===p&&(g=xd.exec(d))&&(d=(g[1]+1)*g[2]+parseFloat(f.css(c,e)),p="number");
if(!(null==d||"number"===p&&isNaN(d)))if("number"===p&&!f.cssNumber[r]&&(d+="px"),!j||!("set"in j)||(d=j.set(c,d,l))!==b)try{
m[e]=d
}catch(u){

}
}
},css:function(c,e,d,l){
var g,p,j,r=f.camelCase(e);
return e=f.cssProps[r]||(f.cssProps[r]=D(c.style,r)),j=f.cssHooks[e]||f.cssHooks[r],j&&"get"in j&&(g=j.get(c,!0,l)),g===b&&(g=O(c,e)),"normal"===g&&e in ic&&(g=ic[e]),d||l!==b?(p=parseFloat(g),d||
f.isNumeric(p)?p||0:g):g
},swap:function(b,c,e){
var d,f={

};
for(d in c)f[d]=b.style[d],b.style[d]=c[d];
e=e.call(b);
for(d in c)b.style[d]=f[d];
return e
}
});
c.getComputedStyle?O=function(b,e){
var d,l,g,p,j=c.getComputedStyle(b,null),r=b.style;
return j&&(d=j[e],""===d&&!f.contains(b.ownerDocument,b)&&(d=f.style(b,e)),wa.test(d)&&hc.test(e)&&(l=r.width,g=r.minWidth,p=r.maxWidth,r.minWidth=r.maxWidth=r.width=d,d=j.width,r.width=l,r.minWidth=g,r.maxWidth=p)),d
}:z.documentElement.currentStyle&&(O=function(b,
c){
var e,d,f=b.currentStyle&&b.currentStyle[c],l=b.style;
return null==f&&l&&l[c]&&(f=l[c]),wa.test(f)&&!vd.test(c)&&(e=l.left,d=b.runtimeStyle&&b.runtimeStyle.left,d&&(b.runtimeStyle.left=b.currentStyle.left),l.left="fontSize"===c?"1em":f,f=l.pixelLeft+"px",l.left=e,d&&(b.runtimeStyle.left=d)),""===f?"auto":f
});
f.each(["height","width"],function(b,c){
f.cssHooks[c]={
get:function(b,e,d){
if(e)return 0===b.offsetWidth&&wd.test(O(b,"display"))?f.swap(b,yd,function(){
return Z(b,c,d)
}):Z(b,c,d)
},set:function(b,
e,d){
return A(b,e,d?B(b,c,d,f.support.boxSizing&&"border-box"===f.css(b,"boxSizing")):0)
}
}
});
f.support.opacity||(f.cssHooks.opacity={
get:function(b,c){
return ud.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var e=b.style,d=b.currentStyle,l=f.isNumeric(c)?"alpha(opacity="+100*c+")":"",g=d&&d.filter||e.filter||"";
e.zoom=1;
if(!(1<=c&&""===f.trim(g.replace(qb,""))&&e.removeAttribute&&(e.removeAttribute("filter"),d&&!d.filter)))e.filter=
qb.test(g)?g.replace(qb,l):g+" "+l
}
});
f(function(){
f.support.reliableMarginRight||(f.cssHooks.marginRight={
get:function(b,c){
return f.swap(b,{
display:"inline-block"
},function(){
if(c)return O(b,"marginRight")
})
}
});
!f.support.pixelPosition&&f.fn.position&&f.each(["top","left"],function(b,c){
f.cssHooks[c]={
get:function(b,e){
if(e){
var d=O(b,c);
return wa.test(d)?f(b).position()[c]+"px":d
}
}
}
})
});
f.expr&&f.expr.filters&&(f.expr.filters.hidden=function(b){
return 0===b.offsetWidth&&0===b.offsetHeight||!f.support.reliableHiddenOffsets&&
"none"===(b.style&&b.style.display||O(b,"display"))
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
hc.test(b)||(f.cssHooks[b+c].set=A)
});
var Ad=/%20/g,wc=/\[\]$/,jc=/\r?\n/g,Bd=/^(?:color|date|datetime|datetime-local|email|hidden|month|number|password|range|search|tel|text|time|url|week)$/i,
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
name:c.name,value:b.replace(jc,"\r\n")
}
}):{
name:c.name,value:e.replace(jc,"\r\n")
}
}).get()
}
});

f.param=function(c,e){
var d,l=[],g=function(b,c){
c=f.isFunction(c)?c():null==c?"":c;
l[l.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
e===b&&(e=f.ajaxSettings&&f.ajaxSettings.traditional);
if(f.isArray(c)||c.jquery&&!f.isPlainObject(c))f.each(c,function(){
g(this.name,this.value)
});
else for(d in c)G(d,c[d],e,g);
return l.join("&").replace(Ad,"+")
};
var pa,ka,Dd=/#.*$/,Ed=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Fd=/^(?:GET|HEAD)$/,Gd=/^\/\//,kc=/\?/,Hd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Id=/([?&])_=[^&]*/,lc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,mc=f.fn.load,Wa={

},nc={

},oc=["*/"]+["*"];
try{
ka=yc.href
}catch(Rd){
ka=z.createElement("a"),ka.href="",ka=ka.href
}pa=lc.exec(ka.toLowerCase())||[];
f.fn.load=function(c,e,d){
if("string"!=typeof c&&mc)return mc.apply(this,arguments);
if(!this.length)return this;
var l,g,p,j=this,r=c.indexOf(" ");
return 0<=r&&(l=c.slice(r,c.length),c=c.slice(0,r)),f.isFunction(e)?(d=e,e=b):e&&"object"==typeof e&&(g="POST"),f.ajax({
url:c,type:g,dataType:"html",
data:e,complete:function(b,c){
d&&j.each(d,p||[b.responseText,c,b])
}
}).done(function(b){
p=arguments;
j.html(l?f("<div>").append(b.replace(Hd,"")).find(l):b)
}),this
};
f.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
f.fn[c]=function(b){
return this.on(c,b)
}
});
f.each(["get","post"],function(c,e){
f[e]=function(c,d,l,g){
return f.isFunction(d)&&(g=g||l,l=d,d=b),f.ajax({
type:e,url:c,data:d,success:l,dataType:g
})
}
});
f.extend({
getScript:function(c,e){
return f.get(c,
b,e,"script")
},getJSON:function(b,c,e){
return f.get(b,c,e,"json")
},ajaxSetup:function(b,c){
return c?xb(b,f.ajaxSettings):(c=b,b=f.ajaxSettings),xb(b,c),b
},ajaxSettings:{
url:ka,isLocal:/^(?:about|app|app\-storage|.+\-extension|file|res|widget):$/.test(pa[1]),global:!0,type:"GET",contentType:"application/x-www-form-urlencoded;
 charset=UTF-8",processData:!0,async:!0,accepts:{
xml:"application/xml, text/xml",html:"text/html",text:"text/plain",json:"application/json, text/javascript","*":oc
},contents:{
xml:/xml/,
html:/html/,json:/json/
},responseFields:{
xml:"responseXML",text:"responseText"
},converters:{
"* text":c.String,"text html":!0,"text json":f.parseJSON,"text xml":f.parseXML
},flatOptions:{
context:!0,url:!0
}
},ajaxPrefilter:wb(Wa),ajaxTransport:wb(nc),ajax:function(c,e){
function d(c,e,p,n){
var q,x,m,s,M,Q=e;
if(2!==F){
F=2;
r&&clearTimeout(r);
j=b;
g=n||"";
C.readyState=0<c?4:0;
if(p){
s=t;
n=C;
var S,A,B,I,L=s.contents,J=s.dataTypes,N=s.responseFields;
for(A in N)A in p&&(n[N[A]]=p[A]);
for(;
"*"===J[0];
)J.shift(),
S===b&&(S=s.mimeType||n.getResponseHeader("content-type"));
if(S)for(A in L)if(L[A]&&L[A].test(S)){
J.unshift(A);
break
}if(J[0]in p)B=J[0];
else{
for(A in p){
if(!J[0]||s.converters[A+" "+J[0]]){
B=A;
break
}I||(I=A)
}B=B||I
}s=p=B?(B!==J[0]&&J.unshift(B),p[B]):void 0
}if(200<=c&&300>c||304===c)if(t.ifModified&&(M=C.getResponseHeader("Last-Modified"),M&&(f.lastModified[l]=M),M=C.getResponseHeader("Etag"),M&&(f.etag[l]=M)),304===c)Q="notmodified",q=!0;
else{
var G;
a:{
q=t;
x=s;
var O,Q=q.dataTypes.slice();
p=Q[0];
S=
{

};
A=0;
q.dataFilter&&(x=q.dataFilter(x,q.dataType));
if(Q[1])for(G in q.converters)S[G.toLowerCase()]=q.converters[G];
for(;
m=Q[++A];
)if("*"!==m){
if("*"!==p&&p!==m){
G=S[p+" "+m]||S["* "+m];
if(!G)for(O in S)if(M=O.split(" "),M[1]===m&&(G=S[p+" "+M[0]]||S["* "+M[0]])){
!0===G?G=S[O]:!0!==S[O]&&(m=M[0],Q.splice(A--,0,m));
break
}if(!0!==G)if(G&&q["throws"])x=G(x);
else try{
x=G(x)
}catch(P){
G={
state:"parsererror",error:G?P:"No conversion from "+p+" to "+m
};
break a
}
}p=m
}G={
state:"success",data:x
}
}q=G;
Q=q.state;

x=q.data;
m=q.error;
q=!m
}else if(m=Q,!Q||c)Q="error",0>c&&(c=0);
C.status=c;
C.statusText=(e||Q)+"";
q?z.resolveWith(v,[x,Q,C]):z.rejectWith(v,[C,Q,m]);
C.statusCode(H);
H=b;
u&&D.trigger("ajax"+(q?"Success":"Error"),[C,t,q?x:m]);
E.fireWith(v,[C,Q]);
u&&(D.trigger("ajaxComplete",[C,t]),--f.active||f.event.trigger("ajaxStop"))
}
}"object"==typeof c&&(e=c,c=b);
e=e||{

};
var l,g,p,j,r,m,u,s,t=f.ajaxSetup({

},e),v=t.context||t,D=v!==t&&(v.nodeType||v instanceof f)?f(v):f.event,z=f.Deferred(),E=f.Callbacks("once memory"),
H=t.statusCode||{

},A={

},B={

},F=0,I="canceled",C={
readyState:0,setRequestHeader:function(b,c){
if(!F){
var e=b.toLowerCase();
b=B[e]=B[e]||b;
A[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===F?g:null
},getResponseHeader:function(c){
var e;
if(2===F){
if(!p)for(p={

};
e=Ed.exec(g);
)p[e[1].toLowerCase()]=e[2];
e=p[c.toLowerCase()]
}return e===b?null:e
},overrideMimeType:function(b){
return F||(t.mimeType=b),this
},abort:function(b){
return b=b||I,j&&j.abort(b),d(0,b),this
}
};
z.promise(C);
C.success=C.done;

C.error=C.fail;
C.complete=E.add;
C.statusCode=function(b){
if(b){
var c;
if(2>F)for(c in b)H[c]=[H[c],b[c]];
else c=b[C.status],C.always(c)
}return this
};
t.url=((c||t.url)+"").replace(Dd,"").replace(Gd,pa[1]+"//");
t.dataTypes=f.trim(t.dataType||"*").toLowerCase().split(fa);
null==t.crossDomain&&(m=lc.exec(t.url.toLowerCase())||!1,t.crossDomain=m&&m.join(":")+(m[3]?"":"http:"===m[1]?80:443)!==pa.join(":")+(pa[3]?"":"http:"===pa[1]?80:443));
t.data&&t.processData&&"string"!=typeof t.data&&(t.data=f.param(t.data,
t.traditional));
xa(Wa,t,e,C);
if(2===F)return C;
u=t.global;
t.type=t.type.toUpperCase();
t.hasContent=!Fd.test(t.type);
u&&0===f.active++&&f.event.trigger("ajaxStart");
if(!t.hasContent&&(t.data&&(t.url+=(kc.test(t.url)?"&":"?")+t.data,delete t.data),l=t.url,!1===t.cache)){
m=f.now();
var L=t.url.replace(Id,"$1_="+m);
t.url=L+(L===t.url?(kc.test(t.url)?"&":"?")+"_="+m:"")
}(t.data&&t.hasContent&&!1!==t.contentType||e.contentType)&&C.setRequestHeader("Content-Type",t.contentType);
t.ifModified&&(l=l||t.url,
f.lastModified[l]&&C.setRequestHeader("If-Modified-Since",f.lastModified[l]),f.etag[l]&&C.setRequestHeader("If-None-Match",f.etag[l]));
C.setRequestHeader("Accept",t.dataTypes[0]&&t.accepts[t.dataTypes[0]]?t.accepts[t.dataTypes[0]]+("*"!==t.dataTypes[0]?", "+oc+";
 q=0.01":""):t.accepts["*"]);
for(s in t.headers)C.setRequestHeader(s,t.headers[s]);
if(!t.beforeSend||!1!==t.beforeSend.call(v,C,t)&&2!==F){
I="abort";
for(s in{
success:1,error:1,complete:1
})C[s](t[s]);
if(j=xa(nc,t,e,C)){
C.readyState=1;
u&&D.trigger("ajaxSend",
[C,t]);
t.async&&0<t.timeout&&(r=setTimeout(function(){
C.abort("timeout")
},t.timeout));
try{
F=1,j.send(A,d)
}catch(J){
if(2>F)d(-1,J);
else throw J;

}
}else d(-1,"No Transport");
return C
}return C.abort()
},active:0,lastModified:{

},etag:{

}
});
var pc=[],Jd=/\?/,Ta=/(=)\?(?=&|$)|\?\?/,Kd=f.now();
f.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var b=pc.pop()||f.expando+"_"+Kd++;
return this[b]=!0,b
}
});
f.ajaxPrefilter("json jsonp",function(e,d,l){
var g,p,j,r=e.data,m=e.url,u=!1!==e.jsonp,t=u&&Ta.test(m),
s=u&&!t&&"string"==typeof r&&!(e.contentType||"").indexOf("application/x-www-form-urlencoded")&&Ta.test(r);
if("jsonp"===e.dataTypes[0]||t||s)return g=e.jsonpCallback=f.isFunction(e.jsonpCallback)?e.jsonpCallback():e.jsonpCallback,p=c[g],t?e.url=m.replace(Ta,"$1"+g):s?e.data=r.replace(Ta,"$1"+g):u&&(e.url+=(Jd.test(m)?"&":"?")+e.jsonp+"="+g),e.converters["script json"]=function(){
return j||f.error(g+" was not called"),j[0]
},e.dataTypes[0]="json",c[g]=function(){
j=arguments
},l.always(function(){
c[g]=
p;
e[g]&&(e.jsonpCallback=d.jsonpCallback,pc.push(g));
j&&f.isFunction(p)&&p(j[0]);
j=p=b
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
f.ajaxPrefilter("script",function(c){
c.cache===b&&(c.cache=!1);
c.crossDomain&&(c.type="GET",c.global=!1)
});
f.ajaxTransport("script",function(c){
if(c.crossDomain){
var e,d=
z.head||z.getElementsByTagName("head")[0]||z.documentElement;
return{
send:function(f,l){
e=z.createElement("script");
e.async="async";
c.scriptCharset&&(e.charset=c.scriptCharset);
e.src=c.url;
e.onload=e.onreadystatechange=function(c,f){
if(f||!e.readyState||/loaded|complete/.test(e.readyState))e.onload=e.onreadystatechange=null,d&&e.parentNode&&d.removeChild(e),e=b,f||l(200,"success")
};
d.insertBefore(e,d.firstChild)
},abort:function(){
e&&e.onload(0,1)
}
}
}
});
var qa,rb=c.ActiveXObject?function(){
for(var b in qa)qa[b](0,
1)
}:!1,Ld=0;
f.ajaxSettings.xhr=c.ActiveXObject?function(){
var b;
if(!(b=!this.isLocal&&yb()))a:{
try{
b=new c.ActiveXObject("Microsoft.XMLHTTP");
break a
}catch(e){

}b=void 0
}return b
}:yb;
var sb=f.ajaxSettings.xhr();
f.extend(f.support,{
ajax:!!sb,cors:!!sb&&"withCredentials"in sb
});
f.support.ajax&&f.ajaxTransport(function(e){
if(!e.crossDomain||f.support.cors){
var d;
return{
send:function(l,g){
var p,j,r=e.xhr();
e.username?r.open(e.type,e.url,e.async,e.username,e.password):r.open(e.type,e.url,e.async);
if(e.xhrFields)for(j in e.xhrFields)r[j]=
e.xhrFields[j];
e.mimeType&&r.overrideMimeType&&r.overrideMimeType(e.mimeType);
!e.crossDomain&&!l["X-Requested-With"]&&(l["X-Requested-With"]="XMLHttpRequest");
try{
for(j in l)r.setRequestHeader(j,l[j])
}catch(m){

}r.send(e.hasContent&&e.data||null);
d=function(c,l){
var j,n,m,u,t;
try{
if(d&&(l||4===r.readyState))if(d=b,p&&(r.onreadystatechange=f.noop,rb&&delete qa[p]),l)4!==r.readyState&&r.abort();
else{
j=r.status;
m=r.getAllResponseHeaders();
u={

};
(t=r.responseXML)&&t.documentElement&&(u.xml=t);
try{
u.text=
r.responseText
}catch(s){

}try{
n=r.statusText
}catch(v){
n=""
}!j&&e.isLocal&&!e.crossDomain?j=u.text?200:404:1223===j&&(j=204)
}
}catch(D){
l||g(-1,D)
}u&&g(j,n,u,m)
};
e.async?4===r.readyState?setTimeout(d,0):(p=++Ld,rb&&(qa||(qa={

},f(c).unload(rb)),qa[p]=d),r.onreadystatechange=d):d()
},abort:function(){
d&&d(0,1)
}
}
}
});
var ya,Ua,Md=/^(?:toggle|show|hide)$/,Nd=RegExp("^(?:([-+])=|)("+Ca+")([a-z%]*)$","i"),Od=/queueHooks$/,za=[function(b,c,e){
var d,l,g,p,j,r,m=this,u=b.style,t={

},s=[],v=b.nodeType&&E(b);
e.queue||
(j=f._queueHooks(b,"fx"),null==j.unqueued&&(j.unqueued=0,r=j.empty.fire,j.empty.fire=function(){
j.unqueued||r()
}),j.unqueued++,m.always(function(){
m.always(function(){
j.unqueued--;
f.queue(b,"fx").length||j.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(e.overflow=[u.overflow,u.overflowX,u.overflowY],"inline"===f.css(b,"display")&&"none"===f.css(b,"float")&&(!f.support.inlineBlockNeedsLayout||"inline"===da(b.nodeName)?u.display="inline-block":u.zoom=1));
e.overflow&&(u.overflow="hidden",
f.support.shrinkWrapBlocks||m.done(function(){
u.overflow=e.overflow[0];
u.overflowX=e.overflow[1];
u.overflowY=e.overflow[2]
}));
for(d in c)l=c[d],Md.exec(l)&&(delete c[d],l!==(v?"hide":"show")&&s.push(d));
if(l=s.length){
g=f._data(b,"fxshow")||f._data(b,"fxshow",{

});
v?f(b).show():m.done(function(){
f(b).hide()
});
m.done(function(){
var c;
f.removeData(b,"fxshow",!0);
for(c in t)f.style(b,c,t[c])
});
for(d=0;
d<l;
d++)c=s[d],p=m.createTween(c,v?g[c]:0),t[c]=g[c]||f.style(b,c),c in g||(g[c]=p.start,v&&(p.end=p.start,
p.start="width"===c||"height"===c?1:0))
}
}],ra={
"*":[function(b,c){
var e,d,l=this.createTween(b,c),g=Nd.exec(c),p=l.cur(),j=+p||0,r=1,m=20;
if(g){
e=+g[2];
d=g[3]||(f.cssNumber[b]?"":"px");
if("px"!==d&&j){
j=f.css(l.elem,b,!0)||e||1;
do r=r||".5",j/=r,f.style(l.elem,b,j+d);
while(r!==(r=l.cur()/p)&&1!==r&&--m)
}l.unit=d;
l.start=j;
l.end=g[1]?j+(g[1]+1)*e:e
}return l
}]
};
f.Animation=f.extend(Ab,{
tweener:function(b,c){
f.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var e,d=0,l=b.length;
d<l;
d++)e=b[d],ra[e]=ra[e]||
[],ra[e].unshift(c)
},prefilter:function(b,c){
c?za.unshift(b):za.push(b)
}
});
f.Tween=P;
P.prototype={
constructor:P,init:function(b,c,e,d,l,g){
this.elem=b;
this.prop=e;
this.easing=l||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=d;
this.unit=g||(f.cssNumber[e]?"":"px")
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
f.fn[c]=function(d,l,g){
return null==d||"boolean"==typeof d||!b&&f.isFunction(d)&&f.isFunction(l)?e.apply(this,arguments):this.animate(Aa(c,!0),d,l,g)
}
});
f.fn.extend({
fadeTo:function(b,c,e,d){
return this.filter(E).css("opacity",
0).show().end().animate({
opacity:c
},b,e,d)
},animate:function(b,c,e,d){
var l=f.isEmptyObject(b),g=f.speed(c,e,d);
c=function(){
var c=Ab(this,f.extend({

},b),g);
l&&c.stop(!0)
};
return l||!1===g.queue?this.each(c):this.queue(g.queue,c)
},stop:function(c,e,d){
var l=function(b){
var c=b.stop;
delete b.stop;
c(d)
};
return"string"!=typeof c&&(d=e,e=c,c=b),e&&!1!==c&&this.queue(c||"fx",[]),this.each(function(){
var b=!0,e=null!=c&&c+"queueHooks",g=f.timers,p=f._data(this);
if(e)p[e]&&p[e].stop&&l(p[e]);
else for(e in p)p[e]&&
p[e].stop&&Od.test(e)&&l(p[e]);
for(e=g.length;
e--;
)g[e].elem===this&&(null==c||g[e].queue===c)&&(g[e].anim.stop(d),b=!1,g.splice(e,1));
(b||!d)&&f.dequeue(this,c)
})
}
});
f.each({
slideDown:Aa("show"),slideUp:Aa("hide"),slideToggle:Aa("toggle"),fadeIn:{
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
b()&&f.timers.push(b)&&!Ua&&(Ua=setInterval(f.fx.tick,f.fx.interval))
};
f.fx.interval=13;
f.fx.stop=function(){
clearInterval(Ua);
Ua=null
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
var qc=/^(?:body|html)$/i;
f.fn.offset=function(c){
if(arguments.length)return c===
b?this:this.each(function(b){
f.offset.setOffset(this,c,b)
});
var e,d,l,g,p,j,r,m={
top:0,left:0
},u=this[0],t=u&&u.ownerDocument;
if(t)return(d=t.body)===u?f.offset.bodyOffset(u):(e=t.documentElement,f.contains(e,u)?("undefined"!=typeof u.getBoundingClientRect&&(m=u.getBoundingClientRect()),l=Bb(t),g=e.clientTop||d.clientTop||0,p=e.clientLeft||d.clientLeft||0,j=l.pageYOffset||e.scrollTop,r=l.pageXOffset||e.scrollLeft,{
top:m.top+j-g,left:m.left+r-p
}):m)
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
var l=f(b),g=l.offset(),p=f.css(b,"top"),j=f.css(b,"left"),r={

},m={

},u,t;
("absolute"===d||"fixed"===d)&&-1<f.inArray("auto",[p,j])?(m=l.position(),u=m.top,t=m.left):(u=parseFloat(p)||0,t=parseFloat(j)||0);
f.isFunction(c)&&(c=c.call(b,e,g));
null!=
c.top&&(r.top=c.top-g.top+u);
null!=c.left&&(r.left=c.left-g.left+t);
"using"in c?c.using.call(b,r):l.css(r)
}
};
f.fn.extend({
position:function(){
if(this[0]){
var b=this[0],c=this.offsetParent(),e=this.offset(),d=qc.test(c[0].nodeName)?{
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
b&&!qc.test(b.nodeName)&&"static"===f.css(b,"position");
)b=b.offsetParent;
return b||z.body
})
}
});
f.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(c,e){
var d=/Y/.test(e);
f.fn[c]=function(l){
return f.access(this,function(c,l,g){
var p=Bb(c);
if(g===b)return p?e in p?p[e]:p.document.documentElement[l]:c[l];
p?p.scrollTo(d?f(p).scrollLeft():g,d?g:f(p).scrollTop()):c[l]=g
},c,l,arguments.length,null)
}
});
f.each({
Height:"height",Width:"width"
},function(c,e){
f.each({
padding:"inner"+
c,content:e,"":"outer"+c
},function(d,l){
f.fn[l]=function(l,g){
var p=arguments.length&&(d||"boolean"!=typeof l),j=d||(!0===l||!0===g?"margin":"border");
return f.access(this,function(e,d,l){
var g;
return f.isWindow(e)?e.document.documentElement["client"+c]:9===e.nodeType?(g=e.documentElement,Math.max(e.body["scroll"+c],g["scroll"+c],e.body["offset"+c],g["offset"+c],g["client"+c])):l===b?f.css(e,d,l,j):f.style(e,d,l,j)
},e,p?l:b,p,null)
}
})
});
c.jQuery=c.$=f;
"function"==typeof define&&define.amd&&define.amd.jQuery&&
define("jquery",[],function(){
return f
})
})(window);

var portraitMode=!1,mobilePortraitWidth=480,mobilePortraitHeight=640,mobileLandscapeWidth=640,mobileLandscapeHeight=480,mobileWidth=portraitMode?mobilePortraitWidth:mobileLandscapeWidth,mobileHeight=portraitMode?mobilePortraitHeight:mobileLandscapeHeight,desktopWidth=640,desktopHeight=480,w,h,multiplier,destW,destH,dynamicClickableEntityDivs={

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

function adjustLayers(c){
for(i=0;
i<coreDivsToResize.length;
i++)ig.ua.mobile?($("#"+coreDivsToResize[i]).width(w),$("#"+coreDivsToResize[i]).height(h)):($("#"+coreDivsToResize[i]).width(destW),$("#"+coreDivsToResize[i]).height(destH),$("#"+coreDivsToResize[i]).css("left",c?0:w/2-destW/2));
for(key in advancedDivsToResize)try{
$("#"+key).width(w),$("#"+key).height(h),$("#"+key+"-Box").css("left",(w-advancedDivsToResize[key]["box-width"])/2),$("#"+key+"-Box").css("top",(h-advancedDivsToResize[key]["box-height"])/
2)
}catch(b){
console.log(b)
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
for(var c=navigator.userAgent.split(" "),b=0;
b<c.length;
b++)c[b].substr(0,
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
ig.ua.android&&!(4.2>parseFloat(navigator.userAgent.slice(navigator.userAgent.indexOf("Android")+8,navigator.userAgent.indexOf("Android")+11)))&&(!(0>navigator.userAgent.indexOf("GT"))&&!(0<navigator.userAgent.indexOf("Chrome"))&&!(0<navigator.userAgent.indexOf("Firefox")))&&(document.addEventListener("touchstart",function(c){
c.preventDefault();
return!1
},!1),document.addEventListener("touchmove",function(c){
c.preventDefault();
return!1
},!1),document.addEventListener("touchend",
function(c){
c.preventDefault();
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
document.ontouchmove=function(c){
window.scrollTo(0,1);
c.preventDefault()
};

function getInternetExplorerVersion(){
var c=-1;
"Microsoft Internet Explorer"==navigator.appName&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/.exec(navigator.userAgent)&&(c=parseFloat(RegExp.$1));
return c
}var ie=getInternetExplorerVersion();
function getQueryVariable(c){
for(var b=window.location.search.substring(1).split("&"),d=0;
d<b.length;
d++){
var j=b[d].split("=");
if(decodeURIComponent(j[0])==c)return decodeURIComponent(j[1])
}
}this.jukebox={

};

jukebox.Player=function(c,b){
this.id=++jukebox.__jukeboxId;
this.origin=b||null;
this.settings={

};
for(var d in this.defaults)this.settings[d]=this.defaults[d];
if("[object Object]"===Object.prototype.toString.call(c))for(var j in c)this.settings[j]=c[j];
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
var c=this,b=this.settings,d={

},j;
jukebox.Manager&&void 0!==jukebox.Manager.features&&(d=jukebox.Manager.features);
if(!0===d.html5audio){
this.context=new Audio;
this.context.src=this.resource;
if(null===this.origin){
var g=function(b){
c.__addToManager(b)
};

this.context.addEventListener("canplaythrough",g,!0);
window.setTimeout(function(){
c.context.removeEventListener("canplaythrough",g,!0);
g("timeout")
},b.timeout)
}this.context.autobuffer=!0;
this.context.preload=!0;
for(j in this.HTML5API)this[j]=this.HTML5API[j];
1<d.channels?!0===b.autoplay?this.context.autoplay=!0:void 0!==b.spritemap[b.autoplay]&&this.play(b.autoplay):1===d.channels&&void 0!==b.spritemap[b.autoplay]&&(this.backgroundMusic=b.spritemap[b.autoplay],this.backgroundMusic.started=Date.now?
Date.now():+new Date,this.play(b.autoplay));
1==d.channels&&!0!==b.canPlayBackground&&(window.addEventListener("pagehide",function(){
null!==c.isPlaying&&(c.pause(),c.__wasAutoPaused=!0)
}),window.addEventListener("pageshow",function(){
c.__wasAutoPaused&&(c.resume(),delete c._wasAutoPaused)
}))
}else if(!0===d.flashaudio){
for(j in this.FLASHAPI)this[j]=this.FLASHAPI[j];
d=["id=jukebox-flashstream-"+this.id,"autoplay="+b.autoplay,"file="+window.encodeURIComponent(this.resource)];
this.__initFlashContext(d);

!0===b.autoplay?this.play(0):b.spritemap[b.autoplay]&&this.play(b.autoplay)
}else throw"Your Browser does not support Flash Audio or HTML5 Audio.";

},__initFlashContext:function(c){
var b,d=this.settings.flashMediaElement,j,g={
flashvars:c.join("&"),quality:"high",bgcolor:"#000000",wmode:"transparent",allowscriptaccess:"always",allowfullscreen:"true"
};
if(navigator.userAgent.match(/MSIE/)){
b=document.createElement("div");
document.getElementsByTagName("body")[0].appendChild(b);
var m=document.createElement("object");

m.id="jukebox-flashstream-"+this.id;
m.setAttribute("type","application/x-shockwave-flash");
m.setAttribute("classid","clsid:d27cdb6e-ae6d-11cf-96b8-444553540000");
m.setAttribute("width","0");
m.setAttribute("height","0");
g.movie=d+"?x="+(Date.now?Date.now():+new Date);
g.flashvars=c.join("&amp;
");
for(j in g)c=document.createElement("param"),c.setAttribute("name",j),c.setAttribute("value",g[j]),m.appendChild(c);
b.outerHTML=m.outerHTML;
this.context=document.getElementById("jukebox-flashstream-"+this.id)
}else{
b=
document.createElement("embed");
b.id="jukebox-flashstream-"+this.id;
b.setAttribute("type","application/x-shockwave-flash");
b.setAttribute("width","100");
b.setAttribute("height","100");
g.play=!1;
g.loop=!1;
g.src=d+"?x="+(Date.now?Date.now():+new Date);
for(j in g)b.setAttribute(j,g[j]);
document.getElementsByTagName("body")[0].appendChild(b);
this.context=b
}
},backgroundHackForiOS:function(){
if(void 0!==this.backgroundMusic){
var c=Date.now?Date.now():+new Date;
void 0===this.backgroundMusic.started?(this.backgroundMusic.started=
c,this.setCurrentTime(this.backgroundMusic.start)):(this.backgroundMusic.lastPointer=(c-this.backgroundMusic.started)/1E3%(this.backgroundMusic.end-this.backgroundMusic.start)+this.backgroundMusic.start,this.play(this.backgroundMusic.lastPointer))
}
},play:function(c,b){
if(null!==this.isPlaying&&!0!==b)void 0!==jukebox.Manager&&jukebox.Manager.addToQueue(c,this.id);
else{
var d=this.settings.spritemap,j;
if(void 0!==d[c])j=d[c].start;
else if("number"===typeof c){
j=c;
for(var g in d)if(j>=d[g].start&&j<=
d[g].end){
c=g;
break
}
}void 0!==j&&"[object Object]"===Object.prototype.toString.call(d[c])&&(this.isPlaying=this.settings.spritemap[c],this.context.play&&this.context.play(),this.wasReady=this.setCurrentTime(j))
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
},resume:function(c){
c="number"===
typeof c?c:this.__lastPosition;
if(null!==c)return this.play(c),this.__lastPosition=null,!0;
this.context.play();
return!1
},HTML5API:{
getVolume:function(){
return this.context.volume||1
},setVolume:function(c){
this.context.volume=c;
return 1E-4>Math.abs(this.context.volume-c)?!0:!1
},getCurrentTime:function(){
return this.context.currentTime||0
},setCurrentTime:function(c){
try{
return this.context.currentTime=c,!0
}catch(b){
return!1
}
}
},FLASHAPI:{
getVolume:function(){
return this.context&&"function"===typeof this.context.getVolume?
this.context.getVolume():1
},setVolume:function(c){
return this.context&&"function"===typeof this.context.setVolume?(this.context.setVolume(c),!0):!1
},getCurrentTime:function(){
return this.context&&"function"===typeof this.context.getCurrentTime?this.context.getCurrentTime():0
},setCurrentTime:function(c){
return this.context&&"function"===typeof this.context.setCurrentTime?this.context.setCurrentTime(c):!1
}
}
};

if(void 0===this.jukebox)throw"jukebox.Manager requires jukebox.Player (Player.js) to run properly.";

jukebox.Manager=function(c){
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
for(var b in this.defaults)this.settings[b]=this.defaults[b];
if("[object Object]"===Object.prototype.toString.call(c))for(var d in c)this.settings[d]=c[d];
this.__detectFeatures();
jukebox.Manager.__initialized=!1===this.settings.useGameLoop?window.setInterval(function(){
jukebox.Manager.loop()
},20):!0
};

jukebox.Manager.prototype={
defaults:{
useFlash:!1,useGameLoop:!1
},__detectFeatures:function(){
var c=window.Audio&&new Audio;
if(c&&c.canPlayType&&!1===this.settings.useFlash){
for(var b=[{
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
d,j,g=0,m=b.length;
g<m;
g++)if(j=b[g].e,b[g].m.length&&"object"===typeof b[g].m)for(var v=0,s=b[g].m.length;
v<s;
v++)if(d=b[g].m[v],""!==c.canPlayType(d)){
this.codecs[j]=d;
break
}else this.codecs[j]||(this.codecs[j]=!1);
this.features.html5audio=!(!this.codecs.mp3&&!this.codecs.ogg&&!this.codecs.webm&&!this.codecs.wav);
this.features.channels=8;
c.volume=0.1337;
this.features.volume=!!(1E-4>Math.abs(c.volume-0.1337));
navigator.userAgent.match(/iPhone|iPod|iPad/i)&&(this.features.channels=1)
}this.features.flashaudio=
!!navigator.mimeTypes["application/x-shockwave-flash"]||!!navigator.plugins["Shockwave Flash"]||!1;
if(window.ActiveXObject)try{
new ActiveXObject("ShockwaveFlash.ShockwaveFlash.10"),this.features.flashaudio=!0
}catch(e){

}!0===this.settings.useFlash&&(this.features.flashaudio=!0);
!0===this.features.flashaudio&&!this.features.html5audio&&(this.codecs.mp3="audio/mp3",this.codecs.mpga="audio/mpeg",this.codecs.mp4="audio/mp4",this.codecs.m4a="audio/mp4",this.codecs["3gp"]="audio/3gpp",this.codecs.amr="audio/amr",
this.features.volume=!0,this.features.channels=1)
},__getPlayerById:function(c){
return this.__players&&void 0!==this.__players[c]?this.__players[c]:null
},__getClone:function(c,b){
for(var d in this.__clones){
var j=this.__clones[d];
if(null===j.isPlaying&&j.origin===c)return j
}if("[object Object]"===Object.prototype.toString.call(b)){
d={

};
for(var g in b)d[g]=b[g];
d.autoplay=!1;
g=new jukebox.Player(d,c);
g.isClone=!0;
g.wasReady=!1;
return this.__clones[g.id]=g
}return null
},loop:function(){
if(0!==this.__playersLength)if(this.__queue.length&&
this.__playersLength<this.features.channels){
var c=this.__queue[0],b=this.__getPlayerById(c.origin);
if(null!==b){
var d=this.__getClone(c.origin,b.settings);
null!==d&&(!0===this.features.volume&&(b=this.__players[c.origin])&&d.setVolume(b.getVolume()),this.add(d),d.play(c.pointer,!0))
}this.__queue.splice(0,1)
}else for(d in this.__queue.length&&1===this.features.channels&&(c=this.__queue[0],b=this.__getPlayerById(c.origin),null!==b&&b.play(c.pointer,!0),this.__queue.splice(0,1)),this.__players)c=this.__players[d],
b=c.getCurrentTime()||0,c.isPlaying&&!1===c.wasReady?c.wasReady=c.setCurrentTime(c.isPlaying.start):c.isPlaying&&!0===c.wasReady?b>c.isPlaying.end&&(!0===c.isPlaying.loop?c.play(c.isPlaying.start,!0):c.stop()):c.isClone&&null===c.isPlaying?this.remove(c):void 0!==c.backgroundMusic&&null===c.isPlaying&&b>c.backgroundMusic.end&&c.backgroundHackForiOS()
},getPlayableResource:function(c){
"[object Array]"!==Object.prototype.toString.call(c)&&(c=[c]);
for(var b=0,d=c.length;
b<d;
b++){
var j=c[b],g=j.match(/\.([^\.]*)$/)[1];

if(g&&this.codecs[g])return j
}return null
},add:function(c){
return c instanceof jukebox.Player&&void 0===this.__players[c.id]?(this.__playersLength++,this.__players[c.id]=c,!0):!1
},remove:function(c){
return c instanceof jukebox.Player&&void 0!==this.__players[c.id]?(this.__playersLength--,delete this.__players[c.id],!0):!1
},addToQueue:function(c,b){
return("string"===typeof c||"number"===typeof c)&&void 0!==this.__players[b]?(this.__queue.push({
pointer:c,origin:b
}),!0):!1
}
};

(function(){
var c=function(){
this.init()
};
c.prototype={
init:function(){
var c=this||b;
c._codecs={

};
c._howls=[];
c._muted=!1;
c._volume=1;
c._canPlayEvent="canplaythrough";
c._navigator="undefined"!==typeof window&&window.navigator?window.navigator:null;
c.masterGain=null;
c.noAudio=!1;
c.usingWebAudio=!0;
c.autoSuspend=!0;
c.ctx=null;
c.mobileAutoEnable=!0;
c._setup();
return c
},volume:function(c){
var d=this||b;
c=parseFloat(c);
d.ctx||s();
if("undefined"!==typeof c&&0<=c&&1>=c){
d._volume=c;
if(d._muted)return d;

d.usingWebAudio&&(d.masterGain.gain.value=c);
for(var g=0;
g<d._howls.length;
g++)if(!d._howls[g]._webAudio)for(var j=d._howls[g]._getSoundIds(),m=0;
m<j.length;
m++){
var t=d._howls[g]._soundById(j[m]);
t&&t._node&&(t._node.volume=t._volume*c)
}return d
}return d._volume
},mute:function(c){
var d=this||b;
d.ctx||s();
d._muted=c;
d.usingWebAudio&&(d.masterGain.gain.value=c?0:d._volume);
for(var g=0;
g<d._howls.length;
g++)if(!d._howls[g]._webAudio)for(var j=d._howls[g]._getSoundIds(),m=0;
m<j.length;
m++){
var t=d._howls[g]._soundById(j[m]);

t&&t._node&&(t._node.muted=c?!0:t._muted)
}return d
},unload:function(){
for(var c=this||b,d=c._howls.length-1;
0<=d;
d--)c._howls[d].unload();
c.usingWebAudio&&c.ctx&&"undefined"!==typeof c.ctx.close&&(c.ctx.close(),c.ctx=null,s());
return c
},codecs:function(c){
return(this||b)._codecs[c.replace(/^x-/,"")]
},_setup:function(){
var c=this||b;
c.state=c.ctx?c.ctx.state||"running":"running";
c._autoSuspend();
if(!c.usingWebAudio)if("undefined"!==typeof Audio)try{
var d=new Audio;
"undefined"===typeof d.oncanplaythrough&&
(c._canPlayEvent="canplay")
}catch(g){
c.noAudio=!0
}else c.noAudio=!0;
try{
d=new Audio,d.muted&&(c.noAudio=!0)
}catch(j){

}c.noAudio||c._setupCodecs();
return c
},_setupCodecs:function(){
var c=this||b,d=null;
try{
d="undefined"!==typeof Audio?new Audio:null
}catch(g){
return c
}if(!d||"function"!==typeof d.canPlayType)return c;
var j=d.canPlayType("audio/mpeg;
").replace(/^no$/,""),m=c._navigator&&c._navigator.userAgent.match(/OPR\/([0-6].)/g),m=m&&33>parseInt(m[0].split("/")[1],10);
c._codecs={
mp3:!(m||!j&&!d.canPlayType("audio/mp3;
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
return c
},_enableMobileAudio:function(){
var c=this||b,d=/iPhone|iPad|iPod|Android|BlackBerry|BB10|Silk|Mobi/i.test(c._navigator&&
c._navigator.userAgent),g=!!("ontouchend"in window||c._navigator&&0<c._navigator.maxTouchPoints||c._navigator&&0<c._navigator.msMaxTouchPoints);
if(!c._mobileEnabled&&c.ctx&&(d||g)){
c._mobileEnabled=!1;
!c._mobileUnloaded&&44100!==c.ctx.sampleRate&&(c._mobileUnloaded=!0,c.unload());
c._scratchBuffer=c.ctx.createBuffer(1,1,22050);
var j=function(){
var b=c.ctx.createBufferSource();
b.buffer=c._scratchBuffer;
b.connect(c.ctx.destination);
"undefined"===typeof b.start?b.noteOn(0):b.start(0);
b.onended=function(){
b.disconnect(0);

c._mobileEnabled=!0;
c.mobileAutoEnable=!1;
document.removeEventListener("touchend",j,!0)
}
};
document.addEventListener("touchend",j,!0);
return c
}
},_autoSuspend:function(){
var c=this;
if(c.autoSuspend&&c.ctx&&"undefined"!==typeof c.ctx.suspend&&b.usingWebAudio){
for(var d=0;
d<c._howls.length;
d++)if(c._howls[d]._webAudio)for(var g=0;
g<c._howls[d]._sounds.length;
g++)if(!c._howls[d]._sounds[g]._paused)return c;
c._suspendTimer&&clearTimeout(c._suspendTimer);
c._suspendTimer=setTimeout(function(){
c.autoSuspend&&
(c._suspendTimer=null,c.state="suspending",c.ctx.suspend().then(function(){
c.state="suspended";
c._resumeAfterSuspend&&(delete c._resumeAfterSuspend,c._autoResume())
}))
},3E4);
return c
}
},_autoResume:function(){
var c=this;
if(c.ctx&&"undefined"!==typeof c.ctx.resume&&b.usingWebAudio)return"running"===c.state&&c._suspendTimer?(clearTimeout(c._suspendTimer),c._suspendTimer=null):"suspended"===c.state?(c.state="resuming",c.ctx.resume().then(function(){
c.state="running";
for(var b=0;
b<c._howls.length;
b++)c._howls[b]._emit("resume")
}),
c._suspendTimer&&(clearTimeout(c._suspendTimer),c._suspendTimer=null)):"suspending"===c.state&&(c._resumeAfterSuspend=!0),c
}
};
var b=new c,d=function(b){
!b.src||0===b.src.length?console.error("An array of source files must be passed with any new Howl."):this.init(b)
};
d.prototype={
init:function(c){
var d=this;
b.ctx||s();
d._autoplay=c.autoplay||!1;
d._format="string"!==typeof c.format?c.format:[c.format];
d._html5=c.html5||!1;
d._muted=c.mute||!1;
d._loop=c.loop||!1;
d._pool=c.pool||5;
d._preload="boolean"===
typeof c.preload?c.preload:!0;
d._rate=c.rate||1;
d._sprite=c.sprite||{

};
d._src="string"!==typeof c.src?c.src:[c.src];
d._volume=void 0!==c.volume?c.volume:1;
d._duration=0;
d._state="unloaded";
d._sounds=[];
d._endTimers={

};
d._queue=[];
d._onend=c.onend?[{
fn:c.onend
}]:[];
d._onfade=c.onfade?[{
fn:c.onfade
}]:[];
d._onload=c.onload?[{
fn:c.onload
}]:[];
d._onloaderror=c.onloaderror?[{
fn:c.onloaderror
}]:[];
d._onpause=c.onpause?[{
fn:c.onpause
}]:[];
d._onplay=c.onplay?[{
fn:c.onplay
}]:[];
d._onstop=c.onstop?[{
fn:c.onstop
}]:
[];
d._onmute=c.onmute?[{
fn:c.onmute
}]:[];
d._onvolume=c.onvolume?[{
fn:c.onvolume
}]:[];
d._onrate=c.onrate?[{
fn:c.onrate
}]:[];
d._onseek=c.onseek?[{
fn:c.onseek
}]:[];
d._onresume=[];
d._webAudio=b.usingWebAudio&&!d._html5;
"undefined"!==typeof b.ctx&&b.ctx&&b.mobileAutoEnable&&b._enableMobileAudio();
b._howls.push(d);
d._autoplay&&d._queue.push({
event:"play",action:function(){
d.play()
}
});
d._preload&&d.load();
return d
},load:function(){
var c=null;
if(b.noAudio)this._emit("loaderror",null,"No audio support.");

else{
"string"===typeof this._src&&(this._src=[this._src]);
for(var d=0;
d<this._src.length;
d++){
var p,r;
if(this._format&&this._format[d])p=this._format[d];
else{
r=this._src[d];
if("string"!==typeof r){
this._emit("loaderror",null,"Non-string found in selected audio sources - ignoring.");
continue
}(p=/^data:audio\/([^;
,]+);
/i.exec(r))||(p=/\.([^.]+)$/.exec(r.split("?",1)[0]));
p&&(p=p[1].toLowerCase())
}if(b.codecs(p)){
c=this._src[d];
break
}
}if(c){
this._src=c;
this._state="loading";
"https:"===window.location.protocol&&
"http:"===c.slice(0,5)&&(this._html5=!0,this._webAudio=!1);
new j(this);
if(this._webAudio){
var u=this,t=u._src;
if(g[t])u._duration=g[t].duration,v(u);
else if(/^data:[^;
]+;
base64,/.test(t)){
c=atob(t.split(",")[1]);
d=new Uint8Array(c.length);
for(p=0;
p<c.length;
++p)d[p]=c.charCodeAt(p);
m(d.buffer,u)
}else{
var s=new XMLHttpRequest;
s.open("GET",t,!0);
s.responseType="arraybuffer";
s.onload=function(){
var b=(s.status+"")[0];
"0"!==b&&"2"!==b&&"3"!==b?u._emit("loaderror",null,"Failed loading audio file with status: "+
s.status+"."):m(s.response,u)
};
s.onerror=function(){
u._webAudio&&(u._html5=!0,u._webAudio=!1,u._sounds=[],delete g[t],u.load())
};
try{
s.send()
}catch(E){
s.onerror()
}
}
}return this
}this._emit("loaderror",null,"No codec support for selected audio sources.")
}
},play:function(c,d){
var g=this,j=null;
if("number"===typeof c)j=c,c=null;
else{
if("string"===typeof c&&"loaded"===g._state&&!g._sprite[c])return null;
if("undefined"===typeof c){
c="__default";
for(var m=0,t=0;
t<g._sounds.length;
t++)g._sounds[t]._paused&&
!g._sounds[t]._ended&&(m++,j=g._sounds[t]._id);
1===m?c=null:j=null
}
}var s=j?g._soundById(j):g._inactiveSound();
if(!s)return null;
j&&!c&&(c=s._sprite||"__default");
if("loaded"!==g._state&&!g._sprite[c])return g._queue.push({
event:"play",action:function(){
g.play(g._soundById(s._id)?s._id:void 0)
}
}),s._id;
if(j&&!s._paused)return d||setTimeout(function(){
g._emit("play",s._id)
},0),s._id;
g._webAudio&&b._autoResume();
var v=Math.max(0,0<s._seek?s._seek:g._sprite[c][0]/1E3),F=Math.max(0,(g._sprite[c][0]+g._sprite[c][1])/
1E3-v),A=1E3*F/Math.abs(s._rate);
s._paused=!1;
s._ended=!1;
s._sprite=c;
s._seek=v;
s._start=g._sprite[c][0]/1E3;
s._stop=(g._sprite[c][0]+g._sprite[c][1])/1E3;
s._loop=!(!s._loop&&!g._sprite[c][2]);
var B=s._node;
if(g._webAudio)j=function(){
g._refreshBuffer(s);
B.gain.setValueAtTime(s._muted||g._muted?0:s._volume,b.ctx.currentTime);
s._playStart=b.ctx.currentTime;
"undefined"===typeof B.bufferSource.start?s._loop?B.bufferSource.noteGrainOn(0,v,86400):B.bufferSource.noteGrainOn(0,v,F):s._loop?B.bufferSource.start(0,
v,86400):B.bufferSource.start(0,v,F);
Infinity!==A&&(g._endTimers[s._id]=setTimeout(g._ended.bind(g,s),A));
d||setTimeout(function(){
g._emit("play",s._id)
},0)
},m="running"===b.state,"loaded"===g._state&&m?j():(g.once(m?"load":"resume",j,m?s._id:null),g._clearTimer(s._id));
else{
var Z=function(){
B.currentTime=v;
B.muted=s._muted||g._muted||b._muted||B.muted;
B.volume=s._volume*b.volume();
B.playbackRate=s._rate;
setTimeout(function(){
B.play();
Infinity!==A&&(g._endTimers[s._id]=setTimeout(g._ended.bind(g,
s),A));
d||g._emit("play",s._id)
},0)
},j="loaded"===g._state&&(window&&window.ejecta||!B.readyState&&b._navigator.isCocoonJS);
if(4===B.readyState||j)Z();
else{
var da=function(){
Z();
B.removeEventListener(b._canPlayEvent,da,!1)
};
B.addEventListener(b._canPlayEvent,da,!1);
g._clearTimer(s._id)
}
}return s._id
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
var m=d._soundById(g[j]);

if(m&&!m._paused&&(m._seek=d.seek(g[j]),m._rateSeek=0,m._paused=!0,d._stopFade(g[j]),m._node))if(d._webAudio){
if(!m._node.bufferSource)break;
"undefined"===typeof m._node.bufferSource.stop?m._node.bufferSource.noteOff(0):m._node.bufferSource.stop(0);
d._cleanBuffer(m._node)
}else(!isNaN(m._node.duration)||Infinity===m._node.duration)&&m._node.pause();
c||d._emit("pause",m?m._id:null)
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
var m=d._soundById(g[j]);
if(m&&(m._seek=m._start||0,m._rateSeek=0,m._paused=!0,m._ended=!0,d._stopFade(g[j]),m._node))if(d._webAudio){
if(!m._node.bufferSource){
c||d._emit("stop",m._id);
break
}"undefined"===typeof m._node.bufferSource.stop?m._node.bufferSource.noteOff(0):m._node.bufferSource.stop(0);
d._cleanBuffer(m._node)
}else if(!isNaN(m._node.duration)||Infinity===m._node.duration)m._node.currentTime=m._start||0,m._node.pause();

m&&!c&&d._emit("stop",m._id)
}return d
},mute:function(c,d){
var g=this;
if("loaded"!==g._state)return g._queue.push({
event:"mute",action:function(){
g.mute(c,d)
}
}),g;
if("undefined"===typeof d)if("boolean"===typeof c)g._muted=c;
else return g._muted;
for(var j=g._getSoundIds(d),m=0;
m<j.length;
m++){
var s=g._soundById(j[m]);
s&&(s._muted=c,g._webAudio&&s._node?s._node.gain.setValueAtTime(c?0:s._volume,b.ctx.currentTime):s._node&&(s._node.muted=b._muted?!0:c),g._emit("mute",s._id))
}return g
},volume:function(){
var c=
this,d=arguments,g,j;
if(0===d.length)return c._volume;
1===d.length||2===d.length&&"undefined"===typeof d[1]?0<=c._getSoundIds().indexOf(d[0])?j=parseInt(d[0],10):g=parseFloat(d[0]):2<=d.length&&(g=parseFloat(d[0]),j=parseInt(d[1],10));
var m;
if("undefined"!==typeof g&&0<=g&&1>=g){
if("loaded"!==c._state)return c._queue.push({
event:"volume",action:function(){
c.volume.apply(c,d)
}
}),c;
"undefined"===typeof j&&(c._volume=g);
j=c._getSoundIds(j);
for(var s=0;
s<j.length;
s++)if(m=c._soundById(j[s]))m._volume=
g,d[2]||c._stopFade(j[s]),c._webAudio&&m._node&&!m._muted?m._node.gain.setValueAtTime(g,b.ctx.currentTime):m._node&&!m._muted&&(m._node.volume=g*b.volume()),c._emit("volume",m._id)
}else return(m=j?c._soundById(j):c._sounds[0])?m._volume:0;
return c
},fade:function(c,d,g,j){
var m=this,s=Math.abs(c-d),v=c>d?"out":"in",E=s/0.01,s=0<E?g/E:g;
4>s&&(E=Math.ceil(E/(4/s)),s=4);
if("loaded"!==m._state)return m._queue.push({
event:"fade",action:function(){
m.fade(c,d,g,j)
}
}),m;
m.volume(c,j);
for(var F=m._getSoundIds(j),
A=0;
A<F.length;
A++){
var B=m._soundById(F[A]);
if(B){
j||m._stopFade(F[A]);
if(m._webAudio&&!B._muted){
var Z=b.ctx.currentTime,da=Z+g/1E3;
B._volume=c;
B._node.gain.setValueAtTime(c,Z);
B._node.gain.linearRampToValueAtTime(d,da)
}var G=c;
B._interval=setInterval(function(b,c){
0<E&&(G+="in"===v?0.01:-0.01);
G=Math.max(0,G);
G=Math.min(1,G);
G=Math.round(100*G)/100;
m._webAudio?("undefined"===typeof j&&(m._volume=G),c._volume=G):m.volume(G,b,!0);
G===d&&(clearInterval(c._interval),c._interval=null,m.volume(G,b),
m._emit("fade",b))
}.bind(m,F[A],B),s)
}
}return m
},_stopFade:function(c){
var d=this._soundById(c);
d&&d._interval&&(this._webAudio&&d._node.gain.cancelScheduledValues(b.ctx.currentTime),clearInterval(d._interval),d._interval=null,this._emit("fade",c));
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
var c=this,d=arguments,g,j;
0===d.length?j=c._sounds[0]._id:1===d.length?0<=c._getSoundIds().indexOf(d[0])?j=parseInt(d[0],10):g=parseFloat(d[0]):2===d.length&&(g=parseFloat(d[0]),j=parseInt(d[1],10));
var m;
if("number"===typeof g){
if("loaded"!==
c._state)return c._queue.push({
event:"rate",action:function(){
c.rate.apply(c,d)
}
}),c;
"undefined"===typeof j&&(c._rate=g);
j=c._getSoundIds(j);
for(var s=0;
s<j.length;
s++)if(m=c._soundById(j[s])){
m._rateSeek=c.seek(j[s]);
m._playStart=c._webAudio?b.ctx.currentTime:m._playStart;
m._rate=g;
c._webAudio&&m._node&&m._node.bufferSource?m._node.bufferSource.playbackRate.value=g:m._node&&(m._node.playbackRate=g);
var v=c.seek(j[s]),v=1E3*((c._sprite[m._sprite][0]+c._sprite[m._sprite][1])/1E3-v)/Math.abs(m._rate);

if(c._endTimers[j[s]]||!m._paused)c._clearTimer(j[s]),c._endTimers[j[s]]=setTimeout(c._ended.bind(c,m),v);
c._emit("rate",m._id)
}
}else return(m=c._soundById(j))?m._rate:c._rate;
return c
},seek:function(){
var c=this,d=arguments,g,j;
0===d.length?j=c._sounds[0]._id:1===d.length?0<=c._getSoundIds().indexOf(d[0])?j=parseInt(d[0],10):(j=c._sounds[0]._id,g=parseFloat(d[0])):2===d.length&&(g=parseFloat(d[0]),j=parseInt(d[1],10));
if("undefined"===typeof j)return c;
if("loaded"!==c._state)return c._queue.push({
event:"seek",
action:function(){
c.seek.apply(c,d)
}
}),c;
var m=c._soundById(j);
if(m)if("number"===typeof g&&0<=g){
var s=c.playing(j);
s&&c.pause(j,!0);
m._seek=g;
m._ended=!1;
c._clearTimer(j);
s&&c.play(j,!0);
!c._webAudio&&m._node&&(m._node.currentTime=g);
c._emit("seek",j)
}else return c._webAudio?(g=c.playing(j)?b.ctx.currentTime-m._playStart:0,m._seek+((m._rateSeek?m._rateSeek-m._seek:0)+g*Math.abs(m._rate))):m._node.currentTime;
return c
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
for(var c=this._sounds,d=0;
d<c.length;
d++){
c[d]._paused||(this.stop(c[d]._id),this._emit("end",c[d]._id));
this._webAudio||(c[d]._node.src="data:audio/wav;
base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=",c[d]._node.removeEventListener("error",
c[d]._errorFn,!1),c[d]._node.removeEventListener(b._canPlayEvent,c[d]._loadFn,!1));
delete c[d]._node;
this._clearTimer(c[d]._id);
var j=b._howls.indexOf(this);
0<=j&&b._howls.splice(j,1)
}c=!0;
for(d=0;
d<b._howls.length;
d++)if(b._howls[d]._src===this._src){
c=!1;
break
}g&&c&&delete g[this._src];
b.noAudio=!1;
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
},_ended:function(c){
var d=c._sprite,d=!(!c._loop&&!this._sprite[d][2]);
this._emit("end",c._id);
!this._webAudio&&d&&this.stop(c._id,!0).play(c._id);
if(this._webAudio&&d){
this._emit("play",c._id);
c._seek=c._start||0;
c._rateSeek=0;
c._playStart=b.ctx.currentTime;
var g=1E3*(c._stop-c._start)/Math.abs(c._rate);
this._endTimers[c._id]=setTimeout(this._ended.bind(this,
c),g)
}this._webAudio&&!d&&(c._paused=!0,c._ended=!0,c._seek=c._start||0,c._rateSeek=0,this._clearTimer(c._id),this._cleanBuffer(c._node),b._autoSuspend());
!this._webAudio&&!d&&this.stop(c._id);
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
},_refreshBuffer:function(c){
c._node.bufferSource=b.ctx.createBufferSource();
c._node.bufferSource.buffer=g[this._src];
c._panner?c._node.bufferSource.connect(c._panner):c._node.bufferSource.connect(c._node);
if(c._node.bufferSource.loop=c._loop)c._node.bufferSource.loopStart=c._start||0,c._node.bufferSource.loopEnd=c._stop;
c._node.bufferSource.playbackRate.value=c._rate;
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
var c=this._parent,d=b._muted||this._muted||
this._parent._muted?0:this._volume;
c._webAudio?(this._node="undefined"===typeof b.ctx.createGain?b.ctx.createGainNode():b.ctx.createGain(),this._node.gain.setValueAtTime(d,b.ctx.currentTime),this._node.paused=!0,this._node.connect(b.masterGain)):(this._node=new Audio,this._errorFn=this._errorListener.bind(this),this._node.addEventListener("error",this._errorFn,!1),this._loadFn=this._loadListener.bind(this),this._node.addEventListener(b._canPlayEvent,this._loadFn,!1),this._node.src=c._src,this._node.preload=
"auto",this._node.volume=d*b.volume(),this._node.load());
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
var c=this._parent;
c._duration=Math.ceil(10*this._node.duration)/10;
0===Object.keys(c._sprite).length&&(c._sprite={
__default:[0,1E3*c._duration]
});
"loaded"!==c._state&&(c._state="loaded",c._emit("load"),c._loadQueue());
this._node.removeEventListener(b._canPlayEvent,this._loadFn,!1)
}
};
var g={

},m=function(c,d){
b.ctx.decodeAudioData(c,function(b){
b&&0<d._sounds.length&&(g[d._src]=b,v(d,b))
},function(){
d._emit("loaderror",null,"Decoding audio data failed.")
})
},v=function(b,
c){
c&&!b._duration&&(b._duration=c.duration);
0===Object.keys(b._sprite).length&&(b._sprite={
__default:[0,1E3*b._duration]
});
"loaded"!==b._state&&(b._state="loaded",b._emit("load"),b._loadQueue())
},s=function(){
try{
"undefined"!==typeof AudioContext?b.ctx=new AudioContext:"undefined"!==typeof webkitAudioContext?b.ctx=new webkitAudioContext:b.usingWebAudio=!1
}catch(c){
b.usingWebAudio=!1
}var d=/iP(hone|od|ad)/.test(b._navigator&&b._navigator.platform),g=b._navigator&&b._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
g=g?parseInt(g[1],10):null;
if(d&&g&&9>g&&(d=/safari/.test(b._navigator&&b._navigator.userAgent.toLowerCase()),b._navigator&&b._navigator.standalone&&!d||b._navigator&&!b._navigator.standalone&&!d))b.usingWebAudio=!1;
b.usingWebAudio&&(b.masterGain="undefined"===typeof b.ctx.createGain?b.ctx.createGainNode():b.ctx.createGain(),b.masterGain.gain.value=1,b.masterGain.connect(b.ctx.destination));
b._setup()
};
"function"===typeof define&&define.amd&&define([],function(){
return{
Howler:b,Howl:d
}
});
"undefined"!==
typeof exports&&(exports.Howler=b,exports.Howl=d);
"undefined"!==typeof window?(window.HowlerGlobal=c,window.Howler=b,window.Howl=d,window.Sound=j):"undefined"!==typeof global&&(global.HowlerGlobal=c,global.Howler=b,global.Howl=d,global.Sound=j)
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
var c=Howl.prototype.init;
Howl.prototype.init=
function(b){
this._orientation=b.orientation||[1,0,0];
this._stereo=b.stereo||null;
this._pos=b.pos||null;
this._pannerAttr={
coneInnerAngle:"undefined"!==typeof b.coneInnerAngle?b.coneInnerAngle:360,coneOuterAngle:"undefined"!==typeof b.coneOuterAngle?b.coneOuterAngle:360,coneOuterGain:"undefined"!==typeof b.coneOuterGain?b.coneOuterGain:0,distanceModel:"undefined"!==typeof b.distanceModel?b.distanceModel:"inverse",maxDistance:"undefined"!==typeof b.maxDistance?b.maxDistance:1E4,panningModel:"undefined"!==
typeof b.panningModel?b.panningModel:"HRTF",refDistance:"undefined"!==typeof b.refDistance?b.refDistance:1,rolloffFactor:"undefined"!==typeof b.rolloffFactor?b.rolloffFactor:1
};
this._onstereo=b.onstereo?[{
fn:b.onstereo
}]:[];
this._onpos=b.onpos?[{
fn:b.onpos
}]:[];
this._onorientation=b.onorientation?[{
fn:b.onorientation
}]:[];
return c.call(this,b)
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
var s="undefined"===typeof Howler.ctx.createStereoPanner?"spatial":"stereo";
if("undefined"===typeof c)if("number"===typeof b)d._stereo=b,d._pos=[b,0,0];
else return d._stereo;
for(var e=d._getSoundIds(c),l=0;
l<e.length;
l++){
var p=d._soundById(e[l]);
if(p)if("number"===typeof b)p._stereo=b,p._pos=[b,0,0],p._node&&(p._pannerAttr.panningModel="equalpower",(!p._panner||!p._panner.pan)&&j(p,s),"spatial"===s?p._panner.setPosition(b,0,0):p._panner.pan.value=b),d._emit("stereo",p._id);
else return p._stereo
}return d
};

Howl.prototype.pos=function(b,c,d,s){
var e=this;
if(!e._webAudio)return e;
if("loaded"!==e._state)return e._queue.push({
event:"pos",action:function(){
e.pos(b,c,d,s)
}
}),e;
c="number"!==typeof c?0:c;
d="number"!==typeof d?-0.5:d;
if("undefined"===typeof s)if("number"===typeof b)e._pos=[b,c,d];
else return e._pos;
for(var l=e._getSoundIds(s),p=0;
p<l.length;
p++){
var r=e._soundById(l[p]);
if(r)if("number"===typeof b)r._pos=[b,c,d],r._node&&((!r._panner||r._panner.pan)&&j(r,"spatial"),r._panner.setPosition(b,c,
d)),e._emit("pos",r._id);
else return r._pos
}return e
};
Howl.prototype.orientation=function(b,c,d,s){
var e=this;
if(!e._webAudio)return e;
if("loaded"!==e._state)return e._queue.push({
event:"orientation",action:function(){
e.orientation(b,c,d,s)
}
}),e;
c="number"!==typeof c?e._orientation[1]:c;
d="number"!==typeof d?e._orientation[2]:d;
if("undefined"===typeof s)if("number"===typeof b)e._orientation=[b,c,d];
else return e._orientation;
for(var l=e._getSoundIds(s),p=0;
p<l.length;
p++){
var r=e._soundById(l[p]);

if(r)if("number"===typeof b)r._orientation=[b,c,d],r._node&&(r._panner||(r._pos||(r._pos=e._pos||[0,0,-0.5]),j(r,"spatial")),r._panner.setOrientation(b,c,d)),e._emit("orientation",r._id);
else return r._orientation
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
for(var s=0;
s<d.length;
s++)if(b=this._soundById(d[s])){
var e=b._pannerAttr,e={
coneInnerAngle:"undefined"!==typeof c.coneInnerAngle?c.coneInnerAngle:e.coneInnerAngle,coneOuterAngle:"undefined"!==typeof c.coneOuterAngle?c.coneOuterAngle:e.coneOuterAngle,
coneOuterGain:"undefined"!==typeof c.coneOuterGain?c.coneOuterGain:e.coneOuterGain,distanceModel:"undefined"!==typeof c.distanceModel?c.distanceModel:e.distanceModel,maxDistance:"undefined"!==typeof c.maxDistance?c.maxDistance:e.maxDistance,panningModel:"undefined"!==typeof c.panningModel?c.panningModel:e.panningModel,refDistance:"undefined"!==typeof c.refDistance?c.refDistance:e.refDistance,rolloffFactor:"undefined"!==typeof c.rolloffFactor?c.rolloffFactor:e.rolloffFactor
},l=b._panner;
l?(l.coneInnerAngle=
e.coneInnerAngle,l.coneOuterAngle=e.coneOuterAngle,l.coneOuterGain=e.coneOuterGain,l.distanceModel=e.distanceModel,l.maxDistance=e.maxDistance,l.panningModel=e.panningModel,l.refDistance=e.refDistance,l.rolloffFactor=e.rolloffFactor):(b._pos||(b._pos=this._pos||[0,0,-0.5]),j(b,"spatial"))
}return this
};
var b=Sound.prototype.init;
Sound.prototype.init=function(){
var c=this._parent;
this._orientation=c._orientation;
this._stereo=c._stereo;
this._pos=c._pos;
this._pannerAttr=c._pannerAttr;
b.call(this);
this._stereo?
c.stereo(this._stereo):this._pos&&c.pos(this._pos[0],this._pos[1],this._pos[2],this._id)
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

(function(c){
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

},j=function(){
return d.apply(this instanceof g&&b?
this:b,c.concat(Array.prototype.slice.call(arguments)))
};
g.prototype=this.prototype;
j.prototype=new g;
return j
};
c.ig={
game:null,debug:null,version:"1.23",global:c,modules:{

},resources:[],ready:!1,baked:!1,nocache:"",ua:{

},prefix:c.ImpactPrefix||"",lib:"lib/",_current:null,_loadQueue:[],_waitForOnload:0,$:function(b){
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
},getImagePixels:function(b,c,d,g,j){
var m=ig.$new("canvas");
m.width=b.width;
m.height=b.height;
var t=m.getContext("2d");
ig.System.SCALE.CRISP(m,t);
var v=ig.getVendorAttribute(t,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(t,"getImageDataHD");
var E=b.width/v,F=b.height/v;
m.width=Math.ceil(E);
m.height=Math.ceil(F);
t.drawImage(b,0,0,E,F);
return 1===v?t.getImageData(c,d,g,j):t.getImageDataHD(c,d,g,j)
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
for(var d=ig._loadQueue[c],g=!0,j=0;
j<d.requires.length;
j++){
var m=d.requires[j];
ig.modules[m]?ig.modules[m].loaded||(g=!1):(g=!1,ig._loadScript(m,d.name))
}g&&d.body&&(ig._loadQueue.splice(c,1),d.loaded=!0,d.body(),b=!0,c--)
}if(b)ig._execModules();
else if(!ig.baked&&0==ig._waitForOnload&&0!=ig._loadQueue.length){
b=[];
for(c=0;
c<ig._loadQueue.length;
c++){
g=[];
m=ig._loadQueue[c].requires;
for(j=0;
j<m.length;
j++)d=ig.modules[m[j]],(!d||!d.loaded)&&g.push(m[j]);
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
c.devicePixelRatio||1;
ig.ua.viewport={
width:c.innerWidth,height:c.innerHeight
};
ig.ua.screen={
width:c.screen.availWidth*ig.ua.pixelRatio,height:c.screen.availHeight*ig.ua.pixelRatio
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
c||c.navigator.msMaxTouchPoints;
ig.ua.mobile=ig.ua.iOS||ig.ua.android||ig.ua.iOS6||ig.ua.winPhone||ig.ua.Kindle||/mobile/i.test(navigator.userAgent)
},_initDOMReady:function(){
ig.modules["dom.ready"]?ig._execModules():(ig._boot(),ig.modules["dom.ready"]={
requires:[],loaded:!1,body:null
},ig._waitForOnload++,"complete"===document.readyState?ig._DOMReady():(document.addEventListener("DOMContentLoaded",ig._DOMReady,!1),c.addEventListener("load",ig._DOMReady,!1)))
}
};
ig.normalizeVendorAttribute(c,"requestAnimationFrame");

if(c.requestAnimationFrame){
var b=1,d={

};
c.ig.setAnimation=function(g,e){
var j=b++;
d[j]=!0;
var m=function(){
d[j]&&(c.requestAnimationFrame(m,e),g())
};
c.requestAnimationFrame(m,e);
return j
};
c.ig.clearAnimation=function(b){
delete d[b]
}
}else c.ig.setAnimation=function(b){
return c.setInterval(b,1E3/60)
},c.ig.clearAnimation=function(b){
c.clearInterval(b)
};
var j=!1,g=/xyz/.test(function(){
xyz
})?/\bparent\b/:/.*/,m=0;
c.ig.Class=function(){

};
var v=function(b){
var c=this.prototype,d={

},j;
for(j in b)"function"==
typeof b[j]&&"function"==typeof c[j]&&g.test(b[j])?(d[j]=c[j],c[j]=function(b,c){
return function(){
var e=this.parent;
this.parent=d[b];
var g=c.apply(this,arguments);
this.parent=e;
return g
}
}(j,b[j])):c[j]=b[j]
};
c.ig.Class.extend=function(b){
function d(){
if(!j){
if(this.staticInstantiate){
var b=this.staticInstantiate.apply(this,arguments);
if(b)return b
}for(var c in this)"object"==typeof this[c]&&(this[c]=ig.copy(this[c]));
this.init&&this.init.apply(this,arguments)
}return this
}var l=this.prototype;
j=!0;

var p=new this;
j=!1;
for(var r in b)p[r]="function"==typeof b[r]&&"function"==typeof l[r]&&g.test(b[r])?function(b,c){
return function(){
var d=this.parent;
this.parent=l[b];
var e=c.apply(this,arguments);
this.parent=d;
return e
}
}(r,b[r]):b[r];
d.prototype=p;
d.prototype.constructor=d;
d.extend=c.ig.Class.extend;
d.inject=v;
d.classId=p.classId=++m;
return d
};
c.ImpactMixin&&ig.merge(ig,c.ImpactMixin)
})(window);
ig.baked=!0;

ig.module("impact.image").defines(function(){
ig.Image=ig.Class.extend({
data:null,width:0,height:0,loaded:!1,failed:!1,loadCallback:null,path:"",staticInstantiate:function(c){
return ig.Image.cache[c]||null
},init:function(c){
this.path=c;
this.load()
},load:function(c){
this.loaded?c&&c(this.path,!0):(!this.loaded&&ig.ready?(this.loadCallback=c||null,this.data=new Image,this.data.onload=this.onload.bind(this),this.data.onerror=this.onerror.bind(this),this.data.src=ig.prefix+this.path+ig.nocache):ig.addResource(this),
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
},resize:function(c){
var b=ig.getImagePixels(this.data,0,0,this.width,
this.height),d=this.width*c,j=this.height*c,g=ig.$new("canvas");
g.width=d;
g.height=j;
for(var m=g.getContext("2d"),v=m.getImageData(0,0,d,j),s=0;
s<j;
s++)for(var e=0;
e<d;
e++){
var l=4*(Math.floor(s/c)*this.width+Math.floor(e/c)),p=4*(s*d+e);
v.data[p]=b.data[l];
v.data[p+1]=b.data[l+1];
v.data[p+2]=b.data[l+2];
v.data[p+3]=b.data[l+3]
}m.putImageData(v,0,0);
this.data=g
},draw:function(c,b,d,j,g,m){
if(this.loaded){
var v=ig.system.scale;
g=(g?g:this.width)*v;
m=(m?m:this.height)*v;
ig.system.context.drawImage(this.data,
d?d*v:0,j?j*v:0,g,m,ig.system.getDrawPos(c),ig.system.getDrawPos(b),g,m);
ig.Image.drawCount++
}
},drawTile:function(c,b,d,j,g,m,v){
g=g?g:j;
if(this.loaded&&!(j>this.width||g>this.height)){
var s=ig.system.scale,e=Math.floor(j*s),l=Math.floor(g*s),p=m?-1:1,r=v?-1:1;
if(m||v)ig.system.context.save(),ig.system.context.scale(p,r);
ig.system.context.drawImage(this.data,Math.floor(d*j)%this.width*s,Math.floor(d*j/this.width)*g*s,e,l,ig.system.getDrawPos(c)*p-(m?e:0),ig.system.getDrawPos(b)*r-(v?l:0),e,l);
(m||
v)&&ig.system.context.restore();
ig.Image.drawCount++
}
}
});
ig.Image.drawCount=0;
ig.Image.cache={

};
ig.Image.reloadCache=function(){
for(var c in ig.Image.cache)ig.Image.cache[c].reload()
}
});
ig.baked=!0;

ig.module("impact.font").requires("impact.image").defines(function(){
ig.Font=ig.Image.extend({
widthMap:[],indices:[],firstChar:32,alpha:1,letterSpacing:1,lineSpacing:0,onload:function(c){
this._loadMetrics(this.data);
this.parent(c)
},widthForString:function(c){
if(-1!==c.indexOf("\n")){
c=c.split("\n");
for(var b=0,d=0;
d<c.length;
d++)b=Math.max(b,this._widthForLine(c[d]));
return b
}return this._widthForLine(c)
},_widthForLine:function(c){
for(var b=0,d=0;
d<c.length;
d++)b+=this.widthMap[c.charCodeAt(d)-this.firstChar]+
this.letterSpacing;
return b
},heightForString:function(c){
return c.split("\n").length*(this.height+this.lineSpacing)
},draw:function(c,b,d,j){
"string"!=typeof c&&(c=c.toString());
if(-1!==c.indexOf("\n")){
c=c.split("\n");
for(var g=this.height+this.lineSpacing,m=0;
m<c.length;
m++)this.draw(c[m],b,d+m*g,j)
}else{
if(j==ig.Font.ALIGN.RIGHT||j==ig.Font.ALIGN.CENTER)m=this._widthForLine(c),b-=j==ig.Font.ALIGN.CENTER?m/2:m;
1!==this.alpha&&(ig.system.context.globalAlpha=this.alpha);
for(m=0;
m<c.length;
m++)j=c.charCodeAt(m),
b+=this._drawChar(j-this.firstChar,b,d);
1!==this.alpha&&(ig.system.context.globalAlpha=1);
ig.Image.drawCount+=c.length
}
},_drawChar:function(c,b,d){
if(!this.loaded||0>c||c>=this.indices.length)return 0;
var j=ig.system.scale,g=this.widthMap[c]*j,m=(this.height-2)*j;
ig.system.context.drawImage(this.data,this.indices[c]*j,0,g,m,ig.system.getDrawPos(b),ig.system.getDrawPos(d),g,m);
return this.widthMap[c]+this.letterSpacing
},_loadMetrics:function(c){
this.height=c.height-1;
this.widthMap=[];
this.indices=
[];
for(var b=ig.getImagePixels(c,0,c.height-1,c.width,1),d=0,j=0,g=0;
g<c.width;
g++){
var m=4*g+3;
127<b.data[m]?j++:128>b.data[m]&&j&&(this.widthMap.push(j),this.indices.push(g-j),d++,j=0)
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
if(!ig.Sound.enabled||!window.Audio)ig.Sound.enabled=!1;
else{
for(var c=new Audio,b=0;
b<ig.Sound.use.length;
b++){
var d=ig.Sound.use[b];
if(c.canPlayType(d.mime)){
this.format=d;
break
}
}this.format||(ig.Sound.enabled=!1)
}
},load:function(c,b,d){
var j=ig.prefix+c.replace(/[^\.]+$/,this.format.ext)+ig.nocache;
if(this.clips[c]){
if(b&&this.clips[c].length<ig.Sound.channels)for(b=this.clips[c].length;
b<
ig.Sound.channels;
b++){
var g=new Audio(j);
g.load();
this.clips[c].push(g)
}return this.clips[c][0]
}var m=new Audio(j);
d&&(m.addEventListener("canplaythrough",function s(b){
m.removeEventListener("canplaythrough",s,!1);
d(c,!0,b)
},!1),m.addEventListener("error",function(b){
d(c,!1,b)
},!1));
m.preload="auto";
m.load();
this.clips[c]=[m];
if(b)for(b=1;
b<ig.Sound.channels;
b++)g=new Audio(j),g.load(),this.clips[c].push(g);
return m
},get:function(c){
c=this.clips[c];
for(var b=0,d;
d=c[b++];
)if(d.paused||d.ended)return d.ended&&
(d.currentTime=0),d;
c[0].pause();
c[0].currentTime=0;
return c[0]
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
},add:function(c,b){
if(ig.Sound.enabled){
var d=ig.soundManager.load(c instanceof ig.Sound?c.path:c,!1);
d.loop=this._loop;
d.volume=this._volume;
d.addEventListener("ended",this._endedCallbackBound,!1);
this.tracks.push(d);
b&&(this.namedTracks[b]=d);
this.currentTrack||
(this.currentTrack=d)
}
},next:function(){
this.tracks.length&&(this.stop(),this.currentIndex=this.random?Math.floor(Math.random()*this.tracks.length):(this.currentIndex+1)%this.tracks.length,this.currentTrack=this.tracks[this.currentIndex],this.play())
},pause:function(){
this.currentTrack&&this.currentTrack.pause()
},stop:function(){
this.currentTrack&&(this.currentTrack.pause(),this.currentTrack.currentTime=0)
},play:function(c){
if(c&&this.namedTracks[c])c=this.namedTracks[c],c!=this.currentTrack&&(this.stop(),
this.currentTrack=c);
else if(!this.currentTrack)return;
this.currentTrack.play()
},getLooping:function(){
return this._loop
},setLooping:function(c){
this._loop=c;
for(var b in this.tracks)this.tracks[b].loop=c
},getVolume:function(){
return this._volume
},setVolume:function(c){
this._volume=c.limit(0,1);
for(var b in this.tracks)this.tracks[b].volume=this._volume
},fadeOut:function(c){
this.currentTrack&&(clearInterval(this._fadeInterval),this.fadeTimer=new ig.Timer(c),this._fadeInterval=setInterval(this._fadeStep.bind(this),
50))
},_fadeStep:function(){
var c=this.fadeTimer.delta().map(-this.fadeTimer.target,0,1,0).limit(0,1)*this._volume;
0.01>=c?(this.stop(),this.currentTrack.volume=this._volume,clearInterval(this._fadeInterval)):this.currentTrack.volume=c
},_endedCallback:function(){
this._loop?this.play():this.next()
}
});
ig.Sound=ig.Class.extend({
path:"",volume:1,currentClip:null,multiChannel:!0,init:function(c,b){
this.path=c;
this.multiChannel=!1!==b;
this.load()
},load:function(c){
ig.Sound.enabled?ig.ready?ig.soundManager.load(this.path,
this.multiChannel,c):ig.addResource(this):c&&c(this.path,!0)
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
resources:[],gameClass:null,status:0,done:!1,_unloaded:[],_drawStatus:0,_intervalId:0,_loadCallbackBound:null,init:function(c,b){
this.gameClass=c;
this.resources=b;
this._loadCallbackBound=this._loadCallback.bind(this);
for(var d=0;
d<this.resources.length;
d++)this._unloaded.push(this.resources[d].path)
},load:function(){
ig.system.clear("#000");
if(this.resources.length){
for(var c=
0;
c<this.resources.length;
c++)this.loadResource(this.resources[c]);
this._intervalId=setInterval(this.draw.bind(this),16)
}else this.end()
},loadResource:function(c){
c.load(this._loadCallbackBound)
},end:function(){
this.done||(this.done=!0,clearInterval(this._intervalId))
},draw:function(){

},_loadCallback:function(c,b){
if(b)this._unloaded.erase(c);
else throw"Failed to load resource: "+c;
this.status=1-this._unloaded.length/this.resources.length;
0==this._unloaded.length&&setTimeout(this.end.bind(this),250)
}
})
});

ig.baked=!0;

ig.module("impact.timer").defines(function(){
ig.Timer=ig.Class.extend({
target:0,base:0,last:0,pausedAt:0,init:function(c){
this.last=this.base=ig.Timer.time;
this.target=c||0
},set:function(c){
this.target=c||0;
this.base=ig.Timer.time;
this.pausedAt=0
},reset:function(){
this.base=ig.Timer.time;
this.pausedAt=0
},tick:function(){
var c=ig.Timer.time-this.last;
this.last=ig.Timer.time;
return this.pausedAt?0:c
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
var c=Date.now();
ig.Timer.time+=Math.min((c-ig.Timer._last)/1E3,ig.Timer.maxStep)*ig.Timer.timeScale;
ig.Timer._last=c
}
});
ig.baked=!0;

ig.module("impact.system").requires("impact.timer","impact.image").defines(function(){
ig.System=ig.Class.extend({
fps:30,width:320,height:240,realWidth:320,realHeight:240,scale:1,tick:0,animationId:0,newGameClass:null,running:!1,delegate:null,clock:null,canvas:null,context:null,init:function(c,b,d,j,g){
this.fps=b;
this.clock=new ig.Timer;
this.canvas=ig.$(c);
this.resize(d,j,g);
this.context=this.canvas.getContext("2d");
this.getDrawPos=ig.System.drawMode;
1!=this.scale&&(ig.System.scaleMode=ig.System.SCALE.CRISP);

ig.System.scaleMode(this.canvas,this.context)
},resize:function(c,b,d){
this.width=c;
this.height=b;
this.scale=d||this.scale;
this.realWidth=this.width*this.scale;
this.realHeight=this.height*this.scale;
this.canvas.width=this.realWidth;
this.canvas.height=this.realHeight
},setGame:function(c){
this.running?this.newGameClass=c:this.setGameNow(c)
},setGameNow:function(c){
ig.game=new c;
ig.system.setDelegate(ig.game)
},setDelegate:function(c){
if("function"==typeof c.run)this.delegate=c,this.startRunLoop();
else throw"System.setDelegate: No run() function in object";


},stopRunLoop:function(){
ig.clearAnimation(this.animationId);
this.running=!1
},startRunLoop:function(){
this.stopRunLoop();
this.animationId=ig.setAnimation(this.run.bind(this),this.canvas);
this.running=!0
},clear:function(c){
this.context.fillStyle=c;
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
AUTHENTIC:function(c){
return Math.round(c)*this.scale
},SMOOTH:function(c){
return Math.round(c*this.scale)
},SUBPIXEL:function(c){
return c*this.scale
}
};
ig.System.drawMode=ig.System.DRAW.SMOOTH;
ig.System.SCALE={
CRISP:function(c,b){
ig.setVendorAttribute(b,"imageSmoothingEnabled",!1);
c.style.imageRendering="-moz-crisp-edges";
c.style.imageRendering="-o-crisp-edges";
c.style.imageRendering="-webkit-optimize-contrast";
c.style.imageRendering="crisp-edges";
c.style.msInterpolationMode="nearest-neighbor"
},
SMOOTH:function(c,b){
ig.setVendorAttribute(b,"imageSmoothingEnabled",!0);
c.style.imageRendering="";
c.style.msInterpolationMode=""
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
var c=this.mousewheel.bind(this);
ig.system.canvas.addEventListener("mousewheel",c,!1);
ig.system.canvas.addEventListener("DOMMouseScroll",c,!1);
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
},mousewheel:function(c){
var b=this.bindings[0<(c.wheelDelta?c.wheelDelta:-1*c.detail)?ig.KEY.MWHEEL_UP:ig.KEY.MWHEEL_DOWN];
b&&(this.actions[b]=!0,this.presses[b]=!0,this.delayedKeyup[b]=!0,c.stopPropagation(),c.preventDefault())
},mousemove:function(c){
var b=
parseInt(ig.system.canvas.offsetWidth)||ig.system.realWidth;
ig.ua.mobile&&(b=ig.system.realWidth);
var b=ig.system.scale*(b/ig.system.realWidth),d={
left:0,top:0
};
ig.system.canvas.getBoundingClientRect&&(d=ig.system.canvas.getBoundingClientRect());
c=c.touches?c.touches[0]:c;
this.mouse.x=(c.clientX-d.left)/b;
this.mouse.y=(c.clientY-d.top)/b
},contextmenu:function(c){
this.bindings[ig.KEY.MOUSE2]&&(c.stopPropagation(),c.preventDefault())
},keydown:function(c){
var b=c.target.tagName;
if(!("INPUT"==b||"TEXTAREA"==
b))if(b="keydown"==c.type?c.keyCode:2==c.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1,0>b&&window.focus(),("touchstart"==c.type||"mousedown"==c.type)&&this.mousemove(c),b=this.bindings[b])this.actions[b]=!0,this.locks[b]||(this.presses[b]=!0,this.locks[b]=!0),c.stopPropagation(),c.preventDefault()
},keyup:function(c){
var b=c.target.tagName;
if(!("INPUT"==b||"TEXTAREA"==b))if(b=this.bindings["keyup"==c.type?c.keyCode:2==c.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1])this.delayedKeyup[b]=!0,c.stopPropagation(),c.preventDefault()
},
devicemotion:function(c){
this.accel=c.accelerationIncludingGravity
},bind:function(c,b){
0>c?this.initMouse():0<c&&this.initKeyboard();
this.bindings[c]=b
},bindTouch:function(c,b){
var d=ig.$(c),j=this;
d.addEventListener("touchstart",function(c){
j.touchStart(c,b)
},!1);
d.addEventListener("touchend",function(c){
j.touchEnd(c,b)
},!1);
d.addEventListener("MSPointerDown",function(c){
j.touchStart(c,b)
},!1);
d.addEventListener("MSPointerUp",function(c){
j.touchEnd(c,b)
},!1)
},unbind:function(c){
this.delayedKeyup[this.bindings[c]]=
!0;
this.bindings[c]=null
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
},state:function(c){
return this.actions[c]
},pressed:function(c){
return this.presses[c]
},released:function(c){
return!!this.delayedKeyup[c]
},clearPressed:function(){
for(var c in this.delayedKeyup)this.actions[c]=!1,this.locks[c]=!1;
this.delayedKeyup={

};
this.presses={

}
},touchStart:function(c,b){
this.actions[b]=!0;
this.presses[b]=!0;
c.stopPropagation();
c.preventDefault();
return!1
},
touchEnd:function(c,b){
this.delayedKeyup[b]=!0;
c.stopPropagation();
c.preventDefault();
return!1
}
})
});
ig.baked=!0;

ig.module("impact.sound-handler").defines(function(){
ig.SoundHandler=ig.Class.extend({
formats:{
ogg:".ogg",mp3:".mp3"
},jukebox:null,pausePosition:null,globalMute:!1,forceMutedBgm:!1,forceMutedSfx:!1,muted:!1,bgmStarted:!1,bgmPlaying:!1,soundPlaying:!1,currentSoundPlaying:null,soundBuffer:[],voSoundLoaded:[],sfxSoundLoaded:[],SOUNDID:{

},voSoundsToLoad:[],sfxSoundsToLoad:[{
name:"staticSound",path:"media/audio/play/static"
},{
name:"openingSound",path:"media/audio/opening/opening"
},{
name:"kittyopeningSound",
path:"media/audio/opening/kittyopening"
},{
name:"click",path:"media/audio/sfx/click"
},{
name:"win",path:"media/audio/sfx/win"
},{
name:"swipe",path:"media/audio/sfx/swipe"
}],debug:!1,init:function(){
ig.ua.mobile?(this.initSfx(),this.setupJukebox()):(this.initSfx(),this.setupDesktopMusic());
this.setupWindowHandler()
},allVoSoundLoaded:function(){
if(this.voSoundLoaded.length>=this.voSoundsToLoad.length){
this.debug&&console.log("Vo ready");
for(index=0;
index<this.voSoundLoaded.length;
index++)this.voSoundLoaded[index].on("end",
function(c){
c.isPlaying=!1;
this.soundBuffer.pop()
}.bind(this,this.voSoundLoaded[index])),this.voSoundLoaded[index].on("play",function(c){
c.isPlaying=!0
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
},playSound:function(c){
if((c=this[c])&&(!this.forceMuted||!this.muted)&&!c.isPlaying)this.soundBuffer.push(c),c.play()
},stopAllAndPlaySound:function(c){
this.stopAllSounds();
this.playSound(c)
},stopAllSounds:function(){
for(index=0;
index<this.soundBuffer.length;
index++)this.soundBuffer[index].isPlaying=
!1,this.soundBuffer.splice(0,1)[0].stop()
},addSound:function(c,b,d){
var j=b+this.formats.ogg;
b+=this.formats.mp3;
this.SOUNDID[c]=c;
this[c]=d?new Howl({
src:[j,b],onload:d
}):new Howl({
src:[j,b]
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
},_muteBackgroundMusic:function(){
ig.ua.mobile?
(this.stopBackgroundMusic(),this.jukebox.player.setVolume(0)):ig.music.volume=0;
this.debug&&console.log("BGM muted");
this.bgmPlaying=!1
},_unMuteBackgroundMusic:function(){
this.bgmStarted&&(ig.ua.mobile?(this.pausePosition?this.jukebox.player.resume(this.pausePosition):this.jukebox.player.play(this.jukebox.player.settings.spritemap.music.start,!0),this.jukebox.player.setVolume(1)):ig.music.volume=0.5,this.debug&&console.log("BGM can play"),this.bgmPlaying=!0)
},focusBlurMute:function(){
this.forceMutedBgm||
this._muteBackgroundMusic();
this.forceMutedSfx||this._muteSounds()
},focusBlurUnmute:function(){
this.forceMutedBgm||this._unMuteBackgroundMusic();
this.forceMutedSfx||this._unMuteSounds()
},setForceMuted:function(c){
this.forceMuted=c
},setForceMutedBgm:function(c){
this.forceMutedBgm=c
},setForceMutedSfx:function(c){
this.forceMutedSfx=c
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
var c=function(b){
this.sfxSoundLoaded.push(this[b])
}.bind(this,this.sfxSoundsToLoad[index].name);
this.addSound(this.sfxSoundsToLoad[index].name,this.sfxSoundsToLoad[index].path,c)
}
},initVoSfx:function(){
for(index=0;
index<this.voSoundsToLoad.length;
index++){
var c=function(b){
this.voSoundLoaded.push(this[b])
}.bind(this,this.voSoundsToLoad[index].name);
this.addSound(this.voSoundsToLoad[index].name,this.voSoundsToLoad[index].path,c)
}
},setupDesktopMusic:function(){
ig.music.add("media/audio/background.*",
"background")
},setupJukebox:function(){
ig.ua.mobile&&(this.jukebox=new ig.Jukebox,this.pausePosition=this.jukebox.player.settings.spritemap.music.start)
},forceLoopBGM:function(){
if(ig.ua.winPhone&&!this.forceMutedBgm&&this.bgmPlaying&&this.jukebox&&this.jukebox.player&&this.jukebox.player.settings.spritemap.music&&this.jukebox.player.settings.spritemap.music.loop){
if(0<=this.prevTime)if(this.jukebox.player.getCurrentTime()===this.prevTime){
if(this.silentCounter||(this.silentCounter=0),this.silentCounter++,
this.jukebox.player.getCurrentTime()>=this.jukebox.player.settings.spritemap.music.end||this.silentCounter>0.001*ig.soundHandler.jukebox.player.settings.timeout*ig.system.fps)this.jukebox.player.pause(),this.jukebox.player.play(this.jukebox.player.settings.spritemap.music.start,!0),this.silentCounter=null
}else this.silentCounter=null;
this.prevTime=this.jukebox.player.getCurrentTime()
}
}
})
});

function getHiddenProp(){
var c=["webkit","moz","ms","o"];
if("hidden"in document)return"hidden";
for(var b=0;
b<c.length;
b++)if(c[b]+"Hidden"in document)return c[b]+"Hidden";
return null
}function isHidden(){
var c=getHiddenProp();
return!c?!1:document[c]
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
ig.main=function(c,b,d,j,g,m,v){
ig.system=new ig.System(c,d,j,g,m||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
ig.soundHandler=new ig.SoundHandler;
(new (v||ig.Loader)(b,ig.resources)).load()
}
});
ig.baked=!0;

ig.module("impact.animation").requires("impact.timer","impact.image").defines(function(){
ig.AnimationSheet=ig.Class.extend({
width:8,height:8,image:null,init:function(c,b,d){
this.width=b;
this.height=d;
this.image=new ig.Image(c)
}
});
ig.Animation=ig.Class.extend({
sheet:null,timer:null,sequence:[],flip:{
x:!1,y:!1
},pivot:{
x:0,y:0
},frame:0,tile:0,loopCount:0,alpha:1,angle:0,init:function(c,b,d,j){
this.sheet=c;
this.pivot={
x:c.width/2,y:c.height/2
};
this.timer=new ig.Timer;
this.frameTime=b;
this.sequence=d;

this.stop=!!j;
this.tile=this.sequence[0]
},rewind:function(){
this.timer.set();
this.frame=this.loopCount=0;
this.tile=this.sequence[0];
return this
},gotoFrame:function(c){
this.timer.set(this.frameTime*-c-1E-4);
this.update()
},gotoRandomFrame:function(){
this.gotoFrame(Math.floor(Math.random()*this.sequence.length))
},update:function(){
var c=Math.floor(this.timer.delta()/this.frameTime);
this.loopCount=Math.floor(c/this.sequence.length);
this.frame=this.stop&&0<this.loopCount?this.sequence.length-1:c%this.sequence.length;

this.tile=this.sequence[this.frame]
},draw:function(c,b){
var d=Math.max(this.sheet.width,this.sheet.height);
c>ig.system.width||b>ig.system.height||(0>c+d||0>b+d)||(1!=this.alpha&&(ig.system.context.globalAlpha=this.alpha),0==this.angle?this.sheet.image.drawTile(c,b,this.tile,this.sheet.width,this.sheet.height,this.flip.x,this.flip.y):(ig.system.context.save(),ig.system.context.translate(ig.system.getDrawPos(c+this.pivot.x),ig.system.getDrawPos(b+this.pivot.y)),ig.system.context.rotate(this.angle),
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
},init:function(c,
b,d){
this.id=++ig.Entity._lastId;
this.pos.x=this.last.x=c;
this.pos.y=this.last.y=b;
ig.merge(this,d)
},reset:function(c,b,d){
var j=this.constructor.prototype;
this.pos.x=c;
this.pos.y=b;
this.last.x=c;
this.last.y=b;
this.vel.x=j.vel.x;
this.vel.y=j.vel.y;
this.accel.x=j.accel.x;
this.accel.y=j.accel.y;
this.health=j.health;
this._killed=j._killed;
this.standing=j.standing;
this.type=j.type;
this.checkAgainst=j.checkAgainst;
this.collides=j.collides;
ig.merge(this,d)
},addAnim:function(c,b,d,j){
if(!this.animSheet)throw"No animSheet to add the animation "+
c+" to.";
b=new ig.Animation(this.animSheet,b,d,j);
this.anims[c]=b;
this.currentAnim||(this.currentAnim=b);
return b
},update:function(){
this.last.x=this.pos.x;
this.last.y=this.pos.y;
this.vel.y+=ig.game.gravity*ig.system.tick*this.gravityFactor;
this.vel.x=this.getNewVelocity(this.vel.x,this.accel.x,this.friction.x,this.maxVel.x);
this.vel.y=this.getNewVelocity(this.vel.y,this.accel.y,this.friction.y,this.maxVel.y);
var c=ig.game.collisionMap.trace(this.pos.x,this.pos.y,this.vel.x*ig.system.tick,this.vel.y*
ig.system.tick,this.size.x,this.size.y);
this.handleMovementTrace(c);
this.currentAnim&&this.currentAnim.update()
},getNewVelocity:function(c,b,d,j){
return b?(c+b*ig.system.tick).limit(-j,j):d?(b=d*ig.system.tick,0<c-b?c-b:0>c+b?c+b:0):c.limit(-j,j)
},handleMovementTrace:function(c){
this.standing=!1;
c.collision.y&&(0<this.bounciness&&Math.abs(this.vel.y)>this.minBounceVelocity?this.vel.y*=-this.bounciness:(0<this.vel.y&&(this.standing=!0),this.vel.y=0));
c.collision.x&&(this.vel.x=0<this.bounciness&&Math.abs(this.vel.x)>
this.minBounceVelocity?this.vel.x*-this.bounciness:0);
if(c.collision.slope){
var b=c.collision.slope;
if(0<this.bounciness){
var d=this.vel.x*b.nx+this.vel.y*b.ny;
this.vel.x=(this.vel.x-2*b.nx*d)*this.bounciness;
this.vel.y=(this.vel.y-2*b.ny*d)*this.bounciness
}else d=(this.vel.x*b.x+this.vel.y*b.y)/(b.x*b.x+b.y*b.y),this.vel.x=b.x*d,this.vel.y=b.y*d,b=Math.atan2(b.x,b.y),b>this.slopeStanding.min&&b<this.slopeStanding.max&&(this.standing=!0)
}this.pos=c.pos
},draw:function(){
this.currentAnim&&this.currentAnim.draw(this.pos.x-
this.offset.x-ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y)
},kill:function(){
ig.game.removeEntity(this)
},receiveDamage:function(c){
this.health-=c;
0>=this.health&&this.kill()
},touches:function(c){
return!(this.pos.x>=c.pos.x+c.size.x||this.pos.x+this.size.x<=c.pos.x||this.pos.y>=c.pos.y+c.size.y||this.pos.y+this.size.y<=c.pos.y)
},distanceTo:function(c){
var b=this.pos.x+this.size.x/2-(c.pos.x+c.size.x/2);
c=this.pos.y+this.size.y/2-(c.pos.y+c.size.y/2);
return Math.sqrt(b*b+c*c)
},angleTo:function(c){
return Math.atan2(c.pos.y+
c.size.y/2-(this.pos.y+this.size.y/2),c.pos.x+c.size.x/2-(this.pos.x+this.size.x/2))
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
ig.Entity.checkPair=function(c,b){
c.checkAgainst&b.type&&c.check(b);
b.checkAgainst&c.type&&b.check(c);
c.collides&&b.collides&&c.collides+b.collides>ig.Entity.COLLIDES.ACTIVE&&ig.Entity.solveCollision(c,b)
};
ig.Entity.solveCollision=
function(c,b){
var d=null;
if(c.collides==ig.Entity.COLLIDES.LITE||b.collides==ig.Entity.COLLIDES.FIXED)d=c;
else if(b.collides==ig.Entity.COLLIDES.LITE||c.collides==ig.Entity.COLLIDES.FIXED)d=b;
c.last.x+c.size.x>b.last.x&&c.last.x<b.last.x+b.size.x?(c.last.y<b.last.y?ig.Entity.seperateOnYAxis(c,b,d):ig.Entity.seperateOnYAxis(b,c,d),c.collideWith(b,"y"),b.collideWith(c,"y")):c.last.y+c.size.y>b.last.y&&c.last.y<b.last.y+b.size.y&&(c.last.x<b.last.x?ig.Entity.seperateOnXAxis(c,b,d):ig.Entity.seperateOnXAxis(b,
c,d),c.collideWith(b,"x"),b.collideWith(c,"x"))
};
ig.Entity.seperateOnXAxis=function(c,b,d){
var j=c.pos.x+c.size.x-b.pos.x;
d?(d.vel.x=-d.vel.x*d.bounciness+(c===d?b:c).vel.x,b=ig.game.collisionMap.trace(d.pos.x,d.pos.y,d==c?-j:j,0,d.size.x,d.size.y),d.pos.x=b.pos.x):(d=(c.vel.x-b.vel.x)/2,c.vel.x=-d,b.vel.x=d,d=ig.game.collisionMap.trace(c.pos.x,c.pos.y,-j/2,0,c.size.x,c.size.y),c.pos.x=Math.floor(d.pos.x),c=ig.game.collisionMap.trace(b.pos.x,b.pos.y,j/2,0,b.size.x,b.size.y),b.pos.x=Math.ceil(c.pos.x))
};

ig.Entity.seperateOnYAxis=function(c,b,d){
var j=c.pos.y+c.size.y-b.pos.y;
if(d){
b=c===d?b:c;
d.vel.y=-d.vel.y*d.bounciness+b.vel.y;
var g=0;
d==c&&Math.abs(d.vel.y-b.vel.y)<d.minBounceVelocity&&(d.standing=!0,g=b.vel.x*ig.system.tick);
c=ig.game.collisionMap.trace(d.pos.x,d.pos.y,g,d==c?-j:j,d.size.x,d.size.y);
d.pos.y=c.pos.y;
d.pos.x=c.pos.x
}else ig.game.gravity&&(b.standing||0<c.vel.y)?(d=ig.game.collisionMap.trace(c.pos.x,c.pos.y,0,-(c.pos.y+c.size.y-b.pos.y),c.size.x,c.size.y),c.pos.y=d.pos.y,0<c.bounciness&&
c.vel.y>c.minBounceVelocity?c.vel.y*=-c.bounciness:(c.standing=!0,c.vel.y=0)):(d=(c.vel.y-b.vel.y)/2,c.vel.y=-d,b.vel.y=d,g=b.vel.x*ig.system.tick,d=ig.game.collisionMap.trace(c.pos.x,c.pos.y,g,-j/2,c.size.x,c.size.y),c.pos.y=d.pos.y,c=ig.game.collisionMap.trace(b.pos.x,b.pos.y,0,j/2,b.size.x,b.size.y),b.pos.y=c.pos.y)
}
});
ig.baked=!0;

ig.module("impact.map").defines(function(){
ig.Map=ig.Class.extend({
tilesize:8,width:1,height:1,data:[[]],name:null,init:function(c,b){
this.tilesize=c;
this.data=b;
this.height=b.length;
this.width=b[0].length;
this.pxWidth=this.width*this.tilesize;
this.pxHeight=this.height*this.tilesize
},getTile:function(c,b){
var d=Math.floor(c/this.tilesize),j=Math.floor(b/this.tilesize);
return 0<=d&&d<this.width&&0<=j&&j<this.height?this.data[j][d]:0
},setTile:function(c,b,d){
c=Math.floor(c/this.tilesize);
b=Math.floor(b/
this.tilesize);
0<=c&&c<this.width&&0<=b&&b<this.height&&(this.data[b][c]=d)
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
},trace:function(b,c,g,m,v,s){
var e={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},l=Math.ceil(Math.max(Math.abs(g),Math.abs(m))/this.tilesize);
if(1<l)for(var p=g/l,r=m/l,u=0;
u<l&&(p||r)&&!(this._traceStep(e,
b,c,p,r,v,s,g,m,u),b=e.pos.x,c=e.pos.y,e.collision.x&&(g=p=0),e.collision.y&&(m=r=0),e.collision.slope);
u++);
else this._traceStep(e,b,c,g,m,v,s,g,m,0);
return e
},_traceStep:function(b,c,g,m,v,s,e,l,p,r){
b.pos.x+=m;
b.pos.y+=v;
var u=0;
if(m){
var t=0<m?s:0,D=0>m?this.tilesize:0,u=Math.max(Math.floor(g/this.tilesize),0),E=Math.min(Math.ceil((g+e)/this.tilesize),this.height);
m=Math.floor((b.pos.x+t)/this.tilesize);
var F=Math.floor((c+t)/this.tilesize);
if(0<r||m==F||0>F||F>=this.width)F=-1;
if(0<=m&&m<this.width)for(var A=
u;
A<E&&!(-1!=F&&(u=this.data[A][F],1<u&&u<=this.lastSlope&&this._checkTileDef(b,u,c,g,l,p,s,e,F,A)));
A++)if(u=this.data[A][m],1==u||u>this.lastSlope||1<u&&this._checkTileDef(b,u,c,g,l,p,s,e,m,A)){
if(1<u&&u<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=u;
c=b.pos.x=m*this.tilesize-t+D;
l=0;
break
}
}if(v){
t=0<v?e:0;
v=0>v?this.tilesize:0;
u=Math.max(Math.floor(b.pos.x/this.tilesize),0);
D=Math.min(Math.ceil((b.pos.x+s)/this.tilesize),this.width);
A=Math.floor((b.pos.y+t)/this.tilesize);

E=Math.floor((g+t)/this.tilesize);
if(0<r||A==E||0>E||E>=this.height)E=-1;
if(0<=A&&A<this.height)for(m=u;
m<D&&!(-1!=E&&(u=this.data[E][m],1<u&&u<=this.lastSlope&&this._checkTileDef(b,u,c,g,l,p,s,e,m,E)));
m++)if(u=this.data[A][m],1==u||u>this.lastSlope||1<u&&this._checkTileDef(b,u,c,g,l,p,s,e,m,A)){
if(1<u&&u<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=u;
b.pos.y=A*this.tilesize-t+v;
break
}
}
},_checkTileDef:function(b,c,g,m,v,s,e,l,p,r){
var u=this.tiledef[c];
if(!u)return!1;
c=(u[2]-
u[0])*this.tilesize;
var t=(u[3]-u[1])*this.tilesize,D=u[4];
e=g+v+(0>t?e:0)-(p+u[0])*this.tilesize;
l=m+s+(0<c?l:0)-(r+u[1])*this.tilesize;
if(0<c*l-t*e){
if(0>v*-t+s*c)return D;
p=Math.sqrt(c*c+t*t);
r=t/p;
p=-c/p;
var E=e*r+l*p,u=r*E,E=p*E;
if(u*u+E*E>=v*v+s*s)return D||0.5>c*(l-s)-t*(e-v);
b.pos.x=g+v-u;
b.pos.y=m+s-E;
b.collision.slope={
x:c,y:t,nx:r,ny:p
};
return!0
}return!1
}
});
var c=1/3,b=2/3;
ig.CollisionMap.defaultTileDef={
5:[0,1,1,b,!0],6:[0,b,1,c,!0],7:[0,c,1,0,!0],3:[0,1,1,0.5,!0],4:[0,0.5,1,0,!0],2:[0,
1,1,0,!0],10:[0.5,1,1,0,!0],21:[0,1,0.5,0,!0],32:[b,1,1,0,!0],43:[c,1,b,0,!0],54:[0,1,c,0,!0],27:[0,0,1,c,!0],28:[0,c,1,b,!0],29:[0,b,1,1,!0],25:[0,0,1,0.5,!0],26:[0,0.5,1,1,!0],24:[0,0,1,1,!0],11:[0,0,0.5,1,!0],22:[0.5,0,1,1,!0],33:[0,0,c,1,!0],44:[c,0,b,1,!0],55:[b,0,1,1,!0],16:[1,c,0,0,!0],17:[1,b,0,c,!0],18:[1,1,0,b,!0],14:[1,0.5,0,0,!0],15:[1,1,0,0.5,!0],13:[1,1,0,0,!0],8:[0.5,1,0,0,!0],19:[1,1,0.5,0,!0],30:[c,1,0,0,!0],41:[b,1,c,0,!0],52:[1,1,b,0,!0],38:[1,b,0,1,!0],39:[1,c,0,b,!0],40:[1,0,
0,c,!0],36:[1,0.5,0,1,!0],37:[1,0,0,0.5,!0],35:[1,0,0,1,!0],9:[1,0,0.5,1,!0],20:[0.5,0,0,1,!0],31:[1,0,b,1,!0],42:[b,0,c,1,!0],53:[c,0,0,1,!0],12:[0,0,1,0,!1],23:[1,1,0,1,!1],34:[1,0,1,1,!1],45:[0,1,0,0,!1]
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

},init:function(c,b,d){
this.parent(c,b);
this.setTileset(d)
},setTileset:function(c){
this.tilesetName=c instanceof ig.Image?c.path:c;
this.tiles=new ig.Image(this.tilesetName);
this.preRenderedChunks=null
},setScreenPos:function(c,
b){
this.scroll.x=c/this.distance;
this.scroll.y=b/this.distance
},preRenderMapToChunks:function(){
var c=this.width*this.tilesize*ig.system.scale,b=this.height*this.tilesize*ig.system.scale;
this.chunkSize=Math.min(Math.max(c,b),this.chunkSize);
var d=Math.ceil(c/this.chunkSize),j=Math.ceil(b/this.chunkSize);
this.preRenderedChunks=[];
for(var g=0;
g<j;
g++){
this.preRenderedChunks[g]=[];
for(var m=0;
m<d;
m++)this.preRenderedChunks[g][m]=this.preRenderChunk(m,g,m==d-1?c-m*this.chunkSize:this.chunkSize,g==j-1?
b-g*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(c,b,d,j){
var g=d/this.tilesize/ig.system.scale+1,m=j/this.tilesize/ig.system.scale+1,v=c*this.chunkSize/ig.system.scale%this.tilesize,s=b*this.chunkSize/ig.system.scale%this.tilesize;
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
var e=ig.$new("canvas");
e.width=d;
e.height=j;
e.retinaResolutionEnabled=!1;
j=e.getContext("2d");
ig.System.scaleMode(e,j);
d=ig.system.context;

ig.system.context=j;
for(j=0;
j<g;
j++)for(var l=0;
l<m;
l++)if(j+c<this.width&&l+b<this.height){
var p=this.data[l+b][j+c];
p&&this.tiles.drawTile(j*this.tilesize-v,l*this.tilesize-s,p-1,this.tilesize)
}ig.system.context=d;
return e
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var c=ig.system.getDrawPos(this.scroll.x),b=ig.system.getDrawPos(this.scroll.y);
if(this.repeat)var d=
this.width*this.tilesize*ig.system.scale,c=(c%d+d)%d,d=this.height*this.tilesize*ig.system.scale,b=(b%d+d)%d;
var d=Math.max(Math.floor(c/this.chunkSize),0),j=Math.max(Math.floor(b/this.chunkSize),0),g=Math.ceil((c+ig.system.realWidth)/this.chunkSize),m=Math.ceil((b+ig.system.realHeight)/this.chunkSize),v=this.preRenderedChunks[0].length,s=this.preRenderedChunks.length;
this.repeat||(g=Math.min(g,v),m=Math.min(m,s));
for(var e=0;
j<m;
j++){
for(var l=0,p=d;
p<g;
p++){
var r=this.preRenderedChunks[j%s][p%v],
u=-c+p*this.chunkSize-l,t=-b+j*this.chunkSize-e;
ig.system.context.drawImage(r,u,t);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle="#f0f",ig.system.context.strokeRect(u,t,this.chunkSize,this.chunkSize));
this.repeat&&r.width<this.chunkSize&&u+r.width<ig.system.realWidth&&(l+=this.chunkSize-r.width,g++)
}this.repeat&&r.height<this.chunkSize&&t+r.height<ig.system.realHeight&&(e+=this.chunkSize-r.height,m++)
}
},drawTiled:function(){
for(var c=0,b=null,d=(this.scroll.x/this.tilesize).toInt(),
j=(this.scroll.y/this.tilesize).toInt(),g=this.scroll.x%this.tilesize,m=this.scroll.y%this.tilesize,v=-g-this.tilesize,g=ig.system.width+this.tilesize-g,s=ig.system.height+this.tilesize-m,e=-1,m=-m-this.tilesize;
m<s;
e++,m+=this.tilesize){
var l=e+j;
if(l>=this.height||0>l){
if(!this.repeat)continue;
l=(l%this.height+this.height)%this.height
}for(var p=-1,r=v;
r<g;
p++,r+=this.tilesize){
c=p+d;
if(c>=this.width||0>c){
if(!this.repeat)continue;
c=(c%this.width+this.width)%this.width
}if(c=this.data[l][c])(b=this.anims[c-
1])?b.draw(r,m):this.tiles.drawTile(r,m,c-1,this.tilesize)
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
},loadLevel:function(c){
this.screen={
x:0,y:0
};
this.entities=[];
this.namedEntities={

};
for(var b=0;
b<c.entities.length;
b++){
var d=c.entities[b];
this.spawnEntity(d.type,d.x,d.y,d.settings)
}this.sortEntities();
this.collisionMap=ig.CollisionMap.staticNoCollision;
this.backgroundMaps=[];
for(b=0;
b<c.layer.length;
b++)if(d=c.layer[b],"collision"==d.name)this.collisionMap=new ig.CollisionMap(d.tilesize,d.data);
else{
var j=new ig.BackgroundMap(d.tilesize,d.data,d.tilesetName);
j.anims=this.backgroundAnims[d.tilesetName]||
{

};
j.repeat=d.repeat;
j.distance=d.distance;
j.foreground=!!d.foreground;
j.preRender=!!d.preRender;
j.name=d.name;
this.backgroundMaps.push(j)
}for(b=0;
b<this.entities.length;
b++)this.entities[b].ready()
},loadLevelDeferred:function(c){
this._levelToLoad=c
},getMapByName:function(c){
if("collision"==c)return this.collisionMap;
for(var b=0;
b<this.backgroundMaps.length;
b++)if(this.backgroundMaps[b].name==c)return this.backgroundMaps[b];
return null
},getEntityByName:function(c){
return this.namedEntities[c]
},getEntitiesByType:function(c){
c=
"string"===typeof c?ig.global[c]:c;
for(var b=[],d=0;
d<this.entities.length;
d++){
var j=this.entities[d];
j instanceof c&&!j._killed&&b.push(j)
}return b
},spawnEntity:function(c,b,d,j){
var g="string"===typeof c?ig.global[c]:c;
if(!g)throw"Can't spawn entity of type "+c;
c=new g(b,d,j||{

});
this.entities.push(c);
c.name&&(this.namedEntities[c.name]=c);
return c
},sortEntities:function(){
this.entities.sort(this.sortBy)
},sortEntitiesDeferred:function(){
this._doSortEntities=!0
},removeEntity:function(c){
c.name&&
delete this.namedEntities[c.name];
c._killed=!0;
c.type=ig.Entity.TYPE.NONE;
c.checkAgainst=ig.Entity.TYPE.NONE;
c.collides=ig.Entity.COLLIDES.NEVER;
this._deferredKill.push(c)
},run:function(){
this.update();
this.draw()
},update:function(){
this._levelToLoad&&(this.loadLevel(this._levelToLoad),this._levelToLoad=null);
this.updateEntities();
this.checkEntities();
for(var c=0;
c<this._deferredKill.length;
c++)this._deferredKill[c].erase(),this.entities.erase(this._deferredKill[c]);
this._deferredKill=[];
if(this._doSortEntities||
this.autoSort)this.sortEntities(),this._doSortEntities=!1;
for(var b in this.backgroundAnims){
var c=this.backgroundAnims[b],d;
for(d in c)c[d].update()
}
},updateEntities:function(){
for(var c=0;
c<this.entities.length;
c++){
var b=this.entities[c];
b._killed||b.update()
}
},draw:function(){
this.clearColor&&ig.system.clear(this.clearColor);
this._rscreen.x=ig.system.getDrawPos(this.screen.x)/ig.system.scale;
this._rscreen.y=ig.system.getDrawPos(this.screen.y)/ig.system.scale;
var c;
for(c=0;
c<this.backgroundMaps.length;
c++){
var b=
this.backgroundMaps[c];
if(b.foreground)break;
b.setScreenPos(this.screen.x,this.screen.y);
b.draw()
}this.drawEntities();
for(c;
c<this.backgroundMaps.length;
c++)b=this.backgroundMaps[c],b.setScreenPos(this.screen.x,this.screen.y),b.draw()
},drawEntities:function(){
for(var c=0;
c<this.entities.length;
c++)this.entities[c].draw()
},checkEntities:function(){
for(var c={

},b=0;
b<this.entities.length;
b++){
var d=this.entities[b];
if(!(d.type==ig.Entity.TYPE.NONE&&d.checkAgainst==ig.Entity.TYPE.NONE&&d.collides==ig.Entity.COLLIDES.NEVER))for(var j=
{

},g=Math.floor(d.pos.y/this.cellSize),m=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,v=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,s=Math.floor(d.pos.x/this.cellSize);
s<m;
s++)for(var e=g;
e<v;
e++)if(c[s])if(c[s][e]){
for(var l=c[s][e],p=0;
p<l.length;
p++)d.touches(l[p])&&!j[l[p].id]&&(j[l[p].id]=!0,ig.Entity.checkPair(d,l[p]));
l.push(d)
}else c[s][e]=[d];
else c[s]={

},c[s][e]=[d]
}
}
});
ig.Game.SORT={
Z_INDEX:function(c,b){
return c.zIndex-b.zIndex
},POS_X:function(c,b){
return c.pos.x+c.size.x-(b.pos.x+
b.size.x)
},POS_Y:function(c,b){
return c.pos.y+c.size.y-(b.pos.y+b.size.y)
}
}
});
ig.baked=!0;

ig.module("plugins.patches.patch-winsurface-input").defines(function(){
ig.WinSurfaceTablet=ig.Class.extend({
init:function(){
console.log("ontouchstart"in window);
console.log(window.navigator.msMaxTouchPoints);
ig.ua.winSurface=(window.PointerEvent||1<window.navigator.maxTouchPoints||window.navigator.pointerEnabled||window.navigator.msPointerEnabled||window.MSPointerEvent)&&!("ontouchstart"in window);
ig.ua.touchDevice="ontouchstart"in window||window.navigator.msMaxTouchPoints||ig.ua.winSurface
}
});
ig.winSurfacePatch=
new ig.WinSurfaceTablet
});
ig.baked=!0;

ig.module("plugins.splash-loader").requires("impact.loader","impact.animation").defines(function(){
ig.SplashLoader=ig.Loader.extend({
splashDesktop:new ig.Image("media/graphics/splash/desktop/cover.jpg"),splashMobile:new ig.Image("media/graphics/splash/mobile/cover.jpg"),barFrame:new ig.Image("media/graphics/game/bar_loading.png"),barFill:new ig.Image("media/graphics/game/loading.png"),init:function(c,b){
this.parent(c,b);
ig.ua.mobile&&_SETTINGS.Ad.Mobile.Preroll.Enabled&&MobileAdInGamePreroll.Initialize()
},
end:function(){
this.parent();
var c=0<=document.URL.indexOf("localhost")?500:3E3;
window.setTimeout("ig.system.setGame(MyGame)",c)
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
ig.ua.mobile?this.splashMobile.draw(0,0):this.splashDesktop.draw(0,0);
ig.system.context.font="30pt happyhell";
ig.system.context.textAlign="center";
ig.system.context.fillStyle="#000000";
var c=Math.floor(100*this._drawStatus);
ig.system.context.fillText(c+"%",325,290);
ig.system.context.fillStyle=
"#FFFFFF";
ig.system.context.fillText(c+"%",323,289);
this.barFrame.draw(199,300);
c=253*this._drawStatus;
0<c&&this.barFill.draw(207,307,0,0,c,24)
}
})
});
ig.baked=!0;

ig.module("plugins.tween").requires("impact.entity").defines(function(){
Array.prototype.indexOf||(Array.prototype.indexOf=function(c){
for(var b=0;
b<this.length;
++b)if(this[b]===c)return b;
return-1
});
ig.Entity.prototype.tweens=[];
ig.Entity.prototype._preTweenUpdate=ig.Entity.prototype.update;
ig.Entity.prototype.update=function(){
this._preTweenUpdate();
if(0<this.tweens.length){
for(var c=[],b=0;
b<this.tweens.length;
b++)this.tweens[b].update(),this.tweens[b].complete||c.push(this.tweens[b]);
this.tweens=
c
}
};
ig.Entity.prototype.tween=function(c,b,d){
c=new ig.Tween(this,c,b,d);
this.tweens.push(c);
return c
};
ig.Entity.prototype.pauseTweens=function(){
for(var c=0;
c<this.tweens.length;
c++)this.tweens[c].pause()
};
ig.Entity.prototype.resumeTweens=function(){
for(var c=0;
c<this.tweens.length;
c++)this.tweens[c].resume()
};
ig.Entity.prototype.stopTweens=function(c){
for(var b=0;
b<this.tweens.length;
b++)this.tweens[b].stop(c)
};
ig.Tween=function(c,b,d,j){
var g={

},m={

},v={

},s=0,e=!1,l=!1,p=!1;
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
s=0;
-1==c.tweens.indexOf(this)&&c.tweens.push(this);
l=!0;
e=new ig.Timer;
for(var d in b)this.initEnd(d,b,m);
for(d in m)this.initStart(d,m,c,g),this.initDelta(d,v,c,m)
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
var b=(e.delta()+s)/this.duration,b=1<b?1:b,d=this.easing(b);
for(property in v)this.propUpdate(property,c,g,v,d);
if(1<=b){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
p&&p.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in g)this.propSet(property,g,c);
s=0;
e.reset();
-1!=this.loopNum&&this.loopNum--
}else if(this.loop==ig.Tween.Loop.Reverse){
b={

};
d={

};
ig.merge(b,m);
ig.merge(d,g);
ig.merge(g,b);
ig.merge(m,d);
for(property in m)this.initDelta(property,v,c,m);
s=0;
e.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
s+=e.delta()
};
this.resume=function(){
this.paused=
!1;
e.reset()
};
this.stop=function(b){
b&&(this.loop=this.complete=this.paused=!1,s+=d,this.update());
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
ig.Tween.Easing.Linear.EaseNone=function(c){
return c
};
ig.Tween.Easing.Quadratic.EaseIn=function(c){
return c*c
};
ig.Tween.Easing.Quadratic.EaseOut=function(c){
return-c*(c-2)
};
ig.Tween.Easing.Quadratic.EaseInOut=
function(c){
return 1>(c*=2)?0.5*c*c:-0.5*(--c*(c-2)-1)
};
ig.Tween.Easing.Cubic.EaseIn=function(c){
return c*c*c
};
ig.Tween.Easing.Cubic.EaseOut=function(c){
return--c*c*c+1
};
ig.Tween.Easing.Cubic.EaseInOut=function(c){
return 1>(c*=2)?0.5*c*c*c:0.5*((c-=2)*c*c+2)
};
ig.Tween.Easing.Quartic.EaseIn=function(c){
return c*c*c*c
};
ig.Tween.Easing.Quartic.EaseOut=function(c){
return-(--c*c*c*c-1)
};
ig.Tween.Easing.Quartic.EaseInOut=function(c){
return 1>(c*=2)?0.5*c*c*c*c:-0.5*((c-=2)*c*c*c-2)
};
ig.Tween.Easing.Quintic.EaseIn=
function(c){
return c*c*c*c*c
};
ig.Tween.Easing.Quintic.EaseOut=function(c){
return(c-=1)*c*c*c*c+1
};
ig.Tween.Easing.Quintic.EaseInOut=function(c){
return 1>(c*=2)?0.5*c*c*c*c*c:0.5*((c-=2)*c*c*c*c+2)
};
ig.Tween.Easing.Sinusoidal.EaseIn=function(c){
return-Math.cos(c*Math.PI/2)+1
};
ig.Tween.Easing.Sinusoidal.EaseOut=function(c){
return Math.sin(c*Math.PI/2)
};
ig.Tween.Easing.Sinusoidal.EaseInOut=function(c){
return-0.5*(Math.cos(Math.PI*c)-1)
};
ig.Tween.Easing.Exponential.EaseIn=function(c){
return 0==c?0:Math.pow(2,
10*(c-1))
};
ig.Tween.Easing.Exponential.EaseOut=function(c){
return 1==c?1:-Math.pow(2,-10*c)+1
};
ig.Tween.Easing.Exponential.EaseInOut=function(c){
return 0==c?0:1==c?1:1>(c*=2)?0.5*Math.pow(2,10*(c-1)):0.5*(-Math.pow(2,-10*(c-1))+2)
};
ig.Tween.Easing.Circular.EaseIn=function(c){
return-(Math.sqrt(1-c*c)-1)
};
ig.Tween.Easing.Circular.EaseOut=function(c){
return Math.sqrt(1- --c*c)
};
ig.Tween.Easing.Circular.EaseInOut=function(c){
return 1>(c/=0.5)?-0.5*(Math.sqrt(1-c*c)-1):0.5*(Math.sqrt(1-(c-=2)*c)+1)
};
ig.Tween.Easing.Elastic.EaseIn=
function(c){
var b,d=0.1,j=0.4;
if(0==c)return 0;
if(1==c)return 1;
j||(j=0.3);
!d||1>d?(d=1,b=j/4):b=j/(2*Math.PI)*Math.asin(1/d);
return-(d*Math.pow(2,10*(c-=1))*Math.sin(2*(c-b)*Math.PI/j))
};
ig.Tween.Easing.Elastic.EaseOut=function(c){
var b,d=0.1,j=0.4;
if(0==c)return 0;
if(1==c)return 1;
j||(j=0.3);
!d||1>d?(d=1,b=j/4):b=j/(2*Math.PI)*Math.asin(1/d);
return d*Math.pow(2,-10*c)*Math.sin(2*(c-b)*Math.PI/j)+1
};
ig.Tween.Easing.Elastic.EaseInOut=function(c){
var b,d=0.1,j=0.4;
if(0==c)return 0;
if(1==c)return 1;

j||(j=0.3);
!d||1>d?(d=1,b=j/4):b=j/(2*Math.PI)*Math.asin(1/d);
return 1>(c*=2)?-0.5*d*Math.pow(2,10*(c-=1))*Math.sin(2*(c-b)*Math.PI/j):0.5*d*Math.pow(2,-10*(c-=1))*Math.sin(2*(c-b)*Math.PI/j)+1
};
ig.Tween.Easing.Back.EaseIn=function(c){
return c*c*(2.70158*c-1.70158)
};
ig.Tween.Easing.Back.EaseOut=function(c){
return(c-=1)*c*(2.70158*c+1.70158)+1
};
ig.Tween.Easing.Back.EaseInOut=function(c){
return 1>(c*=2)?0.5*c*c*(3.5949095*c-2.5949095):0.5*((c-=2)*c*(3.5949095*c+2.5949095)+2)
};
ig.Tween.Easing.Bounce.EaseIn=
function(c){
return 1-ig.Tween.Easing.Bounce.EaseOut(1-c)
};
ig.Tween.Easing.Bounce.EaseOut=function(c){
return(c/=1)<1/2.75?7.5625*c*c:c<2/2.75?7.5625*(c-=1.5/2.75)*c+0.75:c<2.5/2.75?7.5625*(c-=2.25/2.75)*c+0.9375:7.5625*(c-=2.625/2.75)*c+0.984375
};
ig.Tween.Easing.Bounce.EaseInOut=function(c){
return 0.5>c?0.5*ig.Tween.Easing.Bounce.EaseIn(2*c):0.5*ig.Tween.Easing.Bounce.EaseOut(2*c-1)+0.5
}
});
ig.baked=!0;

ig.module("plugins.url-parameters").defines(function(){
ig.UrlParameters=ig.Class.extend({
init:function(){
switch(getQueryVariable("iphone")){
case "true":ig.ua.iPhone=!0,console.log("iPhone mode")
}var c=getQueryVariable("webview");
if(c)switch(c){
case "true":ig.ua.is_uiwebview=!0,console.log("webview mode")
}if(c=getQueryVariable("debug"))switch(c){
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
resources:["media/audio/background.mp3","media/audio/background.ogg"],autoplay:!1,spritemap:{
music:{
start:0,end:11,loop:!0
}
},timeout:1E3
})
}
})
});
ig.baked=!0;

ig.module("plugins.director").requires("impact.impact").defines(function(){
ig.Director=ig.Class.extend({
init:function(c,b){
this.game=c;
this.levels=[];
this.currentLevel=0;
this.append(b)
},loadLevel:function(c){
for(key in dynamicClickableEntityDivs)ig.game.hideOverlay([key]);
this.currentLevel=c;
this.game.loadLevel(this.levels[c]);
return!0
},loadLevelWithoutEntities:function(c){
this.currentLevel=c;
this.game.loadLevelWithoutEntities(this.levels[c]);
return!0
},append:function(c){
newLevels=[];
return"object"===
typeof c?(c.constructor===[].constructor?newLevels=c:newLevels[0]=c,this.levels=this.levels.concat(newLevels),!0):!1
},nextLevel:function(){
return this.currentLevel+1<this.levels.length?this.loadLevel(this.currentLevel+1):!1
},previousLevel:function(){
return 0<=this.currentLevel-1?this.loadLevel(this.currentLevel-1):!1
},jumpTo:function(c){
var b=null;
for(i=0;
i<this.levels.length;
i++)this.levels[i]==c&&(b=i);
return 0<=b?this.loadLevel(b):!1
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
},isSet:function(c){
return null!==this.get(c)
},initUnset:function(c,b){
null===this.get(c)&&this.set(c,b)
},get:function(c){
if(!this.isCapable())return null;
try{
return JSON.parse(localStorage.getItem(c))
}catch(b){
return window.localStorage.getItem(c)
}
},
getInt:function(c){
return~~this.get(c)
},getFloat:function(c){
return parseFloat(this.get(c))
},getBool:function(c){
return!!this.get(c)
},key:function(c){
return this.isCapable()?window.localStorage.key(c):null
},set:function(c,b){
if(!this.isCapable())return null;
try{
window.localStorage.setItem(c,JSON.stringify(b))
}catch(d){
console.log(d)
}
},setHighest:function(c,b){
b>this.getFloat(c)&&this.set(c,b)
},remove:function(c){
if(!this.isCapable())return null;
window.localStorage.removeItem(c)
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
},init:function(c,b,d){
this.parent(c,b,d);
this._offset.x=this.offset.x;
this._offset.y=this.offset.y;
this._size.x=this.size.x;
this._size.y=this.size.y;
this.setScale(this.scale.x,this.scale.y)
},draw:function(){
var c=ig.system.context;
c.save();
c.translate(ig.system.getDrawPos(this.pos.x.round()-this.offset.x-ig.game.screen.x),ig.system.getDrawPos(this.pos.y.round()-
this.offset.y-ig.game.screen.y));
c.scale(this._scale.x,this._scale.y);
this.currentAnim&&this.currentAnim.draw(0,0);
c.restore()
},setScale:function(c,b){
var d=this.size.x,j=this.size.y;
this.scale.x=c||this.scale.x;
this.scale.y=b||this.scale.y;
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
ig.baked=!0;
ig.module("plugins.animation-scaling").requires("impact.animation").defines(function(){
ig.Animation.inject({
scale:{
x:1,y:1
},draw:function(c,b){
var d=ig.system.scale;
ig.system.context.save();
var j=c+this.sheet.width/2,g=b+this.sheet.height/2;
ig.system.context.translate(j*d,g*d);
ig.system.context.scale(this.scale.x,this.scale.y);
ig.system.context.translate(-j*d,-g*d);
this.parent(c,b);
ig.system.context.restore()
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
},splash:new ig.Image("branding/splash1.png"),init:function(c,b,d){
this.parent(c,b,d);
320>=ig.system.width?(this.size.x=320,this.size.y=200):(this.size.x=480,this.size.y=240);
this.pos.x=(ig.system.width-this.size.x)/2;
this.pos.y=-this.size.y-200;

this.endPosY=(ig.system.height-this.size.y)/2;
c=this.tween({
pos:{
y:this.endPosY
}
},0.5,{
easing:ig.Tween.Easing.Bounce.EaseIn
});
b=this.tween({

},2.5,{
onComplete:function(){
ig.game.director.loadLevel(ig.game.director.currentLevel)
}
});
c.chain(b);
c.start();
this.currentAnim=this.anims.idle
},createClickableLayer:function(){
console.log("Build clickable layer");
this.checkClickableLayer("branding-splash",_SETTINGS.Branding.Logo.Link,_SETTINGS.Branding.Logo.NewWindow)
},doesClickableLayerExist:function(c){
for(k in dynamicClickableEntityDivs)if(k==
c)return!0;
return!1
},checkClickableLayer:function(c,b,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(c)?(ig.game.showOverlay([c]),$("#"+c).find("[href]").attr("href",b)):this.createClickableOutboundLayer(c,b,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(c,b,d,j){
var g=ig.$new("div");
g.id=c;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var m=window.innerHeight/mobileHeight,v=window.innerWidth/
mobileWidth;
$("#"+g.id).css("left",this.pos.x*v);
$("#"+g.id).css("top",this.pos.y*m);
$("#"+g.id).css("width",this.size.x*v);
$("#"+g.id).css("height",this.size.y*m)
}else m=w/2-destW/2,v=h/2-destH/2,console.log(m,v),$("#"+g.id).css("left",m+this.pos.x*multiplier),$("#"+g.id).css("top",v+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
j?$("#"+g.id).html("<a target='_blank' href='"+b+"'><img style='width:100%;
height:100%' src='"+
d+"'></a>"):$("#"+g.id).html("<a href='"+b+"'><img style='width:100%;
height:100%' src='"+d+"'></a>");
dynamicClickableEntityDivs[c]={

};
dynamicClickableEntityDivs[c].width=this.size.x*multiplier;
dynamicClickableEntityDivs[c].height=this.size.y*multiplier;
dynamicClickableEntityDivs[c].entity_pos_x=this.pos.x;
dynamicClickableEntityDivs[c].entity_pos_y=this.pos.y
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
},_wmDrawBox:!0,_wmBoxColor:"rgba(0, 0, 255, 0.7)",init:function(c,b,d){
this.parent(c,b,d);
if(d)switch(console.log("settings found ... using that div layer name"),c=d.div_layer_name,console.log("settings.centralize:",d.centralize),d.centralize){
case "true":console.log("centralize true");
centralize=!0;
break;
case "false":console.log("centralize false");

centralize=!1;
break;
default:console.log("default ... centralize false"),centralize=!1
}else c="branding-logo",centralize=!1;
if("undefined"==typeof wm){
if(_SETTINGS.Branding.Logo.Enabled)try{
ig.game.spawnEntity(EntityBrandingLogo,this.pos.x,this.pos.y,{
div_layer_name:c,centralize:centralize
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
},zIndex:10001,init:function(c,b,d){
this.parent(c,b,d);
"undefined"==typeof wm&&(_SETTINGS.Branding.Logo.Enabled?(this.size.x=_SETTINGS.Branding.Logo.Width,this.size.y=_SETTINGS.Branding.Logo.Height,d&&d.centralize&&(this.pos.x=ig.system.width/
2-this.size.x/2,console.log("centralize true ... centering branded logo ..."))):this.kill());
this.anims.idle=new ig.Animation(this.logo,0,[0],!0);
this.currentAnim=this.anims.idle;
d?(console.log("branding settings found ... using that div layer name"),c=d.div_layer_name):c="branding-logo";
_SETTINGS.Branding.Logo.LinkEnabled&&(console.log("logo link enabled"),this.checkClickableLayer(c,_SETTINGS.Branding.Logo.Link,_SETTINGS.Branding.Logo.NewWindow));
console.log("branding logo spawed ...")
},doesClickableLayerExist:function(c){
for(k in dynamicClickableEntityDivs)if(k==
c)return!0;
return!1
},checkClickableLayer:function(c,b,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(c)?(ig.game.showOverlay([c]),$("#"+c).find("[href]").attr("href",b)):this.createClickableOutboundLayer(c,b,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(c,b,d,j){
var g=ig.$new("div");
g.id=c;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var m=window.innerHeight/mobileHeight,v=window.innerWidth/
mobileWidth;
$("#"+g.id).css("left",this.pos.x*v);
$("#"+g.id).css("top",this.pos.y*m);
$("#"+g.id).css("width",this.size.x*v);
$("#"+g.id).css("height",this.size.y*m)
}else m=w/2-destW/2,v=h/2-destH/2,console.log(m,v),$("#"+g.id).css("left",m+this.pos.x*multiplier),$("#"+g.id).css("top",v+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
j?$("#"+g.id).html("<a target='_blank' href='"+b+"'><img style='width:100%;
height:100%' src='"+
d+"'></a>"):$("#"+g.id).html("<a href='"+b+"'><img style='width:100%;
height:100%' src='"+d+"'></a>");
dynamicClickableEntityDivs[c]={

};
dynamicClickableEntityDivs[c].width=this.size.x*multiplier;
dynamicClickableEntityDivs[c].height=this.size.y*multiplier;
dynamicClickableEntityDivs[c].entity_pos_x=this.pos.x;
dynamicClickableEntityDivs[c].entity_pos_y=this.pos.y
}
})
});
this.END_BRANDING_LOGO;
ig.baked=!0;

ig.module("game.entities.button-more-games").requires("impact.entity").defines(function(){
EntityButtonMoreGames=ig.Entity.extend({
gravityFactor:0,logo:new ig.AnimationSheet("media/graphics/game/button-more-games.png",142,70),size:{
x:142,y:70
},zIndex:1E3,init:function(c,b,d){
this.parent(c,b,d);
this.pos.x=ig.system.width/2-this.size.x/2;
"undefined"==typeof wm&&(_SETTINGS.MoreGames.Enabled?(d.div_layer_name?(console.log("settings found ... using that div layer name"),c=d.div_layer_name):c="more-games",
console.log("div_layer_name:",c),this.checkClickableLayer(c,_SETTINGS.MoreGames.Link,_SETTINGS.MoreGames.NewWindow)):this.kill());
this.anims.idle=new ig.Animation(this.logo,0,[0],!0);
this.currentAnim=this.anims.idle
},doesClickableLayerExist:function(c){
for(k in dynamicClickableEntityDivs)if(k==c)return console.log("clickable layer already exists ..."),!0;
console.log("doesnt exist yet ...");
return!1
},checkClickableLayer:function(c,b,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(c)?(ig.game.showOverlay([c]),
$("#"+c).find("[href]").attr("href",b)):this.createClickableOutboundLayer(c,b,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(c,b,d,j){
var g=ig.$new("div");
g.id=c;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var m=window.innerHeight/mobileHeight,v=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*v);
$("#"+g.id).css("top",this.pos.y*m);
$("#"+g.id).css("width",this.size.x*v);
$("#"+g.id).css("height",
this.size.y*m)
}else m=document.getElementById("game").offsetLeft,v=document.getElementById("game").offsetTop,$("#"+g.id).css("left",m+this.pos.x*multiplier),$("#"+g.id).css("top",v+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
j?$("#"+g.id).html("<a target='_blank' href='"+b+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+g.id).html("<a href='"+b+"'><img style='width:100%;
height:100%' src='"+d+"'></a>");
dynamicClickableEntityDivs[c]=
{

};
dynamicClickableEntityDivs[c].width=this.size.x*multiplier;
dynamicClickableEntityDivs[c].height=this.size.y*multiplier;
dynamicClickableEntityDivs[c].entity_pos_x=this.pos.x;
dynamicClickableEntityDivs[c].entity_pos_y=this.pos.y
}
})
});
ig.baked=!0;

ig.module("game.entities.opening-shield").requires("impact.entity").defines(function(){
EntityOpeningShield=ig.Entity.extend({
size:{
x:48,y:48
},move:0,mIconAnim:0,shieldAnim:0,titleAnim:0,shieldImage:new ig.Image("media/graphics/opening/shield.png"),mIconImage:new ig.Image("media/graphics/opening/m_icon.png"),titleImage:new ig.Image("media/graphics/opening/title.png"),init:function(c,b,d){
this.parent(c,b,d)
},ready:function(){
if(!ig.wm)if(_SETTINGS.DeveloperBranding.Splash.Enabled){
this.initTimer=new ig.Timer(0.1);

try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.openingSound)
}catch(c){
console.log(c)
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
this.sheildTimer&&0<this.sheildTimer.delta()&&(3>this.shieldAnim?(this.shieldAnim++,this.sheildTimer.reset()):(this.sheildTimer=null,this.moveTimer=new ig.Timer(0.001),this.mIconTimer=new ig.Timer(0.05),this.titleTimer=new ig.Timer(0.15)));
this.moveTimer&&0<this.moveTimer.delta()&&(this.move+=0.3,this.moveTimer.reset());
this.mIconTimer&&0<this.mIconTimer.delta()&&(12>this.mIconAnim?(this.mIconAnim++,this.moveTimer.reset()):this.mIconTimer=
null);
this.titleTimer&&0<this.titleTimer.delta()&&(11>this.titleAnim?(this.titleAnim++,this.titleTimer.reset()):(this.titleTimer=null,this.nextLevelTimer=new ig.Timer(1)));
this.nextLevelTimer&&0<this.nextLevelTimer.delta()&&(this.nextLevelTimer=null,ig.game.director.nextLevel(),ig.system.context.globalAlpha=1)
},drawOriginalShieldOpening:function(){
if(this.moveTimer){
var c=ig.system.context;
c.save();
var b=ig.system.width/2,d=ig.system.height/2;
c.translate(b,d);
c.rotate(this.move*Math.PI/180);
c.beginPath();

c.moveTo(0,0);
for(var j=0,g=1;
48>=g;
g+=1)c.lineTo(0+800*Math.cos(2*g*Math.PI/48),0+800*Math.sin(2*g*Math.PI/48)),j++,2==j&&(j=0,c.lineTo(0,0));
c.translate(-b,-d);
b=c.createRadialGradient(b,d,100,b,d,250);
b.addColorStop(0,"rgba(255,255,255,0.1)");
b.addColorStop(1,"rgba(0,0,0,0)");
c.fillStyle=b;
c.fill();
c.restore()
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
},kittyAnim:-1,kittyImage:new ig.Image("media/graphics/opening/kitty.png"),kittyTitleImage:new ig.Image("media/graphics/opening/kittytitle.png"),init:function(c,b,d){
this.parent(c,b,d)
},ready:function(){
if(!ig.wm)if(_SETTINGS.DeveloperBranding.Splash.Enabled){
this.initTimer=new ig.Timer(0.1);
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.kittyopeningSound)
}catch(c){
console.log(c)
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
var c=ig.system.context.createLinearGradient(0,0,0,ig.system.height);
c.addColorStop(0,"#ffed94");
c.addColorStop(1,"#ffcd85");
ig.system.context.fillStyle=c;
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
type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,isClicking:!1,isHovering:!1,firstClick:!1,isReleased:!1,hoveringItem:null,objectArray:[],ignorePause:!0,zIndex:5E3,check:function(c){
this.objectArray.push(c)
},clickObject:function(c){
this.isClicking&&!this.firstClick&&"function"==typeof c.clicked&&(c.clicked(),this.firstClick=!0);
this.firstClick&&!this.isReleased&&"function"==typeof c.clicking&&
c.clicking();
this.firstClick&&this.isReleased&&"function"==typeof c.released&&(c.released(),this.firstClick=!1)
},update:function(){
if(ig.ua.mobile){
var c=window.innerHeight/mobileHeight;
this.pos.x=ig.input.mouse.x/(window.innerWidth/mobileWidth)-this.size.x/2+ig.game.screen.x;
this.pos.y=ig.input.mouse.y/c-this.size.y/2
}else this.pos.x=ig.input.mouse.x-this.size.x/2,this.pos.y=ig.input.mouse.y-this.size.y/2;
var c=null,b=-1;
for(a=this.objectArray.length-1;
-1<a;
a--)this.objectArray[a].zIndex>b&&(b=this.objectArray[a].zIndex,
c=this.objectArray[a]);
null!=c?("close"==c.name&&null!=this.hoveringItem&&"function"==typeof this.hoveringItem.idle&&this.hoveringItem!=c&&this.hoveringItem.idle(),this.hoveringItem=c,this.clickObject(c),this.objectArray=[]):(null!=this.hoveringItem&&"function"==typeof this.hoveringItem.idle&&(this.hoveringItem.idle(),this.hoveringItem=null),this.firstClick&&this.isReleased&&(this.firstClick=!1));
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
},init:function(c,b,d){
this.parent(c,b,d)
}
})
});
ig.baked=!0;

ig.module("game.entities.select").requires("impact.entity").defines(function(){
EntitySelect=ig.Entity.extend({
type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,collides:ig.Entity.COLLIDES.NEVER,canSelect:!1,canSelectTimerDuration:0.35,zIndex:99999,isHovering:!1,isSelected:!1,init:function(c,b,d){
this.parent(c,b,d);
this.canSelectTimer=new ig.Timer(this.canSelectTimerDuration)
},doesClickableLayerExist:function(c){
for(k in dynamicClickableEntityDivs)if(k==c)return!0;
return!1
},checkClickableLayer:function(c,
b,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(c)?(ig.game.showOverlay([c]),$("#"+c).find("[href]").attr("href",b)):this.createClickableOutboundLayer(c,b,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(c,b,d,j){
var g=ig.$new("div");
g.id=c;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("width",this.size.x*multiplier);
$("#"+g.id).css("height",this.size.y*multiplier);
$("#"+g.id).css("position","absolute");
var m=w/2-destW/2,v=h/
2-destH/2;
w==mobileWidth?($("#"+g.id).css("left",this.pos.x),$("#"+g.id).css("top",this.pos.y)):($("#"+g.id).css("left",m+this.pos.x*multiplier),$("#"+g.id).css("top",v+this.pos.y*multiplier));
j?$("#"+g.id).html("<a target='_blank' href='"+b+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+g.id).html("<a href='"+b+"'><img style='width:100%;
height:100%' src='"+d+"'></a>");
dynamicClickableEntityDivs[c]={

};
dynamicClickableEntityDivs[c].width=$("#"+g.id).width();
dynamicClickableEntityDivs[c].height=
$("#"+g.id).height();
dynamicClickableEntityDivs[c].entity_pos_x=this.pos.x;
dynamicClickableEntityDivs[c].entity_pos_y=this.pos.y
},hovered:function(){
this.isHovering=!0;
this.dehoverOthers()
},dehoverOthers:function(){
var c=ig.game.getEntitiesByType(EntitySelect);
for(i=0;
i<c.length;
i++)c[i]!=this&&(c[i].isHovering=!1)
},deselectOthers:function(){
var c=ig.game.getEntitiesByType(EntitySelect);
for(i=0;
i<c.length;
i++)c[i]!=this&&(c[i].isSelected=!1)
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

ig.module("game.entities.field").requires("impact.entity").defines(function(){
EntityField=ig.Entity.extend({
bg:new ig.Image("media/graphics/game/bg_title.png"),zIndex:1E3,init:function(){
this.parent()
},update:function(){
this.parent()
},draw:function(){
this.parent();
this.bg.draw(ig.system.width/2-this.bg.width/2,ig.system.height-this.bg.height)
}
})
});
ig.baked=!0;

ig.module("game.entities.fade-screen").requires("impact.entity").defines(function(){
EntityFadeScreen=ig.Entity.extend({
size:{
x:0,y:0
},zIndex:1200,init:function(c,b,d){
this.parent(c,b,d);
this.alpha=0;
this.name="fade"
},update:function(){
this.parent();
this.fade&&(this.alpha+=0.05,1<=this.alpha&&(this.fade=!1,this.alpha=0,ig.game.animPlay=!1,ig.game.director.loadLevel(this.levelLoad)))
},callFade:function(c){
this.levelLoad=c;
this.alpha=0.01;
this.fade=!0;
ig.game.animPlay=!0
},draw:function(){
this.parent();

ig.system.clear("rgba(0, 0, 0, "+this.alpha+")")
}
})
});
ig.baked=!0;
ig.module("game.entities.title").requires("impact.entity").defines(function(){
EntityTitle=ig.Entity.extend({
size:{
x:502,y:248
},animSheet:new ig.AnimationSheet("media/graphics/game/logo.png",502,248),zIndex:1001,init:function(c,b,d){
this.parent(c,b,d);
this.pos.x=ig.system.width/2-this.size.x/2;
this.pos.y=10;
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
}
})
});
ig.baked=!0;

ig.module("game.entities.button-level-select").requires("impact.entity").defines(function(){
EntityButtonLevelSelect=ig.Entity.extend({
size:{
x:32,y:32
},offset:{
x:7,y:7
},animSheet:new ig.AnimationSheet("media/graphics/game/button-level.png",47,46),zIndex:1003,levelSelector:0,type:ig.Entity.TYPE.B,rowLevel:0,big:!1,small:!1,init:function(c,b,d){
this.parent(c,b,d);
this.addAnim("open",1,[0]);
this.addAnim("lock",1,[1]);
this.addAnim("thstar",1,[2]);
this.addAnim("twstar",1,[3]);
this.addAnim("ostar",1,[4]);

this.currentAnim=this.anims.open;
this.levelSelector=d.levelSelector;
this.name="btnLvl"+this.levelSelector
},ready:function(){
this.fade=ig.game.getEntityByName("fade")
},checkStar:function(){
var c=this.levelSelector+12*this.rowLevel,b=ig.game.idealMove[c],d=ig.game.movementCount[c];
this.currentAnim=0!=d&&d<=b?this.anims.thstar:0!=d&&d<=b+3?this.anims.twstar:0!=d?this.anims.ostar:0==d&&1==ig.game.lockLevel[c]?this.anims.open:this.anims.lock
},clicked:function(){
this.small=!0;
ig.game.hintActive=!1;
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click)
},
released:function(){

},update:function(){
this.parent();
if(this.small&&0.8<this.scale.x){
var c=this.scale.x,c=c-0.03;
this.setScale(c,c);
0.9>=c&&(this.small=!1,this.big=!0)
}else this.big&&1.2>this.scale.x&&(c=this.scale.x,c+=0.03,this.setScale(c,c),1<=c&&(this.big=this.small=!1,this.currentAnim!=this.anims.lock&&(ig.game.popupOpen="",ig.game.levelSelected=this.levelSelector+1+12*this.rowLevel,"function"==typeof this.fade.callFade&&this.fade.callFade(2))))
},draw:function(){
this.parent();
this.currentAnim!=
this.anims.lock&&(this.context=ig.system.context,this.context.font="20pt happyhell",this.context.textAlign="center",this.context.fillStyle="#000000",this.context.fillText(this.levelSelector+1+12*this.rowLevel,this.pos.x+16,this.pos.y+20),this.context.fillStyle="#FFFFFF",this.context.fillText(this.levelSelector+1+12*this.rowLevel,this.pos.x+14,this.pos.y+18))
}
})
});
ig.baked=!0;

ig.module("game.entities.button-close").requires("impact.entity").defines(function(){
EntityButtonClose=ig.Entity.extend({
size:{
x:47,y:46
},zIndex:1004,type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/button-exit.png",46,47),closeFor:"",timeChange:0,init:function(c,b,d){
this.parent(c,b,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.name="closebtn";
this.closeFor=d.createBy;
this.timer=new ig.Timer
},update:function(){
this.parent()
},clicked:function(){
if("option"==
this.closeFor){
var c=ig.game.getEntityByName("popupoption");
"function"==typeof c.closeOption&&c.closeOption()
}else c=ig.game.getEntityByName("levelselector"),"function"==typeof c.closeSelect&&c.closeSelect();
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click)
},released:function(){

},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.button-level-row").requires("impact.entity").defines(function(){
EntityButtonLevelRow=ig.Entity.extend({
size:{
x:16,y:16
},animSheet:new ig.AnimationSheet("media/graphics/game/level-row.png",16,16),type:ig.Entity.TYPE.B,zIndex:1004,levelrow:0,init:function(c,b,d){
this.parent(c,b,d);
this.addAnim("idle",1,[0]);
this.addAnim("select",1,[1]);
this.currentAnim=this.anims.idle;
this.levelrow=d.levelrow
},ready:function(){
this.popSelect=ig.game.getEntityByName("levelselector")
},update:function(){
this.currentAnim=
this.levelrow==this.popSelect.levelRowSelect?this.anims.select:this.anims.idle
},clicked:function(){
"function"==typeof this.popSelect.changeLeveRow&&this.popSelect.changeLeveRow(this.levelrow);
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click)
},released:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.popup-select-level").requires("impact.entity","game.entities.button-level-select","game.entities.button-close","game.entities.button-level-row").defines(function(){
EntityPopupSelectLevel=ig.Entity.extend({
zIndex:1002,size:{
x:180,y:80
},offset:{
x:58,y:0
},animSheet:new ig.AnimationSheet("media/graphics/game/select-level.png",304,291),levelBtn:[],levelRowBtn:[],levelRowSelect:0,init:function(c,b,d){
this.parent(c,b,d);
this.name="levelselector";
this.addAnim("idle",1,[0]);
this.currentAnim=
this.anims.idle;
for(b=c=0;
3>b;
b++)for(d=0;
4>d;
d++)this.levelBtn.push(ig.game.spawnEntity(EntityButtonLevelSelect,this.pos.x-12+57*b,this.pos.y+91+56*d,{
levelSelector:c
})),c++;
for(b=0;
2>b;
b++)this.levelRowBtn.push(ig.game.spawnEntity(EntityButtonLevelRow,this.pos.x-12+84,this.pos.y+250,{
levelrow:b
}))
},update:function(){
this.parent();
for(var c=0,b=0;
3>b;
b++)for(var d=0;
4>d;
d++){
var j=this.levelBtn[c];
j.pos.x=this.pos.x-12+57*d;
j.pos.y=this.pos.y+91+56*b;
c++
}b=ig.game.getEntityByName("closebtn");
"select"==
b.closeFor&&(b.pos.x=this.pos.x+200,b.pos.y=this.pos.y+24);
for(b=0;
b<this.levelRowBtn.length;
b++)c=this.levelRowBtn[b],c.pos.x=this.pos.x+68+28*b,c.pos.y=this.pos.y+243
},posChange:function(){
var c=ig.game.getEntityByName("closebtn");
c.pos.x=this.pos.x+200;
c.pos.y=this.pos.y+24;
c.closeFor="select";
ig.game.popupOpen="selectLevel";
this.tween({
pos:{
x:230,y:110
}
},0.4,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start();
this.changeLeveRow(0)
},closeSelect:function(){
for(var c=0,b=0;
3>b;
b++)for(var d=0;
4>
d;
d++){
var j=this.levelBtn[c];
j.pos.x=this.pos.x-12+57*d;
j.pos.y=this.pos.y+91+56*b;
c++
}c=ig.game.getEntityByName("closebtn");
c.pos.x=this.pos.x+200;
c.pos.y=this.pos.y+24;
ig.game.popupOpen="";
this.tween({
pos:{
x:230,y:600
}
},0.4,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},changeLeveRow:function(c){
this.levelRowSelect=c;
1==this.levelRowSelect?(this.levelRowBtn[1].selected=!0,this.levelRowBtn[0].selected=!1):(this.levelRowBtn[0].selected=!0,this.levelRowBtn[1].selected=!1);
for(var b=0;
12>b;
b++){
var d=
this.levelBtn[b];
d.rowLevel=c;
"function"==typeof d.checkStar&&d.checkStar()
}
}
})
});
ig.baked=!0;

ig.module("game.entities.button-start").requires("impact.entity","game.entities.popup-select-level").defines(function(){
EntityButtonStart=ig.Entity.extend({
size:{
x:142,y:70
},zIndex:1001,type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/button_start.png",142,70),small:!1,big:!1,init:function(c,b,d){
this.parent(c,b,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.pos.x=ig.system.width/2-this.size.x/2
},clicked:function(){
""==ig.game.popupOpen&&(this.small=
!0,ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click))
},bigAgain:function(){

},endUp:function(){
var c=ig.game.getEntityByName("levelselector");
"function"==typeof c.posChange&&""==ig.game.popupOpen&&c.posChange()
},released:function(){

},update:function(){
this.parent();
if(this.small&&0.8<this.scale.x){
var c=this.scale.x,c=c-0.03;
this.setScale(c,c);
0.9>=c&&(this.small=!1,this.big=!0)
}else this.big&&1.2>this.scale.x&&(c=this.scale.x,c+=0.03,this.setScale(c,c),1<=c&&(this.big=this.small=!1,c=ig.game.getEntityByName("levelselector"),
"function"==typeof c.posChange&&""==ig.game.popupOpen&&c.posChange()))
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.button-option").requires("impact.entity").defines(function(){
EntityButtonOption=ig.Entity.extend({
zIndex:1001,type:ig.Entity.TYPE.B,size:{
x:142,y:70
},animSheet:new ig.AnimationSheet("media/graphics/game/button_options.png",142,70),small:!1,big:!1,init:function(c,b,d){
this.parent(c,b,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.pos.x=ig.system.width/2-this.size.x/2
},clicked:function(){
""==ig.game.popupOpen&&(this.small=!0,ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click))
},
released:function(){

},update:function(){
this.parent();
if(this.small&&0.8<this.scale.x){
var c=this.scale.x,c=c-0.03;
this.setScale(c,c);
0.9>=c&&(this.small=!1,this.big=!0)
}else this.big&&1.2>this.scale.x&&(c=this.scale.x,c+=0.03,this.setScale(c,c),1<=c&&(this.big=this.small=!1,c=ig.game.getEntityByName("popupoption"),"function"==typeof c.callOption&&""==ig.game.popupOpen&&c.callOption()))
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.button-control").requires("impact.entity").defines(function(){
EntityButtonControl=ig.Entity.extend({
zIndex:1005,size:{
x:150,y:24
},offset:{
x:-50,y:0
},animSheet:new ig.AnimationSheet("media/graphics/game/btn-control.png",50,24),type:ig.Entity.TYPE.B,useFor:"",firstPosX:0,init:function(c,b,d){
this.parent(c,b,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.useFor=d.useFor;
this.firstPosX=c
},checkImageSound:function(){
this.pos.x="music"==this.useFor?ig.game.music?
this.firstPosX+54:this.firstPosX:ig.game.sound?this.firstPosX+54:this.firstPosX
},checkMusicSound:function(){
"music"==this.useFor?ig.game.music?(this.pos.x=this.firstPosX+54,ig.soundHandler.setForceMutedBgm(!1),ig.soundHandler._unMuteBackgroundMusic(),ig.soundHandler.playBackgroundMusic()):(this.pos.x=this.firstPosX,ig.soundHandler.setForceMutedBgm(!0),ig.soundHandler._muteBackgroundMusic()):ig.game.sound?(this.pos.x=this.firstPosX+54,ig.soundHandler.setForceMutedSfx(!1),ig.soundHandler._unMuteSounds()):
(this.pos.x=this.firstPosX,ig.soundHandler.setForceMutedSfx(!0),ig.soundHandler._muteSounds())
},clicked:function(){
ig.game.animPlay||("music"==this.useFor&&"option"==ig.game.popupOpen?ig.game.music=!ig.game.music:"sound"==this.useFor&&"option"==ig.game.popupOpen&&(ig.game.sound=!ig.game.sound),this.checkMusicSound(),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click),ig.game.savePlayerSetting())
},released:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.button-pink").requires("impact.entity").defines(function(){
EntityButtonPink=ig.Entity.extend({
size:{
x:100,y:45
},animSheet:new ig.AnimationSheet("media/graphics/game/button-pink.png",100,45),zIndex:1004,type:ig.Entity.TYPE.B,init:function(c,b,d){
this.parent(c,b,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.name=d.nameBtn
},update:function(){
this.parent();
if(this.small&&0.8<this.scale.x){
var c=this.scale.x,c=c-0.05;
this.setScale(c,c);
0.9>=c&&(this.small=
!1,this.big=!0)
}else this.big&&1.2>this.scale.x&&(c=this.scale.x,c+=0.05,this.setScale(c,c),1<=c&&(this.big=this.small=!1,"ok"==this.name?(c=ig.game.getEntityByName("popupoption"),"function"==typeof c.closeOption&&c.closeOption()):"home"==this.name?(c=ig.game.getEntityByName("fade"),"function"==typeof c.callFade&&(ig.game.popupOpen="",c.callFade(1))):(c=ig.game.getEntityByName("popupcomplete"),"function"==typeof c.closePopup&&c.closePopup(1))))
},clicked:function(){
ig.game.animPlay||(this.small=!0,
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click))
},draw:function(){
this.parent();
this.context=ig.system.context;
var c=this.name.toUpperCase();
this.context.font="18pt happyhell";
this.context.textAlign="center";
this.context.fillStyle="#5b0f1f";
this.context.fillText(c,this.pos.x+50,this.pos.y+30);
this.context.fillStyle="#ffffd8";
this.context.fillText(c,this.pos.x+48,this.pos.y+28)
}
})
});
ig.baked=!0;

ig.module("game.entities.button-ok").requires("impact.entity").defines(function(){
EntityButtonOk=ig.Entity.extend({
size:{
x:100,y:45
},animSheet:new ig.AnimationSheet("media/graphics/game/button-ok.png",100,45),zIndex:1005,type:ig.Entity.TYPE.B,init:function(c,b,d){
this.parent(c,b,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.name=d.nameOk
},update:function(){
this.parent();
if(this.small&&0.8<this.scale.x){
var c=this.scale.x,c=c-0.05;
this.setScale(c,c);
0.9>=c&&(this.small=!1,this.big=
!0)
}else this.big&&1.2>this.scale.x&&(c=this.scale.x,c+=0.05,this.setScale(c,c),1<=c&&(this.big=this.small=!1,"okOption"==this.name?(c=ig.game.getEntityByName("popupoption"),"function"==typeof c.closeOption&&c.closeOption()):(c=ig.game.getEntityByName("popupcomplete"),"function"==typeof c.closePopup&&c.closePopup(1))))
},clicked:function(){
this.small=!0;
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click)
},released:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.popup-option").requires("impact.entity","game.entities.button-control","game.entities.button-pink","game.entities.button-ok").defines(function(){
EntityPopupOption=ig.Entity.extend({
zIndex:1002,size:{
x:180,y:80
},offset:{
x:58,y:0
},animSheet:new ig.AnimationSheet("media/graphics/game/popup-options.png",304,291),buttonControl:[],init:function(c,b,d){
this.parent(c,b,d);
this.name="popupoption";
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
ig.game.spawnEntity(EntityButtonClose,
this.pos.x+200,this.pos.y+24,{
createBy:"option"
});
this.buttonControl.push(ig.game.spawnEntity(EntityButtonControl,this.pos.x+32,this.pos.y+(67*i+27),{
useFor:"music"
}));
this.buttonControl.push(ig.game.spawnEntity(EntityButtonControl,this.pos.x+32,this.pos.y+(67*i+117),{
useFor:"sound"
}));
ig.game.spawnEntity(EntityButtonPink,this.pos.x+200,this.pos.y+24,{
nameBtn:"ok"
});
ig.game.spawnEntity(EntityButtonPink,this.pos.x+200,this.pos.y+24,{
nameBtn:"home"
})
},update:function(){
this.parent();
for(var c=0;
c<this.buttonControl.length;
c++)this.buttonControl[c].pos.y=
this.pos.y+91+50*c;
var c=ig.game.getEntityByName("ok"),b=ig.game.getEntityByName("home");
2==ig.game.director.currentLevel?(b.pos.x=this.pos.x-20,b.pos.y=this.pos.y+190,c.pos.x=this.pos.x+100):c.pos.x=this.pos.x+50;
c.pos.y=this.pos.y+190
},endTween:function(){
ig.game.animPlay=!1
},closeOption:function(){
ig.game.popupOpen="";
this.tween({
pos:{
x:230,y:550
}
},0.4,{
easing:ig.Tween.Easing.Quadratic.EaseOut,onComplete:function(){
this.endTween()
}.bind(this)
}).start();
ig.game.animPlay=!0
},callOption:function(){
var c=
ig.game.getEntityByName("closebtn");
null!=c&&(c.pos.y=this.pos.y+24,c.closeFor="option",ig.game.popupOpen="option");
this.tween({
pos:{
x:230,y:110
}
},0.4,{
easing:ig.Tween.Easing.Quadratic.EaseOut,onComplete:function(){
this.endTween()
}.bind(this)
}).start();
for(c=0;
c<this.buttonControl.length;
c++){
var b=this.buttonControl[c];
"function"==typeof b.checkImageSound&&b.checkImageSound()
}
}
})
});
ig.baked=!0;

ig.module("game.entities.central").requires("impact.entity","game.entities.pointer","game.entities.field","game.entities.fade-screen","game.entities.title","game.entities.button-start","game.entities.button-option","game.entities.popup-select-level","game.entities.popup-option","game.entities.button-more-games").defines(function(){
EntityCentral=ig.Entity.extend({
size:{
x:10,y:10
},init:function(c,b,d){
this.parent(c,b,d);
ig.game.spawnEntity(EntityField,0,0);
ig.game.spawnEntity(EntityTitle,0,0);
ig.game.spawnEntity(EntityButtonStart,
0,240);
ig.game.spawnEntity(EntityButtonOption,0,315);
ig.game.spawnEntity(EntityButtonMoreGames,0,390);
ig.game.spawnEntity(EntityPopupSelectLevel,230,1E3);
ig.game.spawnEntity(EntityPopupOption,230,1E3);
ig.game.spawnEntity(EntityFadeScreen,0,0)
},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
null==this.pointer&&ig.game.spawnEntity(EntityPointer,0,0)
},update:function(){
this.parent()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.levels.gameplay").requires("impact.image","game.entities.central").defines(function(){
LevelGameplay={
entities:[{
type:"EntityCentral",x:104,y:80
}],layer:[]
}
});
ig.baked=!0;
ig.module("game.entities.background").requires("impact.entity").defines(function(){
EntityBackground=ig.Entity.extend({
size:{
x:10,y:10
},animSheet:new ig.AnimationSheet("media/graphics/game/bg-game1.png",640,480),zIndex:10,init:function(c,b,d){
this.parent(c,b,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
}
})
});

ig.baked=!0;

ig.module("game.entities.blok-main").requires("impact.entity","game.entities.pointer").defines(function(){
EntityBlokMain=ig.Entity.extend({
size:{
x:128,y:64
},type:ig.Entity.TYPE.B,zIndex:150,firstThisX:0,movementPosX:0,limitMove:{
left:220,right:640
},gridPos:{
before:0,after:0
},animSheet:new ig.AnimationSheet("media/graphics/game/candy.png",127,71),init:function(c,b,d){
this.parent(c,b,d);
this.addAnim("pink",1,[0]);
this.addAnim("green",1,[1]);
this.currentAnim=this.anims.pink;
this.name="mainblok"
},ready:function(){
this.pointer=
ig.game.getEntitiesByType(EntityPointer)[0];
this.board=ig.game.getEntityByName("boardcandy")
},update:function(){
this.parent();
if(ig.input.state("click")&&ig.game.blockCatch==this)this.pos.x=this.firstThisX+(this.pointer.pos.x-this.movementPosX),this.pos.x<this.limitMove.left?this.pos.x=this.limitMove.left:this.pos.x>this.limitMove.right?this.pos.x=this.limitMove.right:220>this.pos.x&&(this.pos.x=220);
else if(!ig.input.state("click")&&ig.game.blockCatch==this){
ig.game.blockCatch=null;
var c=ig.game.getEntityByName("boardcandy");

"function"==typeof c.checkEveryBoardArray&&c.checkEveryBoardArray();
this.gridPos.before!=this.gridPos.after&&(this.board.movement++,ig.soundHandler.playSound(ig.soundHandler.SOUNDID.swipe))
}
},checkBlokPos:function(){
for(var c=this.pos.x-220,b=0;
64<c;
)b++,c-=64;
32<c&&b++;
this.gridPos.after=b;
this.tween({
pos:{
x:220+64*b
}
},0.2,{
easing:ig.Tween.Easing.Quadratic.EaseOut,onComplete:function(){
this.endTween()
}.bind(this)
}).start();
this.tweenActive=!0;
4<=b&&(b=4,ig.game.winLevel=!0);
return{
posX:b,posY:2,
width:2,height:1
}
},endTween:function(){
this.tweenActive=!1
},clicked:function(){
if(!(ig.game.hintActive&&ig.game.hintCatch.name!=this.name)&&!this.tweenActive){
this.firstThisX=this.pos.x;
this.gridPos.before=(this.pos.x-220)/64;
this.movementPosX=this.pointer.pos.x;
null==ig.game.blockCatch&&(ig.game.blockCatch=this);
for(var c=this.pos.x-220,b=0;
64<=c;
)b++,c-=64;
this.limitMove.left=220;
this.limitMove.right=640;
for(var c=ig.game.getEntityByName("boardcandy"),d=b-1;
-1<d;
){
var j=c.arrayBoard[d][2];
if(1==
j){
this.limitMove.left=64*(d+1)+220;
break
}d--
}for(b+=2;
6>b;
){
j=c.arrayBoard[b][2];
if(1==j){
this.limitMove.right=64*(b-2)+220;
break
}b++
}
}
},completeMoveMain:function(){
var c=ig.game.getEntityByName("popupcomplete");
"function"==typeof c.callPopup&&c.callPopup()
},goingOutSide:function(){
this.tween({
pos:{
x:660,y:176
}
},0.2,{
easing:ig.Tween.Easing.Quadratic.EaseOut,onComplete:function(){
this.completeMoveMain()
}.bind(this)
}).start()
},clicking:function(){

},released:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.blok-vertical").requires("impact.entity").defines(function(){
EntityBlokVertical=ig.Entity.extend({
size:{
x:64,y:128
},offset:{
x:-2,y:-2
},zIndex:150,type:ig.Entity.TYPE.B,firstThisY:0,movementPosY:0,limitMove:{
up:48,down:432
},gridPos:{
x:0,y:0
},animSheet:new ig.AnimationSheet("media/graphics/game/blok-v.png",65,130),init:function(c,b,d){
this.parent(c,b,d);
this.addAnim("blue",1,[0]);
this.addAnim("orange",1,[1]);
this.currentAnim=this.anims.blue;
this.limitMove.down=304;
this.name=
d.nameblok
},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},update:function(){
this.parent();
if(ig.input.state("click")&&ig.game.blockCatch==this)this.pos.y=this.firstThisY+(this.pointer.pos.y-this.movementPosY),this.pos.y<this.limitMove.up&&(this.pos.y=this.limitMove.up),this.pos.y>this.limitMove.down&&(this.pos.y=this.limitMove.down);
else if(!ig.input.state("click")&&ig.game.blockCatch==this){
ig.game.blockCatch=null;
var c=ig.game.getEntityByName("boardcandy");
"function"==
typeof c.checkEveryBoardArray&&c.checkEveryBoardArray();
this.gridPos.before!=this.gridPos.after&&(c.movement++,ig.soundHandler.playSound(ig.soundHandler.SOUNDID.swipe))
}
},checkBlokPos:function(){
for(var c=this.pos.x-220,b=this.pos.y-48,d=0,j=0;
64<c;
)d++,c-=64;
for(32<c&&d++;
64<b;
)j++,b-=64;
32<b&&j++;
this.gridPos.after=j;
this.tween({
pos:{
x:220+64*d,y:48+64*j
}
},0.2,{
easing:ig.Tween.Easing.Quadratic.EaseOut,onComplete:function(){
this.endTween()
}.bind(this)
}).start();
this.tweenActive=!0;
return{
posX:d,
posY:j,width:1,height:2
}
},endTween:function(){
this.tweenActive=!1
},clicked:function(){
if(!(ig.game.hintActive&&ig.game.hintCatch.name!=this.name)&&!(this.tweenActive||""!=ig.game.popupOpen)){
this.firstThisY=this.pos.y;
this.gridPos.before=(this.pos.y-48)/64;
this.movementPosY=this.pointer.pos.y;
null==ig.game.blockCatch&&(ig.game.blockCatch=this);
for(var c=this.pos.x-220,b=this.pos.y-48,d=0,j=0;
64<=c;
)d++,c-=64;
for(;
64<=b;
)j++,b-=64;
this.limitMove.up=48;
this.limitMove.down=304;
for(var c=ig.game.getEntityByName("boardcandy"),
g=j-1;
-1<g;
){
b=c.arrayBoard[d][g];
if(1==b){
this.limitMove.up=64*(g+1)+48;
break
}g--
}for(j+=2;
6>j;
){
b=c.arrayBoard[d][j];
if(1==b){
this.limitMove.down=64*(j-2)+48;
break
}j++
}
}
},clicking:function(){

},released:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.blok-vertical-long").requires("impact.entity").defines(function(){
EntityBlokVerticalLong=ig.Entity.extend({
size:{
x:64,y:192
},zIndex:150,type:ig.Entity.TYPE.B,movementPosY:0,firstThisY:0,limitMove:{
up:48,down:432
},gridPos:{
before:0,after:0
},animSheet:new ig.AnimationSheet("media/graphics/game/blok-v-l.png",64,197),init:function(c,b,d){
this.parent(c,b,d);
this.addAnim("blue",1,[0]);
this.addAnim("orange",1,[1]);
this.currentAnim=this.anims.blue;
this.limitMove.down=240;
this.name=
d.nameblok
},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},update:function(){
this.parent();
if(ig.input.state("click")&&ig.game.blockCatch==this)this.pos.y=this.firstThisY+(this.pointer.pos.y-this.movementPosY),this.pos.y<this.limitMove.up&&(this.pos.y=this.limitMove.up),this.pos.y>this.limitMove.down&&(this.pos.y=this.limitMove.down);
else if(!ig.input.state("click")&&ig.game.blockCatch==this){
ig.game.blockCatch=null;
var c=ig.game.getEntityByName("boardcandy");
"function"==
typeof c.checkEveryBoardArray&&c.checkEveryBoardArray();
this.gridPos.before!=this.gridPos.after&&(c.movement++,ig.soundHandler.playSound(ig.soundHandler.SOUNDID.swipe))
}
},checkBlokPos:function(){
for(var c=this.pos.x-220,b=this.pos.y-48,d=0,j=0;
64<c;
)d++,c-=64;
for(32<c&&d++;
64<b;
)j++,b-=64;
32<b&&j++;
this.gridPos.after=j;
this.tween({
pos:{
x:220+64*d,y:48+64*j
}
},0.2,{
easing:ig.Tween.Easing.Quadratic.EaseOut,onComplete:function(){
this.endTween()
}.bind(this)
}).start();
this.tweenActive=!0;
return{
posX:d,
posY:j,width:1,height:3
}
},endTween:function(){
this.tweenActive=!1
},clicked:function(){
if(!(ig.game.hintActive&&ig.game.hintCatch.name!=this.name)&&!(this.tweenActive||""!=ig.game.popupOpen)){
this.firstThisY=this.pos.y;
this.gridPos.before=(this.pos.y-48)/64;
this.movementPosY=this.pointer.pos.y;
null==ig.game.blockCatch&&(ig.game.blockCatch=this);
for(var c=this.pos.x-220,b=this.pos.y-48,d=0,j=0;
64<=c;
)d++,c-=64;
for(;
64<=b;
)j++,b-=64;
this.limitMove.up=48;
this.limitMove.down=240;
for(var c=ig.game.getEntityByName("boardcandy"),
g=j-1;
-1<g;
){
b=c.arrayBoard[d][g];
if(1==b){
this.limitMove.up=64*(g+1)+48;
break
}g--
}for(j+=3;
6>j;
){
b=c.arrayBoard[d][j];
if(1==b){
this.limitMove.down=64*(j-3)+48;
break
}j++
}
}
},clicking:function(){

},released:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.blok-horizontal").requires("impact.entity","game.entities.pointer").defines(function(){
EntityBlokHorizontal=ig.Entity.extend({
size:{
x:128,y:64
},offset:{
x:2,y:4
},zIndex:150,type:ig.Entity.TYPE.B,movementPosX:0,firstThisX:0,limitMove:{
left:220,right:604
},gridPos:{
before:0,after:0
},tweenActive:!1,animSheet:new ig.AnimationSheet("media/graphics/game/blok-h.png",129,73),init:function(c,b,d){
this.parent(c,b,d);
this.addAnim("blue",1,[1]);
this.addAnim("orange",1,[0]);
this.currentAnim=
this.anims.blue;
this.limitMove.right=476;
this.name=d.nameblok
},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.board=ig.game.getEntityByName("boardcandy")
},update:function(){
this.parent();
if(ig.input.state("click")&&ig.game.blockCatch==this)this.pos.x=this.firstThisX+(this.pointer.pos.x-this.movementPosX),this.pos.x<this.limitMove.left?this.pos.x=this.limitMove.left:this.pos.x>this.limitMove.right?this.pos.x=this.limitMove.right:220>this.pos.x&&(this.pos.x=220);
else if(!ig.input.state("click")&&
ig.game.blockCatch==this){
ig.game.blockCatch=null;
var c=ig.game.getEntityByName("boardcandy");
"function"==typeof c.checkEveryBoardArray&&c.checkEveryBoardArray();
this.gridPos.before!=this.gridPos.after&&(this.board.movement++,ig.soundHandler.playSound(ig.soundHandler.SOUNDID.swipe))
}
},checkBlokPos:function(){
for(var c=this.pos.x-220,b=this.pos.y-48,d=0,j=0;
64<c;
)d++,c-=64;
for(32<c&&d++;
64<b;
)j++,b-=64;
32<b&&j++;
this.gridPos.after=d;
this.tween({
pos:{
x:220+64*d,y:48+64*j
}
},0.2,{
easing:ig.Tween.Easing.Quadratic.EaseOut,
onComplete:function(){
this.endTween()
}.bind(this)
}).start();
this.tweenActive=!0;
return{
posX:d,posY:j,width:2,height:1
}
},endTween:function(){
this.tweenActive=!1
},clicked:function(){
if(!(ig.game.hintActive&&ig.game.hintCatch.name!=this.name)&&!(this.tweenActive||""!=ig.game.popupOpen)){
this.firstThisX=this.pos.x;
this.gridPos.before=(this.pos.x-220)/64;
this.movementPosX=this.pointer.pos.x;
null==ig.game.blockCatch&&(ig.game.blockCatch=this);
for(var c=this.pos.x-220,b=this.pos.y-48,d=0,j=0;
64<=c;
)d++,
c-=64;
for(;
64<=b;
)j++,b-=64;
this.limitMove.left=220;
this.limitMove.right=476;
for(var c=ig.game.getEntityByName("boardcandy"),g=d-1;
-1<g;
){
b=c.arrayBoard[g][j];
if(1==b){
this.limitMove.left=64*(g+1)+220;
break
}g--
}for(d+=2;
6>d;
){
b=c.arrayBoard[d][j];
if(1==b){
this.limitMove.right=64*(d-2)+220;
break
}d++
}
}
},clicking:function(){

},released:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.blok-horizontal-long").requires("impact.entity","game.entities.pointer").defines(function(){
EntityBlokHorizontalLong=ig.Entity.extend({
size:{
x:192,y:64
},zIndex:150,type:ig.Entity.TYPE.B,firstThisX:0,movementPosX:0,limitMove:{
left:220,right:604
},gridPos:{
before:0,after:0
},animSheet:new ig.AnimationSheet("media/graphics/game/blok-h-l.png",194,68),init:function(c,b,d){
this.parent(c,b,d);
this.addAnim("blue",1,[1]);
this.addAnim("orange",1,[0]);
this.currentAnim=this.anims.blue;

this.limitMove.right=412;
this.name=d.nameblok
},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.board=ig.game.getEntityByName("boardcandy")
},update:function(){
this.parent();
if(ig.input.state("click")&&ig.game.blockCatch==this)this.pos.x=this.firstThisX+(this.pointer.pos.x-this.movementPosX),this.pos.x<this.limitMove.left?this.pos.x=this.limitMove.left:this.pos.x>this.limitMove.right?this.pos.x=this.limitMove.right:220>this.pos.x&&(this.pos.x=220);
else if(!ig.input.state("click")&&
ig.game.blockCatch==this){
ig.game.blockCatch=null;
var c=ig.game.getEntityByName("boardcandy");
"function"==typeof c.checkEveryBoardArray&&c.checkEveryBoardArray();
this.gridPos.before!=this.gridPos.after&&(this.board.movement++,ig.soundHandler.playSound(ig.soundHandler.SOUNDID.swipe))
}
},checkBlokPos:function(){
for(var c=this.pos.x-220,b=this.pos.y-48,d=0,j=0;
64<c;
)d++,c-=64;
for(32<c&&d++;
64<b;
)j++,b-=64;
32<b&&j++;
this.gridPos.after=d;
this.tween({
pos:{
x:220+64*d,y:48+64*j
}
},0.2,{
easing:ig.Tween.Easing.Quadratic.EaseOut,
onComplete:function(){
this.endTween()
}.bind(this)
}).start();
this.tweenActive=!0;
return{
posX:d,posY:j,width:3,height:1
}
},endTween:function(){
this.tweenActive=!1
},clicked:function(){
if(!(ig.game.hintActive&&ig.game.hintCatch.name!=this.name)&&!(this.tweenActive||""!=ig.game.popupOpen)){
this.firstThisX=this.pos.x;
this.gridPos.before=(this.firstThisX-220)/64;
this.movementPosX=this.pointer.pos.x;
null==ig.game.blockCatch&&(ig.game.blockCatch=this);
for(var c=this.pos.x-220,b=this.pos.y-48,d=0,j=0;
64<=c;
)d++,
c-=64;
for(;
64<=b;
)j++,b-=64;
this.limitMove.left=220;
this.limitMove.right=412;
for(var c=ig.game.getEntityByName("boardcandy"),g=d-1;
-1<g;
){
b=c.arrayBoard[g][j];
if(1==b){
this.limitMove.left=64*(g+1)+220;
break
}g--
}for(d+=3;
6>d;
){
b=c.arrayBoard[d][j];
if(1==b){
this.limitMove.right=64*(d-3)+220;
break
}d++
}
}
},clicking:function(){

},released:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.blok-hint").requires("impact.entity").defines(function(){
EntityBlokHint=ig.Entity.extend({
size:{
x:1,y:1
},imgV:new ig.Image("media/graphics/game/blok-v-t.png"),imgVL:new ig.Image("media/graphics/game/blok-vl-t.png"),imgH:new ig.Image("media/graphics/game/blok-h-t.png"),imgHL:new ig.Image("media/graphics/game/blok-hl-t.png"),imgM:new ig.Image("media/graphics/game/blok-m-t.png"),zIndex:110,vertical:!1,verticalLong:!1,horizontal:!1,horizontalLong:!1,mainblok:!1,posDraw:{
x:0,y:0
},
init:function(c,b,d){
this.parent(c,b,d)
},clearDraw:function(){
this.posDraw.x=0;
this.posDraw.y=0;
this.mainblok=this.horizontal=this.verticalLong=this.horizontalLong=this.vertical=!1
},drawing:function(c,b,d){
this.clearDraw();
this.posDraw.x=c;
this.posDraw.y=b;
1==d?this.vertical=!0:2==d?this.verticalLong=!0:3==d?this.horizontal=!0:4==d?this.horizontalLong=!0:this.mainblok=!0
},draw:function(){
this.parent();
this.vertical?this.imgV.draw(this.posDraw.x,this.posDraw.y):this.verticalLong?this.imgVL.draw(this.posDraw.x,
this.posDraw.y):this.horizontal?this.imgH.draw(this.posDraw.x,this.posDraw.y):this.horizontalLong?this.imgHL.draw(this.posDraw.x,this.posDraw.y):this.mainblok&&this.imgM.draw(this.posDraw.x,this.posDraw.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.navigation").requires("impact.entity").defines(function(){
EntityNavigation=ig.Entity.extend({
size:{
x:1,y:1
},animSheet:new ig.AnimationSheet("media/graphics/game/navigation.png",40,40),offset:{
x:20,y:20
},zIndex:160,lockTarget:null,init:function(c,b,d){
this.parent(c,b,d);
this.addAnim("left",0.5,[1,4]);
this.addAnim("right",0.5,[3,4]);
this.addAnim("up",0.5,[0,4]);
this.addAnim("down",0.5,[2,4]);
this.addAnim("idle",0.5,[4]);
this.currentAnim=this.anims.idle;
this.name="navigation"
},
changePos:function(c,b){
this.lockTarget=b;
null!=this.lockTarget&&(this.pos.x=this.lockTarget.pos.x+this.lockTarget.size.x/2,this.pos.y=this.lockTarget.pos.y+this.lockTarget.size.y/2);
this.currentAnim=1==c?this.anims.left:2==c?this.anims.right:3==c?this.anims.up:4==c?this.anims.down:this.anims.idle
},update:function(){
this.parent();
null!=this.lockTarget&&(this.pos.x=this.lockTarget.pos.x+this.lockTarget.size.x/2,this.pos.y=this.lockTarget.pos.y+this.lockTarget.size.y/2)
}
})
});
ig.baked=!0;

ig.module("game.entities.button-replay").requires("impact.entity").defines(function(){
EntityButtonReplay=ig.Entity.extend({
size:{
x:100,y:45
},animSheet:new ig.AnimationSheet("media/graphics/game/button-replay.png",100,45),zIndex:1005,type:ig.Entity.TYPE.B,init:function(c,b,d){
this.parent(c,b,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},update:function(){
this.parent();
if(this.small&&0.8<this.scale.x){
var c=this.scale.x,c=c-0.04;
this.setScale(c,c);
0.9>=c&&(this.small=!1,this.big=!0)
}else this.big&&
1.2>this.scale.x&&(c=this.scale.x,c+=0.04,this.setScale(c,c),1<=c&&(this.big=this.small=!1,c=ig.game.getEntityByName("popupcomplete"),"function"==typeof c.closePopup&&c.closePopup(0)))
},clicked:function(){
this.small=!0;
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click)
},released:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.level-complete").requires("impact.entity","game.entities.button-replay","game.entities.button-ok").defines(function(){
EntityLevelComplete=ig.Entity.extend({
size:{
x:304,y:10
},animSheet:new ig.AnimationSheet("media/graphics/game/level-complete.png",304,251),zIndex:1004,btnFollow:[],init:function(c,b,d){
this.parent(c,b,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.btnFollow.push(ig.game.spawnEntity(EntityButtonReplay,this.pos.x+45,this.pos.y+165));
this.btnFollow.push(ig.game.spawnEntity(EntityButtonOk,
this.pos.x+155,this.pos.y+165));
this.name="popupcomplete"
},backFirstPos:function(){
ig.game.popupOpen="";
this.pos.x=-400;
ig.game.director.reloadLevel()
},closePopup:function(c){
1==c&&(ig.game.levelSelected++,24<ig.game.levelSelected&&(ig.game.levelSelected=24));
this.tween({
pos:{
x:800,y:100
}
},0.4,{
easing:ig.Tween.Easing.Quadratic.EaseOut,onComplete:function(){
this.backFirstPos()
}.bind(this)
}).start()
},callPopup:function(){
ig.game.popupOpen="levelcomplete";
this.tween({
pos:{
x:230,y:100
}
},0.4,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start();

var c=ig.game.idealMove[ig.game.levelSelected-1];
this.boardParent.movement<=c?this.stars=3:this.boardParent.movement<=c+3&&(this.stars=2)
},ready:function(){
this.boardParent=ig.game.getEntityByName("boardcandy");
this.moveBefore=ig.game.movementCount[ig.game.levelSelected-1];
this.stars=1
},update:function(){
this.parent();
for(var c=0;
c<this.btnFollow.length;
c++){
var b=this.btnFollow[c];
b.pos.x=this.pos.x+45+110*c;
b.pos.y=this.pos.y+165
}
},draw:function(){
this.parent();
this.context=ig.system.context;
this.context.font=
"20pt happyhell";
this.context.textAlign="center";
this.context.fillStyle="#000000";
this.context.fillText("LEVEL COMPLETED!",this.pos.x+148,this.pos.y+50);
this.context.font="16pt happyhell";
this.context.fillText("MOVES : "+this.boardParent.movement,this.pos.x+148,this.pos.y+135);
0==this.moveBefore?this.context.fillText("BEST MOVES : - ",this.pos.x+148,this.pos.y+155):this.context.fillText("BEST MOVES : "+this.moveBefore,this.pos.x+148,this.pos.y+155);
for(var c=0;
c<this.stars;
c++)(new ig.Image("media/graphics/game/star.png")).draw(this.pos.x+
99+40*c,this.pos.y+78)
}
})
});
ig.baked=!0;

ig.module("game.entities.board").requires("impact.entity","game.entities.blok-main","game.entities.blok-vertical","game.entities.blok-vertical-long","game.entities.blok-horizontal","game.entities.blok-horizontal-long","game.entities.blok-hint","game.entities.navigation","game.entities.popup-option","game.entities.popup-select-level","game.entities.level-complete").defines(function(){
EntityBoard=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/khung-go-main.png",452,459),zIndex:100,
arrayBoard:[[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0,0]],arrayBlokInGame:[],movement:0,hintMove:0,init:function(c,b,d){
this.parent(c,b,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.hintblok=ig.game.spawnEntity(EntityBlokHint,0,0);
this.levelCreator(ig.game.levelSelected);
this.navigation=ig.game.spawnEntity(EntityNavigation,348,176);
ig.game.spawnEntity(EntityPopupOption,230,600);
ig.game.spawnEntity(EntityPopupSelectLevel,230,600);
ig.game.spawnEntity(EntityLevelComplete,
-400,100);
this.name="boardcandy"
},ready:function(){
for(var c=ig.game.getEntitiesByType(EntityButtonArrow),b=0;
b<c.length;
b++)if(c[b].currentAnim==c[b].anims.left&&1==ig.game.levelSelected)c[b].pos.x=-400;
else if(c[b].currentAnim==c[b].anims.right){
var d=!1;
1==ig.game.lockLevel[ig.game.levelSelected]&&(d=!0);
if(24==ig.game.levelSelected||!d)c[b].pos.x=-400
}1==ig.game.levelSelected?this.flagHint=[0,0,0,0,0]:2==ig.game.levelSelected?this.flagHint=[0,0,0,0,0,0,0]:3==ig.game.levelSelected?this.flagHint=
[0,0,0,0,0,0,0,0,0]:4==ig.game.levelSelected?this.flagHint=[0,0,0,0,0,0,0,0,0]:5==ig.game.levelSelected?this.flagHint=[0,0,0,0,0,0,0]:6==ig.game.levelSelected?this.flagHint=[0,0,0,0,0,0,0,0,0,0]:7==ig.game.levelSelected?this.flagHint=[0,0,0,0,0,0,0,0,0,0]:8==ig.game.levelSelected?this.flagHint=[0,0,0,0,0,0,0,0,0,0,0]:9==ig.game.levelSelected?this.flagHint=[0,0,0,0,0,0,0,0,0,0,0,0]:10==ig.game.levelSelected?this.flagHint=[0,0,0,0,0,0,0,0,0,0,0,0]:11==ig.game.levelSelected?this.flagHint=[0,0,0,0,0,
0,0,0,0,0,0,0]:12==ig.game.levelSelected?this.flagHint=[0,0,0,0,0,0,0,0,0,0,0,0,0]:13==ig.game.levelSelected?this.flagHint=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]:14==ig.game.levelSelected?this.flagHint=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]:15==ig.game.levelSelected?this.flagHint=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]:16==ig.game.levelSelected?this.flagHint=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]:17==ig.game.levelSelected?this.flagHint=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]:18==ig.game.levelSelected?this.flagHint=
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]:19==ig.game.levelSelected?this.flagHint=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]:20==ig.game.levelSelected?this.flagHint=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]:21==ig.game.levelSelected?this.flagHint=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]:22==ig.game.levelSelected?this.flagHint=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]:23==ig.game.levelSelected?this.flagHint=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]:24==ig.game.levelSelected&&
(this.flagHint=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0])
},levelCreator:function(c){
this.clearBlok();
1==c?(this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,412,368,{
nameblok:"b1"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVerticalLong,220,240,{
nameblok:"b2"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokMain,284,176)),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVerticalLong,412,176,{
nameblok:"b3"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,
220,112,{
nameblok:"b4"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,476,112,{
nameblok:"b5"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,540,112,{
nameblok:"b6"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,220,48,{
nameblok:"b7"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,476,48,{
nameblok:"b8"
}))):2==c?(this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,348,368,{
nameblok:"b1"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,
220,304,{
nameblok:"b2"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,284,304,{
nameblok:"b3"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,412,304,{
nameblok:"b4"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokMain,220,176)),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,348,176,{
nameblok:"b5"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,284,112,{
nameblok:"b6"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,
476,112,{
nameblok:"b7"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,220,48,{
nameblok:"b8"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVerticalLong,412,48,{
nameblok:"b9"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,476,48,{
nameblok:"b10"
}))):3==c?(this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,476,368,{
nameblok:"b1"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,220,304,{
nameblok:"b2"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,
348,240,{
nameblok:"b3"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVerticalLong,412,240,{
nameblok:"b4"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,476,240,{
nameblok:"b5"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokMain,284,176)),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,348,48,{
nameblok:"b6"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVerticalLong,540,48,{
nameblok:"b7"
}))):4==c?(this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,
348,368,{
nameblok:"b1"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,284,240,{
nameblok:"b2"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,348,240,{
nameblok:"b3"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontalLong,412,240,{
nameblok:"b4"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokMain,284,176)),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVerticalLong,220,112,{
nameblok:"b5"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,
412,112,{
nameblok:"b6"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,476,112,{
nameblok:"b7"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVerticalLong,540,48,{
nameblok:"b8"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontalLong,348,48,{
nameblok:"b9"
}))):5==c?(this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,476,368,{
nameblok:"b1"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,284,304,{
nameblok:"b2"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,
220,240,{
nameblok:"b3"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVerticalLong,348,240,{
nameblok:"b4"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,412,240,{
nameblok:"b5"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,476,240,{
nameblok:"b6"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokMain,284,176)),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,412,112,{
nameblok:"b7"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,
348,48,{
nameblok:"b8"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVerticalLong,540,48,{
nameblok:"b9"
}))):6==c?(this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,348,368,{
nameblok:"b1"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,476,368,{
nameblok:"b2"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVerticalLong,284,240,{
nameblok:"b3"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,476,240,{
nameblok:"b4"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokMain,
284,176)),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,220,112,{
nameblok:"b5"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,476,112,{
nameblok:"b6"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,348,48,{
nameblok:"b7"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVerticalLong,540,48,{
nameblok:"b8"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,412,48,{
nameblok:"b9"
}))):7==c?(this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,
476,368,{
nameblok:"b1"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,348,368,{
nameblok:"b2"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,284,304,{
nameblok:"b3"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,348,304,{
nameblok:"b4"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,220,240,{
nameblok:"b5"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokMain,220,176)),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,
348,176,{
nameblok:"b6"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,412,176,{
nameblok:"b7"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVerticalLong,540,176,{
nameblok:"b8"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,348,112,{
nameblok:"b9"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVerticalLong,476,112,{
nameblok:"b10"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,284,48,{
nameblok:"b11"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,
476,48,{
nameblok:"b12"
}))):8==c?(this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,476,368,{
nameblok:"b1"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,284,304,{
nameblok:"b2"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,412,304,{
nameblok:"b3"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,476,304,{
nameblok:"b4"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,348,240,{
nameblok:"b5"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokMain,
412,176)),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVerticalLong,220,176,{
nameblok:"b6"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVerticalLong,348,48,{
nameblok:"b7"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,412,48,{
nameblok:"b8"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVerticalLong,540,48,{
nameblok:"b9"
}))):9==c?(this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontalLong,412,368,{
nameblok:"b1"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,
220,304,{
nameblok:"b2"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,348,304,{
nameblok:"b3"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokMain,220,176)),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,348,176,{
nameblok:"b4"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVerticalLong,412,112,{
nameblok:"b5"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVerticalLong,540,112,{
nameblok:"b6"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,
348,48,{
nameblok:"b7"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,476,48,{
nameblok:"b8"
}))):10==c?(this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,348,368,{
nameblok:"b1"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,476,368,{
nameblok:"b2"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,220,304,{
nameblok:"b3"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontalLong,220,240,{
nameblok:"b4"
})),
this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokMain,220,176)),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,476,176,{
nameblok:"b5"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,412,240,{
nameblok:"b6"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,540,240,{
nameblok:"b7"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,540,112,{
nameblok:"b8"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVerticalLong,
348,48,{
nameblok:"b9"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,476,48,{
nameblok:"b10"
}))):11==c?(this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,476,368,{
nameblok:"b1"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,348,240,{
nameblok:"b2"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVerticalLong,412,240,{
nameblok:"b3"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,284,176,{
nameblok:"b4"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokMain,
348,176)),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,540,240,{
nameblok:"b5"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,412,112,{
nameblok:"b6"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVerticalLong,476,176,{
nameblok:"b7"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,284,48,{
nameblok:"b8"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,348,48,{
nameblok:"b9"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,
476,48,{
nameblok:"b10"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,540,112,{
nameblok:"b11"
}))):12==c?(this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,476,368,{
nameblok:"b1"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,348,368,{
nameblok:"b2"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,220,304,{
nameblok:"b3"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,284,304,{
nameblok:"b4"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontalLong,
348,304,{
nameblok:"b5"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontalLong,284,240,{
nameblok:"b6"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,540,240,{
nameblok:"b7"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokMain,284,176)),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,220,112,{
nameblok:"b8"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,348,112,{
nameblok:"b9"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVerticalLong,
476,112,{
nameblok:"b10"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,540,112,{
nameblok:"b11"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontalLong,412,48,{
nameblok:"b12"
}))):13==c?(this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,476,368,{
nameblok:"b1"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,348,304,{
nameblok:"b2"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,412,304,{
nameblok:"b3"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,
220,240,{
nameblok:"b4"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,348,240,{
nameblok:"b5"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokMain,348,176)),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVerticalLong,476,112,{
nameblok:"b6"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,284,48,{
nameblok:"b7"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,412,48,{
nameblok:"b8"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,
476,48,{
nameblok:"b9"
}))):14==c?(this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,412,368,{
nameblok:"b1"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,220,304,{
nameblok:"b2"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontalLong,220,240,{
nameblok:"b3"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,476,240,{
nameblok:"b4"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokMain,284,176)),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVerticalLong,
412,112,{
nameblok:"b5"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,476,112,{
nameblok:"b6"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,540,112,{
nameblok:"b7"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,348,48,{
nameblok:"b8"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontalLong,412,48,{
nameblok:"b9"
}))):15==c?(this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,284,368,{
nameblok:"b1"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,
412,368,{
nameblok:"b2"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,220,304,{
nameblok:"b3"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,476,304,{
nameblok:"b4"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,220,240,{
nameblok:"b5"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,412,240,{
nameblok:"b6"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokMain,220,176)),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVerticalLong,
348,112,{
nameblok:"b7"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,412,112,{
nameblok:"b8"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,220,48,{
nameblok:"b9"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontalLong,284,48,{
nameblok:"b10"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,476,48,{
nameblok:"b11"
}))):16==c?(this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,348,368,{
nameblok:"b1"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,
476,368,{
nameblok:"b2"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,220,304,{
nameblok:"b3"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,284,304,{
nameblok:"b4"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,412,304,{
nameblok:"b5"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,348,240,{
nameblok:"b6"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,540,240,{
nameblok:"b7"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokMain,
220,176)),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,412,176,{
nameblok:"b8"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,348,112,{
nameblok:"b9"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontalLong,412,112,{
nameblok:"b10"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,284,48,{
nameblok:"b11"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,476,48,{
nameblok:"b12"
}))):17==c?(this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontalLong,
284,368,{
nameblok:"b1"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,284,304,{
nameblok:"b2"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,476,304,{
nameblok:"b3"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,412,240,{
nameblok:"b4"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,476,240,{
nameblok:"b5"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokMain,220,176)),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVerticalLong,
348,112,{
nameblok:"b6"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,412,112,{
nameblok:"b7"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,220,48,{
nameblok:"b8"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontalLong,284,48,{
nameblok:"b9"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVerticalLong,540,48,{
nameblok:"b10"
}))):18==c?(this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontalLong,412,368,{
nameblok:"b1"
})),
this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,284,304,{
nameblok:"b2"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,476,304,{
nameblok:"b3"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontalLong,220,240,{
nameblok:"b4"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,412,240,{
nameblok:"b5"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokMain,412,176)),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,
348,112,{
nameblok:"b6"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVerticalLong,220,48,{
nameblok:"b7"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontalLong,284,48,{
nameblok:"b8"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVerticalLong,540,48,{
nameblok:"b9"
}))):19==c?(this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,220,368,{
nameblok:"b1"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,348,368,{
nameblok:"b2"
})),
this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,284,304,{
nameblok:"b3"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,412,304,{
nameblok:"b4"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,220,240,{
nameblok:"b5"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokMain,220,176)),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,412,176,{
nameblok:"b6"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,
220,112,{
nameblok:"b7"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,348,112,{
nameblok:"b8"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontalLong,220,48,{
nameblok:"b9"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,412,48,{
nameblok:"b10"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,540,48,{
nameblok:"b11"
}))):20==c?(this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontalLong,284,368,{
nameblok:"b1"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,
220,304,{
nameblok:"b2"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,348,304,{
nameblok:"b3"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,476,304,{
nameblok:"b4"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,476,240,{
nameblok:"b5"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokMain,220,176)),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,412,176,{
nameblok:"b6"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVerticalLong,
348,112,{
nameblok:"b7"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontalLong,220,48,{
nameblok:"b8"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,412,48,{
nameblok:"b9"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,540,48,{
nameblok:"b10"
}))):21==c?(this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontalLong,348,368,{
nameblok:"b1"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,220,304,{
nameblok:"b2"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,
284,304,{
nameblok:"b3"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,348,304,{
nameblok:"b4"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,220,240,{
nameblok:"b5"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,348,240,{
nameblok:"b6"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokMain,284,176)),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,220,112,{
nameblok:"b7"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVerticalLong,
476,112,{
nameblok:"b8"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVerticalLong,540,112,{
nameblok:"b9"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,348,48,{
nameblok:"b10"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,412,48,{
nameblok:"b11"
}))):22==c?(this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,348,368,{
nameblok:"b1"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,476,368,{
nameblok:"b2"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,
284,304,{
nameblok:"b3"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,412,304,{
nameblok:"b4"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,348,240,{
nameblok:"b5"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,540,240,{
nameblok:"b6"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokMain,284,176)),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,220,112,{
nameblok:"b7"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,
540,112,{
nameblok:"b8"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,220,48,{
nameblok:"b9"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,348,48,{
nameblok:"b10"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVerticalLong,412,48,{
nameblok:"b11"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,476,48,{
nameblok:"b12"
}))):23==c?(this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontalLong,284,368,{
nameblok:"b1"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,
220,304,{
nameblok:"b2"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,348,240,{
nameblok:"b3"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,412,240,{
nameblok:"b4"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,476,240,{
nameblok:"b5"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,220,176,{
nameblok:"b6"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokMain,284,176)),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,
220,112,{
nameblok:"b7"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,412,112,{
nameblok:"b8"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,220,48,{
nameblok:"b9"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,348,48,{
nameblok:"b10"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,476,48,{
nameblok:"b11"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,540,48,{
nameblok:"b12"
}))):24==c&&(this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,
348,304,{
nameblok:"b1"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,476,304,{
nameblok:"b2"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,284,240,{
nameblok:"b3"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontalLong,412,240,{
nameblok:"b4"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokMain,220,176)),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,348,176,{
nameblok:"b5"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,
540,112,{
nameblok:"b6"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,220,48,{
nameblok:"b7"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokHorizontal,284,48,{
nameblok:"b8"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVertical,412,48,{
nameblok:"b9"
})),this.arrayBlokInGame.push(ig.game.spawnEntity(EntityBlokVerticalLong,476,48,{
nameblok:"b10"
})));
this.checkEveryBoardArray()
},clearBlok:function(){
for(var c=0;
c<this.arrayBlokInGame.length;
c++)this.arrayBlokInGame[c].kill();

this.arrayBlokInGame=[]
},addBlok:function(){

},checkEveryBoardArray:function(c){
this.clearBoardArray();
this.addingBoardArray(c)
},clearBoardArray:function(){
for(var c=0;
6>c;
c++)for(var b=0;
6>b;
b++)this.arrayBoard[c][b]=0
},addingBoardArray:function(){
for(var c=0;
c<this.arrayBlokInGame.length;
c++){
var b=this.arrayBlokInGame[c];
"function"==typeof b.checkBlokPos&&(b=b.checkBlokPos(),this.addingGridBoard(b.posX,b.posY,b.width,b.height))
}this.checkWinCondition()
},addingGridBoard:function(c,b,d,j){
for(;
1<
d;
)this.arrayBoard[c+(d-1)][b]=1,d--;
for(;
1<j;
)this.arrayBoard[c][b+(j-1)]=1,j--;
this.arrayBoard[c][b]=1
},checkWinCondition:function(){
if(ig.game.winLevel){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.win);
ig.game.hintActive=!1;
ig.game.hintCatch=null;
ig.game.lockLevel[ig.game.levelSelected]=1;
ig.game.winLevel=!1;
var c=ig.game.movementCount[ig.game.levelSelected-1];
if(0==c||c>this.movement+1)ig.game.movementCount[ig.game.levelSelected-1]=this.movement+1;
ig.game.savePlayerStats();
c=ig.game.getEntityByName("mainblok");

"function"==typeof c.goingOutSide&&c.goingOutSide()
}
},hint:function(){
ig.game.hintActive=!0;
var c=ig.game.getEntityByName("fade");
"function"==typeof c.callFade&&c.callFade(2)
},hintGive:function(){
if(1==ig.game.levelSelected){
for(var c=0;
c<this.flagHint.length&&0!=this.flagHint[c];
)c++;
if(0==c){
var b=ig.game.getEntityByName("b1");
ig.game.hintCatch=b;
"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b);
"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(284,368,3);

284==b.pos.x&&368==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)
}else 1==c?(b=ig.game.getEntityByName("b3"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(412,240,2),412==b.pos.x&&240==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):2==c?(b=ig.game.getEntityByName("b5"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),
"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(476,240,1),476==b.pos.x&&240==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):3==c?(b=ig.game.getEntityByName("b6"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(540,240,1),540==b.pos.x&&240==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):4==c&&(b=ig.game.getEntityByName("mainblok"),ig.game.hintCatch=b,
"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.clearDraw&&this.hintblok.clearDraw())
}else if(2==ig.game.levelSelected){
for(c=0;
c<this.flagHint.length&&0!=this.flagHint[c];
)c++;
0==c?(b=ig.game.getEntityByName("b1"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(476,368,3),476==b.pos.x&&368==b.pos.y&&null==ig.game.blockCatch&&
(this.flagHint[c]=1)):1==c?(b=ig.game.getEntityByName("b4"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(476,304,3),476==b.pos.x&&304==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):2==c?(b=ig.game.getEntityByName("b5"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(348,
304,1),348==b.pos.x&&304==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):3==c?(b=ig.game.getEntityByName("b9"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(412,240,2),412==b.pos.x&&240==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):4==c?(b=ig.game.getEntityByName("b10"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,
b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(348,48,3),348==b.pos.x&&48==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):5==c?(b=ig.game.getEntityByName("b7"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(476,48,1),476==b.pos.x&&48==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):6==c&&(b=ig.game.getEntityByName("mainblok"),ig.game.hintCatch=b,
"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.clearDraw&&this.hintblok.clearDraw())
}else if(3==ig.game.levelSelected){
for(c=0;
c<this.flagHint.length&&0!=this.flagHint[c];
)c++;
0==c?(b=ig.game.getEntityByName("b6"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,48,3),220==b.pos.x&&48==b.pos.y&&null==ig.game.blockCatch&&
(this.flagHint[c]=1)):1==c?(b=ig.game.getEntityByName("mainblok"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,176,5),220==b.pos.x&&176==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):2==c?(b=ig.game.getEntityByName("b3"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(b.pos.x,
48,1),348==b.pos.x&&48==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):3==c?(b=ig.game.getEntityByName("b4"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(b.pos.x,48,2),412==b.pos.x&&48==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):4==c?(b=ig.game.getEntityByName("b1"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,
b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(284,368,3),284==b.pos.x&&368==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):5==c?(b=ig.game.getEntityByName("b5"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,240,3),220==b.pos.x&&240==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):6==c?(b=ig.game.getEntityByName("b4"),ig.game.hintCatch=b,"function"==
typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(b.pos.x,240,2),240==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):7==c?(b=ig.game.getEntityByName("b7"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(b.pos.x,240,2),240==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):8==c&&(b=ig.game.getEntityByName("mainblok"),
ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.clearDraw&&this.hintblok.clearDraw())
}else if(4==ig.game.levelSelected){
for(c=0;
c<this.flagHint.length&&0!=this.flagHint[c];
)c++;
0==c?(b=ig.game.getEntityByName("b5"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,48,2),220==b.pos.x&&48==b.pos.y&&null==
ig.game.blockCatch&&(this.flagHint[c]=1)):1==c?(b=ig.game.getEntityByName("b1"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(412,368,3),412==b.pos.x&&368==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):2==c?(b=ig.game.getEntityByName("b2"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&
this.hintblok.drawing(b.pos.x,304,1),304==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):3==c?(b=ig.game.getEntityByName("b3"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(b.pos.x,304,1),304==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):4==c?(b=ig.game.getEntityByName("b4"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,
b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,240,4),220==b.pos.x&&240==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):5==c?(b=ig.game.getEntityByName("b6"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(b.pos.x,240,1),240==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):6==c?(b=ig.game.getEntityByName("b7"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&
this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(b.pos.x,240,1),240==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):7==c?(b=ig.game.getEntityByName("b8"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(b.pos.x,240,2),240==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):8==c&&(b=ig.game.getEntityByName("mainblok"),ig.game.hintCatch=
b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.clearDraw&&this.hintblok.clearDraw())
}else if(5==ig.game.levelSelected){
for(c=0;
c<this.flagHint.length&&0!=this.flagHint[c];
)c++;
0==c?(b=ig.game.getEntityByName("b8"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(284,48,3),284==b.pos.x&&48==b.pos.y&&null==ig.game.blockCatch&&
(this.flagHint[c]=1)):1==c?(b=ig.game.getEntityByName("b7"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(284,112,3),284==b.pos.x&&112==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):2==c?(b=ig.game.getEntityByName("b5"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(b.pos.x,
48,1),48==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):3==c?(b=ig.game.getEntityByName("b1"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(412,368,3),412==b.pos.x&&368==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):4==c?(b=ig.game.getEntityByName("b6"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&
this.hintblok.drawing(412,240,3),412==b.pos.x&&240==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):5==c?(b=ig.game.getEntityByName("b9"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(540,240,2),540==b.pos.x&&240==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):6==c&&(b=ig.game.getEntityByName("mainblok"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&
this.navigation.changePos(2,b),"function"==typeof this.hintblok.clearDraw&&this.hintblok.clearDraw())
}else if(6==ig.game.levelSelected){
for(c=0;
c<this.flagHint.length&&0!=this.flagHint[c];
)c++;
0==c?(b=ig.game.getEntityByName("mainblok"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,176,5),220==b.pos.x&&176==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):1==c?(b=ig.game.getEntityByName("b7"),
ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(348,240,1),348==b.pos.x&&240==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):2==c?(b=ig.game.getEntityByName("mainblok"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(348,176,5),348==b.pos.x&&176==b.pos.y&&null==ig.game.blockCatch&&
(this.flagHint[c]=1)):3==c?(b=ig.game.getEntityByName("b3"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(b.pos.x,176,2),176==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):4==c?(b=ig.game.getEntityByName("b1"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,
368,3),220==b.pos.x&&368==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):5==c?(b=ig.game.getEntityByName("b2"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(348,368,3),348==b.pos.x&&368==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):6==c?(b=ig.game.getEntityByName("b9"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,
b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(348,48,3),348==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):7==c?(b=ig.game.getEntityByName("b6"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(b.pos.x,48,1),48==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):8==c?(b=ig.game.getEntityByName("b8"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&
this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(b.pos.x,240,2),240==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):9==c&&(b=ig.game.getEntityByName("mainblok"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.clearDraw&&this.hintblok.clearDraw())
}else if(7==ig.game.levelSelected){
for(c=0;
c<this.flagHint.length&&0!=this.flagHint[c];
)c++;
0==c?(b=ig.game.getEntityByName("b3"),
ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(284,240,1),284==b.pos.x&&240==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):1==c?(b=ig.game.getEntityByName("b2"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,368,3),220==b.pos.x&&368==b.pos.y&&null==ig.game.blockCatch&&
(this.flagHint[c]=1)):2==c?(b=ig.game.getEntityByName("b1"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(348,368,3),348==b.pos.x&&368==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):3==c?(b=ig.game.getEntityByName("b9"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,
112,3),220==b.pos.x&&112==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):4==c?(b=ig.game.getEntityByName("b11"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,48,3),220==b.pos.x&&48==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):5==c?(b=ig.game.getEntityByName("b6"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),
"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(b.pos.x,48,1),48==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):6==c?(b=ig.game.getEntityByName("b7"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(b.pos.x,48,1),48==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):7==c?(b=ig.game.getEntityByName("b10"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&
this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(b.pos.x,240,2),240==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):8==c?(b=ig.game.getEntityByName("b8"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(b.pos.x,240,2),240==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):9==c&&(b=ig.game.getEntityByName("mainblok"),ig.game.hintCatch=
b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.clearDraw&&this.hintblok.clearDraw())
}else if(8==ig.game.levelSelected){
for(c=0;
c<this.flagHint.length&&0!=this.flagHint[c];
)c++;
0==c?(b=ig.game.getEntityByName("b6"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,48,2),220==b.pos.x&&48==b.pos.y&&null==ig.game.blockCatch&&
(this.flagHint[c]=1)):1==c?(b=ig.game.getEntityByName("b5"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,240,3),220==b.pos.x&&240==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):2==c?(b=ig.game.getEntityByName("b2"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,
304,3),220==b.pos.x&&304==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):3==c?(b=ig.game.getEntityByName("b7"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(b.pos.x,240,2),240==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):4==c?(b=ig.game.getEntityByName("mainblok"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==
typeof this.hintblok.drawing&&this.hintblok.drawing(284,176,5),284==b.pos.x&&176==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):5==c?(b=ig.game.getEntityByName("b8"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(284,48,3),48==b.pos.y&&284==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):6==c?(b=ig.game.getEntityByName("b3"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&
this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(b.pos.x,48,1),48==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):7==c?(b=ig.game.getEntityByName("b4"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(412,304,3),304==b.pos.y&&412==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):8==c?(b=ig.game.getEntityByName("b1"),ig.game.hintCatch=
b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(412,368,3),368==b.pos.y&&412==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):9==c?(b=ig.game.getEntityByName("b9"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(540,240,2),240==b.pos.y&&540==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=
1)):10==c&&(b=ig.game.getEntityByName("mainblok"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.clearDraw&&this.hintblok.clearDraw())
}else if(9==ig.game.levelSelected){
for(c=0;
c<this.flagHint.length&&0!=this.flagHint[c];
)c++;
0==c?(b=ig.game.getEntityByName("b3"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(412,
304,3),412==b.pos.x&&304==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):1==c?(b=ig.game.getEntityByName("b4"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(348,240,1),348==b.pos.x&&240==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):2==c?(b=ig.game.getEntityByName("mainblok"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,
b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(284,176,5),284==b.pos.x&&176==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):3==c?(b=ig.game.getEntityByName("b2"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(b.pos.x,48,1),48==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):4==c?(b=ig.game.getEntityByName("mainblok"),ig.game.hintCatch=b,"function"==
typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,176,5),220==b.pos.x&&176==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):5==c?(b=ig.game.getEntityByName("b4"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(348,176,1),176==b.pos.y&&348==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):
6==c?(b=ig.game.getEntityByName("b3"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,304,3),220==b.pos.x&&304==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):7==c?(b=ig.game.getEntityByName("b1"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,368,4),368==
b.pos.y&&220==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):8==c?(b=ig.game.getEntityByName("b5"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(412,240,2),240==b.pos.y&&412==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):9==c?(b=ig.game.getEntityByName("b6"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==
typeof this.hintblok.drawing&&this.hintblok.drawing(540,240,2),240==b.pos.y&&540==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):10==c?(b=ig.game.getEntityByName("b4"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(348,240,1),240==b.pos.y&&348==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):11==c&&(b=ig.game.getEntityByName("mainblok"),ig.game.hintCatch=b,"function"==
typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.clearDraw&&this.hintblok.clearDraw())
}else if(10==ig.game.levelSelected){
for(c=0;
c<this.flagHint.length&&0!=this.flagHint[c];
)c++;
0==c?(b=ig.game.getEntityByName("b6"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(412,112,1),412==b.pos.x&&112==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=
1)):1==c?(b=ig.game.getEntityByName("b5"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(476,112,1),476==b.pos.x&&112==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):2==c?(b=ig.game.getEntityByName("b1"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,368,3),220==
b.pos.x&&368==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):3==c?(b=ig.game.getEntityByName("b2"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(412,368,3),412==b.pos.x&&368==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):4==c?(b=ig.game.getEntityByName("b7"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==
typeof this.hintblok.drawing&&this.hintblok.drawing(540,304,1),540==b.pos.x&&304==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):5==c?(b=ig.game.getEntityByName("b4"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(412,240,4),240==b.pos.y&&412==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):6==c?(b=ig.game.getEntityByName("b9"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&
this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(b.pos.x,240,2),240==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):7==c?(b=ig.game.getEntityByName("b10"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(284,48,3),48==b.pos.y&&284==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):8==c?(b=ig.game.getEntityByName("b6"),ig.game.hintCatch=
b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(412,48,1),48==b.pos.y&&412==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):9==c?(b=ig.game.getEntityByName("b5"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(476,48,1),48==b.pos.y&&476==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=
1)):10==c?(b=ig.game.getEntityByName("b8"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(540,48,1),48==b.pos.y&&540==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):11==c&&(b=ig.game.getEntityByName("mainblok"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.clearDraw&&this.hintblok.clearDraw())
}else if(11==
ig.game.levelSelected){
for(c=0;
c<this.flagHint.length&&0!=this.flagHint[c];
)c++;
0==c?(b=ig.game.getEntityByName("b4"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(284,240,1),284==b.pos.x&&240==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):1==c?(b=ig.game.getEntityByName("mainblok"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,
b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(284,176,5),284==b.pos.x&&176==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):2==c?(b=ig.game.getEntityByName("b3"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(412,176,2),412==b.pos.x&&176==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):3==c?(b=ig.game.getEntityByName("b1"),ig.game.hintCatch=b,"function"==
typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(284,368,3),284==b.pos.x&&368==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):4==c?(b=ig.game.getEntityByName("b3"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(412,240,2),412==b.pos.x&&240==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):
5==c?(b=ig.game.getEntityByName("b7"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(476,240,2),240==b.pos.y&&476==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):6==c?(b=ig.game.getEntityByName("mainblok"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(412,176,5),
412==b.pos.x&&176==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):7==c?(b=ig.game.getEntityByName("b8"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(284,112,1),112==b.pos.y&&284==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):8==c?(b=ig.game.getEntityByName("b9"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==
typeof this.hintblok.drawing&&this.hintblok.drawing(284,48,3),48==b.pos.y&&284==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):9==c?(b=ig.game.getEntityByName("b10"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(412,48,3),48==b.pos.y&&412==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):10==c?(b=ig.game.getEntityByName("b11"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&
this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(540,48,1),48==b.pos.y&&540==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):11==c&&(b=ig.game.getEntityByName("mainblok"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.clearDraw&&this.hintblok.clearDraw())
}else if(12==ig.game.levelSelected){
for(c=0;
c<this.flagHint.length&&0!=this.flagHint[c];
)c++;
0==c?(b=ig.game.getEntityByName("b12"),
ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(284,48,4),284==b.pos.x&&48==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):1==c?(b=ig.game.getEntityByName("b10"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(476,48,2),476==b.pos.x&&48==b.pos.y&&null==ig.game.blockCatch&&
(this.flagHint[c]=1)):2==c?(b=ig.game.getEntityByName("mainblok"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(348,176,5),348==b.pos.x&&176==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):3==c?(b=ig.game.getEntityByName("b6"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(348,
240,4),348==b.pos.x&&240==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):4==c?(b=ig.game.getEntityByName("b3"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,240,1),240==b.pos.y&&220==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):5==c?(b=ig.game.getEntityByName("b4"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,
b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(284,112,1),284==b.pos.x&&112==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):6==c?(b=ig.game.getEntityByName("b2"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,368,3),368==b.pos.y&&220==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):7==c?(b=ig.game.getEntityByName("b1"),ig.game.hintCatch=b,"function"==
typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(348,368,3),368==b.pos.y&&348==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):8==c?(b=ig.game.getEntityByName("b5"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(284,304,4),304==b.pos.y&&284==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):
9==c?(b=ig.game.getEntityByName("b6"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(284,240,4),240==b.pos.y&&284==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):10==c?(b=ig.game.getEntityByName("b10"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(476,240,2),240==
b.pos.y&&476==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):11==c?(b=ig.game.getEntityByName("b11"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(540,48,1),48==b.pos.y&&540==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):12==c&&(b=ig.game.getEntityByName("mainblok"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==
typeof this.hintblok.clearDraw&&this.hintblok.clearDraw())
}else if(13==ig.game.levelSelected){
for(c=0;
c<this.flagHint.length&&0!=this.flagHint[c];
)c++;
0==c?(b=ig.game.getEntityByName("b7"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,48,3),220==b.pos.x&&48==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):1==c?(b=ig.game.getEntityByName("mainblok"),ig.game.hintCatch=b,"function"==
typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,176,5),220==b.pos.x&&176==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):2==c?(b=ig.game.getEntityByName("b8"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(412,112,1),412==b.pos.x&&112==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):
3==c?(b=ig.game.getEntityByName("b9"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(348,48,3),348==b.pos.x&&48==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):4==c?(b=ig.game.getEntityByName("b6"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(476,48,2),476==b.pos.x&&
48==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):5==c?(b=ig.game.getEntityByName("b5"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(476,240,3),240==b.pos.y&&476==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):6==c?(b=ig.game.getEntityByName("b2"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&
this.hintblok.drawing(348,240,1),348==b.pos.x&&240==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):7==c?(b=ig.game.getEntityByName("b3"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(412,240,1),240==b.pos.y&&412==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):8==c?(b=ig.game.getEntityByName("b1"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,
b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,368,3),368==b.pos.y&&220==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):9==c?(b=ig.game.getEntityByName("b2"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(348,304,1),304==b.pos.y&&348==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):10==c?(b=ig.game.getEntityByName("b3"),ig.game.hintCatch=b,"function"==
typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(412,304,1),304==b.pos.y&&412==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):11==c?(b=ig.game.getEntityByName("b5"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(348,240,3),240==b.pos.y&&348==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):
12==c?(b=ig.game.getEntityByName("b6"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(476,240,2),240==b.pos.y&&476==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):13==c?(b=ig.game.getEntityByName("b9"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(476,48,3),48==
b.pos.y&&476==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):14==c?(b=ig.game.getEntityByName("b8"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(412,48,1),48==b.pos.y&&412==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):15==c&&(b=ig.game.getEntityByName("mainblok"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==
typeof this.hintblok.clearDraw&&this.hintblok.clearDraw())
}else if(14==ig.game.levelSelected){
for(c=0;
c<this.flagHint.length&&0!=this.flagHint[c];
)c++;
0==c?(b=ig.game.getEntityByName("mainblok"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,176,5),220==b.pos.x&&176==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):1==c?(b=ig.game.getEntityByName("b8"),ig.game.hintCatch=b,
"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(348,112,1),348==b.pos.x&&112==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):2==c?(b=ig.game.getEntityByName("b9"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,48,4),220==b.pos.x&&48==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=
1)):3==c?(b=ig.game.getEntityByName("b5"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(412,48,2),412==b.pos.x&&48==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):4==c?(b=ig.game.getEntityByName("b1"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(284,368,3),284==
b.pos.x&&368==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):5==c?(b=ig.game.getEntityByName("b4"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(476,304,1),304==b.pos.y&&476==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):6==c?(b=ig.game.getEntityByName("b3"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==
typeof this.hintblok.drawing&&this.hintblok.drawing(412,240,4),412==b.pos.x&&240==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):7==c?(b=ig.game.getEntityByName("b8"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(348,240,1),240==b.pos.y&&348==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):8==c?(b=ig.game.getEntityByName("mainblok"),ig.game.hintCatch=b,"function"==
typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(284,176,5),176==b.pos.y&&284==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):9==c?(b=ig.game.getEntityByName("b2"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,112,1),112==b.pos.y&&220==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):
10==c?(b=ig.game.getEntityByName("b1"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,368,3),368==b.pos.y&&220==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):11==c?(b=ig.game.getEntityByName("b8"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(348,304,1),304==
b.pos.y&&348==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):12==c?(b=ig.game.getEntityByName("b3"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,240,4),240==b.pos.y&&220==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):13==c?(b=ig.game.getEntityByName("b5"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==
typeof this.hintblok.drawing&&this.hintblok.drawing(412,240,2),240==b.pos.y&&412==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):14==c?(b=ig.game.getEntityByName("b6"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(476,48,1),48==b.pos.y&&476==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):15==c?(b=ig.game.getEntityByName("b7"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&
this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(540,48,1),48==b.pos.y&&540==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):16==c&&(b=ig.game.getEntityByName("mainblok"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.clearDraw&&this.hintblok.clearDraw())
}else if(15==ig.game.levelSelected){
for(c=0;
c<this.flagHint.length&&0!=this.flagHint[c];
)c++;
0==c?(b=ig.game.getEntityByName("b11"),
ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(476,112,1),476==b.pos.x&&112==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):1==c?(b=ig.game.getEntityByName("b10"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(412,48,4),412==b.pos.x&&48==b.pos.y&&null==ig.game.blockCatch&&
(this.flagHint[c]=1)):2==c?(b=ig.game.getEntityByName("b7"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(348,48,2),348==b.pos.x&&48==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):3==c?(b=ig.game.getEntityByName("b2"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(476,
368,3),476==b.pos.x&&368==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):4==c?(b=ig.game.getEntityByName("b6"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(412,304,1),412==b.pos.x&&304==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):5==c?(b=ig.game.getEntityByName("b5"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,
b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(476,240,3),240==b.pos.y&&476==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):6==c?(b=ig.game.getEntityByName("b3"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,240,1),220==b.pos.x&&240==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):7==c?(b=ig.game.getEntityByName("b1"),ig.game.hintCatch=b,"function"==
typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,368,3),368==b.pos.y&&220==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):8==c?(b=ig.game.getEntityByName("b7"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(348,240,2),240==b.pos.y&&348==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):
9==c?(b=ig.game.getEntityByName("mainblok"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(284,176,5),176==b.pos.y&&284==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):10==c?(b=ig.game.getEntityByName("b9"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,112,1),
112==b.pos.y&&220==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):11==c?(b=ig.game.getEntityByName("b10"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,48,4),48==b.pos.y&&220==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):12==c?(b=ig.game.getEntityByName("b8"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==
typeof this.hintblok.drawing&&this.hintblok.drawing(412,48,1),48==b.pos.y&&412==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):13==c?(b=ig.game.getEntityByName("b11"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(476,48,1),48==b.pos.y&&476==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):14==c&&(b=ig.game.getEntityByName("mainblok"),ig.game.hintCatch=b,"function"==
typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.clearDraw&&this.hintblok.clearDraw())
}else if(16==ig.game.levelSelected){
for(c=0;
c<this.flagHint.length&&0!=this.flagHint[c];
)c++;
0==c?(b=ig.game.getEntityByName("b3"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,240,1),220==b.pos.x&&240==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=
1)):1==c?(b=ig.game.getEntityByName("b4"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(284,240,1),284==b.pos.x&&240==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):2==c?(b=ig.game.getEntityByName("b1"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,368,3),220==
b.pos.x&&368==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):3==c?(b=ig.game.getEntityByName("b11"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,48,3),220==b.pos.x&&48==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):4==c?(b=ig.game.getEntityByName("b9"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==
typeof this.hintblok.drawing&&this.hintblok.drawing(348,48,1),348==b.pos.x&&48==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):5==c?(b=ig.game.getEntityByName("b7"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(540,176,1),176==b.pos.y&&540==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):6==c?(b=ig.game.getEntityByName("b5"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&
this.navigation.changePos(2,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(476,304,3),476==b.pos.x&&304==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):7==c?(b=ig.game.getEntityByName("b8"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(412,240,1),240==b.pos.y&&412==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):8==c?(b=ig.game.getEntityByName("mainblok"),
ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(412,176,5),176==b.pos.y&&412==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):9==c?(b=ig.game.getEntityByName("b6"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(348,304,1),304==b.pos.y&&348==b.pos.x&&null==ig.game.blockCatch&&
(this.flagHint[c]=1)):10==c?(b=ig.game.getEntityByName("b9"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(348,176,1),176==b.pos.y&&348==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):11==c?(b=ig.game.getEntityByName("b10"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,
112,4),112==b.pos.y&&220==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):12==c?(b=ig.game.getEntityByName("b12"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(412,48,3),48==b.pos.y&&412==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):13==c?(b=ig.game.getEntityByName("b7"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,
b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(540,48,1),48==b.pos.y&&540==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):14==c&&(b=ig.game.getEntityByName("mainblok"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.clearDraw&&this.hintblok.clearDraw())
}else if(17==ig.game.levelSelected){
for(c=0;
c<this.flagHint.length&&0!=this.flagHint[c];
)c++;
0==c?(b=ig.game.getEntityByName("b1"),ig.game.hintCatch=
b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,368,4),220==b.pos.x&&368==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):1==c?(b=ig.game.getEntityByName("b4"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(412,304,1),412==b.pos.x&&304==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=
1)):2==c?(b=ig.game.getEntityByName("b5"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(412,240,3),412==b.pos.x&&240==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):3==c?(b=ig.game.getEntityByName("b10"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(540,112,2),
540==b.pos.x&&112==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):4==c?(b=ig.game.getEntityByName("b9"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(412,48,4),412==b.pos.x&&48==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):5==c?(b=ig.game.getEntityByName("b6"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==
typeof this.hintblok.drawing&&this.hintblok.drawing(348,48,2),48==b.pos.y&&348==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):6==c?(b=ig.game.getEntityByName("b5"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,240,3),220==b.pos.x&&240==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):7==c?(b=ig.game.getEntityByName("b4"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&
this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(412,240,1),240==b.pos.y&&412==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):8==c?(b=ig.game.getEntityByName("b3"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(476,240,1),240==b.pos.y&&476==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):9==c?(b=ig.game.getEntityByName("b1"),
ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(412,368,4),368==b.pos.y&&412==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):10==c?(b=ig.game.getEntityByName("b2"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,304,3),304==b.pos.y&&220==b.pos.x&&null==ig.game.blockCatch&&
(this.flagHint[c]=1)):11==c?(b=ig.game.getEntityByName("b6"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(348,240,2),240==b.pos.y&&348==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):12==c?(b=ig.game.getEntityByName("mainblok"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(284,
176,5),176==b.pos.y&&284==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):13==c?(b=ig.game.getEntityByName("b8"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,112,1),112==b.pos.y&&220==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):14==c?(b=ig.game.getEntityByName("b9"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,
b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,48,4),48==b.pos.y&&220==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):15==c?(b=ig.game.getEntityByName("b7"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(412,48,1),48==b.pos.y&&412==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):16==c?(b=ig.game.getEntityByName("mainblok"),ig.game.hintCatch=b,
"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(412,176,5),176==b.pos.y&&412==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):17==c?(b=ig.game.getEntityByName("b6"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(348,176,1),176==b.pos.y&&348==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=
1)):18==c?(b=ig.game.getEntityByName("b1"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(348,368,4),368==b.pos.y&&348==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):19==c?(b=ig.game.getEntityByName("b10"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(540,240,2),
240==b.pos.y&&540==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):20==c&&(b=ig.game.getEntityByName("mainblok"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.clearDraw&&this.hintblok.clearDraw())
}else if(18==ig.game.levelSelected){
for(c=0;
c<this.flagHint.length&&0!=this.flagHint[c];
)c++;
0==c?(b=ig.game.getEntityByName("b9"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,
b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(540,112,2),540==b.pos.x&&112==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):1==c?(b=ig.game.getEntityByName("b8"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(412,48,4),412==b.pos.x&&48==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):2==c?(b=ig.game.getEntityByName("b6"),ig.game.hintCatch=b,"function"==
typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(348,48,1),348==b.pos.x&&48==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):3==c?(b=ig.game.getEntityByName("mainblok"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(284,176,5),284==b.pos.x&&176==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=
1)):4==c?(b=ig.game.getEntityByName("b5"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(412,112,1),412==b.pos.x&&112==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):5==c?(b=ig.game.getEntityByName("b4"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(348,240,4),240==
b.pos.y&&348==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):6==c?(b=ig.game.getEntityByName("b7"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,240,2),220==b.pos.x&&240==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):7==c?(b=ig.game.getEntityByName("mainblok"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==
typeof this.hintblok.drawing&&this.hintblok.drawing(220,176,5),176==b.pos.y&&220==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):8==c?(b=ig.game.getEntityByName("b6"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(348,112,1),112==b.pos.y&&348==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):9==c?(b=ig.game.getEntityByName("b8"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&
this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,48,4),48==b.pos.y&&220==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):10==c?(b=ig.game.getEntityByName("b9"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(540,48,2),48==b.pos.y&&540==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):11==c?(b=ig.game.getEntityByName("b4"),
ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(412,240,4),240==b.pos.y&&412==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):12==c?(b=ig.game.getEntityByName("b6"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(348,240,1),240==b.pos.y&&348==b.pos.x&&null==ig.game.blockCatch&&
(this.flagHint[c]=1)):13==c?(b=ig.game.getEntityByName("b5"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(412,48,1),48==b.pos.y&&412==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):14==c?(b=ig.game.getEntityByName("mainblok"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(412,
176,5),176==b.pos.y&&412==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):15==c?(b=ig.game.getEntityByName("b6"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(348,112,1),112==b.pos.y&&348==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):16==c?(b=ig.game.getEntityByName("b4"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,
b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(348,240,4),240==b.pos.y&&348==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):17==c?(b=ig.game.getEntityByName("b3"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(348,304,3),304==b.pos.y&&348==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):18==c?(b=ig.game.getEntityByName("b1"),ig.game.hintCatch=b,"function"==
typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(348,368,4),368==b.pos.y&&348==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):19==c?(b=ig.game.getEntityByName("b9"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(540,240,2),240==b.pos.y&&540==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):
20==c&&(b=ig.game.getEntityByName("mainblok"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.clearDraw&&this.hintblok.clearDraw())
}else if(19==ig.game.levelSelected){
for(c=0;
c<this.flagHint.length&&0!=this.flagHint[c];
)c++;
0==c?(b=ig.game.getEntityByName("b4"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(476,
304,3),476==b.pos.x&&304==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):1==c?(b=ig.game.getEntityByName("b2"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(476,368,3),476==b.pos.x&&368==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):2==c?(b=ig.game.getEntityByName("b6"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,
b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(412,304,1),412==b.pos.x&&304==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):3==c?(b=ig.game.getEntityByName("b10"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(412,176,1),412==b.pos.x&&176==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):4==c?(b=ig.game.getEntityByName("b11"),ig.game.hintCatch=b,"function"==
typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(540,176,1),540==b.pos.x&&176==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):5==c?(b=ig.game.getEntityByName("b8"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(348,176,1),176==b.pos.y&&348==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):
6==c?(b=ig.game.getEntityByName("b7"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(476,112,3),476==b.pos.x&&112==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):7==c?(b=ig.game.getEntityByName("b9"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(412,48,4),48==b.pos.y&&
412==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):8==c?(b=ig.game.getEntityByName("b8"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(348,48,1),48==b.pos.y&&348==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):9==c?(b=ig.game.getEntityByName("mainblok"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.drawing&&
this.hintblok.drawing(284,176,5),176==b.pos.y&&284==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):10==c?(b=ig.game.getEntityByName("b5"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,48,1),48==b.pos.y&&220==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):11==c?(b=ig.game.getEntityByName("mainblok"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&
this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,176,5),176==b.pos.y&&220==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):12==c?(b=ig.game.getEntityByName("b3"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,304,3),304==b.pos.y&&220==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):13==c?(b=ig.game.getEntityByName("b8"),
ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(348,304,1),304==b.pos.y&&348==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):14==c?(b=ig.game.getEntityByName("mainblok"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(284,176,5),176==b.pos.y&&284==b.pos.x&&null==ig.game.blockCatch&&
(this.flagHint[c]=1)):15==c?(b=ig.game.getEntityByName("b5"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,176,1),176==b.pos.y&&220==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):16==c?(b=ig.game.getEntityByName("b9"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,
48,4),48==b.pos.y&&220==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):17==c?(b=ig.game.getEntityByName("b7"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,112,3),112==b.pos.y&&220==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):18==c?(b=ig.game.getEntityByName("b10"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,
b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(412,48,1),48==b.pos.y&&412==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):19==c?(b=ig.game.getEntityByName("b11"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(540,48,1),48==b.pos.y&&540==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):20==c&&(b=ig.game.getEntityByName("mainblok"),ig.game.hintCatch=
b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.clearDraw&&this.hintblok.clearDraw())
}else if(20==ig.game.levelSelected){
for(c=0;
c<this.flagHint.length&&0!=this.flagHint[c];
)c++;
0==c?(b=ig.game.getEntityByName("b2"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,240,1),220==b.pos.x&&240==b.pos.y&&null==ig.game.blockCatch&&
(this.flagHint[c]=1)):1==c?(b=ig.game.getEntityByName("b1"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,368,4),220==b.pos.x&&368==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):2==c?(b=ig.game.getEntityByName("b3"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(284,
304,3),284==b.pos.x&&304==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):3==c?(b=ig.game.getEntityByName("b6"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(412,304,1),412==b.pos.x&&304==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):4==c?(b=ig.game.getEntityByName("b9"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,
b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(412,112,1),412==b.pos.x&&112==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):5==c?(b=ig.game.getEntityByName("b10"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(540,112,1),112==b.pos.y&&540==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):6==c?(b=ig.game.getEntityByName("b8"),ig.game.hintCatch=b,"function"==
typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(412,48,4),412==b.pos.x&&48==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):7==c?(b=ig.game.getEntityByName("b7"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(348,48,2),48==b.pos.y&&348==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):8==
c?(b=ig.game.getEntityByName("b5"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(284,240,3),240==b.pos.y&&284==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):9==c?(b=ig.game.getEntityByName("b4"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(476,112,1),112==b.pos.y&&
476==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):10==c?(b=ig.game.getEntityByName("b5"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(476,240,3),240==b.pos.y&&476==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):11==c?(b=ig.game.getEntityByName("b7"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&
this.hintblok.drawing(348,112,2),112==b.pos.y&&348==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):12==c?(b=ig.game.getEntityByName("b8"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,48,4),48==b.pos.y&&220==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):13==c?(b=ig.game.getEntityByName("b9"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,
b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(412,48,1),48==b.pos.y&&412==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):14==c?(b=ig.game.getEntityByName("b6"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(412,176,1),176==b.pos.y&&412==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):15==c?(b=ig.game.getEntityByName("b3"),ig.game.hintCatch=b,"function"==
typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(476,304,3),304==b.pos.y&&476==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):16==c?(b=ig.game.getEntityByName("b1"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(412,368,4),368==b.pos.y&&412==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):
17==c?(b=ig.game.getEntityByName("b7"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(348,240,2),240==b.pos.y&&348==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):18==c?(b=ig.game.getEntityByName("b6"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(412,240,1),240==
b.pos.y&&412==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):19==c?(b=ig.game.getEntityByName("b4"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(476,48,1),48==b.pos.y&&476==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):20==c?(b=ig.game.getEntityByName("b10"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==
typeof this.hintblok.drawing&&this.hintblok.drawing(540,48,1),48==b.pos.y&&540==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):21==c&&(b=ig.game.getEntityByName("mainblok"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.clearDraw&&this.hintblok.clearDraw())
}else if(21==ig.game.levelSelected){
for(c=0;
c<this.flagHint.length&&0!=this.flagHint[c];
)c++;
0==c?(b=ig.game.getEntityByName("b7"),ig.game.hintCatch=b,
"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,48,1),220==b.pos.x&&48==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):1==c?(b=ig.game.getEntityByName("mainblok"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,176,5),220==b.pos.x&&176==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=
1)):2==c?(b=ig.game.getEntityByName("b10"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(348,112,1),348==b.pos.x&&112==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):3==c?(b=ig.game.getEntityByName("b11"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(348,48,3),
348==b.pos.x&&48==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):4==c?(b=ig.game.getEntityByName("b9"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(540,48,2),540==b.pos.x&&48==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):5==c?(b=ig.game.getEntityByName("b8"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==
typeof this.hintblok.drawing&&this.hintblok.drawing(476,48,2),48==b.pos.y&&476==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):6==c?(b=ig.game.getEntityByName("b6"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(476,240,3),476==b.pos.x&&240==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):7==c?(b=ig.game.getEntityByName("b4"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&
this.navigation.changePos(2,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(476,304,3),304==b.pos.y&&476==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):8==c?(b=ig.game.getEntityByName("b1"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(412,368,4),368==b.pos.y&&412==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):9==c?(b=ig.game.getEntityByName("b10"),
ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(348,304,1),304==b.pos.y&&348==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):10==c?(b=ig.game.getEntityByName("b5"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(348,240,3),240==b.pos.y&&348==b.pos.x&&null==ig.game.blockCatch&&
(this.flagHint[c]=1)):11==c?(b=ig.game.getEntityByName("mainblok"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(348,176,5),176==b.pos.y&&348==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):12==c?(b=ig.game.getEntityByName("b3"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(284,
48,1),48==b.pos.y&&284==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):13==c?(b=ig.game.getEntityByName("mainblok"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,176,5),176==b.pos.y&&220==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):14==c?(b=ig.game.getEntityByName("b5"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,
b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,240,3),240==b.pos.y&&220==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):15==c?(b=ig.game.getEntityByName("b10"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(348,112,1),112==b.pos.y&&348==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):16==c?(b=ig.game.getEntityByName("b1"),ig.game.hintCatch=b,
"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(284,368,4),368==b.pos.y&&284==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):17==c?(b=ig.game.getEntityByName("b6"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(348,240,3),240==b.pos.y&&348==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=
1)):18==c?(b=ig.game.getEntityByName("b4"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(348,304,3),304==b.pos.y&&348==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):19==c?(b=ig.game.getEntityByName("b8"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(476,240,2),
240==b.pos.y&&476==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):20==c?(b=ig.game.getEntityByName("b9"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(540,240,2),240==b.pos.y&&540==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):21==c?(b=ig.game.getEntityByName("b11"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==
typeof this.hintblok.drawing&&this.hintblok.drawing(412,48,3),48==b.pos.y&&412==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):22==c?(b=ig.game.getEntityByName("b10"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(348,48,1),48==b.pos.y&&348==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):23==c&&(b=ig.game.getEntityByName("mainblok"),ig.game.hintCatch=b,"function"==
typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.clearDraw&&this.hintblok.clearDraw())
}else if(22==ig.game.levelSelected){
for(c=0;
c<this.flagHint.length&&0!=this.flagHint[c];
)c++;
0==c?(b=ig.game.getEntityByName("b8"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(540,48,1),540==b.pos.x&&48==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=
1)):1==c?(b=ig.game.getEntityByName("b6"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(540,176,1),540==b.pos.x&&176==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):2==c?(b=ig.game.getEntityByName("b4"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(476,304,3),476==
b.pos.x&&304==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):3==c?(b=ig.game.getEntityByName("b7"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,240,1),220==b.pos.x&&240==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):4==c?(b=ig.game.getEntityByName("b3"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==
typeof this.hintblok.drawing&&this.hintblok.drawing(284,240,1),284==b.pos.x&&240==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):5==c?(b=ig.game.getEntityByName("b1"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(284,368,3),368==b.pos.y&&284==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):6==c?(b=ig.game.getEntityByName("b11"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&
this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(412,240,2),412==b.pos.x&&240==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):7==c?(b=ig.game.getEntityByName("b12"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(476,112,1),112==b.pos.y&&476==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):8==c?(b=ig.game.getEntityByName("mainblok"),
ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,176,5),176==b.pos.y&&220==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):9==c?(b=ig.game.getEntityByName("b10"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(348,112,1),112==b.pos.y&&348==b.pos.x&&null==ig.game.blockCatch&&
(this.flagHint[c]=1)):10==c?(b=ig.game.getEntityByName("b9"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(412,48,3),48==b.pos.y&&412==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):11==c?(b=ig.game.getEntityByName("b10"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(348,
48,1),48==b.pos.y&&348==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):12==c?(b=ig.game.getEntityByName("mainblok"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(348,176,5),176==b.pos.y&&348==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):13==c?(b=ig.game.getEntityByName("b7"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,
b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,48,1),48==b.pos.y&&220==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):14==c?(b=ig.game.getEntityByName("b3"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(284,48,1),48==b.pos.y&&284==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):15==c?(b=ig.game.getEntityByName("mainblok"),ig.game.hintCatch=b,
"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,176,5),176==b.pos.y&&220==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):16==c?(b=ig.game.getEntityByName("b5"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(348,176,1),176==b.pos.y&&348==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=
1)):17==c?(b=ig.game.getEntityByName("b11"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(412,112,2),112==b.pos.y&&412==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):18==c?(b=ig.game.getEntityByName("b4"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,304,3),
304==b.pos.y&&220==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):19==c?(b=ig.game.getEntityByName("b5"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(348,240,1),240==b.pos.y&&348==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):20==c?(b=ig.game.getEntityByName("b11"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==
typeof this.hintblok.drawing&&this.hintblok.drawing(412,240,2),240==b.pos.y&&412==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):21==c?(b=ig.game.getEntityByName("b12"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(476,240,1),240==b.pos.y&&476==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):22==c?(b=ig.game.getEntityByName("b6"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&
this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(540,240,1),240==b.pos.y&&540==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):23==c&&(b=ig.game.getEntityByName("mainblok"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.clearDraw&&this.hintblok.clearDraw())
}else if(23==ig.game.levelSelected){
for(c=0;
c<this.flagHint.length&&0!=this.flagHint[c];
)c++;
0==c?(b=ig.game.getEntityByName("b11"),
ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(476,112,1),476==b.pos.x&&112==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):1==c?(b=ig.game.getEntityByName("b12"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(540,112,1),540==b.pos.x&&112==b.pos.y&&null==ig.game.blockCatch&&
(this.flagHint[c]=1)):2==c?(b=ig.game.getEntityByName("b10"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(476,48,3),476==b.pos.x&&48==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):3==c?(b=ig.game.getEntityByName("b7"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(284,
112,3),284==b.pos.x&&112==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):4==c?(b=ig.game.getEntityByName("b9"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(284,48,3),284==b.pos.x&&48==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):5==c?(b=ig.game.getEntityByName("b6"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),
"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,48,1),48==b.pos.y&&220==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):6==c?(b=ig.game.getEntityByName("b8"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(412,48,1),412==b.pos.x&&48==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):7==c?(b=ig.game.getEntityByName("b4"),ig.game.hintCatch=b,"function"==
typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(412,176,1),176==b.pos.y&&412==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):8==c?(b=ig.game.getEntityByName("mainblok"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,176,5),176==b.pos.y&&220==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=
1)):9==c?(b=ig.game.getEntityByName("b3"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(348,176,1),176==b.pos.y&&348==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):10==c?(b=ig.game.getEntityByName("b2"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(412,304,3),
304==b.pos.y&&412==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):11==c?(b=ig.game.getEntityByName("b3"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(348,240,1),240==b.pos.y&&348==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):12==c?(b=ig.game.getEntityByName("mainblok"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,
b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(284,176,5),176==b.pos.y&&284==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):13==c?(b=ig.game.getEntityByName("b6"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,240,1),240==b.pos.y&&220==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):14==c?(b=ig.game.getEntityByName("b7"),ig.game.hintCatch=b,"function"==
typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,112,3),112==b.pos.y&&220==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):15==c?(b=ig.game.getEntityByName("mainblok"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,176,5),176==b.pos.y&&220==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=
1)):16==c?(b=ig.game.getEntityByName("b9"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,48,3),48==b.pos.y&&220==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):17==c?(b=ig.game.getEntityByName("b3"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(348,48,1),48==
b.pos.y&&348==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):18==c?(b=ig.game.getEntityByName("b1"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,368,3),368==b.pos.y&&220==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):19==c?(b=ig.game.getEntityByName("b2"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==
typeof this.hintblok.drawing&&this.hintblok.drawing(284,304,3),304==b.pos.y&&284==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):20==c?(b=ig.game.getEntityByName("b4"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(412,304,1),304==b.pos.y&&412==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):21==c?(b=ig.game.getEntityByName("b5"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&
this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(284,240,3),240==b.pos.y&&284==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):22==c?(b=ig.game.getEntityByName("b11"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(476,240,1),240==b.pos.y&&476==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):23==c?(b=ig.game.getEntityByName("b12"),
ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(540,240,1),240==b.pos.y&&540==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):24==c&&(b=ig.game.getEntityByName("mainblok"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.clearDraw&&this.hintblok.clearDraw())
}else if(24==ig.game.levelSelected){
for(c=
0;
c<this.flagHint.length&&0!=this.flagHint[c];
)c++;
0==c?(b=ig.game.getEntityByName("b5"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(348,112,1),348==b.pos.x&&112==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):1==c?(b=ig.game.getEntityByName("b3"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&
this.hintblok.drawing(284,304,1),284==b.pos.x&&304==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):2==c?(b=ig.game.getEntityByName("b4"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(284,240,4),284==b.pos.x&&240==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):3==c?(b=ig.game.getEntityByName("b9"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,
b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(412,112,1),412==b.pos.x&&112==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):4==c?(b=ig.game.getEntityByName("b10"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(476,112,2),476==b.pos.x&&112==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):5==c?(b=ig.game.getEntityByName("b8"),ig.game.hintCatch=b,"function"==
typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(412,48,3),48==b.pos.y&&412==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):6==c?(b=ig.game.getEntityByName("b5"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(348,48,1),348==b.pos.x&&48==b.pos.y&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):7==
c?(b=ig.game.getEntityByName("mainblok"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(284,176,5),176==b.pos.y&&284==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):8==c?(b=ig.game.getEntityByName("b7"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,240,1),240==
b.pos.y&&220==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):9==c?(b=ig.game.getEntityByName("mainblok"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,176,5),176==b.pos.y&&220==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):10==c?(b=ig.game.getEntityByName("b5"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==
typeof this.hintblok.drawing&&this.hintblok.drawing(348,112,1),112==b.pos.y&&348==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):11==c?(b=ig.game.getEntityByName("b8"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,48,3),48==b.pos.y&&220==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):12==c?(b=ig.game.getEntityByName("b5"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&
this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(348,48,1),48==b.pos.y&&348==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):13==c?(b=ig.game.getEntityByName("b9"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(412,48,1),48==b.pos.y&&412==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):14==c?(b=ig.game.getEntityByName("b10"),
ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(476,48,2),48==b.pos.y&&476==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):15==c?(b=ig.game.getEntityByName("mainblok"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(348,176,5),176==b.pos.y&&348==b.pos.x&&null==ig.game.blockCatch&&
(this.flagHint[c]=1)):16==c?(b=ig.game.getEntityByName("b4"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(348,240,4),240==b.pos.y&&348==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):17==c?(b=ig.game.getEntityByName("b3"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(284,
112,1),112==b.pos.y&&284==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):18==c?(b=ig.game.getEntityByName("b7"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(3,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,112,1),112==b.pos.y&&220==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):19==c?(b=ig.game.getEntityByName("b4"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,
b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,240,4),240==b.pos.y&&220==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):20==c?(b=ig.game.getEntityByName("b1"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(220,304,3),304==b.pos.y&&220==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):21==c?(b=ig.game.getEntityByName("b2"),ig.game.hintCatch=b,"function"==
typeof this.navigation.changePos&&this.navigation.changePos(1,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(348,304,3),304==b.pos.y&&348==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):22==c?(b=ig.game.getEntityByName("b6"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(540,240,1),240==b.pos.y&&540==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):
23==c?(b=ig.game.getEntityByName("b10"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(4,b),"function"==typeof this.hintblok.drawing&&this.hintblok.drawing(476,240,2),240==b.pos.y&&476==b.pos.x&&null==ig.game.blockCatch&&(this.flagHint[c]=1)):24==c&&(b=ig.game.getEntityByName("mainblok"),ig.game.hintCatch=b,"function"==typeof this.navigation.changePos&&this.navigation.changePos(2,b),"function"==typeof this.hintblok.clearDraw&&this.hintblok.clearDraw())
}
},
update:function(){
this.parent();
ig.game.hintActive&&!ig.game.animPlay&&this.hintGive()
}
})
});
ig.baked=!0;

ig.module("game.entities.button-pause").requires("impact.entity").defines(function(){
EntityButtonPause=ig.Entity.extend({
size:{
x:71,y:71
},animSheet:new ig.AnimationSheet("media/graphics/game/button-pause.png",71,71),type:ig.Entity.TYPE.B,init:function(c,b,d){
this.parent(c,b,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},update:function(){
this.parent();
if(this.small&&0.8<this.scale.x){
var c=this.scale.x,c=c-0.03;
this.setScale(c,c);
0.9>=c&&(this.small=!1,this.big=!0)
}else this.big&&
1.2>this.scale.x&&(c=this.scale.x,c+=0.03,this.setScale(c,c),1<=c&&(this.big=this.small=!1,c=ig.game.getEntityByName("levelselector"),"function"==typeof c.posChange&&""==ig.game.popupOpen&&c.posChange()))
},clicked:function(){
ig.game.animPlay||""!=ig.game.popupOpen||(this.small=!0,ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click))
},released:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.hud-level").requires("impact.entity").defines(function(){
EntityHudLevel=ig.Entity.extend({
size:{
x:177,y:123
},animSheet:new ig.AnimationSheet("media/graphics/game/hud-level.png",177,123),stars:0,init:function(c,b,d){
this.parent(c,b,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},ready:function(){
this.levelSelect=ig.game.levelSelected-1;
var c=ig.game.movementCount[this.levelSelect],b=ig.game.idealMove[this.levelSelect];
0!=c&&c<=b?this.stars=3:0!=c&&c<=b+3?this.stars=
2:0!=c&&(this.stars=1)
},draw:function(){
this.parent();
this.context=ig.system.context;
this.context.font="36pt happyhell";
this.context.textAlign="center";
this.context.fillStyle="#000000";
this.context.fillText(this.levelSelect+1,this.pos.x+88,this.pos.y+74);
this.context.fillStyle="#FFFFFF";
this.context.fillText(this.levelSelect+1,this.pos.x+86,this.pos.y+72);
for(var c=0;
c<this.stars;
c++)(new ig.Image("media/graphics/game/star.png")).draw(this.pos.x+50+28*c,this.pos.y+78)
}
})
});
ig.baked=!0;

ig.module("game.entities.button-settings").requires("impact.entity").defines(function(){
EntityButtonSettings=ig.Entity.extend({
size:{
x:71,y:71
},animSheet:new ig.AnimationSheet("media/graphics/game/button-settings.png",71,71),type:ig.Entity.TYPE.B,init:function(c,b,d){
this.parent(c,b,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},update:function(){
this.parent();
if(this.small&&0.8<this.scale.x){
var c=this.scale.x,c=c-0.03;
this.setScale(c,c);
0.9>=c&&(this.small=!1,this.big=!0)
}else this.big&&
1.2>this.scale.x&&(c=this.scale.x,c+=0.03,this.setScale(c,c),1<=c&&(this.big=this.small=!1,c=ig.game.getEntityByName("popupoption"),"function"==typeof c.callOption&&""==ig.game.popupOpen&&c.callOption()))
},clicked:function(){
""!=ig.game.popupOpen||ig.game.animPlay||(this.small=!0,ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click))
},released:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.hud-moves").requires("impact.entity").defines(function(){
EntityHudMoves=ig.Entity.extend({
size:{
x:177,y:123
},animSheet:new ig.AnimationSheet("media/graphics/game/hud-moves.png",177,123),init:function(c,b,d){
this.parent(c,b,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},ready:function(){
this.board=ig.game.getEntityByName("boardcandy");
this.moveBefore=ig.game.movementCount[ig.game.levelSelected-1]
},draw:function(){
this.parent();
this.context=ig.system.context;

this.context.font="36pt happyhell";
this.context.textAlign="center";
this.context.fillStyle="#000000";
this.context.fillText(this.board.movement,this.pos.x+88,this.pos.y+76);
this.context.fillStyle="#FFFFFF";
this.context.fillText(this.board.movement,this.pos.x+86,this.pos.y+74);
0==this.moveBefore?(this.context.font="20pt happyhell",this.context.textAlign="center",this.context.fillStyle="#000000",this.context.fillText("Record : - ",this.pos.x+90,this.pos.y+100),this.context.fillStyle="#FFFFFF",this.context.fillText("Record : - ",
this.pos.x+88,this.pos.y+98)):(this.context.font="20pt happyhell",this.context.textAlign="center",this.context.fillStyle="#000000",this.context.fillText("Record : "+this.moveBefore,this.pos.x+90,this.pos.y+100),this.context.fillStyle="#FFFFFF",this.context.fillText("Record : "+this.moveBefore,this.pos.x+88,this.pos.y+98))
}
})
});
ig.baked=!0;

ig.module("game.entities.button-retry").requires("impact.entity").defines(function(){
EntityButtonRetry=ig.Entity.extend({
size:{
x:71,y:71
},animSheet:new ig.AnimationSheet("media/graphics/game/button-retry.png",71,71),type:ig.Entity.TYPE.B,init:function(c,b,d){
this.parent(c,b,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},ready:function(){
this.fade=ig.game.getEntityByName("fade")
},update:function(){
this.parent();
if(this.small&&0.8<this.scale.x){
var c=this.scale.x,c=c-0.03;
this.setScale(c,
c);
0.9>=c&&(this.small=!1,this.big=!0)
}else this.big&&1.2>this.scale.x&&(c=this.scale.x,c+=0.03,this.setScale(c,c),1<=c&&(this.big=this.small=!1,""==ig.game.popupOpen&&"function"==typeof this.fade.callFade&&this.fade.callFade(2)))
},clicked:function(){
ig.game.animPlay||""!=ig.game.popupOpen||(this.small=!0,ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click))
},released:function(){
console.log("button retry call")
}
})
});
ig.baked=!0;

ig.module("game.entities.button-hint").requires("impact.entity").defines(function(){
EntityButtonHint=ig.Entity.extend({
size:{
x:71,y:71
},animSheet:new ig.AnimationSheet("media/graphics/game/button-hint.png",71,71),type:ig.Entity.TYPE.B,init:function(c,b,d){
this.parent(c,b,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},update:function(){
this.parent();
if(this.small&&0.8<this.scale.x){
var c=this.scale.x,c=c-0.03;
this.setScale(c,c);
0.9>=c&&(this.small=!1,this.big=!0)
}else this.big&&1.2>
this.scale.x&&(c=this.scale.x,c+=0.03,this.setScale(c,c),1<=c&&(this.big=this.small=!1,c=ig.game.getEntityByName("boardcandy"),"function"==typeof c.hint&&c.hint()))
},clicked:function(){
ig.game.animPlay||""!=ig.game.popupOpen||(this.small=!0,ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click))
},released:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.button-arrow").requires("impact.entity").defines(function(){
EntityButtonArrow=ig.Entity.extend({
size:{
x:22,y:44
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/arrow.png",22,44),small:!1,big:!1,init:function(c,b,d){
this.parent(c,b,d);
this.addAnim("left",1,[0]);
this.addAnim("right",1,[1]);
this.timer=new ig.Timer;
this.currentAnim="left"==d.anim?this.anims.left:this.anims.right;
this.timer=new ig.Timer
},update:function(){
this.parent();
if(this.small&&
0.8<this.scale.x){
var c=this.scale.x,c=c-0.03;
this.setScale(c,c);
0.9>=c&&(this.small=!1,this.big=!0)
}else this.big&&1.2>this.scale.x&&(c=this.scale.x,c+=0.03,this.setScale(c,c),1<=c&&(this.big=this.small=!1,this.currentAnim==this.anims.left?1<ig.game.levelSelected&&ig.game.levelSelected--:this.currentAnim==this.anims.right&&24>ig.game.levelSelected&&ig.game.levelSelected++,"function"==typeof this.fade.callFade&&this.fade.callFade(2)))
},ready:function(){
this.fade=ig.game.getEntityByName("fade")
},clicked:function(){
ig.game.animPlay||
""!=ig.game.popupOpen||(this.small=!0,ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click))
},clicking:function(){

},released:function(){

}
})
});
ig.baked=!0;

ig.module("game.levels.level-easy").requires("impact.image","game.entities.background","game.entities.board","game.entities.button-pause","game.entities.hud-level","game.entities.button-settings","game.entities.hud-moves","game.entities.button-retry","game.entities.button-hint","game.entities.pointer","game.entities.button-arrow","game.entities.fade-screen").defines(function(){
LevelLevelEasy={
entities:[{
type:"EntityBackground",x:0,y:0,settings:{
zIndex:10
}
},{
type:"EntityBoard",x:188,y:16,settings:{
zIndex:100
}
},
{
type:"EntityButtonPause",x:12,y:290,settings:{
zIndex:200
}
},{
type:"EntityHudLevel",x:12,y:26,settings:{
zIndex:200
}
},{
type:"EntityButtonSettings",x:112,y:380,settings:{
zIndex:200
}
},{
type:"EntityHudMoves",x:12,y:158,settings:{
zIndex:200
}
},{
type:"EntityButtonRetry",x:12,y:380,settings:{
zIndex:200
}
},{
type:"EntityButtonHint",x:112,y:290,settings:{
zIndex:300
}
},{
type:"EntityPointer",x:0,y:0
},{
type:"EntityButtonArrow",x:35,y:65,settings:{
zIndex:300,anim:"left"
}
},{
type:"EntityButtonArrow",x:145,y:65,settings:{
zIndex:300
}
},
{
type:"EntityFadeScreen",x:0,y:0,settings:{
zIndex:1200
}
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","plugins.patches.patch-winsurface-input","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.jukebox","plugins.director","plugins.impact-storage","plugins.scale","plugins.animation-scaling","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector",
"game.entities.select","game.levels.opening","game.levels.test-desktop","game.levels.test-mobile","game.levels.gameplay","game.levels.level-easy").defines(function(){

	
	MyGame = ig.Game.extend({
	
		blockCatch:null,
		hintCatch:null,
		winLevel:false,
		levelSelected:1,
		popupOpen:"",
		lockLevel:[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
		movementCount:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
		idealMove:[5,7,9,9,7,10,10,11,12,12,12,13,16,17,15,15,21,21,21,22,24,24,25,25],
		music:true,
		sound:true,
		hintActive:false,
		animPlay:false,
		
		init: function() {
						
			// SERVER-SIDE INTEGRATIONS
			
			
			// BASICS
			//this.initSfx();

			this.setupControls();

			//this.setupDesktopMusic();

			this.setupLocalStorage();
									
			this.removeLoadingWheel();

			this.injectMobileLink();

			this.setupURLParameters();

			this.finalize();

		
},
		
		setupMarketJsGameCenter:function()
		{

			if(_SETTINGS)
			{

				if(_SETTINGS['MarketJSGameCenter']){
				
					if(_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']){

						if(_SETTINGS['MarketJSGameCenter']['Activator']['Position']){

							console.log('MarketJSGameCenter activator settings present ....')
							$('.gamecenter-activator').css('top',_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top']);

							$('.gamecenter-activator').css('left',_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left']);

						
}				
					
}
					$('.gamecenter-activator').show();
			
				
}else{

					console.log('MarketJSGameCenter settings not defined in game settings')
				
}
			
}
		
},
		
		initSfx: function(){

			//play sfx example   ---    ig.game.staticSound.play();
 OLD Version
			//Go to impact/sound-handler.js to adjust
			
				
		
},
		
		finalize:function(){

			if(ig.ua.mobile){

				// Special hack
				// $('body').height($('#game').height()+75);

				// sizeHandler();
					

				ig.game.showOverlay(['play']);


				// Special hack
				//$('body').height($('#game').height());
							
			
}else{

				ig.game.startGame();

			
}
			sizeHandler();
		
		
},
		
		injectMobileLink:function(){

			// Inject link 
			$('#play').attr('onclick','ig.game.pressPlay();
ig.soundHandler.staticSound.play();
')			
		
},
		
		removeLoadingWheel:function(){

			// Remove the loading wheel
			try{

				$('#ajaxbar').css('background','none');

			
}catch(err){

				console.log(err)
			
}			
		
},

		showDebugMenu:function(){

			console.log('showing debug menu ...');

			// SHOW DEBUG LINES
			ig.Entity._debugShowBoxes = true;
	

			// SHOW DEBUG PANELS	
			$('.ig_debug').show();
							
		
},
				
		setupLocalStorage:function(){

			this.storage = new ig.Storage();

			this.getPlayerStats();

			this.getPlayerSetting();

		
},
		
		/* Please head to impact/sound-handler.js
		setupDesktopMusic:function(){

			//ig.music.add('media/sounds/desktop/background.*', 'background');
			
		
},*/
		
		savePlayerSetting:function(){

			if(this.storage == null)return;

			this.storage.set('candy-slide-soundActive', this.sound);

			this.storage.set('candy-slide-musicActive', this.music);

		
},
		
		getPlayerSetting:function(){

			if(this.storage == null)return;

			if(this.storage.get('candy-slide-soundActive')!= null)
			{

				this.sound = this.storage.get('candy-slide-soundActive');

			
}
			if(this.storage.get('candy-slide-musicActive') != null)
			{

				this.music = this.storage.get('candy-slide-musicActive');

			
}	
		
},
		
        savePlayerStats:function(){

            if(this.storage == null) return;

			
			this.storage.set('levelStats', this.lockLevel);

			this.storage.set('movementStats', this.movementCount);

        
},

        getPlayerStats:function(){

			if(this.storage == null) return;

			
			var lockTheLevel = this.storage.get('levelStats');

			if(lockTheLevel!=null)this.lockLevel = lockTheLevel;

			
			var cekMovement = this.storage.get('movementStats');

			if(cekMovement != null)this.movementCount = cekMovement;

		
},
		
		startGame:function(){
	
			this.resetPlayerStats();

								
			// TEST Eg: load level using Director plugin
			if(ig.ua.mobile){

				this.director = new ig.Director(this,[
						LevelOpening,
						LevelGameplay,
						LevelLevelEasy
				]);
										
			
}else{

				this.director = new ig.Director(this,[
						LevelOpening,
						LevelGameplay,
						LevelLevelEasy
				]);
					
			
}
			
			// CALL LOAD LEVELS
			if(_SETTINGS['Branding']['Splash']['Enabled']){

				try{

					this.branding = new ig.BrandingSplash();

				
}catch(err){

					console.log(err)
					console.log('Loading original levels ...')
					this.director.loadLevel(this.director.currentLevel);

				
}					
			
}else{

				this.director.loadLevel(this.director.currentLevel);

			
}
						
			//this.spawnEntity(EntityPointer,50,50);

						
			// MUSIC // Changed to use ig.soundHandler
			//ig.soundHandler.playBackgroundMusic();
	
			if(ig.ua.mobile){

				if(this.music){

					ig.soundHandler.playBackgroundMusic();

				
} else {

					ig.soundHandler.playBackgroundMusic();

					ig.soundHandler.setForceMutedBgm(true);

					ig.soundHandler._muteBackgroundMusic();

				
}
				if(this.sound){

					//ig.soundHandler._unMuteSounds();

                    ig.soundHandler.setForceMutedSfx(false);

                    ig.soundHandler._unMuteSounds();

				
} else {

					ig.soundHandler.setForceMutedSfx(true);

					ig.soundHandler._muteSounds();

				
}
			
}else{

				if(this.music){

					ig.soundHandler.playBackgroundMusic();
						
				
} else {

					ig.soundHandler.setForceMutedBgm(true);

					ig.soundHandler._muteBackgroundMusic();

				
}
				if(this.sound){

					ig.soundHandler.setForceMutedSfx(false);

					ig.soundHandler._unMuteSounds();

				
} else {

					ig.soundHandler.setForceMutedSfx(true);

					ig.soundHandler._muteSounds();

				
}
			
}
		
},
		
		/* no longer used since ig.soundHandler handles all sounds and music
		playBackgroundMusic:function(){

			if(ig.ua.mobile){

				if(this.pausePosition){

					ig.game.jukebox.player.resume(this.pausePosition);

				
}				
			
}else{

				ig.music.play();

			
}			
		
},
		
		stopBackgroundMusic:function(){

			if(ig.ua.mobile){

				// STOPPING JUKEBOX DOESN'T WORK ON DEVICE. WE USE PAUSE INSTEAD
				this.pausePosition = ig.game.jukebox.player.pause();

			
}else{

				ig.music.pause();

			
}						
		
},
		*/

		fpsCount: function(){

			if(!this.fpsTimer){

				this.fpsTimer = new ig.Timer(1);

			
}
			if(this.fpsTimer && this.fpsTimer.delta() < 0){

				if(this.fpsCounter != null){

					this.fpsCounter ++ ;

				
}else{

					this.fpsCounter = 0 ;

				
}
			
}else{

				ig.game.fps = this.fpsCounter ;

				this.fpsCounter = 0 ;

				this.fpsTimer.reset();

			
}
		
},	
			
		endGame:function(){

			console.log('End game')
			// IMPORTANT
			ig.soundHandler.stopBackgroundMusic();

			
			// SUBMIT STATISTICS - USE ONLY WHEN MARKETJS API IS CONFIGURED
			// this.submitStats();


			if(ig.ua.mobile){

				if(_SETTINGS['Ad']['Mobile']['End']['Enabled'])
					MobileAdInGameEnd.Initialize();

			
}
		
},
		
		resetPlayerStats:function(){

			ig.log('resetting player stats ...');

			this.playerStats = {

				// EG: coins,score,lives, etc
				id:this.playerStats?this.playerStats.id:null, // FOR FACEBOOK LOGIN IDS
			
}				
		
},

		setupControls:function(){

			ig.input.unbindAll();


			// Mouse
			ig.input.initMouse();
			
			ig.input.bind(ig.KEY.MOUSE1, 'click');

			
			// Keyboard			
		
},						
		/* ig.soundHandler replace
		setupJukebox:function(){

			if(ig.ua.mobile){

				this.jukebox = new ig.Jukebox();

			
}			
		
},
		*/			
		setupURLParameters:function(){

			this.setupURLParameters = new ig.UrlParameters();

		
},		

		pressPlay:function(){

			this.hideOverlay(['play']);

			
			// do something
			this.startGame();


			// Show ads
			if(ig.ua.mobile){

				if(_SETTINGS['Ad']['Mobile']['Footer']['Enabled'])
					MobileAdInGameFooter.Initialize();

			
}

			if(ig.ua.mobile){

				if(_SETTINGS['Ad']['Mobile']['Header']['Enabled'])
					MobileAdInGameHeader.Initialize();

			
}			
		
},

		pauseGame:function(){

			ig.system.stopRunLoop.call(ig.system);

			console.log('Game Paused');

		
},

		resumeGame:function(){

			ig.system.startRunLoop.call(ig.system);

			console.log('Game Resumed');
	
		
},
		/* use ig.soundHandler for your muting needs, any modifications can be done there
		pressMute:function(){

			if(ig.Sound.enabled){

				$('#btn-mute').attr('src','media/buttons/button-sound-off3.png');

				this.mute();
				
			
}else{

				$('#btn-mute').attr('src','media/buttons/button-sound-on3.png');

				this.unmute();
				
			
}
		
},
		
		mute:function(){

			ig.game.stopAllSounds();

			if(!ig.ua.mobile){

				ig.music.volume = 0;
				
				ig.Sound.enabled = false;

			
}else{

				ig.game.jukebox.player.pause();

				ig.game.jukebox.player.setVolume(0.01);

			
}
			//SFX
			//Howler.mute();
						
		
},
		
		unmute:function(){

			if(!ig.ua.mobile){

				ig.music.volume = 1;
						
				ig.Sound.enabled = true;

			
}else{

				ig.game.jukebox.player.resume();

				ig.game.jukebox.player.setVolume(1);

			
}
			//SFX
			//Howler.unmute();
			
		
},
		*/	
		showOverlay:function(divList){
			
			for(i=0;
i<divList.length;
i++){
				
				if($('#'+divList[i])) $('#'+divList[i]).show();

				if(document.getElementById(divList[i])) document.getElementById(divList[i]).style.visibility="visible";

			
}	
			
			// OPTIONAL
			//this.pauseGame();
		
		
},
	
		hideOverlay:function(divList){

			for(i=0;
i<divList.length;
i++){

				if($('#'+divList[i])) $('#'+divList[i]).hide();

				if(document.getElementById(divList[i])) document.getElementById(divList[i]).style.visibility="hidden";

			
}
			
			// OPTIONAL
			//this.resumeGame();

		
},
		/*		
		stopAllSounds:function(){

			for(i=0;
i<ig.resources.length;
i++){

				if(ig.resources[i].multiChannel){

					ig.resources[i].stop();

				
}
			
}
			console.log('all sounds stopped');

		
},
		*/
		
		// MODIFIED UPDATE() function to utilize Pause button. See EntityPause (pause.js)
		update:function(){

			//Optional - to use 
			//this.fpsCount();

			
			if( this.paused ) {

	        // only update some of the entities when paused:
	            for( var i = 0;
 i < this.entities.length;
 i++ ) {

	                if( this.entities[i].ignorePause ) {

	                    this.entities[i].update();

	                
}
	            
}
	        
}
	        else {

	            // call update() as normal when not paused
	            this.parent();
 
	
				//BGM looping fix for mobile 
				if(ig.ua.mobile && ig.soundHandler) // A win phone fix by yew meng added into ig.soundHandler
				{

					ig.soundHandler.forceLoopBGM();

				
}
				
				
				
	        
}	
		
},
		
		draw: function(){

			this.parent();

				//Optional - to use , debug console , e.g : ig.game.debugCL("debug something");

				//hold click on screen for 2s to enable debug console
			//this.drawDebug();

			/*
			var i=0;

			while(i<this.popUp.length){

				this.popUp[i].draw();

				i++;

			
}*/
		
},

		drawDebug: function(){
	//-----draw debug-----
			if(!ig.global.wm){

				// enable console
				this.debugEnable();

				//debug postion set to top left
				if(this.viewDebug){


					//draw debug bg				
					ig.system.context.fillStyle = '#000000';

					ig.system.context.globalAlpha = 0.35 ;

					ig.system.context.fillRect(0,0,ig.system.width/4,ig.system.height);

					ig.system.context.globalAlpha = 1 ;


					if(this.debug && this.debug.length > 0){

						//draw debug console log
						for(i = 0;
 i < this.debug.length;
 i++){

							ig.system.context.font = "10px Arial";

							ig.system.context.fillStyle = '#ffffff';

							ig.system.context.fillText(this.debugLine - this.debug.length + i + ": " + this.debug[i],10,50 + 10 * i);

						
}

						// delete console log 1 by 1 per 2s , OPTIONAL
						//if(!this.debugTimer){

						//	this.debugTimer = new ig.Timer(2);

						//
}else if(this.debugTimer && this.debugTimer.delta() > 0){

						//	this.debug.splice(0,1);

						//	if(this.debug.length > 0){

						//		this.debugTimer.reset();

						//	
}else{

						//		this.debugTimer = null ;

						//	
}
						//
}
					
}
				
}
			
}	
		
},

		debugCL: function(consoleLog){
 // ----- add debug console log -----
			//add console log to array
			if(!this.debug){

				this.debug = [] ;

				this.debugLine = 1 ;

				this.debug.push(consoleLog);

			
}else{

				if(this.debug.length < 50){

					this.debug.push(consoleLog);

				
}else{

					this.debug.splice(0,1);

					this.debug.push(consoleLog);

				
}
				this.debugLine++;
	
			
}
			console.log(consoleLog);

		
},

		debugEnable: function(){
	// enable debug console
			//hold on screen for more than 2s then can enable debug
			if(ig.input.pressed('click')){

				this.debugEnableTimer = new ig.Timer(2);

			
}
			if(this.debugEnableTimer && this.debugEnableTimer.delta() < 0){

				if(ig.input.released('click')){

					this.debugEnableTimer = null ;

				
}
			
}else if(this.debugEnableTimer && this.debugEnableTimer.delta() > 0){

				this.debugEnableTimer = null ;

				if(this.viewDebug){

					this.viewDebug = false;

				
}else{

					this.viewDebug = true;

				
}
			
}
		
},	
	
});

	
	// FORCED DEVICE DETECTION
	var device = getQueryVariable("device");

	if(device){

		switch(device){

			case 'mobile':
				console.log('serving mobile version ...');

				ig.ua.mobile = true;

				break;

			case 'desktop':
				console.log('serving desktop version ...');

				ig.ua.mobile = false;
			
				break;

			default:
				console.log('serving universal version ...');

				break;
			
		
}								
	
}else{

		console.log('serving universal version ...');

	
}

	// FORCED DEVICE ROTATION
	var force_rotate = getQueryVariable("force-rotate");

	if(force_rotate){

		switch(force_rotate){

			case 'portrait':
				console.log('force rotate to portrait')
				window.orientation = 0;

				break;

			case 'landscape':
				console.log('force rotate to horizontal')
				window.orientation = 90;

				break;

			default:
				alert('wrong command/type in param force-rotate. Defaulting value to portrait');

				window.orientation = 0;

		
}
	
}
		
	// VIEWPORT				
	if( ig.ua.mobile ) {

		ig.Sound.enabled = false;

		// mobileWidth, mobileHeight defined in handler.js, for more flexibility		
		ig.main('#canvas', MyGame, 60, mobileWidth, mobileHeight, 1, ig.SplashLoader);
	    
	
}
	else {

		// desktopWidth, desktopHeight defined in handler.js, for more flexibility
	    ig.main('#canvas', MyGame, 60, desktopWidth, desktopHeight, 1, ig.SplashLoader);

	
}

	if(ig.ua.mobile){

		orientationHandler();

	
}
	
	sizeHandler();

	
	// Samsung fix
	fixSamsungHandler();

	
	
});

