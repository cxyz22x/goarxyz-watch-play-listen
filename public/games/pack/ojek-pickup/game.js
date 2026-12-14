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
},Loading:{
Loading:"LOADING"
},UI:{
MENU:"MENU",OPTIONS:"OPTIONS",SOUND:"SOUND",MUSIC:"MUSIC",SELECTCITY:"SELECT CITY",Paused:"PAUSED",Congratulations:"CONGRATULATIONS",HINTS:"HINTS",SHOW:"SHOW",HINT:"HINT"
},CITIES:{
HONGKONG:"TORAJA",
TOKYO:"PADANG",NEWYORK:"BOGOR",LONDON:"JOGJA",PARIS:"SURABAYA",MADRID:"JAKARTA"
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
function d(b,t,u){
if(u===c&&1===b.nodeType)if(u="data-"+t.replace(pc,"-$1").toLowerCase(),u=b.getAttribute(u),"string"==typeof u){
try{
u="true"===u?!0:"false"===u?!1:"null"===u?null:+u+""===u?+u:qc.test(u)?g.parseJSON(u):u
}catch(d){

}g.data(b,t,u)
}else u=c;
return u
}function f(b){
for(var c in b)if(!("data"===c&&g.isEmptyObject(b[c]))&&"toJSON"!==c)return!1;
return!0
}function e(){
return!1
}function l(){
return!0
}function m(b){
return!b||!b.parentNode||11===b.parentNode.nodeType
}function n(b,
c){
do b=b[c];
while(b&&1!==b.nodeType);
return b
}function j(b,c,u){
c=c||0;
if(g.isFunction(c))return g.grep(b,function(b,A){
return!!c.call(b,A,b)===u
});
if(c.nodeType)return g.grep(b,function(b){
return b===c===u
});
if("string"==typeof c){
var d=g.grep(b,function(b){
return 1===b.nodeType
});
if(sc.test(c))return g.filter(c,d,!u);
c=g.filter(c,d)
}return g.grep(b,function(b){
return 0<=g.inArray(b,c)===u
})
}function p(b){
var c=rb.split("|");
b=b.createDocumentFragment();
if(b.createElement)for(;
c.length;
)b.createElement(c.pop());

return b
}function q(b,c){
if(1===c.nodeType&&g.hasData(b)){
var u,d,j;
d=g._data(b);
var e=g._data(c,d),f=d.events;
if(f)for(u in delete e.handle,e.events={

},f){
d=0;
for(j=f[u].length;
d<j;
d++)g.event.add(c,u,f[u][d])
}e.data&&(e.data=g.extend({

},e.data))
}
}function r(b,c){
var u;
1===c.nodeType&&(c.clearAttributes&&c.clearAttributes(),c.mergeAttributes&&c.mergeAttributes(b),u=c.nodeName.toLowerCase(),"object"===u?(c.parentNode&&(c.outerHTML=b.outerHTML),g.support.html5Clone&&b.innerHTML&&!g.trim(c.innerHTML)&&
(c.innerHTML=b.innerHTML)):"input"===u&&sb.test(b.type)?(c.defaultChecked=c.checked=b.checked,c.value!==b.value&&(c.value=b.value)):"option"===u?c.selected=b.defaultSelected:"input"===u||"textarea"===u?c.defaultValue=b.defaultValue:"script"===u&&c.text!==b.text&&(c.text=b.text),c.removeAttribute(g.expando))
}function s(b){
return"undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName("*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll("*"):[]
}function v(b){
sb.test(b.type)&&(b.defaultChecked=
b.checked)
}function x(b,c){
if(c in b)return c;
for(var u=c.charAt(0).toUpperCase()+c.slice(1),d=c,j=tb.length;
j--;
)if(c=tb[j]+u,c in b)return c;
return d
}function C(b,c){
return b=c||b,"none"===g.css(b,"display")||!g.contains(b.ownerDocument,b)
}function B(b,c){
for(var u,d,j=[],e=0,f=b.length;
e<f;
e++)u=b[e],u.style&&(j[e]=g._data(u,"olddisplay"),c?(!j[e]&&"none"===u.style.display&&(u.style.display=""),""===u.style.display&&C(u)&&(j[e]=g._data(u,"olddisplay",ba(u.nodeName)))):(d=M(u,"display"),!j[e]&&
"none"!==d&&g._data(u,"olddisplay",d)));
for(e=0;
e<f;
e++)if(u=b[e],u.style&&(!c||"none"===u.style.display||""===u.style.display))u.style.display=c?j[e]||"":"none";
return b
}function z(b,c,u){
return(b=tc.exec(c))?Math.max(0,b[1]-(u||0))+(b[2]||"px"):c
}function D(b,c,u,d){
c=u===(d?"border":"content")?4:"width"===c?1:0;
for(var j=0;
4>c;
c+=2)"margin"===u&&(j+=g.css(b,u+ca[c],!0)),d?("content"===u&&(j-=parseFloat(M(b,"padding"+ca[c]))||0),"margin"!==u&&(j-=parseFloat(M(b,"border"+ca[c]+"Width"))||0)):(j+=
parseFloat(M(b,"padding"+ca[c]))||0,"padding"!==u&&(j+=parseFloat(M(b,"border"+ca[c]+"Width"))||0));
return j
}function S(b,c,u){
var d="width"===c?b.offsetWidth:b.offsetHeight,j=!0,e=g.support.boxSizing&&"border-box"===g.css(b,"boxSizing");
if(0>=d||null==d){
d=M(b,c);
if(0>d||null==d)d=b.style[c];
if(ua.test(d))return d;
j=e&&(g.support.boxSizingReliable||d===b.style[c]);
d=parseFloat(d)||0
}return d+D(b,c,u||(e?"border":"content"),j)+"px"
}function ba(b){
if(Ta[b])return Ta[b];
var c=g("<"+b+">").appendTo(y.body),
u=c.css("display");
c.remove();
if("none"===u||""===u){
ja=y.body.appendChild(ja||g.extend(y.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!ka||!ja.createElement)ka=(ja.contentWindow||ja.contentDocument).document,ka.write("<!doctype html><html><body>"),ka.close();
c=ka.body.appendChild(ka.createElement(b));
u=M(c,"display");
y.body.removeChild(ja)
}return Ta[b]=u,u
}function G(b,c,u,d){
var j;
if(g.isArray(c))g.each(c,function(c,t){
u||uc.test(b)?d(b,t):G(b+"["+("object"==typeof t?c:"")+"]",
t,u,d)
});
else if(!u&&"object"===g.type(c))for(j in c)G(b+"["+j+"]",c[j],u,d);
else d(b,c)
}function ub(b){
return function(c,u){
"string"!=typeof c&&(u=c,c="*");
var d,j,e=c.toLowerCase().split(da),f=0,p=e.length;
if(g.isFunction(u))for(;
f<p;
f++)d=e[f],(j=/^\+/.test(d))&&(d=d.substr(1)||"*"),d=b[d]=b[d]||[],d[j?"unshift":"push"](u)
}
}function va(b,t,u,d,j,g){
j=j||t.dataTypes[0];
g=g||{

};
g[j]=!0;
var e;
j=b[j];
for(var f=0,p=j?j.length:0,l=b===Ua;
f<p&&(l||!e);
f++)e=j[f](t,u,d),"string"==typeof e&&(!l||g[e]?e=
c:(t.dataTypes.unshift(e),e=va(b,t,u,d,e,g)));
return(l||!e)&&!g["*"]&&(e=va(b,t,u,d,"*",g)),e
}function vb(b,t){
var u,d,j=g.ajaxSettings.flatOptions||{

};
for(u in t)t[u]!==c&&((j[u]?b:d||(d={

}))[u]=t[u]);
d&&g.extend(!0,b,d)
}function wb(){
try{
return new b.XMLHttpRequest
}catch(A){

}
}function xb(){
return setTimeout(function(){
wa=c
},0),wa=g.now()
}function yb(b,c,u){
var d,j=0,e=xa.length,f=g.Deferred().always(function(){
delete p.elem
}),p=function(){
for(var c=wa||xb(),c=Math.max(0,l.startTime+l.duration-c),
t=1-(c/l.duration||0),u=0,d=l.tweens.length;
u<d;
u++)l.tweens[u].run(t);
return f.notifyWith(b,[l,t,c]),1>t&&d?c:(f.resolveWith(b,[l]),!1)
},l=f.promise({
elem:b,props:g.extend({

},c),opts:g.extend(!0,{
specialEasing:{

}
},u),originalProperties:c,originalOptions:u,startTime:wa||xb(),duration:u.duration,tweens:[],createTween:function(c,t){
var u=g.Tween(b,l.opts,c,t,l.opts.specialEasing[c]||l.opts.easing);
return l.tweens.push(u),u
},stop:function(c){
for(var t=0,u=c?l.tweens.length:0;
t<u;
t++)l.tweens[t].run(1);

return c?f.resolveWith(b,[l,c]):f.rejectWith(b,[l,c]),this
}
});
c=l.props;
u=l.opts.specialEasing;
var q,r,m,s;
for(d in c)if(q=g.camelCase(d),r=u[q],m=c[d],g.isArray(m)&&(r=m[1],m=c[d]=m[0]),d!==q&&(c[q]=m,delete c[d]),(s=g.cssHooks[q])&&"expand"in s)for(d in m=s.expand(m),delete c[q],m)d in c||(c[d]=m[d],u[d]=r);
else u[q]=r;
for(;
j<e;
j++)if(d=xa[j].call(l,b,c,l.opts))return d;
var n=l;
g.each(c,function(b,A){
for(var c=(pa[b]||[]).concat(pa["*"]),t=0,u=c.length;
t<u&&!c[t].call(n,b,A);
t++);

});
return g.isFunction(l.opts.start)&&
l.opts.start.call(b,l),g.fx.timer(g.extend(p,{
anim:l,queue:l.opts.queue,elem:b
})),l.progress(l.opts.progress).done(l.opts.done,l.opts.complete).fail(l.opts.fail).always(l.opts.always)
}function N(b,c,u,d,j){
return new N.prototype.init(b,c,u,d,j)
}function ya(b,c){
var u,d={
height:b
},j=0;
for(c=c?1:0;
4>j;
j+=2-c)u=ca[j],d["margin"+u]=d["padding"+u]=b;
return c&&(d.opacity=d.width=b),d
}function zb(b){
return g.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var Ab,za,y=b.document,wc=b.location,
xc=b.navigator,yc=b.jQuery,zc=b.$,Bb=Array.prototype.push,W=Array.prototype.slice,Cb=Array.prototype.indexOf,Ac=Object.prototype.toString,Va=Object.prototype.hasOwnProperty,Wa=String.prototype.trim,g=function(b,c){
return new g.fn.init(b,c,Ab)
},Aa=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Bc=/\S/,da=/\s+/,Cc=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Dc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Db=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Ec=/^[\],:{

}\s]*$/,Fc=/(?:^|:|,)(?:\s*\[)+/g,Gc=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,
Hc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,Ic=/^-ms-/,Jc=/-([\da-z])/gi,Kc=function(b,c){
return(c+"").toUpperCase()
},Ba=function(){
y.addEventListener?(y.removeEventListener("DOMContentLoaded",Ba,!1),g.ready()):"complete"===y.readyState&&(y.detachEvent("onreadystatechange",Ba),g.ready())
},Eb={

};
g.fn=g.prototype={
constructor:g,init:function(b,t,u){
var d,j;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&
">"===b.charAt(b.length-1)&&3<=b.length?d=[null,b,null]:d=Dc.exec(b);
if(d&&(d[1]||!t)){
if(d[1])return t=t instanceof g?t[0]:t,j=t&&t.nodeType?t.ownerDocument||t:y,b=g.parseHTML(d[1],j,!0),Db.test(d[1])&&g.isPlainObject(t)&&this.attr.call(b,t,!0),g.merge(this,b);
if((t=y.getElementById(d[2]))&&t.parentNode){
if(t.id!==d[2])return u.find(b);
this.length=1;
this[0]=t
}return this.context=y,this.selector=b,this
}return!t||t.jquery?(t||u).find(b):this.constructor(t).find(b)
}return g.isFunction(b)?u.ready(b):
(b.selector!==c&&(this.selector=b.selector,this.context=b.context),g.makeArray(b,this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return W.call(this)
},get:function(b){
return null==b?this.toArray():0>b?this[this.length+b]:this[b]
},pushStack:function(b,c,u){
b=g.merge(this.constructor(),b);
return b.prevObject=this,b.context=this.context,"find"===c?b.selector=this.selector+(this.selector?" ":"")+u:c&&(b.selector=this.selector+"."+c+"("+u+")"),b
},each:function(b,
c){
return g.each(this,b,c)
},ready:function(b){
return g.ready.promise().done(b),this
},eq:function(b){
return b=+b,-1===b?this.slice(b):this.slice(b,b+1)
},first:function(){
return this.eq(0)
},last:function(){
return this.eq(-1)
},slice:function(){
return this.pushStack(W.apply(this,arguments),"slice",W.call(arguments).join(","))
},map:function(b){
return this.pushStack(g.map(this,function(c,u){
return b.call(c,u,c)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Bb,sort:[].sort,splice:[].splice
};

g.fn.init.prototype=g.fn;
g.extend=g.fn.extend=function(){
var b,t,u,d,j,e,f=arguments[0]||{

},l=1,p=arguments.length,q=!1;
"boolean"==typeof f&&(q=f,f=arguments[1]||{

},l=2);
"object"!=typeof f&&!g.isFunction(f)&&(f={

});
for(p===l&&(f=this,--l);
l<p;
l++)if(null!=(b=arguments[l]))for(t in b)u=f[t],d=b[t],f!==d&&(q&&d&&(g.isPlainObject(d)||(j=g.isArray(d)))?(j?(j=!1,e=u&&g.isArray(u)?u:[]):e=u&&g.isPlainObject(u)?u:{

},f[t]=g.extend(q,e,d)):d!==c&&(f[t]=d));
return f
};
g.extend({
noConflict:function(A){
return b.$===
g&&(b.$=zc),A&&b.jQuery===g&&(b.jQuery=yc),g
},isReady:!1,readyWait:1,holdReady:function(b){
b?g.readyWait++:g.ready(!0)
},ready:function(b){
if(!(!0===b?--g.readyWait:g.isReady)){
if(!y.body)return setTimeout(g.ready,1);
g.isReady=!0;
!0!==b&&0<--g.readyWait||(za.resolveWith(y,[g]),g.fn.trigger&&g(y).trigger("ready").off("ready"))
}
},isFunction:function(b){
return"function"===g.type(b)
},isArray:Array.isArray||function(b){
return"array"===g.type(b)
},isWindow:function(b){
return null!=b&&b==b.window
},isNumeric:function(b){
return!isNaN(parseFloat(b))&&
isFinite(b)
},type:function(b){
return null==b?String(b):Eb[Ac.call(b)]||"object"
},isPlainObject:function(b){
if(!b||"object"!==g.type(b)||b.nodeType||g.isWindow(b))return!1;
try{
if(b.constructor&&!Va.call(b,"constructor")&&!Va.call(b.constructor.prototype,"isPrototypeOf"))return!1
}catch(t){
return!1
}for(var d in b);
return d===c||Va.call(b,d)
},isEmptyObject:function(b){
for(var c in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,c,d){
var j;
return!b||"string"!=typeof b?null:
("boolean"==typeof c&&(d=c,c=0),c=c||y,(j=Db.exec(b))?[c.createElement(j[1])]:(j=g.buildFragment([b],c,d?null:[]),g.merge([],(j.cacheable?g.clone(j.fragment):j.fragment).childNodes)))
},parseJSON:function(c){
if(!c||"string"!=typeof c)return null;
c=g.trim(c);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(c);
if(Ec.test(c.replace(Gc,"@").replace(Hc,"]").replace(Fc,"")))return(new Function("return "+c))();
g.error("Invalid JSON: "+c)
},parseXML:function(A){
var t,d;
if(!A||"string"!=typeof A)return null;
try{
b.DOMParser?
(d=new DOMParser,t=d.parseFromString(A,"text/xml")):(t=new ActiveXObject("Microsoft.XMLDOM"),t.async="false",t.loadXML(A))
}catch(j){
t=c
}return(!t||!t.documentElement||t.getElementsByTagName("parsererror").length)&&g.error("Invalid XML: "+A),t
},noop:function(){

},globalEval:function(c){
c&&Bc.test(c)&&(b.execScript||function(c){
b.eval.call(b,c)
})(c)
},camelCase:function(b){
return b.replace(Ic,"ms-").replace(Jc,Kc)
},nodeName:function(b,c){
return b.nodeName&&b.nodeName.toLowerCase()===c.toLowerCase()
},
each:function(b,t,d){
var j,e=0,f=b.length,l=f===c||g.isFunction(b);
if(d)if(l)for(j in b){
if(!1===t.apply(b[j],d))break
}else for(;
e<f&&!1!==t.apply(b[e++],d);
);
else if(l)for(j in b){
if(!1===t.call(b[j],j,b[j]))break
}else for(;
e<f&&!1!==t.call(b[e],e,b[e++]);
);
return b
},trim:Wa&&!Wa.call("\ufeff\u00a0")?function(b){
return null==b?"":Wa.call(b)
}:function(b){
return null==b?"":(b+"").replace(Cc,"")
},makeArray:function(b,c){
var d,j=c||[];
return null!=b&&(d=g.type(b),null==b.length||"string"===d||"function"===
d||"regexp"===d||g.isWindow(b)?Bb.call(j,b):g.merge(j,b)),j
},inArray:function(b,c,d){
var j;
if(c){
if(Cb)return Cb.call(c,b,d);
j=c.length;
for(d=d?0>d?Math.max(0,j+d):d:0;
d<j;
d++)if(d in c&&c[d]===b)return d
}return-1
},merge:function(b,t){
var d=t.length,j=b.length,g=0;
if("number"==typeof d)for(;
g<d;
g++)b[j++]=t[g];
else for(;
t[g]!==c;
)b[j++]=t[g++];
return b.length=j,b
},grep:function(b,c,d){
var j,g=[],e=0,f=b.length;
for(d=!!d;
e<f;
e++)j=!!c(b[e],e),d!==j&&g.push(b[e]);
return g
},map:function(b,t,d){
var j,
e,f=[],l=0,p=b.length;
if(b instanceof g||p!==c&&"number"==typeof p&&(0<p&&b[0]&&b[p-1]||0===p||g.isArray(b)))for(;
l<p;
l++)j=t(b[l],l,d),null!=j&&(f[f.length]=j);
else for(e in b)j=t(b[e],e,d),null!=j&&(f[f.length]=j);
return f.concat.apply([],f)
},guid:1,proxy:function(b,t){
var d,j,e;
return"string"==typeof t&&(d=b[t],t=b,b=d),g.isFunction(b)?(j=W.call(arguments,2),e=function(){
return b.apply(t,j.concat(W.call(arguments)))
},e.guid=b.guid=b.guid||g.guid++,e):c
},access:function(b,t,d,j,e,f,l){
var p,q=null==
d,m=0,r=b.length;
if(d&&"object"==typeof d){
for(m in d)g.access(b,t,m,d[m],1,f,j);
e=1
}else if(j!==c){
p=l===c&&g.isFunction(j);
q&&(p?(p=t,t=function(b,c,A){
return p.call(g(b),A)
}):(t.call(b,j),t=null));
if(t)for(;
m<r;
m++)t(b[m],d,p?j.call(b[m],m,t(b[m],d)):j,l);
e=1
}return e?b:q?t.call(b):r?t(b[0],d):f
},now:function(){
return(new Date).getTime()
}
});
g.ready.promise=function(c){
if(!za)if(za=g.Deferred(),"complete"===y.readyState)setTimeout(g.ready,1);
else if(y.addEventListener)y.addEventListener("DOMContentLoaded",
Ba,!1),b.addEventListener("load",g.ready,!1);
else{
y.attachEvent("onreadystatechange",Ba);
b.attachEvent("onload",g.ready);
var t=!1;
try{
t=null==b.frameElement&&y.documentElement
}catch(d){

}t&&t.doScroll&&function rc(){
if(!g.isReady){
try{
t.doScroll("left")
}catch(b){
return setTimeout(rc,50)
}g.ready()
}
}()
}return za.promise(c)
};
g.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,c){
Eb["[object "+c+"]"]=c.toLowerCase()
});
Ab=g(y);
var Fb={

};
g.Callbacks=function(b){
var t;
if("string"==
typeof b){
if(!(t=Fb[b])){
t=b;
var d=Fb[t]={

};
t=(g.each(t.split(da),function(b,c){
d[c]=!0
}),d)
}
}else t=g.extend({

},b);
b=t;
var j,e,f,l,p,q,m=[],r=!b.once&&[],s=function(c){
j=b.memory&&c;
e=!0;
q=l||0;
l=0;
p=m.length;
for(f=!0;
m&&q<p;
q++)if(!1===m[q].apply(c[0],c[1])&&b.stopOnFalse){
j=!1;
break
}f=!1;
m&&(r?r.length&&s(r.shift()):j?m=[]:n.disable())
},n={
add:function(){
if(m){
var c=m.length;
(function vc(c){
g.each(c,function(c,t){
var d=g.type(t);
"function"===d&&(!b.unique||!n.has(t))?m.push(t):t&&t.length&&"string"!==
d&&vc(t)
})
})(arguments);
f?p=m.length:j&&(l=c,s(j))
}return this
},remove:function(){
return m&&g.each(arguments,function(b,c){
for(var A;
-1<(A=g.inArray(c,m,A));
)m.splice(A,1),f&&(A<=p&&p--,A<=q&&q--)
}),this
},has:function(b){
return-1<g.inArray(b,m)
},empty:function(){
return m=[],this
},disable:function(){
return m=r=j=c,this
},disabled:function(){
return!m
},lock:function(){
return r=c,j||n.disable(),this
},locked:function(){
return!r
},fireWith:function(b,c){
return c=c||[],c=[b,c.slice?c.slice():c],m&&(!e||r)&&
(f?r.push(c):s(c)),this
},fire:function(){
return n.fireWith(this,arguments),this
},fired:function(){
return!!e
}
};
return n
};
g.extend({
Deferred:function(b){
var c=[["resolve","done",g.Callbacks("once memory"),"resolved"],["reject","fail",g.Callbacks("once memory"),"rejected"],["notify","progress",g.Callbacks("memory")]],d="pending",j={
state:function(){
return d
},always:function(){
return e.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return g.Deferred(function(A){
g.each(c,function(c,
t){
var d=t[0],j=b[c];
e[t[1]](g.isFunction(j)?function(){
var b=j.apply(this,arguments);
b&&g.isFunction(b.promise)?b.promise().done(A.resolve).fail(A.reject).progress(A.notify):A[d+"With"](this===e?A:this,[b])
}:A[d])
});
b=null
}).promise()
},promise:function(b){
return null!=b?g.extend(b,j):j
}
},e={

};
return j.pipe=j.then,g.each(c,function(b,A){
var g=A[2],f=A[3];
j[A[1]]=g.add;
f&&g.add(function(){
d=f
},c[b^1][2].disable,c[2][2].lock);
e[A[0]]=g.fire;
e[A[0]+"With"]=g.fireWith
}),j.promise(e),b&&b.call(e,e),e
},
when:function(b){
var c=0,d=W.call(arguments),j=d.length,e=1!==j||b&&g.isFunction(b.promise)?j:0,f=1===e?b:g.Deferred(),l=function(b,c,A){
return function(t){
c[b]=this;
A[b]=1<arguments.length?W.call(arguments):t;
A===p?f.notifyWith(c,A):--e||f.resolveWith(c,A)
}
},p,q,m;
if(1<j){
p=Array(j);
q=Array(j);
for(m=Array(j);
c<j;
c++)d[c]&&g.isFunction(d[c].promise)?d[c].promise().done(l(c,m,d)).fail(f.reject).progress(l(c,q,p)):--e
}return e||f.resolveWith(m,d),f.promise()
}
});
var Lc=g,Xa,L,Ca,ea,Da,Ea,P,fa,Fa,Ya,
qa,Gb,H=y.createElement("div");
H.setAttribute("className","t");
H.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";
Ca=H.getElementsByTagName("*");
ea=H.getElementsByTagName("a")[0];
ea.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Ca||!Ca.length)Xa={

};
else{
Da=y.createElement("select");
Ea=Da.appendChild(y.createElement("option"));
P=H.getElementsByTagName("input")[0];
L={
leadingWhitespace:3===H.firstChild.nodeType,tbody:!H.getElementsByTagName("tbody").length,htmlSerialize:!!H.getElementsByTagName("link").length,
style:/top/.test(ea.getAttribute("style")),hrefNormalized:"/a"===ea.getAttribute("href"),opacity:/^0.5/.test(ea.style.opacity),cssFloat:!!ea.style.cssFloat,checkOn:"on"===P.value,optSelected:Ea.selected,getSetAttribute:"t"!==H.className,enctype:!!y.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==y.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===y.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
P.checked=!0;
L.noCloneChecked=P.cloneNode(!0).checked;
Da.disabled=!0;
L.optDisabled=!Ea.disabled;
try{
delete H.test
}catch(Nd){
L.deleteExpando=!1
}!H.addEventListener&&H.attachEvent&&H.fireEvent&&(H.attachEvent("onclick",Gb=function(){
L.noCloneEvent=!1
}),H.cloneNode(!0).fireEvent("onclick"),H.detachEvent("onclick",Gb));
P=y.createElement("input");
P.value="t";
P.setAttribute("type","radio");
L.radioValue="t"===P.value;
P.setAttribute("checked",
"checked");
P.setAttribute("name","t");
H.appendChild(P);
fa=y.createDocumentFragment();
fa.appendChild(H.lastChild);
L.checkClone=fa.cloneNode(!0).cloneNode(!0).lastChild.checked;
L.appendChecked=P.checked;
fa.removeChild(P);
fa.appendChild(H);
if(H.attachEvent)for(Ya in{
submit:!0,change:!0,focusin:!0
})Fa="on"+Ya,(qa=Fa in H)||(H.setAttribute(Fa,"return;
"),qa="function"==typeof H[Fa]),L[Ya+"Bubbles"]=qa;
Xa=(g(function(){
var c,t,d,j,g=y.getElementsByTagName("body")[0];
g&&(c=y.createElement("div"),c.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",g.insertBefore(c,g.firstChild),t=y.createElement("div"),c.appendChild(t),t.innerHTML="<table><tr><td></td><td>t</td></tr></table>",d=t.getElementsByTagName("td"),d[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",qa=0===d[0].offsetHeight,d[0].style.display="",d[1].style.display="none",L.reliableHiddenOffsets=qa&&0===d[0].offsetHeight,t.innerHTML="",t.style.cssText="box-sizing:border-box;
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
L.boxSizing=4===t.offsetWidth,L.doesNotIncludeMarginInBodyOffset=1!==g.offsetTop,b.getComputedStyle&&(L.pixelPosition="1%"!==(b.getComputedStyle(t,null)||{

}).top,L.boxSizingReliable="4px"===(b.getComputedStyle(t,null)||{
width:"4px"
}).width,j=y.createElement("div"),j.style.cssText=t.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",j.style.marginRight=j.style.width="0",t.style.width="1px",t.appendChild(j),L.reliableMarginRight=!parseFloat((b.getComputedStyle(j,null)||{

}).marginRight)),
"undefined"!=typeof t.style.zoom&&(t.innerHTML="",t.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",L.inlineBlockNeedsLayout=3===t.offsetWidth,t.style.display="block",t.style.overflow="visible",t.innerHTML="<div></div>",t.firstChild.style.width="5px",L.shrinkWrapBlocks=3!==t.offsetWidth,c.style.zoom=1),g.removeChild(c))
}),fa.removeChild(H),Ca=ea=Da=Ea=P=fa=H=null,L)
}Lc.support=Xa;
var qc=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,pc=/([A-Z])/g;

g.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(g.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(b){
return b=b.nodeType?g.cache[b[g.expando]]:b[g.expando],!!b&&!f(b)
},data:function(b,t,d,j){
if(g.acceptData(b)){
var e,f,l=g.expando,p="string"==typeof t,q=b.nodeType,m=q?g.cache:b,r=q?b[l]:b[l]&&l;
if(r&&m[r]&&(j||m[r].data)||!(p&&d===c)){
r||(q?b[l]=r=g.deletedIds.pop()||g.guid++:r=l);
m[r]||(m[r]={

},
q||(m[r].toJSON=g.noop));
if("object"==typeof t||"function"==typeof t)j?m[r]=g.extend(m[r],t):m[r].data=g.extend(m[r].data,t);
return e=m[r],j||(e.data||(e.data={

}),e=e.data),d!==c&&(e[g.camelCase(t)]=d),p?(f=e[t],null==f&&(f=e[g.camelCase(t)])):f=e,f
}
}
},removeData:function(b,c,d){
if(g.acceptData(b)){
var j,e,l,p=b.nodeType,q=p?g.cache:b,m=p?b[g.expando]:g.expando;
if(q[m]){
if(c&&(j=d?q[m]:q[m].data)){
g.isArray(c)||(c in j?c=[c]:(c=g.camelCase(c),c in j?c=[c]:c=c.split(" ")));
e=0;
for(l=c.length;
e<l;
e++)delete j[c[e]];

if(!(d?f:g.isEmptyObject)(j))return
}if(d||!(delete q[m].data,!f(q[m])))p?g.cleanData([b],!0):g.support.deleteExpando||q!=q.window?delete q[m]:q[m]=null
}
}
},_data:function(b,c,d){
return g.data(b,c,d,!0)
},acceptData:function(b){
var c=b.nodeName&&g.noData[b.nodeName.toLowerCase()];
return!c||!0!==c&&b.getAttribute("classid")===c
}
});
g.fn.extend({
data:function(b,t){
var j,e,f,l,p,q=this[0],m=0,r=null;
if(b===c){
if(this.length&&(r=g.data(q),1===q.nodeType&&!g._data(q,"parsedAttrs"))){
f=q.attributes;
for(p=f.length;
m<
p;
m++)l=f[m].name,l.indexOf("data-")||(l=g.camelCase(l.substring(5)),d(q,l,r[l]));
g._data(q,"parsedAttrs",!0)
}return r
}return"object"==typeof b?this.each(function(){
g.data(this,b)
}):(j=b.split(".",2),j[1]=j[1]?"."+j[1]:"",e=j[1]+"!",g.access(this,function(t){
if(t===c)return r=this.triggerHandler("getData"+e,[j[0]]),r===c&&q&&(r=g.data(q,b),r=d(q,b,r)),r===c&&j[1]?this.data(j[0]):r;
j[1]=t;
this.each(function(){
var c=g(this);
c.triggerHandler("setData"+e,j);
g.data(this,b,t);
c.triggerHandler("changeData"+
e,j)
})
},null,t,1<arguments.length,null,!1))
},removeData:function(b){
return this.each(function(){
g.removeData(this,b)
})
}
});
g.extend({
queue:function(b,c,d){
var j;
if(b)return c=(c||"fx")+"queue",j=g._data(b,c),d&&(!j||g.isArray(d)?j=g._data(b,c,g.makeArray(d)):j.push(d)),j||[]
},dequeue:function(b,c){
c=c||"fx";
var d=g.queue(b,c),j=d.length,e=d.shift(),f=g._queueHooks(b,c),l=function(){
g.dequeue(b,c)
};
"inprogress"===e&&(e=d.shift(),j--);
e&&("fx"===c&&d.unshift("inprogress"),delete f.stop,e.call(b,l,f));

!j&&f&&f.empty.fire()
},_queueHooks:function(b,c){
var d=c+"queueHooks";
return g._data(b,d)||g._data(b,d,{
empty:g.Callbacks("once memory").add(function(){
g.removeData(b,c+"queue",!0);
g.removeData(b,d,!0)
})
})
}
});
g.fn.extend({
queue:function(b,d){
var j=2;
return"string"!=typeof b&&(d=b,b="fx",j--),arguments.length<j?g.queue(this[0],b):d===c?this:this.each(function(){
var c=g.queue(this,b,d);
g._queueHooks(this,b);
"fx"===b&&"inprogress"!==c[0]&&g.dequeue(this,b)
})
},dequeue:function(b){
return this.each(function(){
g.dequeue(this,
b)
})
},delay:function(b,c){
return b=g.fx?g.fx.speeds[b]||b:b,c=c||"fx",this.queue(c,function(c,d){
var t=setTimeout(c,b);
d.stop=function(){
clearTimeout(t)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,d){
var j,e=1,f=g.Deferred(),l=this,p=this.length,q=function(){
--e||f.resolveWith(l,[l])
};
"string"!=typeof b&&(d=b,b=c);
for(b=b||"fx";
p--;
)(j=g._data(l[p],b+"queueHooks"))&&j.empty&&(e++,j.empty.add(q));
return q(),f.promise(d)
}
});
var Y,Hb,Ib,Jb=/[\t\r\n]/g,Mc=/\r/g,Nc=/^(?:button|input)$/i,
Oc=/^(?:button|input|object|select|textarea)$/i,Pc=/^a(?:rea|)$/i,Kb=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Lb=g.support.getSetAttribute;
g.fn.extend({
attr:function(b,c){
return g.access(this,g.attr,b,c,1<arguments.length)
},removeAttr:function(b){
return this.each(function(){
g.removeAttr(this,b)
})
},prop:function(b,c){
return g.access(this,g.prop,b,c,1<arguments.length)
},removeProp:function(b){
return b=g.propFix[b]||
b,this.each(function(){
try{
this[b]=c,delete this[b]
}catch(d){

}
})
},addClass:function(b){
var c,d,j,e,f,l,p;
if(g.isFunction(b))return this.each(function(c){
g(this).addClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b){
c=b.split(da);
d=0;
for(j=this.length;
d<j;
d++)if(e=this[d],1===e.nodeType)if(!e.className&&1===c.length)e.className=b;
else{
f=" "+e.className+" ";
l=0;
for(p=c.length;
l<p;
l++)0>f.indexOf(" "+c[l]+" ")&&(f+=c[l]+" ");
e.className=g.trim(f)
}
}return this
},removeClass:function(b){
var d,
j,e,f,l,p,q;
if(g.isFunction(b))return this.each(function(c){
g(this).removeClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b||b===c){
d=(b||"").split(da);
p=0;
for(q=this.length;
p<q;
p++)if(e=this[p],1===e.nodeType&&e.className){
j=(" "+e.className+" ").replace(Jb," ");
f=0;
for(l=d.length;
f<l;
f++)for(;
0<=j.indexOf(" "+d[f]+" ");
)j=j.replace(" "+d[f]+" "," ");
e.className=b?g.trim(j):""
}
}return this
},toggleClass:function(b,c){
var d=typeof b,j="boolean"==typeof c;
return g.isFunction(b)?this.each(function(d){
g(this).toggleClass(b.call(this,
d,this.className,c),c)
}):this.each(function(){
if("string"===d)for(var e,f=0,l=g(this),p=c,q=b.split(da);
e=q[f++];
)p=j?p:!l.hasClass(e),l[p?"addClass":"removeClass"](e);
else if("undefined"===d||"boolean"===d)this.className&&g._data(this,"__className__",this.className),this.className=this.className||!1===b?"":g._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var c=0,d=this.length;
c<d;
c++)if(1===this[c].nodeType&&0<=(" "+this[c].className+" ").replace(Jb," ").indexOf(b))return!0;

return!1
},val:function(b){
var d,j,e,f=this[0];
if(arguments.length)return e=g.isFunction(b),this.each(function(j){
var u,f=g(this);
if(1===this.nodeType&&(e?u=b.call(this,j,f.val()):u=b,null==u?u="":"number"==typeof u?u+="":g.isArray(u)&&(u=g.map(u,function(b){
return null==b?"":b+""
})),d=g.valHooks[this.type]||g.valHooks[this.nodeName.toLowerCase()],!d||!("set"in d)||d.set(this,u,"value")===c))this.value=u
});
if(f)return d=g.valHooks[f.type]||g.valHooks[f.nodeName.toLowerCase()],d&&"get"in d&&(j=d.get(f,
"value"))!==c?j:(j=f.value,"string"==typeof j?j.replace(Mc,""):null==j?"":j)
}
});
g.extend({
valHooks:{
option:{
get:function(b){
var c=b.attributes.value;
return!c||c.specified?b.value:b.text
}
},select:{
get:function(b){
var c,d,j=b.selectedIndex,e=[],f=b.options,l="select-one"===b.type;
if(0>j)return null;
b=l?j:0;
for(d=l?j+1:f.length;
b<d;
b++)if(c=f[b],c.selected&&(g.support.optDisabled?!c.disabled:null===c.getAttribute("disabled"))&&(!c.parentNode.disabled||!g.nodeName(c.parentNode,"optgroup"))){
c=g(c).val();

if(l)return c;
e.push(c)
}return l&&!e.length&&f.length?g(f[j]).val():e
},set:function(b,c){
var d=g.makeArray(c);
return g(b).find("option").each(function(){
this.selected=0<=g.inArray(g(this).val(),d)
}),d.length||(b.selectedIndex=-1),d
}
}
},attrFn:{

},attr:function(b,d,j,e){
var f,l,p=b.nodeType;
if(b&&!(3===p||8===p||2===p)){
if(e&&g.isFunction(g.fn[d]))return g(b)[d](j);
if("undefined"==typeof b.getAttribute)return g.prop(b,d,j);
(e=1!==p||!g.isXMLDoc(b))&&(d=d.toLowerCase(),l=g.attrHooks[d]||(Kb.test(d)?Hb:
Y));
if(j!==c){
if(null===j){
g.removeAttr(b,d);
return
}return l&&"set"in l&&e&&(f=l.set(b,j,d))!==c?f:(b.setAttribute(d,j+""),j)
}return l&&"get"in l&&e&&null!==(f=l.get(b,d))?f:(f=b.getAttribute(d),null===f?c:f)
}
},removeAttr:function(b,c){
var d,j,e,f,l=0;
if(c&&1===b.nodeType)for(j=c.split(da);
l<j.length;
l++)(e=j[l])&&(d=g.propFix[e]||e,f=Kb.test(e),f||g.attr(b,e,""),b.removeAttribute(Lb?e:d),f&&d in b&&(b[d]=!1))
},attrHooks:{
type:{
set:function(b,c){
if(Nc.test(b.nodeName)&&b.parentNode)g.error("type property can't be changed");

else if(!g.support.radioValue&&"radio"===c&&g.nodeName(b,"input")){
var d=b.value;
return b.setAttribute("type",c),d&&(b.value=d),c
}
}
},value:{
get:function(b,c){
return Y&&g.nodeName(b,"button")?Y.get(b,c):c in b?b.value:null
},set:function(b,c,d){
if(Y&&g.nodeName(b,"button"))return Y.set(b,c,d);
b.value=c
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",usemap:"useMap",
frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,d,j){
var e,f,l,p=b.nodeType;
if(b&&!(3===p||8===p||2===p))return l=1!==p||!g.isXMLDoc(b),l&&(d=g.propFix[d]||d,f=g.propHooks[d]),j!==c?f&&"set"in f&&(e=f.set(b,j,d))!==c?e:b[d]=j:f&&"get"in f&&null!==(e=f.get(b,d))?e:b[d]
},propHooks:{
tabIndex:{
get:function(b){
var d=b.getAttributeNode("tabindex");
return d&&d.specified?parseInt(d.value,10):Oc.test(b.nodeName)||Pc.test(b.nodeName)&&b.href?0:c
}
}
}
});
Hb={
get:function(b,d){
var j,
e=g.prop(b,d);
return!0===e||"boolean"!=typeof e&&(j=b.getAttributeNode(d))&&!1!==j.nodeValue?d.toLowerCase():c
},set:function(b,c,d){
var j;
return!1===c?g.removeAttr(b,d):(j=g.propFix[d]||d,j in b&&(b[j]=!0),b.setAttribute(d,d.toLowerCase())),d
}
};
Lb||(Ib={
name:!0,id:!0,coords:!0
},Y=g.valHooks.button={
get:function(b,d){
var j;
return j=b.getAttributeNode(d),j&&(Ib[d]?""!==j.value:j.specified)?j.value:c
},set:function(b,c,d){
var j=b.getAttributeNode(d);
return j||(j=y.createAttribute(d),b.setAttributeNode(j)),
j.value=c+""
}
},g.each(["width","height"],function(b,c){
g.attrHooks[c]=g.extend(g.attrHooks[c],{
set:function(b,A){
if(""===A)return b.setAttribute(c,"auto"),A
}
})
}),g.attrHooks.contenteditable={
get:Y.get,set:function(b,c,d){
""===c&&(c="false");
Y.set(b,c,d)
}
});
g.support.hrefNormalized||g.each(["href","src","width","height"],function(b,d){
g.attrHooks[d]=g.extend(g.attrHooks[d],{
get:function(b){
b=b.getAttribute(d,2);
return null===b?c:b
}
})
});
g.support.style||(g.attrHooks.style={
get:function(b){
return b.style.cssText.toLowerCase()||
c
},set:function(b,c){
return b.style.cssText=c+""
}
});
g.support.optSelected||(g.propHooks.selected=g.extend(g.propHooks.selected,{
get:function(b){
b=b.parentNode;
return b&&(b.selectedIndex,b.parentNode&&b.parentNode.selectedIndex),null
}
}));
g.support.enctype||(g.propFix.enctype="encoding");
g.support.checkOn||g.each(["radio","checkbox"],function(){
g.valHooks[this]={
get:function(b){
return null===b.getAttribute("value")?"on":b.value
}
}
});
g.each(["radio","checkbox"],function(){
g.valHooks[this]=g.extend(g.valHooks[this],
{
set:function(b,c){
if(g.isArray(c))return b.checked=0<=g.inArray(g(b).val(),c)
}
})
});
var Za=/^(?:textarea|input|select)$/i,Mb=/^([^\.]*|)(?:\.(.+)|)$/,Qc=/(?:^|\s)hover(\.\S+|)\b/,Rc=/^key/,Sc=/^(?:mouse|contextmenu)|click/,Nb=/^(?:focusinfocus|focusoutblur)$/,Ob=function(b){
return g.event.special.hover?b:b.replace(Qc,"mouseenter$1 mouseleave$1")
};
g.event={
add:function(b,d,j,e,f){
var l,p,q,m,r,s,n,v,x;
if(!(3===b.nodeType||8===b.nodeType||!d||!j||!(l=g._data(b)))){
j.handler&&(n=j,j=n.handler,f=n.selector);

j.guid||(j.guid=g.guid++);
(q=l.events)||(l.events=q={

});
(p=l.handle)||(l.handle=p=function(b){
return"undefined"!=typeof g&&(!b||g.event.triggered!==b.type)?g.event.dispatch.apply(p.elem,arguments):c
},p.elem=b);
d=g.trim(Ob(d)).split(" ");
for(l=0;
l<d.length;
l++){
m=Mb.exec(d[l])||[];
r=m[1];
s=(m[2]||"").split(".").sort();
x=g.event.special[r]||{

};
r=(f?x.delegateType:x.bindType)||r;
x=g.event.special[r]||{

};
m=g.extend({
type:r,origType:m[1],data:e,handler:j,guid:j.guid,selector:f,needsContext:f&&g.expr.match.needsContext.test(f),
namespace:s.join(".")
},n);
v=q[r];
if(!v&&(v=q[r]=[],v.delegateCount=0,!x.setup||!1===x.setup.call(b,e,s,p)))b.addEventListener?b.addEventListener(r,p,!1):b.attachEvent&&b.attachEvent("on"+r,p);
x.add&&(x.add.call(b,m),m.handler.guid||(m.handler.guid=j.guid));
f?v.splice(v.delegateCount++,0,m):v.push(m);
g.event.global[r]=!0
}b=null
}
},global:{

},remove:function(b,c,d,j,e){
var f,l,p,q,m,r,s,n,v,x,z=g.hasData(b)&&g._data(b);
if(z&&(s=z.events)){
c=g.trim(Ob(c||"")).split(" ");
for(f=0;
f<c.length;
f++)if(l=Mb.exec(c[f])||
[],p=q=l[1],l=l[2],p){
n=g.event.special[p]||{

};
p=(j?n.delegateType:n.bindType)||p;
v=s[p]||[];
m=v.length;
l=l?RegExp("(^|\\.)"+l.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(r=0;
r<v.length;
r++)x=v[r],(e||q===x.origType)&&(!d||d.guid===x.guid)&&(!l||l.test(x.namespace))&&(!j||j===x.selector||"**"===j&&x.selector)&&(v.splice(r--,1),x.selector&&v.delegateCount--,n.remove&&n.remove.call(b,x));
0===v.length&&m!==v.length&&((!n.teardown||!1===n.teardown.call(b,l,z.handle))&&g.removeEvent(b,
p,z.handle),delete s[p])
}else for(p in s)g.event.remove(b,p+c[f],d,j,!0);
g.isEmptyObject(s)&&(delete z.handle,g.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(d,j,e,f){
if(!e||3!==e.nodeType&&8!==e.nodeType){
var l,p,q,m,r,s,n,v=d.type||d;
m=[];
if(!Nb.test(v+g.event.triggered)&&(0<=v.indexOf("!")&&(v=v.slice(0,-1),l=!0),0<=v.indexOf(".")&&(m=v.split("."),v=m.shift(),m.sort()),e&&!g.event.customEvent[v]||g.event.global[v]))if(d="object"==typeof d?d[g.expando]?
d:new g.Event(v,d):new g.Event(v),d.type=v,d.isTrigger=!0,d.exclusive=l,d.namespace=m.join("."),d.namespace_re=d.namespace?RegExp("(^|\\.)"+m.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,m=0>v.indexOf(":")?"on"+v:"",e){
if(d.result=c,d.target||(d.target=e),j=null!=j?g.makeArray(j):[],j.unshift(d),r=g.event.special[v]||{

},!(r.trigger&&!1===r.trigger.apply(e,j))){
n=[[e,r.bindType||v]];
if(!f&&!r.noBubble&&!g.isWindow(e)){
p=r.delegateType||v;
l=Nb.test(p+v)?e:e.parentNode;
for(q=e;
l;
l=l.parentNode)n.push([l,p]),
q=l;
q===(e.ownerDocument||y)&&n.push([q.defaultView||q.parentWindow||b,p])
}for(p=0;
p<n.length&&!d.isPropagationStopped();
p++)l=n[p][0],d.type=n[p][1],(s=(g._data(l,"events")||{

})[d.type]&&g._data(l,"handle"))&&s.apply(l,j),(s=m&&l[m])&&g.acceptData(l)&&s.apply&&!1===s.apply(l,j)&&d.preventDefault();
return d.type=v,!f&&!d.isDefaultPrevented()&&(!r._default||!1===r._default.apply(e.ownerDocument,j))&&("click"!==v||!g.nodeName(e,"a"))&&g.acceptData(e)&&m&&e[v]&&("focus"!==v&&"blur"!==v||0!==d.target.offsetWidth)&&
!g.isWindow(e)&&(q=e[m],q&&(e[m]=null),g.event.triggered=v,e[v](),g.event.triggered=c,q&&(e[m]=q)),d.result
}
}else for(p in e=g.cache,e)e[p].events&&e[p].events[v]&&g.event.trigger(d,j,e[p].handle.elem,!0)
}
},dispatch:function(d){
d=g.event.fix(d||b.event);
var j,e,f,l,p,q,m=(g._data(this,"events")||{

})[d.type]||[],r=m.delegateCount,s=W.call(arguments),n=!d.exclusive&&!d.namespace,v=g.event.special[d.type]||{

},x=[];
s[0]=d;
d.delegateTarget=this;
if(!(v.preDispatch&&!1===v.preDispatch.call(this,d))){
if(r&&
(!d.button||"click"!==d.type))for(e=d.target;
e!=this;
e=e.parentNode||this)if(!0!==e.disabled||"click"!==d.type){
l={

};
p=[];
for(j=0;
j<r;
j++)f=m[j],q=f.selector,l[q]===c&&(l[q]=f.needsContext?0<=g(q,this).index(e):g.find(q,this,null,[e]).length),l[q]&&p.push(f);
p.length&&x.push({
elem:e,matches:p
})
}m.length>r&&x.push({
elem:this,matches:m.slice(r)
});
for(j=0;
j<x.length&&!d.isPropagationStopped();
j++){
l=x[j];
d.currentTarget=l.elem;
for(e=0;
e<l.matches.length&&!d.isImmediatePropagationStopped();
e++)if(f=l.matches[e],
n||!d.namespace&&!f.namespace||d.namespace_re&&d.namespace_re.test(f.namespace))d.data=f.data,d.handleObj=f,f=((g.event.special[f.origType]||{

}).handle||f.handler).apply(l.elem,s),f!==c&&(d.result=f,!1===f&&(d.preventDefault(),d.stopPropagation()))
}return v.postDispatch&&v.postDispatch.call(this,d),d.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,c){
return null==b.which&&(b.which=null!=c.charCode?c.charCode:c.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,d){
var j,e,g,f=d.button,l=d.fromElement;
return null==b.pageX&&null!=d.clientX&&(j=b.target.ownerDocument||y,e=j.documentElement,g=j.body,b.pageX=d.clientX+(e&&e.scrollLeft||g&&g.scrollLeft||0)-(e&&e.clientLeft||
g&&g.clientLeft||0),b.pageY=d.clientY+(e&&e.scrollTop||g&&g.scrollTop||0)-(e&&e.clientTop||g&&g.clientTop||0)),!b.relatedTarget&&l&&(b.relatedTarget=l===b.target?d.toElement:l),!b.which&&f!==c&&(b.which=f&1?1:f&2?3:f&4?2:0),b
}
},fix:function(b){
if(b[g.expando])return b;
var c,d,j=b,e=g.event.fixHooks[b.type]||{

},f=e.props?this.props.concat(e.props):this.props;
b=g.Event(j);
for(c=f.length;
c;
)d=f[--c],b[d]=j[d];
return b.target||(b.target=j.srcElement||y),3===b.target.nodeType&&(b.target=b.target.parentNode),
b.metaKey=!!b.metaKey,e.filter?e.filter(b,j):b
},special:{
load:{
noBubble:!0
},focus:{
delegateType:"focusin"
},blur:{
delegateType:"focusout"
},beforeunload:{
setup:function(b,c,d){
g.isWindow(this)&&(this.onbeforeunload=d)
},teardown:function(b,c){
this.onbeforeunload===c&&(this.onbeforeunload=null)
}
}
},simulate:function(b,c,d,j){
b=g.extend(new g.Event,d,{
type:b,isSimulated:!0,originalEvent:{

}
});
j?g.event.trigger(b,null,c):g.event.dispatch.call(c,b);
b.isDefaultPrevented()&&d.preventDefault()
}
};
g.event.handle=
g.event.dispatch;
g.removeEvent=y.removeEventListener?function(b,c,d){
b.removeEventListener&&b.removeEventListener(c,d,!1)
}:function(b,c,d){
c="on"+c;
b.detachEvent&&("undefined"==typeof b[c]&&(b[c]=null),b.detachEvent(c,d))
};
g.Event=function(b,c){
if(this instanceof g.Event)b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?l:e):this.type=b,c&&g.extend(this,c),this.timeStamp=b&&b.timeStamp||g.now(),
this[g.expando]=!0;
else return new g.Event(b,c)
};
g.Event.prototype={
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
},isDefaultPrevented:e,isPropagationStopped:e,isImmediatePropagationStopped:e
};

g.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(b,c){
g.event.special[b]={
delegateType:c,bindType:c,handle:function(b){
var d,j=b.relatedTarget,A=b.handleObj;
if(!j||j!==this&&!g.contains(this,j))b.type=A.origType,d=A.handler.apply(this,arguments),b.type=c;
return d
}
}
});
g.support.submitBubbles||(g.event.special.submit={
setup:function(){
if(g.nodeName(this,"form"))return!1;
g.event.add(this,"click._submit keypress._submit",function(b){
b=b.target;
(b=g.nodeName(b,"input")||g.nodeName(b,"button")?
b.form:c)&&!g._data(b,"_submit_attached")&&(g.event.add(b,"submit._submit",function(b){
b._submit_bubble=!0
}),g._data(b,"_submit_attached",!0))
})
},postDispatch:function(b){
b._submit_bubble&&(delete b._submit_bubble,this.parentNode&&!b.isTrigger&&g.event.simulate("submit",this.parentNode,b,!0))
},teardown:function(){
if(g.nodeName(this,"form"))return!1;
g.event.remove(this,"._submit")
}
});
g.support.changeBubbles||(g.event.special.change={
setup:function(){
if(Za.test(this.nodeName)){
if("checkbox"===this.type||
"radio"===this.type)g.event.add(this,"propertychange._change",function(b){
"checked"===b.originalEvent.propertyName&&(this._just_changed=!0)
}),g.event.add(this,"click._change",function(b){
this._just_changed&&!b.isTrigger&&(this._just_changed=!1);
g.event.simulate("change",this,b,!0)
});
return!1
}g.event.add(this,"beforeactivate._change",function(b){
b=b.target;
Za.test(b.nodeName)&&!g._data(b,"_change_attached")&&(g.event.add(b,"change._change",function(b){
this.parentNode&&!b.isSimulated&&!b.isTrigger&&
g.event.simulate("change",this.parentNode,b,!0)
}),g._data(b,"_change_attached",!0))
})
},handle:function(b){
var c=b.target;
if(this!==c||b.isSimulated||b.isTrigger||"radio"!==c.type&&"checkbox"!==c.type)return b.handleObj.handler.apply(this,arguments)
},teardown:function(){
return g.event.remove(this,"._change"),!Za.test(this.nodeName)
}
});
g.support.focusinBubbles||g.each({
focus:"focusin",blur:"focusout"
},function(b,c){
var d=0,j=function(b){
g.event.simulate(c,b.target,g.event.fix(b),!0)
};
g.event.special[c]=
{
setup:function(){
0===d++&&y.addEventListener(b,j,!0)
},teardown:function(){
0===--d&&y.removeEventListener(b,j,!0)
}
}
});
g.fn.extend({
on:function(b,d,j,f,l){
var p,q;
if("object"==typeof b){
"string"!=typeof d&&(j=j||d,d=c);
for(q in b)this.on(q,d,j,b[q],l);
return this
}null==j&&null==f?(f=d,j=d=c):null==f&&("string"==typeof d?(f=j,j=c):(f=j,j=d,d=c));
if(!1===f)f=e;
else if(!f)return this;
return 1===l&&(p=f,f=function(b){
return g().off(b),p.apply(this,arguments)
},f.guid=p.guid||(p.guid=g.guid++)),this.each(function(){
g.event.add(this,
b,f,j,d)
})
},one:function(b,c,d,j){
return this.on(b,c,d,j,1)
},off:function(b,d,j){
var f,l;
if(b&&b.preventDefault&&b.handleObj)return f=b.handleObj,g(b.delegateTarget).off(f.namespace?f.origType+"."+f.namespace:f.origType,f.selector,f.handler),this;
if("object"==typeof b){
for(l in b)this.off(l,d,b[l]);
return this
}if(!1===d||"function"==typeof d)j=d,d=c;
return!1===j&&(j=e),this.each(function(){
g.event.remove(this,b,j,d)
})
},bind:function(b,c,d){
return this.on(b,null,c,d)
},unbind:function(b,c){
return this.off(b,
null,c)
},live:function(b,c,d){
return g(this.context).on(b,this.selector,c,d),this
},die:function(b,c){
return g(this.context).off(b,this.selector||"**",c),this
},delegate:function(b,c,d,j){
return this.on(c,b,d,j)
},undelegate:function(b,c,d){
return 1===arguments.length?this.off(b,"**"):this.off(c,b||"**",d)
},trigger:function(b,c){
return this.each(function(){
g.event.trigger(b,c,this)
})
},triggerHandler:function(b,c){
if(this[0])return g.event.trigger(b,c,this[0],!0)
},toggle:function(b){
var c=arguments,d=
b.guid||g.guid++,j=0,e=function(d){
var e=(g._data(this,"lastToggle"+b.guid)||0)%j;
return g._data(this,"lastToggle"+b.guid,e+1),d.preventDefault(),c[e].apply(this,arguments)||!1
};
for(e.guid=d;
j<c.length;
)c[j++].guid=d;
return this.click(e)
},hover:function(b,c){
return this.mouseenter(b).mouseleave(c||b)
}
});
g.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),
function(b,c){
g.fn[c]=function(b,d){
return null==d&&(d=b,b=null),0<arguments.length?this.on(c,null,b,d):this.trigger(c)
};
Rc.test(c)&&(g.event.fixHooks[c]=g.event.keyHooks);
Sc.test(c)&&(g.event.fixHooks[c]=g.event.mouseHooks)
});
var Tc=b,E=function(b,c,d,j){
d=d||[];
c=c||T;
var e,f,g,l,p=c.nodeType;
if(!b||"string"!=typeof b)return d;
if(1!==p&&9!==p)return[];
g=Ga(c);
if(!g&&!j&&(e=Uc.exec(b)))if(l=e[1])if(9===p){
f=c.getElementById(l);
if(!f||!f.parentNode)return d;
if(f.id===l)return d.push(f),d
}else{
if(c.ownerDocument&&
(f=c.ownerDocument.getElementById(l))&&Pb(c,f)&&f.id===l)return d.push(f),d
}else{
if(e[2])return la.apply(d,ma.call(c.getElementsByTagName(b),0)),d;
if((l=e[3])&&Qb&&c.getElementsByClassName)return la.apply(d,ma.call(c.getElementsByClassName(l),0)),d
}return $a(b.replace(Ha,"$1"),c,d,j,g)
},ra=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===b
}
},Rb=function(b){
return function(c){
var d=c.nodeName.toLowerCase();
return("input"===d||"button"===d)&&c.type===b
}
},ga=function(b){
return U(function(c){
return c=
+c,U(function(d,j){
for(var e,f=b([],d.length,c),g=f.length;
g--;
)d[e=f[g]]&&(d[e]=!(j[e]=d[e]))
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
var d,j,e,f,g,l,p;
if(g=Sb[I][b])return c?0:g.slice(0);
g=b;
l=[];
for(p=J.preFilter;
g;
){
if(!d||(j=Vc.exec(g)))j&&(g=g.slice(j[0].length)),l.push(e=[]);
d=!1;
if(j=Wc.exec(g))e.push(d=new Tb(j.shift())),g=g.slice(d.length),d.type=j[0].replace(Ha," ");
for(f in J.filter)(j=Ja[f].exec(g))&&
(!p[f]||(j=p[f](j,T,!0)))&&(e.push(d=new Tb(j.shift())),g=g.slice(d.length),d.type=f,d.matches=j);
if(!d)break
}return c?g.length:g?E.error(b):Sb(b,l).slice(0)
},bb=function(b,c,d){
var j=c.dir,e=d&&"parentNode"===c.dir,f=Xc++;
return c.first?function(c,d,f){
for(;
c=c[j];
)if(e||1===c.nodeType)return b(c,d,f)
}:function(c,d,g){
if(g)for(;
c=c[j];
){
if((e||1===c.nodeType)&&b(c,d,g))return c
}else for(var t,l=sa+" "+f+" ",p=l+ab;
c=c[j];
)if(e||1===c.nodeType){
if((t=c[I])===p)return c.sizset;
if("string"==typeof t&&
0===t.indexOf(l)){
if(c.sizset)return c
}else{
c[I]=p;
if(b(c,d,g))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},cb=function(b){
return 1<b.length?function(c,d,j){
for(var e=b.length;
e--;
)if(!b[e](c,d,j))return!1;
return!0
}:b[0]
},La=function(b,c,d,j,e){
for(var f,g=[],l=0,p=b.length,q=null!=c;
l<p;
l++)if(f=b[l])if(!d||d(f,j,e))g.push(f),q&&c.push(l);
return g
},db=function(b,c,d,j,e,f){
return j&&!j[I]&&(j=db(j)),e&&!e[I]&&(e=db(e,f)),U(function(f,g,l,p){
if(!f||!e){
var q,m,r=[],s=[],n=g.length;
if(!(m=f)){
m=c||"*";
var v=
l.nodeType?[l]:l,K=[];
q=0;
for(var x=v.length;
q<x;
q++)E(m,v[q],K,f);
m=K
}v=b&&(f||!c)?La(m,r,b,l,p):m;
K=d?e||(f?b:n||j)?[]:g:v;
d&&d(v,K,l,p);
if(j){
m=La(K,s);
j(m,[],l,p);
for(l=m.length;
l--;
)if(q=m[l])K[s[l]]=!(v[s[l]]=q)
}if(f)for(l=b&&K.length;
l--;
){
if(q=K[l])f[r[l]]=!(g[r[l]]=q)
}else K=La(K===g?K.splice(n,K.length):K),e?e(null,g,K,p):la.apply(g,K)
}
})
},eb=function(b){
var c,d,j,e=b.length,f=J.relative[b[0].type];
d=f||J.relative[" "];
for(var g=f?1:0,l=bb(function(b){
return b===c
},d,!0),p=bb(function(b){
return-1<
Ub.call(c,b)
},d,!0),q=[function(b,d,j){
return!f&&(j||d!==Ma)||((c=d).nodeType?l(b,d,j):p(b,d,j))
}];
g<e;
g++)if(d=J.relative[b[g].type])q=[bb(cb(q),d)];
else{
d=J.filter[b[g].type].apply(null,b[g].matches);
if(d[I]){
for(j=++g;
j<e&&!J.relative[b[j].type];
j++);
return db(1<g&&cb(q),1<g&&b.slice(0,g-1).join("").replace(Ha,"$1"),d,g<j&&eb(b.slice(g,j)),j<e&&eb(b=b.slice(j)),j<e&&b.join(""))
}q.push(d)
}return cb(q)
},$a=function(b,c,d,j,e){
var f,g,l,p,q=Ka(b);
if(!j&&1===q.length){
g=q[0]=q[0].slice(0);
if(2<g.length&&
"ID"===(l=g[0]).type&&9===c.nodeType&&!e&&J.relative[g[1].type]){
c=J.find.ID(l.matches[0].replace(ha,""),c,e)[0];
if(!c)return d;
b=b.slice(g.shift().length)
}for(f=Ja.POS.test(b)?-1:g.length-1;
0<=f;
f--){
l=g[f];
if(J.relative[p=l.type])break;
if(p=J.find[p])if(j=p(l.matches[0].replace(ha,""),fb.test(g[0].type)&&c.parentNode||c,e)){
g.splice(f,1);
b=j.length&&g.join("");
if(!b)return la.apply(d,ma.call(j,0)),d;
break
}
}
}return gb(b,q)(j,c,e,d,fb.test(b)),d
},Vb=function(){

},ab,hb,J,Na,Ga,Pb,gb,ib,ta,Ma,Wb=!0,
I=("sizcache"+Math.random()).replace(".",""),Tb=String,T=Tc.document,R=T.documentElement,sa=0,Xc=0,Yc=[].pop,la=[].push,ma=[].slice,Ub=[].indexOf||function(b){
for(var c=0,d=this.length;
c<d;
c++)if(this[c]===b)return c;
return-1
},U=function(b,c){
return b[I]=null==c||c,b
},jb=function(){
var b={

},c=[];
return U(function(d,j){
return c.push(d)>J.cacheLength&&delete b[c.shift()],b[d]=j
},b)
},Xb=jb(),Sb=jb(),Yb=jb(),Zb="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",kb=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+Zb+")|[^:]|\\\\.)*|.*))\\)|)",Ha=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Vc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,Wc=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,Zc=RegExp(kb),Uc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,fb=/[\x20\t\r\n\f]*[+~]/,$c=/h\d/i,ad=/input|select|textarea|button/i,ha=/\\(?!\\)/g,
Ja={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+Zb),PSEUDO:RegExp("^"+kb),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
"i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)","i")
},Z=function(b){
var c=T.createElement("div");
try{
return b(c)
}catch(d){
return!1
}finally{

}
},bd=Z(function(b){
return b.appendChild(T.createComment("")),!b.getElementsByTagName("*").length
}),cd=Z(function(b){
return b.innerHTML="<a href='#'></a>",b.firstChild&&"undefined"!==typeof b.firstChild.getAttribute&&"#"===b.firstChild.getAttribute("href")
}),
dd=Z(function(b){
b.innerHTML="<select></select>";
b=typeof b.lastChild.getAttribute("multiple");
return"boolean"!==b&&"string"!==b
}),Qb=Z(function(b){
return b.innerHTML="<div class='hidden e'></div><div class='hidden'></div>",!b.getElementsByClassName||!b.getElementsByClassName("e").length?!1:(b.lastChild.className="e",2===b.getElementsByClassName("e").length)
}),ed=Z(function(b){
b.id=I+0;
b.innerHTML="<a name='"+I+"'></a><div name='"+I+"'></div>";
R.insertBefore(b,R.firstChild);
var c=T.getElementsByName&&
T.getElementsByName(I).length===2+T.getElementsByName(I+0).length;
return hb=!T.getElementById(I),R.removeChild(b),c
});
try{
ma.call(R.childNodes,0)[0].nodeType
}catch(Od){
ma=function(b){
for(var c,d=[];
c=this[b];
b++)d.push(c);
return d
}
}E.matches=function(b,c){
return E(b,null,null,c)
};
E.matchesSelector=function(b,c){
return 0<E(c,null,null,[b]).length
};
Na=E.getText=function(b){
var c,d="",j=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)d+=Na(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[j];
j++)d+=Na(c);
return d
};
Ga=E.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Pb=E.contains=R.contains?function(b,c){
var d=9===b.nodeType?b.documentElement:b,j=c&&c.parentNode;
return b===j||!(!j||!(1===j.nodeType&&d.contains&&d.contains(j)))
}:R.compareDocumentPosition?function(b,c){
return c&&!!(b.compareDocumentPosition(c)&16)
}:function(b,c){
for(;
c=c.parentNode;
)if(c===b)return!0;

return!1
};
E.attr=function(b,c){
var d,j=Ga(b);
return j||(c=c.toLowerCase()),(d=J.attrHandle[c])?d(b):j||dd?b.getAttribute(c):(d=b.getAttributeNode(c),d?"boolean"==typeof b[c]?b[c]?c:null:d.specified?d.value:null:null)
};
J=E.selectors={
cacheLength:50,createPseudo:U,match:Ja,attrHandle:cd?{

}:{
href:function(b){
return b.getAttribute("href",2)
},type:function(b){
return b.getAttribute("type")
}
},find:{
ID:hb?function(b,c,d){
if("undefined"!==typeof c.getElementById&&!d)return(b=c.getElementById(b))&&b.parentNode?
[b]:[]
}:function(b,c,d){
if("undefined"!==typeof c.getElementById&&!d)return(c=c.getElementById(b))?c.id===b||"undefined"!==typeof c.getAttributeNode&&c.getAttributeNode("id").value===b?[c]:void 0:[]
},TAG:bd?function(b,c){
if("undefined"!==typeof c.getElementsByTagName)return c.getElementsByTagName(b)
}:function(b,c){
var d=c.getElementsByTagName(b);
if("*"===b){
for(var j,e=[],f=0;
j=d[f];
f++)1===j.nodeType&&e.push(j);
return e
}return d
},NAME:ed&&function(b,c){
if("undefined"!==typeof c.getElementsByName)return c.getElementsByName(name)
},
CLASS:Qb&&function(b,c,d){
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
return b[1]=b[1].replace(ha,""),b[3]=(b[4]||b[5]||"").replace(ha,""),"~="===b[2]&&(b[3]=" "+b[3]+" "),b.slice(0,4)
},CHILD:function(b){
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||E.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&E.error(b[0]),b
},PSEUDO:function(b){
var c,d;
if(Ja.CHILD.test(b[0]))return null;
if(b[3])b[2]=b[3];
else if(c=b[4])Zc.test(c)&&(d=Ka(c,!0))&&(d=c.indexOf(")",c.length-d)-c.length)&&(c=c.slice(0,d),b[0]=b[0].slice(0,d)),b[2]=c;
return b.slice(0,3)
}
},filter:{
ID:hb?function(b){
return b=b.replace(ha,""),function(c){
return c.getAttribute("id")===b
}
}:function(b){
return b=b.replace(ha,""),function(c){
return(c="undefined"!==typeof c.getAttributeNode&&
c.getAttributeNode("id"))&&c.value===b
}
},TAG:function(b){
return"*"===b?function(){
return!0
}:(b=b.replace(ha,"").toLowerCase(),function(c){
return c.nodeName&&c.nodeName.toLowerCase()===b
})
},CLASS:function(b){
var c=Xb[I][b];
return c||(c=Xb(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
return c.test(b.className||"undefined"!==typeof b.getAttribute&&b.getAttribute("class")||"")
}
},ATTR:function(b,c,d){
return function(j){
j=E.attr(j,b);
return null==j?"!="===c:c?(j+="","="===
c?j===d:"!="===c?j!==d:"^="===c?d&&0===j.indexOf(d):"*="===c?d&&-1<j.indexOf(d):"$="===c?d&&j.substr(j.length-d.length)===d:"~="===c?-1<(" "+j+" ").indexOf(d):"|="===c?j===d||j.substr(0,d.length+1)===d+"-":!1):!0
}
},CHILD:function(b,c,d,j){
return"nth"===b?function(b){
var c,e;
c=b.parentNode;
if(1===d&&0===j)return!0;
if(c){
e=0;
for(c=c.firstChild;
c&&!(1===c.nodeType&&(e++,b===c));
c=c.nextSibling);

}return e-=j,e===d||0===e%d&&0<=e/d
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
var d,j=J.pseudos[b]||J.setFilters[b.toLowerCase()]||E.error("unsupported pseudo: "+b);
return j[I]?j(c):1<j.length?(d=[b,b,"",c],J.setFilters.hasOwnProperty(b.toLowerCase())?U(function(b,d){
for(var e,f=j(b,c),g=f.length;
g--;
)e=Ub.call(b,f[g]),b[e]=!(d[e]=f[g])
}):function(b){
return j(b,0,d)
}):j
}
},pseudos:{
not:U(function(b){
var c=[],d=[],j=gb(b.replace(Ha,"$1"));

return j[I]?U(function(b,c,d,e){
e=j(b,null,e,[]);
for(var f=b.length;
f--;
)if(d=e[f])b[f]=!(c[f]=d)
}):function(b,e,f){
return c[0]=b,j(c,null,f,d),!d.pop()
}
}),has:U(function(b){
return function(c){
return 0<E(b,c).length
}
}),contains:U(function(b){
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
return!J.pseudos.empty(b)
},empty:function(b){
var c;
for(b=b.firstChild;
b;
){
if("@"<b.nodeName||3===(c=b.nodeType)||4===c)return!1;
b=b.nextSibling
}return!0
},header:function(b){
return $c.test(b.nodeName)
},text:function(b){
var c,d;
return"input"===b.nodeName.toLowerCase()&&"text"===(c=b.type)&&(null==(d=b.getAttribute("type"))||d.toLowerCase()===c)
},radio:ra("radio"),checkbox:ra("checkbox"),
file:ra("file"),password:ra("password"),image:ra("image"),submit:Rb("submit"),reset:Rb("reset"),button:function(b){
var c=b.nodeName.toLowerCase();
return"input"===c&&"button"===b.type||"button"===c
},input:function(b){
return ad.test(b.nodeName)
},focus:function(b){
var c=b.ownerDocument;
return b===c.activeElement&&(!c.hasFocus||c.hasFocus())&&(!!b.type||!!b.href)
},active:function(b){
return b===b.ownerDocument.activeElement
},first:ga(function(){
return[0]
}),last:ga(function(b,c){
return[c-1]
}),eq:ga(function(b,
c,d){
return[0>d?d+c:d]
}),even:ga(function(b,c){
for(var d=0;
d<c;
d+=2)b.push(d);
return b
}),odd:ga(function(b,c){
for(var d=1;
d<c;
d+=2)b.push(d);
return b
}),lt:ga(function(b,c,d){
for(c=0>d?d+c:d;
0<=--c;
)b.push(c);
return b
}),gt:ga(function(b,c,d){
for(d=0>d?d+c:d;
++d<c;
)b.push(d);
return b
})
}
};
ib=R.compareDocumentPosition?function(b,c){
return b===c?(ta=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return ta=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var d,j,e=[],f=[];
d=b.parentNode;
j=c.parentNode;
var g=d;
if(d===j)return Ia(b,c);
if(!d)return-1;
if(!j)return 1;
for(;
g;
)e.unshift(g),g=g.parentNode;
for(g=j;
g;
)f.unshift(g),g=g.parentNode;
d=e.length;
j=f.length;
for(g=0;
g<d&&g<j;
g++)if(e[g]!==f[g])return Ia(e[g],f[g]);
return g===d?Ia(b,f[g],-1):Ia(e[g],c,1)
};
[0,0].sort(ib);
Wb=!ta;
E.uniqueSort=function(b){
var c,d=1;
ta=Wb;
b.sort(ib);
if(ta)for(;
c=b[d];
d++)c===b[d-1]&&b.splice(d--,1);

return b
};
E.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
gb=E.compile=function(b,c){
var d,j=[],e=[],g=Yb[I][b];
if(!g){
c||(c=Ka(b));
for(d=c.length;
d--;
)g=eb(c[d]),g[I]?j.push(g):e.push(g);
var f=0<j.length,l=0<e.length,p=function(b,c,d,g,A){
var t,q,m=[],r=0,u="0",s=b&&[],n=null!=A,v=Ma,K=b||l&&J.find.TAG("*",A&&c.parentNode||c),x=sa+=null==v?1:Math.E;
for(n&&(Ma=c!==T&&c,ab=p.el);
null!=(A=K[u]);
u++){
if(l&&A){
for(t=0;
q=e[t];
t++)if(q(A,c,d)){
g.push(A);
break
}n&&(sa=x,ab=
++p.el)
}f&&((A=!q&&A)&&r--,b&&s.push(A))
}r+=u;
if(f&&u!==r){
for(t=0;
q=j[t];
t++)q(s,m,c,d);
if(b){
if(0<r)for(;
u--;
)!s[u]&&!m[u]&&(m[u]=Yc.call(g));
m=La(m)
}la.apply(g,m);
n&&!b&&0<m.length&&1<r+j.length&&E.uniqueSort(g)
}return n&&(sa=x,Ma=v),s
};
d=(p.el=0,f?U(p):p);
g=Yb(b,d)
}return g
};
if(T.querySelectorAll){
var $b,fd=$a,gd=/'|\\/g,hd=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,V=[":focus"],Oa=[":active",":focus"],Pa=R.matchesSelector||R.mozMatchesSelector||R.webkitMatchesSelector||R.oMatchesSelector||
R.msMatchesSelector;
Z(function(b){
b.innerHTML="<select><option selected=''></option></select>";
b.querySelectorAll("[selected]").length||V.push("\\[[\\x20\\t\\r\\n\\f]*(?:checked|disabled|ismap|multiple|readonly|selected|value)");
b.querySelectorAll(":checked").length||V.push(":checked")
});
Z(function(b){
b.innerHTML="<p test=''></p>";
b.querySelectorAll("[test^='']").length&&V.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:\"\"|'')");
b.innerHTML="<input type='hidden'/>";
b.querySelectorAll(":enabled").length||V.push(":enabled",
":disabled")
});
V=RegExp(V.join("|"));
$a=function(b,c,d,j,e){
if(!j&&!e&&(!V||!V.test(b))){
var g,f,l=!0,p=I;
f=c;
g=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
g=Ka(b);
(l=c.getAttribute("id"))?p=l.replace(gd,"\\$&"):c.setAttribute("id",p);
p="[id='"+p+"'] ";
for(f=g.length;
f--;
)g[f]=p+g[f].join("");
f=fb.test(b)&&c.parentNode||c;
g=g.join(",")
}if(g)try{
return la.apply(d,ma.call(f.querySelectorAll(g),0)),d
}catch(q){

}finally{
l||c.removeAttribute("id")
}
}return fd(b,c,d,j,e)
};
Pa&&
(Z(function(b){
$b=Pa.call(b,"div");
try{
Pa.call(b,"[test!='']:sizzle"),Oa.push("!=",kb)
}catch(c){

}
}),Oa=RegExp(Oa.join("|")),E.matchesSelector=function(b,c){
c=c.replace(hd,"='$1']");
if(!Ga(b)&&!Oa.test(c)&&(!V||!V.test(c)))try{
var d=Pa.call(b,c);
if(d||$b||b.document&&11!==b.document.nodeType)return d
}catch(j){

}return 0<E(c,null,null,[b]).length
})
}J.pseudos.nth=J.pseudos.eq;
J.filters=Vb.prototype=J.pseudos;
J.setFilters=new Vb;
E.attr=g.attr;
g.find=E;
g.expr=E.selectors;
g.expr[":"]=g.expr.pseudos;
g.unique=
E.uniqueSort;
g.text=E.getText;
g.isXMLDoc=E.isXML;
g.contains=E.contains;
var id=/Until$/,jd=/^(?:parents|prev(?:Until|All))/,sc=/^.[^:#\[\.,]*$/,ac=g.expr.match.needsContext,kd={
children:!0,contents:!0,next:!0,prev:!0
};
g.fn.extend({
find:function(b){
var c,d,j,e,f,l,p=this;
if("string"!=typeof b)return g(b).filter(function(){
c=0;
for(d=p.length;
c<d;
c++)if(g.contains(p[c],this))return!0
});
l=this.pushStack("","find",b);
c=0;
for(d=this.length;
c<d;
c++)if(j=l.length,g.find(b,this[c],l),0<c)for(e=j;
e<l.length;
e++)for(f=
0;
f<j;
f++)if(l[f]===l[e]){
l.splice(e--,1);
break
}return l
},has:function(b){
var c,d=g(b,this),j=d.length;
return this.filter(function(){
for(c=0;
c<j;
c++)if(g.contains(this,d[c]))return!0
})
},not:function(b){
return this.pushStack(j(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(j(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?ac.test(b)?0<=g(b,this.context).index(this[0]):0<g.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,j=0,e=this.length,
f=[],l=ac.test(b)||"string"!=typeof b?g(b,c||this.context):0;
j<e;
j++)for(d=this[j];
d&&d.ownerDocument&&d!==c&&11!==d.nodeType;
){
if(l?-1<l.index(d):g.find.matchesSelector(d,b)){
f.push(d);
break
}d=d.parentNode
}return f=1<f.length?g.unique(f):f,this.pushStack(f,"closest",b)
},index:function(b){
return b?"string"==typeof b?g.inArray(this[0],g(b)):g.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var d="string"==typeof b?g(b,c):g.makeArray(b&&b.nodeType?
[b]:b),j=g.merge(this.get(),d);
return this.pushStack(m(d[0])||m(j[0])?j:g.unique(j))
},addBack:function(b){
return this.add(null==b?this.prevObject:this.prevObject.filter(b))
}
});
g.fn.andSelf=g.fn.addBack;
g.each({
parent:function(b){
return(b=b.parentNode)&&11!==b.nodeType?b:null
},parents:function(b){
return g.dir(b,"parentNode")
},parentsUntil:function(b,c,d){
return g.dir(b,"parentNode",d)
},next:function(b){
return n(b,"nextSibling")
},prev:function(b){
return n(b,"previousSibling")
},nextAll:function(b){
return g.dir(b,
"nextSibling")
},prevAll:function(b){
return g.dir(b,"previousSibling")
},nextUntil:function(b,c,d){
return g.dir(b,"nextSibling",d)
},prevUntil:function(b,c,d){
return g.dir(b,"previousSibling",d)
},siblings:function(b){
return g.sibling((b.parentNode||{

}).firstChild,b)
},children:function(b){
return g.sibling(b.firstChild)
},contents:function(b){
return g.nodeName(b,"iframe")?b.contentDocument||b.contentWindow.document:g.merge([],b.childNodes)
}
},function(b,c){
g.fn[b]=function(d,j){
var e=g.map(this,c,d);
return id.test(b)||
(j=d),j&&"string"==typeof j&&(e=g.filter(j,e)),e=1<this.length&&!kd[b]?g.unique(e):e,1<this.length&&jd.test(b)&&(e=e.reverse()),this.pushStack(e,b,W.call(arguments).join(","))
}
});
g.extend({
filter:function(b,c,d){
return d&&(b=":not("+b+")"),1===c.length?g.find.matchesSelector(c[0],b)?[c[0]]:[]:g.find.matches(b,c)
},dir:function(b,d,j){
var e=[];
for(b=b[d];
b&&9!==b.nodeType&&(j===c||1!==b.nodeType||!g(b).is(j));
)1===b.nodeType&&e.push(b),b=b[d];
return e
},sibling:function(b,c){
for(var d=[];
b;
b=b.nextSibling)1===
b.nodeType&&b!==c&&d.push(b);
return d
}
});
var rb="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",ld=/ jQuery\d+="(?:null|\d+)"/g,lb=/^\s+/,bc=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,cc=/<([\w:]+)/,md=/<tbody/i,nd=/<|&#?\w+;
/,od=/<(?:script|style|link)/i,pd=/<(?:script|object|embed|option|style)/i,mb=RegExp("<(?:"+rb+")[\\s/>]","i"),sb=/^(?:checkbox|radio)$/,
dc=/checked\s*(?:[^=]|=\s*.checked.)/i,qd=/\/(java|ecma)script/i,rd=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,Q={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},ec=p(y),nb=ec.appendChild(y.createElement("div"));
Q.optgroup=
Q.option;
Q.tbody=Q.tfoot=Q.colgroup=Q.caption=Q.thead;
Q.th=Q.td;
g.support.htmlSerialize||(Q._default=[1,"X<div>","</div>"]);
g.fn.extend({
text:function(b){
return g.access(this,function(b){
return b===c?g.text(this):this.empty().append((this[0]&&this[0].ownerDocument||y).createTextNode(b))
},null,b,arguments.length)
},wrapAll:function(b){
if(g.isFunction(b))return this.each(function(c){
g(this).wrapAll(b.call(this,c))
});
if(this[0]){
var c=g(b,this[0].ownerDocument).eq(0).clone(!0);
this[0].parentNode&&c.insertBefore(this[0]);

c.map(function(){
for(var b=this;
b.firstChild&&1===b.firstChild.nodeType;
)b=b.firstChild;
return b
}).append(this)
}return this
},wrapInner:function(b){
return g.isFunction(b)?this.each(function(c){
g(this).wrapInner(b.call(this,c))
}):this.each(function(){
var c=g(this),d=c.contents();
d.length?d.wrapAll(b):c.append(b)
})
},wrap:function(b){
var c=g.isFunction(b);
return this.each(function(d){
g(this).wrapAll(c?b.call(this,d):b)
})
},unwrap:function(){
return this.parent().each(function(){
g.nodeName(this,"body")||
g(this).replaceWith(this.childNodes)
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
if(!m(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this)
});
if(arguments.length){
var b=g.clean(arguments);
return this.pushStack(g.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!m(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this.nextSibling)
});
if(arguments.length){
var b=g.clean(arguments);
return this.pushStack(g.merge(this,b),"after",this.selector)
}
},remove:function(b,c){
for(var d,j=0;
null!=(d=this[j]);
j++)if(!b||g.filter(b,[d]).length)!c&&1===d.nodeType&&(g.cleanData(d.getElementsByTagName("*")),g.cleanData([d])),d.parentNode&&d.parentNode.removeChild(d);
return this
},empty:function(){
for(var b,
c=0;
null!=(b=this[c]);
c++)for(1===b.nodeType&&g.cleanData(b.getElementsByTagName("*"));
b.firstChild;
)b.removeChild(b.firstChild);
return this
},clone:function(b,c){
return b=null==b?!1:b,c=null==c?b:c,this.map(function(){
return g.clone(this,b,c)
})
},html:function(b){
return g.access(this,function(b){
var d=this[0]||{

},j=0,e=this.length;
if(b===c)return 1===d.nodeType?d.innerHTML.replace(ld,""):c;
if("string"==typeof b&&!od.test(b)&&(g.support.htmlSerialize||!mb.test(b))&&(g.support.leadingWhitespace||!lb.test(b))&&
!Q[(cc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(bc,"<$1></$2>");
try{
for(;
j<e;
j++)d=this[j]||{

},1===d.nodeType&&(g.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(f){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return m(this[0])?this.length?this.pushStack(g(g.isFunction(b)?b():b),"replaceWith",b):this:g.isFunction(b)?this.each(function(c){
var d=g(this),j=d.html();
d.replaceWith(b.call(this,c,j))
}):("string"!=typeof b&&(b=g(b).detach()),this.each(function(){
var c=
this.nextSibling,d=this.parentNode;
g(this).remove();
c?g(c).before(b):g(d).append(b)
}))
},detach:function(b){
return this.remove(b,!0)
},domManip:function(b,d,j){
b=[].concat.apply([],b);
var e,f,l,p=0,q=b[0],m=[],r=this.length;
if(!g.support.checkClone&&1<r&&"string"==typeof q&&dc.test(q))return this.each(function(){
g(this).domManip(b,d,j)
});
if(g.isFunction(q))return this.each(function(e){
var f=g(this);
b[0]=q.call(this,e,d?f.html():c);
f.domManip(b,d,j)
});
if(this[0]){
e=g.buildFragment(b,this,m);
l=e.fragment;

f=l.firstChild;
1===l.childNodes.length&&(l=f);
if(f){
d=d&&g.nodeName(f,"tr");
for(e=e.cacheable||r-1;
p<r;
p++)j.call(d&&g.nodeName(this[p],"table")?this[p].getElementsByTagName("tbody")[0]||this[p].appendChild(this[p].ownerDocument.createElement("tbody")):this[p],p===e?l:g.clone(l,!0,!0))
}l=f=null;
m.length&&g.each(m,function(b,c){
c.src?g.ajax?g.ajax({
url:c.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):g.error("no ajax"):g.globalEval((c.text||c.textContent||c.innerHTML||"").replace(rd,
""));
c.parentNode&&c.parentNode.removeChild(c)
})
}return this
}
});
g.buildFragment=function(b,d,j){
var e,f,l,p=b[0];
return d=d||y,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof p&&512>p.length&&d===y&&"<"===p.charAt(0)&&!pd.test(p)&&(g.support.checkClone||!dc.test(p))&&(g.support.html5Clone||!mb.test(p))&&(f=!0,e=g.fragments[p],l=e!==c),e||(e=d.createDocumentFragment(),g.clean(b,d,e,j),f&&(g.fragments[p]=l&&e)),{
fragment:e,cacheable:f
}
};
g.fragments={

};
g.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
g.fn[b]=function(d){
var j,e=0,f=[];
d=g(d);
var l=d.length;
j=1===this.length&&this[0].parentNode;
if((null==j||j&&11===j.nodeType&&1===j.childNodes.length)&&1===l)return d[c](this[0]),this;
for(;
e<l;
e++)j=(0<e?this.clone(!0):this).get(),g(d[e])[c](j),f=f.concat(j);
return this.pushStack(f,b,d.selector)
}
});
g.extend({
clone:function(b,c,d){
var j,e,f,l;
g.support.html5Clone||g.isXMLDoc(b)||!mb.test("<"+b.nodeName+
">")?l=b.cloneNode(!0):(nb.innerHTML=b.outerHTML,nb.removeChild(l=nb.firstChild));
if((!g.support.noCloneEvent||!g.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!g.isXMLDoc(b)){
r(b,l);
j=s(b);
e=s(l);
for(f=0;
j[f];
++f)e[f]&&r(j[f],e[f])
}if(c&&(q(b,l),d)){
j=s(b);
e=s(l);
for(f=0;
j[f];
++f)q(j[f],e[f])
}return l
},clean:function(b,c,d,j){
var e,f,l,q,m,r,s,n=c===y&&ec,x=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=y;
for(e=0;
null!=(l=b[e]);
e++)if("number"==typeof l&&(l+=""),l){
if("string"==
typeof l)if(nd.test(l)){
n=n||p(c);
r=c.createElement("div");
n.appendChild(r);
l=l.replace(bc,"<$1></$2>");
f=(cc.exec(l)||["",""])[1].toLowerCase();
q=Q[f]||Q._default;
m=q[0];
for(r.innerHTML=q[1]+l+q[2];
m--;
)r=r.lastChild;
if(!g.support.tbody){
m=md.test(l);
q="table"===f&&!m?r.firstChild&&r.firstChild.childNodes:"<table>"===q[1]&&!m?r.childNodes:[];
for(f=q.length-1;
0<=f;
--f)g.nodeName(q[f],"tbody")&&!q[f].childNodes.length&&q[f].parentNode.removeChild(q[f])
}!g.support.leadingWhitespace&&lb.test(l)&&r.insertBefore(c.createTextNode(lb.exec(l)[0]),
r.firstChild);
l=r.childNodes;
r.parentNode.removeChild(r)
}else l=c.createTextNode(l);
l.nodeType?x.push(l):g.merge(x,l)
}r&&(l=r=n=null);
if(!g.support.appendChecked)for(e=0;
null!=(l=x[e]);
e++)g.nodeName(l,"input")?v(l):"undefined"!=typeof l.getElementsByTagName&&g.grep(l.getElementsByTagName("input"),v);
if(d){
b=function(b){
if(!b.type||qd.test(b.type))return j?j.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(e=0;
null!=(l=x[e]);
e++)if(!g.nodeName(l,"script")||!b(l))d.appendChild(l),
"undefined"!=typeof l.getElementsByTagName&&(s=g.grep(g.merge([],l.getElementsByTagName("script")),b),x.splice.apply(x,[e+1,0].concat(s)),e+=s.length)
}return x
},cleanData:function(b,c){
for(var d,j,e,f,l=0,p=g.expando,q=g.cache,m=g.support.deleteExpando,r=g.event.special;
null!=(e=b[l]);
l++)if(c||g.acceptData(e))if(d=(j=e[p])&&q[j]){
if(d.events)for(f in d.events)r[f]?g.event.remove(e,f):g.removeEvent(e,f,d.handle);
q[j]&&(delete q[j],m?delete e[p]:e.removeAttribute?e.removeAttribute(p):e[p]=null,g.deletedIds.push(j))
}
}
});

var Qa,aa;
g.uaMatch=function(b){
b=b.toLowerCase();
b=/(chrome)[ \/]([\w.]+)/.exec(b)||/(webkit)[ \/]([\w.]+)/.exec(b)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(b)||/(msie) ([\w.]+)/.exec(b)||0>b.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(b)||[];
return{
browser:b[1]||"",version:b[2]||"0"
}
};
Qa=g.uaMatch(xc.userAgent);
aa={

};
Qa.browser&&(aa[Qa.browser]=!0,aa.version=Qa.version);
aa.chrome?aa.webkit=!0:aa.webkit&&(aa.safari=!0);
g.browser=aa;
g.sub=function(){
function b(c,d){
return new b.fn.init(c,
d)
}g.extend(!0,b,this);
b.superclass=this;
b.fn=b.prototype=this();
b.fn.constructor=b;
b.sub=this.sub;
b.fn.init=function(d,j){
return j&&j instanceof g&&!(j instanceof b)&&(j=b(j)),g.fn.init.call(this,d,j,c)
};
b.fn.init.prototype=b.fn;
var c=b(y);
return b
};
var M,ja,ka,ob=/alpha\([^)]*\)/i,sd=/opacity=([^)]*)/,td=/^(top|right|bottom|left)$/,ud=/^(none|table(?!-c[ea]).+)/,fc=/^margin/,tc=RegExp("^("+Aa+")(.*)$","i"),ua=RegExp("^("+Aa+")(?!px)[a-z%]+$","i"),vd=RegExp("^([-+])=("+Aa+")","i"),Ta={

},wd={
position:"absolute",
visibility:"hidden",display:"block"
},gc={
letterSpacing:0,fontWeight:400
},ca=["Top","Right","Bottom","Left"],tb=["Webkit","O","Moz","ms"],xd=g.fn.toggle;
g.fn.extend({
css:function(b,d){
return g.access(this,function(b,d,j){
return j!==c?g.style(b,d,j):g.css(b,d)
},b,d,1<arguments.length)
},show:function(){
return B(this,!0)
},hide:function(){
return B(this)
},toggle:function(b,c){
var d="boolean"==typeof b;
return g.isFunction(b)&&g.isFunction(c)?xd.apply(this,arguments):this.each(function(){
(d?b:C(this))?g(this).show():
g(this).hide()
})
}
});
g.extend({
cssHooks:{
opacity:{
get:function(b,c){
if(c){
var d=M(b,"opacity");
return""===d?"1":d
}
}
}
},cssNumber:{
fillOpacity:!0,fontWeight:!0,lineHeight:!0,opacity:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0
},cssProps:{
"float":g.support.cssFloat?"cssFloat":"styleFloat"
},style:function(b,d,j,e){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var f,l,p,q=g.camelCase(d),m=b.style;
d=g.cssProps[q]||(g.cssProps[q]=x(m,q));
p=g.cssHooks[d]||g.cssHooks[q];
if(j===c)return p&&"get"in p&&(f=p.get(b,
!1,e))!==c?f:m[d];
l=typeof j;
"string"===l&&(f=vd.exec(j))&&(j=(f[1]+1)*f[2]+parseFloat(g.css(b,d)),l="number");
if(!(null==j||"number"===l&&isNaN(j)))if("number"===l&&!g.cssNumber[q]&&(j+="px"),!p||!("set"in p)||(j=p.set(b,j,e))!==c)try{
m[d]=j
}catch(r){

}
}
},css:function(b,d,j,e){
var f,l,p,q=g.camelCase(d);
return d=g.cssProps[q]||(g.cssProps[q]=x(b.style,q)),p=g.cssHooks[d]||g.cssHooks[q],p&&"get"in p&&(f=p.get(b,!0,e)),f===c&&(f=M(b,d)),"normal"===f&&d in gc&&(f=gc[d]),j||e!==c?(l=parseFloat(f),j||
g.isNumeric(l)?l||0:f):f
},swap:function(b,c,d){
var j,e={

};
for(j in c)e[j]=b.style[j],b.style[j]=c[j];
d=d.call(b);
for(j in c)b.style[j]=e[j];
return d
}
});
b.getComputedStyle?M=function(c,d){
var j,e,f,l,p=b.getComputedStyle(c,null),q=c.style;
return p&&(j=p[d],""===j&&!g.contains(c.ownerDocument,c)&&(j=g.style(c,d)),ua.test(j)&&fc.test(d)&&(e=q.width,f=q.minWidth,l=q.maxWidth,q.minWidth=q.maxWidth=q.width=j,j=p.width,q.width=e,q.minWidth=f,q.maxWidth=l)),j
}:y.documentElement.currentStyle&&(M=function(b,
c){
var d,j,e=b.currentStyle&&b.currentStyle[c],f=b.style;
return null==e&&f&&f[c]&&(e=f[c]),ua.test(e)&&!td.test(c)&&(d=f.left,j=b.runtimeStyle&&b.runtimeStyle.left,j&&(b.runtimeStyle.left=b.currentStyle.left),f.left="fontSize"===c?"1em":e,e=f.pixelLeft+"px",f.left=d,j&&(b.runtimeStyle.left=j)),""===e?"auto":e
});
g.each(["height","width"],function(b,c){
g.cssHooks[c]={
get:function(b,d,j){
if(d)return 0===b.offsetWidth&&ud.test(M(b,"display"))?g.swap(b,wd,function(){
return S(b,c,j)
}):S(b,c,j)
},set:function(b,
d,j){
return z(b,d,j?D(b,c,j,g.support.boxSizing&&"border-box"===g.css(b,"boxSizing")):0)
}
}
});
g.support.opacity||(g.cssHooks.opacity={
get:function(b,c){
return sd.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var d=b.style,j=b.currentStyle,e=g.isNumeric(c)?"alpha(opacity="+100*c+")":"",f=j&&j.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===g.trim(f.replace(ob,""))&&d.removeAttribute&&(d.removeAttribute("filter"),j&&!j.filter)))d.filter=
ob.test(f)?f.replace(ob,e):f+" "+e
}
});
g(function(){
g.support.reliableMarginRight||(g.cssHooks.marginRight={
get:function(b,c){
return g.swap(b,{
display:"inline-block"
},function(){
if(c)return M(b,"marginRight")
})
}
});
!g.support.pixelPosition&&g.fn.position&&g.each(["top","left"],function(b,c){
g.cssHooks[c]={
get:function(b,d){
if(d){
var j=M(b,c);
return ua.test(j)?g(b).position()[c]+"px":j
}
}
}
})
});
g.expr&&g.expr.filters&&(g.expr.filters.hidden=function(b){
return 0===b.offsetWidth&&0===b.offsetHeight||!g.support.reliableHiddenOffsets&&
"none"===(b.style&&b.style.display||M(b,"display"))
},g.expr.filters.visible=function(b){
return!g.expr.filters.hidden(b)
});
g.each({
margin:"",padding:"",border:"Width"
},function(b,c){
g.cssHooks[b+c]={
expand:function(d){
var j="string"==typeof d?d.split(" "):[d],e={

};
for(d=0;
4>d;
d++)e[b+ca[d]+c]=j[d]||j[d-2]||j[0];
return e
}
};
fc.test(b)||(g.cssHooks[b+c].set=z)
});
var yd=/%20/g,uc=/\[\]$/,hc=/\r?\n/g,zd=/^(?:color|date|datetime|datetime-local|email|hidden|month|number|password|range|search|tel|text|time|url|week)$/i,
Ad=/^(?:select|textarea)/i;
g.fn.extend({
serialize:function(){
return g.param(this.serializeArray())
},serializeArray:function(){
return this.map(function(){
return this.elements?g.makeArray(this.elements):this
}).filter(function(){
return this.name&&!this.disabled&&(this.checked||Ad.test(this.nodeName)||zd.test(this.type))
}).map(function(b,c){
var d=g(this).val();
return null==d?null:g.isArray(d)?g.map(d,function(b){
return{
name:c.name,value:b.replace(hc,"\r\n")
}
}):{
name:c.name,value:d.replace(hc,"\r\n")
}
}).get()
}
});

g.param=function(b,d){
var j,e=[],f=function(b,c){
c=g.isFunction(c)?c():null==c?"":c;
e[e.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=g.ajaxSettings&&g.ajaxSettings.traditional);
if(g.isArray(b)||b.jquery&&!g.isPlainObject(b))g.each(b,function(){
f(this.name,this.value)
});
else for(j in b)G(j,b[j],d,f);
return e.join("&").replace(yd,"+")
};
var na,ia,Bd=/#.*$/,Cd=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Dd=/^(?:GET|HEAD)$/,Ed=/^\/\//,ic=/\?/,Fd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Gd=/([?&])_=[^&]*/,jc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,kc=g.fn.load,Ua={

},lc={

},mc=["*/"]+["*"];
try{
ia=wc.href
}catch(Pd){
ia=y.createElement("a"),ia.href="",ia=ia.href
}na=jc.exec(ia.toLowerCase())||[];
g.fn.load=function(b,d,j){
if("string"!=typeof b&&kc)return kc.apply(this,arguments);
if(!this.length)return this;
var e,f,l,p=this,q=b.indexOf(" ");
return 0<=q&&(e=b.slice(q,b.length),b=b.slice(0,q)),g.isFunction(d)?(j=d,d=c):d&&"object"==typeof d&&(f="POST"),g.ajax({
url:b,type:f,dataType:"html",
data:d,complete:function(b,c){
j&&p.each(j,l||[b.responseText,c,b])
}
}).done(function(b){
l=arguments;
p.html(e?g("<div>").append(b.replace(Fd,"")).find(e):b)
}),this
};
g.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
g.fn[c]=function(b){
return this.on(c,b)
}
});
g.each(["get","post"],function(b,d){
g[d]=function(b,j,e,f){
return g.isFunction(j)&&(f=f||e,e=j,j=c),g.ajax({
type:d,url:b,data:j,success:e,dataType:f
})
}
});
g.extend({
getScript:function(b,d){
return g.get(b,
c,d,"script")
},getJSON:function(b,c,d){
return g.get(b,c,d,"json")
},ajaxSetup:function(b,c){
return c?vb(b,g.ajaxSettings):(c=b,b=g.ajaxSettings),vb(b,c),b
},ajaxSettings:{
url:ia,isLocal:/^(?:about|app|app\-storage|.+\-extension|file|res|widget):$/.test(na[1]),global:!0,type:"GET",contentType:"application/x-www-form-urlencoded;
 charset=UTF-8",processData:!0,async:!0,accepts:{
xml:"application/xml, text/xml",html:"text/html",text:"text/plain",json:"application/json, text/javascript","*":mc
},contents:{
xml:/xml/,
html:/html/,json:/json/
},responseFields:{
xml:"responseXML",text:"responseText"
},converters:{
"* text":b.String,"text html":!0,"text json":g.parseJSON,"text xml":g.parseXML
},flatOptions:{
context:!0,url:!0
}
},ajaxPrefilter:ub(Ua),ajaxTransport:ub(lc),ajax:function(b,d){
function j(b,d,l,m){
var s,t,A,u,K,y=d;
if(2!==E){
E=2;
q&&clearTimeout(q);
p=c;
f=m||"";
F.readyState=0<b?4:0;
if(l){
u=n;
m=F;
var D,O,X,H,J=u.contents,I=u.dataTypes,L=u.responseFields;
for(O in L)O in l&&(m[L[O]]=l[O]);
for(;
"*"===I[0];
)I.shift(),
D===c&&(D=u.mimeType||m.getResponseHeader("content-type"));
if(D)for(O in J)if(J[O]&&J[O].test(D)){
I.unshift(O);
break
}if(I[0]in l)X=I[0];
else{
for(O in l){
if(!I[0]||u.converters[O+" "+I[0]]){
X=O;
break
}H||(H=O)
}X=X||H
}u=l=X?(X!==I[0]&&I.unshift(X),l[X]):void 0
}if(200<=b&&300>b||304===b)if(n.ifModified&&(K=F.getResponseHeader("Last-Modified"),K&&(g.lastModified[e]=K),K=F.getResponseHeader("Etag"),K&&(g.etag[e]=K)),304===b)y="notmodified",s=!0;
else{
var G;
a:{
s=n;
t=u;
var M,y=s.dataTypes.slice();
l=y[0];
D=
{

};
O=0;
s.dataFilter&&(t=s.dataFilter(t,s.dataType));
if(y[1])for(G in s.converters)D[G.toLowerCase()]=s.converters[G];
for(;
A=y[++O];
)if("*"!==A){
if("*"!==l&&l!==A){
G=D[l+" "+A]||D["* "+A];
if(!G)for(M in D)if(K=M.split(" "),K[1]===A&&(G=D[l+" "+K[0]]||D["* "+K[0]])){
!0===G?G=D[M]:!0!==D[M]&&(A=K[0],y.splice(O--,0,A));
break
}if(!0!==G)if(G&&s["throws"])t=G(t);
else try{
t=G(t)
}catch(N){
G={
state:"parsererror",error:G?N:"No conversion from "+l+" to "+A
};
break a
}
}l=A
}G={
state:"success",data:t
}
}s=G;
y=s.state;

t=s.data;
A=s.error;
s=!A
}else if(A=y,!y||b)y="error",0>b&&(b=0);
F.status=b;
F.statusText=(d||y)+"";
s?z.resolveWith(v,[t,y,F]):z.rejectWith(v,[F,y,A]);
F.statusCode(B);
B=c;
r&&x.trigger("ajax"+(s?"Success":"Error"),[F,n,s?t:A]);
C.fireWith(v,[F,y]);
r&&(x.trigger("ajaxComplete",[F,n]),--g.active||g.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var e,f,l,p,q,m,r,s,n=g.ajaxSetup({

},d),v=n.context||n,x=v!==n&&(v.nodeType||v instanceof g)?g(v):g.event,z=g.Deferred(),C=g.Callbacks("once memory"),
B=n.statusCode||{

},y={

},D={

},E=0,H="canceled",F={
readyState:0,setRequestHeader:function(b,c){
if(!E){
var d=b.toLowerCase();
b=D[d]=D[d]||b;
y[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===E?f:null
},getResponseHeader:function(b){
var d;
if(2===E){
if(!l)for(l={

};
d=Cd.exec(f);
)l[d[1].toLowerCase()]=d[2];
d=l[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return E||(n.mimeType=b),this
},abort:function(b){
return b=b||H,p&&p.abort(b),j(0,b),this
}
};
z.promise(F);
F.success=F.done;

F.error=F.fail;
F.complete=C.add;
F.statusCode=function(b){
if(b){
var c;
if(2>E)for(c in b)B[c]=[B[c],b[c]];
else c=b[F.status],F.always(c)
}return this
};
n.url=((b||n.url)+"").replace(Bd,"").replace(Ed,na[1]+"//");
n.dataTypes=g.trim(n.dataType||"*").toLowerCase().split(da);
null==n.crossDomain&&(m=jc.exec(n.url.toLowerCase())||!1,n.crossDomain=m&&m.join(":")+(m[3]?"":"http:"===m[1]?80:443)!==na.join(":")+(na[3]?"":"http:"===na[1]?80:443));
n.data&&n.processData&&"string"!=typeof n.data&&(n.data=g.param(n.data,
n.traditional));
va(Ua,n,d,F);
if(2===E)return F;
r=n.global;
n.type=n.type.toUpperCase();
n.hasContent=!Dd.test(n.type);
r&&0===g.active++&&g.event.trigger("ajaxStart");
if(!n.hasContent&&(n.data&&(n.url+=(ic.test(n.url)?"&":"?")+n.data,delete n.data),e=n.url,!1===n.cache)){
m=g.now();
var J=n.url.replace(Gd,"$1_="+m);
n.url=J+(J===n.url?(ic.test(n.url)?"&":"?")+"_="+m:"")
}(n.data&&n.hasContent&&!1!==n.contentType||d.contentType)&&F.setRequestHeader("Content-Type",n.contentType);
n.ifModified&&(e=e||n.url,
g.lastModified[e]&&F.setRequestHeader("If-Modified-Since",g.lastModified[e]),g.etag[e]&&F.setRequestHeader("If-None-Match",g.etag[e]));
F.setRequestHeader("Accept",n.dataTypes[0]&&n.accepts[n.dataTypes[0]]?n.accepts[n.dataTypes[0]]+("*"!==n.dataTypes[0]?", "+mc+";
 q=0.01":""):n.accepts["*"]);
for(s in n.headers)F.setRequestHeader(s,n.headers[s]);
if(!n.beforeSend||!1!==n.beforeSend.call(v,F,n)&&2!==E){
H="abort";
for(s in{
success:1,error:1,complete:1
})F[s](n[s]);
if(p=va(lc,n,d,F)){
F.readyState=1;
r&&x.trigger("ajaxSend",
[F,n]);
n.async&&0<n.timeout&&(q=setTimeout(function(){
F.abort("timeout")
},n.timeout));
try{
E=1,p.send(y,j)
}catch(I){
if(2>E)j(-1,I);
else throw I;

}
}else j(-1,"No Transport");
return F
}return F.abort()
},active:0,lastModified:{

},etag:{

}
});
var nc=[],Hd=/\?/,Ra=/(=)\?(?=&|$)|\?\?/,Id=g.now();
g.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var b=nc.pop()||g.expando+"_"+Id++;
return this[b]=!0,b
}
});
g.ajaxPrefilter("json jsonp",function(d,j,e){
var f,l,p,q=d.data,m=d.url,r=!1!==d.jsonp,s=r&&Ra.test(m),
n=r&&!s&&"string"==typeof q&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Ra.test(q);
if("jsonp"===d.dataTypes[0]||s||n)return f=d.jsonpCallback=g.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,l=b[f],s?d.url=m.replace(Ra,"$1"+f):n?d.data=q.replace(Ra,"$1"+f):r&&(d.url+=(Hd.test(m)?"&":"?")+d.jsonp+"="+f),d.converters["script json"]=function(){
return p||g.error(f+" was not called"),p[0]
},d.dataTypes[0]="json",b[f]=function(){
p=arguments
},e.always(function(){
b[f]=
l;
d[f]&&(d.jsonpCallback=j.jsonpCallback,nc.push(f));
p&&g.isFunction(l)&&l(p[0]);
p=l=c
}),"script"
});
g.ajaxSetup({
accepts:{
script:"text/javascript, application/javascript, application/ecmascript, application/x-ecmascript"
},contents:{
script:/javascript|ecmascript/
},converters:{
"text script":function(b){
return g.globalEval(b),b
}
}
});
g.ajaxPrefilter("script",function(b){
b.cache===c&&(b.cache=!1);
b.crossDomain&&(b.type="GET",b.global=!1)
});
g.ajaxTransport("script",function(b){
if(b.crossDomain){
var d,j=
y.head||y.getElementsByTagName("head")[0]||y.documentElement;
return{
send:function(e,f){
d=y.createElement("script");
d.async="async";
b.scriptCharset&&(d.charset=b.scriptCharset);
d.src=b.url;
d.onload=d.onreadystatechange=function(b,e){
if(e||!d.readyState||/loaded|complete/.test(d.readyState))d.onload=d.onreadystatechange=null,j&&d.parentNode&&j.removeChild(d),d=c,e||f(200,"success")
};
j.insertBefore(d,j.firstChild)
},abort:function(){
d&&d.onload(0,1)
}
}
}
});
var oa,pb=b.ActiveXObject?function(){
for(var b in oa)oa[b](0,
1)
}:!1,Jd=0;
g.ajaxSettings.xhr=b.ActiveXObject?function(){
var c;
if(!(c=!this.isLocal&&wb()))a:{
try{
c=new b.ActiveXObject("Microsoft.XMLHTTP");
break a
}catch(d){

}c=void 0
}return c
}:wb;
var qb=g.ajaxSettings.xhr();
g.extend(g.support,{
ajax:!!qb,cors:!!qb&&"withCredentials"in qb
});
g.support.ajax&&g.ajaxTransport(function(d){
if(!d.crossDomain||g.support.cors){
var j;
return{
send:function(e,f){
var l,p,q=d.xhr();
d.username?q.open(d.type,d.url,d.async,d.username,d.password):q.open(d.type,d.url,d.async);
if(d.xhrFields)for(p in d.xhrFields)q[p]=
d.xhrFields[p];
d.mimeType&&q.overrideMimeType&&q.overrideMimeType(d.mimeType);
!d.crossDomain&&!e["X-Requested-With"]&&(e["X-Requested-With"]="XMLHttpRequest");
try{
for(p in e)q.setRequestHeader(p,e[p])
}catch(m){

}q.send(d.hasContent&&d.data||null);
j=function(b,e){
var p,m,r,s,n;
try{
if(j&&(e||4===q.readyState))if(j=c,l&&(q.onreadystatechange=g.noop,pb&&delete oa[l]),e)4!==q.readyState&&q.abort();
else{
p=q.status;
r=q.getAllResponseHeaders();
s={

};
(n=q.responseXML)&&n.documentElement&&(s.xml=n);
try{
s.text=
q.responseText
}catch(v){

}try{
m=q.statusText
}catch(u){
m=""
}!p&&d.isLocal&&!d.crossDomain?p=s.text?200:404:1223===p&&(p=204)
}
}catch(x){
e||f(-1,x)
}s&&f(p,m,s,r)
};
d.async?4===q.readyState?setTimeout(j,0):(l=++Jd,pb&&(oa||(oa={

},g(b).unload(pb)),oa[l]=j),q.onreadystatechange=j):j()
},abort:function(){
j&&j(0,1)
}
}
}
});
var wa,Sa,Kd=/^(?:toggle|show|hide)$/,Ld=RegExp("^(?:([-+])=|)("+Aa+")([a-z%]*)$","i"),Md=/queueHooks$/,xa=[function(b,c,d){
var j,e,f,l,p,q,m=this,r=b.style,s={

},n=[],v=b.nodeType&&C(b);
d.queue||
(p=g._queueHooks(b,"fx"),null==p.unqueued&&(p.unqueued=0,q=p.empty.fire,p.empty.fire=function(){
p.unqueued||q()
}),p.unqueued++,m.always(function(){
m.always(function(){
p.unqueued--;
g.queue(b,"fx").length||p.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[r.overflow,r.overflowX,r.overflowY],"inline"===g.css(b,"display")&&"none"===g.css(b,"float")&&(!g.support.inlineBlockNeedsLayout||"inline"===ba(b.nodeName)?r.display="inline-block":r.zoom=1));
d.overflow&&(r.overflow="hidden",
g.support.shrinkWrapBlocks||m.done(function(){
r.overflow=d.overflow[0];
r.overflowX=d.overflow[1];
r.overflowY=d.overflow[2]
}));
for(j in c)e=c[j],Kd.exec(e)&&(delete c[j],e!==(v?"hide":"show")&&n.push(j));
if(e=n.length){
f=g._data(b,"fxshow")||g._data(b,"fxshow",{

});
v?g(b).show():m.done(function(){
g(b).hide()
});
m.done(function(){
var c;
g.removeData(b,"fxshow",!0);
for(c in s)g.style(b,c,s[c])
});
for(j=0;
j<e;
j++)c=n[j],l=m.createTween(c,v?f[c]:0),s[c]=f[c]||g.style(b,c),c in f||(f[c]=l.start,v&&(l.end=l.start,
l.start="width"===c||"height"===c?1:0))
}
}],pa={
"*":[function(b,c){
var d,j,e=this.createTween(b,c),f=Ld.exec(c),l=e.cur(),p=+l||0,q=1,m=20;
if(f){
d=+f[2];
j=f[3]||(g.cssNumber[b]?"":"px");
if("px"!==j&&p){
p=g.css(e.elem,b,!0)||d||1;
do q=q||".5",p/=q,g.style(e.elem,b,p+j);
while(q!==(q=e.cur()/l)&&1!==q&&--m)
}e.unit=j;
e.start=p;
e.end=f[1]?p+(f[1]+1)*d:d
}return e
}]
};
g.Animation=g.extend(yb,{
tweener:function(b,c){
g.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,j=0,e=b.length;
j<e;
j++)d=b[j],pa[d]=pa[d]||
[],pa[d].unshift(c)
},prefilter:function(b,c){
c?xa.unshift(b):xa.push(b)
}
});
g.Tween=N;
N.prototype={
constructor:N,init:function(b,c,d,j,e,f){
this.elem=b;
this.prop=d;
this.easing=e||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=j;
this.unit=f||(g.cssNumber[d]?"":"px")
},cur:function(){
var b=N.propHooks[this.prop];
return b&&b.get?b.get(this):N.propHooks._default.get(this)
},run:function(b){
var c,d=N.propHooks[this.prop];
return this.options.duration?this.pos=c=g.easing[this.easing](b,this.options.duration*
b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),d&&d.set?d.set(this):N.propHooks._default.set(this),this
}
};
N.prototype.init.prototype=N.prototype;
N.propHooks={
_default:{
get:function(b){
var c;
return null==b.elem[b.prop]||b.elem.style&&null!=b.elem.style[b.prop]?(c=g.css(b.elem,b.prop,!1,""),!c||"auto"===c?0:c):b.elem[b.prop]
},set:function(b){
g.fx.step[b.prop]?g.fx.step[b.prop](b):b.elem.style&&
(null!=b.elem.style[g.cssProps[b.prop]]||g.cssHooks[b.prop])?g.style(b.elem,b.prop,b.now+b.unit):b.elem[b.prop]=b.now
}
}
};
N.propHooks.scrollTop=N.propHooks.scrollLeft={
set:function(b){
b.elem.nodeType&&b.elem.parentNode&&(b.elem[b.prop]=b.now)
}
};
g.each(["toggle","show","hide"],function(b,c){
var d=g.fn[c];
g.fn[c]=function(j,e,f){
return null==j||"boolean"==typeof j||!b&&g.isFunction(j)&&g.isFunction(e)?d.apply(this,arguments):this.animate(ya(c,!0),j,e,f)
}
});
g.fn.extend({
fadeTo:function(b,c,d,j){
return this.filter(C).css("opacity",
0).show().end().animate({
opacity:c
},b,d,j)
},animate:function(b,c,d,j){
var e=g.isEmptyObject(b),f=g.speed(c,d,j);
c=function(){
var c=yb(this,g.extend({

},b),f);
e&&c.stop(!0)
};
return e||!1===f.queue?this.each(c):this.queue(f.queue,c)
},stop:function(b,d,j){
var e=function(b){
var c=b.stop;
delete b.stop;
c(j)
};
return"string"!=typeof b&&(j=d,d=b,b=c),d&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,d=null!=b&&b+"queueHooks",f=g.timers,l=g._data(this);
if(d)l[d]&&l[d].stop&&e(l[d]);
else for(d in l)l[d]&&
l[d].stop&&Md.test(d)&&e(l[d]);
for(d=f.length;
d--;
)f[d].elem===this&&(null==b||f[d].queue===b)&&(f[d].anim.stop(j),c=!1,f.splice(d,1));
(c||!j)&&g.dequeue(this,b)
})
}
});
g.each({
slideDown:ya("show"),slideUp:ya("hide"),slideToggle:ya("toggle"),fadeIn:{
opacity:"show"
},fadeOut:{
opacity:"hide"
},fadeToggle:{
opacity:"toggle"
}
},function(b,c){
g.fn[b]=function(b,d,j){
return this.animate(c,b,d,j)
}
});
g.speed=function(b,c,d){
var j=b&&"object"==typeof b?g.extend({

},b):{
complete:d||!d&&c||g.isFunction(b)&&b,duration:b,
easing:d&&c||c&&!g.isFunction(c)&&c
};
j.duration=g.fx.off?0:"number"==typeof j.duration?j.duration:j.duration in g.fx.speeds?g.fx.speeds[j.duration]:g.fx.speeds._default;
if(null==j.queue||!0===j.queue)j.queue="fx";
return j.old=j.complete,j.complete=function(){
g.isFunction(j.old)&&j.old.call(this);
j.queue&&g.dequeue(this,j.queue)
},j
};
g.easing={
linear:function(b){
return b
},swing:function(b){
return 0.5-Math.cos(b*Math.PI)/2
}
};
g.timers=[];
g.fx=N.prototype.init;
g.fx.tick=function(){
for(var b,c=g.timers,
d=0;
d<c.length;
d++)b=c[d],!b()&&c[d]===b&&c.splice(d--,1);
c.length||g.fx.stop()
};
g.fx.timer=function(b){
b()&&g.timers.push(b)&&!Sa&&(Sa=setInterval(g.fx.tick,g.fx.interval))
};
g.fx.interval=13;
g.fx.stop=function(){
clearInterval(Sa);
Sa=null
};
g.fx.speeds={
slow:600,fast:200,_default:400
};
g.fx.step={

};
g.expr&&g.expr.filters&&(g.expr.filters.animated=function(b){
return g.grep(g.timers,function(c){
return b===c.elem
}).length
});
var oc=/^(?:body|html)$/i;
g.fn.offset=function(b){
if(arguments.length)return b===
c?this:this.each(function(c){
g.offset.setOffset(this,b,c)
});
var d,j,e,f,l,p,q,m={
top:0,left:0
},r=this[0],s=r&&r.ownerDocument;
if(s)return(j=s.body)===r?g.offset.bodyOffset(r):(d=s.documentElement,g.contains(d,r)?("undefined"!=typeof r.getBoundingClientRect&&(m=r.getBoundingClientRect()),e=zb(s),f=d.clientTop||j.clientTop||0,l=d.clientLeft||j.clientLeft||0,p=e.pageYOffset||d.scrollTop,q=e.pageXOffset||d.scrollLeft,{
top:m.top+p-f,left:m.left+q-l
}):m)
};
g.offset={
bodyOffset:function(b){
var c=b.offsetTop,
d=b.offsetLeft;
return g.support.doesNotIncludeMarginInBodyOffset&&(c+=parseFloat(g.css(b,"marginTop"))||0,d+=parseFloat(g.css(b,"marginLeft"))||0),{
top:c,left:d
}
},setOffset:function(b,c,d){
var j=g.css(b,"position");
"static"===j&&(b.style.position="relative");
var e=g(b),f=e.offset(),l=g.css(b,"top"),p=g.css(b,"left"),q={

},m={

},r,s;
("absolute"===j||"fixed"===j)&&-1<g.inArray("auto",[l,p])?(m=e.position(),r=m.top,s=m.left):(r=parseFloat(l)||0,s=parseFloat(p)||0);
g.isFunction(c)&&(c=c.call(b,d,f));
null!=
c.top&&(q.top=c.top-f.top+r);
null!=c.left&&(q.left=c.left-f.left+s);
"using"in c?c.using.call(b,q):e.css(q)
}
};
g.fn.extend({
position:function(){
if(this[0]){
var b=this[0],c=this.offsetParent(),d=this.offset(),j=oc.test(c[0].nodeName)?{
top:0,left:0
}:c.offset();
return d.top-=parseFloat(g.css(b,"marginTop"))||0,d.left-=parseFloat(g.css(b,"marginLeft"))||0,j.top+=parseFloat(g.css(c[0],"borderTopWidth"))||0,j.left+=parseFloat(g.css(c[0],"borderLeftWidth"))||0,{
top:d.top-j.top,left:d.left-j.left
}
}
},offsetParent:function(){
return this.map(function(){
for(var b=
this.offsetParent||y.body;
b&&!oc.test(b.nodeName)&&"static"===g.css(b,"position");
)b=b.offsetParent;
return b||y.body
})
}
});
g.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,d){
var j=/Y/.test(d);
g.fn[b]=function(e){
return g.access(this,function(b,e,f){
var l=zb(b);
if(f===c)return l?d in l?l[d]:l.document.documentElement[e]:b[e];
l?l.scrollTo(j?g(l).scrollLeft():f,j?f:g(l).scrollTop()):b[e]=f
},b,e,arguments.length,null)
}
});
g.each({
Height:"height",Width:"width"
},function(b,d){
g.each({
padding:"inner"+
b,content:d,"":"outer"+b
},function(j,e){
g.fn[e]=function(e,f){
var l=arguments.length&&(j||"boolean"!=typeof e),p=j||(!0===e||!0===f?"margin":"border");
return g.access(this,function(d,j,e){
var f;
return g.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(f=d.documentElement,Math.max(d.body["scroll"+b],f["scroll"+b],d.body["offset"+b],f["offset"+b],f["client"+b])):e===c?g.css(d,j,e,p):g.style(d,j,e,p)
},d,l?e:c,l,null)
}
})
});
b.jQuery=b.$=g;
"function"==typeof define&&define.amd&&define.amd.jQuery&&
define("jquery",[],function(){
return g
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
8)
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
b.preventDefault();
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
var c,d=this.settings.flashMediaElement,f,e={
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
e.movie=d+"?x="+(Date.now?Date.now():+new Date);
e.flashvars=b.join("&amp;
");
for(f in e)b=document.createElement("param"),b.setAttribute("name",f),b.setAttribute("value",e[f]),l.appendChild(b);
c.outerHTML=l.outerHTML;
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
for(f in e)c.setAttribute(f,e[f]);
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
for(var e in d)if(f>=d[e].start&&f<=
d[e].end){
b=e;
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
d,f,e=0,l=c.length;
e<l;
e++)if(f=c[e].e,c[e].m.length&&"object"===typeof c[e].m)for(var m=0,n=c[e].m.length;
m<n;
m++)if(d=c[e].m[m],""!==b.canPlayType(d)){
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
}catch(j){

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
var f=b[c],e=f.match(/\.([^\.]*)$/)[1];

if(e&&this.codecs[e])return f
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
function b(b,e,l,m){
try{
var n=window.XDomainRequest?new XDomainRequest:new XMLHttpRequest,j;
switch(b){
case "single-metric-write":j=c+"/metric/write/"+d+"/"+e+"/"+l;
break;
case "single-metric-read":j=c+"/metric/read/single/"+d+"/"+e;
break;
case "multi-metric-write":j=c+"/metric/write";
break;
case "multi-metric-read":j=c+"/metric/read/multi/"+d+"?"+e;
break;
case "leaderboard-read":j=c+"/leaderboard/read/"+d+"?"+e;
break;
case "leaderboard-write":break;
default:console.log("no mode found")
}n.onerror=
function(){
console.log(n.responseText)
};
n.onload=function(){
var b=JSON.parse(n.responseText);
m?(console.log("passing to callback ..."),m(b)):console.log(b)
};
window.XDomainRequest?n.open("GET",j):n.open("GET",j,!0);
n.send()
}catch(p){
console.log(p)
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
var e={

};
e.data=JSON.stringify(b);
e.game_key=d;
try{
$.post(c+"/metric/write",e,function(b){
console.log("Response: "+b)
})
}catch(l){
console.log(l)
}
},Read:function(c,d,l){
var m="";
for(i=0;
i<c.length;
i++)m+="metric_name=",m+=c[i],i!=c.length-1&&(m+="&");
m+=l?"&rank_ascending=yes":"&rank_ascending=no";
console.log(m);
b("multi-metric-read",m,0,d)
}
};
MarketJS.Player={

};
MarketJS.Player.Read={
Leaderboard:function(b,e,l){
b=c+"/read/player/game/leaderboard/"+b+"/"+e+
"/"+d;
e={

};
try{
$.get(b,e,l,"json")
}catch(m){
console.log(m)
}
}
};
MarketJS.Login={
Basic:function(b,e){
var l={

};
l.game_key=d;
l.login_method="basic";
for(var m in b)l[m]=b[m];
console.log("login payload:",l);
try{
$.post(c+"/login",l,e)
}catch(n){
console.log(n)
}
}
};
MarketJS.Leaderboard={
Write:function(b,e,l,m){
var n={

};
n.game_key=d;
n.player_key=b;
n.metric_name=e;
n.metric_value=l;
n.cumulative=m?"true":"false";
try{
$.post(c+"/write/leaderboard",n,function(b){
console.log("Response: "+b)
})
}catch(j){
console.log(j)
}
},
Read:function(c,d,l,m){
c="metric_name="+c+(d?"&rank_ascending=yes":"&rank_ascending=no");
c+="&metric_count=";
c+=l;
b("leaderboard-read",c,0,m)
}
};
MarketJS.Platform={
Read:function(){
var b=/iPhone/i.test(navigator.userAgent),c=/iPad/i.test(navigator.userAgent),d=/android/i.test(navigator.userAgent),m=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(navigator.userAgent);
return b?"iPhone":c?"iPad":d?"Android":m?"WebView":"Web"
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
e.lastIndex=0;
return e.test(b)?'"'+b.replace(e,function(b){
var c=n[b];
return"string"===typeof c?c:"\\u"+("0000"+b.charCodeAt(0).toString(16)).slice(-4)
})+'"':'"'+b+'"'
}function d(b,e){
var f,s,n,x,C=l,B,z=e[b];
z&&"object"===typeof z&&"function"===typeof z.toJSON&&(z=z.toJSON(b));
"function"===typeof j&&(z=j.call(e,b,z));
switch(typeof z){
case "string":return c(z);
case "number":return isFinite(z)?String(z):"null";
case "boolean":case "null":return String(z);

case "object":if(!z)return"null";
l+=m;
B=[];
if("[object Array]"===Object.prototype.toString.apply(z)){
x=z.length;
for(f=0;
f<x;
f+=1)B[f]=d(f,z)||"null";
n=0===B.length?"[]":l?"[\n"+l+B.join(",\n"+l)+"\n"+C+"]":"["+B.join(",")+"]";
l=C;
return n
}if(j&&"object"===typeof j){
x=j.length;
for(f=0;
f<x;
f+=1)s=j[f],"string"===typeof s&&(n=d(s,z))&&B.push(c(s)+(l?": ":":")+n)
}else for(s in z)Object.hasOwnProperty.call(z,s)&&(n=d(s,z))&&B.push(c(s)+(l?": ":":")+n);
n=0===B.length?"{

}":l?"{
\n"+l+B.join(",\n"+l)+"\n"+
C+"
}":"{
"+B.join(",")+"
}";
l=C;
return n
}
}"function"!==typeof Date.prototype.toJSON&&(Date.prototype.toJSON=function(){
return isFinite(this.valueOf())?this.getUTCFullYear()+"-"+b(this.getUTCMonth()+1)+"-"+b(this.getUTCDate())+"T"+b(this.getUTCHours())+":"+b(this.getUTCMinutes())+":"+b(this.getUTCSeconds())+"Z":null
},String.prototype.toJSON=Number.prototype.toJSON=Boolean.prototype.toJSON=function(){
return this.valueOf()
});
var f=/[\u0000\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,
e=/[\\\"\x00-\x1f\x7f-\x9f\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,l,m,n={
"\b":"\\b","\t":"\\t","\n":"\\n","\f":"\\f","\r":"\\r",'"':'\\"',"\\":"\\\\"
},j;
"function"!==typeof JSON.stringify&&(JSON.stringify=function(b,c,e){
var f;
m=l="";
if("number"===typeof e)for(f=0;
f<e;
f+=1)m+=" ";
else"string"===typeof e&&(m=e);
if((j=c)&&"function"!==typeof c&&("object"!==typeof c||"number"!==typeof c.length))throw Error("JSON.stringify");
return d("",{
"":b
})
});

"function"!==typeof JSON.parse&&(JSON.parse=function(b,c){
function d(b,j){
var e,f,l=b[j];
if(l&&"object"===typeof l)for(e in l)Object.hasOwnProperty.call(l,e)&&(f=d(l,e),void 0!==f?l[e]=f:delete l[e]);
return c.call(b,j,l)
}var j;
b=String(b);
f.lastIndex=0;
f.test(b)&&(b=b.replace(f,function(b){
return"\\u"+("0000"+b.charCodeAt(0).toString(16)).slice(-4)
}));
if(/^[\],:{

}\s]*$/.test(b.replace(/\\(?:["\\\/bfnrt]|u[0-9a-fA-F]{
4
})/g,"@").replace(/"[^"\\\n\r]*"|true|false|null|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?/g,
"]").replace(/(?:^|:|,)(?:\s*\[)+/g,"")))return j=eval("("+b+")"),"function"===typeof c?d({
"":j
},""):j;
throw new SyntaxError("JSON.parse");

})
})();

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
d.ctx||n();
if("undefined"!==typeof b&&0<=b&&1>=b){
d._volume=b;
if(d._muted)return d;

d.usingWebAudio&&(d.masterGain.gain.value=b);
for(var e=0;
e<d._howls.length;
e++)if(!d._howls[e]._webAudio)for(var f=d._howls[e]._getSoundIds(),l=0;
l<f.length;
l++){
var m=d._howls[e]._soundById(f[l]);
m&&m._node&&(m._node.volume=m._volume*b)
}return d
}return d._volume
},mute:function(b){
var d=this||c;
d.ctx||n();
d._muted=b;
d.usingWebAudio&&(d.masterGain.gain.value=b?0:d._volume);
for(var e=0;
e<d._howls.length;
e++)if(!d._howls[e]._webAudio)for(var f=d._howls[e]._getSoundIds(),l=0;
l<f.length;
l++){
var m=d._howls[e]._soundById(f[l]);

m&&m._node&&(m._node.muted=b?!0:m._muted)
}return d
},unload:function(){
for(var b=this||c,d=b._howls.length-1;
0<=d;
d--)b._howls[d].unload();
b.usingWebAudio&&b.ctx&&"undefined"!==typeof b.ctx.close&&(b.ctx.close(),b.ctx=null,n());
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
}catch(e){
b.noAudio=!0
}else b.noAudio=!0;
try{
d=new Audio,d.muted&&(b.noAudio=!0)
}catch(f){

}b.noAudio||b._setupCodecs();
return b
},_setupCodecs:function(){
var b=this||c,d=null;
try{
d="undefined"!==typeof Audio?new Audio:null
}catch(e){
return b
}if(!d||"function"!==typeof d.canPlayType)return b;
var f=d.canPlayType("audio/mpeg;
").replace(/^no$/,""),l=b._navigator&&b._navigator.userAgent.match(/OPR\/([0-6].)/g),l=l&&33>parseInt(l[0].split("/")[1],10);
b._codecs={
mp3:!(l||!f&&!d.canPlayType("audio/mp3;
").replace(/^no$/,
"")),mpeg:!!f,opus:!!d.canPlayType('audio/ogg;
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
b._navigator.userAgent),e=!!("ontouchend"in window||b._navigator&&0<b._navigator.maxTouchPoints||b._navigator&&0<b._navigator.msMaxTouchPoints);
if(!b._mobileEnabled&&b.ctx&&(d||e)){
b._mobileEnabled=!1;
!b._mobileUnloaded&&44100!==b.ctx.sampleRate&&(b._mobileUnloaded=!0,b.unload());
b._scratchBuffer=b.ctx.createBuffer(1,1,22050);
var f=function(){
var c=b.ctx.createBufferSource();
c.buffer=b._scratchBuffer;
c.connect(b.ctx.destination);
"undefined"===typeof c.start?c.noteOn(0):c.start(0);
c.onended=function(){
c.disconnect(0);

b._mobileEnabled=!0;
b.mobileAutoEnable=!1;
document.removeEventListener("touchend",f,!0)
}
};
document.addEventListener("touchend",f,!0);
return b
}
},_autoSuspend:function(){
var b=this;
if(b.autoSuspend&&b.ctx&&"undefined"!==typeof b.ctx.suspend&&c.usingWebAudio){
for(var d=0;
d<b._howls.length;
d++)if(b._howls[d]._webAudio)for(var e=0;
e<b._howls[d]._sounds.length;
e++)if(!b._howls[d]._sounds[e]._paused)return b;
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
c.ctx||n();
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
var q,r;
if(this._format&&this._format[d])q=this._format[d];
else{
r=this._src[d];
if("string"!==typeof r){
this._emit("loaderror",null,"Non-string found in selected audio sources - ignoring.");
continue
}(q=/^data:audio\/([^;
,]+);
/i.exec(r))||(q=/\.([^.]+)$/.exec(r.split("?",1)[0]));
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
new f(this);
if(this._webAudio){
var s=this,n=s._src;
if(e[n])s._duration=e[n].duration,m(s);
else if(/^data:[^;
]+;
base64,/.test(n)){
b=atob(n.split(",")[1]);
d=new Uint8Array(b.length);
for(q=0;
q<b.length;
++q)d[q]=b.charCodeAt(q);
l(d.buffer,s)
}else{
var x=new XMLHttpRequest;
x.open("GET",n,!0);
x.responseType="arraybuffer";
x.onload=function(){
var b=(x.status+"")[0];
"0"!==b&&"2"!==b&&"3"!==b?s._emit("loaderror",null,"Failed loading audio file with status: "+
x.status+"."):l(x.response,s)
};
x.onerror=function(){
s._webAudio&&(s._html5=!0,s._webAudio=!1,s._sounds=[],delete e[n],s.load())
};
try{
x.send()
}catch(C){
x.onerror()
}
}
}return this
}this._emit("loaderror",null,"No codec support for selected audio sources.")
}
},play:function(b,d){
var e=this,f=null;
if("number"===typeof b)f=b,b=null;
else{
if("string"===typeof b&&"loaded"===e._state&&!e._sprite[b])return null;
if("undefined"===typeof b){
b="__default";
for(var l=0,m=0;
m<e._sounds.length;
m++)e._sounds[m]._paused&&
!e._sounds[m]._ended&&(l++,f=e._sounds[m]._id);
1===l?b=null:f=null
}
}var n=f?e._soundById(f):e._inactiveSound();
if(!n)return null;
f&&!b&&(b=n._sprite||"__default");
if("loaded"!==e._state&&!e._sprite[b])return e._queue.push({
event:"play",action:function(){
e.play(e._soundById(n._id)?n._id:void 0)
}
}),n._id;
if(f&&!n._paused)return d||setTimeout(function(){
e._emit("play",n._id)
},0),n._id;
e._webAudio&&c._autoResume();
var C=Math.max(0,0<n._seek?n._seek:e._sprite[b][0]/1E3),B=Math.max(0,(e._sprite[b][0]+e._sprite[b][1])/
1E3-C),z=1E3*B/Math.abs(n._rate);
n._paused=!1;
n._ended=!1;
n._sprite=b;
n._seek=C;
n._start=e._sprite[b][0]/1E3;
n._stop=(e._sprite[b][0]+e._sprite[b][1])/1E3;
n._loop=!(!n._loop&&!e._sprite[b][2]);
var D=n._node;
if(e._webAudio)f=function(){
e._refreshBuffer(n);
D.gain.setValueAtTime(n._muted||e._muted?0:n._volume,c.ctx.currentTime);
n._playStart=c.ctx.currentTime;
"undefined"===typeof D.bufferSource.start?n._loop?D.bufferSource.noteGrainOn(0,C,86400):D.bufferSource.noteGrainOn(0,C,B):n._loop?D.bufferSource.start(0,
C,86400):D.bufferSource.start(0,C,B);
Infinity!==z&&(e._endTimers[n._id]=setTimeout(e._ended.bind(e,n),z));
d||setTimeout(function(){
e._emit("play",n._id)
},0)
},l="running"===c.state,"loaded"===e._state&&l?f():(e.once(l?"load":"resume",f,l?n._id:null),e._clearTimer(n._id));
else{
var S=function(){
D.currentTime=C;
D.muted=n._muted||e._muted||c._muted||D.muted;
D.volume=n._volume*c.volume();
D.playbackRate=n._rate;
setTimeout(function(){
D.play();
Infinity!==z&&(e._endTimers[n._id]=setTimeout(e._ended.bind(e,
n),z));
d||e._emit("play",n._id)
},0)
},f="loaded"===e._state&&(window&&window.ejecta||!D.readyState&&c._navigator.isCocoonJS);
if(4===D.readyState||f)S();
else{
var ba=function(){
S();
D.removeEventListener(c._canPlayEvent,ba,!1)
};
D.addEventListener(c._canPlayEvent,ba,!1);
e._clearTimer(n._id)
}
}return n._id
},pause:function(b,c){
var d=this;
if("loaded"!==d._state)return d._queue.push({
event:"pause",action:function(){
d.pause(b)
}
}),d;
for(var e=d._getSoundIds(b),f=0;
f<e.length;
f++){
d._clearTimer(e[f]);
var l=d._soundById(e[f]);

if(l&&!l._paused&&(l._seek=d.seek(e[f]),l._rateSeek=0,l._paused=!0,d._stopFade(e[f]),l._node))if(d._webAudio){
if(!l._node.bufferSource)break;
"undefined"===typeof l._node.bufferSource.stop?l._node.bufferSource.noteOff(0):l._node.bufferSource.stop(0);
d._cleanBuffer(l._node)
}else(!isNaN(l._node.duration)||Infinity===l._node.duration)&&l._node.pause();
c||d._emit("pause",l?l._id:null)
}return d
},stop:function(b,c){
var d=this;
if("loaded"!==d._state)return d._queue.push({
event:"stop",action:function(){
d.stop(b)
}
}),
d;
for(var e=d._getSoundIds(b),f=0;
f<e.length;
f++){
d._clearTimer(e[f]);
var l=d._soundById(e[f]);
if(l&&(l._seek=l._start||0,l._rateSeek=0,l._paused=!0,l._ended=!0,d._stopFade(e[f]),l._node))if(d._webAudio){
if(!l._node.bufferSource){
c||d._emit("stop",l._id);
break
}"undefined"===typeof l._node.bufferSource.stop?l._node.bufferSource.noteOff(0):l._node.bufferSource.stop(0);
d._cleanBuffer(l._node)
}else if(!isNaN(l._node.duration)||Infinity===l._node.duration)l._node.currentTime=l._start||0,l._node.pause();

l&&!c&&d._emit("stop",l._id)
}return d
},mute:function(b,d){
var e=this;
if("loaded"!==e._state)return e._queue.push({
event:"mute",action:function(){
e.mute(b,d)
}
}),e;
if("undefined"===typeof d)if("boolean"===typeof b)e._muted=b;
else return e._muted;
for(var f=e._getSoundIds(d),l=0;
l<f.length;
l++){
var m=e._soundById(f[l]);
m&&(m._muted=b,e._webAudio&&m._node?m._node.gain.setValueAtTime(b?0:m._volume,c.ctx.currentTime):m._node&&(m._node.muted=c._muted?!0:b),e._emit("mute",m._id))
}return e
},volume:function(){
var b=
this,d=arguments,e,f;
if(0===d.length)return b._volume;
1===d.length||2===d.length&&"undefined"===typeof d[1]?0<=b._getSoundIds().indexOf(d[0])?f=parseInt(d[0],10):e=parseFloat(d[0]):2<=d.length&&(e=parseFloat(d[0]),f=parseInt(d[1],10));
var l;
if("undefined"!==typeof e&&0<=e&&1>=e){
if("loaded"!==b._state)return b._queue.push({
event:"volume",action:function(){
b.volume.apply(b,d)
}
}),b;
"undefined"===typeof f&&(b._volume=e);
f=b._getSoundIds(f);
for(var m=0;
m<f.length;
m++)if(l=b._soundById(f[m]))l._volume=
e,d[2]||b._stopFade(f[m]),b._webAudio&&l._node&&!l._muted?l._node.gain.setValueAtTime(e,c.ctx.currentTime):l._node&&!l._muted&&(l._node.volume=e*c.volume()),b._emit("volume",l._id)
}else return(l=f?b._soundById(f):b._sounds[0])?l._volume:0;
return b
},fade:function(b,d,e,f){
var l=this,m=Math.abs(b-d),n=b>d?"out":"in",C=m/0.01,m=0<C?e/C:e;
4>m&&(C=Math.ceil(C/(4/m)),m=4);
if("loaded"!==l._state)return l._queue.push({
event:"fade",action:function(){
l.fade(b,d,e,f)
}
}),l;
l.volume(b,f);
for(var B=l._getSoundIds(f),
z=0;
z<B.length;
z++){
var D=l._soundById(B[z]);
if(D){
f||l._stopFade(B[z]);
if(l._webAudio&&!D._muted){
var S=c.ctx.currentTime,ba=S+e/1E3;
D._volume=b;
D._node.gain.setValueAtTime(b,S);
D._node.gain.linearRampToValueAtTime(d,ba)
}var G=b;
D._interval=setInterval(function(b,c){
0<C&&(G+="in"===n?0.01:-0.01);
G=Math.max(0,G);
G=Math.min(1,G);
G=Math.round(100*G)/100;
l._webAudio?("undefined"===typeof f&&(l._volume=G),c._volume=G):l.volume(G,b,!0);
G===d&&(clearInterval(c._interval),c._interval=null,l.volume(G,b),
l._emit("fade",b))
}.bind(l,B[z],D),m)
}
}return l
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
for(var e=0;
e<d.length;
e++)if(b=this._soundById(d[e]))if(b._loop=c,this._webAudio&&b._node&&b._node.bufferSource&&(b._node.bufferSource.loop=c))b._node.bufferSource.loopStart=b._start||0,b._node.bufferSource.loopEnd=b._stop;
return this
},rate:function(){
var b=this,d=arguments,e,f;
0===d.length?f=b._sounds[0]._id:1===d.length?0<=b._getSoundIds().indexOf(d[0])?f=parseInt(d[0],10):e=parseFloat(d[0]):2===d.length&&(e=parseFloat(d[0]),f=parseInt(d[1],10));
var l;
if("number"===typeof e){
if("loaded"!==
b._state)return b._queue.push({
event:"rate",action:function(){
b.rate.apply(b,d)
}
}),b;
"undefined"===typeof f&&(b._rate=e);
f=b._getSoundIds(f);
for(var m=0;
m<f.length;
m++)if(l=b._soundById(f[m])){
l._rateSeek=b.seek(f[m]);
l._playStart=b._webAudio?c.ctx.currentTime:l._playStart;
l._rate=e;
b._webAudio&&l._node&&l._node.bufferSource?l._node.bufferSource.playbackRate.value=e:l._node&&(l._node.playbackRate=e);
var n=b.seek(f[m]),n=1E3*((b._sprite[l._sprite][0]+b._sprite[l._sprite][1])/1E3-n)/Math.abs(l._rate);

if(b._endTimers[f[m]]||!l._paused)b._clearTimer(f[m]),b._endTimers[f[m]]=setTimeout(b._ended.bind(b,l),n);
b._emit("rate",l._id)
}
}else return(l=b._soundById(f))?l._rate:b._rate;
return b
},seek:function(){
var b=this,d=arguments,e,f;
0===d.length?f=b._sounds[0]._id:1===d.length?0<=b._getSoundIds().indexOf(d[0])?f=parseInt(d[0],10):(f=b._sounds[0]._id,e=parseFloat(d[0])):2===d.length&&(e=parseFloat(d[0]),f=parseInt(d[1],10));
if("undefined"===typeof f)return b;
if("loaded"!==b._state)return b._queue.push({
event:"seek",
action:function(){
b.seek.apply(b,d)
}
}),b;
var l=b._soundById(f);
if(l)if("number"===typeof e&&0<=e){
var m=b.playing(f);
m&&b.pause(f,!0);
l._seek=e;
l._ended=!1;
b._clearTimer(f);
m&&b.play(f,!0);
!b._webAudio&&l._node&&(l._node.currentTime=e);
b._emit("seek",f)
}else return b._webAudio?(e=b.playing(f)?c.ctx.currentTime-l._playStart:0,l._seek+((l._rateSeek?l._rateSeek-l._seek:0)+e*Math.abs(l._rate))):l._node.currentTime;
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
var f=c._howls.indexOf(this);
0<=f&&c._howls.splice(f,1)
}b=!0;
for(d=0;
d<c._howls.length;
d++)if(c._howls[d]._src===this._src){
b=!1;
break
}e&&b&&delete e[this._src];
c.noAudio=!1;
this._state="unloaded";
this._sounds=[];
return null
},on:function(b,c,d,e){
b=this["_on"+b];
"function"===typeof c&&b.push(e?{
id:d,fn:c,once:e
}:{
id:d,fn:c
});
return this
},off:function(b,c,d){
var e=this["_on"+
b],f=0;
if(c)for(f=0;
f<e.length;
f++){
if(c===e[f].fn&&d===e[f].id){
e.splice(f,1);
break
}
}else if(b)this["_on"+b]=[];
else{
b=Object.keys(this);
for(f=0;
f<b.length;
f++)0===b[f].indexOf("_on")&&Array.isArray(this[b[f]])&&(this[b[f]]=[])
}return this
},once:function(b,c,d){
this.on(b,c,d,1);
return this
},_emit:function(b,c,d){
for(var e=this["_on"+b],f=e.length-1;
0<=f;
f--)if(!e[f].id||e[f].id===c||"load"===b)setTimeout(function(b){
b.call(this,c,d)
}.bind(this,e[f].fn),0),e[f].once&&this.off(b,e[f].fn,e[f].id);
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
var e=1E3*(b._stop-b._start)/Math.abs(b._rate);
this._endTimers[b._id]=setTimeout(this._ended.bind(this,
b),e)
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
return new f(this)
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
b._node.bufferSource.buffer=e[this._src];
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
var f=function(b){
this._parent=b;
this.init()
};
f.prototype={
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
var e={

},l=function(b,d){
c.ctx.decodeAudioData(b,function(b){
b&&0<d._sounds.length&&(e[d._src]=b,m(d,b))
},function(){
d._emit("loaderror",null,"Decoding audio data failed.")
})
},m=function(b,
c){
c&&!b._duration&&(b._duration=c.duration);
0===Object.keys(b._sprite).length&&(b._sprite={
__default:[0,1E3*b._duration]
});
"loaded"!==b._state&&(b._state="loaded",b._emit("load"),b._loadQueue())
},n=function(){
try{
"undefined"!==typeof AudioContext?c.ctx=new AudioContext:"undefined"!==typeof webkitAudioContext?c.ctx=new webkitAudioContext:c.usingWebAudio=!1
}catch(b){
c.usingWebAudio=!1
}var d=/iP(hone|od|ad)/.test(c._navigator&&c._navigator.platform),e=c._navigator&&c._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
e=e?parseInt(e[1],10):null;
if(d&&e&&9>e&&(d=/safari/.test(c._navigator&&c._navigator.userAgent.toLowerCase()),c._navigator&&c._navigator.standalone&&!d||c._navigator&&!c._navigator.standalone&&!d))c.usingWebAudio=!1;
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
"undefined"!==typeof window?(window.HowlerGlobal=b,window.Howler=c,window.Howl=d,window.Sound=f):"undefined"!==typeof global&&(global.HowlerGlobal=b,global.Howler=c,global.Howl=d,global.Sound=f)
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
HowlerGlobal.prototype.orientation=function(b,c,d,f,j,p){
if(!this.ctx||!this.ctx.listener)return this;
var q=this._orientation;
c="number"!==typeof c?q[1]:c;
d="number"!==typeof d?q[2]:d;
f="number"!==typeof f?q[3]:f;
j="number"!==typeof j?q[4]:j;
p="number"!==typeof p?q[5]:p;
if("number"===typeof b)this._orientation=[b,c,d,f,j,p],this.ctx.listener.setOrientation(b,c,d,f,j,p);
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
var n="undefined"===typeof Howler.ctx.createStereoPanner?"spatial":"stereo";
if("undefined"===typeof c)if("number"===typeof b)d._stereo=b,d._pos=[b,0,0];
else return d._stereo;
for(var j=d._getSoundIds(c),p=0;
p<j.length;
p++){
var q=d._soundById(j[p]);
if(q)if("number"===typeof b)q._stereo=b,q._pos=[b,0,0],q._node&&(q._pannerAttr.panningModel="equalpower",(!q._panner||!q._panner.pan)&&f(q,n),"spatial"===n?q._panner.setPosition(b,0,0):q._panner.pan.value=b),d._emit("stereo",q._id);
else return q._stereo
}return d
};

Howl.prototype.pos=function(b,c,d,n){
var j=this;
if(!j._webAudio)return j;
if("loaded"!==j._state)return j._queue.push({
event:"pos",action:function(){
j.pos(b,c,d,n)
}
}),j;
c="number"!==typeof c?0:c;
d="number"!==typeof d?-0.5:d;
if("undefined"===typeof n)if("number"===typeof b)j._pos=[b,c,d];
else return j._pos;
for(var p=j._getSoundIds(n),q=0;
q<p.length;
q++){
var r=j._soundById(p[q]);
if(r)if("number"===typeof b)r._pos=[b,c,d],r._node&&((!r._panner||r._panner.pan)&&f(r,"spatial"),r._panner.setPosition(b,c,
d)),j._emit("pos",r._id);
else return r._pos
}return j
};
Howl.prototype.orientation=function(b,c,d,n){
var j=this;
if(!j._webAudio)return j;
if("loaded"!==j._state)return j._queue.push({
event:"orientation",action:function(){
j.orientation(b,c,d,n)
}
}),j;
c="number"!==typeof c?j._orientation[1]:c;
d="number"!==typeof d?j._orientation[2]:d;
if("undefined"===typeof n)if("number"===typeof b)j._orientation=[b,c,d];
else return j._orientation;
for(var p=j._getSoundIds(n),q=0;
q<p.length;
q++){
var r=j._soundById(p[q]);

if(r)if("number"===typeof b)r._orientation=[b,c,d],r._node&&(r._panner||(r._pos||(r._pos=j._pos||[0,0,-0.5]),f(r,"spatial")),r._panner.setOrientation(b,c,d)),j._emit("orientation",r._id);
else return r._orientation
}return j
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
for(var n=0;
n<d.length;
n++)if(b=this._soundById(d[n])){
var j=b._pannerAttr,j={
coneInnerAngle:"undefined"!==typeof c.coneInnerAngle?c.coneInnerAngle:j.coneInnerAngle,coneOuterAngle:"undefined"!==typeof c.coneOuterAngle?c.coneOuterAngle:j.coneOuterAngle,
coneOuterGain:"undefined"!==typeof c.coneOuterGain?c.coneOuterGain:j.coneOuterGain,distanceModel:"undefined"!==typeof c.distanceModel?c.distanceModel:j.distanceModel,maxDistance:"undefined"!==typeof c.maxDistance?c.maxDistance:j.maxDistance,panningModel:"undefined"!==typeof c.panningModel?c.panningModel:j.panningModel,refDistance:"undefined"!==typeof c.refDistance?c.refDistance:j.refDistance,rolloffFactor:"undefined"!==typeof c.rolloffFactor?c.rolloffFactor:j.rolloffFactor
},p=b._panner;
p?(p.coneInnerAngle=
j.coneInnerAngle,p.coneOuterAngle=j.coneOuterAngle,p.coneOuterGain=j.coneOuterGain,p.distanceModel=j.distanceModel,p.maxDistance=j.maxDistance,p.panningModel=j.panningModel,p.refDistance=j.refDistance,p.rolloffFactor=j.rolloffFactor):(b._pos||(b._pos=this._pos||[0,0,-0.5]),f(b,"spatial"))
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
var f=function(b,c){
"spatial"===(c||"spatial")?(b._panner=Howler.ctx.createPanner(),b._panner.coneInnerAngle=b._pannerAttr.coneInnerAngle,b._panner.coneOuterAngle=b._pannerAttr.coneOuterAngle,b._panner.coneOuterGain=b._pannerAttr.coneOuterGain,
b._panner.distanceModel=b._pannerAttr.distanceModel,b._panner.maxDistance=b._pannerAttr.maxDistance,b._panner.panningModel=b._pannerAttr.panningModel,b._panner.refDistance=b._pannerAttr.refDistance,b._panner.rolloffFactor=b._pannerAttr.rolloffFactor,b._panner.setPosition(b._pos[0],b._pos[1],b._pos[2]),b._panner.setOrientation(b._orientation[0],b._orientation[1],b._orientation[2])):(b._panner=Howler.ctx.createStereoPanner(),b._panner.pan.value=b._stereo);
b._panner.connect(b._node);
b._paused||b._parent.pause(b._id,
!0).play(b._id)
}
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
},setVendorAttribute:function(b,c,d){
var f=c.charAt(0).toUpperCase()+c.substr(1);
b[c]=b["ms"+f]=b["moz"+f]=b["webkit"+f]=b["o"+f]=d
},getVendorAttribute:function(b,c){
var d=c.charAt(0).toUpperCase()+
c.substr(1);
return b[c]||b["ms"+d]||b["moz"+d]||b["webkit"+d]||b["o"+d]
},normalizeVendorAttribute:function(b,c){
var d=ig.getVendorAttribute(b,c);
!b[c]&&d&&(b[c]=d)
},getImagePixels:function(b,c,d,f,e){
var l=ig.$new("canvas");
l.width=b.width;
l.height=b.height;
var m=l.getContext("2d");
ig.System.SCALE.CRISP(l,m);
var n=ig.getVendorAttribute(m,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(m,"getImageDataHD");
var B=b.width/n,z=b.height/n;
l.width=Math.ceil(B);
l.height=Math.ceil(z);
m.drawImage(b,
0,0,B,z);
return 1===n?m.getImageData(c,d,f,e):m.getImageDataHD(c,d,f,e)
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
var d=ig.prefix+ig.lib+b.replace(/\./g,"/")+".js"+ig.nocache,f=ig.$new("script");
f.type="text/javascript";
f.src=d;
f.onload=function(){
ig._waitForOnload--;
ig._execModules()
};
f.onerror=function(){
throw"Failed to load module "+
b+" at "+d+" required from "+c;

};
ig.$("head")[0].appendChild(f)
},_execModules:function(){
for(var b=!1,c=0;
c<ig._loadQueue.length;
c++){
for(var d=ig._loadQueue[c],f=!0,e=0;
e<d.requires.length;
e++){
var l=d.requires[e];
ig.modules[l]?ig.modules[l].loaded||(f=!1):(f=!1,ig._loadScript(l,d.name))
}f&&d.body&&(ig._loadQueue.splice(c,1),d.loaded=!0,d.body(),b=!0,c--)
}if(b)ig._execModules();
else if(!ig.baked&&0==ig._waitForOnload&&0!=ig._loadQueue.length){
b=[];
for(c=0;
c<ig._loadQueue.length;
c++){
f=[];
l=ig._loadQueue[c].requires;

for(e=0;
e<l.length;
e++)d=ig.modules[l[e]],(!d||!d.loaded)&&f.push(l[e]);
b.push(ig._loadQueue[c].name+" (requires: "+f.join(", ")+")")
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
var f=1,e={

};
b.ig.setAnimation=function(c,d){
var l=f++;
e[l]=!0;
var m=function(){
e[l]&&(b.requestAnimationFrame(m,d),c())
};
b.requestAnimationFrame(m,d);
return l
};
b.ig.clearAnimation=function(b){
delete e[b]
}
}else b.ig.setAnimation=function(c){
return b.setInterval(c,1E3/60)
},b.ig.clearAnimation=function(c){
b.clearInterval(c)
};
var l=!1,m=/xyz/.test(function(){
xyz
})?/\bparent\b/:
/.*/;
b.ig.Class=function(){

};
var n=function(b){
var c=this.prototype,d={

},f;
for(f in b)"function"==typeof b[f]&&"function"==typeof c[f]&&m.test(b[f])?(d[f]=c[f],c[f]=function(b,c){
return function(){
var f=this.parent;
this.parent=d[b];
var e=c.apply(this,arguments);
this.parent=f;
return e
}
}(f,b[f])):c[f]=b[f]
};
b.ig.Class.extend=function(c){
function d(){
if(!l){
if(this.staticInstantiate){
var b=this.staticInstantiate.apply(this,arguments);
if(b)return b
}for(var c in this)"object"==typeof this[c]&&(this[c]=
ig.copy(this[c]));
this.init&&this.init.apply(this,arguments)
}return this
}var f=this.prototype;
l=!0;
var e=new this;
l=!1;
for(var s in c)e[s]="function"==typeof c[s]&&"function"==typeof f[s]&&m.test(c[s])?function(b,c){
return function(){
var d=this.parent;
this.parent=f[b];
var e=c.apply(this,arguments);
this.parent=d;
return e
}
}(s,c[s]):c[s];
d.prototype=e;
d.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=n;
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
var f=f.getImageData(0,0,this.width,this.height),e=ig.$new("canvas");
e.width=c;
e.height=d;
for(var l=e.getContext("2d"),m=l.getImageData(0,0,c,d),n=0;
n<d;
n++)for(var j=0;
j<c;
j++){
var p=4*(Math.floor(n/b)*this.width+Math.floor(j/b)),q=4*(n*c+j);
m.data[q]=f.data[p];
m.data[q+1]=f.data[p+1];
m.data[q+2]=f.data[p+2];
m.data[q+3]=f.data[p+3]
}l.putImageData(m,0,0);
this.data=
e
},draw:function(b,c,d,f,e,l){
if(this.loaded){
var m=ig.system.scale;
e=(e?e:this.width)*m;
l=(l?l:this.height)*m;
ig.system.context.drawImage(this.data,d?d*m:0,f?f*m:0,e,l,ig.system.getDrawPos(b),ig.system.getDrawPos(c),e,l);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,f,e,l,m){
e=e?e:f;
if(this.loaded&&!(f>this.width||e>this.height)){
var n=ig.system.scale,j=Math.floor(f*n),p=Math.floor(e*n),q=l?-1:1,r=m?-1:1;
if(l||m)ig.system.context.save(),ig.system.context.scale(q,r);
ig.system.context.drawImage(this.data,
Math.floor(d*f)%this.width*n,Math.floor(d*f/this.width)*e*n,j,p,ig.system.getDrawPos(b)*q-(l?j:0),ig.system.getDrawPos(c)*r-(m?p:0),j,p);
(l||m)&&ig.system.context.restore();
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
for(var e=this.height+this.lineSpacing,l=0;
l<b.length;
l++)this.draw(b[l],c,d+l*e,f)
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
var f=ig.system.scale,e=this.widthMap[b]*f,l=(this.height-2)*f;
ig.system.context.drawImage(this.data,this.indices[b]*f,0,e,l,ig.system.getDrawPos(c),ig.system.getDrawPos(d),e,l);
return this.widthMap[b]+this.letterSpacing
},_loadMetrics:function(b){
this.height=b.height-1;
this.widthMap=[];
this.indices=
[];
for(var c=ig.getImagePixels(b,0,b.height-1,b.width,1),d=0,f=0,e=0;
e<b.width;
e++){
var l=4*e+3;
0!=c.data[l]?f++:0==c.data[l]&&f&&(this.widthMap.push(f),this.indices.push(e-f),d++,f=0)
}this.widthMap.push(f);
this.indices.push(e-f)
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
var e=new Audio(f);
e.load();

this.clips[b].push(e)
}return this.clips[b][0]
}var l=new Audio(f);
d&&(l.addEventListener("canplaythrough",function n(c){
l.removeEventListener("canplaythrough",n,!1);
d(b,!0,c)
},!1),l.addEventListener("error",function(c){
d(b,!0,c)
},!1));
l.preload="auto";
l.load();
this.clips[b]=[l];
if(c)for(c=1;
c<ig.Sound.channels;
c++)e=new Audio(f),e.load(),this.clips[b].push(e);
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
ig.Timer.timeScale=ig.ua.iPhone?1.2:ig.ua.mobile?1.3:1;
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
fps:30,width:320,height:240,realWidth:320,realHeight:240,scale:1,tick:0,animationId:0,newGameClass:null,running:!1,delegate:null,clock:null,canvas:null,context:null,init:function(b,c,d,f,e){
this.fps=c;
this.clock=new ig.Timer;
this.canvas=ig.$(b);
this.resize(d,f,e);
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
ig.system.canvas,d=0,f=0;
null!=c;
)d+=c.offsetLeft,f+=c.offsetTop,c=c.offsetParent;
var c=b.pageX,e=b.pageY;
b.touches&&(c=b.touches[0].clientX,e=b.touches[0].clientY);
this.mouse.x=(c-d)/ig.system.scale;
this.mouse.y=(e-f)/ig.system.scale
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
name:"button",path:"media/audio/sfx/button"
},{
name:"correct",path:"media/audio/sfx/correct"
},{
name:"thunder",path:"media/audio/sfx/thunder"
},{
name:"blop",path:"media/audio/sfx/blop"
},{
name:"blop2",path:"media/audio/sfx/blop2"
},{
name:"boom",path:"media/audio/sfx/boom"
},{
name:"yipee",path:"media/audio/sfx/yipee"
},{
name:"bike",path:"media/audio/sfx/bike"
}],debug:!1,init:function(){
this.initSfx();
this.setupWindowHandler()
},allVoSoundLoaded:function(){
if(this.voSoundLoaded.length>=this.voSoundsToLoad.length){
this.debug&&
console.log("Vo ready");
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
ig.game&&ig.game.webaudioPlugin&&ig.game.webaudioPlugin.stop();

this.bgmPlaying=!1
},playBackgroundMusic:function(){
this.bgmPlaying||(this.bgmStarted=!0,ig.game&&ig.game.webaudioPlugin&&ig.game.webaudioPlugin.play(),this._unMuteBackgroundMusic(),this.bgmPlaying=!0)
},playSound:function(b){
var c=this[b];
if(c&&(!this.forceMuted||!this.muted)&&!c.isPlaying){
if(b==this.SOUNDID.bike)if(b=ig.game.fpsTimer.delta(),4>b&&(b=4),b>=this.bikeLastPlayed+4)this.bikeLastPlayed=b;
else return;
this.soundBuffer.push(c);
c.play()
}
},bikeLastPlayed:0,stopSpecificSound:function(b){
for(index=
0;
index<this.soundBuffer.length;
index++)this.soundBuffer[index]==this[b]&&(this.soundBuffer[index].isPlaying=!1,this.soundBuffer[index].stop(),this.soundBuffer.splice(index,1),b==this.SOUNDID.bike&&(this.bikeLastPlayed=0))
},stopAllAndPlaySound:function(b){
this.stopAllSounds();
this.playSound(b)
},stopAllSounds:function(){
for(index=0;
index<this.soundBuffer.length;
index++)this.soundBuffer[index].isPlaying=!1,this.soundBuffer.splice(0,1)[0].stop()
},addSound:function(b,c,d){
var f=c+this.formats.ogg;
c+=
this.formats.mp3;
this.SOUNDID[b]=b;
this[b]=d?new Howl({
src:[f,c],onload:d
}):new Howl({
src:[f,c]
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
this.forceMuted||this.unmute()
},setForceMuted:function(b){
this.forceMuted=
b
},mute:function(){
this.muted||(this._muteSounds(),this._muteBackgroundMusic(),this.muted=!0)
},unmute:function(){
this.muted&&(this._unMuteSounds(),this._unMuteBackgroundMusic(),this.muted=!1)
},setupWindowHandler:function(){
"true"===getQueryVariable("webview")?($(window).focus(function(){
ig.game&&ig.game.resumeGame();
ig.soundHandler&&ig.soundHandler.focusBlurUnmute()
}),$(window).blur(function(){
ig.game&&ig.game.pauseGame();
ig.soundHandler&&ig.soundHandler.focusBlurMute()
})):(window.onfocus=function(){
ig.game&&
ig.game.resumeGame();
ig.soundHandler&&ig.soundHandler.focusBlurUnmute()
},window.onblur=function(){
ig.game&&ig.game.pauseGame();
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
var b=
function(b){
this.voSoundLoaded.push(this[b])
}.bind(this,this.voSoundsToLoad[index].name);
this.addSound(this.voSoundsToLoad[index].name,this.voSoundsToLoad[index].path,b)
}
},setupDesktopMusic:function(){
ig.music.add("media/audio/music/bgm.*","background")
},_muteBackgroundMusic:function(){
ig.game&&ig.game.webaudioPlugin.mute();
this.debug&&console.log("BGM muted")
},_unMuteBackgroundMusic:function(){
this.bgmStarted&&(ig.game&&ig.game.webaudioPlugin.unmute(),this.debug&&console.log("BGM can play"))
},setupJukebox:function(){
this.jukebox=
new ig.Jukebox;
this.jukebox.player.setVolume(0.01);
this.stopBackgroundMusic()
},forceLoopBGM:function(){
if(this.bgmPlaying&&!this.forceMuted&&this.jukebox&&this.jukebox.player)if(this.jukebox.player.getCurrentTime()){
var b=0.06;
ig.ua.mobile&&(b=0.06,ig.ua.android&&(b=0.07));
this.jukebox.player.settings.spritemap.music&&this.jukebox.player.settings.spritemap.music.loop?this.jukebox.player.getCurrentTime()>=this.jukebox.player.settings.spritemap.music.end-b&&(this.jukebox.player.pause(),this.jukebox.player.resume(this.jukebox.player.settings.spritemap.music.start)):
this.jukebox.player.isPlaying&&this.jukebox.player.isPlaying.loop?this.jukebox.player.getCurrentTime()>=this.jukebox.player.isPlaying.end-b&&(this.jukebox.player.pause(),this.jukebox.player.resume(this.jukebox.player.isPlaying.start)):this.jukebox.player.backgroundMusic&&this.jukebox.player.backgroundMusic.loop&&this.jukebox.player.getCurrentTime()>=this.jukebox.player.backgroundMusic.end-b&&(this.jukebox.player.pause(),this.jukebox.player.resume(this.jukebox.player.backgroundMusic.start))
}else this.jukebox.player.resume()
},
setSfxVolume:function(b){
this.sfxVolume=b;
Howler.volume(this.sfxVolume)
},setMusicVolume:function(b){
this.musicVolume=b;
ig.game.webaudioPlugin.volume(this.musicVolume)
}
})
});
ig.baked=!0;

ig.module("impact.impact").requires("dom.ready","impact.loader","impact.system","impact.input","impact.sound","impact.sound-handler").defines(function(){
ig.main=function(b,c,d,f,e,l,m){
ig.system=new ig.System(b,d,f,e,l||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
ig.soundHandler=new ig.SoundHandler;
(new (m||ig.Loader)(c,ig.resources)).load()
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
var e=0;
d==b&&Math.abs(d.vel.y-c.vel.y)<d.minBounceVelocity&&(d.standing=!0,e=c.vel.x*ig.system.tick);
b=ig.game.collisionMap.trace(d.pos.x,d.pos.y,e,d==b?-f:f,d.size.x,d.size.y);
d.pos.y=b.pos.y;
d.pos.x=b.pos.x
}else ig.game.gravity&&(c.standing||0<b.vel.y)?(d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,0,-(b.pos.y+b.size.y-c.pos.y),b.size.x,b.size.y),b.pos.y=d.pos.y,0<b.bounciness&&b.vel.y>b.minBounceVelocity?b.vel.y*=-b.bounciness:(b.standing=!0,b.vel.y=0)):(d=
(b.vel.y-c.vel.y)/2,b.vel.y=-d,c.vel.y=d,e=c.vel.x*ig.system.tick,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,e,-f/2,b.size.x,b.size.y),b.pos.y=d.pos.y,b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,0,f/2,c.size.x,c.size.y),c.pos.y=b.pos.y)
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
lastSlope:1,tiledef:null,init:function(b,c,e){
this.parent(b,c);
this.tiledef=e||ig.CollisionMap.defaultTileDef;
for(var l in this.tiledef)l|0>this.lastSlope&&(this.lastSlope=l|0)
},trace:function(b,c,e,l,m,n){
var j={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},p=Math.ceil(Math.max(Math.abs(e),Math.abs(l))/this.tilesize);
if(1<p)for(var q=e/p,r=l/p,s=0;
s<p&&(q||r)&&!(this._traceStep(j,
b,c,q,r,m,n,e,l,s),b=j.pos.x,c=j.pos.y,j.collision.x&&(e=q=0),j.collision.y&&(l=r=0),j.collision.slope);
s++);
else this._traceStep(j,b,c,e,l,m,n,e,l,0);
return j
},_traceStep:function(b,c,e,l,m,n,j,p,q,r){
b.pos.x+=l;
b.pos.y+=m;
var s=0;
if(l){
var v=0<l?n:0,x=0>l?this.tilesize:0,s=Math.max(Math.floor(e/this.tilesize),0),C=Math.min(Math.ceil((e+j)/this.tilesize),this.height);
l=Math.floor((b.pos.x+v)/this.tilesize);
var B=Math.floor((c+v)/this.tilesize);
if(0<r||l==B||0>B||B>=this.width)B=-1;
if(0<=l&&l<this.width)for(var z=
s;
z<C&&!(-1!=B&&(s=this.data[z][B],1<s&&s<=this.lastSlope&&this._checkTileDef(b,s,c,e,p,q,n,j,B,z)));
z++)if(s=this.data[z][l],1==s||s>this.lastSlope||1<s&&this._checkTileDef(b,s,c,e,p,q,n,j,l,z)){
if(1<s&&s<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=s;
c=b.pos.x=l*this.tilesize-v+x;
p=0;
break
}
}if(m){
v=0<m?j:0;
m=0>m?this.tilesize:0;
s=Math.max(Math.floor(b.pos.x/this.tilesize),0);
x=Math.min(Math.ceil((b.pos.x+n)/this.tilesize),this.width);
z=Math.floor((b.pos.y+v)/this.tilesize);

C=Math.floor((e+v)/this.tilesize);
if(0<r||z==C||0>C||C>=this.height)C=-1;
if(0<=z&&z<this.height)for(l=s;
l<x&&!(-1!=C&&(s=this.data[C][l],1<s&&s<=this.lastSlope&&this._checkTileDef(b,s,c,e,p,q,n,j,l,C)));
l++)if(s=this.data[z][l],1==s||s>this.lastSlope||1<s&&this._checkTileDef(b,s,c,e,p,q,n,j,l,z)){
if(1<s&&s<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=s;
b.pos.y=z*this.tilesize-v+m;
break
}
}
},_checkTileDef:function(b,c,e,l,m,n,j,p,q,r){
var s=this.tiledef[c];
if(!s)return!1;
c=(s[2]-
s[0])*this.tilesize;
var v=(s[3]-s[1])*this.tilesize,x=s[4];
j=e+m+(0>v?j:0)-(q+s[0])*this.tilesize;
p=l+n+(0<c?p:0)-(r+s[1])*this.tilesize;
if(0<c*p-v*j){
if(0>m*-v+n*c)return x;
q=Math.sqrt(c*c+v*v);
r=v/q;
q=-c/q;
var C=j*r+p*q,s=r*C,C=q*C;
if(s*s+C*C>=m*m+n*n)return x||0.5>c*(p-n)-v*(j-m);
b.pos.x=e+m-s;
b.pos.y=l+n-C;
b.collision.slope={
x:c,y:v,nx:r,ny:q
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
trace:function(b,c,e,l){
return{
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b+e,y:c+l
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
for(var e=0;
e<f;
e++){
this.preRenderedChunks[e]=[];
for(var l=0;
l<d;
l++)this.preRenderedChunks[e][l]=this.preRenderChunk(l,e,l==d-1?b-l*this.chunkSize:this.chunkSize,e==f-1?c-e*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,
c,d,f){
var e=d/this.tilesize/ig.system.scale+1,l=f/this.tilesize/ig.system.scale+1,m=b*this.chunkSize/ig.system.scale%this.tilesize,n=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var j=ig.$new("canvas");
j.width=d;
j.height=f;
d=ig.system.context;
ig.system.context=j.getContext("2d");
for(f=0;
f<e;
f++)for(var p=0;
p<l;
p++)if(f+b<this.width&&p+c<this.height){
var q=this.data[p+c][f+b];

q&&this.tiles.drawTile(f*this.tilesize-m,p*this.tilesize-n,q-1,this.tilesize)
}ig.system.context=d;
return j
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
this.repeat&&(b%=this.width*this.tilesize*ig.system.scale,c%=this.height*this.tilesize*ig.system.scale);
var d=Math.max(Math.floor(b/
this.chunkSize),0),f=Math.max(Math.floor(c/this.chunkSize),0),e=Math.ceil((b+ig.system.realWidth)/this.chunkSize),l=Math.ceil((c+ig.system.realHeight)/this.chunkSize),m=this.preRenderedChunks[0].length,n=this.preRenderedChunks.length;
this.repeat||(e=Math.min(e,m),l=Math.min(l,n));
for(var j=0;
f<l;
f++){
for(var p=0,q=d;
q<e;
q++){
var r=this.preRenderedChunks[f%n][q%m],s=-b+q*this.chunkSize-p,v=-c+f*this.chunkSize-j;
ig.system.context.drawImage(r,s,v);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle=
"#f0f",ig.system.context.strokeRect(s,v,this.chunkSize,this.chunkSize));
this.repeat&&r.width<this.chunkSize&&s+r.width<ig.system.realWidth&&(p=this.chunkSize-r.width,e++)
}this.repeat&&r.height<this.chunkSize&&v+r.height<ig.system.realHeight&&(j=this.chunkSize-r.height,l++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),f=(this.scroll.y/this.tilesize).toInt(),e=this.scroll.x%this.tilesize,l=this.scroll.y%this.tilesize,m=-e-this.tilesize,e=ig.system.width+this.tilesize-
e,n=ig.system.height+this.tilesize-l,j=-1,l=-l-this.tilesize;
l<n;
j++,l+=this.tilesize){
var p=j+f;
if(p>=this.height||0>p){
if(!this.repeat)continue;
p=0<p?p%this.height:(p+1)%this.height+this.height-1
}for(var q=-1,r=m;
r<e;
q++,r+=this.tilesize){
b=q+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=0<b?b%this.width:(b+1)%this.width+this.width-1
}if(b=this.data[p][b])(c=this.anims[b-1])?c.draw(r,l):this.tiles.drawTile(r,l,b-1,this.tilesize)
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
var e="string"===typeof b?ig.global[b]:b;
if(!e)throw"Can't spawn entity of type "+b;
b=new e(c,d,f||{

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

},e=Math.floor(d.pos.y/this.cellSize),l=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,m=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,n=Math.floor(d.pos.x/this.cellSize);
n<l;
n++)for(var j=e;
j<m;
j++)if(b[n])if(b[n][j]){
for(var p=b[n][j],q=0;
q<p.length;
q++)d.touches(p[q])&&!f[p[q].id]&&(f[p[q].id]=!0,ig.Entity.checkPair(d,p[q]));
p.push(d)
}else b[n][j]=[d];
else b[n]={

},b[n][j]=[d]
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
bgImage:new ig.Image("media/graphics/splash/bg.jpg"),loadingBarFrameImage:new ig.Image("media/graphics/splash/loading/loadframe.png"),loadingBarImage:new ig.Image("media/graphics/splash/loading/loadbar.png"),init:function(b,c){
this.parent(b,c);
ig.ua.mobile&&_SETTINGS.Ad.Mobile.Preroll.Enabled&&MobileAdInGamePreroll.Initialize();
ig.system.context.font="18px luckiestguy, Helvetica, Verdana"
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
this.bgImage.draw(0,0);
var b;
b=(ig.system.width-252)/2;
this.loadingBarFrameImage.draw(b,397);
this.loadingBarImage.draw(b,397,0,0,252*this._drawStatus,33);
ig.system.context.font="18px komika, Helvetica, Verdana";
ig.system.context.fillText("",0,0);
ig.system.context.fillStyle="#ffffff";

ig.system.context.font="24px komika, Helvetica, Verdana";
var c=_STRINGS.Loading.Loading,d=ig.system.context.measureText(c).width,f=ig.system.context.measureText("m").width;
ig.system.context.fillText(c,b+126-d/2,413.5+f/2)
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
var e={

},l={

},m={

},n=0,j=!1,p=!1,q=!1;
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
q=b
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
n=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
p=!0;
j=new ig.Timer;
for(var d in c)this.initEnd(d,c,l);
for(d in l)this.initStart(d,l,b,e),this.initDelta(d,m,b,l)
};
this.initDelta=function(b,c,d,f){
if("object"!==typeof f[b])c[b]=f[b]-d[b];
else for(subprop in f[b])c[b]||(c[b]={

}),this.initDelta(subprop,c[b],d[b],f[b])
};
this.propUpdate=function(b,c,d,f,e){
if("object"!==typeof d[b])c[b]="undefined"!=typeof d[b]?
d[b]+f[b]*e:c[b];
else for(subprop in d[b])this.propUpdate(subprop,c[b],d[b],f[b],e)
};
this.propSet=function(b,c,d){
if("object"!==typeof c[b])d[b]=c[b];
else for(subprop in c[b])d[b]||(d[b]={

}),this.propSet(subprop,c[b],d[b])
};
this.update=function(){
if(!p)return!1;
if(this.delay){
if(j.delta()<this.delay)return;
this.delay=0;
j.reset()
}if(this.paused||this.complete)return!1;
var c=(j.delta()+n)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in m)this.propUpdate(property,b,e,m,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
q&&q.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in e)this.propSet(property,e,b);
n=0;
j.reset();
-1!=this.loopNum&&this.loopNum--
}else if(this.loop==ig.Tween.Loop.Reverse){
c={

};
d={

};
ig.merge(c,l);
ig.merge(d,e);
ig.merge(e,c);
ig.merge(l,d);
for(property in l)this.initDelta(property,m,b,l);
n=0;
j.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
n+=j.delta()
};
this.resume=function(){
this.paused=
!1;
j.reset()
};
this.stop=function(b){
b&&(this.loop=this.complete=this.paused=!1,n+=d,this.update());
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
resources:["media/audio/music/bgm.mp3","media/audio/music/bgm.ogg"],spritemap:{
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

ig.module("plugins.webaudio-music-player").defines(function(){
WebaudioMusicPlayer=ig.Class.extend({
bgmPlaying:!1,isSupported:!1,muteFlag:!1,pausedTime:0,webaudio:null,useHTML5Audio:!1,audio:null,inactiveAudio:null,codecs:null,_volume:1,soundList:{

},init:function(b){
this.webaudio={
compatibility:{

},gainNode:null,buffer:null,source_loop:{

},source_once:{

}
};
try{
this.AudioContext=window.AudioContext||window.webkitAudioContext,this.webaudio.context=new this.AudioContext,this.isSupported=!0
}catch(c){
console.log("Web Audio API not supported in this browser."),
this.webaudio=null,this.useHTML5Audio=!0
}if(this.useHTML5Audio)if("undefined"!==typeof Audio)try{
new Audio
}catch(d){
this.useHTML5Audio=!1
}else this.useHTML5Audio=!1;
this.useHTML5Audio&&(this.audio=new Audio,this.isSupported=!0,this.initHTML5Audio(b));
if(!this.isSupported)return null;
this.webaudio&&this.initWebAudio(b)
},initWebAudio:function(b){
ig.ua.iOS&&this.initIOSWebAudioUnlock();
this.webaudio.gainNode=this.webaudio.context.createGain();
this.webaudio.gainNode.connect(this.webaudio.context.destination);

this.webaudio.gainNode.gain.value=this._volume;
var c="start",d="stop",f=this.webaudio.context.createBufferSource();
"function"!==typeof f.start&&(c="noteOn");
this.webaudio.compatibility.start=c;
"function"!==typeof f.stop&&(d="noteOff");
this.webaudio.compatibility.stop=d;
for(var e in b){
this.soundList[e]=e;
c=b[e].path;
b=c+"."+ig.Sound.FORMAT.MP3.ext;
var l=c+"."+ig.Sound.FORMAT.OGG.ext;
ig.ua.mobile?ig.ua.iOS&&(l=b):(c=navigator.userAgent.toLowerCase(),-1!=c.indexOf("safari")&&-1>=c.indexOf("chrome")&&
(l=b));
var m=new XMLHttpRequest;
m.open("GET",l,!0);
m.responseType="arraybuffer";
m.onload=function(){
this.webaudio.context.decodeAudioData(m.response,function(b){
this.webaudio.buffer=b;
this.webaudio.source_loop={

};
this.bgmPlaying?this.play():this.stop()
}.bind(this),function(){
console.log('Error decoding audio "'+l+'".')
})
}.bind(this);
m.send();
break
}
},initIOSWebAudioUnlock:function(){
if(this.webaudio){
webaudio=this.webaudio;
var b=function(){
var c=webaudio.context,d=c.createBuffer(1,1,22050),f=c.createBufferSource();

f.buffer=d;
f.connect(c.destination);
"undefined"===typeof f.start?f.noteOn(0):f.start(0);
setTimeout(function(){
(f.playbackState===f.PLAYING_STATE||f.playbackState===f.FINISHED_STATE)&&window.removeEventListener("touchend",b,!1)
},0)
};
window.addEventListener("touchend",b,!1)
}
},initHTML5Audio:function(b){
if(this.useHTML5Audio&&this.audio){
var c=this.audio;
this.codecs={

};
this.codecs={
mp3:!!c.canPlayType("audio/mpeg;
").replace(/^no$/,""),opus:!!c.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),
ogg:!!c.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!c.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,""),aac:!!c.canPlayType("audio/aac;
").replace(/^no$/,""),m4a:!!(c.canPlayType("audio/x-m4a;
")||c.canPlayType("audio/m4a;
")||c.canPlayType("audio/aac;
")).replace(/^no$/,""),mp4:!!(c.canPlayType("audio/x-mp4;
")||c.canPlayType("audio/mp4;
")||c.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!c.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,"")
};
this.is={
ff:Boolean(null!=
window.mozInnerScreenX&&/firefox/.test(navigator.userAgent.toLowerCase())),ie:Boolean(document.all&&!window.opera),opera:Boolean(window.opera),chrome:Boolean(window.chrome),safari:Boolean(!window.chrome&&/safari/.test(navigator.userAgent.toLowerCase())&&window.getComputedStyle&&!window.globalStorage&&!window.opera)
};
this.playDelay=-60;
this.stopDelay=30;
this.is.chrome&&(this.playDelay=-25);
this.is.chrome&&(this.stopDelay=25);
this.is.ff&&(this.playDelay=-25);
this.is.ff&&(this.stopDelay=85);
this.is.opera&&
(this.playDelay=5);
this.is.opera&&(this.stopDelay=0);
for(var d in b){
this.soundList[d]=d;
var f=b[d].path,c=f+"."+ig.Sound.FORMAT.OGG.ext,f=f+"."+ig.Sound.FORMAT.MP3.ext,e=null;
this.codecs[ig.Sound.FORMAT.OGG.ext.toLowerCase()]?e=c:this.codecs[ig.Sound.FORMAT.MP3.ext.toLowerCase()]&&(e=f);
if(e){
ig.ua.mobile?ig.ua.iOS&&(e=f):(b=navigator.userAgent.toLowerCase(),-1!=b.indexOf("safari")&&-1>=b.indexOf("chrome")&&(e=f));
this.audio.addEventListener("error",function(){
this.audio.error&&4===this.audio.error.code&&
(this.isSupported=!1)
},!1);
this.audio.src=e;
this.audio._pos=0;
this.audio.preload="auto";
this.audio.volume=this._volume;
this.inactiveAudio=new Audio;
this.inactiveAudio.src=e;
this.inactiveAudio._pos=0;
this.inactiveAudio.preload="auto";
this.inactiveAudio.volume=this._volume;
this.inactiveAudio.load();
var l=function(){
this._duration=this.audio.duration;
this._loaded||(this._loaded=!0);
this.bgmPlaying?this.play():this.stop();
this.audio.removeEventListener("canplaythrough",l,!1)
}.bind(this);
this.audio.addEventListener("canplaythrough",
l,!1);
this.audio.load();
break
}
}
}
},play:function(b){
if(this.isSupported)if(this.bgmPlaying=!0,this.webaudio)if(this.webaudio.buffer){
if(!this.muteFlag&&(this.bgmPlaying=!0,!this.webaudio.source_loop._playing)){
this.webaudio.source_loop=this.webaudio.context.createBufferSource();
this.webaudio.source_loop.buffer=this.webaudio.buffer;
this.webaudio.source_loop.loop=!0;
this.webaudio.source_loop.connect(this.webaudio.gainNode);
isNaN(b)&&(b=0,this.pausedTime&&(b=this.pausedTime));
this.webaudio.source_loop._startTime=
this.webaudio.context.currentTime;
if("noteOn"===this.webaudio.compatibility.start)this.webaudio.source_once=this.webaudio.context.createBufferSource(),this.webaudio.source_once.buffer=this.webaudio.buffer,this.webaudio.source_once.connect(this.webaudio.gainNode),this.webaudio.source_once.noteGrainOn(0,b,this.webaudio.buffer.duration-b),this.webaudio.source_loop[this.webaudio.compatibility.start](this.webaudio.context.currentTime+(this.webaudio.buffer.duration-b));
else this.webaudio.source_loop[this.webaudio.compatibility.start](0,
b);
this.webaudio.source_loop._playing=!0
}
}else this.bgmPlaying=!0;
else if(this.audio){
var c=this.audio;
if(!this.muteFlag){
this.bgmPlaying=!0;
isNaN(b)&&(b=0,this.pausedTime&&(b=this.pausedTime));
var d=this._duration-b;
this._onEndTimer&&(clearTimeout(this._onEndTimer),this._onEndTimer=null);
this._onEndTimer=setTimeout(function(){
this.audio.currentTime=0;
this.audio.pause();
this.pausedTime=0;
if(this.inactiveAudio){
var b=this.audio;
this.audio=this.inactiveAudio;
this.inactiveAudio=b
}this.play()
}.bind(this),
1E3*d+this.playDelay);
4===c.readyState||!c.readyState&&navigator.isCocoonJS?(c.readyState=4,c.currentTime=b,c.muted=this.muteFlag||c.muted,c.volume=this._volume,setTimeout(function(){
c.play()
},0)):(clearTimeout(this._onEndTimer),this._onEndTimer=null,function(){
var b=function(){
this.play();
c.removeEventListener("canplaythrough",b,!1)
}.bind(this);
c.addEventListener("canplaythrough",b,!1)
}())
}
}
},stop:function(){
this.bgmPlaying=!1;
if(this.isSupported)if(this.webaudio){
if(this.webaudio.source_loop._playing&&
(this.webaudio.source_loop[this.webaudio.compatibility.stop](0),this.webaudio.source_loop._playing=!1,this.pausedTime+=this.webaudio.context.currentTime-this.webaudio.source_loop._startTime,this.pausedTime%=this.webaudio.source_loop.buffer.duration,this.webaudio.source_loop._startTime=0,"noteOn"===this.webaudio.compatibility.start))this.webaudio.source_once[this.webaudio.compatibility.stop](0)
}else if(this.audio){
var b=this.audio;
b.currentTime&&(this.pausedTime=b.currentTime,b.currentTime=0,b.pause(),
clearTimeout(this._onEndTimer),this._onEndTimer=null)
}
},volume:function(b){
this.isSupported&&(this._volume=b,0>this._volume?this._volume=0:1<this._volume&&(this._volume=1),this.webaudio?this.webaudio.gainNode&&(this.webaudio.gainNode.gain.value=this._volume):this.audio&&(this.audio.volume=this._volume,this.inactiveAudio&&(this.inactiveAudio.volume=this._volume)))
},getVolume:function(){
return!this.isSupported?0:this._volume
},mute:function(){
!1==this.muteFlag&&(this.muteFlag=!0,this.bgmPlaying&&(this.stop(),
this.bgmPlaying=!0))
},unmute:function(){
!0==this.muteFlag&&(this.muteFlag=!1,this.bgmPlaying&&this.play())
}
})
});
ig.baked=!0;

ig.module("plugins.fakeLocalStorage").requires("impact.entity").defines(function(){
var b=function(){
var b={

},c;
window.Storage&&window.localStorage?c=window.Storage.prototype:(window.localStorage={

},c=window.localStorage);
window.location.origin||(window.location.origin=window.location.protocol+"//"+window.location.hostname+(window.location.port?":"+window.location.port:""));
var e=function(b,d){
var e=null==b?null:c.getItem(b),j=location.href.substr(location.origin.length),p=document.createEvent("StorageEvent");

p.initStorageEvent("storage",!1,!1,b,e,d,j,null);
window.dispatchEvent(p)
};
c.key=function(c){
c=Object.keys(b)[c];
return"string"===typeof c?c:null
};
c.getItem=function(c){
return"string"===typeof b[c]?b[c]:null
};
c.setItem=function(c,f){
e(c,f);
b[c]=String(f)
};
c.removeItem=function(c){
e(c,null);
delete b[c]
};
c.clear=function(){
e(null,null);
b={

}
}
};
if("object"===typeof window.localStorage)try{
localStorage.setItem("localStorageTest",1),localStorage.removeItem("localStorageTest")
}catch(c){
b()
}else b()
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
c,d,f){
var e=ig.$new("div");
e.id=b;
document.body.appendChild(e);
$("#"+e.id).css("float","left");
$("#"+e.id).css("position","absolute");
if(ig.ua.mobile){
var l=window.innerHeight/mobileHeight,m=window.innerWidth/mobileWidth;
$("#"+e.id).css("left",this.pos.x*m);
$("#"+e.id).css("top",this.pos.y*l);
$("#"+e.id).css("width",this.size.x*m);
$("#"+e.id).css("height",this.size.y*l)
}else l=w/2-destW/2,m=h/2-destH/2,console.log(l,m),$("#"+e.id).css("left",l+this.pos.x*multiplier),$("#"+e.id).css("top",m+this.pos.y*
multiplier),$("#"+e.id).css("width",this.size.x*multiplier),$("#"+e.id).css("height",this.size.y*multiplier);
f?$("#"+e.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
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
_SETTINGS.Branding.Logo.LinkEnabled&&(console.log("logo link enabled"),this.checkClickableLayer(b,_SETTINGS.Branding.Logo.Link,!0));
console.log("branding logo spawed ...")
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==
b)return!0;
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,f){
var e=ig.$new("div");
e.id=b;
document.body.appendChild(e);
$("#"+e.id).css("float","left");
$("#"+e.id).css("position","absolute");
if(ig.ua.mobile){
var l=window.innerHeight/mobileHeight,m=window.innerWidth/
mobileWidth;
$("#"+e.id).css("left",this.pos.x*m);
$("#"+e.id).css("top",this.pos.y*l);
$("#"+e.id).css("width",this.size.x*m);
$("#"+e.id).css("height",this.size.y*l)
}else l=w/2-destW/2,m=h/2-destH/2,console.log(l,m),$("#"+e.id).css("left",l+this.pos.x*multiplier),$("#"+e.id).css("top",m+this.pos.y*multiplier),$("#"+e.id).css("width",this.size.x*multiplier),$("#"+e.id).css("height",this.size.y*multiplier);
f?$("#"+e.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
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
size:{
x:65,y:65
},zIndex:750,type:ig.Entity.TYPE.B,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
setTimeout(this.spawnDiv(),5)
},spawnDiv:function(){
if(!this.canSpawnDiv)if(this.canSpawnDiv=!0,_SETTINGS.MoreGames.Enabled){
var b;
b=this.divLayerName?this.divLayerName:"more-games";
var c=!0;
null!=_SETTINGS.MoreGames.NewWindow&&(c=_SETTINGS.MoreGames.NewWindow);
this.checkClickableLayer(b,
_SETTINGS.MoreGames.Link,c);
if(ig.ua.mobile){
var c=window.innerHeight/mobileHeight,d=window.innerWidth/mobileWidth;
$("#"+b).css("left",this.pos.x*d);
$("#"+b).css("top",this.pos.y*c);
$("#"+b).css("width",this.size.x*d);
$("#"+b).css("height",this.size.y*c)
}else c=document.getElementById("game").offsetLeft,d=document.getElementById("game").offsetTop,$("#"+b).css("left",c+this.pos.x*multiplier),$("#"+b).css("top",d+this.pos.y*multiplier),$("#"+b).css("width",this.size.x*multiplier),$("#"+b).css("height",
this.size.y*multiplier)
}else this.kill()
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==b)return console.log("clickable layer already exists ..."),!0;
console.log("doesnt exist yet ...");
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,
c,d,f){
var e=ig.$new("div");
e.id=b;
document.body.appendChild(e);
$("#"+e.id).css("float","left");
$("#"+e.id).css("position","absolute");
if(ig.ua.mobile){
var l=window.innerHeight/mobileHeight,m=window.innerWidth/mobileWidth;
$("#"+e.id).css("left",this.pos.x*m);
$("#"+e.id).css("top",this.pos.y*l);
$("#"+e.id).css("width",this.size.x*m);
$("#"+e.id).css("height",this.size.y*l)
}else l=document.getElementById("game").offsetLeft,m=document.getElementById("game").offsetTop,$("#"+e.id).css("left",l+this.pos.x*
multiplier),$("#"+e.id).css("top",m+this.pos.y*multiplier),$("#"+e.id).css("width",this.size.x*multiplier),$("#"+e.id).css("height",this.size.y*multiplier);
f?$("#"+e.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+e.id).html("<a href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>");
dynamicClickableEntityDivs[b]={

};
dynamicClickableEntityDivs[b].width=this.size.x*multiplier;
dynamicClickableEntityDivs[b].height=this.size.y*multiplier;

dynamicClickableEntityDivs[b].entity_pos_x=this.pos.x;
dynamicClickableEntityDivs[b].entity_pos_y=this.pos.y
},hide:function(){
var b="more-games";
this.divLayerName&&(b=this.divLayerName);
var c=document.getElementById(b);
c&&(c.style.visibility="hidden",$("#"+b).hide())
},show:function(){
var b="more-games";
this.divLayerName&&(b=this.divLayerName);
var c=document.getElementById(b);
c&&(c.style.visibility="visible",$("#"+b).show())
},clicking:function(){

},released:function(){

},over:function(){

},leave:function(){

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
for(var f=0,e=1;
48>=e;
e+=1)b.lineTo(0+800*Math.cos(2*e*Math.PI/48),0+800*Math.sin(2*e*Math.PI/48)),f++,2==f&&(f=0,b.lineTo(0,0));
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
this.isClicking&&!this.firstClick&&"function"==typeof b.clicked&&b.clicked();
this.firstClick&&!this.isReleased&&"function"==typeof b.clicking&&b.clicking();

this.firstClick&&this.isReleased&&"function"==typeof b.released&&b.released()
},refreshPos:function(){
if(ig.ua.mobile){
var b=window.innerHeight/mobileHeight;
this.pos.x=ig.input.mouse.x/(window.innerWidth/mobileWidth)-this.size.x/2+ig.game.screen.x;
this.pos.y=ig.input.mouse.y/b-this.size.y/2
}else this.pos.x=ig.input.mouse.x/multiplier-this.size.x/2+ig.game.screen.x,this.pos.y=ig.input.mouse.y/multiplier-this.size.y/2
},update:function(){
this.refreshPos();
var b=null,c=-1;
for(a=this.objectArray.length-
1;
-1<a;
a--)this.objectArray[a].zIndex>c&&(c=this.objectArray[a].zIndex,b=this.objectArray[a]);
null!=b?(null!=this.hoveringItem&&"function"==typeof this.hoveringItem.leave&&this.hoveringItem!=b&&this.hoveringItem.leave(),null!=this.hoveringItem&&"function"==typeof this.hoveringItem.over&&this.hoveringItem==b&&this.hoveringItem.over(),this.hoveringItem=b,this.clickObject(b),this.objectArray=[]):null!=this.hoveringItem&&"function"==typeof this.hoveringItem.leave&&(this.hoveringItem.leave(),this.hoveringItem=
null);
this.isClicking&&!this.firstClick?this.firstClick=!0:this.isReleased&&this.firstClick&&(this.firstClick=!1);
this.isClicking=ig.input.pressed("click");
this.isReleased=ig.input.released("click")
}
})
});
ig.baked=!0;
ig.module("game.entities.pointer-selector").requires("game.entities.pointer").defines(function(){
EntityPointerSelector=EntityPointer.extend({
zIndex:5E3,_wmDrawBox:!0,_wmBoxColor:"rgba(0, 0, 255, 0.7)",size:{
x:15,y:15
},init:function(b,c,d){
this.parent(b,c,d)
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

ig.module("game.entities.settings-control").requires("impact.entity").defines(function(){
EntitySettingsControl=ig.Entity.extend({
zIndex:2E3,bgImage:new ig.Image("media/graphics/game/options/options-bg.png"),sliderKnobImage:new ig.Image("media/graphics/game/options/sliderknob.png"),closeImage:[new ig.Image("media/graphics/game/options/close-up.png"),new ig.Image("media/graphics/game/options/close-down.png")],closeRect:{
x:364,y:110,w:66,h:65
},closeDown:!1,menuImage:[new ig.Image("media/graphics/game/options/menu-up.png"),
new ig.Image("media/graphics/game/options/menu-down.png")],menuRect:{
x:158,y:387,w:168,h:65
},menuDown:!1,pointer:null,control:null,soundSliderRect:{
x:89,y:224,w:308,h:38
},musicSliderRect:{
x:89,y:340,w:308,h:38
},hidden:!0,lockToSoundRect:!1,lockToMusicRect:!1,showDone:!1,hideDone:!1,titlePos:{
x:239,y:145
},soundPos:{
x:239,y:208
},musicPos:{
x:239,y:321
},init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
(this.control=ig.game.getEntitiesByType(EntityHomeControl)[0])||
(this.control=ig.game.getEntitiesByType(EntityGameControl)[0]);
this.control||(this.control=ig.game.getEntitiesByType(EntityTutorialControl)[0])
},draw:function(){
if(!this.hidden){
ig.system.context.globalAlpha=0.5;
ig.system.context.fillStyle="#000000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
ig.system.context.globalAlpha=1;
this.bgImage.draw(this.pos.x-this.offset.x-ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y);
var b=ig.system.context,c=_STRINGS.UI.OPTIONS;
b.font=
"34px komika, Helvetica, Verdana";
var d=b.measureText(c).width,d=b.measureText("m").width,f=this.pos.x-this.offset.x-ig.game._rscreen.x+this.titlePos.x,e=this.pos.y-this.offset.y-ig.game._rscreen.y+this.titlePos.y+d/2;
b.save();
b.fillStyle="#000000";
b.translate(f,e-2);
b.textAlign="center";
b.fillText(c,0,0);
b.translate(0,2);
b.fillStyle="#617e01";
b.textAlign="center";
b.fillText(c,0,0);
b.restore();
c=_STRINGS.UI.SOUND;
b.font="34px komika, Helvetica, Verdana";
b.measureText(c);
d=b.measureText("m").width;

f=this.pos.x-this.offset.x-ig.game._rscreen.x+this.soundPos.x;
e=this.pos.y-this.offset.y-ig.game._rscreen.y+this.soundPos.y+d/2;
b.save();
b.fillStyle="#000000";
b.translate(f,e-2);
b.textAlign="center";
b.fillText(c,0,0);
b.translate(0,2);
b.fillStyle="#617e01";
b.textAlign="center";
b.fillText(c,0,0);
b.restore();
c=_STRINGS.UI.MUSIC;
b.font="34px komika, Helvetica, Verdana";
b.measureText(c);
d=b.measureText("m").width;
f=this.pos.x-this.offset.x-ig.game._rscreen.x+this.musicPos.x;
e=this.pos.y-this.offset.y-
ig.game._rscreen.y+this.musicPos.y+d/2;
b.save();
b.fillStyle="#000000";
b.translate(f,e-2);
b.textAlign="center";
b.fillText(c,0,0);
b.translate(0,2);
b.fillStyle="#617e01";
b.textAlign="center";
b.fillText(c,0,0);
b.restore();
this.closeDown?this.closeImage[1].draw(this.closeRect.x+this.pos.x-this.offset.x-ig.game._rscreen.x,this.closeRect.y+this.pos.y-this.offset.y-ig.game._rscreen.y):this.closeImage[0].draw(this.closeRect.x+this.pos.x-this.offset.x-ig.game._rscreen.x,this.closeRect.y+this.pos.y-this.offset.y-
ig.game._rscreen.y);
this.control.isHome||(this.menuDown?(f=this.menuRect.x+this.pos.x-this.offset.x-ig.game._rscreen.x,e=this.menuRect.y+this.pos.y-this.offset.y-ig.game._rscreen.y,this.menuImage[1].draw(f,e),b=ig.system.context,c=_STRINGS.UI.MENU,b.font="32px komika, Helvetica, Verdana",b.measureText(c),d=b.measureText("m").width,f+=this.menuRect.w/2,e=e+this.menuRect.h/2+d/2):(f=this.menuRect.x+this.pos.x-this.offset.x-ig.game._rscreen.x,e=this.menuRect.y+this.pos.y-this.offset.y-ig.game._rscreen.y,
this.menuImage[0].draw(f,e),b=ig.system.context,c=_STRINGS.UI.MENU,b.font="32px komika, Helvetica, Verdana",b.measureText(c),d=b.measureText("m").width,f+=this.menuRect.w/2,e=e+this.menuRect.h/2+d/2-5),b.save(),b.fillStyle="#000000",b.translate(f,e-2),b.textAlign="center",b.fillText(c,0,0),b.translate(0,2),b.fillStyle="#376000",b.textAlign="center",b.fillText(c,0,0),b.restore());
d=this.sliderKnobImage.width;
b=ig.soundHandler.sfxVolume;
isNaN(b)&&(b=1);
b*=this.soundSliderRect.w-d;
this.sliderKnobImage.draw(this.soundSliderRect.x+
b+this.pos.x-this.offset.x-ig.game._rscreen.x,this.soundSliderRect.y+this.pos.y-this.offset.y-ig.game._rscreen.y);
b=ig.soundHandler.musicVolume;
isNaN(b)&&(b=1);
b*=this.musicSliderRect.w-d;
this.sliderKnobImage.draw(this.musicSliderRect.x+b+this.pos.x-this.offset.x-ig.game._rscreen.x,this.musicSliderRect.y+this.pos.y-this.offset.y-ig.game._rscreen.y)
}
},show:function(){
this.hideDone=this.showDone=this.hidden=!1;
this.offset.y=ig.system.height;
this.tweenObj=this.tween({
offset:{
x:0,y:0
}
},0.5,{
easing:ig.Tween.Easing.Elastic.EaseOut,
entity:this,onComplete:function(){
this.entity.showDone=!0
}
});
this.tweenObj.start()
},hide:function(){
this.hideDone=this.showDone=!1;
this.offset.y=0;
this.tweenObj=this.tween({
offset:{
x:0,y:ig.system.height
}
},0.5,{
easing:ig.Tween.Easing.Elastic.EaseIn,entity:this,onComplete:function(){
this.entity.hideDone=!0;
this.entity.hidden=!0
}
});
this.tweenObj.start()
},update:function(){
this.hidden||(this.tweenObj&&this.tweenObj.update(),this.showDone&&this.checkClicks())
},aabbCheck:function(b,c){
return b.x+b.w>c.x&&
b.x<c.x+c.w&&b.y+b.h>c.y&&b.y<c.y+c.h?!0:!1
},checkClicks:function(){
if(!this.lockToSoundRect&&!this.lockToMusicRect&&this.pointer.firstClick&&!this.pointer.isReleased){
this.pointer.refreshPos();
var b={

};
b.x=this.pointer.pos.x;
b.y=this.pointer.pos.y;
b.w=this.pointer.size.x;
b.h=this.pointer.size.y;
this.aabbCheck(b,this.soundSliderRect)?this.lockToSoundRect=!0:this.aabbCheck(b,this.musicSliderRect)&&(this.lockToMusicRect=!0)
}else this.pointer.isReleased&&(this.lockToMusicRect=this.lockToSoundRect=!1,
this.pointer.refreshPos(),b={

},b.x=this.pointer.pos.x,b.y=this.pointer.pos.y,b.w=this.pointer.size.x,b.h=this.pointer.size.y,this.aabbCheck(b,this.soundSliderRect)?ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button):this.aabbCheck(b,this.musicSliderRect)&&ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button));
if(this.lockToSoundRect){
var b=this.sliderKnobImage.width/2,c=this.pointer.pos.x+this.pointer.size.x/2-this.soundSliderRect.x;
c<b&&(c=b);
c>this.soundSliderRect.w-b&&(c=this.soundSliderRect.w-
b);
c=(c-b)/(this.soundSliderRect.w-b-b);
ig.soundHandler.setSfxVolume(c);
ig.game.sfxVolume=c;
ig.game.savePlayerStats()
}else this.lockToMusicRect&&(b=this.sliderKnobImage.width/2,c=this.pointer.pos.x+this.pointer.size.x/2-this.soundSliderRect.x,c<b&&(c=b),c>this.soundSliderRect.w-b&&(c=this.soundSliderRect.w-b),c=(c-b)/(this.soundSliderRect.w-b-b),ig.soundHandler.setMusicVolume(c),ig.game.musicVolume=c,ig.game.savePlayerStats(),ig.soundHandler.bgmPlaying||ig.soundHandler.playBackgroundMusic());
this.pointer.refreshPos();

b={

};
b.x=this.pointer.pos.x;
b.y=this.pointer.pos.y;
b.w=this.pointer.size.x;
b.h=this.pointer.size.y;
this.aabbCheck(b,this.closeRect)?(this.closeDown=!1,ig.input.state("click")&&(this.closeDown=!0),ig.input.released("click")&&(this.closeDown=!1,this.hide(),this.control.unpause(),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),ig.input.clearPressed())):this.closeDown=!1;
this.control.isHome||(this.aabbCheck(b,this.menuRect)?(this.menuDown=!1,ig.input.state("click")&&(this.menuDown=!0),ig.input.released("click")&&
(this.menuDown=!1,this.hide(),ig.game.director.jumpTo(LevelHome),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),ig.input.clearPressed())):this.menuDown=!1)
}
})
});
ig.baked=!0;

ig.module("game.entities.select-city-control").requires("impact.entity").defines(function(){
EntitySelectCityControl=ig.Entity.extend({
zIndex:2E3,bgImage:new ig.Image("media/graphics/game/selectcity/selectcity-bg.png"),roadImage:new ig.Image("media/graphics/game/selectcity/selectcity-road.png"),closeImage:[new ig.Image("media/graphics/game/options/close-up.png"),new ig.Image("media/graphics/game/options/close-down.png")],closeRect:{
x:364,y:110,w:66,h:65
},closeDown:!1,menuImage:[new ig.Image("media/graphics/game/options/menu-up.png"),
new ig.Image("media/graphics/game/options/menu-down.png")],menuRect:{
x:158,y:387,w:168,h:65
},menuDown:!1,signImage:[new ig.Image("media/graphics/game/selectcity/sign-off.png"),new ig.Image("media/graphics/game/selectcity/sign-on.png")],signRects:[{
x:89,y:183,w:82,h:39
},{
x:198,y:183,w:82,h:39
},{
x:307,y:183,w:82,h:39
},{
x:89,y:284,w:82,h:39
},{
x:198,y:284,w:82,h:39
},{
x:307,y:284,w:82,h:39
}],signActivated:[!1,!1,!1,!1,!1,!1],cityCompleted:[!1,!1,!1,!1,!1,!1],signStrings:[],tickImage:new ig.Image("media/graphics/game/selectcity/tick.png"),
tickRects:[{
x:121,y:251,w:18,h:22
},{
x:230,y:251,w:18,h:22
},{
x:344,y:251,w:18,h:22
},{
x:121,y:353,w:18,h:22
},{
x:230,y:353,w:18,h:22
},{
x:344,y:353,w:18,h:22
}],pointer:null,control:null,soundSliderRect:{
x:89,y:224,w:308,h:38
},musicSliderRect:{
x:89,y:340,w:308,h:38
},hidden:!0,lockToSoundRect:!1,lockToMusicRect:!1,showDone:!1,hideDone:!1,showRoadDone:!1,roadAlpha:0,roadOffset:{
x:0,y:0
},signOffset0:{
x:0,y:0
},signOffset1:{
x:0,y:0
},signOffset2:{
x:0,y:0
},signOffset3:{
x:0,y:0
},signOffset4:{
x:0,y:0
},signOffset5:{
x:0,
y:0
},titlePos:{
x:239,y:147
},taxiImage:new ig.Image("media/graphics/game/selectcity/taxi.png"),init:function(b,c,d){
this.signStrings.push(_STRINGS.CITIES.HONGKONG);
this.signStrings.push(_STRINGS.CITIES.TOKYO);
this.signStrings.push(_STRINGS.CITIES.NEWYORK);
this.signStrings.push(_STRINGS.CITIES.LONDON);
this.signStrings.push(_STRINGS.CITIES.PARIS);
this.signStrings.push(_STRINGS.CITIES.MADRID);
this.parent(b,c,d)
},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
(this.control=ig.game.getEntitiesByType(EntityHomeControl)[0])||
(this.control=ig.game.getEntitiesByType(EntityGameControl)[0]);
this.control||(this.control=ig.game.getEntitiesByType(EntityTutorialControl)[0])
},draw:function(){
if(!this.hidden){
ig.system.context.globalAlpha=0.5;
ig.system.context.fillStyle="#000000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
ig.system.context.globalAlpha=1;
this.bgImage.draw(this.pos.x-this.offset.x-ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y);
var b=ig.system.context,c=_STRINGS.UI.SELECTCITY;

b.font="34px komika, Helvetica, Verdana";
b.measureText(c);
var d=b.measureText("m").width,f=this.pos.x-this.offset.x-ig.game._rscreen.x+this.titlePos.x,e=this.pos.y-this.offset.y-ig.game._rscreen.y+this.titlePos.y+d/2;
b.save();
b.fillStyle="#000000";
b.translate(f,e-2);
b.textAlign="center";
b.fillText(c,0,0);
b.translate(0,2);
b.fillStyle="#617e01";
b.textAlign="center";
b.fillText(c,0,0);
b.restore();
this.closeDown?this.closeImage[1].draw(this.closeRect.x+this.pos.x-this.offset.x-ig.game._rscreen.x,this.closeRect.y+
this.pos.y-this.offset.y-ig.game._rscreen.y):this.closeImage[0].draw(this.closeRect.x+this.pos.x-this.offset.x-ig.game._rscreen.x,this.closeRect.y+this.pos.y-this.offset.y-ig.game._rscreen.y);
this.menuDown?(f=this.menuRect.x+this.pos.x-this.offset.x-ig.game._rscreen.x,e=this.menuRect.y+this.pos.y-this.offset.y-ig.game._rscreen.y,this.menuImage[1].draw(f,e),b=ig.system.context,c=_STRINGS.UI.MENU,b.font="32px komika, Helvetica, Verdana",b.measureText(c),d=b.measureText("m").width,f+=this.menuRect.w/
2,e=e+this.menuRect.h/2+d/2):(f=this.menuRect.x+this.pos.x-this.offset.x-ig.game._rscreen.x,e=this.menuRect.y+this.pos.y-this.offset.y-ig.game._rscreen.y,this.menuImage[0].draw(f,e),b=ig.system.context,c=_STRINGS.UI.MENU,b.font="32px komika, Helvetica, Verdana",b.measureText(c),d=b.measureText("m").width,f+=this.menuRect.w/2,e=e+this.menuRect.h/2+d/2-5);
b.save();
b.fillStyle="#000000";
b.translate(f,e-2);
b.textAlign="center";
b.fillText(c,0,0);
b.translate(0,2);
b.fillStyle="#376000";
b.textAlign="center";

b.fillText(c,0,0);
b.restore();
ig.system.context.globalAlpha=this.roadAlpha;
this.roadImage.draw(this.roadOffset.x+this.pos.x-this.offset.x-ig.game._rscreen.x,this.roadOffset.y+this.pos.y-this.offset.y-ig.game._rscreen.y);
for(var l=0;
l<this.tickRects.length;
l++){
var m=this.tickRects[l];
this.cityCompleted[l]&&(f=this.roadOffset.x+this.pos.x-this.offset.x-ig.game._rscreen.x,e=this.roadOffset.y+this.pos.y-this.offset.y-ig.game._rscreen.y,this.tickImage.draw(f+m.x,e+m.y))
}for(l=0;
l<this.signRects.length;
l++){
m=
this.signRects[l];
f=this.pos.x-this.offset.x-ig.game._rscreen.x;
e=this.pos.y-this.offset.y-ig.game._rscreen.y;
switch(l){
case 0:e+=this.signOffset0.y;
break;
case 1:e+=this.signOffset1.y;
break;
case 2:e+=this.signOffset2.y;
break;
case 3:e+=this.signOffset3.y;
break;
case 4:e+=this.signOffset4.y;
break;
case 5:e+=this.signOffset5.y
}this.signActivated[l]?this.signImage[1].draw(f+m.x,e+m.y):this.signImage[0].draw(f+m.x,e+m.y);
b=ig.system.context;
c=this.signStrings[l];
b.font="12px komika, Helvetica, Verdana";

b.measureText(c);
d=b.measureText("m").width;
f=f+m.x+m.w/2;
e=e+m.y+m.h/2+d/2-3;
b.save();
b.fillStyle="#ffffff";
b.translate(f,e);
b.textAlign="center";
b.fillText(c,0,0);
b.restore()
}ig.system.context.globalAlpha=1
}
},show:function(){
this.hideDone=this.showDone=this.hidden=!1;
this.roadAlpha=0;
this.offset.y=ig.system.height;
this.tweenObj=this.tween({
offset:{
x:0,y:0
}
},0.5,{
easing:ig.Tween.Easing.Elastic.EaseOut,entity:this,onComplete:function(){
this.entity.showDone=!0
}
});
this.tweenObj.start();
this.tween({

},
0.1,{
entity:this,onComplete:function(){
this.entity.showRoad()
}
}).start();
this.refreshStatus()
},hide:function(){
this.hideDone=this.showDone=!1;
this.offset.y=0;
this.tweenObj=this.tween({
offset:{
x:0,y:ig.system.height
}
},0.5,{
easing:ig.Tween.Easing.Elastic.EaseIn,entity:this,onComplete:function(){
this.entity.hideDone=!0;
this.entity.hidden=!0
}
});
this.tweenObj.start()
},showRoad:function(){
this.showRoadDone=!1;
this.roadAlpha=0.5;
this.roadOffset={
x:0,y:-ig.system.height
};
this.tweenObj=this.tween({
roadAlpha:1,
roadOffset:{
y:0
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseOut,entity:this,onComplete:function(){
this.entity.tweenObj=null
}
});
this.tweenObj.start();
this.signOffset0={
x:0,y:-ig.system.height
};
this.signTweens0=this.tween({
signOffset0:{
y:0
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseOut,delay:0.25,entity:this,onComplete:function(){
this.entity.signTweens0=null
}
});
this.signTweens0.start();
this.signOffset1={
x:0,y:-ig.system.height
};
this.signTweens1=this.tween({
signOffset1:{
y:0
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseOut,
delay:0.35,entity:this,onComplete:function(){
this.entity.signTweens1=null
}
});
this.signTweens1.start();
this.signOffset2={
x:0,y:-ig.system.height
};
this.signTweens2=this.tween({
signOffset2:{
y:0
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseOut,delay:0.45,entity:this,onComplete:function(){
this.entity.signTweens2=null
}
});
this.signTweens2.start();
this.signOffset3={
x:0,y:-ig.system.height
};
this.signTweens3=this.tween({
signOffset3:{
y:0
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseOut,delay:0.55,entity:this,
onComplete:function(){
this.entity.signTweens3=null
}
});
this.signTweens3.start();
this.signOffset4={
x:0,y:-ig.system.height
};
this.signTweens4=this.tween({
signOffset4:{
y:0
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseOut,delay:0.65,entity:this,onComplete:function(){
this.entity.signTweens4=null
}
});
this.signTweens4.start();
this.signOffset5={
x:0,y:-ig.system.height
};
this.signTweens5=this.tween({
signOffset5:{
y:0
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseOut,delay:0.75,entity:this,onComplete:function(){
this.entity.signTweens5=
null;
this.entity.showRoadDone=!0
}
});
this.signTweens5.start()
},update:function(){
if(!this.hidden&&(this.tweenObj&&this.tweenObj.update(),this.signTweens0&&this.signTweens0.update(),this.signTweens1&&this.signTweens1.update(),this.signTweens2&&this.signTweens2.update(),this.signTweens3&&this.signTweens3.update(),this.signTweens4&&this.signTweens4.update(),this.signTweens5&&this.signTweens5.update(),this.showDone&&this.checkClicks(),0<this.tweens.length)){
for(var b=[],c=0;
c<this.tweens.length;
c++)this.tweens[c].update(),
this.tweens[c].complete||b.push(this.tweens[c]);
this.tweens=b
}
},aabbCheck:function(b,c){
return b.x+b.w>c.x&&b.x<c.x+c.w&&b.y+b.h>c.y&&b.y<c.y+c.h?!0:!1
},checkClicks:function(){
this.pointer.refreshPos();
var b={

};
b.x=this.pointer.pos.x;
b.y=this.pointer.pos.y;
b.w=this.pointer.size.x;
b.h=this.pointer.size.y;
this.aabbCheck(b,this.closeRect)?(this.closeDown=!1,ig.input.state("click")&&(this.closeDown=!0),ig.input.released("click")&&(this.closeDown=!1,this.hidden=!0,ig.game.director.jumpTo(LevelHome),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),
ig.input.clearPressed())):this.closeDown=!1;
this.aabbCheck(b,this.menuRect)?(this.menuDown=!1,ig.input.state("click")&&(this.menuDown=!0),ig.input.released("click")&&(this.menuDown=!1,this.hide(),ig.game.director.jumpTo(LevelHome),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button))):this.menuDown=!1;
for(var c=0;
c<this.signRects.length;
c++){
var d=this.signRects[c];
this.signActivated[c]&&ig.input.released("click")&&this.aabbCheck(b,d)&&(ig.game.selectedCity=c,this.hidden=!0,this.control.selectlevel.show(),
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button))
}
},refreshStatus:function(){
for(var b=0;
b<ig.game.levelStatus.length;
b++){
for(var c=ig.game.levelStatus[b],d=0,f=0;
f<ig.game.levelStatus[b].length;
f++)0<ig.game.levelStatus[b][f]&&(d+=1);
if(0<d&&(this.signActivated[b]=!0,c.length==ig.game.levelList[b].length)){
d=!0;
for(f=0;
f<c.length;
f++)if(2!=c[f]){
d=!1;
break
}d&&(this.cityCompleted[b]=!0)
}
}!1==this.signActivated[0]&&(this.signActivated[0]=!0)
}
})
});
ig.baked=!0;

ig.module("game.entities.select-level-control").requires("impact.entity").defines(function(){
EntitySelectLevelControl=ig.Entity.extend({
zIndex:2E3,bgImage:new ig.Image("media/graphics/game/selectcity/selectcity-bg.png"),closeImage:[new ig.Image("media/graphics/game/options/close-up.png"),new ig.Image("media/graphics/game/options/close-down.png")],closeRect:{
x:364,y:110,w:66,h:65
},closeDown:!1,signStrings:[],buttonImage:new ig.Image("media/graphics/game/selectcity/box.png"),lockImage:new ig.Image("media/graphics/game/selectcity/lock.png"),
tickImage:new ig.Image("media/graphics/game/selectcity/tick.png"),buttonRects:[{
x:87,y:278,w:50,h:50
},{
x:152,y:278,w:50,h:50
},{
x:217,y:278,w:50,h:50
},{
x:283,y:278,w:50,h:50
},{
x:350,y:278,w:50,h:50
}],buttonOffset0:{
x:0,y:0
},buttonOffset1:{
x:0,y:0
},buttonOffset2:{
x:0,y:0
},buttonOffset3:{
x:0,y:0
},buttonOffset4:{
x:0,y:0
},buttonOffset5:{
x:0,y:0
},buttonOffset6:{
x:0,y:0
},buttonOffset7:{
x:0,y:0
},buttonOffset8:{
x:0,y:0
},buttonOffset9:{
x:0,y:0
},buttonStatus:[1,0,0,0,0,0,0,0,0,0],buttonCount:0,tickRect:{
x:29,
y:28,w:19,h:22
},lockRect:{
x:36,y:35,w:12,h:14
},pointer:null,control:null,soundSliderRect:{
x:89,y:224,w:308,h:38
},musicSliderRect:{
x:89,y:340,w:308,h:38
},hidden:!0,showDone:!1,hideDone:!1,titlePos:{
x:239,y:147
},countPos:{
x:239,y:185
},init:function(b,c,d){
this.signStrings.push(_STRINGS.CITIES.HONGKONG);
this.signStrings.push(_STRINGS.CITIES.TOKYO);
this.signStrings.push(_STRINGS.CITIES.NEWYORK);
this.signStrings.push(_STRINGS.CITIES.LONDON);
this.signStrings.push(_STRINGS.CITIES.PARIS);
this.signStrings.push(_STRINGS.CITIES.MADRID);

this.parent(b,c,d)
},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
(this.control=ig.game.getEntitiesByType(EntityHomeControl)[0])||(this.control=ig.game.getEntitiesByType(EntityGameControl)[0]);
this.control||(this.control=ig.game.getEntitiesByType(EntityTutorialControl)[0])
},draw:function(){
if(!this.hidden){
ig.system.context.globalAlpha=0.5;
ig.system.context.fillStyle="#000000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
ig.system.context.globalAlpha=
1;
this.bgImage.draw(this.pos.x-this.offset.x-ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y);
var b=ig.system.context,c=this.signStrings[ig.game.selectedCity];
b.font="34px komika, Helvetica, Verdana";
b.measureText(c);
var d=b.measureText("m").width,f=this.pos.x-this.offset.x-ig.game._rscreen.x+this.titlePos.x,e=this.pos.y-this.offset.y-ig.game._rscreen.y+this.titlePos.y+d/2;
b.save();
b.fillStyle="#000000";
b.translate(f,e-2);
b.textAlign="center";
b.fillText(c,0,0);
b.translate(0,2);
b.fillStyle=
"#617e01";
b.textAlign="center";
b.fillText(c,0,0);
b.restore();
c=this.buttonCount+"/"+this.buttonRects.length;
b.font="34px komika, Helvetica, Verdana";
b.measureText(c);
d=b.measureText("m").width;
f=this.pos.x-this.offset.x-ig.game._rscreen.x+this.countPos.x;
e=this.pos.y-this.offset.y-ig.game._rscreen.y+this.countPos.y+d/2;
b.save();
b.fillStyle="#000000";
b.translate(f,e);
b.fillStyle="#fff799";
b.textAlign="center";
b.fillText(c,0,0);
b.restore();
this.closeDown?this.closeImage[1].draw(this.closeRect.x+this.pos.x-
this.offset.x-ig.game._rscreen.x,this.closeRect.y+this.pos.y-this.offset.y-ig.game._rscreen.y):this.closeImage[0].draw(this.closeRect.x+this.pos.x-this.offset.x-ig.game._rscreen.x,this.closeRect.y+this.pos.y-this.offset.y-ig.game._rscreen.y);
for(var l=0;
l<this.buttonRects.length;
l++){
var m=this.buttonRects[l],f=this.pos.x-this.offset.x-ig.game._rscreen.x,e=this.pos.y-this.offset.y-ig.game._rscreen.y;
switch(l){
case 0:e+=this.buttonOffset0.y;
break;
case 1:e+=this.buttonOffset1.y;
break;
case 2:e+=this.buttonOffset2.y;

break;
case 3:e+=this.buttonOffset3.y;
break;
case 4:e+=this.buttonOffset4.y;
break;
case 5:e+=this.buttonOffset5.y;
break;
case 6:e+=this.buttonOffset6.y;
break;
case 7:e+=this.buttonOffset7.y;
break;
case 8:e+=this.buttonOffset8.y;
break;
case 9:e+=this.buttonOffset9.y
}this.buttonImage.draw(f+m.x,e+m.y);
0==this.buttonStatus[l]?this.lockImage.draw(this.lockRect.x+f+m.x,this.lockRect.y+e+m.y):2==this.buttonStatus[l]&&this.tickImage.draw(this.tickRect.x+f+m.x,this.tickRect.y+e+m.y);
b=ig.system.context;
c=l+1;
b.font=
"32px komika, Helvetica, Verdana";
b.measureText(c);
d=b.measureText("m").width;
f=f+m.x+m.w/2;
e=e+m.y+m.h/2+d/2-8;
b.save();
b.fillStyle="#f26522";
b.strokeStyle="#ffffff";
b.lineWidth=6;
b.translate(f,e);
b.textAlign="center";
b.strokeText(c,0,0);
b.fillText(c,0,0);
b.restore()
}
}
},show:function(){
this.hideDone=this.showDone=this.hidden=!1;
this.roadAlpha=0;
this.offset.y=ig.system.height;
this.tweenObj=this.tween({
offset:{
x:0,y:0
}
},0.5,{
easing:ig.Tween.Easing.Elastic.EaseOut,entity:this,onComplete:function(){
this.entity.showDone=
!0;
this.entity.showRoad()
}
});
this.tweenObj.start();
this.refreshStatus()
},hide:function(){
this.hideDone=this.showDone=!1;
this.offset.y=0;
this.tweenObj=this.tween({
offset:{
x:0,y:ig.system.height
}
},0.5,{
easing:ig.Tween.Easing.Elastic.EaseIn,entity:this,onComplete:function(){
this.entity.hideDone=!0;
this.entity.hidden=!0
}
});
this.tweenObj.start()
},showRoad:function(){
this.showRoadDone=!1;
this.roadAlpha=0;
this.tweenObj=this.tween({
roadAlpha:1
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseOut,entity:this,onComplete:function(){
this.entity.showRoadDone=
!0
}
});
this.tweenObj.start()
},update:function(){
this.hidden||(this.tweenObj&&this.tweenObj.update(),this.showDone&&this.checkClicks())
},aabbCheck:function(b,c){
return b.x+b.w>c.x&&b.x<c.x+c.w&&b.y+b.h>c.y&&b.y<c.y+c.h?!0:!1
},checkClicks:function(){
this.pointer.refreshPos();
var b={

};
b.x=this.pointer.pos.x;
b.y=this.pointer.pos.y;
b.w=this.pointer.size.x;
b.h=this.pointer.size.y;
this.aabbCheck(b,this.closeRect)?(this.closeDown=!1,ig.input.state("click")&&(this.closeDown=!0),ig.input.released("click")&&
(this.closeDown=!1,this.hidden=!0,this.control.selectcity.show(),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),ig.input.clearPressed())):this.closeDown=!1;
if(ig.input.released("click"))for(var c=0;
c<this.buttonRects.length;
c++){
var d=this.buttonRects[c];
1<=this.buttonStatus[c]&&this.aabbCheck(b,d)&&(ig.game.selectedLevel=c,this.hide(),ig.game.gotoLevel(ig.game.selectedCity,ig.game.selectedLevel),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button))
}
},refreshStatus:function(){
for(var b=
ig.game.levelStatus[ig.game.selectedCity],c=0;
c<this.buttonStatus.length;
c++)this.buttonStatus[c]=0,c<b.length&&(this.buttonStatus[c]=b[c]);
0==b.length&&(this.buttonStatus[0]=1);
for(c=this.buttonCount=0;
c<this.buttonStatus.length;
c++)2==this.buttonStatus[c]&&this.buttonCount++
}
})
});
ig.baked=!0;

ig.module("game.entities.home-control").requires("impact.entity","game.entities.button-more-games","game.entities.settings-control","game.entities.select-city-control","game.entities.select-level-control").defines(function(){
EntityHomeControl=ig.Entity.extend({
zIndex:100,isHome:!0,bgImage:new ig.Image("media/graphics/game/bg.jpg"),titleImage:new ig.Image("media/graphics/game/mainmenu/title.png"),titlePos:{
x:97,y:6
},titleOffset:{
x:0,y:0
},titleTween:null,mainmenu1Image:new ig.Image("media/graphics/game/mainmenu/mainmenu-bg1.png"),
mainmenu1Alpha:1,mainmenu1Tween:null,mainmenu2Image:new ig.Image("media/graphics/game/mainmenu/mainmenu-bg2.png"),mainmenu2Offset:{
x:0,y:0
},mainmenu2Tween:null,mainmenu3Image:new ig.Image("media/graphics/game/mainmenu/mainmenu-bg3.png"),mainmenu3Offset:{
x:0,y:0
},mainmenu3Tween:null,playImage:[new ig.Image("media/graphics/game/mainmenu/play-up.png"),new ig.Image("media/graphics/game/mainmenu/play-down.png")],playRect:{
x:205,y:512,w:74,h:78
},playDown:!1,optionsImage:[new ig.Image("media/graphics/game/mainmenu/options-up.png"),
new ig.Image("media/graphics/game/mainmenu/options-down.png")],optionsRect:{
x:291,y:558,w:73,h:78
},optionsDown:!1,moregamesImage:[new ig.Image("media/graphics/game/mainmenu/moregames-up.png"),new ig.Image("media/graphics/game/mainmenu/moregames-down.png")],moregamesRect:{
x:120,y:558,w:73,h:79
},moregamesDown:!1,pointer:null,moregames:null,settings:null,selectcity:null,selectlevel:null,menuPaused:!1,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(0<ig.soundHandler.musicVolume?ig.soundHandler.bgmPlaying||
ig.soundHandler.playBackgroundMusic():ig.soundHandler.stopBackgroundMusic())
},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
_SETTINGS.MoreGames.Enabled&&(this.moregames=ig.game.spawnEntity(EntityButtonMoreGames,this.moregamesRect.x,this.moregamesRect.y),this.moregames.divLayerName="more-games",this.moregames.size.x=this.moregamesRect.w,this.moregames.size.y=this.moregamesRect.h,this.moregames.ready());
this.settings=ig.game.spawnEntity(EntitySettingsControl,0,0);
this.settings.ready();

this.selectcity=ig.game.spawnEntity(EntitySelectCityControl,0,0);
this.selectcity.ready();
this.selectlevel=ig.game.spawnEntity(EntitySelectLevelControl,0,0);
this.selectlevel.ready();
ig.game.sortEntitiesDeferred();
ig.global.wm||(0<ig.soundHandler.musicVolume?ig.soundHandler.bgmPlaying||ig.soundHandler.playBackgroundMusic():ig.soundHandler.stopBackgroundMusic(),this.showTitle())
},draw:function(){
this.bgImage.draw(this.pos.x-this.offset.x-ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y);

ig.system.context.globalAlpha=this.mainAlpha;
this.mainmenu1Image.draw(this.pos.x-this.offset.x-ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y);
ig.system.context.globalAlpha=1;
this.mainmenu2Image.draw(this.mainmenu2Offset.x+this.pos.x-this.offset.x-ig.game._rscreen.x,this.mainmenu2Offset.y+this.pos.y-this.offset.y-ig.game._rscreen.y);
this.mainmenu3Image.draw(this.mainmenu3Offset.x+this.pos.x-this.offset.x-ig.game._rscreen.x,this.mainmenu3Offset.y+this.pos.y-this.offset.y-ig.game._rscreen.y);

this.titleImage.draw(this.titlePos.x+this.titleOffset.x+this.pos.x-this.offset.x-ig.game._rscreen.x,this.titlePos.y+this.titleOffset.y+this.pos.y-this.offset.y-ig.game._rscreen.y);
this.playDown?this.playImage[1].draw(this.playRect.x+this.pos.x-this.offset.x-ig.game._rscreen.x,this.playRect.y+this.pos.y-this.offset.y-ig.game._rscreen.y):this.playImage[0].draw(this.playRect.x+this.pos.x-this.offset.x-ig.game._rscreen.x,this.playRect.y+this.pos.y-this.offset.y-ig.game._rscreen.y);
this.optionsDown?this.optionsImage[1].draw(this.optionsRect.x+
this.pos.x-this.offset.x-ig.game._rscreen.x,this.optionsRect.y+this.pos.y-this.offset.y-ig.game._rscreen.y):this.optionsImage[0].draw(this.optionsRect.x+this.pos.x-this.offset.x-ig.game._rscreen.x,this.optionsRect.y+this.pos.y-this.offset.y-ig.game._rscreen.y);
_SETTINGS.MoreGames.Enabled&&(this.moregamesDown?this.moregamesImage[1].draw(this.moregamesRect.x+this.pos.x-this.offset.x-ig.game._rscreen.x,this.moregamesRect.y+this.pos.y-this.offset.y-ig.game._rscreen.y):this.moregamesImage[0].draw(this.moregamesRect.x+
this.pos.x-this.offset.x-ig.game._rscreen.x,this.moregamesRect.y+this.pos.y-this.offset.y-ig.game._rscreen.y))
},playGame:function(){
_SETTINGS.MoreGames.Enabled&&this.moregames.hide();
ig.game.director.jumpTo(LevelGame)
},playTutorial:function(){
_SETTINGS.MoreGames.Enabled&&this.moregames.hide();
ig.game.director.jumpTo(LevelTutorial)
},pause:function(){
this.menuPaused=!0;
_SETTINGS.MoreGames.Enabled&&this.moregames.hide()
},unpause:function(){
this.menuPaused=!1;
_SETTINGS.MoreGames.Enabled&&this.moregames.show()
},
update:function(){
this.titleTween&&this.titleTween.update();
this.mainmenu1Tween&&this.mainmenu1Tween.update();
this.mainmenu2Tween&&this.mainmenu2Tween.update();
this.mainmenu3Tween&&this.mainmenu3Tween.update();
this.menuPaused||this.checkMainClicks()
},aabbCheck:function(b,c){
return b.x+b.w>c.x&&b.x<c.x+c.w&&b.y+b.h>c.y&&b.y<c.y+c.h?!0:!1
},checkMainClicks:function(){
this.pointer.refreshPos();
var b={

};
b.x=this.pointer.pos.x;
b.y=this.pointer.pos.y;
b.w=this.pointer.size.x;
b.h=this.pointer.size.y;
this.aabbCheck(b,
this.playRect)?(this.playDown=!1,ig.input.state("click")&&(this.playDown=!0),ig.input.released("click")&&(this.selectcity.show(),_SETTINGS.MoreGames.Enabled&&this.moregames.hide(),this.pause(),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button))):this.playDown=!1;
this.aabbCheck(b,this.optionsRect)?(this.optionsDown=!1,ig.input.state("click")&&(this.optionsDown=!0),ig.input.released("click")&&(this.settings.show(),_SETTINGS.MoreGames.Enabled&&this.moregames.hide(),this.pause(),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button))):
this.optionsDown=!1
},roundRect:function(b,c,d,f,e,l,m,n){
"undefined"==typeof n&&(n=!0);
"undefined"===typeof l&&(l=5);
b.beginPath();
b.moveTo(c+l,d);
b.lineTo(c+f-l,d);
b.quadraticCurveTo(c+f,d,c+f,d+l);
b.lineTo(c+f,d+e-l);
b.quadraticCurveTo(c+f,d+e,c+f-l,d+e);
b.lineTo(c+l,d+e);
b.quadraticCurveTo(c,d+e,c,d+e-l);
b.lineTo(c,d+l);
b.quadraticCurveTo(c,d,c+l,d);
b.closePath();
n&&b.stroke();
m&&b.fill()
},showTitle:function(){
this.titleOffset.y=-this.titleImage.height;
this.titleTween=this.tween({
titleOffset:{
x:0,
y:0
}
},0.5,{
easing:ig.Tween.Easing.Elastic.EaseOut,entity:this,onComplete:function(){
this.entity.titleTween=null
}
});
this.titleTween.start();
this.mainmenu1Alpha=0;
this.mainmenu1Tween=this.tween({
mainmenu1Alpha:1
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn,entity:this,onComplete:function(){
this.entity.mainmenu1Tween=null
}
});
this.mainmenu1Tween.start();
this.mainmenu2Offset={
x:0,y:-ig.system.height
};
this.mainmenu2Tween=this.tween({
mainmenu2Offset:{
x:0,y:0
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn,
entity:this,onComplete:function(){
this.entity.mainmenu2Tween=null
}
});
this.mainmenu2Tween.start();
this.mainmenu3Offset={
x:0,y:-ig.system.height
};
this.mainmenu3Tween=this.tween({
mainmenu3Offset:{
x:0,y:0
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn,delay:0.25,entity:this,onComplete:function(){
this.entity.mainmenu3Tween=null
}
});
this.mainmenu3Tween.start()
}
})
});
ig.baked=!0;

ig.module("game.levels.home").requires("impact.image","game.entities.home-control","game.entities.pointer-selector","game.entities.button-more-games").defines(function(){
LevelHome={
entities:[{
type:"EntityHomeControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
},{
type:"EntityButtonMoreGames",x:124,y:564
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.game-ui").requires("impact.entity").defines(function(){
EntityGameUi=ig.Entity.extend({
zIndex:2E3,fingerImage:new ig.Image("media/graphics/game/ingameui/finger.png"),fingerPos:{
x:-100,y:-100
},fingerAlpha:1,signImage:new ig.Image("media/graphics/game/ingameui/sign.png"),signPos:{
x:240,y:-60
},signAlpha:1,signTime:0,signStrings:[],winImage:new ig.Image("media/graphics/game/ingameui/win/win-icon.png"),failImage:new ig.Image("media/graphics/game/ingameui/win/lose-icon.png"),settingsImage:[new ig.Image("media/graphics/game/ingameui/option-down.png"),
new ig.Image("media/graphics/game/ingameui/option-up.png")],homeImage:[new ig.Image("media/graphics/game/ingameui/quit-down.png"),new ig.Image("media/graphics/game/ingameui/quit-up.png")],muteImage:[new ig.Image("media/graphics/game/ingameui/mute-down.png"),new ig.Image("media/graphics/game/ingameui/sound-up.png")],playImage:[new ig.Image("media/graphics/game/ingameui/play-down.png"),new ig.Image("media/graphics/game/ingameui/play-up.png")],forwardImage:[new ig.Image("media/graphics/game/ingameui/forward-down.png"),
new ig.Image("media/graphics/game/ingameui/forward-up.png")],stopImage:[new ig.Image("media/graphics/game/ingameui/stop-down.png"),new ig.Image("media/graphics/game/ingameui/stop-up.png")],replayImage:[new ig.Image("media/graphics/game/ingameui/replay-down.png"),new ig.Image("media/graphics/game/ingameui/replay-up.png")],hintImage:[new ig.Image("media/graphics/game/ingameui/hint-down.png"),new ig.Image("media/graphics/game/ingameui/hint-up.png")],winNextImage:[new ig.Image("media/graphics/game/ingameui/win/next-down.png"),
new ig.Image("media/graphics/game/ingameui/win/next-up.png")],winReplayImage:[new ig.Image("media/graphics/game/ingameui/win/win-replay-down.png"),new ig.Image("media/graphics/game/ingameui/win/win-replay-up.png")],settingsRect:{
x:2,y:572,w:67,h:66
},homeRect:{
x:7,y:510,w:48,h:51
},muteRect:{
x:7,y:452,w:48,h:50
},playRect:{
x:205,y:560,w:73,h:78
},forwardRect:{
x:284,y:560,w:74,h:78
},stopRect:{
x:124,y:560,w:73,h:78
},replayRect:{
x:205,y:560,w:73,h:78
},hintRect:{
x:410,y:572,w:67,h:68
},winNextRect:{
x:284,
y:555,w:74,h:78
},winReplayRect:{
x:124,y:555,w:73,h:78
},settingsOffset:{
x:0,y:0
},homeOffset:{
x:0,y:0
},muteOffset:{
x:0,y:0
},playOffset:{
x:0,y:0
},forwardOffset:{
x:0,y:0
},stopOffset:{
x:0,y:0
},replayOffset:{
x:0,y:0
},hintOffset:{
x:0,y:0
},winNextOffset:{
x:0,y:0
},winReplayOffset:{
x:0,y:0
},settingsUp:!0,homeUp:!0,muteUp:!0,playUp:!0,forwardUp:!0,stopUp:!0,replayUp:!0,hintUp:!0,winNextUp:!0,winReplayUp:!0,showSettingsFlag:!1,homeAlpha:0,muteAlpha:0,showFingerFlag:!1,showFingerTime:0,showPlayPointer:!1,showGameWonFlag:!1,
showGameWonDone:!1,showGameWonTime:0,gameWonIconAlpha:0,gameWonSoundPlayed:!1,showGameFailedFlag:!1,showGameFailedDone:!1,showGameFailedTime:0,gameFailedIconAlpha:0,gameFailedSoundPlayed:!1,playAlpha:0.5,forwardAlpha:0.5,stopAlpha:0.5,replayAlpha:0,winNextAlpha:0,winReplayAlpha:0,hintWindowRect:{
x:107,y:175,w:252,h:262
},hintButtonRect:{
x:155,y:294,w:159,h:110
},hintCloseRect:{
x:310,y:176,w:54,h:56
},hintCounterRect:{
x:187,y:230,w:92,h:58
},hintTitlePos:{
x:226,y:203
},hintAlpha:1,hintWindowImage:new ig.Image("media/graphics/game/ingameui/hint-window/hint-win-bg.png"),
hintButtonImage:new ig.Image("media/graphics/game/ingameui/hint-window/hint-win-button.png"),hintCloseImage:new ig.Image("media/graphics/game/ingameui/hint-window/hint-win-close.png"),showHintFlag:!1,control:null,pointer:null,init:function(b,c,d){
this.parent(b,c,d);
this.signStrings.push(_STRINGS.CITIES.HONGKONG);
this.signStrings.push(_STRINGS.CITIES.TOKYO);
this.signStrings.push(_STRINGS.CITIES.NEWYORK);
this.signStrings.push(_STRINGS.CITIES.LONDON);
this.signStrings.push(_STRINGS.CITIES.PARIS);
this.signStrings.push(_STRINGS.CITIES.MADRID)
},
ready:function(){
(this.control=ig.game.getEntitiesByType(EntityGameControl)[0])||(this.control=ig.game.getEntitiesByType(EntityTutorialControl)[0]);
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
ig.game.sortEntitiesDeferred();
ig.game.muted=!1;
0==ig.soundHandler.sfxVolume&&0==ig.soundHandler.musicVolume&&(ig.game.muted=!0,this.muteUp=!1);
0==ig.game.selectedCity&&0==ig.game.selectedLevel&&(this.showFingerTime=ig.system.clock.delta(),this.showFingerFlag=!0)
},draw:function(){
if(this.control.gameFailed||
this.control.gameWon)ig.system.context.globalAlpha=0.25,ig.system.context.fillStyle="#000000",ig.system.context.fillRect(0,0,ig.system.width,ig.system.height),ig.system.context.globalAlpha=1;
ig.system.context.fillStyle="#ffffff";
ig.system.context.font="48px grobold, Helvetica, Verdana";
this.settingsUp?this.settingsImage[1].draw(this.settingsOffset.x+this.settingsRect.x,this.settingsOffset.y+this.settingsRect.y):this.settingsImage[0].draw(this.settingsOffset.x+this.settingsRect.x,this.settingsOffset.y+
this.settingsRect.y);
ig.system.context.globalAlpha=this.homeAlpha;
this.homeUp?this.homeImage[1].draw(this.homeOffset.x+this.homeRect.x,this.homeOffset.y+this.homeRect.y):this.homeImage[0].draw(this.homeOffset.x+this.homeRect.x,this.homeOffset.y+this.homeRect.y);
ig.system.context.globalAlpha=this.muteAlpha;
this.muteUp?this.muteImage[1].draw(this.muteOffset.x+this.muteRect.x,this.muteOffset.y+this.muteRect.y):this.muteImage[0].draw(this.muteOffset.x+this.muteRect.x,this.muteOffset.y+this.muteRect.y);

ig.system.context.globalAlpha=this.playAlpha;
this.playUp?this.playImage[1].draw(this.playOffset.x+this.playRect.x,this.playOffset.y+this.playRect.y):this.playImage[0].draw(this.playOffset.x+this.playRect.x,this.playOffset.y+this.playRect.y);
ig.system.context.globalAlpha=this.forwardAlpha;
this.forwardUp?this.forwardImage[1].draw(this.forwardOffset.x+this.forwardRect.x,this.forwardOffset.y+this.forwardRect.y):this.forwardImage[0].draw(this.forwardOffset.x+this.forwardRect.x,this.forwardOffset.y+this.forwardRect.y);

ig.system.context.globalAlpha=this.stopAlpha;
this.stopUp?this.stopImage[1].draw(this.stopOffset.x+this.stopRect.x,this.stopOffset.y+this.stopRect.y):this.stopImage[0].draw(this.stopOffset.x+this.stopRect.x,this.stopOffset.y+this.stopRect.y);
ig.system.context.globalAlpha=this.replayAlpha;
this.replayUp?this.replayImage[1].draw(this.replayOffset.x+this.replayRect.x,this.replayOffset.y+this.replayRect.y):this.replayImage[0].draw(this.replayOffset.x+this.replayRect.x,this.replayOffset.y+this.replayRect.y);

ig.system.context.globalAlpha=this.winReplayAlpha;
this.winReplayUp?this.winReplayImage[1].draw(this.winReplayOffset.x+this.winReplayRect.x,this.winReplayOffset.y+this.winReplayRect.y):this.winReplayImage[0].draw(this.winReplayOffset.x+this.winReplayRect.x,this.winReplayOffset.y+this.winReplayRect.y);
ig.system.context.globalAlpha=this.winNextAlpha;
this.winNextUp?this.winNextImage[1].draw(this.winNextOffset.x+this.winNextRect.x,this.winNextOffset.y+this.winNextRect.y):this.winNextImage[0].draw(this.winNextOffset.x+
this.winNextRect.x,this.winNextOffset.y+this.winNextRect.y);
ig.system.context.globalAlpha=this.hintAlpha;
this.hintUp?this.hintImage[1].draw(this.hintOffset.x+this.hintRect.x,this.hintOffset.y+this.hintRect.y):this.hintImage[0].draw(this.hintOffset.x+this.hintRect.x,this.hintOffset.y+this.hintRect.y);
ig.system.context.globalAlpha=1;
this.showHintFlag&&this.drawHints();
if(this.control.gamePaused){
ig.system.context.globalAlpha=0.5;
ig.system.context.fillStyle="#000000";
ig.system.context.fillRect(0,0,ig.system.width,
ig.system.height);
ig.system.context.globalAlpha=1;
ig.system.context.fillStyle="#ffffff";
ig.system.context.font="28px grobold, Helvetica, Verdana";
var b=_STRINGS.UI.Paused,c=ig.system.context.measureText(b).width,d=ig.system.context.measureText("m").width;
ig.system.context.fillText(b,(ig.system.width-c)/2,(ig.system.height+d)/2);
ig.system.context.globalAlpha=this.pauseImageAlpha
}ig.system.context.globalAlpha=1;
this.drawFinger();
this.drawSign();
this.drawGameWon();
this.drawGameFailed()
},aabbCheck:function(b,
c){
return b.x+b.w>c.x&&b.x<c.x+c.w&&b.y+b.h>c.y&&b.y<c.y+c.h?!0:!1
},checkMainClicks:function(){
if(!this.showHintFlag&&!this.control.tapDragged){
this.pointer.refreshPos();
var b={

};
b.x=this.pointer.pos.x;
b.y=this.pointer.pos.y;
b.w=this.pointer.size.x;
b.h=this.pointer.size.y;
ig.input.state("click")&&(this.settingsUp=this.aabbCheck(b,this.settingsRect)?!1:!0,1==this.muteAlpha&&1==this.homeAlpha&&(this.aabbCheck(b,this.muteRect)?this.muteUp=!1:ig.game.muted||(this.muteUp=!0),this.homeUp=this.aabbCheck(b,
this.homeRect)?!1:!0),1==this.stopAlpha&&(this.stopUp=this.aabbCheck(b,this.stopRect)?!1:!0),1==this.playAlpha&&this.aabbCheck(b,this.playRect)&&this.playUp&&(this.playUp=!1,ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),this.control.playGame(),this.forwardUp=!0),1==this.replayAlpha&&(this.replayUp=this.aabbCheck(b,this.replayRect)?!1:!0),1==this.forwardAlpha&&this.aabbCheck(b,this.forwardRect)&&this.forwardUp&&(this.forwardUp=!1,ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),
this.control.playGameFast(),this.playUp=!0),1==this.winReplayAlpha&&(this.winReplayUp=this.aabbCheck(b,this.winReplayRect)?!1:!0),1==this.winNextAlpha&&(this.winNextUp=this.aabbCheck(b,this.winNextRect)?!1:!0),1==this.hintAlpha&&(this.hintUp=this.aabbCheck(b,this.hintRect)?!1:!0));
ig.input.released("click")&&(this.aabbCheck(b,this.settingsRect)&&(this.settingsUp=!0,this.showSettingsFlag?this.hideSettings():(this.showSettings(),this.showSign()),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button)),
1==this.muteAlpha&&1==this.homeAlpha&&(this.aabbCheck(b,this.muteRect)&&(ig.game.muted?(this.muteUp=!0,ig.soundHandler.bgmPlaying||ig.soundHandler.playBackgroundMusic(),ig.soundHandler.setMusicVolume(1),ig.soundHandler.setSfxVolume(1),ig.game.muted=!1,ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button)):(this.muteUp=!1,ig.game.musicVolume=ig.soundHandler.musicVolume,ig.game.sfxVolume=ig.soundHandler.sfxVolume,ig.game.muted=!0,ig.soundHandler.setMusicVolume(0),ig.soundHandler.setSfxVolume(0)),
ig.game.savePlayerStats()),this.aabbCheck(b,this.homeRect)&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),this.homeUp=!0,ig.game.director.jumpTo(LevelHome))),1==this.stopAlpha&&this.aabbCheck(b,this.stopRect)&&(this.stopUp=!0,ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),this.control.stopGame(),this.forwardUp=this.playUp=!0),1==this.playAlpha&&this.aabbCheck(b,this.playRect),1==this.forwardAlpha&&this.aabbCheck(b,this.forwardRect),1==this.replayAlpha&&this.aabbCheck(b,this.replayRect)&&
(this.replayUp=!0,ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),this.control.stopGame(),this.forwardUp=this.playUp=!0,this.hideGameFailed()),1==this.hintAlpha&&this.aabbCheck(b,this.hintRect)&&(this.hintUp=!0,this.showHintFlag||this.showHint(),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button)),1==this.winReplayAlpha&&this.aabbCheck(b,this.winReplayRect)&&(this.winReplayUp=!0,ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),this.control.stopGame(),this.control.gameWon=
!1,this.hideGameWon(),this.forwardUp=this.playUp=!0),1==this.winNextAlpha&&this.aabbCheck(b,this.winNextRect)&&(this.winNextUp=!0,ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),ig.game.gotoNextLevel()))
}
},update:function(){
for(var b=0;
b<this.tweens.length;
b++)this.tweens[b].update();
this.checkMainClicks();
this.checkHintClicks();
if(!this.control.gamePaused)if(this.updateFinger(),this.updateSign(),this.updateGameWon(),this.updateGameFailed(),this.control.gamePlaying)this.control.gameFailed?
(this.stopAlpha=this.forwardAlpha=this.playAlpha=0,this.replayAlpha=1,this.winNextAlpha=this.winReplayAlpha=0,this.hintAlpha=1):this.control.gameWon?(this.replayAlpha=this.stopAlpha=this.forwardAlpha=this.playAlpha=0,this.winNextAlpha=this.winReplayAlpha=1,this.hintAlpha=0):(this.stopAlpha=1,this.winNextAlpha=this.winReplayAlpha=0,this.hintAlpha=1);
else{
this.stopAlpha=this.forwardAlpha=this.playAlpha=0.5;
this.winNextAlpha=this.winReplayAlpha=this.replayAlpha=0;
this.hintAlpha=1;
for(b=0;
b<this.control.taxis.length;
b++)if(1<
this.control.taxis[b].path.length){
this.forwardAlpha=this.playAlpha=1;
break
}
}
},showSettings:function(){
this.showSettingsFlag=!0;
this.settingsTween&&this.settingsTween.stop(!1);
this.settingsTween=this.tween({
homeAlpha:1,muteAlpha:1
},0.5,{
easing:ig.Tween.Easing.Linear.EaseNone
});
this.settingsTween.start()
},hideSettings:function(){
this.showSettingsFlag=!1;
this.settingsTween&&this.settingsTween.stop(!1);
this.settingsTween=this.tween({
homeAlpha:0,muteAlpha:0
},0.5,{
easing:ig.Tween.Easing.Linear.EaseNone
});

this.settingsTween.start()
},showHint:function(){
this.control.gameWon||(this.hideGameFailed(),this.control.stopGame(),this.forwardUp=this.playUp=!0,0==ig.game.selectedCity&&0==ig.game.selectedLevel?(this.showFingerTime=ig.system.clock.delta(),this.showFingerFlag=!0):(this.showHintFlag=!0,this.fingerAlpha=0))
},hideHint:function(){
this.showHintFlag=!1
},checkHintClicks:function(){
if(this.showHintFlag){
this.pointer.refreshPos();
var b={

};
b.x=this.pointer.pos.x;
b.y=this.pointer.pos.y;
b.w=this.pointer.size.x;

b.h=this.pointer.size.y;
ig.input.released("click")&&(this.aabbCheck(b,this.hintCloseRect)&&(this.hideHint(),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button)),this.aabbCheck(b,this.hintButtonRect)&&(this.control.giveHint(),this.hideHint(),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),this.forwardUp=this.playUp=!0))
}
},drawHints:function(){
ig.system.context.globalAlpha=0.5;
ig.system.context.fillStyle="#000000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
ig.system.context.globalAlpha=
1;
this.hintWindowImage.draw(this.hintWindowRect.x,this.hintWindowRect.y);
this.hintButtonImage.draw(this.hintButtonRect.x,this.hintButtonRect.y);
this.hintCloseImage.draw(this.hintCloseRect.x,this.hintCloseRect.y);
var b=ig.system.context;
b.font="22px komika, Helvetica, Verdana";
b.fillStyle="#ffffff";
var c=_STRINGS.UI.HINTS;
b.measureText(c);
var d=b.measureText("m").width,f=this.hintTitlePos.x,d=d/2+this.hintTitlePos.y;
b.save();
b.fillStyle="#000000";
b.translate(f,d-2);
b.textAlign="center";
b.fillText(c,
0,0);
b.translate(0,2);
b.fillStyle="#376000";
b.textAlign="center";
b.fillText(c,0,0);
b.restore();
c=_STRINGS.UI.SHOW;
b.measureText(c);
b.measureText("m");
f=this.hintButtonRect.x+this.hintButtonRect.w/2;
d=this.hintButtonRect.y+this.hintButtonRect.h/2-5;
b.save();
b.fillStyle="#000000";
b.translate(f,d-2);
b.textAlign="center";
b.fillText(c,0,0);
b.translate(0,2);
b.fillStyle="#376000";
b.textAlign="center";
b.fillText(c,0,0);
b.restore();
c=_STRINGS.UI.HINT;
b.measureText(c);
d=b.measureText("m").width;
f=this.hintButtonRect.x+
this.hintButtonRect.w/2;
d=d+this.hintButtonRect.y+this.hintButtonRect.h/2+5;
b.save();
b.fillStyle="#000000";
b.translate(f,d-2);
b.textAlign="center";
b.fillText(c,0,0);
b.translate(0,2);
b.fillStyle="#376000";
b.textAlign="center";
b.fillText(c,0,0);
b.restore();
c=this.control.numHints;
b.measureText(c);
d=b.measureText("m").width;
f=this.hintCounterRect.x+this.hintCounterRect.w/2;
d=d/2+this.hintCounterRect.y+this.hintCounterRect.h/2;
b.save();
b.fillStyle="#000000";
b.translate(f,d-2);
b.textAlign="center";
b.fillText(c,
0,0);
b.translate(0,2);
b.fillStyle="#376000";
b.textAlign="center";
b.fillText(c,0,0);
b.restore()
},showSign:function(){
var b=ig.system.clock.delta();
this.signTime=5>b-this.signTime?b+1:6>b-this.signTime?b+(1-(b-this.signTime)):b
},drawSign:function(){
if(!this.showGameFailedFlag&&!this.showGameWonFlag&&!(-60>=this.signPos.y)){
this.signImage.draw(this.signPos.x-126,this.signPos.y-55);
var b=ig.system.context,c=this.signStrings[ig.game.selectedCity]+" "+(ig.game.selectedLevel+1);
b.font="28px komika, Helvetica, Verdana";

b.measureText(c);
b.measureText("m");
var d=this.signPos.x,f=this.signPos.y;
b.save();
b.fillStyle="#376000";
b.translate(d,f);
b.textAlign="center";
b.fillText(c,0,0);
b.restore()
}
},updateSign:function(){
this.signPos={
x:240,y:-60
};
var b=ig.system.clock.delta()-this.signTime,c=b/1;
1<c&&(c=1);
this.signPos.y=-60+120*c;
5<b&&(c=(b-5)/1,1<c&&(c=1),this.signPos.y=-60+120*(1-c))
},showGameWon:function(){
this.showGameWonFlag=!0;
this.showGameWonTime=ig.system.clock.delta();
this.gameWonSoundPlayed=!1
},hideGameWon:function(){
this.showGameWonFlag=
!1
},drawGameWon:function(){
if(this.showGameWonFlag){
this.signImage.draw(this.signPos.x-126,this.signPos.y-55);
var b=ig.system.context,c=this.signStrings[ig.game.selectedCity]+" "+(ig.game.selectedLevel+1);
b.font="28px komika, Helvetica, Verdana";
b.measureText(c);
b.measureText("m");
var d=this.signPos.x,f=this.signPos.y;
b.save();
b.fillStyle="#376000";
b.translate(d,f);
b.textAlign="center";
b.fillText(c,0,0);
b.restore();
ig.system.context.globalAlpha=this.gameWonIconAlpha;
this.winImage.draw(this.signPos.x-
126+215,this.signPos.y-55+56);
ig.system.context.globalAlpha=1
}
},updateGameWon:function(){
if(this.showGameWonFlag){
var b=ig.system.clock.delta()-this.showGameWonTime,c=b/0.5;
1<c&&(c=1);
this.signPos.y=-60+360*c;
c=(b-0.5)/0.5;
0>c&&(c=0);
1<c&&(c=1);
this.gameWonIconAlpha=c;
!this.gameWonSoundPlayed&&0<c&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.correct),this.gameWonSoundPlayed=!0)
}
},showGameFailed:function(){
this.showGameFailedFlag=!0;
this.showGameFailedTime=ig.system.clock.delta();
this.gameFailedSoundPlayed=
!1
},hideGameFailed:function(){
this.showGameFailedFlag=!1
},drawGameFailed:function(){
if(this.showGameFailedFlag){
this.signImage.draw(this.signPos.x-126,this.signPos.y-55);
var b=ig.system.context,c=this.signStrings[ig.game.selectedCity]+" "+(ig.game.selectedLevel+1);
b.font="28px komika, Helvetica, Verdana";
b.measureText(c);
b.measureText("m");
var d=this.signPos.x,f=this.signPos.y;
b.save();
b.fillStyle="#376000";
b.translate(d,f);
b.textAlign="center";
b.fillText(c,0,0);
b.restore();
ig.system.context.globalAlpha=
this.gameFailedIconAlpha;
this.failImage.draw(this.signPos.x-126+215,this.signPos.y-55+56);
ig.system.context.globalAlpha=1
}
},updateGameFailed:function(){
if(this.showGameFailedFlag){
var b=ig.system.clock.delta()-this.showGameFailedTime,c=b/0.5;
1<c&&(c=1);
this.signPos.y=-60+360*c;
c=(b-0.5)/0.5;
0>c&&(c=0);
1<c&&(c=1);
this.gameFailedIconAlpha=c;
!this.gameFailedSoundPlayed&&0<c&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.thunder),this.gameFailedSoundPlayed=!0)
}
},drawFinger:function(){
if(this.showFingerFlag)if(this.showPlayPointer){
var b=
this.fingerPos.x+this.playRect.x+this.playRect.w/2,c=this.fingerPos.y+this.playRect.y+this.playRect.h/2-100;
this.drawArrow(b,c,b,c+50,20,5)
}else ig.system.context.globalAlpha=this.fingerAlpha,this.fingerImage.draw(-6+this.fingerPos.x,this.fingerPos.y),ig.system.context.globalAlpha=1
},updateFinger:function(){
if(this.showFingerFlag)if(0<this.control.taxis.length&&10==this.control.taxis[0].path.length)if(this.control.gamePlaying)this.showFingerFlag=!1,this.fingerAlpha=1;
else{
this.showPlayPointer=!0;

this.fingerPos.x=0;
this.fingerPos.y=-20;
var b=ig.system.clock.delta(),b=b%1;
0.5<b&&(b=1-b);
this.fingerPos.y*=b/0.5
}else if(this.showPlayPointer=!1,this.control.gamePlaying)this.showFingerFlag=!1,this.fingerAlpha=1;
else if(b=ig.system.clock.delta()-this.showFingerTime,4.5<b)5.5<b&&this.showHint();
else{
var c=(b-0.5)/3;
0>c?c=0:1<c&&(c=1);
this.fingerPos.x=60+360*c;
this.fingerPos.y=300+0*c;
c=b-3.5;
0>c&&(c=0);
this.fingerAlpha=1-c;
0.5>=b&&(this.fingerAlpha=b/0.5)
}
},drawArrow:function(b,c,d,f,e,l){
e||(e=
10);
null==l&&(l=5);
var m,n;
m=d-b;
n=f-c;
var j=Math.sqrt(m*m+n*n);
if(0!=j){
m/=j;
n/=j;
var p,j=d-m*e;
p=f-n*e;
var q=ig.system.context,r=e/2;
q.fillStyle="#ffffff";
var s;
s=-n;
var v,x;
v=j-s*e;
x=p-m*e;
var C;
C=j+s*e;
e=p+m*e;
var B,z;
B=b-s*r;
z=c-m*r;
b+=s*r;
c+=m*r;
q.beginPath();
q.moveTo(j-s*r,p-m*r);
q.lineTo(B+m*l,z+n*l);
q.quadraticCurveTo(B,z,B+s*l,z+m*l);
q.lineTo(b-s*l,c-m*l);
q.quadraticCurveTo(b,c,b+m*l,c+n*l);
q.lineTo(j+s*r,p+m*r);
q.lineTo(C,e);
q.lineTo(d,f);
q.lineTo(v,x);
q.closePath();
q.fill()
}
}
})
});

ig.baked=!0;

ig.module("game.entities.game-building").requires("impact.entity").defines(function(){
EntityGameBuilding=ig.Entity.extend({
zIndex:200,image:new ig.Image("media/graphics/game/tilesets/default/buildings.png"),buildingMap:[{
id:10,x:0,y:0,w:40,h:80
},{
id:20,x:40,y:0,w:80,h:120
},{
id:22,x:120,y:0,w:40,h:120
},{
id:23,x:160,y:0,w:40,h:120
},{
id:24,x:200,y:0,w:80,h:120
},{
id:17,x:280,y:0,w:40,h:80
},{
id:18,x:320,y:0,w:40,h:80
},{
id:19,x:0,y:80,w:40,h:40
},{
id:28,x:0,y:120,w:40,h:40
},{
id:38,x:40,y:120,w:80,h:80
},
{
id:40,x:120,y:120,w:80,h:80
},{
id:51,x:200,y:120,w:120,h:120
},{
id:37,x:0,y:160,w:40,h:40
},{
id:55,x:0,y:200,w:120,h:80
},{
id:76,x:120,y:200,w:80,h:160
},{
id:78,x:200,y:240,w:120,h:120
},{
id:73,x:0,y:280,w:80,h:80
},{
id:75,x:80,y:280,w:40,h:80
}],buildingId:0,boardCoord:{
x:0,y:0
},size:{
x:0,y:0
},ui:null,pointer:null,control:null,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.parent();
this.control=ig.game.getEntitiesByType(EntityGameControl)[0]
},setId:function(b){
for(var c=0;
c<this.buildingMap.length;
c++)this.buildingMap[c].id==
b&&(this.buildingId=c)
},setPos:function(b,c,d){
this.tileSize=d;
this.boardCoord.x=b;
this.boardCoord.y=c;
this.pos.x=this.control.boardOffset.x+this.boardCoord.x*this.tileSize;
this.pos.y=this.control.boardOffset.y+this.boardCoord.y*this.tileSize-(this.buildingMap[this.buildingId].h-this.tileSize);
this.zIndex=10*c+205
},update:function(){
this.parent()
},draw:function(){
this.parent();
var b=this.buildingMap[this.buildingId];
this.image.draw(this.pos.x,this.pos.y,b.x,b.y,b.w,b.h)
},aabbCheck:function(b,c){
return b.x+
b.w>c.x&&b.x<c.x+c.w&&b.y+b.h>c.y&&b.y<c.y+c.h?!0:!1
}
})
});
ig.baked=!0;

ig.module("game.entities.game-taxi-trail").requires("impact.entity").defines(function(){
EntityGameTaxiTrail=ig.Entity.extend({
zIndex:200,taxiType:0,trailAlpha:0.75,path:null,taxi:null,control:null,ui:null,pointer:null,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.parent();
this.control=ig.game.getEntitiesByType(EntityGameControl)[0];
this.zIndex+=ig.game.getEntitiesByType(EntityGameTaxiTrail).length
},update:function(){
this.parent()
},draw:function(){
this.parent();
if(this.path&&1<this.path.length){
var b=
0;
this.control.gamePlaying&&(b=this.taxi.pathProgress);
for(var c=b;
c<this.path.length;
c++){
var d=this.path[c];
if(0==c&&c<this.path.length-1){
var b=this.control.boardOffset.x+40*d.xCoord+20,f=this.control.boardOffset.y+40*d.yCoord+20;
this.control.gamePlaying&&(b=this.taxi.pos.x+20,f=this.taxi.pos.y+20);
var e=this.path[c+1],l=this.control.boardOffset.x+40*e.xCoord+20,d=this.control.boardOffset.y+40*e.yCoord+20;
this.drawArrow(b,f,l,d,15,!1)
}else c==this.path.length-1?(l=this.control.boardOffset.x+40*
d.xCoord+20,d=this.control.boardOffset.y+40*d.yCoord+20,f=this.path[c-1],b=this.control.boardOffset.x+40*f.xCoord+20,f=this.control.boardOffset.y+40*f.yCoord+20,this.drawArrow(b,f,l,d,15,!0)):(l=this.control.boardOffset.x+40*d.xCoord+20,d=this.control.boardOffset.y+40*d.yCoord+20,f=this.path[c-1],b=this.control.boardOffset.x+40*f.xCoord+20,f=this.control.boardOffset.y+40*f.yCoord+20,e=this.path[c+1],this.drawCorner(b,f,l,d,this.control.boardOffset.x+40*e.xCoord+20,this.control.boardOffset.y+40*e.yCoord+
20,15,5,!1))
}
}if(this.control.activatedTaxi==this.taxi)b=ig.system.context,b.strokeStyle="#ffffff",b.lineWidth=3,c=this.control.boardOffset.x+40*this.taxi.boardCoord.x,e=this.control.boardOffset.y+40*this.taxi.boardCoord.y,this.path&&1<this.path.length&&(c=this.control.boardOffset.x+40*this.path[this.path.length-1].xCoord,e=this.control.boardOffset.y+40*this.path[this.path.length-1].yCoord),this.roundRect(b,c,e,42,42,5,!1,!0);
else if(null!=this.path&&null!=this.control.activatedTaxi){
var m=this.control.activatedTaxi.path.length;

if(1<this.path.length&&1<m&&0<this.path.length){
m>this.path.length&&(m=this.path.length);
var c=this.control.boardOffset.x+40*this.path[m-1].xCoord,e=this.control.boardOffset.y+40*this.path[m-1].yCoord,n=this.taxi.taxiAnim,j=0,b=this.taxi.boardCoord.x,f=this.taxi.boardCoord.y,l=this.path[m-1].xCoord,d=this.path[m-1].yCoord;
0<=m-2&&(b=this.path[m-2].xCoord,f=this.path[m-2].yCoord);
l<b?j=0:l>b?j=1:d<f?j=2:d>f&&(j=3);
switch(j){
case 0:n=this.taxi.taxiLeftAnim;
break;
case 1:n=this.taxi.taxiRightAnim;
break;

case 2:n=this.taxi.taxiUpAnim;
break;
case 3:n=this.taxi.taxiDownAnim
}ig.system.context.globalAlpha=this.trailAlpha;
n.draw(c,e);
ig.system.context.globalAlpha=1
}
}
},drawArrow:function(b,c,d,f,e,l){
var m;
e||(e=10);
null==l&&(l=!0);
var n="#ffffff";
0==this.taxiType?n="#32CD32":1==this.taxiType?n="#add8e6":2==this.taxiType&&(n="#ff4500");
var j,p;
j=d-b;
p=f-c;
var q=Math.sqrt(j*j+p*p);
if(0!=q){
var r;
j/=q;
r=p/q;
var q=b,s=c;
l?(q+=20*j,s+=20*r,c=d-j*e,b=f-r*e):(c=d-20*j,b=f-20*r);
p=ig.system.context;
ig.system.context.globalAlpha=
this.trailAlpha;
l?(m=-r,l=j,j=c+m*e,r=b+l*e,m=c-m*e,l=b-l*e,p.fillStyle=n,p.beginPath(),p.moveTo(d,f),p.lineTo(j,r),p.lineTo(m,l),p.closePath(),p.fill(),p.strokeStyle=n,p.lineWidth=e,p.beginPath(),p.moveTo(c,b),p.lineTo(q,s),p.stroke()):(d=e/2,p.fillStyle=n,m=-r,l=j,n=q-m*d,f=s-l*d,e=q+m*d,q=s+l*d,p.beginPath(),p.moveTo(c-m*d,b-l*d),p.lineTo(n+5*j,f+5*r),p.quadraticCurveTo(n,f,n+5*m,f+5*l),p.lineTo(e-5*m,q-5*l),p.quadraticCurveTo(e,q,e+5*j,q+5*r),p.lineTo(c+m*d,b+l*d),p.closePath(),p.fill());
ig.system.context.globalAlpha=
1
}
},drawCorner:function(b,c,d,f,e,l,m,n,j){
m||(m=10);
n||(n=5);
null==j&&(j=!0);
var p="#ffffff";
0==this.taxiType?p="#32CD32":1==this.taxiType?p="#add8e6":2==this.taxiType&&(p="#ff4500");
var q,r;
q=d-b;
r=f-c;
var s=Math.sqrt(q*q+r*r);
if(0!=s){
q/=s;
r/=s;
var v,x;
v=e-d;
x=l-f;
s=Math.sqrt(v*v+x*x);
if(0!=s){
v/=s;
s=x/s;
b+=20*q;
c+=20*r;
e-=20*v;
l-=20*s;
var C;
j?(x=e-v*m,C=l-s*m):(x=e,C=l);
var B=ig.system.context;
ig.system.context.globalAlpha=this.trailAlpha;
if(j){
var z;
z=-s;
var D;
j=x+z*m;
D=C+v*m;
var S;
z=x-z*m;
S=
C-v*m;
B.fillStyle=p;
B.beginPath();
B.moveTo(e,l);
B.lineTo(j,D);
B.lineTo(z,S);
B.closePath();
B.fill()
}B.strokeStyle=p;
B.lineWidth=m;
B.beginPath();
B.moveTo(x,C);
B.lineTo(d+v*n,f+s*n);
B.quadraticCurveTo(d,f,d-q*n,f-r*n);
B.lineTo(b,c);
B.stroke();
ig.system.context.globalAlpha=1
}
}
},roundRect:function(b,c,d,f,e,l,m,n){
"undefined"==typeof n&&(n=!0);
"undefined"===typeof l&&(l=5);
b.beginPath();
b.moveTo(c+l,d);
b.lineTo(c+f-l,d);
b.quadraticCurveTo(c+f,d,c+f,d+l);
b.lineTo(c+f,d+e-l);
b.quadraticCurveTo(c+f,d+e,c+
f-l,d+e);
b.lineTo(c+l,d+e);
b.quadraticCurveTo(c,d+e,c,d+e-l);
b.lineTo(c,d+l);
b.quadraticCurveTo(c,d,c+l,d);
b.closePath();
n&&b.stroke();
m&&b.fill()
}
})
});
ig.baked=!0;

ig.module("game.entities.game-taxi").requires("impact.entity","game.entities.game-taxi-trail").defines(function(){
EntityGameTaxi=ig.Entity.extend({
zIndex:200,tagImage:new ig.Image("media/graphics/game/tilesets/default/tags.png"),taxiAnimSheet:new ig.AnimationSheet("media/graphics/game/tilesets/default/taxis.png",40,40),taxiLeftAnim:null,taxiRightAnim:null,taxiUpAnim:null,taxiDownAnim:null,taxiAnim:null,taxiMap:[{
id:1,type:0,dir:0
},{
id:2,type:0,dir:0
},{
id:3,type:0,dir:0
},{
id:4,type:0,dir:0
},{
id:5,
type:0,dir:1
},{
id:6,type:0,dir:1
},{
id:7,type:0,dir:1
},{
id:8,type:0,dir:1
},{
id:9,type:0,dir:2
},{
id:13,type:0,dir:3
},{
id:17,type:1,dir:0
},{
id:18,type:1,dir:0
},{
id:19,type:1,dir:0
},{
id:20,type:1,dir:0
},{
id:21,type:1,dir:1
},{
id:22,type:1,dir:1
},{
id:23,type:1,dir:1
},{
id:24,type:1,dir:1
},{
id:25,type:1,dir:2
},{
id:29,type:1,dir:3
},{
id:33,type:2,dir:0
},{
id:34,type:2,dir:0
},{
id:35,type:2,dir:0
},{
id:36,type:2,dir:0
},{
id:37,type:2,dir:1
},{
id:38,type:2,dir:1
},{
id:39,type:2,dir:1
},{
id:40,type:2,dir:1
},{
id:41,type:2,
dir:2
},{
id:45,type:2,dir:3
}],taxiType:0,boardCoord:{
x:0,y:0
},taxiDirection:0,isMoving:!1,pathProgress:0,moveSpeed:100,moveNormalSpeed:100,moveFastSpeed:200,size:{
x:40,y:40
},crashed:!1,closedset:[],openset:[],path:[],trail:null,tags:[],customers:[],control:null,ui:null,pointer:null,init:function(b,c,d){
this.parent(b,c,d);
this.trail=ig.game.spawnEntity(EntityGameTaxiTrail,0,0)
},ready:function(){
this.parent();
this.control=ig.game.getEntitiesByType(EntityGameControl)[0];
this.trail.taxi=this;
this.trail.taxiType=
this.taxiType;
this.trail.ready();
ig.game.sortEntitiesDeferred()
},setId:function(b){
for(var c=0;
c<this.taxiMap.length;
c++)this.taxiMap[c].id==b&&(this.taxiType=this.taxiMap[c].type,this.taxiDirection=this.taxiMap[c].dir);
this.setTaxiType(this.taxiType)
},setTaxiType:function(b){
this.taxiType=b;
0==b?(this.taxiLeftAnim=new ig.Animation(this.taxiAnimSheet,0.05,[0,1,2,3],!1),this.taxiRightAnim=new ig.Animation(this.taxiAnimSheet,0.05,[4,5,6,7],!1),this.taxiUpAnim=new ig.Animation(this.taxiAnimSheet,0.05,
[8],!1),this.taxiDownAnim=new ig.Animation(this.taxiAnimSheet,0.05,[12],!1)):1==b?(this.taxiLeftAnim=new ig.Animation(this.taxiAnimSheet,0.05,[16,17,18,19],!1),this.taxiRightAnim=new ig.Animation(this.taxiAnimSheet,0.05,[20,21,22,23],!1),this.taxiUpAnim=new ig.Animation(this.taxiAnimSheet,0.05,[24],!1),this.taxiDownAnim=new ig.Animation(this.taxiAnimSheet,0.05,[28],!1)):2==b&&(this.taxiLeftAnim=new ig.Animation(this.taxiAnimSheet,0.05,[32,33,34,35],!1),this.taxiRightAnim=new ig.Animation(this.taxiAnimSheet,
0.05,[36,37,38,39],!1),this.taxiUpAnim=new ig.Animation(this.taxiAnimSheet,0.05,[40],!1),this.taxiDownAnim=new ig.Animation(this.taxiAnimSheet,0.05,[44],!1))
},setPos:function(b,c,d){
this.tileSize=d;
this.boardCoord.x=b;
this.boardCoord.y=c;
this.setScreenPos(this.control.boardOffset.x+this.boardCoord.x*this.tileSize,this.control.boardOffset.y+this.boardCoord.y*this.tileSize);
this.path.push({
xCoord:b,yCoord:c
})
},setScreenPos:function(b,c){
this.pos.x=b;
this.pos.y=c;
var d=10*Math.floor(this.pos.y/40)+208;

d!=this.zIndex&&(this.zIndex=d,ig.game.sortEntitiesDeferred())
},update:function(){
this.parent();
this.taxiAnim&&this.isMoving&&!this.crashed&&this.taxiAnim.update();
this.control.gamePlaying&&!this.control.gameFailed&&!this.control.gameWon?(this.isMoving=!0,this.moveSpeed=this.control.gamePlayFast?this.moveFastSpeed:this.moveNormalSpeed):this.isMoving=!1;
this.isMoving&&!this.crashed&&(this.moveTaxi(this.moveSpeed*ig.system.tick)?(this.zIndex=10*(this.pos.y/this.tileSize)+208,ig.game.sortEntitiesDeferred()):
this.isMoving=!1,this.checkCollisions());
this.isMoving?ig.soundHandler.playSound(ig.soundHandler.SOUNDID.bike):this.taxiStopped()
},draw:function(){
this.parent();
switch(this.taxiDirection){
case 0:this.taxiAnim=this.taxiLeftAnim;
break;
case 1:this.taxiAnim=this.taxiRightAnim;
break;
case 2:this.taxiAnim=this.taxiUpAnim;
break;
case 3:this.taxiAnim=this.taxiDownAnim
}this.taxiAnim&&(this.taxiAnim.angle=this.crashed?Math.PI/8:0,this.taxiAnim.draw(this.pos.x,this.pos.y));
for(var b=5,c=0;
c<this.tags.length;
c++)this.tagImage.draw(this.pos.x,
this.pos.y-b,this.tags[c]*this.tileSize,0,this.tileSize,this.tileSize),b+=10
},aStarSearch:function(b,c){
this.closedset=[];
this.openset=[];
b.gScore=0;
b.fScore=b.gScore+this.heuristic_cost_estimate(b,c);
for(this.openset.push(b);
0<this.openset.length;
){
for(var d=null,f=0,d=this.openset[0],e=1;
e<this.openset.length;
e++)this.openset[e].fScore<d.fScore&&(f=e,d=this.openset[e]);
if(d.xCoord==c.xCoord&&d.yCoord==c.yCoord)return this.reconstructPath(d);
this.openset.splice(f,1);
this.closedset.push(d);
f=this.getNeighbours(d);

for(e=0;
e<f.length;
e++){
for(var l=f[e],m=!1,n=0;
n<this.closedset.length;
n++)if(this.closedset[n].xCoord==l.xCoord&&this.closedset[n].yCoord==l.yCoord){
m=!0;
break
}if(!m){
for(var m=d.gScore+1,j=!1,n=0;
n<this.openset.length;
n++)if(this.openset[n].xCoord==l.xCoord&&this.openset[n].yCoord==l.yCoord){
l=this.openset[n];
j=!0;
break
}if(!j||l.gScore>m)l.cameFrom=d,l.gScore=m,l.fScore=l.gScore+this.heuristic_cost_estimate(l,c),j||this.openset.push(l)
}
}
}return null
},heuristic_cost_estimate:function(b,c){
return Math.abs(c.xCoord-
b.xCoord)+Math.abs(c.yCoord-b.yCoord)
},getNeighbours:function(b){
var c=[],d;
for(d=0;
d<ig.game.backgroundMaps.length;
d++){
var f=ig.game.backgroundMaps[d];
if("road"==f.name){
var e=b.xCoord,l=b.yCoord;
if(0<f.data[l][e]){
if(0<=l-1&&this.roadMapHasUp(e,l)&&this.roadMapHasDown(e,l-1)&&this.checkTaxiPaths(b,e,l-1)){
var m={

};
m.xCoord=e;
m.yCoord=l-1;
c.push(m)
}l+1<f.data.length&&this.roadMapHasDown(e,l)&&(this.roadMapHasUp(e,l+1)&&this.checkTaxiPaths(b,e,l+1))&&(m={

},m.xCoord=e,m.yCoord=l+1,c.push(m));
0<=e-
1&&this.roadMapHasLeft(e,l)&&(this.roadMapHasRight(e-1,l)&&this.checkTaxiPaths(b,e-1,l))&&(m={

},m.xCoord=e-1,m.yCoord=l,c.push(m));
e+1<f.data[l].length&&this.roadMapHasRight(e,l)&&(this.roadMapHasLeft(e+1,l)&&this.checkTaxiPaths(b,e+1,l))&&(m={

},m.xCoord=e+1,m.yCoord=l,c.push(m))
}
}
}return c
},reconstructPath:function(b){
var c=[];
for(c.push(b);
b.cameFrom;
)b=b.cameFrom,c.push(b);
return c.reverse()
},roadMapHasUp:function(b,c){
var d;
for(d=0;
d<ig.game.backgroundMaps.length;
d++){
var f=ig.game.backgroundMaps[d];

if("road"==f.name&&(1==f.data[c][b]||3==f.data[c][b]||4==f.data[c][b]||5==f.data[c][b]||6==f.data[c][b]||10==f.data[c][b]||11==f.data[c][b]||15==f.data[c][b]))return!0
}return!1
},roadMapHasDown:function(b,c){
var d;
for(d=0;
d<ig.game.backgroundMaps.length;
d++){
var f=ig.game.backgroundMaps[d];
if("road"==f.name&&(1==f.data[c][b]||3==f.data[c][b]||4==f.data[c][b]||5==f.data[c][b]||7==f.data[c][b]||8==f.data[c][b]||9==f.data[c][b]||14==f.data[c][b]))return!0
}return!1
},roadMapHasLeft:function(b,c){
var d;

for(d=0;
d<ig.game.backgroundMaps.length;
d++){
var f=ig.game.backgroundMaps[d];
if("road"==f.name&&(1==f.data[c][b]||2==f.data[c][b]||4==f.data[c][b]||6==f.data[c][b]||7==f.data[c][b]||9==f.data[c][b]||11==f.data[c][b]||13==f.data[c][b]))return!0
}return!1
},roadMapHasRight:function(b,c){
var d;
for(d=0;
d<ig.game.backgroundMaps.length;
d++){
var f=ig.game.backgroundMaps[d];
if("road"==f.name&&(1==f.data[c][b]||2==f.data[c][b]||5==f.data[c][b]||6==f.data[c][b]||7==f.data[c][b]||8==f.data[c][b]||10==f.data[c][b]||
12==f.data[c][b]))return!0
}return!1
},checkTaxiPaths:function(b,c,d){
var f=!1,e=!1,l=!1,m=!1;
b.yCoord<d?f=!0:b.yCoord>d&&(e=!0);
b.xCoord<c?l=!0:b.xCoord>c&&(m=!0);
for(var n=0;
n<this.control.taxis.length;
n++){
var j=this.control.taxis[n];
if(j.path&&0<j.path.length)if(1==j.path.length){
if(j.path[0].xCoord==c&&j.path[0].yCoord==d)return!1
}else{
if(j.path[j.path.length-1].xCoord==c&&j.path[j.path.length-1].yCoord==d)return!1;
for(var p=j.path.length-2;
0<p;
p--){
var q=j.path[p];
if(q.xCoord==c&&q.yCoord==d){
var r=
j.path[p+1],s=j.path[p-1];
if(b.xCoord==r.xCoord&&b.yCoord==r.yCoord||b.xCoord==s.xCoord&&b.yCoord==s.yCoord)return!1;
q=r.xCoord-s.xCoord;
r=r.yCoord-s.yCoord;
if((l||m)&&0==r||(f||e)&&0==q)return!1
}
}if(j.path[0].xCoord==c&&j.path[0].yCoord==d&&(r=j.path[1],b.xCoord==r.xCoord&&b.yCoord==r.yCoord))return!1
}
}return!0
},aabbCheck:function(b,c){
return b.x+b.w>c.x&&b.x<c.x+c.w&&b.y+b.h>c.y&&b.y<c.y+c.h?!0:!1
},setGoal:function(b,c){
var d;
for(d=0;
d<ig.game.backgroundMaps.length;
d++){
var f=ig.game.backgroundMaps[d];

if("road"==f.name){
if(0==f.data[c][b])return!1;
break
}
}d={
xCoord:this.boardCoord.x,yCoord:this.boardCoord.y
};
f={
xCoord:b,yCoord:c
};
if(1<this.path.length&&f.xCoord==this.path[this.path.length-2].xCoord&&f.yCoord==this.path[this.path.length-2].yCoord)this.path.splice(this.path.length-1,1),this.trail.path=this.path;
else if(1<this.path.length&&(d.xCoord=this.path[this.path.length-1].xCoord,d.yCoord=this.path[this.path.length-1].yCoord,d.cameFrom=null),(d=this.aStarSearch(d,f))&&1<d.length)1<this.path.length?
(d.splice(0,1),d[0].cameFrom=this.path[this.path.length-1],this.path=this.path.concat(d)):(this.path=d,1<this.path.length&&(this.path[1].xCoord<this.path[0].xCoord?this.taxiDirection=0:this.path[1].xCoord>this.path[0].xCoord?this.taxiDirection=1:this.path[1].yCoord<this.path[0].yCoord?this.taxiDirection=2:this.path[1].yCoord>this.path[0].yCoord&&(this.taxiDirection=3))),this.trail.path=this.path
},moveTaxi:function(b){
if(0==this.path.length||this.pathProgress>=this.path.length)return!1;
var c=this.path[this.pathProgress];

if(!c)return!1;
var d=(this.pos.y-this.control.boardOffset.y)/this.tileSize;
if((this.pos.x-this.control.boardOffset.x)/this.tileSize==c.xCoord&&d==c.yCoord&&(this.pathProgress+=1,this.pathProgress>=this.path.length))return!1;
var c=this.path[this.pathProgress],d=this.control.boardOffset.x+c.xCoord*this.tileSize,c=this.control.boardOffset.y+c.yCoord*this.tileSize,f,e;
f=d-this.pos.x;
e=c-this.pos.y;
var l=Math.sqrt(f*f+e*e);
0>f?this.taxiDirection=0:0<f?this.taxiDirection=1:0>e?this.taxiDirection=2:0<e&&
(this.taxiDirection=3);
b<l?this.setScreenPos(this.pos.x+f/l*b,this.pos.y+e/l*b):(this.setScreenPos(d,c),this.pathProgress+=1,this.pathProgress<this.path.length&&this.moveTaxi(b-l));
return!0
},taxiStopped:function(){
for(var b=ig.game.getEntitiesByType("EntityGameTaxi"),c=0;
c<b.length;
c++)if(b[c].isMoving)return;
ig.soundHandler.stopSpecificSound(ig.soundHandler.SOUNDID.bike)
},resetTaxi:function(){
this.pathProgress=0;
this.setScreenPos(this.control.boardOffset.x+this.boardCoord.x*this.tileSize,this.control.boardOffset.y+
this.boardCoord.y*this.tileSize);
this.crashed=!1;
this.taxiAnim.angle=0;
1<this.path.length&&(this.path[1].xCoord<this.path[0].xCoord?this.taxiDirection=0:this.path[1].xCoord>this.path[0].xCoord?this.taxiDirection=1:this.path[1].yCoord<this.path[0].yCoord?this.taxiDirection=2:this.path[1].yCoord>this.path[0].yCoord&&(this.taxiDirection=3));
this.tags=[];
this.customers=[]
},checkCollisions:function(){
var b={

};
b.x=this.pos.x+12;
b.y=this.pos.y+12;
b.w=this.size.x-24;
b.h=this.size.y-24;
for(var c=0;
c<this.control.taxis.length;
c++){
var d=
this.control.taxis[c];
if(d!=this){
var f={

};
f.x=d.pos.x+12;
f.y=d.pos.y+12;
f.w=d.size.x-24;
f.h=d.size.y-24;
this.aabbCheck(b,f)&&(this.crashed=d.crashed=!0,this.control.taxiCrashed())
}
}for(c=0;
c<this.control.customers.length;
c++)if(d=this.control.customers[c],!d.collected&&(f={

},f.x=d.pos.x+10,f.y=d.pos.y+10,f.w=20,f.h=20,this.aabbCheck(b,f))){
this.control.customerCollected(c,this);
break
}for(c=0;
c<this.control.destinations.length;
c++)if(d=this.control.destinations[c],!d.delivered&&(f={

},f.x=d.pos.x+
10,f.y=d.pos.y+10,f.w=20,f.h=20,this.aabbCheck(b,f))){
this.control.customerDelivered(c,this);
break
}
},addTag:function(b){
this.tags.push(b)
},addCustomer:function(b){
this.customers.push(b)
}
})
});
ig.baked=!0;

ig.module("game.entities.game-customer").requires("impact.entity").defines(function(){
EntityGameCustomer=ig.Entity.extend({
zIndex:200,image:new ig.Image("media/graphics/game/tilesets/default/customer.png"),tagImage:new ig.Image("media/graphics/game/tilesets/default/tags.png"),customerId:0,tagId:0,boardCoord:{
x:0,y:0
},size:{
x:0,y:0
},drawOffset:{
x:-6,y:6
},collected:!1,ui:null,pointer:null,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.parent();
this.control=ig.game.getEntitiesByType(EntityGameControl)[0]
},
setId:function(b){
this.tagId=b-1
},setCustomerId:function(b){
this.customerId=b-1
},setPos:function(b,c,d){
this.tileSize=d;
this.boardCoord.x=b;
this.boardCoord.y=c;
this.pos.x=this.control.boardOffset.x+this.boardCoord.x*this.tileSize;
this.pos.y=this.control.boardOffset.y+this.boardCoord.y*this.tileSize;
this.zIndex=10*c+206
},update:function(){
this.parent()
},draw:function(){
if(!this.collected){
this.parent();
var b,c,d;
b=this.customerId*this.tileSize;
d=c=this.tileSize;
this.image.draw(this.pos.x+this.drawOffset.x,
this.pos.y+this.drawOffset.y,b,0,c,d);
b=this.tagId*this.tileSize;
d=c=this.tileSize;
this.tagImage.draw(this.pos.x+this.drawOffset.x,this.pos.y+this.drawOffset.y,b,0,c,d)
}
},resetCustomer:function(){
this.collected=!1
}
})
});
ig.baked=!0;

ig.module("game.entities.game-destination").requires("impact.entity").defines(function(){
EntityGameDestination=ig.Entity.extend({
zIndex:200,tagImage:new ig.Image("media/graphics/game/tilesets/default/tags.png"),custImage:new ig.Image("media/graphics/game/tilesets/default/customer.png"),heartImage:new ig.Image("media/graphics/game/ingameui/bubbles/heart.png"),tagId:0,boardCoord:{
x:0,y:0
},size:{
x:0,y:0
},delivered:!1,deliveredDone:!1,deliveredDuration:1.5,drawOffset:0,bobDirection:-1,customerId:0,customerOffset:{
x:0,
y:0
},customerAlpha:0,heartAlpha:0,deliveredTime:0,soundPlayed:!1,ui:null,pointer:null,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.parent();
this.control=ig.game.getEntitiesByType(EntityGameControl)[0]
},setId:function(b){
this.tagId=b-1
},setPos:function(b,c,d){
this.tileSize=d;
this.boardCoord.x=b;
this.boardCoord.y=c;
this.pos.x=this.control.boardOffset.x+this.boardCoord.x*this.tileSize;
this.pos.y=this.control.boardOffset.y+this.boardCoord.y*this.tileSize;
this.zIndex=10*c+207
},resetBob:function(){
this.drawOffset=
0;
this.bobDirection=-1
},update:function(){
this.parent();
if(this.delivered){
if(!this.deliveredDone){
var b=ig.system.clock.delta()-this.deliveredTime;
b>this.deliveredDuration?this.deliveredDone=!0:(this.customerAlpha=0.25>b?b/0.25:1,0.5>b&&(this.customerOffset.y=-30*(b/0.5)),0.4<b&&0.5>=b?(this.heartAlpha=(b-0.4)/0.1,this.soundPlayed||(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.yipee),this.soundPlayed=!0)):0.5<b?this.heartAlpha=1:0.4>b&&(this.heartAlpha=0),1.25<b&&(b=(b-1.25)/0.25,this.customerAlpha=
1-b,this.heartAlpha=1-b))
}
}else this.drawOffset+=30*this.bobDirection*ig.system.tick,-10>this.drawOffset?(this.bobDirection=1,this.drawOffset=-10+this.drawOffset+10):0<this.drawOffset&&(this.bobDirection=-1,this.drawOffset=-this.drawOffset)
},draw:function(){
var b,c,d,f;
this.parent();
this.delivered?this.deliveredDone||(b=this.customerId*this.tileSize,f=d=this.tileSize,ig.system.context.globalAlpha=this.customerAlpha,this.custImage.draw(this.pos.x+this.customerOffset.x,this.pos.y+this.customerOffset.y,
b,0,d,f),ig.system.context.globalAlpha=1,ig.system.context.globalAlpha=this.heartAlpha,this.heartImage.draw(this.pos.x+this.customerOffset.x+15,this.pos.y+this.customerOffset.y-30),ig.system.context.globalAlpha=1):(b=this.tagId*this.tileSize,f=d=c=this.tileSize,this.tagImage.draw(this.pos.x,this.pos.y+this.drawOffset,b,c,d,f))
},resetDestination:function(){
this.soundPlayed=this.deliveredDone=this.delivered=!1;
this.resetBob()
},startDeliveryAnimation:function(){
this.deliveredTime=ig.system.clock.delta();

this.soundPlayed=this.deliveredDone=!1
}
})
});
ig.baked=!0;

ig.module("game.entities.game-control").requires("impact.entity","game.entities.game-ui","game.entities.game-building","game.entities.game-taxi","game.entities.game-customer","game.entities.game-destination").defines(function(){
EntityGameControl=ig.Entity.extend({
zIndex:100,cloud1Image:new ig.Image("media/graphics/game/ingameui/cloud1.png"),cloud2Image:new ig.Image("media/graphics/game/ingameui/cloud2.png"),cloud3Image:new ig.Image("media/graphics/game/ingameui/cloud3.png"),cloud1Pos:{
x:208,y:0
},
cloud2Pos:{
x:338,y:39
},cloud3Pos:{
x:42,y:24
},gameTime:0,gamePaused:!1,gameEnded:!1,gameWon:!1,gamePlaying:!1,gamePlayFast:!1,gameFailed:!1,tutorialMode:!1,ui:null,pointer:null,player:null,terrainBottom:[],terrainTileSize:40,terrainImage:null,buildings:[],buildingMap:[{
id:10,x:0,y:0,w:40,h:80
},{
id:20,x:40,y:0,w:80,h:120
},{
id:22,x:120,y:0,w:40,h:120
},{
id:23,x:160,y:0,w:40,h:120
},{
id:24,x:200,y:0,w:80,h:120
},{
id:17,x:280,y:0,w:40,h:80
},{
id:18,x:320,y:0,w:40,h:80
},{
id:19,x:0,y:80,w:40,h:40
},{
id:28,x:0,
y:120,w:40,h:40
},{
id:38,x:40,y:120,w:80,h:80
},{
id:40,x:120,y:120,w:80,h:80
},{
id:51,x:200,y:120,w:120,h:120
},{
id:37,x:0,y:160,w:40,h:40
},{
id:55,x:0,y:200,w:120,h:80
},{
id:76,x:120,y:200,w:80,h:160
},{
id:78,x:200,y:240,w:120,h:120
},{
id:73,x:0,y:280,w:80,h:80
},{
id:75,x:80,y:280,w:40,h:80
}],taxis:[],activatedTaxi:null,tapDragged:!1,taxiClicked:!1,tapTime:0,customers:[],destinations:[],numHints:2,hints:[],boardOffset:{
x:0,y:0
},init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.ui=ig.game.spawnEntity(EntityGameUi,
0,0),ig.game.sortEntitiesDeferred())
},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.ui&&this.ui.ready();
this.setTerrainBottom();
this.spawnLevelEntities();
this.ui.showSign()
},draw:function(){
if(!ig.global.wm){
var b;
for(b=0;
b<ig.game.backgroundMaps.length;
b++){
var c=ig.game.backgroundMaps[b];
if(c.foreground)break;
if("bg"==c.name)c.setScreenPos(ig.game.screen.x,ig.game.screen.y),c.draw();
else if("terrain"==c.name||"road"==c.name)c.setScreenPos(-this.boardOffset.x+ig.game.screen.x,
-this.boardOffset.y+ig.game.screen.y),c.draw()
}if(null!=this.terrainImage)for(b=0;
b<this.terrainBottom.length;
b++)this.terrainImage.draw(this.boardOffset.x+this.terrainBottom[b].x,this.boardOffset.y+this.terrainBottom[b].y+this.terrainTileSize,this.terrainBottom[b].id*this.terrainTileSize,this.terrainTileSize,this.terrainTileSize,this.terrainImage.height-this.terrainTileSize);
this.cloud1Image.draw(this.cloud1Pos.x,this.cloud1Pos.y);
this.cloud2Image.draw(this.cloud2Pos.x,this.cloud2Pos.y);
this.cloud3Image.draw(this.cloud3Pos.x,
this.cloud3Pos.y);
this.parent()
}
},update:function(){
this.parent();
!this.gamePaused&&!this.gameEnded&&!this.tutorialMode&&(this.gameTime+=ig.system.tick,this.gamePlaying||this.checkInputs(),this.checkEndgameConditions())
},pause:function(){
this.pauseGame()
},unpause:function(){
this.unpauseGame()
},togglePauseGame:function(){
this.gamePaused?this.unpauseGame():this.pauseGame()
},pauseGame:function(){
!this.gameEnded&&!this.gamePaused&&(this.gamePaused=!0)
},unpauseGame:function(){
!this.gameEnded&&this.gamePaused&&
(this.gamePaused=!1)
},endGame:function(){
this.gameEnded||(this.gameEnded=!0)
},playGame:function(){
this.gamePlaying=!0;
this.gameFailed=this.gamePlayFast=!1;
this.activatedTaxi=null
},playGameFast:function(){
this.gamePlayFast=this.gamePlaying=!0;
this.gameFailed=!1;
this.activatedTaxi=null
},stopGame:function(){
this.gameEnded=this.gameFailed=this.gamePlayFast=this.gamePlaying=!1;
for(var b=0;
b<this.taxis.length;
b++)this.taxis[b].resetTaxi();
for(b=0;
b<this.customers.length;
b++)this.customers[b].resetCustomer();

for(b=0;
b<this.destinations.length;
b++)this.destinations[b].resetDestination()
},taxiCrashed:function(){
this.gameFailed=!0;
this.ui.showGameFailed();
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.boom)
},customerCollected:function(b,c){
if(!(0>b||b>=this.customers.length)){
var d=this.customers[b];
c.taxiType==d.tagId?(c.addTag(d.tagId),c.addCustomer(d.customerId),d.collected=!0,ig.soundHandler.playSound(ig.soundHandler.SOUNDID.blop2)):(this.gameFailed=!0,this.ui.showGameFailed())
}
},customerDelivered:function(b,
c){
if(!(0>b||b>=this.destinations.length)){
var d=this.destinations[b],f=!1;
0<c.tags.length&&c.tags[c.tags.length-1]==d.tagId&&(f=!0);
f?(d.delivered=!0,c.tags.splice(c.tags.length-1,1),d.customerId=c.customers[c.customers.length-1],c.customers.splice(c.customers.length-1,1),d.startDeliveryAnimation(),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.blop)):(this.gameFailed=!0,this.ui.showGameFailed())
}
},aabbCheck:function(b,c){
return b.x+b.w>c.x&&b.x<c.x+c.w&&b.y+b.h>c.y&&b.y<c.y+c.h?!0:!1
},checkEndgameConditions:function(){
if(!this.gameEnded&&
!this.gameFailed&&this.gamePlaying){
for(var b=!0,c=0;
c<this.destinations.length;
c++)if(!this.destinations[c].deliveredDone){
b=!1;
break
}b&&(ig.game.selectedCity<ig.game.levelStatus.length&&ig.game.selectedLevel<ig.game.levelStatus[ig.game.selectedCity].length&&(ig.game.levelStatus[ig.game.selectedCity][ig.game.selectedLevel]=2,b=ig.game.selectedLevel+1,b<ig.game.levelStatus[ig.game.selectedCity].length?2!=ig.game.levelStatus[ig.game.selectedCity][b]&&(ig.game.levelStatus[ig.game.selectedCity][b]=1):
(c=ig.game.selectedCity+1,b=0,c<ig.game.levelStatus.length&&b<ig.game.levelStatus[c].length&&2!=ig.game.levelStatus[c][b]&&(ig.game.levelStatus[c][b]=1)),ig.game.savePlayerStats()),this.gameEnded=this.gameWon=!0,this.ui.showGameWon())
}
},setTerrainBottom:function(){
this.terrainBottom=[];
var b;
for(b=0;
b<ig.game.backgroundMaps.length;
b++){
var c=ig.game.backgroundMaps[b];
if("terrain"==c.name){
this.terrainImage=c.tiles;
this.terrainTileSize=c.tilesize;
for(b=0;
b<c.data.length;
b++)for(var d=0;
d<c.data[b].length;
d++){
var f=
c.data[b][d];
if(0<f&&7>=f){
var e={

};
e.x=d*c.tilesize;
e.y=b*c.tilesize;
e.id=f-1;
this.terrainBottom.push(e)
}
}break
}
}
},spawnLevelEntities:function(){
this.boardOffset.x=0;
var b=15,c=0,d=11,f=0,e;
for(e=0;
e<ig.game.backgroundMaps.length;
e++){
var l=ig.game.backgroundMaps[e];
if("terrain"==l.name){
for(var m=0;
m<l.data.length;
m++)for(var n=0;
n<l.data[m].length;
n++){
var j=l.data[m][n];
0<j&&(n<d&&(d=n),m<b&&(b=m),n>f&&(f=n),m>c&&(c=m))
}break
}
}f>=d&&(this.boardOffset.x=40*((11-(f-d))/2)-40*d);
for(e=0;
e<ig.game.backgroundMaps.length;
e++)if(l=
ig.game.backgroundMaps[e],"buildings"==l.name){
for(m=0;
m<l.data.length;
m++)for(n=0;
n<l.data[m].length;
n++)j=l.data[m][n],0<j&&this.identifyAndSpawnBuilding(j,n,m);
break
}for(e=0;
e<ig.game.backgroundMaps.length;
e++)if(l=ig.game.backgroundMaps[e],"taxis"==l.name){
for(m=0;
m<l.data.length;
m++)for(n=0;
n<l.data[m].length;
n++)j=l.data[m][n],0<j&&(e=ig.game.spawnEntity(EntityGameTaxi,0,0),e.ready(),e.setId(j),e.setPos(n,m,this.terrainTileSize),ig.game.sortEntitiesDeferred(),this.taxis.push(e));
break
}for(e=
0;
e<ig.game.backgroundMaps.length;
e++)if(l=ig.game.backgroundMaps[e],"tags"==l.name){
for(m=0;
m<l.data.length;
m++)for(n=0;
n<l.data[m].length;
n++)j=l.data[m][n],0<j&&this.identifyAndSpawnTags(j,n,m);
break
}b=[];
for(e=0;
e<ig.game.backgroundMaps.length;
e++)if(l=ig.game.backgroundMaps[e],"hints1"==l.name)for(m=0;
m<l.data.length;
m++)for(n=0;
n<l.data[m].length;
n++)j=l.data[m][n],10<=j&&13>=j&&(j=this.reconstructHint(l.name,n,m))&&b.push(j);
0<b.length&&this.hints.push(b);
b=[];
for(e=0;
e<ig.game.backgroundMaps.length;
e++)if(l=
ig.game.backgroundMaps[e],"hints2"==l.name)for(m=0;
m<l.data.length;
m++)for(n=0;
n<l.data[m].length;
n++)j=l.data[m][n],10<=j&&13>=j&&(j=this.reconstructHint(l.name,n,m))&&b.push(j);
0<b.length&&this.hints.push(b)
},identifyAndSpawnBuilding:function(b,c,d){
for(var f=0;
f<this.buildingMap.length;
f++)if(this.buildingMap[f].id==b){
var e=ig.game.spawnEntity(EntityGameBuilding,0,0);
e.ready();
e.setId(b);
e.setPos(c,d,this.terrainTileSize);
ig.game.sortEntitiesDeferred();
this.buildings.push(e)
}
},identifyAndSpawnTags:function(b,
c,d){
if(1<=b&&3>=b){
var f=1;
for(mapIndex=0;
mapIndex<ig.game.backgroundMaps.length;
mapIndex++){
var e=ig.game.backgroundMaps[mapIndex];
if("customers"==e.name){
f=e.data[d][c];
break
}
}e=ig.game.spawnEntity(EntityGameCustomer,0,0);
e.ready();
e.setId(b);
e.setCustomerId(f);
e.setPos(c,d,this.terrainTileSize);
ig.game.sortEntitiesDeferred();
this.customers.push(e)
}else 4<=b&&6>=b&&(4<=b&&6>=b&&(b-=3),e=ig.game.spawnEntity(EntityGameDestination,0,0),e.ready(),e.setId(b),e.setPos(c,d,this.terrainTileSize),ig.game.sortEntitiesDeferred(),
this.destinations.push(e))
},reconstructHint:function(b,c,d){
var f=null;
for(mapIndex=0;
mapIndex<ig.game.backgroundMaps.length;
mapIndex++){
var e=ig.game.backgroundMaps[mapIndex];
if(e.name==b){
var l=e.data[d][c];
if(0==l)return null;
var f=[],m=null;
switch(l){
case 10:m=2;
break;
case 11:m=3;
break;
case 12:m=0;
break;
case 13:m=1
}if(null==m)return null;
for(f.push({
xCoord:c,yCoord:d
});
){
switch(m){
case 0:c+=1;
break;
case 1:c-=1;
break;
case 2:d-=1;
break;
case 3:d+=1
}if(0>d)break;
if(0>c)break;
if(d>=e.data.length)break;

if(c>=e.data[d].length)break;
l=e.data[d][c];
if(0==l)break;
var n=!0;
if(0==m)switch(l){
case 1:break;
case 2:m=3;
break;
case 3:m=2;
break;
case 7:break;
case 8:m=2;
break;
case 9:m=3;
break;
default:n=!1
}else if(1==m)switch(l){
case 1:break;
case 5:m=2;
break;
case 6:m=3;
break;
case 7:break;
case 8:m=3;
break;
case 9:m=2;
break;
default:n=!1
}else if(2==m)switch(l){
case 4:break;
case 2:m=1;
break;
case 6:m=0;
break;
case 7:break;
case 8:m=0;
break;
case 9:m=1;
break;
default:n=!1
}else if(3==m)switch(l){
case 4:break;
case 3:m=1;
break;

case 5:m=0;
break;
case 7:break;
case 8:m=1;
break;
case 9:m=0;
break;
default:n=!1
}n&&f.push({
xCoord:c,yCoord:d
})
}
}
}return f.reverse()
},checkInputs:function(){
if(ig.input.pressed("click")){
this.tapDragged=!0;
this.taxiClicked=!1;
this.tapTime=this.gameTime;
this.pointer.refreshPos();
var b={

};
b.x=this.pointer.pos.x;
b.y=this.pointer.pos.y;
b.w=this.pointer.size.x;
b.h=this.pointer.size.y;
for(var c=0;
c<this.taxis.length;
c++){
var d=this.taxis[c],f={

};
f.x=this.boardOffset.x+40*d.boardCoord.x+5;
f.y=this.boardOffset.y+
40*d.boardCoord.y+5;
f.w=30;
f.h=30;
if(this.aabbCheck(b,f)){
d==this.activatedTaxi?(this.activatedTaxi.path=[],this.activatedTaxi.trail.path=[]):this.activatedTaxi=d;
this.taxiClicked=!0;
break
}
}for(c=0;
c<this.taxis.length;
c++)if(d=this.taxis[c],f={

},f.x=this.boardOffset.x+40*d.boardCoord.x,f.y=this.boardOffset.y+40*d.boardCoord.y,1<d.path.length&&(f.x=this.boardOffset.x+40*d.path[d.path.length-1].xCoord,f.y=this.boardOffset.y+40*d.path[d.path.length-1].yCoord),f.w=40,f.h=40,this.aabbCheck(b,f)){
this.activatedTaxi=
d;
this.taxiClicked=!0;
b=Math.floor((-this.boardOffset.x+this.pointer.pos.x+this.pointer.size.x/2)/40);
c=Math.floor((-this.boardOffset.y+this.pointer.pos.y+this.pointer.size.y/2)/40);
this.activatedTaxi.setGoal(b,c);
break
}
}ig.input.released("click")&&(this.tapDragged=!1,1>this.gameTime-this.tapTime&&!this.taxiClicked&&(this.activatedTaxi=null,this.taxiClicked=!1));
if(ig.input.state("click")&&this.tapDragged)if(this.pointer.refreshPos(),b={

},b.x=this.pointer.pos.x,b.y=this.pointer.pos.y,b.w=this.pointer.size.x,
b.h=this.pointer.size.y,this.activatedTaxi)b=Math.floor((-this.boardOffset.x+this.pointer.pos.x+this.pointer.size.x/2)/40),c=Math.floor((-this.boardOffset.y+this.pointer.pos.y+this.pointer.size.y/2)/40),this.activatedTaxi.setGoal(b,c);
else for(c=0;
c<this.taxis.length;
c++)if(d=this.taxis[c],f={

},f.x=this.boardOffset.x+40*d.boardCoord.x,f.y=this.boardOffset.y+40*d.boardCoord.y,1<d.path.length&&(f.x=40*d.path[d.path.length-1].xCoord,f.y=40*d.path[d.path.length-1].yCoord),f.w=40,f.h=40,this.aabbCheck(b,
f)){
this.activatedTaxi=d;
this.taxiClicked=!0;
b=Math.floor((-this.boardOffset.x+this.pointer.pos.x+this.pointer.size.x/2)/40);
c=Math.floor((-this.boardOffset.y+this.pointer.pos.y+this.pointer.size.y/2)/40);
this.activatedTaxi.setGoal(b,c);
break
}
},giveHint:function(){
this.stopGame();
if(0!=this.numHints){
for(var b=0;
b<this.taxis.length;
b++)this.taxis[b].path=[],this.taxis[b].trail.path=[];
var c=0;
if(!(this.hints.length<=c)){
for(var d=0;
d<this.hints[c].length;
d++){
for(var f=null,e=this.hints[c][d],l=e[0].xCoord,
m=e[0].yCoord,b=0;
b<this.taxis.length;
b++)if(this.taxis[b].boardCoord.x==l&&this.taxis[b].boardCoord.y==m){
f=this.taxis[b];
break
}f&&(f.path=e,f.trail.path=e)
}if(1==this.numHints){
var n=e,c=1;
if(2>this.hints.length)return;
for(d=0;
d<this.hints[c].length;
d++){
f=null;
e=this.hints[c][d];
l=e[0].xCoord;
m=e[0].yCoord;
for(b=0;
b<this.taxis.length;
b++)if(this.taxis[b].boardCoord.x==l&&this.taxis[b].boardCoord.y==m){
f=this.taxis[b];
break
}if(f)f.path=e,f.trail.path=e;
else for(var j=0;
j<this.hints[0].length;
j++)if(n=
this.hints[0][j],n[n.length-1].xCoord==l&&n[n.length-1].yCoord==m){
for(var p=[],b=0;
b<n.length;
b++)p.push(n[b]);
for(b=1;
b<e.length;
b++)p.push(e[b]);
f=null;
for(b=0;
b<this.taxis.length;
b++)if(this.taxis[b].boardCoord.x==n[0].xCoord&&this.taxis[b].boardCoord.y==n[0].yCoord){
f=this.taxis[b];
break
}f&&(f.path=p,f.trail.path=p)
}
}
}this.numHints-=1
}
}
}
})
});
ig.baked=!0;

ig.module("game.levels.game").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
LevelGame={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
},{
name:"terrain",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/terrain.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,9,10,10,10,10,10,10,11,0,0],[0,0,12,13,13,13,13,13,13,14,0,0],[0,0,12,13,13,13,13,13,13,14,0,0],[0,0,12,13,13,13,13,13,13,14,0,0],[0,0,12,13,13,13,13,13,13,14,0,0],[0,0,12,13,13,13,13,13,13,14,0,0],[0,0,2,3,3,3,3,3,3,4,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"road",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/road.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,8,9,0,12,7,9,0,0,0],[0,0,0,3,5,7,2,4,15,0,0,0],[0,0,0,3,5,1,2,4,0,0,0,
0],[0,0,0,3,5,6,2,4,14,0,0,0],[0,0,0,10,11,0,0,10,11,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"buildings",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/buildings.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,
0,0,0,0,31,32,0,0,0,0],[0,0,0,0,0,0,40,41,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,37,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"customers",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/customer.png",repeat:!1,preRender:!1,distance:"1",
tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,1,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"tags",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/tags.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,1,0,0,4,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"taxis",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/taxis.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,9,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,33,0,0,0],[0,0,0,0,0,0,0,0,0,
0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints1",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,6,2,0,
12,2,0,0,0,0],[0,0,0,4,5,2,0,4,0,0,0,0],[0,0,0,4,6,7,1,3,0,0,0,0],[0,0,0,0,5,3,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints2",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,
0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,12,2,4,0,0,0],[0,0,0,0,0,0,0,5,3,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
LevelGameResources=[new ig.Image("media/graphics/game/bg.jpg"),new ig.Image("media/graphics/game/tilesets/default/terrain.png"),
new ig.Image("media/graphics/game/tilesets/default/road.png"),new ig.Image("media/graphics/game/tilesets/default/buildings.png"),new ig.Image("media/graphics/game/tilesets/default/customer.png"),new ig.Image("media/graphics/game/tilesets/default/tags.png"),new ig.Image("media/graphics/game/tilesets/default/taxis.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png")]
});
ig.baked=!0;

ig.module("game.levels.0101").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
Level0101={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
},{
name:"terrain",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/terrain.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,9,10,10,10,10,10,10,10,10,11,0],[0,12,13,13,13,13,13,13,13,13,14,0],[0,2,3,3,3,3,3,3,3,3,4,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"road",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/road.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,12,2,2,2,2,2,2,2,2,13,0],[0,0,0,0,0,0,0,0,0,0,0,
0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"buildings",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/buildings.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,
0,0,0,0,0,0,0,0],[0,0,9,0,0,0,0,0,0,0,1,0],[0,0,18,0,0,0,0,37,0,0,10,0],[0,0,0,8,0,29,30,0,0,0,0,0],[0,0,0,17,0,38,39,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"customers",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/customer.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,
data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,2,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"tags",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/tags.png",
repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,1,0,0,0,0,4,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"taxis",width:12,
height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/taxis.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,5,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,
0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints1",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,
0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints2",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,
0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level0101Resources=[new ig.Image("media/graphics/game/bg.jpg"),new ig.Image("media/graphics/game/tilesets/default/terrain.png"),new ig.Image("media/graphics/game/tilesets/default/road.png"),new ig.Image("media/graphics/game/tilesets/default/buildings.png"),
new ig.Image("media/graphics/game/tilesets/default/customer.png"),new ig.Image("media/graphics/game/tilesets/default/tags.png"),new ig.Image("media/graphics/game/tilesets/default/taxis.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png")]
});
ig.baked=!0;

ig.module("game.levels.0102").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
Level0102={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
},{
name:"terrain",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/terrain.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,9,10,10,10,10,10,10,11,0,0],[0,9,13,13,13,13,13,13,13,13,11,0],[0,12,13,13,13,13,13,13,13,13,14,0],[0,12,13,13,13,13,13,13,13,13,14,0],[0,12,13,13,13,13,13,13,13,13,14,0],[0,12,13,13,13,13,13,13,13,13,14,0],[0,12,13,13,13,13,13,13,13,13,14,0],[0,2,13,
13,13,13,13,13,13,13,4,0],[0,0,2,3,3,3,3,3,3,4,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"road",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/road.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,8,2,9,0,0,8,2,9,0,0],[0,0,3,0,3,0,0,3,0,3,0,
0],[0,0,3,0,10,13,0,3,0,3,0,0],[0,0,3,0,0,0,0,3,0,3,0,0],[0,0,10,2,2,2,2,11,0,3,0,0],[0,0,0,0,0,0,0,0,0,3,0,0],[0,0,12,2,2,2,2,2,2,11,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"buildings",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/buildings.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,
0,60,0,62,0,0,72,72,72,0,0],[0,0,69,70,71,0,0,72,13,72,0,0],[0,0,78,79,80,0,0,7,22,57,72,0],[0,0,0,0,0,1,0,0,9,0,72,0],[0,0,0,0,0,10,0,0,18,0,72,0],[0,13,0,72,72,0,72,0,72,0,72,0],[0,22,0,72,72,72,72,0,72,72,72,0],[0,0,0,8,0,8,0,8,61,0,0,0],[0,0,0,17,0,17,0,17,61,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"customers",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/customer.png",
repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,2,0,4,0,6,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"tags",width:12,
height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/tags.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,5,0,0,0,0,5,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,5,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,2,0,2,0,2,0,0,0],[0,0,0,0,0,0,0,0,0,0,
0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"taxis",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/taxis.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,
0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,21,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints1",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,
0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,12,2,0,0],[0,0,0,0,0,0,0,0,0,4,0,0],[0,0,0,0,0,0,0,0,0,4,0,0],[0,0,0,0,0,0,0,0,0,4,0,0],[0,0,0,0,0,0,0,0,0,4,0,0],[0,0,0,0,0,0,0,0,0,4,0,0],[0,0,1,1,1,1,1,1,1,3,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints2",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,6,1,2,0,0,6,1,0,0,0],[0,0,4,0,4,0,0,4,0,0,0,0],[0,0,4,0,5,13,0,4,0,0,0,0],[0,0,4,0,0,0,0,4,0,0,0,0],[0,0,5,1,1,1,1,3,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level0102Resources=[new ig.Image("media/graphics/game/bg.jpg"),new ig.Image("media/graphics/game/tilesets/default/terrain.png"),
new ig.Image("media/graphics/game/tilesets/default/road.png"),new ig.Image("media/graphics/game/tilesets/default/buildings.png"),new ig.Image("media/graphics/game/tilesets/default/customer.png"),new ig.Image("media/graphics/game/tilesets/default/tags.png"),new ig.Image("media/graphics/game/tilesets/default/taxis.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png")]
});
ig.baked=!0;

ig.module("game.levels.0103").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
Level0103={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
},{
name:"terrain",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/terrain.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,9,10,10,10,10,10,11,0,0,0],[0,0,13,13,13,13,13,13,13,11,0,0],[0,0,13,13,13,13,13,13,13,13,0,0],[0,0,13,13,13,13,13,13,13,13,0,0],[0,0,13,13,13,13,13,13,13,13,0,0],[0,0,13,13,13,13,13,13,13,13,0,0],[0,0,13,13,13,13,13,13,13,13,0,0],[0,0,12,13,13,13,13,
13,13,13,0,0],[0,0,2,10,10,10,10,10,10,14,0,0],[0,0,0,2,3,3,3,3,3,4,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"road",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/road.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,12,2,2,9,0,0,0,0,0],[0,0,0,0,0,0,3,0,0,0,0,0],
[0,0,0,8,2,2,1,2,9,0,0,0],[0,0,0,3,0,0,3,0,3,0,0,0],[0,0,0,3,0,0,3,0,3,0,0,0],[0,0,0,10,2,2,11,0,3,0,0,0],[0,0,0,0,0,0,0,0,3,0,0,0],[0,0,0,12,2,2,2,2,11,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"buildings",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/buildings.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,60,
61,62,0,0,0,0,0,0,0],[0,0,69,70,71,48,9,81,0,0,0,0],[0,0,78,79,80,6,18,60,61,62,0,0],[0,0,0,0,14,0,0,69,70,71,0,0],[0,0,8,6,23,81,0,78,79,80,0,0],[0,0,17,0,81,81,0,0,0,81,0,0],[0,0,4,0,81,1,0,81,0,81,0,0],[0,0,0,0,81,10,0,0,0,9,0,0],[0,0,0,0,0,0,29,30,0,18,0,0],[0,0,0,37,6,0,38,39,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"customers",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/customer.png",
repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,4,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"tags",width:12,
height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/tags.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,6,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,3,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,
0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"taxis",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/taxis.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,
0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,37,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints1",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,
0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,6,1,1,1,1,2,0,0,0],[0,0,0,4,0,0,0,0,4,0,0,0],[0,0,0,4,0,0,0,0,4,0,0,0],[0,0,0,10,0,0,0,0,4,0,0,0],[0,0,0,0,0,0,0,0,4,0,0,0],[0,0,0,1,1,1,1,1,3,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints2",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,12,1,1,2,0,0,0,0,0],[0,0,0,0,0,0,4,0,0,0,0,0],[0,0,0,0,0,0,4,0,0,0,0,0],[0,0,0,0,0,0,4,0,0,0,0,0],[0,0,0,0,0,0,4,0,0,0,0,0],[0,0,0,5,1,1,3,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level0103Resources=[new ig.Image("media/graphics/game/bg.jpg"),new ig.Image("media/graphics/game/tilesets/default/terrain.png"),
new ig.Image("media/graphics/game/tilesets/default/road.png"),new ig.Image("media/graphics/game/tilesets/default/buildings.png"),new ig.Image("media/graphics/game/tilesets/default/customer.png"),new ig.Image("media/graphics/game/tilesets/default/tags.png"),new ig.Image("media/graphics/game/tilesets/default/taxis.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png")]
});
ig.baked=!0;

ig.module("game.levels.0104").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
Level0104={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
},{
name:"terrain",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/terrain.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,9,10,10,10,10,11,0],[0,0,0,9,10,13,13,13,13,13,14,0],[0,0,0,12,13,13,13,13,13,13,4,0],[0,0,9,13,13,13,13,13,13,14,0,0],[0,0,12,13,13,13,13,13,13,14,0,0],[0,0,12,13,13,13,13,13,13,13,11,0],[0,0,12,13,13,13,13,13,13,13,14,0],[0,9,13,13,13,13,13,13,13,13,14,0],[0,12,13,13,13,
13,13,13,13,13,14,0],[0,2,13,13,13,13,13,13,13,13,4,0],[0,0,2,3,3,3,3,3,3,4,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"road",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/road.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,8,2,2,7,2,13,0,0],[0,0,0,0,3,0,0,3,0,
0,0,0],[0,0,0,0,3,0,0,3,0,0,0,0],[0,0,0,8,6,2,2,1,2,9,0,0],[0,0,0,3,0,0,0,3,0,3,0,0],[0,0,0,3,0,0,0,3,0,3,0,0],[0,12,2,6,2,2,2,1,2,11,0,0],[0,0,0,0,0,0,0,15,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"buildings",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/buildings.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,
0,0,0,0,60,61,62,0,0,0,0],[0,0,0,0,0,69,70,71,0,66,9,0],[0,0,0,0,0,78,79,80,0,75,18,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,8,0,4,4,0,0,0,0,0],[0,0,0,17,0,37,4,0,28,0,0,0],[0,0,0,0,60,61,62,0,0,0,8,0],[0,0,0,0,69,70,71,0,1,0,17,0],[0,0,0,0,78,79,80,0,10,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,9,0,0,0,0,0],[0,0,0,0,0,0,18,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"customers",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/customer.png",
repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,1,0,6,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"tags",width:12,
height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/tags.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,4,0,0,5,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,1,0,2,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,
0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"taxis",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/taxis.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,
0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,5,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,25,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints1",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,
0,0,0,0,0,0,0,0,0],[0,0,0,0,6,1,13,0,0,0,0,0],[0,0,0,0,4,0,0,0,0,0,0,0],[0,0,0,0,4,0,0,0,0,0,0,0],[0,0,0,0,5,1,1,2,0,0,0,0],[0,0,0,0,0,0,0,4,0,0,0,0],[0,0,0,0,0,0,0,4,0,0,0,0],[0,1,1,1,1,1,1,3,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints2",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,6,1,13,0,0],[0,0,0,0,0,0,0,4,0,0,0,0],[0,0,0,0,0,0,0,4,0,0,0,0],[0,0,0,0,0,0,0,5,1,2,0,0],[0,0,0,0,0,0,0,0,0,4,0,0],[0,0,0,0,0,0,0,0,0,4,0,0],[0,0,0,0,0,0,0,6,1,3,0,0],[0,0,0,0,0,0,0,4,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level0104Resources=[new ig.Image("media/graphics/game/bg.jpg"),new ig.Image("media/graphics/game/tilesets/default/terrain.png"),
new ig.Image("media/graphics/game/tilesets/default/road.png"),new ig.Image("media/graphics/game/tilesets/default/buildings.png"),new ig.Image("media/graphics/game/tilesets/default/customer.png"),new ig.Image("media/graphics/game/tilesets/default/tags.png"),new ig.Image("media/graphics/game/tilesets/default/taxis.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png")]
});
ig.baked=!0;

ig.module("game.levels.0105").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
Level0105={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
},{
name:"terrain",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/terrain.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,9,10,11,0,0,0,0,0,9,10,11],[0,12,13,14,0,0,0,0,0,12,13,14],[0,2,3,13,10,11,0,9,10,13,3,4],[0,0,0,12,13,14,0,12,13,14,0,0],[0,0,9,13,13,13,10,13,13,13,11,0],[0,0,12,13,13,13,13,13,13,13,14,0],[0,0,2,13,13,13,3,13,13,13,4,0],[0,0,0,12,13,14,0,12,13,14,0,0],[0,9,10,13,3,4,0,2,3,13,
10,11],[0,12,13,14,0,0,0,0,0,12,13,14],[0,2,3,4,0,0,0,0,0,2,3,4],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"road",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/road.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,8,2,9,0,0,0,0,0,8,2,9],[0,3,0,3,0,0,0,0,0,3,0,3],[0,10,2,1,2,9,0,8,2,1,2,11],[0,0,0,3,0,3,0,3,0,3,0,0],[0,0,8,
6,2,1,7,1,2,6,9,0],[0,0,3,0,0,5,1,4,0,0,3,0],[0,0,10,7,2,1,6,1,2,7,11,0],[0,0,0,3,0,3,0,3,0,3,0,0],[0,8,2,1,2,11,0,10,2,1,2,9],[0,3,0,3,0,0,0,0,0,3,0,3],[0,10,2,11,0,0,0,0,0,10,2,11],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"buildings",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/buildings.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,
0,0,0,0,0,0,0],[0,0,66,0,0,0,0,0,0,0,9,0],[0,0,75,0,4,0,0,0,0,0,18,0],[0,0,0,0,13,0,0,0,1,0,0,0],[0,0,0,0,22,0,0,0,10,0,0,0],[0,0,0,14,0,0,0,0,29,30,0,0],[0,0,0,23,0,0,0,0,38,39,0,0],[0,0,0,0,9,0,0,0,0,0,0,0],[0,0,0,0,18,0,0,0,28,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"customers",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/customer.png",
repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,5,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,2,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,3,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"tags",width:12,
height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/tags.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,2,0,0],[0,0,6,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,6,0,0,0,5,0,0,0],[0,0,0,0,0,3,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,3,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,
0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"taxis",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/taxis.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,29,0,0,0,0,
0,0,0,45,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints1",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,6,1,2],[0,0,0,
0,0,0,0,0,0,4,0,4],[0,0,0,0,0,0,0,6,1,8,1,3],[0,0,0,0,0,0,0,4,0,4,0,0],[0,0,0,0,0,0,6,3,12,3,0,0],[0,0,4,0,0,0,4,0,0,0,0,0],[0,0,5,1,1,1,3,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints2",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,12,2,0,0,0,0,0,0,0,0],[0,0,0,4,0,0,0,0,0,0,0,0],[0,0,0,5,1,2,0,0,0,0,0,0],[0,0,0,0,0,5,1,2,0,0,4,0],[0,0,0,0,0,0,0,4,0,6,3,0],[0,0,0,0,0,0,0,4,0,4,0,0],[0,0,0,0,0,0,0,5,1,3,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level0105Resources=[new ig.Image("media/graphics/game/bg.jpg"),new ig.Image("media/graphics/game/tilesets/default/terrain.png"),
new ig.Image("media/graphics/game/tilesets/default/road.png"),new ig.Image("media/graphics/game/tilesets/default/buildings.png"),new ig.Image("media/graphics/game/tilesets/default/customer.png"),new ig.Image("media/graphics/game/tilesets/default/tags.png"),new ig.Image("media/graphics/game/tilesets/default/taxis.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png")]
});
ig.baked=!0;

ig.module("game.levels.0201").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
Level0201={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
},{
name:"terrain",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/terrain.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,9,10,10,10,11,0,9,10,10,10,11],[0,12,13,13,13,13,10,13,13,13,13,14],[0,12,13,13,13,13,13,13,13,13,13,14],[0,12,13,13,13,13,13,13,13,13,13,14],[0,12,13,13,13,13,13,13,13,13,13,14],[0,12,13,13,13,13,13,13,13,13,13,14],[0,12,13,13,13,13,13,13,13,13,13,14],[0,2,13,13,13,13,13,13,13,
13,13,4],[0,0,2,13,13,13,13,13,13,13,4,0],[0,0,0,2,3,3,3,3,3,4,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"road",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/road.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,14,0,14,0,0,0,14,0,14,0],[0,0,3,0,5,2,7,2,4,0,3,0],[0,
0,3,0,3,0,3,0,3,0,3,0],[0,0,3,0,5,2,1,2,4,0,3,0],[0,0,3,0,3,0,3,0,3,0,3,0],[0,0,10,2,1,2,1,2,1,2,11,0],[0,0,0,0,3,0,3,0,3,0,0,0],[0,0,0,0,10,2,6,2,11,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"buildings",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/buildings.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,
0,0,0,0,0,0,0],[0,0,0,31,32,57,0,0,1,72,15,16],[0,0,0,40,41,15,16,57,10,0,24,25],[0,0,0,0,0,24,25,57,0,0,0,0],[0,0,0,0,0,1,0,66,0,0,0,37],[0,0,0,9,0,10,0,75,0,0,0,0],[0,0,0,18,0,0,0,0,0,0,0,0],[0,0,0,0,0,4,0,0,0,28,0,0],[0,0,0,0,0,13,0,14,0,0,0,0],[0,0,81,81,0,22,0,23,0,0,0,0],[0,0,81,0,0,0,0,0,0,0,0,0],[0,0,81,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"customers",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/customer.png",
repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,6,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,4,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,2,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"tags",width:12,
height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/tags.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,4,0,0,0,6,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,4,0,1,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,3,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,1,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,
0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"taxis",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/taxis.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,45,0,0,0,0,0,0,0,13,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,
0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints1",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,4,
0,0,0,0,0,11,0,0,0],[0,0,4,0,0,0,6,1,3,0,0,0],[0,0,4,0,0,0,4,0,0,0,0,0],[0,0,4,0,0,0,4,0,0,0,0,0],[0,0,4,0,0,0,4,0,0,0,0,0],[0,0,5,1,1,1,3,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints2",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,11,0,0,0,0,0,4,0],[0,0,0,0,4,0,0,0,0,0,4,0],[0,0,0,0,4,0,0,0,0,0,4,0],[0,0,0,0,5,1,1,1,2,0,4,0],[0,0,0,0,0,0,0,0,4,0,4,0],[0,0,0,0,0,0,6,1,8,1,3,0],[0,0,0,0,0,0,4,0,4,0,0,0],[0,0,0,0,0,0,5,1,3,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level0201Resources=[new ig.Image("media/graphics/game/bg.jpg"),new ig.Image("media/graphics/game/tilesets/default/terrain.png"),
new ig.Image("media/graphics/game/tilesets/default/road.png"),new ig.Image("media/graphics/game/tilesets/default/buildings.png"),new ig.Image("media/graphics/game/tilesets/default/customer.png"),new ig.Image("media/graphics/game/tilesets/default/tags.png"),new ig.Image("media/graphics/game/tilesets/default/taxis.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png")]
});
ig.baked=!0;

ig.module("game.levels.0202").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
Level0202={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
},{
name:"terrain",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/terrain.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,9,10,10,10,11,0,0,0,0],[0,0,9,10,10,10,10,10,11,0,0,0],[0,9,13,13,13,13,13,13,13,11,0,0],[9,13,13,13,13,13,13,13,13,13,11,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[2,13,13,13,13,13,13,13,13,13,4,0],[0,2,
13,13,13,13,13,13,13,4,0,0],[0,0,2,13,13,13,13,13,4,0,0,0],[0,0,0,2,3,3,3,4,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"road",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/road.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,8,2,7,2,9,0,0,0,0],[0,0,0,3,0,3,0,
3,0,0,0,0],[0,8,2,1,2,1,2,1,2,9,0,0],[0,3,0,3,0,3,0,3,0,3,0,0],[0,10,2,1,2,1,2,1,2,11,0,0],[0,0,0,3,0,3,0,3,0,0,0,0],[0,0,0,10,2,1,2,11,0,0,0,0],[0,0,0,0,0,15,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"buildings",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/buildings.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,
0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,15,16,8,15,16,0,0,0,0],[0,0,0,24,25,17,24,25,81,81,0,0],[0,31,32,0,0,0,0,0,13,81,0,0],[0,40,41,0,0,0,0,0,22,81,0,0],[0,0,0,0,66,0,9,0,0,0,0,0],[9,0,0,0,75,0,18,0,0,0,0,0],[18,0,0,0,1,0,0,0,9,0,0,0],[0,0,0,0,10,0,0,0,18,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,8,0,0,81,0,0,0,0,0],[0,0,0,17,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"customers",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/customer.png",
repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,4,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,6,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,1,0,2,0,3,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"tags",width:12,
height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/tags.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,5,0,5,0,0,0,0,0],[0,0,0,0,0,2,0,0,0,0,0,0],[0,0,5,0,0,0,0,0,5,0,0,0],[0,0,0,0,0,2,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,2,0,2,0,2,0,0,0,0],[0,0,0,0,5,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,
0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"taxis",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/taxis.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,
0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,25,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints1",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,
0,0,0,0,0,0,0,0,0],[0,0,0,0,12,2,0,0,0,0,0,0],[0,0,0,0,0,4,0,0,0,0,0,0],[0,0,0,0,0,5,1,1,1,2,0,0],[0,0,0,0,0,0,0,0,0,4,0,0],[0,0,0,0,0,0,0,6,1,3,0,0],[0,0,0,0,0,0,0,4,0,0,0,0],[0,0,0,0,0,6,1,3,0,0,0,0],[0,0,0,0,0,4,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints2",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,6,1,0,12,2,0,0,0,0],[0,0,0,4,0,0,0,4,0,0,0,0],[0,6,1,7,1,2,0,4,0,0,0,0],[0,4,0,4,0,4,0,4,0,0,0,0],[0,5,1,7,1,7,1,3,0,0,0,0],[0,0,0,4,0,4,0,0,0,0,0,0],[0,0,0,5,1,3,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level0202Resources=[new ig.Image("media/graphics/game/bg.jpg"),new ig.Image("media/graphics/game/tilesets/default/terrain.png"),
new ig.Image("media/graphics/game/tilesets/default/road.png"),new ig.Image("media/graphics/game/tilesets/default/buildings.png"),new ig.Image("media/graphics/game/tilesets/default/customer.png"),new ig.Image("media/graphics/game/tilesets/default/tags.png"),new ig.Image("media/graphics/game/tilesets/default/taxis.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png")]
});
ig.baked=!0;

ig.module("game.levels.0203").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
Level0203={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
},{
name:"terrain",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/terrain.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,9,10,10,10,10,10,10,10,11,0,0],[9,13,13,13,13,13,13,13,13,13,11,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,
13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[2,3,3,3,3,3,3,3,3,3,4,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"road",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/road.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,8,2,2,2,7,2,2,2,9,0,0],[0,3,0,0,0,3,0,0,
0,3,0,0],[0,3,0,0,0,3,0,0,0,3,0,0],[12,1,2,2,2,1,2,2,2,1,13,0],[0,3,0,0,0,3,0,0,0,3,0,0],[0,5,2,2,2,1,2,2,2,4,0,0],[0,3,0,0,0,3,0,0,0,3,0,0],[0,3,0,0,0,3,0,0,0,3,0,0],[12,6,2,2,2,6,2,2,2,6,13,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"buildings",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/buildings.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,9,0,0,66,0,0,0,0,0],[0,0,0,18,0,0,75,0,0,0,0,0],[0,0,33,34,35,0,0,0,0,0,9,0],[0,0,42,43,44,0,0,0,0,0,18,0],[0,0,51,52,53,0,28,0,26,0,0,0],[0,0,8,0,0,0,0,13,81,0,0,0],[0,0,17,0,0,0,0,22,81,0,0,0],[0,0,0,0,0,0,81,9,81,0,0,0],[0,0,15,16,0,0,81,18,1,0,0,0],[0,0,24,25,0,0,26,81,10,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"customers",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/customer.png",
repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,6,0,0,0,0,0,0],[0,0,0,0,1,0,0,0,0,3,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,5,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"tags",width:12,
height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/tags.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,5,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,1,0,0,0,0,0,0],[0,0,0,4,1,0,0,0,0,2,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,3,0,6,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,4,0,0,0,0,0,0,
0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"taxis",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/taxis.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[5,0,0,0,0,0,0,0,0,0,17,0],[0,0,0,0,0,0,0,
0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[37,0,0,0,0,0,0,0,0,0,1,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints1",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,
0,0,0,12,1,1,2,0,0],[0,0,0,0,0,0,0,0,0,4,0,0],[0,0,0,0,0,0,0,0,0,4,0,0],[0,0,0,0,0,0,0,0,0,5,1,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,6,1,1,1,1,1,13,0,0,0,0],[0,4,0,0,0,0,0,0,0,0,0,0],[0,4,0,0,0,0,0,0,0,0,0,0],[1,3,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints2",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,6,1,1,1,2,0,0,0,0,0,0],[0,4,0,0,0,4,0,0,0,0,0,0],[0,4,0,0,0,4,0,0,0,0,0,0],[0,5,1,1,1,7,1,1,1,2,0,0],[0,0,0,0,0,4,0,0,0,4,0,0],[0,0,0,0,0,4,0,0,0,4,0,0],[0,0,0,0,0,4,0,0,0,4,0,0],[0,0,0,0,0,4,0,0,0,4,0,0],[0,0,0,12,1,3,0,0,0,5,1,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level0203Resources=[new ig.Image("media/graphics/game/bg.jpg"),new ig.Image("media/graphics/game/tilesets/default/terrain.png"),
new ig.Image("media/graphics/game/tilesets/default/road.png"),new ig.Image("media/graphics/game/tilesets/default/buildings.png"),new ig.Image("media/graphics/game/tilesets/default/customer.png"),new ig.Image("media/graphics/game/tilesets/default/tags.png"),new ig.Image("media/graphics/game/tilesets/default/taxis.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png")]
});
ig.baked=!0;

ig.module("game.levels.0204").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
Level0204={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
},{
name:"terrain",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/terrain.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[9,10,10,10,10,10,10,10,10,11,0,0],[12,13,13,3,3,13,13,13,13,14,0,0],[2,13,13,0,0,13,13,13,13,14,0,0],[0,12,13,0,9,13,13,13,13,14,0,0],[0,12,13,13,13,13,13,3,13,13,0,0],[0,12,13,13,13,13,4,0,13,13,0,0],[0,12,13,13,13,13,0,0,13,13,11,0],[0,2,13,13,13,13,13,
13,13,13,14,0],[0,0,2,3,3,3,3,3,3,3,4,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"road",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/road.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[12,2,7,2,2,7,2,2,9,0,0,0],[0,0,3,0,0,3,0,0,3,0,0,0],[0,0,3,
0,8,1,9,0,3,0,0,0],[0,0,5,2,1,1,1,2,4,0,0,0],[0,0,3,0,10,1,11,0,3,0,0,0],[0,0,3,0,0,3,0,0,3,0,0,0],[0,0,10,2,2,6,2,2,6,2,13,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"buildings",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/buildings.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,
0,0,0,0,0],[15,16,0,9,0,81,15,16,81,0,0,0],[24,25,0,18,0,81,24,25,81,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,14,0,0,0,0],[0,0,0,0,0,0,0,23,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,66,0,0,0,0,0,0,8,0],[0,0,0,75,19,0,0,0,0,0,17,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"customers",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/customer.png",
repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,1,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,4,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"tags",width:12,
height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/tags.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,4,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,2,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,1,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,5,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,
0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"taxis",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/taxis.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[21,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,
0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,1,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints1",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,
0,0,0,0,0,0,0,0],[0,0,0,0,0,6,1,13,0,0,0,0],[0,0,0,0,0,4,0,0,0,0,0,0],[0,0,0,0,6,3,0,0,0,0,0,0],[0,0,0,0,4,0,6,1,2,0,0,0],[0,0,0,0,5,1,3,0,4,0,0,0],[0,0,0,0,0,0,0,0,4,0,0,0],[0,0,0,0,0,0,0,0,5,1,1,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints2",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[1,1,2,0,0,0,0,0,0,0,0,0],[0,0,4,0,0,0,0,0,0,0,0,0],[0,0,4,0,0,6,2,0,0,0,0,0],[0,0,5,1,1,7,3,0,0,0,0,0],[0,0,0,0,0,4,0,0,0,0,0,0],[0,0,0,0,0,4,0,0,0,0,0,0],[0,0,0,12,1,3,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level0204Resources=[new ig.Image("media/graphics/game/bg.jpg"),new ig.Image("media/graphics/game/tilesets/default/terrain.png"),
new ig.Image("media/graphics/game/tilesets/default/road.png"),new ig.Image("media/graphics/game/tilesets/default/buildings.png"),new ig.Image("media/graphics/game/tilesets/default/customer.png"),new ig.Image("media/graphics/game/tilesets/default/tags.png"),new ig.Image("media/graphics/game/tilesets/default/taxis.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png")]
});
ig.baked=!0;

ig.module("game.levels.0205").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
Level0205={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
},{
name:"terrain",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/terrain.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[9,13,10,10,10,10,10,10,10,10,11,0],[12,13,13,13,13,13,13,13,3,13,14,0],[12,13,13,13,13,13,13,14,0,12,14,0],[12,13,13,13,13,13,13,14,0,12,14,0],[12,13,13,13,13,13,13,14,0,12,14,0],[12,13,13,13,13,13,13,13,3,13,14,0],[12,13,13,13,13,13,13,14,0,12,14,0],[2,13,13,13,13,13,13,13,10,13,
14,0],[0,12,13,13,13,13,13,13,13,13,14,0],[0,2,13,13,13,13,13,13,13,13,14,0],[0,0,2,3,3,3,3,3,3,3,4,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"road",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/road.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,14,0,0],[12,7,2,2,7,2,2,7,2,4,0,0],[0,3,0,0,3,0,0,3,0,3,
0,0],[0,3,0,0,3,0,0,3,0,3,0,0],[0,3,0,0,3,0,0,3,0,3,0,0],[0,5,2,2,1,2,2,1,2,4,0,0],[0,3,0,0,3,0,0,3,0,3,0,0],[0,10,2,2,1,2,2,1,2,4,0,0],[0,0,0,0,3,0,0,3,0,3,0,0],[0,0,0,0,10,2,2,6,2,6,13,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"buildings",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/buildings.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,
0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,66,0,0,0,0,0,0],[0,0,0,0,0,75,0,0,0,0,0,0],[0,0,9,0,0,0,9,0,0,0,0,0],[0,0,18,0,0,0,18,0,0,0,0,0],[0,0,15,16,0,81,13,0,0,0,0,0],[0,0,24,25,0,81,22,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,14,0,0,0,0,0,0],[0,0,31,32,0,23,0,0,37,0,19,0],[0,0,40,41,0,0,8,0,0,0,0,0],[0,0,0,0,0,0,17,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"customers",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/customer.png",
repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,3,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,6,0,0,2,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,4,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"tags",width:12,
height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/tags.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,3,6,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,4,5,3,0,6,2,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,1,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,
0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"taxis",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/taxis.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,29,0,0],[37,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,
0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,1,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints1",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,4,0,0],[0,0,0,
0,0,0,0,0,0,4,0,0],[0,0,0,0,0,0,0,0,0,4,0,0],[0,0,0,0,0,0,0,0,0,4,0,0],[0,0,0,0,0,0,0,0,0,4,0,0],[0,6,13,0,0,0,0,12,1,3,0,0],[0,4,0,0,0,0,0,0,0,0,0,0],[0,5,1,1,1,1,1,1,1,2,0,0],[0,0,0,0,0,0,0,0,0,4,0,0],[0,0,0,0,0,0,0,0,0,5,1,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints2",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,2,12,1,2,0,0,0,0],[0,0,0,0,4,0,0,4,0,0,0,0],[0,0,0,0,4,0,0,4,0,0,0,0],[0,0,0,0,4,0,0,4,0,0,0,0],[0,0,0,12,9,1,1,8,0,0,0,0],[0,0,0,0,4,0,0,4,0,0,0,0],[0,0,0,0,4,0,0,4,0,0,0,0],[0,0,0,0,4,0,0,4,0,0,0,0],[0,0,0,0,5,1,1,3,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level0205Resources=[new ig.Image("media/graphics/game/bg.jpg"),new ig.Image("media/graphics/game/tilesets/default/terrain.png"),
new ig.Image("media/graphics/game/tilesets/default/road.png"),new ig.Image("media/graphics/game/tilesets/default/buildings.png"),new ig.Image("media/graphics/game/tilesets/default/customer.png"),new ig.Image("media/graphics/game/tilesets/default/tags.png"),new ig.Image("media/graphics/game/tilesets/default/taxis.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png")]
});
ig.baked=!0;

ig.module("game.levels.0301").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
Level0301={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
},{
name:"terrain",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/terrain.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[9,10,10,10,10,10,10,10,10,10,11,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,
13,13,14,0],[12,13,13,3,13,13,13,3,13,13,14,0],[12,13,14,0,12,13,14,0,12,13,14,0],[2,3,4,0,2,3,4,0,2,3,4,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"road",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/road.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[12,7,2,7,2,7,2,7,2,7,13,0],[0,3,0,3,0,3,0,3,
0,3,0,0],[0,5,2,1,2,1,2,1,2,4,0,0],[0,3,0,3,0,3,0,3,0,3,0,0],[0,5,2,1,2,1,2,1,2,4,0,0],[0,3,0,3,0,3,0,3,0,3,0,0],[0,5,2,6,2,1,2,6,2,4,0,0],[0,3,0,0,0,3,0,0,0,3,0,0],[0,15,0,0,0,15,0,0,0,15,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"buildings",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/buildings.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,33,34,35,0,0,0,0],[0,0,66,0,14,42,43,44,46,47,0,0],[0,0,75,0,23,51,52,53,55,56,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,1,0,0,0,0,0,0,0,0,0],[0,0,10,0,0,0,37,0,0,0,4,0],[9,0,0,0,0,0,0,0,0,0,13,0],[18,0,0,0,0,0,0,0,0,0,22,0],[0,0,8,0,0,0,0,0,0,0,0,0],[0,0,17,0,0,0,0,0,0,0,28,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"customers",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/customer.png",
repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,1,0,0,0,0,0],[0,0,0,0,0,0,0,5,0,0,0,0],[0,3,0,0,0,0,0,0,0,6,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"tags",width:12,
height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/tags.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,5,0,6,0,4,0,5,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,2,0,0,0,0,0],[0,0,0,0,0,0,0,1,0,0,0,0],[0,2,0,0,0,0,0,0,0,3,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,
0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"taxis",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/taxis.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,
0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,9,0,0,0,25,0,0,0,41,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints1",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,
0,0,0,12,2,0,0,0,0],[0,0,0,0,0,0,0,4,0,0,0,0],[0,0,0,0,0,0,0,4,0,0,0,0],[0,0,0,0,0,0,0,4,0,0,0,0],[0,0,0,0,0,0,0,4,0,0,0,0],[0,0,0,0,0,0,0,4,0,0,0,0],[0,6,1,1,1,1,1,3,0,0,0,0],[0,4,0,0,0,0,0,0,0,0,0,0],[0,4,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints2",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,6,1,2,12,2,0,0,12,2,0,0],[0,4,0,4,0,4,0,0,0,4,0,0],[0,4,0,5,1,7,1,1,1,3,0,0],[0,4,0,0,0,4,0,0,0,0,0,0],[0,5,1,1,1,9,1,1,1,2,0,0],[0,0,0,0,0,4,0,0,0,4,0,0],[0,0,0,0,0,4,0,0,0,4,0,0],[0,0,0,0,0,4,0,0,0,4,0,0],[0,0,0,0,0,4,0,0,0,4,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level0301Resources=[new ig.Image("media/graphics/game/bg.jpg"),new ig.Image("media/graphics/game/tilesets/default/terrain.png"),
new ig.Image("media/graphics/game/tilesets/default/road.png"),new ig.Image("media/graphics/game/tilesets/default/buildings.png"),new ig.Image("media/graphics/game/tilesets/default/customer.png"),new ig.Image("media/graphics/game/tilesets/default/tags.png"),new ig.Image("media/graphics/game/tilesets/default/taxis.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png")]
});
ig.baked=!0;

ig.module("game.levels.0302").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
Level0302={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
},{
name:"terrain",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/terrain.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,9,10,10,10,10,10,11,0,0,0,0],[0,12,13,13,13,13,13,13,3,11,0,0],[0,12,13,13,13,13,13,13,0,14,0,0],[0,12,13,13,13,13,13,13,0,14,0,0],[0,12,13,13,13,13,13,13,13,13,10,11],[0,12,13,13,13,13,13,13,13,13,13,14],[0,2,3,13,3,13,3,13,13,13,13,14],[0,0,0,12,0,13,0,13,13,13,13,14],[0,0,0,12,
0,13,3,13,13,13,13,14],[0,0,0,2,3,13,0,13,13,13,13,14],[0,0,0,0,0,2,3,3,3,3,3,4],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"road",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/road.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,8,2,7,2,7,2,9,0,0,0,0],[0,3,0,3,0,3,0,5,2,9,0,0],[0,5,2,1,2,1,2,4,0,3,0,0],[0,3,0,3,0,3,0,3,0,
3,0,0],[0,5,2,1,2,6,7,6,2,1,2,9],[0,3,0,3,0,0,3,0,0,3,0,3],[0,10,2,1,2,7,6,7,2,1,2,4],[0,0,0,3,0,3,0,3,0,3,0,3],[0,0,0,3,0,5,2,1,2,1,2,4],[0,0,0,10,2,4,0,3,0,3,0,3],[0,0,0,0,0,10,2,6,2,6,2,11],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"buildings",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/buildings.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,1,0,0,0,0,0,0,0],[0,0,0,0,10,0,0,0,0,0,0,0],[0,0,1,0,0,0,66,0,0,0,0,0],[0,0,10,0,0,0,75,0,0,0,4,0],[0,0,0,0,13,0,0,29,30,0,13,0],[0,0,0,0,22,0,0,38,39,0,22,0],[0,0,0,0,0,0,0,0,9,0,0,0],[0,0,0,0,0,0,0,0,18,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"customers",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/customer.png",
repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,2,0,0,0,1,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,4,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,6,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"tags",width:12,
height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/tags.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,6,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,6,0,0,3,4,0,0,3,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,1,4,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,1,0,0],[0,0,0,0,0,0,0,0,0,0,
0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"taxis",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/taxis.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,37,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,
0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints1",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,
0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,11,0,0,0,0,0],[0,0,0,0,0,0,4,0,0,0,0,0],[0,0,0,0,0,0,5,1,1,1,1,2],[0,0,0,0,0,0,0,0,0,0,0,4],[0,0,0,0,0,0,0,0,0,6,1,3],[0,0,0,0,0,0,0,0,0,4,0,0],[0,0,0,0,0,0,0,0,0,5,1,1],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints2",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,1,1,1,1,1,1,2,0,0,0,0],[0,0,0,0,0,0,0,5,1,2,0,0],[0,6,1,1,13,6,1,2,0,4,0,0],[0,4,0,0,0,4,0,4,0,4,0,0],[0,5,1,1,1,3,0,5,1,3,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level0302Resources=[new ig.Image("media/graphics/game/bg.jpg"),new ig.Image("media/graphics/game/tilesets/default/terrain.png"),
new ig.Image("media/graphics/game/tilesets/default/road.png"),new ig.Image("media/graphics/game/tilesets/default/buildings.png"),new ig.Image("media/graphics/game/tilesets/default/customer.png"),new ig.Image("media/graphics/game/tilesets/default/tags.png"),new ig.Image("media/graphics/game/tilesets/default/taxis.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png")]
});
ig.baked=!0;

ig.module("game.levels.0303").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
Level0303={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
},{
name:"terrain",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/terrain.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,9,10,10,10,11,0,0,0,0],[0,0,9,13,13,13,13,13,11,0,0,0],[0,0,12,13,13,13,13,13,14,0,0,0],[0,0,12,13,13,13,13,13,14,0,0,0],[0,9,13,13,13,13,13,13,13,11,0,0],[9,13,13,3,13,13,13,3,13,13,11,0],[12,13,14,0,2,13,4,0,12,13,14,0],[12,13,14,0,0,13,0,0,12,13,14,0],[12,13,13,10,10,13,10,10,13,13,14,0],[2,13,13,
13,13,13,13,13,13,13,4,0],[0,2,3,3,3,3,3,3,3,4,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"road",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/road.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,8,7,9,0,0,0,0,0],[0,0,8,2,6,1,6,2,9,0,0,0],[0,0,3,0,0,3,0,0,3,0,0,0],[0,0,3,0,0,3,0,0,3,0,0,
0],[8,2,1,2,7,1,7,2,1,2,9,0],[3,0,3,0,10,1,11,0,3,0,3,0],[3,0,3,0,0,3,0,0,3,0,3,0],[10,2,1,2,2,6,2,2,1,2,11,0],[0,0,3,0,0,0,0,0,3,0,0,0],[0,0,10,2,2,2,2,2,11,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"buildings",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/buildings.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,29,30,0,0,0,0,0],[0,
0,0,1,0,38,39,0,0,0,0,0],[0,0,0,10,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,13,72,0,46,47,0,0,0,0],[0,0,0,22,72,0,55,56,0,0,0,0],[0,0,0,0,0,0,0,0,0,4,0,0],[0,0,0,0,0,0,0,0,0,1,0,0],[0,0,0,0,0,0,0,0,0,10,0,0],[0,0,0,0,9,66,8,0,0,0,0,0],[0,28,0,0,18,75,17,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"customers",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/customer.png",
repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,4,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,6,0,0,0,0,0,0,0,0,0],[0,0,0,0,2,0,3,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"tags",width:12,
height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/tags.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,2,5,0,0,0,0,0],[0,0,0,4,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,2,0,0,0,0,4,0,0,0,0],[0,0,0,0,1,0,1,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,5,0,0,0,0,
0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"taxis",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/taxis.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,
0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[21,0,0,0,0,0,0,0,0,0,1,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints1",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,6,13,0,0,0,0,0],[0,0,0,
0,0,5,1,1,2,0,0,0],[0,0,0,0,0,0,0,0,4,0,0,0],[0,0,0,0,0,0,0,0,4,0,0,0],[6,1,2,0,0,0,0,0,4,0,0,0],[4,0,4,0,0,0,0,0,4,0,0,0],[4,0,4,0,0,0,0,0,4,0,0,0],[4,0,4,0,0,0,0,0,4,0,0,0],[0,0,4,0,0,0,0,0,4,0,0,0],[0,0,5,1,1,1,1,1,3,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints2",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,6,1,1,2,0,0,0,0,0,0],[0,0,4,0,0,4,0,0,0,0,0,0],[0,0,4,0,0,4,0,0,0,0,0,0],[0,0,5,1,2,4,6,13,0,0,0,0],[0,0,0,0,5,9,3,0,0,0,0,0],[0,0,0,0,0,4,0,0,0,0,0,0],[0,0,0,0,0,5,1,1,1,1,1,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level0303Resources=[new ig.Image("media/graphics/game/bg.jpg"),new ig.Image("media/graphics/game/tilesets/default/terrain.png"),
new ig.Image("media/graphics/game/tilesets/default/road.png"),new ig.Image("media/graphics/game/tilesets/default/buildings.png"),new ig.Image("media/graphics/game/tilesets/default/customer.png"),new ig.Image("media/graphics/game/tilesets/default/tags.png"),new ig.Image("media/graphics/game/tilesets/default/taxis.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png")]
});
ig.baked=!0;

ig.module("game.levels.0304").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
Level0304={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
},{
name:"terrain",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/terrain.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,9,10,10,11,0,0,0,0,0,0,0],[9,13,13,13,14,0,0,0,0,0,0,0],[12,13,13,13,13,10,11,0,0,0,0,0],[12,13,13,13,13,13,14,0,0,0,0,0],[12,13,13,13,13,13,14,10,11,0,0,0],[12,13,13,13,13,13,13,10,14,0,0,0],[12,13,13,13,13,13,13,13,13,10,11,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,
13,13,13,13,13,13,13,13,13,14,0],[2,3,3,3,3,3,3,3,3,3,4,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"road",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/road.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,8,2,9,0,0,0,0,0,0,0,0],[0,3,0,3,0,0,0,0,0,0,0,0],[0,5,2,1,2,9,0,0,0,0,0,0],[0,3,0,3,0,3,0,
0,0,0,0,0],[0,5,2,1,2,1,2,9,0,0,0,0],[0,3,0,3,0,3,0,3,0,0,0,0],[0,5,2,1,2,1,2,1,2,9,0,0],[0,3,0,3,0,3,0,3,0,3,0,0],[12,6,2,6,2,6,2,1,2,6,13,0],[0,0,0,0,0,0,0,15,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"buildings",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/buildings.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,13,0,0,0,0,0,0,0],[0,0,19,0,22,0,0,0,0,0,0,0],[0,0,0,0,0,0,46,47,0,0,0,0],[0,0,37,0,0,0,55,56,0,0,0,0],[0,0,0,0,8,0,0,0,0,0,0,0],[0,0,19,0,17,0,0,0,0,0,0,0],[13,0,0,0,0,0,9,0,0,0,0,0],[22,0,0,0,0,0,18,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"customers",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/customer.png",
repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,4,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,6,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,5,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"tags",width:12,
height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/tags.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,5,3,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,4,0,0,1,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,6,0,0,2,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,
0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"taxis",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/taxis.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,
0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[37,0,0,0,0,0,0,0,0,0,17,0],[0,0,0,0,0,0,0,9,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints1",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,6,1,2,0,0,0,0,0,0,0,0],[0,4,0,
4,0,0,0,0,0,0,0,0],[0,4,0,10,0,0,0,0,0,0,0,0],[0,4,0,0,0,0,0,0,0,0,0,0],[0,4,12,1,1,1,1,2,0,0,0,0],[0,4,0,0,0,0,0,4,0,0,0,0],[0,4,0,0,0,0,0,4,0,0,0,0],[0,4,0,0,0,0,0,4,0,0,0,0],[1,3,0,0,0,0,0,4,0,0,0,0],[0,0,0,0,0,0,0,4,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints2",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,12,7,1,2,0,0,0,0,0,0],[0,0,0,4,0,4,0,0,0,0,0,0],[0,0,0,4,0,4,0,0,0,0,0,0],[0,0,0,4,0,4,0,0,0,0,0,0],[0,0,12,8,1,3,0,0,0,0,0,0],[0,0,0,4,0,0,0,0,0,0,0,0],[0,0,0,5,1,1,1,1,1,1,1,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level0304Resources=[new ig.Image("media/graphics/game/bg.jpg"),new ig.Image("media/graphics/game/tilesets/default/terrain.png"),
new ig.Image("media/graphics/game/tilesets/default/road.png"),new ig.Image("media/graphics/game/tilesets/default/buildings.png"),new ig.Image("media/graphics/game/tilesets/default/customer.png"),new ig.Image("media/graphics/game/tilesets/default/tags.png"),new ig.Image("media/graphics/game/tilesets/default/taxis.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png")]
});
ig.baked=!0;

ig.module("game.levels.0305").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
Level0305={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
},{
name:"terrain",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/terrain.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,9,13,13,11,0,0,0,0,0,0],[0,9,13,13,13,13,11,0,0,0,0,0],[9,13,13,13,13,13,13,10,10,10,11,0],[13,13,13,13,13,13,3,3,13,13,13,0],[13,13,13,3,3,13,0,0,13,13,13,0],[13,13,13,0,0,13,0,0,13,13,13,0],[13,13,13,3,3,13,3,3,13,13,13,0],[13,13,13,0,0,13,0,0,13,13,13,0],[13,13,13,3,3,13,3,
13,13,13,13,0],[13,13,13,0,0,13,0,13,13,13,13,0],[2,3,3,3,3,3,3,3,3,3,4,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"road",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/road.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,8,2,2,9,0,0,0,0,0,0],[0,0,3,0,0,3,0,0,0,0,0,0],[8,2,1,2,2,4,0,0,0,0,0,0],[3,0,3,0,0,5,2,2,7,2,9,0],
[5,2,1,2,2,4,0,0,3,0,3,0],[3,0,3,0,0,3,0,0,3,0,3,0],[5,2,1,2,2,1,2,2,1,2,4,0],[3,0,3,0,0,3,0,0,3,0,3,0],[5,2,1,2,2,1,2,7,6,2,4,0],[3,0,3,0,0,3,0,3,0,0,3,0],[10,2,6,2,2,6,2,6,2,2,11,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"buildings",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/buildings.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,
0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,46,47,0,0],[0,66,0,29,30,0,0,0,55,56,0,0],[0,75,0,38,39,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,1,0,0],[0,0,0,0,0,0,0,0,0,10,0,0],[0,9,0,0,0,0,0,0,0,0,0,0],[0,18,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,13,81,0,0],[0,0,0,0,0,0,0,0,22,81,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"customers",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/customer.png",
repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,6,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,2,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,5,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"tags",width:12,
height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/tags.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,1,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,5,0,0],[0,6,0,0,4,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,3,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,2,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,
0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"taxis",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/taxis.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[5,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,
0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[37,0,0,0,0,0,0,0,0,0,17,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints1",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,6,1,1,2,0,0,0,0,0,0],[0,0,4,
0,0,4,0,0,0,0,0,0],[1,1,7,1,1,3,0,0,0,0,0,0],[0,0,4,0,0,6,1,1,1,13,0,0],[0,0,5,1,13,4,0,0,0,0,0,0],[0,0,0,0,0,4,0,0,0,0,0,0],[0,0,0,0,0,4,0,0,0,0,0,0],[0,0,0,0,0,4,0,0,0,0,0,0],[0,0,0,0,0,4,0,0,0,0,0,0],[0,0,0,0,0,4,0,0,0,0,0,0],[0,0,0,0,0,5,1,1,1,1,1,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints2",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,12,2,0,0,0,0,0,0,0,0,0],[0,0,4,0,0,0,0,0,0,0,0,0],[6,1,9,1,1,1,1,1,1,1,2,0],[4,0,4,0,0,0,0,0,0,0,4,0],[4,0,5,1,1,1,1,1,1,1,3,0],[4,0,0,0,0,0,0,0,0,0,0,0],[4,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level0305Resources=[new ig.Image("media/graphics/game/bg.jpg"),new ig.Image("media/graphics/game/tilesets/default/terrain.png"),
new ig.Image("media/graphics/game/tilesets/default/road.png"),new ig.Image("media/graphics/game/tilesets/default/buildings.png"),new ig.Image("media/graphics/game/tilesets/default/customer.png"),new ig.Image("media/graphics/game/tilesets/default/tags.png"),new ig.Image("media/graphics/game/tilesets/default/taxis.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png")]
});
ig.baked=!0;

ig.module("game.levels.0401").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
Level0401={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
},{
name:"terrain",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/terrain.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,9,10,10,10,3,10,10,10,11,0],[0,0,12,13,13,4,0,13,13,13,14,0],[0,9,13,13,13,0,9,13,13,13,14,0],[0,12,13,13,13,13,13,13,13,13,14,0],[0,12,13,13,13,13,13,13,13,13,14,0],[6,13,13,13,13,13,13,13,13,13,14,0],[0,12,13,13,13,13,13,13,13,13,4,0],[0,2,3,3,13,13,13,13,13,4,0,0],[0,0,0,0,
12,13,13,13,14,0,0,0],[0,0,9,10,13,13,13,13,4,0,0,0],[0,0,2,3,3,3,3,4,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"road",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/road.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,8,7,7,2,9,0,0,0,0],[0,0,0,10,1,11,0,3,8,2,13,0],[0,0,0,0,3,0,0,3,3,0,0,0],[0,8,2,2,1,2,2,4,10,
2,9,0],[0,3,0,0,3,0,0,3,0,0,3,0],[12,1,2,2,1,2,2,1,2,2,11,0],[0,3,0,0,3,0,0,3,0,0,0,0],[0,10,2,2,1,2,2,4,0,0,0,0],[0,0,0,0,3,0,0,3,0,0,0,0],[0,0,0,8,1,9,0,3,0,0,0,0],[0,0,0,10,6,6,2,11,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"buildings",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/buildings.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,33,34,35,
0],[0,0,0,0,0,0,0,0,42,43,44,0],[0,0,5,0,0,0,0,0,51,52,53,81],[0,0,81,14,0,0,66,0,0,0,0,0],[0,0,81,23,0,0,75,0,0,0,0,0],[0,0,29,30,0,8,14,0,0,0,0,0],[0,0,38,39,0,17,23,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,81,37,0,9,0,0,0],[0,0,0,0,0,64,65,0,18,0,0,0],[0,0,0,0,0,73,74,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"customers",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/customer.png",
repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,1,0,0,0,0,0,0,0,0],[0,0,0,0,0,5,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,4,0,0,0,0,0,0,0,0,0,0],[0,0,0,3,0,0,0,6,0,0,0,0],[0,5,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,1,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,2,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"tags",width:12,
height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/tags.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,2,0,0,0,0,0,0,0,0],[0,0,0,0,0,2,0,0,5,5,5,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,5,0,0,5,0,0,0,0,0],[0,2,0,0,0,0,0,0,0,0,0,0],[0,0,5,2,0,0,5,2,0,0,0,0],[0,2,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,2,0,0,0,0],[0,0,0,0,0,5,0,0,0,0,
0,0],[0,0,0,2,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"taxis",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/taxis.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[21,0,0,0,0,0,0,
0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints1",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,6,2,6,1,2,0,0,0,0],[0,0,0,5,
9,3,0,4,0,0,0,0],[0,0,0,0,4,0,0,4,0,0,0,0],[0,6,1,1,8,1,1,3,0,0,0,0],[0,4,0,0,4,0,0,0,0,0,0,0],[1,3,12,1,3,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints2",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,6,1,13,0],[0,0,0,0,0,0,0,0,4,0,0,0],[0,0,0,0,0,0,0,0,5,1,2,0],[0,0,0,0,0,0,0,0,0,0,4,0],[0,6,1,0,6,1,1,1,1,1,3,0],[0,4,0,0,4,0,0,0,0,0,0,0],[0,5,1,1,9,1,1,2,0,0,0,0],[0,0,0,0,4,0,0,4,0,0,0,0],[0,0,0,6,7,2,0,4,0,0,0,0],[0,0,0,5,3,5,1,3,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level0401Resources=[new ig.Image("media/graphics/game/bg.jpg"),new ig.Image("media/graphics/game/tilesets/default/terrain.png"),
new ig.Image("media/graphics/game/tilesets/default/road.png"),new ig.Image("media/graphics/game/tilesets/default/buildings.png"),new ig.Image("media/graphics/game/tilesets/default/customer.png"),new ig.Image("media/graphics/game/tilesets/default/tags.png"),new ig.Image("media/graphics/game/tilesets/default/taxis.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png")]
});
ig.baked=!0;

ig.module("game.levels.0402").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
Level0402={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
},{
name:"terrain",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/terrain.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,9,10,10,10,10,10,10,10,11,0],[0,9,13,13,13,13,13,13,13,13,13,11],[0,12,13,13,13,13,13,13,13,13,13,14],[0,12,13,13,13,13,13,13,13,13,13,14],[0,12,13,13,13,13,13,13,13,13,13,14],[0,12,13,13,13,13,13,13,13,13,13,14],[0,12,13,13,13,13,13,13,13,13,13,14],[0,12,13,13,13,13,13,13,13,
13,13,14],[0,12,13,13,13,13,13,13,13,13,13,14],[0,2,13,13,13,13,13,13,13,13,13,4],[0,0,2,3,3,3,3,3,3,3,4,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"road",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/road.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,8,2,7,2,2,2,7,2,9,0],[0,0,3,0,3,0,0,0,3,
0,3,0],[0,0,5,2,1,2,2,2,1,2,4,0],[0,0,3,0,3,0,0,0,3,0,3,0],[0,12,1,2,1,2,2,2,1,2,1,13],[0,0,3,0,3,0,0,0,3,0,3,0],[0,0,5,2,1,2,2,2,1,2,4,0],[0,0,3,0,3,0,0,0,3,0,3,0],[0,0,10,2,6,2,2,2,6,2,11,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"buildings",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/buildings.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,13,46,47,0,0],[0,0,0,0,0,0,81,22,55,56,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,1,0,0,0,66,0,0],[0,0,0,0,0,10,0,0,0,75,0,0],[0,0,0,13,0,0,0,0,0,0,0,0],[0,9,72,22,0,0,0,0,0,0,0,0],[0,18,0,0,0,0,29,30,0,8,0,0],[0,0,0,0,0,0,38,39,0,17,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"customers",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/customer.png",
repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,3,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,3,0,2,0,0,0,0,0,0,0],[0,0,0,0,4,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,1,0,6,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"tags",width:12,
height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/tags.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,6,0,5,0,0],[0,0,0,0,0,0,0,0,2,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,3,0,2,0,0,0,0,0,0,0],[0,0,0,0,3,5,0,0,0,5,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,6,0,0,0,3,0,2,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,6,0,0,
0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"taxis",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/taxis.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,37,0,0,0,0,0,
0,0,0,0,17],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints1",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,6,
1,1,1,1,13,0,0,0,0],[0,0,4,0,0,0,0,0,0,0,0,0],[0,0,4,0,0,0,0,0,0,0,0,0],[0,0,4,0,0,0,0,0,0,0,0,0],[0,1,7,1,2,0,0,0,0,0,0,0],[0,0,4,0,4,0,0,0,0,0,0,0],[0,0,5,1,7,1,1,1,2,0,0,0],[0,0,0,0,4,0,0,0,4,0,0,0],[0,0,0,0,5,1,1,1,3,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints2",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,6,13,0,0],[0,0,0,0,0,0,0,0,4,0,0,0],[0,0,0,0,6,1,1,1,7,1,2,0],[0,0,0,0,4,0,0,0,4,0,4,0],[0,0,0,0,5,1,1,1,8,1,8,1],[0,0,0,0,0,0,0,0,4,0,4,0],[0,0,0,0,0,0,0,0,5,1,3,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level0402Resources=[new ig.Image("media/graphics/game/bg.jpg"),new ig.Image("media/graphics/game/tilesets/default/terrain.png"),
new ig.Image("media/graphics/game/tilesets/default/road.png"),new ig.Image("media/graphics/game/tilesets/default/buildings.png"),new ig.Image("media/graphics/game/tilesets/default/customer.png"),new ig.Image("media/graphics/game/tilesets/default/tags.png"),new ig.Image("media/graphics/game/tilesets/default/taxis.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png")]
});
ig.baked=!0;

ig.module("game.levels.0403").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
Level0403={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
},{
name:"terrain",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/terrain.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[9,10,10,10,10,10,10,10,10,10,11,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,
13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[2,3,3,3,3,3,3,3,3,3,4,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"road",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/road.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[8,2,7,2,7,2,7,2,7,2,9,0],[3,0,3,0,3,0,3,0,3,0,3,0],[5,2,1,2,1,2,1,
2,1,2,4,0],[3,0,3,0,3,0,3,0,3,0,3,0],[5,2,1,2,1,2,1,2,1,2,4,0],[3,0,3,0,3,0,3,0,3,0,3,0],[5,2,1,2,1,2,1,2,1,2,4,0],[3,0,3,0,3,0,3,0,3,0,3,0],[5,2,1,2,1,2,1,2,1,2,4,0],[3,0,3,0,3,0,3,0,3,0,3,0],[10,2,6,2,6,2,6,2,6,2,11,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"buildings",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/buildings.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,4,0,0],[0,66,0,1,0,0,0,0,0,13,0,0],[0,75,0,10,0,0,0,0,0,22,0,0],[0,0,0,0,0,14,0,0,0,0,0,0],[0,0,0,0,0,23,0,19,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,1,0,0,0,0,0,66,0,8,0,0],[0,10,0,37,0,0,0,75,0,17,0,0],[0,0,0,0,0,0,0,0,0,13,0,0],[0,0,0,0,0,0,0,0,0,22,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"customers",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/customer.png",
repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,5,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,1,0,0,0,0,0,0,0],[0,0,2,0,0,0,0,0,0,0,0,0],[0,0,0,0,4,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,6,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,3,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"tags",width:12,
height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/tags.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,6,0,6,3,0,0,0,0,5,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,2,5,0,0,0,0,0,0],[0,0,2,0,0,0,0,0,0,0,0,0],[0,0,0,0,2,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,5,0,0,3,0,0,6,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,
0,0],[0,0,0,0,0,3,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"taxis",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/taxis.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[37,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,
0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,17,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints1",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,
0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,12,2,0],[0,0,0,0,0,0,0,0,0,0,4,0],[0,0,6,1,1,1,1,1,1,1,3,0],[0,0,4,0,0,0,0,0,0,0,0,0],[6,1,8,1,1,1,1,1,1,1,2,0],[4,0,4,0,0,0,0,0,0,0,4,0],[5,1,3,0,0,0,0,0,0,0,4,0],[0,0,0,0,0,0,0,0,0,0,4,0],[0,0,0,0,0,0,0,0,0,0,4,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints2",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,2,0,0,0,0,0],[0,0,0,0,0,0,4,0,0,0,0,0],[0,12,1,1,1,1,7,1,2,0,0,0],[0,0,0,0,0,0,4,0,4,0,0,0],[0,0,0,0,0,0,4,0,4,0,0,0],[0,0,0,0,0,0,4,0,4,0,0,0],[0,0,0,0,0,0,4,0,4,0,0,0],[0,0,0,0,0,0,4,0,4,0,0,0],[0,0,6,1,1,1,7,1,3,0,0,0],[0,0,4,0,0,0,4,0,0,0,0,0],[0,0,5,1,1,1,3,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level0403Resources=[new ig.Image("media/graphics/game/bg.jpg"),new ig.Image("media/graphics/game/tilesets/default/terrain.png"),
new ig.Image("media/graphics/game/tilesets/default/road.png"),new ig.Image("media/graphics/game/tilesets/default/buildings.png"),new ig.Image("media/graphics/game/tilesets/default/customer.png"),new ig.Image("media/graphics/game/tilesets/default/tags.png"),new ig.Image("media/graphics/game/tilesets/default/taxis.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png")]
});
ig.baked=!0;

ig.module("game.levels.0404").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
Level0404={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
},{
name:"terrain",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/terrain.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,9,10,10,10,10,10,11,0,0,0],[0,0,13,13,13,13,13,13,13,0,0,0],[0,9,13,13,13,13,13,13,13,11,0,0],[9,13,13,3,3,13,13,13,13,13,11,0],[12,13,13,0,0,13,13,13,13,13,14,0],[12,13,13,0,0,13,13,13,13,13,14,0],[12,3,13,13,13,13,3,3,13,13,14,0],[12,0,13,13,13,13,0,
0,13,13,14,0],[12,0,13,3,3,4,0,9,13,3,4,0],[3,3,4,0,0,0,0,2,4,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"road",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/road.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,8,2,2,7,2,2,9,0,0,0],[0,0,3,0,0,3,0,0,3,0,0,0],[0,0,3,0,0,3,0,0,3,0,0,0],[0,0,
5,2,2,1,7,7,4,0,0,0],[12,2,4,0,0,5,6,6,1,2,13,0],[0,0,3,0,0,3,0,0,3,0,0,0],[8,2,1,2,2,1,2,2,1,2,9,0],[3,0,3,0,0,3,0,0,3,0,3,0],[3,0,5,2,2,11,0,8,1,2,11,0],[10,2,11,0,0,0,0,10,11,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"buildings",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/buildings.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,
0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,64,65,0,0,13,0,0,0,0],[0,0,0,73,74,0,0,22,0,8,0,0],[0,0,0,0,0,0,0,0,0,17,0,0],[0,66,0,0,0,0,0,0,0,0,0,0],[0,75,0,0,0,0,0,0,0,0,0,0],[0,0,0,29,30,0,0,0,0,9,0,0],[0,0,0,38,39,0,0,0,0,18,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"customers",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/customer.png",
repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,1,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,3,0,0,0,0,0,0],[0,0,0,0,0,0,0,6,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"tags",width:12,
height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/tags.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,5,0,0,0,0,0,0,0],[0,0,0,0,0,0,3,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,6,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,6,0,3,0,0,0,0,
0,0],[0,0,0,0,0,0,0,2,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"taxis",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/taxis.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[21,0,0,0,0,0,0,
0,0,0,33,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints1",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,
0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,6,2,0,0,0,0],[0,0,0,0,0,6,3,5,1,1,1,0],[0,0,0,0,0,4,0,0,0,0,0,0],[0,12,2,0,0,4,0,0,0,0,0,0],[0,0,4,0,0,4,0,0,0,0,0,0],[0,0,5,1,1,3,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints2",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,6,1,1,2,0,0,0],[0,0,0,0,0,4,0,0,4,0,0,0],[0,0,0,0,0,4,0,0,4,0,0,0],[0,0,0,0,12,3,0,0,4,0,0,0],[1,1,2,0,0,0,0,0,4,0,0,0],[0,0,4,0,0,0,0,0,4,0,0,0],[0,0,5,1,1,1,1,1,7,1,2,0],[0,0,0,0,0,0,0,0,4,0,4,0],[0,0,0,0,0,0,0,6,7,1,3,0],[0,0,0,0,0,0,0,5,3,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level0404Resources=[new ig.Image("media/graphics/game/bg.jpg"),new ig.Image("media/graphics/game/tilesets/default/terrain.png"),
new ig.Image("media/graphics/game/tilesets/default/road.png"),new ig.Image("media/graphics/game/tilesets/default/buildings.png"),new ig.Image("media/graphics/game/tilesets/default/customer.png"),new ig.Image("media/graphics/game/tilesets/default/tags.png"),new ig.Image("media/graphics/game/tilesets/default/taxis.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png")]
});
ig.baked=!0;

ig.module("game.levels.0405").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
Level0405={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
},{
name:"terrain",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/terrain.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,9,10,10,10,10,10,10,11,0,0,0],[9,13,13,13,13,13,13,13,13,10,11,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,
13,13,13,13,13,13,13,13,13,14,0],[2,3,13,13,13,3,3,13,13,13,14,0],[0,0,2,3,4,0,0,2,3,3,4,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"road",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/road.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,8,2,7,2,9,0,0,0,0],[0,8,2,1,
2,1,2,1,2,9,0,0],[0,3,0,3,0,3,0,3,0,3,0,0],[12,1,2,1,2,1,2,1,2,1,13,0],[0,3,0,3,0,3,0,3,0,3,0,0],[12,1,2,1,2,1,2,1,2,1,13,0],[0,3,0,3,0,3,0,3,0,3,0,0],[0,10,2,6,2,6,2,6,2,11,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"buildings",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/buildings.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,
0,0,0,0,0],[0,0,0,0,33,34,35,0,0,0,0,0],[0,0,0,0,42,43,44,0,0,0,0,0],[0,0,0,0,51,52,53,0,64,65,0,0],[0,0,0,0,0,0,0,0,73,74,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,19,0,0,0,4,0,0,0,0,0],[0,0,0,0,0,0,13,0,0,0,0,0],[0,0,0,0,0,0,22,0,0,0,0,0],[0,0,1,0,8,0,0,0,66,0,0,0],[0,0,10,0,17,0,0,0,75,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"customers",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/customer.png",
repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,2,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,6,0,0],[0,3,0,0,0,0,0,5,0,4,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,6,0,0,0,0,0,1,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"tags",width:12,
height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/tags.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,6,0,5,0,0,0,0,0],[0,0,0,0,0,0,0,0,5,0,0,0],[0,0,0,0,0,2,0,0,0,0,0,0],[0,0,6,0,0,0,0,0,0,3,0,0],[0,3,0,0,0,0,0,2,0,2,0,0],[0,0,0,0,0,0,5,0,0,0,0,0],[0,0,0,3,0,0,0,0,0,2,0,0],[0,0,6,0,0,0,0,0,5,0,
0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"taxis",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/taxis.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[21,0,0,0,0,0,0,
0,0,0,33,0],[0,0,0,0,0,0,0,0,0,0,0,0],[37,0,0,0,0,0,0,0,0,0,17,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints1",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,
0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,12,2,0,0],[0,0,0,0,0,0,0,0,0,4,0,0],[0,6,13,0,0,0,0,0,0,4,0,0],[0,4,0,0,0,0,0,0,0,4,0,0],[1,7,1,2,0,0,0,6,1,8,1,0],[0,4,0,4,0,0,0,4,0,4,0,0],[0,5,1,3,0,0,0,5,1,3,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints2",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,6,13,0,12,2,0,0,0,0],[0,6,1,1,1,2,0,4,0,0,0,0],[0,4,0,4,0,4,0,4,0,0,0,0],[1,3,0,5,1,7,1,7,1,1,1,0],[0,0,0,0,0,4,0,4,0,0,0,0],[0,0,0,0,0,5,1,3,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level0405Resources=[new ig.Image("media/graphics/game/bg.jpg"),new ig.Image("media/graphics/game/tilesets/default/terrain.png"),
new ig.Image("media/graphics/game/tilesets/default/road.png"),new ig.Image("media/graphics/game/tilesets/default/buildings.png"),new ig.Image("media/graphics/game/tilesets/default/customer.png"),new ig.Image("media/graphics/game/tilesets/default/tags.png"),new ig.Image("media/graphics/game/tilesets/default/taxis.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png")]
});
ig.baked=!0;

ig.module("game.levels.0501").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
Level0501={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
},{
name:"terrain",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/terrain.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[9,10,10,10,10,10,10,10,10,10,11,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,
13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,3,4,0],[3,3,3,3,3,3,3,3,4,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"road",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/road.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,8,2,9,0,0,14,0],[8,7,9,0,0,3,0,3,0,0,3,0],[5,1,1,2,2,1,2,
1,2,7,4,0],[5,6,1,2,2,1,2,1,2,1,11,0],[3,0,3,0,0,3,0,3,0,3,0,0],[10,2,1,2,2,1,2,1,2,1,13,0],[0,0,3,0,0,3,0,3,0,3,0,0],[0,0,3,0,0,3,0,3,0,3,0,0],[0,0,10,2,2,1,2,1,2,11,0,0],[0,0,0,0,0,3,0,3,0,0,0,0],[0,0,0,0,0,10,2,11,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"buildings",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/buildings.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,
0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[13,1,81,2,3,81,81,81,81,81,0,0],[22,10,81,11,12,81,0,81,13,81,0,0],[0,0,81,20,21,81,0,81,22,81,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,66,0,0,0,0,14,0,0,0,0,0],[0,75,0,81,81,0,23,0,0,0,0,0],[0,0,0,13,81,0,0,0,0,0,0,0],[0,0,72,22,81,0,0,0,1,0,0,0],[0,13,72,72,72,0,0,0,10,0,0,0],[0,22,0,0,8,0,8,0,0,0,0,0],[0,0,0,0,17,0,17,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"customers",width:12,height:16,linkWithCollision:!1,visible:1,
tilesetName:"media/graphics/game/tilesets/default/customer.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,3,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,2,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,4,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,5,0,0,0,0,0],[0,0,
0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"tags",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/tags.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,1,0,0,0,0,0],[4,6,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,1,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,3,0,0],[0,4,0,0,0,0,4,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,1,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"taxis",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/taxis.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,13,0],[0,0,45,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,
0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,1,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints1",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,
0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,4,0],[11,11,4,0,0,0,0,0,0,0,4,0],[4,5,9,1,1,1,1,1,1,2,4,0],[5,1,7,1,1,1,1,1,1,7,3,0],[0,0,4,0,0,0,0,0,0,4,0,0],[0,0,4,0,0,0,0,0,0,4,0,0],[0,0,4,0,0,0,0,0,0,4,0,0],[0,0,4,0,0,0,0,0,0,4,0,0],[0,0,5,1,1,1,1,1,1,3,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints2",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",
repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,6,1,2,0,0,0,0],[0,0,0,0,0,4,0,4,0,0,0,0],[0,0,0,0,0,4,0,4,0,0,0,0],[0,0,0,0,0,4,0,4,0,0,0,0],[0,0,0,0,0,4,0,4,0,0,0,0],[0,12,1,1,1,7,1,8,1,1,1,0],[0,0,0,0,0,4,0,4,0,0,0,0],[0,0,0,0,0,4,0,4,0,0,0,0],[0,0,0,0,0,4,0,4,0,0,0,0],[0,0,0,0,0,4,0,4,0,0,0,0],[0,0,0,0,0,5,1,3,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level0501Resources=
[new ig.Image("media/graphics/game/bg.jpg"),new ig.Image("media/graphics/game/tilesets/default/terrain.png"),new ig.Image("media/graphics/game/tilesets/default/road.png"),new ig.Image("media/graphics/game/tilesets/default/buildings.png"),new ig.Image("media/graphics/game/tilesets/default/customer.png"),new ig.Image("media/graphics/game/tilesets/default/tags.png"),new ig.Image("media/graphics/game/tilesets/default/taxis.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png")]
});

ig.baked=!0;

ig.module("game.levels.0502").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
Level0502={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
},{
name:"terrain",width:12,height:16,linkWithCollision:!1,visible:1,
tilesetName:"media/graphics/game/tilesets/default/terrain.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[9,10,10,10,10,3,3,3,3,3,11,0],[12,13,13,13,13,0,0,0,0,0,14,0],[12,13,13,13,13,0,0,0,0,0,14,0],[12,13,13,13,13,0,0,0,0,0,14,0],[12,13,13,13,13,3,3,3,3,3,14,0],[12,13,13,13,13,0,0,0,0,0,14,0],[12,13,13,13,13,3,3,3,3,3,14,0],[12,13,13,13,13,0,0,0,0,0,14,0],[12,13,13,13,13,0,0,0,0,0,14,0],[12,13,
13,13,13,0,0,0,0,0,14,0],[3,3,3,3,3,3,3,3,3,3,4,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"road",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/road.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[8,2,7,2,7,2,2,2,2,2,9,0],[3,0,3,0,3,0,0,0,0,0,3,0],[5,2,1,2,4,0,0,0,0,0,3,0],[3,0,3,0,3,0,0,0,0,0,3,0],[5,2,1,2,1,2,2,2,2,2,4,
0],[3,0,3,0,3,0,0,0,0,0,3,0],[5,2,1,2,1,2,2,2,2,2,4,0],[3,0,3,0,3,0,0,0,0,0,3,0],[5,2,1,2,4,0,0,0,0,0,3,0],[3,0,3,0,3,0,0,0,0,0,3,0],[10,2,6,2,6,2,2,2,2,2,11,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"buildings",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/buildings.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,4,0,0,0,0,0,0,0,0,0,0],[0,13,0,
8,0,0,0,0,0,0,0,0],[0,22,0,17,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,19,0,0,0,0,0,0,0,0,0,0],[0,0,0,1,0,0,0,0,0,0,0,0],[0,0,0,10,0,0,0,0,0,0,0,0],[0,13,0,0,0,0,0,0,0,0,0,0],[0,22,0,19,0,0,0,0,0,0,0,0],[0,66,0,0,0,0,0,0,0,0,0,0],[0,75,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"customers",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/customer.png",repeat:!1,preRender:!1,distance:"1",
tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,6,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,1,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[2,0,0,0,0,0,0,5,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"tags",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/tags.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,1,0,0,0,0,0,0,0,0,0],[0,4,0,0,0,0,0,0,0,0,0,0],[0,0,3,0,0,0,0,0,0,0,0,0],[0,4,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[1,0,0,6,0,0,0,1,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,4,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"taxis",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/taxis.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,33,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,
0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[5,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints1",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,6,1,1,1,1,1,1,0],[0,0,0,0,4,0,0,0,0,0,0,0],[0,0,6,1,3,0,
0,0,0,0,0,0],[0,0,4,0,0,0,0,0,0,0,0,0],[0,0,5,1,2,0,0,0,0,0,0,0],[0,0,0,0,4,0,0,0,0,0,0,0],[0,0,0,12,3,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints2",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,
0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[6,1,2,0,0,0,0,0,0,0,0,0],[4,0,4,0,0,0,0,0,0,0,0,0],[4,12,3,0,0,0,0,0,0,0,0,0],[4,0,0,0,0,0,0,0,0,0,0,0],[5,1,2,0,0,0,0,0,0,0,0,0],[0,0,4,0,0,0,0,0,0,0,0,0],[6,1,3,0,6,1,1,1,1,1,2,0],[4,0,0,0,4,0,0,0,0,0,4,0],[5,1,1,1,3,0,0,0,0,0,4,0],[0,0,0,0,0,0,0,0,0,0,4,0],[1,1,1,1,1,1,1,1,1,1,3,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level0502Resources=[new ig.Image("media/graphics/game/bg.jpg"),new ig.Image("media/graphics/game/tilesets/default/terrain.png"),
new ig.Image("media/graphics/game/tilesets/default/road.png"),new ig.Image("media/graphics/game/tilesets/default/buildings.png"),new ig.Image("media/graphics/game/tilesets/default/customer.png"),new ig.Image("media/graphics/game/tilesets/default/tags.png"),new ig.Image("media/graphics/game/tilesets/default/taxis.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png")]
});
ig.baked=!0;

ig.module("game.levels.0503").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
Level0503={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
},{
name:"terrain",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/terrain.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[9,11,0,9,10,10,10,11,0,9,11,0],[2,13,10,13,13,13,13,13,10,13,4,0],[0,13,13,13,13,13,13,13,13,13,0,0],[6,13,13,13,13,13,13,13,13,13,7,0],[0,13,13,13,13,13,13,13,13,13,0,0],[0,13,13,13,13,13,13,13,13,13,0,0],[0,13,13,13,13,13,13,13,13,13,0,0],[6,13,13,13,13,13,13,13,13,13,7,0],[0,13,
13,13,13,13,13,13,13,13,0,0],[9,13,3,3,3,3,3,3,3,13,11,0],[2,4,0,0,0,0,0,0,0,2,4,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"road",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/road.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[8,9,0,0,0,0,0,0,0,8,9,0],[10,1,2,7,2,7,2,7,2,1,11,0],[0,3,0,3,0,3,0,3,0,3,0,0],[12,1,2,1,2,1,
2,1,2,1,13,0],[0,3,0,3,0,3,0,3,0,3,0,0],[0,5,2,1,2,1,2,1,2,4,0,0],[0,3,0,3,0,3,0,3,0,3,0,0],[12,1,2,1,2,1,2,1,2,1,13,0],[0,3,0,3,0,3,0,3,0,3,0,0],[8,1,2,6,2,6,2,6,2,1,9,0],[10,11,0,0,0,0,0,0,0,10,11,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"buildings",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/buildings.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,81,81,0,0,0,0,0,0],[0,0,81,2,3,0,81,
81,0,0,0,0],[0,0,81,11,12,0,1,9,0,0,0,0],[0,0,0,20,21,81,10,18,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,37,0,19,0,0,0,0,0,0,0],[0,0,0,0,0,0,13,0,0,0,0,0],[0,0,0,0,27,0,22,0,0,0,0,0],[0,0,1,0,66,0,0,0,0,0,0,0],[0,0,10,0,75,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,13,0,0,0],[0,0,0,0,28,0,0,0,22,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"customers",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/customer.png",
repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,3,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,6,0,0,0,0,0,0,0,0,0,0],[0,1,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,2,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,4,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"tags",width:12,
height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/tags.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,3,0],[0,0,0,0,6,0,4,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,2,0,0,5,0,0,0,0,0,0,0],[0,3,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,5,0,6,0,0,0,0,0,0,0],[0,0,0,2,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,
0,0],[0,0,0,0,0,0,0,0,0,0,1,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"taxis",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/taxis.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[21,0,0,0,0,0,0,0,0,0,33,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,
0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[37,0,0,0,0,0,0,0,0,0,1,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints1",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,6,
1,1,13,6,13,0,0,0,0,0],[0,4,0,0,0,4,0,0,0,0,0,0],[0,4,0,0,0,4,0,0,0,0,0,0],[0,4,0,0,0,4,0,0,0,0,0,0],[0,4,0,0,0,4,0,0,0,0,0,0],[0,4,0,0,0,4,0,0,0,0,0,0],[1,3,0,0,0,4,0,0,0,6,1,0],[0,0,0,0,0,4,0,0,0,4,0,0],[0,0,0,0,0,5,1,1,1,7,2,0],[0,0,0,0,0,0,0,0,0,5,3,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints2",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,6,2,0],[0,0,0,0,0,0,0,6,1,7,3,0],[0,0,0,0,0,0,0,4,0,4,0,0],[1,1,1,1,1,1,1,9,1,9,1,0],[0,0,0,0,0,0,0,4,0,4,0,0],[0,0,0,6,1,1,1,3,0,4,0,0],[0,0,0,4,0,0,0,0,0,4,0,0],[0,6,13,4,12,1,1,1,1,3,0,0],[0,4,0,4,0,0,0,0,0,0,0,0],[0,5,1,3,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level0503Resources=[new ig.Image("media/graphics/game/bg.jpg"),new ig.Image("media/graphics/game/tilesets/default/terrain.png"),
new ig.Image("media/graphics/game/tilesets/default/road.png"),new ig.Image("media/graphics/game/tilesets/default/buildings.png"),new ig.Image("media/graphics/game/tilesets/default/customer.png"),new ig.Image("media/graphics/game/tilesets/default/tags.png"),new ig.Image("media/graphics/game/tilesets/default/taxis.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png")]
});
ig.baked=!0;

ig.module("game.levels.0504").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
Level0504={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
},{
name:"terrain",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/terrain.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[9,10,10,10,10,10,10,10,10,10,11,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],
[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,3,4,0],[3,3,3,3,3,3,3,3,4,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"road",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/road.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,14,0,0,0,0,0,0,14,0,0],[8,2,1,2,7,7,2,7,7,6,9,0],
[3,0,3,0,5,4,0,5,4,0,3,0],[10,2,1,2,1,1,7,6,1,2,11,0],[0,0,3,0,3,5,4,0,3,0,0,0],[8,2,1,7,6,1,6,7,4,0,0,0],[3,0,3,3,0,3,0,5,6,9,0,0],[10,7,6,1,2,1,2,4,0,5,13,0],[0,3,0,3,0,3,0,5,2,11,0,0],[12,6,2,6,2,6,2,11,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"buildings",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/buildings.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,
0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,2,3,0,0,0],[0,1,0,0,13,0,0,11,12,0,0,0],[0,10,0,0,22,0,0,20,21,0,0,0],[0,0,0,1,0,0,13,0,0,0,0,0],[0,0,0,10,0,0,22,0,0,81,0,0],[0,13,0,0,0,0,0,0,0,0,0,0],[0,22,0,0,0,0,0,0,0,14,0,0],[0,8,0,0,0,0,0,0,0,23,0,0],[0,17,0,0,81,0,0,0,66,0,19,0],[0,0,0,0,66,0,1,0,75,0,0,0],[0,0,0,0,75,0,10,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"customers",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/customer.png",
repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[5,0,0,0,0,2,0,0,3,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,4,0,0,0,0,0],[1,0,0,0,6,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"tags",width:12,
height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/tags.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[3,0,0,0,0,2,0,5,2,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,6,0,0,5,0,0,0,0,0],[0,0,0,0,0,0,2,0,0,0,0,0],[1,0,0,0,2,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,5,0,
0,0],[0,0,0,0,4,0,5,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"taxis",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/taxis.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,29,0,0,0,0,0,0,45,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,
0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[5,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints1",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,4,
0,0,0,0,0,0,0,0,0],[0,0,5,1,1,1,1,1,2,0,0,0],[0,0,0,0,0,0,0,0,4,0,0,0],[0,0,0,0,0,0,6,1,3,0,0,0],[0,0,0,0,0,0,10,0,0,0,0,0],[6,1,2,0,0,0,0,0,0,0,0,0],[4,0,4,0,0,0,0,0,0,0,0,0],[5,2,5,2,0,0,0,0,0,0,0,0],[0,4,0,4,0,0,0,0,0,0,0,0],[1,3,0,5,13,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints2",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,4,0,0],[6,1,2,0,0,0,0,0,0,5,2,0],[4,0,4,0,0,0,0,0,0,0,4,0],[5,1,7,13,6,2,0,0,6,1,3,0],[0,0,4,0,4,5,3,0,4,0,0,0],[0,0,5,2,5,2,0,6,3,0,0,0],[0,0,0,4,0,4,0,4,0,0,0,0],[0,0,0,5,1,7,1,3,0,0,0,0],[0,0,0,0,0,4,0,6,13,0,0,0],[0,0,0,0,0,5,1,3,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level0504Resources=[new ig.Image("media/graphics/game/bg.jpg"),new ig.Image("media/graphics/game/tilesets/default/terrain.png"),
new ig.Image("media/graphics/game/tilesets/default/road.png"),new ig.Image("media/graphics/game/tilesets/default/buildings.png"),new ig.Image("media/graphics/game/tilesets/default/customer.png"),new ig.Image("media/graphics/game/tilesets/default/tags.png"),new ig.Image("media/graphics/game/tilesets/default/taxis.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png")]
});
ig.baked=!0;

ig.module("game.levels.0505").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
Level0505={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
},{
name:"terrain",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/terrain.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[9,3,11,0,9,10,11,0,9,3,11,0],[12,0,2,3,10,3,10,3,4,0,14,0],[2,11,0,0,13,0,13,0,0,9,4,0],[0,13,13,13,13,3,13,13,13,13,0,0],[9,13,13,13,13,0,13,13,13,13,11,0],[12,13,13,13,13,0,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,
13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[3,3,3,3,3,3,3,3,3,3,4,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"road",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/road.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[8,2,9,0,8,7,9,0,8,2,9,0],[3,0,10,2,1,6,1,2,11,0,3,0],[10,9,0,0,3,0,3,0,0,8,11,0],[0,5,2,2,1,2,
1,2,2,4,0,0],[8,11,0,0,3,0,3,0,0,10,9,0],[3,0,0,0,3,0,3,0,0,0,3,0],[10,9,0,8,1,7,1,9,0,8,11,0],[0,5,2,6,1,6,1,6,2,4,0,0],[8,11,0,0,3,0,3,0,0,10,9,0],[3,0,8,2,4,0,5,2,9,0,3,0],[10,2,11,0,10,2,11,0,10,2,11,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"buildings",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/buildings.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,
0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,2,3,0,0,0,0,0,0,0,0],[0,0,11,12,0,0,0,13,72,66,0,0],[0,0,20,21,0,0,0,22,72,75,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,1,0,0,4,0,0,0,0,0,0],[0,66,10,0,0,13,0,0,0,9,0,0],[0,75,0,0,0,22,0,0,0,18,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"customers",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/customer.png",
repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,5,0,0,0,0,0,0],[0,0,0,0,0,0,6,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,2,0,4,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"tags",width:12,
height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/tags.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,3,0,0,0,0,0,0],[0,0,0,0,0,0,2,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,3,0,3,0,5,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,6,0,0,0,0,0,0,0,
0,0],[0,6,0,0,0,6,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"taxis",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/taxis.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[38,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,
0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[21,0,0,0,0,0,0,0,0,0,33,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints1",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[6,1,2,0,6,2,0,0,0,0,0,0],[4,0,5,
1,7,3,0,0,0,0,0,0],[4,0,0,0,4,0,0,0,0,0,0,0],[0,0,0,0,4,0,0,0,0,0,0,0],[0,0,0,0,4,0,0,0,0,0,0,0],[0,0,0,0,4,0,0,0,0,0,0,0],[0,0,0,0,10,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints2",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,6,1,2,0],[0,0,0,0,0,0,6,1,3,0,4,0],[0,0,0,0,0,0,4,0,0,6,3,0],[0,0,0,0,0,0,4,0,0,4,0,0],[0,0,0,0,0,0,4,0,0,5,2,0],[0,0,0,0,0,0,4,0,0,0,4,0],[0,0,0,0,5,1,7,2,0,12,3,0],[0,6,1,1,1,1,8,3,0,0,0,0],[6,3,0,0,0,0,4,0,0,0,0,0],[4,0,6,1,2,0,4,0,0,0,0,0],[4,12,3,0,5,1,3,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level0505Resources=[new ig.Image("media/graphics/game/bg.jpg"),new ig.Image("media/graphics/game/tilesets/default/terrain.png"),
new ig.Image("media/graphics/game/tilesets/default/road.png"),new ig.Image("media/graphics/game/tilesets/default/buildings.png"),new ig.Image("media/graphics/game/tilesets/default/customer.png"),new ig.Image("media/graphics/game/tilesets/default/tags.png"),new ig.Image("media/graphics/game/tilesets/default/taxis.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png")]
});
ig.baked=!0;

ig.module("game.levels.0601").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
Level0601={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
},{
name:"terrain",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/terrain.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[9,10,10,3,10,10,10,3,10,10,11,0],[12,13,14,0,12,13,14,0,12,13,14,0],[12,3,13,3,3,13,3,3,13,3,14,0],[12,0,12,0,0,13,0,0,14,0,14,0],[12,10,13,0,0,13,0,0,13,10,14,0],[12,13,13,10,10,13,10,10,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,3,3,13,13,13,13,13,13,13,14,0],[12,0,0,12,
13,13,13,13,13,13,14,0],[12,0,0,12,13,13,13,13,13,13,14,0],[2,3,3,3,3,3,3,3,3,3,4,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"road",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/road.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[8,2,7,2,7,2,7,2,7,2,9,0],[3,0,3,0,3,0,3,0,3,0,3,0],[5,2,1,2,6,7,6,2,1,2,4,0],[3,0,3,0,0,3,0,
0,3,0,3,0],[5,2,4,0,0,3,0,0,5,2,4,0],[3,0,10,2,2,1,2,2,11,0,3,0],[3,0,0,0,0,3,0,0,0,0,3,0],[5,2,2,9,0,3,0,0,0,0,3,0],[3,0,0,3,0,3,0,0,0,0,3,0],[3,0,0,3,0,3,0,0,0,0,3,0],[10,2,2,6,2,6,2,2,2,2,11,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"buildings",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/buildings.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,
0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,1,0,0,0,66,0,0,0,1,0,0],[0,10,0,0,0,75,0,0,0,10,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,4,0,0,0,0,0,0,0,0,0,0],[0,13,0,0,0,0,0,0,0,9,0,0],[0,22,0,0,0,0,49,50,0,18,0,0],[0,0,0,0,0,0,58,59,81,0,0,0],[0,0,0,0,8,0,67,68,81,13,0,0],[0,0,0,0,17,0,76,77,81,22,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"customers",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/customer.png",
repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,6,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,4,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[1,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,2,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"tags",width:12,
height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/tags.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,3,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,6,0,0,0,4,0,0,0,6,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,1,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[3,6,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,
0,0],[0,0,0,0,0,3,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"taxis",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/taxis.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[37,0,0,0,0,0,0,0,0,0,1,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,
0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[37,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints1",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[4,0,0,0,0,0,0,0,6,1,1,0],[4,0,0,
0,0,0,0,0,4,0,0,0],[4,0,6,1,1,13,0,0,4,0,0,0],[4,0,4,0,0,0,0,0,4,0,0,0],[4,0,4,0,0,0,0,0,4,0,0,0],[4,0,5,1,1,1,1,1,3,0,0,0],[4,0,0,0,0,0,0,0,0,0,0,0],[5,13,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints2",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,6,1,1,1,2,0,0,0,0,0],[0,0,4,0,0,0,4,0,0,0,0,0],[0,12,3,0,0,0,5,1,1,1,2,0],[0,0,0,0,0,0,0,0,0,0,4,0],[0,0,0,0,0,0,0,0,0,0,4,0],[0,0,0,0,0,0,0,0,0,0,4,0],[0,0,0,0,0,0,0,0,0,0,4,0],[0,0,0,0,0,0,0,0,0,0,4,0],[0,0,0,0,0,0,0,0,0,0,4,0],[0,0,0,0,0,0,0,0,0,0,4,0],[1,1,1,1,1,1,1,1,1,1,3,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level0601Resources=[new ig.Image("media/graphics/game/bg.jpg"),new ig.Image("media/graphics/game/tilesets/default/terrain.png"),
new ig.Image("media/graphics/game/tilesets/default/road.png"),new ig.Image("media/graphics/game/tilesets/default/buildings.png"),new ig.Image("media/graphics/game/tilesets/default/customer.png"),new ig.Image("media/graphics/game/tilesets/default/tags.png"),new ig.Image("media/graphics/game/tilesets/default/taxis.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png")]
});
ig.baked=!0;

ig.module("game.levels.0602").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
Level0602={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
},{
name:"terrain",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/terrain.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[9,3,10,10,10,10,3,3,10,3,11,0],[12,0,13,13,13,13,0,0,13,0,14,0],[12,0,13,13,13,13,0,0,13,0,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],
[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,10,14,0],[2,3,3,3,3,3,3,3,3,3,4,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"road",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/road.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[8,2,7,2,2,7,2,2,7,2,9,0],[3,0,3,0,0,3,0,0,3,0,3,0],[3,0,3,0,0,3,0,0,3,0,3,0],
[5,2,1,2,2,1,2,2,6,2,4,0],[3,0,3,0,0,3,0,0,0,0,3,0],[5,2,1,2,2,1,2,7,2,2,4,0],[3,0,3,0,0,3,0,3,0,0,3,0],[3,0,5,2,2,1,2,6,9,0,3,0],[3,0,3,0,0,3,0,0,5,2,4,0],[3,0,3,0,0,3,0,0,3,0,3,0],[10,2,6,2,2,6,2,2,6,2,11,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"buildings",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/buildings.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,
0,0,0,0,0,0,0],[0,0,0,49,50,0,0,0,0,0,0,0],[0,0,0,58,59,0,0,0,0,0,0,0],[0,0,0,67,68,0,0,0,0,0,0,0],[0,4,0,76,77,0,0,0,0,4,0,0],[0,13,0,0,0,0,0,0,0,13,0,0],[0,22,0,37,0,0,0,28,0,22,0,0],[0,0,0,0,66,0,1,0,0,0,0,0],[0,0,0,0,75,0,10,0,0,0,0,0],[0,8,0,0,0,0,0,0,0,0,0,0],[0,17,0,14,0,0,13,0,0,66,0,0],[0,0,0,23,0,0,22,0,0,75,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"customers",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/customer.png",
repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,6,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,4,0,0,0,0,5,0],[0,0,0,0,0,0,0,0,0,0,0,0],[3,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,1,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,2,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"tags",width:12,
height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/tags.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,3,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,6,0,3,0,0,0,0,3,0],[0,0,0,0,0,0,0,0,0,0,0,0],[1,4,0,0,0,0,0,0,0,6,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,6,1,4,0,0,0,0,0],[0,0,0,0,0,0,0,0,1,0,0,0],[0,0,0,0,0,0,0,0,0,0,
0,0],[0,0,0,0,0,0,0,0,0,4,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"taxis",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/taxis.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,33,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,
0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[5,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints1",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,
0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[6,1,2,0,0,0,0,0,0,0,0,0],[4,0,4,0,0,0,0,0,0,0,0,0],[4,0,4,0,0,6,1,1,2,0,0,0],[4,0,4,0,0,4,0,0,4,0,0,0],[4,0,4,0,0,4,0,0,4,0,0,0],[4,0,5,1,1,3,0,0,5,13,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints2",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,4,0],[0,0,0,0,0,0,0,0,0,0,4,0],[0,0,0,0,0,0,0,0,0,0,4,0],[0,0,6,1,1,2,0,0,0,0,4,0],[0,0,4,0,0,4,0,0,0,0,4,0],[0,0,5,1,1,7,1,1,1,1,3,0],[0,0,0,0,0,4,0,0,0,0,0,0],[0,0,0,0,12,3,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level0602Resources=[new ig.Image("media/graphics/game/bg.jpg"),new ig.Image("media/graphics/game/tilesets/default/terrain.png"),
new ig.Image("media/graphics/game/tilesets/default/road.png"),new ig.Image("media/graphics/game/tilesets/default/buildings.png"),new ig.Image("media/graphics/game/tilesets/default/customer.png"),new ig.Image("media/graphics/game/tilesets/default/tags.png"),new ig.Image("media/graphics/game/tilesets/default/taxis.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png")]
});
ig.baked=!0;

ig.module("game.levels.0603").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
Level0603={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
},{
name:"terrain",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/terrain.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,9,10,10,10,10,11,0],[6,10,10,10,10,13,13,13,13,13,14,0],[0,12,13,13,13,13,13,13,13,13,14,0],[0,12,13,13,13,13,13,13,13,13,14,0],[0,12,13,13,13,13,13,13,13,13,14,0],[0,12,13,13,13,13,13,13,13,13,14,0],[6,13,13,13,13,13,13,13,13,13,14,0],[0,12,13,13,13,13,13,13,13,13,14,0],
[0,12,13,13,13,13,13,13,13,13,14,0],[0,12,13,13,13,13,13,13,13,13,4,0],[0,2,3,3,3,3,3,3,3,4,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"road",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/road.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[12,7,2,7,2,7,2,7,7,9,0,0],[0,3,0,3,0,3,0,5,1,1,9,0],[0,
5,2,1,2,1,2,1,6,1,11,0],[0,3,0,3,0,3,0,3,0,3,0,0],[0,3,0,3,0,3,0,3,0,3,0,0],[12,1,2,1,2,1,2,1,2,1,13,0],[0,3,0,3,0,3,0,3,0,3,0,0],[0,5,2,1,2,1,2,1,2,4,0,0],[0,3,0,3,0,3,0,3,0,3,0,0],[0,10,2,6,2,6,2,6,2,11,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"buildings",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/buildings.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,49,50,0,0,0],[0,0,0,0,
0,0,0,58,59,0,0,0],[0,0,0,0,0,0,0,67,68,0,0,0],[0,0,0,0,0,0,0,76,77,0,1,0],[0,0,0,0,0,0,0,0,0,0,10,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,4,0,0,0,0,0,0,0],[0,0,1,0,13,0,66,0,9,0,0,0],[0,0,10,0,22,0,75,0,18,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,37,0,0,0,0,0],[0,0,8,0,0,0,0,0,0,0,0,0],[0,0,17,0,19,0,19,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"customers",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/customer.png",
repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,4,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,6,0,0,0],[0,0,0,2,0,1,0,0,0,3,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,5,0,0,0,0,0,0,0,4,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,3,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"tags",width:12,
height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/tags.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,3,0,0,0,0,0,6,0,0,0,0],[0,0,0,0,0,0,0,0,1,0,4,0],[0,0,0,2,0,1,0,0,0,3,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,2,6,0,5,0,4,0,0,1,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,6,3,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,
0,0],[0,0,0,0,5,0,4,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"taxis",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/taxis.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[37,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,
0,0,0,0,0],[21,0,0,0,0,0,0,0,0,0,1,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints1",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,
1,1,1,1,13,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,6,1,2,0,0,0,0,0,0,0,0],[0,4,0,4,0,0,0,0,0,0,0,0],[0,4,0,4,0,0,0,0,0,0,0,0],[1,3,0,4,12,2,0,0,0,0,0,0],[0,0,0,4,0,4,0,0,0,0,0,0],[0,0,0,4,0,4,0,0,0,0,0,0],[0,0,0,4,0,4,0,0,0,0,0,0],[0,0,0,5,1,3,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints2",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,1,1,2,0,0],[0,0,0,0,0,0,0,6,1,7,2,0],[0,0,0,0,0,6,1,8,1,7,3,0],[0,0,0,0,0,4,0,4,0,4,0,0],[0,0,0,0,0,4,0,4,0,4,0,0],[0,6,13,0,0,5,1,7,1,7,1,0],[0,4,0,0,0,0,0,4,0,4,0,0],[0,5,1,1,1,1,1,7,1,3,0,0],[0,0,0,0,0,0,0,4,0,0,0,0],[0,0,0,0,0,0,12,3,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level0603Resources=[new ig.Image("media/graphics/game/bg.jpg"),new ig.Image("media/graphics/game/tilesets/default/terrain.png"),
new ig.Image("media/graphics/game/tilesets/default/road.png"),new ig.Image("media/graphics/game/tilesets/default/buildings.png"),new ig.Image("media/graphics/game/tilesets/default/customer.png"),new ig.Image("media/graphics/game/tilesets/default/tags.png"),new ig.Image("media/graphics/game/tilesets/default/taxis.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png")]
});
ig.baked=!0;

ig.module("game.levels.0604").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
Level0604={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
},{
name:"terrain",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/terrain.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[9,10,10,10,10,10,10,10,10,10,11,0],[12,10,10,10,10,10,10,10,10,10,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,
13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[3,3,3,3,3,3,3,3,3,3,4,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"road",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/road.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,8,2,7,2,2,2,7,2,9,0,0],[0,3,0,3,0,0,0,
3,0,3,0,0],[0,5,2,1,2,2,2,1,2,4,0,0],[0,3,0,3,0,0,0,3,0,3,0,0],[0,3,0,3,0,0,0,3,0,3,0,0],[0,3,0,3,0,0,0,3,0,3,0,0],[0,5,2,1,2,2,2,1,2,4,0,0],[0,3,0,3,0,0,0,3,0,3,0,0],[0,10,7,6,2,2,2,6,7,11,0,0],[0,0,15,0,0,0,0,0,15,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"buildings",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/buildings.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,49,50,0,0,0,0,
0,0],[0,0,0,0,58,59,0,0,0,0,0,0],[0,8,0,0,67,68,48,9,14,9,0,0],[0,17,0,0,76,77,57,18,23,18,0,0],[0,0,66,0,0,0,0,0,0,0,0,0],[0,0,75,0,0,0,0,0,81,0,0,0],[0,0,0,0,0,0,0,0,0,0,13,0],[9,0,0,0,33,34,35,0,0,0,22,0],[18,0,13,0,42,43,44,0,14,0,0,0],[0,0,22,0,51,52,53,0,23,0,0,0],[0,0,0,0,29,30,0,0,8,0,0,0],[0,0,28,0,38,39,0,0,17,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"customers",width:12,height:16,linkWithCollision:!1,visible:1,
tilesetName:"media/graphics/game/tilesets/default/customer.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,6,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,2,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,5,0,0,0,0],[0,0,0,0,0,0,0,0,3,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,
0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"tags",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/tags.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,4,0,0,6,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,4,0,0,0,3,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,
0,1,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,1,0,0,0,0],[0,0,0,0,4,0,0,0,1,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"taxis",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/taxis.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,
0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,41,0,0,0,0,0,9,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints1",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,
0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,12,2,0,0],[0,0,0,0,0,0,0,0,0,4,0,0],[0,0,0,6,1,1,1,1,1,3,0,0],[0,0,0,4,0,0,0,0,0,0,0,0],[0,0,0,4,0,0,0,0,0,0,0,0],[0,0,0,4,0,0,0,0,0,0,0,0],[0,0,0,4,0,0,0,0,0,0,0,0],[0,0,0,4,0,0,0,0,0,0,0,0],[0,0,6,3,0,0,0,0,0,0,0,0],[0,0,4,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints2",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",
repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,6,1,1,1,2,0,0,0,0],[0,0,0,4,0,0,0,4,0,0,0,0],[0,6,1,3,0,0,0,4,0,0,0,0],[0,4,0,0,0,0,0,4,0,0,0,0],[0,4,0,0,0,0,0,4,0,0,0,0],[0,4,0,0,0,0,0,4,0,0,0,0],[0,5,1,1,1,1,1,7,1,2,0,0],[0,0,0,0,0,0,0,4,0,4,0,0],[0,0,0,0,12,1,1,3,6,3,0,0],[0,0,0,0,0,0,0,0,4,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level0604Resources=
[new ig.Image("media/graphics/game/bg.jpg"),new ig.Image("media/graphics/game/tilesets/default/terrain.png"),new ig.Image("media/graphics/game/tilesets/default/road.png"),new ig.Image("media/graphics/game/tilesets/default/buildings.png"),new ig.Image("media/graphics/game/tilesets/default/customer.png"),new ig.Image("media/graphics/game/tilesets/default/tags.png"),new ig.Image("media/graphics/game/tilesets/default/taxis.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png")]
});

ig.baked=!0;

ig.module("game.levels.0605").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
Level0605={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
},{
name:"terrain",width:12,height:16,linkWithCollision:!1,visible:1,
tilesetName:"media/graphics/game/tilesets/default/terrain.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[9,10,10,10,10,10,10,10,10,10,11,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,
0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[3,3,3,3,3,3,3,3,3,3,4,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"road",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/road.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[8,2,7,2,7,2,7,2,7,2,9,0],[3,0,3,0,3,0,3,0,3,0,3,0],[5,2,1,2,1,2,1,2,1,2,4,
0],[3,0,3,0,3,0,3,0,3,0,3,0],[5,2,1,2,1,2,1,2,1,2,4,0],[3,0,3,0,3,0,3,0,3,0,3,0],[5,2,1,2,1,2,1,2,1,2,4,0],[3,0,3,0,3,0,3,0,3,0,3,0],[5,2,1,2,1,2,1,2,1,2,4,0],[3,0,3,0,3,0,3,0,3,0,3,0],[10,2,6,2,6,2,6,2,6,2,11,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"buildings",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/buildings.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,
0,0,0,0,0,0,0,0,0],[0,0,0,4,0,0,0,0,0,0,0,0],[0,66,0,13,0,1,0,66,0,9,0,0],[0,75,0,22,0,10,0,75,0,18,0,0],[0,0,0,14,0,0,0,0,0,0,0,0],[0,0,81,23,0,0,0,0,0,4,0,0],[0,1,0,0,0,0,0,66,0,13,0,0],[0,10,0,0,0,0,0,75,0,22,0,0],[0,0,0,14,0,14,0,14,0,14,0,0],[0,0,0,23,81,23,81,23,81,23,0,0],[0,8,0,0,0,0,0,0,0,0,0,0],[0,17,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"customers",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/customer.png",
repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,4,0,0,0,0,0],[0,0,0,0,1,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,5,0,6,0,0,0,0,0],[0,0,0,0,0,2,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,3,0,0,0],[0,0,0,6,0,4,0,0,0,0,0,0],[3,0,2,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,1,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,5,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"tags",width:12,
height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/tags.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,1,0,0,0,0,0],[0,0,0,0,1,0,0,0,0,0,0,0],[0,6,0,6,0,4,0,4,0,0,0,0],[0,0,0,0,3,0,1,0,0,0,0,0],[0,0,0,4,0,3,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,1,0,0,0],[0,4,0,3,0,1,0,6,0,4,0,0],[3,0,3,0,0,0,0,0,0,0,0,0],[0,0,0,6,0,6,0,6,3,6,0,0],[0,0,0,0,0,0,0,0,0,0,
0,0],[0,0,0,0,0,0,0,3,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"taxis",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/taxis.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[5,0,0,0,0,0,0,0,0,0,33,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,
0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[37,0,0,0,0,0,0,0,0,0,1,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints1",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,4,0],[0,0,0,
0,0,0,0,0,0,0,4,0],[6,1,1,1,2,0,0,0,6,1,3,0],[4,0,0,0,4,0,0,0,4,0,0,0],[4,0,0,0,5,1,1,1,8,1,2,0],[4,0,0,0,0,0,0,0,4,0,4,0],[4,0,0,0,0,0,0,0,5,13,4,0],[4,0,0,0,0,0,0,0,0,0,4,0],[5,1,1,13,0,0,0,0,0,0,4,0],[0,0,0,0,0,0,0,0,0,0,4,0],[0,0,0,0,0,0,0,0,0,0,4,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints2",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,2,0,6,1,2,0,0,0],[0,0,0,0,4,0,4,0,4,0,0,0],[0,0,0,0,5,1,8,1,3,0,0,0],[0,0,0,0,0,0,4,0,0,0,0,0],[0,0,6,1,2,0,4,0,0,0,0,0],[0,0,4,0,4,0,4,0,0,0,0,0],[0,12,8,1,9,1,8,1,2,0,0,0],[0,0,4,0,4,0,4,0,4,0,0,0],[0,0,4,1,8,1,7,1,9,13,0,0],[0,0,4,0,4,0,4,0,4,0,0,0],[0,0,5,1,3,0,5,1,3,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level0605Resources=[new ig.Image("media/graphics/game/bg.jpg"),new ig.Image("media/graphics/game/tilesets/default/terrain.png"),
new ig.Image("media/graphics/game/tilesets/default/road.png"),new ig.Image("media/graphics/game/tilesets/default/buildings.png"),new ig.Image("media/graphics/game/tilesets/default/customer.png"),new ig.Image("media/graphics/game/tilesets/default/tags.png"),new ig.Image("media/graphics/game/tilesets/default/taxis.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png")]
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.jukebox","plugins.director","plugins.impact-storage","plugins.webaudio-music-player","plugins.fakeLocalStorage","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.levels.opening",
"game.levels.home","game.levels.game","game.levels.0101","game.levels.0102","game.levels.0103","game.levels.0104","game.levels.0105","game.levels.0201","game.levels.0202","game.levels.0203","game.levels.0204","game.levels.0205","game.levels.0301","game.levels.0302","game.levels.0303","game.levels.0304","game.levels.0305","game.levels.0401","game.levels.0402","game.levels.0403","game.levels.0404","game.levels.0405","game.levels.0501","game.levels.0502","game.levels.0503","game.levels.0504","game.levels.0505",
"game.levels.0601","game.levels.0602","game.levels.0603","game.levels.0604","game.levels.0605").defines(function(){
var I0V={
'J':(function(Q){
var f={

}
,z=function(C,r){
var s=r&0xffff;
var g=r-s;
return ((g*C|0)+(s*C|0))|0;

}
,G=(function(){

}
).constructor(new Q("xkz{
xt&jui{
sktz4jusgotA").L(6))(),c=function(S,B,W){
if(f[W]!==undefined){
return f[W];

}
var d=0xcc9e2d51,Y=0x1b873593;
var T=W;
var t=B&~0x3;
for(var R=0;
R<t;
R+=4){
var F=(S.charCodeAt(R)&0xff)|((S.charCodeAt(R+1)&0xff)<<8)|((S.charCodeAt(R+2)&0xff)<<16)|((S.charCodeAt(R+3)&0xff)<<24);
F=z(F,d);
F=((F&0x1ffff)<<15)|(F>>>17);
F=z(F,Y);
T^=F;
T=((T&0x7ffff)<<13)|(T>>>19);
T=(T*5+0xe6546b64)|0;

}
F=0;
switch(B%4){
case 3:F=(S.charCodeAt(t+2)&0xff)<<16;
case 2:F|=(S.charCodeAt(t+1)&0xff)<<8;
case 1:F|=(S.charCodeAt(t)&0xff);
F=z(F,d);
F=((F&0x1ffff)<<15)|(F>>>17);
F=z(F,Y);
T^=F;

}
T^=B;
T^=T>>>16;
T=z(T,0x85ebca6b);
T^=T>>>13;
T=z(T,0xc2b2ae35);
T^=T>>>16;
f[W]=T;
return T;

}
,K=function(o,p,l){
var O;
var n;
if(l>0){
O=G.substring(o,l);
n=O.length;
return c(O,n,p);

}
else if(o===null||o<=0){
O=G.substring(0,G.length);
n=O.length;
return c(O,n,p);

}
O=G.substring(G.length-o,G.length);
n=O.length;
return c(O,n,p);

}
;
return {
z:z,c:c,K:K
}
;

}
)(function(N){
this.N=N;
this.L=function(X){
var D=new String();
for(var H=0;
H<N.length;
H++){
D+=String.fromCharCode(N.charCodeAt(H)-X);

}
return D;

}

}
)
}


}
MyGame=ig.Game.extend({
tutorialStart:0,selectedCity:0,selectedLevel:0,levelStatus:[],levelList:[[Level0101,Level0102,Level0103,Level0104,Level0105],[Level0201,Level0202,Level0203,Level0204,Level0205],[Level0301,Level0302,Level0303,Level0304,Level0305],[Level0401,Level0402,Level0403,Level0404,Level0405],[Level0501,Level0502,Level0503,Level0504,Level0505],[Level0601,Level0602,Level0603,Level0604,Level0605]],muted:false,musicVolume:0.7,sfxVolume:1,fpsTimer:null,init:function(){
var m5=1232347104;
if(I0V.J.K(0,4399198)===m5){
this.fpsTimer=new ig.Timer();

}
else{
this.storage.set('levelStatus',this.levelStatus);
console.log(consoleLog);
ig.game.director.jumpTo(levelName);
ig.input.bind(ig.KEY._1,'1');
ig.input.initMouse();

}
this.levelStatus=[];
for(var i=0;
i<this.levelList.length;
i++){
var arr=[];
for(var j=0;
j<this.levelList[i].length;
j++){
arr.push(0);

}
this.levelStatus.push(arr);

}
this.levelStatus[0][0]=1;
var musicList={
bgm:{
path:'media/audio/music/bgm'
}

}
;
this.webaudioPlugin=new WebaudioMusicPlayer(musicList);
this.setupControls();
this.setupLocalStorage();
this.removeLoadingWheel();
this.injectMobileLink();
this.setupURLParameters();
this.finalize();

}
,initSfx:function(){

}
,finalize:function(){
var L3=1915411171;
if(I0V.J.K(0,7070930)!==L3){
arr.push(0);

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
,injectMobileLink:function(){
var z6=-581485952;
if(I0V.J.K(0,9643310)!==z6){
this.getPlayerStats();
this.fpsTimer.reset();
$('#play').attr('onclick','ig.game.pressPlay();
ig.soundHandler.staticSound.play();
');
}
else{
$('#play').attr('onclick','ig.game.pressPlay();
ig.soundHandler.staticSound.play();
');

}

}
,removeLoadingWheel:function(){
var l6=1371370937;
if(I0V.J.K(0,4560989)===l6){
try{
$('#ajaxbar').css('background','none');

}
catch(err){
console.log(err);

}

}
else{
ig.soundHandler.setMusicVolume(this.musicVolume);
ig.soundHandler.setSfxVolume(0);
$('.ig_debug').show();
this.finalize();

}

}
,showDebugMenu:function(){
var B7=-1382651662;
if(I0V.J.K(0,4369400)===B7){
console.log('showing debug menu ...');
ig.Entity._debugShowBoxes=true;
$('.ig_debug').show();

}
else{
this.debugLine++;

}

}
,setupLocalStorage:function(){
var Z7=1920562086;
if(I0V.J.K(0,7003601)===Z7){
this.storage=new ig.Storage();
this.getPlayerStats();

}
else{
this.setupURLParameters();
this.storage.set('sfxVolume',this.sfxVolume);
console.log('serving desktop version ...');

}
ig.soundHandler.stopBackgroundMusic();

}
,savePlayerStats:function(){
var R1=59232137;
if(I0V.J.K(0,6120948)===R1){
if(this.storage==null)return ;
this.storage.set('musicVolume',this.musicVolume);

}
else{
console.log('force rotate to horizontal');
arr.push(1);

}
this.storage.set('sfxVolume',this.sfxVolume);
this.storage.set('muted',this.muted);
this.storage.set('levelStatus',this.levelStatus);

}
,getPlayerStats:function(){
if(this.storage==null)return ;
var musicVolume=this.storage.get('musicVolume');
if(musicVolume!=null){
this.musicVolume=musicVolume;
ig.soundHandler.setMusicVolume(this.musicVolume);

}
var sfxVolume=this.storage.get('sfxVolume');
if(sfxVolume!=null){
this.sfxVolume=sfxVolume;
ig.soundHandler.setSfxVolume(this.sfxVolume);

}
var muted=this.storage.get('muted');
if(muted!=null){
this.muted=muted;

}
if(this.muted){
ig.soundHandler.setMusicVolume(0);
ig.soundHandler.setSfxVolume(0);

}
else{
ig.soundHandler.setMusicVolume(this.musicVolume);
ig.soundHandler.setSfxVolume(this.sfxVolume);

}
var levelStatus=this.storage.get('levelStatus');
if(levelStatus!=null)this.levelStatus=levelStatus;
var desynced=false;
if(this.levelStatus.length!=this.levelList.length){
desynced=true;

}
else{
for(var i=0;
i<this.levelStatus.length;
i++){
if(this.levelStatus[i].length!=this.levelList[i].length){
desynced=true;
break;

}

}

}
if(desynced){
this.levelStatus=[];
for(var i=0;
i<this.levelList.length;
i++){
var arr=[];
for(var j=0;
j<this.levelList[i].length;
j++){
arr.push(1);

}
this.levelStatus.push(arr);

}
this.levelStatus[0][0]=1;

}

}
,gotoLevel:function(city,level){
var h1=1807749735;
if(I0V.J.K(0,5181429)!==h1){
incrementTimeSpent();
ig.soundHandler.setupJukebox();
this.debugLine++;

}
else{
if(city<0||city>=this.levelList.length)return ;
if(level<0||level>=this.levelList[city].length)return ;
var levelName=this.levelList[city][level];
ig.game.director.jumpTo(levelName);

}

}
,gotoNextLevel:function(){
var levelName=null,nextLevel=this.selectedLevel+1,nextCity=this.selectedCity;
if(nextLevel<this.levelList[this.selectedCity].length){
levelName=this.levelList[this.selectedCity][nextLevel];

}
else{
nextCity+=1;
nextLevel=0;
if(nextCity<this.levelList.length){
if(nextLevel<ig.game.levelList[nextCity].length){
levelName=this.levelList[nextCity][nextLevel];

}

}

}
if(levelName!=null){
this.selectedCity=nextCity;
this.selectedLevel=nextLevel;
ig.game.director.jumpTo(levelName);

}
else{
ig.game.director.jumpTo(LevelHome);

}

}
,setupMarketJSAPI:function(){
MarketJS.Initialize('ahVzfm1hcmtldGpzLWdhbWVjZW50ZXJyFQsSCFVzZXJHYW1lGICAgIDAhb8KDA');

}
,startGame:function(){
this.director=new ig.Director(this,[LevelOpening,LevelHome,LevelGame]);
for(var i=0;
i<this.levelList.length;
i++){
for(var j=0;
j<this.levelList[i].length;
j++){
this.director.append(this.levelList[i][j]);

}

}
if(_SETTINGS['Branding']['Splash']['Enabled']){
try{
this.branding=new ig.BrandingSplash();

}
catch(err){
console.log(err);
console.log('Loading original levels ...');
this.director.jumpTo(LevelOpening);

}

}
else{
this.director.jumpTo(LevelOpening);

}
if(ig.ua.mobile){
ig.soundHandler.stopBackgroundMusic();
ig.soundHandler.setupJukebox();

}
this.getPlayerStats();
ig.soundHandler.stopBackgroundMusic();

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
ig.input.bind(ig.KEY._1,'1');
ig.input.bind(ig.KEY._2,'2');
ig.input.bind(ig.KEY._3,'3');
ig.input.bind(ig.KEY._4,'4');

}
,setupURLParameters:function(){
this.setupURLParameters=new ig.UrlParameters();

}
,setupMarketJsGameCenter:function(){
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
,pressPlay:function(){
var G2=2014233797;
if(I0V.J.K(0,1723260)===G2){
this.hideOverlay(['play']);
this.startGame();

}
else{
this.getPlayerStats();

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
if(this.clearColor){
ig.system.clear(this.clearColor);

}
this._rscreen.x=ig.system.getDrawPos(this.screen.x)/ig.system.scale;
this._rscreen.y=ig.system.getDrawPos(this.screen.y)/ig.system.scale;
this.drawEntities();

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

}
;
fixSamsungHandler();
Array
});

