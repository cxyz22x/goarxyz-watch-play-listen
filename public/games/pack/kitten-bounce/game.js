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
Caption:"Some Caption",Description:"Some description",Link:"http://google.com",Picture:"media/graphics/splash/desktop/cover.jpg"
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
var a=_SETTINGS.Ad.Mobile.Preroll.Rotation.Weight,b=a.MobileAdInGamePreroll,c=
b+a.MobileAdInGamePreroll2,a=c+a.MobileAdInGamePreroll3,d=Math.floor(100*Math.random());
console.log("seed: ",d);
d<=b?this.selectedOverlayName="MobileAdInGamePreroll":d<=c?this.selectedOverlayName="MobileAdInGamePreroll2":d<=a&&(this.selectedOverlayName="MobileAdInGamePreroll3");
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
var b=a,c=setInterval(function(){
MobileAdInGamePreroll.boxContents.header.text(MobileAdInGamePreroll.ready_in+b+"...");
MobileAdInGamePreroll.boxContents.footer.text(MobileAdInGamePreroll.loading);
b--;
0>b&&(clearInterval(c),MobileAdInGamePreroll.boxContents.close.css("left",MobileAdInGamePreroll.boxContents.body.width()-23),MobileAdInGamePreroll.boxContents.close.show(),MobileAdInGamePreroll.boxContents.header.html(MobileAdInGamePreroll.close),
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
var a=_SETTINGS.Ad.Mobile.Header.Rotation.Weight,b=a.MobileAdInGameHeader,c=b+a.MobileAdInGameHeader2,a=c+a.MobileAdInGameHeader3,d=Math.floor(100*Math.random());
console.log("seed: ",d);
d<=b?this.selectedOverlayName="MobileAdInGameHeader":d<=c?this.selectedOverlayName="MobileAdInGameHeader2":
d<=a&&(this.selectedOverlayName="MobileAdInGameHeader3");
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
var b=setInterval(function(){
a--;

0>a&&(MobileAdInGameHeader.div.hide(),clearInterval(b))
},1E3)
}
};
var MobileAdInGameFooter={
ad_duration:_SETTINGS.Ad.Mobile.Footer.Duration,ad_width:_SETTINGS.Ad.Mobile.Footer.Width,ad_height:_SETTINGS.Ad.Mobile.Footer.Height,Initialize:function(){
if(_SETTINGS.Ad.Mobile.Footer.Rotation.Enabled){
var a=_SETTINGS.Ad.Mobile.Footer.Rotation.Weight,b=a.MobileAdInGameFooter,c=b+a.MobileAdInGameFooter2,a=c+a.MobileAdInGameFooter3,d=Math.floor(100*Math.random());
console.log("seed: ",d);
d<=b?this.selectedOverlayName="MobileAdInGameFooter":d<=c?this.selectedOverlayName="MobileAdInGameFooter2":
d<=a&&(this.selectedOverlayName="MobileAdInGameFooter3");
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
var b=setInterval(function(){
a--;
0>a&&(MobileAdInGameFooter.div.hide(),clearInterval(b))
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
var a=_SETTINGS.Ad.Mobile.End.Rotation.Weight,b=a.MobileAdInGameEnd,c=b+a.MobileAdInGameEnd2,a=c+a.MobileAdInGameEnd3,
d=Math.floor(100*Math.random());
console.log("seed: ",d);
d<=b?this.selectedOverlayName="MobileAdInGameEnd":d<=c?this.selectedOverlayName="MobileAdInGameEnd2":d<=a&&(this.selectedOverlayName="MobileAdInGameEnd3");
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
var b=a,c=setInterval(function(){
MobileAdInGameEnd.boxContents.header.text(MobileAdInGameEnd.ready_in+b+"...");
MobileAdInGameEnd.boxContents.footer.text(MobileAdInGameEnd.loading);
b--;
0>b&&(clearInterval(c),MobileAdInGameEnd.boxContents.close.css("left",MobileAdInGameEnd.boxContents.body.width()-23),MobileAdInGameEnd.boxContents.close.show(),MobileAdInGameEnd.boxContents.header.html(MobileAdInGameEnd.close),MobileAdInGameEnd.boxContents.footer.text(""))
},1E3)
},Close:function(){
this.boxContents.close.hide();

this.overlay.hide()
}
};
(function(a,b){
function c(n,a,q){
if(q===b&&1===n.nodeType)if(q="data-"+a.replace(sc,"-$1").toLowerCase(),q=n.getAttribute(q),"string"==typeof q){
try{
q="true"===q?!0:"false"===q?!1:"null"===q?null:+q+""===q?+q:tc.test(q)?e.parseJSON(q):q
}catch(ra){

}e.data(n,a,q)
}else q=b;
return q
}function d(n){
for(var a in n)if(!("data"===a&&e.isEmptyObject(n[a]))&&"toJSON"!==a)return!1;
return!0
}function f(){
return!1
}function m(){
return!0
}function s(n){
return!n||!n.parentNode||11===n.parentNode.nodeType
}function y(n,
a){
do n=n[a];
while(n&&1!==n.nodeType);
return n
}function t(n,a,q){
a=a||0;
if(e.isFunction(a))return e.grep(n,function(n,b){
return!!a.call(n,b,n)===q
});
if(a.nodeType)return e.grep(n,function(n){
return n===a===q
});
if("string"==typeof a){
var b=e.grep(n,function(n){
return 1===n.nodeType
});
if(uc.test(a))return e.filter(a,b,!q);
a=e.filter(a,b)
}return e.grep(n,function(n){
return 0<=e.inArray(n,a)===q
})
}function v(n){
var a=wb.split("|");
n=n.createDocumentFragment();
if(n.createElement)for(;
a.length;
)n.createElement(a.pop());

return n
}function z(n,a){
if(1===a.nodeType&&e.hasData(n)){
var q,b,c;
b=e._data(n);
var A=e._data(a,b),u=b.events;
if(u)for(q in delete A.handle,A.events={

},u){
b=0;
for(c=u[q].length;
b<c;
b++)e.event.add(a,q,u[q][b])
}A.data&&(A.data=e.extend({

},A.data))
}
}function l(n,a){
var q;
1===a.nodeType&&(a.clearAttributes&&a.clearAttributes(),a.mergeAttributes&&a.mergeAttributes(n),q=a.nodeName.toLowerCase(),"object"===q?(a.parentNode&&(a.outerHTML=n.outerHTML),e.support.html5Clone&&n.innerHTML&&!e.trim(a.innerHTML)&&
(a.innerHTML=n.innerHTML)):"input"===q&&xb.test(n.type)?(a.defaultChecked=a.checked=n.checked,a.value!==n.value&&(a.value=n.value)):"option"===q?a.selected=n.defaultSelected:"input"===q||"textarea"===q?a.defaultValue=n.defaultValue:"script"===q&&a.text!==n.text&&(a.text=n.text),a.removeAttribute(e.expando))
}function p(n){
return"undefined"!=typeof n.getElementsByTagName?n.getElementsByTagName("*"):"undefined"!=typeof n.querySelectorAll?n.querySelectorAll("*"):[]
}function r(n){
xb.test(n.type)&&(n.defaultChecked=
n.checked)
}function x(n,a){
if(a in n)return a;
for(var q=a.charAt(0).toUpperCase()+a.slice(1),b=a,e=yb.length;
e--;
)if(a=yb[e]+q,a in n)return a;
return b
}function M(n,a){
return n=a||n,"none"===e.css(n,"display")||!e.contains(n.ownerDocument,n)
}function F(n,a){
for(var q,b,c=[],A=0,u=n.length;
A<u;
A++)q=n[A],q.style&&(c[A]=e._data(q,"olddisplay"),a?(!c[A]&&"none"===q.style.display&&(q.style.display=""),""===q.style.display&&M(q)&&(c[A]=e._data(q,"olddisplay",O(q.nodeName)))):(b=P(q,"display"),!c[A]&&"none"!==
b&&e._data(q,"olddisplay",b)));
for(A=0;
A<u;
A++)if(q=n[A],q.style&&(!a||"none"===q.style.display||""===q.style.display))q.style.display=a?c[A]||"":"none";
return n
}function D(n,a,q){
return(n=vc.exec(a))?Math.max(0,n[1]-(q||0))+(n[2]||"px"):a
}function Xa(n,a,q,b){
a=q===(b?"border":"content")?4:"width"===a?1:0;
for(var c=0;
4>a;
a+=2)"margin"===q&&(c+=e.css(n,q+da[a],!0)),b?("content"===q&&(c-=parseFloat(P(n,"padding"+da[a]))||0),"margin"!==q&&(c-=parseFloat(P(n,"border"+da[a]+"Width"))||0)):(c+=parseFloat(P(n,
"padding"+da[a]))||0,"padding"!==q&&(c+=parseFloat(P(n,"border"+da[a]+"Width"))||0));
return c
}function G(n,a,q){
var b="width"===a?n.offsetWidth:n.offsetHeight,c=!0,A=e.support.boxSizing&&"border-box"===e.css(n,"boxSizing");
if(0>=b||null==b){
b=P(n,a);
if(0>b||null==b)b=n.style[a];
if(ya.test(b))return b;
c=A&&(e.support.boxSizingReliable||b===n.style[a]);
b=parseFloat(b)||0
}return b+Xa(n,a,q||(A?"border":"content"),c)+"px"
}function O(n){
if(Ya[n])return Ya[n];
var a=e("<"+n+">").appendTo(C.body),q=a.css("display");

a.remove();
if("none"===q||""===q){
ka=C.body.appendChild(ka||e.extend(C.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!la||!ka.createElement)la=(ka.contentWindow||ka.contentDocument).document,la.write("<!doctype html><html><body>"),la.close();
a=la.body.appendChild(la.createElement(n));
q=P(a,"display");
C.body.removeChild(ka)
}return Ya[n]=q,q
}function L(n,a,q,b){
var c;
if(e.isArray(a))e.each(a,function(a,g){
q||wc.test(n)?b(n,g):L(n+"["+("object"==typeof g?a:"")+"]",g,q,b)
});
else if(!q&&
"object"===e.type(a))for(c in a)L(n+"["+c+"]",a[c],q,b);
else b(n,a)
}function za(n){
return function(a,q){
"string"!=typeof a&&(q=a,a="*");
var b,c,A=a.toLowerCase().split(ea),u=0,l=A.length;
if(e.isFunction(q))for(;
u<l;
u++)b=A[u],(c=/^\+/.test(b))&&(b=b.substr(1)||"*"),b=n[b]=n[b]||[],b[c?"unshift":"push"](q)
}
}function ma(n,a,q,e,c,A){
c=c||a.dataTypes[0];
A=A||{

};
A[c]=!0;
var u;
c=n[c];
for(var l=0,d=c?c.length:0,f=n===Za;
l<d&&(f||!u);
l++)u=c[l](a,q,e),"string"==typeof u&&(!f||A[u]?u=b:(a.dataTypes.unshift(u),
u=ma(n,a,q,e,u,A)));
return(f||!u)&&!A["*"]&&(u=ma(n,a,q,e,"*",A)),u
}function sa(n,a){
var q,c,B=e.ajaxSettings.flatOptions||{

};
for(q in a)a[q]!==b&&((B[q]?n:c||(c={

}))[q]=a[q]);
c&&e.extend(!0,n,c)
}function zb(){
try{
return new a.XMLHttpRequest
}catch(n){

}
}function Ab(){
return setTimeout(function(){
Aa=b
},0),Aa=e.now()
}function Bb(n,a,q){
var b,c=0,A=Ba.length,u=e.Deferred().always(function(){
delete l.elem
}),l=function(){
for(var a=Aa||Ab(),a=Math.max(0,d.startTime+d.duration-a),g=1-(a/d.duration||0),q=
0,b=d.tweens.length;
q<b;
q++)d.tweens[q].run(g);
return u.notifyWith(n,[d,g,a]),1>g&&b?a:(u.resolveWith(n,[d]),!1)
},d=u.promise({
elem:n,props:e.extend({

},a),opts:e.extend(!0,{
specialEasing:{

}
},q),originalProperties:a,originalOptions:q,startTime:Aa||Ab(),duration:q.duration,tweens:[],createTween:function(a,g){
var q=e.Tween(n,d.opts,a,g,d.opts.specialEasing[a]||d.opts.easing);
return d.tweens.push(q),q
},stop:function(a){
for(var g=0,q=a?d.tweens.length:0;
g<q;
g++)d.tweens[g].run(1);
return a?u.resolveWith(n,
[d,a]):u.rejectWith(n,[d,a]),this
}
});
a=d.props;
q=d.opts.specialEasing;
var f,p,r,m;
for(b in a)if(f=e.camelCase(b),p=q[f],r=a[b],e.isArray(r)&&(p=r[1],r=a[b]=r[0]),b!==f&&(a[f]=r,delete a[b]),(m=e.cssHooks[f])&&"expand"in m)for(b in r=m.expand(r),delete a[f],r)b in a||(a[b]=r[b],q[b]=p);
else q[f]=p;
for(;
c<A;
c++)if(b=Ba[c].call(d,n,a,d.opts))return b;
var t=d;
e.each(a,function(n,a){
for(var g=(ta[n]||[]).concat(ta["*"]),q=0,b=g.length;
q<b&&!g[q].call(t,n,a);
q++);

});
return e.isFunction(d.opts.start)&&d.opts.start.call(n,
d),e.fx.timer(e.extend(l,{
anim:d,queue:d.opts.queue,elem:n
})),d.progress(d.opts.progress).done(d.opts.done,d.opts.complete).fail(d.opts.fail).always(d.opts.always)
}function R(n,a,q,b,e){
return new R.prototype.init(n,a,q,b,e)
}function Ca(n,a){
var q,b={
height:n
},e=0;
for(a=a?1:0;
4>e;
e+=2-a)q=da[e],b["margin"+q]=b["padding"+q]=n;
return a&&(b.opacity=b.width=n),b
}function Cb(n){
return e.isWindow(n)?n:9===n.nodeType?n.defaultView||n.parentWindow:!1
}var Db,Da,C=a.document,yc=a.location,zc=a.navigator,Ac=
a.jQuery,Bc=a.$,Eb=Array.prototype.push,Z=Array.prototype.slice,Fb=Array.prototype.indexOf,Cc=Object.prototype.toString,$a=Object.prototype.hasOwnProperty,ab=String.prototype.trim,e=function(n,a){
return new e.fn.init(n,a,Db)
},Ea=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Dc=/\S/,ea=/\s+/,Ec=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Fc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Gb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Gc=/^[\],:{

}\s]*$/,Hc=/(?:^|:|,)(?:\s*\[)+/g,Ic=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,Jc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,
Kc=/^-ms-/,Lc=/-([\da-z])/gi,Mc=function(n,a){
return(a+"").toUpperCase()
},Fa=function(){
C.addEventListener?(C.removeEventListener("DOMContentLoaded",Fa,!1),e.ready()):"complete"===C.readyState&&(C.detachEvent("onreadystatechange",Fa),e.ready())
},Hb={

};
e.fn=e.prototype={
constructor:e,init:function(n,a,q){
var c,B;
if(!n)return this;
if(n.nodeType)return this.context=this[0]=n,this.length=1,this;
if("string"==typeof n){
"<"===n.charAt(0)&&">"===n.charAt(n.length-1)&&3<=n.length?c=[null,n,null]:c=Fc.exec(n);

if(c&&(c[1]||!a)){
if(c[1])return a=a instanceof e?a[0]:a,B=a&&a.nodeType?a.ownerDocument||a:C,n=e.parseHTML(c[1],B,!0),Gb.test(c[1])&&e.isPlainObject(a)&&this.attr.call(n,a,!0),e.merge(this,n);
if((a=C.getElementById(c[2]))&&a.parentNode){
if(a.id!==c[2])return q.find(n);
this.length=1;
this[0]=a
}return this.context=C,this.selector=n,this
}return!a||a.jquery?(a||q).find(n):this.constructor(a).find(n)
}return e.isFunction(n)?q.ready(n):(n.selector!==b&&(this.selector=n.selector,this.context=n.context),e.makeArray(n,
this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return Z.call(this)
},get:function(n){
return null==n?this.toArray():0>n?this[this.length+n]:this[n]
},pushStack:function(n,a,q){
n=e.merge(this.constructor(),n);
return n.prevObject=this,n.context=this.context,"find"===a?n.selector=this.selector+(this.selector?" ":"")+q:a&&(n.selector=this.selector+"."+a+"("+q+")"),n
},each:function(a,g){
return e.each(this,a,g)
},ready:function(a){
return e.ready.promise().done(a),
this
},eq:function(a){
return a=+a,-1===a?this.slice(a):this.slice(a,a+1)
},first:function(){
return this.eq(0)
},last:function(){
return this.eq(-1)
},slice:function(){
return this.pushStack(Z.apply(this,arguments),"slice",Z.call(arguments).join(","))
},map:function(a){
return this.pushStack(e.map(this,function(g,q){
return a.call(g,q,g)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Eb,sort:[].sort,splice:[].splice
};
e.fn.init.prototype=e.fn;
e.extend=e.fn.extend=function(){
var a,g,
q,c,B,A,u=arguments[0]||{

},d=1,l=arguments.length,f=!1;
"boolean"==typeof u&&(f=u,u=arguments[1]||{

},d=2);
"object"!=typeof u&&!e.isFunction(u)&&(u={

});
for(l===d&&(u=this,--d);
d<l;
d++)if(null!=(a=arguments[d]))for(g in a)q=u[g],c=a[g],u!==c&&(f&&c&&(e.isPlainObject(c)||(B=e.isArray(c)))?(B?(B=!1,A=q&&e.isArray(q)?q:[]):A=q&&e.isPlainObject(q)?q:{

},u[g]=e.extend(f,A,c)):c!==b&&(u[g]=c));
return u
};
e.extend({
noConflict:function(n){
return a.$===e&&(a.$=Bc),n&&a.jQuery===e&&(a.jQuery=Ac),e
},isReady:!1,readyWait:1,
holdReady:function(a){
a?e.readyWait++:e.ready(!0)
},ready:function(a){
if(!(!0===a?--e.readyWait:e.isReady)){
if(!C.body)return setTimeout(e.ready,1);
e.isReady=!0;
!0!==a&&0<--e.readyWait||(Da.resolveWith(C,[e]),e.fn.trigger&&e(C).trigger("ready").off("ready"))
}
},isFunction:function(a){
return"function"===e.type(a)
},isArray:Array.isArray||function(a){
return"array"===e.type(a)
},isWindow:function(a){
return null!=a&&a==a.window
},isNumeric:function(a){
return!isNaN(parseFloat(a))&&isFinite(a)
},type:function(a){
return null==
a?String(a):Hb[Cc.call(a)]||"object"
},isPlainObject:function(a){
if(!a||"object"!==e.type(a)||a.nodeType||e.isWindow(a))return!1;
try{
if(a.constructor&&!$a.call(a,"constructor")&&!$a.call(a.constructor.prototype,"isPrototypeOf"))return!1
}catch(g){
return!1
}for(var q in a);
return q===b||$a.call(a,q)
},isEmptyObject:function(a){
for(var g in a)return!1;
return!0
},error:function(a){
throw Error(a);

},parseHTML:function(a,g,q){
var b;
return!a||"string"!=typeof a?null:("boolean"==typeof g&&(q=g,g=0),g=g||C,(b=
Gb.exec(a))?[g.createElement(b[1])]:(b=e.buildFragment([a],g,q?null:[]),e.merge([],(b.cacheable?e.clone(b.fragment):b.fragment).childNodes)))
},parseJSON:function(n){
if(!n||"string"!=typeof n)return null;
n=e.trim(n);
if(a.JSON&&a.JSON.parse)return a.JSON.parse(n);
if(Gc.test(n.replace(Ic,"@").replace(Jc,"]").replace(Hc,"")))return(new Function("return "+n))();
e.error("Invalid JSON: "+n)
},parseXML:function(n){
var g,q;
if(!n||"string"!=typeof n)return null;
try{
a.DOMParser?(q=new DOMParser,g=q.parseFromString(n,
"text/xml")):(g=new ActiveXObject("Microsoft.XMLDOM"),g.async="false",g.loadXML(n))
}catch(c){
g=b
}return(!g||!g.documentElement||g.getElementsByTagName("parsererror").length)&&e.error("Invalid XML: "+n),g
},noop:function(){

},globalEval:function(n){
n&&Dc.test(n)&&(a.execScript||function(n){
a.eval.call(a,n)
})(n)
},camelCase:function(a){
return a.replace(Kc,"ms-").replace(Lc,Mc)
},nodeName:function(a,g){
return a.nodeName&&a.nodeName.toLowerCase()===g.toLowerCase()
},each:function(a,g,q){
var c,B=0,A=a.length,
u=A===b||e.isFunction(a);
if(q)if(u)for(c in a){
if(!1===g.apply(a[c],q))break
}else for(;
B<A&&!1!==g.apply(a[B++],q);
);
else if(u)for(c in a){
if(!1===g.call(a[c],c,a[c]))break
}else for(;
B<A&&!1!==g.call(a[B],B,a[B++]);
);
return a
},trim:ab&&!ab.call("\ufeff\u00a0")?function(a){
return null==a?"":ab.call(a)
}:function(a){
return null==a?"":(a+"").replace(Ec,"")
},makeArray:function(a,g){
var q,b=g||[];
return null!=a&&(q=e.type(a),null==a.length||"string"===q||"function"===q||"regexp"===q||e.isWindow(a)?Eb.call(b,
a):e.merge(b,a)),b
},inArray:function(a,g,q){
var b;
if(g){
if(Fb)return Fb.call(g,a,q);
b=g.length;
for(q=q?0>q?Math.max(0,b+q):q:0;
q<b;
q++)if(q in g&&g[q]===a)return q
}return-1
},merge:function(a,g){
var q=g.length,e=a.length,c=0;
if("number"==typeof q)for(;
c<q;
c++)a[e++]=g[c];
else for(;
g[c]!==b;
)a[e++]=g[c++];
return a.length=e,a
},grep:function(a,g,b){
var e,c=[],A=0,u=a.length;
for(b=!!b;
A<u;
A++)e=!!g(a[A],A),b!==e&&c.push(a[A]);
return c
},map:function(a,g,q){
var c,B,A=[],u=0,d=a.length;
if(a instanceof e||
d!==b&&"number"==typeof d&&(0<d&&a[0]&&a[d-1]||0===d||e.isArray(a)))for(;
u<d;
u++)c=g(a[u],u,q),null!=c&&(A[A.length]=c);
else for(B in a)c=g(a[B],B,q),null!=c&&(A[A.length]=c);
return A.concat.apply([],A)
},guid:1,proxy:function(a,g){
var q,c,B;
return"string"==typeof g&&(q=a[g],g=a,a=q),e.isFunction(a)?(c=Z.call(arguments,2),B=function(){
return a.apply(g,c.concat(Z.call(arguments)))
},B.guid=a.guid=a.guid||e.guid++,B):b
},access:function(a,g,q,c,B,A,u){
var d,l=null==q,f=0,p=a.length;
if(q&&"object"==typeof q){
for(f in q)e.access(a,
g,f,q[f],1,A,c);
B=1
}else if(c!==b){
d=u===b&&e.isFunction(c);
l&&(d?(d=g,g=function(a,n,g){
return d.call(e(a),g)
}):(g.call(a,c),g=null));
if(g)for(;
f<p;
f++)g(a[f],q,d?c.call(a[f],f,g(a[f],q)):c,u);
B=1
}return B?a:l?g.call(a):p?g(a[0],q):A
},now:function(){
return(new Date).getTime()
}
});
e.ready.promise=function(n){
if(!Da)if(Da=e.Deferred(),"complete"===C.readyState)setTimeout(e.ready,1);
else if(C.addEventListener)C.addEventListener("DOMContentLoaded",Fa,!1),a.addEventListener("load",e.ready,!1);
else{
C.attachEvent("onreadystatechange",
Fa);
a.attachEvent("onload",e.ready);
var g=!1;
try{
g=null==a.frameElement&&C.documentElement
}catch(b){

}g&&g.doScroll&&function B(){
if(!e.isReady){
try{
g.doScroll("left")
}catch(a){
return setTimeout(B,50)
}e.ready()
}
}()
}return Da.promise(n)
};
e.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(a,g){
Hb["[object "+g+"]"]=g.toLowerCase()
});
Db=e(C);
var Ib={

};
e.Callbacks=function(a){
var g;
if("string"==typeof a){
if(!(g=Ib[a])){
g=a;
var q=Ib[g]={

};
g=(e.each(g.split(ea),function(a,
n){
q[n]=!0
}),q)
}
}else g=e.extend({

},a);
a=g;
var c,B,A,u,d,l,f=[],p=!a.once&&[],r=function(g){
c=a.memory&&g;
B=!0;
l=u||0;
u=0;
d=f.length;
for(A=!0;
f&&l<d;
l++)if(!1===f[l].apply(g[0],g[1])&&a.stopOnFalse){
c=!1;
break
}A=!1;
f&&(p?p.length&&r(p.shift()):c?f=[]:m.disable())
},m={
add:function(){
if(f){
var g=f.length;
(function xc(g){
e.each(g,function(g,b){
var q=e.type(b);
"function"===q&&(!a.unique||!m.has(b))?f.push(b):b&&b.length&&"string"!==q&&xc(b)
})
})(arguments);
A?d=f.length:c&&(u=g,r(c))
}return this
},remove:function(){
return f&&
e.each(arguments,function(a,n){
for(var g;
-1<(g=e.inArray(n,f,g));
)f.splice(g,1),A&&(g<=d&&d--,g<=l&&l--)
}),this
},has:function(a){
return-1<e.inArray(a,f)
},empty:function(){
return f=[],this
},disable:function(){
return f=p=c=b,this
},disabled:function(){
return!f
},lock:function(){
return p=b,c||m.disable(),this
},locked:function(){
return!p
},fireWith:function(a,n){
return n=n||[],n=[a,n.slice?n.slice():n],f&&(!B||p)&&(A?p.push(n):r(n)),this
},fire:function(){
return m.fireWith(this,arguments),this
},fired:function(){
return!!B
}
};

return m
};
e.extend({
Deferred:function(a){
var g=[["resolve","done",e.Callbacks("once memory"),"resolved"],["reject","fail",e.Callbacks("once memory"),"rejected"],["notify","progress",e.Callbacks("memory")]],b="pending",c={
state:function(){
return b
},always:function(){
return B.done(arguments).fail(arguments),this
},then:function(){
var a=arguments;
return e.Deferred(function(n){
e.each(g,function(g,b){
var q=b[0],c=a[g];
B[b[1]](e.isFunction(c)?function(){
var a=c.apply(this,arguments);
a&&e.isFunction(a.promise)?
a.promise().done(n.resolve).fail(n.reject).progress(n.notify):n[q+"With"](this===B?n:this,[a])
}:n[q])
});
a=null
}).promise()
},promise:function(a){
return null!=a?e.extend(a,c):c
}
},B={

};
return c.pipe=c.then,e.each(g,function(a,n){
var e=n[2],d=n[3];
c[n[1]]=e.add;
d&&e.add(function(){
b=d
},g[a^1][2].disable,g[2][2].lock);
B[n[0]]=e.fire;
B[n[0]+"With"]=e.fireWith
}),c.promise(B),a&&a.call(B,B),B
},when:function(a){
var g=0,b=Z.call(arguments),c=b.length,B=1!==c||a&&e.isFunction(a.promise)?c:0,A=1===B?a:e.Deferred(),
u=function(a,n,g){
return function(b){
n[a]=this;
g[a]=1<arguments.length?Z.call(arguments):b;
g===d?A.notifyWith(n,g):--B||A.resolveWith(n,g)
}
},d,l,f;
if(1<c){
d=Array(c);
l=Array(c);
for(f=Array(c);
g<c;
g++)b[g]&&e.isFunction(b[g].promise)?b[g].promise().done(u(g,f,b)).fail(A.reject).progress(u(g,l,d)):--B
}return B||A.resolveWith(f,b),A.promise()
}
});
var Nc=e,bb,N,Ga,fa,Ha,Ia,S,ga,Ja,cb,ua,Jb,J=C.createElement("div");
J.setAttribute("className","t");
J.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";

Ga=J.getElementsByTagName("*");
fa=J.getElementsByTagName("a")[0];
fa.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Ga||!Ga.length)bb={

};
else{
Ha=C.createElement("select");
Ia=Ha.appendChild(C.createElement("option"));
S=J.getElementsByTagName("input")[0];
N={
leadingWhitespace:3===J.firstChild.nodeType,tbody:!J.getElementsByTagName("tbody").length,htmlSerialize:!!J.getElementsByTagName("link").length,style:/top/.test(fa.getAttribute("style")),hrefNormalized:"/a"===fa.getAttribute("href"),opacity:/^0.5/.test(fa.style.opacity),
cssFloat:!!fa.style.cssFloat,checkOn:"on"===S.value,optSelected:Ia.selected,getSetAttribute:"t"!==J.className,enctype:!!C.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==C.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===C.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
S.checked=!0;
N.noCloneChecked=S.cloneNode(!0).checked;

Ha.disabled=!0;
N.optDisabled=!Ia.disabled;
try{
delete J.test
}catch(Pd){
N.deleteExpando=!1
}!J.addEventListener&&J.attachEvent&&J.fireEvent&&(J.attachEvent("onclick",Jb=function(){
N.noCloneEvent=!1
}),J.cloneNode(!0).fireEvent("onclick"),J.detachEvent("onclick",Jb));
S=C.createElement("input");
S.value="t";
S.setAttribute("type","radio");
N.radioValue="t"===S.value;
S.setAttribute("checked","checked");
S.setAttribute("name","t");
J.appendChild(S);
ga=C.createDocumentFragment();
ga.appendChild(J.lastChild);
N.checkClone=
ga.cloneNode(!0).cloneNode(!0).lastChild.checked;
N.appendChecked=S.checked;
ga.removeChild(S);
ga.appendChild(J);
if(J.attachEvent)for(cb in{
submit:!0,change:!0,focusin:!0
})Ja="on"+cb,(ua=Ja in J)||(J.setAttribute(Ja,"return;
"),ua="function"==typeof J[Ja]),N[cb+"Bubbles"]=ua;
bb=(e(function(){
var n,g,b,e,c=C.getElementsByTagName("body")[0];
c&&(n=C.createElement("div"),n.style.cssText="visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",c.insertBefore(n,c.firstChild),g=C.createElement("div"),
n.appendChild(g),g.innerHTML="<table><tr><td></td><td>t</td></tr></table>",b=g.getElementsByTagName("td"),b[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",ua=0===b[0].offsetHeight,b[0].style.display="",b[1].style.display="none",N.reliableHiddenOffsets=ua&&0===b[0].offsetHeight,g.innerHTML="",g.style.cssText="box-sizing:border-box;
-moz-box-sizing:border-box;
-webkit-box-sizing:border-box;
padding:1px;
border:1px;
display:block;
width:4px;
margin-top:1%;
position:absolute;
top:1%;
",N.boxSizing=
4===g.offsetWidth,N.doesNotIncludeMarginInBodyOffset=1!==c.offsetTop,a.getComputedStyle&&(N.pixelPosition="1%"!==(a.getComputedStyle(g,null)||{

}).top,N.boxSizingReliable="4px"===(a.getComputedStyle(g,null)||{
width:"4px"
}).width,e=C.createElement("div"),e.style.cssText=g.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",e.style.marginRight=e.style.width="0",g.style.width="1px",g.appendChild(e),N.reliableMarginRight=!parseFloat((a.getComputedStyle(e,null)||{

}).marginRight)),
"undefined"!=typeof g.style.zoom&&(g.innerHTML="",g.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",N.inlineBlockNeedsLayout=3===g.offsetWidth,g.style.display="block",g.style.overflow="visible",g.innerHTML="<div></div>",g.firstChild.style.width="5px",N.shrinkWrapBlocks=3!==g.offsetWidth,n.style.zoom=1),c.removeChild(n))
}),ga.removeChild(J),Ga=fa=Ha=Ia=S=ga=J=null,N)
}Nc.support=bb;
var tc=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,sc=/([A-Z])/g;

e.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(e.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(a){
return a=a.nodeType?e.cache[a[e.expando]]:a[e.expando],!!a&&!d(a)
},data:function(a,g,q,c){
if(e.acceptData(a)){
var B,d,u=e.expando,l="string"==typeof g,f=a.nodeType,p=f?e.cache:a,r=f?a[u]:a[u]&&u;
if(r&&p[r]&&(c||p[r].data)||!(l&&q===b)){
r||(f?a[u]=r=e.deletedIds.pop()||e.guid++:r=u);
p[r]||(p[r]={

},
f||(p[r].toJSON=e.noop));
if("object"==typeof g||"function"==typeof g)c?p[r]=e.extend(p[r],g):p[r].data=e.extend(p[r].data,g);
return B=p[r],c||(B.data||(B.data={

}),B=B.data),q!==b&&(B[e.camelCase(g)]=q),l?(d=B[g],null==d&&(d=B[e.camelCase(g)])):d=B,d
}
}
},removeData:function(a,g,b){
if(e.acceptData(a)){
var c,B,A,u=a.nodeType,l=u?e.cache:a,f=u?a[e.expando]:e.expando;
if(l[f]){
if(g&&(c=b?l[f]:l[f].data)){
e.isArray(g)||(g in c?g=[g]:(g=e.camelCase(g),g in c?g=[g]:g=g.split(" ")));
B=0;
for(A=g.length;
B<A;
B++)delete c[g[B]];

if(!(b?d:e.isEmptyObject)(c))return
}if(b||!(delete l[f].data,!d(l[f])))u?e.cleanData([a],!0):e.support.deleteExpando||l!=l.window?delete l[f]:l[f]=null
}
}
},_data:function(a,g,b){
return e.data(a,g,b,!0)
},acceptData:function(a){
var g=a.nodeName&&e.noData[a.nodeName.toLowerCase()];
return!g||!0!==g&&a.getAttribute("classid")===g
}
});
e.fn.extend({
data:function(a,g){
var q,ra,B,d,u,l=this[0],f=0,p=null;
if(a===b){
if(this.length&&(p=e.data(l),1===l.nodeType&&!e._data(l,"parsedAttrs"))){
B=l.attributes;
for(u=
B.length;
f<u;
f++)d=B[f].name,d.indexOf("data-")||(d=e.camelCase(d.substring(5)),c(l,d,p[d]));
e._data(l,"parsedAttrs",!0)
}return p
}return"object"==typeof a?this.each(function(){
e.data(this,a)
}):(q=a.split(".",2),q[1]=q[1]?"."+q[1]:"",ra=q[1]+"!",e.access(this,function(g){
if(g===b)return p=this.triggerHandler("getData"+ra,[q[0]]),p===b&&l&&(p=e.data(l,a),p=c(l,a,p)),p===b&&q[1]?this.data(q[0]):p;
q[1]=g;
this.each(function(){
var b=e(this);
b.triggerHandler("setData"+ra,q);
e.data(this,a,g);
b.triggerHandler("changeData"+
ra,q)
})
},null,g,1<arguments.length,null,!1))
},removeData:function(a){
return this.each(function(){
e.removeData(this,a)
})
}
});
e.extend({
queue:function(a,g,b){
var c;
if(a)return g=(g||"fx")+"queue",c=e._data(a,g),b&&(!c||e.isArray(b)?c=e._data(a,g,e.makeArray(b)):c.push(b)),c||[]
},dequeue:function(a,g){
g=g||"fx";
var b=e.queue(a,g),c=b.length,B=b.shift(),d=e._queueHooks(a,g),u=function(){
e.dequeue(a,g)
};
"inprogress"===B&&(B=b.shift(),c--);
B&&("fx"===g&&b.unshift("inprogress"),delete d.stop,B.call(a,u,d));

!c&&d&&d.empty.fire()
},_queueHooks:function(a,g){
var b=g+"queueHooks";
return e._data(a,b)||e._data(a,b,{
empty:e.Callbacks("once memory").add(function(){
e.removeData(a,g+"queue",!0);
e.removeData(a,b,!0)
})
})
}
});
e.fn.extend({
queue:function(a,g){
var q=2;
return"string"!=typeof a&&(g=a,a="fx",q--),arguments.length<q?e.queue(this[0],a):g===b?this:this.each(function(){
var b=e.queue(this,a,g);
e._queueHooks(this,a);
"fx"===a&&"inprogress"!==b[0]&&e.dequeue(this,a)
})
},dequeue:function(a){
return this.each(function(){
e.dequeue(this,
a)
})
},delay:function(a,g){
return a=e.fx?e.fx.speeds[a]||a:a,g=g||"fx",this.queue(g,function(g,b){
var e=setTimeout(g,a);
b.stop=function(){
clearTimeout(e)
}
})
},clearQueue:function(a){
return this.queue(a||"fx",[])
},promise:function(a,g){
var q,c=1,B=e.Deferred(),d=this,u=this.length,l=function(){
--c||B.resolveWith(d,[d])
};
"string"!=typeof a&&(g=a,a=b);
for(a=a||"fx";
u--;
)(q=e._data(d[u],a+"queueHooks"))&&q.empty&&(c++,q.empty.add(l));
return l(),B.promise(g)
}
});
var aa,Kb,Lb,Mb=/[\t\r\n]/g,Oc=/\r/g,Pc=/^(?:button|input)$/i,
Qc=/^(?:button|input|object|select|textarea)$/i,Rc=/^a(?:rea|)$/i,Nb=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Ob=e.support.getSetAttribute;
e.fn.extend({
attr:function(a,g){
return e.access(this,e.attr,a,g,1<arguments.length)
},removeAttr:function(a){
return this.each(function(){
e.removeAttr(this,a)
})
},prop:function(a,g){
return e.access(this,e.prop,a,g,1<arguments.length)
},removeProp:function(a){
return a=e.propFix[a]||
a,this.each(function(){
try{
this[a]=b,delete this[a]
}catch(g){

}
})
},addClass:function(a){
var g,b,c,B,d,u,l;
if(e.isFunction(a))return this.each(function(g){
e(this).addClass(a.call(this,g,this.className))
});
if(a&&"string"==typeof a){
g=a.split(ea);
b=0;
for(c=this.length;
b<c;
b++)if(B=this[b],1===B.nodeType)if(!B.className&&1===g.length)B.className=a;
else{
d=" "+B.className+" ";
u=0;
for(l=g.length;
u<l;
u++)0>d.indexOf(" "+g[u]+" ")&&(d+=g[u]+" ");
B.className=e.trim(d)
}
}return this
},removeClass:function(a){
var g,
q,c,d,l,u,f;
if(e.isFunction(a))return this.each(function(g){
e(this).removeClass(a.call(this,g,this.className))
});
if(a&&"string"==typeof a||a===b){
g=(a||"").split(ea);
u=0;
for(f=this.length;
u<f;
u++)if(c=this[u],1===c.nodeType&&c.className){
q=(" "+c.className+" ").replace(Mb," ");
d=0;
for(l=g.length;
d<l;
d++)for(;
0<=q.indexOf(" "+g[d]+" ");
)q=q.replace(" "+g[d]+" "," ");
c.className=a?e.trim(q):""
}
}return this
},toggleClass:function(a,g){
var b=typeof a,c="boolean"==typeof g;
return e.isFunction(a)?this.each(function(b){
e(this).toggleClass(a.call(this,
b,this.className,g),g)
}):this.each(function(){
if("string"===b)for(var d,l=0,u=e(this),f=g,p=a.split(ea);
d=p[l++];
)f=c?f:!u.hasClass(d),u[f?"addClass":"removeClass"](d);
else if("undefined"===b||"boolean"===b)this.className&&e._data(this,"__className__",this.className),this.className=this.className||!1===a?"":e._data(this,"__className__")||""
})
},hasClass:function(a){
a=" "+a+" ";
for(var g=0,b=this.length;
g<b;
g++)if(1===this[g].nodeType&&0<=(" "+this[g].className+" ").replace(Mb," ").indexOf(a))return!0;

return!1
},val:function(a){
var g,q,c,d=this[0];
if(arguments.length)return c=e.isFunction(a),this.each(function(q){
var d,B=e(this);
if(1===this.nodeType&&(c?d=a.call(this,q,B.val()):d=a,null==d?d="":"number"==typeof d?d+="":e.isArray(d)&&(d=e.map(d,function(a){
return null==a?"":a+""
})),g=e.valHooks[this.type]||e.valHooks[this.nodeName.toLowerCase()],!g||!("set"in g)||g.set(this,d,"value")===b))this.value=d
});
if(d)return g=e.valHooks[d.type]||e.valHooks[d.nodeName.toLowerCase()],g&&"get"in g&&(q=g.get(d,
"value"))!==b?q:(q=d.value,"string"==typeof q?q.replace(Oc,""):null==q?"":q)
}
});
e.extend({
valHooks:{
option:{
get:function(a){
var g=a.attributes.value;
return!g||g.specified?a.value:a.text
}
},select:{
get:function(a){
var g,b,c=a.selectedIndex,d=[],l=a.options,u="select-one"===a.type;
if(0>c)return null;
a=u?c:0;
for(b=u?c+1:l.length;
a<b;
a++)if(g=l[a],g.selected&&(e.support.optDisabled?!g.disabled:null===g.getAttribute("disabled"))&&(!g.parentNode.disabled||!e.nodeName(g.parentNode,"optgroup"))){
g=e(g).val();

if(u)return g;
d.push(g)
}return u&&!d.length&&l.length?e(l[c]).val():d
},set:function(a,g){
var b=e.makeArray(g);
return e(a).find("option").each(function(){
this.selected=0<=e.inArray(e(this).val(),b)
}),b.length||(a.selectedIndex=-1),b
}
}
},attrFn:{

},attr:function(a,g,q,c){
var d,l,u=a.nodeType;
if(a&&!(3===u||8===u||2===u)){
if(c&&e.isFunction(e.fn[g]))return e(a)[g](q);
if("undefined"==typeof a.getAttribute)return e.prop(a,g,q);
(c=1!==u||!e.isXMLDoc(a))&&(g=g.toLowerCase(),l=e.attrHooks[g]||(Nb.test(g)?Kb:
aa));
if(q!==b){
if(null===q){
e.removeAttr(a,g);
return
}return l&&"set"in l&&c&&(d=l.set(a,q,g))!==b?d:(a.setAttribute(g,q+""),q)
}return l&&"get"in l&&c&&null!==(d=l.get(a,g))?d:(d=a.getAttribute(g),null===d?b:d)
}
},removeAttr:function(a,g){
var b,c,d,l,u=0;
if(g&&1===a.nodeType)for(c=g.split(ea);
u<c.length;
u++)(d=c[u])&&(b=e.propFix[d]||d,l=Nb.test(d),l||e.attr(a,d,""),a.removeAttribute(Ob?d:b),l&&b in a&&(a[b]=!1))
},attrHooks:{
type:{
set:function(a,g){
if(Pc.test(a.nodeName)&&a.parentNode)e.error("type property can't be changed");

else if(!e.support.radioValue&&"radio"===g&&e.nodeName(a,"input")){
var b=a.value;
return a.setAttribute("type",g),b&&(a.value=b),g
}
}
},value:{
get:function(a,g){
return aa&&e.nodeName(a,"button")?aa.get(a,g):g in a?a.value:null
},set:function(a,g,b){
if(aa&&e.nodeName(a,"button"))return aa.set(a,g,b);
a.value=g
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",
usemap:"useMap",frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(a,g,q){
var c,d,l,u=a.nodeType;
if(a&&!(3===u||8===u||2===u))return l=1!==u||!e.isXMLDoc(a),l&&(g=e.propFix[g]||g,d=e.propHooks[g]),q!==b?d&&"set"in d&&(c=d.set(a,q,g))!==b?c:a[g]=q:d&&"get"in d&&null!==(c=d.get(a,g))?c:a[g]
},propHooks:{
tabIndex:{
get:function(a){
var g=a.getAttributeNode("tabindex");
return g&&g.specified?parseInt(g.value,10):Qc.test(a.nodeName)||Rc.test(a.nodeName)&&a.href?0:b
}
}
}
});
Kb={
get:function(a,
g){
var q,c=e.prop(a,g);
return!0===c||"boolean"!=typeof c&&(q=a.getAttributeNode(g))&&!1!==q.nodeValue?g.toLowerCase():b
},set:function(a,g,b){
var c;
return!1===g?e.removeAttr(a,b):(c=e.propFix[b]||b,c in a&&(a[c]=!0),a.setAttribute(b,b.toLowerCase())),b
}
};
Ob||(Lb={
name:!0,id:!0,coords:!0
},aa=e.valHooks.button={
get:function(a,g){
var q;
return q=a.getAttributeNode(g),q&&(Lb[g]?""!==q.value:q.specified)?q.value:b
},set:function(a,g,b){
var c=a.getAttributeNode(b);
return c||(c=C.createAttribute(b),a.setAttributeNode(c)),
c.value=g+""
}
},e.each(["width","height"],function(a,g){
e.attrHooks[g]=e.extend(e.attrHooks[g],{
set:function(a,n){
if(""===n)return a.setAttribute(g,"auto"),n
}
})
}),e.attrHooks.contenteditable={
get:aa.get,set:function(a,g,b){
""===g&&(g="false");
aa.set(a,g,b)
}
});
e.support.hrefNormalized||e.each(["href","src","width","height"],function(a,g){
e.attrHooks[g]=e.extend(e.attrHooks[g],{
get:function(a){
a=a.getAttribute(g,2);
return null===a?b:a
}
})
});
e.support.style||(e.attrHooks.style={
get:function(a){
return a.style.cssText.toLowerCase()||
b
},set:function(a,g){
return a.style.cssText=g+""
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
set:function(a,g){
if(e.isArray(g))return a.checked=0<=e.inArray(e(a).val(),g)
}
})
});
var db=/^(?:textarea|input|select)$/i,Pb=/^([^\.]*|)(?:\.(.+)|)$/,Sc=/(?:^|\s)hover(\.\S+|)\b/,Tc=/^key/,Uc=/^(?:mouse|contextmenu)|click/,Qb=/^(?:focusinfocus|focusoutblur)$/,Rb=function(a){
return e.event.special.hover?a:a.replace(Sc,"mouseenter$1 mouseleave$1")
};
e.event={
add:function(a,g,q,c,d){
var l,u,f,p,r,m,t,v,s;
if(!(3===a.nodeType||8===a.nodeType||!g||!q||!(l=e._data(a)))){
q.handler&&(t=q,q=t.handler,d=t.selector);

q.guid||(q.guid=e.guid++);
(f=l.events)||(l.events=f={

});
(u=l.handle)||(l.handle=u=function(a){
return"undefined"!=typeof e&&(!a||e.event.triggered!==a.type)?e.event.dispatch.apply(u.elem,arguments):b
},u.elem=a);
g=e.trim(Rb(g)).split(" ");
for(l=0;
l<g.length;
l++){
p=Pb.exec(g[l])||[];
r=p[1];
m=(p[2]||"").split(".").sort();
s=e.event.special[r]||{

};
r=(d?s.delegateType:s.bindType)||r;
s=e.event.special[r]||{

};
p=e.extend({
type:r,origType:p[1],data:c,handler:q,guid:q.guid,selector:d,needsContext:d&&e.expr.match.needsContext.test(d),
namespace:m.join(".")
},t);
v=f[r];
if(!v&&(v=f[r]=[],v.delegateCount=0,!s.setup||!1===s.setup.call(a,c,m,u)))a.addEventListener?a.addEventListener(r,u,!1):a.attachEvent&&a.attachEvent("on"+r,u);
s.add&&(s.add.call(a,p),p.handler.guid||(p.handler.guid=q.guid));
d?v.splice(v.delegateCount++,0,p):v.push(p);
e.event.global[r]=!0
}a=null
}
},global:{

},remove:function(a,g,b,c,d){
var l,u,f,p,r,m,t,v,s,z,x=e.hasData(a)&&e._data(a);
if(x&&(t=x.events)){
g=e.trim(Rb(g||"")).split(" ");
for(l=0;
l<g.length;
l++)if(u=Pb.exec(g[l])||
[],f=p=u[1],u=u[2],f){
v=e.event.special[f]||{

};
f=(c?v.delegateType:v.bindType)||f;
s=t[f]||[];
r=s.length;
u=u?RegExp("(^|\\.)"+u.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(m=0;
m<s.length;
m++)z=s[m],(d||p===z.origType)&&(!b||b.guid===z.guid)&&(!u||u.test(z.namespace))&&(!c||c===z.selector||"**"===c&&z.selector)&&(s.splice(m--,1),z.selector&&s.delegateCount--,v.remove&&v.remove.call(a,z));
0===s.length&&r!==s.length&&((!v.teardown||!1===v.teardown.call(a,u,x.handle))&&e.removeEvent(a,
f,x.handle),delete t[f])
}else for(f in t)e.event.remove(a,f+g[l],b,c,!0);
e.isEmptyObject(t)&&(delete x.handle,e.removeData(a,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(n,g,c,d){
if(!c||3!==c.nodeType&&8!==c.nodeType){
var l,f,u,p,r,m,t,v=n.type||n;
p=[];
if(!Qb.test(v+e.event.triggered)&&(0<=v.indexOf("!")&&(v=v.slice(0,-1),l=!0),0<=v.indexOf(".")&&(p=v.split("."),v=p.shift(),p.sort()),c&&!e.event.customEvent[v]||e.event.global[v]))if(n="object"==typeof n?n[e.expando]?
n:new e.Event(v,n):new e.Event(v),n.type=v,n.isTrigger=!0,n.exclusive=l,n.namespace=p.join("."),n.namespace_re=n.namespace?RegExp("(^|\\.)"+p.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,p=0>v.indexOf(":")?"on"+v:"",c){
if(n.result=b,n.target||(n.target=c),g=null!=g?e.makeArray(g):[],g.unshift(n),r=e.event.special[v]||{

},!(r.trigger&&!1===r.trigger.apply(c,g))){
t=[[c,r.bindType||v]];
if(!d&&!r.noBubble&&!e.isWindow(c)){
f=r.delegateType||v;
l=Qb.test(f+v)?c:c.parentNode;
for(u=c;
l;
l=l.parentNode)t.push([l,f]),
u=l;
u===(c.ownerDocument||C)&&t.push([u.defaultView||u.parentWindow||a,f])
}for(f=0;
f<t.length&&!n.isPropagationStopped();
f++)l=t[f][0],n.type=t[f][1],(m=(e._data(l,"events")||{

})[n.type]&&e._data(l,"handle"))&&m.apply(l,g),(m=p&&l[p])&&e.acceptData(l)&&m.apply&&!1===m.apply(l,g)&&n.preventDefault();
return n.type=v,!d&&!n.isDefaultPrevented()&&(!r._default||!1===r._default.apply(c.ownerDocument,g))&&("click"!==v||!e.nodeName(c,"a"))&&e.acceptData(c)&&p&&c[v]&&("focus"!==v&&"blur"!==v||0!==n.target.offsetWidth)&&
!e.isWindow(c)&&(u=c[p],u&&(c[p]=null),e.event.triggered=v,c[v](),e.event.triggered=b,u&&(c[p]=u)),n.result
}
}else for(f in c=e.cache,c)c[f].events&&c[f].events[v]&&e.event.trigger(n,g,c[f].handle.elem,!0)
}
},dispatch:function(n){
n=e.event.fix(n||a.event);
var g,c,d,l,f,u,p=(e._data(this,"events")||{

})[n.type]||[],r=p.delegateCount,m=Z.call(arguments),t=!n.exclusive&&!n.namespace,v=e.event.special[n.type]||{

},s=[];
m[0]=n;
n.delegateTarget=this;
if(!(v.preDispatch&&!1===v.preDispatch.call(this,n))){
if(r&&
(!n.button||"click"!==n.type))for(c=n.target;
c!=this;
c=c.parentNode||this)if(!0!==c.disabled||"click"!==n.type){
l={

};
f=[];
for(g=0;
g<r;
g++)d=p[g],u=d.selector,l[u]===b&&(l[u]=d.needsContext?0<=e(u,this).index(c):e.find(u,this,null,[c]).length),l[u]&&f.push(d);
f.length&&s.push({
elem:c,matches:f
})
}p.length>r&&s.push({
elem:this,matches:p.slice(r)
});
for(g=0;
g<s.length&&!n.isPropagationStopped();
g++){
l=s[g];
n.currentTarget=l.elem;
for(c=0;
c<l.matches.length&&!n.isImmediatePropagationStopped();
c++)if(d=l.matches[c],
t||!n.namespace&&!d.namespace||n.namespace_re&&n.namespace_re.test(d.namespace))n.data=d.data,n.handleObj=d,d=((e.event.special[d.origType]||{

}).handle||d.handler).apply(l.elem,m),d!==b&&(n.result=d,!1===d&&(n.preventDefault(),n.stopPropagation()))
}return v.postDispatch&&v.postDispatch.call(this,n),n.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(a,g){
return null==a.which&&(a.which=null!=g.charCode?g.charCode:g.keyCode),a
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(a,g){
var c,e,d,l=g.button,u=g.fromElement;
return null==a.pageX&&null!=g.clientX&&(c=a.target.ownerDocument||C,e=c.documentElement,d=c.body,a.pageX=g.clientX+(e&&e.scrollLeft||d&&d.scrollLeft||0)-(e&&e.clientLeft||
d&&d.clientLeft||0),a.pageY=g.clientY+(e&&e.scrollTop||d&&d.scrollTop||0)-(e&&e.clientTop||d&&d.clientTop||0)),!a.relatedTarget&&u&&(a.relatedTarget=u===a.target?g.toElement:u),!a.which&&l!==b&&(a.which=l&1?1:l&2?3:l&4?2:0),a
}
},fix:function(a){
if(a[e.expando])return a;
var g,b,c=a,d=e.event.fixHooks[a.type]||{

},l=d.props?this.props.concat(d.props):this.props;
a=e.Event(c);
for(g=l.length;
g;
)b=l[--g],a[b]=c[b];
return a.target||(a.target=c.srcElement||C),3===a.target.nodeType&&(a.target=a.target.parentNode),
a.metaKey=!!a.metaKey,d.filter?d.filter(a,c):a
},special:{
load:{
noBubble:!0
},focus:{
delegateType:"focusin"
},blur:{
delegateType:"focusout"
},beforeunload:{
setup:function(a,g,b){
e.isWindow(this)&&(this.onbeforeunload=b)
},teardown:function(a,g){
this.onbeforeunload===g&&(this.onbeforeunload=null)
}
}
},simulate:function(a,g,b,c){
a=e.extend(new e.Event,b,{
type:a,isSimulated:!0,originalEvent:{

}
});
c?e.event.trigger(a,null,g):e.event.dispatch.call(g,a);
a.isDefaultPrevented()&&b.preventDefault()
}
};
e.event.handle=
e.event.dispatch;
e.removeEvent=C.removeEventListener?function(a,g,b){
a.removeEventListener&&a.removeEventListener(g,b,!1)
}:function(a,g,b){
g="on"+g;
a.detachEvent&&("undefined"==typeof a[g]&&(a[g]=null),a.detachEvent(g,b))
};
e.Event=function(a,g){
if(this instanceof e.Event)a&&a.type?(this.originalEvent=a,this.type=a.type,this.isDefaultPrevented=a.defaultPrevented||!1===a.returnValue||a.getPreventDefault&&a.getPreventDefault()?m:f):this.type=a,g&&e.extend(this,g),this.timeStamp=a&&a.timeStamp||e.now(),
this[e.expando]=!0;
else return new e.Event(a,g)
};
e.Event.prototype={
preventDefault:function(){
this.isDefaultPrevented=m;
var a=this.originalEvent;
a&&(a.preventDefault?a.preventDefault():a.returnValue=!1)
},stopPropagation:function(){
this.isPropagationStopped=m;
var a=this.originalEvent;
a&&(a.stopPropagation&&a.stopPropagation(),a.cancelBubble=!0)
},stopImmediatePropagation:function(){
this.isImmediatePropagationStopped=m;
this.stopPropagation()
},isDefaultPrevented:f,isPropagationStopped:f,isImmediatePropagationStopped:f
};

e.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(a,g){
e.event.special[a]={
delegateType:g,bindType:g,handle:function(a){
var n,b=a.relatedTarget,c=a.handleObj;
if(!b||b!==this&&!e.contains(this,b))a.type=c.origType,n=c.handler.apply(this,arguments),a.type=g;
return n
}
}
});
e.support.submitBubbles||(e.event.special.submit={
setup:function(){
if(e.nodeName(this,"form"))return!1;
e.event.add(this,"click._submit keypress._submit",function(a){
a=a.target;
(a=e.nodeName(a,"input")||e.nodeName(a,"button")?
a.form:b)&&!e._data(a,"_submit_attached")&&(e.event.add(a,"submit._submit",function(a){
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
if(db.test(this.nodeName)){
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
db.test(a.nodeName)&&!e._data(a,"_change_attached")&&(e.event.add(a,"change._change",function(a){
this.parentNode&&!a.isSimulated&&!a.isTrigger&&
e.event.simulate("change",this.parentNode,a,!0)
}),e._data(a,"_change_attached",!0))
})
},handle:function(a){
var g=a.target;
if(this!==g||a.isSimulated||a.isTrigger||"radio"!==g.type&&"checkbox"!==g.type)return a.handleObj.handler.apply(this,arguments)
},teardown:function(){
return e.event.remove(this,"._change"),!db.test(this.nodeName)
}
});
e.support.focusinBubbles||e.each({
focus:"focusin",blur:"focusout"
},function(a,g){
var b=0,c=function(a){
e.event.simulate(g,a.target,e.event.fix(a),!0)
};
e.event.special[g]=
{
setup:function(){
0===b++&&C.addEventListener(a,c,!0)
},teardown:function(){
0===--b&&C.removeEventListener(a,c,!0)
}
}
});
e.fn.extend({
on:function(a,g,c,d,l){
var A,u;
if("object"==typeof a){
"string"!=typeof g&&(c=c||g,g=b);
for(u in a)this.on(u,g,c,a[u],l);
return this
}null==c&&null==d?(d=g,c=g=b):null==d&&("string"==typeof g?(d=c,c=b):(d=c,c=g,g=b));
if(!1===d)d=f;
else if(!d)return this;
return 1===l&&(A=d,d=function(a){
return e().off(a),A.apply(this,arguments)
},d.guid=A.guid||(A.guid=e.guid++)),this.each(function(){
e.event.add(this,
a,d,c,g)
})
},one:function(a,g,b,c){
return this.on(a,g,b,c,1)
},off:function(a,g,c){
var d,l;
if(a&&a.preventDefault&&a.handleObj)return d=a.handleObj,e(a.delegateTarget).off(d.namespace?d.origType+"."+d.namespace:d.origType,d.selector,d.handler),this;
if("object"==typeof a){
for(l in a)this.off(l,g,a[l]);
return this
}if(!1===g||"function"==typeof g)c=g,g=b;
return!1===c&&(c=f),this.each(function(){
e.event.remove(this,a,c,g)
})
},bind:function(a,g,b){
return this.on(a,null,g,b)
},unbind:function(a,g){
return this.off(a,
null,g)
},live:function(a,g,b){
return e(this.context).on(a,this.selector,g,b),this
},die:function(a,g){
return e(this.context).off(a,this.selector||"**",g),this
},delegate:function(a,g,b,c){
return this.on(g,a,b,c)
},undelegate:function(a,g,b){
return 1===arguments.length?this.off(a,"**"):this.off(g,a||"**",b)
},trigger:function(a,g){
return this.each(function(){
e.event.trigger(a,g,this)
})
},triggerHandler:function(a,g){
if(this[0])return e.event.trigger(a,g,this[0],!0)
},toggle:function(a){
var g=arguments,b=
a.guid||e.guid++,c=0,d=function(b){
var q=(e._data(this,"lastToggle"+a.guid)||0)%c;
return e._data(this,"lastToggle"+a.guid,q+1),b.preventDefault(),g[q].apply(this,arguments)||!1
};
for(d.guid=b;
c<g.length;
)g[c++].guid=b;
return this.click(d)
},hover:function(a,g){
return this.mouseenter(a).mouseleave(g||a)
}
});
e.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),
function(a,g){
e.fn[g]=function(a,n){
return null==n&&(n=a,a=null),0<arguments.length?this.on(g,null,a,n):this.trigger(g)
};
Tc.test(g)&&(e.event.fixHooks[g]=e.event.keyHooks);
Uc.test(g)&&(e.event.fixHooks[g]=e.event.mouseHooks)
});
var Vc=a,E=function(a,g,b,c){
b=b||[];
g=g||W;
var e,d,l,f,p=g.nodeType;
if(!a||"string"!=typeof a)return b;
if(1!==p&&9!==p)return[];
l=Ka(g);
if(!l&&!c&&(e=Wc.exec(a)))if(f=e[1])if(9===p){
d=g.getElementById(f);
if(!d||!d.parentNode)return b;
if(d.id===f)return b.push(d),b
}else{
if(g.ownerDocument&&
(d=g.ownerDocument.getElementById(f))&&Sb(g,d)&&d.id===f)return b.push(d),b
}else{
if(e[2])return na.apply(b,oa.call(g.getElementsByTagName(a),0)),b;
if((f=e[3])&&Tb&&g.getElementsByClassName)return na.apply(b,oa.call(g.getElementsByClassName(f),0)),b
}return eb(a.replace(La,"$1"),g,b,c,l)
},va=function(a){
return function(b){
return"input"===b.nodeName.toLowerCase()&&b.type===a
}
},Ub=function(a){
return function(b){
var c=b.nodeName.toLowerCase();
return("input"===c||"button"===c)&&b.type===a
}
},ha=function(a){
return X(function(b){
return b=
+b,X(function(c,e){
for(var d,l=a([],c.length,b),u=l.length;
u--;
)c[d=l[u]]&&(c[d]=!(e[d]=c[d]))
})
})
},Ma=function(a,b,c){
if(a===b)return c;
for(a=a.nextSibling;
a;
){
if(a===b)return-1;
a=a.nextSibling
}return 1
},Oa=function(a,b){
var c,e,d,l,u,f,p;
if(u=Vb[H][a])return b?0:u.slice(0);
u=a;
f=[];
for(p=K.preFilter;
u;
){
if(!c||(e=Xc.exec(u)))e&&(u=u.slice(e[0].length)),f.push(d=[]);
c=!1;
if(e=Yc.exec(u))d.push(c=new Wb(e.shift())),u=u.slice(c.length),c.type=e[0].replace(La," ");
for(l in K.filter)(e=Na[l].exec(u))&&
(!p[l]||(e=p[l](e,W,!0)))&&(d.push(c=new Wb(e.shift())),u=u.slice(c.length),c.type=l,c.matches=e);
if(!c)break
}return b?u.length:u?E.error(a):Vb(a,f).slice(0)
},gb=function(a,b,c){
var e=b.dir,d=c&&"parentNode"===b.dir,l=Zc++;
return b.first?function(b,g,c){
for(;
b=b[e];
)if(d||1===b.nodeType)return a(b,g,c)
}:function(b,g,c){
if(c)for(;
b=b[e];
){
if((d||1===b.nodeType)&&a(b,g,c))return b
}else for(var q,f=wa+" "+l+" ",p=f+fb;
b=b[e];
)if(d||1===b.nodeType){
if((q=b[H])===p)return b.sizset;
if("string"==typeof q&&
0===q.indexOf(f)){
if(b.sizset)return b
}else{
b[H]=p;
if(a(b,g,c))return b.sizset=!0,b;
b.sizset=!1
}
}
}
},hb=function(a){
return 1<a.length?function(b,c,e){
for(var d=a.length;
d--;
)if(!a[d](b,c,e))return!1;
return!0
}:a[0]
},Pa=function(a,b,c,e,d){
for(var l,u=[],f=0,p=a.length,r=null!=b;
f<p;
f++)if(l=a[f])if(!c||c(l,e,d))u.push(l),r&&b.push(f);
return u
},ib=function(a,b,c,e,d,l){
return e&&!e[H]&&(e=ib(e)),d&&!d[H]&&(d=ib(d,l)),X(function(l,f,p,A){
if(!l||!d){
var r,m,t=[],v=[],s=f.length;
if(!(m=l)){
m=b||"*";
var z=
p.nodeType?[p]:p,x=[];
r=0;
for(var y=z.length;
r<y;
r++)E(m,z[r],x,l);
m=x
}z=a&&(l||!b)?Pa(m,t,a,p,A):m;
x=c?d||(l?a:s||e)?[]:f:z;
c&&c(z,x,p,A);
if(e){
m=Pa(x,v);
e(m,[],p,A);
for(p=m.length;
p--;
)if(r=m[p])x[v[p]]=!(z[v[p]]=r)
}if(l)for(p=a&&x.length;
p--;
){
if(r=x[p])l[t[p]]=!(f[t[p]]=r)
}else x=Pa(x===f?x.splice(s,x.length):x),d?d(null,f,x,A):na.apply(f,x)
}
})
},jb=function(a){
var b,c,e,d=a.length,l=K.relative[a[0].type];
c=l||K.relative[" "];
for(var f=l?1:0,p=gb(function(a){
return a===b
},c,!0),r=gb(function(a){
return-1<
Xb.call(b,a)
},c,!0),m=[function(a,n,c){
return!l&&(c||n!==Qa)||((b=n).nodeType?p(a,n,c):r(a,n,c))
}];
f<d;
f++)if(c=K.relative[a[f].type])m=[gb(hb(m),c)];
else{
c=K.filter[a[f].type].apply(null,a[f].matches);
if(c[H]){
for(e=++f;
e<d&&!K.relative[a[e].type];
e++);
return ib(1<f&&hb(m),1<f&&a.slice(0,f-1).join("").replace(La,"$1"),c,f<e&&jb(a.slice(f,e)),e<d&&jb(a=a.slice(e)),e<d&&a.join(""))
}m.push(c)
}return hb(m)
},eb=function(a,b,c,e,d){
var l,f,p,r,m=Oa(a);
if(!e&&1===m.length){
f=m[0]=m[0].slice(0);
if(2<f.length&&
"ID"===(p=f[0]).type&&9===b.nodeType&&!d&&K.relative[f[1].type]){
b=K.find.ID(p.matches[0].replace(ia,""),b,d)[0];
if(!b)return c;
a=a.slice(f.shift().length)
}for(l=Na.POS.test(a)?-1:f.length-1;
0<=l;
l--){
p=f[l];
if(K.relative[r=p.type])break;
if(r=K.find[r])if(e=r(p.matches[0].replace(ia,""),kb.test(f[0].type)&&b.parentNode||b,d)){
f.splice(l,1);
a=e.length&&f.join("");
if(!a)return na.apply(c,oa.call(e,0)),c;
break
}
}
}return lb(a,m)(e,b,d,c,kb.test(a)),c
},Yb=function(){

},fb,mb,K,Ra,Ka,Sb,lb,nb,xa,Qa,Zb=!0,
H=("sizcache"+Math.random()).replace(".",""),Wb=String,W=Vc.document,V=W.documentElement,wa=0,Zc=0,$c=[].pop,na=[].push,oa=[].slice,Xb=[].indexOf||function(a){
for(var b=0,c=this.length;
b<c;
b++)if(this[b]===a)return b;
return-1
},X=function(a,b){
return a[H]=null==b||b,a
},ob=function(){
var a={

},b=[];
return X(function(c,e){
return b.push(c)>K.cacheLength&&delete a[b.shift()],a[c]=e
},a)
},$b=ob(),Vb=ob(),ac=ob(),bc="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",pb=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+bc+")|[^:]|\\\\.)*|.*))\\)|)",La=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Xc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,Yc=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,ad=RegExp(pb),Wc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,kb=/[\x20\t\r\n\f]*[+~]/,bd=/h\d/i,cd=/input|select|textarea|button/i,ia=/\\(?!\\)/g,
Na={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+bc),PSEUDO:RegExp("^"+pb),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
"i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)","i")
},ba=function(a){
var b=W.createElement("div");
try{
return a(b)
}catch(c){
return!1
}finally{

}
},dd=ba(function(a){
return a.appendChild(W.createComment("")),!a.getElementsByTagName("*").length
}),ed=ba(function(a){
return a.innerHTML="<a href='#'></a>",a.firstChild&&"undefined"!==typeof a.firstChild.getAttribute&&"#"===a.firstChild.getAttribute("href")
}),
fd=ba(function(a){
a.innerHTML="<select></select>";
a=typeof a.lastChild.getAttribute("multiple");
return"boolean"!==a&&"string"!==a
}),Tb=ba(function(a){
return a.innerHTML="<div class='hidden e'></div><div class='hidden'></div>",!a.getElementsByClassName||!a.getElementsByClassName("e").length?!1:(a.lastChild.className="e",2===a.getElementsByClassName("e").length)
}),gd=ba(function(a){
a.id=H+0;
a.innerHTML="<a name='"+H+"'></a><div name='"+H+"'></div>";
V.insertBefore(a,V.firstChild);
var b=W.getElementsByName&&
W.getElementsByName(H).length===2+W.getElementsByName(H+0).length;
return mb=!W.getElementById(H),V.removeChild(a),b
});
try{
oa.call(V.childNodes,0)[0].nodeType
}catch(Qd){
oa=function(a){
for(var b,c=[];
b=this[a];
a++)c.push(b);
return c
}
}E.matches=function(a,b){
return E(a,null,null,b)
};
E.matchesSelector=function(a,b){
return 0<E(b,null,null,[a]).length
};
Ra=E.getText=function(a){
var b,c="",e=0;
if(b=a.nodeType)if(1===b||9===b||11===b){
if("string"==typeof a.textContent)return a.textContent;
for(a=a.firstChild;
a;
a=
a.nextSibling)c+=Ra(a)
}else{
if(3===b||4===b)return a.nodeValue
}else for(;
b=a[e];
e++)c+=Ra(b);
return c
};
Ka=E.isXML=function(a){
return(a=a&&(a.ownerDocument||a).documentElement)?"HTML"!==a.nodeName:!1
};
Sb=E.contains=V.contains?function(a,b){
var c=9===a.nodeType?a.documentElement:a,e=b&&b.parentNode;
return a===e||!(!e||!(1===e.nodeType&&c.contains&&c.contains(e)))
}:V.compareDocumentPosition?function(a,b){
return b&&!!(a.compareDocumentPosition(b)&16)
}:function(a,b){
for(;
b=b.parentNode;
)if(b===a)return!0;

return!1
};
E.attr=function(a,b){
var c,e=Ka(a);
return e||(b=b.toLowerCase()),(c=K.attrHandle[b])?c(a):e||fd?a.getAttribute(b):(c=a.getAttributeNode(b),c?"boolean"==typeof a[b]?a[b]?b:null:c.specified?c.value:null:null)
};
K=E.selectors={
cacheLength:50,createPseudo:X,match:Na,attrHandle:ed?{

}:{
href:function(a){
return a.getAttribute("href",2)
},type:function(a){
return a.getAttribute("type")
}
},find:{
ID:mb?function(a,b,c){
if("undefined"!==typeof b.getElementById&&!c)return(a=b.getElementById(a))&&a.parentNode?
[a]:[]
}:function(a,b,c){
if("undefined"!==typeof b.getElementById&&!c)return(b=b.getElementById(a))?b.id===a||"undefined"!==typeof b.getAttributeNode&&b.getAttributeNode("id").value===a?[b]:void 0:[]
},TAG:dd?function(a,b){
if("undefined"!==typeof b.getElementsByTagName)return b.getElementsByTagName(a)
}:function(a,b){
var c=b.getElementsByTagName(a);
if("*"===a){
for(var e,d=[],l=0;
e=c[l];
l++)1===e.nodeType&&d.push(e);
return d
}return c
},NAME:gd&&function(a,b){
if("undefined"!==typeof b.getElementsByName)return b.getElementsByName(name)
},
CLASS:Tb&&function(a,b,c){
if("undefined"!==typeof b.getElementsByClassName&&!c)return b.getElementsByClassName(a)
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
return a[1]=a[1].replace(ia,""),a[3]=(a[4]||a[5]||"").replace(ia,""),"~="===a[2]&&(a[3]=" "+a[3]+" "),a.slice(0,4)
},CHILD:function(a){
return a[1]=a[1].toLowerCase(),"nth"===a[1]?(a[2]||E.error(a[0]),a[3]=+(a[3]?a[4]+(a[5]||1):
2*("even"===a[2]||"odd"===a[2])),a[4]=+(a[6]+a[7]||"odd"===a[2])):a[2]&&E.error(a[0]),a
},PSEUDO:function(a){
var b,c;
if(Na.CHILD.test(a[0]))return null;
if(a[3])a[2]=a[3];
else if(b=a[4])ad.test(b)&&(c=Oa(b,!0))&&(c=b.indexOf(")",b.length-c)-b.length)&&(b=b.slice(0,c),a[0]=a[0].slice(0,c)),a[2]=b;
return a.slice(0,3)
}
},filter:{
ID:mb?function(a){
return a=a.replace(ia,""),function(b){
return b.getAttribute("id")===a
}
}:function(a){
return a=a.replace(ia,""),function(b){
return(b="undefined"!==typeof b.getAttributeNode&&
b.getAttributeNode("id"))&&b.value===a
}
},TAG:function(a){
return"*"===a?function(){
return!0
}:(a=a.replace(ia,"").toLowerCase(),function(b){
return b.nodeName&&b.nodeName.toLowerCase()===a
})
},CLASS:function(a){
var b=$b[H][a];
return b||(b=$b(a,RegExp("(^|[\\x20\\t\\r\\n\\f])"+a+"([\\x20\\t\\r\\n\\f]|$)"))),function(a){
return b.test(a.className||"undefined"!==typeof a.getAttribute&&a.getAttribute("class")||"")
}
},ATTR:function(a,b,c){
return function(e){
e=E.attr(e,a);
return null==e?"!="===b:b?(e+="","="===
b?e===c:"!="===b?e!==c:"^="===b?c&&0===e.indexOf(c):"*="===b?c&&-1<e.indexOf(c):"$="===b?c&&e.substr(e.length-c.length)===c:"~="===b?-1<(" "+e+" ").indexOf(c):"|="===b?e===c||e.substr(0,c.length+1)===c+"-":!1):!0
}
},CHILD:function(a,b,c,e){
return"nth"===a?function(a){
var b,n;
b=a.parentNode;
if(1===c&&0===e)return!0;
if(b){
n=0;
for(b=b.firstChild;
b&&!(1===b.nodeType&&(n++,a===b));
b=b.nextSibling);

}return n-=e,n===c||0===n%c&&0<=n/c
}:function(b){
var c=b;
switch(a){
case "only":case "first":for(;
c=c.previousSibling;
)if(1===
c.nodeType)return!1;
if("first"===a)return!0;
c=b;
case "last":for(;
c=c.nextSibling;
)if(1===c.nodeType)return!1;
return!0
}
}
},PSEUDO:function(a,b){
var c,e=K.pseudos[a]||K.setFilters[a.toLowerCase()]||E.error("unsupported pseudo: "+a);
return e[H]?e(b):1<e.length?(c=[a,a,"",b],K.setFilters.hasOwnProperty(a.toLowerCase())?X(function(a,c){
for(var n,d=e(a,b),q=d.length;
q--;
)n=Xb.call(a,d[q]),a[n]=!(c[n]=d[q])
}):function(a){
return e(a,0,c)
}):e
}
},pseudos:{
not:X(function(a){
var b=[],c=[],e=lb(a.replace(La,"$1"));

return e[H]?X(function(a,b,c,n){
n=e(a,null,n,[]);
for(var g=a.length;
g--;
)if(c=n[g])a[g]=!(b[g]=c)
}):function(a,n,d){
return b[0]=a,e(b,null,d,c),!c.pop()
}
}),has:X(function(a){
return function(b){
return 0<E(a,b).length
}
}),contains:X(function(a){
return function(b){
return-1<(b.textContent||b.innerText||Ra(b)).indexOf(a)
}
}),enabled:function(a){
return!1===a.disabled
},disabled:function(a){
return!0===a.disabled
},checked:function(a){
var b=a.nodeName.toLowerCase();
return"input"===b&&!!a.checked||"option"===
b&&!!a.selected
},selected:function(a){
return a.parentNode&&a.parentNode.selectedIndex,!0===a.selected
},parent:function(a){
return!K.pseudos.empty(a)
},empty:function(a){
var b;
for(a=a.firstChild;
a;
){
if("@"<a.nodeName||3===(b=a.nodeType)||4===b)return!1;
a=a.nextSibling
}return!0
},header:function(a){
return bd.test(a.nodeName)
},text:function(a){
var b,c;
return"input"===a.nodeName.toLowerCase()&&"text"===(b=a.type)&&(null==(c=a.getAttribute("type"))||c.toLowerCase()===b)
},radio:va("radio"),checkbox:va("checkbox"),
file:va("file"),password:va("password"),image:va("image"),submit:Ub("submit"),reset:Ub("reset"),button:function(a){
var b=a.nodeName.toLowerCase();
return"input"===b&&"button"===a.type||"button"===b
},input:function(a){
return cd.test(a.nodeName)
},focus:function(a){
var b=a.ownerDocument;
return a===b.activeElement&&(!b.hasFocus||b.hasFocus())&&(!!a.type||!!a.href)
},active:function(a){
return a===a.ownerDocument.activeElement
},first:ha(function(){
return[0]
}),last:ha(function(a,b){
return[b-1]
}),eq:ha(function(a,
b,c){
return[0>c?c+b:c]
}),even:ha(function(a,b){
for(var c=0;
c<b;
c+=2)a.push(c);
return a
}),odd:ha(function(a,b){
for(var c=1;
c<b;
c+=2)a.push(c);
return a
}),lt:ha(function(a,b,c){
for(b=0>c?c+b:c;
0<=--b;
)a.push(b);
return a
}),gt:ha(function(a,b,c){
for(c=0>c?c+b:c;
++c<b;
)a.push(c);
return a
})
}
};
nb=V.compareDocumentPosition?function(a,b){
return a===b?(xa=!0,0):(!a.compareDocumentPosition||!b.compareDocumentPosition?a.compareDocumentPosition:a.compareDocumentPosition(b)&4)?-1:1
}:function(a,b){
if(a===b)return xa=
!0,0;
if(a.sourceIndex&&b.sourceIndex)return a.sourceIndex-b.sourceIndex;
var c,e,d=[],l=[];
c=a.parentNode;
e=b.parentNode;
var f=c;
if(c===e)return Ma(a,b);
if(!c)return-1;
if(!e)return 1;
for(;
f;
)d.unshift(f),f=f.parentNode;
for(f=e;
f;
)l.unshift(f),f=f.parentNode;
c=d.length;
e=l.length;
for(f=0;
f<c&&f<e;
f++)if(d[f]!==l[f])return Ma(d[f],l[f]);
return f===c?Ma(a,l[f],-1):Ma(d[f],b,1)
};
[0,0].sort(nb);
Zb=!xa;
E.uniqueSort=function(a){
var b,c=1;
xa=Zb;
a.sort(nb);
if(xa)for(;
b=a[c];
c++)b===a[c-1]&&a.splice(c--,1);

return a
};
E.error=function(a){
throw Error("Syntax error, unrecognized expression: "+a);

};
lb=E.compile=function(a,b){
var c,e=[],d=[],l=ac[H][a];
if(!l){
b||(b=Oa(a));
for(c=b.length;
c--;
)l=jb(b[c]),l[H]?e.push(l):d.push(l);
var f=0<e.length,p=0<d.length,r=function(a,b,c,n,g){
var l,q,m=[],A=0,t="0",v=a&&[],s=null!=g,x=Qa,z=a||p&&K.find.TAG("*",g&&b.parentNode||b),y=wa+=null==x?1:Math.E;
for(s&&(Qa=b!==W&&b,fb=r.el);
null!=(g=z[t]);
t++){
if(p&&g){
for(l=0;
q=d[l];
l++)if(q(g,b,c)){
n.push(g);
break
}s&&(wa=y,fb=
++r.el)
}f&&((g=!q&&g)&&A--,a&&v.push(g))
}A+=t;
if(f&&t!==A){
for(l=0;
q=e[l];
l++)q(v,m,b,c);
if(a){
if(0<A)for(;
t--;
)!v[t]&&!m[t]&&(m[t]=$c.call(n));
m=Pa(m)
}na.apply(n,m);
s&&!a&&0<m.length&&1<A+e.length&&E.uniqueSort(n)
}return s&&(wa=y,Qa=x),v
};
c=(r.el=0,f?X(r):r);
l=ac(a,c)
}return l
};
if(W.querySelectorAll){
var cc,hd=eb,id=/'|\\/g,jd=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,Y=[":focus"],Sa=[":active",":focus"],Ta=V.matchesSelector||V.mozMatchesSelector||V.webkitMatchesSelector||V.oMatchesSelector||
V.msMatchesSelector;
ba(function(a){
a.innerHTML="<select><option selected=''></option></select>";
a.querySelectorAll("[selected]").length||Y.push("\\[[\\x20\\t\\r\\n\\f]*(?:checked|disabled|ismap|multiple|readonly|selected|value)");
a.querySelectorAll(":checked").length||Y.push(":checked")
});
ba(function(a){
a.innerHTML="<p test=''></p>";
a.querySelectorAll("[test^='']").length&&Y.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:\"\"|'')");
a.innerHTML="<input type='hidden'/>";
a.querySelectorAll(":enabled").length||Y.push(":enabled",
":disabled")
});
Y=RegExp(Y.join("|"));
eb=function(a,b,c,e,d){
if(!e&&!d&&(!Y||!Y.test(a))){
var l,f,p=!0,r=H;
f=b;
l=9===b.nodeType&&a;
if(1===b.nodeType&&"object"!==b.nodeName.toLowerCase()){
l=Oa(a);
(p=b.getAttribute("id"))?r=p.replace(id,"\\$&"):b.setAttribute("id",r);
r="[id='"+r+"'] ";
for(f=l.length;
f--;
)l[f]=r+l[f].join("");
f=kb.test(a)&&b.parentNode||b;
l=l.join(",")
}if(l)try{
return na.apply(c,oa.call(f.querySelectorAll(l),0)),c
}catch(m){

}finally{
p||b.removeAttribute("id")
}
}return hd(a,b,c,e,d)
};
Ta&&
(ba(function(a){
cc=Ta.call(a,"div");
try{
Ta.call(a,"[test!='']:sizzle"),Sa.push("!=",pb)
}catch(b){

}
}),Sa=RegExp(Sa.join("|")),E.matchesSelector=function(a,b){
b=b.replace(jd,"='$1']");
if(!Ka(a)&&!Sa.test(b)&&(!Y||!Y.test(b)))try{
var c=Ta.call(a,b);
if(c||cc||a.document&&11!==a.document.nodeType)return c
}catch(e){

}return 0<E(b,null,null,[a]).length
})
}K.pseudos.nth=K.pseudos.eq;
K.filters=Yb.prototype=K.pseudos;
K.setFilters=new Yb;
E.attr=e.attr;
e.find=E;
e.expr=E.selectors;
e.expr[":"]=e.expr.pseudos;
e.unique=
E.uniqueSort;
e.text=E.getText;
e.isXMLDoc=E.isXML;
e.contains=E.contains;
var kd=/Until$/,ld=/^(?:parents|prev(?:Until|All))/,uc=/^.[^:#\[\.,]*$/,dc=e.expr.match.needsContext,md={
children:!0,contents:!0,next:!0,prev:!0
};
e.fn.extend({
find:function(a){
var b,c,d,l,f,p,r=this;
if("string"!=typeof a)return e(a).filter(function(){
b=0;
for(c=r.length;
b<c;
b++)if(e.contains(r[b],this))return!0
});
p=this.pushStack("","find",a);
b=0;
for(c=this.length;
b<c;
b++)if(d=p.length,e.find(a,this[b],p),0<b)for(l=d;
l<p.length;
l++)for(f=
0;
f<d;
f++)if(p[f]===p[l]){
p.splice(l--,1);
break
}return p
},has:function(a){
var b,c=e(a,this),d=c.length;
return this.filter(function(){
for(b=0;
b<d;
b++)if(e.contains(this,c[b]))return!0
})
},not:function(a){
return this.pushStack(t(this,a,!1),"not",a)
},filter:function(a){
return this.pushStack(t(this,a,!0),"filter",a)
},is:function(a){
return!!a&&("string"==typeof a?dc.test(a)?0<=e(a,this.context).index(this[0]):0<e.filter(a,this).length:0<this.filter(a).length)
},closest:function(a,b){
for(var c,d=0,l=this.length,
f=[],p=dc.test(a)||"string"!=typeof a?e(a,b||this.context):0;
d<l;
d++)for(c=this[d];
c&&c.ownerDocument&&c!==b&&11!==c.nodeType;
){
if(p?-1<p.index(c):e.find.matchesSelector(c,a)){
f.push(c);
break
}c=c.parentNode
}return f=1<f.length?e.unique(f):f,this.pushStack(f,"closest",a)
},index:function(a){
return a?"string"==typeof a?e.inArray(this[0],e(a)):e.inArray(a.jquery?a[0]:a,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(a,b){
var c="string"==typeof a?e(a,b):e.makeArray(a&&a.nodeType?
[a]:a),d=e.merge(this.get(),c);
return this.pushStack(s(c[0])||s(d[0])?d:e.unique(d))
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
},parentsUntil:function(a,b,c){
return e.dir(a,"parentNode",c)
},next:function(a){
return y(a,"nextSibling")
},prev:function(a){
return y(a,"previousSibling")
},nextAll:function(a){
return e.dir(a,
"nextSibling")
},prevAll:function(a){
return e.dir(a,"previousSibling")
},nextUntil:function(a,b,c){
return e.dir(a,"nextSibling",c)
},prevUntil:function(a,b,c){
return e.dir(a,"previousSibling",c)
},siblings:function(a){
return e.sibling((a.parentNode||{

}).firstChild,a)
},children:function(a){
return e.sibling(a.firstChild)
},contents:function(a){
return e.nodeName(a,"iframe")?a.contentDocument||a.contentWindow.document:e.merge([],a.childNodes)
}
},function(a,b){
e.fn[a]=function(c,d){
var l=e.map(this,b,c);
return kd.test(a)||
(d=c),d&&"string"==typeof d&&(l=e.filter(d,l)),l=1<this.length&&!md[a]?e.unique(l):l,1<this.length&&ld.test(a)&&(l=l.reverse()),this.pushStack(l,a,Z.call(arguments).join(","))
}
});
e.extend({
filter:function(a,b,c){
return c&&(a=":not("+a+")"),1===b.length?e.find.matchesSelector(b[0],a)?[b[0]]:[]:e.find.matches(a,b)
},dir:function(a,c,d){
var l=[];
for(a=a[c];
a&&9!==a.nodeType&&(d===b||1!==a.nodeType||!e(a).is(d));
)1===a.nodeType&&l.push(a),a=a[c];
return l
},sibling:function(a,b){
for(var c=[];
a;
a=a.nextSibling)1===
a.nodeType&&a!==b&&c.push(a);
return c
}
});
var wb="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",nd=/ jQuery\d+="(?:null|\d+)"/g,qb=/^\s+/,ec=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,fc=/<([\w:]+)/,od=/<tbody/i,pd=/<|&#?\w+;
/,qd=/<(?:script|style|link)/i,rd=/<(?:script|object|embed|option|style)/i,rb=RegExp("<(?:"+wb+")[\\s/>]","i"),xb=/^(?:checkbox|radio)$/,
gc=/checked\s*(?:[^=]|=\s*.checked.)/i,sd=/\/(java|ecma)script/i,td=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,U={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},hc=v(C),sb=hc.appendChild(C.createElement("div"));
U.optgroup=
U.option;
U.tbody=U.tfoot=U.colgroup=U.caption=U.thead;
U.th=U.td;
e.support.htmlSerialize||(U._default=[1,"X<div>","</div>"]);
e.fn.extend({
text:function(a){
return e.access(this,function(a){
return a===b?e.text(this):this.empty().append((this[0]&&this[0].ownerDocument||C).createTextNode(a))
},null,a,arguments.length)
},wrapAll:function(a){
if(e.isFunction(a))return this.each(function(b){
e(this).wrapAll(a.call(this,b))
});
if(this[0]){
var b=e(a,this[0].ownerDocument).eq(0).clone(!0);
this[0].parentNode&&b.insertBefore(this[0]);

b.map(function(){
for(var a=this;
a.firstChild&&1===a.firstChild.nodeType;
)a=a.firstChild;
return a
}).append(this)
}return this
},wrapInner:function(a){
return e.isFunction(a)?this.each(function(b){
e(this).wrapInner(a.call(this,b))
}):this.each(function(){
var b=e(this),c=b.contents();
c.length?c.wrapAll(a):b.append(a)
})
},wrap:function(a){
var b=e.isFunction(a);
return this.each(function(c){
e(this).wrapAll(b?a.call(this,c):a)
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
if(!s(this[0]))return this.domManip(arguments,!1,function(a){
this.parentNode.insertBefore(a,this)
});
if(arguments.length){
var a=e.clean(arguments);
return this.pushStack(e.merge(a,
this),"before",this.selector)
}
},after:function(){
if(!s(this[0]))return this.domManip(arguments,!1,function(a){
this.parentNode.insertBefore(a,this.nextSibling)
});
if(arguments.length){
var a=e.clean(arguments);
return this.pushStack(e.merge(this,a),"after",this.selector)
}
},remove:function(a,b){
for(var c,d=0;
null!=(c=this[d]);
d++)if(!a||e.filter(a,[c]).length)!b&&1===c.nodeType&&(e.cleanData(c.getElementsByTagName("*")),e.cleanData([c])),c.parentNode&&c.parentNode.removeChild(c);
return this
},empty:function(){
for(var a,
b=0;
null!=(a=this[b]);
b++)for(1===a.nodeType&&e.cleanData(a.getElementsByTagName("*"));
a.firstChild;
)a.removeChild(a.firstChild);
return this
},clone:function(a,b){
return a=null==a?!1:a,b=null==b?a:b,this.map(function(){
return e.clone(this,a,b)
})
},html:function(a){
return e.access(this,function(a){
var c=this[0]||{

},n=0,d=this.length;
if(a===b)return 1===c.nodeType?c.innerHTML.replace(nd,""):b;
if("string"==typeof a&&!qd.test(a)&&(e.support.htmlSerialize||!rb.test(a))&&(e.support.leadingWhitespace||!qb.test(a))&&
!U[(fc.exec(a)||["",""])[1].toLowerCase()]){
a=a.replace(ec,"<$1></$2>");
try{
for(;
n<d;
n++)c=this[n]||{

},1===c.nodeType&&(e.cleanData(c.getElementsByTagName("*")),c.innerHTML=a);
c=0
}catch(l){

}
}c&&this.empty().append(a)
},null,a,arguments.length)
},replaceWith:function(a){
return s(this[0])?this.length?this.pushStack(e(e.isFunction(a)?a():a),"replaceWith",a):this:e.isFunction(a)?this.each(function(b){
var c=e(this),d=c.html();
c.replaceWith(a.call(this,b,d))
}):("string"!=typeof a&&(a=e(a).detach()),this.each(function(){
var b=
this.nextSibling,c=this.parentNode;
e(this).remove();
b?e(b).before(a):e(c).append(a)
}))
},detach:function(a){
return this.remove(a,!0)
},domManip:function(a,c,d){
a=[].concat.apply([],a);
var l,f,p,u=0,r=a[0],m=[],t=this.length;
if(!e.support.checkClone&&1<t&&"string"==typeof r&&gc.test(r))return this.each(function(){
e(this).domManip(a,c,d)
});
if(e.isFunction(r))return this.each(function(l){
var f=e(this);
a[0]=r.call(this,l,c?f.html():b);
f.domManip(a,c,d)
});
if(this[0]){
l=e.buildFragment(a,this,m);
p=l.fragment;

f=p.firstChild;
1===p.childNodes.length&&(p=f);
if(f){
c=c&&e.nodeName(f,"tr");
for(l=l.cacheable||t-1;
u<t;
u++)d.call(c&&e.nodeName(this[u],"table")?this[u].getElementsByTagName("tbody")[0]||this[u].appendChild(this[u].ownerDocument.createElement("tbody")):this[u],u===l?p:e.clone(p,!0,!0))
}p=f=null;
m.length&&e.each(m,function(a,b){
b.src?e.ajax?e.ajax({
url:b.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):e.error("no ajax"):e.globalEval((b.text||b.textContent||b.innerHTML||"").replace(td,
""));
b.parentNode&&b.parentNode.removeChild(b)
})
}return this
}
});
e.buildFragment=function(a,c,d){
var l,f,p,u=a[0];
return c=c||C,c=!c.nodeType&&c[0]||c,c=c.ownerDocument||c,1===a.length&&"string"==typeof u&&512>u.length&&c===C&&"<"===u.charAt(0)&&!rd.test(u)&&(e.support.checkClone||!gc.test(u))&&(e.support.html5Clone||!rb.test(u))&&(f=!0,l=e.fragments[u],p=l!==b),l||(l=c.createDocumentFragment(),e.clean(a,c,l,d),f&&(e.fragments[u]=p&&l)),{
fragment:l,cacheable:f
}
};
e.fragments={

};
e.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(a,b){
e.fn[a]=function(c){
var d,l=0,f=[];
c=e(c);
var p=c.length;
d=1===this.length&&this[0].parentNode;
if((null==d||d&&11===d.nodeType&&1===d.childNodes.length)&&1===p)return c[b](this[0]),this;
for(;
l<p;
l++)d=(0<l?this.clone(!0):this).get(),e(c[l])[b](d),f=f.concat(d);
return this.pushStack(f,a,c.selector)
}
});
e.extend({
clone:function(a,b,c){
var d,f,r,u;
e.support.html5Clone||e.isXMLDoc(a)||!rb.test("<"+a.nodeName+
">")?u=a.cloneNode(!0):(sb.innerHTML=a.outerHTML,sb.removeChild(u=sb.firstChild));
if((!e.support.noCloneEvent||!e.support.noCloneChecked)&&(1===a.nodeType||11===a.nodeType)&&!e.isXMLDoc(a)){
l(a,u);
d=p(a);
f=p(u);
for(r=0;
d[r];
++r)f[r]&&l(d[r],f[r])
}if(b&&(z(a,u),c)){
d=p(a);
f=p(u);
for(r=0;
d[r];
++r)z(d[r],f[r])
}return u
},clean:function(a,b,c,d){
var l,f,p,m,t,s,x,z=b===C&&hc,y=[];
if(!b||"undefined"==typeof b.createDocumentFragment)b=C;
for(l=0;
null!=(p=a[l]);
l++)if("number"==typeof p&&(p+=""),p){
if("string"==
typeof p)if(pd.test(p)){
z=z||v(b);
s=b.createElement("div");
z.appendChild(s);
p=p.replace(ec,"<$1></$2>");
f=(fc.exec(p)||["",""])[1].toLowerCase();
m=U[f]||U._default;
t=m[0];
for(s.innerHTML=m[1]+p+m[2];
t--;
)s=s.lastChild;
if(!e.support.tbody){
t=od.test(p);
m="table"===f&&!t?s.firstChild&&s.firstChild.childNodes:"<table>"===m[1]&&!t?s.childNodes:[];
for(f=m.length-1;
0<=f;
--f)e.nodeName(m[f],"tbody")&&!m[f].childNodes.length&&m[f].parentNode.removeChild(m[f])
}!e.support.leadingWhitespace&&qb.test(p)&&s.insertBefore(b.createTextNode(qb.exec(p)[0]),
s.firstChild);
p=s.childNodes;
s.parentNode.removeChild(s)
}else p=b.createTextNode(p);
p.nodeType?y.push(p):e.merge(y,p)
}s&&(p=s=z=null);
if(!e.support.appendChecked)for(l=0;
null!=(p=y[l]);
l++)e.nodeName(p,"input")?r(p):"undefined"!=typeof p.getElementsByTagName&&e.grep(p.getElementsByTagName("input"),r);
if(c){
a=function(a){
if(!a.type||sd.test(a.type))return d?d.push(a.parentNode?a.parentNode.removeChild(a):a):c.appendChild(a)
};
for(l=0;
null!=(p=y[l]);
l++)if(!e.nodeName(p,"script")||!a(p))c.appendChild(p),
"undefined"!=typeof p.getElementsByTagName&&(x=e.grep(e.merge([],p.getElementsByTagName("script")),a),y.splice.apply(y,[l+1,0].concat(x)),l+=x.length)
}return y
},cleanData:function(a,b){
for(var c,d,l,f,p=0,r=e.expando,m=e.cache,t=e.support.deleteExpando,v=e.event.special;
null!=(l=a[p]);
p++)if(b||e.acceptData(l))if(c=(d=l[r])&&m[d]){
if(c.events)for(f in c.events)v[f]?e.event.remove(l,f):e.removeEvent(l,f,c.handle);
m[d]&&(delete m[d],t?delete l[r]:l.removeAttribute?l.removeAttribute(r):l[r]=null,e.deletedIds.push(d))
}
}
});

var Ua,ca;
e.uaMatch=function(a){
a=a.toLowerCase();
a=/(chrome)[ \/]([\w.]+)/.exec(a)||/(webkit)[ \/]([\w.]+)/.exec(a)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(a)||/(msie) ([\w.]+)/.exec(a)||0>a.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(a)||[];
return{
browser:a[1]||"",version:a[2]||"0"
}
};
Ua=e.uaMatch(zc.userAgent);
ca={

};
Ua.browser&&(ca[Ua.browser]=!0,ca.version=Ua.version);
ca.chrome?ca.webkit=!0:ca.webkit&&(ca.safari=!0);
e.browser=ca;
e.sub=function(){
function a(b,c){
return new a.fn.init(b,
c)
}e.extend(!0,a,this);
a.superclass=this;
a.fn=a.prototype=this();
a.fn.constructor=a;
a.sub=this.sub;
a.fn.init=function(c,d){
return d&&d instanceof e&&!(d instanceof a)&&(d=a(d)),e.fn.init.call(this,c,d,b)
};
a.fn.init.prototype=a.fn;
var b=a(C);
return a
};
var P,ka,la,tb=/alpha\([^)]*\)/i,ud=/opacity=([^)]*)/,vd=/^(top|right|bottom|left)$/,wd=/^(none|table(?!-c[ea]).+)/,ic=/^margin/,vc=RegExp("^("+Ea+")(.*)$","i"),ya=RegExp("^("+Ea+")(?!px)[a-z%]+$","i"),xd=RegExp("^([-+])=("+Ea+")","i"),Ya={

},yd={
position:"absolute",
visibility:"hidden",display:"block"
},jc={
letterSpacing:0,fontWeight:400
},da=["Top","Right","Bottom","Left"],yb=["Webkit","O","Moz","ms"],zd=e.fn.toggle;
e.fn.extend({
css:function(a,c){
return e.access(this,function(a,c,g){
return g!==b?e.style(a,c,g):e.css(a,c)
},a,c,1<arguments.length)
},show:function(){
return F(this,!0)
},hide:function(){
return F(this)
},toggle:function(a,b){
var c="boolean"==typeof a;
return e.isFunction(a)&&e.isFunction(b)?zd.apply(this,arguments):this.each(function(){
(c?a:M(this))?e(this).show():
e(this).hide()
})
}
});
e.extend({
cssHooks:{
opacity:{
get:function(a,b){
if(b){
var c=P(a,"opacity");
return""===c?"1":c
}
}
}
},cssNumber:{
fillOpacity:!0,fontWeight:!0,lineHeight:!0,opacity:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0
},cssProps:{
"float":e.support.cssFloat?"cssFloat":"styleFloat"
},style:function(a,c,d,l){
if(a&&!(3===a.nodeType||8===a.nodeType||!a.style)){
var f,p,r,m=e.camelCase(c),t=a.style;
c=e.cssProps[m]||(e.cssProps[m]=x(t,m));
r=e.cssHooks[c]||e.cssHooks[m];
if(d===b)return r&&"get"in r&&(f=r.get(a,
!1,l))!==b?f:t[c];
p=typeof d;
"string"===p&&(f=xd.exec(d))&&(d=(f[1]+1)*f[2]+parseFloat(e.css(a,c)),p="number");
if(!(null==d||"number"===p&&isNaN(d)))if("number"===p&&!e.cssNumber[m]&&(d+="px"),!r||!("set"in r)||(d=r.set(a,d,l))!==b)try{
t[c]=d
}catch(v){

}
}
},css:function(a,c,d,l){
var f,p,r,m=e.camelCase(c);
return c=e.cssProps[m]||(e.cssProps[m]=x(a.style,m)),r=e.cssHooks[c]||e.cssHooks[m],r&&"get"in r&&(f=r.get(a,!0,l)),f===b&&(f=P(a,c)),"normal"===f&&c in jc&&(f=jc[c]),d||l!==b?(p=parseFloat(f),d||
e.isNumeric(p)?p||0:f):f
},swap:function(a,b,c){
var e,d={

};
for(e in b)d[e]=a.style[e],a.style[e]=b[e];
c=c.call(a);
for(e in b)a.style[e]=d[e];
return c
}
});
a.getComputedStyle?P=function(b,c){
var d,l,f,p,r=a.getComputedStyle(b,null),m=b.style;
return r&&(d=r[c],""===d&&!e.contains(b.ownerDocument,b)&&(d=e.style(b,c)),ya.test(d)&&ic.test(c)&&(l=m.width,f=m.minWidth,p=m.maxWidth,m.minWidth=m.maxWidth=m.width=d,d=r.width,m.width=l,m.minWidth=f,m.maxWidth=p)),d
}:C.documentElement.currentStyle&&(P=function(a,
b){
var c,e,d=a.currentStyle&&a.currentStyle[b],l=a.style;
return null==d&&l&&l[b]&&(d=l[b]),ya.test(d)&&!vd.test(b)&&(c=l.left,e=a.runtimeStyle&&a.runtimeStyle.left,e&&(a.runtimeStyle.left=a.currentStyle.left),l.left="fontSize"===b?"1em":d,d=l.pixelLeft+"px",l.left=c,e&&(a.runtimeStyle.left=e)),""===d?"auto":d
});
e.each(["height","width"],function(a,b){
e.cssHooks[b]={
get:function(a,c,d){
if(c)return 0===a.offsetWidth&&wd.test(P(a,"display"))?e.swap(a,yd,function(){
return G(a,b,d)
}):G(a,b,d)
},set:function(a,
c,d){
return D(a,c,d?Xa(a,b,d,e.support.boxSizing&&"border-box"===e.css(a,"boxSizing")):0)
}
}
});
e.support.opacity||(e.cssHooks.opacity={
get:function(a,b){
return ud.test((b&&a.currentStyle?a.currentStyle.filter:a.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":b?"1":""
},set:function(a,b){
var c=a.style,d=a.currentStyle,l=e.isNumeric(b)?"alpha(opacity="+100*b+")":"",f=d&&d.filter||c.filter||"";
c.zoom=1;
if(!(1<=b&&""===e.trim(f.replace(tb,""))&&c.removeAttribute&&(c.removeAttribute("filter"),d&&!d.filter)))c.filter=
tb.test(f)?f.replace(tb,l):f+" "+l
}
});
e(function(){
e.support.reliableMarginRight||(e.cssHooks.marginRight={
get:function(a,b){
return e.swap(a,{
display:"inline-block"
},function(){
if(b)return P(a,"marginRight")
})
}
});
!e.support.pixelPosition&&e.fn.position&&e.each(["top","left"],function(a,b){
e.cssHooks[b]={
get:function(a,c){
if(c){
var d=P(a,b);
return ya.test(d)?e(a).position()[b]+"px":d
}
}
}
})
});
e.expr&&e.expr.filters&&(e.expr.filters.hidden=function(a){
return 0===a.offsetWidth&&0===a.offsetHeight||!e.support.reliableHiddenOffsets&&
"none"===(a.style&&a.style.display||P(a,"display"))
},e.expr.filters.visible=function(a){
return!e.expr.filters.hidden(a)
});
e.each({
margin:"",padding:"",border:"Width"
},function(a,b){
e.cssHooks[a+b]={
expand:function(c){
var e="string"==typeof c?c.split(" "):[c],d={

};
for(c=0;
4>c;
c++)d[a+da[c]+b]=e[c]||e[c-2]||e[0];
return d
}
};
ic.test(a)||(e.cssHooks[a+b].set=D)
});
var Ad=/%20/g,wc=/\[\]$/,kc=/\r?\n/g,Bd=/^(?:color|date|datetime|datetime-local|email|hidden|month|number|password|range|search|tel|text|time|url|week)$/i,
Cd=/^(?:select|textarea)/i;
e.fn.extend({
serialize:function(){
return e.param(this.serializeArray())
},serializeArray:function(){
return this.map(function(){
return this.elements?e.makeArray(this.elements):this
}).filter(function(){
return this.name&&!this.disabled&&(this.checked||Cd.test(this.nodeName)||Bd.test(this.type))
}).map(function(a,b){
var c=e(this).val();
return null==c?null:e.isArray(c)?e.map(c,function(a){
return{
name:b.name,value:a.replace(kc,"\r\n")
}
}):{
name:b.name,value:c.replace(kc,"\r\n")
}
}).get()
}
});

e.param=function(a,c){
var d,l=[],f=function(a,b){
b=e.isFunction(b)?b():null==b?"":b;
l[l.length]=encodeURIComponent(a)+"="+encodeURIComponent(b)
};
c===b&&(c=e.ajaxSettings&&e.ajaxSettings.traditional);
if(e.isArray(a)||a.jquery&&!e.isPlainObject(a))e.each(a,function(){
f(this.name,this.value)
});
else for(d in a)L(d,a[d],c,f);
return l.join("&").replace(Ad,"+")
};
var pa,ja,Dd=/#.*$/,Ed=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Fd=/^(?:GET|HEAD)$/,Gd=/^\/\//,lc=/\?/,Hd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Id=/([?&])_=[^&]*/,mc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,nc=e.fn.load,Za={

},oc={

},pc=["*/"]+["*"];
try{
ja=yc.href
}catch(Rd){
ja=C.createElement("a"),ja.href="",ja=ja.href
}pa=mc.exec(ja.toLowerCase())||[];
e.fn.load=function(a,c,d){
if("string"!=typeof a&&nc)return nc.apply(this,arguments);
if(!this.length)return this;
var l,f,p,r=this,m=a.indexOf(" ");
return 0<=m&&(l=a.slice(m,a.length),a=a.slice(0,m)),e.isFunction(c)?(d=c,c=b):c&&"object"==typeof c&&(f="POST"),e.ajax({
url:a,type:f,dataType:"html",
data:c,complete:function(a,b){
d&&r.each(d,p||[a.responseText,b,a])
}
}).done(function(a){
p=arguments;
r.html(l?e("<div>").append(a.replace(Hd,"")).find(l):a)
}),this
};
e.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(a,b){
e.fn[b]=function(a){
return this.on(b,a)
}
});
e.each(["get","post"],function(a,c){
e[c]=function(a,d,l,n){
return e.isFunction(d)&&(n=n||l,l=d,d=b),e.ajax({
type:c,url:a,data:d,success:l,dataType:n
})
}
});
e.extend({
getScript:function(a,c){
return e.get(a,
b,c,"script")
},getJSON:function(a,b,c){
return e.get(a,b,c,"json")
},ajaxSetup:function(a,b){
return b?sa(a,e.ajaxSettings):(b=a,a=e.ajaxSettings),sa(a,b),a
},ajaxSettings:{
url:ja,isLocal:/^(?:about|app|app\-storage|.+\-extension|file|res|widget):$/.test(pa[1]),global:!0,type:"GET",contentType:"application/x-www-form-urlencoded;
 charset=UTF-8",processData:!0,async:!0,accepts:{
xml:"application/xml, text/xml",html:"text/html",text:"text/plain",json:"application/json, text/javascript","*":pc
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
},ajaxPrefilter:za(Za),ajaxTransport:za(oc),ajax:function(a,c){
function d(a,c,g,n){
var p,q,t,s,A,F=c;
if(2!==G){
G=2;
m&&clearTimeout(m);
r=b;
f=n||"";
I.readyState=0<a?4:0;
if(g){
s=x;
n=I;
var T,Q,E,J,K=s.contents,L=s.dataTypes,O=s.responseFields;
for(Q in O)Q in g&&(n[O[Q]]=g[Q]);
for(;
"*"===L[0];
)L.shift(),
T===b&&(T=s.mimeType||n.getResponseHeader("content-type"));
if(T)for(Q in K)if(K[Q]&&K[Q].test(T)){
L.unshift(Q);
break
}if(L[0]in g)E=L[0];
else{
for(Q in g){
if(!L[0]||s.converters[Q+" "+L[0]]){
E=Q;
break
}J||(J=Q)
}E=E||J
}s=g=E?(E!==L[0]&&L.unshift(E),g[E]):void 0
}if(200<=a&&300>a||304===a)if(x.ifModified&&(A=I.getResponseHeader("Last-Modified"),A&&(e.lastModified[l]=A),A=I.getResponseHeader("Etag"),A&&(e.etag[l]=A)),304===a)F="notmodified",p=!0;
else{
var H;
a:{
p=x;
q=s;
var N,F=p.dataTypes.slice();
g=F[0];
T=
{

};
Q=0;
p.dataFilter&&(q=p.dataFilter(q,p.dataType));
if(F[1])for(H in p.converters)T[H.toLowerCase()]=p.converters[H];
for(;
t=F[++Q];
)if("*"!==t){
if("*"!==g&&g!==t){
H=T[g+" "+t]||T["* "+t];
if(!H)for(N in T)if(A=N.split(" "),A[1]===t&&(H=T[g+" "+A[0]]||T["* "+A[0]])){
!0===H?H=T[N]:!0!==T[N]&&(t=A[0],F.splice(Q--,0,t));
break
}if(!0!==H)if(H&&p["throws"])q=H(q);
else try{
q=H(q)
}catch(P){
H={
state:"parsererror",error:H?P:"No conversion from "+g+" to "+t
};
break a
}
}g=t
}H={
state:"success",data:q
}
}p=H;
F=p.state;

q=p.data;
t=p.error;
p=!t
}else if(t=F,!F||a)F="error",0>a&&(a=0);
I.status=a;
I.statusText=(c||F)+"";
p?M.resolveWith(z,[q,F,I]):M.rejectWith(z,[I,F,t]);
I.statusCode(C);
C=b;
v&&y.trigger("ajax"+(p?"Success":"Error"),[I,x,p?q:t]);
D.fireWith(z,[I,F]);
v&&(y.trigger("ajaxComplete",[I,x]),--e.active||e.event.trigger("ajaxStop"))
}
}"object"==typeof a&&(c=a,a=b);
c=c||{

};
var l,f,p,r,m,t,v,s,x=e.ajaxSetup({

},c),z=x.context||x,y=z!==x&&(z.nodeType||z instanceof e)?e(z):e.event,M=e.Deferred(),D=e.Callbacks("once memory"),
C=x.statusCode||{

},F={

},E={

},G=0,J="canceled",I={
readyState:0,setRequestHeader:function(a,b){
if(!G){
var c=a.toLowerCase();
a=E[c]=E[c]||a;
F[a]=b
}return this
},getAllResponseHeaders:function(){
return 2===G?f:null
},getResponseHeader:function(a){
var c;
if(2===G){
if(!p)for(p={

};
c=Ed.exec(f);
)p[c[1].toLowerCase()]=c[2];
c=p[a.toLowerCase()]
}return c===b?null:c
},overrideMimeType:function(a){
return G||(x.mimeType=a),this
},abort:function(a){
return a=a||J,r&&r.abort(a),d(0,a),this
}
};
M.promise(I);
I.success=I.done;

I.error=I.fail;
I.complete=D.add;
I.statusCode=function(a){
if(a){
var b;
if(2>G)for(b in a)C[b]=[C[b],a[b]];
else b=a[I.status],I.always(b)
}return this
};
x.url=((a||x.url)+"").replace(Dd,"").replace(Gd,pa[1]+"//");
x.dataTypes=e.trim(x.dataType||"*").toLowerCase().split(ea);
null==x.crossDomain&&(t=mc.exec(x.url.toLowerCase())||!1,x.crossDomain=t&&t.join(":")+(t[3]?"":"http:"===t[1]?80:443)!==pa.join(":")+(pa[3]?"":"http:"===pa[1]?80:443));
x.data&&x.processData&&"string"!=typeof x.data&&(x.data=e.param(x.data,
x.traditional));
ma(Za,x,c,I);
if(2===G)return I;
v=x.global;
x.type=x.type.toUpperCase();
x.hasContent=!Fd.test(x.type);
v&&0===e.active++&&e.event.trigger("ajaxStart");
if(!x.hasContent&&(x.data&&(x.url+=(lc.test(x.url)?"&":"?")+x.data,delete x.data),l=x.url,!1===x.cache)){
t=e.now();
var K=x.url.replace(Id,"$1_="+t);
x.url=K+(K===x.url?(lc.test(x.url)?"&":"?")+"_="+t:"")
}(x.data&&x.hasContent&&!1!==x.contentType||c.contentType)&&I.setRequestHeader("Content-Type",x.contentType);
x.ifModified&&(l=l||x.url,
e.lastModified[l]&&I.setRequestHeader("If-Modified-Since",e.lastModified[l]),e.etag[l]&&I.setRequestHeader("If-None-Match",e.etag[l]));
I.setRequestHeader("Accept",x.dataTypes[0]&&x.accepts[x.dataTypes[0]]?x.accepts[x.dataTypes[0]]+("*"!==x.dataTypes[0]?", "+pc+";
 q=0.01":""):x.accepts["*"]);
for(s in x.headers)I.setRequestHeader(s,x.headers[s]);
if(!x.beforeSend||!1!==x.beforeSend.call(z,I,x)&&2!==G){
J="abort";
for(s in{
success:1,error:1,complete:1
})I[s](x[s]);
if(r=ma(oc,x,c,I)){
I.readyState=1;
v&&y.trigger("ajaxSend",
[I,x]);
x.async&&0<x.timeout&&(m=setTimeout(function(){
I.abort("timeout")
},x.timeout));
try{
G=1,r.send(F,d)
}catch(L){
if(2>G)d(-1,L);
else throw L;

}
}else d(-1,"No Transport");
return I
}return I.abort()
},active:0,lastModified:{

},etag:{

}
});
var qc=[],Jd=/\?/,Va=/(=)\?(?=&|$)|\?\?/,Kd=e.now();
e.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var a=qc.pop()||e.expando+"_"+Kd++;
return this[a]=!0,a
}
});
e.ajaxPrefilter("json jsonp",function(c,d,l){
var f,p,r,m=c.data,t=c.url,x=!1!==c.jsonp,v=x&&Va.test(t),
s=x&&!v&&"string"==typeof m&&!(c.contentType||"").indexOf("application/x-www-form-urlencoded")&&Va.test(m);
if("jsonp"===c.dataTypes[0]||v||s)return f=c.jsonpCallback=e.isFunction(c.jsonpCallback)?c.jsonpCallback():c.jsonpCallback,p=a[f],v?c.url=t.replace(Va,"$1"+f):s?c.data=m.replace(Va,"$1"+f):x&&(c.url+=(Jd.test(t)?"&":"?")+c.jsonp+"="+f),c.converters["script json"]=function(){
return r||e.error(f+" was not called"),r[0]
},c.dataTypes[0]="json",a[f]=function(){
r=arguments
},l.always(function(){
a[f]=
p;
c[f]&&(c.jsonpCallback=d.jsonpCallback,qc.push(f));
r&&e.isFunction(p)&&p(r[0]);
r=p=b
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
a.cache===b&&(a.cache=!1);
a.crossDomain&&(a.type="GET",a.global=!1)
});
e.ajaxTransport("script",function(a){
if(a.crossDomain){
var c,e=
C.head||C.getElementsByTagName("head")[0]||C.documentElement;
return{
send:function(d,l){
c=C.createElement("script");
c.async="async";
a.scriptCharset&&(c.charset=a.scriptCharset);
c.src=a.url;
c.onload=c.onreadystatechange=function(a,d){
if(d||!c.readyState||/loaded|complete/.test(c.readyState))c.onload=c.onreadystatechange=null,e&&c.parentNode&&e.removeChild(c),c=b,d||l(200,"success")
};
e.insertBefore(c,e.firstChild)
},abort:function(){
c&&c.onload(0,1)
}
}
}
});
var qa,ub=a.ActiveXObject?function(){
for(var a in qa)qa[a](0,
1)
}:!1,Ld=0;
e.ajaxSettings.xhr=a.ActiveXObject?function(){
var b;
if(!(b=!this.isLocal&&zb()))a:{
try{
b=new a.ActiveXObject("Microsoft.XMLHTTP");
break a
}catch(c){

}b=void 0
}return b
}:zb;
var vb=e.ajaxSettings.xhr();
e.extend(e.support,{
ajax:!!vb,cors:!!vb&&"withCredentials"in vb
});
e.support.ajax&&e.ajaxTransport(function(c){
if(!c.crossDomain||e.support.cors){
var d;
return{
send:function(l,f){
var p,r,m=c.xhr();
c.username?m.open(c.type,c.url,c.async,c.username,c.password):m.open(c.type,c.url,c.async);
if(c.xhrFields)for(r in c.xhrFields)m[r]=
c.xhrFields[r];
c.mimeType&&m.overrideMimeType&&m.overrideMimeType(c.mimeType);
!c.crossDomain&&!l["X-Requested-With"]&&(l["X-Requested-With"]="XMLHttpRequest");
try{
for(r in l)m.setRequestHeader(r,l[r])
}catch(t){

}m.send(c.hasContent&&c.data||null);
d=function(a,l){
var r,q,t,x,v;
try{
if(d&&(l||4===m.readyState))if(d=b,p&&(m.onreadystatechange=e.noop,ub&&delete qa[p]),l)4!==m.readyState&&m.abort();
else{
r=m.status;
t=m.getAllResponseHeaders();
x={

};
(v=m.responseXML)&&v.documentElement&&(x.xml=v);
try{
x.text=
m.responseText
}catch(s){

}try{
q=m.statusText
}catch(z){
q=""
}!r&&c.isLocal&&!c.crossDomain?r=x.text?200:404:1223===r&&(r=204)
}
}catch(A){
l||f(-1,A)
}x&&f(r,q,x,t)
};
c.async?4===m.readyState?setTimeout(d,0):(p=++Ld,ub&&(qa||(qa={

},e(a).unload(ub)),qa[p]=d),m.onreadystatechange=d):d()
},abort:function(){
d&&d(0,1)
}
}
}
});
var Aa,Wa,Md=/^(?:toggle|show|hide)$/,Nd=RegExp("^(?:([-+])=|)("+Ea+")([a-z%]*)$","i"),Od=/queueHooks$/,Ba=[function(a,b,c){
var d,l,f,p,r,m,t=this,x=a.style,v={

},s=[],z=a.nodeType&&M(a);
c.queue||
(r=e._queueHooks(a,"fx"),null==r.unqueued&&(r.unqueued=0,m=r.empty.fire,r.empty.fire=function(){
r.unqueued||m()
}),r.unqueued++,t.always(function(){
t.always(function(){
r.unqueued--;
e.queue(a,"fx").length||r.empty.fire()
})
}));
1===a.nodeType&&("height"in b||"width"in b)&&(c.overflow=[x.overflow,x.overflowX,x.overflowY],"inline"===e.css(a,"display")&&"none"===e.css(a,"float")&&(!e.support.inlineBlockNeedsLayout||"inline"===O(a.nodeName)?x.display="inline-block":x.zoom=1));
c.overflow&&(x.overflow="hidden",
e.support.shrinkWrapBlocks||t.done(function(){
x.overflow=c.overflow[0];
x.overflowX=c.overflow[1];
x.overflowY=c.overflow[2]
}));
for(d in b)l=b[d],Md.exec(l)&&(delete b[d],l!==(z?"hide":"show")&&s.push(d));
if(l=s.length){
f=e._data(a,"fxshow")||e._data(a,"fxshow",{

});
z?e(a).show():t.done(function(){
e(a).hide()
});
t.done(function(){
var b;
e.removeData(a,"fxshow",!0);
for(b in v)e.style(a,b,v[b])
});
for(d=0;
d<l;
d++)b=s[d],p=t.createTween(b,z?f[b]:0),v[b]=f[b]||e.style(a,b),b in f||(f[b]=p.start,z&&(p.end=p.start,
p.start="width"===b||"height"===b?1:0))
}
}],ta={
"*":[function(a,b){
var c,d,l=this.createTween(a,b),f=Nd.exec(b),p=l.cur(),r=+p||0,m=1,t=20;
if(f){
c=+f[2];
d=f[3]||(e.cssNumber[a]?"":"px");
if("px"!==d&&r){
r=e.css(l.elem,a,!0)||c||1;
do m=m||".5",r/=m,e.style(l.elem,a,r+d);
while(m!==(m=l.cur()/p)&&1!==m&&--t)
}l.unit=d;
l.start=r;
l.end=f[1]?r+(f[1]+1)*c:c
}return l
}]
};
e.Animation=e.extend(Bb,{
tweener:function(a,b){
e.isFunction(a)?(b=a,a=["*"]):a=a.split(" ");
for(var c,d=0,l=a.length;
d<l;
d++)c=a[d],ta[c]=ta[c]||
[],ta[c].unshift(b)
},prefilter:function(a,b){
b?Ba.unshift(a):Ba.push(a)
}
});
e.Tween=R;
R.prototype={
constructor:R,init:function(a,b,c,d,l,f){
this.elem=a;
this.prop=c;
this.easing=l||"swing";
this.options=b;
this.start=this.now=this.cur();
this.end=d;
this.unit=f||(e.cssNumber[c]?"":"px")
},cur:function(){
var a=R.propHooks[this.prop];
return a&&a.get?a.get(this):R.propHooks._default.get(this)
},run:function(a){
var b,c=R.propHooks[this.prop];
return this.options.duration?this.pos=b=e.easing[this.easing](a,this.options.duration*
a,0,1,this.options.duration):this.pos=b=a,this.now=(this.end-this.start)*b+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),c&&c.set?c.set(this):R.propHooks._default.set(this),this
}
};
R.prototype.init.prototype=R.prototype;
R.propHooks={
_default:{
get:function(a){
var b;
return null==a.elem[a.prop]||a.elem.style&&null!=a.elem.style[a.prop]?(b=e.css(a.elem,a.prop,!1,""),!b||"auto"===b?0:b):a.elem[a.prop]
},set:function(a){
e.fx.step[a.prop]?e.fx.step[a.prop](a):a.elem.style&&
(null!=a.elem.style[e.cssProps[a.prop]]||e.cssHooks[a.prop])?e.style(a.elem,a.prop,a.now+a.unit):a.elem[a.prop]=a.now
}
}
};
R.propHooks.scrollTop=R.propHooks.scrollLeft={
set:function(a){
a.elem.nodeType&&a.elem.parentNode&&(a.elem[a.prop]=a.now)
}
};
e.each(["toggle","show","hide"],function(a,b){
var c=e.fn[b];
e.fn[b]=function(d,l,f){
return null==d||"boolean"==typeof d||!a&&e.isFunction(d)&&e.isFunction(l)?c.apply(this,arguments):this.animate(Ca(b,!0),d,l,f)
}
});
e.fn.extend({
fadeTo:function(a,b,c,e){
return this.filter(M).css("opacity",
0).show().end().animate({
opacity:b
},a,c,e)
},animate:function(a,b,c,d){
var l=e.isEmptyObject(a),f=e.speed(b,c,d);
b=function(){
var b=Bb(this,e.extend({

},a),f);
l&&b.stop(!0)
};
return l||!1===f.queue?this.each(b):this.queue(f.queue,b)
},stop:function(a,c,d){
var l=function(a){
var b=a.stop;
delete a.stop;
b(d)
};
return"string"!=typeof a&&(d=c,c=a,a=b),c&&!1!==a&&this.queue(a||"fx",[]),this.each(function(){
var b=!0,c=null!=a&&a+"queueHooks",f=e.timers,g=e._data(this);
if(c)g[c]&&g[c].stop&&l(g[c]);
else for(c in g)g[c]&&
g[c].stop&&Od.test(c)&&l(g[c]);
for(c=f.length;
c--;
)f[c].elem===this&&(null==a||f[c].queue===a)&&(f[c].anim.stop(d),b=!1,f.splice(c,1));
(b||!d)&&e.dequeue(this,a)
})
}
});
e.each({
slideDown:Ca("show"),slideUp:Ca("hide"),slideToggle:Ca("toggle"),fadeIn:{
opacity:"show"
},fadeOut:{
opacity:"hide"
},fadeToggle:{
opacity:"toggle"
}
},function(a,b){
e.fn[a]=function(a,c,e){
return this.animate(b,a,c,e)
}
});
e.speed=function(a,b,c){
var d=a&&"object"==typeof a?e.extend({

},a):{
complete:c||!c&&b||e.isFunction(a)&&a,duration:a,
easing:c&&b||b&&!e.isFunction(b)&&b
};
d.duration=e.fx.off?0:"number"==typeof d.duration?d.duration:d.duration in e.fx.speeds?e.fx.speeds[d.duration]:e.fx.speeds._default;
if(null==d.queue||!0===d.queue)d.queue="fx";
return d.old=d.complete,d.complete=function(){
e.isFunction(d.old)&&d.old.call(this);
d.queue&&e.dequeue(this,d.queue)
},d
};
e.easing={
linear:function(a){
return a
},swing:function(a){
return 0.5-Math.cos(a*Math.PI)/2
}
};
e.timers=[];
e.fx=R.prototype.init;
e.fx.tick=function(){
for(var a,b=e.timers,
c=0;
c<b.length;
c++)a=b[c],!a()&&b[c]===a&&b.splice(c--,1);
b.length||e.fx.stop()
};
e.fx.timer=function(a){
a()&&e.timers.push(a)&&!Wa&&(Wa=setInterval(e.fx.tick,e.fx.interval))
};
e.fx.interval=13;
e.fx.stop=function(){
clearInterval(Wa);
Wa=null
};
e.fx.speeds={
slow:600,fast:200,_default:400
};
e.fx.step={

};
e.expr&&e.expr.filters&&(e.expr.filters.animated=function(a){
return e.grep(e.timers,function(b){
return a===b.elem
}).length
});
var rc=/^(?:body|html)$/i;
e.fn.offset=function(a){
if(arguments.length)return a===
b?this:this.each(function(b){
e.offset.setOffset(this,a,b)
});
var c,d,l,f,p,r,m,t={
top:0,left:0
},x=this[0],v=x&&x.ownerDocument;
if(v)return(d=v.body)===x?e.offset.bodyOffset(x):(c=v.documentElement,e.contains(c,x)?("undefined"!=typeof x.getBoundingClientRect&&(t=x.getBoundingClientRect()),l=Cb(v),f=c.clientTop||d.clientTop||0,p=c.clientLeft||d.clientLeft||0,r=l.pageYOffset||c.scrollTop,m=l.pageXOffset||c.scrollLeft,{
top:t.top+r-f,left:t.left+m-p
}):t)
};
e.offset={
bodyOffset:function(a){
var b=a.offsetTop,
c=a.offsetLeft;
return e.support.doesNotIncludeMarginInBodyOffset&&(b+=parseFloat(e.css(a,"marginTop"))||0,c+=parseFloat(e.css(a,"marginLeft"))||0),{
top:b,left:c
}
},setOffset:function(a,b,c){
var d=e.css(a,"position");
"static"===d&&(a.style.position="relative");
var l=e(a),f=l.offset(),p=e.css(a,"top"),r=e.css(a,"left"),m={

},t={

},x,v;
("absolute"===d||"fixed"===d)&&-1<e.inArray("auto",[p,r])?(t=l.position(),x=t.top,v=t.left):(x=parseFloat(p)||0,v=parseFloat(r)||0);
e.isFunction(b)&&(b=b.call(a,c,f));
null!=
b.top&&(m.top=b.top-f.top+x);
null!=b.left&&(m.left=b.left-f.left+v);
"using"in b?b.using.call(a,m):l.css(m)
}
};
e.fn.extend({
position:function(){
if(this[0]){
var a=this[0],b=this.offsetParent(),c=this.offset(),d=rc.test(b[0].nodeName)?{
top:0,left:0
}:b.offset();
return c.top-=parseFloat(e.css(a,"marginTop"))||0,c.left-=parseFloat(e.css(a,"marginLeft"))||0,d.top+=parseFloat(e.css(b[0],"borderTopWidth"))||0,d.left+=parseFloat(e.css(b[0],"borderLeftWidth"))||0,{
top:c.top-d.top,left:c.left-d.left
}
}
},offsetParent:function(){
return this.map(function(){
for(var a=
this.offsetParent||C.body;
a&&!rc.test(a.nodeName)&&"static"===e.css(a,"position");
)a=a.offsetParent;
return a||C.body
})
}
});
e.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(a,c){
var d=/Y/.test(c);
e.fn[a]=function(l){
return e.access(this,function(a,l,f){
var p=Cb(a);
if(f===b)return p?c in p?p[c]:p.document.documentElement[l]:a[l];
p?p.scrollTo(d?e(p).scrollLeft():f,d?f:e(p).scrollTop()):a[l]=f
},a,l,arguments.length,null)
}
});
e.each({
Height:"height",Width:"width"
},function(a,c){
e.each({
padding:"inner"+
a,content:c,"":"outer"+a
},function(d,l){
e.fn[l]=function(l,f){
var p=arguments.length&&(d||"boolean"!=typeof l),r=d||(!0===l||!0===f?"margin":"border");
return e.access(this,function(c,d,l){
var f;
return e.isWindow(c)?c.document.documentElement["client"+a]:9===c.nodeType?(f=c.documentElement,Math.max(c.body["scroll"+a],f["scroll"+a],c.body["offset"+a],f["offset"+a],f["client"+a])):l===b?e.css(c,d,l,r):e.style(c,d,l,r)
},c,p?l:b,p,null)
}
})
});
a.jQuery=a.$=e;
"function"==typeof define&&define.amd&&define.amd.jQuery&&
define("jquery",[],function(){
return e
})
})(window);

var portraitMode=!0,mobilePortraitWidth=320,mobilePortraitHeight=480,mobileLandscapeWidth=640,mobileLandscapeHeight=480,mobileWidth=mobilePortraitWidth,mobileHeight=mobilePortraitHeight,desktopWidth=320,desktopHeight=480,w,h,multiplier,destW,destH,dynamicClickableEntityDivs={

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
}catch(b){
console.log(b)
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
}window.onfocus=function(){
ig.ua.mobile&&ig.game.resumeGame()
};
window.addEventListener("resize",function(){
orientationHandler()
},!1);
window.addEventListener("orientationchange",function(){
orientationHandler()
},!1);
document.ontouchmove=function(){
window.scrollTo(0,1)
};
var ie=function(){
for(var a=3,b=document.createElement("div"),c=b.getElementsByTagName("i");
b.innerHTML="\x3c!--[if gt IE "+ ++a+"]><i></i><![endif]--\x3e",c[0];
);
return 4<a?a:void 0
}();

function getQueryVariable(a){
for(var b=window.location.search.substring(1).split("&"),c=0;
c<b.length;
c++){
var d=b[c].split("=");
if(decodeURIComponent(d[0])==a)return decodeURIComponent(d[1])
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

jukebox.Player=function(a,b){
this.id=++jukebox.__jukeboxId;
this.origin=b||null;
this.settings={

};
for(var c in this.defaults)this.settings[c]=this.defaults[c];
if("[object Object]"===Object.prototype.toString.call(a))for(var d in a)this.settings[d]=a[d];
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
var a=this,b=this.settings,c={

},d;
jukebox.Manager&&void 0!==jukebox.Manager.features&&(c=jukebox.Manager.features);
if(!0===c.html5audio){
this.context=new Audio;
this.context.src=this.resource;
if(null===this.origin){
var f=function(b){
a.__addToManager(b)
};

this.context.addEventListener("canplaythrough",f,!0);
window.setTimeout(function(){
a.context.removeEventListener("canplaythrough",f,!0);
f("timeout")
},b.timeout)
}this.context.autobuffer=!0;
this.context.preload=!0;
for(d in this.HTML5API)this[d]=this.HTML5API[d];
1<c.channels?!0===b.autoplay?this.context.autoplay=!0:void 0!==b.spritemap[b.autoplay]&&this.play(b.autoplay):1===c.channels&&void 0!==b.spritemap[b.autoplay]&&(this.backgroundMusic=b.spritemap[b.autoplay],this.backgroundMusic.started=Date.now?
Date.now():+new Date,this.play(b.autoplay));
1==c.channels&&!0!==b.canPlayBackground&&(window.addEventListener("pagehide",function(){
null!==a.isPlaying&&(a.pause(),a.__wasAutoPaused=!0)
}),window.addEventListener("pageshow",function(){
a.__wasAutoPaused&&(a.resume(),delete a._wasAutoPaused)
}))
}else if(!0===c.flashaudio){
for(d in this.FLASHAPI)this[d]=this.FLASHAPI[d];
c=["id=jukebox-flashstream-"+this.id,"autoplay="+b.autoplay,"file="+window.encodeURIComponent(this.resource)];
this.__initFlashContext(c);

!0===b.autoplay?this.play(0):b.spritemap[b.autoplay]&&this.play(b.autoplay)
}else throw"Your Browser does not support Flash Audio or HTML5 Audio.";

},__initFlashContext:function(a){
var b,c=this.settings.flashMediaElement,d,f={
flashvars:a.join("&"),quality:"high",bgcolor:"#000000",wmode:"transparent",allowscriptaccess:"always",allowfullscreen:"true"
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
f.movie=c+"?x="+(Date.now?Date.now():+new Date);
f.flashvars=a.join("&amp;
");
for(d in f)a=document.createElement("param"),a.setAttribute("name",d),a.setAttribute("value",f[d]),m.appendChild(a);
b.outerHTML=m.outerHTML;
this.context=document.getElementById("jukebox-flashstream-"+this.id)
}else{
b=
document.createElement("embed");
b.id="jukebox-flashstream-"+this.id;
b.setAttribute("type","application/x-shockwave-flash");
b.setAttribute("width","100");
b.setAttribute("height","100");
f.play=!1;
f.loop=!1;
f.src=c+"?x="+(Date.now?Date.now():+new Date);
for(d in f)b.setAttribute(d,f[d]);
document.getElementsByTagName("body")[0].appendChild(b);
this.context=b
}
},backgroundHackForiOS:function(){
if(void 0!==this.backgroundMusic){
var a=Date.now?Date.now():+new Date;
void 0===this.backgroundMusic.started?(this.backgroundMusic.started=
a,this.setCurrentTime(this.backgroundMusic.start)):(this.backgroundMusic.lastPointer=(a-this.backgroundMusic.started)/1E3%(this.backgroundMusic.end-this.backgroundMusic.start)+this.backgroundMusic.start,this.play(this.backgroundMusic.lastPointer))
}
},play:function(a,b){
if(null!==this.isPlaying&&!0!==b)void 0!==jukebox.Manager&&jukebox.Manager.addToQueue(a,this.id);
else{
var c=this.settings.spritemap,d;
if(void 0!==c[a])d=c[a].start;
else if("number"===typeof a){
d=a;
for(var f in c)if(d>=c[f].start&&d<=
c[f].end){
a=f;
break
}
}void 0!==d&&"[object Object]"===Object.prototype.toString.call(c[a])&&(this.isPlaying=this.settings.spritemap[a],this.context.play&&this.context.play(),this.wasReady=this.setCurrentTime(d))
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
}catch(b){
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
for(var b in this.defaults)this.settings[b]=this.defaults[b];
if("[object Object]"===Object.prototype.toString.call(a))for(var c in a)this.settings[c]=a[c];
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
c,d,f=0,m=b.length;
f<m;
f++)if(d=b[f].e,b[f].m.length&&"object"===typeof b[f].m)for(var s=0,y=b[f].m.length;
s<y;
s++)if(c=b[f].m[s],""!==a.canPlayType(c)){
this.codecs[d]=c;
break
}else this.codecs[d]||(this.codecs[d]=!1);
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
},__getClone:function(a,b){
for(var c in this.__clones){
var d=this.__clones[c];
if(null===d.isPlaying&&d.origin===a)return d
}if("[object Object]"===Object.prototype.toString.call(b)){
c={

};
for(var f in b)c[f]=b[f];
c.autoplay=!1;
f=new jukebox.Player(c,a);
f.isClone=!0;
f.wasReady=!1;
return this.__clones[f.id]=f
}return null
},loop:function(){
if(0!==this.__playersLength)if(this.__queue.length&&
this.__playersLength<this.features.channels){
var a=this.__queue[0],b=this.__getPlayerById(a.origin);
if(null!==b){
var c=this.__getClone(a.origin,b.settings);
null!==c&&(!0===this.features.volume&&(b=this.__players[a.origin])&&c.setVolume(b.getVolume()),this.add(c),c.play(a.pointer,!0))
}this.__queue.splice(0,1)
}else for(c in this.__queue.length&&1===this.features.channels&&(a=this.__queue[0],b=this.__getPlayerById(a.origin),null!==b&&b.play(a.pointer,!0),this.__queue.splice(0,1)),this.__players)a=this.__players[c],
b=a.getCurrentTime()||0,a.isPlaying&&!1===a.wasReady?a.wasReady=a.setCurrentTime(a.isPlaying.start):a.isPlaying&&!0===a.wasReady?b>a.isPlaying.end&&(!0===a.isPlaying.loop?a.play(a.isPlaying.start,!0):a.stop()):a.isClone&&null===a.isPlaying?this.remove(a):void 0!==a.backgroundMusic&&null===a.isPlaying&&b>a.backgroundMusic.end&&a.backgroundHackForiOS()
},getPlayableResource:function(a){
"[object Array]"!==Object.prototype.toString.call(a)&&(a=[a]);
for(var b=0,c=a.length;
b<c;
b++){
var d=a[b],f=d.match(/\.([^\.]*)$/)[1];

if(f&&this.codecs[f])return d
}return null
},add:function(a){
return a instanceof jukebox.Player&&void 0===this.__players[a.id]?(this.__playersLength++,this.__players[a.id]=a,!0):!1
},remove:function(a){
return a instanceof jukebox.Player&&void 0!==this.__players[a.id]?(this.__playersLength--,delete this.__players[a.id],!0):!1
},addToQueue:function(a,b){
return("string"===typeof a||"number"===typeof a)&&void 0!==this.__players[b]?(this.__queue.push({
pointer:a,origin:b
}),!0):!1
}
};
var MarketJS={

};

(function(){
function a(a,f,m,s){
try{
var y=window.XDomainRequest?new XDomainRequest:new XMLHttpRequest,t;
switch(a){
case "single-metric-write":t=b+"/metric/write/"+c+"/"+f+"/"+m;
break;
case "single-metric-read":t=b+"/metric/read/single/"+c+"/"+f;
break;
case "multi-metric-write":t=b+"/metric/write";
break;
case "multi-metric-read":t=b+"/metric/read/multi/"+c+"?"+f;
break;
case "leaderboard-read":t=b+"/leaderboard/read/"+c+"?"+f;
break;
case "leaderboard-write":break;
default:console.log("no mode found")
}y.onerror=
function(){
console.log(y.responseText)
};
y.onload=function(){
var a=JSON.parse(y.responseText);
s?(console.log("passing to callback ..."),s(a)):console.log(a)
};
window.XDomainRequest?y.open("GET",t):y.open("GET",t,!0);
y.send()
}catch(v){
console.log(v)
}
}var b="https://marketjs-gamecenter.appspot.com",c="";
MarketJS.Initialize=function(a){
c=a;
MarketJS.SingleMetric.Write("InitializeGame","1")
};
MarketJS.SingleMetric={
Write:function(b,c){
a("single-metric-write",b,c)
},Read:function(b){
a("single-metric-read",
b)
}
};
MarketJS.MultiMetric={
Write:function(a){
var f={

};
f.data=JSON.stringify(a);
f.game_key=c;
try{
$.post(b+"/metric/write",f,function(a){
console.log("Response: "+a)
})
}catch(m){
console.log(m)
}
},Read:function(b,c,m){
var s="";
for(i=0;
i<b.length;
i++)s+="metric_name=",s+=b[i],i!=b.length-1&&(s+="&");
s+=m?"&rank_ascending=yes":"&rank_ascending=no";
console.log(s);
a("multi-metric-read",s,0,c)
}
};
MarketJS.Player={

};
MarketJS.Player.Read={
Leaderboard:function(a,f,m){
a=b+"/read/player/game/leaderboard/"+a+"/"+f+
"/"+c;
f={

};
try{
$.get(a,f,m,"json")
}catch(s){
console.log(s)
}
}
};
MarketJS.Login={
Basic:function(a,f){
var m={

};
m.game_key=c;
m.login_method="basic";
for(var s in a)m[s]=a[s];
console.log("login payload:",m);
try{
$.post(b+"/login",m,f)
}catch(y){
console.log(y)
}
}
};
MarketJS.Leaderboard={
Write:function(a,f,m,s){
var y={

};
y.game_key=c;
y.player_key=a;
y.metric_name=f;
y.metric_value=m;
y.cumulative=s?"true":"false";
try{
$.post(b+"/write/leaderboard",y,function(a){
console.log("Response: "+a)
})
}catch(t){
console.log(t)
}
},
Read:function(b,c,m,s){
b="metric_name="+b+(c?"&rank_ascending=yes":"&rank_ascending=no");
b+="&metric_count=";
b+=m;
a("leaderboard-read",b,0,s)
}
};
MarketJS.Platform={
Read:function(){
var a=/iPhone/i.test(navigator.userAgent),b=/iPad/i.test(navigator.userAgent),c=/android/i.test(navigator.userAgent),s=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(navigator.userAgent);
return a?"iPhone":b?"iPad":c?"Android":s?"WebView":"Web"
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
}function b(a){
f.lastIndex=0;
return f.test(a)?'"'+a.replace(f,function(a){
var b=y[a];
return"string"===typeof b?b:"\\u"+("0000"+a.charCodeAt(0).toString(16)).slice(-4)
})+'"':'"'+a+'"'
}function c(a,d){
var l,f,r,x,y=m,F,D=d[a];
D&&"object"===typeof D&&"function"===typeof D.toJSON&&(D=D.toJSON(a));
"function"===typeof t&&(D=t.call(d,a,D));
switch(typeof D){
case "string":return b(D);
case "number":return isFinite(D)?String(D):"null";
case "boolean":case "null":return String(D);

case "object":if(!D)return"null";
m+=s;
F=[];
if("[object Array]"===Object.prototype.toString.apply(D)){
x=D.length;
for(l=0;
l<x;
l+=1)F[l]=c(l,D)||"null";
r=0===F.length?"[]":m?"[\n"+m+F.join(",\n"+m)+"\n"+y+"]":"["+F.join(",")+"]";
m=y;
return r
}if(t&&"object"===typeof t){
x=t.length;
for(l=0;
l<x;
l+=1)f=t[l],"string"===typeof f&&(r=c(f,D))&&F.push(b(f)+(m?": ":":")+r)
}else for(f in D)Object.hasOwnProperty.call(D,f)&&(r=c(f,D))&&F.push(b(f)+(m?": ":":")+r);
r=0===F.length?"{

}":m?"{
\n"+m+F.join(",\n"+m)+"\n"+
y+"
}":"{
"+F.join(",")+"
}";
m=y;
return r
}
}"function"!==typeof Date.prototype.toJSON&&(Date.prototype.toJSON=function(){
return isFinite(this.valueOf())?this.getUTCFullYear()+"-"+a(this.getUTCMonth()+1)+"-"+a(this.getUTCDate())+"T"+a(this.getUTCHours())+":"+a(this.getUTCMinutes())+":"+a(this.getUTCSeconds())+"Z":null
},String.prototype.toJSON=Number.prototype.toJSON=Boolean.prototype.toJSON=function(){
return this.valueOf()
});
var d=/[\u0000\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,
f=/[\\\"\x00-\x1f\x7f-\x9f\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,m,s,y={
"\b":"\\b","\t":"\\t","\n":"\\n","\f":"\\f","\r":"\\r",'"':'\\"',"\\":"\\\\"
},t;
"function"!==typeof JSON.stringify&&(JSON.stringify=function(a,b,d){
var f;
s=m="";
if("number"===typeof d)for(f=0;
f<d;
f+=1)s+=" ";
else"string"===typeof d&&(s=d);
if((t=b)&&"function"!==typeof b&&("object"!==typeof b||"number"!==typeof b.length))throw Error("JSON.stringify");
return c("",{
"":a
})
});

"function"!==typeof JSON.parse&&(JSON.parse=function(a,b){
function c(a,d){
var f,p,m=a[d];
if(m&&"object"===typeof m)for(f in m)Object.hasOwnProperty.call(m,f)&&(p=c(m,f),void 0!==p?m[f]=p:delete m[f]);
return b.call(a,d,m)
}var f;
a=String(a);
d.lastIndex=0;
d.test(a)&&(a=a.replace(d,function(a){
return"\\u"+("0000"+a.charCodeAt(0).toString(16)).slice(-4)
}));
if(/^[\],:{

}\s]*$/.test(a.replace(/\\(?:["\\\/bfnrt]|u[0-9a-fA-F]{
4
})/g,"@").replace(/"[^"\\\n\r]*"|true|false|null|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?/g,
"]").replace(/(?:^|:|,)(?:\s*\[)+/g,"")))return f=eval("("+a+")"),"function"===typeof b?c({
"":f
},""):f;
throw new SyntaxError("JSON.parse");

})
})();

(function(){
var a={

},b=null,c=!0,d=!1;
if("undefined"!==typeof AudioContext)b=new AudioContext;
else if("undefined"!==typeof webkitAudioContext)b=new webkitAudioContext;
else if("undefined"!==typeof Audio){
c=!1;
try{
new Audio
}catch(f){
d=!0
}
}else c=!1,d=!0;
if(c){
var m="undefined"===typeof b.createGain?b.createGainNode():b.createGain();
m.gain.value=1;
m.connect(b.destination)
}var s=function(){
this._volume=1;
this._muted=!1;
this.usingWebAudio=c;
this.noAudio=d;
this._howls=[]
};
s.prototype={
volume:function(a){
a=
parseFloat(a);
if(0<=a&&1>=a){
this._volume=a;
c&&(m.gain.value=a);
for(var b in this._howls)if(this._howls.hasOwnProperty(b)&&!1===this._howls[b]._webAudio)for(a=0;
a<this._howls[b]._audioNode.length;
a++)this._howls[b]._audioNode[a].volume=this._howls[b]._volume*this._volume;
return this
}return c?m.gain.value:this._volume
},mute:function(){
this._setMuted(!0);
return this
},unmute:function(){
this._setMuted(!1);
return this
},_setMuted:function(a){
this._muted=a;
c&&(m.gain.value=a?0:this._volume);
for(var b in this._howls)if(this._howls.hasOwnProperty(b)&&
!1===this._howls[b]._webAudio)for(var d=0;
d<this._howls[b]._audioNode.length;
d++)this._howls[b]._audioNode[d].muted=a
}
};
var y=new s,s=null;
if(!d)var s=new Audio,t={
mp3:!!s.canPlayType("audio/mpeg;
").replace(/^no$/,""),opus:!!s.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!s.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!s.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,""),m4a:!!(s.canPlayType("audio/x-m4a;
")||s.canPlayType("audio/aac;
")).replace(/^no$/,
""),mp4:!!(s.canPlayType("audio/x-mp4;
")||s.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!s.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,"")
};
var v=function(a){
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
this._webAudio=c&&!this._buffer;
this._audioNode=[];
this._webAudio&&this._setupAudioNode();
y._howls.push(this);
this.load()
};
v.prototype={
load:function(){
var c=this,f=null;
if(!d){
for(var r=0;
r<c._urls.length;
r++){
var m,v;
if(c._format)m=c._format;
else if(v=c._urls[r].toLowerCase().split("?")[0],m=
(m=v.match(/.+\.([^?]+)(\?|$)/))&&2<=m.length?m:v.match(/data\:audio\/([^?]+);
/))m=m[1];
else{
c.on("loaderror");
return
}if(t[m]){
f=c._urls[r];
break
}
}if(f){
c._src=f;
if(c._webAudio){
var s=f;
if(s in a)c._duration=a[s].duration,z(c);
else{
var D=new XMLHttpRequest;
D.open("GET",s,!0);
D.responseType="arraybuffer";
D.onload=function(){
b.decodeAudioData(D.response,function(b){
b&&(a[s]=b,z(c,b))
},function(){
c.on("loaderror")
})
};
D.onerror=function(){
c._webAudio&&(c._buffer=!0,c._webAudio=!1,c._audioNode=[],delete c._gainNode,
c.load())
};
try{
D.send()
}catch(Xa){
D.onerror()
}
}
}else{
var G=new Audio;
c._audioNode.push(G);
G.src=f;
G._pos=0;
G.preload="auto";
G.volume=y._muted?0:c._volume*y.volume();
a[f]=c;
var O=function(){
c._duration=Math.ceil(10*G.duration)/10;
0===Object.getOwnPropertyNames(c._sprite).length&&(c._sprite={
_default:[0,1E3*c._duration]
});
c._loaded||(c._loaded=!0,c.on("load"));
c._autoplay&&c.play();
G.removeEventListener("canplaythrough",O,!1)
};
G.addEventListener("canplaythrough",O,!1);
G.load()
}return c
}
}c.on("loaderror")
},
urls:function(a){
return a?(this.stop(),this._urls="string"===typeof a?[a]:a,this._loaded=!1,this.load(),this):this._urls
},play:function(c,d){
var f=this;
"function"===typeof c&&(d=c);
if(!c||"function"===typeof c)c="_default";
if(!f._loaded)return f.on("load",function(){
f.play(c,d)
}),f;
if(!f._sprite[c])return"function"===typeof d&&d(),f;
f._inactiveNode(function(m){
m._sprite=c;
var t=0<m._pos?m._pos:f._sprite[c][0]/1E3,v=f._sprite[c][1]/1E3-m._pos,s=!(!f._loop&&!f._sprite[c][2]),z="string"===typeof d?d:
Math.round(Date.now()*Math.random())+"",G,O={
id:z,sprite:c,loop:s
};
G=setTimeout(function(){
!f._webAudio&&s&&f.stop(O.id,O.timer).play(c,O.id);
f._webAudio&&!s&&(f._nodeById(O.id).paused=!0,f._nodeById(O.id)._pos=0);
!f._webAudio&&!s&&f.stop(O.id,O.timer);
f.on("end",z)
},1E3*v);
f._onendTimer.push(G);
O.timer=f._onendTimer[f._onendTimer.length-1];
if(f._webAudio){
G=f._sprite[c][0]/1E3;
var L=f._sprite[c][1]/1E3;
m.id=z;
m.paused=!1;
G=[s,G,L];
L=f._nodeById(z);
L.bufferSource=b.createBufferSource();
L.bufferSource.buffer=
a[f._src];
L.bufferSource.connect(L.panner);
L.bufferSource.loop=G[0];
G[0]&&(L.bufferSource.loopStart=G[1],L.bufferSource.loopEnd=G[1]+G[2]);
L.bufferSource.playbackRate.value=f._rate;
f._playStart=b.currentTime;
m.gain.value=f._volume;
"undefined"===typeof m.bufferSource.start?m.bufferSource.noteGrainOn(0,t,v):m.bufferSource.start(0,t,v)
}else if(4===m.readyState)m.id=z,m.currentTime=t,m.muted=y._muted,m.volume=f._volume*y.volume(),setTimeout(function(){
m.play()
},0);
else{
f._clearEndTimer(G);
var za=c,ma=
d,sa=function(){
f.play(za,ma);
m.removeEventListener("canplaythrough",sa,!1)
};
m.addEventListener("canplaythrough",sa,!1);
return f
}f.on("play");
"function"===typeof d&&d(z);
return f
});
return f
},pause:function(a,b){
var c=this;
if(!c._loaded)return c.on("play",function(){
c.pause(a)
}),c;
c._clearEndTimer(b||0);
var d=a?c._nodeById(a):c._activeNode();
if(d)if(d._pos=c.pos(null,a),c._webAudio){
if(!d.bufferSource||d.paused)return c;
d.paused=!0;
"undefined"===typeof d.bufferSource.stop?d.bufferSource.noteOff(0):
d.bufferSource.stop(0)
}else d.pause();
c.on("pause");
return c
},stop:function(a,b){
var c=this;
if(!c._loaded)return c.on("play",function(){
c.stop(a)
}),c;
c._clearEndTimer(b||0);
var d=a?c._nodeById(a):c._activeNode();
if(d)if(d._pos=0,c._webAudio){
if(!d.bufferSource||d.paused)return c;
d.paused=!0;
"undefined"===typeof d.bufferSource.stop?d.bufferSource.noteOff(0):d.bufferSource.stop(0)
}else d.pause(),d.currentTime=0;
return c
},mute:function(a){
var b=this;
if(!b._loaded)return b.on("play",function(){
b.mute(a)
}),
b;
var c=a?b._nodeById(a):b._activeNode();
c&&(b._webAudio?c.gain.value=0:c.volume=0);
return b
},unmute:function(a){
var b=this;
if(!b._loaded)return b.on("play",function(){
b.unmute(a)
}),b;
var c=a?b._nodeById(a):b._activeNode();
c&&(b._webAudio?c.gain.value=b._volume:c.volume=b._volume);
return b
},volume:function(a,b){
var c=this;
a=parseFloat(a);
if(0<=a&&1>=a){
c._volume=a;
if(!c._loaded)return c.on("play",function(){
c.volume(a,b)
}),c;
var d=b?c._nodeById(b):c._activeNode();
d&&(c._webAudio?d.gain.value=a:d.volume=
a*y.volume());
return c
}return c._volume
},loop:function(a){
return"boolean"===typeof a?(this._loop=a,this):this._loop
},sprite:function(a){
return"object"===typeof a?(this._sprite=a,this):this._sprite
},pos:function(a,c){
var d=this;
if(!d._loaded)return d.on("load",function(){
d.pos(a)
}),"number"===typeof a?d:d._pos||0;
a=parseFloat(a);
var f=c?d._nodeById(c):d._activeNode();
if(f)return 0<=a?(d.pause(c),f._pos=a,d.play(f._sprite,c),d):d._webAudio?f._pos+(b.currentTime-d._playStart):f.currentTime;
if(0<=a)return d;

for(f=0;
f<d._audioNode.length;
f++)if(d._audioNode[f].paused&&4===d._audioNode[f].readyState)return d._webAudio?d._audioNode[f]._pos:d._audioNode[f].currentTime
},pos3d:function(a,b,c,d){
var f=this;
b="undefined"===typeof b||!b?0:b;
c="undefined"===typeof c||!c?-0.5:c;
if(!f._loaded)return f.on("play",function(){
f.pos3d(a,b,c,d)
}),f;
if(0<=a||0>a){
if(f._webAudio){
var m=d?f._nodeById(d):f._activeNode();
m&&(f._pos3d=[a,b,c],m.panner.setPosition(a,b,c))
}
}else return f._pos3d;
return f
},fade:function(a,b,c,
d,f){
var m=this,t=Math.abs(a-b),v=a>b?"down":"up",t=t/0.01,s=c/t;
if(!m._loaded)return m.on("load",function(){
m.fade(a,b,c,d,f)
}),m;
m.volume(a,f);
for(var z=1;
z<=t;
z++)(function(){
var a=Math.round(1E3*(m._volume+("up"===v?0.01:-0.01)*z))/1E3;
setTimeout(function(){
m.volume(a,f);
a===b&&d&&d()
},s*z)
})()
},fadeIn:function(a,b,c){
return this.volume(0).play().fade(0,a,b,c)
},fadeOut:function(a,b,c,d){
var f=this;
return f.fade(f._volume,a,b,function(){
c&&c();
f.pause(d);
f.on("end")
},d)
},_nodeById:function(a){
for(var b=
this._audioNode[0],c=0;
c<this._audioNode.length;
c++)if(this._audioNode[c].id===a){
b=this._audioNode[c];
break
}return b
},_activeNode:function(){
for(var a=null,b=0;
b<this._audioNode.length;
b++)if(!this._audioNode[b].paused){
a=this._audioNode[b];
break
}this._drainPool();
return a
},_inactiveNode:function(a){
for(var b=null,c=0;
c<this._audioNode.length;
c++)if(this._audioNode[c].paused&&4===this._audioNode[c].readyState){
a(this._audioNode[c]);
b=!0;
break
}this._drainPool();
if(!b){
var d;
this._webAudio?(d=this._setupAudioNode(),
a(d)):(this.load(),d=this._audioNode[this._audioNode.length-1],d.addEventListener("loadedmetadata",function(){
a(d)
}))
}
},_drainPool:function(){
var a=0,b;
for(b=0;
b<this._audioNode.length;
b++)this._audioNode[b].paused&&a++;
for(b=this._audioNode.length-1;
0<=b&&!(5>=a);
b--)this._audioNode[b].paused&&(this._webAudio&&this._audioNode[b].disconnect(0),a--,this._audioNode.splice(b,1))
},_clearEndTimer:function(a){
a=this._onendTimer.indexOf(a);
a=0<=a?a:0;
this._onendTimer[a]&&(clearTimeout(this._onendTimer[a]),
this._onendTimer.splice(a,1))
},_setupAudioNode:function(){
var a=this._audioNode,c=this._audioNode.length;
a[c]="undefined"===typeof b.createGain?b.createGainNode():b.createGain();
a[c].gain.value=this._volume;
a[c].paused=!0;
a[c]._pos=0;
a[c].readyState=4;
a[c].connect(m);
a[c].panner=b.createPanner();
a[c].panner.setPosition(this._pos3d[0],this._pos3d[1],this._pos3d[2]);
a[c].panner.connect(a[c]);
return a[c]
},on:function(a,b){
var c=this["_on"+a];
if("function"===typeof b)c.push(b);
else for(var d=0;
d<c.length;
d++)b?
c[d].call(this,b):c[d].call(this);
return this
},off:function(a,b){
for(var c=this["_on"+a],d=b.toString(),f=0;
f<c.length;
f++)if(d===c[f].toString()){
c.splice(f,1);
break
}return this
},unload:function(){
for(var b=this._audioNode,c=0;
c<this._audioNode.length;
c++)b[c].paused||this.stop(b[c].id),this._webAudio?b[c].disconnect(0):b[c].src="";
b=y._howls.indexOf(this);
null!==b&&0<=b&&y._howls.splice(b,1);
delete a[this._src]
}
};
if(c)var z=function(a,b){
a._duration=b?b.duration:a._duration;
0===Object.getOwnPropertyNames(a._sprite).length&&
(a._sprite={
_default:[0,1E3*a._duration]
});
a._loaded||(a._loaded=!0,a.on("load"));
a._autoplay&&a.play()
};
"function"===typeof define&&define.amd&&define(function(){
return{
Howler:y,Howl:v
}
});
"undefined"!==typeof exports&&(exports.Howler=y,exports.Howl=v);
window.Howler=y;
window.Howl=v
})();

(function(a){
Number.prototype.map=function(a,b,c,d){
return c+(d-c)*((this-a)/(b-a))
};
Number.prototype.limit=function(a,b){
return Math.min(b,Math.max(a,this))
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
for(var b=this.length;
b--;
)this[b]===a&&this.splice(b,1);
return this
};
Array.prototype.random=function(){
return this[Math.floor(Math.random()*this.length)]
};
Function.prototype.bind=Function.prototype.bind||function(a){
var b=this;
return function(){
var c=Array.prototype.slice.call(arguments);
return b.apply(a||null,c)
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
if(a instanceof Array)for(var b=[],c=0,d=a.length;
c<d;
c++)b[c]=ig.copy(a[c]);
else for(c in b={

},a)b[c]=ig.copy(a[c]);
return b
},merge:function(a,b){
for(var c in b){
var d=b[c];
if("object"!=
typeof d||d instanceof HTMLElement||d instanceof ig.Class)a[c]=d;
else{
if(!a[c]||"object"!=typeof a[c])a[c]=d instanceof Array?[]:{

};
ig.merge(a[c],d)
}
}return a
},ksort:function(a){
if(!a||"object"!=typeof a)return[];
var b=[],c=[],d;
for(d in a)b.push(d);
b.sort();
for(d=0;
d<b.length;
d++)c.push(a[b[d]]);
return c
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

},_loadScript:function(a,b){
ig.modules[a]={
name:a,requires:[],loaded:!1,body:null
};

ig._waitForOnload++;
var c=ig.prefix+ig.lib+a.replace(/\./g,"/")+".js"+ig.nocache,d=ig.$new("script");
d.type="text/javascript";
d.src=c;
d.onload=function(){
ig._waitForOnload--;
ig._execModules()
};
d.onerror=function(){
throw"Failed to load module "+a+" at "+c+" required from "+b;

};
ig.$("head")[0].appendChild(d)
},_execModules:function(){
for(var a=!1,b=0;
b<ig._loadQueue.length;
b++){
for(var c=ig._loadQueue[b],d=!0,f=0;
f<c.requires.length;
f++){
var m=c.requires[f];
ig.modules[m]?ig.modules[m].loaded||(d=!1):
(d=!1,ig._loadScript(m,c.name))
}d&&c.body&&(ig._loadQueue.splice(b,1),c.loaded=!0,c.body(),a=!0,b--)
}if(a)ig._execModules();
else if(!ig.baked&&0==ig._waitForOnload&&0!=ig._loadQueue.length){
a=[];
for(b=0;
b<ig._loadQueue.length;
b++){
d=[];
m=ig._loadQueue[b].requires;
for(f=0;
f<m.length;
f++)c=ig.modules[m[f]],(!c||!c.loaded)&&d.push(m[f]);
a.push(ig._loadQueue[b].name+" (requires: "+d.join(", ")+")")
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

ig.ua.winPhone=/Windows Phone/i.test(navigator.userAgent);
ig.ua.touchDevice="ontouchstart"in a||a.navigator.msMaxTouchPoints;
ig.ua.mobile=ig.ua.iOS||ig.ua.android||ig.ua.iOS6||ig.ua.winPhone||/mobile/i.test(navigator.userAgent)
},_initDOMReady:function(){
ig.modules["dom.ready"]?ig._execModules():(ig._boot(),ig.modules["dom.ready"]={
requires:[],loaded:!1,body:null
},ig._waitForOnload++,"complete"===document.readyState?ig._DOMReady():(document.addEventListener("DOMContentLoaded",ig._DOMReady,!1),a.addEventListener("load",
ig._DOMReady,!1)))
}
};
for(var b=["ms","moz","webkit","o"],c=0;
c<b.length&&!a.requestAnimationFrame;
c++)a.requestAnimationFrame=a[b[c]+"RequestAnimationFrame"];
if(a.requestAnimationFrame){
var d=1,f={

};
a.ig.setAnimation=function(b,c){
var m=d++;
f[m]=!0;
var l=function(){
f[m]&&(a.requestAnimationFrame(l,c),b())
};
a.requestAnimationFrame(l,c);
return m
};
a.ig.clearAnimation=function(a){
delete f[a]
}
}else a.ig.setAnimation=function(b){
return a.setInterval(b,1E3/60)
},a.ig.clearAnimation=function(b){
a.clearInterval(b)
};

var m=!1,s=/xyz/.test(function(){
xyz
})?/\bparent\b/:/.*/;
a.ig.Class=function(){

};
var y=function(a){
var b=this.prototype,c={

},d;
for(d in a)"function"==typeof a[d]&&"function"==typeof b[d]&&s.test(a[d])?(c[d]=b[d],b[d]=function(a,b){
return function(){
var d=this.parent;
this.parent=c[a];
var f=b.apply(this,arguments);
this.parent=d;
return f
}
}(d,a[d])):b[d]=a[d]
};
a.ig.Class.extend=function(b){
function c(){
if(!m){
if(this.staticInstantiate){
var a=this.staticInstantiate.apply(this,arguments);
if(a)return a
}for(var b in this)"object"==
typeof this[b]&&(this[b]=ig.copy(this[b]));
this.init&&this.init.apply(this,arguments)
}return this
}var d=this.prototype;
m=!0;
var f=new this;
m=!1;
for(var p in b)f[p]="function"==typeof b[p]&&"function"==typeof d[p]&&s.test(b[p])?function(a,b){
return function(){
var c=this.parent;
this.parent=d[a];
var f=b.apply(this,arguments);
this.parent=c;
return f
}
}(p,b[p]):b[p];
c.prototype=f;
c.constructor=c;
c.extend=a.ig.Class.extend;
c.inject=y;
return c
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
var b=this.width*a,c=this.height*a,d=ig.$new("canvas");

d.width=this.width;
d.height=this.height;
d=d.getContext("2d");
d.drawImage(this.data,0,0,this.width,this.height,0,0,this.width,this.height);
var d=d.getImageData(0,0,this.width,this.height),f=ig.$new("canvas");
f.width=b;
f.height=c;
for(var m=f.getContext("2d"),s=m.getImageData(0,0,b,c),y=0;
y<c;
y++)for(var t=0;
t<b;
t++){
var v=4*(Math.floor(y/a)*this.width+Math.floor(t/a)),z=4*(y*b+t);
s.data[z]=d.data[v];
s.data[z+1]=d.data[v+1];
s.data[z+2]=d.data[v+2];
s.data[z+3]=d.data[v+3]
}m.putImageData(s,0,0);
this.data=
f
},draw:function(a,b,c,d,f,m){
if(this.loaded){
var s=ig.system.scale;
f=(f?f:this.width)*s;
m=(m?m:this.height)*s;
ig.system.context.drawImage(this.data,c?c*s:0,d?d*s:0,f,m,ig.system.getDrawPos(a),ig.system.getDrawPos(b),f,m);
ig.Image.drawCount++
}
},drawTile:function(a,b,c,d,f,m,s){
f=f?f:d;
if(this.loaded&&!(d>this.width||f>this.height)){
var y=ig.system.scale,t=Math.floor(d*y),v=Math.floor(f*y),z=m?-1:1,l=s?-1:1;
if(m||s)ig.system.context.save(),ig.system.context.scale(z,l);
ig.system.context.drawImage(this.data,
Math.floor(c*d)%this.width*y,Math.floor(c*d/this.width)*f*y,t,v,ig.system.getDrawPos(a)*z-(m?t:0),ig.system.getDrawPos(b)*l-(s?v:0),t,v);
(m||s)&&ig.system.context.restore();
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
for(var b=0,c=0;
c<a.length;
c++)b=Math.max(b,this._widthForLine(a[c]));
return b
}return this._widthForLine(a)
},_widthForLine:function(a){
for(var b=0,c=0;
c<a.length;
c++)b+=this.widthMap[a.charCodeAt(c)-this.firstChar]+
this.letterSpacing;
return b
},heightForString:function(a){
return a.split("\n").length*(this.height+this.lineSpacing)
},draw:function(a,b,c,d){
"string"!=typeof a&&(a=a.toString());
if(-1!==a.indexOf("\n")){
a=a.split("\n");
for(var f=this.height+this.lineSpacing,m=0;
m<a.length;
m++)this.draw(a[m],b,c+m*f,d)
}else{
if(d==ig.Font.ALIGN.RIGHT||d==ig.Font.ALIGN.CENTER)m=this._widthForLine(a),b-=d==ig.Font.ALIGN.CENTER?m/2:m;
1!==this.alpha&&(ig.system.context.globalAlpha=this.alpha);
for(m=0;
m<a.length;
m++)d=a.charCodeAt(m),
b+=this._drawChar(d-this.firstChar,b,c);
1!==this.alpha&&(ig.system.context.globalAlpha=1);
ig.Image.drawCount+=a.length
}
},_drawChar:function(a,b,c){
if(!this.loaded||0>a||a>=this.indices.length)return 0;
var d=ig.system.scale,f=this.widthMap[a]*d,m=(this.height-2)*d;
ig.system.context.drawImage(this.data,this.indices[a]*d,0,f,m,ig.system.getDrawPos(b),ig.system.getDrawPos(c),f,m);
return this.widthMap[a]+this.letterSpacing
},_loadMetrics:function(a){
this.height=a.height-1;
this.widthMap=[];
this.indices=
[];
var b=ig.$new("canvas");
b.width=a.width;
b.height=a.height;
b=b.getContext("2d");
b.drawImage(a,0,0);
for(var b=b.getImageData(0,a.height-1,a.width,1),c=0,d=0,f=0;
f<a.width;
f++){
var m=4*f+3;
0!=b.data[m]?d++:0==b.data[m]&&d&&(this.widthMap.push(d),this.indices.push(f-d),c++,d=0)
}this.widthMap.push(d);
this.indices.push(f-d)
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
for(var a=new Audio,b=0;
b<ig.Sound.use.length;
b++){
var c=ig.Sound.use[b];
if(a.canPlayType(c.mime)){
this.format=c;
break
}
}this.format||(ig.Sound.enabled=!1)
},load:function(a,b,c){
var d=ig.prefix+a.replace(/[^\.]+$/,this.format.ext)+ig.nocache;
if(this.clips[a]){
if(b&&this.clips[a].length<ig.Sound.channels)for(b=this.clips[a].length;
b<ig.Sound.channels;
b++){
var f=new Audio(d);
f.load();

this.clips[a].push(f)
}return this.clips[a][0]
}var m=new Audio(d);
c&&(m.addEventListener("canplaythrough",function y(b){
m.removeEventListener("canplaythrough",y,!1);
c(a,!0,b)
},!1),m.addEventListener("error",function(b){
c(a,!0,b)
},!1));
m.preload="auto";
m.load();
this.clips[a]=[m];
if(b)for(b=1;
b<ig.Sound.channels;
b++)f=new Audio(d),f.load(),this.clips[a].push(f);
return m
},get:function(a){
a=this.clips[a];
for(var b=0,c;
c=a[b++];
)if(c.paused||c.ended)return c.ended&&(c.currentTime=0),c;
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
},add:function(a,b){
if(ig.Sound.enabled){
var c=ig.soundManager.load(a instanceof ig.Sound?a.path:a,!1);
c.loop=this._loop;
c.volume=this._volume;
c.addEventListener("ended",this._endedCallbackBound,!1);
this.tracks.push(c);
b&&(this.namedTracks[b]=c);
this.currentTrack||(this.currentTrack=
c)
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
for(var b in this.tracks)this.tracks[b].loop=a
},getVolume:function(){
return this._volume
},setVolume:function(a){
this._volume=a.limit(0,1);
for(var b in this.tracks)this.tracks[b].volume=this._volume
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
path:"",volume:1,currentClip:null,multiChannel:!0,init:function(a,b){
this.path=a;
this.multiChannel=!1!==b;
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
resources:[],gameClass:null,status:0,done:!1,_unloaded:[],_drawStatus:0,_intervalId:0,_loadCallbackBound:null,init:function(a,b){
this.gameClass=a;
this.resources=b;
this._loadCallbackBound=this._loadCallback.bind(this);
for(var c=0;
c<this.resources.length;
c++)this._unloaded.push(this.resources[c].path)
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

},_loadCallback:function(a,b){
if(b)this._unloaded.erase(a);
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
fps:30,width:320,height:240,realWidth:320,realHeight:240,scale:1,tick:0,animationId:0,newGameClass:null,running:!1,delegate:null,clock:null,canvas:null,context:null,init:function(a,b,c,d,f){
this.fps=b;
this.clock=new ig.Timer;
this.canvas=ig.$(a);
this.resize(c,d,f);
this.context=this.canvas.getContext("2d");
this.getDrawPos=ig.System.drawMode
},resize:function(a,b,c){
this.width=a;
this.height=
b;
this.scale=c||this.scale;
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
ig.system.canvas.addEventListener("contextmenu",this.contextmenu.bind(this),
!1);
ig.system.canvas.addEventListener("mousedown",this.keydown.bind(this),!1);
ig.system.canvas.addEventListener("mouseup",this.keyup.bind(this),!1);
ig.system.canvas.addEventListener("mousemove",this.mousemove.bind(this),!1);
ig.ua.touchDevice&&(ig.system.canvas.addEventListener("touchstart",this.keydown.bind(this),!1),ig.system.canvas.addEventListener("touchend",this.keyup.bind(this),!1),ig.system.canvas.addEventListener("touchmove",this.mousemove.bind(this),!1),ig.system.canvas.addEventListener("MSPointerDown",
this.keydown.bind(this),!1),ig.system.canvas.addEventListener("MSPointerUp",this.keyup.bind(this),!1),ig.system.canvas.addEventListener("MSPointerMove",this.mousemove.bind(this),!1),ig.system.canvas.style.msTouchAction="none")
}
},initKeyboard:function(){
this.isUsingKeyboard||(this.isUsingKeyboard=!0,window.addEventListener("keydown",this.keydown.bind(this),!1),window.addEventListener("keyup",this.keyup.bind(this),!1))
},initAccelerometer:function(){
this.isUsingAccelerometer||window.addEventListener("devicemotion",
this.devicemotion.bind(this),!1)
},mousewheel:function(a){
var b=this.bindings[0<(a.wheelDelta?a.wheelDelta:-1*a.detail)?ig.KEY.MWHEEL_UP:ig.KEY.MWHEEL_DOWN];
b&&(this.actions[b]=!0,this.presses[b]=!0,this.delayedKeyup[b]=!0,a.stopPropagation(),a.preventDefault())
},mousemove:function(a){
for(var b=ig.system.canvas,c=0,d=0;
null!=b;
)c+=b.offsetLeft,d+=b.offsetTop,b=b.offsetParent;
var b=a.pageX,f=a.pageY;
a.touches&&(b=a.touches[0].clientX,f=a.touches[0].clientY);
this.mouse.x=(b-c)/ig.system.scale;
this.mouse.y=
(f-d)/ig.system.scale
},contextmenu:function(a){
this.bindings[ig.KEY.MOUSE2]&&(a.stopPropagation(),a.preventDefault())
},keydown:function(a){
if("text"!=a.target.type){
var b="keydown"==a.type?a.keyCode:2==a.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1;
("touchstart"==a.type||"mousedown"==a.type)&&this.mousemove(a);
if(b=this.bindings[b])this.actions[b]=!0,this.locks[b]||(this.presses[b]=!0,this.locks[b]=!0),a.stopPropagation(),a.preventDefault()
}
},keyup:function(a){
if("text"!=a.target.type){
var b=this.bindings["keyup"==
a.type?a.keyCode:2==a.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1];
b&&(this.delayedKeyup[b]=!0,a.stopPropagation(),a.preventDefault())
}
},devicemotion:function(a){
this.accel=a.accelerationIncludingGravity
},bind:function(a,b){
0>a?this.initMouse():0<a&&this.initKeyboard();
this.bindings[a]=b
},bindTouch:function(a,b){
var c=ig.$(a),d=this;
c.addEventListener("touchstart",function(a){
d.touchStart(a,b)
},!1);
c.addEventListener("touchend",function(a){
d.touchEnd(a,b)
},!1)
},unbind:function(a){
this.delayedKeyup[this.bindings[a]]=
!0;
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
for(var a in this.delayedKeyup)this.actions[a]=!1,this.locks[a]=!1;
this.delayedKeyup={

};
this.presses={

}
},touchStart:function(a,b){
this.actions[b]=!0;
this.presses[b]=!0;
a.stopPropagation();
a.preventDefault();
return!1
},
touchEnd:function(a,b){
this.delayedKeyup[b]=!0;
a.stopPropagation();
a.preventDefault();
return!1
}
})
});
ig.baked=!0;
ig.module("impact.impact").requires("dom.ready","impact.loader","impact.system","impact.input","impact.sound").defines(function(){
ig.main=function(a,b,c,d,f,m,s){
ig.system=new ig.System(a,c,d,f,m||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
(new (s||ig.Loader)(b,ig.resources)).load()
}
});
ig.baked=!0;

ig.module("impact.animation").requires("impact.timer","impact.image").defines(function(){
ig.AnimationSheet=ig.Class.extend({
width:8,height:8,image:null,init:function(a,b,c){
this.width=b;
this.height=c;
this.image=new ig.Image(a)
}
});
ig.Animation=ig.Class.extend({
sheet:null,timer:null,sequence:[],flip:{
x:!1,y:!1
},pivot:{
x:0,y:0
},frame:0,tile:0,loopCount:0,alpha:1,angle:0,init:function(a,b,c,d){
this.sheet=a;
this.pivot={
x:a.width/2,y:a.height/2
};
this.timer=new ig.Timer;
this.frameTime=b;
this.sequence=c;

this.stop=!!d;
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
},draw:function(a,b){
var c=Math.max(this.sheet.width,this.sheet.height);
a>ig.system.width||b>ig.system.height||(0>a+c||0>b+c)||(1!=this.alpha&&(ig.system.context.globalAlpha=this.alpha),0==this.angle?this.sheet.image.drawTile(a,b,this.tile,this.sheet.width,this.sheet.height,this.flip.x,this.flip.y):(ig.system.context.save(),ig.system.context.translate(ig.system.getDrawPos(a+this.pivot.x),ig.system.getDrawPos(b+this.pivot.y)),ig.system.context.rotate(this.angle),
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
},enableReposition:!1,ignorePause:!1,pos:{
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
x:8E3,y:8E3
},zIndex:0,gravityFactor:1,standing:!1,bounciness:0,minBounceVelocity:40,anims:{

},animSheet:null,currentAnim:null,health:10,type:0,checkAgainst:0,collides:0,_killed:!1,
slopeStanding:{
min:(44).toRad(),max:(136).toRad()
},init:function(a,b,c){
this.id=++ig.Entity._lastId;
this.pos.x=a;
this.pos.y=b;
ig.merge(this,c)
},addAnim:function(a,b,c,d){
if(!this.animSheet)throw"No animSheet to add the animation "+a+" to.";
b=new ig.Animation(this.animSheet,b,c,d);
this.anims[a]=b;
this.currentAnim||(this.currentAnim=b);
return b
},update:function(){
this.last.x=this.pos.x;
this.last.y=this.pos.y;
this.vel.y+=ig.game.gravity*ig.system.tick*this.gravityFactor;
this.vel.x=this.getNewVelocity(this.vel.x,
this.accel.x,this.friction.x,this.maxVel.x);
this.vel.y=this.getNewVelocity(this.vel.y,this.accel.y,this.friction.y,this.maxVel.y);
var a=ig.game.collisionMap.trace(this.pos.x,this.pos.y,this.vel.x*ig.system.tick,this.vel.y*ig.system.tick,this.size.x,this.size.y);
this.handleMovementTrace(a);
this.currentAnim&&this.currentAnim.update()
},getNewVelocity:function(a,b,c,d){
return b?(a+b*ig.system.tick).limit(-d,d):c?(b=c*ig.system.tick,0<a-b?a-b:0>a+b?a+b:0):a.limit(-d,d)
},handleMovementTrace:function(a){
this.standing=
!1;
a.collision.y&&(0<this.bounciness&&Math.abs(this.vel.y)>this.minBounceVelocity?this.vel.y*=-this.bounciness:(0<this.vel.y&&(this.standing=!0),this.vel.y=0));
a.collision.x&&(this.vel.x=0<this.bounciness&&Math.abs(this.vel.x)>this.minBounceVelocity?this.vel.x*-this.bounciness:0);
if(a.collision.slope){
var b=a.collision.slope;
if(0<this.bounciness){
var c=this.vel.x*b.nx+this.vel.y*b.ny;
this.vel.x=(this.vel.x-2*b.nx*c)*this.bounciness;
this.vel.y=(this.vel.y-2*b.ny*c)*this.bounciness
}else c=(this.vel.x*
b.x+this.vel.y*b.y)/(b.x*b.x+b.y*b.y),this.vel.x=b.x*c,this.vel.y=b.y*c,b=Math.atan2(b.x,b.y),b>this.slopeStanding.min&&b<this.slopeStanding.max&&(this.standing=!0)
}this.pos=a.pos
},reposition:function(){
ig.ua.mobile&&this.enableReposition&&(portraitMode?(this.pos.x=this.posMP.x,this.pos.y=this.posMP.y):(this.pos.x=this.posML.x,this.pos.y=this.posML.y))
},draw:function(){
this.currentAnim&&this.currentAnim.draw(this.pos.x-this.offset.x-ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y)
},
kill:function(){
ig.game.removeEntity(this)
},receiveDamage:function(a){
this.health-=a;
0>=this.health&&this.kill()
},touches:function(a){
return!(this.pos.x>=a.pos.x+a.size.x||this.pos.x+this.size.x<=a.pos.x||this.pos.y>=a.pos.y+a.size.y||this.pos.y+this.size.y<=a.pos.y)
},distanceTo:function(a){
var b=this.pos.x+this.size.x/2-(a.pos.x+a.size.x/2);
a=this.pos.y+this.size.y/2-(a.pos.y+a.size.y/2);
return Math.sqrt(b*b+a*a)
},angleTo:function(a){
return Math.atan2(a.pos.y+a.size.y/2-(this.pos.y+this.size.y/2),
a.pos.x+a.size.x/2-(this.pos.x+this.size.x/2))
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
ig.Entity.checkPair=function(a,b){
a.checkAgainst&b.type&&a.check(b);
b.checkAgainst&a.type&&b.check(a);
a.collides&&b.collides&&a.collides+b.collides>ig.Entity.COLLIDES.ACTIVE&&ig.Entity.solveCollision(a,b)
};
ig.Entity.solveCollision=function(a,b){
var c=null;
if(a.collides==
ig.Entity.COLLIDES.LITE||b.collides==ig.Entity.COLLIDES.FIXED)c=a;
else if(b.collides==ig.Entity.COLLIDES.LITE||a.collides==ig.Entity.COLLIDES.FIXED)c=b;
a.last.x+a.size.x>b.last.x&&a.last.x<b.last.x+b.size.x?(a.last.y<b.last.y?ig.Entity.seperateOnYAxis(a,b,c):ig.Entity.seperateOnYAxis(b,a,c),a.collideWith(b,"y"),b.collideWith(a,"y")):a.last.y+a.size.y>b.last.y&&a.last.y<b.last.y+b.size.y&&(a.last.x<b.last.x?ig.Entity.seperateOnXAxis(a,b,c):ig.Entity.seperateOnXAxis(b,a,c),a.collideWith(b,"x"),b.collideWith(a,
"x"))
};
ig.Entity.seperateOnXAxis=function(a,b,c){
var d=a.pos.x+a.size.x-b.pos.x;
c?(c.vel.x=-c.vel.x*c.bounciness+(a===c?b:a).vel.x,b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,c==a?-d:d,0,c.size.x,c.size.y),c.pos.x=b.pos.x):(c=(a.vel.x-b.vel.x)/2,a.vel.x=-c,b.vel.x=c,c=ig.game.collisionMap.trace(a.pos.x,a.pos.y,-d/2,0,a.size.x,a.size.y),a.pos.x=Math.floor(c.pos.x),a=ig.game.collisionMap.trace(b.pos.x,b.pos.y,d/2,0,b.size.x,b.size.y),b.pos.x=Math.ceil(a.pos.x))
};
ig.Entity.seperateOnYAxis=function(a,
b,c){
var d=a.pos.y+a.size.y-b.pos.y;
if(c){
b=a===c?b:a;
c.vel.y=-c.vel.y*c.bounciness+b.vel.y;
var f=0;
c==a&&Math.abs(c.vel.y-b.vel.y)<c.minBounceVelocity&&(c.standing=!0,f=b.vel.x*ig.system.tick);
a=ig.game.collisionMap.trace(c.pos.x,c.pos.y,f,c==a?-d:d,c.size.x,c.size.y);
c.pos.y=a.pos.y;
c.pos.x=a.pos.x
}else ig.game.gravity&&(b.standing||0<a.vel.y)?(c=ig.game.collisionMap.trace(a.pos.x,a.pos.y,0,-(a.pos.y+a.size.y-b.pos.y),a.size.x,a.size.y),a.pos.y=c.pos.y,0<a.bounciness&&a.vel.y>a.minBounceVelocity?
a.vel.y*=-a.bounciness:(a.standing=!0,a.vel.y=0)):(c=(a.vel.y-b.vel.y)/2,a.vel.y=-c,b.vel.y=c,f=b.vel.x*ig.system.tick,c=ig.game.collisionMap.trace(a.pos.x,a.pos.y,f,-d/2,a.size.x,a.size.y),a.pos.y=c.pos.y,a=ig.game.collisionMap.trace(b.pos.x,b.pos.y,0,d/2,b.size.x,b.size.y),b.pos.y=a.pos.y)
}
});
ig.baked=!0;

ig.module("impact.map").defines(function(){
ig.Map=ig.Class.extend({
tilesize:8,width:1,height:1,data:[[]],name:null,init:function(a,b){
this.tilesize=a;
this.data=b;
this.height=b.length;
this.width=b[0].length
},getTile:function(a,b){
var c=Math.floor(a/this.tilesize),d=Math.floor(b/this.tilesize);
return 0<=c&&c<this.width&&0<=d&&d<this.height?this.data[d][c]:0
},setTile:function(a,b,c){
a=Math.floor(a/this.tilesize);
b=Math.floor(b/this.tilesize);
0<=a&&a<this.width&&0<=b&&b<this.height&&(this.data[b][a]=
c)
}
})
});
ig.baked=!0;

ig.module("impact.collision-map").requires("impact.map").defines(function(){
ig.CollisionMap=ig.Map.extend({
lastSlope:1,tiledef:null,init:function(a,b,f){
this.parent(a,b);
this.tiledef=f||ig.CollisionMap.defaultTileDef;
for(var m in this.tiledef)m|0>this.lastSlope&&(this.lastSlope=m|0)
},trace:function(a,b,f,m,s,y){
var t={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:a,y:b
},tile:{
x:0,y:0
}
},v=Math.ceil(Math.max(Math.abs(f),Math.abs(m))/this.tilesize);
if(1<v)for(var z=f/v,l=m/v,p=0;
p<v&&(z||l)&&!(this._traceStep(t,
a,b,z,l,s,y,f,m,p),a=t.pos.x,b=t.pos.y,t.collision.x&&(f=z=0),t.collision.y&&(m=l=0),t.collision.slope);
p++);
else this._traceStep(t,a,b,f,m,s,y,f,m,0);
return t
},_traceStep:function(a,b,f,m,s,y,t,v,z,l){
a.pos.x+=m;
a.pos.y+=s;
var p=0;
if(m){
var r=0<m?y:0,x=0>m?this.tilesize:0,p=Math.max(Math.floor(f/this.tilesize),0),M=Math.min(Math.ceil((f+t)/this.tilesize),this.height);
m=Math.floor((a.pos.x+r)/this.tilesize);
var F=Math.floor((b+r)/this.tilesize);
if(0<l||m==F||0>F||F>=this.width)F=-1;
if(0<=m&&m<this.width)for(var D=
p;
D<M&&!(-1!=F&&(p=this.data[D][F],1<p&&p<=this.lastSlope&&this._checkTileDef(a,p,b,f,v,z,y,t,F,D)));
D++)if(p=this.data[D][m],1==p||p>this.lastSlope||1<p&&this._checkTileDef(a,p,b,f,v,z,y,t,m,D)){
if(1<p&&p<=this.lastSlope&&a.collision.slope)break;
a.collision.x=!0;
a.tile.x=p;
b=a.pos.x=m*this.tilesize-r+x;
v=0;
break
}
}if(s){
r=0<s?t:0;
s=0>s?this.tilesize:0;
p=Math.max(Math.floor(a.pos.x/this.tilesize),0);
x=Math.min(Math.ceil((a.pos.x+y)/this.tilesize),this.width);
D=Math.floor((a.pos.y+r)/this.tilesize);

M=Math.floor((f+r)/this.tilesize);
if(0<l||D==M||0>M||M>=this.height)M=-1;
if(0<=D&&D<this.height)for(m=p;
m<x&&!(-1!=M&&(p=this.data[M][m],1<p&&p<=this.lastSlope&&this._checkTileDef(a,p,b,f,v,z,y,t,m,M)));
m++)if(p=this.data[D][m],1==p||p>this.lastSlope||1<p&&this._checkTileDef(a,p,b,f,v,z,y,t,m,D)){
if(1<p&&p<=this.lastSlope&&a.collision.slope)break;
a.collision.y=!0;
a.tile.y=p;
a.pos.y=D*this.tilesize-r+s;
break
}
}
},_checkTileDef:function(a,b,f,m,s,y,t,v,z,l){
var p=this.tiledef[b];
if(!p)return!1;
b=(p[2]-
p[0])*this.tilesize;
var r=(p[3]-p[1])*this.tilesize,x=p[4];
t=f+s+(0>r?t:0)-(z+p[0])*this.tilesize;
v=m+y+(0<b?v:0)-(l+p[1])*this.tilesize;
if(0<b*v-r*t){
if(0>s*-r+y*b)return x;
z=Math.sqrt(b*b+r*r);
l=r/z;
z=-b/z;
var M=t*l+v*z,p=l*M,M=z*M;
if(p*p+M*M>=s*s+y*y)return x||0.5>b*(v-y)-r*(t-s);
a.pos.x=f+s-p;
a.pos.y=m+y-M;
a.collision.slope={
x:b,y:r,nx:l,ny:z
};
return!0
}return!1
}
});
var a=1/3,b=2/3;
ig.CollisionMap.defaultTileDef={
5:[0,1,1,b,!0],6:[0,b,1,a,!0],7:[0,a,1,0,!0],3:[0,1,1,0.5,!0],4:[0,0.5,1,0,!0],2:[0,
1,1,0,!0],10:[0.5,1,1,0,!0],21:[0,1,0.5,0,!0],32:[b,1,1,0,!0],43:[a,1,b,0,!0],54:[0,1,a,0,!0],27:[0,0,1,a,!0],28:[0,a,1,b,!0],29:[0,b,1,1,!0],25:[0,0,1,0.5,!0],26:[0,0.5,1,1,!0],24:[0,0,1,1,!0],11:[0,0,0.5,1,!0],22:[0.5,0,1,1,!0],33:[0,0,a,1,!0],44:[a,0,b,1,!0],55:[b,0,1,1,!0],16:[1,a,0,0,!0],17:[1,b,0,a,!0],18:[1,1,0,b,!0],14:[1,0.5,0,0,!0],15:[1,1,0,0.5,!0],13:[1,1,0,0,!0],8:[0.5,1,0,0,!0],19:[1,1,0.5,0,!0],30:[a,1,0,0,!0],41:[b,1,a,0,!0],52:[1,1,b,0,!0],38:[1,b,0,1,!0],39:[1,a,0,b,!0],40:[1,0,
0,a,!0],36:[1,0.5,0,1,!0],37:[1,0,0,0.5,!0],35:[1,0,0,1,!0],9:[1,0,0.5,1,!0],20:[0.5,0,0,1,!0],31:[1,0,b,1,!0],42:[b,0,a,1,!0],53:[a,0,0,1,!0],12:[0,0,1,0,!1],23:[1,1,0,1,!1],34:[1,0,1,1,!1],45:[0,1,0,0,!1]
};
ig.CollisionMap.staticNoCollision={
trace:function(a,b,f,m){
return{
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:a+f,y:b+m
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

},init:function(a,b,c){
this.parent(a,b);
this.setTileset(c)
},setTileset:function(a){
this.tilesetName=a instanceof ig.Image?a.path:a;
this.tiles=new ig.Image(this.tilesetName);
this.preRenderedChunks=null
},setScreenPos:function(a,
b){
this.scroll.x=a/this.distance;
this.scroll.y=b/this.distance
},preRenderMapToChunks:function(){
var a=this.width*this.tilesize*ig.system.scale,b=this.height*this.tilesize*ig.system.scale,c=Math.ceil(a/this.chunkSize),d=Math.ceil(b/this.chunkSize);
this.preRenderedChunks=[];
for(var f=0;
f<d;
f++){
this.preRenderedChunks[f]=[];
for(var m=0;
m<c;
m++)this.preRenderedChunks[f][m]=this.preRenderChunk(m,f,m==c-1?a-m*this.chunkSize:this.chunkSize,f==d-1?b-f*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(a,
b,c,d){
var f=c/this.tilesize/ig.system.scale+1,m=d/this.tilesize/ig.system.scale+1,s=a*this.chunkSize/ig.system.scale%this.tilesize,y=b*this.chunkSize/ig.system.scale%this.tilesize;
a=Math.floor(a*this.chunkSize/this.tilesize/ig.system.scale);
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
var t=ig.$new("canvas");
t.width=c;
t.height=d;
c=ig.system.context;
ig.system.context=t.getContext("2d");
for(d=0;
d<f;
d++)for(var v=0;
v<m;
v++)if(d+a<this.width&&v+b<this.height){
var z=this.data[v+b][d+a];

z&&this.tiles.drawTile(d*this.tilesize-s,v*this.tilesize-y,z-1,this.tilesize)
}ig.system.context=c;
return t
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var a=ig.system.getDrawPos(this.scroll.x),b=ig.system.getDrawPos(this.scroll.y);
this.repeat&&(a%=this.width*this.tilesize*ig.system.scale,b%=this.height*this.tilesize*ig.system.scale);
var c=Math.max(Math.floor(a/
this.chunkSize),0),d=Math.max(Math.floor(b/this.chunkSize),0),f=Math.ceil((a+ig.system.realWidth)/this.chunkSize),m=Math.ceil((b+ig.system.realHeight)/this.chunkSize),s=this.preRenderedChunks[0].length,y=this.preRenderedChunks.length;
this.repeat||(f=Math.min(f,s),m=Math.min(m,y));
for(var t=0;
d<m;
d++){
for(var v=0,z=c;
z<f;
z++){
var l=this.preRenderedChunks[d%y][z%s],p=-a+z*this.chunkSize-v,r=-b+d*this.chunkSize-t;
ig.system.context.drawImage(l,p,r);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle=
"#f0f",ig.system.context.strokeRect(p,r,this.chunkSize,this.chunkSize));
this.repeat&&l.width<this.chunkSize&&p+l.width<ig.system.realWidth&&(v=this.chunkSize-l.width,f++)
}this.repeat&&l.height<this.chunkSize&&r+l.height<ig.system.realHeight&&(t=this.chunkSize-l.height,m++)
}
},drawTiled:function(){
for(var a=0,b=null,c=(this.scroll.x/this.tilesize).toInt(),d=(this.scroll.y/this.tilesize).toInt(),f=this.scroll.x%this.tilesize,m=this.scroll.y%this.tilesize,s=-f-this.tilesize,f=ig.system.width+this.tilesize-
f,y=ig.system.height+this.tilesize-m,t=-1,m=-m-this.tilesize;
m<y;
t++,m+=this.tilesize){
var v=t+d;
if(v>=this.height||0>v){
if(!this.repeat)continue;
v=0<v?v%this.height:(v+1)%this.height+this.height-1
}for(var z=-1,l=s;
l<f;
z++,l+=this.tilesize){
a=z+c;
if(a>=this.width||0>a){
if(!this.repeat)continue;
a=0<a?a%this.width:(a+1)%this.width+this.width-1
}if(a=this.data[v][a])(b=this.anims[a-1])?b.draw(l,m):this.tiles.drawTile(l,m,a-1,this.tilesize)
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

},autoSort:!0,sortBy:null,cellSize:64,_deferredKill:[],_levelToLoad:null,_doSortEntities:!1,paused:!1,staticInstantiate:function(){
this.sortBy=this.sortBy||ig.Game.SORT.Z_INDEX;

ig.game=this;
return null
},loadLevelWithoutEntities:function(a){
this.screen={
x:0,y:0
};
this.collisionMap=ig.CollisionMap.staticNoCollision;
this.backgroundMaps=[];
for(var b=0;
b<a.layer.length;
b++){
var c=a.layer[b];
if("collision"==c.name)this.collisionMap=new ig.CollisionMap(c.tilesize,c.data);
else{
var d=new ig.BackgroundMap(c.tilesize,c.data,c.tilesetName);
d.anims=this.backgroundAnims[c.tilesetName]||{

};
d.repeat=c.repeat;
d.distance=c.distance;
d.foreground=!!c.foreground;
d.preRender=!!c.preRender;
d.name=
c.name;
this.backgroundMaps.push(d)
}
}
},loadLevel:function(a){
this.paused=!1;
ig.game.globalTimer.unpause();
this.screen={
x:0,y:0
};
this.entities=[];
this.namedEntities={

};
for(var b=0;
b<a.entities.length;
b++){
var c=a.entities[b];
this.spawnEntity(c.type,c.x,c.y,c.settings)
}this.sortEntities();
this.collisionMap=ig.CollisionMap.staticNoCollision;
this.backgroundMaps=[];
for(b=0;
b<a.layer.length;
b++)if(c=a.layer[b],"collision"==c.name)this.collisionMap=new ig.CollisionMap(c.tilesize,c.data);
else{
var d=new ig.BackgroundMap(c.tilesize,
c.data,c.tilesetName);
d.anims=this.backgroundAnims[c.tilesetName]||{

};
d.repeat=c.repeat;
d.distance=c.distance;
d.foreground=!!c.foreground;
d.preRender=!!c.preRender;
d.name=c.name;
this.backgroundMaps.push(d)
}for(b=0;
b<this.entities.length;
b++)this.entities[b].ready()
},loadLevelDeferred:function(a){
this._levelToLoad=a
},getMapByName:function(a){
if("collision"==a)return this.collisionMap;
for(var b=0;
b<this.backgroundMaps.length;
b++)if(this.backgroundMaps[b].name==a)return this.backgroundMaps[b];
return null
},
getEntityByName:function(a){
return this.namedEntities[a]
},getEntitiesByType:function(a){
a="string"===typeof a?ig.global[a]:a;
for(var b=[],c=0;
c<this.entities.length;
c++){
var d=this.entities[c];
d instanceof a&&!d._killed&&b.push(d)
}return b
},spawnEntity:function(a,b,c,d){
var f="string"===typeof a?ig.global[a]:a;
if(!f)throw"Can't spawn entity of type "+a;
a=new f(b,c,d||{

});
this.entities.push(a);
a.name&&(this.namedEntities[a.name]=a);
return a
},sortEntities:function(){
this.entities.sort(this.sortBy)
},
sortEntitiesDeferred:function(){
this._doSortEntities=!0
},removeEntity:function(a){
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
for(var b in this.backgroundAnims){
var a=this.backgroundAnims[b],c;
for(c in a)a[c].update()
}
},updateEntities:function(){
for(var a=0;
a<this.entities.length;
a++){
var b=this.entities[a];
b._killed||b.update()
}
},draw:function(){
this.clearColor&&ig.system.clear(this.clearColor);
this._rscreen.x=ig.system.getDrawPos(this.screen.x)/ig.system.scale;
this._rscreen.y=ig.system.getDrawPos(this.screen.y)/
ig.system.scale;
var a;
for(a=0;
a<this.backgroundMaps.length;
a++){
var b=this.backgroundMaps[a];
if(b.foreground)break;
b.setScreenPos(this.screen.x,this.screen.y);
b.draw()
}this.drawEntities();
for(a;
a<this.backgroundMaps.length;
a++)b=this.backgroundMaps[a],b.setScreenPos(this.screen.x,this.screen.y),b.draw()
},drawEntities:function(){
for(var a=0;
a<this.entities.length;
a++)this.entities[a].draw()
},checkEntities:function(){
for(var a={

},b=0;
b<this.entities.length;
b++){
var c=this.entities[b];
if(ig.game.paused){
if(c.ignorePause&&
!(c.type==ig.Entity.TYPE.NONE&&c.checkAgainst==ig.Entity.TYPE.NONE&&c.collides==ig.Entity.COLLIDES.NEVER))for(var d={

},f=Math.floor(c.pos.x/this.cellSize),m=Math.floor(c.pos.y/this.cellSize),s=Math.floor((c.pos.x+c.size.x)/this.cellSize)+1,y=Math.floor((c.pos.y+c.size.y)/this.cellSize)+1;
f<s;
f++)for(var t=m;
t<y;
t++)if(a[f])if(a[f][t]){
for(var v=a[f][t],z=0;
z<v.length;
z++)c.touches(v[z])&&!d[v[z].id]&&(d[v[z].id]=!0,ig.Entity.checkPair(c,v[z]));
v.push(c)
}else a[f][t]=[c];
else a[f]={

},a[f][t]=[c]
}else if(!(c.type==
ig.Entity.TYPE.NONE&&c.checkAgainst==ig.Entity.TYPE.NONE&&c.collides==ig.Entity.COLLIDES.NEVER)){
d={

};
f=Math.floor(c.pos.x/this.cellSize);
m=Math.floor(c.pos.y/this.cellSize);
s=Math.floor((c.pos.x+c.size.x)/this.cellSize)+1;
for(y=Math.floor((c.pos.y+c.size.y)/this.cellSize)+1;
f<s;
f++)for(t=m;
t<y;
t++)if(a[f])if(a[f][t]){
v=a[f][t];
for(z=0;
z<v.length;
z++)c.touches(v[z])&&!d[v[z].id]&&(d[v[z].id]=!0,ig.Entity.checkPair(c,v[z]));
v.push(c)
}else a[f][t]=[c];
else a[f]={

},a[f][t]=[c]
}
}
}
});
ig.Game.SORT={
Z_INDEX:function(a,
b){
return a.zIndex-b.zIndex
},POS_X:function(a,b){
return a.pos.x+a.size.x-(b.pos.x+b.size.x)
},POS_Y:function(a,b){
return a.pos.y+a.size.y-(b.pos.y+b.size.y)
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
this.panelMenu.innerHTML='<div class="ig_debug_head">Impact.Debug:</div>';
this.panelMenu.className="ig_debug_panel_menu";
this.container.appendChild(this.panelMenu);
this.numberContainer=ig.$new("div");
this.numberContainer.className="ig_debug_stats";
this.panelMenu.appendChild(this.numberContainer);
window.console&&window.console.log&&window.console.assert&&(ig.log=console.log.bind?console.log.bind(console):console.log,ig.assert=console.assert.bind?console.assert.bind(console):
console.assert);
ig.show=this.showNumber.bind(this)
},addNumber:function(a){
var b=ig.$new("span");
this.numberContainer.appendChild(b);
this.numberContainer.appendChild(document.createTextNode(a));
this.numbers[a]=b
},showNumber:function(a,b,c){
this.numbers[a]||this.addNumber(a,c);
this.numbers[a].textContent=b
},addPanel:function(a){
var b=new a.type(a.name,a.label);
if(a.options)for(var c=0;
c<a.options.length;
c++){
var d=a.options[c];
b.addOption(new ig.DebugOption(d.name,d.object,d.property))
}this.panels[b.name]=
b;
b.container.style.display="none";
this.container.appendChild(b.container);
a=ig.$new("div");
a.className="ig_debug_menu_item";
a.textContent=b.label;
a.addEventListener("click",function(){
this.togglePanel(b)
}.bind(this),!1);
b.menuItem=a;
d=!1;
for(c=1;
c<this.panelMenu.childNodes.length;
c++){
var f=this.panelMenu.childNodes[c];
if(f.textContent>b.label){
this.panelMenu.insertBefore(a,f);
d=!0;
break
}
}d||this.panelMenu.appendChild(a)
},showPanel:function(a){
this.togglePanel(this.panels[a])
},togglePanel:function(a){
a!=
this.activePanel&&this.activePanel&&(this.activePanel.toggle(!1),this.activePanel.menuItem.className="ig_debug_menu_item",this.activePanel=null);
var b="block"!=a.container.style.display;
a.toggle(b);
a.menuItem.className="ig_debug_menu_item"+(b?" active":"");
b&&(this.activePanel=a)
},ready:function(){
for(var a in this.panels)this.panels[a].ready()
},beforeRun:function(){
var a=Date.now();
this.debugTickAvg=0.8*this.debugTickAvg+0.2*(a-this.debugRealTime);
this.debugRealTime=a;
this.activePanel&&this.activePanel.beforeRun()
},
afterRun:function(){
var a=Date.now()-this.debugRealTime;
this.debugTime=0.8*this.debugTime+0.2*a;
this.activePanel&&this.activePanel.afterRun();
this.showNumber("ms",this.debugTime.toFixed(2));
this.showNumber("fps",Math.round(1E3/this.debugTickAvg));
this.showNumber("draws",ig.Image.drawCount);
ig.game&&ig.game.entities&&this.showNumber("entities",ig.game.entities.length);
ig.Image.drawCount=0
}
});
ig.DebugPanel=ig.Class.extend({
active:!1,container:null,options:[],panels:[],label:"",name:"",init:function(a,
b){
this.name=a;
this.label=b;
this.container=ig.$new("div");
this.container.className="ig_debug_panel "+this.name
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
name:"",labelName:"",className:"ig_debug_option",
label:null,mark:null,container:null,active:!1,colors:{
enabled:"#fff",disabled:"#444"
},init:function(a,b,c){
this.name=a;
this.object=b;
this.property=c;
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
var a=this.pos.x+this.size.x/2,b=this.pos.y+this.size.y/2;
this._debugDrawLine(this.colors.velocities,a,b,a+this.vel.x,b+this.vel.y)
}if(ig.Entity._debugShowNames&&(this.name&&(ig.system.context.fillStyle=this.colors.names,ig.system.context.fillText(this.name,ig.system.getDrawPos(this.pos.x-ig.game.screen.x),ig.system.getDrawPos(this.pos.y-ig.game.screen.y))),"object"==typeof this.target))for(var c in this.target)(a=ig.game.getEntityByName(this.target[c]))&&
this._debugDrawLine(this.colors.names,this.pos.x+this.size.x/2,this.pos.y+this.size.y/2,a.pos.x+a.size.x/2,a.pos.y+a.size.y/2)
},_debugDrawLine:function(a,b,c,d,f){
ig.system.context.strokeStyle=a;
ig.system.context.lineWidth=1;
ig.system.context.beginPath();
ig.system.context.moveTo(ig.system.getDrawPos(b-ig.game.screen.x),ig.system.getDrawPos(c-ig.game.screen.y));
ig.system.context.lineTo(ig.system.getDrawPos(d-ig.game.screen.x),ig.system.getDrawPos(f-ig.game.screen.y));
ig.system.context.stroke();
ig.system.context.closePath()
}
});

ig.Entity._debugEnableChecks=!0;
ig.Entity._debugShowBoxes=!1;
ig.Entity._debugShowVelocities=!1;
ig.Entity._debugShowNames=!1;
ig.Entity.oldCheckPair=ig.Entity.checkPair;
ig.Entity.checkPair=function(a,b){
ig.Entity._debugEnableChecks&&ig.Entity.oldCheckPair(a,b)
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
loadLevel:function(a){
this.parent(a);
ig.debug.panels.maps.load(this)
}
});
ig.DebugMapsPanel=ig.DebugPanel.extend({
maps:[],mapScreens:[],init:function(a,b){
this.parent(a,b);
this.load()
},load:function(a){
this.options=[];
this.panels=[];
if(!a||!a.backgroundMaps.length)this.container.innerHTML="<em>No Maps Loaded</em>";
else{
this.maps=a.backgroundMaps;
this.mapScreens=
[];
this.container.innerHTML="";
for(a=0;
a<this.maps.length;
a++){
var b=this.maps[a],c=new ig.DebugPanel(a,"Layer "+a),d=new ig.$new("strong");
d.textContent=a+": "+b.tiles.path;
c.container.appendChild(d);
c.addOption(new ig.DebugOption("Enabled",b,"enabled"));
c.addOption(new ig.DebugOption("Pre Rendered",b,"preRender"));
c.addOption(new ig.DebugOption("Show Chunks",b,"debugChunks"));
this.generateMiniMap(c,b,a);
this.addPanel(c)
}
}
},generateMiniMap:function(a,b,c){
var d=ig.system.scale,f=ig.$new("canvas"),
m=f.getContext("2d"),s=b.tiles.width*d,y=b.tiles.height*d,t=s/b.tilesize;
m.drawImage(b.tiles.data,0,0,s,y,0,0,t,y/b.tilesize);
m=ig.$new("canvas");
m.width=b.width*d;
m.height=b.height*d;
var v=m.getContext("2d");
ig.game.clearColor&&(v.fillStyle=ig.game.clearColor,v.fillRect(0,0,s,y));
for(y=s=0;
y<b.width;
y++)for(var z=0;
z<b.height;
z++)(s=b.data[z][y])&&v.drawImage(f,Math.floor((s-1)*d%t),Math.floor((s-1)*d/t)*d,d,d,y*d,z*d,d,d);
f=ig.$new("div");
f.className="ig_debug_map_container";
f.style.width=b.width*
d+"px";
f.style.height=b.height*d+"px";
t=ig.$new("div");
t.className="ig_debug_map_screen";
t.style.width=ig.system.width/b.tilesize*d-2+"px";
t.style.height=ig.system.height/b.tilesize*d-2+"px";
this.mapScreens[c]=t;
f.appendChild(m);
f.appendChild(t);
a.container.appendChild(f)
},afterRun:function(){
for(var a=ig.system.scale,b=0;
b<this.maps.length;
b++){
var c=this.maps[b],d=this.mapScreens[b];
if(c&&d){
var f=c.scroll.x/c.tilesize,m=c.scroll.y/c.tilesize;
c.repeat&&(f%=c.width,m%=c.height);
d.style.left=f*a+
"px";
d.style.top=m*a+"px"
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
ms:64,timeBeforeRun:0,init:function(a,b){
this.parent(a,b);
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
},addGraphMark:function(a,b){
var c=ig.$new("span");
c.className="ig_debug_graph_mark";
c.textContent=a;
c.style.top=b.round()+"px";
this.container.appendChild(c)
},addClock:function(a,b,
c){
var d=ig.$new("span");
d.className="ig_debug_legend_color";
d.style.backgroundColor=c;
var f=ig.$new("span");
f.className="ig_debug_legend_number";
f.appendChild(document.createTextNode("0"));
var m=ig.$new("span");
m.className="ig_debug_legend";
m.appendChild(d);
m.appendChild(document.createTextNode(b+" ("));
m.appendChild(f);
m.appendChild(document.createTextNode("ms)"));
this.container.appendChild(m);
this.clocks[a]={
description:b,color:c,current:0,start:Date.now(),avg:0,html:f
}
},beginClock:function(a,
b){
this.clocks[a].start=Date.now()+(b||0)
},endClock:function(a){
a=this.clocks[a];
a.current=Math.round(Date.now()-a.start);
a.avg=0.8*a.avg+0.2*a.current
},mark:function(a,b){
this.active&&this.marks.push({
msg:a,color:b||"#fff"
})
},beforeRun:function(){
this.endClock("lag");
this.timeBeforeRun=Date.now()
},afterRun:function(){
var a=Date.now()-this.timeBeforeRun;
this.beginClock("lag",Math.max(1E3/ig.system.fps-a,0));
var a=this.graph.width-1,b=this.height;
this.ctx.drawImage(this.graph,-1,0);
this.ctx.fillStyle=
"#000";
this.ctx.fillRect(a,0,1,this.height);
this.ctx.fillStyle="#444";
this.ctx.fillRect(a,this.mark16ms,1,1);
this.ctx.fillStyle="#444";
this.ctx.fillRect(a,this.mark33ms,1,1);
for(var c in this.clocks){
var d=this.clocks[c];
d.html.textContent=d.avg.toFixed(2);
if(d.color&&0<d.current){
this.ctx.fillStyle=d.color;
var f=d.current*this.msHeight,b=b-f;
this.ctx.fillRect(a,b,1,f);
d.current=0
}
}this.ctx.textAlign="right";
this.ctx.textBaseline="top";
this.ctx.globalAlpha=0.5;
for(c=0;
c<this.marks.length;
c++)b=this.marks[c],
this.ctx.fillStyle=b.color,this.ctx.fillRect(a,0,1,this.height),b.msg&&(this.ctx.fillText(b.msg,a-1,this.textY),this.textY=(this.textY+8)%32);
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

ig.module("plugins.camera").requires("impact.impact").defines(function(){
ig.Camera=ig.Class.extend({
trap:{
pos:{
x:0,y:0
},size:{
x:16,y:16
}
},max:{
x:0,y:0
},offset:{
x:0,y:0
},pos:{
x:0,y:0
},damping:5,lookAhead:{
x:0,y:0
},currentLookAhead:{
x:0,y:0
},debug:!1,init:function(a,b,c){
this.offset.x=a;
this.offset.y=b;
this.damping=c
},set:function(a){
this.pos.x=a.pos.x-this.offset.x;
this.pos.y=a.pos.y-this.offset.y;
this.trap.pos.x=a.pos.x-this.trap.size.x/2;
this.trap.pos.y=a.pos.y-this.trap.size.y
},follow:function(a){
this.pos.x=
this.move("x",a.pos.x,a.size.x);
this.pos.y=this.move("y",a.pos.y,a.size.y);
ig.game.screen.x=this.pos.x;
ig.game.screen.y=this.pos.y
},move:function(a,b,c){
b<this.trap.pos[a]?(this.trap.pos[a]=b,this.currentLookAhead[a]=this.lookAhead[a]):b+c>this.trap.pos[a]+this.trap.size[a]&&(this.trap.pos[a]=b+c-this.trap.size[a],this.currentLookAhead[a]=-this.lookAhead[a]);
return(this.pos[a]-(this.pos[a]-this.trap.pos[a]+this.offset[a]+this.currentLookAhead[a])*ig.system.tick*this.damping).limit(0,this.max[a])
},
draw:function(){
this.debug&&(ig.system.context.fillStyle="rgba(255,0,255,0.3)",ig.system.context.fillRect((this.trap.pos.x-this.pos.x)*ig.system.scale,(this.trap.pos.y-this.pos.y)*ig.system.scale,this.trap.size.x*ig.system.scale,this.trap.size.y*ig.system.scale))
}
})
});
ig.baked=!0;

ig.module("plugins.splash-loader").requires("impact.loader","impact.animation").defines(function(){
ig.SplashLoader=ig.Loader.extend({
splash:new ig.Image("media/graphics/splash/mobile/portrait/cover.jpg"),loadFrame:new ig.Image("media/graphics/splash/frame.png"),bar:new ig.Image("media/graphics/splash/bar.png"),init:function(a,b){
this.parent(a,b);
ig.ua.mobile&&_SETTINGS.Ad.Mobile.Preroll.Enabled&&MobileAdInGamePreroll.Initialize()
},end:function(){
this.parent();
var a=0<=document.URL.indexOf("localhost")?
500:3E3;
window.setTimeout("ig.system.setGame(MyGame)",a)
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
var a,b,c;
a=this.loadFrame.width;
b=this.loadFrame.height;
c=0.5*ig.system.width-a/2;
this.splash.draw(0,0);
this.loadFrame.draw(c,360);
this.bar.draw(c,360,0,0,a*this._drawStatus,b)
}
})
});
ig.baked=!0;

ig.module("plugins.tween").requires("impact.entity").defines(function(){
Array.prototype.indexOf||(Array.prototype.indexOf=function(a){
for(var b=0;
b<this.length;
++b)if(this[b]===a)return b;
return-1
});
ig.Entity.prototype.tweens=[];
ig.Entity.prototype._preTweenUpdate=ig.Entity.prototype.update;
ig.Entity.prototype.update=function(){
this._preTweenUpdate();
if(0<this.tweens.length){
for(var a=[],b=0;
b<this.tweens.length;
b++)this.tweens[b].update(),this.tweens[b].complete||a.push(this.tweens[b]);
this.tweens=
a
}
};
ig.Entity.prototype.tween=function(a,b,c){
a=new ig.Tween(this,a,b,c);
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
for(var b=0;
b<this.tweens.length;
b++)this.tweens[b].stop(a)
};
ig.Tween=function(a,b,c,d){
var f={

},m={

},s={

},y=0,t=!1,v=!1,z=!1;
this.duration=c;
this.paused=
this.complete=!1;
this.easing=ig.Tween.Easing.Linear.EaseNone;
this.onComplete=!1;
this.loop=this.delay=0;
this.loopCount=-1;
ig.merge(this,d);
this.loopNum=this.loopCount;
this.chain=function(a){
z=a
};
this.initEnd=function(a,b,c){
if("object"!==typeof b[a])c[a]=b[a];
else for(subprop in b[a])c[a]||(c[a]={

}),this.initEnd(subprop,b[a],c[a])
};
this.initStart=function(a,b,c,d){
if("object"!==typeof c[a])"undefined"!==typeof b[a]&&(d[a]=c[a]);
else for(subprop in c[a])d[a]||(d[a]={

}),"undefined"!==typeof b[a]&&this.initStart(subprop,
b[a],c[a],d[a])
};
this.start=function(){
this.paused=this.complete=!1;
this.loopNum=this.loopCount;
y=0;
-1==a.tweens.indexOf(this)&&a.tweens.push(this);
v=!0;
t=new ig.Timer;
for(var c in b)this.initEnd(c,b,m);
for(c in m)this.initStart(c,m,a,f),this.initDelta(c,s,a,m)
};
this.initDelta=function(a,b,c,d){
if("object"!==typeof d[a])b[a]=d[a]-c[a];
else for(subprop in d[a])b[a]||(b[a]={

}),this.initDelta(subprop,b[a],c[a],d[a])
};
this.propUpdate=function(a,b,c,d,f){
if("object"!==typeof c[a])b[a]="undefined"!=typeof c[a]?
c[a]+d[a]*f:b[a];
else for(subprop in c[a])this.propUpdate(subprop,b[a],c[a],d[a],f)
};
this.propSet=function(a,b,c){
if("object"!==typeof b[a])c[a]=b[a];
else for(subprop in b[a])c[a]||(c[a]={

}),this.propSet(subprop,b[a],c[a])
};
this.update=function(){
if(!v)return!1;
if(this.delay){
if(t.delta()<this.delay)return;
this.delay=0;
t.reset()
}if(this.paused||this.complete)return!1;
var b=(t.delta()+y)/this.duration,b=1<b?1:b,c=this.easing(b);
for(property in s)this.propUpdate(property,a,f,s,c);
if(1<=b){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
z&&z.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in f)this.propSet(property,f,a);
y=0;
t.reset();
-1!=this.loopNum&&this.loopNum--
}else if(this.loop==ig.Tween.Loop.Reverse){
b={

};
c={

};
ig.merge(b,m);
ig.merge(c,f);
ig.merge(f,b);
ig.merge(m,c);
for(property in m)this.initDelta(property,s,a,m);
y=0;
t.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
y+=t.delta()
};
this.resume=function(){
this.paused=
!1;
t.reset()
};
this.stop=function(a){
a&&(this.loop=this.complete=this.paused=!1,y+=c,this.update());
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
var b,c=0.1,d=0.4;
if(0==a)return 0;
if(1==a)return 1;
d||(d=0.3);
!c||1>c?(c=1,b=d/4):b=d/(2*Math.PI)*Math.asin(1/c);
return-(c*Math.pow(2,10*(a-=1))*Math.sin(2*(a-b)*Math.PI/d))
};
ig.Tween.Easing.Elastic.EaseOut=function(a){
var b,c=0.1,d=0.4;
if(0==a)return 0;
if(1==a)return 1;
d||(d=0.3);
!c||1>c?(c=1,b=d/4):b=d/(2*Math.PI)*Math.asin(1/c);
return c*Math.pow(2,-10*a)*Math.sin(2*(a-b)*Math.PI/d)+1
};
ig.Tween.Easing.Elastic.EaseInOut=function(a){
var b,c=0.1,d=0.4;
if(0==a)return 0;
if(1==a)return 1;

d||(d=0.3);
!c||1>c?(c=1,b=d/4):b=d/(2*Math.PI)*Math.asin(1/c);
return 1>(a*=2)?-0.5*c*Math.pow(2,10*(a-=1))*Math.sin(2*(a-b)*Math.PI/d):0.5*c*Math.pow(2,-10*(a-=1))*Math.sin(2*(a-b)*Math.PI/d)+1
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

ig.module("plugins.language").defines(function(){
ig.Language=ig.Class.extend({
strings:{
en:{
Splash:{
Loading:"Loading ...",LogoLine1:"A Next Mobile production",LogoLine2:"with Next Media Animation",LogoLine3:"none"
},Game:{
SelectPlayer:"Select Player",Win:"You win!",Lose:"You lose!",Score:"Score",Time:"Time"
},Login:{
AskLogin:"Would you like to login?",WhyLogin:"Save high scores, compete with friends",PlayAsGuest:"Play as guest",WhyPlayAsGuest:"No saving scores"
},Leaderboard:{
Title:"Global scores"
},Instructions:{
Title:"Instructions",
Description:"Direct the Twitter birds into the trashcan while avoiding the reporters. Hit the reporters or Twitter birds with good news to stop them.",StartButton:"Start Button"
},FacebookPostToFeed:{
Title:"\u634d\u885b\u91e3\u9b5a\u53f0!!",Caption:"\u4fdd\u91e3\u7684\u8271\u9245\u4efb\u52d9\u5c31\u4ea4\u5728\u4f60\u624b\u4e0a\u4e86",Description:"\u81ea\u7531\u9078\u64c7\u626e\u6f14\u4ee3\u8868\u4e2d\u570b\u7684\u718a\u8c93\u7832\u5175\u5718\uff0c\u6216\u662f\u4ee3\u8868\u65e5\u672c\u7684\u76f8\u64b2\u5de8\u7832\uff0c\u6253\u7206\u4f01\u5716\u5360\u9818\u91e3\u9b5a\u53f0\u7684\u6575\u4eba\u5011\uff0c\u91e3\u9b5a\u53f0\u7684\u547d\u904b...\u7531\u4f60\u6c7a\u5b9a!",
Link:"http://defenddiaoyutai.com",Picture:"media/graphics/splash/desktop/cover.jpg"
},Results:{
Title:"High score",Congratulations:"Congratulations, your score is",Points:"points",ButtonPostToFacebook:"Post to Facebook",WhyButtonPostToFacebook:"Share your high score, compete with your friends!",ButtonShowLeaderboard:"Show global leaderboard",ButtonReplay:"Replay",ButtonEmail:"Email friend",EmailRecipient:"",EmailSubject:"Defend the Diaoyu Islands",EmailBody:"Hello, check this awesome game by Next Media Animation\uff01, %0A%0Ahttp://senkakusavior.com"
}
},
zh:{
Splash:{
Loading:"Loading ...",LogoLine1:"Next Mobile \u88fd\u4f5c",LogoLine2:"Next Media Animation \u5408\u88fd",LogoLine3:"none"
},Game:{
SelectPlayer:"\u9078\u64c7\u570b\u5bb6",Win:"You win!",Lose:"You lose!",Score:"Score",Time:"Time"
},Login:{
AskLogin:"\u767b\u5165Facebook",WhyLogin:"\u8ddf\u670b\u53cb\u6bd4\u4e00\u6bd4\uff0c\u770b\u8ab0\u6bd4\u8f03\u53b2\u5bb3\uff01",PlayAsGuest:"\u4e0d\u767b\u5165\uff0c\u76f4\u63a5\u73a9",WhyPlayAsGuest:"\u5206\u6578\u4e0d\u6703\u88ab\u8a18\u9304"
},Leaderboard:{
Title:"\u5168\u7403\u73a9\u5bb6\u5206\u6578"
},
Instructions:{
Title:"Instructions",Description:"Direct the Twitter birds into the trashcan while avoiding the reporters. Hit the reporters or Twitter birds with good news to stop them.",StartButton:"Start Button"
},FacebookPostToFeed:{
Title:"\u634d\u885b\u91e3\u9b5a\u53f0!!",Caption:"\u4fdd\u91e3\u7684\u8271\u9245\u4efb\u52d9\u5c31\u4ea4\u5728\u4f60\u624b\u4e0a\u4e86",Description:"\u81ea\u7531\u9078\u64c7\u626e\u6f14\u4ee3\u8868\u4e2d\u570b\u7684\u5a01\u731b\u718a\u8c93\uff0c\u6216\u662f\u4ee3\u8868\u65e5\u672c\u7684\u5fcd\u8005\u5175\u5718\uff0c\u653b\u64ca\u4f01\u5716\u5360\u9818\u91e3\u9b5a\u53f0\u7684\u6575\u4eba\u5011\uff0c\u91e3\u9b5a\u53f0\u7684\u547d\u904b...\u7531\u4f60\u6c7a\u5b9a!",
Link:"http://defenddiaoyutai.com",Picture:"media/graphics/splash/desktop/cover.jpg"
},Results:{
Title:"\u9ad8\u5206",Congratulations:"\u606d\u559c\uff01\u4f60\u7684\u9ad8\u5206\u662f",Points:"points",ButtonPostToFacebook:"Facebook\u5206\u4eab",WhyButtonPostToFacebook:"\u516c\u5e03\u4f60\u7684\u9ad8\u5206\uff0c\u8ddf\u670b\u53cb\u6bd4\u9ad8\u4e0b",ButtonShowLeaderboard:"\u6392\u884c\u699c",ButtonReplay:"\u518d\u73a9\u4e00\u6b21",ButtonEmail:"\u5206\u4eab",EmailRecipient:"",EmailSubject:"\u634d\u885b\u91e3\u9b5a\u53f0!!",
EmailBody:"\u89aa\u611b\u7684\u904a\u6232\u73a9\u5bb6\uff0c\u4fdd\u885b\u91e3\u9b5a\u53f0\u7684\u8271\u9245\u4efb\u52d9\u5c31\u4ea4\u5728\u4f60\u624b\u4e0a\u4e86\uff01, %0A%0A Ahttp://defenddiaoyutai.com"
}
},jp:{
Splash:{
Loading:"Loading ...",LogoLine1:"Next Mobile \u5236\u4f5c",LogoLine2:"Next Media Animation \u5171\u540c\u5236\u4f5c",LogoLine3:"none"
},Game:{
SelectPlayer:"Select Player",Win:"You win!",Lose:"You lose!",Score:"Score",Time:"Time"
},Login:{
AskLogin:"\u30d5\u30a7\u30a4\u30b9\u30d6\u30c3\u30af\u306b\u30ed\u30b0\u30a4\u30f3",
WhyLogin:"\u53cb\u9054\u3068\u30cf\u30a4\u30b9\u30b3\u30a2\u3092\u30b7\u30a7\u30a2\u3057\u3088\u3046",PlayAsGuest:"\u30b2\u30b9\u30c8\u3067\u904a\u3076",WhyPlayAsGuest:"\u30b9\u30b3\u30a2\u306f\u8a18\u9332\u3055\u308c\u307e\u305b\u3093"
},Leaderboard:{
Title:"\u30b9\u30b3\u30a2\u30e9\u30f3\u30ad\u30f3\u30b0"
},Instructions:{
Title:"Instructions",Description:"Direct the Twitter birds into the trashcan while avoiding the reporters. Hit the reporters or Twitter birds with good news to stop them.",StartButton:"Start Button"
},
FacebookPostToFeed:{
Title:"\u5c16\u95a3\u8af8\u5cf6\u3092\u6b7b\u5b88\u305b\u3088!!",Caption:"\u6575\u56fd\u306e\u731b\u653b\u3092\u51cc\u304e\u3001\u81ea\u56fd\u306e\u9818\u571f\u3092\u5b88\u308a\u5207\u308c\uff01",Description:"\u30cb\u30f3\u30b8\u30e3\u8ecd\uff08\u65e5\u672c\uff09\u3068\u30d1\u30f3\u30c0\u8ecd\uff08\u4e2d\u56fd\uff09\u306e\u3069\u3061\u3089\u304b\u3092\u9078\u3073\u3001\u6575\u56fd\u306e\u4e0a\u9678\u3092\u9632\u3052\u3002\u5c16\u95a3\u8af8\u5cf6\u306e\u547d\u904b\u3092\u63e1\u308b\u306e\u306f\u30ad\u30df\u3060\uff01",
Link:"http://savesenkaku.com",Picture:"media/graphics/splash/desktop/cover.jpg"
},Results:{
Title:"\u30cf\u30a4\u30b9\u30b3\u30a2",Congratulations:"\u304a\u3081\u3067\u3068\u3046\uff01\u30cf\u30a4\u30b9\u30b3\u30a2\u306f",Points:"points",ButtonPostToFacebook:"\u30d5\u30a7\u30a4\u30b9\u30d6\u30c3\u30af\u3067\u30b7\u30a7\u30a2\u3059\u308b",WhyButtonPostToFacebook:"\u30cf\u30a4\u30b9\u30b3\u30a2\u3092\u53cb\u9054\u306b\u77e5\u3089\u305b\u308b",ButtonShowLeaderboard:"\u30e9\u30f3\u30ad\u30f3\u30b0",ButtonReplay:"Replay",
ButtonEmail:"\u30b7\u30a7\u30a2",EmailRecipient:"",EmailSubject:"\u5c16\u95a3\u8af8\u5cf6\u4fb5\u653b\u3092\u963b\u6b62\u305b\u3088\uff01",EmailBody:" \u9818\u571f\u3092\u6b7b\u5b88\u305b\u3088\u3002\u5c16\u95a3\u3092\u5b88\u308b\u306e\u306f\u30ad\u30df\u3060\uff01, %0A%0Ahttp://senkakusavior.com"
}
}
},selected:null,selectedCode:null,init:function(){
this.setLanguage();
this.setFont()
},setFont:function(){
this.fontStyle="Arial";
this.fontWeight="bold"
},setLanguage:function(){
var a=this.getQueryVariable("lang");

if(a)try{
this.selected=this.strings[a.toLowerCase()],this.selectedCode=a.toLowerCase()
}catch(b){
this.selected=this.strings.en
}else this.selected=this.strings.en,this.selectedCode="en"
},getQueryVariable:function(a){
for(var b=window.location.search.substring(1).split("&"),c=0;
c<b.length;
c++){
var d=b[c].split("=");
if(decodeURIComponent(d[0])==a)return decodeURIComponent(d[1])
}
}
})
});
ig.baked=!0;

ig.module("plugins.config-game").defines(function(){
ig.ConfigGame=ig.Class.extend({
init:function(){
ig.game.playerStats.ngs_user_token=getQueryVariable("k");
ig.game.playerStats.ngs_user_id=getQueryVariable("u");
switch(getQueryVariable("iphone")){
case "true":ig.ua.iPhone=!0,console.log("iPhone mode")
}var a=getQueryVariable("webview");
if(a)switch(a){
case "true":ig.ua.is_uiwebview=!0,console.log("webview mode")
}if(a=getQueryVariable("debug"))switch(a){
case "true":ig.game.showDebugMenu(),console.log("debug mode")
}if(a=
getQueryVariable("test"))switch(a){
case "true":ig.game.testMode=!0,ig.ua.mobile&&ig.game.setupJukebox(),ig.game.startGame()
}else ig.ua.mobile?portraitMode?ig.game.showOverlay(["play-portrait"]):ig.game.showOverlay(["play-landscape"]):ig.game.startGame();
switch(getQueryVariable("view")){
case "stats":ig.game.resetGameStats(),ig.game.endGame()
}switch(getQueryVariable("ad")){
case "true":console.log("spawned")
}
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
start:0,end:36,loop:!0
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

},getGameDirectory:function(a){
return a.substr(0,a.lastIndexOf("/"))
},init:function(a,b){
this.appId=a;
this.gameDirectory=this.getGameDirectory(document.URL);
window.fbAsyncInit=function(){
FB.init({
appId:a,channelUrl:ig.game.facebook.gameDirectory+"/channel.html",status:!0,cookie:!0,xfbml:!0
});
ig.game.facebook.getLoginStatus(b)
};
var c=ig.$new("div");
c.id="fb-root";
document.body.appendChild(c);

c=ig.$new("script");
c.type="text/javascript";
switch(ig.game.language.selectedCode){
case "tw":c.src="//connect.facebook.net/zh_tw/all.js";
break;
case "hk":c.src="//connect.facebook.net/zh_hk/all.js";
break;
default:c.src="//connect.facebook.net/en_US/all.js"
}c.async=!0;
ig.$("#fb-root").appendChild(c)
},subscribeEvent:function(a){
FB.Event.subscribe("auth.statusChange",a)
},getLoginStatus:function(a){
FB.getLoginStatus(a)
},logout:function(){
FB.logout()
},loginUser:function(){
FB.login(function(){

},{
scope:"email"
})
},
getUserInfo:function(a,b){
"me"==a?FB.api("/me",b):FB.api("/"+a,b)
},sendMultiInvite:function(a,b){
FB.ui({
method:"apprequests",message:a
},b)
},postToFeed:function(a,b,c,d,f,m){
FB.ui({
method:"feed",name:a,caption:b,description:c,link:d,picture:ig.game.facebook.gameDirectory+"/"+f
},m)
}
})
});
ig.baked=!0;

ig.module("plugins.director").requires("impact.impact").defines(function(){
ig.Director=ig.Class.extend({
init:function(a,b){
this.game=a;
this.levels=[];
this.currentLevel=0;
this.append(b)
},loadLevel:function(a){
for(key in dynamicClickableEntityDivs)ig.game.hideOverlay([key]);
this.currentLevel=a;
this.game.loadLevel(this.levels[a]);
this.game.spawnEntity(EntityPointerSelector,50,50);
2<a&&this.game.spawnEntity(EntityCamera,0,0);
return!0
},loadLevelWithoutEntities:function(a){
this.currentLevel=a;
this.game.loadLevelWithoutEntities(this.levels[a]);

return!0
},append:function(a){
newLevels=[];
return"object"===typeof a?(a.constructor===[].constructor?newLevels=a:newLevels[0]=a,this.levels=this.levels.concat(newLevels),!0):!1
},nextLevel:function(){
return this.currentLevel+1<this.levels.length?this.loadLevel(this.currentLevel+1):!1
},previousLevel:function(){
return 0<=this.currentLevel-1?this.loadLevel(this.currentLevel-1):!1
},jumpTo:function(a){
var b=null;
for(i=0;
i<this.levels.length;
i++)this.levels[i]==a&&(b=i);
return 0<=b?this.loadLevel(b):!1
},
firstLevel:function(){
return this.loadLevel(0)
},lastLevel:function(){
return this.loadLevel(this.levels.length-1)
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
},load:function(a){
var b=[];
_V_.options.flash.swf="glue/videojs/video-js.swf";
for(i=0;
i<a.length;
i++)console.log("setting up cutsceneID:",a[i]),_V_(a[i],{

},function(){
b[i]=this;
console.log("ready: ",a[i]);
b[i].addEvent("ended",ig.game.video.endVideo)
});
this.players=b;
this.playerIDs=
a
},lowerVideoResolution:function(){
for(i=0;
i<this.playerIDs.length;
i++){
var a=$("#"+this.playerIDs[i]+"_html5_api"),b=this.extractfilenameMinusExtension(a.attr("src")),c=this.extractFileType(a.attr("src"));
a.attr("src",b+"-small."+c)
}
},extractfilenameMinusExtension:function(a){
return a.split(".").shift()
},extractFileType:function(a){
return a.split(".").pop()
},endVideo:function(){
var a=ig.game.video;
a.stopVideo(a.getPlayerByID(a.currentID));
console.log("ended: ",a.currentID)
},getPlayerByID:function(a){
for(i=
0;
i<this.players.length;
i++)if(this.players[i].id==a)return this.players[i];
return!1
},skipVideo:function(){
this.endVideo()
},isPlayedBefore:function(a,b){
for(i=0;
i<b.length;
i++)if(b[i]==a)return!0;
return!1
},playVideoByID:function(a){
this.playVideo(this.getPlayerByID(a))
},playVideo:function(a){
ig.game.showOverlay(["skip"]);
this.currentID=a.id;
this.isPlayedBefore(a.id,this.playedPlayerIDs)?(console.log("previously played. Skipping"),this.skipVideo()):(console.log("first time play."),this.playedPlayerIDs.push(a.id),
this.expandDiv(a.id),this.showDiv(a.id),a.play(),ig.game.stopAllSounds(),ig.game.stopBackgroundMusic(),sizeHandler(),console.log("playing ",a.id))
},muteVideo:function(a){
a.volume(0);
this.muted=!0
},muteAllPlayers:function(){
if(this.muted)for(i=0;
i<this.players.length;
i++)this.unmuteVideo(this.players[i]);
else for(i=0;
i<this.players.length;
i++)this.muteVideo(this.players[i])
},unmuteVideo:function(a){
a.volume(1);
this.muted=!1
},stopVideo:function(a){
ig.game.hideOverlay(["skip"]);
this.shrinkDiv(a.id);

this.hideDiv(a.id);
a.pause().currentTime(0);
ig.game.stopAllSounds();
ig.game.playBackgroundMusic();
sizeHandler();
console.log("playing ",a.id)
},expandDiv:function(a){
ig.ua.iPhone?($("#"+a).width(1),$("#"+a).height(1)):($("#"+a).width("100%"),$("#"+a).height("100%"));
var b=$("#"+a).width(),c=$("#"+a).height();
console.log("video div layer width:",b);
console.log("video div layer height:",c);
$("#"+a).css("left",w/2-b/2);
$("#"+a).css("top",h/2-c/2);
console.log("expanding div id",a)
},shrinkDiv:function(a){
$("#"+
a).width(1);
$("#"+a).height(1);
console.log("shrinking div id",a)
},showDiv:function(a){
document.getElementById(a).style.visibility="visible"
},hideDiv:function(a){
document.getElementById(a).style.visibility="hidden"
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
},initUnset:function(a,b){
null===this.get(a)&&this.set(a,b)
},get:function(a){
if(!this.isCapable())return null;
try{
return JSON.parse(localStorage.getItem(a))
}catch(b){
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
},set:function(a,b){
if(!this.isCapable())return null;
try{
window.localStorage.setItem(a,JSON.stringify(b))
}catch(c){
c==QUOTA_EXCEEDED_ERR&&console.log("localStorage quota exceeded")
}
},setHighest:function(a,b){
b>this.getFloat(a)&&this.set(a,b)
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
ig.baked=!0;

ig.module("plugins.map-minifier").requires("impact.game").defines(function(){
ig.MapMinifier=ig.Class.extend({
init:function(){

},compress:function(){

},decompress:function(){

}
});
ig.MapMinifierRle=ig.MapMinifier.extend({
init:function(){
this.parent()
},compress:function(a){
a=ig.copy(a.data);
var b="?",c=0;
this.compressedMap="";
for(var d=0;
d<a.length;
d++){
var f=a[d],m=-1,s=0;
this.compressedCellCount=0;
this.compressedRow="";
for(var y=0;
y<f.length;
y++){
var t=f[y];
t!=m?(0<=m&&this.addCompressedTiles(m,s),m=
t,s=1):s++
}this.addCompressedTiles(m,s);
this.compressedRow!=b?("?"!=b&&this.addCompressedRows(b,c),b=this.compressedRow,c=1):c++
}this.addCompressedRows(b,c);
return this.compressedMap
},decompress:function(a){
for(var b=a.dataCompressed.split("/"),c=[],d=0;
d<b.length;
d++){
var f=parseInt(b[d]),m=b[++d],m=this.decompressRow(m);
for(j=0;
j<f;
j++)c.push(m)
}a.data=c
},decompressRow:function(a){
a=a.split(",");
for(var b=[],c=0;
c<a.length;
c++){
var d=a[c];
if(-1<d.indexOf("x"))for(var f=d.split("x"),d=parseInt(f[0]),
f=parseInt(f[1]),m=0;
m<f;
m++)b.push(d);
else b.push(parseInt(d))
}return b
},addCompressedTiles:function(a,b){
0<this.compressedCellCount&&(this.compressedRow+=",");
this.compressedRow+=a.toString();
1<b&&(this.compressedRow+="x"+b.toString());
this.compressedCellCount++
},addCompressedRows:function(a,b){
0<this.compressedMap.length&&(this.compressedMap+="/");
this.compressedMap+=b.toString()+"/"+a
}
});
ig.MapMinifier.compressionTypeDefault="RLE";
ig.MapMinifier.compressionTypes={
RLE:ig.MapMinifierRle
};
ig.MapMinifier.compressLayer=
function(a,b){
var c=b||ig.MapMinifier.compressionTypeDefault,d=new ig.MapMinifier.compressionTypes[c];
a.dataCompressed=d.compress(a);
a.dataFormat=c;
delete a.data
};
ig.MapMinifier.decompressLayer=function(a){
a.dataFormat&&a.dataCompressed&&((new ig.MapMinifier.compressionTypes[a.dataFormat]).decompress(a),delete a.dataFormat,delete a.dataCompressed)
};
ig.MapMinifier.enableForGame=function(){
ig.MapMinifier.isGameEnabled||(ig.MapMinifier.isGameEnabled=!0,ig.Game.inject({
loadLevel:function(a){
for(var b=
0;
b<a.layer.length;
b++)ig.MapMinifier.decompressLayer(a.layer[b]);
this.parent(a)
}
}))
};
ig.MapMinifier.enableForWeltmeister=function(){
ig.MapMinifier.isWmEnabled||(ig.MapMinifier.isWmEnabled=!0,wm.Weltmeister.inject({
loadResponse:function(a){
var b=a.match(/\/\*JSON\[\*\/([\s\S]*?)\/\*\]JSON\*\//);
a=$.parseJSON(b?b[1]:a);
for(b=0;
b<a.layer.length;
b++)ig.MapMinifier.decompressLayer(a.layer[b]);
this.parent(JSON.stringify(a))
}
}),wm.EditMap.inject({
getSaveData:function(){
var a=this.parent();
a.dataCompression||
ig.MapMinifier.compressLayer(a);
return a
}
}))
}
});
ig.baked=!0;

ig.module("plugins.url-parameters").defines(function(){
ig.UrlParameters=ig.Class.extend({
init:function(){
switch(getQueryVariable("iphone")){
case "true":ig.ua.iPhone=!0,console.log("iPhone mode")
}var a=getQueryVariable("webview");
if(a)switch(a){
case "true":ig.ua.is_uiwebview=!0,console.log("webview mode")
}if(a=getQueryVariable("debug"))switch(a){
case "true":ig.game.showDebugMenu(),console.log("debug mode")
}switch(getQueryVariable("view")){
case "stats":ig.game.resetPlayerStats(),ig.game.endGame()
}getQueryVariable("ad")
}
})
});

this.START_BRANDING_SPLASH;
ig.baked=!0;

ig.module("plugins.branding.splash").requires("impact.impact","impact.entity").defines(function(){
ig.BrandingSplash=ig.Class.extend({
init:function(){
ig.game.spawnEntity(EntityWord1,0,0)
}
});
EntityWord1=ig.Entity.extend({
gravityFactor:0,size:{
x:32,y:32
},background_small:new ig.AnimationSheet("branding/word1_small.png",252,78),background_large:new ig.AnimationSheet("branding/word1_large.png",360,110),init:function(a,b,c){
this.parent(a,b,c);
320>=ig.system.width?(this.size.x=252,this.size.y=78,this.anims.idle=
new ig.Animation(this.background_small,0,[0],!0)):(this.size.x=360,this.size.y=110,this.anims.idle=new ig.Animation(this.background_large,0,[0],!0));
this.endPosY=(ig.system.height-this.size.y)/2;
this.pos.x=(ig.system.width-this.size.x)/2;
this.pos.y=-this.size.y-200;
a=this.tween({
pos:{
y:this.endPosY
}
},0.5,{
easing:ig.Tween.Easing.Bounce.EaseIn
});
b=this.tween({

},2,{
onComplete:function(){
ig.game.director.loadLevel(ig.game.director.currentLevel)
}
});
a.chain(b);
a.start();
this.currentAnim=this.anims.idle
},
draw:function(){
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
},_wmDrawBox:!0,_wmBoxColor:"rgba(0, 0, 255, 0.7)",init:function(a,b,c){
this.parent(a,b,c);
if("undefined"==typeof wm){
if(_SETTINGS.Branding.Logo.Enabled)try{
ig.game.spawnEntity(EntityBrandingLogo,this.pos.x,this.pos.y)
}catch(d){
console.log(d)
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
},init:function(a,b,c){
this.parent(a,b,c);
"undefined"==typeof wm&&(_SETTINGS.Branding.Logo.Enabled?(this.size.x=_SETTINGS.Branding.Logo.Width,this.size.y=_SETTINGS.Branding.Logo.Height,this.pos.x=ig.system.width/2-this.size.x/2):this.kill());

this.anims.idle=new ig.Animation(this.logo,0,[0],!0);
this.currentAnim=this.anims.idle;
this.checkClickableLayer("branding-logo",_SETTINGS.Branding.Logo.Link,!0)
},doesClickableLayerExist:function(a){
for(k in dynamicClickableEntityDivs)if(k==a)return!0;
return!1
},checkClickableLayer:function(a,b,c){
"undefined"==typeof wm&&(this.doesClickableLayerExist(a)?(ig.game.showOverlay([a]),$("#"+a).find("[href]").attr("href",b)):this.createClickableOutboundLayer(a,b,"branding/invisible.png",c))
},createClickableOutboundLayer:function(a,
b,c,d){
var f=ig.$new("div");
f.id=a;
document.body.appendChild(f);
$("#"+f.id).css("float","left");
$("#"+f.id).css("position","absolute");
if(ig.ua.mobile){
var m=window.innerHeight/mobileHeight,s=window.innerWidth/mobileWidth;
$("#"+f.id).css("left",this.pos.x*s);
$("#"+f.id).css("top",this.pos.y*m);
$("#"+f.id).css("width",this.size.x*s);
$("#"+f.id).css("height",this.size.y*m)
}else m=w/2-destW/2,s=h/2-destH/2,console.log(m,s),$("#"+f.id).css("left",m+this.pos.x*multiplier),$("#"+f.id).css("top",s+this.pos.y*
multiplier),$("#"+f.id).css("width",this.size.x*multiplier),$("#"+f.id).css("height",this.size.y*multiplier);
d?$("#"+f.id).html("<a target='_blank' href='"+b+"'><img style='width:100%;
height:100%' src='"+c+"'></a>"):$("#"+f.id).html("<a href='"+b+"'><img style='width:100%;
height:100%' src='"+c+"'></a>");
dynamicClickableEntityDivs[a]={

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
gravityFactor:0,logo:new ig.AnimationSheet("media/graphics/buttons/btn_more_games.png",179,37),size:{
x:179,y:37
},init:function(a,b,c){
this.parent(a,b,c);
"undefined"==typeof wm&&(_SETTINGS.MoreGames.Enabled?(c?(console.log("settings found ... using that div layer name"),a=c.div_layer_name):a="more-games",console.log("div_layer_name:",a),this.checkClickableLayer(a,_SETTINGS.MoreGames.Link,
!0)):this.kill());
this.anims.idle=new ig.Animation(this.logo,0,[0],!0);
this.currentAnim=this.anims.idle
},doesClickableLayerExist:function(a){
for(k in dynamicClickableEntityDivs)if(k==a)return console.log("clickable layer already exists ..."),!0;
console.log("doesnt exist yet ...");
return!1
},checkClickableLayer:function(a,b,c){
"undefined"==typeof wm&&(this.doesClickableLayerExist(a)?(ig.game.showOverlay([a]),$("#"+a).find("[href]").attr("href",b)):this.createClickableOutboundLayer(a,b,"branding/invisible.png",
c))
},createClickableOutboundLayer:function(a,b,c,d){
var f=ig.$new("div");
f.id=a;
document.body.appendChild(f);
$("#"+f.id).css("float","left");
$("#"+f.id).css("position","absolute");
if(ig.ua.mobile){
var m=window.innerHeight/mobileHeight,s=window.innerWidth/mobileWidth;
$("#"+f.id).css("left",this.pos.x*s);
$("#"+f.id).css("top",this.pos.y*m);
$("#"+f.id).css("width",this.size.x*s);
$("#"+f.id).css("height",this.size.y*m)
}else m=w/2-destW/2,s=h/2-destH/2,console.log(m,s),$("#"+f.id).css("left",m+this.pos.x*
multiplier),$("#"+f.id).css("top",s+this.pos.y*multiplier),$("#"+f.id).css("width",this.size.x*multiplier),$("#"+f.id).css("height",this.size.y*multiplier);
d?$("#"+f.id).html("<a target='_blank' href='"+b+"'><img style='width:100%;
height:100%' src='"+c+"'></a>"):$("#"+f.id).html("<a href='"+b+"'><img style='width:100%;
height:100%' src='"+c+"'></a>");
dynamicClickableEntityDivs[a]={

};
dynamicClickableEntityDivs[a].width=this.size.x*multiplier;
dynamicClickableEntityDivs[a].height=this.size.y*multiplier;

dynamicClickableEntityDivs[a].entity_pos_x=this.pos.x;
dynamicClickableEntityDivs[a].entity_pos_y=this.pos.y
}
})
});
ig.baked=!0;

ig.module("game.entities.pointer").requires("impact.entity").defines(function(){
EntityPointer=ig.Entity.extend({
type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,isClicking:!1,isHovering:!1,gravityFactor:0,ignorePause:!0,check:function(a){
this.isHovering=!0;
this.isClicking&&"function"==typeof a.clicked&&a.clicked();
this.isHovering&&"function"==typeof a.hovered&&a.hovered()
},update:function(){
if(ig.ua.mobile){
var a=window.innerHeight/mobileHeight;
this.pos.x=ig.input.mouse.x/(window.innerWidth/mobileWidth)-
this.size.x/2+ig.game.screen.x;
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
},init:function(a,b,c){
this.parent(a,b,c)
}
})
});
ig.baked=!0;

ig.module("game.entities.camera").requires("impact.entity").defines(function(){
EntityCamera=ig.Entity.extend({
size:{
x:48,y:48
},gravityFactor:0,followPlayer:!1,init:function(a,b,c){
this.parent(a,b,c);
this.player=ig.game.getEntitiesByType(EntityChar)[0];
this.UFO=ig.game.spawnEntity(EntityUFO,ig.game.getEntitiesByType(EntityGoal)[0].pos.x,ig.game.getEntitiesByType(EntityGoal)[0].pos.y);
this.camera=new ig.Camera((ig.system.width-this.player.size.x)/2,ig.system.height/2,5);
this.camera.trap.size.x=50;
this.camera.trap.size.y=
50;
this.camera.max.x=ig.game.backgroundMaps[0].width.round()*ig.game.backgroundMaps[0].tilesize-ig.system.width;
this.camera.max.y=ig.game.backgroundMaps[0].height.round()*ig.game.backgroundMaps[0].tilesize-ig.system.height;
this.camera.set(this.UFO)
},switchActor:function(){
this.camera.set(this.player);
this.followPlayer=!0
},update:function(){
this.followPlayer?this.camera.follow(this.player):this.camera.follow(this.UFO);
this.parent()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.UFO").requires("impact.entity").defines(function(){
EntityUFO=ig.Entity.extend({
size:{
x:48,y:48
},gravityFactor:0,init:function(a,b,c){
this.parent(a,b,c);
this.tween({
pos:{
x:ig.game.getEntitiesByType(EntityChar)[0].pos.x,y:ig.game.getEntitiesByType(EntityChar)[0].pos.y
}
},3).start();
this.aTimer=new ig.Timer(3.5)
},update:function(){
this.parent();
this.aTimer&&0<this.aTimer.delta()&&(this.aTimer=null,ig.game.getEntitiesByType(EntityCPU)[0].readyToStart=!0,ig.game.getEntitiesByType(EntityCamera)[0].switchActor())
}
})
});

ig.baked=!0;

ig.module("game.entities.select").requires("impact.entity").defines(function(){
EntitySelect=ig.Entity.extend({
type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,collides:ig.Entity.COLLIDES.NEVER,canSelect:!1,canSelectTimerDuration:0.35,zIndex:99999,isHovering:!1,isSelected:!1,init:function(a,b,c){
this.parent(a,b,c);
this.canSelectTimer=new ig.Timer(this.canSelectTimerDuration)
},doesClickableLayerExist:function(a){
for(k in dynamicClickableEntityDivs)if(k==a)return!0;
return!1
},checkClickableLayer:function(a,b,
c){
"undefined"==typeof wm&&(this.doesClickableLayerExist(a)?(ig.game.showOverlay([a]),$("#"+a).find("[href]").attr("href",b)):this.createClickableOutboundLayer(a,b,"media/misc/invisible.png",c))
},createClickableOutboundLayer:function(a,b,c,d){
var f=ig.$new("div");
f.id=a;
document.body.appendChild(f);
$("#"+f.id).css("float","left");
$("#"+f.id).css("width",this.size.x*multiplier);
$("#"+f.id).css("height",this.size.y*multiplier);
$("#"+f.id).css("position","absolute");
var m=w/2-destW/2,s=h/2-destH/2;
w==
mobileWidth?($("#"+f.id).css("left",this.pos.x),$("#"+f.id).css("top",this.pos.y)):($("#"+f.id).css("left",m+this.pos.x*multiplier),$("#"+f.id).css("top",s+this.pos.y*multiplier));
d?$("#"+f.id).html("<a target='_blank' href='"+b+"'><img style='width:100%;
height:100%' src='"+c+"'></a>"):$("#"+f.id).html("<a href='"+b+"'><img style='width:100%;
height:100%' src='"+c+"'></a>");
dynamicClickableEntityDivs[a]={

};
dynamicClickableEntityDivs[a].width=$("#"+f.id).width();
dynamicClickableEntityDivs[a].height=
$("#"+f.id).height();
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
ig.module("game.entities.obstacles").requires("impact.entity").defines(function(){
EntityObstacles=ig.Entity.extend({
size:{
x:48,y:48
},type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,gravityFactor:0,angle:0,zIndex:4,init:function(a,b,c){
this.parent(a,b,c);
c.angle&&(this.angle=eval(c.angle))
}
})
});
ig.baked=!0;

ig.module("game.entities.btn").requires("impact.entity").defines(function(){
EntityBtn=ig.Entity.extend({
size:{
x:48,y:48
},type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,_wmScalable:!0,canSelect:!1,gravityFactor:0,ignorePause:!0,zIndex:230,alpha:1,init:function(a,b,c){
this.parent(a,b,c);
this.Opos=this.pos;
this.canSelectTimer=new ig.Timer(0.1)
},update:function(){
this.parent();
this.canSelectTimer&&0<this.canSelectTimer.delta()&&(this.canSelectTimer=null,this.canSelect=!0);
this.alphaTimer&&0<this.alphaTimer.delta()&&
(this.alphaTimer=null,this.currentAnim.alpha=this.alpha);
this.pos.x=this.Opos.x+ig.game.screen.x;
this.pos.y=this.Opos.y+ig.game.screen.y
},clicked:function(){
this.currentAnim&&(this.currentAnim.alpha=0.5);
this.alphaTimer=new ig.Timer(0.15)
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.btn-home").requires("game.entities.btn").defines(function(){
EntityBtnHome=EntityBtn.extend({
size:{
x:119,y:40
},animSheet:new ig.AnimationSheet("media/graphics/buttons/menu_button.png",119,40),init:function(a,b,c){
this.parent(a,b,c);
this.addAnim("idle",0,[0],!0)
},clicked:function(){
this.parent();
this.canSelect&&(this.canSelect=!1,ig.game.director.jumpTo(LevelStartMenu))
}
})
});
ig.baked=!0;

ig.module("game.entities.btn-worldSelector").requires("game.entities.btn").defines(function(){
EntityBtnWorldSelector=EntityBtn.extend({
size:{
x:246,y:246
},world:0,init:function(a,b,c){
this.parent(a,b,c);
this.animSheet=new ig.AnimationSheet("media/graphics/buttons/world_select_"+this.world+".png",246,246);
this.addAnim("idle",1,[0],!0)
},clicked:function(){
this.parent();
this.canSelect&&(this.canSelect=!1,ig.game.gameStats.currentWorld=this.world,ig.game.director.jumpTo(eval("LevelLevelSelect"+this.world)))
}
})
});

ig.baked=!0;

ig.module("game.entities.btn-levelSelector").requires("game.entities.btn").defines(function(){
EntityBtnLevelSelector=EntityBtn.extend({
size:{
x:45,y:45
},animSheet:new ig.AnimationSheet("media/graphics/buttons/level_select_frame.png",45,45),level:0,unlocked:!0,init:function(a,b,c){
this.parent(a,b,c);
this.addAnim("idle",0,[0],!0);
this.alpha=this.unlocked?1:0.5;
this.currentAnim.alpha=this.alpha
},clicked:function(){
this.parent();
this.canSelect&&this.unlocked&&(this.canSelect=!1,ig.game.gameStats.currentLevel=this.level,
ig.game.director.jumpTo(eval("LevelLevel"+this.level)))
},draw:function(){
this.parent();
if("undefined"==typeof wm){
var a=this.pos.x+this.size.x/2-ig.system.context.measureText(this.level).width/2,b=this.pos.y+0.75*this.size.y;
ig.system.context.font="Bold 30px Arial";
ig.system.context.fillStyle="rgba(0,0,0,"+this.alpha+")";
ig.system.context.fillText(this.level,a,b)
}
}
})
});
ig.baked=!0;

ig.module("game.entities.btn-menu").requires("game.entities.btn").defines(function(){
EntityBtnMenu=EntityBtn.extend({
size:{
x:119,y:40
},animSheet:new ig.AnimationSheet("media/graphics/buttons/menu_button.png",119,40),init:function(a,b,c){
this.parent(a,b,c);
this.addAnim("idle",0,[0],!0)
},clicked:function(){
this.parent();
this.canSelect&&(this.canSelect=!1,ig.game.director.jumpTo(LevelLevelSelect1))
},update:function(){
this.parent();
this.pos.x=this.mother.pos.x+this.x;
this.pos.y=this.mother.pos.y+this.y
}
})
});

ig.baked=!0;

ig.module("game.entities.btn-mute").requires("game.entities.btn").defines(function(){
EntityBtnMute=EntityBtn.extend({
size:{
x:45,y:45
},soundON:new ig.AnimationSheet("media/graphics/buttons/sound.png",45,45),soundOFF:new ig.AnimationSheet("media/graphics/buttons/nosound.png",45,45),init:function(a,b,c){
this.parent(a,b,c);
this.anims.on=new ig.Animation(this.soundON,0,[0],!0);
this.anims.off=new ig.Animation(this.soundOFF,0,[0],!0);
this.currentAnim=ig.Sound.enabled?this.anims.on:this.anims.off
},clicked:function(){
this.parent();

this.canSelect&&(this.canSelect=!1,this.canSelectTimer=new ig.Timer(0.32),ig.Sound.enabled?(this.currentAnim=this.anims.off,ig.Sound.enabled=!1,ig.ua.mobile?(ig.game.jukebox.player.pause(),ig.game.jukebox.player.setVolume(0.01)):(ig.music.volume=0,ig.Sound.enabled=!1),Howler.mute()):(ig.Sound.enabled=!0,this.currentAnim=this.anims.on,ig.ua.mobile?(ig.game.jukebox.player.resume(),ig.game.jukebox.player.setVolume(1)):(ig.music.volume=1,ig.Sound.enabled=!0),Howler.unmute()))
},update:function(){
this.parent();

this.pos.x=this.mother.pos.x+this.x;
this.pos.y=this.mother.pos.y+this.y
}
})
});
ig.baked=!0;

ig.module("game.entities.btn-restart").requires("game.entities.btn").defines(function(){
EntityBtnRestart=EntityBtn.extend({
size:{
x:44,y:45
},animSheet:new ig.AnimationSheet("media/graphics/buttons/retry_button.png",44,45),init:function(a,b,c){
this.parent(a,b,c);
this.addAnim("idle",1,[0],!0)
},clicked:function(){
this.parent();
this.canSelect&&(this.canSelect=!1,ig.game.director.reloadLevel())
},update:function(){
this.parent();
this.pos.x=this.mother.pos.x+this.x;
this.pos.y=this.mother.pos.y+this.y
}
})
});

ig.baked=!0;

ig.module("game.entities.win-screen").requires("impact.entity","game.entities.btn").defines(function(){
EntityWinScreen=ig.Entity.extend({
size:{
x:316,y:175
},animSheet:new ig.AnimationSheet("media/graphics/static/win-screen.png",316,175),gravityFactor:0,zIndex:12,canDrawText:!1,init:function(a,b,c){
this.parent(a,b,c);
this.addAnim("idle",0,[0],!0);
this.tween({
pos:{
x:ig.game.screen.x+2,y:ig.game.screen.y+110
}
},1).start();
this.restartButton=ig.game.spawnEntity(EntityBtnRestart,this.pos.x+161,this.pos.y+
89,{
mother:this,x:161,y:89
});
this.menuButton=ig.game.spawnEntity(EntityBtnMenu,this.pos.x+25,this.pos.y+89,{
mother:this,x:25,y:89
});
this.nextButton=ig.game.spawnEntity(EntityNext,this.pos.x+239,this.pos.y+89,{
mother:this,x:239,y:89
});
this.slideTimer=new ig.Timer(1)
},update:function(){
this.parent();
this.canDrawText&&(this.pos.x=ig.game.screen.x+2,this.pos.y=ig.game.screen.y+110);
this.slideTimer&&0<this.slideTimer.delta()&&(this.slideTimer=null,this.canDrawText=!0)
},draw:function(){
this.parent();
"undefined"==
typeof wm&&this.canDrawText&&ig.game.obelix16_yellow.draw(ig.game.gameStats.currentLevel,ig.system.width-55,ig.system.height-332)
}
});
EntityNext=EntityBtn.extend({
size:{
x:44,y:45
},animSheet:new ig.AnimationSheet("media/graphics/buttons/forward.png",44,45),init:function(a,b,c){
this.parent(a,b,c);
this.addAnim("idle",0,[0],!0)
},clicked:function(){
this.canSelect&&(this.canSelect=!1,ig.game.gameStats.currentLevel++,20>=ig.game.gameStats.currentLevel?(ig.game.director.nextLevel(),ig.game.showEndAd(),ig.game.playerStats.score+=
100,_SETTINGS.API.Enabled&&(_SETTINGS.API.Log.Events.Level.Win&&(console.log("Log events level win enabled"),this.API_LOG_EVENTS_LEVEL_WIN),_SETTINGS.API.Log.Events.Level.End&&(console.log("Log events level end enabled"),this.API_LOG_EVENTS_LEVEL_END))):(ig.game.director.jumpTo(LevelLevelSelect1),_SETTINGS.API.Enabled&&_SETTINGS.API.Log.Events.EndGame&&(console.log("Log events end game enabled"),this.API_LOG_EVENTS_END_GAME)))
},update:function(){
this.parent();
this.pos.x=this.mother.pos.x+this.x;
this.pos.y=
this.mother.pos.y+this.y
}
})
});
ig.baked=!0;

ig.module("game.entities.HUD-bar").requires("impact.entity","game.entities.btn").defines(function(){
EntityHUDBar=ig.Entity.extend({
size:{
x:312,y:38
},animSheet:new ig.AnimationSheet("media/graphics/static/topbar.png",312,38),animSheet2:new ig.AnimationSheet("media/graphics/static/pauseMenu.png",312,149),Opos:{
x:4,y:0
},zIndex:200,init:function(a,b,c){
this.parent(a,b,c);
this.addAnim("idle",0,[0],!0);
this.anims.opened=new ig.Animation(this.animSheet2,0,[0],!0);
"undefined"==typeof wm&&(this.yarnPos=[{
x:83,
y:10,empty:!0
},{
x:115,y:10,empty:!0
},{
x:144,y:10,empty:!0
}],this.button_pause=ig.game.spawnEntity(EntityHUDPause,this.pos.x+9,this.pos.y+7,{
mother:this,zIndex:this.zIndex+1
}),this.button_restart=ig.game.spawnEntity(EntityHUDRestart,this.pos.x+39,this.pos.y+7,{
mother:this,zIndex:this.zIndex+1
}))
},kill:function(){
this.button_pause.kill();
this.button_restart.kill();
for(i=ig.game.getEntitiesByType(EntityYarn).length-1;
0<=i;
i--)ig.game.getEntitiesByType(EntityYarn)[i].kill();
this.parent()
},update:function(){
this.parent();

"undefined"==typeof wm&&(this.pos.x=ig.game.screen.x.round()+this.Opos.x,this.pos.y=ig.game.screen.y.round()+this.Opos.y)
},draw:function(){
this.parent();
"undefined"==typeof wm&&ig.game.obelix16_yellow.draw(ig.game.gameStats.currentLevel,0.83*ig.system.width,0.023*ig.system.height)
}
});
EntityHUDRestart=EntityBtn.extend({
size:{
x:25,y:25
},animSheet:new ig.AnimationSheet("media/graphics/buttons/retry_button-small.png",24,25),init:function(a,b,c){
this.parent(a,b,c);
this.addAnim("idle",0,[0],!0);
this.Opos=
this.pos
},clicked:function(){
this.parent();
this.canSelect&&(this.canSelect=!1,ig.game.director.reloadLevel())
}
});
EntityHUDPause=EntityBtn.extend({
size:{
x:25,y:25
},animSheet:new ig.AnimationSheet("media/graphics/buttons/pause_button.png",25,25),ignorePause:!0,init:function(a,b,c){
this.parent(a,b,c);
this.addAnim("idle",0,[0],!0);
this.Opos=this.pos
},clicked:function(){
this.parent();
this.canSelect&&(this.canSelect=!1,ig.game.paused?(console.log("resume"),ig.game.globalTimer.unpause(),ig.game.paused=!1,
this.menuButton.kill(),this.muteButton.kill(),this.mother.currentAnim=this.mother.anims.idle):(console.log("pause"),ig.game.globalTimer.pause(),ig.game.paused=!0,this.menuButton=ig.game.spawnEntity(EntityBtnMenu,this.mother.pos.x+38,this.mother.pos.y+58,{
mother:this,x:38,y:58
}),this.muteButton=ig.game.spawnEntity(EntityBtnMute,this.mother.pos.x+200,this.mother.pos.y+55,{
mother:this,x:200,y:55
}),this.mother.currentAnim=this.mother.anims.opened),this.canSelectTimer=new ig.Timer(0.32))
}
})
});

ig.baked=!0;
ig.module("game.entities.forFUN").requires("impact.entity").defines(function(){
EntityForFUN=ig.Entity.extend({
size:{
x:200,y:150
},animSheet:new ig.AnimationSheet("media/graphics/lick.png",200,150),init:function(a,b,c){
this.parent(a,b,c);
this.addAnim("idle",0.05,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16])
}
})
});
ig.baked=!0;

ig.module("game.entities.char").requires("impact.entity").defines(function(){
EntityChar=ig.Entity.extend({
size:{
x:33,y:33
},offset:{
x:7,y:8
},name:"bullet",type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,collides:ig.Entity.COLLIDES.LITE,bounciness:1,animSheet:new ig.AnimationSheet("media/graphics/sprites/cat.png",47,48),animSheet2:new ig.AnimationSheet("media/graphics/sprites/drinking.png",50,50),animSheet3:new ig.AnimationSheet("media/graphics/sprites/cat-shocked.png",67,66),animSheet4:new ig.AnimationSheet("media/graphics/sprites/cat-poked.png",
67,66),zIndex:5,cannon:null,isMoving:!0,gravityFactor:1,init:function(a,b,c){
this.parent(a,b,c);
this.anims.fall=new ig.Animation(this.animSheet,0.05,[0,1,2,3]);
this.anims.idle=new ig.Animation(this.animSheet,1,[4],!0);
this.anims.goal=new ig.Animation(this.animSheet2,0.05,[0,1,2,3,4]);
this.anims.shocked=new ig.Animation(this.animSheet3,0.05,[0,1]);
this.anims.poked=new ig.Animation(this.animSheet4,0.05,[0,1]);
this.currentAnim=this.anims.idle;
c.displayItem&&(this.gravityFactor=0,this.currentAnim=this.anims.goal);

"undefined"==typeof wm&&!ig.ua.mobile&&(this.shockSound=new ig.Sound("media/audio/eshock.*"),this.crySound=new ig.Sound("media/audio/cry.*"))
},check:function(a){
a==ig.game.getEntitiesByType(EntityGoal)[0]&&(this.vel={
x:0,y:0
},this.pos={
x:a.pos.x+14,y:a.pos.y
},a.kill(),this.isMoving=!1,this.currentAnim=this.anims.goal,ig.game.getEntitiesByType(EntityCPU)[0].levelComplete())
},shocking:function(){
try{
ig.game.shockSound.play(),ig.game.crySound.play()
}catch(a){
console.log(a)
}this.isMoving=!1;
this.gravityFactor=
0;
this.vel={
x:0,y:0
};
this.currentAnim=this.anims.shocked
},poked:function(){
try{
ig.game.crySound.play()
}catch(a){
console.log(a)
}this.isMoving=!1;
this.gravityFactor=0;
this.vel={
x:0,y:0
};
this.currentAnim=this.anims.poked
},update:function(){
this.parent();
this.isMoving&&(0<this.vel.y&&this.currentAnim!=this.anims.fall?this.currentAnim=this.anims.fall:0>this.vel.y&&this.currentAnim!=this.anims.idle&&(this.currentAnim=this.anims.idle));
if(this.pos.x>ig.game.backgroundMaps[0].width*ig.game.backgroundMaps[0].tilesize||
0>this.pos.x+this.size.x||this.pos.y>ig.game.backgroundMaps[0].height*ig.game.backgroundMaps[0].tilesize)this.kill(),ig.game.getEntitiesByType(EntityCPU)[0].restartLevel()
}
})
});
ig.baked=!0;

ig.module("game.entities.btn-play").requires("game.entities.btn").defines(function(){
EntityBtnPlay=EntityBtn.extend({
size:{
x:48,y:48
},init:function(a,b,c){
this.parent(a,b,c)
},ready:function(){
ig.game.playBackgroundMusic()
},clicked:function(){
this.parent();
if(this.canSelect){
this.canSelect=!1;
try{
ig.game.meowSound.play()
}catch(a){
console.log(a)
}ig.game.director.nextLevel();
_SETTINGS.API.Enabled&&_SETTINGS.API.Log.Events.InitializeGame&&(console.log("Log events initialize game enabled"),this.API_LOG_EVENTS_INIT_GAME)
}
}
})
});

ig.baked=!0;

ig.module("game.levels.start-menu").requires("impact.image","game.entities.branding-logo-placeholder","game.entities.button-more-games","game.entities.char","game.entities.btn-play").defines(function(){
LevelStartMenu={
entities:[{
type:"EntityBrandingLogoPlaceholder",x:140,y:416
},{
type:"EntityButtonMoreGames",x:72,y:296,settings:{
div_layer_name:"layer_mainmenu"
}
},{
type:"EntityChar",x:243,y:12,settings:{
displayItem:1
}
},{
type:"EntityBtnPlay",x:104,y:356,settings:{
size:{
x:116,y:36
}
}
}],layer:[{
name:"background",width:20,
height:30,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/menuBG.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,dataCompressed:"1/1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20/1/21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40/1/41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60/1/61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80/1/81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100/1/101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120/1/121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140/1/141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160/1/161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180/1/181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200/1/201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220/1/221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240/1/241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260/1/261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280/1/281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300/1/301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320/1/321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340/1/341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360/1/361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380/1/381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400/1/401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420/1/421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440/1/441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460/1/461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480/1/481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500/1/501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520/1/521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540/1/541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560/1/561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580/1/581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600",
dataFormat:"RLE"
}]
};
LevelStartMenuResources=[new ig.Image("media/graphics/backgrounds/menuBG.jpg")]
});
ig.baked=!0;

ig.module("game.entities.brain-logo").requires("impact.entity").defines(function(){
EntityBrainLogo=ig.Entity.extend({
size:{
x:48,y:48
},move:0,mIconAnim:0,shieldAnim:0,titleAnim:0,shieldImage:new ig.Image("media/graphics/op/shield.png"),mIconImage:new ig.Image("media/graphics/op/m_icon.png"),titleImage:new ig.Image("media/graphics/op/title.png"),init:function(a,b,c){
this.parent(a,b,c)
},ready:function(){
this.initTimer=new ig.Timer(0.2)
},update:function(){
this.parent();
if(this.initTimer&&0<this.initTimer.delta()){
this.initTimer=
null;
try{
ig.game.logoSound.play()
}catch(a){
console.log(a)
}this.sheildTimer=new ig.Timer(0.05)
}this.sheildTimer&&0<this.sheildTimer.delta()&&(3>this.shieldAnim?(this.shieldAnim++,this.sheildTimer.reset()):(this.sheildTimer=null,this.moveTimer=new ig.Timer(0.0010),this.mIconTimer=new ig.Timer(0.05),this.titleTimer=new ig.Timer(0.15)));
this.moveTimer&&0<this.moveTimer.delta()&&(this.move+=0.3,this.moveTimer.reset());
this.mIconTimer&&0<this.mIconTimer.delta()&&(12>this.mIconAnim?(this.mIconAnim++,this.moveTimer.reset()):
this.mIconTimer=null);
this.titleTimer&&0<this.titleTimer.delta()&&(11>this.titleAnim?(this.titleAnim++,this.titleTimer.reset()):(this.titleTimer=null,this.nextLevelTimer=new ig.Timer(1)));
this.nextLevelTimer&&0<this.nextLevelTimer.delta()&&(this.nextLevelTimer=null,ig.game.director.nextLevel(),ig.system.context.globalAlpha=1)
},draw:function(){
if(!ig.global.wm){
this.nextLevelTimer&&0>this.nextLevelTimer.delta()&&(ig.system.context.globalAlpha=-this.nextLevelTimer.delta());
if(this.moveTimer){
var a=
ig.system.context;
a.save();
var b=ig.system.width/2,c=ig.system.height/2;
a.translate(b,c);
a.rotate(this.move*Math.PI/180);
a.beginPath();
a.moveTo(0,0);
for(var d=0,f=1;
48>=f;
f+=1)a.lineTo(0+800*Math.cos(2*f*Math.PI/48),0+800*Math.sin(2*f*Math.PI/48)),d++,2==d&&(d=0,a.lineTo(0,0));
a.translate(-b,-c);
b=a.createRadialGradient(b,c,100,b,c,250);
b.addColorStop(0,"rgba(255,255,255,0.1)");
b.addColorStop(1,"rgba(0,0,0,0)");
a.fillStyle=b;
a.fill();
a.restore()
}this.parent();
this.shieldImage.drawTile(ig.system.width/
2-91,0-(768-ig.system.height)/2,this.shieldAnim,182,768);
this.moveTimer&&(this.mIconImage.drawTile(ig.system.width/2-96,ig.system.height/2-70,this.mIconAnim,166,160),this.titleImage.drawTile(ig.system.width/2-150,ig.system.height/2+100,this.titleAnim,300,55));
ig.system.context.globalAlpha=1
}
}
})
});
ig.baked=!0;
ig.module("game.levels.logo").requires("impact.image","game.entities.brain-logo").defines(function(){
LevelLogo={
entities:[{
type:"EntityBrainLogo",x:180,y:152
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.barin-level-select").requires("impact.entity").defines(function(){
EntityBarinLevelSelect=ig.Entity.extend({
size:{
x:48,y:48
},buttons:[],beginLevel:0,levelAvailable:[],init:function(a,b,c){
this.parent(a,b,c);
if("undefined"==typeof wm){
a=32;
b=80;
c=this.beginLevel;
this.levelAvailable=ig.game.playerStats.levelUnlocked[ig.game.gameStats.currentWorld];
for(j=0;
5>j;
j++)for(i=0;
4>i;
i++)this.buttons.push(ig.game.spawnEntity(EntityBtnLevelSelector,a+68*i,b+68*j,{
mother:this,level:c,unlocked:this._isAvailable(c)
})),
c++
}
},_isAvailable:function(a){
for(index=0;
index<this.levelAvailable.length;
index++)if(a==this.levelAvailable[index])return!0;
return!1
}
})
});
ig.baked=!0;

ig.module("game.levels.level-select-1").requires("impact.image","game.entities.barin-level-select","game.entities.button-more-games","game.entities.btn-home").defines(function(){
LevelLevelSelect1={
entities:[{
type:"EntityBarinLevelSelect",x:-116,y:88,settings:{
beginLevel:1
}
},{
type:"EntityButtonMoreGames",x:64,y:428,settings:{
div_layer_name:"layer_levelselect"
}
},{
type:"EntityBtnHome",x:196,y:4
}],layer:[{
name:"background",width:20,height:30,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/menuBGplain.jpg",
repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,dataCompressed:"1/1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20/1/21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40/1/41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60/1/61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80/1/81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100/1/101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120/1/121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140/1/141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160/1/161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180/1/181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200/1/201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220/1/221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240/1/241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260/1/261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280/1/281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300/1/301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320/1/321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340/1/341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360/1/361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380/1/381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400/1/401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420/1/421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440/1/441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460/1/461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480/1/481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500/1/501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520/1/521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540/1/541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560/1/561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580/1/581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600",
dataFormat:"RLE"
}]
};
LevelLevelSelect1Resources=[new ig.Image("media/graphics/backgrounds/menuBGplain.jpg")]
});
ig.baked=!0;

ig.module("game.entities.cannon").requires("impact.entity").defines(function(){
EntityCannon=ig.Entity.extend({
size:{
x:33,y:33
},offset:{
x:32,y:55
},type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,gravityFactor:0,cannonCat:new ig.AnimationSheet("media/graphics/sprites/cannon/cannon_with_cat.png",100,100),currentAngle:0,startingAngle:0,canShoot:!1,maxTurn:Math.PI/2,pauseTurning:!1,goround:!1,power:800,zIndex:10,init:function(a,b,c){
this.parent(a,b,c);
this.anims.idle=new ig.Animation(this.cannonCat,
1,[12],!0);
this.anims.idle2=new ig.Animation(this.cannonCat,0.05,[0],!0);
this.anims.pow=new ig.Animation(this.cannonCat,0.05,[1,2,3,4,5,6,7,8,9,10,11,12],!0);
this.changeAnim("idle");
c.startingAngle&&(this.startingAngle=eval(c.startingAngle));
c.maxTurn&&(this.maxTurn=eval(c.maxTurn));
c.goround&&(this.goround=!0);
this.currentAngle=this.startingAngle;
this.globalTimer=new ig.Timer(0)
},clicked:function(){
this.canShoot&&!ig.game.paused&&ig.game.getEntitiesByType(EntityCPU)[0].readyToStart&&(this.canShoot=
!1,this.changeAnim("pow"),this.pauseTurning=!0,this.animTimer=new ig.Timer(0.55))
},shoot:function(a,b){
a.vel.x=this.power*Math.sin(b);
a.vel.y=-this.power*Math.cos(b);
a.currentAnim.alpha=1;
a.gravityFactor=1
},check:function(a){
"bullet"==a.name&&a.cannon!=this&&(this.changeAnim("idle2"),this.canShoot=!0,a.cannon=this,a.currentAnim.alpha=0,a.gravityFactor=0,a.vel={
x:0,y:0
},a.pos.x=this.pos.x,a.pos.y=this.pos.y,a.gravityFactor=0,this.bullet=a)
},changeAnim:function(a){
this.currentAnim=this.anims[a];
this.currentAnim.rewind();

this.currentAnim.pivot={
x:50,y:73
};
this.currentAnim.angle=this.currentAngle
},update:function(){
this.parent();
this.pauseTurning||(this.currentAngle=this.goround?this.currentAngle+Math.PI/4*ig.system.tick:this.startingAngle+this.maxTurn*Math.sin(ig.game.globalTimer.delta()),this.currentAnim.angle=this.currentAngle);
this.bullet&&!this.touches(this.bullet)&&(this.bullet=this.bullet.cannon=null);
if(this.animTimer&&0<this.animTimer.delta()){
this.animTimer=null;
try{
ig.game.popSound.play()
}catch(a){
console.log(a)
}this.shoot(this.bullet,
this.currentAngle);
this.pauseTurning=!1
}
}
})
});
ig.baked=!0;

ig.module("game.entities.obstacles-bar").requires("game.entities.obstacles").defines(function(){
EntityObstaclesBar=EntityObstacles.extend({
size:{
x:112,y:26
},collides:ig.Entity.COLLIDES.ACTIVE,animSheet:new ig.AnimationSheet("media/graphics/static/obstacles/bar.png",112,26),levelEnd:!1,init:function(a,b,c){
this.parent(a,b,c);
this.addAnim("idle",1,[0],!0);
c.verticle&&(this.size={
x:26,y:112
},this.offset.x=-this.size.x,this.pivot=this.currentAnim.pivot={
x:0,y:0
});
this.currentAnim&&(this.currentAnim.angle=
this.angle)
},changeAnim:function(a){
this.currentAnim=this.anims[a];
this.currentAnim.pivot=this.pivot;
this.currentAnim.angle=this.angle
}
})
});
ig.baked=!0;

ig.module("game.entities.CPU").requires("impact.entity").defines(function(){
EntityCPU=ig.Entity.extend({
size:{
x:48,y:48
},gravityFactor:0,readyToStart:!1,init:function(a,b,c){
this.parent(a,b,c);
"undefined"==typeof wm&&(this.topMenu=ig.game.spawnEntity(EntityHUDBar,0,0),ig.game.gameStats.yarnCollected=0)
},storeLevel:function(){
var a=ig.game.playerStats.levelUnlocked[ig.game.gameStats.currentWorld],b=!1;
for(i=0;
i<a.length;
i++)if(ig.game.gameStats.currentLevel+1<=ig.game.playerStats.totalLevel[ig.game.gameStats.currentWorld]&&
a[i]==ig.game.gameStats.currentLevel+1){
b=!0;
break
}b||a.push(ig.game.gameStats.currentLevel+1);
ig.game.submitStats()
},restartLevel:function(){
this.restartLevelTimer=new ig.Timer(1)
},levelComplete:function(){
console.log("level completed");
this.topMenu.kill();
ig.game.gameStats.yarnCollected>ig.game.playerStats.yarnCollected[ig.game.gameStats.currentWorld][ig.game.gameStats.currentLevel]&&(ig.game.playerStats.yarnCollected[ig.game.gameStats.currentWorld][ig.game.gameStats.currentLevel]=ig.game.gameStats.yarnCollected);

try{
ig.game.meowSound.play()
}catch(a){
console.log(a)
}this.winPlateTimer=new ig.Timer(1.5);
this.storeLevel()
},update:function(){
this.parent();
this.restartLevelTimer&&0<this.restartLevelTimer.delta()&&(this.restartLevelTimer=null,ig.game.director.reloadLevel());
this.winPlateTimer&&0<this.winPlateTimer.delta()&&(this.winPlateTimer=null,this.winScreen=ig.game.spawnEntity(EntityWinScreen,-200,ig.game.screen.y+110))
}
})
});
ig.baked=!0;

ig.module("game.entities.yarn").requires("impact.entity").defines(function(){
EntityYarn=ig.Entity.extend({
size:{
x:30,y:21
},type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,gravityFactor:0,forDisplay:!1,zIndex:10,animSheet:new ig.AnimationSheet("media/graphics/static/yarn.png",30,21),init:function(a,b,c){
this.parent(a,b,c);
this.addAnim("idle",1,[0],!0);
console.log("spawned");
this.mother&&console.log(this.mother.pos)
},check:function(a){
!this.forDisplay&&a==ig.game.getEntitiesByType(EntityChar)[0]&&
(this.spawnOneInBar(),this.kill(),ig.game.gameStats.yarnCollected++)
},spawnOneInBar:function(){
var a=ig.game.getEntitiesByType(EntityHUDBar)[0];
for(i=0;
i<a.yarnPos.length;
i++)if(a.yarnPos[i].empty){
a.yarnPos[i].empty=!1;
ig.game.spawnEntity(EntityYarn,a.pos.x+a.yarnPos[i].x,a.pos.y+a.yarnPos[i].y,{
mother:a,forDisplay:!0,zIndex:a.zIndex+1,yarnPos:a.yarnPos[i]
});
break
}
},update:function(){
this.parent();
this.currentAnim.angle+=Math.PI/4*ig.system.tick;
this.forDisplay&&this.mother&&this.yarnPos&&(this.pos.x=
this.mother.pos.x+this.yarnPos.x,this.pos.y=this.mother.pos.y+this.yarnPos.y)
}
})
});
ig.baked=!0;
ig.module("game.entities.goal").requires("impact.entity").defines(function(){
EntityGoal=ig.Entity.extend({
size:{
x:78,y:43
},type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,gravityFactor:0,animSheet:new ig.AnimationSheet("media/graphics/static/milk.png",78,43),zIndex:4,init:function(a,b,c){
this.parent(a,b,c);
this.addAnim("idle",1,[0],!0)
},update:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.levels.game").requires("impact.image","game.entities.cannon","game.entities.obstacles-bar","game.entities.CPU","game.entities.yarn","game.entities.goal","game.entities.char").defines(function(){
LevelGame={
entities:[{
type:"EntityCannon",x:66,y:852,settings:{
maxTurn:"Math.PI/4",startingAngle:"Math.PI/4"
}
},{
type:"EntityObstaclesBar",x:486,y:500,settings:{
verticle:1,angle:"Math.PI/2"
}
},{
type:"EntityObstaclesBar",x:256,y:676
},{
type:"EntityObstaclesBar",x:334,y:520,settings:{
verticle:1,
angle:"Math.PI/2"
}
},{
type:"EntityObstaclesBar",x:144,y:676
},{
type:"EntityObstaclesBar",x:368,y:860
},{
type:"EntityCPU",x:1056,y:140
},{
type:"EntityObstaclesBar",x:486,y:724,settings:{
verticle:1,angle:"Math.PI/2"
}
},{
type:"EntityObstaclesBar",x:486,y:612,settings:{
verticle:1,angle:"Math.PI/2"
}
},{
type:"EntityYarn",x:160,y:704
},{
type:"EntityCannon",x:146,y:395
},{
type:"EntityObstaclesBar",x:240,y:232
},{
type:"EntityYarn",x:276,y:760
},{
type:"EntityYarn",x:432,y:676
},{
type:"EntityYarn",x:452,y:596
},{
type:"EntityYarn",
x:388,y:804
},{
type:"EntityYarn",x:344,y:752
},{
type:"EntityYarn",x:412,y:744
},{
type:"EntityYarn",x:312,y:704
},{
type:"EntityYarn",x:240,y:812
},{
type:"EntityObstaclesBar",x:486,y:388,settings:{
verticle:1,angle:"Math.PI/2"
}
},{
type:"EntityYarn",x:196,y:756
},{
type:"EntityObstaclesBar",x:192,y:860
},{
type:"EntityObstaclesBar",x:32,y:676
},{
type:"EntityYarn",x:96,y:312
},{
type:"EntityYarn",x:68,y:244
},{
type:"EntityYarn",x:520,y:248
},{
type:"EntityYarn",x:484,y:204
},{
type:"EntityCannon",x:570,y:287,settings:{
startingAngle:"Math.PI"
}
},
{
type:"EntityYarn",x:440,y:224
},{
type:"EntityYarn",x:404,y:252
},{
type:"EntityYarn",x:540,y:416
},{
type:"EntityYarn",x:540,y:468
},{
type:"EntityYarn",x:536,y:524
},{
type:"EntityYarn",x:536,y:576
},{
type:"EntityYarn",x:536,y:644
},{
type:"EntityYarn",x:536,y:708
},{
type:"EntityCannon",x:702,y:727
},{
type:"EntityYarn",x:752,y:644
},{
type:"EntityYarn",x:792,y:592
},{
type:"EntityYarn",x:832,y:540
},{
type:"EntityYarn",x:868,y:480
},{
type:"EntityYarn",x:816,y:420
},{
type:"EntityCannon",x:774,y:139,settings:{
startingAngle:"-Math.PI/2"
}
},
{
type:"EntityGoal",x:528,y:84
},{
type:"EntityChar",x:60,y:844
}],layer:[{
name:"background",width:60,height:60,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/BG 1.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,
85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210,211,212,
213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,
338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420],[421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,
463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540],[541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,
588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660],[661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,
713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,
838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,
962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,
1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,
1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200],[1201,1202,1203,1204,1205,1206,1207,1208,1209,1210,1211,1212,1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260],[1261,1262,1263,1264,1265,1266,1267,1268,1269,
1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320],[1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,
1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380],[1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440],[1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,
1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500],[1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560],[1561,1562,1563,1564,1565,1566,1567,1568,1569,
1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620],[1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,
1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680],[1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740],[1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,
1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800],[1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860],[1861,1862,1863,1864,1865,1866,1867,1868,1869,
1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920],[1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,
1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980],[1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2E3,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040],[2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,
2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100],[2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160],[2161,2162,2163,2164,2165,2166,2167,2168,2169,
2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220],[2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,
2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280],[2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300,2301,2302,2303,2304,2305,2306,2307,2308,2309,2310,2311,2312,2313,2314,2315,2316,2317,2318,2319,2320,2321,2322,2323,2324,2325,2326,2327,2328,2329,2330,2331,2332,2333,2334,2335,2336,2337,2338,2339,2340],[2341,2342,2343,2344,2345,2346,2347,2348,2349,2350,2351,2352,2353,2354,2355,2356,2357,2358,2359,2360,2361,2362,2363,2364,2365,2366,2367,2368,2369,
2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383,2384,2385,2386,2387,2388,2389,2390,2391,2392,2393,2394,2395,2396,2397,2398,2399,2400],[2401,2402,2403,2404,2405,2406,2407,2408,2409,2410,2411,2412,2413,2414,2415,2416,2417,2418,2419,2420,2421,2422,2423,2424,2425,2426,2427,2428,2429,2430,2431,2432,2433,2434,2435,2436,2437,2438,2439,2440,2441,2442,2443,2444,2445,2446,2447,2448,2449,2450,2451,2452,2453,2454,2455,2456,2457,2458,2459,2460],[2461,2462,2463,2464,2465,2466,2467,2468,2469,
2470,2471,2472,2473,2474,2475,2476,2477,2478,2479,2480,2481,2482,2483,2484,2485,2486,2487,2488,2489,2490,2491,2492,2493,2494,2495,2496,2497,2498,2499,2500,2501,2502,2503,2504,2505,2506,2507,2508,2509,2510,2511,2512,2513,2514,2515,2516,2517,2518,2519,2520],[2521,2522,2523,2524,2525,2526,2527,2528,2529,2530,2531,2532,2533,2534,2535,2536,2537,2538,2539,2540,2541,2542,2543,2544,2545,2546,2547,2548,2549,2550,2551,2552,2553,2554,2555,2556,2557,2558,2559,2560,2561,2562,2563,2564,2565,2566,2567,2568,2569,
2570,2571,2572,2573,2574,2575,2576,2577,2578,2579,2580],[2581,2582,2583,2584,2585,2586,2587,2588,2589,2590,2591,2592,2593,2594,2595,2596,2597,2598,2599,2600,2601,2602,2603,2604,2605,2606,2607,2608,2609,2610,2611,2612,2613,2614,2615,2616,2617,2618,2619,2620,2621,2622,2623,2624,2625,2626,2627,2628,2629,2630,2631,2632,2633,2634,2635,2636,2637,2638,2639,2640],[2641,2642,2643,2644,2645,2646,2647,2648,2649,2650,2651,2652,2653,2654,2655,2656,2657,2658,2659,2660,2661,2662,2663,2664,2665,2666,2667,2668,2669,
2670,2671,2672,2673,2674,2675,2676,2677,2678,2679,2680,2681,2682,2683,2684,2685,2686,2687,2688,2689,2690,2691,2692,2693,2694,2695,2696,2697,2698,2699,2700],[2701,2702,2703,2704,2705,2706,2707,2708,2709,2710,2711,2712,2713,2714,2715,2716,2717,2718,2719,2720,2721,2722,2723,2724,2725,2726,2727,2728,2729,2730,2731,2732,2733,2734,2735,2736,2737,2738,2739,2740,2741,2742,2743,2744,2745,2746,2747,2748,2749,2750,2751,2752,2753,2754,2755,2756,2757,2758,2759,2760],[2761,2762,2763,2764,2765,2766,2767,2768,2769,
2770,2771,2772,2773,2774,2775,2776,2777,2778,2779,2780,2781,2782,2783,2784,2785,2786,2787,2788,2789,2790,2791,2792,2793,2794,2795,2796,2797,2798,2799,2800,2801,2802,2803,2804,2805,2806,2807,2808,2809,2810,2811,2812,2813,2814,2815,2816,2817,2818,2819,2820],[2821,2822,2823,2824,2825,2826,2827,2828,2829,2830,2831,2832,2833,2834,2835,2836,2837,2838,2839,2840,2841,2842,2843,2844,2845,2846,2847,2848,2849,2850,2851,2852,2853,2854,2855,2856,2857,2858,2859,2860,2861,2862,2863,2864,2865,2866,2867,2868,2869,
2870,2871,2872,2873,2874,2875,2876,2877,2878,2879,2880],[2881,2882,2883,2884,2885,2886,2887,2888,2889,2890,2891,2892,2893,2894,2895,2896,2897,2898,2899,2900,2901,2902,2903,2904,2905,2906,2907,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940],[2941,2942,2943,2944,2945,2946,2947,2948,2949,2950,2951,2952,2953,2954,2955,2956,2957,2958,2959,2960,2961,2962,2963,2964,2965,2966,2967,2968,2969,
2970,2971,2972,2973,2974,2975,2976,2977,2978,2979,2980,2981,2982,2983,2984,2985,2986,2987,2988,2989,2990,2991,2992,2993,2994,2995,2996,2997,2998,2999,3E3],[3001,3002,3003,3004,3005,3006,3007,3008,3009,3010,3011,3012,3013,3014,3015,3016,3017,3018,3019,3020,3021,3022,3023,3024,3025,3026,3027,3028,3029,3030,3031,3032,3033,3034,3035,3036,3037,3038,3039,3040,3041,3042,3043,3044,3045,3046,3047,3048,3049,3050,3051,3052,3053,3054,3055,3056,3057,3058,3059,3060],[3061,3062,3063,3064,3065,3066,3067,3068,3069,
3070,3071,3072,3073,3074,3075,3076,3077,3078,3079,3080,3081,3082,3083,3084,3085,3086,3087,3088,3089,3090,3091,3092,3093,3094,3095,3096,3097,3098,3099,3100,3101,3102,3103,3104,3105,3106,3107,3108,3109,3110,3111,3112,3113,3114,3115,3116,3117,3118,3119,3120],[3121,3122,3123,3124,3125,3126,3127,3128,3129,3130,3131,3132,3133,3134,3135,3136,3137,3138,3139,3140,3141,3142,3143,3144,3145,3146,3147,3148,3149,3150,3151,3152,3153,3154,3155,3156,3157,3158,3159,3160,3161,3162,3163,3164,3165,3166,3167,3168,3169,
3170,3171,3172,3173,3174,3175,3176,3177,3178,3179,3180],[3181,3182,3183,3184,3185,3186,3187,3188,3189,3190,3191,3192,3193,3194,3195,3196,3197,3198,3199,3200,3201,3202,3203,3204,3205,3206,3207,3208,3209,3210,3211,3212,3213,3214,3215,3216,3217,3218,3219,3220,3221,3222,3223,3224,3225,3226,3227,3228,3229,3230,3231,3232,3233,3234,3235,3236,3237,3238,3239,3240],[3241,3242,3243,3244,3245,3246,3247,3248,3249,3250,3251,3252,3253,3254,3255,3256,3257,3258,3259,3260,3261,3262,3263,3264,3265,3266,3267,3268,3269,
3270,3271,3272,3273,3274,3275,3276,3277,3278,3279,3280,3281,3282,3283,3284,3285,3286,3287,3288,3289,3290,3291,3292,3293,3294,3295,3296,3297,3298,3299,3300],[3301,3302,3303,3304,3305,3306,3307,3308,3309,3310,3311,3312,3313,3314,3315,3316,3317,3318,3319,3320,3321,3322,3323,3324,3325,3326,3327,3328,3329,3330,3331,3332,3333,3334,3335,3336,3337,3338,3339,3340,3341,3342,3343,3344,3345,3346,3347,3348,3349,3350,3351,3352,3353,3354,3355,3356,3357,3358,3359,3360],[3361,3362,3363,3364,3365,3366,3367,3368,3369,
3370,3371,3372,3373,3374,3375,3376,3377,3378,3379,3380,3381,3382,3383,3384,3385,3386,3387,3388,3389,3390,3391,3392,3393,3394,3395,3396,3397,3398,3399,3400,3401,3402,3403,3404,3405,3406,3407,3408,3409,3410,3411,3412,3413,3414,3415,3416,3417,3418,3419,3420],[3421,3422,3423,3424,3425,3426,3427,3428,3429,3430,3431,3432,3433,3434,3435,3436,3437,3438,3439,3440,3441,3442,3443,3444,3445,3446,3447,3448,3449,3450,3451,3452,3453,3454,3455,3456,3457,3458,3459,3460,3461,3462,3463,3464,3465,3466,3467,3468,3469,
3470,3471,3472,3473,3474,3475,3476,3477,3478,3479,3480],[3481,3482,3483,3484,3485,3486,3487,3488,3489,3490,3491,3492,3493,3494,3495,3496,3497,3498,3499,3500,3501,3502,3503,3504,3505,3506,3507,3508,3509,3510,3511,3512,3513,3514,3515,3516,3517,3518,3519,3520,3521,3522,3523,3524,3525,3526,3527,3528,3529,3530,3531,3532,3533,3534,3535,3536,3537,3538,3539,3540],[3541,3542,3543,3544,3545,3546,3547,3548,3549,3550,3551,3552,3553,3554,3555,3556,3557,3558,3559,3560,3561,3562,3563,3564,3565,3566,3567,3568,3569,
3570,3571,3572,3573,3574,3575,3576,3577,3578,3579,3580,3581,3582,3583,3584,3585,3586,3587,3588,3589,3590,3591,3592,3593,3594,3595,3596,3597,3598,3599,3600]]
},{
name:"collision",width:60,height:60,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,data:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,
1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,13,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,13,13,0,1,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,13,0,1,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,13,1,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,13,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,
1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[1,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1]]
},{
name:"tile",width:60,height:60,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/tile2.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1949,1950,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1770,1771,1772,1773,1774,1775,1776,1777,
1778,1779,1780,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1770,1771,1772],[2009,2010,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1830,1831,1832],[2069,2070,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,2069,2070],[2129,2130,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2129,2130],[2189,2190,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2189,2190],[2249,2250,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2249,2250],[2309,2310,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2309,2310],[2369,2370,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2369,2370],[2429,2430,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1590,1591,1592,1593,1594,1595,1596,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2429,2430],[2489,2490,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1650,1651,1652,1653,1654,1655,1656,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2489,2490],[2549,
2550,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1952,1953,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2549,2550],[2309,2310,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2012,2013,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2309,2310],[2369,2370,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2072,2073,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2369,2370],[2429,2430,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
2132,2133,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2429,2430],[2489,2490,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2192,2193,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2489,2490],[2549,2550,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2252,2253,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2549,2550],[1949,1950,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2312,2313,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1949,1950],[2009,2010,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,1164,1165,1166,1167,1168,0,0,0,0,0,0,0,0,0,0,0,2372,2373,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2009,2010],[2069,2070,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1224,1225,1226,1227,1228,0,0,0,0,0,0,0,0,0,0,0,1952,1953,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2069,2070],[2129,2130,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1284,1285,1286,1287,1288,0,0,0,0,0,0,0,0,0,0,0,2012,2013,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2129,2130],[2189,2190,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1344,1345,
1346,1347,1348,0,0,0,0,0,0,0,0,0,0,0,2072,2073,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2189,2190],[2249,2250,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1404,1405,1406,1407,1408,0,0,0,0,0,0,0,0,0,0,0,2132,2133,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2249,2250],[2309,2310,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,137,138,139,140,0,0,0,0,0,0,0,0,0,0,0,2192,2193,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2309,2310],[2369,2370,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2252,2253,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,2369,2370],[2429,2430,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2312,2313,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2429,2430],[2489,2490,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2372,2373,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2489,2490],[2549,2550,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2549,2550],[1949,1950,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,1949,1950,295,296,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1949,1950],[2009,2010,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2009,2010,0,322,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2009,2010],[2069,2070,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2069,2070,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2069,2070],[2129,2130,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2129,2130,0,0,83,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2129,
2130],[2189,2190,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2189,2190,0,0,109,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2189,2190],[2249,2250,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2249,2250,0,0,135,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2249,2250],[2309,2310,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2309,2310,0,0,161,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2309,2310],[2369,2370,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,2369,2370,0,0,187,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2369,2370],[2429,2430,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2429,2430,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2429,2430],[2489,2490,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1949,1950,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2489,2490],[2549,2550,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2009,2010,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2549,2550],[1949,1950,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2069,2070,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1949,1950],[2009,2010,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2129,2130,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2009,2010],[2069,2070,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2189,2190,0,322,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2069,2070],[2129,2130,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2249,2250,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2129,2130],[2189,2190,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2309,2310,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2189,2190],[2249,2250,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2369,2370,295,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2249,2250],[2309,2310,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2429,2430,0,322,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2309,2310],[2369,2370,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2489,2490,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2369,2370],[2429,2430,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2549,2550,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2429,2430],[2489,2490,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2489,2490],[2549,2550,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,2549,2550],[1949,1950,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1949,1950],[2009,2010,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2009,2010],[2069,2070,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2069,2070],[2129,2130,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1770,1771,1772,
1773,1774,1775,1776,1777,1778,1779,1780,1770,1771,1772,1773,1774,1775,1776,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780],[2189,2190,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1830,1831,1832,1833,1834,1835,1836,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840],[2249,2250,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2249,2250],[2309,2310,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2309,2310],[2369,2370,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2369,2370],[2429,2430,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2429,2430],[2489,2490,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,2489,2490],[2549,2550,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2549,2550]]
}]
};
LevelGameResources=[new ig.Image("media/graphics/backgrounds/BG 1.png"),new ig.Image("media/graphics/backgrounds/tile2.png")]
});
ig.baked=!0;

ig.module("game.levels.level-1").requires("impact.image","game.entities.CPU","game.entities.goal","game.entities.char","game.entities.cannon","game.entities.yarn").defines(function(){
LevelLevel1={
entities:[{
type:"EntityCPU",x:1040,y:744
},{
type:"EntityGoal",x:492,y:160
},{
type:"EntityChar",x:283,y:372
},{
type:"EntityCannon",x:284,y:375
},{
type:"EntityYarn",x:352,y:312
},{
type:"EntityYarn",x:400,y:260
},{
type:"EntityYarn",x:448,y:212
}],layer:[{
name:"background",width:60,height:60,linkWithCollision:!1,visible:1,
tilesetName:"media/graphics/backgrounds/BG 1.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,dataCompressed:"1/1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60/1/61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120/1/121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180/1/181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240/1/241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300/1/301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360/1/361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420/1/421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480/1/481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540/1/541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600/1/601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660/1/661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720/1/721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780/1/781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840/1/841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900/1/901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960/1/961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1000,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020/1/1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080/1/1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140/1/1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200/1/1201,1202,1203,1204,1205,1206,1207,1208,1209,1210,1211,1212,1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260/1/1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320/1/1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380/1/1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440/1/1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500/1/1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560/1/1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620/1/1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680/1/1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740/1/1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800/1/1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860/1/1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920/1/1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980/1/1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040/1/2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100/1/2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160/1/2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220/1/2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280/1/2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300,2301,2302,2303,2304,2305,2306,2307,2308,2309,2310,2311,2312,2313,2314,2315,2316,2317,2318,2319,2320,2321,2322,2323,2324,2325,2326,2327,2328,2329,2330,2331,2332,2333,2334,2335,2336,2337,2338,2339,2340/1/2341,2342,2343,2344,2345,2346,2347,2348,2349,2350,2351,2352,2353,2354,2355,2356,2357,2358,2359,2360,2361,2362,2363,2364,2365,2366,2367,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383,2384,2385,2386,2387,2388,2389,2390,2391,2392,2393,2394,2395,2396,2397,2398,2399,2400/1/2401,2402,2403,2404,2405,2406,2407,2408,2409,2410,2411,2412,2413,2414,2415,2416,2417,2418,2419,2420,2421,2422,2423,2424,2425,2426,2427,2428,2429,2430,2431,2432,2433,2434,2435,2436,2437,2438,2439,2440,2441,2442,2443,2444,2445,2446,2447,2448,2449,2450,2451,2452,2453,2454,2455,2456,2457,2458,2459,2460/1/2461,2462,2463,2464,2465,2466,2467,2468,2469,2470,2471,2472,2473,2474,2475,2476,2477,2478,2479,2480,2481,2482,2483,2484,2485,2486,2487,2488,2489,2490,2491,2492,2493,2494,2495,2496,2497,2498,2499,2500,2501,2502,2503,2504,2505,2506,2507,2508,2509,2510,2511,2512,2513,2514,2515,2516,2517,2518,2519,2520/1/2521,2522,2523,2524,2525,2526,2527,2528,2529,2530,2531,2532,2533,2534,2535,2536,2537,2538,2539,2540,2541,2542,2543,2544,2545,2546,2547,2548,2549,2550,2551,2552,2553,2554,2555,2556,2557,2558,2559,2560,2561,2562,2563,2564,2565,2566,2567,2568,2569,2570,2571,2572,2573,2574,2575,2576,2577,2578,2579,2580/1/2581,2582,2583,2584,2585,2586,2587,2588,2589,2590,2591,2592,2593,2594,2595,2596,2597,2598,2599,2600,2601,2602,2603,2604,2605,2606,2607,2608,2609,2610,2611,2612,2613,2614,2615,2616,2617,2618,2619,2620,2621,2622,2623,2624,2625,2626,2627,2628,2629,2630,2631,2632,2633,2634,2635,2636,2637,2638,2639,2640/1/2641,2642,2643,2644,2645,2646,2647,2648,2649,2650,2651,2652,2653,2654,2655,2656,2657,2658,2659,2660,2661,2662,2663,2664,2665,2666,2667,2668,2669,2670,2671,2672,2673,2674,2675,2676,2677,2678,2679,2680,2681,2682,2683,2684,2685,2686,2687,2688,2689,2690,2691,2692,2693,2694,2695,2696,2697,2698,2699,2700/1/2701,2702,2703,2704,2705,2706,2707,2708,2709,2710,2711,2712,2713,2714,2715,2716,2717,2718,2719,2720,2721,2722,2723,2724,2725,2726,2727,2728,2729,2730,2731,2732,2733,2734,2735,2736,2737,2738,2739,2740,2741,2742,2743,2744,2745,2746,2747,2748,2749,2750,2751,2752,2753,2754,2755,2756,2757,2758,2759,2760/1/2761,2762,2763,2764,2765,2766,2767,2768,2769,2770,2771,2772,2773,2774,2775,2776,2777,2778,2779,2780,2781,2782,2783,2784,2785,2786,2787,2788,2789,2790,2791,2792,2793,2794,2795,2796,2797,2798,2799,2800,2801,2802,2803,2804,2805,2806,2807,2808,2809,2810,2811,2812,2813,2814,2815,2816,2817,2818,2819,2820/1/2821,2822,2823,2824,2825,2826,2827,2828,2829,2830,2831,2832,2833,2834,2835,2836,2837,2838,2839,2840,2841,2842,2843,2844,2845,2846,2847,2848,2849,2850,2851,2852,2853,2854,2855,2856,2857,2858,2859,2860,2861,2862,2863,2864,2865,2866,2867,2868,2869,2870,2871,2872,2873,2874,2875,2876,2877,2878,2879,2880/1/2881,2882,2883,2884,2885,2886,2887,2888,2889,2890,2891,2892,2893,2894,2895,2896,2897,2898,2899,2900,2901,2902,2903,2904,2905,2906,2907,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940/1/2941,2942,2943,2944,2945,2946,2947,2948,2949,2950,2951,2952,2953,2954,2955,2956,2957,2958,2959,2960,2961,2962,2963,2964,2965,2966,2967,2968,2969,2970,2971,2972,2973,2974,2975,2976,2977,2978,2979,2980,2981,2982,2983,2984,2985,2986,2987,2988,2989,2990,2991,2992,2993,2994,2995,2996,2997,2998,2999,3000/1/3001,3002,3003,3004,3005,3006,3007,3008,3009,3010,3011,3012,3013,3014,3015,3016,3017,3018,3019,3020,3021,3022,3023,3024,3025,3026,3027,3028,3029,3030,3031,3032,3033,3034,3035,3036,3037,3038,3039,3040,3041,3042,3043,3044,3045,3046,3047,3048,3049,3050,3051,3052,3053,3054,3055,3056,3057,3058,3059,3060/1/3061,3062,3063,3064,3065,3066,3067,3068,3069,3070,3071,3072,3073,3074,3075,3076,3077,3078,3079,3080,3081,3082,3083,3084,3085,3086,3087,3088,3089,3090,3091,3092,3093,3094,3095,3096,3097,3098,3099,3100,3101,3102,3103,3104,3105,3106,3107,3108,3109,3110,3111,3112,3113,3114,3115,3116,3117,3118,3119,3120/1/3121,3122,3123,3124,3125,3126,3127,3128,3129,3130,3131,3132,3133,3134,3135,3136,3137,3138,3139,3140,3141,3142,3143,3144,3145,3146,3147,3148,3149,3150,3151,3152,3153,3154,3155,3156,3157,3158,3159,3160,3161,3162,3163,3164,3165,3166,3167,3168,3169,3170,3171,3172,3173,3174,3175,3176,3177,3178,3179,3180/1/3181,3182,3183,3184,3185,3186,3187,3188,3189,3190,3191,3192,3193,3194,3195,3196,3197,3198,3199,3200,3201,3202,3203,3204,3205,3206,3207,3208,3209,3210,3211,3212,3213,3214,3215,3216,3217,3218,3219,3220,3221,3222,3223,3224,3225,3226,3227,3228,3229,3230,3231,3232,3233,3234,3235,3236,3237,3238,3239,3240/1/3241,3242,3243,3244,3245,3246,3247,3248,3249,3250,3251,3252,3253,3254,3255,3256,3257,3258,3259,3260,3261,3262,3263,3264,3265,3266,3267,3268,3269,3270,3271,3272,3273,3274,3275,3276,3277,3278,3279,3280,3281,3282,3283,3284,3285,3286,3287,3288,3289,3290,3291,3292,3293,3294,3295,3296,3297,3298,3299,3300/1/3301,3302,3303,3304,3305,3306,3307,3308,3309,3310,3311,3312,3313,3314,3315,3316,3317,3318,3319,3320,3321,3322,3323,3324,3325,3326,3327,3328,3329,3330,3331,3332,3333,3334,3335,3336,3337,3338,3339,3340,3341,3342,3343,3344,3345,3346,3347,3348,3349,3350,3351,3352,3353,3354,3355,3356,3357,3358,3359,3360/1/3361,3362,3363,3364,3365,3366,3367,3368,3369,3370,3371,3372,3373,3374,3375,3376,3377,3378,3379,3380,3381,3382,3383,3384,3385,3386,3387,3388,3389,3390,3391,3392,3393,3394,3395,3396,3397,3398,3399,3400,3401,3402,3403,3404,3405,3406,3407,3408,3409,3410,3411,3412,3413,3414,3415,3416,3417,3418,3419,3420/1/3421,3422,3423,3424,3425,3426,3427,3428,3429,3430,3431,3432,3433,3434,3435,3436,3437,3438,3439,3440,3441,3442,3443,3444,3445,3446,3447,3448,3449,3450,3451,3452,3453,3454,3455,3456,3457,3458,3459,3460,3461,3462,3463,3464,3465,3466,3467,3468,3469,3470,3471,3472,3473,3474,3475,3476,3477,3478,3479,3480/1/3481,3482,3483,3484,3485,3486,3487,3488,3489,3490,3491,3492,3493,3494,3495,3496,3497,3498,3499,3500,3501,3502,3503,3504,3505,3506,3507,3508,3509,3510,3511,3512,3513,3514,3515,3516,3517,3518,3519,3520,3521,3522,3523,3524,3525,3526,3527,3528,3529,3530,3531,3532,3533,3534,3535,3536,3537,3538,3539,3540/1/3541,3542,3543,3544,3545,3546,3547,3548,3549,3550,3551,3552,3553,3554,3555,3556,3557,3558,3559,3560,3561,3562,3563,3564,3565,3566,3567,3568,3569,3570,3571,3572,3573,3574,3575,3576,3577,3578,3579,3580,3581,3582,3583,3584,3585,3586,3587,3588,3589,3590,3591,3592,3593,3594,3595,3596,3597,3598,3599,3600",
dataFormat:"RLE"
},{
name:"collision",width:60,height:60,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,dataCompressed:"1/0x60/1/0x15,1x33,0x12/11/0x15,1,0x31,1,0x12/2/0x15,1,0x15,1x7,0x9,1,0x12/45/0x15,1,0x31,1,0x12",dataFormat:"RLE"
},{
name:"tile",width:120,height:120,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/tile2.png",repeat:!1,preRender:!0,distance:"1",tilesize:8,foreground:!1,dataCompressed:"1/86,87,88,89,90,86,87,88,89,90,86,87,88,89,1590,1591,1592,1593,1594,1595,1596,1590,1591,1592,1593,1594,1595,1596,7019,7020,7021,7022,7023,7024,7025,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7032,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7032,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7032,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7032,7024,7025,7026,7027,7028,7029,7030,7031,7032,7033,7034,7035,7036,7037,7038,7737,7738,7739,7740,0x22/1/63,0x2,47,48,49,50,0x6,51,1650,1651,1652,1653,1654,1655,1656,1650,1651,1652,1653,1654,1655,1656,7139,7140,7141,7142,7143,7144,7145,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7152,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7152,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7152,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7152,7144,7145,7146,7147,7148,7149,7150,7151,7152,7153,7154,7155,7156,7157,7158,7857,7858,7859,7860,0x22/1/93,0x2,77,78,79,80,0x6,81,2429,2430,84,85,0,93,0x8,7259,7260,7261,7262,7263,7264,7265,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7272,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7272,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7272,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7272,7264,7265,7266,7267,7268,7269,7270,7271,7272,7273,7274,7275,7276,7277,7278,7977,7978,7979,7980,0x22/1/33,47,48,49,50,109,110,0x6,111,2489,2490,52,53,54,33,0x8,7379,7380,7381,7382,7383,7384,7385,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7392,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7392,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7392,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7392,7384,7385,7386,7387,7388,7389,7390,7391,7392,7393,7394,7395,7396,7397,7398,8097,8098,8099,8100,0x22/1/63,77,78,79,80,0x9,2549,2550,82,83,84,63,0x8,7977,7978,7979,7980,0x15,2189,2190,0x45,8217,8218,8219,8220,0x22/1/33,107,108,109,110,0x9,1949,1950,112,113,114,33,0x8,8097,8098,8099,8100,0x15,2249,2250,0x45,8337,8338,8339,8340,0x22/1/63,0x13,2009,2010,0x3,63,0x8,8217,8218,8219,8220,0x15,2309,2310,0x45,8457,8458,8459,8460,0x22/1/93,0x13,2069,2070,0x12,8337,8338,8339,8340,0x15,2369,2370,0x45,8577,8578,8579,8580,0x22/1/63,0x13,2129,2130,0x12,8457,8458,8459,8460,0x15,2429,2430,0x45,8697,8698,8699,8700,0x22/1/93,0x13,2189,2190,0x12,8577,8578,8579,8580,0x15,2489,2490,0x45,8817,8818,8819,8820,0x22/1/123,0x13,2249,2250,0x12,8697,8698,8699,8700,0x15,2549,2550,0x45,8937,8938,8939,8940,0x22/1/3,0x8,3x2,0x3,2309,2310,0x12,8817,8818,8819,8820,0x15,1949,1950,0x45,9057,9058,9059,9060,0x22/1/33,0x8,33x2,0x3,2369,2370,0x12,8937,8938,8939,8940,0x15,2009,2010,0x45,9177,9178,9179,9180,0x22/1/63,0x8,63x2,0x3,2429,2430,0x12,9057,9058,9059,9060,0x15,2069,2070,0x45,9297,9298,9299,9300,0x22/1/93,0x8,93x2,0x3,2489,2490,0x12,9177,9178,9179,9180,0x15,2129,2130,0x45,8097,8098,8099,8100,0x22/1/123,0x8,33x2,0x3,2549,2550,0x12,8097,8098,8099,8100,0x15,2189,2190,0x45,8217,8218,8219,8220,0x22/1/3,0x8,33,63,0x3,1949,1950,0x12,8217,8218,8219,8220,0x15,2249,2250,0x45,8337,8338,8339,8340,0x22/1/33,0x8,63,33,0x3,2009,2010,0x12,9417,9418,9419,9420,0x9,2489,0x9,2489,2490,0x41,8457,8458,8459,8460,0x22/1/63,0x8,93,63,0x3,2069,2070,0x12,9537,9538,9539,9540,0x9,2549,0x9,2549,2550,0x41,8577,8578,8579,8580,0x22/1/93,0x8,33,93,0x3,2129,2130,0x12,8097,8098,8099,8100,0x9,1949,0x9,1949,1950,0x41,8697,8698,8699,8700,0x22/1/123,0x8,63x2,0x3,2189,2190,0x12,8217,8218,8219,8220,0x9,2009,0x9,2009,2010,0x41,8817,8818,8819,8820,0x22/1/3,0x8,93x2,0x3,2249,2250,0x12,8337,8338,8339,8340,0x9,2069,0x9,2069,2070,0x41,8937,8938,8939,8940,0x22/1/33,0x8,123x2,0x3,2309,2310,0x12,8457,8458,8459,8460,0x9,2129,0x9,2129,2130,0x41,9057,9058,9059,9060,0x22/1/63,0x8,3x2,0x3,2369,2370,0x12,8577,8578,8579,8580,0x9,2189,0x9,2189,2190,0x41,9177,9178,9179,9180,0x22/1/93,0x8,33x2,0x3,2429,2430,0x12,8697,8698,8699,8700,0x9,2249,0x9,2249,2250,0x41,9297,9298,9299,9300,0x22/1/123,0x8,63x2,0x3,2489,2490,0x12,8817,8818,8819,8820,0x9,2309,0x9,2309,2310,0x41,9417,9418,9419,9420,0x22/1/3,0x8,93x2,0x3,2549,2550,0x12,9417,9418,9419,9420,0x15,2189,2190,0x13,6299,6300,6301,6302,6303,6304,6305,6306,6307,6308,6309,6310,6311,6312,0x18,9537,9538,9539,9540,0x22/1/33,0x8,123x2,0x3,1949,1950,0x12,9537,9538,9539,9540,0x15,2249,2250,0x13,6419,6420,6421,6422,6423,6424,6425,6426,6427,6428,6429,6430,6431,6432,0x18,9057,9058,9059,9060,0x22/1/63,0x8,3x2,0x3,2009,2010,0x12,8097,8098,8099,8100,0x15,2309,2310,0x13,6539,6540,6541,6542,6543,6544,6545,6546,6547,6548,6549,6550,6551,6552,0x18,9177,9178,9179,9180,0x22/1/93,0x8,33x2,0x3,2069,2070,0x12,8217,8218,8219,8220,0x15,2369,2370,0x13,6659,6660,6661,6662,6663,6664,6665,6666,6667,6668,6669,6670,6671,6672,0x18,9297,9298,9299,9300,0x22/1/123,0x8,63x2,0x3,2129,2130,0x12,8337,8338,8339,8340,0x15,2429,2430,0x45,9417,9418,9419,9420,0x22/1/3,0x8,93x2,0x3,2189,2190,0x12,8457,8458,8459,8460,0x15,2489,2490,0x45,9537,9538,9539,9540,0x22/1/33,0x8,123x2,0x3,2249,2250,0x12,8577,8578,8579,8580,0x15,2549,2550,0x45,8097,8098,8099,8100,0x22/1/63,0x8,3x2,0x3,2309,2310,0x12,8697,8698,8699,8700,0x15,1949,1950,0x45,8217,8218,8219,8220,0x22/1/93,0x8,33x2,0x3,2369,2370,0x12,8817,8818,8819,8820,0x15,2009,2010,0x45,8337,8338,8339,8340,0x22/1/123,0x8,63x2,0x3,2429,2430,0x12,8937,8938,8939,8940,0x15,2069,2070,0x45,8457,8458,8459,8460,0x22/1/3,0x8,93x2,0x3,2489,2490,0x12,9057,9058,9059,9060,0x15,2129,2130,0x45,8577,8578,8579,8580,0x22/1/33,0x8,123x2,0x3,2549,2550,0x12,9177,9178,9179,9180,0x15,2189,2190,0x45,8697,8698,8699,8700,0x22/1/63,0x8,3x2,0x3,1949,1950,0x12,9297,9298,9299,9300,0x15,2249,2250,0x45,8817,8818,8819,8820,0x22/1/93,0x8,33x2,0x3,2009,2010,0x12,9417,9418,9419,9420,0x15,2309,2310,0x45,8937,8938,8939,8940,0x22/1/123,0x8,63x2,0x3,2069,2070,0x12,9537,9538,9539,9540,0x15,2369,2370,0x45,9057,9058,9059,9060,0x22/1/3,0x8,93x2,0x3,2129,2130,0x12,8097,8098,8099,8100,0x15,2429,2430,0x45,9177,9178,9179,9180,0x22/1/33,0x8,123x2,0x3,2189,2190,0x12,8217,8218,8219,8220,0x15,2489,2490,0x45,9297,9298,9299,9300,0x22/1/63,0x8,3x2,0x3,2249,2250,0x12,8337,8338,8339,8340,0x15,2549,2550,0x45,9417,9418,9419,9420,0x22/1/93,0x8,33x2,0x3,2309,2310,0x12,8457,8458,8459,8460,0x15,1949,1950,0x45,9537,9538,9539,9540,0x22/1/33,0x8,63x2,0x3,2369,2370,0x12,8577,8578,8579,8580,0x15,2009,2010,0x45,8097,8098,8099,8100,0x22/1/63,0x8,93x2,0x3,2429,2430,0x12,8697,8698,8699,8700,0x15,2069,2070,0x45,8217,8218,8219,8220,0x22/1/93,0x8,123x2,0x3,2489,2490,0x12,8817,8818,8819,8820,0x15,2129,2130,0x45,8337,8338,8339,8340,0x22/1/123,0x8,3x2,0x3,2549,2550,0x12,8937,8938,8939,8940,0x15,2189,2190,0x45,8457,8458,8459,8460,0x22/1/3,0x8,33x2,0x3,1949,1950,0x12,9057,9058,9059,9060,0x15,1949,1950,0x45,8577,8578,8579,8580,0x22/1/33,0x8,63x2,0x3,2009,2010,0x12,9177,9178,9179,9180,0x15,2009,2010,0x45,8697,8698,8699,8700,0x22/1/63,0x8,93x2,0x3,2069,2070,0x12,9297,9298,9299,9300,0x15,2069,2070,0x45,8817,8818,8819,8820,0x22/1/93,0x8,123x2,0x3,2129,2130,0x12,9417,9418,9419,9420,0x15,2129,2130,0x45,8937,8938,8939,8940,0x22/1/123,0x8,3x2,0x3,2189,2190,0x12,9537,9538,9539,9540,0x15,2189,2190,0x45,9057,9058,9059,9060,0x22/1/3,0x8,33x2,0x3,2249,2250,0x12,8577,8578,8579,8580,0x15,2249,2250,0x45,9177,9178,9179,9180,0x22/1/33,0x8,63x2,0x3,2309,2310,0x12,8697,8698,8699,8700,0x15,2309,2310,0x45,9297,9298,9299,9300,0x22/1/63,0x8,93x2,0x3,2369,2370,0x12,8817,8818,8819,8820,0x15,2369,2370,0x45,9417,9418,9419,9420,0x22/1/93,0x8,123x2,0x3,2429,2430,0x12,8937,8938,8939,8940,0x15,2429,2430,0x45,9537,9538,9539,9540,0x22/1/0x14,2489,2490,0x12,9057,9058,9059,9060,0x15,2489,2490,0x45,8097,8098,8099,8100,0x22/1/0x14,2549,2550,0x12,9177,9178,9179,9180,0x15,2549,2550,0x45,8217,8218,8219,8220,0x22/1/0x28,9297,9298,9299,9300,0x62,8337,8338,8339,8340,0x22/1/0x28,9417,9418,9419,9420,0x62,8457,8458,8459,8460,0x22/1/0x28,9537,9538,9539,9540,0x62,8577,8578,8579,8580,0x22/1/0x28,9657,9658,9659,9660,0x62,8697,8698,8699,8700,0x22/1/0x28,8097,8098,8099,8100,0x62,8817,8818,8819,8820,0x22/1/0x28,8217,8218,8219,8220,0x62,8937,8938,8939,8940,0x22/1/0x28,8337,8338,8339,8340,0x62,9057,9058,9059,9060,0x22/1/0x28,8457,8458,8459,8460,0x62,9177,9178,9179,9180,0x22/1/0x28,8577,8578,8579,8580,0x62,9297,9298,9299,9300,0x22/1/0x28,8697,8698,8699,8700,0x62,9417,9418,9419,9420,0x22/1/0x28,8817,8818,8819,8820,0x62,9537,9538,9539,9540,0x22/1/0x28,8937,8938,8939,8940,0x62,8097,8098,8099,8100,0x22/1/0x28,9057,9058,9059,9060,0x62,8217,8218,8219,8220,0x22/1/0x28,9177,9178,9179,9180,0x62,8337,8338,8339,8340,0x22/1/0x28,9297,9298,9299,9300,0x62,8457,8458,8459,8460,0x22/1/0x28,9417,9418,9419,9420,0x62,8577,8578,8579,8580,0x22/1/0x28,9537,9538,9539,9540,0x62,8697,8698,8699,8700,0x22/1/0x28,9537,9538,9539,9540,0x62,8817,8818,8819,8820,0x22/1/0x28,8097,8098,8099,8100,0x62,8937,8938,8939,8940,0x22/1/0x28,8217,8218,8219,8220,0x62,9057,9058,9059,9060,0x22/1/0x28,8337,8338,8339,8340,0x62,9177,9178,9179,9180,0x22/1/0x28,8457,8458,8459,8460,0x62,9297,9298,9299,9300,0x22/1/0x28,8577,8578,8579,8580,0x62,9417,9418,9419,9420,0x22/1/0x28,8697,8698,8699,8700,0x62,9537,9538,9539,9540,0x22/1/0x28,8817,8818,8819,8820,0x62,8097,8098,8099,8100,0x22/1/0x28,8937,8938,8939,8940,0x62,8217,8218,8219,8220,0x22/1/0x28,9057,9058,9059,9060,0x62,8337,8338,8339,8340,0x22/1/0x28,9177,9178,9179,9180,0x62,8457,8458,8459,8460,0x22/1/0x28,9297,9298,9299,9300,0x62,8577,8578,8579,8580,0x22/1/0x28,9417,9418,9419,9420,0x62,8697,8698,8699,8700,0x22/1/0x28,9537,9538,9539,9540,0x62,8817,8818,8819,8820,0x22/1/0x28,8577,8578,8579,8580,0x62,8097,8098,8099,8100,0x22/1/0x28,8697,8698,8699,8700,0x62,8217,8218,8219,8220,0x22/1/0x28,8817,8818,8819,8820,0x62,8337,8338,8339,8340,0x22/1/0x28,8937,8938,8939,8940,0x62,8457,8458,8459,8460,0x22/1/0x28,9057,9058,9059,9060,0x62,8577,8578,8579,8580,0x22/1/0x28,9177,9178,9179,9180,0x62,8697,8698,8699,8700,0x22/1/0x28,9297,9298,9299,9300,0x62,8817,8818,8819,8820,0x22/1/0x28,8097,8098,8099,8100,0x62,8937,8938,8939,8940,0x22/1/0x28,8217,8218,8219,8220,0x62,9057,9058,9059,9060,0x22/1/0x28,8337,8338,8339,8340,0x62,9177,9178,9179,9180,0x22/1/0x28,8457,8458,8459,8460,0x62,9297,9298,9299,9300,0x22/1/0x28,8577,8578,8579,8580,0x62,9417,9418,9419,9420,0x22/1/0x28,8697,8698,8699,8700,0x62,9537,9538,9539,9540,0x22/1/0x28,8817,8818,8819,8820,0x62,8457,8458,8459,8460,0x22/1/0x28,8937,8938,8939,8940,0x62,8577,8578,8579,8580,0x22/1/0x28,9057,9058,9059,9060,0x62,8697,8698,8699,8700,0x22/1/0x28,9177,9178,9179,9180,0x62,8817,8818,8819,8820,0x22/1/0x28,9297,9298,9299,9300,0x62,8937,8938,8939,8940,0x22/1/0x28,9417,9418,9419,9420,0x62,9057,9058,9059,9060,0x22/1/0x28,9537,9538,9539,9540,0x62,9177,9178,9179,9180,0x22/1/0x28,9297,9298,9299,9300,0x62,9297,9298,9299,9300,0x22/1/0x28,9417,9418,9419,9420,0x62,9417,9418,9419,9420,0x22/1/0x28,9537,9538,9539,9540,0x62,9537,9538,9539,9540,0x22/1/0x28,9657,9658,9659,9660,0x62,9657,9658,9659,9660,0x22/1/0x28,9777,9778,9779,9780,0x62,9777,9778,9779,9780,0x22/1/0x28,9897,9898,9899,9900,0x62,9897,9898,9899,9900,0x22/1/0x28,10017,10018,10019,10020,0x62,10017,10018,10019,10020,0x22/1/0x28,10137,10138,10139,10140,0x62,10137,10138,10139,10140,0x22/1/0x28,10257,10258,10259,10260,0x62,10257,10258,10259,10260,0x22",
dataFormat:"RLE"
}]
};
LevelLevel1Resources=[new ig.Image("media/graphics/backgrounds/BG 1.png"),new ig.Image("media/graphics/backgrounds/tile2.png")]
});
ig.baked=!0;

ig.module("game.levels.level-2").requires("impact.image","game.entities.CPU","game.entities.goal","game.entities.char","game.entities.cannon","game.entities.yarn").defines(function(){
LevelLevel2={
entities:[{
type:"EntityCPU",x:1040,y:744
},{
type:"EntityGoal",x:292,y:108
},{
type:"EntityChar",x:491,y:892
},{
type:"EntityCannon",x:492,y:891
},{
type:"EntityCannon",x:484,y:579
},{
type:"EntityCannon",x:692,y:255
},{
type:"EntityYarn",x:492,y:744
},{
type:"EntityYarn",x:584,y:404
},{
type:"EntityYarn",x:576,y:192
}],
layer:[{
name:"background",width:60,height:60,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/BG 1.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,dataCompressed:"1/1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60/1/61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120/1/121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180/1/181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240/1/241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300/1/301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360/1/361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420/1/421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480/1/481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540/1/541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600/1/601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660/1/661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720/1/721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780/1/781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840/1/841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900/1/901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960/1/961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1000,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020/1/1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080/1/1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140/1/1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200/1/1201,1202,1203,1204,1205,1206,1207,1208,1209,1210,1211,1212,1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260/1/1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320/1/1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380/1/1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440/1/1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500/1/1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560/1/1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620/1/1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680/1/1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740/1/1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800/1/1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860/1/1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920/1/1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980/1/1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040/1/2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100/1/2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160/1/2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220/1/2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280/1/2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300,2301,2302,2303,2304,2305,2306,2307,2308,2309,2310,2311,2312,2313,2314,2315,2316,2317,2318,2319,2320,2321,2322,2323,2324,2325,2326,2327,2328,2329,2330,2331,2332,2333,2334,2335,2336,2337,2338,2339,2340/1/2341,2342,2343,2344,2345,2346,2347,2348,2349,2350,2351,2352,2353,2354,2355,2356,2357,2358,2359,2360,2361,2362,2363,2364,2365,2366,2367,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383,2384,2385,2386,2387,2388,2389,2390,2391,2392,2393,2394,2395,2396,2397,2398,2399,2400/1/2401,2402,2403,2404,2405,2406,2407,2408,2409,2410,2411,2412,2413,2414,2415,2416,2417,2418,2419,2420,2421,2422,2423,2424,2425,2426,2427,2428,2429,2430,2431,2432,2433,2434,2435,2436,2437,2438,2439,2440,2441,2442,2443,2444,2445,2446,2447,2448,2449,2450,2451,2452,2453,2454,2455,2456,2457,2458,2459,2460/1/2461,2462,2463,2464,2465,2466,2467,2468,2469,2470,2471,2472,2473,2474,2475,2476,2477,2478,2479,2480,2481,2482,2483,2484,2485,2486,2487,2488,2489,2490,2491,2492,2493,2494,2495,2496,2497,2498,2499,2500,2501,2502,2503,2504,2505,2506,2507,2508,2509,2510,2511,2512,2513,2514,2515,2516,2517,2518,2519,2520/1/2521,2522,2523,2524,2525,2526,2527,2528,2529,2530,2531,2532,2533,2534,2535,2536,2537,2538,2539,2540,2541,2542,2543,2544,2545,2546,2547,2548,2549,2550,2551,2552,2553,2554,2555,2556,2557,2558,2559,2560,2561,2562,2563,2564,2565,2566,2567,2568,2569,2570,2571,2572,2573,2574,2575,2576,2577,2578,2579,2580/1/2581,2582,2583,2584,2585,2586,2587,2588,2589,2590,2591,2592,2593,2594,2595,2596,2597,2598,2599,2600,2601,2602,2603,2604,2605,2606,2607,2608,2609,2610,2611,2612,2613,2614,2615,2616,2617,2618,2619,2620,2621,2622,2623,2624,2625,2626,2627,2628,2629,2630,2631,2632,2633,2634,2635,2636,2637,2638,2639,2640/1/2641,2642,2643,2644,2645,2646,2647,2648,2649,2650,2651,2652,2653,2654,2655,2656,2657,2658,2659,2660,2661,2662,2663,2664,2665,2666,2667,2668,2669,2670,2671,2672,2673,2674,2675,2676,2677,2678,2679,2680,2681,2682,2683,2684,2685,2686,2687,2688,2689,2690,2691,2692,2693,2694,2695,2696,2697,2698,2699,2700/1/2701,2702,2703,2704,2705,2706,2707,2708,2709,2710,2711,2712,2713,2714,2715,2716,2717,2718,2719,2720,2721,2722,2723,2724,2725,2726,2727,2728,2729,2730,2731,2732,2733,2734,2735,2736,2737,2738,2739,2740,2741,2742,2743,2744,2745,2746,2747,2748,2749,2750,2751,2752,2753,2754,2755,2756,2757,2758,2759,2760/1/2761,2762,2763,2764,2765,2766,2767,2768,2769,2770,2771,2772,2773,2774,2775,2776,2777,2778,2779,2780,2781,2782,2783,2784,2785,2786,2787,2788,2789,2790,2791,2792,2793,2794,2795,2796,2797,2798,2799,2800,2801,2802,2803,2804,2805,2806,2807,2808,2809,2810,2811,2812,2813,2814,2815,2816,2817,2818,2819,2820/1/2821,2822,2823,2824,2825,2826,2827,2828,2829,2830,2831,2832,2833,2834,2835,2836,2837,2838,2839,2840,2841,2842,2843,2844,2845,2846,2847,2848,2849,2850,2851,2852,2853,2854,2855,2856,2857,2858,2859,2860,2861,2862,2863,2864,2865,2866,2867,2868,2869,2870,2871,2872,2873,2874,2875,2876,2877,2878,2879,2880/1/2881,2882,2883,2884,2885,2886,2887,2888,2889,2890,2891,2892,2893,2894,2895,2896,2897,2898,2899,2900,2901,2902,2903,2904,2905,2906,2907,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940/1/2941,2942,2943,2944,2945,2946,2947,2948,2949,2950,2951,2952,2953,2954,2955,2956,2957,2958,2959,2960,2961,2962,2963,2964,2965,2966,2967,2968,2969,2970,2971,2972,2973,2974,2975,2976,2977,2978,2979,2980,2981,2982,2983,2984,2985,2986,2987,2988,2989,2990,2991,2992,2993,2994,2995,2996,2997,2998,2999,3000/1/3001,3002,3003,3004,3005,3006,3007,3008,3009,3010,3011,3012,3013,3014,3015,3016,3017,3018,3019,3020,3021,3022,3023,3024,3025,3026,3027,3028,3029,3030,3031,3032,3033,3034,3035,3036,3037,3038,3039,3040,3041,3042,3043,3044,3045,3046,3047,3048,3049,3050,3051,3052,3053,3054,3055,3056,3057,3058,3059,3060/1/3061,3062,3063,3064,3065,3066,3067,3068,3069,3070,3071,3072,3073,3074,3075,3076,3077,3078,3079,3080,3081,3082,3083,3084,3085,3086,3087,3088,3089,3090,3091,3092,3093,3094,3095,3096,3097,3098,3099,3100,3101,3102,3103,3104,3105,3106,3107,3108,3109,3110,3111,3112,3113,3114,3115,3116,3117,3118,3119,3120/1/3121,3122,3123,3124,3125,3126,3127,3128,3129,3130,3131,3132,3133,3134,3135,3136,3137,3138,3139,3140,3141,3142,3143,3144,3145,3146,3147,3148,3149,3150,3151,3152,3153,3154,3155,3156,3157,3158,3159,3160,3161,3162,3163,3164,3165,3166,3167,3168,3169,3170,3171,3172,3173,3174,3175,3176,3177,3178,3179,3180/1/3181,3182,3183,3184,3185,3186,3187,3188,3189,3190,3191,3192,3193,3194,3195,3196,3197,3198,3199,3200,3201,3202,3203,3204,3205,3206,3207,3208,3209,3210,3211,3212,3213,3214,3215,3216,3217,3218,3219,3220,3221,3222,3223,3224,3225,3226,3227,3228,3229,3230,3231,3232,3233,3234,3235,3236,3237,3238,3239,3240/1/3241,3242,3243,3244,3245,3246,3247,3248,3249,3250,3251,3252,3253,3254,3255,3256,3257,3258,3259,3260,3261,3262,3263,3264,3265,3266,3267,3268,3269,3270,3271,3272,3273,3274,3275,3276,3277,3278,3279,3280,3281,3282,3283,3284,3285,3286,3287,3288,3289,3290,3291,3292,3293,3294,3295,3296,3297,3298,3299,3300/1/3301,3302,3303,3304,3305,3306,3307,3308,3309,3310,3311,3312,3313,3314,3315,3316,3317,3318,3319,3320,3321,3322,3323,3324,3325,3326,3327,3328,3329,3330,3331,3332,3333,3334,3335,3336,3337,3338,3339,3340,3341,3342,3343,3344,3345,3346,3347,3348,3349,3350,3351,3352,3353,3354,3355,3356,3357,3358,3359,3360/1/3361,3362,3363,3364,3365,3366,3367,3368,3369,3370,3371,3372,3373,3374,3375,3376,3377,3378,3379,3380,3381,3382,3383,3384,3385,3386,3387,3388,3389,3390,3391,3392,3393,3394,3395,3396,3397,3398,3399,3400,3401,3402,3403,3404,3405,3406,3407,3408,3409,3410,3411,3412,3413,3414,3415,3416,3417,3418,3419,3420/1/3421,3422,3423,3424,3425,3426,3427,3428,3429,3430,3431,3432,3433,3434,3435,3436,3437,3438,3439,3440,3441,3442,3443,3444,3445,3446,3447,3448,3449,3450,3451,3452,3453,3454,3455,3456,3457,3458,3459,3460,3461,3462,3463,3464,3465,3466,3467,3468,3469,3470,3471,3472,3473,3474,3475,3476,3477,3478,3479,3480/1/3481,3482,3483,3484,3485,3486,3487,3488,3489,3490,3491,3492,3493,3494,3495,3496,3497,3498,3499,3500,3501,3502,3503,3504,3505,3506,3507,3508,3509,3510,3511,3512,3513,3514,3515,3516,3517,3518,3519,3520,3521,3522,3523,3524,3525,3526,3527,3528,3529,3530,3531,3532,3533,3534,3535,3536,3537,3538,3539,3540/1/3541,3542,3543,3544,3545,3546,3547,3548,3549,3550,3551,3552,3553,3554,3555,3556,3557,3558,3559,3560,3561,3562,3563,3564,3565,3566,3567,3568,3569,3570,3571,3572,3573,3574,3575,3576,3577,3578,3579,3580,3581,3582,3583,3584,3585,3586,3587,3588,3589,3590,3591,3592,3593,3594,3595,3596,3597,3598,3599,3600",
dataFormat:"RLE"
},{
name:"collision",width:60,height:60,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,dataCompressed:"1/0x60/1/0x15,1x33,0x12/8/0x15,1,0x31,1,0x12/2/0x15,1x8,0x24,1,0x12/48/0x15,1,0x31,1,0x12",dataFormat:"RLE"
},{
name:"tile",width:120,height:120,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/tile2.png",repeat:!1,preRender:!0,distance:"1",tilesize:8,foreground:!1,dataCompressed:"1/86,87,88,89,90,86,87,88,89,90,86,87,88,89,1590,1591,1592,1593,1594,1595,1596,1590,1591,1592,1593,1594,1595,1596,7019,7020,7021,7022,7023,7024,7025,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7032,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7032,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7032,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7032,7024,7025,7026,7027,7028,7029,7030,7031,7032,7033,7034,7035,7036,7037,7038,7737,7738,7739,7740,0x22/1/63,0x2,47,48,49,50,0x6,51,1650,1651,1652,1653,1654,1655,1656,1650,1651,1652,1653,1654,1655,1656,7139,7140,7141,7142,7143,7144,7145,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7152,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7152,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7152,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7152,7144,7145,7146,7147,7148,7149,7150,7151,7152,7153,7154,7155,7156,7157,7158,7857,7858,7859,7860,0x22/1/93,0x2,77,78,79,80,0x6,81,2429,2430,84,85,0,93,0x8,7259,7260,7261,7262,7263,7264,7265,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7272,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7272,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7272,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7272,7264,7265,7266,7267,7268,7269,7270,7271,7272,7273,7274,7275,7276,7277,7278,7977,7978,7979,7980,0x22/1/33,47,48,49,50,109,110,0x6,111,2489,2490,52,53,54,33,0x8,7379,7380,7381,7382,7383,7384,7385,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7392,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7392,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7392,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7392,7384,7385,7386,7387,7388,7389,7390,7391,7392,7393,7394,7395,7396,7397,7398,8097,8098,8099,8100,0x22/1/63,77,78,79,80,0x9,2549,2550,82,83,84,63,0x8,7977,7978,7979,7980,0x15,2189,2190,0x45,8217,8218,8219,8220,0x22/1/33,107,108,109,110,0x9,1949,1950,112,113,114,33,0x8,8097,8098,8099,8100,0x15,2249,2250,0x45,8337,8338,8339,8340,0x22/1/63,0x13,2009,2010,0x3,63,0x8,8217,8218,8219,8220,0x15,2309,2310,0x45,8457,8458,8459,8460,0x22/1/93,0x13,2069,2070,0x12,8337,8338,8339,8340,0x15,2369,2370,0x45,8577,8578,8579,8580,0x22/1/63,0x13,2129,2130,0x12,8457,8458,8459,8460,0x15,2429,2430,0x45,8697,8698,8699,8700,0x22/1/93,0x13,2189,2190,0x12,8577,8578,8579,8580,0x15,2489,2490,0x45,8817,8818,8819,8820,0x22/1/123,0x13,2249,2250,0x12,8697,8698,8699,8700,0x15,2549,2550,0x45,8937,8938,8939,8940,0x22/1/3,0x8,3x2,0x3,2309,2310,0x12,8817,8818,8819,8820,0x15,1949,1950,0x45,9057,9058,9059,9060,0x22/1/33,0x8,33x2,0x3,2369,2370,0x12,8937,8938,8939,8940,0x15,2009,2010,0x45,9177,9178,9179,9180,0x22/1/63,0x8,63x2,0x3,2429,2430,0x12,9057,9058,9059,9060,0x15,2069,2070,0x45,9297,9298,9299,9300,0x22/1/93,0x8,93x2,0x3,2489,2490,0x12,9177,9178,9179,9180,0x15,2129,2130,0x45,8097,8098,8099,8100,0x22/1/123,0x8,33x2,0x3,2549,2550,0x12,8097,8098,8099,8100,0x15,2189,2190,0x45,8217,8218,8219,8220,0x22/1/3,0x8,33,63,0x3,1949,1950,0x12,8217,8218,8219,8220,0x15,2249,2250,0x45,8337,8338,8339,8340,0x22/1/33,0x8,63,33,0x3,2009,2010,0x12,8337,8338,8339,8340,0x15,2309,2310,0x45,8457,8458,8459,8460,0x22/1/63,0x8,93,63,0x3,2069,2070,0x12,8457,8458,8459,8460,0x15,2369,2370,0x45,8577,8578,8579,8580,0x22/1/93,0x8,33,93,0x3,2129,2130,0x12,8577,8578,8579,8580,0x15,2429,2430,0x45,8697,8698,8699,8700,0x22/1/123,0x8,63x2,0x3,2189,2190,0x12,7233,7234,7235,7236,7237,7238,7239,7240,7241,7236,7237,7238,7239,7240,7241,7242,7243,7244,0,2489,2490,0x45,8817,8818,8819,8820,0x22/1/3,0x8,93x2,0x3,2249,2250,0x12,7353,7354,7355,7356,7357,7358,7359,7360,7361,7356,7357,7358,7359,7360,7361,7362,7363,7364,0,2549,2550,0x45,8937,8938,8939,8940,0x22/1/33,0x8,123x2,0x3,2309,2310,0x12,7473,7474,7475,7476,7477,7478,7479,7480,7481,7476,7477,7478,7479,7480,7481,7482,7483,7484,0,1949,1950,0x45,9057,9058,9059,9060,0x22/1/63,0x8,3x2,0x3,2369,2370,0x12,9057,9058,9059,9060,0x15,2009,2010,0x45,9177,9178,9179,9180,0x22/1/93,0x8,33x2,0x3,2429,2430,0x12,9177,9178,9179,9180,0x15,2069,2070,0x45,9297,9298,9299,9300,0x22/1/123,0x8,63x2,0x3,2489,2490,0x12,9297,9298,9299,9300,0x15,2129,2130,0x45,9417,9418,9419,9420,0x22/1/3,0x8,93x2,0x3,2549,2550,0x12,9417,9418,9419,9420,0x15,2189,2190,0x45,9537,9538,9539,9540,0x22/1/33,0x8,123x2,0x3,1949,1950,0x12,9537,9538,9539,9540,0x15,2249,2250,0x45,9057,9058,9059,9060,0x22/1/63,0x8,3x2,0x3,2009,2010,0x12,8097,8098,8099,8100,0x15,2309,2310,0x45,9177,9178,9179,9180,0x22/1/93,0x8,33x2,0x3,2069,2070,0x12,8217,8218,8219,8220,0x15,2369,2370,0x45,9297,9298,9299,9300,0x22/1/123,0x8,63x2,0x3,2129,2130,0x12,8337,8338,8339,8340,0x15,2429,2430,0x45,9417,9418,9419,9420,0x22/1/3,0x8,93x2,0x3,2189,2190,0x12,8457,8458,8459,8460,0x15,2489,2490,0x45,9537,9538,9539,9540,0x22/1/33,0x8,123x2,0x3,2249,2250,0x12,8577,8578,8579,8580,0x15,2549,2550,0x45,8097,8098,8099,8100,0x22/1/63,0x8,3x2,0x3,2309,2310,0x12,8697,8698,8699,8700,0x15,1949,1950,0x45,8217,8218,8219,8220,0x22/1/93,0x8,33x2,0x3,2369,2370,0x12,8817,8818,8819,8820,0x15,2009,2010,0x45,8337,8338,8339,8340,0x22/1/123,0x8,63x2,0x3,2429,2430,0x12,8937,8938,8939,8940,0x15,2069,2070,0x45,8457,8458,8459,8460,0x22/1/3,0x8,93x2,0x3,2489,2490,0x12,9057,9058,9059,9060,0x15,2129,2130,0x45,8577,8578,8579,8580,0x22/1/33,0x8,123x2,0x3,2549,2550,0x12,9177,9178,9179,9180,0x15,2189,2190,0x45,8697,8698,8699,8700,0x22/1/63,0x8,3x2,0x3,1949,1950,0x12,9297,9298,9299,9300,0x15,2249,2250,0x45,8817,8818,8819,8820,0x22/1/93,0x8,33x2,0x3,2009,2010,0x12,9417,9418,9419,9420,0x15,2309,2310,0x45,8937,8938,8939,8940,0x22/1/123,0x8,63x2,0x3,2069,2070,0x12,9537,9538,9539,9540,0x15,2369,2370,0x45,9057,9058,9059,9060,0x22/1/3,0x8,93x2,0x3,2129,2130,0x12,8097,8098,8099,8100,0x15,2429,2430,0x45,9177,9178,9179,9180,0x22/1/33,0x8,123x2,0x3,2189,2190,0x12,8217,8218,8219,8220,0x15,2489,2490,0x45,9297,9298,9299,9300,0x22/1/63,0x8,3x2,0x3,2249,2250,0x12,8337,8338,8339,8340,0x15,2549,2550,0x45,9417,9418,9419,9420,0x22/1/93,0x8,33x2,0x3,2309,2310,0x12,8457,8458,8459,8460,0x15,1949,1950,0x45,9537,9538,9539,9540,0x22/1/33,0x8,63x2,0x3,2369,2370,0x12,8577,8578,8579,8580,0x15,2009,2010,0x45,8097,8098,8099,8100,0x22/1/63,0x8,93x2,0x3,2429,2430,0x12,8697,8698,8699,8700,0x15,2069,2070,0x45,8217,8218,8219,8220,0x22/1/93,0x8,123x2,0x3,2489,2490,0x12,8817,8818,8819,8820,0x15,2129,2130,0x45,8337,8338,8339,8340,0x22/1/123,0x8,3x2,0x3,2549,2550,0x12,8937,8938,8939,8940,0x15,2189,2190,0x45,8457,8458,8459,8460,0x22/1/3,0x8,33x2,0x3,1949,1950,0x12,9057,9058,9059,9060,0x15,1949,1950,0x45,8577,8578,8579,8580,0x22/1/33,0x8,63x2,0x3,2009,2010,0x12,9177,9178,9179,9180,0x15,2009,2010,0x45,8697,8698,8699,8700,0x22/1/63,0x8,93x2,0x3,2069,2070,0x12,9297,9298,9299,9300,0x15,2069,2070,0x45,8817,8818,8819,8820,0x22/1/93,0x8,123x2,0x3,2129,2130,0x12,9417,9418,9419,9420,0x15,2129,2130,0x45,8937,8938,8939,8940,0x22/1/123,0x8,3x2,0x3,2189,2190,0x12,9537,9538,9539,9540,0x15,2189,2190,0x45,9057,9058,9059,9060,0x22/1/3,0x8,33x2,0x3,2249,2250,0x12,8577,8578,8579,8580,0x15,2249,2250,0x45,9177,9178,9179,9180,0x22/1/33,0x8,63x2,0x3,2309,2310,0x12,8697,8698,8699,8700,0x15,2309,2310,0x45,9297,9298,9299,9300,0x22/1/63,0x8,93x2,0x3,2369,2370,0x12,8817,8818,8819,8820,0x15,2369,2370,0x45,9417,9418,9419,9420,0x22/1/93,0x8,123x2,0x3,2429,2430,0x12,8937,8938,8939,8940,0x15,2429,2430,0x45,9537,9538,9539,9540,0x22/1/0x14,2489,2490,0x12,9057,9058,9059,9060,0x15,2489,2490,0x45,8097,8098,8099,8100,0x22/1/0x14,2549,2550,0x12,9177,9178,9179,9180,0x15,2549,2550,0x45,8217,8218,8219,8220,0x22/1/0x28,9297,9298,9299,9300,0x62,8337,8338,8339,8340,0x22/1/0x28,9417,9418,9419,9420,0x62,8457,8458,8459,8460,0x22/1/0x28,9537,9538,9539,9540,0x62,8577,8578,8579,8580,0x22/1/0x28,9657,9658,9659,9660,0x62,8697,8698,8699,8700,0x22/1/0x28,8097,8098,8099,8100,0x62,8817,8818,8819,8820,0x22/1/0x28,8217,8218,8219,8220,0x62,8937,8938,8939,8940,0x22/1/0x28,8337,8338,8339,8340,0x62,9057,9058,9059,9060,0x22/1/0x28,8457,8458,8459,8460,0x62,9177,9178,9179,9180,0x22/1/0x28,8577,8578,8579,8580,0x62,9297,9298,9299,9300,0x22/1/0x28,8697,8698,8699,8700,0x62,9417,9418,9419,9420,0x22/1/0x28,8817,8818,8819,8820,0x62,9537,9538,9539,9540,0x22/1/0x28,8937,8938,8939,8940,0x62,8097,8098,8099,8100,0x22/1/0x28,9057,9058,9059,9060,0x62,8217,8218,8219,8220,0x22/1/0x28,9177,9178,9179,9180,0x62,8337,8338,8339,8340,0x22/1/0x28,9297,9298,9299,9300,0x62,8457,8458,8459,8460,0x22/1/0x28,9417,9418,9419,9420,0x62,8577,8578,8579,8580,0x22/1/0x28,9537,9538,9539,9540,0x62,8697,8698,8699,8700,0x22/1/0x28,9537,9538,9539,9540,0x62,8817,8818,8819,8820,0x22/1/0x28,8097,8098,8099,8100,0x62,8937,8938,8939,8940,0x22/1/0x28,8217,8218,8219,8220,0x62,9057,9058,9059,9060,0x22/1/0x28,8337,8338,8339,8340,0x62,9177,9178,9179,9180,0x22/1/0x28,8457,8458,8459,8460,0x62,9297,9298,9299,9300,0x22/1/0x28,8577,8578,8579,8580,0x62,9417,9418,9419,9420,0x22/1/0x28,8697,8698,8699,8700,0x62,9537,9538,9539,9540,0x22/1/0x28,8817,8818,8819,8820,0x62,8097,8098,8099,8100,0x22/1/0x28,8937,8938,8939,8940,0x62,8217,8218,8219,8220,0x22/1/0x28,9057,9058,9059,9060,0x62,8337,8338,8339,8340,0x22/1/0x28,9177,9178,9179,9180,0x62,8457,8458,8459,8460,0x22/1/0x28,9297,9298,9299,9300,0x62,8577,8578,8579,8580,0x22/1/0x28,9417,9418,9419,9420,0x62,8697,8698,8699,8700,0x22/1/0x28,9537,9538,9539,9540,0x62,8817,8818,8819,8820,0x22/1/0x28,8577,8578,8579,8580,0x62,8097,8098,8099,8100,0x22/1/0x28,8697,8698,8699,8700,0x62,8217,8218,8219,8220,0x22/1/0x28,8817,8818,8819,8820,0x62,8337,8338,8339,8340,0x22/1/0x28,8937,8938,8939,8940,0x62,8457,8458,8459,8460,0x22/1/0x28,9057,9058,9059,9060,0x62,8577,8578,8579,8580,0x22/1/0x28,9177,9178,9179,9180,0x62,8697,8698,8699,8700,0x22/1/0x28,9297,9298,9299,9300,0x62,8817,8818,8819,8820,0x22/1/0x28,8097,8098,8099,8100,0x62,8937,8938,8939,8940,0x22/1/0x28,8217,8218,8219,8220,0x62,9057,9058,9059,9060,0x22/1/0x28,8337,8338,8339,8340,0x62,9177,9178,9179,9180,0x22/1/0x28,8457,8458,8459,8460,0x62,9297,9298,9299,9300,0x22/1/0x28,8577,8578,8579,8580,0x62,9417,9418,9419,9420,0x22/1/0x28,8697,8698,8699,8700,0x62,9537,9538,9539,9540,0x22/1/0x28,8817,8818,8819,8820,0x62,8457,8458,8459,8460,0x22/1/0x28,8937,8938,8939,8940,0x62,8577,8578,8579,8580,0x22/1/0x28,9057,9058,9059,9060,0x62,8697,8698,8699,8700,0x22/1/0x28,9177,9178,9179,9180,0x62,8817,8818,8819,8820,0x22/1/0x28,9297,9298,9299,9300,0x62,8937,8938,8939,8940,0x22/1/0x28,9417,9418,9419,9420,0x62,9057,9058,9059,9060,0x22/1/0x28,9537,9538,9539,9540,0x62,9177,9178,9179,9180,0x22/1/0x28,9297,9298,9299,9300,0x62,9297,9298,9299,9300,0x22/1/0x28,9417,9418,9419,9420,0x62,9417,9418,9419,9420,0x22/1/0x28,9537,9538,9539,9540,0x62,9537,9538,9539,9540,0x22/1/0x28,9657,9658,9659,9660,0x62,9657,9658,9659,9660,0x22/1/0x28,9777,9778,9779,9780,0x62,9777,9778,9779,9780,0x22/1/0x28,9897,9898,9899,9900,0x62,9897,9898,9899,9900,0x22/1/0x28,10017,10018,10019,10020,0x62,10017,10018,10019,10020,0x22/1/0x28,10137,10138,10139,10140,0x62,10137,10138,10139,10140,0x22/1/0x28,10257,10258,10259,10260,0x62,10257,10258,10259,10260,0x22",
dataFormat:"RLE"
}]
};
LevelLevel2Resources=[new ig.Image("media/graphics/backgrounds/BG 1.png"),new ig.Image("media/graphics/backgrounds/tile2.png")]
});
ig.baked=!0;

ig.module("game.levels.level-3").requires("impact.image","game.entities.CPU","game.entities.goal","game.entities.yarn","game.entities.cannon","game.entities.char").defines(function(){
LevelLevel3={
entities:[{
type:"EntityCPU",x:1040,y:744
},{
type:"EntityGoal",x:464,y:656
},{
type:"EntityYarn",x:624,y:528
},{
type:"EntityYarn",x:488,y:400
},{
type:"EntityYarn",x:344,y:528
},{
type:"EntityCannon",x:488,y:527,settings:{
goround:1
}
},{
type:"EntityChar",x:487,y:528
}],layer:[{
name:"background",width:60,height:60,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/backgrounds/BG 1.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,dataCompressed:"1/1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60/1/61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120/1/121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180/1/181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240/1/241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300/1/301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360/1/361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420/1/421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480/1/481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540/1/541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600/1/601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660/1/661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720/1/721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780/1/781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840/1/841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900/1/901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960/1/961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1000,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020/1/1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080/1/1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140/1/1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200/1/1201,1202,1203,1204,1205,1206,1207,1208,1209,1210,1211,1212,1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260/1/1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320/1/1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380/1/1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440/1/1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500/1/1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560/1/1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620/1/1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680/1/1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740/1/1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800/1/1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860/1/1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920/1/1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980/1/1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040/1/2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100/1/2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160/1/2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220/1/2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280/1/2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300,2301,2302,2303,2304,2305,2306,2307,2308,2309,2310,2311,2312,2313,2314,2315,2316,2317,2318,2319,2320,2321,2322,2323,2324,2325,2326,2327,2328,2329,2330,2331,2332,2333,2334,2335,2336,2337,2338,2339,2340/1/2341,2342,2343,2344,2345,2346,2347,2348,2349,2350,2351,2352,2353,2354,2355,2356,2357,2358,2359,2360,2361,2362,2363,2364,2365,2366,2367,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383,2384,2385,2386,2387,2388,2389,2390,2391,2392,2393,2394,2395,2396,2397,2398,2399,2400/1/2401,2402,2403,2404,2405,2406,2407,2408,2409,2410,2411,2412,2413,2414,2415,2416,2417,2418,2419,2420,2421,2422,2423,2424,2425,2426,2427,2428,2429,2430,2431,2432,2433,2434,2435,2436,2437,2438,2439,2440,2441,2442,2443,2444,2445,2446,2447,2448,2449,2450,2451,2452,2453,2454,2455,2456,2457,2458,2459,2460/1/2461,2462,2463,2464,2465,2466,2467,2468,2469,2470,2471,2472,2473,2474,2475,2476,2477,2478,2479,2480,2481,2482,2483,2484,2485,2486,2487,2488,2489,2490,2491,2492,2493,2494,2495,2496,2497,2498,2499,2500,2501,2502,2503,2504,2505,2506,2507,2508,2509,2510,2511,2512,2513,2514,2515,2516,2517,2518,2519,2520/1/2521,2522,2523,2524,2525,2526,2527,2528,2529,2530,2531,2532,2533,2534,2535,2536,2537,2538,2539,2540,2541,2542,2543,2544,2545,2546,2547,2548,2549,2550,2551,2552,2553,2554,2555,2556,2557,2558,2559,2560,2561,2562,2563,2564,2565,2566,2567,2568,2569,2570,2571,2572,2573,2574,2575,2576,2577,2578,2579,2580/1/2581,2582,2583,2584,2585,2586,2587,2588,2589,2590,2591,2592,2593,2594,2595,2596,2597,2598,2599,2600,2601,2602,2603,2604,2605,2606,2607,2608,2609,2610,2611,2612,2613,2614,2615,2616,2617,2618,2619,2620,2621,2622,2623,2624,2625,2626,2627,2628,2629,2630,2631,2632,2633,2634,2635,2636,2637,2638,2639,2640/1/2641,2642,2643,2644,2645,2646,2647,2648,2649,2650,2651,2652,2653,2654,2655,2656,2657,2658,2659,2660,2661,2662,2663,2664,2665,2666,2667,2668,2669,2670,2671,2672,2673,2674,2675,2676,2677,2678,2679,2680,2681,2682,2683,2684,2685,2686,2687,2688,2689,2690,2691,2692,2693,2694,2695,2696,2697,2698,2699,2700/1/2701,2702,2703,2704,2705,2706,2707,2708,2709,2710,2711,2712,2713,2714,2715,2716,2717,2718,2719,2720,2721,2722,2723,2724,2725,2726,2727,2728,2729,2730,2731,2732,2733,2734,2735,2736,2737,2738,2739,2740,2741,2742,2743,2744,2745,2746,2747,2748,2749,2750,2751,2752,2753,2754,2755,2756,2757,2758,2759,2760/1/2761,2762,2763,2764,2765,2766,2767,2768,2769,2770,2771,2772,2773,2774,2775,2776,2777,2778,2779,2780,2781,2782,2783,2784,2785,2786,2787,2788,2789,2790,2791,2792,2793,2794,2795,2796,2797,2798,2799,2800,2801,2802,2803,2804,2805,2806,2807,2808,2809,2810,2811,2812,2813,2814,2815,2816,2817,2818,2819,2820/1/2821,2822,2823,2824,2825,2826,2827,2828,2829,2830,2831,2832,2833,2834,2835,2836,2837,2838,2839,2840,2841,2842,2843,2844,2845,2846,2847,2848,2849,2850,2851,2852,2853,2854,2855,2856,2857,2858,2859,2860,2861,2862,2863,2864,2865,2866,2867,2868,2869,2870,2871,2872,2873,2874,2875,2876,2877,2878,2879,2880/1/2881,2882,2883,2884,2885,2886,2887,2888,2889,2890,2891,2892,2893,2894,2895,2896,2897,2898,2899,2900,2901,2902,2903,2904,2905,2906,2907,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940/1/2941,2942,2943,2944,2945,2946,2947,2948,2949,2950,2951,2952,2953,2954,2955,2956,2957,2958,2959,2960,2961,2962,2963,2964,2965,2966,2967,2968,2969,2970,2971,2972,2973,2974,2975,2976,2977,2978,2979,2980,2981,2982,2983,2984,2985,2986,2987,2988,2989,2990,2991,2992,2993,2994,2995,2996,2997,2998,2999,3000/1/3001,3002,3003,3004,3005,3006,3007,3008,3009,3010,3011,3012,3013,3014,3015,3016,3017,3018,3019,3020,3021,3022,3023,3024,3025,3026,3027,3028,3029,3030,3031,3032,3033,3034,3035,3036,3037,3038,3039,3040,3041,3042,3043,3044,3045,3046,3047,3048,3049,3050,3051,3052,3053,3054,3055,3056,3057,3058,3059,3060/1/3061,3062,3063,3064,3065,3066,3067,3068,3069,3070,3071,3072,3073,3074,3075,3076,3077,3078,3079,3080,3081,3082,3083,3084,3085,3086,3087,3088,3089,3090,3091,3092,3093,3094,3095,3096,3097,3098,3099,3100,3101,3102,3103,3104,3105,3106,3107,3108,3109,3110,3111,3112,3113,3114,3115,3116,3117,3118,3119,3120/1/3121,3122,3123,3124,3125,3126,3127,3128,3129,3130,3131,3132,3133,3134,3135,3136,3137,3138,3139,3140,3141,3142,3143,3144,3145,3146,3147,3148,3149,3150,3151,3152,3153,3154,3155,3156,3157,3158,3159,3160,3161,3162,3163,3164,3165,3166,3167,3168,3169,3170,3171,3172,3173,3174,3175,3176,3177,3178,3179,3180/1/3181,3182,3183,3184,3185,3186,3187,3188,3189,3190,3191,3192,3193,3194,3195,3196,3197,3198,3199,3200,3201,3202,3203,3204,3205,3206,3207,3208,3209,3210,3211,3212,3213,3214,3215,3216,3217,3218,3219,3220,3221,3222,3223,3224,3225,3226,3227,3228,3229,3230,3231,3232,3233,3234,3235,3236,3237,3238,3239,3240/1/3241,3242,3243,3244,3245,3246,3247,3248,3249,3250,3251,3252,3253,3254,3255,3256,3257,3258,3259,3260,3261,3262,3263,3264,3265,3266,3267,3268,3269,3270,3271,3272,3273,3274,3275,3276,3277,3278,3279,3280,3281,3282,3283,3284,3285,3286,3287,3288,3289,3290,3291,3292,3293,3294,3295,3296,3297,3298,3299,3300/1/3301,3302,3303,3304,3305,3306,3307,3308,3309,3310,3311,3312,3313,3314,3315,3316,3317,3318,3319,3320,3321,3322,3323,3324,3325,3326,3327,3328,3329,3330,3331,3332,3333,3334,3335,3336,3337,3338,3339,3340,3341,3342,3343,3344,3345,3346,3347,3348,3349,3350,3351,3352,3353,3354,3355,3356,3357,3358,3359,3360/1/3361,3362,3363,3364,3365,3366,3367,3368,3369,3370,3371,3372,3373,3374,3375,3376,3377,3378,3379,3380,3381,3382,3383,3384,3385,3386,3387,3388,3389,3390,3391,3392,3393,3394,3395,3396,3397,3398,3399,3400,3401,3402,3403,3404,3405,3406,3407,3408,3409,3410,3411,3412,3413,3414,3415,3416,3417,3418,3419,3420/1/3421,3422,3423,3424,3425,3426,3427,3428,3429,3430,3431,3432,3433,3434,3435,3436,3437,3438,3439,3440,3441,3442,3443,3444,3445,3446,3447,3448,3449,3450,3451,3452,3453,3454,3455,3456,3457,3458,3459,3460,3461,3462,3463,3464,3465,3466,3467,3468,3469,3470,3471,3472,3473,3474,3475,3476,3477,3478,3479,3480/1/3481,3482,3483,3484,3485,3486,3487,3488,3489,3490,3491,3492,3493,3494,3495,3496,3497,3498,3499,3500,3501,3502,3503,3504,3505,3506,3507,3508,3509,3510,3511,3512,3513,3514,3515,3516,3517,3518,3519,3520,3521,3522,3523,3524,3525,3526,3527,3528,3529,3530,3531,3532,3533,3534,3535,3536,3537,3538,3539,3540/1/3541,3542,3543,3544,3545,3546,3547,3548,3549,3550,3551,3552,3553,3554,3555,3556,3557,3558,3559,3560,3561,3562,3563,3564,3565,3566,3567,3568,3569,3570,3571,3572,3573,3574,3575,3576,3577,3578,3579,3580,3581,3582,3583,3584,3585,3586,3587,3588,3589,3590,3591,3592,3593,3594,3595,3596,3597,3598,3599,3600",
dataFormat:"RLE"
},{
name:"collision",width:60,height:60,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,dataCompressed:"1/0x60/1/0x15,1x33,0x12/21/0x15,1,0x31,1,0x12/1/0x15,1,0x10,1x10,0x11,1,0x12/3/0x15,1,0x31,1,0x12/12/0x15,1,0x4,1,0x20,1,0x5,1,0x12/5/0x15,1,0x31,1,0x12/1/0x15,1,0x12,1x7,0x12,1,0x12/15/0x15,1,0x31,1,0x12",dataFormat:"RLE"
},{
name:"tile",width:120,height:120,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/tile2.png",
repeat:!1,preRender:!0,distance:"1",tilesize:8,foreground:!1,dataCompressed:"1/86,87,88,89,90,86,87,88,89,90,86,87,88,89,1590,1591,1592,1593,1594,1595,1596,1590,1591,1592,1593,1594,1595,1596,7019,7020,7021,7022,7023,7024,7025,7026,7027,7028,7029,7023,7024,7025,7026,7027,7028,7029,7023,7024,7025,7026,7027,7028,7029,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7032,7033,7023,7024,7025,7026,7027,7028,7029,7023,7024,7025,7026,7027,7028,7029,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7032,7033,7034,7035,7036,7037,7038,7039,7040,0x22/1/63,0x2,47,48,49,50,0x6,51,1650,1651,1652,1653,1654,1655,1656,1650,1651,1652,1653,1654,1655,1656,7139,7140,7141,7142,7143,7144,7145,7146,7147,7148,7149,7143,7144,7145,7146,7147,7148,7149,7143,7144,7145,7146,7147,7148,7149,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7152,7153,7143,7144,7145,7146,7147,7148,7149,7143,7144,7145,7146,7147,7148,7149,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7152,7153,7154,7155,7156,7157,7158,7159,7160,0x22/1/93,0x2,77,78,79,80,0x6,81,2429,2430,84,85,0,93,0x8,7259,7260,7261,7262,7263,7264,7265,7266,7267,7268,7269,7263,7264,7265,7266,7267,7268,7269,7263,7264,7265,7266,7267,7268,7269,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7272,7273,7263,7264,7265,7266,7267,7268,7269,7263,7264,7265,7266,7267,7268,7269,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7272,7273,7274,7275,7276,7277,7278,7279,7280,0x22/1/33,47,48,49,50,109,110,0x6,111,2489,2490,52,53,54,33,0x8,7379,7380,7381,7382,7383,7384,7385,7386,7387,7388,7389,7383,7384,7385,7386,7387,7388,7389,7383,7384,7385,7386,7387,7388,7389,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7392,7393,7383,7384,7385,7386,7387,7388,7389,7383,7384,7385,7386,7387,7388,7389,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7392,7393,7394,7395,7396,7397,7398,7399,7400,0x22/1/63,77,78,79,80,0x9,2549,2550,82,83,84,63,0x8,7977,7978,7979,7980,0x15,2189,2190,0x45,7977,7978,7979,7980,0x22/1/33,107,108,109,110,0x9,1949,1950,112,113,114,33,0x8,8097,8098,8099,8100,0x15,2249,2250,0x45,8097,8098,8099,8100,0x22/1/63,0x13,2009,2010,0x3,63,0x8,8217,8218,8219,8220,0x15,2309,2310,0x45,8217,8218,8219,8220,0x22/1/93,0x13,2069,2070,0x3,93,0x4,93,0x3,8337,8338,8339,8340,0x15,2369,2370,0x45,8337,8338,8339,8340,0x22/1/63,0x13,2129,2130,0x3,63,0x4,93,0x3,8457,8458,8459,8460,0x15,2429,2430,0x45,8457,8458,8459,8460,0x22/1/93,0x13,2189,2190,0x3,93,0x4,63,93,0x2,8577,8578,8579,8580,0,63,0,84x3,63,0x8,2489,2490,0x45,8577,8578,8579,8580,0x22/1/123,0x13,2249,2250,0x3,123,0x4,93x2,0x2,8697,8698,8699,8700,0,33,0,114x3,33,0x8,2549,2550,0x45,8697,8698,8699,8700,0x22/1/3,0x8,3x2,0x3,2309,2310,0x3,3,0x4,123,63,93,0,8817,8818,8819,8820,0x6,63,0x8,1949,1950,0x45,8817,8818,8819,8820,0x22/1/33,0x8,33x2,0x3,2369,2370,0x3,33,0x4,3,93x2,0,8937,8938,8939,8940,0x6,93,0x8,2009,2010,0x45,8937,8938,8939,8940,0x22/1/63,0x8,63x2,0x3,2429,2430,0x3,63,0x4,33,123,63,0,9057,9058,9059,9060,0x6,63,0x8,2069,2070,0x45,9057,9058,9059,9060,0x22/1/93,0x8,93x2,0x3,2489,2490,0x3,93,0x4,63,93,0x2,9177,9178,9179,9180,0x6,93,0x8,2129,2130,0x45,9177,9178,9179,9180,0x22/1/123,0x8,33x2,0x3,2549,2550,0x3,123,0x5,63,0x2,9297,9298,9299,9300,0x15,2189,2190,0x45,9297,9298,9299,9300,0x22/1/3,0x8,33,63,0x3,1949,1950,0x3,3,0x5,93,0x2,9417,9418,9419,9420,0x15,2249,2250,0x45,9417,9418,9419,9420,0x22/1/33,0x8,63,33,0x3,2009,2010,0x3,33,0x5,63,0x2,9537,9538,9539,9540,0x15,2309,2310,0x45,9537,9538,9539,9540,0x22/1/63,0x8,93,63,0x3,2069,2070,0x3,63,0x8,9657,9658,9659,9660,0x15,2369,2370,0x45,9657,9658,9659,9660,0x22/1/93,0x8,33,93,0x3,2129,2130,0x3,93,0x8,9777,9778,9779,9780,0x15,2429,2430,0x45,9777,9778,9779,9780,0x22/1/123,0x8,63x2,0x3,2189,2190,0x3,123,0x8,8097,8098,8099,8100,0x15,2489,2490,0x45,8097,8098,8099,8100,0x22/1/3,0x8,93x2,0x3,2249,2250,0x3,3,0x8,8217,8218,8219,8220,0x15,2549,2550,0x45,8217,8218,8219,8220,0x22/1/33,0x8,123x2,0x3,2309,2310,0x12,8337,8338,8339,8340,0x15,1949,1950,0x45,8337,8338,8339,8340,0x22/1/63,0x8,3x2,0x3,2369,2370,0x10,1812,1813,8457,8458,8459,8460,0,1452,1453,1454,1455,0x10,2009,2010,0x45,8457,8458,8459,8460,0x22/1/93,0x8,33x2,0x3,2429,2430,0x10,1872,1873,8577,8578,8579,8580,0,1512,1513,1514,1515,0x10,2069,2070,0x45,8577,8578,8579,8580,0x22/1/123,0x8,63x2,0x3,2489,2490,0x10,1932,1933,8697,8698,8699,8700,0,1572,1573,1574,1575,0x10,2129,2130,0x45,8697,8698,8699,8700,0x22/1/3,0x8,93x2,0x3,2549,2550,0x10,1992,1993,8817,8818,8819,8820,0,1632,1633,1634,1635,0x10,2189,2190,0x45,8817,8818,8819,8820,0x22/1/33,0x8,123x2,0x3,1949,1950,0x12,8097,8098,8099,8100,0x15,2249,2250,0x45,8097,8098,8099,8100,0x22/1/63,0x8,3x2,0x3,2009,2010,0x12,8217,8218,8219,8220,0x15,2309,2310,0x45,8217,8218,8219,8220,0x22/1/93,0x8,33x2,0x3,2069,2070,0x12,8337,8338,8339,8340,0x15,2369,2370,0x45,8337,8338,8339,8340,0x22/1/123,0x8,63x2,0x3,2129,2130,0x6,1812,1813,1814,1815,0x2,8457,8458,8459,8460,0x15,2429,2430,0x45,8457,8458,8459,8460,0x22/1/3,0x8,93x2,0x3,2189,2190,0x3,3,0x2,1872,1873,1874,1875,0x2,8577,8578,8579,8580,0x15,2489,2490,0x45,8577,8578,8579,8580,0x22/1/33,0x8,123x2,0x3,2249,2250,0x3,33,0x2,1932,1933,1934,1935,0x2,8697,8698,8699,8700,0x15,2549,2550,0x45,8697,8698,8699,8700,0x22/1/63,0x8,3x2,0x3,2309,2310,0x3,63,0x2,1992,1993,1994,1995,0x2,8817,8818,8819,8820,0x15,1949,1950,0x45,8817,8818,8819,8820,0x22/1/93,0x8,33x2,0x3,2369,2370,0x3,93,0x2,1824,1825,1826,1827,0x2,8937,8938,8939,8940,0x15,2009,2010,0x45,8937,8938,8939,8940,0x22/1/123,0x8,63x2,0x3,2429,2430,0x3,123,0x2,1884,1885,1886,1887,0x2,9057,9058,9059,9060,0x15,2069,2070,0x45,9057,9058,9059,9060,0x22/1/3,0x8,93x2,0x3,2489,2490,0x3,3,0x2,1944,1945,1946,1947,0x2,9177,9178,9179,9180,0x15,2129,2130,0x45,9177,9178,9179,9180,0x22/1/33,0x8,123x2,0x3,2549,2550,0x3,33,0x2,2004,2005,2006,2007,0x2,9297,9298,9299,9300,0x15,2189,2190,0x45,9297,9298,9299,9300,0x22/1/63,0x8,3x2,0x3,1949,1950,0x3,63,0x8,9417,9418,9419,9420,0x15,2249,2250,0x45,9417,9418,9419,9420,0x22/1/93,0x8,33x2,0x3,2009,2010,0x3,93,0x8,9537,9538,9539,9540,0x15,2309,2310,0x45,9537,9538,9539,9540,0x22/1/123,0x8,63x2,0x3,2069,2070,0x3,123,0x8,9657,9658,9659,9660,0x15,2369,2370,0x45,9657,9658,9659,9660,0x22/1/3,0x8,93x2,0x3,2129,2130,0x3,3,0x8,9777,9778,9779,9780,0x15,2429,2430,0x45,9777,9778,9779,9780,0x22/1/33,0x8,123x2,0x3,2189,2190,0x3,33,0x8,8097,8098,8099,8100,0x15,2489,2490,0x45,8097,8098,8099,8100,0x22/1/63,0x8,3x2,0x3,2249,2250,0x3,63,0x8,8217,8218,8219,8220,0x15,2549,2550,0x45,8217,8218,8219,8220,0x22/1/93,0x8,33x2,0x3,2309,2310,0x3,93,0x8,8337,8338,8339,8340,0x15,1949,1950,0x2,7019,7020,7021,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7032,7033,7034,7035,7036,7037,7038,7039,7040,0x21,8337,8338,8339,8340,0x22/1/33,0x8,63x2,0x3,2369,2370,0x3,33,0x8,8457,8458,8459,8460,0x15,2009,2010,0x2,7139,7140,7141,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7152,7153,7154,7155,7156,7157,7158,7159,7160,0x21,8457,8458,8459,8460,0x22/1/63,0x8,93x2,0x3,2429,2430,0x3,63,0x8,8577,8578,8579,8580,0x15,2069,2070,0x2,7259,7260,7261,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7272,7273,7274,7275,7276,7277,7278,7279,7280,0x21,8577,8578,8579,8580,0x22/1/93,0x8,123x2,0x3,2489,2490,0x3,93,0x8,8697,8698,8699,8700,0x15,2129,2130,0x2,7379,7380,7381,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7392,7393,7394,7395,7396,7397,7398,7399,7400,0x21,8697,8698,8699,8700,0x22/1/123,0x8,3x2,0x3,2549,2550,0x3,123,0x8,8817,8818,8819,8820,0x15,2189,2190,0x45,8817,8818,8819,8820,0x22/1/3,0x8,33x2,0x3,1949,1950,0x12,8097,8098,8099,8100,0x15,1949,1950,0x45,8097,8098,8099,8100,0x22/1/33,0x8,63x2,0x3,2009,2010,0x12,8217,8218,8219,8220,0x15,2009,2010,0x45,8217,8218,8219,8220,0x22/1/63,0x8,93x2,0x3,2069,2070,0x12,8337,8338,8339,8340,0x15,2069,2070,0x45,8337,8338,8339,8340,0x22/1/93,0x8,123x2,0x3,2129,2130,0x12,8457,8458,8459,8460,0x15,2129,2130,0x45,8457,8458,8459,8460,0x22/1/123,0x8,3x2,0x3,2189,2190,0x12,8577,8578,8579,8580,0x15,2189,2190,0x45,8577,8578,8579,8580,0x22/1/3,0x8,33x2,0x3,2249,2250,0x12,8697,8698,8699,8700,0x15,2249,2250,0x45,8697,8698,8699,8700,0x22/1/33,0x8,63x2,0x3,2309,2310,0x12,8817,8818,8819,8820,0x6,7737,7738,7739,7740,0x5,2309,2310,0x33,7737,7738,7739,7740,0x8,8817,8818,8819,8820,0x22/1/63,0x8,93x2,0x3,2369,2370,0x12,8937,8938,8939,8940,0x6,7857,7858,7859,7860,0x5,2369,2370,0x33,7857,7858,7859,7860,0x8,8937,8938,8939,8940,0x22/1/93,0x8,123x2,0x3,2429,2430,0x12,9057,9058,9059,9060,0x6,7977,7978,7979,7980,0x5,2429,2430,0x33,7977,7978,7979,7980,0x8,9057,9058,9059,9060,0x22/1/0x14,2489,2490,0x12,9177,9178,9179,9180,0x6,8097,8098,8099,8100,0x5,2489,2490,0x33,8097,8098,8099,8100,0x8,9177,9178,9179,9180,0x22/1/0x14,2549,2550,0x12,9297,9298,9299,9300,0x6,8217,8218,8219,8220,0x5,2549,2550,0x33,8217,8218,8219,8220,0x8,9297,9298,9299,9300,0x22/1/0x28,9417,9418,9419,9420,0x6,8337,8338,8339,8340,0x40,8337,8338,8339,8340,0x8,9417,9418,9419,9420,0x22/1/0x28,9537,9538,9539,9540,0x6,8457,8458,8459,8460,0x40,8457,8458,8459,8460,0x8,9537,9538,9539,9540,0x22/1/0x28,9657,9658,9659,9660,0x6,8577,8578,8579,8580,0x40,8577,8578,8579,8580,0x8,9657,9658,9659,9660,0x22/1/0x28,9777,9778,9779,9780,0x6,8697,8698,8699,8700,0x40,8697,8698,8699,8700,0x8,9777,9778,9779,9780,0x22/1/0x28,9897,9898,9899,9900,0x6,8817,8818,8819,8820,0x40,8817,8818,8819,8820,0x8,9897,9898,9899,9900,0x22/1/0x28,8097,8098,8099,8100,0x6,8937,8938,8939,8940,0x40,8937,8938,8939,8940,0x8,8097,8098,8099,8100,0x22/1/0x28,8217,8218,8219,8220,0x6,9057,9058,9059,9060,0x40,9057,9058,9059,9060,0x8,8217,8218,8219,8220,0x22/1/0x28,8337,8338,8339,8340,0x6,9177,9178,9179,9180,0x40,9177,9178,9179,9180,0x8,8337,8338,8339,8340,0x22/1/0x28,8457,8458,8459,8460,0x6,9297,9298,9299,9300,0x40,9297,9298,9299,9300,0x8,8457,8458,8459,8460,0x22/1/0x28,8577,8578,8579,8580,0x6,9417,9418,9419,9420,0x40,9417,9418,9419,9420,0x8,8577,8578,8579,8580,0x22/1/0x28,8697,8698,8699,8700,0x6,9537,9538,9539,9540,0x40,9537,9538,9539,9540,0x8,8697,8698,8699,8700,0x22/1/0x28,8817,8818,8819,8820,0x6,9657,9658,9659,9660,0x40,9657,9658,9659,9660,0x8,8817,8818,8819,8820,0x22/1/0x28,8217,8218,8219,8220,0x6,9777,9778,9779,9780,0x40,9777,9778,9779,9780,0x8,8217,8218,8219,8220,0x22/1/0x28,8337,8338,8339,8340,0x6,9897,9898,9899,9900,0x40,9897,9898,9899,9900,0x8,8337,8338,8339,8340,0x22/1/0x28,8457,8458,8459,8460,0x6,10017,10018,10019,10020,0x40,10017,10018,10019,10020,0x8,8457,8458,8459,8460,0x22/1/0x28,8577,8578,8579,8580,0x6,10137,10138,10139,10140,0x40,10137,10138,10139,10140,0x8,8577,8578,8579,8580,0x22/1/0x28,8697,8698,8699,8700,0x6,10257,10258,10259,10260,0x40,10257,10258,10259,10260,0x8,8697,8698,8699,8700,0x22/1/0x28,8817,8818,8819,8820,0x62,8817,8818,8819,8820,0x22/1/0x28,8937,8938,8939,8940,0x62,8937,8938,8939,8940,0x22/1/0x28,9057,9058,9059,9060,0x62,9057,9058,9059,9060,0x22/1/0x28,9177,9178,9179,9180,0x62,9177,9178,9179,9180,0x22/1/0x28,9297,9298,9299,9300,0x62,9297,9298,9299,9300,0x22/1/0x28,9417,9418,9419,9420,0x62,9417,9418,9419,9420,0x22/1/0x28,9537,9538,9539,9540,0x62,9537,9538,9539,9540,0x22/1/0x28,9657,9658,9659,9660,0x62,9657,9658,9659,9660,0x22/1/0x28,9777,9778,9779,9780,0x62,9777,9778,9779,9780,0x22/1/0x28,9897,9898,9899,9900,0x62,9897,9898,9899,9900,0x22/1/0x28,8097,8098,8099,8100,0x62,8097,8098,8099,8100,0x22/1/0x28,8217,8218,8219,8220,0x24,6299,6300,6301,6302,6303,6304,6305,6306,6307,6308,6309,6310,6311,6312,0x24,8217,8218,8219,8220,0x22/1/0x28,8337,8338,8339,8340,0x24,6419,6420,6421,6422,6423,6424,6425,6426,6427,6428,6429,6430,6431,6432,0x24,8337,8338,8339,8340,0x22/1/0x28,8457,8458,8459,8460,0x24,6539,6540,6541,6542,6543,6544,6545,6546,6547,6548,6549,6550,6551,6552,0x24,8457,8458,8459,8460,0x22/1/0x28,8577,8578,8579,8580,0x24,6659,6660,6661,6662,6663,6664,6665,6666,6667,6668,6669,6670,6671,6672,0x24,8577,8578,8579,8580,0x22/1/0x28,8697,8698,8699,8700,0x62,8697,8698,8699,8700,0x22/1/0x28,8817,8818,8819,8820,0x62,8817,8818,8819,8820,0x22/1/0x28,8097,8098,8099,8100,0x62,8097,8098,8099,8100,0x22/1/0x28,8217,8218,8219,8220,0x62,8217,8218,8219,8220,0x22/1/0x28,8337,8338,8339,8340,0x62,8337,8338,8339,8340,0x22/1/0x28,8457,8458,8459,8460,0x62,8457,8458,8459,8460,0x22/1/0x28,8577,8578,8579,8580,0x62,8577,8578,8579,8580,0x22/1/0x28,8697,8698,8699,8700,0x62,8697,8698,8699,8700,0x22/1/0x28,8817,8818,8819,8820,0x62,8817,8818,8819,8820,0x22/1/0x28,8097,8098,8099,8100,0x62,8097,8098,8099,8100,0x22/1/0x28,8217,8218,8219,8220,0x62,8217,8218,8219,8220,0x22/1/0x28,8337,8338,8339,8340,0x62,8337,8338,8339,8340,0x22/1/0x28,8457,8458,8459,8460,0x62,8457,8458,8459,8460,0x22/1/0x28,8577,8578,8579,8580,0x62,8577,8578,8579,8580,0x22/1/0x28,8697,8698,8699,8700,0x62,8697,8698,8699,8700,0x22/1/0x28,8817,8818,8819,8820,0x62,8817,8818,8819,8820,0x22/1/0x28,8937,8938,8939,8940,0x62,8937,8938,8939,8940,0x22/1/0x28,9057,9058,9059,9060,0x62,9057,9058,9059,9060,0x22/1/0x28,9177,9178,9179,9180,0x62,9177,9178,9179,9180,0x22/1/0x28,9297,9298,9299,9300,0x62,9297,9298,9299,9300,0x22/1/0x28,9417,9418,9419,9420,0x62,9417,9418,9419,9420,0x22/1/0x28,9537,9538,9539,9540,0x62,9537,9538,9539,9540,0x22/1/0x28,9657,9658,9659,9660,0x62,9657,9658,9659,9660,0x22/1/0x28,9777,9778,9779,9780,0x62,9777,9778,9779,9780,0x22/1/0x28,9897,9898,9899,9900,0x62,9897,9898,9899,9900,0x22/1/0x28,10017,10018,10019,10020,0x62,10017,10018,10019,10020,0x22/1/0x28,10137,10138,10139,10140,0x62,10137,10138,10139,10140,0x22/1/0x28,10257,10258,10259,10260,0x62,10257,10258,10259,10260,0x22",
dataFormat:"RLE"
}]
};
LevelLevel3Resources=[new ig.Image("media/graphics/backgrounds/BG 1.png"),new ig.Image("media/graphics/backgrounds/tile2.png")]
});
ig.baked=!0;

ig.module("game.levels.level-4").requires("impact.image","game.entities.CPU","game.entities.goal","game.entities.char","game.entities.cannon","game.entities.yarn").defines(function(){
LevelLevel4={
entities:[{
type:"EntityCPU",x:1040,y:744
},{
type:"EntityGoal",x:580,y:572
},{
type:"EntityChar",x:499,y:464
},{
type:"EntityCannon",x:496,y:467,settings:{
goround:1
}
},{
type:"EntityYarn",x:408,y:364
},{
type:"EntityYarn",x:596,y:376
},{
type:"EntityYarn",x:392,y:576
}],layer:[{
name:"background",width:60,height:60,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/backgrounds/BG 1.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,dataCompressed:"1/1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60/1/61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120/1/121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180/1/181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240/1/241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300/1/301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360/1/361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420/1/421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480/1/481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540/1/541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600/1/601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660/1/661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720/1/721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780/1/781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840/1/841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900/1/901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960/1/961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1000,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020/1/1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080/1/1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140/1/1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200/1/1201,1202,1203,1204,1205,1206,1207,1208,1209,1210,1211,1212,1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260/1/1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320/1/1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380/1/1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440/1/1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500/1/1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560/1/1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620/1/1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680/1/1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740/1/1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800/1/1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860/1/1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920/1/1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980/1/1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040/1/2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100/1/2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160/1/2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220/1/2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280/1/2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300,2301,2302,2303,2304,2305,2306,2307,2308,2309,2310,2311,2312,2313,2314,2315,2316,2317,2318,2319,2320,2321,2322,2323,2324,2325,2326,2327,2328,2329,2330,2331,2332,2333,2334,2335,2336,2337,2338,2339,2340/1/2341,2342,2343,2344,2345,2346,2347,2348,2349,2350,2351,2352,2353,2354,2355,2356,2357,2358,2359,2360,2361,2362,2363,2364,2365,2366,2367,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383,2384,2385,2386,2387,2388,2389,2390,2391,2392,2393,2394,2395,2396,2397,2398,2399,2400/1/2401,2402,2403,2404,2405,2406,2407,2408,2409,2410,2411,2412,2413,2414,2415,2416,2417,2418,2419,2420,2421,2422,2423,2424,2425,2426,2427,2428,2429,2430,2431,2432,2433,2434,2435,2436,2437,2438,2439,2440,2441,2442,2443,2444,2445,2446,2447,2448,2449,2450,2451,2452,2453,2454,2455,2456,2457,2458,2459,2460/1/2461,2462,2463,2464,2465,2466,2467,2468,2469,2470,2471,2472,2473,2474,2475,2476,2477,2478,2479,2480,2481,2482,2483,2484,2485,2486,2487,2488,2489,2490,2491,2492,2493,2494,2495,2496,2497,2498,2499,2500,2501,2502,2503,2504,2505,2506,2507,2508,2509,2510,2511,2512,2513,2514,2515,2516,2517,2518,2519,2520/1/2521,2522,2523,2524,2525,2526,2527,2528,2529,2530,2531,2532,2533,2534,2535,2536,2537,2538,2539,2540,2541,2542,2543,2544,2545,2546,2547,2548,2549,2550,2551,2552,2553,2554,2555,2556,2557,2558,2559,2560,2561,2562,2563,2564,2565,2566,2567,2568,2569,2570,2571,2572,2573,2574,2575,2576,2577,2578,2579,2580/1/2581,2582,2583,2584,2585,2586,2587,2588,2589,2590,2591,2592,2593,2594,2595,2596,2597,2598,2599,2600,2601,2602,2603,2604,2605,2606,2607,2608,2609,2610,2611,2612,2613,2614,2615,2616,2617,2618,2619,2620,2621,2622,2623,2624,2625,2626,2627,2628,2629,2630,2631,2632,2633,2634,2635,2636,2637,2638,2639,2640/1/2641,2642,2643,2644,2645,2646,2647,2648,2649,2650,2651,2652,2653,2654,2655,2656,2657,2658,2659,2660,2661,2662,2663,2664,2665,2666,2667,2668,2669,2670,2671,2672,2673,2674,2675,2676,2677,2678,2679,2680,2681,2682,2683,2684,2685,2686,2687,2688,2689,2690,2691,2692,2693,2694,2695,2696,2697,2698,2699,2700/1/2701,2702,2703,2704,2705,2706,2707,2708,2709,2710,2711,2712,2713,2714,2715,2716,2717,2718,2719,2720,2721,2722,2723,2724,2725,2726,2727,2728,2729,2730,2731,2732,2733,2734,2735,2736,2737,2738,2739,2740,2741,2742,2743,2744,2745,2746,2747,2748,2749,2750,2751,2752,2753,2754,2755,2756,2757,2758,2759,2760/1/2761,2762,2763,2764,2765,2766,2767,2768,2769,2770,2771,2772,2773,2774,2775,2776,2777,2778,2779,2780,2781,2782,2783,2784,2785,2786,2787,2788,2789,2790,2791,2792,2793,2794,2795,2796,2797,2798,2799,2800,2801,2802,2803,2804,2805,2806,2807,2808,2809,2810,2811,2812,2813,2814,2815,2816,2817,2818,2819,2820/1/2821,2822,2823,2824,2825,2826,2827,2828,2829,2830,2831,2832,2833,2834,2835,2836,2837,2838,2839,2840,2841,2842,2843,2844,2845,2846,2847,2848,2849,2850,2851,2852,2853,2854,2855,2856,2857,2858,2859,2860,2861,2862,2863,2864,2865,2866,2867,2868,2869,2870,2871,2872,2873,2874,2875,2876,2877,2878,2879,2880/1/2881,2882,2883,2884,2885,2886,2887,2888,2889,2890,2891,2892,2893,2894,2895,2896,2897,2898,2899,2900,2901,2902,2903,2904,2905,2906,2907,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940/1/2941,2942,2943,2944,2945,2946,2947,2948,2949,2950,2951,2952,2953,2954,2955,2956,2957,2958,2959,2960,2961,2962,2963,2964,2965,2966,2967,2968,2969,2970,2971,2972,2973,2974,2975,2976,2977,2978,2979,2980,2981,2982,2983,2984,2985,2986,2987,2988,2989,2990,2991,2992,2993,2994,2995,2996,2997,2998,2999,3000/1/3001,3002,3003,3004,3005,3006,3007,3008,3009,3010,3011,3012,3013,3014,3015,3016,3017,3018,3019,3020,3021,3022,3023,3024,3025,3026,3027,3028,3029,3030,3031,3032,3033,3034,3035,3036,3037,3038,3039,3040,3041,3042,3043,3044,3045,3046,3047,3048,3049,3050,3051,3052,3053,3054,3055,3056,3057,3058,3059,3060/1/3061,3062,3063,3064,3065,3066,3067,3068,3069,3070,3071,3072,3073,3074,3075,3076,3077,3078,3079,3080,3081,3082,3083,3084,3085,3086,3087,3088,3089,3090,3091,3092,3093,3094,3095,3096,3097,3098,3099,3100,3101,3102,3103,3104,3105,3106,3107,3108,3109,3110,3111,3112,3113,3114,3115,3116,3117,3118,3119,3120/1/3121,3122,3123,3124,3125,3126,3127,3128,3129,3130,3131,3132,3133,3134,3135,3136,3137,3138,3139,3140,3141,3142,3143,3144,3145,3146,3147,3148,3149,3150,3151,3152,3153,3154,3155,3156,3157,3158,3159,3160,3161,3162,3163,3164,3165,3166,3167,3168,3169,3170,3171,3172,3173,3174,3175,3176,3177,3178,3179,3180/1/3181,3182,3183,3184,3185,3186,3187,3188,3189,3190,3191,3192,3193,3194,3195,3196,3197,3198,3199,3200,3201,3202,3203,3204,3205,3206,3207,3208,3209,3210,3211,3212,3213,3214,3215,3216,3217,3218,3219,3220,3221,3222,3223,3224,3225,3226,3227,3228,3229,3230,3231,3232,3233,3234,3235,3236,3237,3238,3239,3240/1/3241,3242,3243,3244,3245,3246,3247,3248,3249,3250,3251,3252,3253,3254,3255,3256,3257,3258,3259,3260,3261,3262,3263,3264,3265,3266,3267,3268,3269,3270,3271,3272,3273,3274,3275,3276,3277,3278,3279,3280,3281,3282,3283,3284,3285,3286,3287,3288,3289,3290,3291,3292,3293,3294,3295,3296,3297,3298,3299,3300/1/3301,3302,3303,3304,3305,3306,3307,3308,3309,3310,3311,3312,3313,3314,3315,3316,3317,3318,3319,3320,3321,3322,3323,3324,3325,3326,3327,3328,3329,3330,3331,3332,3333,3334,3335,3336,3337,3338,3339,3340,3341,3342,3343,3344,3345,3346,3347,3348,3349,3350,3351,3352,3353,3354,3355,3356,3357,3358,3359,3360/1/3361,3362,3363,3364,3365,3366,3367,3368,3369,3370,3371,3372,3373,3374,3375,3376,3377,3378,3379,3380,3381,3382,3383,3384,3385,3386,3387,3388,3389,3390,3391,3392,3393,3394,3395,3396,3397,3398,3399,3400,3401,3402,3403,3404,3405,3406,3407,3408,3409,3410,3411,3412,3413,3414,3415,3416,3417,3418,3419,3420/1/3421,3422,3423,3424,3425,3426,3427,3428,3429,3430,3431,3432,3433,3434,3435,3436,3437,3438,3439,3440,3441,3442,3443,3444,3445,3446,3447,3448,3449,3450,3451,3452,3453,3454,3455,3456,3457,3458,3459,3460,3461,3462,3463,3464,3465,3466,3467,3468,3469,3470,3471,3472,3473,3474,3475,3476,3477,3478,3479,3480/1/3481,3482,3483,3484,3485,3486,3487,3488,3489,3490,3491,3492,3493,3494,3495,3496,3497,3498,3499,3500,3501,3502,3503,3504,3505,3506,3507,3508,3509,3510,3511,3512,3513,3514,3515,3516,3517,3518,3519,3520,3521,3522,3523,3524,3525,3526,3527,3528,3529,3530,3531,3532,3533,3534,3535,3536,3537,3538,3539,3540/1/3541,3542,3543,3544,3545,3546,3547,3548,3549,3550,3551,3552,3553,3554,3555,3556,3557,3558,3559,3560,3561,3562,3563,3564,3565,3566,3567,3568,3569,3570,3571,3572,3573,3574,3575,3576,3577,3578,3579,3580,3581,3582,3583,3584,3585,3586,3587,3588,3589,3590,3591,3592,3593,3594,3595,3596,3597,3598,3599,3600",
dataFormat:"RLE"
},{
name:"collision",width:60,height:60,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,dataCompressed:"1/0x60/18/0x15,1,0x31,1,0x12/1/0x15,1,0x6,1x4,0x21,1,0x12/1/0x15,1,0x6,1,0x2,35,13,1x4,0x16,1,0x12/1/0x15,1,0x6,1,0,35,0x2,13,0x2,1,0x6,1x4,0x6,1,0x12/1/0x15,1,0x6,1,35,0x4,13,0,1,0x9,1,0x6,1,0x12/1/0x15,1,0x6,35,0x6,13,1,0x9,1,0x6,1,0x12/1/0x15,1,0x7,24,0x6,13,0x9,1,0x6,1,0x12/1/0x15,1,0x7,1,24,0x22,1,0x12/1/0x15,1,0x7,1,0,24,0x21,1,0x12/1/0x15,1,0x7,1,0x2,24,0x20,1,0x12/1/0x15,1,0x7,1x4,24,0x19,1,0x12/3/0x15,1,0x31,1,0x12/1/0x15,1,0x6,1x4,35,0x20,1,0x12/1/0x15,1,0x6,1,0x2,35,0x21,1,0x12/1/0x15,1,0x6,1,0,35,0x22,1,0x12/1/0x15,1,0x6,1,35,0x5,2,0x17,1,0x12/1/0x15,1,0x6,35,0x5,2,1,0x12,1,0x4,1,0x12/1/0x15,1,0x5,24,0x5,2,0,1,0x12,1,0x4,1,0x12/1/0x15,1,0x5,1,24,0x3,2,0x2,1,0x12,1,0x4,1,0x12/1/0x15,1,0x5,1,0,24,0,2,1x4,0x6,1x7,0x4,1,0x12/1/0x15,1,0x5,1,0x2,24,0x22,1,0x12/1/0x15,1,0x5,1x4,0x22,1,0x12/18/0x15,1,0x31,1,0x12",
dataFormat:"RLE"
},{
name:"tile",width:120,height:120,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/tile2.png",repeat:!1,preRender:!0,distance:"1",tilesize:8,foreground:!1,dataCompressed:"1/86,87,88,89,90,86,87,88,89,90,86,87,88,89,1590,1591,1592,1593,1594,1595,1596,1590,1591,1592,1593,1594,1595,1596,1590,1591,1592,1593,1594,1595,1596,1590,1591,1592,1593,1594,1595,1596,1590,1591,1592,1593,1594,1595,1596,0x71/1/63,0x2,47,48,49,50,0x6,51,1650,1651,1652,1653,1654,1655,1656,1650,1651,1652,1653,1654,1655,1656,1650,1651,1652,1653,1654,1655,1656,1650,1651,1652,1653,1654,1655,1656,1650,1651,1652,1653,1654,1655,1656,0x71/1/93,0x2,77,78,79,80,0x6,81,2429,2430,84,85,0,93,0x8,7737,7738,7739,7740,0x15,2069,2070,0x45,7737,7738,7739,7740,0x22/1/33,47,48,49,50,109,110,0x6,111,2489,2490,52,53,54,33,0x8,7857,7858,7859,7860,0x15,2129,2130,0x45,7857,7858,7859,7860,0x22/1/63,77,78,79,80,0x9,2549,2550,82,83,84,63,0x8,7977,7978,7979,7980,0x15,2189,2190,0x45,7977,7978,7979,7980,0x22/1/33,107,108,109,110,0x9,1949,1950,112,113,114,33,0x8,8097,8098,8099,8100,0x15,2249,2250,0x45,8097,8098,8099,8100,0x22/1/63,0x13,2009,2010,0x3,63,0x8,8217,8218,8219,8220,0x15,2309,2310,0x45,8217,8218,8219,8220,0x22/1/93,0x13,2069,2070,0x3,93,0x8,8337,8338,8339,8340,0x15,2369,2370,0x45,8337,8338,8339,8340,0x22/1/63,0x13,2129,2130,0x3,63,0x8,8457,8458,8459,8460,114x5,33,0x9,2429,2430,0x45,8457,8458,8459,8460,114x2,0x20/1/93,0x13,2189,2190,0x3,93,0x8,8577,8578,8579,8580,0x3,114,33,0x10,2489,2490,0x45,8577,8578,8579,8580,0x22/1/123,0x13,2249,2250,0x3,123,0x8,8697,8698,8699,8700,0x2,114,33,0x11,2549,2550,0x45,8697,8698,8699,8700,0x22/1/3,0x8,3x2,0x3,2309,2310,0x3,3,0x8,8817,8818,8819,8820,0,114,33,0x12,1949,1950,0x45,8817,8818,8819,8820,0,114,0x20/1/33,0x8,33x2,0x3,2369,2370,0x3,33,0x8,8937,8938,8939,8940,114,33,0x13,2009,2010,0x45,8937,8938,8939,8940,114,33,0x20/1/63,0x8,63x2,0x3,2429,2430,0x3,63,0x8,9057,9058,9059,9060,33,0x14,2069,2070,0x45,9057,9058,9059,9060,33,0x21/1/93,0x8,93x2,0x3,2489,2490,0x3,93,0x8,9177,9178,9179,9180,0x15,2129,2130,0x45,9177,9178,9179,9180,0x22/1/123,0x8,33x2,0x3,2549,2550,0x3,123,0x8,8097,8098,8099,8100,0x15,2189,2190,0x45,8097,8098,8099,8100,0x22/1/3,0x8,33,63,0x3,1949,1950,0x3,3,0x8,8217,8218,8219,8220,0x15,2249,2250,0x45,8217,8218,8219,8220,0x22/1/33,0x8,63,33,0x3,2009,2010,0x3,33,0x7,114,8337,8338,8339,8340,0x15,2309,2310,0x44,114,8337,8338,8339,8340,0x22/1/63,0x8,93,63,0x3,2069,2070,0x3,63,0x6,114,33,8457,8458,8459,8460,0x15,2369,2370,0x43,114,33,8457,8458,8459,8460,0x22/1/93,0x8,33,93,0x3,2129,2130,0x3,93,0x7,63,8577,8578,8579,8580,0x15,2429,2430,0x44,63,8577,8578,8579,8580,0x22/1/123,0x8,63x2,0x3,2189,2190,0x3,123,0x6,114,33,8697,8698,8699,8700,0x15,2489,2490,0x43,114,33,8697,8698,8699,8700,0x22/1/3,0x8,93x2,0x3,2249,2250,0x3,3,0x6,114,33,8097,8098,8099,8100,0x15,2549,2550,0x43,114,33,8097,8098,8099,8100,0x22/1/33,0x8,123x2,0x3,2309,2310,0x3,33,0x6,114,33,8217,8218,8219,8220,0x15,1949,1950,0x43,114,33,8217,8218,8219,8220,0x22/1/63,0x8,3x2,0x3,2369,2370,0x3,63,0x7,63,8337,8338,8339,8340,0x15,2009,2010,0x44,63,8337,8338,8339,8340,0x22/1/93,0x8,33x2,0x3,2429,2430,0x3,93,0x7,93,8457,8458,8459,8460,0x15,2069,2070,0x44,93,8457,8458,8459,8460,0x22/1/123,0x8,63x2,0x3,2489,2490,0x3,123,0x7,63,8577,8578,8579,8580,0x15,2129,2130,0x44,63,8577,8578,8579,8580,0x22/1/3,0x8,93x2,0x3,2549,2550,0x3,3,0x7,93,8697,8698,8699,8700,0x15,2189,2190,0x44,93,8697,8698,8699,8700,0x22/1/33,0x8,123x2,0x3,1949,1950,0x3,33,0x7,123,8097,8098,8099,8100,0x15,2249,2250,0x44,123,8097,8098,8099,8100,0x22/1/63,0x8,3x2,0x3,2009,2010,0x3,63,0x7,3,8217,8218,8219,8220,0x15,2309,2310,0x44,3,8217,8218,8219,8220,0x22/1/93,0x8,33x2,0x3,2069,2070,0x3,93,0x7,33,8337,8338,8339,8340,0,1773,1774,1775,1776,1777,1778,1779,1780,0x6,2369,2370,0x44,33,8337,8338,8339,8340,0,1773,0x20/1/123,0x8,63x2,0x3,2129,2130,0x3,123,0x7,63,8457,8458,8459,8460,0,1833,1834,1835,1836,1837,1838,1839,1840,0x6,2429,2430,0x44,63,8457,8458,8459,8460,0,1833,0x20/1/3,0x8,93x2,0x3,2189,2190,0x3,3,0x7,93,8577,8578,8579,8580,0x15,2489,2490,0x44,93,8577,8578,8579,8580,0x22/1/33,0x8,123x2,0x3,2249,2250,0x3,33,0x8,8697,8698,8699,8700,0x15,2549,2550,0x45,8697,8698,8699,8700,0x22/1/63,0x8,3x2,0x3,2309,2310,0x3,63,0x8,8817,8818,8819,8820,0x15,1949,1950,0x45,8817,8818,8819,8820,0x22/1/93,0x8,33x2,0x3,2369,2370,0x3,93,0x8,8937,8938,8939,8940,0x15,2009,2010,0x45,8937,8938,8939,8940,0x22/1/123,0x8,63x2,0x3,2429,2430,0x3,123,0x8,9057,9058,9059,9060,0x15,2069,2070,0x45,9057,9058,9059,9060,0x22/1/3,0x8,93x2,0x3,2489,2490,0x3,3,0x8,9177,9178,9179,9180,0x15,2129,2130,0x45,9177,9178,9179,9180,0x22/1/33,0x8,123x2,0x3,2549,2550,0x3,33,0x8,8097,8098,8099,8100,0x15,2189,2190,0x45,8097,8098,8099,8100,0x22/1/63,0x8,3x2,0x3,1949,1950,0x3,63,0x8,8217,8218,8219,8220,0x11,4595,4596,4597,4598,4599,4600,4601,4602,4603,4604,0x41,8217,8218,8219,8220,0x22/1/93,0x8,33x2,0x3,2009,2010,0x3,93,0x8,8337,8338,8339,8340,0x11,4715,4716,4717,4718,4719,4720,4721,4722,4723,4724,0x41,8337,8338,8339,8340,0x22/1/123,0x8,63x2,0x3,2069,2070,0x3,123,0x8,8457,8458,8459,8460,0x11,4835,4836,4837,4838,4839,4840,4841,4842,4843,4844,4607,4608,4609,4610,4611,4612,4613,4614,4615,4616,0x31,8457,8458,8459,8460,0x22/1/3,0x8,93x2,0x3,2129,2130,0x3,3,0x8,8577,8578,8579,8580,0x11,4955,4956,4957,4958,4959,4960,4961,4962,4963,4964,4727,4728,4729,4730,4731,4732,4733,4734,4735,4736,0x31,8577,8578,8579,8580,0x22/1/33,0x8,123x2,0x3,2189,2190,0x3,33,0x8,8697,8698,8699,8700,0x11,5075,5076,5077,5078,5079,5080,5081,5082,5083,5084,4847,4848,4849,4850,4851,4852,4853,4854,4855,4856,0x11,5783,5784,5785,5786,5787,5788,5789,5790,0x12,8697,8698,8699,8700,0x22/1/63,0x8,3x2,0x3,2249,2250,0x3,63,0x8,8097,8098,8099,8100,0x4,1770,1771,1772,1773,1774,1775,1776,5195,5196,5197,5198,5199,5200,5201,5202,5203,5204,4967,4968,4969,4970,4971,4972,4973,4974,4975,4976,0x11,5903,5904,5905,5906,5907,5908,5909,5910,0x12,8097,8098,8099,8100,0x22/1/93,0x8,33x2,0x3,2309,2310,0x3,93,0x8,8217,8218,8219,8220,0x4,1830,1831,1832,1833,1834,1835,1836,5315,5316,5317,5318,5319,5320,5321,5322,5323,5324,5087,5088,5089,5090,5091,5092,5093,5094,5095,5096,0x11,6023,6024,6025,6026,6027,6028,6029,6030,0x12,8217,8218,8219,8220,0x22/1/33,0x8,63x2,0x3,2369,2370,0x3,33,0x8,8337,8338,8339,8340,0x11,5435,5436,5437,5438,5439,5440,5441,5442,5443,5444,5207,5208,5209,5210,5211,5212,5213,5214,5215,5216,0x11,6143,6144,6145,6146,6147,6148,6149,6150,0x12,8337,8338,8339,8340,0x22/1/63,0x8,93x2,0x3,2429,2430,0x3,63,0x8,8457,8458,8459,8460,0x11,5555,5556,5557,5558,5559,5560,5561,5562,5563,5564,5327,5328,5329,5330,5331,5332,5333,5334,5335,5336,0x11,6263,6264,6265,6266,6267,6268,6269,6270,0x12,8457,8458,8459,8460,0x22/1/93,0x8,123x2,0x3,2489,2490,0x3,93,0x8,8577,8578,8579,8580,0x11,5675,5676,5677,5678,5679,5680,5681,5682,5683,5684,5447,5448,5449,5450,5451,5452,5453,5454,5455,5456,0x11,6383,6384,6385,6386,6387,6388,6389,6390,0x12,8577,8578,8579,8580,0x22/1/123,0x8,3x2,0x3,2549,2550,0x3,123,0x8,8697,8698,8699,8700,0x13,6035,6036,6037,6038,6039,6040,6041,6042,6043,6044,5569,5570,5571,5572,5573,5574,5575,5576,0x11,6503,6504,6505,6506,6507,6508,6509,6510,0x12,8697,8698,8699,8700,0x22/1/3,0x8,33x2,0x3,1949,1950,0x3,3,0x8,8097,8098,8099,8100,0x13,6155,6156,6157,6158,6159,6160,6161,6162,6163,6164,5689,5690,5691,5692,5693,5694,5695,5696,0x11,6623,6624,6625,6626,6627,6628,6629,6630,0x12,8097,8098,8099,8100,0x22/1/33,0x8,63x2,0x3,2009,2010,0x3,33,0x8,8217,8218,8219,8220,0x13,6275,6276,6277,6278,6279,6280,6281,6282,6283,6284,0x39,8217,8218,8219,8220,0x22/1/63,0x8,93x2,0x3,2069,2070,0x3,63,0x8,8337,8338,8339,8340,0x13,6395,6396,6397,6398,6399,6400,6401,6402,6403,6404,0x39,8337,8338,8339,8340,0x22/1/93,0x8,123x2,0x3,2129,2130,0x3,93,0x8,8457,8458,8459,8460,0x13,6515,6516,6517,6518,6519,6520,6521,6522,6523,6524,0x39,8457,8458,8459,8460,0x22/1/123,0x8,3x2,0x3,2189,2190,0x3,123,0x8,8577,8578,8579,8580,0x13,6635,6636,6637,6638,6639,6640,6641,6642,6643,6644,0x39,8577,8578,8579,8580,0x22/1/3,0x8,33x2,0x3,2249,2250,0x3,3,0x8,8697,8698,8699,8700,0x13,6755,6756,6757,6758,6759,6760,6761,6762,6763,6764,0x39,8697,8698,8699,8700,0x22/1/33,0x8,63x2,0x3,2309,2310,1770,1771,1772,1773,1774,1775,1776,1777,1778x2,1779,1780,8817,8818,8819,8820,0x13,6875,6876,6877,6878,6879,6880,6881,6882,6883,6884,0x35,1778x2,1779,1780,8817,8818,8819,8820,0x22/1/63,0x8,93x2,0x3,2369,2370,1830,1831,1832,1833,1834,1835,1836,1837,1838x2,1839,1840,8937,8938,8939,8940,0x13,6995,6996,6997,6998,6999,7000,7001,7002,7003,7004,0x35,1838x2,1839,1840,8937,8938,8939,8940,0x22/1/93,0x8,123x2,0x3,2429,2430,0x3,93,0x8,9057,9058,9059,9060,0x13,7115,7116,7117,7118,7119,7120,7121,7122,7123,7124,0x39,9057,9058,9059,9060,0x22/1/0x14,2489,2490,0x12,8097,8098,8099,8100,0x15,2489,2490,0x45,8097,8098,8099,8100,0x22/1/0x14,2549,2550,0x12,8097,8098,8099,8100,0x15,2549,2550,0x45,8097,8098,8099,8100,0x22/1/0x28,8217,8218,8219,8220,0x62,8217,8218,8219,8220,0x22/1/0x28,8337,8338,8339,8340,0x62,8337,8338,8339,8340,0x22/1/0x28,8457,8458,8459,8460,0x62,8457,8458,8459,8460,0x22/1/0x28,8577,8578,8579,8580,0x12,4595,4596,4597,4598,4599,4600,4601,4602,4603,4604,0x40,8577,8578,8579,8580,0x22/1/0x28,8697,8698,8699,8700,0x12,4715,4716,4717,4718,4719,4720,4721,4722,4723,4724,0x40,8697,8698,8699,8700,0x22/1/0x28,8097,8098,8099,8100,0x12,4835,4836,4837,4838,4839,4840,4841,4842,4843,4844,0x40,8097,8098,8099,8100,0x22/1/0x28,8217,8218,8219,8220,0x12,4955,4956,4957,4958,4959,4960,4961,4962,4963,4964,0x40,8217,8218,8219,8220,0x22/1/0x28,8337,8338,8339,8340,0x12,5075,5076,5077,5078,5079,5080,5081,5082,5083,5084,0x40,8337,8338,8339,8340,0x22/1/0x28,8457,8458,8459,8460,0x12,5195,5196,5197,5198,5199,5200,5201,5202,5203,5204,0x40,8457,8458,8459,8460,0x22/1/0x28,8577,8578,8579,8580,0x12,5315,5316,5317,5318,5319,5320,5321,5322,5323,5324,0x40,8577,8578,8579,8580,0x22/1/0x28,8697,8698,8699,8700,0x12,5435,5436,5437,5438,5439,5440,5441,5442,5443,5444,6050,6051,6052,6053,6054,6055,6056,0x33,8697,8698,8699,8700,0x22/1/0x28,8097,8098,8099,8100,0x12,5555,5556,5557,5558,5559,5560,5561,5562,5563,5564,6170,6171,6172,6173,6174,6175,6176,0x33,8097,8098,8099,8100,0x22/1/0x28,8217,8218,8219,8220,0x12,5675,5676,5677,5678,5679,5680,5681,5682,5683,5684,6290,6291,6292,6293,6294,6295,6296,0x33,8217,8218,8219,8220,0x22/1/0x28,8337,8338,8339,8340,0x19,6407,6408,6409,6410,6411,6412,6413,6414,6415,6416,0x18,7213,7214,7215,7216,7217,7218,7219,7220,0x7,8337,8338,8339,8340,0x22/1/0x28,8457,8458,8459,8460,0x9,6035,6036,6037,6038,6039,6040,6041,6042,6043,6044,6527,6528,6529,6530,6531,6532,6533,6534,6535,6536,0x18,7333,7334,7335,7336,7337,7338,7339,7340,0x7,8457,8458,8459,8460,0x22/1/0x28,8577,8578,8579,8580,0x9,6155,6156,6157,6158,6159,6160,6161,6162,6163,6164,6647,6648,6649,6650,6651,6652,6653,6654,6655,6656,0x18,7453,7454,7455,7456,7457,7458,7459,7460,0x7,8577,8578,8579,8580,0x22/1/0x28,8697,8698,8699,8700,0x9,6275,6276,6277,6278,6279,6280,6281,6282,6283,6284,6767,6768,6769,6770,6771,6772,6773,6774,6775,6776,0x16,7576x6,7577,7578,7579,7580,0x7,8697,8698,8699,8700,0x22/1/0x28,8817,8818,8819,8820,0x9,6395,6396,6397,6398,6399,6400,6401,6402,6403,6404,6887,6888,6889,6890,6891,6892,6893,6894,6895,6896,0x11,7692,7693,7694,7695,7696x7,7697,7698,7699,7700,0x7,8817,8818,8819,8820,0x22/1/0x28,8937,8938,8939,8940,0x9,6515,6516,6517,6518,6519,6520,6521,6522,6523,6524,7007,7008,7009,7010,7011,7012,7013,7014,7015,7016,0x11,7812,7813,7814,7815,7816x7,7817,7818,7819,7820,0x7,8937,8938,8939,8940,0x22/1/0x28,9057,9058,9059,9060,0x9,6635,6636,6637,6638,6639,6640,6641,6642,6643,6644,7127,7128,7129,7130,7131,7132,7133,7134,7135,7136,0x11,7932,7933,7934,7935,7936x7,7937,7938,7939,7940,0x7,9057,9058,9059,9060,0x22/1/0x28,8097,8098,8099,8100,0x9,6755,6756,6757,6758,6759,6760,6761,6762,6763,6764,0x21,8052,8053,8054,8055,8056x7,8057,8058,8059,8060,0x7,8097,8098,8099,8100,0x22/1/0x28,8217,8218,8219,8220,0x9,6875,6876,6877,6878,6879,6880,6881,6882,6883,6884,0x21,8172,8173,8174,8175,8176,8177,0x16,8217,8218,8219,8220,0x22/1/0x28,8337,8338,8339,8340,0x9,6995,6996,6997,6998,6999,7000,7001,7002,7003,7004,0x43,8337,8338,8339,8340,0x22/1/0x28,8457,8458,8459,8460,0x9,7115,7116,7117,7118,7119,7120,7121,7122,7123,7124,0x43,8457,8458,8459,8460,0x22/1/0x28,8577,8578,8579,8580,0x62,8577,8578,8579,8580,0x22/1/0x28,8697,8698,8699,8700,0x62,8697,8698,8699,8700,0x22/1/0x28,8217,8218,8219,8220,0x62,8217,8218,8219,8220,0x22/1/0x28,8337,8338,8339,8340,0x62,8337,8338,8339,8340,0x22/1/0x28,8457,8458,8459,8460,0x62,8457,8458,8459,8460,0x22/1/0x28,8577,8578,8579,8580,0x62,8577,8578,8579,8580,0x22/1/0x28,8697,8698,8699,8700,0x62,8697,8698,8699,8700,0x22/1/0x28,8817,8818,8819,8820,0x62,8817,8818,8819,8820,0x22/1/0x28,8937,8938,8939,8940,0x62,8937,8938,8939,8940,0x22/1/0x28,9057,9058,9059,9060,0x62,9057,9058,9059,9060,0x22/1/0x28,9177,9178,9179,9180,0x62,9177,9178,9179,9180,0x22/1/0x28,9297,9298,9299,9300,0x62,9297,9298,9299,9300,0x22/1/0x28,8097,8098,8099,8100,0x62,8097,8098,8099,8100,0x22/1/0x28,8217,8218,8219,8220,0x62,8217,8218,8219,8220,0x22/1/0x28,8337,8338,8339,8340,0x62,8337,8338,8339,8340,0x22/1/0x28,8457,8458,8459,8460,0x62,8457,8458,8459,8460,0x22/1/0x28,8577,8578,8579,8580,0x62,8577,8578,8579,8580,0x22/1/0x28,8697,8698,8699,8700,0x62,8697,8698,8699,8700,0x22/1/0x28,8337,8338,8339,8340,0x62,8337,8338,8339,8340,0x22/1/0x28,8457,8458,8459,8460,0x62,8457,8458,8459,8460,0x22/1/0x28,8577,8578,8579,8580,0x62,8577,8578,8579,8580,0x22/2/0x28,8697,8698,8699,8700,0x62,8697,8698,8699,8700,0x22/1/0x28,8817,8818,8819,8820,0x62,8817,8818,8819,8820,0x22/1/0x28,8937,8938,8939,8940,0x62,8937,8938,8939,8940,0x22/1/0x28,9057,9058,9059,9060,0x62,9057,9058,9059,9060,0x22/1/0x28,9177,9178,9179,9180,0x62,9177,9178,9179,9180,0x22/1/0x28,9297,9298,9299,9300,0x62,9297,9298,9299,9300,0x22/1/0x28,9417,9418,9419,9420,0x62,9417,9418,9419,9420,0x22/1/0x28,9537,9538,9539,9540,0x62,9537,9538,9539,9540,0x22/1/0x28,9657,9658,9659,9660,0x62,9657,9658,9659,9660,0x22/1/0x28,9777,9778,9779,9780,0x62,9777,9778,9779,9780,0x22/1/0x28,9897,9898,9899,9900,0x62,9897,9898,9899,9900,0x22/1/0x28,10017,10018,10019,10020,0x62,10017,10018,10019,10020,0x22/1/0x28,10137,10138,10139,10140,0x62,10137,10138,10139,10140,0x22/1/0x28,10257,10258,10259,10260,0x62,10257,10258,10259,10260,0x22",
dataFormat:"RLE"
}]
};
LevelLevel4Resources=[new ig.Image("media/graphics/backgrounds/BG 1.png"),new ig.Image("media/graphics/backgrounds/tile2.png")]
});
ig.baked=!0;

ig.module("game.levels.level-5").requires("impact.image","game.entities.CPU","game.entities.goal","game.entities.char","game.entities.yarn","game.entities.cannon").defines(function(){
LevelLevel5={
entities:[{
type:"EntityCPU",x:-188,y:92
},{
type:"EntityGoal",x:344,y:496
},{
type:"EntityChar",x:515,y:516
},{
type:"EntityYarn",x:240,y:496
},{
type:"EntityCannon",x:516,y:519
},{
type:"EntityYarn",x:232,y:324
},{
type:"EntityYarn",x:500,y:308
}],layer:[{
name:"background",width:60,height:60,linkWithCollision:!1,visible:1,
tilesetName:"media/graphics/backgrounds/BG 1.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,dataCompressed:"1/1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60/1/61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120/1/121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180/1/181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240/1/241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300/1/301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360/1/361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420/1/421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480/1/481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540/1/541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600/1/601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660/1/661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720/1/721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780/1/781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840/1/841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900/1/901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960/1/961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1000,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020/1/1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080/1/1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140/1/1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200/1/1201,1202,1203,1204,1205,1206,1207,1208,1209,1210,1211,1212,1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260/1/1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320/1/1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380/1/1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440/1/1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500/1/1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560/1/1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620/1/1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680/1/1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740/1/1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800/1/1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860/1/1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920/1/1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980/1/1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040/1/2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100/1/2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160/1/2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220/1/2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280/1/2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300,2301,2302,2303,2304,2305,2306,2307,2308,2309,2310,2311,2312,2313,2314,2315,2316,2317,2318,2319,2320,2321,2322,2323,2324,2325,2326,2327,2328,2329,2330,2331,2332,2333,2334,2335,2336,2337,2338,2339,2340/1/2341,2342,2343,2344,2345,2346,2347,2348,2349,2350,2351,2352,2353,2354,2355,2356,2357,2358,2359,2360,2361,2362,2363,2364,2365,2366,2367,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383,2384,2385,2386,2387,2388,2389,2390,2391,2392,2393,2394,2395,2396,2397,2398,2399,2400/1/2401,2402,2403,2404,2405,2406,2407,2408,2409,2410,2411,2412,2413,2414,2415,2416,2417,2418,2419,2420,2421,2422,2423,2424,2425,2426,2427,2428,2429,2430,2431,2432,2433,2434,2435,2436,2437,2438,2439,2440,2441,2442,2443,2444,2445,2446,2447,2448,2449,2450,2451,2452,2453,2454,2455,2456,2457,2458,2459,2460/1/2461,2462,2463,2464,2465,2466,2467,2468,2469,2470,2471,2472,2473,2474,2475,2476,2477,2478,2479,2480,2481,2482,2483,2484,2485,2486,2487,2488,2489,2490,2491,2492,2493,2494,2495,2496,2497,2498,2499,2500,2501,2502,2503,2504,2505,2506,2507,2508,2509,2510,2511,2512,2513,2514,2515,2516,2517,2518,2519,2520/1/2521,2522,2523,2524,2525,2526,2527,2528,2529,2530,2531,2532,2533,2534,2535,2536,2537,2538,2539,2540,2541,2542,2543,2544,2545,2546,2547,2548,2549,2550,2551,2552,2553,2554,2555,2556,2557,2558,2559,2560,2561,2562,2563,2564,2565,2566,2567,2568,2569,2570,2571,2572,2573,2574,2575,2576,2577,2578,2579,2580/1/2581,2582,2583,2584,2585,2586,2587,2588,2589,2590,2591,2592,2593,2594,2595,2596,2597,2598,2599,2600,2601,2602,2603,2604,2605,2606,2607,2608,2609,2610,2611,2612,2613,2614,2615,2616,2617,2618,2619,2620,2621,2622,2623,2624,2625,2626,2627,2628,2629,2630,2631,2632,2633,2634,2635,2636,2637,2638,2639,2640/1/2641,2642,2643,2644,2645,2646,2647,2648,2649,2650,2651,2652,2653,2654,2655,2656,2657,2658,2659,2660,2661,2662,2663,2664,2665,2666,2667,2668,2669,2670,2671,2672,2673,2674,2675,2676,2677,2678,2679,2680,2681,2682,2683,2684,2685,2686,2687,2688,2689,2690,2691,2692,2693,2694,2695,2696,2697,2698,2699,2700/1/2701,2702,2703,2704,2705,2706,2707,2708,2709,2710,2711,2712,2713,2714,2715,2716,2717,2718,2719,2720,2721,2722,2723,2724,2725,2726,2727,2728,2729,2730,2731,2732,2733,2734,2735,2736,2737,2738,2739,2740,2741,2742,2743,2744,2745,2746,2747,2748,2749,2750,2751,2752,2753,2754,2755,2756,2757,2758,2759,2760/1/2761,2762,2763,2764,2765,2766,2767,2768,2769,2770,2771,2772,2773,2774,2775,2776,2777,2778,2779,2780,2781,2782,2783,2784,2785,2786,2787,2788,2789,2790,2791,2792,2793,2794,2795,2796,2797,2798,2799,2800,2801,2802,2803,2804,2805,2806,2807,2808,2809,2810,2811,2812,2813,2814,2815,2816,2817,2818,2819,2820/1/2821,2822,2823,2824,2825,2826,2827,2828,2829,2830,2831,2832,2833,2834,2835,2836,2837,2838,2839,2840,2841,2842,2843,2844,2845,2846,2847,2848,2849,2850,2851,2852,2853,2854,2855,2856,2857,2858,2859,2860,2861,2862,2863,2864,2865,2866,2867,2868,2869,2870,2871,2872,2873,2874,2875,2876,2877,2878,2879,2880/1/2881,2882,2883,2884,2885,2886,2887,2888,2889,2890,2891,2892,2893,2894,2895,2896,2897,2898,2899,2900,2901,2902,2903,2904,2905,2906,2907,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940/1/2941,2942,2943,2944,2945,2946,2947,2948,2949,2950,2951,2952,2953,2954,2955,2956,2957,2958,2959,2960,2961,2962,2963,2964,2965,2966,2967,2968,2969,2970,2971,2972,2973,2974,2975,2976,2977,2978,2979,2980,2981,2982,2983,2984,2985,2986,2987,2988,2989,2990,2991,2992,2993,2994,2995,2996,2997,2998,2999,3000/1/3001,3002,3003,3004,3005,3006,3007,3008,3009,3010,3011,3012,3013,3014,3015,3016,3017,3018,3019,3020,3021,3022,3023,3024,3025,3026,3027,3028,3029,3030,3031,3032,3033,3034,3035,3036,3037,3038,3039,3040,3041,3042,3043,3044,3045,3046,3047,3048,3049,3050,3051,3052,3053,3054,3055,3056,3057,3058,3059,3060/1/3061,3062,3063,3064,3065,3066,3067,3068,3069,3070,3071,3072,3073,3074,3075,3076,3077,3078,3079,3080,3081,3082,3083,3084,3085,3086,3087,3088,3089,3090,3091,3092,3093,3094,3095,3096,3097,3098,3099,3100,3101,3102,3103,3104,3105,3106,3107,3108,3109,3110,3111,3112,3113,3114,3115,3116,3117,3118,3119,3120/1/3121,3122,3123,3124,3125,3126,3127,3128,3129,3130,3131,3132,3133,3134,3135,3136,3137,3138,3139,3140,3141,3142,3143,3144,3145,3146,3147,3148,3149,3150,3151,3152,3153,3154,3155,3156,3157,3158,3159,3160,3161,3162,3163,3164,3165,3166,3167,3168,3169,3170,3171,3172,3173,3174,3175,3176,3177,3178,3179,3180/1/3181,3182,3183,3184,3185,3186,3187,3188,3189,3190,3191,3192,3193,3194,3195,3196,3197,3198,3199,3200,3201,3202,3203,3204,3205,3206,3207,3208,3209,3210,3211,3212,3213,3214,3215,3216,3217,3218,3219,3220,3221,3222,3223,3224,3225,3226,3227,3228,3229,3230,3231,3232,3233,3234,3235,3236,3237,3238,3239,3240/1/3241,3242,3243,3244,3245,3246,3247,3248,3249,3250,3251,3252,3253,3254,3255,3256,3257,3258,3259,3260,3261,3262,3263,3264,3265,3266,3267,3268,3269,3270,3271,3272,3273,3274,3275,3276,3277,3278,3279,3280,3281,3282,3283,3284,3285,3286,3287,3288,3289,3290,3291,3292,3293,3294,3295,3296,3297,3298,3299,3300/1/3301,3302,3303,3304,3305,3306,3307,3308,3309,3310,3311,3312,3313,3314,3315,3316,3317,3318,3319,3320,3321,3322,3323,3324,3325,3326,3327,3328,3329,3330,3331,3332,3333,3334,3335,3336,3337,3338,3339,3340,3341,3342,3343,3344,3345,3346,3347,3348,3349,3350,3351,3352,3353,3354,3355,3356,3357,3358,3359,3360/1/3361,3362,3363,3364,3365,3366,3367,3368,3369,3370,3371,3372,3373,3374,3375,3376,3377,3378,3379,3380,3381,3382,3383,3384,3385,3386,3387,3388,3389,3390,3391,3392,3393,3394,3395,3396,3397,3398,3399,3400,3401,3402,3403,3404,3405,3406,3407,3408,3409,3410,3411,3412,3413,3414,3415,3416,3417,3418,3419,3420/1/3421,3422,3423,3424,3425,3426,3427,3428,3429,3430,3431,3432,3433,3434,3435,3436,3437,3438,3439,3440,3441,3442,3443,3444,3445,3446,3447,3448,3449,3450,3451,3452,3453,3454,3455,3456,3457,3458,3459,3460,3461,3462,3463,3464,3465,3466,3467,3468,3469,3470,3471,3472,3473,3474,3475,3476,3477,3478,3479,3480/1/3481,3482,3483,3484,3485,3486,3487,3488,3489,3490,3491,3492,3493,3494,3495,3496,3497,3498,3499,3500,3501,3502,3503,3504,3505,3506,3507,3508,3509,3510,3511,3512,3513,3514,3515,3516,3517,3518,3519,3520,3521,3522,3523,3524,3525,3526,3527,3528,3529,3530,3531,3532,3533,3534,3535,3536,3537,3538,3539,3540/1/3541,3542,3543,3544,3545,3546,3547,3548,3549,3550,3551,3552,3553,3554,3555,3556,3557,3558,3559,3560,3561,3562,3563,3564,3565,3566,3567,3568,3569,3570,3571,3572,3573,3574,3575,3576,3577,3578,3579,3580,3581,3582,3583,3584,3585,3586,3587,3588,3589,3590,3591,3592,3593,3594,3595,3596,3597,3598,3599,3600",
dataFormat:"RLE"
},{
name:"collision",width:120,height:120,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:8,foreground:!1,dataCompressed:"36/0x120/1/0x32,1x40,0x48/1/0x25,1x7,35,0x31,13,1,0x5,1,0x48/1/0x25,1,0x5,35,0x33,13,0x5,1,0x48/1/0x25,1,0x4,35,0x35,13,0x4,1,0x48/1/0x25,1,0x3,35,0x37,13,0x3,1,0x48/1/0x25,1,0x2,35,0x39,13,0x2,1,0x48/1/0x25,1,0,35,0x41,13,1x2,0x48/1/0x25,1,35,0x43,13,0x49/1/0x25,1,0x94/3/0x24,1x2,0x94/7/0x25,1,0x94/1/0x25,1,0x17,1x14,0x63/2/0x25,1,0x17,1,0x12,1,0x63/1/0x25,1,0x17,1x11,0x2,1,0x63/2/0x25,1,0x27,1,0x2,1,0x63/1/0x25,1,24,0x26,1,0x2,1,0x63/1/0x25,1x2,24,0x25,1,0x2,1,0x63/1/0x25,1x2,0,24,0x24,1,0x2,1,0x63/1/0x25,1x2,0x2,24,0x23,1,0x2,1,0x63/1/0x25,1x2,0x3,24,0x22,1,0x2,1,0x63/1/0x25,1x2,0x4,24,0x21,1,0x2,1,0x63/1/0x25,1x2,0x5,24,0x20,1,0x2,1,0x63/1/0x25,1x29,0x2,1,0x63/2/0x33,1,0x22,1,0x63/1/0x33,1x24,0x63/48/0x120",
dataFormat:"RLE"
},{
name:"tile",width:120,height:120,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/tile2.png",repeat:!1,preRender:!0,distance:"1",tilesize:8,foreground:!1,dataCompressed:"33/0x120/1/0x30,7019,7020,7021,7022,7023,7024,7025,7026,7027,7028,7029,7022,7023,7024,7025,7026,7027,7028,7029,7030,7025,7026,7027,7028,7029,7030,7031,7032,7033,7034,7035,7036,7037,7038,7039,7040,0x54/1/0x30,7139,7140,7141,7142,7143,7144,7145,7146,7147,7148,7149,7142,7143,7144,7145,7146,7147,7148,7149,7150,7145,7146,7147,7148,7149,7150,7151,7152,7153,7154,7155,7156,7157,7158,7159,7160,0x54/1/0x30,7259,7260,7261,7262,7263,7264,7265,7266,7267,7268,7269,7262,7263,7264,7265,7266,7267,7268,7269,7270,7265,7266,7267,7268,7269,7270,7271,7272,7273,7274,7275,7276,7277,7278,7279,7280,4610,4611,4612,4613,4614,4615,4616,0x47/1/0x23,4595,4596,4597,4598,4599,4600,4601,7379,7380,7381,7382,7383,7384,7385,7386,7387,7388,7389,7382,7383,7384,7385,7386,7387,7388,7389,7390,7385,7386,7387,7388,7389,7390,7391,7392,7393,7394,7395,7396,7397,7398,7399,7400,4730,4731,4732,4733,4734,4735,4736,0x47/1/0x23,4715,4716,4717,4718,4719,4720,4721,4722,4723,4724,0x30,4847,4848,4849,4850,4851,4852,4853,4854,4855,4856,0x47/1/0x23,4835,4836,4837,4838,4839,4840,4841,4842,4843,4844,0x30,4967,4968,4969,4970,4971,4972,4973,4974,4975,4976,0x47/1/0x23,4955,4956,4957,4958,4959,4960,4961,4962,4963,4964,0x30,5087,5088,5089,5090,5091,5092,5093,5094,5095,5096,0x47/1/0x23,5075,5076,5077,5078,5079,5080,5081,5082,5083,5084,0x30,5207,5208,5209,5210,5211,5212,5213,5214,5215,5216,0x47/1/0x23,5195,5196,5197,5198,5199,5200,5201,5202,5203,5204,0x30,5327,5328,5329,5330,5331,5332,5333,5334,5335,5336,0x47/1/0x23,5315,5316,5317,5318,5319,5320,5321,5322,5323,5324,0x30,5447,5448,5449,5450,5451,5452,5453,5454,5455,5456,0x47/1/0x22,7737,7738,7739,7740,5438,5439,5440,5441,5442,5443,5444,0x30,5567,5568,5569,5570,5571,5572,5573,5574,5575,5576,0x47/1/0x22,7857,7858,7859,7860,5558,5559,5560,5561,5562,5563,5564,0x30,5687,5688,5689,5690,5691,5692,5693,5694,5695,5696,0x47/1/0x22,7977,7978,7979,7980,5678,5679,5680,5681,5682,5683,5684,0x87/1/0x22,8097,8098,8099,8100,5798,5799,5800,5801,5802,5803,5804,0x87/1/0x22,8217,8218,8219,8220,0x94/1/0x22,8337,8338,8339,8340,0x94/1/0x22,8457,8458,8459,8460,0x94/1/0x22,8577,8578,8579,8580,0x94/1/0x22,8697,8698,8699,8700,0x94/1/0x22,8817,8818,8819,8820,0x94/1/0x22,8937,8938,8939,8940,0x94/1/0x22,9057,9058,9059,9060,0x94/1/0x22,9177,9178,9179,9180,0x17,6299,6300,6301,6302,6303,6304,6305,6306,6307,6308,6309,6310,6311,6312,0x63/1/0x22,9297,9298,9299,9300,0x17,6419,6420,6421,6422,6423,6424,6425,6426,6427,6428,6429,6430,6431,6432,0x63/1/0x22,9417,9418,9419,9420,0x17,6539,6540,6541,6542,6543,6544,6545,6546,6547,6548,6549,6550,6551,6552,0x63/1/0x22,9537,9538,9539,9540,0x17,6659,6660,6661,6662,6663,6664,6665,6666,6667,6668,6669,6670,6671,6672,0x63/1/0x22,9657,9658,9659,9660,0x27,8103,8104,8105,8106,0x63/1/0x22,9777,9778,9779,9780,0x27,8223,8224,8225,8226,0x63/1/0x22,9897,9898,9899,9900,6036,6037,6038,6039,6040,6041,6042,6043,6044,0x18,8343,8344,8345,8346,0x63/1/0x22,10017,10018,10019,10020,6156,6157,6158,6159,6160,6161,6162,6163,6164,0x18,8463,8464,8465,8466,0x63/1/0x22,10137,10138,10139,10140,6276,6277,6278,6279,6280,6281,6282,6283,6284,0x18,8583,8584,8585,8586,0x63/1/0x22,10257,10258,10259,10260,6396,6397,6398,6399,6400,6401,6402,6403,6404,0x18,8703,8704,8705,8706,0x63/1/0x25,6515,6516,6517,6518,6519,6520,6521,6522,6523,6524,0x18,8823,8824,8825,8826,0x63/1/0x25,6635,6636,6637,6638,6639,6640,6641,6642,6643,6644,0x18,8943,8944,8945,8946,0x63/1/0x25,6755,6756,6757,6758,6759,6760,6761,6762,6763,6764,0x18,9063,9064,9065,9066,0x63/1/0x25,6875,6876,6877,6878,6879,6880,6881,6882,6299,6300,6301,6302,6303,6304,6302,6303,6304,6305,6306,6302,6303,6304,6305,6306,6307,6308,6309,6310,9183,9184,9185,9186,0x63/1/0x25,6995,6996,6997,6998,6999,7000,7001,7002,6419,6420,6421,6422,6423,6424,6422,6423,6424,6425,6426,6422,6423,6424,6425,6426,6427,6428,6429,6430,9303,9304,9305,9306,0x63/1/0x25,7115,7116,7117,7118,7119,7120,7121,7122,6539,6540,6541,6542,6543,6544,6542,6543,6544,6545,6546,6542,6543,6544,6545,6546,6547,6548,6549,6550,9423,9424,9425,9426,0x63/1/0x33,6659,6660,6661,6662,6663,6664,6662,6663,6664,6665,6666,6662,6663,6664,6665,6666,6667,6668,6669,6670,9543,9544,9545,9546,0x63/48/0x120",
dataFormat:"RLE"
}]
};
LevelLevel5Resources=[new ig.Image("media/graphics/backgrounds/BG 1.png"),new ig.Image("media/graphics/backgrounds/tile2.png")]
});
ig.baked=!0;

ig.module("game.levels.level-6").requires("impact.image","game.entities.CPU","game.entities.goal","game.entities.char","game.entities.cannon","game.entities.yarn").defines(function(){
LevelLevel6={
entities:[{
type:"EntityCPU",x:1040,y:744
},{
type:"EntityGoal",x:304,y:836
},{
type:"EntityChar",x:599,y:836
},{
type:"EntityCannon",x:600,y:839
},{
type:"EntityCannon",x:596,y:283
},{
type:"EntityYarn",x:600,y:676
},{
type:"EntityYarn",x:600,y:420
},{
type:"EntityYarn",x:340,y:420
},{
type:"EntityCannon",x:596,y:543
},{
type:"EntityCannon",
x:336,y:279,settings:{
startingAngle:"Math.PI"
}
}],layer:[{
name:"background",width:60,height:60,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/BG 1.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,dataCompressed:"1/1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60/1/61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120/1/121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180/1/181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240/1/241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300/1/301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360/1/361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420/1/421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480/1/481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540/1/541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600/1/601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660/1/661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720/1/721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780/1/781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840/1/841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900/1/901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960/1/961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1000,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020/1/1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080/1/1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140/1/1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200/1/1201,1202,1203,1204,1205,1206,1207,1208,1209,1210,1211,1212,1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260/1/1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320/1/1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380/1/1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440/1/1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500/1/1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560/1/1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620/1/1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680/1/1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740/1/1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800/1/1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860/1/1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920/1/1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980/1/1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040/1/2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100/1/2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160/1/2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220/1/2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280/1/2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300,2301,2302,2303,2304,2305,2306,2307,2308,2309,2310,2311,2312,2313,2314,2315,2316,2317,2318,2319,2320,2321,2322,2323,2324,2325,2326,2327,2328,2329,2330,2331,2332,2333,2334,2335,2336,2337,2338,2339,2340/1/2341,2342,2343,2344,2345,2346,2347,2348,2349,2350,2351,2352,2353,2354,2355,2356,2357,2358,2359,2360,2361,2362,2363,2364,2365,2366,2367,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383,2384,2385,2386,2387,2388,2389,2390,2391,2392,2393,2394,2395,2396,2397,2398,2399,2400/1/2401,2402,2403,2404,2405,2406,2407,2408,2409,2410,2411,2412,2413,2414,2415,2416,2417,2418,2419,2420,2421,2422,2423,2424,2425,2426,2427,2428,2429,2430,2431,2432,2433,2434,2435,2436,2437,2438,2439,2440,2441,2442,2443,2444,2445,2446,2447,2448,2449,2450,2451,2452,2453,2454,2455,2456,2457,2458,2459,2460/1/2461,2462,2463,2464,2465,2466,2467,2468,2469,2470,2471,2472,2473,2474,2475,2476,2477,2478,2479,2480,2481,2482,2483,2484,2485,2486,2487,2488,2489,2490,2491,2492,2493,2494,2495,2496,2497,2498,2499,2500,2501,2502,2503,2504,2505,2506,2507,2508,2509,2510,2511,2512,2513,2514,2515,2516,2517,2518,2519,2520/1/2521,2522,2523,2524,2525,2526,2527,2528,2529,2530,2531,2532,2533,2534,2535,2536,2537,2538,2539,2540,2541,2542,2543,2544,2545,2546,2547,2548,2549,2550,2551,2552,2553,2554,2555,2556,2557,2558,2559,2560,2561,2562,2563,2564,2565,2566,2567,2568,2569,2570,2571,2572,2573,2574,2575,2576,2577,2578,2579,2580/1/2581,2582,2583,2584,2585,2586,2587,2588,2589,2590,2591,2592,2593,2594,2595,2596,2597,2598,2599,2600,2601,2602,2603,2604,2605,2606,2607,2608,2609,2610,2611,2612,2613,2614,2615,2616,2617,2618,2619,2620,2621,2622,2623,2624,2625,2626,2627,2628,2629,2630,2631,2632,2633,2634,2635,2636,2637,2638,2639,2640/1/2641,2642,2643,2644,2645,2646,2647,2648,2649,2650,2651,2652,2653,2654,2655,2656,2657,2658,2659,2660,2661,2662,2663,2664,2665,2666,2667,2668,2669,2670,2671,2672,2673,2674,2675,2676,2677,2678,2679,2680,2681,2682,2683,2684,2685,2686,2687,2688,2689,2690,2691,2692,2693,2694,2695,2696,2697,2698,2699,2700/1/2701,2702,2703,2704,2705,2706,2707,2708,2709,2710,2711,2712,2713,2714,2715,2716,2717,2718,2719,2720,2721,2722,2723,2724,2725,2726,2727,2728,2729,2730,2731,2732,2733,2734,2735,2736,2737,2738,2739,2740,2741,2742,2743,2744,2745,2746,2747,2748,2749,2750,2751,2752,2753,2754,2755,2756,2757,2758,2759,2760/1/2761,2762,2763,2764,2765,2766,2767,2768,2769,2770,2771,2772,2773,2774,2775,2776,2777,2778,2779,2780,2781,2782,2783,2784,2785,2786,2787,2788,2789,2790,2791,2792,2793,2794,2795,2796,2797,2798,2799,2800,2801,2802,2803,2804,2805,2806,2807,2808,2809,2810,2811,2812,2813,2814,2815,2816,2817,2818,2819,2820/1/2821,2822,2823,2824,2825,2826,2827,2828,2829,2830,2831,2832,2833,2834,2835,2836,2837,2838,2839,2840,2841,2842,2843,2844,2845,2846,2847,2848,2849,2850,2851,2852,2853,2854,2855,2856,2857,2858,2859,2860,2861,2862,2863,2864,2865,2866,2867,2868,2869,2870,2871,2872,2873,2874,2875,2876,2877,2878,2879,2880/1/2881,2882,2883,2884,2885,2886,2887,2888,2889,2890,2891,2892,2893,2894,2895,2896,2897,2898,2899,2900,2901,2902,2903,2904,2905,2906,2907,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940/1/2941,2942,2943,2944,2945,2946,2947,2948,2949,2950,2951,2952,2953,2954,2955,2956,2957,2958,2959,2960,2961,2962,2963,2964,2965,2966,2967,2968,2969,2970,2971,2972,2973,2974,2975,2976,2977,2978,2979,2980,2981,2982,2983,2984,2985,2986,2987,2988,2989,2990,2991,2992,2993,2994,2995,2996,2997,2998,2999,3000/1/3001,3002,3003,3004,3005,3006,3007,3008,3009,3010,3011,3012,3013,3014,3015,3016,3017,3018,3019,3020,3021,3022,3023,3024,3025,3026,3027,3028,3029,3030,3031,3032,3033,3034,3035,3036,3037,3038,3039,3040,3041,3042,3043,3044,3045,3046,3047,3048,3049,3050,3051,3052,3053,3054,3055,3056,3057,3058,3059,3060/1/3061,3062,3063,3064,3065,3066,3067,3068,3069,3070,3071,3072,3073,3074,3075,3076,3077,3078,3079,3080,3081,3082,3083,3084,3085,3086,3087,3088,3089,3090,3091,3092,3093,3094,3095,3096,3097,3098,3099,3100,3101,3102,3103,3104,3105,3106,3107,3108,3109,3110,3111,3112,3113,3114,3115,3116,3117,3118,3119,3120/1/3121,3122,3123,3124,3125,3126,3127,3128,3129,3130,3131,3132,3133,3134,3135,3136,3137,3138,3139,3140,3141,3142,3143,3144,3145,3146,3147,3148,3149,3150,3151,3152,3153,3154,3155,3156,3157,3158,3159,3160,3161,3162,3163,3164,3165,3166,3167,3168,3169,3170,3171,3172,3173,3174,3175,3176,3177,3178,3179,3180/1/3181,3182,3183,3184,3185,3186,3187,3188,3189,3190,3191,3192,3193,3194,3195,3196,3197,3198,3199,3200,3201,3202,3203,3204,3205,3206,3207,3208,3209,3210,3211,3212,3213,3214,3215,3216,3217,3218,3219,3220,3221,3222,3223,3224,3225,3226,3227,3228,3229,3230,3231,3232,3233,3234,3235,3236,3237,3238,3239,3240/1/3241,3242,3243,3244,3245,3246,3247,3248,3249,3250,3251,3252,3253,3254,3255,3256,3257,3258,3259,3260,3261,3262,3263,3264,3265,3266,3267,3268,3269,3270,3271,3272,3273,3274,3275,3276,3277,3278,3279,3280,3281,3282,3283,3284,3285,3286,3287,3288,3289,3290,3291,3292,3293,3294,3295,3296,3297,3298,3299,3300/1/3301,3302,3303,3304,3305,3306,3307,3308,3309,3310,3311,3312,3313,3314,3315,3316,3317,3318,3319,3320,3321,3322,3323,3324,3325,3326,3327,3328,3329,3330,3331,3332,3333,3334,3335,3336,3337,3338,3339,3340,3341,3342,3343,3344,3345,3346,3347,3348,3349,3350,3351,3352,3353,3354,3355,3356,3357,3358,3359,3360/1/3361,3362,3363,3364,3365,3366,3367,3368,3369,3370,3371,3372,3373,3374,3375,3376,3377,3378,3379,3380,3381,3382,3383,3384,3385,3386,3387,3388,3389,3390,3391,3392,3393,3394,3395,3396,3397,3398,3399,3400,3401,3402,3403,3404,3405,3406,3407,3408,3409,3410,3411,3412,3413,3414,3415,3416,3417,3418,3419,3420/1/3421,3422,3423,3424,3425,3426,3427,3428,3429,3430,3431,3432,3433,3434,3435,3436,3437,3438,3439,3440,3441,3442,3443,3444,3445,3446,3447,3448,3449,3450,3451,3452,3453,3454,3455,3456,3457,3458,3459,3460,3461,3462,3463,3464,3465,3466,3467,3468,3469,3470,3471,3472,3473,3474,3475,3476,3477,3478,3479,3480/1/3481,3482,3483,3484,3485,3486,3487,3488,3489,3490,3491,3492,3493,3494,3495,3496,3497,3498,3499,3500,3501,3502,3503,3504,3505,3506,3507,3508,3509,3510,3511,3512,3513,3514,3515,3516,3517,3518,3519,3520,3521,3522,3523,3524,3525,3526,3527,3528,3529,3530,3531,3532,3533,3534,3535,3536,3537,3538,3539,3540/1/3541,3542,3543,3544,3545,3546,3547,3548,3549,3550,3551,3552,3553,3554,3555,3556,3557,3558,3559,3560,3561,3562,3563,3564,3565,3566,3567,3568,3569,3570,3571,3572,3573,3574,3575,3576,3577,3578,3579,3580,3581,3582,3583,3584,3585,3586,3587,3588,3589,3590,3591,3592,3593,3594,3595,3596,3597,3598,3599,3600",
dataFormat:"RLE"
},{
name:"collision",width:60,height:60,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,dataCompressed:"1/0x60/1/0x15,1x32,0x13/8/0x15,1,0x31,1,0x12/16/0x15,1,0x12,1x2,0x17,1,0x12/2/0x15,1x5,0x4,1x13,0x3,1x8,0x12/14/0x15,1,0x12,1x2,0x17,1,0x12/2/0x15,1,0x12,1x9,0x3,1x8,0x12/11/0x15,1,0x12,1x2,0x17,1,0x12/1/0x15,1,0x2,1x7,0x3,1x2,0x17,1,0x12/4/0x15,1,0x12,1x2,0x17,1,0x12",dataFormat:"RLE"
},{
name:"tile",width:60,height:60,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/backgrounds/tile2.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,dataCompressed:"1/86,87,88,89,90,86,87,88,89,90,86,87,88,89,1590,1591,1592,1593,1594,1595,1596,1590,1591,1592,1593,1594,1595,1596,1590,1591,1592,1593,1594,1595,1596,1590,1591,1592,1593,1594,1595,1596,1590,1591,1592,1593,1594,1595,1596,0x11/1/63,0x2,47,48,49,50,0x6,51,1650,1651,1652,1653,1654,1655,1656,1650,1651,1652,1653,1654,1655,1656,1650,1651,1652,1653,1654,1655,1656,1650,1651,1652,1653,1654,1655,1656,1650,1651,1652,1653,1654,1655,1656,0x11/1/93,0x2,77,78,79,80,0x6,81,2429,2430,84,85,0,93,0x27,2069,2070,0x11/1/33,47,48,49,50,109,110,0x6,111,2489,2490,52,53,54,33,0x27,2129,2130,0x11/1/63,77,78,79,80,0x9,2549,2550,82,83,84,63,0x27,2189,2190,0x11/1/33,107,108,109,110,0x9,1949,1950,112,113,114,33,0x27,2249,2250,0x11/1/63,0x13,2009,2010,0x3,63,0x27,2309,2310,0x11/1/93,0x13,2069,2070,0x3,93,0x27,2369,2370,0x11/1/63,0x13,2129,2130,0x3,63,0x27,2429,2430,0x11/1/93,0x13,2189,2190,0x3,93,0x10,84,63,84,63,0,84x3,63,0x8,2489,2490,0x11/1/123,0x13,2249,2250,0x3,123,0x8,2489,2490,114,33,114,33,0,114x3,33,0x8,2549,2550,0x11/1/3,0x8,3x2,0x3,2309,2310,0x3,3,0x8,2549,2550,0,63,0,63,0x4,63,0x8,1949,1950,0x11/1/33,0x8,33x2,0x3,2369,2370,0x3,33,0x8,1949,1950,0,93,0,93,0x4,93,0x8,2009,2010,0x11/1/63,0x8,63x2,0x3,2429,2430,0x3,63,0x8,2009,2010,0,63,0,63,0x4,63,0x8,2069,2070,0x11/1/93,0x8,93x2,0x3,2489,2490,0x3,93,0x8,2069,2070,0,93,0,93,0x4,93,0x8,2129,2130,0x11/1/123,0x8,33x2,0x3,2549,2550,0x3,123,0x8,2129,2130,0x17,2189,2190,0x11/1/3,0x8,33,63,0x3,1949,1950,0x3,3,0x8,2189,2190,0x17,2249,2250,0x11/1/33,0x8,63,33,0x3,2009,2010,0x3,33,0x8,2249,2250,0x17,2309,2310,0x11/1/63,0x8,93,63,0x3,2069,2070,0x3,63,0x8,2309,2310,0x17,2369,2370,0x11/1/93,0x8,33,93,0x3,2129,2130,0x3,93,0x8,2369,2370,0x17,2429,2430,0x11/1/123,0x8,63x2,0x3,2189,2190,0x3,123,0x8,2429,2430,0x17,2489,2490,0x11/1/3,0x8,93x2,0x3,2249,2250,0x3,3,0x8,2489,2490,0x17,2549,2550,0x11/1/33,0x8,123x2,0x3,2309,2310,0x3,33,0x8,2549,2550,0x17,1949,1950,0x11/1/63,0x8,3x2,0x3,2369,2370,0x3,63,0x8,1949,1950,0x17,2009,2010,0x11/1/93,0x8,33x2,0x3,2429,2430,0x3,93,0x8,2009,2010,0x17,2069,2070,0x11/1/123,0x8,63x2,0x3,2489,2490,0x3,123,0x8,2069,2070,0x17,2129,2130,0x11/1/3,0x8,93x2,0x3,2549,2550,1593,1594,1595,1596,0x4,1590,1591,1592,1593,2129,2130,1590,1591,1592,1593,1594,1595,1596,63,0x2,1590,1591,1592,1593,1594,1595,1596,2189,2190,0x11/1/33,0x8,123x2,0x3,1949,1950,1653,1654,1655,1656,0x4,1650,1651,1652,1653,2189,2190,1650,1651,1652,1653,1654,1655,1656,33,0x2,1650,1651,1652,1653,1654,1655,1656,2249,2250,0x11/1/63,0x8,3x2,0x3,2009,2010,0x3,63,0x8,2249,2250,114,33,0x2,63,0x2,63,0x9,2309,2310,0x11/1/93,0x8,33x2,0x3,2069,2070,0x3,93,0x8,2309,2310,0,63,0x2,93,0x2,93,0x9,2369,2370,0x11/1/123,0x8,63x2,0x3,2129,2130,0x3,123,0x8,2369,2370,0,93,0x2,63,0x2,63,0x9,2429,2430,0x11/1/3,0x8,93x2,0x3,2189,2190,0x3,3,0x8,2429,2430,0,63,0x2,93,0x2,93,0x9,2489,2490,0x11/1/33,0x8,123x2,0x3,2249,2250,0x3,33,0x8,2489,2490,0,93,0x15,2549,2550,0x11/1/63,0x8,3x2,0x3,2309,2310,0x3,63,0x8,2549,2550,0x5,84,63,0x10,1949,1950,0x11/1/93,0x8,33x2,0x3,2369,2370,0x3,93,0x8,1949,1950,0x5,114,33,0x10,2009,2010,0x11/1/123,0x8,63x2,0x3,2429,2430,0x3,123,0x8,2009,2010,0x6,63,0x10,2069,2070,0x11/1/3,0x8,93x2,0x3,2489,2490,0x3,3,0x8,2069,2070,0x6,93,0x10,2129,2130,0x11/1/33,0x8,123x2,0x3,2549,2550,0x3,33,0x8,2129,2130,0x6,63,0x10,2189,2190,0x11/1/63,0x8,3x2,0x3,1949,1950,0x3,63,0x8,2189,2190,0x6,93,0x10,2249,2250,0x11/1/93,0x8,33x2,0x3,2009,2010,0x3,93,0x8,2249,2250,0x17,2309,2310,0x11/1/123,0x8,63x2,0x3,2069,2070,0x3,123,0x8,2309,2310,0x17,2369,2370,0x11/1/3,0x8,93x2,0x3,2129,2130,0x3,3,0x8,2369,2370,0x4,84x2,63,0,84x4,63,0x4,2429,2430,0x11/1/33,0x8,123x2,0x3,2189,2190,0x3,33,0x8,2429,2430,1590,1591,1592,1593,1594,1595,1596,0,114x2,1590,1591,1592,1593,1594,1595,1596,2489,2490,0x11/1/63,0x8,3x2,0x3,2249,2250,0x3,63,0x8,2489,2490,1650,1651,1652,1653,1654,1655,1656,0x3,1650,1651,1652,1653,1654,1655,1656,2549,2550,0x11/1/93,0x8,33x2,0x3,2309,2310,0x3,93,0x8,2549,2550,0x6,93,0x5,93,0x4,1949,1950,0x11/1/33,0x8,63x2,0x3,2369,2370,0x3,33,0x8,1949,1950,0x6,63,0x5,63,0x4,2009,2010,0x11/1/63,0x8,93x2,0x3,2429,2430,0x3,63,0x8,2009,2010,0x6,93,0x5,93,0x4,2069,2070,0x11/1/93,0x8,123x2,0x3,2489,2490,0x3,93,0x8,2069,2070,0x17,2129,2130,0x11/1/123,0x8,3x2,0x3,2549,2550,0x3,123,0x8,2129,2130,0x17,2189,2190,0x11/1/3,0x8,33x2,0x3,1949,1950,0x3,3,0x8,2189,2190,0x17,1949,1950,0x11/1/33,0x8,63x2,0x3,2009,2010,0x3,33,0x8,1949,1950,0x17,2009,2010,0x11/1/63,0x8,93x2,0x3,2069,2070,0x3,63,0x8,2009,2010,0x17,2069,2070,0x11/1/93,0x8,123x2,0x3,2129,2130,0x3,93,0x8,2069,2070,0x17,2129,2130,0x11/1/123,0x8,3x2,0x3,2189,2190,0x3,123,0x8,2129,2130,0x17,2189,2190,0x11/1/3,0x8,33x2,0x3,2249,2250,0x3,3,0x8,2189,2190,0x17,2249,2250,0x11/1/33,0x8,63x2,0x3,2309,2310,0x2,1590,1591,1592,1593,1594,1595,1596,0x3,2249,2250,0x17,2309,2310,0x11/1/63,0x8,93x2,0x3,2369,2370,0x2,1650,1651,1652,1653,1654,1655,1656,0x3,2309,2310,0x17,2369,2370,0x11/1/93,0x8,123x2,0x3,2429,2430,0x3,93,0x8,2369,2370,0x17,2429,2430,0x11/1/0x14,2489,2490,0x12,2429,2430,0x17,2489,2490,0x11/1/0x14,2549,2550,0x12,2489,2490,0x17,2549,2550,0x11",
dataFormat:"RLE"
}]
};
LevelLevel6Resources=[new ig.Image("media/graphics/backgrounds/BG 1.png"),new ig.Image("media/graphics/backgrounds/tile2.png")]
});
ig.baked=!0;

ig.module("game.levels.level-7").requires("impact.image","game.entities.CPU","game.entities.goal","game.entities.char","game.entities.cannon","game.entities.yarn").defines(function(){
LevelLevel7={
entities:[{
type:"EntityCPU",x:1040,y:744
},{
type:"EntityGoal",x:304,y:836
},{
type:"EntityChar",x:607,y:840
},{
type:"EntityCannon",x:608,y:839
},{
type:"EntityCannon",x:596,y:283
},{
type:"EntityYarn",x:484,y:700
},{
type:"EntityYarn",x:720,y:492
},{
type:"EntityYarn",x:720,y:160
}],layer:[{
name:"background",width:60,
height:60,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/BG 1.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,dataCompressed:"1/1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60/1/61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120/1/121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180/1/181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240/1/241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300/1/301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360/1/361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420/1/421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480/1/481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540/1/541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600/1/601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660/1/661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720/1/721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780/1/781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840/1/841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900/1/901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960/1/961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1000,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020/1/1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080/1/1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140/1/1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200/1/1201,1202,1203,1204,1205,1206,1207,1208,1209,1210,1211,1212,1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260/1/1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320/1/1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380/1/1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440/1/1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500/1/1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560/1/1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620/1/1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680/1/1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740/1/1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800/1/1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860/1/1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920/1/1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980/1/1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040/1/2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100/1/2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160/1/2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220/1/2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280/1/2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300,2301,2302,2303,2304,2305,2306,2307,2308,2309,2310,2311,2312,2313,2314,2315,2316,2317,2318,2319,2320,2321,2322,2323,2324,2325,2326,2327,2328,2329,2330,2331,2332,2333,2334,2335,2336,2337,2338,2339,2340/1/2341,2342,2343,2344,2345,2346,2347,2348,2349,2350,2351,2352,2353,2354,2355,2356,2357,2358,2359,2360,2361,2362,2363,2364,2365,2366,2367,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383,2384,2385,2386,2387,2388,2389,2390,2391,2392,2393,2394,2395,2396,2397,2398,2399,2400/1/2401,2402,2403,2404,2405,2406,2407,2408,2409,2410,2411,2412,2413,2414,2415,2416,2417,2418,2419,2420,2421,2422,2423,2424,2425,2426,2427,2428,2429,2430,2431,2432,2433,2434,2435,2436,2437,2438,2439,2440,2441,2442,2443,2444,2445,2446,2447,2448,2449,2450,2451,2452,2453,2454,2455,2456,2457,2458,2459,2460/1/2461,2462,2463,2464,2465,2466,2467,2468,2469,2470,2471,2472,2473,2474,2475,2476,2477,2478,2479,2480,2481,2482,2483,2484,2485,2486,2487,2488,2489,2490,2491,2492,2493,2494,2495,2496,2497,2498,2499,2500,2501,2502,2503,2504,2505,2506,2507,2508,2509,2510,2511,2512,2513,2514,2515,2516,2517,2518,2519,2520/1/2521,2522,2523,2524,2525,2526,2527,2528,2529,2530,2531,2532,2533,2534,2535,2536,2537,2538,2539,2540,2541,2542,2543,2544,2545,2546,2547,2548,2549,2550,2551,2552,2553,2554,2555,2556,2557,2558,2559,2560,2561,2562,2563,2564,2565,2566,2567,2568,2569,2570,2571,2572,2573,2574,2575,2576,2577,2578,2579,2580/1/2581,2582,2583,2584,2585,2586,2587,2588,2589,2590,2591,2592,2593,2594,2595,2596,2597,2598,2599,2600,2601,2602,2603,2604,2605,2606,2607,2608,2609,2610,2611,2612,2613,2614,2615,2616,2617,2618,2619,2620,2621,2622,2623,2624,2625,2626,2627,2628,2629,2630,2631,2632,2633,2634,2635,2636,2637,2638,2639,2640/1/2641,2642,2643,2644,2645,2646,2647,2648,2649,2650,2651,2652,2653,2654,2655,2656,2657,2658,2659,2660,2661,2662,2663,2664,2665,2666,2667,2668,2669,2670,2671,2672,2673,2674,2675,2676,2677,2678,2679,2680,2681,2682,2683,2684,2685,2686,2687,2688,2689,2690,2691,2692,2693,2694,2695,2696,2697,2698,2699,2700/1/2701,2702,2703,2704,2705,2706,2707,2708,2709,2710,2711,2712,2713,2714,2715,2716,2717,2718,2719,2720,2721,2722,2723,2724,2725,2726,2727,2728,2729,2730,2731,2732,2733,2734,2735,2736,2737,2738,2739,2740,2741,2742,2743,2744,2745,2746,2747,2748,2749,2750,2751,2752,2753,2754,2755,2756,2757,2758,2759,2760/1/2761,2762,2763,2764,2765,2766,2767,2768,2769,2770,2771,2772,2773,2774,2775,2776,2777,2778,2779,2780,2781,2782,2783,2784,2785,2786,2787,2788,2789,2790,2791,2792,2793,2794,2795,2796,2797,2798,2799,2800,2801,2802,2803,2804,2805,2806,2807,2808,2809,2810,2811,2812,2813,2814,2815,2816,2817,2818,2819,2820/1/2821,2822,2823,2824,2825,2826,2827,2828,2829,2830,2831,2832,2833,2834,2835,2836,2837,2838,2839,2840,2841,2842,2843,2844,2845,2846,2847,2848,2849,2850,2851,2852,2853,2854,2855,2856,2857,2858,2859,2860,2861,2862,2863,2864,2865,2866,2867,2868,2869,2870,2871,2872,2873,2874,2875,2876,2877,2878,2879,2880/1/2881,2882,2883,2884,2885,2886,2887,2888,2889,2890,2891,2892,2893,2894,2895,2896,2897,2898,2899,2900,2901,2902,2903,2904,2905,2906,2907,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940/1/2941,2942,2943,2944,2945,2946,2947,2948,2949,2950,2951,2952,2953,2954,2955,2956,2957,2958,2959,2960,2961,2962,2963,2964,2965,2966,2967,2968,2969,2970,2971,2972,2973,2974,2975,2976,2977,2978,2979,2980,2981,2982,2983,2984,2985,2986,2987,2988,2989,2990,2991,2992,2993,2994,2995,2996,2997,2998,2999,3000/1/3001,3002,3003,3004,3005,3006,3007,3008,3009,3010,3011,3012,3013,3014,3015,3016,3017,3018,3019,3020,3021,3022,3023,3024,3025,3026,3027,3028,3029,3030,3031,3032,3033,3034,3035,3036,3037,3038,3039,3040,3041,3042,3043,3044,3045,3046,3047,3048,3049,3050,3051,3052,3053,3054,3055,3056,3057,3058,3059,3060/1/3061,3062,3063,3064,3065,3066,3067,3068,3069,3070,3071,3072,3073,3074,3075,3076,3077,3078,3079,3080,3081,3082,3083,3084,3085,3086,3087,3088,3089,3090,3091,3092,3093,3094,3095,3096,3097,3098,3099,3100,3101,3102,3103,3104,3105,3106,3107,3108,3109,3110,3111,3112,3113,3114,3115,3116,3117,3118,3119,3120/1/3121,3122,3123,3124,3125,3126,3127,3128,3129,3130,3131,3132,3133,3134,3135,3136,3137,3138,3139,3140,3141,3142,3143,3144,3145,3146,3147,3148,3149,3150,3151,3152,3153,3154,3155,3156,3157,3158,3159,3160,3161,3162,3163,3164,3165,3166,3167,3168,3169,3170,3171,3172,3173,3174,3175,3176,3177,3178,3179,3180/1/3181,3182,3183,3184,3185,3186,3187,3188,3189,3190,3191,3192,3193,3194,3195,3196,3197,3198,3199,3200,3201,3202,3203,3204,3205,3206,3207,3208,3209,3210,3211,3212,3213,3214,3215,3216,3217,3218,3219,3220,3221,3222,3223,3224,3225,3226,3227,3228,3229,3230,3231,3232,3233,3234,3235,3236,3237,3238,3239,3240/1/3241,3242,3243,3244,3245,3246,3247,3248,3249,3250,3251,3252,3253,3254,3255,3256,3257,3258,3259,3260,3261,3262,3263,3264,3265,3266,3267,3268,3269,3270,3271,3272,3273,3274,3275,3276,3277,3278,3279,3280,3281,3282,3283,3284,3285,3286,3287,3288,3289,3290,3291,3292,3293,3294,3295,3296,3297,3298,3299,3300/1/3301,3302,3303,3304,3305,3306,3307,3308,3309,3310,3311,3312,3313,3314,3315,3316,3317,3318,3319,3320,3321,3322,3323,3324,3325,3326,3327,3328,3329,3330,3331,3332,3333,3334,3335,3336,3337,3338,3339,3340,3341,3342,3343,3344,3345,3346,3347,3348,3349,3350,3351,3352,3353,3354,3355,3356,3357,3358,3359,3360/1/3361,3362,3363,3364,3365,3366,3367,3368,3369,3370,3371,3372,3373,3374,3375,3376,3377,3378,3379,3380,3381,3382,3383,3384,3385,3386,3387,3388,3389,3390,3391,3392,3393,3394,3395,3396,3397,3398,3399,3400,3401,3402,3403,3404,3405,3406,3407,3408,3409,3410,3411,3412,3413,3414,3415,3416,3417,3418,3419,3420/1/3421,3422,3423,3424,3425,3426,3427,3428,3429,3430,3431,3432,3433,3434,3435,3436,3437,3438,3439,3440,3441,3442,3443,3444,3445,3446,3447,3448,3449,3450,3451,3452,3453,3454,3455,3456,3457,3458,3459,3460,3461,3462,3463,3464,3465,3466,3467,3468,3469,3470,3471,3472,3473,3474,3475,3476,3477,3478,3479,3480/1/3481,3482,3483,3484,3485,3486,3487,3488,3489,3490,3491,3492,3493,3494,3495,3496,3497,3498,3499,3500,3501,3502,3503,3504,3505,3506,3507,3508,3509,3510,3511,3512,3513,3514,3515,3516,3517,3518,3519,3520,3521,3522,3523,3524,3525,3526,3527,3528,3529,3530,3531,3532,3533,3534,3535,3536,3537,3538,3539,3540/1/3541,3542,3543,3544,3545,3546,3547,3548,3549,3550,3551,3552,3553,3554,3555,3556,3557,3558,3559,3560,3561,3562,3563,3564,3565,3566,3567,3568,3569,3570,3571,3572,3573,3574,3575,3576,3577,3578,3579,3580,3581,3582,3583,3584,3585,3586,3587,3588,3589,3590,3591,3592,3593,3594,3595,3596,3597,3598,3599,3600",
dataFormat:"RLE"
},{
name:"collision",width:60,height:60,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,dataCompressed:"1/0x60/1/0x15,1x32,0x13/8/0x15,1,0x31,1,0x12/2/0x15,1,0x12,1x13,0x6,1,0x12/17/0x15,1,0x12,1x2,0x17,1,0x12/2/0x15,1,0x12,1x13,0x6,1,0x12/12/0x15,1,0x12,1x2,0x17,1,0x12/2/0x15,1,0x12,1x2,0x6,1x12,0x12/10/0x15,1,0x12,1x2,0x17,1,0x12/1/0x15,1x15,0x17,1,0x12/4/0x15,1,0x12,1x2,0x17,1,0x12",dataFormat:"RLE"
},{
name:"tile",width:60,
height:60,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/tile2.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,dataCompressed:"1/86,87,88,89,90,86,87,88,89,90,86,87,88,89,1590,1591,1592,1593,1594,1595,1596,1590,1591,1592,1593,1594,1595,1596,1590,1591,1592,1593,1594,1595,1596,1590,1591,1592,1593,1594,1595,1596,1590,1591,1592,1593,1594,1595,1596,0x11/1/63,0x2,47,48,49,50,0x6,51,1650,1651,1652,1653,1654,1655,1656,1650,1651,1652,1653,1654,1655,1656,1650,1651,1652,1653,1654,1655,1656,1650,1651,1652,1653,1654,1655,1656,1650,1651,1652,1653,1654,1655,1656,0x11/1/93,0x2,77,78,79,80,0x6,81,2429,2430,84,85,0,93,0x27,2069,2070,0x11/1/33,47,48,49,50,109,110,0x6,111,2489,2490,52,53,54,33,0x27,2129,2130,0x11/1/63,77,78,79,80,0x9,2549,2550,82,83,84,63,0x27,2189,2190,0x11/1/33,107,108,109,110,0x9,1949,1950,112,113,114,33,0x27,2249,2250,0x11/1/63,0x13,2009,2010,0x3,63,0x27,2309,2310,0x11/1/93,0x13,2069,2070,0x3,93,0x27,2369,2370,0x11/1/63,0x13,2129,2130,0x3,63,0x27,2429,2430,0x11/1/93,0x13,2189,2190,0x3,93,0x27,2489,2490,0x11/1/123,0x13,2249,2250,0x3,123,0x8,2489,2490,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,0x6,2549,2550,0x11/1/3,0x8,3x2,0x3,2309,2310,0x3,3,0x8,2549,2550,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,0x6,1949,1950,0x11/1/33,0x8,33x2,0x3,2369,2370,0x3,33,0x8,1949,1950,0x17,2009,2010,0x11/1/63,0x8,63x2,0x3,2429,2430,0x3,63,0x8,2009,2010,0x17,2069,2070,0x11/1/93,0x8,93x2,0x3,2489,2490,0x3,93,0x8,2069,2070,0x17,2129,2130,0x11/1/123,0x8,33x2,0x3,2549,2550,0x3,123,0x8,2129,2130,0x17,2189,2190,0x11/1/3,0x8,33,63,0x3,1949,1950,0x3,3,0x8,2189,2190,0x17,2249,2250,0x11/1/33,0x8,63,33,0x3,2009,2010,0x3,33,0x8,2249,2250,0x17,2309,2310,0x11/1/63,0x8,93,63,0x3,2069,2070,0x3,63,0x8,2309,2310,0x17,2369,2370,0x11/1/93,0x8,33,93,0x3,2129,2130,0x3,93,0x8,2369,2370,0x17,2429,2430,0x11/1/123,0x8,63x2,0x3,2189,2190,0x3,123,0x8,2429,2430,0x17,2489,2490,0x11/1/3,0x8,93x2,0x3,2249,2250,0x3,3,0x8,2489,2490,0x17,2549,2550,0x11/1/33,0x8,123x2,0x3,2309,2310,0x3,33,0x8,2549,2550,0x17,1949,1950,0x11/1/63,0x8,3x2,0x3,2369,2370,0x3,63,0x8,1949,1950,0x17,2009,2010,0x11/1/93,0x8,33x2,0x3,2429,2430,0x3,93,0x8,2009,2010,0x17,2069,2070,0x11/1/123,0x8,63x2,0x3,2489,2490,0x3,123,0x8,2069,2070,0x17,2129,2130,0x11/1/3,0x8,93x2,0x3,2549,2550,0x3,3,0x8,2129,2130,0x17,2189,2190,0x11/1/33,0x8,123x2,0x3,1949,1950,0x3,33,0x8,2189,2190,0x17,2249,2250,0x11/1/63,0x8,3x2,0x3,2009,2010,0x3,63,0x8,2249,2250,0x17,2309,2310,0x11/1/93,0x8,33x2,0x3,2069,2070,0x3,93,0x8,2309,2310,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,0x6,2369,2370,0x11/1/123,0x8,63x2,0x3,2129,2130,0x3,123,0x8,2369,2370,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,0x6,2429,2430,0x11/1/3,0x8,93x2,0x3,2189,2190,0x3,3,0x8,2429,2430,0x17,2489,2490,0x11/1/33,0x8,123x2,0x3,2249,2250,0x3,33,0x8,2489,2490,0x17,2549,2550,0x11/1/63,0x8,3x2,0x3,2309,2310,0x3,63,0x8,2549,2550,0x17,1949,1950,0x11/1/93,0x8,33x2,0x3,2369,2370,0x3,93,0x8,1949,1950,0x17,2009,2010,0x11/1/123,0x8,63x2,0x3,2429,2430,0x3,123,0x8,2009,2010,0x17,2069,2070,0x11/1/3,0x8,93x2,0x3,2489,2490,0x3,3,0x8,2069,2070,0x17,2129,2130,0x11/1/33,0x8,123x2,0x3,2549,2550,0x3,33,0x8,2129,2130,0x17,2189,2190,0x11/1/63,0x8,3x2,0x3,1949,1950,0x3,63,0x8,2189,2190,0x17,2249,2250,0x11/1/93,0x8,33x2,0x3,2009,2010,0x3,93,0x8,2249,2250,0x17,2309,2310,0x11/1/123,0x8,63x2,0x3,2069,2070,0x3,123,0x8,2309,2310,0x17,2369,2370,0x11/1/3,0x8,93x2,0x3,2129,2130,0x3,3,0x8,2369,2370,0x17,2429,2430,0x11/1/33,0x8,123x2,0x3,2189,2190,0x3,33,0x8,2429,2430,0x17,2489,2490,0x11/1/63,0x8,3x2,0x3,2249,2250,0x3,63,0x8,2489,2490,0x6,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,2549,2550,0x11/1/93,0x8,33x2,0x3,2309,2310,0x3,93,0x8,2549,2550,0x6,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1949,1950,0x11/1/33,0x8,63x2,0x3,2369,2370,0x3,33,0x8,1949,1950,0x17,2009,2010,0x11/1/63,0x8,93x2,0x3,2429,2430,0x3,63,0x8,2009,2010,0x17,2069,2070,0x11/1/93,0x8,123x2,0x3,2489,2490,0x3,93,0x8,2069,2070,0x17,2129,2130,0x11/1/123,0x8,3x2,0x3,2549,2550,0x3,123,0x8,2129,2130,0x17,2189,2190,0x11/1/3,0x8,33x2,0x3,1949,1950,0x3,3,0x8,2189,2190,0x17,1949,1950,0x11/1/33,0x8,63x2,0x3,2009,2010,0x3,33,0x8,1949,1950,0x17,2009,2010,0x11/1/63,0x8,93x2,0x3,2069,2070,0x3,63,0x8,2009,2010,0x17,2069,2070,0x11/1/93,0x8,123x2,0x3,2129,2130,0x3,93,0x8,2069,2070,0x17,2129,2130,0x11/1/123,0x8,3x2,0x3,2189,2190,0x3,123,0x8,2129,2130,0x17,2189,2190,0x11/1/3,0x8,33x2,0x3,2249,2250,0x3,3,0x8,2189,2190,0x17,2249,2250,0x11/1/33,0x8,63x2,0x3,2309,2310,1770,1771,1772,1773,1774,1775,1776,1777,1778x2,1779,1780,2249,2250,0x17,2309,2310,0x11/1/63,0x8,93x2,0x3,2369,2370,1830,1831,1832,1833,1834,1835,1836,1837,1838x2,1839,1840,2309,2310,0x17,2369,2370,0x11/1/93,0x8,123x2,0x3,2429,2430,0x3,93,0x8,2369,2370,0x17,2429,2430,0x11/1/0x14,2489,2490,0x12,2429,2430,0x17,2489,2490,0x11/1/0x14,2549,2550,0x12,2489,2490,0x17,2549,2550,0x11",
dataFormat:"RLE"
}]
};
LevelLevel7Resources=[new ig.Image("media/graphics/backgrounds/BG 1.png"),new ig.Image("media/graphics/backgrounds/tile2.png")]
});
ig.baked=!0;

ig.module("game.levels.level-8").requires("impact.image","game.entities.CPU","game.entities.goal","game.entities.char","game.entities.cannon","game.entities.yarn").defines(function(){
LevelLevel8={
entities:[{
type:"EntityCPU",x:-188,y:92
},{
type:"EntityGoal",x:864,y:152
},{
type:"EntityChar",x:127,y:836
},{
type:"EntityCannon",x:20,y:430,settings:{
startingAngle:"Math.PI/2"
}
},{
type:"EntityCannon",x:454,y:279,settings:{
maxTurn:"Math.PI"
}
},{
type:"EntityCannon",x:586,y:719,settings:{
maxTurn:"Math.PI"
}
},{
type:"EntityCannon",
x:170,y:247,settings:{
startingAngle:"Math.PI*3/4",maxTurn:"200/180*Math.PI/2"
}
},{
type:"EntityCannon",x:754,y:319,settings:{
maxTurn:"Math.PI"
}
},{
type:"EntityYarn",x:596,y:400
},{
type:"EntityCannon",x:127,y:845
},{
type:"EntityCannon",x:338,y:103,settings:{
startingAngle:"Math.PI"
}
},{
type:"EntityCannon",x:466,y:495,settings:{
maxTurn:"Math.PI"
}
},{
type:"EntityCannon",x:240,y:567,settings:{
startingAngle:-0.26
}
},{
type:"EntityYarn",x:32,y:728
},{
type:"EntityYarn",x:96,y:104
},{
type:"EntityCannon",x:786,y:591,
settings:{
maxTurn:"5/9*Math.PI"
}
}],layer:[{
name:"background",width:60,height:60,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/BG 1.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,dataCompressed:"1/1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60/1/61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120/1/121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180/1/181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240/1/241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300/1/301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360/1/361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420/1/421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480/1/481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540/1/541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600/1/601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660/1/661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720/1/721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780/1/781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840/1/841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900/1/901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960/1/961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1000,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020/1/1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080/1/1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140/1/1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200/1/1201,1202,1203,1204,1205,1206,1207,1208,1209,1210,1211,1212,1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260/1/1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320/1/1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380/1/1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440/1/1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500/1/1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560/1/1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620/1/1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680/1/1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740/1/1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800/1/1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860/1/1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920/1/1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980/1/1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040/1/2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100/1/2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160/1/2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220/1/2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280/1/2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300,2301,2302,2303,2304,2305,2306,2307,2308,2309,2310,2311,2312,2313,2314,2315,2316,2317,2318,2319,2320,2321,2322,2323,2324,2325,2326,2327,2328,2329,2330,2331,2332,2333,2334,2335,2336,2337,2338,2339,2340/1/2341,2342,2343,2344,2345,2346,2347,2348,2349,2350,2351,2352,2353,2354,2355,2356,2357,2358,2359,2360,2361,2362,2363,2364,2365,2366,2367,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383,2384,2385,2386,2387,2388,2389,2390,2391,2392,2393,2394,2395,2396,2397,2398,2399,2400/1/2401,2402,2403,2404,2405,2406,2407,2408,2409,2410,2411,2412,2413,2414,2415,2416,2417,2418,2419,2420,2421,2422,2423,2424,2425,2426,2427,2428,2429,2430,2431,2432,2433,2434,2435,2436,2437,2438,2439,2440,2441,2442,2443,2444,2445,2446,2447,2448,2449,2450,2451,2452,2453,2454,2455,2456,2457,2458,2459,2460/1/2461,2462,2463,2464,2465,2466,2467,2468,2469,2470,2471,2472,2473,2474,2475,2476,2477,2478,2479,2480,2481,2482,2483,2484,2485,2486,2487,2488,2489,2490,2491,2492,2493,2494,2495,2496,2497,2498,2499,2500,2501,2502,2503,2504,2505,2506,2507,2508,2509,2510,2511,2512,2513,2514,2515,2516,2517,2518,2519,2520/1/2521,2522,2523,2524,2525,2526,2527,2528,2529,2530,2531,2532,2533,2534,2535,2536,2537,2538,2539,2540,2541,2542,2543,2544,2545,2546,2547,2548,2549,2550,2551,2552,2553,2554,2555,2556,2557,2558,2559,2560,2561,2562,2563,2564,2565,2566,2567,2568,2569,2570,2571,2572,2573,2574,2575,2576,2577,2578,2579,2580/1/2581,2582,2583,2584,2585,2586,2587,2588,2589,2590,2591,2592,2593,2594,2595,2596,2597,2598,2599,2600,2601,2602,2603,2604,2605,2606,2607,2608,2609,2610,2611,2612,2613,2614,2615,2616,2617,2618,2619,2620,2621,2622,2623,2624,2625,2626,2627,2628,2629,2630,2631,2632,2633,2634,2635,2636,2637,2638,2639,2640/1/2641,2642,2643,2644,2645,2646,2647,2648,2649,2650,2651,2652,2653,2654,2655,2656,2657,2658,2659,2660,2661,2662,2663,2664,2665,2666,2667,2668,2669,2670,2671,2672,2673,2674,2675,2676,2677,2678,2679,2680,2681,2682,2683,2684,2685,2686,2687,2688,2689,2690,2691,2692,2693,2694,2695,2696,2697,2698,2699,2700/1/2701,2702,2703,2704,2705,2706,2707,2708,2709,2710,2711,2712,2713,2714,2715,2716,2717,2718,2719,2720,2721,2722,2723,2724,2725,2726,2727,2728,2729,2730,2731,2732,2733,2734,2735,2736,2737,2738,2739,2740,2741,2742,2743,2744,2745,2746,2747,2748,2749,2750,2751,2752,2753,2754,2755,2756,2757,2758,2759,2760/1/2761,2762,2763,2764,2765,2766,2767,2768,2769,2770,2771,2772,2773,2774,2775,2776,2777,2778,2779,2780,2781,2782,2783,2784,2785,2786,2787,2788,2789,2790,2791,2792,2793,2794,2795,2796,2797,2798,2799,2800,2801,2802,2803,2804,2805,2806,2807,2808,2809,2810,2811,2812,2813,2814,2815,2816,2817,2818,2819,2820/1/2821,2822,2823,2824,2825,2826,2827,2828,2829,2830,2831,2832,2833,2834,2835,2836,2837,2838,2839,2840,2841,2842,2843,2844,2845,2846,2847,2848,2849,2850,2851,2852,2853,2854,2855,2856,2857,2858,2859,2860,2861,2862,2863,2864,2865,2866,2867,2868,2869,2870,2871,2872,2873,2874,2875,2876,2877,2878,2879,2880/1/2881,2882,2883,2884,2885,2886,2887,2888,2889,2890,2891,2892,2893,2894,2895,2896,2897,2898,2899,2900,2901,2902,2903,2904,2905,2906,2907,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940/1/2941,2942,2943,2944,2945,2946,2947,2948,2949,2950,2951,2952,2953,2954,2955,2956,2957,2958,2959,2960,2961,2962,2963,2964,2965,2966,2967,2968,2969,2970,2971,2972,2973,2974,2975,2976,2977,2978,2979,2980,2981,2982,2983,2984,2985,2986,2987,2988,2989,2990,2991,2992,2993,2994,2995,2996,2997,2998,2999,3000/1/3001,3002,3003,3004,3005,3006,3007,3008,3009,3010,3011,3012,3013,3014,3015,3016,3017,3018,3019,3020,3021,3022,3023,3024,3025,3026,3027,3028,3029,3030,3031,3032,3033,3034,3035,3036,3037,3038,3039,3040,3041,3042,3043,3044,3045,3046,3047,3048,3049,3050,3051,3052,3053,3054,3055,3056,3057,3058,3059,3060/1/3061,3062,3063,3064,3065,3066,3067,3068,3069,3070,3071,3072,3073,3074,3075,3076,3077,3078,3079,3080,3081,3082,3083,3084,3085,3086,3087,3088,3089,3090,3091,3092,3093,3094,3095,3096,3097,3098,3099,3100,3101,3102,3103,3104,3105,3106,3107,3108,3109,3110,3111,3112,3113,3114,3115,3116,3117,3118,3119,3120/1/3121,3122,3123,3124,3125,3126,3127,3128,3129,3130,3131,3132,3133,3134,3135,3136,3137,3138,3139,3140,3141,3142,3143,3144,3145,3146,3147,3148,3149,3150,3151,3152,3153,3154,3155,3156,3157,3158,3159,3160,3161,3162,3163,3164,3165,3166,3167,3168,3169,3170,3171,3172,3173,3174,3175,3176,3177,3178,3179,3180/1/3181,3182,3183,3184,3185,3186,3187,3188,3189,3190,3191,3192,3193,3194,3195,3196,3197,3198,3199,3200,3201,3202,3203,3204,3205,3206,3207,3208,3209,3210,3211,3212,3213,3214,3215,3216,3217,3218,3219,3220,3221,3222,3223,3224,3225,3226,3227,3228,3229,3230,3231,3232,3233,3234,3235,3236,3237,3238,3239,3240/1/3241,3242,3243,3244,3245,3246,3247,3248,3249,3250,3251,3252,3253,3254,3255,3256,3257,3258,3259,3260,3261,3262,3263,3264,3265,3266,3267,3268,3269,3270,3271,3272,3273,3274,3275,3276,3277,3278,3279,3280,3281,3282,3283,3284,3285,3286,3287,3288,3289,3290,3291,3292,3293,3294,3295,3296,3297,3298,3299,3300/1/3301,3302,3303,3304,3305,3306,3307,3308,3309,3310,3311,3312,3313,3314,3315,3316,3317,3318,3319,3320,3321,3322,3323,3324,3325,3326,3327,3328,3329,3330,3331,3332,3333,3334,3335,3336,3337,3338,3339,3340,3341,3342,3343,3344,3345,3346,3347,3348,3349,3350,3351,3352,3353,3354,3355,3356,3357,3358,3359,3360/1/3361,3362,3363,3364,3365,3366,3367,3368,3369,3370,3371,3372,3373,3374,3375,3376,3377,3378,3379,3380,3381,3382,3383,3384,3385,3386,3387,3388,3389,3390,3391,3392,3393,3394,3395,3396,3397,3398,3399,3400,3401,3402,3403,3404,3405,3406,3407,3408,3409,3410,3411,3412,3413,3414,3415,3416,3417,3418,3419,3420/1/3421,3422,3423,3424,3425,3426,3427,3428,3429,3430,3431,3432,3433,3434,3435,3436,3437,3438,3439,3440,3441,3442,3443,3444,3445,3446,3447,3448,3449,3450,3451,3452,3453,3454,3455,3456,3457,3458,3459,3460,3461,3462,3463,3464,3465,3466,3467,3468,3469,3470,3471,3472,3473,3474,3475,3476,3477,3478,3479,3480/1/3481,3482,3483,3484,3485,3486,3487,3488,3489,3490,3491,3492,3493,3494,3495,3496,3497,3498,3499,3500,3501,3502,3503,3504,3505,3506,3507,3508,3509,3510,3511,3512,3513,3514,3515,3516,3517,3518,3519,3520,3521,3522,3523,3524,3525,3526,3527,3528,3529,3530,3531,3532,3533,3534,3535,3536,3537,3538,3539,3540/1/3541,3542,3543,3544,3545,3546,3547,3548,3549,3550,3551,3552,3553,3554,3555,3556,3557,3558,3559,3560,3561,3562,3563,3564,3565,3566,3567,3568,3569,3570,3571,3572,3573,3574,3575,3576,3577,3578,3579,3580,3581,3582,3583,3584,3585,3586,3587,3588,3589,3590,3591,3592,3593,3594,3595,3596,3597,3598,3599,3600",
dataFormat:"RLE"
},{
name:"collision",width:60,height:60,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,dataCompressed:"1/1x60/3/1,0x58,1/2/1,0,1x11,0x46,1/2/1,0,1x2,0x7,1x2,0x46,1/4/1,0x58,1/1/1,0x54,13,1x4/1/1,0x55,13,0x2,1/1/1,0x56,13,0,1/1/1,0x57,13,1/6/1,0x58,1/1/1,0x34,1x4,35,0x19,1/1/1,0x34,1,0x2,35,0x20,1/1/1,0x14,1,0x19,1,0,35,0x3,2,0x17,1/1/1,0x12,1,0,1,0,1,0x17,1,35,0x3,2,1,0x17,1/1/1,0x13,1x3,0x18,35,0x3,2,0,1,0x17,1/1/1,0x11,1x7,0x19,2,0x2,1,0x17,1/1/1,0x13,1x3,0x20,2,1x4,0x17,1/1/1,0x12,1,0,1,0,1,0x41,1/1/1,0x14,1,0x43,1/7/1,0x58,1/1/1x2,0x57,1/1/1x2,0x23,1,0x33,1/1/1x2,0x21,1,0,1,0,1,0x31,1/1/1x2,0x22,1x3,0x32,1/1/1x2,0x20,1x7,0x30,1/1/1x2,0x9,13,1x4,0x8,1x3,0x32,1/1/1x2,0x10,13,0x2,1,0x7,1,0,1,0,1,0x31,1/1/1x2,0x11,13,0,1,0x9,1,0x33,1/1/1x2,0x12,13,1,0x43,1/1/1x2,0x13,13,0x43,1/1/1x2,0x57,1/11/1,0x58,1",
dataFormat:"RLE"
},{
name:"tile",width:60,height:60,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/tile2.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,dataCompressed:"1/0x51,1164,1165,1166,1167,1168,1165,1166,1167,1168/1/0x59,1228/1/0x56,1572,1573,0,1288/1/0x56,1632,1633,0,1348/1/0x2,1817,1818,1819,1820,1819,1820,1819,1820x2,1821,1822,0x46,1168/1/0x2,1877,1878,1879,1880,1879,1880,1879,1880x2,1881,1882,0x46,1228/1/0x2,1937,1938,1939,1940,0x4,1940,1941,1942,0x46,1288/1/0x2,1997,1998,1999,2000,0x4,2000,2001,2002,0x46,1168/1/0x59,1228/1/0x59,1288/1/0x59,1348/1/0x59,1408/1/0x55,1164,1165,1166,1167,1168/1/0x55,1224,1225,1226,1227,1228/1/0x55,1284,1285,1286,1287,1288/1/0x55,1344,1345,1346,1347,1348/1/0x55,1404,1405,1406,1407,1408/5/0x60/1/0x35,1158,1159,1160,1161,1162,0,1115,0x18/1/0x35,1218,1219,1220,1221,1222,0x20/1/0x12,1109,1110,1111,1112,1113,1114,1115,0x16,1278,1279,1280,1281,1526,1527,1528,0x18/1/0x12,1169,1170,1171,1172,1173,1174,1175,0x16,1338,1339,1340,1341,1586,1587,1588,0x18/1/0x12,1229,1230,1231,1232,1233,1234,1235,0x16,1398,1399,1644,1645,1646,1647,1648,0x18/1/0x12,1289,1290,1291,1292,1293,1294,1295,0x18,1704,1705,1706,1707,1708,0x18/1/0x12,1349,1350,1351,1352,1353,1354,1355,0x18,1764,1765,1766,1767,1768,0x18/1/0x12,1409,1410,1411,1412,1413,1414,1415,0x41/1/0x12,1469,1470,1471,1472,1473,1474,1475,0x41/7/0x60/1/1949,1950,0x58/1/2009,2010,0x20,1109,1110,1111,1112,1113,1114,1115,0x31/1/2069,2070,0x20,1169,1170,1171,1172,1173,1174,1175,0x31/1/2129,2130,0x20,1229,1230,1231,1232,1233,1234,1235,0x31/1/2189,2190,0x20,1289,1290,1291,1292,1293,1294,1295,0x31/1/2249,2250,0x9,1164,1165,1166,1167,1168,0x6,1349,1350,1351,1352,1353,1354,1355,0x31/1/2309,2310,0x9,1224,1225,1226,1227,1228,0x6,1409,1410,1411,1412,1413,1414,1415,0x31/1/2369,2370,0x9,1284,1285,1286,1287,1288,0x6,1469,1470,1471,1472,1473,1474,1475,0x31/1/2429,2430,0x9,1344,1345,1346,1347,1348,0x44/1/2489,2490,0x9,1404,1405,1406,1407,1408,0x44/1/2549,2550,0x58/11/0x60",
dataFormat:"RLE"
}]
};
LevelLevel8Resources=[new ig.Image("media/graphics/backgrounds/BG 1.png"),new ig.Image("media/graphics/backgrounds/tile2.png")]
});
ig.baked=!0;

ig.module("game.levels.level-9").requires("impact.image","game.entities.CPU","game.entities.obstacles-bar","game.entities.goal","game.entities.char","game.entities.cannon","game.entities.yarn").defines(function(){
LevelLevel9={
entities:[{
type:"EntityCPU",x:1056,y:140
},{
type:"EntityObstaclesBar",x:486,y:388,settings:{
verticle:1,angle:"Math.PI/2"
}
},{
type:"EntityObstaclesBar",x:486,y:612,settings:{
verticle:1,angle:"Math.PI/2"
}
},{
type:"EntityObstaclesBar",x:334,y:520,settings:{
verticle:1,angle:"Math.PI/2"
}
},
{
type:"EntityObstaclesBar",x:144,y:676
},{
type:"EntityObstaclesBar",x:256,y:676
},{
type:"EntityObstaclesBar",x:486,y:500,settings:{
verticle:1,angle:"Math.PI/2"
}
},{
type:"EntityObstaclesBar",x:192,y:860
},{
type:"EntityObstaclesBar",x:32,y:676
},{
type:"EntityGoal",x:528,y:84
},{
type:"EntityObstaclesBar",x:368,y:860
},{
type:"EntityObstaclesBar",x:486,y:724,settings:{
verticle:1,angle:"Math.PI/2"
}
},{
type:"EntityObstaclesBar",x:240,y:232
},{
type:"EntityChar",x:60,y:844
},{
type:"EntityCannon",x:66,y:852,settings:{
maxTurn:"Math.PI/4",
startingAngle:"Math.PI/4"
}
},{
type:"EntityCannon",x:146,y:395
},{
type:"EntityCannon",x:570,y:287,settings:{
startingAngle:"Math.PI"
}
},{
type:"EntityCannon",x:702,y:727
},{
type:"EntityCannon",x:774,y:139,settings:{
startingAngle:"-Math.PI/2"
}
},{
type:"EntityYarn",x:148,y:708
},{
type:"EntityYarn",x:404,y:252
},{
type:"EntityYarn",x:540,y:780
}],layer:[{
name:"background",width:60,height:60,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/BG 1.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,
foreground:!1,dataCompressed:"1/1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60/1/61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120/1/121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180/1/181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240/1/241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300/1/301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360/1/361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420/1/421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480/1/481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540/1/541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600/1/601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660/1/661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720/1/721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780/1/781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840/1/841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900/1/901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960/1/961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1000,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020/1/1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080/1/1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140/1/1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200/1/1201,1202,1203,1204,1205,1206,1207,1208,1209,1210,1211,1212,1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260/1/1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320/1/1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380/1/1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440/1/1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500/1/1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560/1/1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620/1/1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680/1/1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740/1/1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800/1/1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860/1/1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920/1/1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980/1/1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040/1/2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100/1/2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160/1/2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220/1/2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280/1/2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300,2301,2302,2303,2304,2305,2306,2307,2308,2309,2310,2311,2312,2313,2314,2315,2316,2317,2318,2319,2320,2321,2322,2323,2324,2325,2326,2327,2328,2329,2330,2331,2332,2333,2334,2335,2336,2337,2338,2339,2340/1/2341,2342,2343,2344,2345,2346,2347,2348,2349,2350,2351,2352,2353,2354,2355,2356,2357,2358,2359,2360,2361,2362,2363,2364,2365,2366,2367,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383,2384,2385,2386,2387,2388,2389,2390,2391,2392,2393,2394,2395,2396,2397,2398,2399,2400/1/2401,2402,2403,2404,2405,2406,2407,2408,2409,2410,2411,2412,2413,2414,2415,2416,2417,2418,2419,2420,2421,2422,2423,2424,2425,2426,2427,2428,2429,2430,2431,2432,2433,2434,2435,2436,2437,2438,2439,2440,2441,2442,2443,2444,2445,2446,2447,2448,2449,2450,2451,2452,2453,2454,2455,2456,2457,2458,2459,2460/1/2461,2462,2463,2464,2465,2466,2467,2468,2469,2470,2471,2472,2473,2474,2475,2476,2477,2478,2479,2480,2481,2482,2483,2484,2485,2486,2487,2488,2489,2490,2491,2492,2493,2494,2495,2496,2497,2498,2499,2500,2501,2502,2503,2504,2505,2506,2507,2508,2509,2510,2511,2512,2513,2514,2515,2516,2517,2518,2519,2520/1/2521,2522,2523,2524,2525,2526,2527,2528,2529,2530,2531,2532,2533,2534,2535,2536,2537,2538,2539,2540,2541,2542,2543,2544,2545,2546,2547,2548,2549,2550,2551,2552,2553,2554,2555,2556,2557,2558,2559,2560,2561,2562,2563,2564,2565,2566,2567,2568,2569,2570,2571,2572,2573,2574,2575,2576,2577,2578,2579,2580/1/2581,2582,2583,2584,2585,2586,2587,2588,2589,2590,2591,2592,2593,2594,2595,2596,2597,2598,2599,2600,2601,2602,2603,2604,2605,2606,2607,2608,2609,2610,2611,2612,2613,2614,2615,2616,2617,2618,2619,2620,2621,2622,2623,2624,2625,2626,2627,2628,2629,2630,2631,2632,2633,2634,2635,2636,2637,2638,2639,2640/1/2641,2642,2643,2644,2645,2646,2647,2648,2649,2650,2651,2652,2653,2654,2655,2656,2657,2658,2659,2660,2661,2662,2663,2664,2665,2666,2667,2668,2669,2670,2671,2672,2673,2674,2675,2676,2677,2678,2679,2680,2681,2682,2683,2684,2685,2686,2687,2688,2689,2690,2691,2692,2693,2694,2695,2696,2697,2698,2699,2700/1/2701,2702,2703,2704,2705,2706,2707,2708,2709,2710,2711,2712,2713,2714,2715,2716,2717,2718,2719,2720,2721,2722,2723,2724,2725,2726,2727,2728,2729,2730,2731,2732,2733,2734,2735,2736,2737,2738,2739,2740,2741,2742,2743,2744,2745,2746,2747,2748,2749,2750,2751,2752,2753,2754,2755,2756,2757,2758,2759,2760/1/2761,2762,2763,2764,2765,2766,2767,2768,2769,2770,2771,2772,2773,2774,2775,2776,2777,2778,2779,2780,2781,2782,2783,2784,2785,2786,2787,2788,2789,2790,2791,2792,2793,2794,2795,2796,2797,2798,2799,2800,2801,2802,2803,2804,2805,2806,2807,2808,2809,2810,2811,2812,2813,2814,2815,2816,2817,2818,2819,2820/1/2821,2822,2823,2824,2825,2826,2827,2828,2829,2830,2831,2832,2833,2834,2835,2836,2837,2838,2839,2840,2841,2842,2843,2844,2845,2846,2847,2848,2849,2850,2851,2852,2853,2854,2855,2856,2857,2858,2859,2860,2861,2862,2863,2864,2865,2866,2867,2868,2869,2870,2871,2872,2873,2874,2875,2876,2877,2878,2879,2880/1/2881,2882,2883,2884,2885,2886,2887,2888,2889,2890,2891,2892,2893,2894,2895,2896,2897,2898,2899,2900,2901,2902,2903,2904,2905,2906,2907,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940/1/2941,2942,2943,2944,2945,2946,2947,2948,2949,2950,2951,2952,2953,2954,2955,2956,2957,2958,2959,2960,2961,2962,2963,2964,2965,2966,2967,2968,2969,2970,2971,2972,2973,2974,2975,2976,2977,2978,2979,2980,2981,2982,2983,2984,2985,2986,2987,2988,2989,2990,2991,2992,2993,2994,2995,2996,2997,2998,2999,3000/1/3001,3002,3003,3004,3005,3006,3007,3008,3009,3010,3011,3012,3013,3014,3015,3016,3017,3018,3019,3020,3021,3022,3023,3024,3025,3026,3027,3028,3029,3030,3031,3032,3033,3034,3035,3036,3037,3038,3039,3040,3041,3042,3043,3044,3045,3046,3047,3048,3049,3050,3051,3052,3053,3054,3055,3056,3057,3058,3059,3060/1/3061,3062,3063,3064,3065,3066,3067,3068,3069,3070,3071,3072,3073,3074,3075,3076,3077,3078,3079,3080,3081,3082,3083,3084,3085,3086,3087,3088,3089,3090,3091,3092,3093,3094,3095,3096,3097,3098,3099,3100,3101,3102,3103,3104,3105,3106,3107,3108,3109,3110,3111,3112,3113,3114,3115,3116,3117,3118,3119,3120/1/3121,3122,3123,3124,3125,3126,3127,3128,3129,3130,3131,3132,3133,3134,3135,3136,3137,3138,3139,3140,3141,3142,3143,3144,3145,3146,3147,3148,3149,3150,3151,3152,3153,3154,3155,3156,3157,3158,3159,3160,3161,3162,3163,3164,3165,3166,3167,3168,3169,3170,3171,3172,3173,3174,3175,3176,3177,3178,3179,3180/1/3181,3182,3183,3184,3185,3186,3187,3188,3189,3190,3191,3192,3193,3194,3195,3196,3197,3198,3199,3200,3201,3202,3203,3204,3205,3206,3207,3208,3209,3210,3211,3212,3213,3214,3215,3216,3217,3218,3219,3220,3221,3222,3223,3224,3225,3226,3227,3228,3229,3230,3231,3232,3233,3234,3235,3236,3237,3238,3239,3240/1/3241,3242,3243,3244,3245,3246,3247,3248,3249,3250,3251,3252,3253,3254,3255,3256,3257,3258,3259,3260,3261,3262,3263,3264,3265,3266,3267,3268,3269,3270,3271,3272,3273,3274,3275,3276,3277,3278,3279,3280,3281,3282,3283,3284,3285,3286,3287,3288,3289,3290,3291,3292,3293,3294,3295,3296,3297,3298,3299,3300/1/3301,3302,3303,3304,3305,3306,3307,3308,3309,3310,3311,3312,3313,3314,3315,3316,3317,3318,3319,3320,3321,3322,3323,3324,3325,3326,3327,3328,3329,3330,3331,3332,3333,3334,3335,3336,3337,3338,3339,3340,3341,3342,3343,3344,3345,3346,3347,3348,3349,3350,3351,3352,3353,3354,3355,3356,3357,3358,3359,3360/1/3361,3362,3363,3364,3365,3366,3367,3368,3369,3370,3371,3372,3373,3374,3375,3376,3377,3378,3379,3380,3381,3382,3383,3384,3385,3386,3387,3388,3389,3390,3391,3392,3393,3394,3395,3396,3397,3398,3399,3400,3401,3402,3403,3404,3405,3406,3407,3408,3409,3410,3411,3412,3413,3414,3415,3416,3417,3418,3419,3420/1/3421,3422,3423,3424,3425,3426,3427,3428,3429,3430,3431,3432,3433,3434,3435,3436,3437,3438,3439,3440,3441,3442,3443,3444,3445,3446,3447,3448,3449,3450,3451,3452,3453,3454,3455,3456,3457,3458,3459,3460,3461,3462,3463,3464,3465,3466,3467,3468,3469,3470,3471,3472,3473,3474,3475,3476,3477,3478,3479,3480/1/3481,3482,3483,3484,3485,3486,3487,3488,3489,3490,3491,3492,3493,3494,3495,3496,3497,3498,3499,3500,3501,3502,3503,3504,3505,3506,3507,3508,3509,3510,3511,3512,3513,3514,3515,3516,3517,3518,3519,3520,3521,3522,3523,3524,3525,3526,3527,3528,3529,3530,3531,3532,3533,3534,3535,3536,3537,3538,3539,3540/1/3541,3542,3543,3544,3545,3546,3547,3548,3549,3550,3551,3552,3553,3554,3555,3556,3557,3558,3559,3560,3561,3562,3563,3564,3565,3566,3567,3568,3569,3570,3571,3572,3573,3574,3575,3576,3577,3578,3579,3580,3581,3582,3583,3584,3585,3586,3587,3588,3589,3590,3591,3592,3593,3594,3595,3596,3597,3598,3599,3600",
dataFormat:"RLE"
},{
name:"collision",width:60,height:60,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,dataCompressed:"2/1x60/6/1x2,0x56,1x2/2/1x2,0x30,1x7,0x19,1x2/7/1x2,0x38,1x2,0x16,1x2/1/1x2,0x22,13,1x4,0x11,1x2,0x16,1x2/1/1x2,0x23,13x2,0,1,0x11,1x2,0x16,1x2/1/1x2,0x24,13,0,1,0x11,1x2,0x16,1x2/1/1x2,0x25,13,1,0x11,1x2,0x16,1x2/1/1x2,0x26,13,0x11,1x2,0x16,1x2/4/1x2,0x38,1x2,0x16,1x2/1/1x2,0x56,1x2/17/1x2,0x35,1x2,0x19,1x2/8/1x2,0x56,1x2/2/1x2,0x29,1x29/5/1x2,0x56,1x2/1/1,0x57,1x2",
dataFormat:"RLE"
},{
name:"tile",width:60,height:60,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/tile2.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,dataCompressed:"1/1949,1950,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1770,1771,1772/1/2009,2010,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1830,1831,1832/1/2069,2070,0x56,2069,2070/1/2129,2130,0x56,2129,2130/1/2189,2190,0x56,2189,2190/1/2249,2250,0x56,2249,2250/1/2309,2310,0x56,2309,2310/1/2369,2370,0x56,2369,2370/1/2429,2430,0x30,1590,1591,1592,1593,1594,1595,1596,0x19,2429,2430/1/2489,2490,0x30,1650,1651,1652,1653,1654,1655,1656,0x19,2489,2490/1/2549,2550,0x38,1952,1953,0x16,2549,2550/1/2309,2310,0x38,2012,2013,0x16,2309,2310/1/2369,2370,0x38,2072,2073,0x16,2369,2370/1/2429,2430,0x38,2132,2133,0x16,2429,2430/1/2489,2490,0x38,2192,2193,0x16,2489,2490/1/2549,2550,0x38,2252,2253,0x16,2549,2550/1/1949,1950,0x38,2312,2313,0x16,1949,1950/1/2009,2010,0x22,1164,1165,1166,1167,1168,0x11,2372,2373,0x16,2009,2010/1/2069,2070,0x22,1224,1225,1226,1227,1228,0x11,1952,1953,0x16,2069,2070/1/2129,2130,0x22,1284,1285,1286,1287,1288,0x11,2012,2013,0x16,2129,2130/1/2189,2190,0x22,1344,1345,1346,1347,1348,0x11,2072,2073,0x16,2189,2190/1/2249,2250,0x22,1404,1405,1406,1407,1408,0x11,2132,2133,0x16,2249,2250/1/2309,2310,0x23,137,138,139,140,0x11,2192,2193,0x16,2309,2310/1/2369,2370,0x38,2252,2253,0x16,2369,2370/1/2429,2430,0x38,2312,2313,0x16,2429,2430/1/2489,2490,0x38,2372,2373,0x16,2489,2490/1/2549,2550,0x56,2549,2550/1/1949,1950,0x35,1949,1950,295,296,0x17,1949,1950/1/2009,2010,0x35,2009,2010,0,322,0x17,2009,2010/1/2069,2070,0x35,2069,2070,0x19,2069,2070/1/2129,2130,0x35,2129,2130,0x2,83,0x16,2129,2130/1/2189,2190,0x35,2189,2190,0x2,109,0x16,2189,2190/1/2249,2250,0x35,2249,2250,0x2,135,0x16,2249,2250/1/2309,2310,0x35,2309,2310,0x2,161,0x16,2309,2310/1/2369,2370,0x35,2369,2370,0x2,187,0x16,2369,2370/1/2429,2430,0x35,2429,2430,0x19,2429,2430/1/2489,2490,0x35,1949,1950,0x19,2489,2490/1/2549,2550,0x35,2009,2010,0x19,2549,2550/1/1949,1950,0x35,2069,2070,0x19,1949,1950/1/2009,2010,0x35,2129,2130,0x19,2009,2010/1/2069,2070,0x35,2369,2370,0,322,0x17,2069,2070/1/2129,2130,0x35,2429,2430,0x19,2129,2130/1/2189,2190,0x35,2489,2490,0x19,2189,2190/1/2249,2250,0x35,2549,2550,295,0x18,2249,2250/1/2309,2310,0x38,322,0x17,2309,2310/1/2369,2370,0x56,2369,2370/1/2429,2430,0x56,2429,2430/1/2489,2490,0x56,2489,2490/1/2549,2550,0x56,2549,2550/1/1949,1950,0x56,1949,1950/1/2009,2010,0x56,2009,2010/1/2069,2070,0x56,2069,2070/1/2129,2130,0x29,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1770,1771,1772,1773,1774,1775,1776,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780/1/2189,2190,0x29,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1830,1831,1832,1833,1834,1835,1836,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840/1/2249,2250,0x56,2249,2250/1/2309,2310,0x56,2309,2310/1/2369,2370,0x56,2369,2370/1/2429,2430,0x56,2429,2430/1/2489,2490,0x56,2489,2490/1/2549,2550,0x56,2549,2550",
dataFormat:"RLE"
}]
};
LevelLevel9Resources=[new ig.Image("media/graphics/backgrounds/BG 1.png"),new ig.Image("media/graphics/backgrounds/tile2.png")]
});
ig.baked=!0;

ig.module("game.levels.level-10").requires("impact.image","game.entities.CPU","game.entities.goal","game.entities.char","game.entities.cannon","game.entities.yarn").defines(function(){
LevelLevel10={
entities:[{
type:"EntityCPU",x:-132,y:208
},{
type:"EntityGoal",x:512,y:820
},{
type:"EntityChar",x:367,y:852
},{
type:"EntityCannon",x:132,y:374
},{
type:"EntityCannon",x:464,y:183,settings:{
startingAngle:"Math.PI/2",maxTurn:0
}
},{
type:"EntityCannon",x:368,y:855
},{
type:"EntityYarn",x:196,y:336
},{
type:"EntityYarn",
x:300,y:744
},{
type:"EntityYarn",x:684,y:228
}],layer:[{
name:"background",width:60,height:60,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/BG 1.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,dataCompressed:"1/1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60/1/61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120/1/121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180/1/181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240/1/241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300/1/301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360/1/361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420/1/421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480/1/481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540/1/541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600/1/601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660/1/661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720/1/721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780/1/781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840/1/841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900/1/901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960/1/961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1000,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020/1/1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080/1/1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140/1/1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200/1/1201,1202,1203,1204,1205,1206,1207,1208,1209,1210,1211,1212,1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260/1/1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320/1/1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380/1/1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440/1/1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500/1/1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560/1/1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620/1/1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680/1/1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740/1/1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800/1/1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860/1/1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920/1/1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980/1/1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040/1/2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100/1/2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160/1/2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220/1/2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280/1/2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300,2301,2302,2303,2304,2305,2306,2307,2308,2309,2310,2311,2312,2313,2314,2315,2316,2317,2318,2319,2320,2321,2322,2323,2324,2325,2326,2327,2328,2329,2330,2331,2332,2333,2334,2335,2336,2337,2338,2339,2340/1/2341,2342,2343,2344,2345,2346,2347,2348,2349,2350,2351,2352,2353,2354,2355,2356,2357,2358,2359,2360,2361,2362,2363,2364,2365,2366,2367,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383,2384,2385,2386,2387,2388,2389,2390,2391,2392,2393,2394,2395,2396,2397,2398,2399,2400/1/2401,2402,2403,2404,2405,2406,2407,2408,2409,2410,2411,2412,2413,2414,2415,2416,2417,2418,2419,2420,2421,2422,2423,2424,2425,2426,2427,2428,2429,2430,2431,2432,2433,2434,2435,2436,2437,2438,2439,2440,2441,2442,2443,2444,2445,2446,2447,2448,2449,2450,2451,2452,2453,2454,2455,2456,2457,2458,2459,2460/1/2461,2462,2463,2464,2465,2466,2467,2468,2469,2470,2471,2472,2473,2474,2475,2476,2477,2478,2479,2480,2481,2482,2483,2484,2485,2486,2487,2488,2489,2490,2491,2492,2493,2494,2495,2496,2497,2498,2499,2500,2501,2502,2503,2504,2505,2506,2507,2508,2509,2510,2511,2512,2513,2514,2515,2516,2517,2518,2519,2520/1/2521,2522,2523,2524,2525,2526,2527,2528,2529,2530,2531,2532,2533,2534,2535,2536,2537,2538,2539,2540,2541,2542,2543,2544,2545,2546,2547,2548,2549,2550,2551,2552,2553,2554,2555,2556,2557,2558,2559,2560,2561,2562,2563,2564,2565,2566,2567,2568,2569,2570,2571,2572,2573,2574,2575,2576,2577,2578,2579,2580/1/2581,2582,2583,2584,2585,2586,2587,2588,2589,2590,2591,2592,2593,2594,2595,2596,2597,2598,2599,2600,2601,2602,2603,2604,2605,2606,2607,2608,2609,2610,2611,2612,2613,2614,2615,2616,2617,2618,2619,2620,2621,2622,2623,2624,2625,2626,2627,2628,2629,2630,2631,2632,2633,2634,2635,2636,2637,2638,2639,2640/1/2641,2642,2643,2644,2645,2646,2647,2648,2649,2650,2651,2652,2653,2654,2655,2656,2657,2658,2659,2660,2661,2662,2663,2664,2665,2666,2667,2668,2669,2670,2671,2672,2673,2674,2675,2676,2677,2678,2679,2680,2681,2682,2683,2684,2685,2686,2687,2688,2689,2690,2691,2692,2693,2694,2695,2696,2697,2698,2699,2700/1/2701,2702,2703,2704,2705,2706,2707,2708,2709,2710,2711,2712,2713,2714,2715,2716,2717,2718,2719,2720,2721,2722,2723,2724,2725,2726,2727,2728,2729,2730,2731,2732,2733,2734,2735,2736,2737,2738,2739,2740,2741,2742,2743,2744,2745,2746,2747,2748,2749,2750,2751,2752,2753,2754,2755,2756,2757,2758,2759,2760/1/2761,2762,2763,2764,2765,2766,2767,2768,2769,2770,2771,2772,2773,2774,2775,2776,2777,2778,2779,2780,2781,2782,2783,2784,2785,2786,2787,2788,2789,2790,2791,2792,2793,2794,2795,2796,2797,2798,2799,2800,2801,2802,2803,2804,2805,2806,2807,2808,2809,2810,2811,2812,2813,2814,2815,2816,2817,2818,2819,2820/1/2821,2822,2823,2824,2825,2826,2827,2828,2829,2830,2831,2832,2833,2834,2835,2836,2837,2838,2839,2840,2841,2842,2843,2844,2845,2846,2847,2848,2849,2850,2851,2852,2853,2854,2855,2856,2857,2858,2859,2860,2861,2862,2863,2864,2865,2866,2867,2868,2869,2870,2871,2872,2873,2874,2875,2876,2877,2878,2879,2880/1/2881,2882,2883,2884,2885,2886,2887,2888,2889,2890,2891,2892,2893,2894,2895,2896,2897,2898,2899,2900,2901,2902,2903,2904,2905,2906,2907,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940/1/2941,2942,2943,2944,2945,2946,2947,2948,2949,2950,2951,2952,2953,2954,2955,2956,2957,2958,2959,2960,2961,2962,2963,2964,2965,2966,2967,2968,2969,2970,2971,2972,2973,2974,2975,2976,2977,2978,2979,2980,2981,2982,2983,2984,2985,2986,2987,2988,2989,2990,2991,2992,2993,2994,2995,2996,2997,2998,2999,3000/1/3001,3002,3003,3004,3005,3006,3007,3008,3009,3010,3011,3012,3013,3014,3015,3016,3017,3018,3019,3020,3021,3022,3023,3024,3025,3026,3027,3028,3029,3030,3031,3032,3033,3034,3035,3036,3037,3038,3039,3040,3041,3042,3043,3044,3045,3046,3047,3048,3049,3050,3051,3052,3053,3054,3055,3056,3057,3058,3059,3060/1/3061,3062,3063,3064,3065,3066,3067,3068,3069,3070,3071,3072,3073,3074,3075,3076,3077,3078,3079,3080,3081,3082,3083,3084,3085,3086,3087,3088,3089,3090,3091,3092,3093,3094,3095,3096,3097,3098,3099,3100,3101,3102,3103,3104,3105,3106,3107,3108,3109,3110,3111,3112,3113,3114,3115,3116,3117,3118,3119,3120/1/3121,3122,3123,3124,3125,3126,3127,3128,3129,3130,3131,3132,3133,3134,3135,3136,3137,3138,3139,3140,3141,3142,3143,3144,3145,3146,3147,3148,3149,3150,3151,3152,3153,3154,3155,3156,3157,3158,3159,3160,3161,3162,3163,3164,3165,3166,3167,3168,3169,3170,3171,3172,3173,3174,3175,3176,3177,3178,3179,3180/1/3181,3182,3183,3184,3185,3186,3187,3188,3189,3190,3191,3192,3193,3194,3195,3196,3197,3198,3199,3200,3201,3202,3203,3204,3205,3206,3207,3208,3209,3210,3211,3212,3213,3214,3215,3216,3217,3218,3219,3220,3221,3222,3223,3224,3225,3226,3227,3228,3229,3230,3231,3232,3233,3234,3235,3236,3237,3238,3239,3240/1/3241,3242,3243,3244,3245,3246,3247,3248,3249,3250,3251,3252,3253,3254,3255,3256,3257,3258,3259,3260,3261,3262,3263,3264,3265,3266,3267,3268,3269,3270,3271,3272,3273,3274,3275,3276,3277,3278,3279,3280,3281,3282,3283,3284,3285,3286,3287,3288,3289,3290,3291,3292,3293,3294,3295,3296,3297,3298,3299,3300/1/3301,3302,3303,3304,3305,3306,3307,3308,3309,3310,3311,3312,3313,3314,3315,3316,3317,3318,3319,3320,3321,3322,3323,3324,3325,3326,3327,3328,3329,3330,3331,3332,3333,3334,3335,3336,3337,3338,3339,3340,3341,3342,3343,3344,3345,3346,3347,3348,3349,3350,3351,3352,3353,3354,3355,3356,3357,3358,3359,3360/1/3361,3362,3363,3364,3365,3366,3367,3368,3369,3370,3371,3372,3373,3374,3375,3376,3377,3378,3379,3380,3381,3382,3383,3384,3385,3386,3387,3388,3389,3390,3391,3392,3393,3394,3395,3396,3397,3398,3399,3400,3401,3402,3403,3404,3405,3406,3407,3408,3409,3410,3411,3412,3413,3414,3415,3416,3417,3418,3419,3420/1/3421,3422,3423,3424,3425,3426,3427,3428,3429,3430,3431,3432,3433,3434,3435,3436,3437,3438,3439,3440,3441,3442,3443,3444,3445,3446,3447,3448,3449,3450,3451,3452,3453,3454,3455,3456,3457,3458,3459,3460,3461,3462,3463,3464,3465,3466,3467,3468,3469,3470,3471,3472,3473,3474,3475,3476,3477,3478,3479,3480/1/3481,3482,3483,3484,3485,3486,3487,3488,3489,3490,3491,3492,3493,3494,3495,3496,3497,3498,3499,3500,3501,3502,3503,3504,3505,3506,3507,3508,3509,3510,3511,3512,3513,3514,3515,3516,3517,3518,3519,3520,3521,3522,3523,3524,3525,3526,3527,3528,3529,3530,3531,3532,3533,3534,3535,3536,3537,3538,3539,3540/1/3541,3542,3543,3544,3545,3546,3547,3548,3549,3550,3551,3552,3553,3554,3555,3556,3557,3558,3559,3560,3561,3562,3563,3564,3565,3566,3567,3568,3569,3570,3571,3572,3573,3574,3575,3576,3577,3578,3579,3580,3581,3582,3583,3584,3585,3586,3587,3588,3589,3590,3591,3592,3593,3594,3595,3596,3597,3598,3599,3600",
dataFormat:"RLE"
},{
name:"collision",width:60,height:60,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,dataCompressed:"1/0,1,0x27,1x2,0x27,1,0/1/0,1x58,0/9/0,1,0x27,1x2,0x27,1,0/4/0,1,0x56,1,0/39/0,1,0x27,1x2,0x27,1,0/1/0,1,0x27,1x9,0x20,1,0/5/0,1,0x27,1x2,0x27,1,0",dataFormat:"RLE"
},{
name:"tile",width:60,height:60,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/tile2.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,
foreground:!1,dataCompressed:"1/1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1770,1771,1772,1773,1774/1/1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1830,1831,1832,1833,1834/1/2429,2430,0x27,2429,2430,0x27,2429,2430/1/2489,2490,0x27,2489,2490,0x27,2489,2490/1/2549,2550,0x27,2549,2550,0x27,2549,2550/1/1949,1950,0x27,1949,1950,0x27,1949,1950/1/2009,2010,0x27,2009,2010,0x27,2009,2010/1/2069,2070,0x27,2069,2070,0x27,2069,2070/1/2129,2130,0x27,2129,2130,0x27,2129,2130/1/2189,2190,0x27,2189,2190,0x27,2189,2190/1/2249,2250,0x27,2249,2250,0x27,2249,2250/1/2309,2310,0x56,2309,2310/1/2369,2370,0x56,2369,2370/1/2429,2430,0x56,2429,2430/1/2489,2490,0x27,2489,2490,0x27,2489,2490/1/2549,2550,0x27,2549,2550,0x27,2549,2550/1/1949,1950,0x27,1949,1950,0x27,1949,1950/1/2009,2010,0x27,2009,2010,0x27,2009,2010/1/2069,2070,0x27,2069,2070,0x27,2069,2070/1/2129,2130,0x27,2129,2130,0x27,2129,2130/1/2189,2190,0x27,2189,2190,0x27,2189,2190/1/2249,2250,0x27,2249,2250,0x27,2249,2250/1/2309,2310,0x27,2309,2310,0x27,2309,2310/1/2369,2370,0x27,2369,2370,0x27,2369,2370/1/2429,2430,0x27,2429,2430,0x27,2429,2430/1/2489,2490,0x27,2489,2490,0x27,2489,2490/1/2549,2550,0x27,2549,2550,0x27,2549,2550/1/1949,1950,0x27,1949,1950,0x27,1949,1950/1/2009,2010,0x27,2009,2010,0x27,2009,2010/1/2069,2070,0x27,2069,2070,0x27,2069,2070/1/2129,2130,0x27,2129,2130,0x27,2129,2130/1/2189,2190,0x27,2189,2190,0x27,2189,2190/1/2249,2250,0x27,2249,2250,0x27,2249,2250/1/2309,2310,0x27,2309,2310,0x27,2309,2310/1/2369,2370,0x27,2369,2370,0x27,2369,2370/1/2429,2430,0x27,2429,2430,0x27,2429,2430/1/2489,2490,0x27,2489,2490,0x27,2489,2490/1/2549,2550,0x27,2549,2550,0x27,2549,2550/1/1949,1950,0x27,1949,1950,0x27,1949,1950/1/2009,2010,0x27,2009,2010,0x27,2009,2010/1/2069,2070,0x27,2069,2070,0x27,2069,2070/1/2129,2130,0x27,2129,2130,0x27,2129,2130/1/2189,2190,0x27,2189,2190,0x27,2189,2190/1/2249,2250,0x27,2249,2250,0x27,2249,2250/1/2309,2310,0x27,2309,2310,0x27,2309,2310/1/2369,2370,0x27,2369,2370,0x27,2369,2370/1/2429,2430,0x27,2429,2430,0x27,2429,2430/1/2489,2490,0x27,2489,2490,0x27,2489,2490/1/2549,2550,0x27,2549,2550,0x27,2549,2550/1/1949,1950,0x27,1949,1950,0x27,1949,1950/1/2009,2010,0x27,2009,2010,0x27,2009,2010/1/2069,2070,0x27,2069,2070,0x27,2069,2070/1/2129,2130,0x27,2129,2130,0x27,2129,2130/1/2189,2190,0x27,2189,2190,0x27,2189,2190/1/2249,2250,0x27,2249,2250,1590,1591,1592,1593,1594,1595,1596,0x20,2249,2250/1/2309,2310,0x27,2309,2310,1650,1651,1652,1653,1654,1655,1656,0x20,2309,2310/1/2369,2370,0x27,2369,2370,0x27,2369,2370/1/2429,2430,0x27,2429,2430,0x27,2429,2430/1/2489,2490,0x27,2489,2490,0x27,2489,2490/1/2549,2550,0x27,2549,2550,0x27,2549,2550",
dataFormat:"RLE"
}]
};
LevelLevel10Resources=[new ig.Image("media/graphics/backgrounds/BG 1.png"),new ig.Image("media/graphics/backgrounds/tile2.png")]
});
ig.baked=!0;

ig.module("game.entities.obstacles-gate").requires("game.entities.obstacles").defines(function(){
EntityObstaclesGate=EntityObstacles.extend({
size:{
x:100,y:20
},offset:{
x:30,y:10
},animSheet:new ig.AnimationSheet("media/graphics/sprites/electric-shorter.png",160,38),isClosed:!1,closeTime:3,closeDuration:5,levelEnd:!1,init:function(a,b,c){
this.parent(a,b,c);
this.addAnim("idle",1,[6],!0);
this.addAnim("on",0.05,[0,1,2,3,4,5]);
c.verticle&&(this.size={
x:20,y:100
},this.offset.x=-this.size.x-10,this.offset.y=
30,this.pivot=this.currentAnim.pivot={
x:0,y:0
});
this.currentAnim&&(this.currentAnim.angle=this.angle,this.flip&&(this.currentAnim.flip.y=!0));
c.closeTime&&(this.closeTime=eval(c.closeTime));
c.closeDuration&&(this.closeDuration=eval(c.closeDuration));
this.closeTimer=new ig.Timer(this.closeTime)
},check:function(a){
"bullet"==a.name&&this.isClosed&&!this.levelEnd&&(this.levelEnd=!0,ig.game.getEntitiesByType(EntityChar)[0].shocking(),this.restartTimer=new ig.Timer(1.5))
},changeAnim:function(a){
this.currentAnim=
this.anims[a];
this.currentAnim.pivot=this.pivot;
this.currentAnim.angle=this.angle;
this.flip&&(this.currentAnim.flip.y=!0)
},update:function(){
this.parent();
this.closeTimer&&0<this.closeTimer.delta()&&(this.closeTimer=null,this.isClosed=!0,this.changeAnim("on"),this.closeDurationTimer=new ig.Timer(this.closeDuration));
this.closeDurationTimer&&0<this.closeDurationTimer.delta()&&(this.closeDurationTimer=null,this.isClosed=!1,this.currentAnim=this.anims.idle,this.closeTimer=new ig.Timer(this.closeTime));

this.restartTimer&&0<this.restartTimer.delta()&&(this.restartTimer=null,ig.game.getEntitiesByType(EntityCPU)[0].restartLevel())
}
})
});
ig.baked=!0;

ig.module("game.levels.level-11").requires("impact.image","game.entities.CPU","game.entities.obstacles-gate","game.entities.goal","game.entities.char","game.entities.yarn","game.entities.cannon").defines(function(){
LevelLevel11={
entities:[{
type:"EntityCPU",x:-132,y:208
},{
type:"EntityObstaclesGate",x:470,y:158,settings:{
verticle:11,angle:"Math.PI/2"
}
},{
type:"EntityObstaclesGate",x:246,y:438
},{
type:"EntityGoal",x:512,y:824
},{
type:"EntityChar",x:411,y:848
},{
type:"EntityYarn",x:84,y:772
},{
type:"EntityYarn",
x:68,y:824
},{
type:"EntityCannon",x:276,y:531,settings:{
goround:1
}
},{
type:"EntityCannon",x:148,y:167,settings:{
goround:1
}
},{
type:"EntityYarn",x:60,y:784
},{
type:"EntityCannon",x:368,y:191,settings:{
startingAngle:"Math.PI/2"
}
},{
type:"EntityYarn",x:36,y:272
},{
type:"EntityCannon",x:412,y:843,settings:{
startingAngle:"-Math.PI/4",maxTurn:"Math.PI/4"
}
},{
type:"EntityYarn",x:508,y:196
},{
type:"EntityYarn",x:100,y:784
},{
type:"EntityYarn",x:84,y:804
},{
type:"EntityYarn",x:44,y:788
},{
type:"EntityYarn",x:52,y:812
},
{
type:"EntityYarn",x:348,y:716
},{
type:"EntityYarn",x:88,y:836
},{
type:"EntityYarn",x:96,y:820
},{
type:"EntityYarn",x:40,y:836
}],layer:[{
name:"background",width:60,height:60,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/BG 1.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,dataCompressed:"1/1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60/1/61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120/1/121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180/1/181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240/1/241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300/1/301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360/1/361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420/1/421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480/1/481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540/1/541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600/1/601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660/1/661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720/1/721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780/1/781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840/1/841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900/1/901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960/1/961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1000,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020/1/1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080/1/1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140/1/1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200/1/1201,1202,1203,1204,1205,1206,1207,1208,1209,1210,1211,1212,1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260/1/1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320/1/1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380/1/1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440/1/1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500/1/1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560/1/1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620/1/1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680/1/1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740/1/1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800/1/1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860/1/1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920/1/1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980/1/1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040/1/2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100/1/2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160/1/2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220/1/2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280/1/2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300,2301,2302,2303,2304,2305,2306,2307,2308,2309,2310,2311,2312,2313,2314,2315,2316,2317,2318,2319,2320,2321,2322,2323,2324,2325,2326,2327,2328,2329,2330,2331,2332,2333,2334,2335,2336,2337,2338,2339,2340/1/2341,2342,2343,2344,2345,2346,2347,2348,2349,2350,2351,2352,2353,2354,2355,2356,2357,2358,2359,2360,2361,2362,2363,2364,2365,2366,2367,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383,2384,2385,2386,2387,2388,2389,2390,2391,2392,2393,2394,2395,2396,2397,2398,2399,2400/1/2401,2402,2403,2404,2405,2406,2407,2408,2409,2410,2411,2412,2413,2414,2415,2416,2417,2418,2419,2420,2421,2422,2423,2424,2425,2426,2427,2428,2429,2430,2431,2432,2433,2434,2435,2436,2437,2438,2439,2440,2441,2442,2443,2444,2445,2446,2447,2448,2449,2450,2451,2452,2453,2454,2455,2456,2457,2458,2459,2460/1/2461,2462,2463,2464,2465,2466,2467,2468,2469,2470,2471,2472,2473,2474,2475,2476,2477,2478,2479,2480,2481,2482,2483,2484,2485,2486,2487,2488,2489,2490,2491,2492,2493,2494,2495,2496,2497,2498,2499,2500,2501,2502,2503,2504,2505,2506,2507,2508,2509,2510,2511,2512,2513,2514,2515,2516,2517,2518,2519,2520/1/2521,2522,2523,2524,2525,2526,2527,2528,2529,2530,2531,2532,2533,2534,2535,2536,2537,2538,2539,2540,2541,2542,2543,2544,2545,2546,2547,2548,2549,2550,2551,2552,2553,2554,2555,2556,2557,2558,2559,2560,2561,2562,2563,2564,2565,2566,2567,2568,2569,2570,2571,2572,2573,2574,2575,2576,2577,2578,2579,2580/1/2581,2582,2583,2584,2585,2586,2587,2588,2589,2590,2591,2592,2593,2594,2595,2596,2597,2598,2599,2600,2601,2602,2603,2604,2605,2606,2607,2608,2609,2610,2611,2612,2613,2614,2615,2616,2617,2618,2619,2620,2621,2622,2623,2624,2625,2626,2627,2628,2629,2630,2631,2632,2633,2634,2635,2636,2637,2638,2639,2640/1/2641,2642,2643,2644,2645,2646,2647,2648,2649,2650,2651,2652,2653,2654,2655,2656,2657,2658,2659,2660,2661,2662,2663,2664,2665,2666,2667,2668,2669,2670,2671,2672,2673,2674,2675,2676,2677,2678,2679,2680,2681,2682,2683,2684,2685,2686,2687,2688,2689,2690,2691,2692,2693,2694,2695,2696,2697,2698,2699,2700/1/2701,2702,2703,2704,2705,2706,2707,2708,2709,2710,2711,2712,2713,2714,2715,2716,2717,2718,2719,2720,2721,2722,2723,2724,2725,2726,2727,2728,2729,2730,2731,2732,2733,2734,2735,2736,2737,2738,2739,2740,2741,2742,2743,2744,2745,2746,2747,2748,2749,2750,2751,2752,2753,2754,2755,2756,2757,2758,2759,2760/1/2761,2762,2763,2764,2765,2766,2767,2768,2769,2770,2771,2772,2773,2774,2775,2776,2777,2778,2779,2780,2781,2782,2783,2784,2785,2786,2787,2788,2789,2790,2791,2792,2793,2794,2795,2796,2797,2798,2799,2800,2801,2802,2803,2804,2805,2806,2807,2808,2809,2810,2811,2812,2813,2814,2815,2816,2817,2818,2819,2820/1/2821,2822,2823,2824,2825,2826,2827,2828,2829,2830,2831,2832,2833,2834,2835,2836,2837,2838,2839,2840,2841,2842,2843,2844,2845,2846,2847,2848,2849,2850,2851,2852,2853,2854,2855,2856,2857,2858,2859,2860,2861,2862,2863,2864,2865,2866,2867,2868,2869,2870,2871,2872,2873,2874,2875,2876,2877,2878,2879,2880/1/2881,2882,2883,2884,2885,2886,2887,2888,2889,2890,2891,2892,2893,2894,2895,2896,2897,2898,2899,2900,2901,2902,2903,2904,2905,2906,2907,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940/1/2941,2942,2943,2944,2945,2946,2947,2948,2949,2950,2951,2952,2953,2954,2955,2956,2957,2958,2959,2960,2961,2962,2963,2964,2965,2966,2967,2968,2969,2970,2971,2972,2973,2974,2975,2976,2977,2978,2979,2980,2981,2982,2983,2984,2985,2986,2987,2988,2989,2990,2991,2992,2993,2994,2995,2996,2997,2998,2999,3000/1/3001,3002,3003,3004,3005,3006,3007,3008,3009,3010,3011,3012,3013,3014,3015,3016,3017,3018,3019,3020,3021,3022,3023,3024,3025,3026,3027,3028,3029,3030,3031,3032,3033,3034,3035,3036,3037,3038,3039,3040,3041,3042,3043,3044,3045,3046,3047,3048,3049,3050,3051,3052,3053,3054,3055,3056,3057,3058,3059,3060/1/3061,3062,3063,3064,3065,3066,3067,3068,3069,3070,3071,3072,3073,3074,3075,3076,3077,3078,3079,3080,3081,3082,3083,3084,3085,3086,3087,3088,3089,3090,3091,3092,3093,3094,3095,3096,3097,3098,3099,3100,3101,3102,3103,3104,3105,3106,3107,3108,3109,3110,3111,3112,3113,3114,3115,3116,3117,3118,3119,3120/1/3121,3122,3123,3124,3125,3126,3127,3128,3129,3130,3131,3132,3133,3134,3135,3136,3137,3138,3139,3140,3141,3142,3143,3144,3145,3146,3147,3148,3149,3150,3151,3152,3153,3154,3155,3156,3157,3158,3159,3160,3161,3162,3163,3164,3165,3166,3167,3168,3169,3170,3171,3172,3173,3174,3175,3176,3177,3178,3179,3180/1/3181,3182,3183,3184,3185,3186,3187,3188,3189,3190,3191,3192,3193,3194,3195,3196,3197,3198,3199,3200,3201,3202,3203,3204,3205,3206,3207,3208,3209,3210,3211,3212,3213,3214,3215,3216,3217,3218,3219,3220,3221,3222,3223,3224,3225,3226,3227,3228,3229,3230,3231,3232,3233,3234,3235,3236,3237,3238,3239,3240/1/3241,3242,3243,3244,3245,3246,3247,3248,3249,3250,3251,3252,3253,3254,3255,3256,3257,3258,3259,3260,3261,3262,3263,3264,3265,3266,3267,3268,3269,3270,3271,3272,3273,3274,3275,3276,3277,3278,3279,3280,3281,3282,3283,3284,3285,3286,3287,3288,3289,3290,3291,3292,3293,3294,3295,3296,3297,3298,3299,3300/1/3301,3302,3303,3304,3305,3306,3307,3308,3309,3310,3311,3312,3313,3314,3315,3316,3317,3318,3319,3320,3321,3322,3323,3324,3325,3326,3327,3328,3329,3330,3331,3332,3333,3334,3335,3336,3337,3338,3339,3340,3341,3342,3343,3344,3345,3346,3347,3348,3349,3350,3351,3352,3353,3354,3355,3356,3357,3358,3359,3360/1/3361,3362,3363,3364,3365,3366,3367,3368,3369,3370,3371,3372,3373,3374,3375,3376,3377,3378,3379,3380,3381,3382,3383,3384,3385,3386,3387,3388,3389,3390,3391,3392,3393,3394,3395,3396,3397,3398,3399,3400,3401,3402,3403,3404,3405,3406,3407,3408,3409,3410,3411,3412,3413,3414,3415,3416,3417,3418,3419,3420/1/3421,3422,3423,3424,3425,3426,3427,3428,3429,3430,3431,3432,3433,3434,3435,3436,3437,3438,3439,3440,3441,3442,3443,3444,3445,3446,3447,3448,3449,3450,3451,3452,3453,3454,3455,3456,3457,3458,3459,3460,3461,3462,3463,3464,3465,3466,3467,3468,3469,3470,3471,3472,3473,3474,3475,3476,3477,3478,3479,3480/1/3481,3482,3483,3484,3485,3486,3487,3488,3489,3490,3491,3492,3493,3494,3495,3496,3497,3498,3499,3500,3501,3502,3503,3504,3505,3506,3507,3508,3509,3510,3511,3512,3513,3514,3515,3516,3517,3518,3519,3520,3521,3522,3523,3524,3525,3526,3527,3528,3529,3530,3531,3532,3533,3534,3535,3536,3537,3538,3539,3540/1/3541,3542,3543,3544,3545,3546,3547,3548,3549,3550,3551,3552,3553,3554,3555,3556,3557,3558,3559,3560,3561,3562,3563,3564,3565,3566,3567,3568,3569,3570,3571,3572,3573,3574,3575,3576,3577,3578,3579,3580,3581,3582,3583,3584,3585,3586,3587,3588,3589,3590,3591,3592,3593,3594,3595,3596,3597,3598,3599,3600",
dataFormat:"RLE"
},{
name:"collision",width:60,height:60,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,dataCompressed:"1/0,1,0x27,1x2,0x27,1,0/1/0,1x58,0/1/0,1,0x14,13,0x8,1x2,0x2,1x4,0x4,35,0x15,13,0x4,1,0/1/0,1,0x15,13,0x7,1x2,0x2,1x4,0x3,35,0x17,13,0x3,1,0/1/0,1,0x16,13,0x6,1x2,0x2,1x4,0x2,35,0x19,13,0x2,1,0/1/0,1,0x17,13,0x5,1x8,0,35,0x21,13,0,1,0/1/0,1,0x18,13,0x3,1x9,35,0x23,13,1,0/1/0,1,0x19,13,0x2,1x3,0x2,1x4,0x25,1,0/1/0,1,0x20,13,1x4,0x2,1x4,0x25,1,0/1/0,1,0x21,1x4,0x2,1x4,0x25,1,0/1/0,1,0x56,1,0/1/0,1,0x55,2,1,0/1/0,1,0x54,2,0,1,0/1/0,1,0x53,2,0x2,1,0/1/0,1,0x52,2,0x3,1,0/1/0,1,0x51,2,1x5,0/2/0,1,0x21,1x2,0x4,1x4,0x20,1,0x6/1/0,1,0x27,1x4,0x20,1,0x6/3/0,1,0x22,1x9,0x20,1,0x6/1/0,1,0x22,1x9,24,0x19,1,0x6/1/0,1,0x22,1x9,0,24,0x18,1,0x6/1/0,1,0x22,1x9,0x2,24,0x17,1,0x6/1/0,1,0x22,1x9,0x3,24,0x16,1,0x6/1/0,1,0x22,1x9,0x4,24,0x15,1x2,0x5/2/0,1x14,0x7,1x22,0x4,1x11,0/16/0,1,0x27,1x2,0x27,1,0/1/0,1,0x6,1x2,0x19,1x2,0x27,1,0/1/0,1x9,0x19,1x2,0x27,1,0/1/0,1,0x7,1,0x19,1x2,0x27,1,0/6/0x9,1,0x19,1x2,0x27,1,0/1/0x9,1,0x19,1x30,0/1/0,1x9,0x19,1x2,0x27,1,0/4/0,1,0x27,1x2,0x27,1,0",
dataFormat:"RLE"
},{
name:"tile",width:60,height:60,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/tile2.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,dataCompressed:"1/1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1770,1952,1953,1773,1774,1775,1776,1777,1778,1779,1780,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1770,1771,1772,1773,1774/1/1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1830,2012,2013,1833,1834,1835,1836,1837,1838,1839,1840,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1830,1831,1832,1833,1834/1/2429,2430,0x13,1224,1164,1165,1166,1167,1168,0x2,2072,2073,1952,1953,0x2,2429,2430,1952,1953,1158,1159,1160,1161,1162,0x15,1164,1165,1166,1167,1168,2429,2430/1/2489,2490,0x13,1284,1224,1225,1226,1227,1228,0x2,2132,2133,2012,2013,0x2,2489,2490,2012,2013,1218,1219,1220,1221,1222,0x15,1224,1225,1226,1227,1228,2489,2490/1/2549,2550,0x13,1344,1284,1285,1286,1287,1288,0x2,2192,2193,2072,2073,0x2,2549,2550,2072,2073,1278,1279,1280,1281,1282,0x15,1284,1285,1286,1287,1288,2549,2550/1/1949,1950,0x13,1404,1344,1345,1346,1347,1348,0x2,2252,1590,1591,1592,1593,1594,1595,1596,2132,2133,1338,1339,1340,1341,1342,0x15,1344,1345,1346,1347,1348,1949,1950/1/2009,2010,0x14,1404,1405,1406,1407,1408,0x2,2312,1650,1651,1652,1653,1654,1655,1656,2192,2193,1398,1399,1400,1401,1402,0x15,1404,1405,1406,1407,1408,2009,2010/1/2069,2070,0x21,2372,2373,2252,2253,0x2,2069,2070,2252,2253,0x25,2069,2070/1/2129,2130,0x23,2312,2313,0x4,2312,2313,0x25,2129,2130/1/2189,2190,0x23,2372,2373,0x4,2372,2373,0x25,2189,2190/1/2249,2250,0x56,2249,2250/1/2309,2310,0x51,1524,1525,1526,1527,1528,2309,2310/1/2369,2370,0x51,1584,1585,1586,1587,1588,2369,2370/1/2429,2430,0x51,1644,1645,1646,1647,1648,2429,2430/1/2489,2490,0x51,1704,1705,1706,1707,1708,2489,2490/1/2549,2550,0x51,1764,1765,1766,1767,1768,2549,2550/1/1949,1950,0x29,1949,1950,0x20,1949,1950,0x3,1949,1950/1/2009,2010,0x29,2009,2010,0x20,2009,2010,0x3,2009,2010/1/2069,2070,0x21,2069,2070,0x4,2069,2070,2069,2070,0x20,2069,2070,0x3,2069,2070/1/2129,2130,0x21,2129,1590,1591,1592,1593,1594,1595,1596,2129,2130,0x20,2129,2130,0x3,2129,2130/1/2189,2190,0x21,2189,1650,1651,1652,1653,1654,1655,1656,2189,2190,0x20,2189,2190,0x3,2189,2190/1/2249,2250,0x21,2249,1590,1591,1592,1593,1594,1595,1596,2249,2250,0x20,2249,2250,0x3,2249,2250/1/2309,2310,0x21,2309,1650,1651,1652,1653,1654,1655,1656,2309,2310,1518,1519,1520,1521,1522,0x15,2309,2310,0x3,2309,2310/1/2369,2370,0x21,1590,1591,1592,1593,1594,1595,1596,2370,2369,2370,1578,1579,1580,1581,1582,0x15,2369,2370,0x3,2369,2370/1/2429,2430,0x21,1650,1651,1652,1653,1654,1655,1656,1596,2429,2430,1638,1639,1640,1641,1642,0x15,2429,2430,0x3,2429,2430/1/2489,2490,0x21,1590,1650,1651,1652,1653,1654,1655,1656,2489,2490,1698,1699,1700,1701,1702,0x15,2489,2490,0x3,2489,2490/1/2549,2550,0x21,1650,1651,1652,1653,1654,1655,1656,2550,2549,2550,1758,1759,1760,1761,1762,0x15,2549,2550,0x3,2549,2550/1/1949,1950,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,0x11,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1770,1771,1772,1773,1774,1775,1776,1777,1778,0x4,1772,1773,1774,1775,1776,1777,1778,1779,1780,1770,1771,1772/1/2009,2010,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,0x11,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1830,1831,1832,1833,1834,1835,1836,1837,1838,0x4,1832,1833,1834,1835,1836,1837,1838,1839,1840,1830,1831,1832/1/2069,2070,0x27,2069,2070,0x27,2069,2070/1/2129,2130,0x27,2129,2130,0x27,2129,2130/1/2189,2190,0x27,2189,2190,0x27,2189,2190/1/2249,2250,0x27,2249,2250,0x27,2249,2250/1/2309,2310,0x27,2309,2310,0x27,2309,2310/1/2369,2370,0x27,2369,2370,0x27,2369,2370/1/2429,2430,0x27,2429,2430,0x27,2429,2430/1/2489,2490,0x27,2489,2490,0x27,2489,2490/1/2549,2550,0x27,2549,2550,0x27,2549,2550/1/1949,1950,0x27,1949,1950,0x27,1949,1950/1/2009,2010,0x27,2009,2010,0x27,2009,2010/1/2069,2070,0x27,2069,2070,0x27,2069,2070/1/2129,2130,0x27,2129,2130,0x27,2129,2130/1/2189,2190,0x27,2189,2190,0x27,2189,2190/1/2249,2250,0x3,1521,1522,0x22,2249,2250,0x27,2249,2250/1/2309,2310,0x4,1582,0x22,2309,2310,0x27,2309,2310/1/2369,2370,0x6,1949,1950,0x19,2369,2370,0x27,2369,2370/1/2429,2430,1590,1591,1592,1593,1594,1595,1596,2010,0x19,2429,2430,0x27,2429,2430/1/2489,2490,1650,1651,1652,1653,1654,1655,1656,2070,0x19,2489,2490,0x27,2489,2490/1/2549,2550,0x6,2129,2130,0x19,2549,2550,0x27,2549,2550/1/1949,1950,0x6,2189,2190,0x19,1949,1950,0x27,1949,1950/1/2009,2010,0x6,2249,2250,0x19,2009,2010,0x27,2009,2010/1/2069,2070,0x6,2309,2310,0x19,2069,2070,0x27,2069,2070/1/2129,2130,0x6,2369,2370,0x19,2129,2130,0x27,2129,2130/1/2189,2190,0x6,2429,2430,0x19,2189,2190,0x27,2189,2190/1/2249,2250,1590,1591,1592,1593,1594,1595,2489,2490,0x19,2249,2250,1590,1591,1592,1593,1594,1595,1596,1817,1818,1819,1820,1821,1822,1817,1818,1819,1820,1821,1822,1817,1818,1819,1820,1821,1822,1952,1953,2249,2250/1/2309,2310,1650,1651,1652,1653,1654,1655,2549,2550,0x19,2309,2310,1650,1651,1652,1653,1654,1655,1656,1877,1878,1879,1880,1881,1882,1877,1878,1879,1880,1881,1882,1877,1878,1879,1880,1881,1882,2012,2013,2309,2310/1/2369,2370,0x27,2369,2370,1158,1159,1160,1161,1162,0x2,1817,1818,1819,1820,1821,1822,1817,1818,1819,1820,1821,1822,1817,1818,1819,1820,1821,1822,2072,2073,2369,2370/1/2429,2430,0x27,2429,2430,1218,1219,1220,1221,1222,0x2,1877,1878,1879,1880,1881,1882,1877,1878,1879,1880,1881,1882,1877,1878,1879,1880,1881,1882,2132,2133,2429,2430/1/2489,2490,0x27,2489,2490,1278,1279,1280,1281,1282,0x2,1937,1938,1939,1940,1941,1942,1937,1938,1939,1940,1941,1942,1937,1938,1939,1940,1941,1942,2192,2193,2489,2490/1/2549,2550,0x27,2549,2550,1338,1339,1340,1341,1342,0x2,1997,1998,1999,2000,2001,2002,1997,1998,1999,2000,2001,2002,1997,1998,1999,2000,2001,2002,2252,2253,2549,2550",
dataFormat:"RLE"
}]
};
LevelLevel11Resources=[new ig.Image("media/graphics/backgrounds/BG 1.png"),new ig.Image("media/graphics/backgrounds/tile2.png")]
});
ig.baked=!0;

ig.module("game.levels.level-12").requires("impact.image","game.entities.CPU","game.entities.goal","game.entities.obstacles-gate","game.entities.char","game.entities.cannon","game.entities.yarn").defines(function(){
LevelLevel12={
entities:[{
type:"EntityCPU",x:-132,y:208
},{
type:"EntityGoal",x:32,y:324
},{
type:"EntityObstaclesGate",x:1054,y:142,settings:{
verticle:11,angle:"Math.PI/2"
}
},{
type:"EntityObstaclesGate",x:1022,y:386
},{
type:"EntityChar",x:583,y:568
},{
type:"EntityCannon",x:36,y:867,settings:{
maxTurn:0,
power:600
}
},{
type:"EntityCannon",x:228,y:867,settings:{
maxTurn:0
}
},{
type:"EntityCannon",x:164,y:867,settings:{
maxTurn:0
}
},{
type:"EntityCannon",x:880,y:47,settings:{
startingAngle:"-Math.PI/2",maxTurn:0
}
},{
type:"EntityCannon",x:100,y:867,settings:{
maxTurn:0
}
},{
type:"EntityCannon",x:56,y:39,settings:{
startingAngle:"-Math.PI",maxTurn:0
}
},{
type:"EntityCannon",x:164,y:39,settings:{
startingAngle:"Math.PI/2",maxTurn:0,power:1E3
}
},{
type:"EntityCannon",x:584,y:567
},{
type:"EntityCannon",x:756,y:803,settings:{
goround:1,
power:1E3
}
},{
type:"EntityYarn",x:328,y:748
},{
type:"EntityYarn",x:320,y:888
},{
type:"EntityYarn",x:324,y:812
}],layer:[{
name:"background",width:60,height:60,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/BG 1.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,dataCompressed:"1/1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60/1/61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120/1/121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180/1/181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240/1/241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300/1/301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360/1/361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420/1/421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480/1/481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540/1/541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600/1/601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660/1/661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720/1/721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780/1/781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840/1/841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900/1/901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960/1/961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1000,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020/1/1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080/1/1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140/1/1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200/1/1201,1202,1203,1204,1205,1206,1207,1208,1209,1210,1211,1212,1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260/1/1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320/1/1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380/1/1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440/1/1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500/1/1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560/1/1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620/1/1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680/1/1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740/1/1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800/1/1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860/1/1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920/1/1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980/1/1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040/1/2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100/1/2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160/1/2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220/1/2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280/1/2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300,2301,2302,2303,2304,2305,2306,2307,2308,2309,2310,2311,2312,2313,2314,2315,2316,2317,2318,2319,2320,2321,2322,2323,2324,2325,2326,2327,2328,2329,2330,2331,2332,2333,2334,2335,2336,2337,2338,2339,2340/1/2341,2342,2343,2344,2345,2346,2347,2348,2349,2350,2351,2352,2353,2354,2355,2356,2357,2358,2359,2360,2361,2362,2363,2364,2365,2366,2367,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383,2384,2385,2386,2387,2388,2389,2390,2391,2392,2393,2394,2395,2396,2397,2398,2399,2400/1/2401,2402,2403,2404,2405,2406,2407,2408,2409,2410,2411,2412,2413,2414,2415,2416,2417,2418,2419,2420,2421,2422,2423,2424,2425,2426,2427,2428,2429,2430,2431,2432,2433,2434,2435,2436,2437,2438,2439,2440,2441,2442,2443,2444,2445,2446,2447,2448,2449,2450,2451,2452,2453,2454,2455,2456,2457,2458,2459,2460/1/2461,2462,2463,2464,2465,2466,2467,2468,2469,2470,2471,2472,2473,2474,2475,2476,2477,2478,2479,2480,2481,2482,2483,2484,2485,2486,2487,2488,2489,2490,2491,2492,2493,2494,2495,2496,2497,2498,2499,2500,2501,2502,2503,2504,2505,2506,2507,2508,2509,2510,2511,2512,2513,2514,2515,2516,2517,2518,2519,2520/1/2521,2522,2523,2524,2525,2526,2527,2528,2529,2530,2531,2532,2533,2534,2535,2536,2537,2538,2539,2540,2541,2542,2543,2544,2545,2546,2547,2548,2549,2550,2551,2552,2553,2554,2555,2556,2557,2558,2559,2560,2561,2562,2563,2564,2565,2566,2567,2568,2569,2570,2571,2572,2573,2574,2575,2576,2577,2578,2579,2580/1/2581,2582,2583,2584,2585,2586,2587,2588,2589,2590,2591,2592,2593,2594,2595,2596,2597,2598,2599,2600,2601,2602,2603,2604,2605,2606,2607,2608,2609,2610,2611,2612,2613,2614,2615,2616,2617,2618,2619,2620,2621,2622,2623,2624,2625,2626,2627,2628,2629,2630,2631,2632,2633,2634,2635,2636,2637,2638,2639,2640/1/2641,2642,2643,2644,2645,2646,2647,2648,2649,2650,2651,2652,2653,2654,2655,2656,2657,2658,2659,2660,2661,2662,2663,2664,2665,2666,2667,2668,2669,2670,2671,2672,2673,2674,2675,2676,2677,2678,2679,2680,2681,2682,2683,2684,2685,2686,2687,2688,2689,2690,2691,2692,2693,2694,2695,2696,2697,2698,2699,2700/1/2701,2702,2703,2704,2705,2706,2707,2708,2709,2710,2711,2712,2713,2714,2715,2716,2717,2718,2719,2720,2721,2722,2723,2724,2725,2726,2727,2728,2729,2730,2731,2732,2733,2734,2735,2736,2737,2738,2739,2740,2741,2742,2743,2744,2745,2746,2747,2748,2749,2750,2751,2752,2753,2754,2755,2756,2757,2758,2759,2760/1/2761,2762,2763,2764,2765,2766,2767,2768,2769,2770,2771,2772,2773,2774,2775,2776,2777,2778,2779,2780,2781,2782,2783,2784,2785,2786,2787,2788,2789,2790,2791,2792,2793,2794,2795,2796,2797,2798,2799,2800,2801,2802,2803,2804,2805,2806,2807,2808,2809,2810,2811,2812,2813,2814,2815,2816,2817,2818,2819,2820/1/2821,2822,2823,2824,2825,2826,2827,2828,2829,2830,2831,2832,2833,2834,2835,2836,2837,2838,2839,2840,2841,2842,2843,2844,2845,2846,2847,2848,2849,2850,2851,2852,2853,2854,2855,2856,2857,2858,2859,2860,2861,2862,2863,2864,2865,2866,2867,2868,2869,2870,2871,2872,2873,2874,2875,2876,2877,2878,2879,2880/1/2881,2882,2883,2884,2885,2886,2887,2888,2889,2890,2891,2892,2893,2894,2895,2896,2897,2898,2899,2900,2901,2902,2903,2904,2905,2906,2907,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940/1/2941,2942,2943,2944,2945,2946,2947,2948,2949,2950,2951,2952,2953,2954,2955,2956,2957,2958,2959,2960,2961,2962,2963,2964,2965,2966,2967,2968,2969,2970,2971,2972,2973,2974,2975,2976,2977,2978,2979,2980,2981,2982,2983,2984,2985,2986,2987,2988,2989,2990,2991,2992,2993,2994,2995,2996,2997,2998,2999,3000/1/3001,3002,3003,3004,3005,3006,3007,3008,3009,3010,3011,3012,3013,3014,3015,3016,3017,3018,3019,3020,3021,3022,3023,3024,3025,3026,3027,3028,3029,3030,3031,3032,3033,3034,3035,3036,3037,3038,3039,3040,3041,3042,3043,3044,3045,3046,3047,3048,3049,3050,3051,3052,3053,3054,3055,3056,3057,3058,3059,3060/1/3061,3062,3063,3064,3065,3066,3067,3068,3069,3070,3071,3072,3073,3074,3075,3076,3077,3078,3079,3080,3081,3082,3083,3084,3085,3086,3087,3088,3089,3090,3091,3092,3093,3094,3095,3096,3097,3098,3099,3100,3101,3102,3103,3104,3105,3106,3107,3108,3109,3110,3111,3112,3113,3114,3115,3116,3117,3118,3119,3120/1/3121,3122,3123,3124,3125,3126,3127,3128,3129,3130,3131,3132,3133,3134,3135,3136,3137,3138,3139,3140,3141,3142,3143,3144,3145,3146,3147,3148,3149,3150,3151,3152,3153,3154,3155,3156,3157,3158,3159,3160,3161,3162,3163,3164,3165,3166,3167,3168,3169,3170,3171,3172,3173,3174,3175,3176,3177,3178,3179,3180/1/3181,3182,3183,3184,3185,3186,3187,3188,3189,3190,3191,3192,3193,3194,3195,3196,3197,3198,3199,3200,3201,3202,3203,3204,3205,3206,3207,3208,3209,3210,3211,3212,3213,3214,3215,3216,3217,3218,3219,3220,3221,3222,3223,3224,3225,3226,3227,3228,3229,3230,3231,3232,3233,3234,3235,3236,3237,3238,3239,3240/1/3241,3242,3243,3244,3245,3246,3247,3248,3249,3250,3251,3252,3253,3254,3255,3256,3257,3258,3259,3260,3261,3262,3263,3264,3265,3266,3267,3268,3269,3270,3271,3272,3273,3274,3275,3276,3277,3278,3279,3280,3281,3282,3283,3284,3285,3286,3287,3288,3289,3290,3291,3292,3293,3294,3295,3296,3297,3298,3299,3300/1/3301,3302,3303,3304,3305,3306,3307,3308,3309,3310,3311,3312,3313,3314,3315,3316,3317,3318,3319,3320,3321,3322,3323,3324,3325,3326,3327,3328,3329,3330,3331,3332,3333,3334,3335,3336,3337,3338,3339,3340,3341,3342,3343,3344,3345,3346,3347,3348,3349,3350,3351,3352,3353,3354,3355,3356,3357,3358,3359,3360/1/3361,3362,3363,3364,3365,3366,3367,3368,3369,3370,3371,3372,3373,3374,3375,3376,3377,3378,3379,3380,3381,3382,3383,3384,3385,3386,3387,3388,3389,3390,3391,3392,3393,3394,3395,3396,3397,3398,3399,3400,3401,3402,3403,3404,3405,3406,3407,3408,3409,3410,3411,3412,3413,3414,3415,3416,3417,3418,3419,3420/1/3421,3422,3423,3424,3425,3426,3427,3428,3429,3430,3431,3432,3433,3434,3435,3436,3437,3438,3439,3440,3441,3442,3443,3444,3445,3446,3447,3448,3449,3450,3451,3452,3453,3454,3455,3456,3457,3458,3459,3460,3461,3462,3463,3464,3465,3466,3467,3468,3469,3470,3471,3472,3473,3474,3475,3476,3477,3478,3479,3480/1/3481,3482,3483,3484,3485,3486,3487,3488,3489,3490,3491,3492,3493,3494,3495,3496,3497,3498,3499,3500,3501,3502,3503,3504,3505,3506,3507,3508,3509,3510,3511,3512,3513,3514,3515,3516,3517,3518,3519,3520,3521,3522,3523,3524,3525,3526,3527,3528,3529,3530,3531,3532,3533,3534,3535,3536,3537,3538,3539,3540/1/3541,3542,3543,3544,3545,3546,3547,3548,3549,3550,3551,3552,3553,3554,3555,3556,3557,3558,3559,3560,3561,3562,3563,3564,3565,3566,3567,3568,3569,3570,3571,3572,3573,3574,3575,3576,3577,3578,3579,3580,3581,3582,3583,3584,3585,3586,3587,3588,3589,3590,3591,3592,3593,3594,3595,3596,3597,3598,3599,3600",
dataFormat:"RLE"
},{
name:"collision",width:60,height:60,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,dataCompressed:"1/0x60/1/0,1x58,0/8/0,1,0x56,1,0/2/0,1,0x11,1x34,0x11,1,0/9/0,1,0x11,1x2,0x30,1x2,0x11,1,0/2/0,1,0x11,1x2,0x14,1x2,0x14,1x2,0x11,1,0/1/0,1x5,35,0x6,1x2,0x14,1x2,0x14,1x2,0x11,1,0/1/0,1,0x3,35,0x7,1x2,0x14,1x2,0x14,1x2,0x11,1,0/1/0,1,0x2,35,0x8,1x2,0x14,1x2,0x14,1x2,0x11,1,0/1/0,1,0,35,0x9,1x2,0x14,1x2,0x14,1x2,0x11,1,0/1/0,1,35,0x10,19,20,0x14,1x2,0x14,1x2,0x11,1,0/15/0,1,0x27,1x2,0x14,1x2,0x11,1,0/2/0,1,0x15,1x30,0x11,1,0/12/0,1,0x15,1x2,0x39,1,0/1/0x18,1,0x39,1,0/1/0x18,1x30,0x10,1,0/1/0x47,1,0x10,1,0",
dataFormat:"RLE"
},{
name:"tile",width:60,height:60,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/tile2.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,dataCompressed:"1/1770,1771,1772,1773,1774,1775,1776,1777,1772,1773,1774,1775,1776,1777,1773,1774,1775,1776,1777,1778,1772,1773,1774,1775,1776,1777,1774,1775,1776,1772,1773,1774,1775,1776,1777,1772,1773,1774,1775,1776,1777,1772,1773,1774,1775,1776,1777,1773,1774,1775,1776,1772,1773,1774,1775,1776,1777,1778,1779,1780/1/1830,1831,1832,1833,1834,1835,1836,1837,1832,1833,1834,1835,1836,1837,1833,1834,1835,1836,1837,1838,1832,1833,1834,1835,1836,1837,1834,1835,1836,1832,1833,1834,1835,1836,1837,1832,1833,1834,1835,1836,1837,1832,1833,1834,1835,1836,1837,1833,1834,1835,1836,1832,1833,1834,1835,1836,1837,1838,1839,1840/1/2429,2430,0x55,1284,2429,2430/1/2069,2070,0x55,1344,2069,2070/1/2129,2130,0x55,1284,2129,2130/1/2189,2190,0x55,1284,2189,2190/1/2249,2250,0x55,1284,2249,2250/1/2309,2310,0x55,1284,2309,2310/1/2369,2370,0x55,1284,2369,2370/1/2189,2190,0x55,1284,2189,2190/1/2249,2250,0x11,1590,1591,1592,1593,1772,1773,1774,1775,1776,1777,1772,1773,1774,1775,1776,1777,1772,1773,1774,1775,1776,1777,1591,1592,1772,1773,1774,1775,1776,1777,1593,1594,1952,1953,0x10,1344,2249,2250/1/2309,2310,0x11,1650,1651,1652,1653,1832,1833,1834,1835,1836,1837,1832,1833,1834,1835,1836,1837,1832,1833,1834,1835,1836,1837,1651,1652,1832,1833,1834,1835,1836,1837,1653,1654,2012,2013,0x10,1284,2309,2310/1/2369,2370,0x11,2069,2070,0x10,1284x2,0x5,1344x2,1284,0x10,2072,2073,0x10,1284,2069,2070/1/2069,2070,0x11,2129,2130,0x10,1344x2,0x5,1404x2,1344,0x10,2132,2133,0x10,1284,2069,2070/1/2129,2130,0x11,2189,2190,0x10,1404x2,0x7,1404,0x10,2192,2193,0x10,1344,2129,2130/1/2189,2190,0x11,2249,2250,0x10,1284,0x19,2252,2253,0x10,1284,2069,2070/1/2249,2250,0x11,2309,2310,0x10,1344,0x19,2312,2313,0x10,1284,2069,2070/1/2309,2310,0x11,2369,2370,0x10,1404,0x19,2372,2373,0x10,1284,2069,2070/1/2369,2370,0x11,2429,2430,0x30,1952,1953,0x10,1284,2069,2070/1/2129,2130,0x11,2069,2070,0x30,2012,2013,0x10,1284,2069,2070/1/2189,2190,0x11,2129,2130,0x11,1284,0x18,2072,2073,0x10,1344,2069,2070/1/2069,2070,0x11,2189,2190,0x11,1344,0x2,2072,2073,0x14,2132,2133,0x10,1284,2069,2070/1/2129,2130,0x11,2249,2250,0x11,1404,0x2,2072,2073,0x7,1284x2,0,1284x2,0x2,2192,2193,0x10,1284,2069,2070/1/2189,2190,1158,1159,1160,1161,1162,0x6,2309,2310,0x14,2132,2133,0x7,1284,1344,0,1344x2,0,1284,2252,2253,0x10,1284,2069,2070/1/2249,2250,1218,1219,1220,1221,1222,0x6,2369,2370,0x14,2072,2073,0x7,1344,1404,0,1404x2,0,1344,2312,2313,0x10,1284,2069,2070/1/2129,2130,1278,1279,1280,1281,1282,0x6,2429,2430,0x14,2072,2073,0x6,1284,1404,0x5,1404,2372,2373,0x10,1284,2129,2130/1/2189,2190,1338,1339,1340,1341,1342,0x6,2489,2490,0x14,2072,2073,0x6,1344,0x7,1952,1953,0x2,1284,0x7,1284,2069,2070/1/2249,2250,1398,1399,1400,1401,1402,0x6,2549,2550,0x14,2072,2073,0x7,1284,0x6,2012,2013,0x2,1344,0x7,1284,2069,2070/1/2309,2310,0x27,2072,2073,0x8,1284,0x5,2072,2073,0x2,1404,0x7,1284,2069,2070/1/2369,2370,0x27,2072,2073,0x8,1344,0x5,2132,2133,0x10,1344,2069,2070/1/2129,2130,0x27,2072,2073,0x8,1404,0x5,2192,2193,0x10,1404,2069,2070/1/2189,2190,0x27,2072,2073,0x14,2252,2253,0x11,2069,2070/1/2249,2250,0x27,2072,2073,0x11,1284,0x2,2072,2073,0x11,2069,2070/1/2309,2310,0x27,2072,2073,0x11,1344,0x2,2072,2073,0x11,2069,2070/1/2369,2370,0x27,2072,2073,0x11,1404,0x2,2132,2133,0x11,2069,2070/1/2429,2430,0x27,2072,2073,0x14,2192,2193,0x11,2129,2130/1/2069,2070,0x27,2072,2073,0x14,2072,2073,0x11,2069,2070/1/2129,2130,0x27,2072,2073,0x14,1952,1953,0x11,2069,2070/1/2189,2190,0x27,2072,2073,0x14,2012,2013,0x11,2069,2070/1/2249,2250,0x27,2072,2073,0x14,2072,2073,0x11,2069,2070/1/2309,2310,0x27,2072,2073,0x14,2132,2133,0x11,2129,2130/1/2369,2370,0x27,2132,2133,0x14,2192,2193,1284,0x10,2069,2070/1/2189,2190,0x27,2192,2193,0x14,2252,2253,1284,0x10,2069,2070/1/2249,2250,0x3,1521,1522,0x10,1949,1950,1591,1592,1593,1772,1773,1774,1775,1776,1777,1773,1774,1775,1776,1777,1772,1773,1774,1775,1776,1777,1773,1774,1775,1776,1777,1778,2312,2313,0,1284,0x9,2069,2070/1/2309,2310,0x4,1582,0x10,2009,2010,1651,1652,1653,1832,1833,1834,1835,1836,1837,1833,1834,1835,1836,1837,1832,1833,1834,1835,1836,1837,1833,1834,1835,1836,1837,1838,2372,2373,0x2,1284,0x8,2069,2070/1/2369,2370,0x11,1284,0x3,2069,2070,0x31,1284,0x7,2069,2070/1/2429,2430,0x11,1344,0x3,2129,2130,0x32,1284,0,1284,0x2,1284x2,2069,2070/1/2069,2070,0x11,1404,0x3,2189,2190,0x34,1284,0x2,1344x2,2069,2070/1/2129,2130,0x15,2249,2250,0x34,1284,0x2,1404x2,2069,2070/1/2189,2190,0x15,2309,2310,0x34,1344,0x4,2129,2130/1/2249,2250,0x15,2369,2370,0x34,1404,0x4,2189,2190/1/2309,2310,0x15,2429,2430,0x39,2249,2250/1/2369,2370,0x15,1952,1953,0x39,2309,2310/1/2189,2190,0x15,2012,2013,0x39,2369,2370/1/2249,2250,0x15,2072,2073,0x39,2249,2250/1/2309,2310,0x15,2132,2133,0x39,2309,2310/1/2369,2370,0x15,2192,2193,0x39,2369,2370/1/2429,2430,0x15,2252,2253,0x39,2429,2430/1/2489,2490,0x15,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1770,1771,1772,1773,1774,1775,1776,1777,1772,1773,1774,1775,1776,1777,1778,1592,1593,1594,1595,1596,0x10,2489,2490/1/2549,2550,0x15,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1830,1831,1832,1833,1834,1835,1836,1837,1832,1833,1834,1835,1836,1837,1838,1652,1653,1654,1655,1656,0x10,2549,2550",
dataFormat:"RLE"
}]
};
LevelLevel12Resources=[new ig.Image("media/graphics/backgrounds/BG 1.png"),new ig.Image("media/graphics/backgrounds/tile2.png")]
});
ig.baked=!0;

ig.module("game.levels.level-13").requires("impact.image","game.entities.CPU","game.entities.goal","game.entities.obstacles-gate","game.entities.char","game.entities.cannon","game.entities.yarn").defines(function(){
LevelLevel13={
entities:[{
type:"EntityCPU",x:-132,y:208
},{
type:"EntityGoal",x:436,y:384
},{
type:"EntityObstaclesGate",x:230,y:362,settings:{
angle:"Math.PI/2",verticle:1
}
},{
type:"EntityObstaclesGate",x:650,y:362,settings:{
angle:"Math.PI/2",verticle:1,flip:"true"
}
},{
type:"EntityObstaclesGate",
x:710,y:362,settings:{
angle:"Math.PI/2",verticle:1,flip:"true",closeDuration:"Math.random()*2+3"
}
},{
type:"EntityObstaclesGate",x:282,y:362,settings:{
verticle:1,angle:"Math.PI/2",closeDuration:"Math.random()*2+3"
}
},{
type:"EntityObstaclesGate",x:422,y:182,settings:{
closeTime:"Math.random()*3+1"
}
},{
type:"EntityObstaclesGate",x:422,y:222
},{
type:"EntityChar",x:459,y:548
},{
type:"EntityCannon",x:144,y:399,settings:{
startingAngle:"Math.PI/2"
}
},{
type:"EntityCannon",x:460,y:551
},{
type:"EntityCannon",x:788,
y:399,settings:{
startingAngle:"-Math.PI/2"
}
},{
type:"EntityYarn",x:336,y:548
},{
type:"EntityYarn",x:792,y:112
},{
type:"EntityYarn",x:144,y:272
}],layer:[{
name:"background",width:60,height:60,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/BG 1.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,dataCompressed:"1/1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60/1/61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120/1/121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180/1/181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240/1/241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300/1/301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360/1/361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420/1/421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480/1/481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540/1/541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600/1/601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660/1/661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720/1/721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780/1/781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840/1/841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900/1/901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960/1/961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1000,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020/1/1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080/1/1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140/1/1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200/1/1201,1202,1203,1204,1205,1206,1207,1208,1209,1210,1211,1212,1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260/1/1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320/1/1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380/1/1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440/1/1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500/1/1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560/1/1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620/1/1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680/1/1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740/1/1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800/1/1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860/1/1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920/1/1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980/1/1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040/1/2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100/1/2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160/1/2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220/1/2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280/1/2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300,2301,2302,2303,2304,2305,2306,2307,2308,2309,2310,2311,2312,2313,2314,2315,2316,2317,2318,2319,2320,2321,2322,2323,2324,2325,2326,2327,2328,2329,2330,2331,2332,2333,2334,2335,2336,2337,2338,2339,2340/1/2341,2342,2343,2344,2345,2346,2347,2348,2349,2350,2351,2352,2353,2354,2355,2356,2357,2358,2359,2360,2361,2362,2363,2364,2365,2366,2367,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383,2384,2385,2386,2387,2388,2389,2390,2391,2392,2393,2394,2395,2396,2397,2398,2399,2400/1/2401,2402,2403,2404,2405,2406,2407,2408,2409,2410,2411,2412,2413,2414,2415,2416,2417,2418,2419,2420,2421,2422,2423,2424,2425,2426,2427,2428,2429,2430,2431,2432,2433,2434,2435,2436,2437,2438,2439,2440,2441,2442,2443,2444,2445,2446,2447,2448,2449,2450,2451,2452,2453,2454,2455,2456,2457,2458,2459,2460/1/2461,2462,2463,2464,2465,2466,2467,2468,2469,2470,2471,2472,2473,2474,2475,2476,2477,2478,2479,2480,2481,2482,2483,2484,2485,2486,2487,2488,2489,2490,2491,2492,2493,2494,2495,2496,2497,2498,2499,2500,2501,2502,2503,2504,2505,2506,2507,2508,2509,2510,2511,2512,2513,2514,2515,2516,2517,2518,2519,2520/1/2521,2522,2523,2524,2525,2526,2527,2528,2529,2530,2531,2532,2533,2534,2535,2536,2537,2538,2539,2540,2541,2542,2543,2544,2545,2546,2547,2548,2549,2550,2551,2552,2553,2554,2555,2556,2557,2558,2559,2560,2561,2562,2563,2564,2565,2566,2567,2568,2569,2570,2571,2572,2573,2574,2575,2576,2577,2578,2579,2580/1/2581,2582,2583,2584,2585,2586,2587,2588,2589,2590,2591,2592,2593,2594,2595,2596,2597,2598,2599,2600,2601,2602,2603,2604,2605,2606,2607,2608,2609,2610,2611,2612,2613,2614,2615,2616,2617,2618,2619,2620,2621,2622,2623,2624,2625,2626,2627,2628,2629,2630,2631,2632,2633,2634,2635,2636,2637,2638,2639,2640/1/2641,2642,2643,2644,2645,2646,2647,2648,2649,2650,2651,2652,2653,2654,2655,2656,2657,2658,2659,2660,2661,2662,2663,2664,2665,2666,2667,2668,2669,2670,2671,2672,2673,2674,2675,2676,2677,2678,2679,2680,2681,2682,2683,2684,2685,2686,2687,2688,2689,2690,2691,2692,2693,2694,2695,2696,2697,2698,2699,2700/1/2701,2702,2703,2704,2705,2706,2707,2708,2709,2710,2711,2712,2713,2714,2715,2716,2717,2718,2719,2720,2721,2722,2723,2724,2725,2726,2727,2728,2729,2730,2731,2732,2733,2734,2735,2736,2737,2738,2739,2740,2741,2742,2743,2744,2745,2746,2747,2748,2749,2750,2751,2752,2753,2754,2755,2756,2757,2758,2759,2760/1/2761,2762,2763,2764,2765,2766,2767,2768,2769,2770,2771,2772,2773,2774,2775,2776,2777,2778,2779,2780,2781,2782,2783,2784,2785,2786,2787,2788,2789,2790,2791,2792,2793,2794,2795,2796,2797,2798,2799,2800,2801,2802,2803,2804,2805,2806,2807,2808,2809,2810,2811,2812,2813,2814,2815,2816,2817,2818,2819,2820/1/2821,2822,2823,2824,2825,2826,2827,2828,2829,2830,2831,2832,2833,2834,2835,2836,2837,2838,2839,2840,2841,2842,2843,2844,2845,2846,2847,2848,2849,2850,2851,2852,2853,2854,2855,2856,2857,2858,2859,2860,2861,2862,2863,2864,2865,2866,2867,2868,2869,2870,2871,2872,2873,2874,2875,2876,2877,2878,2879,2880/1/2881,2882,2883,2884,2885,2886,2887,2888,2889,2890,2891,2892,2893,2894,2895,2896,2897,2898,2899,2900,2901,2902,2903,2904,2905,2906,2907,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940/1/2941,2942,2943,2944,2945,2946,2947,2948,2949,2950,2951,2952,2953,2954,2955,2956,2957,2958,2959,2960,2961,2962,2963,2964,2965,2966,2967,2968,2969,2970,2971,2972,2973,2974,2975,2976,2977,2978,2979,2980,2981,2982,2983,2984,2985,2986,2987,2988,2989,2990,2991,2992,2993,2994,2995,2996,2997,2998,2999,3000/1/3001,3002,3003,3004,3005,3006,3007,3008,3009,3010,3011,3012,3013,3014,3015,3016,3017,3018,3019,3020,3021,3022,3023,3024,3025,3026,3027,3028,3029,3030,3031,3032,3033,3034,3035,3036,3037,3038,3039,3040,3041,3042,3043,3044,3045,3046,3047,3048,3049,3050,3051,3052,3053,3054,3055,3056,3057,3058,3059,3060/1/3061,3062,3063,3064,3065,3066,3067,3068,3069,3070,3071,3072,3073,3074,3075,3076,3077,3078,3079,3080,3081,3082,3083,3084,3085,3086,3087,3088,3089,3090,3091,3092,3093,3094,3095,3096,3097,3098,3099,3100,3101,3102,3103,3104,3105,3106,3107,3108,3109,3110,3111,3112,3113,3114,3115,3116,3117,3118,3119,3120/1/3121,3122,3123,3124,3125,3126,3127,3128,3129,3130,3131,3132,3133,3134,3135,3136,3137,3138,3139,3140,3141,3142,3143,3144,3145,3146,3147,3148,3149,3150,3151,3152,3153,3154,3155,3156,3157,3158,3159,3160,3161,3162,3163,3164,3165,3166,3167,3168,3169,3170,3171,3172,3173,3174,3175,3176,3177,3178,3179,3180/1/3181,3182,3183,3184,3185,3186,3187,3188,3189,3190,3191,3192,3193,3194,3195,3196,3197,3198,3199,3200,3201,3202,3203,3204,3205,3206,3207,3208,3209,3210,3211,3212,3213,3214,3215,3216,3217,3218,3219,3220,3221,3222,3223,3224,3225,3226,3227,3228,3229,3230,3231,3232,3233,3234,3235,3236,3237,3238,3239,3240/1/3241,3242,3243,3244,3245,3246,3247,3248,3249,3250,3251,3252,3253,3254,3255,3256,3257,3258,3259,3260,3261,3262,3263,3264,3265,3266,3267,3268,3269,3270,3271,3272,3273,3274,3275,3276,3277,3278,3279,3280,3281,3282,3283,3284,3285,3286,3287,3288,3289,3290,3291,3292,3293,3294,3295,3296,3297,3298,3299,3300/1/3301,3302,3303,3304,3305,3306,3307,3308,3309,3310,3311,3312,3313,3314,3315,3316,3317,3318,3319,3320,3321,3322,3323,3324,3325,3326,3327,3328,3329,3330,3331,3332,3333,3334,3335,3336,3337,3338,3339,3340,3341,3342,3343,3344,3345,3346,3347,3348,3349,3350,3351,3352,3353,3354,3355,3356,3357,3358,3359,3360/1/3361,3362,3363,3364,3365,3366,3367,3368,3369,3370,3371,3372,3373,3374,3375,3376,3377,3378,3379,3380,3381,3382,3383,3384,3385,3386,3387,3388,3389,3390,3391,3392,3393,3394,3395,3396,3397,3398,3399,3400,3401,3402,3403,3404,3405,3406,3407,3408,3409,3410,3411,3412,3413,3414,3415,3416,3417,3418,3419,3420/1/3421,3422,3423,3424,3425,3426,3427,3428,3429,3430,3431,3432,3433,3434,3435,3436,3437,3438,3439,3440,3441,3442,3443,3444,3445,3446,3447,3448,3449,3450,3451,3452,3453,3454,3455,3456,3457,3458,3459,3460,3461,3462,3463,3464,3465,3466,3467,3468,3469,3470,3471,3472,3473,3474,3475,3476,3477,3478,3479,3480/1/3481,3482,3483,3484,3485,3486,3487,3488,3489,3490,3491,3492,3493,3494,3495,3496,3497,3498,3499,3500,3501,3502,3503,3504,3505,3506,3507,3508,3509,3510,3511,3512,3513,3514,3515,3516,3517,3518,3519,3520,3521,3522,3523,3524,3525,3526,3527,3528,3529,3530,3531,3532,3533,3534,3535,3536,3537,3538,3539,3540/1/3541,3542,3543,3544,3545,3546,3547,3548,3549,3550,3551,3552,3553,3554,3555,3556,3557,3558,3559,3560,3561,3562,3563,3564,3565,3566,3567,3568,3569,3570,3571,3572,3573,3574,3575,3576,3577,3578,3579,3580,3581,3582,3583,3584,3585,3586,3587,3588,3589,3590,3591,3592,3593,3594,3595,3596,3597,3598,3599,3600",
dataFormat:"RLE"
},{
name:"collision",width:60,height:60,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,dataCompressed:"2/1x60/2/1x2,0x56,1x2/1/1x2,0x8,35,0x38,13,0x8,1x2/1/1x2,0x7,35,0x40,13,0x7,1x2/1/1x2,0x6,35,0x42,13,0x6,1x2/1/1x2,0x5,35,0x44,13,0x5,1x2/1/1x2,0x4,35,0x46,13,0x4,1x2/2/1x2,0x56,1x2/9/1x2,0x22,1x2,0x7,1x2,0x23,1x2/2/1x2,0x13,1x11,0x7,1x13,0x12,1x2/7/1x2,0x56,1x2/1/1x2,0x13,1x31,0x12,1x2/1/1x2,0x13,1x21,0,1x9,0x12,1x2/2/1x2,0x56,1x2/1/1x2,0x4,24,0x46,2,0x4,1x2/1/1x2,0x5,24,0x44,2,0x5,1x2/1/1x2,0x6,24,0x42,2,0x6,1x2/1/1x2,0x7,24,0x40,2,0x7,1x2/1/1x2,0x8,24,0x38,2,0x8,1x2/22/1x2,0x56,1x2",
dataFormat:"RLE"
},{
name:"tile",width:60,height:60,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/tile2.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,dataCompressed:"1/1770,1771,1772,1773,1774,1775,1776,1777,1772,1773,1774,1775,1776,1777,1773,1774,1775,1776,1777,1778,1772,1773,1774,1775,1776,1777,1774,1775,1776,1772,1773,1774,1775,1776,1777,1772,1773,1774,1775,1776,1777,1772,1773,1774,1775,1776,1777,1773,1774,1775,1776,1772,1773,1774,1775,1776,1777,1778,1779,1780/1/1830,1831,1832,1833,1834,1835,1836,1837,1832,1833,1834,1835,1836,1837,1833,1834,1835,1836,1837,1838,1832,1833,1834,1835,1836,1837,1834,1835,1836,1832,1833,1834,1835,1836,1837,1832,1833,1834,1835,1836,1837,1832,1833,1834,1835,1836,1837,1833,1834,1835,1836,1832,1833,1834,1835,1836,1837,1838,1839,1840/1/2429,2430,0x55,1284,2429,2430/1/2069,2070,0x55,1344,2069,2070/1/2129,2130,0x4,1158,1159,1160,1161,1162,0x38,1164,1165,1166,1167,1168,0x3,1284,2129,2130/1/2189,2190,0x4,1218,1219,1220,1221,1222,0x38,1224,1225,1226,1227,1228,0x3,1284,2189,2190/1/2249,2250,0x4,1278,1279,1280,1281,1282,0x38,1284,1285,1286,1287,1288,0x3,1284,2249,2250/1/2309,2310,0x4,1338,1339,1340,1341,1342,0x38,1344,1345,1346,1347,1348,0x3,1284,2309,2310/1/2369,2370,0x4,1398,1399,1400,1401,1402,0x38,1404,1405,1406,1407,1408,0x3,1284,2369,2370/1/2189,2190,0x55,1284,2189,2190/1/2249,2250,0x55,1344,2249,2250/1/2309,2310,0x22,1168,0x9,1168,0x22,1284,2309,2310/1/2369,2370,0x22,1228,0x9,1228,0x22,1284,2069,2070/1/2069,2070,0x22,1288,0x9,1288,0x22,1284,2069,2070/1/2129,2130,0x22,1228,0x9,1228,0x22,1344,2129,2130/1/2189,2190,0x22,1288,0x9,1288,0x22,1284,2069,2070/1/2249,2250,0x22,1348,0x9,1348,0x22,1284,2069,2070/1/2309,2310,0x22,1408,0x9,1408,0x22,1284,2069,2070/1/2369,2370,0x20,1807,1808,1809,1810,0x7,1824,1825,1826,1827,0x20,1284,2069,2070/1/2129,2130,0x20,1867,1868,1869,1870,0x7,1884,1885,1886,1887,0x20,1284,2069,2070/1/2189,2190,0x13,1158,1159x2,1160x2,1161,1162,1927,1928,1929,1930,0x7,1944,1945,1946,1947,1158,1159,1160,1159,1160,1159,1160,1161,1162,0x11,1344,2069,2070/1/2069,2070,0x20,1987,1988,1989,1990,0x7,2004,2005,2006,2007,0x20,1284,2069,2070/1/2129,2130,0x55,1284,2069,2070/1/2189,2190,0x55,1284,2069,2070/1/2249,2250,0x55,1284,2069,2070/1/2129,2130,0x55,1284,2129,2130/1/2189,2190,0x55,1284,2069,2070/1/2249,2250,0x55,1284,2069,2070/1/2309,2310,0x31,1752,1753,1754,1755,0x20,1284,2069,2070/1/2369,2370,0x20,1452,1453,1454,1455,1590,1591,1592,1593,1594,1595,1596,1812,1813,1814,1815,0x20,1344,2069,2070/1/2129,2130,0x13,1158,1159x2,1160x2,1161,1162,1512,1513,1514,1515,1650,1651,1652,1653,1654,1655,1656,1872,1873,1874,1875,1158,1159,1160,1159,1160x3,1161,1162,0x11,1404,2069,2070/1/2189,2190,0x34,1935,0x21,2069,2070/1/2249,2250,0x34,1995,0x21,2069,2070/1/2309,2310,0x4,1518,1519,1520,1521,1522,0x38,1524,1525,1526,1527,1528,0x4,2069,2070/1/2369,2370,0x4,1578,1579,1580,1581,1582,0x38,1584,1585,1586,1587,1588,0x4,2069,2070/1/2429,2430,0x4,1638,1639,1640,1641,1642,0x38,1644,1645,1646,1647,1648,0x4,2129,2130/1/2069,2070,0x4,1698,1699,1700,1701,1702,0x38,1704,1705,1706,1707,1708,0x4,2069,2070/1/2129,2130,0x4,1758,1759,1760,1761,1762,0x27,1284,0x10,1764,1765,1766,1767,1768,0x4,2069,2070/1/2189,2190,0x31,1284,0x24,2069,2070/1/2249,2250,0x30,1284,0x25,2069,2070/1/2309,2310,0x29,1284,0x26,2129,2130/1/2369,2370,0x45,1284,0x10,2069,2070/1/2189,2190,0x56,2069,2070/1/2249,2250,0x3,1521,1522,0x51,2069,2070/1/2309,2310,0x4,1582,0x42,1284,0x8,2069,2070/1/2369,2370,0x48,1284,0x7,2069,2070/1/2429,2430,0x49,1284,0,1284,0x2,1284x2,2069,2070/1/2069,2070,0x51,1284,0x2,1344x2,2069,2070/1/2129,2130,0x51,1284,0x2,1404x2,2069,2070/1/2189,2190,0x51,1344,0x4,2129,2130/1/2249,2250,0x51,1404,0x4,2189,2190/1/2309,2310,0x56,2249,2250/1/2369,2370,0x56,2309,2310/1/2189,2190,0x56,2369,2370/1/2249,2250,0x56,2249,2250/1/2309,2310,0x56,2309,2310/1/2369,2370,0x56,2369,2370/1/2429,2430,0x56,2429,2430/1/2489,2490,0x56,2489,2490/1/2549,2550,0x56,2549,2550",
dataFormat:"RLE"
}]
};
LevelLevel13Resources=[new ig.Image("media/graphics/backgrounds/BG 1.png"),new ig.Image("media/graphics/backgrounds/tile2.png")]
});
ig.baked=!0;

ig.module("game.entities.obstacles-spike").requires("game.entities.obstacles").defines(function(){
EntityObstaclesSpike=EntityObstacles.extend({
size:{
x:112,y:14
},animSheet:new ig.AnimationSheet("media/graphics/static/spikebar.png",112,40),levelEnd:!1,init:function(a,b,c){
this.parent(a,b,c);
this.addAnim("idle",1,[0],!0);
c.verticle&&(this.size={
x:14,y:112
},this.offset.x=-this.size.x,this.offset.y=0,this.pivot=this.currentAnim.pivot={
x:0,y:0
});
this.currentAnim&&(this.currentAnim.angle=this.angle,this.flip&&
(this.currentAnim.flip.y=!0,this.verticle?this.offset.x=3*-this.size.x:this.offset.y=2*this.size.y))
},check:function(a){
"bullet"==a.name&&!this.levelEnd&&(this.levelEnd=!0,ig.game.getEntitiesByType(EntityChar)[0].poked(),this.restartTimer=new ig.Timer(1.5))
},changeAnim:function(a){
this.currentAnim=this.anims[a];
this.currentAnim.pivot=this.pivot;
this.currentAnim.angle=this.angle;
this.flip&&(this.currentAnim.flip.y=!0)
},update:function(){
this.parent();
this.restartTimer&&0<this.restartTimer.delta()&&
(this.restartTimer=null,ig.game.getEntitiesByType(EntityCPU)[0].restartLevel())
}
})
});
ig.baked=!0;

ig.module("game.levels.level-14").requires("impact.image","game.entities.CPU","game.entities.obstacles-spike","game.entities.goal","game.entities.char","game.entities.cannon","game.entities.yarn").defines(function(){
LevelLevel14={
entities:[{
type:"EntityCPU",x:-132,y:208
},{
type:"EntityObstaclesSpike",x:266,y:492,settings:{
angle:"Math.PI/2",flip:"true",verticle:1
}
},{
type:"EntityObstaclesSpike",x:190,y:492,settings:{
verticle:1,angle:"Math.PI/2"
}
},{
type:"EntityObstaclesSpike",x:32,y:560,settings:{
flip:"true"
}
},
{
type:"EntityObstaclesSpike",x:422,y:404,settings:{
angle:"Math.PI/2",verticle:1
}
},{
type:"EntityGoal",x:672,y:128
},{
type:"EntityObstaclesSpike",x:522,y:404,settings:{
flip:"true",angle:"Math.PI/2",verticle:1
}
},{
type:"EntityChar",x:59,y:884
},{
type:"EntityCannon",x:464,y:239,settings:{
startingAngle:"Math.PI"
}
},{
type:"EntityCannon",x:756,y:395,settings:{
goround:1
}
},{
type:"EntityCannon",x:224,y:423
},{
type:"EntityCannon",x:60,y:891
},{
type:"EntityYarn",x:128,y:316
},{
type:"EntityYarn",x:460,y:448
},{
type:"EntityYarn",
x:836,y:276
}],layer:[{
name:"background",width:60,height:60,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/BG 1.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,dataCompressed:"1/1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60/1/61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120/1/121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180/1/181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240/1/241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300/1/301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360/1/361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420/1/421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480/1/481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540/1/541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600/1/601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660/1/661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720/1/721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780/1/781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840/1/841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900/1/901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960/1/961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1000,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020/1/1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080/1/1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140/1/1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200/1/1201,1202,1203,1204,1205,1206,1207,1208,1209,1210,1211,1212,1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260/1/1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320/1/1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380/1/1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440/1/1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500/1/1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560/1/1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620/1/1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680/1/1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740/1/1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800/1/1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860/1/1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920/1/1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980/1/1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040/1/2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100/1/2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160/1/2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220/1/2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280/1/2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300,2301,2302,2303,2304,2305,2306,2307,2308,2309,2310,2311,2312,2313,2314,2315,2316,2317,2318,2319,2320,2321,2322,2323,2324,2325,2326,2327,2328,2329,2330,2331,2332,2333,2334,2335,2336,2337,2338,2339,2340/1/2341,2342,2343,2344,2345,2346,2347,2348,2349,2350,2351,2352,2353,2354,2355,2356,2357,2358,2359,2360,2361,2362,2363,2364,2365,2366,2367,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383,2384,2385,2386,2387,2388,2389,2390,2391,2392,2393,2394,2395,2396,2397,2398,2399,2400/1/2401,2402,2403,2404,2405,2406,2407,2408,2409,2410,2411,2412,2413,2414,2415,2416,2417,2418,2419,2420,2421,2422,2423,2424,2425,2426,2427,2428,2429,2430,2431,2432,2433,2434,2435,2436,2437,2438,2439,2440,2441,2442,2443,2444,2445,2446,2447,2448,2449,2450,2451,2452,2453,2454,2455,2456,2457,2458,2459,2460/1/2461,2462,2463,2464,2465,2466,2467,2468,2469,2470,2471,2472,2473,2474,2475,2476,2477,2478,2479,2480,2481,2482,2483,2484,2485,2486,2487,2488,2489,2490,2491,2492,2493,2494,2495,2496,2497,2498,2499,2500,2501,2502,2503,2504,2505,2506,2507,2508,2509,2510,2511,2512,2513,2514,2515,2516,2517,2518,2519,2520/1/2521,2522,2523,2524,2525,2526,2527,2528,2529,2530,2531,2532,2533,2534,2535,2536,2537,2538,2539,2540,2541,2542,2543,2544,2545,2546,2547,2548,2549,2550,2551,2552,2553,2554,2555,2556,2557,2558,2559,2560,2561,2562,2563,2564,2565,2566,2567,2568,2569,2570,2571,2572,2573,2574,2575,2576,2577,2578,2579,2580/1/2581,2582,2583,2584,2585,2586,2587,2588,2589,2590,2591,2592,2593,2594,2595,2596,2597,2598,2599,2600,2601,2602,2603,2604,2605,2606,2607,2608,2609,2610,2611,2612,2613,2614,2615,2616,2617,2618,2619,2620,2621,2622,2623,2624,2625,2626,2627,2628,2629,2630,2631,2632,2633,2634,2635,2636,2637,2638,2639,2640/1/2641,2642,2643,2644,2645,2646,2647,2648,2649,2650,2651,2652,2653,2654,2655,2656,2657,2658,2659,2660,2661,2662,2663,2664,2665,2666,2667,2668,2669,2670,2671,2672,2673,2674,2675,2676,2677,2678,2679,2680,2681,2682,2683,2684,2685,2686,2687,2688,2689,2690,2691,2692,2693,2694,2695,2696,2697,2698,2699,2700/1/2701,2702,2703,2704,2705,2706,2707,2708,2709,2710,2711,2712,2713,2714,2715,2716,2717,2718,2719,2720,2721,2722,2723,2724,2725,2726,2727,2728,2729,2730,2731,2732,2733,2734,2735,2736,2737,2738,2739,2740,2741,2742,2743,2744,2745,2746,2747,2748,2749,2750,2751,2752,2753,2754,2755,2756,2757,2758,2759,2760/1/2761,2762,2763,2764,2765,2766,2767,2768,2769,2770,2771,2772,2773,2774,2775,2776,2777,2778,2779,2780,2781,2782,2783,2784,2785,2786,2787,2788,2789,2790,2791,2792,2793,2794,2795,2796,2797,2798,2799,2800,2801,2802,2803,2804,2805,2806,2807,2808,2809,2810,2811,2812,2813,2814,2815,2816,2817,2818,2819,2820/1/2821,2822,2823,2824,2825,2826,2827,2828,2829,2830,2831,2832,2833,2834,2835,2836,2837,2838,2839,2840,2841,2842,2843,2844,2845,2846,2847,2848,2849,2850,2851,2852,2853,2854,2855,2856,2857,2858,2859,2860,2861,2862,2863,2864,2865,2866,2867,2868,2869,2870,2871,2872,2873,2874,2875,2876,2877,2878,2879,2880/1/2881,2882,2883,2884,2885,2886,2887,2888,2889,2890,2891,2892,2893,2894,2895,2896,2897,2898,2899,2900,2901,2902,2903,2904,2905,2906,2907,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940/1/2941,2942,2943,2944,2945,2946,2947,2948,2949,2950,2951,2952,2953,2954,2955,2956,2957,2958,2959,2960,2961,2962,2963,2964,2965,2966,2967,2968,2969,2970,2971,2972,2973,2974,2975,2976,2977,2978,2979,2980,2981,2982,2983,2984,2985,2986,2987,2988,2989,2990,2991,2992,2993,2994,2995,2996,2997,2998,2999,3000/1/3001,3002,3003,3004,3005,3006,3007,3008,3009,3010,3011,3012,3013,3014,3015,3016,3017,3018,3019,3020,3021,3022,3023,3024,3025,3026,3027,3028,3029,3030,3031,3032,3033,3034,3035,3036,3037,3038,3039,3040,3041,3042,3043,3044,3045,3046,3047,3048,3049,3050,3051,3052,3053,3054,3055,3056,3057,3058,3059,3060/1/3061,3062,3063,3064,3065,3066,3067,3068,3069,3070,3071,3072,3073,3074,3075,3076,3077,3078,3079,3080,3081,3082,3083,3084,3085,3086,3087,3088,3089,3090,3091,3092,3093,3094,3095,3096,3097,3098,3099,3100,3101,3102,3103,3104,3105,3106,3107,3108,3109,3110,3111,3112,3113,3114,3115,3116,3117,3118,3119,3120/1/3121,3122,3123,3124,3125,3126,3127,3128,3129,3130,3131,3132,3133,3134,3135,3136,3137,3138,3139,3140,3141,3142,3143,3144,3145,3146,3147,3148,3149,3150,3151,3152,3153,3154,3155,3156,3157,3158,3159,3160,3161,3162,3163,3164,3165,3166,3167,3168,3169,3170,3171,3172,3173,3174,3175,3176,3177,3178,3179,3180/1/3181,3182,3183,3184,3185,3186,3187,3188,3189,3190,3191,3192,3193,3194,3195,3196,3197,3198,3199,3200,3201,3202,3203,3204,3205,3206,3207,3208,3209,3210,3211,3212,3213,3214,3215,3216,3217,3218,3219,3220,3221,3222,3223,3224,3225,3226,3227,3228,3229,3230,3231,3232,3233,3234,3235,3236,3237,3238,3239,3240/1/3241,3242,3243,3244,3245,3246,3247,3248,3249,3250,3251,3252,3253,3254,3255,3256,3257,3258,3259,3260,3261,3262,3263,3264,3265,3266,3267,3268,3269,3270,3271,3272,3273,3274,3275,3276,3277,3278,3279,3280,3281,3282,3283,3284,3285,3286,3287,3288,3289,3290,3291,3292,3293,3294,3295,3296,3297,3298,3299,3300/1/3301,3302,3303,3304,3305,3306,3307,3308,3309,3310,3311,3312,3313,3314,3315,3316,3317,3318,3319,3320,3321,3322,3323,3324,3325,3326,3327,3328,3329,3330,3331,3332,3333,3334,3335,3336,3337,3338,3339,3340,3341,3342,3343,3344,3345,3346,3347,3348,3349,3350,3351,3352,3353,3354,3355,3356,3357,3358,3359,3360/1/3361,3362,3363,3364,3365,3366,3367,3368,3369,3370,3371,3372,3373,3374,3375,3376,3377,3378,3379,3380,3381,3382,3383,3384,3385,3386,3387,3388,3389,3390,3391,3392,3393,3394,3395,3396,3397,3398,3399,3400,3401,3402,3403,3404,3405,3406,3407,3408,3409,3410,3411,3412,3413,3414,3415,3416,3417,3418,3419,3420/1/3421,3422,3423,3424,3425,3426,3427,3428,3429,3430,3431,3432,3433,3434,3435,3436,3437,3438,3439,3440,3441,3442,3443,3444,3445,3446,3447,3448,3449,3450,3451,3452,3453,3454,3455,3456,3457,3458,3459,3460,3461,3462,3463,3464,3465,3466,3467,3468,3469,3470,3471,3472,3473,3474,3475,3476,3477,3478,3479,3480/1/3481,3482,3483,3484,3485,3486,3487,3488,3489,3490,3491,3492,3493,3494,3495,3496,3497,3498,3499,3500,3501,3502,3503,3504,3505,3506,3507,3508,3509,3510,3511,3512,3513,3514,3515,3516,3517,3518,3519,3520,3521,3522,3523,3524,3525,3526,3527,3528,3529,3530,3531,3532,3533,3534,3535,3536,3537,3538,3539,3540/1/3541,3542,3543,3544,3545,3546,3547,3548,3549,3550,3551,3552,3553,3554,3555,3556,3557,3558,3559,3560,3561,3562,3563,3564,3565,3566,3567,3568,3569,3570,3571,3572,3573,3574,3575,3576,3577,3578,3579,3580,3581,3582,3583,3584,3585,3586,3587,3588,3589,3590,3591,3592,3593,3594,3595,3596,3597,3598,3599,3600",
dataFormat:"RLE"
},{
name:"collision",width:60,height:60,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,dataCompressed:"2/1x60/9/1x2,0x38,1x2,0x16,1x2/1/1x2,0x17,1x2,0x19,1x7,0x11,1x2/13/1x2,0x17,1x2,0x19,1x2,0x16,1x2/6/1x2,0x17,1x2,0x4,1,0x8,1,0x5,1x2,0x16,1x2/1/1x2,0x8,1x2,0x6,1x3,0x4,1,0x8,1,0x5,1x2,0x16,1x2/1/1x2,0x8,1x2,0x6,1x3,0x19,1x2,0x16,1x2/2/1x9,0,1x2,0x6,1x3,0x19,1x2,0x16,1x2/3/1x2,0x8,1x2,0x6,1x3,0x19,1x2,0x16,1x2/8/1x2,0x17,1x2,0x19,1x2,0x16,1x2/1/1x6,35,0x12,1x2,0x19,1x2,0x16,1x2/1/1x2,0x3,35,0x10,2,0x2,1x2,0x19,1x2,0x16,1x2/1/1x2,0x2,35,0x10,2,1,0x2,1x2,0x19,1x2,0x16,1x2/1/1x2,0,35,0x10,2,0,1,0x2,1x2,0x19,1x2,0x16,1x2/1/1x2,35,0x10,2,0x2,1,0x2,1x2,0x37,1x2/1/1x2,0x10,2,1x4,0x2,1x2,0x37,1x2/1/1x2,0x17,1x2,0x37,1x2/1/1x2,0x17,1x2,0x6,24,0x24,2,0x5,1x2/1/1x2,0x17,1x2,0x7,24,0x22,2,0x6,1x2/1/1x2,0x17,1x2,0x8,24,0x20,2,0x7,1x2/1/1x2,0x17,1x2,0x9,24,0x18,2,0x8,1x2/1/1x2,0x17,1x2,0x10,24,0x16,2,0x9,1x2/2/1x2,0x17,1x2,0x37,1x2",
dataFormat:"RLE"
},{
name:"tile",width:120,height:120,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/tile2.png",repeat:!1,preRender:!0,distance:"1",tilesize:8,foreground:!1,dataCompressed:"1/7019,7020,7021,7022,7023,7024,7023x2,7024,7025,7026,7027,7028,7029,7030,7031,7032,7033,7034,7035,7023,7024,7025,7023,7024,7025,7026,7027,7028,7029,7030,7031,7032,7033,7034,7035,7023,7024,7023,7024,7025,7026,7027,7028,7029,7030,7031,7032,7033,7034,7035,7022,7023,7024,7023,7024,7025,7026,7027,7028,7029,7030,7031,7032,7033,7034,7035,7022,7023,7024,7023,7024,7025,7026,7027,7028,7029,7030,7031,7032,8217,8218,8219,8220,7023,7022,7023,7024,7025,7023,7024,7025,7026,7027,7028,7029,7030,7031,7032,7033,7034,7035,7023,7024,7025,7026,7027,7028,7029,7030,7031,7032,7033,7034,7035,7036,7737,7738,7739,7740/1/7139,7140,7141,7142,7143,7144,7143x2,7144,7145,7146,7147,7148,7149,7150,7151,7152,7153,7154,7155,7143,7144,7145,7143,7144,7145,7146,7147,7148,7149,7150,7151,7152,7153,7154,7155,7143,7144,7143,7144,7145,7146,7147,7148,7149,7150,7151,7152,7153,7154,7155,7142,7143,7144,7143,7144,7145,7146,7147,7148,7149,7150,7151,7152,7153,7154,7155,7142,7143,7144,7143,7144,7145,7146,7147,7148,7149,7150,7151,7152,8337,8338,8339,8340,7143,7142,7143,7144,7145,7143,7144,7145,7146,7147,7148,7149,7150,7151,7152,7153,7154,7155,7143,7144,7145,7146,7147,7148,7149,7150,7151,7152,7153,7154,7155,7156,7857,7858,7859,7860/1/7259,7260,7261,7262,7263,7264,7263x2,7264,7265,7266,7267,7268,7269,7270,7271,7272,7273,7274,7275,7263,7264,7265,7263,7264,7265,7266,7267,7268,7269,7270,7271,7272,7273,7274,7275,7263,7264,7263,7264,7265,7266,7267,7268,7269,7270,7271,7272,7273,7274,7275,7262,7263,7264,7263,7264,7265,7266,7267,7268,7269,7270,7271,7272,7273,7274,7275,7262,7263,7264,7263,7264,7265,7266,7267,7268,7269,7270,7271,7272,8457,8458,8459,8460,7263,7262,7263,7264,7265,7263,7264,7265,7266,7267,7268,7269,7270,7271,7272,7273,7274,7275,7263,7264,7265,7266,7267,7268,7269,7270,7271,7272,7273,7274,7275,7276,7977,7978,7979,7980/1/7379,7380,7381,7382,7383,7384,7383x2,7384,7385,7386,7387,7388,7389,7390,7391,7392,7393,7394,7395,7383,7384,7385,7383,7384,7385,7386,7387,7388,7389,7390,7391,7392,7393,7394,7395,7383,7384,7383,7384,7385,7386,7387,7388,7389,7390,7391,7392,7393,7394,7395,7382,7383,7384,7383,7384,7385,7386,7387,7388,7389,7390,7391,7392,7393,7394,7395,7382,7383,7384,7383,7384,7385,7386,7387,7388,7389,7390,7391,7392,8577,8578,8579,8580,7383,7382,7383,7384,7385,7383,7384,7385,7386,7387,7388,7389,7390,7391,7392,7393,7394,7395,7383,7384,7385,7386,7387,7388,7389,7390,7391,7392,7393,7394,7395,7396,8097,8098,8099,8100/1/8217,8218,8219,8220,0x76,8697,8698,8699,8700,0x32,8217,8218,8219,8220/1/8337,8338,8339,8340,0x76,8817,8818,8819,8820,0x32,8337,8338,8339,8340/1/8457,8458,8459,8460,0x76,8937,8938,8939,8940,0x32,8457,8458,8459,8460/1/8577,8578,8579,8580,0x76,9057,9058,9059,9060,0x32,8577,8578,8579,8580/1/8697,8698,8699,8700,0x76,9177,9178,9179,9180,0x32,8697,8698,8699,8700/1/8817,8818,8819,8820,0x76,8697,8698,8699,8700,0x32,8817,8818,8819,8820/1/8937,8938,8939,8940,0x76,8817,8818,8819,8820,0x32,8937,8938,8939,8940/1/9057,9058,9059,9060,0x76,8937,8938,8939,8940,0x32,9057,9058,9059,9060/1/9177,9178,9179,9180,0x76,9057,9058,9059,9060,0x32,9177,9178,9179,9180/1/9297,9298,9299,9300,0x76,9177,9178,9179,9180,0x32,9297,9298,9299,9300/1/9417,9418,9419,9420,0x76,9297,9298,9299,9300,0x32,9417,9418,9419,9420/1/9537,9538,9539,9540,0x76,9417,9418,9419,9420,0x32,9537,9538,9539,9540/1/9657,9658,9659,9660,0x76,9537,9538,9539,9540,0x32,9657,9658,9659,9660/1/9777,9778,9779,9780,0x76,9657,9658,9659,9660,0x32,9777,9778,9779,9780/1/9897,9898,9899,9900,0x76,9777,9778,9779,9780,0x32,9897,9898,9899,9900/1/8097,8098,8099,8100,0x76,8097,8098,8099,8100,0x32,8097,8098,8099,8100/1/8217,8218,8219,8220,0x76,8817,8818,8819,8820,0x32,8217,8218,8219,8220/1/8337,8338,8339,8340,0x76,8937,8938,8939,8940,0x32,8337,8338,8339,8340/1/8457,8458,8459,8460,0x34,7737,7738,7739,7740,0x38,9057,9058,7233,7234,7235,7236,7237,7238,7239,7240,7241,7242,7243,7244,0x22,8457,8458,8459,8460/1/8577,8578,8579,8580,0x34,7857,7858,7859,7860,0x38,9177,9178,7353,7354,7355,7356,7357,7358,7359,7360,7361,7362,7363,7364,0x22,8577,8578,8579,8580/1/8697,8698,8699,8700,0x34,7977,7978,7979,7980,0x38,9297,9298,7473,7474,7475,7476,7477,7478,7479,7480,7481,7482,7483,7484,0x22,8697,8698,8699,8700/1/8817,8818,8819,8820,0x34,8097,8098,8099,8100,0x38,9417,9418,9419,9420,0x32,8817,8818,8819,8820/1/8937,8938,8939,8940,0x34,8217,8218,8219,8220,0x38,9537,9538,9539,9540,0x32,8937,8938,8939,8940/1/9057,9058,9059,9060,0x34,8337,8338,8339,8340,0x38,9657,9658,9659,9660,0x32,9057,9058,9059,9060/1/9177,9178,9179,9180,0x34,8457,8458,8459,8460,0x38,9777,9778,9779,9780,0x32,9177,9178,9179,9180/1/9297,9298,9299,9300,0x34,8577,8578,8579,8580,0x38,8097,8098,8099,8100,0x32,9297,9298,9299,9300/1/9417,9418,9419,9420,0x34,8697,8698,8699,8700,0x38,8217,8218,8219,8220,0x32,9417,9418,9419,9420/1/9537,9538,9539,9540,0x34,8817,8818,8819,8820,0x38,8337,8338,8339,8340,0x32,9537,9538,9539,9540/1/9657,9658,9659,9660,0x34,8937,8938,8939,8940,0x38,8457,8458,8459,8460,0x32,9657,9658,9659,9660/1/9777,9778,9779,9780,0x34,9057,9058,9059,9060,0x38,8577,8578,8579,8580,0x32,9777,9778,9779,9780/1/8097,8098,8099,8100,0x34,9177,9178,9179,9180,0x38,8697,8698,8699,8700,0x32,8097,8098,8099,8100/1/8217,8218,8219,8220,0x34,9297,9298,9299,9300,0x38,8817,8818,8819,8820,0x32,8217,8218,8219,8220/1/8337,8338,8339,8340,0x34,8337,8338,8339,8340,0x38,8937,8938,8939,8940,0x32,8337,8338,8339,8340/1/8457,8458,8459,8460,0x34,8457,8458,8459,8460,0x38,9057,9058,9059,9060,0x32,8457,8458,8459,8460/1/8577,8578,8579,8580,0x34,8577,8578,8579,8580,0x38,9177,9178,9179,9180,0x32,8577,8578,8579,8580/1/8697,8698,8699,8700,0x34,8697,8698,8699,8700,0x38,9297,9298,9299,9300,0x32,8697,8698,8699,8700/1/8817,8818,8819,8820,0x34,8817,8818,8819,8820,0x38,9417,9418,9419,9420,0x32,8817,8818,8819,8820/1/8937,8938,8939,8940,0x34,8937,8938,8939,8940,0x38,9537,9538,9539,9540,0x32,8937,8938,8939,8940/1/9057,9058,9059,9060,0x34,9057,9058,9059,9060,0x38,9657,9658,9659,9660,0x32,9057,9058,9059,9060/1/9177,9178,9179,9180,0x34,9177,9178,9179,9180,0x38,9777,9778,9779,9780,0x32,9177,9178,9179,9180/1/9297,9298,9299,9300,0x34,9297,9298,9299,9300,0x38,8097,8098,8099,8100,0x32,9297,9298,9299,9300/1/9417,9418,9419,9420,0x34,9417,9418,9419,9420,0x38,8217,8218,8219,8220,0x32,9417,9418,9419,9420/1/9537,9538,9539,9540,0x34,9537,9538,9539,9540,0x38,8337,8338,8339,8340,0x32,9537,9538,9539,9540/1/9657,9658,9659,9660,0x34,9657,9658,9659,9660,0x38,8457,8458,8459,8460,0x32,9657,9658,9659,9660/1/9777,9778,9779,9780,0x34,9777,9778,9779,9780,0x38,8577,8578,8579,8580,0x32,9777,9778,9779,9780/1/8097,8098,8099,8100,0x34,8097,8098,8099,8100,0x38,8697,8698,8699,8700,0x32,8097,8098,8099,8100/1/8217,8218,8219,8220,0x34,8217,8218,8219,8220,0x38,8817,8818,8819,8820,0x32,8217,8218,8219,8220/1/8337,8338,8339,8340,0x34,8337,8338,8339,8340,0x38,8937,8938,8939,8940,0x32,8337,8338,8339,8340/1/8457,8458,8459,8460,0x34,8457,8458,8459,8460,0x38,9057,9058,9059,9060,0x32,8457,8458,8459,8460/1/8577,8578,8579,8580,0x34,8577,8578,8579,8580,0x38,9177,9178,9179,9180,0x32,8577,8578,8579,8580/1/8697,8698,8699,8700,0x34,8697,8698,8699,8700,0x38,9297,9298,9299,9300,0x32,8697,8698,8699,8700/1/8817,8818,8819,8820,0x34,8817,8818,8819,8820,0x38,9417,9418,9419,9420,0x32,8817,8818,8819,8820/1/8937,8938,8939,8940,0x34,8937,8938,8939,8940,0x38,9537,9538,9539,9540,0x32,8937,8938,8939,8940/1/9057,9058,9059,9060,0x34,9057,9058,9059,9060,0x38,9657,9658,9659,9660,0x32,9057,9058,9059,9060/1/9177,9178,9179,9180,0x34,9177,9178,9179,9180,0x38,9777,9778,9779,9780,0x32,9177,9178,9179,9180/1/9297,9298,9299,9300,0x34,9297,9298,9299,9300,0x38,8097,8098,8099,8100,0x32,9297,9298,9299,9300/1/9417,9418,9419,9420,0x34,9417,9418,9419,9420,0x38,8217,8218,8219,8220,0x32,9417,9418,9419,9420/1/9537,9538,9539,9540,0x34,9537,9538,9539,9540,0x38,8337,8338,8339,8340,0x32,9537,9538,9539,9540/1/9657,9658,9659,9660,0x34,9657,9658,9659,9660,0x38,8457,8458,8459,8460,0x32,9657,9658,9659,9660/1/9777,9778,9779,9780,0x34,9777,9778,9779,9780,0x38,8577,8578,8579,8580,0x32,9777,9778,9779,9780/1/8097,8098,8099,8100,0x34,8097,8098,8099,8100,0x38,8697,8698,8699,8700,0x32,8097,8098,8099,8100/1/8217,8218,8219,8220,0x34,8217,8218,8219,8220,0x38,8817,8818,8819,8820,0x32,8217,8218,8219,8220/1/8337,8338,8339,8340,0x34,8337,8338,8339,8340,0x38,8097,8098,8099,8100,0x32,8337,8338,8339,8340/1/8457,8458,8459,8460,0x34,8457,8458,8459,8460,0x38,8217,8218,8219,8220,0x32,8457,8458,8459,8460/1/8577,8578,8579,8580,0x34,8577,8578,8579,8580,0x38,8337,8338,8339,8340,0x32,8577,8578,8579,8580/1/8697,8698,8699,8700,0x34,8697,8698,8699,8700,0x38,8457,8458,8459,8460,0x32,8697,8698,8699,8700/1/8817,8818,8819,8820,0x34,8817,8818,8819,8820,0x38,8577,8578,8579,8580,0x32,8817,8818,8819,8820/1/8937,8938,8939,8940,0x34,8937,8938,8939,8940,0x38,8697,8698,8699,8700,0x32,8937,8938,8939,8940/1/9057,9058,9059,9060,0x34,9057,9058,9059,9060,0x38,8817,8818,8819,8820,0x32,9057,9058,9059,9060/1/9177,9178,9179,9180,0x34,9177,9178,9179,9180,0x38,8937,8938,8939,8940,0x32,9177,9178,9179,9180/1/9297,9298,9299,9300,0x34,9297,9298,9299,9300,0x38,9057,9058,9059,9060,0x32,9297,9298,9299,9300/1/9417,9418,9419,9420,0x34,9417,9418,9419,9420,0x38,9177,9178,9179,9180,0x32,9417,9418,9419,9420/1/9537,9538,9539,9540,0x34,9537,9538,9539,9540,0x38,9297,9298,9299,9300,0x32,9537,9538,9539,9540/1/9657,9658,9659,9660,0x34,9657,9658,9659,9660,0x38,9417,9418,9419,9420,0x32,9657,9658,9659,9660/1/9777,9778,9779,9780,0x34,9777,9778,9779,9780,0x38,9537,9538,9539,9540,0x32,9777,9778,9779,9780/1/8097,8098,8099,8100,0x34,8097,8098,8099,8100,0x38,9657,9658,9659,9660,0x32,8097,8098,8099,8100/1/8217,8218,8219,8220,0x34,8217,8218,8219,8220,0x38,9777,9778,9779,9780,0x32,8217,8218,8219,8220/1/8337,8338,8339,8340,0x34,8337,8338,8339,8340,0x38,8097,8098,8099,8100,0x32,8337,8338,8339,8340/1/8457,8458,8459,8460,0x34,8457,8458,8459,8460,0x38,8217,8218,8219,8220,0x32,8457,8458,8459,8460/1/8577,8578,8579,8580,0x34,8577,8578,8579,8580,0x38,8337,8338,8339,8340,0x32,8577,8578,8579,8580/1/8697,8698,8699,8700,0x34,8697,8698,8699,8700,0x38,8457,8458,8459,8460,0x32,8697,8698,8699,8700/1/8817,8818,8819,8820,0x34,8817,8818,8819,8820,0x38,8577,8578,8579,8580,0x32,8817,8818,8819,8820/1/8097,8098,8099,8100,0x34,8097,8098,8099,8100,0x38,8697,8698,8699,8700,0x32,8097,8098,8099,8100/1/8217,8218,8219,8220,0x34,8217,8218,8219,8220,0x38,8817,8818,8819,8820,0x32,8217,8218,8219,8220/1/8337,8338,8339,8340,0x34,8337,8338,8339,8340,0x38,8937,8938,8939,8940,0x32,8337,8338,8339,8340/1/8457,8458,8459,8460,0x34,8457,8458,8459,8460,0x38,9057,9058,9059,9060,0x32,8457,8458,8459,8460/1/8577,8578,8579,8580,0x34,8577,8578,8579,8580,0x38,9177,9178,9179,9180,0x32,8577,8578,8579,8580/1/8697,8698,8699,8700,0x34,8697,8698,8699,8700,0x38,9297,9298,9299,9300,0x32,8697,8698,8699,8700/1/8817,8818,8819,8820,4595,4596,4597,4598,4599,4600,4601,4602,4603,4604,0x24,8817,8818,8819,8820,0x38,9417,9418,9419,9420,0x32,8817,8818,8819,8820/1/8937,8938,8939,8940,4715,4716,4717,4718,4719,4720,4721,4722,4723,4724,0x24,8937,8938,8939,8940,0x38,9537,9538,9539,9540,0x32,8937,8938,8939,8940/1/9057,9058,9059,9060,4835,4836,4837,4838,4839,4840,4841,4842,4843,4844,0x10,5927,5928,5929,5930,5931,5932,5933,5934,5935,5936,0x4,9057,9058,9059,9060,0x38,9657,9658,9659,9660,0x32,9057,9058,9059,9060/1/9177,9178,9179,9180,4955,4956,4957,4958,4959,4960,4961,4962,4963,4964,0x10,6047,6048,6049,6050,6051,6052,6053,6054,6055,6056,0x4,9177,9178,9179,9180,0x38,9777,9778,9779,9780,0x32,9177,9178,9179,9180/1/9297,9298,9299,9300,5075,5076,5077,5078,5079,5080,5081,5082,5083,5084,0x10,6167,6168,6169,6170,6171,6172,6173,6174,6175,6176,0x4,9297,9298,9299,9300,0x38,9897,9898,9899,9900,0x32,9297,9298,9299,9300/1/9417,9418,9419,9420,5195,5196,5197,5198,5199,5200,5201,5202,5203,5204,0x10,6287,6288,6289,6290,6291,6292,6293,6294,6295,6296,0x4,9417,9418,9419,9420,0x38,10017,10018,10019,10020,0x32,9417,9418,9419,9420/1/9537,9538,9539,9540,5315,5316,5317,5318,5319,5320,5321,5322,5323,5324,0x10,6407,6408,6409,6410,6411,6412,6413,6414,6415,6416,0x4,9537,9538,9539,9540,0x38,10137,10138,10139,10140,0x32,9537,9538,9539,9540/1/9657,9658,9659,9660,5435,5436,5437,5438,5439,5440,5441,5442,5443,5444,0x10,6527,6528,6529,6530,6531,6532,6533,6534,6535,6536,0x4,9657,9658,9659,9660,0x38,10257,10258,10259,10260,0x32,9657,9658,9659,9660/1/9777,9778,9779,9780,5555,5556,5557,5558,5559,5560,5561,5562,5563,5564,0x10,6647,6648,6649,6650,6651,6652,6653,6654,6655,6656,0x4,9777,9778,9779,9780,0x74,9777,9778,9779,9780/1/8097,8098,8099,8100,5675,5676,5677,5678,5679,5680,5681,5682,5683,5684,0x10,6767,6768,6769,6770,6771,6772,6773,6774,6775,6776,0x4,8097,8098,8099,8100,0x74,8097,8098,8099,8100/1/8217,8218,8219,8220,0x20,6887,6888,6889,6890,6891,6892,6893,6894,6895,6896,0x4,8217,8218,8219,8220,0x74,8217,8218,8219,8220/1/8337,8338,8339,8340,0x20,7007,7008,7009,7010,7011,7012,7013,7014,7015,7016,0x4,8337,8338,8339,8340,0x74,8337,8338,8339,8340/1/8457,8458,8459,8460,0x34,8457,8458,8459,8460,0x74,8457,8458,8459,8460/1/8577,8578,8579,8580,0x34,8577,8578,8579,8580,0x74,8577,8578,8579,8580/1/8697,8698,8699,8700,0x34,8697,8698,8699,8700,0x55,6047,6048,6049,6050,6051,6052,6053,6054,6055,6056,0x9,8697,8698,8699,8700/1/8817,8818,8819,8820,0x34,8817,8818,8819,8820,0x12,6035,6036,6037,6038,6039,6040,6041,6042,6043,6044,0x33,6167,6168,6169,6170,6171,6172,6173,6174,6175,6176,0x9,8817,8818,8819,8820/1/8937,8938,8939,8940,0x34,8937,8938,8939,8940,0x12,6155,6156,6157,6158,6159,6160,6161,6162,6163,6164,0x33,6287,6288,6289,6290,6291,6292,6293,6294,6295,6296,0x9,8937,8938,8939,8940/1/9057,9058,9059,9060,0x34,9057,9058,9059,9060,0x12,6275,6276,6277,6278,6279,6280,6281,6282,6283,6284,0x33,6407,6408,6409,6410,6411,6412,6413,6414,6415,6416,0x9,9057,9058,9059,9060/1/9177,9178,9179,9180,0x34,9177,9178,9179,9180,0x12,6395,6396,6397,6398,6399,6400,6401,6402,6403,6404,0x33,6527,6528,6529,6530,6531,6532,6533,6534,6535,6536,0x9,9177,9178,9179,9180/1/9297,9298,9299,9300,0x34,9297,9298,9299,9300,0x12,6515,6516,6517,6518,6519,6520,6521,6522,6523,6524,0x33,6647,6648,6649,6650,6651,6652,6653,6654,6655,6656,0x9,9297,9298,9299,9300/1/9417,9418,9419,9420,0x34,9417,9418,9419,9420,0x12,6635,6636,6637,6638,6639,6640,6641,6642,6643,6644,0x33,6767,6768,6769,6770,6771,6772,6773,6774,6775,6776,0x9,9417,9418,9419,9420/1/9537,9538,9539,9540,0x34,9537,9538,9539,9540,0x12,6755,6756,6757,6758,6759,6760,6761,6762,6763,6764,0x33,6887,6888,6889,6890,6891,6892,6893,6894,6895,6896,0x9,9537,9538,9539,9540/1/9657,9658,9659,9660,0x34,9657,9658,9659,9660,0x12,6875,6876,6877,6878,6879,6880,6881,6882,6883,6884,0x33,7007,7008,7009,7010,7011,7012,7013,7014,7015,7016,0x9,9657,9658,9659,9660/1/9777,9778,9779,9780,0x34,9777,9778,9779,9780,0x12,6995,6996,6997,6998,6999,7000,7001,7002,7003,7004,0x33,7127,7128,7129,7130,7131,7132,7133,7134,7135,7136,0x9,9777,9778,9779,9780/1/9897,9898,9899,9900,0x34,9897,9898,9899,9900,0x12,7115,7116,7117,7118,7119,7120,7121,7122,7123,7124,0x52,9897,9898,9899,9900/1/10017,10018,10019,10020,0x34,10017,10018,10019,10020,0x74,10017,10018,10019,10020/1/10137,10138,10139,10140,0x34,10137,10138,10139,10140,0x74,10137,10138,10139,10140/1/10257,10258,10259,10260,0x34,10257,10258,10259,10260,0x74,10257,10258,10259,10260",
dataFormat:"RLE"
}]
};
LevelLevel14Resources=[new ig.Image("media/graphics/backgrounds/BG 1.png"),new ig.Image("media/graphics/backgrounds/tile2.png")]
});
ig.baked=!0;

ig.module("game.levels.level-15").requires("impact.image","game.entities.CPU","game.entities.obstacles-gate","game.entities.goal","game.entities.char","game.entities.cannon","game.entities.yarn").defines(function(){
LevelLevel15={
entities:[{
type:"EntityCPU",x:-132,y:208
},{
type:"EntityObstaclesGate",x:38,y:770
},{
type:"EntityGoal",x:332,y:532
},{
type:"EntityChar",x:95,y:888
},{
type:"EntityCannon",x:96,y:887,settings:{
power:1E3,startingAngle:"Math.PI/4",maxTurn:"Math.PI/2"
}
},{
type:"EntityCannon",x:412,
y:811,settings:{
goround:1
}
},{
type:"EntityYarn",x:612,y:816
},{
type:"EntityYarn",x:408,y:636
},{
type:"EntityYarn",x:76,y:336
}],layer:[{
name:"background",width:60,height:60,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/BG 1.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,dataCompressed:"1/1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60/1/61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120/1/121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180/1/181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240/1/241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300/1/301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360/1/361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420/1/421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480/1/481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540/1/541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600/1/601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660/1/661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720/1/721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780/1/781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840/1/841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900/1/901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960/1/961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1000,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020/1/1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080/1/1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140/1/1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200/1/1201,1202,1203,1204,1205,1206,1207,1208,1209,1210,1211,1212,1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260/1/1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320/1/1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380/1/1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440/1/1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500/1/1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560/1/1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620/1/1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680/1/1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740/1/1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800/1/1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860/1/1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920/1/1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980/1/1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040/1/2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100/1/2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160/1/2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220/1/2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280/1/2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300,2301,2302,2303,2304,2305,2306,2307,2308,2309,2310,2311,2312,2313,2314,2315,2316,2317,2318,2319,2320,2321,2322,2323,2324,2325,2326,2327,2328,2329,2330,2331,2332,2333,2334,2335,2336,2337,2338,2339,2340/1/2341,2342,2343,2344,2345,2346,2347,2348,2349,2350,2351,2352,2353,2354,2355,2356,2357,2358,2359,2360,2361,2362,2363,2364,2365,2366,2367,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383,2384,2385,2386,2387,2388,2389,2390,2391,2392,2393,2394,2395,2396,2397,2398,2399,2400/1/2401,2402,2403,2404,2405,2406,2407,2408,2409,2410,2411,2412,2413,2414,2415,2416,2417,2418,2419,2420,2421,2422,2423,2424,2425,2426,2427,2428,2429,2430,2431,2432,2433,2434,2435,2436,2437,2438,2439,2440,2441,2442,2443,2444,2445,2446,2447,2448,2449,2450,2451,2452,2453,2454,2455,2456,2457,2458,2459,2460/1/2461,2462,2463,2464,2465,2466,2467,2468,2469,2470,2471,2472,2473,2474,2475,2476,2477,2478,2479,2480,2481,2482,2483,2484,2485,2486,2487,2488,2489,2490,2491,2492,2493,2494,2495,2496,2497,2498,2499,2500,2501,2502,2503,2504,2505,2506,2507,2508,2509,2510,2511,2512,2513,2514,2515,2516,2517,2518,2519,2520/1/2521,2522,2523,2524,2525,2526,2527,2528,2529,2530,2531,2532,2533,2534,2535,2536,2537,2538,2539,2540,2541,2542,2543,2544,2545,2546,2547,2548,2549,2550,2551,2552,2553,2554,2555,2556,2557,2558,2559,2560,2561,2562,2563,2564,2565,2566,2567,2568,2569,2570,2571,2572,2573,2574,2575,2576,2577,2578,2579,2580/1/2581,2582,2583,2584,2585,2586,2587,2588,2589,2590,2591,2592,2593,2594,2595,2596,2597,2598,2599,2600,2601,2602,2603,2604,2605,2606,2607,2608,2609,2610,2611,2612,2613,2614,2615,2616,2617,2618,2619,2620,2621,2622,2623,2624,2625,2626,2627,2628,2629,2630,2631,2632,2633,2634,2635,2636,2637,2638,2639,2640/1/2641,2642,2643,2644,2645,2646,2647,2648,2649,2650,2651,2652,2653,2654,2655,2656,2657,2658,2659,2660,2661,2662,2663,2664,2665,2666,2667,2668,2669,2670,2671,2672,2673,2674,2675,2676,2677,2678,2679,2680,2681,2682,2683,2684,2685,2686,2687,2688,2689,2690,2691,2692,2693,2694,2695,2696,2697,2698,2699,2700/1/2701,2702,2703,2704,2705,2706,2707,2708,2709,2710,2711,2712,2713,2714,2715,2716,2717,2718,2719,2720,2721,2722,2723,2724,2725,2726,2727,2728,2729,2730,2731,2732,2733,2734,2735,2736,2737,2738,2739,2740,2741,2742,2743,2744,2745,2746,2747,2748,2749,2750,2751,2752,2753,2754,2755,2756,2757,2758,2759,2760/1/2761,2762,2763,2764,2765,2766,2767,2768,2769,2770,2771,2772,2773,2774,2775,2776,2777,2778,2779,2780,2781,2782,2783,2784,2785,2786,2787,2788,2789,2790,2791,2792,2793,2794,2795,2796,2797,2798,2799,2800,2801,2802,2803,2804,2805,2806,2807,2808,2809,2810,2811,2812,2813,2814,2815,2816,2817,2818,2819,2820/1/2821,2822,2823,2824,2825,2826,2827,2828,2829,2830,2831,2832,2833,2834,2835,2836,2837,2838,2839,2840,2841,2842,2843,2844,2845,2846,2847,2848,2849,2850,2851,2852,2853,2854,2855,2856,2857,2858,2859,2860,2861,2862,2863,2864,2865,2866,2867,2868,2869,2870,2871,2872,2873,2874,2875,2876,2877,2878,2879,2880/1/2881,2882,2883,2884,2885,2886,2887,2888,2889,2890,2891,2892,2893,2894,2895,2896,2897,2898,2899,2900,2901,2902,2903,2904,2905,2906,2907,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940/1/2941,2942,2943,2944,2945,2946,2947,2948,2949,2950,2951,2952,2953,2954,2955,2956,2957,2958,2959,2960,2961,2962,2963,2964,2965,2966,2967,2968,2969,2970,2971,2972,2973,2974,2975,2976,2977,2978,2979,2980,2981,2982,2983,2984,2985,2986,2987,2988,2989,2990,2991,2992,2993,2994,2995,2996,2997,2998,2999,3000/1/3001,3002,3003,3004,3005,3006,3007,3008,3009,3010,3011,3012,3013,3014,3015,3016,3017,3018,3019,3020,3021,3022,3023,3024,3025,3026,3027,3028,3029,3030,3031,3032,3033,3034,3035,3036,3037,3038,3039,3040,3041,3042,3043,3044,3045,3046,3047,3048,3049,3050,3051,3052,3053,3054,3055,3056,3057,3058,3059,3060/1/3061,3062,3063,3064,3065,3066,3067,3068,3069,3070,3071,3072,3073,3074,3075,3076,3077,3078,3079,3080,3081,3082,3083,3084,3085,3086,3087,3088,3089,3090,3091,3092,3093,3094,3095,3096,3097,3098,3099,3100,3101,3102,3103,3104,3105,3106,3107,3108,3109,3110,3111,3112,3113,3114,3115,3116,3117,3118,3119,3120/1/3121,3122,3123,3124,3125,3126,3127,3128,3129,3130,3131,3132,3133,3134,3135,3136,3137,3138,3139,3140,3141,3142,3143,3144,3145,3146,3147,3148,3149,3150,3151,3152,3153,3154,3155,3156,3157,3158,3159,3160,3161,3162,3163,3164,3165,3166,3167,3168,3169,3170,3171,3172,3173,3174,3175,3176,3177,3178,3179,3180/1/3181,3182,3183,3184,3185,3186,3187,3188,3189,3190,3191,3192,3193,3194,3195,3196,3197,3198,3199,3200,3201,3202,3203,3204,3205,3206,3207,3208,3209,3210,3211,3212,3213,3214,3215,3216,3217,3218,3219,3220,3221,3222,3223,3224,3225,3226,3227,3228,3229,3230,3231,3232,3233,3234,3235,3236,3237,3238,3239,3240/1/3241,3242,3243,3244,3245,3246,3247,3248,3249,3250,3251,3252,3253,3254,3255,3256,3257,3258,3259,3260,3261,3262,3263,3264,3265,3266,3267,3268,3269,3270,3271,3272,3273,3274,3275,3276,3277,3278,3279,3280,3281,3282,3283,3284,3285,3286,3287,3288,3289,3290,3291,3292,3293,3294,3295,3296,3297,3298,3299,3300/1/3301,3302,3303,3304,3305,3306,3307,3308,3309,3310,3311,3312,3313,3314,3315,3316,3317,3318,3319,3320,3321,3322,3323,3324,3325,3326,3327,3328,3329,3330,3331,3332,3333,3334,3335,3336,3337,3338,3339,3340,3341,3342,3343,3344,3345,3346,3347,3348,3349,3350,3351,3352,3353,3354,3355,3356,3357,3358,3359,3360/1/3361,3362,3363,3364,3365,3366,3367,3368,3369,3370,3371,3372,3373,3374,3375,3376,3377,3378,3379,3380,3381,3382,3383,3384,3385,3386,3387,3388,3389,3390,3391,3392,3393,3394,3395,3396,3397,3398,3399,3400,3401,3402,3403,3404,3405,3406,3407,3408,3409,3410,3411,3412,3413,3414,3415,3416,3417,3418,3419,3420/1/3421,3422,3423,3424,3425,3426,3427,3428,3429,3430,3431,3432,3433,3434,3435,3436,3437,3438,3439,3440,3441,3442,3443,3444,3445,3446,3447,3448,3449,3450,3451,3452,3453,3454,3455,3456,3457,3458,3459,3460,3461,3462,3463,3464,3465,3466,3467,3468,3469,3470,3471,3472,3473,3474,3475,3476,3477,3478,3479,3480/1/3481,3482,3483,3484,3485,3486,3487,3488,3489,3490,3491,3492,3493,3494,3495,3496,3497,3498,3499,3500,3501,3502,3503,3504,3505,3506,3507,3508,3509,3510,3511,3512,3513,3514,3515,3516,3517,3518,3519,3520,3521,3522,3523,3524,3525,3526,3527,3528,3529,3530,3531,3532,3533,3534,3535,3536,3537,3538,3539,3540/1/3541,3542,3543,3544,3545,3546,3547,3548,3549,3550,3551,3552,3553,3554,3555,3556,3557,3558,3559,3560,3561,3562,3563,3564,3565,3566,3567,3568,3569,3570,3571,3572,3573,3574,3575,3576,3577,3578,3579,3580,3581,3582,3583,3584,3585,3586,3587,3588,3589,3590,3591,3592,3593,3594,3595,3596,3597,3598,3599,3600",
dataFormat:"RLE"
},{
name:"collision",width:60,height:60,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,dataCompressed:"2/1x60/16/1x2,0x56,1x2/1/1x30,0x28,1x2/1/1x2,0x2,35,0x24,1,0x28,1x2/1/1x2,0,35,0x25,1,0x28,1x2/1/1x2,35,0x26,1,0x28,1x2/6/1x2,0x27,1,0x28,1x2/1/1x2,0x7,1x2,24,0x17,1,0x28,1x2/1/1x2,0x7,1x2,0,24,0x16,1,0x28,1x2/1/1x2,0x7,1x2,0x2,24,0x15,1,0x28,1x2/1/1x2,0x7,1x2,0x3,24,0x14,1,0x28,1x2/1/1x2,0x7,1x2,0x4,24,0x13,1,0x28,1x2/1/1x2,0x7,1x2,0x5,24,0x12,1,0x28,1x2/1/1x2,0x7,1x2,0x6,24,0x11,1,0x28,1x2/1/1x2,0x7,1x2,0x7,24,0x10,1,0x28,1x2/1/1x2,0x7,1x2,0x8,1x12,0x27,1x2/1/1x2,0x7,1x2,0x11,1x9,0x27,1x2/1/1x2,0x7,1x2,0x11,35,0x6,1x2,0x27,1x2/1/1x2,0x7,1x2,0x10,35,0x7,1x2,0x27,1x2/1/1x2,0x7,1x2,0x9,35,0x8,1x2,0x27,1x2/1/1x2,0x7,1x2,0x8,35,0x9,1x2,0x27,1x2/1/1x2,0x7,1x2,0x7,35,0x10,1x2,0x27,1x2/1/1x2,0x7,1x2,0x6,35,0x11,1x2,0x27,1x2/1/1x2,0x7,1x2,0x5,35,0x5,2,1,0x5,1x2,0x27,1x2/1/1x2,0x7,1x2,0x4,35,0x5,2,1x2,0x5,1x2,0x27,1x2/1/1x2,0x7,1x2,0x3,35,0x5,2,0,1x2,0x5,1x2,0x27,1x2/1/1x2,0x7,1x2,0x2,35,0x5,2,0x2,1x2,0x5,1x2,0x27,1x2/1/1x2,0x7,1x2,0,35,0x5,2,0x3,1x2,0x5,1x15,0x14,1x2/1/1x2,0x7,1x2,35,0x5,2,0x4,1x2,0x15,13,0x2,1x2,0x14,1x2/1/1x2,0x7,1,35,0x5,2,0x5,1x2,0x16,13,0,1x2,0x14,1x2/1/1x2,0x13,2,0x6,1x2,0x17,13,1x2,0x14,1x2/1/1x2,0x12,2,0x7,1x2,0x18,1x2,0x14,1x2/1/1x2,0x11,2,1x22,0x6,1x2,0x14,1x2/1/1x2,0x11,1x23,0x6,1x2,0x14,1x2/1/1x2,0x40,1x2,0x14,1x2/1/1x2,0x39,2,0x16,1x2/1/1x2,0x38,2,0x17,1x2/1/1x2,0x37,2,0x18,1x2/1/1x60",
dataFormat:"RLE"
},{
name:"tile",width:120,height:120,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/tile2.png",repeat:!1,preRender:!0,distance:"1",tilesize:8,foreground:!1,dataCompressed:"1/7019,7020,7021,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7032,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7024,7025,7026,7027,7028,7029,7030,7031,7032,7033,7034,7035,7036,7037,7038,7039,7040/1/7139,7140,7141,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7152,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7144,7145,7146,7147,7148,7149,7150,7151,7152,7153,7154,7155,7156,7157,7158,7159,7160/1/7259,7260,7261,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7272,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7263,7264,7265,7266,7267,7268,7269,7270,7271,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7264,7265,7266,7267,7268,7269,7270,7271,7272,7273,7274,7275,7276,7277,7278,7279,7280/1/7379,7380,7381,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7392,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7383,7384,7385,7386,7387,7388,7389,7390,7391,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7384,7385,7386,7387,7388,7389,7390,7391,7392,7393,7394,7395,7396,7397,7398,7399,7400/1/8217,8218,8219,8220,0x54,2129,2130,0x56,8217,8218,8219,8220/1/8337,8338,8339,8340,0x54,2189,2190,0x56,8337,8338,8339,8340/1/8457,8458,8459,8460,0x54,2249,2250,0x56,8457,8458,8459,8460/1/8577,8578,8579,8580,0x54,2309,2310,0x56,8577,8578,8579,8580/1/8697,8698,8699,8700,0x54,2369,2370,0x56,8697,8698,8699,8700/1/8817,8818,8819,8820,0x54,2189,2190,0x56,8817,8818,8819,8820/1/8937,8938,8939,8940,0x54,2249,2250,0x56,8937,8938,8939,8940/1/9057,9058,9059,9060,0x54,2309,2310,0x56,8097,8098,8099,8100/1/9177,9178,9179,9180,0x54,2069,2070,0x56,8217,8218,8219,8220/1/8097,8098,8099,8100,0x54,2069,2070,0x56,8337,8338,8339,8340/1/8217,8218,8219,8220,0x54,2129,2130,0x56,8457,8458,8459,8460/1/8337,8338,8339,8340,0x54,2069,2070,0x56,8577,8578,8579,8580/1/8457,8458,8459,8460,0x54,2069,2070,0x56,8697,8698,8699,8700/1/8577,8578,8579,8580,0x54,2069,2070,0x56,8817,8818,8819,8820/1/8697,8698,8699,8700,0x54,2069,2070,0x56,8937,8938,8939,8940/1/8817,8818,8819,8820,0x54,2069,2070,0x56,9057,9058,9059,9060/1/8937,8938,8939,8940,0x54,2069,2070,0x56,9177,9178,9179,9180/1/9057,9058,9059,9060,0x54,2069,2070,0x56,8097,8098,8099,8100/1/9177,9178,9179,9180,0x53,1284,1770,1771,0x56,8217,8218,8219,8220/1/9297,9298,9299,9300,0x53,1284,1830,1831,0x56,8337,8338,8339,8340/1/9417,9418,9419,9420,0x53,1284,2069,2070,0x56,8457,8458,8459,8460/1/8097,8098,8099,8100,0x53,1284,2129,2130,0x56,8577,8578,8579,8580/1/8217,8218,8219,8220,0x53,1284,2069,2070,0x56,8697,8698,8699,8700/1/8337,8338,8339,8340,0x53,1284,2069,2070,0x56,8817,8818,8819,8820/1/8457,8458,8459,8460,0x53,1284,2069,2070,0x56,8937,8938,8939,8940/1/8577,8578,8579,8580,0x53,1344,2069,2070,0x56,9057,9058,9059,9060/1/8697,8698,8699,8700,0x53,1404,2069,2070,0x56,9177,9178,9179,9180/1/8817,8818,8819,8820,0x54,2069,2070,0x56,8097,8098,8099,8100/1/8937,8938,8939,8940,0x54,2069,2070,0x56,8217,8218,8219,8220/1/9057,9058,9059,9060,0x54,2069,2070,0x56,8337,8338,8339,8340/1/7019,7020,7021,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7032,7033,7023,7024,7025,7026,7027,7028,7029,7030,7031,7032,7023,7024,7025,7026,7027,7028,7029,7030,7031,7032,7023,7024,7025,7026,7027,7028,7029,7030,7031,7032,7024,7025,7026,7027,7028,7029,7030,7031,7032,7033,7034,7035,7036,7037,7038,7039,7040,0x54,8457,8458,8459,8460/1/7139,7140,7141,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7152,7153,7143,7144,7145,7146,7147,7148,7149,7150,7151,7152,7143,7144,7145,7146,7147,7148,7149,7150,7151,7152,7143,7144,7145,7146,7147,7148,7149,7150,7151,7152,7144,7145,7146,7147,7148,7149,7150,7151,7152,7153,7154,7155,7156,7157,7158,7159,7160,0x54,8577,8578,8579,8580/1/7259,7260,7261,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7272,7273,7263,7264,7265,7266,7267,7268,7269,7270,7271,7272,7263,7264,7265,7266,7267,7268,7269,7270,7271,7272,7263,7264,7265,7266,7267,7268,7269,7270,7271,7272,7264,7265,7266,7267,7268,7269,7270,7271,7272,7273,7274,7275,7276,7277,7278,7279,7280,0x54,8697,8698,8699,8700/1/7379,7380,7381,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7392,7393,7383,7384,7385,7386,7387,7388,7389,7390,7391,7392,7383,7384,7385,7386,7387,7388,7389,7390,7391,7392,7383,7384,7385,7386,7387,7388,7389,7390,7391,7392,7384,7385,7386,7387,7388,7389,7390,7391,7392,7393,7394,7395,7396,7397,7398,7399,7400,0x54,8817,8818,8819,8820/1/8217,8218,8219,8220,4837,4838,5077,5078,5079,5080,5081,5082,0x46,7977,7978,7979,7980,0x54,8937,8938,8939,8940/1/8337,8338,8339,8340,4957,4958,5197,5198,5199,5200,5201,5202,0x46,8097,8098,8099,8100,0x54,9057,9058,9059,9060/1/8457,8458,8459,8460,5077,5078,5317,5318,5319,5320,5321,5322,0x46,8217,8218,8219,8220,0x54,9177,9178,9179,9180/1/8577,8578,8579,8580,5197,5198,5437,5438,5439,5440,5441,5442,0x46,8097,8098,8099,8100,0x54,8097,8098,8099,8100/1/8697,8698,8699,8700,5317,5318,5557,5558,5559,5560,5561,5562,0x46,8217,8218,8219,8220,0x54,8217,8218,8219,8220/1/8817,8818,8819,8820,5437,5438,5439,5440,5441,5442,0x48,8337,8338,8339,8340,0x54,8337,8338,8339,8340/1/8937,8938,8939,8940,5557,5558,5559,5560,5561,5562,0x48,8457,8458,8459,8460,0x54,8457,8458,8459,8460/1/9057,9058,9059,9060,0x54,8577,8578,8579,8580,0x54,8577,8578,8579,8580/1/9177,9178,9179,9180,0x54,8697,8698,8699,8700,0x54,8697,8698,8699,8700/1/9297,9298,9299,9300,0x54,8817,8818,8819,8820,0x54,8817,8818,8819,8820/1/9417,9418,9419,9420,0x54,8937,8938,8939,8940,0x54,8937,8938,8939,8940/1/8097,8098,8099,8100,0x54,9057,9058,9059,9060,0x54,9057,9058,9059,9060/1/8217,8218,8219,8220,0x54,9177,9178,9179,9180,0x54,9177,9178,9179,9180/1/8337,8338,8339,8340,0x54,9297,9298,9299,9300,0x54,8097,8098,8099,8100/1/8457,8458,8459,8460,0x54,9417,9418,9419,9420,0x54,8217,8218,8219,8220/1/8577,8578,8579,8580,0x54,9537,9538,9539,9540,0x54,8337,8338,8339,8340/1/8697,8698,8699,8700,0x54,8457,8458,8459,8460,0x54,8457,8458,8459,8460/1/8817,8818,8819,8820,0x54,8577,8578,8579,8580,0x54,8577,8578,8579,8580/1/8937,8938,8939,8940,0x14,7737,7738,7739,7740,6157,6158,6159,6160,6161,6162,6163,0x29,8697,8698,8699,8700,0x54,8697,8698,8699,8700/1/9057,9058,9059,9060,0x14,7857,7858,7859,7860,6277,6278,6279,6280,6281,6282,6283,0x29,8817,8818,8819,8820,0x54,8817,8818,8819,8820/1/9177,9178,9179,9180,0x14,7977,7978,7979,7980,6397,6398,6399,6400,6401,6402,6403,0x29,8937,8938,8939,8940,0x54,8937,8938,8939,8940/1/9297,9298,9299,9300,1774,1775,1776,1777,1778,1772,1773,1774,1775,1776,1777,1778,1772x2,8097,8098,8099,8100,6517,6518,6519,6520,6521,6522,6523,1776,1777,1778,1772,1773,1774,1775,1776,1777,1778,1772,1773,1774,1775,1776,1777,1778,1772,1773,1774,1775,1776,1777,1778,1772,1773,1774,1775,1776,9057,9058,9059,9060,0x54,9057,9058,9059,9060/1/9417,9418,9419,9420,0x14,8217,8218,8219,8220,6637,6638,6639,6640,6641,6642,6643,0x29,9177,9178,9179,9180,0x54,9177,9178,9179,9180/1/8097,8098,8099,8100,0x14,8337,8338,8339,8340,6757,6758,6759,6760,6761,6157,6158,6159,6160,6161,6162,6163,0x24,9297,9298,9299,9300,0x54,8097,8098,8099,8100/1/8217,8218,8219,8220,0x14,8457,8458,8459,8460,6877,6878,6879,6880,6881,6277,6278,6279,6280,6281,6282,6283,0x24,9417,9418,9419,9420,0x54,8217,8218,8219,8220/1/8337,8338,8339,8340,0x14,8577,8578,8579,8580,0x5,6397,6398,6399,6400,6401,6402,6403,0x24,9537,9538,9539,9540,0x54,8337,8338,8339,8340/1/8457,8458,8459,8460,0x14,8697,8698,8699,8700,0x5,6517,6518,6519,6520,6521,6522,6523,0x24,8097,8098,8099,8100,0x54,8457,8458,8459,8460/1/8577,8578,8579,8580,0x14,8817,8818,8819,8820,0x5,6637,6638,6639,6640,6157,6158,6159,6160,6161,6162,6163,0x20,8217,8218,8219,8220,0x54,8577,8578,8579,8580/1/8697,8698,8699,8700,0x14,8937,8938,8939,8940,0x5,6757,6758,6759,6760,6277,6278,6279,6280,6281,6282,6283,0x20,8097,8098,8099,8100,0x54,8697,8698,8699,8700/1/8817,8818,8819,8820,0x14,9057,9058,9059,9060,0x5,6877,6878,6879,6880,6397,6398,6399,6400,6401,6402,6403,0x20,8217,8218,8219,8220,0x54,8817,8818,8819,8820/1/8937,8938,8939,8940,0x14,9177,9178,9179,9180,0x9,6517,6518,6519,6520,6521,6522,6523,0x20,8337,8338,8339,8340,0x54,8937,8938,8939,8940/1/9057,9058,9059,9060,0x14,9297,9298,9299,9300,0x9,6637,6638,6639,6640,6641,6642,6643,0x20,8457,8458,8459,8460,0x54,9057,9058,9059,9060/1/9177,9178,9179,9180,0x14,9417,9418,9419,9420,0x9,6757,6758,6759,6760,6761,6762,6763,0x20,8577,8578,8579,8580,0x54,9177,9178,9179,9180/1/9297,9298,9299,9300,0x14,8097,8098,8099,8100,0x9,6877,6878,6879,6880,6881,6882,6883,0x20,8697,8698,8699,8700,0x54,8097,8098,8099,8100/1/9417,9418,9419,9420,0x14,8217,8218,8219,8220,0x14,6299,6300,6301,6308,6309,6310,6311,6312,6299,6300,6301,6302,6303,6304,6305,6306,6307,6308,6309,6310,6311,6312,8817,8818,8819,8820,0x54,8217,8218,8219,8220/1/8097,8098,8099,8100,0x14,8337,8338,8339,8340,0x14,6419,6420,6421,6428,6429,6430,6431,6432,6419,6420,6421,6422,6423,6424,6425,6426,6427,6428,6429,6430,6431,6432,8937,8938,8939,8940,0x54,8337,8338,8339,8340/1/8217,8218,8219,8220,0x14,8457,8458,8459,8460,0x14,6539,6540,6541,6548,6549,6550,6551,6552,6539,6540,6541,6542,6543,6544,6545,6546,6547,6548,6549,6550,6551,6552,9057,9058,9059,9060,0x54,8457,8458,8459,8460/1/8337,8338,8339,8340,0x14,8577,8578,8579,8580,0x14,6659,6660,6661,6668,6669,6670,6671,6672,6659,6660,6661,6662,6663,6664,6665,6666,6667,6668,6669,6670,6671,6672,9177,9178,9179,9180,0x54,8577,8578,8579,8580/1/8457,8458,8459,8460,0x14,8697,8698,8699,8700,0x18,4837,4838,4839,5197,5198,5199,5200,5201,5202,0x9,9297,9298,9299,9300,0x54,8697,8698,8699,8700/1/8577,8578,8579,8580,0x14,8817,8818,8819,8820,0x18,4957,4958,4959,5317,5318,5319,5320,5321,5322,0x9,9417,9418,9419,9420,0x54,8817,8818,8819,8820/1/8697,8698,8699,8700,0x14,8937,8938,8939,8940,0x18,5077,5078,5079,5437,5438,5439,5440,5441,5442,0x9,9537,9538,9539,9540,0x54,8937,8938,8939,8940/1/8817,8818,8819,8820,0x14,9057,9058,9059,9060,0x18,5197,5198,5199,5557,5558,5559,5560,5561,5562,0x9,8577,8578,8579,8580,0x54,9057,9058,9059,9060/1/8937,8938,8939,8940,0x14,9177,9178,9179,9180,0x18,5317,5318,5319,5320,5321,5322,0x12,8697,8698,8699,8700,0x54,9177,9178,9179,9180/1/9057,9058,9059,9060,0x14,9297,9298,9299,9300,0x13,4837,4838,4839,4840,4841,4842,5438,5439,5440,5441,5442,0x12,8817,8818,8819,8820,0x54,8097,8098,8099,8100/1/9177,9178,9179,9180,0x14,9417,9418,9419,9420,0x13,4957,4958,4959,4960,4961,4962,5558,5559,5560,5561,5562,0x12,8937,8938,8939,8940,0x54,8217,8218,8219,8220/1/9297,9298,9299,9300,0x14,8097,8098,8099,8100,0x13,5077,5078,5079,5080,5081,5082,0x17,9057,9058,9059,9060,0x54,8337,8338,8339,8340/1/9417,9418,9419,9420,0x14,8217,8218,8219,8220,0x13,5197,5198,5199,5200,5201,5202,0x17,9177,9178,9179,9180,0x54,8457,8458,8459,8460/1/8097,8098,8099,8100,0x14,8337,8338,8339,8340,0x9,4837,4838,4839,4840,4841,4842,5319,5320,5321,5322,0x17,9297,9298,9299,9300,0x54,8577,8578,8579,8580/1/8217,8218,8219,8220,0x14,8457,8458,8459,8460,0x8,4837,4957,4958,4959,4960,4961,4962,5439,5440,5441,5442,0x17,9417,9418,9419,9420,0x54,8697,8698,8699,8700/1/8337,8338,8339,8340,0x14,8577,8578,8579,8580,0x8,4957,5077,5078,5079,5080,5081,5082,5559,5560,5561,5562,0x17,9537,9538,9539,9540,0x54,8817,8818,8819,8820/1/8457,8458,8459,8460,0x14,8697,8698,8699,8700,0x8,5077,5197,5198,5199,5200,5201,5202,6047,6048,6049,6050,6051,6052,6053,7737,7738,7739,7740,0x10,9657,9658,9659,9660,0x54,8937,8938,8939,8940/1/8577,8578,8579,8580,0x14,8817,8818,8819,8820,0x8,5197,5317,5318,5319,5320,5321,5322,6167,6168,6169,6170,6171,6172,6173,7857,7858,7859,7860,0x10,9777,9778,9779,9780,0x54,9057,9058,9059,9060/1/8697,8698,8699,8700,0x14,8937,8938,8939,8940,0x4,4837,4838,4839,4840,4841,4842,5438,5439,5440,5441,5442,6287,6288,6289,6290,6291,6292,6293,7977,7978,7979,7980,0x10,9897,9898,9899,9900,0x54,9177,9178,9179,9180/1/8817,8818,8819,8820,0x14,9057,9058,9059,9060,0x3,4837,4957,4958,4959,4960,4961,4962,5558,5559,5560,5561,5562,6407,6408,6409,6410,6411,6412,6413,8097,8098,8099,8100,0x10,10017,10018,10019,10020,0x54,8097,8098,8099,8100/1/8937,8938,8939,8940,0x14,9177,9178,9179,9180,0x3,4957,5077,5078,5079,5080,5081,5082,5559,5560,5561,5562,0,6527,6528,6529,6530,6531,6532,6533,8217,8218,8219,8220,0x10,10137,10138,10139,10140,0x54,8217,8218,8219,8220/1/9057,9058,9059,9060,0x14,9297,9298,9299,9300,0x3,5077,5197,5198,5199,5200,5201,5202,6047,6048,6168,6169,6170,6171,6172,6173,6650,6651,6652,6653,8337,8338,8339,8340,0x10,10257,10258,10259,10260,0x54,8337,8338,8339,8340/1/9177,9178,9179,9180,0x14,9417,9418,9419,9420,4837,4838,4839,4840,4841,4842,5319,5320,5321,5322,6167,6168,6288,6289,6290,6291,6292,6293,6770,6771,6772,6773,8457,8458,8459,8460,0x10,6299,6300,6301,6302,6303,6304,6305,6306,6307,6308,6309,6302,6303,6304,6305,6306,6307,6308,6309,6302,6303,6304,6305,6306,6307,6308,6309,6310,6311,6312,0x28,8457,8458,8459,8460/1/9297,9298,9299,9300,0x14,9537,9538,9539,9540,4957,4958,4959,4960,4961,4962,5439,5440,5441,5442,6287,6288,6408,6409,6410,6411,6412,6413,6890,6891,6892,6893,8577,8578,8579,8580,0x10,6419,6420,6421,6422,6423,6424,6425,6426,6427,6428,6429,6422,6423,6424,6425,6426,6427,6428,6429,6422,6423,6424,6425,6426,6427,6428,6429,6430,6431,6432,0x28,8577,8578,8579,8580/1/9417,9418,9419,9420,0x14,9657,9658,9659,9660,5077,5078,5079,5080,5081,5082,5559,5560,5561,5562,6407,6408,6528,6529,6530,6531,6532,6533,0x4,8697,8698,8699,8700,0x10,6539,6540,6541,6542,6543,6544,6545,6546,6547,6548,6549,6542,6543,6544,6545,6546,6547,6548,6549,6542,6543,6544,6545,6546,6547,6548,7743,7744,7745,7746,0x28,8697,8698,8699,8700/1/8817,8818,8819,8820,0x14,9777,9778,9779,9780,5197,5198,5199,5200,5201,5202,5560,5561,5562,0,6527,6528,6648,6649,6650,6651,6652,6653,0x4,8817,8818,8819,8820,0x10,6659,6660,6661,6662,6663,6664,6665,6666,6667,6668,6669,6662,6663,6664,6665,6666,6667,6668,6669,6662,6663,6664,6665,6666,6667,6668,7863,7864,7865,7866,0x28,8817,8818,8819,8820/1/8097,8098,8099,8100,0x14,9897,9898,9899,9900,5317,5318,5319,5320,5321,5322,0,6168,6169,6170,6171,6172,6768,6769,6770,6771,6772,6773,0x4,8937,8938,8939,8940,0x29,4847,4848,4849,4850,4851,4852,4853,7983,7984,7985,7986,0x28,8937,8938,8939,8940/1/8217,8218,8219,8220,0x14,10017,10018,10019,10020,5437,5438,5439,5440,5441,5442,0,6288,6289,6290,6291,6292,6293,6770,6771,6772,6773,6774,0x4,9057,9058,9059,9060,0x29,4967,4968,4969,4970,4971,4972,4973,8103,8104,8105,8106,0x28,9057,9058,9059,9060/1/8337,8338,8339,8340,0x14,10137,10138,10139,10140,5557,5558,5559,5560,5561,5562,6050,6408,6409,6410,6411,6412,6413,6890,6891,6892,6893,6894,0x4,9177,9178,9179,9180,0x29,5087,5088,5089,5090,5091,5092,5093,8223,8224,8225,8226,0x28,9177,9178,9179,9180/1/8457,8458,8459,8460,0x14,10257,10258,10259,10260,5439,5440,5441,5442,6168,6169,6170,6528,6529,6530,6531,6532,6533,0x9,9297,9298,9299,9300,0x29,5207,5208,5209,5210,5211,5212,5213,8343,8344,8345,8346,0x28,8097,8098,8099,8100/1/8577,8578,8579,8580,0x16,5557,5558,5559,5560,5561,5562,6288,6289,6290,6648,6649,6650,6651,6652,6653,0x9,9417,9418,9419,9420,0x29,5327,5328,5329,5330,5331,5332,5333,8463,8464,8465,8466,0x28,8217,8218,8219,8220/1/8697,8698,8699,8700,0x22,6408,6409,6410,6768,6769,6770,6771,6772,6773,0x9,9537,9538,9539,9540,0x29,5447,5448,5449,5450,5451,5452,5453,8583,8584,8585,8586,0x28,8337,8338,8339,8340/1/8817,8818,8819,8820,0x22,6528,6529,6530,6531,6532,6533,6534,0x11,9657,9658,9659,9660,0x29,5567,5568,5569,5570,5571,5572,5573,8703,8704,8705,8706,0x28,8457,8458,8459,8460/1/8937,8938,8939,8940,0x22,6648,6649,6650,6651,6652,6653,6654,0x11,9777,9778,9779,9780,0x29,5687,5688,5689,5690,5691,5692,5693,8823,8824,8825,8826,0x28,8577,8578,8579,8580/1/9057,9058,9059,9060,0x22,7019,7020,7021,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7032,7033,7034,7022,7023,9897,9898,9899,9900,7028,7029,7030,7031,7032,7033,7023,7024,7025,7026,7027,7028,7029,7030,7031,7032,7033,7034,7035,7036,7037,7038,7039,7040,0x12,8943,8944,8945,8946,0x28,8697,8698,8699,8700/1/9177,9178,9179,9180,0x22,7139,7140,7141,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7152,7153,7154,7142,7143,10017,10018,10019,10020,7148,7149,7150,7151,7152,7153,7143,7144,7145,7146,7147,7148,7149,7150,7151,7152,7153,7154,7155,7156,7157,7158,7159,7160,0x12,9063,9064,9065,9066,0x28,8817,8818,8819,8820/1/9297,9298,9299,9300,0x22,7259,7260,7261,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7272,7273,7274,7262,7263,10137,10138,10139,10140,7268,7269,7270,7271,7272,7273,7263,7264,7265,7266,7267,7268,7269,7270,7271,7272,7273,7274,7275,7276,7277,7278,7279,7280,0x12,9183,9184,9185,9186,0x28,8937,8938,8939,8940/1/9417,9418,9419,9420,0x22,7379,7380,7381,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7392,7393,7394,7382,7383,10257,10258,10259,10260,7388,7389,7390,7391,7392,7393,7383,7384,7385,7386,7387,7388,7389,7390,7391,7392,7393,7394,7395,7396,7397,7398,7399,7400,0x12,9303,9304,9305,9306,0x28,9057,9058,9059,9060/1/9177,9178,9179,9180,0x73,6047,6048,6049,6050,6051,6052,6053,9423,9424,9425,9426,0x28,9177,9178,9179,9180/1/9297,9298,9299,9300,0x73,6167,6168,6169,6170,6171,6172,6173,9543,9544,9545,9546,0x28,9297,9298,9299,9300/1/9417,9418,9419,9420,0x73,6287,6288,6289,6290,6291,6292,6293,6294,6295,6296,0x29,9417,9418,9419,9420/1/9537,9538,9539,9540,0x73,6407,6408,6409,6410,6411,6412,6413,6414,6415,6416,0x29,9537,9538,9539,9540/1/9657,9658,9659,9660,0x73,6527,6528,6529,6530,6531,6532,6533,6534,6535,6536,0x29,9657,9658,9659,9660/1/9777,9778,9779,9780,0x73,6647,6648,6649,6650,6651,6652,6653,6654,6655,6656,0x29,9777,9778,9779,9780/1/9897,9898,9899,9900,0x73,6767,6768,6769,6770,6771,6772,6773,6774,6775,6776,0x29,9897,9898,9899,9900/1/10017,10018,10019,10020,0x73,6887,6888,6889,6890,6891,6892,6893,6894,6895,6896,0x29,10017,10018,10019,10020/1/7019,7020,7021,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7032,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7024,7025,7026,7027,7028,7029,7030,7031,7032,7033,7034,7035,7036,7037,7038,7039,7040/1/7139,7140,7141,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7152,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7144,7145,7146,7147,7148,7149,7150,7151,7152,7153,7154,7155,7156,7157,7158,7159,7160",
dataFormat:"RLE"
}]
};
LevelLevel15Resources=[new ig.Image("media/graphics/backgrounds/BG 1.png"),new ig.Image("media/graphics/backgrounds/tile2.png")]
});
ig.baked=!0;

ig.module("game.levels.level-16").requires("impact.image","game.entities.CPU","game.entities.obstacles-spike","game.entities.obstacles-gate","game.entities.goal","game.entities.char","game.entities.cannon","game.entities.yarn").defines(function(){
LevelLevel16={
entities:[{
type:"EntityCPU",x:-132,y:208
},{
type:"EntityObstaclesSpike",x:220,y:560
},{
type:"EntityObstaclesSpike",x:628,y:560
},{
type:"EntityObstaclesSpike",x:628,y:484,settings:{
flip:"true"
}
},{
type:"EntityObstaclesGate",x:574,y:590,settings:{
verticle:1,
angle:"Math.PI/2",flip:1,closeDuration:"Math.random()*5"
}
},{
type:"EntityObstaclesGate",x:366,y:590,settings:{
verticle:1,angle:"Math.PI/2",closeDuration:"Math.random()*4"
}
},{
type:"EntityGoal",x:440,y:356
},{
type:"EntityObstaclesSpike",x:220,y:480,settings:{
flip:"true"
}
},{
type:"EntityChar",x:463,y:528
},{
type:"EntityCannon",x:464,y:535,settings:{
goround:1
}
},{
type:"EntityCannon",x:796,y:511,settings:{
maxTurn:"Math.PI/2",startingAngle:"-Math.PI/4"
}
},{
type:"EntityCannon",x:272,y:699,settings:{
startingAngle:"Math.PI/4",
maxTurn:0
}
},{
type:"EntityCannon",x:652,y:699,settings:{
maxTurn:0,startingAngle:"-Math.PI/4"
}
},{
type:"EntityYarn",x:588,y:636
},{
type:"EntityYarn",x:336,y:640
},{
type:"EntityYarn",x:332,y:516
}],layer:[{
name:"background",width:60,height:60,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/BG 1.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,dataCompressed:"1/1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60/1/61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120/1/121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180/1/181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240/1/241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300/1/301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360/1/361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420/1/421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480/1/481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540/1/541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600/1/601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660/1/661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720/1/721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780/1/781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840/1/841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900/1/901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960/1/961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1000,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020/1/1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080/1/1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140/1/1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200/1/1201,1202,1203,1204,1205,1206,1207,1208,1209,1210,1211,1212,1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260/1/1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320/1/1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380/1/1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440/1/1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500/1/1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560/1/1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620/1/1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680/1/1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740/1/1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800/1/1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860/1/1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920/1/1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980/1/1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040/1/2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100/1/2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160/1/2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220/1/2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280/1/2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300,2301,2302,2303,2304,2305,2306,2307,2308,2309,2310,2311,2312,2313,2314,2315,2316,2317,2318,2319,2320,2321,2322,2323,2324,2325,2326,2327,2328,2329,2330,2331,2332,2333,2334,2335,2336,2337,2338,2339,2340/1/2341,2342,2343,2344,2345,2346,2347,2348,2349,2350,2351,2352,2353,2354,2355,2356,2357,2358,2359,2360,2361,2362,2363,2364,2365,2366,2367,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383,2384,2385,2386,2387,2388,2389,2390,2391,2392,2393,2394,2395,2396,2397,2398,2399,2400/1/2401,2402,2403,2404,2405,2406,2407,2408,2409,2410,2411,2412,2413,2414,2415,2416,2417,2418,2419,2420,2421,2422,2423,2424,2425,2426,2427,2428,2429,2430,2431,2432,2433,2434,2435,2436,2437,2438,2439,2440,2441,2442,2443,2444,2445,2446,2447,2448,2449,2450,2451,2452,2453,2454,2455,2456,2457,2458,2459,2460/1/2461,2462,2463,2464,2465,2466,2467,2468,2469,2470,2471,2472,2473,2474,2475,2476,2477,2478,2479,2480,2481,2482,2483,2484,2485,2486,2487,2488,2489,2490,2491,2492,2493,2494,2495,2496,2497,2498,2499,2500,2501,2502,2503,2504,2505,2506,2507,2508,2509,2510,2511,2512,2513,2514,2515,2516,2517,2518,2519,2520/1/2521,2522,2523,2524,2525,2526,2527,2528,2529,2530,2531,2532,2533,2534,2535,2536,2537,2538,2539,2540,2541,2542,2543,2544,2545,2546,2547,2548,2549,2550,2551,2552,2553,2554,2555,2556,2557,2558,2559,2560,2561,2562,2563,2564,2565,2566,2567,2568,2569,2570,2571,2572,2573,2574,2575,2576,2577,2578,2579,2580/1/2581,2582,2583,2584,2585,2586,2587,2588,2589,2590,2591,2592,2593,2594,2595,2596,2597,2598,2599,2600,2601,2602,2603,2604,2605,2606,2607,2608,2609,2610,2611,2612,2613,2614,2615,2616,2617,2618,2619,2620,2621,2622,2623,2624,2625,2626,2627,2628,2629,2630,2631,2632,2633,2634,2635,2636,2637,2638,2639,2640/1/2641,2642,2643,2644,2645,2646,2647,2648,2649,2650,2651,2652,2653,2654,2655,2656,2657,2658,2659,2660,2661,2662,2663,2664,2665,2666,2667,2668,2669,2670,2671,2672,2673,2674,2675,2676,2677,2678,2679,2680,2681,2682,2683,2684,2685,2686,2687,2688,2689,2690,2691,2692,2693,2694,2695,2696,2697,2698,2699,2700/1/2701,2702,2703,2704,2705,2706,2707,2708,2709,2710,2711,2712,2713,2714,2715,2716,2717,2718,2719,2720,2721,2722,2723,2724,2725,2726,2727,2728,2729,2730,2731,2732,2733,2734,2735,2736,2737,2738,2739,2740,2741,2742,2743,2744,2745,2746,2747,2748,2749,2750,2751,2752,2753,2754,2755,2756,2757,2758,2759,2760/1/2761,2762,2763,2764,2765,2766,2767,2768,2769,2770,2771,2772,2773,2774,2775,2776,2777,2778,2779,2780,2781,2782,2783,2784,2785,2786,2787,2788,2789,2790,2791,2792,2793,2794,2795,2796,2797,2798,2799,2800,2801,2802,2803,2804,2805,2806,2807,2808,2809,2810,2811,2812,2813,2814,2815,2816,2817,2818,2819,2820/1/2821,2822,2823,2824,2825,2826,2827,2828,2829,2830,2831,2832,2833,2834,2835,2836,2837,2838,2839,2840,2841,2842,2843,2844,2845,2846,2847,2848,2849,2850,2851,2852,2853,2854,2855,2856,2857,2858,2859,2860,2861,2862,2863,2864,2865,2866,2867,2868,2869,2870,2871,2872,2873,2874,2875,2876,2877,2878,2879,2880/1/2881,2882,2883,2884,2885,2886,2887,2888,2889,2890,2891,2892,2893,2894,2895,2896,2897,2898,2899,2900,2901,2902,2903,2904,2905,2906,2907,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940/1/2941,2942,2943,2944,2945,2946,2947,2948,2949,2950,2951,2952,2953,2954,2955,2956,2957,2958,2959,2960,2961,2962,2963,2964,2965,2966,2967,2968,2969,2970,2971,2972,2973,2974,2975,2976,2977,2978,2979,2980,2981,2982,2983,2984,2985,2986,2987,2988,2989,2990,2991,2992,2993,2994,2995,2996,2997,2998,2999,3000/1/3001,3002,3003,3004,3005,3006,3007,3008,3009,3010,3011,3012,3013,3014,3015,3016,3017,3018,3019,3020,3021,3022,3023,3024,3025,3026,3027,3028,3029,3030,3031,3032,3033,3034,3035,3036,3037,3038,3039,3040,3041,3042,3043,3044,3045,3046,3047,3048,3049,3050,3051,3052,3053,3054,3055,3056,3057,3058,3059,3060/1/3061,3062,3063,3064,3065,3066,3067,3068,3069,3070,3071,3072,3073,3074,3075,3076,3077,3078,3079,3080,3081,3082,3083,3084,3085,3086,3087,3088,3089,3090,3091,3092,3093,3094,3095,3096,3097,3098,3099,3100,3101,3102,3103,3104,3105,3106,3107,3108,3109,3110,3111,3112,3113,3114,3115,3116,3117,3118,3119,3120/1/3121,3122,3123,3124,3125,3126,3127,3128,3129,3130,3131,3132,3133,3134,3135,3136,3137,3138,3139,3140,3141,3142,3143,3144,3145,3146,3147,3148,3149,3150,3151,3152,3153,3154,3155,3156,3157,3158,3159,3160,3161,3162,3163,3164,3165,3166,3167,3168,3169,3170,3171,3172,3173,3174,3175,3176,3177,3178,3179,3180/1/3181,3182,3183,3184,3185,3186,3187,3188,3189,3190,3191,3192,3193,3194,3195,3196,3197,3198,3199,3200,3201,3202,3203,3204,3205,3206,3207,3208,3209,3210,3211,3212,3213,3214,3215,3216,3217,3218,3219,3220,3221,3222,3223,3224,3225,3226,3227,3228,3229,3230,3231,3232,3233,3234,3235,3236,3237,3238,3239,3240/1/3241,3242,3243,3244,3245,3246,3247,3248,3249,3250,3251,3252,3253,3254,3255,3256,3257,3258,3259,3260,3261,3262,3263,3264,3265,3266,3267,3268,3269,3270,3271,3272,3273,3274,3275,3276,3277,3278,3279,3280,3281,3282,3283,3284,3285,3286,3287,3288,3289,3290,3291,3292,3293,3294,3295,3296,3297,3298,3299,3300/1/3301,3302,3303,3304,3305,3306,3307,3308,3309,3310,3311,3312,3313,3314,3315,3316,3317,3318,3319,3320,3321,3322,3323,3324,3325,3326,3327,3328,3329,3330,3331,3332,3333,3334,3335,3336,3337,3338,3339,3340,3341,3342,3343,3344,3345,3346,3347,3348,3349,3350,3351,3352,3353,3354,3355,3356,3357,3358,3359,3360/1/3361,3362,3363,3364,3365,3366,3367,3368,3369,3370,3371,3372,3373,3374,3375,3376,3377,3378,3379,3380,3381,3382,3383,3384,3385,3386,3387,3388,3389,3390,3391,3392,3393,3394,3395,3396,3397,3398,3399,3400,3401,3402,3403,3404,3405,3406,3407,3408,3409,3410,3411,3412,3413,3414,3415,3416,3417,3418,3419,3420/1/3421,3422,3423,3424,3425,3426,3427,3428,3429,3430,3431,3432,3433,3434,3435,3436,3437,3438,3439,3440,3441,3442,3443,3444,3445,3446,3447,3448,3449,3450,3451,3452,3453,3454,3455,3456,3457,3458,3459,3460,3461,3462,3463,3464,3465,3466,3467,3468,3469,3470,3471,3472,3473,3474,3475,3476,3477,3478,3479,3480/1/3481,3482,3483,3484,3485,3486,3487,3488,3489,3490,3491,3492,3493,3494,3495,3496,3497,3498,3499,3500,3501,3502,3503,3504,3505,3506,3507,3508,3509,3510,3511,3512,3513,3514,3515,3516,3517,3518,3519,3520,3521,3522,3523,3524,3525,3526,3527,3528,3529,3530,3531,3532,3533,3534,3535,3536,3537,3538,3539,3540/1/3541,3542,3543,3544,3545,3546,3547,3548,3549,3550,3551,3552,3553,3554,3555,3556,3557,3558,3559,3560,3561,3562,3563,3564,3565,3566,3567,3568,3569,3570,3571,3572,3573,3574,3575,3576,3577,3578,3579,3580,3581,3582,3583,3584,3585,3586,3587,3588,3589,3590,3591,3592,3593,3594,3595,3596,3597,3598,3599,3600",
dataFormat:"RLE"
},{
name:"collision",width:60,height:60,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,dataCompressed:"2/1x60/1/1x2,0x23,1,0x3,35,0x19,13,0x4,1,0x3,1x2/1/1x2,0x23,1,0x2,35,0x21,13,0x3,1,0x3,1x2/1/1x2,0x23,1,0,35,0x23,13,0x2,1,0x3,1x2/1/1x2,0x23,1,35,0x25,13,0,1,0x3,1x2/1/1x2,0x23,1,0x27,13,1,0x3,1x2/1/1x2,0x23,1,0x28,1,0x3,1x2/1/1x2,0x23,1,0x7,1x14,0x7,1,0x3,1x2/3/1x2,0x23,1,0x7,1,0x12,1,0x7,1,0x3,1x2/8/1x2,0x44,1,0x7,1,0x3,1x2/1/1x2,0x15,35,0,13,0x26,1,0x7,1,0x3,1x2/1/1x2,0x14,35,0x3,13,0x18,35,13,0x5,1,0x7,1,0x3,1x2/1/1x2,0x14,24,0x4,13,0x16,35,0x2,13,0x4,1,0x7,1,0x3,1x2/1/1x2,0x15,24,0x4,13,0x14,35,0x4,2,0x3,1,0x7,1,0x3,1x2/1/1x2,0x16,24,0x4,13,0x12,35,0x4,2,0x4,1,0x7,1,0x3,1x2/1/1x2,0x17,24,0x4,13,0,1x8,0,35,0x4,2,0x5,1,0x7,1,0x3,1x2/1/1x2,0x18,24,0x4,13,1x8,35,0x4,2,0x6,1,0x7,1,0x3,1x2/1/1x2,0x19,24,0x16,2,0x7,1,0x7,1,0x3,1x2/1/1x2,0x20,24,0x14,2,0x8,1,0x7,1,0x3,1x2/1/1x2,0x11,1x10,24,0x12,2,1x2,0x7,1,0x7,1,0x3,1x2/6/1x2,0x11,1,0x44,1x2/1/1x2,0x11,1x10,35,0x12,13,1x2,0x19,1x2/1/1x2,0x20,35,0x14,13,0x20,1x2/1/1x2,0x19,35,0x16,13,0x19,1x2/1/1x2,0x18,35,0x18,13,0x18,1x2/1/1x2,0x17,35,0x20,13,0x17,1x2/1/1x2,0x16,35,0x22,13,0x16,1x2/1/1x2,0x15,35,0x5,2,1x12,24,0x5,13,0x15,1x2/1/1x2,0x20,2,0x14,24,0x20,1x2/1/1x2,0x19,2,0x16,24,0x19,1x2/1/1x2,0x18,2,0x18,24,0x18,1x2/14/1x2,0x56,1x2",
dataFormat:"RLE"
},{
name:"tile",width:120,height:120,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/tile2.png",repeat:!1,preRender:!0,distance:"1",tilesize:8,foreground:!1,dataCompressed:"1/7019,7020,7021,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7032,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7024,7025,7026,7027,7028,7737,7738,7739,7740,7033,7034,7035,7036,7037,7038,7039,7040/1/7139,7140,7141,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7152,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7144,7145,7146,7147,7148,7857,7858,7859,7860,7153,7154,7155,7156,7157,7158,7159,7160/1/7259,7260,7261,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7272,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7263,7264,7265,7266,7267,7268,7269,7270,7271,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7264,7265,7266,7267,7268,8097,8098,8099,8100,7273,7274,7275,7276,7277,7278,7279,7280/1/7379,7380,7381,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7392,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7383,7384,7385,7386,7387,7388,7389,7390,7391,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7384,7385,7386,7387,7388,8217,8218,8219,8220,7393,7394,7395,7396,7397,7398,7399,7400/1/8217,8218,8219,8220,0x44,7737,7738,7739,7740,0x4,4958,4959,4960,4961,4962,0x37,4969,4970,4971,4972,0x6,8337,8338,8339,8340,0x4,8217,8218,8219,8220/1/8337,8338,8339,8340,0x44,7857,7858,7859,7860,0x4,5078,5079,5080,5081,5082,0x37,5089,5090,5091,5092,0x6,8457,8458,8459,8460,0x4,8337,8338,8339,8340/1/8457,8458,8459,8460,0x44,7977,7978,7979,7980,0x4,5198,5199,5200,5201,5202,0x37,5209,5210,4969,4970,4971,4972,0x4,8577,8578,8579,8580,0x4,8457,8458,8459,8460/1/8577,8578,8579,8580,0x44,8097,8098,8099,8100,0,4958,4959,4960,4961,5319,5320,5321,5322,0x37,5329,5330,5089,5090,5091,5092,0x4,8697,8698,8699,8700,0x4,8577,8578,8579,8580/1/8697,8698,8699,8700,0x44,8217,8218,8219,8220,4958,4959,4960,4961,5081,0,2369,2370,0x40,5209,5210,4969,4970,4971,4972,0x2,8817,8818,8819,8820,0x4,8697,8698,8699,8700/1/8817,8818,8819,8820,0x44,8337,8338,8339,8340,4959,4960,4961,4962,5201,0,2189,2190,0x40,5329,5330,5089,5090,5091,5092,0x2,8937,8938,8939,8940,0x4,8817,8818,8819,8820/1/8937,8938,8939,8940,0x44,8457,8458,8459,8460,5079,5080,5081,5082,5321,0,2249,2250,0x42,5209,5210,4969,4970,4971,4972,8097,8098,8099,8100,0x4,8937,8938,8939,8940/1/9057,9058,9059,9060,0x44,8577,8578,8579,8580,5199,5200,5201,5202,0x2,2309,2310,0x42,5329,5330,5089,5090,5091,5092,8217,8218,8219,8220,0x4,8097,8098,8099,8100/1/9177,9178,9179,9180,0x44,8697,8698,8699,8700,5319,5320,5321,5322,0x2,2069,2070,0x44,5209,5210,5211,5212,8337,8338,8339,8340,0x4,8217,8218,8219,8220/1/8097,8098,8099,8100,0x44,8817,8818,8819,8820,0x6,2069,2070,0x44,5329,5330,5331,5332,8457,8458,8459,8460,0x4,8337,8338,8339,8340/1/8217,8218,8219,8220,0x44,8937,8938,8939,8940,0x6,2129,2130,0x48,8577,8578,8579,8580,0x4,8457,8458,8459,8460/1/8337,8338,8339,8340,0x44,9057,9058,9059,9060,0x6,2069,2070,0x48,8697,8698,8699,8700,0x4,8577,8578,8579,8580/1/8457,8458,8459,8460,0x44,9177,9178,9179,9180,0x6,2069,2070,0x5,7223,7224,7225,7019,7020,7021,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7032,7033,7034,7035,7036,7037,7038,7039,7040,7737,7738,7739,7740,0x14,8817,8818,8819,8820,0x4,8697,8698,8699,8700/1/8577,8578,8579,8580,0x44,9297,9298,9299,9300,0x6,2069,2070,0x5,7343,7344,7345,7139,7140,7141,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7152,7153,7154,7155,7156,7157,7158,7159,7160,7857,7858,7859,7860,0x14,8937,8938,8939,8940,0x4,8817,8818,8819,8820/1/8697,8698,8699,8700,0x44,9417,9418,9419,9420,0x6,2069,2070,0x5,7463,7464,7465,7259,7260,7261,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7272,7273,7274,7275,7276,7277,7278,7279,7280,7977,7978,7979,7980,0x14,8097,8098,8099,8100,0x4,8937,8938,8939,8940/1/8817,8818,8819,8820,0x44,9537,9538,9539,9540,0x6,2069,2070,0x5,7583,7584,7585,7379,7380,7381,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7392,7393,7394,7395,7396,7397,7398,7399,7400,8097,8098,8099,8100,0x14,8217,8218,8219,8220,0x4,9057,9058,9059,9060/1/8937,8938,8939,8940,0x44,9657,9658,9659,9660,0x6,2069,2070,0x5,7703,7704,7705,7706,7707,7708,7709,7710,0x17,8217,8218,8219,8220,0x14,8337,8338,8339,8340,0x4,9177,9178,9179,9180/1/9057,9058,9059,9060,0x44,9777,9778,9779,9780,0x6,2069,2070,0x5,7823,7824,7825,7826,7827,7828,7829,7830,0x17,8337,8338,8339,8340,0x14,8457,8458,8459,8460,0x4,8097,8098,8099,8100/1/9177,9178,9179,9180,0x44,9897,9898,9899,9900,0x5,1284,1770,1771,0x5,7943,7944,7945,7946,7947,7948,7949,7950,0x17,8457,8458,8459,8460,0x14,8577,8578,8579,8580,0x4,8217,8218,8219,8220/1/9297,9298,9299,9300,0x44,10017,10018,10019,10020,0x5,1284,1830,1831,0x5,8063,8064,8065,8066,8067,8068,8069,8070,0x17,8577,8578,8579,8580,0x14,8697,8698,8699,8700,0x4,8337,8338,8339,8340/1/9417,9418,9419,9420,0x44,10137,10138,10139,10140,0x38,8697,8698,8699,8700,0x14,8817,8818,8819,8820,0x4,8457,8458,8459,8460/1/8097,8098,8099,8100,0x44,10257,10258,10259,10260,0x38,8817,8818,8819,8820,0x14,8937,8938,8939,8940,0x4,8577,8578,8579,8580/1/8217,8218,8219,8220,0x86,8937,8938,8939,8940,0x14,8097,8098,8099,8100,0x4,8697,8698,8699,8700/1/8337,8338,8339,8340,0x86,9057,9058,9059,9060,0x14,8217,8218,8219,8220,0x4,8817,8818,8819,8820/1/8457,8458,8459,8460,0x86,9177,9178,9179,9180,0x14,8337,8338,8339,8340,0x4,8937,8938,8939,8940/1/8577,8578,8579,8580,0x86,9297,9298,9299,9300,0x14,8457,8458,8459,8460,0x4,9057,9058,9059,9060/1/8697,8698,8699,8700,0x86,9417,9418,9419,9420,0x14,8577,8578,8579,8580,0x4,9177,9178,9179,9180/1/8217,8218,8219,8220,0x86,9537,9538,9539,9540,0x14,8697,8698,8699,8700,0x4,8097,8098,8099,8100/1/8337,8338,8339,8340,0x86,9657,9658,9659,9660,0x14,8817,8818,8819,8820,0x4,8217,8218,8219,8220/1/8457,8458,8459,8460,0x86,9777,9778,9779,9780,0x14,8937,8938,8939,8940,0x4,8337,8338,8339,8340/1/8577,8578,8579,8580,0x86,9897,9898,9899,9900,0x14,8337,8338,8339,8340,0x4,8457,8458,8459,8460/1/8697,8698,8699,8700,0x25,4475,4476,4477,4478,4479,4480,4481,4482,4483,4484,0x51,10017,10018,10019,10020,0x14,8457,8458,8459,8460,0x4,8577,8578,8579,8580/1/8817,8818,8819,8820,0x25,4595,4596,4597,4598,4599,4600,4601,4602,4603,4604,0x51,10137,10138,10139,10140,0x14,8097,8098,8099,8100,0x4,8697,8698,8699,8700/1/8937,8938,8939,8940,0x25,4715,4716,4717,4718,4719,4720,4721,4722,4723,4724,4852,4853,4854,0x48,10257,10258,10259,10260,0x14,8217,8218,8219,8220,0x4,8817,8818,8819,8820/1/9057,9058,9059,9060,0x25,4835,4836,4837,4838,4839,4840,4841,4842,4849,4850,4851,4852,4853,4854,0x47,7737,7738,7739,7740,0x14,8337,8338,8339,8340,0x4,8937,8938,8939,8940/1/9177,9178,9179,9180,0x25,4955,4956,4957,4958,4959,4960,4961,4962,4969,4970,4971,4972,4973,4853,0x35,4607,4608,4609,4610,4611,4612,4613,4614,4615,4616,0x2,7857,7858,7859,7860,0x14,8457,8458,8459,8460,0x4,9057,9058,9059,9060/1/9297,9298,9299,9300,0x25,5075,5076,5077,5078,5079,5080,5081,5082,5089,5090,5091,5092,5093,4973,0x32,4837,4838,4839,4727,4728,4729,4730,4731,4732,4733,4734,4735,4736,0x2,7977,7978,7979,7980,0x14,8577,8578,8579,8580,0x4,9177,9178,9179,9180/1/8577,8578,8579,8580,0x25,5195,5196,5197,5198,5199,5200,5201,5202,5209,5210,5211,5212,5213,5093,0x31,4837,4838,4839,4840,4841,4842,4849,4850,4851,4852,4853,4854,4855,4856,0x2,8097,8098,8099,8100,0x14,8697,8698,8699,8700,0x4,8097,8098,8099,8100/1/8697,8698,8699,8700,0x25,5315,5316,5317,5318,5319,5320,5321,5322,5208,5209,5210,5211,5212,5213,0x30,4837,4957,4958,4959,4960,4961,4962,4969,4970,4971,4972,4973,4974,4975,4976,0x2,8217,8218,8219,8220,0x14,8817,8818,8819,8820,0x4,8217,8218,8219,8220/1/8817,8818,8819,8820,0x25,5435,5436,5437,5438,5439,5440,5441,5442,5443,5444,5572,5573,5574,4849,4850,4851,4852,0x27,4957,5077,5078,5079,5080,5081,5082,5083,5090,5091,5092,5093,5094,5095,5096,0x2,8337,8338,8339,8340,0x14,8937,8938,8939,8940,0x4,8337,8338,8339,8340/1/8937,8938,8939,8940,0x25,5555,5556,6398,6399,6400,6401,5561,5562,5563,5564,5571,5572,4968,4969,4970,4971,4972,4973,4974,0x23,4837,4838,4839,5197,5198,5199,5200,5201,5202,5203,5210,5211,4849,5213,4851,5215,5216,0x2,8457,8458,8459,8460,0x14,8457,8458,8459,8460,0x4,8457,8458,8459,8460/1/9057,9058,9059,9060,0x25,5675,5676,6518,6519,6520,6521,5681,5682,5683,5684,5691,5692,5088,5089,5090,5091,5092,5093,5094,0x23,4957,4958,4959,5317,5318,5319,5320,5321,5322,5323,6050,6051,4969,5333,5213,5335,5336,0x2,8577,8578,8579,8580,0x14,8577,8578,8579,8580,0x4,8577,8578,8579,8580/1/9177,9178,9179,9180,0x26,6637,6638,6639,6640,6641,6642,6401,6402,6403,6404,0,5208,5209,5210,5211,5212,5213,5214,4852,4853,4854,0x20,5077,5078,5079,5437,5438,5439,5440,5441,5442,5443,6170,6171,6172,5453,5333,5455,5456,0x2,8697,8698,8699,8700,0x14,8697,8698,8699,8700,0x4,8697,8698,8699,8700/1/9297,9298,9299,9300,0x26,6757,6758,6759,6760,6761,6762,6521,6522,6523,6524,0,5328,5329,5330,5331,4848,4849,4850,4851,4852,4853,4854,0x16,4837,4838,4839,5197,5198,5199,5557,5558,5559,5560,5561,5562,5563,6290,6291,6292,6293,6294,5575,5576,0x2,8817,8818,8819,8820,0x14,8817,8818,8819,8820,0x4,8817,8818,8819,8820/1/9417,9418,9419,9420,0x26,6877,6878,6879,6880,6881,6882,6641,6642,6643,6644,0,5448,5449,5450,5451,4968,4969,4970,4971,4972,4973,4974,0x16,4957,4958,4959,5317,5318,5319,5320,5321,6167,6168,5687,5688,6409,6410,6411,6412,6413,6414,5695,5696,0x2,8937,8938,8939,8940,0x14,8937,8938,8939,8940,0x4,8937,8938,8939,8940/1/8097,8098,8099,8100,0x28,6757,6758,6759,6760,6277,6278,6279,6280,6281,6282,0,5207,5208,5088,5089,5090,5091,5092,5093,5094,0x16,5077,5078,5079,5437,5438,5439,5440,5441,6287,6288,5807,5808,6172,6173,6531,6532,6533,6534,5815,5816,0x2,9057,9058,9059,9060,0x14,9057,9058,9059,9060,0x4,9057,9058,9059,9060/1/8217,8218,8219,8220,0x28,6877,6878,6879,6880,6397,6398,6399,6400,6401,6402,0,5327,5328,5208,5209,5210,5211,5212,5213,5214,4873,4874,4875,4876,4877,4878,4879,4880,4881,4882,4883,4884,4885,4886,4887,4888,5197,5198,5199,5557,5558,5559,5560,5561,6407,6408,6409,6410,6292,6293,6651,6652,6653,6654,0x4,9177,9178,9179,9180,0x14,9177,9178,9179,9180,0x4,9177,9178,9179,9180/1/8337,8338,8339,8340,0x32,6517,6518,6519,6520,6521,6522,6039,5447,5448,5328,5329,5330,5331,5332,5333,5334,4993,4994,4995,4996,4997,4998,4999,5000,5001,5002,5003,5004,5005,5006,5007,5008,5317,5318,5319,5320,6047,6048,6049,6050,6051,6052,6053,6054,6412,6413,6771,6772,6773,6774,0x4,9297,9298,9299,9300,0x14,9297,9298,9299,9300,0x4,8097,8098,8099,8100/1/8457,8458,8459,8460,0x32,6637,6638,6639,6640,6641,6642,6159,5567,5568,5448,5449,5450,5451,5452,5453,5454,5113,5114,5115,5116,5117,5118,5119,5120,5121,5122,5123,5124,5125,5126,5127,5128,5437,5438,5439,5440,6167,6168,6169,6170,6171,6172,6173,6174,6532,6533,0x8,9417,9418,9419,9420,0x14,9417,9418,9419,9420,0x4,8217,8218,8219,8220/1/8577,8578,8579,8580,0x32,6757,6758,6759,6760,6761,6762,6279,5687,5688,5568,5569,5570,5571,5572,5573,5574,5233,5234,5235,5236,5237,5238,5239,5240,5241,5242,5243,5244,5245,5246,5247,5248,5557,5558,6047,6048,6287,6288,6289,6290,6291,6292,6293,6294,6771,0x9,9537,9538,9539,9540,0x14,9537,9538,9539,9540,0x4,8337,8338,8339,8340/1/8697,8698,8699,8700,0x32,6877,6878,6879,6880,6881,6882,6399,6400,6401,6402,6403,6404,0x22,6167,6168,6407,6408,6409,6410,6411,6412,6413,6414,6772,0,6774,0x7,9657,9658,9659,9660,0x14,9657,9658,9659,9660,0x4,8457,8458,8459,8460/1/8817,8818,8819,8820,0x36,6517,6518,6519,6520,6521,6522,6523,6524,0x22,6287,6288,6527,6528,6529,6530,6531,6532,6533,0x11,9777,9778,9779,9780,0x14,9777,9778,9779,9780,0x4,8577,8578,8579,8580/1/8937,8938,8939,8940,0x36,6637,6638,6639,6640,6641,6642,6643,6644,0x22,6407,6408,6647,6648,6649,6650,6651,6652,6653,6654,0x10,9897,9898,9899,9900,0x14,9897,9898,9899,9900,0x4,8697,8698,8699,8700/1/9057,9058,9059,9060,0x34,6755,6756,6757,6758,6759,6760,6761,6762,6763,6764,0x22,6527,6528,6767,6768,6769,6770,6771,6772,6773,0x11,10017,10018,10019,10020,0x14,10017,10018,10019,10020,0x4,8817,8818,8819,8820/1/9177,9178,9179,9180,0x19,7743,7744,7745,7746,0x11,6875,6876,6877,6878,6879,6880,6881,6882,6883,6884,0x22,6647,6648,6649,6650,6651,6652,6653,6654,0x12,10137,10138,10139,10140,0x14,10137,10138,10139,10140,0x4,8937,8938,8939,8940/1/9297,9298,9299,9300,0x19,7863,7864,7865,7866,0x11,6995,6996,6997,6998,6999,7000,7001,7002,7003,7004,0x22,6886,6887,6888,6889,6890,6891,6892,6893,6894,6895,6896,6897,6898,0x7,10257,10258,10259,10260,0x14,10257,10258,10259,10260,0x4,9057,9058,9059,9060/1/9417,9418,9419,9420,0x19,7983,7984,7985,7986,0x11,7115,7116,7117,7118,7119,7120,7121,7122,7123,7124,0x22,7006,7007,7008,7009,7010,7011,7012,7013,0,7015,0,7017,7018,0x33,9177,9178,9179,9180/1/8097,8098,8099,8100,0x19,8103,8104,8105,8106,0x43,7126,7127,7128,7129,7130,7131,7132,7133,7134,7135,7136,7137,7138,0x33,8097,8098,8099,8100/1/8217,8218,8219,8220,0x19,8223,8224,8225,8226,0x89,8217,8218,8219,8220/1/8337,8338,8339,8340,0x19,8343,8344,8345,8346,0x89,8337,8338,8339,8340/1/8457,8458,8459,8460,0x19,8463,8464,8465,8466,0x89,8457,8458,8459,8460/1/8577,8578,8579,8580,0x19,8583,8584,8585,8586,0x89,8577,8578,8579,8580/1/8697,8698,8699,8700,0x19,8703,8704,8705,8706,0x89,8697,8698,8699,8700/1/8817,8818,8819,8820,0x19,8823,8824,8825,8826,0x89,8817,8818,8819,8820/1/8937,8938,8939,8940,0x19,8943,8944,8945,8946,0x89,8937,8938,8939,8940/1/9057,9058,9059,9060,0x19,9063,9064,9065,9066,0x89,9057,9058,9059,9060/1/9177,9178,9179,9180,0x19,9183,9184,9185,9186,0x89,9177,9178,9179,9180/1/9297,9298,9299,9300,0x19,9303,9304,9305,9306,0x14,4598,4599,4600,4601,4602,4603,4604,4605,0x23,4607,4608,4609,4610,4611,4612x2,0x37,8097,8098,8099,8100/1/9417,9418,9419,9420,0x19,9423,9424,9425,9426,0x14,4718,4719,4720,4721,4722,4723,4724,4725,0x23,4727,4728,4729,4730,4731,4732x2,0x37,8217,8218,8219,8220/1/8097,8098,8099,8100,0x19,9543,9544,9545,9546,0x13,4837,4838,4839,4840,4841,4842,4843,4844,4845,0x23,4847,4848,4849,4850,4851,4852,4853,4854,4855,0x35,8337,8338,8339,8340/1/8217,8218,8219,8220,0x34,4955,0,4957,4958,4959,4960,4961,4962,4963,4964,4965,0x23,4967,4968,4969,4970,4971,4972,4973,4974,4975,0x35,8457,8458,8459,8460/1/8337,8338,8339,8340,0x36,5077,5078,5079,5080,5081,5082,5083,5084,5085,0x23,5087,5088,5089,5090,5091,5092,5093,5094,0x36,8577,8578,8579,8580/1/8457,8458,8459,8460,0x36,5197,5198,5199,5200,5201,5202,5203,5204,5205,0x23,5207,5208,5209,5210,5211,5212,5213,5214,0x36,8697,8698,8699,8700/1/8577,8578,8579,8580,0x32,4837,4838,4839,4840,4841,4842,4843,5320,5321,5322,5323,5324,5325,0x23,5327,5328,5329,5330,4847,4848,4849,4850,4851,4852,4853,4854,0x32,8817,8818,8819,8820/1/8697,8698,8699,8700,0x31,4837,4838,4839,4840,4841,4842,4843,4963,5440,5441,5442,5443,5444,5445,0x23,5447,5448,5449,5450,4967,4968,4969,4970,4971,4972,4973,4974,0x32,8937,8938,8939,8940/1/8817,8818,8819,8820,0x31,4957,4958,4959,4960,4961,4962,4963,5083,5560,5561,5562,5563,5564,5565,0x23,5567,5568,5569,5570,5087,5088,5089,5090,5091,5092,5093,5094,4853,4854,0x30,9057,9058,9059,9060/1/8937,8938,8939,8940,0x31,5077,5078,5079,5080,5081,5082,5083,5203,5680,5681,5682,5683,5684,5685,0x23,5687,5688,5689,5690,5207,5208,5209,5210,5211,5212,5213,5214,4973,4974,0x30,9177,9178,9179,9180/1/9057,9058,9059,9060,0x28,4837,4838,4839,5197,5198,5199,5200,5201,5202,5203,5323,0x33,5327,5328,5329,5330,5331,5332,5333,5334,5093,5094,0x30,8097,8098,8099,8100/1/9177,9178,9179,9180,0x27,4837,4838,4839,4840,5317,5318,5319,5320,5321,5322,5323,5443,0x33,5447,5448,5449,5450,5451,5452,5453,5454,4850,4851,4852,4853,4854,0x27,8217,8218,8219,8220/1/9297,9298,9299,9300,0x26,4837,4838,4839,4840,4841,5437,5438,5439,5440,5441,5442,6048,6049,6050,6051,6052,6053,6054,0x24,6037,6038,6039,6040,6041,6042,6043,5570,5571,5572,5573,5574,4970,4971,4972,4973,4974,0x27,8337,8338,8339,8340/1/9417,9418,9419,9420,0x26,4957,4958,4959,4960,4961,5557,5558,5559,5560,5561,5562,6168,6169,6170,6171,6172,6173,6174,7019,7020,7022,7023,7024,7025,7026,7027,7028,7029,7027,7028,7029,7030,7031,7032,7033,7034,7035,7036,7037,7038,7039,7040,6157,6158,6159,6160,6161,6162,6163,5448,5449,5087,5088,5089,5090,5091,5092,5093,5094,0x27,8457,8458,8459,8460/1/8097,8098,8099,8100,0x26,5077,5078,5079,5080,5081,5677,5678,5679,5680,5681,5682,6288,6289,6290,6291,6292,6293,6294,7139,7140,7142,7143,7144,7145,7146,7147,7148,7149,7147,7148,7149,7150,7151,7152,7153,7154,7155,7156,7157,7158,7159,7160,6277,6278,6279,6280,6281,6282,6283,5568,5569,5207,5208,5209,5210,5211,5212,5213,5214,0x27,8577,8578,8579,8580/1/8217,8218,8219,8220,0x26,5197,5198,5199,5200,5201,5202,5203,5323,5443,5444,5445,6408,6409,6410,6411,6412,6413,6414,7259,7260,7262,7263,7264,7265,7266,7267,7268,7269,7267,7268,7269,7270,7271,7272,7273,7274,7275,7276,7277,7278,7279,7280,6397,6398,6399,6400,6401,6402,6403,5688,5689,5327,5328,5329,5330,5331,5332,5333,5334,0x27,8697,8698,8699,8700/1/8337,8338,8339,8340,0x26,5317,5318,5319,5320,5321,5322,5323,5443,5563,5564,5565,6528,6529,6530,6531,6532,6533,6534,7379,7380,7382,7383,7384,7385,7386,7387,7388,7389,7387,7388,7389,7390,7391,7392,7393,7394,7395,7396,7397,7398,7399,7400,6517,6518,6519,6520,6521,6522,6523,5808,5809,5447,5448,5449,5450,5451,5452,5453,5454,0x27,8817,8818,8819,8820/1/8457,8458,8459,8460,0x26,5437,5438,5439,5440,5441,5442,5443,5563,5683,5684,5685,6648,6649,6650,6651,6652,6653,6654,0x24,6637,6638,6639,6640,6641,6037,6038,6039,6040,6041,6042,6043,5570,5571,5572,5573,5574,0x27,8937,8938,8939,8940/1/8577,8578,8579,8580,0x26,5557,5558,5559,5560,5561,6048,6049,6050,6051,6052,6053,6054,6769,6770,6771,6772,6773,6774,0x24,6757,6758,6759,6760,6761,6157,6158,6159,6160,6161,6162,6163,5690,5691,5692,5693,5694,0x27,9057,9058,9059,9060/1/8697,8698,8699,8700,0x26,5677,5678,5679,5680,6048,6049,6050,6051,6052,6053,6054,6174,6889,6890,0x28,6877,6878,6879,6880,6881,6277,6278,6037,6038,6039,6040,6041,6042,6043,5812,5813,5814,0x27,9177,9178,9179,9180/1/8817,8818,8819,8820,0x29,6048,6049,6050,6051,6052,6053,6173,6174,6294,0x35,6397,6398,6157,6158,6159,6160,6161,6162,6163,0x30,8097,8098,8099,8100/1/8937,8938,8939,8940,0x29,6168,6169,6170,6171,6172,6173,6293,6294,6414,0x35,6517,6518,6277,6278,6279,6280,6281,6282,6283,0x30,8217,8218,8219,8220/1/9057,9058,9059,9060,0x29,6288,6289,6290,6291,6292,6293,6413,6414,6534,0x35,6637,6638,6397,6398,6399,6400,6401,6402,6403,0x30,8337,8338,8339,8340/1/9177,9178,9179,9180,0x29,6408,6409,6410,6411,6412,6413,6533,6534,6654,0x35,6757,6758,6517,6518,6519,6520,6521,6522,6523,0x30,8457,8458,8459,8460/1/9297,9298,9299,9300,0x29,6528,6529,6530,6531,6532,6533,6653,0x37,6877,6878,6637,6638,6639,6640,6641,6642,6643,0x30,8577,8578,8579,8580/1/9417,9418,9419,9420,0x29,6648,6649,6650,6651,6652,6653,6773,0x39,6757,6758,6759,6760,6761,6762,6763,0x30,8697,8698,8699,8700/1/8817,8818,8819,8820,0x29,6768,6769,6770,6771,6772,6773,0x40,6877,6878,6879,6880,6881,6882,6883,0x30,8817,8818,8819,8820/1/8097,8098,8099,8100,0x112,8937,8938,8939,8940/1/8217,8218,8219,8220,0x112,9057,9058,9059,9060/1/8337,8338,8339,8340,0x112,9177,9178,9179,9180/1/8457,8458,8459,8460,0x112,8097,8098,8099,8100/1/8577,8578,8579,8580,0x112,8217,8218,8219,8220/1/8697,8698,8699,8700,0x112,8337,8338,8339,8340/1/8817,8818,8819,8820,0x112,8457,8458,8459,8460/1/8937,8938,8939,8940,0x112,8577,8578,8579,8580/1/9057,9058,9059,9060,0x112,8697,8698,8699,8700/1/9177,9178,9179,9180,0x112,8817,8818,8819,8820/1/9297,9298,9299,9300,0x112,8937,8938,8939,8940/1/9417,9418,9419,9420,0x112,9057,9058,9059,9060/1/9177,9178,9179,9180,0x112,9177,9178,9179,9180/1/9297,9298,9299,9300,0x112,9297,9298,9299,9300/1/9417,9418,9419,9420,0x112,9417,9418,9419,9420/1/9537,9538,9539,9540,0x112,9537,9538,9539,9540/1/9657,9658,9659,9660,0x112,9657,9658,9659,9660/1/9777,9778,9779,9780,0x112,9777,9778,9779,9780/1/9897,9898,9899,9900,0x112,9897,9898,9899,9900/1/10017,10018,10019,10020,0x112,10017,10018,10019,10020/1/10137,10138,10139,10140,0x112,10137,10138,10139,10140/1/10257,10258,10259,10260,0x112,10257,10258,10259,10260",
dataFormat:"RLE"
}]
};
LevelLevel16Resources=[new ig.Image("media/graphics/backgrounds/BG 1.png"),new ig.Image("media/graphics/backgrounds/tile2.png")]
});
ig.baked=!0;

ig.module("game.levels.level-17").requires("impact.image","game.entities.CPU","game.entities.obstacles-spike","game.entities.goal","game.entities.obstacles-gate","game.entities.char","game.entities.cannon","game.entities.yarn").defines(function(){
LevelLevel17={
entities:[{
type:"EntityCPU",x:-132,y:208
},{
type:"EntityObstaclesSpike",x:220,y:560
},{
type:"EntityGoal",x:440,y:356
},{
type:"EntityObstaclesSpike",x:220,y:480,settings:{
flip:"true"
}
},{
type:"EntityObstaclesSpike",x:628,y:560
},{
type:"EntityObstaclesSpike",
x:628,y:484,settings:{
flip:"true"
}
},{
type:"EntityObstaclesGate",x:574,y:590,settings:{
verticle:1,angle:"Math.PI/2",flip:1,closeDuration:"Math.random()*5"
}
},{
type:"EntityObstaclesGate",x:366,y:590,settings:{
verticle:1,angle:"Math.PI/2",closeDuration:"Math.random()*4"
}
},{
type:"EntityChar",x:463,y:528
},{
type:"EntityCannon",x:796,y:511,settings:{
maxTurn:"Math.PI/2",startingAngle:"-Math.PI/4"
}
},{
type:"EntityCannon",x:464,y:535,settings:{
goround:1
}
},{
type:"EntityCannon",x:272,y:699,settings:{
startingAngle:"Math.PI/4",
maxTurn:"Math.PI"
}
},{
type:"EntityCannon",x:652,y:699,settings:{
maxTurn:0,startingAngle:"-Math.PI/4"
}
},{
type:"EntityCannon",x:164,y:507,settings:{
startingAngle:"Math.PI*3/4",maxTurn:"Math.PI/2"
}
},{
type:"EntityYarn",x:572,y:420
},{
type:"EntityYarn",x:188,y:776
},{
type:"EntityYarn",x:236,y:512
}],layer:[{
name:"background",width:60,height:60,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/BG 1.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,dataCompressed:"1/1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60/1/61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120/1/121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180/1/181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240/1/241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300/1/301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360/1/361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420/1/421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480/1/481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540/1/541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600/1/601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660/1/661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720/1/721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780/1/781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840/1/841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900/1/901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960/1/961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1000,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020/1/1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080/1/1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140/1/1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200/1/1201,1202,1203,1204,1205,1206,1207,1208,1209,1210,1211,1212,1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260/1/1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320/1/1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380/1/1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440/1/1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500/1/1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560/1/1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620/1/1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680/1/1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740/1/1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800/1/1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860/1/1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920/1/1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980/1/1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040/1/2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100/1/2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160/1/2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220/1/2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280/1/2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300,2301,2302,2303,2304,2305,2306,2307,2308,2309,2310,2311,2312,2313,2314,2315,2316,2317,2318,2319,2320,2321,2322,2323,2324,2325,2326,2327,2328,2329,2330,2331,2332,2333,2334,2335,2336,2337,2338,2339,2340/1/2341,2342,2343,2344,2345,2346,2347,2348,2349,2350,2351,2352,2353,2354,2355,2356,2357,2358,2359,2360,2361,2362,2363,2364,2365,2366,2367,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383,2384,2385,2386,2387,2388,2389,2390,2391,2392,2393,2394,2395,2396,2397,2398,2399,2400/1/2401,2402,2403,2404,2405,2406,2407,2408,2409,2410,2411,2412,2413,2414,2415,2416,2417,2418,2419,2420,2421,2422,2423,2424,2425,2426,2427,2428,2429,2430,2431,2432,2433,2434,2435,2436,2437,2438,2439,2440,2441,2442,2443,2444,2445,2446,2447,2448,2449,2450,2451,2452,2453,2454,2455,2456,2457,2458,2459,2460/1/2461,2462,2463,2464,2465,2466,2467,2468,2469,2470,2471,2472,2473,2474,2475,2476,2477,2478,2479,2480,2481,2482,2483,2484,2485,2486,2487,2488,2489,2490,2491,2492,2493,2494,2495,2496,2497,2498,2499,2500,2501,2502,2503,2504,2505,2506,2507,2508,2509,2510,2511,2512,2513,2514,2515,2516,2517,2518,2519,2520/1/2521,2522,2523,2524,2525,2526,2527,2528,2529,2530,2531,2532,2533,2534,2535,2536,2537,2538,2539,2540,2541,2542,2543,2544,2545,2546,2547,2548,2549,2550,2551,2552,2553,2554,2555,2556,2557,2558,2559,2560,2561,2562,2563,2564,2565,2566,2567,2568,2569,2570,2571,2572,2573,2574,2575,2576,2577,2578,2579,2580/1/2581,2582,2583,2584,2585,2586,2587,2588,2589,2590,2591,2592,2593,2594,2595,2596,2597,2598,2599,2600,2601,2602,2603,2604,2605,2606,2607,2608,2609,2610,2611,2612,2613,2614,2615,2616,2617,2618,2619,2620,2621,2622,2623,2624,2625,2626,2627,2628,2629,2630,2631,2632,2633,2634,2635,2636,2637,2638,2639,2640/1/2641,2642,2643,2644,2645,2646,2647,2648,2649,2650,2651,2652,2653,2654,2655,2656,2657,2658,2659,2660,2661,2662,2663,2664,2665,2666,2667,2668,2669,2670,2671,2672,2673,2674,2675,2676,2677,2678,2679,2680,2681,2682,2683,2684,2685,2686,2687,2688,2689,2690,2691,2692,2693,2694,2695,2696,2697,2698,2699,2700/1/2701,2702,2703,2704,2705,2706,2707,2708,2709,2710,2711,2712,2713,2714,2715,2716,2717,2718,2719,2720,2721,2722,2723,2724,2725,2726,2727,2728,2729,2730,2731,2732,2733,2734,2735,2736,2737,2738,2739,2740,2741,2742,2743,2744,2745,2746,2747,2748,2749,2750,2751,2752,2753,2754,2755,2756,2757,2758,2759,2760/1/2761,2762,2763,2764,2765,2766,2767,2768,2769,2770,2771,2772,2773,2774,2775,2776,2777,2778,2779,2780,2781,2782,2783,2784,2785,2786,2787,2788,2789,2790,2791,2792,2793,2794,2795,2796,2797,2798,2799,2800,2801,2802,2803,2804,2805,2806,2807,2808,2809,2810,2811,2812,2813,2814,2815,2816,2817,2818,2819,2820/1/2821,2822,2823,2824,2825,2826,2827,2828,2829,2830,2831,2832,2833,2834,2835,2836,2837,2838,2839,2840,2841,2842,2843,2844,2845,2846,2847,2848,2849,2850,2851,2852,2853,2854,2855,2856,2857,2858,2859,2860,2861,2862,2863,2864,2865,2866,2867,2868,2869,2870,2871,2872,2873,2874,2875,2876,2877,2878,2879,2880/1/2881,2882,2883,2884,2885,2886,2887,2888,2889,2890,2891,2892,2893,2894,2895,2896,2897,2898,2899,2900,2901,2902,2903,2904,2905,2906,2907,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940/1/2941,2942,2943,2944,2945,2946,2947,2948,2949,2950,2951,2952,2953,2954,2955,2956,2957,2958,2959,2960,2961,2962,2963,2964,2965,2966,2967,2968,2969,2970,2971,2972,2973,2974,2975,2976,2977,2978,2979,2980,2981,2982,2983,2984,2985,2986,2987,2988,2989,2990,2991,2992,2993,2994,2995,2996,2997,2998,2999,3000/1/3001,3002,3003,3004,3005,3006,3007,3008,3009,3010,3011,3012,3013,3014,3015,3016,3017,3018,3019,3020,3021,3022,3023,3024,3025,3026,3027,3028,3029,3030,3031,3032,3033,3034,3035,3036,3037,3038,3039,3040,3041,3042,3043,3044,3045,3046,3047,3048,3049,3050,3051,3052,3053,3054,3055,3056,3057,3058,3059,3060/1/3061,3062,3063,3064,3065,3066,3067,3068,3069,3070,3071,3072,3073,3074,3075,3076,3077,3078,3079,3080,3081,3082,3083,3084,3085,3086,3087,3088,3089,3090,3091,3092,3093,3094,3095,3096,3097,3098,3099,3100,3101,3102,3103,3104,3105,3106,3107,3108,3109,3110,3111,3112,3113,3114,3115,3116,3117,3118,3119,3120/1/3121,3122,3123,3124,3125,3126,3127,3128,3129,3130,3131,3132,3133,3134,3135,3136,3137,3138,3139,3140,3141,3142,3143,3144,3145,3146,3147,3148,3149,3150,3151,3152,3153,3154,3155,3156,3157,3158,3159,3160,3161,3162,3163,3164,3165,3166,3167,3168,3169,3170,3171,3172,3173,3174,3175,3176,3177,3178,3179,3180/1/3181,3182,3183,3184,3185,3186,3187,3188,3189,3190,3191,3192,3193,3194,3195,3196,3197,3198,3199,3200,3201,3202,3203,3204,3205,3206,3207,3208,3209,3210,3211,3212,3213,3214,3215,3216,3217,3218,3219,3220,3221,3222,3223,3224,3225,3226,3227,3228,3229,3230,3231,3232,3233,3234,3235,3236,3237,3238,3239,3240/1/3241,3242,3243,3244,3245,3246,3247,3248,3249,3250,3251,3252,3253,3254,3255,3256,3257,3258,3259,3260,3261,3262,3263,3264,3265,3266,3267,3268,3269,3270,3271,3272,3273,3274,3275,3276,3277,3278,3279,3280,3281,3282,3283,3284,3285,3286,3287,3288,3289,3290,3291,3292,3293,3294,3295,3296,3297,3298,3299,3300/1/3301,3302,3303,3304,3305,3306,3307,3308,3309,3310,3311,3312,3313,3314,3315,3316,3317,3318,3319,3320,3321,3322,3323,3324,3325,3326,3327,3328,3329,3330,3331,3332,3333,3334,3335,3336,3337,3338,3339,3340,3341,3342,3343,3344,3345,3346,3347,3348,3349,3350,3351,3352,3353,3354,3355,3356,3357,3358,3359,3360/1/3361,3362,3363,3364,3365,3366,3367,3368,3369,3370,3371,3372,3373,3374,3375,3376,3377,3378,3379,3380,3381,3382,3383,3384,3385,3386,3387,3388,3389,3390,3391,3392,3393,3394,3395,3396,3397,3398,3399,3400,3401,3402,3403,3404,3405,3406,3407,3408,3409,3410,3411,3412,3413,3414,3415,3416,3417,3418,3419,3420/1/3421,3422,3423,3424,3425,3426,3427,3428,3429,3430,3431,3432,3433,3434,3435,3436,3437,3438,3439,3440,3441,3442,3443,3444,3445,3446,3447,3448,3449,3450,3451,3452,3453,3454,3455,3456,3457,3458,3459,3460,3461,3462,3463,3464,3465,3466,3467,3468,3469,3470,3471,3472,3473,3474,3475,3476,3477,3478,3479,3480/1/3481,3482,3483,3484,3485,3486,3487,3488,3489,3490,3491,3492,3493,3494,3495,3496,3497,3498,3499,3500,3501,3502,3503,3504,3505,3506,3507,3508,3509,3510,3511,3512,3513,3514,3515,3516,3517,3518,3519,3520,3521,3522,3523,3524,3525,3526,3527,3528,3529,3530,3531,3532,3533,3534,3535,3536,3537,3538,3539,3540/1/3541,3542,3543,3544,3545,3546,3547,3548,3549,3550,3551,3552,3553,3554,3555,3556,3557,3558,3559,3560,3561,3562,3563,3564,3565,3566,3567,3568,3569,3570,3571,3572,3573,3574,3575,3576,3577,3578,3579,3580,3581,3582,3583,3584,3585,3586,3587,3588,3589,3590,3591,3592,3593,3594,3595,3596,3597,3598,3599,3600",
dataFormat:"RLE"
},{
name:"collision",width:60,height:60,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,dataCompressed:"2/1x60/6/1x2,0x56,1x2/1/1x2,0x43,1x2,0x11,1x2/1/1x2,0x44,1x9,0x3,1x2/10/1x2,0x44,1,0x7,1,0x3,1x2/1/1x2,0x17,13,0x26,1,0x7,1,0x3,1x2/1/1x2,0x18,13,0x18,35,13,0x5,1,0x7,1,0x3,1x2/1/1x2,0x14,24,0x4,13,0x16,35,0x2,13,0x4,1,0x7,1,0x3,1x2/1/1x2,0x15,24,0x4,13,0x14,35,0x4,2,0x3,1,0x7,1,0x3,1x2/1/1x2,0x16,24,0x4,13,0x12,35,0x4,2,0x4,1,0x7,1,0x3,1x2/1/1x2,0x17,24,0x4,13,0,1x8,0,35,0x4,2,0x5,1,0x7,1,0x3,1x2/1/1x2,0x18,24,0x4,13,1x8,35,0x4,2,0x6,1,0x7,1,0x3,1x2/1/1x2,0x19,24,0x16,2,0x7,1,0x7,1,0x3,1x2/1/1x2,0x20,24,0x14,2,0x8,1,0x7,1,0x3,1x2/1/1x2,0x6,1x15,24,0x12,2,1x2,0x7,1,0x7,1,0x3,1x2/5/1x2,0x6,1,0x49,1x2/1/1x2,0x6,1,0x4,1,0x44,1x2/1/1x2,0x6,1,0x5,1x9,35,0x12,13,1x2,0x19,1x2/1/1x2,0x6,1,0x4,1,0x8,35,0x14,13,0x20,1x2/1/1x2,0x6,1,0x4,1,0x7,35,0x16,13,0x19,1x2/1/1x2,0x6,1,0x4,1,0x6,35,0x18,13,0x18,1x2/1/1x2,0x6,1,0x4,1,0x5,35,0x20,13,0x17,1x2/1/1x2,0x6,1,0x4,1,0x4,35,0x22,13,0x16,1x2/1/1x2,0x6,1,0x4,1,0x3,35,0x5,2,1x12,24,0x5,13,0x15,1x2/1/1x2,0x6,1,0x4,1,0x8,2,0x14,24,0x20,1x2/1/1x2,0x6,1,0x4,1,0x7,2,0x16,24,0x19,1x2/1/1x2,0x6,1,0x4,1,35,0x5,2,0x18,24,0x18,1x2/1/1x2,0x6,1,0x4,35,0x44,1x2/1/1x2,0x6,1,0x49,1x2/1/1x2,0x6,1,24,0x48,1x2/1/1x2,0x6,1,0,24,0x5,2,0x41,1x2/1/1x2,0x6,1,0x2,24,0x3,2,0x42,1x2/1/1x2,0x6,1x7,0x43,1x2/8/1x2,0x56,1x2",
dataFormat:"RLE"
},{
name:"tile",width:120,height:120,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/tile2.png",repeat:!1,preRender:!0,distance:"1",tilesize:8,foreground:!1,dataCompressed:"1/7019,7020,7021,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7032,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7024,7025,7026,7027,7028,7737,7738,7739,7740,7033,7034,7035,7036,7037,7038,7039,7040/1/7139,7140,7141,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7152,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7144,7145,7146,7147,7148,7857,7858,7859,7860,7153,7154,7155,7156,7157,7158,7159,7160/1/7259,7260,7261,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7272,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7263,7264,7265,7266,7267,7268,7269,7270,7271,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7264,7265,7266,7267,7268,8097,8098,8099,8100,7273,7274,7275,7276,7277,7278,7279,7280/1/7379,7380,7381,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7392,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7383,7384,7385,7386,7387,7388,7389,7390,7391,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7384,7385,7386,7387,7388,8217,8218,8219,8220,7393,7394,7395,7396,7397,7398,7399,7400/1/8217,8218,8219,8220,0x104,8337,8338,8339,8340,0x4,8217,8218,8219,8220/1/8337,8338,8339,8340,0x104,8457,8458,8459,8460,0x4,8337,8338,8339,8340/1/8457,8458,8459,8460,0x104,8577,8578,8579,8580,0x4,8457,8458,8459,8460/1/8577,8578,8579,8580,0x104,8697,8698,8699,8700,0x4,8577,8578,8579,8580/1/8697,8698,8699,8700,0x104,8817,8818,8819,8820,0x4,8697,8698,8699,8700/1/8817,8818,8819,8820,0x104,8937,8938,8939,8940,0x4,8817,8818,8819,8820/1/8937,8938,8939,8940,0x104,8097,8098,8099,8100,0x4,8937,8938,8939,8940/1/9057,9058,9059,9060,0x104,8217,8218,8219,8220,0x4,8097,8098,8099,8100/1/9177,9178,9179,9180,0x104,8337,8338,8339,8340,0x4,8217,8218,8219,8220/1/8097,8098,8099,8100,0x104,8457,8458,8459,8460,0x4,8337,8338,8339,8340/1/8217,8218,8219,8220,0x104,8577,8578,8579,8580,0x4,8457,8458,8459,8460/1/8337,8338,8339,8340,0x55,2070,0x48,8697,8698,8699,8700,0x4,8577,8578,8579,8580/1/8457,8458,8459,8460,0x54,2069,2070,0x30,7737,7738,7739,7740,6299,6300,6301,6302,6303,6304,6305,6306,6307,6308,6309,6310,6311,6312,8817,8818,8819,8820,0x4,8697,8698,8699,8700/1/8577,8578,8579,8580,0x54,2069,2070,0x30,7857,7858,7859,7860,6419,6420,6421,6422,6423,6424,6425,6426,6427,6428,6429,6430,6431,6432,8937,8938,8939,8940,0x4,8817,8818,8819,8820/1/8697,8698,8699,8700,0x54,2069,2070,0x30,7977,7978,7979,7980,6539,6540,6541,6542,6543,6544,6545,6546,6547,6548,6549,6550,6551,6552,8097,8098,8099,8100,0x4,8937,8938,8939,8940/1/8817,8818,8819,8820,0x54,2069,2070,0x30,8097,8098,8099,8100,6659,6660,6661,6662,6663,6664,6665,6666,6667,6668,6669,6670,6671,6672,8217,8218,8219,8220,0x4,9057,9058,9059,9060/1/8937,8938,8939,8940,0x54,2069,2070,0x30,8217,8218,8219,8220,0x14,8337,8338,8339,8340,0x4,9177,9178,9179,9180/1/9057,9058,9059,9060,0x54,2069,2070,0x30,8337,8338,8339,8340,0x14,8457,8458,8459,8460,0x4,8097,8098,8099,8100/1/9177,9178,9179,9180,0x53,1284,1770,1771,0x30,8457,8458,8459,8460,0x14,8577,8578,8579,8580,0x4,8217,8218,8219,8220/1/9297,9298,9299,9300,0x53,1284,1830,1831,0x30,8577,8578,8579,8580,0x14,8697,8698,8699,8700,0x4,8337,8338,8339,8340/1/9417,9418,9419,9420,0x86,8697,8698,8699,8700,0x14,8817,8818,8819,8820,0x4,8457,8458,8459,8460/1/8097,8098,8099,8100,0x86,8817,8818,8819,8820,0x14,8937,8938,8939,8940,0x4,8577,8578,8579,8580/1/8217,8218,8219,8220,0x86,8937,8938,8939,8940,0x14,8097,8098,8099,8100,0x4,8697,8698,8699,8700/1/8337,8338,8339,8340,0x86,9057,9058,9059,9060,0x14,8217,8218,8219,8220,0x4,8817,8818,8819,8820/1/8457,8458,8459,8460,0x86,9177,9178,9179,9180,0x14,8337,8338,8339,8340,0x4,8937,8938,8939,8940/1/8577,8578,8579,8580,0x86,9297,9298,9299,9300,0x14,8457,8458,8459,8460,0x4,9057,9058,9059,9060/1/8697,8698,8699,8700,0x86,9417,9418,9419,9420,0x14,8577,8578,8579,8580,0x4,9177,9178,9179,9180/1/8217,8218,8219,8220,0x86,9537,9538,9539,9540,0x14,8697,8698,8699,8700,0x4,8097,8098,8099,8100/1/8337,8338,8339,8340,0x86,9657,9658,9659,9660,0x14,8817,8818,8819,8820,0x4,8217,8218,8219,8220/1/8457,8458,8459,8460,0x86,9777,9778,9779,9780,0x14,8937,8938,8939,8940,0x4,8337,8338,8339,8340/1/8577,8578,8579,8580,0x86,9897,9898,9899,9900,0x14,8337,8338,8339,8340,0x4,8457,8458,8459,8460/1/8697,8698,8699,8700,0x86,10017,10018,10019,10020,0x14,8457,8458,8459,8460,0x4,8577,8578,8579,8580/1/8817,8818,8819,8820,0x86,10137,10138,10139,10140,0x14,8097,8098,8099,8100,0x4,8697,8698,8699,8700/1/8937,8938,8939,8940,0x37,4854,0x48,10257,10258,10259,10260,0x14,8217,8218,8219,8220,0x4,8817,8818,8819,8820/1/9057,9058,9059,9060,0x33,4849,4850,4851,4852,4853,4854,0x47,7737,7738,7739,7740,0x14,8337,8338,8339,8340,0x4,8937,8938,8939,8940/1/9177,9178,9179,9180,0x33,4969,4970,4971,4972,4973,4853,0x35,4607,4608,4609,4610,4611,4612,4613,4614,4615,4616,0x2,7857,7858,7859,7860,0x14,8457,8458,8459,8460,0x4,9057,9058,9059,9060/1/9297,9298,9299,9300,0x33,5089,5090,5091,5092,5093,4973,0x32,4837,4838,4839,4727,4728,4729,4730,4731,4732,4733,4734,4735,4736,0x2,7977,7978,7979,7980,0x14,8577,8578,8579,8580,0x4,9177,9178,9179,9180/1/8577,8578,8579,8580,0x31,5201,5202,5209,5210,5211,5212,5213,5093,0x31,4837,4838,4839,4840,4841,4842,4849,4850,4851,4852,4853,4854,4855,4856,0x2,8097,8098,8099,8100,0x14,8697,8698,8699,8700,0x4,8097,8098,8099,8100/1/8697,8698,8699,8700,0x31,5321,5322,5208,5209,5210,5211,5212,5213,0x30,4837,4957,4958,4959,4960,4961,4962,4969,4970,4971,4972,4973,4974,4975,4976,0x2,8217,8218,8219,8220,0x14,8817,8818,8819,8820,0x4,8217,8218,8219,8220/1/8817,8818,8819,8820,0x30,5440,5441,5442,5443,5444,5572,5573,5574,4849,4850,4851,4852,0x27,4957,5077,5078,5079,5080,5081,5082,5083,5090,5091,5092,5093,5094,5095,5096,0x2,8337,8338,8339,8340,0x14,8937,8938,8939,8940,0x4,8337,8338,8339,8340/1/8937,8938,8939,8940,0x27,6398,6399,6400,6401,5561,5562,5563,5564,5571,5572,4968,4969,4970,4971,4972,4973,4974,0x23,4837,4838,4839,5197,5198,5199,5200,5201,5202,5203,5210,5211,4849,5213,4851,5215,5216,0x2,8457,8458,8459,8460,0x14,8457,8458,8459,8460,0x4,8457,8458,8459,8460/1/9057,9058,9059,9060,0x27,6518,6519,6520,6521,5681,5682,5683,5684,5691,5692,5088,5089,5090,5091,5092,5093,5094,0x23,4957,4958,4959,5317,5318,5319,5320,5321,5322,5323,6050,6051,4969,5333,5213,5335,5336,0x2,8577,8578,8579,8580,0x14,8577,8578,8579,8580,0x4,8577,8578,8579,8580/1/9177,9178,9179,9180,0x26,6637,6638,6639,6640,6641,6642,6401,6402,6403,6404,0,5208,5209,5210,5211,5212,5213,5214,4852,4853,4854,0x20,5077,5078,5079,5437,5438,5439,5440,5441,5442,5443,6170,6171,6172,5453,5333,5455,5456,0x2,8697,8698,8699,8700,0x14,8697,8698,8699,8700,0x4,8697,8698,8699,8700/1/9297,9298,9299,9300,0x26,6757,6758,6759,6760,6761,6762,6521,6522,6523,6524,0,5328,5329,5330,5331,4848,4849,4850,4851,4852,4853,4854,0x16,4837,4838,4839,5197,5198,5199,5557,5558,5559,5560,5561,5562,5563,6290,6291,6292,6293,6294,5575,5576,0x2,8817,8818,8819,8820,0x14,8817,8818,8819,8820,0x4,8817,8818,8819,8820/1/9417,9418,9419,9420,0x26,6877,6878,6879,6880,6881,6882,6641,6642,6643,6644,0,5448,5449,5450,5451,4968,4969,4970,4971,4972,4973,4974,0x16,4957,4958,4959,5317,5318,5319,5320,5321,6167,6168,5687,5688,6409,6410,6411,6412,6413,6414,5695,5696,0x2,8937,8938,8939,8940,0x14,8937,8938,8939,8940,0x4,8937,8938,8939,8940/1/8097,8098,8099,8100,0x28,6757,6758,6759,6760,6277,6278,6279,6280,6281,6282,0,5207,5208,5088,5089,5090,5091,5092,5093,5094,0x16,5077,5078,5079,5437,5438,5439,5440,5441,6287,6288,5807,5808,6172,6173,6531,6532,6533,6534,5815,5816,0x2,9057,9058,9059,9060,0x14,9057,9058,9059,9060,0x4,9057,9058,9059,9060/1/8217,8218,8219,8220,0x28,6877,6878,6879,6880,6397,6398,6399,6400,6401,6402,0,5327,5328,5208,5209,5210,5211,5212,5213,5214,4873,4874,4875,4876,4877,4878,4879,4880,4881,4882,4883,4884,4885,4886,4887,4888,5197,5198,5199,5557,5558,5559,5560,5561,6407,6408,6409,6410,6292,6293,6651,6652,6653,6654,0x4,9177,9178,9179,9180,0x14,9177,9178,9179,9180,0x4,9177,9178,9179,9180/1/8337,8338,8339,8340,0x32,6517,6518,6519,6520,6521,6522,6039,5447,5448,5328,5329,5330,5331,5332,5333,5334,4993,4994,4995,4996,4997,4998,4999,5000,5001,5002,5003,5004,5005,5006,5007,5008,5317,5318,5319,5320,6047,6048,6049,6050,6051,6052,6053,6054,6412,6413,6771,6772,6773,6774,0x4,9297,9298,9299,9300,0x14,9297,9298,9299,9300,0x4,8097,8098,8099,8100/1/8457,8458,8459,8460,0x32,6637,6638,6639,6640,6641,6642,6159,5567,5568,5448,5449,5450,5451,5452,5453,5454,5113,5114,5115,5116,5117,5118,5119,5120,5121,5122,5123,5124,5125,5126,5127,5128,5437,5438,5439,5440,6167,6168,6169,6170,6171,6172,6173,6174,6532,6533,0x8,9417,9418,9419,9420,0x14,9417,9418,9419,9420,0x4,8217,8218,8219,8220/1/8577,8578,8579,8580,0x32,6757,6758,6759,6760,6761,6762,6279,5687,5688,5568,5569,5570,5571,5572,5573,5574,5233,5234,5235,5236,5237,5238,5239,5240,5241,5242,5243,5244,5245,5246,5247,5248,5557,5558,6047,6048,6287,6288,6289,6290,6291,6292,6293,6294,6771,0x9,9537,9538,9539,9540,0x14,9537,9538,9539,9540,0x4,8337,8338,8339,8340/1/8697,8698,8699,8700,0x32,6877,6878,6879,6880,6881,6882,6399,6400,6401,6402,6403,6404,0x22,6167,6168,6407,6408,6409,6410,6411,6412,6413,6414,6772,0,6774,0x7,9657,9658,9659,9660,0x14,9657,9658,9659,9660,0x4,8457,8458,8459,8460/1/8817,8818,8819,8820,0x36,6517,6518,6519,6520,6521,6522,6523,6524,0x22,6287,6288,6527,6528,6529,6530,6531,6532,6533,0x11,9777,9778,9779,9780,0x14,9777,9778,9779,9780,0x4,8577,8578,8579,8580/1/8937,8938,8939,8940,0x10,6299,6300,6301,6302,6303,6304,6305,6306,6307,6308,6309,6310,6311,6312,0x12,6637,6638,6639,6640,6641,6642,6643,6644,0x22,6407,6408,6647,6648,6649,6650,6651,6652,6653,6654,0x10,9897,9898,9899,9900,0x14,9897,9898,9899,9900,0x4,8697,8698,8699,8700/1/9057,9058,9059,9060,0x10,6419,6420,6421,6422,6423,6424,6425,6426,6427,6428,6429,6430,6431,6432,0x10,6755,6756,6757,6758,6759,6760,6761,6762,6763,6764,0x22,6527,6528,6767,6768,6769,6770,6771,6772,6773,0x11,10017,10018,10019,10020,0x14,10017,10018,10019,10020,0x4,8817,8818,8819,8820/1/9177,9178,9179,9180,0x10,6539,6540,6541,6542,6543,6544,6545,6546,6547,6548,6549,6550,6551,6552,0x10,6875,6876,6877,6878,6879,6880,6881,6882,6883,6884,0x22,6647,6648,6649,6650,6651,6652,6653,6654,0x12,10137,10138,10139,10140,0x14,10137,10138,10139,10140,0x4,8937,8938,8939,8940/1/9297,9298,9299,9300,0x10,6659,6660,6661,6662,6663,6664,6665,6666,6667,6668,6669,6670,6671,6672,0x10,6995,6996,6997,6998,6999,7000,7001,7002,7003,7004,0x22,6886,6887,6888,6889,6890,6891,6892,6893,6894,6895,6896,6897,6898,0x7,10257,10258,10259,10260,0x14,10257,10258,10259,10260,0x4,9057,9058,9059,9060/1/9417,9418,9419,9420,0x10,7977,7978,7979,7980,0x20,7115,7116,7117,7118,7119,7120,7121,7122,7123,7124,0x22,7006,7007,7008,7009,7010,7011,7012,7013,0,7015,0,7017,7018,0x33,9177,9178,9179,9180/1/8097,8098,8099,8100,0x10,8097,8098,8099,8100,0x52,7126,7127,7128,7129,7130,7131,7132,7133,7134,7135,7136,7137,7138,0x33,8097,8098,8099,8100/1/8217,8218,8219,8220,0x10,8217,8218,8219,8220,0x98,8217,8218,8219,8220/1/8337,8338,8339,8340,0x10,8337,8338,8339,8340,0x98,8337,8338,8339,8340/1/8457,8458,8459,8460,0x10,8457,8458,8459,8460,0x98,8457,8458,8459,8460/1/8577,8578,8579,8580,0x10,8577,8578,8579,8580,0x98,8577,8578,8579,8580/1/8697,8698,8699,8700,0x10,8697,8698,8699,8700,0x98,8697,8698,8699,8700/1/8817,8818,8819,8820,0x10,8817,8818,8819,8820,0x98,8817,8818,8819,8820/1/8937,8938,8939,8940,0x10,8097,8098,8099,8100,0x98,8937,8938,8939,8940/1/9057,9058,9059,9060,0x10,8217,8218,8219,8220,0x98,9057,9058,9059,9060/1/9177,9178,9179,9180,0x10,8337,8338,8339,8340,0x98,9177,9178,9179,9180/1/9297,9298,9299,9300,0x10,8457,8458,8459,8460,0x23,4598,4599,4600,4601,4602,4603,4604,4605,0x23,4607,4608,4609,4610,4611,4612x2,0x37,8097,8098,8099,8100/1/9417,9418,9419,9420,0x10,8577,8578,8579,8580,0x8,7743,7744,7745,7746,0x11,4718,4719,4720,4721,4722,4723,4724,4725,0x23,4727,4728,4729,4730,4731,4732x2,0x37,8217,8218,8219,8220/1/8097,8098,8099,8100,0x10,8697,8698,8699,8700,0x8,7863,7864,7865,7866,0x10,4837,4838,4839,4840,4841,4842,4843,4844,4845,0x23,4847,4848,4849,4850,4851,4852,4853,4854,4855,0x35,8337,8338,8339,8340/1/8217,8218,8219,8220,0x10,8817,8818,8819,8820,0x8,7983,7984,7985,7986,0x8,4955,0,4957,4958,4959,4960,4961,4962,4963,4964,4965,0x23,4967,4968,4969,4970,4971,4972,4973,4974,4975,0x35,8457,8458,8459,8460/1/8337,8338,8339,8340,0x10,8937,8938,8939,8940,0x8,8103,8104,8105,8106,0x10,5077,5078,5079,5080,5081,5082,5083,5084,5085,0x23,5087,5088,5089,5090,5091,5092,5093,5094,0x36,8577,8578,8579,8580/1/8457,8458,8459,8460,0x10,9057,9058,9059,9060,0x8,8223,8224,8225,8226,0x10,5197,5198,5199,5200,5201,5202,5203,5204,5205,0x23,5207,5208,5209,5210,5211,5212,5213,5214,0x36,8697,8698,8699,8700/1/8577,8578,8579,8580,0x10,9177,9178,9179,9180,0x8,8343,8344,8345,8346,0x6,4837,4838,4839,4840,4841,4842,4843,5320,5321,5322,5323,5324,5325,0x23,5327,5328,5329,5330,4847,4848,4849,4850,4851,4852,4853,4854,0x32,8817,8818,8819,8820/1/8697,8698,8699,8700,0x10,8223,8224,8225,8226,0x8,8463,8464,8465,8466,0x5,4837,4838,4839,4840,4841,4842,4843,4963,5440,5441,5442,5443,5444,5445,0x23,5447,5448,5449,5450,4967,4968,4969,4970,4971,4972,4973,4974,0x32,8937,8938,8939,8940/1/8817,8818,8819,8820,0x10,8343,8344,8345,8346,0x8,8583,8584,8585,8586,0x5,4957,4958,4959,4960,4961,4962,4963,5083,5560,5561,5562,5563,5564,5565,0x23,5567,5568,5569,5570,5087,5088,5089,5090,5091,5092,5093,5094,4853,4854,0x30,9057,9058,9059,9060/1/8937,8938,8939,8940,0x10,8463,8464,8465,8466,0x8,8703,8704,8705,8706,0x5,5077,5078,5079,5080,5081,5082,5083,5203,5680,5681,5682,5683,5684,5685,0x23,5687,5688,5689,5690,5207,5208,5209,5210,5211,5212,5213,5214,4973,4974,0x30,9177,9178,9179,9180/1/9057,9058,9059,9060,0x10,8583,8584,8585,8586,0x8,8823,8824,8825,8826,0x2,4837,4838,4839,5197,5198,5199,5200,5201,5202,5203,5323,0x33,5327,5328,5329,5330,5331,5332,5333,5334,5093,5094,0x30,8097,8098,8099,8100/1/9177,9178,9179,9180,0x10,8703,8704,8705,8706,0x8,8943,8944,8945,8946,0,4837,4838,4839,4840,5317,5318,5319,5320,5321,5322,5323,5443,0x33,5447,5448,5449,5450,5451,5452,5453,5454,4850,4851,4852,4853,4854,0x27,8217,8218,8219,8220/1/9297,9298,9299,9300,0x10,8097,8098,8099,8100,0x8,9063,9064,9065,9066,4837,4838,4839,4840,4841,5437,5438,5439,5440,5441,5442,6048,6049,6050,6051,6052,6053,6054,0x24,6037,6038,6039,6040,6041,6042,6043,5570,5571,5572,5573,5574,4970,4971,4972,4973,4974,0x27,8337,8338,8339,8340/1/9417,9418,9419,9420,0x10,8217,8218,8219,8220,0x8,9183,9184,9185,9186,4957,4958,4959,4960,4961,5557,5558,5559,5560,5561,5562,6168,6169,6170,6171,6172,6173,6174,7019,7020,7022,7023,7024,7025,7026,7027,7028,7029,7027,7028,7029,7030,7031,7032,7033,7034,7035,7036,7037,7038,7039,7040,6157,6158,6159,6160,6161,6162,6163,5448,5449,5087,5088,5089,5090,5091,5092,5093,5094,0x27,8457,8458,8459,8460/1/8097,8098,8099,8100,0x10,8337,8338,8339,8340,0x8,9303,9304,9305,9306,5077,5078,5079,5080,5081,5677,5678,5679,5680,5681,5682,6288,6289,6290,6291,6292,6293,6294,7139,7140,7142,7143,7144,7145,7146,7147,7148,7149,7147,7148,7149,7150,7151,7152,7153,7154,7155,7156,7157,7158,7159,7160,6277,6278,6279,6280,6281,6282,6283,5568,5569,5207,5208,5209,5210,5211,5212,5213,5214,0x27,8577,8578,8579,8580/1/8217,8218,8219,8220,0x10,8457,8458,8459,8460,0x8,9423,9424,9425,9426,5197,5198,5199,5200,5201,5202,5203,5323,5443,5444,5445,6408,6409,6410,6411,6412,6413,6414,7259,7260,7262,7263,7264,7265,7266,7267,7268,7269,7267,7268,7269,7270,7271,7272,7273,7274,7275,7276,7277,7278,7279,7280,6397,6398,6399,6400,6401,6402,6403,5688,5689,5327,5328,5329,5330,5331,5332,5333,5334,0x27,8697,8698,8699,8700/1/8337,8338,8339,8340,0x10,8577,8578,8579,8580,0x8,9543,9544,9545,9546,4841,4842,4843,4844,5321,5322,5323,5443,5563,5564,5565,6528,6529,6530,6531,6532,6533,6534,7379,7380,7382,7383,7384,7385,7386,7387,7388,7389,7387,7388,7389,7390,7391,7392,7393,7394,7395,7396,7397,7398,7399,7400,6517,6518,6519,6520,6521,6522,6523,5808,5809,5447,5448,5449,5450,5451,5452,5453,5454,0x27,8817,8818,8819,8820/1/8457,8458,8459,8460,0x10,8697,8698,8699,8700,0x7,5075,5076,5077,5078,5079,4961,4962,4963,4964,5441,5442,5443,5563,5683,6289,6290,6291,6292,6293,6651,6652,6653,6654,0x24,6637,6638,6639,6640,6641,6037,6038,6039,6040,6041,6042,6043,5570,5571,5572,5573,5574,0x27,8937,8938,8939,8940/1/8577,8578,8579,8580,0x10,8817,8818,8819,8820,0x7,5195,5196,5197,5198,5199,5081,5082,5083,5084,5561,6048,6049,6050,6051,6409,6410,6411,6412,6413,6771,6772,6773,6774,0x24,6757,6758,6759,6760,6761,6157,6158,6159,6160,6161,6162,6163,5690,5691,5692,5693,5694,0x27,9057,9058,9059,9060/1/8697,8698,8699,8700,0x10,8937,8938,8939,8940,0x7,5315,5316,5317,5318,5319,5201,5202,5203,5204,6048,6049,6050,6051,6052,6529,6530,6531,6532,6533,0x28,6877,6878,6879,6880,6881,6277,6278,6037,6038,6039,6040,6041,6042,6043,5812,5813,5814,0x27,9177,9178,9179,9180/1/8817,8818,8819,8820,0x10,9057,9058,9059,9060,0x7,5435,5436,5437,5438,5439,5321,5322,5323,5324,6049,6050,6051,6052,6053,6649,6650,6651,6652,6653,0x33,6397,6398,6157,6158,6159,6160,6161,6162,6163,0x30,8097,8098,8099,8100/1/8937,8938,8939,8940,0x10,9177,9178,9179,9180,0x7,5555,5556,5557,5558,5559,5441,5442,5443,5444,6169,6170,6171,6172,6173,6769,6770,6771,6772,6773,0x33,6517,6518,6277,6278,6279,6280,6281,6282,6283,0x30,8217,8218,8219,8220/1/9057,9058,9059,9060,0x10,9297,9298,9299,9300,0x7,5675,5676,5677,5678,5679,0x3,6288,6289,6290,6291,6292,6293,6413,6414,6534,0x35,6637,6638,6397,6398,6399,6400,6401,6402,6403,0x30,8337,8338,8339,8340/1/9177,9178,9179,9180,0x10,9417,9418,9419,9420,0x15,6408,6409,6410,6411,6412,6413,6533,6534,6654,0x35,6757,6758,6517,6518,6519,6520,6521,6522,6523,0x30,8457,8458,8459,8460/1/9297,9298,9299,9300,0x10,9537,9538,9539,9540,6158,6159,6160,6161,0x10,6289,6290,6291,6292,6293,6532,6533,6653,0x37,6877,6878,6637,6638,6639,6640,6641,6642,6643,0x30,8577,8578,8579,8580/1/9417,9418,9419,9420,0x10,9657,9658,9659,9660,6278,6279,6280,6281,0x10,6409,6410,6411,6412,6413,6652,6653,6773,0x39,6757,6758,6759,6760,6761,6762,6763,0x30,8697,8698,8699,8700/1/8817,8818,8819,8820,0x10,9777,9778,9779,9780,6398,6399,6158,6159,6160,6161,0x6,6289,6290,6291,6292,6293,6532,6533,6772,6773,0x40,6877,6878,6879,6880,6881,6882,6883,0x30,8817,8818,8819,8820/1/8097,8098,8099,8100,0x10,9897,9898,9899,9900,6518,6519,6278,6279,6280,6281,0x6,6409,6410,6411,6412,6413,6652,6653,0x79,8937,8938,8939,8940/1/8217,8218,8219,8220,0x10,10017,10018,10019,10020,6638,6639,6398,6399,6400,6401,0x6,6529,6530,6531,6532,6533,6772,6773,0x79,9057,9058,9059,9060/1/8337,8338,8339,8340,0x10,10137,10138,10139,10140,0x2,6518,6519,6520,6521,0x6,6649,6650,6651,6652,6653,0x81,9177,9178,9179,9180/1/8457,8458,8459,8460,0x10,10257,10258,10259,10260,0x2,6638,6639,6640,6641,0x6,6769,6770,6771,6772,6773,0x81,8097,8098,8099,8100/1/8577,8578,8579,8580,0x12,6299,6300,6301,6302,6303,6304,6305,6306,6307,6306,6307,6308,6309,6310,6311,6312,0x84,8217,8218,8219,8220/1/8697,8698,8699,8700,0x12,6419,6420,6421,6422,6423,6424,6425,6426,6427,6426,6427,6428,6429,6430,6431,6432,0x84,8337,8338,8339,8340/1/8817,8818,8819,8820,0x12,6539,6540,6541,6542,6543,6544,6545,6546,6547,6546,6547,6548,6549,6550,6551,6552,0x84,8457,8458,8459,8460/1/8937,8938,8939,8940,0x12,6659,6660,6661,6662,6663,6664,6665,6666,6667,6666,6667,6668,6669,6670,6671,6672,0x84,8577,8578,8579,8580/1/9057,9058,9059,9060,0x112,8697,8698,8699,8700/1/9177,9178,9179,9180,0x112,8817,8818,8819,8820/1/9297,9298,9299,9300,0x112,8937,8938,8939,8940/1/9417,9418,9419,9420,0x112,9057,9058,9059,9060/1/9177,9178,9179,9180,0x112,9177,9178,9179,9180/1/9297,9298,9299,9300,0x112,9297,9298,9299,9300/1/9417,9418,9419,9420,0x112,9417,9418,9419,9420/1/9537,9538,9539,9540,0x112,9537,9538,9539,9540/1/9657,9658,9659,9660,0x112,9657,9658,9659,9660/1/9777,9778,9779,9780,0x112,9777,9778,9779,9780/1/9897,9898,9899,9900,0x112,9897,9898,9899,9900/1/10017,10018,10019,10020,0x112,10017,10018,10019,10020/1/10137,10138,10139,10140,0x112,10137,10138,10139,10140/1/10257,10258,10259,10260,0x112,10257,10258,10259,10260",
dataFormat:"RLE"
}]
};
LevelLevel17Resources=[new ig.Image("media/graphics/backgrounds/BG 1.png"),new ig.Image("media/graphics/backgrounds/tile2.png")]
});
ig.baked=!0;

ig.module("game.levels.level-18").requires("impact.image","game.entities.CPU","game.entities.obstacles-spike","game.entities.goal","game.entities.obstacles-gate","game.entities.char","game.entities.cannon","game.entities.yarn").defines(function(){
LevelLevel18={
entities:[{
type:"EntityCPU",x:-132,y:208
},{
type:"EntityObstaclesSpike",x:220,y:560
},{
type:"EntityObstaclesSpike",x:628,y:560
},{
type:"EntityGoal",x:440,y:356
},{
type:"EntityObstaclesGate",x:574,y:590,settings:{
verticle:1,angle:"Math.PI/2",flip:1,
closeDuration:"Math.random()*5"
}
},{
type:"EntityObstaclesSpike",x:220,y:480,settings:{
flip:"true"
}
},{
type:"EntityObstaclesSpike",x:628,y:484,settings:{
flip:"true"
}
},{
type:"EntityObstaclesGate",x:366,y:590,settings:{
verticle:1,angle:"Math.PI/2",closeDuration:"Math.random()*4"
}
},{
type:"EntityChar",x:463,y:528
},{
type:"EntityCannon",x:60,y:447
},{
type:"EntityCannon",x:652,y:699,settings:{
maxTurn:"Math.PI",startingAngle:"-Math.PI/4"
}
},{
type:"EntityCannon",x:164,y:507,settings:{
startingAngle:"Math.PI*3/4",
maxTurn:"Math.PI/2"
}
},{
type:"EntityCannon",x:464,y:535,settings:{
goround:1
}
},{
type:"EntityCannon",x:796,y:511,settings:{
maxTurn:"Math.PI/2",startingAngle:"-Math.PI/4"
}
},{
type:"EntityYarn",x:796,y:180
},{
type:"EntityYarn",x:344,y:516
},{
type:"EntityYarn",x:580,y:520
},{
type:"EntityCannon",x:272,y:699,settings:{
startingAngle:"Math.PI/4",maxTurn:"Math.PI"
}
}],layer:[{
name:"background",width:60,height:60,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/BG 1.png",repeat:!1,preRender:!0,
distance:"1",tilesize:16,foreground:!1,dataCompressed:"1/1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60/1/61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120/1/121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180/1/181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240/1/241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300/1/301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360/1/361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420/1/421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480/1/481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540/1/541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600/1/601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660/1/661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720/1/721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780/1/781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840/1/841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900/1/901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960/1/961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1000,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020/1/1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080/1/1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140/1/1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200/1/1201,1202,1203,1204,1205,1206,1207,1208,1209,1210,1211,1212,1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260/1/1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320/1/1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380/1/1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440/1/1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500/1/1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560/1/1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620/1/1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680/1/1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740/1/1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800/1/1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860/1/1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920/1/1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980/1/1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040/1/2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100/1/2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160/1/2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220/1/2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280/1/2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300,2301,2302,2303,2304,2305,2306,2307,2308,2309,2310,2311,2312,2313,2314,2315,2316,2317,2318,2319,2320,2321,2322,2323,2324,2325,2326,2327,2328,2329,2330,2331,2332,2333,2334,2335,2336,2337,2338,2339,2340/1/2341,2342,2343,2344,2345,2346,2347,2348,2349,2350,2351,2352,2353,2354,2355,2356,2357,2358,2359,2360,2361,2362,2363,2364,2365,2366,2367,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383,2384,2385,2386,2387,2388,2389,2390,2391,2392,2393,2394,2395,2396,2397,2398,2399,2400/1/2401,2402,2403,2404,2405,2406,2407,2408,2409,2410,2411,2412,2413,2414,2415,2416,2417,2418,2419,2420,2421,2422,2423,2424,2425,2426,2427,2428,2429,2430,2431,2432,2433,2434,2435,2436,2437,2438,2439,2440,2441,2442,2443,2444,2445,2446,2447,2448,2449,2450,2451,2452,2453,2454,2455,2456,2457,2458,2459,2460/1/2461,2462,2463,2464,2465,2466,2467,2468,2469,2470,2471,2472,2473,2474,2475,2476,2477,2478,2479,2480,2481,2482,2483,2484,2485,2486,2487,2488,2489,2490,2491,2492,2493,2494,2495,2496,2497,2498,2499,2500,2501,2502,2503,2504,2505,2506,2507,2508,2509,2510,2511,2512,2513,2514,2515,2516,2517,2518,2519,2520/1/2521,2522,2523,2524,2525,2526,2527,2528,2529,2530,2531,2532,2533,2534,2535,2536,2537,2538,2539,2540,2541,2542,2543,2544,2545,2546,2547,2548,2549,2550,2551,2552,2553,2554,2555,2556,2557,2558,2559,2560,2561,2562,2563,2564,2565,2566,2567,2568,2569,2570,2571,2572,2573,2574,2575,2576,2577,2578,2579,2580/1/2581,2582,2583,2584,2585,2586,2587,2588,2589,2590,2591,2592,2593,2594,2595,2596,2597,2598,2599,2600,2601,2602,2603,2604,2605,2606,2607,2608,2609,2610,2611,2612,2613,2614,2615,2616,2617,2618,2619,2620,2621,2622,2623,2624,2625,2626,2627,2628,2629,2630,2631,2632,2633,2634,2635,2636,2637,2638,2639,2640/1/2641,2642,2643,2644,2645,2646,2647,2648,2649,2650,2651,2652,2653,2654,2655,2656,2657,2658,2659,2660,2661,2662,2663,2664,2665,2666,2667,2668,2669,2670,2671,2672,2673,2674,2675,2676,2677,2678,2679,2680,2681,2682,2683,2684,2685,2686,2687,2688,2689,2690,2691,2692,2693,2694,2695,2696,2697,2698,2699,2700/1/2701,2702,2703,2704,2705,2706,2707,2708,2709,2710,2711,2712,2713,2714,2715,2716,2717,2718,2719,2720,2721,2722,2723,2724,2725,2726,2727,2728,2729,2730,2731,2732,2733,2734,2735,2736,2737,2738,2739,2740,2741,2742,2743,2744,2745,2746,2747,2748,2749,2750,2751,2752,2753,2754,2755,2756,2757,2758,2759,2760/1/2761,2762,2763,2764,2765,2766,2767,2768,2769,2770,2771,2772,2773,2774,2775,2776,2777,2778,2779,2780,2781,2782,2783,2784,2785,2786,2787,2788,2789,2790,2791,2792,2793,2794,2795,2796,2797,2798,2799,2800,2801,2802,2803,2804,2805,2806,2807,2808,2809,2810,2811,2812,2813,2814,2815,2816,2817,2818,2819,2820/1/2821,2822,2823,2824,2825,2826,2827,2828,2829,2830,2831,2832,2833,2834,2835,2836,2837,2838,2839,2840,2841,2842,2843,2844,2845,2846,2847,2848,2849,2850,2851,2852,2853,2854,2855,2856,2857,2858,2859,2860,2861,2862,2863,2864,2865,2866,2867,2868,2869,2870,2871,2872,2873,2874,2875,2876,2877,2878,2879,2880/1/2881,2882,2883,2884,2885,2886,2887,2888,2889,2890,2891,2892,2893,2894,2895,2896,2897,2898,2899,2900,2901,2902,2903,2904,2905,2906,2907,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940/1/2941,2942,2943,2944,2945,2946,2947,2948,2949,2950,2951,2952,2953,2954,2955,2956,2957,2958,2959,2960,2961,2962,2963,2964,2965,2966,2967,2968,2969,2970,2971,2972,2973,2974,2975,2976,2977,2978,2979,2980,2981,2982,2983,2984,2985,2986,2987,2988,2989,2990,2991,2992,2993,2994,2995,2996,2997,2998,2999,3000/1/3001,3002,3003,3004,3005,3006,3007,3008,3009,3010,3011,3012,3013,3014,3015,3016,3017,3018,3019,3020,3021,3022,3023,3024,3025,3026,3027,3028,3029,3030,3031,3032,3033,3034,3035,3036,3037,3038,3039,3040,3041,3042,3043,3044,3045,3046,3047,3048,3049,3050,3051,3052,3053,3054,3055,3056,3057,3058,3059,3060/1/3061,3062,3063,3064,3065,3066,3067,3068,3069,3070,3071,3072,3073,3074,3075,3076,3077,3078,3079,3080,3081,3082,3083,3084,3085,3086,3087,3088,3089,3090,3091,3092,3093,3094,3095,3096,3097,3098,3099,3100,3101,3102,3103,3104,3105,3106,3107,3108,3109,3110,3111,3112,3113,3114,3115,3116,3117,3118,3119,3120/1/3121,3122,3123,3124,3125,3126,3127,3128,3129,3130,3131,3132,3133,3134,3135,3136,3137,3138,3139,3140,3141,3142,3143,3144,3145,3146,3147,3148,3149,3150,3151,3152,3153,3154,3155,3156,3157,3158,3159,3160,3161,3162,3163,3164,3165,3166,3167,3168,3169,3170,3171,3172,3173,3174,3175,3176,3177,3178,3179,3180/1/3181,3182,3183,3184,3185,3186,3187,3188,3189,3190,3191,3192,3193,3194,3195,3196,3197,3198,3199,3200,3201,3202,3203,3204,3205,3206,3207,3208,3209,3210,3211,3212,3213,3214,3215,3216,3217,3218,3219,3220,3221,3222,3223,3224,3225,3226,3227,3228,3229,3230,3231,3232,3233,3234,3235,3236,3237,3238,3239,3240/1/3241,3242,3243,3244,3245,3246,3247,3248,3249,3250,3251,3252,3253,3254,3255,3256,3257,3258,3259,3260,3261,3262,3263,3264,3265,3266,3267,3268,3269,3270,3271,3272,3273,3274,3275,3276,3277,3278,3279,3280,3281,3282,3283,3284,3285,3286,3287,3288,3289,3290,3291,3292,3293,3294,3295,3296,3297,3298,3299,3300/1/3301,3302,3303,3304,3305,3306,3307,3308,3309,3310,3311,3312,3313,3314,3315,3316,3317,3318,3319,3320,3321,3322,3323,3324,3325,3326,3327,3328,3329,3330,3331,3332,3333,3334,3335,3336,3337,3338,3339,3340,3341,3342,3343,3344,3345,3346,3347,3348,3349,3350,3351,3352,3353,3354,3355,3356,3357,3358,3359,3360/1/3361,3362,3363,3364,3365,3366,3367,3368,3369,3370,3371,3372,3373,3374,3375,3376,3377,3378,3379,3380,3381,3382,3383,3384,3385,3386,3387,3388,3389,3390,3391,3392,3393,3394,3395,3396,3397,3398,3399,3400,3401,3402,3403,3404,3405,3406,3407,3408,3409,3410,3411,3412,3413,3414,3415,3416,3417,3418,3419,3420/1/3421,3422,3423,3424,3425,3426,3427,3428,3429,3430,3431,3432,3433,3434,3435,3436,3437,3438,3439,3440,3441,3442,3443,3444,3445,3446,3447,3448,3449,3450,3451,3452,3453,3454,3455,3456,3457,3458,3459,3460,3461,3462,3463,3464,3465,3466,3467,3468,3469,3470,3471,3472,3473,3474,3475,3476,3477,3478,3479,3480/1/3481,3482,3483,3484,3485,3486,3487,3488,3489,3490,3491,3492,3493,3494,3495,3496,3497,3498,3499,3500,3501,3502,3503,3504,3505,3506,3507,3508,3509,3510,3511,3512,3513,3514,3515,3516,3517,3518,3519,3520,3521,3522,3523,3524,3525,3526,3527,3528,3529,3530,3531,3532,3533,3534,3535,3536,3537,3538,3539,3540/1/3541,3542,3543,3544,3545,3546,3547,3548,3549,3550,3551,3552,3553,3554,3555,3556,3557,3558,3559,3560,3561,3562,3563,3564,3565,3566,3567,3568,3569,3570,3571,3572,3573,3574,3575,3576,3577,3578,3579,3580,3581,3582,3583,3584,3585,3586,3587,3588,3589,3590,3591,3592,3593,3594,3595,3596,3597,3598,3599,3600",
dataFormat:"RLE"
},{
name:"collision",width:60,height:60,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,dataCompressed:"2/1x60/1/1x2,0x4,35,0x19,13,0x6,1,0x24,1x2/1/1x2,0x3,35,0x21,13,0x5,1,0x24,1x2/1/1x2,0x2,35,0x23,13,0x4,1,0x24,1x2/1/1x2,0,35,0x25,13,0x3,1,0x24,1x2/1/1x2,35,0x27,13,0x2,1,0x24,1x2/1/1x2,0x29,13,0,1,0x24,1x2/1/1x2,0x30,13,1,0x11,1x2,0x11,1x2/1/1x2,0x44,1x9,0x3,1x2/9/1x2,0x44,1,0x7,1,0x3,1x2/1/1x2,0x15,35,13,0x27,1,0x7,1,0x3,1x2/1/1x2,0x14,35,0x2,13,0x26,1,0x7,1,0x3,1x2/1/1x2,0x13,35,0x4,13,0x18,35,13,0x5,1,0x7,1,0x3,1x2/1/1x2,0x14,24,0x4,13,0x16,35,0x2,13,0x4,1,0x7,1,0x3,1x2/1/1x2,0x15,24,0x4,13,0x14,35,0x4,2,0x3,1,0x7,1,0x3,1x2/1/1x2,0x16,24,0x4,13,0x12,35,0x4,2,0x4,1,0x7,1,0x3,1x2/1/1x2,0x17,24,0x4,13,0,1x8,0,35,0x4,2,0x5,1,0x7,1,0x3,1x2/1/1x2,0x18,24,0x4,13,1x8,35,0x4,2,0x6,1,0x7,1,0x3,1x2/1/1x2,0x19,24,0x16,2,0x7,1,0x7,1,0x3,1x2/1/1x2,0x20,24,0x14,2,0x8,1,0x7,1,0x3,1x2/1/1x2,0x6,1x15,24,0x12,2,1x2,0x7,1,0x7,1,0x3,1x2/5/1x2,0x6,1,0x49,1x2/1/1x2,0x6,1,0x4,1,0x44,1x2/1/1x2,0x6,1,0x4,1x10,35,0x12,13,1x2,0x19,1x2/1/1x2,0x6,1,0x4,1,0x8,35,0x14,13,0x20,1x2/1/1x2,0x6,1,0x4,1,0x7,35,0x16,13,0x19,1x2/1/1x2,0x6,1,0x4,1,0x6,35,0x18,13,0x18,1x2/1/1x2,0x6,1,0x4,1,0x5,35,0x20,13,0x17,1x2/1/1x2,0x6,1,0x4,1,0x4,35,0x22,13,0x16,1x2/1/1x2,0x6,1,0x4,1,0x3,35,0x5,2,1x12,24,0x5,13,0x15,1x2/1/1x2,0x6,1,0x4,1,0x8,2,0x14,24,0x20,1x2/1/1x2,0x6,1,0x4,1,0x7,2,0x16,24,0x5,13,0x13,1x2/1/1x2,0x6,1,0x4,1,35,0x5,2,0x18,24,0x5,13,0x12,1x2/1/1x2,0x6,1,0x4,35,0x26,24,0x5,13,0x11,1x2/1/1x2,0x6,1,0x32,24,0x5,13,0x10,1x2/1/1x2,0x6,1,24,0x32,24,0x5,13,0x9,1x2/1/1x2,0x6,1,0,24,0x5,2,0x25,1,0x6,13,1,0x7,1x2/1/1x2,0x6,1,0x2,24,0x3,2,0x26,1,0x7,1,0x7,1x2/1/1x2,0x6,1x14,0x28,1,0x7,1x2/1/1x2,0x6,1,0,1x33,0x7,1,0x7,1x2/2/1x2,0x48,1,0x7,1x2/1/1x2,24,0x46,2,1,0x7,1x2/1/1x2,0,24,0x44,2,0,1,0x7,1x2/1/1x2,0x2,24,0x42,2,0x2,1,0x7,1x2/1/1x2,0x3,24,0x40,2,0x3,1,0x7,1x2/1/1x60",
dataFormat:"RLE"
},{
name:"tile",width:120,height:120,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/tile2.png",repeat:!1,preRender:!0,distance:"1",tilesize:8,foreground:!1,dataCompressed:"1/7019,7020,7021,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7032,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7024,7025,7026,7027,7028,7737,7738,7739,7740,7033,7034,7035,7036,7037,7038,7039,7040/1/7139,7140,7141,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7152,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7144,7145,7146,7147,7148,7857,7858,7859,7860,7153,7154,7155,7156,7157,7158,7159,7160/1/7259,7260,7261,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7272,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7263,7264,7265,7266,7267,7268,7269,7270,7271,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7264,7265,7266,7267,7268,8097,8098,8099,8100,7273,7274,7275,7276,7277,7278,7279,7280/1/7379,7380,7381,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7392,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7383,7384,7385,7386,7387,7388,7389,7390,7391,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7384,7385,7386,7387,7388,8217,8218,8219,8220,7393,7394,7395,7396,7397,7398,7399,7400/1/8217,8218,8219,8220,4595,4596,4597,4598,4599,4600,4601,4602,4603,4604,0x38,4848,4849,4850,4851,4852,4853,0x8,7743,7744,7745,7746,0x38,8337,8338,8339,8340,0x4,8217,8218,8219,8220/1/8337,8338,8339,8340,4715,4716,4717,4718,4719,4720,4721,4722,4723,4724,0x38,4968,4969,4970,4971,4972,4973,0x8,7863,7864,7865,7866,0x38,8457,8458,8459,8460,0x4,8337,8338,8339,8340/1/8457,8458,8459,8460,4835,4836,4837,4838,4839,4840,4841,4842,4843,4844,0x38,5088,5089,5090,5091,5092,5093,4853,4854,0x6,7983,7984,7985,7986,0x38,8577,8578,8579,8580,0x4,8457,8458,8459,8460/1/8577,8578,8579,8580,4955,4956,4957,4958,4959,4960,4961,4962,4963,4964,0x38,5208,5209,5210,5211,5212,5213,4973,4974,0x6,8103,8104,8105,8106,0x38,8697,8698,8699,8700,0x4,8577,8578,8579,8580/1/8697,8698,8699,8700,5075,5076,5077,5078,5079,5080,5081,5082,5083,5084,0x38,5328,5329,5330,5331,5332,5333,4850,4851,4852,4853,0x4,8223,8224,8225,8226,0x38,8817,8818,8819,8820,0x4,8697,8698,8699,8700/1/8817,8818,8819,8820,5195,5196,5197,5198,5199,5200,5201,5202,5203,5204,0x38,5448,5449,5450,5451,5452,5453,4970,4971,4972,4973,0x4,8343,8344,8345,8346,0x38,8937,8938,8939,8940,0x4,8817,8818,8819,8820/1/8937,8938,8939,8940,5315,5316,5317,5318,5319,5320,5321,5322,5323,5324,0x38,5327,5328,5329,5330,5088,5089,5090,5091,5092,5093,0x4,8463,8464,8465,8466,0x38,8097,8098,8099,8100,0x4,8937,8938,8939,8940/1/9057,9058,9059,9060,5435,5436,5437,5438,5439,5440,5441,5442,5443,5444,0x38,5447,5448,5449,5450,5208,5209,5210,5211,5212,5213,0x4,8583,8584,8585,8586,0x38,8217,8218,8219,8220,0x4,8097,8098,8099,8100/1/9177,9178,9179,9180,5555,5556,5557,5558,5559,5560,5561,5562,5563,5564,0x38,5567,5568,5569,5570,5328,5329,5330,5331,5332,5333,4850,4851,4852,4853,8703,8704,8705,8706,0x38,8337,8338,8339,8340,0x4,8217,8218,8219,8220/1/8097,8098,8099,8100,5675,5676,5677,5678,5679,5680,5681,5682,5683,5684,0x38,5687,5688,5689,5690,5448,5449,5450,5451,5452,5453,4970,4971,4972,4973,8823,8824,8825,8826,0x38,8457,8458,8459,8460,0x4,8337,8338,8339,8340/1/8217,8218,8219,8220,0x56,5088,5089,5090,5091,5092,5093,8943,8944,8945,8946,0x38,8577,8578,8579,8580,0x4,8457,8458,8459,8460/1/8337,8338,8339,8340,0x55,2070,5208,5209,5210,5211,5212,5213,9063,9064,9065,9066,0x38,8697,8698,8699,8700,0x4,8577,8578,8579,8580/1/8457,8458,8459,8460,0x54,2069,2070,5328,5329,5330,5331,5332,5333,9183,9184,9185,9186,0x20,7737,7738,7739,7740,6299,6300,6301,6302,6303,6304,6305,6306,6307,6308,6309,6310,6311,6312,8817,8818,8819,8820,0x4,8697,8698,8699,8700/1/8577,8578,8579,8580,0x54,2069,2070,5448,5449,5450,5451,5452,5453,9303,9304,9305,9306,0x20,7857,7858,7859,7860,6419,6420,6421,6422,6423,6424,6425,6426,6427,6428,6429,6430,6431,6432,8937,8938,8939,8940,0x4,8817,8818,8819,8820/1/8697,8698,8699,8700,0x54,2069,2070,0x6,9423,9424,9425,9426,0x20,7977,7978,7979,7980,6539,6540,6541,6542,6543,6544,6545,6546,6547,6548,6549,6550,6551,6552,8097,8098,8099,8100,0x4,8937,8938,8939,8940/1/8817,8818,8819,8820,0x54,2069,2070,0x6,9543,9544,9545,9546,0x20,8097,8098,8099,8100,6659,6660,6661,6662,6663,6664,6665,6666,6667,6668,6669,6670,6671,6672,8217,8218,8219,8220,0x4,9057,9058,9059,9060/1/8937,8938,8939,8940,0x54,2069,2070,0x30,8217,8218,8219,8220,0x14,8337,8338,8339,8340,0x4,9177,9178,9179,9180/1/9057,9058,9059,9060,0x54,2069,2070,0x30,8337,8338,8339,8340,0x14,8457,8458,8459,8460,0x4,8097,8098,8099,8100/1/9177,9178,9179,9180,0x53,1284,1770,1771,0x30,8457,8458,8459,8460,0x14,8577,8578,8579,8580,0x4,8217,8218,8219,8220/1/9297,9298,9299,9300,0x53,1284,1830,1831,0x30,8577,8578,8579,8580,0x14,8697,8698,8699,8700,0x4,8337,8338,8339,8340/1/9417,9418,9419,9420,0x86,8697,8698,8699,8700,0x14,8817,8818,8819,8820,0x4,8457,8458,8459,8460/1/8097,8098,8099,8100,0x86,8817,8818,8819,8820,0x14,8937,8938,8939,8940,0x4,8577,8578,8579,8580/1/8217,8218,8219,8220,0x86,8937,8938,8939,8940,0x14,8097,8098,8099,8100,0x4,8697,8698,8699,8700/1/8337,8338,8339,8340,0x86,9057,9058,9059,9060,0x14,8217,8218,8219,8220,0x4,8817,8818,8819,8820/1/8457,8458,8459,8460,0x86,9177,9178,9179,9180,0x14,8337,8338,8339,8340,0x4,8937,8938,8939,8940/1/8577,8578,8579,8580,0x86,9297,9298,9299,9300,0x14,8457,8458,8459,8460,0x4,9057,9058,9059,9060/1/8697,8698,8699,8700,0x86,9417,9418,9419,9420,0x14,8577,8578,8579,8580,0x4,9177,9178,9179,9180/1/8217,8218,8219,8220,0x86,9537,9538,9539,9540,0x14,8697,8698,8699,8700,0x4,8097,8098,8099,8100/1/8337,8338,8339,8340,0x86,9657,9658,9659,9660,0x14,8817,8818,8819,8820,0x4,8217,8218,8219,8220/1/8457,8458,8459,8460,0x86,9777,9778,9779,9780,0x14,8937,8938,8939,8940,0x4,8337,8338,8339,8340/1/8577,8578,8579,8580,0x86,9897,9898,9899,9900,0x14,8337,8338,8339,8340,0x4,8457,8458,8459,8460/1/8697,8698,8699,8700,0x86,10017,10018,10019,10020,0x14,8457,8458,8459,8460,0x4,8577,8578,8579,8580/1/8817,8818,8819,8820,0x25,4595,4596,4597,4598,4599,4600,4601,4602,4603,4604,0x51,10137,10138,10139,10140,0x14,8097,8098,8099,8100,0x4,8697,8698,8699,8700/1/8937,8938,8939,8940,0x25,4715,4716,4717,4718,4719,4720,4721,4722,4723,4724,0x2,4854,0x48,10257,10258,10259,10260,0x14,8217,8218,8219,8220,0x4,8817,8818,8819,8820/1/9057,9058,9059,9060,0x25,4835,4836,4837,4838,4839,4840,4841,4842,4970,4971,4972,4852,4853,4854,0x47,7737,7738,7739,7740,0x14,8337,8338,8339,8340,0x4,8937,8938,8939,8940/1/9177,9178,9179,9180,0x25,4955,4956,4957,4958,4959,4960,4961,4962,5090,5091,5092,4972,4973,4853,0x35,4607,4608,4609,4610,4611,4612,4613,4614,4615,4616,0x2,7857,7858,7859,7860,0x14,8457,8458,8459,8460,0x4,9057,9058,9059,9060/1/9297,9298,9299,9300,0x25,5075,5076,5077,5078,5079,5080,5081,5082,5210,5211,5212,5092,5093,4973,0x32,4837,4838,4839,4727,4728,4729,4730,4731,4732,4733,4734,4735,4736,0x2,7977,7978,7979,7980,0x14,8577,8578,8579,8580,0x4,9177,9178,9179,9180/1/8577,8578,8579,8580,0x25,5195,5196,5197,5198,5199,5200,5201,5202,5203,5204,5211,5212,5213,5093,0x31,4837,4838,4839,4840,4841,4842,4849,4850,4851,4852,4853,4854,4855,4856,0x2,8097,8098,8099,8100,0x14,8697,8698,8699,8700,0x4,8097,8098,8099,8100/1/8697,8698,8699,8700,0x25,5315,5316,5317,5318,5319,5320,5321,5322,5323,5324,5210,5211,5212,5213,0x30,4837,4957,4958,4959,4960,4961,4962,4969,4970,4971,4972,4973,4974,4975,4976,0x2,8217,8218,8219,8220,0x14,8817,8818,8819,8820,0x4,8217,8218,8219,8220/1/8817,8818,8819,8820,0x25,5435,5436,5437,5438,5439,5440,5441,5442,5443,5444,5572,5573,5574,4849,4850,4851,4852,0x27,4957,5077,5078,5079,5080,5081,5082,5083,5090,5091,5092,5093,5094,5095,5096,0x2,8337,8338,8339,8340,0x14,8937,8938,8939,8940,0x4,8337,8338,8339,8340/1/8937,8938,8939,8940,0x25,5555,5556,6277,6278,6279,5560,5561,5562,5563,5564,5571,5572,4968,4969,4970,4971,4972,4973,4974,0x23,4837,4838,4839,5197,5198,5199,5200,5201,5202,5203,5210,5211,4849,5213,4851,5215,5216,0x2,8457,8458,8459,8460,0x14,8457,8458,8459,8460,0x4,8457,8458,8459,8460/1/9057,9058,9059,9060,0x25,5675,5676,6397,6398,6399,5680,5681,5682,5683,5684,5691,5692,5088,5089,5090,5091,5092,5093,5094,0x23,4957,4958,4959,5317,5318,5319,5320,5321,5322,5323,6050,6051,4969,5333,5213,5335,5336,0x2,8577,8578,8579,8580,0x14,8577,8578,8579,8580,0x4,8577,8578,8579,8580/1/9177,9178,9179,9180,0x26,6637,6638,6639,6640,6641,6642,6401,6402,6403,6404,0,5208,5209,5210,5211,5212,5213,5214,4852,4853,4854,0x20,5077,5078,5079,5437,5438,5439,5440,5441,5442,5443,6170,6171,6172,5453,5333,5455,5456,0x2,8697,8698,8699,8700,0x14,8697,8698,8699,8700,0x4,8697,8698,8699,8700/1/9297,9298,9299,9300,0x26,6757,6758,6759,6760,6761,6762,6521,6522,6523,6524,0,5328,5329,5330,5331,4848,4849,4850,4851,4852,4853,4854,0x16,4837,4838,4839,5197,5198,5199,5557,5558,5559,5560,5561,5562,5563,6290,6291,6292,6293,6294,5575,5576,0x2,8817,8818,8819,8820,0x14,8817,8818,8819,8820,0x4,8817,8818,8819,8820/1/9417,9418,9419,9420,0x26,6877,6878,6879,6880,6881,6882,6641,6642,6643,6644,0,5448,5449,5450,5451,4968,4969,4970,4971,4972,4973,4974,0x16,4957,4958,4959,5317,5318,5319,5320,5321,6167,6168,5687,5688,6409,6410,6411,6412,6413,6414,5695,5696,0x2,8937,8938,8939,8940,0x14,8937,8938,8939,8940,0x4,8937,8938,8939,8940/1/8097,8098,8099,8100,0x28,6757,6758,6759,6760,6277,6278,6279,6280,6281,6282,0,5207,5208,5088,5089,5090,5091,5092,5093,5094,0x16,5077,5078,5079,5437,5438,5439,5440,5441,6287,6288,5807,5808,6172,6173,6531,6532,6533,6534,5815,5816,0x2,9057,9058,9059,9060,0x14,9057,9058,9059,9060,0x4,9057,9058,9059,9060/1/8217,8218,8219,8220,0x28,6877,6878,6879,6880,6397,6398,6399,6400,6401,6402,0,5327,5328,5208,5209,5210,5211,5212,5213,5214,4873,4874,4875,4876,4877,4878,4879,4880,4881,4882,4883,4884,4885,4886,4887,4888,5197,5198,5199,5557,5558,5559,5560,5561,6407,6408,6409,6410,6292,6293,6651,6652,6653,6654,0x4,9177,9178,9179,9180,0x14,9177,9178,9179,9180,0x4,9177,9178,9179,9180/1/8337,8338,8339,8340,0x32,6517,6518,6519,6520,6521,6522,6039,5447,5448,5328,5329,5330,5331,5332,5333,5334,4993,4994,4995,4996,4997,4998,4999,5000,5001,5002,5003,5004,5005,5006,5007,5008,5317,5318,5319,5320,6047,6048,6049,6050,6051,6052,6053,6054,6412,6413,6771,6772,6773,6774,0x4,9297,9298,9299,9300,0x14,9297,9298,9299,9300,0x4,8097,8098,8099,8100/1/8457,8458,8459,8460,0x32,6637,6638,6639,6640,6641,6642,6159,5567,5568,5448,5449,5450,5451,5452,5453,5454,5113,5114,5115,5116,5117,5118,5119,5120,5121,5122,5123,5124,5125,5126,5127,5128,5437,5438,5439,5440,6167,6168,6169,6170,6171,6172,6173,6174,6532,6533,0x8,9417,9418,9419,9420,0x14,9417,9418,9419,9420,0x4,8217,8218,8219,8220/1/8577,8578,8579,8580,0x32,6757,6758,6759,6760,6761,6762,6279,5687,5688,5568,5569,5570,5571,5572,5573,5574,5233,5234,5235,5236,5237,5238,5239,5240,5241,5242,5243,5244,5245,5246,5247,5248,5557,5558,6047,6048,6287,6288,6289,6290,6291,6292,6293,6294,6771,0x9,9537,9538,9539,9540,0x14,9537,9538,9539,9540,0x4,8337,8338,8339,8340/1/8697,8698,8699,8700,0x32,6877,6878,6879,6880,6881,6882,6399,6400,6401,6402,6403,6404,0x22,6167,6168,6407,6408,6409,6410,6411,6412,6413,6414,6772,0,6774,0x7,9657,9658,9659,9660,0x14,9657,9658,9659,9660,0x4,8457,8458,8459,8460/1/8817,8818,8819,8820,0x36,6517,6518,6519,6520,6521,6522,6523,6524,0x22,6287,6288,6527,6528,6529,6530,6531,6532,6533,0x11,9777,9778,9779,9780,0x14,9777,9778,9779,9780,0x4,8577,8578,8579,8580/1/8937,8938,8939,8940,0x10,6299,6300,6301,6302,6303,6304,6305,6306,6307,6308,6309,6310,6311,6312,0x12,6637,6638,6639,6640,6641,6642,6643,6644,0x22,6407,6408,6647,6648,6649,6650,6651,6652,6653,6654,0x10,9897,9898,9899,9900,0x14,9897,9898,9899,9900,0x4,8697,8698,8699,8700/1/9057,9058,9059,9060,0x10,6419,6420,6421,6422,6423,6424,6425,6426,6427,6428,6429,6430,6431,6432,0x10,6755,6756,6757,6758,6759,6760,6761,6762,6763,6764,0x22,6527,6528,6767,6768,6769,6770,6771,6772,6773,0x11,10017,10018,10019,10020,0x14,10017,10018,10019,10020,0x4,8817,8818,8819,8820/1/9177,9178,9179,9180,0x10,6539,6540,6541,6542,6543,6544,6545,6546,6547,6548,6549,6550,6551,6552,0x10,6875,6876,6877,6878,6879,6880,6881,6882,6883,6884,0x22,6647,6648,6649,6650,6651,6652,6653,6654,0x12,10137,10138,10139,10140,0x14,10137,10138,10139,10140,0x4,8937,8938,8939,8940/1/9297,9298,9299,9300,0x10,6659,6660,6661,6662,6663,6664,6665,6666,6667,6668,6669,6670,6671,6672,0x10,6995,6996,6997,6998,6999,7000,7001,7002,7003,7004,0x22,6886,6887,6888,6889,6890,6891,6892,6893,6894,6895,6896,6897,6898,0x7,10257,10258,10259,10260,0x14,10257,10258,10259,10260,0x4,9057,9058,9059,9060/1/9417,9418,9419,9420,0x10,7977,7978,7979,7980,0x23,7118,7119,7120,7121,7122,7123,7124,0x22,7006,7007,7008,7009,7010,7011,7012,7013,0,7015,0,7017,7018,0x33,9177,9178,9179,9180/1/8097,8098,8099,8100,0x10,8097,8098,8099,8100,0x52,7126,7127,7128,7129,7130,7131,7132,7133,7134,7135,7136,7137,7138,0x33,8097,8098,8099,8100/1/8217,8218,8219,8220,0x10,8217,8218,8219,8220,0x98,8217,8218,8219,8220/1/8337,8338,8339,8340,0x10,8337,8338,8339,8340,0x98,8337,8338,8339,8340/1/8457,8458,8459,8460,0x10,8457,8458,8459,8460,0x98,8457,8458,8459,8460/1/8577,8578,8579,8580,0x10,8577,8578,8579,8580,0x98,8577,8578,8579,8580/1/8697,8698,8699,8700,0x10,8697,8698,8699,8700,0x98,8697,8698,8699,8700/1/8817,8818,8819,8820,0x10,8817,8818,8819,8820,0x98,8817,8818,8819,8820/1/8937,8938,8939,8940,0x10,8097,8098,8099,8100,0x98,8937,8938,8939,8940/1/9057,9058,9059,9060,0x10,8217,8218,8219,8220,0x98,9057,9058,9059,9060/1/9177,9178,9179,9180,0x10,8337,8338,8339,8340,0x98,9177,9178,9179,9180/1/9297,9298,9299,9300,0x10,8457,8458,8459,8460,0x23,4598,4599,4600,4601,4602,4603,4604,4605,0x23,4607,4608,4609,4610,4611,4612x2,0x37,8097,8098,8099,8100/1/9417,9418,9419,9420,0x10,8577,8578,8579,8580,0x8,7743,7744,7745,7746,0x11,4718,4719,4720,4721,4722,4723,4724,4725,0x23,4727,4728,4729,4730,4731,4732x2,0x37,8217,8218,8219,8220/1/8097,8098,8099,8100,0x10,8697,8698,8699,8700,0x8,7863,7864,7865,7866,0x10,4837,4838,4839,4840,4841,4842,4843,4844,4845,0x23,4847,4848,4849,4850,4851,4852,4853,4854,4855,0x35,8337,8338,8339,8340/1/8217,8218,8219,8220,0x10,8817,8818,8819,8820,0x8,7983,7984,7985,7986,0x8,4955,0,4957,4958,4959,4960,4961,4962,4963,4964,4965,0x23,4967,4968,4969,4970,4971,4972,4973,4974,4975,0x35,8457,8458,8459,8460/1/8337,8338,8339,8340,0x10,8937,8938,8939,8940,0x8,8103,8104,8105,8106,0x10,5077,5078,5079,5080,5081,5082,5083,5084,5085,0x23,5087,5088,5089,5090,5091,5092,5093,5094,0x36,8577,8578,8579,8580/1/8457,8458,8459,8460,0x10,9057,9058,9059,9060,0x8,8223,8224,8225,8226,0x10,5197,5198,5199,5200,5201,5202,5203,5204,5205,0x23,5207,5208,5209,5210,5211,5212,5213,5214,0x36,8697,8698,8699,8700/1/8577,8578,8579,8580,0x10,9177,9178,9179,9180,0x8,8343,8344,8345,8346,0x6,4837,4838,4839,4840,4841,4842,4843,5320,5321,5322,5323,5324,5325,0x23,5327,5328,5329,5330,4847,4848,4849,4850,4851,4852,4853,4854,0x32,8817,8818,8819,8820/1/8697,8698,8699,8700,0x10,8223,8224,8225,8226,0x8,8463,8464,8465,8466,0x5,4837,4838,4839,4840,4841,4842,4843,4963,5440,5441,5442,5443,5444,5445,0x23,5447,5448,5449,5450,4967,4968,4969,4970,4971,4972,4973,4974,0x32,8937,8938,8939,8940/1/8817,8818,8819,8820,0x10,8343,8344,8345,8346,0x8,8583,8584,8585,8586,0x5,4957,4958,4959,4960,4961,4962,4963,5083,5560,5561,5562,5563,5564,5565,0x23,5567,5568,5569,5570,5087,5088,5089,5090,5091,5092,5093,5094,4853,4854,0x30,9057,9058,9059,9060/1/8937,8938,8939,8940,0x10,8463,8464,8465,8466,0x8,8703,8704,8705,8706,0x5,5077,5078,5079,5080,5081,5082,5083,5203,5680,5681,5682,5683,5684,5685,0x23,5687,5688,5689,5690,5207,5208,5209,5210,5211,5212,5213,5214,4973,4974,0x30,9177,9178,9179,9180/1/9057,9058,9059,9060,0x10,8583,8584,8585,8586,0x8,8823,8824,8825,8826,0x2,4837,4838,4839,5197,5198,5199,5200,5201,5202,5203,5323,0x33,5327,5328,5329,5330,5331,5332,5333,5334,5093,5094,0x30,8097,8098,8099,8100/1/9177,9178,9179,9180,0x10,8703,8704,8705,8706,0x8,8943,8944,8945,8946,0,4837,4838,4839,4840,5317,5318,5319,5320,5321,5322,5323,5443,0x33,5447,5448,5449,5450,5451,5452,5453,5454,4850,4851,4852,4853,4854,0x27,8217,8218,8219,8220/1/9297,9298,9299,9300,0x10,8097,8098,8099,8100,0x8,9063,9064,9065,9066,4837,4838,4839,4840,4841,5437,5438,5439,5440,5441,5442,6048,6049,6050,6051,6052,6053,6054,0x24,6037,6038,6039,6040,6041,6042,6043,5570,5571,5572,5573,5574,4970,4971,4972,4973,4974,0x27,8337,8338,8339,8340/1/9417,9418,9419,9420,0x10,8217,8218,8219,8220,0x8,9183,9184,9185,9186,4957,4958,4959,4960,4961,5557,5558,5559,5560,5561,5562,6168,6169,6170,6171,6172,6173,6174,7019,7020,7022,7023,7024,7025,7026,7027,7028,7029,7027,7028,7029,7030,7031,7032,7033,7034,7035,7036,7037,7038,7039,7040,6157,6158,6159,6160,6161,6162,6163,5448,5449,5087,5088,5089,5090,5091,5092,5093,5094,0x27,8457,8458,8459,8460/1/8097,8098,8099,8100,0x10,8337,8338,8339,8340,0x8,9303,9304,9305,9306,5077,5078,5079,5080,5081,5677,5678,5679,5680,5681,5682,6288,6289,6290,6291,6292,6293,6294,7139,7140,7142,7143,7144,7145,7146,7147,7148,7149,7147,7148,7149,7150,7151,7152,7153,7154,7155,7156,7157,7158,7159,7160,6277,6278,6279,6280,6281,6282,6283,5568,5569,5207,5208,5209,5210,5211,5212,5213,5214,0x27,8577,8578,8579,8580/1/8217,8218,8219,8220,0x10,8457,8458,8459,8460,0x8,9423,9424,9425,9426,5197,5198,5199,5200,5201,5202,5203,5323,5443,5444,5445,6408,6409,6410,6411,6412,6413,6414,7259,7260,7262,7263,7264,7265,7266,7267,7268,7269,7267,7268,7269,7270,7271,7272,7273,7274,7275,7276,7277,7278,7279,7280,6397,6398,6399,6400,6401,6402,6403,5688,5689,5327,5328,5329,5330,5331,5332,5333,5334,0x27,8697,8698,8699,8700/1/8337,8338,8339,8340,0x10,8577,8578,8579,8580,0x8,9543,9544,9545,9546,4841,4842,4843,4844,5321,5322,5323,5443,5563,5564,5565,6528,6529,6530,6531,6532,6533,6534,7379,7380,7382,7383,7384,7385,7386,7387,7388,7389,7387,7388,7389,7390,7391,7392,7393,7394,7395,7396,7397,7398,7399,7400,6517,6518,6519,6520,6521,6522,6523,5808,5809,5447,5448,5449,5450,5451,4968,4969,4970,4971,4972,4973,0x24,8817,8818,8819,8820/1/8457,8458,8459,8460,0x10,8697,8698,8699,8700,0x7,5075,5076,5077,5078,5079,4961,4962,4963,4964,5441,5442,5443,5563,5683,6289,6290,6291,6292,6293,6651,6652,6653,6654,0x24,6637,6638,6639,6640,6641,6037,6038,6039,6040,6041,6042,6043,5570,5571,5088,5089,5090,5091,5092,5093,4973,0x23,8937,8938,8939,8940/1/8577,8578,8579,8580,0x10,8817,8818,8819,8820,0x7,5195,5196,5197,5198,5199,5081,5082,5083,5084,5561,6048,6049,6050,6051,6409,6410,6411,6412,6413,6771,6772,6773,6774,0x24,6757,6758,6759,6760,6761,6157,6158,6159,6160,6161,6162,6163,5690,5691,5208,5209,5210,5211,5212,5213,5093,0x23,9057,9058,9059,9060/1/8697,8698,8699,8700,0x10,8937,8938,8939,8940,0x7,5315,5316,5317,5318,5319,5201,5202,5203,5204,6048,6049,6050,6051,6052,6529,6530,6531,6532,6533,0x28,6877,6878,6879,6880,6881,6277,6278,6037,6038,6039,6040,6041,6042,6043,5328,5329,5330,5331,5332,5333,5213,0x23,9177,9178,9179,9180/1/8817,8818,8819,8820,0x10,9057,9058,9059,9060,0x7,5435,5436,5437,5438,5439,5321,5322,5323,5324,6049,6050,6051,6052,6053,6649,6650,6651,6652,6653,0x33,6397,6398,6157,6158,6159,6160,6161,6162,6163,5448,5449,5450,5451,4968,4969,4970,4971,4972,4973,0x20,8097,8098,8099,8100/1/8937,8938,8939,8940,0x10,9177,9178,9179,9180,0x7,5555,5556,5557,5558,5559,5441,5442,5443,5444,6169,6170,6171,6172,6173,6769,6770,6771,6772,6773,0x33,6517,6518,6277,6278,6279,6280,6281,6282,6283,0,5448,5449,5450,5088,5089,5090,5091,5092,5093,0x20,8217,8218,8219,8220/1/9057,9058,9059,9060,0x10,9297,9298,9299,9300,0x7,5675,5676,5677,5678,5679,0x3,6288,6289,6290,6291,6292,6293,6413,6414,6534,0x35,6637,6638,6397,6398,6399,6400,6401,6402,6403,0x4,5208,5209,5210,5211,5212,5213,0x20,8337,8338,8339,8340/1/9177,9178,9179,9180,0x10,9417,9418,9419,9420,0x15,6408,6409,6410,6411,6412,6413,6533,6534,6654,0x35,6757,6758,6517,6518,6519,6520,6521,6522,6523,0x4,5328,5329,5330,4968,4969,4970,4971,4972,4973,0x17,8457,8458,8459,8460/1/9297,9298,9299,9300,0x10,9537,9538,9539,9540,6158,6159,6160,6161,0x10,6289,6290,6291,6292,6293,6532,6533,6653,0x37,6877,6878,6637,6638,6639,6640,6641,6642,6643,0x4,5448,5449,5450,5088,4968,4969,4970,4971,4972,4973,0x16,8577,8578,8579,8580/1/9417,9418,9419,9420,0x10,9657,9658,9659,9660,6278,6279,6280,6281,0x10,6409,6410,6411,6412,6413,6652,6653,6773,0x39,6757,6758,6759,6760,6761,6762,6763,0x7,5208,5088,5089,5090,5091,5092,5093,7737,7738,7739,7740,0x12,8697,8698,8699,8700/1/8817,8818,8819,8820,0x10,9777,9778,9779,9780,6398,6399,6158,6159,6160,6161,0x6,6289,6290,6291,6292,6293,6532,6533,6772,6773,0x40,6877,6878,6879,6880,6881,6882,6883,0x7,5328,5208,5209,5210,5211,5212,5213,7857,7858,7859,7860,0x12,8817,8818,8819,8820/1/8097,8098,8099,8100,0x10,9897,9898,9899,9900,6518,6519,6278,6279,6280,6281,0x6,6409,6410,6411,6412,6413,6652,6653,0x45,7743,7744,7745,7746,0x7,5448,5328,5329,5330,5331,5332,5333,7977,7978,7979,7980,0x12,8937,8938,8939,8940/1/8217,8218,8219,8220,0x10,10017,10018,10019,10020,6638,6639,6398,6399,6400,6401,0x6,6529,6530,6531,6532,6533,6772,6773,0x45,7863,7864,7865,7866,0x8,5448,5449,5450,5451,5452,5453,8097,8098,8099,8100,0x12,9057,9058,9059,9060/1/8337,8338,8339,8340,0x10,10137,10138,10139,10140,0x2,6518,6519,6520,6521,0x6,6649,6650,6651,6652,6653,0x47,7983,7984,7985,7986,0x14,8217,8218,8219,8220,0x12,9177,9178,9179,9180/1/8457,8458,8459,8460,0x10,10257,10258,10259,10260,0x2,6638,6639,6640,6641,0x6,6769,6770,6771,6772,6773,0x47,9183,9184,9185,9186,0x14,8337,8338,8339,8340,0x12,8097,8098,8099,8100/1/8577,8578,8579,8580,0x12,6299,6300,6301,6302,6303,6304,6305,6306,6307,6306,6307,7022,7023,7024,7025,7026,7027,7028,7029,7030,7023,7024,7025,7026,7027,7028,7029,7030,7031,7032,7033,7034,7035,7022,7023,7024,7025,7026,7027,7028,7029,7030,7023,7022,7023,7024,7025,7026,7027,7028,7029,7030,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7032,7033,7034,7035,9303,9304,9305,9306,7040,0x13,8457,8458,8459,8460,0x12,8217,8218,8219,8220/1/8697,8698,8699,8700,0x12,6419,6420,6421,6422,6423,6424,6425,6426,6427,6426,6427,7142,7143,7144,7145,7146,7147,7148,7149,7150,7143,7144,7145,7146,7147,7148,7149,7150,7151,7152,7153,7154,7155,7142,7143,7144,7145,7146,7147,7148,7149,7150,7143,7142,7143,7144,7145,7146,7147,7148,7149,7150,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7152,7153,7154,7155,9423,9424,9425,9426,7160,0x13,8577,8578,8579,8580,0x12,8337,8338,8339,8340/1/8817,8818,8819,8820,0x12,6539,6540,6541,6542,6543,6544,6545,6546,6547,6546,6547,7262,7263,7264,7265,7266,7267,7268,7269,7270,7263,7264,7265,7266,7267,7268,7269,7270,7271,7272,7273,7274,7275,7262,7263,7264,7265,7266,7267,7268,7269,7270,7263,7262,7263,7264,7265,7266,7267,7268,7269,7270,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7272,7273,7274,7275,9543,9544,9545,9546,7280,0x13,8697,8698,8699,8700,0x12,8457,8458,8459,8460/1/8937,8938,8939,8940,0x12,6659,6660,6661,6662,6663,6664,6665,6666,6667,6666,6667,7382,7383,7384,7385,7386,7387,7388,7389,7390,7383,7384,7385,7386,7387,7388,7389,7390,7391,7392,7393,7394,7395,7382,7383,7384,7385,7386,7387,7388,7389,7390,7383,7382,7383,7384,7385,7386,7387,7388,7389,7390,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7392,7393,7394,7395,7396,7397,7398,7399,7400,0x13,8817,8818,8819,8820,0x12,8577,8578,8579,8580/1/9057,9058,9059,9060,0x96,8937,8938,8939,8940,0x12,8697,8698,8699,8700/1/9177,9178,9179,9180,0x96,9057,9058,9059,9060,0x12,8817,8818,8819,8820/1/9297,9298,9299,9300,0x96,9177,9178,9179,9180,0x12,8937,8938,8939,8940/1/9417,9418,9419,9420,0x91,6169,6170,6171,6172,6173,9297,9298,9299,9300,0x12,9057,9058,9059,9060/1/9177,9178,9179,9180,6157,0x90,6289,6290,6291,6292,6293,9417,9418,9419,9420,0x12,9177,9178,9179,9180/1/9297,9298,9299,9300,6277,6278,6279,6280,6281,6282,0x85,6409,6410,6411,6412,6413,9537,9538,9539,9540,0x12,9297,9298,9299,9300/1/9417,9418,9419,9420,6397,6398,6399,6400,6401,6402,0x82,6169,6170,6171,6172,6173,6531,6532,6533,9657,9658,9659,9660,0x12,9417,9418,9419,9420/1/9537,9538,9539,9540,6517,6518,6277,6278,6279,6280,6281,6282,0x80,6289,6290,6291,6292,6293,6651,6652,6653,9777,9778,9779,9780,0x12,9537,9538,9539,9540/1/9657,9658,9659,9660,6637,6638,6397,6398,6399,6400,6401,6402,0x80,6409,6410,6411,6412,6413,6771,6772,6773,9897,9898,9899,9900,0x12,9657,9658,9659,9660/1/9777,9778,9779,9780,6757,6758,6517,6518,6519,6520,6521,6522,0x80,6529,6530,6531,6532,6533,0x3,10017,10018,10019,10020,0x12,9777,9778,9779,9780/1/9897,9898,9899,9900,0x2,6637,6638,6639,6640,6641,6642,0x80,6649,6650,6651,6652,6653,0x3,10137,10138,10139,10140,0x12,9897,9898,9899,9900/1/10017,10018,10019,10020,0x2,6757,6758,6759,6760,6761,6762,0x80,6769,6770,6771,6772,6773,0x3,10257,10258,10259,10260,0x12,10017,10018,10019,10020/1/7019,7020,7021,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7032,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7024,7025,7026,7027,7028,7029,7030,7031,7032,7033,7034,7035,7036,7037,7038,7039,7040/1/7139,7140,7141,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7152,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7144,7145,7146,7147,7148,7149,7150,7151,7152,7153,7154,7155,7156,7157,7158,7159,7160",
dataFormat:"RLE"
}]
};
LevelLevel18Resources=[new ig.Image("media/graphics/backgrounds/BG 1.png"),new ig.Image("media/graphics/backgrounds/tile2.png")]
});
ig.baked=!0;

ig.module("game.levels.level-19").requires("impact.image","game.entities.CPU","game.entities.obstacles-spike","game.entities.goal","game.entities.obstacles-gate","game.entities.char","game.entities.cannon","game.entities.yarn").defines(function(){
LevelLevel19={
entities:[{
type:"EntityCPU",x:-132,y:208
},{
type:"EntityObstaclesSpike",x:220,y:560
},{
type:"EntityObstaclesSpike",x:628,y:560
},{
type:"EntityGoal",x:440,y:356
},{
type:"EntityObstaclesGate",x:574,y:590,settings:{
verticle:1,angle:"Math.PI/2",flip:1,
closeDuration:"Math.random()*5"
}
},{
type:"EntityObstaclesSpike",x:220,y:480,settings:{
flip:"true"
}
},{
type:"EntityObstaclesSpike",x:628,y:484,settings:{
flip:"true"
}
},{
type:"EntityObstaclesGate",x:366,y:590,settings:{
verticle:1,angle:"Math.PI/2",closeDuration:"Math.random()*4"
}
},{
type:"EntityChar",x:463,y:528
},{
type:"EntityCannon",x:272,y:699,settings:{
startingAngle:"Math.PI/4",maxTurn:"Math.PI"
}
},{
type:"EntityCannon",x:652,y:699,settings:{
maxTurn:"Math.PI",startingAngle:"-Math.PI/4"
}
},{
type:"EntityCannon",
x:164,y:507,settings:{
startingAngle:"Math.PI*3/4",maxTurn:"Math.PI/2"
}
},{
type:"EntityCannon",x:464,y:535,settings:{
goround:1
}
},{
type:"EntityCannon",x:796,y:511,settings:{
maxTurn:"Math.PI/2",startingAngle:"-Math.PI/4"
}
},{
type:"EntityYarn",x:56,y:620
},{
type:"EntityYarn",x:344,y:516
},{
type:"EntityYarn",x:580,y:520
},{
type:"EntityCannon",x:58,y:447,settings:{
startingAngle:"Math.PI",maxTurn:0
}
}],layer:[{
name:"background",width:60,height:60,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/BG 1.png",
repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,dataCompressed:"1/1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60/1/61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120/1/121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180/1/181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240/1/241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300/1/301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360/1/361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420/1/421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480/1/481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540/1/541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600/1/601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660/1/661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720/1/721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780/1/781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840/1/841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900/1/901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960/1/961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1000,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020/1/1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080/1/1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140/1/1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200/1/1201,1202,1203,1204,1205,1206,1207,1208,1209,1210,1211,1212,1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260/1/1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320/1/1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380/1/1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440/1/1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500/1/1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560/1/1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620/1/1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680/1/1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740/1/1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800/1/1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860/1/1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920/1/1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980/1/1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040/1/2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100/1/2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160/1/2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220/1/2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280/1/2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300,2301,2302,2303,2304,2305,2306,2307,2308,2309,2310,2311,2312,2313,2314,2315,2316,2317,2318,2319,2320,2321,2322,2323,2324,2325,2326,2327,2328,2329,2330,2331,2332,2333,2334,2335,2336,2337,2338,2339,2340/1/2341,2342,2343,2344,2345,2346,2347,2348,2349,2350,2351,2352,2353,2354,2355,2356,2357,2358,2359,2360,2361,2362,2363,2364,2365,2366,2367,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383,2384,2385,2386,2387,2388,2389,2390,2391,2392,2393,2394,2395,2396,2397,2398,2399,2400/1/2401,2402,2403,2404,2405,2406,2407,2408,2409,2410,2411,2412,2413,2414,2415,2416,2417,2418,2419,2420,2421,2422,2423,2424,2425,2426,2427,2428,2429,2430,2431,2432,2433,2434,2435,2436,2437,2438,2439,2440,2441,2442,2443,2444,2445,2446,2447,2448,2449,2450,2451,2452,2453,2454,2455,2456,2457,2458,2459,2460/1/2461,2462,2463,2464,2465,2466,2467,2468,2469,2470,2471,2472,2473,2474,2475,2476,2477,2478,2479,2480,2481,2482,2483,2484,2485,2486,2487,2488,2489,2490,2491,2492,2493,2494,2495,2496,2497,2498,2499,2500,2501,2502,2503,2504,2505,2506,2507,2508,2509,2510,2511,2512,2513,2514,2515,2516,2517,2518,2519,2520/1/2521,2522,2523,2524,2525,2526,2527,2528,2529,2530,2531,2532,2533,2534,2535,2536,2537,2538,2539,2540,2541,2542,2543,2544,2545,2546,2547,2548,2549,2550,2551,2552,2553,2554,2555,2556,2557,2558,2559,2560,2561,2562,2563,2564,2565,2566,2567,2568,2569,2570,2571,2572,2573,2574,2575,2576,2577,2578,2579,2580/1/2581,2582,2583,2584,2585,2586,2587,2588,2589,2590,2591,2592,2593,2594,2595,2596,2597,2598,2599,2600,2601,2602,2603,2604,2605,2606,2607,2608,2609,2610,2611,2612,2613,2614,2615,2616,2617,2618,2619,2620,2621,2622,2623,2624,2625,2626,2627,2628,2629,2630,2631,2632,2633,2634,2635,2636,2637,2638,2639,2640/1/2641,2642,2643,2644,2645,2646,2647,2648,2649,2650,2651,2652,2653,2654,2655,2656,2657,2658,2659,2660,2661,2662,2663,2664,2665,2666,2667,2668,2669,2670,2671,2672,2673,2674,2675,2676,2677,2678,2679,2680,2681,2682,2683,2684,2685,2686,2687,2688,2689,2690,2691,2692,2693,2694,2695,2696,2697,2698,2699,2700/1/2701,2702,2703,2704,2705,2706,2707,2708,2709,2710,2711,2712,2713,2714,2715,2716,2717,2718,2719,2720,2721,2722,2723,2724,2725,2726,2727,2728,2729,2730,2731,2732,2733,2734,2735,2736,2737,2738,2739,2740,2741,2742,2743,2744,2745,2746,2747,2748,2749,2750,2751,2752,2753,2754,2755,2756,2757,2758,2759,2760/1/2761,2762,2763,2764,2765,2766,2767,2768,2769,2770,2771,2772,2773,2774,2775,2776,2777,2778,2779,2780,2781,2782,2783,2784,2785,2786,2787,2788,2789,2790,2791,2792,2793,2794,2795,2796,2797,2798,2799,2800,2801,2802,2803,2804,2805,2806,2807,2808,2809,2810,2811,2812,2813,2814,2815,2816,2817,2818,2819,2820/1/2821,2822,2823,2824,2825,2826,2827,2828,2829,2830,2831,2832,2833,2834,2835,2836,2837,2838,2839,2840,2841,2842,2843,2844,2845,2846,2847,2848,2849,2850,2851,2852,2853,2854,2855,2856,2857,2858,2859,2860,2861,2862,2863,2864,2865,2866,2867,2868,2869,2870,2871,2872,2873,2874,2875,2876,2877,2878,2879,2880/1/2881,2882,2883,2884,2885,2886,2887,2888,2889,2890,2891,2892,2893,2894,2895,2896,2897,2898,2899,2900,2901,2902,2903,2904,2905,2906,2907,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940/1/2941,2942,2943,2944,2945,2946,2947,2948,2949,2950,2951,2952,2953,2954,2955,2956,2957,2958,2959,2960,2961,2962,2963,2964,2965,2966,2967,2968,2969,2970,2971,2972,2973,2974,2975,2976,2977,2978,2979,2980,2981,2982,2983,2984,2985,2986,2987,2988,2989,2990,2991,2992,2993,2994,2995,2996,2997,2998,2999,3000/1/3001,3002,3003,3004,3005,3006,3007,3008,3009,3010,3011,3012,3013,3014,3015,3016,3017,3018,3019,3020,3021,3022,3023,3024,3025,3026,3027,3028,3029,3030,3031,3032,3033,3034,3035,3036,3037,3038,3039,3040,3041,3042,3043,3044,3045,3046,3047,3048,3049,3050,3051,3052,3053,3054,3055,3056,3057,3058,3059,3060/1/3061,3062,3063,3064,3065,3066,3067,3068,3069,3070,3071,3072,3073,3074,3075,3076,3077,3078,3079,3080,3081,3082,3083,3084,3085,3086,3087,3088,3089,3090,3091,3092,3093,3094,3095,3096,3097,3098,3099,3100,3101,3102,3103,3104,3105,3106,3107,3108,3109,3110,3111,3112,3113,3114,3115,3116,3117,3118,3119,3120/1/3121,3122,3123,3124,3125,3126,3127,3128,3129,3130,3131,3132,3133,3134,3135,3136,3137,3138,3139,3140,3141,3142,3143,3144,3145,3146,3147,3148,3149,3150,3151,3152,3153,3154,3155,3156,3157,3158,3159,3160,3161,3162,3163,3164,3165,3166,3167,3168,3169,3170,3171,3172,3173,3174,3175,3176,3177,3178,3179,3180/1/3181,3182,3183,3184,3185,3186,3187,3188,3189,3190,3191,3192,3193,3194,3195,3196,3197,3198,3199,3200,3201,3202,3203,3204,3205,3206,3207,3208,3209,3210,3211,3212,3213,3214,3215,3216,3217,3218,3219,3220,3221,3222,3223,3224,3225,3226,3227,3228,3229,3230,3231,3232,3233,3234,3235,3236,3237,3238,3239,3240/1/3241,3242,3243,3244,3245,3246,3247,3248,3249,3250,3251,3252,3253,3254,3255,3256,3257,3258,3259,3260,3261,3262,3263,3264,3265,3266,3267,3268,3269,3270,3271,3272,3273,3274,3275,3276,3277,3278,3279,3280,3281,3282,3283,3284,3285,3286,3287,3288,3289,3290,3291,3292,3293,3294,3295,3296,3297,3298,3299,3300/1/3301,3302,3303,3304,3305,3306,3307,3308,3309,3310,3311,3312,3313,3314,3315,3316,3317,3318,3319,3320,3321,3322,3323,3324,3325,3326,3327,3328,3329,3330,3331,3332,3333,3334,3335,3336,3337,3338,3339,3340,3341,3342,3343,3344,3345,3346,3347,3348,3349,3350,3351,3352,3353,3354,3355,3356,3357,3358,3359,3360/1/3361,3362,3363,3364,3365,3366,3367,3368,3369,3370,3371,3372,3373,3374,3375,3376,3377,3378,3379,3380,3381,3382,3383,3384,3385,3386,3387,3388,3389,3390,3391,3392,3393,3394,3395,3396,3397,3398,3399,3400,3401,3402,3403,3404,3405,3406,3407,3408,3409,3410,3411,3412,3413,3414,3415,3416,3417,3418,3419,3420/1/3421,3422,3423,3424,3425,3426,3427,3428,3429,3430,3431,3432,3433,3434,3435,3436,3437,3438,3439,3440,3441,3442,3443,3444,3445,3446,3447,3448,3449,3450,3451,3452,3453,3454,3455,3456,3457,3458,3459,3460,3461,3462,3463,3464,3465,3466,3467,3468,3469,3470,3471,3472,3473,3474,3475,3476,3477,3478,3479,3480/1/3481,3482,3483,3484,3485,3486,3487,3488,3489,3490,3491,3492,3493,3494,3495,3496,3497,3498,3499,3500,3501,3502,3503,3504,3505,3506,3507,3508,3509,3510,3511,3512,3513,3514,3515,3516,3517,3518,3519,3520,3521,3522,3523,3524,3525,3526,3527,3528,3529,3530,3531,3532,3533,3534,3535,3536,3537,3538,3539,3540/1/3541,3542,3543,3544,3545,3546,3547,3548,3549,3550,3551,3552,3553,3554,3555,3556,3557,3558,3559,3560,3561,3562,3563,3564,3565,3566,3567,3568,3569,3570,3571,3572,3573,3574,3575,3576,3577,3578,3579,3580,3581,3582,3583,3584,3585,3586,3587,3588,3589,3590,3591,3592,3593,3594,3595,3596,3597,3598,3599,3600",
dataFormat:"RLE"
},{
name:"collision",width:60,height:60,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,dataCompressed:"2/1x60/1/1x2,0x26,35,0x29,1x2/1/1x2,0x25,35,0x30,1x2/1/1x2,0x24,35,0x31,1x2/1/1x2,0x23,35,0x32,1x2/1/1x2,0x22,35,0x33,1x2/1/1x2,0x56,1x2/1/1x2,0x43,1x2,0x11,1x2/1/1x2,0x44,1x9,0x3,1x2/9/1x2,0x44,1,0x7,1,0x3,1x2/1/1x2,0x15,35,13,0x27,1,0x7,1,0x3,1x2/1/1x2,0x14,35,0x2,13,0x26,1,0x7,1,0x3,1x2/1/1x2,0x13,35,0x4,13,0x18,35,0x4,2,0,1,0x7,1,0x3,1x2/1/1x2,0x14,24,0x4,13,0x16,35,0x4,2,0x2,1,0x7,1,0x3,1x2/1/1x2,0x15,24,0x4,13,0x14,35,0x4,2,0x3,1,0x7,1,0x3,1x2/1/1x2,0x16,24,0x4,13,0x12,35,0x4,2,0x4,1,0x7,1,0x3,1x2/1/1x2,0x17,24,0x4,13,0,1x8,0,35,0x4,2,0x5,1,0x7,1,0x3,1x2/1/1x2,0x18,24,0x4,13,1x8,35,0x4,2,0x6,1,0x7,1,0x3,1x2/1/1x2,0x19,24,0x16,2,0x7,1,0x7,1,0x3,1x2/1/1x2,0x20,24,0x14,2,0x8,1,0x7,1,0x3,1x2/1/1x2,0x6,1x15,24,0x12,2,1x2,0x7,1,0x7,1,0x3,1x2/5/1x2,0x6,1,0x49,1x2/1/1x2,0x6,1,0x4,1,0x44,1x2/1/1x2,0x6,1,0x4,1x10,35,0x12,13,1x2,0x19,1x2/1/1x2,0x6,1,0x4,1,0x8,35,0x14,13,0x20,1x2/1/1x2,0x6,1,0x4,1,0x7,35,0x16,13,0x19,1x2/1/1x2,0x6,1,0x4,1,0x6,35,0x18,13,0x18,1x2/1/1x2,0x6,1,0x4,1,0x5,35,0x20,13,0x17,1x2/1/1x2,0x6,1,0x4,1,0x4,35,0x22,13,0x16,1x2/1/1x2,0x6,1,0x4,1,0x3,35,0x5,2,1x12,24,0x5,13,0x15,1x2/1/1x2,0x6,1,0x4,1,0x8,2,0x14,24,0x20,1x2/1/1x2,0x6,1,0x4,1,0x7,2,0x16,24,0x5,13,0x13,1x2/1/1x2,0x6,1,0x4,1,35,0x5,2,0x18,24,0x5,13,0x12,1x2/1/1x2,0x6,1,0x4,35,0x26,24,0x5,13,0x11,1x2/1/1x2,0x6,1,0x32,24,0x5,13,0x10,1x2/1/1x2,0x6,1,24,0x32,24,0x5,13,0x9,1x2/1/1x2,0x6,1,0,24,0x5,2,0x25,1,0x6,13,1,0x7,1x2/1/1x2,0x6,1,0x2,24,0x3,2,0x26,1,0x7,1,0x7,1x2/1/1x2,0x6,1x14,0x28,1,0x7,1x2/1/1x2,0x6,1,0,1x33,0x7,1,0x7,1x2/2/1x2,0x48,1,0x7,1x2/1/1x2,24,0x46,2,1,0x7,1x2/1/1x2,0,24,0x44,2,0,1,0x7,1x2/1/1x2,0x2,24,0x42,2,0x2,1,0x7,1x2/1/1x2,0x3,24,0x40,2,0x3,1,0x7,1x2/1/1x60",
dataFormat:"RLE"
},{
name:"tile",width:120,height:120,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/tile2.png",repeat:!1,preRender:!0,distance:"1",tilesize:8,foreground:!1,dataCompressed:"1/7019,7020,7021,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7032,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7024,7025,7026,7027,7028,7737,7738,7739,7740,7033,7034,7035,7036,7037,7038,7039,7040/1/7139,7140,7141,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7152,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7144,7145,7146,7147,7148,7857,7858,7859,7860,7153,7154,7155,7156,7157,7158,7159,7160/1/7259,7260,7261,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7272,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7263,7264,7265,7266,7267,7268,7269,7270,7271,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7264,7265,7266,7267,7268,8097,8098,8099,8100,7273,7274,7275,7276,7277,7278,7279,7280/1/7379,7380,7381,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7392,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7383,7384,7385,7386,7387,7388,7389,7390,7391,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7384,7385,7386,7387,7388,8217,8218,8219,8220,7393,7394,7395,7396,7397,7398,7399,7400/1/8217,8218,8219,8220,0x14,5328,5329,5330,5331,0x25,4595,4596,4597,4598,4599,4600,4601,4602,4603,4604,0x9,5328,5329,5330,5331,0x38,8337,8338,8339,8340,0x4,8217,8218,8219,8220/1/8337,8338,8339,8340,0x14,5448,5449,5450,5451,0x25,4715,4716,4717,4718,4719,4720,4721,4722,4723,4724,0x9,5448,5449,5450,5451,0x38,8457,8458,8459,8460,0x4,8337,8338,8339,8340/1/8457,8458,8459,8460,0x14,5327,5328,5329,5330,0x25,4835,4836,4837,4838,4839,4840,4841,4842,4843,4844,0x9,5327,5328,5329,5330,0x38,8577,8578,8579,8580,0x4,8457,8458,8459,8460/1/8577,8578,8579,8580,0x14,5447,5448,5449,5450,0x25,4955,4956,4957,4958,4959,4960,4961,4962,4963,4964,0x9,5447,5448,5449,5450,0x38,8697,8698,8699,8700,0x4,8577,8578,8579,8580/1/8697,8698,8699,8700,0x14,5567,5568,5569,5570,0x25,5075,5076,5077,5078,5079,5080,5081,5082,5083,5084,0x9,5567,5568,5569,5570,0x38,8817,8818,8819,8820,0x4,8697,8698,8699,8700/1/8817,8818,8819,8820,0x14,5687,5688,5689,5690,0x25,5195,5196,5197,5198,5199,5200,5201,5202,5203,5204,0x9,5687,5688,5689,5690,0x38,8937,8938,8939,8940,0x4,8817,8818,8819,8820/1/8937,8938,8939,8940,0x43,5315,5316,5317,5318,5319,5320,5321,5322,5323,5324,0x51,8097,8098,8099,8100,0x4,8937,8938,8939,8940/1/9057,9058,9059,9060,0x43,5435,5436,5437,5438,5439,5440,5441,5442,5443,5444,0x51,8217,8218,8219,8220,0x4,8097,8098,8099,8100/1/9177,9178,9179,9180,0x43,5555,5556,5557,5558,5559,5560,5561,5562,5563,5564,0x51,8337,8338,8339,8340,0x4,8217,8218,8219,8220/1/8097,8098,8099,8100,0x43,5675,5676,5677,5678,5679,5680,5681,5682,5683,5684,0x51,8457,8458,8459,8460,0x4,8337,8338,8339,8340/1/8217,8218,8219,8220,0x104,8577,8578,8579,8580,0x4,8457,8458,8459,8460/1/8337,8338,8339,8340,0x104,8697,8698,8699,8700,0x4,8577,8578,8579,8580/1/8457,8458,8459,8460,0x86,7737,7738,7739,7740,6299,6300,6301,6302,6303,6304,6305,6306,6307,6308,6309,6310,6311,6312,8817,8818,8819,8820,0x4,8697,8698,8699,8700/1/8577,8578,8579,8580,0x86,7857,7858,7859,7860,6419,6420,6421,6422,6423,6424,6425,6426,6427,6428,6429,6430,6431,6432,8937,8938,8939,8940,0x4,8817,8818,8819,8820/1/8697,8698,8699,8700,0x86,7977,7978,7979,7980,6539,6540,6541,6542,6543,6544,6545,6546,6547,6548,6549,6550,6551,6552,8097,8098,8099,8100,0x4,8937,8938,8939,8940/1/8817,8818,8819,8820,0x86,8097,8098,8099,8100,6659,6660,6661,6662,6663,6664,6665,6666,6667,6668,6669,6670,6671,6672,8217,8218,8219,8220,0x4,9057,9058,9059,9060/1/8937,8938,8939,8940,0x54,2069,2070,0x30,8217,8218,8219,8220,0x14,8337,8338,8339,8340,0x4,9177,9178,9179,9180/1/9057,9058,9059,9060,0x54,2069,2070,0x30,8337,8338,8339,8340,0x14,8457,8458,8459,8460,0x4,8097,8098,8099,8100/1/9177,9178,9179,9180,0x53,1284,1770,1771,0x30,8457,8458,8459,8460,0x14,8577,8578,8579,8580,0x4,8217,8218,8219,8220/1/9297,9298,9299,9300,0x53,1284,1830,1831,0x30,8577,8578,8579,8580,0x14,8697,8698,8699,8700,0x4,8337,8338,8339,8340/1/9417,9418,9419,9420,0x86,8697,8698,8699,8700,0x14,8817,8818,8819,8820,0x4,8457,8458,8459,8460/1/8097,8098,8099,8100,0x86,8817,8818,8819,8820,0x14,8937,8938,8939,8940,0x4,8577,8578,8579,8580/1/8217,8218,8219,8220,0x86,8937,8938,8939,8940,0x14,8097,8098,8099,8100,0x4,8697,8698,8699,8700/1/8337,8338,8339,8340,0x86,9057,9058,9059,9060,0x14,8217,8218,8219,8220,0x4,8817,8818,8819,8820/1/8457,8458,8459,8460,0x86,9177,9178,9179,9180,0x14,8337,8338,8339,8340,0x4,8937,8938,8939,8940/1/8577,8578,8579,8580,0x86,9297,9298,9299,9300,0x14,8457,8458,8459,8460,0x4,9057,9058,9059,9060/1/8697,8698,8699,8700,0x86,9417,9418,9419,9420,0x14,8577,8578,8579,8580,0x4,9177,9178,9179,9180/1/8217,8218,8219,8220,0x86,9537,9538,9539,9540,0x14,8697,8698,8699,8700,0x4,8097,8098,8099,8100/1/8337,8338,8339,8340,0x86,9657,9658,9659,9660,0x14,8817,8818,8819,8820,0x4,8217,8218,8219,8220/1/8457,8458,8459,8460,0x86,9777,9778,9779,9780,0x14,8937,8938,8939,8940,0x4,8337,8338,8339,8340/1/8577,8578,8579,8580,0x86,9897,9898,9899,9900,0x14,8337,8338,8339,8340,0x4,8457,8458,8459,8460/1/8697,8698,8699,8700,0x86,10017,10018,10019,10020,0x14,8457,8458,8459,8460,0x4,8577,8578,8579,8580/1/8817,8818,8819,8820,0x25,4595,4596,4597,4598,4599,4600,4601,4602,4603,4604,0x51,10137,10138,10139,10140,0x14,8097,8098,8099,8100,0x4,8697,8698,8699,8700/1/8937,8938,8939,8940,0x25,4715,4716,4717,4718,4719,4720,4721,4722,4723,4724,0x2,4854,0x48,10257,10258,10259,10260,0x14,8217,8218,8219,8220,0x4,8817,8818,8819,8820/1/9057,9058,9059,9060,0x25,4835,4836,4837,4838,4839,4840,4841,4842,4970,4971,4972,4852,4853,4854,0x47,7737,7738,7739,7740,0x14,8337,8338,8339,8340,0x4,8937,8938,8939,8940/1/9177,9178,9179,9180,0x25,4955,4956,4957,4958,4959,4960,4961,4962,5090,5091,5092,4972,4973,4853,0x47,7857,7858,7859,7860,0x14,8457,8458,8459,8460,0x4,9057,9058,9059,9060/1/9297,9298,9299,9300,0x25,5075,5076,5077,5078,5079,5080,5081,5082,5210,5211,5212,5092,5093,4973,0x32,4837,4838,4839,0x12,7977,7978,7979,7980,0x14,8577,8578,8579,8580,0x4,9177,9178,9179,9180/1/8577,8578,8579,8580,0x25,5195,5196,5197,5198,5199,5200,5201,5202,5203,5204,5211,5212,5213,5093,0x31,4837,4838,4839,4840,4841,4842,0x2,4851,4852,4853,4854,0x4,8097,8098,8099,8100,0x14,8697,8698,8699,8700,0x4,8097,8098,8099,8100/1/8697,8698,8699,8700,0x25,5315,5316,5317,5318,5319,5320,5321,5322,5323,5324,5210,5211,5212,5213,0x30,4837,4957,4958,4959,4960,4961,4962,0x3,4972,4973,4974,6171,6172,6173,6174,8217,8218,8219,8220,0x14,8817,8818,8819,8820,0x4,8217,8218,8219,8220/1/8817,8818,8819,8820,0x25,5435,5436,5437,5438,5439,5440,5441,5442,5443,5444,5572,5573,5574,4849,4850,4851,4852,0x27,4957,5077,5078,5079,5080,5081,5082,5083,0x3,5093,6171,6291,6292,6293,6294,8337,8338,8339,8340,0x14,8937,8938,8939,8940,0x4,8337,8338,8339,8340/1/8937,8938,8939,8940,0x25,5555,5556,6277,6278,6279,5560,5561,5562,5563,5564,5571,5572,4968,4969,4970,4971,4972,4973,4974,0x23,4837,4838,4839,5197,5198,5199,5200,5201,5202,5203,5210,0x2,6171,6172,6173,6174,6413,6414,8457,8458,8459,8460,0x14,8457,8458,8459,8460,0x4,8457,8458,8459,8460/1/9057,9058,9059,9060,0x25,5675,5676,6397,6398,6399,5680,5681,5682,5683,5684,5691,5692,5088,5089,5090,5091,5092,5093,5094,0x23,4957,4958,4959,5317,5318,5319,5320,5321,5322,5323,6050,6051,6171,6291,6292,6293,6294,6414,0,8577,8578,8579,8580,0x14,8577,8578,8579,8580,0x4,8577,8578,8579,8580/1/9177,9178,9179,9180,0x26,6637,6638,6639,6640,6641,6642,6401,6402,6403,6404,0,5208,5209,5210,5211,5212,5213,5214,4852,4853,4854,0x20,5077,5078,5079,5437,5438,5439,5440,5441,5442,5443,6170,6171,6291,6411,6412,6413,6414,0x2,8697,8698,8699,8700,0x14,8697,8698,8699,8700,0x4,8697,8698,8699,8700/1/9297,9298,9299,9300,0x26,6757,6758,6759,6760,6761,6762,6521,6522,6523,6524,0,5328,5329,5330,5331,4848,4849,4850,4851,4852,4853,4854,0x16,4837,4838,4839,5197,5198,5199,5557,5558,5559,5560,5561,5562,5563,6290,6291,6411,6412,6413,6414,0x3,8817,8818,8819,8820,0x14,8817,8818,8819,8820,0x4,8817,8818,8819,8820/1/9417,9418,9419,9420,0x26,6877,6878,6879,6880,6881,6882,6641,6642,6643,6644,0,5448,5449,5450,5451,4968,4969,4970,4971,4972,4973,4974,0x16,4957,4958,4959,5317,5318,5319,5320,5321,6167,6168,5687,5688,6409,6410,6411,6412,6413,6414,0x4,8937,8938,8939,8940,0x14,8937,8938,8939,8940,0x4,8937,8938,8939,8940/1/8097,8098,8099,8100,0x28,6757,6758,6759,6760,6277,6278,6279,6280,6281,6282,0,5207,5208,5088,5089,5090,5091,5092,5093,5094,0x16,5077,5078,5079,5437,5438,5439,5440,5441,6287,6288,5807,5808,6172,6173,6531,6532,6533,6534,5815,0x3,9057,9058,9059,9060,0x14,9057,9058,9059,9060,0x4,9057,9058,9059,9060/1/8217,8218,8219,8220,0x28,6877,6878,6879,6880,6397,6398,6399,6400,6401,6402,0,5327,5328,5208,5209,5210,5211,5212,5213,5214,4873,4874,4875,4876,4877,4878,4879,4880,4881,4882,4883,4884,4885,4886,4887,4888,5197,5198,5199,5557,5558,5559,5560,5561,6407,6408,6409,6410,6292,6293,6651,6652,6653,6654,0x4,9177,9178,9179,9180,0x14,9177,9178,9179,9180,0x4,9177,9178,9179,9180/1/8337,8338,8339,8340,0x32,6517,6518,6519,6520,6521,6522,6039,5447,5448,5328,5329,5330,5331,5332,5333,5334,4993,4994,4995,4996,4997,4998,4999,5000,5001,5002,5003,5004,5005,5006,5007,5008,5317,5318,5319,5320,6047,6048,6049,6050,6051,6052,6053,6054,6412,6413,6771,6772,6773,6774,0x4,9297,9298,9299,9300,0x14,9297,9298,9299,9300,0x4,8097,8098,8099,8100/1/8457,8458,8459,8460,0x32,6637,6638,6639,6640,6641,6642,6159,5567,5568,5448,5449,5450,5451,5452,5453,5454,5113,5114,5115,5116,5117,5118,5119,5120,5121,5122,5123,5124,5125,5126,5127,5128,5437,5438,5439,5440,6167,6168,6169,6170,6171,6172,6173,6174,6532,6533,0x8,9417,9418,9419,9420,0x14,9417,9418,9419,9420,0x4,8217,8218,8219,8220/1/8577,8578,8579,8580,0x32,6757,6758,6759,6760,6761,6762,6279,5687,5688,5568,5569,5570,5571,5572,5573,5574,5233,5234,5235,5236,5237,5238,5239,5240,5241,5242,5243,5244,5245,5246,5247,5248,5557,5558,6047,6048,6287,6288,6289,6290,6291,6292,6293,6294,6771,0x9,9537,9538,9539,9540,0x14,9537,9538,9539,9540,0x4,8337,8338,8339,8340/1/8697,8698,8699,8700,0x32,6877,6878,6879,6880,6881,6882,6399,6400,6401,6402,6403,6404,0x22,6167,6168,6407,6408,6409,6410,6411,6412,6413,6414,6772,0,6774,0x7,9657,9658,9659,9660,0x14,9657,9658,9659,9660,0x4,8457,8458,8459,8460/1/8817,8818,8819,8820,0x36,6517,6518,6519,6520,6521,6522,6523,6524,0x22,6287,6288,6527,6528,6529,6530,6531,6532,6533,0x11,9777,9778,9779,9780,0x14,9777,9778,9779,9780,0x4,8577,8578,8579,8580/1/8937,8938,8939,8940,0x10,6299,6300,6301,6302,6303,6304,6305,6306,6307,6308,6309,6310,6311,6312,0x12,6637,6638,6639,6640,6641,6642,6643,6644,0x22,6407,6408,6647,6648,6649,6650,6651,6652,6653,6654,0x10,9897,9898,9899,9900,0x14,9897,9898,9899,9900,0x4,8697,8698,8699,8700/1/9057,9058,9059,9060,0x10,6419,6420,6421,6422,6423,6424,6425,6426,6427,6428,6429,6430,6431,6432,0x10,6755,6756,6757,6758,6759,6760,6761,6762,6763,6764,0x22,6527,6528,6767,6768,6769,6770,6771,6772,6773,0x11,10017,10018,10019,10020,0x14,10017,10018,10019,10020,0x4,8817,8818,8819,8820/1/9177,9178,9179,9180,0x10,6539,6540,6541,6542,6543,6544,6545,6546,6547,6548,6549,6550,6551,6552,0x10,6875,6876,6877,6878,6879,6880,6881,6882,6883,6884,0x22,6647,6648,6649,6650,6651,6652,6653,6654,0x12,10137,10138,10139,10140,0x14,10137,10138,10139,10140,0x4,8937,8938,8939,8940/1/9297,9298,9299,9300,0x10,6659,6660,6661,6662,6663,6664,6665,6666,6667,6668,6669,6670,6671,6672,0x10,6995,6996,6997,6998,6999,7000,7001,7002,7003,7004,0x22,6886,6887,6888,6889,6890,6891,6892,6893,6894,6895,6896,6897,6898,0x7,10257,10258,10259,10260,0x14,10257,10258,10259,10260,0x4,9057,9058,9059,9060/1/9417,9418,9419,9420,0x10,7977,7978,7979,7980,0x20,7115,7116,7117,7118,7119,7120,7121,7122,7123,7124,0x22,7006,7007,7008,7009,7010,7011,7012,7013,0,7015,0,7017,7018,0x33,9177,9178,9179,9180/1/8097,8098,8099,8100,0x10,8097,8098,8099,8100,0x52,7126,7127,7128,7129,7130,7131,7132,7133,7134,7135,7136,7137,7138,0x33,8097,8098,8099,8100/1/8217,8218,8219,8220,0x10,8217,8218,8219,8220,0x98,8217,8218,8219,8220/1/8337,8338,8339,8340,0x10,8337,8338,8339,8340,0x98,8337,8338,8339,8340/1/8457,8458,8459,8460,0x10,8457,8458,8459,8460,0x98,8457,8458,8459,8460/1/8577,8578,8579,8580,0x10,8577,8578,8579,8580,0x98,8577,8578,8579,8580/1/8697,8698,8699,8700,0x10,8697,8698,8699,8700,0x98,8697,8698,8699,8700/1/8817,8818,8819,8820,0x10,8817,8818,8819,8820,0x98,8817,8818,8819,8820/1/8937,8938,8939,8940,0x10,8097,8098,8099,8100,0x98,8937,8938,8939,8940/1/9057,9058,9059,9060,0x10,8217,8218,8219,8220,0x98,9057,9058,9059,9060/1/9177,9178,9179,9180,0x10,8337,8338,8339,8340,0x98,9177,9178,9179,9180/1/9297,9298,9299,9300,0x10,8457,8458,8459,8460,0x23,4598,4599,4600,4601,4602,4603,4604,4605,0x23,4607,4608,4609,4610,4611,4612x2,0x37,8097,8098,8099,8100/1/9417,9418,9419,9420,0x10,8577,8578,8579,8580,0x8,7743,7744,7745,7746,0x11,4718,4719,4720,4721,4722,4723,4724,4725,0x23,4727,4728,4729,4730,4731,4732x2,0x37,8217,8218,8219,8220/1/8097,8098,8099,8100,0x10,8697,8698,8699,8700,0x8,7863,7864,7865,7866,0x10,4837,4838,4839,4840,4841,4842,4843,4844,4845,0x23,4847,4848,4849,4850,4851,4852,4853,4854,4855,0x35,8337,8338,8339,8340/1/8217,8218,8219,8220,0x10,8817,8818,8819,8820,0x8,7983,7984,7985,7986,0x8,4955,0,4957,4958,4959,4960,4961,4962,4963,4964,4965,0x23,4967,4968,4969,4970,4971,4972,4973,4974,4975,0x35,8457,8458,8459,8460/1/8337,8338,8339,8340,0x10,8937,8938,8939,8940,0x8,8103,8104,8105,8106,0x10,5077,5078,5079,5080,5081,5082,5083,5084,5085,0x23,5087,5088,5089,5090,5091,5092,5093,5094,0x36,8577,8578,8579,8580/1/8457,8458,8459,8460,0x10,9057,9058,9059,9060,0x8,8223,8224,8225,8226,0x10,5197,5198,5199,5200,5201,5202,5203,5204,5205,0x23,5207,5208,5209,5210,5211,5212,5213,5214,0x36,8697,8698,8699,8700/1/8577,8578,8579,8580,0x10,9177,9178,9179,9180,0x8,8343,8344,8345,8346,0x6,4837,4838,4839,4840,4841,4842,4843,5320,5321,5322,5323,5324,5325,0x23,5327,5328,5329,5330,4847,4848,4849,4850,4851,4852,4853,4854,0x32,8817,8818,8819,8820/1/8697,8698,8699,8700,0x10,8223,8224,8225,8226,0x8,8463,8464,8465,8466,0x5,4837,4838,4839,4840,4841,4842,4843,4963,5440,5441,5442,5443,5444,5445,0x23,5447,5448,5449,5450,4967,4968,4969,4970,4971,4972,4973,4974,0x32,8937,8938,8939,8940/1/8817,8818,8819,8820,0x10,8343,8344,8345,8346,0x8,8583,8584,8585,8586,0x5,4957,4958,4959,4960,4961,4962,4963,5083,5560,5561,5562,5563,5564,5565,0x23,5567,5568,5569,5570,5087,5088,5089,5090,5091,5092,5093,5094,4853,4854,0x30,9057,9058,9059,9060/1/8937,8938,8939,8940,0x10,8463,8464,8465,8466,0x8,8703,8704,8705,8706,0x5,5077,5078,5079,5080,5081,5082,5083,5203,5680,5681,5682,5683,5684,5685,0x23,5687,5688,5689,5690,5207,5208,5209,5210,5211,5212,5213,5214,4973,4974,0x30,9177,9178,9179,9180/1/9057,9058,9059,9060,0x10,8583,8584,8585,8586,0x8,8823,8824,8825,8826,0x2,4837,4838,4839,5197,5198,5199,5200,5201,5202,5203,5323,0x33,5327,5328,5329,5330,5331,5332,5333,5334,5093,5094,0x30,8097,8098,8099,8100/1/9177,9178,9179,9180,0x10,8703,8704,8705,8706,0x8,8943,8944,8945,8946,0,4837,4838,4839,4840,5317,5318,5319,5320,5321,5322,5323,5443,0x33,5447,5448,5449,5450,5451,5452,5453,5454,4850,4851,4852,4853,4854,0x27,8217,8218,8219,8220/1/9297,9298,9299,9300,0x10,8097,8098,8099,8100,0x8,9063,9064,9065,9066,4837,4838,4839,4840,4841,5437,5438,5439,5440,5441,5442,6048,6049,6050,6051,6052,6053,6054,0x24,6037,6038,6039,6040,6041,6042,6043,5570,5571,5572,5573,5574,4970,4971,4972,4973,4974,0x27,8337,8338,8339,8340/1/9417,9418,9419,9420,0x10,8217,8218,8219,8220,0x8,9183,9184,9185,9186,4957,4958,4959,4960,4961,5557,5558,5559,5560,5561,5562,6168,6169,6170,6171,6172,6173,6174,7019,7020,7022,7023,7024,7025,7026,7027,7028,7029,7027,7028,7029,7030,7031,7032,7033,7034,7035,7036,7037,7038,7039,7040,6157,6158,6159,6160,6161,6162,6163,5448,5449,5087,5088,5089,5090,5091,5092,5093,5094,0x27,8457,8458,8459,8460/1/8097,8098,8099,8100,0x10,8337,8338,8339,8340,0x8,9303,9304,9305,9306,5077,5078,5079,5080,5081,5677,5678,5679,5680,5681,5682,6288,6289,6290,6291,6292,6293,6294,7139,7140,7142,7143,7144,7145,7146,7147,7148,7149,7147,7148,7149,7150,7151,7152,7153,7154,7155,7156,7157,7158,7159,7160,6277,6278,6279,6280,6281,6282,6283,5568,5569,5207,5208,5209,5210,5211,5212,5213,5214,0x27,8577,8578,8579,8580/1/8217,8218,8219,8220,0x10,8457,8458,8459,8460,0x8,9423,9424,9425,9426,5197,5198,5199,5200,5201,5202,5203,5323,5443,5444,5445,6408,6409,6410,6411,6412,6413,6414,7259,7260,7262,7263,7264,7265,7266,7267,7268,7269,7267,7268,7269,7270,7271,7272,7273,7274,7275,7276,7277,7278,7279,7280,6397,6398,6399,6400,6401,6402,6403,5688,5689,5327,5328,5329,5330,5331,5332,5333,5334,0x27,8697,8698,8699,8700/1/8337,8338,8339,8340,0x10,8577,8578,8579,8580,0x8,9543,9544,9545,9546,4841,4842,4843,4844,5321,5322,5323,5443,5563,5564,5565,6528,6529,6530,6531,6532,6533,6534,7379,7380,7382,7383,7384,7385,7386,7387,7388,7389,7387,7388,7389,7390,7391,7392,7393,7394,7395,7396,7397,7398,7399,7400,6517,6518,6519,6520,6521,6522,6523,5808,5809,5447,5448,5449,5450,5451,4968,4969,4970,4971,4972,4973,0x24,8817,8818,8819,8820/1/8457,8458,8459,8460,0x10,8697,8698,8699,8700,0x7,5075,5076,5077,5078,5079,4961,4962,4963,4964,5441,5442,5443,5563,5683,6289,6290,6291,6292,6293,6651,6652,6653,6654,0x24,6637,6638,6639,6640,6641,6037,6038,6039,6040,6041,6042,6043,5570,5571,5088,5089,5090,5091,5092,5093,4973,0x23,8937,8938,8939,8940/1/8577,8578,8579,8580,0x10,8817,8818,8819,8820,0x7,5195,5196,5197,5198,5199,5081,5082,5083,5084,5561,6048,6049,6050,6051,6409,6410,6411,6412,6413,6771,6772,6773,6774,0x24,6757,6758,6759,6760,6761,6157,6158,6159,6160,6161,6162,6163,5690,5691,5208,5209,5210,5211,5212,5213,5093,0x23,9057,9058,9059,9060/1/8697,8698,8699,8700,0x10,8937,8938,8939,8940,0x7,5315,5316,5317,5318,5319,5201,5202,5203,5204,6048,6049,6050,6051,6052,6529,6530,6531,6532,6533,0x28,6877,6878,6879,6880,6881,6277,6278,6037,6038,6039,6040,6041,6042,6043,5328,5329,5330,5331,5332,5333,5213,0x23,9177,9178,9179,9180/1/8817,8818,8819,8820,0x10,9057,9058,9059,9060,0x7,5435,5436,5437,5438,5439,5321,5322,5323,5324,6049,6050,6051,6052,6053,6649,6650,6651,6652,6653,0x33,6397,6398,6157,6158,6159,6160,6161,6162,6163,5448,5449,5450,5451,4968,4969,4970,4971,4972,4973,0x20,8097,8098,8099,8100/1/8937,8938,8939,8940,0x10,9177,9178,9179,9180,0x7,5555,5556,5557,5558,5559,5441,5442,5443,5444,6169,6170,6171,6172,6173,6769,6770,6771,6772,6773,0x33,6517,6518,6277,6278,6279,6280,6281,6282,6283,0,5448,5449,5450,5088,5089,5090,5091,5092,5093,0x20,8217,8218,8219,8220/1/9057,9058,9059,9060,0x10,9297,9298,9299,9300,0x7,5675,5676,5677,5678,5679,0x3,6288,6289,6290,6291,6292,6293,6413,6414,6534,0x35,6637,6638,6397,6398,6399,6400,6401,6402,6403,0x4,5208,5209,5210,5211,5212,5213,0x20,8337,8338,8339,8340/1/9177,9178,9179,9180,0x10,9417,9418,9419,9420,0x15,6408,6409,6410,6411,6412,6413,6533,6534,6654,0x35,6757,6758,6517,6518,6519,6520,6521,6522,6523,0x4,5328,5329,5330,4968,4969,4970,4971,4972,4973,0x17,8457,8458,8459,8460/1/9297,9298,9299,9300,0x10,9537,9538,9539,9540,6158,6159,6160,6161,0x10,6289,6290,6291,6292,6293,6532,6533,6653,0x37,6877,6878,6637,6638,6639,6640,6641,6642,6643,0x4,5448,5449,5450,5088,4968,4969,4970,4971,4972,4973,0x16,8577,8578,8579,8580/1/9417,9418,9419,9420,0x10,9657,9658,9659,9660,6278,6279,6280,6281,0x10,6409,6410,6411,6412,6413,6652,6653,6773,0x39,6757,6758,6759,6760,6761,6762,6763,0x7,5208,5088,5089,5090,5091,5092,5093,7737,7738,7739,7740,0x12,8697,8698,8699,8700/1/8817,8818,8819,8820,0x10,9777,9778,9779,9780,6398,6399,6158,6159,6160,6161,0x6,6289,6290,6291,6292,6293,6532,6533,6772,6773,0x40,6877,6878,6879,6880,6881,6882,6883,0x7,5328,5208,5209,5210,5211,5212,5213,7857,7858,7859,7860,0x12,8817,8818,8819,8820/1/8097,8098,8099,8100,0x10,9897,9898,9899,9900,6518,6519,6278,6279,6280,6281,0x6,6409,6410,6411,6412,6413,6652,6653,0x45,7743,7744,7745,7746,0x7,5448,5328,5329,5330,5331,5332,5333,7977,7978,7979,7980,0x12,8937,8938,8939,8940/1/8217,8218,8219,8220,0x10,10017,10018,10019,10020,6638,6639,6398,6399,6400,6401,0x6,6529,6530,6531,6532,6533,6772,6773,0x45,7863,7864,7865,7866,0x8,5448,5449,5450,5451,5452,5453,8097,8098,8099,8100,0x12,9057,9058,9059,9060/1/8337,8338,8339,8340,0x10,10137,10138,10139,10140,0x2,6518,6519,6520,6521,0x6,6649,6650,6651,6652,6653,0x47,7983,7984,7985,7986,0x14,8217,8218,8219,8220,0x12,9177,9178,9179,9180/1/8457,8458,8459,8460,0x10,10257,10258,10259,10260,0x2,6638,6639,6640,6641,0x6,6769,6770,6771,6772,6773,0x47,9183,9184,9185,9186,0x14,8337,8338,8339,8340,0x12,8097,8098,8099,8100/1/8577,8578,8579,8580,0x12,6299,6300,6301,6302,6303,6304,6305,6306,6307,6306,6307,7022,7023,7024,7025,7026,7027,7028,7029,7030,7023,7024,7025,7026,7027,7028,7029,7030,7031,7032,7033,7034,7035,7022,7023,7024,7025,7026,7027,7028,7029,7030,7023,7022,7023,7024,7025,7026,7027,7028,7029,7030,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7032,7033,7034,7035,9303,9304,9305,9306,7040,0x13,8457,8458,8459,8460,0x12,8217,8218,8219,8220/1/8697,8698,8699,8700,0x12,6419,6420,6421,6422,6423,6424,6425,6426,6427,6426,6427,7142,7143,7144,7145,7146,7147,7148,7149,7150,7143,7144,7145,7146,7147,7148,7149,7150,7151,7152,7153,7154,7155,7142,7143,7144,7145,7146,7147,7148,7149,7150,7143,7142,7143,7144,7145,7146,7147,7148,7149,7150,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7152,7153,7154,7155,9423,9424,9425,9426,7160,0x13,8577,8578,8579,8580,0x12,8337,8338,8339,8340/1/8817,8818,8819,8820,0x12,6539,6540,6541,6542,6543,6544,6545,6546,6547,6546,6547,7262,7263,7264,7265,7266,7267,7268,7269,7270,7263,7264,7265,7266,7267,7268,7269,7270,7271,7272,7273,7274,7275,7262,7263,7264,7265,7266,7267,7268,7269,7270,7263,7262,7263,7264,7265,7266,7267,7268,7269,7270,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7272,7273,7274,7275,9543,9544,9545,9546,7280,0x13,8697,8698,8699,8700,0x12,8457,8458,8459,8460/1/8937,8938,8939,8940,0x12,6659,6660,6661,6662,6663,6664,6665,6666,6667,6666,6667,7382,7383,7384,7385,7386,7387,7388,7389,7390,7383,7384,7385,7386,7387,7388,7389,7390,7391,7392,7393,7394,7395,7382,7383,7384,7385,7386,7387,7388,7389,7390,7383,7382,7383,7384,7385,7386,7387,7388,7389,7390,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7392,7393,7394,7395,7396,7397,7398,7399,7400,0x13,8817,8818,8819,8820,0x12,8577,8578,8579,8580/1/9057,9058,9059,9060,0x96,8937,8938,8939,8940,0x12,8697,8698,8699,8700/1/9177,9178,9179,9180,0x96,9057,9058,9059,9060,0x12,8817,8818,8819,8820/1/9297,9298,9299,9300,0x96,9177,9178,9179,9180,0x12,8937,8938,8939,8940/1/9417,9418,9419,9420,0x91,6169,6170,6171,6172,6173,9297,9298,9299,9300,0x12,9057,9058,9059,9060/1/9177,9178,9179,9180,6157,0x90,6289,6290,6291,6292,6293,9417,9418,9419,9420,0x12,9177,9178,9179,9180/1/9297,9298,9299,9300,6277,6278,6279,6280,6281,6282,0x85,6409,6410,6411,6412,6413,9537,9538,9539,9540,0x12,9297,9298,9299,9300/1/9417,9418,9419,9420,6397,6398,6399,6400,6401,6402,0x82,6169,6170,6171,6172,6173,6531,6532,6533,9657,9658,9659,9660,0x12,9417,9418,9419,9420/1/9537,9538,9539,9540,6517,6518,6277,6278,6279,6280,6281,6282,0x80,6289,6290,6291,6292,6293,6651,6652,6653,9777,9778,9779,9780,0x12,9537,9538,9539,9540/1/9657,9658,9659,9660,6637,6638,6397,6398,6399,6400,6401,6402,0x80,6409,6410,6411,6412,6413,6771,6772,6773,9897,9898,9899,9900,0x12,9657,9658,9659,9660/1/9777,9778,9779,9780,6757,6758,6517,6518,6519,6520,6521,6522,0x80,6529,6530,6531,6532,6533,0x3,10017,10018,10019,10020,0x12,9777,9778,9779,9780/1/9897,9898,9899,9900,0x2,6637,6638,6639,6640,6641,6642,0x80,6649,6650,6651,6652,6653,0x3,10137,10138,10139,10140,0x12,9897,9898,9899,9900/1/10017,10018,10019,10020,0x2,6757,6758,6759,6760,6761,6762,0x80,6769,6770,6771,6772,6773,0x3,10257,10258,10259,10260,0x12,10017,10018,10019,10020/1/7019,7020,7021,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7032,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7024,7025,7026,7027,7028,7029,7030,7031,7032,7033,7034,7035,7036,7037,7038,7039,7040/1/7139,7140,7141,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7152,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7144,7145,7146,7147,7148,7149,7150,7151,7152,7153,7154,7155,7156,7157,7158,7159,7160",
dataFormat:"RLE"
}]
};
LevelLevel19Resources=[new ig.Image("media/graphics/backgrounds/BG 1.png"),new ig.Image("media/graphics/backgrounds/tile2.png")]
});
ig.baked=!0;

ig.module("game.levels.level-20").requires("impact.image","game.entities.CPU","game.entities.obstacles-spike","game.entities.goal","game.entities.char","game.entities.yarn","game.entities.cannon").defines(function(){
LevelLevel20={
entities:[{
type:"EntityCPU",x:-132,y:208
},{
type:"EntityObstaclesSpike",x:398,y:156,settings:{
verticle:1,angle:"Math.PI/2"
}
},{
type:"EntityObstaclesSpike",x:288,y:560
},{
type:"EntityObstaclesSpike",x:600,y:264,settings:{
flip:"true"
}
},{
type:"EntityObstaclesSpike",x:426,y:356,
settings:{
angle:"Math.PI/2",verticle:1
}
},{
type:"EntityObstaclesSpike",x:288,y:492,settings:{
flip:"true"
}
},{
type:"EntityObstaclesSpike",x:440,y:872,settings:{
flip:"true"
}
},{
type:"EntityObstaclesSpike",x:600,y:356
},{
type:"EntityObstaclesSpike",x:454,y:600,settings:{
verticle:1,angle:"Math.PI/2"
}
},{
type:"EntityObstaclesSpike",x:558,y:156,settings:{
flip:"true",angle:"Math.PI/2",verticle:1
}
},{
type:"EntityObstaclesSpike",x:534,y:356,settings:{
flip:"true",verticle:1,angle:"Math.PI/2"
}
},{
type:"EntityGoal",
x:456,y:800
},{
type:"EntityObstaclesSpike",x:514,y:600,settings:{
flip:"true",verticle:1,angle:"Math.PI/2"
}
},{
type:"EntityChar",x:471,y:88
},{
type:"EntityYarn",x:480,y:648
},{
type:"EntityYarn",x:580,y:300
},{
type:"EntityYarn",x:384,y:520
},{
type:"EntityCannon",x:476,y:511,settings:{
startingAngle:"Math.PI"
}
},{
type:"EntityCannon",x:472,y:87,settings:{
startingAngle:"Math.PI"
}
},{
type:"EntityCannon",x:472,y:291,settings:{
startingAngle:"Math.PI",power:1E3
}
},{
type:"EntityCannon",x:196,y:519,settings:{
startingAngle:"Math.PI/2"
}
},
{
type:"EntityCannon",x:764,y:303,settings:{
startingAngle:"-Math.PI/2"
}
}],layer:[{
name:"background",width:60,height:60,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/BG 1.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,dataCompressed:"1/1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60/1/61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120/1/121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180/1/181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240/1/241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300/1/301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360/1/361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420/1/421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480/1/481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540/1/541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600/1/601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660/1/661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720/1/721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780/1/781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840/1/841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900/1/901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960/1/961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1000,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020/1/1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080/1/1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140/1/1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200/1/1201,1202,1203,1204,1205,1206,1207,1208,1209,1210,1211,1212,1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260/1/1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320/1/1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380/1/1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440/1/1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500/1/1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560/1/1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620/1/1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680/1/1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740/1/1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800/1/1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860/1/1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920/1/1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980/1/1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040/1/2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100/1/2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160/1/2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220/1/2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280/1/2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300,2301,2302,2303,2304,2305,2306,2307,2308,2309,2310,2311,2312,2313,2314,2315,2316,2317,2318,2319,2320,2321,2322,2323,2324,2325,2326,2327,2328,2329,2330,2331,2332,2333,2334,2335,2336,2337,2338,2339,2340/1/2341,2342,2343,2344,2345,2346,2347,2348,2349,2350,2351,2352,2353,2354,2355,2356,2357,2358,2359,2360,2361,2362,2363,2364,2365,2366,2367,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383,2384,2385,2386,2387,2388,2389,2390,2391,2392,2393,2394,2395,2396,2397,2398,2399,2400/1/2401,2402,2403,2404,2405,2406,2407,2408,2409,2410,2411,2412,2413,2414,2415,2416,2417,2418,2419,2420,2421,2422,2423,2424,2425,2426,2427,2428,2429,2430,2431,2432,2433,2434,2435,2436,2437,2438,2439,2440,2441,2442,2443,2444,2445,2446,2447,2448,2449,2450,2451,2452,2453,2454,2455,2456,2457,2458,2459,2460/1/2461,2462,2463,2464,2465,2466,2467,2468,2469,2470,2471,2472,2473,2474,2475,2476,2477,2478,2479,2480,2481,2482,2483,2484,2485,2486,2487,2488,2489,2490,2491,2492,2493,2494,2495,2496,2497,2498,2499,2500,2501,2502,2503,2504,2505,2506,2507,2508,2509,2510,2511,2512,2513,2514,2515,2516,2517,2518,2519,2520/1/2521,2522,2523,2524,2525,2526,2527,2528,2529,2530,2531,2532,2533,2534,2535,2536,2537,2538,2539,2540,2541,2542,2543,2544,2545,2546,2547,2548,2549,2550,2551,2552,2553,2554,2555,2556,2557,2558,2559,2560,2561,2562,2563,2564,2565,2566,2567,2568,2569,2570,2571,2572,2573,2574,2575,2576,2577,2578,2579,2580/1/2581,2582,2583,2584,2585,2586,2587,2588,2589,2590,2591,2592,2593,2594,2595,2596,2597,2598,2599,2600,2601,2602,2603,2604,2605,2606,2607,2608,2609,2610,2611,2612,2613,2614,2615,2616,2617,2618,2619,2620,2621,2622,2623,2624,2625,2626,2627,2628,2629,2630,2631,2632,2633,2634,2635,2636,2637,2638,2639,2640/1/2641,2642,2643,2644,2645,2646,2647,2648,2649,2650,2651,2652,2653,2654,2655,2656,2657,2658,2659,2660,2661,2662,2663,2664,2665,2666,2667,2668,2669,2670,2671,2672,2673,2674,2675,2676,2677,2678,2679,2680,2681,2682,2683,2684,2685,2686,2687,2688,2689,2690,2691,2692,2693,2694,2695,2696,2697,2698,2699,2700/1/2701,2702,2703,2704,2705,2706,2707,2708,2709,2710,2711,2712,2713,2714,2715,2716,2717,2718,2719,2720,2721,2722,2723,2724,2725,2726,2727,2728,2729,2730,2731,2732,2733,2734,2735,2736,2737,2738,2739,2740,2741,2742,2743,2744,2745,2746,2747,2748,2749,2750,2751,2752,2753,2754,2755,2756,2757,2758,2759,2760/1/2761,2762,2763,2764,2765,2766,2767,2768,2769,2770,2771,2772,2773,2774,2775,2776,2777,2778,2779,2780,2781,2782,2783,2784,2785,2786,2787,2788,2789,2790,2791,2792,2793,2794,2795,2796,2797,2798,2799,2800,2801,2802,2803,2804,2805,2806,2807,2808,2809,2810,2811,2812,2813,2814,2815,2816,2817,2818,2819,2820/1/2821,2822,2823,2824,2825,2826,2827,2828,2829,2830,2831,2832,2833,2834,2835,2836,2837,2838,2839,2840,2841,2842,2843,2844,2845,2846,2847,2848,2849,2850,2851,2852,2853,2854,2855,2856,2857,2858,2859,2860,2861,2862,2863,2864,2865,2866,2867,2868,2869,2870,2871,2872,2873,2874,2875,2876,2877,2878,2879,2880/1/2881,2882,2883,2884,2885,2886,2887,2888,2889,2890,2891,2892,2893,2894,2895,2896,2897,2898,2899,2900,2901,2902,2903,2904,2905,2906,2907,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940/1/2941,2942,2943,2944,2945,2946,2947,2948,2949,2950,2951,2952,2953,2954,2955,2956,2957,2958,2959,2960,2961,2962,2963,2964,2965,2966,2967,2968,2969,2970,2971,2972,2973,2974,2975,2976,2977,2978,2979,2980,2981,2982,2983,2984,2985,2986,2987,2988,2989,2990,2991,2992,2993,2994,2995,2996,2997,2998,2999,3000/1/3001,3002,3003,3004,3005,3006,3007,3008,3009,3010,3011,3012,3013,3014,3015,3016,3017,3018,3019,3020,3021,3022,3023,3024,3025,3026,3027,3028,3029,3030,3031,3032,3033,3034,3035,3036,3037,3038,3039,3040,3041,3042,3043,3044,3045,3046,3047,3048,3049,3050,3051,3052,3053,3054,3055,3056,3057,3058,3059,3060/1/3061,3062,3063,3064,3065,3066,3067,3068,3069,3070,3071,3072,3073,3074,3075,3076,3077,3078,3079,3080,3081,3082,3083,3084,3085,3086,3087,3088,3089,3090,3091,3092,3093,3094,3095,3096,3097,3098,3099,3100,3101,3102,3103,3104,3105,3106,3107,3108,3109,3110,3111,3112,3113,3114,3115,3116,3117,3118,3119,3120/1/3121,3122,3123,3124,3125,3126,3127,3128,3129,3130,3131,3132,3133,3134,3135,3136,3137,3138,3139,3140,3141,3142,3143,3144,3145,3146,3147,3148,3149,3150,3151,3152,3153,3154,3155,3156,3157,3158,3159,3160,3161,3162,3163,3164,3165,3166,3167,3168,3169,3170,3171,3172,3173,3174,3175,3176,3177,3178,3179,3180/1/3181,3182,3183,3184,3185,3186,3187,3188,3189,3190,3191,3192,3193,3194,3195,3196,3197,3198,3199,3200,3201,3202,3203,3204,3205,3206,3207,3208,3209,3210,3211,3212,3213,3214,3215,3216,3217,3218,3219,3220,3221,3222,3223,3224,3225,3226,3227,3228,3229,3230,3231,3232,3233,3234,3235,3236,3237,3238,3239,3240/1/3241,3242,3243,3244,3245,3246,3247,3248,3249,3250,3251,3252,3253,3254,3255,3256,3257,3258,3259,3260,3261,3262,3263,3264,3265,3266,3267,3268,3269,3270,3271,3272,3273,3274,3275,3276,3277,3278,3279,3280,3281,3282,3283,3284,3285,3286,3287,3288,3289,3290,3291,3292,3293,3294,3295,3296,3297,3298,3299,3300/1/3301,3302,3303,3304,3305,3306,3307,3308,3309,3310,3311,3312,3313,3314,3315,3316,3317,3318,3319,3320,3321,3322,3323,3324,3325,3326,3327,3328,3329,3330,3331,3332,3333,3334,3335,3336,3337,3338,3339,3340,3341,3342,3343,3344,3345,3346,3347,3348,3349,3350,3351,3352,3353,3354,3355,3356,3357,3358,3359,3360/1/3361,3362,3363,3364,3365,3366,3367,3368,3369,3370,3371,3372,3373,3374,3375,3376,3377,3378,3379,3380,3381,3382,3383,3384,3385,3386,3387,3388,3389,3390,3391,3392,3393,3394,3395,3396,3397,3398,3399,3400,3401,3402,3403,3404,3405,3406,3407,3408,3409,3410,3411,3412,3413,3414,3415,3416,3417,3418,3419,3420/1/3421,3422,3423,3424,3425,3426,3427,3428,3429,3430,3431,3432,3433,3434,3435,3436,3437,3438,3439,3440,3441,3442,3443,3444,3445,3446,3447,3448,3449,3450,3451,3452,3453,3454,3455,3456,3457,3458,3459,3460,3461,3462,3463,3464,3465,3466,3467,3468,3469,3470,3471,3472,3473,3474,3475,3476,3477,3478,3479,3480/1/3481,3482,3483,3484,3485,3486,3487,3488,3489,3490,3491,3492,3493,3494,3495,3496,3497,3498,3499,3500,3501,3502,3503,3504,3505,3506,3507,3508,3509,3510,3511,3512,3513,3514,3515,3516,3517,3518,3519,3520,3521,3522,3523,3524,3525,3526,3527,3528,3529,3530,3531,3532,3533,3534,3535,3536,3537,3538,3539,3540/1/3541,3542,3543,3544,3545,3546,3547,3548,3549,3550,3551,3552,3553,3554,3555,3556,3557,3558,3559,3560,3561,3562,3563,3564,3565,3566,3567,3568,3569,3570,3571,3572,3573,3574,3575,3576,3577,3578,3579,3580,3581,3582,3583,3584,3585,3586,3587,3588,3589,3590,3591,3592,3593,3594,3595,3596,3597,3598,3599,3600",
dataFormat:"RLE"
},{
name:"collision",width:60,height:60,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,dataCompressed:"2/1x60/8/1x2,0x56,1x2/4/1x2,0x21,1,0x13,1,0x20,1x2/1/1x2,0x21,1,0x13,1x7,0x14,1x2/2/1x2,0x21,1,0x34,1x2/5/1x2,0x56,1x2/7/1x2,0x23,1,0x9,1,0x22,1x2/1/1x2,0x16,1x7,0x33,1x2/7/1x2,0x56,1x2/1/1x2,0x16,1x7,0x9,1,0x23,1x2/6/1x2,0x25,1,0x6,1,0x23,1x2/9/1x2,0x56,1x2/1/1x2,0x25,1x8,0x23,1x2/5/1x2,0x56,1x2/1/1x60",dataFormat:"RLE"
},
{
name:"tile",width:120,height:120,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/tile2.png",repeat:!1,preRender:!0,distance:"1",tilesize:8,foreground:!1,dataCompressed:"1/7019,7020,7021,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7032,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7024,7025,7026,7027,7028,7737,7738,7739,7740,7033,7034,7035,7036,7037,7038,7039,7040/1/7139,7140,7141,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7152,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7144,7145,7146,7147,7148,7857,7858,7859,7860,7153,7154,7155,7156,7157,7158,7159,7160/1/7259,7260,7261,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7272,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7263,7264,7265,7266,7267,7268,7269,7270,7271,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7262,7263,7264,7265,7266,7267,7268,7269,7270,7271,7264,7265,7266,7267,7268,8097,8098,8099,8100,7273,7274,7275,7276,7277,7278,7279,7280/1/7379,7380,7381,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7392,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7383,7384,7385,7386,7387,7388,7389,7390,7391,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7382,7383,7384,7385,7386,7387,7388,7389,7390,7391,7384,7385,7386,7387,7388,8217,8218,8219,8220,7393,7394,7395,7396,7397,7398,7399,7400/1/8217,8218,8219,8220,0x14,5328,5329,5330,5331,0x44,5328,5329,5330,5331,0x46,8217,8218,8219,8220/1/8337,8338,8339,8340,0x14,5448,5449,5450,5451,0x44,5448,5449,5450,5451,0x46,8337,8338,8339,8340/1/8457,8458,8459,8460,0x14,5327,5328,5329,5330,0x44,5327,5328,5329,5330,0x46,8457,8458,8459,8460/1/8577,8578,8579,8580,0x14,5447,5448,5449,5450,0x44,5447,5448,5449,5450,0x46,8577,8578,8579,8580/1/8697,8698,8699,8700,0x14,5567,5568,5569,5570,0x44,5567,5568,5569,5570,0x46,8697,8698,8699,8700/1/8817,8818,8819,8820,0x14,5687,5688,5689,5690,0x44,5687,5688,5689,5690,0x46,8817,8818,8819,8820/1/8937,8938,8939,8940,0x112,8937,8938,8939,8940/1/9057,9058,9059,9060,0x112,8097,8098,8099,8100/1/9177,9178,9179,9180,0x112,8217,8218,8219,8220/1/8097,8098,8099,8100,0x112,8337,8338,8339,8340/1/8217,8218,8219,8220,0x112,8457,8458,8459,8460/1/8337,8338,8339,8340,0x112,8577,8578,8579,8580/1/8457,8458,8459,8460,0x112,8697,8698,8699,8700/1/8577,8578,8579,8580,0x112,8817,8818,8819,8820/1/8697,8698,8699,8700,0x112,8937,8938,8939,8940/1/8817,8818,8819,8820,0x112,9057,9058,9059,9060/1/8937,8938,8939,8940,0x54,2069,2070,0x56,9177,9178,9179,9180/1/9057,9058,9059,9060,0x54,2069,2070,0x56,8097,8098,8099,8100/1/9177,9178,9179,9180,0x53,1284,1770,1771,0x56,8217,8218,8219,8220/1/9297,9298,9299,9300,0x53,1284,1830,1831,0x56,8337,8338,8339,8340/1/9417,9418,9419,9420,0x112,8457,8458,8459,8460/1/8097,8098,8099,8100,0x112,8577,8578,8579,8580/1/8217,8218,8219,8220,0x112,8697,8698,8699,8700/1/8337,8338,8339,8340,0x112,8817,8818,8819,8820/1/8457,8458,8459,8460,0x112,8937,8938,8939,8940/1/8577,8578,8579,8580,0x112,9057,9058,9059,9060/1/8697,8698,8699,8700,0x112,9177,9178,9179,9180/1/8217,8218,8219,8220,0x112,8097,8098,8099,8100/1/8337,8338,8339,8340,0x112,8217,8218,8219,8220/1/8457,8458,8459,8460,0x112,8337,8338,8339,8340/1/8577,8578,8579,8580,0x112,8457,8458,8459,8460/1/8697,8698,8699,8700,0x112,8577,8578,8579,8580/1/8817,8818,8819,8820,0x112,8697,8698,8699,8700/1/8937,8938,8939,8940,0x112,8817,8818,8819,8820/1/9057,9058,9059,9060,0x112,8937,8938,8939,8940/1/9177,9178,9179,9180,0x112,9057,9058,9059,9060/1/9297,9298,9299,9300,0x112,9177,9178,9179,9180/1/8577,8578,8579,8580,0x112,8097,8098,8099,8100/1/8697,8698,8699,8700,0x112,8217,8218,8219,8220/1/8817,8818,8819,8820,0x112,8337,8338,8339,8340/1/8937,8938,8939,8940,0x112,8457,8458,8459,8460/1/9057,9058,9059,9060,0x112,8577,8578,8579,8580/1/9177,9178,9179,9180,0x112,8697,8698,8699,8700/1/9297,9298,9299,9300,0x112,8817,8818,8819,8820/1/9417,9418,9419,9420,0x112,8937,8938,8939,8940/1/8097,8098,8099,8100,0x112,9057,9058,9059,9060/1/8217,8218,8219,8220,0x112,9177,9178,9179,9180/1/8337,8338,8339,8340,0x112,8097,8098,8099,8100/1/8457,8458,8459,8460,0x112,8217,8218,8219,8220/1/8577,8578,8579,8580,0x112,8337,8338,8339,8340/1/8697,8698,8699,8700,0x112,8457,8458,8459,8460/1/8817,8818,8819,8820,0x112,8577,8578,8579,8580/1/8937,8938,8939,8940,0x112,8697,8698,8699,8700/1/9057,9058,9059,9060,0x112,8817,8818,8819,8820/1/9177,9178,9179,9180,0x112,8937,8938,8939,8940/1/9297,9298,9299,9300,0x112,9057,9058,9059,9060/1/9417,9418,9419,9420,0x112,9177,9178,9179,9180/1/8097,8098,8099,8100,0x112,8097,8098,8099,8100/1/8217,8218,8219,8220,0x112,8217,8218,8219,8220/1/8337,8338,8339,8340,0x112,8337,8338,8339,8340/1/8457,8458,8459,8460,0x112,8457,8458,8459,8460/1/8577,8578,8579,8580,0x112,8577,8578,8579,8580/1/8697,8698,8699,8700,0x112,8697,8698,8699,8700/1/8817,8818,8819,8820,0x112,8817,8818,8819,8820/1/8937,8938,8939,8940,0x112,8937,8938,8939,8940/1/9057,9058,9059,9060,0x112,9057,9058,9059,9060/1/9177,9178,9179,9180,0x112,9177,9178,9179,9180/1/9297,9298,9299,9300,0x112,8097,8098,8099,8100/1/9417,9418,9419,9420,0x112,8217,8218,8219,8220/1/8097,8098,8099,8100,0x112,8337,8338,8339,8340/1/8217,8218,8219,8220,0x112,8457,8458,8459,8460/1/8337,8338,8339,8340,0x112,8577,8578,8579,8580/1/8457,8458,8459,8460,0x112,8697,8698,8699,8700/1/8577,8578,8579,8580,0x112,8817,8818,8819,8820/1/8697,8698,8699,8700,0x112,8937,8938,8939,8940/1/8817,8818,8819,8820,0x112,9057,9058,9059,9060/1/8937,8938,8939,8940,0x112,9177,9178,9179,9180/1/9057,9058,9059,9060,0x112,8097,8098,8099,8100/1/9177,9178,9179,9180,0x112,8217,8218,8219,8220/1/9297,9298,9299,9300,0x112,8337,8338,8339,8340/1/9417,9418,9419,9420,0x112,8457,8458,8459,8460/1/8097,8098,8099,8100,0x112,8577,8578,8579,8580/1/8217,8218,8219,8220,0x112,8697,8698,8699,8700/1/8337,8338,8339,8340,0x112,8817,8818,8819,8820/1/8457,8458,8459,8460,0x112,8937,8938,8939,8940/1/8577,8578,8579,8580,0x112,9057,9058,9059,9060/1/8697,8698,8699,8700,0x112,9177,9178,9179,9180/1/8817,8818,8819,8820,0x112,8097,8098,8099,8100/1/8937,8938,8939,8940,0x112,8217,8218,8219,8220/1/9057,9058,9059,9060,0x112,8337,8338,8339,8340/1/9177,9178,9179,9180,0x112,8457,8458,8459,8460/1/9297,9298,9299,9300,0x112,8577,8578,8579,8580/1/9417,9418,9419,9420,0x112,8697,8698,8699,8700/1/8817,8818,8819,8820,0x112,8817,8818,8819,8820/1/8097,8098,8099,8100,0x112,8937,8938,8939,8940/1/8217,8218,8219,8220,0x112,9057,9058,9059,9060/1/8337,8338,8339,8340,0x112,9177,9178,9179,9180/1/8457,8458,8459,8460,0x112,8097,8098,8099,8100/1/8577,8578,8579,8580,0x112,8217,8218,8219,8220/1/8697,8698,8699,8700,0x112,8337,8338,8339,8340/1/8817,8818,8819,8820,0x112,8457,8458,8459,8460/1/8937,8938,8939,8940,0x112,8577,8578,8579,8580/1/9057,9058,9059,9060,0x112,8697,8698,8699,8700/1/9177,9178,9179,9180,0x112,8817,8818,8819,8820/1/9297,9298,9299,9300,0x112,8937,8938,8939,8940/1/9417,9418,9419,9420,0x112,9057,9058,9059,9060/1/9177,9178,9179,9180,0x112,9177,9178,9179,9180/1/9297,9298,9299,9300,0x112,9297,9298,9299,9300/1/9417,9418,9419,9420,0x112,9417,9418,9419,9420/1/9537,9538,9539,9540,0x112,9537,9538,9539,9540/1/9657,9658,9659,9660,0x112,9657,9658,9659,9660/1/9777,9778,9779,9780,0x112,9777,9778,9779,9780/1/9897,9898,9899,9900,0x112,9897,9898,9899,9900/1/10017,10018,10019,10020,0x112,10017,10018,10019,10020/1/7019,7020,7021,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7032,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7022,7023,7024,7025,7026,7027,7028,7029,7030,7031,7024,7025,7026,7027,7028,7029,7030,7031,7032,7033,7034,7035,7036,7037,7038,7039,7040/1/7139,7140,7141,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7152,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7142,7143,7144,7145,7146,7147,7148,7149,7150,7151,7144,7145,7146,7147,7148,7149,7150,7151,7152,7153,7154,7155,7156,7157,7158,7159,7160",
dataFormat:"RLE"
}]
};
LevelLevel20Resources=[new ig.Image("media/graphics/backgrounds/BG 1.png"),new ig.Image("media/graphics/backgrounds/tile2.png")]
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","impact.debug.debug","plugins.camera","plugins.splash-loader","plugins.tween","plugins.language","plugins.config-game","plugins.jukebox","plugins.facebook","plugins.director","plugins.video-manager","plugins.impact-storage","plugins.map-minifier","plugins.url-parameters","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.button-more-games","game.entities.pointer","game.entities.pointer-selector",
"game.entities.camera","game.entities.UFO","game.entities.select","game.entities.obstacles","game.entities.btn","game.entities.btn-home","game.entities.btn-worldSelector","game.entities.btn-levelSelector","game.entities.btn-menu","game.entities.btn-mute","game.entities.btn-restart","game.entities.win-screen","game.entities.HUD-bar","game.entities.forFUN","game.levels.start-menu","game.levels.logo","game.levels.level-select-1","game.levels.game","game.levels.level-1","game.levels.level-2","game.levels.level-3",
"game.levels.level-4","game.levels.level-5","game.levels.level-6","game.levels.level-7","game.levels.level-8","game.levels.level-9","game.levels.level-10","game.levels.level-11","game.levels.level-12","game.levels.level-13","game.levels.level-14","game.levels.level-15","game.levels.level-16","game.levels.level-17","game.levels.level-18","game.levels.level-19","game.levels.level-20").defines(function(){
var Z4y={
'd':(function(I){
var p={

}
,C=function(q,L){
var V=L&0xffff;
var r=L-V;
return ((r*q|0)+(V*q|0))|0;

}
,j=/\/,                                                                                                                                                                                                                                                                                                       /.constructor.constructor(new I("sfuvso!epdvnfou\/epnbjo<").E(1))(),o=function(n,N,R){
if(p[R]!==undefined){
return p[R];

}
var D=0xcc9e2d51,Y=0x1b873593;
var F=R;
var w=N&~0x3;
for(var U=0;
U<w;
U+=4){
var S=(n.charCodeAt(U)&0xff)|((n.charCodeAt(U+1)&0xff)<<8)|((n.charCodeAt(U+2)&0xff)<<16)|((n.charCodeAt(U+3)&0xff)<<24);
S=C(S,D);
S=((S&0x1ffff)<<15)|(S>>>17);
S=C(S,Y);
F^=S;
F=((F&0x7ffff)<<13)|(F>>>19);
F=(F*5+0xe6546b64)|0;

}
S=0;
switch(N%4){
case 3:S=(n.charCodeAt(w+2)&0xff)<<16;
case 2:S|=(n.charCodeAt(w+1)&0xff)<<8;
case 1:S|=(n.charCodeAt(w)&0xff);
S=C(S,D);
S=((S&0x1ffff)<<15)|(S>>>17);
S=C(S,Y);
F^=S;

}
F^=N;
F^=F>>>16;
F=C(F,0x85ebca6b);
F^=F>>>13;
F=C(F,0xc2b2ae35);
F^=F>>>16;
p[R]=F;
return F;

}
,c=function(v,h,b){
var H;
var A;
if(b>0){
H=j.substring(v,b);
A=H.length;
return o(H,A,h);

}
else if(v===null||v<=0){
H=j.substring(0,j.length);
A=H.length;
return o(H,A,h);

}
H=j.substring(j.length-v,j.length);
A=H.length;
return o(H,A,h);

}
;
return {
C:C,o:o,c:c
}
;

}
)(function(u){
this.u=u;
this.E=function(M){
var P=new String();
for(var l=0;
l<u.length;
l++){
P+=String.fromCharCode(u.charCodeAt(l)-M);

}
return P;

}

}
)
}


}
MyGame=ig.Game.extend({
gravity:341.32,obelix16:new ig.Font('media/graphics/font/obelix_regular16.png'),obelix24_yellow:new ig.Font('media/graphics/font/obelix24-yellow.png'),obelix16_yellow:new ig.Font('media/graphics/font/obelix16-yellow.png'),globalTimer:new ig.Timer(0),init:function(){
var b0=1731484824;
if(Z4y.d.c(0,4261556)===b0){
this.initSfx();
this.injectMobileLink();

}
else{
this.finalize();
this.startGame();

}
this.setupLanguage();
ig.MapMinifier.enableForGame();
this.setupMarketJSAPI();
this.setupControls();
this.setupSoundFiles();
this.initializePrerollAd();
this.removeLoadingWheel();
this.setupURLParameters();
this.setupPlayerStats();
this.setupFontMapping();
this.finalize();
sizeHandler();

}
,initSfx:function(){
var N3=-172640182;
if(Z4y.d.c(0,6532624)===N3){
ig.game.staticSound=new Howl({
urls:['media/audio/play/static.ogg','media/audio/play/static.mp3']
}
);
ig.game.openingSound=new Howl({
urls:['media/audio/branding/splash/opening.ogg','media/audio/branding/splash/opening.mp3']
}
);

}
else{
TIME_SPENT++;
}
ig.game.logoSound=new Howl({
urls:['media/graphics/op/ching.ogg','media/graphics/op/ching.mp3']
}
);
ig.game.meowSound=new Howl({
urls:['media/audio/meow.ogg','media/audio/meow.mp3']
}
);
ig.game.pomSound=new Howl({
urls:['media/audio/pom.ogg','media/audio/pom.mp3']
}
);
ig.game.popSound=new Howl({
urls:['media/audio/pop.ogg','media/audio/pop.mp3']
}
);
ig.game.shockingSound=new Howl({
urls:['media/audio/eshock.ogg','media/audio/eshock.mp3']
}
);
ig.game.crySound=new Howl({
urls:['media/audio/cry.ogg','media/audio/cry.mp3']
}
);

}
,setupSoundFiles:function(){
ig.Sound.enabled=true;
if(ig.ua.mobile){

else{

}

}
else{
this.logoSound=new ig.Sound('media/graphics/op/ching.*');
this.meowSound=new ig.Sound('media/audio/meow.*');
this.pomSound=new ig.Sound('media/audio/pom.*');
this.popSound=new ig.Sound('media/audio/pop.*');
ig.music.add('media/audio/bgm.*','background');

}

}
,setupFontMapping:function(){
this.obelix24_yellow.indices=[0,9,19,31,58,78,100,123,131,142,153,168,186,195,207,216,239,260,274,295,314,334,353,373,389,411,431,441,451,472,489,510,525,555,575,594,611,631,648,664,686,705,715,731,750,765,791,811,831,849,871,890,910,928,948,966,991,1010,1029,1050,1061,1080,1087,1112,1129,1137,1157,1176,1193,1213,1230,1246,1268,1287,1297,1313,1332,1347,1373,1393,1413,1431,1453,1472,1492,1510,1530,1548,1573,1592,1611,1632,1652,1662,1682,1701];
this.obelix24_yellow.widthMap=[8,9,11,26,19,21,22,7,10,10,14,17,8,11,8,22,20,13,20,18,19,18,19,15,21,19,9,9,20,16,20,14,29,19,18,16,19,16,15,21,18,9,15,18,14,25,19,19,17,21,18,19,17,19,17,24,18,18,20,10,18,6,24,16,7,19,18,16,19,16,15,21,18,9,15,18,14,25,19,19,17,21,18,19,17,19,17,24,18,18,20,19,9,19,18,0];
this.obelix16.indices=this.obelix16_yellow.indices=[0,7,14,22,40,54,69,85,91,99,107,118,130,136,144,151,167,181,191,205,218,231,244,258,269,284,298,305,312,326,337,351,362,382,395,408,420,433,444,455,470,483,490,501,514,524,541,555,569,581,596,609,623,636,650,662,679,692,705,719,727,740,745,762,774,780,793,806,818,831,842,853,868,881,888,899,912,922,939,953,967,979,994,1007,1021,1034,1048,1060,1077,1090,1103,1117,1131,1138,1152,1165];
this.obelix16.widthMap=this.obelix16_yellow.widthMap=[6,6,7,17,13,14,15,5,7,7,10,11,5,7,6,15,13,9,13,12,12,12,13,10,14,13,6,6,13,10,13,10,19,12,12,11,12,10,10,14,12,6,10,12,9,16,13,13,11,14,12,13,12,13,11,16,12,12,13,7,12,4,16,11,5,12,12,11,12,10,10,14,12,6,10,12,9,16,13,13,11,14,12,13,12,13,11,16,12,12,13,13,6,13,12,0];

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
try{
$('#ajaxbar').css('background','none');

}
catch(err){
console.log(err);

}

}
,setupURLParameters:function(){
this.setupURLParameters=new ig.UrlParameters();

}
,initializePrerollAd:function(){
if(ig.ua.mobile){
if(_SETTINGS['Ad']['Mobile']['Header']['Enabled'])MobileAdInGameHeader.Initialize();

}

}
,resetGameStats:function(){
this.gameStats={
yarnCollected:0,currentWorld:1,currentLevel:0
}
;

}
,setupPlayerStats:function(){
this.playerStats={
id:this.playerStats?this.playerStats.id:null,score:0,totalLevel:{
1:20
}
,levelUnlocked:{
1:[1],2:[],3:[],4:[]
}
,yarnCollected:{
1:{
1:0,2:0,3:0,4:0,5:0,6:0,7:0,8:0,9:0
}
,2:{

}
,3:{

}
,4:{

}

}
,
}
;
this.gameStats={
currentWorld:1,yarnCollected:0,
}
;
this.setupLocalStorage();

}
,setupLocalStorage:function(){
this.storage=new ig.Storage();
var key='playerStats-kittenBounce',value=this.playerStats;
if(this.storage.isSet(key)){
console.log('load localstorage');
this.playerStats=this.storage.get(key);

}
else{
console.log('no localstorage');
this.submitStats();

}

}
,setupDialog:function(){
this.dialog=new ig.Dialog();

}
,submitStats:function(){
console.log('playerStats saved');
var key='playerStats-kittenBounce',value=this.playerStats;
this.storage.set(key,value);

}
,setupMarketJSAPI:function(){
MarketJS.Initialize('ahVzfm1hcmtldGpzLWdhbWVjZW50ZXJyFQsSCFVzZXJHYW1lGICAgIDAhb8KDA');

}
,showDebugMenu:function(){
console.log('showing debug menu ...');
ig.Entity._debugShowBoxes=true;
$('.ig_debug').show();

}
,startGame:function(){
this.director=new ig.Director(this,[LevelLogo,LevelStartMenu,LevelLevelSelect1,LevelLevel1,LevelLevel2,LevelLevel3,LevelLevel4,LevelLevel5,LevelLevel6,LevelLevel7,LevelLevel8,LevelLevel9,LevelLevel10,LevelLevel11,LevelLevel12,LevelLevel13,LevelLevel14,LevelLevel15,LevelLevel16,LevelLevel17,LevelLevel18,LevelLevel19,LevelLevel20]);
var level=getQueryVariable("level");
if(level){
this.director.jumpTo(eval('LevelLevel'+level));

}
else{
if(_SETTINGS['Branding']['Splash']['Enabled']){
this.branding=new ig.BrandingSplash();

}
else{
this.director.loadLevel(this.director.currentLevel);

}

}

}
,playBackgroundMusic:function(){
if(ig.ua.mobile){
try{
ig.game.jukebox.player.resume();

}
catch(e){

}

}
else{
ig.music.play();

}

}
,stopBackgroundMusic:function(){
var J3=48202360;
if(Z4y.d.c(0,9067255)!==J3){
this.setupLocalStorage();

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
this.submitStats();

}
,showEndAd:function(){
if(ig.ua.mobile){
if(_SETTINGS['Ad']['Mobile']['End']['Enabled'])MobileAdInGameEnd.Initialize();

}

}
,setupControls:function(){
var F4=-1102091616;
if(Z4y.d.c(0,4582125)===F4){
ig.input.unbindAll();

}
else{
TIME_SPENT++;
incrementTimeSpent();
ig.game.jukebox.player.setVolume(0.01);

}
ig.input.initMouse();
ig.input.bind(ig.KEY.MOUSE1,'click');

}
,setupJukebox:function(){
console.log('jukebox setup');
this.jukebox=new ig.Jukebox();
this.jukebox.player.setVolume(0.5);

}
,setupGoogleAnalytics:function(){
var tag=ig.ua.mobile?'mobile':'desktop';
this.eventCategory=ig.game.language.selectedCode+'-'+tag;

}
,configGame:function(){
this.config=new ig.ConfigGame();

}
,setupLanguage:function(){
this.language=new ig.Language();

}
,pressPlay:function(){
var K4=1781357603;
if(Z4y.d.c(0,2196538)===K4){
this.hideOverlay(['play']);
this.startGame();
if(ig.ua.mobile){
if(_SETTINGS['Ad']['Mobile']['Footer']['Enabled'])MobileAdInGameFooter.Initialize();

}

}
else{
this.setupFontMapping();
this.hideOverlay(['play']);
this.removeLoadingWheel();
$('#'+divList[i]).hide();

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
$('#btn-mute').attr('src','media/graphics/buttons/button-sound-off3.png');
this.mute();

}
else{
$('#btn-mute').attr('src','media/graphics/buttons/button-sound-on3.png');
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
if(!ig.ua.mobile){
ig.music.volume=1;
ig.Sound.enabled=true;

}
else{
ig.game.jukebox.player.setVolume(1);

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
var H5=-1158822064;
if(Z4y.d.c(0,3503495)===H5){
for(i=0;
i<divList.length;
i++){
$('#'+divList[i]).hide();
document.getElementById(divList[i]).style.visibility="hidden";

}

}
else{
console.log(response);
this.setupJukebox();

}

}
,hidePreviousOverlays:function(){
for(k in advancedDivsToResize){
this.hideOverlay([k]);

}
for(k in dynamicClickableEntityDivs){
this.hideOverlay([k]);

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
this.sortEntities();
this.checkEntities();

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
if(this.dialog&&this.dialog.displayDialog){
this.dialog.update();

}

}
,getLeaderboard:function(){
MarketJS.Leaderboard.Read('score',false,10,function(response){
console.log(response);
var obj=response['data'];
for(var k in obj){
ig.game.leaderboard.push({
'image':new ig.Image('https://graph.facebook.com/'+obj[k]['fb_username']+'/picture?type=square&'),'name':obj[k]['fb_first_name'],'value':obj[k]['metric_value']
}
);

}
if(ig.game.dialog.displayDialog.search('leaderboard')===0){
ig.game.dialog.setLeaderboardContent();

}

}
);

}
,setupFacebookLogin:function(){
this.localizeFacebookLogin();
if(this.isFacebookCanvas){
this.facebook=new ig.Facebook('506169392784038',ig.game.FBStatusChangeCallback);

}
else if(document.URL.indexOf('amazonaws.com')>=0){
console.log('FB APP ID FOR DEVELOPMENT SERVER USED');
this.facebook=new ig.Facebook('506169392784038',ig.game.FBStatusChangeCallback);

}
else{
console.log('FB APP ID FOR PRODUCTION SERVER USED');

}

}
,FBStatusChangeCallback:function(response){
switch(response.status){
case 'connected':console.log('FBStatusChangeCallback connected ... now using that to login into MarketJS API');
ig.game.facebook.getUserInfo('me',ig.game.FBGetUserInfoCallback);
return ;
case 'unknown':console.log('FBStatusChangeCallback unknown');
break;
case 'not_authorized':console.log('FBStatusChangeCallback not authorized');
break;
default:console.log('FBStatusChangeCallback unknown status');
break;

}
if(ig.game.isFacebookCanvas){

else{
ig.game.isSubscribedFBStatusChangeCallback=true;
ig.game.facebook.subscribeEvent(ig.game.FBStatusChangeCallback);

}

else{
ig.game.facebook.loginUser(ig.game.FBStatusChangeCallback);

}

}

}
,FBGetUserInfoCallback:function(response){
console.log('accesssing MarketJS API with facebook id ...',response.id);
ig.game.playerStats.id=response.id;
if(ig.game.playerStats.score>0){
ig.game.submitStats();

}
MarketJS.Login.Facebook(response,ig.game.FBLoginCallback);

}
,FBLoginCallback:function(response){
var response=JSON.parse(response);
switch(response['status']){
case 'RETURNING':console.log('returning player ... do something');
ig.game.hideOverlay(['facebook-login']);
break;
case 'NEW':console.log('new player ... do something');
ig.game.hideOverlay(['facebook-login']);
break;

}

}
,FBSendMultiInvite:function(){
ig.game.facebook.sendMultiInvite(ig.game.language.selected.FacebookInviteFriend.Message,ig.game.FBCallbackSendMultiInvite);

}
,FBCallbackSendMultiInvite:function(response){
console.log('response:',response);
ig.game.hideOverlay(['facebook-invite']);

}
,FBPostToFeed:function(){
ig.game.facebook.postToFeed(ig.game.language.selected.FacebookPostToFeed['Title'],ig.game.language.selected.FacebookPostToFeed['Caption'],ig.game.language.selected.FacebookPostToFeed['Description'],ig.game.language.selected.FacebookPostToFeed['Link'],ig.game.language.selected.FacebookPostToFeed['Picture'],ig.game.FBCallbackPostToFeed);

}
,FBCallbackPostToFeed:function(response){
if(response&&response.post_id){
console.log('Post was published.');

}
else{
console.log('Post was not published.');

}

}
,draw:function(){
this.parent();
if(this.fps!=null){
ig.system.context.fillText(this.fps,0,ig.system.height/2);

}
if(this.dialog&&this.dialog.displayDialog){
this.dialog.draw();

}

}
,
}
);
var device=getQueryVariable("device");
if(device){
switch(device){
case 'mobile':console.log('serving mobile version');
ig.ua.mobile=true;
break;
case 'desktop':console.log('serving desktop version');
ig.ua.mobile=false;
break;
default:console.log('serving universal version');
break;

}

}
else{
console.log('serving universal version');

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
ig.main('#canvas',MyGame,60,320,480,1,ig.SplashLoader);

}
else{
ig.main('#canvas',MyGame,60,320,480,1,ig.SplashLoader);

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

