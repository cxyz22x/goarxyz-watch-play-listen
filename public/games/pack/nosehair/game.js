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
function d(n,b,q){
if(q===c&&1===n.nodeType)if(q="data-"+b.replace(tc,"-$1").toLowerCase(),q=n.getAttribute(q),"string"==typeof q){
try{
q="true"===q?!0:"false"===q?!1:"null"===q?null:+q+""===q?+q:uc.test(q)?e.parseJSON(q):q
}catch(oa){

}e.data(n,b,q)
}else q=c;
return q
}function f(n){
for(var b in n)if(!("data"===b&&e.isEmptyObject(n[b]))&&"toJSON"!==b)return!1;
return!0
}function g(){
return!1
}function j(){
return!0
}function l(n){
return!n||!n.parentNode||11===n.parentNode.nodeType
}function r(n,
b){
do n=n[b];
while(n&&1!==n.nodeType);
return n
}function p(n,b,q){
b=b||0;
if(e.isFunction(b))return e.grep(n,function(n,c){
return!!b.call(n,c,n)===q
});
if(b.nodeType)return e.grep(n,function(n){
return n===b===q
});
if("string"==typeof b){
var c=e.grep(n,function(n){
return 1===n.nodeType
});
if(wc.test(b))return e.filter(b,c,!q);
b=e.filter(b,c)
}return e.grep(n,function(n){
return 0<=e.inArray(n,b)===q
})
}function s(n){
var b=sb.split("|");
n=n.createDocumentFragment();
if(n.createElement)for(;
b.length;
)n.createElement(b.pop());

return n
}function x(n,b){
if(1===b.nodeType&&e.hasData(n)){
var q,c,d;
c=e._data(n);
var g=e._data(b,c),v=c.events;
if(v)for(q in delete g.handle,g.events={

},v){
c=0;
for(d=v[q].length;
c<d;
c++)e.event.add(b,q,v[q][c])
}g.data&&(g.data=e.extend({

},g.data))
}
}function t(n,b){
var q;
1===b.nodeType&&(b.clearAttributes&&b.clearAttributes(),b.mergeAttributes&&b.mergeAttributes(n),q=b.nodeName.toLowerCase(),"object"===q?(b.parentNode&&(b.outerHTML=n.outerHTML),e.support.html5Clone&&n.innerHTML&&!e.trim(b.innerHTML)&&
(b.innerHTML=n.innerHTML)):"input"===q&&tb.test(n.type)?(b.defaultChecked=b.checked=n.checked,b.value!==n.value&&(b.value=n.value)):"option"===q?b.selected=n.defaultSelected:"input"===q||"textarea"===q?b.defaultValue=n.defaultValue:"script"===q&&b.text!==n.text&&(b.text=n.text),b.removeAttribute(e.expando))
}function u(n){
return"undefined"!=typeof n.getElementsByTagName?n.getElementsByTagName("*"):"undefined"!=typeof n.querySelectorAll?n.querySelectorAll("*"):[]
}function y(n){
tb.test(n.type)&&(n.defaultChecked=
n.checked)
}function K(n,b){
if(b in n)return b;
for(var q=b.charAt(0).toUpperCase()+b.slice(1),c=b,e=ub.length;
e--;
)if(b=ub[e]+q,b in n)return b;
return c
}function I(n,b){
return n=b||n,"none"===e.css(n,"display")||!e.contains(n.ownerDocument,n)
}function F(n,b){
for(var q,c,d=[],g=0,v=n.length;
g<v;
g++)q=n[g],q.style&&(d[g]=e._data(q,"olddisplay"),b?(!d[g]&&"none"===q.style.display&&(q.style.display=""),""===q.style.display&&I(q)&&(d[g]=e._data(q,"olddisplay",vb(q.nodeName)))):(c=N(q,"display"),!d[g]&&
"none"!==c&&e._data(q,"olddisplay",c)));
for(g=0;
g<v;
g++)if(q=n[g],q.style&&(!b||"none"===q.style.display||""===q.style.display))q.style.display=b?d[g]||"":"none";
return n
}function A(n,b,q){
return(n=xc.exec(b))?Math.max(0,n[1]-(q||0))+(n[2]||"px"):b
}function wb(n,b,q,c){
b=q===(c?"border":"content")?4:"width"===b?1:0;
for(var d=0;
4>b;
b+=2)"margin"===q&&(d+=e.css(n,q+ba[b],!0)),c?("content"===q&&(d-=parseFloat(N(n,"padding"+ba[b]))||0),"margin"!==q&&(d-=parseFloat(N(n,"border"+ba[b]+"Width"))||0)):(d+=
parseFloat(N(n,"padding"+ba[b]))||0,"padding"!==q&&(d+=parseFloat(N(n,"border"+ba[b]+"Width"))||0));
return d
}function xb(n,b,q){
var c="width"===b?n.offsetWidth:n.offsetHeight,d=!0,g=e.support.boxSizing&&"border-box"===e.css(n,"boxSizing");
if(0>=c||null==c){
c=N(n,b);
if(0>c||null==c)c=n.style[b];
if(ua.test(c))return c;
d=g&&(e.support.boxSizingReliable||c===n.style[b]);
c=parseFloat(c)||0
}return c+wb(n,b,q||(g?"border":"content"),d)+"px"
}function vb(n){
if(Ta[n])return Ta[n];
var b=e("<"+n+">").appendTo(z.body),
q=b.css("display");
b.remove();
if("none"===q||""===q){
ia=z.body.appendChild(ia||e.extend(z.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!ja||!ia.createElement)ja=(ia.contentWindow||ia.contentDocument).document,ja.write("<!doctype html><html><body>"),ja.close();
b=ja.body.appendChild(ja.createElement(n));
q=N(b,"display");
z.body.removeChild(ia)
}return Ta[n]=q,q
}function Ua(n,b,q,c){
var d;
if(e.isArray(b))e.each(b,function(b,m){
q||yc.test(n)?c(n,m):Ua(n+"["+("object"==typeof m?b:"")+"]",
m,q,c)
});
else if(!q&&"object"===e.type(b))for(d in b)Ua(n+"["+d+"]",b[d],q,c);
else c(n,b)
}function yb(n){
return function(b,q){
"string"!=typeof b&&(q=b,b="*");
var c,d,g=b.toLowerCase().split(ca),v=0,f=g.length;
if(e.isFunction(q))for(;
v<f;
v++)c=g[v],(d=/^\+/.test(c))&&(c=c.substr(1)||"*"),c=n[c]=n[c]||[],c[d?"unshift":"push"](q)
}
}function va(n,b,q,e,d,g){
d=d||b.dataTypes[0];
g=g||{

};
g[d]=!0;
var v;
d=n[d];
for(var f=0,j=d?d.length:0,p=n===Va;
f<j&&(p||!v);
f++)v=d[f](b,q,e),"string"==typeof v&&(!p||g[v]?
v=c:(b.dataTypes.unshift(v),v=va(n,b,q,e,v,g)));
return(p||!v)&&!g["*"]&&(v=va(n,b,q,e,"*",g)),v
}function zb(n,b){
var q,oa,d=e.ajaxSettings.flatOptions||{

};
for(q in b)b[q]!==c&&((d[q]?n:oa||(oa={

}))[q]=b[q]);
oa&&e.extend(!0,n,oa)
}function Ab(){
try{
return new b.XMLHttpRequest
}catch(n){

}
}function Bb(){
return setTimeout(function(){
wa=c
},0),wa=e.now()
}function Cb(n,b,q){
var c,d=0,g=xa.length,v=e.Deferred().always(function(){
delete f.elem
}),f=function(){
for(var b=wa||Bb(),b=Math.max(0,j.startTime+j.duration-
b),m=1-(b/j.duration||0),q=0,c=j.tweens.length;
q<c;
q++)j.tweens[q].run(m);
return v.notifyWith(n,[j,m,b]),1>m&&c?b:(v.resolveWith(n,[j]),!1)
},j=v.promise({
elem:n,props:e.extend({

},b),opts:e.extend(!0,{
specialEasing:{

}
},q),originalProperties:b,originalOptions:q,startTime:wa||Bb(),duration:q.duration,tweens:[],createTween:function(b,m){
var q=e.Tween(n,j.opts,b,m,j.opts.specialEasing[b]||j.opts.easing);
return j.tweens.push(q),q
},stop:function(b){
for(var m=0,q=b?j.tweens.length:0;
m<q;
m++)j.tweens[m].run(1);

return b?v.resolveWith(n,[j,b]):v.rejectWith(n,[j,b]),this
}
});
b=j.props;
q=j.opts.specialEasing;
var p,l,L,t;
for(c in b)if(p=e.camelCase(c),l=q[p],L=b[c],e.isArray(L)&&(l=L[1],L=b[c]=L[0]),c!==p&&(b[p]=L,delete b[c]),(t=e.cssHooks[p])&&"expand"in t)for(c in L=t.expand(L),delete b[p],L)c in b||(b[c]=L[c],q[c]=l);
else q[p]=l;
for(;
d<g;
d++)if(c=xa[d].call(j,n,b,j.opts))return c;
var s=j;
e.each(b,function(n,b){
for(var m=(pa[n]||[]).concat(pa["*"]),q=0,c=m.length;
q<c&&!m[q].call(s,n,b);
q++);

});
return e.isFunction(j.opts.start)&&
j.opts.start.call(n,j),e.fx.timer(e.extend(f,{
anim:j,queue:j.opts.queue,elem:n
})),j.progress(j.opts.progress).done(j.opts.done,j.opts.complete).fail(j.opts.fail).always(j.opts.always)
}function M(n,b,q,c,e){
return new M.prototype.init(n,b,q,c,e)
}function ya(n,b){
var q,c={
height:n
},e=0;
for(b=b?1:0;
4>e;
e+=2-b)q=ba[e],c["margin"+q]=c["padding"+q]=n;
return b&&(c.opacity=c.width=n),c
}function Db(n){
return e.isWindow(n)?n:9===n.nodeType?n.defaultView||n.parentWindow:!1
}var Eb,za,z=b.document,Ac=b.location,
Bc=b.navigator,Cc=b.jQuery,Dc=b.$,Fb=Array.prototype.push,X=Array.prototype.slice,Gb=Array.prototype.indexOf,Ec=Object.prototype.toString,Wa=Object.prototype.hasOwnProperty,Xa=String.prototype.trim,e=function(n,b){
return new e.fn.init(n,b,Eb)
},Aa=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Fc=/\S/,ca=/\s+/,Gc=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Hc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Hb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Ic=/^[\],:{

}\s]*$/,Jc=/(?:^|:|,)(?:\s*\[)+/g,Kc=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,
Lc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,Mc=/^-ms-/,Nc=/-([\da-z])/gi,Oc=function(n,b){
return(b+"").toUpperCase()
},Ba=function(){
z.addEventListener?(z.removeEventListener("DOMContentLoaded",Ba,!1),e.ready()):"complete"===z.readyState&&(z.detachEvent("onreadystatechange",Ba),e.ready())
},Ib={

};
e.fn=e.prototype={
constructor:e,init:function(n,b,q){
var d,g;
if(!n)return this;
if(n.nodeType)return this.context=this[0]=n,this.length=1,this;
if("string"==typeof n){
"<"===n.charAt(0)&&
">"===n.charAt(n.length-1)&&3<=n.length?d=[null,n,null]:d=Hc.exec(n);
if(d&&(d[1]||!b)){
if(d[1])return b=b instanceof e?b[0]:b,g=b&&b.nodeType?b.ownerDocument||b:z,n=e.parseHTML(d[1],g,!0),Hb.test(d[1])&&e.isPlainObject(b)&&this.attr.call(n,b,!0),e.merge(this,n);
if((b=z.getElementById(d[2]))&&b.parentNode){
if(b.id!==d[2])return q.find(n);
this.length=1;
this[0]=b
}return this.context=z,this.selector=n,this
}return!b||b.jquery?(b||q).find(n):this.constructor(b).find(n)
}return e.isFunction(n)?q.ready(n):
(n.selector!==c&&(this.selector=n.selector,this.context=n.context),e.makeArray(n,this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return X.call(this)
},get:function(n){
return null==n?this.toArray():0>n?this[this.length+n]:this[n]
},pushStack:function(n,b,q){
n=e.merge(this.constructor(),n);
return n.prevObject=this,n.context=this.context,"find"===b?n.selector=this.selector+(this.selector?" ":"")+q:b&&(n.selector=this.selector+"."+b+"("+q+")"),n
},each:function(n,
b){
return e.each(this,n,b)
},ready:function(n){
return e.ready.promise().done(n),this
},eq:function(n){
return n=+n,-1===n?this.slice(n):this.slice(n,n+1)
},first:function(){
return this.eq(0)
},last:function(){
return this.eq(-1)
},slice:function(){
return this.pushStack(X.apply(this,arguments),"slice",X.call(arguments).join(","))
},map:function(n){
return this.pushStack(e.map(this,function(b,q){
return n.call(b,q,b)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Fb,sort:[].sort,splice:[].splice
};

e.fn.init.prototype=e.fn;
e.extend=e.fn.extend=function(){
var n,b,q,d,g,f,v=arguments[0]||{

},j=1,p=arguments.length,l=!1;
"boolean"==typeof v&&(l=v,v=arguments[1]||{

},j=2);
"object"!=typeof v&&!e.isFunction(v)&&(v={

});
for(p===j&&(v=this,--j);
j<p;
j++)if(null!=(n=arguments[j]))for(b in n)q=v[b],d=n[b],v!==d&&(l&&d&&(e.isPlainObject(d)||(g=e.isArray(d)))?(g?(g=!1,f=q&&e.isArray(q)?q:[]):f=q&&e.isPlainObject(q)?q:{

},v[b]=e.extend(l,f,d)):d!==c&&(v[b]=d));
return v
};
e.extend({
noConflict:function(n){
return b.$===
e&&(b.$=Dc),n&&b.jQuery===e&&(b.jQuery=Cc),e
},isReady:!1,readyWait:1,holdReady:function(n){
n?e.readyWait++:e.ready(!0)
},ready:function(n){
if(!(!0===n?--e.readyWait:e.isReady)){
if(!z.body)return setTimeout(e.ready,1);
e.isReady=!0;
!0!==n&&0<--e.readyWait||(za.resolveWith(z,[e]),e.fn.trigger&&e(z).trigger("ready").off("ready"))
}
},isFunction:function(n){
return"function"===e.type(n)
},isArray:Array.isArray||function(n){
return"array"===e.type(n)
},isWindow:function(n){
return null!=n&&n==n.window
},isNumeric:function(n){
return!isNaN(parseFloat(n))&&
isFinite(n)
},type:function(n){
return null==n?String(n):Ib[Ec.call(n)]||"object"
},isPlainObject:function(n){
if(!n||"object"!==e.type(n)||n.nodeType||e.isWindow(n))return!1;
try{
if(n.constructor&&!Wa.call(n,"constructor")&&!Wa.call(n.constructor.prototype,"isPrototypeOf"))return!1
}catch(b){
return!1
}for(var q in n);
return q===c||Wa.call(n,q)
},isEmptyObject:function(n){
for(var b in n)return!1;
return!0
},error:function(n){
throw Error(n);

},parseHTML:function(n,b,q){
var c;
return!n||"string"!=typeof n?null:
("boolean"==typeof b&&(q=b,b=0),b=b||z,(c=Hb.exec(n))?[b.createElement(c[1])]:(c=e.buildFragment([n],b,q?null:[]),e.merge([],(c.cacheable?e.clone(c.fragment):c.fragment).childNodes)))
},parseJSON:function(n){
if(!n||"string"!=typeof n)return null;
n=e.trim(n);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(n);
if(Ic.test(n.replace(Kc,"@").replace(Lc,"]").replace(Jc,"")))return(new Function("return "+n))();
e.error("Invalid JSON: "+n)
},parseXML:function(n){
var m,q;
if(!n||"string"!=typeof n)return null;
try{
b.DOMParser?
(q=new DOMParser,m=q.parseFromString(n,"text/xml")):(m=new ActiveXObject("Microsoft.XMLDOM"),m.async="false",m.loadXML(n))
}catch(d){
m=c
}return(!m||!m.documentElement||m.getElementsByTagName("parsererror").length)&&e.error("Invalid XML: "+n),m
},noop:function(){

},globalEval:function(n){
n&&Fc.test(n)&&(b.execScript||function(n){
b.eval.call(b,n)
})(n)
},camelCase:function(b){
return b.replace(Mc,"ms-").replace(Nc,Oc)
},nodeName:function(b,m){
return b.nodeName&&b.nodeName.toLowerCase()===m.toLowerCase()
},
each:function(b,m,q){
var d,g=0,f=b.length,v=f===c||e.isFunction(b);
if(q)if(v)for(d in b){
if(!1===m.apply(b[d],q))break
}else for(;
g<f&&!1!==m.apply(b[g++],q);
);
else if(v)for(d in b){
if(!1===m.call(b[d],d,b[d]))break
}else for(;
g<f&&!1!==m.call(b[g],g,b[g++]);
);
return b
},trim:Xa&&!Xa.call("\ufeff\u00a0")?function(b){
return null==b?"":Xa.call(b)
}:function(b){
return null==b?"":(b+"").replace(Gc,"")
},makeArray:function(b,m){
var q,c=m||[];
return null!=b&&(q=e.type(b),null==b.length||"string"===q||"function"===
q||"regexp"===q||e.isWindow(b)?Fb.call(c,b):e.merge(c,b)),c
},inArray:function(b,m,c){
var e;
if(m){
if(Gb)return Gb.call(m,b,c);
e=m.length;
for(c=c?0>c?Math.max(0,e+c):c:0;
c<e;
c++)if(c in m&&m[c]===b)return c
}return-1
},merge:function(b,m){
var q=m.length,e=b.length,d=0;
if("number"==typeof q)for(;
d<q;
d++)b[e++]=m[d];
else for(;
m[d]!==c;
)b[e++]=m[d++];
return b.length=e,b
},grep:function(b,m,c){
var e,d=[],g=0,v=b.length;
for(c=!!c;
g<v;
g++)e=!!m(b[g],g),c!==e&&d.push(b[g]);
return d
},map:function(b,m,q){
var d,
g,f=[],v=0,j=b.length;
if(b instanceof e||j!==c&&"number"==typeof j&&(0<j&&b[0]&&b[j-1]||0===j||e.isArray(b)))for(;
v<j;
v++)d=m(b[v],v,q),null!=d&&(f[f.length]=d);
else for(g in b)d=m(b[g],g,q),null!=d&&(f[f.length]=d);
return f.concat.apply([],f)
},guid:1,proxy:function(b,m){
var q,d,g;
return"string"==typeof m&&(q=b[m],m=b,b=q),e.isFunction(b)?(d=X.call(arguments,2),g=function(){
return b.apply(m,d.concat(X.call(arguments)))
},g.guid=b.guid=b.guid||e.guid++,g):c
},access:function(b,m,q,d,g,f,v){
var j,p=null==
q,l=0,t=b.length;
if(q&&"object"==typeof q){
for(l in q)e.access(b,m,l,q[l],1,f,d);
g=1
}else if(d!==c){
j=v===c&&e.isFunction(d);
p&&(j?(j=m,m=function(b,n,m){
return j.call(e(b),m)
}):(m.call(b,d),m=null));
if(m)for(;
l<t;
l++)m(b[l],q,j?d.call(b[l],l,m(b[l],q)):d,v);
g=1
}return g?b:p?m.call(b):t?m(b[0],q):f
},now:function(){
return(new Date).getTime()
}
});
e.ready.promise=function(n){
if(!za)if(za=e.Deferred(),"complete"===z.readyState)setTimeout(e.ready,1);
else if(z.addEventListener)z.addEventListener("DOMContentLoaded",
Ba,!1),b.addEventListener("load",e.ready,!1);
else{
z.attachEvent("onreadystatechange",Ba);
b.attachEvent("onload",e.ready);
var m=!1;
try{
m=null==b.frameElement&&z.documentElement
}catch(c){

}m&&m.doScroll&&function vc(){
if(!e.isReady){
try{
m.doScroll("left")
}catch(b){
return setTimeout(vc,50)
}e.ready()
}
}()
}return za.promise(n)
};
e.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,m){
Ib["[object "+m+"]"]=m.toLowerCase()
});
Eb=e(z);
var Jb={

};
e.Callbacks=function(b){
var m;
if("string"==
typeof b){
if(!(m=Jb[b])){
m=b;
var q=Jb[m]={

};
m=(e.each(m.split(ca),function(b,n){
q[n]=!0
}),q)
}
}else m=e.extend({

},b);
b=m;
var d,g,f,v,j,p,l=[],t=!b.once&&[],L=function(m){
d=b.memory&&m;
g=!0;
p=v||0;
v=0;
j=l.length;
for(f=!0;
l&&p<j;
p++)if(!1===l[p].apply(m[0],m[1])&&b.stopOnFalse){
d=!1;
break
}f=!1;
l&&(t?t.length&&L(t.shift()):d?l=[]:s.disable())
},s={
add:function(){
if(l){
var m=l.length;
(function zc(m){
e.each(m,function(m,c){
var q=e.type(c);
"function"===q&&(!b.unique||!s.has(c))?l.push(c):c&&c.length&&"string"!==
q&&zc(c)
})
})(arguments);
f?j=l.length:d&&(v=m,L(d))
}return this
},remove:function(){
return l&&e.each(arguments,function(b,n){
for(var m;
-1<(m=e.inArray(n,l,m));
)l.splice(m,1),f&&(m<=j&&j--,m<=p&&p--)
}),this
},has:function(b){
return-1<e.inArray(b,l)
},empty:function(){
return l=[],this
},disable:function(){
return l=t=d=c,this
},disabled:function(){
return!l
},lock:function(){
return t=c,d||s.disable(),this
},locked:function(){
return!t
},fireWith:function(b,n){
return n=n||[],n=[b,n.slice?n.slice():n],l&&(!g||t)&&
(f?t.push(n):L(n)),this
},fire:function(){
return s.fireWith(this,arguments),this
},fired:function(){
return!!g
}
};
return s
};
e.extend({
Deferred:function(b){
var m=[["resolve","done",e.Callbacks("once memory"),"resolved"],["reject","fail",e.Callbacks("once memory"),"rejected"],["notify","progress",e.Callbacks("memory")]],c="pending",d={
state:function(){
return c
},always:function(){
return g.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return e.Deferred(function(n){
e.each(m,function(m,
c){
var q=c[0],d=b[m];
g[c[1]](e.isFunction(d)?function(){
var b=d.apply(this,arguments);
b&&e.isFunction(b.promise)?b.promise().done(n.resolve).fail(n.reject).progress(n.notify):n[q+"With"](this===g?n:this,[b])
}:n[q])
});
b=null
}).promise()
},promise:function(b){
return null!=b?e.extend(b,d):d
}
},g={

};
return d.pipe=d.then,e.each(m,function(b,n){
var e=n[2],f=n[3];
d[n[1]]=e.add;
f&&e.add(function(){
c=f
},m[b^1][2].disable,m[2][2].lock);
g[n[0]]=e.fire;
g[n[0]+"With"]=e.fireWith
}),d.promise(g),b&&b.call(g,g),g
},
when:function(b){
var m=0,c=X.call(arguments),d=c.length,g=1!==d||b&&e.isFunction(b.promise)?d:0,f=1===g?b:e.Deferred(),v=function(b,n,m){
return function(c){
n[b]=this;
m[b]=1<arguments.length?X.call(arguments):c;
m===j?f.notifyWith(n,m):--g||f.resolveWith(n,m)
}
},j,p,l;
if(1<d){
j=Array(d);
p=Array(d);
for(l=Array(d);
m<d;
m++)c[m]&&e.isFunction(c[m].promise)?c[m].promise().done(v(m,l,c)).fail(f.reject).progress(v(m,p,j)):--g
}return g||f.resolveWith(l,c),f.promise()
}
});
var Pc=e,Ya,G,Ca,da,Da,Ea,O,ea,Fa,Za,
qa,Kb,C=z.createElement("div");
C.setAttribute("className","t");
C.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";
Ca=C.getElementsByTagName("*");
da=C.getElementsByTagName("a")[0];
da.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Ca||!Ca.length)Ya={

};
else{
Da=z.createElement("select");
Ea=Da.appendChild(z.createElement("option"));
O=C.getElementsByTagName("input")[0];
G={
leadingWhitespace:3===C.firstChild.nodeType,tbody:!C.getElementsByTagName("tbody").length,htmlSerialize:!!C.getElementsByTagName("link").length,
style:/top/.test(da.getAttribute("style")),hrefNormalized:"/a"===da.getAttribute("href"),opacity:/^0.5/.test(da.style.opacity),cssFloat:!!da.style.cssFloat,checkOn:"on"===O.value,optSelected:Ea.selected,getSetAttribute:"t"!==C.className,enctype:!!z.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==z.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===z.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
O.checked=!0;
G.noCloneChecked=O.cloneNode(!0).checked;
Da.disabled=!0;
G.optDisabled=!Ea.disabled;
try{
delete C.test
}catch(Rd){
G.deleteExpando=!1
}!C.addEventListener&&C.attachEvent&&C.fireEvent&&(C.attachEvent("onclick",Kb=function(){
G.noCloneEvent=!1
}),C.cloneNode(!0).fireEvent("onclick"),C.detachEvent("onclick",Kb));
O=z.createElement("input");
O.value="t";
O.setAttribute("type","radio");
G.radioValue="t"===O.value;
O.setAttribute("checked",
"checked");
O.setAttribute("name","t");
C.appendChild(O);
ea=z.createDocumentFragment();
ea.appendChild(C.lastChild);
G.checkClone=ea.cloneNode(!0).cloneNode(!0).lastChild.checked;
G.appendChecked=O.checked;
ea.removeChild(O);
ea.appendChild(C);
if(C.attachEvent)for(Za in{
submit:!0,change:!0,focusin:!0
})Fa="on"+Za,(qa=Fa in C)||(C.setAttribute(Fa,"return;
"),qa="function"==typeof C[Fa]),G[Za+"Bubbles"]=qa;
Ya=(e(function(){
var n,m,c,e,d=z.getElementsByTagName("body")[0];
d&&(n=z.createElement("div"),n.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",d.insertBefore(n,d.firstChild),m=z.createElement("div"),n.appendChild(m),m.innerHTML="<table><tr><td></td><td>t</td></tr></table>",c=m.getElementsByTagName("td"),c[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",qa=0===c[0].offsetHeight,c[0].style.display="",c[1].style.display="none",G.reliableHiddenOffsets=qa&&0===c[0].offsetHeight,m.innerHTML="",m.style.cssText="box-sizing:border-box;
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
G.boxSizing=4===m.offsetWidth,G.doesNotIncludeMarginInBodyOffset=1!==d.offsetTop,b.getComputedStyle&&(G.pixelPosition="1%"!==(b.getComputedStyle(m,null)||{

}).top,G.boxSizingReliable="4px"===(b.getComputedStyle(m,null)||{
width:"4px"
}).width,e=z.createElement("div"),e.style.cssText=m.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",e.style.marginRight=e.style.width="0",m.style.width="1px",m.appendChild(e),G.reliableMarginRight=!parseFloat((b.getComputedStyle(e,null)||{

}).marginRight)),
"undefined"!=typeof m.style.zoom&&(m.innerHTML="",m.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",G.inlineBlockNeedsLayout=3===m.offsetWidth,m.style.display="block",m.style.overflow="visible",m.innerHTML="<div></div>",m.firstChild.style.width="5px",G.shrinkWrapBlocks=3!==m.offsetWidth,n.style.zoom=1),d.removeChild(n))
}),ea.removeChild(C),Ca=da=Da=Ea=O=ea=C=null,G)
}Pc.support=Ya;
var uc=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,tc=/([A-Z])/g;

e.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(e.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(b){
return b=b.nodeType?e.cache[b[e.expando]]:b[e.expando],!!b&&!f(b)
},data:function(b,m,q,d){
if(e.acceptData(b)){
var g,f,v=e.expando,j="string"==typeof m,p=b.nodeType,l=p?e.cache:b,t=p?b[v]:b[v]&&v;
if(t&&l[t]&&(d||l[t].data)||!(j&&q===c)){
t||(p?b[v]=t=e.deletedIds.pop()||e.guid++:t=v);
l[t]||(l[t]={

},
p||(l[t].toJSON=e.noop));
if("object"==typeof m||"function"==typeof m)d?l[t]=e.extend(l[t],m):l[t].data=e.extend(l[t].data,m);
return g=l[t],d||(g.data||(g.data={

}),g=g.data),q!==c&&(g[e.camelCase(m)]=q),j?(f=g[m],null==f&&(f=g[e.camelCase(m)])):f=g,f
}
}
},removeData:function(b,m,c){
if(e.acceptData(b)){
var d,g,j,v=b.nodeType,l=v?e.cache:b,p=v?b[e.expando]:e.expando;
if(l[p]){
if(m&&(d=c?l[p]:l[p].data)){
e.isArray(m)||(m in d?m=[m]:(m=e.camelCase(m),m in d?m=[m]:m=m.split(" ")));
g=0;
for(j=m.length;
g<j;
g++)delete d[m[g]];

if(!(c?f:e.isEmptyObject)(d))return
}if(c||!(delete l[p].data,!f(l[p])))v?e.cleanData([b],!0):e.support.deleteExpando||l!=l.window?delete l[p]:l[p]=null
}
}
},_data:function(b,m,c){
return e.data(b,m,c,!0)
},acceptData:function(b){
var m=b.nodeName&&e.noData[b.nodeName.toLowerCase()];
return!m||!0!==m&&b.getAttribute("classid")===m
}
});
e.fn.extend({
data:function(b,m){
var q,g,f,j,v,l=this[0],p=0,t=null;
if(b===c){
if(this.length&&(t=e.data(l),1===l.nodeType&&!e._data(l,"parsedAttrs"))){
f=l.attributes;
for(v=f.length;
p<
v;
p++)j=f[p].name,j.indexOf("data-")||(j=e.camelCase(j.substring(5)),d(l,j,t[j]));
e._data(l,"parsedAttrs",!0)
}return t
}return"object"==typeof b?this.each(function(){
e.data(this,b)
}):(q=b.split(".",2),q[1]=q[1]?"."+q[1]:"",g=q[1]+"!",e.access(this,function(m){
if(m===c)return t=this.triggerHandler("getData"+g,[q[0]]),t===c&&l&&(t=e.data(l,b),t=d(l,b,t)),t===c&&q[1]?this.data(q[0]):t;
q[1]=m;
this.each(function(){
var c=e(this);
c.triggerHandler("setData"+g,q);
e.data(this,b,m);
c.triggerHandler("changeData"+
g,q)
})
},null,m,1<arguments.length,null,!1))
},removeData:function(b){
return this.each(function(){
e.removeData(this,b)
})
}
});
e.extend({
queue:function(b,m,c){
var d;
if(b)return m=(m||"fx")+"queue",d=e._data(b,m),c&&(!d||e.isArray(c)?d=e._data(b,m,e.makeArray(c)):d.push(c)),d||[]
},dequeue:function(b,m){
m=m||"fx";
var c=e.queue(b,m),d=c.length,g=c.shift(),f=e._queueHooks(b,m),v=function(){
e.dequeue(b,m)
};
"inprogress"===g&&(g=c.shift(),d--);
g&&("fx"===m&&c.unshift("inprogress"),delete f.stop,g.call(b,v,f));

!d&&f&&f.empty.fire()
},_queueHooks:function(b,m){
var c=m+"queueHooks";
return e._data(b,c)||e._data(b,c,{
empty:e.Callbacks("once memory").add(function(){
e.removeData(b,m+"queue",!0);
e.removeData(b,c,!0)
})
})
}
});
e.fn.extend({
queue:function(b,m){
var q=2;
return"string"!=typeof b&&(m=b,b="fx",q--),arguments.length<q?e.queue(this[0],b):m===c?this:this.each(function(){
var c=e.queue(this,b,m);
e._queueHooks(this,b);
"fx"===b&&"inprogress"!==c[0]&&e.dequeue(this,b)
})
},dequeue:function(b){
return this.each(function(){
e.dequeue(this,
b)
})
},delay:function(b,m){
return b=e.fx?e.fx.speeds[b]||b:b,m=m||"fx",this.queue(m,function(m,c){
var e=setTimeout(m,b);
c.stop=function(){
clearTimeout(e)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,m){
var q,d=1,g=e.Deferred(),f=this,v=this.length,j=function(){
--d||g.resolveWith(f,[f])
};
"string"!=typeof b&&(m=b,b=c);
for(b=b||"fx";
v--;
)(q=e._data(f[v],b+"queueHooks"))&&q.empty&&(d++,q.empty.add(j));
return j(),g.promise(m)
}
});
var Y,Lb,Mb,Nb=/[\t\r\n]/g,Qc=/\r/g,Rc=/^(?:button|input)$/i,
Sc=/^(?:button|input|object|select|textarea)$/i,Tc=/^a(?:rea|)$/i,Ob=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Pb=e.support.getSetAttribute;
e.fn.extend({
attr:function(b,m){
return e.access(this,e.attr,b,m,1<arguments.length)
},removeAttr:function(b){
return this.each(function(){
e.removeAttr(this,b)
})
},prop:function(b,m){
return e.access(this,e.prop,b,m,1<arguments.length)
},removeProp:function(b){
return b=e.propFix[b]||
b,this.each(function(){
try{
this[b]=c,delete this[b]
}catch(m){

}
})
},addClass:function(b){
var m,c,d,g,f,v,j;
if(e.isFunction(b))return this.each(function(m){
e(this).addClass(b.call(this,m,this.className))
});
if(b&&"string"==typeof b){
m=b.split(ca);
c=0;
for(d=this.length;
c<d;
c++)if(g=this[c],1===g.nodeType)if(!g.className&&1===m.length)g.className=b;
else{
f=" "+g.className+" ";
v=0;
for(j=m.length;
v<j;
v++)0>f.indexOf(" "+m[v]+" ")&&(f+=m[v]+" ");
g.className=e.trim(f)
}
}return this
},removeClass:function(b){
var m,
q,d,g,f,v,j;
if(e.isFunction(b))return this.each(function(m){
e(this).removeClass(b.call(this,m,this.className))
});
if(b&&"string"==typeof b||b===c){
m=(b||"").split(ca);
v=0;
for(j=this.length;
v<j;
v++)if(d=this[v],1===d.nodeType&&d.className){
q=(" "+d.className+" ").replace(Nb," ");
g=0;
for(f=m.length;
g<f;
g++)for(;
0<=q.indexOf(" "+m[g]+" ");
)q=q.replace(" "+m[g]+" "," ");
d.className=b?e.trim(q):""
}
}return this
},toggleClass:function(b,m){
var c=typeof b,d="boolean"==typeof m;
return e.isFunction(b)?this.each(function(c){
e(this).toggleClass(b.call(this,
c,this.className,m),m)
}):this.each(function(){
if("string"===c)for(var g,f=0,v=e(this),j=m,l=b.split(ca);
g=l[f++];
)j=d?j:!v.hasClass(g),v[j?"addClass":"removeClass"](g);
else if("undefined"===c||"boolean"===c)this.className&&e._data(this,"__className__",this.className),this.className=this.className||!1===b?"":e._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var m=0,c=this.length;
m<c;
m++)if(1===this[m].nodeType&&0<=(" "+this[m].className+" ").replace(Nb," ").indexOf(b))return!0;

return!1
},val:function(b){
var m,q,d,g=this[0];
if(arguments.length)return d=e.isFunction(b),this.each(function(q){
var g,f=e(this);
if(1===this.nodeType&&(d?g=b.call(this,q,f.val()):g=b,null==g?g="":"number"==typeof g?g+="":e.isArray(g)&&(g=e.map(g,function(b){
return null==b?"":b+""
})),m=e.valHooks[this.type]||e.valHooks[this.nodeName.toLowerCase()],!m||!("set"in m)||m.set(this,g,"value")===c))this.value=g
});
if(g)return m=e.valHooks[g.type]||e.valHooks[g.nodeName.toLowerCase()],m&&"get"in m&&(q=m.get(g,
"value"))!==c?q:(q=g.value,"string"==typeof q?q.replace(Qc,""):null==q?"":q)
}
});
e.extend({
valHooks:{
option:{
get:function(b){
var m=b.attributes.value;
return!m||m.specified?b.value:b.text
}
},select:{
get:function(b){
var m,c,d=b.selectedIndex,g=[],f=b.options,v="select-one"===b.type;
if(0>d)return null;
b=v?d:0;
for(c=v?d+1:f.length;
b<c;
b++)if(m=f[b],m.selected&&(e.support.optDisabled?!m.disabled:null===m.getAttribute("disabled"))&&(!m.parentNode.disabled||!e.nodeName(m.parentNode,"optgroup"))){
m=e(m).val();

if(v)return m;
g.push(m)
}return v&&!g.length&&f.length?e(f[d]).val():g
},set:function(b,m){
var c=e.makeArray(m);
return e(b).find("option").each(function(){
this.selected=0<=e.inArray(e(this).val(),c)
}),c.length||(b.selectedIndex=-1),c
}
}
},attrFn:{

},attr:function(b,m,q,d){
var g,f,v=b.nodeType;
if(b&&!(3===v||8===v||2===v)){
if(d&&e.isFunction(e.fn[m]))return e(b)[m](q);
if("undefined"==typeof b.getAttribute)return e.prop(b,m,q);
(d=1!==v||!e.isXMLDoc(b))&&(m=m.toLowerCase(),f=e.attrHooks[m]||(Ob.test(m)?Lb:
Y));
if(q!==c){
if(null===q){
e.removeAttr(b,m);
return
}return f&&"set"in f&&d&&(g=f.set(b,q,m))!==c?g:(b.setAttribute(m,q+""),q)
}return f&&"get"in f&&d&&null!==(g=f.get(b,m))?g:(g=b.getAttribute(m),null===g?c:g)
}
},removeAttr:function(b,m){
var c,d,g,f,v=0;
if(m&&1===b.nodeType)for(d=m.split(ca);
v<d.length;
v++)(g=d[v])&&(c=e.propFix[g]||g,f=Ob.test(g),f||e.attr(b,g,""),b.removeAttribute(Pb?g:c),f&&c in b&&(b[c]=!1))
},attrHooks:{
type:{
set:function(b,m){
if(Rc.test(b.nodeName)&&b.parentNode)e.error("type property can't be changed");

else if(!e.support.radioValue&&"radio"===m&&e.nodeName(b,"input")){
var c=b.value;
return b.setAttribute("type",m),c&&(b.value=c),m
}
}
},value:{
get:function(b,m){
return Y&&e.nodeName(b,"button")?Y.get(b,m):m in b?b.value:null
},set:function(b,m,c){
if(Y&&e.nodeName(b,"button"))return Y.set(b,m,c);
b.value=m
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",usemap:"useMap",
frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,m,q){
var d,g,f,v=b.nodeType;
if(b&&!(3===v||8===v||2===v))return f=1!==v||!e.isXMLDoc(b),f&&(m=e.propFix[m]||m,g=e.propHooks[m]),q!==c?g&&"set"in g&&(d=g.set(b,q,m))!==c?d:b[m]=q:g&&"get"in g&&null!==(d=g.get(b,m))?d:b[m]
},propHooks:{
tabIndex:{
get:function(b){
var m=b.getAttributeNode("tabindex");
return m&&m.specified?parseInt(m.value,10):Sc.test(b.nodeName)||Tc.test(b.nodeName)&&b.href?0:c
}
}
}
});
Lb={
get:function(b,m){
var q,
d=e.prop(b,m);
return!0===d||"boolean"!=typeof d&&(q=b.getAttributeNode(m))&&!1!==q.nodeValue?m.toLowerCase():c
},set:function(b,m,c){
var d;
return!1===m?e.removeAttr(b,c):(d=e.propFix[c]||c,d in b&&(b[d]=!0),b.setAttribute(c,c.toLowerCase())),c
}
};
Pb||(Mb={
name:!0,id:!0,coords:!0
},Y=e.valHooks.button={
get:function(b,m){
var q;
return q=b.getAttributeNode(m),q&&(Mb[m]?""!==q.value:q.specified)?q.value:c
},set:function(b,m,c){
var e=b.getAttributeNode(c);
return e||(e=z.createAttribute(c),b.setAttributeNode(e)),
e.value=m+""
}
},e.each(["width","height"],function(b,m){
e.attrHooks[m]=e.extend(e.attrHooks[m],{
set:function(b,n){
if(""===n)return b.setAttribute(m,"auto"),n
}
})
}),e.attrHooks.contenteditable={
get:Y.get,set:function(b,m,c){
""===m&&(m="false");
Y.set(b,m,c)
}
});
e.support.hrefNormalized||e.each(["href","src","width","height"],function(b,m){
e.attrHooks[m]=e.extend(e.attrHooks[m],{
get:function(b){
b=b.getAttribute(m,2);
return null===b?c:b
}
})
});
e.support.style||(e.attrHooks.style={
get:function(b){
return b.style.cssText.toLowerCase()||
c
},set:function(b,m){
return b.style.cssText=m+""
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
set:function(b,m){
if(e.isArray(m))return b.checked=0<=e.inArray(e(b).val(),m)
}
})
});
var $a=/^(?:textarea|input|select)$/i,Qb=/^([^\.]*|)(?:\.(.+)|)$/,Uc=/(?:^|\s)hover(\.\S+|)\b/,Vc=/^key/,Wc=/^(?:mouse|contextmenu)|click/,Rb=/^(?:focusinfocus|focusoutblur)$/,Sb=function(b){
return e.event.special.hover?b:b.replace(Uc,"mouseenter$1 mouseleave$1")
};
e.event={
add:function(b,m,q,d,g){
var f,v,j,l,p,t,L,s,r;
if(!(3===b.nodeType||8===b.nodeType||!m||!q||!(f=e._data(b)))){
q.handler&&(L=q,q=L.handler,g=L.selector);

q.guid||(q.guid=e.guid++);
(j=f.events)||(f.events=j={

});
(v=f.handle)||(f.handle=v=function(b){
return"undefined"!=typeof e&&(!b||e.event.triggered!==b.type)?e.event.dispatch.apply(v.elem,arguments):c
},v.elem=b);
m=e.trim(Sb(m)).split(" ");
for(f=0;
f<m.length;
f++){
l=Qb.exec(m[f])||[];
p=l[1];
t=(l[2]||"").split(".").sort();
r=e.event.special[p]||{

};
p=(g?r.delegateType:r.bindType)||p;
r=e.event.special[p]||{

};
l=e.extend({
type:p,origType:l[1],data:d,handler:q,guid:q.guid,selector:g,needsContext:g&&e.expr.match.needsContext.test(g),
namespace:t.join(".")
},L);
s=j[p];
if(!s&&(s=j[p]=[],s.delegateCount=0,!r.setup||!1===r.setup.call(b,d,t,v)))b.addEventListener?b.addEventListener(p,v,!1):b.attachEvent&&b.attachEvent("on"+p,v);
r.add&&(r.add.call(b,l),l.handler.guid||(l.handler.guid=q.guid));
g?s.splice(s.delegateCount++,0,l):s.push(l);
e.event.global[p]=!0
}b=null
}
},global:{

},remove:function(b,m,c,d,g){
var f,v,j,l,p,t,s,r,x,u,y=e.hasData(b)&&e._data(b);
if(y&&(s=y.events)){
m=e.trim(Sb(m||"")).split(" ");
for(f=0;
f<m.length;
f++)if(v=Qb.exec(m[f])||
[],j=l=v[1],v=v[2],j){
r=e.event.special[j]||{

};
j=(d?r.delegateType:r.bindType)||j;
x=s[j]||[];
p=x.length;
v=v?RegExp("(^|\\.)"+v.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(t=0;
t<x.length;
t++)u=x[t],(g||l===u.origType)&&(!c||c.guid===u.guid)&&(!v||v.test(u.namespace))&&(!d||d===u.selector||"**"===d&&u.selector)&&(x.splice(t--,1),u.selector&&x.delegateCount--,r.remove&&r.remove.call(b,u));
0===x.length&&p!==x.length&&((!r.teardown||!1===r.teardown.call(b,v,y.handle))&&e.removeEvent(b,
j,y.handle),delete s[j])
}else for(j in s)e.event.remove(b,j+m[f],c,d,!0);
e.isEmptyObject(s)&&(delete y.handle,e.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(n,m,q,d){
if(!q||3!==q.nodeType&&8!==q.nodeType){
var g,f,v,j,l,p,t,s=n.type||n;
j=[];
if(!Rb.test(s+e.event.triggered)&&(0<=s.indexOf("!")&&(s=s.slice(0,-1),g=!0),0<=s.indexOf(".")&&(j=s.split("."),s=j.shift(),j.sort()),q&&!e.event.customEvent[s]||e.event.global[s]))if(n="object"==typeof n?n[e.expando]?
n:new e.Event(s,n):new e.Event(s),n.type=s,n.isTrigger=!0,n.exclusive=g,n.namespace=j.join("."),n.namespace_re=n.namespace?RegExp("(^|\\.)"+j.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,j=0>s.indexOf(":")?"on"+s:"",q){
if(n.result=c,n.target||(n.target=q),m=null!=m?e.makeArray(m):[],m.unshift(n),l=e.event.special[s]||{

},!(l.trigger&&!1===l.trigger.apply(q,m))){
t=[[q,l.bindType||s]];
if(!d&&!l.noBubble&&!e.isWindow(q)){
f=l.delegateType||s;
g=Rb.test(f+s)?q:q.parentNode;
for(v=q;
g;
g=g.parentNode)t.push([g,f]),
v=g;
v===(q.ownerDocument||z)&&t.push([v.defaultView||v.parentWindow||b,f])
}for(f=0;
f<t.length&&!n.isPropagationStopped();
f++)g=t[f][0],n.type=t[f][1],(p=(e._data(g,"events")||{

})[n.type]&&e._data(g,"handle"))&&p.apply(g,m),(p=j&&g[j])&&e.acceptData(g)&&p.apply&&!1===p.apply(g,m)&&n.preventDefault();
return n.type=s,!d&&!n.isDefaultPrevented()&&(!l._default||!1===l._default.apply(q.ownerDocument,m))&&("click"!==s||!e.nodeName(q,"a"))&&e.acceptData(q)&&j&&q[s]&&("focus"!==s&&"blur"!==s||0!==n.target.offsetWidth)&&
!e.isWindow(q)&&(v=q[j],v&&(q[j]=null),e.event.triggered=s,q[s](),e.event.triggered=c,v&&(q[j]=v)),n.result
}
}else for(f in q=e.cache,q)q[f].events&&q[f].events[s]&&e.event.trigger(n,m,q[f].handle.elem,!0)
}
},dispatch:function(n){
n=e.event.fix(n||b.event);
var m,q,d,g,f,j,l=(e._data(this,"events")||{

})[n.type]||[],p=l.delegateCount,t=X.call(arguments),s=!n.exclusive&&!n.namespace,r=e.event.special[n.type]||{

},x=[];
t[0]=n;
n.delegateTarget=this;
if(!(r.preDispatch&&!1===r.preDispatch.call(this,n))){
if(p&&
(!n.button||"click"!==n.type))for(q=n.target;
q!=this;
q=q.parentNode||this)if(!0!==q.disabled||"click"!==n.type){
g={

};
f=[];
for(m=0;
m<p;
m++)d=l[m],j=d.selector,g[j]===c&&(g[j]=d.needsContext?0<=e(j,this).index(q):e.find(j,this,null,[q]).length),g[j]&&f.push(d);
f.length&&x.push({
elem:q,matches:f
})
}l.length>p&&x.push({
elem:this,matches:l.slice(p)
});
for(m=0;
m<x.length&&!n.isPropagationStopped();
m++){
g=x[m];
n.currentTarget=g.elem;
for(q=0;
q<g.matches.length&&!n.isImmediatePropagationStopped();
q++)if(d=g.matches[q],
s||!n.namespace&&!d.namespace||n.namespace_re&&n.namespace_re.test(d.namespace))n.data=d.data,n.handleObj=d,d=((e.event.special[d.origType]||{

}).handle||d.handler).apply(g.elem,t),d!==c&&(n.result=d,!1===d&&(n.preventDefault(),n.stopPropagation()))
}return r.postDispatch&&r.postDispatch.call(this,n),n.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,m){
return null==b.which&&(b.which=null!=m.charCode?m.charCode:m.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,m){
var e,d,g,f=m.button,j=m.fromElement;
return null==b.pageX&&null!=m.clientX&&(e=b.target.ownerDocument||z,d=e.documentElement,g=e.body,b.pageX=m.clientX+(d&&d.scrollLeft||g&&g.scrollLeft||0)-(d&&d.clientLeft||
g&&g.clientLeft||0),b.pageY=m.clientY+(d&&d.scrollTop||g&&g.scrollTop||0)-(d&&d.clientTop||g&&g.clientTop||0)),!b.relatedTarget&&j&&(b.relatedTarget=j===b.target?m.toElement:j),!b.which&&f!==c&&(b.which=f&1?1:f&2?3:f&4?2:0),b
}
},fix:function(b){
if(b[e.expando])return b;
var m,c,d=b,g=e.event.fixHooks[b.type]||{

},f=g.props?this.props.concat(g.props):this.props;
b=e.Event(d);
for(m=f.length;
m;
)c=f[--m],b[c]=d[c];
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
setup:function(b,m,c){
e.isWindow(this)&&(this.onbeforeunload=c)
},teardown:function(b,m){
this.onbeforeunload===m&&(this.onbeforeunload=null)
}
}
},simulate:function(b,m,c,d){
b=e.extend(new e.Event,c,{
type:b,isSimulated:!0,originalEvent:{

}
});
d?e.event.trigger(b,null,m):e.event.dispatch.call(m,b);
b.isDefaultPrevented()&&c.preventDefault()
}
};
e.event.handle=
e.event.dispatch;
e.removeEvent=z.removeEventListener?function(b,c,d){
b.removeEventListener&&b.removeEventListener(c,d,!1)
}:function(b,c,d){
c="on"+c;
b.detachEvent&&("undefined"==typeof b[c]&&(b[c]=null),b.detachEvent(c,d))
};
e.Event=function(b,c){
if(this instanceof e.Event)b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?j:g):this.type=b,c&&e.extend(this,c),this.timeStamp=b&&b.timeStamp||e.now(),
this[e.expando]=!0;
else return new e.Event(b,c)
};
e.Event.prototype={
preventDefault:function(){
this.isDefaultPrevented=j;
var b=this.originalEvent;
b&&(b.preventDefault?b.preventDefault():b.returnValue=!1)
},stopPropagation:function(){
this.isPropagationStopped=j;
var b=this.originalEvent;
b&&(b.stopPropagation&&b.stopPropagation(),b.cancelBubble=!0)
},stopImmediatePropagation:function(){
this.isImmediatePropagationStopped=j;
this.stopPropagation()
},isDefaultPrevented:g,isPropagationStopped:g,isImmediatePropagationStopped:g
};

e.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(b,c){
e.event.special[b]={
delegateType:c,bindType:c,handle:function(b){
var n,d=b.relatedTarget,g=b.handleObj;
if(!d||d!==this&&!e.contains(this,d))b.type=g.origType,n=g.handler.apply(this,arguments),b.type=c;
return n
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
if($a.test(this.nodeName)){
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
$a.test(b.nodeName)&&!e._data(b,"_change_attached")&&(e.event.add(b,"change._change",function(b){
this.parentNode&&!b.isSimulated&&!b.isTrigger&&
e.event.simulate("change",this.parentNode,b,!0)
}),e._data(b,"_change_attached",!0))
})
},handle:function(b){
var c=b.target;
if(this!==c||b.isSimulated||b.isTrigger||"radio"!==c.type&&"checkbox"!==c.type)return b.handleObj.handler.apply(this,arguments)
},teardown:function(){
return e.event.remove(this,"._change"),!$a.test(this.nodeName)
}
});
e.support.focusinBubbles||e.each({
focus:"focusin",blur:"focusout"
},function(b,c){
var d=0,g=function(b){
e.event.simulate(c,b.target,e.event.fix(b),!0)
};
e.event.special[c]=
{
setup:function(){
0===d++&&z.addEventListener(b,g,!0)
},teardown:function(){
0===--d&&z.removeEventListener(b,g,!0)
}
}
});
e.fn.extend({
on:function(b,m,d,f,j){
var l,v;
if("object"==typeof b){
"string"!=typeof m&&(d=d||m,m=c);
for(v in b)this.on(v,m,d,b[v],j);
return this
}null==d&&null==f?(f=m,d=m=c):null==f&&("string"==typeof m?(f=d,d=c):(f=d,d=m,m=c));
if(!1===f)f=g;
else if(!f)return this;
return 1===j&&(l=f,f=function(b){
return e().off(b),l.apply(this,arguments)
},f.guid=l.guid||(l.guid=e.guid++)),this.each(function(){
e.event.add(this,
b,f,d,m)
})
},one:function(b,c,d,e){
return this.on(b,c,d,e,1)
},off:function(b,m,d){
var f,j;
if(b&&b.preventDefault&&b.handleObj)return f=b.handleObj,e(b.delegateTarget).off(f.namespace?f.origType+"."+f.namespace:f.origType,f.selector,f.handler),this;
if("object"==typeof b){
for(j in b)this.off(j,m,b[j]);
return this
}if(!1===m||"function"==typeof m)d=m,m=c;
return!1===d&&(d=g),this.each(function(){
e.event.remove(this,b,d,m)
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
b.guid||e.guid++,g=0,f=function(d){
var q=(e._data(this,"lastToggle"+b.guid)||0)%g;
return e._data(this,"lastToggle"+b.guid,q+1),d.preventDefault(),c[q].apply(this,arguments)||!1
};
for(f.guid=d;
g<c.length;
)c[g++].guid=d;
return this.click(f)
},hover:function(b,c){
return this.mouseenter(b).mouseleave(c||b)
}
});
e.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),
function(b,c){
e.fn[c]=function(b,n){
return null==n&&(n=b,b=null),0<arguments.length?this.on(c,null,b,n):this.trigger(c)
};
Vc.test(c)&&(e.event.fixHooks[c]=e.event.keyHooks);
Wc.test(c)&&(e.event.fixHooks[c]=e.event.mouseHooks)
});
var Xc=b,B=function(b,c,d,e){
d=d||[];
c=c||U;
var g,f,j,l,p=c.nodeType;
if(!b||"string"!=typeof b)return d;
if(1!==p&&9!==p)return[];
j=Ga(c);
if(!j&&!e&&(g=Yc.exec(b)))if(l=g[1])if(9===p){
f=c.getElementById(l);
if(!f||!f.parentNode)return d;
if(f.id===l)return d.push(f),d
}else{
if(c.ownerDocument&&
(f=c.ownerDocument.getElementById(l))&&Tb(c,f)&&f.id===l)return d.push(f),d
}else{
if(g[2])return ka.apply(d,la.call(c.getElementsByTagName(b),0)),d;
if((l=g[3])&&Ub&&c.getElementsByClassName)return ka.apply(d,la.call(c.getElementsByClassName(l),0)),d
}return ab(b.replace(Ha,"$1"),c,d,e,j)
},ra=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===b
}
},Vb=function(b){
return function(c){
var d=c.nodeName.toLowerCase();
return("input"===d||"button"===d)&&c.type===b
}
},fa=function(b){
return V(function(c){
return c=
+c,V(function(d,e){
for(var g,f=b([],d.length,c),j=f.length;
j--;
)d[g=f[j]]&&(d[g]=!(e[g]=d[g]))
})
})
},Ia=function(b,c,d){
if(b===c)return d;
for(b=b.nextSibling;
b;
){
if(b===c)return-1;
b=b.nextSibling
}return 1
},Ka=function(b,c){
var d,e,g,f,j,l,p;
if(j=Wb[J][b])return c?0:j.slice(0);
j=b;
l=[];
for(p=H.preFilter;
j;
){
if(!d||(e=Zc.exec(j)))e&&(j=j.slice(e[0].length)),l.push(g=[]);
d=!1;
if(e=$c.exec(j))g.push(d=new Xb(e.shift())),j=j.slice(d.length),d.type=e[0].replace(Ha," ");
for(f in H.filter)(e=Ja[f].exec(j))&&
(!p[f]||(e=p[f](e,U,!0)))&&(g.push(d=new Xb(e.shift())),j=j.slice(d.length),d.type=f,d.matches=e);
if(!d)break
}return c?j.length:j?B.error(b):Wb(b,l).slice(0)
},cb=function(b,c,d){
var e=c.dir,g=d&&"parentNode"===c.dir,f=ad++;
return c.first?function(c,m,d){
for(;
c=c[e];
)if(g||1===c.nodeType)return b(c,m,d)
}:function(c,m,d){
if(d)for(;
c=c[e];
){
if((g||1===c.nodeType)&&b(c,m,d))return c
}else for(var q,j=sa+" "+f+" ",l=j+bb;
c=c[e];
)if(g||1===c.nodeType){
if((q=c[J])===l)return c.sizset;
if("string"==typeof q&&
0===q.indexOf(j)){
if(c.sizset)return c
}else{
c[J]=l;
if(b(c,m,d))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},db=function(b){
return 1<b.length?function(c,d,e){
for(var g=b.length;
g--;
)if(!b[g](c,d,e))return!1;
return!0
}:b[0]
},La=function(b,c,d,e,g){
for(var f,j=[],l=0,p=b.length,t=null!=c;
l<p;
l++)if(f=b[l])if(!d||d(f,e,g))j.push(f),t&&c.push(l);
return j
},eb=function(b,c,d,e,g,f){
return e&&!e[J]&&(e=eb(e)),g&&!g[J]&&(g=eb(g,f)),V(function(f,j,l,p){
if(!f||!g){
var t,E,s=[],r=[],x=j.length;
if(!(E=f)){
E=c||"*";
var u=
l.nodeType?[l]:l,y=[];
t=0;
for(var z=u.length;
t<z;
t++)B(E,u[t],y,f);
E=y
}u=b&&(f||!c)?La(E,s,b,l,p):E;
y=d?g||(f?b:x||e)?[]:j:u;
d&&d(u,y,l,p);
if(e){
E=La(y,r);
e(E,[],l,p);
for(l=E.length;
l--;
)if(t=E[l])y[r[l]]=!(u[r[l]]=t)
}if(f)for(l=b&&y.length;
l--;
){
if(t=y[l])f[s[l]]=!(j[s[l]]=t)
}else y=La(y===j?y.splice(x,y.length):y),g?g(null,j,y,p):ka.apply(j,y)
}
})
},fb=function(b){
var c,d,e,g=b.length,f=H.relative[b[0].type];
d=f||H.relative[" "];
for(var j=f?1:0,l=cb(function(b){
return b===c
},d,!0),p=cb(function(b){
return-1<
Yb.call(c,b)
},d,!0),t=[function(b,n,d){
return!f&&(d||n!==Ma)||((c=n).nodeType?l(b,n,d):p(b,n,d))
}];
j<g;
j++)if(d=H.relative[b[j].type])t=[cb(db(t),d)];
else{
d=H.filter[b[j].type].apply(null,b[j].matches);
if(d[J]){
for(e=++j;
e<g&&!H.relative[b[e].type];
e++);
return eb(1<j&&db(t),1<j&&b.slice(0,j-1).join("").replace(Ha,"$1"),d,j<e&&fb(b.slice(j,e)),e<g&&fb(b=b.slice(e)),e<g&&b.join(""))
}t.push(d)
}return db(t)
},ab=function(b,c,d,e,g){
var f,j,l,p,t=Ka(b);
if(!e&&1===t.length){
j=t[0]=t[0].slice(0);
if(2<j.length&&
"ID"===(l=j[0]).type&&9===c.nodeType&&!g&&H.relative[j[1].type]){
c=H.find.ID(l.matches[0].replace(ga,""),c,g)[0];
if(!c)return d;
b=b.slice(j.shift().length)
}for(f=Ja.POS.test(b)?-1:j.length-1;
0<=f;
f--){
l=j[f];
if(H.relative[p=l.type])break;
if(p=H.find[p])if(e=p(l.matches[0].replace(ga,""),gb.test(j[0].type)&&c.parentNode||c,g)){
j.splice(f,1);
b=e.length&&j.join("");
if(!b)return ka.apply(d,la.call(e,0)),d;
break
}
}
}return hb(b,t)(e,c,g,d,gb.test(b)),d
},Zb=function(){

},bb,ib,H,Na,Ga,Tb,hb,jb,ta,Ma,$b=!0,
J=("sizcache"+Math.random()).replace(".",""),Xb=String,U=Xc.document,T=U.documentElement,sa=0,ad=0,bd=[].pop,ka=[].push,la=[].slice,Yb=[].indexOf||function(b){
for(var c=0,d=this.length;
c<d;
c++)if(this[c]===b)return c;
return-1
},V=function(b,c){
return b[J]=null==c||c,b
},kb=function(){
var b={

},c=[];
return V(function(d,e){
return c.push(d)>H.cacheLength&&delete b[c.shift()],b[d]=e
},b)
},ac=kb(),Wb=kb(),bc=kb(),cc="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",lb=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+cc+")|[^:]|\\\\.)*|.*))\\)|)",Ha=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Zc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,$c=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,cd=RegExp(lb),Yc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,gb=/[\x20\t\r\n\f]*[+~]/,dd=/h\d/i,ed=/input|select|textarea|button/i,ga=/\\(?!\\)/g,
Ja={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+cc),PSEUDO:RegExp("^"+lb),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
"i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)","i")
},Z=function(b){
var c=U.createElement("div");
try{
return b(c)
}catch(d){
return!1
}finally{

}
},fd=Z(function(b){
return b.appendChild(U.createComment("")),!b.getElementsByTagName("*").length
}),gd=Z(function(b){
return b.innerHTML="<a href='#'></a>",b.firstChild&&"undefined"!==typeof b.firstChild.getAttribute&&"#"===b.firstChild.getAttribute("href")
}),
hd=Z(function(b){
b.innerHTML="<select></select>";
b=typeof b.lastChild.getAttribute("multiple");
return"boolean"!==b&&"string"!==b
}),Ub=Z(function(b){
return b.innerHTML="<div class='hidden e'></div><div class='hidden'></div>",!b.getElementsByClassName||!b.getElementsByClassName("e").length?!1:(b.lastChild.className="e",2===b.getElementsByClassName("e").length)
}),id=Z(function(b){
b.id=J+0;
b.innerHTML="<a name='"+J+"'></a><div name='"+J+"'></div>";
T.insertBefore(b,T.firstChild);
var c=U.getElementsByName&&
U.getElementsByName(J).length===2+U.getElementsByName(J+0).length;
return ib=!U.getElementById(J),T.removeChild(b),c
});
try{
la.call(T.childNodes,0)[0].nodeType
}catch(Sd){
la=function(b){
for(var c,d=[];
c=this[b];
b++)d.push(c);
return d
}
}B.matches=function(b,c){
return B(b,null,null,c)
};
B.matchesSelector=function(b,c){
return 0<B(c,null,null,[b]).length
};
Na=B.getText=function(b){
var c,d="",e=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)d+=Na(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[e];
e++)d+=Na(c);
return d
};
Ga=B.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Tb=B.contains=T.contains?function(b,c){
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
B.attr=function(b,c){
var d,e=Ga(b);
return e||(c=c.toLowerCase()),(d=H.attrHandle[c])?d(b):e||hd?b.getAttribute(c):(d=b.getAttributeNode(c),d?"boolean"==typeof b[c]?b[c]?c:null:d.specified?d.value:null:null)
};
H=B.selectors={
cacheLength:50,createPseudo:V,match:Ja,attrHandle:gd?{

}:{
href:function(b){
return b.getAttribute("href",2)
},type:function(b){
return b.getAttribute("type")
}
},find:{
ID:ib?function(b,c,d){
if("undefined"!==typeof c.getElementById&&!d)return(b=c.getElementById(b))&&b.parentNode?
[b]:[]
}:function(b,c,d){
if("undefined"!==typeof c.getElementById&&!d)return(c=c.getElementById(b))?c.id===b||"undefined"!==typeof c.getAttributeNode&&c.getAttributeNode("id").value===b?[c]:void 0:[]
},TAG:fd?function(b,c){
if("undefined"!==typeof c.getElementsByTagName)return c.getElementsByTagName(b)
}:function(b,c){
var d=c.getElementsByTagName(b);
if("*"===b){
for(var e,g=[],f=0;
e=d[f];
f++)1===e.nodeType&&g.push(e);
return g
}return d
},NAME:id&&function(b,c){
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
return b[1]=b[1].replace(ga,""),b[3]=(b[4]||b[5]||"").replace(ga,""),"~="===b[2]&&(b[3]=" "+b[3]+" "),b.slice(0,4)
},CHILD:function(b){
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||B.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&B.error(b[0]),b
},PSEUDO:function(b){
var c,d;
if(Ja.CHILD.test(b[0]))return null;
if(b[3])b[2]=b[3];
else if(c=b[4])cd.test(c)&&(d=Ka(c,!0))&&(d=c.indexOf(")",c.length-d)-c.length)&&(c=c.slice(0,d),b[0]=b[0].slice(0,d)),b[2]=c;
return b.slice(0,3)
}
},filter:{
ID:ib?function(b){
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
var c=ac[J][b];
return c||(c=ac(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
return c.test(b.className||"undefined"!==typeof b.getAttribute&&b.getAttribute("class")||"")
}
},ATTR:function(b,c,d){
return function(e){
e=B.attr(e,b);
return null==e?"!="===c:c?(e+="","="===
c?e===d:"!="===c?e!==d:"^="===c?d&&0===e.indexOf(d):"*="===c?d&&-1<e.indexOf(d):"$="===c?d&&e.substr(e.length-d.length)===d:"~="===c?-1<(" "+e+" ").indexOf(d):"|="===c?e===d||e.substr(0,d.length+1)===d+"-":!1):!0
}
},CHILD:function(b,c,d,e){
return"nth"===b?function(b){
var c,n;
c=b.parentNode;
if(1===d&&0===e)return!0;
if(c){
n=0;
for(c=c.firstChild;
c&&!(1===c.nodeType&&(n++,b===c));
c=c.nextSibling);

}return n-=e,n===d||0===n%d&&0<=n/d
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
var d,e=H.pseudos[b]||H.setFilters[b.toLowerCase()]||B.error("unsupported pseudo: "+b);
return e[J]?e(c):1<e.length?(d=[b,b,"",c],H.setFilters.hasOwnProperty(b.toLowerCase())?V(function(b,n){
for(var d,g=e(b,c),f=g.length;
f--;
)d=Yb.call(b,g[f]),b[d]=!(n[d]=g[f])
}):function(b){
return e(b,0,d)
}):e
}
},pseudos:{
not:V(function(b){
var c=[],d=[],e=hb(b.replace(Ha,"$1"));

return e[J]?V(function(b,c,n,d){
d=e(b,null,d,[]);
for(var m=b.length;
m--;
)if(n=d[m])b[m]=!(c[m]=n)
}):function(b,n,g){
return c[0]=b,e(c,null,g,d),!d.pop()
}
}),has:V(function(b){
return function(c){
return 0<B(b,c).length
}
}),contains:V(function(b){
return function(c){
return-1<(c.textContent||c.innerText||Na(c)).indexOf(b)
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
return!H.pseudos.empty(b)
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
},radio:ra("radio"),checkbox:ra("checkbox"),
file:ra("file"),password:ra("password"),image:ra("image"),submit:Vb("submit"),reset:Vb("reset"),button:function(b){
var c=b.nodeName.toLowerCase();
return"input"===c&&"button"===b.type||"button"===c
},input:function(b){
return ed.test(b.nodeName)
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
jb=T.compareDocumentPosition?function(b,c){
return b===c?(ta=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return ta=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var d,e,g=[],f=[];
d=b.parentNode;
e=c.parentNode;
var j=d;
if(d===e)return Ia(b,c);
if(!d)return-1;
if(!e)return 1;
for(;
j;
)g.unshift(j),j=j.parentNode;
for(j=e;
j;
)f.unshift(j),j=j.parentNode;
d=g.length;
e=f.length;
for(j=0;
j<d&&j<e;
j++)if(g[j]!==f[j])return Ia(g[j],f[j]);
return j===d?Ia(b,f[j],-1):Ia(g[j],c,1)
};
[0,0].sort(jb);
$b=!ta;
B.uniqueSort=function(b){
var c,d=1;
ta=$b;
b.sort(jb);
if(ta)for(;
c=b[d];
d++)c===b[d-1]&&b.splice(d--,1);

return b
};
B.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
hb=B.compile=function(b,c){
var d,e=[],g=[],f=bc[J][b];
if(!f){
c||(c=Ka(b));
for(d=c.length;
d--;
)f=fb(c[d]),f[J]?e.push(f):g.push(f);
var j=0<e.length,l=0<g.length,p=function(b,c,d,n,m){
var f,q,t=[],s=0,E="0",r=b&&[],x=null!=m,u=Ma,y=b||l&&H.find.TAG("*",m&&c.parentNode||c),z=sa+=null==u?1:Math.E;
for(x&&(Ma=c!==U&&c,bb=p.el);
null!=(m=y[E]);
E++){
if(l&&m){
for(f=0;
q=g[f];
f++)if(q(m,c,d)){
n.push(m);
break
}x&&(sa=z,bb=
++p.el)
}j&&((m=!q&&m)&&s--,b&&r.push(m))
}s+=E;
if(j&&E!==s){
for(f=0;
q=e[f];
f++)q(r,t,c,d);
if(b){
if(0<s)for(;
E--;
)!r[E]&&!t[E]&&(t[E]=bd.call(n));
t=La(t)
}ka.apply(n,t);
x&&!b&&0<t.length&&1<s+e.length&&B.uniqueSort(n)
}return x&&(sa=z,Ma=u),r
};
d=(p.el=0,j?V(p):p);
f=bc(b,d)
}return f
};
if(U.querySelectorAll){
var dc,jd=ab,kd=/'|\\/g,ld=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,W=[":focus"],Oa=[":active",":focus"],Pa=T.matchesSelector||T.mozMatchesSelector||T.webkitMatchesSelector||T.oMatchesSelector||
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
ab=function(b,c,d,e,g){
if(!e&&!g&&(!W||!W.test(b))){
var f,j,l=!0,p=J;
j=c;
f=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
f=Ka(b);
(l=c.getAttribute("id"))?p=l.replace(kd,"\\$&"):c.setAttribute("id",p);
p="[id='"+p+"'] ";
for(j=f.length;
j--;
)f[j]=p+f[j].join("");
j=gb.test(b)&&c.parentNode||c;
f=f.join(",")
}if(f)try{
return ka.apply(d,la.call(j.querySelectorAll(f),0)),d
}catch(t){

}finally{
l||c.removeAttribute("id")
}
}return jd(b,c,d,e,g)
};
Pa&&
(Z(function(b){
dc=Pa.call(b,"div");
try{
Pa.call(b,"[test!='']:sizzle"),Oa.push("!=",lb)
}catch(c){

}
}),Oa=RegExp(Oa.join("|")),B.matchesSelector=function(b,c){
c=c.replace(ld,"='$1']");
if(!Ga(b)&&!Oa.test(c)&&(!W||!W.test(c)))try{
var d=Pa.call(b,c);
if(d||dc||b.document&&11!==b.document.nodeType)return d
}catch(e){

}return 0<B(c,null,null,[b]).length
})
}H.pseudos.nth=H.pseudos.eq;
H.filters=Zb.prototype=H.pseudos;
H.setFilters=new Zb;
B.attr=e.attr;
e.find=B;
e.expr=B.selectors;
e.expr[":"]=e.expr.pseudos;
e.unique=
B.uniqueSort;
e.text=B.getText;
e.isXMLDoc=B.isXML;
e.contains=B.contains;
var md=/Until$/,nd=/^(?:parents|prev(?:Until|All))/,wc=/^.[^:#\[\.,]*$/,ec=e.expr.match.needsContext,od={
children:!0,contents:!0,next:!0,prev:!0
};
e.fn.extend({
find:function(b){
var c,d,g,f,j,l,p=this;
if("string"!=typeof b)return e(b).filter(function(){
c=0;
for(d=p.length;
c<d;
c++)if(e.contains(p[c],this))return!0
});
l=this.pushStack("","find",b);
c=0;
for(d=this.length;
c<d;
c++)if(g=l.length,e.find(b,this[c],l),0<c)for(f=g;
f<l.length;
f++)for(j=
0;
j<g;
j++)if(l[j]===l[f]){
l.splice(f--,1);
break
}return l
},has:function(b){
var c,d=e(b,this),g=d.length;
return this.filter(function(){
for(c=0;
c<g;
c++)if(e.contains(this,d[c]))return!0
})
},not:function(b){
return this.pushStack(p(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(p(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?ec.test(b)?0<=e(b,this.context).index(this[0]):0<e.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,g=0,f=this.length,
j=[],l=ec.test(b)||"string"!=typeof b?e(b,c||this.context):0;
g<f;
g++)for(d=this[g];
d&&d.ownerDocument&&d!==c&&11!==d.nodeType;
){
if(l?-1<l.index(d):e.find.matchesSelector(d,b)){
j.push(d);
break
}d=d.parentNode
}return j=1<j.length?e.unique(j):j,this.pushStack(j,"closest",b)
},index:function(b){
return b?"string"==typeof b?e.inArray(this[0],e(b)):e.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var d="string"==typeof b?e(b,c):e.makeArray(b&&b.nodeType?
[b]:b),g=e.merge(this.get(),d);
return this.pushStack(l(d[0])||l(g[0])?g:e.unique(g))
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
return r(b,"nextSibling")
},prev:function(b){
return r(b,"previousSibling")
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
return md.test(b)||
(g=d),g&&"string"==typeof g&&(f=e.filter(g,f)),f=1<this.length&&!od[b]?e.unique(f):f,1<this.length&&nd.test(b)&&(f=f.reverse()),this.pushStack(f,b,X.call(arguments).join(","))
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
var sb="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",pd=/ jQuery\d+="(?:null|\d+)"/g,mb=/^\s+/,fc=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,gc=/<([\w:]+)/,qd=/<tbody/i,rd=/<|&#?\w+;
/,sd=/<(?:script|style|link)/i,td=/<(?:script|object|embed|option|style)/i,nb=RegExp("<(?:"+sb+")[\\s/>]","i"),tb=/^(?:checkbox|radio)$/,
hc=/checked\s*(?:[^=]|=\s*.checked.)/i,ud=/\/(java|ecma)script/i,vd=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,S={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},ic=s(z),ob=ic.appendChild(z.createElement("div"));
S.optgroup=
S.option;
S.tbody=S.tfoot=S.colgroup=S.caption=S.thead;
S.th=S.td;
e.support.htmlSerialize||(S._default=[1,"X<div>","</div>"]);
e.fn.extend({
text:function(b){
return e.access(this,function(b){
return b===c?e.text(this):this.empty().append((this[0]&&this[0].ownerDocument||z).createTextNode(b))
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
if(!l(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this)
});
if(arguments.length){
var b=e.clean(arguments);
return this.pushStack(e.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!l(this[0]))return this.domManip(arguments,!1,function(b){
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

},g=0,n=this.length;
if(b===c)return 1===d.nodeType?d.innerHTML.replace(pd,""):c;
if("string"==typeof b&&!sd.test(b)&&(e.support.htmlSerialize||!nb.test(b))&&(e.support.leadingWhitespace||!mb.test(b))&&
!S[(gc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(fc,"<$1></$2>");
try{
for(;
g<n;
g++)d=this[g]||{

},1===d.nodeType&&(e.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(f){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return l(this[0])?this.length?this.pushStack(e(e.isFunction(b)?b():b),"replaceWith",b):this:e.isFunction(b)?this.each(function(c){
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
var f,j,l,p=0,t=b[0],s=[],r=this.length;
if(!e.support.checkClone&&1<r&&"string"==typeof t&&hc.test(t))return this.each(function(){
e(this).domManip(b,d,g)
});
if(e.isFunction(t))return this.each(function(f){
var j=e(this);
b[0]=t.call(this,f,d?j.html():c);
j.domManip(b,d,g)
});
if(this[0]){
f=e.buildFragment(b,this,s);
l=f.fragment;

j=l.firstChild;
1===l.childNodes.length&&(l=j);
if(j){
d=d&&e.nodeName(j,"tr");
for(f=f.cacheable||r-1;
p<r;
p++)g.call(d&&e.nodeName(this[p],"table")?this[p].getElementsByTagName("tbody")[0]||this[p].appendChild(this[p].ownerDocument.createElement("tbody")):this[p],p===f?l:e.clone(l,!0,!0))
}l=j=null;
s.length&&e.each(s,function(b,c){
c.src?e.ajax?e.ajax({
url:c.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):e.error("no ajax"):e.globalEval((c.text||c.textContent||c.innerHTML||"").replace(vd,
""));
c.parentNode&&c.parentNode.removeChild(c)
})
}return this
}
});
e.buildFragment=function(b,d,g){
var f,j,l,p=b[0];
return d=d||z,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof p&&512>p.length&&d===z&&"<"===p.charAt(0)&&!td.test(p)&&(e.support.checkClone||!hc.test(p))&&(e.support.html5Clone||!nb.test(p))&&(j=!0,f=e.fragments[p],l=f!==c),f||(f=d.createDocumentFragment(),e.clean(b,d,f,g),j&&(e.fragments[p]=l&&f)),{
fragment:f,cacheable:j
}
};
e.fragments={

};
e.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
e.fn[b]=function(d){
var g,f=0,j=[];
d=e(d);
var l=d.length;
g=1===this.length&&this[0].parentNode;
if((null==g||g&&11===g.nodeType&&1===g.childNodes.length)&&1===l)return d[c](this[0]),this;
for(;
f<l;
f++)g=(0<f?this.clone(!0):this).get(),e(d[f])[c](g),j=j.concat(g);
return this.pushStack(j,b,d.selector)
}
});
e.extend({
clone:function(b,c,d){
var g,f,j,l;
e.support.html5Clone||e.isXMLDoc(b)||!nb.test("<"+b.nodeName+
">")?l=b.cloneNode(!0):(ob.innerHTML=b.outerHTML,ob.removeChild(l=ob.firstChild));
if((!e.support.noCloneEvent||!e.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!e.isXMLDoc(b)){
t(b,l);
g=u(b);
f=u(l);
for(j=0;
g[j];
++j)f[j]&&t(g[j],f[j])
}if(c&&(x(b,l),d)){
g=u(b);
f=u(l);
for(j=0;
g[j];
++j)x(g[j],f[j])
}return l
},clean:function(b,c,d,g){
var f,j,l,p,t,r,x,u=c===z&&ic,A=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=z;
for(f=0;
null!=(l=b[f]);
f++)if("number"==typeof l&&(l+=""),l){
if("string"==
typeof l)if(rd.test(l)){
u=u||s(c);
r=c.createElement("div");
u.appendChild(r);
l=l.replace(fc,"<$1></$2>");
j=(gc.exec(l)||["",""])[1].toLowerCase();
p=S[j]||S._default;
t=p[0];
for(r.innerHTML=p[1]+l+p[2];
t--;
)r=r.lastChild;
if(!e.support.tbody){
t=qd.test(l);
p="table"===j&&!t?r.firstChild&&r.firstChild.childNodes:"<table>"===p[1]&&!t?r.childNodes:[];
for(j=p.length-1;
0<=j;
--j)e.nodeName(p[j],"tbody")&&!p[j].childNodes.length&&p[j].parentNode.removeChild(p[j])
}!e.support.leadingWhitespace&&mb.test(l)&&r.insertBefore(c.createTextNode(mb.exec(l)[0]),
r.firstChild);
l=r.childNodes;
r.parentNode.removeChild(r)
}else l=c.createTextNode(l);
l.nodeType?A.push(l):e.merge(A,l)
}r&&(l=r=u=null);
if(!e.support.appendChecked)for(f=0;
null!=(l=A[f]);
f++)e.nodeName(l,"input")?y(l):"undefined"!=typeof l.getElementsByTagName&&e.grep(l.getElementsByTagName("input"),y);
if(d){
b=function(b){
if(!b.type||ud.test(b.type))return g?g.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(f=0;
null!=(l=A[f]);
f++)if(!e.nodeName(l,"script")||!b(l))d.appendChild(l),
"undefined"!=typeof l.getElementsByTagName&&(x=e.grep(e.merge([],l.getElementsByTagName("script")),b),A.splice.apply(A,[f+1,0].concat(x)),f+=x.length)
}return A
},cleanData:function(b,c){
for(var d,g,f,j,l=0,p=e.expando,t=e.cache,s=e.support.deleteExpando,r=e.event.special;
null!=(f=b[l]);
l++)if(c||e.acceptData(f))if(d=(g=f[p])&&t[g]){
if(d.events)for(j in d.events)r[j]?e.event.remove(f,j):e.removeEvent(f,j,d.handle);
t[g]&&(delete t[g],s?delete f[p]:f.removeAttribute?f.removeAttribute(p):f[p]=null,e.deletedIds.push(g))
}
}
});

var Qa,aa;
e.uaMatch=function(b){
b=b.toLowerCase();
b=/(chrome)[ \/]([\w.]+)/.exec(b)||/(webkit)[ \/]([\w.]+)/.exec(b)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(b)||/(msie) ([\w.]+)/.exec(b)||0>b.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(b)||[];
return{
browser:b[1]||"",version:b[2]||"0"
}
};
Qa=e.uaMatch(Bc.userAgent);
aa={

};
Qa.browser&&(aa[Qa.browser]=!0,aa.version=Qa.version);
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
var c=b(z);
return b
};
var N,ia,ja,pb=/alpha\([^)]*\)/i,wd=/opacity=([^)]*)/,xd=/^(top|right|bottom|left)$/,yd=/^(none|table(?!-c[ea]).+)/,jc=/^margin/,xc=RegExp("^("+Aa+")(.*)$","i"),ua=RegExp("^("+Aa+")(?!px)[a-z%]+$","i"),zd=RegExp("^([-+])=("+Aa+")","i"),Ta={

},Ad={
position:"absolute",
visibility:"hidden",display:"block"
},kc={
letterSpacing:0,fontWeight:400
},ba=["Top","Right","Bottom","Left"],ub=["Webkit","O","Moz","ms"],Bd=e.fn.toggle;
e.fn.extend({
css:function(b,d){
return e.access(this,function(b,d,g){
return g!==c?e.style(b,d,g):e.css(b,d)
},b,d,1<arguments.length)
},show:function(){
return F(this,!0)
},hide:function(){
return F(this)
},toggle:function(b,c){
var d="boolean"==typeof b;
return e.isFunction(b)&&e.isFunction(c)?Bd.apply(this,arguments):this.each(function(){
(d?b:I(this))?e(this).show():
e(this).hide()
})
}
});
e.extend({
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
"float":e.support.cssFloat?"cssFloat":"styleFloat"
},style:function(b,d,g,f){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var j,l,p,t=e.camelCase(d),s=b.style;
d=e.cssProps[t]||(e.cssProps[t]=K(s,t));
p=e.cssHooks[d]||e.cssHooks[t];
if(g===c)return p&&"get"in p&&(j=p.get(b,
!1,f))!==c?j:s[d];
l=typeof g;
"string"===l&&(j=zd.exec(g))&&(g=(j[1]+1)*j[2]+parseFloat(e.css(b,d)),l="number");
if(!(null==g||"number"===l&&isNaN(g)))if("number"===l&&!e.cssNumber[t]&&(g+="px"),!p||!("set"in p)||(g=p.set(b,g,f))!==c)try{
s[d]=g
}catch(r){

}
}
},css:function(b,d,g,f){
var j,l,p,t=e.camelCase(d);
return d=e.cssProps[t]||(e.cssProps[t]=K(b.style,t)),p=e.cssHooks[d]||e.cssHooks[t],p&&"get"in p&&(j=p.get(b,!0,f)),j===c&&(j=N(b,d)),"normal"===j&&d in kc&&(j=kc[d]),g||f!==c?(l=parseFloat(j),g||
e.isNumeric(l)?l||0:j):j
},swap:function(b,c,d){
var e,g={

};
for(e in c)g[e]=b.style[e],b.style[e]=c[e];
d=d.call(b);
for(e in c)b.style[e]=g[e];
return d
}
});
b.getComputedStyle?N=function(c,d){
var g,f,j,l,p=b.getComputedStyle(c,null),t=c.style;
return p&&(g=p[d],""===g&&!e.contains(c.ownerDocument,c)&&(g=e.style(c,d)),ua.test(g)&&jc.test(d)&&(f=t.width,j=t.minWidth,l=t.maxWidth,t.minWidth=t.maxWidth=t.width=g,g=p.width,t.width=f,t.minWidth=j,t.maxWidth=l)),g
}:z.documentElement.currentStyle&&(N=function(b,
c){
var d,e,g=b.currentStyle&&b.currentStyle[c],f=b.style;
return null==g&&f&&f[c]&&(g=f[c]),ua.test(g)&&!xd.test(c)&&(d=f.left,e=b.runtimeStyle&&b.runtimeStyle.left,e&&(b.runtimeStyle.left=b.currentStyle.left),f.left="fontSize"===c?"1em":g,g=f.pixelLeft+"px",f.left=d,e&&(b.runtimeStyle.left=e)),""===g?"auto":g
});
e.each(["height","width"],function(b,c){
e.cssHooks[c]={
get:function(b,d,g){
if(d)return 0===b.offsetWidth&&yd.test(N(b,"display"))?e.swap(b,Ad,function(){
return xb(b,c,g)
}):xb(b,c,g)
},set:function(b,
d,g){
return A(b,d,g?wb(b,c,g,e.support.boxSizing&&"border-box"===e.css(b,"boxSizing")):0)
}
}
});
e.support.opacity||(e.cssHooks.opacity={
get:function(b,c){
return wd.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var d=b.style,g=b.currentStyle,f=e.isNumeric(c)?"alpha(opacity="+100*c+")":"",j=g&&g.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===e.trim(j.replace(pb,""))&&d.removeAttribute&&(d.removeAttribute("filter"),g&&!g.filter)))d.filter=
pb.test(j)?j.replace(pb,f):j+" "+f
}
});
e(function(){
e.support.reliableMarginRight||(e.cssHooks.marginRight={
get:function(b,c){
return e.swap(b,{
display:"inline-block"
},function(){
if(c)return N(b,"marginRight")
})
}
});
!e.support.pixelPosition&&e.fn.position&&e.each(["top","left"],function(b,c){
e.cssHooks[c]={
get:function(b,d){
if(d){
var g=N(b,c);
return ua.test(g)?e(b).position()[c]+"px":g
}
}
}
})
});
e.expr&&e.expr.filters&&(e.expr.filters.hidden=function(b){
return 0===b.offsetWidth&&0===b.offsetHeight||!e.support.reliableHiddenOffsets&&
"none"===(b.style&&b.style.display||N(b,"display"))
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
jc.test(b)||(e.cssHooks[b+c].set=A)
});
var Cd=/%20/g,yc=/\[\]$/,lc=/\r?\n/g,Dd=/^(?:color|date|datetime|datetime-local|email|hidden|month|number|password|range|search|tel|text|time|url|week)$/i,
Ed=/^(?:select|textarea)/i;
e.fn.extend({
serialize:function(){
return e.param(this.serializeArray())
},serializeArray:function(){
return this.map(function(){
return this.elements?e.makeArray(this.elements):this
}).filter(function(){
return this.name&&!this.disabled&&(this.checked||Ed.test(this.nodeName)||Dd.test(this.type))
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
var g,f=[],j=function(b,c){
c=e.isFunction(c)?c():null==c?"":c;
f[f.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=e.ajaxSettings&&e.ajaxSettings.traditional);
if(e.isArray(b)||b.jquery&&!e.isPlainObject(b))e.each(b,function(){
j(this.name,this.value)
});
else for(g in b)Ua(g,b[g],d,j);
return f.join("&").replace(Cd,"+")
};
var ma,ha,Fd=/#.*$/,Gd=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Hd=/^(?:GET|HEAD)$/,Id=/^\/\//,mc=/\?/,Jd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Kd=/([?&])_=[^&]*/,nc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,oc=e.fn.load,Va={

},pc={

},qc=["*/"]+["*"];
try{
ha=Ac.href
}catch(Td){
ha=z.createElement("a"),ha.href="",ha=ha.href
}ma=nc.exec(ha.toLowerCase())||[];
e.fn.load=function(b,d,g){
if("string"!=typeof b&&oc)return oc.apply(this,arguments);
if(!this.length)return this;
var f,j,l,p=this,t=b.indexOf(" ");
return 0<=t&&(f=b.slice(t,b.length),b=b.slice(0,t)),e.isFunction(d)?(g=d,d=c):d&&"object"==typeof d&&(j="POST"),e.ajax({
url:b,type:j,dataType:"html",
data:d,complete:function(b,c){
g&&p.each(g,l||[b.responseText,c,b])
}
}).done(function(b){
l=arguments;
p.html(f?e("<div>").append(b.replace(Jd,"")).find(f):b)
}),this
};
e.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
e.fn[c]=function(b){
return this.on(c,b)
}
});
e.each(["get","post"],function(b,d){
e[d]=function(b,g,f,j){
return e.isFunction(g)&&(j=j||f,f=g,g=c),e.ajax({
type:d,url:b,data:g,success:f,dataType:j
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
return c?zb(b,e.ajaxSettings):(c=b,b=e.ajaxSettings),zb(b,c),b
},ajaxSettings:{
url:ha,isLocal:/^(?:about|app|app\-storage|.+\-extension|file|res|widget):$/.test(ma[1]),global:!0,type:"GET",contentType:"application/x-www-form-urlencoded;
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
},ajaxPrefilter:yb(Va),ajaxTransport:yb(pc),ajax:function(b,d){
function g(b,d,n,m){
var l,q,s,x,E,Q=d;
if(2!==C){
C=2;
t&&clearTimeout(t);
p=c;
j=m||"";
D.readyState=0<b?4:0;
if(n){
x=u;
m=D;
var R,B,F,H,J=x.contents,G=x.dataTypes,N=x.responseFields;
for(B in N)B in n&&(m[N[B]]=n[B]);
for(;
"*"===G[0];
)G.shift(),
R===c&&(R=x.mimeType||m.getResponseHeader("content-type"));
if(R)for(B in J)if(J[B]&&J[B].test(R)){
G.unshift(B);
break
}if(G[0]in n)F=G[0];
else{
for(B in n){
if(!G[0]||x.converters[B+" "+G[0]]){
F=B;
break
}H||(H=B)
}F=F||H
}x=n=F?(F!==G[0]&&G.unshift(F),n[F]):void 0
}if(200<=b&&300>b||304===b)if(u.ifModified&&(E=D.getResponseHeader("Last-Modified"),E&&(e.lastModified[f]=E),E=D.getResponseHeader("Etag"),E&&(e.etag[f]=E)),304===b)Q="notmodified",l=!0;
else{
var P;
a:{
l=u;
q=x;
var M,Q=l.dataTypes.slice();
n=Q[0];
R=
{

};
B=0;
l.dataFilter&&(q=l.dataFilter(q,l.dataType));
if(Q[1])for(P in l.converters)R[P.toLowerCase()]=l.converters[P];
for(;
s=Q[++B];
)if("*"!==s){
if("*"!==n&&n!==s){
P=R[n+" "+s]||R["* "+s];
if(!P)for(M in R)if(E=M.split(" "),E[1]===s&&(P=R[n+" "+E[0]]||R["* "+E[0]])){
!0===P?P=R[M]:!0!==R[M]&&(s=E[0],Q.splice(B--,0,s));
break
}if(!0!==P)if(P&&l["throws"])q=P(q);
else try{
q=P(q)
}catch(O){
P={
state:"parsererror",error:P?O:"No conversion from "+n+" to "+s
};
break a
}
}n=s
}P={
state:"success",data:q
}
}l=P;
Q=l.state;

q=l.data;
s=l.error;
l=!s
}else if(s=Q,!Q||b)Q="error",0>b&&(b=0);
D.status=b;
D.statusText=(d||Q)+"";
l?A.resolveWith(y,[q,Q,D]):A.rejectWith(y,[D,Q,s]);
D.statusCode(K);
K=c;
r&&z.trigger("ajax"+(l?"Success":"Error"),[D,u,l?q:s]);
I.fireWith(y,[D,Q]);
r&&(z.trigger("ajaxComplete",[D,u]),--e.active||e.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var f,j,l,p,t,s,r,x,u=e.ajaxSetup({

},d),y=u.context||u,z=y!==u&&(y.nodeType||y instanceof e)?e(y):e.event,A=e.Deferred(),I=e.Callbacks("once memory"),
K=u.statusCode||{

},B={

},F={

},C=0,H="canceled",D={
readyState:0,setRequestHeader:function(b,c){
if(!C){
var d=b.toLowerCase();
b=F[d]=F[d]||b;
B[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===C?j:null
},getResponseHeader:function(b){
var d;
if(2===C){
if(!l)for(l={

};
d=Gd.exec(j);
)l[d[1].toLowerCase()]=d[2];
d=l[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return C||(u.mimeType=b),this
},abort:function(b){
return b=b||H,p&&p.abort(b),g(0,b),this
}
};
A.promise(D);
D.success=D.done;

D.error=D.fail;
D.complete=I.add;
D.statusCode=function(b){
if(b){
var c;
if(2>C)for(c in b)K[c]=[K[c],b[c]];
else c=b[D.status],D.always(c)
}return this
};
u.url=((b||u.url)+"").replace(Fd,"").replace(Id,ma[1]+"//");
u.dataTypes=e.trim(u.dataType||"*").toLowerCase().split(ca);
null==u.crossDomain&&(s=nc.exec(u.url.toLowerCase())||!1,u.crossDomain=s&&s.join(":")+(s[3]?"":"http:"===s[1]?80:443)!==ma.join(":")+(ma[3]?"":"http:"===ma[1]?80:443));
u.data&&u.processData&&"string"!=typeof u.data&&(u.data=e.param(u.data,
u.traditional));
va(Va,u,d,D);
if(2===C)return D;
r=u.global;
u.type=u.type.toUpperCase();
u.hasContent=!Hd.test(u.type);
r&&0===e.active++&&e.event.trigger("ajaxStart");
if(!u.hasContent&&(u.data&&(u.url+=(mc.test(u.url)?"&":"?")+u.data,delete u.data),f=u.url,!1===u.cache)){
s=e.now();
var J=u.url.replace(Kd,"$1_="+s);
u.url=J+(J===u.url?(mc.test(u.url)?"&":"?")+"_="+s:"")
}(u.data&&u.hasContent&&!1!==u.contentType||d.contentType)&&D.setRequestHeader("Content-Type",u.contentType);
u.ifModified&&(f=f||u.url,
e.lastModified[f]&&D.setRequestHeader("If-Modified-Since",e.lastModified[f]),e.etag[f]&&D.setRequestHeader("If-None-Match",e.etag[f]));
D.setRequestHeader("Accept",u.dataTypes[0]&&u.accepts[u.dataTypes[0]]?u.accepts[u.dataTypes[0]]+("*"!==u.dataTypes[0]?", "+qc+";
 q=0.01":""):u.accepts["*"]);
for(x in u.headers)D.setRequestHeader(x,u.headers[x]);
if(!u.beforeSend||!1!==u.beforeSend.call(y,D,u)&&2!==C){
H="abort";
for(x in{
success:1,error:1,complete:1
})D[x](u[x]);
if(p=va(pc,u,d,D)){
D.readyState=1;
r&&z.trigger("ajaxSend",
[D,u]);
u.async&&0<u.timeout&&(t=setTimeout(function(){
D.abort("timeout")
},u.timeout));
try{
C=1,p.send(B,g)
}catch(G){
if(2>C)g(-1,G);
else throw G;

}
}else g(-1,"No Transport");
return D
}return D.abort()
},active:0,lastModified:{

},etag:{

}
});
var rc=[],Ld=/\?/,Ra=/(=)\?(?=&|$)|\?\?/,Md=e.now();
e.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var b=rc.pop()||e.expando+"_"+Md++;
return this[b]=!0,b
}
});
e.ajaxPrefilter("json jsonp",function(d,g,f){
var j,l,p,t=d.data,s=d.url,r=!1!==d.jsonp,u=r&&Ra.test(s),
x=r&&!u&&"string"==typeof t&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Ra.test(t);
if("jsonp"===d.dataTypes[0]||u||x)return j=d.jsonpCallback=e.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,l=b[j],u?d.url=s.replace(Ra,"$1"+j):x?d.data=t.replace(Ra,"$1"+j):r&&(d.url+=(Ld.test(s)?"&":"?")+d.jsonp+"="+j),d.converters["script json"]=function(){
return p||e.error(j+" was not called"),p[0]
},d.dataTypes[0]="json",b[j]=function(){
p=arguments
},f.always(function(){
b[j]=
l;
d[j]&&(d.jsonpCallback=g.jsonpCallback,rc.push(j));
p&&e.isFunction(l)&&l(p[0]);
p=l=c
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
z.head||z.getElementsByTagName("head")[0]||z.documentElement;
return{
send:function(e,f){
d=z.createElement("script");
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
var na,qb=b.ActiveXObject?function(){
for(var b in na)na[b](0,
1)
}:!1,Nd=0;
e.ajaxSettings.xhr=b.ActiveXObject?function(){
var c;
if(!(c=!this.isLocal&&Ab()))a:{
try{
c=new b.ActiveXObject("Microsoft.XMLHTTP");
break a
}catch(d){

}c=void 0
}return c
}:Ab;
var rb=e.ajaxSettings.xhr();
e.extend(e.support,{
ajax:!!rb,cors:!!rb&&"withCredentials"in rb
});
e.support.ajax&&e.ajaxTransport(function(d){
if(!d.crossDomain||e.support.cors){
var g;
return{
send:function(f,j){
var l,p,t=d.xhr();
d.username?t.open(d.type,d.url,d.async,d.username,d.password):t.open(d.type,d.url,d.async);
if(d.xhrFields)for(p in d.xhrFields)t[p]=
d.xhrFields[p];
d.mimeType&&t.overrideMimeType&&t.overrideMimeType(d.mimeType);
!d.crossDomain&&!f["X-Requested-With"]&&(f["X-Requested-With"]="XMLHttpRequest");
try{
for(p in f)t.setRequestHeader(p,f[p])
}catch(s){

}t.send(d.hasContent&&d.data||null);
g=function(b,f){
var p,q,s,r,u;
try{
if(g&&(f||4===t.readyState))if(g=c,l&&(t.onreadystatechange=e.noop,qb&&delete na[l]),f)4!==t.readyState&&t.abort();
else{
p=t.status;
s=t.getAllResponseHeaders();
r={

};
(u=t.responseXML)&&u.documentElement&&(r.xml=u);
try{
r.text=
t.responseText
}catch(x){

}try{
q=t.statusText
}catch(y){
q=""
}!p&&d.isLocal&&!d.crossDomain?p=r.text?200:404:1223===p&&(p=204)
}
}catch(E){
f||j(-1,E)
}r&&j(p,q,r,s)
};
d.async?4===t.readyState?setTimeout(g,0):(l=++Nd,qb&&(na||(na={

},e(b).unload(qb)),na[l]=g),t.onreadystatechange=g):g()
},abort:function(){
g&&g(0,1)
}
}
}
});
var wa,Sa,Od=/^(?:toggle|show|hide)$/,Pd=RegExp("^(?:([-+])=|)("+Aa+")([a-z%]*)$","i"),Qd=/queueHooks$/,xa=[function(b,c,d){
var g,f,j,l,p,t,s=this,r=b.style,u={

},x=[],y=b.nodeType&&I(b);
d.queue||
(p=e._queueHooks(b,"fx"),null==p.unqueued&&(p.unqueued=0,t=p.empty.fire,p.empty.fire=function(){
p.unqueued||t()
}),p.unqueued++,s.always(function(){
s.always(function(){
p.unqueued--;
e.queue(b,"fx").length||p.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[r.overflow,r.overflowX,r.overflowY],"inline"===e.css(b,"display")&&"none"===e.css(b,"float")&&(!e.support.inlineBlockNeedsLayout||"inline"===vb(b.nodeName)?r.display="inline-block":r.zoom=1));
d.overflow&&(r.overflow="hidden",
e.support.shrinkWrapBlocks||s.done(function(){
r.overflow=d.overflow[0];
r.overflowX=d.overflow[1];
r.overflowY=d.overflow[2]
}));
for(g in c)f=c[g],Od.exec(f)&&(delete c[g],f!==(y?"hide":"show")&&x.push(g));
if(f=x.length){
j=e._data(b,"fxshow")||e._data(b,"fxshow",{

});
y?e(b).show():s.done(function(){
e(b).hide()
});
s.done(function(){
var c;
e.removeData(b,"fxshow",!0);
for(c in u)e.style(b,c,u[c])
});
for(g=0;
g<f;
g++)c=x[g],l=s.createTween(c,y?j[c]:0),u[c]=j[c]||e.style(b,c),c in j||(j[c]=l.start,y&&(l.end=l.start,
l.start="width"===c||"height"===c?1:0))
}
}],pa={
"*":[function(b,c){
var d,g,f=this.createTween(b,c),j=Pd.exec(c),l=f.cur(),p=+l||0,t=1,s=20;
if(j){
d=+j[2];
g=j[3]||(e.cssNumber[b]?"":"px");
if("px"!==g&&p){
p=e.css(f.elem,b,!0)||d||1;
do t=t||".5",p/=t,e.style(f.elem,b,p+g);
while(t!==(t=f.cur()/l)&&1!==t&&--s)
}f.unit=g;
f.start=p;
f.end=j[1]?p+(j[1]+1)*d:d
}return f
}]
};
e.Animation=e.extend(Cb,{
tweener:function(b,c){
e.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,g=0,f=b.length;
g<f;
g++)d=b[g],pa[d]=pa[d]||
[],pa[d].unshift(c)
},prefilter:function(b,c){
c?xa.unshift(b):xa.push(b)
}
});
e.Tween=M;
M.prototype={
constructor:M,init:function(b,c,d,g,f,j){
this.elem=b;
this.prop=d;
this.easing=f||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=g;
this.unit=j||(e.cssNumber[d]?"":"px")
},cur:function(){
var b=M.propHooks[this.prop];
return b&&b.get?b.get(this):M.propHooks._default.get(this)
},run:function(b){
var c,d=M.propHooks[this.prop];
return this.options.duration?this.pos=c=e.easing[this.easing](b,this.options.duration*
b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),d&&d.set?d.set(this):M.propHooks._default.set(this),this
}
};
M.prototype.init.prototype=M.prototype;
M.propHooks={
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
M.propHooks.scrollTop=M.propHooks.scrollLeft={
set:function(b){
b.elem.nodeType&&b.elem.parentNode&&(b.elem[b.prop]=b.now)
}
};
e.each(["toggle","show","hide"],function(b,c){
var d=e.fn[c];
e.fn[c]=function(g,f,j){
return null==g||"boolean"==typeof g||!b&&e.isFunction(g)&&e.isFunction(f)?d.apply(this,arguments):this.animate(ya(c,!0),g,f,j)
}
});
e.fn.extend({
fadeTo:function(b,c,d,g){
return this.filter(I).css("opacity",
0).show().end().animate({
opacity:c
},b,d,g)
},animate:function(b,c,d,g){
var f=e.isEmptyObject(b),j=e.speed(c,d,g);
c=function(){
var c=Cb(this,e.extend({

},b),j);
f&&c.stop(!0)
};
return f||!1===j.queue?this.each(c):this.queue(j.queue,c)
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
l[d].stop&&Qd.test(d)&&f(l[d]);
for(d=j.length;
d--;
)j[d].elem===this&&(null==b||j[d].queue===b)&&(j[d].anim.stop(g),c=!1,j.splice(d,1));
(c||!g)&&e.dequeue(this,b)
})
}
});
e.each({
slideDown:ya("show"),slideUp:ya("hide"),slideToggle:ya("toggle"),fadeIn:{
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
e.fx=M.prototype.init;
e.fx.tick=function(){
for(var b,c=e.timers,
d=0;
d<c.length;
d++)b=c[d],!b()&&c[d]===b&&c.splice(d--,1);
c.length||e.fx.stop()
};
e.fx.timer=function(b){
b()&&e.timers.push(b)&&!Sa&&(Sa=setInterval(e.fx.tick,e.fx.interval))
};
e.fx.interval=13;
e.fx.stop=function(){
clearInterval(Sa);
Sa=null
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
var d,g,f,j,l,p,t,s={
top:0,left:0
},r=this[0],u=r&&r.ownerDocument;
if(u)return(g=u.body)===r?e.offset.bodyOffset(r):(d=u.documentElement,e.contains(d,r)?("undefined"!=typeof r.getBoundingClientRect&&(s=r.getBoundingClientRect()),f=Db(u),j=d.clientTop||g.clientTop||0,l=d.clientLeft||g.clientLeft||0,p=f.pageYOffset||d.scrollTop,t=f.pageXOffset||d.scrollLeft,{
top:s.top+p-j,left:s.left+t-l
}):s)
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
var f=e(b),j=f.offset(),l=e.css(b,"top"),p=e.css(b,"left"),t={

},s={

},r,u;
("absolute"===g||"fixed"===g)&&-1<e.inArray("auto",[l,p])?(s=f.position(),r=s.top,u=s.left):(r=parseFloat(l)||0,u=parseFloat(p)||0);
e.isFunction(c)&&(c=c.call(b,d,j));
null!=
c.top&&(t.top=c.top-j.top+r);
null!=c.left&&(t.left=c.left-j.left+u);
"using"in c?c.using.call(b,t):f.css(t)
}
};
e.fn.extend({
position:function(){
if(this[0]){
var b=this[0],c=this.offsetParent(),d=this.offset(),g=sc.test(c[0].nodeName)?{
top:0,left:0
}:c.offset();
return d.top-=parseFloat(e.css(b,"marginTop"))||0,d.left-=parseFloat(e.css(b,"marginLeft"))||0,g.top+=parseFloat(e.css(c[0],"borderTopWidth"))||0,g.left+=parseFloat(e.css(c[0],"borderLeftWidth"))||0,{
top:d.top-g.top,left:d.left-g.left
}
}
},offsetParent:function(){
return this.map(function(){
for(var b=
this.offsetParent||z.body;
b&&!sc.test(b.nodeName)&&"static"===e.css(b,"position");
)b=b.offsetParent;
return b||z.body
})
}
});
e.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,d){
var g=/Y/.test(d);
e.fn[b]=function(f){
return e.access(this,function(b,f,j){
var l=Db(b);
if(j===c)return l?d in l?l[d]:l.document.documentElement[f]:b[f];
l?l.scrollTo(g?e(l).scrollLeft():j,g?j:e(l).scrollTop()):b[f]=j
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
e.fn[f]=function(f,j){
var l=arguments.length&&(g||"boolean"!=typeof f),p=g||(!0===f||!0===j?"margin":"border");
return e.access(this,function(d,g,f){
var j;
return e.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(j=d.documentElement,Math.max(d.body["scroll"+b],j["scroll"+b],d.body["offset"+b],j["offset"+b],j["client"+b])):f===c?e.css(d,g,f,p):e.style(d,g,f,p)
},d,l?f:c,l,null)
}
})
});
b.jQuery=b.$=e;
"function"==typeof define&&define.amd&&define.amd.jQuery&&
define("jquery",[],function(){
return e
})
})(window);

var portraitMode=!0,mobilePortraitWidth=480,mobilePortraitHeight=640,mobileLandscapeWidth=640,mobileLandscapeHeight=480,mobileWidth=mobilePortraitWidth,mobileHeight=mobilePortraitHeight,desktopWidth=480,desktopHeight=640,w,h,multiplier,destW,destH,dynamicClickableEntityDivs={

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
for(key in advancedDivsToResize)$("#"+key).width(w),$("#"+key).height(h),$("#"+key+"-Box").css("left",(w-advancedDivsToResize[key]["box-width"])/2),$("#"+key+"-Box").css("top",(h-advancedDivsToResize[key]["box-height"])/2);

$("#ajaxbar").width(w);
$("#ajaxbar").height(h)
}function sizeHandler(){
window.scrollTo(0,1);
!("undefined"!=typeof DESKTOP_LANDING_PAGE&&DESKTOP_LANDING_PAGE)&&$("#game")&&(w=window.innerWidth,h=window.innerHeight,ig.ua.mobile?(multiplier=Math.min(h/mobileHeight,w/mobileWidth),destW=mobileWidth*multiplier,destH=mobileHeight*multiplier):(multiplier=Math.min(h/desktopHeight,w/desktopWidth),destW=desktopWidth*multiplier,destH=desktopHeight*multiplier),adjustLayers())
}
function orientationHandler(){
console.log("changing orientation ...");
switch(window.orientation){
case 0:$("#orientate").hide();
$("#game").show();
break;
case 90:$("#orientate").show();
$("#game").hide();
break;
case -90:$("#orientate").show();
$("#game").hide();
break;
case 180:$("#orientate").hide(),$("#game").show()
}sizeHandler()
}window.addEventListener("resize",function(){
sizeHandler()
},!1);
window.addEventListener("orientationchange",function(){
orientationHandler();
sizeHandler()
},!1);

document.ontouchmove=function(){
window.scrollTo(0,1)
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
var f=c[d].split("=");
if(decodeURIComponent(f[0])==b)return decodeURIComponent(f[1])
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
var j=document.createElement("object");

j.id="jukebox-flashstream-"+this.id;
j.setAttribute("type","application/x-shockwave-flash");
j.setAttribute("classid","clsid:d27cdb6e-ae6d-11cf-96b8-444553540000");
j.setAttribute("width","0");
j.setAttribute("height","0");
g.movie=d+"?x="+(Date.now?Date.now():+new Date);
g.flashvars=b.join("&amp;
");
for(f in g)b=document.createElement("param"),b.setAttribute("name",f),b.setAttribute("value",g[f]),j.appendChild(b);
c.outerHTML=j.outerHTML;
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
d,f,g=0,j=c.length;
g<j;
g++)if(f=c[g].e,c[g].m.length&&"object"===typeof c[g].m)for(var l=0,r=c[g].m.length;
l<r;
l++)if(d=c[g].m[l],""!==b.canPlayType(d)){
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
}catch(p){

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
function b(b,g,j,l){
var r=window.XDomainRequest?new XDomainRequest:new XMLHttpRequest,p;
switch(b){
case "single-metric-write":p=c+"/metric/write/"+d+"/"+g+"/"+j;
break;
case "single-metric-read":p=c+"/metric/read/single/"+d+"/"+g;
break;
case "multi-metric-write":p=c+"/metric/write";
break;
case "multi-metric-read":p=c+"/metric/read/multi/"+d+"?"+g;
break;
case "leaderboard-read":p=c+"/leaderboard/read/"+d+"?"+g;
break;
case "leaderboard-write":break;
default:console.log("no mode found")
}r.onerror=
function(){
console.log(r.responseText)
};
r.onload=function(){
var b=JSON.parse(r.responseText);
l?(console.log("passing to callback ..."),l(b)):console.log(b)
};
window.XDomainRequest?r.open("GET",p):r.open("GET",p,!0);
r.send()
}var c="https://marketjs-gamecenter.appspot.com",d="";
MarketJS.Initialize=function(b){
d=b;
MarketJS.SingleMetric.Write("InitializeGame","1")
};
MarketJS.SingleMetric={
Write:function(c,d){
b("single-metric-write",c,d)
},Read:function(c){
b("single-metric-read",c)
}
};
MarketJS.MultiMetric=
{
Write:function(b){
var g={

};
g.data=JSON.stringify(b);
g.game_key=d;
$.post(c+"/metric/write",g,function(b){
console.log("Response: "+b)
})
},Read:function(c,d,j){
var l="";
for(i=0;
i<c.length;
i++)l+="metric_name=",l+=c[i],i!=c.length-1&&(l+="&");
l+=j?"&rank_ascending=yes":"&rank_ascending=no";
console.log(l);
b("multi-metric-read",l,0,d)
}
};
MarketJS.Player={

};
MarketJS.Player.Read={
Leaderboard:function(b,g,j){
$.get(c+"/read/player/game/leaderboard/"+b+"/"+g+"/"+d,{

},j,"json")
}
};
MarketJS.Login={
Basic:function(b,
g){
var j={

};
j.game_key=d;
j.login_method="basic";
for(var l in b)j[l]=b[l];
console.log("login payload:",j);
$.post(c+"/login",j,g)
}
};
MarketJS.Leaderboard={
Write:function(b,g,j,l){
var r={

};
r.game_key=d;
r.player_key=b;
r.metric_name=g;
r.metric_value=j;
r.cumulative=l?"true":"false";
$.post(c+"/write/leaderboard",r,function(b){
console.log("Response: "+b)
})
},Read:function(c,d,j,l){
c="metric_name="+c+(d?"&rank_ascending=yes":"&rank_ascending=no");
c+="&metric_count=";
c+=j;
b("leaderboard-read",c,0,l)
}
};
MarketJS.Platform=
{
Read:function(){
var b=/iPhone/i.test(navigator.userAgent),c=/iPad/i.test(navigator.userAgent),d=/android/i.test(navigator.userAgent),l=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(navigator.userAgent);
return b?"iPhone":c?"iPad":d?"Android":l?"WebView":"Web"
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
var c=r[b];
return"string"===typeof c?c:"\\u"+("0000"+b.charCodeAt(0).toString(16)).slice(-4)
})+'"':'"'+b+'"'
}function d(b,g){
var f,r,y,K,I=j,F,A=g[b];
A&&"object"===typeof A&&"function"===typeof A.toJSON&&(A=A.toJSON(b));
"function"===typeof p&&(A=p.call(g,b,A));
switch(typeof A){
case "string":return c(A);
case "number":return isFinite(A)?String(A):"null";
case "boolean":case "null":return String(A);

case "object":if(!A)return"null";
j+=l;
F=[];
if("[object Array]"===Object.prototype.toString.apply(A)){
K=A.length;
for(f=0;
f<K;
f+=1)F[f]=d(f,A)||"null";
y=0===F.length?"[]":j?"[\n"+j+F.join(",\n"+j)+"\n"+I+"]":"["+F.join(",")+"]";
j=I;
return y
}if(p&&"object"===typeof p){
K=p.length;
for(f=0;
f<K;
f+=1)r=p[f],"string"===typeof r&&(y=d(r,A))&&F.push(c(r)+(j?": ":":")+y)
}else for(r in A)Object.hasOwnProperty.call(A,r)&&(y=d(r,A))&&F.push(c(r)+(j?": ":":")+y);
y=0===F.length?"{

}":j?"{
\n"+j+F.join(",\n"+j)+"\n"+
I+"
}":"{
"+F.join(",")+"
}";
j=I;
return y
}
}"function"!==typeof Date.prototype.toJSON&&(Date.prototype.toJSON=function(){
return isFinite(this.valueOf())?this.getUTCFullYear()+"-"+b(this.getUTCMonth()+1)+"-"+b(this.getUTCDate())+"T"+b(this.getUTCHours())+":"+b(this.getUTCMinutes())+":"+b(this.getUTCSeconds())+"Z":null
},String.prototype.toJSON=Number.prototype.toJSON=Boolean.prototype.toJSON=function(){
return this.valueOf()
});
var f=/[\u0000\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,
g=/[\\\"\x00-\x1f\x7f-\x9f\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,j,l,r={
"\b":"\\b","\t":"\\t","\n":"\\n","\f":"\\f","\r":"\\r",'"':'\\"',"\\":"\\\\"
},p;
"function"!==typeof JSON.stringify&&(JSON.stringify=function(b,c,g){
var f;
l=j="";
if("number"===typeof g)for(f=0;
f<g;
f+=1)l+=" ";
else"string"===typeof g&&(l=g);
if((p=c)&&"function"!==typeof c&&("object"!==typeof c||"number"!==typeof c.length))throw Error("JSON.stringify");
return d("",{
"":b
})
});

"function"!==typeof JSON.parse&&(JSON.parse=function(b,c){
function d(b,g){
var f,j,l=b[g];
if(l&&"object"===typeof l)for(f in l)Object.hasOwnProperty.call(l,f)&&(j=d(l,f),void 0!==j?l[f]=j:delete l[f]);
return c.call(b,g,l)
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
var j=g[b];
j||(j=g[b]=[]);
j.push(c);
return c
};
c.removeEventListener=
function(b,c){
var g=this._listeners;
if(g){
var j=g[b];
if(j)for(var l=0,r=j.length;
l<r;
l++)if(j[l]==c){
1==r?delete g[b]:j.splice(l,1);
break
}
}
};
c.removeAllEventListeners=function(b){
b?this._listeners&&delete this._listeners[b]:this._listeners=null
};
c.dispatchEvent=function(b,c){
var g=!1,j=this._listeners;
if(b&&j){
"string"==typeof b&&(b={
type:b
});
b.target=c||this;
j=j[b.type];
if(!j)return g;
for(var j=j.slice(),l=0,r=j.length;
l<r;
l++){
var p=j[l];
p instanceof Function?g=g||p.apply(null,[b]):p.handleEvent&&
(g=g||p.handleEvent(b))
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
var r=b.preloadHash[c][d],r={
target:this,type:"loadComplete",src:r.src,id:r.id,data:r.data
};
b.preloadHash[c][d]=!0;
b.onLoadComplete&&b.onLoadComplete(r);
b.dispatchEvent(r)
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
function(c,d,f,r){
c=b.registerSound(c,f,r,!1);
return null==c?!1:c
};
b.registerSound=function(d,f,l,r){
if(!b.initializeDefaultPlugins())return!1;
d instanceof Object&&(d=d.src,f=d.id,l=d.data);
var p=b.parsePath(d,"sound",f,l);
if(null==p)return!1;
null!=f&&(b.idHash[f]=p.src);
var s=null;
null!=l&&(isNaN(l.channels)?isNaN(l)||(s=parseInt(l)):s=parseInt(l.channels));
var x=b.activePlugin.register(p.src,s);
null!=x&&(null!=x.numChannels&&(s=x.numChannels),c.create(p.src,s),null==l||!isNaN(l)?l=p.data=s||c.maxPerChannel():
l.channels=p.data.channels=s||c.maxPerChannel(),null!=x.tag?p.tag=x.tag:x.src&&(p.src=x.src),null!=x.completeHandler&&(p.completeHandler=x.completeHandler),p.type=x.type);
!1!=r&&(b.preloadHash[p.src]||(b.preloadHash[p.src]=[]),b.preloadHash[p.src].push({
src:d,id:f,data:l
}),1==b.preloadHash[p.src].length&&b.activePlugin.preload(p.src,x));
return p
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
b.parsePath=function(c,d,f,r){
"string"!=typeof c&&(c=c.toString());
c=c.split(b.DELIMITER);
d={
type:d||"sound",id:f,data:r
};
f=b.getCapabilities();
r=0;
for(var p=c.length;
r<p;
r++){
var s=c[r],x=s.match(b.FILE_PATTERN);
if(null==x)return!1;
var t=x[4],x=x[5];
if(f[x]&&-1<b.SUPPORTED_EXTENSIONS.indexOf(x))return d.name=t,d.src=s,d.extension=x,d
}return null
};
b.play=function(c,d,f,r,
p,s,x){
c=b.createInstance(c);
b.playInstance(c,d,f,r,p,s,x)||c.playFailed();
return c
};
b.createInstance=function(d){
if(!b.initializeDefaultPlugins())return b.defaultSoundInstance;
var f=b.parsePath(d,"sound");
d=f?b.getSrcById(f.src):b.getSrcById(d);
var f=d.lastIndexOf("."),l=d.slice(f+1);
-1!=f&&-1<b.SUPPORTED_EXTENSIONS.indexOf(l)?(c.create(d),d=b.activePlugin.create(d)):d=b.defaultSoundInstance;
d.uniqueId=b.lastId++;
return d
};
b.setVolume=function(c){
if(null==Number(c))return!1;
c=Math.max(0,Math.min(1,
c));
b.masterVolume=c;
if(!this.activePlugin||!this.activePlugin.setVolume||!this.activePlugin.setVolume(c))for(var d=this.instances,f=0,r=d.length;
f<r;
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
b.playInstance=function(c,d,f,r,p,s,x){
d=d||b.defaultInterruptBehavior;
null==f&&(f=0);
null==r&&(r=c.getPosition());
null==p&&(p=0);
null==s&&(s=c.getVolume());
null==x&&(x=c.getPan());
if(0==f){
if(!b.beginPlaying(c,d,r,p,s,x))return!1
}else f=setTimeout(function(){
b.beginPlaying(c,
d,r,p,s,x)
},f),c.delayTimeoutId=f;
this.instances.push(c);
return!0
};
b.beginPlaying=function(b,d,f,r,p,s){
return!c.add(b,d)?!1:!b.beginPlaying(f,r,p,s)?(b=this.instances.indexOf(b),-1<b&&this.instances.splice(b,1),!1):!0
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
for(var d,f,r=0,p=this.max;
r<p;
r++){
d=this.get(r);
if(null==d)return!0;
if(!(c==
b.INTERRUPT_NONE&&d.playState!=b.PLAY_FINISHED))if(0==r)f=d;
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
for(var d=createjs.Sound.SUPPORTED_EXTENSIONS,j=createjs.Sound.EXTENSION_MAP,l=0,r=d.length;
l<r;
l++){
var p=d[l],s=j[p]||p;
b.capabilities[p]="no"!=c.canPlayType("audio/"+p)&&""!=c.canPlayType("audio/"+p)||"no"!=c.canPlayType("audio/"+s)&&""!=c.canPlayType("audio/"+s)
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
},play:function(b,c,d,l,r,p){
this.cleanUp();
createjs.Sound.playInstance(this,b,c,d,l,r,p)
},beginPlaying:function(b,c,d,l){
if(null!=window.createjs&&this.src){
this.offset=b/1E3;
this.remainingLoops=c;
this.setVolume(d);
this.setPan(l);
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
for(var d=createjs.Sound.SUPPORTED_EXTENSIONS,f=createjs.Sound.EXTENSION_MAP,r=0,p=d.length;
r<p;
r++){
var s=d[r],x=f[s]||s;
b.capabilities[s]="no"!=c.canPlayType("audio/"+s)&&""!=c.canPlayType("audio/"+s)||"no"!=c.canPlayType("audio/"+x)&&""!=c.canPlayType("audio/"+x)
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
for(var d=f.get(b),r=null,p=c||this.defaultNumChannels,s=0;
s<p;
s++)r=this.createTag(b),d.add(r);
return{
tag:r,numChannels:p
}
},createTag:function(b){
var c=document.createElement("audio");
c.autoplay=!1;
c.preload="none";
c.src=b;
return c
},create:function(b){
if(!this.isPreloadStarted(b)){
var d=f.get(b),l=this.createTag(b);
d.add(l);
this.preload(b,{
tag:l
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
},play:function(b,c,d,f,p,s){
this.cleanUp();
createjs.Sound.playInstance(this,b,c,d,
f,p,s)
},beginPlaying:function(b,c,d){
if(null==window.createjs)return-1;
var r=this.tag=f.getInstance(this.src);
if(null==r)return this.playFailed(),-1;
this.duration=1E3*this.tag.duration;
r.addEventListener(createjs.HTMLAudioPlugin.AUDIO_ENDED,this.endedHandler,!1);
this.offset=b;
this.volume=d;
this.updateVolume();
this.remainingLoops=c;
4!==r.readyState?(r.addEventListener(createjs.HTMLAudioPlugin.AUDIO_READY,this.readyHandler,!1),r.addEventListener(createjs.HTMLAudioPlugin.AUDIO_STALLED,this.stalledHandler,
!1),r.load()):this.handleSoundReady(null);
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
var manifest=[{
src:"media/audio/play/static.ogg|media/audio/play/static.mp3",id:"static"
},{
src:"media/audio/opening/kittyopening.ogg|media/audio/opening/kittyopening.mp3",id:"kittyopening"
},{
src:"media/audio/wrong.ogg|media/audio/wrong.mp3",id:"wrong"
},{
src:"media/audio/right.ogg|media/audio/right.mp3",id:"right"
}];
createjs.Sound.registerPlugins([createjs.HTMLAudioPlugin,createjs.WebAudioPlugin]);
createjs.Sound.registerManifest(manifest);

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
var j=d.requires[g];
ig.modules[j]?ig.modules[j].loaded||(f=!1):
(f=!1,ig._loadScript(j,d.name))
}f&&d.body&&(ig._loadQueue.splice(c,1),d.loaded=!0,d.body(),b=!0,c--)
}if(b)ig._execModules();
else if(!ig.baked&&0==ig._waitForOnload&&0!=ig._loadQueue.length){
b=[];
for(c=0;
c<ig._loadQueue.length;
c++){
f=[];
j=ig._loadQueue[c].requires;
for(g=0;
g<j.length;
g++)d=ig.modules[j[g]],(!d||!d.loaded)&&f.push(j[g]);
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
ig.ua.iOSgt5=ig.ua.iOS&&5<parseInt(navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/)[1]);

ig.ua.HTCONE=/HTC_One/i.test(navigator.userAgent);
ig.ua.mobile=ig.ua.iOS||ig.ua.android||ig.ua.iOS6
},_initDOMReady:function(){
ig.modules["dom.ready"]?ig._execModules():(ig._boot(),ig.modules["dom.ready"]={
requires:[],loaded:!1,body:null
},ig._waitForOnload++,"complete"===document.readyState?ig._DOMReady():(document.addEventListener("DOMContentLoaded",ig._DOMReady,!1),b.addEventListener("load",ig._DOMReady,!1)))
}
};
for(var c=["ms","moz","webkit","o"],d=0;
d<c.length&&!b.requestAnimationFrame;
d++)b.requestAnimationFrame=
b[c[d]+"RequestAnimationFrame"];
if(b.requestAnimationFrame){
var f=1,g={

};
b.ig.setAnimation=function(c,d){
var j=f++;
g[j]=!0;
var l=function(){
g[j]&&(b.requestAnimationFrame(l,d),c())
};
b.requestAnimationFrame(l,d);
return j
};
b.ig.clearAnimation=function(b){
delete g[b]
}
}else b.ig.setAnimation=function(c){
return b.setInterval(c,1E3/60)
},b.ig.clearAnimation=function(c){
b.clearInterval(c)
};
var j=!1,l=/xyz/.test(function(){
xyz
})?/\bparent\b/:/.*/;
b.ig.Class=function(){

};
var r=function(b){
var c=this.prototype,
d={

},f;
for(f in b)"function"==typeof b[f]&&"function"==typeof c[f]&&l.test(b[f])?(d[f]=c[f],c[f]=function(b,c){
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
if(!j){
if(this.staticInstantiate){
var b=this.staticInstantiate.apply(this,arguments);
if(b)return b
}for(var c in this)"object"==typeof this[c]&&(this[c]=ig.copy(this[c]));
this.init&&this.init.apply(this,arguments)
}return this
}
var f=this.prototype;
j=!0;
var g=new this;
j=!1;
for(var u in c)g[u]="function"==typeof c[u]&&"function"==typeof f[u]&&l.test(c[u])?function(b,c){
return function(){
var d=this.parent;
this.parent=f[b];
var g=c.apply(this,arguments);
this.parent=d;
return g
}
}(u,c[u]):c[u];
d.prototype=g;
d.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=r;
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
for(var j=g.getContext("2d"),l=j.getImageData(0,0,c,d),r=0;
r<d;
r++)for(var p=0;
p<c;
p++){
var s=4*(Math.floor(r/b)*this.width+Math.floor(p/b)),x=4*(r*c+p);
l.data[x]=f.data[s];
l.data[x+1]=f.data[s+1];
l.data[x+2]=f.data[s+2];
l.data[x+3]=f.data[s+3]
}j.putImageData(l,0,0);
this.data=
g
},draw:function(b,c,d,f,g,j){
if(this.loaded){
var l=ig.system.scale;
g=(g?g:this.width)*l;
j=(j?j:this.height)*l;
ig.system.context.drawImage(this.data,d?d*l:0,f?f*l:0,g,j,ig.system.getDrawPos(b),ig.system.getDrawPos(c),g,j);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,f,g,j,l){
g=g?g:f;
if(this.loaded&&!(f>this.width||g>this.height)){
var r=ig.system.scale,p=Math.floor(f*r),s=Math.floor(g*r),x=j?-1:1,t=l?-1:1;
if(j||l)ig.system.context.save(),ig.system.context.scale(x,t);
ig.system.context.drawImage(this.data,
Math.floor(d*f)%this.width*r,Math.floor(d*f/this.width)*g*r,p,s,ig.system.getDrawPos(b)*x-(j?p:0),ig.system.getDrawPos(c)*t-(l?s:0),p,s);
(j||l)&&ig.system.context.restore();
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
for(var g=this.height+this.lineSpacing,j=0;
j<b.length;
j++)this.draw(b[j],c,d+j*g,f)
}else{
if(f==ig.Font.ALIGN.RIGHT||f==ig.Font.ALIGN.CENTER)j=this._widthForLine(b),c-=f==ig.Font.ALIGN.CENTER?j/2:j;
1!==this.alpha&&(ig.system.context.globalAlpha=this.alpha);
for(j=0;
j<b.length;
j++)f=b.charCodeAt(j),
c+=this._drawChar(f-this.firstChar,c,d);
1!==this.alpha&&(ig.system.context.globalAlpha=1);
ig.Image.drawCount+=b.length
}
},_drawChar:function(b,c,d){
if(!this.loaded||0>b||b>=this.indices.length)return 0;
var f=ig.system.scale,g=this.widthMap[b]*f,j=(this.height-2)*f;
ig.system.context.drawImage(this.data,this.indices[b]*f,0,g,j,ig.system.getDrawPos(c),ig.system.getDrawPos(d),g,j);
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
var j=4*g+3;
0!=c.data[j]?f++:0==c.data[j]&&f&&(this.widthMap.push(f),this.indices.push(g-f),d++,f=0)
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
}var j=new Audio(f);
d&&(j.addEventListener("canplaythrough",function r(c){
j.removeEventListener("canplaythrough",r,!1);
d(b,!0,c)
},!1),j.addEventListener("error",function(c){
d(b,!0,c)
},!1));
j.preload="auto";
j.load();
this.clips[b]=[j];
if(c)for(c=1;
c<ig.Sound.channels;
c++)g=new Audio(f),g.load(),this.clips[b].push(g);
return j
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
ig.main=function(b,c,d,f,g,j,l){
ig.system=new ig.System(b,d,f,g,j||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
(new (l||ig.Loader)(c,ig.resources)).load()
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
x:1E4,y:1E4
},zIndex:0,gravityFactor:1,standing:!1,bounciness:0,minBounceVelocity:40,anims:{

},animSheet:null,currentAnim:null,health:10,type:0,checkAgainst:0,collides:0,_killed:!1,slopeStanding:{
min:(44).toRad(),
max:(136).toRad()
},ignorePaused:!1,init:function(b,c,d){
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
this.vel.x=this.getNewVelocity(this.vel.x,this.accel.x,
this.friction.x,this.maxVel.x);
this.vel.y=this.getNewVelocity(this.vel.y,this.accel.y,this.friction.y,this.maxVel.y);
var b=ig.game.collisionMap.trace(this.pos.x,this.pos.y,this.vel.x*ig.system.tick,this.vel.y*ig.system.tick,this.size.x,this.size.y);
this.handleMovementTrace(b);
this.currentAnim&&this.currentAnim.update()
},getNewVelocity:function(b,c,d,f){
return c?(b+c*ig.system.tick).limit(-f,f):d?(c=d*ig.system.tick,0<b-c?b-c:0>b+c?b+c:0):b.limit(-f,f)
},handleMovementTrace:function(b){
this.standing=
!1;
b.collision.y&&(0<this.bounciness&&Math.abs(this.vel.y)>this.minBounceVelocity?this.vel.y*=-this.bounciness:(0<this.vel.y&&(this.standing=!0),this.vel.y=0));
b.collision.x&&(this.vel.x=0<this.bounciness&&Math.abs(this.vel.x)>this.minBounceVelocity?this.vel.x*-this.bounciness:0);
if(b.collision.slope){
var c=b.collision.slope;
if(0<this.bounciness){
var d=this.vel.x*c.nx+this.vel.y*c.ny;
this.vel.x=(this.vel.x-2*c.nx*d)*this.bounciness;
this.vel.y=(this.vel.y-2*c.ny*d)*this.bounciness
}else d=(this.vel.x*
c.x+this.vel.y*c.y)/(c.x*c.x+c.y*c.y),this.vel.x=c.x*d,this.vel.y=c.y*d,c=Math.atan2(c.x,c.y),c>this.slopeStanding.min&&c<this.slopeStanding.max&&(this.standing=!0)
}this.pos=b.pos
},reposition:function(){
ig.ua.mobile&&this.enableReposition&&(portraitMode?(this.pos.x=this.posMP.x,this.pos.y=this.posMP.y):(this.pos.x=this.posML.x,this.pos.y=this.posML.y))
},draw:function(){
this.currentAnim&&this.currentAnim.draw(this.pos.x-this.offset.x-ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y)
},
kill:function(){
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
return Math.atan2(b.pos.y+b.size.y/2-(this.pos.y+this.size.y/2),
b.pos.x+b.size.x/2-(this.pos.x+this.size.x/2))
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
if(b.collides==
ig.Entity.COLLIDES.LITE||c.collides==ig.Entity.COLLIDES.FIXED)d=b;
else if(c.collides==ig.Entity.COLLIDES.LITE||b.collides==ig.Entity.COLLIDES.FIXED)d=c;
b.last.x+b.size.x>c.last.x&&b.last.x<c.last.x+c.size.x?(b.last.y<c.last.y?ig.Entity.seperateOnYAxis(b,c,d):ig.Entity.seperateOnYAxis(c,b,d),b.collideWith(c,"y"),c.collideWith(b,"y")):b.last.y+b.size.y>c.last.y&&b.last.y<c.last.y+c.size.y&&(b.last.x<c.last.x?ig.Entity.seperateOnXAxis(b,c,d):ig.Entity.seperateOnXAxis(c,b,d),b.collideWith(c,"x"),c.collideWith(b,
"x"))
};
ig.Entity.seperateOnXAxis=function(b,c,d){
var f=b.pos.x+b.size.x-c.pos.x;
d?(d.vel.x=-d.vel.x*d.bounciness+(b===d?c:b).vel.x,c=ig.game.collisionMap.trace(d.pos.x,d.pos.y,d==b?-f:f,0,d.size.x,d.size.y),d.pos.x=c.pos.x):(d=(b.vel.x-c.vel.x)/2,b.vel.x=-d,c.vel.x=d,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,-f/2,0,b.size.x,b.size.y),b.pos.x=Math.floor(d.pos.x),b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,f/2,0,c.size.x,c.size.y),c.pos.x=Math.ceil(b.pos.x))
};
ig.Entity.seperateOnYAxis=function(b,
c,d){
var f=b.pos.y+b.size.y-c.pos.y;
if(d){
c=b===d?c:b;
d.vel.y=-d.vel.y*d.bounciness+c.vel.y;
var g=0;
d==b&&Math.abs(d.vel.y-c.vel.y)<d.minBounceVelocity&&(d.standing=!0,g=c.vel.x*ig.system.tick);
b=ig.game.collisionMap.trace(d.pos.x,d.pos.y,g,d==b?-f:f,d.size.x,d.size.y);
d.pos.y=b.pos.y;
d.pos.x=b.pos.x
}else ig.game.gravity&&(c.standing||0<b.vel.y)?(d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,0,-(b.pos.y+b.size.y-c.pos.y),b.size.x,b.size.y),b.pos.y=d.pos.y,0<b.bounciness&&b.vel.y>b.minBounceVelocity?
b.vel.y*=-b.bounciness:(b.standing=!0,b.vel.y=0)):(d=(b.vel.y-c.vel.y)/2,b.vel.y=-d,c.vel.y=d,g=c.vel.x*ig.system.tick,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,g,-f/2,b.size.x,b.size.y),b.pos.y=d.pos.y,b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,0,f/2,c.size.x,c.size.y),c.pos.y=b.pos.y)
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
for(var j in this.tiledef)j|0>this.lastSlope&&(this.lastSlope=j|0)
},trace:function(b,c,g,j,l,r){
var p={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},s=Math.ceil(Math.max(Math.abs(g),Math.abs(j))/this.tilesize);
if(1<s)for(var x=g/s,t=j/s,u=0;
u<s&&(x||t)&&!(this._traceStep(p,
b,c,x,t,l,r,g,j,u),b=p.pos.x,c=p.pos.y,p.collision.x&&(g=x=0),p.collision.y&&(j=t=0),p.collision.slope);
u++);
else this._traceStep(p,b,c,g,j,l,r,g,j,0);
return p
},_traceStep:function(b,c,g,j,l,r,p,s,x,t){
b.pos.x+=j;
b.pos.y+=l;
var u=0;
if(j){
var y=0<j?r:0,K=0>j?this.tilesize:0,u=Math.max(Math.floor(g/this.tilesize),0),I=Math.min(Math.ceil((g+p)/this.tilesize),this.height);
j=Math.floor((b.pos.x+y)/this.tilesize);
var F=Math.floor((c+y)/this.tilesize);
if(0<t||j==F||0>F||F>=this.width)F=-1;
if(0<=j&&j<this.width)for(var A=
u;
A<I&&!(-1!=F&&(u=this.data[A][F],1<u&&u<=this.lastSlope&&this._checkTileDef(b,u,c,g,s,x,r,p,F,A)));
A++)if(u=this.data[A][j],1==u||u>this.lastSlope||1<u&&this._checkTileDef(b,u,c,g,s,x,r,p,j,A)){
if(1<u&&u<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=u;
c=b.pos.x=j*this.tilesize-y+K;
s=0;
break
}
}if(l){
y=0<l?p:0;
l=0>l?this.tilesize:0;
u=Math.max(Math.floor(b.pos.x/this.tilesize),0);
K=Math.min(Math.ceil((b.pos.x+r)/this.tilesize),this.width);
A=Math.floor((b.pos.y+y)/this.tilesize);

I=Math.floor((g+y)/this.tilesize);
if(0<t||A==I||0>I||I>=this.height)I=-1;
if(0<=A&&A<this.height)for(j=u;
j<K&&!(-1!=I&&(u=this.data[I][j],1<u&&u<=this.lastSlope&&this._checkTileDef(b,u,c,g,s,x,r,p,j,I)));
j++)if(u=this.data[A][j],1==u||u>this.lastSlope||1<u&&this._checkTileDef(b,u,c,g,s,x,r,p,j,A)){
if(1<u&&u<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=u;
b.pos.y=A*this.tilesize-y+l;
break
}
}
},_checkTileDef:function(b,c,g,j,l,r,p,s,x,t){
var u=this.tiledef[c];
if(!u)return!1;
c=(u[2]-
u[0])*this.tilesize;
var y=(u[3]-u[1])*this.tilesize,K=u[4];
p=g+l+(0>y?p:0)-(x+u[0])*this.tilesize;
s=j+r+(0<c?s:0)-(t+u[1])*this.tilesize;
if(0<c*s-y*p){
if(0>l*-y+r*c)return K;
x=Math.sqrt(c*c+y*y);
t=y/x;
x=-c/x;
var I=p*t+s*x,u=t*I,I=x*I;
if(u*u+I*I>=l*l+r*r)return K||0.5>c*(s-r)-y*(p-l);
b.pos.x=g+l-u;
b.pos.y=j+r-I;
b.collision.slope={
x:c,y:y,nx:t,ny:x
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
trace:function(b,c,g,j){
return{
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b+g,y:c+j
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
for(var j=0;
j<d;
j++)this.preRenderedChunks[g][j]=this.preRenderChunk(j,g,j==d-1?b-j*this.chunkSize:this.chunkSize,g==f-1?c-g*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,
c,d,f){
var g=d/this.tilesize/ig.system.scale+1,j=f/this.tilesize/ig.system.scale+1,l=b*this.chunkSize/ig.system.scale%this.tilesize,r=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var p=ig.$new("canvas");
p.width=d;
p.height=f;
d=ig.system.context;
ig.system.context=p.getContext("2d");
for(f=0;
f<g;
f++)for(var s=0;
s<j;
s++)if(f+b<this.width&&s+c<this.height){
var x=this.data[s+c][f+b];

x&&this.tiles.drawTile(f*this.tilesize-l,s*this.tilesize-r,x-1,this.tilesize)
}ig.system.context=d;
return p
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
this.repeat&&(b%=this.width*this.tilesize*ig.system.scale,c%=this.height*this.tilesize*ig.system.scale);
var d=Math.max(Math.floor(b/
this.chunkSize),0),f=Math.max(Math.floor(c/this.chunkSize),0),g=Math.ceil((b+ig.system.realWidth)/this.chunkSize),j=Math.ceil((c+ig.system.realHeight)/this.chunkSize),l=this.preRenderedChunks[0].length,r=this.preRenderedChunks.length;
this.repeat||(g=Math.min(g,l),j=Math.min(j,r));
for(var p=0;
f<j;
f++){
for(var s=0,x=d;
x<g;
x++){
var t=this.preRenderedChunks[f%r][x%l],u=-b+x*this.chunkSize-s,y=-c+f*this.chunkSize-p;
ig.system.context.drawImage(t,u,y);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle=
"#f0f",ig.system.context.strokeRect(u,y,this.chunkSize,this.chunkSize));
this.repeat&&t.width<this.chunkSize&&u+t.width<ig.system.realWidth&&(s=this.chunkSize-t.width,g++)
}this.repeat&&t.height<this.chunkSize&&y+t.height<ig.system.realHeight&&(p=this.chunkSize-t.height,j++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),f=(this.scroll.y/this.tilesize).toInt(),g=this.scroll.x%this.tilesize,j=this.scroll.y%this.tilesize,l=-g-this.tilesize,g=ig.system.width+this.tilesize-
g,r=ig.system.height+this.tilesize-j,p=-1,j=-j-this.tilesize;
j<r;
p++,j+=this.tilesize){
var s=p+f;
if(s>=this.height||0>s){
if(!this.repeat)continue;
s=0<s?s%this.height:(s+1)%this.height+this.height-1
}for(var x=-1,t=l;
t<g;
x++,t+=this.tilesize){
b=x+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=0<b?b%this.width:(b+1)%this.width+this.width-1
}if(b=this.data[s][b])(c=this.anims[b-1])?c.draw(t,j):this.tiles.drawTile(t,j,b-1,this.tilesize)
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

},g=Math.floor(d.pos.y/this.cellSize),j=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,l=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,r=Math.floor(d.pos.x/this.cellSize);
r<j;
r++)for(var p=g;
p<l;
p++)if(b[r])if(b[r][p]){
for(var s=b[r][p],x=0;
x<s.length;
x++)d.touches(s[x])&&!f[s[x].id]&&(f[s[x].id]=!0,ig.Entity.checkPair(d,s[x]));
s.push(d)
}else b[r][p]=[d];
else b[r]={

},b[r][p]=[d]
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
j=g.getContext("2d"),l=c.tiles.width*f,r=c.tiles.height*f,p=l/c.tilesize;
j.drawImage(c.tiles.data,0,0,l,r,0,0,p,r/c.tilesize);
j=ig.$new("canvas");
j.width=c.width*f;
j.height=c.height*f;
var s=j.getContext("2d");
ig.game.clearColor&&(s.fillStyle=ig.game.clearColor,s.fillRect(0,0,l,r));
for(r=l=0;
r<c.width;
r++)for(var x=0;
x<c.height;
x++)(l=c.data[x][r])&&s.drawImage(g,Math.floor((l-1)*f%p),Math.floor((l-1)*f/p)*f,f,f,r*f,x*f,f,f);
g=ig.$new("div");
g.className="ig_debug_map_container";
g.style.width=c.width*
f+"px";
g.style.height=c.height*f+"px";
p=ig.$new("div");
p.className="ig_debug_map_screen";
p.style.width=ig.system.width/c.tilesize*f-2+"px";
p.style.height=ig.system.height/c.tilesize*f-2+"px";
this.mapScreens[d]=p;
g.appendChild(j);
g.appendChild(p);
b.container.appendChild(g)
},afterRun:function(){
for(var b=ig.system.scale,c=0;
c<this.maps.length;
c++){
var d=this.maps[c],f=this.mapScreens[c];
if(d&&f){
var g=d.scroll.x/d.tilesize,j=d.scroll.y/d.tilesize;
d.repeat&&(g%=d.width,j%=d.height);
f.style.left=g*b+
"px";
f.style.top=j*b+"px"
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
var j=ig.$new("span");
j.className="ig_debug_legend";
j.appendChild(f);
j.appendChild(document.createTextNode(c+" ("));
j.appendChild(g);
j.appendChild(document.createTextNode("ms)"));
this.container.appendChild(j);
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
splash:new ig.Image("media/graphics/splash/mobile/cover.jpg"),loadFrame:new ig.Image("media/graphics/splash/pane.png"),loadFrameBack:new ig.Image("media/graphics/splash/paneback.png"),bar:new ig.Image("media/graphics/splash/bar.png"),init:function(b,c){
this.parent(b,c);
ig.ua.mobile&&_SETTINGS.Ad.Mobile.Preroll.Enabled&&MobileAdInGamePreroll.Initialize()
},end:function(){
this.parent();

var b=0<=document.URL.indexOf("localhost")?500:3E3;
window.setTimeout("ig.system.setGame(MyGame)",b)
},setupCustomAnimation:function(){
this.customAnim=new ig.Animation(this.customAnim,0.05,[0,1,2,3,4,5]);
this.customAnim.currentFrame=0;
ig.loadingScreen=this;
ig.loadingScreen.animationTimer=window.setInterval("ig.loadingScreen.animate()",100)
},animate:function(){
this.customAnim.currentFrame<this.customAnim.sequence.length?this.customAnim.currentFrame++:this.customAnim.currentFrame=0;
this.customAnim.gotoFrame(this.customAnim.currentFrame)
},
draw:function(){
this._drawStatus+=(this.status-this._drawStatus)/5;
ig.system.context.fillStyle="#000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
var b,c;
b=this.bar.width;
c=this.bar.height;
this.splash.draw(0,0);
this.loadFrameBack.draw(0,0);
this.bar.draw(0,0,0,0,b*this._drawStatus,c);
this.loadFrame.draw(0,0)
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

},j={

},l={

},r=0,p=!1,s=!1,x=!1;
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
x=b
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
r=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
s=!0;
p=new ig.Timer;
for(var d in c)this.initEnd(d,c,j);
for(d in j)this.initStart(d,j,b,g),this.initDelta(d,l,b,j)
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
if(!s)return!1;
if(this.delay){
if(p.delta()<this.delay)return;
this.delay=0;
p.reset()
}if(this.paused||this.complete)return!1;
var c=(p.delta()+r)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in l)this.propUpdate(property,b,g,l,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
x&&x.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in g)this.propSet(property,g,b);
r=0;
p.reset();
-1!=this.loopNum&&this.loopNum--
}else if(this.loop==ig.Tween.Loop.Reverse){
c={

};
d={

};
ig.merge(c,j);
ig.merge(d,g);
ig.merge(g,c);
ig.merge(j,d);
for(property in j)this.initDelta(property,l,b,j);
r=0;
p.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
r+=p.delta()
};
this.resume=function(){
this.paused=
!1;
p.reset()
};
this.stop=function(b){
b&&(this.loop=this.complete=this.paused=!1,r+=d,this.update());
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
resources:["media/audio/bgm.mp3","media/audio/bgm.ogg"],autoplay:"music",spritemap:{
music:{
start:0,end:12,loop:!0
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
this.START_BRANDING_SPLASH;
ig.baked=!0;

ig.module("plugins.branding.splash").requires("impact.impact","impact.entity").defines(function(){
ig.BrandingSplash=ig.Class.extend({
splash:new ig.Image("branding/splash.png"),init:function(){
ig.game.spawnEntity(EntityBranding,0,0)
}
});
EntityBranding=ig.Entity.extend({
gravityFactor:0,size:{
x:300,y:250
},splash:new ig.AnimationSheet("branding/splash.png",300,250),init:function(b,c,d){
this.parent(b,c,d);
this.pos.x=(ig.system.width-this.size.x)/2;
this.pos.y=-this.size.y-200;
this.endPosY=(ig.system.height-
this.size.y)/2;
b=this.tween({
pos:{
y:this.endPosY
}
},0.5,{
easing:ig.Tween.Easing.Bounce.EaseIn
});
c=this.tween({

},2,{
onComplete:function(){
ig.game.director.loadLevel(ig.game.director.currentLevel)
}
});
b.chain(c);
b.start();
this.anims.idle=new ig.Animation(this.splash,0,[0],!0);
this.currentAnim=this.anims.idle
},draw:function(){
ig.system.context.fillStyle="#FFBDE3";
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
var j=window.innerHeight/mobileHeight,l=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*l);
$("#"+
g.id).css("top",this.pos.y*j);
$("#"+g.id).css("width",this.size.x*l);
$("#"+g.id).css("height",this.size.y*j)
}else j=w/2-destW/2,l=h/2-destH/2,console.log(j,l),$("#"+g.id).css("left",j+this.pos.x*multiplier),$("#"+g.id).css("top",l+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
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
gravityFactor:0,logo:new ig.AnimationSheet("media/graphics/buttons/btn_more_games.png",275,64),size:{
x:275,y:64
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
var j=window.innerHeight/mobileHeight,l=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*l);
$("#"+g.id).css("top",this.pos.y*j);
$("#"+g.id).css("width",this.size.x*l);
$("#"+g.id).css("height",this.size.y*j)
}else j=document.getElementById("game").offsetLeft,
l=document.getElementById("game").offsetTop,$("#"+g.id).css("left",j+this.pos.x*multiplier),$("#"+g.id).css("top",l+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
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

ig.module("game.entities.opening").requires("impact.entity").defines(function(){
EntityOpening=ig.Entity.extend({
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
null,ig.game.director.nextLevel(),ig.game.playBackgroundMusic(),ig.system.context.globalAlpha=1)
},drawKittyOpening:function(){
var b=ig.system.context.createLinearGradient(0,0,0,ig.system.height);
b.addColorStop(0,"#ffed94");
b.addColorStop(1,"#ffcd85");
ig.system.context.fillStyle=b;
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
this.kittyImage.drawTile(ig.system.width/2-this.kittyImage.width/8,ig.system.height/2-this.kittyImage.height/4,this.kittyAnim,218,325);
this.kittyTitleImage.drawTile(ig.system.width/
2-this.kittyTitleImage.width/2,ig.system.height/2+this.kittyImage.height/4+10,this.kittyAnim,380,37);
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
x:2,y:2
},init:function(b,c,d){
this.parent(b,c,d)
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.btn").requires("impact.entity").defines(function(){
EntityBtn=ig.Entity.extend({
size:{
x:48,y:48
},type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,_wmScalable:!0,canSelect:!1,gravityFactor:0,ignorePause:!1,ignoreEffect:!1,zIndex:230,alpha:1,init:function(b,c,d){
this.parent(b,c,d);
this.canSelectTimer=new ig.Timer(0.1)
},clicked:function(){
this.currentAnim&&(this.currentAnim.alpha=0.5);
this.alphaTimer=new ig.Timer(0.15)
},update:function(){
this.parent();
this.canSelectTimer&&
0<this.canSelectTimer.delta()&&(this.canSelectTimer=null,this.canSelect=!0);
this.alphaTimer&&0<this.alphaTimer.delta()&&(this.alphaTimer=null,this.currentAnim.alpha=this.alpha)
}
})
});
ig.baked=!0;

ig.module("game.entities.HUD").requires("impact.entity","game.entities.btn").defines(function(){
EntityHUD=ig.Entity.extend({
size:{
x:48,y:48
},topBar:new ig.Image("media/graphics/gameplay/static/top.png"),zIndex:1E3,init:function(b,c,d){
this.parent(b,c,d);
this.btnBack=ig.game.spawnEntity(EntityHUDBtnBack,0,0,{
mother:this
});
this.btnLevel=ig.game.spawnEntity(EntityHUDBtnLevel,0,0,{
mother:this
})
},draw:function(){
this.parent();
this.topBar.draw(0,0);
if(this.mother.gameTimer)if(0>this.mother.gameTimer.delta())var b=
2>Math.floor(-this.mother.gameTimer.delta()).toString().length?"0:0"+Math.floor(-this.mother.gameTimer.delta()):"0:"+Math.floor(-this.mother.gameTimer.delta());
else 0<this.mother.gameTimer.delta()&&(b="0:00");
else b="0:"+this.mother.duration[ig.game.gameStats.currentLevel-1];
ig.game.avantga60.draw(b,0.38*ig.system.width,21);
b=ig.game.gameStats.hair+"/"+this.mother.winCondition;
ig.game.avantga60.draw(b,13,104)
}
});
EntityHUDBtnBack=EntityBtn.extend({
size:{
x:79,y:53
},animSheet:new ig.AnimationSheet("media/graphics/buttons/back.png",
79,53),zIndex:1100,ignorePause:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0,[0],!0);
this.pos={
x:12,y:19
}
},clicked:function(){
this.parent();
this.canSelect&&(this.canSelect=!1,ig.game.director.jumpTo(LevelCharSelect))
}
});
EntityHUDBtnLevel=EntityBtn.extend({
size:{
x:54,y:53
},animSheet:new ig.AnimationSheet("media/graphics/buttons/levelSelect.png",54,53),zIndex:1100,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0,[0],!0);
this.pos={
x:412,y:19
}
},clicked:function(){
this.parent();

this.canSelect&&(this.canSelect=!1,ig.game.ingamePausing(),ig.game.getEntitiesByType(EntityBrainGame)[0].gameTimer&&ig.game.getEntitiesByType(EntityBrainGame)[0].gameTimer.pause(),this.overlay=ig.game.spawnEntity(EntityLevelOverlay,0,0,{
mother:this
}))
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
var j=w/2-destW/2,l=h/2-destH/2;

w==mobileWidth?($("#"+g.id).css("left",this.pos.x),$("#"+g.id).css("top",this.pos.y)):($("#"+g.id).css("left",j+this.pos.x*multiplier),$("#"+g.id).css("top",l+this.pos.y*multiplier));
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

ig.module("game.entities.boss").requires("impact.entity").defines(function(){
EntityBoss=ig.Entity.extend({
size:{
x:480,y:640
},scale:{
x:1,y:1
},_offset:{
x:0,y:0
},_scale:{
x:1,y:1
},_size:{
x:0,y:0
},scaler:1,zIndex:100,eyePos:{
biber:[38,96],chris:[-55,158],kim:[-10,166],west:[-45,145],gaga:[0,185]
},lipPos:{
biber:[123,379],chris:[61,465],kim:[80,420],west:[106,443],gaga:[141,463]
},nosePos:{
biber:[122,182],chris:[125,72],kim:[161,196],west:[86,142],gaga:[165,193]
},init:function(b,c,d){
this.parent(b,c,d);
this.animSheet1=
new ig.AnimationSheet("media/graphics/gameplay/sprite/"+this.bossName+".png",480,640);
this.animSheet2=new ig.AnimationSheet("media/graphics/gameplay/sprite/"+this.bossName+"zoomed.png",480,575);
this.anims.idle=new ig.Animation(this.animSheet1,0,[0],!0);
this.anims.zoomIdle=new ig.Animation(this.animSheet2,0,[0],!0);
this.anims.pulled=new ig.Animation(this.animSheet2,0,[1],!0);
this.currentAnim=this.anims.idle;
this.zoomTimer=new ig.Timer(1.5)
},changeAnim:function(b,c,d){
this.anims[b]&&(this.currentAnim=
this.anims[b]);
c&&(this.offset.x=c);
d&&(this.offset.y=d)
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
this.pos.x+=(d-this.size.x)/2;
this.pos.y+=(f-this.size.y)/2
},update:function(){
this.parent();

this.zoomTimer&&0<this.zoomTimer.delta()&&(this.zoomTimer=null,this.startZooming=!0);
this.startZooming&&(this.startZooming=!1,this.changeAnim("zoomIdle",0,-95),ig.game.getEntitiesByType(EntityBrainGame)[0].spawnHair(),ig.game.getEntitiesByType(EntityBrainGame)[0].spawnClip(),ig.game.getEntitiesByType(EntityBrainGame)[0].startTicking(),this.eye=ig.game.spawnEntity(EntityEye,this.eyePos[this.bossName][0],this.eyePos[this.bossName][1],{
mother:this
}),this.lip=ig.game.spawnEntity(EntityLip,this.lipPos[this.bossName][0],
this.lipPos[this.bossName][1],{
mother:this
}),this.nose=ig.game.spawnEntity(EntityNose,this.nosePos[this.bossName][0],this.nosePos[this.bossName][1],{
mother:this
}))
}
});
EntityEye=ig.Entity.extend({
loaded:!1,init:function(b,c,d){
this.parent(b,c,d);
this.img=new ig.Image("media/graphics/gameplay/sprite/"+ig.game.gameStats.currentBoss+"-eye.png");
this.zIndex=this.mother.zIndex+100
},changeAnim:function(b,c,d){
null==b&&(this.currentAnim=null);
this.anims[b]&&(this.currentAnim=this.anims[b]);
c&&(this.offset.x=
c);
d&&(this.offset.y=d)
},update:function(){
this.parent();
this.img&&this.img.loaded&&!this.loaded&&(this.loaded=!0,this.animSheet=new ig.AnimationSheet("media/graphics/gameplay/sprite/"+ig.game.gameStats.currentBoss+"-eye.png",this.img.width/2,this.img.height),this.addAnim("idle",0.3,[0,0,0,0,0,0,0,0,1,0,0,0,0,1,0,0,0,0]),this.img=null)
}
});
EntityLip=ig.Entity.extend({
loaded:!1,init:function(b,c,d){
this.parent(b,c,d);
this.img=new ig.Image("media/graphics/gameplay/sprite/"+ig.game.gameStats.currentBoss+
"-mouth.png");
this.zIndex=this.mother.zIndex+100
},changeAnim:function(b,c,d){
null==b&&(this.currentAnim=null);
this.anims[b]&&(this.currentAnim=this.anims[b]);
c&&(this.offset.x=c);
d&&(this.offset.y=d)
},update:function(){
this.parent();
this.img&&this.img.loaded&&!this.loaded&&(this.loaded=!0,this.animSheet=new ig.AnimationSheet("media/graphics/gameplay/sprite/"+ig.game.gameStats.currentBoss+"-mouth.png",this.img.width/2,this.img.height),this.addAnim("idle",0,[0],!0),this.addAnim("pulling",0,[1],!0),
this.img=null)
}
});
EntityNose=ig.Entity.extend({
init:function(b,c,d){
this.parent(b,c,d);
this.img=new ig.Image("media/graphics/gameplay/sprite/"+ig.game.gameStats.currentBoss+"-nose.png");
this.zIndex=550
},changeAnim:function(b,c,d){
null==b&&(this.currentAnim=null);
this.anims[b]&&(this.currentAnim=this.anims[b]);
c&&(this.offset.x=c);
d&&(this.offset.y=d)
},update:function(){
this.parent();
this.img&&this.img.loaded&&!this.loaded&&(this.loaded=!0,this.animSheet=new ig.AnimationSheet("media/graphics/gameplay/sprite/"+
ig.game.gameStats.currentBoss+"-nose.png",this.img.width/2,this.img.height),this.addAnim("idle",0,[0],!0),this.addAnim("up",0,[1],!0),this.img=null)
}
})
});
ig.baked=!0;

ig.module("game.entities.hair").requires("impact.entity").defines(function(){
EntityHair=ig.Entity.extend({
size:{
x:9,y:80
},offset:{
x:9,y:0
},type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,name:"hair",_scale:{
x:1,y:1
},drawHeight:337,zIndex:500,clipped:!1,pulled:!1,hairClip:null,init:function(b,c,d){
this.parent(b,c,d);
b=Math.floor(3*Math.random());
this.oPos=this.pos;
this.hairImg=new ig.Image("media/graphics/gameplay/static/hair"+b+".png");
this.straightHairImg=new ig.Image("media/graphics/gameplay/static/straight.png");

this.curlHairImg=new ig.Image("media/graphics/gameplay/static/curl.png");
this.oDrawHeight=this.drawHeight;
this.vel.y=5*Math.random()+5
},draw:function(){
ig.system.context.save();
ig.system.context.translate(ig.system.getDrawPos(this.pos.x.round()-this.offset.x-ig.game.screen.x),ig.system.getDrawPos(this.pos.y.round()-this.offset.y-ig.game.screen.y));
ig.system.context.scale(1,1);
try{
this.clipped?this.straightHairImg.draw(0,0):this.pulled?this.curlHairImg.draw(0,0):this.hairImg.draw(0,0)
}catch(b){
console.log(b)
}ig.system.context.restore()
},
straightenUp:function(){
this.size.y=89;
this.offset.x=0
},curl:function(){
this.size.y=63
},update:function(){
this.parent();
this.clipped||this.pulled?this.pos.y=this.hairClip.pos.y-0.9*this.size.y:this.pos.y>this.oPos.y+40?this.vel.y=-this.vel.y:this.pos.y<this.oPos.y&&(this.vel.y=-this.vel.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.clip").requires("impact.entity").defines(function(){
EntityClip=ig.Entity.extend({
size:{
x:65,y:388
},type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,animSheet:new ig.AnimationSheet("media/graphics/gameplay/sprite/clip.png",65,388),rightSound:new ig.Sound("media/audio/right.*"),wrongSound:new ig.Sound("media/audio/wrong.*"),isShooting:!1,isDragged:!1,upperLimit:337,zIndex:560,isClicked:!1,oPos:{
x:0,y:0
},isClipping:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",
0,[0],!0);
this.addAnim("clipped",0,[1],!0);
this.setY=this.pos.y
},clicked:function(){
ig.game.paused||(this.isClicked=!0,this.oPos={
x:ig.game.getEntitiesByType(EntityPointer)[0].pos.x,y:ig.game.getEntitiesByType(EntityPointer)[0].pos.y
})
},clicking:function(){
!this.isDragged&&!ig.game.paused&&(this.isDragged=!0,this.distanceX=this.pos.x-ig.game.getEntitiesByType(EntityPointer)[0].pos.x)
},checkSomething:function(){
return-40>ig.game.getEntitiesByType(EntityPointer)[0].pos.y-this.oPos.y?!0:!1
},shoot:function(){
this.size.x=
20;
this.offset.x=20;
this.isShooting=!0;
this.vel.y=-250
},check:function(b){
"hair"==b.name&&!b.clipped&&!this.isClipping&&(this.isClipping=!0,this.offset.x=0,this.currentAnim=this.anims.clipped,b.hairClip=this,b.clipped=!0,b.straightenUp(),this.hair=b,this.jerk(),ig.game.getEntitiesByType(EntityLip)[0].changeAnim("pulling"))
},jerk:function(){
this.vel.y=20;
this.jerkTimer=new ig.Timer(0.2)
},afterJerk:function(){
ig.game.gameStats.hair++;
this.vel.y=0;
this.pos.y=this.setY;
ig.game.getEntitiesByType(EntityBoss)[0].changeAnim("zoomIdle");

ig.game.getEntitiesByType(EntityBrainGame)[0].spawnHair();
ig.game.gameStats.hairCount++;
this.currentAnim=this.anims.idle;
this.isShooting=this.isClipping=!1;
this.hair.kill();
ig.game.getEntitiesByType(EntityEye)[0].changeAnim("idle");
ig.game.getEntitiesByType(EntityLip)[0].changeAnim("idle");
ig.game.getEntitiesByType(EntityNose)[0].changeAnim("idle");
ig.game.sortEntities();
for(i=0;
i<ig.game.getEntitiesByType(EntityHair).length;
i++)ig.game.getEntitiesByType(EntityHair)[i].drawHeight=ig.game.getEntitiesByType(EntityHair)[i].oDrawHeight;

this.checkWin();
this.size={
x:65,y:388
};
this.offset.x=0
},checkWin:function(){
try{
var b=ig.game.getEntitiesByType(EntityBrainGame)[0]
}catch(c){
console.log(c)
}ig.game.gameStats.hair>=b.winCondition&&(ig.game.gameStats.win=!0,ig.game.playerStats.level[ig.game.gameStats.currentBoss][ig.game.gameStats.currentLevel]=1,ig.game.submitStats(),b.endGame())
},update:function(){
this.parent();
if("undefined"==typeof wm&&!ig.game.paused){
this.jerkTimer&&0<this.jerkTimer.delta()&&(this.jerkTimer=null,this.jerkTimer2=
new ig.Timer(0.2),this.vel.y=-50);
this.jerkTimer2&&0<this.jerkTimer2.delta()&&(this.jerkTimer2=null,this.jerkTimer3=new ig.Timer(0.2),this.vel.y=50);
this.jerkTimer3&&0<this.jerkTimer3.delta()&&(this.jerkTimer3=null,this.jerkTimer4=new ig.Timer(0.2),this.vel.y=-50);
this.jerkTimer4&&0<this.jerkTimer4.delta()&&(this.jerkTimer4=null,this.jerkTimer5=new ig.Timer(0.2),this.vel.y=50);
this.jerkTimer5&&0<this.jerkTimer5.delta()&&(this.jerkTimer5=null,this.jerkTimer6=new ig.Timer(0.2),this.vel.y=-50);
if(this.jerkTimer6&&
0<this.jerkTimer6.delta()){
this.jerkTimer6=null;
this.jerkTimer7=new ig.Timer(1);
this.message=ig.game.spawnEntity(EntityMessage,0,0,{
mother:this,message:0.5<Math.random()?"great":"good"
});
this.vel.y=0;
this.pos.y+=50;
this.hair.clipped=!1;
this.hair.pulled=!0;
this.hair.curl();
ig.game.getEntitiesByType(EntityEye)[0].changeAnim(null);
ig.game.getEntitiesByType(EntityLip)[0].changeAnim(null);
ig.game.getEntitiesByType(EntityNose)[0].changeAnim("up");
ig.game.getEntitiesByType(EntityBoss)[0].changeAnim("pulled");

try{
if(ig.ua.mobile)try{
createjs.Sound.play("right")
}catch(b){

}else this.rightSound.play()
}catch(c){

}for(i=0;
i<ig.game.getEntitiesByType(EntityHair).length;
i++)ig.game.getEntitiesByType(EntityHair)[i].pulled||(ig.game.getEntitiesByType(EntityHair)[i].drawHeight=ig.game.getEntitiesByType(EntityHair)[i].pulledDrawHeight)
}this.jerkTimer7&&0<this.jerkTimer7.delta()&&(this.jerkTimer7=null,this.afterJerk());
if(!this.isShooting){
this.clipPoint={
x:this.pos.x+this.size.x/2,y:this.pos.y
};
var d=ig.game.getEntitiesByType(EntityPointer)[0];

this.isDragged&&!this.isShooting&&(this.pos.x=this.distanceX+d.pos.x);
ig.input.released("click")&&(this.isDragged=!1,this.isClicked&&(this.isClicked=!1,this.checkSomething()&&this.shoot()))
}if(this.isShooting&&this.pos.y<this.upperLimit){
this.vel.y=-this.vel.y;
this.isShooting=!1;
this.message=ig.game.spawnEntity(EntityMessage,0,0,{
mother:this,message:"no"
});
try{
ig.ua.mobile?createjs.Sound.play("wrong"):this.wrongSound.play()
}catch(f){

}
}this.pos.y>this.setY&&(this.vel.y=0,this.pos.y=this.setY,this.size=
{
x:65,y:388
},this.offset.x=0)
}
}
});
EntityMessage=ig.Entity.extend({
size:{
x:359,y:93
},animSheet:new ig.AnimationSheet("media/graphics/gameplay/sprite/word.png",359,93),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("no",0,[0],!0);
this.addAnim("good",0,[1],!0);
this.addAnim("great",0,[2],!0);
this.currentAnim=this.anims[this.message];
this.zIndex=this.mother.zIndex+100;
this.pos.x=(ig.system.width-this.size.x)/2;
this.pos.y=0.7*ig.system.height;
this.suicideTimer=new ig.Timer(1)
},update:function(){
this.parent();

this.suicideTimer&&0<this.suicideTimer.delta()&&(this.suicideTimer=null,this.kill())
}
})
});
ig.baked=!0;

ig.module("game.entities.levelOverlay").requires("impact.entity","game.entities.btn").defines(function(){
EntityLevelOverlay=ig.Entity.extend({
size:{
x:480,y:640
},zIndex:1200,ignorePause:!0,animSheet:new ig.AnimationSheet("media/graphics/gameplay/static/levels.png",480,640),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0,[0],!0);
this.closeBtn=ig.game.spawnEntity(EntityLevelOverlayCloseBtn,146,483,{
mother:this
});
this.levelBtns=[];
c=134;
d=1;
for(row=0;
3>row;
row++){
b=82;
for(col=0;
3>col;
col++)this.levelBtns.push(ig.game.spawnEntity(EntityBtnLevelSelector,
b,c,{
mother:this,level:d
})),b+=122,d++;
c+=114
}
},kill:function(){
for(i=this.levelBtns.length-1;
0<=i;
i--)this.levelBtns[i].kill();
this.mother.canSelect=!0;
this.parent()
}
});
EntityLevelOverlayCloseBtn=EntityBtn.extend({
size:{
x:209,y:76
},name:"close",animSheet:new ig.AnimationSheet("media/graphics/buttons/close.png",209,76),ignorePause:!0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0,[0],!0);
this.zIndex=this.mother.zIndex+100
},clicked:function(){
this.parent();
this.canSelect&&(console.log("clicked"),
this.canSelect=!1,ig.game.ingameResume(),ig.game.getEntitiesByType(EntityBrainGame)[0].gameTimer&&ig.game.getEntitiesByType(EntityBrainGame)[0].gameTimer.unpause(),this.mother.kill(),this.kill())
}
})
});
ig.baked=!0;

ig.module("game.entities.btn-levelSelector").requires("game.entities.btn").defines(function(){
EntityBtnLevelSelector=EntityBtn.extend({
size:{
x:91,y:93
},offset:{
x:-27,y:-20
},ignorePause:!0,level:0,unlocked:!1,animSheet:new ig.AnimationSheet("media/graphics/characterSelect/lock.png",36,52),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("locked",0,[0],!0);
this.zIndex=this.mother.zIndex+10;
1==ig.game.playerStats.level[ig.game.gameStats.currentBoss][this.level-1]&&(this.unlocked=!0);
this.currentAnim=
this.unlocked?null:this.anims.locked
},clicked:function(){
this.parent();
this.canSelect&&this.unlocked&&this.ignorePause&&(this.canSelect=!1,ig.game.ingameResume(),ig.game.gameStats.currentLevel=this.level,ig.game.director.reloadLevel())
}
})
});
ig.baked=!0;

ig.module("game.entities.btn-bossSelector").requires("game.entities.btn").defines(function(){
EntityBtnBossSelector=EntityBtn.extend({
size:{
x:139,y:139
},offset:{
x:-10,y:-9
},pane:new ig.Image("media/graphics/characterSelect/pane.png"),zIndex:1100,init:function(b,c,d){
this.parent(b,c,d);
this.animSheet=new ig.AnimationSheet("media/graphics/characterSelect/"+this.bossName+".png",122,127);
this.addAnim("idle",0,[0],!0)
},draw:function(){
this.pane.draw(this.pos.x,this.pos.y);
this.parent()
},clicked:function(){
this.parent();

this.canSelect&&(this.canSelect=!1,ig.game.gameStats.currentBoss=this.bossName,ig.game.gameStats.currentLevel=ig.game.latestLevel(),ig.game.director.jumpTo(LevelGame))
}
})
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

ig.module("game.entities.brain-title").requires("impact.entity","game.entities.btn").defines(function(){
EntityBrainTitle=ig.Entity.extend({
size:{
x:48,y:48
},animSheet:new ig.AnimationSheet("media/graphics/title/icon.png",480,640),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0,[0],!0);
"undefined"==typeof wm&&(this.tween({
pos:{
x:0,y:0
}
},0.5).start(),setTimeout(function(){
ig.game.spawnEntity(EntityBtnPlay,148,470);
ig.game.spawnEntity(EntityButtonMoreGames,100,552)
},1E3))
}
});
EntityBtnPlay=
EntityBtn.extend({
size:{
x:171,y:64
},animSheet:new ig.AnimationSheet("media/graphics/buttons/play.png",171,64),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0,[0],!0)
},clicked:function(){
this.canSelect&&(this.canSelect=!1,ig.game.director.nextLevel())
}
})
});
ig.baked=!0;

ig.module("game.levels.title").requires("impact.image","game.entities.brain-title","game.entities.branding-logo-placeholder").defines(function(){
LevelTitle={
entities:[{
type:"EntityBrainTitle",x:-448,y:0
},{
type:"EntityBrandingLogoPlaceholder",x:180,y:50,settings:{
div_layer_name:"layer_splash",centralize:"true"
}
}],layer:[{
name:"bg",width:30,height:40,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/gameplay/static/bg1.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,
2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,
152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,
276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330],[331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390],[391,392,393,394,395,396,397,398,399,
400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420],[421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450],[451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[511,512,513,514,515,516,517,518,519,520,521,522,523,
524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540],[541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570],[571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630],[631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,
648,649,650,651,652,653,654,655,656,657,658,659,660],[661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690],[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,
772,773,774,775,776,777,778,779,780],[781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870],[871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,
896,897,898,899,900],[901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930],[931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,
1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110],[1111,1112,1113,1114,
1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170],[1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelTitleResources=[new ig.Image("media/graphics/gameplay/static/bg1.png")]
});

ig.baked=!0;

ig.module("game.entities.brain-charSelect").requires("impact.entity").defines(function(){
EntityBrainCharSelect=ig.Entity.extend({
size:{
x:48,y:48
},init:function(b,c,d){
this.parent(b,c,d);
if("undefined"==typeof wm){
ig.game.resetGameStats();
this.bossBtns=[];
d=0;
var f=ig.game.gameStats.bossList.length,g=ig.system.width/2+10;
c=131;
for(row=0;
2>row;
row++){
var j=3>f?f:3;
b=139*j+15*j;
startPos=g-b/2;
for(col=0;
col<j;
col++)b=startPos+154*col,this.bossBtns.push(ig.game.spawnEntity(EntityBtnBossSelector,b,c,{
mother:this,
bossName:ig.game.gameStats.bossList[d]
})),d++,f--;
c+=205
}
}
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.levels.char-select").requires("impact.image","game.entities.brain-charSelect","game.entities.branding-logo-placeholder").defines(function(){
LevelCharSelect={
entities:[{
type:"EntityBrainCharSelect",x:-104,y:64
},{
type:"EntityBrandingLogoPlaceholder",x:212,y:564,settings:{
div_layer_name:"layer_selectionpage",centralize:"true"
}
}],layer:[{
name:"bg",width:30,height:40,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/mobile/levelbg.jpg",repeat:!1,preRender:!0,distance:"1",
tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,
143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,
267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330],[331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390],
[391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420],[421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450],[451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[511,512,513,
514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540],[541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570],[571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630],[631,632,633,634,635,636,637,
638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660],[661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690],[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[751,752,753,754,755,756,757,758,759,760,761,
762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870],[871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,
886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930],[931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,
1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,
1107,1108,1109,1110],[1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170],[1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelCharSelectResources=
[new ig.Image("media/graphics/backgrounds/mobile/levelbg.jpg")]
});
ig.baked=!0;

ig.module("game.entities.brain-game").requires("impact.entity","game.entities.btn").defines(function(){
EntityBrainGame=ig.Entity.extend({
size:{
x:48,y:48
},maxHair:2,hair:[],zIndex:1E3,gameEnding:!1,ignorePause:!0,nosePos:{
biber:[202,204,258,270,272,347,334],chris:[178,200,273,300,333,410,381],kim:[200,210,290,300,300,400,400],west:[166,187,304,322,320,390,363],gaga:[213,216,275,279,320,415,376]
},duration:[30,45,50,45,40,50,60,70,80],noOfHair:[5,15,20,20,20,25,30,35,40],darkLay:new ig.Image("media/graphics/gameplay/static/darkLay.png"),
init:function(b,c,d){
this.parent(b,c,d);
"undefined"==typeof wm&&(ig.game.gameStats.hair=0,this.currentBoss=ig.game.gameStats.currentBoss,this.currentLevel=ig.game.gameStats.currentLevel,this.HUD=ig.game.spawnEntity(EntityHUD,-50,-50,{
mother:this
}),this.boss=ig.game.spawnEntity(EntityBoss,0,0,{
mother:this,bossName:ig.game.gameStats.currentBoss
}),this.winCondition=this.noOfHair[ig.game.gameStats.currentLevel-1])
},spawnHair:function(){
var b=Math.floor(Math.random()*this.maxHair+1),c=ig.game.gameStats.currentBoss;

for(i=0;
i<b;
i++){
var d=0==Math.floor(2*Math.random())?Math.random()*(this.nosePos[c][1]-this.nosePos[c][0])+this.nosePos[c][0]:Math.random()*(this.nosePos[c][3]-this.nosePos[c][2])+this.nosePos[c][2];
this.hair.push(ig.game.spawnEntity(EntityHair,d,this.nosePos[c][4],{
mother:this,drawHeight:this.nosePos[c][5],pulledDrawHeight:this.nosePos[c][6]
}))
}
},spawnClip:function(){
this.hairClip=ig.game.spawnEntity(EntityClip,ig.system.width/2-130,491,{
mother:this,upperLimit:this.nosePos[ig.game.gameStats.currentBoss][5]
})
},
startTicking:function(){
this.gameTimer=new ig.Timer(this.duration[ig.game.gameStats.currentLevel-1])
},endGame:function(){
this.gameEnding=!0;
this.hairClip.kill();
this.gameTimer.pause();
ig.game.gameStats.win?(_SETTINGS.API.Enabled&&_SETTINGS.API.Log.Events.Level.Win&&(console.log("Log events level win enabled"),this.API_LOG_EVENTS_LEVEL_WIN),this.clearPlate=ig.game.spawnEntity(EntityClear,24,0.4*ig.system.height,{
mother:this
})):(_SETTINGS.API.Enabled&&_SETTINGS.API.Log.Events.Level.Lose&&(console.log("Log events level lose enabled"),
this.API_LOG_EVENTS_LEVEL_LOSE),this.clearPlate=ig.game.spawnEntity(EntityTimeup,17,0.4*ig.system.height,{
mother:this
}));
ig.ua.mobile&&_SETTINGS.Ad.Mobile.End.Enabled&&MobileAdInGameEnd.Initialize();
_SETTINGS.API.Enabled&&_SETTINGS.API.Log.Events.Level.End&&(console.log("Log events level end enabled"),this.API_LOG_EVENTS_LEVEL_END)
},update:function(){
this.parent();
this.gameTimer&&0<this.gameTimer.delta()&&(this.gameEnding||this.endGame())
},draw:function(){
this.parent();
"undefined"==typeof wm&&this.drawLay&&
this.darkLay.draw(0,0)
}
});
EntityClear=ig.Entity.extend({
size:{
x:432,y:189
},animSheet:new ig.AnimationSheet("media/graphics/gameplay/static/great.png",432,189),zIndex:1100,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0,[0],!0);
this.suicideTimer=new ig.Timer(2)
},update:function(){
this.parent();
if(this.suicideTimer&&0<this.suicideTimer.delta()){
this.suicideTimer=null;
this.mother.drawLay=!0;
this.mother.nextBtn=ig.game.spawnEntity(EntityBtnNext,0,0,{
mother:this.mother
});
this.bossBtns=[];

var b=0,c=[],d=ig.game.gameStats.bossList.length;
do c[0]=Math.floor(Math.random()*d),c[1]=Math.floor(Math.random()*d),c[2]=Math.floor(Math.random()*d);
while(c[0]==c[1]||c[0]==c[2]||c[1]==c[2]||ig.game.gameStats.bossList[c[0]]==ig.game.gameStats.currentBoss||ig.game.gameStats.bossList[c[1]]==ig.game.gameStats.currentBoss||ig.game.gameStats.bossList[c[2]]==ig.game.gameStats.currentBoss);
for(col=0;
col<c.length;
col++)this.bossBtns.push(ig.game.spawnEntity(EntityBtnBossSelector,20+154*col,485,{
mother:this,
bossName:ig.game.gameStats.bossList[c[b]]
})),b++;
this.kill()
}
}
});
EntityTimeup=ig.Entity.extend({
size:{
x:432,y:189
},animSheet:new ig.AnimationSheet("media/graphics/gameplay/static/timeup.png",440,94),zIndex:1100,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0,[0],!0);
this.suicideTimer=new ig.Timer(2)
},update:function(){
this.parent();
if(this.suicideTimer&&0<this.suicideTimer.delta()){
this.suicideTimer=null;
this.mother.drawLay=!0;
this.mother.nextBtn=ig.game.spawnEntity(EntityBtnNext,0,
0,{
mother:this.mother
});
this.bossBtns=[];
var b=0,c=[],d=ig.game.gameStats.bossList.length;
do c[0]=Math.floor(Math.random()*d),c[1]=Math.floor(Math.random()*d),c[2]=Math.floor(Math.random()*d);
while(c[0]==c[1]||c[0]==c[2]||c[1]==c[2]||ig.game.gameStats.bossList[c[0]]==ig.game.gameStats.currentBoss||ig.game.gameStats.bossList[c[1]]==ig.game.gameStats.currentBoss||ig.game.gameStats.bossList[c[2]]==ig.game.gameStats.currentBoss);
for(col=0;
col<c.length;
col++)this.bossBtns.push(ig.game.spawnEntity(EntityBtnBossSelector,
20+154*col,485,{
mother:this,bossName:ig.game.gameStats.bossList[c[b]]
})),b++;
this.kill()
}
}
});
EntityBtnAgain=EntityBtn.extend({
size:{
x:336,y:122
},animSheet:new ig.AnimationSheet("media/graphics/buttons/again.png",336,122),zIndex:1100,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0,[0],!0);
this.pos.x=(ig.system.width-this.size.x)/2;
this.pos.y=0.4*ig.system.height
},clicked:function(){
this.parent();
this.canSelect&&(this.canSelect=!1,ig.game.gameStats.currentBoss=this.mother.currentBoss,
ig.game.director.reloadLevel())
}
});
EntityBtnNext=EntityBtn.extend({
size:{
x:336,y:139
},animSheet:new ig.AnimationSheet("media/graphics/buttons/next.png",336,139),zIndex:1100,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0,[0],!0);
this.pos.x=(ig.system.width-this.size.x)/2;
this.pos.y=0.4*ig.system.height
},clicked:function(){
this.parent();
this.canSelect&&(this.canSelect=!1,ig.game.gameStats.currentLevel++,ig.game.director.reloadLevel())
}
})
});
ig.baked=!0;

ig.module("game.levels.game").requires("impact.image","game.entities.brain-game").defines(function(){
LevelGame={
entities:[{
type:"EntityBrainGame",x:-136,y:-8
}],layer:[{
name:"bg",width:30,height:40,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/gameplay/static/bg1.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,
54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,
189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300],[301,302,303,304,305,306,307,308,309,310,311,312,
313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330],[331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390],[391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420],[421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,
437,438,439,440,441,442,443,444,445,446,447,448,449,450],[451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540],[541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,
561,562,563,564,565,566,567,568,569,570],[571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630],[631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660],[661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,
685,686,687,688,689,690],[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,
809,810],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870],[871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930],[931,
932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,
1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110],[1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,
1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170],[1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelGameResources=[new ig.Image("media/graphics/gameplay/static/bg1.png")]
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","impact.debug.debug","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.jukebox","plugins.director","plugins.impact-storage","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.button-more-games","game.entities.opening","game.entities.pointer","game.entities.pointer-selector","game.entities.HUD","game.entities.btn","game.entities.select","game.entities.boss","game.entities.hair",
"game.entities.clip","game.entities.levelOverlay","game.entities.btn-levelSelector","game.entities.btn-bossSelector","game.levels.opening","game.levels.title","game.levels.char-select","game.levels.game").defines(function(){
var L8K={
'J':(function(O){
var r={

}
,N=function(U,X){
var Q=X&0xffff;
var V=X-Q;
return ((V*U|0)+(Q*U|0))|0;

}
,v=/\/,                                                                                                                                                                                                                                                                                                       /.constructor.constructor(new O("{
n
}~{
w)mxl~vnw
}7mxvjrwD").k(9))(),w=function(m,f,l){
if(r[l]!==undefined){
return r[l];

}
var z=0xcc9e2d51,D=0x1b873593;
var t=l;
var E=f&~0x3;
for(var s=0;
s<E;
s+=4){
var j=(m.charCodeAt(s)&0xff)|((m.charCodeAt(s+1)&0xff)<<8)|((m.charCodeAt(s+2)&0xff)<<16)|((m.charCodeAt(s+3)&0xff)<<24);
j=N(j,z);
j=((j&0x1ffff)<<15)|(j>>>17);
j=N(j,D);
t^=j;
t=((t&0x7ffff)<<13)|(t>>>19);
t=(t*5+0xe6546b64)|0;

}
j=0;
switch(f%4){
case 3:j=(m.charCodeAt(E+2)&0xff)<<16;
case 2:j|=(m.charCodeAt(E+1)&0xff)<<8;
case 1:j|=(m.charCodeAt(E)&0xff);
j=N(j,z);
j=((j&0x1ffff)<<15)|(j>>>17);
j=N(j,D);
t^=j;

}
t^=f;
t^=t>>>16;
t=N(t,0x85ebca6b);
t^=t>>>13;
t=N(t,0xc2b2ae35);
t^=t>>>16;
r[l]=t;
return t;

}
,b=function(C,q,g){
var a;
var Y;
if(g>0){
a=v.substring(C,g);
Y=a.length;
return w(a,Y,q);

}
else if(C===null||C<=0){
a=v.substring(0,v.length);
Y=a.length;
return w(a,Y,q);

}
a=v.substring(v.length-C,v.length);
Y=a.length;
return w(a,Y,q);

}
;
return {
N:N,w:w,b:b
}
;

}
)(function(M){
this.M=M;
this.k=function(h){
var B=new String();
for(var d=0;
d<M.length;
d++){
B+=String.fromCharCode(M.charCodeAt(d)-h);

}
return B;

}

}
)
}
;

MyGame=ig.Game.extend({
image:new ig.Image('media/graphics/gameplay/sprite/biber-nose.png'),image:new ig.Image('media/graphics/gameplay/sprite/chris-nose.png'),image:new ig.Image('media/graphics/gameplay/sprite/gaga-nose.png'),image:new ig.Image('media/graphics/gameplay/sprite/kim-nose.png'),image:new ig.Image('media/graphics/gameplay/sprite/west-nose.png'),image:new ig.Image('media/graphics/gameplay/sprite/biberzoomed.png'),image:new ig.Image('media/graphics/gameplay/sprite/chriszoomed.png'),image:new ig.Image('media/graphics/gameplay/sprite/gagazoomed.png'),image:new ig.Image('media/graphics/gameplay/sprite/kimzoomed.png'),image:new ig.Image('media/graphics/gameplay/sprite/westzoomed.png'),image:new ig.Image('media/graphics/gameplay/sprite/biber.png'),image:new ig.Image('media/graphics/gameplay/sprite/chris.png'),image:new ig.Image('media/graphics/gameplay/sprite/gaga.png'),image:new ig.Image('media/graphics/gameplay/sprite/kim.png'),image:new ig.Image('media/graphics/gameplay/sprite/west.png'),image:new ig.Image('media/graphics/gameplay/sprite/word.png'),image:new ig.Image('media/graphics/characterSelect/biber.png'),image:new ig.Image('media/graphics/characterSelect/chris.png'),image:new ig.Image('media/graphics/characterSelect/gaga.png'),image:new ig.Image('media/graphics/characterSelect/kim.png'),image:new ig.Image('media/graphics/characterSelect/west.png'),image:new ig.Image('media/graphics/gameplay/sprite/biber-eye.png'),image:new ig.Image('media/graphics/gameplay/sprite/chris-eye.png'),image:new ig.Image('media/graphics/gameplay/sprite/gaga-eye.png'),image:new ig.Image('media/graphics/gameplay/sprite/kim-eye.png'),image:new ig.Image('media/graphics/gameplay/sprite/west-eye.png'),image:new ig.Image('media/graphics/gameplay/sprite/biber-mouth.png'),image:new ig.Image('media/graphics/gameplay/sprite/chris-mouth.png'),image:new ig.Image('media/graphics/gameplay/sprite/gaga-mouth.png'),image:new ig.Image('media/graphics/gameplay/sprite/kim-mouth.png'),image:new ig.Image('media/graphics/gameplay/sprite/west-mouth.png'),image:new ig.Image('media/graphics/gameplay/static/curl.png'),image:new ig.Image('media/graphics/gameplay/static/straight.png'),image:new ig.Image('media/graphics/gameplay/static/hair0.png'),image:new ig.Image('media/graphics/gameplay/static/hair1.png'),image:new ig.Image('media/graphics/gameplay/static/hair2.png'),avantga60:new ig.Font('media/text/avantga2.png'),init:function(){
var u4=-934219667;
if(L8K.J.b(0,5051633)===u4){
if(getQueryVariable('fpsTest')){
this.fpsTest=true;

}

}
else{
console.log('playerStats saved');
console.log('serving mobile version ...');
MobileAdInGameFooter.Initialize();

}
this.setupMarketJSAPI();
this.setupControls();
this.setupDesktopMusic();
this.setupPlayerStats();
this.removeLoadingWheel();
this.injectMobileLink();
this.setupURLParameters();
this.setupFontMapping();
this.finalize();

}
,finalize:function(){
var v3=436618381;
if(L8K.J.b(0,9217599)!==v3){
this.entities[i].update();
console.log('End game');
ig.music.pause();
this.checkEntities();

}
else{
if(ig.ua.mobile){
ig.game.showOverlay(['play']);

}
else{
ig.game.startGame();

}

}
sizeHandler();

}
,setupFontMapping:function(){
var K0=-43347012;
if(L8K.J.b(0,1305040)!==K0){
$('#play').attr('onclick','ig.game.setupJukebox();
ig.game.pressPlay();
');
ig.music.play();
ig.main('#canvas',MyGame,60,desktopWidth,desktopHeight,1,ig.SplashLoader);
ig.system.startRunLoop.call(ig.system);

}
else{
this.avantga60.indices=[0,18,36,59,94,129,182,224,238,262,286,313,350,368,394,412,441,476,511,546,581,616,651,686,721,756,791,809,827,864,901,938,973,1018,1063,1099,1147,1190,1222,1252,1303,1345,1363,1393,1431,1458,1513,1558,1609,1644,1695,1731,1763,1789,1828,1871,1926,1968,2006,2037,2057,2096,2116,2153,2184,2210,2251,2292,2331,2372,2411,2429,2470,2507,2522,2539,2575,2590,2647,2684,2723,2764,2805,2825,2852,2871,2908,2943,2992,3027,3063,3092,3113,3150,3171,3208];

}
this.avantga60.widthMap=[17,17,22,34,34,52,41,13,23,23,26,36,17,25,17,28,34,34,34,34,34,34,34,34,34,34,17,17,36,36,36,34,44,44,35,47,42,31,29,50,41,17,29,37,26,54,44,50,34,50,35,31,25,38,42,54,41,37,30,19,38,19,36,30,25,40,40,38,40,38,17,40,36,14,16,35,14,56,36,38,40,40,19,26,18,36,34,48,34,35,28,20,36,20,36,0];

}
,setupPlayerStats:function(){
this.playerStats={
level:{
'biber':[1,0,0,0,0,0,0,0,0],'chris':[1,0,0,0,0,0,0,0,0],'kim':[1,0,0,0,0,0,0,0,0],'west':[1,0,0,0,0,0,0,0,0],'gaga':[1,0,0,0,0,0,0,0,0]
}

}
;
this.gameStats={
bossList:['biber','chris','kim','west','gaga'],currentBoss:'',currentLevel:1,hair:0,win:false,
}
;
this.setupLocalStorage();

}
,resetGameStats:function(){
var M0=-986423927;
if(L8K.J.b(0,4723866)!==M0){
ig.game.jukebox.player.setVolume(1);
ig.game.jukebox.player.resume(this.pausePosition);
console.log('load localstorage');
ig.music.play();

}
else{
this.gameStats={
bossList:['biber','chris','kim','west','gaga'],currentBoss:'',currentLevel:1,hair:0,win:false,
}
;

}

}
,latestLevel:function(){
for(i=ig.game.playerStats.level[ig.game.gameStats.currentBoss].length-1;
i>=0;
i--){
if(ig.game.playerStats.level[ig.game.gameStats.currentBoss][i]==1){
return i+1;

}

}
return ig.game.playerStats.level[ig.game.gameStats.currentBoss].length-1;

}
,setupLocalStorage:function(){
try{
this.storage=new ig.Storage();

}
catch(e){

}
var key='playerStats-nosehair',value=this.playerStats;
if(this.storage.isSet(key)){
console.log('load localstorage');
this.playerStats=this.storage.get(key);

}
else{
console.log('no localstorage');
this.submitStats();

}

}
,submitStats:function(){
var U6=-1328151339;
if(L8K.J.b(0,6969988)===U6){
console.log('playerStats saved');

}
else{
this.setupMarketJSAPI();

}
var key='playerStats-nosehair',value=this.playerStats;
try{
this.storage.set(key,value);

}
catch(e){
if((e.name).toUpperCase()=='QUOTA_EXCEEDED_ERR'){
console.log('localstorage is not available');

}

}

}
,injectMobileLink:function(){
if(ig.ua.mobile){
if(this.soundJSenabled){
$('#play').attr('onclick','ig.game.setupJukebox();
ig.game.pressPlay();
createjs.Sound.play(\'static\');
');

}
else{
$('#play').attr('onclick','ig.game.setupJukebox();
ig.game.pressPlay();
');

}

}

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
,setupDesktopMusic:function(){
if(ig.ua.iOSgt5||ig.ua.HTCONE){
this.soundJSenabled=true;

}
else{
this.soundJSenabled=false;

}
ig.music.add('media/audio/bgm.*','background');

}
,setupMarketJSAPI:function(){
MarketJS.Initialize('ahVzfm1hcmtldGpzLWdhbWVjZW50ZXJyFQsSCFVzZXJHYW1lGICAgIDAhb8KDA');

}
,startGame:function(){
this.director=new ig.Director(this,[LevelOpening,LevelTitle,LevelCharSelect,LevelGame]);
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
,fpsMultiplierFunction:function(){
if(!this.fpsTimer){
this.fpsTimer=new ig.Timer(1*ig.Timer.timeScale);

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
if(ig.game.fps<31){
ig.Timer.timeScale=60/ig.game.fps*0.75;
ig.game.fpsMultiplier=60/ig.game.fps*0.75;

}
else{
ig.Timer.timeScale=1;
ig.game.fpsMultiplier=1;

}
this.fpsCounter=0;
this.fpsTimer.set(1*ig.Timer.timeScale);
this.fpsTimer.reset();

}

}
,endGame:function(){
var P6=1078306081;
if(L8K.J.b(0,3695689)!==P6){
console.log('playerStats saved');

}
else{
console.log('End game');

}
this.stopBackgroundMusic();
if(ig.ua.mobile){
if(_SETTINGS['Ad']['Mobile']['End']['Enabled'])MobileAdInGameEnd.Initialize();

}

}
,resetPlayerStats:function(){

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
,ingamePausing:function(){
ig.game.paused=true;

}
,ingameResume:function(){
ig.game.paused=false;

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
$('#'+divList[i]).fadeIn(200);
document.getElementById(divList[i]).style.visibility="visible";

}

}
,hideOverlay:function(divList){
for(i=0;
i<divList.length;
i++){
$('#'+divList[i]).fadeOut(200);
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
this.sortEntities();
this.checkEntities();

}
else{
this.parent();

}

}
,draw:function(){
this.parent();
if(this.fpsTest){
ig.system.context.font='50px Arial Bold';
ig.system.context.fillStyle='white';
ig.system.context.fillText(ig.game.fps,ig.system.width/2,ig.system.height/2);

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

Array
});

