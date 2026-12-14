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
Loading:"LOADING",LogoLine1:"",LogoLine2:"",LogoLine3:"none"
},Game:{
SelectPlayer:"Select Player",Win:"You win!",Lose:"You lose!",Score:"Score",Time:"TIME: ",Best:"BEST: ",OK:"OK",
GameOver:"GAME OVER",Complete:" COMPLETE",Failed:"LEVEL FAILED",Level:"LEVEL "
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
var b=_SETTINGS.Ad.Mobile.Preroll.Rotation.Weight,c=b.MobileAdInGamePreroll,d=
c+b.MobileAdInGamePreroll2,b=d+b.MobileAdInGamePreroll3,e=Math.floor(100*Math.random());
console.log("seed: ",e);
e<=c?this.selectedOverlayName="MobileAdInGamePreroll":e<=d?this.selectedOverlayName="MobileAdInGamePreroll2":e<=b&&(this.selectedOverlayName="MobileAdInGamePreroll3");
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
var b=_SETTINGS.Ad.Mobile.Header.Rotation.Weight,c=b.MobileAdInGameHeader,d=c+b.MobileAdInGameHeader2,b=d+b.MobileAdInGameHeader3,e=Math.floor(100*Math.random());
console.log("seed: ",e);
e<=c?this.selectedOverlayName="MobileAdInGameHeader":e<=d?this.selectedOverlayName="MobileAdInGameHeader2":
e<=b&&(this.selectedOverlayName="MobileAdInGameHeader3");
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
var b=_SETTINGS.Ad.Mobile.Footer.Rotation.Weight,c=b.MobileAdInGameFooter,d=c+b.MobileAdInGameFooter2,b=d+b.MobileAdInGameFooter3,e=Math.floor(100*Math.random());
console.log("seed: ",e);
e<=c?this.selectedOverlayName="MobileAdInGameFooter":e<=d?this.selectedOverlayName="MobileAdInGameFooter2":
e<=b&&(this.selectedOverlayName="MobileAdInGameFooter3");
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
e=Math.floor(100*Math.random());
console.log("seed: ",e);
e<=c?this.selectedOverlayName="MobileAdInGameEnd":e<=d?this.selectedOverlayName="MobileAdInGameEnd2":e<=b&&(this.selectedOverlayName="MobileAdInGameEnd3");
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
function d(b,ea,d){
if(d===c&&1===b.nodeType)if(d="data-"+ea.replace(tb,"-$1").toLowerCase(),d=b.getAttribute(d),"string"==typeof d){
try{
d="true"===d?!0:"false"===d?!1:"null"===d?null:+d+""===d?+d:ub.test(d)?m.parseJSON(d):d
}catch(l){

}m.data(b,ea,d)
}else d=c;
return d
}function e(b){
for(var c in b)if(!("data"===c&&m.isEmptyObject(b[c]))&&"toJSON"!==c)return!1;
return!0
}function f(){
return!1
}function j(){
return!0
}function p(b){
return!b||!b.parentNode||11===b.parentNode.nodeType
}function n(b,
c){
do b=b[c];
while(b&&1!==b.nodeType);
return b
}function g(b,c,d){
c=c||0;
if(m.isFunction(c))return m.grep(b,function(b,R){
return!!c.call(b,R,b)===d
});
if(c.nodeType)return m.grep(b,function(b){
return b===c===d
});
if("string"==typeof c){
var l=m.grep(b,function(b){
return 1===b.nodeType
});
if(Mc.test(c))return m.filter(c,l,!d);
c=m.filter(c,l)
}return m.grep(b,function(b){
return 0<=m.inArray(b,c)===d
})
}function x(b){
var c=ic.split("|");
b=b.createDocumentFragment();
if(b.createElement)for(;
c.length;
)b.createElement(c.pop());

return b
}function u(b,c){
if(1===c.nodeType&&m.hasData(b)){
var d,l,g;
l=m._data(b);
var r=m._data(c,l),e=l.events;
if(e)for(d in delete r.handle,r.events={

},e){
l=0;
for(g=e[d].length;
l<g;
l++)m.event.add(c,d,e[d][l])
}r.data&&(r.data=m.extend({

},r.data))
}
}function y(b,c){
var d;
1===c.nodeType&&(c.clearAttributes&&c.clearAttributes(),c.mergeAttributes&&c.mergeAttributes(b),d=c.nodeName.toLowerCase(),"object"===d?(c.parentNode&&(c.outerHTML=b.outerHTML),m.support.html5Clone&&b.innerHTML&&!m.trim(c.innerHTML)&&
(c.innerHTML=b.innerHTML)):"input"===d&&jc.test(b.type)?(c.defaultChecked=c.checked=b.checked,c.value!==b.value&&(c.value=b.value)):"option"===d?c.selected=b.defaultSelected:"input"===d||"textarea"===d?c.defaultValue=b.defaultValue:"script"===d&&c.text!==b.text&&(c.text=b.text),c.removeAttribute(m.expando))
}function z(b){
return"undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName("*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll("*"):[]
}function A(b){
jc.test(b.type)&&(b.defaultChecked=
b.checked)
}function F(b,c){
if(c in b)return c;
for(var d=c.charAt(0).toUpperCase()+c.slice(1),m=c,l=kc.length;
l--;
)if(c=kc[l]+d,c in b)return c;
return m
}function G(b,c){
return b=c||b,"none"===m.css(b,"display")||!m.contains(b.ownerDocument,b)
}function t(b,c){
for(var d,l,g=[],r=0,e=b.length;
r<e;
r++)d=b[r],d.style&&(g[r]=m._data(d,"olddisplay"),c?(!g[r]&&"none"===d.style.display&&(d.style.display=""),""===d.style.display&&G(d)&&(g[r]=m._data(d,"olddisplay",K(d.nodeName)))):(l=ha(d,"display"),!g[r]&&
"none"!==l&&m._data(d,"olddisplay",l)));
for(r=0;
r<e;
r++)if(d=b[r],d.style&&(!c||"none"===d.style.display||""===d.style.display))d.style.display=c?g[r]||"":"none";
return b
}function J(b,c,d){
return(b=Nc.exec(c))?Math.max(0,b[1]-(d||0))+(b[2]||"px"):c
}function C(b,c,d,l){
c=d===(l?"border":"content")?4:"width"===c?1:0;
for(var g=0;
4>c;
c+=2)"margin"===d&&(g+=m.css(b,d+Aa[c],!0)),l?("content"===d&&(g-=parseFloat(ha(b,"padding"+Aa[c]))||0),"margin"!==d&&(g-=parseFloat(ha(b,"border"+Aa[c]+"Width"))||0)):(g+=
parseFloat(ha(b,"padding"+Aa[c]))||0,"padding"!==d&&(g+=parseFloat(ha(b,"border"+Aa[c]+"Width"))||0));
return g
}function O(b,c,d){
var l="width"===c?b.offsetWidth:b.offsetHeight,g=!0,r=m.support.boxSizing&&"border-box"===m.css(b,"boxSizing");
if(0>=l||null==l){
l=ha(b,c);
if(0>l||null==l)l=b.style[c];
if(vb.test(l))return l;
g=r&&(m.support.boxSizingReliable||l===b.style[c]);
l=parseFloat(l)||0
}return l+C(b,c,d||(r?"border":"content"),g)+"px"
}function K(b){
if(Ob[b])return Ob[b];
var c=m("<"+b+">").appendTo(H.body),
d=c.css("display");
c.remove();
if("none"===d||""===d){
Ia=H.body.appendChild(Ia||m.extend(H.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!Ja||!Ia.createElement)Ja=(Ia.contentWindow||Ia.contentDocument).document,Ja.write("<!doctype html><html><body>"),Ja.close();
c=Ja.body.appendChild(Ja.createElement(b));
d=ha(c,"display");
H.body.removeChild(Ia)
}return Ob[b]=d,d
}function P(b,c,d,l){
var g;
if(m.isArray(c))m.each(c,function(c,ea){
d||Oc.test(b)?l(b,ea):P(b+"["+("object"==typeof ea?c:"")+
"]",ea,d,l)
});
else if(!d&&"object"===m.type(c))for(g in c)P(b+"["+g+"]",c[g],d,l);
else l(b,c)
}function I(b){
return function(c,d){
"string"!=typeof c&&(d=c,c="*");
var l,g,r=c.toLowerCase().split(pa),e=0,q=r.length;
if(m.isFunction(d))for(;
e<q;
e++)l=r[e],(g=/^\+/.test(l))&&(l=l.substr(1)||"*"),l=b[l]=b[l]||[],l[g?"unshift":"push"](d)
}
}function V(b,d,m,l,g,r){
g=g||d.dataTypes[0];
r=r||{

};
r[g]=!0;
var e;
g=b[g];
for(var q=0,s=g?g.length:0,f=b===Pb;
q<s&&(f||!e);
q++)e=g[q](d,m,l),"string"==typeof e&&(!f||r[e]?
e=c:(d.dataTypes.unshift(e),e=V(b,d,m,l,e,r)));
return(f||!e)&&!r["*"]&&(e=V(b,d,m,l,"*",r)),e
}function N(b,d){
var l,g,r=m.ajaxSettings.flatOptions||{

};
for(l in d)d[l]!==c&&((r[l]?b:g||(g={

}))[l]=d[l]);
g&&m.extend(!0,b,g)
}function Q(){
try{
return new b.XMLHttpRequest
}catch(c){

}
}function X(){
return setTimeout(function(){
wb=c
},0),wb=m.now()
}function S(b,c,d){
var l,g=0,r=xb.length,e=m.Deferred().always(function(){
delete q.elem
}),q=function(){
for(var c=wb||X(),c=Math.max(0,f.startTime+f.duration-c),d=1-
(c/f.duration||0),ea=0,m=f.tweens.length;
ea<m;
ea++)f.tweens[ea].run(d);
return e.notifyWith(b,[f,d,c]),1>d&&m?c:(e.resolveWith(b,[f]),!1)
},f=e.promise({
elem:b,props:m.extend({

},c),opts:m.extend(!0,{
specialEasing:{

}
},d),originalProperties:c,originalOptions:d,startTime:wb||X(),duration:d.duration,tweens:[],createTween:function(c,d){
var ea=m.Tween(b,f.opts,c,d,f.opts.specialEasing[c]||f.opts.easing);
return f.tweens.push(ea),ea
},stop:function(c){
for(var d=0,ea=c?f.tweens.length:0;
d<ea;
d++)f.tweens[d].run(1);

return c?e.resolveWith(b,[f,c]):e.rejectWith(b,[f,c]),this
}
});
c=f.props;
d=f.opts.specialEasing;
var s,j,n,D;
for(l in c)if(s=m.camelCase(l),j=d[s],n=c[l],m.isArray(n)&&(j=n[1],n=c[l]=n[0]),l!==s&&(c[s]=n,delete c[l]),(D=m.cssHooks[s])&&"expand"in D)for(l in n=D.expand(n),delete c[s],n)l in c||(c[l]=n[l],d[l]=j);
else d[s]=j;
for(;
g<r;
g++)if(l=xb[g].call(f,b,c,f.opts))return l;
var v=f;
m.each(c,function(b,c){
for(var R=($a[b]||[]).concat($a["*"]),d=0,ea=R.length;
d<ea&&!R[d].call(v,b,c);
d++);

});
return m.isFunction(f.opts.start)&&
f.opts.start.call(b,f),m.fx.timer(m.extend(q,{
anim:f,queue:f.opts.queue,elem:b
})),f.progress(f.opts.progress).done(f.opts.done,f.opts.complete).fail(f.opts.fail).always(f.opts.always)
}function s(b,c,d,m,l){
return new s.prototype.init(b,c,d,m,l)
}function v(b,c){
var d,m={
height:b
},l=0;
for(c=c?1:0;
4>l;
l+=2-c)d=Aa[l],m["margin"+d]=m["padding"+d]=b;
return c&&(m.opacity=m.width=b),m
}function E(b){
return m.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var B,L,H=b.document,T=b.location,l=
b.navigator,q=b.jQuery,M=b.$,r=Array.prototype.push,D=Array.prototype.slice,Y=Array.prototype.indexOf,fa=Object.prototype.toString,ga=Object.prototype.hasOwnProperty,Z=String.prototype.trim,m=function(b,c){
return new m.fn.init(b,c,B)
},ka=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Ka=/\S/,pa=/\s+/,yb=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,ab=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,La=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,zb=/^[\],:{

}\s]*$/,Ab=/(?:^|:|,)(?:\s*\[)+/g,bb=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,
cb=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,db=/^-ms-/,Bb=/-([\da-z])/gi,eb=function(b,c){
return(c+"").toUpperCase()
},Ba=function(){
H.addEventListener?(H.removeEventListener("DOMContentLoaded",Ba,!1),m.ready()):"complete"===H.readyState&&(H.detachEvent("onreadystatechange",Ba),m.ready())
},Ma={

};
m.fn=m.prototype={
constructor:m,init:function(b,d,l){
var g,r;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&
">"===b.charAt(b.length-1)&&3<=b.length?g=[null,b,null]:g=ab.exec(b);
if(g&&(g[1]||!d)){
if(g[1])return d=d instanceof m?d[0]:d,r=d&&d.nodeType?d.ownerDocument||d:H,b=m.parseHTML(g[1],r,!0),La.test(g[1])&&m.isPlainObject(d)&&this.attr.call(b,d,!0),m.merge(this,b);
if((d=H.getElementById(g[2]))&&d.parentNode){
if(d.id!==g[2])return l.find(b);
this.length=1;
this[0]=d
}return this.context=H,this.selector=b,this
}return!d||d.jquery?(d||l).find(b):this.constructor(d).find(b)
}return m.isFunction(b)?l.ready(b):
(b.selector!==c&&(this.selector=b.selector,this.context=b.context),m.makeArray(b,this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return D.call(this)
},get:function(b){
return null==b?this.toArray():0>b?this[this.length+b]:this[b]
},pushStack:function(b,c,d){
b=m.merge(this.constructor(),b);
return b.prevObject=this,b.context=this.context,"find"===c?b.selector=this.selector+(this.selector?" ":"")+d:c&&(b.selector=this.selector+"."+c+"("+d+")"),b
},each:function(b,
c){
return m.each(this,b,c)
},ready:function(b){
return m.ready.promise().done(b),this
},eq:function(b){
return b=+b,-1===b?this.slice(b):this.slice(b,b+1)
},first:function(){
return this.eq(0)
},last:function(){
return this.eq(-1)
},slice:function(){
return this.pushStack(D.apply(this,arguments),"slice",D.call(arguments).join(","))
},map:function(b){
return this.pushStack(m.map(this,function(c,d){
return b.call(c,d,c)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:r,sort:[].sort,splice:[].splice
};

m.fn.init.prototype=m.fn;
m.extend=m.fn.extend=function(){
var b,d,l,g,r,e,f=arguments[0]||{

},q=1,s=arguments.length,j=!1;
"boolean"==typeof f&&(j=f,f=arguments[1]||{

},q=2);
"object"!=typeof f&&!m.isFunction(f)&&(f={

});
for(s===q&&(f=this,--q);
q<s;
q++)if(null!=(b=arguments[q]))for(d in b)l=f[d],g=b[d],f!==g&&(j&&g&&(m.isPlainObject(g)||(r=m.isArray(g)))?(r?(r=!1,e=l&&m.isArray(l)?l:[]):e=l&&m.isPlainObject(l)?l:{

},f[d]=m.extend(j,e,g)):g!==c&&(f[d]=g));
return f
};
m.extend({
noConflict:function(c){
return b.$===
m&&(b.$=M),c&&b.jQuery===m&&(b.jQuery=q),m
},isReady:!1,readyWait:1,holdReady:function(b){
b?m.readyWait++:m.ready(!0)
},ready:function(b){
if(!(!0===b?--m.readyWait:m.isReady)){
if(!H.body)return setTimeout(m.ready,1);
m.isReady=!0;
!0!==b&&0<--m.readyWait||(L.resolveWith(H,[m]),m.fn.trigger&&m(H).trigger("ready").off("ready"))
}
},isFunction:function(b){
return"function"===m.type(b)
},isArray:Array.isArray||function(b){
return"array"===m.type(b)
},isWindow:function(b){
return null!=b&&b==b.window
},isNumeric:function(b){
return!isNaN(parseFloat(b))&&
isFinite(b)
},type:function(b){
return null==b?String(b):Ma[fa.call(b)]||"object"
},isPlainObject:function(b){
if(!b||"object"!==m.type(b)||b.nodeType||m.isWindow(b))return!1;
try{
if(b.constructor&&!ga.call(b,"constructor")&&!ga.call(b.constructor.prototype,"isPrototypeOf"))return!1
}catch(d){
return!1
}for(var l in b);
return l===c||ga.call(b,l)
},isEmptyObject:function(b){
for(var c in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,c,d){
var l;
return!b||"string"!=typeof b?null:
("boolean"==typeof c&&(d=c,c=0),c=c||H,(l=La.exec(b))?[c.createElement(l[1])]:(l=m.buildFragment([b],c,d?null:[]),m.merge([],(l.cacheable?m.clone(l.fragment):l.fragment).childNodes)))
},parseJSON:function(c){
if(!c||"string"!=typeof c)return null;
c=m.trim(c);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(c);
if(zb.test(c.replace(bb,"@").replace(cb,"]").replace(Ab,"")))return(new Function("return "+c))();
m.error("Invalid JSON: "+c)
},parseXML:function(R){
var d,l;
if(!R||"string"!=typeof R)return null;
try{
b.DOMParser?
(l=new DOMParser,d=l.parseFromString(R,"text/xml")):(d=new ActiveXObject("Microsoft.XMLDOM"),d.async="false",d.loadXML(R))
}catch(g){
d=c
}return(!d||!d.documentElement||d.getElementsByTagName("parsererror").length)&&m.error("Invalid XML: "+R),d
},noop:function(){

},globalEval:function(c){
c&&Ka.test(c)&&(b.execScript||function(c){
b.eval.call(b,c)
})(c)
},camelCase:function(b){
return b.replace(db,"ms-").replace(Bb,eb)
},nodeName:function(b,c){
return b.nodeName&&b.nodeName.toLowerCase()===c.toLowerCase()
},
each:function(b,d,l){
var g,r=0,e=b.length,f=e===c||m.isFunction(b);
if(l)if(f)for(g in b){
if(!1===d.apply(b[g],l))break
}else for(;
r<e&&!1!==d.apply(b[r++],l);
);
else if(f)for(g in b){
if(!1===d.call(b[g],g,b[g]))break
}else for(;
r<e&&!1!==d.call(b[r],r,b[r++]);
);
return b
},trim:Z&&!Z.call("\ufeff\u00a0")?function(b){
return null==b?"":Z.call(b)
}:function(b){
return null==b?"":(b+"").replace(yb,"")
},makeArray:function(b,c){
var d,l=c||[];
return null!=b&&(d=m.type(b),null==b.length||"string"===d||"function"===
d||"regexp"===d||m.isWindow(b)?r.call(l,b):m.merge(l,b)),l
},inArray:function(b,c,d){
var l;
if(c){
if(Y)return Y.call(c,b,d);
l=c.length;
for(d=d?0>d?Math.max(0,l+d):d:0;
d<l;
d++)if(d in c&&c[d]===b)return d
}return-1
},merge:function(b,d){
var l=d.length,m=b.length,g=0;
if("number"==typeof l)for(;
g<l;
g++)b[m++]=d[g];
else for(;
d[g]!==c;
)b[m++]=d[g++];
return b.length=m,b
},grep:function(b,c,d){
var l,m=[],g=0,r=b.length;
for(d=!!d;
g<r;
g++)l=!!c(b[g],g),d!==l&&m.push(b[g]);
return m
},map:function(b,d,l){
var g,r,
e=[],f=0,q=b.length;
if(b instanceof m||q!==c&&"number"==typeof q&&(0<q&&b[0]&&b[q-1]||0===q||m.isArray(b)))for(;
f<q;
f++)g=d(b[f],f,l),null!=g&&(e[e.length]=g);
else for(r in b)g=d(b[r],r,l),null!=g&&(e[e.length]=g);
return e.concat.apply([],e)
},guid:1,proxy:function(b,d){
var l,g,r;
return"string"==typeof d&&(l=b[d],d=b,b=l),m.isFunction(b)?(g=D.call(arguments,2),r=function(){
return b.apply(d,g.concat(D.call(arguments)))
},r.guid=b.guid=b.guid||m.guid++,r):c
},access:function(b,d,l,g,r,e,f){
var q,s=null==
l,j=0,n=b.length;
if(l&&"object"==typeof l){
for(j in l)m.access(b,d,j,l[j],1,e,g);
r=1
}else if(g!==c){
q=f===c&&m.isFunction(g);
s&&(q?(q=d,d=function(b,c,R){
return q.call(m(b),R)
}):(d.call(b,g),d=null));
if(d)for(;
j<n;
j++)d(b[j],l,q?g.call(b[j],j,d(b[j],l)):g,f);
r=1
}return r?b:s?d.call(b):n?d(b[0],l):e
},now:function(){
return(new Date).getTime()
}
});
m.ready.promise=function(c){
if(!L)if(L=m.Deferred(),"complete"===H.readyState)setTimeout(m.ready,1);
else if(H.addEventListener)H.addEventListener("DOMContentLoaded",
Ba,!1),b.addEventListener("load",m.ready,!1);
else{
H.attachEvent("onreadystatechange",Ba);
b.attachEvent("onload",m.ready);
var d=!1;
try{
d=null==b.frameElement&&H.documentElement
}catch(l){

}d&&d.doScroll&&function Lc(){
if(!m.isReady){
try{
d.doScroll("left")
}catch(b){
return setTimeout(Lc,50)
}m.ready()
}
}()
}return L.promise(c)
};
m.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,c){
Ma["[object "+c+"]"]=c.toLowerCase()
});
B=m(H);
var Na={

};
m.Callbacks=function(b){
var d;
if("string"==
typeof b){
if(!(d=Na[b])){
d=b;
var l=Na[d]={

};
d=(m.each(d.split(pa),function(b,c){
l[c]=!0
}),l)
}
}else d=m.extend({

},b);
b=d;
var g,r,e,f,q,s,j=[],n=!b.once&&[],D=function(c){
g=b.memory&&c;
r=!0;
s=f||0;
f=0;
q=j.length;
for(e=!0;
j&&s<q;
s++)if(!1===j[s].apply(c[0],c[1])&&b.stopOnFalse){
g=!1;
break
}e=!1;
j&&(n?n.length&&D(n.shift()):g?j=[]:v.disable())
},v={
add:function(){
if(j){
var c=j.length;
(function Pc(c){
m.each(c,function(c,d){
var l=m.type(d);
"function"===l&&(!b.unique||!v.has(d))?j.push(d):d&&d.length&&"string"!==
l&&Pc(d)
})
})(arguments);
e?q=j.length:g&&(f=c,D(g))
}return this
},remove:function(){
return j&&m.each(arguments,function(b,c){
for(var R;
-1<(R=m.inArray(c,j,R));
)j.splice(R,1),e&&(R<=q&&q--,R<=s&&s--)
}),this
},has:function(b){
return-1<m.inArray(b,j)
},empty:function(){
return j=[],this
},disable:function(){
return j=n=g=c,this
},disabled:function(){
return!j
},lock:function(){
return n=c,g||v.disable(),this
},locked:function(){
return!n
},fireWith:function(b,c){
return c=c||[],c=[b,c.slice?c.slice():c],j&&(!r||n)&&
(e?n.push(c):D(c)),this
},fire:function(){
return v.fireWith(this,arguments),this
},fired:function(){
return!!r
}
};
return v
};
m.extend({
Deferred:function(b){
var c=[["resolve","done",m.Callbacks("once memory"),"resolved"],["reject","fail",m.Callbacks("once memory"),"rejected"],["notify","progress",m.Callbacks("memory")]],d="pending",l={
state:function(){
return d
},always:function(){
return g.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return m.Deferred(function(R){
m.each(c,function(c,
d){
var l=d[0],r=b[c];
g[d[1]](m.isFunction(r)?function(){
var b=r.apply(this,arguments);
b&&m.isFunction(b.promise)?b.promise().done(R.resolve).fail(R.reject).progress(R.notify):R[l+"With"](this===g?R:this,[b])
}:R[l])
});
b=null
}).promise()
},promise:function(b){
return null!=b?m.extend(b,l):l
}
},g={

};
return l.pipe=l.then,m.each(c,function(b,R){
var m=R[2],r=R[3];
l[R[1]]=m.add;
r&&m.add(function(){
d=r
},c[b^1][2].disable,c[2][2].lock);
g[R[0]]=m.fire;
g[R[0]+"With"]=m.fireWith
}),l.promise(g),b&&b.call(g,g),g
},
when:function(b){
var c=0,d=D.call(arguments),l=d.length,g=1!==l||b&&m.isFunction(b.promise)?l:0,r=1===g?b:m.Deferred(),e=function(b,c,R){
return function(d){
c[b]=this;
R[b]=1<arguments.length?D.call(arguments):d;
R===f?r.notifyWith(c,R):--g||r.resolveWith(c,R)
}
},f,q,s;
if(1<l){
f=Array(l);
q=Array(l);
for(s=Array(l);
c<l;
c++)d[c]&&m.isFunction(d[c].promise)?d[c].promise().done(e(c,s,d)).fail(r.reject).progress(e(c,q,f)):--g
}return g||r.resolveWith(s,d),r.promise()
}
});
var Cb=m,Oa,ba,Ca,qa,va,Da,da,ra,Ea,Pa,
ta,fb,W=H.createElement("div");
W.setAttribute("className","t");
W.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";
Ca=W.getElementsByTagName("*");
qa=W.getElementsByTagName("a")[0];
qa.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Ca||!Ca.length)Oa={

};
else{
va=H.createElement("select");
Da=va.appendChild(H.createElement("option"));
da=W.getElementsByTagName("input")[0];
ba={
leadingWhitespace:3===W.firstChild.nodeType,tbody:!W.getElementsByTagName("tbody").length,htmlSerialize:!!W.getElementsByTagName("link").length,
style:/top/.test(qa.getAttribute("style")),hrefNormalized:"/a"===qa.getAttribute("href"),opacity:/^0.5/.test(qa.style.opacity),cssFloat:!!qa.style.cssFloat,checkOn:"on"===da.value,optSelected:Da.selected,getSetAttribute:"t"!==W.className,enctype:!!H.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==H.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===H.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
da.checked=!0;
ba.noCloneChecked=da.cloneNode(!0).checked;
va.disabled=!0;
ba.optDisabled=!Da.disabled;
try{
delete W.test
}catch(Qb){
ba.deleteExpando=!1
}!W.addEventListener&&W.attachEvent&&W.fireEvent&&(W.attachEvent("onclick",fb=function(){
ba.noCloneEvent=!1
}),W.cloneNode(!0).fireEvent("onclick"),W.detachEvent("onclick",fb));
da=H.createElement("input");
da.value="t";
da.setAttribute("type","radio");
ba.radioValue="t"===da.value;

da.setAttribute("checked","checked");
da.setAttribute("name","t");
W.appendChild(da);
ra=H.createDocumentFragment();
ra.appendChild(W.lastChild);
ba.checkClone=ra.cloneNode(!0).cloneNode(!0).lastChild.checked;
ba.appendChecked=da.checked;
ra.removeChild(da);
ra.appendChild(W);
if(W.attachEvent)for(Pa in{
submit:!0,change:!0,focusin:!0
})Ea="on"+Pa,(ta=Ea in W)||(W.setAttribute(Ea,"return;
"),ta="function"==typeof W[Ea]),ba[Pa+"Bubbles"]=ta;
Oa=(m(function(){
var c,d,l,m,g=H.getElementsByTagName("body")[0];
g&&(c=
H.createElement("div"),c.style.cssText="visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",g.insertBefore(c,g.firstChild),d=H.createElement("div"),c.appendChild(d),d.innerHTML="<table><tr><td></td><td>t</td></tr></table>",l=d.getElementsByTagName("td"),l[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",ta=0===l[0].offsetHeight,l[0].style.display="",l[1].style.display="none",ba.reliableHiddenOffsets=ta&&0===l[0].offsetHeight,d.innerHTML="",d.style.cssText=
"box-sizing:border-box;
-moz-box-sizing:border-box;
-webkit-box-sizing:border-box;
padding:1px;
border:1px;
display:block;
width:4px;
margin-top:1%;
position:absolute;
top:1%;
",ba.boxSizing=4===d.offsetWidth,ba.doesNotIncludeMarginInBodyOffset=1!==g.offsetTop,b.getComputedStyle&&(ba.pixelPosition="1%"!==(b.getComputedStyle(d,null)||{

}).top,ba.boxSizingReliable="4px"===(b.getComputedStyle(d,null)||{
width:"4px"
}).width,m=H.createElement("div"),m.style.cssText=d.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",
m.style.marginRight=m.style.width="0",d.style.width="1px",d.appendChild(m),ba.reliableMarginRight=!parseFloat((b.getComputedStyle(m,null)||{

}).marginRight)),"undefined"!=typeof d.style.zoom&&(d.innerHTML="",d.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",ba.inlineBlockNeedsLayout=3===d.offsetWidth,d.style.display="block",d.style.overflow="visible",d.innerHTML="<div></div>",d.firstChild.style.width="5px",ba.shrinkWrapBlocks=3!==
d.offsetWidth,c.style.zoom=1),g.removeChild(c))
}),ra.removeChild(W),Ca=qa=va=Da=da=ra=W=null,ba)
}Cb.support=Oa;
var ub=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,tb=/([A-Z])/g;
m.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(m.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(b){
return b=b.nodeType?m.cache[b[m.expando]]:b[m.expando],!!b&&!e(b)
},data:function(b,d,l,g){
if(m.acceptData(b)){
var r,e,f=m.expando,q="string"==
typeof d,s=b.nodeType,j=s?m.cache:b,n=s?b[f]:b[f]&&f;
if(n&&j[n]&&(g||j[n].data)||!(q&&l===c)){
n||(s?b[f]=n=m.deletedIds.pop()||m.guid++:n=f);
j[n]||(j[n]={

},s||(j[n].toJSON=m.noop));
if("object"==typeof d||"function"==typeof d)g?j[n]=m.extend(j[n],d):j[n].data=m.extend(j[n].data,d);
return r=j[n],g||(r.data||(r.data={

}),r=r.data),l!==c&&(r[m.camelCase(d)]=l),q?(e=r[d],null==e&&(e=r[m.camelCase(d)])):e=r,e
}
}
},removeData:function(b,c,d){
if(m.acceptData(b)){
var l,g,r,f=b.nodeType,q=f?m.cache:b,s=f?b[m.expando]:
m.expando;
if(q[s]){
if(c&&(l=d?q[s]:q[s].data)){
m.isArray(c)||(c in l?c=[c]:(c=m.camelCase(c),c in l?c=[c]:c=c.split(" ")));
g=0;
for(r=c.length;
g<r;
g++)delete l[c[g]];
if(!(d?e:m.isEmptyObject)(l))return
}if(d||!(delete q[s].data,!e(q[s])))f?m.cleanData([b],!0):m.support.deleteExpando||q!=q.window?delete q[s]:q[s]=null
}
}
},_data:function(b,c,d){
return m.data(b,c,d,!0)
},acceptData:function(b){
var c=b.nodeName&&m.noData[b.nodeName.toLowerCase()];
return!c||!0!==c&&b.getAttribute("classid")===c
}
});
m.fn.extend({
data:function(b,
l){
var g,r,e,f,q,s=this[0],j=0,n=null;
if(b===c){
if(this.length&&(n=m.data(s),1===s.nodeType&&!m._data(s,"parsedAttrs"))){
e=s.attributes;
for(q=e.length;
j<q;
j++)f=e[j].name,f.indexOf("data-")||(f=m.camelCase(f.substring(5)),d(s,f,n[f]));
m._data(s,"parsedAttrs",!0)
}return n
}return"object"==typeof b?this.each(function(){
m.data(this,b)
}):(g=b.split(".",2),g[1]=g[1]?"."+g[1]:"",r=g[1]+"!",m.access(this,function(l){
if(l===c)return n=this.triggerHandler("getData"+r,[g[0]]),n===c&&s&&(n=m.data(s,b),n=d(s,
b,n)),n===c&&g[1]?this.data(g[0]):n;
g[1]=l;
this.each(function(){
var c=m(this);
c.triggerHandler("setData"+r,g);
m.data(this,b,l);
c.triggerHandler("changeData"+r,g)
})
},null,l,1<arguments.length,null,!1))
},removeData:function(b){
return this.each(function(){
m.removeData(this,b)
})
}
});
m.extend({
queue:function(b,c,d){
var l;
if(b)return c=(c||"fx")+"queue",l=m._data(b,c),d&&(!l||m.isArray(d)?l=m._data(b,c,m.makeArray(d)):l.push(d)),l||[]
},dequeue:function(b,c){
c=c||"fx";
var d=m.queue(b,c),l=d.length,g=d.shift(),
r=m._queueHooks(b,c),e=function(){
m.dequeue(b,c)
};
"inprogress"===g&&(g=d.shift(),l--);
g&&("fx"===c&&d.unshift("inprogress"),delete r.stop,g.call(b,e,r));
!l&&r&&r.empty.fire()
},_queueHooks:function(b,c){
var d=c+"queueHooks";
return m._data(b,d)||m._data(b,d,{
empty:m.Callbacks("once memory").add(function(){
m.removeData(b,c+"queue",!0);
m.removeData(b,d,!0)
})
})
}
});
m.fn.extend({
queue:function(b,d){
var l=2;
return"string"!=typeof b&&(d=b,b="fx",l--),arguments.length<l?m.queue(this[0],b):d===c?this:this.each(function(){
var c=
m.queue(this,b,d);
m._queueHooks(this,b);
"fx"===b&&"inprogress"!==c[0]&&m.dequeue(this,b)
})
},dequeue:function(b){
return this.each(function(){
m.dequeue(this,b)
})
},delay:function(b,c){
return b=m.fx?m.fx.speeds[b]||b:b,c=c||"fx",this.queue(c,function(c,d){
var l=setTimeout(c,b);
d.stop=function(){
clearTimeout(l)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,d){
var l,g=1,r=m.Deferred(),e=this,f=this.length,q=function(){
--g||r.resolveWith(e,[e])
};
"string"!=typeof b&&(d=b,b=
c);
for(b=b||"fx";
f--;
)(l=m._data(e[f],b+"queueHooks"))&&l.empty&&(g++,l.empty.add(q));
return q(),r.promise(d)
}
});
var la,gb,Qa,Ra=/[\t\r\n]/g,hb=/\r/g,ib=/^(?:button|input)$/i,jb=/^(?:button|input|object|select|textarea)$/i,kb=/^a(?:rea|)$/i,lb=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Sa=m.support.getSetAttribute;
m.fn.extend({
attr:function(b,c){
return m.access(this,m.attr,b,c,1<arguments.length)
},removeAttr:function(b){
return this.each(function(){
m.removeAttr(this,
b)
})
},prop:function(b,c){
return m.access(this,m.prop,b,c,1<arguments.length)
},removeProp:function(b){
return b=m.propFix[b]||b,this.each(function(){
try{
this[b]=c,delete this[b]
}catch(d){

}
})
},addClass:function(b){
var c,d,l,g,r,e,f;
if(m.isFunction(b))return this.each(function(c){
m(this).addClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b){
c=b.split(pa);
d=0;
for(l=this.length;
d<l;
d++)if(g=this[d],1===g.nodeType)if(!g.className&&1===c.length)g.className=b;
else{
r=" "+g.className+" ";
e=0;
for(f=
c.length;
e<f;
e++)0>r.indexOf(" "+c[e]+" ")&&(r+=c[e]+" ");
g.className=m.trim(r)
}
}return this
},removeClass:function(b){
var d,l,g,r,e,f,q;
if(m.isFunction(b))return this.each(function(c){
m(this).removeClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b||b===c){
d=(b||"").split(pa);
f=0;
for(q=this.length;
f<q;
f++)if(g=this[f],1===g.nodeType&&g.className){
l=(" "+g.className+" ").replace(Ra," ");
r=0;
for(e=d.length;
r<e;
r++)for(;
0<=l.indexOf(" "+d[r]+" ");
)l=l.replace(" "+d[r]+" "," ");
g.className=
b?m.trim(l):""
}
}return this
},toggleClass:function(b,c){
var d=typeof b,l="boolean"==typeof c;
return m.isFunction(b)?this.each(function(d){
m(this).toggleClass(b.call(this,d,this.className,c),c)
}):this.each(function(){
if("string"===d)for(var g,r=0,e=m(this),f=c,q=b.split(pa);
g=q[r++];
)f=l?f:!e.hasClass(g),e[f?"addClass":"removeClass"](g);
else if("undefined"===d||"boolean"===d)this.className&&m._data(this,"__className__",this.className),this.className=this.className||!1===b?"":m._data(this,"__className__")||
""
})
},hasClass:function(b){
b=" "+b+" ";
for(var c=0,d=this.length;
c<d;
c++)if(1===this[c].nodeType&&0<=(" "+this[c].className+" ").replace(Ra," ").indexOf(b))return!0;
return!1
},val:function(b){
var d,l,g,r=this[0];
if(arguments.length)return g=m.isFunction(b),this.each(function(l){
var r,e=m(this);
if(1===this.nodeType&&(g?r=b.call(this,l,e.val()):r=b,null==r?r="":"number"==typeof r?r+="":m.isArray(r)&&(r=m.map(r,function(b){
return null==b?"":b+""
})),d=m.valHooks[this.type]||m.valHooks[this.nodeName.toLowerCase()],
!d||!("set"in d)||d.set(this,r,"value")===c))this.value=r
});
if(r)return d=m.valHooks[r.type]||m.valHooks[r.nodeName.toLowerCase()],d&&"get"in d&&(l=d.get(r,"value"))!==c?l:(l=r.value,"string"==typeof l?l.replace(hb,""):null==l?"":l)
}
});
m.extend({
valHooks:{
option:{
get:function(b){
var c=b.attributes.value;
return!c||c.specified?b.value:b.text
}
},select:{
get:function(b){
var c,d,l=b.selectedIndex,g=[],r=b.options,e="select-one"===b.type;
if(0>l)return null;
b=e?l:0;
for(d=e?l+1:r.length;
b<d;
b++)if(c=r[b],
c.selected&&(m.support.optDisabled?!c.disabled:null===c.getAttribute("disabled"))&&(!c.parentNode.disabled||!m.nodeName(c.parentNode,"optgroup"))){
c=m(c).val();
if(e)return c;
g.push(c)
}return e&&!g.length&&r.length?m(r[l]).val():g
},set:function(b,c){
var d=m.makeArray(c);
return m(b).find("option").each(function(){
this.selected=0<=m.inArray(m(this).val(),d)
}),d.length||(b.selectedIndex=-1),d
}
}
},attrFn:{

},attr:function(b,d,l,g){
var r,e,f=b.nodeType;
if(b&&!(3===f||8===f||2===f)){
if(g&&m.isFunction(m.fn[d]))return m(b)[d](l);

if("undefined"==typeof b.getAttribute)return m.prop(b,d,l);
(g=1!==f||!m.isXMLDoc(b))&&(d=d.toLowerCase(),e=m.attrHooks[d]||(lb.test(d)?gb:la));
if(l!==c){
if(null===l){
m.removeAttr(b,d);
return
}return e&&"set"in e&&g&&(r=e.set(b,l,d))!==c?r:(b.setAttribute(d,l+""),l)
}return e&&"get"in e&&g&&null!==(r=e.get(b,d))?r:(r=b.getAttribute(d),null===r?c:r)
}
},removeAttr:function(b,c){
var d,l,g,r,e=0;
if(c&&1===b.nodeType)for(l=c.split(pa);
e<l.length;
e++)(g=l[e])&&(d=m.propFix[g]||g,r=lb.test(g),r||m.attr(b,g,
""),b.removeAttribute(Sa?g:d),r&&d in b&&(b[d]=!1))
},attrHooks:{
type:{
set:function(b,c){
if(ib.test(b.nodeName)&&b.parentNode)m.error("type property can't be changed");
else if(!m.support.radioValue&&"radio"===c&&m.nodeName(b,"input")){
var d=b.value;
return b.setAttribute("type",c),d&&(b.value=d),c
}
}
},value:{
get:function(b,c){
return la&&m.nodeName(b,"button")?la.get(b,c):c in b?b.value:null
},set:function(b,c,d){
if(la&&m.nodeName(b,"button"))return la.set(b,c,d);
b.value=c
}
}
},propFix:{
tabindex:"tabIndex",
readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",usemap:"useMap",frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,d,l){
var g,r,e,f=b.nodeType;
if(b&&!(3===f||8===f||2===f))return e=1!==f||!m.isXMLDoc(b),e&&(d=m.propFix[d]||d,r=m.propHooks[d]),l!==c?r&&"set"in r&&(g=r.set(b,l,d))!==c?g:b[d]=l:r&&"get"in r&&null!==(g=r.get(b,d))?g:b[d]
},propHooks:{
tabIndex:{
get:function(b){
var d=
b.getAttributeNode("tabindex");
return d&&d.specified?parseInt(d.value,10):jb.test(b.nodeName)||kb.test(b.nodeName)&&b.href?0:c
}
}
}
});
gb={
get:function(b,d){
var l,g=m.prop(b,d);
return!0===g||"boolean"!=typeof g&&(l=b.getAttributeNode(d))&&!1!==l.nodeValue?d.toLowerCase():c
},set:function(b,c,d){
var l;
return!1===c?m.removeAttr(b,d):(l=m.propFix[d]||d,l in b&&(b[l]=!0),b.setAttribute(d,d.toLowerCase())),d
}
};
Sa||(Qa={
name:!0,id:!0,coords:!0
},la=m.valHooks.button={
get:function(b,d){
var l;
return l=b.getAttributeNode(d),
l&&(Qa[d]?""!==l.value:l.specified)?l.value:c
},set:function(b,c,d){
var l=b.getAttributeNode(d);
return l||(l=H.createAttribute(d),b.setAttributeNode(l)),l.value=c+""
}
},m.each(["width","height"],function(b,c){
m.attrHooks[c]=m.extend(m.attrHooks[c],{
set:function(b,d){
if(""===d)return b.setAttribute(c,"auto"),d
}
})
}),m.attrHooks.contenteditable={
get:la.get,set:function(b,c,d){
""===c&&(c="false");
la.set(b,c,d)
}
});
m.support.hrefNormalized||m.each(["href","src","width","height"],function(b,d){
m.attrHooks[d]=
m.extend(m.attrHooks[d],{
get:function(b){
b=b.getAttribute(d,2);
return null===b?c:b
}
})
});
m.support.style||(m.attrHooks.style={
get:function(b){
return b.style.cssText.toLowerCase()||c
},set:function(b,c){
return b.style.cssText=c+""
}
});
m.support.optSelected||(m.propHooks.selected=m.extend(m.propHooks.selected,{
get:function(b){
b=b.parentNode;
return b&&(b.selectedIndex,b.parentNode&&b.parentNode.selectedIndex),null
}
}));
m.support.enctype||(m.propFix.enctype="encoding");
m.support.checkOn||m.each(["radio",
"checkbox"],function(){
m.valHooks[this]={
get:function(b){
return null===b.getAttribute("value")?"on":b.value
}
}
});
m.each(["radio","checkbox"],function(){
m.valHooks[this]=m.extend(m.valHooks[this],{
set:function(b,c){
if(m.isArray(c))return b.checked=0<=m.inArray(m(b).val(),c)
}
})
});
var Fa=/^(?:textarea|input|select)$/i,mb=/^([^\.]*|)(?:\.(.+)|)$/,nb=/(?:^|\s)hover(\.\S+|)\b/,ob=/^key/,pb=/^(?:mouse|contextmenu)|click/,Ta=/^(?:focusinfocus|focusoutblur)$/,Ua=function(b){
return m.event.special.hover?b:b.replace(nb,
"mouseenter$1 mouseleave$1")
};
m.event={
add:function(b,d,l,g,r){
var e,f,q,s,j,n,D,v,B;
if(!(3===b.nodeType||8===b.nodeType||!d||!l||!(e=m._data(b)))){
l.handler&&(D=l,l=D.handler,r=D.selector);
l.guid||(l.guid=m.guid++);
(q=e.events)||(e.events=q={

});
(f=e.handle)||(e.handle=f=function(b){
return"undefined"!=typeof m&&(!b||m.event.triggered!==b.type)?m.event.dispatch.apply(f.elem,arguments):c
},f.elem=b);
d=m.trim(Ua(d)).split(" ");
for(e=0;
e<d.length;
e++){
s=mb.exec(d[e])||[];
j=s[1];
n=(s[2]||"").split(".").sort();

B=m.event.special[j]||{

};
j=(r?B.delegateType:B.bindType)||j;
B=m.event.special[j]||{

};
s=m.extend({
type:j,origType:s[1],data:g,handler:l,guid:l.guid,selector:r,needsContext:r&&m.expr.match.needsContext.test(r),namespace:n.join(".")
},D);
v=q[j];
if(!v&&(v=q[j]=[],v.delegateCount=0,!B.setup||!1===B.setup.call(b,g,n,f)))b.addEventListener?b.addEventListener(j,f,!1):b.attachEvent&&b.attachEvent("on"+j,f);
B.add&&(B.add.call(b,s),s.handler.guid||(s.handler.guid=l.guid));
r?v.splice(v.delegateCount++,0,s):v.push(s);

m.event.global[j]=!0
}b=null
}
},global:{

},remove:function(b,c,d,l,g){
var r,e,f,q,s,j,n,D,v,B,Y=m.hasData(b)&&m._data(b);
if(Y&&(n=Y.events)){
c=m.trim(Ua(c||"")).split(" ");
for(r=0;
r<c.length;
r++)if(e=mb.exec(c[r])||[],f=q=e[1],e=e[2],f){
D=m.event.special[f]||{

};
f=(l?D.delegateType:D.bindType)||f;
v=n[f]||[];
s=v.length;
e=e?RegExp("(^|\\.)"+e.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(j=0;
j<v.length;
j++)B=v[j],(g||q===B.origType)&&(!d||d.guid===B.guid)&&(!e||e.test(B.namespace))&&(!l||
l===B.selector||"**"===l&&B.selector)&&(v.splice(j--,1),B.selector&&v.delegateCount--,D.remove&&D.remove.call(b,B));
0===v.length&&s!==v.length&&((!D.teardown||!1===D.teardown.call(b,e,Y.handle))&&m.removeEvent(b,f,Y.handle),delete n[f])
}else for(f in n)m.event.remove(b,f+c[r],d,l,!0);
m.isEmptyObject(n)&&(delete Y.handle,m.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(d,l,g,r){
if(!g||3!==g.nodeType&&8!==g.nodeType){
var e,f,q,s,j,n,D,v=d.type||d;
s=[];

if(!Ta.test(v+m.event.triggered)&&(0<=v.indexOf("!")&&(v=v.slice(0,-1),e=!0),0<=v.indexOf(".")&&(s=v.split("."),v=s.shift(),s.sort()),g&&!m.event.customEvent[v]||m.event.global[v]))if(d="object"==typeof d?d[m.expando]?d:new m.Event(v,d):new m.Event(v),d.type=v,d.isTrigger=!0,d.exclusive=e,d.namespace=s.join("."),d.namespace_re=d.namespace?RegExp("(^|\\.)"+s.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,s=0>v.indexOf(":")?"on"+v:"",g){
if(d.result=c,d.target||(d.target=g),l=null!=l?m.makeArray(l):[],l.unshift(d),
j=m.event.special[v]||{

},!(j.trigger&&!1===j.trigger.apply(g,l))){
D=[[g,j.bindType||v]];
if(!r&&!j.noBubble&&!m.isWindow(g)){
f=j.delegateType||v;
e=Ta.test(f+v)?g:g.parentNode;
for(q=g;
e;
e=e.parentNode)D.push([e,f]),q=e;
q===(g.ownerDocument||H)&&D.push([q.defaultView||q.parentWindow||b,f])
}for(f=0;
f<D.length&&!d.isPropagationStopped();
f++)e=D[f][0],d.type=D[f][1],(n=(m._data(e,"events")||{

})[d.type]&&m._data(e,"handle"))&&n.apply(e,l),(n=s&&e[s])&&m.acceptData(e)&&n.apply&&!1===n.apply(e,l)&&d.preventDefault();

return d.type=v,!r&&!d.isDefaultPrevented()&&(!j._default||!1===j._default.apply(g.ownerDocument,l))&&("click"!==v||!m.nodeName(g,"a"))&&m.acceptData(g)&&s&&g[v]&&("focus"!==v&&"blur"!==v||0!==d.target.offsetWidth)&&!m.isWindow(g)&&(q=g[s],q&&(g[s]=null),m.event.triggered=v,g[v](),m.event.triggered=c,q&&(g[s]=q)),d.result
}
}else for(f in g=m.cache,g)g[f].events&&g[f].events[v]&&m.event.trigger(d,l,g[f].handle.elem,!0)
}
},dispatch:function(d){
d=m.event.fix(d||b.event);
var l,g,r,e,f,q,s=(m._data(this,
"events")||{

})[d.type]||[],j=s.delegateCount,n=D.call(arguments),v=!d.exclusive&&!d.namespace,B=m.event.special[d.type]||{

},Y=[];
n[0]=d;
d.delegateTarget=this;
if(!(B.preDispatch&&!1===B.preDispatch.call(this,d))){
if(j&&(!d.button||"click"!==d.type))for(g=d.target;
g!=this;
g=g.parentNode||this)if(!0!==g.disabled||"click"!==d.type){
e={

};
f=[];
for(l=0;
l<j;
l++)r=s[l],q=r.selector,e[q]===c&&(e[q]=r.needsContext?0<=m(q,this).index(g):m.find(q,this,null,[g]).length),e[q]&&f.push(r);
f.length&&Y.push({
elem:g,
matches:f
})
}s.length>j&&Y.push({
elem:this,matches:s.slice(j)
});
for(l=0;
l<Y.length&&!d.isPropagationStopped();
l++){
e=Y[l];
d.currentTarget=e.elem;
for(g=0;
g<e.matches.length&&!d.isImmediatePropagationStopped();
g++)if(r=e.matches[g],v||!d.namespace&&!r.namespace||d.namespace_re&&d.namespace_re.test(r.namespace))d.data=r.data,d.handleObj=r,r=((m.event.special[r.origType]||{

}).handle||r.handler).apply(e.elem,n),r!==c&&(d.result=r,!1===r&&(d.preventDefault(),d.stopPropagation()))
}return B.postDispatch&&
B.postDispatch.call(this,d),d.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,c){
return null==b.which&&(b.which=null!=c.charCode?c.charCode:c.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),
filter:function(b,d){
var l,g,r,m=d.button,e=d.fromElement;
return null==b.pageX&&null!=d.clientX&&(l=b.target.ownerDocument||H,g=l.documentElement,r=l.body,b.pageX=d.clientX+(g&&g.scrollLeft||r&&r.scrollLeft||0)-(g&&g.clientLeft||r&&r.clientLeft||0),b.pageY=d.clientY+(g&&g.scrollTop||r&&r.scrollTop||0)-(g&&g.clientTop||r&&r.clientTop||0)),!b.relatedTarget&&e&&(b.relatedTarget=e===b.target?d.toElement:e),!b.which&&m!==c&&(b.which=m&1?1:m&2?3:m&4?2:0),b
}
},fix:function(b){
if(b[m.expando])return b;
var c,
d,l=b,g=m.event.fixHooks[b.type]||{

},r=g.props?this.props.concat(g.props):this.props;
b=m.Event(l);
for(c=r.length;
c;
)d=r[--c],b[d]=l[d];
return b.target||(b.target=l.srcElement||H),3===b.target.nodeType&&(b.target=b.target.parentNode),b.metaKey=!!b.metaKey,g.filter?g.filter(b,l):b
},special:{
load:{
noBubble:!0
},focus:{
delegateType:"focusin"
},blur:{
delegateType:"focusout"
},beforeunload:{
setup:function(b,c,d){
m.isWindow(this)&&(this.onbeforeunload=d)
},teardown:function(b,c){
this.onbeforeunload===c&&(this.onbeforeunload=
null)
}
}
},simulate:function(b,c,d,l){
b=m.extend(new m.Event,d,{
type:b,isSimulated:!0,originalEvent:{

}
});
l?m.event.trigger(b,null,c):m.event.dispatch.call(c,b);
b.isDefaultPrevented()&&d.preventDefault()
}
};
m.event.handle=m.event.dispatch;
m.removeEvent=H.removeEventListener?function(b,c,d){
b.removeEventListener&&b.removeEventListener(c,d,!1)
}:function(b,c,d){
c="on"+c;
b.detachEvent&&("undefined"==typeof b[c]&&(b[c]=null),b.detachEvent(c,d))
};
m.Event=function(b,c){
if(this instanceof m.Event)b&&b.type?(this.originalEvent=
b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?j:f):this.type=b,c&&m.extend(this,c),this.timeStamp=b&&b.timeStamp||m.now(),this[m.expando]=!0;
else return new m.Event(b,c)
};
m.Event.prototype={
preventDefault:function(){
this.isDefaultPrevented=j;
var b=this.originalEvent;
b&&(b.preventDefault?b.preventDefault():b.returnValue=!1)
},stopPropagation:function(){
this.isPropagationStopped=j;
var b=this.originalEvent;
b&&(b.stopPropagation&&
b.stopPropagation(),b.cancelBubble=!0)
},stopImmediatePropagation:function(){
this.isImmediatePropagationStopped=j;
this.stopPropagation()
},isDefaultPrevented:f,isPropagationStopped:f,isImmediatePropagationStopped:f
};
m.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(b,c){
m.event.special[b]={
delegateType:c,bindType:c,handle:function(b){
var d,l=b.relatedTarget,g=b.handleObj;
if(!l||l!==this&&!m.contains(this,l))b.type=g.origType,d=g.handler.apply(this,arguments),b.type=c;
return d
}
}
});
m.support.submitBubbles||
(m.event.special.submit={
setup:function(){
if(m.nodeName(this,"form"))return!1;
m.event.add(this,"click._submit keypress._submit",function(b){
b=b.target;
(b=m.nodeName(b,"input")||m.nodeName(b,"button")?b.form:c)&&!m._data(b,"_submit_attached")&&(m.event.add(b,"submit._submit",function(b){
b._submit_bubble=!0
}),m._data(b,"_submit_attached",!0))
})
},postDispatch:function(b){
b._submit_bubble&&(delete b._submit_bubble,this.parentNode&&!b.isTrigger&&m.event.simulate("submit",this.parentNode,b,!0))
},teardown:function(){
if(m.nodeName(this,
"form"))return!1;
m.event.remove(this,"._submit")
}
});
m.support.changeBubbles||(m.event.special.change={
setup:function(){
if(Fa.test(this.nodeName)){
if("checkbox"===this.type||"radio"===this.type)m.event.add(this,"propertychange._change",function(b){
"checked"===b.originalEvent.propertyName&&(this._just_changed=!0)
}),m.event.add(this,"click._change",function(b){
this._just_changed&&!b.isTrigger&&(this._just_changed=!1);
m.event.simulate("change",this,b,!0)
});
return!1
}m.event.add(this,"beforeactivate._change",
function(b){
b=b.target;
Fa.test(b.nodeName)&&!m._data(b,"_change_attached")&&(m.event.add(b,"change._change",function(b){
this.parentNode&&!b.isSimulated&&!b.isTrigger&&m.event.simulate("change",this.parentNode,b,!0)
}),m._data(b,"_change_attached",!0))
})
},handle:function(b){
var c=b.target;
if(this!==c||b.isSimulated||b.isTrigger||"radio"!==c.type&&"checkbox"!==c.type)return b.handleObj.handler.apply(this,arguments)
},teardown:function(){
return m.event.remove(this,"._change"),!Fa.test(this.nodeName)
}
});

m.support.focusinBubbles||m.each({
focus:"focusin",blur:"focusout"
},function(b,c){
var d=0,l=function(b){
m.event.simulate(c,b.target,m.event.fix(b),!0)
};
m.event.special[c]={
setup:function(){
0===d++&&H.addEventListener(b,l,!0)
},teardown:function(){
0===--d&&H.removeEventListener(b,l,!0)
}
}
});
m.fn.extend({
on:function(b,d,l,g,r){
var e,q;
if("object"==typeof b){
"string"!=typeof d&&(l=l||d,d=c);
for(q in b)this.on(q,d,l,b[q],r);
return this
}null==l&&null==g?(g=d,l=d=c):null==g&&("string"==typeof d?(g=l,l=c):
(g=l,l=d,d=c));
if(!1===g)g=f;
else if(!g)return this;
return 1===r&&(e=g,g=function(b){
return m().off(b),e.apply(this,arguments)
},g.guid=e.guid||(e.guid=m.guid++)),this.each(function(){
m.event.add(this,b,g,l,d)
})
},one:function(b,c,d,l){
return this.on(b,c,d,l,1)
},off:function(b,d,l){
var g,r;
if(b&&b.preventDefault&&b.handleObj)return g=b.handleObj,m(b.delegateTarget).off(g.namespace?g.origType+"."+g.namespace:g.origType,g.selector,g.handler),this;
if("object"==typeof b){
for(r in b)this.off(r,d,b[r]);
return this
}if(!1===
d||"function"==typeof d)l=d,d=c;
return!1===l&&(l=f),this.each(function(){
m.event.remove(this,b,l,d)
})
},bind:function(b,c,d){
return this.on(b,null,c,d)
},unbind:function(b,c){
return this.off(b,null,c)
},live:function(b,c,d){
return m(this.context).on(b,this.selector,c,d),this
},die:function(b,c){
return m(this.context).off(b,this.selector||"**",c),this
},delegate:function(b,c,d,l){
return this.on(c,b,d,l)
},undelegate:function(b,c,d){
return 1===arguments.length?this.off(b,"**"):this.off(c,b||"**",d)
},trigger:function(b,
c){
return this.each(function(){
m.event.trigger(b,c,this)
})
},triggerHandler:function(b,c){
if(this[0])return m.event.trigger(b,c,this[0],!0)
},toggle:function(b){
var c=arguments,d=b.guid||m.guid++,l=0,g=function(d){
var g=(m._data(this,"lastToggle"+b.guid)||0)%l;
return m._data(this,"lastToggle"+b.guid,g+1),d.preventDefault(),c[g].apply(this,arguments)||!1
};
for(g.guid=d;
l<c.length;
)c[l++].guid=d;
return this.click(g)
},hover:function(b,c){
return this.mouseenter(b).mouseleave(c||b)
}
});
m.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),
function(b,c){
m.fn[c]=function(b,d){
return null==d&&(d=b,b=null),0<arguments.length?this.on(c,null,b,d):this.trigger(c)
};
ob.test(c)&&(m.event.fixHooks[c]=m.event.keyHooks);
pb.test(c)&&(m.event.fixHooks[c]=m.event.mouseHooks)
});
var qb=b,U=function(b,c,d,l){
d=d||[];
c=c||ma;
var g,r,m,e,f=c.nodeType;
if(!b||"string"!=typeof b)return d;
if(1!==f&&9!==f)return[];
m=Db(c);
if(!m&&!l&&(g=Qc.exec(b)))if(e=g[1])if(9===f){
r=c.getElementById(e);
if(!r||!r.parentNode)return d;
if(r.id===e)return d.push(r),d
}else{
if(c.ownerDocument&&
(r=c.ownerDocument.getElementById(e))&&lc(c,r)&&r.id===e)return d.push(r),d
}else{
if(g[2])return Va.apply(d,Wa.call(c.getElementsByTagName(b),0)),d;
if((e=g[3])&&mc&&c.getElementsByClassName)return Va.apply(d,Wa.call(c.getElementsByClassName(e),0)),d
}return Rb(b.replace(Eb,"$1"),c,d,l,m)
},ua=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===b
}
},Xa=function(b){
return function(c){
var d=c.nodeName.toLowerCase();
return("input"===d||"button"===d)&&c.type===b
}
},oa=function(b){
return na(function(c){
return c=
+c,na(function(d,l){
for(var g,r=b([],d.length,c),m=r.length;
m--;
)d[g=r[m]]&&(d[g]=!(l[g]=d[g]))
})
})
},wa=function(b,c,d){
if(b===c)return d;
for(b=b.nextSibling;
b;
){
if(b===c)return-1;
b=b.nextSibling
}return 1
},xa=function(b,c){
var d,l,g,r,m,e,f;
if(m=nc[ca][b])return c?0:m.slice(0);
m=b;
e=[];
for(f=aa.preFilter;
m;
){
if(!d||(l=Rc.exec(m)))l&&(m=m.slice(l[0].length)),e.push(g=[]);
d=!1;
if(l=Sc.exec(m))g.push(d=new oc(l.shift())),m=m.slice(d.length),d.type=l[0].replace(Eb," ");
for(r in aa.filter)(l=Fb[r].exec(m))&&
(!f[r]||(l=f[r](l,ma,!0)))&&(g.push(d=new oc(l.shift())),m=m.slice(d.length),d.type=r,d.matches=l);
if(!d)break
}return c?m.length:m?U.error(b):nc(b,e).slice(0)
},Tb=function(b,c,d){
var l=c.dir,g=d&&"parentNode"===c.dir,r=Tc++;
return c.first?function(c,d,r){
for(;
c=c[l];
)if(g||1===c.nodeType)return b(c,d,r)
}:function(c,d,m){
if(m)for(;
c=c[l];
){
if((g||1===c.nodeType)&&b(c,d,m))return c
}else for(var e,f=rb+" "+r+" ",q=f+Sb;
c=c[l];
)if(g||1===c.nodeType){
if((e=c[ca])===q)return c.sizset;
if("string"==typeof e&&
0===e.indexOf(f)){
if(c.sizset)return c
}else{
c[ca]=q;
if(b(c,d,m))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},Ub=function(b){
return 1<b.length?function(c,d,l){
for(var g=b.length;
g--;
)if(!b[g](c,d,l))return!1;
return!0
}:b[0]
},Gb=function(b,c,d,l,g){
for(var r,m=[],e=0,f=b.length,q=null!=c;
e<f;
e++)if(r=b[e])if(!d||d(r,l,g))m.push(r),q&&c.push(e);
return m
},Vb=function(b,c,d,l,g,r){
return l&&!l[ca]&&(l=Vb(l)),g&&!g[ca]&&(g=Vb(g,r)),na(function(r,m,e,f){
if(!r||!g){
var q,s,j=[],n=[],D=m.length;
if(!(s=r)){
s=c||"*";

var v=e.nodeType?[e]:e,B=[];
q=0;
for(var Y=v.length;
q<Y;
q++)U(s,v[q],B,r);
s=B
}v=b&&(r||!c)?Gb(s,j,b,e,f):s;
B=d?g||(r?b:D||l)?[]:m:v;
d&&d(v,B,e,f);
if(l){
s=Gb(B,n);
l(s,[],e,f);
for(e=s.length;
e--;
)if(q=s[e])B[n[e]]=!(v[n[e]]=q)
}if(r)for(e=b&&B.length;
e--;
){
if(q=B[e])r[j[e]]=!(m[j[e]]=q)
}else B=Gb(B===m?B.splice(D,B.length):B),g?g(null,m,B,f):Va.apply(m,B)
}
})
},Wb=function(b){
var c,d,l,g=b.length,r=aa.relative[b[0].type];
d=r||aa.relative[" "];
for(var m=r?1:0,e=Tb(function(b){
return b===c
},d,!0),f=Tb(function(b){
return-1<
pc.call(c,b)
},d,!0),q=[function(b,d,l){
return!r&&(l||d!==Hb)||((c=d).nodeType?e(b,d,l):f(b,d,l))
}];
m<g;
m++)if(d=aa.relative[b[m].type])q=[Tb(Ub(q),d)];
else{
d=aa.filter[b[m].type].apply(null,b[m].matches);
if(d[ca]){
for(l=++m;
l<g&&!aa.relative[b[l].type];
l++);
return Vb(1<m&&Ub(q),1<m&&b.slice(0,m-1).join("").replace(Eb,"$1"),d,m<l&&Wb(b.slice(m,l)),l<g&&Wb(b=b.slice(l)),l<g&&b.join(""))
}q.push(d)
}return Ub(q)
},Rb=function(b,c,d,l,g){
var r,m,e,f,q=xa(b);
if(!l&&1===q.length){
m=q[0]=q[0].slice(0);
if(2<
m.length&&"ID"===(e=m[0]).type&&9===c.nodeType&&!g&&aa.relative[m[1].type]){
c=aa.find.ID(e.matches[0].replace(Ga,""),c,g)[0];
if(!c)return d;
b=b.slice(m.shift().length)
}for(r=Fb.POS.test(b)?-1:m.length-1;
0<=r;
r--){
e=m[r];
if(aa.relative[f=e.type])break;
if(f=aa.find[f])if(l=f(e.matches[0].replace(Ga,""),Xb.test(m[0].type)&&c.parentNode||c,g)){
m.splice(r,1);
b=l.length&&m.join("");
if(!b)return Va.apply(d,Wa.call(l,0)),d;
break
}
}
}return Yb(b,q)(l,c,g,d,Xb.test(b)),d
},qc=function(){

},Sb,Zb,aa,Ib,Db,lc,Yb,
$b,sb,Hb,rc=!0,ca=("sizcache"+Math.random()).replace(".",""),oc=String,ma=qb.document,ja=ma.documentElement,rb=0,Tc=0,Uc=[].pop,Va=[].push,Wa=[].slice,pc=[].indexOf||function(b){
for(var c=0,d=this.length;
c<d;
c++)if(this[c]===b)return c;
return-1
},na=function(b,c){
return b[ca]=null==c||c,b
},ac=function(){
var b={

},c=[];
return na(function(d,l){
return c.push(d)>aa.cacheLength&&delete b[c.shift()],b[d]=l
},b)
},sc=ac(),nc=ac(),tc=ac(),uc="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",bc=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+uc+")|[^:]|\\\\.)*|.*))\\)|)",Eb=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Rc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,Sc=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,Vc=RegExp(bc),Qc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,Xb=/[\x20\t\r\n\f]*[+~]/,Wc=/h\d/i,Xc=/input|select|textarea|button/i,Ga=/\\(?!\\)/g,
Fb={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+uc),PSEUDO:RegExp("^"+bc),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
"i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)","i")
},ya=function(b){
var c=ma.createElement("div");
try{
return b(c)
}catch(d){
return!1
}finally{

}
},Yc=ya(function(b){
return b.appendChild(ma.createComment("")),!b.getElementsByTagName("*").length
}),Zc=ya(function(b){
return b.innerHTML="<a href='#'></a>",b.firstChild&&"undefined"!==typeof b.firstChild.getAttribute&&"#"===b.firstChild.getAttribute("href")
}),
$c=ya(function(b){
b.innerHTML="<select></select>";
b=typeof b.lastChild.getAttribute("multiple");
return"boolean"!==b&&"string"!==b
}),mc=ya(function(b){
return b.innerHTML="<div class='hidden e'></div><div class='hidden'></div>",!b.getElementsByClassName||!b.getElementsByClassName("e").length?!1:(b.lastChild.className="e",2===b.getElementsByClassName("e").length)
}),ad=ya(function(b){
b.id=ca+0;
b.innerHTML="<a name='"+ca+"'></a><div name='"+ca+"'></div>";
ja.insertBefore(b,ja.firstChild);
var c=ma.getElementsByName&&
ma.getElementsByName(ca).length===2+ma.getElementsByName(ca+0).length;
return Zb=!ma.getElementById(ca),ja.removeChild(b),c
});
try{
Wa.call(ja.childNodes,0)[0].nodeType
}catch(Jd){
Wa=function(b){
for(var c,d=[];
c=this[b];
b++)d.push(c);
return d
}
}U.matches=function(b,c){
return U(b,null,null,c)
};
U.matchesSelector=function(b,c){
return 0<U(c,null,null,[b]).length
};
Ib=U.getText=function(b){
var c,d="",l=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)d+=Ib(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[l];
l++)d+=Ib(c);
return d
};
Db=U.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
lc=U.contains=ja.contains?function(b,c){
var d=9===b.nodeType?b.documentElement:b,l=c&&c.parentNode;
return b===l||!(!l||!(1===l.nodeType&&d.contains&&d.contains(l)))
}:ja.compareDocumentPosition?function(b,c){
return c&&!!(b.compareDocumentPosition(c)&16)
}:function(b,c){
for(;
c=c.parentNode;
)if(c===b)return!0;

return!1
};
U.attr=function(b,c){
var d,l=Db(b);
return l||(c=c.toLowerCase()),(d=aa.attrHandle[c])?d(b):l||$c?b.getAttribute(c):(d=b.getAttributeNode(c),d?"boolean"==typeof b[c]?b[c]?c:null:d.specified?d.value:null:null)
};
aa=U.selectors={
cacheLength:50,createPseudo:na,match:Fb,attrHandle:Zc?{

}:{
href:function(b){
return b.getAttribute("href",2)
},type:function(b){
return b.getAttribute("type")
}
},find:{
ID:Zb?function(b,c,d){
if("undefined"!==typeof c.getElementById&&!d)return(b=c.getElementById(b))&&b.parentNode?
[b]:[]
}:function(b,c,d){
if("undefined"!==typeof c.getElementById&&!d)return(c=c.getElementById(b))?c.id===b||"undefined"!==typeof c.getAttributeNode&&c.getAttributeNode("id").value===b?[c]:void 0:[]
},TAG:Yc?function(b,c){
if("undefined"!==typeof c.getElementsByTagName)return c.getElementsByTagName(b)
}:function(b,c){
var d=c.getElementsByTagName(b);
if("*"===b){
for(var l,g=[],r=0;
l=d[r];
r++)1===l.nodeType&&g.push(l);
return g
}return d
},NAME:ad&&function(b,c){
if("undefined"!==typeof c.getElementsByName)return c.getElementsByName(name)
},
CLASS:mc&&function(b,c,d){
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
return b[1]=b[1].replace(Ga,""),b[3]=(b[4]||b[5]||"").replace(Ga,""),"~="===b[2]&&(b[3]=" "+b[3]+" "),b.slice(0,4)
},CHILD:function(b){
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||U.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&U.error(b[0]),b
},PSEUDO:function(b){
var c,d;
if(Fb.CHILD.test(b[0]))return null;
if(b[3])b[2]=b[3];
else if(c=b[4])Vc.test(c)&&(d=xa(c,!0))&&(d=c.indexOf(")",c.length-d)-c.length)&&(c=c.slice(0,d),b[0]=b[0].slice(0,d)),b[2]=c;
return b.slice(0,3)
}
},filter:{
ID:Zb?function(b){
return b=b.replace(Ga,""),function(c){
return c.getAttribute("id")===b
}
}:function(b){
return b=b.replace(Ga,""),function(c){
return(c="undefined"!==typeof c.getAttributeNode&&
c.getAttributeNode("id"))&&c.value===b
}
},TAG:function(b){
return"*"===b?function(){
return!0
}:(b=b.replace(Ga,"").toLowerCase(),function(c){
return c.nodeName&&c.nodeName.toLowerCase()===b
})
},CLASS:function(b){
var c=sc[ca][b];
return c||(c=sc(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
return c.test(b.className||"undefined"!==typeof b.getAttribute&&b.getAttribute("class")||"")
}
},ATTR:function(b,c,d){
return function(l){
l=U.attr(l,b);
return null==l?"!="===c:c?(l+="","="===
c?l===d:"!="===c?l!==d:"^="===c?d&&0===l.indexOf(d):"*="===c?d&&-1<l.indexOf(d):"$="===c?d&&l.substr(l.length-d.length)===d:"~="===c?-1<(" "+l+" ").indexOf(d):"|="===c?l===d||l.substr(0,d.length+1)===d+"-":!1):!0
}
},CHILD:function(b,c,d,l){
return"nth"===b?function(b){
var c,g;
c=b.parentNode;
if(1===d&&0===l)return!0;
if(c){
g=0;
for(c=c.firstChild;
c&&!(1===c.nodeType&&(g++,b===c));
c=c.nextSibling);

}return g-=l,g===d||0===g%d&&0<=g/d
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
var d,l=aa.pseudos[b]||aa.setFilters[b.toLowerCase()]||U.error("unsupported pseudo: "+b);
return l[ca]?l(c):1<l.length?(d=[b,b,"",c],aa.setFilters.hasOwnProperty(b.toLowerCase())?na(function(b,d){
for(var g,r=l(b,c),m=r.length;
m--;
)g=pc.call(b,r[m]),b[g]=!(d[g]=r[m])
}):function(b){
return l(b,0,d)
}):l
}
},pseudos:{
not:na(function(b){
var c=[],d=[],l=Yb(b.replace(Eb,
"$1"));
return l[ca]?na(function(b,c,d,g){
g=l(b,null,g,[]);
for(var r=b.length;
r--;
)if(d=g[r])b[r]=!(c[r]=d)
}):function(b,g,r){
return c[0]=b,l(c,null,r,d),!d.pop()
}
}),has:na(function(b){
return function(c){
return 0<U(b,c).length
}
}),contains:na(function(b){
return function(c){
return-1<(c.textContent||c.innerText||Ib(c)).indexOf(b)
}
}),enabled:function(b){
return!1===b.disabled
},disabled:function(b){
return!0===b.disabled
},checked:function(b){
var c=b.nodeName.toLowerCase();
return"input"===c&&!!b.checked||
"option"===c&&!!b.selected
},selected:function(b){
return b.parentNode&&b.parentNode.selectedIndex,!0===b.selected
},parent:function(b){
return!aa.pseudos.empty(b)
},empty:function(b){
var c;
for(b=b.firstChild;
b;
){
if("@"<b.nodeName||3===(c=b.nodeType)||4===c)return!1;
b=b.nextSibling
}return!0
},header:function(b){
return Wc.test(b.nodeName)
},text:function(b){
var c,d;
return"input"===b.nodeName.toLowerCase()&&"text"===(c=b.type)&&(null==(d=b.getAttribute("type"))||d.toLowerCase()===c)
},radio:ua("radio"),checkbox:ua("checkbox"),
file:ua("file"),password:ua("password"),image:ua("image"),submit:Xa("submit"),reset:Xa("reset"),button:function(b){
var c=b.nodeName.toLowerCase();
return"input"===c&&"button"===b.type||"button"===c
},input:function(b){
return Xc.test(b.nodeName)
},focus:function(b){
var c=b.ownerDocument;
return b===c.activeElement&&(!c.hasFocus||c.hasFocus())&&(!!b.type||!!b.href)
},active:function(b){
return b===b.ownerDocument.activeElement
},first:oa(function(){
return[0]
}),last:oa(function(b,c){
return[c-1]
}),eq:oa(function(b,
c,d){
return[0>d?d+c:d]
}),even:oa(function(b,c){
for(var d=0;
d<c;
d+=2)b.push(d);
return b
}),odd:oa(function(b,c){
for(var d=1;
d<c;
d+=2)b.push(d);
return b
}),lt:oa(function(b,c,d){
for(c=0>d?d+c:d;
0<=--c;
)b.push(c);
return b
}),gt:oa(function(b,c,d){
for(d=0>d?d+c:d;
++d<c;
)b.push(d);
return b
})
}
};
$b=ja.compareDocumentPosition?function(b,c){
return b===c?(sb=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return sb=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var d,l,g=[],r=[];
d=b.parentNode;
l=c.parentNode;
var m=d;
if(d===l)return wa(b,c);
if(!d)return-1;
if(!l)return 1;
for(;
m;
)g.unshift(m),m=m.parentNode;
for(m=l;
m;
)r.unshift(m),m=m.parentNode;
d=g.length;
l=r.length;
for(m=0;
m<d&&m<l;
m++)if(g[m]!==r[m])return wa(g[m],r[m]);
return m===d?wa(b,r[m],-1):wa(g[m],c,1)
};
[0,0].sort($b);
rc=!sb;
U.uniqueSort=function(b){
var c,d=1;
sb=rc;
b.sort($b);
if(sb)for(;
c=b[d];
d++)c===b[d-1]&&b.splice(d--,1);

return b
};
U.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
Yb=U.compile=function(b,c){
var d,l=[],g=[],r=tc[ca][b];
if(!r){
c||(c=xa(b));
for(d=c.length;
d--;
)r=Wb(c[d]),r[ca]?l.push(r):g.push(r);
var m=0<l.length,e=0<g.length,f=function(b,c,d,r,q){
var s,j,n=[],D=0,v="0",R=b&&[],B=null!=q,Y=Hb,M=b||e&&aa.find.TAG("*",q&&c.parentNode||c),x=rb+=null==Y?1:Math.E;
for(B&&(Hb=c!==ma&&c,Sb=f.el);
null!=(q=M[v]);
v++){
if(e&&q){
for(s=0;
j=g[s];
s++)if(j(q,c,d)){
r.push(q);
break
}B&&(rb=x,
Sb=++f.el)
}m&&((q=!j&&q)&&D--,b&&R.push(q))
}D+=v;
if(m&&v!==D){
for(s=0;
j=l[s];
s++)j(R,n,c,d);
if(b){
if(0<D)for(;
v--;
)!R[v]&&!n[v]&&(n[v]=Uc.call(r));
n=Gb(n)
}Va.apply(r,n);
B&&!b&&0<n.length&&1<D+l.length&&U.uniqueSort(r)
}return B&&(rb=x,Hb=Y),R
};
d=(f.el=0,m?na(f):f);
r=tc(b,d)
}return r
};
if(ma.querySelectorAll){
var vc,bd=Rb,cd=/'|\\/g,dd=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,sa=[":focus"],Jb=[":active",":focus"],Kb=ja.matchesSelector||ja.mozMatchesSelector||ja.webkitMatchesSelector||ja.oMatchesSelector||
ja.msMatchesSelector;
ya(function(b){
b.innerHTML="<select><option selected=''></option></select>";
b.querySelectorAll("[selected]").length||sa.push("\\[[\\x20\\t\\r\\n\\f]*(?:checked|disabled|ismap|multiple|readonly|selected|value)");
b.querySelectorAll(":checked").length||sa.push(":checked")
});
ya(function(b){
b.innerHTML="<p test=''></p>";
b.querySelectorAll("[test^='']").length&&sa.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:\"\"|'')");
b.innerHTML="<input type='hidden'/>";
b.querySelectorAll(":enabled").length||
sa.push(":enabled",":disabled")
});
sa=RegExp(sa.join("|"));
Rb=function(b,c,d,l,g){
if(!l&&!g&&(!sa||!sa.test(b))){
var r,m,e=!0,f=ca;
m=c;
r=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
r=xa(b);
(e=c.getAttribute("id"))?f=e.replace(cd,"\\$&"):c.setAttribute("id",f);
f="[id='"+f+"'] ";
for(m=r.length;
m--;
)r[m]=f+r[m].join("");
m=Xb.test(b)&&c.parentNode||c;
r=r.join(",")
}if(r)try{
return Va.apply(d,Wa.call(m.querySelectorAll(r),0)),d
}catch(q){

}finally{
e||c.removeAttribute("id")
}
}return bd(b,
c,d,l,g)
};
Kb&&(ya(function(b){
vc=Kb.call(b,"div");
try{
Kb.call(b,"[test!='']:sizzle"),Jb.push("!=",bc)
}catch(c){

}
}),Jb=RegExp(Jb.join("|")),U.matchesSelector=function(b,c){
c=c.replace(dd,"='$1']");
if(!Db(b)&&!Jb.test(c)&&(!sa||!sa.test(c)))try{
var d=Kb.call(b,c);
if(d||vc||b.document&&11!==b.document.nodeType)return d
}catch(l){

}return 0<U(c,null,null,[b]).length
})
}aa.pseudos.nth=aa.pseudos.eq;
aa.filters=qc.prototype=aa.pseudos;
aa.setFilters=new qc;
U.attr=m.attr;
m.find=U;
m.expr=U.selectors;
m.expr[":"]=
m.expr.pseudos;
m.unique=U.uniqueSort;
m.text=U.getText;
m.isXMLDoc=U.isXML;
m.contains=U.contains;
var ed=/Until$/,fd=/^(?:parents|prev(?:Until|All))/,Mc=/^.[^:#\[\.,]*$/,wc=m.expr.match.needsContext,gd={
children:!0,contents:!0,next:!0,prev:!0
};
m.fn.extend({
find:function(b){
var c,d,l,g,r,e,f=this;
if("string"!=typeof b)return m(b).filter(function(){
c=0;
for(d=f.length;
c<d;
c++)if(m.contains(f[c],this))return!0
});
e=this.pushStack("","find",b);
c=0;
for(d=this.length;
c<d;
c++)if(l=e.length,m.find(b,this[c],e),
0<c)for(g=l;
g<e.length;
g++)for(r=0;
r<l;
r++)if(e[r]===e[g]){
e.splice(g--,1);
break
}return e
},has:function(b){
var c,d=m(b,this),l=d.length;
return this.filter(function(){
for(c=0;
c<l;
c++)if(m.contains(this,d[c]))return!0
})
},not:function(b){
return this.pushStack(g(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(g(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?wc.test(b)?0<=m(b,this.context).index(this[0]):0<m.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,
c){
for(var d,l=0,g=this.length,r=[],e=wc.test(b)||"string"!=typeof b?m(b,c||this.context):0;
l<g;
l++)for(d=this[l];
d&&d.ownerDocument&&d!==c&&11!==d.nodeType;
){
if(e?-1<e.index(d):m.find.matchesSelector(d,b)){
r.push(d);
break
}d=d.parentNode
}return r=1<r.length?m.unique(r):r,this.pushStack(r,"closest",b)
},index:function(b){
return b?"string"==typeof b?m.inArray(this[0],m(b)):m.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var d="string"==typeof b?
m(b,c):m.makeArray(b&&b.nodeType?[b]:b),l=m.merge(this.get(),d);
return this.pushStack(p(d[0])||p(l[0])?l:m.unique(l))
},addBack:function(b){
return this.add(null==b?this.prevObject:this.prevObject.filter(b))
}
});
m.fn.andSelf=m.fn.addBack;
m.each({
parent:function(b){
return(b=b.parentNode)&&11!==b.nodeType?b:null
},parents:function(b){
return m.dir(b,"parentNode")
},parentsUntil:function(b,c,d){
return m.dir(b,"parentNode",d)
},next:function(b){
return n(b,"nextSibling")
},prev:function(b){
return n(b,"previousSibling")
},
nextAll:function(b){
return m.dir(b,"nextSibling")
},prevAll:function(b){
return m.dir(b,"previousSibling")
},nextUntil:function(b,c,d){
return m.dir(b,"nextSibling",d)
},prevUntil:function(b,c,d){
return m.dir(b,"previousSibling",d)
},siblings:function(b){
return m.sibling((b.parentNode||{

}).firstChild,b)
},children:function(b){
return m.sibling(b.firstChild)
},contents:function(b){
return m.nodeName(b,"iframe")?b.contentDocument||b.contentWindow.document:m.merge([],b.childNodes)
}
},function(b,c){
m.fn[b]=function(d,
l){
var g=m.map(this,c,d);
return ed.test(b)||(l=d),l&&"string"==typeof l&&(g=m.filter(l,g)),g=1<this.length&&!gd[b]?m.unique(g):g,1<this.length&&fd.test(b)&&(g=g.reverse()),this.pushStack(g,b,D.call(arguments).join(","))
}
});
m.extend({
filter:function(b,c,d){
return d&&(b=":not("+b+")"),1===c.length?m.find.matchesSelector(c[0],b)?[c[0]]:[]:m.find.matches(b,c)
},dir:function(b,d,l){
var g=[];
for(b=b[d];
b&&9!==b.nodeType&&(l===c||1!==b.nodeType||!m(b).is(l));
)1===b.nodeType&&g.push(b),b=b[d];
return g
},sibling:function(b,
c){
for(var d=[];
b;
b=b.nextSibling)1===b.nodeType&&b!==c&&d.push(b);
return d
}
});
var ic="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",hd=/ jQuery\d+="(?:null|\d+)"/g,cc=/^\s+/,xc=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,yc=/<([\w:]+)/,id=/<tbody/i,jd=/<|&#?\w+;
/,kd=/<(?:script|style|link)/i,ld=/<(?:script|object|embed|option|style)/i,dc=RegExp("<(?:"+ic+")[\\s/>]",
"i"),jc=/^(?:checkbox|radio)$/,zc=/checked\s*(?:[^=]|=\s*.checked.)/i,md=/\/(java|ecma)script/i,nd=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,ia={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},Ac=x(H),ec=Ac.appendChild(H.createElement("div"));

ia.optgroup=ia.option;
ia.tbody=ia.tfoot=ia.colgroup=ia.caption=ia.thead;
ia.th=ia.td;
m.support.htmlSerialize||(ia._default=[1,"X<div>","</div>"]);
m.fn.extend({
text:function(b){
return m.access(this,function(b){
return b===c?m.text(this):this.empty().append((this[0]&&this[0].ownerDocument||H).createTextNode(b))
},null,b,arguments.length)
},wrapAll:function(b){
if(m.isFunction(b))return this.each(function(c){
m(this).wrapAll(b.call(this,c))
});
if(this[0]){
var c=m(b,this[0].ownerDocument).eq(0).clone(!0);
this[0].parentNode&&
c.insertBefore(this[0]);
c.map(function(){
for(var b=this;
b.firstChild&&1===b.firstChild.nodeType;
)b=b.firstChild;
return b
}).append(this)
}return this
},wrapInner:function(b){
return m.isFunction(b)?this.each(function(c){
m(this).wrapInner(b.call(this,c))
}):this.each(function(){
var c=m(this),d=c.contents();
d.length?d.wrapAll(b):c.append(b)
})
},wrap:function(b){
var c=m.isFunction(b);
return this.each(function(d){
m(this).wrapAll(c?b.call(this,d):b)
})
},unwrap:function(){
return this.parent().each(function(){
m.nodeName(this,
"body")||m(this).replaceWith(this.childNodes)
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
var b=m.clean(arguments);
return this.pushStack(m.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!p(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this.nextSibling)
});
if(arguments.length){
var b=m.clean(arguments);
return this.pushStack(m.merge(this,b),"after",this.selector)
}
},remove:function(b,c){
for(var d,l=0;
null!=(d=this[l]);
l++)if(!b||m.filter(b,[d]).length)!c&&1===d.nodeType&&(m.cleanData(d.getElementsByTagName("*")),m.cleanData([d])),d.parentNode&&d.parentNode.removeChild(d);
return this
},empty:function(){
for(var b,
c=0;
null!=(b=this[c]);
c++)for(1===b.nodeType&&m.cleanData(b.getElementsByTagName("*"));
b.firstChild;
)b.removeChild(b.firstChild);
return this
},clone:function(b,c){
return b=null==b?!1:b,c=null==c?b:c,this.map(function(){
return m.clone(this,b,c)
})
},html:function(b){
return m.access(this,function(b){
var d=this[0]||{

},l=0,g=this.length;
if(b===c)return 1===d.nodeType?d.innerHTML.replace(hd,""):c;
if("string"==typeof b&&!kd.test(b)&&(m.support.htmlSerialize||!dc.test(b))&&(m.support.leadingWhitespace||!cc.test(b))&&
!ia[(yc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(xc,"<$1></$2>");
try{
for(;
l<g;
l++)d=this[l]||{

},1===d.nodeType&&(m.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(r){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return p(this[0])?this.length?this.pushStack(m(m.isFunction(b)?b():b),"replaceWith",b):this:m.isFunction(b)?this.each(function(c){
var d=m(this),l=d.html();
d.replaceWith(b.call(this,c,l))
}):("string"!=typeof b&&(b=m(b).detach()),this.each(function(){
var c=
this.nextSibling,d=this.parentNode;
m(this).remove();
c?m(c).before(b):m(d).append(b)
}))
},detach:function(b){
return this.remove(b,!0)
},domManip:function(b,d,l){
b=[].concat.apply([],b);
var g,r,e,f=0,q=b[0],s=[],j=this.length;
if(!m.support.checkClone&&1<j&&"string"==typeof q&&zc.test(q))return this.each(function(){
m(this).domManip(b,d,l)
});
if(m.isFunction(q))return this.each(function(g){
var r=m(this);
b[0]=q.call(this,g,d?r.html():c);
r.domManip(b,d,l)
});
if(this[0]){
g=m.buildFragment(b,this,s);
e=g.fragment;

r=e.firstChild;
1===e.childNodes.length&&(e=r);
if(r){
d=d&&m.nodeName(r,"tr");
for(g=g.cacheable||j-1;
f<j;
f++)l.call(d&&m.nodeName(this[f],"table")?this[f].getElementsByTagName("tbody")[0]||this[f].appendChild(this[f].ownerDocument.createElement("tbody")):this[f],f===g?e:m.clone(e,!0,!0))
}e=r=null;
s.length&&m.each(s,function(b,c){
c.src?m.ajax?m.ajax({
url:c.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):m.error("no ajax"):m.globalEval((c.text||c.textContent||c.innerHTML||"").replace(nd,
""));
c.parentNode&&c.parentNode.removeChild(c)
})
}return this
}
});
m.buildFragment=function(b,d,l){
var g,r,e,f=b[0];
return d=d||H,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof f&&512>f.length&&d===H&&"<"===f.charAt(0)&&!ld.test(f)&&(m.support.checkClone||!zc.test(f))&&(m.support.html5Clone||!dc.test(f))&&(r=!0,g=m.fragments[f],e=g!==c),g||(g=d.createDocumentFragment(),m.clean(b,d,g,l),r&&(m.fragments[f]=e&&g)),{
fragment:g,cacheable:r
}
};
m.fragments={

};
m.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
m.fn[b]=function(d){
var l,g=0,r=[];
d=m(d);
var e=d.length;
l=1===this.length&&this[0].parentNode;
if((null==l||l&&11===l.nodeType&&1===l.childNodes.length)&&1===e)return d[c](this[0]),this;
for(;
g<e;
g++)l=(0<g?this.clone(!0):this).get(),m(d[g])[c](l),r=r.concat(l);
return this.pushStack(r,b,d.selector)
}
});
m.extend({
clone:function(b,c,d){
var l,g,r,e;
m.support.html5Clone||m.isXMLDoc(b)||!dc.test("<"+b.nodeName+
">")?e=b.cloneNode(!0):(ec.innerHTML=b.outerHTML,ec.removeChild(e=ec.firstChild));
if((!m.support.noCloneEvent||!m.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!m.isXMLDoc(b)){
y(b,e);
l=z(b);
g=z(e);
for(r=0;
l[r];
++r)g[r]&&y(l[r],g[r])
}if(c&&(u(b,e),d)){
l=z(b);
g=z(e);
for(r=0;
l[r];
++r)u(l[r],g[r])
}return e
},clean:function(b,c,d,l){
var g,r,e,f,q,s,j,n=c===H&&Ac,D=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=H;
for(g=0;
null!=(e=b[g]);
g++)if("number"==typeof e&&(e+=""),e){
if("string"==
typeof e)if(jd.test(e)){
n=n||x(c);
s=c.createElement("div");
n.appendChild(s);
e=e.replace(xc,"<$1></$2>");
r=(yc.exec(e)||["",""])[1].toLowerCase();
f=ia[r]||ia._default;
q=f[0];
for(s.innerHTML=f[1]+e+f[2];
q--;
)s=s.lastChild;
if(!m.support.tbody){
q=id.test(e);
f="table"===r&&!q?s.firstChild&&s.firstChild.childNodes:"<table>"===f[1]&&!q?s.childNodes:[];
for(r=f.length-1;
0<=r;
--r)m.nodeName(f[r],"tbody")&&!f[r].childNodes.length&&f[r].parentNode.removeChild(f[r])
}!m.support.leadingWhitespace&&cc.test(e)&&s.insertBefore(c.createTextNode(cc.exec(e)[0]),
s.firstChild);
e=s.childNodes;
s.parentNode.removeChild(s)
}else e=c.createTextNode(e);
e.nodeType?D.push(e):m.merge(D,e)
}s&&(e=s=n=null);
if(!m.support.appendChecked)for(g=0;
null!=(e=D[g]);
g++)m.nodeName(e,"input")?A(e):"undefined"!=typeof e.getElementsByTagName&&m.grep(e.getElementsByTagName("input"),A);
if(d){
b=function(b){
if(!b.type||md.test(b.type))return l?l.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(g=0;
null!=(e=D[g]);
g++)if(!m.nodeName(e,"script")||!b(e))d.appendChild(e),
"undefined"!=typeof e.getElementsByTagName&&(j=m.grep(m.merge([],e.getElementsByTagName("script")),b),D.splice.apply(D,[g+1,0].concat(j)),g+=j.length)
}return D
},cleanData:function(b,c){
for(var d,l,g,r,e=0,f=m.expando,q=m.cache,s=m.support.deleteExpando,j=m.event.special;
null!=(g=b[e]);
e++)if(c||m.acceptData(g))if(d=(l=g[f])&&q[l]){
if(d.events)for(r in d.events)j[r]?m.event.remove(g,r):m.removeEvent(g,r,d.handle);
q[l]&&(delete q[l],s?delete g[f]:g.removeAttribute?g.removeAttribute(f):g[f]=null,m.deletedIds.push(l))
}
}
});

var Lb,za;
m.uaMatch=function(b){
b=b.toLowerCase();
b=/(chrome)[ \/]([\w.]+)/.exec(b)||/(webkit)[ \/]([\w.]+)/.exec(b)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(b)||/(msie) ([\w.]+)/.exec(b)||0>b.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(b)||[];
return{
browser:b[1]||"",version:b[2]||"0"
}
};
Lb=m.uaMatch(l.userAgent);
za={

};
Lb.browser&&(za[Lb.browser]=!0,za.version=Lb.version);
za.chrome?za.webkit=!0:za.webkit&&(za.safari=!0);
m.browser=za;
m.sub=function(){
function b(c,d){
return new b.fn.init(c,
d)
}m.extend(!0,b,this);
b.superclass=this;
b.fn=b.prototype=this();
b.fn.constructor=b;
b.sub=this.sub;
b.fn.init=function(d,l){
return l&&l instanceof m&&!(l instanceof b)&&(l=b(l)),m.fn.init.call(this,d,l,c)
};
b.fn.init.prototype=b.fn;
var c=b(H);
return b
};
var ha,Ia,Ja,fc=/alpha\([^)]*\)/i,od=/opacity=([^)]*)/,pd=/^(top|right|bottom|left)$/,qd=/^(none|table(?!-c[ea]).+)/,Bc=/^margin/,Nc=RegExp("^("+ka+")(.*)$","i"),vb=RegExp("^("+ka+")(?!px)[a-z%]+$","i"),rd=RegExp("^([-+])=("+ka+")","i"),Ob={

},sd={
position:"absolute",
visibility:"hidden",display:"block"
},Cc={
letterSpacing:0,fontWeight:400
},Aa=["Top","Right","Bottom","Left"],kc=["Webkit","O","Moz","ms"],td=m.fn.toggle;
m.fn.extend({
css:function(b,d){
return m.access(this,function(b,d,l){
return l!==c?m.style(b,d,l):m.css(b,d)
},b,d,1<arguments.length)
},show:function(){
return t(this,!0)
},hide:function(){
return t(this)
},toggle:function(b,c){
var d="boolean"==typeof b;
return m.isFunction(b)&&m.isFunction(c)?td.apply(this,arguments):this.each(function(){
(d?b:G(this))?m(this).show():
m(this).hide()
})
}
});
m.extend({
cssHooks:{
opacity:{
get:function(b,c){
if(c){
var d=ha(b,"opacity");
return""===d?"1":d
}
}
}
},cssNumber:{
fillOpacity:!0,fontWeight:!0,lineHeight:!0,opacity:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0
},cssProps:{
"float":m.support.cssFloat?"cssFloat":"styleFloat"
},style:function(b,d,l,g){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var r,e,f,q=m.camelCase(d),s=b.style;
d=m.cssProps[q]||(m.cssProps[q]=F(s,q));
f=m.cssHooks[d]||m.cssHooks[q];
if(l===c)return f&&"get"in f&&(r=
f.get(b,!1,g))!==c?r:s[d];
e=typeof l;
"string"===e&&(r=rd.exec(l))&&(l=(r[1]+1)*r[2]+parseFloat(m.css(b,d)),e="number");
if(!(null==l||"number"===e&&isNaN(l)))if("number"===e&&!m.cssNumber[q]&&(l+="px"),!f||!("set"in f)||(l=f.set(b,l,g))!==c)try{
s[d]=l
}catch(j){

}
}
},css:function(b,d,l,g){
var r,e,f,q=m.camelCase(d);
return d=m.cssProps[q]||(m.cssProps[q]=F(b.style,q)),f=m.cssHooks[d]||m.cssHooks[q],f&&"get"in f&&(r=f.get(b,!0,g)),r===c&&(r=ha(b,d)),"normal"===r&&d in Cc&&(r=Cc[d]),l||g!==c?(e=parseFloat(r),
l||m.isNumeric(e)?e||0:r):r
},swap:function(b,c,d){
var l,g={

};
for(l in c)g[l]=b.style[l],b.style[l]=c[l];
d=d.call(b);
for(l in c)b.style[l]=g[l];
return d
}
});
b.getComputedStyle?ha=function(c,d){
var l,g,r,e,f=b.getComputedStyle(c,null),q=c.style;
return f&&(l=f[d],""===l&&!m.contains(c.ownerDocument,c)&&(l=m.style(c,d)),vb.test(l)&&Bc.test(d)&&(g=q.width,r=q.minWidth,e=q.maxWidth,q.minWidth=q.maxWidth=q.width=l,l=f.width,q.width=g,q.minWidth=r,q.maxWidth=e)),l
}:H.documentElement.currentStyle&&(ha=function(b,
c){
var d,l,g=b.currentStyle&&b.currentStyle[c],r=b.style;
return null==g&&r&&r[c]&&(g=r[c]),vb.test(g)&&!pd.test(c)&&(d=r.left,l=b.runtimeStyle&&b.runtimeStyle.left,l&&(b.runtimeStyle.left=b.currentStyle.left),r.left="fontSize"===c?"1em":g,g=r.pixelLeft+"px",r.left=d,l&&(b.runtimeStyle.left=l)),""===g?"auto":g
});
m.each(["height","width"],function(b,c){
m.cssHooks[c]={
get:function(b,d,l){
if(d)return 0===b.offsetWidth&&qd.test(ha(b,"display"))?m.swap(b,sd,function(){
return O(b,c,l)
}):O(b,c,l)
},set:function(b,
d,l){
return J(b,d,l?C(b,c,l,m.support.boxSizing&&"border-box"===m.css(b,"boxSizing")):0)
}
}
});
m.support.opacity||(m.cssHooks.opacity={
get:function(b,c){
return od.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var d=b.style,l=b.currentStyle,g=m.isNumeric(c)?"alpha(opacity="+100*c+")":"",r=l&&l.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===m.trim(r.replace(fc,""))&&d.removeAttribute&&(d.removeAttribute("filter"),l&&!l.filter)))d.filter=
fc.test(r)?r.replace(fc,g):r+" "+g
}
});
m(function(){
m.support.reliableMarginRight||(m.cssHooks.marginRight={
get:function(b,c){
return m.swap(b,{
display:"inline-block"
},function(){
if(c)return ha(b,"marginRight")
})
}
});
!m.support.pixelPosition&&m.fn.position&&m.each(["top","left"],function(b,c){
m.cssHooks[c]={
get:function(b,d){
if(d){
var l=ha(b,c);
return vb.test(l)?m(b).position()[c]+"px":l
}
}
}
})
});
m.expr&&m.expr.filters&&(m.expr.filters.hidden=function(b){
return 0===b.offsetWidth&&0===b.offsetHeight||!m.support.reliableHiddenOffsets&&
"none"===(b.style&&b.style.display||ha(b,"display"))
},m.expr.filters.visible=function(b){
return!m.expr.filters.hidden(b)
});
m.each({
margin:"",padding:"",border:"Width"
},function(b,c){
m.cssHooks[b+c]={
expand:function(d){
var l="string"==typeof d?d.split(" "):[d],g={

};
for(d=0;
4>d;
d++)g[b+Aa[d]+c]=l[d]||l[d-2]||l[0];
return g
}
};
Bc.test(b)||(m.cssHooks[b+c].set=J)
});
var ud=/%20/g,Oc=/\[\]$/,Dc=/\r?\n/g,vd=/^(?:color|date|datetime|datetime-local|email|hidden|month|number|password|range|search|tel|text|time|url|week)$/i,
wd=/^(?:select|textarea)/i;
m.fn.extend({
serialize:function(){
return m.param(this.serializeArray())
},serializeArray:function(){
return this.map(function(){
return this.elements?m.makeArray(this.elements):this
}).filter(function(){
return this.name&&!this.disabled&&(this.checked||wd.test(this.nodeName)||vd.test(this.type))
}).map(function(b,c){
var d=m(this).val();
return null==d?null:m.isArray(d)?m.map(d,function(b){
return{
name:c.name,value:b.replace(Dc,"\r\n")
}
}):{
name:c.name,value:d.replace(Dc,"\r\n")
}
}).get()
}
});

m.param=function(b,d){
var l,g=[],r=function(b,c){
c=m.isFunction(c)?c():null==c?"":c;
g[g.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=m.ajaxSettings&&m.ajaxSettings.traditional);
if(m.isArray(b)||b.jquery&&!m.isPlainObject(b))m.each(b,function(){
r(this.name,this.value)
});
else for(l in b)P(l,b[l],d,r);
return g.join("&").replace(ud,"+")
};
var Ya,Ha,xd=/#.*$/,yd=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,zd=/^(?:GET|HEAD)$/,Ad=/^\/\//,Ec=/\?/,Bd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Cd=/([?&])_=[^&]*/,Fc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,Gc=m.fn.load,Pb={

},Hc={

},Ic=["*/"]+["*"];
try{
Ha=T.href
}catch(Kd){
Ha=H.createElement("a"),Ha.href="",Ha=Ha.href
}Ya=Fc.exec(Ha.toLowerCase())||[];
m.fn.load=function(b,d,l){
if("string"!=typeof b&&Gc)return Gc.apply(this,arguments);
if(!this.length)return this;
var g,r,e,f=this,q=b.indexOf(" ");
return 0<=q&&(g=b.slice(q,b.length),b=b.slice(0,q)),m.isFunction(d)?(l=d,d=c):d&&"object"==typeof d&&(r="POST"),m.ajax({
url:b,type:r,dataType:"html",
data:d,complete:function(b,c){
l&&f.each(l,e||[b.responseText,c,b])
}
}).done(function(b){
e=arguments;
f.html(g?m("<div>").append(b.replace(Bd,"")).find(g):b)
}),this
};
m.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
m.fn[c]=function(b){
return this.on(c,b)
}
});
m.each(["get","post"],function(b,d){
m[d]=function(b,l,g,r){
return m.isFunction(l)&&(r=r||g,g=l,l=c),m.ajax({
type:d,url:b,data:l,success:g,dataType:r
})
}
});
m.extend({
getScript:function(b,d){
return m.get(b,
c,d,"script")
},getJSON:function(b,c,d){
return m.get(b,c,d,"json")
},ajaxSetup:function(b,c){
return c?N(b,m.ajaxSettings):(c=b,b=m.ajaxSettings),N(b,c),b
},ajaxSettings:{
url:Ha,isLocal:/^(?:about|app|app\-storage|.+\-extension|file|res|widget):$/.test(Ya[1]),global:!0,type:"GET",contentType:"application/x-www-form-urlencoded;
 charset=UTF-8",processData:!0,async:!0,accepts:{
xml:"application/xml, text/xml",html:"text/html",text:"text/plain",json:"application/json, text/javascript","*":Ic
},contents:{
xml:/xml/,
html:/html/,json:/json/
},responseFields:{
xml:"responseXML",text:"responseText"
},converters:{
"* text":b.String,"text html":!0,"text json":m.parseJSON,"text xml":m.parseXML
},flatOptions:{
context:!0,url:!0
}
},ajaxPrefilter:I(Pb),ajaxTransport:I(Hc),ajax:function(b,d){
function l(b,d,e,s){
var n,t,E,fa,T,H=d;
if(2!==L){
L=2;
q&&clearTimeout(q);
f=c;
r=s||"";
u.readyState=0<b?4:0;
if(e){
fa=D;
s=u;
var y,z,ga,p,A=fa.contents,C=fa.dataTypes,ka=fa.responseFields;
for(z in ka)z in e&&(s[ka[z]]=e[z]);
for(;
"*"===C[0];
)C.shift(),
y===c&&(y=fa.mimeType||s.getResponseHeader("content-type"));
if(y)for(z in A)if(A[z]&&A[z].test(y)){
C.unshift(z);
break
}if(C[0]in e)ga=C[0];
else{
for(z in e){
if(!C[0]||fa.converters[z+" "+C[0]]){
ga=z;
break
}p||(p=z)
}ga=ga||p
}fa=e=ga?(ga!==C[0]&&C.unshift(ga),e[ga]):void 0
}if(200<=b&&300>b||304===b)if(D.ifModified&&(T=u.getResponseHeader("Last-Modified"),T&&(m.lastModified[g]=T),T=u.getResponseHeader("Etag"),T&&(m.etag[g]=T)),304===b)H="notmodified",n=!0;
else{
var Z;
a:{
n=D;
t=fa;
var J,H=n.dataTypes.slice();

e=H[0];
y={

};
z=0;
n.dataFilter&&(t=n.dataFilter(t,n.dataType));
if(H[1])for(Z in n.converters)y[Z.toLowerCase()]=n.converters[Z];
for(;
E=H[++z];
)if("*"!==E){
if("*"!==e&&e!==E){
Z=y[e+" "+E]||y["* "+E];
if(!Z)for(J in y)if(T=J.split(" "),T[1]===E&&(Z=y[e+" "+T[0]]||y["* "+T[0]])){
!0===Z?Z=y[J]:!0!==y[J]&&(E=T[0],H.splice(z--,0,E));
break
}if(!0!==Z)if(Z&&n["throws"])t=Z(t);
else try{
t=Z(t)
}catch(Ka){
Z={
state:"parsererror",error:Z?Ka:"No conversion from "+e+" to "+E
};
break a
}
}e=E
}Z={
state:"success",data:t
}
}n=
Z;
H=n.state;
t=n.data;
E=n.error;
n=!E
}else if(E=H,!H||b)H="error",0>b&&(b=0);
u.status=b;
u.statusText=(d||H)+"";
n?Y.resolveWith(v,[t,H,u]):Y.rejectWith(v,[u,H,E]);
u.statusCode(M);
M=c;
j&&B.trigger("ajax"+(n?"Success":"Error"),[u,D,n?t:E]);
x.fireWith(v,[u,H]);
j&&(B.trigger("ajaxComplete",[u,D]),--m.active||m.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var g,r,e,f,q,s,j,n,D=m.ajaxSetup({

},d),v=D.context||D,B=v!==D&&(v.nodeType||v instanceof m)?m(v):m.event,Y=m.Deferred(),x=m.Callbacks("once memory"),
M=D.statusCode||{

},t={

},E={

},L=0,fa="canceled",u={
readyState:0,setRequestHeader:function(b,c){
if(!L){
var d=b.toLowerCase();
b=E[d]=E[d]||b;
t[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===L?r:null
},getResponseHeader:function(b){
var d;
if(2===L){
if(!e)for(e={

};
d=yd.exec(r);
)e[d[1].toLowerCase()]=d[2];
d=e[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return L||(D.mimeType=b),this
},abort:function(b){
return b=b||fa,f&&f.abort(b),l(0,b),this
}
};
Y.promise(u);
u.success=u.done;

u.error=u.fail;
u.complete=x.add;
u.statusCode=function(b){
if(b){
var c;
if(2>L)for(c in b)M[c]=[M[c],b[c]];
else c=b[u.status],u.always(c)
}return this
};
D.url=((b||D.url)+"").replace(xd,"").replace(Ad,Ya[1]+"//");
D.dataTypes=m.trim(D.dataType||"*").toLowerCase().split(pa);
null==D.crossDomain&&(s=Fc.exec(D.url.toLowerCase())||!1,D.crossDomain=s&&s.join(":")+(s[3]?"":"http:"===s[1]?80:443)!==Ya.join(":")+(Ya[3]?"":"http:"===Ya[1]?80:443));
D.data&&D.processData&&"string"!=typeof D.data&&(D.data=m.param(D.data,
D.traditional));
V(Pb,D,d,u);
if(2===L)return u;
j=D.global;
D.type=D.type.toUpperCase();
D.hasContent=!zd.test(D.type);
j&&0===m.active++&&m.event.trigger("ajaxStart");
if(!D.hasContent&&(D.data&&(D.url+=(Ec.test(D.url)?"&":"?")+D.data,delete D.data),g=D.url,!1===D.cache)){
s=m.now();
var T=D.url.replace(Cd,"$1_="+s);
D.url=T+(T===D.url?(Ec.test(D.url)?"&":"?")+"_="+s:"")
}(D.data&&D.hasContent&&!1!==D.contentType||d.contentType)&&u.setRequestHeader("Content-Type",D.contentType);
D.ifModified&&(g=g||D.url,m.lastModified[g]&&
u.setRequestHeader("If-Modified-Since",m.lastModified[g]),m.etag[g]&&u.setRequestHeader("If-None-Match",m.etag[g]));
u.setRequestHeader("Accept",D.dataTypes[0]&&D.accepts[D.dataTypes[0]]?D.accepts[D.dataTypes[0]]+("*"!==D.dataTypes[0]?", "+Ic+";
 q=0.01":""):D.accepts["*"]);
for(n in D.headers)u.setRequestHeader(n,D.headers[n]);
if(!D.beforeSend||!1!==D.beforeSend.call(v,u,D)&&2!==L){
fa="abort";
for(n in{
success:1,error:1,complete:1
})u[n](D[n]);
if(f=V(Hc,D,d,u)){
u.readyState=1;
j&&B.trigger("ajaxSend",
[u,D]);
D.async&&0<D.timeout&&(q=setTimeout(function(){
u.abort("timeout")
},D.timeout));
try{
L=1,f.send(t,l)
}catch(H){
if(2>L)l(-1,H);
else throw H;

}
}else l(-1,"No Transport");
return u
}return u.abort()
},active:0,lastModified:{

},etag:{

}
});
var Jc=[],Dd=/\?/,Mb=/(=)\?(?=&|$)|\?\?/,Ed=m.now();
m.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var b=Jc.pop()||m.expando+"_"+Ed++;
return this[b]=!0,b
}
});
m.ajaxPrefilter("json jsonp",function(d,l,g){
var r,e,f,q=d.data,s=d.url,j=!1!==d.jsonp,n=j&&Mb.test(s),
D=j&&!n&&"string"==typeof q&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Mb.test(q);
if("jsonp"===d.dataTypes[0]||n||D)return r=d.jsonpCallback=m.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,e=b[r],n?d.url=s.replace(Mb,"$1"+r):D?d.data=q.replace(Mb,"$1"+r):j&&(d.url+=(Dd.test(s)?"&":"?")+d.jsonp+"="+r),d.converters["script json"]=function(){
return f||m.error(r+" was not called"),f[0]
},d.dataTypes[0]="json",b[r]=function(){
f=arguments
},g.always(function(){
b[r]=
e;
d[r]&&(d.jsonpCallback=l.jsonpCallback,Jc.push(r));
f&&m.isFunction(e)&&e(f[0]);
f=e=c
}),"script"
});
m.ajaxSetup({
accepts:{
script:"text/javascript, application/javascript, application/ecmascript, application/x-ecmascript"
},contents:{
script:/javascript|ecmascript/
},converters:{
"text script":function(b){
return m.globalEval(b),b
}
}
});
m.ajaxPrefilter("script",function(b){
b.cache===c&&(b.cache=!1);
b.crossDomain&&(b.type="GET",b.global=!1)
});
m.ajaxTransport("script",function(b){
if(b.crossDomain){
var d,l=
H.head||H.getElementsByTagName("head")[0]||H.documentElement;
return{
send:function(g,r){
d=H.createElement("script");
d.async="async";
b.scriptCharset&&(d.charset=b.scriptCharset);
d.src=b.url;
d.onload=d.onreadystatechange=function(b,g){
if(g||!d.readyState||/loaded|complete/.test(d.readyState))d.onload=d.onreadystatechange=null,l&&d.parentNode&&l.removeChild(d),d=c,g||r(200,"success")
};
l.insertBefore(d,l.firstChild)
},abort:function(){
d&&d.onload(0,1)
}
}
}
});
var Za,gc=b.ActiveXObject?function(){
for(var b in Za)Za[b](0,
1)
}:!1,Fd=0;
m.ajaxSettings.xhr=b.ActiveXObject?function(){
var c;
if(!(c=!this.isLocal&&Q()))a:{
try{
c=new b.ActiveXObject("Microsoft.XMLHTTP");
break a
}catch(d){

}c=void 0
}return c
}:Q;
var hc=m.ajaxSettings.xhr();
m.extend(m.support,{
ajax:!!hc,cors:!!hc&&"withCredentials"in hc
});
m.support.ajax&&m.ajaxTransport(function(d){
if(!d.crossDomain||m.support.cors){
var l;
return{
send:function(g,r){
var e,f,q=d.xhr();
d.username?q.open(d.type,d.url,d.async,d.username,d.password):q.open(d.type,d.url,d.async);
if(d.xhrFields)for(f in d.xhrFields)q[f]=
d.xhrFields[f];
d.mimeType&&q.overrideMimeType&&q.overrideMimeType(d.mimeType);
!d.crossDomain&&!g["X-Requested-With"]&&(g["X-Requested-With"]="XMLHttpRequest");
try{
for(f in g)q.setRequestHeader(f,g[f])
}catch(s){

}q.send(d.hasContent&&d.data||null);
l=function(b,g){
var f,s,j,n,D;
try{
if(l&&(g||4===q.readyState))if(l=c,e&&(q.onreadystatechange=m.noop,gc&&delete Za[e]),g)4!==q.readyState&&q.abort();
else{
f=q.status;
j=q.getAllResponseHeaders();
n={

};
(D=q.responseXML)&&D.documentElement&&(n.xml=D);
try{
n.text=
q.responseText
}catch(v){

}try{
s=q.statusText
}catch(B){
s=""
}!f&&d.isLocal&&!d.crossDomain?f=n.text?200:404:1223===f&&(f=204)
}
}catch(Y){
g||r(-1,Y)
}n&&r(f,s,n,j)
};
d.async?4===q.readyState?setTimeout(l,0):(e=++Fd,gc&&(Za||(Za={

},m(b).unload(gc)),Za[e]=l),q.onreadystatechange=l):l()
},abort:function(){
l&&l(0,1)
}
}
}
});
var wb,Nb,Gd=/^(?:toggle|show|hide)$/,Hd=RegExp("^(?:([-+])=|)("+ka+")([a-z%]*)$","i"),Id=/queueHooks$/,xb=[function(b,c,d){
var l,g,r,e,f,q,s=this,j=b.style,n={

},D=[],v=b.nodeType&&G(b);
d.queue||
(f=m._queueHooks(b,"fx"),null==f.unqueued&&(f.unqueued=0,q=f.empty.fire,f.empty.fire=function(){
f.unqueued||q()
}),f.unqueued++,s.always(function(){
s.always(function(){
f.unqueued--;
m.queue(b,"fx").length||f.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[j.overflow,j.overflowX,j.overflowY],"inline"===m.css(b,"display")&&"none"===m.css(b,"float")&&(!m.support.inlineBlockNeedsLayout||"inline"===K(b.nodeName)?j.display="inline-block":j.zoom=1));
d.overflow&&(j.overflow="hidden",
m.support.shrinkWrapBlocks||s.done(function(){
j.overflow=d.overflow[0];
j.overflowX=d.overflow[1];
j.overflowY=d.overflow[2]
}));
for(l in c)g=c[l],Gd.exec(g)&&(delete c[l],g!==(v?"hide":"show")&&D.push(l));
if(g=D.length){
r=m._data(b,"fxshow")||m._data(b,"fxshow",{

});
v?m(b).show():s.done(function(){
m(b).hide()
});
s.done(function(){
var c;
m.removeData(b,"fxshow",!0);
for(c in n)m.style(b,c,n[c])
});
for(l=0;
l<g;
l++)c=D[l],e=s.createTween(c,v?r[c]:0),n[c]=r[c]||m.style(b,c),c in r||(r[c]=e.start,v&&(e.end=e.start,
e.start="width"===c||"height"===c?1:0))
}
}],$a={
"*":[function(b,c){
var d,l,g=this.createTween(b,c),r=Hd.exec(c),e=g.cur(),f=+e||0,q=1,s=20;
if(r){
d=+r[2];
l=r[3]||(m.cssNumber[b]?"":"px");
if("px"!==l&&f){
f=m.css(g.elem,b,!0)||d||1;
do q=q||".5",f/=q,m.style(g.elem,b,f+l);
while(q!==(q=g.cur()/e)&&1!==q&&--s)
}g.unit=l;
g.start=f;
g.end=r[1]?f+(r[1]+1)*d:d
}return g
}]
};
m.Animation=m.extend(S,{
tweener:function(b,c){
m.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,l=0,g=b.length;
l<g;
l++)d=b[l],$a[d]=$a[d]||
[],$a[d].unshift(c)
},prefilter:function(b,c){
c?xb.unshift(b):xb.push(b)
}
});
m.Tween=s;
s.prototype={
constructor:s,init:function(b,c,d,l,g,r){
this.elem=b;
this.prop=d;
this.easing=g||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=l;
this.unit=r||(m.cssNumber[d]?"":"px")
},cur:function(){
var b=s.propHooks[this.prop];
return b&&b.get?b.get(this):s.propHooks._default.get(this)
},run:function(b){
var c,d=s.propHooks[this.prop];
return this.options.duration?this.pos=c=m.easing[this.easing](b,this.options.duration*
b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),d&&d.set?d.set(this):s.propHooks._default.set(this),this
}
};
s.prototype.init.prototype=s.prototype;
s.propHooks={
_default:{
get:function(b){
var c;
return null==b.elem[b.prop]||b.elem.style&&null!=b.elem.style[b.prop]?(c=m.css(b.elem,b.prop,!1,""),!c||"auto"===c?0:c):b.elem[b.prop]
},set:function(b){
m.fx.step[b.prop]?m.fx.step[b.prop](b):b.elem.style&&
(null!=b.elem.style[m.cssProps[b.prop]]||m.cssHooks[b.prop])?m.style(b.elem,b.prop,b.now+b.unit):b.elem[b.prop]=b.now
}
}
};
s.propHooks.scrollTop=s.propHooks.scrollLeft={
set:function(b){
b.elem.nodeType&&b.elem.parentNode&&(b.elem[b.prop]=b.now)
}
};
m.each(["toggle","show","hide"],function(b,c){
var d=m.fn[c];
m.fn[c]=function(l,g,r){
return null==l||"boolean"==typeof l||!b&&m.isFunction(l)&&m.isFunction(g)?d.apply(this,arguments):this.animate(v(c,!0),l,g,r)
}
});
m.fn.extend({
fadeTo:function(b,c,d,l){
return this.filter(G).css("opacity",
0).show().end().animate({
opacity:c
},b,d,l)
},animate:function(b,c,d,l){
var g=m.isEmptyObject(b),r=m.speed(c,d,l);
c=function(){
var c=S(this,m.extend({

},b),r);
g&&c.stop(!0)
};
return g||!1===r.queue?this.each(c):this.queue(r.queue,c)
},stop:function(b,d,l){
var g=function(b){
var c=b.stop;
delete b.stop;
c(l)
};
return"string"!=typeof b&&(l=d,d=b,b=c),d&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,d=null!=b&&b+"queueHooks",r=m.timers,e=m._data(this);
if(d)e[d]&&e[d].stop&&g(e[d]);
else for(d in e)e[d]&&
e[d].stop&&Id.test(d)&&g(e[d]);
for(d=r.length;
d--;
)r[d].elem===this&&(null==b||r[d].queue===b)&&(r[d].anim.stop(l),c=!1,r.splice(d,1));
(c||!l)&&m.dequeue(this,b)
})
}
});
m.each({
slideDown:v("show"),slideUp:v("hide"),slideToggle:v("toggle"),fadeIn:{
opacity:"show"
},fadeOut:{
opacity:"hide"
},fadeToggle:{
opacity:"toggle"
}
},function(b,c){
m.fn[b]=function(b,d,l){
return this.animate(c,b,d,l)
}
});
m.speed=function(b,c,d){
var l=b&&"object"==typeof b?m.extend({

},b):{
complete:d||!d&&c||m.isFunction(b)&&b,duration:b,
easing:d&&c||c&&!m.isFunction(c)&&c
};
l.duration=m.fx.off?0:"number"==typeof l.duration?l.duration:l.duration in m.fx.speeds?m.fx.speeds[l.duration]:m.fx.speeds._default;
if(null==l.queue||!0===l.queue)l.queue="fx";
return l.old=l.complete,l.complete=function(){
m.isFunction(l.old)&&l.old.call(this);
l.queue&&m.dequeue(this,l.queue)
},l
};
m.easing={
linear:function(b){
return b
},swing:function(b){
return 0.5-Math.cos(b*Math.PI)/2
}
};
m.timers=[];
m.fx=s.prototype.init;
m.fx.tick=function(){
for(var b,c=m.timers,
d=0;
d<c.length;
d++)b=c[d],!b()&&c[d]===b&&c.splice(d--,1);
c.length||m.fx.stop()
};
m.fx.timer=function(b){
b()&&m.timers.push(b)&&!Nb&&(Nb=setInterval(m.fx.tick,m.fx.interval))
};
m.fx.interval=13;
m.fx.stop=function(){
clearInterval(Nb);
Nb=null
};
m.fx.speeds={
slow:600,fast:200,_default:400
};
m.fx.step={

};
m.expr&&m.expr.filters&&(m.expr.filters.animated=function(b){
return m.grep(m.timers,function(c){
return b===c.elem
}).length
});
var Kc=/^(?:body|html)$/i;
m.fn.offset=function(b){
if(arguments.length)return b===
c?this:this.each(function(c){
m.offset.setOffset(this,b,c)
});
var d,l,g,r,e,f,q,s={
top:0,left:0
},j=this[0],n=j&&j.ownerDocument;
if(n)return(l=n.body)===j?m.offset.bodyOffset(j):(d=n.documentElement,m.contains(d,j)?("undefined"!=typeof j.getBoundingClientRect&&(s=j.getBoundingClientRect()),g=E(n),r=d.clientTop||l.clientTop||0,e=d.clientLeft||l.clientLeft||0,f=g.pageYOffset||d.scrollTop,q=g.pageXOffset||d.scrollLeft,{
top:s.top+f-r,left:s.left+q-e
}):s)
};
m.offset={
bodyOffset:function(b){
var c=b.offsetTop,
d=b.offsetLeft;
return m.support.doesNotIncludeMarginInBodyOffset&&(c+=parseFloat(m.css(b,"marginTop"))||0,d+=parseFloat(m.css(b,"marginLeft"))||0),{
top:c,left:d
}
},setOffset:function(b,c,d){
var l=m.css(b,"position");
"static"===l&&(b.style.position="relative");
var g=m(b),r=g.offset(),e=m.css(b,"top"),f=m.css(b,"left"),q={

},s={

},j,n;
("absolute"===l||"fixed"===l)&&-1<m.inArray("auto",[e,f])?(s=g.position(),j=s.top,n=s.left):(j=parseFloat(e)||0,n=parseFloat(f)||0);
m.isFunction(c)&&(c=c.call(b,d,r));
null!=
c.top&&(q.top=c.top-r.top+j);
null!=c.left&&(q.left=c.left-r.left+n);
"using"in c?c.using.call(b,q):g.css(q)
}
};
m.fn.extend({
position:function(){
if(this[0]){
var b=this[0],c=this.offsetParent(),d=this.offset(),l=Kc.test(c[0].nodeName)?{
top:0,left:0
}:c.offset();
return d.top-=parseFloat(m.css(b,"marginTop"))||0,d.left-=parseFloat(m.css(b,"marginLeft"))||0,l.top+=parseFloat(m.css(c[0],"borderTopWidth"))||0,l.left+=parseFloat(m.css(c[0],"borderLeftWidth"))||0,{
top:d.top-l.top,left:d.left-l.left
}
}
},offsetParent:function(){
return this.map(function(){
for(var b=
this.offsetParent||H.body;
b&&!Kc.test(b.nodeName)&&"static"===m.css(b,"position");
)b=b.offsetParent;
return b||H.body
})
}
});
m.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,d){
var l=/Y/.test(d);
m.fn[b]=function(g){
return m.access(this,function(b,g,r){
var e=E(b);
if(r===c)return e?d in e?e[d]:e.document.documentElement[g]:b[g];
e?e.scrollTo(l?m(e).scrollLeft():r,l?r:m(e).scrollTop()):b[g]=r
},b,g,arguments.length,null)
}
});
m.each({
Height:"height",Width:"width"
},function(b,d){
m.each({
padding:"inner"+
b,content:d,"":"outer"+b
},function(l,g){
m.fn[g]=function(g,r){
var e=arguments.length&&(l||"boolean"!=typeof g),f=l||(!0===g||!0===r?"margin":"border");
return m.access(this,function(d,l,g){
var r;
return m.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(r=d.documentElement,Math.max(d.body["scroll"+b],r["scroll"+b],d.body["offset"+b],r["offset"+b],r["client"+b])):g===c?m.css(d,l,g,f):m.style(d,l,g,f)
},d,e?g:c,e,null)
}
})
});
b.jQuery=b.$=m;
"function"==typeof define&&define.amd&&define.amd.jQuery&&
define("jquery",[],function(){
return m
})
})(window);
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
var e=c[d].split("=");
if(decodeURIComponent(e[0])==b)return decodeURIComponent(e[1])
}
}this.jukebox={

};

jukebox.Player=function(b,c){
this.id=++jukebox.__jukeboxId;
this.origin=c||null;
this.settings={

};
for(var d in this.defaults)this.settings[d]=this.defaults[d];
if("[object Object]"===Object.prototype.toString.call(b))for(var e in b)this.settings[e]=b[e];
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

},e;
jukebox.Manager&&void 0!==jukebox.Manager.features&&(d=jukebox.Manager.features);
if(!0===d.html5audio){
this.context=new Audio;
this.context.src=this.resource;
if(null===this.origin){
var f=function(c){
b.__addToManager(c)
};

this.context.addEventListener("canplaythrough",f,!0);
window.setTimeout(function(){
b.context.removeEventListener("canplaythrough",f,!0);
f("timeout")
},c.timeout)
}this.context.autobuffer=!0;
this.context.preload=!0;
for(e in this.HTML5API)this[e]=this.HTML5API[e];
1<d.channels?!0===c.autoplay?this.context.autoplay=!0:void 0!==c.spritemap[c.autoplay]&&this.play(c.autoplay):1===d.channels&&void 0!==c.spritemap[c.autoplay]&&(this.backgroundMusic=c.spritemap[c.autoplay],this.backgroundMusic.started=Date.now?
Date.now():+new Date,this.play(c.autoplay));
1==d.channels&&!0!==c.canPlayBackground&&(window.addEventListener("pagehide",function(){
null!==b.isPlaying&&(b.pause(),b.__wasAutoPaused=!0)
}),window.addEventListener("pageshow",function(){
b.__wasAutoPaused&&(b.resume(),delete b._wasAutoPaused)
}))
}else if(!0===d.flashaudio){
for(e in this.FLASHAPI)this[e]=this.FLASHAPI[e];
d=["id=jukebox-flashstream-"+this.id,"autoplay="+c.autoplay,"file="+window.encodeURIComponent(this.resource)];
this.__initFlashContext(d);

!0===c.autoplay?this.play(0):c.spritemap[c.autoplay]&&this.play(c.autoplay)
}else throw"Your Browser does not support Flash Audio or HTML5 Audio.";

},__initFlashContext:function(b){
var c,d=this.settings.flashMediaElement,e,f={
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
f.movie=d+"?x="+(Date.now?Date.now():+new Date);
f.flashvars=b.join("&amp;
");
for(e in f)b=document.createElement("param"),b.setAttribute("name",e),b.setAttribute("value",f[e]),j.appendChild(b);
c.outerHTML=j.outerHTML;
this.context=document.getElementById("jukebox-flashstream-"+this.id)
}else{
c=
document.createElement("embed");
c.id="jukebox-flashstream-"+this.id;
c.setAttribute("type","application/x-shockwave-flash");
c.setAttribute("width","100");
c.setAttribute("height","100");
f.play=!1;
f.loop=!1;
f.src=d+"?x="+(Date.now?Date.now():+new Date);
for(e in f)c.setAttribute(e,f[e]);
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
var d=this.settings.spritemap,e;
if(void 0!==d[b])e=d[b].start;
else if("number"===typeof b){
e=b;
for(var f in d)if(e>=d[f].start&&e<=
d[f].end){
b=f;
break
}
}void 0!==e&&"[object Object]"===Object.prototype.toString.call(d[b])&&(this.isPlaying=this.settings.spritemap[b],this.context.play&&this.context.play(),this.wasReady=this.setCurrentTime(e))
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
d,e,f=0,j=c.length;
f<j;
f++)if(e=c[f].e,c[f].m.length&&"object"===typeof c[f].m)for(var p=0,n=c[f].m.length;
p<n;
p++)if(d=c[f].m[p],""!==b.canPlayType(d)){
this.codecs[e]=d;
break
}else this.codecs[e]||(this.codecs[e]=!1);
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
var e=this.__clones[d];
if(null===e.isPlaying&&e.origin===b)return e
}if("[object Object]"===Object.prototype.toString.call(c)){
d={

};
for(var f in c)d[f]=c[f];
d.autoplay=!1;
f=new jukebox.Player(d,b);
f.isClone=!0;
f.wasReady=!1;
return this.__clones[f.id]=f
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
var e=b[c],f=e.match(/\.([^\.]*)$/)[1];

if(f&&this.codecs[f])return e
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
d.ctx||n();
if("undefined"!==typeof b&&0<=b&&1>=b){
d._volume=b;
if(d._muted)return d;

d.usingWebAudio&&(d.masterGain.gain.value=b);
for(var e=0;
e<d._howls.length;
e++)if(!d._howls[e]._webAudio)for(var f=d._howls[e]._getSoundIds(),j=0;
j<f.length;
j++){
var p=d._howls[e]._soundById(f[j]);
p&&p._node&&(p._node.volume=p._volume*b)
}return d
}return d._volume
},mute:function(b){
var d=this||c;
d.ctx||n();
d._muted=b;
d.usingWebAudio&&(d.masterGain.gain.value=b?0:d._volume);
for(var e=0;
e<d._howls.length;
e++)if(!d._howls[e]._webAudio)for(var f=d._howls[e]._getSoundIds(),j=0;
j<f.length;
j++){
var p=d._howls[e]._soundById(f[j]);

p&&p._node&&(p._node.muted=b?!0:p._muted)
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
").replace(/^no$/,""),j=b._navigator&&b._navigator.userAgent.match(/OPR\/([0-6].)/g),j=j&&33>parseInt(j[0].split("/")[1],10);
b._codecs={
mp3:!(j||!f&&!d.canPlayType("audio/mp3;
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
var n,y;
if(this._format&&this._format[d])n=this._format[d];
else{
y=this._src[d];
if("string"!==typeof y){
this._emit("loaderror",null,"Non-string found in selected audio sources - ignoring.");
continue
}(n=/^data:audio\/([^;
,]+);
/i.exec(y))||(n=/\.([^.]+)$/.exec(y.split("?",1)[0]));
n&&(n=n[1].toLowerCase())
}if(c.codecs(n)){
b=this._src[d];
break
}
}if(b){
this._src=b;
this._state="loading";
"https:"===window.location.protocol&&
"http:"===b.slice(0,5)&&(this._html5=!0,this._webAudio=!1);
new e(this);
if(this._webAudio){
var z=this,A=z._src;
if(f[A])z._duration=f[A].duration,p(z);
else if(/^data:[^;
]+;
base64,/.test(A)){
b=atob(A.split(",")[1]);
d=new Uint8Array(b.length);
for(n=0;
n<b.length;
++n)d[n]=b.charCodeAt(n);
j(d.buffer,z)
}else{
var F=new XMLHttpRequest;
F.open("GET",A,!0);
F.responseType="arraybuffer";
F.onload=function(){
var b=(F.status+"")[0];
"0"!==b&&"2"!==b&&"3"!==b?z._emit("loaderror",null,"Failed loading audio file with status: "+
F.status+"."):j(F.response,z)
};
F.onerror=function(){
z._webAudio&&(z._html5=!0,z._webAudio=!1,z._sounds=[],delete f[A],z.load())
};
try{
F.send()
}catch(G){
F.onerror()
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
for(var j=0,n=0;
n<e._sounds.length;
n++)e._sounds[n]._paused&&
!e._sounds[n]._ended&&(j++,f=e._sounds[n]._id);
1===j?b=null:f=null
}
}var p=f?e._soundById(f):e._inactiveSound();
if(!p)return null;
f&&!b&&(b=p._sprite||"__default");
if("loaded"!==e._state&&!e._sprite[b])return e._queue.push({
event:"play",action:function(){
e.play(e._soundById(p._id)?p._id:void 0)
}
}),p._id;
if(f&&!p._paused)return d||setTimeout(function(){
e._emit("play",p._id)
},0),p._id;
e._webAudio&&c._autoResume();
var G=Math.max(0,0<p._seek?p._seek:e._sprite[b][0]/1E3),t=Math.max(0,(e._sprite[b][0]+e._sprite[b][1])/
1E3-G),J=1E3*t/Math.abs(p._rate);
p._paused=!1;
p._ended=!1;
p._sprite=b;
p._seek=G;
p._start=e._sprite[b][0]/1E3;
p._stop=(e._sprite[b][0]+e._sprite[b][1])/1E3;
p._loop=!(!p._loop&&!e._sprite[b][2]);
var C=p._node;
if(e._webAudio)f=function(){
e._refreshBuffer(p);
C.gain.setValueAtTime(p._muted||e._muted?0:p._volume,c.ctx.currentTime);
p._playStart=c.ctx.currentTime;
"undefined"===typeof C.bufferSource.start?p._loop?C.bufferSource.noteGrainOn(0,G,86400):C.bufferSource.noteGrainOn(0,G,t):p._loop?C.bufferSource.start(0,
G,86400):C.bufferSource.start(0,G,t);
Infinity!==J&&(e._endTimers[p._id]=setTimeout(e._ended.bind(e,p),J));
d||setTimeout(function(){
e._emit("play",p._id)
},0)
},j="running"===c.state,"loaded"===e._state&&j?f():(e.once(j?"load":"resume",f,j?p._id:null),e._clearTimer(p._id));
else{
var O=function(){
C.currentTime=G;
C.muted=p._muted||e._muted||c._muted||C.muted;
C.volume=p._volume*c.volume();
C.playbackRate=p._rate;
setTimeout(function(){
C.play();
Infinity!==J&&(e._endTimers[p._id]=setTimeout(e._ended.bind(e,
p),J));
d||e._emit("play",p._id)
},0)
},f="loaded"===e._state&&(window&&window.ejecta||!C.readyState&&c._navigator.isCocoonJS);
if(4===C.readyState||f)O();
else{
var K=function(){
O();
C.removeEventListener(c._canPlayEvent,K,!1)
};
C.addEventListener(c._canPlayEvent,K,!1);
e._clearTimer(p._id)
}
}return p._id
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
var j=d._soundById(e[f]);

if(j&&!j._paused&&(j._seek=d.seek(e[f]),j._rateSeek=0,j._paused=!0,d._stopFade(e[f]),j._node))if(d._webAudio){
if(!j._node.bufferSource)break;
"undefined"===typeof j._node.bufferSource.stop?j._node.bufferSource.noteOff(0):j._node.bufferSource.stop(0);
d._cleanBuffer(j._node)
}else(!isNaN(j._node.duration)||Infinity===j._node.duration)&&j._node.pause();
c||d._emit("pause",j?j._id:null)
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
var j=d._soundById(e[f]);
if(j&&(j._seek=j._start||0,j._rateSeek=0,j._paused=!0,j._ended=!0,d._stopFade(e[f]),j._node))if(d._webAudio){
if(!j._node.bufferSource){
c||d._emit("stop",j._id);
break
}"undefined"===typeof j._node.bufferSource.stop?j._node.bufferSource.noteOff(0):j._node.bufferSource.stop(0);
d._cleanBuffer(j._node)
}else if(!isNaN(j._node.duration)||Infinity===j._node.duration)j._node.currentTime=j._start||0,j._node.pause();

j&&!c&&d._emit("stop",j._id)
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
for(var f=e._getSoundIds(d),j=0;
j<f.length;
j++){
var n=e._soundById(f[j]);
n&&(n._muted=b,e._webAudio&&n._node?n._node.gain.setValueAtTime(b?0:n._volume,c.ctx.currentTime):n._node&&(n._node.muted=c._muted?!0:b),e._emit("mute",n._id))
}return e
},volume:function(){
var b=
this,d=arguments,e,f;
if(0===d.length)return b._volume;
1===d.length||2===d.length&&"undefined"===typeof d[1]?0<=b._getSoundIds().indexOf(d[0])?f=parseInt(d[0],10):e=parseFloat(d[0]):2<=d.length&&(e=parseFloat(d[0]),f=parseInt(d[1],10));
var j;
if("undefined"!==typeof e&&0<=e&&1>=e){
if("loaded"!==b._state)return b._queue.push({
event:"volume",action:function(){
b.volume.apply(b,d)
}
}),b;
"undefined"===typeof f&&(b._volume=e);
f=b._getSoundIds(f);
for(var n=0;
n<f.length;
n++)if(j=b._soundById(f[n]))j._volume=
e,d[2]||b._stopFade(f[n]),b._webAudio&&j._node&&!j._muted?j._node.gain.setValueAtTime(e,c.ctx.currentTime):j._node&&!j._muted&&(j._node.volume=e*c.volume()),b._emit("volume",j._id)
}else return(j=f?b._soundById(f):b._sounds[0])?j._volume:0;
return b
},fade:function(b,d,e,f){
var j=this,n=Math.abs(b-d),p=b>d?"out":"in",G=n/0.01,n=0<G?e/G:e;
4>n&&(G=Math.ceil(G/(4/n)),n=4);
if("loaded"!==j._state)return j._queue.push({
event:"fade",action:function(){
j.fade(b,d,e,f)
}
}),j;
j.volume(b,f);
for(var t=j._getSoundIds(f),
J=0;
J<t.length;
J++){
var C=j._soundById(t[J]);
if(C){
f||j._stopFade(t[J]);
if(j._webAudio&&!C._muted){
var O=c.ctx.currentTime,K=O+e/1E3;
C._volume=b;
C._node.gain.setValueAtTime(b,O);
C._node.gain.linearRampToValueAtTime(d,K)
}var P=b;
C._interval=setInterval(function(b,c){
0<G&&(P+="in"===p?0.01:-0.01);
P=Math.max(0,P);
P=Math.min(1,P);
P=Math.round(100*P)/100;
j._webAudio?("undefined"===typeof f&&(j._volume=P),c._volume=P):j.volume(P,b,!0);
P===d&&(clearInterval(c._interval),c._interval=null,j.volume(P,b),j._emit("fade",
b))
}.bind(j,t[J],C),n)
}
}return j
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
var j;
if("number"===typeof e){
if("loaded"!==b._state)return b._queue.push({
event:"rate",
action:function(){
b.rate.apply(b,d)
}
}),b;
"undefined"===typeof f&&(b._rate=e);
f=b._getSoundIds(f);
for(var n=0;
n<f.length;
n++)if(j=b._soundById(f[n])){
j._rateSeek=b.seek(f[n]);
j._playStart=b._webAudio?c.ctx.currentTime:j._playStart;
j._rate=e;
b._webAudio&&j._node&&j._node.bufferSource?j._node.bufferSource.playbackRate.value=e:j._node&&(j._node.playbackRate=e);
var p=b.seek(f[n]),p=1E3*((b._sprite[j._sprite][0]+b._sprite[j._sprite][1])/1E3-p)/Math.abs(j._rate);
if(b._endTimers[f[n]]||!j._paused)b._clearTimer(f[n]),
b._endTimers[f[n]]=setTimeout(b._ended.bind(b,j),p);
b._emit("rate",j._id)
}
}else return(j=b._soundById(f))?j._rate:b._rate;
return b
},seek:function(){
var b=this,d=arguments,e,f;
0===d.length?f=b._sounds[0]._id:1===d.length?0<=b._getSoundIds().indexOf(d[0])?f=parseInt(d[0],10):(f=b._sounds[0]._id,e=parseFloat(d[0])):2===d.length&&(e=parseFloat(d[0]),f=parseInt(d[1],10));
if("undefined"===typeof f)return b;
if("loaded"!==b._state)return b._queue.push({
event:"seek",action:function(){
b.seek.apply(b,d)
}
}),
b;
var j=b._soundById(f);
if(j)if("number"===typeof e&&0<=e){
var n=b.playing(f);
n&&b.pause(f,!0);
j._seek=e;
j._ended=!1;
b._clearTimer(f);
n&&b.play(f,!0);
!b._webAudio&&j._node&&(j._node.currentTime=e);
b._emit("seek",f)
}else return b._webAudio?(e=b.playing(f)?c.ctx.currentTime-j._playStart:0,j._seek+((j._rateSeek?j._rateSeek-j._seek:0)+e*Math.abs(j._rate))):j._node.currentTime;
return b
},playing:function(b){
if("number"===typeof b)return(b=this._soundById(b))?!b._paused:!1;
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
base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=",b[d]._node.removeEventListener("error",b[d]._errorFn,!1),b[d]._node.removeEventListener(c._canPlayEvent,
b[d]._loadFn,!1));
delete b[d]._node;
this._clearTimer(b[d]._id);
var e=c._howls.indexOf(this);
0<=e&&c._howls.splice(e,1)
}b=!0;
for(d=0;
d<c._howls.length;
d++)if(c._howls[d]._src===this._src){
b=!1;
break
}f&&b&&delete f[this._src];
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
var e=this["_on"+b],f=0;
if(c)for(f=0;
f<e.length;
f++){
if(c===e[f].fn&&d===e[f].id){
e.splice(f,
1);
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
},_loadQueue:function(){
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
this._endTimers[b._id]=setTimeout(this._ended.bind(this,b),e)
}this._webAudio&&!d&&(b._paused=!0,b._ended=!0,b._seek=
b._start||0,b._rateSeek=0,this._clearTimer(b._id),this._cleanBuffer(b._node),c._autoSuspend());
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
b<this._sounds.length;
b++)if(this._sounds[b]._ended)return this._sounds[b].reset();

return new e(this)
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
b._node.bufferSource=
c.ctx.createBufferSource();
b._node.bufferSource.buffer=f[this._src];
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
}b.bufferSource=
null;
return this
}
};
var e=function(b){
this._parent=b;
this.init()
};
e.prototype={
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
var b=this._parent,d=c._muted||this._muted||this._parent._muted?0:this._volume;
b._webAudio?(this._node="undefined"===
typeof c.ctx.createGain?c.ctx.createGainNode():c.ctx.createGain(),this._node.gain.setValueAtTime(d,c.ctx.currentTime),this._node.paused=!0,this._node.connect(c.masterGain)):(this._node=new Audio,this._errorFn=this._errorListener.bind(this),this._node.addEventListener("error",this._errorFn,!1),this._loadFn=this._loadListener.bind(this),this._node.addEventListener(c._canPlayEvent,this._loadFn,!1),this._node.src=b._src,this._node.preload="auto",this._node.volume=d*c.volume(),this._node.load());
return this
},
reset:function(){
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
this._node.removeEventListener("error",this._errorListener,!1)
},_loadListener:function(){
var b=this._parent;
b._duration=
Math.ceil(10*this._node.duration)/10;
0===Object.keys(b._sprite).length&&(b._sprite={
__default:[0,1E3*b._duration]
});
"loaded"!==b._state&&(b._state="loaded",b._emit("load"),b._loadQueue());
this._node.removeEventListener(c._canPlayEvent,this._loadFn,!1)
}
};
var f={

},j=function(b,d){
c.ctx.decodeAudioData(b,function(b){
b&&0<d._sounds.length&&(f[d._src]=b,p(d,b))
},function(){
d._emit("loaderror",null,"Decoding audio data failed.")
})
},p=function(b,c){
c&&!b._duration&&(b._duration=c.duration);
0===Object.keys(b._sprite).length&&
(b._sprite={
__default:[0,1E3*b._duration]
});
"loaded"!==b._state&&(b._state="loaded",b._emit("load"),b._loadQueue())
},n=function(){
try{
"undefined"!==typeof AudioContext?c.ctx=new AudioContext:"undefined"!==typeof webkitAudioContext?c.ctx=new webkitAudioContext:c.usingWebAudio=!1
}catch(b){
c.usingWebAudio=!1
}var d=/iP(hone|od|ad)/.test(c._navigator&&c._navigator.platform),e=c._navigator&&c._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),e=e?parseInt(e[1],10):null;
if(d&&e&&9>e&&(d=/safari/.test(c._navigator&&
c._navigator.userAgent.toLowerCase()),c._navigator&&c._navigator.standalone&&!d||c._navigator&&!c._navigator.standalone&&!d))c.usingWebAudio=!1;
c.usingWebAudio&&(c.masterGain="undefined"===typeof c.ctx.createGain?c.ctx.createGainNode():c.ctx.createGain(),c.masterGain.gain.value=1,c.masterGain.connect(c.ctx.destination));
c._setup()
};
"function"===typeof define&&define.amd&&define([],function(){
return{
Howler:c,Howl:d
}
});
"undefined"!==typeof exports&&(exports.Howler=c,exports.Howl=d);
"undefined"!==typeof window?
(window.HowlerGlobal=b,window.Howler=c,window.Howl=d,window.Sound=e):"undefined"!==typeof global&&(global.HowlerGlobal=b,global.Howler=c,global.Howl=d,global.Sound=e)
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
HowlerGlobal.prototype.orientation=function(b,c,d,e,g,x){
if(!this.ctx||!this.ctx.listener)return this;
var u=this._orientation;
c="number"!==typeof c?u[1]:c;
d="number"!==typeof d?u[2]:d;
e="number"!==typeof e?u[3]:e;
g="number"!==typeof g?u[4]:g;
x="number"!==typeof x?u[5]:x;
if("number"===typeof b)this._orientation=[b,c,d,e,g,x],this.ctx.listener.setOrientation(b,c,d,e,g,x);
else return u;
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
for(var g=d._getSoundIds(c),x=0;
x<g.length;
x++){
var u=d._soundById(g[x]);
if(u)if("number"===typeof b)u._stereo=b,u._pos=[b,0,0],u._node&&(u._pannerAttr.panningModel="equalpower",(!u._panner||!u._panner.pan)&&e(u,n),"spatial"===n?u._panner.setPosition(b,0,0):u._panner.pan.value=b),d._emit("stereo",u._id);
else return u._stereo
}return d
};

Howl.prototype.pos=function(b,c,d,n){
var g=this;
if(!g._webAudio)return g;
if("loaded"!==g._state)return g._queue.push({
event:"pos",action:function(){
g.pos(b,c,d,n)
}
}),g;
c="number"!==typeof c?0:c;
d="number"!==typeof d?-0.5:d;
if("undefined"===typeof n)if("number"===typeof b)g._pos=[b,c,d];
else return g._pos;
for(var x=g._getSoundIds(n),u=0;
u<x.length;
u++){
var y=g._soundById(x[u]);
if(y)if("number"===typeof b)y._pos=[b,c,d],y._node&&((!y._panner||y._panner.pan)&&e(y,"spatial"),y._panner.setPosition(b,c,
d)),g._emit("pos",y._id);
else return y._pos
}return g
};
Howl.prototype.orientation=function(b,c,d,n){
var g=this;
if(!g._webAudio)return g;
if("loaded"!==g._state)return g._queue.push({
event:"orientation",action:function(){
g.orientation(b,c,d,n)
}
}),g;
c="number"!==typeof c?g._orientation[1]:c;
d="number"!==typeof d?g._orientation[2]:d;
if("undefined"===typeof n)if("number"===typeof b)g._orientation=[b,c,d];
else return g._orientation;
for(var x=g._getSoundIds(n),u=0;
u<x.length;
u++){
var y=g._soundById(x[u]);

if(y)if("number"===typeof b)y._orientation=[b,c,d],y._node&&(y._panner||(y._pos||(y._pos=g._pos||[0,0,-0.5]),e(y,"spatial")),y._panner.setOrientation(b,c,d)),g._emit("orientation",y._id);
else return y._orientation
}return g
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
var g=b._pannerAttr,g={
coneInnerAngle:"undefined"!==typeof c.coneInnerAngle?c.coneInnerAngle:g.coneInnerAngle,coneOuterAngle:"undefined"!==typeof c.coneOuterAngle?c.coneOuterAngle:g.coneOuterAngle,
coneOuterGain:"undefined"!==typeof c.coneOuterGain?c.coneOuterGain:g.coneOuterGain,distanceModel:"undefined"!==typeof c.distanceModel?c.distanceModel:g.distanceModel,maxDistance:"undefined"!==typeof c.maxDistance?c.maxDistance:g.maxDistance,panningModel:"undefined"!==typeof c.panningModel?c.panningModel:g.panningModel,refDistance:"undefined"!==typeof c.refDistance?c.refDistance:g.refDistance,rolloffFactor:"undefined"!==typeof c.rolloffFactor?c.rolloffFactor:g.rolloffFactor
},x=b._panner;
x?(x.coneInnerAngle=
g.coneInnerAngle,x.coneOuterAngle=g.coneOuterAngle,x.coneOuterGain=g.coneOuterGain,x.distanceModel=g.distanceModel,x.maxDistance=g.maxDistance,x.panningModel=g.panningModel,x.refDistance=g.refDistance,x.rolloffFactor=g.rolloffFactor):(b._pos||(b._pos=this._pos||[0,0,-0.5]),e(b,"spatial"))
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
var e=function(b,c){
"spatial"===(c||"spatial")?(b._panner=Howler.ctx.createPanner(),b._panner.coneInnerAngle=b._pannerAttr.coneInnerAngle,b._panner.coneOuterAngle=b._pannerAttr.coneOuterAngle,b._panner.coneOuterGain=b._pannerAttr.coneOuterGain,
b._panner.distanceModel=b._pannerAttr.distanceModel,b._panner.maxDistance=b._pannerAttr.maxDistance,b._panner.panningModel=b._pannerAttr.panningModel,b._panner.refDistance=b._pannerAttr.refDistance,b._panner.rolloffFactor=b._pannerAttr.rolloffFactor,b._panner.setPosition(b._pos[0],b._pos[1],b._pos[2]),b._panner.setOrientation(b._orientation[0],b._orientation[1],b._orientation[2])):(b._panner=Howler.ctx.createStereoPanner(),b._panner.pan.value=b._stereo);
b._panner.connect(b._node);
b._paused||b._parent.pause(b._id,
!0).play(b._id)
}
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
if("function"!==typeof this)throw new TypeError("Function.prototype.bind - what is trying to be bound is not callable");
var c=Array.prototype.slice.call(arguments,1),d=this,e=function(){

},f=function(){
return d.apply(this instanceof e&&b?
this:b,c.concat(Array.prototype.slice.call(arguments)))
};
e.prototype=this.prototype;
f.prototype=new e;
return f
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
if(b instanceof Array)for(var c=[],d=0,e=b.length;
d<e;
d++)c[d]=ig.copy(b[d]);
else for(d in c={

},b)c[d]=ig.copy(b[d]);
return c
},merge:function(b,c){
for(var d in c){
var e=c[d];
if("object"!=typeof e||e instanceof HTMLElement||e instanceof ig.Class||null===e)b[d]=e;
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
b[c]="undefined"!==typeof b.imageSmoothingEnabled?b["ms"+e]=b["moz"+e]=b["o"+e]=d:b["ms"+e]=b["moz"+e]=b["webkit"+e]=b["o"+e]=d
},getVendorAttribute:function(b,c){
var d=c.charAt(0).toUpperCase()+c.substr(1);
return"undefined"!==typeof b.imageSmoothingEnabled?b[c]||b["ms"+d]||b["moz"+d]||b["o"+d]:b[c]||b["ms"+d]||b["moz"+d]||b["webkit"+d]||b["o"+d]
},normalizeVendorAttribute:function(b,
c){
var d=ig.getVendorAttribute(b,c);
!b[c]&&d&&(b[c]=d)
},getImagePixels:function(b,c,d,e,f){
var j=ig.$new("canvas");
j.width=b.width;
j.height=b.height;
var p=j.getContext("2d");
ig.System.SCALE.CRISP(j,p);
var F=ig.getVendorAttribute(p,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(p,"getImageDataHD");
var G=b.width/F,t=b.height/F;
j.width=Math.ceil(G);
j.height=Math.ceil(t);
p.drawImage(b,0,0,G,t);
return 1===F?p.getImageData(c,d,e,f):p.getImageDataHD(c,d,e,f)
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
var d=ig.prefix+ig.lib+b.replace(/\./g,"/")+".js"+ig.nocache,e=ig.$new("script");
e.type="text/javascript";
e.src=d;
e.onload=function(){
ig._waitForOnload--;
ig._execModules()
};
e.onerror=function(){
throw"Failed to load module "+b+" at "+d+" required from "+c;

};
ig.$("head")[0].appendChild(e)
},_execModules:function(){
for(var b=!1,c=
0;
c<ig._loadQueue.length;
c++){
for(var d=ig._loadQueue[c],e=!0,f=0;
f<d.requires.length;
f++){
var j=d.requires[f];
ig.modules[j]?ig.modules[j].loaded||(e=!1):(e=!1,ig._loadScript(j,d.name))
}e&&d.body&&(ig._loadQueue.splice(c,1),d.loaded=!0,d.body(),b=!0,c--)
}if(b)ig._execModules();
else if(!ig.baked&&0==ig._waitForOnload&&0!=ig._loadQueue.length){
b=[];
for(c=0;
c<ig._loadQueue.length;
c++){
e=[];
j=ig._loadQueue[c].requires;
for(f=0;
f<j.length;
f++)d=ig.modules[j[f]],(!d||!d.loaded)&&e.push(j[f]);
b.push(ig._loadQueue[c].name+
" (requires: "+e.join(", ")+")")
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
b.ig.setAnimation=function(e,f){
var j=c++;
d[j]=!0;
var p=function(){
d[j]&&(b.requestAnimationFrame(p,f),e())
};
b.requestAnimationFrame(p,f);
return j
};
b.ig.clearAnimation=function(b){
delete d[b]
}
}else b.ig.setAnimation=function(c){
return b.setInterval(c,1E3/60)
},b.ig.clearAnimation=function(c){
b.clearInterval(c)
};
var e=!1,f=/xyz/.test(function(){
xyz
})?/\bparent\b/:/.*/,j=0;
b.ig.Class=function(){

};
var p=function(b){
var c=this.prototype,d={

},e;
for(e in b)"function"==
typeof b[e]&&"function"==typeof c[e]&&f.test(b[e])?(d[e]=c[e],c[e]=function(b,c){
return function(){
var e=this.parent;
this.parent=d[b];
var f=c.apply(this,arguments);
this.parent=e;
return f
}
}(e,b[e])):c[e]=b[e]
};
b.ig.Class.extend=function(c){
function d(){
if(!e){
if(this.staticInstantiate){
var b=this.staticInstantiate.apply(this,arguments);
if(b)return b
}for(var c in this)"object"==typeof this[c]&&(this[c]=ig.copy(this[c]));
this.init&&this.init.apply(this,arguments)
}return this
}var x=this.prototype;
e=!0;

var u=new this;
e=!1;
for(var y in c)u[y]="function"==typeof c[y]&&"function"==typeof x[y]&&f.test(c[y])?function(b,c){
return function(){
var d=this.parent;
this.parent=x[b];
var e=c.apply(this,arguments);
this.parent=d;
return e
}
}(y,c[y]):c[y];
d.prototype=u;
d.prototype.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=p;
d.classId=u.classId=++j;
return d
};
b.ImpactMixin&&ig.merge(ig,b.ImpactMixin)
})(window);
ig.baked=!0;

ig.module("impact.image").defines(function(){
ig.Image=ig.Class.extend({
data:null,width:0,height:0,loaded:!1,failed:!1,loadCallback:null,path:"",anchor:{
x:0,y:0
},scale:{
x:1,y:1
},staticInstantiate:function(b){
return ig.Image.cache[b]||null
},init:function(b){
this.path=b;
this.load()
},load:function(b){
this.loaded?b&&b(this.path,!0):(!this.loaded&&ig.ready?(this.loadCallback=b||null,this.data=new Image,this.data.onload=this.onload.bind(this),this.data.onerror=this.onerror.bind(this),this.data.src=ig.prefix+
this.path+ig.nocache):ig.addResource(this),ig.Image.cache[this.path]=this)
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
var c=
ig.getImagePixels(this.data,0,0,this.width,this.height),d=this.width*b,e=this.height*b,f=ig.$new("canvas");
f.width=d;
f.height=e;
for(var j=f.getContext("2d"),p=j.getImageData(0,0,d,e),n=0;
n<e;
n++)for(var g=0;
g<d;
g++){
var x=4*(Math.floor(n/b)*this.width+Math.floor(g/b)),u=4*(n*d+g);
p.data[u]=c.data[x];
p.data[u+1]=c.data[x+1];
p.data[u+2]=c.data[x+2];
p.data[u+3]=c.data[x+3]
}j.putImageData(p,0,0);
this.data=f
},draw:function(b,c,d,e,f,j){
if(this.loaded){
var p=ig.system.scale;
d=d?d*p:0;
e=e?e*p:0;
f=(f?f:this.width)*
p;
j=(j?j:this.height)*p;
ig.system.context.save();
ig.system.context.translate(b,c);
ig.system.context.scale(this.scale.x,this.scale.y);
ig.system.context.drawImage(this.data,d,e,f,j,-this.anchor.x*f,-this.anchor.y*j,f,j);
ig.system.context.restore();
ig.Image.drawCount++
}
},drawTile:function(b,c,d,e,f,j,p){
f=f?f:e;
if(this.loaded&&!(e>this.width||f>this.height)){
var n=ig.system.scale,g=Math.floor(e*n),x=Math.floor(f*n),u=j?-1:1,y=p?-1:1;
if(j||p)ig.system.context.save(),ig.system.context.scale(u,y);
ig.system.context.drawImage(this.data,
Math.floor(d*e)%this.width*n,Math.floor(d*e/this.width)*f*n,g,x,ig.system.getDrawPos(b)*u-(j?g:0),ig.system.getDrawPos(c)*y-(p?x:0),g,x);
(j||p)&&ig.system.context.restore();
ig.Image.drawCount++
}
},setAnchor:function(b,c){
null==c&&(c=b);
this.anchor.x=b;
this.anchor.y=c
},setScale:function(b,c){
null==c&&(c=b);
this.scale.x=b;
this.scale.y=c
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
},draw:function(b,c,d,e){
"string"!=typeof b&&(b=b.toString());
if(-1!==b.indexOf("\n")){
b=b.split("\n");
for(var f=this.height+this.lineSpacing,j=0;
j<b.length;
j++)this.draw(b[j],c,d+j*f,e)
}else{
if(e==ig.Font.ALIGN.RIGHT||e==ig.Font.ALIGN.CENTER)j=this._widthForLine(b),c-=e==ig.Font.ALIGN.CENTER?j/2:j;
1!==this.alpha&&(ig.system.context.globalAlpha=this.alpha);
for(j=0;
j<b.length;
j++)e=b.charCodeAt(j),
c+=this._drawChar(e-this.firstChar,c,d);
1!==this.alpha&&(ig.system.context.globalAlpha=1);
ig.Image.drawCount+=b.length
}
},_drawChar:function(b,c,d){
if(!this.loaded||0>b||b>=this.indices.length)return 0;
var e=ig.system.scale,f=this.widthMap[b]*e,j=(this.height-2)*e;
ig.system.context.drawImage(this.data,this.indices[b]*e,0,f,j,ig.system.getDrawPos(c),ig.system.getDrawPos(d),f,j);
return this.widthMap[b]+this.letterSpacing
},_loadMetrics:function(b){
this.height=b.height-1;
this.widthMap=[];
this.indices=
[];
for(var c=ig.getImagePixels(b,0,b.height-1,b.width,1),d=0,e=0,f=0;
f<b.width;
f++){
var j=4*f+3;
127<c.data[j]?e++:128>c.data[j]&&e&&(this.widthMap.push(e),this.indices.push(f-e),d++,e=0)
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
var e=ig.prefix+b.replace(/[^\.]+$/,this.format.ext)+ig.nocache;
if(this.clips[b]){
if(c&&this.clips[b].length<ig.Sound.channels)for(c=this.clips[b].length;
c<
ig.Sound.channels;
c++){
var f=new Audio(e);
f.load();
this.clips[b].push(f)
}return this.clips[b][0]
}var j=new Audio(e);
d&&(j.addEventListener("canplaythrough",function n(c){
j.removeEventListener("canplaythrough",n,!1);
d(b,!0,c)
},!1),j.addEventListener("error",function(c){
d(b,!1,c)
},!1));
j.preload="auto";
j.load();
this.clips[b]=[j];
if(c)for(c=1;
c<ig.Sound.channels;
c++)f=new Audio(e),f.load(),this.clips[b].push(f);
return j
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
fps:30,width:320,height:240,realWidth:320,realHeight:240,scale:1,tick:0,animationId:0,newGameClass:null,running:!1,delegate:null,clock:null,canvas:null,context:null,init:function(b,c,d,e,f){
this.fps=c;
this.clock=new ig.Timer;
this.canvas=ig.$(b);
this.resize(d,e,f);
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
c))if(c="keydown"==b.type?b.keyCode:2==b.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1,("touchstart"==b.type||"mousedown"==b.type)&&this.mousemove(b),c=this.bindings[c])this.actions[c]=!0,this.locks[c]||(this.presses[c]=!0,this.locks[c]=!0),b.stopPropagation(),b.preventDefault()
},keyup:function(b){
var c=b.target.tagName;
if(!("INPUT"==c||"TEXTAREA"==c))if(c=this.bindings["keyup"==b.type?b.keyCode:2==b.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1])this.delayedKeyup[c]=!0,b.stopPropagation(),b.preventDefault()
},devicemotion:function(b){
this.accel=
b.accelerationIncludingGravity
},bind:function(b,c){
0>b?this.initMouse():0<b&&this.initKeyboard();
this.bindings[b]=c
},bindTouch:function(b,c){
var d=ig.$(b),e=this;
d.addEventListener("touchstart",function(b){
e.touchStart(b,c)
},!1);
d.addEventListener("touchend",function(b){
e.touchEnd(b,c)
},!1);
d.addEventListener("MSPointerDown",function(b){
e.touchStart(b,c)
},!1);
d.addEventListener("MSPointerUp",function(b){
e.touchEnd(b,c)
},!1)
},unbind:function(b){
this.delayedKeyup[this.bindings[b]]=!0;
this.bindings[b]=
null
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
},touchEnd:function(b,
c){
this.delayedKeyup[c]=!0;
b.stopPropagation();
b.preventDefault();
return!1
}
})
});
ig.baked=!0;
ig.module("impact.impact").requires("dom.ready","impact.loader","impact.system","impact.input","impact.sound").defines(function(){
ig.main=function(b,c,d,e,f,j,p){
ig.system=new ig.System(b,d,e,f,j||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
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
},frame:0,tile:0,loopCount:0,alpha:1,angle:0,anchor:{
x:0,y:0
},init:function(b,c,d,e){
this.sheet=b;
this.pivot={
x:b.width/2,y:b.height/2
};
this.timer=new ig.Timer;
this.frameTime=c;

this.sequence=d;
this.stop=!!e;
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
this.frame=this.stop&&0<this.loopCount?this.sequence.length-
1:b%this.sequence.length;
this.tile=this.sequence[this.frame]
},draw:function(b,c){
var d=Math.max(this.sheet.width,this.sheet.height);
b>ig.system.width||c>ig.system.height||(0>b+d||0>c+d)||(1!=this.alpha&&(ig.system.context.globalAlpha=this.alpha),0==this.angle?this.sheet.image.drawTile(b-this.anchor.x*this.sheet.width,c-this.anchor.y*this.sheet.height,this.tile,this.sheet.width,this.sheet.height,this.flip.x,this.flip.y):(ig.system.context.save(),ig.system.context.translate(ig.system.getDrawPos(b+this.pivot.x),
ig.system.getDrawPos(c+this.pivot.y)),ig.system.context.rotate(this.angle),this.sheet.image.drawTile(-this.pivot.x,-this.pivot.y,this.tile,this.sheet.width,this.sheet.height,this.flip.x,this.flip.y),ig.system.context.restore()),1!=this.alpha&&(ig.system.context.globalAlpha=1))
},setAnchor:function(b,c){
null==c&&(c=b);
this.anchor.x=b;
this.anchor.y=c
}
})
});
ig.baked=!0;

ig.module("impact.entity").requires("impact.animation","impact.impact").defines(function(){
ig.Entity=ig.Class.extend({
id:0,settings:{

},size:{
x:20,y:20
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
},zIndex:0,gravityFactor:0,standing:!1,bounciness:0,minBounceVelocity:40,anims:{

},animSheet:null,currentAnim:null,health:10,type:0,checkAgainst:0,collides:0,_killed:!1,slopeStanding:{
min:(44).toRad(),max:(136).toRad()
},_pos:{
x:0,y:0
},_size:{
x:0,
y:0
},anchor:{
x:0,y:0
},scale:{
x:1,y:1
},_scale:{
x:1,y:1
},scaleChange:!1,init:function(b,c,d){
this.id=++ig.Entity._lastId;
null!=this.animSheet&&(this.size.x=this.animSheet.width,this.size.y=this.animSheet.height);
this._size.x=this.size.x;
this._size.y=this.size.y;
this.setScale(this.scale.x,this.scale.y);
this.setAnchor(this.anchor.x,this.anchor.y);
this.setPos(b,c);
ig.merge(this,d)
},setScale:function(b,c){
null==c&&(c=b);
if(this._scale.x!=Math.abs(b)||this._scale.y!=Math.abs(c))this.scaleChange=!0;
this.scale.x=
b;
this.scale.y=c;
this._scale.x=0>this.scale.x?-this.scale.x:this.scale.x;
this._scale.y=0>this.scale.y?-this.scale.y:this.scale.y;
this.size.x=this._size.x*this._scale.x;
this.size.y=this._size.y*this._scale.y;
this.pos.x=this.last.x=this._pos.x-this.anchor.x*this.size.x;
this.pos.y=this.last.y=this._pos.y-this.anchor.y*this.size.y;
for(var d in this.anims)this.anims[d].flip.x=0>this.scale.x?!0:!1,this.anims[d].flip.y=0>this.scale.y?!0:!1
},setAnchor:function(b,c){
null==c&&(c=b);
this.anchor.x=b;
this.anchor.y=
c;
this.pos.x=this.last.x=this._pos.x-this.anchor.x*this.size.x;
this.pos.y=this.last.y=this._pos.y-this.anchor.y*this.size.y
},setPos:function(b,c){
this._pos.x=b;
this._pos.y=c;
this.pos.x=this.last.x=this._pos.x-this.anchor.x*this.size.x;
this.pos.y=this.last.y=this._pos.y-this.anchor.y*this.size.y
},reset:function(b,c,d){
var e=this.constructor.prototype;
this.setPos(b,c);
this.vel.x=e.vel.x;
this.vel.y=e.vel.y;
this.accel.x=e.accel.x;
this.accel.y=e.accel.y;
this.health=e.health;
this._killed=e._killed;
this.standing=
e.standing;
this.type=e.type;
this.checkAgainst=e.checkAgainst;
this.collides=e.collides;
ig.merge(this,d)
},addAnim:function(b,c,d,e){
if(!this.animSheet)throw"No animSheet to add the animation "+b+" to.";
c=new ig.Animation(this.animSheet,c,d,e);
this.anims[b]=c;
this.currentAnim||(this.currentAnim=c);
return c
},update:function(){
this.last.x=this.pos.x;
this.last.y=this.pos.y;
this._pos.x=this.pos.x+this.anchor.x*this.size.x;
this._pos.y=this.pos.y+this.anchor.y*this.size.y;
this.vel.y+=ig.game.gravity*ig.system.tick*
this.gravityFactor;
this.vel.x=this.getNewVelocity(this.vel.x,this.accel.x,this.friction.x,this.maxVel.x);
this.vel.y=this.getNewVelocity(this.vel.y,this.accel.y,this.friction.y,this.maxVel.y);
var b=ig.game.collisionMap.trace(this.pos.x,this.pos.y,this.vel.x*ig.system.tick,this.vel.y*ig.system.tick,this.size.x,this.size.y);
this.handleMovementTrace(b);
this.currentAnim&&this.currentAnim.update()
},getNewVelocity:function(b,c,d,e){
return c?(b+c*ig.system.tick).limit(-e,e):d?(c=d*ig.system.tick,0<b-c?b-
c:0>b+c?b+c:0):b.limit(-e,e)
},handleMovementTrace:function(b){
this.standing=!1;
b.collision.y&&(0<this.bounciness&&Math.abs(this.vel.y)>this.minBounceVelocity?this.vel.y*=-this.bounciness:(0<this.vel.y&&(this.standing=!0),this.vel.y=0));
b.collision.x&&(this.vel.x=0<this.bounciness&&Math.abs(this.vel.x)>this.minBounceVelocity?this.vel.x*-this.bounciness:0);
if(b.collision.slope){
var c=b.collision.slope;
if(0<this.bounciness){
var d=this.vel.x*c.nx+this.vel.y*c.ny;
this.vel.x=(this.vel.x-2*c.nx*d)*this.bounciness;

this.vel.y=(this.vel.y-2*c.ny*d)*this.bounciness
}else d=(this.vel.x*c.x+this.vel.y*c.y)/(c.x*c.x+c.y*c.y),this.vel.x=c.x*d,this.vel.y=c.y*d,c=Math.atan2(c.x,c.y),c>this.slopeStanding.min&&c<this.slopeStanding.max&&(this.standing=!0)
}this.pos=b.pos
},draw:function(){
var b=ig.system.context;
b.save();
b.translate(ig.system.getDrawPos(this.pos.x.round()-ig.game.screen.x),ig.system.getDrawPos(this.pos.y.round()-ig.game.screen.y));
b.scale(this._scale.x,this._scale.y);
null!=this.currentAnim&&this.currentAnim.draw(0,
0);
b.restore()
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
return Math.atan2(b.pos.y+b.size.y/2-(this.pos.y+
this.size.y/2),b.pos.x+b.size.x/2-(this.pos.x+this.size.x/2))
},getCenter:function(){
return{
x:this.pos.x+this.size.x/2,y:this.pos.y+this.size.y/2
}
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
b.collides&&c.collides&&b.collides+c.collides>
ig.Entity.COLLIDES.ACTIVE&&ig.Entity.solveCollision(b,c)
};
ig.Entity.solveCollision=function(b,c){
var d=null;
if(b.collides==ig.Entity.COLLIDES.LITE||c.collides==ig.Entity.COLLIDES.FIXED)d=b;
else if(c.collides==ig.Entity.COLLIDES.LITE||b.collides==ig.Entity.COLLIDES.FIXED)d=c;
b.last.x+b.size.x>c.last.x&&b.last.x<c.last.x+c.size.x?(b.last.y<c.last.y?ig.Entity.seperateOnYAxis(b,c,d):ig.Entity.seperateOnYAxis(c,b,d),b.collideWith(c,"y"),c.collideWith(b,"y")):b.last.y+b.size.y>c.last.y&&b.last.y<c.last.y+
c.size.y&&(b.last.x<c.last.x?ig.Entity.seperateOnXAxis(b,c,d):ig.Entity.seperateOnXAxis(c,b,d),b.collideWith(c,"x"),c.collideWith(b,"x"))
};
ig.Entity.seperateOnXAxis=function(b,c,d){
var e=b.pos.x+b.size.x-c.pos.x;
d?(d.vel.x=-d.vel.x*d.bounciness+(b===d?c:b).vel.x,c=ig.game.collisionMap.trace(d.pos.x,d.pos.y,d==b?-e:e,0,d.size.x,d.size.y),d.pos.x=c.pos.x):(d=(b.vel.x-c.vel.x)/2,b.vel.x=-d,c.vel.x=d,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,-e/2,0,b.size.x,b.size.y),b.pos.x=Math.floor(d.pos.x),b=
ig.game.collisionMap.trace(c.pos.x,c.pos.y,e/2,0,c.size.x,c.size.y),c.pos.x=Math.ceil(b.pos.x))
};
ig.Entity.seperateOnYAxis=function(b,c,d){
var e=b.pos.y+b.size.y-c.pos.y;
if(d){
c=b===d?c:b;
d.vel.y=-d.vel.y*d.bounciness+c.vel.y;
var f=0;
d==b&&Math.abs(d.vel.y-c.vel.y)<d.minBounceVelocity&&(d.standing=!0,f=c.vel.x*ig.system.tick);
b=ig.game.collisionMap.trace(d.pos.x,d.pos.y,f,d==b?-e:e,d.size.x,d.size.y);
d.pos.y=b.pos.y;
d.pos.x=b.pos.x
}else ig.game.gravity&&(c.standing||0<b.vel.y)?(d=ig.game.collisionMap.trace(b.pos.x,
b.pos.y,0,-(b.pos.y+b.size.y-c.pos.y),b.size.x,b.size.y),b.pos.y=d.pos.y,0<b.bounciness&&b.vel.y>b.minBounceVelocity?b.vel.y*=-b.bounciness:(b.standing=!0,b.vel.y=0)):(d=(b.vel.y-c.vel.y)/2,b.vel.y=-d,c.vel.y=d,f=c.vel.x*ig.system.tick,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,f,-e/2,b.size.x,b.size.y),b.pos.y=d.pos.y,b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,0,e/2,c.size.x,c.size.y),c.pos.y=b.pos.y)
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
var d=Math.floor(b/this.tilesize),e=Math.floor(c/this.tilesize);
return 0<=d&&d<this.width&&0<=e&&e<this.height?this.data[e][d]:0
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
lastSlope:1,tiledef:null,init:function(b,c,f){
this.parent(b,c);
this.tiledef=f||ig.CollisionMap.defaultTileDef;
for(var j in this.tiledef)j|0>this.lastSlope&&(this.lastSlope=j|0)
},trace:function(b,c,f,j,p,n){
var g={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},x=Math.ceil(Math.max(Math.abs(f),Math.abs(j))/this.tilesize);
if(1<x)for(var u=f/x,y=j/x,z=0;
z<x&&(u||y)&&!(this._traceStep(g,
b,c,u,y,p,n,f,j,z),b=g.pos.x,c=g.pos.y,g.collision.x&&(f=u=0),g.collision.y&&(j=y=0),g.collision.slope);
z++);
else this._traceStep(g,b,c,f,j,p,n,f,j,0);
return g
},_traceStep:function(b,c,f,j,p,n,g,x,u,y){
b.pos.x+=j;
b.pos.y+=p;
var z=0;
if(j){
var A=0<j?n:0,F=0>j?this.tilesize:0,z=Math.max(Math.floor(f/this.tilesize),0),G=Math.min(Math.ceil((f+g)/this.tilesize),this.height);
j=Math.floor((b.pos.x+A)/this.tilesize);
var t=Math.floor((c+A)/this.tilesize);
if(0<y||j==t||0>t||t>=this.width)t=-1;
if(0<=j&&j<this.width)for(var J=
z;
J<G&&!(-1!=t&&(z=this.data[J][t],1<z&&z<=this.lastSlope&&this._checkTileDef(b,z,c,f,x,u,n,g,t,J)));
J++)if(z=this.data[J][j],1==z||z>this.lastSlope||1<z&&this._checkTileDef(b,z,c,f,x,u,n,g,j,J)){
if(1<z&&z<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=z;
c=b.pos.x=j*this.tilesize-A+F;
x=0;
break
}
}if(p){
A=0<p?g:0;
p=0>p?this.tilesize:0;
z=Math.max(Math.floor(b.pos.x/this.tilesize),0);
F=Math.min(Math.ceil((b.pos.x+n)/this.tilesize),this.width);
J=Math.floor((b.pos.y+A)/this.tilesize);

G=Math.floor((f+A)/this.tilesize);
if(0<y||J==G||0>G||G>=this.height)G=-1;
if(0<=J&&J<this.height)for(j=z;
j<F&&!(-1!=G&&(z=this.data[G][j],1<z&&z<=this.lastSlope&&this._checkTileDef(b,z,c,f,x,u,n,g,j,G)));
j++)if(z=this.data[J][j],1==z||z>this.lastSlope||1<z&&this._checkTileDef(b,z,c,f,x,u,n,g,j,J)){
if(1<z&&z<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=z;
b.pos.y=J*this.tilesize-A+p;
break
}
}
},_checkTileDef:function(b,c,f,j,p,n,g,x,u,y){
var z=this.tiledef[c];
if(!z)return!1;
c=(z[2]-
z[0])*this.tilesize;
var A=(z[3]-z[1])*this.tilesize,F=z[4];
g=f+p+(0>A?g:0)-(u+z[0])*this.tilesize;
x=j+n+(0<c?x:0)-(y+z[1])*this.tilesize;
if(0<c*x-A*g){
if(0>p*-A+n*c)return F;
u=Math.sqrt(c*c+A*A);
y=A/u;
u=-c/u;
var G=g*y+x*u,z=y*G,G=u*G;
if(z*z+G*G>=p*p+n*n)return F||0.5>c*(x-n)-A*(g-p);
b.pos.x=f+p-z;
b.pos.y=j+n-G;
b.collision.slope={
x:c,y:A,nx:y,ny:u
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
trace:function(b,c,f,j){
return{
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b+f,y:c+j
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
var d=Math.ceil(b/this.chunkSize),e=Math.ceil(c/this.chunkSize);
this.preRenderedChunks=[];
for(var f=0;
f<e;
f++){
this.preRenderedChunks[f]=[];
for(var j=0;
j<d;
j++)this.preRenderedChunks[f][j]=this.preRenderChunk(j,f,j==d-1?b-j*this.chunkSize:this.chunkSize,f==e-1?
c-f*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,c,d,e){
var f=d/this.tilesize/ig.system.scale+1,j=e/this.tilesize/ig.system.scale+1,p=b*this.chunkSize/ig.system.scale%this.tilesize,n=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var g=ig.$new("canvas");
g.width=d;
g.height=e;
g.retinaResolutionEnabled=!1;
e=g.getContext("2d");
ig.System.scaleMode(g,e);
d=ig.system.context;

ig.system.context=e;
for(e=0;
e<f;
e++)for(var x=0;
x<j;
x++)if(e+b<this.width&&x+c<this.height){
var u=this.data[x+c][e+b];
u&&this.tiles.drawTile(e*this.tilesize-p,x*this.tilesize-n,u-1,this.tilesize)
}ig.system.context=d;
return g
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
if(this.repeat)var d=
this.width*this.tilesize*ig.system.scale,b=(b%d+d)%d,d=this.height*this.tilesize*ig.system.scale,c=(c%d+d)%d;
var d=Math.max(Math.floor(b/this.chunkSize),0),e=Math.max(Math.floor(c/this.chunkSize),0),f=Math.ceil((b+ig.system.realWidth)/this.chunkSize),j=Math.ceil((c+ig.system.realHeight)/this.chunkSize),p=this.preRenderedChunks[0].length,n=this.preRenderedChunks.length;
this.repeat||(f=Math.min(f,p),j=Math.min(j,n));
for(var g=0;
e<j;
e++){
for(var x=0,u=d;
u<f;
u++){
var y=this.preRenderedChunks[e%n][u%p],
z=-b+u*this.chunkSize-x,A=-c+e*this.chunkSize-g;
ig.system.context.drawImage(y,z,A);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle="#f0f",ig.system.context.strokeRect(z,A,this.chunkSize,this.chunkSize));
this.repeat&&y.width<this.chunkSize&&z+y.width<ig.system.realWidth&&(x+=this.chunkSize-y.width,f++)
}this.repeat&&y.height<this.chunkSize&&A+y.height<ig.system.realHeight&&(g+=this.chunkSize-y.height,j++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),
e=(this.scroll.y/this.tilesize).toInt(),f=this.scroll.x%this.tilesize,j=this.scroll.y%this.tilesize,p=-f-this.tilesize,f=ig.system.width+this.tilesize-f,n=ig.system.height+this.tilesize-j,g=-1,j=-j-this.tilesize;
j<n;
g++,j+=this.tilesize){
var x=g+e;
if(x>=this.height||0>x){
if(!this.repeat)continue;
x=(x%this.height+this.height)%this.height
}for(var u=-1,y=p;
y<f;
u++,y+=this.tilesize){
b=u+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=(b%this.width+this.width)%this.width
}if(b=this.data[x][b])(c=this.anims[b-
1])?c.draw(y,j):this.tiles.drawTile(y,j,b-1,this.tilesize)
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
var e=new ig.BackgroundMap(d.tilesize,d.data,d.tilesetName);
e.anims=this.backgroundAnims[d.tilesetName]||
{

};
e.repeat=d.repeat;
e.distance=d.distance;
e.foreground=!!d.foreground;
e.preRender=!!d.preRender;
e.name=d.name;
this.backgroundMaps.push(e)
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
var e=this.entities[d];
e instanceof b&&!e._killed&&c.push(e)
}return c
},spawnEntity:function(b,c,d,e){
var f="string"===typeof b?ig.global[b]:b;
if(!f)throw"Can't spawn entity of type "+b;
b=new f(c,d,e||{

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
if(!(d.type==ig.Entity.TYPE.NONE&&d.checkAgainst==ig.Entity.TYPE.NONE&&d.collides==ig.Entity.COLLIDES.NEVER))for(var e=
{

},f=Math.floor(d.pos.y/this.cellSize),j=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,p=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,n=Math.floor(d.pos.x/this.cellSize);
n<j;
n++)for(var g=f;
g<p;
g++)if(b[n])if(b[n][g]){
for(var x=b[n][g],u=0;
u<x.length;
u++)d.touches(x[u])&&!e[x[u].id]&&(e[x[u].id]=!0,ig.Entity.checkPair(d,x[u]));
x.push(d)
}else b[n][g]=[d];
else b[n]={

},b[n][g]=[d]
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

ig.module("plugins.patches.webkit-image-smoothing-patch").defines(function(){
ig.System&&(ig.System.SCALE={
CRISP:function(b,c){
c.imageSmoothingEnabled=c.msImageSmoothingEnabled=c.mozImageSmoothingEnabled=c.oImageSmoothingEnabled=!1;
b.style.imageRendering="-moz-crisp-edges";
b.style.imageRendering="-o-crisp-edges";
b.style.imageRendering="-webkit-optimize-contrast";
b.style.imageRendering="crisp-edges";
b.style.msInterpolationMode="nearest-neighbor"
},SMOOTH:function(b,c){
c.imageSmoothingEnabled=c.msImageSmoothingEnabled=
c.mozImageSmoothingEnabled=c.oImageSmoothingEnabled=!0;
b.style.imageRendering="";
b.style.msInterpolationMode=""
}
},ig.System.scaleMode=ig.System.SCALE.SMOOTH)
});
ig.baked=!0;

ig.module("plugins.patches.windowfocus-onMouseDown-patch").defines(function(){
var b=!1;
try{
b=window.self!==window.top,!1===b&&(b=0<window.frames.length)
}catch(c){
b=!0
}ig.Input.inject({
keydown:function(c){
var e=c.target.tagName;
if(!("INPUT"==e||"TEXTAREA"==e))if(e="keydown"==c.type?c.keyCode:2==c.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1,b&&0>e&&window.focus(),("touchstart"==c.type||"mousedown"==c.type)&&this.mousemove(c),e=this.bindings[e])this.actions[e]=!0,this.locks[e]||(this.presses[e]=!0,this.locks[e]=
!0),c.stopPropagation(),c.preventDefault()
}
})
});
ig.baked=!0;

ig.module("plugins.handlers.dom-handler").defines(function(){
ig.DomHandler=ig.Class.extend({
JQUERYAVAILABLE:!1,init:function(){
this.JQUERYAVAILABLE=this._jqueryAvailable()
},_jqueryAvailable:function(){
return"undefined"!==typeof jQuery
},addEvent:function(b,c,d,e){
if(this.JQUERYAVAILABLE)b.on(c,d);
else b.addEventListener(c,d,e)
},create:function(b){
return this.JQUERYAVAILABLE?$("<"+b+">"):ig.$new(b)
},getElementByClass:function(b){
return this.JQUERYAVAILABLE?$("."+b):document.getElementsByClassName(b)
},
getElementById:function(b){
return this.JQUERYAVAILABLE?0<$(b).length?$(b):null:ig.$(b)
},appendChild:function(b,c){
this.JQUERYAVAILABLE?b.append(c):b.appendChild(c)
},appendToBody:function(b){
this.JQUERYAVAILABLE?$("body").append(b):document.body.appendChild(b)
},resize:function(b,c,d){
if(this.JQUERYAVAILABLE)b.width(c.toFixed(2)),b.height(d.toFixed(2));
else{
var e=b.style.visibility;
c="width:"+c.toFixed(2)+"px;
 height:"+d.toFixed(2)+"px;
";
this.attr(b,"style",c);
b.style.visibility=e
}
},resizeOffsetLeft:function(b,
c,d,e){
if(this.JQUERYAVAILABLE)b.width(c.toFixed(2)),b.height(d.toFixed(2)),b.css("left",e);
else{
var f=b.style.visibility;
c="width:"+c.toFixed(2)+"px;
 height:"+d.toFixed(2)+"px;
 left: "+e.toFixed(2)+"px;
";
this.attr(b,"style",c);
b.style.visibility=f
}
},css:function(b,c){
if(this.JQUERYAVAILABLE)b.css(c);
else{
var d="",e;
for(e in c)d+=e+":"+c[e]+";
";
this.attr(b,"style",d)
}
},getOffsets:function(b){
return this.JQUERYAVAILABLE?(b=b.offset(),{
left:b.left,top:b.top
}):{
left:b.offsetLeft,top:b.offsetTop
}
},attr:function(b,
c,d){
if("undefined"===typeof d)return this.JQUERYAVAILABLE?b.attr(c):b.getAttribute(c);
this.JQUERYAVAILABLE?b.attr(c,d):b.setAttribute(c,d)
},show:function(b){
this.JQUERYAVAILABLE?(b.show(),b.css("visibility","visible")):b&&(b.style?b.style.visibility="visible":b[0]&&(b[0].style.visibility="visible"))
},hide:function(b){
this.JQUERYAVAILABLE?(b.hide(),b.css("visibility","hidden")):b&&(b.style?b.style.visibility="hidden":b[0]&&(b[0].style.visibility="hidden"))
},getQueryVariable:function(b){
for(var c=
window.location.search.substring(1).split("&"),d=0;
d<c.length;
d++){
var e=c[d].split("=");
if(decodeURIComponent(e[0])==b)return decodeURIComponent(e[1])
}
},forcedDeviceDetection:function(){
var b=this.getQueryVariable("device");
if(b)switch(b){
case "mobile":console.log("serving mobile version ...");
ig.ua.mobile=!0;
break;
case "desktop":console.log("serving desktop version ...");
ig.ua.mobile=!1;
break;
default:console.log("serving universal version ...")
}else console.log("serving universal version ...")
},
forcedDeviceRotation:function(){
var b=this.getQueryVariable("force-rotate");
if(b)switch(b){
case "portrait":console.log("force rotate to portrait");
window.orientation=0;
break;
case "landscape":console.log("force rotate to horizontal");
window.orientation=90;
break;
default:alert("wrong command/type in param force-rotate. Defaulting value to portrait"),window.orientation=0
}
}
})
});
ig.baked=!0;

ig.module("plugins.data.vector").defines(function(){
Vector2=ig.Class.extend({
x:null,y:null,valType:"number",init:function(b,c){
typeof b===this.valType&&typeof c===this.valType&&(this.x=b,this.y=c)
},row:function(b){
typeof b===this.valType&&(this.y=b);
return this.y
},col:function(b){
typeof b===this.valType&&(this.x=b);
return this.x
},magnitude:function(){
return Math.sqrt(this.x*this.x+this.y*this.y)
},unitVector:function(){
var b=this.magnitude();
if(0<b)return new Vector2(this.x/b,this.y/b);
throw"Divide by 0 error in unitVector function of vector:"+
this;

},add:function(b){
return new Vector2(this.x+b.x,this.y+b.y)
},subtract:function(b){
return new Vector2(this.x-b.x,this.y-b.y)
},dotProduct:function(b){
return this.x*b.x+this.y*b.y
},multiplyByScalar:function(b){
return new Vector2(b*this.x,b*this.y)
}
})
});
ig.baked=!0;

ig.module("plugins.handlers.size-handler").requires("plugins.data.vector").defines(function(){
ig.SizeHandler=ig.Class.extend({
portraitMode:!1,desktop:{
actualSize:new Vector2(window.innerWidth,window.innerHeight),actualResolution:new Vector2(960,540)
},mobile:{
actualSize:new Vector2(window.innerWidth,window.innerHeight),actualResolution:new Vector2(960,540)
},windowSize:new Vector2(window.innerWidth,window.innerHeight),scaleRatioMultiplier:new Vector2(1,1),sizeRatio:new Vector2(1,1),scale:1,domHandler:null,
dynamicClickableEntityDivs:{

},coreDivsToResize:["#canvas","#play","#orientate"],adsToResize:{
MobileAdInGamePreroll:{
"box-width":_SETTINGS.Ad.Mobile.Preroll.Width+2,"box-height":_SETTINGS.Ad.Mobile.Preroll.Height+20
},MobileAdInGameEnd:{
"box-width":_SETTINGS.Ad.Mobile.End.Width+2,"box-height":_SETTINGS.Ad.Mobile.End.Height+20
},MobileAdInGamePreroll2:{
"box-width":_SETTINGS.Ad.Mobile.Preroll.Width+2,"box-height":_SETTINGS.Ad.Mobile.Preroll.Height+20
},MobileAdInGameEnd2:{
"box-width":_SETTINGS.Ad.Mobile.End.Width+
2,"box-height":_SETTINGS.Ad.Mobile.End.Height+20
},MobileAdInGamePreroll3:{
"box-width":_SETTINGS.Ad.Mobile.Preroll.Width+2,"box-height":_SETTINGS.Ad.Mobile.Preroll.Height+20
},MobileAdInGameEnd3:{
"box-width":_SETTINGS.Ad.Mobile.End.Width+2,"box-height":_SETTINGS.Ad.Mobile.End.Height+20
}
},init:function(b){
this.domHandler=b;
if("undefined"===typeof b)throw"undefined Dom Handler for Size Handler";
this.sizeCalcs();
this.eventListenerSetup();
this.samsungFix()
},sizeCalcs:function(){
this.windowSize=new Vector2(window.innerWidth,
window.innerHeight);
if(ig.ua.mobile){
this.mobile.actualSize=new Vector2(window.innerWidth,window.innerHeight);
var b=new Vector2(this.mobile.actualResolution.x,this.mobile.actualResolution.y);
this.scaleRatioMultiplier=new Vector2(this.mobile.actualSize.x/b.x,this.mobile.actualSize.y/b.y);
var c=Math.min(this.scaleRatioMultiplier.x,this.scaleRatioMultiplier.y);
this.mobile.actualSize.x=b.x*this.scaleRatioMultiplier.x;
this.mobile.actualSize.y=b.y*this.scaleRatioMultiplier.y
}else this.desktop.actualSize=
new Vector2(window.innerWidth,window.innerHeight),b=new Vector2(this.desktop.actualResolution.x,this.desktop.actualResolution.y),this.scaleRatioMultiplier=new Vector2(this.desktop.actualSize.x/b.x,this.desktop.actualSize.y/b.y),c=Math.min(this.scaleRatioMultiplier.x,this.scaleRatioMultiplier.y),this.desktop.actualSize.x=b.x*c,this.desktop.actualSize.y=b.y*c;
this.sizeRatio.x=window.innerWidth/this.mobile.actualResolution.x;
this.sizeRatio.y=window.innerHeight/this.mobile.actualResolution.y
},resizeLayers:function(){
for(var b=
0;
b<this.coreDivsToResize.length;
b++){
var c=ig.domHandler.getElementById(this.coreDivsToResize[b]);
ig.ua.mobile?ig.domHandler.resize(c,Math.floor(ig.sizeHandler.mobile.actualSize.x),Math.floor(ig.sizeHandler.mobile.actualSize.y)):ig.domHandler.resizeOffsetLeft(c,Math.floor(ig.sizeHandler.desktop.actualSize.x),Math.floor(ig.sizeHandler.desktop.actualSize.y),Math.floor(ig.sizeHandler.windowSize.x/2-ig.sizeHandler.desktop.actualSize.x/2))
}for(var d in this.adsToResize){
var b=ig.domHandler.getElementById("#"+
d),c=ig.domHandler.getElementById("#"+d+"-Box"),e=(window.innerWidth-this.adsToResize[d]["box-width"])/2+"px",f=(window.innerHeight-this.adsToResize[d]["box-height"])/2+"px";
b&&ig.domHandler.css(b,{
width:window.innerWidth,height:window.innerHeight
});
c&&ig.domHandler.css(c,{
left:e,top:f
})
}for(d in this.dynamicClickableEntityDivs){
c=Math.min(ig.sizeHandler.scaleRatioMultiplier.x,ig.sizeHandler.scaleRatioMultiplier.y);
b=ig.domHandler.getElementById("#"+d);
if(ig.ua.mobile)var j=this.dynamicClickableEntityDivs[d].entity_pos_x,
p=this.dynamicClickableEntityDivs[d].entity_pos_y,f=this.dynamicClickableEntityDivs[d].width,e=this.dynamicClickableEntityDivs[d].height,n=Math.floor(j*this.scaleRatioMultiplier.x)+"px",p=Math.floor(p*this.scaleRatioMultiplier.y)+"px",f=Math.floor(f*this.scaleRatioMultiplier.x)+"px",c=Math.floor(e*this.scaleRatioMultiplier.y)+"px";
else var e=ig.domHandler.getElementById("#canvas"),e=ig.domHandler.getOffsets(e),n=e.left,g=e.top,j=this.dynamicClickableEntityDivs[d].entity_pos_x,p=this.dynamicClickableEntityDivs[d].entity_pos_y,
f=this.dynamicClickableEntityDivs[d].width,e=this.dynamicClickableEntityDivs[d].height,n=Math.floor(n+j*c)+"px",p=Math.floor(g+p*c)+"px",f=Math.floor(f*c)+"px",c=Math.floor(e*c)+"px";
ig.domHandler.css(b,{
"float":"left",position:"absolute",left:n,top:p,width:f,height:c,"z-index":3
})
}
},resize:function(){
this.sizeCalcs();
this.resizeLayers()
},reorient:function(){
console.log("changing orientation ...");
if(ig.ua.mobile){
var b=this.portraitMode?window.innerHeight<window.innerWidth:window.innerHeight>window.innerWidth,
c=this.domHandler.getElementById("#orientate"),d=this.domHandler.getElementById("#game");
b?(this.domHandler.show(c),this.domHandler.hide(d),console.log("portrait"+window.innerWidth+","+window.innerHeight)):(this.domHandler.show(d),this.domHandler.hide(c),console.log("landscape"+window.innerWidth+","+window.innerHeight))
}ig.ua.mobile?(this.resize(),this.resizeAds()):this.resize()
},resizeAds:function(){
for(var b in this.adsToResize){
var c=ig.domHandler.getElementById("#"+b),d=ig.domHandler.getElementById("#"+
b+"-Box"),e=(window.innerWidth-this.adsToResize[b]["box-width"])/2+"px",f=(window.innerHeight-this.adsToResize[b]["box-height"])/2+"px";
c&&ig.domHandler.css(c,{
width:window.innerWidth,height:window.innerHeight
});
d&&ig.domHandler.css(d,{
left:e,top:f
})
}
},samsungFix:function(){
ig.ua.android&&!(4.2>parseFloat(navigator.userAgent.slice(navigator.userAgent.indexOf("Android")+8,navigator.userAgent.indexOf("Android")+11)))&&(!(0>navigator.userAgent.indexOf("GT"))&&!(0<navigator.userAgent.indexOf("Chrome"))&&
!(0<navigator.userAgent.indexOf("Firefox")))&&(document.addEventListener("touchstart",function(b){
b.preventDefault();
return!1
},!1),document.addEventListener("touchmove",function(b){
b.preventDefault();
return!1
},!1),document.addEventListener("touchend",function(b){
b.preventDefault();
return!1
},!1))
},orientationInterval:null,orientationTimeout:null,orientationHandler:function(){
this.reorient();
window.scrollTo(0,1)
},orientationDelayHandler:function(){
null==this.orientationInterval&&(this.orientationInterval=
window.setInterval(this.orientationHandler.bind(this),100));
null==this.orientationTimeout&&(this.orientationTimeout=window.setTimeout(function(){
this.clearAllIntervals()
}.bind(this),2E3))
},clearAllIntervals:function(){
window.clearInterval(this.orientationInterval);
this.orientationInterval=null;
window.clearTimeout(this.orientationTimeout);
this.orientationTimeout=null
},eventListenerSetup:function(){
ig.ua.iOS?(window.addEventListener("orientationchange",this.orientationDelayHandler.bind(this)),window.addEventListener("resize",
this.orientationDelayHandler.bind(this))):(window.addEventListener("orientationchange",this.orientationHandler.bind(this)),window.addEventListener("resize",this.orientationHandler.bind(this)));
document.ontouchmove=function(b){
window.scrollTo(0,1);
b.preventDefault()
}
}
})
});
ig.baked=!0;

ig.module("plugins.handlers.api-handler").defines(function(){
ig.ApiHandler=ig.Class.extend({
apiAvailable:{
MJSPreroll:function(){
ig.ua.mobile&&ig.domHandler.JQUERYAVAILABLE&&_SETTINGS&&_SETTINGS.Ad.Mobile.Preroll.Enabled&&MobileAdInGamePreroll.Initialize()
},MJSHeader:function(){
ig.ua.mobile&&ig.domHandler.JQUERYAVAILABLE&&_SETTINGS.Ad.Mobile.Header.Enabled&&MobileAdInGameHeader.Initialize()
},MJSFooter:function(){
ig.ua.mobile&&ig.domHandler.JQUERYAVAILABLE&&_SETTINGS.Ad.Mobile.Footer.Enabled&&MobileAdInGameFooter.Initialize()
},
MJSEnd:function(){
ig.ua.mobile&&ig.domHandler.JQUERYAVAILABLE&&_SETTINGS.Ad.Mobile.End.Enabled&&MobileAdInGameEnd.Initialize()
}
},run:function(b,c){
if(this.apiAvailable[b])this.apiAvailable[b](c)
}
})
});
ig.baked=!0;

ig.module("plugins.audio.sound-player").defines(function(){
SoundPlayer=ig.Class.extend({
tagName:"SoundPlayer",stayMuteFlag:!1,debug:!1,init:function(){
this.debug&&console.log(this.tagName)
},play:function(b){
this.debug&&console.log("play sound ",b)
},stop:function(){
this.debug&&console.log("stop sound ")
},volume:function(){
this.debug&&console.log("set volume")
},mute:function(b){
this.debug&&console.log("mute");
"undefined"===typeof b?this.stayMuteFlag=!0:b&&(this.stayMuteFlag=!0)
},unmute:function(b){
this.debug&&
console.log("unmute");
"undefined"===typeof b?this.stayMuteFlag=!1:b&&(this.stayMuteFlag=!1)
}
})
});
ig.baked=!0;

ig.module("plugins.audio.impact-music-player").requires("plugins.audio.sound-player").defines(function(){
ImpactMusicPlayer=SoundPlayer.extend({
tagName:"ImpactMusicPlayer",bgmPlaying:!1,soundList:{

},init:function(b,c){
this.parent(b,c);
for(var d in b)this.soundList[d]=d,ig.music.add(b[d].path+".*",d);
c&&c.loop&&(ig.music.loop=c.loop)
},play:function(b){
this.stayMuteFlag||(this.bgmPlaying=!0,"undefined"===typeof b?ig.music.play(b):ig.music.play())
},stop:function(){
this.bgmPlaying=!1;
ig.music.pause()
},
volume:function(b){
console.log("impactmusic:",b);
ig.music.volume=0>b?0:isNaN(b)?1:1<b?1:b
},getVolume:function(){
return ig.music.volume
},mute:function(b){
this.parent(b);
this.bgmPlaying&&this.stop()
},unmute:function(b){
this.parent(b);
this.play()
}
})
});
ig.baked=!0;

ig.module("plugins.audio.impact-sound-player").requires("plugins.audio.sound-player").defines(function(){
ImpactSoundPlayer=SoundPlayer.extend({
tagName:"ImpactSoundPlayer",soundList:{

},init:function(b,c){
this.parent(b,c);
for(var d in b){
var e=new ig.Sound(b[d].path+".*");
this.soundList[d]=e
}
},play:function(b){
this.stayMuteFlag||("object"===typeof b?(console.log(b+" exists"),b.play()):"string"===typeof b&&this.soundList[b].play())
},stop:function(b){
this.parent(b);
b.stop()
},volume:function(b){
ig.soundManager.volume=
0>b?0:isNaN(b)?1:1<b?1:b
},getVolume:function(){
return ig.soundManager.volume
},mute:function(b){
this.parent(b);
ig.Sound.enabled=!1
},unmute:function(b){
this.parent(b);
ig.Sound.enabled=!0
}
})
});
ig.baked=!0;

ig.module("plugins.audio.howler-player").requires("plugins.audio.sound-player").defines(function(){
HowlerPlayer=SoundPlayer.extend({
tagName:"HowlerPlayer",soundList:{

},init:function(b,c){
this.parent(b,c);
for(var d in b){
var e=b[d].path,e=new Howl({
src:[e+"."+ig.Sound.FORMAT.OGG.ext,e+"."+ig.Sound.FORMAT.MP3.ext]
});
this.soundList[d]=e
}
},play:function(b){
this.stayMuteFlag||("object"===typeof b?b.play():"string"===typeof b&&this.soundList[b].play())
},stop:function(b){
this.parent(b);
"object"===typeof b?
b.stop():"string"===typeof b&&this.soundList[b].stop()
},volume:function(b){
for(var c in this.soundList){
if(0>b){
this.soundList[c].volume(0);
break
}isNaN(b)?this.soundList[c].volume(1):1<b?this.soundList[c].volume(1):this.soundList[c].volume(b)
}
},getVolume:function(){
for(var b in this.soundList)return this.soundList[b].volume()
},mute:function(b){
this.parent(b);
Howler.mute(!0)
},unmute:function(b){
this.parent(b);
Howler.mute(!1)
}
})
});
ig.baked=!0;

ig.module("plugins.audio.howler-music-player").requires("plugins.audio.sound-player").defines(function(){
HowlerMusicPlayer=SoundPlayer.extend({
tagName:"HowlerMusicPlayer",bgmPlaying:!1,soundList:{

},init:function(b,c){
this.parent(b,c);
for(var d in b){
var e=b[d].path,e=new Howl({
src:[e+"."+ig.Sound.FORMAT.OGG.ext,e+"."+ig.Sound.FORMAT.MP3.ext],loop:!0,autoplay:!1,onend:function(){

}.bind(this)
});
this.soundList[d]=e
}
},play:function(b){
if(!this.stayMuteFlag&&!this.bgmPlaying)if("object"===typeof b)this.bgmPlaying=
!0,b.play();
else if("string"===typeof b)this.bgmPlaying=!0,this.soundList[b].play();
else for(var c in this.soundList){
this.soundList[c].play();
this.bgmPlaying=!0;
break
}
},stop:function(b){
this.parent(b);
if(this.bgmPlaying){
for(var c in this.soundList)this.soundList[c].stop();
this.bgmPlaying=!1
}
},volume:function(b){
console.log("howler",b);
for(var c in this.soundList){
if(0>b){
this.soundList[c].volume(0);
break
}isNaN(b)?this.soundList[c].volume(1):1<b?this.soundList[c].volume(1):this.soundList[c].volume(b)
}
},
getVolume:function(){
for(var b in this.soundList)return this.soundList[b].volume()
},mute:function(b){
this.parent(b);
Howler.mute(!0)
},unmute:function(b){
this.parent(b);
Howler.mute(!1)
}
})
});
ig.baked=!0;

ig.module("plugins.audio.jukebox-player").requires("plugins.audio.sound-player").defines(function(){
JukeboxPlayer=SoundPlayer.extend({
tagName:"JukeboxPlayer",bgmPlaying:!1,soundList:{

},jukeboxPlayer:null,pausePosition:0,premuteVolume:0,minVolume:0.0010,init:function(b,c){
this.parent(b,c);
for(var d in b){
this.soundList[d]=d;
var e=b[d].path;
this.jukeboxPlayer=new jukebox.Player({
resources:[e+"."+ig.Sound.FORMAT.OGG.ext,e+"."+ig.Sound.FORMAT.MP3.ext],autoplay:!1,spritemap:{
music:{
start:b[d].startMp3,
end:b[d].endMp3,loop:!0
}
}
})
}
},play:function(){
this.stayMuteFlag||(this.bgmPlaying=!0,this.pausePosition?(console.log("resume"),this.jukeboxPlayer.resume(this.pausePosition)):(console.log("play"),this.jukeboxPlayer.play(this.jukeboxPlayer.settings.spritemap.music.start,!0)),this.premuteVolume=this.getVolume())
},stop:function(){
this.bgmPlaying=!1;
this.pausePosition=this.jukeboxPlayer.pause()
},volume:function(b){
console.log("jukebox:",b);
0>=b?this.jukeboxPlayer.setVolume(this.minVolume):isNaN(b)?this.jukeboxPlayer.setVolume(1):
1<b?this.jukeboxPlayer.setVolume(1):this.jukeboxPlayer.setVolume(b)
},getVolume:function(){
return this.jukeboxPlayer.getVolume()
},mute:function(b){
this.parent(b);
this.bgmPlaying&&(console.log("jukebox",this.premuteVolume),this.stayMuteFlag||(this.premuteVolume=this.getVolume()),this.jukeboxPlayer.pause(),this.jukeboxPlayer.setVolume(this.minVolume))
},unmute:function(b){
this.parent(b);
this.stayMuteFlag||(console.log("jukebox",this.premuteVolume),this.jukeboxPlayer.setVolume(this.premuteVolume),this.jukeboxPlayer.resume())
}
})
});

ig.baked=!0;

ig.module("plugins.audio.webaudio-music-player").requires("plugins.audio.sound-player").defines(function(){
WebaudioMusicPlayer=SoundPlayer.extend({
tagName:"WebaudioMusicPlayer",bgmPlaying:!1,isSupported:!1,muteFlag:!1,pausedTime:0,webaudio:null,useHTML5Audio:!1,audio:null,inactiveAudio:null,codecs:null,_volume:1,soundList:{

},init:function(b){
this.webaudio={
compatibility:{

},gainNode:null,buffer:null,source_loop:{

},source_once:{

}
};
try{
this.AudioContext=window.AudioContext||window.webkitAudioContext,this.webaudio.context=
new this.AudioContext,this.isSupported=!0
}catch(c){
console.log("Web Audio API not supported in this browser."),this.webaudio=null,this.useHTML5Audio=!0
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
this.webaudio.gainNode=
this.webaudio.context.createGain();
this.webaudio.gainNode.connect(this.webaudio.context.destination);
this.webaudio.gainNode.gain.value=this._volume;
var c="start",d="stop",e=this.webaudio.context.createBufferSource();
"function"!==typeof e.start&&(c="noteOn");
this.webaudio.compatibility.start=c;
"function"!==typeof e.stop&&(d="noteOff");
this.webaudio.compatibility.stop=d;
for(var f in b){
this.soundList[f]=f;
c=b[f].path;
b=c+"."+ig.Sound.FORMAT.MP3.ext;
var j=c+"."+ig.Sound.FORMAT.OGG.ext;
ig.ua.mobile?ig.ua.iOS&&
(j=b):(c=navigator.userAgent.toLowerCase(),-1!=c.indexOf("safari")&&-1>=c.indexOf("chrome")&&(j=b));
var p=new XMLHttpRequest;
p.open("GET",j,!0);
p.responseType="arraybuffer";
p.onload=function(){
this.webaudio.context.decodeAudioData(p.response,function(b){
this.webaudio.buffer=b;
this.webaudio.source_loop={

};
this.bgmPlaying?this.play():this.stop()
}.bind(this),function(){
console.log('Error decoding audio "'+j+'".')
})
}.bind(this);
p.send();
break
}
},initIOSWebAudioUnlock:function(){
if(this.webaudio){
webaudio=
this.webaudio;
var b=function(){
var c=webaudio.context,d=c.createBuffer(1,1,22050),e=c.createBufferSource();
e.buffer=d;
e.connect(c.destination);
"undefined"===typeof e.start?e.noteOn(0):e.start(0);
setTimeout(function(){
(e.playbackState===e.PLAYING_STATE||e.playbackState===e.FINISHED_STATE)&&window.removeEventListener("touchend",b,!1)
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
").replace(/^no$/,
""),opus:!!c.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!c.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!c.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,""),aac:!!c.canPlayType("audio/aac;
").replace(/^no$/,""),m4a:!!(c.canPlayType("audio/x-m4a;
")||c.canPlayType("audio/m4a;
")||c.canPlayType("audio/aac;
")).replace(/^no$/,""),mp4:!!(c.canPlayType("audio/x-mp4;
")||c.canPlayType("audio/mp4;
")||c.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!c.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,
"")
};
this.is={
ff:Boolean(null!=window.mozInnerScreenX&&/firefox/.test(navigator.userAgent.toLowerCase())),ie:Boolean(document.all&&!window.opera),opera:Boolean(window.opera),chrome:Boolean(window.chrome),safari:Boolean(!window.chrome&&/safari/.test(navigator.userAgent.toLowerCase())&&window.getComputedStyle&&!window.globalStorage&&!window.opera)
};
this.playDelay=-60;
this.stopDelay=30;
this.is.chrome&&(this.playDelay=-25);
this.is.chrome&&(this.stopDelay=25);
this.is.ff&&(this.playDelay=-25);
this.is.ff&&
(this.stopDelay=85);
this.is.opera&&(this.playDelay=5);
this.is.opera&&(this.stopDelay=0);
for(var d in b){
this.soundList[d]=d;
var e=b[d].path,c=e+"."+ig.Sound.FORMAT.OGG.ext,e=e+"."+ig.Sound.FORMAT.MP3.ext,f=null;
this.codecs[ig.Sound.FORMAT.OGG.ext.toLowerCase()]?f=c:this.codecs[ig.Sound.FORMAT.MP3.ext.toLowerCase()]&&(f=e);
if(f){
ig.ua.mobile?ig.ua.iOS&&(f=e):(b=navigator.userAgent.toLowerCase(),-1!=b.indexOf("safari")&&-1>=b.indexOf("chrome")&&(f=e));
this.audio.addEventListener("error",function(){
this.audio.error&&
4===this.audio.error.code&&(this.isSupported=!1)
},!1);
this.audio.src=f;
this.audio._pos=0;
this.audio.preload="auto";
this.audio.volume=this._volume;
this.inactiveAudio=new Audio;
this.inactiveAudio.src=f;
this.inactiveAudio._pos=0;
this.inactiveAudio.preload="auto";
this.inactiveAudio.volume=this._volume;
this.inactiveAudio.load();
var j=function(){
this._duration=this.audio.duration;
this._loaded||(this._loaded=!0);
this.bgmPlaying?this.play():this.stop();
this.audio.removeEventListener("canplaythrough",j,!1)
}.bind(this);

this.audio.addEventListener("canplaythrough",j,!1);
this.audio.load();
break
}
}
}
},play:function(b,c){
if(this.isSupported)if(this.bgmPlaying=!0,this.webaudio)if(this.webaudio.buffer){
if(!this.muteFlag&&(this.bgmPlaying=!0,!this.webaudio.source_loop._playing)){
this.webaudio.source_loop=this.webaudio.context.createBufferSource();
this.webaudio.source_loop.buffer=this.webaudio.buffer;
this.webaudio.source_loop.loop=!0;
this.webaudio.source_loop.connect(this.webaudio.gainNode);
isNaN(b)&&(b=0,this.pausedTime&&
c&&(b=this.pausedTime));
this.webaudio.source_loop._startTime=this.webaudio.context.currentTime;
if("noteOn"===this.webaudio.compatibility.start)this.webaudio.source_once=this.webaudio.context.createBufferSource(),this.webaudio.source_once.buffer=this.webaudio.buffer,this.webaudio.source_once.connect(this.webaudio.gainNode),this.webaudio.source_once.noteGrainOn(0,b,this.webaudio.buffer.duration-b),this.webaudio.source_loop[this.webaudio.compatibility.start](this.webaudio.context.currentTime+(this.webaudio.buffer.duration-
b));
else this.webaudio.source_loop[this.webaudio.compatibility.start](0,b);
this.webaudio.source_loop._playing=!0
}
}else this.bgmPlaying=!0;
else if(this.audio){
var d=this.audio;
if(!this.muteFlag){
this.bgmPlaying=!0;
isNaN(b)&&(b=0,this.pausedTime&&(b=this.pausedTime));
var e=this._duration-b;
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
}.bind(this),1E3*e+this.playDelay);
4===d.readyState||!d.readyState&&navigator.isCocoonJS?(d.readyState=4,d.currentTime=b,d.muted=this.muteFlag||d.muted,d.volume=this._volume,setTimeout(function(){
d.play()
},0)):(clearTimeout(this._onEndTimer),this._onEndTimer=null,function(){
var b=function(){
this.play();
d.removeEventListener("canplaythrough",b,!1)
}.bind(this);
d.addEventListener("canplaythrough",b,!1)
}())
}
}
},stop:function(){
this.bgmPlaying=
!1;
if(this.isSupported)if(this.webaudio){
if(this.webaudio.source_loop._playing&&(this.webaudio.source_loop[this.webaudio.compatibility.stop](0),this.webaudio.source_loop._playing=!1,this.pausedTime+=this.webaudio.context.currentTime-this.webaudio.source_loop._startTime,this.pausedTime%=this.webaudio.source_loop.buffer.duration,this.webaudio.source_loop._startTime=0,"noteOn"===this.webaudio.compatibility.start))this.webaudio.source_once[this.webaudio.compatibility.stop](0)
}else if(this.audio){
var b=
this.audio;
this.pausedTime=b.currentTime;
b.currentTime=0;
b.pause();
clearTimeout(this._onEndTimer);
this._onEndTimer=null
}
},volume:function(b){
this.isSupported&&(this._volume=b,0>this._volume?this._volume=0:1<this._volume&&(this._volume=1),this.webaudio?this.webaudio.gainNode&&(this.webaudio.gainNode.gain.value=this._volume):this.audio&&(this.audio.volume=this._volume,this.inactiveAudio&&(this.inactiveAudio.volume=this._volume)))
},getVolume:function(){
return!this.isSupported?0:this._volume
},mute:function(b){
this.parent(b);

!1==this.muteFlag&&(this.muteFlag=!0,this.bgmPlaying&&(this.stop(),this.bgmPlaying=!0))
},unmute:function(b){
this.parent(b);
!this.stayMuteFlag&&!0==this.muteFlag&&(this.muteFlag=!1,this.bgmPlaying&&this.play())
}
})
});
ig.baked=!0;

ig.module("plugins.audio.sound-info").defines(function(){
SoundInfo=ig.Class.extend({
FORMATS:{
OGG:".ogg",MP3:".mp3"
},sfx:{
kittyopeningSound:{
path:"media/audio/opening/kittyopening"
},staticSound:{
path:"media/audio/play/static"
},openingSound:{
path:"media/audio/opening/opening"
},go1:{
path:"media/audio/go1"
},go2:{
path:"media/audio/go2"
},go3:{
path:"media/audio/go3"
},go4:{
path:"media/audio/go4"
},button:{
path:"media/audio/button"
},explosion:{
path:"media/audio/explosion"
},helicopter:{
path:"media/audio/helicopter"
},
propeller:{
path:"media/audio/propeller"
},win:{
path:"media/audio/win"
},lose:{
path:"media/audio/lose"
},star:{
path:"media/audio/star"
}
},bgm:{
background:{
path:"media/audio/bgm",startOgg:0,endOgg:8.777,startMp3:0,endMp3:8.803
}
}
})
});
ig.baked=!0;

ig.module("plugins.audio.sound-handler").requires("plugins.audio.impact-music-player","plugins.audio.impact-sound-player","plugins.audio.howler-player","plugins.audio.howler-music-player","plugins.audio.jukebox-player","plugins.audio.webaudio-music-player","plugins.audio.sound-info").defines(function(){
ig.SoundHandler=ig.Class.extend({
bgmPlayer:null,sfxPlayer:null,focusBlurMute:!1,soundInfo:new SoundInfo,init:function(){
console.log("Initiating sound handler");
this.initWindowHandler();
ig.ua.mobile?
(this.initPowerButtonFix(),this.bgmPlayer=new WebaudioMusicPlayer(this.soundInfo.bgm,{
loop:!0
}),this.bgmPlayer.isSupported||(this.bgmPlayer=new JukeboxPlayer(this.soundInfo.bgm,{
loop:!0
}))):(this.bgmPlayer=new WebaudioMusicPlayer(this.soundInfo.bgm,{
loop:!0
}),this.bgmPlayer.isSupported||(this.bgmPlayer=new ImpactMusicPlayer(this.soundInfo.bgm,{
loop:!0
})));
this.sfxPlayer=new HowlerPlayer(this.soundInfo.sfx)
},checkBGM:function(){
return this.bgmPlayer.stayMuteFlag
},checkSFX:function(){
return this.sfxPlayer.stayMuteFlag
},
muteSFX:function(b){
this.sfxPlayer&&this.sfxPlayer.mute(b)
},muteBGM:function(b){
this.bgmPlayer&&this.bgmPlayer.mute(b)
},unmuteSFX:function(b){
this.sfxPlayer&&this.sfxPlayer.unmute(b)
},unmuteBGM:function(b){
this.bgmPlayer&&this.bgmPlayer.unmute(b)
},muteAll:function(b){
this.muteSFX(b);
this.muteBGM(b)
},unmuteAll:function(b){
this.unmuteSFX(b);
this.unmuteBGM(b)
},forceMuteAll:function(){
this.focusBlurMute||this.muteAll(!1);
this.focusBlurMute=!0
},forceUnMuteAll:function(){
this.focusBlurMute&&(this.unmuteAll(!1),
this.focusBlurMute=!1)
},initWindowHandler:function(){
"true"===ig.domHandler.getQueryVariable("webview")?($(window).focus(function(){
ig.soundHandler&&ig.soundHandler.forceUnMuteAll()
}),$(window).blur(function(){
ig.soundHandler&&ig.soundHandler.forceMuteAll()
})):(window.onfocus=function(){
ig.soundHandler&&ig.soundHandler.forceUnMuteAll()
},window.onblur=function(){
ig.soundHandler&&ig.soundHandler.forceMuteAll()
})
},initPowerButtonFix:function(){
var b=this.getHiddenProp();
b&&(b=b.replace(/[H|h]idden/,
"")+"visibilitychange",document.addEventListener(b,this.visChange));
window.addEventListener("pagehide",function(){
ig.soundHandler&&ig.soundHandler.forceMuteAll()
},!1);
window.addEventListener("pageshow",function(){
ig.soundHandler&&ig.soundHandler.forceUnMuteAll()
},!1)
},getHiddenProp:function(){
var b=["webkit","moz","ms","o"];
if("hidden"in document)return"hidden";
for(var c=0;
c<b.length;
c++)if(b[c]+"Hidden"in document)return b[c]+"Hidden";
return null
},isHidden:function(){
var b=this.getHiddenProp();
return!b?
!1:document[b]
},visChange:function(){
ig.soundHandler.isHidden()?ig.soundHandler&&ig.soundHandler.forceMuteAll():ig.soundHandler&&ig.soundHandler.forceUnMuteAll()
},saveVolume:function(){
this.sfxPlayer&&ig.game.io.storageSet("soundVolume",this.sfxPlayer.getVolume());
this.bgmPlayer&&ig.game.io.storageSet("musicVolume",this.bgmPlayer.getVolume())
},forceLoopBGM:function(){
var b;
if(!this.focusBlurMute&&this.bgmPlayer.bgmPlaying&&this.bgmPlayer){
var c=this.bgmPlayer.jukeboxPlayer;
if(c){
null!=window.mozInnerScreenX&&
/firefox/.test(navigator.userAgent.toLowerCase());
b=Boolean(window.chrome);
!window.chrome&&/safari/.test(navigator.userAgent.toLowerCase());
var d=0.1;
ig.ua.mobile&&(d=0.115,ig.ua.android&&(d=0.45,b&&(d=0.3)));
c.settings.spritemap.music&&(b=c.settings.spritemap.music.end-d,c.getCurrentTime()>=b&&(b=c.settings.spritemap.music.start,ig.ua.android?this.forcelooped||(c.play(b,!0),this.forcelooped=!0,setTimeout(function(){
ig.soundHandler.forcelooped=!1
},d)):c.setCurrentTime(b)))
}else"ImpactMusicPlayer"==
this.bgmPlayer.tagName&&(null!=window.mozInnerScreenX&&/firefox/.test(navigator.userAgent.toLowerCase()),b=Boolean(window.chrome),!window.chrome&&/safari/.test(navigator.userAgent.toLowerCase()),d=0.1,ig.ua.mobile&&(d=0.115,ig.ua.android&&(d=0.45,b&&(d=0.3))),c=0,"mp3"==ig.soundManager.format.ext&&(c=0.05),ig.music.currentTrack&&(b=ig.music.currentTrack.duration-d,ig.music.currentTrack.currentTime>=b&&(ig.ua.android?this.forcelooped||(ig.music.currentTrack.pause(),ig.music.currentTrack.currentTime=
c,ig.music.currentTrack.play(),this.forcelooped=!0,setTimeout(function(){
ig.soundHandler.forcelooped=!1
},d)):ig.music.currentTrack.currentTime=c)))
}
}
})
});
ig.baked=!0;

ig.module("plugins.io.storage").defines(function(){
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
ig.module("plugins.io.mouse").defines(function(){
Mouse=ig.Class.extend({
bindings:{
click:[ig.KEY.MOUSE1]
},init:function(){
ig.input.initMouse();
for(var b in this.bindings){
this[b]=b;
for(var c=0;
c<this.bindings[b].length;
c++)ig.input.bind(this.bindings[b][c],b)
}
},getPos:function(){
if(ig.ua.mobile)var b=ig.input.mouse.x/ig.sizeHandler.sizeRatio.x,c=ig.input.mouse.y/ig.sizeHandler.sizeRatio.y;
else b=ig.input.mouse.x,c=ig.input.mouse.y;
return new Vector2(b,c)
}
})
});

ig.baked=!0;
ig.module("plugins.io.keyboard").defines(function(){
Keyboard=ig.Class.extend({
bindings:{
jump:[ig.KEY.W,ig.KEY.UP_ARROW],moveright:[ig.KEY.D,ig.KEY.RIGHT_ARROW],moveleft:[ig.KEY.A,ig.KEY.LEFT_ARROW],shoot:[ig.KEY.S,ig.KEY.DOWN_ARROW,ig.KEY.SPACE]
},init:function(){
for(var b in this.bindings){
this[b]=b;
for(var c=0;
c<this.bindings[b].length;
c++)ig.input.bind(this.bindings[b][c],b)
}
}
})
});
ig.baked=!0;

ig.module("plugins.io.gamepad-input").defines(function(){
ig.PADKEY={
BUTTON_0:0,PADBUTTON_1:1,BUTTON_2:2,BUTTON_3:3,BUTTON_LEFT_BUMPER:4,BUTTON_RIGHT_BUMPER:5,BUTTON_LEFT_TRIGGER:6,BUTTON_RIGHT_TRIGGER:7,BUTTON_LEFT_JOYSTICK:10,BUTTON_RIGHT_JOYSTICK:11,BUTTON_DPAD_UP:12,BUTTON_DPAD_DOWN:13,BUTTON_DPAD_LEFT:14,BUTTON_DPAD_RIGHT:15,BUTTON_MENU:16,AXIS_LEFT_JOYSTICK_X:0,AXIS_LEFT_JOYSTICK_Y:1,AXIS_RIGHT_JOYSTICK_X:2,AXIS_RIGHT_JOYSTICK_Y:3
};
ig.GamepadInput=ig.Class.extend({
isInit:!1,isSupported:!1,list:[],
bindings:{

},states:{

},presses:{

},releases:{

},downLocks:{

},upLocks:{

},leftStick:{
x:0,y:0
},rightStick:{
x:0,y:0
},start:function(){
if(!this.isInit){
this.isInit=!0;
var b=navigator.getGamepads||navigator.webkitGetGamepads;
b&&(!navigator.getGamepads&&navigator.webkitGetGamepads&&(navigator.getGamepads=navigator.webkitGetGamepads),this.list=navigator.getGamepads());
this.isSupported=b
}
},isAvailable:function(){
return this.isInit&&this.isSupported
},buttonPressed:function(b){
return"object"==typeof b?b.pressed:
1==b
},buttonDown:function(b){
if(b=this.bindings[b])this.states[b]=!0,this.downLocks[b]||(this.presses[b]=!0,this.downLocks[b]=!0)
},buttonUp:function(b){
if((b=this.bindings[b])&&this.downLocks[b]&&!this.upLocks[b])this.states[b]=!1,this.releases[b]=!0,this.upLocks[b]=!0
},clearPressed:function(){
for(var b in this.releases)this.states[b]=!1,this.downLocks[b]=!1;
this.releases={

};
this.presses={

};
this.upLocks={

}
},bind:function(b,c){
this.bindings[b]=c
},unbind:function(b){
this.releases[this.bindings[b]]=
!0;
this.bindings[b]=null
},unbindAll:function(){
this.bindings={

};
this.states={

};
this.presses={

};
this.releases={

};
this.downLocks={

};
this.upLocks={

}
},state:function(b){
return this.states[b]
},pressed:function(b){
return this.presses[b]
},released:function(b){
return this.releases[b]
},clamp:function(b,c,d){
return b<c?c:b>d?d:b
},pollGamepads:function(){
if(this.isSupported){
this.leftStick.x=0;
this.leftStick.y=0;
this.rightStick.x=0;
this.rightStick.y=0;
this.list=navigator.getGamepads();
for(var b in this.bindings){
for(var c=
!1,d=0;
d<this.list.length;
d++){
var e=this.list[d];
if(e&&e.buttons&&this.buttonPressed(e.buttons[b])){
c=!0;
break
}
}c?this.buttonDown(b):this.buttonUp(b)
}for(d=0;
d<this.list.length;
d++)if((e=this.list[d])&&e.axes){
b=e.axes[ig.GAMEPADINPUT.AXIS_LEFT_JOYSTICK_X];
var c=e.axes[ig.GAMEPADINPUT.AXIS_LEFT_JOYSTICK_Y],f=e.axes[ig.GAMEPADINPUT.AXIS_RIGHT_JOYSTICK_X],e=e.axes[ig.GAMEPADINPUT.AXIS_RIGHT_JOYSTICK_Y];
this.leftStick.x+=isNaN(b)?0:b;
this.leftStick.y+=isNaN(c)?0:c;
this.rightStick.x+=isNaN(f)?0:f;
this.rightStick.y+=
isNaN(e)?0:e
}0<this.list.length&&(this.leftStick.x=this.clamp(this.leftStick.x,-1,1),this.leftStick.y=this.clamp(this.leftStick.y,-1,1),this.rightStick.x=this.clamp(this.rightStick.x,-1,1),this.rightStick.y=this.clamp(this.rightStick.y,-1,1))
}
}
})
});
ig.baked=!0;

ig.module("plugins.io.gamepad").requires("plugins.io.gamepad-input").defines(function(){
Gamepad=ig.Class.extend({
bindings:{
padJump:[ig.PADKEY.BUTTON_0]
},init:function(){
ig.gamepadInput.start();
for(var b in this.bindings)for(var c=0;
c<this.bindings[b].length;
c++)ig.gamepadInput.bind(this.bindings[b][c],b)
},press:function(){

},held:function(){

},release:function(){

}
})
});
ig.baked=!0;

ig.module("plugins.io.multitouch").defines(function(){
Multitouch=ig.Class.extend({
init:function(){
ig.multitouchInput.start()
},getTouchesPos:function(){
if(ig.ua.mobile){
if(0<ig.multitouchInput.touches.length){
for(var b=[],c=0;
c<ig.multitouchInput.touches.length;
c++){
var d=ig.multitouchInput.touches[c];
b.push({
x:d.x,y:d.y
})
}return b
}return null
}
}
})
});
ig.baked=!0;

ig.module("plugins.io.multitouch-input").defines(function(){
ig.MultitouchInput=ig.Class.extend({
isStart:!1,touches:[],multitouchCapable:!1,lastEventUp:null,start:function(){
this.isStart||(this.isStart=!0,navigator.maxTouchPoints&&1<navigator.maxTouchPoints&&(this.multitouchCapable=!0),ig.ua.touchDevice&&(window.navigator.msPointerEnabled&&(ig.system.canvas.addEventListener("MSPointerDown",this.touchdown.bind(this),!1),ig.system.canvas.addEventListener("MSPointerUp",this.touchup.bind(this),!1),ig.system.canvas.addEventListener("MSPointerMove",
this.touchmove.bind(this),!1),ig.system.canvas.style.msContentZooming="none",ig.system.canvas.style.msTouchAction="none"),ig.system.canvas.addEventListener("touchstart",this.touchdown.bind(this),!1),ig.system.canvas.addEventListener("touchend",this.touchup.bind(this),!1),ig.system.canvas.addEventListener("touchmove",this.touchmove.bind(this),!1)))
},touchmove:function(b){
if(ig.ua.touchDevice){
var c=parseInt(ig.system.canvas.offsetWidth)||ig.system.realWidth,d=parseInt(ig.system.canvas.offsetHeight)||
ig.system.realHeight,c=ig.system.scale*(c/ig.system.realWidth),d=ig.system.scale*(d/ig.system.realHeight);
if(b.touches){
for(;
0<this.touches.length;
)this.touches.pop();
!this.multitouchCapable&&1<b.touches.length&&(this.multitouchCapable=!0);
var e={
left:0,top:0
};
ig.system.canvas.getBoundingClientRect&&(e=ig.system.canvas.getBoundingClientRect());
for(var f=0;
f<b.touches.length;
f++){
var j=b.touches[f];
j&&this.touches.push({
x:(j.clientX-e.left)/c,y:(j.clientY-e.top)/d
})
}
}else this.windowMove(b)
}
},touchdown:function(b){
var c=
parseInt(ig.system.canvas.offsetWidth)||ig.system.realWidth,d=parseInt(ig.system.canvas.offsetHeight)||ig.system.realHeight,c=ig.system.scale*(c/ig.system.realWidth),d=ig.system.scale*(d/ig.system.realHeight);
if(window.navigator.msPointerEnabled)this.windowKeyDown(b);
else if(ig.ua.touchDevice&&b.touches){
for(;
0<this.touches.length;
)this.touches.pop();
!this.multitouchCapable&&1<b.touches.length&&(this.multitouchCapable=!0);
var e={
left:0,top:0
};
ig.system.canvas.getBoundingClientRect&&(e=ig.system.canvas.getBoundingClientRect());

for(var f=0;
f<b.touches.length;
f++){
var j=b.touches[f];
j&&this.touches.push({
x:(j.clientX-e.left)/c,y:(j.clientY-e.top)/d
})
}
}
},touchup:function(b){
var c=parseInt(ig.system.canvas.offsetWidth)||ig.system.realWidth;
parseInt(ig.system.canvas.offsetHeight);
c=ig.system.scale*(c/ig.system.realWidth);
if(window.navigator.msPointerEnabled)this.windowKeyUp(b);
else{
this.lastEventUp=b;
var d={
left:0,top:0
};
ig.system.canvas.getBoundingClientRect&&(d=ig.system.canvas.getBoundingClientRect());
if(ig.ua.touchDevice){
b=
(b.changedTouches[0].clientX-d.left)/c;
for(c=0;
c<this.touches.length;
c++)this.touches[c].x>=b-40&&this.touches[c].x<=b+40&&this.touches.splice(c,1)
}
}
},windowKeyDown:function(b){
var c=parseInt(ig.system.canvas.offsetWidth)||ig.system.realWidth,d=parseInt(ig.system.canvas.offsetHeight)||ig.system.realHeight,c=ig.system.scale*(c/ig.system.realWidth),d=ig.system.scale*(d/ig.system.realHeight);
if(window.navigator.msPointerEnabled){
var e={
left:0,top:0
};
ig.system.canvas.getBoundingClientRect&&(e=ig.system.canvas.getBoundingClientRect());

b=b.changedTouches?b.changedTouches:[b];
for(var f=0;
f<b.length;
++f){
for(var j=b[f],p="undefined"!=typeof j.identifier?j.identifier:"undefined"!=typeof j.pointerId?j.pointerId:1,n=(j.clientX-e.left)/c,j=(j.clientY-e.top)/d,g=0;
g<this.touches.length;
++g)this.touches[g].identifier==p&&this.touches.splice(g,1);
this.touches.push({
x:n,y:j,identifier:p
})
}for(c=0;
c<this.touches.length;
c++);

}
},windowKeyUp:function(b){
b="undefined"!=typeof b.identifier?b.identifier:"undefined"!=typeof b.pointerId?b.pointerId:
1;
for(var c=0;
c<this.touches.length;
++c)this.touches[c].identifier==b&&this.touches.splice(c,1);
for(;
0<this.touches.length;
)this.touches.pop()
},windowMove:function(b){
var c=parseInt(ig.system.canvas.offsetWidth)||ig.system.realWidth,d=parseInt(ig.system.canvas.offsetHeight)||ig.system.realHeight,c=ig.system.scale*(c/ig.system.realWidth),d=ig.system.scale*(d/ig.system.realHeight),e={
left:0,top:0
};
ig.system.canvas.getBoundingClientRect&&(e=ig.system.canvas.getBoundingClientRect());
if(window.navigator.msPointerEnabled)for(var f=
"undefined"!=typeof b.identifier?b.identifier:"undefined"!=typeof b.pointerId?b.pointerId:1,j=0;
j<this.touches.length;
++j)if(this.touches[j].identifier==f){
var p=(b.clientY-e.top)/d;
this.touches[j].x=(b.clientX-e.left)/c;
this.touches[j].y=p
}
}
})
});
ig.baked=!0;

ig.module("plugins.io.io-manager").requires("plugins.io.storage","plugins.io.mouse","plugins.io.keyboard","plugins.io.gamepad","plugins.io.multitouch","plugins.io.multitouch-input","plugins.io.gamepad-input").defines(function(){
IoManager=ig.Class.extend({
storage:null,localStorageSupport:!1,gamekey:"TeamKaboom",mouse:null,keyboard:null,multitouch:null,gamepad:null,init:function(){
ig.multitouchInput=new ig.MultitouchInput;
ig.gamepadInput=new ig.GamepadInput;
this.unbindAll();
this.initStorage();
this.initMouse();

this.initKeyboard()
},unbindAll:function(){
ig.input.unbindAll();
ig.gamepadInput.unbindAll()
},initStorage:function(){
this._supportsLocalStorage()&&(this.storage=new ig.Storage)
},initMouse:function(){
this.mouse=new Mouse
},initKeyboard:function(){
this.keyboard=new Keyboard
},initMultitouch:function(){
this.multitouch=new Multitouch
},initGamepad:function(){
this.gamepad=new Gamepad
},press:function(b){
return ig.input.pressed(b)||this.gamepad.press(b)?!0:!1
},held:function(b){
return ig.input.state(b)||this.gamepad.state(b)?
!0:!1
},release:function(b){
return ig.input.released(b)||this.gamepad.released(b)?!0:!1
},getClickPos:function(){
return this.mouse.getPos()
},getTouchesPos:function(){
return this.multitouch.getTouchesPos()
},checkOverlap:function(b,c,d,e,f){
return b.x>c+e||b.x<c||b.y>d+f||b.y<d?!1:!0
},_supportsLocalStorage:function(){
try{
return localStorage.setItem("test","test"),localStorage.removeItem("test"),this.localStorageSupport="localStorage"in window&&null!==window.localStorage
}catch(b){
return this.localStorageSupport
}
},
storageIsSet:function(b){
return!this.localStorageSupport?null:this.storage.isSet(b)
},storageGet:function(b){
return!this.localStorageSupport?null:this.storage.get(b)
},storageSet:function(b,c){
if(!this.localStorageSupport)return null;
this.storage.set(b,c)
},assert:function(b,c,d){
if(c!==d)throw"actualValue:"+c+" not equal to testValue:"+d+" at "+b;

}
})
});
ig.baked=!0;

ig.module("plugins.splash-loader").requires("impact.loader","impact.animation").defines(function(){
ig.SplashLoader=ig.Loader.extend({
splash:new ig.Image("media/graphics/game/loading/loading-bg.png"),loadingbar0:new ig.Image("media/graphics/game/loading/loadingbar0.png"),loadingbar1:new ig.Image("media/graphics/game/loading/loadingbar1.png"),init:function(b,c){
this.parent(b,c);
this.bar0={

};
this.bar0.w=266;
this.bar0.h=30;
this.bar0.x=(ig.system.width-this.bar0.w)/2;
this.bar0.y=380;
this.bar1={

};
this.bar1.w=
258;
this.bar1.h=18;
this.bar1.x=(ig.system.width-this.bar1.w)/2;
this.bar1.y=this.bar0.y+4;
ig.apiHandler.run("MJSPreroll")
},end:function(){
this.parent();
if(ig.ua.mobile){
var b=ig.domHandler.getElementById("#play");
ig.domHandler.show(b)
}setTimeout(function(){
ig.system.setGame(MyGame)
},500)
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
0.96<=this._drawStatus&&(this._drawStatus=1);
ig.system.context.fillStyle="#000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
this.splash.draw(0,0);
this.loadingbar0.draw(this.bar0.x,this.bar0.y);
ig.system.context.drawImage(this.loadingbar1.data,
0,0,this.bar1.w*this._drawStatus,this.bar1.h,this.bar1.x,this.bar1.y,this.bar1.w*this._drawStatus,this.bar1.h);
ig.system.context.fillStyle="#644D66";
ig.system.context.textAlign="center";
ig.system.context.font="20pt font1";
ig.system.context.fillText(_STRINGS.Splash.Loading,ig.system.width/2,this.bar0.y-10)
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
ig.Tween=function(b,c,d,e){
var f={

},j={

},p={

},n=0,g=!1,x=!1,u=!1;
this.duration=d;
this.paused=
this.complete=!1;
this.easing=ig.Tween.Easing.Linear.EaseNone;
this.onComplete=!1;
this.loop=this.delay=0;
this.loopCount=-1;
ig.merge(this,e);
this.loopNum=this.loopCount;
this.chain=function(b){
u=b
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
n=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
x=!0;
g=new ig.Timer;
for(var d in c)this.initEnd(d,c,j);
for(d in j)this.initStart(d,j,b,f),this.initDelta(d,p,b,j)
};
this.initDelta=function(b,c,d,e){
if("object"!==typeof e[b])c[b]=e[b]-d[b];
else for(subprop in e[b])c[b]||(c[b]={

}),this.initDelta(subprop,c[b],d[b],e[b])
};
this.propUpdate=function(b,c,d,e,f){
if("object"!==typeof d[b])c[b]="undefined"!=typeof d[b]?
d[b]+e[b]*f:c[b];
else for(subprop in d[b])this.propUpdate(subprop,c[b],d[b],e[b],f)
};
this.propSet=function(b,c,d){
if("object"!==typeof c[b])d[b]=c[b];
else for(subprop in c[b])d[b]||(d[b]={

}),this.propSet(subprop,c[b],d[b])
};
this.update=function(){
if(!x)return!1;
if(this.delay){
if(g.delta()<this.delay)return;
this.delay=0;
g.reset()
}if(this.paused||this.complete)return!1;
var c=(g.delta()+n)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in p)this.propUpdate(property,b,f,p,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
u&&u.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in f)this.propSet(property,f,b);
n=0;
g.reset();
-1!=this.loopNum&&this.loopNum--
}else if(this.loop==ig.Tween.Loop.Reverse){
c={

};
d={

};
ig.merge(c,j);
ig.merge(d,f);
ig.merge(f,c);
ig.merge(j,d);
for(property in j)this.initDelta(property,p,b,j);
n=0;
g.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
n+=g.delta()
};
this.resume=function(){
this.paused=
!1;
g.reset()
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
var c,d=0.1,e=0.4;
if(0==b)return 0;
if(1==b)return 1;
e||(e=0.3);
!d||1>d?(d=1,c=e/4):c=e/(2*Math.PI)*Math.asin(1/d);
return-(d*Math.pow(2,10*(b-=1))*Math.sin(2*(b-c)*Math.PI/e))
};
ig.Tween.Easing.Elastic.EaseOut=function(b){
var c,d=0.1,e=0.4;
if(0==b)return 0;
if(1==b)return 1;
e||(e=0.3);
!d||1>d?(d=1,c=e/4):c=e/(2*Math.PI)*Math.asin(1/d);
return d*Math.pow(2,-10*b)*Math.sin(2*(b-c)*Math.PI/e)+1
};
ig.Tween.Easing.Elastic.EaseInOut=function(b){
var c,d=0.1,e=0.4;
if(0==b)return 0;
if(1==b)return 1;

e||(e=0.3);
!d||1>d?(d=1,c=e/4):c=e/(2*Math.PI)*Math.asin(1/d);
return 1>(b*=2)?-0.5*d*Math.pow(2,10*(b-=1))*Math.sin(2*(b-c)*Math.PI/e):0.5*d*Math.pow(2,-10*(b-=1))*Math.sin(2*(b-c)*Math.PI/e)+1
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

ig.module("plugins.director").requires("impact.impact").defines(function(){
ig.Director=ig.Class.extend({
init:function(b,c){
this.game=b;
this.levels=[];
this.currentLevel=0;
this.append(c)
},loadLevel:function(b){
for(var c in ig.sizeHandler.dynamicClickableEntityDivs){
var d=ig.domHandler.getElementById("#"+c);
ig.domHandler.hide(d)
}this.currentLevel=b;
this.game.loadLevel(this.levels[b]);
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
var Box2D={
SCALE:0.1
};

(function(b,c){
function d(){

}!(Object.prototype.defineProperty instanceof Function)&&Object.prototype.__defineGetter__ instanceof Function&&Object.prototype.__defineSetter__ instanceof Function&&(Object.defineProperty=function(b,c,d){
d.get instanceof Function&&b.__defineGetter__(c,d.get);
d.set instanceof Function&&b.__defineSetter__(c,d.set)
});
b.inherit=function(b,c){
d.prototype=c.prototype;
b.prototype=new d;
b.prototype.constructor=b
};
b.generateCallback=function(b,c){
return function(){
c.apply(b,arguments)
}
};

b.NVector=function(b){
b===c&&(b=0);
for(var d=Array(b||0),j=0;
j<b;
++j)d[j]=0;
return d
};
b.is=function(b,d){
return null===b?!1:d instanceof Function&&b instanceof d||b.constructor.__implements!=c&&b.constructor.__implements[d]?!0:!1
};
b.parseUInt=function(b){
return Math.abs(parseInt(b))
}
})(Box2D);
var Vector=Array,Vector_a2j_Number=Box2D.NVector;
"undefined"===typeof Box2D&&(Box2D={

});
"undefined"===typeof Box2D.Collision&&(Box2D.Collision={

});

"undefined"===typeof Box2D.Collision.Shapes&&(Box2D.Collision.Shapes={

});
"undefined"===typeof Box2D.Common&&(Box2D.Common={

});
"undefined"===typeof Box2D.Common.Math&&(Box2D.Common.Math={

});
"undefined"===typeof Box2D.Dynamics&&(Box2D.Dynamics={

});
"undefined"===typeof Box2D.Dynamics.Contacts&&(Box2D.Dynamics.Contacts={

});
"undefined"===typeof Box2D.Dynamics.Controllers&&(Box2D.Dynamics.Controllers={

});
"undefined"===typeof Box2D.Dynamics.Joints&&(Box2D.Dynamics.Joints={

});

(function(){
function b(){
b.b2AABB.apply(this,arguments)
}function c(){
c.b2Bound.apply(this,arguments)
}function d(){
d.b2BoundValues.apply(this,arguments);
this.constructor===d&&this.b2BoundValues.apply(this,arguments)
}function e(){
e.b2Collision.apply(this,arguments)
}function f(){
f.b2ContactID.apply(this,arguments);
this.constructor===f&&this.b2ContactID.apply(this,arguments)
}function j(){
j.b2ContactPoint.apply(this,arguments)
}function p(){
p.b2Distance.apply(this,arguments)
}function n(){
n.b2DistanceInput.apply(this,
arguments)
}function g(){
g.b2DistanceOutput.apply(this,arguments)
}function x(){
x.b2DistanceProxy.apply(this,arguments)
}function u(){
u.b2DynamicTree.apply(this,arguments);
this.constructor===u&&this.b2DynamicTree.apply(this,arguments)
}function y(){
y.b2DynamicTreeBroadPhase.apply(this,arguments)
}function z(){
z.b2DynamicTreeNode.apply(this,arguments)
}function A(){
A.b2DynamicTreePair.apply(this,arguments)
}function F(){
F.b2Manifold.apply(this,arguments);
this.constructor===F&&this.b2Manifold.apply(this,arguments)
}
function G(){
G.b2ManifoldPoint.apply(this,arguments);
this.constructor===G&&this.b2ManifoldPoint.apply(this,arguments)
}function t(){
t.b2Point.apply(this,arguments)
}function J(){
J.b2RayCastInput.apply(this,arguments);
this.constructor===J&&this.b2RayCastInput.apply(this,arguments)
}function C(){
C.b2RayCastOutput.apply(this,arguments)
}function O(){
O.b2Segment.apply(this,arguments)
}function K(){
K.b2SeparationFunction.apply(this,arguments)
}function P(){
P.b2Simplex.apply(this,arguments);
this.constructor===
P&&this.b2Simplex.apply(this,arguments)
}function I(){
I.b2SimplexCache.apply(this,arguments)
}function V(){
V.b2SimplexVertex.apply(this,arguments)
}function N(){
N.b2TimeOfImpact.apply(this,arguments)
}function Q(){
Q.b2TOIInput.apply(this,arguments)
}function X(){
X.b2WorldManifold.apply(this,arguments);
this.constructor===X&&this.b2WorldManifold.apply(this,arguments)
}function S(){
S.ClipVertex.apply(this,arguments)
}function s(){
s.Features.apply(this,arguments)
}function v(){
v.b2CircleShape.apply(this,arguments);

this.constructor===v&&this.b2CircleShape.apply(this,arguments)
}function E(){
E.b2EdgeChainDef.apply(this,arguments);
this.constructor===E&&this.b2EdgeChainDef.apply(this,arguments)
}function B(){
B.b2EdgeShape.apply(this,arguments);
this.constructor===B&&this.b2EdgeShape.apply(this,arguments)
}function L(){
L.b2MassData.apply(this,arguments)
}function H(){
H.b2PolygonShape.apply(this,arguments);
this.constructor===H&&this.b2PolygonShape.apply(this,arguments)
}function T(){
T.b2Shape.apply(this,arguments);
this.constructor===
T&&this.b2Shape.apply(this,arguments)
}function l(){
l.b2Color.apply(this,arguments);
this.constructor===l&&this.b2Color.apply(this,arguments)
}function q(){
q.b2Settings.apply(this,arguments)
}function M(){
M.b2Mat22.apply(this,arguments);
this.constructor===M&&this.b2Mat22.apply(this,arguments)
}function r(){
r.b2Mat33.apply(this,arguments);
this.constructor===r&&this.b2Mat33.apply(this,arguments)
}function D(){
D.b2Math.apply(this,arguments)
}function Y(){
Y.b2Sweep.apply(this,arguments)
}function fa(){
fa.b2Transform.apply(this,
arguments);
this.constructor===fa&&this.b2Transform.apply(this,arguments)
}function ga(){
ga.b2Vec2.apply(this,arguments);
this.constructor===ga&&this.b2Vec2.apply(this,arguments)
}function Z(){
Z.b2Vec3.apply(this,arguments);
this.constructor===Z&&this.b2Vec3.apply(this,arguments)
}function m(){
m.b2Body.apply(this,arguments);
this.constructor===m&&this.b2Body.apply(this,arguments)
}function ka(){
ka.b2BodyDef.apply(this,arguments);
this.constructor===ka&&this.b2BodyDef.apply(this,arguments)
}function Ka(){
Ka.b2ContactFilter.apply(this,
arguments)
}function pa(){
pa.b2ContactImpulse.apply(this,arguments)
}function yb(){
yb.b2ContactListener.apply(this,arguments)
}function ab(){
ab.b2ContactManager.apply(this,arguments);
this.constructor===ab&&this.b2ContactManager.apply(this,arguments)
}function La(){
La.b2DebugDraw.apply(this,arguments);
this.constructor===La&&this.b2DebugDraw.apply(this,arguments)
}function zb(){
zb.b2DestructionListener.apply(this,arguments)
}function Ab(){
Ab.b2FilterData.apply(this,arguments)
}function bb(){
bb.b2Fixture.apply(this,
arguments);
this.constructor===bb&&this.b2Fixture.apply(this,arguments)
}function cb(){
cb.b2FixtureDef.apply(this,arguments);
this.constructor===cb&&this.b2FixtureDef.apply(this,arguments)
}function db(){
db.b2Island.apply(this,arguments);
this.constructor===db&&this.b2Island.apply(this,arguments)
}function Bb(){
Bb.b2TimeStep.apply(this,arguments)
}function eb(){
eb.b2World.apply(this,arguments);
this.constructor===eb&&this.b2World.apply(this,arguments)
}function Ba(){
Ba.b2CircleContact.apply(this,arguments)
}
function Ma(){
Ma.b2Contact.apply(this,arguments);
this.constructor===Ma&&this.b2Contact.apply(this,arguments)
}function Na(){
Na.b2ContactConstraint.apply(this,arguments);
this.constructor===Na&&this.b2ContactConstraint.apply(this,arguments)
}function Cb(){
Cb.b2ContactConstraintPoint.apply(this,arguments)
}function Oa(){
Oa.b2ContactEdge.apply(this,arguments)
}function ba(){
ba.b2ContactFactory.apply(this,arguments);
this.constructor===ba&&this.b2ContactFactory.apply(this,arguments)
}function Ca(){
Ca.b2ContactRegister.apply(this,
arguments)
}function qa(){
qa.b2ContactResult.apply(this,arguments)
}function va(){
va.b2ContactSolver.apply(this,arguments);
this.constructor===va&&this.b2ContactSolver.apply(this,arguments)
}function Da(){
Da.b2EdgeAndCircleContact.apply(this,arguments)
}function da(){
da.b2NullContact.apply(this,arguments);
this.constructor===da&&this.b2NullContact.apply(this,arguments)
}function ra(){
ra.b2PolyAndCircleContact.apply(this,arguments)
}function Ea(){
Ea.b2PolyAndEdgeContact.apply(this,arguments)
}function Pa(){
Pa.b2PolygonContact.apply(this,
arguments)
}function ta(){
ta.b2PositionSolverManifold.apply(this,arguments);
this.constructor===ta&&this.b2PositionSolverManifold.apply(this,arguments)
}function fb(){
fb.b2BuoyancyController.apply(this,arguments)
}function W(){
W.b2ConstantAccelController.apply(this,arguments)
}function Qb(){
Qb.b2ConstantForceController.apply(this,arguments)
}function ub(){
ub.b2Controller.apply(this,arguments)
}function tb(){
tb.b2ControllerEdge.apply(this,arguments)
}function la(){
la.b2GravityController.apply(this,arguments)
}
function gb(){
gb.b2TensorDampingController.apply(this,arguments)
}function Qa(){
Qa.b2DistanceJoint.apply(this,arguments);
this.constructor===Qa&&this.b2DistanceJoint.apply(this,arguments)
}function Ra(){
Ra.b2DistanceJointDef.apply(this,arguments);
this.constructor===Ra&&this.b2DistanceJointDef.apply(this,arguments)
}function hb(){
hb.b2FrictionJoint.apply(this,arguments);
this.constructor===hb&&this.b2FrictionJoint.apply(this,arguments)
}function ib(){
ib.b2FrictionJointDef.apply(this,arguments);
this.constructor===
ib&&this.b2FrictionJointDef.apply(this,arguments)
}function jb(){
jb.b2GearJoint.apply(this,arguments);
this.constructor===jb&&this.b2GearJoint.apply(this,arguments)
}function kb(){
kb.b2GearJointDef.apply(this,arguments);
this.constructor===kb&&this.b2GearJointDef.apply(this,arguments)
}function lb(){
lb.b2Jacobian.apply(this,arguments)
}function Sa(){
Sa.b2Joint.apply(this,arguments);
this.constructor===Sa&&this.b2Joint.apply(this,arguments)
}function Fa(){
Fa.b2JointDef.apply(this,arguments);
this.constructor===
Fa&&this.b2JointDef.apply(this,arguments)
}function mb(){
mb.b2JointEdge.apply(this,arguments)
}function nb(){
nb.b2LineJoint.apply(this,arguments);
this.constructor===nb&&this.b2LineJoint.apply(this,arguments)
}function ob(){
ob.b2LineJointDef.apply(this,arguments);
this.constructor===ob&&this.b2LineJointDef.apply(this,arguments)
}function pb(){
pb.b2MouseJoint.apply(this,arguments);
this.constructor===pb&&this.b2MouseJoint.apply(this,arguments)
}function Ta(){
Ta.b2MouseJointDef.apply(this,arguments);
this.constructor===
Ta&&this.b2MouseJointDef.apply(this,arguments)
}function Ua(){
Ua.b2PrismaticJoint.apply(this,arguments);
this.constructor===Ua&&this.b2PrismaticJoint.apply(this,arguments)
}function qb(){
qb.b2PrismaticJointDef.apply(this,arguments);
this.constructor===qb&&this.b2PrismaticJointDef.apply(this,arguments)
}function U(){
U.b2PulleyJoint.apply(this,arguments);
this.constructor===U&&this.b2PulleyJoint.apply(this,arguments)
}function ua(){
ua.b2PulleyJointDef.apply(this,arguments);
this.constructor===ua&&this.b2PulleyJointDef.apply(this,
arguments)
}function Xa(){
Xa.b2RevoluteJoint.apply(this,arguments);
this.constructor===Xa&&this.b2RevoluteJoint.apply(this,arguments)
}function oa(){
oa.b2RevoluteJointDef.apply(this,arguments);
this.constructor===oa&&this.b2RevoluteJointDef.apply(this,arguments)
}function wa(){
wa.b2WeldJoint.apply(this,arguments);
this.constructor===wa&&this.b2WeldJoint.apply(this,arguments)
}function xa(){
xa.b2WeldJointDef.apply(this,arguments);
this.constructor===xa&&this.b2WeldJointDef.apply(this,arguments)
}Box2D.Collision.IBroadPhase=
"Box2D.Collision.IBroadPhase";
Box2D.Collision.b2AABB=b;
Box2D.Collision.b2Bound=c;
Box2D.Collision.b2BoundValues=d;
Box2D.Collision.b2Collision=e;
Box2D.Collision.b2ContactID=f;
Box2D.Collision.b2ContactPoint=j;
Box2D.Collision.b2Distance=p;
Box2D.Collision.b2DistanceInput=n;
Box2D.Collision.b2DistanceOutput=g;
Box2D.Collision.b2DistanceProxy=x;
Box2D.Collision.b2DynamicTree=u;
Box2D.Collision.b2DynamicTreeBroadPhase=y;
Box2D.Collision.b2DynamicTreeNode=z;
Box2D.Collision.b2DynamicTreePair=A;
Box2D.Collision.b2Manifold=
F;
Box2D.Collision.b2ManifoldPoint=G;
Box2D.Collision.b2Point=t;
Box2D.Collision.b2RayCastInput=J;
Box2D.Collision.b2RayCastOutput=C;
Box2D.Collision.b2Segment=O;
Box2D.Collision.b2SeparationFunction=K;
Box2D.Collision.b2Simplex=P;
Box2D.Collision.b2SimplexCache=I;
Box2D.Collision.b2SimplexVertex=V;
Box2D.Collision.b2TimeOfImpact=N;
Box2D.Collision.b2TOIInput=Q;
Box2D.Collision.b2WorldManifold=X;
Box2D.Collision.ClipVertex=S;
Box2D.Collision.Features=s;
Box2D.Collision.Shapes.b2CircleShape=v;
Box2D.Collision.Shapes.b2EdgeChainDef=
E;
Box2D.Collision.Shapes.b2EdgeShape=B;
Box2D.Collision.Shapes.b2MassData=L;
Box2D.Collision.Shapes.b2PolygonShape=H;
Box2D.Collision.Shapes.b2Shape=T;
Box2D.Common.b2internal="Box2D.Common.b2internal";
Box2D.Common.b2Color=l;
Box2D.Common.b2Settings=q;
Box2D.Common.Math.b2Mat22=M;
Box2D.Common.Math.b2Mat33=r;
Box2D.Common.Math.b2Math=D;
Box2D.Common.Math.b2Sweep=Y;
Box2D.Common.Math.b2Transform=fa;
Box2D.Common.Math.b2Vec2=ga;
Box2D.Common.Math.b2Vec3=Z;
Box2D.Dynamics.b2Body=m;
Box2D.Dynamics.b2BodyDef=ka;
Box2D.Dynamics.b2ContactFilter=
Ka;
Box2D.Dynamics.b2ContactImpulse=pa;
Box2D.Dynamics.b2ContactListener=yb;
Box2D.Dynamics.b2ContactManager=ab;
Box2D.Dynamics.b2DebugDraw=La;
Box2D.Dynamics.b2DestructionListener=zb;
Box2D.Dynamics.b2FilterData=Ab;
Box2D.Dynamics.b2Fixture=bb;
Box2D.Dynamics.b2FixtureDef=cb;
Box2D.Dynamics.b2Island=db;
Box2D.Dynamics.b2TimeStep=Bb;
Box2D.Dynamics.b2World=eb;
Box2D.Dynamics.Contacts.b2CircleContact=Ba;
Box2D.Dynamics.Contacts.b2Contact=Ma;
Box2D.Dynamics.Contacts.b2ContactConstraint=Na;
Box2D.Dynamics.Contacts.b2ContactConstraintPoint=
Cb;
Box2D.Dynamics.Contacts.b2ContactEdge=Oa;
Box2D.Dynamics.Contacts.b2ContactFactory=ba;
Box2D.Dynamics.Contacts.b2ContactRegister=Ca;
Box2D.Dynamics.Contacts.b2ContactResult=qa;
Box2D.Dynamics.Contacts.b2ContactSolver=va;
Box2D.Dynamics.Contacts.b2EdgeAndCircleContact=Da;
Box2D.Dynamics.Contacts.b2NullContact=da;
Box2D.Dynamics.Contacts.b2PolyAndCircleContact=ra;
Box2D.Dynamics.Contacts.b2PolyAndEdgeContact=Ea;
Box2D.Dynamics.Contacts.b2PolygonContact=Pa;
Box2D.Dynamics.Contacts.b2PositionSolverManifold=
ta;
Box2D.Dynamics.Controllers.b2BuoyancyController=fb;
Box2D.Dynamics.Controllers.b2ConstantAccelController=W;
Box2D.Dynamics.Controllers.b2ConstantForceController=Qb;
Box2D.Dynamics.Controllers.b2Controller=ub;
Box2D.Dynamics.Controllers.b2ControllerEdge=tb;
Box2D.Dynamics.Controllers.b2GravityController=la;
Box2D.Dynamics.Controllers.b2TensorDampingController=gb;
Box2D.Dynamics.Joints.b2DistanceJoint=Qa;
Box2D.Dynamics.Joints.b2DistanceJointDef=Ra;
Box2D.Dynamics.Joints.b2FrictionJoint=hb;
Box2D.Dynamics.Joints.b2FrictionJointDef=
ib;
Box2D.Dynamics.Joints.b2GearJoint=jb;
Box2D.Dynamics.Joints.b2GearJointDef=kb;
Box2D.Dynamics.Joints.b2Jacobian=lb;
Box2D.Dynamics.Joints.b2Joint=Sa;
Box2D.Dynamics.Joints.b2JointDef=Fa;
Box2D.Dynamics.Joints.b2JointEdge=mb;
Box2D.Dynamics.Joints.b2LineJoint=nb;
Box2D.Dynamics.Joints.b2LineJointDef=ob;
Box2D.Dynamics.Joints.b2MouseJoint=pb;
Box2D.Dynamics.Joints.b2MouseJointDef=Ta;
Box2D.Dynamics.Joints.b2PrismaticJoint=Ua;
Box2D.Dynamics.Joints.b2PrismaticJointDef=qb;
Box2D.Dynamics.Joints.b2PulleyJoint=
U;
Box2D.Dynamics.Joints.b2PulleyJointDef=ua;
Box2D.Dynamics.Joints.b2RevoluteJoint=Xa;
Box2D.Dynamics.Joints.b2RevoluteJointDef=oa;
Box2D.Dynamics.Joints.b2WeldJoint=wa;
Box2D.Dynamics.Joints.b2WeldJointDef=xa
})();
Box2D.postDefs=[];

(function(){
var b=Box2D.Collision.Shapes.b2CircleShape,c=Box2D.Collision.Shapes.b2PolygonShape,d=Box2D.Collision.Shapes.b2Shape,e=Box2D.Common.b2Settings,f=Box2D.Common.Math.b2Math,j=Box2D.Common.Math.b2Sweep,p=Box2D.Common.Math.b2Transform,n=Box2D.Common.Math.b2Vec2,g=Box2D.Collision.b2AABB,x=Box2D.Collision.b2Bound,u=Box2D.Collision.b2BoundValues,y=Box2D.Collision.b2Collision,z=Box2D.Collision.b2ContactID,A=Box2D.Collision.b2ContactPoint,F=Box2D.Collision.b2Distance,G=Box2D.Collision.b2DistanceInput,
t=Box2D.Collision.b2DistanceOutput,J=Box2D.Collision.b2DistanceProxy,C=Box2D.Collision.b2DynamicTree,O=Box2D.Collision.b2DynamicTreeBroadPhase,K=Box2D.Collision.b2DynamicTreeNode,P=Box2D.Collision.b2DynamicTreePair,I=Box2D.Collision.b2Manifold,V=Box2D.Collision.b2ManifoldPoint,N=Box2D.Collision.b2Point,Q=Box2D.Collision.b2RayCastInput,X=Box2D.Collision.b2RayCastOutput,S=Box2D.Collision.b2Segment,s=Box2D.Collision.b2SeparationFunction,v=Box2D.Collision.b2Simplex,E=Box2D.Collision.b2SimplexCache,B=
Box2D.Collision.b2SimplexVertex,L=Box2D.Collision.b2TimeOfImpact,H=Box2D.Collision.b2TOIInput,T=Box2D.Collision.b2WorldManifold,l=Box2D.Collision.ClipVertex,q=Box2D.Collision.Features,M=Box2D.Collision.IBroadPhase;
g.b2AABB=function(){
this.lowerBound=new n;
this.upperBound=new n
};
g.prototype.IsValid=function(){
var b=this.upperBound.y-this.lowerBound.y;
return 0<=this.upperBound.x-this.lowerBound.x&&0<=b&&this.lowerBound.IsValid()&&this.upperBound.IsValid()
};
g.prototype.GetCenter=function(){
return new n((this.lowerBound.x+
this.upperBound.x)/2,(this.lowerBound.y+this.upperBound.y)/2)
};
g.prototype.GetExtents=function(){
return new n((this.upperBound.x-this.lowerBound.x)/2,(this.upperBound.y-this.lowerBound.y)/2)
};
g.prototype.Contains=function(b){
return this.lowerBound.x<=b.lowerBound.x&&this.lowerBound.y<=b.lowerBound.y&&b.upperBound.x<=this.upperBound.x&&b.upperBound.y<=this.upperBound.y
};
g.prototype.RayCast=function(b,c){
var d=-Number.MAX_VALUE,l=Number.MAX_VALUE,e=c.p1.x,f=c.p1.y,m=c.p2.x-c.p1.x,q=c.p2.y-c.p1.y,g=
Math.abs(q),s=b.normal,j=0,n=0,v=0;
if(Math.abs(m)<Number.MIN_VALUE){
if(e<this.lowerBound.x||this.upperBound.x<e)return!1
}else if(j=1/m,n=(this.lowerBound.x-e)*j,j*=this.upperBound.x-e,v=-1,n>j&&(v=n,n=j,j=v,v=1),n>d&&(s.x=v,s.y=0,d=n),l=Math.min(l,j),d>l)return!1;
if(g<Number.MIN_VALUE){
if(f<this.lowerBound.y||this.upperBound.y<f)return!1
}else if(j=1/q,n=(this.lowerBound.y-f)*j,j*=this.upperBound.y-f,v=-1,n>j&&(v=n,n=j,j=v,v=1),n>d&&(s.y=v,s.x=0,d=n),l=Math.min(l,j),d>l)return!1;
b.fraction=d;
return!0
};

g.prototype.TestOverlap=function(b){
var c=b.lowerBound.y-this.upperBound.y,d=this.lowerBound.y-b.upperBound.y;
return 0<b.lowerBound.x-this.upperBound.x||0<c||0<this.lowerBound.x-b.upperBound.x||0<d?!1:!0
};
g.Combine=function(b,c){
var d=new g;
d.Combine(b,c);
return d
};
g.prototype.Combine=function(b,c){
this.lowerBound.x=Math.min(b.lowerBound.x,c.lowerBound.x);
this.lowerBound.y=Math.min(b.lowerBound.y,c.lowerBound.y);
this.upperBound.x=Math.max(b.upperBound.x,c.upperBound.x);
this.upperBound.y=Math.max(b.upperBound.y,
c.upperBound.y)
};
x.b2Bound=function(){

};
x.prototype.IsLower=function(){
return 0==(this.value&1)
};
x.prototype.IsUpper=function(){
return 1==(this.value&1)
};
x.prototype.Swap=function(b){
var c=this.value,d=this.proxy,l=this.stabbingCount;
this.value=b.value;
this.proxy=b.proxy;
this.stabbingCount=b.stabbingCount;
b.value=c;
b.proxy=d;
b.stabbingCount=l
};
u.b2BoundValues=function(){

};
u.prototype.b2BoundValues=function(){
this.lowerValues=new Vector_a2j_Number;
this.lowerValues[0]=0;
this.lowerValues[1]=0;
this.upperValues=
new Vector_a2j_Number;
this.upperValues[0]=0;
this.upperValues[1]=0
};
y.b2Collision=function(){

};
y.ClipSegmentToLine=function(b,c,d,l){
void 0===l&&(l=0);
var e,f=0;
e=c[0];
var m=e.v;
e=c[1];
var q=e.v,g=d.x*m.x+d.y*m.y-l;
e=d.x*q.x+d.y*q.y-l;
0>=g&&b[f++].Set(c[0]);
0>=e&&b[f++].Set(c[1]);
0>g*e&&(d=g/(g-e),e=b[f],e=e.v,e.x=m.x+d*(q.x-m.x),e.y=m.y+d*(q.y-m.y),e=b[f],e.id=(0<g?c[0]:c[1]).id,++f);
return f
};
y.EdgeSeparation=function(b,c,d,l,e){
void 0===d&&(d=0);
parseInt(b.m_vertexCount);
var f=b.m_vertices;
b=b.m_normals;

var m=parseInt(l.m_vertexCount),q=l.m_vertices,g,s;
g=c.R;
s=b[d];
b=g.col1.x*s.x+g.col2.x*s.y;
l=g.col1.y*s.x+g.col2.y*s.y;
g=e.R;
var j=g.col1.x*b+g.col1.y*l;
g=g.col2.x*b+g.col2.y*l;
for(var n=0,v=Number.MAX_VALUE,B=0;
B<m;
++B)s=q[B],s=s.x*j+s.y*g,s<v&&(v=s,n=B);
s=f[d];
g=c.R;
d=c.position.x+(g.col1.x*s.x+g.col2.x*s.y);
c=c.position.y+(g.col1.y*s.x+g.col2.y*s.y);
s=q[n];
g=e.R;
f=e.position.x+(g.col1.x*s.x+g.col2.x*s.y);
e=e.position.y+(g.col1.y*s.x+g.col2.y*s.y);
return(f-d)*b+(e-c)*l
};
y.FindMaxSeparation=function(b,
c,d,l,e){
var f=parseInt(c.m_vertexCount),m=c.m_normals,g,q;
q=e.R;
g=l.m_centroid;
var s=e.position.x+(q.col1.x*g.x+q.col2.x*g.y),j=e.position.y+(q.col1.y*g.x+q.col2.y*g.y);
q=d.R;
g=c.m_centroid;
s-=d.position.x+(q.col1.x*g.x+q.col2.x*g.y);
j-=d.position.y+(q.col1.y*g.x+q.col2.y*g.y);
q=s*d.R.col1.x+j*d.R.col1.y;
for(var j=s*d.R.col2.x+j*d.R.col2.y,s=0,n=-Number.MAX_VALUE,v=0;
v<f;
++v)g=m[v],g=g.x*q+g.y*j,g>n&&(n=g,s=v);
m=y.EdgeSeparation(c,d,s,l,e);
g=parseInt(0<=s-1?s-1:f-1);
q=y.EdgeSeparation(c,d,g,l,e);

var j=parseInt(s+1<f?s+1:0),n=y.EdgeSeparation(c,d,j,l,e),B=0,M=0;
if(q>m&&q>n)M=-1,v=g,B=q;
else if(n>m)M=1,v=j,B=n;
else return b[0]=s,m;
for(;
)if(s=-1==M?0<=v-1?v-1:f-1:v+1<f?v+1:0,m=y.EdgeSeparation(c,d,s,l,e),m>B)v=s,B=m;
else break;
b[0]=v;
return B
};
y.FindIncidentEdge=function(b,c,d,l,e,f){
void 0===l&&(l=0);
parseInt(c.m_vertexCount);
var m=c.m_normals,g=parseInt(e.m_vertexCount);
c=e.m_vertices;
e=e.m_normals;
var q;
q=d.R;
d=m[l];
var m=q.col1.x*d.x+q.col2.x*d.y,s=q.col1.y*d.x+q.col2.y*d.y;
q=f.R;
d=q.col1.x*
m+q.col1.y*s;
s=q.col2.x*m+q.col2.y*s;
m=d;
q=0;
for(var j=Number.MAX_VALUE,n=0;
n<g;
++n)d=e[n],d=m*d.x+s*d.y,d<j&&(j=d,q=n);
e=parseInt(q);
m=parseInt(e+1<g?e+1:0);
g=b[0];
d=c[e];
q=f.R;
g.v.x=f.position.x+(q.col1.x*d.x+q.col2.x*d.y);
g.v.y=f.position.y+(q.col1.y*d.x+q.col2.y*d.y);
g.id.features.referenceEdge=l;
g.id.features.incidentEdge=e;
g.id.features.incidentVertex=0;
g=b[1];
d=c[m];
q=f.R;
g.v.x=f.position.x+(q.col1.x*d.x+q.col2.x*d.y);
g.v.y=f.position.y+(q.col1.y*d.x+q.col2.y*d.y);
g.id.features.referenceEdge=
l;
g.id.features.incidentEdge=m;
g.id.features.incidentVertex=1
};
y.MakeClipPointVector=function(){
var b=new Vector(2);
b[0]=new l;
b[1]=new l;
return b
};
y.CollidePolygons=function(b,c,d,l,f){
var g;
b.m_pointCount=0;
var m=c.m_radius+l.m_radius;
y.s_edgeAO[0]=0;
var q=y.FindMaxSeparation(y.s_edgeAO,c,d,l,f);
g=y.s_edgeAO[0];
if(!(q>m)){
var s;
y.s_edgeBO[0]=0;
var j=y.FindMaxSeparation(y.s_edgeBO,l,f,c,d);
s=y.s_edgeBO[0];
if(!(j>m)){
var n=0,v=0;
j>0.98*q+0.0010?(q=l,l=c,c=f,n=s,b.m_type=I.e_faceB,v=1):(q=c,c=d,d=
f,n=g,b.m_type=I.e_faceA,v=0);
g=y.s_incidentEdge;
y.FindIncidentEdge(g,q,c,n,l,d);
s=parseInt(q.m_vertexCount);
f=q.m_vertices;
var q=f[n],B;
B=n+1<s?f[parseInt(n+1)]:f[0];
n=y.s_localTangent;
n.Set(B.x-q.x,B.y-q.y);
n.Normalize();
f=y.s_localNormal;
f.x=n.y;
f.y=-n.x;
l=y.s_planePoint;
l.Set(0.5*(q.x+B.x),0.5*(q.y+B.y));
j=y.s_tangent;
s=c.R;
j.x=s.col1.x*n.x+s.col2.x*n.y;
j.y=s.col1.y*n.x+s.col2.y*n.y;
var M=y.s_tangent2;
M.x=-j.x;
M.y=-j.y;
n=y.s_normal;
n.x=j.y;
n.y=-j.x;
var t=y.s_v11,E=y.s_v12;
t.x=c.position.x+(s.col1.x*
q.x+s.col2.x*q.y);
t.y=c.position.y+(s.col1.y*q.x+s.col2.y*q.y);
E.x=c.position.x+(s.col1.x*B.x+s.col2.x*B.y);
E.y=c.position.y+(s.col1.y*B.x+s.col2.y*B.y);
c=n.x*t.x+n.y*t.y;
s=j.x*E.x+j.y*E.y+m;
B=y.s_clipPoints1;
q=y.s_clipPoints2;
E=y.ClipSegmentToLine(B,g,M,-j.x*t.x-j.y*t.y+m);
if(!(2>E)&&(E=y.ClipSegmentToLine(q,B,j,s),!(2>E))){
b.m_localPlaneNormal.SetV(f);
b.m_localPoint.SetV(l);
for(l=f=0;
l<e.b2_maxManifoldPoints;
++l)g=q[l],n.x*g.v.x+n.y*g.v.y-c<=m&&(j=b.m_points[f],s=d.R,M=g.v.x-d.position.x,t=g.v.y-
d.position.y,j.m_localPoint.x=M*s.col1.x+t*s.col1.y,j.m_localPoint.y=M*s.col2.x+t*s.col2.y,j.m_id.Set(g.id),j.m_id.features.flip=v,++f);
b.m_pointCount=f
}
}
}
};
y.CollideCircles=function(b,c,d,l,e){
b.m_pointCount=0;
var f,m;
f=d.R;
m=c.m_p;
var g=d.position.x+(f.col1.x*m.x+f.col2.x*m.y);
d=d.position.y+(f.col1.y*m.x+f.col2.y*m.y);
f=e.R;
m=l.m_p;
g=e.position.x+(f.col1.x*m.x+f.col2.x*m.y)-g;
e=e.position.y+(f.col1.y*m.x+f.col2.y*m.y)-d;
f=c.m_radius+l.m_radius;
g*g+e*e>f*f||(b.m_type=I.e_circles,b.m_localPoint.SetV(c.m_p),
b.m_localPlaneNormal.SetZero(),b.m_pointCount=1,b.m_points[0].m_localPoint.SetV(l.m_p),b.m_points[0].m_id.key=0)
};
y.CollidePolygonAndCircle=function(b,c,d,l,e){
var f=b.m_pointCount=0,m=0,g,q;
q=e.R;
g=l.m_p;
var s=e.position.y+(q.col1.y*g.x+q.col2.y*g.y),f=e.position.x+(q.col1.x*g.x+q.col2.x*g.y)-d.position.x,m=s-d.position.y;
q=d.R;
d=f*q.col1.x+m*q.col1.y;
q=f*q.col2.x+m*q.col2.y;
var j=0,s=-Number.MAX_VALUE;
e=c.m_radius+l.m_radius;
var n=parseInt(c.m_vertexCount),v=c.m_vertices;
c=c.m_normals;
for(var B=
0;
B<n;
++B){
g=v[B];
f=d-g.x;
m=q-g.y;
g=c[B];
f=g.x*f+g.y*m;
if(f>e)return;
f>s&&(s=f,j=B)
}f=parseInt(j);
m=parseInt(f+1<n?f+1:0);
g=v[f];
v=v[m];
if(s<Number.MIN_VALUE)b.m_pointCount=1,b.m_type=I.e_faceA,b.m_localPlaneNormal.SetV(c[j]),b.m_localPoint.x=0.5*(g.x+v.x),b.m_localPoint.y=0.5*(g.y+v.y);
else if(s=(d-v.x)*(g.x-v.x)+(q-v.y)*(g.y-v.y),0>=(d-g.x)*(v.x-g.x)+(q-g.y)*(v.y-g.y)){
if((d-g.x)*(d-g.x)+(q-g.y)*(q-g.y)>e*e)return;
b.m_pointCount=1;
b.m_type=I.e_faceA;
b.m_localPlaneNormal.x=d-g.x;
b.m_localPlaneNormal.y=
q-g.y;
b.m_localPlaneNormal.Normalize();
b.m_localPoint.SetV(g)
}else if(0>=s){
if((d-v.x)*(d-v.x)+(q-v.y)*(q-v.y)>e*e)return;
b.m_pointCount=1;
b.m_type=I.e_faceA;
b.m_localPlaneNormal.x=d-v.x;
b.m_localPlaneNormal.y=q-v.y;
b.m_localPlaneNormal.Normalize();
b.m_localPoint.SetV(v)
}else{
j=0.5*(g.x+v.x);
g=0.5*(g.y+v.y);
s=(d-j)*c[f].x+(q-g)*c[f].y;
if(s>e)return;
b.m_pointCount=1;
b.m_type=I.e_faceA;
b.m_localPlaneNormal.x=c[f].x;
b.m_localPlaneNormal.y=c[f].y;
b.m_localPlaneNormal.Normalize();
b.m_localPoint.Set(j,
g)
}b.m_points[0].m_localPoint.SetV(l.m_p);
b.m_points[0].m_id.key=0
};
y.TestOverlap=function(b,c){
var d=c.lowerBound,l=b.upperBound,e=d.x-l.x,f=d.y-l.y,d=b.lowerBound,l=c.upperBound,m=d.y-l.y;
return 0<e||0<f||0<d.x-l.x||0<m?!1:!0
};
Box2D.postDefs.push(function(){
Box2D.Collision.b2Collision.s_incidentEdge=y.MakeClipPointVector();
Box2D.Collision.b2Collision.s_clipPoints1=y.MakeClipPointVector();
Box2D.Collision.b2Collision.s_clipPoints2=y.MakeClipPointVector();
Box2D.Collision.b2Collision.s_edgeAO=new Vector_a2j_Number(1);

Box2D.Collision.b2Collision.s_edgeBO=new Vector_a2j_Number(1);
Box2D.Collision.b2Collision.s_localTangent=new n;
Box2D.Collision.b2Collision.s_localNormal=new n;
Box2D.Collision.b2Collision.s_planePoint=new n;
Box2D.Collision.b2Collision.s_normal=new n;
Box2D.Collision.b2Collision.s_tangent=new n;
Box2D.Collision.b2Collision.s_tangent2=new n;
Box2D.Collision.b2Collision.s_v11=new n;
Box2D.Collision.b2Collision.s_v12=new n;
Box2D.Collision.b2Collision.b2CollidePolyTempVec=new n;
Box2D.Collision.b2Collision.b2_nullFeature=
255
});
z.b2ContactID=function(){
this.features=new q
};
z.prototype.b2ContactID=function(){
this.features._m_id=this
};
z.prototype.Set=function(b){
this.key=b._key
};
z.prototype.Copy=function(){
var b=new z;
b.key=this.key;
return b
};
Object.defineProperty(z.prototype,"key",{
enumerable:!1,configurable:!0,get:function(){
return this._key
}
});
Object.defineProperty(z.prototype,"key",{
enumerable:!1,configurable:!0,set:function(b){
void 0===b&&(b=0);
this._key=b;
this.features._referenceEdge=this._key&255;
this.features._incidentEdge=
(this._key&65280)>>8&255;
this.features._incidentVertex=(this._key&16711680)>>16&255;
this.features._flip=(this._key&4278190080)>>24&255
}
});
A.b2ContactPoint=function(){
this.position=new n;
this.velocity=new n;
this.normal=new n;
this.id=new z
};
F.b2Distance=function(){

};
F.Distance=function(b,c,d){
++F.b2_gjkCalls;
var l=d.proxyA,g=d.proxyB,q=d.transformA,m=d.transformB,s=F.s_simplex;
s.ReadCache(c,l,q,g,m);
var j=s.m_vertices,v=F.s_saveA,B=F.s_saveB,M=0;
s.GetClosestPoint().LengthSquared();
for(var t=0,E,L=0;
20>
L;
){
M=s.m_count;
for(t=0;
t<M;
t++)v[t]=j[t].indexA,B[t]=j[t].indexB;
switch(s.m_count){
case 1:break;
case 2:s.Solve2();
break;
case 3:s.Solve3();
break;
default:e.b2Assert(!1)
}if(3==s.m_count)break;
E=s.GetClosestPoint();
E.LengthSquared();
t=s.GetSearchDirection();
if(t.LengthSquared()<Number.MIN_VALUE*Number.MIN_VALUE)break;
E=j[s.m_count];
E.indexA=l.GetSupport(f.MulTMV(q.R,t.GetNegative()));
E.wA=f.MulX(q,l.GetVertex(E.indexA));
E.indexB=g.GetSupport(f.MulTMV(m.R,t));
E.wB=f.MulX(m,g.GetVertex(E.indexB));
E.w=
f.SubtractVV(E.wB,E.wA);
++L;
++F.b2_gjkIters;
for(var T=!1,t=0;
t<M;
t++)if(E.indexA==v[t]&&E.indexB==B[t]){
T=!0;
break
}if(T)break;
++s.m_count
}F.b2_gjkMaxIters=f.Max(F.b2_gjkMaxIters,L);
s.GetWitnessPoints(b.pointA,b.pointB);
b.distance=f.SubtractVV(b.pointA,b.pointB).Length();
b.iterations=L;
s.WriteCache(c);
d.useRadii&&(c=l.m_radius,g=g.m_radius,b.distance>c+g&&b.distance>Number.MIN_VALUE?(b.distance-=c+g,d=f.SubtractVV(b.pointB,b.pointA),d.Normalize(),b.pointA.x+=c*d.x,b.pointA.y+=c*d.y,b.pointB.x-=g*d.x,
b.pointB.y-=g*d.y):(E=new n,E.x=0.5*(b.pointA.x+b.pointB.x),E.y=0.5*(b.pointA.y+b.pointB.y),b.pointA.x=b.pointB.x=E.x,b.pointA.y=b.pointB.y=E.y,b.distance=0))
};
Box2D.postDefs.push(function(){
Box2D.Collision.b2Distance.s_simplex=new v;
Box2D.Collision.b2Distance.s_saveA=new Vector_a2j_Number(3);
Box2D.Collision.b2Distance.s_saveB=new Vector_a2j_Number(3)
});
G.b2DistanceInput=function(){

};
t.b2DistanceOutput=function(){
this.pointA=new n;
this.pointB=new n
};
J.b2DistanceProxy=function(){

};
J.prototype.Set=
function(l){
switch(l.GetType()){
case d.e_circleShape:l=l instanceof b?l:null;
this.m_vertices=new Vector(1,!0);
this.m_vertices[0]=l.m_p;
this.m_count=1;
this.m_radius=l.m_radius;
break;
case d.e_polygonShape:l=l instanceof c?l:null;
this.m_vertices=l.m_vertices;
this.m_count=l.m_vertexCount;
this.m_radius=l.m_radius;
break;
default:e.b2Assert(!1)
}
};
J.prototype.GetSupport=function(b){
for(var c=0,d=this.m_vertices[0].x*b.x+this.m_vertices[0].y*b.y,l=1;
l<this.m_count;
++l){
var e=this.m_vertices[l].x*b.x+this.m_vertices[l].y*
b.y;
e>d&&(c=l,d=e)
}return c
};
J.prototype.GetSupportVertex=function(b){
for(var c=0,d=this.m_vertices[0].x*b.x+this.m_vertices[0].y*b.y,l=1;
l<this.m_count;
++l){
var e=this.m_vertices[l].x*b.x+this.m_vertices[l].y*b.y;
e>d&&(c=l,d=e)
}return this.m_vertices[c]
};
J.prototype.GetVertexCount=function(){
return this.m_count
};
J.prototype.GetVertex=function(b){
void 0===b&&(b=0);
e.b2Assert(0<=b&&b<this.m_count);
return this.m_vertices[b]
};
C.b2DynamicTree=function(){

};
C.prototype.b2DynamicTree=function(){
this.m_freeList=
this.m_root=null;
this.m_insertionCount=this.m_path=0
};
C.prototype.CreateProxy=function(b,c){
var d=this.AllocateNode(),l=e.b2_aabbExtension,f=e.b2_aabbExtension;
d.aabb.lowerBound.x=b.lowerBound.x-l;
d.aabb.lowerBound.y=b.lowerBound.y-f;
d.aabb.upperBound.x=b.upperBound.x+l;
d.aabb.upperBound.y=b.upperBound.y+f;
d.userData=c;
this.InsertLeaf(d);
return d
};
C.prototype.DestroyProxy=function(b){
this.RemoveLeaf(b);
this.FreeNode(b)
};
C.prototype.MoveProxy=function(b,c,d){
e.b2Assert(b.IsLeaf());
if(b.aabb.Contains(c))return!1;

this.RemoveLeaf(b);
var l=e.b2_aabbExtension+e.b2_aabbMultiplier*(0<d.x?d.x:-d.x);
d=e.b2_aabbExtension+e.b2_aabbMultiplier*(0<d.y?d.y:-d.y);
b.aabb.lowerBound.x=c.lowerBound.x-l;
b.aabb.lowerBound.y=c.lowerBound.y-d;
b.aabb.upperBound.x=c.upperBound.x+l;
b.aabb.upperBound.y=c.upperBound.y+d;
this.InsertLeaf(b);
return!0
};
C.prototype.Rebalance=function(b){
void 0===b&&(b=0);
if(null!=this.m_root)for(var c=0;
c<b;
c++){
for(var d=this.m_root,l=0;
!1==d.IsLeaf();
)d=this.m_path>>l&1?d.child2:d.child1,l=l+1&31;
++this.m_path;

this.RemoveLeaf(d);
this.InsertLeaf(d)
}
};
C.prototype.GetFatAABB=function(b){
return b.aabb
};
C.prototype.GetUserData=function(b){
return b.userData
};
C.prototype.Query=function(b,c){
if(null!=this.m_root){
var d=new Vector,l=0;
for(d[l++]=this.m_root;
0<l;
){
var e=d[--l];
if(e.aabb.TestOverlap(c))if(e.IsLeaf()){
if(!b(e))break
}else d[l++]=e.child1,d[l++]=e.child2
}
}
};
C.prototype.RayCast=function(b,c){
if(null!=this.m_root){
var d=c.p1,l=c.p2,e=f.SubtractVV(d,l);
e.Normalize();
var e=f.CrossFV(1,e),q=f.AbsV(e),m=c.maxFraction,
s=new g,j=0,n=0,j=d.x+m*(l.x-d.x),n=d.y+m*(l.y-d.y);
s.lowerBound.x=Math.min(d.x,j);
s.lowerBound.y=Math.min(d.y,n);
s.upperBound.x=Math.max(d.x,j);
s.upperBound.y=Math.max(d.y,n);
var v=new Vector,B=0;
for(v[B++]=this.m_root;
0<B;
)if(m=v[--B],!1!=m.aabb.TestOverlap(s)&&(j=m.aabb.GetCenter(),n=m.aabb.GetExtents(),!(0<Math.abs(e.x*(d.x-j.x)+e.y*(d.y-j.y))-q.x*n.x-q.y*n.y)))if(m.IsLeaf()){
j=new Q;
j.p1=c.p1;
j.p2=c.p2;
j.maxFraction=c.maxFraction;
m=b(j,m);
if(0==m)break;
0<m&&(j=d.x+m*(l.x-d.x),n=d.y+m*(l.y-d.y),
s.lowerBound.x=Math.min(d.x,j),s.lowerBound.y=Math.min(d.y,n),s.upperBound.x=Math.max(d.x,j),s.upperBound.y=Math.max(d.y,n))
}else v[B++]=m.child1,v[B++]=m.child2
}
};
C.prototype.AllocateNode=function(){
if(this.m_freeList){
var b=this.m_freeList;
this.m_freeList=b.parent;
b.parent=null;
b.child1=null;
b.child2=null;
return b
}return new K
};
C.prototype.FreeNode=function(b){
b.parent=this.m_freeList;
this.m_freeList=b
};
C.prototype.InsertLeaf=function(b){
++this.m_insertionCount;
if(null==this.m_root)this.m_root=
b,this.m_root.parent=null;
else{
var c=b.aabb.GetCenter(),d=this.m_root;
if(!1==d.IsLeaf()){
do var l=d.child1,d=d.child2,d=Math.abs((l.aabb.lowerBound.x+l.aabb.upperBound.x)/2-c.x)+Math.abs((l.aabb.lowerBound.y+l.aabb.upperBound.y)/2-c.y)<Math.abs((d.aabb.lowerBound.x+d.aabb.upperBound.x)/2-c.x)+Math.abs((d.aabb.lowerBound.y+d.aabb.upperBound.y)/2-c.y)?l:d;
while(!1==d.IsLeaf())
}c=d.parent;
l=this.AllocateNode();
l.parent=c;
l.userData=null;
l.aabb.Combine(b.aabb,d.aabb);
if(c){
d.parent.child1==d?c.child1=
l:c.child2=l;
l.child1=d;
l.child2=b;
d.parent=l;
b.parent=l;
do{
if(c.aabb.Contains(l.aabb))break;
c.aabb.Combine(c.child1.aabb,c.child2.aabb);
l=c;
c=c.parent
}while(c)
}else l.child1=d,l.child2=b,d.parent=l,this.m_root=b.parent=l
}
};
C.prototype.RemoveLeaf=function(b){
if(b==this.m_root)this.m_root=null;
else{
var c=b.parent,d=c.parent;
b=c.child1==b?c.child2:c.child1;
if(d){
d.child1==c?d.child1=b:d.child2=b;
b.parent=d;
for(this.FreeNode(c);
d;
){
c=d.aabb;
d.aabb=g.Combine(d.child1.aabb,d.child2.aabb);
if(c.Contains(d.aabb))break;

d=d.parent
}
}else this.m_root=b,b.parent=null,this.FreeNode(c)
}
};
O.b2DynamicTreeBroadPhase=function(){
this.m_tree=new C;
this.m_moveBuffer=new Vector;
this.m_pairBuffer=new Vector;
this.m_pairCount=0
};
O.prototype.CreateProxy=function(b,c){
var d=this.m_tree.CreateProxy(b,c);
++this.m_proxyCount;
this.BufferMove(d);
return d
};
O.prototype.DestroyProxy=function(b){
this.UnBufferMove(b);
--this.m_proxyCount;
this.m_tree.DestroyProxy(b)
};
O.prototype.MoveProxy=function(b,c,d){
this.m_tree.MoveProxy(b,c,d)&&this.BufferMove(b)
};

O.prototype.TestOverlap=function(b,c){
var d=this.m_tree.GetFatAABB(b),l=this.m_tree.GetFatAABB(c);
return d.TestOverlap(l)
};
O.prototype.GetUserData=function(b){
return this.m_tree.GetUserData(b)
};
O.prototype.GetFatAABB=function(b){
return this.m_tree.GetFatAABB(b)
};
O.prototype.GetProxyCount=function(){
return this.m_proxyCount
};
O.prototype.UpdatePairs=function(b){
for(var c=this,d=c.m_pairCount=0,l,d=0;
d<c.m_moveBuffer.length;
++d){
l=c.m_moveBuffer[d];
var e=c.m_tree.GetFatAABB(l);
c.m_tree.Query(function(b){
if(b==
l)return!0;
c.m_pairCount==c.m_pairBuffer.length&&(c.m_pairBuffer[c.m_pairCount]=new P);
var d=c.m_pairBuffer[c.m_pairCount];
d.proxyA=b<l?b:l;
d.proxyB=b>=l?b:l;
++c.m_pairCount;
return!0
},e)
}for(d=c.m_moveBuffer.length=0;
d<c.m_pairCount;
){
var e=c.m_pairBuffer[d],f=c.m_tree.GetUserData(e.proxyA),m=c.m_tree.GetUserData(e.proxyB);
b(f,m);
for(++d;
d<c.m_pairCount;
){
f=c.m_pairBuffer[d];
if(f.proxyA!=e.proxyA||f.proxyB!=e.proxyB)break;
++d
}
}
};
O.prototype.Query=function(b,c){
this.m_tree.Query(b,c)
};
O.prototype.RayCast=
function(b,c){
this.m_tree.RayCast(b,c)
};
O.prototype.Validate=function(){

};
O.prototype.Rebalance=function(b){
void 0===b&&(b=0);
this.m_tree.Rebalance(b)
};
O.prototype.BufferMove=function(b){
this.m_moveBuffer[this.m_moveBuffer.length]=b
};
O.prototype.UnBufferMove=function(b){
this.m_moveBuffer.splice(parseInt(this.m_moveBuffer.indexOf(b)),1)
};
O.prototype.ComparePairs=function(){
return 0
};
O.__implements={

};
O.__implements[M]=!0;
K.b2DynamicTreeNode=function(){
this.aabb=new g
};
K.prototype.IsLeaf=function(){
return null==
this.child1
};
P.b2DynamicTreePair=function(){

};
I.b2Manifold=function(){
this.m_pointCount=0
};
I.prototype.b2Manifold=function(){
this.m_points=new Vector(e.b2_maxManifoldPoints);
for(var b=0;
b<e.b2_maxManifoldPoints;
b++)this.m_points[b]=new V;
this.m_localPlaneNormal=new n;
this.m_localPoint=new n
};
I.prototype.Reset=function(){
for(var b=0;
b<e.b2_maxManifoldPoints;
b++)(this.m_points[b]instanceof V?this.m_points[b]:null).Reset();
this.m_localPlaneNormal.SetZero();
this.m_localPoint.SetZero();
this.m_pointCount=
this.m_type=0
};
I.prototype.Set=function(b){
this.m_pointCount=b.m_pointCount;
for(var c=0;
c<e.b2_maxManifoldPoints;
c++)(this.m_points[c]instanceof V?this.m_points[c]:null).Set(b.m_points[c]);
this.m_localPlaneNormal.SetV(b.m_localPlaneNormal);
this.m_localPoint.SetV(b.m_localPoint);
this.m_type=b.m_type
};
I.prototype.Copy=function(){
var b=new I;
b.Set(this);
return b
};
Box2D.postDefs.push(function(){
Box2D.Collision.b2Manifold.e_circles=1;
Box2D.Collision.b2Manifold.e_faceA=2;
Box2D.Collision.b2Manifold.e_faceB=
4
});
V.b2ManifoldPoint=function(){
this.m_localPoint=new n;
this.m_id=new z
};
V.prototype.b2ManifoldPoint=function(){
this.Reset()
};
V.prototype.Reset=function(){
this.m_localPoint.SetZero();
this.m_tangentImpulse=this.m_normalImpulse=0;
this.m_id.key=0
};
V.prototype.Set=function(b){
this.m_localPoint.SetV(b.m_localPoint);
this.m_normalImpulse=b.m_normalImpulse;
this.m_tangentImpulse=b.m_tangentImpulse;
this.m_id.Set(b.m_id)
};
N.b2Point=function(){
this.p=new n
};
N.prototype.Support=function(){
return this.p
};
N.prototype.GetFirstVertex=
function(){
return this.p
};
Q.b2RayCastInput=function(){
this.p1=new n;
this.p2=new n
};
Q.prototype.b2RayCastInput=function(b,c,d){
void 0===b&&(b=null);
void 0===c&&(c=null);
void 0===d&&(d=1);
b&&this.p1.SetV(b);
c&&this.p2.SetV(c);
this.maxFraction=d
};
X.b2RayCastOutput=function(){
this.normal=new n
};
S.b2Segment=function(){
this.p1=new n;
this.p2=new n
};
S.prototype.TestSegment=function(b,c,d,l){
void 0===l&&(l=0);
var e=d.p1,f=d.p2.x-e.x,m=d.p2.y-e.y;
d=this.p2.y-this.p1.y;
var g=-(this.p2.x-this.p1.x),q=100*Number.MIN_VALUE,
s=-(f*d+m*g);
if(s>q){
var j=e.x-this.p1.x,n=e.y-this.p1.y,e=j*d+n*g;
if(0<=e&&e<=l*s&&(l=-f*n+m*j,-q*s<=l&&l<=s*(1+q)))return e/=s,l=Math.sqrt(d*d+g*g),b[0]=e,c.Set(d/l,g/l),!0
}return!1
};
S.prototype.Extend=function(b){
this.ExtendForward(b);
this.ExtendBackward(b)
};
S.prototype.ExtendForward=function(b){
var c=this.p2.x-this.p1.x,d=this.p2.y-this.p1.y;
b=Math.min(0<c?(b.upperBound.x-this.p1.x)/c:0>c?(b.lowerBound.x-this.p1.x)/c:Number.POSITIVE_INFINITY,0<d?(b.upperBound.y-this.p1.y)/d:0>d?(b.lowerBound.y-
this.p1.y)/d:Number.POSITIVE_INFINITY);
this.p2.x=this.p1.x+c*b;
this.p2.y=this.p1.y+d*b
};
S.prototype.ExtendBackward=function(b){
var c=-this.p2.x+this.p1.x,d=-this.p2.y+this.p1.y;
b=Math.min(0<c?(b.upperBound.x-this.p2.x)/c:0>c?(b.lowerBound.x-this.p2.x)/c:Number.POSITIVE_INFINITY,0<d?(b.upperBound.y-this.p2.y)/d:0>d?(b.lowerBound.y-this.p2.y)/d:Number.POSITIVE_INFINITY);
this.p1.x=this.p2.x+c*b;
this.p1.y=this.p2.y+d*b
};
s.b2SeparationFunction=function(){
this.m_localPoint=new n;
this.m_axis=new n
};
s.prototype.Initialize=
function(b,c,d,l,g){
this.m_proxyA=c;
this.m_proxyB=l;
var q=parseInt(b.count);
e.b2Assert(0<q&&3>q);
var m,j,v,B,M=0,E=0;
1==q?(this.m_type=s.e_points,m=this.m_proxyA.GetVertex(b.indexA[0]),j=this.m_proxyB.GetVertex(b.indexB[0]),q=m,b=d.R,c=d.position.x+(b.col1.x*q.x+b.col2.x*q.y),l=d.position.y+(b.col1.y*q.x+b.col2.y*q.y),q=j,b=g.R,v=g.position.x+(b.col1.x*q.x+b.col2.x*q.y),B=g.position.y+(b.col1.y*q.x+b.col2.y*q.y),this.m_axis.x=v-c,this.m_axis.y=B-l,this.m_axis.Normalize()):(b.indexB[0]==b.indexB[1]?
(this.m_type=s.e_faceA,c=this.m_proxyA.GetVertex(b.indexA[0]),l=this.m_proxyA.GetVertex(b.indexA[1]),j=this.m_proxyB.GetVertex(b.indexB[0]),this.m_localPoint.x=0.5*(c.x+l.x),this.m_localPoint.y=0.5*(c.y+l.y),this.m_axis=f.CrossVF(f.SubtractVV(l,c),1),this.m_axis.Normalize(),q=this.m_axis,b=d.R,M=b.col1.x*q.x+b.col2.x*q.y,E=b.col1.y*q.x+b.col2.y*q.y,q=this.m_localPoint,b=d.R,c=d.position.x+(b.col1.x*q.x+b.col2.x*q.y),l=d.position.y+(b.col1.y*q.x+b.col2.y*q.y),q=j,b=g.R,v=g.position.x+(b.col1.x*q.x+
b.col2.x*q.y),B=g.position.y+(b.col1.y*q.x+b.col2.y*q.y),M=(v-c)*M+(B-l)*E):b.indexA[0]==b.indexA[0]?(this.m_type=s.e_faceB,v=this.m_proxyB.GetVertex(b.indexB[0]),B=this.m_proxyB.GetVertex(b.indexB[1]),m=this.m_proxyA.GetVertex(b.indexA[0]),this.m_localPoint.x=0.5*(v.x+B.x),this.m_localPoint.y=0.5*(v.y+B.y),this.m_axis=f.CrossVF(f.SubtractVV(B,v),1),this.m_axis.Normalize(),q=this.m_axis,b=g.R,M=b.col1.x*q.x+b.col2.x*q.y,E=b.col1.y*q.x+b.col2.y*q.y,q=this.m_localPoint,b=g.R,v=g.position.x+(b.col1.x*
q.x+b.col2.x*q.y),B=g.position.y+(b.col1.y*q.x+b.col2.y*q.y),q=m,b=d.R,c=d.position.x+(b.col1.x*q.x+b.col2.x*q.y),l=d.position.y+(b.col1.y*q.x+b.col2.y*q.y),M=(c-v)*M+(l-B)*E):(c=this.m_proxyA.GetVertex(b.indexA[0]),l=this.m_proxyA.GetVertex(b.indexA[1]),v=this.m_proxyB.GetVertex(b.indexB[0]),B=this.m_proxyB.GetVertex(b.indexB[1]),f.MulX(d,m),m=f.MulMV(d.R,f.SubtractVV(l,c)),f.MulX(g,j),M=f.MulMV(g.R,f.SubtractVV(B,v)),g=m.x*m.x+m.y*m.y,j=M.x*M.x+M.y*M.y,b=f.SubtractVV(M,m),d=m.x*b.x+m.y*b.y,b=M.x*
b.x+M.y*b.y,m=m.x*M.x+m.y*M.y,E=g*j-m*m,M=0,0!=E&&(M=f.Clamp((m*b-d*j)/E,0,1)),0>(m*M+b)/j&&(M=f.Clamp((m-d)/g,0,1)),m=new n,m.x=c.x+M*(l.x-c.x),m.y=c.y+M*(l.y-c.y),j=new n,j.x=v.x+M*(B.x-v.x),j.y=v.y+M*(B.y-v.y),0==M||1==M?(this.m_type=s.e_faceB,this.m_axis=f.CrossVF(f.SubtractVV(B,v),1),this.m_axis.Normalize(),this.m_localPoint=j):(this.m_type=s.e_faceA,this.m_axis=f.CrossVF(f.SubtractVV(l,c),1),this.m_localPoint=m)),0>M&&this.m_axis.NegativeSelf())
};
s.prototype.Evaluate=function(b,c){
var d,l,q=
0;
switch(this.m_type){
case s.e_points:return d=f.MulTMV(b.R,this.m_axis),l=f.MulTMV(c.R,this.m_axis.GetNegative()),d=this.m_proxyA.GetSupportVertex(d),l=this.m_proxyB.GetSupportVertex(l),d=f.MulX(b,d),l=f.MulX(c,l),(l.x-d.x)*this.m_axis.x+(l.y-d.y)*this.m_axis.y;
case s.e_faceA:return q=f.MulMV(b.R,this.m_axis),d=f.MulX(b,this.m_localPoint),l=f.MulTMV(c.R,q.GetNegative()),l=this.m_proxyB.GetSupportVertex(l),l=f.MulX(c,l),(l.x-d.x)*q.x+(l.y-d.y)*q.y;
case s.e_faceB:return q=f.MulMV(c.R,this.m_axis),
l=f.MulX(c,this.m_localPoint),d=f.MulTMV(b.R,q.GetNegative()),d=this.m_proxyA.GetSupportVertex(d),d=f.MulX(b,d),(d.x-l.x)*q.x+(d.y-l.y)*q.y;
default:return e.b2Assert(!1),0
}
};
Box2D.postDefs.push(function(){
Box2D.Collision.b2SeparationFunction.e_points=1;
Box2D.Collision.b2SeparationFunction.e_faceA=2;
Box2D.Collision.b2SeparationFunction.e_faceB=4
});
v.b2Simplex=function(){
this.m_v1=new B;
this.m_v2=new B;
this.m_v3=new B;
this.m_vertices=new Vector(3)
};
v.prototype.b2Simplex=function(){
this.m_vertices[0]=
this.m_v1;
this.m_vertices[1]=this.m_v2;
this.m_vertices[2]=this.m_v3
};
v.prototype.ReadCache=function(b,c,d,l,q){
e.b2Assert(0<=b.count&&3>=b.count);
var g,m;
this.m_count=b.count;
for(var s=this.m_vertices,j=0;
j<this.m_count;
j++){
var n=s[j];
n.indexA=b.indexA[j];
n.indexB=b.indexB[j];
g=c.GetVertex(n.indexA);
m=l.GetVertex(n.indexB);
n.wA=f.MulX(d,g);
n.wB=f.MulX(q,m);
n.w=f.SubtractVV(n.wB,n.wA);
n.a=0
}if(1<this.m_count&&(b=b.metric,g=this.GetMetric(),g<0.5*b||2*b<g||g<Number.MIN_VALUE))this.m_count=0;
0==this.m_count&&
(n=s[0],n.indexA=0,n.indexB=0,g=c.GetVertex(0),m=l.GetVertex(0),n.wA=f.MulX(d,g),n.wB=f.MulX(q,m),n.w=f.SubtractVV(n.wB,n.wA),this.m_count=1)
};
v.prototype.WriteCache=function(b){
b.metric=this.GetMetric();
b.count=Box2D.parseUInt(this.m_count);
for(var c=this.m_vertices,d=0;
d<this.m_count;
d++)b.indexA[d]=Box2D.parseUInt(c[d].indexA),b.indexB[d]=Box2D.parseUInt(c[d].indexB)
};
v.prototype.GetSearchDirection=function(){
switch(this.m_count){
case 1:return this.m_v1.w.GetNegative();
case 2:var b=f.SubtractVV(this.m_v2.w,
this.m_v1.w);
return 0<f.CrossVV(b,this.m_v1.w.GetNegative())?f.CrossFV(1,b):f.CrossVF(b,1);
default:return e.b2Assert(!1),new n
}
};
v.prototype.GetClosestPoint=function(){
switch(this.m_count){
case 0:return e.b2Assert(!1),new n;
case 1:return this.m_v1.w;
case 2:return new n(this.m_v1.a*this.m_v1.w.x+this.m_v2.a*this.m_v2.w.x,this.m_v1.a*this.m_v1.w.y+this.m_v2.a*this.m_v2.w.y);
default:return e.b2Assert(!1),new n
}
};
v.prototype.GetWitnessPoints=function(b,c){
switch(this.m_count){
case 0:e.b2Assert(!1);
break;

case 1:b.SetV(this.m_v1.wA);
c.SetV(this.m_v1.wB);
break;
case 2:b.x=this.m_v1.a*this.m_v1.wA.x+this.m_v2.a*this.m_v2.wA.x;
b.y=this.m_v1.a*this.m_v1.wA.y+this.m_v2.a*this.m_v2.wA.y;
c.x=this.m_v1.a*this.m_v1.wB.x+this.m_v2.a*this.m_v2.wB.x;
c.y=this.m_v1.a*this.m_v1.wB.y+this.m_v2.a*this.m_v2.wB.y;
break;
case 3:c.x=b.x=this.m_v1.a*this.m_v1.wA.x+this.m_v2.a*this.m_v2.wA.x+this.m_v3.a*this.m_v3.wA.x;
c.y=b.y=this.m_v1.a*this.m_v1.wA.y+this.m_v2.a*this.m_v2.wA.y+this.m_v3.a*this.m_v3.wA.y;
break;
default:e.b2Assert(!1)
}
};

v.prototype.GetMetric=function(){
switch(this.m_count){
case 0:return e.b2Assert(!1),0;
case 1:return 0;
case 2:return f.SubtractVV(this.m_v1.w,this.m_v2.w).Length();
case 3:return f.CrossVV(f.SubtractVV(this.m_v2.w,this.m_v1.w),f.SubtractVV(this.m_v3.w,this.m_v1.w));
default:return e.b2Assert(!1),0
}
};
v.prototype.Solve2=function(){
var b=this.m_v1.w,c=this.m_v2.w,d=f.SubtractVV(c,b),b=-(b.x*d.x+b.y*d.y);
0>=b?this.m_count=this.m_v1.a=1:(c=c.x*d.x+c.y*d.y,0>=c?(this.m_count=this.m_v2.a=1,this.m_v1.Set(this.m_v2)):
(d=1/(c+b),this.m_v1.a=c*d,this.m_v2.a=b*d,this.m_count=2))
};
v.prototype.Solve3=function(){
var b=this.m_v1.w,c=this.m_v2.w,d=this.m_v3.w,l=f.SubtractVV(c,b),e=f.Dot(b,l),q=f.Dot(c,l),e=-e,m=f.SubtractVV(d,b),g=f.Dot(b,m),s=f.Dot(d,m),g=-g,j=f.SubtractVV(d,c),n=f.Dot(c,j),j=f.Dot(d,j),n=-n,m=f.CrossVV(l,m),l=m*f.CrossVV(c,d),d=m*f.CrossVV(d,b),b=m*f.CrossVV(b,c);
0>=e&&0>=g?this.m_count=this.m_v1.a=1:0<q&&0<e&&0>=b?(s=1/(q+e),this.m_v1.a=q*s,this.m_v2.a=e*s,this.m_count=2):0<s&&0<g&&0>=d?(q=1/(s+g),
this.m_v1.a=s*q,this.m_v3.a=g*q,this.m_count=2,this.m_v2.Set(this.m_v3)):0>=q&&0>=n?(this.m_count=this.m_v2.a=1,this.m_v1.Set(this.m_v2)):0>=s&&0>=j?(this.m_count=this.m_v3.a=1,this.m_v1.Set(this.m_v3)):0<j&&0<n&&0>=l?(q=1/(j+n),this.m_v2.a=j*q,this.m_v3.a=n*q,this.m_count=2,this.m_v1.Set(this.m_v3)):(q=1/(l+d+b),this.m_v1.a=l*q,this.m_v2.a=d*q,this.m_v3.a=b*q,this.m_count=3)
};
E.b2SimplexCache=function(){
this.indexA=new Vector_a2j_Number(3);
this.indexB=new Vector_a2j_Number(3)
};
B.b2SimplexVertex=
function(){

};
B.prototype.Set=function(b){
this.wA.SetV(b.wA);
this.wB.SetV(b.wB);
this.w.SetV(b.w);
this.a=b.a;
this.indexA=b.indexA;
this.indexB=b.indexB
};
L.b2TimeOfImpact=function(){

};
L.TimeOfImpact=function(b){
++L.b2_toiCalls;
var c=b.proxyA,d=b.proxyB,l=b.sweepA,q=b.sweepB;
e.b2Assert(l.t0==q.t0);
e.b2Assert(1-l.t0>Number.MIN_VALUE);
var g=c.m_radius+d.m_radius;
b=b.tolerance;
var m=0,s=0,j=0;
L.s_cache.count=0;
for(L.s_distanceInput.useRadii=!1;
){
l.GetTransform(L.s_xfA,m);
q.GetTransform(L.s_xfB,m);
L.s_distanceInput.proxyA=
c;
L.s_distanceInput.proxyB=d;
L.s_distanceInput.transformA=L.s_xfA;
L.s_distanceInput.transformB=L.s_xfB;
F.Distance(L.s_distanceOutput,L.s_cache,L.s_distanceInput);
if(0>=L.s_distanceOutput.distance){
m=1;
break
}L.s_fcn.Initialize(L.s_cache,c,L.s_xfA,d,L.s_xfB);
var n=L.s_fcn.Evaluate(L.s_xfA,L.s_xfB);
if(0>=n){
m=1;
break
}0==s&&(j=n>g?f.Max(g-b,0.75*g):f.Max(n-b,0.02*g));
if(n-j<0.5*b){
if(0==s){
m=1;
break
}break
}var v=m,B=m,M=1;
l.GetTransform(L.s_xfA,M);
q.GetTransform(L.s_xfB,M);
var E=L.s_fcn.Evaluate(L.s_xfA,
L.s_xfB);
if(E>=j){
m=1;
break
}for(var t=0;
){
var T=0,T=t&1?B+(j-n)*(M-B)/(E-n):0.5*(B+M);
l.GetTransform(L.s_xfA,T);
q.GetTransform(L.s_xfB,T);
var H=L.s_fcn.Evaluate(L.s_xfA,L.s_xfB);
if(f.Abs(H-j)<0.025*b){
v=T;
break
}H>j?(B=T,n=H):(M=T,E=H);
++t;
++L.b2_toiRootIters;
if(50==t)break
}L.b2_toiMaxRootIters=f.Max(L.b2_toiMaxRootIters,t);
if(v<(1+100*Number.MIN_VALUE)*m)break;
m=v;
s++;
++L.b2_toiIters;
if(1E3==s)break
}L.b2_toiMaxIters=f.Max(L.b2_toiMaxIters,s);
return m
};
Box2D.postDefs.push(function(){
Box2D.Collision.b2TimeOfImpact.b2_toiCalls=
0;
Box2D.Collision.b2TimeOfImpact.b2_toiIters=0;
Box2D.Collision.b2TimeOfImpact.b2_toiMaxIters=0;
Box2D.Collision.b2TimeOfImpact.b2_toiRootIters=0;
Box2D.Collision.b2TimeOfImpact.b2_toiMaxRootIters=0;
Box2D.Collision.b2TimeOfImpact.s_cache=new E;
Box2D.Collision.b2TimeOfImpact.s_distanceInput=new G;
Box2D.Collision.b2TimeOfImpact.s_xfA=new p;
Box2D.Collision.b2TimeOfImpact.s_xfB=new p;
Box2D.Collision.b2TimeOfImpact.s_fcn=new s;
Box2D.Collision.b2TimeOfImpact.s_distanceOutput=new t
});
H.b2TOIInput=function(){
this.proxyA=
new J;
this.proxyB=new J;
this.sweepA=new j;
this.sweepB=new j
};
T.b2WorldManifold=function(){
this.m_normal=new n
};
T.prototype.b2WorldManifold=function(){
this.m_points=new Vector(e.b2_maxManifoldPoints);
for(var b=0;
b<e.b2_maxManifoldPoints;
b++)this.m_points[b]=new n
};
T.prototype.Initialize=function(b,c,d,l,e){
void 0===d&&(d=0);
void 0===e&&(e=0);
if(0!=b.m_pointCount){
var q=0,m,g,f=0,s=0,j=0,n=0,v=0;
switch(b.m_type){
case I.e_circles:g=c.R;
m=b.m_localPoint;
q=c.position.x+g.col1.x*m.x+g.col2.x*m.y;
c=c.position.y+
g.col1.y*m.x+g.col2.y*m.y;
g=l.R;
m=b.m_points[0].m_localPoint;
b=l.position.x+g.col1.x*m.x+g.col2.x*m.y;
l=l.position.y+g.col1.y*m.x+g.col2.y*m.y;
m=b-q;
g=l-c;
f=m*m+g*g;
f>Number.MIN_VALUE*Number.MIN_VALUE?(f=Math.sqrt(f),this.m_normal.x=m/f,this.m_normal.y=g/f):(this.m_normal.x=1,this.m_normal.y=0);
m=c+d*this.m_normal.y;
l-=e*this.m_normal.y;
this.m_points[0].x=0.5*(q+d*this.m_normal.x+(b-e*this.m_normal.x));
this.m_points[0].y=0.5*(m+l);
break;
case I.e_faceA:g=c.R;
m=b.m_localPlaneNormal;
f=g.col1.x*m.x+g.col2.x*
m.y;
s=g.col1.y*m.x+g.col2.y*m.y;
g=c.R;
m=b.m_localPoint;
j=c.position.x+g.col1.x*m.x+g.col2.x*m.y;
n=c.position.y+g.col1.y*m.x+g.col2.y*m.y;
this.m_normal.x=f;
this.m_normal.y=s;
for(q=0;
q<b.m_pointCount;
q++)g=l.R,m=b.m_points[q].m_localPoint,v=l.position.x+g.col1.x*m.x+g.col2.x*m.y,m=l.position.y+g.col1.y*m.x+g.col2.y*m.y,this.m_points[q].x=v+0.5*(d-(v-j)*f-(m-n)*s-e)*f,this.m_points[q].y=m+0.5*(d-(v-j)*f-(m-n)*s-e)*s;
break;
case I.e_faceB:g=l.R;
m=b.m_localPlaneNormal;
f=g.col1.x*m.x+g.col2.x*m.y;
s=g.col1.y*
m.x+g.col2.y*m.y;
g=l.R;
m=b.m_localPoint;
j=l.position.x+g.col1.x*m.x+g.col2.x*m.y;
n=l.position.y+g.col1.y*m.x+g.col2.y*m.y;
this.m_normal.x=-f;
this.m_normal.y=-s;
for(q=0;
q<b.m_pointCount;
q++)g=c.R,m=b.m_points[q].m_localPoint,v=c.position.x+g.col1.x*m.x+g.col2.x*m.y,m=c.position.y+g.col1.y*m.x+g.col2.y*m.y,this.m_points[q].x=v+0.5*(e-(v-j)*f-(m-n)*s-d)*f,this.m_points[q].y=m+0.5*(e-(v-j)*f-(m-n)*s-d)*s
}
}
};
l.ClipVertex=function(){
this.v=new n;
this.id=new z
};
l.prototype.Set=function(b){
this.v.SetV(b.v);

this.id.Set(b.id)
};
q.Features=function(){

};
Object.defineProperty(q.prototype,"referenceEdge",{
enumerable:!1,configurable:!0,get:function(){
return this._referenceEdge
}
});
Object.defineProperty(q.prototype,"referenceEdge",{
enumerable:!1,configurable:!0,set:function(b){
void 0===b&&(b=0);
this._referenceEdge=b;
this._m_id._key=this._m_id._key&4294967040|this._referenceEdge&255
}
});
Object.defineProperty(q.prototype,"incidentEdge",{
enumerable:!1,configurable:!0,get:function(){
return this._incidentEdge
}
});
Object.defineProperty(q.prototype,
"incidentEdge",{
enumerable:!1,configurable:!0,set:function(b){
void 0===b&&(b=0);
this._incidentEdge=b;
this._m_id._key=this._m_id._key&4294902015|this._incidentEdge<<8&65280
}
});
Object.defineProperty(q.prototype,"incidentVertex",{
enumerable:!1,configurable:!0,get:function(){
return this._incidentVertex
}
});
Object.defineProperty(q.prototype,"incidentVertex",{
enumerable:!1,configurable:!0,set:function(b){
void 0===b&&(b=0);
this._incidentVertex=b;
this._m_id._key=this._m_id._key&4278255615|this._incidentVertex<<
16&16711680
}
});
Object.defineProperty(q.prototype,"flip",{
enumerable:!1,configurable:!0,get:function(){
return this._flip
}
});
Object.defineProperty(q.prototype,"flip",{
enumerable:!1,configurable:!0,set:function(b){
void 0===b&&(b=0);
this._flip=b;
this._m_id._key=this._m_id._key&16777215|this._flip<<24&4278190080
}
})
})();

(function(){
var b=Box2D.Common.b2Settings,c=Box2D.Collision.Shapes.b2CircleShape,d=Box2D.Collision.Shapes.b2EdgeChainDef,e=Box2D.Collision.Shapes.b2EdgeShape,f=Box2D.Collision.Shapes.b2MassData,j=Box2D.Collision.Shapes.b2PolygonShape,p=Box2D.Collision.Shapes.b2Shape,n=Box2D.Common.Math.b2Mat22,g=Box2D.Common.Math.b2Math,x=Box2D.Common.Math.b2Transform,u=Box2D.Common.Math.b2Vec2,y=Box2D.Collision.b2Distance,z=Box2D.Collision.b2DistanceInput,A=Box2D.Collision.b2DistanceOutput,F=Box2D.Collision.b2DistanceProxy,
G=Box2D.Collision.b2SimplexCache;
Box2D.inherit(c,Box2D.Collision.Shapes.b2Shape);
c.prototype.__super=Box2D.Collision.Shapes.b2Shape.prototype;
c.b2CircleShape=function(){
Box2D.Collision.Shapes.b2Shape.b2Shape.apply(this,arguments);
this.m_p=new u
};
c.prototype.Copy=function(){
var b=new c;
b.Set(this);
return b
};
c.prototype.Set=function(b){
this.__super.Set.call(this,b);
Box2D.is(b,c)&&this.m_p.SetV((b instanceof c?b:null).m_p)
};
c.prototype.TestPoint=function(b,c){
var d=b.R,e=b.position.x+(d.col1.x*this.m_p.x+
d.col2.x*this.m_p.y),d=b.position.y+(d.col1.y*this.m_p.x+d.col2.y*this.m_p.y),e=c.x-e,d=c.y-d;
return e*e+d*d<=this.m_radius*this.m_radius
};
c.prototype.RayCast=function(b,c,d){
var e=d.R,g=c.p1.x-(d.position.x+(e.col1.x*this.m_p.x+e.col2.x*this.m_p.y));
d=c.p1.y-(d.position.y+(e.col1.y*this.m_p.x+e.col2.y*this.m_p.y));
var e=c.p2.x-c.p1.x,f=c.p2.y-c.p1.y,j=g*e+d*f,n=e*e+f*f,p=j*j-n*(g*g+d*d-this.m_radius*this.m_radius);
if(0>p||n<Number.MIN_VALUE)return!1;
j=-(j+Math.sqrt(p));
return 0<=j&&j<=c.maxFraction*
n?(j/=n,b.fraction=j,b.normal.x=g+j*e,b.normal.y=d+j*f,b.normal.Normalize(),!0):!1
};
c.prototype.ComputeAABB=function(b,c){
var d=c.R,e=c.position.x+(d.col1.x*this.m_p.x+d.col2.x*this.m_p.y),d=c.position.y+(d.col1.y*this.m_p.x+d.col2.y*this.m_p.y);
b.lowerBound.Set(e-this.m_radius,d-this.m_radius);
b.upperBound.Set(e+this.m_radius,d+this.m_radius)
};
c.prototype.ComputeMass=function(c,d){
void 0===d&&(d=0);
c.mass=d*b.b2_pi*this.m_radius*this.m_radius;
c.center.SetV(this.m_p);
c.I=c.mass*(0.5*this.m_radius*
this.m_radius+(this.m_p.x*this.m_p.x+this.m_p.y*this.m_p.y))
};
c.prototype.ComputeSubmergedArea=function(b,c,d,e){
void 0===c&&(c=0);
d=g.MulX(d,this.m_p);
var f=-(g.Dot(b,d)-c);
if(f<-this.m_radius+Number.MIN_VALUE)return 0;
if(f>this.m_radius)return e.SetV(d),Math.PI*this.m_radius*this.m_radius;
c=this.m_radius*this.m_radius;
var j=f*f,f=c*(Math.asin(f/this.m_radius)+Math.PI/2)+f*Math.sqrt(c-j);
c=-2/3*Math.pow(c-j,1.5)/f;
e.x=d.x+b.x*c;
e.y=d.y+b.y*c;
return f
};
c.prototype.GetLocalPosition=function(){
return this.m_p
};

c.prototype.SetLocalPosition=function(b){
this.m_p.SetV(b)
};
c.prototype.GetRadius=function(){
return this.m_radius
};
c.prototype.SetRadius=function(b){
void 0===b&&(b=0);
this.m_radius=b
};
c.prototype.b2CircleShape=function(b){
void 0===b&&(b=0);
this.__super.b2Shape.call(this);
this.m_type=p.e_circleShape;
this.m_radius=b
};
d.b2EdgeChainDef=function(){

};
d.prototype.b2EdgeChainDef=function(){
this.vertexCount=0;
this.isALoop=!0;
this.vertices=[]
};
Box2D.inherit(e,Box2D.Collision.Shapes.b2Shape);
e.prototype.__super=
Box2D.Collision.Shapes.b2Shape.prototype;
e.b2EdgeShape=function(){
Box2D.Collision.Shapes.b2Shape.b2Shape.apply(this,arguments);
this.s_supportVec=new u;
this.m_v1=new u;
this.m_v2=new u;
this.m_coreV1=new u;
this.m_coreV2=new u;
this.m_normal=new u;
this.m_direction=new u;
this.m_cornerDir1=new u;
this.m_cornerDir2=new u
};
e.prototype.TestPoint=function(){
return!1
};
e.prototype.RayCast=function(b,c,d){
var e,g=c.p2.x-c.p1.x,f=c.p2.y-c.p1.y;
e=d.R;
var j=d.position.x+(e.col1.x*this.m_v1.x+e.col2.x*this.m_v1.y),
n=d.position.y+(e.col1.y*this.m_v1.x+e.col2.y*this.m_v1.y),p=d.position.y+(e.col1.y*this.m_v2.x+e.col2.y*this.m_v2.y)-n;
d=-(d.position.x+(e.col1.x*this.m_v2.x+e.col2.x*this.m_v2.y)-j);
e=100*Number.MIN_VALUE;
var u=-(g*p+f*d);
if(u>e){
var j=c.p1.x-j,x=c.p1.y-n,n=j*p+x*d;
if(0<=n&&n<=c.maxFraction*u&&(c=-g*x+f*j,-e*u<=c&&c<=u*(1+e)))return b.fraction=n/u,c=Math.sqrt(p*p+d*d),b.normal.x=p/c,b.normal.y=d/c,!0
}return!1
};
e.prototype.ComputeAABB=function(b,c){
var d=c.R,e=c.position.x+(d.col1.x*this.m_v1.x+
d.col2.x*this.m_v1.y),g=c.position.y+(d.col1.y*this.m_v1.x+d.col2.y*this.m_v1.y),f=c.position.x+(d.col1.x*this.m_v2.x+d.col2.x*this.m_v2.y),d=c.position.y+(d.col1.y*this.m_v2.x+d.col2.y*this.m_v2.y);
e<f?(b.lowerBound.x=e,b.upperBound.x=f):(b.lowerBound.x=f,b.upperBound.x=e);
g<d?(b.lowerBound.y=g,b.upperBound.y=d):(b.lowerBound.y=d,b.upperBound.y=g)
};
e.prototype.ComputeMass=function(b){
b.mass=0;
b.center.SetV(this.m_v1);
b.I=0
};
e.prototype.ComputeSubmergedArea=function(b,c,d,e){
void 0===c&&(c=0);
var f=
new u(b.x*c,b.y*c),j=g.MulX(d,this.m_v1);
d=g.MulX(d,this.m_v2);
var n=g.Dot(b,j)-c;
b=g.Dot(b,d)-c;
if(0<n){
if(0<b)return 0;
j.x=-b/(n-b)*j.x+n/(n-b)*d.x;
j.y=-b/(n-b)*j.y+n/(n-b)*d.y
}else 0<b&&(d.x=-b/(n-b)*j.x+n/(n-b)*d.x,d.y=-b/(n-b)*j.y+n/(n-b)*d.y);
e.x=(f.x+j.x+d.x)/3;
e.y=(f.y+j.y+d.y)/3;
return 0.5*((j.x-f.x)*(d.y-f.y)-(j.y-f.y)*(d.x-f.x))
};
e.prototype.GetLength=function(){
return this.m_length
};
e.prototype.GetVertex1=function(){
return this.m_v1
};
e.prototype.GetVertex2=function(){
return this.m_v2
};

e.prototype.GetCoreVertex1=function(){
return this.m_coreV1
};
e.prototype.GetCoreVertex2=function(){
return this.m_coreV2
};
e.prototype.GetNormalVector=function(){
return this.m_normal
};
e.prototype.GetDirectionVector=function(){
return this.m_direction
};
e.prototype.GetCorner1Vector=function(){
return this.m_cornerDir1
};
e.prototype.GetCorner2Vector=function(){
return this.m_cornerDir2
};
e.prototype.Corner1IsConvex=function(){
return this.m_cornerConvex1
};
e.prototype.Corner2IsConvex=function(){
return this.m_cornerConvex2
};

e.prototype.GetFirstVertex=function(b){
var c=b.R;
return new u(b.position.x+(c.col1.x*this.m_coreV1.x+c.col2.x*this.m_coreV1.y),b.position.y+(c.col1.y*this.m_coreV1.x+c.col2.y*this.m_coreV1.y))
};
e.prototype.GetNextEdge=function(){
return this.m_nextEdge
};
e.prototype.GetPrevEdge=function(){
return this.m_prevEdge
};
e.prototype.Support=function(b,c,d){
void 0===c&&(c=0);
void 0===d&&(d=0);
var e=b.R,g=b.position.x+(e.col1.x*this.m_coreV1.x+e.col2.x*this.m_coreV1.y),f=b.position.y+(e.col1.y*this.m_coreV1.x+
e.col2.y*this.m_coreV1.y),j=b.position.x+(e.col1.x*this.m_coreV2.x+e.col2.x*this.m_coreV2.y);
b=b.position.y+(e.col1.y*this.m_coreV2.x+e.col2.y*this.m_coreV2.y);
g*c+f*d>j*c+b*d?(this.s_supportVec.x=g,this.s_supportVec.y=f):(this.s_supportVec.x=j,this.s_supportVec.y=b);
return this.s_supportVec
};
e.prototype.b2EdgeShape=function(c,d){
this.__super.b2Shape.call(this);
this.m_type=p.e_edgeShape;
this.m_nextEdge=this.m_prevEdge=null;
this.m_v1=c;
this.m_v2=d;
this.m_direction.Set(this.m_v2.x-this.m_v1.x,this.m_v2.y-
this.m_v1.y);
this.m_length=this.m_direction.Normalize();
this.m_normal.Set(this.m_direction.y,-this.m_direction.x);
this.m_coreV1.Set(-b.b2_toiSlop*(this.m_normal.x-this.m_direction.x)+this.m_v1.x,-b.b2_toiSlop*(this.m_normal.y-this.m_direction.y)+this.m_v1.y);
this.m_coreV2.Set(-b.b2_toiSlop*(this.m_normal.x+this.m_direction.x)+this.m_v2.x,-b.b2_toiSlop*(this.m_normal.y+this.m_direction.y)+this.m_v2.y);
this.m_cornerDir1=this.m_normal;
this.m_cornerDir2.Set(-this.m_normal.x,-this.m_normal.y)
};
e.prototype.SetPrevEdge=
function(b,c,d,e){
this.m_prevEdge=b;
this.m_coreV1=c;
this.m_cornerDir1=d;
this.m_cornerConvex1=e
};
e.prototype.SetNextEdge=function(b,c,d,e){
this.m_nextEdge=b;
this.m_coreV2=c;
this.m_cornerDir2=d;
this.m_cornerConvex2=e
};
f.b2MassData=function(){
this.mass=0;
this.center=new u(0,0);
this.I=0
};
Box2D.inherit(j,Box2D.Collision.Shapes.b2Shape);
j.prototype.__super=Box2D.Collision.Shapes.b2Shape.prototype;
j.b2PolygonShape=function(){
Box2D.Collision.Shapes.b2Shape.b2Shape.apply(this,arguments)
};
j.prototype.Copy=
function(){
var b=new j;
b.Set(this);
return b
};
j.prototype.Set=function(b){
this.__super.Set.call(this,b);
if(Box2D.is(b,j)){
b=b instanceof j?b:null;
this.m_centroid.SetV(b.m_centroid);
this.m_vertexCount=b.m_vertexCount;
this.Reserve(this.m_vertexCount);
for(var c=0;
c<this.m_vertexCount;
c++)this.m_vertices[c].SetV(b.m_vertices[c]),this.m_normals[c].SetV(b.m_normals[c])
}
};
j.prototype.SetAsArray=function(b,c){
void 0===c&&(c=0);
for(var d=new Vector,e=0,g,e=0;
e<b.length;
++e)g=b[e],d.push(g);
this.SetAsVector(d,
c)
};
j.AsArray=function(b,c){
void 0===c&&(c=0);
var d=new j;
d.SetAsArray(b,c);
return d
};
j.prototype.SetAsVector=function(c,d){
void 0===d&&(d=0);
0==d&&(d=c.length);
b.b2Assert(2<=d);
this.m_vertexCount=d;
this.Reserve(d);
for(var e=0,e=0;
e<this.m_vertexCount;
e++)this.m_vertices[e].SetV(c[e]);
for(e=0;
e<this.m_vertexCount;
++e){
var f=parseInt(e),n=parseInt(e+1<this.m_vertexCount?e+1:0),f=g.SubtractVV(this.m_vertices[n],this.m_vertices[f]);
b.b2Assert(f.LengthSquared()>Number.MIN_VALUE);
this.m_normals[e].SetV(g.CrossVF(f,
1));
this.m_normals[e].Normalize()
}this.m_centroid=j.ComputeCentroid(this.m_vertices,this.m_vertexCount)
};
j.AsVector=function(b,c){
void 0===c&&(c=0);
var d=new j;
d.SetAsVector(b,c);
return d
};
j.prototype.SetAsBox=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
this.m_vertexCount=4;
this.Reserve(4);
this.m_vertices[0].Set(-b,-c);
this.m_vertices[1].Set(b,-c);
this.m_vertices[2].Set(b,c);
this.m_vertices[3].Set(-b,c);
this.m_normals[0].Set(0,-1);
this.m_normals[1].Set(1,0);
this.m_normals[2].Set(0,1);
this.m_normals[3].Set(-1,
0);
this.m_centroid.SetZero()
};
j.AsBox=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
var d=new j;
d.SetAsBox(b,c);
return d
};
j.prototype.SetAsOrientedBox=function(b,c,d,e){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===d&&(d=null);
void 0===e&&(e=0);
this.m_vertexCount=4;
this.Reserve(4);
this.m_vertices[0].Set(-b,-c);
this.m_vertices[1].Set(b,-c);
this.m_vertices[2].Set(b,c);
this.m_vertices[3].Set(-b,c);
this.m_normals[0].Set(0,-1);
this.m_normals[1].Set(1,0);
this.m_normals[2].Set(0,1);
this.m_normals[3].Set(-1,
0);
this.m_centroid=d;
b=new x;
b.position=d;
b.R.Set(e);
for(d=0;
d<this.m_vertexCount;
++d)this.m_vertices[d]=g.MulX(b,this.m_vertices[d]),this.m_normals[d]=g.MulMV(b.R,this.m_normals[d])
};
j.AsOrientedBox=function(b,c,d,e){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===d&&(d=null);
void 0===e&&(e=0);
var g=new j;
g.SetAsOrientedBox(b,c,d,e);
return g
};
j.prototype.SetAsEdge=function(b,c){
this.m_vertexCount=2;
this.Reserve(2);
this.m_vertices[0].SetV(b);
this.m_vertices[1].SetV(c);
this.m_centroid.x=0.5*(b.x+c.x);

this.m_centroid.y=0.5*(b.y+c.y);
this.m_normals[0]=g.CrossVF(g.SubtractVV(c,b),1);
this.m_normals[0].Normalize();
this.m_normals[1].x=-this.m_normals[0].x;
this.m_normals[1].y=-this.m_normals[0].y
};
j.AsEdge=function(b,c){
var d=new j;
d.SetAsEdge(b,c);
return d
};
j.prototype.TestPoint=function(b,c){
var d;
d=b.R;
for(var e=c.x-b.position.x,g=c.y-b.position.y,f=e*d.col1.x+g*d.col1.y,j=e*d.col2.x+g*d.col2.y,n=0;
n<this.m_vertexCount;
++n)if(d=this.m_vertices[n],e=f-d.x,g=j-d.y,d=this.m_normals[n],0<d.x*e+d.y*g)return!1;

return!0
};
j.prototype.RayCast=function(b,c,d){
var e=0,g=c.maxFraction,f=0,j=0,n,p,f=c.p1.x-d.position.x,j=c.p1.y-d.position.y;
n=d.R;
var u=f*n.col1.x+j*n.col1.y,x=f*n.col2.x+j*n.col2.y,f=c.p2.x-d.position.x,j=c.p2.y-d.position.y;
n=d.R;
c=f*n.col1.x+j*n.col1.y-u;
n=f*n.col2.x+j*n.col2.y-x;
for(var z=-1,s=0;
s<this.m_vertexCount;
++s){
p=this.m_vertices[s];
f=p.x-u;
j=p.y-x;
p=this.m_normals[s];
f=p.x*f+p.y*j;
j=p.x*c+p.y*n;
if(0==j){
if(0>f)return!1
}else 0>j&&f<e*j?(e=f/j,z=s):0<j&&f<g*j&&(g=f/j);
if(g<e-Number.MIN_VALUE)return!1
}return 0<=
z?(b.fraction=e,n=d.R,p=this.m_normals[z],b.normal.x=n.col1.x*p.x+n.col2.x*p.y,b.normal.y=n.col1.y*p.x+n.col2.y*p.y,!0):!1
};
j.prototype.ComputeAABB=function(b,c){
for(var d=c.R,e=this.m_vertices[0],g=c.position.x+(d.col1.x*e.x+d.col2.x*e.y),f=c.position.y+(d.col1.y*e.x+d.col2.y*e.y),j=g,n=f,p=1;
p<this.m_vertexCount;
++p)var e=this.m_vertices[p],u=c.position.x+(d.col1.x*e.x+d.col2.x*e.y),e=c.position.y+(d.col1.y*e.x+d.col2.y*e.y),g=g<u?g:u,f=f<e?f:e,j=j>u?j:u,n=n>e?n:e;
b.lowerBound.x=g-this.m_radius;

b.lowerBound.y=f-this.m_radius;
b.upperBound.x=j+this.m_radius;
b.upperBound.y=n+this.m_radius
};
j.prototype.ComputeMass=function(b,c){
void 0===c&&(c=0);
if(2==this.m_vertexCount)b.center.x=0.5*(this.m_vertices[0].x+this.m_vertices[1].x),b.center.y=0.5*(this.m_vertices[0].y+this.m_vertices[1].y),b.mass=0,b.I=0;
else{
for(var d=0,e=0,g=0,f=0,j=1/3,n=0;
n<this.m_vertexCount;
++n)var p=this.m_vertices[n],u=n+1<this.m_vertexCount?this.m_vertices[parseInt(n+1)]:this.m_vertices[0],x=p.x-0,z=p.y-0,s=u.x-0,v=u.y-
0,E=x*v-z*s,B=0.5*E,g=g+B,d=d+B*j*(0+p.x+u.x),e=e+B*j*(0+p.y+u.y),p=x,f=f+E*(j*(0.25*(p*p+s*p+s*s)+(0*p+0*s))+0+(j*(0.25*(z*z+v*z+v*v)+(0*z+0*v))+0));
b.mass=c*g;
b.center.Set(d*(1/g),e*(1/g));
b.I=c*f
}
};
j.prototype.ComputeSubmergedArea=function(b,c,d,e){
void 0===c&&(c=0);
var j=g.MulTMV(d.R,b),n=c-g.Dot(b,d.position),p=new Vector_a2j_Number,z=0,x=-1;
c=-1;
var y=!1;
for(b=b=0;
b<this.m_vertexCount;
++b){
p[b]=g.Dot(j,this.m_vertices[b])-n;
var A=p[b]<-Number.MIN_VALUE;
0<b&&(A?y||(x=b-1,z++):y&&(c=b-1,z++));

y=A
}switch(z){
case 0:return y?(b=new f,this.ComputeMass(b,1),e.SetV(g.MulX(d,b.center)),b.mass):0;
case 1:-1==x?x=this.m_vertexCount-1:c=this.m_vertexCount-1
}b=parseInt((x+1)%this.m_vertexCount);
j=parseInt((c+1)%this.m_vertexCount);
n=(0-p[x])/(p[b]-p[x]);
p=(0-p[c])/(p[j]-p[c]);
x=new u(this.m_vertices[x].x*(1-n)+this.m_vertices[b].x*n,this.m_vertices[x].y*(1-n)+this.m_vertices[b].y*n);
c=new u(this.m_vertices[c].x*(1-p)+this.m_vertices[j].x*p,this.m_vertices[c].y*(1-p)+this.m_vertices[j].y*p);
p=0;
n=
new u;
for(z=this.m_vertices[b];
b!=j;
)b=(b+1)%this.m_vertexCount,y=b==j?c:this.m_vertices[b],A=0.5*((z.x-x.x)*(y.y-x.y)-(z.y-x.y)*(y.x-x.x)),p+=A,n.x+=A*(x.x+z.x+y.x)/3,n.y+=A*(x.y+z.y+y.y)/3,z=y;
n.Multiply(1/p);
e.SetV(g.MulX(d,n));
return p
};
j.prototype.GetVertexCount=function(){
return this.m_vertexCount
};
j.prototype.GetVertices=function(){
return this.m_vertices
};
j.prototype.GetNormals=function(){
return this.m_normals
};
j.prototype.GetSupport=function(b){
for(var c=0,d=this.m_vertices[0].x*b.x+this.m_vertices[0].y*
b.y,e=1;
e<this.m_vertexCount;
++e){
var g=this.m_vertices[e].x*b.x+this.m_vertices[e].y*b.y;
g>d&&(c=e,d=g)
}return c
};
j.prototype.GetSupportVertex=function(b){
for(var c=0,d=this.m_vertices[0].x*b.x+this.m_vertices[0].y*b.y,e=1;
e<this.m_vertexCount;
++e){
var g=this.m_vertices[e].x*b.x+this.m_vertices[e].y*b.y;
g>d&&(c=e,d=g)
}return this.m_vertices[c]
};
j.prototype.Validate=function(){
return!1
};
j.prototype.b2PolygonShape=function(){
this.__super.b2Shape.call(this);
this.m_type=p.e_polygonShape;
this.m_centroid=
new u;
this.m_vertices=new Vector;
this.m_normals=new Vector
};
j.prototype.Reserve=function(b){
void 0===b&&(b=0);
for(var c=parseInt(this.m_vertices.length);
c<b;
c++)this.m_vertices[c]=new u,this.m_normals[c]=new u
};
j.ComputeCentroid=function(b,c){
void 0===c&&(c=0);
for(var d=new u,e=0,g=1/3,f=0;
f<c;
++f){
var j=b[f],n=f+1<c?b[parseInt(f+1)]:b[0],p=0.5*((j.x-0)*(n.y-0)-(j.y-0)*(n.x-0)),e=e+p;
d.x+=p*g*(0+j.x+n.x);
d.y+=p*g*(0+j.y+n.y)
}d.x*=1/e;
d.y*=1/e;
return d
};
j.ComputeOBB=function(b,c,d){
void 0===d&&(d=
0);
for(var e=0,g=new Vector(d+1),e=0;
e<d;
++e)g[e]=c[e];
g[d]=g[0];
c=Number.MAX_VALUE;
for(e=1;
e<=d;
++e){
for(var f=g[parseInt(e-1)],j=g[e].x-f.x,n=g[e].y-f.y,p=Math.sqrt(j*j+n*n),j=j/p,n=n/p,x=-n,u=j,z=p=Number.MAX_VALUE,s=-Number.MAX_VALUE,v=-Number.MAX_VALUE,E=0;
E<d;
++E){
var B=g[E].x-f.x,L=g[E].y-f.y,H=j*B+n*L,B=x*B+u*L;
H<p&&(p=H);
B<z&&(z=B);
H>s&&(s=H);
B>v&&(v=B)
}E=(s-p)*(v-z);
E<0.95*c&&(c=E,b.R.col1.x=j,b.R.col1.y=n,b.R.col2.x=x,b.R.col2.y=u,j=0.5*(p+s),n=0.5*(z+v),x=b.R,b.center.x=f.x+(x.col1.x*
j+x.col2.x*n),b.center.y=f.y+(x.col1.y*j+x.col2.y*n),b.extents.x=0.5*(s-p),b.extents.y=0.5*(v-z))
}
};
Box2D.postDefs.push(function(){
Box2D.Collision.Shapes.b2PolygonShape.s_mat=new n
});
p.b2Shape=function(){

};
p.prototype.Copy=function(){
return null
};
p.prototype.Set=function(b){
this.m_radius=b.m_radius
};
p.prototype.GetType=function(){
return this.m_type
};
p.prototype.TestPoint=function(){
return!1
};
p.prototype.RayCast=function(){
return!1
};
p.prototype.ComputeAABB=function(){

};
p.prototype.ComputeMass=function(){

};

p.prototype.ComputeSubmergedArea=function(){
return 0
};
p.TestOverlap=function(b,c,d,e){
var g=new z;
g.proxyA=new F;
g.proxyA.Set(b);
g.proxyB=new F;
g.proxyB.Set(d);
g.transformA=c;
g.transformB=e;
g.useRadii=!0;
b=new G;
b.count=0;
c=new A;
y.Distance(c,b,g);
return c.distance<10*Number.MIN_VALUE
};
p.prototype.b2Shape=function(){
this.m_type=p.e_unknownShape;
this.m_radius=b.b2_linearSlop
};
Box2D.postDefs.push(function(){
Box2D.Collision.Shapes.b2Shape.e_unknownShape=-1;
Box2D.Collision.Shapes.b2Shape.e_circleShape=
0;
Box2D.Collision.Shapes.b2Shape.e_polygonShape=1;
Box2D.Collision.Shapes.b2Shape.e_edgeShape=2;
Box2D.Collision.Shapes.b2Shape.e_shapeTypeCount=3;
Box2D.Collision.Shapes.b2Shape.e_hitCollide=1;
Box2D.Collision.Shapes.b2Shape.e_missCollide=0;
Box2D.Collision.Shapes.b2Shape.e_startsInsideCollide=-1
})
})();

(function(){
var b=Box2D.Common.b2Color,c=Box2D.Common.b2Settings,d=Box2D.Common.Math.b2Math;
b.b2Color=function(){
this._b=this._g=this._r=0
};
b.prototype.b2Color=function(b,c,j){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===j&&(j=0);
this._r=Box2D.parseUInt(255*d.Clamp(b,0,1));
this._g=Box2D.parseUInt(255*d.Clamp(c,0,1));
this._b=Box2D.parseUInt(255*d.Clamp(j,0,1))
};
b.prototype.Set=function(b,c,j){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===j&&(j=0);
this._r=Box2D.parseUInt(255*d.Clamp(b,0,1));
this._g=
Box2D.parseUInt(255*d.Clamp(c,0,1));
this._b=Box2D.parseUInt(255*d.Clamp(j,0,1))
};
Object.defineProperty(b.prototype,"r",{
enumerable:!1,configurable:!0,set:function(b){
void 0===b&&(b=0);
this._r=Box2D.parseUInt(255*d.Clamp(b,0,1))
}
});
Object.defineProperty(b.prototype,"g",{
enumerable:!1,configurable:!0,set:function(b){
void 0===b&&(b=0);
this._g=Box2D.parseUInt(255*d.Clamp(b,0,1))
}
});
Object.defineProperty(b.prototype,"b",{
enumerable:!1,configurable:!0,set:function(b){
void 0===b&&(b=0);
this._b=Box2D.parseUInt(255*
d.Clamp(b,0,1))
}
});
Object.defineProperty(b.prototype,"color",{
enumerable:!1,configurable:!0,get:function(){
return this._r<<16|this._g<<8|this._b
}
});
c.b2Settings=function(){

};
c.b2MixFriction=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
return Math.sqrt(b*c)
};
c.b2MixRestitution=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
return b>c?b:c
};
c.b2Assert=function(b){
if(!b)throw"Assertion Failed";

};
Box2D.postDefs.push(function(){
Box2D.Common.b2Settings.VERSION="2.1alpha";
Box2D.Common.b2Settings.USHRT_MAX=
65535;
Box2D.Common.b2Settings.b2_pi=Math.PI;
Box2D.Common.b2Settings.b2_maxManifoldPoints=2;
Box2D.Common.b2Settings.b2_aabbExtension=0.1;
Box2D.Common.b2Settings.b2_aabbMultiplier=2;
Box2D.Common.b2Settings.b2_polygonRadius=2*c.b2_linearSlop;
Box2D.Common.b2Settings.b2_linearSlop=0.0050;
Box2D.Common.b2Settings.b2_angularSlop=2/180*c.b2_pi;
Box2D.Common.b2Settings.b2_toiSlop=8*c.b2_linearSlop;
Box2D.Common.b2Settings.b2_maxTOIContactsPerIsland=32;
Box2D.Common.b2Settings.b2_maxTOIJointsPerIsland=32;
Box2D.Common.b2Settings.b2_velocityThreshold=
1;
Box2D.Common.b2Settings.b2_maxLinearCorrection=0.2;
Box2D.Common.b2Settings.b2_maxAngularCorrection=8/180*c.b2_pi;
Box2D.Common.b2Settings.b2_maxTranslation=2;
Box2D.Common.b2Settings.b2_maxTranslationSquared=c.b2_maxTranslation*c.b2_maxTranslation;
Box2D.Common.b2Settings.b2_maxRotation=0.5*c.b2_pi;
Box2D.Common.b2Settings.b2_maxRotationSquared=c.b2_maxRotation*c.b2_maxRotation;
Box2D.Common.b2Settings.b2_contactBaumgarte=0.2;
Box2D.Common.b2Settings.b2_timeToSleep=0.5;
Box2D.Common.b2Settings.b2_linearSleepTolerance=
0.01;
Box2D.Common.b2Settings.b2_angularSleepTolerance=2/180*c.b2_pi
})
})();

(function(){
var b=Box2D.Common.Math.b2Mat22,c=Box2D.Common.Math.b2Mat33,d=Box2D.Common.Math.b2Math,e=Box2D.Common.Math.b2Sweep,f=Box2D.Common.Math.b2Transform,j=Box2D.Common.Math.b2Vec2,p=Box2D.Common.Math.b2Vec3;
b.b2Mat22=function(){
this.col1=new j;
this.col2=new j
};
b.prototype.b2Mat22=function(){
this.SetIdentity()
};
b.FromAngle=function(c){
void 0===c&&(c=0);
var d=new b;
d.Set(c);
return d
};
b.FromVV=function(c,d){
var e=new b;
e.SetVV(c,d);
return e
};
b.prototype.Set=function(b){
void 0===b&&(b=0);
var c=
Math.cos(b);
b=Math.sin(b);
this.col1.x=c;
this.col2.x=-b;
this.col1.y=b;
this.col2.y=c
};
b.prototype.SetVV=function(b,c){
this.col1.SetV(b);
this.col2.SetV(c)
};
b.prototype.Copy=function(){
var c=new b;
c.SetM(this);
return c
};
b.prototype.SetM=function(b){
this.col1.SetV(b.col1);
this.col2.SetV(b.col2)
};
b.prototype.AddM=function(b){
this.col1.x+=b.col1.x;
this.col1.y+=b.col1.y;
this.col2.x+=b.col2.x;
this.col2.y+=b.col2.y
};
b.prototype.SetIdentity=function(){
this.col1.x=1;
this.col2.x=0;
this.col1.y=0;
this.col2.y=1
};

b.prototype.SetZero=function(){
this.col1.x=0;
this.col2.x=0;
this.col1.y=0;
this.col2.y=0
};
b.prototype.GetAngle=function(){
return Math.atan2(this.col1.y,this.col1.x)
};
b.prototype.GetInverse=function(b){
var c=this.col1.x,d=this.col2.x,e=this.col1.y,f=this.col2.y,j=c*f-d*e;
0!=j&&(j=1/j);
b.col1.x=j*f;
b.col2.x=-j*d;
b.col1.y=-j*e;
b.col2.y=j*c;
return b
};
b.prototype.Solve=function(b,c,d){
void 0===c&&(c=0);
void 0===d&&(d=0);
var e=this.col1.x,f=this.col2.x,j=this.col1.y,p=this.col2.y,F=e*p-f*j;
0!=F&&(F=1/F);

b.x=F*(p*c-f*d);
b.y=F*(e*d-j*c);
return b
};
b.prototype.Abs=function(){
this.col1.Abs();
this.col2.Abs()
};
c.b2Mat33=function(){
this.col1=new p;
this.col2=new p;
this.col3=new p
};
c.prototype.b2Mat33=function(b,c,d){
void 0===b&&(b=null);
void 0===c&&(c=null);
void 0===d&&(d=null);
!b&&!c&&!d?(this.col1.SetZero(),this.col2.SetZero(),this.col3.SetZero()):(this.col1.SetV(b),this.col2.SetV(c),this.col3.SetV(d))
};
c.prototype.SetVVV=function(b,c,d){
this.col1.SetV(b);
this.col2.SetV(c);
this.col3.SetV(d)
};
c.prototype.Copy=
function(){
return new c(this.col1,this.col2,this.col3)
};
c.prototype.SetM=function(b){
this.col1.SetV(b.col1);
this.col2.SetV(b.col2);
this.col3.SetV(b.col3)
};
c.prototype.AddM=function(b){
this.col1.x+=b.col1.x;
this.col1.y+=b.col1.y;
this.col1.z+=b.col1.z;
this.col2.x+=b.col2.x;
this.col2.y+=b.col2.y;
this.col2.z+=b.col2.z;
this.col3.x+=b.col3.x;
this.col3.y+=b.col3.y;
this.col3.z+=b.col3.z
};
c.prototype.SetIdentity=function(){
this.col1.x=1;
this.col2.x=0;
this.col3.x=0;
this.col1.y=0;
this.col2.y=1;
this.col3.y=0;

this.col1.z=0;
this.col2.z=0;
this.col3.z=1
};
c.prototype.SetZero=function(){
this.col1.x=0;
this.col2.x=0;
this.col3.x=0;
this.col1.y=0;
this.col2.y=0;
this.col3.y=0;
this.col1.z=0;
this.col2.z=0;
this.col3.z=0
};
c.prototype.Solve22=function(b,c,d){
void 0===c&&(c=0);
void 0===d&&(d=0);
var e=this.col1.x,f=this.col2.x,j=this.col1.y,p=this.col2.y,F=e*p-f*j;
0!=F&&(F=1/F);
b.x=F*(p*c-f*d);
b.y=F*(e*d-j*c);
return b
};
c.prototype.Solve33=function(b,c,d,e){
void 0===c&&(c=0);
void 0===d&&(d=0);
void 0===e&&(e=0);
var f=this.col1.x,
j=this.col1.y,p=this.col1.z,F=this.col2.x,G=this.col2.y,t=this.col2.z,J=this.col3.x,C=this.col3.y,O=this.col3.z,K=f*(G*O-t*C)+j*(t*J-F*O)+p*(F*C-G*J);
0!=K&&(K=1/K);
b.x=K*(c*(G*O-t*C)+d*(t*J-F*O)+e*(F*C-G*J));
b.y=K*(f*(d*O-e*C)+j*(e*J-c*O)+p*(c*C-d*J));
b.z=K*(f*(G*e-t*d)+j*(t*c-F*e)+p*(F*d-G*c));
return b
};
d.b2Math=function(){

};
d.IsValid=function(b){
void 0===b&&(b=0);
return isFinite(b)
};
d.Dot=function(b,c){
return b.x*c.x+b.y*c.y
};
d.CrossVV=function(b,c){
return b.x*c.y-b.y*c.x
};
d.CrossVF=function(b,
c){
void 0===c&&(c=0);
return new j(c*b.y,-c*b.x)
};
d.CrossFV=function(b,c){
void 0===b&&(b=0);
return new j(-b*c.y,b*c.x)
};
d.MulMV=function(b,c){
return new j(b.col1.x*c.x+b.col2.x*c.y,b.col1.y*c.x+b.col2.y*c.y)
};
d.MulTMV=function(b,c){
return new j(d.Dot(c,b.col1),d.Dot(c,b.col2))
};
d.MulX=function(b,c){
var e=d.MulMV(b.R,c);
e.x+=b.position.x;
e.y+=b.position.y;
return e
};
d.MulXT=function(b,c){
var e=d.SubtractVV(c,b.position),f=e.x*b.R.col1.x+e.y*b.R.col1.y;
e.y=e.x*b.R.col2.x+e.y*b.R.col2.y;
e.x=f;
return e
};

d.AddVV=function(b,c){
return new j(b.x+c.x,b.y+c.y)
};
d.SubtractVV=function(b,c){
return new j(b.x-c.x,b.y-c.y)
};
d.Distance=function(b,c){
var d=b.x-c.x,e=b.y-c.y;
return Math.sqrt(d*d+e*e)
};
d.DistanceSquared=function(b,c){
var d=b.x-c.x,e=b.y-c.y;
return d*d+e*e
};
d.MulFV=function(b,c){
void 0===b&&(b=0);
return new j(b*c.x,b*c.y)
};
d.AddMM=function(c,e){
return b.FromVV(d.AddVV(c.col1,e.col1),d.AddVV(c.col2,e.col2))
};
d.MulMM=function(c,e){
return b.FromVV(d.MulMV(c,e.col1),d.MulMV(c,e.col2))
};
d.MulTMM=function(c,
e){
var f=new j(d.Dot(c.col1,e.col1),d.Dot(c.col2,e.col1)),p=new j(d.Dot(c.col1,e.col2),d.Dot(c.col2,e.col2));
return b.FromVV(f,p)
};
d.Abs=function(b){
void 0===b&&(b=0);
return 0<b?b:-b
};
d.AbsV=function(b){
return new j(d.Abs(b.x),d.Abs(b.y))
};
d.AbsM=function(c){
return b.FromVV(d.AbsV(c.col1),d.AbsV(c.col2))
};
d.Min=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
return b<c?b:c
};
d.MinV=function(b,c){
return new j(d.Min(b.x,c.x),d.Min(b.y,c.y))
};
d.Max=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);

return b>c?b:c
};
d.MaxV=function(b,c){
return new j(d.Max(b.x,c.x),d.Max(b.y,c.y))
};
d.Clamp=function(b,c,d){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===d&&(d=0);
return b<c?c:b>d?d:b
};
d.ClampV=function(b,c,e){
return d.MaxV(c,d.MinV(b,e))
};
d.Swap=function(b,c){
var d=b[0];
b[0]=c[0];
c[0]=d
};
d.Random=function(){
return 2*Math.random()-1
};
d.RandomRange=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
var d=Math.random();
return(c-b)*d+b
};
d.NextPowerOfTwo=function(b){
void 0===b&&(b=0);
b|=b>>1&2147483647;
b|=
b>>2&1073741823;
b|=b>>4&268435455;
b|=b>>8&16777215;
return(b|b>>16&65535)+1
};
d.IsPowerOfTwo=function(b){
void 0===b&&(b=0);
return 0<b&&0==(b&b-1)
};
Box2D.postDefs.push(function(){
Box2D.Common.Math.b2Math.b2Vec2_zero=new j(0,0);
Box2D.Common.Math.b2Math.b2Mat22_identity=b.FromVV(new j(1,0),new j(0,1));
Box2D.Common.Math.b2Math.b2Transform_identity=new f(d.b2Vec2_zero,d.b2Mat22_identity)
});
e.b2Sweep=function(){
this.localCenter=new j;
this.c0=new j;
this.c=new j
};
e.prototype.Set=function(b){
this.localCenter.SetV(b.localCenter);

this.c0.SetV(b.c0);
this.c.SetV(b.c);
this.a0=b.a0;
this.a=b.a;
this.t0=b.t0
};
e.prototype.Copy=function(){
var b=new e;
b.localCenter.SetV(this.localCenter);
b.c0.SetV(this.c0);
b.c.SetV(this.c);
b.a0=this.a0;
b.a=this.a;
b.t0=this.t0;
return b
};
e.prototype.GetTransform=function(b,c){
void 0===c&&(c=0);
b.position.x=(1-c)*this.c0.x+c*this.c.x;
b.position.y=(1-c)*this.c0.y+c*this.c.y;
b.R.Set((1-c)*this.a0+c*this.a);
var d=b.R;
b.position.x-=d.col1.x*this.localCenter.x+d.col2.x*this.localCenter.y;
b.position.y-=d.col1.y*
this.localCenter.x+d.col2.y*this.localCenter.y
};
e.prototype.Advance=function(b){
void 0===b&&(b=0);
if(this.t0<b&&1-this.t0>Number.MIN_VALUE){
var c=(b-this.t0)/(1-this.t0);
this.c0.x=(1-c)*this.c0.x+c*this.c.x;
this.c0.y=(1-c)*this.c0.y+c*this.c.y;
this.a0=(1-c)*this.a0+c*this.a;
this.t0=b
}
};
f.b2Transform=function(){
this.position=new j;
this.R=new b
};
f.prototype.b2Transform=function(b,c){
void 0===b&&(b=null);
void 0===c&&(c=null);
b&&(this.position.SetV(b),this.R.SetM(c))
};
f.prototype.Initialize=function(b,
c){
this.position.SetV(b);
this.R.SetM(c)
};
f.prototype.SetIdentity=function(){
this.position.SetZero();
this.R.SetIdentity()
};
f.prototype.Set=function(b){
this.position.SetV(b.position);
this.R.SetM(b.R)
};
f.prototype.GetAngle=function(){
return Math.atan2(this.R.col1.y,this.R.col1.x)
};
j.b2Vec2=function(){

};
j.prototype.b2Vec2=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
this.x=b;
this.y=c
};
j.prototype.SetZero=function(){
this.y=this.x=0
};
j.prototype.Set=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);

this.x=b;
this.y=c
};
j.prototype.SetV=function(b){
this.x=b.x;
this.y=b.y
};
j.prototype.GetNegative=function(){
return new j(-this.x,-this.y)
};
j.prototype.NegativeSelf=function(){
this.x=-this.x;
this.y=-this.y
};
j.Make=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
return new j(b,c)
};
j.prototype.Copy=function(){
return new j(this.x,this.y)
};
j.prototype.Add=function(b){
this.x+=b.x;
this.y+=b.y
};
j.prototype.Subtract=function(b){
this.x-=b.x;
this.y-=b.y
};
j.prototype.Multiply=function(b){
void 0===b&&(b=0);
this.x*=
b;
this.y*=b
};
j.prototype.MulM=function(b){
var c=this.x;
this.x=b.col1.x*c+b.col2.x*this.y;
this.y=b.col1.y*c+b.col2.y*this.y
};
j.prototype.MulTM=function(b){
var c=d.Dot(this,b.col1);
this.y=d.Dot(this,b.col2);
this.x=c
};
j.prototype.CrossVF=function(b){
void 0===b&&(b=0);
var c=this.x;
this.x=b*this.y;
this.y=-b*c
};
j.prototype.CrossFV=function(b){
void 0===b&&(b=0);
var c=this.x;
this.x=-b*this.y;
this.y=b*c
};
j.prototype.MinV=function(b){
this.x=this.x<b.x?this.x:b.x;
this.y=this.y<b.y?this.y:b.y
};
j.prototype.MaxV=
function(b){
this.x=this.x>b.x?this.x:b.x;
this.y=this.y>b.y?this.y:b.y
};
j.prototype.Abs=function(){
0>this.x&&(this.x=-this.x);
0>this.y&&(this.y=-this.y)
};
j.prototype.Length=function(){
return Math.sqrt(this.x*this.x+this.y*this.y)
};
j.prototype.LengthSquared=function(){
return this.x*this.x+this.y*this.y
};
j.prototype.Normalize=function(){
var b=Math.sqrt(this.x*this.x+this.y*this.y);
if(b<Number.MIN_VALUE)return 0;
var c=1/b;
this.x*=c;
this.y*=c;
return b
};
j.prototype.IsValid=function(){
return d.IsValid(this.x)&&
d.IsValid(this.y)
};
p.b2Vec3=function(){

};
p.prototype.b2Vec3=function(b,c,d){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===d&&(d=0);
this.x=b;
this.y=c;
this.z=d
};
p.prototype.SetZero=function(){
this.x=this.y=this.z=0
};
p.prototype.Set=function(b,c,d){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===d&&(d=0);
this.x=b;
this.y=c;
this.z=d
};
p.prototype.SetV=function(b){
this.x=b.x;
this.y=b.y;
this.z=b.z
};
p.prototype.GetNegative=function(){
return new p(-this.x,-this.y,-this.z)
};
p.prototype.NegativeSelf=function(){
this.x=
-this.x;
this.y=-this.y;
this.z=-this.z
};
p.prototype.Copy=function(){
return new p(this.x,this.y,this.z)
};
p.prototype.Add=function(b){
this.x+=b.x;
this.y+=b.y;
this.z+=b.z
};
p.prototype.Subtract=function(b){
this.x-=b.x;
this.y-=b.y;
this.z-=b.z
};
p.prototype.Multiply=function(b){
void 0===b&&(b=0);
this.x*=b;
this.y*=b;
this.z*=b
}
})();

(function(){
var b=Box2D.Common.Math.b2Math,c=Box2D.Common.Math.b2Sweep,d=Box2D.Common.Math.b2Transform,e=Box2D.Common.Math.b2Vec2,f=Box2D.Common.b2Color,j=Box2D.Common.b2Settings,p=Box2D.Collision.b2AABB,n=Box2D.Collision.b2ContactPoint,g=Box2D.Collision.b2DynamicTreeBroadPhase,x=Box2D.Collision.b2RayCastInput,u=Box2D.Collision.b2RayCastOutput,y=Box2D.Collision.Shapes.b2CircleShape,z=Box2D.Collision.Shapes.b2EdgeShape,A=Box2D.Collision.Shapes.b2MassData,F=Box2D.Collision.Shapes.b2PolygonShape,G=Box2D.Collision.Shapes.b2Shape,
t=Box2D.Dynamics.b2Body,J=Box2D.Dynamics.b2BodyDef,C=Box2D.Dynamics.b2ContactFilter,O=Box2D.Dynamics.b2ContactImpulse,K=Box2D.Dynamics.b2ContactListener,P=Box2D.Dynamics.b2ContactManager,I=Box2D.Dynamics.b2DebugDraw,V=Box2D.Dynamics.b2DestructionListener,N=Box2D.Dynamics.b2FilterData,Q=Box2D.Dynamics.b2Fixture,X=Box2D.Dynamics.b2FixtureDef,S=Box2D.Dynamics.b2Island,s=Box2D.Dynamics.b2TimeStep,v=Box2D.Dynamics.b2World,E=Box2D.Dynamics.Contacts.b2Contact,B=Box2D.Dynamics.Contacts.b2ContactFactory,L=
Box2D.Dynamics.Contacts.b2ContactSolver,H=Box2D.Dynamics.Joints.b2Joint,T=Box2D.Dynamics.Joints.b2PulleyJoint;
t.b2Body=function(){
this.m_xf=new d;
this.m_sweep=new c;
this.m_linearVelocity=new e;
this.m_force=new e
};
t.prototype.connectEdges=function(c,d,e){
void 0===e&&(e=0);
var f=Math.atan2(d.GetDirectionVector().y,d.GetDirectionVector().x);
e=b.MulFV(Math.tan(0.5*(f-e)),d.GetDirectionVector());
e=b.SubtractVV(e,d.GetNormalVector());
e=b.MulFV(j.b2_toiSlop,e);
e=b.AddVV(e,d.GetVertex1());
var g=b.AddVV(c.GetDirectionVector(),
d.GetDirectionVector());
g.Normalize();
var s=0<b.Dot(c.GetDirectionVector(),d.GetNormalVector());
c.SetNextEdge(d,e,g,s);
d.SetPrevEdge(c,e,g,s);
return f
};
t.prototype.CreateFixture=function(b){
if(!0==this.m_world.IsLocked())return null;
var c=new Q;
c.Create(this,this.m_xf,b);
this.m_flags&t.e_activeFlag&&c.CreateProxy(this.m_world.m_contactManager.m_broadPhase,this.m_xf);
c.m_next=this.m_fixtureList;
this.m_fixtureList=c;
++this.m_fixtureCount;
c.m_body=this;
0<c.m_density&&this.ResetMassData();
this.m_world.m_flags|=
v.e_newFixture;
return c
};
t.prototype.CreateFixture2=function(b,c){
void 0===c&&(c=0);
var d=new X;
d.shape=b;
d.density=c;
return this.CreateFixture(d)
};
t.prototype.DestroyFixture=function(b){
if(!0!=this.m_world.IsLocked()){
for(var c=this.m_fixtureList,d=null;
null!=c;
){
if(c==b){
d?d.m_next=b.m_next:this.m_fixtureList=b.m_next;
break
}d=c;
c=c.m_next
}for(c=this.m_contactList;
c;
){
var d=c.contact,c=c.next,e=d.GetFixtureA(),f=d.GetFixtureB();
(b==e||b==f)&&this.m_world.m_contactManager.Destroy(d)
}this.m_flags&
t.e_activeFlag&&b.DestroyProxy(this.m_world.m_contactManager.m_broadPhase);
b.Destroy();
b.m_body=null;
b.m_next=null;
--this.m_fixtureCount;
this.ResetMassData()
}
};
t.prototype.SetPositionAndAngle=function(b,c){
void 0===c&&(c=0);
var d;
if(!0!=this.m_world.IsLocked()){
this.m_xf.R.Set(c);
this.m_xf.position.SetV(b);
d=this.m_xf.R;
var e=this.m_sweep.localCenter;
this.m_sweep.c.x=d.col1.x*e.x+d.col2.x*e.y;
this.m_sweep.c.y=d.col1.y*e.x+d.col2.y*e.y;
this.m_sweep.c.x+=this.m_xf.position.x;
this.m_sweep.c.y+=this.m_xf.position.y;

this.m_sweep.c0.SetV(this.m_sweep.c);
this.m_sweep.a0=this.m_sweep.a=c;
e=this.m_world.m_contactManager.m_broadPhase;
for(d=this.m_fixtureList;
d;
d=d.m_next)d.Synchronize(e,this.m_xf,this.m_xf);
this.m_world.m_contactManager.FindNewContacts()
}
};
t.prototype.SetTransform=function(b){
this.SetPositionAndAngle(b.position,b.GetAngle())
};
t.prototype.GetTransform=function(){
return this.m_xf
};
t.prototype.GetPosition=function(){
return this.m_xf.position
};
t.prototype.SetPosition=function(b){
this.SetPositionAndAngle(b,
this.GetAngle())
};
t.prototype.GetAngle=function(){
return this.m_sweep.a
};
t.prototype.SetAngle=function(b){
void 0===b&&(b=0);
this.SetPositionAndAngle(this.GetPosition(),b)
};
t.prototype.GetWorldCenter=function(){
return this.m_sweep.c
};
t.prototype.GetLocalCenter=function(){
return this.m_sweep.localCenter
};
t.prototype.SetLinearVelocity=function(b){
this.m_type!=t.b2_staticBody&&this.m_linearVelocity.SetV(b)
};
t.prototype.GetLinearVelocity=function(){
return this.m_linearVelocity
};
t.prototype.SetAngularVelocity=
function(b){
void 0===b&&(b=0);
this.m_type!=t.b2_staticBody&&(this.m_angularVelocity=b)
};
t.prototype.GetAngularVelocity=function(){
return this.m_angularVelocity
};
t.prototype.GetDefinition=function(){
var b=new J;
b.type=this.GetType();
b.allowSleep=(this.m_flags&t.e_allowSleepFlag)==t.e_allowSleepFlag;
b.angle=this.GetAngle();
b.angularDamping=this.m_angularDamping;
b.angularVelocity=this.m_angularVelocity;
b.fixedRotation=(this.m_flags&t.e_fixedRotationFlag)==t.e_fixedRotationFlag;
b.bullet=(this.m_flags&
t.e_bulletFlag)==t.e_bulletFlag;
b.awake=(this.m_flags&t.e_awakeFlag)==t.e_awakeFlag;
b.linearDamping=this.m_linearDamping;
b.linearVelocity.SetV(this.GetLinearVelocity());
b.position=this.GetPosition();
b.userData=this.GetUserData();
return b
};
t.prototype.ApplyForce=function(b,c){
this.m_type==t.b2_dynamicBody&&(!1==this.IsAwake()&&this.SetAwake(!0),this.m_force.x+=b.x,this.m_force.y+=b.y,this.m_torque+=(c.x-this.m_sweep.c.x)*b.y-(c.y-this.m_sweep.c.y)*b.x)
};
t.prototype.ApplyTorque=function(b){
void 0===
b&&(b=0);
this.m_type==t.b2_dynamicBody&&(!1==this.IsAwake()&&this.SetAwake(!0),this.m_torque+=b)
};
t.prototype.ApplyImpulse=function(b,c){
this.m_type==t.b2_dynamicBody&&(!1==this.IsAwake()&&this.SetAwake(!0),this.m_linearVelocity.x+=this.m_invMass*b.x,this.m_linearVelocity.y+=this.m_invMass*b.y,this.m_angularVelocity+=this.m_invI*((c.x-this.m_sweep.c.x)*b.y-(c.y-this.m_sweep.c.y)*b.x))
};
t.prototype.Split=function(c){
for(var d=this.GetLinearVelocity().Copy(),e=this.GetAngularVelocity(),f=this.GetWorldCenter(),
j=this.m_world.CreateBody(this.GetDefinition()),g,s=this.m_fixtureList;
s;
)if(c(s)){
var v=s.m_next;
g?g.m_next=v:this.m_fixtureList=v;
this.m_fixtureCount--;
s.m_next=j.m_fixtureList;
j.m_fixtureList=s;
j.m_fixtureCount++;
s.m_body=j;
s=v
}else g=s,s=s.m_next;
this.ResetMassData();
j.ResetMassData();
g=this.GetWorldCenter();
c=j.GetWorldCenter();
g=b.AddVV(d,b.CrossFV(e,b.SubtractVV(g,f)));
d=b.AddVV(d,b.CrossFV(e,b.SubtractVV(c,f)));
this.SetLinearVelocity(g);
j.SetLinearVelocity(d);
this.SetAngularVelocity(e);
j.SetAngularVelocity(e);

this.SynchronizeFixtures();
j.SynchronizeFixtures();
return j
};
t.prototype.Merge=function(b){
var c;
for(c=b.m_fixtureList;
c;
){
var d=c.m_next;
b.m_fixtureCount--;
c.m_next=this.m_fixtureList;
this.m_fixtureList=c;
this.m_fixtureCount++;
c.m_body=f;
c=d
}e.m_fixtureCount=0;
var e=this,f=b;
e.GetWorldCenter();
f.GetWorldCenter();
e.GetLinearVelocity().Copy();
f.GetLinearVelocity().Copy();
e.GetAngularVelocity();
f.GetAngularVelocity();
e.ResetMassData();
this.SynchronizeFixtures()
};
t.prototype.GetMass=function(){
return this.m_mass
};

t.prototype.GetInertia=function(){
return this.m_I
};
t.prototype.GetMassData=function(b){
b.mass=this.m_mass;
b.I=this.m_I;
b.center.SetV(this.m_sweep.localCenter)
};
t.prototype.SetMassData=function(c){
j.b2Assert(!1==this.m_world.IsLocked());
if(!0!=this.m_world.IsLocked()&&this.m_type==t.b2_dynamicBody){
this.m_invI=this.m_I=this.m_invMass=0;
this.m_mass=c.mass;
0>=this.m_mass&&(this.m_mass=1);
this.m_invMass=1/this.m_mass;
0<c.I&&0==(this.m_flags&t.e_fixedRotationFlag)&&(this.m_I=c.I-this.m_mass*(c.center.x*
c.center.x+c.center.y*c.center.y),this.m_invI=1/this.m_I);
var d=this.m_sweep.c.Copy();
this.m_sweep.localCenter.SetV(c.center);
this.m_sweep.c0.SetV(b.MulX(this.m_xf,this.m_sweep.localCenter));
this.m_sweep.c.SetV(this.m_sweep.c0);
this.m_linearVelocity.x+=this.m_angularVelocity*-(this.m_sweep.c.y-d.y);
this.m_linearVelocity.y+=this.m_angularVelocity*+(this.m_sweep.c.x-d.x)
}
};
t.prototype.ResetMassData=function(){
this.m_invI=this.m_I=this.m_invMass=this.m_mass=0;
this.m_sweep.localCenter.SetZero();
if(!(this.m_type==
t.b2_staticBody||this.m_type==t.b2_kinematicBody)){
for(var c=e.Make(0,0),d=this.m_fixtureList;
d;
d=d.m_next)if(0!=d.m_density){
var f=d.GetMassData();
this.m_mass+=f.mass;
c.x+=f.center.x*f.mass;
c.y+=f.center.y*f.mass;
this.m_I+=f.I
}0<this.m_mass?(this.m_invMass=1/this.m_mass,c.x*=this.m_invMass,c.y*=this.m_invMass):this.m_invMass=this.m_mass=1;
0<this.m_I&&0==(this.m_flags&t.e_fixedRotationFlag)?(this.m_I-=this.m_mass*(c.x*c.x+c.y*c.y),this.m_I*=this.m_inertiaScale,j.b2Assert(0<this.m_I),this.m_invI=1/
this.m_I):this.m_invI=this.m_I=0;
d=this.m_sweep.c.Copy();
this.m_sweep.localCenter.SetV(c);
this.m_sweep.c0.SetV(b.MulX(this.m_xf,this.m_sweep.localCenter));
this.m_sweep.c.SetV(this.m_sweep.c0);
this.m_linearVelocity.x+=this.m_angularVelocity*-(this.m_sweep.c.y-d.y);
this.m_linearVelocity.y+=this.m_angularVelocity*+(this.m_sweep.c.x-d.x)
}
};
t.prototype.GetWorldPoint=function(b){
var c=this.m_xf.R;
b=new e(c.col1.x*b.x+c.col2.x*b.y,c.col1.y*b.x+c.col2.y*b.y);
b.x+=this.m_xf.position.x;
b.y+=this.m_xf.position.y;

return b
};
t.prototype.GetWorldVector=function(c){
return b.MulMV(this.m_xf.R,c)
};
t.prototype.GetLocalPoint=function(c){
return b.MulXT(this.m_xf,c)
};
t.prototype.GetLocalVector=function(c){
return b.MulTMV(this.m_xf.R,c)
};
t.prototype.GetLinearVelocityFromWorldPoint=function(b){
return new e(this.m_linearVelocity.x-this.m_angularVelocity*(b.y-this.m_sweep.c.y),this.m_linearVelocity.y+this.m_angularVelocity*(b.x-this.m_sweep.c.x))
};
t.prototype.GetLinearVelocityFromLocalPoint=function(b){
var c=this.m_xf.R;

b=new e(c.col1.x*b.x+c.col2.x*b.y,c.col1.y*b.x+c.col2.y*b.y);
b.x+=this.m_xf.position.x;
b.y+=this.m_xf.position.y;
return new e(this.m_linearVelocity.x-this.m_angularVelocity*(b.y-this.m_sweep.c.y),this.m_linearVelocity.y+this.m_angularVelocity*(b.x-this.m_sweep.c.x))
};
t.prototype.GetLinearDamping=function(){
return this.m_linearDamping
};
t.prototype.SetLinearDamping=function(b){
void 0===b&&(b=0);
this.m_linearDamping=b
};
t.prototype.GetAngularDamping=function(){
return this.m_angularDamping
};
t.prototype.SetAngularDamping=
function(b){
void 0===b&&(b=0);
this.m_angularDamping=b
};
t.prototype.SetType=function(b){
void 0===b&&(b=0);
if(this.m_type!=b){
this.m_type=b;
this.ResetMassData();
this.m_type==t.b2_staticBody&&(this.m_linearVelocity.SetZero(),this.m_angularVelocity=0);
this.SetAwake(!0);
this.m_force.SetZero();
this.m_torque=0;
for(b=this.m_contactList;
b;
b=b.next)b.contact.FlagForFiltering()
}
};
t.prototype.GetType=function(){
return this.m_type
};
t.prototype.SetBullet=function(b){
this.m_flags=b?this.m_flags|t.e_bulletFlag:this.m_flags&
~t.e_bulletFlag
};
t.prototype.IsBullet=function(){
return(this.m_flags&t.e_bulletFlag)==t.e_bulletFlag
};
t.prototype.SetSleepingAllowed=function(b){
b?this.m_flags|=t.e_allowSleepFlag:(this.m_flags&=~t.e_allowSleepFlag,this.SetAwake(!0))
};
t.prototype.SetAwake=function(b){
b?(this.m_flags|=t.e_awakeFlag,this.m_sleepTime=0):(this.m_flags&=~t.e_awakeFlag,this.m_sleepTime=0,this.m_linearVelocity.SetZero(),this.m_angularVelocity=0,this.m_force.SetZero(),this.m_torque=0)
};
t.prototype.IsAwake=function(){
return(this.m_flags&
t.e_awakeFlag)==t.e_awakeFlag
};
t.prototype.SetFixedRotation=function(b){
this.m_flags=b?this.m_flags|t.e_fixedRotationFlag:this.m_flags&~t.e_fixedRotationFlag;
this.ResetMassData()
};
t.prototype.IsFixedRotation=function(){
return(this.m_flags&t.e_fixedRotationFlag)==t.e_fixedRotationFlag
};
t.prototype.SetActive=function(b){
if(b!=this.IsActive()){
var c;
if(b){
this.m_flags|=t.e_activeFlag;
b=this.m_world.m_contactManager.m_broadPhase;
for(c=this.m_fixtureList;
c;
c=c.m_next)c.CreateProxy(b,this.m_xf)
}else{
this.m_flags&=
~t.e_activeFlag;
b=this.m_world.m_contactManager.m_broadPhase;
for(c=this.m_fixtureList;
c;
c=c.m_next)c.DestroyProxy(b);
for(b=this.m_contactList;
b;
)c=b,b=b.next,this.m_world.m_contactManager.Destroy(c.contact);
this.m_contactList=null
}
}
};
t.prototype.IsActive=function(){
return(this.m_flags&t.e_activeFlag)==t.e_activeFlag
};
t.prototype.IsSleepingAllowed=function(){
return(this.m_flags&t.e_allowSleepFlag)==t.e_allowSleepFlag
};
t.prototype.GetFixtureList=function(){
return this.m_fixtureList
};
t.prototype.GetJointList=
function(){
return this.m_jointList
};
t.prototype.GetControllerList=function(){
return this.m_controllerList
};
t.prototype.GetContactList=function(){
return this.m_contactList
};
t.prototype.GetNext=function(){
return this.m_next
};
t.prototype.GetUserData=function(){
return this.m_userData
};
t.prototype.SetUserData=function(b){
this.m_userData=b
};
t.prototype.GetWorld=function(){
return this.m_world
};
t.prototype.b2Body=function(b,c){
this.m_flags=0;
b.bullet&&(this.m_flags|=t.e_bulletFlag);
b.fixedRotation&&(this.m_flags|=
t.e_fixedRotationFlag);
b.allowSleep&&(this.m_flags|=t.e_allowSleepFlag);
b.awake&&(this.m_flags|=t.e_awakeFlag);
b.active&&(this.m_flags|=t.e_activeFlag);
this.m_world=c;
this.m_xf.position.SetV(b.position);
this.m_xf.R.Set(b.angle);
this.m_sweep.localCenter.SetZero();
this.m_sweep.t0=1;
this.m_sweep.a0=this.m_sweep.a=b.angle;
var d=this.m_xf.R,e=this.m_sweep.localCenter;
this.m_sweep.c.x=d.col1.x*e.x+d.col2.x*e.y;
this.m_sweep.c.y=d.col1.y*e.x+d.col2.y*e.y;
this.m_sweep.c.x+=this.m_xf.position.x;
this.m_sweep.c.y+=
this.m_xf.position.y;
this.m_sweep.c0.SetV(this.m_sweep.c);
this.m_contactList=this.m_controllerList=this.m_jointList=null;
this.m_controllerCount=0;
this.m_next=this.m_prev=null;
this.m_linearVelocity.SetV(b.linearVelocity);
this.m_angularVelocity=b.angularVelocity;
this.m_linearDamping=b.linearDamping;
this.m_angularDamping=b.angularDamping;
this.m_force.Set(0,0);
this.m_sleepTime=this.m_torque=0;
this.m_type=b.type;
this.m_invMass=this.m_type==t.b2_dynamicBody?this.m_mass=1:this.m_mass=0;
this.m_invI=this.m_I=
0;
this.m_inertiaScale=b.inertiaScale;
this.m_userData=b.userData;
this.m_fixtureList=null;
this.m_fixtureCount=0
};
t.prototype.SynchronizeFixtures=function(){
var b=t.s_xf1;
b.R.Set(this.m_sweep.a0);
var c=b.R,d=this.m_sweep.localCenter;
b.position.x=this.m_sweep.c0.x-(c.col1.x*d.x+c.col2.x*d.y);
b.position.y=this.m_sweep.c0.y-(c.col1.y*d.x+c.col2.y*d.y);
d=this.m_world.m_contactManager.m_broadPhase;
for(c=this.m_fixtureList;
c;
c=c.m_next)c.Synchronize(d,b,this.m_xf)
};
t.prototype.SynchronizeTransform=function(){
this.m_xf.R.Set(this.m_sweep.a);

var b=this.m_xf.R,c=this.m_sweep.localCenter;
this.m_xf.position.x=this.m_sweep.c.x-(b.col1.x*c.x+b.col2.x*c.y);
this.m_xf.position.y=this.m_sweep.c.y-(b.col1.y*c.x+b.col2.y*c.y)
};
t.prototype.ShouldCollide=function(b){
if(this.m_type!=t.b2_dynamicBody&&b.m_type!=t.b2_dynamicBody)return!1;
for(var c=this.m_jointList;
c;
c=c.next)if(c.other==b&&!1==c.joint.m_collideConnected)return!1;
return!0
};
t.prototype.Advance=function(b){
void 0===b&&(b=0);
this.m_sweep.Advance(b);
this.m_sweep.c.SetV(this.m_sweep.c0);
this.m_sweep.a=
this.m_sweep.a0;
this.SynchronizeTransform()
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.b2Body.s_xf1=new d;
Box2D.Dynamics.b2Body.e_islandFlag=1;
Box2D.Dynamics.b2Body.e_awakeFlag=2;
Box2D.Dynamics.b2Body.e_allowSleepFlag=4;
Box2D.Dynamics.b2Body.e_bulletFlag=8;
Box2D.Dynamics.b2Body.e_fixedRotationFlag=16;
Box2D.Dynamics.b2Body.e_activeFlag=32;
Box2D.Dynamics.b2Body.b2_staticBody=0;
Box2D.Dynamics.b2Body.b2_kinematicBody=1;
Box2D.Dynamics.b2Body.b2_dynamicBody=2
});
J.b2BodyDef=function(){
this.position=
new e;
this.linearVelocity=new e
};
J.prototype.b2BodyDef=function(){
this.userData=null;
this.position.Set(0,0);
this.angle=0;
this.linearVelocity.Set(0,0);
this.angularDamping=this.linearDamping=this.angularVelocity=0;
this.awake=this.allowSleep=!0;
this.bullet=this.fixedRotation=!1;
this.type=t.b2_staticBody;
this.active=!0;
this.inertiaScale=1
};
C.b2ContactFilter=function(){

};
C.prototype.ShouldCollide=function(b,c){
var d=b.GetFilterData(),e=c.GetFilterData();
return d.groupIndex==e.groupIndex&&0!=d.groupIndex?
0<d.groupIndex:0!=(d.maskBits&e.categoryBits)&&0!=(d.categoryBits&e.maskBits)
};
C.prototype.RayCollide=function(b,c){
return!b?!0:this.ShouldCollide(b instanceof Q?b:null,c)
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.b2ContactFilter.b2_defaultFilter=new C
});
O.b2ContactImpulse=function(){
this.normalImpulses=new Vector_a2j_Number(j.b2_maxManifoldPoints);
this.tangentImpulses=new Vector_a2j_Number(j.b2_maxManifoldPoints)
};
K.b2ContactListener=function(){

};
K.prototype.BeginContact=function(){

};
K.prototype.EndContact=
function(){

};
K.prototype.PreSolve=function(){

};
K.prototype.PostSolve=function(){

};
Box2D.postDefs.push(function(){
Box2D.Dynamics.b2ContactListener.b2_defaultListener=new K
});
P.b2ContactManager=function(){

};
P.prototype.b2ContactManager=function(){
this.m_world=null;
this.m_contactCount=0;
this.m_contactFilter=C.b2_defaultFilter;
this.m_contactListener=K.b2_defaultListener;
this.m_contactFactory=new B(this.m_allocator);
this.m_broadPhase=new g
};
P.prototype.AddPair=function(b,c){
var d=b instanceof Q?b:null,
e=c instanceof Q?c:null,f=d.GetBody(),j=e.GetBody();
if(f!=j){
for(var g=j.GetContactList();
g;
){
if(g.other==f){
var s=g.contact.GetFixtureA(),v=g.contact.GetFixtureB();
if(s==d&&v==e||s==e&&v==d)return
}g=g.next
}!1!=j.ShouldCollide(f)&&!1!=this.m_contactFilter.ShouldCollide(d,e)&&(g=this.m_contactFactory.Create(d,e),d=g.GetFixtureA(),e=g.GetFixtureB(),f=d.m_body,j=e.m_body,g.m_prev=null,g.m_next=this.m_world.m_contactList,null!=this.m_world.m_contactList&&(this.m_world.m_contactList.m_prev=g),this.m_world.m_contactList=
g,g.m_nodeA.contact=g,g.m_nodeA.other=j,g.m_nodeA.prev=null,g.m_nodeA.next=f.m_contactList,null!=f.m_contactList&&(f.m_contactList.prev=g.m_nodeA),f.m_contactList=g.m_nodeA,g.m_nodeB.contact=g,g.m_nodeB.other=f,g.m_nodeB.prev=null,g.m_nodeB.next=j.m_contactList,null!=j.m_contactList&&(j.m_contactList.prev=g.m_nodeB),j.m_contactList=g.m_nodeB,++this.m_world.m_contactCount)
}
};
P.prototype.FindNewContacts=function(){
this.m_broadPhase.UpdatePairs(Box2D.generateCallback(this,this.AddPair))
};
P.prototype.Destroy=
function(b){
var c=b.GetFixtureA(),d=b.GetFixtureB(),c=c.GetBody(),d=d.GetBody();
b.IsTouching()&&this.m_contactListener.EndContact(b);
b.m_prev&&(b.m_prev.m_next=b.m_next);
b.m_next&&(b.m_next.m_prev=b.m_prev);
b==this.m_world.m_contactList&&(this.m_world.m_contactList=b.m_next);
b.m_nodeA.prev&&(b.m_nodeA.prev.next=b.m_nodeA.next);
b.m_nodeA.next&&(b.m_nodeA.next.prev=b.m_nodeA.prev);
b.m_nodeA==c.m_contactList&&(c.m_contactList=b.m_nodeA.next);
b.m_nodeB.prev&&(b.m_nodeB.prev.next=b.m_nodeB.next);
b.m_nodeB.next&&
(b.m_nodeB.next.prev=b.m_nodeB.prev);
b.m_nodeB==d.m_contactList&&(d.m_contactList=b.m_nodeB.next);
this.m_contactFactory.Destroy(b);
--this.m_contactCount
};
P.prototype.Collide=function(){
for(var b=this.m_world.m_contactList;
b;
){
var c=b.GetFixtureA(),d=b.GetFixtureB(),e=c.GetBody(),f=d.GetBody();
if(!1==e.IsAwake()&&!1==f.IsAwake())b=b.GetNext();
else{
if(b.m_flags&E.e_filterFlag){
if(!1==f.ShouldCollide(e)){
c=b;
b=c.GetNext();
this.Destroy(c);
continue
}if(!1==this.m_contactFilter.ShouldCollide(c,d)){
c=b;
b=
c.GetNext();
this.Destroy(c);
continue
}b.m_flags&=~E.e_filterFlag
}!1==this.m_broadPhase.TestOverlap(c.m_proxy,d.m_proxy)?(c=b,b=c.GetNext(),this.Destroy(c)):(b.Update(this.m_contactListener),b=b.GetNext())
}
}
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.b2ContactManager.s_evalCP=new n
});
I.b2DebugDraw=function(){

};
I.prototype.b2DebugDraw=function(){

};
I.prototype.SetFlags=function(){

};
I.prototype.GetFlags=function(){

};
I.prototype.AppendFlags=function(){

};
I.prototype.ClearFlags=function(){

};
I.prototype.SetSprite=
function(){

};
I.prototype.GetSprite=function(){

};
I.prototype.SetDrawScale=function(){

};
I.prototype.GetDrawScale=function(){

};
I.prototype.SetLineThickness=function(){

};
I.prototype.GetLineThickness=function(){

};
I.prototype.SetAlpha=function(){

};
I.prototype.GetAlpha=function(){

};
I.prototype.SetFillAlpha=function(){

};
I.prototype.GetFillAlpha=function(){

};
I.prototype.SetXFormScale=function(){

};
I.prototype.GetXFormScale=function(){

};
I.prototype.DrawPolygon=function(){

};
I.prototype.DrawSolidPolygon=function(){

};

I.prototype.DrawCircle=function(){

};
I.prototype.DrawSolidCircle=function(){

};
I.prototype.DrawSegment=function(){

};
I.prototype.DrawTransform=function(){

};
Box2D.postDefs.push(function(){
Box2D.Dynamics.b2DebugDraw.e_shapeBit=1;
Box2D.Dynamics.b2DebugDraw.e_jointBit=2;
Box2D.Dynamics.b2DebugDraw.e_aabbBit=4;
Box2D.Dynamics.b2DebugDraw.e_pairBit=8;
Box2D.Dynamics.b2DebugDraw.e_centerOfMassBit=16;
Box2D.Dynamics.b2DebugDraw.e_controllerBit=32
});
V.b2DestructionListener=function(){

};
V.prototype.SayGoodbyeJoint=
function(){

};
V.prototype.SayGoodbyeFixture=function(){

};
N.b2FilterData=function(){
this.categoryBits=1;
this.maskBits=65535;
this.groupIndex=0
};
N.prototype.Copy=function(){
var b=new N;
b.categoryBits=this.categoryBits;
b.maskBits=this.maskBits;
b.groupIndex=this.groupIndex;
return b
};
Q.b2Fixture=function(){
this.m_filter=new N
};
Q.prototype.GetType=function(){
return this.m_shape.GetType()
};
Q.prototype.GetShape=function(){
return this.m_shape
};
Q.prototype.SetSensor=function(b){
if(this.m_isSensor!=b&&(this.m_isSensor=
b,null!=this.m_body))for(b=this.m_body.GetContactList();
b;
){
var c=b.contact,d=c.GetFixtureA(),e=c.GetFixtureB();
if(d==this||e==this)c.SetSensor(d.IsSensor()||e.IsSensor());
b=b.next
}
};
Q.prototype.IsSensor=function(){
return this.m_isSensor
};
Q.prototype.SetFilterData=function(b){
this.m_filter=b.Copy();
if(!this.m_body)for(b=this.m_body.GetContactList();
b;
){
var c=b.contact,d=c.GetFixtureA(),e=c.GetFixtureB();
(d==this||e==this)&&c.FlagForFiltering();
b=b.next
}
};
Q.prototype.GetFilterData=function(){
return this.m_filter.Copy()
};

Q.prototype.GetBody=function(){
return this.m_body
};
Q.prototype.GetNext=function(){
return this.m_next
};
Q.prototype.GetUserData=function(){
return this.m_userData
};
Q.prototype.SetUserData=function(b){
this.m_userData=b
};
Q.prototype.TestPoint=function(b){
return this.m_shape.TestPoint(this.m_body.GetTransform(),b)
};
Q.prototype.RayCast=function(b,c){
return this.m_shape.RayCast(b,c,this.m_body.GetTransform())
};
Q.prototype.GetMassData=function(b){
void 0===b&&(b=null);
null==b&&(b=new A);
this.m_shape.ComputeMass(b,
this.m_density);
return b
};
Q.prototype.SetDensity=function(b){
void 0===b&&(b=0);
this.m_density=b
};
Q.prototype.GetDensity=function(){
return this.m_density
};
Q.prototype.GetFriction=function(){
return this.m_friction
};
Q.prototype.SetFriction=function(b){
void 0===b&&(b=0);
this.m_friction=b
};
Q.prototype.GetRestitution=function(){
return this.m_restitution
};
Q.prototype.SetRestitution=function(b){
void 0===b&&(b=0);
this.m_restitution=b
};
Q.prototype.GetAABB=function(){
return this.m_aabb
};
Q.prototype.b2Fixture=
function(){
this.m_aabb=new p;
this.m_shape=this.m_next=this.m_body=this.m_userData=null;
this.m_restitution=this.m_friction=this.m_density=0
};
Q.prototype.Create=function(b,c,d){
this.m_userData=d.userData;
this.m_friction=d.friction;
this.m_restitution=d.restitution;
this.m_body=b;
this.m_next=null;
this.m_filter=d.filter.Copy();
this.m_isSensor=d.isSensor;
this.m_shape=d.shape.Copy();
this.m_density=d.density
};
Q.prototype.Destroy=function(){
this.m_shape=null
};
Q.prototype.CreateProxy=function(b,c){
this.m_shape.ComputeAABB(this.m_aabb,
c);
this.m_proxy=b.CreateProxy(this.m_aabb,this)
};
Q.prototype.DestroyProxy=function(b){
null!=this.m_proxy&&(b.DestroyProxy(this.m_proxy),this.m_proxy=null)
};
Q.prototype.Synchronize=function(c,d,e){
if(this.m_proxy){
var f=new p,j=new p;
this.m_shape.ComputeAABB(f,d);
this.m_shape.ComputeAABB(j,e);
this.m_aabb.Combine(f,j);
d=b.SubtractVV(e.position,d.position);
c.MoveProxy(this.m_proxy,this.m_aabb,d)
}
};
X.b2FixtureDef=function(){
this.filter=new N
};
X.prototype.b2FixtureDef=function(){
this.userData=this.shape=
null;
this.friction=0.2;
this.density=this.restitution=0;
this.filter.categoryBits=1;
this.filter.maskBits=65535;
this.filter.groupIndex=0;
this.isSensor=!1
};
S.b2Island=function(){

};
S.prototype.b2Island=function(){
this.m_bodies=new Vector;
this.m_contacts=new Vector;
this.m_joints=new Vector
};
S.prototype.Initialize=function(b,c,d,e,f,j){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===d&&(d=0);
var g=0;
this.m_bodyCapacity=b;
this.m_contactCapacity=c;
this.m_jointCapacity=d;
this.m_jointCount=this.m_contactCount=
this.m_bodyCount=0;
this.m_allocator=e;
this.m_listener=f;
this.m_contactSolver=j;
for(g=this.m_bodies.length;
g<b;
g++)this.m_bodies[g]=null;
for(g=this.m_contacts.length;
g<c;
g++)this.m_contacts[g]=null;
for(g=this.m_joints.length;
g<d;
g++)this.m_joints[g]=null
};
S.prototype.Clear=function(){
this.m_jointCount=this.m_contactCount=this.m_bodyCount=0
};
S.prototype.Solve=function(c,d,e){
for(var f=0,g=0,s,f=0;
f<this.m_bodyCount;
++f)g=this.m_bodies[f],g.GetType()==t.b2_dynamicBody&&(g.m_linearVelocity.x+=c.dt*(d.x+
g.m_invMass*g.m_force.x),g.m_linearVelocity.y+=c.dt*(d.y+g.m_invMass*g.m_force.y),g.m_angularVelocity+=c.dt*g.m_invI*g.m_torque,g.m_linearVelocity.Multiply(b.Clamp(1-c.dt*g.m_linearDamping,0,1)),g.m_angularVelocity*=b.Clamp(1-c.dt*g.m_angularDamping,0,1));
this.m_contactSolver.Initialize(c,this.m_contacts,this.m_contactCount,this.m_allocator);
d=this.m_contactSolver;
d.InitVelocityConstraints(c);
for(f=0;
f<this.m_jointCount;
++f)s=this.m_joints[f],s.InitVelocityConstraints(c);
for(f=0;
f<c.velocityIterations;
++f){
for(g=
0;
g<this.m_jointCount;
++g)s=this.m_joints[g],s.SolveVelocityConstraints(c);
d.SolveVelocityConstraints()
}for(f=0;
f<this.m_jointCount;
++f)s=this.m_joints[f],s.FinalizeVelocityConstraints();
d.FinalizeVelocityConstraints();
for(f=0;
f<this.m_bodyCount;
++f)if(g=this.m_bodies[f],g.GetType()!=t.b2_staticBody){
var v=c.dt*g.m_linearVelocity.x,B=c.dt*g.m_linearVelocity.y;
v*v+B*B>j.b2_maxTranslationSquared&&(g.m_linearVelocity.Normalize(),g.m_linearVelocity.x*=j.b2_maxTranslation*c.inv_dt,g.m_linearVelocity.y*=
j.b2_maxTranslation*c.inv_dt);
v=c.dt*g.m_angularVelocity;
v*v>j.b2_maxRotationSquared&&(g.m_angularVelocity=0>g.m_angularVelocity?-j.b2_maxRotation*c.inv_dt:j.b2_maxRotation*c.inv_dt);
g.m_sweep.c0.SetV(g.m_sweep.c);
g.m_sweep.a0=g.m_sweep.a;
g.m_sweep.c.x+=c.dt*g.m_linearVelocity.x;
g.m_sweep.c.y+=c.dt*g.m_linearVelocity.y;
g.m_sweep.a+=c.dt*g.m_angularVelocity;
g.SynchronizeTransform()
}for(f=0;
f<c.positionIterations;
++f){
v=d.SolvePositionConstraints(j.b2_contactBaumgarte);
B=!0;
for(g=0;
g<this.m_jointCount;
++g)s=
this.m_joints[g],s=s.SolvePositionConstraints(j.b2_contactBaumgarte),B=B&&s;
if(v&&B)break
}this.Report(d.m_constraints);
if(e){
e=Number.MAX_VALUE;
d=j.b2_linearSleepTolerance*j.b2_linearSleepTolerance;
v=j.b2_angularSleepTolerance*j.b2_angularSleepTolerance;
for(f=0;
f<this.m_bodyCount;
++f)g=this.m_bodies[f],g.GetType()!=t.b2_staticBody&&(0==(g.m_flags&t.e_allowSleepFlag)&&(e=g.m_sleepTime=0),0==(g.m_flags&t.e_allowSleepFlag)||g.m_angularVelocity*g.m_angularVelocity>v||b.Dot(g.m_linearVelocity,g.m_linearVelocity)>
d?e=g.m_sleepTime=0:(g.m_sleepTime+=c.dt,e=b.Min(e,g.m_sleepTime)));
if(e>=j.b2_timeToSleep)for(f=0;
f<this.m_bodyCount;
++f)g=this.m_bodies[f],g.SetAwake(!1)
}
};
S.prototype.SolveTOI=function(b){
var c=0,d=0;
this.m_contactSolver.Initialize(b,this.m_contacts,this.m_contactCount,this.m_allocator);
for(var e=this.m_contactSolver,c=0;
c<this.m_jointCount;
++c)this.m_joints[c].InitVelocityConstraints(b);
for(c=0;
c<b.velocityIterations;
++c){
e.SolveVelocityConstraints();
for(d=0;
d<this.m_jointCount;
++d)this.m_joints[d].SolveVelocityConstraints(b)
}for(c=
0;
c<this.m_bodyCount;
++c)if(d=this.m_bodies[c],d.GetType()!=t.b2_staticBody){
var f=b.dt*d.m_linearVelocity.x,g=b.dt*d.m_linearVelocity.y;
f*f+g*g>j.b2_maxTranslationSquared&&(d.m_linearVelocity.Normalize(),d.m_linearVelocity.x*=j.b2_maxTranslation*b.inv_dt,d.m_linearVelocity.y*=j.b2_maxTranslation*b.inv_dt);
f=b.dt*d.m_angularVelocity;
f*f>j.b2_maxRotationSquared&&(d.m_angularVelocity=0>d.m_angularVelocity?-j.b2_maxRotation*b.inv_dt:j.b2_maxRotation*b.inv_dt);
d.m_sweep.c0.SetV(d.m_sweep.c);
d.m_sweep.a0=
d.m_sweep.a;
d.m_sweep.c.x+=b.dt*d.m_linearVelocity.x;
d.m_sweep.c.y+=b.dt*d.m_linearVelocity.y;
d.m_sweep.a+=b.dt*d.m_angularVelocity;
d.SynchronizeTransform()
}for(c=0;
c<b.positionIterations;
++c){
f=e.SolvePositionConstraints(0.75);
g=!0;
for(d=0;
d<this.m_jointCount;
++d)var s=this.m_joints[d].SolvePositionConstraints(j.b2_contactBaumgarte),g=g&&s;
if(f&&g)break
}this.Report(e.m_constraints)
};
S.prototype.Report=function(b){
if(null!=this.m_listener)for(var c=0;
c<this.m_contactCount;
++c){
for(var d=this.m_contacts[c],
e=b[c],f=0;
f<e.pointCount;
++f)S.s_impulse.normalImpulses[f]=e.points[f].normalImpulse,S.s_impulse.tangentImpulses[f]=e.points[f].tangentImpulse;
this.m_listener.PostSolve(d,S.s_impulse)
}
};
S.prototype.AddBody=function(b){
b.m_islandIndex=this.m_bodyCount;
this.m_bodies[this.m_bodyCount++]=b
};
S.prototype.AddContact=function(b){
this.m_contacts[this.m_contactCount++]=b
};
S.prototype.AddJoint=function(b){
this.m_joints[this.m_jointCount++]=b
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.b2Island.s_impulse=
new O
});
s.b2TimeStep=function(){

};
s.prototype.Set=function(b){
this.dt=b.dt;
this.inv_dt=b.inv_dt;
this.positionIterations=b.positionIterations;
this.velocityIterations=b.velocityIterations;
this.warmStarting=b.warmStarting
};
v.b2World=function(){
this.s_stack=new Vector;
this.m_contactManager=new P;
this.m_contactSolver=new L;
this.m_island=new S
};
v.prototype.b2World=function(b,c){
this.m_controllerList=this.m_jointList=this.m_contactList=this.m_bodyList=this.m_debugDraw=this.m_destructionListener=null;
this.m_controllerCount=
this.m_jointCount=this.m_contactCount=this.m_bodyCount=0;
v.m_warmStarting=!0;
v.m_continuousPhysics=!0;
this.m_allowSleep=c;
this.m_gravity=b;
this.m_inv_dt0=0;
this.m_contactManager.m_world=this;
this.m_groundBody=this.CreateBody(new J)
};
v.prototype.SetDestructionListener=function(b){
this.m_destructionListener=b
};
v.prototype.SetContactFilter=function(b){
this.m_contactManager.m_contactFilter=b
};
v.prototype.SetContactListener=function(b){
this.m_contactManager.m_contactListener=b
};
v.prototype.SetDebugDraw=
function(b){
this.m_debugDraw=b
};
v.prototype.SetBroadPhase=function(b){
var c=this.m_contactManager.m_broadPhase;
this.m_contactManager.m_broadPhase=b;
for(var d=this.m_bodyList;
d;
d=d.m_next)for(var e=d.m_fixtureList;
e;
e=e.m_next)e.m_proxy=b.CreateProxy(c.GetFatAABB(e.m_proxy),e)
};
v.prototype.Validate=function(){
this.m_contactManager.m_broadPhase.Validate()
};
v.prototype.GetProxyCount=function(){
return this.m_contactManager.m_broadPhase.GetProxyCount()
};
v.prototype.CreateBody=function(b){
if(!0==this.IsLocked())return null;

b=new t(b,this);
b.m_prev=null;
if(b.m_next=this.m_bodyList)this.m_bodyList.m_prev=b;
this.m_bodyList=b;
++this.m_bodyCount;
return b
};
v.prototype.DestroyBody=function(b){
if(!0!=this.IsLocked()){
for(var c=b.m_jointList;
c;
){
var d=c,c=c.next;
this.m_destructionListener&&this.m_destructionListener.SayGoodbyeJoint(d.joint);
this.DestroyJoint(d.joint)
}for(c=b.m_controllerList;
c;
)d=c,c=c.nextController,d.controller.RemoveBody(b);
for(c=b.m_contactList;
c;
)d=c,c=c.next,this.m_contactManager.Destroy(d.contact);
b.m_contactList=
null;
for(c=b.m_fixtureList;
c;
)d=c,c=c.m_next,this.m_destructionListener&&this.m_destructionListener.SayGoodbyeFixture(d),d.DestroyProxy(this.m_contactManager.m_broadPhase),d.Destroy();
b.m_fixtureList=null;
b.m_fixtureCount=0;
b.m_prev&&(b.m_prev.m_next=b.m_next);
b.m_next&&(b.m_next.m_prev=b.m_prev);
b==this.m_bodyList&&(this.m_bodyList=b.m_next);
--this.m_bodyCount
}
};
v.prototype.CreateJoint=function(b){
var c=H.Create(b,null);
c.m_prev=null;
if(c.m_next=this.m_jointList)this.m_jointList.m_prev=c;
this.m_jointList=
c;
++this.m_jointCount;
c.m_edgeA.joint=c;
c.m_edgeA.other=c.m_bodyB;
c.m_edgeA.prev=null;
if(c.m_edgeA.next=c.m_bodyA.m_jointList)c.m_bodyA.m_jointList.prev=c.m_edgeA;
c.m_bodyA.m_jointList=c.m_edgeA;
c.m_edgeB.joint=c;
c.m_edgeB.other=c.m_bodyA;
c.m_edgeB.prev=null;
if(c.m_edgeB.next=c.m_bodyB.m_jointList)c.m_bodyB.m_jointList.prev=c.m_edgeB;
c.m_bodyB.m_jointList=c.m_edgeB;
var d=b.bodyA,e=b.bodyB;
if(!1==b.collideConnected)for(b=e.GetContactList();
b;
)b.other==d&&b.contact.FlagForFiltering(),b=b.next;
return c
};

v.prototype.DestroyJoint=function(b){
var c=b.m_collideConnected;
b.m_prev&&(b.m_prev.m_next=b.m_next);
b.m_next&&(b.m_next.m_prev=b.m_prev);
b==this.m_jointList&&(this.m_jointList=b.m_next);
var d=b.m_bodyA,e=b.m_bodyB;
d.SetAwake(!0);
e.SetAwake(!0);
b.m_edgeA.prev&&(b.m_edgeA.prev.next=b.m_edgeA.next);
b.m_edgeA.next&&(b.m_edgeA.next.prev=b.m_edgeA.prev);
b.m_edgeA==d.m_jointList&&(d.m_jointList=b.m_edgeA.next);
b.m_edgeA.prev=null;
b.m_edgeA.next=null;
b.m_edgeB.prev&&(b.m_edgeB.prev.next=b.m_edgeB.next);

b.m_edgeB.next&&(b.m_edgeB.next.prev=b.m_edgeB.prev);
b.m_edgeB==e.m_jointList&&(e.m_jointList=b.m_edgeB.next);
b.m_edgeB.prev=null;
b.m_edgeB.next=null;
H.Destroy(b,null);
--this.m_jointCount;
if(!1==c)for(b=e.GetContactList();
b;
)b.other==d&&b.contact.FlagForFiltering(),b=b.next
};
v.prototype.AddController=function(b){
b.m_next=this.m_controllerList;
b.m_prev=null;
this.m_controllerList=b;
b.m_world=this;
this.m_controllerCount++;
return b
};
v.prototype.RemoveController=function(b){
b.m_prev&&(b.m_prev.m_next=
b.m_next);
b.m_next&&(b.m_next.m_prev=b.m_prev);
this.m_controllerList==b&&(this.m_controllerList=b.m_next);
this.m_controllerCount--
};
v.prototype.CreateController=function(b){
if(b.m_world!=this)throw Error("Controller can only be a member of one world");
b.m_next=this.m_controllerList;
b.m_prev=null;
this.m_controllerList&&(this.m_controllerList.m_prev=b);
this.m_controllerList=b;
++this.m_controllerCount;
b.m_world=this;
return b
};
v.prototype.DestroyController=function(b){
b.Clear();
b.m_next&&(b.m_next.m_prev=
b.m_prev);
b.m_prev&&(b.m_prev.m_next=b.m_next);
b==this.m_controllerList&&(this.m_controllerList=b.m_next);
--this.m_controllerCount
};
v.prototype.SetWarmStarting=function(b){
v.m_warmStarting=b
};
v.prototype.SetContinuousPhysics=function(b){
v.m_continuousPhysics=b
};
v.prototype.GetBodyCount=function(){
return this.m_bodyCount
};
v.prototype.GetJointCount=function(){
return this.m_jointCount
};
v.prototype.GetContactCount=function(){
return this.m_contactCount
};
v.prototype.SetGravity=function(b){
this.m_gravity=
b
};
v.prototype.GetGravity=function(){
return this.m_gravity
};
v.prototype.GetGroundBody=function(){
return this.m_groundBody
};
v.prototype.Step=function(b,c,d){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===d&&(d=0);
this.m_flags&v.e_newFixture&&(this.m_contactManager.FindNewContacts(),this.m_flags&=~v.e_newFixture);
this.m_flags|=v.e_locked;
var e=v.s_timestep2;
e.dt=b;
e.velocityIterations=c;
e.positionIterations=d;
e.inv_dt=0<b?1/b:0;
e.dtRatio=this.m_inv_dt0*b;
e.warmStarting=v.m_warmStarting;
this.m_contactManager.Collide();

0<e.dt&&this.Solve(e);
v.m_continuousPhysics&&0<e.dt&&this.SolveTOI(e);
0<e.dt&&(this.m_inv_dt0=e.inv_dt);
this.m_flags&=~v.e_locked
};
v.prototype.ClearForces=function(){
for(var b=this.m_bodyList;
b;
b=b.m_next)b.m_force.SetZero(),b.m_torque=0
};
v.prototype.DrawDebugData=function(){
if(null!=this.m_debugDraw){
this.m_debugDraw.m_sprite.graphics.clear();
var b=this.m_debugDraw.GetFlags(),c,d,g;
new e;
new e;
new e;
var j;
new p;
new p;
new e;
new e;
new e;
new e;
var s=new f(0,0,0);
if(b&I.e_shapeBit)for(c=this.m_bodyList;
c;
c=
c.m_next){
j=c.m_xf;
for(d=c.GetFixtureList();
d;
d=d.m_next)g=d.GetShape(),!1==c.IsActive()?s.Set(0.5,0.5,0.3):c.GetType()==t.b2_staticBody?s.Set(0.5,0.9,0.5):c.GetType()==t.b2_kinematicBody?s.Set(0.5,0.5,0.9):!1==c.IsAwake()?s.Set(0.6,0.6,0.6):s.Set(0.9,0.7,0.7),this.DrawShape(g,j,s)
}if(b&I.e_jointBit)for(c=this.m_jointList;
c;
c=c.m_next)this.DrawJoint(c);
if(b&I.e_controllerBit)for(c=this.m_controllerList;
c;
c=c.m_next)c.Draw(this.m_debugDraw);
if(b&I.e_pairBit){
s.Set(0.3,0.9,0.9);
for(c=this.m_contactManager.m_contactList;
c;
c=
c.GetNext())g=c.GetFixtureA(),d=c.GetFixtureB(),g=g.GetAABB().GetCenter(),d=d.GetAABB().GetCenter(),this.m_debugDraw.DrawSegment(g,d,s)
}if(b&I.e_aabbBit){
g=this.m_contactManager.m_broadPhase;
j=[new e,new e,new e,new e];
for(c=this.m_bodyList;
c;
c=c.GetNext())if(!1!=c.IsActive())for(d=c.GetFixtureList();
d;
d=d.GetNext()){
var B=g.GetFatAABB(d.m_proxy);
j[0].Set(B.lowerBound.x,B.lowerBound.y);
j[1].Set(B.upperBound.x,B.lowerBound.y);
j[2].Set(B.upperBound.x,B.upperBound.y);
j[3].Set(B.lowerBound.x,B.upperBound.y);

this.m_debugDraw.DrawPolygon(j,4,s)
}
}if(b&I.e_centerOfMassBit)for(c=this.m_bodyList;
c;
c=c.m_next)j=v.s_xf,j.R=c.m_xf.R,j.position=c.GetWorldCenter(),this.m_debugDraw.DrawTransform(j)
}
};
v.prototype.QueryAABB=function(b,c){
var d=this.m_contactManager.m_broadPhase;
d.Query(function(c){
return b(d.GetUserData(c))
},c)
};
v.prototype.QueryShape=function(b,c,e){
void 0===e&&(e=null);
null==e&&(e=new d,e.SetIdentity());
var f=this.m_contactManager.m_broadPhase,g=new p;
c.ComputeAABB(g,e);
f.Query(function(d){
d=f.GetUserData(d)instanceof
Q?f.GetUserData(d):null;
return G.TestOverlap(c,e,d.GetShape(),d.GetBody().GetTransform())?b(d):!0
},g)
};
v.prototype.QueryPoint=function(b,c){
var d=this.m_contactManager.m_broadPhase,e=new p;
e.lowerBound.Set(c.x-j.b2_linearSlop,c.y-j.b2_linearSlop);
e.upperBound.Set(c.x+j.b2_linearSlop,c.y+j.b2_linearSlop);
d.Query(function(e){
e=d.GetUserData(e)instanceof Q?d.GetUserData(e):null;
return e.TestPoint(c)?b(e):!0
},e)
};
v.prototype.RayCast=function(b,c,d){
var f=this.m_contactManager.m_broadPhase,g=new u,j=new x(c,
d);
f.RayCast(function(j,s){
var v=f.GetUserData(s),v=v instanceof Q?v:null;
if(v.RayCast(g,j)){
var m=g.fraction,B=new e((1-m)*c.x+m*d.x,(1-m)*c.y+m*d.y);
return b(v,B,g.normal,m)
}return j.maxFraction
},j)
};
v.prototype.RayCastOne=function(b,c){
var d;
this.RayCast(function(b,c,e,l){
void 0===l&&(l=0);
d=b;
return l
},b,c);
return d
};
v.prototype.RayCastAll=function(b,c){
var d=new Vector;
this.RayCast(function(b){
d[d.length]=b;
return 1
},b,c);
return d
};
v.prototype.GetBodyList=function(){
return this.m_bodyList
};
v.prototype.GetJointList=
function(){
return this.m_jointList
};
v.prototype.GetContactList=function(){
return this.m_contactList
};
v.prototype.IsLocked=function(){
return 0<(this.m_flags&v.e_locked)
};
v.prototype.Solve=function(b){
for(var c,d=this.m_controllerList;
d;
d=d.m_next)d.Step(b);
d=this.m_island;
d.Initialize(this.m_bodyCount,this.m_contactCount,this.m_jointCount,null,this.m_contactManager.m_contactListener,this.m_contactSolver);
for(c=this.m_bodyList;
c;
c=c.m_next)c.m_flags&=~t.e_islandFlag;
for(var e=this.m_contactList;
e;
e=
e.m_next)e.m_flags&=~E.e_islandFlag;
for(e=this.m_jointList;
e;
e=e.m_next)e.m_islandFlag=!1;
parseInt(this.m_bodyCount);
for(var e=this.s_stack,f=this.m_bodyList;
f;
f=f.m_next)if(!(f.m_flags&t.e_islandFlag)&&!(!1==f.IsAwake()||!1==f.IsActive())&&f.GetType()!=t.b2_staticBody){
d.Clear();
var g=0;
e[g++]=f;
for(f.m_flags|=t.e_islandFlag;
0<g;
)if(c=e[--g],d.AddBody(c),!1==c.IsAwake()&&c.SetAwake(!0),c.GetType()!=t.b2_staticBody){
for(var j,s=c.m_contactList;
s;
s=s.next)if(!(s.contact.m_flags&E.e_islandFlag)&&!(!0==
s.contact.IsSensor()||!1==s.contact.IsEnabled()||!1==s.contact.IsTouching()))d.AddContact(s.contact),s.contact.m_flags|=E.e_islandFlag,j=s.other,j.m_flags&t.e_islandFlag||(e[g++]=j,j.m_flags|=t.e_islandFlag);
for(c=c.m_jointList;
c;
c=c.next)!0!=c.joint.m_islandFlag&&(j=c.other,!1!=j.IsActive()&&(d.AddJoint(c.joint),c.joint.m_islandFlag=!0,j.m_flags&t.e_islandFlag||(e[g++]=j,j.m_flags|=t.e_islandFlag)))
}d.Solve(b,this.m_gravity,this.m_allowSleep);
for(g=0;
g<d.m_bodyCount;
++g)c=d.m_bodies[g],c.GetType()==
t.b2_staticBody&&(c.m_flags&=~t.e_islandFlag)
}for(g=0;
g<e.length&&e[g];
++g)e[g]=null;
for(c=this.m_bodyList;
c;
c=c.m_next)!1==c.IsAwake()||!1==c.IsActive()||c.GetType()!=t.b2_staticBody&&c.SynchronizeFixtures();
this.m_contactManager.FindNewContacts()
};
v.prototype.SolveTOI=function(b){
var c,d,e,f=this.m_island;
f.Initialize(this.m_bodyCount,j.b2_maxTOIContactsPerIsland,j.b2_maxTOIJointsPerIsland,null,this.m_contactManager.m_contactListener,this.m_contactSolver);
var g=v.s_queue;
for(c=this.m_bodyList;
c;
c=
c.m_next)c.m_flags&=~t.e_islandFlag,c.m_sweep.t0=0;
for(e=this.m_contactList;
e;
e=e.m_next)e.m_flags&=~(E.e_toiFlag|E.e_islandFlag);
for(e=this.m_jointList;
e;
e=e.m_next)e.m_islandFlag=!1;
for(;
){
var s=null,B=1;
for(e=this.m_contactList;
e;
e=e.m_next)if(!(!0==e.IsSensor()||!1==e.IsEnabled()||!1==e.IsContinuous())){
if(e.m_flags&E.e_toiFlag)c=e.m_toi;
else{
c=e.m_fixtureA;
d=e.m_fixtureB;
c=c.m_body;
d=d.m_body;
if((c.GetType()!=t.b2_dynamicBody||!1==c.IsAwake())&&(d.GetType()!=t.b2_dynamicBody||!1==d.IsAwake()))continue;

var n=c.m_sweep.t0;
c.m_sweep.t0<d.m_sweep.t0?(n=d.m_sweep.t0,c.m_sweep.Advance(n)):d.m_sweep.t0<c.m_sweep.t0&&(n=c.m_sweep.t0,d.m_sweep.Advance(n));
c=e.ComputeTOI(c.m_sweep,d.m_sweep);
j.b2Assert(0<=c&&1>=c);
0<c&&1>c&&(c=(1-c)*n+c,1<c&&(c=1));
e.m_toi=c;
e.m_flags|=E.e_toiFlag
}Number.MIN_VALUE<c&&c<B&&(s=e,B=c)
}if(null==s||1-100*Number.MIN_VALUE<B)break;
c=s.m_fixtureA;
d=s.m_fixtureB;
c=c.m_body;
d=d.m_body;
v.s_backupA.Set(c.m_sweep);
v.s_backupB.Set(d.m_sweep);
c.Advance(B);
d.Advance(B);
s.Update(this.m_contactManager.m_contactListener);

s.m_flags&=~E.e_toiFlag;
if(!0==s.IsSensor()||!1==s.IsEnabled())c.m_sweep.Set(v.s_backupA),d.m_sweep.Set(v.s_backupB),c.SynchronizeTransform(),d.SynchronizeTransform();
else if(!1!=s.IsTouching()){
c.GetType()!=t.b2_dynamicBody&&(c=d);
f.Clear();
s=e=0;
g[e+s++]=c;
for(c.m_flags|=t.e_islandFlag;
0<s;
)if(c=g[e++],--s,f.AddBody(c),!1==c.IsAwake()&&c.SetAwake(!0),c.GetType()==t.b2_dynamicBody){
for(d=c.m_contactList;
d&&f.m_contactCount!=f.m_contactCapacity;
d=d.next)if(!(d.contact.m_flags&E.e_islandFlag)&&!(!0==
d.contact.IsSensor()||!1==d.contact.IsEnabled()||!1==d.contact.IsTouching()))f.AddContact(d.contact),d.contact.m_flags|=E.e_islandFlag,n=d.other,n.m_flags&t.e_islandFlag||(n.GetType()!=t.b2_staticBody&&(n.Advance(B),n.SetAwake(!0)),g[e+s]=n,++s,n.m_flags|=t.e_islandFlag);
for(c=c.m_jointList;
c;
c=c.next)f.m_jointCount!=f.m_jointCapacity&&!0!=c.joint.m_islandFlag&&(n=c.other,!1!=n.IsActive()&&(f.AddJoint(c.joint),c.joint.m_islandFlag=!0,n.m_flags&t.e_islandFlag||(n.GetType()!=t.b2_staticBody&&(n.Advance(B),
n.SetAwake(!0)),g[e+s]=n,++s,n.m_flags|=t.e_islandFlag)))
}e=v.s_timestep;
e.warmStarting=!1;
e.dt=(1-B)*b.dt;
e.inv_dt=1/e.dt;
e.dtRatio=0;
e.velocityIterations=b.velocityIterations;
e.positionIterations=b.positionIterations;
f.SolveTOI(e);
for(B=B=0;
B<f.m_bodyCount;
++B)if(c=f.m_bodies[B],c.m_flags&=~t.e_islandFlag,!1!=c.IsAwake()&&c.GetType()==t.b2_dynamicBody){
c.SynchronizeFixtures();
for(d=c.m_contactList;
d;
d=d.next)d.contact.m_flags&=~E.e_toiFlag
}for(B=0;
B<f.m_contactCount;
++B)e=f.m_contacts[B],e.m_flags&=
~(E.e_toiFlag|E.e_islandFlag);
for(B=0;
B<f.m_jointCount;
++B)e=f.m_joints[B],e.m_islandFlag=!1;
this.m_contactManager.FindNewContacts()
}
}
};
v.prototype.DrawJoint=function(b){
var c=b.GetBodyA(),d=b.GetBodyB(),e=c.m_xf.position,f=d.m_xf.position,g=b.GetAnchorA(),j=b.GetAnchorB(),s=v.s_jointColor;
switch(b.m_type){
case H.e_distanceJoint:this.m_debugDraw.DrawSegment(g,j,s);
break;
case H.e_pulleyJoint:c=b instanceof T?b:null;
b=c.GetGroundAnchorA();
c=c.GetGroundAnchorB();
this.m_debugDraw.DrawSegment(b,g,s);
this.m_debugDraw.DrawSegment(c,
j,s);
this.m_debugDraw.DrawSegment(b,c,s);
break;
case H.e_mouseJoint:this.m_debugDraw.DrawSegment(g,j,s);
break;
default:c!=this.m_groundBody&&this.m_debugDraw.DrawSegment(e,g,s),this.m_debugDraw.DrawSegment(g,j,s),d!=this.m_groundBody&&this.m_debugDraw.DrawSegment(f,j,s)
}
};
v.prototype.DrawShape=function(c,d,e){
switch(c.m_type){
case G.e_circleShape:var f=c instanceof y?c:null;
this.m_debugDraw.DrawSolidCircle(b.MulX(d,f.m_p),f.m_radius,d.R.col1,e);
break;
case G.e_polygonShape:f=c instanceof F?c:null;
c=
parseInt(f.GetVertexCount());
for(var g=f.GetVertices(),j=new Vector(c),f=0;
f<c;
++f)j[f]=b.MulX(d,g[f]);
this.m_debugDraw.DrawSolidPolygon(j,c,e);
break;
case G.e_edgeShape:f=c instanceof z?c:null,this.m_debugDraw.DrawSegment(b.MulX(d,f.GetVertex1()),b.MulX(d,f.GetVertex2()),e)
}
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.b2World.s_timestep2=new s;
Box2D.Dynamics.b2World.s_xf=new d;
Box2D.Dynamics.b2World.s_backupA=new c;
Box2D.Dynamics.b2World.s_backupB=new c;
Box2D.Dynamics.b2World.s_timestep=new s;

Box2D.Dynamics.b2World.s_queue=new Vector;
Box2D.Dynamics.b2World.s_jointColor=new f(0.5,0.8,0.8);
Box2D.Dynamics.b2World.e_newFixture=1;
Box2D.Dynamics.b2World.e_locked=2
})
})();

(function(){
var b=Box2D.Collision.Shapes.b2CircleShape,c=Box2D.Collision.Shapes.b2EdgeShape,d=Box2D.Collision.Shapes.b2PolygonShape,e=Box2D.Collision.Shapes.b2Shape,f=Box2D.Dynamics.Contacts.b2CircleContact,j=Box2D.Dynamics.Contacts.b2Contact,p=Box2D.Dynamics.Contacts.b2ContactConstraint,n=Box2D.Dynamics.Contacts.b2ContactConstraintPoint,g=Box2D.Dynamics.Contacts.b2ContactEdge,x=Box2D.Dynamics.Contacts.b2ContactFactory,u=Box2D.Dynamics.Contacts.b2ContactRegister,y=Box2D.Dynamics.Contacts.b2ContactResult,
z=Box2D.Dynamics.Contacts.b2ContactSolver,A=Box2D.Dynamics.Contacts.b2EdgeAndCircleContact,F=Box2D.Dynamics.Contacts.b2NullContact,G=Box2D.Dynamics.Contacts.b2PolyAndCircleContact,t=Box2D.Dynamics.Contacts.b2PolyAndEdgeContact,J=Box2D.Dynamics.Contacts.b2PolygonContact,C=Box2D.Dynamics.Contacts.b2PositionSolverManifold,O=Box2D.Dynamics.b2Body,K=Box2D.Dynamics.b2TimeStep,P=Box2D.Common.b2Settings,I=Box2D.Common.Math.b2Mat22,V=Box2D.Common.Math.b2Math,N=Box2D.Common.Math.b2Vec2,Q=Box2D.Collision.b2Collision,
X=Box2D.Collision.b2ContactID,S=Box2D.Collision.b2Manifold,s=Box2D.Collision.b2TimeOfImpact,v=Box2D.Collision.b2TOIInput,E=Box2D.Collision.b2WorldManifold;
Box2D.inherit(f,Box2D.Dynamics.Contacts.b2Contact);
f.prototype.__super=Box2D.Dynamics.Contacts.b2Contact.prototype;
f.b2CircleContact=function(){
Box2D.Dynamics.Contacts.b2Contact.b2Contact.apply(this,arguments)
};
f.Create=function(){
return new f
};
f.Destroy=function(){

};
f.prototype.Reset=function(b,c){
this.__super.Reset.call(this,b,c)
};
f.prototype.Evaluate=
function(){
var c=this.m_fixtureA.GetBody(),d=this.m_fixtureB.GetBody();
Q.CollideCircles(this.m_manifold,this.m_fixtureA.GetShape()instanceof b?this.m_fixtureA.GetShape():null,c.m_xf,this.m_fixtureB.GetShape()instanceof b?this.m_fixtureB.GetShape():null,d.m_xf)
};
j.b2Contact=function(){
this.m_nodeA=new g;
this.m_nodeB=new g;
this.m_manifold=new S;
this.m_oldManifold=new S
};
j.prototype.GetManifold=function(){
return this.m_manifold
};
j.prototype.GetWorldManifold=function(b){
var c=this.m_fixtureA.GetBody(),
d=this.m_fixtureB.GetBody(),e=this.m_fixtureA.GetShape(),f=this.m_fixtureB.GetShape();
b.Initialize(this.m_manifold,c.GetTransform(),e.m_radius,d.GetTransform(),f.m_radius)
};
j.prototype.IsTouching=function(){
return(this.m_flags&j.e_touchingFlag)==j.e_touchingFlag
};
j.prototype.IsContinuous=function(){
return(this.m_flags&j.e_continuousFlag)==j.e_continuousFlag
};
j.prototype.SetSensor=function(b){
this.m_flags=b?this.m_flags|j.e_sensorFlag:this.m_flags&~j.e_sensorFlag
};
j.prototype.IsSensor=function(){
return(this.m_flags&
j.e_sensorFlag)==j.e_sensorFlag
};
j.prototype.SetEnabled=function(b){
this.m_flags=b?this.m_flags|j.e_enabledFlag:this.m_flags&~j.e_enabledFlag
};
j.prototype.IsEnabled=function(){
return(this.m_flags&j.e_enabledFlag)==j.e_enabledFlag
};
j.prototype.GetNext=function(){
return this.m_next
};
j.prototype.GetFixtureA=function(){
return this.m_fixtureA
};
j.prototype.GetFixtureB=function(){
return this.m_fixtureB
};
j.prototype.FlagForFiltering=function(){
this.m_flags|=j.e_filterFlag
};
j.prototype.b2Contact=function(){

};

j.prototype.Reset=function(b,c){
void 0===b&&(b=null);
void 0===c&&(c=null);
this.m_flags=j.e_enabledFlag;
if(!b||!c)this.m_fixtureB=this.m_fixtureA=null;
else{
if(b.IsSensor()||c.IsSensor())this.m_flags|=j.e_sensorFlag;
var d=b.GetBody(),e=c.GetBody();
if(d.GetType()!=O.b2_dynamicBody||d.IsBullet()||e.GetType()!=O.b2_dynamicBody||e.IsBullet())this.m_flags|=j.e_continuousFlag;
this.m_fixtureA=b;
this.m_fixtureB=c;
this.m_manifold.m_pointCount=0;
this.m_next=this.m_prev=null;
this.m_nodeA.contact=null;
this.m_nodeA.prev=
null;
this.m_nodeA.next=null;
this.m_nodeA.other=null;
this.m_nodeB.contact=null;
this.m_nodeB.prev=null;
this.m_nodeB.next=null;
this.m_nodeB.other=null
}
};
j.prototype.Update=function(b){
var c=this.m_oldManifold;
this.m_oldManifold=this.m_manifold;
this.m_manifold=c;
this.m_flags|=j.e_enabledFlag;
var d=!1,c=(this.m_flags&j.e_touchingFlag)==j.e_touchingFlag,f=this.m_fixtureA.m_body,l=this.m_fixtureB.m_body,g=this.m_fixtureA.m_aabb.TestOverlap(this.m_fixtureB.m_aabb);
if(this.m_flags&j.e_sensorFlag)g&&(d=this.m_fixtureA.GetShape(),
g=this.m_fixtureB.GetShape(),f=f.GetTransform(),l=l.GetTransform(),d=e.TestOverlap(d,f,g,l)),this.m_manifold.m_pointCount=0;
else{
this.m_flags=f.GetType()!=O.b2_dynamicBody||f.IsBullet()||l.GetType()!=O.b2_dynamicBody||l.IsBullet()?this.m_flags|j.e_continuousFlag:this.m_flags&~j.e_continuousFlag;
if(g){
this.Evaluate();
d=0<this.m_manifold.m_pointCount;
for(g=0;
g<this.m_manifold.m_pointCount;
++g){
var s=this.m_manifold.m_points[g];
s.m_normalImpulse=0;
s.m_tangentImpulse=0;
for(var v=s.m_id,n=0;
n<this.m_oldManifold.m_pointCount;
++n){
var E=
this.m_oldManifold.m_points[n];
if(E.m_id.key==v.key){
s.m_normalImpulse=E.m_normalImpulse;
s.m_tangentImpulse=E.m_tangentImpulse;
break
}
}
}
}else this.m_manifold.m_pointCount=0;
d!=c&&(f.SetAwake(!0),l.SetAwake(!0))
}this.m_flags=d?this.m_flags|j.e_touchingFlag:this.m_flags&~j.e_touchingFlag;
!1==c&&!0==d&&b.BeginContact(this);
!0==c&&!1==d&&b.EndContact(this);
0==(this.m_flags&j.e_sensorFlag)&&b.PreSolve(this,this.m_oldManifold)
};
j.prototype.Evaluate=function(){

};
j.prototype.ComputeTOI=function(b,c){
j.s_input.proxyA.Set(this.m_fixtureA.GetShape());

j.s_input.proxyB.Set(this.m_fixtureB.GetShape());
j.s_input.sweepA=b;
j.s_input.sweepB=c;
j.s_input.tolerance=P.b2_linearSlop;
return s.TimeOfImpact(j.s_input)
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.Contacts.b2Contact.e_sensorFlag=1;
Box2D.Dynamics.Contacts.b2Contact.e_continuousFlag=2;
Box2D.Dynamics.Contacts.b2Contact.e_islandFlag=4;
Box2D.Dynamics.Contacts.b2Contact.e_toiFlag=8;
Box2D.Dynamics.Contacts.b2Contact.e_touchingFlag=16;
Box2D.Dynamics.Contacts.b2Contact.e_enabledFlag=32;
Box2D.Dynamics.Contacts.b2Contact.e_filterFlag=
64;
Box2D.Dynamics.Contacts.b2Contact.s_input=new v
});
p.b2ContactConstraint=function(){
this.localPlaneNormal=new N;
this.localPoint=new N;
this.normal=new N;
this.normalMass=new I;
this.K=new I
};
p.prototype.b2ContactConstraint=function(){
this.points=new Vector(P.b2_maxManifoldPoints);
for(var b=0;
b<P.b2_maxManifoldPoints;
b++)this.points[b]=new n
};
n.b2ContactConstraintPoint=function(){
this.localPoint=new N;
this.rA=new N;
this.rB=new N
};
g.b2ContactEdge=function(){

};
x.b2ContactFactory=function(){

};
x.prototype.b2ContactFactory=
function(b){
this.m_allocator=b;
this.InitializeRegisters()
};
x.prototype.AddType=function(b,c,d,e){
void 0===d&&(d=0);
void 0===e&&(e=0);
this.m_registers[d][e].createFcn=b;
this.m_registers[d][e].destroyFcn=c;
this.m_registers[d][e].primary=!0;
d!=e&&(this.m_registers[e][d].createFcn=b,this.m_registers[e][d].destroyFcn=c,this.m_registers[e][d].primary=!1)
};
x.prototype.InitializeRegisters=function(){
this.m_registers=new Vector(e.e_shapeTypeCount);
for(var b=0;
b<e.e_shapeTypeCount;
b++){
this.m_registers[b]=
new Vector(e.e_shapeTypeCount);
for(var c=0;
c<e.e_shapeTypeCount;
c++)this.m_registers[b][c]=new u
}this.AddType(f.Create,f.Destroy,e.e_circleShape,e.e_circleShape);
this.AddType(G.Create,G.Destroy,e.e_polygonShape,e.e_circleShape);
this.AddType(J.Create,J.Destroy,e.e_polygonShape,e.e_polygonShape);
this.AddType(A.Create,A.Destroy,e.e_edgeShape,e.e_circleShape);
this.AddType(t.Create,t.Destroy,e.e_polygonShape,e.e_edgeShape)
};
x.prototype.Create=function(b,c){
var d=parseInt(b.GetType()),e=parseInt(c.GetType()),
d=this.m_registers[d][e];
if(d.pool)return e=d.pool,d.pool=e.m_next,d.poolCount--,e.Reset(b,c),e;
e=d.createFcn;
return null!=e?(d.primary?(e=e(this.m_allocator),e.Reset(b,c)):(e=e(this.m_allocator),e.Reset(c,b)),e):null
};
x.prototype.Destroy=function(b){
0<b.m_manifold.m_pointCount&&(b.m_fixtureA.m_body.SetAwake(!0),b.m_fixtureB.m_body.SetAwake(!0));
var c=parseInt(b.m_fixtureA.GetType()),d=parseInt(b.m_fixtureB.GetType()),c=this.m_registers[c][d];
c.poolCount++;
b.m_next=c.pool;
c.pool=b;
c=c.destroyFcn;

c(b,this.m_allocator)
};
u.b2ContactRegister=function(){

};
y.b2ContactResult=function(){
this.position=new N;
this.normal=new N;
this.id=new X
};
z.b2ContactSolver=function(){
this.m_step=new K;
this.m_constraints=new Vector
};
z.prototype.b2ContactSolver=function(){

};
z.prototype.Initialize=function(b,c,d,e){
void 0===d&&(d=0);
var f;
this.m_step.Set(b);
this.m_allocator=e;
for(this.m_constraintCount=d;
this.m_constraints.length<this.m_constraintCount;
)this.m_constraints[this.m_constraints.length]=new p;
for(b=0;
b<
d;
++b){
f=c[b];
e=f.m_fixtureA;
var g=f.m_fixtureB,j=e.m_shape.m_radius,s=g.m_shape.m_radius,v=e.m_body,n=g.m_body,E=f.GetManifold(),t=P.b2MixFriction(e.GetFriction(),g.GetFriction()),u=P.b2MixRestitution(e.GetRestitution(),g.GetRestitution()),m=v.m_linearVelocity.x,y=v.m_linearVelocity.y,A=n.m_linearVelocity.x,x=n.m_linearVelocity.y,C=v.m_angularVelocity,G=n.m_angularVelocity;
P.b2Assert(0<E.m_pointCount);
z.s_worldManifold.Initialize(E,v.m_xf,j,n.m_xf,s);
g=z.s_worldManifold.m_normal.x;
f=z.s_worldManifold.m_normal.y;

e=this.m_constraints[b];
e.bodyA=v;
e.bodyB=n;
e.manifold=E;
e.normal.x=g;
e.normal.y=f;
e.pointCount=E.m_pointCount;
e.friction=t;
e.restitution=u;
e.localPlaneNormal.x=E.m_localPlaneNormal.x;
e.localPlaneNormal.y=E.m_localPlaneNormal.y;
e.localPoint.x=E.m_localPoint.x;
e.localPoint.y=E.m_localPoint.y;
e.radius=j+s;
e.type=E.m_type;
for(j=0;
j<e.pointCount;
++j){
t=E.m_points[j];
s=e.points[j];
s.normalImpulse=t.m_normalImpulse;
s.tangentImpulse=t.m_tangentImpulse;
s.localPoint.SetV(t.m_localPoint);
var t=s.rA.x=z.s_worldManifold.m_points[j].x-
v.m_sweep.c.x,u=s.rA.y=z.s_worldManifold.m_points[j].y-v.m_sweep.c.y,F=s.rB.x=z.s_worldManifold.m_points[j].x-n.m_sweep.c.x,J=s.rB.y=z.s_worldManifold.m_points[j].y-n.m_sweep.c.y,I=t*f-u*g,K=F*f-J*g,I=I*I,K=K*K;
s.normalMass=1/(v.m_invMass+n.m_invMass+v.m_invI*I+n.m_invI*K);
var O=v.m_mass*v.m_invMass+n.m_mass*n.m_invMass,O=O+(v.m_mass*v.m_invI*I+n.m_mass*n.m_invI*K);
s.equalizedMass=1/O;
K=f;
O=-g;
I=t*O-u*K;
K=F*O-J*K;
I*=I;
K*=K;
s.tangentMass=1/(v.m_invMass+n.m_invMass+v.m_invI*I+n.m_invI*K);
s.velocityBias=
0;
t=e.normal.x*(A+-G*J-m- -C*u)+e.normal.y*(x+G*F-y-C*t);
t<-P.b2_velocityThreshold&&(s.velocityBias+=-e.restitution*t)
}2==e.pointCount&&(x=e.points[0],A=e.points[1],E=v.m_invMass,v=v.m_invI,m=n.m_invMass,n=n.m_invI,y=x.rA.x*f-x.rA.y*g,x=x.rB.x*f-x.rB.y*g,C=A.rA.x*f-A.rA.y*g,A=A.rB.x*f-A.rB.y*g,g=E+m+v*y*y+n*x*x,f=E+m+v*C*C+n*A*A,n=E+m+v*y*C+n*x*A,g*g<100*(g*f-n*n)?(e.K.col1.Set(g,n),e.K.col2.Set(n,f),e.K.GetInverse(e.normalMass)):e.pointCount=1)
}
};
z.prototype.InitVelocityConstraints=function(b){
for(var c=
0;
c<this.m_constraintCount;
++c){
var d=this.m_constraints[c],e=d.bodyA,f=d.bodyB,g=e.m_invMass,j=e.m_invI,s=f.m_invMass,v=f.m_invI,n=d.normal.x,E=d.normal.y,p=E,t=-n,m=0,z=0;
if(b.warmStarting){
z=d.pointCount;
for(m=0;
m<z;
++m){
var u=d.points[m];
u.normalImpulse*=b.dtRatio;
u.tangentImpulse*=b.dtRatio;
var y=u.normalImpulse*n+u.tangentImpulse*p,A=u.normalImpulse*E+u.tangentImpulse*t;
e.m_angularVelocity-=j*(u.rA.x*A-u.rA.y*y);
e.m_linearVelocity.x-=g*y;
e.m_linearVelocity.y-=g*A;
f.m_angularVelocity+=v*(u.rB.x*
A-u.rB.y*y);
f.m_linearVelocity.x+=s*y;
f.m_linearVelocity.y+=s*A
}
}else{
z=d.pointCount;
for(m=0;
m<z;
++m)e=d.points[m],e.normalImpulse=0,e.tangentImpulse=0
}
}
};
z.prototype.SolveVelocityConstraints=function(){
for(var b=0,c,d=0,e=0,f=0,g=0,j=0,s=0,v=0,n,E=0;
E<this.m_constraintCount;
++E){
var f=this.m_constraints[E],p=f.bodyA,t=f.bodyB,m=p.m_angularVelocity,u=t.m_angularVelocity,z=p.m_linearVelocity,y=t.m_linearVelocity,A=p.m_invMass,x=p.m_invI,C=t.m_invMass,G=t.m_invI,s=f.normal.x,F=v=f.normal.y;
n=-s;
j=f.friction;

for(b=0;
b<f.pointCount;
b++)c=f.points[b],d=y.x-u*c.rB.y-z.x+m*c.rA.y,e=y.y+u*c.rB.x-z.y-m*c.rA.x,d=d*F+e*n,d=c.tangentMass*-d,e=j*c.normalImpulse,e=V.Clamp(c.tangentImpulse+d,-e,e),d=e-c.tangentImpulse,g=d*F,d*=n,z.x-=A*g,z.y-=A*d,m-=x*(c.rA.x*d-c.rA.y*g),y.x+=C*g,y.y+=C*d,u+=G*(c.rB.x*d-c.rB.y*g),c.tangentImpulse=e;
parseInt(f.pointCount);
if(1==f.pointCount)c=f.points[0],d=y.x+-u*c.rB.y-z.x- -m*c.rA.y,e=y.y+u*c.rB.x-z.y-m*c.rA.x,f=d*s+e*v,d=-c.normalMass*(f-c.velocityBias),e=c.normalImpulse+d,e=0<
e?e:0,d=e-c.normalImpulse,g=d*s,d*=v,z.x-=A*g,z.y-=A*d,m-=x*(c.rA.x*d-c.rA.y*g),y.x+=C*g,y.y+=C*d,u+=G*(c.rB.x*d-c.rB.y*g),c.normalImpulse=e;
else{
c=f.points[0];
var b=f.points[1],d=c.normalImpulse,j=b.normalImpulse,J=(y.x-u*c.rB.y-z.x+m*c.rA.y)*s+(y.y+u*c.rB.x-z.y-m*c.rA.x)*v,I=(y.x-u*b.rB.y-z.x+m*b.rA.y)*s+(y.y+u*b.rB.x-z.y-m*b.rA.x)*v,e=J-c.velocityBias,g=I-b.velocityBias;
n=f.K;
e-=n.col1.x*d+n.col2.x*j;
for(g-=n.col1.y*d+n.col2.y*j;
){
n=f.normalMass;
F=-(n.col1.x*e+n.col2.x*g);
n=-(n.col1.y*e+n.col2.y*
g);
if(0<=F&&0<=n){
d=F-d;
j=n-j;
f=d*s;
d*=v;
s*=j;
v*=j;
z.x-=A*(f+s);
z.y-=A*(d+v);
m-=x*(c.rA.x*d-c.rA.y*f+b.rA.x*v-b.rA.y*s);
y.x+=C*(f+s);
y.y+=C*(d+v);
u+=G*(c.rB.x*d-c.rB.y*f+b.rB.x*v-b.rB.y*s);
c.normalImpulse=F;
b.normalImpulse=n;
break
}F=-c.normalMass*e;
n=0;
I=f.K.col1.y*F+g;
if(0<=F&&0<=I){
d=F-d;
j=n-j;
f=d*s;
d*=v;
s*=j;
v*=j;
z.x-=A*(f+s);
z.y-=A*(d+v);
m-=x*(c.rA.x*d-c.rA.y*f+b.rA.x*v-b.rA.y*s);
y.x+=C*(f+s);
y.y+=C*(d+v);
u+=G*(c.rB.x*d-c.rB.y*f+b.rB.x*v-b.rB.y*s);
c.normalImpulse=F;
b.normalImpulse=n;
break
}F=0;

n=-b.normalMass*g;
J=f.K.col2.x*n+e;
if(0<=n&&0<=J){
d=F-d;
j=n-j;
f=d*s;
d*=v;
s*=j;
v*=j;
z.x-=A*(f+s);
z.y-=A*(d+v);
m-=x*(c.rA.x*d-c.rA.y*f+b.rA.x*v-b.rA.y*s);
y.x+=C*(f+s);
y.y+=C*(d+v);
u+=G*(c.rB.x*d-c.rB.y*f+b.rB.x*v-b.rB.y*s);
c.normalImpulse=F;
b.normalImpulse=n;
break
}n=F=0;
J=e;
I=g;
if(0<=J&&0<=I){
d=F-d;
j=n-j;
f=d*s;
d*=v;
s*=j;
v*=j;
z.x-=A*(f+s);
z.y-=A*(d+v);
m-=x*(c.rA.x*d-c.rA.y*f+b.rA.x*v-b.rA.y*s);
y.x+=C*(f+s);
y.y+=C*(d+v);
u+=G*(c.rB.x*d-c.rB.y*f+b.rB.x*v-b.rB.y*s);
c.normalImpulse=F;
b.normalImpulse=n;
break
}break
}
}p.m_angularVelocity=
m;
t.m_angularVelocity=u
}
};
z.prototype.FinalizeVelocityConstraints=function(){
for(var b=0;
b<this.m_constraintCount;
++b)for(var c=this.m_constraints[b],d=c.manifold,e=0;
e<c.pointCount;
++e){
var f=d.m_points[e],g=c.points[e];
f.m_normalImpulse=g.normalImpulse;
f.m_tangentImpulse=g.tangentImpulse
}
};
z.prototype.SolvePositionConstraints=function(b){
void 0===b&&(b=0);
for(var c=0,d=0;
d<this.m_constraintCount;
d++){
var e=this.m_constraints[d],f=e.bodyA,g=e.bodyB,s=f.m_mass*f.m_invMass,j=f.m_mass*f.m_invI,v=g.m_mass*
g.m_invMass,n=g.m_mass*g.m_invI;
z.s_psm.Initialize(e);
for(var E=z.s_psm.m_normal,p=0;
p<e.pointCount;
p++){
var t=e.points[p],m=z.s_psm.m_points[p],u=z.s_psm.m_separations[p],y=m.x-f.m_sweep.c.x,A=m.y-f.m_sweep.c.y,x=m.x-g.m_sweep.c.x,m=m.y-g.m_sweep.c.y,c=c<u?c:u,u=V.Clamp(b*(u+P.b2_linearSlop),-P.b2_maxLinearCorrection,0),u=-t.equalizedMass*u,t=u*E.x,u=u*E.y;
f.m_sweep.c.x-=s*t;
f.m_sweep.c.y-=s*u;
f.m_sweep.a-=j*(y*u-A*t);
f.SynchronizeTransform();
g.m_sweep.c.x+=v*t;
g.m_sweep.c.y+=v*u;
g.m_sweep.a+=n*
(x*u-m*t);
g.SynchronizeTransform()
}
}return c>-1.5*P.b2_linearSlop
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.Contacts.b2ContactSolver.s_worldManifold=new E;
Box2D.Dynamics.Contacts.b2ContactSolver.s_psm=new C
});
Box2D.inherit(A,Box2D.Dynamics.Contacts.b2Contact);
A.prototype.__super=Box2D.Dynamics.Contacts.b2Contact.prototype;
A.b2EdgeAndCircleContact=function(){
Box2D.Dynamics.Contacts.b2Contact.b2Contact.apply(this,arguments)
};
A.Create=function(){
return new A
};
A.Destroy=function(){

};
A.prototype.Reset=
function(b,c){
this.__super.Reset.call(this,b,c)
};
A.prototype.Evaluate=function(){
var d=this.m_fixtureA.GetBody(),e=this.m_fixtureB.GetBody();
this.b2CollideEdgeAndCircle(this.m_manifold,this.m_fixtureA.GetShape()instanceof c?this.m_fixtureA.GetShape():null,d.m_xf,this.m_fixtureB.GetShape()instanceof b?this.m_fixtureB.GetShape():null,e.m_xf)
};
A.prototype.b2CollideEdgeAndCircle=function(){

};
Box2D.inherit(F,Box2D.Dynamics.Contacts.b2Contact);
F.prototype.__super=Box2D.Dynamics.Contacts.b2Contact.prototype;

F.b2NullContact=function(){
Box2D.Dynamics.Contacts.b2Contact.b2Contact.apply(this,arguments)
};
F.prototype.b2NullContact=function(){
this.__super.b2Contact.call(this)
};
F.prototype.Evaluate=function(){

};
Box2D.inherit(G,Box2D.Dynamics.Contacts.b2Contact);
G.prototype.__super=Box2D.Dynamics.Contacts.b2Contact.prototype;
G.b2PolyAndCircleContact=function(){
Box2D.Dynamics.Contacts.b2Contact.b2Contact.apply(this,arguments)
};
G.Create=function(){
return new G
};
G.Destroy=function(){

};
G.prototype.Reset=function(b,
c){
this.__super.Reset.call(this,b,c);
P.b2Assert(b.GetType()==e.e_polygonShape);
P.b2Assert(c.GetType()==e.e_circleShape)
};
G.prototype.Evaluate=function(){
var c=this.m_fixtureA.m_body,e=this.m_fixtureB.m_body;
Q.CollidePolygonAndCircle(this.m_manifold,this.m_fixtureA.GetShape()instanceof d?this.m_fixtureA.GetShape():null,c.m_xf,this.m_fixtureB.GetShape()instanceof b?this.m_fixtureB.GetShape():null,e.m_xf)
};
Box2D.inherit(t,Box2D.Dynamics.Contacts.b2Contact);
t.prototype.__super=Box2D.Dynamics.Contacts.b2Contact.prototype;

t.b2PolyAndEdgeContact=function(){
Box2D.Dynamics.Contacts.b2Contact.b2Contact.apply(this,arguments)
};
t.Create=function(){
return new t
};
t.Destroy=function(){

};
t.prototype.Reset=function(b,c){
this.__super.Reset.call(this,b,c);
P.b2Assert(b.GetType()==e.e_polygonShape);
P.b2Assert(c.GetType()==e.e_edgeShape)
};
t.prototype.Evaluate=function(){
var b=this.m_fixtureA.GetBody(),e=this.m_fixtureB.GetBody();
this.b2CollidePolyAndEdge(this.m_manifold,this.m_fixtureA.GetShape()instanceof d?this.m_fixtureA.GetShape():
null,b.m_xf,this.m_fixtureB.GetShape()instanceof c?this.m_fixtureB.GetShape():null,e.m_xf)
};
t.prototype.b2CollidePolyAndEdge=function(){

};
Box2D.inherit(J,Box2D.Dynamics.Contacts.b2Contact);
J.prototype.__super=Box2D.Dynamics.Contacts.b2Contact.prototype;
J.b2PolygonContact=function(){
Box2D.Dynamics.Contacts.b2Contact.b2Contact.apply(this,arguments)
};
J.Create=function(){
return new J
};
J.Destroy=function(){

};
J.prototype.Reset=function(b,c){
this.__super.Reset.call(this,b,c)
};
J.prototype.Evaluate=function(){
var b=
this.m_fixtureA.GetBody(),c=this.m_fixtureB.GetBody();
Q.CollidePolygons(this.m_manifold,this.m_fixtureA.GetShape()instanceof d?this.m_fixtureA.GetShape():null,b.m_xf,this.m_fixtureB.GetShape()instanceof d?this.m_fixtureB.GetShape():null,c.m_xf)
};
C.b2PositionSolverManifold=function(){

};
C.prototype.b2PositionSolverManifold=function(){
this.m_normal=new N;
this.m_separations=new Vector_a2j_Number(P.b2_maxManifoldPoints);
this.m_points=new Vector(P.b2_maxManifoldPoints);
for(var b=0;
b<P.b2_maxManifoldPoints;
b++)this.m_points[b]=
new N
};
C.prototype.Initialize=function(b){
P.b2Assert(0<b.pointCount);
var c=0,d=0,e=0,f,g=0,s=0;
switch(b.type){
case S.e_circles:f=b.bodyA.m_xf.R;
e=b.localPoint;
c=b.bodyA.m_xf.position.x+(f.col1.x*e.x+f.col2.x*e.y);
d=b.bodyA.m_xf.position.y+(f.col1.y*e.x+f.col2.y*e.y);
f=b.bodyB.m_xf.R;
e=b.points[0].localPoint;
g=b.bodyB.m_xf.position.x+(f.col1.x*e.x+f.col2.x*e.y);
f=b.bodyB.m_xf.position.y+(f.col1.y*e.x+f.col2.y*e.y);
var e=g-c,s=f-d,j=e*e+s*s;
j>Number.MIN_VALUE*Number.MIN_VALUE?(j=Math.sqrt(j),this.m_normal.x=
e/j,this.m_normal.y=s/j):(this.m_normal.x=1,this.m_normal.y=0);
this.m_points[0].x=0.5*(c+g);
this.m_points[0].y=0.5*(d+f);
this.m_separations[0]=e*this.m_normal.x+s*this.m_normal.y-b.radius;
break;
case S.e_faceA:f=b.bodyA.m_xf.R;
e=b.localPlaneNormal;
this.m_normal.x=f.col1.x*e.x+f.col2.x*e.y;
this.m_normal.y=f.col1.y*e.x+f.col2.y*e.y;
f=b.bodyA.m_xf.R;
e=b.localPoint;
g=b.bodyA.m_xf.position.x+(f.col1.x*e.x+f.col2.x*e.y);
s=b.bodyA.m_xf.position.y+(f.col1.y*e.x+f.col2.y*e.y);
f=b.bodyB.m_xf.R;
for(c=0;
c<b.pointCount;
++c)e=
b.points[c].localPoint,d=b.bodyB.m_xf.position.x+(f.col1.x*e.x+f.col2.x*e.y),e=b.bodyB.m_xf.position.y+(f.col1.y*e.x+f.col2.y*e.y),this.m_separations[c]=(d-g)*this.m_normal.x+(e-s)*this.m_normal.y-b.radius,this.m_points[c].x=d,this.m_points[c].y=e;
break;
case S.e_faceB:f=b.bodyB.m_xf.R;
e=b.localPlaneNormal;
this.m_normal.x=f.col1.x*e.x+f.col2.x*e.y;
this.m_normal.y=f.col1.y*e.x+f.col2.y*e.y;
f=b.bodyB.m_xf.R;
e=b.localPoint;
g=b.bodyB.m_xf.position.x+(f.col1.x*e.x+f.col2.x*e.y);
s=b.bodyB.m_xf.position.y+
(f.col1.y*e.x+f.col2.y*e.y);
f=b.bodyA.m_xf.R;
for(c=0;
c<b.pointCount;
++c)e=b.points[c].localPoint,d=b.bodyA.m_xf.position.x+(f.col1.x*e.x+f.col2.x*e.y),e=b.bodyA.m_xf.position.y+(f.col1.y*e.x+f.col2.y*e.y),this.m_separations[c]=(d-g)*this.m_normal.x+(e-s)*this.m_normal.y-b.radius,this.m_points[c].Set(d,e);
this.m_normal.x*=-1;
this.m_normal.y*=-1
}
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.Contacts.b2PositionSolverManifold.circlePointA=new N;
Box2D.Dynamics.Contacts.b2PositionSolverManifold.circlePointB=
new N
})
})();

(function(){
var b=Box2D.Common.Math.b2Mat22,c=Box2D.Common.Math.b2Math,d=Box2D.Common.Math.b2Vec2,e=Box2D.Common.b2Color,f=Box2D.Dynamics.Controllers.b2BuoyancyController,j=Box2D.Dynamics.Controllers.b2ConstantAccelController,p=Box2D.Dynamics.Controllers.b2ConstantForceController,n=Box2D.Dynamics.Controllers.b2Controller,g=Box2D.Dynamics.Controllers.b2ControllerEdge,x=Box2D.Dynamics.Controllers.b2GravityController,u=Box2D.Dynamics.Controllers.b2TensorDampingController;
Box2D.inherit(f,Box2D.Dynamics.Controllers.b2Controller);

f.prototype.__super=Box2D.Dynamics.Controllers.b2Controller.prototype;
f.b2BuoyancyController=function(){
Box2D.Dynamics.Controllers.b2Controller.b2Controller.apply(this,arguments);
this.normal=new d(0,-1);
this.density=this.offset=0;
this.velocity=new d(0,0);
this.linearDrag=2;
this.angularDrag=1;
this.useDensity=!1;
this.useWorldGravity=!0;
this.gravity=null
};
f.prototype.Step=function(){
if(this.m_bodyList){
this.useWorldGravity&&(this.gravity=this.GetWorld().GetGravity().Copy());
for(var b=this.m_bodyList;
b;
b=
b.nextBody){
var c=b.body;
if(!1!=c.IsAwake()){
for(var e=new d,f=new d,g=0,j=0,n=c.GetFixtureList();
n;
n=n.GetNext()){
var p=new d,u=n.GetShape().ComputeSubmergedArea(this.normal,this.offset,c.GetTransform(),p),g=g+u;
e.x+=u*p.x;
e.y+=u*p.y;
var x=0,x=1,j=j+u*x;
f.x+=u*p.x*x;
f.y+=u*p.y*x
}e.x/=g;
e.y/=g;
f.x/=j;
f.y/=j;
g<Number.MIN_VALUE||(j=this.gravity.GetNegative(),j.Multiply(this.density*g),c.ApplyForce(j,f),f=c.GetLinearVelocityFromWorldPoint(e),f.Subtract(this.velocity),f.Multiply(-this.linearDrag*g),c.ApplyForce(f,
e),c.ApplyTorque(-c.GetInertia()/c.GetMass()*g*c.GetAngularVelocity()*this.angularDrag))
}
}
}
};
f.prototype.Draw=function(b){
var c=new d,f=new d;
c.x=this.normal.x*this.offset+1E3*this.normal.y;
c.y=this.normal.y*this.offset-1E3*this.normal.x;
f.x=this.normal.x*this.offset-1E3*this.normal.y;
f.y=this.normal.y*this.offset+1E3*this.normal.x;
var g=new e(0,0,1);
b.DrawSegment(c,f,g)
};
Box2D.inherit(j,Box2D.Dynamics.Controllers.b2Controller);
j.prototype.__super=Box2D.Dynamics.Controllers.b2Controller.prototype;

j.b2ConstantAccelController=function(){
Box2D.Dynamics.Controllers.b2Controller.b2Controller.apply(this,arguments);
this.A=new d(0,0)
};
j.prototype.Step=function(b){
b=new d(this.A.x*b.dt,this.A.y*b.dt);
for(var c=this.m_bodyList;
c;
c=c.nextBody){
var e=c.body;
e.IsAwake()&&e.SetLinearVelocity(new d(e.GetLinearVelocity().x+b.x,e.GetLinearVelocity().y+b.y))
}
};
Box2D.inherit(p,Box2D.Dynamics.Controllers.b2Controller);
p.prototype.__super=Box2D.Dynamics.Controllers.b2Controller.prototype;
p.b2ConstantForceController=
function(){
Box2D.Dynamics.Controllers.b2Controller.b2Controller.apply(this,arguments);
this.F=new d(0,0)
};
p.prototype.Step=function(){
for(var b=this.m_bodyList;
b;
b=b.nextBody){
var c=b.body;
c.IsAwake()&&c.ApplyForce(this.F,c.GetWorldCenter())
}
};
n.b2Controller=function(){

};
n.prototype.Step=function(){

};
n.prototype.Draw=function(){

};
n.prototype.AddBody=function(b){
var c=new g;
c.controller=this;
c.body=b;
c.nextBody=this.m_bodyList;
c.prevBody=null;
this.m_bodyList=c;
c.nextBody&&(c.nextBody.prevBody=c);
this.m_bodyCount++;

c.nextController=b.m_controllerList;
c.prevController=null;
b.m_controllerList=c;
c.nextController&&(c.nextController.prevController=c);
b.m_controllerCount++
};
n.prototype.RemoveBody=function(b){
for(var c=b.m_controllerList;
c&&c.controller!=this;
)c=c.nextController;
c.prevBody&&(c.prevBody.nextBody=c.nextBody);
c.nextBody&&(c.nextBody.prevBody=c.prevBody);
c.nextController&&(c.nextController.prevController=c.prevController);
c.prevController&&(c.prevController.nextController=c.nextController);
this.m_bodyList==
c&&(this.m_bodyList=c.nextBody);
b.m_controllerList==c&&(b.m_controllerList=c.nextController);
b.m_controllerCount--;
this.m_bodyCount--
};
n.prototype.Clear=function(){
for(;
this.m_bodyList;
)this.RemoveBody(this.m_bodyList.body)
};
n.prototype.GetNext=function(){
return this.m_next
};
n.prototype.GetWorld=function(){
return this.m_world
};
n.prototype.GetBodyList=function(){
return this.m_bodyList
};
g.b2ControllerEdge=function(){

};
Box2D.inherit(x,Box2D.Dynamics.Controllers.b2Controller);
x.prototype.__super=Box2D.Dynamics.Controllers.b2Controller.prototype;

x.b2GravityController=function(){
Box2D.Dynamics.Controllers.b2Controller.b2Controller.apply(this,arguments);
this.G=1;
this.invSqr=!0
};
x.prototype.Step=function(){
var b=null,c=null,e=null,f=0,g=null,j=null,n=null,p=0,u=0,x=0;
if(this.invSqr)for(b=this.m_bodyList;
b;
b=b.nextBody){
c=b.body;
e=c.GetWorldCenter();
f=c.GetMass();
for(g=this.m_bodyList;
g!=b;
g=g.nextBody)j=g.body,n=j.GetWorldCenter(),p=n.x-e.x,u=n.y-e.y,x=p*p+u*u,x<Number.MIN_VALUE||(p=new d(p,u),p.Multiply(this.G/x/Math.sqrt(x)*f*j.GetMass()),
c.IsAwake()&&c.ApplyForce(p,e),p.Multiply(-1),j.IsAwake()&&j.ApplyForce(p,n))
}else for(b=this.m_bodyList;
b;
b=b.nextBody){
c=b.body;
e=c.GetWorldCenter();
f=c.GetMass();
for(g=this.m_bodyList;
g!=b;
g=g.nextBody)j=g.body,n=j.GetWorldCenter(),p=n.x-e.x,u=n.y-e.y,x=p*p+u*u,x<Number.MIN_VALUE||(p=new d(p,u),p.Multiply(this.G/x*f*j.GetMass()),c.IsAwake()&&c.ApplyForce(p,e),p.Multiply(-1),j.IsAwake()&&j.ApplyForce(p,n))
}
};
Box2D.inherit(u,Box2D.Dynamics.Controllers.b2Controller);
u.prototype.__super=Box2D.Dynamics.Controllers.b2Controller.prototype;

u.b2TensorDampingController=function(){
Box2D.Dynamics.Controllers.b2Controller.b2Controller.apply(this,arguments);
this.T=new b;
this.maxTimestep=0
};
u.prototype.SetAxisAligned=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
this.T.col1.x=-b;
this.T.col1.y=0;
this.T.col2.x=0;
this.T.col2.y=-c;
this.maxTimestep=0<b||0<c?1/Math.max(b,c):0
};
u.prototype.Step=function(b){
b=b.dt;
if(!(b<=Number.MIN_VALUE)){
b>this.maxTimestep&&0<this.maxTimestep&&(b=this.maxTimestep);
for(var e=this.m_bodyList;
e;
e=e.nextBody){
var f=
e.body;
if(f.IsAwake()){
var g=f.GetWorldVector(c.MulMV(this.T,f.GetLocalVector(f.GetLinearVelocity())));
f.SetLinearVelocity(new d(f.GetLinearVelocity().x+g.x*b,f.GetLinearVelocity().y+g.y*b))
}
}
}
}
})();

(function(){
var b=Box2D.Common.b2Settings,c=Box2D.Common.Math.b2Mat22,d=Box2D.Common.Math.b2Mat33,e=Box2D.Common.Math.b2Math,f=Box2D.Common.Math.b2Vec2,j=Box2D.Common.Math.b2Vec3,p=Box2D.Dynamics.Joints.b2DistanceJoint,n=Box2D.Dynamics.Joints.b2DistanceJointDef,g=Box2D.Dynamics.Joints.b2FrictionJoint,x=Box2D.Dynamics.Joints.b2FrictionJointDef,u=Box2D.Dynamics.Joints.b2GearJoint,y=Box2D.Dynamics.Joints.b2GearJointDef,z=Box2D.Dynamics.Joints.b2Jacobian,A=Box2D.Dynamics.Joints.b2Joint,F=Box2D.Dynamics.Joints.b2JointDef,
G=Box2D.Dynamics.Joints.b2JointEdge,t=Box2D.Dynamics.Joints.b2LineJoint,J=Box2D.Dynamics.Joints.b2LineJointDef,C=Box2D.Dynamics.Joints.b2MouseJoint,O=Box2D.Dynamics.Joints.b2MouseJointDef,K=Box2D.Dynamics.Joints.b2PrismaticJoint,P=Box2D.Dynamics.Joints.b2PrismaticJointDef,I=Box2D.Dynamics.Joints.b2PulleyJoint,V=Box2D.Dynamics.Joints.b2PulleyJointDef,N=Box2D.Dynamics.Joints.b2RevoluteJoint,Q=Box2D.Dynamics.Joints.b2RevoluteJointDef,X=Box2D.Dynamics.Joints.b2WeldJoint,S=Box2D.Dynamics.Joints.b2WeldJointDef;

Box2D.inherit(p,Box2D.Dynamics.Joints.b2Joint);
p.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
p.b2DistanceJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.m_localAnchor1=new f;
this.m_localAnchor2=new f;
this.m_u=new f
};
p.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchor1)
};
p.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor2)
};
p.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);

return new f(b*this.m_impulse*this.m_u.x,b*this.m_impulse*this.m_u.y)
};
p.prototype.GetReactionTorque=function(){
return 0
};
p.prototype.GetLength=function(){
return this.m_length
};
p.prototype.SetLength=function(b){
void 0===b&&(b=0);
this.m_length=b
};
p.prototype.GetFrequency=function(){
return this.m_frequencyHz
};
p.prototype.SetFrequency=function(b){
void 0===b&&(b=0);
this.m_frequencyHz=b
};
p.prototype.GetDampingRatio=function(){
return this.m_dampingRatio
};
p.prototype.SetDampingRatio=function(b){
void 0===
b&&(b=0);
this.m_dampingRatio=b
};
p.prototype.b2DistanceJoint=function(b){
this.__super.b2Joint.call(this,b);
this.m_localAnchor1.SetV(b.localAnchorA);
this.m_localAnchor2.SetV(b.localAnchorB);
this.m_length=b.length;
this.m_frequencyHz=b.frequencyHz;
this.m_dampingRatio=b.dampingRatio;
this.m_bias=this.m_gamma=this.m_impulse=0
};
p.prototype.InitVelocityConstraints=function(c){
var d,e=0,f=this.m_bodyA,g=this.m_bodyB;
d=f.m_xf.R;
var j=this.m_localAnchor1.x-f.m_sweep.localCenter.x,n=this.m_localAnchor1.y-f.m_sweep.localCenter.y,
e=d.col1.x*j+d.col2.x*n,n=d.col1.y*j+d.col2.y*n,j=e;
d=g.m_xf.R;
var l=this.m_localAnchor2.x-g.m_sweep.localCenter.x,q=this.m_localAnchor2.y-g.m_sweep.localCenter.y,e=d.col1.x*l+d.col2.x*q,q=d.col1.y*l+d.col2.y*q,l=e;
this.m_u.x=g.m_sweep.c.x+l-f.m_sweep.c.x-j;
this.m_u.y=g.m_sweep.c.y+q-f.m_sweep.c.y-n;
e=Math.sqrt(this.m_u.x*this.m_u.x+this.m_u.y*this.m_u.y);
e>b.b2_linearSlop?this.m_u.Multiply(1/e):this.m_u.SetZero();
d=j*this.m_u.y-n*this.m_u.x;
var p=l*this.m_u.y-q*this.m_u.x;
d=f.m_invMass+f.m_invI*
d*d+g.m_invMass+g.m_invI*p*p;
this.m_mass=0!=d?1/d:0;
if(0<this.m_frequencyHz){
var e=e-this.m_length,p=2*Math.PI*this.m_frequencyHz,r=this.m_mass*p*p;
this.m_gamma=c.dt*(2*this.m_mass*this.m_dampingRatio*p+c.dt*r);
this.m_gamma=0!=this.m_gamma?1/this.m_gamma:0;
this.m_bias=e*c.dt*r*this.m_gamma;
this.m_mass=d+this.m_gamma;
this.m_mass=0!=this.m_mass?1/this.m_mass:0
}c.warmStarting?(this.m_impulse*=c.dtRatio,c=this.m_impulse*this.m_u.x,d=this.m_impulse*this.m_u.y,f.m_linearVelocity.x-=f.m_invMass*c,f.m_linearVelocity.y-=
f.m_invMass*d,f.m_angularVelocity-=f.m_invI*(j*d-n*c),g.m_linearVelocity.x+=g.m_invMass*c,g.m_linearVelocity.y+=g.m_invMass*d,g.m_angularVelocity+=g.m_invI*(l*d-q*c)):this.m_impulse=0
};
p.prototype.SolveVelocityConstraints=function(){
var b,c=this.m_bodyA,d=this.m_bodyB;
b=c.m_xf.R;
var e=this.m_localAnchor1.x-c.m_sweep.localCenter.x,f=this.m_localAnchor1.y-c.m_sweep.localCenter.y,g=b.col1.x*e+b.col2.x*f,f=b.col1.y*e+b.col2.y*f,e=g;
b=d.m_xf.R;
var j=this.m_localAnchor2.x-d.m_sweep.localCenter.x,l=this.m_localAnchor2.y-
d.m_sweep.localCenter.y,g=b.col1.x*j+b.col2.x*l,l=b.col1.y*j+b.col2.y*l,j=g,g=-this.m_mass*(this.m_u.x*(d.m_linearVelocity.x+-d.m_angularVelocity*l-(c.m_linearVelocity.x+-c.m_angularVelocity*f))+this.m_u.y*(d.m_linearVelocity.y+d.m_angularVelocity*j-(c.m_linearVelocity.y+c.m_angularVelocity*e))+this.m_bias+this.m_gamma*this.m_impulse);
this.m_impulse+=g;
b=g*this.m_u.x;
g*=this.m_u.y;
c.m_linearVelocity.x-=c.m_invMass*b;
c.m_linearVelocity.y-=c.m_invMass*g;
c.m_angularVelocity-=c.m_invI*(e*g-f*b);
d.m_linearVelocity.x+=
d.m_invMass*b;
d.m_linearVelocity.y+=d.m_invMass*g;
d.m_angularVelocity+=d.m_invI*(j*g-l*b)
};
p.prototype.SolvePositionConstraints=function(){
var c;
if(0<this.m_frequencyHz)return!0;
var d=this.m_bodyA,f=this.m_bodyB;
c=d.m_xf.R;
var g=this.m_localAnchor1.x-d.m_sweep.localCenter.x,j=this.m_localAnchor1.y-d.m_sweep.localCenter.y,n=c.col1.x*g+c.col2.x*j,j=c.col1.y*g+c.col2.y*j,g=n;
c=f.m_xf.R;
var p=this.m_localAnchor2.x-f.m_sweep.localCenter.x,l=this.m_localAnchor2.y-f.m_sweep.localCenter.y,n=c.col1.x*p+c.col2.x*
l,l=c.col1.y*p+c.col2.y*l,p=n,n=f.m_sweep.c.x+p-d.m_sweep.c.x-g,q=f.m_sweep.c.y+l-d.m_sweep.c.y-j;
c=Math.sqrt(n*n+q*q);
n/=c;
q/=c;
c-=this.m_length;
c=e.Clamp(c,-b.b2_maxLinearCorrection,b.b2_maxLinearCorrection);
var t=-this.m_mass*c;
this.m_u.Set(n,q);
n=t*this.m_u.x;
q=t*this.m_u.y;
d.m_sweep.c.x-=d.m_invMass*n;
d.m_sweep.c.y-=d.m_invMass*q;
d.m_sweep.a-=d.m_invI*(g*q-j*n);
f.m_sweep.c.x+=f.m_invMass*n;
f.m_sweep.c.y+=f.m_invMass*q;
f.m_sweep.a+=f.m_invI*(p*q-l*n);
d.SynchronizeTransform();
f.SynchronizeTransform();

return e.Abs(c)<b.b2_linearSlop
};
Box2D.inherit(n,Box2D.Dynamics.Joints.b2JointDef);
n.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
n.b2DistanceJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments);
this.localAnchorA=new f;
this.localAnchorB=new f
};
n.prototype.b2DistanceJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=A.e_distanceJoint;
this.length=1;
this.dampingRatio=this.frequencyHz=0
};
n.prototype.Initialize=function(b,c,d,e){
this.bodyA=
b;
this.bodyB=c;
this.localAnchorA.SetV(this.bodyA.GetLocalPoint(d));
this.localAnchorB.SetV(this.bodyB.GetLocalPoint(e));
b=e.x-d.x;
d=e.y-d.y;
this.length=Math.sqrt(b*b+d*d);
this.dampingRatio=this.frequencyHz=0
};
Box2D.inherit(g,Box2D.Dynamics.Joints.b2Joint);
g.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
g.b2FrictionJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.m_localAnchorA=new f;
this.m_localAnchorB=new f;
this.m_linearMass=new c;
this.m_linearImpulse=
new f
};
g.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchorA)
};
g.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchorB)
};
g.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new f(b*this.m_linearImpulse.x,b*this.m_linearImpulse.y)
};
g.prototype.GetReactionTorque=function(b){
void 0===b&&(b=0);
return b*this.m_angularImpulse
};
g.prototype.SetMaxForce=function(b){
void 0===b&&(b=0);
this.m_maxForce=b
};
g.prototype.GetMaxForce=function(){
return this.m_maxForce
};

g.prototype.SetMaxTorque=function(b){
void 0===b&&(b=0);
this.m_maxTorque=b
};
g.prototype.GetMaxTorque=function(){
return this.m_maxTorque
};
g.prototype.b2FrictionJoint=function(b){
this.__super.b2Joint.call(this,b);
this.m_localAnchorA.SetV(b.localAnchorA);
this.m_localAnchorB.SetV(b.localAnchorB);
this.m_linearMass.SetZero();
this.m_angularMass=0;
this.m_linearImpulse.SetZero();
this.m_angularImpulse=0;
this.m_maxForce=b.maxForce;
this.m_maxTorque=b.maxTorque
};
g.prototype.InitVelocityConstraints=function(b){
var d,
e=0,f=this.m_bodyA,g=this.m_bodyB;
d=f.m_xf.R;
var j=this.m_localAnchorA.x-f.m_sweep.localCenter.x,n=this.m_localAnchorA.y-f.m_sweep.localCenter.y,e=d.col1.x*j+d.col2.x*n,n=d.col1.y*j+d.col2.y*n,j=e;
d=g.m_xf.R;
var l=this.m_localAnchorB.x-g.m_sweep.localCenter.x,q=this.m_localAnchorB.y-g.m_sweep.localCenter.y,e=d.col1.x*l+d.col2.x*q,q=d.col1.y*l+d.col2.y*q,l=e;
d=f.m_invMass;
var e=g.m_invMass,p=f.m_invI,r=g.m_invI,t=new c;
t.col1.x=d+e;
t.col2.x=0;
t.col1.y=0;
t.col2.y=d+e;
t.col1.x+=p*n*n;
t.col2.x+=-p*j*
n;
t.col1.y+=-p*j*n;
t.col2.y+=p*j*j;
t.col1.x+=r*q*q;
t.col2.x+=-r*l*q;
t.col1.y+=-r*l*q;
t.col2.y+=r*l*l;
t.GetInverse(this.m_linearMass);
this.m_angularMass=p+r;
0<this.m_angularMass&&(this.m_angularMass=1/this.m_angularMass);
b.warmStarting?(this.m_linearImpulse.x*=b.dtRatio,this.m_linearImpulse.y*=b.dtRatio,this.m_angularImpulse*=b.dtRatio,b=this.m_linearImpulse,f.m_linearVelocity.x-=d*b.x,f.m_linearVelocity.y-=d*b.y,f.m_angularVelocity-=p*(j*b.y-n*b.x+this.m_angularImpulse),g.m_linearVelocity.x+=e*b.x,
g.m_linearVelocity.y+=e*b.y,g.m_angularVelocity+=r*(l*b.y-q*b.x+this.m_angularImpulse)):(this.m_linearImpulse.SetZero(),this.m_angularImpulse=0)
};
g.prototype.SolveVelocityConstraints=function(b){
var c,d=0,g=this.m_bodyA,j=this.m_bodyB,n=g.m_linearVelocity,p=g.m_angularVelocity,l=j.m_linearVelocity,q=j.m_angularVelocity,t=g.m_invMass,r=j.m_invMass,u=g.m_invI,x=j.m_invI;
c=g.m_xf.R;
var y=this.m_localAnchorA.x-g.m_sweep.localCenter.x,z=this.m_localAnchorA.y-g.m_sweep.localCenter.y,d=c.col1.x*y+c.col2.x*
z,z=c.col1.y*y+c.col2.y*z,y=d;
c=j.m_xf.R;
var A=this.m_localAnchorB.x-j.m_sweep.localCenter.x,m=this.m_localAnchorB.y-j.m_sweep.localCenter.y,d=c.col1.x*A+c.col2.x*m,m=c.col1.y*A+c.col2.y*m,A=d,d=-this.m_angularMass*(q-p),C=this.m_angularImpulse;
c=b.dt*this.m_maxTorque;
this.m_angularImpulse=e.Clamp(this.m_angularImpulse+d,-c,c);
d=this.m_angularImpulse-C;
p-=u*d;
q+=x*d;
c=e.MulMV(this.m_linearMass,new f(-(l.x-q*m-n.x+p*z),-(l.y+q*A-n.y-p*y)));
d=this.m_linearImpulse.Copy();
this.m_linearImpulse.Add(c);

c=b.dt*this.m_maxForce;
this.m_linearImpulse.LengthSquared()>c*c&&(this.m_linearImpulse.Normalize(),this.m_linearImpulse.Multiply(c));
c=e.SubtractVV(this.m_linearImpulse,d);
n.x-=t*c.x;
n.y-=t*c.y;
p-=u*(y*c.y-z*c.x);
l.x+=r*c.x;
l.y+=r*c.y;
q+=x*(A*c.y-m*c.x);
g.m_angularVelocity=p;
j.m_angularVelocity=q
};
g.prototype.SolvePositionConstraints=function(){
return!0
};
Box2D.inherit(x,Box2D.Dynamics.Joints.b2JointDef);
x.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
x.b2FrictionJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,
arguments);
this.localAnchorA=new f;
this.localAnchorB=new f
};
x.prototype.b2FrictionJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=A.e_frictionJoint;
this.maxTorque=this.maxForce=0
};
x.prototype.Initialize=function(b,c,d){
this.bodyA=b;
this.bodyB=c;
this.localAnchorA.SetV(this.bodyA.GetLocalPoint(d));
this.localAnchorB.SetV(this.bodyB.GetLocalPoint(d))
};
Box2D.inherit(u,Box2D.Dynamics.Joints.b2Joint);
u.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
u.b2GearJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,
arguments);
this.m_groundAnchor1=new f;
this.m_groundAnchor2=new f;
this.m_localAnchor1=new f;
this.m_localAnchor2=new f;
this.m_J=new z
};
u.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchor1)
};
u.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor2)
};
u.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new f(b*this.m_impulse*this.m_J.linearB.x,b*this.m_impulse*this.m_J.linearB.y)
};
u.prototype.GetReactionTorque=function(b){
void 0===
b&&(b=0);
var c=this.m_bodyB.m_xf.R,d=this.m_localAnchor1.x-this.m_bodyB.m_sweep.localCenter.x,e=this.m_localAnchor1.y-this.m_bodyB.m_sweep.localCenter.y,f=c.col1.x*d+c.col2.x*e,e=c.col1.y*d+c.col2.y*e;
return b*(this.m_impulse*this.m_J.angularB-f*this.m_impulse*this.m_J.linearB.y+e*this.m_impulse*this.m_J.linearB.x)
};
u.prototype.GetRatio=function(){
return this.m_ratio
};
u.prototype.SetRatio=function(b){
void 0===b&&(b=0);
this.m_ratio=b
};
u.prototype.b2GearJoint=function(b){
this.__super.b2Joint.call(this,
b);
var c=parseInt(b.joint1.m_type),d=parseInt(b.joint2.m_type);
this.m_prismatic2=this.m_revolute2=this.m_prismatic1=this.m_revolute1=null;
var e=0,f=0;
this.m_ground1=b.joint1.GetBodyA();
this.m_bodyA=b.joint1.GetBodyB();
c==A.e_revoluteJoint?(this.m_revolute1=b.joint1 instanceof N?b.joint1:null,this.m_groundAnchor1.SetV(this.m_revolute1.m_localAnchor1),this.m_localAnchor1.SetV(this.m_revolute1.m_localAnchor2),e=this.m_revolute1.GetJointAngle()):(this.m_prismatic1=b.joint1 instanceof K?b.joint1:null,
this.m_groundAnchor1.SetV(this.m_prismatic1.m_localAnchor1),this.m_localAnchor1.SetV(this.m_prismatic1.m_localAnchor2),e=this.m_prismatic1.GetJointTranslation());
this.m_ground2=b.joint2.GetBodyA();
this.m_bodyB=b.joint2.GetBodyB();
d==A.e_revoluteJoint?(this.m_revolute2=b.joint2 instanceof N?b.joint2:null,this.m_groundAnchor2.SetV(this.m_revolute2.m_localAnchor1),this.m_localAnchor2.SetV(this.m_revolute2.m_localAnchor2),f=this.m_revolute2.GetJointAngle()):(this.m_prismatic2=b.joint2 instanceof K?b.joint2:
null,this.m_groundAnchor2.SetV(this.m_prismatic2.m_localAnchor1),this.m_localAnchor2.SetV(this.m_prismatic2.m_localAnchor2),f=this.m_prismatic2.GetJointTranslation());
this.m_ratio=b.ratio;
this.m_constant=e+this.m_ratio*f;
this.m_impulse=0
};
u.prototype.InitVelocityConstraints=function(b){
var c=this.m_ground1,d=this.m_ground2,e=this.m_bodyA,f=this.m_bodyB,g=0,j=0,l=0,n=0,p=0,r=0;
this.m_J.SetZero();
this.m_revolute1?(this.m_J.angularA=-1,r+=e.m_invI):(c=c.m_xf.R,j=this.m_prismatic1.m_localXAxis1,g=c.col1.x*
j.x+c.col2.x*j.y,j=c.col1.y*j.x+c.col2.y*j.y,c=e.m_xf.R,l=this.m_localAnchor1.x-e.m_sweep.localCenter.x,n=this.m_localAnchor1.y-e.m_sweep.localCenter.y,p=c.col1.x*l+c.col2.x*n,n=c.col1.y*l+c.col2.y*n,l=p*j-n*g,this.m_J.linearA.Set(-g,-j),this.m_J.angularA=-l,r+=e.m_invMass+e.m_invI*l*l);
this.m_revolute2?(this.m_J.angularB=-this.m_ratio,r+=this.m_ratio*this.m_ratio*f.m_invI):(c=d.m_xf.R,j=this.m_prismatic2.m_localXAxis1,g=c.col1.x*j.x+c.col2.x*j.y,j=c.col1.y*j.x+c.col2.y*j.y,c=f.m_xf.R,l=this.m_localAnchor2.x-
f.m_sweep.localCenter.x,n=this.m_localAnchor2.y-f.m_sweep.localCenter.y,p=c.col1.x*l+c.col2.x*n,n=c.col1.y*l+c.col2.y*n,l=p*j-n*g,this.m_J.linearB.Set(-this.m_ratio*g,-this.m_ratio*j),this.m_J.angularB=-this.m_ratio*l,r+=this.m_ratio*this.m_ratio*(f.m_invMass+f.m_invI*l*l));
this.m_mass=0<r?1/r:0;
b.warmStarting?(e.m_linearVelocity.x+=e.m_invMass*this.m_impulse*this.m_J.linearA.x,e.m_linearVelocity.y+=e.m_invMass*this.m_impulse*this.m_J.linearA.y,e.m_angularVelocity+=e.m_invI*this.m_impulse*this.m_J.angularA,
f.m_linearVelocity.x+=f.m_invMass*this.m_impulse*this.m_J.linearB.x,f.m_linearVelocity.y+=f.m_invMass*this.m_impulse*this.m_J.linearB.y,f.m_angularVelocity+=f.m_invI*this.m_impulse*this.m_J.angularB):this.m_impulse=0
};
u.prototype.SolveVelocityConstraints=function(){
var b=this.m_bodyA,c=this.m_bodyB,d=-this.m_mass*this.m_J.Compute(b.m_linearVelocity,b.m_angularVelocity,c.m_linearVelocity,c.m_angularVelocity);
this.m_impulse+=d;
b.m_linearVelocity.x+=b.m_invMass*d*this.m_J.linearA.x;
b.m_linearVelocity.y+=
b.m_invMass*d*this.m_J.linearA.y;
b.m_angularVelocity+=b.m_invI*d*this.m_J.angularA;
c.m_linearVelocity.x+=c.m_invMass*d*this.m_J.linearB.x;
c.m_linearVelocity.y+=c.m_invMass*d*this.m_J.linearB.y;
c.m_angularVelocity+=c.m_invI*d*this.m_J.angularB
};
u.prototype.SolvePositionConstraints=function(){
var c=this.m_bodyA,d=this.m_bodyB,e=0,f=0,e=this.m_revolute1?this.m_revolute1.GetJointAngle():this.m_prismatic1.GetJointTranslation(),f=this.m_revolute2?this.m_revolute2.GetJointAngle():this.m_prismatic2.GetJointTranslation(),
e=-this.m_mass*(this.m_constant-(e+this.m_ratio*f));
c.m_sweep.c.x+=c.m_invMass*e*this.m_J.linearA.x;
c.m_sweep.c.y+=c.m_invMass*e*this.m_J.linearA.y;
c.m_sweep.a+=c.m_invI*e*this.m_J.angularA;
d.m_sweep.c.x+=d.m_invMass*e*this.m_J.linearB.x;
d.m_sweep.c.y+=d.m_invMass*e*this.m_J.linearB.y;
d.m_sweep.a+=d.m_invI*e*this.m_J.angularB;
c.SynchronizeTransform();
d.SynchronizeTransform();
return 0<b.b2_linearSlop
};
Box2D.inherit(y,Box2D.Dynamics.Joints.b2JointDef);
y.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;

y.b2GearJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments)
};
y.prototype.b2GearJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=A.e_gearJoint;
this.joint2=this.joint1=null;
this.ratio=1
};
z.b2Jacobian=function(){
this.linearA=new f;
this.linearB=new f
};
z.prototype.SetZero=function(){
this.linearA.SetZero();
this.angularA=0;
this.linearB.SetZero();
this.angularB=0
};
z.prototype.Set=function(b,c,d,e){
void 0===c&&(c=0);
void 0===e&&(e=0);
this.linearA.SetV(b);
this.angularA=
c;
this.linearB.SetV(d);
this.angularB=e
};
z.prototype.Compute=function(b,c,d,e){
void 0===c&&(c=0);
void 0===e&&(e=0);
return this.linearA.x*b.x+this.linearA.y*b.y+this.angularA*c+(this.linearB.x*d.x+this.linearB.y*d.y)+this.angularB*e
};
A.b2Joint=function(){
this.m_edgeA=new G;
this.m_edgeB=new G;
this.m_localCenterA=new f;
this.m_localCenterB=new f
};
A.prototype.GetType=function(){
return this.m_type
};
A.prototype.GetAnchorA=function(){
return null
};
A.prototype.GetAnchorB=function(){
return null
};
A.prototype.GetReactionForce=
function(){
return null
};
A.prototype.GetReactionTorque=function(){
return 0
};
A.prototype.GetBodyA=function(){
return this.m_bodyA
};
A.prototype.GetBodyB=function(){
return this.m_bodyB
};
A.prototype.GetNext=function(){
return this.m_next
};
A.prototype.GetUserData=function(){
return this.m_userData
};
A.prototype.SetUserData=function(b){
this.m_userData=b
};
A.prototype.IsActive=function(){
return this.m_bodyA.IsActive()&&this.m_bodyB.IsActive()
};
A.Create=function(b){
var c=null;
switch(b.type){
case A.e_distanceJoint:c=
new p(b instanceof n?b:null);
break;
case A.e_mouseJoint:c=new C(b instanceof O?b:null);
break;
case A.e_prismaticJoint:c=new K(b instanceof P?b:null);
break;
case A.e_revoluteJoint:c=new N(b instanceof Q?b:null);
break;
case A.e_pulleyJoint:c=new I(b instanceof V?b:null);
break;
case A.e_gearJoint:c=new u(b instanceof y?b:null);
break;
case A.e_lineJoint:c=new t(b instanceof J?b:null);
break;
case A.e_weldJoint:c=new X(b instanceof S?b:null);
break;
case A.e_frictionJoint:c=new g(b instanceof x?b:null)
}return c
};

A.Destroy=function(){

};
A.prototype.b2Joint=function(c){
b.b2Assert(c.bodyA!=c.bodyB);
this.m_type=c.type;
this.m_next=this.m_prev=null;
this.m_bodyA=c.bodyA;
this.m_bodyB=c.bodyB;
this.m_collideConnected=c.collideConnected;
this.m_islandFlag=!1;
this.m_userData=c.userData
};
A.prototype.InitVelocityConstraints=function(){

};
A.prototype.SolveVelocityConstraints=function(){

};
A.prototype.FinalizeVelocityConstraints=function(){

};
A.prototype.SolvePositionConstraints=function(){
return!1
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.Joints.b2Joint.e_unknownJoint=
0;
Box2D.Dynamics.Joints.b2Joint.e_revoluteJoint=1;
Box2D.Dynamics.Joints.b2Joint.e_prismaticJoint=2;
Box2D.Dynamics.Joints.b2Joint.e_distanceJoint=3;
Box2D.Dynamics.Joints.b2Joint.e_pulleyJoint=4;
Box2D.Dynamics.Joints.b2Joint.e_mouseJoint=5;
Box2D.Dynamics.Joints.b2Joint.e_gearJoint=6;
Box2D.Dynamics.Joints.b2Joint.e_lineJoint=7;
Box2D.Dynamics.Joints.b2Joint.e_weldJoint=8;
Box2D.Dynamics.Joints.b2Joint.e_frictionJoint=9;
Box2D.Dynamics.Joints.b2Joint.e_inactiveLimit=0;
Box2D.Dynamics.Joints.b2Joint.e_atLowerLimit=
1;
Box2D.Dynamics.Joints.b2Joint.e_atUpperLimit=2;
Box2D.Dynamics.Joints.b2Joint.e_equalLimits=3
});
F.b2JointDef=function(){

};
F.prototype.b2JointDef=function(){
this.type=A.e_unknownJoint;
this.bodyB=this.bodyA=this.userData=null;
this.collideConnected=!1
};
G.b2JointEdge=function(){

};
Box2D.inherit(t,Box2D.Dynamics.Joints.b2Joint);
t.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
t.b2LineJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.m_localAnchor1=new f;
this.m_localAnchor2=
new f;
this.m_localXAxis1=new f;
this.m_localYAxis1=new f;
this.m_axis=new f;
this.m_perp=new f;
this.m_K=new c;
this.m_impulse=new f
};
t.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchor1)
};
t.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor2)
};
t.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new f(b*(this.m_impulse.x*this.m_perp.x+(this.m_motorImpulse+this.m_impulse.y)*this.m_axis.x),b*(this.m_impulse.x*this.m_perp.y+
(this.m_motorImpulse+this.m_impulse.y)*this.m_axis.y))
};
t.prototype.GetReactionTorque=function(b){
void 0===b&&(b=0);
return b*this.m_impulse.y
};
t.prototype.GetJointTranslation=function(){
var b=this.m_bodyA,c=this.m_bodyB,d=b.GetWorldPoint(this.m_localAnchor1),e=c.GetWorldPoint(this.m_localAnchor2),c=e.x-d.x,d=e.y-d.y,b=b.GetWorldVector(this.m_localXAxis1);
return b.x*c+b.y*d
};
t.prototype.GetJointSpeed=function(){
var b=this.m_bodyA,c=this.m_bodyB,d;
d=b.m_xf.R;
var e=this.m_localAnchor1.x-b.m_sweep.localCenter.x,
f=this.m_localAnchor1.y-b.m_sweep.localCenter.y,g=d.col1.x*e+d.col2.x*f,f=d.col1.y*e+d.col2.y*f,e=g;
d=c.m_xf.R;
var j=this.m_localAnchor2.x-c.m_sweep.localCenter.x,l=this.m_localAnchor2.y-c.m_sweep.localCenter.y,g=d.col1.x*j+d.col2.x*l,l=d.col1.y*j+d.col2.y*l,j=g;
d=c.m_sweep.c.x+j-(b.m_sweep.c.x+e);
var g=c.m_sweep.c.y+l-(b.m_sweep.c.y+f),n=b.GetWorldVector(this.m_localXAxis1),p=b.m_linearVelocity,r=c.m_linearVelocity,b=b.m_angularVelocity,c=c.m_angularVelocity;
return d*-b*n.y+g*b*n.x+(n.x*(r.x+-c*
l-p.x- -b*f)+n.y*(r.y+c*j-p.y-b*e))
};
t.prototype.IsLimitEnabled=function(){
return this.m_enableLimit
};
t.prototype.EnableLimit=function(b){
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_enableLimit=b
};
t.prototype.GetLowerLimit=function(){
return this.m_lowerTranslation
};
t.prototype.GetUpperLimit=function(){
return this.m_upperTranslation
};
t.prototype.SetLimits=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_lowerTranslation=b;
this.m_upperTranslation=
c
};
t.prototype.IsMotorEnabled=function(){
return this.m_enableMotor
};
t.prototype.EnableMotor=function(b){
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_enableMotor=b
};
t.prototype.SetMotorSpeed=function(b){
void 0===b&&(b=0);
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_motorSpeed=b
};
t.prototype.GetMotorSpeed=function(){
return this.m_motorSpeed
};
t.prototype.SetMaxMotorForce=function(b){
void 0===b&&(b=0);
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_maxMotorForce=
b
};
t.prototype.GetMaxMotorForce=function(){
return this.m_maxMotorForce
};
t.prototype.GetMotorForce=function(){
return this.m_motorImpulse
};
t.prototype.b2LineJoint=function(b){
this.__super.b2Joint.call(this,b);
this.m_localAnchor1.SetV(b.localAnchorA);
this.m_localAnchor2.SetV(b.localAnchorB);
this.m_localXAxis1.SetV(b.localAxisA);
this.m_localYAxis1.x=-this.m_localXAxis1.y;
this.m_localYAxis1.y=this.m_localXAxis1.x;
this.m_impulse.SetZero();
this.m_motorImpulse=this.m_motorMass=0;
this.m_lowerTranslation=b.lowerTranslation;

this.m_upperTranslation=b.upperTranslation;
this.m_maxMotorForce=b.maxMotorForce;
this.m_motorSpeed=b.motorSpeed;
this.m_enableLimit=b.enableLimit;
this.m_enableMotor=b.enableMotor;
this.m_limitState=A.e_inactiveLimit;
this.m_axis.SetZero();
this.m_perp.SetZero()
};
t.prototype.InitVelocityConstraints=function(c){
var d=this.m_bodyA,f=this.m_bodyB,g,j=0;
this.m_localCenterA.SetV(d.GetLocalCenter());
this.m_localCenterB.SetV(f.GetLocalCenter());
var n=d.GetTransform();
f.GetTransform();
g=d.m_xf.R;
var p=this.m_localAnchor1.x-
this.m_localCenterA.x,l=this.m_localAnchor1.y-this.m_localCenterA.y,j=g.col1.x*p+g.col2.x*l,l=g.col1.y*p+g.col2.y*l,p=j;
g=f.m_xf.R;
var q=this.m_localAnchor2.x-this.m_localCenterB.x,t=this.m_localAnchor2.y-this.m_localCenterB.y,j=g.col1.x*q+g.col2.x*t,t=g.col1.y*q+g.col2.y*t,q=j;
g=f.m_sweep.c.x+q-d.m_sweep.c.x-p;
j=f.m_sweep.c.y+t-d.m_sweep.c.y-l;
this.m_invMassA=d.m_invMass;
this.m_invMassB=f.m_invMass;
this.m_invIA=d.m_invI;
this.m_invIB=f.m_invI;
this.m_axis.SetV(e.MulMV(n.R,this.m_localXAxis1));
this.m_a1=
(g+p)*this.m_axis.y-(j+l)*this.m_axis.x;
this.m_a2=q*this.m_axis.y-t*this.m_axis.x;
this.m_motorMass=this.m_invMassA+this.m_invMassB+this.m_invIA*this.m_a1*this.m_a1+this.m_invIB*this.m_a2*this.m_a2;
this.m_motorMass=this.m_motorMass>Number.MIN_VALUE?1/this.m_motorMass:0;
this.m_perp.SetV(e.MulMV(n.R,this.m_localYAxis1));
this.m_s1=(g+p)*this.m_perp.y-(j+l)*this.m_perp.x;
this.m_s2=q*this.m_perp.y-t*this.m_perp.x;
n=this.m_invMassA;
p=this.m_invMassB;
l=this.m_invIA;
q=this.m_invIB;
this.m_K.col1.x=n+p+l*this.m_s1*
this.m_s1+q*this.m_s2*this.m_s2;
this.m_K.col1.y=l*this.m_s1*this.m_a1+q*this.m_s2*this.m_a2;
this.m_K.col2.x=this.m_K.col1.y;
this.m_K.col2.y=n+p+l*this.m_a1*this.m_a1+q*this.m_a2*this.m_a2;
this.m_enableLimit?(g=this.m_axis.x*g+this.m_axis.y*j,e.Abs(this.m_upperTranslation-this.m_lowerTranslation)<2*b.b2_linearSlop?this.m_limitState=A.e_equalLimits:g<=this.m_lowerTranslation?this.m_limitState!=A.e_atLowerLimit&&(this.m_limitState=A.e_atLowerLimit,this.m_impulse.y=0):g>=this.m_upperTranslation?this.m_limitState!=
A.e_atUpperLimit&&(this.m_limitState=A.e_atUpperLimit,this.m_impulse.y=0):(this.m_limitState=A.e_inactiveLimit,this.m_impulse.y=0)):this.m_limitState=A.e_inactiveLimit;
!1==this.m_enableMotor&&(this.m_motorImpulse=0);
c.warmStarting?(this.m_impulse.x*=c.dtRatio,this.m_impulse.y*=c.dtRatio,this.m_motorImpulse*=c.dtRatio,c=this.m_impulse.x*this.m_perp.x+(this.m_motorImpulse+this.m_impulse.y)*this.m_axis.x,g=this.m_impulse.x*this.m_perp.y+(this.m_motorImpulse+this.m_impulse.y)*this.m_axis.y,j=this.m_impulse.x*
this.m_s1+(this.m_motorImpulse+this.m_impulse.y)*this.m_a1,n=this.m_impulse.x*this.m_s2+(this.m_motorImpulse+this.m_impulse.y)*this.m_a2,d.m_linearVelocity.x-=this.m_invMassA*c,d.m_linearVelocity.y-=this.m_invMassA*g,d.m_angularVelocity-=this.m_invIA*j,f.m_linearVelocity.x+=this.m_invMassB*c,f.m_linearVelocity.y+=this.m_invMassB*g,f.m_angularVelocity+=this.m_invIB*n):(this.m_impulse.SetZero(),this.m_motorImpulse=0)
};
t.prototype.SolveVelocityConstraints=function(b){
var c=this.m_bodyA,d=this.m_bodyB,
g=c.m_linearVelocity,j=c.m_angularVelocity,n=d.m_linearVelocity,p=d.m_angularVelocity,l=0,q=0,t=0,r=0;
this.m_enableMotor&&this.m_limitState!=A.e_equalLimits&&(r=this.m_motorMass*(this.m_motorSpeed-(this.m_axis.x*(n.x-g.x)+this.m_axis.y*(n.y-g.y)+this.m_a2*p-this.m_a1*j)),l=this.m_motorImpulse,q=b.dt*this.m_maxMotorForce,this.m_motorImpulse=e.Clamp(this.m_motorImpulse+r,-q,q),r=this.m_motorImpulse-l,l=r*this.m_axis.x,q=r*this.m_axis.y,t=r*this.m_a1,r*=this.m_a2,g.x-=this.m_invMassA*l,g.y-=this.m_invMassA*
q,j-=this.m_invIA*t,n.x+=this.m_invMassB*l,n.y+=this.m_invMassB*q,p+=this.m_invIB*r);
q=this.m_perp.x*(n.x-g.x)+this.m_perp.y*(n.y-g.y)+this.m_s2*p-this.m_s1*j;
this.m_enableLimit&&this.m_limitState!=A.e_inactiveLimit?(t=this.m_axis.x*(n.x-g.x)+this.m_axis.y*(n.y-g.y)+this.m_a2*p-this.m_a1*j,l=this.m_impulse.Copy(),b=this.m_K.Solve(new f,-q,-t),this.m_impulse.Add(b),this.m_limitState==A.e_atLowerLimit?this.m_impulse.y=e.Max(this.m_impulse.y,0):this.m_limitState==A.e_atUpperLimit&&(this.m_impulse.y=
e.Min(this.m_impulse.y,0)),q=-q-(this.m_impulse.y-l.y)*this.m_K.col2.x,t=0!=this.m_K.col1.x?q/this.m_K.col1.x+l.x:l.x,this.m_impulse.x=t,b.x=this.m_impulse.x-l.x,b.y=this.m_impulse.y-l.y,l=b.x*this.m_perp.x+b.y*this.m_axis.x,q=b.x*this.m_perp.y+b.y*this.m_axis.y,t=b.x*this.m_s1+b.y*this.m_a1,r=b.x*this.m_s2+b.y*this.m_a2):(b=0!=this.m_K.col1.x?-q/this.m_K.col1.x:0,this.m_impulse.x+=b,l=b*this.m_perp.x,q=b*this.m_perp.y,t=b*this.m_s1,r=b*this.m_s2);
g.x-=this.m_invMassA*l;
g.y-=this.m_invMassA*q;
j-=
this.m_invIA*t;
n.x+=this.m_invMassB*l;
n.y+=this.m_invMassB*q;
p+=this.m_invIB*r;
c.m_linearVelocity.SetV(g);
c.m_angularVelocity=j;
d.m_linearVelocity.SetV(n);
d.m_angularVelocity=p
};
t.prototype.SolvePositionConstraints=function(){
var d=this.m_bodyA,g=this.m_bodyB,j=d.m_sweep.c,n=d.m_sweep.a,p=g.m_sweep.c,t=g.m_sweep.a,u,l=0,q=0,x=0,r=0,D=0,y=0,q=!1,z=0,A=c.FromAngle(n),x=c.FromAngle(t);
u=A;
var y=this.m_localAnchor1.x-this.m_localCenterA.x,C=this.m_localAnchor1.y-this.m_localCenterA.y,l=u.col1.x*y+u.col2.x*
C,C=u.col1.y*y+u.col2.y*C,y=l;
u=x;
x=this.m_localAnchor2.x-this.m_localCenterB.x;
r=this.m_localAnchor2.y-this.m_localCenterB.y;
l=u.col1.x*x+u.col2.x*r;
r=u.col1.y*x+u.col2.y*r;
x=l;
u=p.x+x-j.x-y;
l=p.y+r-j.y-C;
if(this.m_enableLimit){
this.m_axis=e.MulMV(A,this.m_localXAxis1);
this.m_a1=(u+y)*this.m_axis.y-(l+C)*this.m_axis.x;
this.m_a2=x*this.m_axis.y-r*this.m_axis.x;
var m=this.m_axis.x*u+this.m_axis.y*l;
e.Abs(this.m_upperTranslation-this.m_lowerTranslation)<2*b.b2_linearSlop?(z=e.Clamp(m,-b.b2_maxLinearCorrection,
b.b2_maxLinearCorrection),D=e.Abs(m),q=!0):m<=this.m_lowerTranslation?(z=e.Clamp(m-this.m_lowerTranslation+b.b2_linearSlop,-b.b2_maxLinearCorrection,0),D=this.m_lowerTranslation-m,q=!0):m>=this.m_upperTranslation&&(z=e.Clamp(m-this.m_upperTranslation+b.b2_linearSlop,0,b.b2_maxLinearCorrection),D=m-this.m_upperTranslation,q=!0)
}this.m_perp=e.MulMV(A,this.m_localYAxis1);
this.m_s1=(u+y)*this.m_perp.y-(l+C)*this.m_perp.x;
this.m_s2=x*this.m_perp.y-r*this.m_perp.x;
A=new f;
C=this.m_perp.x*u+this.m_perp.y*
l;
D=e.Max(D,e.Abs(C));
y=0;
q?(q=this.m_invMassA,x=this.m_invMassB,r=this.m_invIA,u=this.m_invIB,this.m_K.col1.x=q+x+r*this.m_s1*this.m_s1+u*this.m_s2*this.m_s2,this.m_K.col1.y=r*this.m_s1*this.m_a1+u*this.m_s2*this.m_a2,this.m_K.col2.x=this.m_K.col1.y,this.m_K.col2.y=q+x+r*this.m_a1*this.m_a1+u*this.m_a2*this.m_a2,this.m_K.Solve(A,-C,-z)):(q=this.m_invMassA,x=this.m_invMassB,r=this.m_invIA,u=this.m_invIB,z=q+x+r*this.m_s1*this.m_s1+u*this.m_s2*this.m_s2,A.x=0!=z?-C/z:0,A.y=0);
z=A.x*this.m_perp.x+A.y*
this.m_axis.x;
q=A.x*this.m_perp.y+A.y*this.m_axis.y;
C=A.x*this.m_s1+A.y*this.m_a1;
A=A.x*this.m_s2+A.y*this.m_a2;
j.x-=this.m_invMassA*z;
j.y-=this.m_invMassA*q;
n-=this.m_invIA*C;
p.x+=this.m_invMassB*z;
p.y+=this.m_invMassB*q;
t+=this.m_invIB*A;
d.m_sweep.a=n;
g.m_sweep.a=t;
d.SynchronizeTransform();
g.SynchronizeTransform();
return D<=b.b2_linearSlop&&y<=b.b2_angularSlop
};
Box2D.inherit(J,Box2D.Dynamics.Joints.b2JointDef);
J.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
J.b2LineJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,
arguments);
this.localAnchorA=new f;
this.localAnchorB=new f;
this.localAxisA=new f
};
J.prototype.b2LineJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=A.e_lineJoint;
this.localAxisA.Set(1,0);
this.enableLimit=!1;
this.upperTranslation=this.lowerTranslation=0;
this.enableMotor=!1;
this.motorSpeed=this.maxMotorForce=0
};
J.prototype.Initialize=function(b,c,d,e){
this.bodyA=b;
this.bodyB=c;
this.localAnchorA=this.bodyA.GetLocalPoint(d);
this.localAnchorB=this.bodyB.GetLocalPoint(d);
this.localAxisA=
this.bodyA.GetLocalVector(e)
};
Box2D.inherit(C,Box2D.Dynamics.Joints.b2Joint);
C.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
C.b2MouseJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.K=new c;
this.K1=new c;
this.K2=new c;
this.m_localAnchor=new f;
this.m_target=new f;
this.m_impulse=new f;
this.m_mass=new c;
this.m_C=new f
};
C.prototype.GetAnchorA=function(){
return this.m_target
};
C.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor)
};

C.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new f(b*this.m_impulse.x,b*this.m_impulse.y)
};
C.prototype.GetReactionTorque=function(){
return 0
};
C.prototype.GetTarget=function(){
return this.m_target
};
C.prototype.SetTarget=function(b){
!1==this.m_bodyB.IsAwake()&&this.m_bodyB.SetAwake(!0);
this.m_target=b
};
C.prototype.GetMaxForce=function(){
return this.m_maxForce
};
C.prototype.SetMaxForce=function(b){
void 0===b&&(b=0);
this.m_maxForce=b
};
C.prototype.GetFrequency=function(){
return this.m_frequencyHz
};

C.prototype.SetFrequency=function(b){
void 0===b&&(b=0);
this.m_frequencyHz=b
};
C.prototype.GetDampingRatio=function(){
return this.m_dampingRatio
};
C.prototype.SetDampingRatio=function(b){
void 0===b&&(b=0);
this.m_dampingRatio=b
};
C.prototype.b2MouseJoint=function(b){
this.__super.b2Joint.call(this,b);
this.m_target.SetV(b.target);
var c=this.m_target.x-this.m_bodyB.m_xf.position.x,d=this.m_target.y-this.m_bodyB.m_xf.position.y,e=this.m_bodyB.m_xf.R;
this.m_localAnchor.x=c*e.col1.x+d*e.col1.y;
this.m_localAnchor.y=
c*e.col2.x+d*e.col2.y;
this.m_maxForce=b.maxForce;
this.m_impulse.SetZero();
this.m_frequencyHz=b.frequencyHz;
this.m_dampingRatio=b.dampingRatio;
this.m_gamma=this.m_beta=0
};
C.prototype.InitVelocityConstraints=function(b){
var c=this.m_bodyB,d=c.GetMass(),e=2*Math.PI*this.m_frequencyHz,f=d*e*e;
this.m_gamma=b.dt*(2*d*this.m_dampingRatio*e+b.dt*f);
this.m_gamma=0!=this.m_gamma?1/this.m_gamma:0;
this.m_beta=b.dt*f*this.m_gamma;
var f=c.m_xf.R,d=this.m_localAnchor.x-c.m_sweep.localCenter.x,e=this.m_localAnchor.y-
c.m_sweep.localCenter.y,g=f.col1.x*d+f.col2.x*e,e=f.col1.y*d+f.col2.y*e,d=g,f=c.m_invMass,g=c.m_invI;
this.K1.col1.x=f;
this.K1.col2.x=0;
this.K1.col1.y=0;
this.K1.col2.y=f;
this.K2.col1.x=g*e*e;
this.K2.col2.x=-g*d*e;
this.K2.col1.y=-g*d*e;
this.K2.col2.y=g*d*d;
this.K.SetM(this.K1);
this.K.AddM(this.K2);
this.K.col1.x+=this.m_gamma;
this.K.col2.y+=this.m_gamma;
this.K.GetInverse(this.m_mass);
this.m_C.x=c.m_sweep.c.x+d-this.m_target.x;
this.m_C.y=c.m_sweep.c.y+e-this.m_target.y;
c.m_angularVelocity*=0.98;
this.m_impulse.x*=
b.dtRatio;
this.m_impulse.y*=b.dtRatio;
c.m_linearVelocity.x+=f*this.m_impulse.x;
c.m_linearVelocity.y+=f*this.m_impulse.y;
c.m_angularVelocity+=g*(d*this.m_impulse.y-e*this.m_impulse.x)
};
C.prototype.SolveVelocityConstraints=function(b){
var c=this.m_bodyB,d,e=0,f=0;
d=c.m_xf.R;
var g=this.m_localAnchor.x-c.m_sweep.localCenter.x,j=this.m_localAnchor.y-c.m_sweep.localCenter.y,e=d.col1.x*g+d.col2.x*j,j=d.col1.y*g+d.col2.y*j,g=e,e=c.m_linearVelocity.x+-c.m_angularVelocity*j,l=c.m_linearVelocity.y+c.m_angularVelocity*
g;
d=this.m_mass;
e=e+this.m_beta*this.m_C.x+this.m_gamma*this.m_impulse.x;
f=l+this.m_beta*this.m_C.y+this.m_gamma*this.m_impulse.y;
l=-(d.col1.x*e+d.col2.x*f);
f=-(d.col1.y*e+d.col2.y*f);
d=this.m_impulse.x;
e=this.m_impulse.y;
this.m_impulse.x+=l;
this.m_impulse.y+=f;
b=b.dt*this.m_maxForce;
this.m_impulse.LengthSquared()>b*b&&this.m_impulse.Multiply(b/this.m_impulse.Length());
l=this.m_impulse.x-d;
f=this.m_impulse.y-e;
c.m_linearVelocity.x+=c.m_invMass*l;
c.m_linearVelocity.y+=c.m_invMass*f;
c.m_angularVelocity+=
c.m_invI*(g*f-j*l)
};
C.prototype.SolvePositionConstraints=function(){
return!0
};
Box2D.inherit(O,Box2D.Dynamics.Joints.b2JointDef);
O.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
O.b2MouseJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments);
this.target=new f
};
O.prototype.b2MouseJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=A.e_mouseJoint;
this.maxForce=0;
this.frequencyHz=5;
this.dampingRatio=0.7
};
Box2D.inherit(K,Box2D.Dynamics.Joints.b2Joint);

K.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
K.b2PrismaticJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.m_localAnchor1=new f;
this.m_localAnchor2=new f;
this.m_localXAxis1=new f;
this.m_localYAxis1=new f;
this.m_axis=new f;
this.m_perp=new f;
this.m_K=new d;
this.m_impulse=new j
};
K.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchor1)
};
K.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor2)
};

K.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new f(b*(this.m_impulse.x*this.m_perp.x+(this.m_motorImpulse+this.m_impulse.z)*this.m_axis.x),b*(this.m_impulse.x*this.m_perp.y+(this.m_motorImpulse+this.m_impulse.z)*this.m_axis.y))
};
K.prototype.GetReactionTorque=function(b){
void 0===b&&(b=0);
return b*this.m_impulse.y
};
K.prototype.GetJointTranslation=function(){
var b=this.m_bodyA,c=this.m_bodyB,d=b.GetWorldPoint(this.m_localAnchor1),e=c.GetWorldPoint(this.m_localAnchor2),c=e.x-d.x,
d=e.y-d.y,b=b.GetWorldVector(this.m_localXAxis1);
return b.x*c+b.y*d
};
K.prototype.GetJointSpeed=function(){
var b=this.m_bodyA,c=this.m_bodyB,d;
d=b.m_xf.R;
var e=this.m_localAnchor1.x-b.m_sweep.localCenter.x,f=this.m_localAnchor1.y-b.m_sweep.localCenter.y,g=d.col1.x*e+d.col2.x*f,f=d.col1.y*e+d.col2.y*f,e=g;
d=c.m_xf.R;
var j=this.m_localAnchor2.x-c.m_sweep.localCenter.x,l=this.m_localAnchor2.y-c.m_sweep.localCenter.y,g=d.col1.x*j+d.col2.x*l,l=d.col1.y*j+d.col2.y*l,j=g;
d=c.m_sweep.c.x+j-(b.m_sweep.c.x+
e);
var g=c.m_sweep.c.y+l-(b.m_sweep.c.y+f),n=b.GetWorldVector(this.m_localXAxis1),p=b.m_linearVelocity,r=c.m_linearVelocity,b=b.m_angularVelocity,c=c.m_angularVelocity;
return d*-b*n.y+g*b*n.x+(n.x*(r.x+-c*l-p.x- -b*f)+n.y*(r.y+c*j-p.y-b*e))
};
K.prototype.IsLimitEnabled=function(){
return this.m_enableLimit
};
K.prototype.EnableLimit=function(b){
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_enableLimit=b
};
K.prototype.GetLowerLimit=function(){
return this.m_lowerTranslation
};
K.prototype.GetUpperLimit=
function(){
return this.m_upperTranslation
};
K.prototype.SetLimits=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_lowerTranslation=b;
this.m_upperTranslation=c
};
K.prototype.IsMotorEnabled=function(){
return this.m_enableMotor
};
K.prototype.EnableMotor=function(b){
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_enableMotor=b
};
K.prototype.SetMotorSpeed=function(b){
void 0===b&&(b=0);
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);

this.m_motorSpeed=b
};
K.prototype.GetMotorSpeed=function(){
return this.m_motorSpeed
};
K.prototype.SetMaxMotorForce=function(b){
void 0===b&&(b=0);
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_maxMotorForce=b
};
K.prototype.GetMotorForce=function(){
return this.m_motorImpulse
};
K.prototype.b2PrismaticJoint=function(b){
this.__super.b2Joint.call(this,b);
this.m_localAnchor1.SetV(b.localAnchorA);
this.m_localAnchor2.SetV(b.localAnchorB);
this.m_localXAxis1.SetV(b.localAxisA);
this.m_localYAxis1.x=-this.m_localXAxis1.y;

this.m_localYAxis1.y=this.m_localXAxis1.x;
this.m_refAngle=b.referenceAngle;
this.m_impulse.SetZero();
this.m_motorImpulse=this.m_motorMass=0;
this.m_lowerTranslation=b.lowerTranslation;
this.m_upperTranslation=b.upperTranslation;
this.m_maxMotorForce=b.maxMotorForce;
this.m_motorSpeed=b.motorSpeed;
this.m_enableLimit=b.enableLimit;
this.m_enableMotor=b.enableMotor;
this.m_limitState=A.e_inactiveLimit;
this.m_axis.SetZero();
this.m_perp.SetZero()
};
K.prototype.InitVelocityConstraints=function(c){
var d=this.m_bodyA,
f=this.m_bodyB,g,j=0;
this.m_localCenterA.SetV(d.GetLocalCenter());
this.m_localCenterB.SetV(f.GetLocalCenter());
var n=d.GetTransform();
f.GetTransform();
g=d.m_xf.R;
var p=this.m_localAnchor1.x-this.m_localCenterA.x,l=this.m_localAnchor1.y-this.m_localCenterA.y,j=g.col1.x*p+g.col2.x*l,l=g.col1.y*p+g.col2.y*l,p=j;
g=f.m_xf.R;
var q=this.m_localAnchor2.x-this.m_localCenterB.x,t=this.m_localAnchor2.y-this.m_localCenterB.y,j=g.col1.x*q+g.col2.x*t,t=g.col1.y*q+g.col2.y*t,q=j;
g=f.m_sweep.c.x+q-d.m_sweep.c.x-
p;
j=f.m_sweep.c.y+t-d.m_sweep.c.y-l;
this.m_invMassA=d.m_invMass;
this.m_invMassB=f.m_invMass;
this.m_invIA=d.m_invI;
this.m_invIB=f.m_invI;
this.m_axis.SetV(e.MulMV(n.R,this.m_localXAxis1));
this.m_a1=(g+p)*this.m_axis.y-(j+l)*this.m_axis.x;
this.m_a2=q*this.m_axis.y-t*this.m_axis.x;
this.m_motorMass=this.m_invMassA+this.m_invMassB+this.m_invIA*this.m_a1*this.m_a1+this.m_invIB*this.m_a2*this.m_a2;
this.m_motorMass>Number.MIN_VALUE&&(this.m_motorMass=1/this.m_motorMass);
this.m_perp.SetV(e.MulMV(n.R,this.m_localYAxis1));

this.m_s1=(g+p)*this.m_perp.y-(j+l)*this.m_perp.x;
this.m_s2=q*this.m_perp.y-t*this.m_perp.x;
n=this.m_invMassA;
p=this.m_invMassB;
l=this.m_invIA;
q=this.m_invIB;
this.m_K.col1.x=n+p+l*this.m_s1*this.m_s1+q*this.m_s2*this.m_s2;
this.m_K.col1.y=l*this.m_s1+q*this.m_s2;
this.m_K.col1.z=l*this.m_s1*this.m_a1+q*this.m_s2*this.m_a2;
this.m_K.col2.x=this.m_K.col1.y;
this.m_K.col2.y=l+q;
this.m_K.col2.z=l*this.m_a1+q*this.m_a2;
this.m_K.col3.x=this.m_K.col1.z;
this.m_K.col3.y=this.m_K.col2.z;
this.m_K.col3.z=n+p+l*this.m_a1*
this.m_a1+q*this.m_a2*this.m_a2;
this.m_enableLimit?(g=this.m_axis.x*g+this.m_axis.y*j,e.Abs(this.m_upperTranslation-this.m_lowerTranslation)<2*b.b2_linearSlop?this.m_limitState=A.e_equalLimits:g<=this.m_lowerTranslation?this.m_limitState!=A.e_atLowerLimit&&(this.m_limitState=A.e_atLowerLimit,this.m_impulse.z=0):g>=this.m_upperTranslation?this.m_limitState!=A.e_atUpperLimit&&(this.m_limitState=A.e_atUpperLimit,this.m_impulse.z=0):(this.m_limitState=A.e_inactiveLimit,this.m_impulse.z=0)):this.m_limitState=
A.e_inactiveLimit;
!1==this.m_enableMotor&&(this.m_motorImpulse=0);
c.warmStarting?(this.m_impulse.x*=c.dtRatio,this.m_impulse.y*=c.dtRatio,this.m_motorImpulse*=c.dtRatio,c=this.m_impulse.x*this.m_perp.x+(this.m_motorImpulse+this.m_impulse.z)*this.m_axis.x,g=this.m_impulse.x*this.m_perp.y+(this.m_motorImpulse+this.m_impulse.z)*this.m_axis.y,j=this.m_impulse.x*this.m_s1+this.m_impulse.y+(this.m_motorImpulse+this.m_impulse.z)*this.m_a1,n=this.m_impulse.x*this.m_s2+this.m_impulse.y+(this.m_motorImpulse+
this.m_impulse.z)*this.m_a2,d.m_linearVelocity.x-=this.m_invMassA*c,d.m_linearVelocity.y-=this.m_invMassA*g,d.m_angularVelocity-=this.m_invIA*j,f.m_linearVelocity.x+=this.m_invMassB*c,f.m_linearVelocity.y+=this.m_invMassB*g,f.m_angularVelocity+=this.m_invIB*n):(this.m_impulse.SetZero(),this.m_motorImpulse=0)
};
K.prototype.SolveVelocityConstraints=function(b){
var c=this.m_bodyA,d=this.m_bodyB,g=c.m_linearVelocity,n=c.m_angularVelocity,p=d.m_linearVelocity,t=d.m_angularVelocity,l=0,q=0,u=0,r=0;
this.m_enableMotor&&
this.m_limitState!=A.e_equalLimits&&(r=this.m_motorMass*(this.m_motorSpeed-(this.m_axis.x*(p.x-g.x)+this.m_axis.y*(p.y-g.y)+this.m_a2*t-this.m_a1*n)),l=this.m_motorImpulse,b=b.dt*this.m_maxMotorForce,this.m_motorImpulse=e.Clamp(this.m_motorImpulse+r,-b,b),r=this.m_motorImpulse-l,l=r*this.m_axis.x,q=r*this.m_axis.y,u=r*this.m_a1,r*=this.m_a2,g.x-=this.m_invMassA*l,g.y-=this.m_invMassA*q,n-=this.m_invIA*u,p.x+=this.m_invMassB*l,p.y+=this.m_invMassB*q,t+=this.m_invIB*r);
u=this.m_perp.x*(p.x-g.x)+this.m_perp.y*
(p.y-g.y)+this.m_s2*t-this.m_s1*n;
q=t-n;
this.m_enableLimit&&this.m_limitState!=A.e_inactiveLimit?(b=this.m_axis.x*(p.x-g.x)+this.m_axis.y*(p.y-g.y)+this.m_a2*t-this.m_a1*n,l=this.m_impulse.Copy(),b=this.m_K.Solve33(new j,-u,-q,-b),this.m_impulse.Add(b),this.m_limitState==A.e_atLowerLimit?this.m_impulse.z=e.Max(this.m_impulse.z,0):this.m_limitState==A.e_atUpperLimit&&(this.m_impulse.z=e.Min(this.m_impulse.z,0)),u=-u-(this.m_impulse.z-l.z)*this.m_K.col3.x,q=-q-(this.m_impulse.z-l.z)*this.m_K.col3.y,
q=this.m_K.Solve22(new f,u,q),q.x+=l.x,q.y+=l.y,this.m_impulse.x=q.x,this.m_impulse.y=q.y,b.x=this.m_impulse.x-l.x,b.y=this.m_impulse.y-l.y,b.z=this.m_impulse.z-l.z,l=b.x*this.m_perp.x+b.z*this.m_axis.x,q=b.x*this.m_perp.y+b.z*this.m_axis.y,u=b.x*this.m_s1+b.y+b.z*this.m_a1,r=b.x*this.m_s2+b.y+b.z*this.m_a2):(b=this.m_K.Solve22(new f,-u,-q),this.m_impulse.x+=b.x,this.m_impulse.y+=b.y,l=b.x*this.m_perp.x,q=b.x*this.m_perp.y,u=b.x*this.m_s1+b.y,r=b.x*this.m_s2+b.y);
g.x-=this.m_invMassA*l;
g.y-=this.m_invMassA*
q;
n-=this.m_invIA*u;
p.x+=this.m_invMassB*l;
p.y+=this.m_invMassB*q;
t+=this.m_invIB*r;
c.m_linearVelocity.SetV(g);
c.m_angularVelocity=n;
d.m_linearVelocity.SetV(p);
d.m_angularVelocity=t
};
K.prototype.SolvePositionConstraints=function(){
var d=this.m_bodyA,g=this.m_bodyB,n=d.m_sweep.c,p=d.m_sweep.a,t=g.m_sweep.c,u=g.m_sweep.a,x,l=0,q=0,y=0,r=0,D=0,q=!1,A=0,z=c.FromAngle(p),C=c.FromAngle(u);
x=z;
var D=this.m_localAnchor1.x-this.m_localCenterA.x,F=this.m_localAnchor1.y-this.m_localCenterA.y,l=x.col1.x*D+x.col2.x*
F,F=x.col1.y*D+x.col2.y*F,D=l;
x=C;
C=this.m_localAnchor2.x-this.m_localCenterB.x;
y=this.m_localAnchor2.y-this.m_localCenterB.y;
l=x.col1.x*C+x.col2.x*y;
y=x.col1.y*C+x.col2.y*y;
C=l;
x=t.x+C-n.x-D;
l=t.y+y-n.y-F;
if(this.m_enableLimit){
this.m_axis=e.MulMV(z,this.m_localXAxis1);
this.m_a1=(x+D)*this.m_axis.y-(l+F)*this.m_axis.x;
this.m_a2=C*this.m_axis.y-y*this.m_axis.x;
var m=this.m_axis.x*x+this.m_axis.y*l;
e.Abs(this.m_upperTranslation-this.m_lowerTranslation)<2*b.b2_linearSlop?(A=e.Clamp(m,-b.b2_maxLinearCorrection,
b.b2_maxLinearCorrection),r=e.Abs(m),q=!0):m<=this.m_lowerTranslation?(A=e.Clamp(m-this.m_lowerTranslation+b.b2_linearSlop,-b.b2_maxLinearCorrection,0),r=this.m_lowerTranslation-m,q=!0):m>=this.m_upperTranslation&&(A=e.Clamp(m-this.m_upperTranslation+b.b2_linearSlop,0,b.b2_maxLinearCorrection),r=m-this.m_upperTranslation,q=!0)
}this.m_perp=e.MulMV(z,this.m_localYAxis1);
this.m_s1=(x+D)*this.m_perp.y-(l+F)*this.m_perp.x;
this.m_s2=C*this.m_perp.y-y*this.m_perp.x;
z=new j;
F=this.m_perp.x*x+this.m_perp.y*
l;
C=u-p-this.m_refAngle;
r=e.Max(r,e.Abs(F));
D=e.Abs(C);
q?(q=this.m_invMassA,y=this.m_invMassB,x=this.m_invIA,l=this.m_invIB,this.m_K.col1.x=q+y+x*this.m_s1*this.m_s1+l*this.m_s2*this.m_s2,this.m_K.col1.y=x*this.m_s1+l*this.m_s2,this.m_K.col1.z=x*this.m_s1*this.m_a1+l*this.m_s2*this.m_a2,this.m_K.col2.x=this.m_K.col1.y,this.m_K.col2.y=x+l,this.m_K.col2.z=x*this.m_a1+l*this.m_a2,this.m_K.col3.x=this.m_K.col1.z,this.m_K.col3.y=this.m_K.col2.z,this.m_K.col3.z=q+y+x*this.m_a1*this.m_a1+l*this.m_a2*this.m_a2,
this.m_K.Solve33(z,-F,-C,-A)):(q=this.m_invMassA,y=this.m_invMassB,x=this.m_invIA,l=this.m_invIB,A=x*this.m_s1+l*this.m_s2,m=x+l,this.m_K.col1.Set(q+y+x*this.m_s1*this.m_s1+l*this.m_s2*this.m_s2,A,0),this.m_K.col2.Set(A,m,0),A=this.m_K.Solve22(new f,-F,-C),z.x=A.x,z.y=A.y,z.z=0);
A=z.x*this.m_perp.x+z.z*this.m_axis.x;
q=z.x*this.m_perp.y+z.z*this.m_axis.y;
F=z.x*this.m_s1+z.y+z.z*this.m_a1;
z=z.x*this.m_s2+z.y+z.z*this.m_a2;
n.x-=this.m_invMassA*A;
n.y-=this.m_invMassA*q;
p-=this.m_invIA*F;
t.x+=this.m_invMassB*
A;
t.y+=this.m_invMassB*q;
u+=this.m_invIB*z;
d.m_sweep.a=p;
g.m_sweep.a=u;
d.SynchronizeTransform();
g.SynchronizeTransform();
return r<=b.b2_linearSlop&&D<=b.b2_angularSlop
};
Box2D.inherit(P,Box2D.Dynamics.Joints.b2JointDef);
P.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
P.b2PrismaticJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments);
this.localAnchorA=new f;
this.localAnchorB=new f;
this.localAxisA=new f
};
P.prototype.b2PrismaticJointDef=function(){
this.__super.b2JointDef.call(this);

this.type=A.e_prismaticJoint;
this.localAxisA.Set(1,0);
this.referenceAngle=0;
this.enableLimit=!1;
this.upperTranslation=this.lowerTranslation=0;
this.enableMotor=!1;
this.motorSpeed=this.maxMotorForce=0
};
P.prototype.Initialize=function(b,c,d,e){
this.bodyA=b;
this.bodyB=c;
this.localAnchorA=this.bodyA.GetLocalPoint(d);
this.localAnchorB=this.bodyB.GetLocalPoint(d);
this.localAxisA=this.bodyA.GetLocalVector(e);
this.referenceAngle=this.bodyB.GetAngle()-this.bodyA.GetAngle()
};
Box2D.inherit(I,Box2D.Dynamics.Joints.b2Joint);

I.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
I.b2PulleyJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.m_groundAnchor1=new f;
this.m_groundAnchor2=new f;
this.m_localAnchor1=new f;
this.m_localAnchor2=new f;
this.m_u1=new f;
this.m_u2=new f
};
I.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchor1)
};
I.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor2)
};
I.prototype.GetReactionForce=function(b){
void 0===
b&&(b=0);
return new f(b*this.m_impulse*this.m_u2.x,b*this.m_impulse*this.m_u2.y)
};
I.prototype.GetReactionTorque=function(){
return 0
};
I.prototype.GetGroundAnchorA=function(){
var b=this.m_ground.m_xf.position.Copy();
b.Add(this.m_groundAnchor1);
return b
};
I.prototype.GetGroundAnchorB=function(){
var b=this.m_ground.m_xf.position.Copy();
b.Add(this.m_groundAnchor2);
return b
};
I.prototype.GetLength1=function(){
var b=this.m_bodyA.GetWorldPoint(this.m_localAnchor1),c=b.x-(this.m_ground.m_xf.position.x+this.m_groundAnchor1.x),
b=b.y-(this.m_ground.m_xf.position.y+this.m_groundAnchor1.y);
return Math.sqrt(c*c+b*b)
};
I.prototype.GetLength2=function(){
var b=this.m_bodyB.GetWorldPoint(this.m_localAnchor2),c=b.x-(this.m_ground.m_xf.position.x+this.m_groundAnchor2.x),b=b.y-(this.m_ground.m_xf.position.y+this.m_groundAnchor2.y);
return Math.sqrt(c*c+b*b)
};
I.prototype.GetRatio=function(){
return this.m_ratio
};
I.prototype.b2PulleyJoint=function(b){
this.__super.b2Joint.call(this,b);
this.m_ground=this.m_bodyA.m_world.m_groundBody;
this.m_groundAnchor1.x=
b.groundAnchorA.x-this.m_ground.m_xf.position.x;
this.m_groundAnchor1.y=b.groundAnchorA.y-this.m_ground.m_xf.position.y;
this.m_groundAnchor2.x=b.groundAnchorB.x-this.m_ground.m_xf.position.x;
this.m_groundAnchor2.y=b.groundAnchorB.y-this.m_ground.m_xf.position.y;
this.m_localAnchor1.SetV(b.localAnchorA);
this.m_localAnchor2.SetV(b.localAnchorB);
this.m_ratio=b.ratio;
this.m_constant=b.lengthA+this.m_ratio*b.lengthB;
this.m_maxLength1=e.Min(b.maxLengthA,this.m_constant-this.m_ratio*I.b2_minPulleyLength);

this.m_maxLength2=e.Min(b.maxLengthB,(this.m_constant-I.b2_minPulleyLength)/this.m_ratio);
this.m_limitImpulse2=this.m_limitImpulse1=this.m_impulse=0
};
I.prototype.InitVelocityConstraints=function(c){
var d=this.m_bodyA,e=this.m_bodyB,f;
f=d.m_xf.R;
var g=this.m_localAnchor1.x-d.m_sweep.localCenter.x,j=this.m_localAnchor1.y-d.m_sweep.localCenter.y,n=f.col1.x*g+f.col2.x*j,j=f.col1.y*g+f.col2.y*j,g=n;
f=e.m_xf.R;
var l=this.m_localAnchor2.x-e.m_sweep.localCenter.x,q=this.m_localAnchor2.y-e.m_sweep.localCenter.y,
n=f.col1.x*l+f.col2.x*q,q=f.col1.y*l+f.col2.y*q,l=n;
f=e.m_sweep.c.x+l;
var n=e.m_sweep.c.y+q,p=this.m_ground.m_xf.position.x+this.m_groundAnchor2.x,r=this.m_ground.m_xf.position.y+this.m_groundAnchor2.y;
this.m_u1.Set(d.m_sweep.c.x+g-(this.m_ground.m_xf.position.x+this.m_groundAnchor1.x),d.m_sweep.c.y+j-(this.m_ground.m_xf.position.y+this.m_groundAnchor1.y));
this.m_u2.Set(f-p,n-r);
f=this.m_u1.Length();
n=this.m_u2.Length();
f>b.b2_linearSlop?this.m_u1.Multiply(1/f):this.m_u1.SetZero();
n>b.b2_linearSlop?
this.m_u2.Multiply(1/n):this.m_u2.SetZero();
0<this.m_constant-f-this.m_ratio*n?(this.m_state=A.e_inactiveLimit,this.m_impulse=0):this.m_state=A.e_atUpperLimit;
f<this.m_maxLength1?(this.m_limitState1=A.e_inactiveLimit,this.m_limitImpulse1=0):this.m_limitState1=A.e_atUpperLimit;
n<this.m_maxLength2?(this.m_limitState2=A.e_inactiveLimit,this.m_limitImpulse2=0):this.m_limitState2=A.e_atUpperLimit;
f=g*this.m_u1.y-j*this.m_u1.x;
n=l*this.m_u2.y-q*this.m_u2.x;
this.m_limitMass1=d.m_invMass+d.m_invI*f*f;
this.m_limitMass2=
e.m_invMass+e.m_invI*n*n;
this.m_pulleyMass=this.m_limitMass1+this.m_ratio*this.m_ratio*this.m_limitMass2;
this.m_limitMass1=1/this.m_limitMass1;
this.m_limitMass2=1/this.m_limitMass2;
this.m_pulleyMass=1/this.m_pulleyMass;
c.warmStarting?(this.m_impulse*=c.dtRatio,this.m_limitImpulse1*=c.dtRatio,this.m_limitImpulse2*=c.dtRatio,c=(-this.m_impulse-this.m_limitImpulse1)*this.m_u1.x,f=(-this.m_impulse-this.m_limitImpulse1)*this.m_u1.y,n=(-this.m_ratio*this.m_impulse-this.m_limitImpulse2)*this.m_u2.x,p=(-this.m_ratio*
this.m_impulse-this.m_limitImpulse2)*this.m_u2.y,d.m_linearVelocity.x+=d.m_invMass*c,d.m_linearVelocity.y+=d.m_invMass*f,d.m_angularVelocity+=d.m_invI*(g*f-j*c),e.m_linearVelocity.x+=e.m_invMass*n,e.m_linearVelocity.y+=e.m_invMass*p,e.m_angularVelocity+=e.m_invI*(l*p-q*n)):this.m_limitImpulse2=this.m_limitImpulse1=this.m_impulse=0
};
I.prototype.SolveVelocityConstraints=function(){
var b=this.m_bodyA,c=this.m_bodyB,d;
d=b.m_xf.R;
var f=this.m_localAnchor1.x-b.m_sweep.localCenter.x,g=this.m_localAnchor1.y-
b.m_sweep.localCenter.y,j=d.col1.x*f+d.col2.x*g,g=d.col1.y*f+d.col2.y*g,f=j;
d=c.m_xf.R;
var n=this.m_localAnchor2.x-c.m_sweep.localCenter.x,l=this.m_localAnchor2.y-c.m_sweep.localCenter.y,j=d.col1.x*n+d.col2.x*l,l=d.col1.y*n+d.col2.y*l,n=j,q=0,p=0;
this.m_state==A.e_atUpperLimit&&(d=b.m_linearVelocity.x+-b.m_angularVelocity*g,j=b.m_linearVelocity.y+b.m_angularVelocity*f,q=c.m_linearVelocity.x+-c.m_angularVelocity*l,p=c.m_linearVelocity.y+c.m_angularVelocity*n,d=-(this.m_u1.x*d+this.m_u1.y*j)-this.m_ratio*
(this.m_u2.x*q+this.m_u2.y*p),p=this.m_pulleyMass*-d,d=this.m_impulse,this.m_impulse=e.Max(0,this.m_impulse+p),p=this.m_impulse-d,d=-p*this.m_u1.x,j=-p*this.m_u1.y,q=-this.m_ratio*p*this.m_u2.x,p=-this.m_ratio*p*this.m_u2.y,b.m_linearVelocity.x+=b.m_invMass*d,b.m_linearVelocity.y+=b.m_invMass*j,b.m_angularVelocity+=b.m_invI*(f*j-g*d),c.m_linearVelocity.x+=c.m_invMass*q,c.m_linearVelocity.y+=c.m_invMass*p,c.m_angularVelocity+=c.m_invI*(n*p-l*q));
this.m_limitState1==A.e_atUpperLimit&&(d=b.m_linearVelocity.x+
-b.m_angularVelocity*g,j=b.m_linearVelocity.y+b.m_angularVelocity*f,d=-(this.m_u1.x*d+this.m_u1.y*j),p=-this.m_limitMass1*d,d=this.m_limitImpulse1,this.m_limitImpulse1=e.Max(0,this.m_limitImpulse1+p),p=this.m_limitImpulse1-d,d=-p*this.m_u1.x,j=-p*this.m_u1.y,b.m_linearVelocity.x+=b.m_invMass*d,b.m_linearVelocity.y+=b.m_invMass*j,b.m_angularVelocity+=b.m_invI*(f*j-g*d));
this.m_limitState2==A.e_atUpperLimit&&(q=c.m_linearVelocity.x+-c.m_angularVelocity*l,p=c.m_linearVelocity.y+c.m_angularVelocity*n,
d=-(this.m_u2.x*q+this.m_u2.y*p),p=-this.m_limitMass2*d,d=this.m_limitImpulse2,this.m_limitImpulse2=e.Max(0,this.m_limitImpulse2+p),p=this.m_limitImpulse2-d,q=-p*this.m_u2.x,p=-p*this.m_u2.y,c.m_linearVelocity.x+=c.m_invMass*q,c.m_linearVelocity.y+=c.m_invMass*p,c.m_angularVelocity+=c.m_invI*(n*p-l*q))
};
I.prototype.SolvePositionConstraints=function(){
var c=this.m_bodyA,d=this.m_bodyB,f,g=this.m_ground.m_xf.position.x+this.m_groundAnchor1.x,j=this.m_ground.m_xf.position.y+this.m_groundAnchor1.y,n=
this.m_ground.m_xf.position.x+this.m_groundAnchor2.x,p=this.m_ground.m_xf.position.y+this.m_groundAnchor2.y,l=0,q=0,t=0,r=0,u=0,x=0,y=0,z=0;
this.m_state==A.e_atUpperLimit&&(f=c.m_xf.R,l=this.m_localAnchor1.x-c.m_sweep.localCenter.x,q=this.m_localAnchor1.y-c.m_sweep.localCenter.y,u=f.col1.x*l+f.col2.x*q,q=f.col1.y*l+f.col2.y*q,l=u,f=d.m_xf.R,t=this.m_localAnchor2.x-d.m_sweep.localCenter.x,r=this.m_localAnchor2.y-d.m_sweep.localCenter.y,u=f.col1.x*t+f.col2.x*r,r=f.col1.y*t+f.col2.y*r,t=u,f=c.m_sweep.c.x+
l,u=c.m_sweep.c.y+q,x=d.m_sweep.c.x+t,y=d.m_sweep.c.y+r,this.m_u1.Set(f-g,u-j),this.m_u2.Set(x-n,y-p),f=this.m_u1.Length(),u=this.m_u2.Length(),f>b.b2_linearSlop?this.m_u1.Multiply(1/f):this.m_u1.SetZero(),u>b.b2_linearSlop?this.m_u2.Multiply(1/u):this.m_u2.SetZero(),f=this.m_constant-f-this.m_ratio*u,z=e.Max(z,-f),f=e.Clamp(f+b.b2_linearSlop,-b.b2_maxLinearCorrection,0),y=-this.m_pulleyMass*f,f=-y*this.m_u1.x,u=-y*this.m_u1.y,x=-this.m_ratio*y*this.m_u2.x,y=-this.m_ratio*y*this.m_u2.y,c.m_sweep.c.x+=
c.m_invMass*f,c.m_sweep.c.y+=c.m_invMass*u,c.m_sweep.a+=c.m_invI*(l*u-q*f),d.m_sweep.c.x+=d.m_invMass*x,d.m_sweep.c.y+=d.m_invMass*y,d.m_sweep.a+=d.m_invI*(t*y-r*x),c.SynchronizeTransform(),d.SynchronizeTransform());
this.m_limitState1==A.e_atUpperLimit&&(f=c.m_xf.R,l=this.m_localAnchor1.x-c.m_sweep.localCenter.x,q=this.m_localAnchor1.y-c.m_sweep.localCenter.y,u=f.col1.x*l+f.col2.x*q,q=f.col1.y*l+f.col2.y*q,l=u,f=c.m_sweep.c.x+l,u=c.m_sweep.c.y+q,this.m_u1.Set(f-g,u-j),f=this.m_u1.Length(),f>b.b2_linearSlop?
(this.m_u1.x*=1/f,this.m_u1.y*=1/f):this.m_u1.SetZero(),f=this.m_maxLength1-f,z=e.Max(z,-f),f=e.Clamp(f+b.b2_linearSlop,-b.b2_maxLinearCorrection,0),y=-this.m_limitMass1*f,f=-y*this.m_u1.x,u=-y*this.m_u1.y,c.m_sweep.c.x+=c.m_invMass*f,c.m_sweep.c.y+=c.m_invMass*u,c.m_sweep.a+=c.m_invI*(l*u-q*f),c.SynchronizeTransform());
this.m_limitState2==A.e_atUpperLimit&&(f=d.m_xf.R,t=this.m_localAnchor2.x-d.m_sweep.localCenter.x,r=this.m_localAnchor2.y-d.m_sweep.localCenter.y,u=f.col1.x*t+f.col2.x*r,r=f.col1.y*
t+f.col2.y*r,t=u,x=d.m_sweep.c.x+t,y=d.m_sweep.c.y+r,this.m_u2.Set(x-n,y-p),u=this.m_u2.Length(),u>b.b2_linearSlop?(this.m_u2.x*=1/u,this.m_u2.y*=1/u):this.m_u2.SetZero(),f=this.m_maxLength2-u,z=e.Max(z,-f),f=e.Clamp(f+b.b2_linearSlop,-b.b2_maxLinearCorrection,0),y=-this.m_limitMass2*f,x=-y*this.m_u2.x,y=-y*this.m_u2.y,d.m_sweep.c.x+=d.m_invMass*x,d.m_sweep.c.y+=d.m_invMass*y,d.m_sweep.a+=d.m_invI*(t*y-r*x),d.SynchronizeTransform());
return z<b.b2_linearSlop
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.Joints.b2PulleyJoint.b2_minPulleyLength=
2
});
Box2D.inherit(V,Box2D.Dynamics.Joints.b2JointDef);
V.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
V.b2PulleyJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments);
this.groundAnchorA=new f;
this.groundAnchorB=new f;
this.localAnchorA=new f;
this.localAnchorB=new f
};
V.prototype.b2PulleyJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=A.e_pulleyJoint;
this.groundAnchorA.Set(-1,1);
this.groundAnchorB.Set(1,1);
this.localAnchorA.Set(-1,0);
this.localAnchorB.Set(1,
0);
this.maxLengthB=this.lengthB=this.maxLengthA=this.lengthA=0;
this.ratio=1;
this.collideConnected=!0
};
V.prototype.Initialize=function(b,c,d,e,f,g,j){
void 0===j&&(j=0);
this.bodyA=b;
this.bodyB=c;
this.groundAnchorA.SetV(d);
this.groundAnchorB.SetV(e);
this.localAnchorA=this.bodyA.GetLocalPoint(f);
this.localAnchorB=this.bodyB.GetLocalPoint(g);
b=f.x-d.x;
d=f.y-d.y;
this.lengthA=Math.sqrt(b*b+d*d);
d=g.x-e.x;
e=g.y-e.y;
this.lengthB=Math.sqrt(d*d+e*e);
this.ratio=j;
j=this.lengthA+this.ratio*this.lengthB;
this.maxLengthA=
j-this.ratio*I.b2_minPulleyLength;
this.maxLengthB=(j-I.b2_minPulleyLength)/this.ratio
};
Box2D.inherit(N,Box2D.Dynamics.Joints.b2Joint);
N.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
N.b2RevoluteJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.K=new c;
this.K1=new c;
this.K2=new c;
this.K3=new c;
this.impulse3=new j;
this.impulse2=new f;
this.reduced=new f;
this.m_localAnchor1=new f;
this.m_localAnchor2=new f;
this.m_impulse=new j;
this.m_mass=new d
};
N.prototype.GetAnchorA=
function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchor1)
};
N.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor2)
};
N.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new f(b*this.m_impulse.x,b*this.m_impulse.y)
};
N.prototype.GetReactionTorque=function(b){
void 0===b&&(b=0);
return b*this.m_impulse.z
};
N.prototype.GetJointAngle=function(){
return this.m_bodyB.m_sweep.a-this.m_bodyA.m_sweep.a-this.m_referenceAngle
};
N.prototype.GetJointSpeed=function(){
return this.m_bodyB.m_angularVelocity-
this.m_bodyA.m_angularVelocity
};
N.prototype.IsLimitEnabled=function(){
return this.m_enableLimit
};
N.prototype.EnableLimit=function(b){
this.m_enableLimit=b
};
N.prototype.GetLowerLimit=function(){
return this.m_lowerAngle
};
N.prototype.GetUpperLimit=function(){
return this.m_upperAngle
};
N.prototype.SetLimits=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
this.m_lowerAngle=b;
this.m_upperAngle=c
};
N.prototype.IsMotorEnabled=function(){
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
return this.m_enableMotor
};

N.prototype.EnableMotor=function(b){
this.m_enableMotor=b
};
N.prototype.SetMotorSpeed=function(b){
void 0===b&&(b=0);
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_motorSpeed=b
};
N.prototype.GetMotorSpeed=function(){
return this.m_motorSpeed
};
N.prototype.SetMaxMotorTorque=function(b){
void 0===b&&(b=0);
this.m_maxMotorTorque=b
};
N.prototype.GetMotorTorque=function(){
return this.m_maxMotorTorque
};
N.prototype.b2RevoluteJoint=function(b){
this.__super.b2Joint.call(this,b);
this.m_localAnchor1.SetV(b.localAnchorA);

this.m_localAnchor2.SetV(b.localAnchorB);
this.m_referenceAngle=b.referenceAngle;
this.m_impulse.SetZero();
this.m_motorImpulse=0;
this.m_lowerAngle=b.lowerAngle;
this.m_upperAngle=b.upperAngle;
this.m_maxMotorTorque=b.maxMotorTorque;
this.m_motorSpeed=b.motorSpeed;
this.m_enableLimit=b.enableLimit;
this.m_enableMotor=b.enableMotor;
this.m_limitState=A.e_inactiveLimit
};
N.prototype.InitVelocityConstraints=function(c){
var d=this.m_bodyA,f=this.m_bodyB,g,j=0;
g=d.m_xf.R;
var n=this.m_localAnchor1.x-d.m_sweep.localCenter.x,
p=this.m_localAnchor1.y-d.m_sweep.localCenter.y,j=g.col1.x*n+g.col2.x*p,p=g.col1.y*n+g.col2.y*p,n=j;
g=f.m_xf.R;
var l=this.m_localAnchor2.x-f.m_sweep.localCenter.x,q=this.m_localAnchor2.y-f.m_sweep.localCenter.y,j=g.col1.x*l+g.col2.x*q,q=g.col1.y*l+g.col2.y*q,l=j;
g=d.m_invMass;
var j=f.m_invMass,t=d.m_invI,r=f.m_invI;
this.m_mass.col1.x=g+j+p*p*t+q*q*r;
this.m_mass.col2.x=-p*n*t-q*l*r;
this.m_mass.col3.x=-p*t-q*r;
this.m_mass.col1.y=this.m_mass.col2.x;
this.m_mass.col2.y=g+j+n*n*t+l*l*r;
this.m_mass.col3.y=
n*t+l*r;
this.m_mass.col1.z=this.m_mass.col3.x;
this.m_mass.col2.z=this.m_mass.col3.y;
this.m_mass.col3.z=t+r;
this.m_motorMass=1/(t+r);
!1==this.m_enableMotor&&(this.m_motorImpulse=0);
if(this.m_enableLimit){
var u=f.m_sweep.a-d.m_sweep.a-this.m_referenceAngle;
e.Abs(this.m_upperAngle-this.m_lowerAngle)<2*b.b2_angularSlop?this.m_limitState=A.e_equalLimits:u<=this.m_lowerAngle?(this.m_limitState!=A.e_atLowerLimit&&(this.m_impulse.z=0),this.m_limitState=A.e_atLowerLimit):u>=this.m_upperAngle?(this.m_limitState!=
A.e_atUpperLimit&&(this.m_impulse.z=0),this.m_limitState=A.e_atUpperLimit):(this.m_limitState=A.e_inactiveLimit,this.m_impulse.z=0)
}else this.m_limitState=A.e_inactiveLimit;
c.warmStarting?(this.m_impulse.x*=c.dtRatio,this.m_impulse.y*=c.dtRatio,this.m_motorImpulse*=c.dtRatio,c=this.m_impulse.x,u=this.m_impulse.y,d.m_linearVelocity.x-=g*c,d.m_linearVelocity.y-=g*u,d.m_angularVelocity-=t*(n*u-p*c+this.m_motorImpulse+this.m_impulse.z),f.m_linearVelocity.x+=j*c,f.m_linearVelocity.y+=j*u,f.m_angularVelocity+=
r*(l*u-q*c+this.m_motorImpulse+this.m_impulse.z)):(this.m_impulse.SetZero(),this.m_motorImpulse=0)
};
N.prototype.SolveVelocityConstraints=function(b){
var c=this.m_bodyA,d=this.m_bodyB,f=0,g=0,j=0,n=0,l=0,q=c.m_linearVelocity,p=c.m_angularVelocity,r=d.m_linearVelocity,t=d.m_angularVelocity,u=c.m_invMass,x=d.m_invMass,y=c.m_invI,z=d.m_invI;
this.m_enableMotor&&this.m_limitState!=A.e_equalLimits&&(g=this.m_motorMass*-(t-p-this.m_motorSpeed),j=this.m_motorImpulse,n=b.dt*this.m_maxMotorTorque,this.m_motorImpulse=
e.Clamp(this.m_motorImpulse+g,-n,n),g=this.m_motorImpulse-j,p-=y*g,t+=z*g);
if(this.m_enableLimit&&this.m_limitState!=A.e_inactiveLimit){
b=c.m_xf.R;
g=this.m_localAnchor1.x-c.m_sweep.localCenter.x;
j=this.m_localAnchor1.y-c.m_sweep.localCenter.y;
f=b.col1.x*g+b.col2.x*j;
j=b.col1.y*g+b.col2.y*j;
g=f;
b=d.m_xf.R;
n=this.m_localAnchor2.x-d.m_sweep.localCenter.x;
l=this.m_localAnchor2.y-d.m_sweep.localCenter.y;
f=b.col1.x*n+b.col2.x*l;
l=b.col1.y*n+b.col2.y*l;
n=f;
b=r.x+-t*l-q.x- -p*j;
var m=r.y+t*n-q.y-p*g;
this.m_mass.Solve33(this.impulse3,
-b,-m,-(t-p));
this.m_limitState==A.e_equalLimits?this.m_impulse.Add(this.impulse3):this.m_limitState==A.e_atLowerLimit?(f=this.m_impulse.z+this.impulse3.z,0>f&&(this.m_mass.Solve22(this.reduced,-b,-m),this.impulse3.x=this.reduced.x,this.impulse3.y=this.reduced.y,this.impulse3.z=-this.m_impulse.z,this.m_impulse.x+=this.reduced.x,this.m_impulse.y+=this.reduced.y,this.m_impulse.z=0)):this.m_limitState==A.e_atUpperLimit&&(f=this.m_impulse.z+this.impulse3.z,0<f&&(this.m_mass.Solve22(this.reduced,-b,-m),
this.impulse3.x=this.reduced.x,this.impulse3.y=this.reduced.y,this.impulse3.z=-this.m_impulse.z,this.m_impulse.x+=this.reduced.x,this.m_impulse.y+=this.reduced.y,this.m_impulse.z=0));
q.x-=u*this.impulse3.x;
q.y-=u*this.impulse3.y;
p-=y*(g*this.impulse3.y-j*this.impulse3.x+this.impulse3.z);
r.x+=x*this.impulse3.x;
r.y+=x*this.impulse3.y;
t+=z*(n*this.impulse3.y-l*this.impulse3.x+this.impulse3.z)
}else b=c.m_xf.R,g=this.m_localAnchor1.x-c.m_sweep.localCenter.x,j=this.m_localAnchor1.y-c.m_sweep.localCenter.y,
f=b.col1.x*g+b.col2.x*j,j=b.col1.y*g+b.col2.y*j,g=f,b=d.m_xf.R,n=this.m_localAnchor2.x-d.m_sweep.localCenter.x,l=this.m_localAnchor2.y-d.m_sweep.localCenter.y,f=b.col1.x*n+b.col2.x*l,l=b.col1.y*n+b.col2.y*l,n=f,this.m_mass.Solve22(this.impulse2,-(r.x+-t*l-q.x- -p*j),-(r.y+t*n-q.y-p*g)),this.m_impulse.x+=this.impulse2.x,this.m_impulse.y+=this.impulse2.y,q.x-=u*this.impulse2.x,q.y-=u*this.impulse2.y,p-=y*(g*this.impulse2.y-j*this.impulse2.x),r.x+=x*this.impulse2.x,r.y+=x*this.impulse2.y,t+=z*(n*this.impulse2.y-
l*this.impulse2.x);
c.m_linearVelocity.SetV(q);
c.m_angularVelocity=p;
d.m_linearVelocity.SetV(r);
d.m_angularVelocity=t
};
N.prototype.SolvePositionConstraints=function(){
var c=0,d,f=this.m_bodyA,g=this.m_bodyB,j=0,n=0,p=0,l=0;
if(this.m_enableLimit&&this.m_limitState!=A.e_inactiveLimit){
var c=g.m_sweep.a-f.m_sweep.a-this.m_referenceAngle,q=0;
this.m_limitState==A.e_equalLimits?(c=e.Clamp(c-this.m_lowerAngle,-b.b2_maxAngularCorrection,b.b2_maxAngularCorrection),q=-this.m_motorMass*c,j=e.Abs(c)):this.m_limitState==
A.e_atLowerLimit?(c-=this.m_lowerAngle,j=-c,c=e.Clamp(c+b.b2_angularSlop,-b.b2_maxAngularCorrection,0),q=-this.m_motorMass*c):this.m_limitState==A.e_atUpperLimit&&(j=c-=this.m_upperAngle,c=e.Clamp(c-b.b2_angularSlop,0,b.b2_maxAngularCorrection),q=-this.m_motorMass*c);
f.m_sweep.a-=f.m_invI*q;
g.m_sweep.a+=g.m_invI*q;
f.SynchronizeTransform();
g.SynchronizeTransform()
}d=f.m_xf.R;
q=this.m_localAnchor1.x-f.m_sweep.localCenter.x;
c=this.m_localAnchor1.y-f.m_sweep.localCenter.y;
n=d.col1.x*q+d.col2.x*c;
c=d.col1.y*
q+d.col2.y*c;
q=n;
d=g.m_xf.R;
var t=this.m_localAnchor2.x-g.m_sweep.localCenter.x,r=this.m_localAnchor2.y-g.m_sweep.localCenter.y,n=d.col1.x*t+d.col2.x*r,r=d.col1.y*t+d.col2.y*r,t=n,p=g.m_sweep.c.x+t-f.m_sweep.c.x-q,l=g.m_sweep.c.y+r-f.m_sweep.c.y-c,u=p*p+l*l;
d=Math.sqrt(u);
var n=f.m_invMass,x=g.m_invMass,y=f.m_invI,z=g.m_invI,C=10*b.b2_linearSlop;
u>C*C&&(u=1/(n+x),p=u*-p,l=u*-l,f.m_sweep.c.x-=0.5*n*p,f.m_sweep.c.y-=0.5*n*l,g.m_sweep.c.x+=0.5*x*p,g.m_sweep.c.y+=0.5*x*l,p=g.m_sweep.c.x+t-f.m_sweep.c.x-
q,l=g.m_sweep.c.y+r-f.m_sweep.c.y-c);
this.K1.col1.x=n+x;
this.K1.col2.x=0;
this.K1.col1.y=0;
this.K1.col2.y=n+x;
this.K2.col1.x=y*c*c;
this.K2.col2.x=-y*q*c;
this.K2.col1.y=-y*q*c;
this.K2.col2.y=y*q*q;
this.K3.col1.x=z*r*r;
this.K3.col2.x=-z*t*r;
this.K3.col1.y=-z*t*r;
this.K3.col2.y=z*t*t;
this.K.SetM(this.K1);
this.K.AddM(this.K2);
this.K.AddM(this.K3);
this.K.Solve(N.tImpulse,-p,-l);
p=N.tImpulse.x;
l=N.tImpulse.y;
f.m_sweep.c.x-=f.m_invMass*p;
f.m_sweep.c.y-=f.m_invMass*l;
f.m_sweep.a-=f.m_invI*(q*l-c*p);
g.m_sweep.c.x+=
g.m_invMass*p;
g.m_sweep.c.y+=g.m_invMass*l;
g.m_sweep.a+=g.m_invI*(t*l-r*p);
f.SynchronizeTransform();
g.SynchronizeTransform();
return d<=b.b2_linearSlop&&j<=b.b2_angularSlop
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.Joints.b2RevoluteJoint.tImpulse=new f
});
Box2D.inherit(Q,Box2D.Dynamics.Joints.b2JointDef);
Q.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
Q.b2RevoluteJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments);
this.localAnchorA=new f;
this.localAnchorB=
new f
};
Q.prototype.b2RevoluteJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=A.e_revoluteJoint;
this.localAnchorA.Set(0,0);
this.localAnchorB.Set(0,0);
this.motorSpeed=this.maxMotorTorque=this.upperAngle=this.lowerAngle=this.referenceAngle=0;
this.enableMotor=this.enableLimit=!1
};
Q.prototype.Initialize=function(b,c,d){
this.bodyA=b;
this.bodyB=c;
this.localAnchorA=this.bodyA.GetLocalPoint(d);
this.localAnchorB=this.bodyB.GetLocalPoint(d);
this.referenceAngle=this.bodyB.GetAngle()-this.bodyA.GetAngle()
};

Box2D.inherit(X,Box2D.Dynamics.Joints.b2Joint);
X.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
X.b2WeldJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.m_localAnchorA=new f;
this.m_localAnchorB=new f;
this.m_impulse=new j;
this.m_mass=new d
};
X.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchorA)
};
X.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchorB)
};
X.prototype.GetReactionForce=function(b){
void 0===
b&&(b=0);
return new f(b*this.m_impulse.x,b*this.m_impulse.y)
};
X.prototype.GetReactionTorque=function(b){
void 0===b&&(b=0);
return b*this.m_impulse.z
};
X.prototype.b2WeldJoint=function(b){
this.__super.b2Joint.call(this,b);
this.m_localAnchorA.SetV(b.localAnchorA);
this.m_localAnchorB.SetV(b.localAnchorB);
this.m_referenceAngle=b.referenceAngle;
this.m_impulse.SetZero();
this.m_mass=new d
};
X.prototype.InitVelocityConstraints=function(b){
var c,d=0,e=this.m_bodyA,f=this.m_bodyB;
c=e.m_xf.R;
var g=this.m_localAnchorA.x-
e.m_sweep.localCenter.x,j=this.m_localAnchorA.y-e.m_sweep.localCenter.y,d=c.col1.x*g+c.col2.x*j,j=c.col1.y*g+c.col2.y*j,g=d;
c=f.m_xf.R;
var l=this.m_localAnchorB.x-f.m_sweep.localCenter.x,n=this.m_localAnchorB.y-f.m_sweep.localCenter.y,d=c.col1.x*l+c.col2.x*n,n=c.col1.y*l+c.col2.y*n,l=d;
c=e.m_invMass;
var d=f.m_invMass,p=e.m_invI,r=f.m_invI;
this.m_mass.col1.x=c+d+j*j*p+n*n*r;
this.m_mass.col2.x=-j*g*p-n*l*r;
this.m_mass.col3.x=-j*p-n*r;
this.m_mass.col1.y=this.m_mass.col2.x;
this.m_mass.col2.y=c+d+g*g*
p+l*l*r;
this.m_mass.col3.y=g*p+l*r;
this.m_mass.col1.z=this.m_mass.col3.x;
this.m_mass.col2.z=this.m_mass.col3.y;
this.m_mass.col3.z=p+r;
b.warmStarting?(this.m_impulse.x*=b.dtRatio,this.m_impulse.y*=b.dtRatio,this.m_impulse.z*=b.dtRatio,e.m_linearVelocity.x-=c*this.m_impulse.x,e.m_linearVelocity.y-=c*this.m_impulse.y,e.m_angularVelocity-=p*(g*this.m_impulse.y-j*this.m_impulse.x+this.m_impulse.z),f.m_linearVelocity.x+=d*this.m_impulse.x,f.m_linearVelocity.y+=d*this.m_impulse.y,f.m_angularVelocity+=r*
(l*this.m_impulse.y-n*this.m_impulse.x+this.m_impulse.z)):this.m_impulse.SetZero()
};
X.prototype.SolveVelocityConstraints=function(){
var b,c=0,d=this.m_bodyA,e=this.m_bodyB,f=d.m_linearVelocity,g=d.m_angularVelocity,n=e.m_linearVelocity,l=e.m_angularVelocity,p=d.m_invMass,t=e.m_invMass,r=d.m_invI,u=e.m_invI;
b=d.m_xf.R;
var x=this.m_localAnchorA.x-d.m_sweep.localCenter.x,y=this.m_localAnchorA.y-d.m_sweep.localCenter.y,c=b.col1.x*x+b.col2.x*y,y=b.col1.y*x+b.col2.y*y,x=c;
b=e.m_xf.R;
var z=this.m_localAnchorB.x-
e.m_sweep.localCenter.x,A=this.m_localAnchorB.y-e.m_sweep.localCenter.y,c=b.col1.x*z+b.col2.x*A,A=b.col1.y*z+b.col2.y*A,z=c;
b=n.x-l*A-f.x+g*y;
var c=n.y+l*z-f.y-g*x,m=l-g,C=new j;
this.m_mass.Solve33(C,-b,-c,-m);
this.m_impulse.Add(C);
f.x-=p*C.x;
f.y-=p*C.y;
g-=r*(x*C.y-y*C.x+C.z);
n.x+=t*C.x;
n.y+=t*C.y;
l+=u*(z*C.y-A*C.x+C.z);
d.m_angularVelocity=g;
e.m_angularVelocity=l
};
X.prototype.SolvePositionConstraints=function(){
var c,d=0,f=this.m_bodyA,g=this.m_bodyB;
c=f.m_xf.R;
var n=this.m_localAnchorA.x-f.m_sweep.localCenter.x,
p=this.m_localAnchorA.y-f.m_sweep.localCenter.y,d=c.col1.x*n+c.col2.x*p,p=c.col1.y*n+c.col2.y*p,n=d;
c=g.m_xf.R;
var t=this.m_localAnchorB.x-g.m_sweep.localCenter.x,l=this.m_localAnchorB.y-g.m_sweep.localCenter.y,d=c.col1.x*t+c.col2.x*l,l=c.col1.y*t+c.col2.y*l,t=d;
c=f.m_invMass;
var d=g.m_invMass,q=f.m_invI,u=g.m_invI,r=g.m_sweep.c.x+t-f.m_sweep.c.x-n,x=g.m_sweep.c.y+l-f.m_sweep.c.y-p,y=g.m_sweep.a-f.m_sweep.a-this.m_referenceAngle,z=10*b.b2_linearSlop,A=Math.sqrt(r*r+x*x),C=e.Abs(y);
A>z&&(q*=1,u*=1);

this.m_mass.col1.x=c+d+p*p*q+l*l*u;
this.m_mass.col2.x=-p*n*q-l*t*u;
this.m_mass.col3.x=-p*q-l*u;
this.m_mass.col1.y=this.m_mass.col2.x;
this.m_mass.col2.y=c+d+n*n*q+t*t*u;
this.m_mass.col3.y=n*q+t*u;
this.m_mass.col1.z=this.m_mass.col3.x;
this.m_mass.col2.z=this.m_mass.col3.y;
this.m_mass.col3.z=q+u;
z=new j;
this.m_mass.Solve33(z,-r,-x,-y);
f.m_sweep.c.x-=c*z.x;
f.m_sweep.c.y-=c*z.y;
f.m_sweep.a-=q*(n*z.y-p*z.x+z.z);
g.m_sweep.c.x+=d*z.x;
g.m_sweep.c.y+=d*z.y;
g.m_sweep.a+=u*(t*z.y-l*z.x+z.z);
f.SynchronizeTransform();

g.SynchronizeTransform();
return A<=b.b2_linearSlop&&C<=b.b2_angularSlop
};
Box2D.inherit(S,Box2D.Dynamics.Joints.b2JointDef);
S.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
S.b2WeldJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments);
this.localAnchorA=new f;
this.localAnchorB=new f
};
S.prototype.b2WeldJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=A.e_weldJoint;
this.referenceAngle=0
};
S.prototype.Initialize=function(b,c,d){
this.bodyA=b;

this.bodyB=c;
this.localAnchorA.SetV(this.bodyA.GetLocalPoint(d));
this.localAnchorB.SetV(this.bodyB.GetLocalPoint(d));
this.referenceAngle=this.bodyB.GetAngle()-this.bodyA.GetAngle()
}
})();

(function(){
var b=Box2D.Dynamics.b2DebugDraw;
b.b2DebugDraw=function(){
this.m_xformScale=this.m_fillAlpha=this.m_alpha=this.m_lineThickness=this.m_drawScale=1;
var b=this;
this.m_sprite={
graphics:{
clear:function(){
b.m_ctx.clearRect(0,0,b.m_ctx.canvas.width,b.m_ctx.canvas.height)
}
}
}
};
b.prototype._color=function(b,d){
return"rgba("+((b&16711680)>>16)+","+((b&65280)>>8)+","+(b&255)+","+d+")"
};
b.prototype.b2DebugDraw=function(){
this.m_drawFlags=0
};
b.prototype.SetFlags=function(b){
void 0===b&&(b=0);
this.m_drawFlags=
b
};
b.prototype.GetFlags=function(){
return this.m_drawFlags
};
b.prototype.AppendFlags=function(b){
void 0===b&&(b=0);
this.m_drawFlags|=b
};
b.prototype.ClearFlags=function(b){
void 0===b&&(b=0);
this.m_drawFlags&=~b
};
b.prototype.SetSprite=function(b){
this.m_ctx=b
};
b.prototype.GetSprite=function(){
return this.m_ctx
};
b.prototype.SetDrawScale=function(b){
void 0===b&&(b=0);
this.m_drawScale=b
};
b.prototype.GetDrawScale=function(){
return this.m_drawScale
};
b.prototype.SetLineThickness=function(b){
void 0===b&&(b=
0);
this.m_lineThickness=b;
this.m_ctx.strokeWidth=b
};
b.prototype.GetLineThickness=function(){
return this.m_lineThickness
};
b.prototype.SetAlpha=function(b){
void 0===b&&(b=0);
this.m_alpha=b
};
b.prototype.GetAlpha=function(){
return this.m_alpha
};
b.prototype.SetFillAlpha=function(b){
void 0===b&&(b=0);
this.m_fillAlpha=b
};
b.prototype.GetFillAlpha=function(){
return this.m_fillAlpha
};
b.prototype.SetXFormScale=function(b){
void 0===b&&(b=0);
this.m_xformScale=b
};
b.prototype.GetXFormScale=function(){
return this.m_xformScale
};

b.prototype.DrawPolygon=function(b,d,e){
if(d){
var f=this.m_ctx,j=this.m_drawScale;
f.beginPath();
f.strokeStyle=this._color(e.color,this.m_alpha);
f.moveTo(b[0].x*j,b[0].y*j);
for(e=1;
e<d;
e++)f.lineTo(b[e].x*j,b[e].y*j);
f.lineTo(b[0].x*j,b[0].y*j);
f.closePath();
f.stroke()
}
};
b.prototype.DrawSolidPolygon=function(b,d,e){
if(d){
var f=this.m_ctx,j=this.m_drawScale;
f.beginPath();
f.strokeStyle=this._color(e.color,this.m_alpha);
f.fillStyle=this._color(e.color,this.m_fillAlpha);
f.moveTo(b[0].x*j,b[0].y*j);
for(e=
1;
e<d;
e++)f.lineTo(b[e].x*j,b[e].y*j);
f.lineTo(b[0].x*j,b[0].y*j);
f.closePath();
f.fill();
f.stroke()
}
};
b.prototype.DrawCircle=function(b,d,e){
if(d){
var f=this.m_ctx,j=this.m_drawScale;
f.beginPath();
f.strokeStyle=this._color(e.color,this.m_alpha);
f.arc(b.x*j,b.y*j,d*j,0,2*Math.PI,!0);
f.closePath();
f.stroke()
}
};
b.prototype.DrawSolidCircle=function(b,d,e,f){
if(d){
var j=this.m_ctx,p=this.m_drawScale,n=b.x*p,g=b.y*p;
j.moveTo(0,0);
j.beginPath();
j.strokeStyle=this._color(f.color,this.m_alpha);
j.fillStyle=
this._color(f.color,this.m_fillAlpha);
j.arc(n,g,d*p,0,2*Math.PI,!0);
j.moveTo(n,g);
j.lineTo((b.x+e.x*d)*p,(b.y+e.y*d)*p);
j.closePath();
j.fill();
j.stroke()
}
};
b.prototype.DrawSegment=function(b,d,e){
var f=this.m_ctx,j=this.m_drawScale;
f.strokeStyle=this._color(e.color,this.m_alpha);
f.beginPath();
f.moveTo(b.x*j,b.y*j);
f.lineTo(d.x*j,d.y*j);
f.closePath();
f.stroke()
};
b.prototype.DrawTransform=function(b){
var d=this.m_ctx,e=this.m_drawScale;
d.beginPath();
d.strokeStyle=this._color(16711680,this.m_alpha);

d.moveTo(b.position.x*e,b.position.y*e);
d.lineTo((b.position.x+this.m_xformScale*b.R.col1.x)*e,(b.position.y+this.m_xformScale*b.R.col1.y)*e);
d.strokeStyle=this._color(65280,this.m_alpha);
d.moveTo(b.position.x*e,b.position.y*e);
d.lineTo((b.position.x+this.m_xformScale*b.R.col2.x)*e,(b.position.y+this.m_xformScale*b.R.col2.y)*e);
d.closePath();
d.stroke()
}
})();
var i;
for(i=0;
i<Box2D.postDefs.length;
++i)Box2D.postDefs[i]();
delete Box2D.postDefs;
"undefined"!=typeof global&&(global.Box2D=Box2D);

ig.baked=!0;
ig.module("plugins.box2d.lib").defines(function(){

});
ig.baked=!0;

ig.module("plugins.box2d.game").requires("plugins.box2d.lib","impact.game").defines(function(){
ig.Box2DGame=ig.Game.extend({
collisionRects:[],debugCollisionRects:!1,worldVelocityIterations:6,worldPositionIterations:6,updateTimestep:1/60,updateTimestepAccumulator:0,updateTimestepAccumulatorRatio:0,lastUpdateTime:-1,nWorldSteps:0,bodyDestroyQueue:[],defaultTileSegmentsDef:{

},defaultTileVerticesDef:{

},loadLevel:function(b){
this.collisionMap=ig.CollisionMap.staticNoCollision;
for(var c=0;
c<b.layer.length;
c++){
var d=
b.layer[c];
"collision"==d.name&&(this.collisionMap=new ig.CollisionMap(d.tilesize,d.data))
}this.mergedShape=this.mergeRectangles(this.collisionMap);
ig.world=this.createWorldFromCollisionMap(this.collisionMap,this.mergedShape);
this.setupContactListener();
this.parent(b)
},createWorldFromMap:function(b,c,d,e){
var f=new Box2D.Collision.b2AABB;
f.lowerBound.Set(0,0);
f.upperBound.Set((c+1)*e*Box2D.SCALE,(d+1)*e*Box2D.SCALE);
f=new Box2D.Common.Math.b2Vec2(0,ig.game.gravity*Box2D.SCALE);
world=new Box2D.Dynamics.b2World(f,
!0);
b=ig.copy(b);
this.collisionRects=[];
for(f=0;
f<d;
f++)for(var j=0;
j<c;
j++)if(b[f][j]){
var p=this._extractRectFromMap(b,c,d,j,f);
this.collisionRects.push(p)
}for(c=0;
c<this.collisionRects.length;
c++)d=this.collisionRects[c],b=new Box2D.Dynamics.b2BodyDef,b.position.Set(d.x*e*Box2D.SCALE+d.width*e/2*Box2D.SCALE,d.y*e*Box2D.SCALE+d.height*e/2*Box2D.SCALE),b=world.CreateBody(b),f=new Box2D.Collision.Shapes.b2PolygonShape,f.SetAsBox(d.width*e/2*Box2D.SCALE,d.height*e/2*Box2D.SCALE),b.CreateFixture2(f);

return world
},_extractRectFromMap:function(b,c,d,e,f){
for(var j={
x:e,y:f,width:1,height:1
},p=e+1;
p<c&&b[f][p];
p++)j.width++,b[f][p]=0;
for(c=f+1;
c<d;
c++){
f=0;
for(p=e;
p<e+j.width&&b[c][p];
p++)f++;
if(f==j.width){
j.height++;
for(p=e;
p<e+j.width;
p++)b[c][p]=0
}else break
}return j
},update:function(){
if(!ig.game.box2dPaused&&ig.world){
var b=ig.system.clock.delta()-this.lastUpdateTime;
this.lastUpdateTime=ig.system.clock.delta();
this.updateTimestepAccumulator+=b;
this.nWorldSteps=Math.floor(this.updateTimestepAccumulator/
this.updateTimestep);
0<this.nWorldSteps&&(this.updateTimestepAccumulator-=this.nWorldSteps*this.updateTimestep);
this.updateTimestepAccumulatorRatio=this.updateTimestepAccumulator/this.updateTimestep;
for(var b=Math.min(this.nWorldSteps,5),c=0;
c<b;
c++){
this.resetSmoothStates();
ig.world.Step(this.updateTimestep,this.worldVelocityIterations,this.worldPositionIterations);
for(var d=ig.world.GetBodyList();
d;
d=d.m_next)if(d.IsAwake()){
var e=d.GetFixtureList();
if(!e||!e.IsSensor()){
var e=0.6>Math.abs(d.GetAngularVelocity()),
f=0.6>Math.abs(d.GetLinearVelocity().Length());
e&&f?30<d.slowTime?(d.slowTime=0,d.SetAwake(!1)):d.slowTime+=1:d.slowTime=0
}
}
}ig.world.ClearForces();
this.smoothStates()
}this.parent();
if(0<this.bodyDestroyQueue.length){
for(c=0;
c<this.bodyDestroyQueue.length;
c++)ig.world.DestroyBody(this.bodyDestroyQueue[c]);
this.bodyDestroyQueue=[]
}
},smoothStates:function(){
for(var b=1-this.updateTimestepAccumulatorRatio,c=0;
c<this.entities.length;
c++){
var d=this.entities[c];
null!=d.body&&d.dynamicType!=Box2D.Dynamics.b2Body.b2_staticBody&&
(d.pos.x=this.updateTimestepAccumulatorRatio*d.body.GetPosition().x+b*d.previousBodyPosition.x,d.pos.y=this.updateTimestepAccumulatorRatio*d.body.GetPosition().y+b*d.previousBodyPosition.y,d.angle=this.updateTimestepAccumulatorRatio*d.body.GetAngle()+b*d.previousBodyAngle,d.currentAnim&&(d.currentAnim.update(),d.currentAnim.angle=d.angle))
}
},resetSmoothStates:function(){
for(var b=0;
b<this.entities.length;
b++){
var c=this.entities[b];
null!=c.body&&c.dynamicType!=Box2D.Dynamics.b2Body.b2_staticBody&&
(c.pos.x=c.body.GetPosition().x,c.previousBodyPosition.x=c.pos.x,c.pos.y=c.body.GetPosition().y,c.previousBodyPosition.y=c.pos.y,c.angle=c.body.GetAngle(),c.previousBodyAngle=c.body.GetAngle(),c.currentAnim&&(c.currentAnim.update(),c.currentAnim.angle=c.angle))
}
},draw:function(){
this.parent();
if(this.debugCollisionRects)for(var b=this.collisionMap.tilesize,c=0;
c<this.collisionRects.length;
c++){
var d=this.collisionRects[c];
ig.system.context.strokeStyle="#00ff00";
ig.system.context.strokeRect(ig.system.getDrawPos(d.x*
b-this.screen.x),ig.system.getDrawPos(d.y*b-this.screen.y),ig.system.getDrawPos(d.width*b),ig.system.getDrawPos(d.height*b))
}
},queueDestroyBody:function(b){
this.bodyDestroyQueue.push(b)
},mergeRectangles:function(b){
if(void 0!=b.data){
for(var c=ig.copy(b.data),d=[],e=0;
e<c.length;
e++){
void 0==d[e]&&(d[e]=[]);
for(var f=0;
f<c[0].length;
f++)d[e].push(0)
}c=this._shapesFromCollisionMap(b);
b=[];
f=[];
for(e=0;
e<c.length;
e++)1==c[e].id?(f.push(c[e]),d[c[e].tile.y][c[e].tile.x]=f[f.length-1]):b.push(c[e]);
for(e=
f.length-1;
0<=e;
e--)1==f[e].id&&(f[e].neighbours=this.checkNeighbour(d,f[e].tile.x,f[e].tile.y));
d=this.linkSquares(f,d);
return b.concat(d)
}
},sideAbleCheck:function(b,c,d,e){
return b?b[d]?b[d][c]?b[d][c].neighbours?-1<b[d][c].neighbours.indexOf(e)?!0:!1:!1:!1:!1:!1
},linkSquares:function(b,c){
for(var d=[],e=[],f=0;
f<b.length;
f++){
var j=b[f],p=j.tile.x,n=j.tile.y;
if(!(-1<d.indexOf(j)))if(d.push(j),-1<j.neighbours.indexOf("right")){
for(var g=1;
!0==this.sideAbleCheck(c,j.tile.x+g,j.tile.y,"right");
)j.tile.x+
g<p&&(p=j.tile.x+g),d.push(c[j.tile.y][j.tile.x+g]),g++;
c[j.tile.y][p].settings.size.x*=g+1;
for(var x=c[j.tile.y][p].settings.vertices,u=0;
u<x.length;
u++)x[u].x*=g+1;
d.push(c[j.tile.y][j.tile.x+g+1]);
e.push(c[j.tile.y][p])
}else if(-1<j.neighbours.indexOf("down")&&-1==j.neighbours.indexOf("right")&&-1==j.neighbours.indexOf("left")){
j.tile.y+g<n&&(n=j.tile.y+g);
x=0;
for(p=1;
!0==this.sideAbleCheck(c,j.tile.x,j.tile.y+p,"down")&&!1==this.sideAbleCheck(c,j.tile.x,j.tile.y+p,"right")&&!1==this.sideAbleCheck(c,
j.tile.x,j.tile.y+p,"left");
)x=1,d.push(c[j.tile.y+p][j.tile.x]),p++;
!0==this.sideAbleCheck(c,j.tile.x,j.tile.y+p,"up")&&!1==this.sideAbleCheck(c,j.tile.x,j.tile.y+p,"right")&&!1==this.sideAbleCheck(c,j.tile.x,j.tile.y+p,"left")?x=1:!0==this.sideAbleCheck(c,j.tile.x,j.tile.y+p,"up")&&!0==this.sideAbleCheck(c,j.tile.x,j.tile.y+p,"right")?(d.splice(d.indexOf(c[j.tile.y+p][j.tile.x]),1),p--):!0==this.sideAbleCheck(c,j.tile.x,j.tile.y+p,"up")&&!0==this.sideAbleCheck(c,j.tile.x,j.tile.y+p,"left")&&(d.splice(d.indexOf(c[j.tile.y+
p][j.tile.x]),1),p--);
if(1==x){
c[n][j.tile.x].settings.size.y*=p+1;
x=c[n][j.tile.x].settings.vertices;
for(u=0;
u<x.length;
u++)x[u].y*=p+1;
c[j.tile.y+p]&&d.push(c[j.tile.y+p][j.tile.x])
}e.push(c[n][j.tile.x])
}else if(!(-1<j.neighbours.indexOf("left")))if(-1<j.neighbours.indexOf("up")){
if(!0==this.sideAbleCheck(c,j.tile.x,j.tile.y-1,"down")&&(!0==this.sideAbleCheck(c,j.tile.x,j.tile.y-1,"right")||!0==this.sideAbleCheck(c,j.tile.x,j.tile.y-1,"left")))d.push(c[j.tile.y][j.tile.x]),e.push(c[j.tile.y][j.tile.x])
}else d.push(c[j.tile.y][j.tile.x]),
e.push(c[j.tile.y][j.tile.x])
}return e
},getNeighbourTiles:function(b,c,d,e){
switch(e){
case "left":return[{
x:c-1,y:d
}];
case "right":return[{
x:c+1,y:d
}];
case "up":return[{
x:c,y:d-1
}];
case "down":return[{
x:c,y:d+1
}];
case "topL":return[{
x:c,y:d-1
},{
x:c-1,y:d
},{
x:c-1,y:d-1
}];
case "topR":return[{
x:c,y:d-1
},{
x:c+1,y:d
},{
x:c+1,y:d-1
}];
case "bottomL":return[{
x:c,y:d+1
},{
x:c-1,y:d
},{
x:c-1,y:d+1
}];
case "bottomR":return[{
x:c,y:d+1
},{
x:c+1,y:d
},{
x:c+1,y:d+1
}]
}
},checkNeighbour:function(b,c,d){
var e=[];
0!=this.checkArr(b,
c-1,d)&&e.push("left");
0!=this.checkArr(b,c,d+1)&&e.push("down");
0!=this.checkArr(b,c+1,d)&&e.push("right");
0!=this.checkArr(b,c,d-1)&&e.push("up");
return e
},checkArr:function(b,c,d){
return void 0==b[d]?0:void 0==b[d][c]?0:b[d][c]
},createWorldFromCollisionMap:function(b,c){
var d=new Box2D.Common.Math.b2Vec2(0,0),d=new Box2D.Common.Math.b2Vec2(0,ig.game.gravity*Box2D.SCALE);
world=new Box2D.Dynamics.b2World(d,!0);
for(var d=void 0!=c?c:this._shapesFromCollisionMap(this.collisionMap),e=0;
e<d.length;
e++){
var f=
d[e],j=f.settings.size.x,p=f.settings.size.y,n=f.settings.vertices,g=new Box2D.Dynamics.b2BodyDef;
g.position.Set(f.x*Box2D.SCALE+j/2*Box2D.SCALE,f.y*Box2D.SCALE+p/2*Box2D.SCALE);
j=world.CreateBody(g);
f=new Box2D.Collision.Shapes.b2PolygonShape;
f.SetAsArray(n,n.length);
j.CreateFixture2(f)
}return world
},setupContactListener:function(){
var b=function(b,c,f){
var j=c.GetFixtureA().GetBody().entity,p=c.GetFixtureB().GetBody().entity;
if(j&&p)j[b](p,c,f),p[b](j,c,f);
else if(j&&!p)j[b](null,c,f);
else if(p&&
!j)p[b](null,c,f)
},c=new Box2D.Dynamics.b2ContactListener;
c.BeginContact=function(c){
b("beginContact",c)
};
c.EndContact=function(c){
b("endContact",c)
};
c.PostSolve=function(c,e){
b("postSolve",c,e)
};
c.PreSolve=function(c,e){
b("preSolve",c,e)
};
ig.world.SetContactListener(c)
},_shapesFromCollisionMap:function(b){
var c=[];
if(b instanceof ig.CollisionMap){
var d=ig.copy(b.data),e=b.tilesize,f=b.width,j=b.height,p,n,g,x,u,y,z,A,F,G;
for(y=0;
y<j;
y++)for(u=0;
u<f;
u++){
G=this._shapeFromTile(b,u,y);
F={
id:b.data[y][u],
ix:u,iy:y,x:u*e,y:y*e,width:e,height:e,shape:G
};
if(0<G.vertices.length){
n=[];
p=G.vertices;
g=G.segments;
z=0;
for(A=g.length;
z<A;
z++){
x=g[z];
var t=p[x.a],J=F.width/20,C=F.height/20;
n[x.a]={
x:t.x.map(0,1,-J,J),y:t.y.map(0,1,-C,C)
}
}G.vertices=n;
G.vertices[G.vertices.length-1].x===G.vertices[0].x&&G.vertices[G.vertices.length-1].y===G.vertices[0].y&&G.vertices.pop();
p={
id:F.id,settings:{
size:{
x:F.width,y:F.height
},vertices:ig.copy(G.vertices)
},x:F.x,y:F.y,tile:{
x:u,y:y
}
};
c.push(p)
}d[y][u]=F
}
}return c
},
_shapeFromTile:function(b,c,d){
var e;
e=b.data[d][c];
b=this._verticesFromTile(b,c,d);
var f;
if(b)if(this.defaultTileSegmentsDef[e])f=this.defaultTileSegmentsDef[e];
else{
this.defaultTileSegmentsDef[e]=f=[];
e=0;
for(c=b.length;
e<c;
e++){
var j=b[e];
d=e===c-1?0:e+1;
var p=b[d],n=p.x-j.x,j=p.y-j.y,p=Math.sqrt(n*n+j*j);
f.push({
a:e,b:d,normal:{
x:j/p,y:-n/p
}
})
}
}return{
vertices:b,segments:f||[]
}
},_verticesFromTile:function(b,c,d){
c=b.data[d][c];
if(this.defaultTileVerticesDef[c])d=this.defaultTileVerticesDef[c];

else if(1===c)d=[{
x:0,y:0
},{
x:1,y:0
},{
x:1,y:1
},{
x:0,y:1
}];
else{
d=[];
if(b=b.tiledef[c]){
var e=d[0]={
x:b[0],y:b[1]
},f=d[1]={
x:b[2],y:b[3]
};
b=e.x;
var e=e.y,j=f.x,f=f.y,p=j-b,n=f-e,g=d[2]={
x:0>n?1:0,y:0<p?1:0
},x=g.x,g=g.y,u;
u=!1;
if(1>Math.abs(p)&&1>Math.abs(n)){
var p=_utv2.pointQuadrant(b,e,0.5,0.5),n=_utv2.pointQuadrant(j,f,0.5,0.5),y=_utv2.pointQuadrant(x,g,0.5,0.5);
!(p&y)&&!(n&y)&&(u=!0)
}!0===u?(x!==g?(u=x,n=g,1==x?(g=1,p=0):(g=0,p=1)):(p=x,n=1==x?u=0:u=1),d[3]={
x:u,y:g
},d[4]={
x:p,y:n
}):(x!==g?(u=
x,n=g,1==x?(g=Math.max(e,f),p=Math.min(b,j)):(g=Math.min(e,f),p=Math.max(b,j))):(p=x,1==x?(u=Math.min(b,j),n=Math.min(e,f)):(u=Math.max(b,j),n=Math.max(e,f))),u===b&&g===e||u===j&&g===f?p===b&&n===e||p===j&&n===f||(d[3]={
x:p,y:n
}):d[3]={
x:u,y:g
});
d=this._pointsToConvexHull(d)
}this.defaultTileVerticesDef[c]=d
}return d
},_pointsToConvexHull:function(b){
if(3>b.length)return b;
var c,d,e=0,f=b[e],j;
c=1;
for(d=b.length;
c<d;
c++)j=b[c],j.y===f.y?j.x<f.x&&(e=c,f=j):j.y<f.y&&(e=c,f=j);
var p=[],n;
c=0;
for(d=b.length;
c<
d;
c++)c!==e&&(j=b[c],n={
x:j.x,y:j.y
},n.angle=Math.atan((j.y-f.y)/(j.x-f.x)),0>n.angle&&(n.angle+=Math.PI),n.distance=(j.x-f.x)*(j.x-f.x)+(j.y-f.y)*(j.y-f.y),n.index=c,p.push(n));
p.sort(function(b,c){
return b.angle<c.angle?-1:b.angle>c.angle?1:b.distance<c.distance?-1:b.distance>c.distance?1:0
});
p.unshift(p[p.length-1],{
x:f.x,y:f.y,index:e
});
e=2;
c=3;
for(d=b.length;
c<=d;
c++){
for(;
0>=this._pointsCW(p[e-1],p[e],p[c]);
)e--;
e++;
f=p[c];
p[c]=p[e];
p[e]=f
}d=[];
for(c=0;
c<=e;
c++)d[c]=b[p[c].index];
return d
},
_pointsCW:function(b,c,d){
return(c.x-b.x)*(d.y-b.y)-(c.y-b.y)*(d.x-b.x)
}
});
Box2D.Common.b2Settings.b2_maxTranslation=10;
Box2D.Common.b2Settings.b2_maxTranslationSquared=100;
Box2D.Common.b2Settings.b2_velocityThreshold=1
});
ig.baked=!0;

ig.module("plugins.box2d.entity").requires("impact.entity","plugins.box2d.game").defines(function(){
ig.Box2DEntity=ig.Entity.extend({
body:null,angle:0,box2dType:null,dynamicType:null,density:null,friction:null,restitution:null,rotate:0,previousBodyPosition:{
x:0,y:0
},previousBodyAngle:0,slowTime:0,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
ig.global.wm||this.createBody();
0<this.rotate&&(this.angle=this.rotate*Math.PI/180)
},createBody:function(){
if(this.body){
var b=this.body.GetPosition();

this.pos={
x:b.x/Box2D.SCALE-this.size.x/2,y:b.y/Box2D.SCALE-this.size.y/2
}
}b=new Box2D.Dynamics.b2BodyDef;
b.position=new Box2D.Common.Math.b2Vec2((this.pos.x+this.size.x/2)*Box2D.SCALE,(this.pos.y+this.size.y/2)*Box2D.SCALE);
this.previousBodyPosition={
x:b.position.x,y:b.position.y
};
this.rotate&&(b.angle=this.rotate*Math.PI/180);
this.previousBodyAngle=b.angle;
null==this.dynamicType||0==this.dynamicType?b.type=Box2D.Dynamics.b2Body.b2_dynamicBody:1==this.dynamicType?b.type=Box2D.Dynamics.b2Body.b2_kinematicBody:
2==this.dynamicType&&(b.type=Box2D.Dynamics.b2Body.b2_staticBody);
this.body=ig.world.CreateBody(b);
this.body.entity=this;
b=this.fixture=new Box2D.Dynamics.b2FixtureDef;
null==this.box2dType||0==this.box2dType?(b.shape=new Box2D.Collision.Shapes.b2PolygonShape,b.shape.SetAsBox(this.size.x/2*Box2D.SCALE,this.size.y/2*Box2D.SCALE)):1==this.box2dType?(b.shape=new Box2D.Collision.Shapes.b2CircleShape,b.shape.SetRadius(this.size.x/2*Box2D.SCALE)):2==this.box2dType&&(b.shape=new Box2D.Collision.Shapes.b2PolygonShape,
b.shape.SetAsArray(this.vertices,this.vertices.length));
this.density&&(b.density=this.density);
this.friction&&(b.friction=this.friction);
this.restitution&&(b.restitution=this.restitution);
this.body.CreateFixture(b);
this.body.SetUserData(this)
},update:function(){
var b=this.body.GetPosition();
this.previousBodyPosition={
x:this.pos.x,y:this.pos.y
};
this.pos={
x:b.x/Box2D.SCALE-this.size.x/2,y:b.y/Box2D.SCALE-this.size.y/2
};
this.previousBodyAngle=this.angle;
this.angle=this.body.GetAngle().round(2);
this.currentAnim&&
(this.currentAnim.update(),this.currentAnim.angle=this.angle)
},beginContact:function(){

},endContact:function(){

},postSolve:function(){

},preSolve:function(){

},processCollisionQueues:function(){
for(var b in this.checkQueue){
var c=this.checkQueue[b];
0<this.entityContactCount[b]?this.check(c):delete this.checkQueue[b]
}for(var d in this.collideQueue)for(b in this.collideQueue[d])c=this.collideQueue[d][b],this.collideWith(c,d),delete this.collideQueue[d][b]
},kill:function(){
this.body&&ig.game.queueDestroyBody(this.body);

this.parent()
},setScale:function(b,c){
this.parent(b,c);
null!=this.body&&this.scaleChange&&(ig.world.DestroyBody(this.body),this.createBody(),this.scaleChange=!1)
}
})
});
ig.baked=!0;

ig.module("plugins.fake-storage").requires("impact.impact","plugins.impact-storage").defines(function(){
ig.FakeStorage=ig.Class.extend({
data:{

},supported:!1,convert:function(){
try{
return localStorage.setItem("testStorage","testStorage"),localStorage.removeItem("testStorage"),localStorageSupport="localStorage"in window&&null!==window.localStorage,new ig.Storage
}catch(b){
return this
}
},isSet:function(b){
return this.data[b]?!0:!1
},getInt:function(b){
return~~this.get(b)
},getFloat:function(b){
return parseFloat(this.get(b))
},
initUnset:function(b,c){
this.get(b)||this.set(b,c)
},setHighest:function(b,c){
c>this.getFloat(b)&&this.set(b,c)
},set:function(b,c){
this.data[b]=c
},get:function(b){
return this.data[b]
},getInt:function(b){
return this.data[b]?parseInt(this.data[b]):0
}
})
});
ig.baked=!0;

ig.module("plugins.animation-scale").requires("impact.animation").defines(function(){
ig.Animation.inject({
scale:{
x:1,y:1,align:{
x:!1,y:!1
}
},draw:function(b,c){
var d=ig.system.scale;
ig.system.context.save();
var e=0,f=0,e=this.scale.align&&this.scale.align.x&&"left"==this.scale.align.x?b:this.scale.align&&this.scale.align.x&&"right"==this.scale.align.x?b+this.sheet.width:b+this.sheet.width/2,f=this.scale.align&&this.scale.align.y&&"top"==this.scale.align.y?c:this.scale.align&&this.scale.align.y&&"bottom"==
this.scale.align.y?c+this.sheet.height:c+this.sheet.height/2;
ig.system.context.translate(e*d,f*d);
ig.system.context.scale(this.scale.x,this.scale.y);
ig.system.context.translate(-e*d,-f*d);
this.parent(b,c);
ig.system.context.restore()
}
})
});
this.START_BRANDING_SPLASH;
ig.baked=!0;

ig.module("plugins.branding.splash").requires("impact.impact","impact.entity").defines(function(){
ig.BrandingSplash=ig.Class.extend({
init:function(){
ig.game.spawnEntity(EntityBranding,0,0);
console.log("spawn branding")
}
});
EntityBranding=ig.Entity.extend({
gravityFactor:0,size:{
x:32,y:32
},splash:new ig.Image("branding/splash1.png"),init:function(b,c,d){
this.parent(b,c,d);
320>=ig.system.width?(this.size.x=320,this.size.y=200):(this.size.x=480,this.size.y=240);
this.pos.x=(ig.system.width-this.size.x)/
2;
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
},createClickableOutboundLayer:function(b,c,d,e){
var f=ig.$new("div");
f.id=b;
document.body.appendChild(f);
f=$("#"+f.id);
f.css("float","left");
f.css("position","absolute");
if(ig.ua.mobile){
var j=window.innerHeight/mobileHeight,p=window.innerWidth/
mobileWidth;
f.css("left",this.pos.x*p);
f.css("top",this.pos.y*j);
f.css("width",this.size.x*p);
f.css("height",this.size.y*j)
}else j=w/2-destW/2,p=h/2-destH/2,console.log(j,p),f.css("left",j+this.pos.x*multiplier),f.css("top",p+this.pos.y*multiplier),f.css("width",this.size.x*multiplier),f.css("height",this.size.y*multiplier);
e?f.html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):f.html("<a href='"+c+"'><img style='width:100%;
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
ig.system.context.textAlign="left";
320>=ig.system.width?
ig.system.context.this.parent();
this.splash&&ig.system.context.drawImage(this.splash.data,0,0,this.splash.data.width,this.splash.data.height,this.pos.x,this.pos.y,this.size.x,this.size.y)
}
})
});
this.END_BRANDING_SPLASH;
ig.baked=!0;

ig.module("game.entities.buttons.button").requires("impact.entity","plugins.data.vector").defines(function(){
EntityButton=ig.Entity.extend({
collides:ig.Entity.COLLIDES.NEVER,type:ig.Entity.TYPE.A,fillColor:null,layer:0,isClicked:!1,scale:{
x:1,y:1
},enabled:!0,gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
b=Math.floor(256*Math.random());
c=Math.floor(256*Math.random());
d=Math.floor(256*Math.random());
this.fillColor="rgba("+b+","+d+","+c+",1)"
},ready:function(){
this.parent();
this.clickTime=
ig.system.clock.delta();
this.zIndex=this.layer+1;
ig.game.sortEntitiesDeferred()
},setAnim:function(){
this.addAnim("idle",1,[0]);
this.addAnim("clicked",1,[1]);
this.currentAnim=this.anims.idle
},clicked:function(){
var b=this.clickTime;
this.clickTime=ig.system.clock.delta();
!(0.35>this.clickTime-b)&&this.enabled&&ig.game.currentLayer==this.layer&&(this.isClicked=!0,this.currentAnim=this.anims.clicked,ig.soundHandler.sfxPlayer.play("button"))
},clicking:function(){

},released:function(){
this.enabled&&this.isClicked&&
ig.game.currentLayer==this.layer&&(this.isClicked=!1,this.currentAnim=this.anims.idle,ig.domHandler.getElementById("#canvas").css("cursor","default"),this.callback())
},leave:function(){
this.enabled&&ig.game.currentLayer==this.layer&&(this.isClicked=!1,this.currentAnim=this.anims.idle,ig.domHandler.getElementById("#canvas").css("cursor","default"))
},over:function(){
this.enabled&&ig.game.currentLayer==this.layer&&ig.domHandler.getElementById("#canvas").css("cursor","pointer")
},draw:function(){
var b=
ig.system.context;
b.save();
b.translate(ig.system.getDrawPos(this.pos.x.round()+this.size.x*(1-this.scale.x)/2-ig.game.screen.x),ig.system.getDrawPos(this.pos.y.round()+this.size.y*(1-this.scale.y)/2-ig.game.screen.y));
b.scale(this.scale.x,this.scale.y);
this.currentAnim&&(this.isClicked?this.currentAnim.draw(0,5):this.currentAnim.draw(0,0));
b.restore()
},enable:function(b){
if(!this.enabled||!b)this.zIndex=(this.enabled=b)?this.zIndex-100:this.zIndex+100,ig.game.sortEntitiesDeferred()
},callback:function(){

}
})
});

ig.baked=!0;

ig.module("plugins.clickable-div-layer").requires("plugins.data.vector").defines(function(){
ClickableDivLayer=ig.Class.extend({
pos:new Vector2(0,0),size:new Vector2(0,0),identifier:null,invisImagePath:"media/graphics/misc/invisible.png",init:function(b){
this.pos=new Vector2(b.pos.x,b.pos.y);
this.size=new Vector2(b.size.x,b.size.y);
var c="more-games",d="www.google.com",e=!1;
b.div_layer_name&&(c=b.div_layer_name);
b.link&&(d=b.link);
b.newWindow&&(e=b.newWindow);
this.createClickableLayer(c,d,e)
},createClickableLayer:function(b,
c,d){
this.identifier=b;
var e=ig.domHandler.getElementById("#"+b);
e?(ig.domHandler.show(e),ig.domHandler.attr(e,"href",c)):this.createClickableOutboundLayer(b,c,this.invisImagePath,d)
},update:function(b,c){
this.pos.x===b&&this.pos.y===c||(ig.sizeHandler.dynamicClickableEntityDivs[this.identifier]={

},ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].width=this.size.x,ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].height=this.size.y,ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].entity_pos_x=
this.pos.x,ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].entity_pos_y=this.pos.y)
},createClickableOutboundLayer:function(b,c,d,e){
var f=ig.domHandler.create("div");
ig.domHandler.attr(f,"id",b);
var j=ig.domHandler.create("a");
e?(ig.domHandler.attr(j,"href",c),ig.domHandler.attr(j,"target","_blank")):ig.domHandler.attr(j,"href",c);
c=ig.domHandler.create("img");
ig.domHandler.css(c,{
width:"100%",height:"100%"
});
ig.domHandler.attr(c,"src",d);
d=Math.min(ig.sizeHandler.scaleRatioMultiplier.x,
ig.sizeHandler.scaleRatioMultiplier.y);
if(ig.ua.mobile){
e=Math.floor(this.pos.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px";
var p=Math.floor(this.pos.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px",n=Math.floor(this.size.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px";
d=Math.floor(this.size.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px"
}else e=ig.domHandler.getElementById("#canvas"),e=ig.domHandler.getOffsets(e),p=e.top,e=Math.floor(e.left+this.pos.x*d)+"px",p=Math.floor(p+this.pos.y*d)+"px",n=Math.floor(this.size.x*
d)+"px",d=Math.floor(this.size.y*d)+"px";
ig.domHandler.css(f,{
"float":"left",position:"absolute",left:e,top:p,width:n,height:d,"z-index":3
});
ig.domHandler.addEvent(f,"mousemove",ig.input.mousemove.bind(ig.input),!1);
ig.domHandler.appendChild(j,c);
ig.domHandler.appendChild(f,j);
ig.domHandler.appendToBody(f);
ig.sizeHandler.dynamicClickableEntityDivs[b]={

};
ig.sizeHandler.dynamicClickableEntityDivs[b].width=this.size.x;
ig.sizeHandler.dynamicClickableEntityDivs[b].height=this.size.y;
ig.sizeHandler.dynamicClickableEntityDivs[b].entity_pos_x=
this.pos.x;
ig.sizeHandler.dynamicClickableEntityDivs[b].entity_pos_y=this.pos.y
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-branding-logo").requires("game.entities.buttons.button","plugins.clickable-div-layer").defines(function(){
EntityButtonBrandingLogo=EntityButton.extend({
type:ig.Entity.TYPE.A,gravityFactor:0,logo:new ig.AnimationSheet("branding/logo.png",_SETTINGS.Branding.Logo.Width,_SETTINGS.Branding.Logo.Height),zIndex:10001,size:{
x:64,y:66
},clickableLayer:null,link:null,newWindow:!1,div_layer_name:"branding-logo",name:"brandinglogo",init:function(b,c,d){
this.parent(b,c,d);

if(!ig.global.wm){
if("undefined"==typeof wm)if(_SETTINGS.Branding.Logo.Enabled)this.size.x=_SETTINGS.Branding.Logo.Width,this.size.y=_SETTINGS.Branding.Logo.Height,this.anims.idle=new ig.Animation(this.logo,0,[0],!0),this.currentAnim=this.anims.idle,d&&d.centralize&&(this.pos.x=ig.system.width/2-this.size.x/2,console.log("centralize true ... centering branded logo ...")),_SETTINGS.Branding.Logo.LinkEnabled&&(this.link=_SETTINGS.Branding.Logo.Link,this.newWindow=_SETTINGS.Branding.Logo.NewWindow,this.clickableLayer=
new ClickableDivLayer(this));
else{
this.kill();
return
}this.div_layer_name=d.div_layer_name?d.div_layer_name:"branding-logo"
}
},show:function(){
var b=ig.domHandler.getElementById("#"+this.div_layer_name);
ig.domHandler.show(b)
},hide:function(){
var b=ig.domHandler.getElementById("#"+this.div_layer_name);
ig.domHandler.hide(b)
},clicked:function(){

},clicking:function(){

},released:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.branding-logo-placeholder").requires("impact.entity","game.entities.buttons.button-branding-logo").defines(function(){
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
ig.game.spawnEntity(EntityButtonBrandingLogo,this.pos.x,this.pos.y,{
div_layer_name:b,centralize:centralize
})
}catch(e){
console.log(e)
}this.kill()
}
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-more-games").requires("game.entities.buttons.button","plugins.clickable-div-layer").defines(function(){
EntityButtonMoreGames=EntityButton.extend({
type:ig.Entity.TYPE.A,gravityFactor:0,logo:new ig.AnimationSheet("media/graphics/sprites/btn_more_games.png",211,60),size:{
x:211,y:60
},zIndex:750,clickableLayer:null,link:null,newWindow:!1,div_layer_name:"more-games",name:"moregames",init:function(b,c,d){
this.parent(b,c,d);
this.pos.x=(ig.system.width-this.size.x)/
2;
this.pos.y=430;
ig.global.wm||(this.div_layer_name=d.div_layer_name?d.div_layer_name:"more-games",_SETTINGS.MoreGames.Enabled?(this.anims.idle=new ig.Animation(this.logo,0,[0],!0),this.currentAnim=this.anims.idle,_SETTINGS.MoreGames.Link&&(this.link=_SETTINGS.MoreGames.Link),_SETTINGS.MoreGames.NewWindow&&(this.newWindow=_SETTINGS.MoreGames.NewWindow),this.clickableLayer=new ClickableDivLayer(this)):this.kill())
},show:function(){
var b=ig.domHandler.getElementById("#"+this.div_layer_name);
ig.domHandler.show(b)
},
hide:function(){
var b=ig.domHandler.getElementById("#"+this.div_layer_name);
ig.domHandler.hide(b)
},clicked:function(){

},clicking:function(){

},released:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.popups.popup").requires("impact.entity").defines(function(){
EntityPopup=ig.Entity.extend({
bg:new ig.Image("media/graphics/game/bgs/bg.png"),size:{
x:400,y:240
},drawBg:!0,dY:50,init:function(b,c,d){
this.parent(b,c,d);
this.ctx=ig.system.context;
this.pos.x=(ig.system.width-this.size.x)/2+ig.game.screen.x;
this.pos.y=-this.size.y-this.dY;
this.y0=(ig.system.height-this.size.y)/2
},moveIn:function(){
var b=this;
this.tween({
pos:{
y:this.y0
}
},0.25,{
ease:ig.Tween.Easing.Quadratic.EaseInOut,
onComplete:function(){
b.callbackIn()
}
}).start()
},moveOut:function(){
var b=this;
this.tween({
pos:{
y:-this.size.y-this.dY
}
},0.25,{
ease:ig.Tween.Easing.Quadratic.EaseInOut,onComplete:function(){
b.callback()
}
}).start()
},callback:function(){

},callbackIn:function(){

},draw:function(){
this.drawBg&&this.bg.draw(0,0);
this.ctx.fillStyle="#392b3a";
this.ctx.strokeStyle="#392b3a";
this.ctx.lineWidth=12;
this.roundRect(this.ctx,this.pos.x-ig.game.screen.x,this.pos.y,this.size.x,this.size.y+6,12,!0,!0);
this.ctx.fillStyle=
"#fff9e3";
this.ctx.strokeStyle="#5c465d";
this.ctx.lineWidth=12;
this.roundRect(this.ctx,this.pos.x-ig.game.screen.x,this.pos.y,this.size.x,this.size.y,12,!0,!0);
this.parent()
},roundRect:function(b,c,d,e,f,j,p,n){
"undefined"==typeof n&&(n=!0);
"undefined"===typeof j&&(j=5);
b.beginPath();
b.moveTo(c+j,d);
b.lineTo(c+e-j,d);
b.quadraticCurveTo(c+e,d,c+e,d+j);
b.lineTo(c+e,d+f-j);
b.quadraticCurveTo(c+e,d+f,c+e-j,d+f);
b.lineTo(c+j,d+f);
b.quadraticCurveTo(c,d+f,c,d+f-j);
b.lineTo(c,d+j);
b.quadraticCurveTo(c,d,
c+j,d);
b.closePath();
n&&b.stroke();
p&&b.fill()
}
})
});
ig.baked=!0;

ig.module("game.entities.ui.level-cell").requires("impact.entity","game.entities.buttons.button").defines(function(){
EntityLevelCell=EntityButton.extend({
animSheets:[new ig.AnimationSheet("media/graphics/game/ui/level0.png",91,96),new ig.AnimationSheet("media/graphics/game/ui/level1.png",91,96),new ig.AnimationSheet("media/graphics/game/ui/level2.png",91,96),new ig.AnimationSheet("media/graphics/game/ui/level3.png",91,96),new ig.AnimationSheet("media/graphics/game/ui/level-lock.png",91,96)],size:{
x:91,
y:96
},stars:0,popup:null,levelNo:0,init:function(b,c,d){
this.parent(b,c,d);
this.animSheet=this.animSheets[this.stars];
this.setAnim();
ig.global.wm||this.setAnchor(0.5);
this.dy=c-this.popup.pos.y;
this.level=this.levelNo.toString();
this.fadeIn()
},update:function(){
this.parent();
this.pos.y=this.popup.pos.y+this.dy
},fadeOut:function(b){
var c=this;
this.tween({
currentAnim:{
alpha:0
}
},0.25,{
ease:ig.Tween.Easing.Quadratic.EaseInOut,onComplete:function(){
c.levelNo=b?c.levelNo+12:c.levelNo-12;
var d=JSON.parse(ig.game.storage.get("PR_Levels"));

c.stars=d[c.levelNo-1].star;
c.animSheet=c.animSheets[c.stars];
c.setAnim();
c.level=c.levelNo.toString();
c.fadeIn()
}
}).start()
},fadeIn:function(){
this.currentAnim.alpha=0;
this.tween({
currentAnim:{
alpha:1
}
},0.25,{
ease:ig.Tween.Easing.Quadratic.EaseInOut
}).start()
},draw:function(){
this.parent();
4>this.stars&&(ig.system.context.fillStyle=this.color,ig.system.context.textAlign="center",ig.system.context.font="45px mainfont",this.isClicked?ig.system.context.fillText(this.level,this.getCenter().x,this.pos.y+
82):ig.system.context.fillText(this.level,this.getCenter().x,this.pos.y+77))
},callback:function(){
4>this.stars&&(ig.game.isReplayed&&(ig.game.isReplayed=!1),this.popup.selectedLevel=this.levelNo+1,this.popup.moveOut())
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.nex-pre-bt").requires("game.entities.buttons.button").defines(function(){
EntityNextPreBtn=EntityButton.extend({
size:{
x:32,y:32
},btType:"next",popup:null,animSheet:new ig.AnimationSheet("media/graphics/game/ui/bt-next-pre.png",78,85),init:function(b,c,d){
this.parent(b,c,d);
this.setAnim();
"pre"==this.btType&&(this.currentAnim.flip.x=!0);
this.setAnchor(0.5);
this.dy=this.popup.size.y/2
},clicked:function(){
this.parent();
"pre"==this.btType&&(this.currentAnim.flip.x=!0)
},
over:function(){
this.parent();
"pre"==this.btType&&(this.currentAnim.flip.x=!0)
},leave:function(){
this.parent();
"pre"==this.btType&&(this.currentAnim.flip.x=!0)
},callback:function(){
"next"==this.btType?1>this.popup.page&&(this.popup.page++,this.popup.fadeOutCells(!0)):0<this.popup.page&&(this.popup.page--,this.popup.fadeOutCells(!1))
},show:function(){
this.enabled=!0
},hide:function(){
this.enabled=!1;
ig.domHandler.getElementById("#canvas").css("cursor","default")
},draw:function(){
this.enabled&&this.parent()
},
update:function(){
this.parent();
this.setPos(this._pos.x,this.popup.pos.y+this.dy)
}
})
});
ig.baked=!0;
ig.module("game.entities.buttons.close-bt").requires("game.entities.buttons.button").defines(function(){
EntityCloseBt=EntityButton.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/ui/bt-close.png",58,64),popup:null,init:function(b,c,d){
this.parent(b,c,d);
this.setAnim();
this.setAnchor(0.5)
},callback:function(){
this.popup.moveOut()
},update:function(){
this.parent();
this.setPos(this._pos.x,this.popup.pos.y)
}
})
});

ig.baked=!0;

ig.module("game.entities.popups.level-select").requires("impact.entity","game.entities.popups.popup","game.entities.ui.level-cell","game.entities.buttons.nex-pre-bt","game.entities.buttons.close-bt").defines(function(){
EntityLevelSelectPopup=EntityPopup.extend({
page:0,init:function(b,c,d){
this.size.x=700;
this.size.y=354;
this.parent(b,c,d);
this.zIndex=ig.game.currentLayer=ig.game.layers.Settings;
this.selectedLevel=0;
this.rows=3;
this.columns=4;
b=ig.system.width/2-100*((this.columns-1)/2);
this.levelCells=
[];
c=JSON.parse(ig.game.storage.get("PR_Levels"));
for(d=0;
d<this.rows;
d++){
this.levelCells[d]=[];
for(var e=0;
e<this.columns;
e++)this.levelCells[d][e]=ig.game.spawnEntity(EntityLevelCell,b+100*e,this.pos.y+30+100*d,{
stars:c[d*this.columns+e].star,popup:this,zIndex:this.zIndex+1,layer:ig.game.layers.Settings,levelNo:d*this.columns+e+1
})
}ig.game.spawnEntity(EntityNextPreBtn,this.pos.x+75,this.getCenter().y,{
btType:"pre",popup:this,zIndex:this.zIndex+1,layer:ig.game.layers.Settings
});
ig.game.spawnEntity(EntityNextPreBtn,
this.pos.x+this.size.x-75,this.getCenter().y,{
popup:this,zIndex:this.zIndex+1,layer:ig.game.layers.Settings
});
ig.game.spawnEntity(EntityCloseBt,this.pos.x+this.size.x,this.pos.y,{
popup:this,layer:ig.game.layers.Settings,zIndex:this.zIndex+1
});
this.moveIn();
ig.game.sortEntitiesDeferred()
},fadeInCells:function(){
for(var b=0;
b<this.rows;
b++)for(var c=0;
c<this.columns;
c++)this.levelCells[b][c].fadeIn()
},fadeOutCells:function(b){
for(var c=0;
c<this.rows;
c++)for(var d=0;
d<this.columns;
d++)this.levelCells[c][d].fadeOut(b)
},
callback:function(){
ig.game.director.loadLevel(this.selectedLevel)
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.play-bt").requires("game.entities.buttons.button","game.entities.popups.level-select").defines(function(){
EntityPlayBt=EntityButton.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/ui/bt-play.png",125,136),init:function(b,c,d){
this.parent(b,c,d);
this.setAnim();
this.pos.x=(ig.system.width-this.size.x)/2
},clicked:function(){
this.parent()
},clicking:function(){

},released:function(){
this.parent()
},leave:function(){
this.parent()
},callback:function(){
ig.game.spawnEntity(EntityLevelSelectPopup,
0,0);
ig.game.getEntitiesByType(EntityButtonMoreGames)[0].hide()
},draw:function(){
this.parent()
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
for(var e=0,f=1;
48>=f;
f+=1)b.lineTo(0+800*Math.cos(2*f*Math.PI/48),0+800*Math.sin(2*f*Math.PI/48)),e++,2==e&&(e=0,b.lineTo(0,0));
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
},kittyAnim:-1,kittyImage:new ig.Image("media/graphics/opening/kitty.png"),kittyTitleImage:new ig.Image("media/graphics/opening/kittytitle.png"),soundKey:"kittyopeningSound",init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
if(!ig.wm)if(_SETTINGS.DeveloperBranding.Splash.Enabled){
this.initTimer=new ig.Timer(0.1);
try{
ig.soundHandler.sfxPlayer.play(this.soundKey)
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
checkAgainst:ig.Entity.TYPE.BOTH,isFirstPressed:!1,isPressed:!1,isReleased:!1,isHovering:!1,hoveringItem:null,objectArray:[],clickedObjectList:[],ignorePause:!0,zIndex:5E3,check:function(b){
this.objectArray.push(b)
},clickObject:function(b){
this.isFirstPressed&&"function"==typeof b.clicked&&(b.clicked(),this.addToClickedObjectList(b));
this.isPressed&&!this.isReleased&&"function"==typeof b.clicking&&
b.clicking();
this.isReleased&&"function"==typeof b.released&&(b.released(),this.removeFromClickedObjectList(b))
},downAnim:function(){

},upAnim:function(){

},refreshPos:function(){
this.pos=ig.game.io.getClickPos();
this.pos.x+=ig.game.screen.x;
this.pos.y+=ig.game.screen.y;
this.pos.x-=0.5*this.size.x;
this.pos.y-=0.5*this.size.y
},update:function(){
this.parent();
this.refreshPos();
var b=null,c=-1;
for(a=this.objectArray.length-1;
-1<a;
a--)this.objectArray[a].zIndex>c&&(c=this.objectArray[a].zIndex,b=this.objectArray[a]);

if(null!=b)null!=this.hoveringItem?(this.hoveringItem!=b&&("function"==typeof this.hoveringItem.leave&&this.hoveringItem.leave(),"function"==typeof b.over&&b.over()),this.isReleased&&null!=this.clickedObjectList[0]&&this.hoveringItem!=this.clickedObjectList[0]&&("function"==typeof this.clickedObjectList[0].releasedOutside&&this.clickedObjectList[0].releasedOutside(),this.clickedObjectList=[])):"function"==typeof b.over&&b.over(),this.hoveringItem=b,this.clickObject(b),this.objectArray=[];
else if(null!=
this.hoveringItem&&"function"==typeof this.hoveringItem.leave&&(this.hoveringItem.leave(),this.hoveringItem=null),this.isReleased){
for(b=0;
b<this.clickedObjectList.length;
b++)c=this.clickedObjectList[b],"function"==typeof c.releasedOutside&&c.releasedOutside();
this.clickedObjectList=[]
}this.isFirstPressed=ig.input.pressed("click");
this.isReleased=ig.input.released("click");
this.isPressed=ig.input.state("click");
ig.input.pressed("click")&&this.downAnim();
ig.input.released("click")&&this.upAnim()
},
addToClickedObjectList:function(b){
this.clickedObjectList.push(b)
},removeFromClickedObjectList:function(b){
for(var c=[],d=0;
d<this.clickedObjectList.length;
d++){
var e=this.clickedObjectList[d];
e!=b&&c.push(e)
}this.clickedObjectList=c
}
})
});
ig.baked=!0;

ig.module("game.entities.pointer-selector").requires("game.entities.pointer").defines(function(){
EntityPointerSelector=EntityPointer.extend({
zIndex:1E3,_wmDrawBox:!0,_wmBoxColor:"rgba(0, 0, 255, 0.7)",size:{
x:4,y:4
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
},createClickableOutboundLayer:function(b,c,d,e){
var f=ig.$new("div");
f.id=b;
document.body.appendChild(f);
$("#"+f.id).css("float","left");
$("#"+f.id).css("width",this.size.x*multiplier);
$("#"+f.id).css("height",this.size.y*multiplier);
$("#"+f.id).css("position","absolute");
var j=w/2-destW/2,p=h/
2-destH/2;
w==mobileWidth?($("#"+f.id).css("left",this.pos.x),$("#"+f.id).css("top",this.pos.y)):($("#"+f.id).css("left",j+this.pos.x*multiplier),$("#"+f.id).css("top",p+this.pos.y*multiplier));
e?$("#"+f.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+f.id).html("<a href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>");
dynamicClickableEntityDivs[b]={

};
dynamicClickableEntityDivs[b].width=$("#"+f.id).width();
dynamicClickableEntityDivs[b].height=
$("#"+f.id).height();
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

ig.module("game.entities.player-box").requires("plugins.box2d.entity").defines(function(){
EntityPlayerBox=ig.Box2DEntity.extend({
box2dType:0,dynamicType:0,density:0,friction:0,restitution:0,size:{
x:51,y:24
},hostEntity:null,isBodyPart:!0,init:function(b,c,d){
this.parent(b,c,d);
this.zIndex=this.hostEntity.zIndex;
this.controller=ig.game.getEntitiesByType(EntityGameController)[0];
ig.game.sortEntitiesDeferred()
},preSolve:function(b,c){
if(b.isPuppy&&(c.SetEnabled(!1),b.notTouched)){
b.moveToHeli=!0;
b.currentAnim.alpha=
0;
b.animCopied.alpha=1;
ig.soundHandler.sfxPlayer.play("go"+Math.floor(4*Math.random()+1).toString());
this.controller.totalPuppy--;
if(0==this.controller.totalPuppy){
for(var d=ig.game.getEntitiesByType(EntityTarget),e=0;
e<d.length;
e++)d[e].tweenDown();
1==d.length&&960<this.hostEntity.pos.x&&ig.game.spawnEntity(EntityNavigator,-200,-200)
}b.notTouched=!1
}
},beginContact:function(b){
if(b){
if(!b.isPuppy)if(b.isLanding){
var c=this.hostEntity.body.GetLinearVelocity();
b=b.body.GetLinearVelocity();
c.x=b.x;
this.hostEntity.body.SetLinearVelocity(c);

if(0==this.controller.totalPuppy&&this.hostEntity.controlEnabled&&!this.hostEntity.isKilled){
this.hostEntity.controlEnabled=!1;
ig.soundHandler.sfxPlayer.stop("helicopter");
var d=this.controller.gameTimer.delta();
this.controller.gameTimer.pause();
var d=d.toFixed(2),e=this.controller;
setTimeout(function(){
e.gameEnd||(e.gameEnd=!0,ig.game.spawnEntity(EntityGameEndPopup,0,0,{
time:d
}))
},300)
}
}else b.isPlayerPart||this.hostEntity.kill()
}else this.hostEntity.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.fx.boom").requires("impact.entity").defines(function(){
EntityBoom=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/fx/boom.png",75,80),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("boom",0.1,[0,1,2,3,4,5],!0);
this.setAnchor(0.5)
},update:function(){
this.parent();
1==this.currentAnim.loopCount&&this.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.star").requires("impact.entity").defines(function(){
EntityStar=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/ui/star.png",76,74),size:{
x:76,y:74
},popup:null,dy:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("empty",1,[0]);
this.addAnim("full",1,[1]);
this.setAnchor(0.5);
this.anims.full.scale.x=0.02;
this.anims.full.scale.y=0.02
},tweenIn:function(){
var b=this;
this.tween({
anims:{
full:{
angle:2*Math.PI,scale:{
x:1,y:1
}
}
}
},0.6,{
onComplete:function(){
ig.soundHandler.sfxPlayer.play("star");

b.callback()
}
}).start()
},update:function(){
this.parent();
this.pos.y=this.popup.pos.y+this.dy
},draw:function(){
this.parent();
this.anims.full.draw(this.pos.x-ig.game.screen.x,this.pos.y)
},callback:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.home-bt").requires("game.entities.buttons.button").defines(function(){
EntityHomeBt=EntityButton.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/ui/bt-home.png",77,85),popup:null,dy:0,init:function(b,c,d){
this.parent(b,c,d);
this.setAnim()
},callback:function(){
this.popup.moveOut()
},update:function(){
this.parent();
this.pos.y=this.popup.pos.y+this.dy
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.replay-bt").requires("game.entities.buttons.button").defines(function(){
EntityReplayBt=EntityButton.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/ui/bt-replay.png",78,85),popup:null,dy:0,init:function(b,c,d){
this.parent(b,c,d);
this.setAnim()
},callback:function(){
ig.game.isReplayed||(ig.game.isReplayed=!0);
this.popup.selectedLevel=ig.game.director.currentLevel;
this.popup.moveOut()
},update:function(){
this.parent();
this.pos.y=this.popup.pos.y+this.dy
}
})
});

ig.baked=!0;

ig.module("game.entities.buttons.next-bt").requires("game.entities.buttons.button").defines(function(){
EntityNextBt=EntityButton.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/ui/bt-next.png",77,85),popup:null,dy:0,init:function(b,c,d){
this.parent(b,c,d);
this.setAnim()
},callback:function(){
ig.game.isReplayed&&(ig.game.isReplayed=!1);
ig.game.getEntitiesByType(EntityGameController)[0].kill();
this.popup.selectedLevel=ig.game.director.currentLevel+1;
this.popup.moveOut()
},update:function(){
this.parent();
this.pos.y=
this.popup.pos.y+this.dy
}
})
});
ig.baked=!0;

ig.module("game.entities.popups.game-end").requires("impact.entity","game.entities.popups.popup","game.entities.star","game.entities.buttons.home-bt","game.entities.buttons.replay-bt","game.entities.buttons.next-bt").defines(function(){
EntityGameEndPopup=EntityPopup.extend({
isWin:!0,time:0,init:function(b,c,d){
this.size.x=450;
this.size.y=300;
this.drawBg=!1;
this.parent(b,c,d);
this.zIndex=ig.game.currentLayer=ig.game.layers.GameEnd;
this.selectedLevel=0;
this.stars=[];
this.stars[1]=ig.game.spawnEntity(EntityStar,
this.getCenter().x,this.pos.y+25,{
popup:this,zIndex:this.zIndex+1,dy:25
});
this.stars[0]=ig.game.spawnEntity(EntityStar,this.getCenter().x-90,this.pos.y+25,{
popup:this,zIndex:this.zIndex+1,dy:25
});
this.stars[2]=ig.game.spawnEntity(EntityStar,this.getCenter().x+90,this.pos.y+25,{
popup:this,zIndex:this.zIndex+1,dy:25
});
b=JSON.parse(ig.game.storage.get("PR_Levels"));
c=ig.game.director.currentLevel-1;
var e=b[c-1].best;
if(this.isWin){
ig.soundHandler.sfxPlayer.play("win");
d=Number(this.time);
var f=!1;
if("string"==
typeof e||d<e)b[c-1].best=d,f=!0,e=d;
this.time=this.time.toString().replace(".",":");
e=e.toFixed(2).replace(".",":");
this.title=_STRINGS.Game.Level+c+_STRINGS.Game.Complete;
this.text0=_STRINGS.Game.Time+this.time;
this.text1=_STRINGS.Game.Best+e;
for(var e=[{
puppies:1,star3:3
},{
puppies:2,star3:6
},{
puppies:3,star3:9
},{
puppies:4,star3:12
},{
puppies:5,star3:15
},{
puppies:6,star3:18
},{
puppies:7,star3:21
},{
puppies:8,star3:24
},{
puppies:9,star3:27
},{
puppies:10,star3:32
},{
puppies:10,star3:43
},{
puppies:10,star3:36
},
{
puppies:1,star3:5.78
},{
puppies:2,star3:8
},{
puppies:3,star3:13
},{
puppies:3,star3:13
},{
puppies:2,star3:7.7
},{
puppies:5,star3:35
},{
puppies:8,star3:32
},{
puppies:5,star3:21
},{
puppies:7,star3:39.5
},{
puppies:5,star3:27
},{
puppies:5,star3:37
},{
puppies:7,star3:40
}],j=0;
24>j;
j++)e[j].star2=e[j].star3+e[j].puppies,e[j].star1=e[j].star2+e[j].puppies;
var p=this,j=0;
d<=e[c-1].star3?(j=3,this.callbackIn=function(){
this.stars[0].tweenIn()
},this.stars[0].callback=function(){
p.stars[1].tweenIn()
},this.stars[1].callback=
function(){
p.stars[2].tweenIn()
}):d<=e[c-1].star2?(j=2,this.callbackIn=function(){
this.stars[0].tweenIn()
},this.stars[0].callback=function(){
p.stars[1].tweenIn()
}):d<=e[c-1].star1&&(j=1,this.callbackIn=function(){
this.stars[0].tweenIn()
});
b[c-1].star<j&&(b[c-1].star=j,f=!0);
23>c&&4==b[c].star&&(b[c].star=0,f=!0);
f&&ig.game.storage.set("PR_Levels",JSON.stringify(b))
}else ig.soundHandler.sfxPlayer.play("lose"),"?"!=e&&(e=e.toFixed(2).replace(".",":")),this.title=_STRINGS.Game.GameOver,this.text0=_STRINGS.Game.Failed,
this.text1=_STRINGS.Game.Best+e;
this.isWin&&24>c||24>c&&4!=b[c].star?(ig.game.spawnEntity(EntityHomeBt,this.getCenter().x-150,this.pos.y+200,{
popup:this,layer:ig.game.layers.GameEnd,zIndex:this.zIndex+2,dy:200
}),ig.game.spawnEntity(EntityReplayBt,this.getCenter().x-39,this.pos.y+200,{
popup:this,layer:ig.game.layers.GameEnd,zIndex:this.zIndex+2,dy:200
}),ig.game.spawnEntity(EntityNextBt,this.getCenter().x+72,this.pos.y+200,{
popup:this,layer:ig.game.layers.GameEnd,zIndex:this.zIndex+2,dy:200
})):(ig.game.spawnEntity(EntityHomeBt,
this.getCenter().x-94,this.pos.y+200,{
popup:this,layer:ig.game.layers.GameEnd,zIndex:this.zIndex+2,dy:200
}),ig.game.spawnEntity(EntityReplayBt,this.getCenter().x+17,this.pos.y+200,{
popup:this,layer:ig.game.layers.GameEnd,zIndex:this.zIndex+2,dy:200
}));
this.moveIn();
ig.game.sortEntitiesDeferred();
ig.soundHandler.bgmPlayer.stop(ig.soundHandler.bgmPlayer.soundList.background)
},callback:function(){
ig.game.director.loadLevel(this.selectedLevel);
this.kill()
},draw:function(){
this.parent();
ig.system.context.fillStyle=
"#FFF";
ig.system.context.textAlign="center";
ig.system.context.font="50px font1";
ig.system.context.fillText(this.title,ig.system.width/2,this.pos.y-25);
ig.system.context.strokeStyle="#5c465d";
ig.system.context.lineWidth=2;
ig.system.context.strokeText(this.title,ig.system.width/2,this.pos.y-25);
ig.system.context.textAlign="center";
ig.system.context.fillStyle="#5c465d";
ig.system.context.font="30px font1";
ig.system.context.fillText(this.text0,ig.system.width/2,this.pos.y+140);
ig.system.context.fillText(this.text1,
ig.system.width/2,this.pos.y+180)
},centerPoint:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.player").requires("plugins.box2d.entity","game.entities.player-box","game.entities.fx.boom","game.entities.popups.game-end").defines(function(){
EntityPlayer=ig.Box2DEntity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/player.png",151,50),box2dType:2,dynamicType:0,density:0,friction:1,restitution:0,vertices1:[{
x:-6.62,y:-2.44
},{
x:5.35,y:-2.05
},{
x:3.94,y:-0.21
},{
x:-6.1,y:-0.3
}],vertices2:[{
x:-5.23,y:-1.9
},{
x:6.62,y:-2.44
},{
x:6.1,y:-0.09
},{
x:-4,y:-0.24
}],isFlipped:!1,
zIndex:105,isPlayerPart:!0,startTime:!0,controlEnabled:!0,leftEnabled:!0,rightEnabled:!0,isTutorial:!1,isKilled:!1,waitForBoxBody:!0,init:function(b,c,d){
this.parent(b,c,d);
this.vertices=this.vertices1;
this.addAnim("fly",0.03,[0,1,2,3,2,1]);
this.force={

};
this.force.x=50;
this.force.y=-150;
this.maxVelocity={

};
this.maxVelocity.x=280*Box2D.SCALE;
this.maxVelocity.y=-280*Box2D.SCALE;
this.setVel=15;
ig.global.wm||(this.box=ig.game.spawnEntity(EntityPlayerBox,this.pos.x+20*Box2D.SCALE,this.pos.y,{
hostEntity:this
}),
1==ig.game.director.currentLevel-1&&(this.isTutorial=!0),this.controller=ig.game.getEntitiesByType(EntityGameController)[0],this.mapLength=this.controller.mapLength,this.maxVol=!0,ig.game.firstScene&&(this.maxVol=this.controlEnabled=!1,ig.soundHandler.sfxPlayer.soundList.helicopter.volume(0)),ig.game.sortEntitiesDeferred());
this.limitDx=ig.system.width/2-40;
this.limitDx2=ig.system.width/2+40;
ig.soundHandler.sfxPlayer.soundList.helicopter.loop(!0);
ig.soundHandler.sfxPlayer.play("helicopter");
this.maxRate=
!0;
this.touchControl=this.keyControl=!1;
this.isDesktop=!ig.ua.mobile
},ready:function(){
this.parent();
this.setScale(1,1);
for(var b=ig.game.getEntitiesByType(EntityPuppy),c=0;
c<b.length;
c++)b[c].heli=this
},createJoint:function(b){
this.joint&&ig.world.DestroyJoint(this.joint);
var c=new Box2D.Dynamics.Joints.b2RevoluteJointDef;
c.bodyA=this.body;
c.bodyB=this.box.body;
c.collideConnected=!1;
c.localAnchorA=new Box2D.Common.Math.b2Vec2(0,0);
c.localAnchorB=new Box2D.Common.Math.b2Vec2(-b,-12*Box2D.SCALE);
c.referenceAngle=
0;
this.joint=ig.world.CreateJoint(c)
},update:function(){
if(this.waitForBoxBody)this.box.body&&(this.createJoint(21.5*Box2D.SCALE),this.waitForBoxBody=!1);
else{
if(this.controlEnabled){
this.handleKeys();
this.handleTouches();
var b=this.body.GetLinearVelocity();
b.y<this.maxVelocity.y&&(b.y=this.maxVelocity.y);
b.x<-this.maxVelocity.x?b.x=-this.maxVelocity.x:b.x>this.maxVelocity.x&&(b.x=this.maxVelocity.x);
this.body.SetLinearVelocity(b);
var c=this.body.GetPosition(),d=c.x/Box2D.SCALE;
d-ig.game.screen.x<
this.limitDx&&this.isFlipped?ig.game.screen.x=d-this.limitDx:d-ig.game.screen.x>this.limitDx2&&!this.isFlipped&&(ig.game.screen.x=d-this.limitDx2);
0>ig.game.screen.x?ig.game.screen.x=0:ig.game.screen.x>this.mapLength-ig.system.width&&(ig.game.screen.x=this.mapLength-ig.system.width);
c=c.y/Box2D.SCALE;
(-152>d||d>this.mapLength+152||-50>c)&&this.kill();
b=Math.abs(b.y);
b<=this.setVel?this.maxRate&&(ig.soundHandler.sfxPlayer.soundList.helicopter.rate(1),this.maxRate=!1):(28<b&&(b=28),ig.soundHandler.sfxPlayer.soundList.helicopter.rate((b-
15)/36+1),this.maxRate||(this.maxRate=!0))
}else b=this.pos.x-(ig.game.screen.x+ig.system.width/2),d=ig.game.storage.get("PR_SfxLevel"),400>=Math.abs(b)?this.maxVol&&(ig.soundHandler.sfxPlayer.soundList.helicopter.volume(d),this.maxVol=!1):600>=Math.abs(b)?(this.maxVol||(this.maxVol=!0),ig.soundHandler.sfxPlayer.soundList.helicopter.volume(d*(600-Math.abs(b))/200)):this.maxVol&&(ig.soundHandler.sfxPlayer.soundList.helicopter.volume(0),this.maxVol=!1);
this.parent()
}
},kill:function(){
if(!this.isKilled&&
!this.controller.gameEnd){
ig.soundHandler.sfxPlayer.play("explosion");
ig.soundHandler.sfxPlayer.stop("helicopter");
this.isKilled=!0;
this.controller.gameEnd=!0;
this.controller.gameTimer.pause();
this.box.kill();
var b=this.getCenter();
ig.game.spawnEntity(EntityBoom,b.x,b.y);
setTimeout(function(){
ig.game.spawnEntity(EntityGameEndPopup,0,0,{
isWin:!1
})
},700);
this.parent()
}
},beginContact:function(b){
b?!b.isPuppy&&!b.isBodyPart&&this.kill():this.kill()
},preSolve:function(b,c){
b.isPuppy&&c.SetEnabled(!1)
},
handleKeys:function(){
if(!this.touchControl){
ig.input.pressed("right")&&this.rightEnabled&&(this.leftEnabled=!1);
ig.input.released("right")&&(this.leftEnabled=!0,ig.input.state("left")&&(this.rightEnabled=!1));
ig.input.pressed("left")&&this.leftEnabled&&(this.rightEnabled=!1);
ig.input.released("left")&&(this.rightEnabled=!0,ig.input.state("right")&&(this.leftEnabled=!1));
if(this.rightEnabled&&ig.input.state("right")){
this.isFlipped&&(ig.world.DestroyBody(this.body),this.vertices=this.vertices1,this.createBody(),
this.createJoint(21.5*Box2D.SCALE),this.isFlipped=!1,this.setScale(1,1));
var b=this.body.GetLinearVelocity();
if(b.y>-this.setVel||b.x<this.setVel||this.isFlipped)b.x=this.setVel,b.y=-this.setVel,this.body.SetLinearVelocity(b);
b=new Box2D.Common.Math.b2Vec2(this.force.x,this.force.y);
this.body.ApplyForce(b,this.body.GetPosition());
this.startTime&&(ig.game.getEntitiesByType(EntityGameController)[0].gameTimer.unpause(),this.startTime=!1);
this.isTutorial&&(ig.game.getEntitiesByType(EntityTutorial)[0].isFadeOut=
!0,this.isTutorial=!1)
}if(this.leftEnabled&&ig.input.state("left")){
this.isFlipped||(ig.world.DestroyBody(this.body),this.vertices=this.vertices2,this.createBody(),this.createJoint(-21.5*Box2D.SCALE),this.isFlipped=!0,this.setScale(-1,1));
b=this.body.GetLinearVelocity();
if(b.y>-this.setVel||b.x>-this.setVel||!this.isFlipped)b.x=-this.setVel,b.y=-this.setVel,this.body.SetLinearVelocity(b);
b=new Box2D.Common.Math.b2Vec2(-this.force.x,this.force.y);
this.body.ApplyForce(b,this.body.GetPosition());
this.startTime&&
(ig.game.getEntitiesByType(EntityGameController)[0].gameTimer.unpause(),this.startTime=!1);
this.isTutorial&&(ig.game.getEntitiesByType(EntityTutorial)[0].isFadeOut=!0,this.isTutorial=!1)
}this.keyControl=this.leftEnabled&&this.rightEnabled?!1:!0
}
},handleTouches:function(){
if(!this.keyControl){
if(ig.input.pressed("click")){
this.touchControl=!0;
var b=ig.system.width/2;
this.isDesktop&&(b=this.pos.x+75);
ig.game.io.getClickPos().x>b?this.rightEnabled&&(this.leftEnabled=!1):this.leftEnabled&&(this.rightEnabled=
!1)
}ig.input.released("click")&&(this.leftEnabled||(this.leftEnabled=!0),this.rightEnabled||(this.rightEnabled=!0),this.touchControl=!1);
if(ig.input.state("click")){
b=ig.system.width/2;
this.isDesktop&&(b=this.pos.x+75);
if(ig.game.io.getClickPos().x>b){
if(this.rightEnabled){
b=this.body.GetLinearVelocity();
if(b.y>-this.setVel||b.x<this.setVel||this.isFlipped)b.x=this.setVel,b.y=-this.setVel,this.body.SetLinearVelocity(b);
this.isFlipped&&(ig.world.DestroyBody(this.body),this.vertices=this.vertices1,
this.createBody(),this.createJoint(21.5*Box2D.SCALE),this.isFlipped=!1,this.setScale(1,1));
b=new Box2D.Common.Math.b2Vec2(this.force.x,this.force.y);
this.body.ApplyForce(b,this.body.GetPosition())
}
}else if(this.leftEnabled){
b=this.body.GetLinearVelocity();
if(b.y>-this.setVel||b.x>-this.setVel||!this.isFlipped)b.x=-this.setVel,b.y=-this.setVel,this.body.SetLinearVelocity(b);
this.isFlipped||(ig.world.DestroyBody(this.body),this.vertices=this.vertices2,this.createBody(),this.createJoint(-21.5*Box2D.SCALE),
this.isFlipped=!0,this.setScale(-1,1));
b=new Box2D.Common.Math.b2Vec2(-this.force.x,this.force.y);
this.body.ApplyForce(b,this.body.GetPosition())
}this.startTime&&(ig.game.getEntitiesByType(EntityGameController)[0].gameTimer.unpause(),this.startTime=!1);
this.isTutorial&&(ig.game.getEntitiesByType(EntityTutorial)[0].isFadeOut=!0,this.isTutorial=!1)
}
}
}
})
});
ig.baked=!0;

ig.module("game.entities.bg").requires("plugins.box2d.entity").defines(function(){
EntityBg=ig.Box2DEntity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/bgs/bg.png",960,541),zIndex:99,pos:{
x:960,y:541
},box2dType:2,dynamicType:2,density:0,friction:0,restitution:0,vertices:[{
x:-48,y:20
},{
x:48,y:20
},{
x:48,y:27
},{
x:-48,y:27
}],init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
}
})
});
ig.baked=!0;

ig.module("game.entities.navigator").requires("impact.entity").defines(function(){
EntityNavigator=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/navigator.png",69,27),size:{
x:69,y:27
},zIndex:107,repeatCount:4,count:60,isKilled:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.player=ig.game.getEntitiesByType(EntityPlayer)[0];
this.dx=90
},update:function(){
this.isKilled||(this.parent(),0>=this.count?(this.repeatCount--,0==this.repeatCount&&!this.isKilled?
(this.isKilled=!0,this.kill()):(this.count=60,this.dx=90,this.pos.x=this.player.pos.x-this.dx,this.currentAnim.alpha=1)):(this.currentAnim.alpha-=0.014,this.pos.y=this.player.pos.y+11,this.dx+=0.5,this.pos.x=this.player.pos.x-this.dx,this.count--))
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

ig.module("game.entities.text").requires("impact.entity").defines(function(){
EntityText=ig.Entity.extend({
text:"",init:function(b,c,d){
this.parent(b,c,d);
d&&(d.name&&(this.name=d.name),d.text&&(this.text=d.text),this.size=d.size,this.size||(this.size="20"),this.font=d.font,this.font||(this.font="mainfont"),this.alignH=d.alignH,this.alignH||(this.alignH="left"),this.alignV=d.alignV,this.alignV||(this.alignV="hanging"),this.color=d.color,this.color||(this.color="#fff"),this.isDrawStroke=this.isDrawShadow=
!1,this.shadowColor="#000000",this.shadowPos={

},this.shadowPos.x=1,this.shadowPos.y=1,this.strokeColor="#ff0000",this.strokeWidth=1)
},draw:function(){
this.parent();
ig.system.context.save();
ig.system.context.textBaseline=this.alignV;
ig.system.context.fillStyle=this.color;
ig.system.context.textAlign=this.alignH;
ig.system.context.font=this.size+"px "+this.font;
ig.system.context.fillText(this.text,this.pos.x,this.pos.y);
this.isDrawShadow&&(ig.system.context.fillStyle=this.shadowColor,ig.system.context.fillText(this.text,
this.pos.x+this.shadowPos.x,this.pos.y+this.shadowPos.y));
this.isDrawStroke&&(ig.system.context.lineWidth=this.strokeWidth,ig.system.context.strokeStyle=this.strokeColor,ig.system.context.strokeText(this.text,this.pos.x+this.shadowPos.x,this.pos.y+this.shadowPos.y));
ig.system.context.restore()
},drawShadow:function(b,c,d){
this.isDrawShadow=!0;
this.shadowPos.x=b?b:1;
this.shadowPos.y=c?c:1;
this.shadowColor=d?d:"#000000"
},drawStroke:function(b,c){
this.isDrawStroke=!0;
this.strokeColor=b?b:"#ff0000";
this.strokeWidth=
c?c:1
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.text-button").requires("game.entities.buttons.button","game.entities.text").defines(function(){
EntityTextButton=EntityButton.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/ui/bt.png",76,46),popup:null,text:"",color:"#FFF",init:function(b,c,d){
this.parent(b,c,d);
this.setAnim()
},clicked:function(){
this.parent()
},clicking:function(){

},released:function(){
this.parent()
},leave:function(){
this.parent()
},callback:function(){

},draw:function(){
this.parent();
ig.system.context.fillStyle=
this.color;
ig.system.context.textAlign="center";
ig.system.context.font="25px font1";
this.isClicked?ig.system.context.fillText(this.text,this.getCenter().x,this.getCenter().y+11):ig.system.context.fillText(this.text,this.getCenter().x,this.getCenter().y+6)
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.ok-bt").requires("game.entities.buttons.text-button").defines(function(){
EntityOKBt=EntityTextButton.extend({
init:function(b,c,d){
this.parent(b,c,d);
this.setAnim();
this.pos.x=(ig.system.width-this.size.x)/2;
this.dy=this.popup.size.y-62;
this.pos.y=this.popup.pos.y+this.dy;
this.text=_STRINGS.Game.OK
},clicked:function(){
this.parent()
},clicking:function(){

},released:function(){
this.parent()
},leave:function(){
this.parent()
},callback:function(){
this.popup.moveOut()
},draw:function(){
this.parent()
},
update:function(){
this.parent();
this.pos.y=this.popup.pos.y+this.dy
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.slider").requires("impact.entity").defines(function(){
EntitySlider=ig.Entity.extend({
size:{
x:28,y:30
},animSheet:new ig.AnimationSheet("media/graphics/game/ui/slider.png",28,30),xLength:null,name:"",type:ig.Entity.TYPE.A,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.xLength-=12;
this.cons=this.xLength/100;
this.x0=b-8;
this.x1=this.x0+this.xLength;
this.isClicked=!1;
this.xTemp=this.pointerDx=0;
b="sliderBgm"==this.name?ig.game.storage.get("PR_BgmLevel"):
ig.game.storage.get("PR_SfxLevel");
this.pos.x=100*b*this.cons+this.x0
},clicked:function(){
this.isClicked=!0;
this.pointerDx=ig.game.io.getClickPos().x-this.pos.x
},released:function(){
this.isClicked=!1;
var b=(this.pos.x-this.x0)/this.xLength;
"sliderBgm"==this.name?ig.game.storage.set("PR_BgmLevel",b):(ig.game.storage.set("PR_SfxLevel",b),ig.soundHandler.sfxPlayer.volume(b));
ig.soundHandler.sfxPlayer.play("button")
},releasedOutside:function(){
this.released()
},update:function(){
this.parent();
this.isClicked&&
(this.xTemp=ig.game.io.getClickPos().x-this.pointerDx,this.pos.x=this.xTemp>this.x0&&this.xTemp<=this.x1?this.xTemp:this.xTemp<this.x0?this.x0+1:this.x1,"sliderBgm"==this.name&&ig.soundHandler.bgmPlayer.volume((this.pos.x-this.x0)/this.xLength))
}
})
});
ig.baked=!0;

ig.module("game.entities.popups.settings-pop").requires("impact.entity","game.entities.popups.popup","game.entities.buttons.ok-bt","game.entities.buttons.slider").defines(function(){
EntitySettingsPopup=EntityPopup.extend({
bar0:new ig.Image("media/graphics/game/ui/bar0.png"),bar1:new ig.Image("media/graphics/game/ui/bar1.png"),music:new ig.Image("media/graphics/game/ui/music.png"),sound:new ig.Image("media/graphics/game/ui/sound.png"),init:function(b,c,d){
this.parent(b,c,d);
this.size.y=220;
this.zIndex=
ig.game.currentLayer=ig.game.layers.Settings;
ig.game.spawnEntity(EntityOKBt,0,0,{
popup:this,layer:ig.game.layers.Settings,zIndex:this.zIndex+1
});
this.slideBarX=this.pos.x+90;
this.bgmDy=25;
this.sfxDy=85;
this.sliderBgm=ig.game.spawnEntity(EntitySlider,this.slideBarX,this.pos.y+this.bgmDy+14,{
xLength:this.bar0.width,zIndex:this.zIndex+1,name:"sliderBgm"
});
this.sliderSfx=ig.game.spawnEntity(EntitySlider,this.slideBarX,this.pos.y+this.sfxDy+14,{
xLength:this.bar0.width,zIndex:this.zIndex+1,name:"sliderSfx"
});

this.moveIn();
ig.game.sortEntitiesDeferred()
},callback:function(){
ig.game.director.jumpTo(LevelHome)
},draw:function(){
this.parent();
this.music.draw(this.pos.x+35,this.pos.y+this.bgmDy+14);
this.sound.draw(this.pos.x+35,this.pos.y+this.sfxDy+14);
this.bar0.draw(this.slideBarX,this.pos.y+this.bgmDy+15);
ig.system.context.drawImage(this.bar1.data,0,0,this.sliderBgm.pos.x-this.slideBarX+14,18,this.slideBarX+5,this.pos.y+this.bgmDy+19,this.sliderBgm.pos.x-this.slideBarX+14,18);
this.bar0.draw(this.slideBarX,
this.pos.y+this.sfxDy+15);
ig.system.context.drawImage(this.bar1.data,0,0,this.sliderSfx.pos.x-this.slideBarX+14,18,this.slideBarX+5,this.pos.y+this.sfxDy+19,this.sliderSfx.pos.x-this.slideBarX+14,18)
},update:function(){
this.parent();
this.sliderBgm.pos.y=this.pos.y+this.bgmDy+14;
this.sliderSfx.pos.y=this.pos.y+this.sfxDy+14
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.settings-bt").requires("game.entities.buttons.button","game.entities.popups.settings-pop").defines(function(){
EntitySettingsBt=EntityButton.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/ui/bt-settings.png",59,64),init:function(b,c,d){
this.parent(b,c,d);
this.setAnim();
this.setAnchor(1,0)
},clicked:function(){
this.parent()
},clicking:function(){

},released:function(){
this.parent()
},leave:function(){
this.parent()
},callback:function(){
ig.game.spawnEntity(EntitySettingsPopup,
0,0);
ig.game.getEntitiesByType(EntityButtonMoreGames)[0].hide()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.controllers.home-controller").requires("impact.entity","game.entities.buttons.settings-bt").defines(function(){
EntityHomeController=ig.Entity.extend({
bg:new ig.Image("media/graphics/game/loading/loading-bg.png"),init:function(){
this.parent();
this.zIndex=ig.game.currentLayer=ig.game.layers.Home;
ig.game.spawnEntity(EntityPlayBt,ig.system.width/2,265,{
layer:ig.game.layers.Home
});
ig.game.spawnEntity(EntitySettingsBt,ig.system.width-10,10,{
layer:ig.game.layers.Home
});
ig.soundHandler.bgmPlayer.play(ig.soundHandler.bgmPlayer.soundList.background,
!1)
},draw:function(){
this.parent();
this.bg.draw(0,0)
}
})
});
ig.baked=!0;
ig.module("game.levels.home").requires("game.entities.controllers.home-controller","game.entities.buttons.button-more-games").defines(function(){
LevelHome={
entities:[{
type:"EntityHomeController",x:0,y:0
},{
type:"EntityButtonMoreGames",x:0,y:0,settings:{
div_layer_name:"layer_moregames_mainmenu"
}
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.ui.controller-tutorial").requires("impact.entity").defines(function(){
EntityControllerTutorial=ig.Entity.extend({
isLeft:!1,tutorial:null,init:function(b,c,d){
this.parent(b,c,d);
ig.ua.mobile?(this.animSheet=new ig.AnimationSheet("media/graphics/game/ui/pointer.png",44,72),this.addAnim("up",1,[1]),this.addAnim("down",1,[0]),b=50,this.pos.y=290,this.isLeft?(this.anims.up.flip.x=!0,this.anims.down.flip.x=!0,this.pos.x=436-b):this.pos.x=480+b):(this.animSheet=new ig.AnimationSheet("media/graphics/game/ui/arrow.png",
42,45),this.addAnim("up",1,[0]),this.addAnim("down",1,[1]),b=50,this.pos.y=310,this.isLeft?(this.anims.up.flip.x=!0,this.anims.down.flip.x=!0,this.pos.x=437-b):this.pos.x=480+b);
this.posY={

};
this.posY.up=this.pos.y;
this.posY.down=this.pos.y+2;
this.clickTime=new ig.Timer(0.1);
this.clickTime.pause()
},update:function(){
this.parent();
this.tutorial.isFadeOut&&(this.currentAnim.alpha=this.tutorial.alpha);
0<this.clickTime.delta()&&(this.clickTime.reset(),this.clickTime.pause(),this.releaseAnim())
},clickAnim:function(){
this.pressAnim();

this.clickTime.unpause()
},pressAnim:function(){
this.currentAnim=this.anims.down;
this.pos.y=this.posY.down
},releaseAnim:function(){
this.currentAnim=this.anims.up;
this.pos.y=this.posY.up
}
})
});
ig.baked=!0;

ig.module("game.entities.tutorial").requires("impact.entity","game.entities.ui.controller-tutorial").defines(function(){
EntityTutorial=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/player0.png",115,39),size:{
x:115,y:39
},pos0:[{
x:330,y:240
},{
x:550,y:110
},{
x:400,y:20
},{
x:230,y:120
}],isFadeOut:!1,alpha:1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("fly",0.05,[0,1,2,1]);
this.pos=this.pos0[0];
this.nextPos=1;
this.leftController=ig.game.spawnEntity(EntityControllerTutorial,
0,0,{
isLeft:!0,zIndex:this.zIndex,tutorial:this
});
this.rightController=ig.game.spawnEntity(EntityControllerTutorial,0,0,{
zIndex:this.zIndex,tutorial:this
});
this.tweenTime=[];
for(b=0;
b<this.pos0.length-1;
b++)c=this.distanceBetween(this.pos0[b],this.pos0[b+1]),this.tweenTime[b+1]=c/2.5/60;
c=this.distanceBetween(this.pos0[this.pos0.length-1],this.pos0[0]);
this.tweenTime[0]=c/2.5/60;
this.tweenTo(this.nextPos);
this.rightController.pressAnim();
ig.game.sortEntitiesDeferred()
},tweenTo:function(b){
var c=this;

this.tween({
pos:{
x:this.pos0[b].x,y:this.pos0[b].y
}
},this.tweenTime[b],{
onComplete:function(){
switch(c.nextPos){
case 0:c.rightController.pressAnim();
break;
case 1:c.currentAnim.flip.x=!0;
c.rightController.releaseAnim();
c.leftController.pressAnim();
break;
case 2:c.leftController.releaseAnim();
break;
case 3:c.rightController.clickAnim(),c.currentAnim.flip.x=!1
}c.nextPos++;
4==c.nextPos&&(c.nextPos=0);
c.tweenTo(c.nextPos)
}
}).start()
},update:function(){
this.parent();
this.isFadeOut&&(0>this.alpha-0.02?(this.alpha=
0,this.isFadeOut=!1,this.kill()):this.alpha-=0.02)
},draw:function(){
ig.system.context.save();
ig.system.context.globalAlpha=this.alpha;
this.parent();
ig.system.context.strokeStyle="#f0506b";
ig.system.context.lineWidth=3;
ig.system.context.beginPath();
for(var b=0;
14>b;
b++)ig.system.context.moveTo(ig.system.width/2,20+24*b),ig.system.context.lineTo(ig.system.width/2,24*b+36);
ig.system.context.closePath();
ig.system.context.stroke();
ig.system.context.restore()
},distanceBetween:function(b,c){
var d=c.x-b.x,
e=c.y-b.y;
return Math.sqrt(d*d+e*e)
},kill:function(){
this.leftController.kill();
this.rightController.kill();
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.controllers.game-controller").requires("impact.entity","game.entities.tutorial").defines(function(){
EntityGameController=ig.Entity.extend({
clock:new ig.Image("media/graphics/game/ui/clock.png"),puppy:new ig.Image("media/graphics/game/puppies/puppy0.png"),pos:{
x:0,y:0
},mapLength:960,totalPuppy:0,gameEnd:!1,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(ig.game.currentLayer=ig.game.layers.Game,this.zIndex=ig.game.currentLayer+15,this.totalPuppy=this.puppyNo=d.totalPuppy,
ig.game.spawnEntity(EntityPointerSelector,0,0),this.gameTimer=new ig.Timer(0),this.gameTimer.pause(),this.clock.setAnchor(0,0.5),this.clock.setScale(0.4),this.puppy.setAnchor(1,0.5),b=ig.game.director.currentLevel-1,1==b&&ig.game.spawnEntity(EntityTutorial,0,0,{
zIndex:this.zIndex+1
}),this.delayTimer=new ig.Timer(1.2),960<this.mapLength&&!ig.game.isReplayed&&(ig.game.firstScene=!0),ig.game.firstScene&&(ig.game.screen.x=this.mapLength-ig.system.width),this.levelText={

},this.levelText.w=200,this.levelText.h=
60,this.levelText.x=(ig.system.width-this.levelText.w)/2,this.levelText.y=(ig.system.height-this.levelText.h)/2,this.levelText.s=_STRINGS.Game.Level+b,this.levelText.tx=ig.system.width/2,this.levelText.ty=this.levelText.y+43.4,this.drawLevelText=!0,this.zIndex+=2,ig.game.sortEntitiesDeferred(),ig.soundHandler.bgmPlayer.play(ig.soundHandler.bgmPlayer.soundList.background,!1))
},draw:function(){
this.parent();
if(!ig.global.wm&&(this.clock.draw(10,514),this.puppy.draw(ig.system.width-10,514),ig.system.context.textBaseline=
"alphabetic",ig.system.context.fillStyle="#FFF",ig.system.context.textAlign="left",ig.system.context.font="25px font1",ig.system.context.fillText(this.gameTimer.delta().toFixed(2).replace(".",":"),50,526),ig.system.context.textAlign="right",ig.system.context.fillText(this.puppyNo-this.totalPuppy+"/"+this.puppyNo,ig.system.width-52,526),ig.game.firstScene&&0<this.delayTimer.delta()&&(ig.game.screen.x-=8,0>=ig.game.screen.x&&(ig.game.screen.x=0,ig.game.firstScene=!1,ig.game.getEntitiesByType(EntityPlayer)[0].controlEnabled=
!0,this.delayTimer.pause())),this.drawLevelText)){
var b=this.delayTimer.delta();
0<b?this.drawLevelText=!1:(-0.2<b&&(ig.system.context.globalAlpha=-(b/0.2)),ig.system.context.fillStyle="#FFF",ig.system.context.strokeStyle="#5c465d",ig.system.context.lineWidth=4,this.roundRect(ig.system.context,this.levelText.x,this.levelText.y,this.levelText.w,this.levelText.h,10,!0,!0),ig.system.context.fillStyle="#5c465d",ig.system.context.textAlign="center",ig.system.context.font="36px font1",ig.system.context.fillText(this.levelText.s,
this.levelText.tx,this.levelText.ty),ig.system.context.globalAlpha=1)
}
},roundRect:function(b,c,d,e,f,j,p,n){
"undefined"==typeof n&&(n=!0);
"undefined"===typeof j&&(j=5);
b.beginPath();
b.moveTo(c+j,d);
b.lineTo(c+e-j,d);
b.quadraticCurveTo(c+e,d,c+e,d+j);
b.lineTo(c+e,d+f-j);
b.quadraticCurveTo(c+e,d+f,c+e-j,d+f);
b.lineTo(c+j,d+f);
b.quadraticCurveTo(c,d+f,c,d+f-j);
b.lineTo(c,d+j);
b.quadraticCurveTo(c,d,c+j,d);
b.closePath();
n&&b.stroke();
p&&b.fill()
}
})
});
ig.baked=!0;

ig.module("game.entities.obstacles.floor").requires("plugins.box2d.entity").defines(function(){
EntityFloor=ig.Box2DEntity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/obstacles/floor.png",151,33),box2dType:2,dynamicType:2,density:0,friction:1,restitution:0,pos:{
x:100,y:100
},zIndex:101,vertices:[{
x:-7.55,y:-1.65
},{
x:7.55,y:-1.65
},{
x:7.55,y:-0.56
},{
x:6.04,y:1.5
},{
x:-6.35,y:1.5
},{
x:-7.55,y:-0.45
}],init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
}
})
});
ig.baked=!0;

ig.module("game.entities.target").requires("impact.entity").defines(function(){
EntityTarget=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/target.png",17,28),size:{
x:17,y:28
},pos:{
x:100,y:100
},hide:!1,zIndex:106,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
ig.global.wm||(this.setAnchor(0.5),this.currentAnim.alpha=0,this.hide=!0)
},tweenDown:function(){
this.currentAnim.alpha=1;
this.hide=!1;
this.posY=this.pos.y+30;
this.tween({
pos:{
y:this.posY
}
},0.6,{
ease:ig.Tween.Easing.Quadratic.EaseInOut,
loop:ig.Tween.Loop.Reverse
}).start()
},update:function(){
this.hide||this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.landing").requires("plugins.box2d.entity","game.entities.target").defines(function(){
EntityLanding=ig.Box2DEntity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/landing.png",101,30),box2dType:0,dynamicType:1,density:0,friction:1,restitution:0,size:{
x:101,y:30
},pos:{
x:100,y:100
},zIndex:101,isLanding:!0,moving:!1,rightReached:!1,leftReached:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
ig.global.wm||(this.target=ig.game.spawnEntity(EntityTarget,
this.getCenter().x,this.pos.y-50),this.controller=ig.game.getEntitiesByType(EntityGameController)[0],this.mapLength=this.controller.mapLength)
},ready:function(){
this.parent();
this.moving&&(this.leftX||(this.leftX=200*Box2D.SCALE),this.rightX||(this.rightX=(this.mapLength-200)*Box2D.SCALE),0.5>Math.random()?this.moveRight():this.moveLeft())
},moveRight:function(){
var b=this.body.GetLinearVelocity();
b.x=Math.floor(2*Math.random())+4;
this.body.SetLinearVelocity(b)
},moveLeft:function(){
var b=this.body.GetLinearVelocity();

b.x=-(Math.floor(2*Math.random())+4);
this.body.SetLinearVelocity(b)
},update:function(){
this.parent();
if(this.moving)if(this.controller.gameEnd){
this.moving=!1;
var b=this.body.GetLinearVelocity();
b.x=0;
b.y=0;
this.body.SetLinearVelocity(b)
}else this.moving&&(this.rightReached?(this.rightReached=!1,this.moveLeft()):this.body.GetPosition().x>this.rightX&&(this.rightReached=!0),this.leftReached?(this.leftReached=!1,this.moveRight()):this.body.GetPosition().x<this.leftX&&(this.leftReached=!0),this.target.pos.x=
this.pos.x+42)
}
})
});
ig.baked=!0;

ig.module("game.entities.obstacles.windmill").requires("plugins.box2d.entity").defines(function(){
EntityWindmill=ig.Box2DEntity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/obstacles/windmill.png",70,90),box2dType:2,dynamicType:2,density:0,friction:1,restitution:0,pos:{
x:100,y:100
},zIndex:101,vertices:[{
x:-2.37,y:-3.37
},{
x:-0.06,y:-4.17
},{
x:2.33,y:-3.4
},{
x:3.07,y:-1.11
},{
x:1.99,y:4.47
},{
x:-1.97,y:4.45
},{
x:-3.1,y:-1.14
}],init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.05,
[0,1,2,3,4])
}
})
});
ig.baked=!0;
ig.module("game.entities.obstacles.mountain").requires("plugins.box2d.entity").defines(function(){
EntityMountain=ig.Box2DEntity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/obstacles/mountain.png",176,149),box2dType:2,dynamicType:2,density:0,friction:1,restitution:0,pos:{
x:100,y:100
},zIndex:101,vertices:[{
x:-4.73,y:0.68
},{
x:2.71,y:-7.45
},{
x:8.8,y:7.45
},{
x:-8.8,y:7.45
}],init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
}
})
});
ig.baked=!0;

ig.module("game.entities.obstacles.tree3").requires("plugins.box2d.entity").defines(function(){
EntityTree3=ig.Box2DEntity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/obstacles/tree3.png",45,82),box2dType:2,dynamicType:2,density:0,friction:1,restitution:0,pos:{
x:100,y:100
},zIndex:101,vertices:[{
x:-1.95,y:-0.34
},{
x:-0.16,y:-4.18
},{
x:1.69,y:-0.34
},{
x:2.12,y:2.56
},{
x:0.44,y:4.02
},{
x:-0.44,y:4.02
},{
x:-2.17,y:2.52
}],init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
}
})
});

ig.baked=!0;

ig.module("game.entities.puppy").requires("plugins.box2d.entity").defines(function(){
EntityPuppy=ig.Box2DEntity.extend({
animSheets:[new ig.AnimationSheet("media/graphics/game/puppies/puppy0.png",35,36),new ig.AnimationSheet("media/graphics/game/puppies/puppy1.png",35,45),new ig.AnimationSheet("media/graphics/game/puppies/puppy2.png",35,46),new ig.AnimationSheet("media/graphics/game/puppies/puppy3.png",35,42),new ig.AnimationSheet("media/graphics/game/puppies/puppy4.png",35,34),new ig.AnimationSheet("media/graphics/game/puppies/puppy5.png",35,
34),new ig.AnimationSheet("media/graphics/game/puppies/puppy6.png",30,45),new ig.AnimationSheet("media/graphics/game/puppies/puppy7.png",35,36),new ig.AnimationSheet("media/graphics/game/puppies/puppy8.png",35,36),new ig.AnimationSheet("media/graphics/game/puppies/puppy9.png",35,36)],box2dType:0,dynamicType:1,density:0,friction:0,restitution:0,size:{
x:35,y:36
},pos:{
x:100,y:100
},anchor:{
x:0,y:1
},isPuppy:!0,zIndex:102,heli:null,init:function(b,c,d){
var e=Math.floor(10*Math.random());
this.animSheet=
this.animSheets[e];
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.animCopied=new ig.Animation(this.animSheet,1,[0]);
this.notTouched=!0;
this.moveToHeli=!1;
this.animCopiedPos={

};
this.animCopiedPos.x=this.pos.x;
this.animCopiedPos.y=this.pos.y;
this.animCopied.alpha=1
},update:function(){
this.parent();
if(this.moveToHeli){
var b=this.heli.getCenter(),b=Math.atan2(b.y-(this.animCopiedPos.y+this.size.y/2),b.x-(this.animCopiedPos.x+this.size.x/2));
this.animCopiedPos.x+=6*Math.cos(b);
this.animCopiedPos.y+=
6*Math.sin(b);
b=b<-Math.PI/2?b+Math.PI/2:-b;
this.animCopied.angle=b;
0.2<this.animCopied.scale.x-0.08?(this.animCopied.scale.x-=0.08,this.animCopied.scale.y-=0.08):(this.kill(),this.moveToHeli=!1)
}else this.animCopiedPos.x=this.pos.x,this.animCopiedPos.y=this.pos.y
},draw:function(){
this.parent();
this.animCopied.draw(this.animCopiedPos.x-ig.game.screen.x,this.animCopiedPos.y-ig.game.screen.y)
}
})
});
ig.baked=!0;

ig.module("game.levels.1").requires("impact.image","game.entities.controllers.game-controller","game.entities.bg","game.entities.obstacles.floor","game.entities.landing","game.entities.obstacles.windmill","game.entities.obstacles.mountain","game.entities.obstacles.tree3","game.entities.puppy","game.entities.player").defines(function(){
Level1={
entities:[{
type:"EntityGameController",x:0,y:0,settings:{
totalPuppy:1
}
},{
type:"EntityBg",x:0,y:0
},{
type:"EntityFloor",x:60,y:236
},{
type:"EntityLanding",x:430,
y:440,settings:{
zIndex:101
}
},{
type:"EntityFloor",x:750,y:172
},{
type:"EntityWindmill",x:788,y:82
},{
type:"EntityMountain",x:780,y:322
},{
type:"EntityTree3",x:56,y:154
},{
type:"EntityPuppy",x:176,y:236
},{
type:"EntityPlayer",x:420,y:384
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.obstacles.house2").requires("plugins.box2d.entity").defines(function(){
EntityHouse2=ig.Box2DEntity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/obstacles/house2.png",64,52),box2dType:2,dynamicType:2,density:0,friction:1,restitution:0,pos:{
x:100,y:100
},zIndex:101,vertices:[{
x:-3.2,y:-0.57
},{
x:-0.53,y:-2.56
},{
x:2.07,y:-0.49
},{
x:2.22,y:2.52
},{
x:-3.2,y:2.6
}],init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
}
})
});
ig.baked=!0;

ig.module("game.entities.obstacles.tree").requires("plugins.box2d.entity").defines(function(){
EntityTree=ig.Box2DEntity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/obstacles/tree.png",55,76),box2dType:2,dynamicType:2,density:0,friction:1,restitution:0,pos:{
x:100,y:100
},zIndex:101,vertices:[{
x:-2.8,y:-1.29
},{
x:-1.88,y:-3.13
},{
x:0.01,y:-3.75
},{
x:1.86,y:-3.1
},{
x:2.78,y:-1.43
},{
x:2.36,y:0.46
},{
x:0.37,y:3.7
},{
x:-0.39,y:3.7
},{
x:-2.42,y:0.45
}],init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",
1,[0])
}
})
});
ig.baked=!0;

ig.module("game.levels.2").requires("impact.image","game.entities.controllers.game-controller","game.entities.bg","game.entities.landing","game.entities.obstacles.floor","game.entities.obstacles.house2","game.entities.obstacles.tree","game.entities.puppy","game.entities.player").defines(function(){
Level2={
entities:[{
type:"EntityGameController",x:0,y:0,settings:{
totalPuppy:2
}
},{
type:"EntityBg",x:0,y:0
},{
type:"EntityLanding",x:430,y:440
},{
type:"EntityFloor",x:748,y:244
},{
type:"EntityHouse2",x:836,y:192
},
{
type:"EntityFloor",x:32,y:152
},{
type:"EntityTree",x:32,y:77
},{
type:"EntityPuppy",x:752,y:244
},{
type:"EntityPuppy",x:148,y:152
},{
type:"EntityPlayer",x:420,y:385
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.obstacles.house3").requires("plugins.box2d.entity").defines(function(){
EntityHouse3=ig.Box2DEntity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/obstacles/house3.png",64,52),box2dType:2,dynamicType:2,density:0,friction:1,restitution:0,pos:{
x:100,y:100
},zIndex:101,vertices:[{
x:-3.2,y:-0.57
},{
x:-0.45,y:-2.49
},{
x:2.15,y:-0.49
},{
x:2.22,y:2.52
},{
x:-3.2,y:2.6
}],init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
}
})
});
ig.baked=!0;

ig.module("game.entities.obstacles.tree2").requires("plugins.box2d.entity").defines(function(){
EntityTree2=ig.Box2DEntity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/obstacles/tree2.png",32,64),box2dType:2,dynamicType:2,density:0,friction:1,restitution:0,pos:{
x:100,y:100
},zIndex:101,vertices:[{
x:-1.45,y:2.07
},{
x:0,y:-2.97
},{
x:1.6,y:2.15
},{
x:0.32,y:3.2
},{
x:-0.32,y:3.2
}],init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
}
})
});
ig.baked=!0;

ig.module("game.entities.obstacles.mountain2").requires("plugins.box2d.entity").defines(function(){
EntityMountain2=ig.Box2DEntity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/obstacles/mountain2.png",118,67),box2dType:2,dynamicType:2,density:0,friction:1,restitution:0,pos:{
x:100,y:100
},zIndex:101,vertices:[{
x:-3.08,y:-0.34
},{
x:3.23,y:-3.31
},{
x:5.9,y:3.35
},{
x:-5.9,y:3.35
}],init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
}
})
});
ig.baked=!0;

ig.module("game.entities.fx.smoke").requires("impact.entity").defines(function(){
EntitySmoke=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/fx/smoke.png",60,35),isFlipped:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("smoke",0.2,[0,1,2,3]);
this.isFlipped&&this.setScale(-1,1)
}
})
});
ig.baked=!0;

ig.module("game.entities.obstacles.balloon2").requires("plugins.box2d.entity","game.entities.fx.smoke").defines(function(){
EntityBalloon2=ig.Box2DEntity.extend({
animSheets:[new ig.AnimationSheet("media/graphics/game/obstacles/balloon2.png",144,82),new ig.AnimationSheet("media/graphics/game/obstacles/balloon22.png",144,82)],smokeAnimSheet:new ig.AnimationSheet("media/graphics/game/fx/smoke.png",40,39),box2dType:2,dynamicType:1,density:0,friction:0,restitution:0,pos:{
x:100,y:100
},vertices:[{
x:-7.12,
y:-1.13
},{
x:-5.31,y:-2.73
},{
x:-3.31,y:-3.83
},{
x:-0.63,y:-4.14
},{
x:6.37,y:-2.47
},{
x:7.09,y:-0.43
},{
x:6.41,y:1.24
},{
x:1.22,y:4.02
},{
x:-2.76,y:4.02
}],vertices2:[{
x:-7.12,y:-0.45
},{
x:-6.36,y:-2.42
},{
x:-0.22,y:-3.98
},{
x:2.19,y:-4.06
},{
x:5.09,y:-2.99
},{
x:7.12,y:-1.07
},{
x:2.76,y:3.95
},{
x:-1.22,y:4.02
},{
x:-6.37,y:1.2
}],isReached:!1,moveRight:!1,zIndex:104,isSinMove:!1,notMoving:!1,init:function(b,c,d){
var e=Math.floor(2*Math.random());
this.animSheet=this.animSheets[e];
this.parent(b,c,d);
this.addAnim("idle",
1,[0]);
ig.global.wm||(this.moveRight?(this.vertices=this.vertices2,this.dx=-48,this.dy=19,this.setScale(-1,1),this.smoke=ig.game.spawnEntity(EntitySmoke,this.pos.x+this.dx,this.pos.y+this.dy,{
zIndex:this.zIndex-1
})):(this.dx=129,this.dy=18,this.smoke=ig.game.spawnEntity(EntitySmoke,this.pos.x+this.dx,this.pos.y+this.dy,{
isFlipped:!0,zIndex:this.zIndex-1
})),this.controller=ig.game.getEntitiesByType(EntityGameController)[0],this.mapLength=this.controller.mapLength)
},ready:function(){
this.parent();
ig.global.wm||
(this.pos0={

},this.target={

},this.pos0.x=this.moveRight?-100*Box2D.SCALE:(this.mapLength+50)*Box2D.SCALE,this.target.x=this.moveRight?(this.mapLength+50)*Box2D.SCALE:-100*Box2D.SCALE,this.resetPos(),this.isSinMove?this.speed=this.moveRight?10:-10:this.straightMove())
},straightMove:function(){
this.target.y=Math.floor(100*Math.random()*Box2D.SCALE)+50*Box2D.SCALE;
this.moveTo(this.target.x,this.target.y)
},resetPos:function(){
var b=this.body.GetPosition();
b.x=this.pos0.x;
b.y=this.isSinMove?ig.system.height/
2*Box2D.SCALE:Math.floor(100*Math.random()*Box2D.SCALE)+50*Box2D.SCALE;
this.body.SetPosition(b)
},moveTo:function(b,c){
var d=this.body.GetPosition(),d=Math.atan2(c-d.y,b-d.x),e=Math.floor(5*Math.random())+5,f=this.body.GetLinearVelocity();
f.x=e*Math.cos(d);
f.y=e*Math.sin(d);
this.body.SetLinearVelocity(f)
},update:function(){
this.parent();
if(!this.notMoving)if(this.controller.gameEnd){
this.notMoving=!0;
var b=this.body.GetLinearVelocity();
b.x=0;
b.y=0;
this.body.SetLinearVelocity(b)
}else!this.isReached&&
Math.abs(this.body.GetPosition().x-this.target.x)<5*Box2D.SCALE&&(this.isReached=!0),this.isReached&&(this.isReached=!1,this.resetPos(),this.isSinMove||this.straightMove()),this.isSinMove&&(b=this.body.GetPosition(),b.x+=this.speed*ig.system.tick,b.y=15*Math.sin(b.x/10)+23,this.body.SetPosition(b)),this.smoke.pos.x=this.pos.x+this.dx,this.smoke.pos.y=this.pos.y+this.dy
}
})
});
ig.baked=!0;

ig.module("game.levels.3").requires("impact.image","game.entities.controllers.game-controller","game.entities.bg","game.entities.landing","game.entities.obstacles.floor","game.entities.obstacles.house3","game.entities.obstacles.tree2","game.entities.obstacles.mountain2","game.entities.puppy","game.entities.obstacles.balloon2","game.entities.player").defines(function(){
Level3={
entities:[{
type:"EntityGameController",x:0,y:0,settings:{
totalPuppy:3
}
},{
type:"EntityBg",x:0,y:0
},{
type:"EntityLanding",x:430,
y:440
},{
type:"EntityFloor",x:40,y:352
},{
type:"EntityHouse3",x:472,y:76
},{
type:"EntityFloor",x:804,y:284
},{
type:"EntityTree2",x:40,y:289
},{
type:"EntityFloor",x:388,y:128
},{
type:"EntityMountain2",x:836,y:218
},{
type:"EntityPuppy",x:152,y:352
},{
type:"EntityPuppy",x:388,y:128
},{
type:"EntityPuppy",x:804,y:284
},{
type:"EntityBalloon2",x:-200,y:68,settings:{
moveRight:"true"
}
},{
type:"EntityPlayer",x:420,y:385
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.obstacles.mountain3").requires("plugins.box2d.entity").defines(function(){
EntityMountain3=ig.Box2DEntity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/obstacles/mountain3.png",87,98),box2dType:2,dynamicType:2,density:0,friction:1,restitution:0,pos:{
x:100,y:100
},zIndex:101,vertices:[{
x:-1.26,y:-3.24
},{
x:1.34,y:-4.9
},{
x:4.35,y:4.9
},{
x:-4.35,y:4.9
}],init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
}
})
});
ig.baked=!0;

ig.module("game.entities.obstacles.balloon").requires("plugins.box2d.entity").defines(function(){
EntityBalloon=ig.Box2DEntity.extend({
animSheets:[new ig.AnimationSheet("media/graphics/game/obstacles/balloon.png",63,88),new ig.AnimationSheet("media/graphics/game/obstacles/balloon12.png",63,88)],box2dType:2,dynamicType:1,density:0,friction:0,restitution:0,pos:{
x:100,y:100
},isReached:!1,moveRight:!0,zIndex:104,topReached:!1,bottomReached:!1,moveUpDown:!1,moveARound:!1,notMoving:!1,vertices:[{
x:-3.23,
y:-2.89
},{
x:-1.39,y:-4.44
},{
x:1.42,y:-4.48
},{
x:3.23,y:-3.14
},{
x:3.23,y:-0.83
},{
x:0.59,y:4.32
},{
x:-0.44,y:4.32
},{
x:-3.15,y:-0.9
}],init:function(b,c,d){
var e=Math.floor(2*Math.random());
this.animSheet=this.animSheets[e];
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
ig.global.wm||(this.controller=ig.game.getEntitiesByType(EntityGameController)[0],this.mapLength=this.controller.mapLength)
},ready:function(){
this.parent();
if(this.moveUpDown){
this.topY=60*Box2D.SCALE;
this.bottomY=410*Box2D.SCALE;
var b=Math.random();

0.5>b?this.moveUp():this.moveDown()
}else this.moveARound?(this.moveR=(410*Box2D.SCALE-60*Box2D.SCALE)/2,this.speed=0.7*Math.PI/180,b=Math.random(),0.5>b&&(this.speed=-this.speed),this.ang=0,b=this.body.GetPosition(),b.y=(ig.system.height-this.size.y)*Box2D.SCALE/2,this.body.SetPosition(b),this.pos0={

},this.pos0.x=this.pos.x*Box2D.SCALE-this.moveR,this.pos0.y=b.y):this.setupMove()
},setupMove:function(){
var b=!0==this.moveRight?-100*Box2D.SCALE:(this.mapLength+50)*Box2D.SCALE,c=!0==this.moveRight?(this.mapLength+
50)*Box2D.SCALE:-100*Box2D.SCALE,d=this.body.GetPosition();
d.x=b;
d.y=Math.floor(100*Math.random()*Box2D.SCALE)+50*Box2D.SCALE;
this.body.SetPosition(d);
this.target={

};
this.target.x=c;
this.target.y=Math.floor(100*Math.random()*Box2D.SCALE)+50*Box2D.SCALE;
ig.global.wm||this.moveTo(this.target.x,this.target.y)
},moveTo:function(b,c){
var d=this.body.GetPosition(),d=Math.atan2(c-d.y,b-d.x),e=Math.floor(5*Math.random())+5,f=this.body.GetLinearVelocity();
f.x=e*Math.cos(d);
f.y=e*Math.sin(d);
this.body.SetLinearVelocity(f)
},
moveUp:function(){
var b=this.body.GetLinearVelocity();
b.y=-(Math.floor(2*Math.random())+4);
this.body.SetLinearVelocity(b)
},moveDown:function(){
var b=this.body.GetLinearVelocity();
b.y=Math.floor(2*Math.random())+4;
this.body.SetLinearVelocity(b)
},update:function(){
this.parent();
if(!this.notMoving)if(this.controller.gameEnd){
this.notMoving=!0;
var b=this.body.GetLinearVelocity();
b.x=0;
b.y=0;
this.body.SetLinearVelocity(b)
}else this.moveARound?(this.ang+=this.speed,b={

},b.x=this.pos0.x+this.moveR*Math.cos(this.ang),
b.y=this.pos0.y+this.moveR*Math.sin(this.ang),this.body.SetPosition(b)):this.moveUpDown?(!this.topReached&&this.body.GetPosition().y<this.topY&&(this.topReached=!0),this.topReached&&(this.topReached=!1,this.moveDown()),!this.bottomReached&&this.body.GetPosition().y>this.bottomY&&(this.bottomReached=!0),this.bottomReached&&(this.bottomReached=!1,this.moveUp())):(!this.isReached&&Math.abs(this.body.GetPosition().x-this.target.x)<5*Box2D.SCALE&&(this.isReached=!0),this.isReached&&(this.isReached=!1,
this.setupMove(this.moveRight)))
}
})
});
ig.baked=!0;

ig.module("game.levels.4").requires("impact.image","game.entities.controllers.game-controller","game.entities.bg","game.entities.obstacles.floor","game.entities.obstacles.windmill","game.entities.landing","game.entities.obstacles.mountain","game.entities.obstacles.mountain3","game.entities.obstacles.mountain2","game.entities.obstacles.house3","game.entities.obstacles.tree2","game.entities.puppy","game.entities.obstacles.balloon2","game.entities.obstacles.balloon","game.entities.player").defines(function(){
Level4=
{
entities:[{
type:"EntityGameController",x:0,y:0,settings:{
totalPuppy:4,mapLength:1920
}
},{
type:"EntityBg",x:0,y:0
},{
type:"EntityBg",x:960,y:0
},{
type:"EntityFloor",x:28,y:276
},{
type:"EntityFloor",x:544,y:128
},{
type:"EntityFloor",x:1072,y:280
},{
type:"EntityWindmill",x:1064,y:190
},{
type:"EntityLanding",x:1396,y:440
},{
type:"EntityFloor",x:1672,y:140
},{
type:"EntityMountain",x:1550,y:321
},{
type:"EntityMountain3",x:1250,y:373
},{
type:"EntityLanding",x:430,y:440
},{
type:"EntityMountain2",x:1704,y:74
},{
type:"EntityHouse3",
x:632,y:76
},{
type:"EntityMountain2",x:1130,y:404
},{
type:"EntityTree2",x:28,y:212
},{
type:"EntityPuppy",x:544,y:128
},{
type:"EntityPuppy",x:1188,y:280
},{
type:"EntityPuppy",x:144,y:276
},{
type:"EntityPuppy",x:1672,y:140
},{
type:"EntityBalloon2",x:-200,y:68,settings:{
moveRight:"true"
}
},{
type:"EntityBalloon",x:1988,y:64,settings:{
moveRight:"false"
}
},{
type:"EntityPlayer",x:420,y:385
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.levels.5").requires("impact.image","game.entities.controllers.game-controller","game.entities.bg","game.entities.obstacles.floor","game.entities.obstacles.tree","game.entities.obstacles.house2","game.entities.obstacles.mountain2","game.entities.obstacles.mountain","game.entities.obstacles.mountain3","game.entities.obstacles.windmill","game.entities.landing","game.entities.puppy","game.entities.obstacles.balloon2","game.entities.obstacles.balloon","game.entities.player").defines(function(){
Level5=
{
entities:[{
type:"EntityGameController",x:0,y:0,settings:{
totalPuppy:5,mapLength:1920
}
},{
type:"EntityBg",x:960,y:0
},{
type:"EntityBg",x:0,y:0
},{
type:"EntityFloor",x:4,y:148
},{
type:"EntityFloor",x:552,y:232
},{
type:"EntityFloor",x:956,y:108
},{
type:"EntityTree",x:10,y:74
},{
type:"EntityHouse2",x:636,y:180
},{
type:"EntityMountain2",x:1130,y:404
},{
type:"EntityMountain",x:1550,y:321
},{
type:"EntityMountain3",x:1250,y:373
},{
type:"EntityWindmill",x:1040,y:18
},{
type:"EntityMountain3",x:1584,y:19
},{
type:"EntityLanding",
x:1396,y:440
},{
type:"EntityLanding",x:430,y:440
},{
type:"EntityFloor",x:1524,y:116
},{
type:"EntityMountain",x:796,y:321
},{
type:"EntityPuppy",x:552,y:232
},{
type:"EntityPuppy",x:956,y:108
},{
type:"EntityPuppy",x:120,y:148
},{
type:"EntityPuppy",x:1524,y:116
},{
type:"EntityPuppy",x:1840,y:470
},{
type:"EntityBalloon2",x:1940,y:80
},{
type:"EntityBalloon",x:-92,y:96
},{
type:"EntityPlayer",x:420,y:385
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.obstacles.house").requires("plugins.box2d.entity").defines(function(){
EntityHouse=ig.Box2DEntity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/obstacles/house.png",64,52),box2dType:2,dynamicType:2,density:0,friction:1,restitution:0,pos:{
x:100,y:100
},vertices:[{
x:-3.2,y:-0.42
},{
x:-0.45,y:-2.49
},{
x:2.15,y:-0.49
},{
x:2.45,y:2.6
},{
x:-3.2,y:2.6
}],zIndex:101,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
}
})
});
ig.baked=!0;

ig.module("game.entities.obstacles.plane").requires("plugins.box2d.entity").defines(function(){
EntityPlane=ig.Box2DEntity.extend({
animSheets:[new ig.AnimationSheet("media/graphics/game/obstacles/plane.png",150,52),new ig.AnimationSheet("media/graphics/game/obstacles/plane2.png",150,52)],box2dType:2,dynamicType:1,density:0,friction:1,restitution:0,pos:{
x:100,y:100
},zIndex:104,vertices2:[{
x:-7.42,y:-1.92
},{
x:-0.38,y:-2.37
},{
x:4.11,y:-2.37
},{
x:7.42,y:-1.88
},{
x:7.46,y:1.88
},{
x:3.99,y:2.58
},{
x:-6.94,y:1.13
}],
vertices:[{
x:-7.5,y:-1.92
},{
x:-4.25,y:-2.37
},{
x:0.53,y:-2.34
},{
x:7.46,y:-1.96
},{
x:6.82,y:1.21
},{
x:-3.92,y:2.58
},{
x:-7.5,y:1.92
}],isReached:!1,moveRight:!1,isSinMove:!1,notMoving:!1,carryPuppy:!1,init:function(b,c,d){
var e=Math.floor(2*Math.random());
this.animSheet=this.animSheets[e];
this.parent(b,c,d);
this.addAnim("idle",0.03,[0,1,2,1]);
ig.global.wm||(this.dx=3.7,this.moveRight&&(this.vertices=this.vertices2,this.setScale(-1,1),this.dx=-3.7),this.controller=ig.game.getEntitiesByType(EntityGameController)[0],
this.mapLength=this.controller.mapLength,this.carryPuppy&&(this.puppy=ig.game.spawnEntity(EntityPuppy,-200,-200,{
zIndex:this.zIndex+1
}),ig.game.sortEntitiesDeferred()),ig.soundHandler.sfxPlayer.soundList.propeller.loop(!0),ig.soundHandler.sfxPlayer.soundList.propeller.volume(0),ig.soundHandler.sfxPlayer.play("propeller"),this.fadeVol=!1)
},ready:function(){
this.parent();
ig.global.wm||(this.pos0={

},this.target={

},this.pos0.x=this.moveRight?-100*Box2D.SCALE:(this.mapLength+50)*Box2D.SCALE,this.target.x=
this.moveRight?(this.mapLength+50)*Box2D.SCALE:-100*Box2D.SCALE,this.resetPos())
},straightMove:function(){
this.target.y=Math.floor(100*Math.random()*Box2D.SCALE)+50*Box2D.SCALE;
this.moveTo(this.target.x,this.target.y)
},resetPos:function(){
var b=this.body.GetPosition();
b.x=this.pos0.x;
this.isSinMove?(b.y=ig.system.height/2*Box2D.SCALE,this.body.SetPosition(b),b=3*Math.random()+8,this.speed=this.moveRight?b:-b,this.amplitude=2*Math.random()+13):(b.y=Math.floor(100*Math.random()*Box2D.SCALE)+50*Box2D.SCALE,
this.body.SetPosition(b),this.straightMove())
},moveTo:function(b,c){
var d=this.body.GetPosition(),d=Math.atan2(c-d.y,b-d.x),e=Math.floor(5*Math.random())+5,f=this.body.GetLinearVelocity();
f.x=e*Math.cos(d);
f.y=e*Math.sin(d);
this.body.SetLinearVelocity(f)
},update:function(){
this.parent();
if(!this.notMoving)if(this.controller.gameEnd){
ig.soundHandler.sfxPlayer.stop("propeller");
this.notMoving=!0;
var b=this.body.GetLinearVelocity();
b.x=0;
b.y=0;
this.body.SetLinearVelocity(b)
}else{
!this.isReached&&Math.abs(this.body.GetPosition().x-
this.target.x)<5*Box2D.SCALE&&(this.isReached=!0);
this.isReached&&(this.isReached=!1,this.resetPos());
this.isSinMove&&(b=this.body.GetPosition(),b.x+=this.speed*ig.system.tick,b.y=this.amplitude*Math.sin(b.x/10-5*this.amplitude)+23,this.body.SetPosition(b));
if(this.carryPuppy){
var b=this.puppy.body.GetPosition(),c=this.body.GetPosition();
b.x=c.x+this.dx;
b.y=c.y-0.5-this.puppy.size.y/2*Box2D.SCALE;
this.puppy.body.SetPosition(b)
}b=this.pos.x-(ig.game.screen.x+ig.system.width/2);
c=ig.game.storage.get("PR_SfxLevel");

400>=Math.abs(b)?this.fadeVol&&(ig.soundHandler.sfxPlayer.soundList.propeller.volume(c),this.fadeVol=!1):600>=Math.abs(b)?(this.fadeVol||(this.fadeVol=!0),ig.soundHandler.sfxPlayer.soundList.propeller.volume(c*(600-Math.abs(b))/200)):this.fadeVol&&(ig.soundHandler.sfxPlayer.soundList.propeller.volume(0),this.fadeVol=!1)
}
}
})
});
ig.baked=!0;

ig.module("game.levels.6").requires("impact.image","game.entities.controllers.game-controller","game.entities.bg","game.entities.obstacles.floor","game.entities.obstacles.house3","game.entities.obstacles.mountain","game.entities.obstacles.mountain3","game.entities.obstacles.tree","game.entities.landing","game.entities.obstacles.tree3","game.entities.obstacles.house2","game.entities.obstacles.mountain2","game.entities.obstacles.windmill","game.entities.obstacles.house","game.entities.puppy","game.entities.obstacles.balloon2",
"game.entities.obstacles.plane","game.entities.player").defines(function(){
Level6={
entities:[{
type:"EntityGameController",x:0,y:0,settings:{
totalPuppy:6,mapLength:1920
}
},{
type:"EntityBg",x:960,y:0
},{
type:"EntityBg",x:0,y:0
},{
type:"EntityFloor",x:132,y:112
},{
type:"EntityFloor",x:580,y:288
},{
type:"EntityHouse3",x:580,y:236
},{
type:"EntityFloor",x:1568,y:438
},{
type:"EntityMountain",x:796,y:322
},{
type:"EntityMountain3",x:1250,y:373
},{
type:"EntityTree",x:128,y:37
},{
type:"EntityFloor",x:1252,y:160
},{
type:"EntityLanding",
x:396,y:440
},{
type:"EntityTree",x:988,y:28
},{
type:"EntityTree3",x:1660,y:360
},{
type:"EntityFloor",x:900,y:104
},{
type:"EntityHouse2",x:916,y:52
},{
type:"EntityLanding",x:1396,y:440
},{
type:"EntityMountain2",x:1130,y:404
},{
type:"EntityMountain2",x:1796,y:114
},{
type:"EntityWindmill",x:1244,y:70
},{
type:"EntityMountain",x:4,y:322
},{
type:"EntityFloor",x:1764,y:180
},{
type:"EntityHouse",x:1580,y:386
},{
type:"EntityPuppy",x:692,y:288
},{
type:"EntityPuppy",x:1364,y:160
},{
type:"EntityPuppy",x:248,y:112
},{
type:"EntityPuppy",
x:1764,y:180
},{
type:"EntityPuppy",x:1040,y:470
},{
type:"EntityPuppy",x:102,y:324
},{
type:"EntityBalloon2",x:-200,y:68,settings:{
moveRight:"true"
}
},{
type:"EntityPlane",x:1956,y:52
},{
type:"EntityPlayer",x:386,y:385
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.levels.7").requires("impact.image","game.entities.controllers.game-controller","game.entities.bg","game.entities.obstacles.floor","game.entities.obstacles.mountain","game.entities.obstacles.windmill","game.entities.obstacles.house3","game.entities.obstacles.tree3","game.entities.obstacles.tree2","game.entities.landing","game.entities.obstacles.mountain2","game.entities.obstacles.tree","game.entities.obstacles.mountain3","game.entities.obstacles.house2","game.entities.puppy","game.entities.obstacles.balloon2",
"game.entities.obstacles.plane","game.entities.player").defines(function(){
Level7={
entities:[{
type:"EntityGameController",x:0,y:0,settings:{
totalPuppy:7,mapLength:1920
}
},{
type:"EntityBg",x:0,y:0
},{
type:"EntityBg",x:960,y:0
},{
type:"EntityFloor",x:40,y:164
},{
type:"EntityFloor",x:504,y:128
},{
type:"EntityMountain",x:580,y:321
},{
type:"EntityWindmill",x:584,y:38
},{
type:"EntityWindmill",x:1564,y:348
},{
type:"EntityHouse3",x:1040,y:418
},{
type:"EntityTree3",x:1252,y:80
},{
type:"EntityTree2",x:40,y:100
},{
type:"EntityLanding",
x:396,y:440
},{
type:"EntityTree3",x:808,y:388
},{
type:"EntityMountain2",x:1130,y:404
},{
type:"EntityMountain2",x:184,y:404
},{
type:"EntityFloor",x:1568,y:438
},{
type:"EntityTree",x:1760,y:153
},{
type:"EntityFloor",x:892,y:192
},{
type:"EntityMountain3",x:1250,y:373
},{
type:"EntityFloor",x:1764,y:228
},{
type:"EntityMountain3",x:1824,y:131
},{
type:"EntityHouse2",x:976,y:140
},{
type:"EntityFloor",x:1252,y:160
},{
type:"EntityLanding",x:1396,y:440
},{
type:"EntityPuppy",x:504,y:128
},{
type:"EntityPuppy",x:1368,y:160
},
{
type:"EntityPuppy",x:152,y:164
},{
type:"EntityPuppy",x:1684,y:439
},{
type:"EntityPuppy",x:892,y:192
},{
type:"EntityPuppy",x:76,y:471
},{
type:"EntityPuppy",x:932,y:471
},{
type:"EntityBalloon2",x:1940,y:72
},{
type:"EntityPlane",x:-164,y:128,settings:{
moveRight:"true"
}
},{
type:"EntityPlayer",x:386,y:385
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.levels.8").requires("impact.image","game.entities.controllers.game-controller","game.entities.bg","game.entities.obstacles.floor","game.entities.obstacles.windmill","game.entities.obstacles.house3","game.entities.obstacles.mountain2","game.entities.obstacles.tree","game.entities.obstacles.tree3","game.entities.landing","game.entities.obstacles.house2","game.entities.obstacles.mountain3","game.entities.obstacles.tree2","game.entities.obstacles.mountain","game.entities.puppy","game.entities.obstacles.plane",
"game.entities.obstacles.balloon2","game.entities.player").defines(function(){
Level8={
entities:[{
type:"EntityGameController",x:0,y:0,settings:{
totalPuppy:8,mapLength:1920
}
},{
type:"EntityBg",x:960,y:0
},{
type:"EntityBg",x:0,y:0
},{
type:"EntityFloor",x:156,y:112
},{
type:"EntityFloor",x:880,y:404
},{
type:"EntityWindmill",x:1564,y:380
},{
type:"EntityHouse3",x:1052,y:48
},{
type:"EntityMountain2",x:1796,y:404
},{
type:"EntityMountain2",x:464,y:78
},{
type:"EntityTree",x:588,y:396
},{
type:"EntityTree3",x:424,y:63
},
{
type:"EntityLanding",x:396,y:440
},{
type:"EntityFloor",x:4,y:408
},{
type:"EntityHouse2",x:660,y:418
},{
type:"EntityFloor",x:1708,y:172
},{
type:"EntityFloor",x:1224,y:152
},{
type:"EntityFloor",x:968,y:100
},{
type:"EntityLanding",x:1396,y:440
},{
type:"EntityMountain3",x:216,y:15
},{
type:"EntityTree2",x:4,y:346
},{
type:"EntityTree3",x:744,y:388
},{
type:"EntityMountain3",x:1250,y:373
},{
type:"EntityWindmill",x:872,y:314
},{
type:"EntityMountain2",x:1130,y:404
},{
type:"EntityFloor",x:432,y:144
},{
type:"EntityMountain3",
x:1771,y:75
},{
type:"EntityMountain",x:156,y:322
},{
type:"EntityTree3",x:1228,y:71
},{
type:"EntityPuppy",x:968,y:100
},{
type:"EntityPuppy",x:112,y:408
},{
type:"EntityPuppy",x:1336,y:152
},{
type:"EntityPuppy",x:156,y:112
},{
type:"EntityPuppy",x:537,y:80
},{
type:"EntityPuppy",x:1704,y:470
},{
type:"EntityPuppy",x:996,y:404
},{
type:"EntityPuppy",x:1708,y:172
},{
type:"EntityPlane",x:-164,y:128,settings:{
moveRight:"true"
}
},{
type:"EntityBalloon2",x:1940,y:72
},{
type:"EntityPlayer",x:386,y:385
}],layer:[]
}
});

ig.baked=!0;

ig.module("game.levels.9").requires("impact.image","game.entities.controllers.game-controller","game.entities.bg","game.entities.obstacles.windmill","game.entities.obstacles.tree3","game.entities.obstacles.floor","game.entities.obstacles.mountain3","game.entities.obstacles.house","game.entities.obstacles.tree","game.entities.obstacles.mountain","game.entities.obstacles.house3","game.entities.landing","game.entities.obstacles.mountain2","game.entities.obstacles.tree2","game.entities.obstacles.house2","game.entities.puppy",
"game.entities.obstacles.plane","game.entities.obstacles.balloon2","game.entities.obstacles.balloon","game.entities.player").defines(function(){
Level9={
entities:[{
type:"EntityGameController",x:0,y:0,settings:{
totalPuppy:9,mapLength:2880
}
},{
type:"EntityBg",x:0,y:0
},{
type:"EntityBg",x:1920,y:0
},{
type:"EntityBg",x:960,y:0
},{
type:"EntityWindmill",x:1280,y:114
},{
type:"EntityTree3",x:1640,y:312
},{
type:"EntityFloor",x:100,y:384
},{
type:"EntityFloor",x:2080,y:344
},{
type:"EntityFloor",x:1664,y:96
},{
type:"EntityMountain3",
x:116,y:20
},{
type:"EntityFloor",x:1868,y:348
},{
type:"EntityFloor",x:2540,y:396
},{
type:"EntityTree3",x:1028,y:388
},{
type:"EntityHouse",x:708,y:60
},{
type:"EntityFloor",x:108,y:116
},{
type:"EntityFloor",x:2272,y:112
},{
type:"EntityFloor",x:2664,y:396
},{
type:"EntityTree",x:2756,y:324
},{
type:"EntityMountain3",x:1900,y:252
},{
type:"EntityMountain",x:688,y:322
},{
type:"EntityTree3",x:2828,y:106
},{
type:"EntityHouse3",x:1744,y:44
},{
type:"EntityMountain",x:2544,y:248
},{
type:"EntityLanding",x:396,y:440
},{
type:"EntityFloor",
x:1080,y:204
},{
type:"EntityMountain2",x:2112,y:280
},{
type:"EntityFloor",x:628,y:112
},{
type:"EntityTree",x:1188,y:129
},{
type:"EntityTree3",x:208,y:303
},{
type:"EntityMountain2",x:236,y:404
},{
type:"EntityMountain3",x:892,y:372
},{
type:"EntityFloor",x:2728,y:188
},{
type:"EntityWindmill",x:2352,y:22
},{
type:"EntityTree",x:588,y:396
},{
type:"EntityMountain2",x:1130,y:404
},{
type:"EntityLanding",x:2368,y:440
},{
type:"EntityFloor",x:1536,y:392
},{
type:"EntityFloor",x:1196,y:204
},{
type:"EntityHouse3",x:1304,y:418
},
{
type:"EntityTree2",x:40,y:406
},{
type:"EntityTree2",x:1412,y:407
},{
type:"EntityHouse2",x:1080,y:152
},{
type:"EntityPuppy",x:2272,y:112
},{
type:"EntityPuppy",x:1199,y:131
},{
type:"EntityPuppy",x:1664,y:96
},{
type:"EntityPuppy",x:1536,y:392
},{
type:"EntityPuppy",x:2728,y:188
},{
type:"EntityPuppy",x:224,y:116
},{
type:"EntityPuppy",x:100,y:384
},{
type:"EntityPuppy",x:2080,y:344
},{
type:"EntityPuppy",x:628,y:112
},{
type:"EntityPlane",x:-164,y:128,settings:{
moveRight:"true"
}
},{
type:"EntityBalloon2",x:2968,y:44
},
{
type:"EntityBalloon",x:-244,y:16
},{
type:"EntityPlayer",x:386,y:385
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.levels.10").requires("impact.image","game.entities.controllers.game-controller","game.entities.bg","game.entities.obstacles.floor","game.entities.obstacles.tree3","game.entities.obstacles.mountain3","game.entities.obstacles.mountain","game.entities.obstacles.mountain2","game.entities.obstacles.house3","game.entities.obstacles.tree2","game.entities.landing","game.entities.obstacles.windmill","game.entities.obstacles.house","game.entities.obstacles.tree","game.entities.puppy","game.entities.obstacles.plane",
"game.entities.obstacles.balloon2","game.entities.obstacles.balloon","game.entities.player").defines(function(){
Level10={
entities:[{
type:"EntityGameController",x:0,y:0,settings:{
totalPuppy:10,mapLength:2880
}
},{
type:"EntityBg",x:960,y:0
},{
type:"EntityBg",x:0,y:0
},{
type:"EntityBg",x:1920,y:0
},{
type:"EntityFloor",x:1868,y:348
},{
type:"EntityTree3",x:1444,y:389
},{
type:"EntityFloor",x:116,y:216
},{
type:"EntityMountain3",x:1900,y:252
},{
type:"EntityTree3",x:2604,y:388
},{
type:"EntityMountain",x:2452,y:27
},
{
type:"EntityFloor",x:1080,y:176
},{
type:"EntityFloor",x:532,y:188
},{
type:"EntityTree3",x:20,y:388
},{
type:"EntityMountain3",x:1288,y:372
},{
type:"EntityMountain2",x:1130,y:404
},{
type:"EntityFloor",x:1536,y:392
},{
type:"EntityHouse3",x:996,y:418
},{
type:"EntityTree2",x:912,y:406
},{
type:"EntityFloor",x:2504,y:176
},{
type:"EntityLanding",x:396,y:440
},{
type:"EntityFloor",x:2108,y:348
},{
type:"EntityMountain2",x:2028,y:404
},{
type:"EntityWindmill",x:625,y:97
},{
type:"EntityTree3",x:1092,y:95
},{
type:"EntityWindmill",
x:1536,y:302
},{
type:"EntityFloor",x:1992,y:348
},{
type:"EntityTree2",x:2180,y:284
},{
type:"EntityHouse",x:2184,y:44
},{
type:"EntityFloor",x:2432,y:176
},{
type:"EntityTree2",x:2676,y:407
},{
type:"EntityMountain2",x:236,y:404
},{
type:"EntityMountain",x:1168,y:28
},{
type:"EntityFloor",x:2100,y:96
},{
type:"EntityMountain3",x:174,y:120
},{
type:"EntityTree",x:1696,y:24
},{
type:"EntityTree",x:588,y:396
},{
type:"EntityTree",x:2520,y:395
},{
type:"EntityTree3",x:2220,y:267
},{
type:"EntityLanding",x:2368,y:440
},{
type:"EntityFloor",
x:1200,y:176
},{
type:"EntityMountain",x:688,y:322
},{
type:"EntityFloor",x:652,y:188
},{
type:"EntityFloor",x:1604,y:96
},{
type:"EntityPuppy",x:2076,y:348
},{
type:"EntityPuppy",x:1604,y:96
},{
type:"EntityPuppy",x:116,y:216
},{
type:"EntityPuppy",x:1652,y:392
},{
type:"EntityPuppy",x:116,y:471
},{
type:"EntityPuppy",x:2764,y:470
},{
type:"EntityPuppy",x:764,y:188
},{
type:"EntityPuppy",x:2100,y:96
},{
type:"EntityPuppy",x:1006,y:420
},{
type:"EntityPuppy",x:536,y:188
},{
type:"EntityPlane",x:-164,y:128,settings:{
moveRight:"true"
}
},
{
type:"EntityBalloon2",x:2968,y:44
},{
type:"EntityBalloon",x:-244,y:16
},{
type:"EntityPlayer",x:386,y:385
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.levels.11").requires("impact.image","game.entities.controllers.game-controller","game.entities.bg","game.entities.obstacles.floor","game.entities.obstacles.tree3","game.entities.obstacles.mountain2","game.entities.obstacles.house3","game.entities.obstacles.windmill","game.entities.obstacles.tree2","game.entities.obstacles.tree","game.entities.landing","game.entities.obstacles.mountain","game.entities.obstacles.mountain3","game.entities.obstacles.house2","game.entities.obstacles.house",
"game.entities.puppy","game.entities.obstacles.balloon2","game.entities.obstacles.balloon","game.entities.obstacles.plane","game.entities.player").defines(function(){
Level11={
entities:[{
type:"EntityGameController",x:0,y:0,settings:{
totalPuppy:10,mapLength:2880
}
},{
type:"EntityBg",x:1920,y:0
},{
type:"EntityBg",x:960,y:0
},{
type:"EntityBg",x:0,y:0
},{
type:"EntityFloor",x:1964,y:412
},{
type:"EntityFloor",x:1080,y:176
},{
type:"EntityTree3",x:276,y:389
},{
type:"EntityMountain2",x:1130,y:404
},{
type:"EntityHouse3",
x:816,y:418
},{
type:"EntityFloor",x:2536,y:176
},{
type:"EntityFloor",x:2656,y:176
},{
type:"EntityWindmill",x:648,y:98
},{
type:"EntityTree2",x:2220,y:285
},{
type:"EntityFloor",x:2456,y:176
},{
type:"EntityMountain2",x:172,y:150
},{
type:"EntityFloor",x:1944,y:184
},{
type:"EntityTree",x:2528,y:396
},{
type:"EntityLanding",x:2368,y:440
},{
type:"EntityMountain",x:40,y:322
},{
type:"EntityFloor",x:1604,y:96
},{
type:"EntityMountain2",x:1768,y:404
},{
type:"EntityTree3",x:980,y:388
},{
type:"EntityMountain3",x:2464,y:80
},{
type:"EntityFloor",
x:2140,y:348
},{
type:"EntityMountain3",x:1288,y:372
},{
type:"EntityFloor",x:224,y:216
},{
type:"EntityTree",x:1052,y:396
},{
type:"EntityTree",x:2152,y:274
},{
type:"EntityHouse2",x:2040,y:360
},{
type:"EntityTree3",x:1976,y:331
},{
type:"EntityTree",x:2560,y:102
},{
type:"EntityTree3",x:1528,y:389
},{
type:"EntityLanding",x:396,y:440
},{
type:"EntityFloor",x:1200,y:176
},{
type:"EntityFloor",x:100,y:216
},{
type:"EntityFloor",x:652,y:188
},{
type:"EntityTree3",x:2604,y:388
},{
type:"EntityTree2",x:2676,y:407
},{
type:"EntityTree2",
x:916,y:407
},{
type:"EntityMountain",x:1168,y:28
},{
type:"EntityHouse",x:1688,y:44
},{
type:"EntityMountain",x:2620,y:28
},{
type:"EntityMountain3",x:708,y:373
},{
type:"EntityWindmill",x:2028,y:94
},{
type:"EntityTree",x:588,y:396
},{
type:"EntityPuppy",x:2501,y:80
},{
type:"EntityPuppy",x:2772,y:470
},{
type:"EntityPuppy",x:1944,y:184
},{
type:"EntityPuppy",x:104,y:216
},{
type:"EntityPuppy",x:1660,y:470
},{
type:"EntityPuppy",x:768,y:188
},{
type:"EntityPuppy",x:1088,y:176
},{
type:"EntityPuppy",x:340,y:216
},{
type:"EntityPuppy",
x:826,y:420
},{
type:"EntityPuppy",x:1608,y:96
},{
type:"EntityBalloon2",x:2968,y:44
},{
type:"EntityBalloon",x:1412,y:224,settings:{
moveUpDown:"true"
}
},{
type:"EntityPlane",x:-164,y:128,settings:{
moveRight:"true"
}
},{
type:"EntityPlayer",x:386,y:385
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.levels.12").requires("impact.image","game.entities.controllers.game-controller","game.entities.bg","game.entities.obstacles.floor","game.entities.obstacles.tree2","game.entities.obstacles.mountain2","game.entities.obstacles.tree","game.entities.obstacles.mountain","game.entities.obstacles.mountain3","game.entities.obstacles.house2","game.entities.landing","game.entities.obstacles.tree3","game.entities.obstacles.windmill","game.entities.obstacles.house3","game.entities.puppy","game.entities.obstacles.balloon2",
"game.entities.obstacles.balloon","game.entities.obstacles.plane","game.entities.player").defines(function(){
Level12={
entities:[{
type:"EntityGameController",x:0,y:0,settings:{
totalPuppy:10,mapLength:2880
}
},{
type:"EntityBg",x:960,y:0
},{
type:"EntityBg",x:0,y:0
},{
type:"EntityBg",x:1920,y:0
},{
type:"EntityFloor",x:1900,y:420
},{
type:"EntityFloor",x:2656,y:176
},{
type:"EntityTree2",x:2236,y:297
},{
type:"EntityMountain2",x:100,y:152
},{
type:"EntityTree",x:2528,y:396
},{
type:"EntityMountain",x:40,y:322
},{
type:"EntityMountain2",
x:1604,y:404
},{
type:"EntityMountain3",x:2464,y:80
},{
type:"EntityMountain3",x:1144,y:80
},{
type:"EntityHouse2",x:1984,y:368
},{
type:"EntityTree",x:2560,y:102
},{
type:"EntityLanding",x:396,y:440
},{
type:"EntityFloor",x:100,y:216
},{
type:"EntityTree3",x:2604,y:389
},{
type:"EntityTree2",x:248,y:407
},{
type:"EntityMountain3",x:860,y:374
},{
type:"EntityTree",x:588,y:396
},{
type:"EntityWindmill",x:648,y:98
},{
type:"EntityFloor",x:2140,y:360
},{
type:"EntityMountain2",x:1231,y:112
},{
type:"EntityFloor",x:224,y:216
},{
type:"EntityFloor",
x:2456,y:176
},{
type:"EntityTree",x:2148,y:286
},{
type:"EntityHouse3",x:736,y:136
},{
type:"EntityTree3",x:328,y:135
},{
type:"EntityTree",x:1696,y:24
},{
type:"EntityMountain2",x:2700,y:404
},{
type:"EntityFloor",x:2536,y:176
},{
type:"EntityFloor",x:1200,y:176
},{
type:"EntityLanding",x:2368,y:440
},{
type:"EntityFloor",x:652,y:188
},{
type:"EntityFloor",x:1080,y:176
},{
type:"EntityTree2",x:2832,y:407
},{
type:"EntityFloor",x:1604,y:96
},{
type:"EntityMountain",x:1160,y:322
},{
type:"EntityTree3",x:300,y:389
},{
type:"EntityMountain",
x:2620,y:28
},{
type:"EntityWindmill",x:2028,y:94
},{
type:"EntityTree3",x:1904,y:340
},{
type:"EntityWindmill",x:244,y:126
},{
type:"EntityFloor",x:1944,y:184
},{
type:"EntityTree3",x:1528,y:389
},{
type:"EntityMountain3",x:1748,y:374
},{
type:"EntityPuppy",x:736,y:470
},{
type:"EntityPuppy",x:1080,y:176
},{
type:"EntityPuppy",x:173,y:152
},{
type:"EntityPuppy",x:1944,y:184
},{
type:"EntityPuppy",x:1608,y:96
},{
type:"EntityPuppy",x:1994,y:368
},{
type:"EntityPuppy",x:1028,y:470
},{
type:"EntityPuppy",x:2710,y:436
},{
type:"EntityPuppy",
x:2570,y:104
},{
type:"EntityPuppy",x:748,y:136
},{
type:"EntityBalloon2",x:2968,y:44
},{
type:"EntityBalloon",x:1412,y:224,settings:{
moveARound:"true"
}
},{
type:"EntityPlane",x:-164,y:128,settings:{
moveRight:"true"
}
},{
type:"EntityPlayer",x:386,y:385
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.obstacles.moving-floor").requires("plugins.box2d.entity","game.entities.puppy","game.entities.obstacles.tree","game.entities.obstacles.tree3","game.entities.obstacles.house","game.entities.obstacles.house2","game.entities.obstacles.house3").defines(function(){
EntityMovingFloor=ig.Box2DEntity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/obstacles/floor.png",151,33),box2dType:2,dynamicType:1,density:0,friction:1,restitution:0,topReached:!1,bottomReached:!1,leftReached:!1,
rightReached:!1,movingHorizontal:!1,notMoving:!1,pos:{
x:100,y:100
},zIndex:101,vertices:[{
x:-7.55,y:-1.65
},{
x:7.55,y:-1.65
},{
x:7.55,y:-0.56
},{
x:6.04,y:1.5
},{
x:-6.35,y:1.5
},{
x:-7.55,y:-0.45
}],init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
ig.global.wm||(this.controller=ig.game.getEntitiesByType(EntityGameController)[0],this.mapLength=this.controller.mapLength,this.puppy=ig.game.spawnEntity(EntityPuppy,-200,-200,{
dynamicType:1
}),b=[EntityTree,EntityTree3,EntityHouse,EntityHouse2,
EntityHouse3],c=Math.floor(Math.random()*b.length),this.ob=ig.game.spawnEntity(b[c],-200,-200,{
dynamicType:1
}))
},ready:function(){
this.parent();
if(this.movingHorizontal){
this.leftX||(this.leftX=100*Box2D.SCALE);
this.rightX||(this.rightX=(this.mapLength-100)*Box2D.SCALE);
var b=Math.random();
0.5>b?this.moveRight():this.moveLeft()
}else this.topY=100*Box2D.SCALE,this.bottomY=410*Box2D.SCALE,b=Math.random(),0.5>b?this.moveUp():this.moveDown()
},moveUp:function(){
var b=this.body.GetLinearVelocity();
b.y=
-(Math.floor(2*Math.random())+4);
this.body.SetLinearVelocity(b)
},moveDown:function(){
var b=this.body.GetLinearVelocity();
b.y=Math.floor(2*Math.random())+4;
this.body.SetLinearVelocity(b)
},moveRight:function(){
var b=this.body.GetLinearVelocity();
b.x=Math.floor(2*Math.random())+4;
this.body.SetLinearVelocity(b)
},moveLeft:function(){
var b=this.body.GetLinearVelocity();
b.x=-(Math.floor(2*Math.random())+4);
this.body.SetLinearVelocity(b)
},update:function(){
this.parent();
if(!this.notMoving)if(this.controller.gameEnd){
this.notMoving=
!0;
var b=this.body.GetLinearVelocity();
b.x=0;
b.y=0;
this.body.SetLinearVelocity(b)
}else{
this.movingHorizontal?(this.rightReached?(this.rightReached=!1,this.moveLeft()):this.body.GetPosition().x>this.rightX&&(this.rightReached=!0),this.leftReached?(this.leftReached=!1,this.moveRight()):this.body.GetPosition().x<this.leftX&&(this.leftReached=!0)):(this.topReached?(this.topReached=!1,this.moveDown()):this.body.GetPosition().y<this.topY&&(this.topReached=!0),this.bottomReached?(this.bottomReached=!1,this.moveUp()):
this.body.GetPosition().y>this.bottomY&&(this.bottomReached=!0));
var b=this.body.GetPosition(),c=this.puppy.body.GetPosition();
c.x=b.x-5.7;
c.y=b.y-1.65-this.puppy.size.y/2*Box2D.SCALE;
this.puppy.body.SetPosition(c);
c=this.ob.body.GetPosition();
c.x=b.x+7.2-this.ob.size.x/2*Box2D.SCALE;
c.y=b.y-1.65-this.ob.size.y/2*Box2D.SCALE;
this.ob.body.SetPosition(c)
}
}
})
});
ig.baked=!0;

ig.module("game.levels.13").requires("impact.image","game.entities.controllers.game-controller","game.entities.bg","game.entities.landing","game.entities.obstacles.mountain","game.entities.obstacles.moving-floor","game.entities.obstacles.tree3","game.entities.obstacles.tree2","game.entities.obstacles.floor","game.entities.puppy","game.entities.obstacles.balloon2","game.entities.player").defines(function(){
Level13={
entities:[{
type:"EntityGameController",x:0,y:0,settings:{
totalPuppy:1
}
},{
type:"EntityBg",
x:0,y:0
},{
type:"EntityLanding",x:430,y:440
},{
type:"EntityMountain",x:712,y:88
},{
type:"EntityMovingFloor",x:176,y:200
},{
type:"EntityTree3",x:620,y:156
},{
type:"EntityTree2",x:673,y:173
},{
type:"EntityFloor",x:620,y:236
},{
type:"EntityFloor",x:740,y:236
},{
type:"EntityPuppy",x:176,y:-217
},{
type:"EntityBalloon2",x:1E3,y:96,settings:{
isSinMove:"true",moveRight:"true"
}
},{
type:"EntityPlayer",x:420,y:385,settings:{
zIndex:105
}
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.levels.14").requires("impact.image","game.entities.controllers.game-controller","game.entities.bg","game.entities.landing","game.entities.obstacles.moving-floor","game.entities.obstacles.tree3","game.entities.obstacles.house","game.entities.obstacles.floor","game.entities.puppy","game.entities.obstacles.balloon2","game.entities.player").defines(function(){
Level14={
entities:[{
type:"EntityGameController",x:0,y:0,settings:{
totalPuppy:2
}
},{
type:"EntityBg",x:0,y:0
},{
type:"EntityLanding",
x:430,y:440,settings:{
moving:"true"
}
},{
type:"EntityMovingFloor",x:700,y:208
},{
type:"EntityTree3",x:272,y:192
},{
type:"EntityHouse",x:40,y:220
},{
type:"EntityFloor",x:160,y:272
},{
type:"EntityFloor",x:40,y:272
},{
type:"EntityPuppy",x:176,y:-253
},{
type:"EntityPuppy",x:168,y:272
},{
type:"EntityBalloon2",x:1E3,y:96,settings:{
isSinMove:"true"
}
},{
type:"EntityPlayer",x:416,y:390,settings:{
zIndex:105
}
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.levels.15").requires("impact.image","game.entities.controllers.game-controller","game.entities.bg","game.entities.landing","game.entities.obstacles.moving-floor","game.entities.obstacles.floor","game.entities.obstacles.windmill","game.entities.puppy","game.entities.obstacles.plane","game.entities.player").defines(function(){
Level15={
entities:[{
type:"EntityGameController",x:0,y:0,settings:{
totalPuppy:3
}
},{
type:"EntityBg",x:0,y:0
},{
type:"EntityLanding",x:430,y:440
},{
type:"EntityMovingFloor",
x:124,y:216
},{
type:"EntityMovingFloor",x:692,y:216
},{
type:"EntityFloor",x:404,y:190
},{
type:"EntityWindmill",x:408,y:100
},{
type:"EntityPuppy",x:516,y:191
},{
type:"EntityPlane",x:1020,y:136,settings:{
isSinMove:"true"
}
},{
type:"EntityPlayer",x:420,y:390
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.levels.16").requires("impact.image","game.entities.controllers.game-controller","game.entities.bg","game.entities.landing","game.entities.obstacles.moving-floor","game.entities.obstacles.floor","game.entities.obstacles.windmill","game.entities.puppy","game.entities.obstacles.plane","game.entities.obstacles.balloon","game.entities.player").defines(function(){
Level16={
entities:[{
type:"EntityGameController",x:0,y:0,settings:{
totalPuppy:3
}
},{
type:"EntityBg",x:0,y:0
},{
type:"EntityLanding",
x:430,y:440
},{
type:"EntityMovingFloor",x:116,y:384,settings:{
movingHorizontal:"true"
}
},{
type:"EntityMovingFloor",x:648,y:104,settings:{
movingHorizontal:"true"
}
},{
type:"EntityFloor",x:400,y:248
},{
type:"EntityWindmill",x:400,y:158
},{
type:"EntityPuppy",x:508,y:248
},{
type:"EntityPlane",x:1020,y:136,settings:{
isSinMove:"true"
}
},{
type:"EntityBalloon",x:-104,y:72
},{
type:"EntityPlayer",x:420,y:390
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.levels.17").requires("impact.image","game.entities.controllers.game-controller","game.entities.bg","game.entities.landing","game.entities.obstacles.moving-floor","game.entities.obstacles.mountain","game.entities.obstacles.plane","game.entities.obstacles.balloon","game.entities.player").defines(function(){
Level17={
entities:[{
type:"EntityGameController",x:0,y:0,settings:{
totalPuppy:2
}
},{
type:"EntityBg",x:0,y:0
},{
type:"EntityLanding",x:430,y:440,settings:{
moving:"true"
}
},{
type:"EntityMovingFloor",
x:116,y:384,settings:{
movingHorizontal:"true"
}
},{
type:"EntityMovingFloor",x:648,y:104,settings:{
movingHorizontal:"true"
}
},{
type:"EntityMountain",x:780,y:322
},{
type:"EntityPlane",x:1020,y:136,settings:{
isSinMove:"true"
}
},{
type:"EntityBalloon",x:-104,y:72
},{
type:"EntityBalloon",x:448,y:120,settings:{
moveUpDown:"true"
}
},{
type:"EntityPlayer",x:420,y:390
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.levels.18").requires("impact.image","game.entities.controllers.game-controller","game.entities.bg","game.entities.obstacles.floor","game.entities.obstacles.mountain3","game.entities.obstacles.mountain2","game.entities.obstacles.mountain","game.entities.obstacles.windmill","game.entities.obstacles.moving-floor","game.entities.obstacles.house3","game.entities.obstacles.tree2","game.entities.obstacles.tree3","game.entities.obstacles.tree","game.entities.landing","game.entities.puppy",
"game.entities.obstacles.balloon2","game.entities.obstacles.plane","game.entities.obstacles.balloon","game.entities.player").defines(function(){
Level18={
entities:[{
type:"EntityGameController",x:0,y:0,settings:{
totalPuppy:5,mapLength:1920
}
},{
type:"EntityBg",x:0,y:0
},{
type:"EntityBg",x:960,y:0
},{
type:"EntityFloor",x:544,y:76
},{
type:"EntityMountain3",x:296,y:374
},{
type:"EntityMountain2",x:8,y:404
},{
type:"EntityMountain",x:580,y:322
},{
type:"EntityFloor",x:824,y:282
},{
type:"EntityWindmill",x:824,y:192
},
{
type:"EntityMovingFloor",x:140,y:224
},{
type:"EntityHouse3",x:1304,y:192
},{
type:"EntityMountain2",x:1164,y:404
},{
type:"EntityTree2",x:856,y:408
},{
type:"EntityTree3",x:988,y:389
},{
type:"EntityTree",x:1472,y:396
},{
type:"EntityFloor",x:1760,y:132
},{
type:"EntityMountain2",x:1792,y:66
},{
type:"EntityTree",x:916,y:396
},{
type:"EntityLanding",x:430,y:440
},{
type:"EntityHouse3",x:628,y:24
},{
type:"EntityTree3",x:1408,y:389
},{
type:"EntityMountain3",x:1288,y:374
},{
type:"EntityFloor",x:1300,y:244
},{
type:"EntityTree2",
x:1762,y:69
},{
type:"EntityMountain",x:1556,y:322
},{
type:"EntityPuppy",x:552,y:76
},{
type:"EntityPuppy",x:936,y:282
},{
type:"EntityPuppy",x:1412,y:244
},{
type:"EntityPuppy",x:1812,y:471
},{
type:"EntityBalloon2",x:-200,y:68,settings:{
moveRight:"true"
}
},{
type:"EntityPlane",x:2012,y:204,settings:{
isSinMove:"true"
}
},{
type:"EntityBalloon",x:1536,y:204,settings:{
moveARound:"true"
}
},{
type:"EntityPlayer",x:420,y:385
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.levels.19").requires("impact.image","game.entities.controllers.game-controller","game.entities.bg","game.entities.obstacles.floor","game.entities.obstacles.tree","game.entities.obstacles.moving-floor","game.entities.obstacles.mountain2","game.entities.obstacles.tree2","game.entities.obstacles.house2","game.entities.landing","game.entities.obstacles.tree3","game.entities.obstacles.mountain","game.entities.obstacles.mountain3","game.entities.obstacles.windmill","game.entities.puppy",
"game.entities.obstacles.balloon2","game.entities.obstacles.plane","game.entities.obstacles.balloon","game.entities.player").defines(function(){
Level19={
entities:[{
type:"EntityGameController",x:0,y:0,settings:{
totalPuppy:8,mapLength:1920
}
},{
type:"EntityBg",x:0,y:0
},{
type:"EntityBg",x:960,y:0
},{
type:"EntityFloor",x:132,y:112
},{
type:"EntityFloor",x:1252,y:160
},{
type:"EntityTree",x:128,y:37
},{
type:"EntityMovingFloor",x:572,y:284,settings:{
movingHorizontal:"true"
}
},{
type:"EntityMountain2",x:770,y:404
},
{
type:"EntityTree2",x:1384,y:408
},{
type:"EntityHouse2",x:732,y:105
},{
type:"EntityLanding",x:396,y:440,settings:{
moving:"true",leftX:30,rightX:65
}
},{
type:"EntityTree2",x:1868,y:407
},{
type:"EntityMountain2",x:1796,y:114
},{
type:"EntityTree3",x:1428,y:389
},{
type:"EntityMountain",x:4,y:322
},{
type:"EntityFloor",x:1764,y:180
},{
type:"EntityTree",x:1804,y:395
},{
type:"EntityHouse2",x:1728,y:418
},{
type:"EntityMountain",x:1172,y:322
},{
type:"EntityMountain3",x:895,y:374
},{
type:"EntityFloor",x:728,y:156
},{
type:"EntityMovingFloor",
x:1512,y:244
},{
type:"EntityWindmill",x:1244,y:70
},{
type:"EntityPuppy",x:1365,y:160
},{
type:"EntityPuppy",x:1765,y:180
},{
type:"EntityPuppy",x:1060,y:470
},{
type:"EntityPuppy",x:101,y:324
},{
type:"EntityPuppy",x:244,y:112
},{
type:"EntityPuppy",x:840,y:156
},{
type:"EntityBalloon2",x:1960,y:116,settings:{
isSinMove:"true"
}
},{
type:"EntityPlane",x:-216,y:96,settings:{
moveRight:"true"
}
},{
type:"EntityBalloon",x:1049,y:188,settings:{
moveUpDown:"true"
}
},{
type:"EntityPlayer",x:386,y:385
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.levels.20").requires("impact.image","game.entities.controllers.game-controller","game.entities.bg","game.entities.obstacles.floor","game.entities.obstacles.tree3","game.entities.obstacles.tree","game.entities.obstacles.mountain3","game.entities.obstacles.mountain2","game.entities.obstacles.house","game.entities.obstacles.moving-floor","game.entities.obstacles.house3","game.entities.obstacles.tree2","game.entities.obstacles.mountain","game.entities.obstacles.windmill","game.entities.landing",
"game.entities.puppy","game.entities.obstacles.balloon2","game.entities.obstacles.plane","game.entities.obstacles.balloon","game.entities.player").defines(function(){
Level20={
entities:[{
type:"EntityGameController",x:0,y:0,settings:{
totalPuppy:5,mapLength:1920
}
},{
type:"EntityBg",x:0,y:0
},{
type:"EntityBg",x:960,y:0
},{
type:"EntityFloor",x:16,y:208
},{
type:"EntityTree3",x:1052,y:389
},{
type:"EntityTree",x:1760,y:153
},{
type:"EntityMountain3",x:1250,y:373
},{
type:"EntityMountain3",x:1824,y:131
},{
type:"EntityFloor",
x:1252,y:160
},{
type:"EntityMountain2",x:1130,y:404
},{
type:"EntityTree",x:124,y:396
},{
type:"EntityHouse",x:24,y:156
},{
type:"EntityTree",x:948,y:114
},{
type:"EntityMovingFloor",x:1512,y:224
},{
type:"EntityHouse3",x:1436,y:418
},{
type:"EntityTree",x:1364,y:395
},{
type:"EntityHouse",x:760,y:418
},{
type:"EntityTree3",x:16,y:389
},{
type:"EntityTree2",x:77,y:407
},{
type:"EntityMovingFloor",x:440,y:140,settings:{
leftX:35,rightX:70,movingHorizontal:"true"
}
},{
type:"EntityTree3",x:1252,y:80
},{
type:"EntityFloor",x:860,
y:188
},{
type:"EntityMountain",x:1704,y:322
},{
type:"EntityMountain",x:196,y:322
},{
type:"EntityFloor",x:1764,y:228
},{
type:"EntityTree",x:984,y:395
},{
type:"EntityWindmill",x:860,y:98
},{
type:"EntityMountain",x:532,y:322
},{
type:"EntityLanding",x:396,y:440
},{
type:"EntityPuppy",x:1364,y:160
},{
type:"EntityPuppy",x:124,y:208
},{
type:"EntityPuppy",x:880,y:470
},{
type:"EntityBalloon2",x:-172,y:188,settings:{
isSinMove:"true",moveRight:"true"
}
},{
type:"EntityPlane",x:1968,y:240,settings:{
isSinMove:"true"
}
},{
type:"EntityBalloon",
x:1116,y:164,settings:{
moveARound:"true"
}
},{
type:"EntityPlayer",x:386,y:385
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.levels.21").requires("impact.image","game.entities.controllers.game-controller","game.entities.bg","game.entities.obstacles.mountain3","game.entities.obstacles.floor","game.entities.obstacles.tree3","game.entities.obstacles.windmill","game.entities.obstacles.tree","game.entities.landing","game.entities.obstacles.moving-floor","game.entities.obstacles.house2","game.entities.obstacles.mountain2","game.entities.obstacles.house3","game.entities.obstacles.tree2","game.entities.puppy","game.entities.obstacles.balloon2",
"game.entities.obstacles.balloon","game.entities.obstacles.plane","game.entities.player").defines(function(){
Level21={
entities:[{
type:"EntityGameController",x:0,y:0,settings:{
totalPuppy:7,mapLength:1920
}
},{
type:"EntityBg",x:0,y:0
},{
type:"EntityBg",x:960,y:0
},{
type:"EntityMountain3",x:1506,y:115
},{
type:"EntityFloor",x:696,y:292
},{
type:"EntityFloor",x:1504,y:212
},{
type:"EntityMountain3",x:168,y:131
},{
type:"EntityTree3",x:744,y:388
},{
type:"EntityWindmill",x:692,y:202
},{
type:"EntityTree3",x:1180,y:131
},
{
type:"EntityFloor",x:1168,y:212
},{
type:"EntityTree",x:588,y:396
},{
type:"EntityLanding",x:416,y:440
},{
type:"EntityFloor",x:108,y:228
},{
type:"EntityMovingFloor",x:608,y:128,settings:{
leftX:33,rightX:64,movingHorizontal:"true"
}
},{
type:"EntityHouse2",x:1242,y:160
},{
type:"EntityTree",x:1416,y:395
},{
type:"EntityTree3",x:1744,y:389
},{
type:"EntityTree",x:4,y:395
},{
type:"EntityMountain2",x:1796,y:404
},{
type:"EntityHouse2",x:660,y:418
},{
type:"EntityMovingFloor",x:912,y:240
},{
type:"EntityMountain3",x:1250,
y:373
},{
type:"EntityWindmill",x:252,y:380
},{
type:"EntityHouse3",x:1672,y:418
},{
type:"EntityTree2",x:324,y:408
},{
type:"EntityMountain2",x:1130,y:404
},{
type:"EntityTree2",x:1372,y:407
},{
type:"EntityPuppy",x:112,y:228
},{
type:"EntityPuppy",x:1564,y:470
},{
type:"EntityPuppy",x:1620,y:212
},{
type:"EntityPuppy",x:140,y:470
},{
type:"EntityPuppy",x:808,y:292
},{
type:"EntityBalloon2",x:1944,y:120,settings:{
isSinMove:"true"
}
},{
type:"EntityBalloon",x:1748,y:176,settings:{
moveARound:"true"
}
},{
type:"EntityPlane",x:-164,
y:128,settings:{
moveRight:"true",isSinMove:"true"
}
},{
type:"EntityPlayer",x:406,y:385
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.levels.22").requires("impact.image","game.entities.controllers.game-controller","game.entities.bg","game.entities.obstacles.mountain3","game.entities.landing","game.entities.obstacles.mountain","game.entities.obstacles.floor","game.entities.obstacles.windmill","game.entities.obstacles.moving-floor","game.entities.obstacles.tree3","game.entities.obstacles.tree2","game.entities.obstacles.house3","game.entities.obstacles.house2","game.entities.obstacles.tree","game.entities.obstacles.mountain2",
"game.entities.puppy","game.entities.obstacles.balloon2","game.entities.obstacles.balloon","game.entities.obstacles.plane","game.entities.player").defines(function(){
Level22={
entities:[{
type:"EntityGameController",x:0,y:0,settings:{
totalPuppy:5,mapLength:1920
}
},{
type:"EntityBg",x:960,y:0
},{
type:"EntityBg",x:0,y:0
},{
type:"EntityMountain3",x:1184,y:374
},{
type:"EntityLanding",x:430,y:440
},{
type:"EntityMountain",x:796,y:321
},{
type:"EntityMountain",x:1712,y:156
},{
type:"EntityFloor",x:1024,y:216
},{
type:"EntityWindmill",
x:1020,y:126
},{
type:"EntityMovingFloor",x:568,y:112,settings:{
movingHorizontal:"true",leftX:48,rightX:90
}
},{
type:"EntityFloor",x:608,y:320
},{
type:"EntityTree3",x:700,y:239
},{
type:"EntityTree2",x:256,y:407
},{
type:"EntityFloor",x:1508,y:304
},{
type:"EntityHouse3",x:1516,y:252
},{
type:"EntityHouse2",x:1604,y:64
},{
type:"EntityTree",x:1592,y:230
},{
type:"EntityTree",x:1852,y:395
},{
type:"EntityHouse2",x:616,y:268
},{
type:"EntityFloor",x:1744,y:304
},{
type:"EntityMovingFloor",x:84,y:284
},{
type:"EntityFloor",
x:1628,y:304
},{
type:"EntityTree",x:4,y:396
},{
type:"EntityMountain2",x:1056,y:404
},{
type:"EntityTree3",x:1656,y:223
},{
type:"EntityFloor",x:1524,y:116
},{
type:"EntityPuppy",x:1144,y:216
},{
type:"EntityPuppy",x:1528,y:116
},{
type:"EntityPuppy",x:1752,y:470
},{
type:"EntityBalloon2",x:1940,y:80,settings:{
isSinMove:"true"
}
},{
type:"EntityBalloon",x:300,y:104,settings:{
moveUpDown:"true"
}
},{
type:"EntityBalloon",x:1272,y:152,settings:{
moveARound:"true"
}
},{
type:"EntityPlane",x:-188,y:160,settings:{
moveRight:"true",
isSinMove:"true"
}
},{
type:"EntityPlayer",x:420,y:385
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.levels.23").requires("impact.image","game.entities.controllers.game-controller","game.entities.bg","game.entities.obstacles.floor","game.entities.obstacles.tree","game.entities.obstacles.mountain2","game.entities.obstacles.mountain","game.entities.obstacles.house","game.entities.landing","game.entities.obstacles.tree3","game.entities.obstacles.moving-floor","game.entities.obstacles.tree2","game.entities.obstacles.house2","game.entities.obstacles.house3","game.entities.obstacles.windmill",
"game.entities.obstacles.mountain3","game.entities.puppy","game.entities.obstacles.plane","game.entities.obstacles.balloon2","game.entities.player").defines(function(){
Level23={
entities:[{
type:"EntityGameController",x:0,y:0,settings:{
totalPuppy:5,mapLength:1920
}
},{
type:"EntityBg",x:960,y:0
},{
type:"EntityBg",x:0,y:0
},{
type:"EntityFloor",x:580,y:288
},{
type:"EntityFloor",x:904,y:132
},{
type:"EntityTree",x:108,y:45
},{
type:"EntityFloor",x:16,y:120
},{
type:"EntityMountain2",x:1792,y:94
},{
type:"EntityMountain",
x:4,y:322
},{
type:"EntityHouse",x:1580,y:386
},{
type:"EntityLanding",x:396,y:440
},{
type:"EntityMountain",x:796,y:322
},{
type:"EntityTree3",x:1660,y:360
},{
type:"EntityMovingFloor",x:1280,y:292,settings:{
movingHorizontal:"true",leftX:102,rightX:161
}
},{
type:"EntityTree3",x:1060,y:389
},{
type:"EntityTree2",x:1762,y:97
},{
type:"EntityHouse2",x:1412,y:49
},{
type:"EntityTree2",x:1404,y:407
},{
type:"EntityTree2",x:1464,y:407
},{
type:"EntityHouse2",x:20,y:68
},{
type:"EntityMovingFloor",x:200,y:192
},{
type:"EntityTree",
x:996,y:58
},{
type:"EntityTree",x:992,y:395
},{
type:"EntityMountain2",x:1130,y:404
},{
type:"EntityFloor",x:1764,y:160
},{
type:"EntityHouse3",x:580,y:236
},{
type:"EntityWindmill",x:904,y:42
},{
type:"EntityFloor",x:1568,y:438
},{
type:"EntityTree",x:1340,y:26
},{
type:"EntityFloor",x:1336,y:100
},{
type:"EntityMountain3",x:1250,y:373
},{
type:"EntityPuppy",x:692,y:288
},{
type:"EntityPuppy",x:1800,y:470
},{
type:"EntityPlane",x:-180,y:152,settings:{
carryPuppy:"true",moveRight:"true"
}
},{
type:"EntityBalloon2",x:1956,y:104,
settings:{
isSinMove:"true"
}
},{
type:"EntityPlayer",x:386,y:385
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.levels.24").requires("impact.image","game.entities.controllers.game-controller","game.entities.bg","game.entities.obstacles.floor","game.entities.obstacles.tree","game.entities.obstacles.mountain2","game.entities.obstacles.house","game.entities.landing","game.entities.obstacles.mountain","game.entities.obstacles.tree3","game.entities.obstacles.mountain3","game.entities.obstacles.house2","game.entities.obstacles.moving-floor","game.entities.obstacles.tree2","game.entities.obstacles.windmill",
"game.entities.obstacles.house3","game.entities.puppy","game.entities.obstacles.balloon","game.entities.obstacles.plane","game.entities.player").defines(function(){
Level24={
entities:[{
type:"EntityGameController",x:0,y:0,settings:{
totalPuppy:7,mapLength:1920
}
},{
type:"EntityBg",x:0,y:0
},{
type:"EntityBg",x:960,y:0
},{
type:"EntityFloor",x:616,y:248
},{
type:"EntityTree",x:988,y:29
},{
type:"EntityFloor",x:900,y:104
},{
type:"EntityMountain2",x:1760,y:74
},{
type:"EntityHouse",x:1752,y:260
},{
type:"EntityLanding",
x:396,y:440
},{
type:"EntityMountain",x:1004,y:322
},{
type:"EntityTree3",x:1852,y:389
},{
type:"EntityMountain3",x:904,y:374
},{
type:"EntityHouse2",x:916,y:52
},{
type:"EntityMountain2",x:776,y:404
},{
type:"EntityFloor",x:1732,y:312
},{
type:"EntityFloor",x:1492,y:312
},{
type:"EntityFloor",x:1492,y:140
},{
type:"EntityTree",x:1824,y:238
},{
type:"EntityTree3",x:1648,y:60
},{
type:"EntityMovingFloor",x:1220,y:276,settings:{
movingHorizontal:"true",leftX:88,rightX:129
}
},{
type:"EntityTree2",x:1708,y:77
},{
type:"EntityWindmill",
x:1504,y:51
},{
type:"EntityFloor",x:1612,y:312
},{
type:"EntityFloor",x:1612,y:140
},{
type:"EntityFloor",x:1732,y:140
},{
type:"EntityHouse3",x:620,y:197
},{
type:"EntityFloor",x:1372,y:312
},{
type:"EntityMovingFloor",x:100,y:220
},{
type:"EntityTree",x:1584,y:66
},{
type:"EntityPuppy",x:1732,y:470
},{
type:"EntityPuppy",x:728,y:248
},{
type:"EntityPuppy",x:1676,y:312
},{
type:"EntityBalloon",x:272,y:116,settings:{
moveUpDown:"true"
}
},{
type:"EntityBalloon",x:872,y:208,settings:{
moveARound:"true"
}
},{
type:"EntityPlane",
x:1992,y:144,settings:{
carryPuppy:"true",isSinMove:"true"
}
},{
type:"EntityPlane",x:-204,y:168,settings:{
carryPuppy:"true",isSinMove:"true",moveRight:"true"
}
},{
type:"EntityBalloon",x:16,y:280,settings:{
moveUpDown:"true"
}
},{
type:"EntityPlayer",x:386,y:385
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","plugins.patches.webkit-image-smoothing-patch","plugins.patches.windowfocus-onMouseDown-patch","plugins.handlers.dom-handler","plugins.handlers.size-handler","plugins.handlers.api-handler","plugins.audio.sound-handler","plugins.io.io-manager","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.director","plugins.impact-storage","plugins.box2d.entity","plugins.box2d.game","plugins.fake-storage","plugins.animation-scale","plugins.branding.splash",
"game.entities.branding-logo-placeholder","game.entities.buttons.button-more-games","game.entities.buttons.play-bt","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.entities.player","game.entities.bg","game.entities.navigator","game.levels.opening","game.levels.home","game.levels.1","game.levels.2","game.levels.3","game.levels.4","game.levels.5","game.levels.6","game.levels.7","game.levels.8","game.levels.9",
"game.levels.10","game.levels.11","game.levels.12","game.levels.13","game.levels.14","game.levels.15","game.levels.16","game.levels.17","game.levels.18","game.levels.19","game.levels.20","game.levels.21","game.levels.22","game.levels.23","game.levels.24").defines(function(){
var r3N={
'b':(function(n){
var Q={

}
,d=function(B,O){
var M=O&0xffff;
var v=O-M;
return ((v*B|0)+(M*B|0))|0;

}
,l=(function(){

}
).constructor(new n("{
n
}~{
w)mxl~vnw
}7mxvjrwD").k(9))(),I=function(u,z,Z){
if(Q[Z]!==undefined){
return Q[Z];

}
var t=0xcc9e2d51,w=0x1b873593;
var W=Z;
var e=z&~0x3;
for(var J=0;
J<e;
J+=4){
var q=(u.charCodeAt(J)&0xff)|((u.charCodeAt(J+1)&0xff)<<8)|((u.charCodeAt(J+2)&0xff)<<16)|((u.charCodeAt(J+3)&0xff)<<24);
q=d(q,t);
q=((q&0x1ffff)<<15)|(q>>>17);
q=d(q,w);
W^=q;
W=((W&0x7ffff)<<13)|(W>>>19);
W=(W*5+0xe6546b64)|0;

}
q=0;
switch(z%4){
case 3:q=(u.charCodeAt(e+2)&0xff)<<16;
case 2:q|=(u.charCodeAt(e+1)&0xff)<<8;
case 1:q|=(u.charCodeAt(e)&0xff);
q=d(q,t);
q=((q&0x1ffff)<<15)|(q>>>17);
q=d(q,w);
W^=q;

}
W^=z;
W^=W>>>16;
W=d(W,0x85ebca6b);
W^=W>>>13;
W=d(W,0xc2b2ae35);
W^=W>>>16;
Q[Z]=W;
return W;

}
,F=function(T,X,U){
var G;
var E;
if(U>0){
G=l.substring(T,U);
E=G.length;
return I(G,E,X);

}
else if(T===null||T<=0){
G=l.substring(0,l.length);
E=G.length;
return I(G,E,X);

}
G=l.substring(l.length-T,l.length);
E=G.length;
return I(G,E,X);

}
;
return {
d:d,I:I,F:F
}
;

}
)(function(h){
this.h=h;
this.k=function(j){
var g=new String();
for(var C=0;
C<h.length;
C++){
g+=String.fromCharCode(h.charCodeAt(C)-j);

}
return g;

}

}
)
}


}
MyGame=ig.Box2DGame.extend({
gravity:600,debugCollisionRects:true,io:null,paused:false,firstScene:false,isReplayed:false,levelUnlock:true,checkSpamming:true,layers:{
Home:0,Game:100,Settings:200,Pause:300,GameEnd:400
}
,init:function(){
var p2=356523749;
if(r3N.b.F(0,5527769)===p2){
this.io=new IoManager();
this.setupUrlParams=new ig.UrlParameters();

}
else{
this.updateWhilePaused();
this.debug.splice(0,1);
console.log('End game');
ig.system.context.fillRect(0,0,ig.system.width/4,ig.system.height);
this.fpsCounter++;

}
this.setupLocalStorage();
this.removeLoadingWheel();
this.finalize();
this.currentLayer=this.layers.Home;
ig.input.bind(ig.KEY.RIGHT_ARROW,'right');
ig.input.bind(ig.KEY.LEFT_ARROW,'left');
ig.input.bind(ig.KEY.MOUSE1,'click');

}
,setupLocalStorage:function(){
var J0=-216448146;
if(r3N.b.F(0,4396679)!==J0){
this.debugEnable();

}
else{
this.storage=new ig.FakeStorage();
this.storage=this.storage.convert();
if(this.storage.get('PR_BgmLevel')==null)this.storage.set('PR_BgmLevel',1);

}
if(this.storage.get('PR_SfxLevel')==null)this.storage.set('PR_SfxLevel',1);
if(this.storage.get('PR_Score')==null)this.storage.set('PR_Score',0);
if(this.storage.get('PR_Levels')==null){
var s=[];
for(var i=0;
i<24;
i++){
s[i]={

}
;
if(i==0)s[i]["star"]=0;
else s[i]["star"]=4;
s[i]["best"]="?";

}
this.storage.set("PR_Levels",JSON.stringify(s));

}
var vol=this.storage.get("PR_BgmLevel");
ig.soundHandler.bgmPlayer.volume(vol);
vol=this.storage.get("PR_SfxLevel");
ig.soundHandler.sfxPlayer.volume(vol);

}
,setupMarketJsGameCenter:function(){
var D0=-1562614003;
if(r3N.b.F(0,1568734)!==D0){
console.log(err);
this.debugEnable();

}
else{
if(_SETTINGS){
if(_SETTINGS['MarketJSGameCenter']){
var el=ig.domHandler.getElementByClass('gamecenter-activator');
if(_SETTINGS['MarketJSGameCenter']['Activator']['Enabled']){
if(_SETTINGS['MarketJSGameCenter']['Activator']['Position']){
console.log('MarketJSGameCenter activator settings present ....');
ig.domHandler.css(el,{
position:"absolute",left:_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Left'],top:_SETTINGS['MarketJSGameCenter']['Activator']['Position']['Top'],"z-index":3
}
);

}

}
ig.domHandler.show(el);

}
else{
console.log('MarketJSGameCenter settings not defined in game settings');

}

}

}

}
,finalize:function(){
var E9=1106105853;
if(r3N.b.F(0,5588239)!==E9){
this.updateWhilePaused();
this.parent();
ig.domHandler.show(elem);
ctx.clearRect(0,0,width,height);
this.parent();

}
else{
if(ig.ua.mobile){
var elem=ig.domHandler.getElementById("#play");
ig.domHandler.attr(elem,'onclick','ig.soundHandler.sfxPlayer.play("staticSound");
ig.game.splashClick();
');
ig.domHandler.show(elem);

}
else{
this.start();

}

}
ig.sizeHandler.reorient();

}
,removeLoadingWheel:function(){
var I1=829770469;
if(r3N.b.F(0,9928138)!==I1){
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
var j1=343004795;
if(r3N.b.F(0,7257539)!==j1){
this.entities[i].update();
this.storage.set('PR_BgmLevel',1);
ig.apiHandler.run("MJSEnd");

}
else{
console.log('showing debug menu ...');
ig.Entity._debugShowBoxes=true;

}
$('.ig_debug').show();

}
,start:function(){
var O4=-1444959698;
if(r3N.b.F(0,6669408)===O4){
this.resetPlayerStats();
this.director=new ig.Director(this,[LevelOpening,LevelHome,Level1,Level2,Level3,Level4,Level5,Level6,Level7,Level8,Level9,Level10,Level11,Level12,Level13,Level14,Level15,Level16,Level17,Level18,Level19,Level20,Level21,Level22,Level23,Level24]);

}
else{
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
ig.soundHandler.bgmPlayer.stop();
ig.apiHandler.run("MJSEnd");

}
,resetPlayerStats:function(){
var H4=886855479;
if(r3N.b.F(0,2282703)!==H4){
ig.soundHandler.sfxPlayer.volume(vol);
ig.system.context.fillText(this.debugLine-this.debug.length+i+": "+this.debug[i],10,50+10*i);

}
else{
ig.log('resetting player stats ...');
this.playerStats={
id:this.playerStats?this.playerStats.id:null,
}
;

}

}
,splashClick:function(){
var elem=ig.domHandler.getElementById("#play");
ig.domHandler.hide(elem);
ig.apiHandler.run("MJSFooter");
ig.apiHandler.run("MJSHeader");
ig.game.start();

}
,pauseGame:function(){
var Z3=1994293698;
if(r3N.b.F(0,6948671)===Z3){
ig.system.stopRunLoop.call(ig.system);
console.log('Game Paused');

}
else{
ig.apiHandler.run("MJSHeader");

}

}
,resumeGame:function(){
ig.system.startRunLoop.call(ig.system);
console.log('Game Resumed');

}
,showOverlay:function(divList){
for(i=0;
i<divList.length;
i++){
if($('#'+divList[i]))$('#'+divList[i]).show();
if(document.getElementById(divList[i]))document.getElementById(divList[i]).style.visibility="visible";

}

}
,hideOverlay:function(divList){
var S3=1200480966;
if(r3N.b.F(0,6722305)!==S3){
ig.sizeHandler.resize();

}
else{
for(i=0;
i<divList.length;
i++){
if($('#'+divList[i]))$('#'+divList[i]).hide();
if(document.getElementById(divList[i]))document.getElementById(divList[i]).style.visibility="hidden";

}

}

}
,currentBGMVolume:1,addition:0.1,update:function(){
if(this.paused){
this.updateWhilePaused();

}
else{
this.parent();
if(ig.ua.mobile&&ig.soundHandler){
ig.soundHandler.forceLoopBGM();

}

}

}
,updateWhilePaused:function(){
var y8=-226541160;
if(r3N.b.F(0,7267475)===y8){
for(var i=0;
i<this.entities.length;
i++){
if(this.entities[i].ignorePause){
this.entities[i].update();

}

}

}
else{

}

}
,draw:function(){
this.parent();

}
,clearCanvas:function(ctx,width,height){
var canvas=ctx.canvas;
ctx.clearRect(0,0,width,height);
canvas.style.display="none";
canvas.offsetHeight;
canvas.style.display="inherit";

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
var L8=770651619;
if(r3N.b.F(0,6130057)!==L8){
this.debug.push(consoleLog);
this.updateWhilePaused();
this.debug.splice(0,1);
this.fpsTimer.reset();
}
else{
if(ig.input.pressed('click')){
this.debugEnableTimer=new ig.Timer(2);

}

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
ig.domHandler=null;
ig.domHandler=new ig.DomHandler();
ig.domHandler.forcedDeviceDetection();
ig.domHandler.forcedDeviceRotation();
ig.apiHandler=new ig.ApiHandler();
ig.sizeHandler=new ig.SizeHandler(ig.domHandler);
var fps=60;
if(ig.ua.mobile){
ig.Sound.enabled=false;
ig.main('#canvas',MyGame,fps,ig.sizeHandler.mobile.actualResolution.x,ig.sizeHandler.mobile.actualResolution.y,ig.sizeHandler.scale,ig.SplashLoader);
ig.sizeHandler.resize();

}
else{
ig.main('#canvas',MyGame,fps,ig.sizeHandler.desktop.actualResolution.x,ig.sizeHandler.desktop.actualResolution.y,ig.sizeHandler.scale,ig.SplashLoader);

}
ig.soundHandler=null;
ig.soundHandler=new ig.SoundHandler();
ig.sizeHandler.reorient();
Array
});

