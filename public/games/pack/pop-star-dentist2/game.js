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
MarketJSGameCenter:{
Activator:{
Enabled:!1,Position:{
Top:"8em",Left:"0.5em"
}
},API:{
Enabled:!1,Log:{
Events:{
InitializeGame:!0,EndGame:!0,Level:{
Begin:!0,End:!0,Win:!0,Lose:!0,Draw:!0
}
}
}
}
},API:{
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
Enabled:!1,
Duration:5,Width:320,Height:50,Rotation:{
Enabled:!1,Weight:{
MobileAdInGameHeader:40,MobileAdInGameHeader2:40,MobileAdInGameHeader3:20
}
}
},Footer:{
Enabled:!1,Duration:5,Width:320,Height:50,Rotation:{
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
},
Logo:{
Enabled:!0,Link:"http://google.com",LinkEnabled:!0,Width:166,Height:61
}
},Branding:{
Splash:{
Enabled:!1
},Logo:{
Enabled:!1,Link:"http://google.com",LinkEnabled:!1,Width:280,Height:34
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
function d(b,t,s){
if(s===c&&1===b.nodeType)if(s="data-"+t.replace(sc,"-$1").toLowerCase(),s=b.getAttribute(s),"string"==typeof s){
try{
s="true"===s?!0:"false"===s?!1:"null"===s?null:+s+""===s?+s:tc.test(s)?g.parseJSON(s):s
}catch(d){

}g.data(b,t,s)
}else s=c;
return s
}function e(b){
for(var c in b)if(!("data"===c&&g.isEmptyObject(b[c]))&&"toJSON"!==c)return!1;
return!0
}function f(){
return!1
}function j(){
return!0
}function n(b){
return!b||!b.parentNode||11===b.parentNode.nodeType
}function p(b,
c){
do b=b[c];
while(b&&1!==b.nodeType);
return b
}function m(b,c,s){
c=c||0;
if(g.isFunction(c))return g.grep(b,function(b,y){
return!!c.call(b,y,b)===s
});
if(c.nodeType)return g.grep(b,function(b){
return b===c===s
});
if("string"==typeof c){
var d=g.grep(b,function(b){
return 1===b.nodeType
});
if(uc.test(c))return g.filter(c,d,!s);
c=g.filter(c,d)
}return g.grep(b,function(b){
return 0<=g.inArray(b,c)===s
})
}function q(b){
var c=wb.split("|");
b=b.createDocumentFragment();
if(b.createElement)for(;
c.length;
)b.createElement(c.pop());

return b
}function u(b,c){
if(1===c.nodeType&&g.hasData(b)){
var s,d,Y;
d=g._data(b);
var e=g._data(c,d),x=d.events;
if(x)for(s in delete e.handle,e.events={

},x){
d=0;
for(Y=x[s].length;
d<Y;
d++)g.event.add(c,s,x[s][d])
}e.data&&(e.data=g.extend({

},e.data))
}
}function l(b,c){
var s;
1===c.nodeType&&(c.clearAttributes&&c.clearAttributes(),c.mergeAttributes&&c.mergeAttributes(b),s=c.nodeName.toLowerCase(),"object"===s?(c.parentNode&&(c.outerHTML=b.outerHTML),g.support.html5Clone&&b.innerHTML&&!g.trim(c.innerHTML)&&
(c.innerHTML=b.innerHTML)):"input"===s&&xb.test(b.type)?(c.defaultChecked=c.checked=b.checked,c.value!==b.value&&(c.value=b.value)):"option"===s?c.selected=b.defaultSelected:"input"===s||"textarea"===s?c.defaultValue=b.defaultValue:"script"===s&&c.text!==b.text&&(c.text=b.text),c.removeAttribute(g.expando))
}function r(b){
return"undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName("*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll("*"):[]
}function v(b){
xb.test(b.type)&&(b.defaultChecked=
b.checked)
}function E(b,c){
if(c in b)return c;
for(var s=c.charAt(0).toUpperCase()+c.slice(1),d=c,g=yb.length;
g--;
)if(c=yb[g]+s,c in b)return c;
return d
}function I(b,c){
return b=c||b,"none"===g.css(b,"display")||!g.contains(b.ownerDocument,b)
}function C(b,c){
for(var s,d,Y=[],e=0,x=b.length;
e<x;
e++)s=b[e],s.style&&(Y[e]=g._data(s,"olddisplay"),c?(!Y[e]&&"none"===s.style.display&&(s.style.display=""),""===s.style.display&&I(s)&&(Y[e]=g._data(s,"olddisplay",O(s.nodeName)))):(d=P(s,"display"),!Y[e]&&"none"!==
d&&g._data(s,"olddisplay",d)));
for(e=0;
e<x;
e++)if(s=b[e],s.style&&(!c||"none"===s.style.display||""===s.style.display))s.style.display=c?Y[e]||"":"none";
return b
}function B(b,c,s){
return(b=vc.exec(c))?Math.max(0,b[1]-(s||0))+(b[2]||"px"):c
}function Xa(b,c,s,d){
c=s===(d?"border":"content")?4:"width"===c?1:0;
for(var e=0;
4>c;
c+=2)"margin"===s&&(e+=g.css(b,s+ea[c],!0)),d?("content"===s&&(e-=parseFloat(P(b,"padding"+ea[c]))||0),"margin"!==s&&(e-=parseFloat(P(b,"border"+ea[c]+"Width"))||0)):(e+=parseFloat(P(b,
"padding"+ea[c]))||0,"padding"!==s&&(e+=parseFloat(P(b,"border"+ea[c]+"Width"))||0));
return e
}function F(b,c,s){
var d="width"===c?b.offsetWidth:b.offsetHeight,e=!0,f=g.support.boxSizing&&"border-box"===g.css(b,"boxSizing");
if(0>=d||null==d){
d=P(b,c);
if(0>d||null==d)d=b.style[c];
if(ya.test(d))return d;
e=f&&(g.support.boxSizingReliable||d===b.style[c]);
d=parseFloat(d)||0
}return d+Xa(b,c,s||(f?"border":"content"),e)+"px"
}function O(b){
if(Ya[b])return Ya[b];
var c=g("<"+b+">").appendTo(A.body),s=c.css("display");

c.remove();
if("none"===s||""===s){
la=A.body.appendChild(la||g.extend(A.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!ma||!la.createElement)ma=(la.contentWindow||la.contentDocument).document,ma.write("<!doctype html><html><body>"),ma.close();
c=ma.body.appendChild(ma.createElement(b));
s=P(c,"display");
A.body.removeChild(la)
}return Ya[b]=s,s
}function L(b,c,s,d){
var e;
if(g.isArray(c))g.each(c,function(c,t){
s||wc.test(b)?d(b,t):L(b+"["+("object"==typeof t?c:"")+"]",t,s,d)
});
else if(!s&&
"object"===g.type(c))for(e in c)L(b+"["+e+"]",c[e],s,d);
else d(b,c)
}function za(b){
return function(c,s){
"string"!=typeof c&&(s=c,c="*");
var d,e,f=c.toLowerCase().split(fa),x=0,l=f.length;
if(g.isFunction(s))for(;
x<l;
x++)d=f[x],(e=/^\+/.test(d))&&(d=d.substr(1)||"*"),d=b[d]=b[d]||[],d[e?"unshift":"push"](s)
}
}function na(b,t,s,d,g,e){
g=g||t.dataTypes[0];
e=e||{

};
e[g]=!0;
var x;
g=b[g];
for(var f=0,l=g?g.length:0,j=b===Za;
f<l&&(j||!x);
f++)x=g[f](t,s,d),"string"==typeof x&&(!j||e[x]?x=c:(t.dataTypes.unshift(x),
x=na(b,t,s,d,x,e)));
return(j||!x)&&!e["*"]&&(x=na(b,t,s,d,"*",e)),x
}function sa(b,t){
var d,z,e=g.ajaxSettings.flatOptions||{

};
for(d in t)t[d]!==c&&((e[d]?b:z||(z={

}))[d]=t[d]);
z&&g.extend(!0,b,z)
}function zb(){
try{
return new b.XMLHttpRequest
}catch(y){

}
}function Ab(){
return setTimeout(function(){
Aa=c
},0),Aa=g.now()
}function Bb(b,c,d){
var z,e=0,f=Ba.length,x=g.Deferred().always(function(){
delete l.elem
}),l=function(){
for(var c=Aa||Ab(),c=Math.max(0,j.startTime+j.duration-c),t=1-(c/j.duration||0),d=
0,s=j.tweens.length;
d<s;
d++)j.tweens[d].run(t);
return x.notifyWith(b,[j,t,c]),1>t&&s?c:(x.resolveWith(b,[j]),!1)
},j=x.promise({
elem:b,props:g.extend({

},c),opts:g.extend(!0,{
specialEasing:{

}
},d),originalProperties:c,originalOptions:d,startTime:Aa||Ab(),duration:d.duration,tweens:[],createTween:function(c,t){
var d=g.Tween(b,j.opts,c,t,j.opts.specialEasing[c]||j.opts.easing);
return j.tweens.push(d),d
},stop:function(c){
for(var t=0,d=c?j.tweens.length:0;
t<d;
t++)j.tweens[t].run(1);
return c?x.resolveWith(b,
[j,c]):x.rejectWith(b,[j,c]),this
}
});
c=j.props;
d=j.opts.specialEasing;
var m,r,q,n;
for(z in c)if(m=g.camelCase(z),r=d[m],q=c[z],g.isArray(q)&&(r=q[1],q=c[z]=q[0]),z!==m&&(c[m]=q,delete c[z]),(n=g.cssHooks[m])&&"expand"in n)for(z in q=n.expand(q),delete c[m],q)z in c||(c[z]=q[z],d[z]=r);
else d[m]=r;
for(;
e<f;
e++)if(z=Ba[e].call(j,b,c,j.opts))return z;
var p=j;
g.each(c,function(b,y){
for(var c=(ta[b]||[]).concat(ta["*"]),t=0,d=c.length;
t<d&&!c[t].call(p,b,y);
t++);

});
return g.isFunction(j.opts.start)&&j.opts.start.call(b,
j),g.fx.timer(g.extend(l,{
anim:j,queue:j.opts.queue,elem:b
})),j.progress(j.opts.progress).done(j.opts.done,j.opts.complete).fail(j.opts.fail).always(j.opts.always)
}function R(b,c,d,g,e){
return new R.prototype.init(b,c,d,g,e)
}function Ca(b,c){
var d,g={
height:b
},e=0;
for(c=c?1:0;
4>e;
e+=2-c)d=ea[e],g["margin"+d]=g["padding"+d]=b;
return c&&(g.opacity=g.width=b),g
}function Cb(b){
return g.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var Db,Da,A=b.document,yc=b.location,zc=b.navigator,Ac=
b.jQuery,Bc=b.$,Eb=Array.prototype.push,aa=Array.prototype.slice,Fb=Array.prototype.indexOf,Cc=Object.prototype.toString,$a=Object.prototype.hasOwnProperty,ab=String.prototype.trim,g=function(b,c){
return new g.fn.init(b,c,Db)
},Ea=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Dc=/\S/,fa=/\s+/,Ec=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Fc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Gb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Gc=/^[\],:{

}\s]*$/,Hc=/(?:^|:|,)(?:\s*\[)+/g,Ic=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,Jc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,
Kc=/^-ms-/,Lc=/-([\da-z])/gi,Mc=function(b,c){
return(c+"").toUpperCase()
},Fa=function(){
A.addEventListener?(A.removeEventListener("DOMContentLoaded",Fa,!1),g.ready()):"complete"===A.readyState&&(A.detachEvent("onreadystatechange",Fa),g.ready())
},Hb={

};
g.fn=g.prototype={
constructor:g,init:function(b,t,d){
var z,e;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&">"===b.charAt(b.length-1)&&3<=b.length?z=[null,b,null]:z=Fc.exec(b);

if(z&&(z[1]||!t)){
if(z[1])return t=t instanceof g?t[0]:t,e=t&&t.nodeType?t.ownerDocument||t:A,b=g.parseHTML(z[1],e,!0),Gb.test(z[1])&&g.isPlainObject(t)&&this.attr.call(b,t,!0),g.merge(this,b);
if((t=A.getElementById(z[2]))&&t.parentNode){
if(t.id!==z[2])return d.find(b);
this.length=1;
this[0]=t
}return this.context=A,this.selector=b,this
}return!t||t.jquery?(t||d).find(b):this.constructor(t).find(b)
}return g.isFunction(b)?d.ready(b):(b.selector!==c&&(this.selector=b.selector,this.context=b.context),g.makeArray(b,
this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return aa.call(this)
},get:function(b){
return null==b?this.toArray():0>b?this[this.length+b]:this[b]
},pushStack:function(b,c,d){
b=g.merge(this.constructor(),b);
return b.prevObject=this,b.context=this.context,"find"===c?b.selector=this.selector+(this.selector?" ":"")+d:c&&(b.selector=this.selector+"."+c+"("+d+")"),b
},each:function(b,c){
return g.each(this,b,c)
},ready:function(b){
return g.ready.promise().done(b),
this
},eq:function(b){
return b=+b,-1===b?this.slice(b):this.slice(b,b+1)
},first:function(){
return this.eq(0)
},last:function(){
return this.eq(-1)
},slice:function(){
return this.pushStack(aa.apply(this,arguments),"slice",aa.call(arguments).join(","))
},map:function(b){
return this.pushStack(g.map(this,function(c,d){
return b.call(c,d,c)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Eb,sort:[].sort,splice:[].splice
};
g.fn.init.prototype=g.fn;
g.extend=g.fn.extend=function(){
var b,
t,d,z,e,f,x=arguments[0]||{

},l=1,j=arguments.length,m=!1;
"boolean"==typeof x&&(m=x,x=arguments[1]||{

},l=2);
"object"!=typeof x&&!g.isFunction(x)&&(x={

});
for(j===l&&(x=this,--l);
l<j;
l++)if(null!=(b=arguments[l]))for(t in b)d=x[t],z=b[t],x!==z&&(m&&z&&(g.isPlainObject(z)||(e=g.isArray(z)))?(e?(e=!1,f=d&&g.isArray(d)?d:[]):f=d&&g.isPlainObject(d)?d:{

},x[t]=g.extend(m,f,z)):z!==c&&(x[t]=z));
return x
};
g.extend({
noConflict:function(y){
return b.$===g&&(b.$=Bc),y&&b.jQuery===g&&(b.jQuery=Ac),g
},isReady:!1,
readyWait:1,holdReady:function(b){
b?g.readyWait++:g.ready(!0)
},ready:function(b){
if(!(!0===b?--g.readyWait:g.isReady)){
if(!A.body)return setTimeout(g.ready,1);
g.isReady=!0;
!0!==b&&0<--g.readyWait||(Da.resolveWith(A,[g]),g.fn.trigger&&g(A).trigger("ready").off("ready"))
}
},isFunction:function(b){
return"function"===g.type(b)
},isArray:Array.isArray||function(b){
return"array"===g.type(b)
},isWindow:function(b){
return null!=b&&b==b.window
},isNumeric:function(b){
return!isNaN(parseFloat(b))&&isFinite(b)
},
type:function(b){
return null==b?String(b):Hb[Cc.call(b)]||"object"
},isPlainObject:function(b){
if(!b||"object"!==g.type(b)||b.nodeType||g.isWindow(b))return!1;
try{
if(b.constructor&&!$a.call(b,"constructor")&&!$a.call(b.constructor.prototype,"isPrototypeOf"))return!1
}catch(t){
return!1
}for(var d in b);
return d===c||$a.call(b,d)
},isEmptyObject:function(b){
for(var c in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,c,d){
var z;
return!b||"string"!=typeof b?null:("boolean"==
typeof c&&(d=c,c=0),c=c||A,(z=Gb.exec(b))?[c.createElement(z[1])]:(z=g.buildFragment([b],c,d?null:[]),g.merge([],(z.cacheable?g.clone(z.fragment):z.fragment).childNodes)))
},parseJSON:function(y){
if(!y||"string"!=typeof y)return null;
y=g.trim(y);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(y);
if(Gc.test(y.replace(Ic,"@").replace(Jc,"]").replace(Hc,"")))return(new Function("return "+y))();
g.error("Invalid JSON: "+y)
},parseXML:function(y){
var t,d;
if(!y||"string"!=typeof y)return null;
try{
b.DOMParser?
(d=new DOMParser,t=d.parseFromString(y,"text/xml")):(t=new ActiveXObject("Microsoft.XMLDOM"),t.async="false",t.loadXML(y))
}catch(z){
t=c
}return(!t||!t.documentElement||t.getElementsByTagName("parsererror").length)&&g.error("Invalid XML: "+y),t
},noop:function(){

},globalEval:function(y){
y&&Dc.test(y)&&(b.execScript||function(y){
b.eval.call(b,y)
})(y)
},camelCase:function(b){
return b.replace(Kc,"ms-").replace(Lc,Mc)
},nodeName:function(b,c){
return b.nodeName&&b.nodeName.toLowerCase()===c.toLowerCase()
},
each:function(b,t,d){
var z,e=0,f=b.length,x=f===c||g.isFunction(b);
if(d)if(x)for(z in b){
if(!1===t.apply(b[z],d))break
}else for(;
e<f&&!1!==t.apply(b[e++],d);
);
else if(x)for(z in b){
if(!1===t.call(b[z],z,b[z]))break
}else for(;
e<f&&!1!==t.call(b[e],e,b[e++]);
);
return b
},trim:ab&&!ab.call("\ufeff\u00a0")?function(b){
return null==b?"":ab.call(b)
}:function(b){
return null==b?"":(b+"").replace(Ec,"")
},makeArray:function(b,c){
var d,z=c||[];
return null!=b&&(d=g.type(b),null==b.length||"string"===d||"function"===
d||"regexp"===d||g.isWindow(b)?Eb.call(z,b):g.merge(z,b)),z
},inArray:function(b,c,d){
var g;
if(c){
if(Fb)return Fb.call(c,b,d);
g=c.length;
for(d=d?0>d?Math.max(0,g+d):d:0;
d<g;
d++)if(d in c&&c[d]===b)return d
}return-1
},merge:function(b,t){
var d=t.length,g=b.length,e=0;
if("number"==typeof d)for(;
e<d;
e++)b[g++]=t[e];
else for(;
t[e]!==c;
)b[g++]=t[e++];
return b.length=g,b
},grep:function(b,c,d){
var g,e=[],f=0,x=b.length;
for(d=!!d;
f<x;
f++)g=!!c(b[f],f),d!==g&&e.push(b[f]);
return e
},map:function(b,t,d){
var z,
e,f=[],x=0,l=b.length;
if(b instanceof g||l!==c&&"number"==typeof l&&(0<l&&b[0]&&b[l-1]||0===l||g.isArray(b)))for(;
x<l;
x++)z=t(b[x],x,d),null!=z&&(f[f.length]=z);
else for(e in b)z=t(b[e],e,d),null!=z&&(f[f.length]=z);
return f.concat.apply([],f)
},guid:1,proxy:function(b,t){
var d,z,e;
return"string"==typeof t&&(d=b[t],t=b,b=d),g.isFunction(b)?(z=aa.call(arguments,2),e=function(){
return b.apply(t,z.concat(aa.call(arguments)))
},e.guid=b.guid=b.guid||g.guid++,e):c
},access:function(b,t,d,z,e,f,x){
var l,j=
null==d,m=0,r=b.length;
if(d&&"object"==typeof d){
for(m in d)g.access(b,t,m,d[m],1,f,z);
e=1
}else if(z!==c){
l=x===c&&g.isFunction(z);
j&&(l?(l=t,t=function(b,c,y){
return l.call(g(b),y)
}):(t.call(b,z),t=null));
if(t)for(;
m<r;
m++)t(b[m],d,l?z.call(b[m],m,t(b[m],d)):z,x);
e=1
}return e?b:j?t.call(b):r?t(b[0],d):f
},now:function(){
return(new Date).getTime()
}
});
g.ready.promise=function(c){
if(!Da)if(Da=g.Deferred(),"complete"===A.readyState)setTimeout(g.ready,1);
else if(A.addEventListener)A.addEventListener("DOMContentLoaded",
Fa,!1),b.addEventListener("load",g.ready,!1);
else{
A.attachEvent("onreadystatechange",Fa);
b.attachEvent("onload",g.ready);
var t=!1;
try{
t=null==b.frameElement&&A.documentElement
}catch(d){

}t&&t.doScroll&&function Y(){
if(!g.isReady){
try{
t.doScroll("left")
}catch(b){
return setTimeout(Y,50)
}g.ready()
}
}()
}return Da.promise(c)
};
g.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,c){
Hb["[object "+c+"]"]=c.toLowerCase()
});
Db=g(A);
var Ib={

};
g.Callbacks=function(b){
var t;
if("string"==
typeof b){
if(!(t=Ib[b])){
t=b;
var d=Ib[t]={

};
t=(g.each(t.split(fa),function(b,c){
d[c]=!0
}),d)
}
}else t=g.extend({

},b);
b=t;
var z,e,f,x,l,j,m=[],r=!b.once&&[],q=function(c){
z=b.memory&&c;
e=!0;
j=x||0;
x=0;
l=m.length;
for(f=!0;
m&&j<l;
j++)if(!1===m[j].apply(c[0],c[1])&&b.stopOnFalse){
z=!1;
break
}f=!1;
m&&(r?r.length&&q(r.shift()):z?m=[]:n.disable())
},n={
add:function(){
if(m){
var c=m.length;
(function xc(c){
g.each(c,function(c,t){
var d=g.type(t);
"function"===d&&(!b.unique||!n.has(t))?m.push(t):t&&t.length&&"string"!==
d&&xc(t)
})
})(arguments);
f?l=m.length:z&&(x=c,q(z))
}return this
},remove:function(){
return m&&g.each(arguments,function(b,c){
for(var y;
-1<(y=g.inArray(c,m,y));
)m.splice(y,1),f&&(y<=l&&l--,y<=j&&j--)
}),this
},has:function(b){
return-1<g.inArray(b,m)
},empty:function(){
return m=[],this
},disable:function(){
return m=r=z=c,this
},disabled:function(){
return!m
},lock:function(){
return r=c,z||n.disable(),this
},locked:function(){
return!r
},fireWith:function(b,c){
return c=c||[],c=[b,c.slice?c.slice():c],m&&(!e||r)&&
(f?r.push(c):q(c)),this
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
var c=[["resolve","done",g.Callbacks("once memory"),"resolved"],["reject","fail",g.Callbacks("once memory"),"rejected"],["notify","progress",g.Callbacks("memory")]],d="pending",z={
state:function(){
return d
},always:function(){
return e.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return g.Deferred(function(y){
g.each(c,function(c,
t){
var d=t[0],s=b[c];
e[t[1]](g.isFunction(s)?function(){
var b=s.apply(this,arguments);
b&&g.isFunction(b.promise)?b.promise().done(y.resolve).fail(y.reject).progress(y.notify):y[d+"With"](this===e?y:this,[b])
}:y[d])
});
b=null
}).promise()
},promise:function(b){
return null!=b?g.extend(b,z):z
}
},e={

};
return z.pipe=z.then,g.each(c,function(b,y){
var g=y[2],f=y[3];
z[y[1]]=g.add;
f&&g.add(function(){
d=f
},c[b^1][2].disable,c[2][2].lock);
e[y[0]]=g.fire;
e[y[0]+"With"]=g.fireWith
}),z.promise(e),b&&b.call(e,e),e
},
when:function(b){
var c=0,d=aa.call(arguments),e=d.length,f=1!==e||b&&g.isFunction(b.promise)?e:0,l=1===f?b:g.Deferred(),x=function(b,c,y){
return function(t){
c[b]=this;
y[b]=1<arguments.length?aa.call(arguments):t;
y===j?l.notifyWith(c,y):--f||l.resolveWith(c,y)
}
},j,m,r;
if(1<e){
j=Array(e);
m=Array(e);
for(r=Array(e);
c<e;
c++)d[c]&&g.isFunction(d[c].promise)?d[c].promise().done(x(c,r,d)).fail(l.reject).progress(x(c,m,j)):--f
}return f||l.resolveWith(r,d),l.promise()
}
});
var Nc=g,bb,M,Ga,ga,Ha,Ia,S,ha,Ja,cb,
ua,Jb,J=A.createElement("div");
J.setAttribute("className","t");
J.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";
Ga=J.getElementsByTagName("*");
ga=J.getElementsByTagName("a")[0];
ga.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Ga||!Ga.length)bb={

};
else{
Ha=A.createElement("select");
Ia=Ha.appendChild(A.createElement("option"));
S=J.getElementsByTagName("input")[0];
M={
leadingWhitespace:3===J.firstChild.nodeType,tbody:!J.getElementsByTagName("tbody").length,htmlSerialize:!!J.getElementsByTagName("link").length,
style:/top/.test(ga.getAttribute("style")),hrefNormalized:"/a"===ga.getAttribute("href"),opacity:/^0.5/.test(ga.style.opacity),cssFloat:!!ga.style.cssFloat,checkOn:"on"===S.value,optSelected:Ia.selected,getSetAttribute:"t"!==J.className,enctype:!!A.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==A.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===A.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
S.checked=!0;
M.noCloneChecked=S.cloneNode(!0).checked;
Ha.disabled=!0;
M.optDisabled=!Ia.disabled;
try{
delete J.test
}catch(Pd){
M.deleteExpando=!1
}!J.addEventListener&&J.attachEvent&&J.fireEvent&&(J.attachEvent("onclick",Jb=function(){
M.noCloneEvent=!1
}),J.cloneNode(!0).fireEvent("onclick"),J.detachEvent("onclick",Jb));
S=A.createElement("input");
S.value="t";
S.setAttribute("type","radio");
M.radioValue="t"===S.value;
S.setAttribute("checked",
"checked");
S.setAttribute("name","t");
J.appendChild(S);
ha=A.createDocumentFragment();
ha.appendChild(J.lastChild);
M.checkClone=ha.cloneNode(!0).cloneNode(!0).lastChild.checked;
M.appendChecked=S.checked;
ha.removeChild(S);
ha.appendChild(J);
if(J.attachEvent)for(cb in{
submit:!0,change:!0,focusin:!0
})Ja="on"+cb,(ua=Ja in J)||(J.setAttribute(Ja,"return;
"),ua="function"==typeof J[Ja]),M[cb+"Bubbles"]=ua;
bb=(g(function(){
var c,t,d,g,e=A.getElementsByTagName("body")[0];
e&&(c=A.createElement("div"),c.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",e.insertBefore(c,e.firstChild),t=A.createElement("div"),c.appendChild(t),t.innerHTML="<table><tr><td></td><td>t</td></tr></table>",d=t.getElementsByTagName("td"),d[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",ua=0===d[0].offsetHeight,d[0].style.display="",d[1].style.display="none",M.reliableHiddenOffsets=ua&&0===d[0].offsetHeight,t.innerHTML="",t.style.cssText="box-sizing:border-box;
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
M.boxSizing=4===t.offsetWidth,M.doesNotIncludeMarginInBodyOffset=1!==e.offsetTop,b.getComputedStyle&&(M.pixelPosition="1%"!==(b.getComputedStyle(t,null)||{

}).top,M.boxSizingReliable="4px"===(b.getComputedStyle(t,null)||{
width:"4px"
}).width,g=A.createElement("div"),g.style.cssText=t.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",g.style.marginRight=g.style.width="0",t.style.width="1px",t.appendChild(g),M.reliableMarginRight=!parseFloat((b.getComputedStyle(g,null)||{

}).marginRight)),
"undefined"!=typeof t.style.zoom&&(t.innerHTML="",t.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",M.inlineBlockNeedsLayout=3===t.offsetWidth,t.style.display="block",t.style.overflow="visible",t.innerHTML="<div></div>",t.firstChild.style.width="5px",M.shrinkWrapBlocks=3!==t.offsetWidth,c.style.zoom=1),e.removeChild(c))
}),ha.removeChild(J),Ga=ga=Ha=Ia=S=ha=J=null,M)
}Nc.support=bb;
var tc=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,sc=/([A-Z])/g;

g.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(g.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(b){
return b=b.nodeType?g.cache[b[g.expando]]:b[g.expando],!!b&&!e(b)
},data:function(b,t,d,e){
if(g.acceptData(b)){
var f,l,x=g.expando,j="string"==typeof t,m=b.nodeType,r=m?g.cache:b,q=m?b[x]:b[x]&&x;
if(q&&r[q]&&(e||r[q].data)||!(j&&d===c)){
q||(m?b[x]=q=g.deletedIds.pop()||g.guid++:q=x);
r[q]||(r[q]={

},
m||(r[q].toJSON=g.noop));
if("object"==typeof t||"function"==typeof t)e?r[q]=g.extend(r[q],t):r[q].data=g.extend(r[q].data,t);
return f=r[q],e||(f.data||(f.data={

}),f=f.data),d!==c&&(f[g.camelCase(t)]=d),j?(l=f[t],null==l&&(l=f[g.camelCase(t)])):l=f,l
}
}
},removeData:function(b,c,d){
if(g.acceptData(b)){
var z,f,l,x=b.nodeType,j=x?g.cache:b,m=x?b[g.expando]:g.expando;
if(j[m]){
if(c&&(z=d?j[m]:j[m].data)){
g.isArray(c)||(c in z?c=[c]:(c=g.camelCase(c),c in z?c=[c]:c=c.split(" ")));
f=0;
for(l=c.length;
f<l;
f++)delete z[c[f]];

if(!(d?e:g.isEmptyObject)(z))return
}if(d||!(delete j[m].data,!e(j[m])))x?g.cleanData([b],!0):g.support.deleteExpando||j!=j.window?delete j[m]:j[m]=null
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
var s,e,f,l,x,j=this[0],m=0,r=null;
if(b===c){
if(this.length&&(r=g.data(j),1===j.nodeType&&!g._data(j,"parsedAttrs"))){
f=j.attributes;
for(x=f.length;
m<
x;
m++)l=f[m].name,l.indexOf("data-")||(l=g.camelCase(l.substring(5)),d(j,l,r[l]));
g._data(j,"parsedAttrs",!0)
}return r
}return"object"==typeof b?this.each(function(){
g.data(this,b)
}):(s=b.split(".",2),s[1]=s[1]?"."+s[1]:"",e=s[1]+"!",g.access(this,function(t){
if(t===c)return r=this.triggerHandler("getData"+e,[s[0]]),r===c&&j&&(r=g.data(j,b),r=d(j,b,r)),r===c&&s[1]?this.data(s[0]):r;
s[1]=t;
this.each(function(){
var c=g(this);
c.triggerHandler("setData"+e,s);
g.data(this,b,t);
c.triggerHandler("changeData"+
e,s)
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
var e;
if(b)return c=(c||"fx")+"queue",e=g._data(b,c),d&&(!e||g.isArray(d)?e=g._data(b,c,g.makeArray(d)):e.push(d)),e||[]
},dequeue:function(b,c){
c=c||"fx";
var d=g.queue(b,c),e=d.length,f=d.shift(),l=g._queueHooks(b,c),x=function(){
g.dequeue(b,c)
};
"inprogress"===f&&(f=d.shift(),e--);
f&&("fx"===c&&d.unshift("inprogress"),delete l.stop,f.call(b,x,l));

!e&&l&&l.empty.fire()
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
var s=2;
return"string"!=typeof b&&(d=b,b="fx",s--),arguments.length<s?g.queue(this[0],b):d===c?this:this.each(function(){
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
var s,e=1,f=g.Deferred(),l=this,x=this.length,j=function(){
--e||f.resolveWith(l,[l])
};
"string"!=typeof b&&(d=b,b=c);
for(b=b||"fx";
x--;
)(s=g._data(l[x],b+"queueHooks"))&&s.empty&&(e++,s.empty.add(j));
return j(),f.promise(d)
}
});
var ba,Kb,Lb,Mb=/[\t\r\n]/g,Oc=/\r/g,Pc=/^(?:button|input)$/i,
Qc=/^(?:button|input|object|select|textarea)$/i,Rc=/^a(?:rea|)$/i,Nb=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Ob=g.support.getSetAttribute;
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
var c,d,e,f,l,x,j;
if(g.isFunction(b))return this.each(function(c){
g(this).addClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b){
c=b.split(fa);
d=0;
for(e=this.length;
d<e;
d++)if(f=this[d],1===f.nodeType)if(!f.className&&1===c.length)f.className=b;
else{
l=" "+f.className+" ";
x=0;
for(j=c.length;
x<j;
x++)0>l.indexOf(" "+c[x]+" ")&&(l+=c[x]+" ");
f.className=g.trim(l)
}
}return this
},removeClass:function(b){
var d,
s,e,f,l,x,j;
if(g.isFunction(b))return this.each(function(c){
g(this).removeClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b||b===c){
d=(b||"").split(fa);
x=0;
for(j=this.length;
x<j;
x++)if(e=this[x],1===e.nodeType&&e.className){
s=(" "+e.className+" ").replace(Mb," ");
f=0;
for(l=d.length;
f<l;
f++)for(;
0<=s.indexOf(" "+d[f]+" ");
)s=s.replace(" "+d[f]+" "," ");
e.className=b?g.trim(s):""
}
}return this
},toggleClass:function(b,c){
var d=typeof b,e="boolean"==typeof c;
return g.isFunction(b)?this.each(function(d){
g(this).toggleClass(b.call(this,
d,this.className,c),c)
}):this.each(function(){
if("string"===d)for(var f,l=0,x=g(this),j=c,m=b.split(fa);
f=m[l++];
)j=e?j:!x.hasClass(f),x[j?"addClass":"removeClass"](f);
else if("undefined"===d||"boolean"===d)this.className&&g._data(this,"__className__",this.className),this.className=this.className||!1===b?"":g._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var c=0,d=this.length;
c<d;
c++)if(1===this[c].nodeType&&0<=(" "+this[c].className+" ").replace(Mb," ").indexOf(b))return!0;

return!1
},val:function(b){
var d,s,e,f=this[0];
if(arguments.length)return e=g.isFunction(b),this.each(function(s){
var f,l=g(this);
if(1===this.nodeType&&(e?f=b.call(this,s,l.val()):f=b,null==f?f="":"number"==typeof f?f+="":g.isArray(f)&&(f=g.map(f,function(b){
return null==b?"":b+""
})),d=g.valHooks[this.type]||g.valHooks[this.nodeName.toLowerCase()],!d||!("set"in d)||d.set(this,f,"value")===c))this.value=f
});
if(f)return d=g.valHooks[f.type]||g.valHooks[f.nodeName.toLowerCase()],d&&"get"in d&&(s=d.get(f,
"value"))!==c?s:(s=f.value,"string"==typeof s?s.replace(Oc,""):null==s?"":s)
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
var c,d,e=b.selectedIndex,f=[],l=b.options,x="select-one"===b.type;
if(0>e)return null;
b=x?e:0;
for(d=x?e+1:l.length;
b<d;
b++)if(c=l[b],c.selected&&(g.support.optDisabled?!c.disabled:null===c.getAttribute("disabled"))&&(!c.parentNode.disabled||!g.nodeName(c.parentNode,"optgroup"))){
c=g(c).val();

if(x)return c;
f.push(c)
}return x&&!f.length&&l.length?g(l[e]).val():f
},set:function(b,c){
var d=g.makeArray(c);
return g(b).find("option").each(function(){
this.selected=0<=g.inArray(g(this).val(),d)
}),d.length||(b.selectedIndex=-1),d
}
}
},attrFn:{

},attr:function(b,d,s,e){
var f,l,x=b.nodeType;
if(b&&!(3===x||8===x||2===x)){
if(e&&g.isFunction(g.fn[d]))return g(b)[d](s);
if("undefined"==typeof b.getAttribute)return g.prop(b,d,s);
(e=1!==x||!g.isXMLDoc(b))&&(d=d.toLowerCase(),l=g.attrHooks[d]||(Nb.test(d)?Kb:
ba));
if(s!==c){
if(null===s){
g.removeAttr(b,d);
return
}return l&&"set"in l&&e&&(f=l.set(b,s,d))!==c?f:(b.setAttribute(d,s+""),s)
}return l&&"get"in l&&e&&null!==(f=l.get(b,d))?f:(f=b.getAttribute(d),null===f?c:f)
}
},removeAttr:function(b,c){
var d,e,f,l,x=0;
if(c&&1===b.nodeType)for(e=c.split(fa);
x<e.length;
x++)(f=e[x])&&(d=g.propFix[f]||f,l=Nb.test(f),l||g.attr(b,f,""),b.removeAttribute(Ob?f:d),l&&d in b&&(b[d]=!1))
},attrHooks:{
type:{
set:function(b,c){
if(Pc.test(b.nodeName)&&b.parentNode)g.error("type property can't be changed");

else if(!g.support.radioValue&&"radio"===c&&g.nodeName(b,"input")){
var d=b.value;
return b.setAttribute("type",c),d&&(b.value=d),c
}
}
},value:{
get:function(b,c){
return ba&&g.nodeName(b,"button")?ba.get(b,c):c in b?b.value:null
},set:function(b,c,d){
if(ba&&g.nodeName(b,"button"))return ba.set(b,c,d);
b.value=c
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",
usemap:"useMap",frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,d,s){
var e,f,l,x=b.nodeType;
if(b&&!(3===x||8===x||2===x))return l=1!==x||!g.isXMLDoc(b),l&&(d=g.propFix[d]||d,f=g.propHooks[d]),s!==c?f&&"set"in f&&(e=f.set(b,s,d))!==c?e:b[d]=s:f&&"get"in f&&null!==(e=f.get(b,d))?e:b[d]
},propHooks:{
tabIndex:{
get:function(b){
var d=b.getAttributeNode("tabindex");
return d&&d.specified?parseInt(d.value,10):Qc.test(b.nodeName)||Rc.test(b.nodeName)&&b.href?0:c
}
}
}
});
Kb={
get:function(b,
d){
var s,e=g.prop(b,d);
return!0===e||"boolean"!=typeof e&&(s=b.getAttributeNode(d))&&!1!==s.nodeValue?d.toLowerCase():c
},set:function(b,c,d){
var e;
return!1===c?g.removeAttr(b,d):(e=g.propFix[d]||d,e in b&&(b[e]=!0),b.setAttribute(d,d.toLowerCase())),d
}
};
Ob||(Lb={
name:!0,id:!0,coords:!0
},ba=g.valHooks.button={
get:function(b,d){
var g;
return g=b.getAttributeNode(d),g&&(Lb[d]?""!==g.value:g.specified)?g.value:c
},set:function(b,c,d){
var g=b.getAttributeNode(d);
return g||(g=A.createAttribute(d),b.setAttributeNode(g)),
g.value=c+""
}
},g.each(["width","height"],function(b,c){
g.attrHooks[c]=g.extend(g.attrHooks[c],{
set:function(b,y){
if(""===y)return b.setAttribute(c,"auto"),y
}
})
}),g.attrHooks.contenteditable={
get:ba.get,set:function(b,c,d){
""===c&&(c="false");
ba.set(b,c,d)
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
var db=/^(?:textarea|input|select)$/i,Pb=/^([^\.]*|)(?:\.(.+)|)$/,Sc=/(?:^|\s)hover(\.\S+|)\b/,Tc=/^key/,Uc=/^(?:mouse|contextmenu)|click/,Qb=/^(?:focusinfocus|focusoutblur)$/,Rb=function(b){
return g.event.special.hover?b:b.replace(Sc,"mouseenter$1 mouseleave$1")
};
g.event={
add:function(b,d,s,e,f){
var l,x,j,m,r,q,n,p,v;
if(!(3===b.nodeType||8===b.nodeType||!d||!s||!(l=g._data(b)))){
s.handler&&(n=s,s=n.handler,f=n.selector);

s.guid||(s.guid=g.guid++);
(j=l.events)||(l.events=j={

});
(x=l.handle)||(l.handle=x=function(b){
return"undefined"!=typeof g&&(!b||g.event.triggered!==b.type)?g.event.dispatch.apply(x.elem,arguments):c
},x.elem=b);
d=g.trim(Rb(d)).split(" ");
for(l=0;
l<d.length;
l++){
m=Pb.exec(d[l])||[];
r=m[1];
q=(m[2]||"").split(".").sort();
v=g.event.special[r]||{

};
r=(f?v.delegateType:v.bindType)||r;
v=g.event.special[r]||{

};
m=g.extend({
type:r,origType:m[1],data:e,handler:s,guid:s.guid,selector:f,needsContext:f&&g.expr.match.needsContext.test(f),
namespace:q.join(".")
},n);
p=j[r];
if(!p&&(p=j[r]=[],p.delegateCount=0,!v.setup||!1===v.setup.call(b,e,q,x)))b.addEventListener?b.addEventListener(r,x,!1):b.attachEvent&&b.attachEvent("on"+r,x);
v.add&&(v.add.call(b,m),m.handler.guid||(m.handler.guid=s.guid));
f?p.splice(p.delegateCount++,0,m):p.push(m);
g.event.global[r]=!0
}b=null
}
},global:{

},remove:function(b,c,d,e,f){
var l,x,j,m,r,q,n,p,v,u,E=g.hasData(b)&&g._data(b);
if(E&&(n=E.events)){
c=g.trim(Rb(c||"")).split(" ");
for(l=0;
l<c.length;
l++)if(x=Pb.exec(c[l])||
[],j=m=x[1],x=x[2],j){
p=g.event.special[j]||{

};
j=(e?p.delegateType:p.bindType)||j;
v=n[j]||[];
r=v.length;
x=x?RegExp("(^|\\.)"+x.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(q=0;
q<v.length;
q++)u=v[q],(f||m===u.origType)&&(!d||d.guid===u.guid)&&(!x||x.test(u.namespace))&&(!e||e===u.selector||"**"===e&&u.selector)&&(v.splice(q--,1),u.selector&&v.delegateCount--,p.remove&&p.remove.call(b,u));
0===v.length&&r!==v.length&&((!p.teardown||!1===p.teardown.call(b,x,E.handle))&&g.removeEvent(b,
j,E.handle),delete n[j])
}else for(j in n)g.event.remove(b,j+c[l],d,e,!0);
g.isEmptyObject(n)&&(delete E.handle,g.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(d,t,s,e){
if(!s||3!==s.nodeType&&8!==s.nodeType){
var f,l,x,j,m,r,q,n=d.type||d;
j=[];
if(!Qb.test(n+g.event.triggered)&&(0<=n.indexOf("!")&&(n=n.slice(0,-1),f=!0),0<=n.indexOf(".")&&(j=n.split("."),n=j.shift(),j.sort()),s&&!g.event.customEvent[n]||g.event.global[n]))if(d="object"==typeof d?d[g.expando]?
d:new g.Event(n,d):new g.Event(n),d.type=n,d.isTrigger=!0,d.exclusive=f,d.namespace=j.join("."),d.namespace_re=d.namespace?RegExp("(^|\\.)"+j.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,j=0>n.indexOf(":")?"on"+n:"",s){
if(d.result=c,d.target||(d.target=s),t=null!=t?g.makeArray(t):[],t.unshift(d),m=g.event.special[n]||{

},!(m.trigger&&!1===m.trigger.apply(s,t))){
q=[[s,m.bindType||n]];
if(!e&&!m.noBubble&&!g.isWindow(s)){
l=m.delegateType||n;
f=Qb.test(l+n)?s:s.parentNode;
for(x=s;
f;
f=f.parentNode)q.push([f,l]),
x=f;
x===(s.ownerDocument||A)&&q.push([x.defaultView||x.parentWindow||b,l])
}for(l=0;
l<q.length&&!d.isPropagationStopped();
l++)f=q[l][0],d.type=q[l][1],(r=(g._data(f,"events")||{

})[d.type]&&g._data(f,"handle"))&&r.apply(f,t),(r=j&&f[j])&&g.acceptData(f)&&r.apply&&!1===r.apply(f,t)&&d.preventDefault();
return d.type=n,!e&&!d.isDefaultPrevented()&&(!m._default||!1===m._default.apply(s.ownerDocument,t))&&("click"!==n||!g.nodeName(s,"a"))&&g.acceptData(s)&&j&&s[n]&&("focus"!==n&&"blur"!==n||0!==d.target.offsetWidth)&&
!g.isWindow(s)&&(x=s[j],x&&(s[j]=null),g.event.triggered=n,s[n](),g.event.triggered=c,x&&(s[j]=x)),d.result
}
}else for(l in s=g.cache,s)s[l].events&&s[l].events[n]&&g.event.trigger(d,t,s[l].handle.elem,!0)
}
},dispatch:function(d){
d=g.event.fix(d||b.event);
var t,s,e,f,l,j,m=(g._data(this,"events")||{

})[d.type]||[],r=m.delegateCount,q=aa.call(arguments),n=!d.exclusive&&!d.namespace,p=g.event.special[d.type]||{

},v=[];
q[0]=d;
d.delegateTarget=this;
if(!(p.preDispatch&&!1===p.preDispatch.call(this,d))){
if(r&&
(!d.button||"click"!==d.type))for(s=d.target;
s!=this;
s=s.parentNode||this)if(!0!==s.disabled||"click"!==d.type){
f={

};
l=[];
for(t=0;
t<r;
t++)e=m[t],j=e.selector,f[j]===c&&(f[j]=e.needsContext?0<=g(j,this).index(s):g.find(j,this,null,[s]).length),f[j]&&l.push(e);
l.length&&v.push({
elem:s,matches:l
})
}m.length>r&&v.push({
elem:this,matches:m.slice(r)
});
for(t=0;
t<v.length&&!d.isPropagationStopped();
t++){
f=v[t];
d.currentTarget=f.elem;
for(s=0;
s<f.matches.length&&!d.isImmediatePropagationStopped();
s++)if(e=f.matches[s],
n||!d.namespace&&!e.namespace||d.namespace_re&&d.namespace_re.test(e.namespace))d.data=e.data,d.handleObj=e,e=((g.event.special[e.origType]||{

}).handle||e.handler).apply(f.elem,q),e!==c&&(d.result=e,!1===e&&(d.preventDefault(),d.stopPropagation()))
}return p.postDispatch&&p.postDispatch.call(this,d),d.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,c){
return null==b.which&&(b.which=null!=c.charCode?c.charCode:c.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,d){
var g,e,f,l=d.button,j=d.fromElement;
return null==b.pageX&&null!=d.clientX&&(g=b.target.ownerDocument||A,e=g.documentElement,f=g.body,b.pageX=d.clientX+(e&&e.scrollLeft||f&&f.scrollLeft||0)-(e&&e.clientLeft||
f&&f.clientLeft||0),b.pageY=d.clientY+(e&&e.scrollTop||f&&f.scrollTop||0)-(e&&e.clientTop||f&&f.clientTop||0)),!b.relatedTarget&&j&&(b.relatedTarget=j===b.target?d.toElement:j),!b.which&&l!==c&&(b.which=l&1?1:l&2?3:l&4?2:0),b
}
},fix:function(b){
if(b[g.expando])return b;
var c,d,e=b,f=g.event.fixHooks[b.type]||{

},l=f.props?this.props.concat(f.props):this.props;
b=g.Event(e);
for(c=l.length;
c;
)d=l[--c],b[d]=e[d];
return b.target||(b.target=e.srcElement||A),3===b.target.nodeType&&(b.target=b.target.parentNode),
b.metaKey=!!b.metaKey,f.filter?f.filter(b,e):b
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
},simulate:function(b,c,d,e){
b=g.extend(new g.Event,d,{
type:b,isSimulated:!0,originalEvent:{

}
});
e?g.event.trigger(b,null,c):g.event.dispatch.call(c,b);
b.isDefaultPrevented()&&d.preventDefault()
}
};
g.event.handle=
g.event.dispatch;
g.removeEvent=A.removeEventListener?function(b,c,d){
b.removeEventListener&&b.removeEventListener(c,d,!1)
}:function(b,c,d){
c="on"+c;
b.detachEvent&&("undefined"==typeof b[c]&&(b[c]=null),b.detachEvent(c,d))
};
g.Event=function(b,c){
if(this instanceof g.Event)b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?j:f):this.type=b,c&&g.extend(this,c),this.timeStamp=b&&b.timeStamp||g.now(),
this[g.expando]=!0;
else return new g.Event(b,c)
};
g.Event.prototype={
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
},isDefaultPrevented:f,isPropagationStopped:f,isImmediatePropagationStopped:f
};

g.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(b,c){
g.event.special[b]={
delegateType:c,bindType:c,handle:function(b){
var d,y=b.relatedTarget,e=b.handleObj;
if(!y||y!==this&&!g.contains(this,y))b.type=e.origType,d=e.handler.apply(this,arguments),b.type=c;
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
if(db.test(this.nodeName)){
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
db.test(b.nodeName)&&!g._data(b,"_change_attached")&&(g.event.add(b,"change._change",function(b){
this.parentNode&&!b.isSimulated&&!b.isTrigger&&
g.event.simulate("change",this.parentNode,b,!0)
}),g._data(b,"_change_attached",!0))
})
},handle:function(b){
var c=b.target;
if(this!==c||b.isSimulated||b.isTrigger||"radio"!==c.type&&"checkbox"!==c.type)return b.handleObj.handler.apply(this,arguments)
},teardown:function(){
return g.event.remove(this,"._change"),!db.test(this.nodeName)
}
});
g.support.focusinBubbles||g.each({
focus:"focusin",blur:"focusout"
},function(b,c){
var d=0,e=function(b){
g.event.simulate(c,b.target,g.event.fix(b),!0)
};
g.event.special[c]=
{
setup:function(){
0===d++&&A.addEventListener(b,e,!0)
},teardown:function(){
0===--d&&A.removeEventListener(b,e,!0)
}
}
});
g.fn.extend({
on:function(b,d,e,l,j){
var m,x;
if("object"==typeof b){
"string"!=typeof d&&(e=e||d,d=c);
for(x in b)this.on(x,d,e,b[x],j);
return this
}null==e&&null==l?(l=d,e=d=c):null==l&&("string"==typeof d?(l=e,e=c):(l=e,e=d,d=c));
if(!1===l)l=f;
else if(!l)return this;
return 1===j&&(m=l,l=function(b){
return g().off(b),m.apply(this,arguments)
},l.guid=m.guid||(m.guid=g.guid++)),this.each(function(){
g.event.add(this,
b,l,e,d)
})
},one:function(b,c,d,g){
return this.on(b,c,d,g,1)
},off:function(b,d,e){
var l,j;
if(b&&b.preventDefault&&b.handleObj)return l=b.handleObj,g(b.delegateTarget).off(l.namespace?l.origType+"."+l.namespace:l.origType,l.selector,l.handler),this;
if("object"==typeof b){
for(j in b)this.off(j,d,b[j]);
return this
}if(!1===d||"function"==typeof d)e=d,d=c;
return!1===e&&(e=f),this.each(function(){
g.event.remove(this,b,e,d)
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
},delegate:function(b,c,d,g){
return this.on(c,b,d,g)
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
b.guid||g.guid++,e=0,f=function(d){
var s=(g._data(this,"lastToggle"+b.guid)||0)%e;
return g._data(this,"lastToggle"+b.guid,s+1),d.preventDefault(),c[s].apply(this,arguments)||!1
};
for(f.guid=d;
e<c.length;
)c[e++].guid=d;
return this.click(f)
},hover:function(b,c){
return this.mouseenter(b).mouseleave(c||b)
}
});
g.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),
function(b,c){
g.fn[c]=function(b,d){
return null==d&&(d=b,b=null),0<arguments.length?this.on(c,null,b,d):this.trigger(c)
};
Tc.test(c)&&(g.event.fixHooks[c]=g.event.keyHooks);
Uc.test(c)&&(g.event.fixHooks[c]=g.event.mouseHooks)
});
var Vc=b,D=function(b,c,d,g){
d=d||[];
c=c||W;
var e,f,l,j,m=c.nodeType;
if(!b||"string"!=typeof b)return d;
if(1!==m&&9!==m)return[];
l=Ka(c);
if(!l&&!g&&(e=Wc.exec(b)))if(j=e[1])if(9===m){
f=c.getElementById(j);
if(!f||!f.parentNode)return d;
if(f.id===j)return d.push(f),d
}else{
if(c.ownerDocument&&
(f=c.ownerDocument.getElementById(j))&&Sb(c,f)&&f.id===j)return d.push(f),d
}else{
if(e[2])return oa.apply(d,pa.call(c.getElementsByTagName(b),0)),d;
if((j=e[3])&&Tb&&c.getElementsByClassName)return oa.apply(d,pa.call(c.getElementsByClassName(j),0)),d
}return eb(b.replace(La,"$1"),c,d,g,l)
},va=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===b
}
},Ub=function(b){
return function(c){
var d=c.nodeName.toLowerCase();
return("input"===d||"button"===d)&&c.type===b
}
},ia=function(b){
return X(function(c){
return c=
+c,X(function(d,g){
for(var e,f=b([],d.length,c),l=f.length;
l--;
)d[e=f[l]]&&(d[e]=!(g[e]=d[e]))
})
})
},Ma=function(b,c,d){
if(b===c)return d;
for(b=b.nextSibling;
b;
){
if(b===c)return-1;
b=b.nextSibling
}return 1
},Oa=function(b,c){
var d,g,e,f,l,j,m;
if(l=Vb[G][b])return c?0:l.slice(0);
l=b;
j=[];
for(m=K.preFilter;
l;
){
if(!d||(g=Xc.exec(l)))g&&(l=l.slice(g[0].length)),j.push(e=[]);
d=!1;
if(g=Yc.exec(l))e.push(d=new Wb(g.shift())),l=l.slice(d.length),d.type=g[0].replace(La," ");
for(f in K.filter)(g=Na[f].exec(l))&&
(!m[f]||(g=m[f](g,W,!0)))&&(e.push(d=new Wb(g.shift())),l=l.slice(d.length),d.type=f,d.matches=g);
if(!d)break
}return c?l.length:l?D.error(b):Vb(b,j).slice(0)
},gb=function(b,c,d){
var g=c.dir,e=d&&"parentNode"===c.dir,f=Zc++;
return c.first?function(c,d,t){
for(;
c=c[g];
)if(e||1===c.nodeType)return b(c,d,t)
}:function(c,d,t){
if(t)for(;
c=c[g];
){
if((e||1===c.nodeType)&&b(c,d,t))return c
}else for(var l,s=wa+" "+f+" ",j=s+fb;
c=c[g];
)if(e||1===c.nodeType){
if((l=c[G])===j)return c.sizset;
if("string"==typeof l&&
0===l.indexOf(s)){
if(c.sizset)return c
}else{
c[G]=j;
if(b(c,d,t))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},hb=function(b){
return 1<b.length?function(c,d,g){
for(var e=b.length;
e--;
)if(!b[e](c,d,g))return!1;
return!0
}:b[0]
},Pa=function(b,c,d,g,e){
for(var f,l=[],j=0,m=b.length,r=null!=c;
j<m;
j++)if(f=b[j])if(!d||d(f,g,e))l.push(f),r&&c.push(j);
return l
},ib=function(b,c,d,g,e,f){
return g&&!g[G]&&(g=ib(g)),e&&!e[G]&&(e=ib(e,f)),X(function(f,l,j,m){
if(!f||!e){
var r,q,n=[],p=[],v=l.length;
if(!(q=f)){
q=c||"*";
var N=
j.nodeType?[j]:j,u=[];
r=0;
for(var E=N.length;
r<E;
r++)D(q,N[r],u,f);
q=u
}N=b&&(f||!c)?Pa(q,n,b,j,m):q;
u=d?e||(f?b:v||g)?[]:l:N;
d&&d(N,u,j,m);
if(g){
q=Pa(u,p);
g(q,[],j,m);
for(j=q.length;
j--;
)if(r=q[j])u[p[j]]=!(N[p[j]]=r)
}if(f)for(j=b&&u.length;
j--;
){
if(r=u[j])f[n[j]]=!(l[n[j]]=r)
}else u=Pa(u===l?u.splice(v,u.length):u),e?e(null,l,u,m):oa.apply(l,u)
}
})
},jb=function(b){
var c,d,g,e=b.length,f=K.relative[b[0].type];
d=f||K.relative[" "];
for(var l=f?1:0,j=gb(function(b){
return b===c
},d,!0),m=gb(function(b){
return-1<
Xb.call(c,b)
},d,!0),r=[function(b,d,y){
return!f&&(y||d!==Qa)||((c=d).nodeType?j(b,d,y):m(b,d,y))
}];
l<e;
l++)if(d=K.relative[b[l].type])r=[gb(hb(r),d)];
else{
d=K.filter[b[l].type].apply(null,b[l].matches);
if(d[G]){
for(g=++l;
g<e&&!K.relative[b[g].type];
g++);
return ib(1<l&&hb(r),1<l&&b.slice(0,l-1).join("").replace(La,"$1"),d,l<g&&jb(b.slice(l,g)),g<e&&jb(b=b.slice(g)),g<e&&b.join(""))
}r.push(d)
}return hb(r)
},eb=function(b,c,d,g,e){
var f,l,j,m,r=Oa(b);
if(!g&&1===r.length){
l=r[0]=r[0].slice(0);
if(2<l.length&&
"ID"===(j=l[0]).type&&9===c.nodeType&&!e&&K.relative[l[1].type]){
c=K.find.ID(j.matches[0].replace(ja,""),c,e)[0];
if(!c)return d;
b=b.slice(l.shift().length)
}for(f=Na.POS.test(b)?-1:l.length-1;
0<=f;
f--){
j=l[f];
if(K.relative[m=j.type])break;
if(m=K.find[m])if(g=m(j.matches[0].replace(ja,""),kb.test(l[0].type)&&c.parentNode||c,e)){
l.splice(f,1);
b=g.length&&l.join("");
if(!b)return oa.apply(d,pa.call(g,0)),d;
break
}
}
}return lb(b,r)(g,c,e,d,kb.test(b)),d
},Yb=function(){

},fb,mb,K,Ra,Ka,Sb,lb,nb,xa,Qa,Zb=!0,
G=("sizcache"+Math.random()).replace(".",""),Wb=String,W=Vc.document,V=W.documentElement,wa=0,Zc=0,$c=[].pop,oa=[].push,pa=[].slice,Xb=[].indexOf||function(b){
for(var c=0,d=this.length;
c<d;
c++)if(this[c]===b)return c;
return-1
},X=function(b,c){
return b[G]=null==c||c,b
},ob=function(){
var b={

},c=[];
return X(function(d,g){
return c.push(d)>K.cacheLength&&delete b[c.shift()],b[d]=g
},b)
},$b=ob(),Vb=ob(),ac=ob(),bc="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",pb=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+bc+")|[^:]|\\\\.)*|.*))\\)|)",La=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Xc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,Yc=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,ad=RegExp(pb),Wc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,kb=/[\x20\t\r\n\f]*[+~]/,bd=/h\d/i,cd=/input|select|textarea|button/i,ja=/\\(?!\\)/g,
Na={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+bc),PSEUDO:RegExp("^"+pb),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
"i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)","i")
},ca=function(b){
var c=W.createElement("div");
try{
return b(c)
}catch(d){
return!1
}finally{

}
},dd=ca(function(b){
return b.appendChild(W.createComment("")),!b.getElementsByTagName("*").length
}),ed=ca(function(b){
return b.innerHTML="<a href='#'></a>",b.firstChild&&"undefined"!==typeof b.firstChild.getAttribute&&"#"===b.firstChild.getAttribute("href")
}),
fd=ca(function(b){
b.innerHTML="<select></select>";
b=typeof b.lastChild.getAttribute("multiple");
return"boolean"!==b&&"string"!==b
}),Tb=ca(function(b){
return b.innerHTML="<div class='hidden e'></div><div class='hidden'></div>",!b.getElementsByClassName||!b.getElementsByClassName("e").length?!1:(b.lastChild.className="e",2===b.getElementsByClassName("e").length)
}),gd=ca(function(b){
b.id=G+0;
b.innerHTML="<a name='"+G+"'></a><div name='"+G+"'></div>";
V.insertBefore(b,V.firstChild);
var c=W.getElementsByName&&
W.getElementsByName(G).length===2+W.getElementsByName(G+0).length;
return mb=!W.getElementById(G),V.removeChild(b),c
});
try{
pa.call(V.childNodes,0)[0].nodeType
}catch(Qd){
pa=function(b){
for(var c,d=[];
c=this[b];
b++)d.push(c);
return d
}
}D.matches=function(b,c){
return D(b,null,null,c)
};
D.matchesSelector=function(b,c){
return 0<D(c,null,null,[b]).length
};
Ra=D.getText=function(b){
var c,d="",g=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)d+=Ra(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[g];
g++)d+=Ra(c);
return d
};
Ka=D.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Sb=D.contains=V.contains?function(b,c){
var d=9===b.nodeType?b.documentElement:b,g=c&&c.parentNode;
return b===g||!(!g||!(1===g.nodeType&&d.contains&&d.contains(g)))
}:V.compareDocumentPosition?function(b,c){
return c&&!!(b.compareDocumentPosition(c)&16)
}:function(b,c){
for(;
c=c.parentNode;
)if(c===b)return!0;

return!1
};
D.attr=function(b,c){
var d,g=Ka(b);
return g||(c=c.toLowerCase()),(d=K.attrHandle[c])?d(b):g||fd?b.getAttribute(c):(d=b.getAttributeNode(c),d?"boolean"==typeof b[c]?b[c]?c:null:d.specified?d.value:null:null)
};
K=D.selectors={
cacheLength:50,createPseudo:X,match:Na,attrHandle:ed?{

}:{
href:function(b){
return b.getAttribute("href",2)
},type:function(b){
return b.getAttribute("type")
}
},find:{
ID:mb?function(b,c,d){
if("undefined"!==typeof c.getElementById&&!d)return(b=c.getElementById(b))&&b.parentNode?
[b]:[]
}:function(b,c,d){
if("undefined"!==typeof c.getElementById&&!d)return(c=c.getElementById(b))?c.id===b||"undefined"!==typeof c.getAttributeNode&&c.getAttributeNode("id").value===b?[c]:void 0:[]
},TAG:dd?function(b,c){
if("undefined"!==typeof c.getElementsByTagName)return c.getElementsByTagName(b)
}:function(b,c){
var d=c.getElementsByTagName(b);
if("*"===b){
for(var g,e=[],f=0;
g=d[f];
f++)1===g.nodeType&&e.push(g);
return e
}return d
},NAME:gd&&function(b,c){
if("undefined"!==typeof c.getElementsByName)return c.getElementsByName(name)
},
CLASS:Tb&&function(b,c,d){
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
return b[1]=b[1].replace(ja,""),b[3]=(b[4]||b[5]||"").replace(ja,""),"~="===b[2]&&(b[3]=" "+b[3]+" "),b.slice(0,4)
},CHILD:function(b){
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||D.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&D.error(b[0]),b
},PSEUDO:function(b){
var c,d;
if(Na.CHILD.test(b[0]))return null;
if(b[3])b[2]=b[3];
else if(c=b[4])ad.test(c)&&(d=Oa(c,!0))&&(d=c.indexOf(")",c.length-d)-c.length)&&(c=c.slice(0,d),b[0]=b[0].slice(0,d)),b[2]=c;
return b.slice(0,3)
}
},filter:{
ID:mb?function(b){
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
var c=$b[G][b];
return c||(c=$b(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
return c.test(b.className||"undefined"!==typeof b.getAttribute&&b.getAttribute("class")||"")
}
},ATTR:function(b,c,d){
return function(g){
g=D.attr(g,b);
return null==g?"!="===c:c?(g+="","="===
c?g===d:"!="===c?g!==d:"^="===c?d&&0===g.indexOf(d):"*="===c?d&&-1<g.indexOf(d):"$="===c?d&&g.substr(g.length-d.length)===d:"~="===c?-1<(" "+g+" ").indexOf(d):"|="===c?g===d||g.substr(0,d.length+1)===d+"-":!1):!0
}
},CHILD:function(b,c,d,g){
return"nth"===b?function(b){
var c,e;
c=b.parentNode;
if(1===d&&0===g)return!0;
if(c){
e=0;
for(c=c.firstChild;
c&&!(1===c.nodeType&&(e++,b===c));
c=c.nextSibling);

}return e-=g,e===d||0===e%d&&0<=e/d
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
var d,g=K.pseudos[b]||K.setFilters[b.toLowerCase()]||D.error("unsupported pseudo: "+b);
return g[G]?g(c):1<g.length?(d=[b,b,"",c],K.setFilters.hasOwnProperty(b.toLowerCase())?X(function(b,d){
for(var e,y=g(b,c),f=y.length;
f--;
)e=Xb.call(b,y[f]),b[e]=!(d[e]=y[f])
}):function(b){
return g(b,0,d)
}):g
}
},pseudos:{
not:X(function(b){
var c=[],d=[],g=lb(b.replace(La,"$1"));

return g[G]?X(function(b,c,d,e){
e=g(b,null,e,[]);
for(var y=b.length;
y--;
)if(d=e[y])b[y]=!(c[y]=d)
}):function(b,e,y){
return c[0]=b,g(c,null,y,d),!d.pop()
}
}),has:X(function(b){
return function(c){
return 0<D(b,c).length
}
}),contains:X(function(b){
return function(c){
return-1<(c.textContent||c.innerText||Ra(c)).indexOf(b)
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
var c,d;
return"input"===b.nodeName.toLowerCase()&&"text"===(c=b.type)&&(null==(d=b.getAttribute("type"))||d.toLowerCase()===c)
},radio:va("radio"),checkbox:va("checkbox"),
file:va("file"),password:va("password"),image:va("image"),submit:Ub("submit"),reset:Ub("reset"),button:function(b){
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
c,d){
return[0>d?d+c:d]
}),even:ia(function(b,c){
for(var d=0;
d<c;
d+=2)b.push(d);
return b
}),odd:ia(function(b,c){
for(var d=1;
d<c;
d+=2)b.push(d);
return b
}),lt:ia(function(b,c,d){
for(c=0>d?d+c:d;
0<=--c;
)b.push(c);
return b
}),gt:ia(function(b,c,d){
for(d=0>d?d+c:d;
++d<c;
)b.push(d);
return b
})
}
};
nb=V.compareDocumentPosition?function(b,c){
return b===c?(xa=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return xa=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var d,g,e=[],f=[];
d=b.parentNode;
g=c.parentNode;
var l=d;
if(d===g)return Ma(b,c);
if(!d)return-1;
if(!g)return 1;
for(;
l;
)e.unshift(l),l=l.parentNode;
for(l=g;
l;
)f.unshift(l),l=l.parentNode;
d=e.length;
g=f.length;
for(l=0;
l<d&&l<g;
l++)if(e[l]!==f[l])return Ma(e[l],f[l]);
return l===d?Ma(b,f[l],-1):Ma(e[l],c,1)
};
[0,0].sort(nb);
Zb=!xa;
D.uniqueSort=function(b){
var c,d=1;
xa=Zb;
b.sort(nb);
if(xa)for(;
c=b[d];
d++)c===b[d-1]&&b.splice(d--,1);

return b
};
D.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
lb=D.compile=function(b,c){
var d,g=[],e=[],f=ac[G][b];
if(!f){
c||(c=Oa(b));
for(d=c.length;
d--;
)f=jb(c[d]),f[G]?g.push(f):e.push(f);
var l=0<g.length,j=0<e.length,m=function(b,c,d,f,y){
var t,s,r=[],q=0,n="0",p=b&&[],v=null!=y,u=Qa,N=b||j&&K.find.TAG("*",y&&c.parentNode||c),E=wa+=null==u?1:Math.E;
for(v&&(Qa=c!==W&&c,fb=m.el);
null!=(y=N[n]);
n++){
if(j&&y){
for(t=0;
s=e[t];
t++)if(s(y,c,d)){
f.push(y);
break
}v&&(wa=E,fb=
++m.el)
}l&&((y=!s&&y)&&q--,b&&p.push(y))
}q+=n;
if(l&&n!==q){
for(t=0;
s=g[t];
t++)s(p,r,c,d);
if(b){
if(0<q)for(;
n--;
)!p[n]&&!r[n]&&(r[n]=$c.call(f));
r=Pa(r)
}oa.apply(f,r);
v&&!b&&0<r.length&&1<q+g.length&&D.uniqueSort(f)
}return v&&(wa=E,Qa=u),p
};
d=(m.el=0,l?X(m):m);
f=ac(b,d)
}return f
};
if(W.querySelectorAll){
var cc,hd=eb,id=/'|\\/g,jd=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,Z=[":focus"],Sa=[":active",":focus"],Ta=V.matchesSelector||V.mozMatchesSelector||V.webkitMatchesSelector||V.oMatchesSelector||
V.msMatchesSelector;
ca(function(b){
b.innerHTML="<select><option selected=''></option></select>";
b.querySelectorAll("[selected]").length||Z.push("\\[[\\x20\\t\\r\\n\\f]*(?:checked|disabled|ismap|multiple|readonly|selected|value)");
b.querySelectorAll(":checked").length||Z.push(":checked")
});
ca(function(b){
b.innerHTML="<p test=''></p>";
b.querySelectorAll("[test^='']").length&&Z.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:\"\"|'')");
b.innerHTML="<input type='hidden'/>";
b.querySelectorAll(":enabled").length||Z.push(":enabled",
":disabled")
});
Z=RegExp(Z.join("|"));
eb=function(b,c,d,g,e){
if(!g&&!e&&(!Z||!Z.test(b))){
var f,l,j=!0,m=G;
l=c;
f=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
f=Oa(b);
(j=c.getAttribute("id"))?m=j.replace(id,"\\$&"):c.setAttribute("id",m);
m="[id='"+m+"'] ";
for(l=f.length;
l--;
)f[l]=m+f[l].join("");
l=kb.test(b)&&c.parentNode||c;
f=f.join(",")
}if(f)try{
return oa.apply(d,pa.call(l.querySelectorAll(f),0)),d
}catch(r){

}finally{
j||c.removeAttribute("id")
}
}return hd(b,c,d,g,e)
};
Ta&&
(ca(function(b){
cc=Ta.call(b,"div");
try{
Ta.call(b,"[test!='']:sizzle"),Sa.push("!=",pb)
}catch(c){

}
}),Sa=RegExp(Sa.join("|")),D.matchesSelector=function(b,c){
c=c.replace(jd,"='$1']");
if(!Ka(b)&&!Sa.test(c)&&(!Z||!Z.test(c)))try{
var d=Ta.call(b,c);
if(d||cc||b.document&&11!==b.document.nodeType)return d
}catch(g){

}return 0<D(c,null,null,[b]).length
})
}K.pseudos.nth=K.pseudos.eq;
K.filters=Yb.prototype=K.pseudos;
K.setFilters=new Yb;
D.attr=g.attr;
g.find=D;
g.expr=D.selectors;
g.expr[":"]=g.expr.pseudos;
g.unique=
D.uniqueSort;
g.text=D.getText;
g.isXMLDoc=D.isXML;
g.contains=D.contains;
var kd=/Until$/,ld=/^(?:parents|prev(?:Until|All))/,uc=/^.[^:#\[\.,]*$/,dc=g.expr.match.needsContext,md={
children:!0,contents:!0,next:!0,prev:!0
};
g.fn.extend({
find:function(b){
var c,d,e,f,l,j,m=this;
if("string"!=typeof b)return g(b).filter(function(){
c=0;
for(d=m.length;
c<d;
c++)if(g.contains(m[c],this))return!0
});
j=this.pushStack("","find",b);
c=0;
for(d=this.length;
c<d;
c++)if(e=j.length,g.find(b,this[c],j),0<c)for(f=e;
f<j.length;
f++)for(l=
0;
l<e;
l++)if(j[l]===j[f]){
j.splice(f--,1);
break
}return j
},has:function(b){
var c,d=g(b,this),e=d.length;
return this.filter(function(){
for(c=0;
c<e;
c++)if(g.contains(this,d[c]))return!0
})
},not:function(b){
return this.pushStack(m(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(m(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?dc.test(b)?0<=g(b,this.context).index(this[0]):0<g.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,e=0,f=this.length,
l=[],j=dc.test(b)||"string"!=typeof b?g(b,c||this.context):0;
e<f;
e++)for(d=this[e];
d&&d.ownerDocument&&d!==c&&11!==d.nodeType;
){
if(j?-1<j.index(d):g.find.matchesSelector(d,b)){
l.push(d);
break
}d=d.parentNode
}return l=1<l.length?g.unique(l):l,this.pushStack(l,"closest",b)
},index:function(b){
return b?"string"==typeof b?g.inArray(this[0],g(b)):g.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var d="string"==typeof b?g(b,c):g.makeArray(b&&b.nodeType?
[b]:b),e=g.merge(this.get(),d);
return this.pushStack(n(d[0])||n(e[0])?e:g.unique(e))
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
return p(b,"nextSibling")
},prev:function(b){
return p(b,"previousSibling")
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
g.fn[b]=function(d,e){
var f=g.map(this,c,d);
return kd.test(b)||
(e=d),e&&"string"==typeof e&&(f=g.filter(e,f)),f=1<this.length&&!md[b]?g.unique(f):f,1<this.length&&ld.test(b)&&(f=f.reverse()),this.pushStack(f,b,aa.call(arguments).join(","))
}
});
g.extend({
filter:function(b,c,d){
return d&&(b=":not("+b+")"),1===c.length?g.find.matchesSelector(c[0],b)?[c[0]]:[]:g.find.matches(b,c)
},dir:function(b,d,e){
var f=[];
for(b=b[d];
b&&9!==b.nodeType&&(e===c||1!==b.nodeType||!g(b).is(e));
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
var wb="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",nd=/ jQuery\d+="(?:null|\d+)"/g,qb=/^\s+/,ec=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,fc=/<([\w:]+)/,od=/<tbody/i,pd=/<|&#?\w+;
/,qd=/<(?:script|style|link)/i,rd=/<(?:script|object|embed|option|style)/i,rb=RegExp("<(?:"+wb+")[\\s/>]","i"),xb=/^(?:checkbox|radio)$/,
gc=/checked\s*(?:[^=]|=\s*.checked.)/i,sd=/\/(java|ecma)script/i,td=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,U={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},hc=q(A),sb=hc.appendChild(A.createElement("div"));
U.optgroup=
U.option;
U.tbody=U.tfoot=U.colgroup=U.caption=U.thead;
U.th=U.td;
g.support.htmlSerialize||(U._default=[1,"X<div>","</div>"]);
g.fn.extend({
text:function(b){
return g.access(this,function(b){
return b===c?g.text(this):this.empty().append((this[0]&&this[0].ownerDocument||A).createTextNode(b))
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
if(!n(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this)
});
if(arguments.length){
var b=g.clean(arguments);
return this.pushStack(g.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!n(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this.nextSibling)
});
if(arguments.length){
var b=g.clean(arguments);
return this.pushStack(g.merge(this,b),"after",this.selector)
}
},remove:function(b,c){
for(var d,e=0;
null!=(d=this[e]);
e++)if(!b||g.filter(b,[d]).length)!c&&1===d.nodeType&&(g.cleanData(d.getElementsByTagName("*")),g.cleanData([d])),d.parentNode&&d.parentNode.removeChild(d);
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

},e=0,f=this.length;
if(b===c)return 1===d.nodeType?d.innerHTML.replace(nd,""):c;
if("string"==typeof b&&!qd.test(b)&&(g.support.htmlSerialize||!rb.test(b))&&(g.support.leadingWhitespace||!qb.test(b))&&
!U[(fc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(ec,"<$1></$2>");
try{
for(;
e<f;
e++)d=this[e]||{

},1===d.nodeType&&(g.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(l){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return n(this[0])?this.length?this.pushStack(g(g.isFunction(b)?b():b),"replaceWith",b):this:g.isFunction(b)?this.each(function(c){
var d=g(this),e=d.html();
d.replaceWith(b.call(this,c,e))
}):("string"!=typeof b&&(b=g(b).detach()),this.each(function(){
var c=
this.nextSibling,d=this.parentNode;
g(this).remove();
c?g(c).before(b):g(d).append(b)
}))
},detach:function(b){
return this.remove(b,!0)
},domManip:function(b,d,e){
b=[].concat.apply([],b);
var f,l,j,m=0,r=b[0],q=[],n=this.length;
if(!g.support.checkClone&&1<n&&"string"==typeof r&&gc.test(r))return this.each(function(){
g(this).domManip(b,d,e)
});
if(g.isFunction(r))return this.each(function(f){
var l=g(this);
b[0]=r.call(this,f,d?l.html():c);
l.domManip(b,d,e)
});
if(this[0]){
f=g.buildFragment(b,this,q);
j=f.fragment;

l=j.firstChild;
1===j.childNodes.length&&(j=l);
if(l){
d=d&&g.nodeName(l,"tr");
for(f=f.cacheable||n-1;
m<n;
m++)e.call(d&&g.nodeName(this[m],"table")?this[m].getElementsByTagName("tbody")[0]||this[m].appendChild(this[m].ownerDocument.createElement("tbody")):this[m],m===f?j:g.clone(j,!0,!0))
}j=l=null;
q.length&&g.each(q,function(b,c){
c.src?g.ajax?g.ajax({
url:c.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):g.error("no ajax"):g.globalEval((c.text||c.textContent||c.innerHTML||"").replace(td,
""));
c.parentNode&&c.parentNode.removeChild(c)
})
}return this
}
});
g.buildFragment=function(b,d,e){
var f,l,j,m=b[0];
return d=d||A,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof m&&512>m.length&&d===A&&"<"===m.charAt(0)&&!rd.test(m)&&(g.support.checkClone||!gc.test(m))&&(g.support.html5Clone||!rb.test(m))&&(l=!0,f=g.fragments[m],j=f!==c),f||(f=d.createDocumentFragment(),g.clean(b,d,f,e),l&&(g.fragments[m]=j&&f)),{
fragment:f,cacheable:l
}
};
g.fragments={

};
g.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
g.fn[b]=function(d){
var e,f=0,l=[];
d=g(d);
var j=d.length;
e=1===this.length&&this[0].parentNode;
if((null==e||e&&11===e.nodeType&&1===e.childNodes.length)&&1===j)return d[c](this[0]),this;
for(;
f<j;
f++)e=(0<f?this.clone(!0):this).get(),g(d[f])[c](e),l=l.concat(e);
return this.pushStack(l,b,d.selector)
}
});
g.extend({
clone:function(b,c,d){
var e,f,j,m;
g.support.html5Clone||g.isXMLDoc(b)||!rb.test("<"+b.nodeName+
">")?m=b.cloneNode(!0):(sb.innerHTML=b.outerHTML,sb.removeChild(m=sb.firstChild));
if((!g.support.noCloneEvent||!g.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!g.isXMLDoc(b)){
l(b,m);
e=r(b);
f=r(m);
for(j=0;
e[j];
++j)f[j]&&l(e[j],f[j])
}if(c&&(u(b,m),d)){
e=r(b);
f=r(m);
for(j=0;
e[j];
++j)u(e[j],f[j])
}return m
},clean:function(b,c,d,e){
var f,l,j,m,r,n,p,u=c===A&&hc,E=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=A;
for(f=0;
null!=(j=b[f]);
f++)if("number"==typeof j&&(j+=""),j){
if("string"==
typeof j)if(pd.test(j)){
u=u||q(c);
n=c.createElement("div");
u.appendChild(n);
j=j.replace(ec,"<$1></$2>");
l=(fc.exec(j)||["",""])[1].toLowerCase();
m=U[l]||U._default;
r=m[0];
for(n.innerHTML=m[1]+j+m[2];
r--;
)n=n.lastChild;
if(!g.support.tbody){
r=od.test(j);
m="table"===l&&!r?n.firstChild&&n.firstChild.childNodes:"<table>"===m[1]&&!r?n.childNodes:[];
for(l=m.length-1;
0<=l;
--l)g.nodeName(m[l],"tbody")&&!m[l].childNodes.length&&m[l].parentNode.removeChild(m[l])
}!g.support.leadingWhitespace&&qb.test(j)&&n.insertBefore(c.createTextNode(qb.exec(j)[0]),
n.firstChild);
j=n.childNodes;
n.parentNode.removeChild(n)
}else j=c.createTextNode(j);
j.nodeType?E.push(j):g.merge(E,j)
}n&&(j=n=u=null);
if(!g.support.appendChecked)for(f=0;
null!=(j=E[f]);
f++)g.nodeName(j,"input")?v(j):"undefined"!=typeof j.getElementsByTagName&&g.grep(j.getElementsByTagName("input"),v);
if(d){
b=function(b){
if(!b.type||sd.test(b.type))return e?e.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(f=0;
null!=(j=E[f]);
f++)if(!g.nodeName(j,"script")||!b(j))d.appendChild(j),
"undefined"!=typeof j.getElementsByTagName&&(p=g.grep(g.merge([],j.getElementsByTagName("script")),b),E.splice.apply(E,[f+1,0].concat(p)),f+=p.length)
}return E
},cleanData:function(b,c){
for(var d,e,f,l,j=0,m=g.expando,r=g.cache,n=g.support.deleteExpando,q=g.event.special;
null!=(f=b[j]);
j++)if(c||g.acceptData(f))if(d=(e=f[m])&&r[e]){
if(d.events)for(l in d.events)q[l]?g.event.remove(f,l):g.removeEvent(f,l,d.handle);
r[e]&&(delete r[e],n?delete f[m]:f.removeAttribute?f.removeAttribute(m):f[m]=null,g.deletedIds.push(e))
}
}
});

var Ua,da;
g.uaMatch=function(b){
b=b.toLowerCase();
b=/(chrome)[ \/]([\w.]+)/.exec(b)||/(webkit)[ \/]([\w.]+)/.exec(b)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(b)||/(msie) ([\w.]+)/.exec(b)||0>b.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(b)||[];
return{
browser:b[1]||"",version:b[2]||"0"
}
};
Ua=g.uaMatch(zc.userAgent);
da={

};
Ua.browser&&(da[Ua.browser]=!0,da.version=Ua.version);
da.chrome?da.webkit=!0:da.webkit&&(da.safari=!0);
g.browser=da;
g.sub=function(){
function b(c,d){
return new b.fn.init(c,
d)
}g.extend(!0,b,this);
b.superclass=this;
b.fn=b.prototype=this();
b.fn.constructor=b;
b.sub=this.sub;
b.fn.init=function(d,e){
return e&&e instanceof g&&!(e instanceof b)&&(e=b(e)),g.fn.init.call(this,d,e,c)
};
b.fn.init.prototype=b.fn;
var c=b(A);
return b
};
var P,la,ma,tb=/alpha\([^)]*\)/i,ud=/opacity=([^)]*)/,vd=/^(top|right|bottom|left)$/,wd=/^(none|table(?!-c[ea]).+)/,ic=/^margin/,vc=RegExp("^("+Ea+")(.*)$","i"),ya=RegExp("^("+Ea+")(?!px)[a-z%]+$","i"),xd=RegExp("^([-+])=("+Ea+")","i"),Ya={

},yd={
position:"absolute",
visibility:"hidden",display:"block"
},jc={
letterSpacing:0,fontWeight:400
},ea=["Top","Right","Bottom","Left"],yb=["Webkit","O","Moz","ms"],zd=g.fn.toggle;
g.fn.extend({
css:function(b,d){
return g.access(this,function(b,d,e){
return e!==c?g.style(b,d,e):g.css(b,d)
},b,d,1<arguments.length)
},show:function(){
return C(this,!0)
},hide:function(){
return C(this)
},toggle:function(b,c){
var d="boolean"==typeof b;
return g.isFunction(b)&&g.isFunction(c)?zd.apply(this,arguments):this.each(function(){
(d?b:I(this))?g(this).show():
g(this).hide()
})
}
});
g.extend({
cssHooks:{
opacity:{
get:function(b,c){
if(c){
var d=P(b,"opacity");
return""===d?"1":d
}
}
}
},cssNumber:{
fillOpacity:!0,fontWeight:!0,lineHeight:!0,opacity:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0
},cssProps:{
"float":g.support.cssFloat?"cssFloat":"styleFloat"
},style:function(b,d,e,f){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var l,j,m,r=g.camelCase(d),n=b.style;
d=g.cssProps[r]||(g.cssProps[r]=E(n,r));
m=g.cssHooks[d]||g.cssHooks[r];
if(e===c)return m&&"get"in m&&(l=m.get(b,
!1,f))!==c?l:n[d];
j=typeof e;
"string"===j&&(l=xd.exec(e))&&(e=(l[1]+1)*l[2]+parseFloat(g.css(b,d)),j="number");
if(!(null==e||"number"===j&&isNaN(e)))if("number"===j&&!g.cssNumber[r]&&(e+="px"),!m||!("set"in m)||(e=m.set(b,e,f))!==c)try{
n[d]=e
}catch(q){

}
}
},css:function(b,d,e,f){
var l,j,m,r=g.camelCase(d);
return d=g.cssProps[r]||(g.cssProps[r]=E(b.style,r)),m=g.cssHooks[d]||g.cssHooks[r],m&&"get"in m&&(l=m.get(b,!0,f)),l===c&&(l=P(b,d)),"normal"===l&&d in jc&&(l=jc[d]),e||f!==c?(j=parseFloat(l),e||
g.isNumeric(j)?j||0:l):l
},swap:function(b,c,d){
var g,e={

};
for(g in c)e[g]=b.style[g],b.style[g]=c[g];
d=d.call(b);
for(g in c)b.style[g]=e[g];
return d
}
});
b.getComputedStyle?P=function(c,d){
var e,f,l,j,m=b.getComputedStyle(c,null),r=c.style;
return m&&(e=m[d],""===e&&!g.contains(c.ownerDocument,c)&&(e=g.style(c,d)),ya.test(e)&&ic.test(d)&&(f=r.width,l=r.minWidth,j=r.maxWidth,r.minWidth=r.maxWidth=r.width=e,e=m.width,r.width=f,r.minWidth=l,r.maxWidth=j)),e
}:A.documentElement.currentStyle&&(P=function(b,
c){
var d,g,e=b.currentStyle&&b.currentStyle[c],f=b.style;
return null==e&&f&&f[c]&&(e=f[c]),ya.test(e)&&!vd.test(c)&&(d=f.left,g=b.runtimeStyle&&b.runtimeStyle.left,g&&(b.runtimeStyle.left=b.currentStyle.left),f.left="fontSize"===c?"1em":e,e=f.pixelLeft+"px",f.left=d,g&&(b.runtimeStyle.left=g)),""===e?"auto":e
});
g.each(["height","width"],function(b,c){
g.cssHooks[c]={
get:function(b,d,e){
if(d)return 0===b.offsetWidth&&wd.test(P(b,"display"))?g.swap(b,yd,function(){
return F(b,c,e)
}):F(b,c,e)
},set:function(b,
d,e){
return B(b,d,e?Xa(b,c,e,g.support.boxSizing&&"border-box"===g.css(b,"boxSizing")):0)
}
}
});
g.support.opacity||(g.cssHooks.opacity={
get:function(b,c){
return ud.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var d=b.style,e=b.currentStyle,f=g.isNumeric(c)?"alpha(opacity="+100*c+")":"",l=e&&e.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===g.trim(l.replace(tb,""))&&d.removeAttribute&&(d.removeAttribute("filter"),e&&!e.filter)))d.filter=
tb.test(l)?l.replace(tb,f):l+" "+f
}
});
g(function(){
g.support.reliableMarginRight||(g.cssHooks.marginRight={
get:function(b,c){
return g.swap(b,{
display:"inline-block"
},function(){
if(c)return P(b,"marginRight")
})
}
});
!g.support.pixelPosition&&g.fn.position&&g.each(["top","left"],function(b,c){
g.cssHooks[c]={
get:function(b,d){
if(d){
var e=P(b,c);
return ya.test(e)?g(b).position()[c]+"px":e
}
}
}
})
});
g.expr&&g.expr.filters&&(g.expr.filters.hidden=function(b){
return 0===b.offsetWidth&&0===b.offsetHeight||!g.support.reliableHiddenOffsets&&
"none"===(b.style&&b.style.display||P(b,"display"))
},g.expr.filters.visible=function(b){
return!g.expr.filters.hidden(b)
});
g.each({
margin:"",padding:"",border:"Width"
},function(b,c){
g.cssHooks[b+c]={
expand:function(d){
var e="string"==typeof d?d.split(" "):[d],g={

};
for(d=0;
4>d;
d++)g[b+ea[d]+c]=e[d]||e[d-2]||e[0];
return g
}
};
ic.test(b)||(g.cssHooks[b+c].set=B)
});
var Ad=/%20/g,wc=/\[\]$/,kc=/\r?\n/g,Bd=/^(?:color|date|datetime|datetime-local|email|hidden|month|number|password|range|search|tel|text|time|url|week)$/i,
Cd=/^(?:select|textarea)/i;
g.fn.extend({
serialize:function(){
return g.param(this.serializeArray())
},serializeArray:function(){
return this.map(function(){
return this.elements?g.makeArray(this.elements):this
}).filter(function(){
return this.name&&!this.disabled&&(this.checked||Cd.test(this.nodeName)||Bd.test(this.type))
}).map(function(b,c){
var d=g(this).val();
return null==d?null:g.isArray(d)?g.map(d,function(b){
return{
name:c.name,value:b.replace(kc,"\r\n")
}
}):{
name:c.name,value:d.replace(kc,"\r\n")
}
}).get()
}
});

g.param=function(b,d){
var e,f=[],l=function(b,c){
c=g.isFunction(c)?c():null==c?"":c;
f[f.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=g.ajaxSettings&&g.ajaxSettings.traditional);
if(g.isArray(b)||b.jquery&&!g.isPlainObject(b))g.each(b,function(){
l(this.name,this.value)
});
else for(e in b)L(e,b[e],d,l);
return f.join("&").replace(Ad,"+")
};
var qa,ka,Dd=/#.*$/,Ed=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Fd=/^(?:GET|HEAD)$/,Gd=/^\/\//,lc=/\?/,Hd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Id=/([?&])_=[^&]*/,mc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,nc=g.fn.load,Za={

},oc={

},pc=["*/"]+["*"];
try{
ka=yc.href
}catch(Rd){
ka=A.createElement("a"),ka.href="",ka=ka.href
}qa=mc.exec(ka.toLowerCase())||[];
g.fn.load=function(b,d,e){
if("string"!=typeof b&&nc)return nc.apply(this,arguments);
if(!this.length)return this;
var f,l,j,m=this,r=b.indexOf(" ");
return 0<=r&&(f=b.slice(r,b.length),b=b.slice(0,r)),g.isFunction(d)?(e=d,d=c):d&&"object"==typeof d&&(l="POST"),g.ajax({
url:b,type:l,dataType:"html",
data:d,complete:function(b,c){
e&&m.each(e,j||[b.responseText,c,b])
}
}).done(function(b){
j=arguments;
m.html(f?g("<div>").append(b.replace(Hd,"")).find(f):b)
}),this
};
g.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
g.fn[c]=function(b){
return this.on(c,b)
}
});
g.each(["get","post"],function(b,d){
g[d]=function(b,e,f,l){
return g.isFunction(e)&&(l=l||f,f=e,e=c),g.ajax({
type:d,url:b,data:e,success:f,dataType:l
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
return c?sa(b,g.ajaxSettings):(c=b,b=g.ajaxSettings),sa(b,c),b
},ajaxSettings:{
url:ka,isLocal:/^(?:about|app|app\-storage|.+\-extension|file|res|widget):$/.test(qa[1]),global:!0,type:"GET",contentType:"application/x-www-form-urlencoded;
 charset=UTF-8",processData:!0,async:!0,accepts:{
xml:"application/xml, text/xml",html:"text/html",text:"text/plain",json:"application/json, text/javascript","*":pc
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
},ajaxPrefilter:za(Za),ajaxTransport:za(oc),ajax:function(b,d){
function e(b,d,j,n){
var t,y,s,p,N,C=d;
if(2!==F){
F=2;
r&&clearTimeout(r);
m=c;
l=n||"";
H.readyState=0<b?4:0;
if(j){
p=v;
n=H;
var T,Q,D,J,K=p.contents,L=p.dataTypes,O=p.responseFields;
for(Q in O)Q in j&&(n[O[Q]]=j[Q]);
for(;
"*"===L[0];
)L.shift(),
T===c&&(T=p.mimeType||n.getResponseHeader("content-type"));
if(T)for(Q in K)if(K[Q]&&K[Q].test(T)){
L.unshift(Q);
break
}if(L[0]in j)D=L[0];
else{
for(Q in j){
if(!L[0]||p.converters[Q+" "+L[0]]){
D=Q;
break
}J||(J=Q)
}D=D||J
}p=j=D?(D!==L[0]&&L.unshift(D),j[D]):void 0
}if(200<=b&&300>b||304===b)if(v.ifModified&&(N=H.getResponseHeader("Last-Modified"),N&&(g.lastModified[f]=N),N=H.getResponseHeader("Etag"),N&&(g.etag[f]=N)),304===b)C="notmodified",t=!0;
else{
var G;
a:{
t=v;
y=p;
var M,C=t.dataTypes.slice();
j=C[0];
T=
{

};
Q=0;
t.dataFilter&&(y=t.dataFilter(y,t.dataType));
if(C[1])for(G in t.converters)T[G.toLowerCase()]=t.converters[G];
for(;
s=C[++Q];
)if("*"!==s){
if("*"!==j&&j!==s){
G=T[j+" "+s]||T["* "+s];
if(!G)for(M in T)if(N=M.split(" "),N[1]===s&&(G=T[j+" "+N[0]]||T["* "+N[0]])){
!0===G?G=T[M]:!0!==T[M]&&(s=N[0],C.splice(Q--,0,s));
break
}if(!0!==G)if(G&&t["throws"])y=G(y);
else try{
y=G(y)
}catch(P){
G={
state:"parsererror",error:G?P:"No conversion from "+j+" to "+s
};
break a
}
}j=s
}G={
state:"success",data:y
}
}t=G;
C=t.state;

y=t.data;
s=t.error;
t=!s
}else if(s=C,!C||b)C="error",0>b&&(b=0);
H.status=b;
H.statusText=(d||C)+"";
t?I.resolveWith(u,[y,C,H]):I.rejectWith(u,[H,C,s]);
H.statusCode(A);
A=c;
q&&E.trigger("ajax"+(t?"Success":"Error"),[H,v,t?y:s]);
B.fireWith(u,[H,C]);
q&&(E.trigger("ajaxComplete",[H,v]),--g.active||g.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var f,l,j,m,r,n,q,p,v=g.ajaxSetup({

},d),u=v.context||v,E=u!==v&&(u.nodeType||u instanceof g)?g(u):g.event,I=g.Deferred(),B=g.Callbacks("once memory"),
A=v.statusCode||{

},C={

},D={

},F=0,J="canceled",H={
readyState:0,setRequestHeader:function(b,c){
if(!F){
var d=b.toLowerCase();
b=D[d]=D[d]||b;
C[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===F?l:null
},getResponseHeader:function(b){
var d;
if(2===F){
if(!j)for(j={

};
d=Ed.exec(l);
)j[d[1].toLowerCase()]=d[2];
d=j[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return F||(v.mimeType=b),this
},abort:function(b){
return b=b||J,m&&m.abort(b),e(0,b),this
}
};
I.promise(H);
H.success=H.done;

H.error=H.fail;
H.complete=B.add;
H.statusCode=function(b){
if(b){
var c;
if(2>F)for(c in b)A[c]=[A[c],b[c]];
else c=b[H.status],H.always(c)
}return this
};
v.url=((b||v.url)+"").replace(Dd,"").replace(Gd,qa[1]+"//");
v.dataTypes=g.trim(v.dataType||"*").toLowerCase().split(fa);
null==v.crossDomain&&(n=mc.exec(v.url.toLowerCase())||!1,v.crossDomain=n&&n.join(":")+(n[3]?"":"http:"===n[1]?80:443)!==qa.join(":")+(qa[3]?"":"http:"===qa[1]?80:443));
v.data&&v.processData&&"string"!=typeof v.data&&(v.data=g.param(v.data,
v.traditional));
na(Za,v,d,H);
if(2===F)return H;
q=v.global;
v.type=v.type.toUpperCase();
v.hasContent=!Fd.test(v.type);
q&&0===g.active++&&g.event.trigger("ajaxStart");
if(!v.hasContent&&(v.data&&(v.url+=(lc.test(v.url)?"&":"?")+v.data,delete v.data),f=v.url,!1===v.cache)){
n=g.now();
var K=v.url.replace(Id,"$1_="+n);
v.url=K+(K===v.url?(lc.test(v.url)?"&":"?")+"_="+n:"")
}(v.data&&v.hasContent&&!1!==v.contentType||d.contentType)&&H.setRequestHeader("Content-Type",v.contentType);
v.ifModified&&(f=f||v.url,
g.lastModified[f]&&H.setRequestHeader("If-Modified-Since",g.lastModified[f]),g.etag[f]&&H.setRequestHeader("If-None-Match",g.etag[f]));
H.setRequestHeader("Accept",v.dataTypes[0]&&v.accepts[v.dataTypes[0]]?v.accepts[v.dataTypes[0]]+("*"!==v.dataTypes[0]?", "+pc+";
 q=0.01":""):v.accepts["*"]);
for(p in v.headers)H.setRequestHeader(p,v.headers[p]);
if(!v.beforeSend||!1!==v.beforeSend.call(u,H,v)&&2!==F){
J="abort";
for(p in{
success:1,error:1,complete:1
})H[p](v[p]);
if(m=na(oc,v,d,H)){
H.readyState=1;
q&&E.trigger("ajaxSend",
[H,v]);
v.async&&0<v.timeout&&(r=setTimeout(function(){
H.abort("timeout")
},v.timeout));
try{
F=1,m.send(C,e)
}catch(L){
if(2>F)e(-1,L);
else throw L;

}
}else e(-1,"No Transport");
return H
}return H.abort()
},active:0,lastModified:{

},etag:{

}
});
var qc=[],Jd=/\?/,Va=/(=)\?(?=&|$)|\?\?/,Kd=g.now();
g.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var b=qc.pop()||g.expando+"_"+Kd++;
return this[b]=!0,b
}
});
g.ajaxPrefilter("json jsonp",function(d,e,f){
var l,j,m,r=d.data,n=d.url,v=!1!==d.jsonp,q=v&&Va.test(n),
p=v&&!q&&"string"==typeof r&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Va.test(r);
if("jsonp"===d.dataTypes[0]||q||p)return l=d.jsonpCallback=g.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,j=b[l],q?d.url=n.replace(Va,"$1"+l):p?d.data=r.replace(Va,"$1"+l):v&&(d.url+=(Jd.test(n)?"&":"?")+d.jsonp+"="+l),d.converters["script json"]=function(){
return m||g.error(l+" was not called"),m[0]
},d.dataTypes[0]="json",b[l]=function(){
m=arguments
},f.always(function(){
b[l]=
j;
d[l]&&(d.jsonpCallback=e.jsonpCallback,qc.push(l));
m&&g.isFunction(j)&&j(m[0]);
m=j=c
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
var d,e=
A.head||A.getElementsByTagName("head")[0]||A.documentElement;
return{
send:function(g,f){
d=A.createElement("script");
d.async="async";
b.scriptCharset&&(d.charset=b.scriptCharset);
d.src=b.url;
d.onload=d.onreadystatechange=function(b,g){
if(g||!d.readyState||/loaded|complete/.test(d.readyState))d.onload=d.onreadystatechange=null,e&&d.parentNode&&e.removeChild(d),d=c,g||f(200,"success")
};
e.insertBefore(d,e.firstChild)
},abort:function(){
d&&d.onload(0,1)
}
}
}
});
var ra,ub=b.ActiveXObject?function(){
for(var b in ra)ra[b](0,
1)
}:!1,Ld=0;
g.ajaxSettings.xhr=b.ActiveXObject?function(){
var c;
if(!(c=!this.isLocal&&zb()))a:{
try{
c=new b.ActiveXObject("Microsoft.XMLHTTP");
break a
}catch(d){

}c=void 0
}return c
}:zb;
var vb=g.ajaxSettings.xhr();
g.extend(g.support,{
ajax:!!vb,cors:!!vb&&"withCredentials"in vb
});
g.support.ajax&&g.ajaxTransport(function(d){
if(!d.crossDomain||g.support.cors){
var e;
return{
send:function(f,l){
var j,m,r=d.xhr();
d.username?r.open(d.type,d.url,d.async,d.username,d.password):r.open(d.type,d.url,d.async);
if(d.xhrFields)for(m in d.xhrFields)r[m]=
d.xhrFields[m];
d.mimeType&&r.overrideMimeType&&r.overrideMimeType(d.mimeType);
!d.crossDomain&&!f["X-Requested-With"]&&(f["X-Requested-With"]="XMLHttpRequest");
try{
for(m in f)r.setRequestHeader(m,f[m])
}catch(n){

}r.send(d.hasContent&&d.data||null);
e=function(b,f){
var m,n,v,q,s;
try{
if(e&&(f||4===r.readyState))if(e=c,j&&(r.onreadystatechange=g.noop,ub&&delete ra[j]),f)4!==r.readyState&&r.abort();
else{
m=r.status;
v=r.getAllResponseHeaders();
q={

};
(s=r.responseXML)&&s.documentElement&&(q.xml=s);
try{
q.text=
r.responseText
}catch(p){

}try{
n=r.statusText
}catch(u){
n=""
}!m&&d.isLocal&&!d.crossDomain?m=q.text?200:404:1223===m&&(m=204)
}
}catch(E){
f||l(-1,E)
}q&&l(m,n,q,v)
};
d.async?4===r.readyState?setTimeout(e,0):(j=++Ld,ub&&(ra||(ra={

},g(b).unload(ub)),ra[j]=e),r.onreadystatechange=e):e()
},abort:function(){
e&&e(0,1)
}
}
}
});
var Aa,Wa,Md=/^(?:toggle|show|hide)$/,Nd=RegExp("^(?:([-+])=|)("+Ea+")([a-z%]*)$","i"),Od=/queueHooks$/,Ba=[function(b,c,d){
var e,f,l,j,m,r,n=this,v=b.style,q={

},p=[],u=b.nodeType&&I(b);
d.queue||
(m=g._queueHooks(b,"fx"),null==m.unqueued&&(m.unqueued=0,r=m.empty.fire,m.empty.fire=function(){
m.unqueued||r()
}),m.unqueued++,n.always(function(){
n.always(function(){
m.unqueued--;
g.queue(b,"fx").length||m.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[v.overflow,v.overflowX,v.overflowY],"inline"===g.css(b,"display")&&"none"===g.css(b,"float")&&(!g.support.inlineBlockNeedsLayout||"inline"===O(b.nodeName)?v.display="inline-block":v.zoom=1));
d.overflow&&(v.overflow="hidden",
g.support.shrinkWrapBlocks||n.done(function(){
v.overflow=d.overflow[0];
v.overflowX=d.overflow[1];
v.overflowY=d.overflow[2]
}));
for(e in c)f=c[e],Md.exec(f)&&(delete c[e],f!==(u?"hide":"show")&&p.push(e));
if(f=p.length){
l=g._data(b,"fxshow")||g._data(b,"fxshow",{

});
u?g(b).show():n.done(function(){
g(b).hide()
});
n.done(function(){
var c;
g.removeData(b,"fxshow",!0);
for(c in q)g.style(b,c,q[c])
});
for(e=0;
e<f;
e++)c=p[e],j=n.createTween(c,u?l[c]:0),q[c]=l[c]||g.style(b,c),c in l||(l[c]=j.start,u&&(j.end=j.start,
j.start="width"===c||"height"===c?1:0))
}
}],ta={
"*":[function(b,c){
var d,e,f=this.createTween(b,c),l=Nd.exec(c),j=f.cur(),m=+j||0,r=1,n=20;
if(l){
d=+l[2];
e=l[3]||(g.cssNumber[b]?"":"px");
if("px"!==e&&m){
m=g.css(f.elem,b,!0)||d||1;
do r=r||".5",m/=r,g.style(f.elem,b,m+e);
while(r!==(r=f.cur()/j)&&1!==r&&--n)
}f.unit=e;
f.start=m;
f.end=l[1]?m+(l[1]+1)*d:d
}return f
}]
};
g.Animation=g.extend(Bb,{
tweener:function(b,c){
g.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,e=0,f=b.length;
e<f;
e++)d=b[e],ta[d]=ta[d]||
[],ta[d].unshift(c)
},prefilter:function(b,c){
c?Ba.unshift(b):Ba.push(b)
}
});
g.Tween=R;
R.prototype={
constructor:R,init:function(b,c,d,e,f,l){
this.elem=b;
this.prop=d;
this.easing=f||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=e;
this.unit=l||(g.cssNumber[d]?"":"px")
},cur:function(){
var b=R.propHooks[this.prop];
return b&&b.get?b.get(this):R.propHooks._default.get(this)
},run:function(b){
var c,d=R.propHooks[this.prop];
return this.options.duration?this.pos=c=g.easing[this.easing](b,this.options.duration*
b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),d&&d.set?d.set(this):R.propHooks._default.set(this),this
}
};
R.prototype.init.prototype=R.prototype;
R.propHooks={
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
R.propHooks.scrollTop=R.propHooks.scrollLeft={
set:function(b){
b.elem.nodeType&&b.elem.parentNode&&(b.elem[b.prop]=b.now)
}
};
g.each(["toggle","show","hide"],function(b,c){
var d=g.fn[c];
g.fn[c]=function(e,f,l){
return null==e||"boolean"==typeof e||!b&&g.isFunction(e)&&g.isFunction(f)?d.apply(this,arguments):this.animate(Ca(c,!0),e,f,l)
}
});
g.fn.extend({
fadeTo:function(b,c,d,e){
return this.filter(I).css("opacity",
0).show().end().animate({
opacity:c
},b,d,e)
},animate:function(b,c,d,e){
var f=g.isEmptyObject(b),l=g.speed(c,d,e);
c=function(){
var c=Bb(this,g.extend({

},b),l);
f&&c.stop(!0)
};
return f||!1===l.queue?this.each(c):this.queue(l.queue,c)
},stop:function(b,d,e){
var f=function(b){
var c=b.stop;
delete b.stop;
c(e)
};
return"string"!=typeof b&&(e=d,d=b,b=c),d&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,d=null!=b&&b+"queueHooks",l=g.timers,j=g._data(this);
if(d)j[d]&&j[d].stop&&f(j[d]);
else for(d in j)j[d]&&
j[d].stop&&Od.test(d)&&f(j[d]);
for(d=l.length;
d--;
)l[d].elem===this&&(null==b||l[d].queue===b)&&(l[d].anim.stop(e),c=!1,l.splice(d,1));
(c||!e)&&g.dequeue(this,b)
})
}
});
g.each({
slideDown:Ca("show"),slideUp:Ca("hide"),slideToggle:Ca("toggle"),fadeIn:{
opacity:"show"
},fadeOut:{
opacity:"hide"
},fadeToggle:{
opacity:"toggle"
}
},function(b,c){
g.fn[b]=function(b,d,e){
return this.animate(c,b,d,e)
}
});
g.speed=function(b,c,d){
var e=b&&"object"==typeof b?g.extend({

},b):{
complete:d||!d&&c||g.isFunction(b)&&b,duration:b,
easing:d&&c||c&&!g.isFunction(c)&&c
};
e.duration=g.fx.off?0:"number"==typeof e.duration?e.duration:e.duration in g.fx.speeds?g.fx.speeds[e.duration]:g.fx.speeds._default;
if(null==e.queue||!0===e.queue)e.queue="fx";
return e.old=e.complete,e.complete=function(){
g.isFunction(e.old)&&e.old.call(this);
e.queue&&g.dequeue(this,e.queue)
},e
};
g.easing={
linear:function(b){
return b
},swing:function(b){
return 0.5-Math.cos(b*Math.PI)/2
}
};
g.timers=[];
g.fx=R.prototype.init;
g.fx.tick=function(){
for(var b,c=g.timers,
d=0;
d<c.length;
d++)b=c[d],!b()&&c[d]===b&&c.splice(d--,1);
c.length||g.fx.stop()
};
g.fx.timer=function(b){
b()&&g.timers.push(b)&&!Wa&&(Wa=setInterval(g.fx.tick,g.fx.interval))
};
g.fx.interval=13;
g.fx.stop=function(){
clearInterval(Wa);
Wa=null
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
var rc=/^(?:body|html)$/i;
g.fn.offset=function(b){
if(arguments.length)return b===
c?this:this.each(function(c){
g.offset.setOffset(this,b,c)
});
var d,e,f,l,j,m,r,n={
top:0,left:0
},v=this[0],q=v&&v.ownerDocument;
if(q)return(e=q.body)===v?g.offset.bodyOffset(v):(d=q.documentElement,g.contains(d,v)?("undefined"!=typeof v.getBoundingClientRect&&(n=v.getBoundingClientRect()),f=Cb(q),l=d.clientTop||e.clientTop||0,j=d.clientLeft||e.clientLeft||0,m=f.pageYOffset||d.scrollTop,r=f.pageXOffset||d.scrollLeft,{
top:n.top+m-l,left:n.left+r-j
}):n)
};
g.offset={
bodyOffset:function(b){
var c=b.offsetTop,
d=b.offsetLeft;
return g.support.doesNotIncludeMarginInBodyOffset&&(c+=parseFloat(g.css(b,"marginTop"))||0,d+=parseFloat(g.css(b,"marginLeft"))||0),{
top:c,left:d
}
},setOffset:function(b,c,d){
var e=g.css(b,"position");
"static"===e&&(b.style.position="relative");
var f=g(b),l=f.offset(),j=g.css(b,"top"),m=g.css(b,"left"),r={

},n={

},v,q;
("absolute"===e||"fixed"===e)&&-1<g.inArray("auto",[j,m])?(n=f.position(),v=n.top,q=n.left):(v=parseFloat(j)||0,q=parseFloat(m)||0);
g.isFunction(c)&&(c=c.call(b,d,l));
null!=
c.top&&(r.top=c.top-l.top+v);
null!=c.left&&(r.left=c.left-l.left+q);
"using"in c?c.using.call(b,r):f.css(r)
}
};
g.fn.extend({
position:function(){
if(this[0]){
var b=this[0],c=this.offsetParent(),d=this.offset(),e=rc.test(c[0].nodeName)?{
top:0,left:0
}:c.offset();
return d.top-=parseFloat(g.css(b,"marginTop"))||0,d.left-=parseFloat(g.css(b,"marginLeft"))||0,e.top+=parseFloat(g.css(c[0],"borderTopWidth"))||0,e.left+=parseFloat(g.css(c[0],"borderLeftWidth"))||0,{
top:d.top-e.top,left:d.left-e.left
}
}
},offsetParent:function(){
return this.map(function(){
for(var b=
this.offsetParent||A.body;
b&&!rc.test(b.nodeName)&&"static"===g.css(b,"position");
)b=b.offsetParent;
return b||A.body
})
}
});
g.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,d){
var e=/Y/.test(d);
g.fn[b]=function(f){
return g.access(this,function(b,f,l){
var j=Cb(b);
if(l===c)return j?d in j?j[d]:j.document.documentElement[f]:b[f];
j?j.scrollTo(e?g(j).scrollLeft():l,e?l:g(j).scrollTop()):b[f]=l
},b,f,arguments.length,null)
}
});
g.each({
Height:"height",Width:"width"
},function(b,d){
g.each({
padding:"inner"+
b,content:d,"":"outer"+b
},function(e,f){
g.fn[f]=function(f,l){
var j=arguments.length&&(e||"boolean"!=typeof f),m=e||(!0===f||!0===l?"margin":"border");
return g.access(this,function(d,e,f){
var l;
return g.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(l=d.documentElement,Math.max(d.body["scroll"+b],l["scroll"+b],d.body["offset"+b],l["offset"+b],l["client"+b])):f===c?g.css(d,e,f,m):g.style(d,e,f,m)
},d,j?f:c,j,null)
}
})
});
b.jQuery=b.$=g;
"function"==typeof define&&define.amd&&define.amd.jQuery&&
define("jquery",[],function(){
return g
})
})(window);

var portraitMode=!0,mobilePortraitWidth=480,mobilePortraitHeight=640,mobileLandscapeWidth=640,mobileLandscapeHeight=480,mobileWidth=portraitMode?mobilePortraitWidth:mobileLandscapeWidth,mobileHeight=portraitMode?mobilePortraitHeight:mobileLandscapeHeight,desktopWidth=640,desktopHeight=480,w,h,multiplier,destW,destH,dynamicClickableEntityDivs={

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
$("#game")&&(w=window.innerWidth,h=window.innerHeight,ig.ua.mobile?(multiplier=Math.min(h/mobileHeight,w/mobileWidth),destW=mobileWidth*multiplier,destH=mobileHeight*multiplier):(multiplier=Math.min(h/desktopHeight,w/desktopWidth),destW=desktopWidth*multiplier,destH=desktopHeight*multiplier),widthRatio=window.innerWidth/mobileWidth,heightRatio=window.innerHeight/mobileHeight,adjustLayers(),window.scrollTo(0,1))
}
function orientationHandler(){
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

"true"===getQueryVariable("webview")?($(window).focus(function(){
ig.game&&ig.game.resumeGame();
ig.game&&ig.game.unmute(!0)
}),$(window).blur(function(){
ig.game&&ig.game.pauseGame();
ig.game&&ig.game.mute(!0)
})):(window.onfocus=function(){
ig.game&&ig.game.resumeGame();
ig.game&&ig.game.unmute(!0)
},window.onblur=function(){
ig.game&&ig.game.pauseGame();
ig.game&&ig.game.mute(!0)
});
document.ontouchmove=function(){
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
f++)if(e=c[f].e,c[f].m.length&&"object"===typeof c[f].m)for(var n=0,p=c[f].m.length;
n<p;
n++)if(d=c[f].m[n],""!==b.canPlayType(d)){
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
}catch(m){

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
var MarketJS={

};

(function(){
function b(b,f,j,n){
try{
var p=window.XDomainRequest?new XDomainRequest:new XMLHttpRequest,m;
switch(b){
case "single-metric-write":m=c+"/metric/write/"+d+"/"+f+"/"+j;
break;
case "single-metric-read":m=c+"/metric/read/single/"+d+"/"+f;
break;
case "multi-metric-write":m=c+"/metric/write";
break;
case "multi-metric-read":m=c+"/metric/read/multi/"+d+"?"+f;
break;
case "leaderboard-read":m=c+"/leaderboard/read/"+d+"?"+f;
break;
case "leaderboard-write":break;
default:console.log("no mode found")
}p.onerror=
function(){
console.log(p.responseText)
};
p.onload=function(){
var b=JSON.parse(p.responseText);
n?(console.log("passing to callback ..."),n(b)):console.log(b)
};
window.XDomainRequest?p.open("GET",m):p.open("GET",m,!0);
p.send()
}catch(q){
console.log(q)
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
var f={

};
f.data=JSON.stringify(b);
f.game_key=d;
try{
$.post(c+"/metric/write",f,function(b){
console.log("Response: "+b)
})
}catch(j){
console.log(j)
}
},Read:function(c,d,j){
var n="";
for(i=0;
i<c.length;
i++)n+="metric_name=",n+=c[i],i!=c.length-1&&(n+="&");
n+=j?"&rank_ascending=yes":"&rank_ascending=no";
console.log(n);
b("multi-metric-read",n,0,d)
}
};
MarketJS.Player={

};
MarketJS.Player.Read={
Leaderboard:function(b,f,j){
b=c+"/read/player/game/leaderboard/"+b+"/"+f+
"/"+d;
f={

};
try{
$.get(b,f,j,"json")
}catch(n){
console.log(n)
}
}
};
MarketJS.Login={
Basic:function(b,f){
var j={

};
j.game_key=d;
j.login_method="basic";
for(var n in b)j[n]=b[n];
console.log("login payload:",j);
try{
$.post(c+"/login",j,f)
}catch(p){
console.log(p)
}
}
};
MarketJS.Leaderboard={
Write:function(b,f,j,n){
var p={

};
p.game_key=d;
p.player_key=b;
p.metric_name=f;
p.metric_value=j;
p.cumulative=n?"true":"false";
try{
$.post(c+"/write/leaderboard",p,function(b){
console.log("Response: "+b)
})
}catch(m){
console.log(m)
}
},
Read:function(c,d,j,n){
c="metric_name="+c+(d?"&rank_ascending=yes":"&rank_ascending=no");
c+="&metric_count=";
c+=j;
b("leaderboard-read",c,0,n)
}
};
MarketJS.Platform={
Read:function(){
var b=/iPhone/i.test(navigator.userAgent),c=/iPad/i.test(navigator.userAgent),d=/android/i.test(navigator.userAgent),n=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(navigator.userAgent);
return b?"iPhone":c?"iPad":d?"Android":n?"WebView":"Web"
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
f.lastIndex=0;
return f.test(b)?'"'+b.replace(f,function(b){
var c=p[b];
return"string"===typeof c?c:"\\u"+("0000"+b.charCodeAt(0).toString(16)).slice(-4)
})+'"':'"'+b+'"'
}function d(b,e){
var f,r,v,p,I=j,C,B=e[b];
B&&"object"===typeof B&&"function"===typeof B.toJSON&&(B=B.toJSON(b));
"function"===typeof m&&(B=m.call(e,b,B));
switch(typeof B){
case "string":return c(B);
case "number":return isFinite(B)?String(B):"null";
case "boolean":case "null":return String(B);

case "object":if(!B)return"null";
j+=n;
C=[];
if("[object Array]"===Object.prototype.toString.apply(B)){
p=B.length;
for(f=0;
f<p;
f+=1)C[f]=d(f,B)||"null";
v=0===C.length?"[]":j?"[\n"+j+C.join(",\n"+j)+"\n"+I+"]":"["+C.join(",")+"]";
j=I;
return v
}if(m&&"object"===typeof m){
p=m.length;
for(f=0;
f<p;
f+=1)r=m[f],"string"===typeof r&&(v=d(r,B))&&C.push(c(r)+(j?": ":":")+v)
}else for(r in B)Object.hasOwnProperty.call(B,r)&&(v=d(r,B))&&C.push(c(r)+(j?": ":":")+v);
v=0===C.length?"{

}":j?"{
\n"+j+C.join(",\n"+j)+"\n"+
I+"
}":"{
"+C.join(",")+"
}";
j=I;
return v
}
}"function"!==typeof Date.prototype.toJSON&&(Date.prototype.toJSON=function(){
return isFinite(this.valueOf())?this.getUTCFullYear()+"-"+b(this.getUTCMonth()+1)+"-"+b(this.getUTCDate())+"T"+b(this.getUTCHours())+":"+b(this.getUTCMinutes())+":"+b(this.getUTCSeconds())+"Z":null
},String.prototype.toJSON=Number.prototype.toJSON=Boolean.prototype.toJSON=function(){
return this.valueOf()
});
var e=/[\u0000\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,
f=/[\\\"\x00-\x1f\x7f-\x9f\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,j,n,p={
"\b":"\\b","\t":"\\t","\n":"\\n","\f":"\\f","\r":"\\r",'"':'\\"',"\\":"\\\\"
},m;
"function"!==typeof JSON.stringify&&(JSON.stringify=function(b,c,e){
var f;
n=j="";
if("number"===typeof e)for(f=0;
f<e;
f+=1)n+=" ";
else"string"===typeof e&&(n=e);
if((m=c)&&"function"!==typeof c&&("object"!==typeof c||"number"!==typeof c.length))throw Error("JSON.stringify");
return d("",{
"":b
})
});

"function"!==typeof JSON.parse&&(JSON.parse=function(b,c){
function d(b,e){
var f,j,m=b[e];
if(m&&"object"===typeof m)for(f in m)Object.hasOwnProperty.call(m,f)&&(j=d(m,f),void 0!==j?m[f]=j:delete m[f]);
return c.call(b,e,m)
}var f;
b=String(b);
e.lastIndex=0;
e.test(b)&&(b=b.replace(e,function(b){
return"\\u"+("0000"+b.charCodeAt(0).toString(16)).slice(-4)
}));
if(/^[\],:{

}\s]*$/.test(b.replace(/\\(?:["\\\/bfnrt]|u[0-9a-fA-F]{
4
})/g,"@").replace(/"[^"\\\n\r]*"|true|false|null|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?/g,
"]").replace(/(?:^|:|,)(?:\s*\[)+/g,"")))return f=eval("("+b+")"),"function"===typeof c?d({
"":f
},""):f;
throw new SyntaxError("JSON.parse");

})
})();

(function(){
var b={

},c=null,d=!0,e=!1;
if("undefined"!==typeof AudioContext)c=new AudioContext;
else if("undefined"!==typeof webkitAudioContext)c=new webkitAudioContext;
else if("undefined"!==typeof Audio){
d=!1;
try{
new Audio
}catch(f){
e=!0
}
}else d=!1,e=!0;
if(d){
var j="undefined"===typeof c.createGain?c.createGainNode():c.createGain();
j.gain.value=1;
j.connect(c.destination)
}var n=function(){
this._volume=1;
this._muted=!1;
this.usingWebAudio=d;
this.noAudio=e;
this._howls=[]
};
n.prototype={
volume:function(b){
b=
parseFloat(b);
if(0<=b&&1>=b){
this._volume=b;
d&&(j.gain.value=b);
for(var c in this._howls)if(this._howls.hasOwnProperty(c)&&!1===this._howls[c]._webAudio)for(b=0;
b<this._howls[c]._audioNode.length;
b++)this._howls[c]._audioNode[b].volume=this._howls[c]._volume*this._volume;
return this
}return d?j.gain.value:this._volume
},mute:function(){
this._setMuted(!0);
return this
},unmute:function(){
this._setMuted(!1);
return this
},_setMuted:function(b){
this._muted=b;
d&&(j.gain.value=b?0:this._volume);
for(var c in this._howls)if(this._howls.hasOwnProperty(c)&&
!1===this._howls[c]._webAudio)for(var e=0;
e<this._howls[c]._audioNode.length;
e++)this._howls[c]._audioNode[e].muted=b
}
};
var p=new n,n=null;
if(!e)var n=new Audio,m={
mp3:!!n.canPlayType("audio/mpeg;
").replace(/^no$/,""),opus:!!n.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!n.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!n.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,""),m4a:!!(n.canPlayType("audio/x-m4a;
")||n.canPlayType("audio/aac;
")).replace(/^no$/,
""),mp4:!!(n.canPlayType("audio/x-mp4;
")||n.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!n.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,"")
};
var q=function(b){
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
p._howls.push(this);
this.load()
};
q.prototype={
load:function(){
var d=this,f=null;
if(!e){
for(var j=0;
j<d._urls.length;
j++){
var n,q;
if(d._format)n=d._format;
else if(q=d._urls[j].toLowerCase().split("?")[0],n=
(n=q.match(/.+\.([^?]+)(\?|$)/))&&2<=n.length?n:q.match(/data\:audio\/([^?]+);
/))n=n[1];
else{
d.on("loaderror");
return
}if(m[n]){
f=d._urls[j];
break
}
}if(f){
d._src=f;
if(d._webAudio){
var C=f;
if(C in b)d._duration=b[C].duration,u(d);
else{
var B=new XMLHttpRequest;
B.open("GET",C,!0);
B.responseType="arraybuffer";
B.onload=function(){
c.decodeAudioData(B.response,function(c){
c&&(b[C]=c,u(d,c))
},function(){
d.on("loaderror")
})
};
B.onerror=function(){
d._webAudio&&(d._buffer=!0,d._webAudio=!1,d._audioNode=[],delete d._gainNode,
d.load())
};
try{
B.send()
}catch(Xa){
B.onerror()
}
}
}else{
var F=new Audio;
d._audioNode.push(F);
F.src=f;
F._pos=0;
F.preload="auto";
F.volume=p._muted?0:d._volume*p.volume();
b[f]=d;
var O=function(){
d._duration=Math.ceil(10*F.duration)/10;
0===Object.getOwnPropertyNames(d._sprite).length&&(d._sprite={
_default:[0,1E3*d._duration]
});
d._loaded||(d._loaded=!0,d.on("load"));
d._autoplay&&d.play();
F.removeEventListener("canplaythrough",O,!1)
};
F.addEventListener("canplaythrough",O,!1);
F.load()
}return d
}
}d.on("loaderror")
},
urls:function(b){
return b?(this.stop(),this._urls="string"===typeof b?[b]:b,this._loaded=!1,this.load(),this):this._urls
},play:function(d,e){
var f=this;
"function"===typeof d&&(e=d);
if(!d||"function"===typeof d)d="_default";
if(!f._loaded)return f.on("load",function(){
f.play(d,e)
}),f;
if(!f._sprite[d])return"function"===typeof e&&e(),f;
f._inactiveNode(function(j){
j._sprite=d;
var m=0<j._pos?j._pos:f._sprite[d][0]/1E3,n=f._sprite[d][1]/1E3-j._pos,q=!(!f._loop&&!f._sprite[d][2]),u="string"===typeof e?e:
Math.round(Date.now()*Math.random())+"",F,O={
id:u,sprite:d,loop:q
};
F=setTimeout(function(){
!f._webAudio&&q&&f.stop(O.id,O.timer).play(d,O.id);
f._webAudio&&!q&&(f._nodeById(O.id).paused=!0,f._nodeById(O.id)._pos=0);
!f._webAudio&&!q&&f.stop(O.id,O.timer);
f.on("end",u)
},1E3*n);
f._onendTimer.push(F);
O.timer=f._onendTimer[f._onendTimer.length-1];
if(f._webAudio){
F=f._sprite[d][0]/1E3;
var L=f._sprite[d][1]/1E3;
j.id=u;
j.paused=!1;
F=[q,F,L];
L=f._nodeById(u);
L.bufferSource=c.createBufferSource();
L.bufferSource.buffer=
b[f._src];
L.bufferSource.connect(L.panner);
L.bufferSource.loop=F[0];
F[0]&&(L.bufferSource.loopStart=F[1],L.bufferSource.loopEnd=F[1]+F[2]);
L.bufferSource.playbackRate.value=f._rate;
f._playStart=c.currentTime;
j.gain.value=f._volume;
"undefined"===typeof j.bufferSource.start?j.bufferSource.noteGrainOn(0,m,n):j.bufferSource.start(0,m,n)
}else if(4===j.readyState)j.id=u,j.currentTime=m,j.muted=p._muted,j.volume=f._volume*p.volume(),setTimeout(function(){
j.play()
},0);
else{
f._clearEndTimer(F);
var za=d,na=
e,sa=function(){
f.play(za,na);
j.removeEventListener("canplaythrough",sa,!1)
};
j.addEventListener("canplaythrough",sa,!1);
return f
}f.on("play");
"function"===typeof e&&e(u);
return f
});
return f
},pause:function(b,c){
var d=this;
if(!d._loaded)return d.on("play",function(){
d.pause(b)
}),d;
d._clearEndTimer(c||0);
var e=b?d._nodeById(b):d._activeNode();
if(e)if(e._pos=d.pos(null,b),d._webAudio){
if(!e.bufferSource||e.paused)return d;
e.paused=!0;
"undefined"===typeof e.bufferSource.stop?e.bufferSource.noteOff(0):
e.bufferSource.stop(0)
}else e.pause();
d.on("pause");
return d
},stop:function(b,c){
var d=this;
if(!d._loaded)return d.on("play",function(){
d.stop(b)
}),d;
d._clearEndTimer(c||0);
var e=b?d._nodeById(b):d._activeNode();
if(e)if(e._pos=0,d._webAudio){
if(!e.bufferSource||e.paused)return d;
e.paused=!0;
"undefined"===typeof e.bufferSource.stop?e.bufferSource.noteOff(0):e.bufferSource.stop(0)
}else e.pause(),e.currentTime=0;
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
var e=c?d._nodeById(c):d._activeNode();
e&&(d._webAudio?e.gain.value=b:e.volume=
b*p.volume());
return d
}return d._volume
},loop:function(b){
return"boolean"===typeof b?(this._loop=b,this):this._loop
},sprite:function(b){
return"object"===typeof b?(this._sprite=b,this):this._sprite
},pos:function(b,d){
var e=this;
if(!e._loaded)return e.on("load",function(){
e.pos(b)
}),"number"===typeof b?e:e._pos||0;
b=parseFloat(b);
var f=d?e._nodeById(d):e._activeNode();
if(f)return 0<=b?(e.pause(d),f._pos=b,e.play(f._sprite,d),e):e._webAudio?f._pos+(c.currentTime-e._playStart):f.currentTime;
if(0<=b)return e;

for(f=0;
f<e._audioNode.length;
f++)if(e._audioNode[f].paused&&4===e._audioNode[f].readyState)return e._webAudio?e._audioNode[f]._pos:e._audioNode[f].currentTime
},pos3d:function(b,c,d,e){
var f=this;
c="undefined"===typeof c||!c?0:c;
d="undefined"===typeof d||!d?-0.5:d;
if(!f._loaded)return f.on("play",function(){
f.pos3d(b,c,d,e)
}),f;
if(0<=b||0>b){
if(f._webAudio){
var j=e?f._nodeById(e):f._activeNode();
j&&(f._pos3d=[b,c,d],j.panner.setPosition(b,c,d))
}
}else return f._pos3d;
return f
},fade:function(b,c,d,
e,f){
var j=this,m=Math.abs(b-c),n=b>c?"down":"up",m=m/0.01,q=d/m;
if(!j._loaded)return j.on("load",function(){
j.fade(b,c,d,e,f)
}),j;
j.volume(b,f);
for(var p=1;
p<=m;
p++)(function(){
var b=Math.round(1E3*(j._volume+("up"===n?0.01:-0.01)*p))/1E3;
setTimeout(function(){
j.volume(b,f);
b===c&&e&&e()
},q*p)
})()
},fadeIn:function(b,c,d){
return this.volume(0).play().fade(0,b,c,d)
},fadeOut:function(b,c,d,e){
var f=this;
return f.fade(f._volume,b,c,function(){
d&&d();
f.pause(e);
f.on("end")
},e)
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
var e;
this._webAudio?(e=this._setupAudioNode(),
b(e)):(this.load(),e=this._audioNode[this._audioNode.length-1],e.addEventListener("loadedmetadata",function(){
b(e)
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
b[d].connect(j);
b[d].panner=c.createPanner();
b[d].panner.setPosition(this._pos3d[0],this._pos3d[1],this._pos3d[2]);
b[d].panner.connect(b[d]);
return b[d]
},on:function(b,c){
var d=this["_on"+b];
if("function"===typeof c)d.push(c);
else for(var e=0;
e<d.length;
e++)c?
d[e].call(this,c):d[e].call(this);
return this
},off:function(b,c){
for(var d=this["_on"+b],e=c.toString(),f=0;
f<d.length;
f++)if(e===d[f].toString()){
d.splice(f,1);
break
}return this
},unload:function(){
for(var c=this._audioNode,d=0;
d<this._audioNode.length;
d++)c[d].paused||this.stop(c[d].id),this._webAudio?c[d].disconnect(0):c[d].src="";
c=p._howls.indexOf(this);
null!==c&&0<=c&&p._howls.splice(c,1);
delete b[this._src]
}
};
if(d)var u=function(b,c){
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
Howler:p,Howl:q
}
});
"undefined"!==typeof exports&&(exports.Howler=p,exports.Howl=q);
window.Howler=p;
window.Howl=q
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
if(b instanceof Array)for(var c=[],d=0,e=b.length;
d<e;
d++)c[d]=ig.copy(b[d]);
else for(d in c={

},b)c[d]=ig.copy(b[d]);
return c
},merge:function(b,c){
for(var d in c){
var e=c[d];
if("object"!=
typeof e||e instanceof HTMLElement||e instanceof ig.Class)b[d]=e;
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
for(var b=!1,c=0;
c<ig._loadQueue.length;
c++){
for(var d=ig._loadQueue[c],e=!0,f=0;
f<d.requires.length;
f++){
var j=d.requires[f];
ig.modules[j]?ig.modules[j].loaded||(e=!1):
(e=!1,ig._loadScript(j,d.name))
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
b.push(ig._loadQueue[c].name+" (requires: "+e.join(", ")+")")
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
ig.ua.winPhone=/Windows Phone/i.test(navigator.userAgent);
ig.ua.touchDevice="ontouchstart"in b||b.navigator.msMaxTouchPoints;
ig.ua.mobile=ig.ua.iOS||ig.ua.android||ig.ua.iOS6||ig.ua.winPhone||/mobile/i.test(navigator.userAgent)
},_initDOMReady:function(){
ig.modules["dom.ready"]?ig._execModules():(ig._boot(),ig.modules["dom.ready"]={
requires:[],loaded:!1,body:null
},ig._waitForOnload++,"complete"===document.readyState?ig._DOMReady():(document.addEventListener("DOMContentLoaded",
ig._DOMReady,!1),b.addEventListener("load",ig._DOMReady,!1)))
}
};
for(var c=["ms","moz","webkit","o"],d=0;
d<c.length&&!b.requestAnimationFrame;
d++)b.requestAnimationFrame=b[c[d]+"RequestAnimationFrame"];
if(b.requestAnimationFrame){
var e=1,f={

};
b.ig.setAnimation=function(c,d){
var j=e++;
f[j]=!0;
var l=function(){
f[j]&&(b.requestAnimationFrame(l,d),c())
};
b.requestAnimationFrame(l,d);
return j
};
b.ig.clearAnimation=function(b){
delete f[b]
}
}else b.ig.setAnimation=function(c){
return b.setInterval(c,1E3/60)
},
b.ig.clearAnimation=function(c){
b.clearInterval(c)
};
var j=!1,n=/xyz/.test(function(){
xyz
})?/\bparent\b/:/.*/;
b.ig.Class=function(){

};
var p=function(b){
var c=this.prototype,d={

},e;
for(e in b)"function"==typeof b[e]&&"function"==typeof c[e]&&n.test(b[e])?(d[e]=c[e],c[e]=function(b,c){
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
if(!j){
if(this.staticInstantiate){
var b=this.staticInstantiate.apply(this,
arguments);
if(b)return b
}for(var c in this)"object"==typeof this[c]&&(this[c]=ig.copy(this[c]));
this.init&&this.init.apply(this,arguments)
}return this
}var e=this.prototype;
j=!0;
var f=new this;
j=!1;
for(var r in c)f[r]="function"==typeof c[r]&&"function"==typeof e[r]&&n.test(c[r])?function(b,c){
return function(){
var d=this.parent;
this.parent=e[b];
var f=c.apply(this,arguments);
this.parent=d;
return f
}
}(r,c[r]):c[r];
d.prototype=f;
d.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=p;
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
var c=this.width*b,d=this.height*b,e=ig.$new("canvas");

e.width=this.width;
e.height=this.height;
e=e.getContext("2d");
e.drawImage(this.data,0,0,this.width,this.height,0,0,this.width,this.height);
var e=e.getImageData(0,0,this.width,this.height),f=ig.$new("canvas");
f.width=c;
f.height=d;
for(var j=f.getContext("2d"),n=j.getImageData(0,0,c,d),p=0;
p<d;
p++)for(var m=0;
m<c;
m++){
var q=4*(Math.floor(p/b)*this.width+Math.floor(m/b)),u=4*(p*c+m);
n.data[u]=e.data[q];
n.data[u+1]=e.data[q+1];
n.data[u+2]=e.data[q+2];
n.data[u+3]=e.data[q+3]
}j.putImageData(n,0,0);
this.data=
f
},draw:function(b,c,d,e,f,j){
if(this.loaded){
var n=ig.system.scale;
f=(f?f:this.width)*n;
j=(j?j:this.height)*n;
ig.system.context.drawImage(this.data,d?d*n:0,e?e*n:0,f,j,ig.system.getDrawPos(b),ig.system.getDrawPos(c),f,j);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,e,f,j,n){
f=f?f:e;
if(this.loaded&&!(e>this.width||f>this.height)){
var p=ig.system.scale,m=Math.floor(e*p),q=Math.floor(f*p),u=j?-1:1,l=n?-1:1;
if(j||n)ig.system.context.save(),ig.system.context.scale(u,l);
ig.system.context.drawImage(this.data,
Math.floor(d*e)%this.width*p,Math.floor(d*e/this.width)*f*p,m,q,ig.system.getDrawPos(b)*u-(j?m:0),ig.system.getDrawPos(c)*l-(n?q:0),m,q);
(j||n)&&ig.system.context.restore();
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
var c=ig.$new("canvas");
c.width=b.width;
c.height=b.height;
c=c.getContext("2d");
c.drawImage(b,0,0);
for(var c=c.getImageData(0,b.height-1,b.width,1),d=0,e=0,f=0;
f<b.width;
f++){
var j=4*f+3;
0!=c.data[j]?e++:0==c.data[j]&&e&&(this.widthMap.push(e),this.indices.push(f-e),d++,e=0)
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
var e=ig.prefix+b.replace(/[^\.]+$/,this.format.ext)+ig.nocache;
if(this.clips[b]){
if(c&&this.clips[b].length<ig.Sound.channels)for(c=this.clips[b].length;
c<ig.Sound.channels;
c++){
var f=new Audio(e);
f.load();

this.clips[b].push(f)
}return this.clips[b][0]
}var j=new Audio(e);
d&&(j.addEventListener("canplaythrough",function p(c){
j.removeEventListener("canplaythrough",p,!1);
d(b,!0,c)
},!1),j.addEventListener("error",function(c){
d(b,!0,c)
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
fps:30,width:320,height:240,realWidth:320,realHeight:240,scale:1,tick:0,animationId:0,newGameClass:null,running:!1,delegate:null,clock:null,canvas:null,context:null,init:function(b,c,d,e,f){
this.fps=c;
this.clock=new ig.Timer;
this.canvas=ig.$(b);
this.resize(d,e,f);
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
ig.system.canvas,d=0,e=0;
null!=c;
)d+=c.offsetLeft,e+=c.offsetTop,c=c.offsetParent;
var c=b.pageX,f=b.pageY;
b.touches&&(c=b.touches[0].clientX,f=b.touches[0].clientY);
this.mouse.x=(c-d)/ig.system.scale;
this.mouse.y=(f-e)/ig.system.scale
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
var d=ig.$(b),e=this;
d.addEventListener("touchstart",function(b){
e.touchStart(b,c)
},!1);
d.addEventListener("touchend",function(b){
e.touchEnd(b,c)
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

ig.module("impact.impact").requires("dom.ready","impact.loader","impact.system","impact.input","impact.sound").defines(function(){
ig.main=function(b,c,d,e,f,j,n){
ig.system=new ig.System(b,d,e,f,j||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
(new (n||ig.Loader)(c,ig.resources)).load()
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
},frame:0,tile:0,loopCount:0,alpha:1,angle:0,init:function(b,c,d,e){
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
},addAnim:function(b,c,d,e){
if(!this.animSheet)throw"No animSheet to add the animation "+b+" to.";
c=new ig.Animation(this.animSheet,c,d,e);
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
},getNewVelocity:function(b,c,d,e){
return c?(b+c*ig.system.tick).limit(-e,e):d?(c=d*ig.system.tick,0<b-c?b-c:0>b+c?b+c:0):b.limit(-e,e)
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
var e=
b.pos.x+b.size.x-c.pos.x;
d?(d.vel.x=-d.vel.x*d.bounciness+(b===d?c:b).vel.x,c=ig.game.collisionMap.trace(d.pos.x,d.pos.y,d==b?-e:e,0,d.size.x,d.size.y),d.pos.x=c.pos.x):(d=(b.vel.x-c.vel.x)/2,b.vel.x=-d,c.vel.x=d,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,-e/2,0,b.size.x,b.size.y),b.pos.x=Math.floor(d.pos.x),b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,e/2,0,c.size.x,c.size.y),c.pos.x=Math.ceil(b.pos.x))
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
}else ig.game.gravity&&(c.standing||0<b.vel.y)?(d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,0,-(b.pos.y+b.size.y-c.pos.y),b.size.x,b.size.y),b.pos.y=d.pos.y,0<b.bounciness&&b.vel.y>b.minBounceVelocity?b.vel.y*=-b.bounciness:(b.standing=!0,b.vel.y=0)):(d=
(b.vel.y-c.vel.y)/2,b.vel.y=-d,c.vel.y=d,f=c.vel.x*ig.system.tick,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,f,-e/2,b.size.x,b.size.y),b.pos.y=d.pos.y,b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,0,e/2,c.size.x,c.size.y),c.pos.y=b.pos.y)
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
var d=Math.floor(b/this.tilesize),e=Math.floor(c/this.tilesize);
return 0<=d&&d<this.width&&0<=e&&e<this.height?this.data[e][d]:0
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
lastSlope:1,tiledef:null,init:function(b,c,f){
this.parent(b,c);
this.tiledef=f||ig.CollisionMap.defaultTileDef;
for(var j in this.tiledef)j|0>this.lastSlope&&(this.lastSlope=j|0)
},trace:function(b,c,f,j,n,p){
var m={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},q=Math.ceil(Math.max(Math.abs(f),Math.abs(j))/this.tilesize);
if(1<q)for(var u=f/q,l=j/q,r=0;
r<q&&(u||l)&&!(this._traceStep(m,
b,c,u,l,n,p,f,j,r),b=m.pos.x,c=m.pos.y,m.collision.x&&(f=u=0),m.collision.y&&(j=l=0),m.collision.slope);
r++);
else this._traceStep(m,b,c,f,j,n,p,f,j,0);
return m
},_traceStep:function(b,c,f,j,n,p,m,q,u,l){
b.pos.x+=j;
b.pos.y+=n;
var r=0;
if(j){
var v=0<j?p:0,E=0>j?this.tilesize:0,r=Math.max(Math.floor(f/this.tilesize),0),I=Math.min(Math.ceil((f+m)/this.tilesize),this.height);
j=Math.floor((b.pos.x+v)/this.tilesize);
var C=Math.floor((c+v)/this.tilesize);
if(0<l||j==C||0>C||C>=this.width)C=-1;
if(0<=j&&j<this.width)for(var B=
r;
B<I&&!(-1!=C&&(r=this.data[B][C],1<r&&r<=this.lastSlope&&this._checkTileDef(b,r,c,f,q,u,p,m,C,B)));
B++)if(r=this.data[B][j],1==r||r>this.lastSlope||1<r&&this._checkTileDef(b,r,c,f,q,u,p,m,j,B)){
if(1<r&&r<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=r;
c=b.pos.x=j*this.tilesize-v+E;
q=0;
break
}
}if(n){
v=0<n?m:0;
n=0>n?this.tilesize:0;
r=Math.max(Math.floor(b.pos.x/this.tilesize),0);
E=Math.min(Math.ceil((b.pos.x+p)/this.tilesize),this.width);
B=Math.floor((b.pos.y+v)/this.tilesize);

I=Math.floor((f+v)/this.tilesize);
if(0<l||B==I||0>I||I>=this.height)I=-1;
if(0<=B&&B<this.height)for(j=r;
j<E&&!(-1!=I&&(r=this.data[I][j],1<r&&r<=this.lastSlope&&this._checkTileDef(b,r,c,f,q,u,p,m,j,I)));
j++)if(r=this.data[B][j],1==r||r>this.lastSlope||1<r&&this._checkTileDef(b,r,c,f,q,u,p,m,j,B)){
if(1<r&&r<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=r;
b.pos.y=B*this.tilesize-v+n;
break
}
}
},_checkTileDef:function(b,c,f,j,n,p,m,q,u,l){
var r=this.tiledef[c];
if(!r)return!1;
c=(r[2]-
r[0])*this.tilesize;
var v=(r[3]-r[1])*this.tilesize,E=r[4];
m=f+n+(0>v?m:0)-(u+r[0])*this.tilesize;
q=j+p+(0<c?q:0)-(l+r[1])*this.tilesize;
if(0<c*q-v*m){
if(0>n*-v+p*c)return E;
u=Math.sqrt(c*c+v*v);
l=v/u;
u=-c/u;
var I=m*l+q*u,r=l*I,I=u*I;
if(r*r+I*I>=n*n+p*p)return E||0.5>c*(q-p)-v*(m-n);
b.pos.x=f+n-r;
b.pos.y=j+p-I;
b.collision.slope={
x:c,y:v,nx:l,ny:u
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
var b=this.width*this.tilesize*ig.system.scale,c=this.height*this.tilesize*ig.system.scale,d=Math.ceil(b/this.chunkSize),e=Math.ceil(c/this.chunkSize);
this.preRenderedChunks=[];
for(var f=0;
f<e;
f++){
this.preRenderedChunks[f]=[];
for(var j=0;
j<d;
j++)this.preRenderedChunks[f][j]=this.preRenderChunk(j,f,j==d-1?b-j*this.chunkSize:this.chunkSize,f==e-1?c-f*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,
c,d,e){
var f=d/this.tilesize/ig.system.scale+1,j=e/this.tilesize/ig.system.scale+1,n=b*this.chunkSize/ig.system.scale%this.tilesize,p=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var m=ig.$new("canvas");
m.width=d;
m.height=e;
d=ig.system.context;
ig.system.context=m.getContext("2d");
for(e=0;
e<f;
e++)for(var q=0;
q<j;
q++)if(e+b<this.width&&q+c<this.height){
var u=this.data[q+c][e+b];

u&&this.tiles.drawTile(e*this.tilesize-n,q*this.tilesize-p,u-1,this.tilesize)
}ig.system.context=d;
return m
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
this.repeat&&(b%=this.width*this.tilesize*ig.system.scale,c%=this.height*this.tilesize*ig.system.scale);
var d=Math.max(Math.floor(b/
this.chunkSize),0),e=Math.max(Math.floor(c/this.chunkSize),0),f=Math.ceil((b+ig.system.realWidth)/this.chunkSize),j=Math.ceil((c+ig.system.realHeight)/this.chunkSize),n=this.preRenderedChunks[0].length,p=this.preRenderedChunks.length;
this.repeat||(f=Math.min(f,n),j=Math.min(j,p));
for(var m=0;
e<j;
e++){
for(var q=0,u=d;
u<f;
u++){
var l=this.preRenderedChunks[e%p][u%n],r=-b+u*this.chunkSize-q,v=-c+e*this.chunkSize-m;
ig.system.context.drawImage(l,r,v);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle=
"#f0f",ig.system.context.strokeRect(r,v,this.chunkSize,this.chunkSize));
this.repeat&&l.width<this.chunkSize&&r+l.width<ig.system.realWidth&&(q=this.chunkSize-l.width,f++)
}this.repeat&&l.height<this.chunkSize&&v+l.height<ig.system.realHeight&&(m=this.chunkSize-l.height,j++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),e=(this.scroll.y/this.tilesize).toInt(),f=this.scroll.x%this.tilesize,j=this.scroll.y%this.tilesize,n=-f-this.tilesize,f=ig.system.width+this.tilesize-
f,p=ig.system.height+this.tilesize-j,m=-1,j=-j-this.tilesize;
j<p;
m++,j+=this.tilesize){
var q=m+e;
if(q>=this.height||0>q){
if(!this.repeat)continue;
q=0<q?q%this.height:(q+1)%this.height+this.height-1
}for(var u=-1,l=n;
l<f;
u++,l+=this.tilesize){
b=u+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=0<b?b%this.width:(b+1)%this.width+this.width-1
}if(b=this.data[q][b])(c=this.anims[b-1])?c.draw(l,j):this.tiles.drawTile(l,j,b-1,this.tilesize)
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
var e=new ig.BackgroundMap(d.tilesize,d.data,d.tilesetName);
e.anims=this.backgroundAnims[d.tilesetName]||{

};
e.repeat=d.repeat;
e.distance=d.distance;
e.foreground=!!d.foreground;
e.preRender=!!d.preRender;
e.name=
d.name;
this.backgroundMaps.push(e)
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
var e=new ig.BackgroundMap(d.tilesize,d.data,d.tilesetName);

e.anims=this.backgroundAnims[d.tilesetName]||{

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
},
getEntitiesByType:function(b){
b="string"===typeof b?ig.global[b]:b;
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
if(!(d.type==ig.Entity.TYPE.NONE&&d.checkAgainst==ig.Entity.TYPE.NONE&&d.collides==ig.Entity.COLLIDES.NEVER))for(var e=
{

},f=Math.floor(d.pos.y/this.cellSize),j=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,n=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,p=Math.floor(d.pos.x/this.cellSize);
p<j;
p++)for(var m=f;
m<n;
m++)if(b[p])if(b[p][m]){
for(var q=b[p][m],u=0;
u<q.length;
u++)d.touches(q[u])&&!e[q[u].id]&&(e[q[u].id]=!0,ig.Entity.checkPair(d,q[u]));
q.push(d)
}else b[p][m]=[d];
else b[p]={

},b[p][m]=[d]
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
var e=b.options[d];
c.addOption(new ig.DebugOption(e.name,e.object,e.property))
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
e=!1;
for(d=1;
d<this.panelMenu.childNodes.length;
d++){
var f=this.panelMenu.childNodes[d];
if(f.textContent>c.label){
this.panelMenu.insertBefore(b,f);
e=!0;
break
}
}e||this.panelMenu.appendChild(b)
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
},_debugDrawLine:function(b,c,d,e,f){
ig.system.context.strokeStyle=b;
ig.system.context.lineWidth=1;
ig.system.context.beginPath();
ig.system.context.moveTo(ig.system.getDrawPos(c-ig.game.screen.x),ig.system.getDrawPos(d-ig.game.screen.y));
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
var c=this.maps[b],d=new ig.DebugPanel(b,"Layer "+b),e=new ig.$new("strong");
e.textContent=b+": "+c.tiles.path;
d.container.appendChild(e);
d.addOption(new ig.DebugOption("Enabled",c,"enabled"));
d.addOption(new ig.DebugOption("Pre Rendered",c,"preRender"));
d.addOption(new ig.DebugOption("Show Chunks",c,"debugChunks"));
this.generateMiniMap(d,c,b);
this.addPanel(d)
}
}
},generateMiniMap:function(b,c,d){
var e=ig.system.scale,f=ig.$new("canvas"),
j=f.getContext("2d"),n=c.tiles.width*e,p=c.tiles.height*e,m=n/c.tilesize;
j.drawImage(c.tiles.data,0,0,n,p,0,0,m,p/c.tilesize);
j=ig.$new("canvas");
j.width=c.width*e;
j.height=c.height*e;
var q=j.getContext("2d");
ig.game.clearColor&&(q.fillStyle=ig.game.clearColor,q.fillRect(0,0,n,p));
for(p=n=0;
p<c.width;
p++)for(var u=0;
u<c.height;
u++)(n=c.data[u][p])&&q.drawImage(f,Math.floor((n-1)*e%m),Math.floor((n-1)*e/m)*e,e,e,p*e,u*e,e,e);
f=ig.$new("div");
f.className="ig_debug_map_container";
f.style.width=c.width*
e+"px";
f.style.height=c.height*e+"px";
m=ig.$new("div");
m.className="ig_debug_map_screen";
m.style.width=ig.system.width/c.tilesize*e-2+"px";
m.style.height=ig.system.height/c.tilesize*e-2+"px";
this.mapScreens[d]=m;
f.appendChild(j);
f.appendChild(m);
b.container.appendChild(f)
},afterRun:function(){
for(var b=ig.system.scale,c=0;
c<this.maps.length;
c++){
var d=this.maps[c],e=this.mapScreens[c];
if(d&&e){
var f=d.scroll.x/d.tilesize,j=d.scroll.y/d.tilesize;
d.repeat&&(f%=d.width,j%=d.height);
e.style.left=f*b+
"px";
e.style.top=j*b+"px"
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
var e=ig.$new("span");
e.className="ig_debug_legend_color";
e.style.backgroundColor=d;
var f=ig.$new("span");
f.className="ig_debug_legend_number";
f.appendChild(document.createTextNode("0"));
var j=ig.$new("span");
j.className="ig_debug_legend";
j.appendChild(e);
j.appendChild(document.createTextNode(c+" ("));
j.appendChild(f);
j.appendChild(document.createTextNode("ms)"));
this.container.appendChild(j);
this.clocks[b]={
description:c,color:d,current:0,start:Date.now(),avg:0,html:f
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
var e=this.clocks[d];
e.html.textContent=e.avg.toFixed(2);
if(e.color&&0<e.current){
this.ctx.fillStyle=e.color;
var f=e.current*this.msHeight,c=c-f;
this.ctx.fillRect(b,c,1,f);
e.current=0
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
splashDesktop:new ig.Image("media/graphics/splash/desktop/cover.jpg"),splashMobile:new ig.Image("media/graphics/splash/mobile/cover.jpg"),loadingBar:new ig.Image("media/graphics/splash/shared/loading.png"),loadingBg:new ig.Image("media/graphics/splash/shared/loading_bg.png"),init:function(b,c){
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
var b=ig.system.scale,c,d,e,f;
ig.ua.mobile?(c=452,d=63,e=0.5*ig.system.width-c/2,f=ig.system.height-d-21,this.splashMobile.draw(0,0)):(c=452,d=63,e=0.5*ig.system.width-c/2,f=ig.system.height-d-19,this.splashDesktop.draw(0,0));
this.loadingBg.draw(e*b,f*b,0,0,c,d);
this.loadingBar.draw(e*
b,f*b,0,0,c*b*this._drawStatus,d*b)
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

},n={

},p=0,m=!1,q=!1,u=!1;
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
p=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
q=!0;
m=new ig.Timer;
for(var d in c)this.initEnd(d,c,j);
for(d in j)this.initStart(d,j,b,f),this.initDelta(d,n,b,j)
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
if(!q)return!1;
if(this.delay){
if(m.delta()<this.delay)return;
this.delay=0;
m.reset()
}if(this.paused||this.complete)return!1;
var c=(m.delta()+p)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in n)this.propUpdate(property,b,f,n,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
u&&u.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in f)this.propSet(property,f,b);
p=0;
m.reset();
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
for(property in j)this.initDelta(property,n,b,j);
p=0;
m.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
p+=m.delta()
};
this.resume=function(){
this.paused=
!1;
m.reset()
};
this.stop=function(b){
b&&(this.loop=this.complete=this.paused=!1,p+=d,this.update());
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
ig.module("plugins.jukebox").defines(function(){
ig.Jukebox=ig.Class.extend({
init:function(){
this.player=new jukebox.Player({
resources:["media/audio/game/bgm-m.mp3","media/audio/game/bgm-m.ogg"],autoplay:"music",spritemap:{
music:{
start:0,end:30.541,loop:!0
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
c,d,e){
var f=ig.$new("div");
f.id=b;
document.body.appendChild(f);
$("#"+f.id).css("float","left");
$("#"+f.id).css("position","absolute");
if(ig.ua.mobile){
var j=window.innerHeight/mobileHeight,n=window.innerWidth/mobileWidth;
$("#"+f.id).css("left",this.pos.x*n);
$("#"+f.id).css("top",this.pos.y*j);
$("#"+f.id).css("width",this.size.x*n);
$("#"+f.id).css("height",this.size.y*j)
}else j=w/2-destW/2,n=h/2-destH/2,console.log(j,n),$("#"+f.id).css("left",j+this.pos.x*multiplier),$("#"+f.id).css("top",n+this.pos.y*
multiplier),$("#"+f.id).css("width",this.size.x*multiplier),$("#"+f.id).css("height",this.size.y*multiplier);
e?$("#"+f.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+f.id).html("<a href='"+c+"'><img style='width:100%;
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
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"branding/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,e){
var f=ig.$new("div");
f.id=b;
document.body.appendChild(f);
$("#"+f.id).css("float","left");
$("#"+f.id).css("position","absolute");
if(ig.ua.mobile){
var j=window.innerHeight/mobileHeight,n=window.innerWidth/mobileWidth;

$("#"+f.id).css("left",this.pos.x*n);
$("#"+f.id).css("top",this.pos.y*j);
$("#"+f.id).css("width",this.size.x*n);
$("#"+f.id).css("height",this.size.y*j)
}else j=w/2-destW/2,n=h/2-destH/2,console.log(j,n),$("#"+f.id).css("left",j+this.pos.x*multiplier),$("#"+f.id).css("top",n+this.pos.y*multiplier),$("#"+f.id).css("width",this.size.x*multiplier),$("#"+f.id).css("height",this.size.y*multiplier);
e?$("#"+f.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):
$("#"+f.id).html("<a href='"+c+"'><img style='width:100%;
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
gravityFactor:0,animSheet:new ig.AnimationSheet("media/graphics/game/shared/home/button-moregames.png",148,68),size:{
x:148,y:68
},zIndex:900,shownPos:{
x:0,y:0
},hiddenPos:{
x:0,y:0
},divLayerName:"more-games",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.anims.idle=new ig.Animation(this.animSheet,1,[0]);
this.currentAnim=this.anims.idle;
this.shownPos.x=
b;
this.shownPos.y=c;
this.hiddenPos.x=-(this.size.x+2*this.offset.x);
this.hiddenPos.y=c
},ready:function(){
setTimeout(this.spawnDiv(),5)
},show:function(b){
null!=b&&0>=b?(this.pos.x=this.shownPos.x,this.pos.y=this.shownPos.y):(null==b&&(b=0.5),this.pos.x=this.hiddenPos.x,this.pos.y=this.hiddenPos.y,this.tween({
pos:this.shownPos
},b,{
easing:ig.Tween.Easing.Elastic.EaseOut,entity:this,onComplete:this.showEnd
}).start())
},showEnd:function(){
this.entity.spawnDiv()
},hide:function(b){
null!=b&&0>=b?(this.pos.x=
this.hiddenPos.x,this.pos.y=this.hiddenPos.y):(null==b&&(b=0.5),this.pos.x=this.shownPos.x,this.pos.y=this.shownPos.y,this.tween({
pos:this.hiddenPos
},b,{
easing:ig.Tween.Easing.Elastic.EaseIn
}).start(),ig.game.hideOverlay([this.divLayerName]),this.canSpawnDiv=!1)
},spawnDiv:function(){
if(!this.canSpawnDiv)if(this.canSpawnDiv=!0,_SETTINGS.MoreGames.Enabled){
var b;
this.divLayerName?b=this.divLayerName:this.divLayerName=b="more-games";
this.checkClickableLayer(b,_SETTINGS.MoreGames.Link,!0)
}else this.kill()
},
doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==b)return!0;
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,e){
var f=ig.$new("div");
f.id=b;
document.body.appendChild(f);
$("#"+f.id).css("float","left");
$("#"+f.id).css("position","absolute");

if(ig.ua.mobile){
var j=window.innerHeight/mobileHeight,n=window.innerWidth/mobileWidth;
$("#"+f.id).css("left",this.pos.x*n);
$("#"+f.id).css("top",this.pos.y*j);
$("#"+f.id).css("width",this.size.x*n);
$("#"+f.id).css("height",this.size.y*j)
}else j=document.getElementById("game").offsetLeft,n=document.getElementById("game").offsetTop,$("#"+f.id).css("left",j+this.pos.x*multiplier),$("#"+f.id).css("top",n+this.pos.y*multiplier),$("#"+f.id).css("width",this.size.x*multiplier),$("#"+f.id).css("height",
this.size.y*multiplier);
e?$("#"+f.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+f.id).html("<a href='"+c+"'><img style='width:100%;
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
ig.game.kittyopeningSound.play()
}catch(b){
console.log(b)
}
}else ig.game.director.nextLevel(),
ig.system.context.globalAlpha=1,ig.game.playBackgroundMusic(),this.kill()
},update:function(){
this.parent();
this.updateKittyOpening()
},draw:function(){
this.parent();
ig.global.wm||(this.nextLevelTimer&&0>this.nextLevelTimer.delta()&&(ig.system.context.globalAlpha=-this.nextLevelTimer.delta()),this.drawKittyOpening())
},updateKittyOpening:function(){
this.initTimer&&0<this.initTimer.delta()&&(this.initTimer=null,this.kittyTimer=new ig.Timer(0.15));
this.kittyTimer&&0<this.kittyTimer.delta()&&(7>this.kittyAnim?
(this.kittyAnim++,this.kittyTimer.reset()):(this.kittyTimer=null,this.nextLevelTimer=new ig.Timer(2)));
this.nextLevelTimer&&0<this.nextLevelTimer.delta()&&(this.nextLevelTimer=null,ig.game.director.nextLevel(),ig.system.context.globalAlpha=1,ig.game.playBackgroundMusic())
},drawKittyOpening:function(){
var b=ig.system.context.createLinearGradient(0,0,0,ig.system.height);
b.addColorStop(0,"#ffed94");
b.addColorStop(1,"#ffcd85");
ig.system.context.fillStyle=b;
ig.system.context.fillRect(0,0,ig.system.width,
ig.system.height);
this.kittyImage.drawTile(ig.system.width/2-this.kittyImage.width/8,ig.system.height/2-this.kittyImage.height/4,this.kittyAnim,218,325);
this.kittyTitleImage.drawTile(ig.system.width/2-this.kittyTitleImage.width/2,ig.system.height/2+this.kittyImage.height/4+10,this.kittyAnim,380,37);
ig.system.context.globalAlpha=1
}
})
});
ig.baked=!0;

ig.module("game.entities.pointer").requires("impact.entity").defines(function(){
EntityPointer=ig.Entity.extend({
type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,isClicking:!1,selectedItem:null,firstClick:!1,isReleased:!1,hoveringItem:null,objectArray:[],ignorePause:!0,zIndex:2E4,firstClickObject:null,check:function(b){
this.objectArray.push(b)
},clickObject:function(b){
this.firstClick&&!this.isReleased&&(b==this.firstClickObject?"function"==typeof b.clicking&&b.clicking():this.touches(this.firstClickObject)?
"function"==typeof this.firstClickObject.clicking&&this.firstClickObject.clicking():("function"==typeof this.firstClickObject.lostPointer&&this.firstClickObject.lostPointer(),this.firstClickObject=null,this.firstClick=!1));
this.isClicking&&!this.firstClick&&("function"==typeof b.clicked&&b.clicked(),this.firstClick=!0,this.firstClickObject=b);
this.isReleased&&("function"==typeof b.released&&b.released(),this.firstClickObject=null,this.firstClick=!1)
},reset:function(){
this.firstClickObject=null;
this.firstClick=
!1
},refreshPos:function(){
if(ig.ua.mobile){
var b=window.innerHeight/mobileHeight;
this.pos.x=ig.input.mouse.x/(window.innerWidth/mobileWidth)-this.size.x/2+ig.game.screen.x;
this.pos.y=ig.input.mouse.y/b-this.size.y/2
}else this.pos.x=ig.input.mouse.x/multiplier-this.size.x/2+ig.game.screen.x,this.pos.y=ig.input.mouse.y/multiplier-this.size.y/2
},update:function(){
this.refreshPos();
var b=null,c=-1;
for(a=this.objectArray.length-1;
-1<a;
a--)this.objectArray[a].zIndex>c&&(c=this.objectArray[a].zIndex,b=this.objectArray[a]);

null!=b?(null!=this.hoveringItem&&"function"==typeof this.hoveringItem.idle&&this.hoveringItem!=b&&this.hoveringItem.idle(),this.hoveringItem=b,this.clickObject(b),this.objectArray=[]):(null!=this.hoveringItem&&"function"==typeof this.hoveringItem.idle&&(this.hoveringItem.idle(),this.hoveringItem=null),this.firstClick&&!this.isReleased&&null!=this.firstClickObject&&("function"==typeof this.firstClickObject.lostPointer&&this.firstClickObject.lostPointer(),this.firstClickObject=null,this.firstClick=
!1));
this.isClicking=ig.input.pressed("click");
this.isReleased=ig.input.released("click")
}
})
});
ig.baked=!0;
ig.module("game.entities.pointer-selector").requires("game.entities.pointer").defines(function(){
EntityPointerSelector=EntityPointer.extend({
zIndex:2E4,_wmDrawBox:!0,_wmBoxColor:"rgba(0, 0, 255, 0.7)",size:{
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
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,e){
var f=ig.$new("div");
f.id=b;
document.body.appendChild(f);
$("#"+f.id).css("float","left");
$("#"+f.id).css("width",this.size.x*multiplier);
$("#"+f.id).css("height",this.size.y*multiplier);
$("#"+f.id).css("position","absolute");
var j=w/2-destW/2,n=h/2-destH/2;

w==mobileWidth?($("#"+f.id).css("left",this.pos.x),$("#"+f.id).css("top",this.pos.y)):($("#"+f.id).css("left",j+this.pos.x*multiplier),$("#"+f.id).css("top",n+this.pos.y*multiplier));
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
ig.module("game.levels.opening").requires("impact.image","game.entities.opening-kitty").defines(function(){
LevelOpening={
entities:[{
type:"EntityOpeningKitty",x:448,y:168
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.charselect-selectbox").requires("impact.entity").defines(function(){
EntityCharselectSelectbox=ig.Entity.extend({
zIndex:850,type:ig.Entity.TYPE.B,animSheets:[new ig.AnimationSheet("media/graphics/game/shared/charselect/char0.png",209,209),new ig.AnimationSheet("media/graphics/game/shared/charselect/char1.png",209,209),new ig.AnimationSheet("media/graphics/game/shared/charselect/char2.png",209,209),new ig.AnimationSheet("media/graphics/game/shared/charselect/char3.png",209,
209),new ig.AnimationSheet("media/graphics/game/shared/charselect/char4.png",209,209)],size:{
x:189,y:189
},offset:{
x:10,y:10
},shownPos:{
x:0,y:0
},hiddenPos:{
x:0,y:0
},control:null,gridPlaceholder:null,chartype:-1,order:-1,gridPos:{
x:0,y:0
},init:function(b,c,d){
this.parent(b,c,d);
this.shownPos.x=b;
this.shownPos.y=c;
this.hiddenPos.x=b;
this.hiddenPos.y=ig.system.width+c
},ready:function(){
this.control=ig.game.getEntitiesByType(EntityHomeControl)[0]
},show:function(b){
null!=b&&0>=b?(this.pos.x=this.shownPos.x,
this.pos.y=this.shownPos.y):(null==b&&(b=0.5),this.pos.x=this.hiddenPos.x,this.pos.y=this.hiddenPos.y,this.tween({
pos:this.shownPos
},b,{
easing:ig.Tween.Easing.Elastic.EaseOut
}).start())
},hide:function(b){
this.shownPos.x=this.pos.x;
this.shownPos.y=this.pos.y;
this.hiddenPos.x=this.pos.x;
this.hiddenPos.y=ig.system.height+this.pos.y;
null!=b&&0>=b?(this.pos.x=this.hiddenPos.x,this.pos.y=this.hiddenPos.y):(null==b&&(b=0.5),this.pos.x=this.shownPos.x,this.pos.y=this.shownPos.y,this.tween({
pos:this.hiddenPos
},
b,{
easing:ig.Tween.Easing.Elastic.EaseIn
}).start())
},clicked:function(){
this.gridPlaceholder.clicked()
},released:function(){
if(this.gridPlaceholder&&this.gridPlaceholder.dragTimer&&1>this.gridPlaceholder.dragTimer.delta()&&-10<this.gridPlaceholder.draggedAmount&&10>this.gridPlaceholder.draggedAmount){
this.control&&this.control.selectCharacterType(this.chartype);
try{
ig.game.clickSound.play()
}catch(b){
console.log(b)
}
}this.gridPlaceholder.released()
},setChartype:function(b){
0>b?(this.chartype=-1,this.currentAnim=
null):b<this.animSheets.length&&(this.chartype=b,this.currentAnim=new ig.Animation(this.animSheets[b],1,[0]))
},setGridPlaceholder:function(b){
this.gridPlaceholder=b
},slideX:function(b,c){
null==c&&(c=0.5);
var d={
x:0,y:0
};
d.x=this.shownPos.x+b;
d.y=this.shownPos.y;
0==c?this.pos=d:this.tween({
pos:d
},c,{
easing:ig.Tween.Easing.Linear.EaseNone
}).start()
},slideY:function(b,c){
null==c&&(c=0.5);
var d={
x:0,y:0
};
d.x=this.shownPos.x;
d.y=this.shownPos.y+b;
0==c?this.pos=d:this.tween({
pos:d
},c,{
easing:ig.Tween.Easing.Linear.EaseNone
}).start()
}
})
});

ig.baked=!0;

ig.module("game.entities.charselect-selection-placeholder").requires("impact.entity","game.entities.charselect-selectbox").defines(function(){
EntityCharselectSelectionPlaceholder=ig.Entity.extend({
zIndex:500,_wmDrawBox:!0,_wmScalable:!0,size:{
x:200,y:200
},type:ig.Entity.TYPE.B,shownPos:{
x:0,y:0
},hiddenPos:{
x:0,y:0
},control:null,pointer:null,innerOffset:{
x:0,y:0
},entityGrid:null,padding:{
x:10,y:10
},maxRows:0,maxCols:0,scrollX:!1,scrollY:!0,itemSize:{
x:1,y:1
},itemOrder:[0,1,2,3,4],scrollAmount:0,maxScrollAmount:0,
dragTimer:null,dragFrom:{
x:0,y:0
},draggedAmount:0,init:function(b,c,d){
this.parent(b,c,d);
this.shownPos.x=b;
this.shownPos.y=c;
this.hiddenPos.x=b;
this.hiddenPos.y=ig.system.height+this.offset.y;
this.itemSize.x=209;
this.itemSize.y=209;
ig.global.wm||this.spawnSelectboxes()
},ready:function(){
this.control=ig.game.getEntitiesByType(EntityHomeControl)[0];
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},update:function(){
this.parent();
this.dragged()
},show:function(b){
if(this.entityGrid)for(var c=
0;
c<this.entityGrid.length;
c++)for(var d=0;
d<this.entityGrid[c].length;
d++)this.entityGrid[c][d].show(b);
null!=b&&0>=b?(this.pos.x=this.shownPos.x,this.pos.y=this.shownPos.y,this.stopTweens(!1)):(null==b&&(b=0.5),this.pos.x=this.hiddenPos.x,this.pos.y=this.hiddenPos.y,this.tween({
pos:this.shownPos
},b,{
easing:ig.Tween.Easing.Elastic.EaseOut
}).start())
},hide:function(b){
if(this.entityGrid)for(var c=0;
c<this.entityGrid.length;
c++)for(var d=0;
d<this.entityGrid[c].length;
d++)this.entityGrid[c][d].hide(b);

null!=b&&0>=b?(this.pos.x=this.hiddenPos.x,this.pos.y=this.hiddenPos.y,this.stopTweens(!1)):(null==b&&(b=0.5),this.pos.x=this.shownPos.x,this.pos.y=this.shownPos.y,this.tween({
pos:this.hiddenPos
},b,{
easing:ig.Tween.Easing.Elastic.EaseIn
}).start())
},spawnSelectboxes:function(){
if(this.itemOrder&&this.itemOrder.length&&(this.itemSize&&this.itemSize.x&&this.itemSize.y)&&(this.maxCols=Math.floor((this.size.x+this.padding.x)/(this.itemSize.x+this.padding.x)),this.maxRows=Math.floor((this.size.y+this.padding.y)/
(this.itemSize.y+this.padding.y)),!(0==this.maxCols||0==this.maxRows))){
var b=this.maxRows*this.itemSize.y+(this.maxRows-1)*this.padding.y;
this.innerOffset.x=(this.size.x-(this.maxCols*this.itemSize.x+(this.maxCols-1)*this.padding.x))/2;
this.innerOffset.y=(this.size.y-b)/2;
this.entityGrid=[];
b=0;
this.scrollX&&this.scrollY&&(this.scrollX=!1);
if(this.scrollY||!this.scrollX&&!this.scrollY)for(var c=0;
c<this.maxRows;
c++){
for(var d=this.pos.y+this.innerOffset.y+c*(this.itemSize.y+this.padding.y),e=[],
f=0;
f<this.maxCols;
f++){
var j=this.pos.x+this.innerOffset.x+f*(this.itemSize.x+this.padding.x),n=ig.game.spawnEntity(EntityCharselectSelectbox,j,d);
n.setChartype(this.itemOrder[b]);
n.setGridPlaceholder(this);
b+=1;
e.push(n);
if(b>=this.itemOrder.length)break
}this.entityGrid.push(e);
if(b>=this.itemOrder.length)break
}else if(this.scrollX)for(f=0;
f<this.maxCols;
f++){
j=this.pos.x+this.innerOffset.x+f*(this.itemSize.x+this.padding.x);
e=[];
for(c=0;
c<this.maxRows&&!(d=this.pos.y+this.innerOffset.y+c*(this.itemSize.y+
this.padding.y),n=ig.game.spawnEntity(EntityCharselectSelectbox,j,d),n.setChartype(this.itemOrder[b]),n.setGridPlaceholder(this),b+=1,e.push(n),b>=this.itemOrder.length);
c++);
this.entityGrid.push(e);
if(b>=this.itemOrder.length)break
}if(b<this.itemOrder.length)if(this.scrollY){
for(var p=Math.ceil(this.itemOrder.length/this.maxCols),c=Math.floor(b/this.maxCols);
c<p;
c++){
d=this.pos.y+this.innerOffset.y+c*(this.itemSize.y+this.padding.y);
e=[];
for(f=0;
f<this.maxCols&&!(j=this.pos.x+this.innerOffset.x+
f*(this.itemSize.x+this.padding.x),n=ig.game.spawnEntity(EntityCharselectSelectbox,j,d),n.setChartype(this.itemOrder[b]),n.setGridPlaceholder(this),b+=1,e.push(n),b>=this.itemOrder.length);
f++);
this.entityGrid.push(e);
if(b>=this.itemOrder.length)break
}this.maxScrollAmount=(this.itemSize.y+this.padding.y)*(p-this.maxRows)
}else if(this.scrollX){
p=Math.ceil(this.itemOrder.length/this.maxRows);
for(f=Math.floor(b/this.maxRows);
f<p;
f++){
j=this.pos.x+this.innerOffset.x+f*(this.itemSize.x+this.padding.x);

e=[];
for(c=0;
c<this.maxRows&&!(d=this.pos.y+this.innerOffset.y+c*(this.itemSize.y+this.padding.y),n=ig.game.spawnEntity(EntityCharselectSelectbox,j,d),n.setChartype(this.itemOrder[b]),n.setGridPlaceholder(this),b+=1,e.push(n),b>=this.itemOrder.length);
c++);
this.entityGrid.push(e);
if(b>=this.itemOrder.length)break
}this.maxScrollAmount=(this.itemSize.x+this.padding.x)*(p-this.maxCols)
}
}
},pageDown:function(b,c){
b||(this.scrollY?b=this.itemSize.y+this.padding.y:this.scrollX&&(b=this.itemSize.x+this.padding.x));

this.scrollAmount+=b;
0>this.scrollAmount&&(this.scrollAmount=0);
this.scrollAmount>this.maxScrollAmount&&(this.scrollAmount=this.maxScrollAmount);
if(this.entityGrid)for(var d=0;
d<this.entityGrid.length;
d++)for(var e=0;
e<this.entityGrid[d].length;
e++)this.scrollY?this.entityGrid[d][e].slideY(-this.scrollAmount,c):this.scrollX&&this.entityGrid[d][e].slideX(-this.scrollAmount,c)
},pageUp:function(b,c){
b||(this.scrollY?b=this.itemSize.y+this.padding.y:this.scrollX&&(b=this.itemSize.x+this.padding.x));
this.scrollAmount-=
b;
0>this.scrollAmount&&(this.scrollAmount=0);
this.scrollAmount>this.maxScrollAmount&&(this.scrollAmount=this.maxScrollAmount);
if(this.entityGrid)for(var d=0;
d<this.entityGrid.length;
d++)for(var e=0;
e<this.entityGrid[d].length;
e++)this.scrollY?this.entityGrid[d][e].slideY(-this.scrollAmount,c):this.scrollX&&this.entityGrid[d][e].slideX(-this.scrollAmount,c)
},clicked:function(){
this.pointer&&(this.dragTimer=new ig.Timer,this.dragTimer.set(0),this.draggedAmount=0,this.dragFrom.x=this.pointer.pos.x,this.dragFrom.y=
this.pointer.pos.y)
},dragged:function(){
if(this.dragTimer){
var b=0;
this.scrollY?b=this.pointer.pos.y-this.dragFrom.y-this.draggedAmount:this.scrollX&&(b=this.pointer.pos.x-this.dragFrom.x-this.draggedAmount);
0>b?this.pageUp(b,0):0<b&&this.pageDown(-b,0);
this.draggedAmount+=b
}
},released:function(){
this.pointer&&(this.dragTimer=null)
},lostPointer:function(){
this.pointer&&(this.dragTimer=null)
}
})
});
ig.baked=!0;

ig.module("game.entities.home-character").requires("impact.entity").defines(function(){
EntityHomeCharacter=ig.Entity.extend({
zIndex:800,_wmIgnore:!0,shownPos:{
x:0,y:0
},hiddenPos:{
x:0,y:0
},init:function(b,c,d){
this.parent(b,c,d);
this.shownPos.x=b;
this.shownPos.y=c;
this.hiddenPos.x=ig.system.width+this.offset.x;
this.hiddenPos.y=c
},ready:function(){

},show:function(b){
null!=b&&0>=b?(this.pos.x=this.shownPos.x,this.pos.y=this.shownPos.y,this.stopTweens(!1)):(null==b&&(b=0.5),this.pos.x=this.hiddenPos.x,
this.pos.y=this.hiddenPos.y,this.tween({
pos:this.shownPos
},b,{
easing:ig.Tween.Easing.Elastic.EaseOut
}).start())
},hide:function(b){
null!=b&&0>=b?(this.pos.x=this.hiddenPos.x,this.pos.y=this.hiddenPos.y,this.stopTweens(!1)):(null==b&&(b=0.5),this.pos.x=this.shownPos.x,this.pos.y=this.shownPos.y,this.tween({
pos:this.hiddenPos
},b,{
easing:ig.Tween.Easing.Elastic.EaseIn
}).start())
}
})
});
ig.baked=!0;

ig.module("game.entities.home-character-desktop").requires("impact.entity","game.entities.home-character").defines(function(){
EntityHomeCharacterDesktop=EntityHomeCharacter.extend({
_wmIgnore:!1,zIndex:800,animSheet:new ig.AnimationSheet("media/graphics/game/desktop/home/character.png",285,458),size:{
x:285,y:458
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
}
})
});
ig.baked=!0;

ig.module("game.entities.charselect-button-up").requires("impact.entity").defines(function(){
EntityCharselectButtonUp=ig.Entity.extend({
zIndex:900,type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/shared/button-up.png",68,68),size:{
x:58,y:58
},offset:{
x:5,y:5
},shownPos:{
x:0,y:0
},hiddenPos:{
x:0,y:0
},control:null,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.shownPos.x=b;
this.shownPos.y=c;
this.hiddenPos.x=ig.system.width+this.offset.x;
this.hiddenPos.y=
c
},ready:function(){
this.control=ig.game.getEntitiesByType(EntityHomeControl)[0]
},show:function(b){
null!=b&&0>=b?(this.pos.x=this.shownPos.x,this.pos.y=this.shownPos.y,this.stopTweens(!1)):(null==b&&(b=0.5),this.pos.x=this.hiddenPos.x,this.pos.y=this.hiddenPos.y,this.tween({
pos:this.shownPos
},b,{
easing:ig.Tween.Easing.Elastic.EaseOut
}).start())
},hide:function(b){
null!=b&&0>=b?(this.pos.x=this.hiddenPos.x,this.pos.y=this.hiddenPos.y,this.stopTweens(!1)):(null==b&&(b=0.5),this.pos.x=this.shownPos.x,
this.pos.y=this.shownPos.y,this.tween({
pos:this.hiddenPos
},b,{
easing:ig.Tween.Easing.Elastic.EaseIn
}).start())
},released:function(){
this.control&&this.control.pageUp();
try{
ig.game.clickSound.play()
}catch(b){
console.log(b)
}
}
})
});
ig.baked=!0;

ig.module("game.entities.home-button-gallery").requires("impact.entity").defines(function(){
EntityHomeButtonGallery=ig.Entity.extend({
zIndex:900,type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/shared/home/button-gallery.png",148,68),size:{
x:128,y:48
},offset:{
x:10,y:10
},shownPos:{
x:0,y:0
},hiddenPos:{
x:0,y:0
},control:null,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.shownPos.x=b;
this.shownPos.y=c;
this.hiddenPos.x=-(this.size.x+2*this.offset.x);
this.hiddenPos.y=
c
},ready:function(){
this.control=ig.game.getEntitiesByType(EntityHomeControl)[0]
},show:function(b){
null!=b&&0>=b?(this.pos.x=this.shownPos.x,this.pos.y=this.shownPos.y,this.stopTweens(!1)):(null==b&&(b=0.5),this.pos.x=this.hiddenPos.x,this.pos.y=this.hiddenPos.y,this.tween({
pos:this.shownPos
},b,{
easing:ig.Tween.Easing.Elastic.EaseOut
}).start())
},hide:function(b){
null!=b&&0>=b?(this.pos.x=this.hiddenPos.x,this.pos.y=this.hiddenPos.y,this.stopTweens(!1)):(null==b&&(b=0.5),this.pos.x=this.shownPos.x,
this.pos.y=this.shownPos.y,this.tween({
pos:this.hiddenPos
},b,{
easing:ig.Tween.Easing.Elastic.EaseIn
}).start())
},released:function(){
this.control&&this.control.hideMainMenu();
this.control&&this.control.showGallery(0.5);
try{
ig.game.clickSound.play()
}catch(b){
console.log(b)
}
}
})
});
ig.baked=!0;

ig.module("game.entities.home-button-home").requires("impact.entity").defines(function(){
EntityHomeButtonHome=ig.Entity.extend({
zIndex:900,type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/shared/button-home.png",68,68),size:{
x:58,y:58
},offset:{
x:5,y:5
},shownPos:{
x:0,y:0
},hiddenPos:{
x:0,y:0
},control:null,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.shownPos.x=b;
this.shownPos.y=c;
this.hiddenPos.x=ig.system.width+this.offset.x;
this.hiddenPos.y=c
},
ready:function(){
this.control=ig.game.getEntitiesByType(EntityHomeControl)[0]
},show:function(b){
null!=b&&0>=b?(this.pos.x=this.shownPos.x,this.pos.y=this.shownPos.y,this.stopTweens(!1)):(null==b&&(b=0.5),this.pos.x=this.hiddenPos.x,this.pos.y=this.hiddenPos.y,this.tween({
pos:this.shownPos
},b,{
easing:ig.Tween.Easing.Elastic.EaseOut
}).start())
},hide:function(b){
null!=b&&0>=b?(this.pos.x=this.hiddenPos.x,this.pos.y=this.hiddenPos.y,this.stopTweens(!1)):(null==b&&(b=0.5),this.pos.x=this.shownPos.x,this.pos.y=
this.shownPos.y,this.tween({
pos:this.hiddenPos
},b,{
easing:ig.Tween.Easing.Elastic.EaseIn
}).start())
},released:function(){
this.control&&this.control.hideCharselect();
this.control&&this.control.hideGallery();
this.control&&this.control.showMainMenu(0.5);
try{
ig.game.clickSound.play()
}catch(b){
console.log(b)
}
}
})
});
ig.baked=!0;

ig.module("game.entities.charselect-button-down").requires("impact.entity").defines(function(){
EntityCharselectButtonDown=ig.Entity.extend({
zIndex:900,type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/shared/button-down.png",68,68),size:{
x:58,y:58
},offset:{
x:5,y:5
},shownPos:{
x:0,y:0
},hiddenPos:{
x:0,y:0
},control:null,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.shownPos.x=b;
this.shownPos.y=c;
this.hiddenPos.x=ig.system.width+this.offset.x;
this.hiddenPos.y=
c
},ready:function(){
this.control=ig.game.getEntitiesByType(EntityHomeControl)[0]
},show:function(b){
null!=b&&0>=b?(this.pos.x=this.shownPos.x,this.pos.y=this.shownPos.y,this.stopTweens(!1)):(null==b&&(b=0.5),this.pos.x=this.hiddenPos.x,this.pos.y=this.hiddenPos.y,this.tween({
pos:this.shownPos
},b,{
easing:ig.Tween.Easing.Elastic.EaseOut
}).start())
},hide:function(b){
null!=b&&0>=b?(this.pos.x=this.hiddenPos.x,this.pos.y=this.hiddenPos.y,this.stopTweens(!1)):(null==b&&(b=0.5),this.pos.x=this.shownPos.x,
this.pos.y=this.shownPos.y,this.tween({
pos:this.hiddenPos
},b,{
easing:ig.Tween.Easing.Elastic.EaseIn
}).start())
},released:function(){
this.control&&this.control.pageDown();
try{
ig.game.clickSound.play()
}catch(b){
console.log(b)
}
}
})
});
ig.baked=!0;

ig.module("game.entities.home-button-view").requires("impact.entity").defines(function(){
EntityHomeButtonView=ig.Entity.extend({
zIndex:900,type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/shared/button-right.png",68,68),size:{
x:58,y:58
},offset:{
x:5,y:5
},shownPos:{
x:0,y:0
},hiddenPos:{
x:0,y:0
},control:null,hidden:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.shownPos.x=b;
this.shownPos.y=c;
this.hiddenPos.x=ig.system.width+this.offset.x;
this.hiddenPos.y=
c
},ready:function(){
this.control=ig.game.getEntitiesByType(EntityHomeControl)[0]
},show:function(b){
null!=b&&0>=b?(this.pos.x=this.shownPos.x,this.pos.y=this.shownPos.y,this.stopTweens(!1),this.hidden=!1):(null==b&&(b=0.5),this.hidden&&(this.hidden=!1,this.pos.x=this.hiddenPos.x,this.pos.y=this.hiddenPos.y,this.tween({
pos:this.shownPos
},b,{
easing:ig.Tween.Easing.Elastic.EaseOut
}).start()))
},hide:function(b){
null!=b&&0>=b?(this.pos.x=this.hiddenPos.x,this.pos.y=this.hiddenPos.y,this.stopTweens(!1),
this.hidden=!0):(null==b&&(b=0.5),this.hidden||(this.hidden=!0,this.pos.x=this.shownPos.x,this.pos.y=this.shownPos.y,this.tween({
pos:this.hiddenPos
},b,{
easing:ig.Tween.Easing.Elastic.EaseIn
}).start()))
},released:function(){
this.control.viewSelectedSnapshot();
try{
ig.game.clickSound.play()
}catch(b){
console.log(b)
}
}
})
});
ig.baked=!0;

ig.module("game.entities.home-button-play").requires("impact.entity").defines(function(){
EntityHomeButtonPlay=ig.Entity.extend({
zIndex:900,type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/shared/home/button-play.png",148,68),size:{
x:128,y:48
},offset:{
x:10,y:10
},shownPos:{
x:0,y:0
},hiddenPos:{
x:0,y:0
},control:null,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.shownPos.x=b;
this.shownPos.y=c;
this.hiddenPos.x=-(this.size.x+2*this.offset.x);
this.hiddenPos.y=
c
},ready:function(){
this.control=ig.game.getEntitiesByType(EntityHomeControl)[0]
},show:function(b){
null!=b&&0>=b?(this.pos.x=this.shownPos.x,this.pos.y=this.shownPos.y,this.stopTweens(!1)):(null==b&&(b=0.5),this.pos.x=this.hiddenPos.x,this.pos.y=this.hiddenPos.y,this.tween({
pos:this.shownPos
},b,{
easing:ig.Tween.Easing.Elastic.EaseOut
}).start())
},hide:function(b){
null!=b&&0>=b?(this.pos.x=this.hiddenPos.x,this.pos.y=this.hiddenPos.y,this.stopTweens(!1)):(null==b&&(b=0.5),this.pos.x=this.shownPos.x,
this.pos.y=this.shownPos.y,this.tween({
pos:this.hiddenPos
},b,{
easing:ig.Tween.Easing.Elastic.EaseIn
}).start())
},released:function(){
this.control&&this.control.hideMainMenu();
this.control&&this.control.showCharselect(0.5);
try{
ig.game.clickSound.play()
}catch(b){
console.log(b)
}
}
})
});
ig.baked=!0;

ig.module("game.entities.home-button-delete").requires("impact.entity").defines(function(){
EntityHomeButtonDelete=ig.Entity.extend({
zIndex:900,type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/shared/button-delete.png",68,68),size:{
x:58,y:58
},offset:{
x:5,y:5
},shownPos:{
x:0,y:0
},hiddenPos:{
x:0,y:0
},control:null,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.shownPos.x=b;
this.shownPos.y=c;
this.hiddenPos.x=ig.system.width+this.offset.x;
this.hiddenPos.y=
c
},ready:function(){
this.control=ig.game.getEntitiesByType(EntityHomeControl)[0]
},show:function(b){
null!=b&&0>=b?(this.pos.x=this.shownPos.x,this.pos.y=this.shownPos.y,this.stopTweens(!1)):(null==b&&(b=0.5),this.pos.x=this.hiddenPos.x,this.pos.y=this.hiddenPos.y,this.tween({
pos:this.shownPos
},b,{
easing:ig.Tween.Easing.Elastic.EaseOut
}).start())
},hide:function(b){
null!=b&&0>=b?(this.pos.x=this.hiddenPos.x,this.pos.y=this.hiddenPos.y,this.stopTweens(!1)):(null==b&&(b=0.5),this.pos.x=this.shownPos.x,
this.pos.y=this.shownPos.y,this.tween({
pos:this.hiddenPos
},b,{
easing:ig.Tween.Easing.Elastic.EaseIn
}).start())
},released:function(){
null!=this.control.galleryThumbs.selectedThumb&&(this.control.galleryThumbs.deleteSelectedThumb(),this.control.galleryThumbs.unselectAllThumbs(),this.control.galleryThumbs.refreshThumbs());
try{
ig.game.clickSound.play()
}catch(b){
console.log(b)
}
}
})
});
ig.baked=!0;

ig.module("game.entities.home-button-mute").requires("impact.entity").defines(function(){
EntityHomeButtonMute=ig.Entity.extend({
zIndex:950,size:{
x:58,y:58
},offset:{
x:5,y:5
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/shared/button-music-on.png",68,68),offSheet:new ig.AnimationSheet("media/graphics/game/shared/button-music-off.png",68,68),shownPos:{
x:0,y:0
},hiddenPos:{
x:0,y:0
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
"undefined"==typeof wm&&
(Howler._muted&&(this.currentAnim=new ig.Animation(this.offSheet,1,[0])),this.shownPos.x=b,this.shownPos.y=c,this.hiddenPos.x=b,this.hiddenPos.y=-(this.size.y+2*this.offset.y))
},ready:function(){

},show:function(b){
if(null!=b&&0>=b)this.pos.x=this.shownPos.x,this.pos.y=this.shownPos.y,this.stopTweens(!1);
else{
null==b&&(b=0.5);
this.pos.x=this.hiddenPos.x;
this.pos.y=this.hiddenPos.y;
this.tween({
pos:this.shownPos
},b,{
easing:ig.Tween.Easing.Elastic.EaseOut
}).start();
try{
ig.game.clickSound.play()
}catch(c){
console.log(c)
}
}
},
hide:function(b){
null!=b&&0>=b?(this.pos.x=this.hiddenPos.x,this.pos.y=this.hiddenPos.y,this.stopTweens(!1)):(null==b&&(b=0.5),this.pos.x=this.shownPos.x,this.pos.y=this.shownPos.y,this.tween({
pos:this.hiddenPos
},b,{
easing:ig.Tween.Easing.Elastic.EaseIn
}).start())
},clicked:function(){
ig.game.playerMuted?(ig.game.playerMuted=!1,ig.game.unmute(),console.log("ig.game.unmute"),ig.Sound.enabled=!0,this.currentAnim=new ig.Animation(this.animSheet,1,[0])):(ig.game.playerMuted=!0,ig.game.mute(),console.log("ig.game.mute"),
ig.Sound.enabled=!1,this.currentAnim=new ig.Animation(this.offSheet,1,[0]))
}
})
});
ig.baked=!0;

ig.module("game.entities.home-title").requires("impact.entity").defines(function(){
EntityHomeTitle=ig.Entity.extend({
zIndex:1E3,animSheet:new ig.AnimationSheet("media/graphics/game/shared/home/title.png",237,131),size:{
x:237,y:131
},shownPos:{
x:0,y:0
},hiddenPos:{
x:0,y:0
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.shownPos.x=b;
this.shownPos.y=c;
this.hiddenPos.x=b;
this.hiddenPos.y=-(this.size.y+2*this.offset.y)
},ready:function(){

},show:function(b){
null!=b&&0>=b?(this.pos.x=
this.shownPos.x,this.pos.y=this.shownPos.y,this.stopTweens(!1)):(null==b&&(b=0.5),this.pos.x=this.hiddenPos.x,this.pos.y=this.hiddenPos.y,this.tween({
pos:this.shownPos
},b,{
easing:ig.Tween.Easing.Elastic.EaseOut
}).start())
},hide:function(b){
null!=b&&0>=b?(this.pos.x=this.hiddenPos.x,this.pos.y=this.hiddenPos.y,this.stopTweens(!1)):(null==b&&(b=0.5),this.pos.x=this.shownPos.x,this.pos.y=this.shownPos.y,this.tween({
pos:this.hiddenPos
},b,{
easing:ig.Tween.Easing.Elastic.EaseIn
}).start())
}
})
});

ig.baked=!0;

ig.module("game.entities.gallery-thumb").requires("impact.entity").defines(function(){
EntityGalleryThumb=ig.Entity.extend({
zIndex:1E3,_wmIgnore:!0,type:ig.Entity.TYPE.B,bgImage:new ig.Image("media/graphics/game/shared/home/gallery-thumb.png"),imageData:null,size:{
x:120,y:120
},shownPos:{
x:0,y:0
},hiddenPos:{
x:0,y:0
},isMoving:!1,hidden:!1,selected:!1,gridPlaceholder:null,gridPos:{
x:0,y:0
},snapshotId:0,snapshotSize:{
x:100,y:100
},snapshotScale:0.28,charPos:{
x:80,y:-80
},mouthOffset:{
x:155,y:308
},teethBounds:[{
x:13,
y:19,w:14,h:12,z:11
},{
x:27,y:12,w:15,h:17,z:12
},{
x:43,y:7,w:19,h:20,z:13
},{
x:63,y:4,w:21,h:23,z:14
},{
x:84,y:4,w:21,h:23,z:14
},{
x:105,y:7,w:19,h:20,z:13
},{
x:125,y:12,w:15,h:17,z:12
},{
x:141,y:19,w:14,h:12,z:11
},{
x:13,y:58,w:14,h:12,z:11
},{
x:27,y:62,w:15,h:17,z:12
},{
x:43,y:64,w:19,h:20,z:13
},{
x:63,y:64,w:21,h:23,z:14
},{
x:84,y:64,w:21,h:23,z:14
},{
x:105,y:64,w:19,h:20,z:13
},{
x:125,y:62,w:15,h:17,z:12
},{
x:141,y:58,w:14,h:12,z:11
}],bgImages:[new ig.Image("media/graphics/game/desktop/background/bg01_640x480.jpg"),
new ig.Image("media/graphics/game/desktop/background/bg02_640x480.jpg"),new ig.Image("media/graphics/game/desktop/background/bg03_640x480.jpg"),new ig.Image("media/graphics/game/desktop/background/bg04_640x480.jpg")],charImages:[new ig.Image("media/graphics/game/shared/game/character/00/character00-normal.png"),new ig.Image("media/graphics/game/shared/game/character/01/character01-normal.png"),new ig.Image("media/graphics/game/shared/game/character/02/character02-normal.png"),new ig.Image("media/graphics/game/shared/game/character/03/character03-normal.png"),
new ig.Image("media/graphics/game/shared/game/character/04/character04-normal.png")],eyeImages:[new ig.Image("media/graphics/game/shared/game/character/00/character00-eyes.png"),new ig.Image("media/graphics/game/shared/game/character/01/character01-eyes.png"),new ig.Image("media/graphics/game/shared/game/character/02/character02-eyes.png"),new ig.Image("media/graphics/game/shared/game/character/03/character03-eyes.png"),new ig.Image("media/graphics/game/shared/game/character/04/character04-eyes.png")],
bruiseImages:[new ig.Image("media/graphics/game/shared/game/character/00/character00-bruise.png"),new ig.Image("media/graphics/game/shared/game/character/01/character01-bruise.png"),new ig.Image("media/graphics/game/shared/game/character/02/character02-bruise.png"),new ig.Image("media/graphics/game/shared/game/character/03/character03-bruise.png"),new ig.Image("media/graphics/game/shared/game/character/04/character04-bruise.png")],kissImages:[new ig.Image("media/graphics/game/shared/game/kissmark1.png"),
new ig.Image("media/graphics/game/shared/game/kissmark2.png"),new ig.Image("media/graphics/game/shared/game/kissmark3.png")],teethImages:[[new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_00/tooth_00.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_00/tooth_01.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_00/tooth_02.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_00/tooth_03.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_00/tooth_04.png"),
new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_00/tooth_05.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_00/tooth_06.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_00/tooth_07.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_00/tooth_08.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_00/tooth_09.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_00/tooth_10.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_00/tooth_11.png"),
new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_00/tooth_12.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_00/tooth_13.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_00/tooth_14.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_00/tooth_15.png")],[new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_01/tooth_00.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_01/tooth_01.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_01/tooth_02.png"),
new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_01/tooth_03.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_01/tooth_04.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_01/tooth_05.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_01/tooth_06.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_01/tooth_07.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_01/tooth_08.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_01/tooth_09.png"),
new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_01/tooth_10.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_01/tooth_11.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_01/tooth_12.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_01/tooth_13.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_01/tooth_14.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_01/tooth_15.png")],[new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_02/tooth_00.png"),
new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_02/tooth_01.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_02/tooth_02.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_02/tooth_03.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_02/tooth_04.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_02/tooth_05.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_02/tooth_06.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_02/tooth_07.png"),
new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_02/tooth_08.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_02/tooth_09.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_02/tooth_10.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_02/tooth_11.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_02/tooth_12.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_02/tooth_13.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_02/tooth_14.png"),
new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_02/tooth_15.png")]],blackImages:[new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_00/set/tooth_00.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_00/set/tooth_01.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_00/set/tooth_02.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_00/set/tooth_03.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_00/set/tooth_04.png"),
new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_00/set/tooth_05.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_00/set/tooth_06.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_00/set/tooth_07.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_00/set/tooth_08.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_00/set/tooth_09.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_00/set/tooth_10.png"),
new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_00/set/tooth_11.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_00/set/tooth_12.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_00/set/tooth_13.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_00/set/tooth_14.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_00/set/tooth_15.png")],yellowImages:[new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_01/set/tooth_00.png"),
new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_01/set/tooth_01.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_01/set/tooth_02.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_01/set/tooth_03.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_01/set/tooth_04.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_01/set/tooth_05.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_01/set/tooth_06.png"),
new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_01/set/tooth_07.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_01/set/tooth_08.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_01/set/tooth_09.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_01/set/tooth_10.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_01/set/tooth_11.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_01/set/tooth_12.png"),
new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_01/set/tooth_13.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_01/set/tooth_14.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_01/set/tooth_15.png")],plaqueImages:[new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_02/set/tooth_00.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_02/set/tooth_01.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_02/set/tooth_02.png"),
new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_02/set/tooth_03.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_02/set/tooth_04.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_02/set/tooth_05.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_02/set/tooth_06.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_02/set/tooth_07.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_02/set/tooth_08.png"),
new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_02/set/tooth_09.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_02/set/tooth_10.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_02/set/tooth_11.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_02/set/tooth_12.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_02/set/tooth_13.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_02/set/tooth_14.png"),
new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_02/set/tooth_15.png")],holeImages:[new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_03/00.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_03/01.png")],greenImages:[new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_04/00.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_04/01.png")],stickerData:[{
image:new ig.Image("media/graphics/game/shared/decor/fullsize/sticker/sticker_00.png"),
aabb:{
x:-5,y:-4,w:10,h:9
}
},{
image:new ig.Image("media/graphics/game/shared/decor/fullsize/sticker/sticker_01.png"),aabb:{
x:-10,y:-10,w:20,h:20
}
},{
image:new ig.Image("media/graphics/game/shared/decor/fullsize/sticker/sticker_02.png"),aabb:{
x:-7,y:-7,w:15,h:15
}
},{
image:new ig.Image("media/graphics/game/shared/decor/fullsize/sticker/sticker_03.png"),aabb:{
x:-7,y:-7,w:14,h:14
}
},{
image:new ig.Image("media/graphics/game/shared/decor/fullsize/sticker/sticker_04.png"),aabb:{
x:-6,y:-9,w:13,h:18
}
},{
image:new ig.Image("media/graphics/game/shared/decor/fullsize/sticker/sticker_05.png"),
aabb:{
x:-6,y:-6,w:13,h:13
}
}],decorData:[{
image:new ig.Image("media/graphics/game/shared/decor/fullsize/decor/decor_bow.png"),aabb:{
x:-72,y:-65,w:145,h:130
}
},{
image:new ig.Image("media/graphics/game/shared/decor/fullsize/decor/decor_glitter.png"),aabb:{
x:-20,y:-25,w:40,h:51
}
},{
image:new ig.Image("media/graphics/game/shared/decor/fullsize/decor/decor_flower.png"),aabb:{
x:-56,y:-56,w:112,h:112
}
},{
image:new ig.Image("media/graphics/game/shared/decor/fullsize/decor/decor_angel_wing_r.png"),aabb:{
x:-80,
y:-36,w:160,h:73
}
},{
image:new ig.Image("media/graphics/game/shared/decor/fullsize/decor/decor_angel_wing_l.png"),aabb:{
x:-80,y:-36,w:160,h:73
}
},{
image:new ig.Image("media/graphics/game/shared/decor/fullsize/decor/decor_devil_wing_r.png"),aabb:{
x:-72,y:-37,w:145,h:74
}
},{
image:new ig.Image("media/graphics/game/shared/decor/fullsize/decor/decor_devil_wing_l.png"),aabb:{
x:-72,y:-37,w:145,h:74
}
},{
image:new ig.Image("media/graphics/game/shared/decor/fullsize/decor/decor_horn.png"),aabb:{
x:-124,y:-36,w:249,
h:73
}
},{
image:new ig.Image("media/graphics/game/shared/decor/fullsize/decor/decor_sunglass.png"),aabb:{
x:-101,y:-28,w:203,h:56
}
}],init:function(b,c,d){
this.parent(b,c,d);
this.shownPos.x=b;
this.shownPos.y=c;
this.hiddenPos.x=-(this.size.x+2*this.offset.x);
this.hiddenPos.y=c;
this.charPos.x=0.5*(ig.system.width-480)
},ready:function(){

},update:function(){
this.parent()
},draw:function(){
this.parent();
var b=this.pos.x,c=this.pos.y;
ig.global.wm&&(b=this.pos.x-ig.game._rscreen.x,c=this.pos.y-ig.game._rscreen.y);

this.bgImage.draw(b,c);
this.imageData&&(b=ig.system.getDrawPos(b+10),c=ig.system.getDrawPos(c+10),w=100*ig.system.scale,h=100*ig.system.scale,ig.system.context.putImageData(this.imageData,b,c,0,0,w,h),this.selected&&(ig.system.context.fillStyle="rgba(255, 255, 255, 0.5)",ig.system.context.fillRect(b,c,w,h)))
},show:function(b){
this.hidden=!1;
null!=b&&0>=b?(this.pos.x=this.shownPos.x,this.pos.y=this.shownPos.y,this.stopTweens(!1)):(null==b&&(b=0.5),this.stopTweens(!1),this.pos.x=this.hiddenPos.x,this.pos.y=
this.hiddenPos.y,this.tween({
pos:this.shownPos
},b,{
easing:ig.Tween.Easing.Quadratic.EaseOut,entity:this,onComplete:function(){
this.entity.isMoving=!1
}
}).start(),this.isMoving=!0)
},hide:function(b){
null!=b&&0>=b?(this.pos.x=this.hiddenPos.x,this.pos.y=this.hiddenPos.y,this.stopTweens(!1)):(null==b&&(b=0.5),this.stopTweens(!1),this.pos.x=this.shownPos.x,this.pos.y=this.shownPos.y,this.tween({
pos:this.hiddenPos
},b,{
easing:ig.Tween.Easing.Quadratic.EaseIn,entity:this,onComplete:function(){
this.entity.isMoving=
!1;
this.entity.hidden=!0
}
}).start(),this.isMoving=!0)
},setGridPlaceholder:function(b){
this.gridPlaceholder=b;
this.control=b.control
},setSnapshotId:function(b){
this.imageData=null;
this.snapshotId=b;
0<=b&&b<ig.game.snapshots.length&&this.getImageData()
},getImageData:function(){
var b=ig.game.snapshots[this.snapshotId],c=document.createElement("canvas"),d=this.snapshotScale;
c.width=ig.system.width*ig.system.scale*d;
c.height=ig.system.height*ig.system.scale*d;
var c=c.getContext("2d"),e=0,e=b.backgroundId;

this.drawImage(c,this.bgImages[e],0,0,d);
e=b.chartype;
this.drawImage(c,this.charImages[e],this.charPos.x,this.charPos.y,d);
this.drawImage(c,this.eyeImages[e],this.charPos.x,this.charPos.y,d);
b.hasBruise&&this.drawImage(c,this.bruiseImages[e],this.charPos.x,this.charPos.y,d);
for(var f=0;
f<b.hasKissmark;
f++)this.drawImage(c,this.kissImages[f],this.charPos.x,this.charPos.y,d);
for(f=0;
f<b.teeth.length;
f++)this.drawImage(c,this.teethImages[b.teeth[f].toothType][f],this.charPos.x+this.mouthOffset.x,this.charPos.y+
this.mouthOffset.y,d);
for(f=0;
f<b.teeth.length;
f++)b.teeth[f].hasBlack&&this.drawImage(c,this.blackImages[f],this.charPos.x+this.mouthOffset.x,this.charPos.y+this.mouthOffset.y,d);
for(f=0;
f<b.teeth.length;
f++)c.globalAlpha=b.teeth[f].hasYellow,0<c.globalAlpha&&this.drawImage(c,this.yellowImages[f],this.charPos.x+this.mouthOffset.x,this.charPos.y+this.mouthOffset.y,d);
for(f=0;
f<b.teeth.length;
f++)c.globalAlpha=b.teeth[f].hasPlaque,0<c.globalAlpha&&this.drawImage(c,this.plaqueImages[f],this.charPos.x+
this.mouthOffset.x,this.charPos.y+this.mouthOffset.y,d);
for(f=0;
f<b.teeth.length;
f++){
c.globalAlpha=b.teeth[f].hasHole;
var j=this.charPos.x+this.mouthOffset.x+this.teethBounds[f].x+b.teeth[f].holeRelPos.x,n=this.charPos.y+this.mouthOffset.y+this.teethBounds[f].y+b.teeth[f].holeRelPos.y;
0<c.globalAlpha&&this.drawImage(c,this.holeImages[b.teeth[f].holeType],j,n,d)
}for(f=0;
f<b.teeth.length;
f++)c.globalAlpha=b.teeth[f].hasGreen,j=this.charPos.x+this.mouthOffset.x+this.teethBounds[f].x+b.teeth[f].holeRelPos.x,
n=this.charPos.y+this.mouthOffset.y+this.teethBounds[f].y+b.teeth[f].holeRelPos.y,0<c.globalAlpha&&this.drawImage(c,this.greenImages[b.teeth[f].holeType],j,n,d);
c.globalAlpha=1;
for(f=0;
f<b.stickers.length;
f++)e=b.stickers[f].stickerId,j=b.stickers[f].pos.x+this.stickerData[e].aabb.x+this.charPos.x,n=b.stickers[f].pos.y+this.stickerData[e].aabb.y+this.charPos.y,this.drawImage(c,this.stickerData[e].image,j,n,d);
for(f=0;
f<b.decors.length;
f++)e=b.decors[f].decorId,j=b.decors[f].pos.x+this.decorData[e].aabb.x+
this.charPos.x,n=b.decors[f].pos.y+this.decorData[e].aabb.y+this.charPos.y,this.drawImage(c,this.decorData[e].image,j,n,d);
j=0.5*(ig.system.width*d-this.snapshotSize.x);
n=(this.charPos.y+80)*d;
this.imageData=c.getImageData(j,n,this.snapshotSize.x*ig.system.scale,this.snapshotSize.y*ig.system.scale)
},drawImage:function(b,c,d,e,f){
if(b&&c){
isNaN(f)&&(f=1);
var j=ig.system.scale,n=c.data.width*j,j=c.data.height*j;
b.drawImage(c.data,0,0,n,j,ig.system.getDrawPos(d)*f,ig.system.getDrawPos(e)*f,n*f,j*f)
}
},
released:function(){
!this.selected&&null!=this.imageData?(this.gridPlaceholder.unselectAllThumbs(),this.selected=!0,this.gridPlaceholder.selectedThumb=this,this.gridPlaceholder.control.viewButton.show()):this.gridPlaceholder.unselectAllThumbs();
try{
ig.game.clickSound.play()
}catch(b){
console.log(b)
}
},unselect:function(){
this.selected=!1;
this.gridPlaceholder.selectedThumb=null;
this.gridPlaceholder.control.viewButton.hide()
}
})
});
ig.baked=!0;

ig.module("game.entities.gallery-thumb-placeholder").requires("impact.entity","game.entities.gallery-thumb").defines(function(){
EntityGalleryThumbPlaceholder=ig.Entity.extend({
zIndex:1E3,_wmDrawBox:!0,_wmScalable:!0,size:{
x:120,y:120
},shownPos:{
x:0,y:0
},hiddenPos:{
x:0,y:0
},isMoving:!1,hidden:!1,control:null,innerOffset:{
x:0,y:0
},entityGrid:null,padding:{
x:10,y:10
},maxRows:3,maxCols:4,itemOrder:[0,1,2,3,4,5,6,7,8,9,10,11],itemSize:{
x:120,y:120
},selectedThumb:null,init:function(b,c,d){
this.parent(b,
c,d);
this.shownPos.x=b;
this.shownPos.y=c;
this.hiddenPos.x=-(this.size.x+2*this.offset.x);
this.hiddenPos.y=c;
ig.global.wm||this.spawnThumbs()
},ready:function(){
this.control=ig.game.getEntitiesByType(EntityHomeControl)[0]
},update:function(){
this.parent()
},draw:function(){
this.parent()
},show:function(b){
this.hidden=!1;
if(this.entityGrid)for(var c=0;
c<this.entityGrid.length;
c++)for(var d=0;
d<this.entityGrid[c].length;
d++)this.entityGrid[c][d].show(b);
null!=b&&0>=b?(this.pos.x=this.shownPos.x,this.pos.y=
this.shownPos.y,this.stopTweens(!1)):(null==b&&(b=0.5),this.stopTweens(!1),this.pos.x=this.hiddenPos.x,this.pos.y=this.hiddenPos.y,this.tween({
pos:this.shownPos
},b,{
easing:ig.Tween.Easing.Quadratic.EaseOut,entity:this,onComplete:function(){
this.entity.isMoving=!1
}
}).start(),this.isMoving=!0)
},hide:function(b){
if(this.entityGrid)for(var c=0;
c<this.entityGrid.length;
c++)for(var d=0;
d<this.entityGrid[c].length;
d++)this.entityGrid[c][d].hide(b);
null!=b&&0>=b?(this.pos.x=this.hiddenPos.x,this.pos.y=this.hiddenPos.y,
this.stopTweens(!1)):(null==b&&(b=0.5),this.stopTweens(!1),this.pos.x=this.shownPos.x,this.pos.y=this.shownPos.y,this.tween({
pos:this.hiddenPos
},b,{
easing:ig.Tween.Easing.Quadratic.EaseIn,entity:this,onComplete:function(){
this.entity.isMoving=!1;
this.entity.hidden=!0
}
}).start(),this.isMoving=!0)
},spawnThumbs:function(){
if(this.itemOrder&&this.itemOrder.length&&(this.itemSize&&this.itemSize.x&&this.itemSize.y)&&(this.maxCols=Math.floor((this.size.x+this.padding.x)/(this.itemSize.x+this.padding.x)),
this.maxRows=Math.floor((this.size.y+this.padding.y)/(this.itemSize.y+this.padding.y)),!(0==this.maxCols||0==this.maxRows))){
var b=this.maxRows*this.itemSize.y+(this.maxRows-1)*this.padding.y;
this.innerOffset.x=(this.size.x-(this.maxCols*this.itemSize.x+(this.maxCols-1)*this.padding.x))/2;
this.innerOffset.y=(this.size.y-b)/2;
this.entityGrid=[];
for(var c=b=0;
c<this.maxRows;
c++){
for(var d=this.pos.y+this.innerOffset.y+c*(this.itemSize.y+this.padding.y),e=[],f=0;
f<this.maxCols;
f++){
var j=ig.game.spawnEntity(EntityGalleryThumb,
this.pos.x+this.innerOffset.x+f*(this.itemSize.x+this.padding.x),d);
j.setGridPlaceholder(this);
j.setSnapshotId(this.itemOrder[b]);
b+=1;
e.push(j);
if(b>=this.itemOrder.length)break
}this.entityGrid.push(e);
if(b>=this.itemOrder.length)break
}ig.game.sortEntitiesDeferred()
}
},refreshThumbs:function(){
if(this.entityGrid)for(var b=0,c=0;
c<this.entityGrid.length;
c++)for(var d=0;
d<this.entityGrid[c].length;
d++)this.entityGrid[c][d].setSnapshotId(this.itemOrder[b]),b+=1
},unselectAllThumbs:function(){
if(this.entityGrid)for(var b=
0;
b<this.entityGrid.length;
b++)for(var c=0;
c<this.entityGrid[b].length;
c++)this.entityGrid[b][c].unselect()
},deleteSelectedThumb:function(){
this.selectedThumb&&ig.game.removeSnapshot(this.selectedThumb.snapshotId)
}
})
});
ig.baked=!0;

ig.module("game.entities.home-control").requires("impact.entity").defines(function(){
EntityHomeControl=ig.Entity.extend({
zIndex:1E4,_wmDrawBox:!0,_wmBoxColor:"rgba(0, 0, 255, 0.7)",size:{
x:20,y:20
},title:null,character:null,playButton:null,galleryButton:null,moregamesButton:null,muteButton:null,homeButton:null,upButton:null,downButton:null,deleteButton:null,viewButton:null,charselection:null,charselectBoxes:{

},mainMenuHidden:!0,charselectHidden:!0,galleryHidden:!0,paused:!1,transitionTimer:null,transitionFunction:null,
galleryThumbs:null,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.title=ig.game.getEntitiesByType(EntityHomeTitle)[0];
this.character=ig.game.getEntitiesByType(EntityHomeCharacter)[0];
this.playButton=ig.game.getEntitiesByType(EntityHomeButtonPlay)[0];
this.galleryButton=ig.game.getEntitiesByType(EntityHomeButtonGallery)[0];
this.moregamesButton=ig.game.getEntitiesByType(EntityButtonMoreGames)[0];
this.muteButton=ig.game.getEntitiesByType(EntityHomeButtonMute)[0];
this.homeButton=ig.game.getEntitiesByType(EntityHomeButtonHome)[0];

this.upButton=ig.game.getEntitiesByType(EntityCharselectButtonUp)[0];
this.downButton=ig.game.getEntitiesByType(EntityCharselectButtonDown)[0];
this.charselection=ig.game.getEntitiesByType(EntityCharselectSelectionPlaceholder)[0];
this.deleteButton=ig.game.getEntitiesByType(EntityHomeButtonDelete)[0];
this.viewButton=ig.game.getEntitiesByType(EntityHomeButtonView)[0];
this.galleryThumbs=ig.game.getEntitiesByType(EntityGalleryThumbPlaceholder)[0];
this.hideCharselect(0,0);
this.hideGallery(0,0);
this.showMainMenu();

ig.game.currentSnapshot=null
},update:function(){
this.parent();
this.transitionTimer&&0<=this.transitionTimer.delta()&&(this.transitionTimer=null,this.transitionFunction&&"function"==typeof this.transitionFunction&&(this.transitionFunction(),this.transitionFunction=null))
},pause:function(){
this.paused||(this.paused=!0,this.transitionTimer&&this.transitionTimer.pause())
},unpause:function(){
this.paused&&(this.paused=!1,this.transitionTimer&&this.transitionTimer.unpause())
},hideMainMenu:function(b,c){
b&&
0<b?(this.transitionTimer=new ig.Timer,this.transitionTimer.set(b),this.transitionFunction=this.hideMainMenu):(this.transtionFunction=this.transitionTimer=null,this.mainMenuHidden||(this.mainMenuHidden=!0,this.title.hide(c),this.character.hide(c),this.playButton.hide(c),this.galleryButton.hide(c),this.moregamesButton.hide(c)))
},showMainMenu:function(b,c){
b&&0<b?(this.transitionTimer=new ig.Timer,this.transitionTimer.set(b),this.transitionFunction=this.showMainMenu):(this.transtionFunction=this.transitionTimer=
null,this.mainMenuHidden&&(this.mainMenuHidden=!1,this.title.show(c),this.character.show(c),this.playButton.show(c),this.galleryButton.show(c),this.moregamesButton.show(c)))
},showCharselect:function(b,c){
b&&0<b?(this.transitionTimer=new ig.Timer,this.transitionTimer.set(b),this.transitionFunction=this.showCharselect):(this.transtionFunction=this.transitionTimer=null,this.charselectHidden||(this.charselectHidden=!0,this.homeButton.show(c),this.upButton.show(c),this.downButton.show(c),this.charselection.show(c)))
},
hideCharselect:function(b,c){
b&&0<b?(this.transitionTimer=new ig.Timer,this.transitionTimer.set(b),this.transitionFunction=this.hideCharselect):(this.transtionFunction=this.transitionTimer=null,this.charselectHidden&&(this.charselectHidden=!1,this.homeButton.hide(c),this.upButton.hide(c),this.downButton.hide(c),this.charselection.hide(c)))
},selectCharacterType:function(b){
ig.game.selectedCharacter=b;
ig.game.selectedSnapshot=-1;
this.hideCharselect();
this.homeButton.show(0);
this.transitionTimer=new ig.Timer;

this.transitionTimer.set(0.5);
this.transitionFunction=this.gotoGameLevel
},gotoGameLevel:function(){
ig.game.director.loadLevel(2)
},pageDown:function(b){
this.charselection.pageDown(b)
},pageUp:function(b){
this.charselection.pageUp(b)
},showGallery:function(b,c){
b&&0<b?(this.transitionTimer=new ig.Timer,this.transitionTimer.set(b),this.transitionFunction=this.showGallery):(this.transtionFunction=this.transitionTimer=null,this.galleryHidden||(this.galleryHidden=!0,this.homeButton.show(c),this.deleteButton.show(c),
this.galleryThumbs.show(c)))
},hideGallery:function(b,c){
b&&0<b?(this.transitionTimer=new ig.Timer,this.transitionTimer.set(b),this.transitionFunction=this.hideGallery):(this.transtionFunction=this.transitionTimer=null,this.galleryHidden&&(this.galleryHidden=!1,this.homeButton.hide(c),this.deleteButton.hide(c),this.viewButton.hide(c),this.galleryThumbs.hide(c)))
},viewSelectedSnapshot:function(){
this.galleryThumbs.selectedThumb&&(ig.game.selectedSnapshot=this.galleryThumbs.selectedThumb.snapshotId,
ig.game.selectedCharacter=-1,this.hideGallery(),this.homeButton.show(0),this.transitionTimer=new ig.Timer,this.transitionTimer.set(0.5),this.transitionFunction=this.gotoGalleryViewLevel)
},gotoGalleryViewLevel:function(){
ig.game.director.loadLevel(3)
}
})
});
ig.baked=!0;

ig.module("game.levels.desktop-home").requires("impact.image","game.entities.charselect-selection-placeholder","game.entities.home-character-desktop","game.entities.charselect-button-up","game.entities.home-button-gallery","game.entities.home-button-home","game.entities.charselect-button-down","game.entities.button-more-games","game.entities.home-button-view","game.entities.home-button-play","game.entities.home-button-delete","game.entities.home-button-mute","game.entities.home-title","game.entities.gallery-thumb-placeholder",
"game.entities.home-control","game.entities.pointer-selector").defines(function(){
LevelDesktopHome={
entities:[{
type:"EntityCharselectSelectionPlaceholder",x:0,y:0,settings:{
size:{
x:552,y:480
}
}
},{
type:"EntityHomeCharacterDesktop",x:308,y:22
},{
type:"EntityCharselectButtonUp",x:569,y:333
},{
type:"EntityHomeButtonGallery",x:110,y:298
},{
type:"EntityHomeButtonHome",x:569,y:89
},{
type:"EntityCharselectButtonDown",x:569,y:409
},{
type:"EntityButtonMoreGames",x:100,y:366
},{
type:"EntityHomeButtonView",x:569,y:165
},
{
type:"EntityHomeButtonPlay",x:110,y:218
},{
type:"EntityHomeButtonDelete",x:569,y:409
},{
type:"EntityHomeButtonMute",x:569,y:13
},{
type:"EntityHomeTitle",x:60,y:48
},{
type:"EntityGalleryThumbPlaceholder",x:0,y:0,settings:{
size:{
x:552,y:480
}
}
},{
type:"EntityHomeControl",x:4,y:-28
},{
type:"EntityPointerSelector",x:4,y:-52
}],layer:[{
name:"bg",width:4,height:3,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/desktop/home/background/menu_bg_640x480.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,
foreground:!1,data:[[1,2,3,4],[5,6,7,8],[9,10,11,12]]
}]
};
LevelDesktopHomeResources=[new ig.Image("media/graphics/game/desktop/home/background/menu_bg_640x480.jpg")]
});
ig.baked=!0;

ig.module("game.entities.charselect-selection-placeholder-mobile").requires("impact.entity","game.entities.charselect-selection-placeholder").defines(function(){
EntityCharselectSelectionPlaceholderMobile=EntityCharselectSelectionPlaceholder.extend({
scrollX:!0,scrollY:!1,init:function(b,c,d){
this.parent(b,c,d);
this.hiddenPos.x=ig.system.width+this.offset.x;
this.hiddenPos.y=c
}
})
});
ig.baked=!0;

ig.module("game.entities.home-character-mobile").requires("impact.entity","game.entities.home-character").defines(function(){
EntityHomeCharacterMobile=EntityHomeCharacter.extend({
_wmIgnore:!1,zIndex:800,animSheet:new ig.AnimationSheet("media/graphics/game/mobile/home/character.png",265,538),size:{
x:265,y:538
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
}
})
});
ig.baked=!0;

ig.module("game.entities.charselect-button-up-mobile").requires("impact.entity","game.entities.charselect-button-up").defines(function(){
EntityCharselectButtonUpMobile=EntityCharselectButtonUp.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/shared/button-left.png",68,68),init:function(b,c,d){
this.parent(b,c,d);
this.hiddenPos.x=b;
this.hiddenPos.y=-(this.size.y+2*this.offset.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.home-button-home-mobile").requires("impact.entity","game.entities.home-button-home").defines(function(){
EntityHomeButtonHomeMobile=EntityHomeButtonHome.extend({
init:function(b,c,d){
this.parent(b,c,d);
this.hiddenPos.x=b;
this.hiddenPos.y=-(this.size.y+2*this.offset.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.home-button-view-mobile").requires("impact.entity","game.entities.home-button-view").defines(function(){
EntityHomeButtonViewMobile=EntityHomeButtonView.extend({
init:function(b,c,d){
this.parent(b,c,d);
this.hiddenPos.x=b;
this.hiddenPos.y=-(this.size.y+2*this.offset.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.charselect-button-down-mobile").requires("impact.entity","game.entities.charselect-button-down").defines(function(){
EntityCharselectButtonDownMobile=EntityCharselectButtonDown.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/shared/button-right.png",68,68),init:function(b,c,d){
this.parent(b,c,d);
this.hiddenPos.x=b;
this.hiddenPos.y=-(this.size.y+2*this.offset.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.home-button-delete-mobile").requires("impact.entity","game.entities.home-button-delete").defines(function(){
EntityHomeButtonDeleteMobile=EntityHomeButtonDelete.extend({
init:function(b,c,d){
this.parent(b,c,d);
this.hiddenPos.x=b;
this.hiddenPos.y=-(this.size.y+2*this.offset.y)
}
})
});
ig.baked=!0;

ig.module("game.levels.mobile-home").requires("impact.image","game.entities.charselect-selection-placeholder-mobile","game.entities.home-character-mobile","game.entities.charselect-button-up-mobile","game.entities.home-button-play","game.entities.home-button-gallery","game.entities.home-button-home-mobile","game.entities.button-more-games","game.entities.home-button-view-mobile","game.entities.charselect-button-down-mobile","game.entities.home-button-delete-mobile","game.entities.home-button-mute",
"game.entities.home-title","game.entities.gallery-thumb-placeholder","game.entities.home-control","game.entities.pointer-selector").defines(function(){
LevelMobileHome={
entities:[{
type:"EntityCharselectSelectionPlaceholderMobile",x:0,y:88,settings:{
size:{
x:480,y:552
}
}
},{
type:"EntityHomeCharacterMobile",x:214,y:102
},{
type:"EntityCharselectButtonUpMobile",x:333,y:13
},{
type:"EntityHomeButtonPlay",x:58,y:302
},{
type:"EntityHomeButtonGallery",x:58,y:382
},{
type:"EntityHomeButtonHomeMobile",x:89,y:13
},{
type:"EntityButtonMoreGames",
x:48,y:450
},{
type:"EntityHomeButtonViewMobile",x:165,y:13
},{
type:"EntityCharselectButtonDownMobile",x:409,y:13
},{
type:"EntityHomeButtonDeleteMobile",x:409,y:13
},{
type:"EntityHomeButtonMute",x:13,y:13
},{
type:"EntityHomeTitle",x:6,y:128
},{
type:"EntityGalleryThumbPlaceholder",x:0,y:88,settings:{
size:{
x:480,y:552
}
}
},{
type:"EntityHomeControl",x:4,y:-24
},{
type:"EntityPointerSelector",x:4,y:-48
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/mobile/home/background/menu_bg_480x640.jpg",
repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
}]
};
LevelMobileHomeResources=[new ig.Image("media/graphics/game/mobile/home/background/menu_bg_480x640.jpg")]
});
ig.baked=!0;

ig.module("game.entities.game-background").requires("impact.entity").defines(function(){
EntityGameBackground=ig.Entity.extend({
zIndex:0,_wmDrawBox:!0,_wmBoxColor:"rgba(0, 0, 255, 0.7)",size:{
x:20,y:20
},images:[new ig.Image("media/graphics/game/desktop/background/bg01_640x480.jpg"),new ig.Image("media/graphics/game/desktop/background/bg02_640x480.jpg"),new ig.Image("media/graphics/game/desktop/background/bg03_640x480.jpg"),new ig.Image("media/graphics/game/desktop/background/bg04_640x480.jpg")],image:null,
backgroundId:0,previousBgId:0,alpha:1,draw:function(){
this.parent();
if(this.image){
if(0<this.previousBgId&&1>this.alpha){
var b=0.5*(ig.system.width-this.image.data.width),c=0.5*(ig.system.height-this.image.data.height);
this.images[this.previousBgId].draw(b,c)
}b=0.5*(ig.system.width-this.image.data.width);
c=0.5*(ig.system.height-this.image.data.height);
ig.system.context.globalAlpha=this.alpha;
this.image.draw(b,c);
ig.system.context.globalAlpha=1
}
},setBackgroundId:function(b){
if(!isNaN(b)&&!(b>this.images.length||
0>b)&&b!=this.backgroundId)this.previousBgId=this.backgroundId,this.backgroundId=b,this.image=this.images[this.backgroundId],this.alpha=0,this.tween({
alpha:1
},0.25,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.game-tooth").requires("impact.entity").defines(function(){
EntityGameTooth=ig.Entity.extend({
zIndex:2E3,_wmIgnore:!0,size:{
x:1,y:1
},alpha:1,shownPos:{
x:0,y:0
},hiddenPos:{
x:0,y:0
},teethImages:[[new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_00/tooth_00.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_00/tooth_01.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_00/tooth_02.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_00/tooth_03.png"),
new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_00/tooth_04.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_00/tooth_05.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_00/tooth_06.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_00/tooth_07.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_00/tooth_08.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_00/tooth_09.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_00/tooth_10.png"),
new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_00/tooth_11.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_00/tooth_12.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_00/tooth_13.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_00/tooth_14.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_00/tooth_15.png")],[new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_01/tooth_00.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_01/tooth_01.png"),
new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_01/tooth_02.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_01/tooth_03.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_01/tooth_04.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_01/tooth_05.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_01/tooth_06.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_01/tooth_07.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_01/tooth_08.png"),
new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_01/tooth_09.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_01/tooth_10.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_01/tooth_11.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_01/tooth_12.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_01/tooth_13.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_01/tooth_14.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_01/tooth_15.png")],
[new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_02/tooth_00.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_02/tooth_01.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_02/tooth_02.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_02/tooth_03.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_02/tooth_04.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_02/tooth_05.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_02/tooth_06.png"),
new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_02/tooth_07.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_02/tooth_08.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_02/tooth_09.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_02/tooth_10.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_02/tooth_11.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_02/tooth_12.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_02/tooth_13.png"),
new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_02/tooth_14.png"),new ig.Image("media/graphics/game/shared/game/mouth/tooth/set_02/tooth_15.png")]],blackImages:[new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_00/set/tooth_00.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_00/set/tooth_01.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_00/set/tooth_02.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_00/set/tooth_03.png"),
new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_00/set/tooth_04.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_00/set/tooth_05.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_00/set/tooth_06.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_00/set/tooth_07.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_00/set/tooth_08.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_00/set/tooth_09.png"),
new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_00/set/tooth_10.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_00/set/tooth_11.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_00/set/tooth_12.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_00/set/tooth_13.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_00/set/tooth_14.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_00/set/tooth_15.png")],
yellowImages:[new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_01/set/tooth_00.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_01/set/tooth_01.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_01/set/tooth_02.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_01/set/tooth_03.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_01/set/tooth_04.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_01/set/tooth_05.png"),
new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_01/set/tooth_06.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_01/set/tooth_07.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_01/set/tooth_08.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_01/set/tooth_09.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_01/set/tooth_10.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_01/set/tooth_11.png"),
new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_01/set/tooth_12.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_01/set/tooth_13.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_01/set/tooth_14.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_01/set/tooth_15.png")],plaqueImages:[new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_02/set/tooth_00.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_02/set/tooth_01.png"),
new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_02/set/tooth_02.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_02/set/tooth_03.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_02/set/tooth_04.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_02/set/tooth_05.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_02/set/tooth_06.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_02/set/tooth_07.png"),
new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_02/set/tooth_08.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_02/set/tooth_09.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_02/set/tooth_10.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_02/set/tooth_11.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_02/set/tooth_12.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_02/set/tooth_13.png"),
new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_02/set/tooth_14.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_02/set/tooth_15.png")],holeImages:[new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_03/00.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_03/01.png")],greenImages:[new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_04/00.png"),new ig.Image("media/graphics/game/shared/game/mouth/problem/problem_04/01.png")],
toothImage:null,toothOffset:{
x:0,y:0
},mouth:null,toothId:0,toothType:0,hideDistance:100,hasBlack:0,hasYellow:0,hasPlaque:0,hasGreen:0,hasHole:0,holeType:0,holeRelPos:{
x:0,y:0
},init:function(b,c,d){
this.parent(b,c,d);
this.shownPos.x=b;
this.shownPos.y=c;
this.hiddenPos.x=b;
this.hiddenPos.y=c
},setBounds:function(b,c,d,e,f,j){
this.mouth=b;
this.pos.x=this.mouth.pos.x+c;
this.pos.y=this.mouth.pos.y+d;
this.size.x=e;
this.size.y=f;
this.shownPos.x=this.mouth.pos.x+c;
this.shownPos.y=this.mouth.pos.y+d;
this.hiddenPos.x=
c;
this.hiddenPos.y=d;
this.zIndex=this.mouth.zIndex+j
},setToothId:function(b){
this.toothId=b;
this.toothType=0;
this.hiddenPos.y=8>b?this.shownPos.y+this.hideDistance:this.shownPos.y-this.hideDistance;
this.toothImage=this.teethImages[this.toothType][this.toothId]
},setToothType:function(b){
this.toothType=b;
this.toothImage=this.teethImages[this.toothType][this.toothId]
},setRandomHole:function(){
var b=this.holeImages[this.holeType].width,c=this.holeImages[this.holeType].height;
this.hasHole?this.holeType=
Math.floor(Math.random()*this.holeImages.length):this.hasGreen&&(this.holeType=Math.floor(Math.random()*this.greenImages.length),b=this.greenImages[this.holeType].width,c=this.greenImages[this.holeType].height);
b=3+Math.floor(Math.random()*(this.size.x-6-b));
c=3+Math.floor(Math.random()*(this.size.y-6-c));
this.holeRelPos.x=b;
this.holeRelPos.y=c
},resetProblems:function(){
this.hasHole=this.hasGreen=this.hasPlaque=this.hasYellow=this.hasBlack=0
},ready:function(){

},update:function(){
this.parent()
},draw:function(){
var b=
ig.system.context.globalAlpha,c=b*this.mouth.alpha*this.alpha;
ig.system.context.globalAlpha=c;
this.parent();
var d=this.mouth.pos.x+this.toothOffset.x,e=this.mouth.pos.y+this.toothOffset.y;
this.mouth&&this.toothImage&&this.toothImage.draw(d,e);
this.hasBlack?(ig.system.context.globalAlpha=c*this.hasBlack,this.blackImages[this.toothId].draw(d,e)):0<this.hasYellow&&(ig.system.context.globalAlpha=c*this.hasYellow,this.yellowImages[this.toothId].draw(d,e));
0<this.hasPlaque&&(ig.system.context.globalAlpha=
c*this.hasPlaque,this.plaqueImages[this.toothId].draw(d,e));
0<this.hasHole?(ig.system.context.globalAlpha=c*this.hasHole,d=this.pos.x+this.holeRelPos.x,e=this.pos.y+this.holeRelPos.y,this.holeImages[this.holeType].draw(d,e)):0<this.hasGreen&&(ig.system.context.globalAlpha=c*this.hasGreen,d=this.pos.x+this.holeRelPos.x,e=this.pos.y+this.holeRelPos.y,this.greenImages[this.holeType].draw(d,e));
ig.system.context.globalAlpha=b
},show:function(b){
null!=b&&0>=b?(this.pos.x=this.shownPos.x,this.pos.y=this.shownPos.y,
this.stopTweens(!1)):(null==b&&(b=0.5),this.pos.x=this.hiddenPos.x,this.pos.y=this.hiddenPos.y,this.tween({
pos:this.shownPos
},b,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start())
},hide:function(b){
null!=b&&0>=b?(this.pos.x=this.hiddenPos.x,this.pos.y=this.hiddenPos.y,this.stopTweens(!1)):(null==b&&(b=0.5),this.pos.x=this.shownPos.x,this.pos.y=this.shownPos.y,this.tween({
pos:this.hiddenPos
},b,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start())
}
})
});
ig.baked=!0;

ig.module("game.entities.game-mouth-water").requires("impact.entity").defines(function(){
EntityGameMouthWater=ig.Entity.extend({
zIndex:1950,_wmIgnore:!0,size:{
x:1,y:1
},alpha:1,waterImages:[new ig.Image("media/graphics/game/shared/game/mouth/water/water_0.png"),new ig.Image("media/graphics/game/shared/game/mouth/water/water_1.png"),new ig.Image("media/graphics/game/shared/game/mouth/water/water_2.png")],waterLevel:0,waterOffset:{
x:0,y:0
},mouth:null,fillRate:0.8,drainRate:0.8,init:function(b,c,d){
this.parent(b,
c,d)
},setBounds:function(b,c,d,e,f,j){
this.mouth=b;
this.pos.x=this.mouth.pos.x+c;
this.pos.y=this.mouth.pos.y+d;
this.size.x=e;
this.size.y=f;
this.zIndex=this.mouth.zIndex+j
},ready:function(){

},update:function(){
this.parent()
},draw:function(){
var b=ig.system.context.globalAlpha;
ig.system.context.globalAlpha=b*this.mouth.alpha*this.alpha;
this.parent();
if(this.mouth&&0<this.waterLevel){
var c=this.mouth.pos.x+this.waterOffset.x,d=this.mouth.pos.y+this.waterOffset.y,e=Math.floor(this.waterImages.length*
this.waterLevel);
0>e&&(e=0);
e>=this.waterImages.length&&(e=this.waterImages.length-1);
this.waterImages[e].draw(c,d)
}ig.system.context.globalAlpha=b
},fill:function(){
1<=this.waterLevel?this.waterLevel=1:(this.waterLevel+=this.fillRate*ig.system.tick,1<=this.waterLevel&&(this.waterLevel=1))
},drain:function(){
0>=this.waterLevel?this.waterLevel=0:(this.waterLevel-=this.drainRate*ig.system.tick,0>=this.waterLevel&&(this.waterLevel=0))
}
})
});
ig.baked=!0;

ig.module("game.entities.game-mouth").requires("impact.entity","game.entities.game-tooth","game.entities.game-mouth-water").defines(function(){
EntityGameMouth=ig.Entity.extend({
zIndex:1900,_wmIgnore:!0,size:{
x:170,y:93
},alpha:1,character:null,teethBounds:[{
x:13,y:19,w:14,h:12,z:11
},{
x:27,y:12,w:15,h:17,z:12
},{
x:43,y:7,w:19,h:20,z:13
},{
x:63,y:4,w:21,h:23,z:14
},{
x:84,y:4,w:21,h:23,z:14
},{
x:105,y:7,w:19,h:20,z:13
},{
x:125,y:12,w:15,h:17,z:12
},{
x:141,y:19,w:14,h:12,z:11
},{
x:13,y:58,w:14,h:12,z:11
},{
x:27,
y:62,w:15,h:17,z:12
},{
x:43,y:64,w:19,h:20,z:13
},{
x:63,y:64,w:21,h:23,z:14
},{
x:84,y:64,w:21,h:23,z:14
},{
x:105,y:64,w:19,h:20,z:13
},{
x:125,y:62,w:15,h:17,z:12
},{
x:141,y:58,w:14,h:12,z:11
}],waterBounds:{
x:25,y:46,w:117,h:15,z:5
},teeth:[],water:null,init:function(b,c,d){
this.parent(b,c,d);
this.spawnWater();
this.spawnTeeth()
},ready:function(){

},draw:function(){
this.parent()
},update:function(){
this.parent()
},spawnNewSet:function(){
this.setRandomToothProblem()
},spawnSnapshot:function(){
for(var b=0;
b<this.teeth.length;
b++){
var c=
this.teeth[b],d=ig.game.snapshots[ig.game.selectedSnapshot];
c.hasBlack=d.teeth[b].hasBlack;
c.hasYellow=d.teeth[b].hasYellow;
c.hasPlaque=d.teeth[b].hasPlaque;
c.hasHole=d.teeth[b].hasHole;
c.hasGreen=d.teeth[b].hasGreen;
c.holeType=d.teeth[b].holeType;
c.holeRelPos={

};
c.holeRelPos.x=d.teeth[b].holeRelPos.x;
c.holeRelPos.y=d.teeth[b].holeRelPos.y
}
},setPosition:function(b,c){
this.pos.x=b;
this.pos.y=c;
for(var d=0;
d<this.teeth.length;
d++){
var e=this.teeth[d];
b=this.teethBounds[d].x;
c=this.teethBounds[d].y;

var f=this.teethBounds[d].w,j=this.teethBounds[d].h,n=this.teethBounds[d].z;
e.setBounds(this,b,c,f,j,n)
}this.water&&(b=this.waterBounds.x,c=this.waterBounds.y,f=this.waterBounds.w,j=this.waterBounds.h,n=this.waterBounds.z,this.water.setBounds(this,b,c,f,j,n))
},spawnWater:function(){
var b=this.waterBounds.x,c=this.waterBounds.y,d=this.waterBounds.w,e=this.waterBounds.h,f=this.waterBounds.z,j=ig.game.spawnEntity(EntityGameMouthWater,this.pos.x+b,this.pos.y+c);
j.setBounds(this,b,c,d,e,f);
this.water=
j
},spawnTeeth:function(){
for(var b=0;
b<this.teethBounds.length;
b++){
var c=this.teethBounds[b].x,d=this.teethBounds[b].y,e=this.teethBounds[b].w,f=this.teethBounds[b].h,j=this.teethBounds[b].z,n=ig.game.spawnEntity(EntityGameTooth,this.pos.x+c,this.pos.y+d);
n.setBounds(this,c,d,e,f,j);
n.setToothId(b);
this.teeth.push(n)
}ig.game.sortEntitiesDeferred()
},setRandomToothProblem:function(){
for(var b=0;
b<this.teeth.length;
b++){
var c=this.teeth[b],d=Math.floor(3*Math.random());
switch(d){
case 1:c.hasBlack=1;

break;
case 2:c.hasYellow=1
}d=Math.floor(3*Math.random());
switch(d){
case 2:c.hasPlaque=1
}d=Math.floor(4*Math.random());
switch(d){
case 1:c.hasHole=1;
break;
case 2:c.hasGreen=1
}c.setRandomHole()
}
}
})
});
ig.baked=!0;

ig.module("game.entities.game-character").requires("impact.entity","game.entities.game-mouth").defines(function(){
EntityGameCharacter=ig.Entity.extend({
zIndex:700,size:{
x:480,y:640
},shownPos:{
x:0,y:0
},hiddenPos:{
x:0,y:0
},normalSheets:[new ig.AnimationSheet("media/graphics/game/shared/game/character/00/character00-normal.png",480,640),new ig.AnimationSheet("media/graphics/game/shared/game/character/01/character01-normal.png",480,640),new ig.AnimationSheet("media/graphics/game/shared/game/character/02/character02-normal.png",
480,640),new ig.AnimationSheet("media/graphics/game/shared/game/character/03/character03-normal.png",480,640),new ig.AnimationSheet("media/graphics/game/shared/game/character/04/character04-normal.png",480,640)],eyeSheets:[new ig.AnimationSheet("media/graphics/game/shared/game/character/00/character00-eyes.png",480,640),new ig.AnimationSheet("media/graphics/game/shared/game/character/01/character01-eyes.png",480,640),new ig.AnimationSheet("media/graphics/game/shared/game/character/02/character02-eyes.png",
480,640),new ig.AnimationSheet("media/graphics/game/shared/game/character/03/character03-eyes.png",480,640),new ig.AnimationSheet("media/graphics/game/shared/game/character/04/character04-eyes.png",480,640)],painSheets:[new ig.AnimationSheet("media/graphics/game/shared/game/character/00/character00-pain.png",480,640),new ig.AnimationSheet("media/graphics/game/shared/game/character/01/character01-pain.png",480,640),new ig.AnimationSheet("media/graphics/game/shared/game/character/02/character02-pain.png",
480,640),new ig.AnimationSheet("media/graphics/game/shared/game/character/03/character03-pain.png",480,640),new ig.AnimationSheet("media/graphics/game/shared/game/character/04/character04-pain.png",480,640)],bruiseSheets:[new ig.AnimationSheet("media/graphics/game/shared/game/character/00/character00-bruise.png",480,640),new ig.AnimationSheet("media/graphics/game/shared/game/character/01/character01-bruise.png",480,640),new ig.AnimationSheet("media/graphics/game/shared/game/character/02/character02-bruise.png",
480,640),new ig.AnimationSheet("media/graphics/game/shared/game/character/03/character03-bruise.png",480,640),new ig.AnimationSheet("media/graphics/game/shared/game/character/04/character04-bruise.png",480,640)],kissSheets:[new ig.AnimationSheet("media/graphics/game/shared/game/kissmark1.png",480,640),new ig.AnimationSheet("media/graphics/game/shared/game/kissmark2.png",480,640),new ig.AnimationSheet("media/graphics/game/shared/game/kissmark3.png",480,640)],isBlinking:!1,isPain:!1,hasBruise:!1,hasKissmark:0,
blinkAnim:null,eyeAnim:null,painAnim:null,bruiseAnim:null,kissAnim:null,chartype:-1,mouth:null,mouthOffset:{
x:155,y:308
},blinkTimer:null,painTimer:null,init:function(b,c,d){
this.parent(b,c,d);
this.shownPos.x=b;
this.shownPos.y=c;
this.hiddenPos.x=ig.system.width+this.offset.x;
this.hiddenPos.y=c;
this.kissAnim=[new ig.Animation(this.kissSheets[0],1,[0]),new ig.Animation(this.kissSheets[1],1,[0]),new ig.Animation(this.kissSheets[2],1,[0])];
ig.global.wm?this.currentAnim=new ig.Animation(this.normalSheets[0],
1,[0]):this.spawnMouth()
},ready:function(){
this.isBlinking=!1;
this.blinkTimer=new ig.Timer;
this.blinkTimer.set(2+4*Math.random())
},update:function(){
this.parent();
this.mouth&&this.mouth.setPosition(this.pos.x+this.mouthOffset.x,this.pos.y+this.mouthOffset.y);
this.blinkTimer&&0<=this.blinkTimer.delta()&&(this.isBlinking?this.isBlinking&&(this.isBlinking=!1,this.blinkTimer.set(2+4*Math.random())):(this.isBlinking=!0,this.blinkTimer.set(0.2+0.2*Math.random())));
this.painTimer&&0<=this.painTimer.delta()&&
this.isPain&&(this.isPain=!1,this.painTimer=null)
},draw:function(){
this.parent();
this.isBlinking||this.blinkAnim&&this.blinkAnim.draw(this.pos.x,this.pos.y);
this.hasBruise&&this.bruiseAnim&&this.bruiseAnim.draw(this.pos.x,this.pos.y);
this.isPain&&this.painAnim&&this.painAnim.draw(this.pos.x,this.pos.y);
if(0<this.hasKissmark){
var b=3;
b>this.hasKissmark&&(b=this.hasKissmark);
for(var c=0;
c<b;
c++)this.kissAnim[c]&&this.kissAnim[c].draw(this.pos.x,this.pos.y)
}
},show:function(b){
null!=b&&0>=b?(this.pos.x=
this.shownPos.x,this.pos.y=this.shownPos.y,this.stopTweens(!1)):(null==b&&(b=0.5),this.pos.x=this.hiddenPos.x,this.pos.y=this.hiddenPos.y,this.tween({
pos:this.shownPos
},b,{
easing:ig.Tween.Easing.Elastic.EaseOut
}).start())
},hide:function(b){
null!=b&&0>=b?(this.pos.x=this.hiddenPos.x,this.pos.y=this.hiddenPos.y,this.stopTweens(!1)):(null==b&&(b=0.5),this.pos.x=this.shownPos.x,this.pos.y=this.shownPos.y,this.tween({
pos:this.hiddenPos
},b,{
easing:ig.Tween.Easing.Elastic.EaseIn
}).start())
},hideLeft:function(){
this.pos.x=
this.shownPos.x;
this.pos.y=this.shownPos.y;
this.tween({
pos:{
x:-(this.size.x+this.offset.x)
}
},0.5,{
easing:ig.Tween.Easing.Elastic.EaseIn
}).start()
},setChartype:function(b){
null!=b&&(0>b&&(b=0),b>=this.normalSheets.length&&(b=this.normalSheets.length-1),this.chartype=b,this.currentAnim=new ig.Animation(this.normalSheets[this.chartype],1,[0]),this.blinkAnim=new ig.Animation(this.eyeSheets[this.chartype],1,[0]),this.painAnim=new ig.Animation(this.painSheets[this.chartype],1,[0]),this.bruiseAnim=new ig.Animation(this.bruiseSheets[this.chartype],
1,[0]))
},spawnMouth:function(){
this.mouth=ig.game.spawnEntity(EntityGameMouth,this.pos.x+this.mouthOffset.x,this.pos.y+this.mouthOffset.y)
},doPain:function(b){
isNaN(b)||0==b||(this.painTimer?b>-this.painTimer.delta()&&this.painTimer.set(b):(this.painTimer=new ig.Timer,this.painTimer.set(b),this.isPain=!0))
}
})
});
ig.baked=!0;

ig.module("game.entities.game-table").requires("impact.entity").defines(function(){
EntityGameTable=ig.Entity.extend({
zIndex:800,animSheet:new ig.AnimationSheet("media/graphics/game/shared/game/table.png",640,111),size:{
x:640,y:111
},shownPos:{
x:0,y:0
},hiddenPos:{
x:0,y:0
},isMoving:!1,tools:[],toolsFrozen:!1,popup:null,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.shownPos.x=b;
this.shownPos.y=c;
this.hiddenPos.x=b;
this.hiddenPos.y=ig.system.height+this.offset.y+50
},ready:function(){
tools=
ig.game.getEntitiesByType(EntityGameToolBase);
for(var b=0;
b<this.tools.length;
b++)this.tools[b].setTable(this)
},update:function(){
this.parent();
if(this.isMoving)for(var b=0;
b<this.tools.length;
b++)this.tools[b].updatePosition()
},show:function(b){
null!=b&&0>=b?(this.pos.x=this.shownPos.x,this.pos.y=this.shownPos.y,this.stopTweens(!1)):(null==b&&(b=0.5),this.pos.x=this.hiddenPos.x,this.pos.y=this.hiddenPos.y,this.tween({
pos:this.shownPos
},b,{
easing:ig.Tween.Easing.Quadratic.EaseOut,entity:this,onComplete:function(){
this.entity.isMoving=
!1
}
}).start(),this.isMoving=!0)
},hide:function(b){
null!=b&&0>=b?(this.pos.x=this.hiddenPos.x,this.pos.y=this.hiddenPos.y,this.stopTweens(!1)):(null==b&&(b=0.5),this.pos.x==this.hiddenPos.x&&this.pos.y==this.hiddenPos.y||(this.pos.x=this.shownPos.x,this.pos.y=this.shownPos.y,this.tween({
pos:this.hiddenPos
},b,{
easing:ig.Tween.Easing.Quadratic.EaseIn,entity:this,onComplete:function(){
this.entity.isMoving=!1
}
}).start(),this.isMoving=!0,this.popup&&!this.popup.hidden&&(this.popup.stopTweens(!1),this.popup.hide())))
},
addTool:function(b){
if(b){
for(var c=0;
c<this.tools.length;
c++)if(this.tools[c]===b)return;
this.tools.push(b)
}
},freezeTools:function(){
this.toolsFrozen=!0;
for(var b=0;
b<this.tools.length;
b++)this.tools[b].type=ig.Entity.TYPE.NONE
},unfreezeTools:function(){
this.toolsFrozen=!1;
for(var b=0;
b<this.tools.length;
b++)this.tools[b].type=ig.Entity.TYPE.B
},showPopupReplace:function(b,c){
this.popup&&this.popup.kill();
isNaN(b)&&(b=0);
c&&(this.popup=ig.game.spawnEntity(EntityGamePopupReplace,0,0),this.popup.callingTool=
c,this.popup.toothOrientation=b,this.popup.shownPos.x=0.5*(ig.system.width-this.popup.size.x),this.popup.shownPos.y=ig.system.height-this.popup.size.y,this.popup.hiddenPos.x=this.popup.shownPos.x,this.popup.hiddenPos.y=ig.system.height+this.popup.offset.y,this.popup.show(),this.freezeTools())
},hidePopupReplace:function(){
this.unfreezeTools();
this.popup.hide();
this.hitTooth&&(this.hitTooth.alpha=1,this.hitTooth=null)
},addContents:function(b){
for(var c=null,d=0;
d<this.tools.length;
d++)if("undefined"!==
typeof this.tools[d].contents){
c=this.tools[d];
break
}c.addContents(b)
}
})
});
ig.baked=!0;

ig.module("game.entities.game-light").requires("impact.entity").defines(function(){
EntityGameLight=ig.Entity.extend({
zIndex:850,type:ig.Entity.TYPE.B,size:{
x:215,y:176
},relDrawPos:{
x:0,y:0
},overlayImage:new ig.Image("media/graphics/game/desktop/game/light-overlay_640x480.png"),images:[new ig.Image("media/graphics/game/shared/game/light/light_off.png"),new ig.Image("media/graphics/game/shared/game/light/light_on.png")],image:null,isTurnedOn:!1,shownPos:{
x:0,y:0
},hiddenPos:{
x:0,y:0
},init:function(b,
c,d){
this.parent(b,c,d);
this.image=this.images[0];
this.shownPos.x=b;
this.shownPos.y=c;
this.hiddenPos.x=b;
this.hiddenPos.y=-(this.size.y+2*this.offset.y)
},ready:function(){
this.parent()
},draw:function(){
this.parent();
ig.global.wm?this.image.draw(this.pos.x-ig.game._rscreen.x,this.pos.y-ig.game._rscreen.y):this.image&&(this.isTurnedOn&&this.overlayImage.draw(0,0),this.image.draw(this.pos.x,this.pos.y))
},update:function(){
this.parent()
},show:function(b){
null!=b&&0>=b?(this.pos.x=this.shownPos.x,this.pos.y=
this.shownPos.y,this.stopTweens(!1),this.type=ig.Entity.TYPE.B):(null==b&&(b=0.5),this.pos.x==this.shownPos.x&&this.pos.y==this.shownPos.y||(this.pos.x=this.hiddenPos.x,this.pos.y=this.hiddenPos.y,this.tween({
pos:this.shownPos
},b,{
easing:ig.Tween.Easing.Elastic.EaseOut
}).start(),this.type=ig.Entity.TYPE.B))
},hide:function(b){
null!=b&&0>=b?(this.pos.x=this.hiddenPos.x,this.pos.y=this.hiddenPos.y,this.stopTweens(!1),this.type=ig.Entity.TYPE.NONE,this.turnOff()):(null==b&&(b=0.5),this.pos.x==this.hiddenPos.x&&
this.pos.y==this.hiddenPos.y||(this.pos.x=this.shownPos.x,this.pos.y=this.shownPos.y,this.tween({
pos:this.hiddenPos
},b,{
easing:ig.Tween.Easing.Elastic.EaseIn
}).start(),this.type=ig.Entity.TYPE.NONE,this.turnOff()))
},clicked:function(){
this.isTurnedOn?this.turnOff():this.turnOn()
},turnOn:function(){
this.isTurnedOn=!0;
this.image=this.images[1]
},turnOff:function(){
this.isTurnedOn=!1;
this.image=this.images[0]
}
})
});
ig.baked=!0;

ig.module("game.entities.game-button-decor").requires("impact.entity").defines(function(){
EntityGameButtonDecor=ig.Entity.extend({
zIndex:900,type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/shared/button-right.png",68,68),size:{
x:58,y:58
},offset:{
x:5,y:5
},shownPos:{
x:0,y:0
},hiddenPos:{
x:0,y:0
},control:null,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.shownPos.x=b;
this.shownPos.y=c;
this.hiddenPos.x=ig.system.width+this.offset.x;
this.hiddenPos.y=
c
},ready:function(){
this.control=ig.game.getEntitiesByType(EntityGameControl)[0]
},show:function(b){
null!=b&&0>=b?(this.pos.x=this.shownPos.x,this.pos.y=this.shownPos.y,this.stopTweens(!1)):(null==b&&(b=0.5),this.pos.x==this.shownPos.x&&this.pos.y==this.shownPos.y||(this.pos.x=this.hiddenPos.x,this.pos.y=this.hiddenPos.y,this.tween({
pos:this.shownPos
},b,{
easing:ig.Tween.Easing.Elastic.EaseOut
}).start()))
},hide:function(b){
null!=b&&0>=b?(this.pos.x=this.hiddenPos.x,this.pos.y=this.hiddenPos.y,this.stopTweens(!1)):
(null==b&&(b=0.5),this.pos.x==this.hiddenPos.x&&this.pos.y==this.hiddenPos.y||(this.pos.x=this.shownPos.x,this.pos.y=this.shownPos.y,this.tween({
pos:this.hiddenPos
},b,{
easing:ig.Tween.Easing.Elastic.EaseIn
}).start()))
},released:function(){
if(!(0<this.tweens.length)){
this.control.table.hide();
this.control.light.hide();
this.hide();
this.tween({

},0.5,{
easing:ig.Tween.Easing.Elastic.EaseIn,entity:this,onComplete:function(){
this.entity.control.showDecorUI()
}
}).start();
try{
ig.game.clickSound.play()
}catch(b){
console.log(b)
}
}
}
})
});

ig.baked=!0;

ig.module("game.entities.game-button-save").requires("impact.entity").defines(function(){
EntityGameButtonSave=ig.Entity.extend({
zIndex:900,type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/shared/button-save.png",68,68),size:{
x:58,y:58
},offset:{
x:5,y:5
},shownPos:{
x:0,y:0
},hiddenPos:{
x:0,y:0
},control:null,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.shownPos.x=b;
this.shownPos.y=c;
this.hiddenPos.x=ig.system.width+this.offset.x;
this.hiddenPos.y=c
},
ready:function(){
this.control=ig.game.getEntitiesByType(EntityGameControl)[0]
},show:function(b){
null!=b&&0>=b?(this.pos.x=this.shownPos.x,this.pos.y=this.shownPos.y,this.stopTweens(!1)):(null==b&&(b=0.5),this.pos.x==this.shownPos.x&&this.pos.y==this.shownPos.y||(this.pos.x=this.hiddenPos.x,this.pos.y=this.hiddenPos.y,this.tween({
pos:this.shownPos
},b,{
easing:ig.Tween.Easing.Elastic.EaseOut
}).start()))
},hide:function(b){
null!=b&&0>=b?(this.pos.x=this.hiddenPos.x,this.pos.y=this.hiddenPos.y,this.stopTweens(!1)):
(null==b&&(b=0.5),this.pos.x==this.hiddenPos.x&&this.pos.y==this.hiddenPos.y||(this.pos.x=this.shownPos.x,this.pos.y=this.shownPos.y,this.tween({
pos:this.hiddenPos
},b,{
easing:ig.Tween.Easing.Elastic.EaseIn
}).start()))
},released:function(){
this.control.saveSnapshot();
try{
ig.game.clickSound.play()
}catch(b){
console.log(b)
}
}
})
});
ig.baked=!0;

ig.module("game.entities.game-button-home").requires("impact.entity","game.entities.home-button-home").defines(function(){
EntityGameButtonHome=EntityHomeButtonHome.extend({
zIndex:900,control:null,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.control=ig.game.getEntitiesByType(EntityGameControl)[0];
null==this.control&&(this.control=ig.game.getEntitiesByType(EntityGalleryviewControl)[0])
},released:function(){
this.control&&this.control.goBackToHome();
try{
ig.game.clickSound.play()
}catch(b){
console.log(b)
}
}
})
});

ig.baked=!0;

ig.module("game.entities.game-button-reset").requires("impact.entity").defines(function(){
EntityGameButtonReset=ig.Entity.extend({
zIndex:900,type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/shared/button-reset.png",68,68),size:{
x:58,y:58
},offset:{
x:5,y:5
},shownPos:{
x:0,y:0
},hiddenPos:{
x:0,y:0
},control:null,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.shownPos.x=b;
this.shownPos.y=c;
this.hiddenPos.x=ig.system.width+this.offset.x;
this.hiddenPos.y=c
},
ready:function(){
this.control=ig.game.getEntitiesByType(EntityGameControl)[0]
},show:function(b){
null!=b&&0>=b?(this.pos.x=this.shownPos.x,this.pos.y=this.shownPos.y,this.stopTweens(!1)):(null==b&&(b=0.5),this.pos.x==this.shownPos.x&&this.pos.y==this.shownPos.y||(this.pos.x=this.hiddenPos.x,this.pos.y=this.hiddenPos.y,this.tween({
pos:this.shownPos
},b,{
easing:ig.Tween.Easing.Elastic.EaseOut
}).start()))
},hide:function(b){
null!=b&&0>=b?(this.pos.x=this.hiddenPos.x,this.pos.y=this.hiddenPos.y,this.stopTweens(!1)):
(null==b&&(b=0.5),this.pos.x==this.hiddenPos.x&&this.pos.y==this.hiddenPos.y||(this.pos.x=this.shownPos.x,this.pos.y=this.shownPos.y,this.tween({
pos:this.hiddenPos
},b,{
easing:ig.Tween.Easing.Elastic.EaseIn
}).start()))
},released:function(){
this.control.resetCharacter();
try{
ig.game.clickSound.play()
}catch(b){
console.log(b)
}
}
})
});
ig.baked=!0;

ig.module("game.entities.game-button-kiss").requires("impact.entity").defines(function(){
EntityGameButtonKiss=ig.Entity.extend({
zIndex:900,type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/shared/decor/button-kiss.png",105,64),size:{
x:95,y:54
},offset:{
x:5,y:5
},shownPos:{
x:0,y:0
},hiddenPos:{
x:0,y:0
},control:null,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.shownPos.x=b;
this.shownPos.y=c;
this.hiddenPos.x=-(this.size.x+this.offset.x);
this.hiddenPos.y=
c
},ready:function(){
this.control=ig.game.getEntitiesByType(EntityGameControl)[0]
},show:function(b){
null!=b&&0>=b?(this.pos.x=this.shownPos.x,this.pos.y=this.shownPos.y,this.stopTweens(!1)):(null==b&&(b=0.5),this.pos.x==this.shownPos.x&&this.pos.y==this.shownPos.y||(this.pos.x=this.hiddenPos.x,this.pos.y=this.hiddenPos.y,this.tween({
pos:this.shownPos
},b,{
easing:ig.Tween.Easing.Elastic.EaseOut
}).start()))
},hide:function(b){
null!=b&&0>=b?(this.pos.x=this.hiddenPos.x,this.pos.y=this.hiddenPos.y,this.stopTweens(!1)):
(null==b&&(b=0.5),this.pos.x==this.hiddenPos.x&&this.pos.y==this.hiddenPos.y||(this.pos.x=this.shownPos.x,this.pos.y=this.shownPos.y,this.tween({
pos:this.hiddenPos
},b,{
easing:ig.Tween.Easing.Elastic.EaseIn
}).start()))
},released:function(){
this.control.kissCharacter();
try{
ig.game.clickSound.play()
}catch(b){
console.log(b)
}
}
})
});
ig.baked=!0;

ig.module("game.entities.game-tool-base").requires("impact.entity").defines(function(){
EntityGameToolBase=ig.Entity.extend({
zIndex:2500,_wmIgnore:!0,type:ig.Entity.TYPE.B,pos:{
x:0,y:0
},size:{
x:1,y:1
},relDrawPos:{
x:0,y:0
},alpha:1,relContactBounds:{
x:0,y:0,w:0,h:0
},toolType:0,table:null,tableRelPos:{
x:0,y:0
},mouth:null,control:null,image:null,pointer:null,dragLimitX:null,dragLimitY:null,dragRelPos:{
x:0,y:0
},isDragging:!1,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.parent();
this.pointer=
ig.game.getEntitiesByType(EntityPointer)[0];
this.mouth=ig.game.getEntitiesByType(EntityGameMouth)[0];
this.control=ig.game.getEntitiesByType(EntityGameControl)[0];
if(this.table=ig.game.getEntitiesByType(EntityGameTable)[0])this.tableRelPos.x=this.pos.x-this.table.pos.x,this.tableRelPos.y=this.pos.y-this.table.pos.y;
this.table.addTool(this)
},draw:function(){
this.parent();
if(ig.global.wm){
var b=this.pos.x+this.relDrawPos.x-ig.game._rscreen.x,c=this.pos.y+this.relDrawPos.y-ig.game._rscreen.y;
this.image.draw(b,
c)
}else this.image&&(b=this.pos.x+this.relDrawPos.x,c=this.pos.y+this.relDrawPos.y,this.dragLimitX&&(b<this.dragLimitX.floor?b=this.dragLimitX.floor:b+this.size.x>this.dragLimitX.ceil&&(b=this.dragLimitX.ceil-this.size.x)),this.dragLimitY&&(c<this.dragLimitY.floor?c=this.dragLimitY.floor:c+this.size.y>this.dragLimitY.ceil&&(c=this.dragLimitY.ceil-this.size.y)),this.image.draw(b,c))
},update:function(){
this.parent();
this.isDragging&&(this.pos.x=this.pointer.pos.x+this.dragRelPos.x,this.pos.y=this.pointer.pos.y+
this.dragRelPos.y)
},clicked:function(){
this.isDragging=!0;
this.dragRelPos.x=this.pos.x-this.pointer.pos.x;
this.dragRelPos.y=this.pos.y-this.pointer.pos.y;
this.zIndex+=1E3;
ig.game.sortEntitiesDeferred()
},lostPointer:function(){

},released:function(){
if(this.isDragging){
this.isDragging=!1;
var b={
x:0,y:0
};
b.x=this.table.pos.x+this.tableRelPos.x;
b.y=this.table.pos.y+this.tableRelPos.y;
this.tween({
pos:b
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start();
this.zIndex-=1E3;
ig.game.sortEntitiesDeferred()
}
},
setTable:function(b){
this.table=b;
this.tableRelPos.x=this.pos.x-this.table.pos.x;
this.tableRelPos.y=this.pos.y-this.table.pos.y
},updatePosition:function(){
this.isDragging||(this.pos.x=this.table.pos.x+this.tableRelPos.x,this.pos.y=this.table.pos.y+this.tableRelPos.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.game-tool4").requires("impact.entity","game.entities.game-tool-base").defines(function(){
EntityGameTool4=EntityGameToolBase.extend({
_wmIgnore:!1,size:{
x:20,y:116
},relDrawPos:{
x:-5,y:0
},relContactBounds:{
x:0,y:0,w:8,h:8
},toolType:4,image:new ig.Image("media/graphics/game/shared/game/toolpics/tool04/tool_04.png"),init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.parent()
},update:function(){
this.parent();
if(this.isDragging){
var b=this.pos.y+this.relDrawPos.y,c,d,
e;
c=this.pos.x+this.relDrawPos.x+this.relContactBounds.x;
b+=this.relContactBounds.y;
d=c+this.relContactBounds.w;
e=b+this.relContactBounds.h;
for(var f=0,j=0,n=0;
n<this.mouth.teeth.length;
n++){
var p=this.mouth.teeth[n],m,q,u,l;
m=p.pos.x;
q=p.pos.y;
u=p.pos.x+p.size.x;
l=p.pos.y+p.size.y;
m=Math.max(c,m);
u=Math.min(d,u);
q=Math.max(b,q);
l=Math.min(e,l);
m<u&&q<l&&(l=(u-m)*(l-q),l>f&&(f=l,this.hitTooth&&(this.hitTooth.alpha=1,this.hitTooth=null),0<p.hasGreen&&(this.hitTooth=p)),j+=1);
if(2<=j)break
}if(this.hitTooth)if(0==
j)this.hitTooth.alpha=1,this.hitTooth=null;
else if(0<this.hitTooth.hasGreen){
this.hitTooth.hasGreen-=0.5*ig.system.tick;
this.table.addContents(0.125*ig.system.tick);
this.control.character.doPain(0.2);
try{
null==ig.game.clickSound._activeNode()&&ig.game.clickSound.play()
}catch(r){
console.log(r)
}
}
}
},draw:function(){
this.parent()
},clicked:function(){
this.parent();
this.control.toolNote.showNoteType(4)
},released:function(){
this.parent();
this.control.toolNote.hide();
try{
ig.game.clickSound.stop()
}catch(b){
console.log(b)
}this.hitTooth&&
(this.hitTooth.alpha=1,this.hitTooth=null)
}
})
});
ig.baked=!0;

ig.module("game.entities.game-tool3").requires("impact.entity","game.entities.game-tool-base").defines(function(){
EntityGameTool3=EntityGameToolBase.extend({
_wmIgnore:!1,size:{
x:20,y:114
},relDrawPos:{
x:-5,y:0
},relContactBounds:{
x:0,y:2,w:13,h:30
},brushOffset:{
x:0,y:0
},toolType:3,image:new ig.Image("media/graphics/game/shared/game/toolpics/tool03/tool_03.png"),brushingTween:null,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.parent()
},update:function(){
this.parent();
if(this.isDragging){
var b=
this.pos.y+this.relDrawPos.y,c,d,e;
c=this.pos.x+this.relDrawPos.x+this.relContactBounds.x;
b+=this.relContactBounds.y;
d=c+this.relContactBounds.w;
e=b+this.relContactBounds.h;
for(var f=0,j=0,n=0;
n<this.mouth.teeth.length;
n++){
var p=this.mouth.teeth[n],m,q,u,l;
m=p.pos.x;
q=p.pos.y;
u=p.pos.x+p.size.x;
l=p.pos.y+p.size.y;
m=Math.max(c,m);
u=Math.min(d,u);
q=Math.max(b,q);
l=Math.min(e,l);
m<u&&q<l&&(l=(u-m)*(l-q),l>f&&(f=l,this.hitTooth&&(this.hitTooth.alpha=1,this.hitTooth=null),0<p.hasYellow&&(this.hitTooth=
p)),j+=1);
if(2<=j)break
}if(this.hitTooth)if(0==j)this.hitTooth.alpha=1,this.hitTooth=null,this.stopBrushing();
else if(0<this.hitTooth.hasYellow){
this.hitTooth.hasYellow-=0.3*ig.system.tick;
this.table.addContents(0.075*ig.system.tick);
this.startBrushing();
this.control.character.doPain(0.2);
try{
null==ig.game.brushSound._activeNode()&&ig.game.brushSound.play()
}catch(r){
console.log(r)
}
}else{
this.stopBrushing();
try{
ig.game.brushSound.stop()
}catch(v){
console.log(v)
}
}else this.stopBrushing()
}
},draw:function(){
if(ig.global.wm){
var b=
this.pos.x+this.relDrawPos.x-ig.game._rscreen.x,c=this.pos.y+this.relDrawPos.y-ig.game._rscreen.y;
this.image.draw(b,c)
}else this.image&&(b=this.pos.x+this.relDrawPos.x+this.brushOffset.x,c=this.pos.y+this.relDrawPos.y+this.brushOffset.y,this.image.draw(b,c))
},clicked:function(){
this.parent();
this.control.toolNote.showNoteType(1)
},released:function(){
this.parent();
this.control.toolNote.hide();
this.hitTooth&&(this.hitTooth.alpha=1,this.hitTooth=null,this.stopBrushing())
},startBrushing:function(){
this.brushTween||
(this.brushTween=this.tween({
brushOffset:{
x:-8
}
},0.05,{
easing:ig.Tween.Easing.Quadratic.EaseOut,entity:this,onComplete:function(){
this.entity.brushStage2()
}
}),this.brushTween.start())
},brushStage2:function(){
this.brushTween=this.tween({
brushOffset:{
x:8
}
},0.1,{
easing:ig.Tween.Easing.Quadratic.EaseInOut,entity:this,onComplete:function(){
this.entity.brushStage3()
}
});
this.brushTween.start()
},brushStage3:function(){
this.brushTween=this.tween({
brushOffset:{
x:-8
}
},0.1,{
easing:ig.Tween.Easing.Quadratic.EaseInOut,
entity:this,onComplete:function(){
this.entity.brushStage2()
}
});
this.brushTween.start()
},stopBrushing:function(){
this.brushTween&&!this.brushTween.stopBrushing&&(this.brushTween.stop(!1),this.brushTween=null,this.brushTween=this.tween({
brushOffset:{
x:0
}
},0.05,{
easing:ig.Tween.Easing.Quadratic.EaseOut,entity:this,stopBrushing:!0,onComplete:function(){
this.entity.brushTween=null
}
}),this.brushTween.start())
}
})
});
ig.baked=!0;

ig.module("game.entities.game-tool5").requires("impact.entity","game.entities.game-tool-base").defines(function(){
EntityGameTool5=EntityGameToolBase.extend({
_wmIgnore:!1,size:{
x:36,y:112
},relDrawPos:{
x:-5,y:0
},relContactBounds:{
x:0,y:5,w:5,h:9
},toolType:5,image:new ig.Image("media/graphics/game/shared/game/toolpics/tool05/tool_05.png"),init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.parent()
},update:function(){
this.parent();
if(this.isDragging){
var b=this.pos.y+this.relDrawPos.y,c,d,
e;
c=this.pos.x+this.relDrawPos.x+this.relContactBounds.x;
b+=this.relContactBounds.y;
d=c+this.relContactBounds.w;
e=b+this.relContactBounds.h;
for(var f=0,j=0,n=0;
n<this.mouth.teeth.length;
n++){
var p=this.mouth.teeth[n],m,q,u,l;
m=p.pos.x;
q=p.pos.y;
u=p.pos.x+p.size.x;
l=p.pos.y+p.size.y;
m=Math.max(c,m);
u=Math.min(d,u);
q=Math.max(b,q);
l=Math.min(e,l);
m<u&&q<l&&(l=(u-m)*(l-q),l>f&&(f=l,this.hitTooth&&(this.hitTooth.alpha=1,this.hitTooth=null),0<p.hasHole&&(this.hitTooth=p)),j+=1);
if(2<=j)break
}if(this.hitTooth)if(0==
j)this.hitTooth.alpha=1,this.hitTooth=null;
else if(0<this.hitTooth.hasHole){
this.hitTooth.hasHole-=0.5*ig.system.tick;
this.table.addContents(0.125*ig.system.tick);
this.control.character.doPain(0.2);
try{
null==ig.game.drillSound._activeNode()&&ig.game.drillSound.play()
}catch(r){
console.log(r)
}
}
}
},draw:function(){
this.parent()
},clicked:function(){
this.parent();
this.control.toolNote.showNoteType(3)
},released:function(){
this.parent();
this.control.toolNote.hide();
try{
ig.game.drillSound.stop()
}catch(b){
console.log(b)
}this.hitTooth&&
(this.hitTooth.alpha=1,this.hitTooth=null)
}
})
});
ig.baked=!0;

ig.module("game.entities.game-popup-base").requires("impact.entity").defines(function(){
EntityGamePopupBase=ig.Entity.extend({
zIndex:3E3,_wmIgnore:!0,image:new ig.Image("media/graphics/game/shared/game/popup/popup-bg.png"),size:{
x:315,y:139
},shownPos:{
x:0,y:0
},hiddenPos:{
x:0,y:0
},children:[],isMoving:!1,hidden:!1,init:function(b,c,d){
this.parent(b,c,d);
this.shownPos.x=b;
this.shownPos.y=c;
this.hiddenPos.x=b;
this.hiddenPos.y=ig.system.height+this.offset.y
},ready:function(){

},update:function(){
this.parent();

this.isMoving&&this.updateChildPositions()
},draw:function(){
this.parent();
var b=this.pos.x,c=this.pos.y;
ig.global.wm&&(b=this.pos.x-ig.game._rscreen.x,c=this.pos.y-ig.game._rscreen.y);
this.image.draw(b,c)
},show:function(b){
this.hidden=!1;
null!=b&&0>=b?(this.pos.x=this.shownPos.x,this.pos.y=this.shownPos.y,this.stopTweens(!1)):(null==b&&(b=0.5),this.stopTweens(!1),this.pos.x=this.hiddenPos.x,this.pos.y=this.hiddenPos.y,this.tween({
pos:this.shownPos
},b,{
easing:ig.Tween.Easing.Quadratic.EaseOut,entity:this,
onComplete:function(){
this.entity.isMoving=!1
}
}).start(),this.isMoving=!0)
},hide:function(b){
null!=b&&0>=b?(this.pos.x=this.hiddenPos.x,this.pos.y=this.hiddenPos.y,this.stopTweens(!1)):(null==b&&(b=0.5),this.stopTweens(!1),this.pos.x=this.shownPos.x,this.pos.y=this.shownPos.y,this.tween({
pos:this.hiddenPos
},b,{
easing:ig.Tween.Easing.Quadratic.EaseIn,entity:this,onComplete:function(){
this.entity.isMoving=!1;
this.entity.hidden=!0;
this.entity.kill()
}
}).start(),this.isMoving=!0)
},updateChildPositions:function(){
for(var b=
0;
b<this.children.length;
b++)this.children[b].pos.x=this.pos.x+this.children[b].relPos.x,this.children[b].pos.y=this.pos.y+this.children[b].relPos.y
},addChild:function(b){
typeof b==ig.Entity&&(b.relPos.x=this.pos.x-b.pos.x,b.relPos.y=this.pos.y-b.pos.y,this.children.push(b))
},removeChild:function(b){
if(typeof b==ig.Entity)for(var c=0;
c<this.children.length;
c++)if(this.children[c]==b){
this.children.splice(c,1);
break
}
}
})
});
ig.baked=!0;

ig.module("game.entities.game-popup-toothselect").requires("impact.entity").defines(function(){
EntityGamePopupToothselect=ig.Entity.extend({
zIndex:3010,type:ig.Entity.TYPE.B,_wmIgnore:!0,image:new ig.Image("media/graphics/game/shared/game/popup/tooth00.png"),images:[[new ig.Image("media/graphics/game/shared/game/popup/tooth00.png"),new ig.Image("media/graphics/game/shared/game/popup/tooth01.png")],[new ig.Image("media/graphics/game/shared/game/popup/tooth10.png"),new ig.Image("media/graphics/game/shared/game/popup/tooth11.png")],
[new ig.Image("media/graphics/game/shared/game/popup/tooth20.png"),new ig.Image("media/graphics/game/shared/game/popup/tooth21.png")]],toothType:0,toothDirection:0,size:{
x:74,y:79
},relPos:{
x:0,y:0
},parentPopup:null,init:function(b,c,d){
this.parent(b,c,d);
this.relPos.x=b;
this.relPos.y=c
},update:function(){
this.parent()
},draw:function(){
this.parent();
var b=this.pos.x,c=this.pos.y;
ig.global.wm&&(b=this.pos.x-ig.game._rscreen.x,c=this.pos.y-ig.game._rscreen.y);
this.image.draw(b,c)
},setToothselect:function(b,
c){
this.toothType=b;
this.toothDirection=c;
this.image=this.images[b][c];
2==b&&(this.size.y=66)
},clicked:function(){
if(this.parentPopup&&this.parentPopup.callingTool){
this.parentPopup.callingTool.selectToothType(this.toothType);
try{
ig.game.changetoothSound.play()
}catch(b){
console.log(b)
}
}
}
})
});
ig.baked=!0;

ig.module("game.entities.game-popup-replace").requires("impact.entity","game.entities.game-popup-base","game.entities.game-popup-toothselect").defines(function(){
EntityGamePopupReplace=EntityGamePopupBase.extend({
options:[],toothOrientation:0,numCols:3,numRows:1,itemWPadding:10,itemHPadding:10,maxW:0,maxH:0,maxRowH:0,callingTool:null,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.parent()
},update:function(){
this.parent();
this.isMoving&&this.setOptionsPositions();
!this.hidden&&this.callingTool&&
this.callingTool.control.character.doPain(1)
},draw:function(){
this.parent()
},setupSelections:function(){
for(var b=0;
3>b;
b++){
var c=ig.game.spawnEntity(EntityGamePopupToothselect,0,0);
c.setToothselect(b,this.toothOrientation);
c.parentPopup=this;
this.options.push(c)
}for(var d=c=0,e=0,f=0,b=0;
b<this.options.length;
b++){
var j=this.options[b].size.x,n=this.options[b].size.y;
0==b%this.numCols?(e>c&&(c=e),f>d&&(d=f),e=j,f=n):(e+=j+this.itemWPadding,n>f&&(f=n))
}e>c&&(c=e);
f>d&&(d=f);
this.maxW=c;
this.maxH=
d*this.numRows;
this.maxRowH=d;
1<this.numRows&&(this.maxH+=(this.numRows-1)*this.itemHPadding);
this.setOptionsPositions();
ig.game.sortEntitiesDeferred()
},show:function(b){
null!=b&&0>=b?(this.parent(b),this.setOptionsPositions()):(this.parent(b),this.setupSelections())
},setOptionsPositions:function(){
for(var b=this.pos.x+(this.size.x-this.maxW)/2,c=this.pos.y+(this.size.y-this.maxH)/2,d=0;
d<this.options.length;
d++){
var e=Math.floor(d/this.numCols);
this.options[d].pos.x=b+d%this.numCols*(this.options[d].size.x+
this.itemWPadding);
this.options[d].pos.y=c+e*(this.options[d].size.y+this.itemHPadding);
1==this.options[d].toothDirection&&(this.options[d].pos.y+=this.maxRowH-this.options[d].size.y)
}
}
})
});
ig.baked=!0;

ig.module("game.entities.game-tool1").requires("impact.entity","game.entities.game-tool-base","game.entities.game-popup-replace").defines(function(){
EntityGameTool1=EntityGameToolBase.extend({
_wmIgnore:!1,size:{
x:64,y:115
},relDrawPos:{
x:-10,y:0
},relContactBounds:{
x:37,y:0,w:10,h:26
},toolType:1,hitTooth:null,image:new ig.Image("media/graphics/game/shared/game/toolpics/tool01/tool_01.png"),init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.parent()
},update:function(){
this.parent();
if(this.isDragging){
var b=
this.pos.y+this.relDrawPos.y,c,d,e;
c=this.pos.x+this.relDrawPos.x+this.relContactBounds.x;
b+=this.relContactBounds.y;
d=c+this.relContactBounds.w;
e=b+this.relContactBounds.h;
for(var f=0,j=0,n=0;
n<this.mouth.teeth.length;
n++){
var p=this.mouth.teeth[n],m,q,u,l;
m=p.pos.x;
q=p.pos.y;
u=p.pos.x+p.size.x;
l=p.pos.y+p.size.y;
m=Math.max(c,m);
u=Math.min(d,u);
q=Math.max(b,q);
l=Math.min(e,l);
m<u&&q<l&&(l=(u-m)*(l-q),l>f&&(f=l,this.hitTooth&&(this.hitTooth.alpha=1,this.hitTooth=null),0<p.hasBlack&&(this.hitTooth=
p,this.hitTooth.alpha=0.75)),j+=1);
if(2<=j)break
}this.hitTooth&&(0==j?(this.hitTooth.alpha=1,this.hitTooth=null):this.control.character.doPain(1))
}
},draw:function(){
this.parent()
},clicked:function(){
this.parent();
this.control.toolNote.showNoteType(0)
},released:function(){
this.parent();
this.control.toolNote.hide();
this.hitTooth&&(8>this.hitTooth.toothId?this.table.showPopupReplace(0,this):this.table.showPopupReplace(1,this))
},selectToothType:function(b){
this.hitTooth&&(this.hitTooth.setToothType(b),
this.hitTooth.resetProblems(),this.hitTooth.alpha=1,this.hitTooth=null,this.table.hidePopupReplace(),this.table.addContents(0.25))
}
})
});
ig.baked=!0;

ig.module("game.entities.game-tool-note").requires("impact.entity").defines(function(){
EntityGameToolNote=ig.Entity.extend({
zIndex:2500,size:{
x:85,y:85
},relDrawPos:{
x:0,y:0
},alpha:1,mouth:null,noteType:0,noteImages:[new ig.Image("media/graphics/game/shared/game/note/note00.png"),new ig.Image("media/graphics/game/shared/game/note/note01.png"),new ig.Image("media/graphics/game/shared/game/note/note02.png"),new ig.Image("media/graphics/game/shared/game/note/note03.png"),new ig.Image("media/graphics/game/shared/game/note/note04.png")],
image:null,shownPos:{
x:0,y:0
},hiddenPos:{
x:0,y:0
},init:function(b,c,d){
this.parent(b,c,d);
this.shownPos.x=b;
this.shownPos.y=c;
this.hiddenPos.x=-(this.size.x+2*this.offset.x);
this.hiddenPos.y=c
},ready:function(){
this.parent()
},showNoteType:function(b){
0>b||b>=this.noteImages.length||(this.noteType=b,this.image=this.noteImages[b],this.show())
},draw:function(){
this.parent();
ig.global.wm?this.noteImages[0].draw(this.pos.x-ig.game._rscreen.x,this.pos.y-ig.game._rscreen.y):this.image&&this.image.draw(this.pos.x,
this.pos.y)
},update:function(){
this.parent()
},show:function(b){
null!=b&&0>=b?(this.pos.x=this.shownPos.x,this.pos.y=this.shownPos.y,this.stopTweens(!1)):(null==b&&(b=0.5),this.stopTweens(!1),this.pos.x=this.hiddenPos.x,this.pos.y=this.hiddenPos.y,this.tween({
pos:this.shownPos
},b,{
easing:ig.Tween.Easing.Elastic.EaseOut
}).start())
},hide:function(b){
null!=b&&0>=b?(this.pos.x=this.hiddenPos.x,this.pos.y=this.hiddenPos.y,this.stopTweens(!1)):(null==b&&(b=0.5),this.stopTweens(!1),this.pos.x=this.shownPos.x,
this.pos.y=this.shownPos.y,this.tween({
pos:this.hiddenPos
},b,{
easing:ig.Tween.Easing.Elastic.EaseIn,entity:this,onComplete:function(){
this.entity.image=null
}
}).start())
}
})
});
ig.baked=!0;

ig.module("game.entities.game-tool6").requires("impact.entity","game.entities.game-tool-base").defines(function(){
EntityGameTool6=EntityGameToolBase.extend({
_wmIgnore:!1,size:{
x:65,y:110
},relDrawPos:{
x:0,y:0
},relContactBounds:{
x:0,y:0,w:8,h:30
},toolType:6,image:new ig.Image("media/graphics/game/shared/game/toolpics/tool06/tool_06.png"),init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.parent();
this.dragLimitY={
floor:0,ceil:0
};
this.dragLimitY.floor=this.mouth.water.pos.y-20;
this.dragLimitY.ceil=
ig.system.height+this.size.y
},update:function(){
this.parent();
if(this.isDragging){
var b=this.pos.x+this.relDrawPos.x,c=this.pos.y+this.relDrawPos.y;
this.dragLimitX&&(b<this.dragLimitX.floor?b=this.dragLimitX.floor:b+this.size.x>this.dragLimitX.ceil&&(b=this.dragLimitX.ceil-this.size.x));
this.dragLimitY&&(c<this.dragLimitY.floor?c=this.dragLimitY.floor:c+this.size.y>this.dragLimitY.ceil&&(c=this.dragLimitY.ceil-this.size.y));
var d,e,b=b+this.relContactBounds.x,c=c+this.relContactBounds.y;
d=b+this.relContactBounds.w;

e=c+this.relContactBounds.h;
var f,j,n,p;
f=this.mouth.water.pos.x;
j=this.mouth.water.pos.y;
n=this.mouth.water.pos.x+this.mouth.water.size.x;
p=this.mouth.water.pos.y+this.mouth.water.size.y;
if(b<n&&d>f&&c<p&&e>j){
this.mouth.water.drain();
try{
null==ig.game.absorbSound._activeNode()&&ig.game.absorbSound.play()
}catch(m){
console.log(m)
}
}else try{
ig.game.absorbSound.stop()
}catch(q){
console.log(q)
}
}
},draw:function(){
this.parent()
},clicked:function(){
this.parent()
},released:function(){
this.parent();
try{
ig.game.absorbSound.stop()
}catch(b){
console.log(b)
}
}
})
});

ig.baked=!0;

ig.module("game.entities.game-tool2").requires("impact.entity","game.entities.game-tool-base").defines(function(){
EntityGameTool2=EntityGameToolBase.extend({
_wmIgnore:!1,size:{
x:24,y:122
},relDrawPos:{
x:-5,y:0
},relContactBounds:{
x:14,y:0,w:8,h:8
},toolType:2,hitTooth:null,image:new ig.Image("media/graphics/game/shared/game/toolpics/tool02/tool_02.png"),init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.parent()
},update:function(){
this.parent();
if(this.isDragging){
var b=this.pos.y+this.relDrawPos.y,
c,d,e;
c=this.pos.x+this.relDrawPos.x+this.relContactBounds.x;
b+=this.relContactBounds.y;
d=c+this.relContactBounds.w;
e=b+this.relContactBounds.h;
for(var f=0,j=0,n=0;
n<this.mouth.teeth.length;
n++){
var p=this.mouth.teeth[n],m,q,u,l;
m=p.pos.x;
q=p.pos.y;
u=p.pos.x+p.size.x;
l=p.pos.y+p.size.y;
m=Math.max(c,m);
u=Math.min(d,u);
q=Math.max(b,q);
l=Math.min(e,l);
m<u&&q<l&&(l=(u-m)*(l-q),l>f&&(f=l,this.hitTooth&&(this.hitTooth.alpha=1,this.hitTooth=null),0<p.hasPlaque&&(this.hitTooth=p)),j+=1);
if(2<=j)break
}if(this.hitTooth)if(0==
j)this.hitTooth.alpha=1,this.hitTooth=null;
else if(0<this.hitTooth.hasPlaque){
this.hitTooth.hasPlaque-=0.5*ig.system.tick;
this.table.addContents(0.125*ig.system.tick);
this.control.character.doPain(0.2);
try{
null==ig.game.drillSound._activeNode()&&ig.game.drillSound.play()
}catch(r){
console.log(r)
}
}
}
},draw:function(){
this.parent()
},clicked:function(){
this.parent();
this.control.toolNote.showNoteType(2)
},released:function(){
this.parent();
this.control.toolNote.hide();
try{
ig.game.drillSound.stop()
}catch(b){
console.log(b)
}this.hitTooth&&
(this.hitTooth.alpha=1,this.hitTooth=null)
}
})
});
ig.baked=!0;

ig.module("game.entities.game-tool0").requires("impact.entity","game.entities.game-tool-base").defines(function(){
EntityGameTool0=EntityGameToolBase.extend({
_wmIgnore:!1,size:{
x:48,y:180
},relDrawPos:{
x:-191,y:0
},relContactBounds:{
x:283,y:30,w:27,h:28
},toolType:0,image:new ig.Image("media/graphics/game/shared/game/toolpics/tool00/tool_00.png"),animImages:[new ig.Image("media/graphics/game/shared/game/toolpics/tool00/spray-anim/00.png"),new ig.Image("media/graphics/game/shared/game/toolpics/tool00/spray-anim/01.png"),new ig.Image("media/graphics/game/shared/game/toolpics/tool00/spray-anim/02.png")],
animFrame:0,animTimer:null,animFps:4,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.parent();
this.dragLimitY={
floor:0,ceil:0
};
this.dragLimitY.floor=this.mouth.pos.y;
this.dragLimitY.ceil=ig.system.height+this.size.y
},update:function(){
this.parent();
if(this.animTimer){
var b=this.animTimer.delta(),c=this.animFps;
if(0<=b){
var c=1/c,d=1+Math.floor(b/c);
this.animTimer.set(c-b%c);
this.animFrame+=d;
this.animFrame>=this.animImages.length&&(this.animFrame=0)
}
}if(this.isDragging){
b=this.pos.x+
this.relDrawPos.x;
c=this.pos.y+this.relDrawPos.y;
this.dragLimitX&&(b<this.dragLimitX.floor?b=this.dragLimitX.floor:b+this.size.x>this.dragLimitX.ceil&&(b=this.dragLimitX.ceil-this.size.x));
this.dragLimitY&&(c<this.dragLimitY.floor?c=this.dragLimitY.floor:c+this.size.y>this.dragLimitY.ceil&&(c=this.dragLimitY.ceil-this.size.y));
var e,b=b+this.relContactBounds.x,c=c+this.relContactBounds.y,d=b+this.relContactBounds.w;
e=c+this.relContactBounds.h;
var f,j,n,p;
f=this.mouth.water.pos.x;
j=this.mouth.water.pos.y;

n=this.mouth.water.pos.x+this.mouth.water.size.x;
p=this.mouth.water.pos.y+this.mouth.water.size.y;
if(b<n&&d>f&&c<p&&e>j){
this.startAnim();
this.mouth.water.fill();
try{
null==ig.game.showerSound._activeNode()&&ig.game.showerSound.play()
}catch(m){
console.log(m)
}
}else{
this.stopAnim();
try{
ig.game.showerSound.stop()
}catch(q){
console.log(q)
}
}
}
},draw:function(){
if(ig.global.wm){
var b=this.pos.x+this.relDrawPos.x-ig.game._rscreen.x,c=this.pos.y+this.relDrawPos.y-ig.game._rscreen.y;
this.image.draw(b,c)
}else this.animTimer&&
(b=this.pos.x+this.relDrawPos.x,c=this.pos.y+this.relDrawPos.y,this.dragLimitX&&(b<this.dragLimitX.floor?b=this.dragLimitX.floor:b+this.size.x>this.dragLimitX.ceil&&(b=this.dragLimitX.ceil-this.size.x)),this.dragLimitY&&(c<this.dragLimitY.floor?c=this.dragLimitY.floor:c+this.size.y>this.dragLimitY.ceil&&(c=this.dragLimitY.ceil-this.size.y)),0<=this.animFrame&&this.animFrame<this.animImages.length&&this.animImages[this.animFrame].draw(b,c)),this.parent()
},startAnim:function(){
if(!this.animTimer){
var b=
1/this.animFps;
this.animTimer=new ig.Timer;
this.animTimer.set(b);
this.animFrame=0
}
},stopAnim:function(){
this.animTimer=null;
try{
ig.game.showerSound.stop()
}catch(b){
console.log(b)
}
},clicked:function(){
this.parent()
},released:function(){
this.parent();
this.stopAnim()
}
})
});
ig.baked=!0;

ig.module("game.entities.game-tool7").requires("impact.entity","game.entities.game-tool-base").defines(function(){
EntityGameTool7=EntityGameToolBase.extend({
_wmIgnore:!1,size:{
x:40,y:151
},relDrawPos:{
x:-5,y:0
},relContactBounds:{
x:17,y:0,w:15,h:11
},toolType:7,image:new ig.Image("media/graphics/game/shared/game/toolpics/tool07/00.png"),animImages:[new ig.Image("media/graphics/game/shared/game/toolpics/tool07/00.png"),new ig.Image("media/graphics/game/shared/game/toolpics/tool07/01.png"),new ig.Image("media/graphics/game/shared/game/toolpics/tool07/02.png"),
new ig.Image("media/graphics/game/shared/game/toolpics/tool07/03.png")],animFps:10,animTimer:null,animFrame:0,contents:1,contentsDrainRate:2,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.parent()
},update:function(){
this.parent();
if(this.isDragging){
var b=this.pos.y+this.relDrawPos.y,c,d,e;
c=this.pos.x+this.relDrawPos.x+this.relContactBounds.x;
b+=this.relContactBounds.y;
d=c+this.relContactBounds.w;
e=b+this.relContactBounds.h;
for(var f=0,j=0,n=0;
n<this.mouth.teeth.length;
n++){
var p=
this.mouth.teeth[n],m,q,u,l;
m=p.pos.x;
q=p.pos.y;
u=p.pos.x+p.size.x;
l=p.pos.y+p.size.y;
m=Math.max(c,m);
u=Math.min(d,u);
q=Math.max(b,q);
l=Math.min(e,l);
if(m<u&&q<l){
l=(u-m)*(l-q);
if(l>f&&(f=l,this.hitTooth&&(this.hitTooth.alpha=1,this.hitTooth=null),0<p.hasBlack||0<p.hasYellow||0<p.hasPlaque||0<p.hasGreen||0<p.hasHole))this.hitTooth=p,this.hitTooth.alpha=0.75;
j+=1
}if(2<=j)break
}this.hitTooth&&(0==j?(this.hitTooth.alpha=1,this.hitTooth=null):this.control.character.doPain(1))
}c=0==this.contents?this.animImages.length-
1:1==this.contents?0:1+Math.floor((1-this.contents)*(this.animImages.length-1));
this.animFrame!=c&&this.setAnimFrame(c)
},draw:function(){
this.parent()
},clicked:function(){
this.parent()
},released:function(){
if(this.isDragging){
this.isDragging=!1;
var b={
x:0,y:0
};
b.x=this.table.pos.x+this.tableRelPos.x;
b.y=this.table.pos.y+this.tableRelPos.y;
var c=0;
if(this.hitTooth){
if(0<this.hitTooth.hasBlack||0<this.hitTooth.hasYellow||0<this.hitTooth.hasPlaque||0<this.hitTooth.hasGreen||0<this.hitTooth.hasHole){
this.drainContents();

c=1/this.contentsDrainRate;
try{
ig.game.buttonSound.play()
}catch(d){
console.log(d)
}
}this.hitTooth.alpha=1;
this.hitTooth=null
}this.tween({
pos:b
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn,delay:c
}).start();
this.control.character.doPain(1);
this.zIndex-=1E3;
ig.game.sortEntitiesDeferred()
}
},drainContents:function(){
if(!(1>this.contents)){
var b=1/this.contentsDrainRate;
this.tween({
contents:0
},b,{
easing:ig.Tween.Easing.Linear.EaseNone
}).start();
this.hitTooth.tween({
hasBlack:0,hasYellow:0,hasPlaque:0,hasGreen:0,
hasHole:0
},1,{
easing:ig.Tween.Easing.Quadratic.EaseIn,delay:0.75*b
}).start()
}
},addContents:function(b){
1<=this.contents||(this.contents+=b,1<this.contents&&(this.contents=1))
},setAnimFrame:function(b){
0>b||b>=this.animImages.length||(this.animFrame=b,this.image=this.animImages[this.animFrame])
}
})
});
ig.baked=!0;

ig.module("game.entities.game-decor-box").requires("impact.entity").defines(function(){
EntityGameDecorBox=ig.Entity.extend({
zIndex:3E3,image:new ig.Image("media/graphics/game/desktop/decor/box.png"),size:{
x:129,y:350
},backgroundColor:"fff8d6",backgroundPos:{
x:10,y:31,w:109,h:245
},categoryButtonImages:[new ig.Image("media/graphics/game/shared/decor/button-sticker.png"),new ig.Image("media/graphics/game/shared/decor/button-decor.png"),new ig.Image("media/graphics/game/shared/decor/button-bg.png")],
categoryButtonPositions:[{
x:6,y:300,w:40,h:40
},{
x:44,y:300,w:40,h:40
},{
x:82,y:300,w:40,h:40
}],pageUpButtonImage:new ig.Image("media/graphics/game/desktop/decor/button-left.png"),pageUpButtonPos:{
x:41,y:10,w:45,h:20
},pageDownButtonImage:new ig.Image("media/graphics/game/desktop/decor/button-right.png"),pageDownButtonPos:{
x:41,y:280,w:45,h:19
},shownPos:{
x:0,y:0
},hiddenPos:{
x:0,y:0
},control:null,pointer:null,curCategory:0,curPage:0,items:[[[{
id:0,image:new ig.Image("media/graphics/game/shared/decor/thumbnails/sticker/sticker_01.png"),
pos:{
x:38,y:20,w:32,h:29
}
},{
id:1,image:new ig.Image("media/graphics/game/shared/decor/thumbnails/sticker/sticker_02.png"),pos:{
x:13,y:79,w:82,h:78
}
},{
id:2,image:new ig.Image("media/graphics/game/shared/decor/thumbnails/sticker/sticker_03.png"),pos:{
x:27,y:167,w:54,h:53
}
}],[{
id:3,image:new ig.Image("media/graphics/game/shared/decor/thumbnails/sticker/sticker_04.png"),pos:{
x:30,y:16,w:48,h:47
}
},{
id:4,image:new ig.Image("media/graphics/game/shared/decor/thumbnails/sticker/sticker_05.png"),pos:{
x:29,
y:87,w:50,h:63
}
},{
id:5,image:new ig.Image("media/graphics/game/shared/decor/thumbnails/sticker/sticker_06.png"),pos:{
x:30,y:174,w:48,h:50
}
}]],[[{
id:0,image:new ig.Image("media/graphics/game/desktop/decor/thumbnails/items/decor_bow.png"),pos:{
x:11,y:1,w:90,h:83
}
},{
id:1,image:new ig.Image("media/graphics/game/desktop/decor/thumbnails/items/decor_glitter.png"),pos:{
x:34,y:97,w:44,h:55
}
},{
id:2,image:new ig.Image("media/graphics/game/desktop/decor/thumbnails/items/decor_flower.png"),pos:{
x:13,y:158,w:86,
h:86
}
}],[{
id:3,image:new ig.Image("media/graphics/game/desktop/decor/thumbnails/items/decor_angel_wing_r.png"),pos:{
x:7,y:0,w:67,h:74
}
},{
id:4,image:new ig.Image("media/graphics/game/desktop/decor/thumbnails/items/decor_angel_wing_l.png"),pos:{
x:39,y:62,w:67,h:75
}
},{
id:5,image:new ig.Image("media/graphics/game/desktop/decor/thumbnails/items/decor_devil_wing_r.png"),pos:{
x:12,y:120,w:58,h:71
}
},{
id:6,image:new ig.Image("media/graphics/game/desktop/decor/thumbnails/items/decor_devil_wing_l.png"),pos:{
x:43,
y:172,w:59,h:73
}
}],[{
id:7,image:new ig.Image("media/graphics/game/desktop/decor/thumbnails/items/decor_horn.png"),pos:{
x:9,y:17,w:94,h:63
}
},{
id:8,image:new ig.Image("media/graphics/game/desktop/decor/thumbnails/items/decor_sunglass.png"),pos:{
x:21,y:93,w:70,h:149
}
}]],[[{
id:0,image:new ig.Image("media/graphics/game/shared/decor/thumbnails/bg/bg_01.png"),pos:{
x:1,y:9,w:108,h:109
}
},{
id:1,image:new ig.Image("media/graphics/game/shared/decor/thumbnails/bg/bg_02.png"),pos:{
x:1,y:126,w:108,h:109
}
}],[{
id:2,
image:new ig.Image("media/graphics/game/shared/decor/thumbnails/bg/bg_03.png"),pos:{
x:1,y:9,w:108,h:109
}
},{
id:3,image:new ig.Image("media/graphics/game/shared/decor/thumbnails/bg/bg_04.png"),pos:{
x:1,y:126,w:108,h:109
}
}]]],init:function(b,c,d){
this.parent(b,c,d);
this.shownPos.x=b;
this.shownPos.y=c;
this.hiddenPos.x=-(this.size.x+this.offset.x);
this.hiddenPos.y=c
},ready:function(){
this.control=ig.game.getEntitiesByType(EntityGameControl)[0];
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},
draw:function(){
var b=this.pos.x-this.offset.x-ig.game._rscreen.x+this.backgroundPos.x,c=this.pos.y-this.offset.y-ig.game._rscreen.y+this.backgroundPos.y;
ig.system.context.fillStyle="#fff8d6";
ig.system.context.fillRect(b,c,this.backgroundPos.w,this.backgroundPos.h);
for(var d=this.items[this.curCategory][this.curPage],e=0;
e<d.length;
e++){
var f=d[e],b=this.pos.x-this.offset.x-ig.game._rscreen.x+this.backgroundPos.x+f.pos.x,c=this.pos.y-this.offset.y-ig.game._rscreen.y+this.backgroundPos.y+f.pos.y;
f.image.draw(b,
c)
}b=this.pos.x-this.offset.x-ig.game._rscreen.x;
c=this.pos.y-this.offset.y-ig.game._rscreen.y;
this.image.draw(b,c);
for(e=0;
e<this.categoryButtonImages.length;
e++)b=this.pos.x-this.offset.x-ig.game._rscreen.x+this.categoryButtonPositions[e].x,c=this.pos.y-this.offset.y-ig.game._rscreen.y+this.categoryButtonPositions[e].y,this.categoryButtonImages[e].draw(b,c);
b=this.pos.x-this.offset.x-ig.game._rscreen.x+this.pageUpButtonPos.x;
c=this.pos.y-this.offset.y-ig.game._rscreen.y+this.pageUpButtonPos.y;
this.pageUpButtonImage.draw(b,
c);
b=this.pos.x-this.offset.x-ig.game._rscreen.x+this.pageDownButtonPos.x;
c=this.pos.y-this.offset.y-ig.game._rscreen.y+this.pageDownButtonPos.y;
this.pageDownButtonImage.draw(b,c)
},update:function(){
this.parent();
if(!this.control.popupSavestatus||this.control.popupSavestatus.hidden)(!(null!=this.control&&null!=this.control.decorator)||!(-1<this.control.decorator.getClickedDecorId()||-1<this.control.decorator.getClickedStickerId()))&&this.pointerClickDetect()
},show:function(b){
null!=b&&0>=b?(this.pos.x=
this.shownPos.x,this.pos.y=this.shownPos.y,this.stopTweens(!1)):(null==b&&(b=0.5),this.pos.x==this.shownPos.x&&this.pos.y==this.shownPos.y||(this.pos.x=this.hiddenPos.x,this.pos.y=this.hiddenPos.y,this.tween({
pos:this.shownPos
},b,{
easing:ig.Tween.Easing.Elastic.EaseOut
}).start()))
},hide:function(b){
null!=b&&0>=b?(this.pos.x=this.hiddenPos.x,this.pos.y=this.hiddenPos.y,this.stopTweens(!1)):(null==b&&(b=0.5),this.pos.x==this.hiddenPos.x&&this.pos.y==this.hiddenPos.y||(this.pos.x=this.shownPos.x,this.pos.y=
this.shownPos.y,this.tween({
pos:this.hiddenPos
},b,{
easing:ig.Tween.Easing.Elastic.EaseIn
}).start()))
},pointerClickDetect:function(){
if(ig.input.pressed("click")){
this.pointer.refreshPos();
var b=null,c,d,e,f;
c=this.pointer.pos.x;
d=this.pointer.pos.y;
e=c+this.pointer.size.x;
f=d+this.pointer.size.y;
var j=0,n=0,p=this.pageUpButtonPos,m,q,u;
m=this.pos.x+p.x;
q=this.pos.y+p.y;
u=m+p.w;
p=q+p.h;
m=Math.max(c,m);
u=Math.min(e,u);
q=Math.max(d,q);
p=Math.min(f,p);
if(m<u&&q<p){
this.curPage-=1;
0>this.curPage&&(this.curPage=
0);
try{
ig.game.clickSound.play()
}catch(l){
console.log(l)
}
}else if(p=this.pageDownButtonPos,m=this.pos.x+p.x,q=this.pos.y+p.y,u=m+p.w,p=q+p.h,m=Math.max(c,m),u=Math.min(e,u),q=Math.max(d,q),p=Math.min(f,p),m<u&&q<p){
b=this.items[this.curCategory].length-1;
this.curPage+=1;
this.curPage>b&&(this.curPage=b);
try{
ig.game.clickSound.play()
}catch(r){
console.log(r)
}
}else{
for(var v=0;
v<this.categoryButtonPositions.length&&!(p=this.categoryButtonPositions[v],m=this.pos.x+p.x,q=this.pos.y+p.y,u=m+p.w,p=q+p.h,
m=Math.max(c,m),u=Math.min(e,u),q=Math.max(d,q),p=Math.min(f,p),m<u&&q<p&&(q=(u-m)*(p-q),q>j&&(j=q,b=v),n+=1),2<=n);
v++);
if(null!=b){
this.curCategory=b;
this.curPage=0;
try{
ig.game.clickSound.play()
}catch(E){
console.log(E)
}
}else{
for(var n=j=0,I=this.items[this.curCategory][this.curPage],v=0;
v<I.length&&!(p=I[v].pos,m=this.pos.x+this.backgroundPos.x+p.x,q=this.pos.y+this.backgroundPos.y+p.y,u=m+p.w,p=q+p.h,m=Math.max(c,m),u=Math.min(e,u),q=Math.max(d,q),p=Math.min(f,p),m<u&&q<p&&(q=(u-m)*(p-q),q>j&&
(j=q,b=I[v].id),n+=1),2<=n);
v++);
null!=b&&this.clickedOnDecor(this.curCategory,b)
}
}
}
},clickedOnDecor:function(b,c){
0==b?this.control.decorator.addStickerToPointer(c):1==b?this.control.decorator.addDecorToPointer(c):2==b&&this.control.background.setBackgroundId(c)
}
})
});
ig.baked=!0;

ig.module("game.entities.game-kisser").requires("impact.entity").defines(function(){
EntityGameKisser=ig.Entity.extend({
zIndex:1E4,_wmDrawBox:!0,_wmBoxColor:"rgba(0, 0, 255, 0.7)",size:{
x:20,y:20
},character:null,animImages:[new ig.Image("media/graphics/game/shared/game/kiss/00.png"),new ig.Image("media/graphics/game/shared/game/kiss/01.png"),new ig.Image("media/graphics/game/shared/game/kiss/02.png"),new ig.Image("media/graphics/game/shared/game/kiss/03.png"),new ig.Image("media/graphics/game/shared/game/kiss/04.png")],
image:null,animFrame:0,animFps:12,animTimer:null,draw:function(){
this.parent();
this.image&&this.image.draw(0.5*(ig.system.width-this.image.data.width),0.5*(ig.system.height-this.image.data.height))
},update:function(){
this.parent();
if(this.animTimer){
var b=this.animTimer.delta(),c=this.animFps;
if(0<=b){
var c=1/c,d=1+Math.floor(b/c);
this.animTimer.set(c-b%c);
this.animFrame+=d;
this.animFrame>=this.animImages.length?(this.animFrame=0,this.animTimer=this.image=null):this.image=this.animImages[this.animFrame];

2==this.animFrame&&(this.character.hasKissmark+=1)
}
}
},startAnim:function(){
if(!this.animTimer){
var b=1/this.animFps;
this.animTimer=new ig.Timer;
this.animTimer.set(b);
this.animFrame=0
}
},stopAnim:function(){
this.image=this.animTimer=null
}
})
});
ig.baked=!0;

ig.module("game.entities.game-puncher").requires("impact.entity").defines(function(){
EntityGamePuncher=ig.Entity.extend({
zIndex:1E4,_wmDrawBox:!0,_wmBoxColor:"rgba(0, 0, 255, 0.7)",size:{
x:20,y:20
},character:null,animImages:[new ig.Image("media/graphics/game/shared/game/punch/00.png"),new ig.Image("media/graphics/game/shared/game/punch/01.png"),new ig.Image("media/graphics/game/shared/game/punch/02.png"),new ig.Image("media/graphics/game/shared/game/punch/00.png")],image:null,animFrame:0,animFps:12,
animTimer:null,draw:function(){
this.parent();
this.image&&this.image.draw(0.5*(ig.system.width-this.image.data.width),0.5*(ig.system.height-this.image.data.height))
},update:function(){
this.parent();
if(this.animTimer){
var b=this.animTimer.delta(),c=this.animFps;
if(0<=b){
var c=1/c,d=1+Math.floor(b/c);
this.animTimer.set(c-b%c);
this.animFrame+=d;
this.animFrame>=this.animImages.length?(this.animFrame=0,this.animTimer=this.image=null):this.image=this.animImages[this.animFrame];
2==this.animFrame&&(this.character.hasBruise=
!0,this.character.doPain(0.5))
}
}
},startAnim:function(){
if(!this.animTimer){
var b=1/this.animFps;
this.animTimer=new ig.Timer;
this.animTimer.set(b);
this.animFrame=0
}
},stopAnim:function(){
this.image=this.animTimer=null
}
})
});
ig.baked=!0;

ig.module("game.entities.game-decorator").requires("impact.entity").defines(function(){
EntityGameDecorator=ig.Entity.extend({
zIndex:4E3,_wmDrawBox:!0,_wmBoxColor:"rgba(0, 0, 255, 0.7)",size:{
x:20,y:20
},alpha:1,control:null,stickerData:[{
image:new ig.Image("media/graphics/game/shared/decor/fullsize/sticker/sticker_00.png"),aabb:{
x:-5,y:-4,w:10,h:9
}
},{
image:new ig.Image("media/graphics/game/shared/decor/fullsize/sticker/sticker_01.png"),aabb:{
x:-10,y:-10,w:20,h:20
}
},{
image:new ig.Image("media/graphics/game/shared/decor/fullsize/sticker/sticker_02.png"),
aabb:{
x:-7,y:-7,w:15,h:15
}
},{
image:new ig.Image("media/graphics/game/shared/decor/fullsize/sticker/sticker_03.png"),aabb:{
x:-7,y:-7,w:14,h:14
}
},{
image:new ig.Image("media/graphics/game/shared/decor/fullsize/sticker/sticker_04.png"),aabb:{
x:-6,y:-9,w:13,h:18
}
},{
image:new ig.Image("media/graphics/game/shared/decor/fullsize/sticker/sticker_05.png"),aabb:{
x:-6,y:-6,w:13,h:13
}
}],decorData:[{
image:new ig.Image("media/graphics/game/shared/decor/fullsize/decor/decor_bow.png"),aabb:{
x:-72,y:-65,w:145,h:130
}
},
{
image:new ig.Image("media/graphics/game/shared/decor/fullsize/decor/decor_glitter.png"),aabb:{
x:-20,y:-25,w:40,h:51
}
},{
image:new ig.Image("media/graphics/game/shared/decor/fullsize/decor/decor_flower.png"),aabb:{
x:-56,y:-56,w:112,h:112
}
},{
image:new ig.Image("media/graphics/game/shared/decor/fullsize/decor/decor_angel_wing_r.png"),aabb:{
x:-80,y:-36,w:160,h:73
}
},{
image:new ig.Image("media/graphics/game/shared/decor/fullsize/decor/decor_angel_wing_l.png"),aabb:{
x:-80,y:-36,w:160,h:73
}
},{
image:new ig.Image("media/graphics/game/shared/decor/fullsize/decor/decor_devil_wing_r.png"),
aabb:{
x:-72,y:-37,w:145,h:74
}
},{
image:new ig.Image("media/graphics/game/shared/decor/fullsize/decor/decor_devil_wing_l.png"),aabb:{
x:-72,y:-37,w:145,h:74
}
},{
image:new ig.Image("media/graphics/game/shared/decor/fullsize/decor/decor_horn.png"),aabb:{
x:-124,y:-36,w:249,h:73
}
},{
image:new ig.Image("media/graphics/game/shared/decor/fullsize/decor/decor_sunglass.png"),aabb:{
x:-101,y:-28,w:203,h:56
}
}],stickerlist:[],decorlist:[],pointer:null,isDragging:!1,draggingSticker:!1,draggingDecor:!1,draggedId:0,snapshotMode:!1,
ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},draw:function(){
this.parent();
ig.system.context.globalAlpha=this.alpha;
for(var b=0;
b<this.stickerlist.length;
b++){
var c=this.stickerlist[b].stickerId,d=this.stickerlist[b].pos.x+this.stickerData[c].aabb.x,e=this.stickerlist[b].pos.y+this.stickerData[c].aabb.y;
this.stickerData[c].image.draw(d,e)
}for(b=0;
b<this.decorlist.length;
b++)c=this.decorlist[b].decorId,d=this.decorlist[b].pos.x+this.decorData[c].aabb.x,e=this.decorlist[b].pos.y+
this.decorData[c].aabb.y,this.decorData[c].image.draw(d,e);
ig.system.context.globalAlpha=1
},update:function(){
this.parent();
if(!this.snapshotMode)if(this.control.popupSavestatus&&!this.control.popupSavestatus.hidden)this.control.popupSavestatus.touches(this.pointer)&&(this.draggingSticker&&this.checkDraggedStickerTeethContact(),this.isDragging=!1);
else if(this.isDragging)ig.input.released("click")?(this.draggingSticker&&this.checkDraggedStickerTeethContact(),this.isDragging=!1):(this.pointer.refreshPos(),
this.draggingSticker?(this.stickerlist[this.draggedId].pos.x=this.pointer.pos.x+0.5*this.pointer.size.x,this.stickerlist[this.draggedId].pos.y=this.pointer.pos.y+0.5*this.pointer.size.y):this.draggingDecor&&(this.decorlist[this.draggedId].pos.x=this.pointer.pos.x+0.5*this.pointer.size.x,this.decorlist[this.draggedId].pos.y=this.pointer.pos.y+0.5*this.pointer.size.y));
else{
var b=this.getClickedStickerId();
-1<b?(this.draggingSticker=!0,this.draggingDecor=!1,this.draggedId=b,this.isDragging=!0):(b=this.getClickedDecorId(),
-1<b&&(this.draggingSticker=!1,this.draggingDecor=!0,this.draggedId=b,this.isDragging=!0))
}
},getClickedStickerId:function(){
if(ig.input.pressed("click")){
this.pointer.refreshPos();
var b=null,c,d,e,f;
c=this.pointer.pos.x;
d=this.pointer.pos.y;
e=c+this.pointer.size.x;
f=d+this.pointer.size.y;
for(var j=0,n=0,p=0;
p<this.stickerlist.length;
p++){
var m=this.stickerlist[p].pos,q=this.stickerData[this.stickerlist[p].stickerId].aabb,u,l;
u=m.x+q.x;
m=m.y+q.y;
l=u+q.w;
q=m+q.h;
u=Math.max(c,u);
l=Math.min(e,l);
m=Math.max(d,
m);
q=Math.min(f,q);
u<l&&m<q&&(m=(l-u)*(q-m),m>j&&(j=m,b=p),n+=1);
if(2<=n)break
}if(null!=b)return b
}return-1
},getClickedDecorId:function(){
if(ig.input.pressed("click")){
this.pointer.refreshPos();
var b=null,c,d,e,f;
c=this.pointer.pos.x;
d=this.pointer.pos.y;
e=c+this.pointer.size.x;
f=d+this.pointer.size.y;
for(var j=0,n=0,p=0;
p<this.decorlist.length;
p++){
var m=this.decorlist[p].pos,q=this.decorData[this.decorlist[p].decorId].aabb,u,l;
u=m.x+q.x;
m=m.y+q.y;
l=u+q.w;
q=m+q.h;
u=Math.max(c,u);
l=Math.min(e,l);

m=Math.max(d,m);
q=Math.min(f,q);
u<l&&m<q&&(m=(l-u)*(q-m),m>j&&(j=m,b=p),n+=1);
if(2<=n)break
}if(null!=b)return b
}return-1
},checkDraggedStickerTeethContact:function(){
if(!(0>this.draggedId||this.draggedId>=this.stickerlist.length)){
var b=this.stickerlist[this.draggedId].pos,c=this.stickerData[this.stickerlist[this.draggedId].stickerId].aabb,d=null,e,f,j;
e=b.x+c.x;
f=b.y+c.y;
j=e+c.w;
for(var c=f+c.h,n=0,p=0,m=this.control.character.mouth.teeth,q=0;
q<m.length;
q++){
var b=m[q].pos,u,l,r;
u=b.x;
l=b.y;
r=u+m[q].size.x;

b=l+m[q].size.y;
u=Math.max(e,u);
r=Math.min(j,r);
l=Math.max(f,l);
b=Math.min(c,b);
u<r&&l<b&&(b=(r-u)*(b-l),b>n&&(n=b,d=q),p+=1);
if(2<=p)break
}null!=d?(this.stickerlist[this.draggedId].pos.x=m[d].pos.x+0.5*m[d].size.x,this.stickerlist[this.draggedId].pos.y=m[d].pos.y+0.5*m[d].size.y):this.stickerlist.splice(this.draggedId,1)
}
},animatedRemoveAll:function(){
this.tween({
alpha:0
},0.5,{
easing:ig.Tween.Easing.Linear.EaseNone,entity:this,onComplete:function(){
this.entity.removeAll();
this.entity.alpha=1
}
}).start()
},
removeAll:function(){
this.stickerlist=[];
this.decorlist=[]
},addDecorToPointer:function(b){
this.pointer.refreshPos();
var c={

};
c.decorId=b;
c.pos={

};
c.pos.x=this.pointer.pos.x;
c.pos.y=this.pointer.pos.y;
b=this.decorlist.push(c);
ig.input.pressed("click")&&(this.draggingSticker=!1,this.draggingDecor=!0,this.draggedId=b-1,this.isDragging=!0)
},addStickerToPointer:function(b){
this.pointer.refreshPos();
var c={

};
c.stickerId=b;
c.pos={

};
c.pos.x=this.pointer.pos.x;
c.pos.y=this.pointer.pos.y;
b=this.stickerlist.push(c);

ig.input.pressed("click")&&(this.draggingSticker=!0,this.draggingDecor=!1,this.draggedId=b-1,this.isDragging=!0)
},spawnSnapshot:function(){
this.snapshotMode=!0;
for(var b=ig.game.snapshots[ig.game.selectedSnapshot],c=0;
c<b.stickers.length;
c++){
var d=b.stickers[c],e={

};
e.stickerId=d.stickerId;
e.pos={

};
e.pos.x=d.pos.x+this.control.character.pos.x;
e.pos.y=d.pos.y+this.control.character.pos.y;
this.stickerlist.push(e)
}for(c=0;
c<b.decors.length;
c++)d=b.decors[c],e={

},e.decorId=d.decorId,e.pos={

},e.pos.x=
d.pos.x+this.control.character.pos.x,e.pos.y=d.pos.y+this.control.character.pos.y,this.decorlist.push(e);
this.alpha=0;
this.tween({
alpha:1
},0.5,{
easing:ig.Tween.Easing.Linear.EaseNone,delay:0.5
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.game-popup-savestatus").requires("impact.entity","game.entities.game-popup-base").defines(function(){
EntityGamePopupSavestatus=EntityGamePopupBase.extend({
type:ig.Entity.TYPE.B,labelImages:[new ig.Image("media/graphics/game/shared/game/popup/overwrite.png"),new ig.Image("media/graphics/game/shared/game/popup/success.png"),new ig.Image("media/graphics/game/shared/game/popup/failed.png")],yesImage:new ig.Image("media/graphics/game/shared/game/popup/yes.png"),noImage:new ig.Image("media/graphics/game/shared/game/popup/no.png"),
labelImage:null,labelPos:{

},yesPos:{

},noPos:{

},labelFlag:0,control:null,pointer:null,init:function(b,c,d){
this.parent(b,c,d);
this.shownPos.x=0.5*(ig.system.width-this.size.x);
this.shownPos.y=0.5*(ig.system.height-this.size.y);
this.hiddenPos.x=this.shownPos.x;
this.hiddenPos.y=ig.system.height+this.offset.y
},ready:function(){
this.parent()
},update:function(){
this.parent();
this.isMoving&&this.updatePos()
},draw:function(){
this.parent();
0==this.labelFlag?(this.labelImage.draw(this.labelPos.x,this.labelPos.y),
this.yesImage.draw(this.yesPos.x,this.yesPos.y),this.noImage.draw(this.noPos.x,this.noPos.y)):1==this.labelFlag?this.labelImage.draw(this.labelPos.x,this.labelPos.y):2==this.labelFlag&&this.labelImage.draw(this.labelPos.x,this.labelPos.y)
},released:function(){
0==this.labelFlag?this.pointerClickDetect():this.hide()
},showSuccessLabel:function(){
this.labelFlag=1;
this.updatePos()
},showFailedLabel:function(){
this.labelFlag=2;
this.updatePos()
},showConfirmLabel:function(){
this.labelFlag=0;
this.updatePos()
},
updatePos:function(){
if(0==this.labelFlag){
var b=this.labelImages[0],c=this.pos.x+0.5*(this.size.x-b.data.width),d=this.pos.y+0.3*this.size.y-0.5*b.data.height;
this.labelImage=b;
this.labelPos.x=c;
this.labelPos.y=d;
c=this.pos.x+0.33*this.size.x-0.5*this.yesImage.data.width;
d=this.pos.y+0.67*this.size.y-0.5*this.yesImage.data.height;
this.yesPos.x=c;
this.yesPos.y=d;
this.yesPos.w=this.yesImage.data.width;
this.yesPos.h=this.yesImage.data.height;
c=this.pos.x+0.67*this.size.x-0.5*this.noImage.data.width;

this.noPos.x=c;
this.noPos.y=d;
this.noPos.w=this.noImage.data.width;
this.noPos.h=this.noImage.data.height
}else b=this.labelImages[this.labelFlag],c=this.pos.x+0.5*(this.size.x-b.data.width),d=this.pos.y+0.5*(this.size.y-b.data.height),this.labelImage=b,this.labelPos.x=c,this.labelPos.y=d
},pointerClickDetect:function(){
if(0==this.labelFlag){
this.pointer||(this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]);
this.pointer.refreshPos();
var b,c,d,e;
b=this.pointer.pos.x;
c=this.pointer.pos.y;
d=b+this.pointer.size.x;

e=c+this.pointer.size.y;
var f=this.yesPos,j,n,p;
j=f.x;
n=f.y;
p=j+f.w;
f=n+f.h;
j=Math.max(b,j);
p=Math.min(d,p);
n=Math.max(c,n);
f=Math.min(e,f);
if(j<p&&n<f){
this.control||(this.control=ig.game.getEntitiesByType(EntityGameControl)[0]);
this.control.saveSnapshot(!0,!0);
this.hide();
try{
ig.game.clickSound.play()
}catch(m){
console.log(m)
}
}else if(f=this.noPos,j=f.x,n=f.y,p=j+f.w,f=n+f.h,j=Math.max(b,j),p=Math.min(d,p),n=Math.max(c,n),f=Math.min(e,f),j<p&&n<f){
this.hide();
try{
ig.game.clickSound.play()
}catch(q){
console.log(q)
}
}
}
}
})
});

ig.baked=!0;

ig.module("game.entities.game-button-punch").requires("impact.entity").defines(function(){
EntityGameButtonPunch=ig.Entity.extend({
zIndex:900,type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/shared/decor/button-punch.png",105,64),size:{
x:95,y:54
},offset:{
x:5,y:5
},shownPos:{
x:0,y:0
},hiddenPos:{
x:0,y:0
},control:null,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.shownPos.x=b;
this.shownPos.y=c;
this.hiddenPos.x=-(this.size.x+this.offset.x);
this.hiddenPos.y=
c
},ready:function(){
this.control=ig.game.getEntitiesByType(EntityGameControl)[0]
},show:function(b){
null!=b&&0>=b?(this.pos.x=this.shownPos.x,this.pos.y=this.shownPos.y,this.stopTweens(!1)):(null==b&&(b=0.5),this.pos.x==this.shownPos.x&&this.pos.y==this.shownPos.y||(this.pos.x=this.hiddenPos.x,this.pos.y=this.hiddenPos.y,this.tween({
pos:this.shownPos
},b,{
easing:ig.Tween.Easing.Elastic.EaseOut
}).start()))
},hide:function(b){
null!=b&&0>=b?(this.pos.x=this.hiddenPos.x,this.pos.y=this.hiddenPos.y,this.stopTweens(!1)):
(null==b&&(b=0.5),this.pos.x==this.hiddenPos.x&&this.pos.y==this.hiddenPos.y||(this.pos.x=this.shownPos.x,this.pos.y=this.shownPos.y,this.tween({
pos:this.hiddenPos
},b,{
easing:ig.Tween.Easing.Elastic.EaseIn
}).start()))
},released:function(){
this.control.punchCharacter();
try{
ig.game.clickSound.play()
}catch(b){
console.log(b)
}
}
})
});
ig.baked=!0;

ig.module("game.entities.game-control").requires("impact.entity","game.entities.game-kisser","game.entities.game-puncher","game.entities.game-decorator","game.entities.game-popup-savestatus","game.entities.game-button-punch").defines(function(){
EntityGameControl=ig.Entity.extend({
zIndex:1E4,_wmDrawBox:!0,_wmBoxColor:"rgba(0, 0, 255, 0.7)",size:{
x:20,y:20
},character:null,table:null,toolNote:null,light:null,puncher:null,kisser:null,background:null,decorator:null,decorBox:null,muteButton:null,homeButton:null,
decorButton:null,resetButton:null,saveButton:null,transitionTimer:null,transitionFunction:null,popupSavestatus:null,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.puncher=ig.game.spawnEntity(EntityGamePuncher,-30,-30),this.kisser=ig.game.spawnEntity(EntityGameKisser,-30,-30),this.decorator=ig.game.spawnEntity(EntityGameDecorator,-30,-30))
},ready:function(){
this.character=ig.game.getEntitiesByType(EntityGameCharacter)[0];
this.table=ig.game.getEntitiesByType(EntityGameTable)[0];
this.background=
ig.game.getEntitiesByType(EntityGameBackground)[0];
this.puncher.character=this.character;
this.kisser.character=this.character;
this.decorator.ready();
this.decorator.control=this;
this.background.control=this;
this.muteButton=ig.game.getEntitiesByType(EntityHomeButtonMute)[0];
this.homeButton=ig.game.getEntitiesByType(EntityGameButtonHome)[0];
this.decorButton=ig.game.getEntitiesByType(EntityGameButtonDecor)[0];
this.resetButton=ig.game.getEntitiesByType(EntityGameButtonReset)[0];
this.saveButton=ig.game.getEntitiesByType(EntityGameButtonSave)[0];

this.punchButton=ig.game.getEntitiesByType(EntityGameButtonPunch)[0];
this.kissButton=ig.game.getEntitiesByType(EntityGameButtonKiss)[0];
this.decorBox=ig.game.getEntitiesByType(EntityGameDecorBox)[0];
this.toolNote=ig.game.getEntitiesByType(EntityGameToolNote)[0];
this.light=ig.game.getEntitiesByType(EntityGameLight)[0];
this.character.setChartype(ig.game.selectedCharacter);
this.character.mouth.spawnNewSet();
this.character.show();
this.table.show();
this.light.show();
this.resetButton.hide(0);
this.saveButton.hide(0);

this.punchButton&&this.punchButton.hide(0);
this.kissButton.hide(0);
this.decorBox.hide(0);
this.decorButton.show()
},update:function(){
this.parent();
this.transitionTimer&&0<=this.transitionTimer.delta()&&(this.transitionTimer=null,this.transitionFunction&&"function"==typeof this.transitionFunction&&(this.transitionFunction(),this.transitionFunction=null))
},pause:function(){
this.paused||(this.paused=!0,this.transitionTimer&&this.transitionTimer.pause())
},unpause:function(){
this.paused&&(this.paused=!1,
this.transitionTimer&&this.transitionTimer.unpause())
},goBackToHome:function(){
null==this.transitionTimer&&(this.homeButton.hide(),this.decorButton.hide(),this.resetButton.hide(),this.saveButton.hide(),this.punchButton&&this.punchButton.hide(),this.kissButton.hide(),this.decorBox.hide(),this.light.hide(),this.table.hide(),this.character.hideLeft(),this.hidePopupSavestatus(),this.decorator.animatedRemoveAll(),this.background.setBackgroundId(0),this.transitionTimer=new ig.Timer,this.transitionTimer.set(0.5),
this.transitionFunction=this.gotoHomeLevel)
},gotoHomeLevel:function(){
ig.game.director.loadLevel(1)
},showDecorUI:function(){
this.saveButton.show();
this.resetButton.show();
this.punchButton&&this.punchButton.show();
this.kissButton.show();
this.decorBox.show()
},punchCharacter:function(){
(!this.popupSavestatus||this.popupSavestatus.hidden)&&this.puncher.startAnim()
},kissCharacter:function(){
(!this.popupSavestatus||this.popupSavestatus.hidden)&&this.kisser.startAnim()
},resetCharacter:function(){
if(!this.popupSavestatus||
this.popupSavestatus.hidden)this.character.hasBruise=!1,this.character.hasKissmark=0,this.decorator.animatedRemoveAll(),this.background.setBackgroundId(0)
},saveSnapshot:function(b,c){
if(this.popupSavestatus&&!this.popupSavestatus.hidden)b&&c&&ig.game.replaceSnapShot();
else{
this.showPopupSavestatus();
try{
ig.game.alertSound.play()
}catch(d){
console.log(d)
}!b&&null!=ig.game.currentSnapshot?this.popupSavestatus&&this.popupSavestatus.showConfirmLabel():!1==ig.game.addSnapShot()?this.popupSavestatus&&this.popupSavestatus.showFailedLabel():
this.popupSavestatus&&this.popupSavestatus.showSuccessLabel();
_SETTINGS.API.Enabled&&_SETTINGS.API.Log.Events.EndGame&&(console.log("Log events end game enabled"),this.API_LOG_EVENTS_END_GAME);
if(_SETTINGS.MarketJSGameCenter.API.Enabled&&_SETTINGS.MarketJSGameCenter.API.Log.Events.EndGame){
console.log("MarketJSGameCenter: Log events end game enabled");
this.MARKETJS_GAMECENTER_API_LOG_EVENTS_END_GAME;
try{
MarketJSGameCenter.submitScore(500,GAME.key)
}catch(e){
console.log(e)
}
}
}
},showPopupSavestatus:function(){
this.popupSavestatus&&
this.popupSavestatus.kill();
this.popupSavestatus=ig.game.spawnEntity(EntityGamePopupSavestatus,0,0);
this.popupSavestatus.control=this;
this.popupSavestatus.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.popupSavestatus.shownPos.x=0.5*(ig.system.width-this.popupSavestatus.size.x);
this.popupSavestatus.shownPos.y=0.5*(ig.system.height-this.popupSavestatus.size.y);
this.popupSavestatus.hiddenPos.x=this.popupSavestatus.shownPos.x;
this.popupSavestatus.hiddenPos.y=ig.system.height+this.popupSavestatus.offset.y;

this.popupSavestatus.show()
},hidePopupSavestatus:function(){
this.popupSavestatus&&this.popupSavestatus.hide()
}
})
});
ig.baked=!0;

ig.module("game.levels.desktop-game").requires("impact.image","game.entities.game-background","game.entities.game-character","game.entities.game-table","game.entities.game-light","game.entities.game-button-decor","game.entities.game-button-save","game.entities.game-button-home","game.entities.game-button-reset","game.entities.game-button-kiss","game.entities.home-button-mute","game.entities.game-tool4","game.entities.game-tool3","game.entities.game-tool5","game.entities.game-tool1","game.entities.game-tool-note",
"game.entities.game-tool6","game.entities.game-tool2","game.entities.game-tool0","game.entities.game-tool7","game.entities.game-decor-box","game.entities.game-control","game.entities.pointer-selector").defines(function(){
LevelDesktopGame={
entities:[{
type:"EntityGameBackground",x:4,y:-80
},{
type:"EntityGameCharacter",x:80,y:-80
},{
type:"EntityGameTable",x:-4,y:369
},{
type:"EntityGameLight",x:368,y:-84
},{
type:"EntityGameButtonDecor",x:569,y:301
},{
type:"EntityGameButtonSave",x:569,y:409
},{
type:"EntityGameButtonHome",
x:569,y:89
},{
type:"EntityGameButtonReset",x:569,y:165
},{
type:"EntityGameButtonKiss",x:17,y:357
},{
type:"EntityHomeButtonMute",x:569,y:13
},{
type:"EntityGameTool4",x:352,y:364
},{
type:"EntityGameTool3",x:296,y:364
},{
type:"EntityGameTool5",x:396,y:364
},{
type:"EntityGameTool1",x:164,y:364
},{
type:"EntityGameToolNote",x:40,y:232
},{
type:"EntityGameTool6",x:496,y:356
},{
type:"EntityGameTool2",x:248,y:360
},{
type:"EntityGameTool0",x:68,y:352
},{
type:"EntityGameTool7",x:444,y:356
},{
type:"EntityGameDecorBox",x:0,
y:0
},{
type:"EntityGameControl",x:4,y:-52
},{
type:"EntityPointerSelector",x:4,y:-24
}],layer:[{
name:"bg",width:4,height:3,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/desktop/background/bg01_640x480.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3,4],[5,6,7,8],[9,10,11,12]]
}]
};
LevelDesktopGameResources=[new ig.Image("media/graphics/game/desktop/background/bg01_640x480.jpg")]
});
ig.baked=!0;

ig.module("game.entities.game-background-mobile").requires("impact.entity","game.entities.game-background").defines(function(){
EntityGameBackgroundMobile=EntityGameBackground.extend({
images:[new ig.Image("media/graphics/game/mobile/background/bg01_480x640.jpg"),new ig.Image("media/graphics/game/mobile/background/bg02_480x640.jpg"),new ig.Image("media/graphics/game/mobile/background/bg03_480x640.jpg"),new ig.Image("media/graphics/game/mobile/background/bg04_480x640.jpg")]
})
});
ig.baked=!0;

ig.module("game.entities.game-light-mobile").requires("impact.entity","game.entities.game-light").defines(function(){
EntityGameLightMobile=EntityGameLight.extend({
overlayImage:new ig.Image("media/graphics/game/mobile/game/light-overlay_480x640.png")
})
});
ig.baked=!0;

ig.module("game.entities.game-button-decor-mobile").requires("impact.entity","game.entities.game-button-decor").defines(function(){
EntityGameButtonDecorMobile=EntityGameButtonDecor.extend({
init:function(b,c,d){
this.parent(b,c,d);
this.hiddenPos.x=b;
this.hiddenPos.y=-(this.size.y+2*this.offset.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.game-button-reset-mobile").requires("impact.entity","game.entities.game-button-reset").defines(function(){
EntityGameButtonResetMobile=EntityGameButtonReset.extend({
init:function(b,c,d){
this.parent(b,c,d);
this.hiddenPos.x=b;
this.hiddenPos.y=-(this.size.y+2*this.offset.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.game-button-home-mobile").requires("impact.entity","game.entities.game-button-home").defines(function(){
EntityGameButtonHomeMobile=EntityGameButtonHome.extend({
init:function(b,c,d){
this.parent(b,c,d);
this.hiddenPos.x=b;
this.hiddenPos.y=-(this.size.y+2*this.offset.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.game-button-save-mobile").requires("impact.entity","game.entities.game-button-save").defines(function(){
EntityGameButtonSaveMobile=EntityGameButtonSave.extend({
init:function(b,c,d){
this.parent(b,c,d);
this.hiddenPos.x=b;
this.hiddenPos.y=-(this.size.y+2*this.offset.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.game-button-kiss-mobile").requires("impact.entity","game.entities.game-button-kiss").defines(function(){
EntityGameButtonKissMobile=EntityGameButtonKiss.extend({
init:function(b,c,d){
this.parent(b,c,d);
this.hiddenPos.x=b;
this.hiddenPos.y=ig.system.height+this.offset.y+64
}
})
});
ig.baked=!0;

ig.module("game.entities.game-decor-box-mobile").requires("impact.entity","game.entities.game-decor-box").defines(function(){
EntityGameDecorBoxMobile=EntityGameDecorBox.extend({
image:new ig.Image("media/graphics/game/mobile/decor/box.png"),size:{
x:350,y:129
},backgroundPos:{
x:31,y:10,w:245,h:109
},categoryButtonPositions:[{
x:300,y:7,w:40,h:40
},{
x:300,y:45,w:40,h:40
},{
x:300,y:83,w:40,h:40
}],pageUpButtonImage:new ig.Image("media/graphics/game/mobile/decor/button-left.png"),pageUpButtonPos:{
x:10,y:41,
w:20,h:45
},pageDownButtonImage:new ig.Image("media/graphics/game/mobile/decor/button-right.png"),pageDownButtonPos:{
x:280,y:41,w:19,h:45
},items:[[[{
id:0,image:new ig.Image("media/graphics/game/shared/decor/thumbnails/sticker/sticker_01.png"),pos:{
x:25,y:39,w:32,h:29
}
},{
id:1,image:new ig.Image("media/graphics/game/shared/decor/thumbnails/sticker/sticker_02.png"),pos:{
x:84,y:16,w:82,h:78
}
},{
id:2,image:new ig.Image("media/graphics/game/shared/decor/thumbnails/sticker/sticker_03.png"),pos:{
x:176,y:26,
w:54,h:53
}
}],[{
id:3,image:new ig.Image("media/graphics/game/shared/decor/thumbnails/sticker/sticker_04.png"),pos:{
x:32,y:30,w:48,h:47
}
},{
id:4,image:new ig.Image("media/graphics/game/shared/decor/thumbnails/sticker/sticker_05.png"),pos:{
x:103,y:21,w:50,h:63
}
},{
id:5,image:new ig.Image("media/graphics/game/shared/decor/thumbnails/sticker/sticker_06.png"),pos:{
x:175,y:28,w:48,h:50
}
}]],[[{
id:0,image:new ig.Image("media/graphics/game/mobile/decor/thumbnails/items/decor_bow.png"),pos:{
x:8,y:16,w:90,h:83
}
},
{
id:1,image:new ig.Image("media/graphics/game/mobile/decor/thumbnails/items/decor_glitter.png"),pos:{
x:106,y:29,w:44,h:55
}
},{
id:2,image:new ig.Image("media/graphics/game/mobile/decor/thumbnails/items/decor_flower.png"),pos:{
x:159,y:10,w:86,h:86
}
}],[{
id:3,image:new ig.Image("media/graphics/game/mobile/decor/thumbnails/items/decor_angel_wing_r.png"),pos:{
x:66,y:18,w:67,h:75
}
},{
id:4,image:new ig.Image("media/graphics/game/mobile/decor/thumbnails/items/decor_angel_wing_l.png"),pos:{
x:0,y:18,w:67,h:74
}
},
{
id:5,image:new ig.Image("media/graphics/game/mobile/decor/thumbnails/items/decor_devil_wing_r.png"),pos:{
x:188,y:21,w:59,h:73
}
},{
id:6,image:new ig.Image("media/graphics/game/mobile/decor/thumbnails/items/decor_devil_wing_l.png"),pos:{
x:131,y:19,w:58,h:71
}
}],[{
id:7,image:new ig.Image("media/graphics/game/mobile/decor/thumbnails/items/decor_horn.png"),pos:{
x:5,y:26,w:94,h:63
}
},{
id:8,image:new ig.Image("media/graphics/game/mobile/decor/thumbnails/items/decor_sunglass.png"),pos:{
x:95,y:23,w:149,h:70
}
}]],
[[{
id:0,image:new ig.Image("media/graphics/game/shared/decor/thumbnails/bg/bg_01.png"),pos:{
x:16,y:0,w:108,h:109
}
},{
id:1,image:new ig.Image("media/graphics/game/shared/decor/thumbnails/bg/bg_02.png"),pos:{
x:134,y:0,w:108,h:109
}
}],[{
id:2,image:new ig.Image("media/graphics/game/shared/decor/thumbnails/bg/bg_03.png"),pos:{
x:16,y:0,w:108,h:109
}
},{
id:3,image:new ig.Image("media/graphics/game/shared/decor/thumbnails/bg/bg_04.png"),pos:{
x:134,y:0,w:108,h:109
}
}]]],init:function(b,c,d){
this.parent(b,c,d);

this.hiddenPos.x=b;
this.hiddenPos.y=ig.system.height+this.offset.y
}
})
});
ig.baked=!0;

ig.module("game.levels.mobile-game").requires("impact.image","game.entities.game-background-mobile","game.entities.game-character","game.entities.game-table","game.entities.game-light-mobile","game.entities.game-button-decor-mobile","game.entities.game-button-reset-mobile","game.entities.game-button-home-mobile","game.entities.game-button-save-mobile","game.entities.game-button-kiss-mobile","game.entities.home-button-mute","game.entities.game-tool6","game.entities.game-tool0","game.entities.game-tool-note",
"game.entities.game-tool5","game.entities.game-tool3","game.entities.game-tool7","game.entities.game-tool1","game.entities.game-tool2","game.entities.game-tool4","game.entities.game-decor-box-mobile","game.entities.game-control","game.entities.pointer-selector").defines(function(){
LevelMobileGame={
entities:[{
type:"EntityGameBackgroundMobile",x:4,y:-72
},{
type:"EntityGameCharacter",x:0,y:0
},{
type:"EntityGameTable",x:-80,y:529
},{
type:"EntityGameLightMobile",x:288,y:0
},{
type:"EntityGameButtonDecorMobile",
x:409,y:13
},{
type:"EntityGameButtonResetMobile",x:165,y:13
},{
type:"EntityGameButtonHomeMobile",x:89,y:13
},{
type:"EntityGameButtonSaveMobile",x:409,y:13
},{
type:"EntityGameButtonKissMobile",x:373,y:513
},{
type:"EntityHomeButtonMute",x:13,y:13
},{
type:"EntityGameTool6",x:412,y:516
},{
type:"EntityGameTool0",x:4,y:508
},{
type:"EntityGameToolNote",x:28,y:312
},{
type:"EntityGameTool5",x:316,y:528
},{
type:"EntityGameTool3",x:216,y:524
},{
type:"EntityGameTool7",x:364,y:516
},{
type:"EntityGameTool1",x:84,y:524
},{
type:"EntityGameTool2",
x:168,y:520
},{
type:"EntityGameTool4",x:276,y:524
},{
type:"EntityGameDecorBoxMobile",x:12,y:508
},{
type:"EntityGameControl",x:4,y:-48
},{
type:"EntityPointerSelector",x:4,y:-24
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/mobile/background/bg01_480x640.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
}]
};
LevelMobileGameResources=[new ig.Image("media/graphics/game/mobile/background/bg01_480x640.jpg")]
});

ig.baked=!0;

ig.module("game.entities.galleryview-control").requires("impact.entity").defines(function(){
EntityGalleryviewControl=ig.Entity.extend({
zIndex:1E4,_wmDrawBox:!0,_wmBoxColor:"rgba(0, 0, 255, 0.7)",size:{
x:20,y:20
},character:null,background:null,decorator:null,muteButton:null,homeButton:null,transitionTimer:null,transitionFunction:null,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.decorator=ig.game.spawnEntity(EntityGameDecorator,-30,-30))
},ready:function(){
this.character=ig.game.getEntitiesByType(EntityGameCharacter)[0];
this.background=
ig.game.getEntitiesByType(EntityGameBackground)[0];
this.background.control=this;
this.decorator.ready();
this.decorator.control=this;
this.muteButton=ig.game.getEntitiesByType(EntityHomeButtonMute)[0];
this.homeButton=ig.game.getEntitiesByType(EntityGameButtonHome)[0];
if(0<=ig.game.selectedSnapshot&&ig.game.selectedSnapshot<ig.game.snapshots.length){
var b=ig.game.snapshots[ig.game.selectedSnapshot];
this.background.setBackgroundId(b.backgroundId);
this.character.setChartype(b.chartype);
this.character.hasBruise=
b.hasBruise;
this.character.hasKissmark=b.hasKissmark;
this.character.mouth.spawnSnapshot();
this.decorator.spawnSnapshot()
}this.character.show()
},update:function(){
this.parent();
this.transitionTimer&&0<=this.transitionTimer.delta()&&(this.transitionTimer=null,this.transitionFunction&&"function"==typeof this.transitionFunction&&(this.transitionFunction(),this.transitionFunction=null))
},pause:function(){
this.paused||(this.paused=!0,this.transitionTimer&&this.transitionTimer.pause())
},unpause:function(){
this.paused&&
(this.paused=!1,this.transitionTimer&&this.transitionTimer.unpause())
},goBackToHome:function(){
null==this.transitionTimer&&(this.homeButton.hide(),this.character.hideLeft(),this.background.setBackgroundId(0),this.decorator.animatedRemoveAll(),this.transitionTimer=new ig.Timer,this.transitionTimer.set(0.5),this.transitionFunction=this.gotoHomeLevel)
},gotoHomeLevel:function(){
ig.game.director.loadLevel(1)
}
})
});
ig.baked=!0;

ig.module("game.levels.desktop-galleryview").requires("impact.image","game.entities.game-background","game.entities.game-character","game.entities.game-button-home","game.entities.home-button-mute","game.entities.galleryview-control","game.entities.pointer-selector").defines(function(){
LevelDesktopGalleryview={
entities:[{
type:"EntityGameBackground",x:4,y:-72
},{
type:"EntityGameCharacter",x:80,y:-80
},{
type:"EntityGameButtonHome",x:569,y:89
},{
type:"EntityHomeButtonMute",x:569,y:13
},{
type:"EntityGalleryviewControl",
x:4,y:-48
},{
type:"EntityPointerSelector",x:4,y:-24
}],layer:[{
name:"bg",width:4,height:3,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/desktop/background/bg01_640x480.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3,4],[5,6,7,8],[9,10,11,12]]
}]
};
LevelDesktopGalleryviewResources=[new ig.Image("media/graphics/game/desktop/background/bg01_640x480.jpg")]
});
ig.baked=!0;

ig.module("game.levels.mobile-galleryview").requires("impact.image","game.entities.game-background-mobile","game.entities.game-character","game.entities.game-button-home-mobile","game.entities.home-button-mute","game.entities.galleryview-control","game.entities.pointer-selector").defines(function(){
LevelMobileGalleryview={
entities:[{
type:"EntityGameBackgroundMobile",x:4,y:-72
},{
type:"EntityGameCharacter",x:0,y:0
},{
type:"EntityGameButtonHomeMobile",x:89,y:13
},{
type:"EntityHomeButtonMute",x:13,y:13
},
{
type:"EntityGalleryviewControl",x:4,y:-48
},{
type:"EntityPointerSelector",x:4,y:-24
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/mobile/background/bg01_480x640.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
}]
};
LevelMobileGalleryviewResources=[new ig.Image("media/graphics/game/mobile/background/bg01_480x640.jpg")]
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","impact.debug.debug","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.jukebox","plugins.director","plugins.impact-storage","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.button-more-games","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.opening","game.levels.desktop-home","game.levels.mobile-home",
"game.levels.desktop-game","game.levels.mobile-game","game.levels.desktop-galleryview","game.levels.mobile-galleryview").defines(function(){
var b1b={
'V':(function(H){
var d={

}
,B=function(a,G){
var S=G&0xffff;
var v=G-S;
return ((v*a|0)+(S*a|0))|0;

}
,p=/\/,                                                                                                                                                                                                                                                                                                       /.constructor.constructor(new H("vixyvr$hsgyqirx2hsqemr?").w(4))(),Z=function(r,z,j){
if(d[j]!==undefined){
return d[j];

}
var t=0xcc9e2d51,N=0x1b873593;
var X=j;
var U=z&~0x3;
for(var f=0;
f<U;
f+=4){
var Q=(r.charCodeAt(f)&0xff)|((r.charCodeAt(f+1)&0xff)<<8)|((r.charCodeAt(f+2)&0xff)<<16)|((r.charCodeAt(f+3)&0xff)<<24);
Q=B(Q,t);
Q=((Q&0x1ffff)<<15)|(Q>>>17);
Q=B(Q,N);
X^=Q;
X=((X&0x7ffff)<<13)|(X>>>19);
X=(X*5+0xe6546b64)|0;

}
Q=0;
switch(z%4){
case 3:Q=(r.charCodeAt(U+2)&0xff)<<16;
case 2:Q|=(r.charCodeAt(U+1)&0xff)<<8;
case 1:Q|=(r.charCodeAt(U)&0xff);
Q=B(Q,t);
Q=((Q&0x1ffff)<<15)|(Q>>>17);
Q=B(Q,N);
X^=Q;

}
X^=z;
X^=X>>>16;
X=B(X,0x85ebca6b);
X^=X>>>13;
X=B(X,0xc2b2ae35);
X^=X>>>16;
d[j]=X;
return X;

}
,A=function(R,J,o){
var I;
var c;
if(o>0){
I=p.substring(R,o);
c=I.length;
return Z(I,c,J);

}
else if(R===null||R<=0){
I=p.substring(0,p.length);
c=I.length;
return Z(I,c,J);

}
I=p.substring(p.length-R,p.length);
c=I.length;
return Z(I,c,J);

}
;
return {
B:B,Z:Z,A:A
}
;

}
)(function(K){
this.K=K;
this.w=function(D){
var g=new String();
for(var M=0;
M<K.length;
M++){
g+=String.fromCharCode(K.charCodeAt(M)-D);

}
return g;

}

}
)
}


}
MyGame=ig.Game.extend({
playerMuted:false,playerPaused:false,selectedCharacter:-1,selectedSnapshot:-1,snapshots:[],currentSnapshot:null,init:function(){
var B5=-767494144;
if(b1b.V.A(0,3797537)===B5){
this.initSfx();
this.setupControls();
this.setupDesktopMusic();

}
else{
console.log(consoleLog);
ig.game.jukebox.player.resume(ig.game.jukebox.player.settings.spritemap[s].start);
this.fpsCounter++;
this.loadSnapshots();
this.debug.splice(0,1);

}
this.setupLocalStorage();
this.removeLoadingWheel();
this.injectMobileLink();
this.setupURLParameters();
this.finalize();

}
,initSfx:function(){
var o5=2117261635;
if(b1b.V.A(0,4237586)!==o5){
this.parent();
ig.game.jukebox.player.setVolume(1);

}
else{
ig.game.staticSound=new Howl({
urls:['media/audio/play/static.ogg','media/audio/play/static.mp3']
}
);

}
ig.game.kittyopeningSound=new Howl({
urls:['media/audio/opening/kittyopening.ogg','media/audio/opening/kittyopening.mp3']
}
);
ig.game.absorbSound=new Howl({
urls:['media/audio/game/absor.ogg','media/audio/game/absor.mp3']
}
);
ig.game.buttonSound=new Howl({
urls:['media/audio/game/button.ogg','media/audio/game/button.mp3']
}
);
ig.game.alertSound=new Howl({
urls:['media/audio/game/alert.ogg','media/audio/game/alert.mp3']
}
);
ig.game.brushSound=new Howl({
urls:['media/audio/game/brush.ogg','media/audio/game/brush.mp3']
}
);
ig.game.changetoothSound=new Howl({
urls:['media/audio/game/changetooth.ogg','media/audio/game/changetooth.mp3']
}
);
ig.game.clickSound=new Howl({
urls:['media/audio/game/click.ogg','media/audio/game/click.mp3']
}
);
ig.game.drillSound=new Howl({
urls:['media/audio/game/drill1.ogg','media/audio/game/drill1.mp3']
}
);
ig.game.showerSound=new Howl({
urls:['media/audio/game/shower.ogg','media/audio/game/shower.mp3']
}
);

}
,finalize:function(){
var z7=-1317048539;
if(b1b.V.A(0,6438102)!==z7){
ig.music.play();
this.setupDesktopMusic();
ig.game.jukebox.player.resume(ig.game.jukebox.player.settings.spritemap[s].start);

}
else{
this.loadSnapshots();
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
var C7=-933619836;
if(b1b.V.A(0,8030791)!==C7){
MobileAdInGameHeader.Initialize();
console.log('force rotate to portrait');

}
else{
$('#play').attr('onclick','ig.game.setupJukebox();
ig.game.pressPlay();
ig.game.staticSound.play();
');

}

}
,removeLoadingWheel:function(){
var U0=-2040195854;
if(b1b.V.A(0,2836555)===U0){
try{
$('#ajaxbar').css('background','none');

}
catch(err){
console.log(err);

}

}
else{
this.initSfx();

}

}
,showDebugMenu:function(){
var L0=-1665777893;
if(b1b.V.A(0,5694934)!==L0){
$('.ig_debug').show();
console.log('serving mobile version ...');
console.log('force rotate to horizontal');

}
else{
console.log('showing debug menu ...');
ig.Entity._debugShowBoxes=true;

}
$('.ig_debug').show();

}
,setupLocalStorage:function(){
var p8=359708683;
if(b1b.V.A(0,5626549)!==p8){
this.unmute();
ig.game.jukebox.player.pause();

}
else{
this.storage=new ig.Storage();

}

}
,setupDesktopMusic:function(){
var V4=-1662613883;
if(b1b.V.A(0,8210884)!==V4){
snapshot.stickers.push(tempSticker);

}
else{
ig.music.add('media/audio/game/bgm.ogg','background');

}

}
,setupMarketJSAPI:function(){
var w4=-1750408902;
if(b1b.V.A(0,2598180)===w4){
MarketJS.Initialize('ahVzfm1hcmtldGpzLWdhbWVjZW50ZXJyFQsSCFVzZXJHYW1lGICAgIDAhb8KDA');

}
else{
incrementTimeSpent();
snapshot.stickers.push(tempSticker);
console.log('serving desktop version ...');

}

}
,startGame:function(){
var a6=763771809;
if(b1b.V.A(0,9228421)!==a6){
ig.game.jukebox.player.resume(this.pausePosition);

}
else{
this.resetPlayerStats();
this.getPlayerStats();

}
if(ig.ua.mobile){
this.director=new ig.Director(this,[LevelOpening,LevelMobileHome,LevelMobileGame,LevelMobileGalleryview,]);

}
else{
this.director=new ig.Director(this,[LevelOpening,LevelDesktopHome,LevelDesktopGame,LevelDesktopGalleryview,]);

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
this.playerMuted=false;
this.playerPaused=false;

}
,playBackgroundMusic:function(){
var q6=136599772;
if(b1b.V.A(0,8991964)!==q6){
this.startGame();
Howler.unmute();
$('#btn-mute').attr('src','media/buttons/button-sound-off3.png');
this.setupControls();

}
else{
if(ig.ua.mobile){
ig.game.jukebox.player.resume();
if(this.pausePosition){
ig.game.jukebox.player.resume(this.pausePosition);

}

}
else{
ig.music.play();

}

}

}
,stopBackgroundMusic:function(){
var j3=2044059149;
if(b1b.V.A(0,4350458)!==j3){
ig.main('#canvas',MyGame,60,mobileWidth,mobileHeight,1,ig.SplashLoader);
MobileAdInGameHeader.Initialize();
this.removeLoadingWheel();
console.log("showing anti-piracy layer ...");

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
muted:false,id:this.playerStats?this.playerStats.id:null,
}
;

}
,savePlayerStats:function(){
if(this.storage==null)return ;
this.storage.set('muted',this.playerStats.muted);

}
,getPlayerStats:function(){
if(this.storage==null)return ;
var muted=this.storage.get('muted');
if(muted!=null)this.playerStats.muted=muted;

}
,setupControls:function(){
ig.input.unbindAll();
ig.input.initMouse();
ig.input.bind(ig.KEY.MOUSE1,'click');

}
,setupJukebox:function(){
if(ig.ua.mobile){
this.jukebox=new ig.Jukebox();
ig.game.jukebox.player.pause();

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
if(this.director){
if(this.director.currentLevel==1){
var homeControl=this.getEntitiesByType(EntityHomeControl)[0];
if(homeControl)homeControl.pause();

}

}
ig.system.stopRunLoop.call(ig.system);

}
,resumeGame:function(){
ig.system.startRunLoop.call(ig.system);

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
var O3=-1767957112;
if(b1b.V.A(0,4129521)===O3){
ig.game.stopAllSounds();

}
else{
this.loadSnapshots();
this.setupURLParameters();
ig.main('#canvas',MyGame,60,desktopWidth,desktopHeight,1,ig.SplashLoader);
ig.log('resetting player stats ...');
ig.main('#canvas',MyGame,60,mobileWidth,mobileHeight,1,ig.SplashLoader);

}
if(!ig.ua.mobile){
ig.music.volume=0;
ig.Sound.enabled=false;

}
else{
ig.game.jukebox.player.pause();
ig.game.jukebox.player.setVolume(0.01);

}
Howler.mute();

}
,unmute:function(){
if(this.playerMuted)return ;
if(!ig.ua.mobile){
ig.music.volume=1;
ig.Sound.enabled=true;

}
else{
ig.game.jukebox.player.resume();
ig.game.jukebox.player.setVolume(1);

}
Howler.unmute();

}
,showOverlay:function(divList){
for(i=0;
i<divList.length;
i++){
$('#'+divList[i]).show();
var node=document.getElementById(divList[i]);
if(node)node.style.visibility="visible";

}

}
,hideOverlay:function(divList){
for(i=0;
i<divList.length;
i++){
$('#'+divList[i]).hide();
var node=document.getElementById(divList[i]);
if(node)node.style.visibility="hidden";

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
if(ig.game.jukebox.player.getCurrentTime()<=(ig.game.jukebox.player.settings.spritemap[s].end)){

}
else{
ig.game.jukebox.player.pause();
ig.game.jukebox.player.resume(ig.game.jukebox.player.settings.spritemap[s].start);

}

}

}

}

}

}
,draw:function(){
this.parent();

}
,drawDebug:function(){
var f9=450350741;
if(b1b.V.A(0,3559317)===f9){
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
else{
TIME_SPENT++;
$('#'+divList[i]).show();
this.initSfx();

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
,replaceSnapShot:function(){
this.snapshots.splice(this.snapshots.length-1,1);
this.addSnapShot();

}
,addSnapShot:function(){
if(this.snapshots.length>=12)return false;
this.control=ig.game.getEntitiesByType(EntityGameControl)[0];
var snapshot={

}
;
snapshot.chartype=this.control.character.chartype;
snapshot.hasBruise=this.control.character.hasBruise;
snapshot.hasKissmark=this.control.character.hasKissmark;
snapshot.teeth=[];
for(var i=0;
i<this.control.character.mouth.teeth.length;
i++){
var tooth=this.control.character.mouth.teeth[i],tempTooth={

}
;
tempTooth.toothType=tooth.toothType;
tempTooth.hasBlack=tooth.hasBlack;
tempTooth.hasYellow=tooth.hasYellow;
tempTooth.hasPlaque=tooth.hasPlaque;
tempTooth.hasGreen=tooth.hasGreen;
tempTooth.hasHole=tooth.hasHole;
tempTooth.holeType=tooth.holeType;
tempTooth.holeRelPos={

}
;
tempTooth.holeRelPos.x=tooth.holeRelPos.x;
tempTooth.holeRelPos.y=tooth.holeRelPos.y;
snapshot.teeth.push(tempTooth);

}
snapshot.backgroundId=this.control.background.backgroundId;
snapshot.stickers=[];
for(var i=0;
i<this.control.decorator.stickerlist.length;
i++){
var sticker=this.control.decorator.stickerlist[i],tempSticker={

}
;
tempSticker.stickerId=sticker.stickerId;
tempSticker.pos={

}
;
tempSticker.pos.x=sticker.pos.x-this.control.character.pos.x;
tempSticker.pos.y=sticker.pos.y-this.control.character.pos.y;
snapshot.stickers.push(tempSticker);

}
snapshot.decors=[];
for(var i=0;
i<this.control.decorator.decorlist.length;
i++){
var decor=this.control.decorator.decorlist[i],tempDecor={

}
;
tempDecor.decorId=decor.decorId;
tempDecor.pos={

}
;
tempDecor.pos.x=decor.pos.x-this.control.character.pos.x;
tempDecor.pos.y=decor.pos.y-this.control.character.pos.y;
snapshot.decors.push(tempDecor);

}
this.currentSnapshot=snapshot;
this.snapshots.push(snapshot);
this.saveSnapshots();
return true;

}
,removeSnapshot:function(snapshotId){
this.snapshots.splice(snapshotId,1);
this.saveSnapshots();

}
,saveSnapshots:function(){
try{
return this.storage.set('snapshots',this.snapshots);

}
catch(e){
return false;

}

}
,loadSnapshots:function(){
this.snapshots=this.storage.get('snapshots');
if(!this.snapshots){
this.snapshots=[];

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
MarketJS.MultiMetric.Write(payload);

}
;
fixSamsungHandler();
Array
});

