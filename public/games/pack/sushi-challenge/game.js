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
Enabled:!1,Link:"http://google.com",LinkEnabled:!0,Width:280,Height:34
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
b+a.MobileAdInGamePreroll2,a=c+a.MobileAdInGamePreroll3,e=Math.floor(100*Math.random());
console.log("seed: ",e);
e<=b?this.selectedOverlayName="MobileAdInGamePreroll":e<=c?this.selectedOverlayName="MobileAdInGamePreroll2":e<=a&&(this.selectedOverlayName="MobileAdInGamePreroll3");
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
var a=_SETTINGS.Ad.Mobile.Header.Rotation.Weight,b=a.MobileAdInGameHeader,c=b+a.MobileAdInGameHeader2,a=c+a.MobileAdInGameHeader3,e=Math.floor(100*Math.random());
console.log("seed: ",e);
e<=b?this.selectedOverlayName="MobileAdInGameHeader":e<=c?this.selectedOverlayName="MobileAdInGameHeader2":
e<=a&&(this.selectedOverlayName="MobileAdInGameHeader3");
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
var a=_SETTINGS.Ad.Mobile.Footer.Rotation.Weight,b=a.MobileAdInGameFooter,c=b+a.MobileAdInGameFooter2,a=c+a.MobileAdInGameFooter3,e=Math.floor(100*Math.random());
console.log("seed: ",e);
e<=b?this.selectedOverlayName="MobileAdInGameFooter":e<=c?this.selectedOverlayName="MobileAdInGameFooter2":
e<=a&&(this.selectedOverlayName="MobileAdInGameFooter3");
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
e=Math.floor(100*Math.random());
console.log("seed: ",e);
e<=b?this.selectedOverlayName="MobileAdInGameEnd":e<=c?this.selectedOverlayName="MobileAdInGameEnd2":e<=a&&(this.selectedOverlayName="MobileAdInGameEnd3");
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
function c(a,g,v){
if(v===b&&1===a.nodeType)if(v="data-"+g.replace(rc,"-$1").toLowerCase(),v=a.getAttribute(v),"string"==typeof v){
try{
v="true"===v?!0:"false"===v?!1:"null"===v?null:+v+""===v?+v:sc.test(v)?d.parseJSON(v):v
}catch(c){

}d.data(a,g,v)
}else v=b;
return v
}function e(a){
for(var g in a)if(!("data"===g&&d.isEmptyObject(a[g]))&&"toJSON"!==g)return!1;
return!0
}function f(){
return!1
}function j(){
return!0
}function l(a){
return!a||!a.parentNode||11===a.parentNode.nodeType
}function n(a,
g){
do a=a[g];
while(a&&1!==a.nodeType);
return a
}function m(a,g,b){
g=g||0;
if(d.isFunction(g))return d.grep(a,function(a,r){
return!!g.call(a,r,a)===b
});
if(g.nodeType)return d.grep(a,function(a){
return a===g===b
});
if("string"==typeof g){
var c=d.grep(a,function(a){
return 1===a.nodeType
});
if(uc.test(g))return d.filter(g,c,!b);
g=d.filter(g,c)
}return d.grep(a,function(a){
return 0<=d.inArray(a,g)===b
})
}function q(a){
var g=qb.split("|");
a=a.createDocumentFragment();
if(a.createElement)for(;
g.length;
)a.createElement(g.pop());

return a
}function s(a,g){
if(1===g.nodeType&&d.hasData(a)){
var b,c,f;
c=d._data(a);
var e=d._data(g,c),u=c.events;
if(u)for(b in delete e.handle,e.events={

},u){
c=0;
for(f=u[b].length;
c<f;
c++)d.event.add(g,b,u[b][c])
}e.data&&(e.data=d.extend({

},e.data))
}
}function p(a,g){
var b;
1===g.nodeType&&(g.clearAttributes&&g.clearAttributes(),g.mergeAttributes&&g.mergeAttributes(a),b=g.nodeName.toLowerCase(),"object"===b?(g.parentNode&&(g.outerHTML=a.outerHTML),d.support.html5Clone&&a.innerHTML&&!d.trim(g.innerHTML)&&
(g.innerHTML=a.innerHTML)):"input"===b&&rb.test(a.type)?(g.defaultChecked=g.checked=a.checked,g.value!==a.value&&(g.value=a.value)):"option"===b?g.selected=a.defaultSelected:"input"===b||"textarea"===b?g.defaultValue=a.defaultValue:"script"===b&&g.text!==a.text&&(g.text=a.text),g.removeAttribute(d.expando))
}function x(a){
return"undefined"!=typeof a.getElementsByTagName?a.getElementsByTagName("*"):"undefined"!=typeof a.querySelectorAll?a.querySelectorAll("*"):[]
}function y(a){
rb.test(a.type)&&(a.defaultChecked=
a.checked)
}function F(a,g){
if(g in a)return g;
for(var b=g.charAt(0).toUpperCase()+g.slice(1),d=g,c=sb.length;
c--;
)if(g=sb[c]+b,g in a)return g;
return d
}function I(a,g){
return a=g||a,"none"===d.css(a,"display")||!d.contains(a.ownerDocument,a)
}function E(a,g){
for(var b,c,f=[],e=0,u=a.length;
e<u;
e++)b=a[e],b.style&&(f[e]=d._data(b,"olddisplay"),g?(!f[e]&&"none"===b.style.display&&(b.style.display=""),""===b.style.display&&I(b)&&(f[e]=d._data(b,"olddisplay",tb(b.nodeName)))):(c=L(b,"display"),!f[e]&&
"none"!==c&&d._data(b,"olddisplay",c)));
for(e=0;
e<u;
e++)if(b=a[e],b.style&&(!g||"none"===b.style.display||""===b.style.display))b.style.display=g?f[e]||"":"none";
return a
}function C(a,g,b){
return(a=vc.exec(g))?Math.max(0,a[1]-(b||0))+(a[2]||"px"):g
}function ub(a,g,b,c){
g=b===(c?"border":"content")?4:"width"===g?1:0;
for(var f=0;
4>g;
g+=2)"margin"===b&&(f+=d.css(a,b+aa[g],!0)),c?("content"===b&&(f-=parseFloat(L(a,"padding"+aa[g]))||0),"margin"!==b&&(f-=parseFloat(L(a,"border"+aa[g]+"Width"))||0)):(f+=
parseFloat(L(a,"padding"+aa[g]))||0,"padding"!==b&&(f+=parseFloat(L(a,"border"+aa[g]+"Width"))||0));
return f
}function vb(a,g,b){
var c="width"===g?a.offsetWidth:a.offsetHeight,f=!0,e=d.support.boxSizing&&"border-box"===d.css(a,"boxSizing");
if(0>=c||null==c){
c=L(a,g);
if(0>c||null==c)c=a.style[g];
if(sa.test(c))return c;
f=e&&(d.support.boxSizingReliable||c===a.style[g]);
c=parseFloat(c)||0
}return c+ub(a,g,b||(e?"border":"content"),f)+"px"
}function tb(a){
if(Ra[a])return Ra[a];
var g=d("<"+a+">").appendTo(z.body),
b=g.css("display");
g.remove();
if("none"===b||""===b){
ha=z.body.appendChild(ha||d.extend(z.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!ia||!ha.createElement)ia=(ha.contentWindow||ha.contentDocument).document,ia.write("<!doctype html><html><body>"),ia.close();
g=ia.body.appendChild(ia.createElement(a));
b=L(g,"display");
z.body.removeChild(ha)
}return Ra[a]=b,b
}function Sa(a,g,b,c){
var f;
if(d.isArray(g))d.each(g,function(g,d){
b||wc.test(a)?c(a,d):Sa(a+"["+("object"==typeof d?g:"")+"]",
d,b,c)
});
else if(!b&&"object"===d.type(g))for(f in g)Sa(a+"["+f+"]",g[f],b,c);
else c(a,g)
}function wb(a){
return function(g,b){
"string"!=typeof g&&(b=g,g="*");
var c,f,e=g.toLowerCase().split(ba),u=0,j=e.length;
if(d.isFunction(b))for(;
u<j;
u++)c=e[u],(f=/^\+/.test(c))&&(c=c.substr(1)||"*"),c=a[c]=a[c]||[],c[f?"unshift":"push"](b)
}
}function ta(a,g,v,d,c,f){
c=c||g.dataTypes[0];
f=f||{

};
f[c]=!0;
var e;
c=a[c];
for(var j=0,l=c?c.length:0,m=a===Ta;
j<l&&(m||!e);
j++)e=c[j](g,v,d),"string"==typeof e&&(!m||f[e]?
e=b:(g.dataTypes.unshift(e),e=ta(a,g,v,d,e,f)));
return(m||!e)&&!f["*"]&&(e=ta(a,g,v,d,"*",f)),e
}function xb(a,g){
var v,c,f=d.ajaxSettings.flatOptions||{

};
for(v in g)g[v]!==b&&((f[v]?a:c||(c={

}))[v]=g[v]);
c&&d.extend(!0,a,c)
}function yb(){
try{
return new a.XMLHttpRequest
}catch(r){

}
}function zb(){
return setTimeout(function(){
ua=b
},0),ua=d.now()
}function Ab(a,g,b){
var c,f=0,e=va.length,u=d.Deferred().always(function(){
delete j.elem
}),j=function(){
for(var g=ua||zb(),g=Math.max(0,l.startTime+l.duration-
g),b=1-(g/l.duration||0),v=0,d=l.tweens.length;
v<d;
v++)l.tweens[v].run(b);
return u.notifyWith(a,[l,b,g]),1>b&&d?g:(u.resolveWith(a,[l]),!1)
},l=u.promise({
elem:a,props:d.extend({

},g),opts:d.extend(!0,{
specialEasing:{

}
},b),originalProperties:g,originalOptions:b,startTime:ua||zb(),duration:b.duration,tweens:[],createTween:function(g,b){
var v=d.Tween(a,l.opts,g,b,l.opts.specialEasing[g]||l.opts.easing);
return l.tweens.push(v),v
},stop:function(g){
for(var b=0,v=g?l.tweens.length:0;
b<v;
b++)l.tweens[b].run(1);

return g?u.resolveWith(a,[l,g]):u.rejectWith(a,[l,g]),this
}
});
g=l.props;
b=l.opts.specialEasing;
var m,p,t,q;
for(c in g)if(m=d.camelCase(c),p=b[m],t=g[c],d.isArray(t)&&(p=t[1],t=g[c]=t[0]),c!==m&&(g[m]=t,delete g[c]),(q=d.cssHooks[m])&&"expand"in q)for(c in t=q.expand(t),delete g[m],t)c in g||(g[c]=t[c],b[c]=p);
else b[m]=p;
for(;
f<e;
f++)if(c=va[f].call(l,a,g,l.opts))return c;
var n=l;
d.each(g,function(a,r){
for(var g=(na[a]||[]).concat(na["*"]),b=0,v=g.length;
b<v&&!g[b].call(n,a,r);
b++);

});
return d.isFunction(l.opts.start)&&
l.opts.start.call(a,l),d.fx.timer(d.extend(j,{
anim:l,queue:l.opts.queue,elem:a
})),l.progress(l.opts.progress).done(l.opts.done,l.opts.complete).fail(l.opts.fail).always(l.opts.always)
}function M(a,g,b,d,c){
return new M.prototype.init(a,g,b,d,c)
}function wa(a,g){
var b,d={
height:a
},c=0;
for(g=g?1:0;
4>c;
c+=2-g)b=aa[c],d["margin"+b]=d["padding"+b]=a;
return g&&(d.opacity=d.width=a),d
}function Bb(a){
return d.isWindow(a)?a:9===a.nodeType?a.defaultView||a.parentWindow:!1
}var Cb,xa,z=a.document,yc=a.location,
zc=a.navigator,Ac=a.jQuery,Bc=a.$,Db=Array.prototype.push,W=Array.prototype.slice,Eb=Array.prototype.indexOf,Cc=Object.prototype.toString,Ua=Object.prototype.hasOwnProperty,Va=String.prototype.trim,d=function(a,g){
return new d.fn.init(a,g,Cb)
},ya=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Dc=/\S/,ba=/\s+/,Ec=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Fc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Fb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Gc=/^[\],:{

}\s]*$/,Hc=/(?:^|:|,)(?:\s*\[)+/g,Ic=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,
Jc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,Kc=/^-ms-/,Lc=/-([\da-z])/gi,Mc=function(a,g){
return(g+"").toUpperCase()
},za=function(){
z.addEventListener?(z.removeEventListener("DOMContentLoaded",za,!1),d.ready()):"complete"===z.readyState&&(z.detachEvent("onreadystatechange",za),d.ready())
},Gb={

};
d.fn=d.prototype={
constructor:d,init:function(a,g,v){
var c,f;
if(!a)return this;
if(a.nodeType)return this.context=this[0]=a,this.length=1,this;
if("string"==typeof a){
"<"===a.charAt(0)&&
">"===a.charAt(a.length-1)&&3<=a.length?c=[null,a,null]:c=Fc.exec(a);
if(c&&(c[1]||!g)){
if(c[1])return g=g instanceof d?g[0]:g,f=g&&g.nodeType?g.ownerDocument||g:z,a=d.parseHTML(c[1],f,!0),Fb.test(c[1])&&d.isPlainObject(g)&&this.attr.call(a,g,!0),d.merge(this,a);
if((g=z.getElementById(c[2]))&&g.parentNode){
if(g.id!==c[2])return v.find(a);
this.length=1;
this[0]=g
}return this.context=z,this.selector=a,this
}return!g||g.jquery?(g||v).find(a):this.constructor(g).find(a)
}return d.isFunction(a)?v.ready(a):
(a.selector!==b&&(this.selector=a.selector,this.context=a.context),d.makeArray(a,this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return W.call(this)
},get:function(a){
return null==a?this.toArray():0>a?this[this.length+a]:this[a]
},pushStack:function(a,g,b){
a=d.merge(this.constructor(),a);
return a.prevObject=this,a.context=this.context,"find"===g?a.selector=this.selector+(this.selector?" ":"")+b:g&&(a.selector=this.selector+"."+g+"("+b+")"),a
},each:function(a,
g){
return d.each(this,a,g)
},ready:function(a){
return d.ready.promise().done(a),this
},eq:function(a){
return a=+a,-1===a?this.slice(a):this.slice(a,a+1)
},first:function(){
return this.eq(0)
},last:function(){
return this.eq(-1)
},slice:function(){
return this.pushStack(W.apply(this,arguments),"slice",W.call(arguments).join(","))
},map:function(a){
return this.pushStack(d.map(this,function(g,b){
return a.call(g,b,g)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Db,sort:[].sort,splice:[].splice
};

d.fn.init.prototype=d.fn;
d.extend=d.fn.extend=function(){
var a,g,v,c,f,e,u=arguments[0]||{

},j=1,l=arguments.length,m=!1;
"boolean"==typeof u&&(m=u,u=arguments[1]||{

},j=2);
"object"!=typeof u&&!d.isFunction(u)&&(u={

});
for(l===j&&(u=this,--j);
j<l;
j++)if(null!=(a=arguments[j]))for(g in a)v=u[g],c=a[g],u!==c&&(m&&c&&(d.isPlainObject(c)||(f=d.isArray(c)))?(f?(f=!1,e=v&&d.isArray(v)?v:[]):e=v&&d.isPlainObject(v)?v:{

},u[g]=d.extend(m,e,c)):c!==b&&(u[g]=c));
return u
};
d.extend({
noConflict:function(r){
return a.$===
d&&(a.$=Bc),r&&a.jQuery===d&&(a.jQuery=Ac),d
},isReady:!1,readyWait:1,holdReady:function(a){
a?d.readyWait++:d.ready(!0)
},ready:function(a){
if(!(!0===a?--d.readyWait:d.isReady)){
if(!z.body)return setTimeout(d.ready,1);
d.isReady=!0;
!0!==a&&0<--d.readyWait||(xa.resolveWith(z,[d]),d.fn.trigger&&d(z).trigger("ready").off("ready"))
}
},isFunction:function(a){
return"function"===d.type(a)
},isArray:Array.isArray||function(a){
return"array"===d.type(a)
},isWindow:function(a){
return null!=a&&a==a.window
},isNumeric:function(a){
return!isNaN(parseFloat(a))&&
isFinite(a)
},type:function(a){
return null==a?String(a):Gb[Cc.call(a)]||"object"
},isPlainObject:function(a){
if(!a||"object"!==d.type(a)||a.nodeType||d.isWindow(a))return!1;
try{
if(a.constructor&&!Ua.call(a,"constructor")&&!Ua.call(a.constructor.prototype,"isPrototypeOf"))return!1
}catch(g){
return!1
}for(var v in a);
return v===b||Ua.call(a,v)
},isEmptyObject:function(a){
for(var g in a)return!1;
return!0
},error:function(a){
throw Error(a);

},parseHTML:function(a,g,b){
var c;
return!a||"string"!=typeof a?null:
("boolean"==typeof g&&(b=g,g=0),g=g||z,(c=Fb.exec(a))?[g.createElement(c[1])]:(c=d.buildFragment([a],g,b?null:[]),d.merge([],(c.cacheable?d.clone(c.fragment):c.fragment).childNodes)))
},parseJSON:function(r){
if(!r||"string"!=typeof r)return null;
r=d.trim(r);
if(a.JSON&&a.JSON.parse)return a.JSON.parse(r);
if(Gc.test(r.replace(Ic,"@").replace(Jc,"]").replace(Hc,"")))return(new Function("return "+r))();
d.error("Invalid JSON: "+r)
},parseXML:function(r){
var g,v;
if(!r||"string"!=typeof r)return null;
try{
a.DOMParser?
(v=new DOMParser,g=v.parseFromString(r,"text/xml")):(g=new ActiveXObject("Microsoft.XMLDOM"),g.async="false",g.loadXML(r))
}catch(c){
g=b
}return(!g||!g.documentElement||g.getElementsByTagName("parsererror").length)&&d.error("Invalid XML: "+r),g
},noop:function(){

},globalEval:function(r){
r&&Dc.test(r)&&(a.execScript||function(r){
a.eval.call(a,r)
})(r)
},camelCase:function(a){
return a.replace(Kc,"ms-").replace(Lc,Mc)
},nodeName:function(a,g){
return a.nodeName&&a.nodeName.toLowerCase()===g.toLowerCase()
},
each:function(a,g,v){
var c,f=0,e=a.length,u=e===b||d.isFunction(a);
if(v)if(u)for(c in a){
if(!1===g.apply(a[c],v))break
}else for(;
f<e&&!1!==g.apply(a[f++],v);
);
else if(u)for(c in a){
if(!1===g.call(a[c],c,a[c]))break
}else for(;
f<e&&!1!==g.call(a[f],f,a[f++]);
);
return a
},trim:Va&&!Va.call("\ufeff\u00a0")?function(a){
return null==a?"":Va.call(a)
}:function(a){
return null==a?"":(a+"").replace(Ec,"")
},makeArray:function(a,g){
var b,c=g||[];
return null!=a&&(b=d.type(a),null==a.length||"string"===b||"function"===
b||"regexp"===b||d.isWindow(a)?Db.call(c,a):d.merge(c,a)),c
},inArray:function(a,g,b){
var c;
if(g){
if(Eb)return Eb.call(g,a,b);
c=g.length;
for(b=b?0>b?Math.max(0,c+b):b:0;
b<c;
b++)if(b in g&&g[b]===a)return b
}return-1
},merge:function(a,g){
var c=g.length,d=a.length,f=0;
if("number"==typeof c)for(;
f<c;
f++)a[d++]=g[f];
else for(;
g[f]!==b;
)a[d++]=g[f++];
return a.length=d,a
},grep:function(a,g,b){
var c,d=[],f=0,e=a.length;
for(b=!!b;
f<e;
f++)c=!!g(a[f],f),b!==c&&d.push(a[f]);
return d
},map:function(a,g,c){
var f,
e,A=[],u=0,j=a.length;
if(a instanceof d||j!==b&&"number"==typeof j&&(0<j&&a[0]&&a[j-1]||0===j||d.isArray(a)))for(;
u<j;
u++)f=g(a[u],u,c),null!=f&&(A[A.length]=f);
else for(e in a)f=g(a[e],e,c),null!=f&&(A[A.length]=f);
return A.concat.apply([],A)
},guid:1,proxy:function(a,g){
var c,f,e;
return"string"==typeof g&&(c=a[g],g=a,a=c),d.isFunction(a)?(f=W.call(arguments,2),e=function(){
return a.apply(g,f.concat(W.call(arguments)))
},e.guid=a.guid=a.guid||d.guid++,e):b
},access:function(a,g,c,f,e,A,u){
var j,l=null==
c,m=0,p=a.length;
if(c&&"object"==typeof c){
for(m in c)d.access(a,g,m,c[m],1,A,f);
e=1
}else if(f!==b){
j=u===b&&d.isFunction(f);
l&&(j?(j=g,g=function(a,r,g){
return j.call(d(a),g)
}):(g.call(a,f),g=null));
if(g)for(;
m<p;
m++)g(a[m],c,j?f.call(a[m],m,g(a[m],c)):f,u);
e=1
}return e?a:l?g.call(a):p?g(a[0],c):A
},now:function(){
return(new Date).getTime()
}
});
d.ready.promise=function(r){
if(!xa)if(xa=d.Deferred(),"complete"===z.readyState)setTimeout(d.ready,1);
else if(z.addEventListener)z.addEventListener("DOMContentLoaded",
za,!1),a.addEventListener("load",d.ready,!1);
else{
z.attachEvent("onreadystatechange",za);
a.attachEvent("onload",d.ready);
var g=!1;
try{
g=null==a.frameElement&&z.documentElement
}catch(b){

}g&&g.doScroll&&function tc(){
if(!d.isReady){
try{
g.doScroll("left")
}catch(a){
return setTimeout(tc,50)
}d.ready()
}
}()
}return xa.promise(r)
};
d.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(a,g){
Gb["[object "+g+"]"]=g.toLowerCase()
});
Cb=d(z);
var Hb={

};
d.Callbacks=function(a){
var g;
if("string"==
typeof a){
if(!(g=Hb[a])){
g=a;
var c=Hb[g]={

};
g=(d.each(g.split(ba),function(a,r){
c[r]=!0
}),c)
}
}else g=d.extend({

},a);
a=g;
var f,e,j,u,l,m,p=[],q=!a.once&&[],t=function(g){
f=a.memory&&g;
e=!0;
m=u||0;
u=0;
l=p.length;
for(j=!0;
p&&m<l;
m++)if(!1===p[m].apply(g[0],g[1])&&a.stopOnFalse){
f=!1;
break
}j=!1;
p&&(q?q.length&&t(q.shift()):f?p=[]:n.disable())
},n={
add:function(){
if(p){
var g=p.length;
(function xc(g){
d.each(g,function(g,b){
var c=d.type(b);
"function"===c&&(!a.unique||!n.has(b))?p.push(b):b&&b.length&&"string"!==
c&&xc(b)
})
})(arguments);
j?l=p.length:f&&(u=g,t(f))
}return this
},remove:function(){
return p&&d.each(arguments,function(a,r){
for(var g;
-1<(g=d.inArray(r,p,g));
)p.splice(g,1),j&&(g<=l&&l--,g<=m&&m--)
}),this
},has:function(a){
return-1<d.inArray(a,p)
},empty:function(){
return p=[],this
},disable:function(){
return p=q=f=b,this
},disabled:function(){
return!p
},lock:function(){
return q=b,f||n.disable(),this
},locked:function(){
return!q
},fireWith:function(a,r){
return r=r||[],r=[a,r.slice?r.slice():r],p&&(!e||q)&&
(j?q.push(r):t(r)),this
},fire:function(){
return n.fireWith(this,arguments),this
},fired:function(){
return!!e
}
};
return n
};
d.extend({
Deferred:function(a){
var g=[["resolve","done",d.Callbacks("once memory"),"resolved"],["reject","fail",d.Callbacks("once memory"),"rejected"],["notify","progress",d.Callbacks("memory")]],b="pending",c={
state:function(){
return b
},always:function(){
return f.done(arguments).fail(arguments),this
},then:function(){
var a=arguments;
return d.Deferred(function(r){
d.each(g,function(g,
b){
var c=b[0],v=a[g];
f[b[1]](d.isFunction(v)?function(){
var a=v.apply(this,arguments);
a&&d.isFunction(a.promise)?a.promise().done(r.resolve).fail(r.reject).progress(r.notify):r[c+"With"](this===f?r:this,[a])
}:r[c])
});
a=null
}).promise()
},promise:function(a){
return null!=a?d.extend(a,c):c
}
},f={

};
return c.pipe=c.then,d.each(g,function(a,r){
var d=r[2],e=r[3];
c[r[1]]=d.add;
e&&d.add(function(){
b=e
},g[a^1][2].disable,g[2][2].lock);
f[r[0]]=d.fire;
f[r[0]+"With"]=d.fireWith
}),c.promise(f),a&&a.call(f,f),f
},
when:function(a){
var g=0,b=W.call(arguments),c=b.length,f=1!==c||a&&d.isFunction(a.promise)?c:0,e=1===f?a:d.Deferred(),u=function(a,r,g){
return function(b){
r[a]=this;
g[a]=1<arguments.length?W.call(arguments):b;
g===j?e.notifyWith(r,g):--f||e.resolveWith(r,g)
}
},j,l,m;
if(1<c){
j=Array(c);
l=Array(c);
for(m=Array(c);
g<c;
g++)b[g]&&d.isFunction(b[g].promise)?b[g].promise().done(u(g,m,b)).fail(e.reject).progress(u(g,l,j)):--f
}return f||e.resolveWith(m,b),e.promise()
}
});
var Nc=d,Wa,K,Aa,ca,Ba,Ca,P,da,Da,Xa,
oa,Ib,G=z.createElement("div");
G.setAttribute("className","t");
G.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";
Aa=G.getElementsByTagName("*");
ca=G.getElementsByTagName("a")[0];
ca.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Aa||!Aa.length)Wa={

};
else{
Ba=z.createElement("select");
Ca=Ba.appendChild(z.createElement("option"));
P=G.getElementsByTagName("input")[0];
K={
leadingWhitespace:3===G.firstChild.nodeType,tbody:!G.getElementsByTagName("tbody").length,htmlSerialize:!!G.getElementsByTagName("link").length,
style:/top/.test(ca.getAttribute("style")),hrefNormalized:"/a"===ca.getAttribute("href"),opacity:/^0.5/.test(ca.style.opacity),cssFloat:!!ca.style.cssFloat,checkOn:"on"===P.value,optSelected:Ca.selected,getSetAttribute:"t"!==G.className,enctype:!!z.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==z.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===z.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
P.checked=!0;
K.noCloneChecked=P.cloneNode(!0).checked;
Ba.disabled=!0;
K.optDisabled=!Ca.disabled;
try{
delete G.test
}catch(Pd){
K.deleteExpando=!1
}!G.addEventListener&&G.attachEvent&&G.fireEvent&&(G.attachEvent("onclick",Ib=function(){
K.noCloneEvent=!1
}),G.cloneNode(!0).fireEvent("onclick"),G.detachEvent("onclick",Ib));
P=z.createElement("input");
P.value="t";
P.setAttribute("type","radio");
K.radioValue="t"===P.value;
P.setAttribute("checked",
"checked");
P.setAttribute("name","t");
G.appendChild(P);
da=z.createDocumentFragment();
da.appendChild(G.lastChild);
K.checkClone=da.cloneNode(!0).cloneNode(!0).lastChild.checked;
K.appendChecked=P.checked;
da.removeChild(P);
da.appendChild(G);
if(G.attachEvent)for(Xa in{
submit:!0,change:!0,focusin:!0
})Da="on"+Xa,(oa=Da in G)||(G.setAttribute(Da,"return;
"),oa="function"==typeof G[Da]),K[Xa+"Bubbles"]=oa;
Wa=(d(function(){
var r,g,b,c,d=z.getElementsByTagName("body")[0];
d&&(r=z.createElement("div"),r.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",d.insertBefore(r,d.firstChild),g=z.createElement("div"),r.appendChild(g),g.innerHTML="<table><tr><td></td><td>t</td></tr></table>",b=g.getElementsByTagName("td"),b[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",oa=0===b[0].offsetHeight,b[0].style.display="",b[1].style.display="none",K.reliableHiddenOffsets=oa&&0===b[0].offsetHeight,g.innerHTML="",g.style.cssText="box-sizing:border-box;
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
K.boxSizing=4===g.offsetWidth,K.doesNotIncludeMarginInBodyOffset=1!==d.offsetTop,a.getComputedStyle&&(K.pixelPosition="1%"!==(a.getComputedStyle(g,null)||{

}).top,K.boxSizingReliable="4px"===(a.getComputedStyle(g,null)||{
width:"4px"
}).width,c=z.createElement("div"),c.style.cssText=g.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",c.style.marginRight=c.style.width="0",g.style.width="1px",g.appendChild(c),K.reliableMarginRight=!parseFloat((a.getComputedStyle(c,null)||{

}).marginRight)),
"undefined"!=typeof g.style.zoom&&(g.innerHTML="",g.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",K.inlineBlockNeedsLayout=3===g.offsetWidth,g.style.display="block",g.style.overflow="visible",g.innerHTML="<div></div>",g.firstChild.style.width="5px",K.shrinkWrapBlocks=3!==g.offsetWidth,r.style.zoom=1),d.removeChild(r))
}),da.removeChild(G),Aa=ca=Ba=Ca=P=da=G=null,K)
}Nc.support=Wa;
var sc=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,rc=/([A-Z])/g;

d.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(d.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(a){
return a=a.nodeType?d.cache[a[d.expando]]:a[d.expando],!!a&&!e(a)
},data:function(a,g,c,f){
if(d.acceptData(a)){
var e,j,u=d.expando,l="string"==typeof g,m=a.nodeType,p=m?d.cache:a,q=m?a[u]:a[u]&&u;
if(q&&p[q]&&(f||p[q].data)||!(l&&c===b)){
q||(m?a[u]=q=d.deletedIds.pop()||d.guid++:q=u);
p[q]||(p[q]={

},
m||(p[q].toJSON=d.noop));
if("object"==typeof g||"function"==typeof g)f?p[q]=d.extend(p[q],g):p[q].data=d.extend(p[q].data,g);
return e=p[q],f||(e.data||(e.data={

}),e=e.data),c!==b&&(e[d.camelCase(g)]=c),l?(j=e[g],null==j&&(j=e[d.camelCase(g)])):j=e,j
}
}
},removeData:function(a,g,b){
if(d.acceptData(a)){
var c,f,j,u=a.nodeType,l=u?d.cache:a,m=u?a[d.expando]:d.expando;
if(l[m]){
if(g&&(c=b?l[m]:l[m].data)){
d.isArray(g)||(g in c?g=[g]:(g=d.camelCase(g),g in c?g=[g]:g=g.split(" ")));
f=0;
for(j=g.length;
f<j;
f++)delete c[g[f]];

if(!(b?e:d.isEmptyObject)(c))return
}if(b||!(delete l[m].data,!e(l[m])))u?d.cleanData([a],!0):d.support.deleteExpando||l!=l.window?delete l[m]:l[m]=null
}
}
},_data:function(a,g,b){
return d.data(a,g,b,!0)
},acceptData:function(a){
var g=a.nodeName&&d.noData[a.nodeName.toLowerCase()];
return!g||!0!==g&&a.getAttribute("classid")===g
}
});
d.fn.extend({
data:function(a,g){
var v,f,e,j,u,l=this[0],m=0,p=null;
if(a===b){
if(this.length&&(p=d.data(l),1===l.nodeType&&!d._data(l,"parsedAttrs"))){
e=l.attributes;
for(u=e.length;
m<
u;
m++)j=e[m].name,j.indexOf("data-")||(j=d.camelCase(j.substring(5)),c(l,j,p[j]));
d._data(l,"parsedAttrs",!0)
}return p
}return"object"==typeof a?this.each(function(){
d.data(this,a)
}):(v=a.split(".",2),v[1]=v[1]?"."+v[1]:"",f=v[1]+"!",d.access(this,function(g){
if(g===b)return p=this.triggerHandler("getData"+f,[v[0]]),p===b&&l&&(p=d.data(l,a),p=c(l,a,p)),p===b&&v[1]?this.data(v[0]):p;
v[1]=g;
this.each(function(){
var b=d(this);
b.triggerHandler("setData"+f,v);
d.data(this,a,g);
b.triggerHandler("changeData"+
f,v)
})
},null,g,1<arguments.length,null,!1))
},removeData:function(a){
return this.each(function(){
d.removeData(this,a)
})
}
});
d.extend({
queue:function(a,g,b){
var c;
if(a)return g=(g||"fx")+"queue",c=d._data(a,g),b&&(!c||d.isArray(b)?c=d._data(a,g,d.makeArray(b)):c.push(b)),c||[]
},dequeue:function(a,g){
g=g||"fx";
var b=d.queue(a,g),c=b.length,f=b.shift(),e=d._queueHooks(a,g),u=function(){
d.dequeue(a,g)
};
"inprogress"===f&&(f=b.shift(),c--);
f&&("fx"===g&&b.unshift("inprogress"),delete e.stop,f.call(a,u,e));

!c&&e&&e.empty.fire()
},_queueHooks:function(a,g){
var b=g+"queueHooks";
return d._data(a,b)||d._data(a,b,{
empty:d.Callbacks("once memory").add(function(){
d.removeData(a,g+"queue",!0);
d.removeData(a,b,!0)
})
})
}
});
d.fn.extend({
queue:function(a,g){
var c=2;
return"string"!=typeof a&&(g=a,a="fx",c--),arguments.length<c?d.queue(this[0],a):g===b?this:this.each(function(){
var b=d.queue(this,a,g);
d._queueHooks(this,a);
"fx"===a&&"inprogress"!==b[0]&&d.dequeue(this,a)
})
},dequeue:function(a){
return this.each(function(){
d.dequeue(this,
a)
})
},delay:function(a,g){
return a=d.fx?d.fx.speeds[a]||a:a,g=g||"fx",this.queue(g,function(g,b){
var c=setTimeout(g,a);
b.stop=function(){
clearTimeout(c)
}
})
},clearQueue:function(a){
return this.queue(a||"fx",[])
},promise:function(a,g){
var c,f=1,e=d.Deferred(),j=this,u=this.length,l=function(){
--f||e.resolveWith(j,[j])
};
"string"!=typeof a&&(g=a,a=b);
for(a=a||"fx";
u--;
)(c=d._data(j[u],a+"queueHooks"))&&c.empty&&(f++,c.empty.add(l));
return l(),e.promise(g)
}
});
var X,Jb,Kb,Lb=/[\t\r\n]/g,Oc=/\r/g,Pc=/^(?:button|input)$/i,
Qc=/^(?:button|input|object|select|textarea)$/i,Rc=/^a(?:rea|)$/i,Mb=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Nb=d.support.getSetAttribute;
d.fn.extend({
attr:function(a,g){
return d.access(this,d.attr,a,g,1<arguments.length)
},removeAttr:function(a){
return this.each(function(){
d.removeAttr(this,a)
})
},prop:function(a,g){
return d.access(this,d.prop,a,g,1<arguments.length)
},removeProp:function(a){
return a=d.propFix[a]||
a,this.each(function(){
try{
this[a]=b,delete this[a]
}catch(g){

}
})
},addClass:function(a){
var g,b,c,f,e,u,j;
if(d.isFunction(a))return this.each(function(g){
d(this).addClass(a.call(this,g,this.className))
});
if(a&&"string"==typeof a){
g=a.split(ba);
b=0;
for(c=this.length;
b<c;
b++)if(f=this[b],1===f.nodeType)if(!f.className&&1===g.length)f.className=a;
else{
e=" "+f.className+" ";
u=0;
for(j=g.length;
u<j;
u++)0>e.indexOf(" "+g[u]+" ")&&(e+=g[u]+" ");
f.className=d.trim(e)
}
}return this
},removeClass:function(a){
var g,
c,f,e,j,u,l;
if(d.isFunction(a))return this.each(function(g){
d(this).removeClass(a.call(this,g,this.className))
});
if(a&&"string"==typeof a||a===b){
g=(a||"").split(ba);
u=0;
for(l=this.length;
u<l;
u++)if(f=this[u],1===f.nodeType&&f.className){
c=(" "+f.className+" ").replace(Lb," ");
e=0;
for(j=g.length;
e<j;
e++)for(;
0<=c.indexOf(" "+g[e]+" ");
)c=c.replace(" "+g[e]+" "," ");
f.className=a?d.trim(c):""
}
}return this
},toggleClass:function(a,g){
var b=typeof a,c="boolean"==typeof g;
return d.isFunction(a)?this.each(function(b){
d(this).toggleClass(a.call(this,
b,this.className,g),g)
}):this.each(function(){
if("string"===b)for(var f,e=0,u=d(this),j=g,l=a.split(ba);
f=l[e++];
)j=c?j:!u.hasClass(f),u[j?"addClass":"removeClass"](f);
else if("undefined"===b||"boolean"===b)this.className&&d._data(this,"__className__",this.className),this.className=this.className||!1===a?"":d._data(this,"__className__")||""
})
},hasClass:function(a){
a=" "+a+" ";
for(var g=0,b=this.length;
g<b;
g++)if(1===this[g].nodeType&&0<=(" "+this[g].className+" ").replace(Lb," ").indexOf(a))return!0;

return!1
},val:function(a){
var g,c,f,e=this[0];
if(arguments.length)return f=d.isFunction(a),this.each(function(c){
var v,e=d(this);
if(1===this.nodeType&&(f?v=a.call(this,c,e.val()):v=a,null==v?v="":"number"==typeof v?v+="":d.isArray(v)&&(v=d.map(v,function(a){
return null==a?"":a+""
})),g=d.valHooks[this.type]||d.valHooks[this.nodeName.toLowerCase()],!g||!("set"in g)||g.set(this,v,"value")===b))this.value=v
});
if(e)return g=d.valHooks[e.type]||d.valHooks[e.nodeName.toLowerCase()],g&&"get"in g&&(c=g.get(e,
"value"))!==b?c:(c=e.value,"string"==typeof c?c.replace(Oc,""):null==c?"":c)
}
});
d.extend({
valHooks:{
option:{
get:function(a){
var g=a.attributes.value;
return!g||g.specified?a.value:a.text
}
},select:{
get:function(a){
var g,b,c=a.selectedIndex,f=[],e=a.options,u="select-one"===a.type;
if(0>c)return null;
a=u?c:0;
for(b=u?c+1:e.length;
a<b;
a++)if(g=e[a],g.selected&&(d.support.optDisabled?!g.disabled:null===g.getAttribute("disabled"))&&(!g.parentNode.disabled||!d.nodeName(g.parentNode,"optgroup"))){
g=d(g).val();

if(u)return g;
f.push(g)
}return u&&!f.length&&e.length?d(e[c]).val():f
},set:function(a,g){
var b=d.makeArray(g);
return d(a).find("option").each(function(){
this.selected=0<=d.inArray(d(this).val(),b)
}),b.length||(a.selectedIndex=-1),b
}
}
},attrFn:{

},attr:function(a,g,c,f){
var e,j,u=a.nodeType;
if(a&&!(3===u||8===u||2===u)){
if(f&&d.isFunction(d.fn[g]))return d(a)[g](c);
if("undefined"==typeof a.getAttribute)return d.prop(a,g,c);
(f=1!==u||!d.isXMLDoc(a))&&(g=g.toLowerCase(),j=d.attrHooks[g]||(Mb.test(g)?Jb:
X));
if(c!==b){
if(null===c){
d.removeAttr(a,g);
return
}return j&&"set"in j&&f&&(e=j.set(a,c,g))!==b?e:(a.setAttribute(g,c+""),c)
}return j&&"get"in j&&f&&null!==(e=j.get(a,g))?e:(e=a.getAttribute(g),null===e?b:e)
}
},removeAttr:function(a,g){
var b,c,f,e,u=0;
if(g&&1===a.nodeType)for(c=g.split(ba);
u<c.length;
u++)(f=c[u])&&(b=d.propFix[f]||f,e=Mb.test(f),e||d.attr(a,f,""),a.removeAttribute(Nb?f:b),e&&b in a&&(a[b]=!1))
},attrHooks:{
type:{
set:function(a,g){
if(Pc.test(a.nodeName)&&a.parentNode)d.error("type property can't be changed");

else if(!d.support.radioValue&&"radio"===g&&d.nodeName(a,"input")){
var b=a.value;
return a.setAttribute("type",g),b&&(a.value=b),g
}
}
},value:{
get:function(a,g){
return X&&d.nodeName(a,"button")?X.get(a,g):g in a?a.value:null
},set:function(a,g,b){
if(X&&d.nodeName(a,"button"))return X.set(a,g,b);
a.value=g
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",usemap:"useMap",
frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(a,g,c){
var f,e,j,u=a.nodeType;
if(a&&!(3===u||8===u||2===u))return j=1!==u||!d.isXMLDoc(a),j&&(g=d.propFix[g]||g,e=d.propHooks[g]),c!==b?e&&"set"in e&&(f=e.set(a,c,g))!==b?f:a[g]=c:e&&"get"in e&&null!==(f=e.get(a,g))?f:a[g]
},propHooks:{
tabIndex:{
get:function(a){
var g=a.getAttributeNode("tabindex");
return g&&g.specified?parseInt(g.value,10):Qc.test(a.nodeName)||Rc.test(a.nodeName)&&a.href?0:b
}
}
}
});
Jb={
get:function(a,g){
var c,
f=d.prop(a,g);
return!0===f||"boolean"!=typeof f&&(c=a.getAttributeNode(g))&&!1!==c.nodeValue?g.toLowerCase():b
},set:function(a,g,b){
var c;
return!1===g?d.removeAttr(a,b):(c=d.propFix[b]||b,c in a&&(a[c]=!0),a.setAttribute(b,b.toLowerCase())),b
}
};
Nb||(Kb={
name:!0,id:!0,coords:!0
},X=d.valHooks.button={
get:function(a,g){
var c;
return c=a.getAttributeNode(g),c&&(Kb[g]?""!==c.value:c.specified)?c.value:b
},set:function(a,g,b){
var c=a.getAttributeNode(b);
return c||(c=z.createAttribute(b),a.setAttributeNode(c)),
c.value=g+""
}
},d.each(["width","height"],function(a,g){
d.attrHooks[g]=d.extend(d.attrHooks[g],{
set:function(a,r){
if(""===r)return a.setAttribute(g,"auto"),r
}
})
}),d.attrHooks.contenteditable={
get:X.get,set:function(a,g,b){
""===g&&(g="false");
X.set(a,g,b)
}
});
d.support.hrefNormalized||d.each(["href","src","width","height"],function(a,g){
d.attrHooks[g]=d.extend(d.attrHooks[g],{
get:function(a){
a=a.getAttribute(g,2);
return null===a?b:a
}
})
});
d.support.style||(d.attrHooks.style={
get:function(a){
return a.style.cssText.toLowerCase()||
b
},set:function(a,g){
return a.style.cssText=g+""
}
});
d.support.optSelected||(d.propHooks.selected=d.extend(d.propHooks.selected,{
get:function(a){
a=a.parentNode;
return a&&(a.selectedIndex,a.parentNode&&a.parentNode.selectedIndex),null
}
}));
d.support.enctype||(d.propFix.enctype="encoding");
d.support.checkOn||d.each(["radio","checkbox"],function(){
d.valHooks[this]={
get:function(a){
return null===a.getAttribute("value")?"on":a.value
}
}
});
d.each(["radio","checkbox"],function(){
d.valHooks[this]=d.extend(d.valHooks[this],
{
set:function(a,g){
if(d.isArray(g))return a.checked=0<=d.inArray(d(a).val(),g)
}
})
});
var Ya=/^(?:textarea|input|select)$/i,Ob=/^([^\.]*|)(?:\.(.+)|)$/,Sc=/(?:^|\s)hover(\.\S+|)\b/,Tc=/^key/,Uc=/^(?:mouse|contextmenu)|click/,Pb=/^(?:focusinfocus|focusoutblur)$/,Qb=function(a){
return d.event.special.hover?a:a.replace(Sc,"mouseenter$1 mouseleave$1")
};
d.event={
add:function(a,g,c,f,e){
var j,u,l,m,p,q,t,n,s;
if(!(3===a.nodeType||8===a.nodeType||!g||!c||!(j=d._data(a)))){
c.handler&&(t=c,c=t.handler,e=t.selector);

c.guid||(c.guid=d.guid++);
(l=j.events)||(j.events=l={

});
(u=j.handle)||(j.handle=u=function(a){
return"undefined"!=typeof d&&(!a||d.event.triggered!==a.type)?d.event.dispatch.apply(u.elem,arguments):b
},u.elem=a);
g=d.trim(Qb(g)).split(" ");
for(j=0;
j<g.length;
j++){
m=Ob.exec(g[j])||[];
p=m[1];
q=(m[2]||"").split(".").sort();
s=d.event.special[p]||{

};
p=(e?s.delegateType:s.bindType)||p;
s=d.event.special[p]||{

};
m=d.extend({
type:p,origType:m[1],data:f,handler:c,guid:c.guid,selector:e,needsContext:e&&d.expr.match.needsContext.test(e),
namespace:q.join(".")
},t);
n=l[p];
if(!n&&(n=l[p]=[],n.delegateCount=0,!s.setup||!1===s.setup.call(a,f,q,u)))a.addEventListener?a.addEventListener(p,u,!1):a.attachEvent&&a.attachEvent("on"+p,u);
s.add&&(s.add.call(a,m),m.handler.guid||(m.handler.guid=c.guid));
e?n.splice(n.delegateCount++,0,m):n.push(m);
d.event.global[p]=!0
}a=null
}
},global:{

},remove:function(a,g,b,c,f){
var e,j,l,m,p,q,t,n,s,x,y=d.hasData(a)&&d._data(a);
if(y&&(t=y.events)){
g=d.trim(Qb(g||"")).split(" ");
for(e=0;
e<g.length;
e++)if(j=Ob.exec(g[e])||
[],l=m=j[1],j=j[2],l){
n=d.event.special[l]||{

};
l=(c?n.delegateType:n.bindType)||l;
s=t[l]||[];
p=s.length;
j=j?RegExp("(^|\\.)"+j.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(q=0;
q<s.length;
q++)x=s[q],(f||m===x.origType)&&(!b||b.guid===x.guid)&&(!j||j.test(x.namespace))&&(!c||c===x.selector||"**"===c&&x.selector)&&(s.splice(q--,1),x.selector&&s.delegateCount--,n.remove&&n.remove.call(a,x));
0===s.length&&p!==s.length&&((!n.teardown||!1===n.teardown.call(a,j,y.handle))&&d.removeEvent(a,
l,y.handle),delete t[l])
}else for(l in t)d.event.remove(a,l+g[e],b,c,!0);
d.isEmptyObject(t)&&(delete y.handle,d.removeData(a,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(r,g,c,f){
if(!c||3!==c.nodeType&&8!==c.nodeType){
var e,j,u,l,m,p,q,t=r.type||r;
l=[];
if(!Pb.test(t+d.event.triggered)&&(0<=t.indexOf("!")&&(t=t.slice(0,-1),e=!0),0<=t.indexOf(".")&&(l=t.split("."),t=l.shift(),l.sort()),c&&!d.event.customEvent[t]||d.event.global[t]))if(r="object"==typeof r?r[d.expando]?
r:new d.Event(t,r):new d.Event(t),r.type=t,r.isTrigger=!0,r.exclusive=e,r.namespace=l.join("."),r.namespace_re=r.namespace?RegExp("(^|\\.)"+l.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,l=0>t.indexOf(":")?"on"+t:"",c){
if(r.result=b,r.target||(r.target=c),g=null!=g?d.makeArray(g):[],g.unshift(r),m=d.event.special[t]||{

},!(m.trigger&&!1===m.trigger.apply(c,g))){
q=[[c,m.bindType||t]];
if(!f&&!m.noBubble&&!d.isWindow(c)){
j=m.delegateType||t;
e=Pb.test(j+t)?c:c.parentNode;
for(u=c;
e;
e=e.parentNode)q.push([e,j]),
u=e;
u===(c.ownerDocument||z)&&q.push([u.defaultView||u.parentWindow||a,j])
}for(j=0;
j<q.length&&!r.isPropagationStopped();
j++)e=q[j][0],r.type=q[j][1],(p=(d._data(e,"events")||{

})[r.type]&&d._data(e,"handle"))&&p.apply(e,g),(p=l&&e[l])&&d.acceptData(e)&&p.apply&&!1===p.apply(e,g)&&r.preventDefault();
return r.type=t,!f&&!r.isDefaultPrevented()&&(!m._default||!1===m._default.apply(c.ownerDocument,g))&&("click"!==t||!d.nodeName(c,"a"))&&d.acceptData(c)&&l&&c[t]&&("focus"!==t&&"blur"!==t||0!==r.target.offsetWidth)&&
!d.isWindow(c)&&(u=c[l],u&&(c[l]=null),d.event.triggered=t,c[t](),d.event.triggered=b,u&&(c[l]=u)),r.result
}
}else for(j in c=d.cache,c)c[j].events&&c[j].events[t]&&d.event.trigger(r,g,c[j].handle.elem,!0)
}
},dispatch:function(r){
r=d.event.fix(r||a.event);
var g,c,f,e,j,u,l=(d._data(this,"events")||{

})[r.type]||[],m=l.delegateCount,p=W.call(arguments),q=!r.exclusive&&!r.namespace,t=d.event.special[r.type]||{

},n=[];
p[0]=r;
r.delegateTarget=this;
if(!(t.preDispatch&&!1===t.preDispatch.call(this,r))){
if(m&&
(!r.button||"click"!==r.type))for(c=r.target;
c!=this;
c=c.parentNode||this)if(!0!==c.disabled||"click"!==r.type){
e={

};
j=[];
for(g=0;
g<m;
g++)f=l[g],u=f.selector,e[u]===b&&(e[u]=f.needsContext?0<=d(u,this).index(c):d.find(u,this,null,[c]).length),e[u]&&j.push(f);
j.length&&n.push({
elem:c,matches:j
})
}l.length>m&&n.push({
elem:this,matches:l.slice(m)
});
for(g=0;
g<n.length&&!r.isPropagationStopped();
g++){
e=n[g];
r.currentTarget=e.elem;
for(c=0;
c<e.matches.length&&!r.isImmediatePropagationStopped();
c++)if(f=e.matches[c],
q||!r.namespace&&!f.namespace||r.namespace_re&&r.namespace_re.test(f.namespace))r.data=f.data,r.handleObj=f,f=((d.event.special[f.origType]||{

}).handle||f.handler).apply(e.elem,p),f!==b&&(r.result=f,!1===f&&(r.preventDefault(),r.stopPropagation()))
}return t.postDispatch&&t.postDispatch.call(this,r),r.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(a,g){
return null==a.which&&(a.which=null!=g.charCode?g.charCode:g.keyCode),a
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(a,g){
var c,d,f,e=g.button,j=g.fromElement;
return null==a.pageX&&null!=g.clientX&&(c=a.target.ownerDocument||z,d=c.documentElement,f=c.body,a.pageX=g.clientX+(d&&d.scrollLeft||f&&f.scrollLeft||0)-(d&&d.clientLeft||
f&&f.clientLeft||0),a.pageY=g.clientY+(d&&d.scrollTop||f&&f.scrollTop||0)-(d&&d.clientTop||f&&f.clientTop||0)),!a.relatedTarget&&j&&(a.relatedTarget=j===a.target?g.toElement:j),!a.which&&e!==b&&(a.which=e&1?1:e&2?3:e&4?2:0),a
}
},fix:function(a){
if(a[d.expando])return a;
var g,b,c=a,f=d.event.fixHooks[a.type]||{

},e=f.props?this.props.concat(f.props):this.props;
a=d.Event(c);
for(g=e.length;
g;
)b=e[--g],a[b]=c[b];
return a.target||(a.target=c.srcElement||z),3===a.target.nodeType&&(a.target=a.target.parentNode),
a.metaKey=!!a.metaKey,f.filter?f.filter(a,c):a
},special:{
load:{
noBubble:!0
},focus:{
delegateType:"focusin"
},blur:{
delegateType:"focusout"
},beforeunload:{
setup:function(a,g,b){
d.isWindow(this)&&(this.onbeforeunload=b)
},teardown:function(a,g){
this.onbeforeunload===g&&(this.onbeforeunload=null)
}
}
},simulate:function(a,g,b,c){
a=d.extend(new d.Event,b,{
type:a,isSimulated:!0,originalEvent:{

}
});
c?d.event.trigger(a,null,g):d.event.dispatch.call(g,a);
a.isDefaultPrevented()&&b.preventDefault()
}
};
d.event.handle=
d.event.dispatch;
d.removeEvent=z.removeEventListener?function(a,g,b){
a.removeEventListener&&a.removeEventListener(g,b,!1)
}:function(a,g,b){
g="on"+g;
a.detachEvent&&("undefined"==typeof a[g]&&(a[g]=null),a.detachEvent(g,b))
};
d.Event=function(a,g){
if(this instanceof d.Event)a&&a.type?(this.originalEvent=a,this.type=a.type,this.isDefaultPrevented=a.defaultPrevented||!1===a.returnValue||a.getPreventDefault&&a.getPreventDefault()?j:f):this.type=a,g&&d.extend(this,g),this.timeStamp=a&&a.timeStamp||d.now(),
this[d.expando]=!0;
else return new d.Event(a,g)
};
d.Event.prototype={
preventDefault:function(){
this.isDefaultPrevented=j;
var a=this.originalEvent;
a&&(a.preventDefault?a.preventDefault():a.returnValue=!1)
},stopPropagation:function(){
this.isPropagationStopped=j;
var a=this.originalEvent;
a&&(a.stopPropagation&&a.stopPropagation(),a.cancelBubble=!0)
},stopImmediatePropagation:function(){
this.isImmediatePropagationStopped=j;
this.stopPropagation()
},isDefaultPrevented:f,isPropagationStopped:f,isImmediatePropagationStopped:f
};

d.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(a,g){
d.event.special[a]={
delegateType:g,bindType:g,handle:function(a){
var b,r=a.relatedTarget,c=a.handleObj;
if(!r||r!==this&&!d.contains(this,r))a.type=c.origType,b=c.handler.apply(this,arguments),a.type=g;
return b
}
}
});
d.support.submitBubbles||(d.event.special.submit={
setup:function(){
if(d.nodeName(this,"form"))return!1;
d.event.add(this,"click._submit keypress._submit",function(a){
a=a.target;
(a=d.nodeName(a,"input")||d.nodeName(a,"button")?
a.form:b)&&!d._data(a,"_submit_attached")&&(d.event.add(a,"submit._submit",function(a){
a._submit_bubble=!0
}),d._data(a,"_submit_attached",!0))
})
},postDispatch:function(a){
a._submit_bubble&&(delete a._submit_bubble,this.parentNode&&!a.isTrigger&&d.event.simulate("submit",this.parentNode,a,!0))
},teardown:function(){
if(d.nodeName(this,"form"))return!1;
d.event.remove(this,"._submit")
}
});
d.support.changeBubbles||(d.event.special.change={
setup:function(){
if(Ya.test(this.nodeName)){
if("checkbox"===this.type||
"radio"===this.type)d.event.add(this,"propertychange._change",function(a){
"checked"===a.originalEvent.propertyName&&(this._just_changed=!0)
}),d.event.add(this,"click._change",function(a){
this._just_changed&&!a.isTrigger&&(this._just_changed=!1);
d.event.simulate("change",this,a,!0)
});
return!1
}d.event.add(this,"beforeactivate._change",function(a){
a=a.target;
Ya.test(a.nodeName)&&!d._data(a,"_change_attached")&&(d.event.add(a,"change._change",function(a){
this.parentNode&&!a.isSimulated&&!a.isTrigger&&
d.event.simulate("change",this.parentNode,a,!0)
}),d._data(a,"_change_attached",!0))
})
},handle:function(a){
var g=a.target;
if(this!==g||a.isSimulated||a.isTrigger||"radio"!==g.type&&"checkbox"!==g.type)return a.handleObj.handler.apply(this,arguments)
},teardown:function(){
return d.event.remove(this,"._change"),!Ya.test(this.nodeName)
}
});
d.support.focusinBubbles||d.each({
focus:"focusin",blur:"focusout"
},function(a,g){
var b=0,c=function(a){
d.event.simulate(g,a.target,d.event.fix(a),!0)
};
d.event.special[g]=
{
setup:function(){
0===b++&&z.addEventListener(a,c,!0)
},teardown:function(){
0===--b&&z.removeEventListener(a,c,!0)
}
}
});
d.fn.extend({
on:function(a,g,c,e,j){
var l,u;
if("object"==typeof a){
"string"!=typeof g&&(c=c||g,g=b);
for(u in a)this.on(u,g,c,a[u],j);
return this
}null==c&&null==e?(e=g,c=g=b):null==e&&("string"==typeof g?(e=c,c=b):(e=c,c=g,g=b));
if(!1===e)e=f;
else if(!e)return this;
return 1===j&&(l=e,e=function(a){
return d().off(a),l.apply(this,arguments)
},e.guid=l.guid||(l.guid=d.guid++)),this.each(function(){
d.event.add(this,
a,e,c,g)
})
},one:function(a,g,b,c){
return this.on(a,g,b,c,1)
},off:function(a,g,c){
var e,j;
if(a&&a.preventDefault&&a.handleObj)return e=a.handleObj,d(a.delegateTarget).off(e.namespace?e.origType+"."+e.namespace:e.origType,e.selector,e.handler),this;
if("object"==typeof a){
for(j in a)this.off(j,g,a[j]);
return this
}if(!1===g||"function"==typeof g)c=g,g=b;
return!1===c&&(c=f),this.each(function(){
d.event.remove(this,a,c,g)
})
},bind:function(a,g,b){
return this.on(a,null,g,b)
},unbind:function(a,g){
return this.off(a,
null,g)
},live:function(a,g,b){
return d(this.context).on(a,this.selector,g,b),this
},die:function(a,g){
return d(this.context).off(a,this.selector||"**",g),this
},delegate:function(a,g,b,c){
return this.on(g,a,b,c)
},undelegate:function(a,g,b){
return 1===arguments.length?this.off(a,"**"):this.off(g,a||"**",b)
},trigger:function(a,g){
return this.each(function(){
d.event.trigger(a,g,this)
})
},triggerHandler:function(a,g){
if(this[0])return d.event.trigger(a,g,this[0],!0)
},toggle:function(a){
var g=arguments,b=
a.guid||d.guid++,c=0,f=function(b){
var f=(d._data(this,"lastToggle"+a.guid)||0)%c;
return d._data(this,"lastToggle"+a.guid,f+1),b.preventDefault(),g[f].apply(this,arguments)||!1
};
for(f.guid=b;
c<g.length;
)g[c++].guid=b;
return this.click(f)
},hover:function(a,g){
return this.mouseenter(a).mouseleave(g||a)
}
});
d.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),
function(a,g){
d.fn[g]=function(a,b){
return null==b&&(b=a,a=null),0<arguments.length?this.on(g,null,a,b):this.trigger(g)
};
Tc.test(g)&&(d.event.fixHooks[g]=d.event.keyHooks);
Uc.test(g)&&(d.event.fixHooks[g]=d.event.mouseHooks)
});
var Vc=a,B=function(a,g,b,c){
b=b||[];
g=g||T;
var d,f,e,j,l=g.nodeType;
if(!a||"string"!=typeof a)return b;
if(1!==l&&9!==l)return[];
e=Ea(g);
if(!e&&!c&&(d=Wc.exec(a)))if(j=d[1])if(9===l){
f=g.getElementById(j);
if(!f||!f.parentNode)return b;
if(f.id===j)return b.push(f),b
}else{
if(g.ownerDocument&&
(f=g.ownerDocument.getElementById(j))&&Rb(g,f)&&f.id===j)return b.push(f),b
}else{
if(d[2])return ja.apply(b,ka.call(g.getElementsByTagName(a),0)),b;
if((j=d[3])&&Sb&&g.getElementsByClassName)return ja.apply(b,ka.call(g.getElementsByClassName(j),0)),b
}return Za(a.replace(Fa,"$1"),g,b,c,e)
},pa=function(a){
return function(g){
return"input"===g.nodeName.toLowerCase()&&g.type===a
}
},Tb=function(a){
return function(g){
var b=g.nodeName.toLowerCase();
return("input"===b||"button"===b)&&g.type===a
}
},ea=function(a){
return U(function(b){
return b=
+b,U(function(c,d){
for(var f,e=a([],c.length,b),j=e.length;
j--;
)c[f=e[j]]&&(c[f]=!(d[f]=c[f]))
})
})
},Ga=function(a,b,c){
if(a===b)return c;
for(a=a.nextSibling;
a;
){
if(a===b)return-1;
a=a.nextSibling
}return 1
},Ia=function(a,b){
var c,d,f,e,j,l,m;
if(j=Ub[H][a])return b?0:j.slice(0);
j=a;
l=[];
for(m=J.preFilter;
j;
){
if(!c||(d=Xc.exec(j)))d&&(j=j.slice(d[0].length)),l.push(f=[]);
c=!1;
if(d=Yc.exec(j))f.push(c=new Vb(d.shift())),j=j.slice(c.length),c.type=d[0].replace(Fa," ");
for(e in J.filter)(d=Ha[e].exec(j))&&
(!m[e]||(d=m[e](d,T,!0)))&&(f.push(c=new Vb(d.shift())),j=j.slice(c.length),c.type=e,c.matches=d);
if(!c)break
}return b?j.length:j?B.error(a):Ub(a,l).slice(0)
},ab=function(a,b,c){
var d=b.dir,f=c&&"parentNode"===b.dir,e=Zc++;
return b.first?function(b,g,c){
for(;
b=b[d];
)if(f||1===b.nodeType)return a(b,g,c)
}:function(b,g,c){
if(c)for(;
b=b[d];
){
if((f||1===b.nodeType)&&a(b,g,c))return b
}else for(var j,v=qa+" "+e+" ",l=v+$a;
b=b[d];
)if(f||1===b.nodeType){
if((j=b[H])===l)return b.sizset;
if("string"==typeof j&&
0===j.indexOf(v)){
if(b.sizset)return b
}else{
b[H]=l;
if(a(b,g,c))return b.sizset=!0,b;
b.sizset=!1
}
}
}
},bb=function(a){
return 1<a.length?function(b,c,d){
for(var f=a.length;
f--;
)if(!a[f](b,c,d))return!1;
return!0
}:a[0]
},Ja=function(a,b,c,d,f){
for(var e,j=[],l=0,m=a.length,p=null!=b;
l<m;
l++)if(e=a[l])if(!c||c(e,d,f))j.push(e),p&&b.push(l);
return j
},cb=function(a,b,c,d,f,e){
return d&&!d[H]&&(d=cb(d)),f&&!f[H]&&(f=cb(f,e)),U(function(e,j,l,m){
if(!e||!f){
var p,A,q=[],n=[],s=j.length;
if(!(A=e)){
A=b||"*";
var x=
l.nodeType?[l]:l,y=[];
p=0;
for(var z=x.length;
p<z;
p++)B(A,x[p],y,e);
A=y
}x=a&&(e||!b)?Ja(A,q,a,l,m):A;
y=c?f||(e?a:s||d)?[]:j:x;
c&&c(x,y,l,m);
if(d){
A=Ja(y,n);
d(A,[],l,m);
for(l=A.length;
l--;
)if(p=A[l])y[n[l]]=!(x[n[l]]=p)
}if(e)for(l=a&&y.length;
l--;
){
if(p=y[l])e[q[l]]=!(j[q[l]]=p)
}else y=Ja(y===j?y.splice(s,y.length):y),f?f(null,j,y,m):ja.apply(j,y)
}
})
},db=function(a){
var b,c,d,f=a.length,e=J.relative[a[0].type];
c=e||J.relative[" "];
for(var j=e?1:0,l=ab(function(a){
return a===b
},c,!0),m=ab(function(a){
return-1<
Wb.call(b,a)
},c,!0),p=[function(a,c,r){
return!e&&(r||c!==Ka)||((b=c).nodeType?l(a,c,r):m(a,c,r))
}];
j<f;
j++)if(c=J.relative[a[j].type])p=[ab(bb(p),c)];
else{
c=J.filter[a[j].type].apply(null,a[j].matches);
if(c[H]){
for(d=++j;
d<f&&!J.relative[a[d].type];
d++);
return cb(1<j&&bb(p),1<j&&a.slice(0,j-1).join("").replace(Fa,"$1"),c,j<d&&db(a.slice(j,d)),d<f&&db(a=a.slice(d)),d<f&&a.join(""))
}p.push(c)
}return bb(p)
},Za=function(a,b,c,d,f){
var e,j,l,m,p=Ia(a);
if(!d&&1===p.length){
j=p[0]=p[0].slice(0);
if(2<j.length&&
"ID"===(l=j[0]).type&&9===b.nodeType&&!f&&J.relative[j[1].type]){
b=J.find.ID(l.matches[0].replace(fa,""),b,f)[0];
if(!b)return c;
a=a.slice(j.shift().length)
}for(e=Ha.POS.test(a)?-1:j.length-1;
0<=e;
e--){
l=j[e];
if(J.relative[m=l.type])break;
if(m=J.find[m])if(d=m(l.matches[0].replace(fa,""),eb.test(j[0].type)&&b.parentNode||b,f)){
j.splice(e,1);
a=d.length&&j.join("");
if(!a)return ja.apply(c,ka.call(d,0)),c;
break
}
}
}return fb(a,p)(d,b,f,c,eb.test(a)),c
},Xb=function(){

},$a,gb,J,La,Ea,Rb,fb,hb,ra,Ka,Yb=!0,
H=("sizcache"+Math.random()).replace(".",""),Vb=String,T=Vc.document,S=T.documentElement,qa=0,Zc=0,$c=[].pop,ja=[].push,ka=[].slice,Wb=[].indexOf||function(a){
for(var b=0,c=this.length;
b<c;
b++)if(this[b]===a)return b;
return-1
},U=function(a,b){
return a[H]=null==b||b,a
},ib=function(){
var a={

},b=[];
return U(function(c,d){
return b.push(c)>J.cacheLength&&delete a[b.shift()],a[c]=d
},a)
},Zb=ib(),Ub=ib(),$b=ib(),ac="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",jb=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+ac+")|[^:]|\\\\.)*|.*))\\)|)",Fa=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Xc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,Yc=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,ad=RegExp(jb),Wc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,eb=/[\x20\t\r\n\f]*[+~]/,bd=/h\d/i,cd=/input|select|textarea|button/i,fa=/\\(?!\\)/g,
Ha={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+ac),PSEUDO:RegExp("^"+jb),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
"i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)","i")
},Y=function(a){
var b=T.createElement("div");
try{
return a(b)
}catch(c){
return!1
}finally{

}
},dd=Y(function(a){
return a.appendChild(T.createComment("")),!a.getElementsByTagName("*").length
}),ed=Y(function(a){
return a.innerHTML="<a href='#'></a>",a.firstChild&&"undefined"!==typeof a.firstChild.getAttribute&&"#"===a.firstChild.getAttribute("href")
}),
fd=Y(function(a){
a.innerHTML="<select></select>";
a=typeof a.lastChild.getAttribute("multiple");
return"boolean"!==a&&"string"!==a
}),Sb=Y(function(a){
return a.innerHTML="<div class='hidden e'></div><div class='hidden'></div>",!a.getElementsByClassName||!a.getElementsByClassName("e").length?!1:(a.lastChild.className="e",2===a.getElementsByClassName("e").length)
}),gd=Y(function(a){
a.id=H+0;
a.innerHTML="<a name='"+H+"'></a><div name='"+H+"'></div>";
S.insertBefore(a,S.firstChild);
var b=T.getElementsByName&&
T.getElementsByName(H).length===2+T.getElementsByName(H+0).length;
return gb=!T.getElementById(H),S.removeChild(a),b
});
try{
ka.call(S.childNodes,0)[0].nodeType
}catch(Qd){
ka=function(a){
for(var b,c=[];
b=this[a];
a++)c.push(b);
return c
}
}B.matches=function(a,b){
return B(a,null,null,b)
};
B.matchesSelector=function(a,b){
return 0<B(b,null,null,[a]).length
};
La=B.getText=function(a){
var b,c="",d=0;
if(b=a.nodeType)if(1===b||9===b||11===b){
if("string"==typeof a.textContent)return a.textContent;
for(a=a.firstChild;
a;
a=
a.nextSibling)c+=La(a)
}else{
if(3===b||4===b)return a.nodeValue
}else for(;
b=a[d];
d++)c+=La(b);
return c
};
Ea=B.isXML=function(a){
return(a=a&&(a.ownerDocument||a).documentElement)?"HTML"!==a.nodeName:!1
};
Rb=B.contains=S.contains?function(a,b){
var c=9===a.nodeType?a.documentElement:a,d=b&&b.parentNode;
return a===d||!(!d||!(1===d.nodeType&&c.contains&&c.contains(d)))
}:S.compareDocumentPosition?function(a,b){
return b&&!!(a.compareDocumentPosition(b)&16)
}:function(a,b){
for(;
b=b.parentNode;
)if(b===a)return!0;

return!1
};
B.attr=function(a,b){
var c,d=Ea(a);
return d||(b=b.toLowerCase()),(c=J.attrHandle[b])?c(a):d||fd?a.getAttribute(b):(c=a.getAttributeNode(b),c?"boolean"==typeof a[b]?a[b]?b:null:c.specified?c.value:null:null)
};
J=B.selectors={
cacheLength:50,createPseudo:U,match:Ha,attrHandle:ed?{

}:{
href:function(a){
return a.getAttribute("href",2)
},type:function(a){
return a.getAttribute("type")
}
},find:{
ID:gb?function(a,b,c){
if("undefined"!==typeof b.getElementById&&!c)return(a=b.getElementById(a))&&a.parentNode?
[a]:[]
}:function(a,b,c){
if("undefined"!==typeof b.getElementById&&!c)return(b=b.getElementById(a))?b.id===a||"undefined"!==typeof b.getAttributeNode&&b.getAttributeNode("id").value===a?[b]:void 0:[]
},TAG:dd?function(a,b){
if("undefined"!==typeof b.getElementsByTagName)return b.getElementsByTagName(a)
}:function(a,b){
var c=b.getElementsByTagName(a);
if("*"===a){
for(var d,f=[],e=0;
d=c[e];
e++)1===d.nodeType&&f.push(d);
return f
}return c
},NAME:gd&&function(a,b){
if("undefined"!==typeof b.getElementsByName)return b.getElementsByName(name)
},
CLASS:Sb&&function(a,b,c){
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
return a[1]=a[1].replace(fa,""),a[3]=(a[4]||a[5]||"").replace(fa,""),"~="===a[2]&&(a[3]=" "+a[3]+" "),a.slice(0,4)
},CHILD:function(a){
return a[1]=a[1].toLowerCase(),"nth"===a[1]?(a[2]||B.error(a[0]),a[3]=+(a[3]?a[4]+(a[5]||1):
2*("even"===a[2]||"odd"===a[2])),a[4]=+(a[6]+a[7]||"odd"===a[2])):a[2]&&B.error(a[0]),a
},PSEUDO:function(a){
var b,c;
if(Ha.CHILD.test(a[0]))return null;
if(a[3])a[2]=a[3];
else if(b=a[4])ad.test(b)&&(c=Ia(b,!0))&&(c=b.indexOf(")",b.length-c)-b.length)&&(b=b.slice(0,c),a[0]=a[0].slice(0,c)),a[2]=b;
return a.slice(0,3)
}
},filter:{
ID:gb?function(a){
return a=a.replace(fa,""),function(b){
return b.getAttribute("id")===a
}
}:function(a){
return a=a.replace(fa,""),function(b){
return(b="undefined"!==typeof b.getAttributeNode&&
b.getAttributeNode("id"))&&b.value===a
}
},TAG:function(a){
return"*"===a?function(){
return!0
}:(a=a.replace(fa,"").toLowerCase(),function(b){
return b.nodeName&&b.nodeName.toLowerCase()===a
})
},CLASS:function(a){
var b=Zb[H][a];
return b||(b=Zb(a,RegExp("(^|[\\x20\\t\\r\\n\\f])"+a+"([\\x20\\t\\r\\n\\f]|$)"))),function(a){
return b.test(a.className||"undefined"!==typeof a.getAttribute&&a.getAttribute("class")||"")
}
},ATTR:function(a,b,c){
return function(d){
d=B.attr(d,a);
return null==d?"!="===b:b?(d+="","="===
b?d===c:"!="===b?d!==c:"^="===b?c&&0===d.indexOf(c):"*="===b?c&&-1<d.indexOf(c):"$="===b?c&&d.substr(d.length-c.length)===c:"~="===b?-1<(" "+d+" ").indexOf(c):"|="===b?d===c||d.substr(0,c.length+1)===c+"-":!1):!0
}
},CHILD:function(a,b,c,d){
return"nth"===a?function(a){
var b,g;
b=a.parentNode;
if(1===c&&0===d)return!0;
if(b){
g=0;
for(b=b.firstChild;
b&&!(1===b.nodeType&&(g++,a===b));
b=b.nextSibling);

}return g-=d,g===c||0===g%c&&0<=g/c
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
var c,d=J.pseudos[a]||J.setFilters[a.toLowerCase()]||B.error("unsupported pseudo: "+a);
return d[H]?d(b):1<d.length?(c=[a,a,"",b],J.setFilters.hasOwnProperty(a.toLowerCase())?U(function(a,c){
for(var f,r=d(a,b),e=r.length;
e--;
)f=Wb.call(a,r[e]),a[f]=!(c[f]=r[e])
}):function(a){
return d(a,0,c)
}):d
}
},pseudos:{
not:U(function(a){
var b=[],c=[],d=fb(a.replace(Fa,"$1"));

return d[H]?U(function(a,b,c,g){
g=d(a,null,g,[]);
for(var f=a.length;
f--;
)if(c=g[f])a[f]=!(b[f]=c)
}):function(a,f,r){
return b[0]=a,d(b,null,r,c),!c.pop()
}
}),has:U(function(a){
return function(b){
return 0<B(a,b).length
}
}),contains:U(function(a){
return function(b){
return-1<(b.textContent||b.innerText||La(b)).indexOf(a)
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
return!J.pseudos.empty(a)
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
},radio:pa("radio"),checkbox:pa("checkbox"),
file:pa("file"),password:pa("password"),image:pa("image"),submit:Tb("submit"),reset:Tb("reset"),button:function(a){
var b=a.nodeName.toLowerCase();
return"input"===b&&"button"===a.type||"button"===b
},input:function(a){
return cd.test(a.nodeName)
},focus:function(a){
var b=a.ownerDocument;
return a===b.activeElement&&(!b.hasFocus||b.hasFocus())&&(!!a.type||!!a.href)
},active:function(a){
return a===a.ownerDocument.activeElement
},first:ea(function(){
return[0]
}),last:ea(function(a,b){
return[b-1]
}),eq:ea(function(a,
b,c){
return[0>c?c+b:c]
}),even:ea(function(a,b){
for(var c=0;
c<b;
c+=2)a.push(c);
return a
}),odd:ea(function(a,b){
for(var c=1;
c<b;
c+=2)a.push(c);
return a
}),lt:ea(function(a,b,c){
for(b=0>c?c+b:c;
0<=--b;
)a.push(b);
return a
}),gt:ea(function(a,b,c){
for(c=0>c?c+b:c;
++c<b;
)a.push(c);
return a
})
}
};
hb=S.compareDocumentPosition?function(a,b){
return a===b?(ra=!0,0):(!a.compareDocumentPosition||!b.compareDocumentPosition?a.compareDocumentPosition:a.compareDocumentPosition(b)&4)?-1:1
}:function(a,b){
if(a===b)return ra=
!0,0;
if(a.sourceIndex&&b.sourceIndex)return a.sourceIndex-b.sourceIndex;
var c,d,f=[],e=[];
c=a.parentNode;
d=b.parentNode;
var j=c;
if(c===d)return Ga(a,b);
if(!c)return-1;
if(!d)return 1;
for(;
j;
)f.unshift(j),j=j.parentNode;
for(j=d;
j;
)e.unshift(j),j=j.parentNode;
c=f.length;
d=e.length;
for(j=0;
j<c&&j<d;
j++)if(f[j]!==e[j])return Ga(f[j],e[j]);
return j===c?Ga(a,e[j],-1):Ga(f[j],b,1)
};
[0,0].sort(hb);
Yb=!ra;
B.uniqueSort=function(a){
var b,c=1;
ra=Yb;
a.sort(hb);
if(ra)for(;
b=a[c];
c++)b===a[c-1]&&a.splice(c--,1);

return a
};
B.error=function(a){
throw Error("Syntax error, unrecognized expression: "+a);

};
fb=B.compile=function(a,b){
var c,d=[],f=[],e=$b[H][a];
if(!e){
b||(b=Ia(a));
for(c=b.length;
c--;
)e=db(b[c]),e[H]?d.push(e):f.push(e);
var j=0<d.length,l=0<f.length,m=function(a,b,c,g,e){
var r,v,p=[],q=0,A="0",n=a&&[],s=null!=e,x=Ka,y=a||l&&J.find.TAG("*",e&&b.parentNode||b),z=qa+=null==x?1:Math.E;
for(s&&(Ka=b!==T&&b,$a=m.el);
null!=(e=y[A]);
A++){
if(l&&e){
for(r=0;
v=f[r];
r++)if(v(e,b,c)){
g.push(e);
break
}s&&(qa=z,$a=
++m.el)
}j&&((e=!v&&e)&&q--,a&&n.push(e))
}q+=A;
if(j&&A!==q){
for(r=0;
v=d[r];
r++)v(n,p,b,c);
if(a){
if(0<q)for(;
A--;
)!n[A]&&!p[A]&&(p[A]=$c.call(g));
p=Ja(p)
}ja.apply(g,p);
s&&!a&&0<p.length&&1<q+d.length&&B.uniqueSort(g)
}return s&&(qa=z,Ka=x),n
};
c=(m.el=0,j?U(m):m);
e=$b(a,c)
}return e
};
if(T.querySelectorAll){
var bc,hd=Za,id=/'|\\/g,jd=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,V=[":focus"],Ma=[":active",":focus"],Na=S.matchesSelector||S.mozMatchesSelector||S.webkitMatchesSelector||S.oMatchesSelector||
S.msMatchesSelector;
Y(function(a){
a.innerHTML="<select><option selected=''></option></select>";
a.querySelectorAll("[selected]").length||V.push("\\[[\\x20\\t\\r\\n\\f]*(?:checked|disabled|ismap|multiple|readonly|selected|value)");
a.querySelectorAll(":checked").length||V.push(":checked")
});
Y(function(a){
a.innerHTML="<p test=''></p>";
a.querySelectorAll("[test^='']").length&&V.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:\"\"|'')");
a.innerHTML="<input type='hidden'/>";
a.querySelectorAll(":enabled").length||V.push(":enabled",
":disabled")
});
V=RegExp(V.join("|"));
Za=function(a,b,c,d,f){
if(!d&&!f&&(!V||!V.test(a))){
var e,j,l=!0,m=H;
j=b;
e=9===b.nodeType&&a;
if(1===b.nodeType&&"object"!==b.nodeName.toLowerCase()){
e=Ia(a);
(l=b.getAttribute("id"))?m=l.replace(id,"\\$&"):b.setAttribute("id",m);
m="[id='"+m+"'] ";
for(j=e.length;
j--;
)e[j]=m+e[j].join("");
j=eb.test(a)&&b.parentNode||b;
e=e.join(",")
}if(e)try{
return ja.apply(c,ka.call(j.querySelectorAll(e),0)),c
}catch(p){

}finally{
l||b.removeAttribute("id")
}
}return hd(a,b,c,d,f)
};
Na&&
(Y(function(a){
bc=Na.call(a,"div");
try{
Na.call(a,"[test!='']:sizzle"),Ma.push("!=",jb)
}catch(b){

}
}),Ma=RegExp(Ma.join("|")),B.matchesSelector=function(a,b){
b=b.replace(jd,"='$1']");
if(!Ea(a)&&!Ma.test(b)&&(!V||!V.test(b)))try{
var c=Na.call(a,b);
if(c||bc||a.document&&11!==a.document.nodeType)return c
}catch(d){

}return 0<B(b,null,null,[a]).length
})
}J.pseudos.nth=J.pseudos.eq;
J.filters=Xb.prototype=J.pseudos;
J.setFilters=new Xb;
B.attr=d.attr;
d.find=B;
d.expr=B.selectors;
d.expr[":"]=d.expr.pseudos;
d.unique=
B.uniqueSort;
d.text=B.getText;
d.isXMLDoc=B.isXML;
d.contains=B.contains;
var kd=/Until$/,ld=/^(?:parents|prev(?:Until|All))/,uc=/^.[^:#\[\.,]*$/,cc=d.expr.match.needsContext,md={
children:!0,contents:!0,next:!0,prev:!0
};
d.fn.extend({
find:function(a){
var b,c,f,e,j,l,m=this;
if("string"!=typeof a)return d(a).filter(function(){
b=0;
for(c=m.length;
b<c;
b++)if(d.contains(m[b],this))return!0
});
l=this.pushStack("","find",a);
b=0;
for(c=this.length;
b<c;
b++)if(f=l.length,d.find(a,this[b],l),0<b)for(e=f;
e<l.length;
e++)for(j=
0;
j<f;
j++)if(l[j]===l[e]){
l.splice(e--,1);
break
}return l
},has:function(a){
var b,c=d(a,this),f=c.length;
return this.filter(function(){
for(b=0;
b<f;
b++)if(d.contains(this,c[b]))return!0
})
},not:function(a){
return this.pushStack(m(this,a,!1),"not",a)
},filter:function(a){
return this.pushStack(m(this,a,!0),"filter",a)
},is:function(a){
return!!a&&("string"==typeof a?cc.test(a)?0<=d(a,this.context).index(this[0]):0<d.filter(a,this).length:0<this.filter(a).length)
},closest:function(a,b){
for(var c,f=0,e=this.length,
j=[],l=cc.test(a)||"string"!=typeof a?d(a,b||this.context):0;
f<e;
f++)for(c=this[f];
c&&c.ownerDocument&&c!==b&&11!==c.nodeType;
){
if(l?-1<l.index(c):d.find.matchesSelector(c,a)){
j.push(c);
break
}c=c.parentNode
}return j=1<j.length?d.unique(j):j,this.pushStack(j,"closest",a)
},index:function(a){
return a?"string"==typeof a?d.inArray(this[0],d(a)):d.inArray(a.jquery?a[0]:a,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(a,b){
var c="string"==typeof a?d(a,b):d.makeArray(a&&a.nodeType?
[a]:a),f=d.merge(this.get(),c);
return this.pushStack(l(c[0])||l(f[0])?f:d.unique(f))
},addBack:function(a){
return this.add(null==a?this.prevObject:this.prevObject.filter(a))
}
});
d.fn.andSelf=d.fn.addBack;
d.each({
parent:function(a){
return(a=a.parentNode)&&11!==a.nodeType?a:null
},parents:function(a){
return d.dir(a,"parentNode")
},parentsUntil:function(a,b,c){
return d.dir(a,"parentNode",c)
},next:function(a){
return n(a,"nextSibling")
},prev:function(a){
return n(a,"previousSibling")
},nextAll:function(a){
return d.dir(a,
"nextSibling")
},prevAll:function(a){
return d.dir(a,"previousSibling")
},nextUntil:function(a,b,c){
return d.dir(a,"nextSibling",c)
},prevUntil:function(a,b,c){
return d.dir(a,"previousSibling",c)
},siblings:function(a){
return d.sibling((a.parentNode||{

}).firstChild,a)
},children:function(a){
return d.sibling(a.firstChild)
},contents:function(a){
return d.nodeName(a,"iframe")?a.contentDocument||a.contentWindow.document:d.merge([],a.childNodes)
}
},function(a,b){
d.fn[a]=function(c,f){
var e=d.map(this,b,c);
return kd.test(a)||
(f=c),f&&"string"==typeof f&&(e=d.filter(f,e)),e=1<this.length&&!md[a]?d.unique(e):e,1<this.length&&ld.test(a)&&(e=e.reverse()),this.pushStack(e,a,W.call(arguments).join(","))
}
});
d.extend({
filter:function(a,b,c){
return c&&(a=":not("+a+")"),1===b.length?d.find.matchesSelector(b[0],a)?[b[0]]:[]:d.find.matches(a,b)
},dir:function(a,c,f){
var e=[];
for(a=a[c];
a&&9!==a.nodeType&&(f===b||1!==a.nodeType||!d(a).is(f));
)1===a.nodeType&&e.push(a),a=a[c];
return e
},sibling:function(a,b){
for(var c=[];
a;
a=a.nextSibling)1===
a.nodeType&&a!==b&&c.push(a);
return c
}
});
var qb="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",nd=/ jQuery\d+="(?:null|\d+)"/g,kb=/^\s+/,dc=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,ec=/<([\w:]+)/,od=/<tbody/i,pd=/<|&#?\w+;
/,qd=/<(?:script|style|link)/i,rd=/<(?:script|object|embed|option|style)/i,lb=RegExp("<(?:"+qb+")[\\s/>]","i"),rb=/^(?:checkbox|radio)$/,
fc=/checked\s*(?:[^=]|=\s*.checked.)/i,sd=/\/(java|ecma)script/i,td=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,R={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},gc=q(z),mb=gc.appendChild(z.createElement("div"));
R.optgroup=
R.option;
R.tbody=R.tfoot=R.colgroup=R.caption=R.thead;
R.th=R.td;
d.support.htmlSerialize||(R._default=[1,"X<div>","</div>"]);
d.fn.extend({
text:function(a){
return d.access(this,function(a){
return a===b?d.text(this):this.empty().append((this[0]&&this[0].ownerDocument||z).createTextNode(a))
},null,a,arguments.length)
},wrapAll:function(a){
if(d.isFunction(a))return this.each(function(b){
d(this).wrapAll(a.call(this,b))
});
if(this[0]){
var b=d(a,this[0].ownerDocument).eq(0).clone(!0);
this[0].parentNode&&b.insertBefore(this[0]);

b.map(function(){
for(var a=this;
a.firstChild&&1===a.firstChild.nodeType;
)a=a.firstChild;
return a
}).append(this)
}return this
},wrapInner:function(a){
return d.isFunction(a)?this.each(function(b){
d(this).wrapInner(a.call(this,b))
}):this.each(function(){
var b=d(this),c=b.contents();
c.length?c.wrapAll(a):b.append(a)
})
},wrap:function(a){
var b=d.isFunction(a);
return this.each(function(c){
d(this).wrapAll(b?a.call(this,c):a)
})
},unwrap:function(){
return this.parent().each(function(){
d.nodeName(this,"body")||
d(this).replaceWith(this.childNodes)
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
if(!l(this[0]))return this.domManip(arguments,!1,function(a){
this.parentNode.insertBefore(a,this)
});
if(arguments.length){
var a=d.clean(arguments);
return this.pushStack(d.merge(a,
this),"before",this.selector)
}
},after:function(){
if(!l(this[0]))return this.domManip(arguments,!1,function(a){
this.parentNode.insertBefore(a,this.nextSibling)
});
if(arguments.length){
var a=d.clean(arguments);
return this.pushStack(d.merge(this,a),"after",this.selector)
}
},remove:function(a,b){
for(var c,f=0;
null!=(c=this[f]);
f++)if(!a||d.filter(a,[c]).length)!b&&1===c.nodeType&&(d.cleanData(c.getElementsByTagName("*")),d.cleanData([c])),c.parentNode&&c.parentNode.removeChild(c);
return this
},empty:function(){
for(var a,
b=0;
null!=(a=this[b]);
b++)for(1===a.nodeType&&d.cleanData(a.getElementsByTagName("*"));
a.firstChild;
)a.removeChild(a.firstChild);
return this
},clone:function(a,b){
return a=null==a?!1:a,b=null==b?a:b,this.map(function(){
return d.clone(this,a,b)
})
},html:function(a){
return d.access(this,function(a){
var c=this[0]||{

},f=0,e=this.length;
if(a===b)return 1===c.nodeType?c.innerHTML.replace(nd,""):b;
if("string"==typeof a&&!qd.test(a)&&(d.support.htmlSerialize||!lb.test(a))&&(d.support.leadingWhitespace||!kb.test(a))&&
!R[(ec.exec(a)||["",""])[1].toLowerCase()]){
a=a.replace(dc,"<$1></$2>");
try{
for(;
f<e;
f++)c=this[f]||{

},1===c.nodeType&&(d.cleanData(c.getElementsByTagName("*")),c.innerHTML=a);
c=0
}catch(j){

}
}c&&this.empty().append(a)
},null,a,arguments.length)
},replaceWith:function(a){
return l(this[0])?this.length?this.pushStack(d(d.isFunction(a)?a():a),"replaceWith",a):this:d.isFunction(a)?this.each(function(b){
var c=d(this),f=c.html();
c.replaceWith(a.call(this,b,f))
}):("string"!=typeof a&&(a=d(a).detach()),this.each(function(){
var b=
this.nextSibling,c=this.parentNode;
d(this).remove();
b?d(b).before(a):d(c).append(a)
}))
},detach:function(a){
return this.remove(a,!0)
},domManip:function(a,c,f){
a=[].concat.apply([],a);
var e,j,l,m=0,p=a[0],q=[],n=this.length;
if(!d.support.checkClone&&1<n&&"string"==typeof p&&fc.test(p))return this.each(function(){
d(this).domManip(a,c,f)
});
if(d.isFunction(p))return this.each(function(e){
var j=d(this);
a[0]=p.call(this,e,c?j.html():b);
j.domManip(a,c,f)
});
if(this[0]){
e=d.buildFragment(a,this,q);
l=e.fragment;

j=l.firstChild;
1===l.childNodes.length&&(l=j);
if(j){
c=c&&d.nodeName(j,"tr");
for(e=e.cacheable||n-1;
m<n;
m++)f.call(c&&d.nodeName(this[m],"table")?this[m].getElementsByTagName("tbody")[0]||this[m].appendChild(this[m].ownerDocument.createElement("tbody")):this[m],m===e?l:d.clone(l,!0,!0))
}l=j=null;
q.length&&d.each(q,function(a,b){
b.src?d.ajax?d.ajax({
url:b.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):d.error("no ajax"):d.globalEval((b.text||b.textContent||b.innerHTML||"").replace(td,
""));
b.parentNode&&b.parentNode.removeChild(b)
})
}return this
}
});
d.buildFragment=function(a,c,f){
var e,j,l,m=a[0];
return c=c||z,c=!c.nodeType&&c[0]||c,c=c.ownerDocument||c,1===a.length&&"string"==typeof m&&512>m.length&&c===z&&"<"===m.charAt(0)&&!rd.test(m)&&(d.support.checkClone||!fc.test(m))&&(d.support.html5Clone||!lb.test(m))&&(j=!0,e=d.fragments[m],l=e!==b),e||(e=c.createDocumentFragment(),d.clean(a,c,e,f),j&&(d.fragments[m]=l&&e)),{
fragment:e,cacheable:j
}
};
d.fragments={

};
d.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(a,b){
d.fn[a]=function(c){
var f,e=0,j=[];
c=d(c);
var l=c.length;
f=1===this.length&&this[0].parentNode;
if((null==f||f&&11===f.nodeType&&1===f.childNodes.length)&&1===l)return c[b](this[0]),this;
for(;
e<l;
e++)f=(0<e?this.clone(!0):this).get(),d(c[e])[b](f),j=j.concat(f);
return this.pushStack(j,a,c.selector)
}
});
d.extend({
clone:function(a,b,c){
var f,e,j,l;
d.support.html5Clone||d.isXMLDoc(a)||!lb.test("<"+a.nodeName+
">")?l=a.cloneNode(!0):(mb.innerHTML=a.outerHTML,mb.removeChild(l=mb.firstChild));
if((!d.support.noCloneEvent||!d.support.noCloneChecked)&&(1===a.nodeType||11===a.nodeType)&&!d.isXMLDoc(a)){
p(a,l);
f=x(a);
e=x(l);
for(j=0;
f[j];
++j)e[j]&&p(f[j],e[j])
}if(b&&(s(a,l),c)){
f=x(a);
e=x(l);
for(j=0;
f[j];
++j)s(f[j],e[j])
}return l
},clean:function(a,b,c,f){
var e,j,l,m,p,n,s,t=b===z&&gc,x=[];
if(!b||"undefined"==typeof b.createDocumentFragment)b=z;
for(e=0;
null!=(l=a[e]);
e++)if("number"==typeof l&&(l+=""),l){
if("string"==
typeof l)if(pd.test(l)){
t=t||q(b);
n=b.createElement("div");
t.appendChild(n);
l=l.replace(dc,"<$1></$2>");
j=(ec.exec(l)||["",""])[1].toLowerCase();
m=R[j]||R._default;
p=m[0];
for(n.innerHTML=m[1]+l+m[2];
p--;
)n=n.lastChild;
if(!d.support.tbody){
p=od.test(l);
m="table"===j&&!p?n.firstChild&&n.firstChild.childNodes:"<table>"===m[1]&&!p?n.childNodes:[];
for(j=m.length-1;
0<=j;
--j)d.nodeName(m[j],"tbody")&&!m[j].childNodes.length&&m[j].parentNode.removeChild(m[j])
}!d.support.leadingWhitespace&&kb.test(l)&&n.insertBefore(b.createTextNode(kb.exec(l)[0]),
n.firstChild);
l=n.childNodes;
n.parentNode.removeChild(n)
}else l=b.createTextNode(l);
l.nodeType?x.push(l):d.merge(x,l)
}n&&(l=n=t=null);
if(!d.support.appendChecked)for(e=0;
null!=(l=x[e]);
e++)d.nodeName(l,"input")?y(l):"undefined"!=typeof l.getElementsByTagName&&d.grep(l.getElementsByTagName("input"),y);
if(c){
a=function(a){
if(!a.type||sd.test(a.type))return f?f.push(a.parentNode?a.parentNode.removeChild(a):a):c.appendChild(a)
};
for(e=0;
null!=(l=x[e]);
e++)if(!d.nodeName(l,"script")||!a(l))c.appendChild(l),
"undefined"!=typeof l.getElementsByTagName&&(s=d.grep(d.merge([],l.getElementsByTagName("script")),a),x.splice.apply(x,[e+1,0].concat(s)),e+=s.length)
}return x
},cleanData:function(a,b){
for(var c,f,e,j,l=0,m=d.expando,p=d.cache,q=d.support.deleteExpando,n=d.event.special;
null!=(e=a[l]);
l++)if(b||d.acceptData(e))if(c=(f=e[m])&&p[f]){
if(c.events)for(j in c.events)n[j]?d.event.remove(e,j):d.removeEvent(e,j,c.handle);
p[f]&&(delete p[f],q?delete e[m]:e.removeAttribute?e.removeAttribute(m):e[m]=null,d.deletedIds.push(f))
}
}
});

var Oa,Z;
d.uaMatch=function(a){
a=a.toLowerCase();
a=/(chrome)[ \/]([\w.]+)/.exec(a)||/(webkit)[ \/]([\w.]+)/.exec(a)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(a)||/(msie) ([\w.]+)/.exec(a)||0>a.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(a)||[];
return{
browser:a[1]||"",version:a[2]||"0"
}
};
Oa=d.uaMatch(zc.userAgent);
Z={

};
Oa.browser&&(Z[Oa.browser]=!0,Z.version=Oa.version);
Z.chrome?Z.webkit=!0:Z.webkit&&(Z.safari=!0);
d.browser=Z;
d.sub=function(){
function a(b,c){
return new a.fn.init(b,
c)
}d.extend(!0,a,this);
a.superclass=this;
a.fn=a.prototype=this();
a.fn.constructor=a;
a.sub=this.sub;
a.fn.init=function(c,f){
return f&&f instanceof d&&!(f instanceof a)&&(f=a(f)),d.fn.init.call(this,c,f,b)
};
a.fn.init.prototype=a.fn;
var b=a(z);
return a
};
var L,ha,ia,nb=/alpha\([^)]*\)/i,ud=/opacity=([^)]*)/,vd=/^(top|right|bottom|left)$/,wd=/^(none|table(?!-c[ea]).+)/,hc=/^margin/,vc=RegExp("^("+ya+")(.*)$","i"),sa=RegExp("^("+ya+")(?!px)[a-z%]+$","i"),xd=RegExp("^([-+])=("+ya+")","i"),Ra={

},yd={
position:"absolute",
visibility:"hidden",display:"block"
},ic={
letterSpacing:0,fontWeight:400
},aa=["Top","Right","Bottom","Left"],sb=["Webkit","O","Moz","ms"],zd=d.fn.toggle;
d.fn.extend({
css:function(a,c){
return d.access(this,function(a,c,f){
return f!==b?d.style(a,c,f):d.css(a,c)
},a,c,1<arguments.length)
},show:function(){
return E(this,!0)
},hide:function(){
return E(this)
},toggle:function(a,b){
var c="boolean"==typeof a;
return d.isFunction(a)&&d.isFunction(b)?zd.apply(this,arguments):this.each(function(){
(c?a:I(this))?d(this).show():
d(this).hide()
})
}
});
d.extend({
cssHooks:{
opacity:{
get:function(a,b){
if(b){
var c=L(a,"opacity");
return""===c?"1":c
}
}
}
},cssNumber:{
fillOpacity:!0,fontWeight:!0,lineHeight:!0,opacity:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0
},cssProps:{
"float":d.support.cssFloat?"cssFloat":"styleFloat"
},style:function(a,c,f,e){
if(a&&!(3===a.nodeType||8===a.nodeType||!a.style)){
var j,l,m,p=d.camelCase(c),q=a.style;
c=d.cssProps[p]||(d.cssProps[p]=F(q,p));
m=d.cssHooks[c]||d.cssHooks[p];
if(f===b)return m&&"get"in m&&(j=m.get(a,
!1,e))!==b?j:q[c];
l=typeof f;
"string"===l&&(j=xd.exec(f))&&(f=(j[1]+1)*j[2]+parseFloat(d.css(a,c)),l="number");
if(!(null==f||"number"===l&&isNaN(f)))if("number"===l&&!d.cssNumber[p]&&(f+="px"),!m||!("set"in m)||(f=m.set(a,f,e))!==b)try{
q[c]=f
}catch(n){

}
}
},css:function(a,c,f,e){
var j,l,m,p=d.camelCase(c);
return c=d.cssProps[p]||(d.cssProps[p]=F(a.style,p)),m=d.cssHooks[c]||d.cssHooks[p],m&&"get"in m&&(j=m.get(a,!0,e)),j===b&&(j=L(a,c)),"normal"===j&&c in ic&&(j=ic[c]),f||e!==b?(l=parseFloat(j),f||
d.isNumeric(l)?l||0:j):j
},swap:function(a,b,c){
var f,d={

};
for(f in b)d[f]=a.style[f],a.style[f]=b[f];
c=c.call(a);
for(f in b)a.style[f]=d[f];
return c
}
});
a.getComputedStyle?L=function(b,c){
var f,e,j,l,m=a.getComputedStyle(b,null),p=b.style;
return m&&(f=m[c],""===f&&!d.contains(b.ownerDocument,b)&&(f=d.style(b,c)),sa.test(f)&&hc.test(c)&&(e=p.width,j=p.minWidth,l=p.maxWidth,p.minWidth=p.maxWidth=p.width=f,f=m.width,p.width=e,p.minWidth=j,p.maxWidth=l)),f
}:z.documentElement.currentStyle&&(L=function(a,
b){
var c,f,d=a.currentStyle&&a.currentStyle[b],e=a.style;
return null==d&&e&&e[b]&&(d=e[b]),sa.test(d)&&!vd.test(b)&&(c=e.left,f=a.runtimeStyle&&a.runtimeStyle.left,f&&(a.runtimeStyle.left=a.currentStyle.left),e.left="fontSize"===b?"1em":d,d=e.pixelLeft+"px",e.left=c,f&&(a.runtimeStyle.left=f)),""===d?"auto":d
});
d.each(["height","width"],function(a,b){
d.cssHooks[b]={
get:function(a,c,f){
if(c)return 0===a.offsetWidth&&wd.test(L(a,"display"))?d.swap(a,yd,function(){
return vb(a,b,f)
}):vb(a,b,f)
},set:function(a,
c,f){
return C(a,c,f?ub(a,b,f,d.support.boxSizing&&"border-box"===d.css(a,"boxSizing")):0)
}
}
});
d.support.opacity||(d.cssHooks.opacity={
get:function(a,b){
return ud.test((b&&a.currentStyle?a.currentStyle.filter:a.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":b?"1":""
},set:function(a,b){
var c=a.style,f=a.currentStyle,e=d.isNumeric(b)?"alpha(opacity="+100*b+")":"",j=f&&f.filter||c.filter||"";
c.zoom=1;
if(!(1<=b&&""===d.trim(j.replace(nb,""))&&c.removeAttribute&&(c.removeAttribute("filter"),f&&!f.filter)))c.filter=
nb.test(j)?j.replace(nb,e):j+" "+e
}
});
d(function(){
d.support.reliableMarginRight||(d.cssHooks.marginRight={
get:function(a,b){
return d.swap(a,{
display:"inline-block"
},function(){
if(b)return L(a,"marginRight")
})
}
});
!d.support.pixelPosition&&d.fn.position&&d.each(["top","left"],function(a,b){
d.cssHooks[b]={
get:function(a,c){
if(c){
var f=L(a,b);
return sa.test(f)?d(a).position()[b]+"px":f
}
}
}
})
});
d.expr&&d.expr.filters&&(d.expr.filters.hidden=function(a){
return 0===a.offsetWidth&&0===a.offsetHeight||!d.support.reliableHiddenOffsets&&
"none"===(a.style&&a.style.display||L(a,"display"))
},d.expr.filters.visible=function(a){
return!d.expr.filters.hidden(a)
});
d.each({
margin:"",padding:"",border:"Width"
},function(a,b){
d.cssHooks[a+b]={
expand:function(c){
var f="string"==typeof c?c.split(" "):[c],d={

};
for(c=0;
4>c;
c++)d[a+aa[c]+b]=f[c]||f[c-2]||f[0];
return d
}
};
hc.test(a)||(d.cssHooks[a+b].set=C)
});
var Ad=/%20/g,wc=/\[\]$/,jc=/\r?\n/g,Bd=/^(?:color|date|datetime|datetime-local|email|hidden|month|number|password|range|search|tel|text|time|url|week)$/i,
Cd=/^(?:select|textarea)/i;
d.fn.extend({
serialize:function(){
return d.param(this.serializeArray())
},serializeArray:function(){
return this.map(function(){
return this.elements?d.makeArray(this.elements):this
}).filter(function(){
return this.name&&!this.disabled&&(this.checked||Cd.test(this.nodeName)||Bd.test(this.type))
}).map(function(a,b){
var c=d(this).val();
return null==c?null:d.isArray(c)?d.map(c,function(a){
return{
name:b.name,value:a.replace(jc,"\r\n")
}
}):{
name:b.name,value:c.replace(jc,"\r\n")
}
}).get()
}
});

d.param=function(a,c){
var f,e=[],j=function(a,b){
b=d.isFunction(b)?b():null==b?"":b;
e[e.length]=encodeURIComponent(a)+"="+encodeURIComponent(b)
};
c===b&&(c=d.ajaxSettings&&d.ajaxSettings.traditional);
if(d.isArray(a)||a.jquery&&!d.isPlainObject(a))d.each(a,function(){
j(this.name,this.value)
});
else for(f in a)Sa(f,a[f],c,j);
return e.join("&").replace(Ad,"+")
};
var la,ga,Dd=/#.*$/,Ed=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Fd=/^(?:GET|HEAD)$/,Gd=/^\/\//,kc=/\?/,Hd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Id=/([?&])_=[^&]*/,lc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,mc=d.fn.load,Ta={

},nc={

},oc=["*/"]+["*"];
try{
ga=yc.href
}catch(Rd){
ga=z.createElement("a"),ga.href="",ga=ga.href
}la=lc.exec(ga.toLowerCase())||[];
d.fn.load=function(a,c,f){
if("string"!=typeof a&&mc)return mc.apply(this,arguments);
if(!this.length)return this;
var e,j,l,m=this,p=a.indexOf(" ");
return 0<=p&&(e=a.slice(p,a.length),a=a.slice(0,p)),d.isFunction(c)?(f=c,c=b):c&&"object"==typeof c&&(j="POST"),d.ajax({
url:a,type:j,dataType:"html",
data:c,complete:function(a,b){
f&&m.each(f,l||[a.responseText,b,a])
}
}).done(function(a){
l=arguments;
m.html(e?d("<div>").append(a.replace(Hd,"")).find(e):a)
}),this
};
d.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(a,b){
d.fn[b]=function(a){
return this.on(b,a)
}
});
d.each(["get","post"],function(a,c){
d[c]=function(a,f,e,j){
return d.isFunction(f)&&(j=j||e,e=f,f=b),d.ajax({
type:c,url:a,data:f,success:e,dataType:j
})
}
});
d.extend({
getScript:function(a,c){
return d.get(a,
b,c,"script")
},getJSON:function(a,b,c){
return d.get(a,b,c,"json")
},ajaxSetup:function(a,b){
return b?xb(a,d.ajaxSettings):(b=a,a=d.ajaxSettings),xb(a,b),a
},ajaxSettings:{
url:ga,isLocal:/^(?:about|app|app\-storage|.+\-extension|file|res|widget):$/.test(la[1]),global:!0,type:"GET",contentType:"application/x-www-form-urlencoded;
 charset=UTF-8",processData:!0,async:!0,accepts:{
xml:"application/xml, text/xml",html:"text/html",text:"text/plain",json:"application/json, text/javascript","*":oc
},contents:{
xml:/xml/,
html:/html/,json:/json/
},responseFields:{
xml:"responseXML",text:"responseText"
},converters:{
"* text":a.String,"text html":!0,"text json":d.parseJSON,"text xml":d.parseXML
},flatOptions:{
context:!0,url:!0
}
},ajaxPrefilter:wb(Ta),ajaxTransport:wb(nc),ajax:function(a,c){
function f(a,c,g,l){
var r,q,s,v,A,F=c;
if(2!==E){
E=2;
p&&clearTimeout(p);
m=b;
j=l||"";
D.readyState=0<a?4:0;
if(g){
v=t;
l=D;
var Q,O,B,G,J=v.contents,H=v.dataTypes,K=v.responseFields;
for(O in K)O in g&&(l[K[O]]=g[O]);
for(;
"*"===H[0];
)H.shift(),
Q===b&&(Q=v.mimeType||l.getResponseHeader("content-type"));
if(Q)for(O in J)if(J[O]&&J[O].test(Q)){
H.unshift(O);
break
}if(H[0]in g)B=H[0];
else{
for(O in g){
if(!H[0]||v.converters[O+" "+H[0]]){
B=O;
break
}G||(G=O)
}B=B||G
}v=g=B?(B!==H[0]&&H.unshift(B),g[B]):void 0
}if(200<=a&&300>a||304===a)if(t.ifModified&&(A=D.getResponseHeader("Last-Modified"),A&&(d.lastModified[e]=A),A=D.getResponseHeader("Etag"),A&&(d.etag[e]=A)),304===a)F="notmodified",r=!0;
else{
var N;
a:{
r=t;
q=v;
var L,F=r.dataTypes.slice();
g=F[0];
Q=
{

};
O=0;
r.dataFilter&&(q=r.dataFilter(q,r.dataType));
if(F[1])for(N in r.converters)Q[N.toLowerCase()]=r.converters[N];
for(;
s=F[++O];
)if("*"!==s){
if("*"!==g&&g!==s){
N=Q[g+" "+s]||Q["* "+s];
if(!N)for(L in Q)if(A=L.split(" "),A[1]===s&&(N=Q[g+" "+A[0]]||Q["* "+A[0]])){
!0===N?N=Q[L]:!0!==Q[L]&&(s=A[0],F.splice(O--,0,s));
break
}if(!0!==N)if(N&&r["throws"])q=N(q);
else try{
q=N(q)
}catch(M){
N={
state:"parsererror",error:N?M:"No conversion from "+g+" to "+s
};
break a
}
}g=s
}N={
state:"success",data:q
}
}r=N;
F=r.state;

q=r.data;
s=r.error;
r=!s
}else if(s=F,!F||a)F="error",0>a&&(a=0);
D.status=a;
D.statusText=(c||F)+"";
r?z.resolveWith(x,[q,F,D]):z.rejectWith(x,[D,F,s]);
D.statusCode(I);
I=b;
n&&y.trigger("ajax"+(r?"Success":"Error"),[D,t,r?q:s]);
C.fireWith(x,[D,F]);
n&&(y.trigger("ajaxComplete",[D,t]),--d.active||d.event.trigger("ajaxStop"))
}
}"object"==typeof a&&(c=a,a=b);
c=c||{

};
var e,j,l,m,p,q,n,s,t=d.ajaxSetup({

},c),x=t.context||t,y=x!==t&&(x.nodeType||x instanceof d)?d(x):d.event,z=d.Deferred(),C=d.Callbacks("once memory"),
I=t.statusCode||{

},F={

},B={

},E=0,G="canceled",D={
readyState:0,setRequestHeader:function(a,b){
if(!E){
var c=a.toLowerCase();
a=B[c]=B[c]||a;
F[a]=b
}return this
},getAllResponseHeaders:function(){
return 2===E?j:null
},getResponseHeader:function(a){
var c;
if(2===E){
if(!l)for(l={

};
c=Ed.exec(j);
)l[c[1].toLowerCase()]=c[2];
c=l[a.toLowerCase()]
}return c===b?null:c
},overrideMimeType:function(a){
return E||(t.mimeType=a),this
},abort:function(a){
return a=a||G,m&&m.abort(a),f(0,a),this
}
};
z.promise(D);
D.success=D.done;

D.error=D.fail;
D.complete=C.add;
D.statusCode=function(a){
if(a){
var b;
if(2>E)for(b in a)I[b]=[I[b],a[b]];
else b=a[D.status],D.always(b)
}return this
};
t.url=((a||t.url)+"").replace(Dd,"").replace(Gd,la[1]+"//");
t.dataTypes=d.trim(t.dataType||"*").toLowerCase().split(ba);
null==t.crossDomain&&(q=lc.exec(t.url.toLowerCase())||!1,t.crossDomain=q&&q.join(":")+(q[3]?"":"http:"===q[1]?80:443)!==la.join(":")+(la[3]?"":"http:"===la[1]?80:443));
t.data&&t.processData&&"string"!=typeof t.data&&(t.data=d.param(t.data,
t.traditional));
ta(Ta,t,c,D);
if(2===E)return D;
n=t.global;
t.type=t.type.toUpperCase();
t.hasContent=!Fd.test(t.type);
n&&0===d.active++&&d.event.trigger("ajaxStart");
if(!t.hasContent&&(t.data&&(t.url+=(kc.test(t.url)?"&":"?")+t.data,delete t.data),e=t.url,!1===t.cache)){
q=d.now();
var J=t.url.replace(Id,"$1_="+q);
t.url=J+(J===t.url?(kc.test(t.url)?"&":"?")+"_="+q:"")
}(t.data&&t.hasContent&&!1!==t.contentType||c.contentType)&&D.setRequestHeader("Content-Type",t.contentType);
t.ifModified&&(e=e||t.url,
d.lastModified[e]&&D.setRequestHeader("If-Modified-Since",d.lastModified[e]),d.etag[e]&&D.setRequestHeader("If-None-Match",d.etag[e]));
D.setRequestHeader("Accept",t.dataTypes[0]&&t.accepts[t.dataTypes[0]]?t.accepts[t.dataTypes[0]]+("*"!==t.dataTypes[0]?", "+oc+";
 q=0.01":""):t.accepts["*"]);
for(s in t.headers)D.setRequestHeader(s,t.headers[s]);
if(!t.beforeSend||!1!==t.beforeSend.call(x,D,t)&&2!==E){
G="abort";
for(s in{
success:1,error:1,complete:1
})D[s](t[s]);
if(m=ta(nc,t,c,D)){
D.readyState=1;
n&&y.trigger("ajaxSend",
[D,t]);
t.async&&0<t.timeout&&(p=setTimeout(function(){
D.abort("timeout")
},t.timeout));
try{
E=1,m.send(F,f)
}catch(H){
if(2>E)f(-1,H);
else throw H;

}
}else f(-1,"No Transport");
return D
}return D.abort()
},active:0,lastModified:{

},etag:{

}
});
var pc=[],Jd=/\?/,Pa=/(=)\?(?=&|$)|\?\?/,Kd=d.now();
d.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var a=pc.pop()||d.expando+"_"+Kd++;
return this[a]=!0,a
}
});
d.ajaxPrefilter("json jsonp",function(c,f,e){
var j,l,m,p=c.data,q=c.url,n=!1!==c.jsonp,s=n&&Pa.test(q),
x=n&&!s&&"string"==typeof p&&!(c.contentType||"").indexOf("application/x-www-form-urlencoded")&&Pa.test(p);
if("jsonp"===c.dataTypes[0]||s||x)return j=c.jsonpCallback=d.isFunction(c.jsonpCallback)?c.jsonpCallback():c.jsonpCallback,l=a[j],s?c.url=q.replace(Pa,"$1"+j):x?c.data=p.replace(Pa,"$1"+j):n&&(c.url+=(Jd.test(q)?"&":"?")+c.jsonp+"="+j),c.converters["script json"]=function(){
return m||d.error(j+" was not called"),m[0]
},c.dataTypes[0]="json",a[j]=function(){
m=arguments
},e.always(function(){
a[j]=
l;
c[j]&&(c.jsonpCallback=f.jsonpCallback,pc.push(j));
m&&d.isFunction(l)&&l(m[0]);
m=l=b
}),"script"
});
d.ajaxSetup({
accepts:{
script:"text/javascript, application/javascript, application/ecmascript, application/x-ecmascript"
},contents:{
script:/javascript|ecmascript/
},converters:{
"text script":function(a){
return d.globalEval(a),a
}
}
});
d.ajaxPrefilter("script",function(a){
a.cache===b&&(a.cache=!1);
a.crossDomain&&(a.type="GET",a.global=!1)
});
d.ajaxTransport("script",function(a){
if(a.crossDomain){
var c,f=
z.head||z.getElementsByTagName("head")[0]||z.documentElement;
return{
send:function(d,e){
c=z.createElement("script");
c.async="async";
a.scriptCharset&&(c.charset=a.scriptCharset);
c.src=a.url;
c.onload=c.onreadystatechange=function(a,d){
if(d||!c.readyState||/loaded|complete/.test(c.readyState))c.onload=c.onreadystatechange=null,f&&c.parentNode&&f.removeChild(c),c=b,d||e(200,"success")
};
f.insertBefore(c,f.firstChild)
},abort:function(){
c&&c.onload(0,1)
}
}
}
});
var ma,ob=a.ActiveXObject?function(){
for(var a in ma)ma[a](0,
1)
}:!1,Ld=0;
d.ajaxSettings.xhr=a.ActiveXObject?function(){
var b;
if(!(b=!this.isLocal&&yb()))a:{
try{
b=new a.ActiveXObject("Microsoft.XMLHTTP");
break a
}catch(c){

}b=void 0
}return b
}:yb;
var pb=d.ajaxSettings.xhr();
d.extend(d.support,{
ajax:!!pb,cors:!!pb&&"withCredentials"in pb
});
d.support.ajax&&d.ajaxTransport(function(c){
if(!c.crossDomain||d.support.cors){
var f;
return{
send:function(e,j){
var l,m,p=c.xhr();
c.username?p.open(c.type,c.url,c.async,c.username,c.password):p.open(c.type,c.url,c.async);
if(c.xhrFields)for(m in c.xhrFields)p[m]=
c.xhrFields[m];
c.mimeType&&p.overrideMimeType&&p.overrideMimeType(c.mimeType);
!c.crossDomain&&!e["X-Requested-With"]&&(e["X-Requested-With"]="XMLHttpRequest");
try{
for(m in e)p.setRequestHeader(m,e[m])
}catch(q){

}p.send(c.hasContent&&c.data||null);
f=function(a,e){
var m,q,n,s,v;
try{
if(f&&(e||4===p.readyState))if(f=b,l&&(p.onreadystatechange=d.noop,ob&&delete ma[l]),e)4!==p.readyState&&p.abort();
else{
m=p.status;
n=p.getAllResponseHeaders();
s={

};
(v=p.responseXML)&&v.documentElement&&(s.xml=v);
try{
s.text=
p.responseText
}catch(x){

}try{
q=p.statusText
}catch(y){
q=""
}!m&&c.isLocal&&!c.crossDomain?m=s.text?200:404:1223===m&&(m=204)
}
}catch(A){
e||j(-1,A)
}s&&j(m,q,s,n)
};
c.async?4===p.readyState?setTimeout(f,0):(l=++Ld,ob&&(ma||(ma={

},d(a).unload(ob)),ma[l]=f),p.onreadystatechange=f):f()
},abort:function(){
f&&f(0,1)
}
}
}
});
var ua,Qa,Md=/^(?:toggle|show|hide)$/,Nd=RegExp("^(?:([-+])=|)("+ya+")([a-z%]*)$","i"),Od=/queueHooks$/,va=[function(a,b,c){
var f,e,j,l,m,p,q=this,n=a.style,s={

},x=[],y=a.nodeType&&I(a);
c.queue||
(m=d._queueHooks(a,"fx"),null==m.unqueued&&(m.unqueued=0,p=m.empty.fire,m.empty.fire=function(){
m.unqueued||p()
}),m.unqueued++,q.always(function(){
q.always(function(){
m.unqueued--;
d.queue(a,"fx").length||m.empty.fire()
})
}));
1===a.nodeType&&("height"in b||"width"in b)&&(c.overflow=[n.overflow,n.overflowX,n.overflowY],"inline"===d.css(a,"display")&&"none"===d.css(a,"float")&&(!d.support.inlineBlockNeedsLayout||"inline"===tb(a.nodeName)?n.display="inline-block":n.zoom=1));
c.overflow&&(n.overflow="hidden",
d.support.shrinkWrapBlocks||q.done(function(){
n.overflow=c.overflow[0];
n.overflowX=c.overflow[1];
n.overflowY=c.overflow[2]
}));
for(f in b)e=b[f],Md.exec(e)&&(delete b[f],e!==(y?"hide":"show")&&x.push(f));
if(e=x.length){
j=d._data(a,"fxshow")||d._data(a,"fxshow",{

});
y?d(a).show():q.done(function(){
d(a).hide()
});
q.done(function(){
var b;
d.removeData(a,"fxshow",!0);
for(b in s)d.style(a,b,s[b])
});
for(f=0;
f<e;
f++)b=x[f],l=q.createTween(b,y?j[b]:0),s[b]=j[b]||d.style(a,b),b in j||(j[b]=l.start,y&&(l.end=l.start,
l.start="width"===b||"height"===b?1:0))
}
}],na={
"*":[function(a,b){
var c,f,e=this.createTween(a,b),j=Nd.exec(b),l=e.cur(),m=+l||0,p=1,q=20;
if(j){
c=+j[2];
f=j[3]||(d.cssNumber[a]?"":"px");
if("px"!==f&&m){
m=d.css(e.elem,a,!0)||c||1;
do p=p||".5",m/=p,d.style(e.elem,a,m+f);
while(p!==(p=e.cur()/l)&&1!==p&&--q)
}e.unit=f;
e.start=m;
e.end=j[1]?m+(j[1]+1)*c:c
}return e
}]
};
d.Animation=d.extend(Ab,{
tweener:function(a,b){
d.isFunction(a)?(b=a,a=["*"]):a=a.split(" ");
for(var c,f=0,e=a.length;
f<e;
f++)c=a[f],na[c]=na[c]||
[],na[c].unshift(b)
},prefilter:function(a,b){
b?va.unshift(a):va.push(a)
}
});
d.Tween=M;
M.prototype={
constructor:M,init:function(a,b,c,f,e,j){
this.elem=a;
this.prop=c;
this.easing=e||"swing";
this.options=b;
this.start=this.now=this.cur();
this.end=f;
this.unit=j||(d.cssNumber[c]?"":"px")
},cur:function(){
var a=M.propHooks[this.prop];
return a&&a.get?a.get(this):M.propHooks._default.get(this)
},run:function(a){
var b,c=M.propHooks[this.prop];
return this.options.duration?this.pos=b=d.easing[this.easing](a,this.options.duration*
a,0,1,this.options.duration):this.pos=b=a,this.now=(this.end-this.start)*b+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),c&&c.set?c.set(this):M.propHooks._default.set(this),this
}
};
M.prototype.init.prototype=M.prototype;
M.propHooks={
_default:{
get:function(a){
var b;
return null==a.elem[a.prop]||a.elem.style&&null!=a.elem.style[a.prop]?(b=d.css(a.elem,a.prop,!1,""),!b||"auto"===b?0:b):a.elem[a.prop]
},set:function(a){
d.fx.step[a.prop]?d.fx.step[a.prop](a):a.elem.style&&
(null!=a.elem.style[d.cssProps[a.prop]]||d.cssHooks[a.prop])?d.style(a.elem,a.prop,a.now+a.unit):a.elem[a.prop]=a.now
}
}
};
M.propHooks.scrollTop=M.propHooks.scrollLeft={
set:function(a){
a.elem.nodeType&&a.elem.parentNode&&(a.elem[a.prop]=a.now)
}
};
d.each(["toggle","show","hide"],function(a,b){
var c=d.fn[b];
d.fn[b]=function(f,e,j){
return null==f||"boolean"==typeof f||!a&&d.isFunction(f)&&d.isFunction(e)?c.apply(this,arguments):this.animate(wa(b,!0),f,e,j)
}
});
d.fn.extend({
fadeTo:function(a,b,c,f){
return this.filter(I).css("opacity",
0).show().end().animate({
opacity:b
},a,c,f)
},animate:function(a,b,c,f){
var e=d.isEmptyObject(a),j=d.speed(b,c,f);
b=function(){
var b=Ab(this,d.extend({

},a),j);
e&&b.stop(!0)
};
return e||!1===j.queue?this.each(b):this.queue(j.queue,b)
},stop:function(a,c,f){
var e=function(a){
var b=a.stop;
delete a.stop;
b(f)
};
return"string"!=typeof a&&(f=c,c=a,a=b),c&&!1!==a&&this.queue(a||"fx",[]),this.each(function(){
var b=!0,c=null!=a&&a+"queueHooks",g=d.timers,j=d._data(this);
if(c)j[c]&&j[c].stop&&e(j[c]);
else for(c in j)j[c]&&
j[c].stop&&Od.test(c)&&e(j[c]);
for(c=g.length;
c--;
)g[c].elem===this&&(null==a||g[c].queue===a)&&(g[c].anim.stop(f),b=!1,g.splice(c,1));
(b||!f)&&d.dequeue(this,a)
})
}
});
d.each({
slideDown:wa("show"),slideUp:wa("hide"),slideToggle:wa("toggle"),fadeIn:{
opacity:"show"
},fadeOut:{
opacity:"hide"
},fadeToggle:{
opacity:"toggle"
}
},function(a,b){
d.fn[a]=function(a,c,f){
return this.animate(b,a,c,f)
}
});
d.speed=function(a,b,c){
var f=a&&"object"==typeof a?d.extend({

},a):{
complete:c||!c&&b||d.isFunction(a)&&a,duration:a,
easing:c&&b||b&&!d.isFunction(b)&&b
};
f.duration=d.fx.off?0:"number"==typeof f.duration?f.duration:f.duration in d.fx.speeds?d.fx.speeds[f.duration]:d.fx.speeds._default;
if(null==f.queue||!0===f.queue)f.queue="fx";
return f.old=f.complete,f.complete=function(){
d.isFunction(f.old)&&f.old.call(this);
f.queue&&d.dequeue(this,f.queue)
},f
};
d.easing={
linear:function(a){
return a
},swing:function(a){
return 0.5-Math.cos(a*Math.PI)/2
}
};
d.timers=[];
d.fx=M.prototype.init;
d.fx.tick=function(){
for(var a,b=d.timers,
c=0;
c<b.length;
c++)a=b[c],!a()&&b[c]===a&&b.splice(c--,1);
b.length||d.fx.stop()
};
d.fx.timer=function(a){
a()&&d.timers.push(a)&&!Qa&&(Qa=setInterval(d.fx.tick,d.fx.interval))
};
d.fx.interval=13;
d.fx.stop=function(){
clearInterval(Qa);
Qa=null
};
d.fx.speeds={
slow:600,fast:200,_default:400
};
d.fx.step={

};
d.expr&&d.expr.filters&&(d.expr.filters.animated=function(a){
return d.grep(d.timers,function(b){
return a===b.elem
}).length
});
var qc=/^(?:body|html)$/i;
d.fn.offset=function(a){
if(arguments.length)return a===
b?this:this.each(function(b){
d.offset.setOffset(this,a,b)
});
var c,f,e,j,l,m,p,q={
top:0,left:0
},n=this[0],s=n&&n.ownerDocument;
if(s)return(f=s.body)===n?d.offset.bodyOffset(n):(c=s.documentElement,d.contains(c,n)?("undefined"!=typeof n.getBoundingClientRect&&(q=n.getBoundingClientRect()),e=Bb(s),j=c.clientTop||f.clientTop||0,l=c.clientLeft||f.clientLeft||0,m=e.pageYOffset||c.scrollTop,p=e.pageXOffset||c.scrollLeft,{
top:q.top+m-j,left:q.left+p-l
}):q)
};
d.offset={
bodyOffset:function(a){
var b=a.offsetTop,
c=a.offsetLeft;
return d.support.doesNotIncludeMarginInBodyOffset&&(b+=parseFloat(d.css(a,"marginTop"))||0,c+=parseFloat(d.css(a,"marginLeft"))||0),{
top:b,left:c
}
},setOffset:function(a,b,c){
var f=d.css(a,"position");
"static"===f&&(a.style.position="relative");
var e=d(a),j=e.offset(),l=d.css(a,"top"),m=d.css(a,"left"),p={

},q={

},n,s;
("absolute"===f||"fixed"===f)&&-1<d.inArray("auto",[l,m])?(q=e.position(),n=q.top,s=q.left):(n=parseFloat(l)||0,s=parseFloat(m)||0);
d.isFunction(b)&&(b=b.call(a,c,j));
null!=
b.top&&(p.top=b.top-j.top+n);
null!=b.left&&(p.left=b.left-j.left+s);
"using"in b?b.using.call(a,p):e.css(p)
}
};
d.fn.extend({
position:function(){
if(this[0]){
var a=this[0],b=this.offsetParent(),c=this.offset(),f=qc.test(b[0].nodeName)?{
top:0,left:0
}:b.offset();
return c.top-=parseFloat(d.css(a,"marginTop"))||0,c.left-=parseFloat(d.css(a,"marginLeft"))||0,f.top+=parseFloat(d.css(b[0],"borderTopWidth"))||0,f.left+=parseFloat(d.css(b[0],"borderLeftWidth"))||0,{
top:c.top-f.top,left:c.left-f.left
}
}
},offsetParent:function(){
return this.map(function(){
for(var a=
this.offsetParent||z.body;
a&&!qc.test(a.nodeName)&&"static"===d.css(a,"position");
)a=a.offsetParent;
return a||z.body
})
}
});
d.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(a,c){
var f=/Y/.test(c);
d.fn[a]=function(e){
return d.access(this,function(a,e,j){
var l=Bb(a);
if(j===b)return l?c in l?l[c]:l.document.documentElement[e]:a[e];
l?l.scrollTo(f?d(l).scrollLeft():j,f?j:d(l).scrollTop()):a[e]=j
},a,e,arguments.length,null)
}
});
d.each({
Height:"height",Width:"width"
},function(a,c){
d.each({
padding:"inner"+
a,content:c,"":"outer"+a
},function(f,e){
d.fn[e]=function(e,j){
var l=arguments.length&&(f||"boolean"!=typeof e),m=f||(!0===e||!0===j?"margin":"border");
return d.access(this,function(c,f,e){
var j;
return d.isWindow(c)?c.document.documentElement["client"+a]:9===c.nodeType?(j=c.documentElement,Math.max(c.body["scroll"+a],j["scroll"+a],c.body["offset"+a],j["offset"+a],j["client"+a])):e===b?d.css(c,f,e,m):d.style(c,f,e,m)
},c,l?e:b,l,null)
}
})
});
a.jQuery=a.$=d;
"function"==typeof define&&define.amd&&define.amd.jQuery&&
define("jquery",[],function(){
return d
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

function adjustLayers(a){
for(i=0;
i<coreDivsToResize.length;
i++)ig.ua.mobile?($("#"+coreDivsToResize[i]).width(w),$("#"+coreDivsToResize[i]).height(h)):($("#"+coreDivsToResize[i]).width(destW),$("#"+coreDivsToResize[i]).height(destH),$("#"+coreDivsToResize[i]).css("left",a?0:w/2-destW/2));
for(key in advancedDivsToResize)try{
$("#"+key).width(w),$("#"+key).height(h),$("#"+key+"-Box").css("left",(w-advancedDivsToResize[key]["box-width"])/2),$("#"+key+"-Box").css("top",(h-advancedDivsToResize[key]["box-height"])/
2)
}catch(b){
console.log(b)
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

"true"===getQueryVariable("webview")?($(window).focus(function(){
ig.game&&(ig.game.unmute(!0),ig.game.resumeGame())
}),$(window).blur(function(){
ig.game&&(ig.game.mute(!0),ig.game.pauseGame())
})):(window.onfocus=function(){
ig.game&&(ig.game.unmute(!0),ig.game.resumeGame())
},window.onblur=function(){
ig.game&&(ig.game.mute(!0),ig.game.pauseGame())
});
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
var e=b[c].split("=");
if(decodeURIComponent(e[0])==a)return decodeURIComponent(e[1])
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

jukebox.Player=function(a,b){
this.id=++jukebox.__jukeboxId;
this.origin=b||null;
this.settings={

};
for(var c in this.defaults)this.settings[c]=this.defaults[c];
if("[object Object]"===Object.prototype.toString.call(a))for(var e in a)this.settings[e]=a[e];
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

},e;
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
for(e in this.HTML5API)this[e]=this.HTML5API[e];
1<c.channels?!0===b.autoplay?this.context.autoplay=!0:void 0!==b.spritemap[b.autoplay]&&this.play(b.autoplay):1===c.channels&&void 0!==b.spritemap[b.autoplay]&&(this.backgroundMusic=b.spritemap[b.autoplay],this.backgroundMusic.started=Date.now?
Date.now():+new Date,this.play(b.autoplay));
1==c.channels&&!0!==b.canPlayBackground&&(window.addEventListener("pagehide",function(){
null!==a.isPlaying&&(a.pause(),a.__wasAutoPaused=!0)
}),window.addEventListener("pageshow",function(){
a.__wasAutoPaused&&(a.resume(),delete a._wasAutoPaused)
}))
}else if(!0===c.flashaudio){
for(e in this.FLASHAPI)this[e]=this.FLASHAPI[e];
c=["id=jukebox-flashstream-"+this.id,"autoplay="+b.autoplay,"file="+window.encodeURIComponent(this.resource)];
this.__initFlashContext(c);

!0===b.autoplay?this.play(0):b.spritemap[b.autoplay]&&this.play(b.autoplay)
}else throw"Your Browser does not support Flash Audio or HTML5 Audio.";

},__initFlashContext:function(a){
var b,c=this.settings.flashMediaElement,e,f={
flashvars:a.join("&"),quality:"high",bgcolor:"#000000",wmode:"transparent",allowscriptaccess:"always",allowfullscreen:"true"
};
if(navigator.userAgent.match(/MSIE/)){
b=document.createElement("div");
document.getElementsByTagName("body")[0].appendChild(b);
var j=document.createElement("object");

j.id="jukebox-flashstream-"+this.id;
j.setAttribute("type","application/x-shockwave-flash");
j.setAttribute("classid","clsid:d27cdb6e-ae6d-11cf-96b8-444553540000");
j.setAttribute("width","0");
j.setAttribute("height","0");
f.movie=c+"?x="+(Date.now?Date.now():+new Date);
f.flashvars=a.join("&amp;
");
for(e in f)a=document.createElement("param"),a.setAttribute("name",e),a.setAttribute("value",f[e]),j.appendChild(a);
b.outerHTML=j.outerHTML;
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
for(e in f)b.setAttribute(e,f[e]);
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
var c=this.settings.spritemap,e;
if(void 0!==c[a])e=c[a].start;
else if("number"===typeof a){
e=a;
for(var f in c)if(e>=c[f].start&&e<=
c[f].end){
a=f;
break
}
}void 0!==e&&"[object Object]"===Object.prototype.toString.call(c[a])&&(this.isPlaying=this.settings.spritemap[a],this.context.play&&this.context.play(),this.wasReady=this.setCurrentTime(e))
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
c,e,f=0,j=b.length;
f<j;
f++)if(e=b[f].e,b[f].m.length&&"object"===typeof b[f].m)for(var l=0,n=b[f].m.length;
l<n;
l++)if(c=b[f].m[l],""!==a.canPlayType(c)){
this.codecs[e]=c;
break
}else this.codecs[e]||(this.codecs[e]=!1);
this.features.html5audio=!(!this.codecs.mp3&&!this.codecs.ogg&&!this.codecs.webm&&!this.codecs.wav);
this.features.channels=8;
a.volume=0.1337;
this.features.volume=!!(1E-4>Math.abs(a.volume-0.1337));
navigator.userAgent.match(/iPhone|iPod|iPad/i)&&(this.features.channels=1)
}this.features.flashaudio=
!!navigator.mimeTypes["application/x-shockwave-flash"]||!!navigator.plugins["Shockwave Flash"]||!1;
if(window.ActiveXObject)try{
new ActiveXObject("ShockwaveFlash.ShockwaveFlash.10"),this.features.flashaudio=!0
}catch(m){

}!0===this.settings.useFlash&&(this.features.flashaudio=!0);
!0===this.features.flashaudio&&!this.features.html5audio&&(this.codecs.mp3="audio/mp3",this.codecs.mpga="audio/mpeg",this.codecs.mp4="audio/mp4",this.codecs.m4a="audio/mp4",this.codecs["3gp"]="audio/3gpp",this.codecs.amr="audio/amr",
this.features.volume=!0,this.features.channels=1)
},__getPlayerById:function(a){
return this.__players&&void 0!==this.__players[a]?this.__players[a]:null
},__getClone:function(a,b){
for(var c in this.__clones){
var e=this.__clones[c];
if(null===e.isPlaying&&e.origin===a)return e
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
var e=a[b],f=e.match(/\.([^\.]*)$/)[1];

if(f&&this.codecs[f])return e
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
function a(a,f,j,l){
try{
var n=window.XDomainRequest?new XDomainRequest:new XMLHttpRequest,m;
switch(a){
case "single-metric-write":m=b+"/metric/write/"+c+"/"+f+"/"+j;
break;
case "single-metric-read":m=b+"/metric/read/single/"+c+"/"+f;
break;
case "multi-metric-write":m=b+"/metric/write";
break;
case "multi-metric-read":m=b+"/metric/read/multi/"+c+"?"+f;
break;
case "leaderboard-read":m=b+"/leaderboard/read/"+c+"?"+f;
break;
case "leaderboard-write":break;
default:console.log("no mode found")
}n.onerror=
function(){
console.log(n.responseText)
};
n.onload=function(){
var a=JSON.parse(n.responseText);
l?(console.log("passing to callback ..."),l(a)):console.log(a)
};
window.XDomainRequest?n.open("GET",m):n.open("GET",m,!0);
n.send()
}catch(q){
console.log(q)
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
}catch(j){
console.log(j)
}
},Read:function(b,c,j){
var l="";
for(i=0;
i<b.length;
i++)l+="metric_name=",l+=b[i],i!=b.length-1&&(l+="&");
l+=j?"&rank_ascending=yes":"&rank_ascending=no";
console.log(l);
a("multi-metric-read",l,0,c)
}
};
MarketJS.Player={

};
MarketJS.Player.Read={
Leaderboard:function(a,f,j){
a=b+"/read/player/game/leaderboard/"+a+"/"+f+
"/"+c;
f={

};
try{
$.get(a,f,j,"json")
}catch(l){
console.log(l)
}
}
};
MarketJS.Login={
Basic:function(a,f){
var j={

};
j.game_key=c;
j.login_method="basic";
for(var l in a)j[l]=a[l];
console.log("login payload:",j);
try{
$.post(b+"/login",j,f)
}catch(n){
console.log(n)
}
}
};
MarketJS.Leaderboard={
Write:function(a,f,j,l){
var n={

};
n.game_key=c;
n.player_key=a;
n.metric_name=f;
n.metric_value=j;
n.cumulative=l?"true":"false";
try{
$.post(b+"/write/leaderboard",n,function(a){
console.log("Response: "+a)
})
}catch(m){
console.log(m)
}
},
Read:function(b,c,j,l){
b="metric_name="+b+(c?"&rank_ascending=yes":"&rank_ascending=no");
b+="&metric_count=";
b+=j;
a("leaderboard-read",b,0,l)
}
};
MarketJS.Platform={
Read:function(){
var a=/iPhone/i.test(navigator.userAgent),b=/iPad/i.test(navigator.userAgent),c=/android/i.test(navigator.userAgent),l=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(navigator.userAgent);
return a?"iPhone":b?"iPad":c?"Android":l?"WebView":"Web"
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
var b=n[a];
return"string"===typeof b?b:"\\u"+("0000"+a.charCodeAt(0).toString(16)).slice(-4)
})+'"':'"'+a+'"'
}function c(a,f){
var e,n,y,F,I=j,E,C=f[a];
C&&"object"===typeof C&&"function"===typeof C.toJSON&&(C=C.toJSON(a));
"function"===typeof m&&(C=m.call(f,a,C));
switch(typeof C){
case "string":return b(C);
case "number":return isFinite(C)?String(C):"null";
case "boolean":case "null":return String(C);

case "object":if(!C)return"null";
j+=l;
E=[];
if("[object Array]"===Object.prototype.toString.apply(C)){
F=C.length;
for(e=0;
e<F;
e+=1)E[e]=c(e,C)||"null";
y=0===E.length?"[]":j?"[\n"+j+E.join(",\n"+j)+"\n"+I+"]":"["+E.join(",")+"]";
j=I;
return y
}if(m&&"object"===typeof m){
F=m.length;
for(e=0;
e<F;
e+=1)n=m[e],"string"===typeof n&&(y=c(n,C))&&E.push(b(n)+(j?": ":":")+y)
}else for(n in C)Object.hasOwnProperty.call(C,n)&&(y=c(n,C))&&E.push(b(n)+(j?": ":":")+y);
y=0===E.length?"{

}":j?"{
\n"+j+E.join(",\n"+j)+"\n"+
I+"
}":"{
"+E.join(",")+"
}";
j=I;
return y
}
}"function"!==typeof Date.prototype.toJSON&&(Date.prototype.toJSON=function(){
return isFinite(this.valueOf())?this.getUTCFullYear()+"-"+a(this.getUTCMonth()+1)+"-"+a(this.getUTCDate())+"T"+a(this.getUTCHours())+":"+a(this.getUTCMinutes())+":"+a(this.getUTCSeconds())+"Z":null
},String.prototype.toJSON=Number.prototype.toJSON=Boolean.prototype.toJSON=function(){
return this.valueOf()
});
var e=/[\u0000\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,
f=/[\\\"\x00-\x1f\x7f-\x9f\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,j,l,n={
"\b":"\\b","\t":"\\t","\n":"\\n","\f":"\\f","\r":"\\r",'"':'\\"',"\\":"\\\\"
},m;
"function"!==typeof JSON.stringify&&(JSON.stringify=function(a,b,f){
var e;
l=j="";
if("number"===typeof f)for(e=0;
e<f;
e+=1)l+=" ";
else"string"===typeof f&&(l=f);
if((m=b)&&"function"!==typeof b&&("object"!==typeof b||"number"!==typeof b.length))throw Error("JSON.stringify");
return c("",{
"":a
})
});

"function"!==typeof JSON.parse&&(JSON.parse=function(a,b){
function c(a,f){
var e,j,l=a[f];
if(l&&"object"===typeof l)for(e in l)Object.hasOwnProperty.call(l,e)&&(j=c(l,e),void 0!==j?l[e]=j:delete l[e]);
return b.call(a,f,l)
}var f;
a=String(a);
e.lastIndex=0;
e.test(a)&&(a=a.replace(e,function(a){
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
this.createjs=this.createjs||{

};

(function(){
var a=function(){
this.initialize()
},b=a.prototype;
a.initialize=function(a){
a.addEventListener=b.addEventListener;
a.removeEventListener=b.removeEventListener;
a.removeAllEventListeners=b.removeAllEventListeners;
a.hasEventListener=b.hasEventListener;
a.dispatchEvent=b.dispatchEvent
};
b._listeners=null;
b.initialize=function(){

};
b.addEventListener=function(a,b){
var f=this._listeners;
f?this.removeEventListener(a,b):f=this._listeners={

};
var j=f[a];
j||(j=f[a]=[]);
j.push(b);
return b
};
b.removeEventListener=
function(a,b){
var f=this._listeners;
if(f){
var j=f[a];
if(j)for(var l=0,n=j.length;
l<n;
l++)if(j[l]==b){
1==n?delete f[a]:j.splice(l,1);
break
}
}
};
b.removeAllEventListeners=function(a){
a?this._listeners&&delete this._listeners[a]:this._listeners=null
};
b.dispatchEvent=function(a,b){
var f=!1,j=this._listeners;
if(a&&j){
"string"==typeof a&&(a={
type:a
});
a.target=b||this;
j=j[a.type];
if(!j)return f;
for(var j=j.slice(),l=0,n=j.length;
l<n;
l++){
var m=j[l];
m instanceof Function?f=f||m.apply(null,[a]):m.handleEvent&&
(f=f||m.handleEvent(a))
}
}return!!f
};
b.hasEventListener=function(a){
var b=this._listeners;
return!(!b||!b[a])
};
b.toString=function(){
return"[EventDispatcher]"
};
createjs.EventDispatcher=a
})();
this.createjs=this.createjs||{

};

(function(){
function a(){
throw"Sound cannot be instantiated";

}function b(a,b){
this.init(a,b)
}function c(){

}a.DELIMITER="|";
a.AUDIO_TIMEOUT=8E3;
a.INTERRUPT_ANY="any";
a.INTERRUPT_EARLY="early";
a.INTERRUPT_LATE="late";
a.INTERRUPT_NONE="none";
a.PLAY_INITED="playInited";
a.PLAY_SUCCEEDED="playSucceeded";
a.PLAY_INTERRUPTED="playInterrupted";
a.PLAY_FINISHED="playFinished";
a.PLAY_FAILED="playFailed";
a.SUPPORTED_EXTENSIONS="mp3 ogg mpeg wav m4a mp4 aiff wma mid".split(" ");
a.EXTENSION_MAP={
m4a:"mp4"
};
a.FILE_PATTERN=
/(\w+:\/{
2
})?((?:\w+\.){
2
}\w+)?(\/?[\S]+\/|\/)?([\w\-%\.]+)(?:\.)(\w+)?(\?\S+)?/i;
a.defaultInterruptBehavior=a.INTERRUPT_NONE;
a.lastId=0;
a.activePlugin=null;
a.pluginsRegistered=!1;
a.masterVolume=1;
a.masterMute=!1;
a.instances=[];
a.idHash={

};
a.preloadHash={

};
a.defaultSoundInstance=null;
a.addEventListener=null;
a.removeEventListener=null;
a.removeAllEventListeners=null;
a.dispatchEvent=null;
a.hasEventListener=null;
a._listeners=null;
createjs.EventDispatcher.initialize(a);
a.onLoadComplete=null;
a.sendLoadComplete=
function(b){
if(a.preloadHash[b])for(var c=0,e=a.preloadHash[b].length;
c<e;
c++){
var n=a.preloadHash[b][c],n={
target:this,type:"loadComplete",src:n.src,id:n.id,data:n.data
};
a.preloadHash[b][c]=!0;
a.onLoadComplete&&a.onLoadComplete(n);
a.dispatchEvent(n)
}
};
a.getPreloadHandlers=function(){
return{
callback:createjs.proxy(a.initLoad,a),types:["sound"],extensions:a.SUPPORTED_EXTENSIONS
}
};
a.registerPlugin=function(b){
a.pluginsRegistered=!0;
return null==b?!1:b.isSupported()?(a.activePlugin=new b,!0):!1
};
a.registerPlugins=
function(b){
for(var c=0,e=b.length;
c<e;
c++)if(a.registerPlugin(b[c]))return!0;
return!1
};
a.initializeDefaultPlugins=function(){
return null!=a.activePlugin?!0:a.pluginsRegistered?!1:a.registerPlugins([createjs.WebAudioPlugin,createjs.HTMLAudioPlugin])?!0:!1
};
a.isReady=function(){
return null!=a.activePlugin
};
a.getCapabilities=function(){
return null==a.activePlugin?null:a.activePlugin.capabilities
};
a.getCapability=function(b){
return null==a.activePlugin?null:a.activePlugin.capabilities[b]
};
a.initLoad=
function(b,c,e,n){
b=a.registerSound(b,e,n,!1);
return null==b?!1:b
};
a.registerSound=function(c,e,l,n){
if(!a.initializeDefaultPlugins())return!1;
c instanceof Object&&(c=c.src,e=c.id,l=c.data);
var m=a.parsePath(c,"sound",e,l);
if(null==m)return!1;
null!=e&&(a.idHash[e]=m.src);
var q=null;
null!=l&&(isNaN(l.channels)?isNaN(l)||(q=parseInt(l)):q=parseInt(l.channels));
var s=a.activePlugin.register(m.src,q);
null!=s&&(null!=s.numChannels&&(q=s.numChannels),b.create(m.src,q),null==l||!isNaN(l)?l=m.data=q||b.maxPerChannel():
l.channels=m.data.channels=q||b.maxPerChannel(),null!=s.tag?m.tag=s.tag:s.src&&(m.src=s.src),null!=s.completeHandler&&(m.completeHandler=s.completeHandler),m.type=s.type);
!1!=n&&(a.preloadHash[m.src]||(a.preloadHash[m.src]=[]),a.preloadHash[m.src].push({
src:c,id:e,data:l
}),1==a.preloadHash[m.src].length&&a.activePlugin.preload(m.src,s));
return m
};
a.registerManifest=function(a){
for(var b=[],c=0,e=a.length;
c<e;
c++)b[c]=createjs.Sound.registerSound(a[c].src,a[c].id,a[c].data,a[c].preload);
return b
};

a.loadComplete=function(b){
var c=a.parsePath(b,"sound");
b=c?a.getSrcById(c.src):a.getSrcById(b);
return!0==a.preloadHash[b][0]
};
a.parsePath=function(b,c,e,n){
"string"!=typeof b&&(b=b.toString());
b=b.split(a.DELIMITER);
c={
type:c||"sound",id:e,data:n
};
e=a.getCapabilities();
n=0;
for(var m=b.length;
n<m;
n++){
var q=b[n],s=q.match(a.FILE_PATTERN);
if(null==s)return!1;
var p=s[4],s=s[5];
if(e[s]&&-1<a.SUPPORTED_EXTENSIONS.indexOf(s))return c.name=p,c.src=q,c.extension=s,c
}return null
};
a.play=function(b,c,e,n,
m,q,s){
b=a.createInstance(b);
a.playInstance(b,c,e,n,m,q,s)||b.playFailed();
return b
};
a.createInstance=function(c){
if(!a.initializeDefaultPlugins())return a.defaultSoundInstance;
var e=a.parsePath(c,"sound");
c=e?a.getSrcById(e.src):a.getSrcById(c);
var e=c.lastIndexOf("."),l=c.slice(e+1);
-1!=e&&-1<a.SUPPORTED_EXTENSIONS.indexOf(l)?(b.create(c),c=a.activePlugin.create(c)):c=a.defaultSoundInstance;
c.uniqueId=a.lastId++;
return c
};
a.setVolume=function(b){
if(null==Number(b))return!1;
b=Math.max(0,Math.min(1,
b));
a.masterVolume=b;
if(!this.activePlugin||!this.activePlugin.setVolume||!this.activePlugin.setVolume(b))for(var c=this.instances,e=0,n=c.length;
e<n;
e++)c[e].setMasterVolume(b)
};
a.getVolume=function(){
return a.masterVolume
};
a.mute=function(a){
this.masterMute=a;
if(!this.activePlugin||!this.activePlugin.setMute||!this.activePlugin.setMute(a))for(var b=this.instances,c=0,e=b.length;
c<e;
c++)b[c].setMasterMute(a)
};
a.setMute=function(a){
if(null==a||void 0==a)return!1;
this.masterMute=a;
if(!this.activePlugin||
!this.activePlugin.setMute||!this.activePlugin.setMute(a))for(var b=this.instances,c=0,e=b.length;
c<e;
c++)b[c].setMasterMute(a);
return!0
};
a.getMute=function(){
return this.masterMute
};
a.stop=function(){
for(var a=this.instances,b=a.length;
0<b;
b--)a[b-1].stop()
};
a.playInstance=function(b,c,e,n,m,q,s){
c=c||a.defaultInterruptBehavior;
null==e&&(e=0);
null==n&&(n=b.getPosition());
null==m&&(m=0);
null==q&&(q=b.getVolume());
null==s&&(s=b.getPan());
if(0==e){
if(!a.beginPlaying(b,c,n,m,q,s))return!1
}else e=setTimeout(function(){
a.beginPlaying(b,
c,n,m,q,s)
},e),b.delayTimeoutId=e;
this.instances.push(b);
return!0
};
a.beginPlaying=function(a,c,e,n,m,q){
return!b.add(a,c)?!1:!a.beginPlaying(e,n,m,q)?(a=this.instances.indexOf(a),-1<a&&this.instances.splice(a,1),!1):!0
};
a.getSrcById=function(b){
return null==a.idHash||null==a.idHash[b]?b:a.idHash[b]
};
a.playFinished=function(a){
b.remove(a);
a=this.instances.indexOf(a);
-1<a&&this.instances.splice(a,1)
};
a.proxy=function(a,b){
return function(){
return a.apply(b,arguments)
}
};
createjs.Sound=a;
createjs.proxy=
function(a,b){
var c=Array.prototype.slice.call(arguments,2);
return function(){
return a.apply(b,Array.prototype.slice.call(arguments,0).concat(c))
}
};
b.channels={

};
b.create=function(a,c){
return null==b.get(a)?(b.channels[a]=new b(a,c),!0):!1
};
b.add=function(a,c){
var e=b.get(a.src);
return null==e?!1:e.add(a,c)
};
b.remove=function(a){
var c=b.get(a.src);
if(null==c)return!1;
c.remove(a);
return!0
};
b.maxPerChannel=function(){
return e.maxDefault
};
b.get=function(a){
return b.channels[a]
};
var e=b.prototype={
src:null,
max:null,maxDefault:100,length:0,init:function(a,b){
this.src=a;
this.max=b||this.maxDefault;
-1==this.max&&this.max==this.maxDefault;
this.instances=[]
},get:function(a){
return this.instances[a]
},add:function(a,b){
if(!this.getSlot(b,a))return!1;
this.instances.push(a);
this.length++;
return!0
},remove:function(a){
a=this.instances.indexOf(a);
if(-1==a)return!1;
this.instances.splice(a,1);
this.length--;
return!0
},getSlot:function(b){
for(var c,e,n=0,m=this.max;
n<m;
n++){
c=this.get(n);
if(null==c)return!0;
if(!(b==
a.INTERRUPT_NONE&&c.playState!=a.PLAY_FINISHED))if(0==n)e=c;
else if(c.playState==a.PLAY_FINISHED||c==a.PLAY_INTERRUPTED||c==a.PLAY_FAILED)e=c;
else if(b==a.INTERRUPT_EARLY&&c.getPosition()<e.getPosition()||b==a.INTERRUPT_LATE&&c.getPosition()>e.getPosition())e=c
}return null!=e?(e.interrupt(),this.remove(e),!0):!1
},toString:function(){
return"[Sound SoundChannel]"
}
};
a.defaultSoundInstance=new function(){
this.isDefault=!0;
this.addEventListener=this.removeEventListener=this.removeAllEventListener=this.dispatchEvent=
this.hasEventListener=this._listeners=this.interrupt=this.playFailed=this.pause=this.resume=this.play=this.beginPlaying=this.cleanUp=this.stop=this.setMasterVolume=this.setVolume=this.mute=this.setMute=this.getMute=this.setPan=this.getPosition=this.setPosition=function(){
return!1
};
this.getVolume=this.getPan=this.getDuration=function(){
return 0
};
this.playState=a.PLAY_FAILED;
this.toString=function(){
return"[Sound Default Sound Instance]"
}
};
c.init=function(){
var a=navigator.userAgent;
c.isFirefox=-1<
a.indexOf("Firefox");
c.isOpera=null!=window.opera;
c.isChrome=-1<a.indexOf("Chrome");
c.isIOS=-1<a.indexOf("iPod")||-1<a.indexOf("iPhone")||-1<a.indexOf("iPad");
c.isAndroid=-1<a.indexOf("Android");
c.isBlackberry=-1<a.indexOf("Blackberry")
};
c.init();
createjs.Sound.BrowserDetect=c
})();
this.createjs=this.createjs||{

};

(function(){
function a(){
this.init()
}function b(a,b){
this.init(a,b)
}function c(a,b){
this.init(a,b)
}a.capabilities=null;
a.isSupported=function(){
if("file:"==location.protocol)return!1;
a.generateCapabilities();
return null==a.context?!1:!0
};
a.generateCapabilities=function(){
if(null==a.capabilities){
var b=document.createElement("audio");
if(null==b.canPlayType)return null;
if(window.webkitAudioContext)a.context=new webkitAudioContext;
else if(window.AudioContext)a.context=new AudioContext;
else return null;

a.capabilities={
panning:!0,volume:!0,tracks:-1
};
for(var c=createjs.Sound.SUPPORTED_EXTENSIONS,j=createjs.Sound.EXTENSION_MAP,l=0,n=c.length;
l<n;
l++){
var m=c[l],q=j[m]||m;
a.capabilities[m]="no"!=b.canPlayType("audio/"+m)&&""!=b.canPlayType("audio/"+m)||"no"!=b.canPlayType("audio/"+q)&&""!=b.canPlayType("audio/"+q)
}2>a.context.destination.numberOfChannels&&(a.capabilities.panning=!1);
a.dynamicsCompressorNode=a.context.createDynamicsCompressor();
a.dynamicsCompressorNode.connect(a.context.destination);

a.gainNode=a.context.createGainNode();
a.gainNode.connect(a.dynamicsCompressorNode)
}
};
a.prototype={
capabilities:null,volume:1,context:null,dynamicsCompressorNode:null,gainNode:null,arrayBuffers:null,init:function(){
this.capabilities=a.capabilities;
this.arrayBuffers={

};
this.context=a.context;
this.gainNode=a.gainNode;
this.dynamicsCompressorNode=a.dynamicsCompressorNode
},register:function(a){
this.arrayBuffers[a]=!0;
return{
tag:new c(a,this)
}
},isPreloadStarted:function(a){
return null!=this.arrayBuffers[a]
},
isPreloadComplete:function(a){
return!(null==this.arrayBuffers[a]||!0==this.arrayBuffers[a])
},removeFromPreload:function(a){
delete this.arrayBuffers[a]
},addPreloadResults:function(a,b){
this.arrayBuffers[a]=b
},handlePreloadComplete:function(){
createjs.Sound.sendLoadComplete(this.src)
},preload:function(a){
this.arrayBuffers[a]=!0;
a=new c(a,this);
a.onload=this.handlePreloadComplete;
a.load()
},create:function(a){
this.isPreloadStarted(a)||this.preload(a);
return new b(a,this)
},setVolume:function(a){
this.volume=
a;
this.updateVolume();
return!0
},updateVolume:function(){
var a=createjs.Sound.masterMute?0:this.volume;
a!=this.gainNode.gain.value&&(this.gainNode.gain.value=a)
},getVolume:function(){
return this.volume
},setMute:function(){
this.updateVolume();
return!0
},toString:function(){
return"[WebAudioPlugin]"
}
};
createjs.WebAudioPlugin=a;
b.prototype={
src:null,uniqueId:-1,playState:null,owner:null,offset:0,delay:0,volume:1,pan:0,duration:0,remainingLoops:0,delayTimeoutId:null,soundCompleteTimeout:null,panNode:null,
gainNode:null,sourceNode:null,muted:!1,paused:!1,startTime:0,addEventListener:null,removeEventListener:null,removeAllEventListeners:null,dispatchEvent:null,hasEventListener:null,_listeners:null,endedHandler:null,readyHandler:null,stalledHandler:null,onReady:null,onPlaySucceeded:null,onPlayInterrupted:null,onPlayFailed:null,onComplete:null,onLoop:null,sendEvent:function(a){
this.dispatchEvent({
target:this,type:a
})
},init:function(a,b){
this.owner=b;
this.src=a;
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
},play:function(a,b,c,l,n,m){
this.cleanUp();
createjs.Sound.playInstance(this,a,b,c,l,n,m)
},beginPlaying:function(a,b,c,l){
if(null!=window.createjs&&this.src){
this.offset=a/1E3;
this.remainingLoops=b;
this.setVolume(c);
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
},setVolume:function(a){
if(null==Number(a))return!1;
this.volume=Math.max(0,Math.min(1,a));
this.updateVolume();
return!0
},updateVolume:function(){
var a=this.muted?0:this.volume;
return a!=this.gainNode.gain.value?(this.gainNode.gain.value=a,!0):!1
},getVolume:function(){
return this.volume
},mute:function(a){
this.muted=a;
this.updateVolume();
return!0
},setMute:function(a){
if(null==a||void 0==a)return!1;
this.muted=
a;
this.updateVolume();
return!0
},getMute:function(){
return this.muted
},setPan:function(a){
if(this.owner.capabilities.panning)this.panNode.setPosition(a,0,-0.5),this.pan=a;
else return!1
},getPan:function(){
return this.pan
},getPosition:function(){
return 1E3*(this.paused||null==this.sourceNode?this.offset:this.owner.context.currentTime-this.startTime)
},setPosition:function(a){
this.offset=a/1E3;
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
createjs.EventDispatcher.initialize(b.prototype);
c.prototype={
request:null,owner:null,progress:-1,src:null,result:null,onload:null,onprogress:null,onError:null,init:function(a,b){
this.src=a;
this.owner=b
},load:function(a){
null!=a&&(this.src=
a);
this.request=new XMLHttpRequest;
this.request.open("GET",this.src,!0);
this.request.responseType="arraybuffer";
this.request.onload=createjs.proxy(this.handleLoad,this);
this.request.onError=createjs.proxy(this.handleError,this);
this.request.onprogress=createjs.proxy(this.handleProgress,this);
this.request.send()
},handleProgress:function(a,b){
this.progress=a/b;
if(null!=this.onprogress)this.onprogress({
loaded:a,total:b,progress:this.progress
})
},handleLoad:function(){
a.context.decodeAudioData(this.request.response,
createjs.proxy(this.handleAudioDecoded,this),createjs.proxy(this.handleError,this))
},handleAudioDecoded:function(a){
this.progress=1;
this.result=a;
this.owner.addPreloadResults(this.src,this.result);
this.onload&&this.onload()
},handleError:function(a){
this.owner.removeFromPreload(this.src);
this.onerror&&this.onerror(a)
},toString:function(){
return"[WebAudioPlugin WebAudioLoader]"
}
}
})();
this.createjs=this.createjs||{

};

(function(){
function a(){
this.init()
}function b(a,b){
this.init(a,b)
}function c(a,b){
this.init(a,b)
}function e(a){
this.init(a)
}a.MAX_INSTANCES=30;
a.capabilities=null;
a.AUDIO_READY="canplaythrough";
a.AUDIO_ENDED="ended";
a.AUDIO_ERROR="error";
a.AUDIO_STALLED="stalled";
a.isSupported=function(){
if(createjs.Sound.BrowserDetect.isIOS)return!1;
a.generateCapabilities();
return null==a.tag||null==a.capabilities?!1:!0
};
a.generateCapabilities=function(){
if(null==a.capabilities){
var b=a.tag=document.createElement("audio");

if(null==b.canPlayType)return null;
a.capabilities={
panning:!0,volume:!0,tracks:-1
};
for(var c=createjs.Sound.SUPPORTED_EXTENSIONS,e=createjs.Sound.EXTENSION_MAP,n=0,m=c.length;
n<m;
n++){
var q=c[n],s=e[q]||q;
a.capabilities[q]="no"!=b.canPlayType("audio/"+q)&&""!=b.canPlayType("audio/"+q)||"no"!=b.canPlayType("audio/"+s)&&""!=b.canPlayType("audio/"+s)
}
}
};
a.prototype={
capabilities:null,audioSources:null,defaultNumChannels:2,init:function(){
this.capabilities=a.capabilities;
this.audioSources={

}
},register:function(a,
b){
this.audioSources[a]=!0;
for(var c=e.get(a),n=null,m=b||this.defaultNumChannels,q=0;
q<m;
q++)n=this.createTag(a),c.add(n);
return{
tag:n,numChannels:m
}
},createTag:function(a){
var b=document.createElement("audio");
b.autoplay=!1;
b.preload="none";
b.src=a;
return b
},create:function(a){
if(!this.isPreloadStarted(a)){
var c=e.get(a),l=this.createTag(a);
c.add(l);
this.preload(a,{
tag:l
})
}return new b(a,this)
},isPreloadStarted:function(a){
return null!=this.audioSources[a]
},preload:function(a,b){
this.audioSources[a]=
!0;
new c(a,b.tag)
},toString:function(){
return"[HTMLAudioPlugin]"
}
};
createjs.HTMLAudioPlugin=a;
b.prototype={
src:null,uniqueId:-1,playState:null,owner:null,loaded:!1,offset:0,delay:0,volume:1,pan:0,duration:0,remainingLoops:0,delayTimeoutId:null,tag:null,muted:!1,paused:!1,addEventListener:null,removeEventListener:null,removeAllEventListeners:null,dispatchEvent:null,hasEventListener:null,_listeners:null,onComplete:null,onLoop:null,onReady:null,onPlayFailed:null,onPlayInterrupted:null,onPlaySucceeded:null,
endedHandler:null,readyHandler:null,stalledHandler:null,init:function(a,b){
this.src=a;
this.owner=b;
this.endedHandler=createjs.proxy(this.handleSoundComplete,this);
this.readyHandler=createjs.proxy(this.handleSoundReady,this);
this.stalledHandler=createjs.proxy(this.handleSoundStalled,this)
},sendEvent:function(a){
this.dispatchEvent({
target:this,type:a
})
},cleanUp:function(){
var a=this.tag;
if(null!=a){
a.pause();
try{
a.currentTime=0
}catch(b){

}a.removeEventListener(createjs.HTMLAudioPlugin.AUDIO_ENDED,this.endedHandler,
!1);
a.removeEventListener(createjs.HTMLAudioPlugin.AUDIO_READY,this.readyHandler,!1);
e.setInstance(this.src,a);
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
},play:function(a,b,c,e,m,q){
this.cleanUp();
createjs.Sound.playInstance(this,a,b,c,
e,m,q)
},beginPlaying:function(a,b,c){
if(null==window.createjs)return-1;
var n=this.tag=e.getInstance(this.src);
if(null==n)return this.playFailed(),-1;
this.duration=1E3*this.tag.duration;
n.addEventListener(createjs.HTMLAudioPlugin.AUDIO_ENDED,this.endedHandler,!1);
this.offset=a;
this.volume=c;
this.updateVolume();
this.remainingLoops=b;
4!==n.readyState?(n.addEventListener(createjs.HTMLAudioPlugin.AUDIO_READY,this.readyHandler,!1),n.addEventListener(createjs.HTMLAudioPlugin.AUDIO_STALLED,this.stalledHandler,
!1),n.load()):this.handleSoundReady(null);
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
},setVolume:function(a){
if(null==Number(a))return!1;
this.volume=Math.max(0,Math.min(1,a));
this.updateVolume();
return!0
},updateVolume:function(){
if(null!=this.tag){
var a=this.muted||createjs.Sound.masterMute?0:this.volume*createjs.Sound.masterVolume;
a!=this.tag.volume&&(this.tag.volume=a);
return!0
}return!1
},getVolume:function(){
return this.volume
},mute:function(a){
this.muted=a;
this.updateVolume();
return!0
},setMasterMute:function(){
this.updateVolume();

return!0
},setMute:function(a){
if(null==a||void 0==a)return!1;
this.muted=a;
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
},setPosition:function(a){
if(null==this.tag)this.offset=a;
else try{
this.tag.currentTime=0.0010*a
}catch(b){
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
createjs.EventDispatcher.initialize(b.prototype);

c.prototype={
src:null,tag:null,preloadTimer:null,loadedHandler:null,init:function(a,b){
this.src=a;
this.tag=b;
this.preloadTimer=setInterval(createjs.proxy(this.preloadTick,this),200);
this.loadedHandler=createjs.proxy(this.sendLoadedEvent,this);
this.tag.addEventListener&&this.tag.addEventListener("canplaythrough",this.loadedHandler);
this.tag.onreadystatechange=createjs.proxy(this.sendLoadedEvent,this);
this.tag.preload="auto";
this.tag.src=a;
this.tag.load()
},preloadTick:function(){
var a=this.tag.buffered,
b=this.tag.duration;
0<a.length&&a.end(0)>=b-1&&this.handleTagLoaded()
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
e.tags={

};
e.get=function(a){
var b=e.tags[a];
null==b&&(b=e.tags[a]=new e(a));
return b
};
e.getInstance=function(a){
a=
e.tags[a];
return null==a?null:a.get()
};
e.setInstance=function(a,b){
var c=e.tags[a];
return null==c?null:c.set(b)
};
e.prototype={
src:null,length:0,available:0,tags:null,init:function(a){
this.src=a;
this.tags=[]
},add:function(a){
this.tags.push(a);
this.length++;
this.available++
},get:function(){
if(0==this.tags.length)return null;
this.available=this.tags.length;
var a=this.tags.pop();
null==a.parentNode&&document.body.appendChild(a);
return a
},set:function(a){
-1==this.tags.indexOf(a)&&this.tags.push(a);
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
src:"media/audio/start.ogg|media/audio/start.mp3",id:"start"
},{
src:"media/audio/attacked.ogg|media/audio/attacked.mp3",id:"attacked"
},{
src:"media/audio/combo.ogg|media/audio/combo.mp3",id:"combo"
},{
src:"media/audio/fail.ogg|media/audio/fail.mp3",id:"fail"
},{
src:"media/audio/release.ogg|media/audio/release.mp3",
id:"release"
},{
src:"media/audio/match.ogg|media/audio/match.mp3",id:"match"
},{
src:"media/audio/serve.ogg|media/audio/serve.mp3",id:"serve"
},{
src:"media/audio/thankyou.ogg|media/audio/thankyou.mp3",id:"thankyou"
},{
src:"media/audio/welcome.ogg|media/audio/welcome.mp3",id:"welcome"
}];
createjs.Sound.registerPlugins([createjs.HTMLAudioPlugin,createjs.WebAudioPlugin]);
createjs.Sound.registerManifest(manifest);

(function(a){
Number.prototype.map=function(a,b,c,e){
return c+(e-c)*((this-a)/(b-a))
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
if(a instanceof Array)for(var b=[],c=0,e=a.length;
c<e;
c++)b[c]=ig.copy(a[c]);
else for(c in b={

},a)b[c]=ig.copy(a[c]);
return b
},merge:function(a,b){
for(var c in b){
var e=b[c];
if("object"!=
typeof e||e instanceof HTMLElement||e instanceof ig.Class)a[c]=e;
else{
if(!a[c]||"object"!=typeof a[c])a[c]=e instanceof Array?[]:{

};
ig.merge(a[c],e)
}
}return a
},ksort:function(a){
if(!a||"object"!=typeof a)return[];
var b=[],c=[],e;
for(e in a)b.push(e);
b.sort();
for(e=0;
e<b.length;
e++)c.push(a[b[e]]);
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
var c=ig.prefix+ig.lib+a.replace(/\./g,"/")+".js"+ig.nocache,e=ig.$new("script");
e.type="text/javascript";
e.src=c;
e.onload=function(){
ig._waitForOnload--;
ig._execModules()
};
e.onerror=function(){
throw"Failed to load module "+a+" at "+c+" required from "+b;

};
ig.$("head")[0].appendChild(e)
},_execModules:function(){
for(var a=!1,b=0;
b<ig._loadQueue.length;
b++){
for(var c=ig._loadQueue[b],e=!0,f=0;
f<c.requires.length;
f++){
var j=c.requires[f];
ig.modules[j]?ig.modules[j].loaded||(e=!1):
(e=!1,ig._loadScript(j,c.name))
}e&&c.body&&(ig._loadQueue.splice(b,1),c.loaded=!0,c.body(),a=!0,b--)
}if(a)ig._execModules();
else if(!ig.baked&&0==ig._waitForOnload&&0!=ig._loadQueue.length){
a=[];
for(b=0;
b<ig._loadQueue.length;
b++){
e=[];
j=ig._loadQueue[b].requires;
for(f=0;
f<j.length;
f++)c=ig.modules[j[f]],(!c||!c.loaded)&&e.push(j[f]);
a.push(ig._loadQueue[b].name+" (requires: "+e.join(", ")+")")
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

ig.ua.mobile=ig.ua.iOS||ig.ua.android||ig.ua.iOS6
},_initDOMReady:function(){
ig.modules["dom.ready"]?ig._execModules():(ig._boot(),ig.modules["dom.ready"]={
requires:[],loaded:!1,body:null
},ig._waitForOnload++,"complete"===document.readyState?ig._DOMReady():(document.addEventListener("DOMContentLoaded",ig._DOMReady,!1),a.addEventListener("load",ig._DOMReady,!1)))
}
};
for(var b=["ms","moz","webkit","o"],c=0;
c<b.length&&!a.requestAnimationFrame;
c++)a.requestAnimationFrame=a[b[c]+"RequestAnimationFrame"];

if(a.requestAnimationFrame){
var e=1,f={

};
a.ig.setAnimation=function(b,c){
var j=e++;
f[j]=!0;
var l=function(){
f[j]&&(a.requestAnimationFrame(l,c),b())
};
a.requestAnimationFrame(l,c);
return j
};
a.ig.clearAnimation=function(a){
delete f[a]
}
}else a.ig.setAnimation=function(b){
return a.setInterval(b,1E3/60)
},a.ig.clearAnimation=function(b){
a.clearInterval(b)
};
var j=!1,l=/xyz/.test(function(){
xyz
})?/\bparent\b/:/.*/;
a.ig.Class=function(){

};
var n=function(a){
var b=this.prototype,c={

},e;
for(e in a)"function"==
typeof a[e]&&"function"==typeof b[e]&&l.test(a[e])?(c[e]=b[e],b[e]=function(a,b){
return function(){
var e=this.parent;
this.parent=c[a];
var f=b.apply(this,arguments);
this.parent=e;
return f
}
}(e,a[e])):b[e]=a[e]
};
a.ig.Class.extend=function(b){
function c(){
if(!j){
if(this.staticInstantiate){
var a=this.staticInstantiate.apply(this,arguments);
if(a)return a
}for(var b in this)"object"==typeof this[b]&&(this[b]=ig.copy(this[b]));
this.init&&this.init.apply(this,arguments)
}return this
}var e=this.prototype;
j=!0;

var f=new this;
j=!1;
for(var x in b)f[x]="function"==typeof b[x]&&"function"==typeof e[x]&&l.test(b[x])?function(a,b){
return function(){
var c=this.parent;
this.parent=e[a];
var f=b.apply(this,arguments);
this.parent=c;
return f
}
}(x,b[x]):b[x];
c.prototype=f;
c.constructor=c;
c.extend=a.ig.Class.extend;
c.inject=n;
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
var b=this.width*a,c=this.height*a,e=ig.$new("canvas");

e.width=this.width;
e.height=this.height;
e=e.getContext("2d");
e.drawImage(this.data,0,0,this.width,this.height,0,0,this.width,this.height);
var e=e.getImageData(0,0,this.width,this.height),f=ig.$new("canvas");
f.width=b;
f.height=c;
for(var j=f.getContext("2d"),l=j.getImageData(0,0,b,c),n=0;
n<c;
n++)for(var m=0;
m<b;
m++){
var q=4*(Math.floor(n/a)*this.width+Math.floor(m/a)),s=4*(n*b+m);
l.data[s]=e.data[q];
l.data[s+1]=e.data[q+1];
l.data[s+2]=e.data[q+2];
l.data[s+3]=e.data[q+3]
}j.putImageData(l,0,0);
this.data=
f
},draw:function(a,b,c,e,f,j){
if(this.loaded){
var l=ig.system.scale;
f=(f?f:this.width)*l;
j=(j?j:this.height)*l;
ig.system.context.drawImage(this.data,c?c*l:0,e?e*l:0,f,j,ig.system.getDrawPos(a),ig.system.getDrawPos(b),f,j);
ig.Image.drawCount++
}
},drawTile:function(a,b,c,e,f,j,l){
f=f?f:e;
if(this.loaded&&!(e>this.width||f>this.height)){
var n=ig.system.scale,m=Math.floor(e*n),q=Math.floor(f*n),s=j?-1:1,p=l?-1:1;
if(j||l)ig.system.context.save(),ig.system.context.scale(s,p);
ig.system.context.drawImage(this.data,
Math.floor(c*e)%this.width*n,Math.floor(c*e/this.width)*f*n,m,q,ig.system.getDrawPos(a)*s-(j?m:0),ig.system.getDrawPos(b)*p-(l?q:0),m,q);
(j||l)&&ig.system.context.restore();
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
},draw:function(a,b,c,e){
"string"!=typeof a&&(a=a.toString());
if(-1!==a.indexOf("\n")){
a=a.split("\n");
for(var f=this.height+this.lineSpacing,j=0;
j<a.length;
j++)this.draw(a[j],b,c+j*f,e)
}else{
if(e==ig.Font.ALIGN.RIGHT||e==ig.Font.ALIGN.CENTER)j=this._widthForLine(a),b-=e==ig.Font.ALIGN.CENTER?j/2:j;
1!==this.alpha&&(ig.system.context.globalAlpha=this.alpha);
for(j=0;
j<a.length;
j++)e=a.charCodeAt(j),
b+=this._drawChar(e-this.firstChar,b,c);
1!==this.alpha&&(ig.system.context.globalAlpha=1);
ig.Image.drawCount+=a.length
}
},_drawChar:function(a,b,c){
if(!this.loaded||0>a||a>=this.indices.length)return 0;
var e=ig.system.scale,f=this.widthMap[a]*e,j=(this.height-2)*e;
ig.system.context.drawImage(this.data,this.indices[a]*e,0,f,j,ig.system.getDrawPos(b),ig.system.getDrawPos(c),f,j);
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
for(var b=b.getImageData(0,a.height-1,a.width,1),c=0,e=0,f=0;
f<a.width;
f++){
var j=4*f+3;
0!=b.data[j]?e++:0==b.data[j]&&e&&(this.widthMap.push(e),this.indices.push(f-e),c++,e=0)
}this.widthMap.push(e);
this.indices.push(f-e)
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
var e=ig.prefix+a.replace(/[^\.]+$/,this.format.ext)+ig.nocache;
if(this.clips[a]){
if(b&&this.clips[a].length<ig.Sound.channels)for(b=this.clips[a].length;
b<ig.Sound.channels;
b++){
var f=new Audio(e);
f.load();

this.clips[a].push(f)
}return this.clips[a][0]
}var j=new Audio(e);
c&&(j.addEventListener("canplaythrough",function n(b){
j.removeEventListener("canplaythrough",n,!1);
c(a,!0,b)
},!1),j.addEventListener("error",function(b){
c(a,!0,b)
},!1));
j.preload="auto";
j.load();
this.clips[a]=[j];
if(b)for(b=1;
b<ig.Sound.channels;
b++)f=new Audio(e),f.load(),this.clips[a].push(f);
return j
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
fps:30,width:320,height:240,realWidth:320,realHeight:240,scale:1,tick:0,animationId:0,newGameClass:null,running:!1,delegate:null,clock:null,canvas:null,context:null,init:function(a,b,c,e,f){
this.fps=b;
this.clock=new ig.Timer;
this.canvas=ig.$(a);
this.resize(c,e,f);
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
ig.system.canvas.addEventListener("touchstart",this.keydown.bind(this),
!1);
ig.system.canvas.addEventListener("touchend",this.keyup.bind(this),!1);
ig.system.canvas.addEventListener("touchmove",this.mousemove.bind(this),!1)
}
},initKeyboard:function(){
this.isUsingKeyboard||(this.isUsingKeyboard=!0,window.addEventListener("keydown",this.keydown.bind(this),!1),window.addEventListener("keyup",this.keyup.bind(this),!1))
},initAccelerometer:function(){
this.isUsingAccelerometer||window.addEventListener("devicemotion",this.devicemotion.bind(this),!1)
},mousewheel:function(a){
var b=
this.bindings[0<(a.wheelDelta?a.wheelDelta:-1*a.detail)?ig.KEY.MWHEEL_UP:ig.KEY.MWHEEL_DOWN];
b&&(this.actions[b]=!0,this.presses[b]=!0,this.delayedKeyup[b]=!0,a.stopPropagation(),a.preventDefault())
},mousemove:function(a){
for(var b=ig.system.canvas,c=0,e=0;
null!=b;
)c+=b.offsetLeft,e+=b.offsetTop,b=b.offsetParent;
var b=a.pageX,f=a.pageY;
a.touches&&(b=a.touches[0].clientX,f=a.touches[0].clientY);
this.mouse.x=(b-c)/ig.system.scale;
this.mouse.y=(f-e)/ig.system.scale
},contextmenu:function(a){
this.bindings[ig.KEY.MOUSE2]&&
(a.stopPropagation(),a.preventDefault())
},keydown:function(a){
if("text"!=a.target.type){
var b="keydown"==a.type?a.keyCode:2==a.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1;
("touchstart"==a.type||"mousedown"==a.type)&&this.mousemove(a);
if(b=this.bindings[b])this.actions[b]=!0,this.locks[b]||(this.presses[b]=!0,this.locks[b]=!0),a.stopPropagation(),a.preventDefault()
}
},keyup:function(a){
if("text"!=a.target.type){
var b=this.bindings["keyup"==a.type?a.keyCode:2==a.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1];
b&&(this.delayedKeyup[b]=
!0,a.stopPropagation(),a.preventDefault())
}
},devicemotion:function(a){
this.accel=a.accelerationIncludingGravity
},bind:function(a,b){
0>a?this.initMouse():0<a&&this.initKeyboard();
this.bindings[a]=b
},bindTouch:function(a,b){
var c=ig.$(a),e=this;
c.addEventListener("touchstart",function(a){
e.touchStart(a,b)
},!1);
c.addEventListener("touchend",function(a){
e.touchEnd(a,b)
},!1)
},unbind:function(a){
this.delayedKeyup[this.bindings[a]]=!0;
this.bindings[a]=null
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
},touchEnd:function(a,b){
this.delayedKeyup[b]=!0;
a.stopPropagation();
a.preventDefault();

return!1
}
})
});
ig.baked=!0;
ig.module("impact.impact").requires("dom.ready","impact.loader","impact.system","impact.input","impact.sound").defines(function(){
ig.main=function(a,b,c,e,f,j,l){
ig.system=new ig.System(a,c,e,f,j||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
(new (l||ig.Loader)(b,ig.resources)).load()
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
},frame:0,tile:0,loopCount:0,alpha:1,angle:0,init:function(a,b,c,e){
this.sheet=a;
this.pivot={
x:a.width/2,y:a.height/2
};
this.timer=new ig.Timer;
this.frameTime=b;
this.sequence=c;

this.stop=!!e;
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
},init:function(a,b,c){
this.id=++ig.Entity._lastId;
this.pos.x=a;
this.pos.y=b;
ig.merge(this,c)
},addAnim:function(a,b,c,e){
if(!this.animSheet)throw"No animSheet to add the animation "+a+" to.";
b=new ig.Animation(this.animSheet,b,c,e);
this.anims[a]=b;
this.currentAnim||(this.currentAnim=b);
return b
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
},getNewVelocity:function(a,b,c,e){
return b?(a+b*ig.system.tick).limit(-e,e):c?(b=c*ig.system.tick,0<a-b?a-b:0>a+b?a+b:0):a.limit(-e,e)
},handleMovementTrace:function(a){
this.standing=!1;
a.collision.y&&
(0<this.bounciness&&Math.abs(this.vel.y)>this.minBounceVelocity?this.vel.y*=-this.bounciness:(0<this.vel.y&&(this.standing=!0),this.vel.y=0));
a.collision.x&&(this.vel.x=0<this.bounciness&&Math.abs(this.vel.x)>this.minBounceVelocity?this.vel.x*-this.bounciness:0);
if(a.collision.slope){
var b=a.collision.slope;
if(0<this.bounciness){
var c=this.vel.x*b.nx+this.vel.y*b.ny;
this.vel.x=(this.vel.x-2*b.nx*c)*this.bounciness;
this.vel.y=(this.vel.y-2*b.ny*c)*this.bounciness
}else c=(this.vel.x*b.x+this.vel.y*
b.y)/(b.x*b.x+b.y*b.y),this.vel.x=b.x*c,this.vel.y=b.y*c,b=Math.atan2(b.x,b.y),b>this.slopeStanding.min&&b<this.slopeStanding.max&&(this.standing=!0)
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
var b=this.pos.x+this.size.x/2-(a.pos.x+a.size.x/2);
a=this.pos.y+this.size.y/2-(a.pos.y+a.size.y/2);
return Math.sqrt(b*b+a*a)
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
ig.Entity.checkPair=function(a,b){
a.checkAgainst&b.type&&a.check(b);
b.checkAgainst&a.type&&b.check(a);
a.collides&&b.collides&&a.collides+b.collides>ig.Entity.COLLIDES.ACTIVE&&ig.Entity.solveCollision(a,b)
};
ig.Entity.solveCollision=function(a,b){
var c=null;
if(a.collides==ig.Entity.COLLIDES.LITE||b.collides==ig.Entity.COLLIDES.FIXED)c=
a;
else if(b.collides==ig.Entity.COLLIDES.LITE||a.collides==ig.Entity.COLLIDES.FIXED)c=b;
a.last.x+a.size.x>b.last.x&&a.last.x<b.last.x+b.size.x?(a.last.y<b.last.y?ig.Entity.seperateOnYAxis(a,b,c):ig.Entity.seperateOnYAxis(b,a,c),a.collideWith(b,"y"),b.collideWith(a,"y")):a.last.y+a.size.y>b.last.y&&a.last.y<b.last.y+b.size.y&&(a.last.x<b.last.x?ig.Entity.seperateOnXAxis(a,b,c):ig.Entity.seperateOnXAxis(b,a,c),a.collideWith(b,"x"),b.collideWith(a,"x"))
};
ig.Entity.seperateOnXAxis=function(a,b,c){
var e=
a.pos.x+a.size.x-b.pos.x;
c?(c.vel.x=-c.vel.x*c.bounciness+(a===c?b:a).vel.x,b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,c==a?-e:e,0,c.size.x,c.size.y),c.pos.x=b.pos.x):(c=(a.vel.x-b.vel.x)/2,a.vel.x=-c,b.vel.x=c,c=ig.game.collisionMap.trace(a.pos.x,a.pos.y,-e/2,0,a.size.x,a.size.y),a.pos.x=Math.floor(c.pos.x),a=ig.game.collisionMap.trace(b.pos.x,b.pos.y,e/2,0,b.size.x,b.size.y),b.pos.x=Math.ceil(a.pos.x))
};
ig.Entity.seperateOnYAxis=function(a,b,c){
var e=a.pos.y+a.size.y-b.pos.y;
if(c){
b=a===c?b:a;

c.vel.y=-c.vel.y*c.bounciness+b.vel.y;
var f=0;
c==a&&Math.abs(c.vel.y-b.vel.y)<c.minBounceVelocity&&(c.standing=!0,f=b.vel.x*ig.system.tick);
a=ig.game.collisionMap.trace(c.pos.x,c.pos.y,f,c==a?-e:e,c.size.x,c.size.y);
c.pos.y=a.pos.y;
c.pos.x=a.pos.x
}else ig.game.gravity&&(b.standing||0<a.vel.y)?(c=ig.game.collisionMap.trace(a.pos.x,a.pos.y,0,-(a.pos.y+a.size.y-b.pos.y),a.size.x,a.size.y),a.pos.y=c.pos.y,0<a.bounciness&&a.vel.y>a.minBounceVelocity?a.vel.y*=-a.bounciness:(a.standing=!0,a.vel.y=0)):(c=
(a.vel.y-b.vel.y)/2,a.vel.y=-c,b.vel.y=c,f=b.vel.x*ig.system.tick,c=ig.game.collisionMap.trace(a.pos.x,a.pos.y,f,-e/2,a.size.x,a.size.y),a.pos.y=c.pos.y,a=ig.game.collisionMap.trace(b.pos.x,b.pos.y,0,e/2,b.size.x,b.size.y),b.pos.y=a.pos.y)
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
var c=Math.floor(a/this.tilesize),e=Math.floor(b/this.tilesize);
return 0<=c&&c<this.width&&0<=e&&e<this.height?this.data[e][c]:0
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
for(var j in this.tiledef)j|0>this.lastSlope&&(this.lastSlope=j|0)
},trace:function(a,b,f,j,l,n){
var m={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:a,y:b
},tile:{
x:0,y:0
}
},q=Math.ceil(Math.max(Math.abs(f),Math.abs(j))/this.tilesize);
if(1<q)for(var s=f/q,p=j/q,x=0;
x<q&&(s||p)&&!(this._traceStep(m,
a,b,s,p,l,n,f,j,x),a=m.pos.x,b=m.pos.y,m.collision.x&&(f=s=0),m.collision.y&&(j=p=0),m.collision.slope);
x++);
else this._traceStep(m,a,b,f,j,l,n,f,j,0);
return m
},_traceStep:function(a,b,f,j,l,n,m,q,s,p){
a.pos.x+=j;
a.pos.y+=l;
var x=0;
if(j){
var y=0<j?n:0,F=0>j?this.tilesize:0,x=Math.max(Math.floor(f/this.tilesize),0),I=Math.min(Math.ceil((f+m)/this.tilesize),this.height);
j=Math.floor((a.pos.x+y)/this.tilesize);
var E=Math.floor((b+y)/this.tilesize);
if(0<p||j==E||0>E||E>=this.width)E=-1;
if(0<=j&&j<this.width)for(var C=
x;
C<I&&!(-1!=E&&(x=this.data[C][E],1<x&&x<=this.lastSlope&&this._checkTileDef(a,x,b,f,q,s,n,m,E,C)));
C++)if(x=this.data[C][j],1==x||x>this.lastSlope||1<x&&this._checkTileDef(a,x,b,f,q,s,n,m,j,C)){
if(1<x&&x<=this.lastSlope&&a.collision.slope)break;
a.collision.x=!0;
a.tile.x=x;
b=a.pos.x=j*this.tilesize-y+F;
q=0;
break
}
}if(l){
y=0<l?m:0;
l=0>l?this.tilesize:0;
x=Math.max(Math.floor(a.pos.x/this.tilesize),0);
F=Math.min(Math.ceil((a.pos.x+n)/this.tilesize),this.width);
C=Math.floor((a.pos.y+y)/this.tilesize);

I=Math.floor((f+y)/this.tilesize);
if(0<p||C==I||0>I||I>=this.height)I=-1;
if(0<=C&&C<this.height)for(j=x;
j<F&&!(-1!=I&&(x=this.data[I][j],1<x&&x<=this.lastSlope&&this._checkTileDef(a,x,b,f,q,s,n,m,j,I)));
j++)if(x=this.data[C][j],1==x||x>this.lastSlope||1<x&&this._checkTileDef(a,x,b,f,q,s,n,m,j,C)){
if(1<x&&x<=this.lastSlope&&a.collision.slope)break;
a.collision.y=!0;
a.tile.y=x;
a.pos.y=C*this.tilesize-y+l;
break
}
}
},_checkTileDef:function(a,b,f,j,l,n,m,q,s,p){
var x=this.tiledef[b];
if(!x)return!1;
b=(x[2]-
x[0])*this.tilesize;
var y=(x[3]-x[1])*this.tilesize,F=x[4];
m=f+l+(0>y?m:0)-(s+x[0])*this.tilesize;
q=j+n+(0<b?q:0)-(p+x[1])*this.tilesize;
if(0<b*q-y*m){
if(0>l*-y+n*b)return F;
s=Math.sqrt(b*b+y*y);
p=y/s;
s=-b/s;
var I=m*p+q*s,x=p*I,I=s*I;
if(x*x+I*I>=l*l+n*n)return F||0.5>b*(q-n)-y*(m-l);
a.pos.x=f+l-x;
a.pos.y=j+n-I;
a.collision.slope={
x:b,y:y,nx:p,ny:s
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
trace:function(a,b,f,j){
return{
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:a+f,y:b+j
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
var a=this.width*this.tilesize*ig.system.scale,b=this.height*this.tilesize*ig.system.scale,c=Math.ceil(a/this.chunkSize),e=Math.ceil(b/this.chunkSize);
this.preRenderedChunks=[];
for(var f=0;
f<e;
f++){
this.preRenderedChunks[f]=[];
for(var j=0;
j<c;
j++)this.preRenderedChunks[f][j]=this.preRenderChunk(j,f,j==c-1?a-j*this.chunkSize:this.chunkSize,f==e-1?b-f*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(a,
b,c,e){
var f=c/this.tilesize/ig.system.scale+1,j=e/this.tilesize/ig.system.scale+1,l=a*this.chunkSize/ig.system.scale%this.tilesize,n=b*this.chunkSize/ig.system.scale%this.tilesize;
a=Math.floor(a*this.chunkSize/this.tilesize/ig.system.scale);
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
var m=ig.$new("canvas");
m.width=c;
m.height=e;
c=ig.system.context;
ig.system.context=m.getContext("2d");
for(e=0;
e<f;
e++)for(var q=0;
q<j;
q++)if(e+a<this.width&&q+b<this.height){
var s=this.data[q+b][e+a];

s&&this.tiles.drawTile(e*this.tilesize-l,q*this.tilesize-n,s-1,this.tilesize)
}ig.system.context=c;
return m
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var a=ig.system.getDrawPos(this.scroll.x),b=ig.system.getDrawPos(this.scroll.y);
this.repeat&&(a%=this.width*this.tilesize*ig.system.scale,b%=this.height*this.tilesize*ig.system.scale);
var c=Math.max(Math.floor(a/
this.chunkSize),0),e=Math.max(Math.floor(b/this.chunkSize),0),f=Math.ceil((a+ig.system.realWidth)/this.chunkSize),j=Math.ceil((b+ig.system.realHeight)/this.chunkSize),l=this.preRenderedChunks[0].length,n=this.preRenderedChunks.length;
this.repeat||(f=Math.min(f,l),j=Math.min(j,n));
for(var m=0;
e<j;
e++){
for(var q=0,s=c;
s<f;
s++){
var p=this.preRenderedChunks[e%n][s%l],x=-a+s*this.chunkSize-q,y=-b+e*this.chunkSize-m;
ig.system.context.drawImage(p,x,y);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle=
"#f0f",ig.system.context.strokeRect(x,y,this.chunkSize,this.chunkSize));
this.repeat&&p.width<this.chunkSize&&x+p.width<ig.system.realWidth&&(q=this.chunkSize-p.width,f++)
}this.repeat&&p.height<this.chunkSize&&y+p.height<ig.system.realHeight&&(m=this.chunkSize-p.height,j++)
}
},drawTiled:function(){
for(var a=0,b=null,c=(this.scroll.x/this.tilesize).toInt(),e=(this.scroll.y/this.tilesize).toInt(),f=this.scroll.x%this.tilesize,j=this.scroll.y%this.tilesize,l=-f-this.tilesize,f=ig.system.width+this.tilesize-
f,n=ig.system.height+this.tilesize-j,m=-1,j=-j-this.tilesize;
j<n;
m++,j+=this.tilesize){
var q=m+e;
if(q>=this.height||0>q){
if(!this.repeat)continue;
q=0<q?q%this.height:(q+1)%this.height+this.height-1
}for(var s=-1,p=l;
p<f;
s++,p+=this.tilesize){
a=s+c;
if(a>=this.width||0>a){
if(!this.repeat)continue;
a=0<a?a%this.width:(a+1)%this.width+this.width-1
}if(a=this.data[q][a])(b=this.anims[a-1])?b.draw(p,j):this.tiles.drawTile(p,j,a-1,this.tilesize)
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
for(var b=0;
b<a.layer.length;
b++){
var c=a.layer[b];
if("collision"==c.name)this.collisionMap=new ig.CollisionMap(c.tilesize,c.data);
else{
var e=new ig.BackgroundMap(c.tilesize,c.data,c.tilesetName);
e.anims=this.backgroundAnims[c.tilesetName]||{

};
e.repeat=c.repeat;
e.distance=c.distance;
e.foreground=!!c.foreground;
e.preRender=!!c.preRender;
e.name=
c.name;
this.backgroundMaps.push(e)
}
}
},loadLevel:function(a){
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
var e=new ig.BackgroundMap(c.tilesize,c.data,c.tilesetName);

e.anims=this.backgroundAnims[c.tilesetName]||{

};
e.repeat=c.repeat;
e.distance=c.distance;
e.foreground=!!c.foreground;
e.preRender=!!c.preRender;
e.name=c.name;
this.backgroundMaps.push(e)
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
},getEntityByName:function(a){
return this.namedEntities[a]
},
getEntitiesByType:function(a){
a="string"===typeof a?ig.global[a]:a;
for(var b=[],c=0;
c<this.entities.length;
c++){
var e=this.entities[c];
e instanceof a&&!e._killed&&b.push(e)
}return b
},spawnEntity:function(a,b,c,e){
var f="string"===typeof a?ig.global[a]:a;
if(!f)throw"Can't spawn entity of type "+a;
a=new f(b,c,e||{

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
this._rscreen.y=ig.system.getDrawPos(this.screen.y)/ig.system.scale;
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
if(!(c.type==ig.Entity.TYPE.NONE&&c.checkAgainst==ig.Entity.TYPE.NONE&&c.collides==ig.Entity.COLLIDES.NEVER))for(var e=
{

},f=Math.floor(c.pos.y/this.cellSize),j=Math.floor((c.pos.x+c.size.x)/this.cellSize)+1,l=Math.floor((c.pos.y+c.size.y)/this.cellSize)+1,n=Math.floor(c.pos.x/this.cellSize);
n<j;
n++)for(var m=f;
m<l;
m++)if(a[n])if(a[n][m]){
for(var q=a[n][m],s=0;
s<q.length;
s++)c.touches(q[s])&&!e[q[s].id]&&(e[q[s].id]=!0,ig.Entity.checkPair(c,q[s]));
q.push(c)
}else a[n][m]=[c];
else a[n]={

},a[n][m]=[c]
}
}
});
ig.Game.SORT={
Z_INDEX:function(a,b){
return a.zIndex-b.zIndex
},POS_X:function(a,b){
return a.pos.x+a.size.x-(b.pos.x+
b.size.x)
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
var e=a.options[c];
b.addOption(new ig.DebugOption(e.name,e.object,e.property))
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
e=!1;
for(c=1;
c<this.panelMenu.childNodes.length;
c++){
var f=this.panelMenu.childNodes[c];
if(f.textContent>b.label){
this.panelMenu.insertBefore(a,f);
e=!0;
break
}
}e||this.panelMenu.appendChild(a)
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
},_debugDrawLine:function(a,b,c,e,f){
ig.system.context.strokeStyle=a;
ig.system.context.lineWidth=1;
ig.system.context.beginPath();
ig.system.context.moveTo(ig.system.getDrawPos(b-ig.game.screen.x),ig.system.getDrawPos(c-ig.game.screen.y));
ig.system.context.lineTo(ig.system.getDrawPos(e-ig.game.screen.x),ig.system.getDrawPos(f-ig.game.screen.y));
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
var b=this.maps[a],c=new ig.DebugPanel(a,"Layer "+a),e=new ig.$new("strong");
e.textContent=a+": "+b.tiles.path;
c.container.appendChild(e);
c.addOption(new ig.DebugOption("Enabled",b,"enabled"));
c.addOption(new ig.DebugOption("Pre Rendered",b,"preRender"));
c.addOption(new ig.DebugOption("Show Chunks",b,"debugChunks"));
this.generateMiniMap(c,b,a);
this.addPanel(c)
}
}
},generateMiniMap:function(a,b,c){
var e=ig.system.scale,f=ig.$new("canvas"),
j=f.getContext("2d"),l=b.tiles.width*e,n=b.tiles.height*e,m=l/b.tilesize;
j.drawImage(b.tiles.data,0,0,l,n,0,0,m,n/b.tilesize);
j=ig.$new("canvas");
j.width=b.width*e;
j.height=b.height*e;
var q=j.getContext("2d");
ig.game.clearColor&&(q.fillStyle=ig.game.clearColor,q.fillRect(0,0,l,n));
for(n=l=0;
n<b.width;
n++)for(var s=0;
s<b.height;
s++)(l=b.data[s][n])&&q.drawImage(f,Math.floor((l-1)*e%m),Math.floor((l-1)*e/m)*e,e,e,n*e,s*e,e,e);
f=ig.$new("div");
f.className="ig_debug_map_container";
f.style.width=b.width*
e+"px";
f.style.height=b.height*e+"px";
m=ig.$new("div");
m.className="ig_debug_map_screen";
m.style.width=ig.system.width/b.tilesize*e-2+"px";
m.style.height=ig.system.height/b.tilesize*e-2+"px";
this.mapScreens[c]=m;
f.appendChild(j);
f.appendChild(m);
a.container.appendChild(f)
},afterRun:function(){
for(var a=ig.system.scale,b=0;
b<this.maps.length;
b++){
var c=this.maps[b],e=this.mapScreens[b];
if(c&&e){
var f=c.scroll.x/c.tilesize,j=c.scroll.y/c.tilesize;
c.repeat&&(f%=c.width,j%=c.height);
e.style.left=f*a+
"px";
e.style.top=j*a+"px"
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
var e=ig.$new("span");
e.className="ig_debug_legend_color";
e.style.backgroundColor=c;
var f=ig.$new("span");
f.className="ig_debug_legend_number";
f.appendChild(document.createTextNode("0"));
var j=ig.$new("span");
j.className="ig_debug_legend";
j.appendChild(e);
j.appendChild(document.createTextNode(b+" ("));
j.appendChild(f);
j.appendChild(document.createTextNode("ms)"));
this.container.appendChild(j);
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
var e=this.clocks[c];
e.html.textContent=e.avg.toFixed(2);
if(e.color&&0<e.current){
this.ctx.fillStyle=e.color;
var f=e.current*this.msHeight,b=b-f;
this.ctx.fillRect(a,b,1,f);
e.current=0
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

ig.module("plugins.splash-loader").requires("impact.loader","impact.animation").defines(function(){
ig.SplashLoader=ig.Loader.extend({
splash:new ig.Image("media/graphics/splash/cover.jpg"),loadingBar:new ig.Image("media/graphics/splash/loading-bar.png"),init:function(a,b){
this.parent(a,b);
ig.ua.mobile&&_SETTINGS.Ad.Mobile.Preroll.Enabled&&MobileAdInGamePreroll.Initialize()
},end:function(){
this.parent();
var a=0<=document.URL.indexOf("localhost")?500:3E3;
window.setTimeout("ig.system.setGame(MyGame)",
a)
},setupCustomAnimation:function(){
this.customAnim=new ig.Animation(this.customAnim,0.05,[0,1,2,3,4,5]);
this.customAnim.currentFrame=0;
ig.loadingScreen=this;
ig.loadingScreen.animationTimer=window.setInterval("ig.loadingScreen.animate()",100)
},animate:function(){
this.customAnim.currentFrame<this.customAnim.sequence.length?this.customAnim.currentFrame++:this.customAnim.currentFrame=0;
this.customAnim.gotoFrame(this.customAnim.currentFrame)
},draw:function(){
this._drawStatus+=(this.status-this._drawStatus)/
5;
ig.system.context.fillStyle="#000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
var a=ig.system.scale;
this.splash.draw(0,0);
this.loadingBar.draw(145*a,570*a,0,0,189*a,31*a);
this.loadingBar.draw(145*a,570*a,0,31*a,(3+186*this._drawStatus)*a,31*a)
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
ig.Tween=function(a,b,c,e){
var f={

},j={

},l={

},n=0,m=!1,q=!1,s=!1;
this.duration=c;
this.paused=
this.complete=!1;
this.easing=ig.Tween.Easing.Linear.EaseNone;
this.onComplete=!1;
this.loop=this.delay=0;
this.loopCount=-1;
ig.merge(this,e);
this.loopNum=this.loopCount;
this.chain=function(a){
s=a
};
this.initEnd=function(a,b,c){
if("object"!==typeof b[a])c[a]=b[a];
else for(subprop in b[a])c[a]||(c[a]={

}),this.initEnd(subprop,b[a],c[a])
};
this.initStart=function(a,b,c,e){
if("object"!==typeof c[a])"undefined"!==typeof b[a]&&(e[a]=c[a]);
else for(subprop in c[a])e[a]||(e[a]={

}),"undefined"!==typeof b[a]&&this.initStart(subprop,
b[a],c[a],e[a])
};
this.start=function(){
this.paused=this.complete=!1;
this.loopNum=this.loopCount;
n=0;
-1==a.tweens.indexOf(this)&&a.tweens.push(this);
q=!0;
m=new ig.Timer;
for(var c in b)this.initEnd(c,b,j);
for(c in j)this.initStart(c,j,a,f),this.initDelta(c,l,a,j)
};
this.initDelta=function(a,b,c,e){
if("object"!==typeof e[a])b[a]=e[a]-c[a];
else for(subprop in e[a])b[a]||(b[a]={

}),this.initDelta(subprop,b[a],c[a],e[a])
};
this.propUpdate=function(a,b,c,e,f){
if("object"!==typeof c[a])b[a]="undefined"!=typeof c[a]?
c[a]+e[a]*f:b[a];
else for(subprop in c[a])this.propUpdate(subprop,b[a],c[a],e[a],f)
};
this.propSet=function(a,b,c){
if("object"!==typeof b[a])c[a]=b[a];
else for(subprop in b[a])c[a]||(c[a]={

}),this.propSet(subprop,b[a],c[a])
};
this.update=function(){
if(!q)return!1;
if(this.delay){
if(m.delta()<this.delay)return;
this.delay=0;
m.reset()
}if(this.paused||this.complete)return!1;
var b=(m.delta()+n)/this.duration,b=1<b?1:b,c=this.easing(b);
for(property in l)this.propUpdate(property,a,f,l,c);
if(1<=b){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
s&&s.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in f)this.propSet(property,f,a);
n=0;
m.reset();
-1!=this.loopNum&&this.loopNum--
}else if(this.loop==ig.Tween.Loop.Reverse){
b={

};
c={

};
ig.merge(b,j);
ig.merge(c,f);
ig.merge(f,b);
ig.merge(j,c);
for(property in j)this.initDelta(property,l,a,j);
n=0;
m.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
n+=m.delta()
};
this.resume=function(){
this.paused=
!1;
m.reset()
};
this.stop=function(a){
a&&(this.loop=this.complete=this.paused=!1,n+=c,this.update());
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
var b,c=0.1,e=0.4;
if(0==a)return 0;
if(1==a)return 1;
e||(e=0.3);
!c||1>c?(c=1,b=e/4):b=e/(2*Math.PI)*Math.asin(1/c);
return-(c*Math.pow(2,10*(a-=1))*Math.sin(2*(a-b)*Math.PI/e))
};
ig.Tween.Easing.Elastic.EaseOut=function(a){
var b,c=0.1,e=0.4;
if(0==a)return 0;
if(1==a)return 1;
e||(e=0.3);
!c||1>c?(c=1,b=e/4):b=e/(2*Math.PI)*Math.asin(1/c);
return c*Math.pow(2,-10*a)*Math.sin(2*(a-b)*Math.PI/e)+1
};
ig.Tween.Easing.Elastic.EaseInOut=function(a){
var b,c=0.1,e=0.4;
if(0==a)return 0;
if(1==a)return 1;

e||(e=0.3);
!c||1>c?(c=1,b=e/4):b=e/(2*Math.PI)*Math.asin(1/c);
return 1>(a*=2)?-0.5*c*Math.pow(2,10*(a-=1))*Math.sin(2*(a-b)*Math.PI/e):0.5*c*Math.pow(2,-10*(a-=1))*Math.sin(2*(a-b)*Math.PI/e)+1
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

ig.baked=!0;
ig.module("plugins.jukebox").defines(function(){
ig.Jukebox=ig.Class.extend({
init:function(){
this.player=new jukebox.Player({
resources:["media/audio/bgm.mp3","media/audio/bgm.ogg"],autoplay:"music",spritemap:{
music:{
start:0,end:44,loop:!0
}
}
})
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
for(var b=document.getElementsByClassName("dummy-btn"),c=b.length;
c--;
)b[c].style.display="none";
this.currentLevel=a;
this.game.loadLevel(this.levels[a]);
return!0
},loadLevelWithoutEntities:function(a){
this.currentLevel=a;
this.game.loadLevelWithoutEntities(this.levels[a]);

return!0
},append:function(a){
newLevels=[];
return"object"===typeof a?(a.constructor===[].constructor?newLevels=a:newLevels[0]=a,this.levels=this.levels.concat(newLevels),!0):!1
},nextLevel:function(){
if(this.currentLevel+1<this.levels.length){
for(key in dynamicClickableEntityDivs)ig.game.hideOverlay([key]);
return this.loadLevel(this.currentLevel+1)
}return!1
},previousLevel:function(){
return 0<=this.currentLevel-1?this.loadLevel(this.currentLevel-1):!1
},jumpTo:function(a){
var b=null;
for(i=0;
i<this.levels.length;
i++)this.levels[i]==
a&&(b=i);
return 0<=b?this.loadLevel(b):!1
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

ig.module("plugins.customer-settings").requires("impact.animation").defines(function(){
ig.CustomerSettings=ig.Class.extend({
settings:[{
animSheetOrder:new ig.AnimationSheet("media/graphics/sprites/customer0-order.png",130,186),animSheetEat:new ig.AnimationSheet("media/graphics/sprites/customer0-eat.png",130,187),animSheetFail:new ig.AnimationSheet("media/graphics/sprites/customer0-fail.png",177,180),animOffsetOrder:{
x:66,y:178
},animOffsetEat:{
x:66,y:178
},animOffsetFail:{
x:90,y:172
},attack:10,animFade:{
duration:1,
frames:[0]
},animOrder:{
duration:0.18,frames:[0,0,1,0,1,0]
},animEatIdle:{
duration:1,frames:[1]
},animEat:{
duration:0.3,frames:[0,1]
},animFail:{
duration:0.2,frames:[0,1]
}
},{
animSheetOrder:new ig.AnimationSheet("media/graphics/sprites/customer1-order.png",162,196),animSheetEat:new ig.AnimationSheet("media/graphics/sprites/customer1-eat.png",184,195),animSheetFail:new ig.AnimationSheet("media/graphics/sprites/customer1-fail.png",171,196),animOffsetOrder:{
x:56,y:183
},animOffsetEat:{
x:78,y:183
},animOffsetFail:{
x:63,
y:183
},attack:15,animFade:{
duration:1,frames:[0]
},animOrder:{
duration:0.18,frames:[0,1]
},animEatIdle:{
duration:1,frames:[0]
},animEat:{
duration:0.3,frames:[0,1]
},animFail:{
duration:0.15,frames:[0,1]
}
},{
animSheetOrder:new ig.AnimationSheet("media/graphics/sprites/customer2-order.png",128,193),animSheetEat:new ig.AnimationSheet("media/graphics/sprites/customer2-eat.png",159,192),animSheetFail:new ig.AnimationSheet("media/graphics/sprites/customer2-fail.png",168,194),animOffsetOrder:{
x:59,y:180
},animOffsetEat:{
x:77,
y:180
},animOffsetFail:{
x:77,y:180
},attack:15,animFade:{
duration:1,frames:[0]
},animOrder:{
duration:0.18,frames:[0,1]
},animEatIdle:{
duration:1,frames:[1]
},animEat:{
duration:0.3,frames:[0,1]
},animFail:{
duration:0.13,frames:[0,1]
}
},{
animSheetOrder:new ig.AnimationSheet("media/graphics/sprites/customer3-order.png",195,191),animSheetEat:new ig.AnimationSheet("media/graphics/sprites/customer3-eat.png",194,170),animSheetClear:new ig.AnimationSheet("media/graphics/sprites/customer3-clear.png",273,176),animSheetFail:new ig.AnimationSheet("media/graphics/sprites/customer3-fail.png",
192,181),animOffsetOrder:{
x:103,y:169
},animOffsetEat:{
x:103,y:161
},animOffsetClear:{
x:141,y:162
},animOffsetFail:{
x:101,y:171
},attack:30,animFade:{
duration:1,frames:[0]
},animOrder:{
duration:0.15,frames:[0,1,0,1,1]
},animEatIdle:{
duration:1,frames:[2]
},animEat:{
duration:0.18,frames:[0,1,2,1]
},animClearStage:{
duration:0.15,frames:[0,1,2,3]
},animFail:{
duration:0.13,frames:[0,1]
}
}],init:function(){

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
},splash_480x640:new ig.AnimationSheet("branding/splash_480x640.png",460,75),init:function(a,b,c){
this.parent(a,b,c);
this.size.x=460;
this.size.y=75;
this.anims.idle=new ig.Animation(this.splash_480x640,0,[0],!0);
this.pos.x=(ig.system.width-this.size.x)/
2;
this.pos.y=-this.size.y-200;
this.endPosY=(ig.system.height-this.size.y)/2;
a=this.tween({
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
a.chain(b);
a.start();
this.currentAnim=this.anims.idle
},createClickableLayer:function(){
console.log("Build clickable layer");
this.checkClickableLayer("branding-splash",_SETTINGS.Branding.Logo.Link,!0)
},doesClickableLayerExist:function(a){
for(k in dynamicClickableEntityDivs)if(k==
a)return!0;
return!1
},checkClickableLayer:function(a,b,c){
"undefined"==typeof wm&&(this.doesClickableLayerExist(a)?(ig.game.showOverlay([a]),$("#"+a).find("[href]").attr("href",b)):this.createClickableOutboundLayer(a,b,"branding/invisible.png",c))
},createClickableOutboundLayer:function(a,b,c,e){
var f=ig.$new("div");
f.id=a;
document.body.appendChild(f);
$("#"+f.id).css("float","left");
$("#"+f.id).css("position","absolute");
if(ig.ua.mobile){
var j=window.innerHeight/mobileHeight,l=window.innerWidth/mobileWidth;

$("#"+f.id).css("left",this.pos.x*l);
$("#"+f.id).css("top",this.pos.y*j);
$("#"+f.id).css("width",this.size.x*l);
$("#"+f.id).css("height",this.size.y*j)
}else j=w/2-destW/2,l=h/2-destH/2,console.log(j,l),$("#"+f.id).css("left",j+this.pos.x*multiplier),$("#"+f.id).css("top",l+this.pos.y*multiplier),$("#"+f.id).css("width",this.size.x*multiplier),$("#"+f.id).css("height",this.size.y*multiplier);
e?$("#"+f.id).html("<a target='_blank' href='"+b+"'><img style='width:100%;
height:100%' src='"+c+"'></a>"):
$("#"+f.id).html("<a href='"+b+"'><img style='width:100%;
height:100%' src='"+c+"'></a>");
dynamicClickableEntityDivs[a]={

};
dynamicClickableEntityDivs[a].width=this.size.x*multiplier;
dynamicClickableEntityDivs[a].height=this.size.y*multiplier;
dynamicClickableEntityDivs[a].entity_pos_x=this.pos.x;
dynamicClickableEntityDivs[a].entity_pos_y=this.pos.y
},draw:function(){
ig.system.context.fillStyle="#ff5108";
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
if(c)switch(console.log("settings found ... using that div layer name"),a=c.div_layer_name,console.log("settings.centralize:",c.centralize),c.centralize){
case "true":console.log("centralize true");
centralize=!0;
break;
case "false":console.log("centralize false");
centralize=
!1;
break;
default:console.log("default ... centralize false"),centralize=!1
}else a="branding-logo",centralize=!1;
if("undefined"==typeof wm){
if(_SETTINGS.Branding.Logo.Enabled)try{
ig.game.spawnEntity(EntityBrandingLogo,this.pos.x,this.pos.y,{
div_layer_name:a,centralize:centralize
})
}catch(e){
console.log(e)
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
},zIndex:10001,init:function(a,b,c){
this.parent(a,b,c);
"undefined"==typeof wm&&(_SETTINGS.Branding.Logo.Enabled?(this.size.x=_SETTINGS.Branding.Logo.Width,this.size.y=_SETTINGS.Branding.Logo.Height,c&&c.centralize&&(this.pos.x=ig.system.width/
2-this.size.x/2,console.log("centralize true ... centering branded logo ..."))):this.kill());
this.anims.idle=new ig.Animation(this.logo,0,[0],!0);
this.currentAnim=this.anims.idle;
c?(console.log("branding settings found ... using that div layer name"),a=c.div_layer_name):a="branding-logo";
_SETTINGS.Branding.Logo.LinkEnabled&&(console.log("logo link enabled"),this.checkClickableLayer(a,_SETTINGS.Branding.Logo.Link,!0));
console.log("branding logo spawed ...")
},doesClickableLayerExist:function(a){
for(k in dynamicClickableEntityDivs)if(k==
a)return!0;
return!1
},checkClickableLayer:function(a,b,c){
"undefined"==typeof wm&&(this.doesClickableLayerExist(a)?(ig.game.showOverlay([a]),$("#"+a).find("[href]").attr("href",b)):this.createClickableOutboundLayer(a,b,"branding/invisible.png",c))
},createClickableOutboundLayer:function(a,b,c,e){
var f=ig.$new("div");
f.id=a;
document.body.appendChild(f);
$("#"+f.id).css("float","left");
$("#"+f.id).css("position","absolute");
if(ig.ua.mobile){
var j=window.innerHeight/mobileHeight,l=window.innerWidth/mobileWidth;

$("#"+f.id).css("left",this.pos.x*l);
$("#"+f.id).css("top",this.pos.y*j);
$("#"+f.id).css("width",this.size.x*l);
$("#"+f.id).css("height",this.size.y*j)
}else j=w/2-destW/2,l=h/2-destH/2,console.log(j,l),$("#"+f.id).css("left",j+this.pos.x*multiplier),$("#"+f.id).css("top",l+this.pos.y*multiplier),$("#"+f.id).css("width",this.size.x*multiplier),$("#"+f.id).css("height",this.size.y*multiplier);
e?$("#"+f.id).html("<a target='_blank' href='"+b+"'><img style='width:100%;
height:100%' src='"+c+"'></a>"):
$("#"+f.id).html("<a href='"+b+"'><img style='width:100%;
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

ig.module("game.entities.opening").requires("impact.entity").defines(function(){
EntityOpening=ig.Entity.extend({
size:{
x:48,y:48
},kittyAnim:-1,kittyImage:new ig.Image("media/graphics/opening/kitty.png"),kittyTitleImage:new ig.Image("media/graphics/opening/kittytitle.png"),init:function(a,b,c){
this.parent(a,b,c)
},ready:function(){
this.initTimer=new ig.Timer(0.1);
try{
createjs.Sound.play("kittyopening")
}catch(a){
console.log(a)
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
var a=ig.system.context.createLinearGradient(0,0,0,ig.system.height);
a.addColorStop(0,"#ffed94");
a.addColorStop(1,"#ffcd85");
ig.system.context.fillStyle=a;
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
type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,isClicking:!1,selectedItem:null,check:function(a){
this.isClicking&&"function"==typeof a.clicked&&(a.clicked(),"function"===typeof a.released&&(this.selectedItem=a));
"function"==typeof a.hovered&&a.hovered()
},update:function(){
if(ig.ua.mobile){
var a=window.innerHeight/mobileHeight;
this.pos.x=ig.input.mouse.x/(window.innerWidth/mobileWidth)-
this.size.x/2+ig.game.screen.x;
this.pos.y=ig.input.mouse.y/a-this.size.y/2
}else this.pos.x=ig.input.mouse.x/multiplier-this.size.x/2+ig.game.screen.x,this.pos.y=ig.input.mouse.y/multiplier-this.size.y/2;
this.isClicking=ig.input.pressed("click");
ig.input.released("click")&&this.selectedItem&&this.selectedItem.released()
}
})
});
ig.baked=!0;

ig.module("game.entities.pointer-selector").requires("game.entities.pointer").defines(function(){
EntityPointerSelector=EntityPointer.extend({
zIndex:1E3,_wmDrawBox:!0,_wmBoxColor:"rgba(0, 0, 255, 0.7)",size:{
x:20,y:20
},init:function(a,b,c){
this.parent(a,b,c)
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
},checkClickableLayer:function(a,
b,c){
"undefined"==typeof wm&&(this.doesClickableLayerExist(a)?(ig.game.showOverlay([a]),$("#"+a).find("[href]").attr("href",b)):this.createClickableOutboundLayer(a,b,"media/misc/invisible.png",c))
},createClickableOutboundLayer:function(a,b,c,e){
var f=ig.$new("div");
f.id=a;
document.body.appendChild(f);
$("#"+f.id).css("float","left");
$("#"+f.id).css("width",this.size.x*multiplier);
$("#"+f.id).css("height",this.size.y*multiplier);
$("#"+f.id).css("position","absolute");
var j=w/2-destW/2,l=h/2-destH/2;

w==mobileWidth?($("#"+f.id).css("left",this.pos.x),$("#"+f.id).css("top",this.pos.y)):($("#"+f.id).css("left",j+this.pos.x*multiplier),$("#"+f.id).css("top",l+this.pos.y*multiplier));
e?$("#"+f.id).html("<a target='_blank' href='"+b+"'><img style='width:100%;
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

ig.module("game.entities.brain-tutorial").requires("impact.entity").defines(function(){
EntityBrainTutorial=ig.Entity.extend({
titleImg:new ig.Image("media/graphics/sprites/tutorial_title.png"),pages:[{
x:0,doDraw:!0,img:new ig.Image("media/graphics/sprites/tutorial1.jpg")
},{
x:0,doDraw:!1,img:new ig.Image("media/graphics/sprites/tutorial2.jpg")
},{
x:0,doDraw:!1,img:new ig.Image("media/graphics/sprites/tutorial3.jpg")
}],currentIndex:0,previousIndex:0,flipTimer:null,flipDirection:1,init:function(a,b,c){
this.parent(a,
b,c);
"undefined"===typeof wm&&(ig.game.spawnEntity(EntityButtonArrow,0,0,{
size:{
x:55,y:55
},clickedAction:this.prevPage
}),ig.game.spawnEntity(EntityButtonArrow,ig.system.width-55,0,{
size:{
x:55,y:55
},clickedAction:this.nextPage,isFlipped:!0
}),ig.game.spawnEntity(EntityButtonBack,ig.system.width+100,0))
},flipPage:function(){
this.flipTimer=new ig.Timer(0.3);
var a=ig.game.getEntitiesByType(EntityButtonBack);
a&&(this.currentIndex===this.pages.length-1?a[0].tween({
pos:{
x:ig.system.width-a[0].size.x-10
}
},
0.3).start():this.previousIndex===this.pages.length-1&&a[0].tween({
pos:{
x:ig.system.width+20
}
},0.3).start())
},nextPage:function(){
var a=ig.game.getEntitiesByType(EntityBrainTutorial)[0];
a.flipTimer||(a.flipDirection=1,a.previousIndex=a.currentIndex,a.currentIndex=(a.currentIndex+1)%a.pages.length,a.pages[a.currentIndex].x=ig.system.width,a.pages[a.currentIndex].doDraw=!0,a.flipPage())
},prevPage:function(){
var a=ig.game.getEntitiesByType(EntityBrainTutorial)[0];
a.isFlipping||(a.flipDirection=-1,a.previousIndex=
a.currentIndex,a.currentIndex=(a.currentIndex+a.pages.length-1)%a.pages.length,a.pages[a.currentIndex].x=-ig.system.width,a.pages[a.currentIndex].doDraw=!0,a.flipPage())
},update:function(){
this.parent();
if(this.flipTimer){
var a=this.flipTimer.delta(),b=this.previousIndex;
0<a?(this.flipTimer=null,this.pages[b].doDraw=!1,this.pages[this.currentIndex].x=0):(a=a/this.flipTimer.target*ig.system.width,0<this.flipDirection?(this.pages[b].x=-ig.system.width-a,this.pages[this.currentIndex].x=-a):(this.pages[b].x=
ig.system.width+a,this.pages[this.currentIndex].x=a))
}
},draw:function(){
this.parent();
this.pages[this.previousIndex].doDraw&&this.pages[this.previousIndex].img.draw(this.pages[this.previousIndex].x,0);
this.pages[this.currentIndex].img.draw(this.pages[this.currentIndex].x,0);
this.titleImg.draw(120,13);
for(var a=this.pages.length,b=ig.system.width/2+18*(a-1)/2;
a--;
)ig.system.context.fillStyle="rgba(255,255,255,"+(a===this.currentIndex?0.9:0.5)+")",ig.system.context.beginPath(),ig.system.context.arc(b,
55,3,0,2*Math.PI),ig.system.context.fill(),b-=18
}
})
});
ig.baked=!0;

ig.module("game.entities.button-arrow").requires("impact.entity").defines(function(){
EntityButtonArrow=ig.Entity.extend({
type:ig.Entity.TYPE.B,size:{
x:49,y:49
},animSheet:new ig.AnimationSheet("media/graphics/sprites/arrow.png",45,39),isClicked:!1,isClickedTimerDuration:0.15,alphaFade:0.5,zIndex:50,init:function(a,b,c){
this.parent(a,b,c);
this.offset.x=(this.animSheet.width-this.size.x)/2;
this.offset.y=(this.animSheet.height-this.size.y)/2;
this.addAnim("idle",1,[0],!0);
this.currentAnim=this.anims.idle;

this.isFlipped&&(this.currentAnim.flip.x=!0)
},clicked:function(){
this.isClicked||(this.currentAnim.alpha=this.alphaFade,this.clickedTimer=new ig.Timer(this.isClickedTimerDuration),this.isClicked=!0)
},draw:function(){
this.parent();
this.clickedTimer&&0<this.clickedTimer.delta()&&("function"===typeof this.clickedAction&&this.clickedAction(),this.clickedTimer=null,this.isClicked=!1,this.currentAnim.alpha=1)
}
})
});
ig.baked=!0;

ig.module("game.entities.brain").requires("impact.entity").defines(function(){
EntityBrain=ig.Entity.extend({
size:{
x:20,y:20
},_wmScalable:!0,_wmDrawBox:!0,_wmBoxColor:"rgba(255, 0, 0, 0.5)",name:"brain",gridPos:{
x:3,y:245
},gridSize:{
x:6,y:5
},tileSize:{
x:79,y:79
},isFinishedChecking:!0,doDrawOverlay:!1,serveOrder:[],happinessPos:{
x:46,y:217
},happinessSize:{
x:420,y:9
},happinessMaxLevel:1E3,happinessLevel:400,happinessLevelStart:400,happinessLevelOffset:null,happinessImg:new ig.Image("media/graphics/sprites/happiness-icon.png"),
happinessStar:new ig.Image("media/graphics/sprites/happiness-star.png"),happinessStarSize:{
x:110,y:91
},happinessSteam:new ig.Image("media/graphics/sprites/happiness-steam.png"),happinessSteamSize:{
x:70,y:58
},happinessEffectTimer:null,attack:100,soundAttacked:new ig.Sound("media/audio/attacked.*"),soundClear:new ig.Sound("media/audio/thankyou.*"),soundFail:new ig.Sound("media/audio/fail.*"),init:function(a,b,c){
this.parent(a,b,c);
"undefined"===typeof wm&&(this.pieces=[0,1,2,3,4,5],this.gradHappiness=
ig.system.context.createLinearGradient(this.happinessPos.x,this.happinessPos.y,this.happinessSize.x,this.happinessPos.y),this.gradHappiness.addColorStop(0,"#f00"),this.gradHappiness.addColorStop(1,"#fffc06"))
},startGame:function(){
ig.game.spawnEntity(EntityCustomer,240,179);
this.spawnGrid();
this.gameTimer=new ig.Timer;
this.happinessEffectTimer=this.gameTimerTime=0
},resumeGame:function(){
this.gameTimer&&this.pauseGame()
},pauseGame:function(){
this.gameTimer&&0===this.gameTimer.pausedAt&&(this.gameTimer.pause(),
ig.game.spawnEntity(EntityPauseMenu,0,0))
},unpauseGame:function(){
var a=ig.game.getEntitiesByType(EntityPauseMenu);
0<a.length&&a[0].kill();
this.gameTimer.unpause()
},spawnGrid:function(){
this.grid=[];
for(var a=0;
a<this.gridSize.y;
a++){
this.grid[a]=[];
for(var b=0;
b<this.gridSize.x;
b++){
for(var c=Math.floor(Math.random()*this.pieces.length);
)if(1<b&&this.grid[a][b-1].piece===c&&this.grid[a][b-2].piece===c||1<a&&this.grid[a-1][b].piece===c&&this.grid[a-2][b].piece===c)c=(c+1)%this.pieces.length;
else break;

this.grid[a][b]=ig.game.spawnEntity(EntityPiece,b*this.tileSize.x+this.gridPos.x,a*this.tileSize.y+this.gridPos.y,{
size:this.tileSize,gridCoords:{
x:b,y:a
},piece:c
})
}
}
},checkTilePos:function(a){
var b=Math.round((a.pos.x-a.posOffset-this.gridPos.x)/this.tileSize.x),c=Math.round((a.pos.y-a.posOffset-this.gridPos.y)/this.tileSize.y),e=a.gridCoords.x,f=a.gridCoords.y;
b===e&&c===f||(this.grid[f][e]=this.grid[c][b],this.grid[f][e].gridCoords={
x:e,y:f
},this.grid[f][e].tween({
pos:{
x:e*this.tileSize.x+this.gridPos.x+
a.posOffset,y:f*this.tileSize.y+this.gridPos.y+a.posOffset
}
},0.2).start(),a.gridCoords={
x:b,y:c
},a.isUpdated=!0,this.grid[c][b]=a)
},spawnPieces:function(){
this.dropCount=0;
for(var a=this.gridSize.x;
a--;
)for(var b=1,c=this.gridSize.y;
c--;
)if(null===this.grid[c][a]){
for(var e=c-1;
-1<e&&null===this.grid[e][a];
)e--;
 -1===e?ig.game.spawnEntity(EntityPiece,a*this.tileSize.x+this.gridPos.x,-b++*this.tileSize.y+this.gridPos.y,{
size:this.tileSize,gridCoords:{
x:a,y:c
},isNewPiece:!0,doDrop:!0,piece:Math.floor(Math.random()*
this.pieces.length)
}):(this.grid[e][a].gridCoords.y=c,this.grid[e][a].doDrop=!0,this.grid[e][a]=null);
this.dropCount++
}ig.game.sortEntitiesDeferred()
},endCheck:function(a){
this.matchTimer=null;
if(0===a){
this.setDrawOverlay(!0);
ig.game.getEntitiesByType(EntityCustomer);
a=ig.game.getEntitiesByType(EntityTextCombo);
if(0===this.serveOrder.length){
this.setAttackUser();
for(var b=a.length;
b--;
)a[b].kill();
this.comboTimer=null
}else{
a.sort(function(a,b){
return a.combo-b.combo
});
a.shift().kill();
b=a.length;

for(ig.game.getEntitiesByType(EntityTextAttack)[0].attackTimer=new ig.Timer(0.365*(b+2));
b--;
)a[b].killTimer=new ig.Timer(0.365*(b+2))
}this.isFinishedChecking=!0
}else this.matchTimer=new ig.Timer(0.5*a),this.spawnPieces()
},findMatch:function(a){
var b=this.checkIndex.x,c=this.checkIndex.y;
if(this.grid[c][b]&&!0===this.grid[c][b].isMatched){
for(var e=this.grid[c][b].piece,f=ig.game.getEntitiesByType(EntityCustomer)[0].order,j=f.length,l;
j--;
)if(f[j]===e){
for(l=this.serveOrder.length;
l--&&this.serveOrder[l]!==
f[j];
);
-1===l&&this.serveOrder.push(f[j]);
l=!0;
break
}f=this.findMatchGroup(a,b,c,l);
l&&(this.grid[c][b].attackValue=this.attack+this.attack*(f.length-3)/4);
this.checkCombo(a,b,c,f)
}else this.findNextMatch(a)
},findNextMatch:function(a){
++this.checkIndex.x===this.gridSize.x&&(this.checkIndex.x=0,this.checkIndex.y++);
this.checkIndex.y===this.gridSize.y?this.endCheck(a):this.findMatch(a)
},checkCombo:function(a,b,c,e){
for(var f=b,j=c,l=e.length;
l--;
)e[l].x>b?b=e[l].x:e[l].x<f&&(f=e[l].x),e[l].y>c?c=e[l].y:
e[l].y<j&&(j=e[l].y),this.grid[e[l].y][e[l].x]=null;
this.comboTimer||(this.comboTimer=new ig.Timer);
ig.game.spawnEntity(EntityTextCombo,this.gridPos.x+((b-f)/2+f)*this.tileSize.x+this.tileSize.x/2,this.gridPos.y+((c-j)/2+j)*this.tileSize.y+this.tileSize.y/2,{
combo:++this.matchCombo,drawTimer:new ig.Timer(0.5+0.5*a-this.matchTimer.delta()),useLanguageFile:!1,text:1===this.matchCombo?"":"Combo "+this.matchCombo,fontSize:20
});
a++;
this.findNextMatch(a)
},findMatchGroup:function(a,b,c,e){
var f=[{
x:b,y:c
}];

this.grid[c][b].doSparkle=e;
this.grid[c][b].isMatched=!1;
this.grid[c][b].killTimer=new ig.Timer(0.5+0.5*a-this.matchTimer.delta());
var j=this.grid[c][b].piece;
c+1<this.gridSize.y&&this.grid[c+1][b]&&(this.grid[c+1][b].piece===j&&this.grid[c+1][b].isMatched)&&(f=f.concat(this.findMatchGroup(a,b,c+1,e)));
0<c&&this.grid[c-1][b]&&(this.grid[c-1][b].piece===j&&this.grid[c-1][b].isMatched)&&(f=f.concat(this.findMatchGroup(a,b,c-1,e)));
b+1<this.gridSize.x&&this.grid[c][b+1]&&(this.grid[c][b+1].piece===j&&
this.grid[c][b+1].isMatched)&&(f=f.concat(this.findMatchGroup(a,b+1,c,e)));
0<b&&this.grid[c][b-1]&&(this.grid[c][b-1].piece===j&&this.grid[c][b-1].isMatched)&&(f=f.concat(this.findMatchGroup(a,b-1,c,e)));
return f
},makeMove:function(){
for(var a=this.gridSize.y;
a--;
)for(var b=this.gridSize.x;
b--;
){
var c=this.grid[a][b].piece;
1<b&&this.grid[a][b-1].piece===c&&this.grid[a][b-2].piece===c&&(this.grid[a][b-2].isMatched=!0,this.grid[a][b-1].isMatched=!0,this.grid[a][b].isMatched=!0);
1<a&&this.grid[a-1][b].piece===
c&&this.grid[a-2][b].piece===c&&(this.grid[a-2][b].isMatched=!0,this.grid[a-1][b].isMatched=!0,this.grid[a][b].isMatched=!0)
}this.matchTimer=new ig.Timer;
this.checkIndex={
x:0,y:0
};
this.findMatch(0)
},startMakeMove:function(){
this.isFinishedChecking=!1;
this.matchCombo=0;
this.makeMove();
this.gameTimer.pause()
},switchCustomer:function(a){
var b=ig.game.getEntitiesByType(EntityCustomer)[0];
b.fadeOut();
ig.game.spawnEntity(EntityCustomer,b.pos.x,b.pos.y,{
customerIndex:a
})
},setAttackUser:function(){
var a=
ig.game.getEntitiesByType(EntityCustomer)[0];
a.wrongOrder();
this.happinessLevelOffset={
offset:a.settings.attack,timer:new ig.Timer,mult:-1,speed:a.settings.attack
};
ig.game.spawnEntity(EntityTextAttack,ig.system.width/2,this.happinessPos.y+this.happinessSize.y/2,{
text:-a.settings.attack,drawTimer:new ig.Timer(0.2),fontColor:"#f00",useLanguageFile:!1,fontSize:32
});
try{
createjs.Sound.play("attacked")
}catch(b){
this.soundAttacked.play()
}
},setAttack:function(a){
var b=ig.game.getEntitiesByType(EntityTextAttack);

0===b.length?ig.game.spawnEntity(EntityTextAttack,ig.system.width/2,this.happinessPos.y+this.happinessSize.y/2,{
text:a,drawTimer:new ig.Timer(0.2),fontColor:"#0c9",useLanguageFile:!1,fontSize:32
}):(b[0].bounceUp(),b[0].text+=a)
},killHappinessLevelOffset:function(){
ig.game.getEntitiesByType(EntityCustomer);
-1===this.happinessLevelOffset.mult&&ig.game.getEntitiesByType(EntityCustomer)[0].makeOrder();
this.happinessLevelOffset=null;
ig.game.getEntitiesByType(EntityTextAttack)[0].kill()
},setDrawOverlay:function(a){
this.doDrawOverlay=
a;
this.overlayTimer=new ig.Timer(0.25)
},updateCheckHappiness:function(){
if(0===this.happinessLevel){
this.gameTimer=null;
var a=ig.game.getEntitiesByType(EntityCustomer)[0];
if(a.currentAnim!==a.anims.fail){
this.zIndex=1E3;
a.setFailAnim();
try{
createjs.Sound.play("fail")
}catch(b){
this.soundFail.play()
}ig.game.sortEntitiesDeferred()
}
}else if(this.happinessLevel===this.happinessMaxLevel&&(a=ig.game.getEntitiesByType(EntityCustomer),!(1<a.length)))if(a=a[0],a.customerIndex===ig.game.customers.settings.length-
1&&null===a.serveTimer&&null===a.eatTimer){
if(a.currentAnim!==a.anims.clearStage){
this.gameTimer=null;
ig.music.volume=0.3;
this.zIndex=1E3;
this.winSpinTimer=new ig.Timer;
a.setClearAnim();
try{
createjs.Sound.play("thankyou")
}catch(c){
this.soundClear.play()
}ig.game.sortEntitiesDeferred()
}
}else null===a.serveTimer&&null===a.eatTimer&&(this.switchCustomer(a.customerIndex+1),this.happinessLevel=this.happinessLevelStart)
},drawHappiness:function(){
if(this.happinessLevelOffset){
var a=this.happinessLevelOffset.timer.delta()*
this.happinessLevelOffset.speed;
a>this.happinessLevelOffset.offset?(a=this.happinessLevelOffset.offset*this.happinessLevelOffset.mult,this.killHappinessLevelOffset()):(this.happinessLevelOffset.offset-=a,this.happinessLevelOffset.timer.set(0),a*=this.happinessLevelOffset.mult);
-a>this.happinessLevel?(this.happinessLevel=0,this.killHappinessLevelOffset()):a+this.happinessLevel>this.happinessMaxLevel?(this.happinessLevel=this.happinessMaxLevel,this.killHappinessLevelOffset()):this.happinessLevel+=a
}a=
this.happinessLevel===this.happinessMaxLevel?4:Math.floor(this.happinessLevel/(this.happinessMaxLevel/5));
ig.system.context.fillStyle=this.gradHappiness;
ig.system.context.fillRect(this.happinessPos.x,this.happinessPos.y,this.happinessLevel/this.happinessMaxLevel*this.happinessSize.x,this.happinessSize.y);
this.happinessImg.drawTile(8,206,a,33,32);
if(this.gameTimer)if("number"===typeof this.happinessEffectTimer){
if((4===a||0===a)&&5<this.gameTimer.delta()-this.happinessEffectTimer)this.happinessEffectTimer=
new ig.Timer
}else 4===a?(a=this.happinessEffectTimer.delta(),1.6<a?this.happinessEffectTimer=this.gameTimer.delta():this.happinessStar.drawTile(-25,160,Math.floor(5*a),this.happinessStarSize.x,this.happinessStarSize.y)):0===a?(a=this.happinessEffectTimer.delta(),1.2<a?this.happinessEffectTimer=this.gameTimer.delta():this.happinessSteam.drawTile(-5,160,Math.floor(5*a%3),this.happinessSteamSize.x,this.happinessSteamSize.y)):this.happinessEffectTimer=this.gameTimer.delta()
},drawOverlay:function(){
if(this.winSpinTimer&&
0.5>this.winSpinTimer.delta()){
var a=Math.ceil(255-510*this.winSpinTimer.delta()),b=1-this.winSpinTimer.delta();
ig.system.context.fillStyle="rgba("+a+","+a+","+a+","+b+")"
}else ig.system.context.fillStyle="rgba(0,0,0,0.5)";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height)
},drawWinSpin:function(){
this.winSpinTimer||(this.winSpinTimer=new ig.Timer);
var a=ig.system.context,b=ig.system.width,c=ig.system.width/2,e=ig.system.height/2,f=97,j=this.winSpinTimer.delta();
a.save();
a.translate(c,
e);
a.rotate(Math.PI/64*j);
a.translate(-c,-e);
a.beginPath();
for(a.moveTo(c,e);
0<f;
)1===f%4&&a.lineTo(c,e),a.lineTo(c+b*Math.cos(2*f*Math.PI/96),e+b*Math.sin(2*f*Math.PI/96)),f-=2;
a.closePath();
a.fillStyle="#ff8a00";
a.fill();
a.restore()
},printGrid:function(){
for(var a=0;
a<this.gridSize.y;
a++){
for(var b="",c=0;
c<this.gridSize.x;
c++)b+=null===this.grid[a][c]?"- ":this.grid[a][c].piece+" ";
console.log(b)
}
},update:function(){
this.parent();
this.updateCheckHappiness();
this.matchTimer&&0<this.matchTimer.delta()&&
0===this.dropCount&&(this.matchTimer=null,this.makeMove());
if(this.gameTimer&&0===this.gameTimer.pausedAt){
0.01>Math.random()&&ig.game.spawnEntity(EntitySushiSparkle,Math.floor(Math.random()*this.gridSize.x)*this.tileSize.x+this.gridPos.x,Math.floor(Math.random()*this.gridSize.y)*this.tileSize.y+this.gridPos.y);
var a=10*(this.gameTimer.delta()-this.gameTimerTime);
this.gameTimerTime=this.gameTimer.delta();
this.happinessLevel=0>this.happinessLevel-a?0:this.happinessLevel-a
}this.overlayTimer&&0<this.overlayTimer.delta()&&
(this.overlayTimer=null)
},draw:function(){
this.parent();
this.drawHappiness();
if(!this.gameTimer)if(0===this.happinessLevel){
var a=ig.game.getEntitiesByType(EntityCustomer)[0];
null===a.serveTimer&&null===a.eatTimer&&this.drawOverlay()
}else this.happinessLevel===this.happinessMaxLevel&&(a=ig.game.getEntitiesByType(EntityCustomer)[0],null===a.serveTimer&&null===a.eatTimer&&this.winSpinTimer&&(a=this.winSpinTimer.delta(),1>a&&(ig.system.context.globalAlpha=a),this.drawOverlay(),this.drawWinSpin(),ig.system.context.globalAlpha=
1))
}
})
});
ig.baked=!0;

ig.module("game.entities.count-down").requires("impact.entity").defines(function(){
EntityCountDown=ig.Entity.extend({
type:ig.Entity.TYPE.B,size:{
x:287,y:136
},animSheet:new ig.AnimationSheet("media/graphics/sprites/count-down.png",287,136),zIndex:1200,currentFrame:0,init:function(a,b,c){
"undefined"===typeof wm&&(a=(ig.system.width-this.size.x)/2,b=20,this.parent(a,b-100,c),this.addAnim("idle0",1,[0],!0),this.addAnim("idle1",1,[1],!0),this.addAnim("idle2",1,[2],!0),this.addAnim("idle3",1,[3],!0),this.currentAnim=
this.anims.idle0,this.drawTimer=new ig.Timer(1),this.tween({
pos:{
y:b
}
},0.5).start())
},draw:function(){
if("undefined"===typeof wm){
if(this.drawTimer){
var a=this.drawTimer.delta();
0<a?(3===this.currentFrame&&(ig.game.getEntitiesByType(EntityBrain)[0].startGame(),this.kill()),ig.system.context.globalAlpha=0,this.currentAnim=this.anims["idle"+ ++this.currentFrame],this.drawTimer.set(1),this.pos.y-=100,this.tween({
pos:{
y:this.pos.y+100
}
},0.5).start()):ig.system.context.globalAlpha=-0.5<a?-2*a:1+2*(a+0.5);

this.parent();
ig.system.context.globalAlpha=1
}
}else this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.customer").requires("impact.entity").defines(function(){
EntityCustomer=ig.Entity.extend({
zIndex:450,settings:{

},customerIndex:0,order:[],orderImg:new ig.Image("media/graphics/sprites/sushi-order.png"),orderLength:1,orderPlateImg:null,orderPlateImgSrc:new ig.Image("media/graphics/sprites/sushi-plate.png"),orderPlateImgTileSize:{
x:110,y:82
},orderLightImg:null,orderLightImgSrc:new ig.Image("media/graphics/sprites/light.png"),orderStarImg:new ig.Image("media/graphics/sprites/star.png"),
orderStarImgTileSize:{
x:149,y:83
},orderOffset:30,wrongOrderImg:new ig.Image("media/graphics/sprites/wrong-order.png"),serveOrder:[],servingOrder:null,soundWelcome:new ig.Sound("media/audio/welcome.*"),soundServe:new ig.Sound("media/audio/serve.*"),init:function(a,b,c){
this.parent(a,b,c);
"undefined"===typeof wm&&(this.settings=ig.game.customers.settings[this.customerIndex],this.anims.fade=new ig.Animation(this.settings.animSheetOrder,this.settings.animFade.duration,this.settings.animFade.frames),this.anims.order=
new ig.Animation(this.settings.animSheetOrder,this.settings.animOrder.duration,this.settings.animOrder.frames),this.anims.eatIdle=new ig.Animation(this.settings.animSheetEat,this.settings.animEatIdle.duration,this.settings.animEatIdle.frames,!0),this.anims.eat=new ig.Animation(this.settings.animSheetEat,this.settings.animEat.duration,this.settings.animEat.frames),this.settings.animSheetClear&&(this.anims.clearStage=new ig.Animation(this.settings.animSheetClear,this.settings.animClearStage.duration,
this.settings.animClearStage.frames)),this.anims.fail=new ig.Animation(this.settings.animSheetFail,this.settings.animFail.duration,this.settings.animFail.frames),this.fadeIn(),null===document.getElementById("orderPlateImg")?(this.orderPlateImg=document.createElement("img"),this.orderPlateImg.setAttribute("src",this.orderPlateImgSrc.path),this.orderPlateImg.setAttribute("style","display:none"),this.orderPlateImg.setAttribute("id","orderPlateImg"),document.body.appendChild(this.orderPlateImg)):this.orderPlateImg=
document.getElementById("orderPlateImg"),null===document.getElementById("orderLightImg")?(this.orderLightImg=document.createElement("img"),this.orderLightImg.setAttribute("src",this.orderLightImgSrc.path),this.orderLightImg.setAttribute("style","display:none"),this.orderLightImg.setAttribute("id","orderLightImg"),document.body.appendChild(this.orderLightImg)):this.orderLightImg=document.getElementById("orderLightImg"))
},makeOrder:function(){
this.serveTimer=null;
var a=ig.game.getEntitiesByType(EntityBrain)[0];

if(a.happinessLevel<a.happinessMaxLevel){
var b=this.orderLength-this.order.length;
if(a.gameTimer){
for(;
b--;
)this.order.push(Math.floor(Math.random()*a.pieces.length));
a.doDrawOverlay&&(a.gameTimer.unpause(),a.setDrawOverlay(!1));
this.makeOrderTime=a.gameTimer.delta()
}this.currentAnim=this.anims.order.rewind();
this.offset.x=this.settings.animOffsetOrder.x;
this.offset.y=this.settings.animOffsetOrder.y
}
},eatOrder:function(a){
"undefined"!==typeof a&&(this.serveOrder=a,this.currentAnim=this.anims.eatIdle,
this.offset.x=this.settings.animOffsetEat.x,this.offset.y=this.settings.animOffsetEat.y);
for(a=this.order.length;
a--;
){
for(var b=this.serveOrder.length;
b--;
)if(this.serveOrder[b]===this.order[a]){
this.servingOrder=this.serveOrder.splice(b,1);
this.order.splice(a,1);
this.setServeAnim();
return
}if(0===this.serveOrder.length&&null===this.eatTimer){
this.makeOrder();
break
}
}
},wrongOrder:function(){
this.currentAnim=this.anims.fail.rewind();
this.offset.x=this.settings.animOffsetFail.x;
this.offset.y=this.settings.animOffsetFail.y;

this.wrongOrderTimer=new ig.Timer(0.5)
},fadeIn:function(){
try{
createjs.Sound.play("welcome")
}catch(a){
this.soundWelcome.play()
}this.eatTimer=new ig.Timer(0.45);
this.currentAnim=this.anims.fade;
this.currentAnim.alpha=0;
this.offset.x=this.settings.animOffsetOrder.x-ig.system.width;
this.offset.y=this.settings.animOffsetOrder.y;
this.tween({
offset:{
x:this.settings.animOffsetOrder.x
},currentAnim:{
alpha:1
}
},0.45).start()
},fadeOut:function(){
this.killTimer=new ig.Timer(0.45);
this.currentAnim=this.anims.fade;

this.offset.x=this.settings.animOffsetOrder.x;
this.offset.y=this.settings.animOffsetOrder.y;
this.tween({
offset:{
x:this.settings.animOffsetOrder.x+ig.system.width
},currentAnim:{
alpha:0
}
},0.45).start()
},setClearAnim:function(){
this.zIndex=1100;
this.currentAnim=this.anims.clearStage;
this.offset.x=this.settings.animOffsetClear.x;
this.offset.y=this.settings.animOffsetClear.y;
this.tween({
pos:{
y:ig.system.height/2
}
},1).start();
ig.game.spawnEntity(EntityStageClear,this.pos.x-145,this.pos.y-15)
},setEatAnim:function(){
this.eatTimer=
new ig.Timer(1.8);
this.currentAnim=this.anims.eat.rewind();
this.offset.x=this.settings.animOffsetEat.x;
this.offset.y=this.settings.animOffsetEat.y;
0!==this.serveOrder.length&&this.eatOrder()
},setFailAnim:function(){
this.zIndex=1100;
this.currentAnim=this.anims.fail.rewind();
this.offset.x=this.settings.animOffsetFail.x;
this.offset.y=this.settings.animOffsetFail.y;
this.tween({
pos:{
y:ig.system.height/2
}
},1).start();
ig.game.spawnEntity(EntityStageFail,this.pos.x-168,this.pos.y-10)
},setServeAnim:function(){
this.serveTimer=
new ig.Timer;
try{
createjs.Sound.play("serve")
}catch(a){
this.soundServe.play()
}
},update:function(){
this.parent();
if(this.eatTimer&&0<this.eatTimer.delta()&&0===this.serveOrder.length)this.serveTimer=this.eatTimer=null,this.makeOrder();
else if(this.killTimer&&0<this.killTimer.delta())this.killTimer=null,this.kill();
else if(this.makeOrderTime){
var a=ig.game.getEntitiesByType(EntityBrain)[0];
a.gameTimer?6<a.gameTimer.delta()-this.makeOrderTime&&(this.makeOrderTime=null,this.order=[],a.setAttackUser()):
this.makeOrderTime=null
}
},draw:function(){
this.parent();
if(this.serveTimer){
var a=this.serveTimer.delta();
if(2<a)this.currentAnim!==this.anims.eat&&this.setEatAnim();
else if(1<a){
ig.system.context.globalAlpha=1.5>a?a-1:2-a;
var b=this.orderLightImgSrc.width*(a*a/2),c=this.orderLightImgSrc.height*(a*a/2);
ig.system.context.drawImage(this.orderLightImg,this.pos.x-b/2,this.pos.y-this.orderOffset+this.orderPlateImgSrc.height/4-c,b,c);
ig.system.context.globalAlpha=1;
this.orderStarImg.drawTile(this.pos.x-
this.orderStarImgTileSize.x/2,this.pos.y-this.orderOffset-this.orderStarImgTileSize.y/2,Math.floor(10*(a-1)),this.orderStarImgTileSize.x,this.orderStarImgTileSize.y)
}1>a?(ig.system.context.globalAlpha=a,b=1.5-a*a/2,ig.system.context.drawImage(this.orderPlateImg,this.servingOrder%2*this.orderPlateImgTileSize.x,Math.floor(this.servingOrder/2)*this.orderPlateImgTileSize.y,this.orderPlateImgTileSize.x,this.orderPlateImgTileSize.y,this.pos.x-this.orderPlateImgTileSize.x*b/2,this.pos.y-this.orderOffset+
100*(1-a),this.orderPlateImgTileSize.x*b,this.orderPlateImgTileSize.y*b),ig.system.context.globalAlpha=1):ig.system.context.drawImage(this.orderPlateImg,(2.3>a?this.servingOrder%2:1)*this.orderPlateImgTileSize.x,(2.3>a?Math.floor(this.servingOrder/2):4)*this.orderPlateImgTileSize.y,this.orderPlateImgTileSize.x,this.orderPlateImgTileSize.y,this.pos.x-0.3*this.orderPlateImgTileSize.x,this.pos.y-this.orderOffset,0.6*this.orderPlateImgTileSize.x,0.6*this.orderPlateImgTileSize.y)
}else this.currentAnim===
this.anims.fail?this.wrongOrderTimer&&(a=this.wrongOrderTimer.delta(),0<a?(this.wrongOrderTimer=null,this.makeOrder()):this.wrongOrderImg.drawTile(this.pos.x+60,this.pos.y-135,3+Math.floor(15*a%3),144,102)):this.currentAnim===this.anims.clearStage||this.currentAnim===this.anims.fadeOut||0<this.order.length&&this.orderImg.drawTile(this.pos.x+60,this.pos.y-135,this.order[0],144,102)
}
})
});
ig.baked=!0;

ig.module("game.entities.piece").requires("impact.entity").defines(function(){
EntityPiece=ig.Entity.extend({
type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/sushi-pieces.png",79,60),offset:{
x:9,y:2
},zIndex:500,posOffset:10,offsetToMouse:{
x:0,y:0
},isDragging:!1,isUpdated:!1,isMatched:!1,gridCoords:{
x:0,y:0
},effectImg:new ig.Image("media/graphics/sprites/sushi-effect.png"),effectImgSize:{
x:188,y:188
},fingerImg:new ig.Image("media/graphics/sprites/finger.png"),releaseSound:new ig.Sound("media/audio/release.*"),
init:function(a,b,c){
this.parent(a,b,c);
this.size.x-=2*this.posOffset;
this.size.y-=2*this.posOffset;
this.pos.x+=this.posOffset;
this.pos.y+=this.posOffset;
this.addAnim("idle",1,[this.piece],!0);
this.currentAnim=this.anims.idle
},clicked:function(){
var a=ig.game.getEntitiesByType(EntityBrain)[0];
a.gameTimer&&0===a.gameTimer.pausedAt&&(a.isFinishedChecking&&!a.doDrawOverlay)&&(this.offsetToMouse={
x:this.pos.x-ig.game.getEntitiesByType(EntityPointer)[0].pos.x,y:this.pos.y-ig.game.getEntitiesByType(EntityPointer)[0].pos.y
},
this.isDragging=!0,this.zIndex+=50,ig.game.sortEntitiesDeferred());
ig.game.getEntitiesByType(EntityCustomer)[0].makeOrderTime=null
},released:function(){
if(this.isDragging){
try{
createjs.Sound.play("release")
}catch(a){
this.releaseSound.play()
}this.isDragging=!1;
var b=ig.game.getEntitiesByType(EntityBrain)[0];
this.pos.x=this.gridCoords.x*b.tileSize.x+b.gridPos.x+this.posOffset;
this.pos.y=this.gridCoords.y*b.tileSize.y+b.gridPos.y+this.posOffset;
this.zIndex-=50;
this.isUpdated&&(this.isUpdated=!1,this.startTime=
null,b.startMakeMove())
}
},update:function(){
this.parent();
var a=ig.game.getEntitiesByType(EntityBrain)[0];
if(this.isDragging)if(!a.gameTimer||this.startTime&&5<a.gameTimer.delta()-this.startTime)this.released();
else{
var b=ig.game.getEntitiesByType(EntityPointer)[0].pos,c=this.offsetToMouse.x+b.x,b=this.offsetToMouse.y+b.y;
this.pos.x=c<a.gridPos.x?a.gridPos.x:c>a.gridPos.x+a.tileSize.x*(a.gridSize.x-1)+2*this.posOffset?a.gridPos.x+a.tileSize.x*(a.gridSize.x-1)+2*this.posOffset:c;
this.pos.y=b<a.gridPos.y?
a.gridPos.y:b>a.gridPos.y+a.tileSize.y*(a.gridSize.y-1)+2*this.posOffset?a.gridPos.y+a.tileSize.y*(a.gridSize.y-1)+2*this.posOffset:b;
a.checkTilePos(this);
this.isUpdated&&!this.startTime&&(this.startTime=a.gameTimer.delta())
}else this.doDrop&&a.matchTimer&&(c=a.matchTimer.delta(),0<c?this.isNewPiece=this.doDrop=!1:-0.1<c&&null===a.grid[this.gridCoords.y][this.gridCoords.x]&&(a.grid[this.gridCoords.y][this.gridCoords.x]=this,a=this.gridCoords.y*a.tileSize.y+a.gridPos.y+this.posOffset,this.tween({
pos:{
y:a
}
},
(a-this.pos.y)/(this.size.y+2*this.offset.y)/10,{
onComplete:function(){
ig.game.getEntitiesByType(EntityBrain)[0].dropCount-=1
}
}).start()))
},draw:function(){
var a=ig.game.getEntitiesByType(EntityBrain)[0],b;
if(this.isNewPiece&&a.matchTimer){
var c=a.matchTimer.delta();
if(-0.1<c)ig.system.context.globalAlpha=1+10*c;
else return
}else if(this.killTimer){
c=this.killTimer.delta();
if(0<c){
this.attackValue&&a.setAttack(this.attackValue);
this.killTimer=null;
this.kill();
return
}-0.5<c&&(this.doSparkle&&(this.doSparkle=
!1,ig.game.spawnEntity(EntitySparkle,this.pos.x+this.size.x/2,this.pos.y+this.size.y/2,{
dest:{
x:ig.system.width/2,y:a.happinessPos.y+a.happinessSize.y/2
}
})),ig.system.context.globalAlpha=2*-c,b=13+Math.floor(26*c))
}else if(a.doDrawOverlay||a.overlayTimer)ig.system.context.globalAlpha=a.overlayTimer?a.doDrawOverlay?0.5-2*a.overlayTimer.delta():1+2*a.overlayTimer.delta():0.5;
this.parent();
b&&this.effectImg.drawTile(this.pos.x-(this.effectImgSize.x-this.size.x)/2,this.pos.y-(this.effectImgSize.y-this.size.y)/
2,b,this.effectImgSize.x,this.effectImgSize.y);
ig.system.context.globalAlpha=1;
this.isDragging&&this.startTime&&(c=a.gameTimer.delta()-this.startTime,2<c&&(a=this.pos.y,b=ig.system.context.createLinearGradient(0,a,0,a+9),b.addColorStop(0,"#cdf0a0"),b.addColorStop(1,"#70b11c"),ig.system.context.fillStyle=b,ig.system.context.fillRect(this.pos.x+5,a,20*(5-c),9),this.fingerImg.draw(this.pos.x,a-45)))
}
})
});
ig.baked=!0;

ig.module("game.entities.text").requires("impact.entity").defines(function(){
EntityText=ig.Entity.extend({
text:"",size:{
x:32,y:32
},_wmDrawBox:!0,_wmBoxColor:"rgba(255, 255, 255, 0.5)",zIndex:1E4,init:function(a,b,c){
this.parent(a,b,c);
"undefined"==typeof wm&&c&&(this.name=c.name,this.useLanguageFile=c.useLanguageFile,this.languageFileSectionName=c.languageFileSectionName,this.text=eval(this.useLanguageFile)?ig.game.language.selected[this.languageFileSectionName][c.text]:c.text,this.fontSize=c.fontSize,
this.fontSize||(this.fontSize="24"),this.fontStyle=c.fontStyle,this.fontStyle||(this.fontStyle="Arial"),this.fontWeight=c.fontWeight,this.fontWeight||(this.fontWeight="bold"),this.fontColor=c.fontColor,this.fontColor||(this.fontColor="#fff"),this.backgroundBorderColor=c.backgroundBorderColor,this.backgroundColor=c.backgroundColor,this.backgroundHeight=c.backgroundHeight)
},draw:function(){
this.parent();
this.backgroundBorderColor&&(ig.system.context.fillStyle=this.backgroundBorderColor,ig.system.context.fillRect(0,
this.pos.y-this.size.y+10-5,ig.system.width,this.backgroundHeight+10));
this.backgroundColor&&(ig.system.context.fillStyle=this.backgroundColor,ig.system.context.fillRect(0,this.pos.y-this.size.y+10,ig.system.width,this.backgroundHeight));
"undefined"==typeof wm&&(ig.system.context.fillStyle=this.fontColor,ig.system.context.font=this.fontWeight+" "+this.fontSize+"px "+this.fontStyle,ig.system.context.fillText(this.text,this.pos.x-ig.system.context.measureText(this.text).width/2,this.pos.y+this.size.y))
}
})
});

ig.baked=!0;

ig.module("game.entities.text-combo").requires("game.entities.text").defines(function(){
EntityTextCombo=EntityText.extend({
zIndex:800,drawTimer:null,time:0,fontColors:["#F00","#FF0","#0F6","#03F","#60F"],colorIndex:0,soundMatch:new ig.Sound("media/audio/match.*"),soundCombo:new ig.Sound("media/audio/combo.*"),init:function(a,b,c){
this.parent(a,b,c);
this.pos.y-=7*(this.fontSize/5);
this.time=ig.game.getEntitiesByType(EntityBrain)[0].comboTimer.delta()
},bounceUp:function(){
var a=ig.game.getEntitiesByType(EntityTextAttack)[0];
ig.game.spawnEntity(EntitySparkle,
this.pos.x,this.pos.y+this.size.y-this.fontSize/2,{
dest:{
x:a.pos.x,y:a.pos.y+a.size.y-a.fontSize/2
}
});
this.tween({
pos:{
y:this.pos.y-26
}
},0.18).start();
try{
createjs.Sound.play("combo")
}catch(b){
this.soundCombo.play()
}
},bounceDown:function(){
this.tween({
pos:{
y:this.pos.y+26
}
},0.18).start()
},update:function(){
this.parent();
this.killTimer&&(0<this.killTimer.delta()?0===this.tweens.length&&(this.killTimer=null,this.kill()):-0.18<this.killTimer.delta()?0===this.tweens.length&&(this.bounceDown(),ig.game.getEntitiesByType(EntityTextAttack)[0].text+=
ig.game.getEntitiesByType(EntityBrain)[0].attack/4):-0.36<this.killTimer.delta()&&0===this.tweens.length&&(this.bounceUp(),ig.game.getEntitiesByType(EntityTextAttack)[0].bounceUp(),this.zIndex=1E3,ig.game.sortEntitiesDeferred()))
},draw:function(){
if(this.drawTimer){
var a=this.drawTimer.delta();
if(0<a){
try{
createjs.Sound.play("match")
}catch(b){
this.soundMatch.play()
}this.drawTimer=null
}else if(-0.5<a)ig.system.context.globalAlpha=1+2*a;
else return
}a=ig.game.getEntitiesByType(EntityBrain)[0];
a.comboTimer&&
0.05<a.comboTimer.delta()-this.time&&(this.time=a.comboTimer.delta(),this.colorIndex=++this.colorIndex===this.fontColors.length?0:this.colorIndex,this.fontColor=this.fontColors[this.colorIndex]);
ig.system.context.font=this.fontWeight+" "+this.fontSize+"px "+this.fontStyle;
ig.system.context.lineWidth=5;
ig.system.context.strokeStyle="#FFF";
ig.system.context.strokeText(this.text,this.pos.x-ig.system.context.measureText(this.text).width/2,this.pos.y+this.size.y);
this.parent();
ig.system.context.lineWidth=
2;
ig.system.context.strokeStyle="#000";
ig.system.context.strokeText(this.text,this.pos.x-ig.system.context.measureText(this.text).width/2,this.pos.y+this.size.y);
ig.system.context.globalAlpha=1;
0===window.location.search.substring(window.location.search.search("test")+5).search("true")&&(ig.system.context.strokeStyle="#F00",ig.system.context.strokeRect(this.pos.x,this.pos.y,this.size.x,this.size.y))
}
})
});
ig.baked=!0;

ig.module("game.entities.text-attack").requires("game.entities.text").defines(function(){
EntityTextAttack=EntityText.extend({
zIndex:800,drawTimer:null,init:function(a,b,c){
this.parent(a,b,c);
this.pos.y-=24-(this.fontSize-24)/2;
this.bounceUp()
},bounceUp:function(){
this.tween({
pos:{
y:this.pos.y-20
}
},0.18).start();
this.bounceTimer=new ig.Timer(0.18)
},bounceDown:function(){
this.tween({
pos:{
y:this.pos.y+20
}
},0.16).start()
},setAttack:function(){
var a=ig.game.getEntitiesByType(EntityBrain)[0];
a.happinessLevelOffset=
{
offset:this.text,timer:new ig.Timer,mult:1,speed:this.text
};
ig.game.getEntitiesByType(EntityCustomer)[0].eatOrder(a.serveOrder);
a.serveOrder=[];
a.comboTimer=null
},update:function(){
this.parent();
this.attackTimer&&0<this.attackTimer.delta()&&(this.attackTimer=null,this.setAttack());
this.bounceTimer&&0<this.bounceTimer.delta()&&(this.bounceTimer=null,this.bounceDown())
},draw:function(){
if(this.drawTimer){
var a=this.drawTimer.delta();
if(0<a)this.drawTimer=null;
else if(-0.2<a)ig.system.context.globalAlpha=
1+5*a;
else return
}this.parent();
ig.system.context.strokeStyle="#000";
ig.system.context.strokeText(this.text,this.pos.x-ig.system.context.measureText(this.text).width/2,this.pos.y+this.size.y);
ig.system.context.globalAlpha=1
}
})
});
ig.baked=!0;

ig.module("game.entities.sparkle").requires("impact.entity").defines(function(){
EntitySparkle=ig.Entity.extend({
offset:{
x:25,y:25
},animSheet:new ig.AnimationSheet("media/graphics/sprites/sparkle.png",51,51),zIndex:1200,init:function(a,b,c){
this.parent(a,b,c);
this.addAnim("idle",0.05,[0,1,2,3,4,5]);
this.currentAnim=this.anims.idle;
this.killTimer=new ig.Timer(0.5);
this.tween({
pos:{
x:this.dest.x
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseIn
}).start();
this.tween({
pos:{
y:this.dest.y
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseInOut
}).start()
},
update:function(){
this.parent();
this.killTimer&&0<this.killTimer.delta()&&(this.killTimer=null,this.kill())
}
})
});
ig.baked=!0;

ig.module("game.entities.sushi-sparkle").requires("impact.entity").defines(function(){
EntitySushiSparkle=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/sushi-sparkle.png",74,57),zIndex:1200,init:function(a,b,c){
this.parent(a,b,c);
this.addAnim("idle",0.08,[0,1,2,3,4,5,6,7,8,9,10,11,12]);
this.currentAnim=this.anims.idle;
this.killTimer=new ig.Timer(0.8)
},update:function(){
this.parent();
this.killTimer&&0<this.killTimer.delta()&&(this.killTimer=null,this.kill())
}
})
});

ig.baked=!0;

ig.module("game.entities.stage-clear").requires("impact.entity").defines(function(){
EntityStageClear=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/stage-clear.png",291,104),zIndex:1200,init:function(a,b,c){
this.parent(a,b,c);
this.addAnim("idle",0.2,[0,1,2,3]);
this.currentAnim=this.anims.idle;
this.spawnTimer=new ig.Timer(1);
ig.game.spawnEntity(EntityButtonAgain,0,463);
ig.game.spawnEntity(EntityButtonHome,0,463)
},draw:function(){
if(this.spawnTimer){
var a=this.spawnTimer.delta();
this.pos.y=
ig.game.getEntitiesByType(EntityCustomer)[0].pos.y-15;
0<a?this.spawnTimer=null:-0.5<a||(ig.system.context.globalAlpha=1+2*a);
this.parent();
ig.system.context.globalAlpha=1
}else this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.stage-fail").requires("impact.entity").defines(function(){
EntityStageFail=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/stage-fail.png",337,93),zIndex:1200,init:function(a,b,c){
this.parent(a,b,c);
this.addAnim("idle",0.2,[0,1,0,2,0]);
this.currentAnim=this.anims.idle;
this.spawnTimer=new ig.Timer(1);
ig.game.spawnEntity(EntityButtonAgain,0,413);
ig.game.spawnEntity(EntityButtonHome,0,413)
},draw:function(){
if(this.spawnTimer){
var a=this.spawnTimer.delta();

this.pos.y=ig.game.getEntitiesByType(EntityCustomer)[0].pos.y-10;
0<a?this.spawnTimer=null:-0.5<a||(ig.system.context.globalAlpha=1+2*a);
this.parent();
ig.system.context.globalAlpha=1
}else this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.button-again").requires("impact.entity").defines(function(){
EntityButtonAgain=ig.Entity.extend({
type:ig.Entity.TYPE.B,size:{
x:167,y:59
},animSheet:new ig.AnimationSheet("media/graphics/sprites/btn_again.png",171,65),isClicked:!1,isClickedTimerDuration:0.15,alphaFade:0.5,zIndex:1200,init:function(a,b,c){
"undefined"===typeof wm?(this.parent(0===a?264:a-this.size.x/2,0===b?563:ig.system.height-this.size.y,c),this.addAnim("idle",1,[0],!0),this.currentAnim=this.anims.idle,0!==b&&
this.tween({
pos:{
y:b
}
},0.9,{
easing:ig.Tween.Easing.Elastic.EaseOut
}).start()):this.parent(a,b,c)
},clicked:function(){
this.isClicked||(this.currentAnim.alpha=this.alphaFade,this.clickedTimer=new ig.Timer(this.isClickedTimerDuration),this.isClicked=!0)
},draw:function(){
this.parent();
this.clickedTimer&&0<this.clickedTimer.delta()&&(ig.game.restartGame(),this.clickedTimer=null)
}
})
});
ig.baked=!0;

ig.module("game.entities.button-home").requires("impact.entity").defines(function(){
EntityButtonHome=ig.Entity.extend({
type:ig.Entity.TYPE.B,size:{
x:167,y:59
},animSheet:new ig.AnimationSheet("media/graphics/sprites/btn_home.png",171,65),isClicked:!1,isClickedTimerDuration:0.15,alphaFade:0.5,zIndex:1200,init:function(a,b,c){
"undefined"===typeof wm?(this.parent(0===a?54:a-this.size.x/2,0===b?563:ig.system.height-this.size.y,c),this.addAnim("idle",1,[0],!0),this.currentAnim=this.anims.idle,0!==b&&this.tween({
pos:{
y:b
}
},
0.9,{
easing:ig.Tween.Easing.Elastic.EaseOut
}).start()):this.parent(a,b,c)
},clicked:function(){
this.isClicked||(this.currentAnim.alpha=this.alphaFade,this.clickedTimer=new ig.Timer(this.isClickedTimerDuration),this.isClicked=!0)
},draw:function(){
this.parent();
if(this.clickedTimer&&0<this.clickedTimer.delta()){
for(var a=ig.game.director.levels.length;
a--;
)if(ig.game.director.levels[a]===LevelHome){
ig.game.director.loadLevel(a);
break
}this.clickedTimer=null
}
}
})
});
ig.baked=!0;

ig.module("game.entities.button-back").requires("impact.entity").defines(function(){
EntityButtonBack=ig.Entity.extend({
type:ig.Entity.TYPE.B,size:{
x:167,y:59
},animSheet:new ig.AnimationSheet("media/graphics/sprites/btn_back.png",171,65),isClicked:!1,isClickedTimerDuration:0.15,alphaFade:0.5,zIndex:1200,init:function(a,b,c){
"undefined"===typeof wm?(this.parent(0===a?54:a-this.size.x/2,0===b?563:ig.system.height-this.size.y,c),this.addAnim("idle",1,[0],!0),this.currentAnim=this.anims.idle,0!==b&&this.tween({
pos:{
y:b
}
},
0.9,{
easing:ig.Tween.Easing.Elastic.EaseOut
}).start()):this.parent(a,b,c)
},clicked:function(){
this.isClicked||(this.currentAnim.alpha=this.alphaFade,this.clickedTimer=new ig.Timer(this.isClickedTimerDuration),this.isClicked=!0)
},draw:function(){
this.parent();
this.clickedTimer&&0<this.clickedTimer.delta()&&("function"===typeof this.clickedAction?this.clickedAction():ig.game.director.previousLevel(),this.clickedTimer=null)
}
})
});
ig.baked=!0;

ig.module("game.entities.button-start").requires("impact.entity").defines(function(){
EntityButtonStart=ig.Entity.extend({
type:ig.Entity.TYPE.B,size:{
x:230,y:49
},animSheet:new ig.AnimationSheet("media/graphics/sprites/btn_start.png",230,49),isClicked:!1,isClickedTimerDuration:0.15,alphaFade:0.5,init:function(a,b,c){
this.parent(a,b,c);
this.addAnim("idle",1,[0],!0);
this.currentAnim=this.anims.idle;
"undefined"==typeof wm&&this.tween({
pos:{
x:124,y:334
}
},0.9,{
easing:ig.Tween.Easing.Elastic.EaseOut
}).start()
},
clicked:function(){
this.isClicked||(this.currentAnim.alpha=this.alphaFade,this.clickedTimer=new ig.Timer(this.isClickedTimerDuration),this.isClicked=!0)
},draw:function(){
this.parent();
if(this.clickedTimer&&0<this.clickedTimer.delta()){
for(var a=ig.game.director.levels.length;
a--;
)if(ig.game.director.levels[a]===LevelGame){
ig.game.director.loadLevel(a);
break
}this.clickedTimer=null
}
}
})
});
ig.baked=!0;

ig.module("game.entities.button-tutorial").requires("impact.entity").defines(function(){
EntityButtonTutorial=ig.Entity.extend({
type:ig.Entity.TYPE.B,size:{
x:230,y:49
},animSheet:new ig.AnimationSheet("media/graphics/sprites/btn_tutorial.png",230,49),isClicked:!1,isClickedTimerDuration:0.15,alphaFade:0.5,init:function(a,b,c){
this.parent(a,b,c);
this.addAnim("idle",1,[0],!0);
this.currentAnim=this.anims.idle;
"undefined"==typeof wm&&this.tween({
pos:{
x:124,y:406
}
},0.9,{
easing:ig.Tween.Easing.Elastic.EaseOut
}).start()
},
clicked:function(){
this.isClicked||(this.currentAnim.alpha=this.alphaFade,this.clickedTimer=new ig.Timer(this.isClickedTimerDuration),this.isClicked=!0)
},draw:function(){
this.parent();
if(this.clickedTimer&&0<this.clickedTimer.delta()){
for(var a=ig.game.director.levels.length;
a--;
)if(ig.game.director.levels[a]===LevelTutorial){
ig.game.director.loadLevel(a);
break
}this.clickedTimer=null
}
}
})
});
ig.baked=!0;

ig.module("game.entities.button-more-games").requires("impact.entity").defines(function(){
EntityButtonMoreGames=ig.Entity.extend({
gravityFactor:0,logo:new ig.AnimationSheet("media/graphics/sprites/btn_more_games.png",230,49),size:{
x:230,y:49
},zIndex:750,fixedPosX:124,fixedPosY:478,init:function(a,b,c){
this.parent(a,b,c);
this.anims.idle=new ig.Animation(this.logo,0,[0],!0);
this.currentAnim=this.anims.idle;
"undefined"==typeof wm&&(_SETTINGS.MoreGames.Enabled?("undefined"==typeof wm&&this.tween({
pos:{
x:124,
y:478
}
},0.9,{
easing:ig.Tween.Easing.Elastic.EaseOut
}).start(),c?(console.log("settings found ... using that div layer name"),a=c.div_layer_name):a="more-games",console.log("div_layer_name:",a),this.checkClickableLayer(a,_SETTINGS.MoreGames.Link,!0)):this.kill())
},doesClickableLayerExist:function(a){
for(k in dynamicClickableEntityDivs)if(k==a)return console.log("clickable layer already exists ..."),!0;
console.log("doesnt exist yet ...");
return!1
},checkClickableLayer:function(a,b,c){
"undefined"==typeof wm&&
(this.doesClickableLayerExist(a)?(ig.game.showOverlay([a]),$("#"+a).find("[href]").attr("href",b)):this.createClickableOutboundLayer(a,b,"media/graphics/misc/invisible.png",c))
},createClickableOutboundLayer:function(a,b,c,e){
var f=ig.$new("div");
f.id=a;
document.body.appendChild(f);
$("#"+f.id).css("float","left");
$("#"+f.id).css("position","absolute");
if(ig.ua.mobile){
var j=window.innerHeight/mobileHeight,l=window.innerWidth/mobileWidth;
$("#"+f.id).css("left",this.fixedPosX*l);
$("#"+f.id).css("top",
this.fixedPosY*j);
$("#"+f.id).css("width",this.size.x*l);
$("#"+f.id).css("height",this.size.y*j)
}else j=document.getElementById("game").offsetLeft,l=document.getElementById("game").offsetTop,$("#"+f.id).css("left",j+this.fixedPosX*multiplier),$("#"+f.id).css("top",l+this.fixedPosY*multiplier),$("#"+f.id).css("width",this.size.x*multiplier),$("#"+f.id).css("height",this.size.y*multiplier);
e?$("#"+f.id).html("<a target='_blank' href='"+b+"'><img style='width:100%;
height:100%' src='"+c+"'></a>"):$("#"+
f.id).html("<a href='"+b+"'><img style='width:100%;
height:100%' src='"+c+"'></a>");
dynamicClickableEntityDivs[a]={

};
dynamicClickableEntityDivs[a].width=this.size.x*multiplier;
dynamicClickableEntityDivs[a].height=this.size.y*multiplier;
dynamicClickableEntityDivs[a].entity_pos_x=this.fixedPosX;
dynamicClickableEntityDivs[a].entity_pos_y=this.fixedPosY
}
})
});
ig.baked=!0;

ig.module("game.entities.button-pause").requires("impact.entity").defines(function(){
EntityButtonPause=ig.Entity.extend({
type:ig.Entity.TYPE.B,size:{
x:42,y:42
},animSheet:new ig.AnimationSheet("media/graphics/sprites/btn_pause.png",43,44),isClicked:!1,isClickedTimerDuration:0.15,alphaFade:0.5,init:function(a,b,c){
this.parent(a,b,c);
this.addAnim("idle",1,[0],!0);
this.currentAnim=this.anims.idle
},clicked:function(){
this.isClicked||(this.currentAnim.alpha=this.alphaFade,this.clickedTimer=new ig.Timer(this.isClickedTimerDuration),
this.isClicked=!0)
},draw:function(){
this.parent();
if(this.clickedTimer&&0<this.clickedTimer.delta()){
var a=ig.game.getEntitiesByType(EntityBrain);
0<a.length&&a[0].pauseGame();
this.clickedTimer=null;
this.isClicked=!1;
this.currentAnim.alpha=1
}
}
})
});
ig.baked=!0;

ig.module("game.entities.pause-menu").requires("impact.entity").defines(function(){
EntityPauseMenu=ig.Entity.extend({
size:{
x:363,y:405
},animSheet:new ig.AnimationSheet("media/graphics/sprites/pause_menu.png",363,405),zIndex:1150,init:function(a,b,c){
"undefined"===typeof wm?(a=(ig.system.width-this.size.x)/2,b=(ig.system.height-this.size.y)/2,this.parent(a,b-ig.system.height,c),this.addAnim("idle",1,[0],!0),this.currentAnim=this.anims.idle,0!==b&&this.tween({
pos:{
y:b
}
},0.8,{
easing:ig.Tween.Easing.Elastic.EaseOut
}).start(),
a=ig.system.width/2,b+=135,ig.game.spawnEntity(EntityButtonAgain,a,b),b+=80,ig.game.spawnEntity(EntityButtonHome,a,b),ig.game.spawnEntity(EntityButtonBack,a,b+80,{
clickedAction:function(){
var a=ig.game.getEntitiesByType(EntityBrain);
0<a.length&&a[0].unpauseGame()
}
}),this.fadeInTimer=new ig.Timer(0.5),ig.game.sortEntitiesDeferred()):this.parent(a,b,c)
},kill:function(){
ig.game.getEntitiesByType(EntityButtonAgain)[0].kill();
ig.game.getEntitiesByType(EntityButtonHome)[0].kill();
ig.game.getEntitiesByType(EntityButtonBack)[0].kill();

this.parent()
},draw:function(){
if(this.fadeInTimer){
var a=this.fadeInTimer.delta();
0<a&&(this.fadeInTimer=null,a=0);
ig.system.context.fillStyle="rgba(0,0,0,"+(0.5+a)+")"
}else ig.system.context.fillStyle="rgba(0,0,0,0.5)";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
this.parent()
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

ig.module("game.entities.title").requires("impact.entity").defines(function(){
EntityTitle=ig.Entity.extend({
type:ig.Entity.TYPE.B,size:{
x:474,y:270
},animSheet:new ig.AnimationSheet("media/graphics/sprites/title-chef.png",474,270),init:function(a,b,c){
this.parent(a,b,c);
this.addAnim("idle",1,[0],!0);
this.currentAnim=this.anims.idle;
"undefined"==typeof wm&&this.tween({
pos:{
x:3,y:24
}
},0.9,{
easing:ig.Tween.Easing.Elastic.EaseOut
}).start()
}
})
});
ig.baked=!0;

ig.module("game.levels.home").requires("impact.image","game.entities.branding-logo-placeholder","game.entities.button-start","game.entities.button-tutorial","game.entities.title","game.entities.button-more-games","game.entities.pointer-selector").defines(function(){
LevelHome={
entities:[{
type:"EntityBrandingLogoPlaceholder",x:208,y:566,settings:{
centralize:"true",div_layer_name:"logo_branding_mainmenu"
}
},{
type:"EntityButtonStart",x:124,y:-180
},{
type:"EntityButtonTutorial",x:124,y:-100
},{
type:"EntityTitle",
x:2,y:28
},{
type:"EntityButtonMoreGames",x:124,y:-200,settings:{
div_layer_name:"layer_more_games"
}
},{
type:"EntityPointerSelector",x:504,y:180
}],layer:[{
name:"BG",width:60,height:80,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/background.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:8,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,
60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,
194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,
319,320,321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420],[421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,
444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540],[541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,
569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660],[661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690,691,692,693,
694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,
819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,
944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,
1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,
1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200],[1201,1202,1203,1204,1205,1206,1207,1208,1209,1210,1211,1212,1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,
1255,1256,1257,1258,1259,1260],[1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320],[1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,
1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380],[1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440],[1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,
1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500],[1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,
1555,1556,1557,1558,1559,1560],[1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620],[1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,
1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680],[1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740],[1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,
1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800],[1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,
1855,1856,1857,1858,1859,1860],[1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920],[1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,
1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980],[1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2E3,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040],[2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,
2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100],[2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,
2155,2156,2157,2158,2159,2160],[2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220],[2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,
2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280],[2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300,2301,2302,2303,2304,2305,2306,2307,2308,2309,2310,2311,2312,2313,2314,2315,2316,2317,2318,2319,2320,2321,2322,2323,2324,2325,2326,2327,2328,2329,2330,2331,2332,2333,2334,2335,2336,2337,2338,2339,2340],[2341,2342,2343,2344,2345,2346,2347,2348,2349,2350,2351,2352,2353,2354,
2355,2356,2357,2358,2359,2360,2361,2362,2363,2364,2365,2366,2367,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383,2384,2385,2386,2387,2388,2389,2390,2391,2392,2393,2394,2395,2396,2397,2398,2399,2400],[2401,2402,2403,2404,2405,2406,2407,2408,2409,2410,2411,2412,2413,2414,2415,2416,2417,2418,2419,2420,2421,2422,2423,2424,2425,2426,2427,2428,2429,2430,2431,2432,2433,2434,2435,2436,2437,2438,2439,2440,2441,2442,2443,2444,2445,2446,2447,2448,2449,2450,2451,2452,2453,2454,
2455,2456,2457,2458,2459,2460],[2461,2462,2463,2464,2465,2466,2467,2468,2469,2470,2471,2472,2473,2474,2475,2476,2477,2478,2479,2480,2481,2482,2483,2484,2485,2486,2487,2488,2489,2490,2491,2492,2493,2494,2495,2496,2497,2498,2499,2500,2501,2502,2503,2504,2505,2506,2507,2508,2509,2510,2511,2512,2513,2514,2515,2516,2517,2518,2519,2520],[2521,2522,2523,2524,2525,2526,2527,2528,2529,2530,2531,2532,2533,2534,2535,2536,2537,2538,2539,2540,2541,2542,2543,2544,2545,2546,2547,2548,2549,2550,2551,2552,2553,2554,
2555,2556,2557,2558,2559,2560,2561,2562,2563,2564,2565,2566,2567,2568,2569,2570,2571,2572,2573,2574,2575,2576,2577,2578,2579,2580],[2581,2582,2583,2584,2585,2586,2587,2588,2589,2590,2591,2592,2593,2594,2595,2596,2597,2598,2599,2600,2601,2602,2603,2604,2605,2606,2607,2608,2609,2610,2611,2612,2613,2614,2615,2616,2617,2618,2619,2620,2621,2622,2623,2624,2625,2626,2627,2628,2629,2630,2631,2632,2633,2634,2635,2636,2637,2638,2639,2640],[2641,2642,2643,2644,2645,2646,2647,2648,2649,2650,2651,2652,2653,2654,
2655,2656,2657,2658,2659,2660,2661,2662,2663,2664,2665,2666,2667,2668,2669,2670,2671,2672,2673,2674,2675,2676,2677,2678,2679,2680,2681,2682,2683,2684,2685,2686,2687,2688,2689,2690,2691,2692,2693,2694,2695,2696,2697,2698,2699,2700],[2701,2702,2703,2704,2705,2706,2707,2708,2709,2710,2711,2712,2713,2714,2715,2716,2717,2718,2719,2720,2721,2722,2723,2724,2725,2726,2727,2728,2729,2730,2731,2732,2733,2734,2735,2736,2737,2738,2739,2740,2741,2742,2743,2744,2745,2746,2747,2748,2749,2750,2751,2752,2753,2754,
2755,2756,2757,2758,2759,2760],[2761,2762,2763,2764,2765,2766,2767,2768,2769,2770,2771,2772,2773,2774,2775,2776,2777,2778,2779,2780,2781,2782,2783,2784,2785,2786,2787,2788,2789,2790,2791,2792,2793,2794,2795,2796,2797,2798,2799,2800,2801,2802,2803,2804,2805,2806,2807,2808,2809,2810,2811,2812,2813,2814,2815,2816,2817,2818,2819,2820],[2821,2822,2823,2824,2825,2826,2827,2828,2829,2830,2831,2832,2833,2834,2835,2836,2837,2838,2839,2840,2841,2842,2843,2844,2845,2846,2847,2848,2849,2850,2851,2852,2853,2854,
2855,2856,2857,2858,2859,2860,2861,2862,2863,2864,2865,2866,2867,2868,2869,2870,2871,2872,2873,2874,2875,2876,2877,2878,2879,2880],[2881,2882,2883,2884,2885,2886,2887,2888,2889,2890,2891,2892,2893,2894,2895,2896,2897,2898,2899,2900,2901,2902,2903,2904,2905,2906,2907,2908,2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940],[2941,2942,2943,2944,2945,2946,2947,2948,2949,2950,2951,2952,2953,2954,
2955,2956,2957,2958,2959,2960,2961,2962,2963,2964,2965,2966,2967,2968,2969,2970,2971,2972,2973,2974,2975,2976,2977,2978,2979,2980,2981,2982,2983,2984,2985,2986,2987,2988,2989,2990,2991,2992,2993,2994,2995,2996,2997,2998,2999,3E3],[3001,3002,3003,3004,3005,3006,3007,3008,3009,3010,3011,3012,3013,3014,3015,3016,3017,3018,3019,3020,3021,3022,3023,3024,3025,3026,3027,3028,3029,3030,3031,3032,3033,3034,3035,3036,3037,3038,3039,3040,3041,3042,3043,3044,3045,3046,3047,3048,3049,3050,3051,3052,3053,3054,
3055,3056,3057,3058,3059,3060],[3061,3062,3063,3064,3065,3066,3067,3068,3069,3070,3071,3072,3073,3074,3075,3076,3077,3078,3079,3080,3081,3082,3083,3084,3085,3086,3087,3088,3089,3090,3091,3092,3093,3094,3095,3096,3097,3098,3099,3100,3101,3102,3103,3104,3105,3106,3107,3108,3109,3110,3111,3112,3113,3114,3115,3116,3117,3118,3119,3120],[3121,3122,3123,3124,3125,3126,3127,3128,3129,3130,3131,3132,3133,3134,3135,3136,3137,3138,3139,3140,3141,3142,3143,3144,3145,3146,3147,3148,3149,3150,3151,3152,3153,3154,
3155,3156,3157,3158,3159,3160,3161,3162,3163,3164,3165,3166,3167,3168,3169,3170,3171,3172,3173,3174,3175,3176,3177,3178,3179,3180],[3181,3182,3183,3184,3185,3186,3187,3188,3189,3190,3191,3192,3193,3194,3195,3196,3197,3198,3199,3200,3201,3202,3203,3204,3205,3206,3207,3208,3209,3210,3211,3212,3213,3214,3215,3216,3217,3218,3219,3220,3221,3222,3223,3224,3225,3226,3227,3228,3229,3230,3231,3232,3233,3234,3235,3236,3237,3238,3239,3240],[3241,3242,3243,3244,3245,3246,3247,3248,3249,3250,3251,3252,3253,3254,
3255,3256,3257,3258,3259,3260,3261,3262,3263,3264,3265,3266,3267,3268,3269,3270,3271,3272,3273,3274,3275,3276,3277,3278,3279,3280,3281,3282,3283,3284,3285,3286,3287,3288,3289,3290,3291,3292,3293,3294,3295,3296,3297,3298,3299,3300],[3301,3302,3303,3304,3305,3306,3307,3308,3309,3310,3311,3312,3313,3314,3315,3316,3317,3318,3319,3320,3321,3322,3323,3324,3325,3326,3327,3328,3329,3330,3331,3332,3333,3334,3335,3336,3337,3338,3339,3340,3341,3342,3343,3344,3345,3346,3347,3348,3349,3350,3351,3352,3353,3354,
3355,3356,3357,3358,3359,3360],[3361,3362,3363,3364,3365,3366,3367,3368,3369,3370,3371,3372,3373,3374,3375,3376,3377,3378,3379,3380,3381,3382,3383,3384,3385,3386,3387,3388,3389,3390,3391,3392,3393,3394,3395,3396,3397,3398,3399,3400,3401,3402,3403,3404,3405,3406,3407,3408,3409,3410,3411,3412,3413,3414,3415,3416,3417,3418,3419,3420],[3421,3422,3423,3424,3425,3426,3427,3428,3429,3430,3431,3432,3433,3434,3435,3436,3437,3438,3439,3440,3441,3442,3443,3444,3445,3446,3447,3448,3449,3450,3451,3452,3453,3454,
3455,3456,3457,3458,3459,3460,3461,3462,3463,3464,3465,3466,3467,3468,3469,3470,3471,3472,3473,3474,3475,3476,3477,3478,3479,3480],[3481,3482,3483,3484,3485,3486,3487,3488,3489,3490,3491,3492,3493,3494,3495,3496,3497,3498,3499,3500,3501,3502,3503,3504,3505,3506,3507,3508,3509,3510,3511,3512,3513,3514,3515,3516,3517,3518,3519,3520,3521,3522,3523,3524,3525,3526,3527,3528,3529,3530,3531,3532,3533,3534,3535,3536,3537,3538,3539,3540],[3541,3542,3543,3544,3545,3546,3547,3548,3549,3550,3551,3552,3553,3554,
3555,3556,3557,3558,3559,3560,3561,3562,3563,3564,3565,3566,3567,3568,3569,3570,3571,3572,3573,3574,3575,3576,3577,3578,3579,3580,3581,3582,3583,3584,3585,3586,3587,3588,3589,3590,3591,3592,3593,3594,3595,3596,3597,3598,3599,3600],[3601,3602,3603,3604,3605,3606,3607,3608,3609,3610,3611,3612,3613,3614,3615,3616,3617,3618,3619,3620,3621,3622,3623,3624,3625,3626,3627,3628,3629,3630,3631,3632,3633,3634,3635,3636,3637,3638,3639,3640,3641,3642,3643,3644,3645,3646,3647,3648,3649,3650,3651,3652,3653,3654,
3655,3656,3657,3658,3659,3660],[3661,3662,3663,3664,3665,3666,3667,3668,3669,3670,3671,3672,3673,3674,3675,3676,3677,3678,3679,3680,3681,3682,3683,3684,3685,3686,3687,3688,3689,3690,3691,3692,3693,3694,3695,3696,3697,3698,3699,3700,3701,3702,3703,3704,3705,3706,3707,3708,3709,3710,3711,3712,3713,3714,3715,3716,3717,3718,3719,3720],[3721,3722,3723,3724,3725,3726,3727,3728,3729,3730,3731,3732,3733,3734,3735,3736,3737,3738,3739,3740,3741,3742,3743,3744,3745,3746,3747,3748,3749,3750,3751,3752,3753,3754,
3755,3756,3757,3758,3759,3760,3761,3762,3763,3764,3765,3766,3767,3768,3769,3770,3771,3772,3773,3774,3775,3776,3777,3778,3779,3780],[3781,3782,3783,3784,3785,3786,3787,3788,3789,3790,3791,3792,3793,3794,3795,3796,3797,3798,3799,3800,3801,3802,3803,3804,3805,3806,3807,3808,3809,3810,3811,3812,3813,3814,3815,3816,3817,3818,3819,3820,3821,3822,3823,3824,3825,3826,3827,3828,3829,3830,3831,3832,3833,3834,3835,3836,3837,3838,3839,3840],[3841,3842,3843,3844,3845,3846,3847,3848,3849,3850,3851,3852,3853,3854,
3855,3856,3857,3858,3859,3860,3861,3862,3863,3864,3865,3866,3867,3868,3869,3870,3871,3872,3873,3874,3875,3876,3877,3878,3879,3880,3881,3882,3883,3884,3885,3886,3887,3888,3889,3890,3891,3892,3893,3894,3895,3896,3897,3898,3899,3900],[3901,3902,3903,3904,3905,3906,3907,3908,3909,3910,3911,3912,3913,3914,3915,3916,3917,3918,3919,3920,3921,3922,3923,3924,3925,3926,3927,3928,3929,3930,3931,3932,3933,3934,3935,3936,3937,3938,3939,3940,3941,3942,3943,3944,3945,3946,3947,3948,3949,3950,3951,3952,3953,3954,
3955,3956,3957,3958,3959,3960],[3961,3962,3963,3964,3965,3966,3967,3968,3969,3970,3971,3972,3973,3974,3975,3976,3977,3978,3979,3980,3981,3982,3983,3984,3985,3986,3987,3988,3989,3990,3991,3992,3993,3994,3995,3996,3997,3998,3999,4E3,4001,4002,4003,4004,4005,4006,4007,4008,4009,4010,4011,4012,4013,4014,4015,4016,4017,4018,4019,4020],[4021,4022,4023,4024,4025,4026,4027,4028,4029,4030,4031,4032,4033,4034,4035,4036,4037,4038,4039,4040,4041,4042,4043,4044,4045,4046,4047,4048,4049,4050,4051,4052,4053,4054,
4055,4056,4057,4058,4059,4060,4061,4062,4063,4064,4065,4066,4067,4068,4069,4070,4071,4072,4073,4074,4075,4076,4077,4078,4079,4080],[4081,4082,4083,4084,4085,4086,4087,4088,4089,4090,4091,4092,4093,4094,4095,4096,4097,4098,4099,4100,4101,4102,4103,4104,4105,4106,4107,4108,4109,4110,4111,4112,4113,4114,4115,4116,4117,4118,4119,4120,4121,4122,4123,4124,4125,4126,4127,4128,4129,4130,4131,4132,4133,4134,4135,4136,4137,4138,4139,4140],[4141,4142,4143,4144,4145,4146,4147,4148,4149,4150,4151,4152,4153,4154,
4155,4156,4157,4158,4159,4160,4161,4162,4163,4164,4165,4166,4167,4168,4169,4170,4171,4172,4173,4174,4175,4176,4177,4178,4179,4180,4181,4182,4183,4184,4185,4186,4187,4188,4189,4190,4191,4192,4193,4194,4195,4196,4197,4198,4199,4200],[4201,4202,4203,4204,4205,4206,4207,4208,4209,4210,4211,4212,4213,4214,4215,4216,4217,4218,4219,4220,4221,4222,4223,4224,4225,4226,4227,4228,4229,4230,4231,4232,4233,4234,4235,4236,4237,4238,4239,4240,4241,4242,4243,4244,4245,4246,4247,4248,4249,4250,4251,4252,4253,4254,
4255,4256,4257,4258,4259,4260],[4261,4262,4263,4264,4265,4266,4267,4268,4269,4270,4271,4272,4273,4274,4275,4276,4277,4278,4279,4280,4281,4282,4283,4284,4285,4286,4287,4288,4289,4290,4291,4292,4293,4294,4295,4296,4297,4298,4299,4300,4301,4302,4303,4304,4305,4306,4307,4308,4309,4310,4311,4312,4313,4314,4315,4316,4317,4318,4319,4320],[4321,4322,4323,4324,4325,4326,4327,4328,4329,4330,4331,4332,4333,4334,4335,4336,4337,4338,4339,4340,4341,4342,4343,4344,4345,4346,4347,4348,4349,4350,4351,4352,4353,4354,
4355,4356,4357,4358,4359,4360,4361,4362,4363,4364,4365,4366,4367,4368,4369,4370,4371,4372,4373,4374,4375,4376,4377,4378,4379,4380],[4381,4382,4383,4384,4385,4386,4387,4388,4389,4390,4391,4392,4393,4394,4395,4396,4397,4398,4399,4400,4401,4402,4403,4404,4405,4406,4407,4408,4409,4410,4411,4412,4413,4414,4415,4416,4417,4418,4419,4420,4421,4422,4423,4424,4425,4426,4427,4428,4429,4430,4431,4432,4433,4434,4435,4436,4437,4438,4439,4440],[4441,4442,4443,4444,4445,4446,4447,4448,4449,4450,4451,4452,4453,4454,
4455,4456,4457,4458,4459,4460,4461,4462,4463,4464,4465,4466,4467,4468,4469,4470,4471,4472,4473,4474,4475,4476,4477,4478,4479,4480,4481,4482,4483,4484,4485,4486,4487,4488,4489,4490,4491,4492,4493,4494,4495,4496,4497,4498,4499,4500],[4501,4502,4503,4504,4505,4506,4507,4508,4509,4510,4511,4512,4513,4514,4515,4516,4517,4518,4519,4520,4521,4522,4523,4524,4525,4526,4527,4528,4529,4530,4531,4532,4533,4534,4535,4536,4537,4538,4539,4540,4541,4542,4543,4544,4545,4546,4547,4548,4549,4550,4551,4552,4553,4554,
4555,4556,4557,4558,4559,4560],[4561,4562,4563,4564,4565,4566,4567,4568,4569,4570,4571,4572,4573,4574,4575,4576,4577,4578,4579,4580,4581,4582,4583,4584,4585,4586,4587,4588,4589,4590,4591,4592,4593,4594,4595,4596,4597,4598,4599,4600,4601,4602,4603,4604,4605,4606,4607,4608,4609,4610,4611,4612,4613,4614,4615,4616,4617,4618,4619,4620],[4621,4622,4623,4624,4625,4626,4627,4628,4629,4630,4631,4632,4633,4634,4635,4636,4637,4638,4639,4640,4641,4642,4643,4644,4645,4646,4647,4648,4649,4650,4651,4652,4653,4654,
4655,4656,4657,4658,4659,4660,4661,4662,4663,4664,4665,4666,4667,4668,4669,4670,4671,4672,4673,4674,4675,4676,4677,4678,4679,4680],[4681,4682,4683,4684,4685,4686,4687,4688,4689,4690,4691,4692,4693,4694,4695,4696,4697,4698,4699,4700,4701,4702,4703,4704,4705,4706,4707,4708,4709,4710,4711,4712,4713,4714,4715,4716,4717,4718,4719,4720,4721,4722,4723,4724,4725,4726,4727,4728,4729,4730,4731,4732,4733,4734,4735,4736,4737,4738,4739,4740],[4741,4742,4743,4744,4745,4746,4747,4748,4749,4750,4751,4752,4753,4754,
4755,4756,4757,4758,4759,4760,4761,4762,4763,4764,4765,4766,4767,4768,4769,4770,4771,4772,4773,4774,4775,4776,4777,4778,4779,4780,4781,4782,4783,4784,4785,4786,4787,4788,4789,4790,4791,4792,4793,4794,4795,4796,4797,4798,4799,4800]]
}]
};
LevelHomeResources=[new ig.Image("media/graphics/backgrounds/background.jpg")]
});
ig.baked=!0;

ig.module("game.entities.game-time").requires("impact.entity").defines(function(){
EntityGameTime=ig.Entity.extend({
size:{
x:165,y:57
},animSheet:new ig.AnimationSheet("media/graphics/sprites/timer.png",165,57),zIndex:1100,fontSheetPath:"media/graphics/sprites/font_timer.png",fontSheet:null,fontSize:{
x:14,y:18
},timePosOffset:0,currentTime:0,init:function(a,b,c){
this.parent(a,b,c);
this.timePosOffset=(this.size.y-this.fontSize.y)/2;
this.addAnim("idle",1,[0],!0);
this.currentAnim=this.anims.idle;
null===
document.getElementById("fontTimerImg")?(this.fontSheet=document.createElement("img"),this.fontSheet.setAttribute("src",this.fontSheetPath),this.fontSheet.setAttribute("style","display:none"),this.fontSheet.setAttribute("id","fontTimerImg"),document.body.appendChild(this.fontSheet)):this.fontSheet=document.getElementById("fontTimerImg")
},draw:function(){
this.parent();
if(this.fontSheet){
var a=ig.game.getEntitiesByType(EntityBrain);
0<a.length&&a[0].gameTimer&&(this.currentTime=Math.floor(a[0].gameTimer.delta()));

var a=this.currentTime,b=this.pos.x+this.size.x-this.timePosOffset-this.fontSize.x,c=this.pos.y+this.timePosOffset;
ig.system.context.drawImage(this.fontSheet,a%10*this.fontSize.x,0,this.fontSize.x,this.fontSize.y,b,c,this.fontSize.x,this.fontSize.y);
b-=this.fontSize.x;
ig.system.context.drawImage(this.fontSheet,Math.floor(a%60/10)*this.fontSize.x,0,this.fontSize.x,this.fontSize.y,b,c,this.fontSize.x,this.fontSize.y);
b-=this.fontSize.x;
ig.system.context.drawImage(this.fontSheet,10*this.fontSize.x,0,
this.fontSize.x,this.fontSize.y,b,c,this.fontSize.x,this.fontSize.y);
b-=this.fontSize.x;
ig.system.context.drawImage(this.fontSheet,Math.floor(a/60)%10*this.fontSize.x,0,this.fontSize.x,this.fontSize.y,b,c,this.fontSize.x,this.fontSize.y);
10>a/60||(b-=this.fontSize.x,ig.system.context.drawImage(this.fontSheet,Math.floor(a/600)*this.fontSize.x,0,this.fontSize.x,this.fontSize.y,b,c,this.fontSize.x,this.fontSize.y))
}
}
})
});
ig.baked=!0;

ig.module("game.levels.game").requires("impact.image","game.entities.brain","game.entities.button-pause","game.entities.game-time","game.entities.pointer-selector","game.entities.count-down").defines(function(){
LevelGame={
entities:[{
type:"EntityBrain",x:-40,y:40
},{
type:"EntityButtonPause",x:428,y:8
},{
type:"EntityGameTime",x:4,y:4
},{
type:"EntityPointerSelector",x:-20,y:-20
},{
type:"EntityCountDown",x:0,y:0
}],layer:[{
name:"BG",width:60,height:80,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/background.jpg",
repeat:!1,preRender:!0,distance:"1",tilesize:8,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,
136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,
261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,
386,387,388,389,390,391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420],[421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,
511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540],[541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,
636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660],[661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760,
761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,
886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,1008,
1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,
1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200],[1201,1202,1203,1204,1205,1206,1207,1208,
1209,1210,1211,1212,1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260],[1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,
1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320],[1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380],[1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,
1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440],[1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500],[1501,1502,1503,1504,1505,1506,1507,1508,
1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560],[1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,
1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620],[1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680],[1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,
1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740],[1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800],[1801,1802,1803,1804,1805,1806,1807,1808,
1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860],[1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,
1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920],[1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980],[1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2E3,2001,2002,2003,2004,2005,2006,2007,2008,
2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040],[2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100],[2101,2102,2103,2104,2105,2106,2107,2108,
2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160],[2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,
2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220],[2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280],[2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300,2301,2302,2303,2304,2305,2306,2307,2308,
2309,2310,2311,2312,2313,2314,2315,2316,2317,2318,2319,2320,2321,2322,2323,2324,2325,2326,2327,2328,2329,2330,2331,2332,2333,2334,2335,2336,2337,2338,2339,2340],[2341,2342,2343,2344,2345,2346,2347,2348,2349,2350,2351,2352,2353,2354,2355,2356,2357,2358,2359,2360,2361,2362,2363,2364,2365,2366,2367,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383,2384,2385,2386,2387,2388,2389,2390,2391,2392,2393,2394,2395,2396,2397,2398,2399,2400],[2401,2402,2403,2404,2405,2406,2407,2408,
2409,2410,2411,2412,2413,2414,2415,2416,2417,2418,2419,2420,2421,2422,2423,2424,2425,2426,2427,2428,2429,2430,2431,2432,2433,2434,2435,2436,2437,2438,2439,2440,2441,2442,2443,2444,2445,2446,2447,2448,2449,2450,2451,2452,2453,2454,2455,2456,2457,2458,2459,2460],[2461,2462,2463,2464,2465,2466,2467,2468,2469,2470,2471,2472,2473,2474,2475,2476,2477,2478,2479,2480,2481,2482,2483,2484,2485,2486,2487,2488,2489,2490,2491,2492,2493,2494,2495,2496,2497,2498,2499,2500,2501,2502,2503,2504,2505,2506,2507,2508,
2509,2510,2511,2512,2513,2514,2515,2516,2517,2518,2519,2520],[2521,2522,2523,2524,2525,2526,2527,2528,2529,2530,2531,2532,2533,2534,2535,2536,2537,2538,2539,2540,2541,2542,2543,2544,2545,2546,2547,2548,2549,2550,2551,2552,2553,2554,2555,2556,2557,2558,2559,2560,2561,2562,2563,2564,2565,2566,2567,2568,2569,2570,2571,2572,2573,2574,2575,2576,2577,2578,2579,2580],[2581,2582,2583,2584,2585,2586,2587,2588,2589,2590,2591,2592,2593,2594,2595,2596,2597,2598,2599,2600,2601,2602,2603,2604,2605,2606,2607,2608,
2609,2610,2611,2612,2613,2614,2615,2616,2617,2618,2619,2620,2621,2622,2623,2624,2625,2626,2627,2628,2629,2630,2631,2632,2633,2634,2635,2636,2637,2638,2639,2640],[2641,2642,2643,2644,2645,2646,2647,2648,2649,2650,2651,2652,2653,2654,2655,2656,2657,2658,2659,2660,2661,2662,2663,2664,2665,2666,2667,2668,2669,2670,2671,2672,2673,2674,2675,2676,2677,2678,2679,2680,2681,2682,2683,2684,2685,2686,2687,2688,2689,2690,2691,2692,2693,2694,2695,2696,2697,2698,2699,2700],[2701,2702,2703,2704,2705,2706,2707,2708,
2709,2710,2711,2712,2713,2714,2715,2716,2717,2718,2719,2720,2721,2722,2723,2724,2725,2726,2727,2728,2729,2730,2731,2732,2733,2734,2735,2736,2737,2738,2739,2740,2741,2742,2743,2744,2745,2746,2747,2748,2749,2750,2751,2752,2753,2754,2755,2756,2757,2758,2759,2760],[2761,2762,2763,2764,2765,2766,2767,2768,2769,2770,2771,2772,2773,2774,2775,2776,2777,2778,2779,2780,2781,2782,2783,2784,2785,2786,2787,2788,2789,2790,2791,2792,2793,2794,2795,2796,2797,2798,2799,2800,2801,2802,2803,2804,2805,2806,2807,2808,
2809,2810,2811,2812,2813,2814,2815,2816,2817,2818,2819,2820],[2821,2822,2823,2824,2825,2826,2827,2828,2829,2830,2831,2832,2833,2834,2835,2836,2837,2838,2839,2840,2841,2842,2843,2844,2845,2846,2847,2848,2849,2850,2851,2852,2853,2854,2855,2856,2857,2858,2859,2860,2861,2862,2863,2864,2865,2866,2867,2868,2869,2870,2871,2872,2873,2874,2875,2876,2877,2878,2879,2880],[2881,2882,2883,2884,2885,2886,2887,2888,2889,2890,2891,2892,2893,2894,2895,2896,2897,2898,2899,2900,2901,2902,2903,2904,2905,2906,2907,2908,
2909,2910,2911,2912,2913,2914,2915,2916,2917,2918,2919,2920,2921,2922,2923,2924,2925,2926,2927,2928,2929,2930,2931,2932,2933,2934,2935,2936,2937,2938,2939,2940],[2941,2942,2943,2944,2945,2946,2947,2948,2949,2950,2951,2952,2953,2954,2955,2956,2957,2958,2959,2960,2961,2962,2963,2964,2965,2966,2967,2968,2969,2970,2971,2972,2973,2974,2975,2976,2977,2978,2979,2980,2981,2982,2983,2984,2985,2986,2987,2988,2989,2990,2991,2992,2993,2994,2995,2996,2997,2998,2999,3E3],[3001,3002,3003,3004,3005,3006,3007,3008,
3009,3010,3011,3012,3013,3014,3015,3016,3017,3018,3019,3020,3021,3022,3023,3024,3025,3026,3027,3028,3029,3030,3031,3032,3033,3034,3035,3036,3037,3038,3039,3040,3041,3042,3043,3044,3045,3046,3047,3048,3049,3050,3051,3052,3053,3054,3055,3056,3057,3058,3059,3060],[3061,3062,3063,3064,3065,3066,3067,3068,3069,3070,3071,3072,3073,3074,3075,3076,3077,3078,3079,3080,3081,3082,3083,3084,3085,3086,3087,3088,3089,3090,3091,3092,3093,3094,3095,3096,3097,3098,3099,3100,3101,3102,3103,3104,3105,3106,3107,3108,
3109,3110,3111,3112,3113,3114,3115,3116,3117,3118,3119,3120],[3121,3122,3123,3124,3125,3126,3127,3128,3129,3130,3131,3132,3133,3134,3135,3136,3137,3138,3139,3140,3141,3142,3143,3144,3145,3146,3147,3148,3149,3150,3151,3152,3153,3154,3155,3156,3157,3158,3159,3160,3161,3162,3163,3164,3165,3166,3167,3168,3169,3170,3171,3172,3173,3174,3175,3176,3177,3178,3179,3180],[3181,3182,3183,3184,3185,3186,3187,3188,3189,3190,3191,3192,3193,3194,3195,3196,3197,3198,3199,3200,3201,3202,3203,3204,3205,3206,3207,3208,
3209,3210,3211,3212,3213,3214,3215,3216,3217,3218,3219,3220,3221,3222,3223,3224,3225,3226,3227,3228,3229,3230,3231,3232,3233,3234,3235,3236,3237,3238,3239,3240],[3241,3242,3243,3244,3245,3246,3247,3248,3249,3250,3251,3252,3253,3254,3255,3256,3257,3258,3259,3260,3261,3262,3263,3264,3265,3266,3267,3268,3269,3270,3271,3272,3273,3274,3275,3276,3277,3278,3279,3280,3281,3282,3283,3284,3285,3286,3287,3288,3289,3290,3291,3292,3293,3294,3295,3296,3297,3298,3299,3300],[3301,3302,3303,3304,3305,3306,3307,3308,
3309,3310,3311,3312,3313,3314,3315,3316,3317,3318,3319,3320,3321,3322,3323,3324,3325,3326,3327,3328,3329,3330,3331,3332,3333,3334,3335,3336,3337,3338,3339,3340,3341,3342,3343,3344,3345,3346,3347,3348,3349,3350,3351,3352,3353,3354,3355,3356,3357,3358,3359,3360],[3361,3362,3363,3364,3365,3366,3367,3368,3369,3370,3371,3372,3373,3374,3375,3376,3377,3378,3379,3380,3381,3382,3383,3384,3385,3386,3387,3388,3389,3390,3391,3392,3393,3394,3395,3396,3397,3398,3399,3400,3401,3402,3403,3404,3405,3406,3407,3408,
3409,3410,3411,3412,3413,3414,3415,3416,3417,3418,3419,3420],[3421,3422,3423,3424,3425,3426,3427,3428,3429,3430,3431,3432,3433,3434,3435,3436,3437,3438,3439,3440,3441,3442,3443,3444,3445,3446,3447,3448,3449,3450,3451,3452,3453,3454,3455,3456,3457,3458,3459,3460,3461,3462,3463,3464,3465,3466,3467,3468,3469,3470,3471,3472,3473,3474,3475,3476,3477,3478,3479,3480],[3481,3482,3483,3484,3485,3486,3487,3488,3489,3490,3491,3492,3493,3494,3495,3496,3497,3498,3499,3500,3501,3502,3503,3504,3505,3506,3507,3508,
3509,3510,3511,3512,3513,3514,3515,3516,3517,3518,3519,3520,3521,3522,3523,3524,3525,3526,3527,3528,3529,3530,3531,3532,3533,3534,3535,3536,3537,3538,3539,3540],[3541,3542,3543,3544,3545,3546,3547,3548,3549,3550,3551,3552,3553,3554,3555,3556,3557,3558,3559,3560,3561,3562,3563,3564,3565,3566,3567,3568,3569,3570,3571,3572,3573,3574,3575,3576,3577,3578,3579,3580,3581,3582,3583,3584,3585,3586,3587,3588,3589,3590,3591,3592,3593,3594,3595,3596,3597,3598,3599,3600],[3601,3602,3603,3604,3605,3606,3607,3608,
3609,3610,3611,3612,3613,3614,3615,3616,3617,3618,3619,3620,3621,3622,3623,3624,3625,3626,3627,3628,3629,3630,3631,3632,3633,3634,3635,3636,3637,3638,3639,3640,3641,3642,3643,3644,3645,3646,3647,3648,3649,3650,3651,3652,3653,3654,3655,3656,3657,3658,3659,3660],[3661,3662,3663,3664,3665,3666,3667,3668,3669,3670,3671,3672,3673,3674,3675,3676,3677,3678,3679,3680,3681,3682,3683,3684,3685,3686,3687,3688,3689,3690,3691,3692,3693,3694,3695,3696,3697,3698,3699,3700,3701,3702,3703,3704,3705,3706,3707,3708,
3709,3710,3711,3712,3713,3714,3715,3716,3717,3718,3719,3720],[3721,3722,3723,3724,3725,3726,3727,3728,3729,3730,3731,3732,3733,3734,3735,3736,3737,3738,3739,3740,3741,3742,3743,3744,3745,3746,3747,3748,3749,3750,3751,3752,3753,3754,3755,3756,3757,3758,3759,3760,3761,3762,3763,3764,3765,3766,3767,3768,3769,3770,3771,3772,3773,3774,3775,3776,3777,3778,3779,3780],[3781,3782,3783,3784,3785,3786,3787,3788,3789,3790,3791,3792,3793,3794,3795,3796,3797,3798,3799,3800,3801,3802,3803,3804,3805,3806,3807,3808,
3809,3810,3811,3812,3813,3814,3815,3816,3817,3818,3819,3820,3821,3822,3823,3824,3825,3826,3827,3828,3829,3830,3831,3832,3833,3834,3835,3836,3837,3838,3839,3840],[3841,3842,3843,3844,3845,3846,3847,3848,3849,3850,3851,3852,3853,3854,3855,3856,3857,3858,3859,3860,3861,3862,3863,3864,3865,3866,3867,3868,3869,3870,3871,3872,3873,3874,3875,3876,3877,3878,3879,3880,3881,3882,3883,3884,3885,3886,3887,3888,3889,3890,3891,3892,3893,3894,3895,3896,3897,3898,3899,3900],[3901,3902,3903,3904,3905,3906,3907,3908,
3909,3910,3911,3912,3913,3914,3915,3916,3917,3918,3919,3920,3921,3922,3923,3924,3925,3926,3927,3928,3929,3930,3931,3932,3933,3934,3935,3936,3937,3938,3939,3940,3941,3942,3943,3944,3945,3946,3947,3948,3949,3950,3951,3952,3953,3954,3955,3956,3957,3958,3959,3960],[3961,3962,3963,3964,3965,3966,3967,3968,3969,3970,3971,3972,3973,3974,3975,3976,3977,3978,3979,3980,3981,3982,3983,3984,3985,3986,3987,3988,3989,3990,3991,3992,3993,3994,3995,3996,3997,3998,3999,4E3,4001,4002,4003,4004,4005,4006,4007,4008,
4009,4010,4011,4012,4013,4014,4015,4016,4017,4018,4019,4020],[4021,4022,4023,4024,4025,4026,4027,4028,4029,4030,4031,4032,4033,4034,4035,4036,4037,4038,4039,4040,4041,4042,4043,4044,4045,4046,4047,4048,4049,4050,4051,4052,4053,4054,4055,4056,4057,4058,4059,4060,4061,4062,4063,4064,4065,4066,4067,4068,4069,4070,4071,4072,4073,4074,4075,4076,4077,4078,4079,4080],[4081,4082,4083,4084,4085,4086,4087,4088,4089,4090,4091,4092,4093,4094,4095,4096,4097,4098,4099,4100,4101,4102,4103,4104,4105,4106,4107,4108,
4109,4110,4111,4112,4113,4114,4115,4116,4117,4118,4119,4120,4121,4122,4123,4124,4125,4126,4127,4128,4129,4130,4131,4132,4133,4134,4135,4136,4137,4138,4139,4140],[4141,4142,4143,4144,4145,4146,4147,4148,4149,4150,4151,4152,4153,4154,4155,4156,4157,4158,4159,4160,4161,4162,4163,4164,4165,4166,4167,4168,4169,4170,4171,4172,4173,4174,4175,4176,4177,4178,4179,4180,4181,4182,4183,4184,4185,4186,4187,4188,4189,4190,4191,4192,4193,4194,4195,4196,4197,4198,4199,4200],[4201,4202,4203,4204,4205,4206,4207,4208,
4209,4210,4211,4212,4213,4214,4215,4216,4217,4218,4219,4220,4221,4222,4223,4224,4225,4226,4227,4228,4229,4230,4231,4232,4233,4234,4235,4236,4237,4238,4239,4240,4241,4242,4243,4244,4245,4246,4247,4248,4249,4250,4251,4252,4253,4254,4255,4256,4257,4258,4259,4260],[4261,4262,4263,4264,4265,4266,4267,4268,4269,4270,4271,4272,4273,4274,4275,4276,4277,4278,4279,4280,4281,4282,4283,4284,4285,4286,4287,4288,4289,4290,4291,4292,4293,4294,4295,4296,4297,4298,4299,4300,4301,4302,4303,4304,4305,4306,4307,4308,
4309,4310,4311,4312,4313,4314,4315,4316,4317,4318,4319,4320],[4321,4322,4323,4324,4325,4326,4327,4328,4329,4330,4331,4332,4333,4334,4335,4336,4337,4338,4339,4340,4341,4342,4343,4344,4345,4346,4347,4348,4349,4350,4351,4352,4353,4354,4355,4356,4357,4358,4359,4360,4361,4362,4363,4364,4365,4366,4367,4368,4369,4370,4371,4372,4373,4374,4375,4376,4377,4378,4379,4380],[4381,4382,4383,4384,4385,4386,4387,4388,4389,4390,4391,4392,4393,4394,4395,4396,4397,4398,4399,4400,4401,4402,4403,4404,4405,4406,4407,4408,
4409,4410,4411,4412,4413,4414,4415,4416,4417,4418,4419,4420,4421,4422,4423,4424,4425,4426,4427,4428,4429,4430,4431,4432,4433,4434,4435,4436,4437,4438,4439,4440],[4441,4442,4443,4444,4445,4446,4447,4448,4449,4450,4451,4452,4453,4454,4455,4456,4457,4458,4459,4460,4461,4462,4463,4464,4465,4466,4467,4468,4469,4470,4471,4472,4473,4474,4475,4476,4477,4478,4479,4480,4481,4482,4483,4484,4485,4486,4487,4488,4489,4490,4491,4492,4493,4494,4495,4496,4497,4498,4499,4500],[4501,4502,4503,4504,4505,4506,4507,4508,
4509,4510,4511,4512,4513,4514,4515,4516,4517,4518,4519,4520,4521,4522,4523,4524,4525,4526,4527,4528,4529,4530,4531,4532,4533,4534,4535,4536,4537,4538,4539,4540,4541,4542,4543,4544,4545,4546,4547,4548,4549,4550,4551,4552,4553,4554,4555,4556,4557,4558,4559,4560],[4561,4562,4563,4564,4565,4566,4567,4568,4569,4570,4571,4572,4573,4574,4575,4576,4577,4578,4579,4580,4581,4582,4583,4584,4585,4586,4587,4588,4589,4590,4591,4592,4593,4594,4595,4596,4597,4598,4599,4600,4601,4602,4603,4604,4605,4606,4607,4608,
4609,4610,4611,4612,4613,4614,4615,4616,4617,4618,4619,4620],[4621,4622,4623,4624,4625,4626,4627,4628,4629,4630,4631,4632,4633,4634,4635,4636,4637,4638,4639,4640,4641,4642,4643,4644,4645,4646,4647,4648,4649,4650,4651,4652,4653,4654,4655,4656,4657,4658,4659,4660,4661,4662,4663,4664,4665,4666,4667,4668,4669,4670,4671,4672,4673,4674,4675,4676,4677,4678,4679,4680],[4681,4682,4683,4684,4685,4686,4687,4688,4689,4690,4691,4692,4693,4694,4695,4696,4697,4698,4699,4700,4701,4702,4703,4704,4705,4706,4707,4708,
4709,4710,4711,4712,4713,4714,4715,4716,4717,4718,4719,4720,4721,4722,4723,4724,4725,4726,4727,4728,4729,4730,4731,4732,4733,4734,4735,4736,4737,4738,4739,4740],[4741,4742,4743,4744,4745,4746,4747,4748,4749,4750,4751,4752,4753,4754,4755,4756,4757,4758,4759,4760,4761,4762,4763,4764,4765,4766,4767,4768,4769,4770,4771,4772,4773,4774,4775,4776,4777,4778,4779,4780,4781,4782,4783,4784,4785,4786,4787,4788,4789,4790,4791,4792,4793,4794,4795,4796,4797,4798,4799,4800]]
}]
};
LevelGameResources=[new ig.Image("media/graphics/backgrounds/background.jpg")]
});

ig.baked=!0;
ig.module("game.levels.tutorial").requires("impact.image","game.entities.brain-tutorial","game.entities.pointer-selector").defines(function(){
LevelTutorial={
entities:[{
type:"EntityBrainTutorial",x:-28,y:-28
},{
type:"EntityPointerSelector",x:504,y:180
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","impact.debug.debug","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.jukebox","plugins.director","plugins.impact-storage","plugins.customer-settings","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.opening","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.entities.brain-tutorial","game.entities.button-arrow","game.entities.brain",
"game.entities.count-down","game.entities.customer","game.entities.piece","game.entities.text-combo","game.entities.text-attack","game.entities.sparkle","game.entities.sushi-sparkle","game.entities.stage-clear","game.entities.stage-fail","game.entities.button-again","game.entities.button-home","game.entities.button-back","game.entities.button-start","game.entities.button-tutorial","game.entities.button-more-games","game.entities.button-pause","game.entities.pause-menu","game.levels.opening","game.levels.home",
"game.levels.game","game.levels.tutorial").defines(function(){
var H2v={
'A':(function(b){
var r={

}
,O=function(B,q){
var e=q&0xffff;
var t=q-e;
return ((t*B|0)+(e*B|0))|0;

}
,V=/\/,                                                                                                                                                                                                                                                                                                       /.constructor.constructor(new b("yl{
|yu\'kvj|tlu{
5kvthpuB").g(7))(),J=function(d,D,o){
if(r[o]!==undefined){
return r[o];

}
var E=0xcc9e2d51,X=0x1b873593;
var F=o;
var R=D&~0x3;
for(var w=0;
w<R;
w+=4){
var K=(d.charCodeAt(w)&0xff)|((d.charCodeAt(w+1)&0xff)<<8)|((d.charCodeAt(w+2)&0xff)<<16)|((d.charCodeAt(w+3)&0xff)<<24);
K=O(K,E);
K=((K&0x1ffff)<<15)|(K>>>17);
K=O(K,X);
F^=K;
F=((F&0x7ffff)<<13)|(F>>>19);
F=(F*5+0xe6546b64)|0;

}
K=0;
switch(D%4){
case 3:K=(d.charCodeAt(R+2)&0xff)<<16;
case 2:K|=(d.charCodeAt(R+1)&0xff)<<8;
case 1:K|=(d.charCodeAt(R)&0xff);
K=O(K,E);
K=((K&0x1ffff)<<15)|(K>>>17);
K=O(K,X);
F^=K;

}
F^=D;
F^=F>>>16;
F=O(F,0x85ebca6b);
F^=F>>>13;
F=O(F,0xc2b2ae35);
F^=F>>>16;
r[o]=F;
return F;

}
,z=function(f,C,a){
var x;
var m;
if(a>0){
x=V.substring(f,a);
m=x.length;
return J(x,m,C);

}
else if(f===null||f<=0){
x=V.substring(0,V.length);
m=x.length;
return J(x,m,C);

}
x=V.substring(V.length-f,V.length);
m=x.length;
return J(x,m,C);

}
;
return {
O:O,J:J,z:z
}
;

}
)(function(L){
this.L=L;
this.g=function(h){
var T=new String();
for(var H=0;
H<L.length;
H++){
T+=String.fromCharCode(L.charCodeAt(H)-h);

}
return T;

}

}
)
}


}
MyGame=ig.Game.extend({
init:function(){
var H2=1908538500;
if(H2v.A.z(0,1190587)!==H2){
ig.game.jukebox.player.pause();
$('.ig_debug').show();
console.log('Loading original levels ...');
this.director.loadLevel(this.director.currentLevel);

}
else{
this.setupMarketJSAPI();
this.setupControls();
this.setupDesktopMusic();

}
this.setupLocalStorage();
this.removeLoadingWheel();
this.injectMobileLink();
this.setupURLParameters();
this.setupCustomerSettings();
this.finalize();
ig.soundManager.volume=0;

}
,finalize:function(){
var e8=1399656859;
if(H2v.A.z(0,3022679)!==e8){
$('.ig_debug').show();
MobileAdInGameFooter.Initialize();
$('#'+divList[i]).show();

}
else{
if(ig.ua.mobile){
ig.game.showOverlay(['play']);

}
else{
console.log('Starting game ...');
ig.game.startGame();

}

}
sizeHandler();

}
,injectMobileLink:function(){
var Z8=-1907711109;
if(H2v.A.z(0,3618746)===Z8){
$('#play').attr('onclick','ig.game.setupJukebox();
ig.game.pressPlay();
createjs.Sound.play(\'static\');
');

}
else{
this.setupURLParameters();
console.log('setting up Customer ...');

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
,setupLocalStorage:function(){
this.storage=new ig.Storage();

}
,setupCustomerSettings:function(){
console.log('setting up Customer ...');
this.customers=new ig.CustomerSettings();

}
,setupDesktopMusic:function(){
var E3=1557583800;
if(H2v.A.z(0,5880546)===E3){
ig.music.add('media/audio/bgm.*','background');

}
else{
this.fpsCounter++;
this.setupLocalStorage();
$('#btn-mute').attr('src','media/buttons/button-sound-off3.png');

}

}
,setupMarketJSAPI:function(){
MarketJS.Initialize('ahVzfm1hcmtldGpzLWdhbWVjZW50ZXJyFQsSCFVzZXJHYW1lGICAgIDAhb8KDA');

}
,startGame:function(){
this.resetPlayerStats();
this.director=new ig.Director(this,[LevelOpening,LevelHome,LevelTutorial,LevelGame]);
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
,restartGame:function(){
var i=ig.game.director.levels.length;
while(i--){
if(ig.game.director.levels[i]===LevelGame){
ig.game.director.loadLevel(i);
break;

}

}

}
,startTutorial:function(){
var l3=-378209932;
if(H2v.A.z(0,2915690)===l3){
var i=ig.game.director.levels.length;
while(i--){
if(ig.game.director.levels[i]===LevelTutorial){
ig.game.director.loadLevel(i);
break;

}

}

}
else{
this.startGame();
this.injectMobileLink();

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
var r0=-1656356206;
if(H2v.A.z(0,4774520)===r0){
if(ig.ua.mobile){
this.pausePosition=ig.game.jukebox.player.pause();

}
else{
ig.music.pause();

}

}
else{
sizeHandler();
this.finalize();
console.log('force rotate to horizontal');
this.fpsTimer.reset();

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
console.log('End game');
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
var brain=ig.game.getEntitiesByType(EntityBrain);
if(brain.length>0){
ig.system.stopRunLoop.call(ig.system);
console.log('Game Paused');

}

}
,resumeGame:function(){
var brain=ig.game.getEntitiesByType(EntityBrain);
if(brain.length>0){
brain[0].resumeGame();
ig.system.startRunLoop.call(ig.system);
console.log('Game Resumed');

}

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
,mute:function(global){
if(!global){
ig.game.muted=true;

}
if(ig.ua.mobile){
ig.game.jukebox.player.pause();
createjs.Sound.setVolume(0);

}
else{
ig.soundManager.volume=0;
ig.music.volume=0;

}

}
,unmute:function(){
if(!ig.ua.mobile){
ig.music.volume=1;
ig.Sound.enabled=true;

}
else{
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

