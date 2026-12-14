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
SelectPlayer:"Select Player",Win:"You win!",Lose:"You lose!",Score:"Score",Time:"Time",Combo:"COMBO",Help:"Match zombie pieces by moving`them next to two other`zombies with the same color.``Use powerups for more`combos and higher score.",
Massacre:"MASSACRE",Freeze:"FREEZE",Chain:"!",Kill:"Zombies",Move:"Moves",HighestCombo:"Highest Combo",PowerUps:"Power-ups",GameEnd:"GAME ENDED",HighScores:"HIGH-SCORES"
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
function d(u,b,s){
if(s===c&&1===u.nodeType)if(s="data-"+b.replace(sc,"-$1").toLowerCase(),s=u.getAttribute(s),"string"==typeof s){
try{
s="true"===s?!0:"false"===s?!1:"null"===s?null:+s+""===s?+s:tc.test(s)?e.parseJSON(s):s
}catch(d){

}e.data(u,b,s)
}else s=c;
return s
}function f(u){
for(var b in u)if(!("data"===b&&e.isEmptyObject(u[b]))&&"toJSON"!==b)return!1;
return!0
}function g(){
return!1
}function l(){
return!0
}function p(u){
return!u||!u.parentNode||11===u.parentNode.nodeType
}function A(u,
b){
do u=u[b];
while(u&&1!==u.nodeType);
return u
}function q(u,b,c){
b=b||0;
if(e.isFunction(b))return e.grep(u,function(u,e){
return!!b.call(u,e,u)===c
});
if(b.nodeType)return e.grep(u,function(u){
return u===b===c
});
if("string"==typeof b){
var d=e.grep(u,function(u){
return 1===u.nodeType
});
if(uc.test(b))return e.filter(b,d,!c);
b=e.filter(b,d)
}return e.grep(u,function(u){
return 0<=e.inArray(u,b)===c
})
}function z(u){
var b=wb.split("|");
u=u.createDocumentFragment();
if(u.createElement)for(;
b.length;
)u.createElement(b.pop());

return u
}function v(u,b){
if(1===b.nodeType&&e.hasData(u)){
var c,d,x;
d=e._data(u);
var B=e._data(b,d),t=d.events;
if(t)for(c in delete B.handle,B.events={

},t){
d=0;
for(x=t[c].length;
d<x;
d++)e.event.add(b,c,t[c][d])
}B.data&&(B.data=e.extend({

},B.data))
}
}function j(b,n){
var c;
1===n.nodeType&&(n.clearAttributes&&n.clearAttributes(),n.mergeAttributes&&n.mergeAttributes(b),c=n.nodeName.toLowerCase(),"object"===c?(n.parentNode&&(n.outerHTML=b.outerHTML),e.support.html5Clone&&b.innerHTML&&!e.trim(n.innerHTML)&&
(n.innerHTML=b.innerHTML)):"input"===c&&xb.test(b.type)?(n.defaultChecked=n.checked=b.checked,n.value!==b.value&&(n.value=b.value)):"option"===c?n.selected=b.defaultSelected:"input"===c||"textarea"===c?n.defaultValue=b.defaultValue:"script"===c&&n.text!==b.text&&(n.text=b.text),n.removeAttribute(e.expando))
}function m(b){
return"undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName("*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll("*"):[]
}function r(b){
xb.test(b.type)&&(b.defaultChecked=
b.checked)
}function D(b,n){
if(n in b)return n;
for(var c=n.charAt(0).toUpperCase()+n.slice(1),e=n,d=yb.length;
d--;
)if(n=yb[d]+c,n in b)return n;
return e
}function N(b,n){
return b=n||b,"none"===e.css(b,"display")||!e.contains(b.ownerDocument,b)
}function F(b,n){
for(var c,d,x=[],B=0,t=b.length;
B<t;
B++)c=b[B],c.style&&(x[B]=e._data(c,"olddisplay"),n?(!x[B]&&"none"===c.style.display&&(c.style.display=""),""===c.style.display&&N(c)&&(x[B]=e._data(c,"olddisplay",P(c.nodeName)))):(d=Q(c,"display"),!x[B]&&"none"!==
d&&e._data(c,"olddisplay",d)));
for(B=0;
B<t;
B++)if(c=b[B],c.style&&(!n||"none"===c.style.display||""===c.style.display))c.style.display=n?x[B]||"":"none";
return b
}function E(b,n,c){
return(b=vc.exec(n))?Math.max(0,b[1]-(c||0))+(b[2]||"px"):n
}function Xa(b,n,c,d){
n=c===(d?"border":"content")?4:"width"===n?1:0;
for(var x=0;
4>n;
n+=2)"margin"===c&&(x+=e.css(b,c+ea[n],!0)),d?("content"===c&&(x-=parseFloat(Q(b,"padding"+ea[n]))||0),"margin"!==c&&(x-=parseFloat(Q(b,"border"+ea[n]+"Width"))||0)):(x+=parseFloat(Q(b,
"padding"+ea[n]))||0,"padding"!==c&&(x+=parseFloat(Q(b,"border"+ea[n]+"Width"))||0));
return x
}function H(b,n,c){
var d="width"===n?b.offsetWidth:b.offsetHeight,x=!0,B=e.support.boxSizing&&"border-box"===e.css(b,"boxSizing");
if(0>=d||null==d){
d=Q(b,n);
if(0>d||null==d)d=b.style[n];
if(ya.test(d))return d;
x=B&&(e.support.boxSizingReliable||d===b.style[n]);
d=parseFloat(d)||0
}return d+Xa(b,n,c||(B?"border":"content"),x)+"px"
}function P(b){
if(Ya[b])return Ya[b];
var n=e("<"+b+">").appendTo(C.body),c=n.css("display");

n.remove();
if("none"===c||""===c){
la=C.body.appendChild(la||e.extend(C.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!ma||!la.createElement)ma=(la.contentWindow||la.contentDocument).document,ma.write("<!doctype html><html><body>"),ma.close();
n=ma.body.appendChild(ma.createElement(b));
c=Q(n,"display");
C.body.removeChild(la)
}return Ya[b]=c,c
}function M(b,c,s,d){
var x;
if(e.isArray(c))e.each(c,function(c,n){
s||wc.test(b)?d(b,n):M(b+"["+("object"==typeof n?c:"")+"]",n,s,d)
});
else if(!s&&
"object"===e.type(c))for(x in c)M(b+"["+x+"]",c[x],s,d);
else d(b,c)
}function za(b){
return function(c,s){
"string"!=typeof c&&(s=c,c="*");
var d,x,B=c.toLowerCase().split(fa),t=0,f=B.length;
if(e.isFunction(s))for(;
t<f;
t++)d=B[t],(x=/^\+/.test(d))&&(d=d.substr(1)||"*"),d=b[d]=b[d]||[],d[x?"unshift":"push"](s)
}
}function na(b,n,s,d,e,B){
e=e||n.dataTypes[0];
B=B||{

};
B[e]=!0;
var t;
e=b[e];
for(var f=0,j=e?e.length:0,g=b===Za;
f<j&&(g||!t);
f++)t=e[f](n,s,d),"string"==typeof t&&(!g||B[t]?t=c:(n.dataTypes.unshift(t),
t=na(b,n,s,d,t,B)));
return(g||!t)&&!B["*"]&&(t=na(b,n,s,d,"*",B)),t
}function sa(b,n){
var s,d,x=e.ajaxSettings.flatOptions||{

};
for(s in n)n[s]!==c&&((x[s]?b:d||(d={

}))[s]=n[s]);
d&&e.extend(!0,b,d)
}function zb(){
try{
return new b.XMLHttpRequest
}catch(u){

}
}function Ab(){
return setTimeout(function(){
Aa=c
},0),Aa=e.now()
}function Bb(b,c,s){
var d,x=0,B=Ba.length,t=e.Deferred().always(function(){
delete f.elem
}),f=function(){
for(var c=Aa||Ab(),c=Math.max(0,j.startTime+j.duration-c),n=1-(c/j.duration||0),s=
0,d=j.tweens.length;
s<d;
s++)j.tweens[s].run(n);
return t.notifyWith(b,[j,n,c]),1>n&&d?c:(t.resolveWith(b,[j]),!1)
},j=t.promise({
elem:b,props:e.extend({

},c),opts:e.extend(!0,{
specialEasing:{

}
},s),originalProperties:c,originalOptions:s,startTime:Aa||Ab(),duration:s.duration,tweens:[],createTween:function(c,n){
var s=e.Tween(b,j.opts,c,n,j.opts.specialEasing[c]||j.opts.easing);
return j.tweens.push(s),s
},stop:function(c){
for(var n=0,s=c?j.tweens.length:0;
n<s;
n++)j.tweens[n].run(1);
return c?t.resolveWith(b,
[j,c]):t.rejectWith(b,[j,c]),this
}
});
c=j.props;
s=j.opts.specialEasing;
var g,m,r,l;
for(d in c)if(g=e.camelCase(d),m=s[g],r=c[d],e.isArray(r)&&(m=r[1],r=c[d]=r[0]),d!==g&&(c[g]=r,delete c[d]),(l=e.cssHooks[g])&&"expand"in l)for(d in r=l.expand(r),delete c[g],r)d in c||(c[d]=r[d],s[d]=m);
else s[g]=m;
for(;
x<B;
x++)if(d=Ba[x].call(j,b,c,j.opts))return d;
var q=j;
e.each(c,function(b,u){
for(var c=(ta[b]||[]).concat(ta["*"]),n=0,s=c.length;
n<s&&!c[n].call(q,b,u);
n++);

});
return e.isFunction(j.opts.start)&&j.opts.start.call(b,
j),e.fx.timer(e.extend(f,{
anim:j,queue:j.opts.queue,elem:b
})),j.progress(j.opts.progress).done(j.opts.done,j.opts.complete).fail(j.opts.fail).always(j.opts.always)
}function S(b,c,s,d,e){
return new S.prototype.init(b,c,s,d,e)
}function Ca(b,c){
var s,d={
height:b
},e=0;
for(c=c?1:0;
4>e;
e+=2-c)s=ea[e],d["margin"+s]=d["padding"+s]=b;
return c&&(d.opacity=d.width=b),d
}function Cb(b){
return e.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var Db,Da,C=b.document,yc=b.location,zc=b.navigator,Ac=
b.jQuery,Bc=b.$,Eb=Array.prototype.push,aa=Array.prototype.slice,Fb=Array.prototype.indexOf,Cc=Object.prototype.toString,$a=Object.prototype.hasOwnProperty,ab=String.prototype.trim,e=function(b,c){
return new e.fn.init(b,c,Db)
},Ea=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Dc=/\S/,fa=/\s+/,Ec=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Fc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Gb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Gc=/^[\],:{

}\s]*$/,Hc=/(?:^|:|,)(?:\s*\[)+/g,Ic=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,Jc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,
Kc=/^-ms-/,Lc=/-([\da-z])/gi,Mc=function(b,c){
return(c+"").toUpperCase()
},Fa=function(){
C.addEventListener?(C.removeEventListener("DOMContentLoaded",Fa,!1),e.ready()):"complete"===C.readyState&&(C.detachEvent("onreadystatechange",Fa),e.ready())
},Hb={

};
e.fn=e.prototype={
constructor:e,init:function(b,n,s){
var d,x;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&">"===b.charAt(b.length-1)&&3<=b.length?d=[null,b,null]:d=Fc.exec(b);

if(d&&(d[1]||!n)){
if(d[1])return n=n instanceof e?n[0]:n,x=n&&n.nodeType?n.ownerDocument||n:C,b=e.parseHTML(d[1],x,!0),Gb.test(d[1])&&e.isPlainObject(n)&&this.attr.call(b,n,!0),e.merge(this,b);
if((n=C.getElementById(d[2]))&&n.parentNode){
if(n.id!==d[2])return s.find(b);
this.length=1;
this[0]=n
}return this.context=C,this.selector=b,this
}return!n||n.jquery?(n||s).find(b):this.constructor(n).find(b)
}return e.isFunction(b)?s.ready(b):(b.selector!==c&&(this.selector=b.selector,this.context=b.context),e.makeArray(b,
this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return aa.call(this)
},get:function(b){
return null==b?this.toArray():0>b?this[this.length+b]:this[b]
},pushStack:function(b,c,s){
b=e.merge(this.constructor(),b);
return b.prevObject=this,b.context=this.context,"find"===c?b.selector=this.selector+(this.selector?" ":"")+s:c&&(b.selector=this.selector+"."+c+"("+s+")"),b
},each:function(b,c){
return e.each(this,b,c)
},ready:function(b){
return e.ready.promise().done(b),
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
return this.pushStack(e.map(this,function(c,s){
return b.call(c,s,c)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Eb,sort:[].sort,splice:[].splice
};
e.fn.init.prototype=e.fn;
e.extend=e.fn.extend=function(){
var b,
n,s,d,x,B,t=arguments[0]||{

},j=1,f=arguments.length,g=!1;
"boolean"==typeof t&&(g=t,t=arguments[1]||{

},j=2);
"object"!=typeof t&&!e.isFunction(t)&&(t={

});
for(f===j&&(t=this,--j);
j<f;
j++)if(null!=(b=arguments[j]))for(n in b)s=t[n],d=b[n],t!==d&&(g&&d&&(e.isPlainObject(d)||(x=e.isArray(d)))?(x?(x=!1,B=s&&e.isArray(s)?s:[]):B=s&&e.isPlainObject(s)?s:{

},t[n]=e.extend(g,B,d)):d!==c&&(t[n]=d));
return t
};
e.extend({
noConflict:function(u){
return b.$===e&&(b.$=Bc),u&&b.jQuery===e&&(b.jQuery=Ac),e
},isReady:!1,
readyWait:1,holdReady:function(b){
b?e.readyWait++:e.ready(!0)
},ready:function(b){
if(!(!0===b?--e.readyWait:e.isReady)){
if(!C.body)return setTimeout(e.ready,1);
e.isReady=!0;
!0!==b&&0<--e.readyWait||(Da.resolveWith(C,[e]),e.fn.trigger&&e(C).trigger("ready").off("ready"))
}
},isFunction:function(b){
return"function"===e.type(b)
},isArray:Array.isArray||function(b){
return"array"===e.type(b)
},isWindow:function(b){
return null!=b&&b==b.window
},isNumeric:function(b){
return!isNaN(parseFloat(b))&&isFinite(b)
},
type:function(b){
return null==b?String(b):Hb[Cc.call(b)]||"object"
},isPlainObject:function(b){
if(!b||"object"!==e.type(b)||b.nodeType||e.isWindow(b))return!1;
try{
if(b.constructor&&!$a.call(b,"constructor")&&!$a.call(b.constructor.prototype,"isPrototypeOf"))return!1
}catch(n){
return!1
}for(var d in b);
return d===c||$a.call(b,d)
},isEmptyObject:function(b){
for(var c in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,c,d){
var y;
return!b||"string"!=typeof b?null:("boolean"==
typeof c&&(d=c,c=0),c=c||C,(y=Gb.exec(b))?[c.createElement(y[1])]:(y=e.buildFragment([b],c,d?null:[]),e.merge([],(y.cacheable?e.clone(y.fragment):y.fragment).childNodes)))
},parseJSON:function(u){
if(!u||"string"!=typeof u)return null;
u=e.trim(u);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(u);
if(Gc.test(u.replace(Ic,"@").replace(Jc,"]").replace(Hc,"")))return(new Function("return "+u))();
e.error("Invalid JSON: "+u)
},parseXML:function(u){
var n,d;
if(!u||"string"!=typeof u)return null;
try{
b.DOMParser?
(d=new DOMParser,n=d.parseFromString(u,"text/xml")):(n=new ActiveXObject("Microsoft.XMLDOM"),n.async="false",n.loadXML(u))
}catch(y){
n=c
}return(!n||!n.documentElement||n.getElementsByTagName("parsererror").length)&&e.error("Invalid XML: "+u),n
},noop:function(){

},globalEval:function(u){
u&&Dc.test(u)&&(b.execScript||function(u){
b.eval.call(b,u)
})(u)
},camelCase:function(b){
return b.replace(Kc,"ms-").replace(Lc,Mc)
},nodeName:function(b,c){
return b.nodeName&&b.nodeName.toLowerCase()===c.toLowerCase()
},
each:function(b,n,d){
var y,x=0,B=b.length,t=B===c||e.isFunction(b);
if(d)if(t)for(y in b){
if(!1===n.apply(b[y],d))break
}else for(;
x<B&&!1!==n.apply(b[x++],d);
);
else if(t)for(y in b){
if(!1===n.call(b[y],y,b[y]))break
}else for(;
x<B&&!1!==n.call(b[x],x,b[x++]);
);
return b
},trim:ab&&!ab.call("\ufeff\u00a0")?function(b){
return null==b?"":ab.call(b)
}:function(b){
return null==b?"":(b+"").replace(Ec,"")
},makeArray:function(b,c){
var d,y=c||[];
return null!=b&&(d=e.type(b),null==b.length||"string"===d||"function"===
d||"regexp"===d||e.isWindow(b)?Eb.call(y,b):e.merge(y,b)),y
},inArray:function(b,c,d){
var e;
if(c){
if(Fb)return Fb.call(c,b,d);
e=c.length;
for(d=d?0>d?Math.max(0,e+d):d:0;
d<e;
d++)if(d in c&&c[d]===b)return d
}return-1
},merge:function(b,n){
var d=n.length,e=b.length,x=0;
if("number"==typeof d)for(;
x<d;
x++)b[e++]=n[x];
else for(;
n[x]!==c;
)b[e++]=n[x++];
return b.length=e,b
},grep:function(b,c,d){
var e,x=[],B=0,t=b.length;
for(d=!!d;
B<t;
B++)e=!!c(b[B],B),d!==e&&x.push(b[B]);
return x
},map:function(b,n,d){
var y,
x,B=[],t=0,j=b.length;
if(b instanceof e||j!==c&&"number"==typeof j&&(0<j&&b[0]&&b[j-1]||0===j||e.isArray(b)))for(;
t<j;
t++)y=n(b[t],t,d),null!=y&&(B[B.length]=y);
else for(x in b)y=n(b[x],x,d),null!=y&&(B[B.length]=y);
return B.concat.apply([],B)
},guid:1,proxy:function(b,n){
var d,y,x;
return"string"==typeof n&&(d=b[n],n=b,b=d),e.isFunction(b)?(y=aa.call(arguments,2),x=function(){
return b.apply(n,y.concat(aa.call(arguments)))
},x.guid=b.guid=b.guid||e.guid++,x):c
},access:function(b,n,d,y,x,B,t){
var j,f=
null==d,g=0,m=b.length;
if(d&&"object"==typeof d){
for(g in d)e.access(b,n,g,d[g],1,B,y);
x=1
}else if(y!==c){
j=t===c&&e.isFunction(y);
f&&(j?(j=n,n=function(b,u,c){
return j.call(e(b),c)
}):(n.call(b,y),n=null));
if(n)for(;
g<m;
g++)n(b[g],d,j?y.call(b[g],g,n(b[g],d)):y,t);
x=1
}return x?b:f?n.call(b):m?n(b[0],d):B
},now:function(){
return(new Date).getTime()
}
});
e.ready.promise=function(u){
if(!Da)if(Da=e.Deferred(),"complete"===C.readyState)setTimeout(e.ready,1);
else if(C.addEventListener)C.addEventListener("DOMContentLoaded",
Fa,!1),b.addEventListener("load",e.ready,!1);
else{
C.attachEvent("onreadystatechange",Fa);
b.attachEvent("onload",e.ready);
var c=!1;
try{
c=null==b.frameElement&&C.documentElement
}catch(d){

}c&&c.doScroll&&function x(){
if(!e.isReady){
try{
c.doScroll("left")
}catch(b){
return setTimeout(x,50)
}e.ready()
}
}()
}return Da.promise(u)
};
e.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,c){
Hb["[object "+c+"]"]=c.toLowerCase()
});
Db=e(C);
var Ib={

};
e.Callbacks=function(b){
var n;
if("string"==
typeof b){
if(!(n=Ib[b])){
n=b;
var d=Ib[n]={

};
n=(e.each(n.split(fa),function(b,u){
d[u]=!0
}),d)
}
}else n=e.extend({

},b);
b=n;
var y,x,B,t,j,f,g=[],m=!b.once&&[],r=function(c){
y=b.memory&&c;
x=!0;
f=t||0;
t=0;
j=g.length;
for(B=!0;
g&&f<j;
f++)if(!1===g[f].apply(c[0],c[1])&&b.stopOnFalse){
y=!1;
break
}B=!1;
g&&(m?m.length&&r(m.shift()):y?g=[]:l.disable())
},l={
add:function(){
if(g){
var c=g.length;
(function xc(c){
e.each(c,function(c,n){
var d=e.type(n);
"function"===d&&(!b.unique||!l.has(n))?g.push(n):n&&n.length&&"string"!==
d&&xc(n)
})
})(arguments);
B?j=g.length:y&&(t=c,r(y))
}return this
},remove:function(){
return g&&e.each(arguments,function(b,u){
for(var c;
-1<(c=e.inArray(u,g,c));
)g.splice(c,1),B&&(c<=j&&j--,c<=f&&f--)
}),this
},has:function(b){
return-1<e.inArray(b,g)
},empty:function(){
return g=[],this
},disable:function(){
return g=m=y=c,this
},disabled:function(){
return!g
},lock:function(){
return m=c,y||l.disable(),this
},locked:function(){
return!m
},fireWith:function(b,u){
return u=u||[],u=[b,u.slice?u.slice():u],g&&(!x||m)&&
(B?m.push(u):r(u)),this
},fire:function(){
return l.fireWith(this,arguments),this
},fired:function(){
return!!x
}
};
return l
};
e.extend({
Deferred:function(b){
var c=[["resolve","done",e.Callbacks("once memory"),"resolved"],["reject","fail",e.Callbacks("once memory"),"rejected"],["notify","progress",e.Callbacks("memory")]],d="pending",y={
state:function(){
return d
},always:function(){
return x.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return e.Deferred(function(u){
e.each(c,function(c,
n){
var d=n[0],s=b[c];
x[n[1]](e.isFunction(s)?function(){
var b=s.apply(this,arguments);
b&&e.isFunction(b.promise)?b.promise().done(u.resolve).fail(u.reject).progress(u.notify):u[d+"With"](this===x?u:this,[b])
}:u[d])
});
b=null
}).promise()
},promise:function(b){
return null!=b?e.extend(b,y):y
}
},x={

};
return y.pipe=y.then,e.each(c,function(b,u){
var e=u[2],j=u[3];
y[u[1]]=e.add;
j&&e.add(function(){
d=j
},c[b^1][2].disable,c[2][2].lock);
x[u[0]]=e.fire;
x[u[0]+"With"]=e.fireWith
}),y.promise(x),b&&b.call(x,x),x
},
when:function(b){
var c=0,d=aa.call(arguments),y=d.length,x=1!==y||b&&e.isFunction(b.promise)?y:0,j=1===x?b:e.Deferred(),t=function(b,u,c){
return function(n){
u[b]=this;
c[b]=1<arguments.length?aa.call(arguments):n;
c===f?j.notifyWith(u,c):--x||j.resolveWith(u,c)
}
},f,g,m;
if(1<y){
f=Array(y);
g=Array(y);
for(m=Array(y);
c<y;
c++)d[c]&&e.isFunction(d[c].promise)?d[c].promise().done(t(c,m,d)).fail(j.reject).progress(t(c,g,f)):--x
}return x||j.resolveWith(m,d),j.promise()
}
});
var Nc=e,bb,O,Ga,ga,Ha,Ia,T,ha,Ja,cb,
ua,Jb,K=C.createElement("div");
K.setAttribute("className","t");
K.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";
Ga=K.getElementsByTagName("*");
ga=K.getElementsByTagName("a")[0];
ga.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Ga||!Ga.length)bb={

};
else{
Ha=C.createElement("select");
Ia=Ha.appendChild(C.createElement("option"));
T=K.getElementsByTagName("input")[0];
O={
leadingWhitespace:3===K.firstChild.nodeType,tbody:!K.getElementsByTagName("tbody").length,htmlSerialize:!!K.getElementsByTagName("link").length,
style:/top/.test(ga.getAttribute("style")),hrefNormalized:"/a"===ga.getAttribute("href"),opacity:/^0.5/.test(ga.style.opacity),cssFloat:!!ga.style.cssFloat,checkOn:"on"===T.value,optSelected:Ia.selected,getSetAttribute:"t"!==K.className,enctype:!!C.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==C.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===C.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
T.checked=!0;
O.noCloneChecked=T.cloneNode(!0).checked;
Ha.disabled=!0;
O.optDisabled=!Ia.disabled;
try{
delete K.test
}catch(Pd){
O.deleteExpando=!1
}!K.addEventListener&&K.attachEvent&&K.fireEvent&&(K.attachEvent("onclick",Jb=function(){
O.noCloneEvent=!1
}),K.cloneNode(!0).fireEvent("onclick"),K.detachEvent("onclick",Jb));
T=C.createElement("input");
T.value="t";
T.setAttribute("type","radio");
O.radioValue="t"===T.value;
T.setAttribute("checked",
"checked");
T.setAttribute("name","t");
K.appendChild(T);
ha=C.createDocumentFragment();
ha.appendChild(K.lastChild);
O.checkClone=ha.cloneNode(!0).cloneNode(!0).lastChild.checked;
O.appendChecked=T.checked;
ha.removeChild(T);
ha.appendChild(K);
if(K.attachEvent)for(cb in{
submit:!0,change:!0,focusin:!0
})Ja="on"+cb,(ua=Ja in K)||(K.setAttribute(Ja,"return;
"),ua="function"==typeof K[Ja]),O[cb+"Bubbles"]=ua;
bb=(e(function(){
var u,c,d,e,x=C.getElementsByTagName("body")[0];
x&&(u=C.createElement("div"),u.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",x.insertBefore(u,x.firstChild),c=C.createElement("div"),u.appendChild(c),c.innerHTML="<table><tr><td></td><td>t</td></tr></table>",d=c.getElementsByTagName("td"),d[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",ua=0===d[0].offsetHeight,d[0].style.display="",d[1].style.display="none",O.reliableHiddenOffsets=ua&&0===d[0].offsetHeight,c.innerHTML="",c.style.cssText="box-sizing:border-box;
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
O.boxSizing=4===c.offsetWidth,O.doesNotIncludeMarginInBodyOffset=1!==x.offsetTop,b.getComputedStyle&&(O.pixelPosition="1%"!==(b.getComputedStyle(c,null)||{

}).top,O.boxSizingReliable="4px"===(b.getComputedStyle(c,null)||{
width:"4px"
}).width,e=C.createElement("div"),e.style.cssText=c.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",e.style.marginRight=e.style.width="0",c.style.width="1px",c.appendChild(e),O.reliableMarginRight=!parseFloat((b.getComputedStyle(e,null)||{

}).marginRight)),
"undefined"!=typeof c.style.zoom&&(c.innerHTML="",c.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",O.inlineBlockNeedsLayout=3===c.offsetWidth,c.style.display="block",c.style.overflow="visible",c.innerHTML="<div></div>",c.firstChild.style.width="5px",O.shrinkWrapBlocks=3!==c.offsetWidth,u.style.zoom=1),x.removeChild(u))
}),ha.removeChild(K),Ga=ga=Ha=Ia=T=ha=K=null,O)
}Nc.support=bb;
var tc=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,sc=/([A-Z])/g;

e.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(e.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(b){
return b=b.nodeType?e.cache[b[e.expando]]:b[e.expando],!!b&&!f(b)
},data:function(b,n,d,y){
if(e.acceptData(b)){
var x,j,t=e.expando,f="string"==typeof n,g=b.nodeType,m=g?e.cache:b,r=g?b[t]:b[t]&&t;
if(r&&m[r]&&(y||m[r].data)||!(f&&d===c)){
r||(g?b[t]=r=e.deletedIds.pop()||e.guid++:r=t);
m[r]||(m[r]={

},
g||(m[r].toJSON=e.noop));
if("object"==typeof n||"function"==typeof n)y?m[r]=e.extend(m[r],n):m[r].data=e.extend(m[r].data,n);
return x=m[r],y||(x.data||(x.data={

}),x=x.data),d!==c&&(x[e.camelCase(n)]=d),f?(j=x[n],null==j&&(j=x[e.camelCase(n)])):j=x,j
}
}
},removeData:function(b,c,d){
if(e.acceptData(b)){
var y,x,j,t=b.nodeType,g=t?e.cache:b,m=t?b[e.expando]:e.expando;
if(g[m]){
if(c&&(y=d?g[m]:g[m].data)){
e.isArray(c)||(c in y?c=[c]:(c=e.camelCase(c),c in y?c=[c]:c=c.split(" ")));
x=0;
for(j=c.length;
x<j;
x++)delete y[c[x]];

if(!(d?f:e.isEmptyObject)(y))return
}if(d||!(delete g[m].data,!f(g[m])))t?e.cleanData([b],!0):e.support.deleteExpando||g!=g.window?delete g[m]:g[m]=null
}
}
},_data:function(b,c,d){
return e.data(b,c,d,!0)
},acceptData:function(b){
var c=b.nodeName&&e.noData[b.nodeName.toLowerCase()];
return!c||!0!==c&&b.getAttribute("classid")===c
}
});
e.fn.extend({
data:function(b,n){
var s,y,x,j,t,f=this[0],g=0,m=null;
if(b===c){
if(this.length&&(m=e.data(f),1===f.nodeType&&!e._data(f,"parsedAttrs"))){
x=f.attributes;
for(t=x.length;
g<
t;
g++)j=x[g].name,j.indexOf("data-")||(j=e.camelCase(j.substring(5)),d(f,j,m[j]));
e._data(f,"parsedAttrs",!0)
}return m
}return"object"==typeof b?this.each(function(){
e.data(this,b)
}):(s=b.split(".",2),s[1]=s[1]?"."+s[1]:"",y=s[1]+"!",e.access(this,function(n){
if(n===c)return m=this.triggerHandler("getData"+y,[s[0]]),m===c&&f&&(m=e.data(f,b),m=d(f,b,m)),m===c&&s[1]?this.data(s[0]):m;
s[1]=n;
this.each(function(){
var c=e(this);
c.triggerHandler("setData"+y,s);
e.data(this,b,n);
c.triggerHandler("changeData"+
y,s)
})
},null,n,1<arguments.length,null,!1))
},removeData:function(b){
return this.each(function(){
e.removeData(this,b)
})
}
});
e.extend({
queue:function(b,c,d){
var y;
if(b)return c=(c||"fx")+"queue",y=e._data(b,c),d&&(!y||e.isArray(d)?y=e._data(b,c,e.makeArray(d)):y.push(d)),y||[]
},dequeue:function(b,c){
c=c||"fx";
var d=e.queue(b,c),y=d.length,x=d.shift(),j=e._queueHooks(b,c),t=function(){
e.dequeue(b,c)
};
"inprogress"===x&&(x=d.shift(),y--);
x&&("fx"===c&&d.unshift("inprogress"),delete j.stop,x.call(b,t,j));

!y&&j&&j.empty.fire()
},_queueHooks:function(b,c){
var d=c+"queueHooks";
return e._data(b,d)||e._data(b,d,{
empty:e.Callbacks("once memory").add(function(){
e.removeData(b,c+"queue",!0);
e.removeData(b,d,!0)
})
})
}
});
e.fn.extend({
queue:function(b,n){
var d=2;
return"string"!=typeof b&&(n=b,b="fx",d--),arguments.length<d?e.queue(this[0],b):n===c?this:this.each(function(){
var c=e.queue(this,b,n);
e._queueHooks(this,b);
"fx"===b&&"inprogress"!==c[0]&&e.dequeue(this,b)
})
},dequeue:function(b){
return this.each(function(){
e.dequeue(this,
b)
})
},delay:function(b,c){
return b=e.fx?e.fx.speeds[b]||b:b,c=c||"fx",this.queue(c,function(c,n){
var d=setTimeout(c,b);
n.stop=function(){
clearTimeout(d)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,n){
var d,y=1,x=e.Deferred(),j=this,t=this.length,f=function(){
--y||x.resolveWith(j,[j])
};
"string"!=typeof b&&(n=b,b=c);
for(b=b||"fx";
t--;
)(d=e._data(j[t],b+"queueHooks"))&&d.empty&&(y++,d.empty.add(f));
return f(),x.promise(n)
}
});
var ba,Kb,Lb,Mb=/[\t\r\n]/g,Oc=/\r/g,Pc=/^(?:button|input)$/i,
Qc=/^(?:button|input|object|select|textarea)$/i,Rc=/^a(?:rea|)$/i,Nb=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Ob=e.support.getSetAttribute;
e.fn.extend({
attr:function(b,c){
return e.access(this,e.attr,b,c,1<arguments.length)
},removeAttr:function(b){
return this.each(function(){
e.removeAttr(this,b)
})
},prop:function(b,c){
return e.access(this,e.prop,b,c,1<arguments.length)
},removeProp:function(b){
return b=e.propFix[b]||
b,this.each(function(){
try{
this[b]=c,delete this[b]
}catch(n){

}
})
},addClass:function(b){
var c,d,y,x,j,t,f;
if(e.isFunction(b))return this.each(function(c){
e(this).addClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b){
c=b.split(fa);
d=0;
for(y=this.length;
d<y;
d++)if(x=this[d],1===x.nodeType)if(!x.className&&1===c.length)x.className=b;
else{
j=" "+x.className+" ";
t=0;
for(f=c.length;
t<f;
t++)0>j.indexOf(" "+c[t]+" ")&&(j+=c[t]+" ");
x.className=e.trim(j)
}
}return this
},removeClass:function(b){
var n,
d,y,x,j,t,f;
if(e.isFunction(b))return this.each(function(c){
e(this).removeClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b||b===c){
n=(b||"").split(fa);
t=0;
for(f=this.length;
t<f;
t++)if(y=this[t],1===y.nodeType&&y.className){
d=(" "+y.className+" ").replace(Mb," ");
x=0;
for(j=n.length;
x<j;
x++)for(;
0<=d.indexOf(" "+n[x]+" ");
)d=d.replace(" "+n[x]+" "," ");
y.className=b?e.trim(d):""
}
}return this
},toggleClass:function(b,c){
var d=typeof b,y="boolean"==typeof c;
return e.isFunction(b)?this.each(function(d){
e(this).toggleClass(b.call(this,
d,this.className,c),c)
}):this.each(function(){
if("string"===d)for(var x,j=0,t=e(this),f=c,g=b.split(fa);
x=g[j++];
)f=y?f:!t.hasClass(x),t[f?"addClass":"removeClass"](x);
else if("undefined"===d||"boolean"===d)this.className&&e._data(this,"__className__",this.className),this.className=this.className||!1===b?"":e._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var c=0,d=this.length;
c<d;
c++)if(1===this[c].nodeType&&0<=(" "+this[c].className+" ").replace(Mb," ").indexOf(b))return!0;

return!1
},val:function(b){
var n,d,y,x=this[0];
if(arguments.length)return y=e.isFunction(b),this.each(function(d){
var s,x=e(this);
if(1===this.nodeType&&(y?s=b.call(this,d,x.val()):s=b,null==s?s="":"number"==typeof s?s+="":e.isArray(s)&&(s=e.map(s,function(b){
return null==b?"":b+""
})),n=e.valHooks[this.type]||e.valHooks[this.nodeName.toLowerCase()],!n||!("set"in n)||n.set(this,s,"value")===c))this.value=s
});
if(x)return n=e.valHooks[x.type]||e.valHooks[x.nodeName.toLowerCase()],n&&"get"in n&&(d=n.get(x,
"value"))!==c?d:(d=x.value,"string"==typeof d?d.replace(Oc,""):null==d?"":d)
}
});
e.extend({
valHooks:{
option:{
get:function(b){
var c=b.attributes.value;
return!c||c.specified?b.value:b.text
}
},select:{
get:function(b){
var c,d,y=b.selectedIndex,x=[],j=b.options,t="select-one"===b.type;
if(0>y)return null;
b=t?y:0;
for(d=t?y+1:j.length;
b<d;
b++)if(c=j[b],c.selected&&(e.support.optDisabled?!c.disabled:null===c.getAttribute("disabled"))&&(!c.parentNode.disabled||!e.nodeName(c.parentNode,"optgroup"))){
c=e(c).val();

if(t)return c;
x.push(c)
}return t&&!x.length&&j.length?e(j[y]).val():x
},set:function(b,c){
var d=e.makeArray(c);
return e(b).find("option").each(function(){
this.selected=0<=e.inArray(e(this).val(),d)
}),d.length||(b.selectedIndex=-1),d
}
}
},attrFn:{

},attr:function(b,d,s,y){
var x,j,t=b.nodeType;
if(b&&!(3===t||8===t||2===t)){
if(y&&e.isFunction(e.fn[d]))return e(b)[d](s);
if("undefined"==typeof b.getAttribute)return e.prop(b,d,s);
(y=1!==t||!e.isXMLDoc(b))&&(d=d.toLowerCase(),j=e.attrHooks[d]||(Nb.test(d)?Kb:
ba));
if(s!==c){
if(null===s){
e.removeAttr(b,d);
return
}return j&&"set"in j&&y&&(x=j.set(b,s,d))!==c?x:(b.setAttribute(d,s+""),s)
}return j&&"get"in j&&y&&null!==(x=j.get(b,d))?x:(x=b.getAttribute(d),null===x?c:x)
}
},removeAttr:function(b,c){
var d,y,x,j,t=0;
if(c&&1===b.nodeType)for(y=c.split(fa);
t<y.length;
t++)(x=y[t])&&(d=e.propFix[x]||x,j=Nb.test(x),j||e.attr(b,x,""),b.removeAttribute(Ob?x:d),j&&d in b&&(b[d]=!1))
},attrHooks:{
type:{
set:function(b,c){
if(Pc.test(b.nodeName)&&b.parentNode)e.error("type property can't be changed");

else if(!e.support.radioValue&&"radio"===c&&e.nodeName(b,"input")){
var d=b.value;
return b.setAttribute("type",c),d&&(b.value=d),c
}
}
},value:{
get:function(b,c){
return ba&&e.nodeName(b,"button")?ba.get(b,c):c in b?b.value:null
},set:function(b,c,d){
if(ba&&e.nodeName(b,"button"))return ba.set(b,c,d);
b.value=c
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",
usemap:"useMap",frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,d,s){
var y,j,f,t=b.nodeType;
if(b&&!(3===t||8===t||2===t))return f=1!==t||!e.isXMLDoc(b),f&&(d=e.propFix[d]||d,j=e.propHooks[d]),s!==c?j&&"set"in j&&(y=j.set(b,s,d))!==c?y:b[d]=s:j&&"get"in j&&null!==(y=j.get(b,d))?y:b[d]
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
var s,y=e.prop(b,d);
return!0===y||"boolean"!=typeof y&&(s=b.getAttributeNode(d))&&!1!==s.nodeValue?d.toLowerCase():c
},set:function(b,c,d){
var y;
return!1===c?e.removeAttr(b,d):(y=e.propFix[d]||d,y in b&&(b[y]=!0),b.setAttribute(d,d.toLowerCase())),d
}
};
Ob||(Lb={
name:!0,id:!0,coords:!0
},ba=e.valHooks.button={
get:function(b,d){
var e;
return e=b.getAttributeNode(d),e&&(Lb[d]?""!==e.value:e.specified)?e.value:c
},set:function(b,c,d){
var e=b.getAttributeNode(d);
return e||(e=C.createAttribute(d),b.setAttributeNode(e)),
e.value=c+""
}
},e.each(["width","height"],function(b,c){
e.attrHooks[c]=e.extend(e.attrHooks[c],{
set:function(b,u){
if(""===u)return b.setAttribute(c,"auto"),u
}
})
}),e.attrHooks.contenteditable={
get:ba.get,set:function(b,c,d){
""===c&&(c="false");
ba.set(b,c,d)
}
});
e.support.hrefNormalized||e.each(["href","src","width","height"],function(b,d){
e.attrHooks[d]=e.extend(e.attrHooks[d],{
get:function(b){
b=b.getAttribute(d,2);
return null===b?c:b
}
})
});
e.support.style||(e.attrHooks.style={
get:function(b){
return b.style.cssText.toLowerCase()||
c
},set:function(b,c){
return b.style.cssText=c+""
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
set:function(b,c){
if(e.isArray(c))return b.checked=0<=e.inArray(e(b).val(),c)
}
})
});
var db=/^(?:textarea|input|select)$/i,Pb=/^([^\.]*|)(?:\.(.+)|)$/,Sc=/(?:^|\s)hover(\.\S+|)\b/,Tc=/^key/,Uc=/^(?:mouse|contextmenu)|click/,Qb=/^(?:focusinfocus|focusoutblur)$/,Rb=function(b){
return e.event.special.hover?b:b.replace(Sc,"mouseenter$1 mouseleave$1")
};
e.event={
add:function(b,d,s,y,j){
var f,t,g,m,r,l,q,z,p;
if(!(3===b.nodeType||8===b.nodeType||!d||!s||!(f=e._data(b)))){
s.handler&&(q=s,s=q.handler,j=q.selector);

s.guid||(s.guid=e.guid++);
(g=f.events)||(f.events=g={

});
(t=f.handle)||(f.handle=t=function(b){
return"undefined"!=typeof e&&(!b||e.event.triggered!==b.type)?e.event.dispatch.apply(t.elem,arguments):c
},t.elem=b);
d=e.trim(Rb(d)).split(" ");
for(f=0;
f<d.length;
f++){
m=Pb.exec(d[f])||[];
r=m[1];
l=(m[2]||"").split(".").sort();
p=e.event.special[r]||{

};
r=(j?p.delegateType:p.bindType)||r;
p=e.event.special[r]||{

};
m=e.extend({
type:r,origType:m[1],data:y,handler:s,guid:s.guid,selector:j,needsContext:j&&e.expr.match.needsContext.test(j),
namespace:l.join(".")
},q);
z=g[r];
if(!z&&(z=g[r]=[],z.delegateCount=0,!p.setup||!1===p.setup.call(b,y,l,t)))b.addEventListener?b.addEventListener(r,t,!1):b.attachEvent&&b.attachEvent("on"+r,t);
p.add&&(p.add.call(b,m),m.handler.guid||(m.handler.guid=s.guid));
j?z.splice(z.delegateCount++,0,m):z.push(m);
e.event.global[r]=!0
}b=null
}
},global:{

},remove:function(b,c,d,y,j){
var f,t,g,m,r,l,q,z,p,D,v=e.hasData(b)&&e._data(b);
if(v&&(q=v.events)){
c=e.trim(Rb(c||"")).split(" ");
for(f=0;
f<c.length;
f++)if(t=Pb.exec(c[f])||
[],g=m=t[1],t=t[2],g){
z=e.event.special[g]||{

};
g=(y?z.delegateType:z.bindType)||g;
p=q[g]||[];
r=p.length;
t=t?RegExp("(^|\\.)"+t.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(l=0;
l<p.length;
l++)D=p[l],(j||m===D.origType)&&(!d||d.guid===D.guid)&&(!t||t.test(D.namespace))&&(!y||y===D.selector||"**"===y&&D.selector)&&(p.splice(l--,1),D.selector&&p.delegateCount--,z.remove&&z.remove.call(b,D));
0===p.length&&r!==p.length&&((!z.teardown||!1===z.teardown.call(b,t,v.handle))&&e.removeEvent(b,
g,v.handle),delete q[g])
}else for(g in q)e.event.remove(b,g+c[f],d,y,!0);
e.isEmptyObject(q)&&(delete v.handle,e.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(u,d,s,y){
if(!s||3!==s.nodeType&&8!==s.nodeType){
var j,f,t,g,m,r,l,q=u.type||u;
g=[];
if(!Qb.test(q+e.event.triggered)&&(0<=q.indexOf("!")&&(q=q.slice(0,-1),j=!0),0<=q.indexOf(".")&&(g=q.split("."),q=g.shift(),g.sort()),s&&!e.event.customEvent[q]||e.event.global[q]))if(u="object"==typeof u?u[e.expando]?
u:new e.Event(q,u):new e.Event(q),u.type=q,u.isTrigger=!0,u.exclusive=j,u.namespace=g.join("."),u.namespace_re=u.namespace?RegExp("(^|\\.)"+g.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,g=0>q.indexOf(":")?"on"+q:"",s){
if(u.result=c,u.target||(u.target=s),d=null!=d?e.makeArray(d):[],d.unshift(u),m=e.event.special[q]||{

},!(m.trigger&&!1===m.trigger.apply(s,d))){
l=[[s,m.bindType||q]];
if(!y&&!m.noBubble&&!e.isWindow(s)){
f=m.delegateType||q;
j=Qb.test(f+q)?s:s.parentNode;
for(t=s;
j;
j=j.parentNode)l.push([j,f]),
t=j;
t===(s.ownerDocument||C)&&l.push([t.defaultView||t.parentWindow||b,f])
}for(f=0;
f<l.length&&!u.isPropagationStopped();
f++)j=l[f][0],u.type=l[f][1],(r=(e._data(j,"events")||{

})[u.type]&&e._data(j,"handle"))&&r.apply(j,d),(r=g&&j[g])&&e.acceptData(j)&&r.apply&&!1===r.apply(j,d)&&u.preventDefault();
return u.type=q,!y&&!u.isDefaultPrevented()&&(!m._default||!1===m._default.apply(s.ownerDocument,d))&&("click"!==q||!e.nodeName(s,"a"))&&e.acceptData(s)&&g&&s[q]&&("focus"!==q&&"blur"!==q||0!==u.target.offsetWidth)&&
!e.isWindow(s)&&(t=s[g],t&&(s[g]=null),e.event.triggered=q,s[q](),e.event.triggered=c,t&&(s[g]=t)),u.result
}
}else for(f in s=e.cache,s)s[f].events&&s[f].events[q]&&e.event.trigger(u,d,s[f].handle.elem,!0)
}
},dispatch:function(u){
u=e.event.fix(u||b.event);
var d,s,y,j,f,t,g=(e._data(this,"events")||{

})[u.type]||[],m=g.delegateCount,r=aa.call(arguments),l=!u.exclusive&&!u.namespace,q=e.event.special[u.type]||{

},z=[];
r[0]=u;
u.delegateTarget=this;
if(!(q.preDispatch&&!1===q.preDispatch.call(this,u))){
if(m&&
(!u.button||"click"!==u.type))for(s=u.target;
s!=this;
s=s.parentNode||this)if(!0!==s.disabled||"click"!==u.type){
j={

};
f=[];
for(d=0;
d<m;
d++)y=g[d],t=y.selector,j[t]===c&&(j[t]=y.needsContext?0<=e(t,this).index(s):e.find(t,this,null,[s]).length),j[t]&&f.push(y);
f.length&&z.push({
elem:s,matches:f
})
}g.length>m&&z.push({
elem:this,matches:g.slice(m)
});
for(d=0;
d<z.length&&!u.isPropagationStopped();
d++){
j=z[d];
u.currentTarget=j.elem;
for(s=0;
s<j.matches.length&&!u.isImmediatePropagationStopped();
s++)if(y=j.matches[s],
l||!u.namespace&&!y.namespace||u.namespace_re&&u.namespace_re.test(y.namespace))u.data=y.data,u.handleObj=y,y=((e.event.special[y.origType]||{

}).handle||y.handler).apply(j.elem,r),y!==c&&(u.result=y,!1===y&&(u.preventDefault(),u.stopPropagation()))
}return q.postDispatch&&q.postDispatch.call(this,u),u.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,c){
return null==b.which&&(b.which=null!=c.charCode?c.charCode:c.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,d){
var e,y,j,f=d.button,t=d.fromElement;
return null==b.pageX&&null!=d.clientX&&(e=b.target.ownerDocument||C,y=e.documentElement,j=e.body,b.pageX=d.clientX+(y&&y.scrollLeft||j&&j.scrollLeft||0)-(y&&y.clientLeft||
j&&j.clientLeft||0),b.pageY=d.clientY+(y&&y.scrollTop||j&&j.scrollTop||0)-(y&&y.clientTop||j&&j.clientTop||0)),!b.relatedTarget&&t&&(b.relatedTarget=t===b.target?d.toElement:t),!b.which&&f!==c&&(b.which=f&1?1:f&2?3:f&4?2:0),b
}
},fix:function(b){
if(b[e.expando])return b;
var c,d,j=b,f=e.event.fixHooks[b.type]||{

},g=f.props?this.props.concat(f.props):this.props;
b=e.Event(j);
for(c=g.length;
c;
)d=g[--c],b[d]=j[d];
return b.target||(b.target=j.srcElement||C),3===b.target.nodeType&&(b.target=b.target.parentNode),
b.metaKey=!!b.metaKey,f.filter?f.filter(b,j):b
},special:{
load:{
noBubble:!0
},focus:{
delegateType:"focusin"
},blur:{
delegateType:"focusout"
},beforeunload:{
setup:function(b,c,d){
e.isWindow(this)&&(this.onbeforeunload=d)
},teardown:function(b,c){
this.onbeforeunload===c&&(this.onbeforeunload=null)
}
}
},simulate:function(b,c,d,j){
b=e.extend(new e.Event,d,{
type:b,isSimulated:!0,originalEvent:{

}
});
j?e.event.trigger(b,null,c):e.event.dispatch.call(c,b);
b.isDefaultPrevented()&&d.preventDefault()
}
};
e.event.handle=
e.event.dispatch;
e.removeEvent=C.removeEventListener?function(b,c,d){
b.removeEventListener&&b.removeEventListener(c,d,!1)
}:function(b,c,d){
c="on"+c;
b.detachEvent&&("undefined"==typeof b[c]&&(b[c]=null),b.detachEvent(c,d))
};
e.Event=function(b,c){
if(this instanceof e.Event)b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?l:g):this.type=b,c&&e.extend(this,c),this.timeStamp=b&&b.timeStamp||e.now(),
this[e.expando]=!0;
else return new e.Event(b,c)
};
e.Event.prototype={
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
},isDefaultPrevented:g,isPropagationStopped:g,isImmediatePropagationStopped:g
};

e.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(b,c){
e.event.special[b]={
delegateType:c,bindType:c,handle:function(b){
var u,d=b.relatedTarget,j=b.handleObj;
if(!d||d!==this&&!e.contains(this,d))b.type=j.origType,u=j.handler.apply(this,arguments),b.type=c;
return u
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
if(db.test(this.nodeName)){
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
db.test(b.nodeName)&&!e._data(b,"_change_attached")&&(e.event.add(b,"change._change",function(b){
this.parentNode&&!b.isSimulated&&!b.isTrigger&&
e.event.simulate("change",this.parentNode,b,!0)
}),e._data(b,"_change_attached",!0))
})
},handle:function(b){
var c=b.target;
if(this!==c||b.isSimulated||b.isTrigger||"radio"!==c.type&&"checkbox"!==c.type)return b.handleObj.handler.apply(this,arguments)
},teardown:function(){
return e.event.remove(this,"._change"),!db.test(this.nodeName)
}
});
e.support.focusinBubbles||e.each({
focus:"focusin",blur:"focusout"
},function(b,c){
var d=0,j=function(b){
e.event.simulate(c,b.target,e.event.fix(b),!0)
};
e.event.special[c]=
{
setup:function(){
0===d++&&C.addEventListener(b,j,!0)
},teardown:function(){
0===--d&&C.removeEventListener(b,j,!0)
}
}
});
e.fn.extend({
on:function(b,d,s,j,f){
var m,t;
if("object"==typeof b){
"string"!=typeof d&&(s=s||d,d=c);
for(t in b)this.on(t,d,s,b[t],f);
return this
}null==s&&null==j?(j=d,s=d=c):null==j&&("string"==typeof d?(j=s,s=c):(j=s,s=d,d=c));
if(!1===j)j=g;
else if(!j)return this;
return 1===f&&(m=j,j=function(b){
return e().off(b),m.apply(this,arguments)
},j.guid=m.guid||(m.guid=e.guid++)),this.each(function(){
e.event.add(this,
b,j,s,d)
})
},one:function(b,c,d,e){
return this.on(b,c,d,e,1)
},off:function(b,d,s){
var j,f;
if(b&&b.preventDefault&&b.handleObj)return j=b.handleObj,e(b.delegateTarget).off(j.namespace?j.origType+"."+j.namespace:j.origType,j.selector,j.handler),this;
if("object"==typeof b){
for(f in b)this.off(f,d,b[f]);
return this
}if(!1===d||"function"==typeof d)s=d,d=c;
return!1===s&&(s=g),this.each(function(){
e.event.remove(this,b,s,d)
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
b.guid||e.guid++,j=0,f=function(d){
var s=(e._data(this,"lastToggle"+b.guid)||0)%j;
return e._data(this,"lastToggle"+b.guid,s+1),d.preventDefault(),c[s].apply(this,arguments)||!1
};
for(f.guid=d;
j<c.length;
)c[j++].guid=d;
return this.click(f)
},hover:function(b,c){
return this.mouseenter(b).mouseleave(c||b)
}
});
e.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),
function(b,c){
e.fn[c]=function(b,d){
return null==d&&(d=b,b=null),0<arguments.length?this.on(c,null,b,d):this.trigger(c)
};
Tc.test(c)&&(e.event.fixHooks[c]=e.event.keyHooks);
Uc.test(c)&&(e.event.fixHooks[c]=e.event.mouseHooks)
});
var Vc=b,G=function(b,c,d,e){
d=d||[];
c=c||X;
var j,f,t,g,m=c.nodeType;
if(!b||"string"!=typeof b)return d;
if(1!==m&&9!==m)return[];
t=Ka(c);
if(!t&&!e&&(j=Wc.exec(b)))if(g=j[1])if(9===m){
f=c.getElementById(g);
if(!f||!f.parentNode)return d;
if(f.id===g)return d.push(f),d
}else{
if(c.ownerDocument&&
(f=c.ownerDocument.getElementById(g))&&Sb(c,f)&&f.id===g)return d.push(f),d
}else{
if(j[2])return oa.apply(d,pa.call(c.getElementsByTagName(b),0)),d;
if((g=j[3])&&Tb&&c.getElementsByClassName)return oa.apply(d,pa.call(c.getElementsByClassName(g),0)),d
}return eb(b.replace(La,"$1"),c,d,e,t)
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
return Y(function(c){
return c=
+c,Y(function(d,e){
for(var j,f=b([],d.length,c),t=f.length;
t--;
)d[j=f[t]]&&(d[j]=!(e[j]=d[j]))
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
var d,e,j,f,t,g,m;
if(t=Vb[I][b])return c?0:t.slice(0);
t=b;
g=[];
for(m=L.preFilter;
t;
){
if(!d||(e=Xc.exec(t)))e&&(t=t.slice(e[0].length)),g.push(j=[]);
d=!1;
if(e=Yc.exec(t))j.push(d=new Wb(e.shift())),t=t.slice(d.length),d.type=e[0].replace(La," ");
for(f in L.filter)(e=Na[f].exec(t))&&
(!m[f]||(e=m[f](e,X,!0)))&&(j.push(d=new Wb(e.shift())),t=t.slice(d.length),d.type=f,d.matches=e);
if(!d)break
}return c?t.length:t?G.error(b):Vb(b,g).slice(0)
},gb=function(b,c,d){
var e=c.dir,j=d&&"parentNode"===c.dir,f=Zc++;
return c.first?function(c,d,n){
for(;
c=c[e];
)if(j||1===c.nodeType)return b(c,d,n)
}:function(c,d,n){
if(n)for(;
c=c[e];
){
if((j||1===c.nodeType)&&b(c,d,n))return c
}else for(var s,g=wa+" "+f+" ",m=g+fb;
c=c[e];
)if(j||1===c.nodeType){
if((s=c[I])===m)return c.sizset;
if("string"==typeof s&&
0===s.indexOf(g)){
if(c.sizset)return c
}else{
c[I]=m;
if(b(c,d,n))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},hb=function(b){
return 1<b.length?function(c,d,e){
for(var j=b.length;
j--;
)if(!b[j](c,d,e))return!1;
return!0
}:b[0]
},Pa=function(b,c,d,e,j){
for(var f,t=[],g=0,m=b.length,r=null!=c;
g<m;
g++)if(f=b[g])if(!d||d(f,e,j))t.push(f),r&&c.push(g);
return t
},ib=function(b,c,d,e,j,f){
return e&&!e[I]&&(e=ib(e)),j&&!j[I]&&(j=ib(j,f)),Y(function(f,g,m,B){
if(!f||!j){
var r,l,q=[],z=[],p=g.length;
if(!(l=f)){
l=c||"*";
var D=
m.nodeType?[m]:m,v=[];
r=0;
for(var A=D.length;
r<A;
r++)G(l,D[r],v,f);
l=v
}D=b&&(f||!c)?Pa(l,q,b,m,B):l;
v=d?j||(f?b:p||e)?[]:g:D;
d&&d(D,v,m,B);
if(e){
l=Pa(v,z);
e(l,[],m,B);
for(m=l.length;
m--;
)if(r=l[m])v[z[m]]=!(D[z[m]]=r)
}if(f)for(m=b&&v.length;
m--;
){
if(r=v[m])f[q[m]]=!(g[q[m]]=r)
}else v=Pa(v===g?v.splice(p,v.length):v),j?j(null,g,v,B):oa.apply(g,v)
}
})
},jb=function(b){
var c,d,e,j=b.length,f=L.relative[b[0].type];
d=f||L.relative[" "];
for(var g=f?1:0,m=gb(function(b){
return b===c
},d,!0),r=gb(function(b){
return-1<
Xb.call(c,b)
},d,!0),l=[function(b,d,u){
return!f&&(u||d!==Qa)||((c=d).nodeType?m(b,d,u):r(b,d,u))
}];
g<j;
g++)if(d=L.relative[b[g].type])l=[gb(hb(l),d)];
else{
d=L.filter[b[g].type].apply(null,b[g].matches);
if(d[I]){
for(e=++g;
e<j&&!L.relative[b[e].type];
e++);
return ib(1<g&&hb(l),1<g&&b.slice(0,g-1).join("").replace(La,"$1"),d,g<e&&jb(b.slice(g,e)),e<j&&jb(b=b.slice(e)),e<j&&b.join(""))
}l.push(d)
}return hb(l)
},eb=function(b,c,d,e,j){
var f,g,m,r,l=Oa(b);
if(!e&&1===l.length){
g=l[0]=l[0].slice(0);
if(2<g.length&&
"ID"===(m=g[0]).type&&9===c.nodeType&&!j&&L.relative[g[1].type]){
c=L.find.ID(m.matches[0].replace(ja,""),c,j)[0];
if(!c)return d;
b=b.slice(g.shift().length)
}for(f=Na.POS.test(b)?-1:g.length-1;
0<=f;
f--){
m=g[f];
if(L.relative[r=m.type])break;
if(r=L.find[r])if(e=r(m.matches[0].replace(ja,""),kb.test(g[0].type)&&c.parentNode||c,j)){
g.splice(f,1);
b=e.length&&g.join("");
if(!b)return oa.apply(d,pa.call(e,0)),d;
break
}
}
}return lb(b,l)(e,c,j,d,kb.test(b)),d
},Yb=function(){

},fb,mb,L,Ra,Ka,Sb,lb,nb,xa,Qa,Zb=!0,
I=("sizcache"+Math.random()).replace(".",""),Wb=String,X=Vc.document,W=X.documentElement,wa=0,Zc=0,$c=[].pop,oa=[].push,pa=[].slice,Xb=[].indexOf||function(b){
for(var c=0,d=this.length;
c<d;
c++)if(this[c]===b)return c;
return-1
},Y=function(b,c){
return b[I]=null==c||c,b
},ob=function(){
var b={

},c=[];
return Y(function(d,e){
return c.push(d)>L.cacheLength&&delete b[c.shift()],b[d]=e
},b)
},$b=ob(),Vb=ob(),ac=ob(),bc="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",pb=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+bc+")|[^:]|\\\\.)*|.*))\\)|)",La=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Xc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,Yc=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,ad=RegExp(pb),Wc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,kb=/[\x20\t\r\n\f]*[+~]/,bd=/h\d/i,cd=/input|select|textarea|button/i,ja=/\\(?!\\)/g,
Na={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+bc),PSEUDO:RegExp("^"+pb),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
"i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)","i")
},ca=function(b){
var c=X.createElement("div");
try{
return b(c)
}catch(d){
return!1
}finally{

}
},dd=ca(function(b){
return b.appendChild(X.createComment("")),!b.getElementsByTagName("*").length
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
b.id=I+0;
b.innerHTML="<a name='"+I+"'></a><div name='"+I+"'></div>";
W.insertBefore(b,W.firstChild);
var c=X.getElementsByName&&
X.getElementsByName(I).length===2+X.getElementsByName(I+0).length;
return mb=!X.getElementById(I),W.removeChild(b),c
});
try{
pa.call(W.childNodes,0)[0].nodeType
}catch(Qd){
pa=function(b){
for(var c,d=[];
c=this[b];
b++)d.push(c);
return d
}
}G.matches=function(b,c){
return G(b,null,null,c)
};
G.matchesSelector=function(b,c){
return 0<G(c,null,null,[b]).length
};
Ra=G.getText=function(b){
var c,d="",e=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)d+=Ra(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[e];
e++)d+=Ra(c);
return d
};
Ka=G.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Sb=G.contains=W.contains?function(b,c){
var d=9===b.nodeType?b.documentElement:b,e=c&&c.parentNode;
return b===e||!(!e||!(1===e.nodeType&&d.contains&&d.contains(e)))
}:W.compareDocumentPosition?function(b,c){
return c&&!!(b.compareDocumentPosition(c)&16)
}:function(b,c){
for(;
c=c.parentNode;
)if(c===b)return!0;

return!1
};
G.attr=function(b,c){
var d,e=Ka(b);
return e||(c=c.toLowerCase()),(d=L.attrHandle[c])?d(b):e||fd?b.getAttribute(c):(d=b.getAttributeNode(c),d?"boolean"==typeof b[c]?b[c]?c:null:d.specified?d.value:null:null)
};
L=G.selectors={
cacheLength:50,createPseudo:Y,match:Na,attrHandle:ed?{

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
for(var e,j=[],f=0;
e=d[f];
f++)1===e.nodeType&&j.push(e);
return j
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
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||G.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&G.error(b[0]),b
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
var c=$b[I][b];
return c||(c=$b(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
return c.test(b.className||"undefined"!==typeof b.getAttribute&&b.getAttribute("class")||"")
}
},ATTR:function(b,c,d){
return function(e){
e=G.attr(e,b);
return null==e?"!="===c:c?(e+="","="===
c?e===d:"!="===c?e!==d:"^="===c?d&&0===e.indexOf(d):"*="===c?d&&-1<e.indexOf(d):"$="===c?d&&e.substr(e.length-d.length)===d:"~="===c?-1<(" "+e+" ").indexOf(d):"|="===c?e===d||e.substr(0,d.length+1)===d+"-":!1):!0
}
},CHILD:function(b,c,d,e){
return"nth"===b?function(b){
var c,u;
c=b.parentNode;
if(1===d&&0===e)return!0;
if(c){
u=0;
for(c=c.firstChild;
c&&!(1===c.nodeType&&(u++,b===c));
c=c.nextSibling);

}return u-=e,u===d||0===u%d&&0<=u/d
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
var d,e=L.pseudos[b]||L.setFilters[b.toLowerCase()]||G.error("unsupported pseudo: "+b);
return e[I]?e(c):1<e.length?(d=[b,b,"",c],L.setFilters.hasOwnProperty(b.toLowerCase())?Y(function(b,d){
for(var u,j=e(b,c),f=j.length;
f--;
)u=Xb.call(b,j[f]),b[u]=!(d[u]=j[f])
}):function(b){
return e(b,0,d)
}):e
}
},pseudos:{
not:Y(function(b){
var c=[],d=[],e=lb(b.replace(La,"$1"));

return e[I]?Y(function(b,c,d,u){
u=e(b,null,u,[]);
for(var j=b.length;
j--;
)if(d=u[j])b[j]=!(c[j]=d)
}):function(b,u,j){
return c[0]=b,e(c,null,j,d),!d.pop()
}
}),has:Y(function(b){
return function(c){
return 0<G(b,c).length
}
}),contains:Y(function(b){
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
nb=W.compareDocumentPosition?function(b,c){
return b===c?(xa=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return xa=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var d,e,j=[],f=[];
d=b.parentNode;
e=c.parentNode;
var g=d;
if(d===e)return Ma(b,c);
if(!d)return-1;
if(!e)return 1;
for(;
g;
)j.unshift(g),g=g.parentNode;
for(g=e;
g;
)f.unshift(g),g=g.parentNode;
d=j.length;
e=f.length;
for(g=0;
g<d&&g<e;
g++)if(j[g]!==f[g])return Ma(j[g],f[g]);
return g===d?Ma(b,f[g],-1):Ma(j[g],c,1)
};
[0,0].sort(nb);
Zb=!xa;
G.uniqueSort=function(b){
var c,d=1;
xa=Zb;
b.sort(nb);
if(xa)for(;
c=b[d];
d++)c===b[d-1]&&b.splice(d--,1);

return b
};
G.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
lb=G.compile=function(b,c){
var d,e=[],j=[],f=ac[I][b];
if(!f){
c||(c=Oa(b));
for(d=c.length;
d--;
)f=jb(c[d]),f[I]?e.push(f):j.push(f);
var g=0<e.length,m=0<j.length,r=function(b,c,d,u,f){
var n,s,l=[],q=0,B="0",z=b&&[],p=null!=f,v=Qa,D=b||m&&L.find.TAG("*",f&&c.parentNode||c),A=wa+=null==v?1:Math.E;
for(p&&(Qa=c!==X&&c,fb=r.el);
null!=(f=D[B]);
B++){
if(m&&f){
for(n=0;
s=j[n];
n++)if(s(f,c,d)){
u.push(f);
break
}p&&(wa=A,fb=
++r.el)
}g&&((f=!s&&f)&&q--,b&&z.push(f))
}q+=B;
if(g&&B!==q){
for(n=0;
s=e[n];
n++)s(z,l,c,d);
if(b){
if(0<q)for(;
B--;
)!z[B]&&!l[B]&&(l[B]=$c.call(u));
l=Pa(l)
}oa.apply(u,l);
p&&!b&&0<l.length&&1<q+e.length&&G.uniqueSort(u)
}return p&&(wa=A,Qa=v),z
};
d=(r.el=0,g?Y(r):r);
f=ac(b,d)
}return f
};
if(X.querySelectorAll){
var cc,hd=eb,id=/'|\\/g,jd=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,Z=[":focus"],Sa=[":active",":focus"],Ta=W.matchesSelector||W.mozMatchesSelector||W.webkitMatchesSelector||W.oMatchesSelector||
W.msMatchesSelector;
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
eb=function(b,c,d,e,j){
if(!e&&!j&&(!Z||!Z.test(b))){
var f,g,m=!0,r=I;
g=c;
f=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
f=Oa(b);
(m=c.getAttribute("id"))?r=m.replace(id,"\\$&"):c.setAttribute("id",r);
r="[id='"+r+"'] ";
for(g=f.length;
g--;
)f[g]=r+f[g].join("");
g=kb.test(b)&&c.parentNode||c;
f=f.join(",")
}if(f)try{
return oa.apply(d,pa.call(g.querySelectorAll(f),0)),d
}catch(l){

}finally{
m||c.removeAttribute("id")
}
}return hd(b,c,d,e,j)
};
Ta&&
(ca(function(b){
cc=Ta.call(b,"div");
try{
Ta.call(b,"[test!='']:sizzle"),Sa.push("!=",pb)
}catch(c){

}
}),Sa=RegExp(Sa.join("|")),G.matchesSelector=function(b,c){
c=c.replace(jd,"='$1']");
if(!Ka(b)&&!Sa.test(c)&&(!Z||!Z.test(c)))try{
var d=Ta.call(b,c);
if(d||cc||b.document&&11!==b.document.nodeType)return d
}catch(e){

}return 0<G(c,null,null,[b]).length
})
}L.pseudos.nth=L.pseudos.eq;
L.filters=Yb.prototype=L.pseudos;
L.setFilters=new Yb;
G.attr=e.attr;
e.find=G;
e.expr=G.selectors;
e.expr[":"]=e.expr.pseudos;
e.unique=
G.uniqueSort;
e.text=G.getText;
e.isXMLDoc=G.isXML;
e.contains=G.contains;
var kd=/Until$/,ld=/^(?:parents|prev(?:Until|All))/,uc=/^.[^:#\[\.,]*$/,dc=e.expr.match.needsContext,md={
children:!0,contents:!0,next:!0,prev:!0
};
e.fn.extend({
find:function(b){
var c,d,j,f,g,m,r=this;
if("string"!=typeof b)return e(b).filter(function(){
c=0;
for(d=r.length;
c<d;
c++)if(e.contains(r[c],this))return!0
});
m=this.pushStack("","find",b);
c=0;
for(d=this.length;
c<d;
c++)if(j=m.length,e.find(b,this[c],m),0<c)for(f=j;
f<m.length;
f++)for(g=
0;
g<j;
g++)if(m[g]===m[f]){
m.splice(f--,1);
break
}return m
},has:function(b){
var c,d=e(b,this),j=d.length;
return this.filter(function(){
for(c=0;
c<j;
c++)if(e.contains(this,d[c]))return!0
})
},not:function(b){
return this.pushStack(q(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(q(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?dc.test(b)?0<=e(b,this.context).index(this[0]):0<e.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,j=0,f=this.length,
g=[],m=dc.test(b)||"string"!=typeof b?e(b,c||this.context):0;
j<f;
j++)for(d=this[j];
d&&d.ownerDocument&&d!==c&&11!==d.nodeType;
){
if(m?-1<m.index(d):e.find.matchesSelector(d,b)){
g.push(d);
break
}d=d.parentNode
}return g=1<g.length?e.unique(g):g,this.pushStack(g,"closest",b)
},index:function(b){
return b?"string"==typeof b?e.inArray(this[0],e(b)):e.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var d="string"==typeof b?e(b,c):e.makeArray(b&&b.nodeType?
[b]:b),j=e.merge(this.get(),d);
return this.pushStack(p(d[0])||p(j[0])?j:e.unique(j))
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
return A(b,"nextSibling")
},prev:function(b){
return A(b,"previousSibling")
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
e.fn[b]=function(d,j){
var f=e.map(this,c,d);
return kd.test(b)||
(j=d),j&&"string"==typeof j&&(f=e.filter(j,f)),f=1<this.length&&!md[b]?e.unique(f):f,1<this.length&&ld.test(b)&&(f=f.reverse()),this.pushStack(f,b,aa.call(arguments).join(","))
}
});
e.extend({
filter:function(b,c,d){
return d&&(b=":not("+b+")"),1===c.length?e.find.matchesSelector(c[0],b)?[c[0]]:[]:e.find.matches(b,c)
},dir:function(b,d,j){
var f=[];
for(b=b[d];
b&&9!==b.nodeType&&(j===c||1!==b.nodeType||!e(b).is(j));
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
}>\s*$/g,V={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},hc=z(C),sb=hc.appendChild(C.createElement("div"));
V.optgroup=
V.option;
V.tbody=V.tfoot=V.colgroup=V.caption=V.thead;
V.th=V.td;
e.support.htmlSerialize||(V._default=[1,"X<div>","</div>"]);
e.fn.extend({
text:function(b){
return e.access(this,function(b){
return b===c?e.text(this):this.empty().append((this[0]&&this[0].ownerDocument||C).createTextNode(b))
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
if(!p(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this)
});
if(arguments.length){
var b=e.clean(arguments);
return this.pushStack(e.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!p(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this.nextSibling)
});
if(arguments.length){
var b=e.clean(arguments);
return this.pushStack(e.merge(this,b),"after",this.selector)
}
},remove:function(b,c){
for(var d,j=0;
null!=(d=this[j]);
j++)if(!b||e.filter(b,[d]).length)!c&&1===d.nodeType&&(e.cleanData(d.getElementsByTagName("*")),e.cleanData([d])),d.parentNode&&d.parentNode.removeChild(d);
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

},j=0,f=this.length;
if(b===c)return 1===d.nodeType?d.innerHTML.replace(nd,""):c;
if("string"==typeof b&&!qd.test(b)&&(e.support.htmlSerialize||!rb.test(b))&&(e.support.leadingWhitespace||!qb.test(b))&&
!V[(fc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(ec,"<$1></$2>");
try{
for(;
j<f;
j++)d=this[j]||{

},1===d.nodeType&&(e.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(u){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return p(this[0])?this.length?this.pushStack(e(e.isFunction(b)?b():b),"replaceWith",b):this:e.isFunction(b)?this.each(function(c){
var d=e(this),j=d.html();
d.replaceWith(b.call(this,c,j))
}):("string"!=typeof b&&(b=e(b).detach()),this.each(function(){
var c=
this.nextSibling,d=this.parentNode;
e(this).remove();
c?e(c).before(b):e(d).append(b)
}))
},detach:function(b){
return this.remove(b,!0)
},domManip:function(b,d,j){
b=[].concat.apply([],b);
var f,g,m,t=0,r=b[0],l=[],q=this.length;
if(!e.support.checkClone&&1<q&&"string"==typeof r&&gc.test(r))return this.each(function(){
e(this).domManip(b,d,j)
});
if(e.isFunction(r))return this.each(function(f){
var g=e(this);
b[0]=r.call(this,f,d?g.html():c);
g.domManip(b,d,j)
});
if(this[0]){
f=e.buildFragment(b,this,l);
m=f.fragment;

g=m.firstChild;
1===m.childNodes.length&&(m=g);
if(g){
d=d&&e.nodeName(g,"tr");
for(f=f.cacheable||q-1;
t<q;
t++)j.call(d&&e.nodeName(this[t],"table")?this[t].getElementsByTagName("tbody")[0]||this[t].appendChild(this[t].ownerDocument.createElement("tbody")):this[t],t===f?m:e.clone(m,!0,!0))
}m=g=null;
l.length&&e.each(l,function(b,c){
c.src?e.ajax?e.ajax({
url:c.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):e.error("no ajax"):e.globalEval((c.text||c.textContent||c.innerHTML||"").replace(td,
""));
c.parentNode&&c.parentNode.removeChild(c)
})
}return this
}
});
e.buildFragment=function(b,d,j){
var f,g,m,t=b[0];
return d=d||C,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof t&&512>t.length&&d===C&&"<"===t.charAt(0)&&!rd.test(t)&&(e.support.checkClone||!gc.test(t))&&(e.support.html5Clone||!rb.test(t))&&(g=!0,f=e.fragments[t],m=f!==c),f||(f=d.createDocumentFragment(),e.clean(b,d,f,j),g&&(e.fragments[t]=m&&f)),{
fragment:f,cacheable:g
}
};
e.fragments={

};
e.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
e.fn[b]=function(d){
var j,f=0,g=[];
d=e(d);
var m=d.length;
j=1===this.length&&this[0].parentNode;
if((null==j||j&&11===j.nodeType&&1===j.childNodes.length)&&1===m)return d[c](this[0]),this;
for(;
f<m;
f++)j=(0<f?this.clone(!0):this).get(),e(d[f])[c](j),g=g.concat(j);
return this.pushStack(g,b,d.selector)
}
});
e.extend({
clone:function(b,c,d){
var f,g,r,t;
e.support.html5Clone||e.isXMLDoc(b)||!rb.test("<"+b.nodeName+
">")?t=b.cloneNode(!0):(sb.innerHTML=b.outerHTML,sb.removeChild(t=sb.firstChild));
if((!e.support.noCloneEvent||!e.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!e.isXMLDoc(b)){
j(b,t);
f=m(b);
g=m(t);
for(r=0;
f[r];
++r)g[r]&&j(f[r],g[r])
}if(c&&(v(b,t),d)){
f=m(b);
g=m(t);
for(r=0;
f[r];
++r)v(f[r],g[r])
}return t
},clean:function(b,c,d,j){
var f,g,m,l,q,p,v,D=c===C&&hc,A=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=C;
for(f=0;
null!=(m=b[f]);
f++)if("number"==typeof m&&(m+=""),m){
if("string"==
typeof m)if(pd.test(m)){
D=D||z(c);
p=c.createElement("div");
D.appendChild(p);
m=m.replace(ec,"<$1></$2>");
g=(fc.exec(m)||["",""])[1].toLowerCase();
l=V[g]||V._default;
q=l[0];
for(p.innerHTML=l[1]+m+l[2];
q--;
)p=p.lastChild;
if(!e.support.tbody){
q=od.test(m);
l="table"===g&&!q?p.firstChild&&p.firstChild.childNodes:"<table>"===l[1]&&!q?p.childNodes:[];
for(g=l.length-1;
0<=g;
--g)e.nodeName(l[g],"tbody")&&!l[g].childNodes.length&&l[g].parentNode.removeChild(l[g])
}!e.support.leadingWhitespace&&qb.test(m)&&p.insertBefore(c.createTextNode(qb.exec(m)[0]),
p.firstChild);
m=p.childNodes;
p.parentNode.removeChild(p)
}else m=c.createTextNode(m);
m.nodeType?A.push(m):e.merge(A,m)
}p&&(m=p=D=null);
if(!e.support.appendChecked)for(f=0;
null!=(m=A[f]);
f++)e.nodeName(m,"input")?r(m):"undefined"!=typeof m.getElementsByTagName&&e.grep(m.getElementsByTagName("input"),r);
if(d){
b=function(b){
if(!b.type||sd.test(b.type))return j?j.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(f=0;
null!=(m=A[f]);
f++)if(!e.nodeName(m,"script")||!b(m))d.appendChild(m),
"undefined"!=typeof m.getElementsByTagName&&(v=e.grep(e.merge([],m.getElementsByTagName("script")),b),A.splice.apply(A,[f+1,0].concat(v)),f+=v.length)
}return A
},cleanData:function(b,c){
for(var d,j,f,g,m=0,r=e.expando,l=e.cache,q=e.support.deleteExpando,p=e.event.special;
null!=(f=b[m]);
m++)if(c||e.acceptData(f))if(d=(j=f[r])&&l[j]){
if(d.events)for(g in d.events)p[g]?e.event.remove(f,g):e.removeEvent(f,g,d.handle);
l[j]&&(delete l[j],q?delete f[r]:f.removeAttribute?f.removeAttribute(r):f[r]=null,e.deletedIds.push(j))
}
}
});

var Ua,da;
e.uaMatch=function(b){
b=b.toLowerCase();
b=/(chrome)[ \/]([\w.]+)/.exec(b)||/(webkit)[ \/]([\w.]+)/.exec(b)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(b)||/(msie) ([\w.]+)/.exec(b)||0>b.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(b)||[];
return{
browser:b[1]||"",version:b[2]||"0"
}
};
Ua=e.uaMatch(zc.userAgent);
da={

};
Ua.browser&&(da[Ua.browser]=!0,da.version=Ua.version);
da.chrome?da.webkit=!0:da.webkit&&(da.safari=!0);
e.browser=da;
e.sub=function(){
function b(c,d){
return new b.fn.init(c,
d)
}e.extend(!0,b,this);
b.superclass=this;
b.fn=b.prototype=this();
b.fn.constructor=b;
b.sub=this.sub;
b.fn.init=function(d,j){
return j&&j instanceof e&&!(j instanceof b)&&(j=b(j)),e.fn.init.call(this,d,j,c)
};
b.fn.init.prototype=b.fn;
var c=b(C);
return b
};
var Q,la,ma,tb=/alpha\([^)]*\)/i,ud=/opacity=([^)]*)/,vd=/^(top|right|bottom|left)$/,wd=/^(none|table(?!-c[ea]).+)/,ic=/^margin/,vc=RegExp("^("+Ea+")(.*)$","i"),ya=RegExp("^("+Ea+")(?!px)[a-z%]+$","i"),xd=RegExp("^([-+])=("+Ea+")","i"),Ya={

},yd={
position:"absolute",
visibility:"hidden",display:"block"
},jc={
letterSpacing:0,fontWeight:400
},ea=["Top","Right","Bottom","Left"],yb=["Webkit","O","Moz","ms"],zd=e.fn.toggle;
e.fn.extend({
css:function(b,d){
return e.access(this,function(b,d,j){
return j!==c?e.style(b,d,j):e.css(b,d)
},b,d,1<arguments.length)
},show:function(){
return F(this,!0)
},hide:function(){
return F(this)
},toggle:function(b,c){
var d="boolean"==typeof b;
return e.isFunction(b)&&e.isFunction(c)?zd.apply(this,arguments):this.each(function(){
(d?b:N(this))?e(this).show():
e(this).hide()
})
}
});
e.extend({
cssHooks:{
opacity:{
get:function(b,c){
if(c){
var d=Q(b,"opacity");
return""===d?"1":d
}
}
}
},cssNumber:{
fillOpacity:!0,fontWeight:!0,lineHeight:!0,opacity:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0
},cssProps:{
"float":e.support.cssFloat?"cssFloat":"styleFloat"
},style:function(b,d,j,f){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var g,m,r,l=e.camelCase(d),q=b.style;
d=e.cssProps[l]||(e.cssProps[l]=D(q,l));
r=e.cssHooks[d]||e.cssHooks[l];
if(j===c)return r&&"get"in r&&(g=r.get(b,
!1,f))!==c?g:q[d];
m=typeof j;
"string"===m&&(g=xd.exec(j))&&(j=(g[1]+1)*g[2]+parseFloat(e.css(b,d)),m="number");
if(!(null==j||"number"===m&&isNaN(j)))if("number"===m&&!e.cssNumber[l]&&(j+="px"),!r||!("set"in r)||(j=r.set(b,j,f))!==c)try{
q[d]=j
}catch(p){

}
}
},css:function(b,d,j,f){
var g,m,r,l=e.camelCase(d);
return d=e.cssProps[l]||(e.cssProps[l]=D(b.style,l)),r=e.cssHooks[d]||e.cssHooks[l],r&&"get"in r&&(g=r.get(b,!0,f)),g===c&&(g=Q(b,d)),"normal"===g&&d in jc&&(g=jc[d]),j||f!==c?(m=parseFloat(g),j||
e.isNumeric(m)?m||0:g):g
},swap:function(b,c,d){
var e,j={

};
for(e in c)j[e]=b.style[e],b.style[e]=c[e];
d=d.call(b);
for(e in c)b.style[e]=j[e];
return d
}
});
b.getComputedStyle?Q=function(c,d){
var j,f,g,m,r=b.getComputedStyle(c,null),l=c.style;
return r&&(j=r[d],""===j&&!e.contains(c.ownerDocument,c)&&(j=e.style(c,d)),ya.test(j)&&ic.test(d)&&(f=l.width,g=l.minWidth,m=l.maxWidth,l.minWidth=l.maxWidth=l.width=j,j=r.width,l.width=f,l.minWidth=g,l.maxWidth=m)),j
}:C.documentElement.currentStyle&&(Q=function(b,
c){
var d,e,j=b.currentStyle&&b.currentStyle[c],f=b.style;
return null==j&&f&&f[c]&&(j=f[c]),ya.test(j)&&!vd.test(c)&&(d=f.left,e=b.runtimeStyle&&b.runtimeStyle.left,e&&(b.runtimeStyle.left=b.currentStyle.left),f.left="fontSize"===c?"1em":j,j=f.pixelLeft+"px",f.left=d,e&&(b.runtimeStyle.left=e)),""===j?"auto":j
});
e.each(["height","width"],function(b,c){
e.cssHooks[c]={
get:function(b,d,j){
if(d)return 0===b.offsetWidth&&wd.test(Q(b,"display"))?e.swap(b,yd,function(){
return H(b,c,j)
}):H(b,c,j)
},set:function(b,
d,j){
return E(b,d,j?Xa(b,c,j,e.support.boxSizing&&"border-box"===e.css(b,"boxSizing")):0)
}
}
});
e.support.opacity||(e.cssHooks.opacity={
get:function(b,c){
return ud.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var d=b.style,j=b.currentStyle,f=e.isNumeric(c)?"alpha(opacity="+100*c+")":"",g=j&&j.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===e.trim(g.replace(tb,""))&&d.removeAttribute&&(d.removeAttribute("filter"),j&&!j.filter)))d.filter=
tb.test(g)?g.replace(tb,f):g+" "+f
}
});
e(function(){
e.support.reliableMarginRight||(e.cssHooks.marginRight={
get:function(b,c){
return e.swap(b,{
display:"inline-block"
},function(){
if(c)return Q(b,"marginRight")
})
}
});
!e.support.pixelPosition&&e.fn.position&&e.each(["top","left"],function(b,c){
e.cssHooks[c]={
get:function(b,d){
if(d){
var j=Q(b,c);
return ya.test(j)?e(b).position()[c]+"px":j
}
}
}
})
});
e.expr&&e.expr.filters&&(e.expr.filters.hidden=function(b){
return 0===b.offsetWidth&&0===b.offsetHeight||!e.support.reliableHiddenOffsets&&
"none"===(b.style&&b.style.display||Q(b,"display"))
},e.expr.filters.visible=function(b){
return!e.expr.filters.hidden(b)
});
e.each({
margin:"",padding:"",border:"Width"
},function(b,c){
e.cssHooks[b+c]={
expand:function(d){
var e="string"==typeof d?d.split(" "):[d],j={

};
for(d=0;
4>d;
d++)j[b+ea[d]+c]=e[d]||e[d-2]||e[0];
return j
}
};
ic.test(b)||(e.cssHooks[b+c].set=E)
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
}).map(function(b,c){
var d=e(this).val();
return null==d?null:e.isArray(d)?e.map(d,function(b){
return{
name:c.name,value:b.replace(kc,"\r\n")
}
}):{
name:c.name,value:d.replace(kc,"\r\n")
}
}).get()
}
});

e.param=function(b,d){
var j,f=[],g=function(b,c){
c=e.isFunction(c)?c():null==c?"":c;
f[f.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=e.ajaxSettings&&e.ajaxSettings.traditional);
if(e.isArray(b)||b.jquery&&!e.isPlainObject(b))e.each(b,function(){
g(this.name,this.value)
});
else for(j in b)M(j,b[j],d,g);
return f.join("&").replace(Ad,"+")
};
var qa,ka,Dd=/#.*$/,Ed=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Fd=/^(?:GET|HEAD)$/,Gd=/^\/\//,lc=/\?/,Hd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Id=/([?&])_=[^&]*/,mc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,nc=e.fn.load,Za={

},oc={

},pc=["*/"]+["*"];
try{
ka=yc.href
}catch(Rd){
ka=C.createElement("a"),ka.href="",ka=ka.href
}qa=mc.exec(ka.toLowerCase())||[];
e.fn.load=function(b,d,j){
if("string"!=typeof b&&nc)return nc.apply(this,arguments);
if(!this.length)return this;
var f,g,m,r=this,l=b.indexOf(" ");
return 0<=l&&(f=b.slice(l,b.length),b=b.slice(0,l)),e.isFunction(d)?(j=d,d=c):d&&"object"==typeof d&&(g="POST"),e.ajax({
url:b,type:g,dataType:"html",
data:d,complete:function(b,c){
j&&r.each(j,m||[b.responseText,c,b])
}
}).done(function(b){
m=arguments;
r.html(f?e("<div>").append(b.replace(Hd,"")).find(f):b)
}),this
};
e.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
e.fn[c]=function(b){
return this.on(c,b)
}
});
e.each(["get","post"],function(b,d){
e[d]=function(b,j,f,g){
return e.isFunction(j)&&(g=g||f,f=j,j=c),e.ajax({
type:d,url:b,data:j,success:f,dataType:g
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
return c?sa(b,e.ajaxSettings):(c=b,b=e.ajaxSettings),sa(b,c),b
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
"* text":b.String,"text html":!0,"text json":e.parseJSON,"text xml":e.parseXML
},flatOptions:{
context:!0,url:!0
}
},ajaxPrefilter:za(Za),ajaxTransport:za(oc),ajax:function(b,d){
function j(b,d,m,u){
var n,s,q,z,B,F=d;
if(2!==H){
H=2;
l&&clearTimeout(l);
r=c;
g=u||"";
J.readyState=0<b?4:0;
if(m){
z=v;
u=J;
var U,R,G,K,L=z.contents,M=z.dataTypes,P=z.responseFields;
for(R in P)R in m&&(u[P[R]]=m[R]);
for(;
"*"===M[0];
)M.shift(),
U===c&&(U=z.mimeType||u.getResponseHeader("content-type"));
if(U)for(R in L)if(L[R]&&L[R].test(U)){
M.unshift(R);
break
}if(M[0]in m)G=M[0];
else{
for(R in m){
if(!M[0]||z.converters[R+" "+M[0]]){
G=R;
break
}K||(K=R)
}G=G||K
}z=m=G?(G!==M[0]&&M.unshift(G),m[G]):void 0
}if(200<=b&&300>b||304===b)if(v.ifModified&&(B=J.getResponseHeader("Last-Modified"),B&&(e.lastModified[f]=B),B=J.getResponseHeader("Etag"),B&&(e.etag[f]=B)),304===b)F="notmodified",n=!0;
else{
var I;
a:{
n=v;
s=z;
var O,F=n.dataTypes.slice();
m=F[0];
U=
{

};
R=0;
n.dataFilter&&(s=n.dataFilter(s,n.dataType));
if(F[1])for(I in n.converters)U[I.toLowerCase()]=n.converters[I];
for(;
q=F[++R];
)if("*"!==q){
if("*"!==m&&m!==q){
I=U[m+" "+q]||U["* "+q];
if(!I)for(O in U)if(B=O.split(" "),B[1]===q&&(I=U[m+" "+B[0]]||U["* "+B[0]])){
!0===I?I=U[O]:!0!==U[O]&&(q=B[0],F.splice(R--,0,q));
break
}if(!0!==I)if(I&&n["throws"])s=I(s);
else try{
s=I(s)
}catch(Q){
I={
state:"parsererror",error:I?Q:"No conversion from "+m+" to "+q
};
break a
}
}m=q
}I={
state:"success",data:s
}
}n=I;
F=n.state;

s=n.data;
q=n.error;
n=!q
}else if(q=F,!F||b)F="error",0>b&&(b=0);
J.status=b;
J.statusText=(d||F)+"";
n?N.resolveWith(D,[s,F,J]):N.rejectWith(D,[J,F,q]);
J.statusCode(C);
C=c;
p&&A.trigger("ajax"+(n?"Success":"Error"),[J,v,n?s:q]);
E.fireWith(D,[J,F]);
p&&(A.trigger("ajaxComplete",[J,v]),--e.active||e.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var f,g,m,r,l,q,p,z,v=e.ajaxSetup({

},d),D=v.context||v,A=D!==v&&(D.nodeType||D instanceof e)?e(D):e.event,N=e.Deferred(),E=e.Callbacks("once memory"),
C=v.statusCode||{

},F={

},G={

},H=0,K="canceled",J={
readyState:0,setRequestHeader:function(b,c){
if(!H){
var d=b.toLowerCase();
b=G[d]=G[d]||b;
F[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===H?g:null
},getResponseHeader:function(b){
var d;
if(2===H){
if(!m)for(m={

};
d=Ed.exec(g);
)m[d[1].toLowerCase()]=d[2];
d=m[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return H||(v.mimeType=b),this
},abort:function(b){
return b=b||K,r&&r.abort(b),j(0,b),this
}
};
N.promise(J);
J.success=J.done;

J.error=J.fail;
J.complete=E.add;
J.statusCode=function(b){
if(b){
var c;
if(2>H)for(c in b)C[c]=[C[c],b[c]];
else c=b[J.status],J.always(c)
}return this
};
v.url=((b||v.url)+"").replace(Dd,"").replace(Gd,qa[1]+"//");
v.dataTypes=e.trim(v.dataType||"*").toLowerCase().split(fa);
null==v.crossDomain&&(q=mc.exec(v.url.toLowerCase())||!1,v.crossDomain=q&&q.join(":")+(q[3]?"":"http:"===q[1]?80:443)!==qa.join(":")+(qa[3]?"":"http:"===qa[1]?80:443));
v.data&&v.processData&&"string"!=typeof v.data&&(v.data=e.param(v.data,
v.traditional));
na(Za,v,d,J);
if(2===H)return J;
p=v.global;
v.type=v.type.toUpperCase();
v.hasContent=!Fd.test(v.type);
p&&0===e.active++&&e.event.trigger("ajaxStart");
if(!v.hasContent&&(v.data&&(v.url+=(lc.test(v.url)?"&":"?")+v.data,delete v.data),f=v.url,!1===v.cache)){
q=e.now();
var L=v.url.replace(Id,"$1_="+q);
v.url=L+(L===v.url?(lc.test(v.url)?"&":"?")+"_="+q:"")
}(v.data&&v.hasContent&&!1!==v.contentType||d.contentType)&&J.setRequestHeader("Content-Type",v.contentType);
v.ifModified&&(f=f||v.url,
e.lastModified[f]&&J.setRequestHeader("If-Modified-Since",e.lastModified[f]),e.etag[f]&&J.setRequestHeader("If-None-Match",e.etag[f]));
J.setRequestHeader("Accept",v.dataTypes[0]&&v.accepts[v.dataTypes[0]]?v.accepts[v.dataTypes[0]]+("*"!==v.dataTypes[0]?", "+pc+";
 q=0.01":""):v.accepts["*"]);
for(z in v.headers)J.setRequestHeader(z,v.headers[z]);
if(!v.beforeSend||!1!==v.beforeSend.call(D,J,v)&&2!==H){
K="abort";
for(z in{
success:1,error:1,complete:1
})J[z](v[z]);
if(r=na(oc,v,d,J)){
J.readyState=1;
p&&A.trigger("ajaxSend",
[J,v]);
v.async&&0<v.timeout&&(l=setTimeout(function(){
J.abort("timeout")
},v.timeout));
try{
H=1,r.send(F,j)
}catch(M){
if(2>H)j(-1,M);
else throw M;

}
}else j(-1,"No Transport");
return J
}return J.abort()
},active:0,lastModified:{

},etag:{

}
});
var qc=[],Jd=/\?/,Va=/(=)\?(?=&|$)|\?\?/,Kd=e.now();
e.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var b=qc.pop()||e.expando+"_"+Kd++;
return this[b]=!0,b
}
});
e.ajaxPrefilter("json jsonp",function(d,j,f){
var g,m,r,l=d.data,q=d.url,v=!1!==d.jsonp,z=v&&Va.test(q),
p=v&&!z&&"string"==typeof l&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Va.test(l);
if("jsonp"===d.dataTypes[0]||z||p)return g=d.jsonpCallback=e.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,m=b[g],z?d.url=q.replace(Va,"$1"+g):p?d.data=l.replace(Va,"$1"+g):v&&(d.url+=(Jd.test(q)?"&":"?")+d.jsonp+"="+g),d.converters["script json"]=function(){
return r||e.error(g+" was not called"),r[0]
},d.dataTypes[0]="json",b[g]=function(){
r=arguments
},f.always(function(){
b[g]=
m;
d[g]&&(d.jsonpCallback=j.jsonpCallback,qc.push(g));
r&&e.isFunction(m)&&m(r[0]);
r=m=c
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
var d,e=
C.head||C.getElementsByTagName("head")[0]||C.documentElement;
return{
send:function(j,f){
d=C.createElement("script");
d.async="async";
b.scriptCharset&&(d.charset=b.scriptCharset);
d.src=b.url;
d.onload=d.onreadystatechange=function(b,j){
if(j||!d.readyState||/loaded|complete/.test(d.readyState))d.onload=d.onreadystatechange=null,e&&d.parentNode&&e.removeChild(d),d=c,j||f(200,"success")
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
e.ajaxSettings.xhr=b.ActiveXObject?function(){
var c;
if(!(c=!this.isLocal&&zb()))a:{
try{
c=new b.ActiveXObject("Microsoft.XMLHTTP");
break a
}catch(d){

}c=void 0
}return c
}:zb;
var vb=e.ajaxSettings.xhr();
e.extend(e.support,{
ajax:!!vb,cors:!!vb&&"withCredentials"in vb
});
e.support.ajax&&e.ajaxTransport(function(d){
if(!d.crossDomain||e.support.cors){
var j;
return{
send:function(f,g){
var m,r,l=d.xhr();
d.username?l.open(d.type,d.url,d.async,d.username,d.password):l.open(d.type,d.url,d.async);
if(d.xhrFields)for(r in d.xhrFields)l[r]=
d.xhrFields[r];
d.mimeType&&l.overrideMimeType&&l.overrideMimeType(d.mimeType);
!d.crossDomain&&!f["X-Requested-With"]&&(f["X-Requested-With"]="XMLHttpRequest");
try{
for(r in f)l.setRequestHeader(r,f[r])
}catch(q){

}l.send(d.hasContent&&d.data||null);
j=function(b,f){
var r,q,s,v,z;
try{
if(j&&(f||4===l.readyState))if(j=c,m&&(l.onreadystatechange=e.noop,ub&&delete ra[m]),f)4!==l.readyState&&l.abort();
else{
r=l.status;
s=l.getAllResponseHeaders();
v={

};
(z=l.responseXML)&&z.documentElement&&(v.xml=z);
try{
v.text=
l.responseText
}catch(p){

}try{
q=l.statusText
}catch(D){
q=""
}!r&&d.isLocal&&!d.crossDomain?r=v.text?200:404:1223===r&&(r=204)
}
}catch(B){
f||g(-1,B)
}v&&g(r,q,v,s)
};
d.async?4===l.readyState?setTimeout(j,0):(m=++Ld,ub&&(ra||(ra={

},e(b).unload(ub)),ra[m]=j),l.onreadystatechange=j):j()
},abort:function(){
j&&j(0,1)
}
}
}
});
var Aa,Wa,Md=/^(?:toggle|show|hide)$/,Nd=RegExp("^(?:([-+])=|)("+Ea+")([a-z%]*)$","i"),Od=/queueHooks$/,Ba=[function(b,c,d){
var j,f,g,m,r,l,q=this,v=b.style,z={

},p=[],D=b.nodeType&&N(b);
d.queue||
(r=e._queueHooks(b,"fx"),null==r.unqueued&&(r.unqueued=0,l=r.empty.fire,r.empty.fire=function(){
r.unqueued||l()
}),r.unqueued++,q.always(function(){
q.always(function(){
r.unqueued--;
e.queue(b,"fx").length||r.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[v.overflow,v.overflowX,v.overflowY],"inline"===e.css(b,"display")&&"none"===e.css(b,"float")&&(!e.support.inlineBlockNeedsLayout||"inline"===P(b.nodeName)?v.display="inline-block":v.zoom=1));
d.overflow&&(v.overflow="hidden",
e.support.shrinkWrapBlocks||q.done(function(){
v.overflow=d.overflow[0];
v.overflowX=d.overflow[1];
v.overflowY=d.overflow[2]
}));
for(j in c)f=c[j],Md.exec(f)&&(delete c[j],f!==(D?"hide":"show")&&p.push(j));
if(f=p.length){
g=e._data(b,"fxshow")||e._data(b,"fxshow",{

});
D?e(b).show():q.done(function(){
e(b).hide()
});
q.done(function(){
var c;
e.removeData(b,"fxshow",!0);
for(c in z)e.style(b,c,z[c])
});
for(j=0;
j<f;
j++)c=p[j],m=q.createTween(c,D?g[c]:0),z[c]=g[c]||e.style(b,c),c in g||(g[c]=m.start,D&&(m.end=m.start,
m.start="width"===c||"height"===c?1:0))
}
}],ta={
"*":[function(b,c){
var d,j,f=this.createTween(b,c),g=Nd.exec(c),m=f.cur(),r=+m||0,l=1,q=20;
if(g){
d=+g[2];
j=g[3]||(e.cssNumber[b]?"":"px");
if("px"!==j&&r){
r=e.css(f.elem,b,!0)||d||1;
do l=l||".5",r/=l,e.style(f.elem,b,r+j);
while(l!==(l=f.cur()/m)&&1!==l&&--q)
}f.unit=j;
f.start=r;
f.end=g[1]?r+(g[1]+1)*d:d
}return f
}]
};
e.Animation=e.extend(Bb,{
tweener:function(b,c){
e.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,j=0,f=b.length;
j<f;
j++)d=b[j],ta[d]=ta[d]||
[],ta[d].unshift(c)
},prefilter:function(b,c){
c?Ba.unshift(b):Ba.push(b)
}
});
e.Tween=S;
S.prototype={
constructor:S,init:function(b,c,d,j,f,g){
this.elem=b;
this.prop=d;
this.easing=f||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=j;
this.unit=g||(e.cssNumber[d]?"":"px")
},cur:function(){
var b=S.propHooks[this.prop];
return b&&b.get?b.get(this):S.propHooks._default.get(this)
},run:function(b){
var c,d=S.propHooks[this.prop];
return this.options.duration?this.pos=c=e.easing[this.easing](b,this.options.duration*
b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),d&&d.set?d.set(this):S.propHooks._default.set(this),this
}
};
S.prototype.init.prototype=S.prototype;
S.propHooks={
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
S.propHooks.scrollTop=S.propHooks.scrollLeft={
set:function(b){
b.elem.nodeType&&b.elem.parentNode&&(b.elem[b.prop]=b.now)
}
};
e.each(["toggle","show","hide"],function(b,c){
var d=e.fn[c];
e.fn[c]=function(j,f,g){
return null==j||"boolean"==typeof j||!b&&e.isFunction(j)&&e.isFunction(f)?d.apply(this,arguments):this.animate(Ca(c,!0),j,f,g)
}
});
e.fn.extend({
fadeTo:function(b,c,d,e){
return this.filter(N).css("opacity",
0).show().end().animate({
opacity:c
},b,d,e)
},animate:function(b,c,d,j){
var f=e.isEmptyObject(b),g=e.speed(c,d,j);
c=function(){
var c=Bb(this,e.extend({

},b),g);
f&&c.stop(!0)
};
return f||!1===g.queue?this.each(c):this.queue(g.queue,c)
},stop:function(b,d,j){
var f=function(b){
var c=b.stop;
delete b.stop;
c(j)
};
return"string"!=typeof b&&(j=d,d=b,b=c),d&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,d=null!=b&&b+"queueHooks",g=e.timers,m=e._data(this);
if(d)m[d]&&m[d].stop&&f(m[d]);
else for(d in m)m[d]&&
m[d].stop&&Od.test(d)&&f(m[d]);
for(d=g.length;
d--;
)g[d].elem===this&&(null==b||g[d].queue===b)&&(g[d].anim.stop(j),c=!1,g.splice(d,1));
(c||!j)&&e.dequeue(this,b)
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
},function(b,c){
e.fn[b]=function(b,d,e){
return this.animate(c,b,d,e)
}
});
e.speed=function(b,c,d){
var j=b&&"object"==typeof b?e.extend({

},b):{
complete:d||!d&&c||e.isFunction(b)&&b,duration:b,
easing:d&&c||c&&!e.isFunction(c)&&c
};
j.duration=e.fx.off?0:"number"==typeof j.duration?j.duration:j.duration in e.fx.speeds?e.fx.speeds[j.duration]:e.fx.speeds._default;
if(null==j.queue||!0===j.queue)j.queue="fx";
return j.old=j.complete,j.complete=function(){
e.isFunction(j.old)&&j.old.call(this);
j.queue&&e.dequeue(this,j.queue)
},j
};
e.easing={
linear:function(b){
return b
},swing:function(b){
return 0.5-Math.cos(b*Math.PI)/2
}
};
e.timers=[];
e.fx=S.prototype.init;
e.fx.tick=function(){
for(var b,c=e.timers,
d=0;
d<c.length;
d++)b=c[d],!b()&&c[d]===b&&c.splice(d--,1);
c.length||e.fx.stop()
};
e.fx.timer=function(b){
b()&&e.timers.push(b)&&!Wa&&(Wa=setInterval(e.fx.tick,e.fx.interval))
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
e.expr&&e.expr.filters&&(e.expr.filters.animated=function(b){
return e.grep(e.timers,function(c){
return b===c.elem
}).length
});
var rc=/^(?:body|html)$/i;
e.fn.offset=function(b){
if(arguments.length)return b===
c?this:this.each(function(c){
e.offset.setOffset(this,b,c)
});
var d,j,f,g,m,r,l,q={
top:0,left:0
},v=this[0],z=v&&v.ownerDocument;
if(z)return(j=z.body)===v?e.offset.bodyOffset(v):(d=z.documentElement,e.contains(d,v)?("undefined"!=typeof v.getBoundingClientRect&&(q=v.getBoundingClientRect()),f=Cb(z),g=d.clientTop||j.clientTop||0,m=d.clientLeft||j.clientLeft||0,r=f.pageYOffset||d.scrollTop,l=f.pageXOffset||d.scrollLeft,{
top:q.top+r-g,left:q.left+l-m
}):q)
};
e.offset={
bodyOffset:function(b){
var c=b.offsetTop,
d=b.offsetLeft;
return e.support.doesNotIncludeMarginInBodyOffset&&(c+=parseFloat(e.css(b,"marginTop"))||0,d+=parseFloat(e.css(b,"marginLeft"))||0),{
top:c,left:d
}
},setOffset:function(b,c,d){
var j=e.css(b,"position");
"static"===j&&(b.style.position="relative");
var f=e(b),g=f.offset(),m=e.css(b,"top"),r=e.css(b,"left"),l={

},q={

},v,z;
("absolute"===j||"fixed"===j)&&-1<e.inArray("auto",[m,r])?(q=f.position(),v=q.top,z=q.left):(v=parseFloat(m)||0,z=parseFloat(r)||0);
e.isFunction(c)&&(c=c.call(b,d,g));
null!=
c.top&&(l.top=c.top-g.top+v);
null!=c.left&&(l.left=c.left-g.left+z);
"using"in c?c.using.call(b,l):f.css(l)
}
};
e.fn.extend({
position:function(){
if(this[0]){
var b=this[0],c=this.offsetParent(),d=this.offset(),j=rc.test(c[0].nodeName)?{
top:0,left:0
}:c.offset();
return d.top-=parseFloat(e.css(b,"marginTop"))||0,d.left-=parseFloat(e.css(b,"marginLeft"))||0,j.top+=parseFloat(e.css(c[0],"borderTopWidth"))||0,j.left+=parseFloat(e.css(c[0],"borderLeftWidth"))||0,{
top:d.top-j.top,left:d.left-j.left
}
}
},offsetParent:function(){
return this.map(function(){
for(var b=
this.offsetParent||C.body;
b&&!rc.test(b.nodeName)&&"static"===e.css(b,"position");
)b=b.offsetParent;
return b||C.body
})
}
});
e.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,d){
var j=/Y/.test(d);
e.fn[b]=function(f){
return e.access(this,function(b,f,g){
var m=Cb(b);
if(g===c)return m?d in m?m[d]:m.document.documentElement[f]:b[f];
m?m.scrollTo(j?e(m).scrollLeft():g,j?g:e(m).scrollTop()):b[f]=g
},b,f,arguments.length,null)
}
});
e.each({
Height:"height",Width:"width"
},function(b,d){
e.each({
padding:"inner"+
b,content:d,"":"outer"+b
},function(j,f){
e.fn[f]=function(f,g){
var m=arguments.length&&(j||"boolean"!=typeof f),r=j||(!0===f||!0===g?"margin":"border");
return e.access(this,function(d,j,f){
var g;
return e.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(g=d.documentElement,Math.max(d.body["scroll"+b],g["scroll"+b],d.body["offset"+b],g["offset"+b],g["client"+b])):f===c?e.css(d,j,f,r):e.style(d,j,f,r)
},d,m?f:c,m,null)
}
})
});
b.jQuery=b.$=e;
"function"==typeof define&&define.amd&&define.amd.jQuery&&
define("jquery",[],function(){
return e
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
ig.ua.mobile&&ig.game&&ig.game.resumeGame();
ig.game&&ig.game.updateAudio()
}),$(window).blur(function(){
ig.game&&ig.game.stopAllSounds()
})):(window.onfocus=function(){
ig.ua.mobile&&ig.game&&ig.game.resumeGame();
ig.game&&ig.game.updateAudio()
},window.onblur=function(){
ig.game&&ig.game.stopAllSounds()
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
var l=document.createElement("object");

l.id="jukebox-flashstream-"+this.id;
l.setAttribute("type","application/x-shockwave-flash");
l.setAttribute("classid","clsid:d27cdb6e-ae6d-11cf-96b8-444553540000");
l.setAttribute("width","0");
l.setAttribute("height","0");
g.movie=d+"?x="+(Date.now?Date.now():+new Date);
g.flashvars=b.join("&amp;
");
for(f in g)b=document.createElement("param"),b.setAttribute("name",f),b.setAttribute("value",g[f]),l.appendChild(b);
c.outerHTML=l.outerHTML;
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
d,f,g=0,l=c.length;
g<l;
g++)if(f=c[g].e,c[g].m.length&&"object"===typeof c[g].m)for(var p=0,A=c[g].m.length;
p<A;
p++)if(d=c[g].m[p],""!==b.canPlayType(d)){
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
}catch(q){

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
function b(b,g,l,p){
try{
var A=window.XDomainRequest?new XDomainRequest:new XMLHttpRequest,q;
switch(b){
case "single-metric-write":q=c+"/metric/write/"+d+"/"+g+"/"+l;
break;
case "single-metric-read":q=c+"/metric/read/single/"+d+"/"+g;
break;
case "multi-metric-write":q=c+"/metric/write";
break;
case "multi-metric-read":q=c+"/metric/read/multi/"+d+"?"+g;
break;
case "leaderboard-read":q=c+"/leaderboard/read/"+d+"?"+g;
break;
case "leaderboard-write":break;
default:console.log("no mode found")
}A.onerror=
function(){
console.log(A.responseText)
};
A.onload=function(){
var b=JSON.parse(A.responseText);
p?(console.log("passing to callback ..."),p(b)):console.log(b)
};
window.XDomainRequest?A.open("GET",q):A.open("GET",q,!0);
A.send()
}catch(z){
console.log(z)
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
var g={

};
g.data=JSON.stringify(b);
g.game_key=d;
try{
$.post(c+"/metric/write",g,function(b){
console.log("Response: "+b)
})
}catch(l){
console.log(l)
}
},Read:function(c,d,l){
var p="";
for(i=0;
i<c.length;
i++)p+="metric_name=",p+=c[i],i!=c.length-1&&(p+="&");
p+=l?"&rank_ascending=yes":"&rank_ascending=no";
console.log(p);
b("multi-metric-read",p,0,d)
}
};
MarketJS.Player={

};
MarketJS.Player.Read={
Leaderboard:function(b,g,l){
b=c+"/read/player/game/leaderboard/"+b+"/"+g+
"/"+d;
g={

};
try{
$.get(b,g,l,"json")
}catch(p){
console.log(p)
}
}
};
MarketJS.Login={
Basic:function(b,g){
var l={

};
l.game_key=d;
l.login_method="basic";
for(var p in b)l[p]=b[p];
console.log("login payload:",l);
try{
$.post(c+"/login",l,g)
}catch(A){
console.log(A)
}
}
};
MarketJS.Leaderboard={
Write:function(b,g,l,p){
var A={

};
A.game_key=d;
A.player_key=b;
A.metric_name=g;
A.metric_value=l;
A.cumulative=p?"true":"false";
try{
$.post(c+"/write/leaderboard",A,function(b){
console.log("Response: "+b)
})
}catch(q){
console.log(q)
}
},
Read:function(c,d,l,p){
c="metric_name="+c+(d?"&rank_ascending=yes":"&rank_ascending=no");
c+="&metric_count=";
c+=l;
b("leaderboard-read",c,0,p)
}
};
MarketJS.Platform={
Read:function(){
var b=/iPhone/i.test(navigator.userAgent),c=/iPad/i.test(navigator.userAgent),d=/android/i.test(navigator.userAgent),p=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(navigator.userAgent);
return b?"iPhone":c?"iPad":d?"Android":p?"WebView":"Web"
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
var c=A[b];
return"string"===typeof c?c:"\\u"+("0000"+b.charCodeAt(0).toString(16)).slice(-4)
})+'"':'"'+b+'"'
}function d(b,f){
var j,g,r,D,A=l,F,E=f[b];
E&&"object"===typeof E&&"function"===typeof E.toJSON&&(E=E.toJSON(b));
"function"===typeof q&&(E=q.call(f,b,E));
switch(typeof E){
case "string":return c(E);
case "number":return isFinite(E)?String(E):"null";
case "boolean":case "null":return String(E);

case "object":if(!E)return"null";
l+=p;
F=[];
if("[object Array]"===Object.prototype.toString.apply(E)){
D=E.length;
for(j=0;
j<D;
j+=1)F[j]=d(j,E)||"null";
r=0===F.length?"[]":l?"[\n"+l+F.join(",\n"+l)+"\n"+A+"]":"["+F.join(",")+"]";
l=A;
return r
}if(q&&"object"===typeof q){
D=q.length;
for(j=0;
j<D;
j+=1)g=q[j],"string"===typeof g&&(r=d(g,E))&&F.push(c(g)+(l?": ":":")+r)
}else for(g in E)Object.hasOwnProperty.call(E,g)&&(r=d(g,E))&&F.push(c(g)+(l?": ":":")+r);
r=0===F.length?"{

}":l?"{
\n"+l+F.join(",\n"+l)+"\n"+
A+"
}":"{
"+F.join(",")+"
}";
l=A;
return r
}
}"function"!==typeof Date.prototype.toJSON&&(Date.prototype.toJSON=function(){
return isFinite(this.valueOf())?this.getUTCFullYear()+"-"+b(this.getUTCMonth()+1)+"-"+b(this.getUTCDate())+"T"+b(this.getUTCHours())+":"+b(this.getUTCMinutes())+":"+b(this.getUTCSeconds())+"Z":null
},String.prototype.toJSON=Number.prototype.toJSON=Boolean.prototype.toJSON=function(){
return this.valueOf()
});
var f=/[\u0000\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,
g=/[\\\"\x00-\x1f\x7f-\x9f\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,l,p,A={
"\b":"\\b","\t":"\\t","\n":"\\n","\f":"\\f","\r":"\\r",'"':'\\"',"\\":"\\\\"
},q;
"function"!==typeof JSON.stringify&&(JSON.stringify=function(b,c,j){
var f;
p=l="";
if("number"===typeof j)for(f=0;
f<j;
f+=1)p+=" ";
else"string"===typeof j&&(p=j);
if((q=c)&&"function"!==typeof c&&("object"!==typeof c||"number"!==typeof c.length))throw Error("JSON.stringify");
return d("",{
"":b
})
});

"function"!==typeof JSON.parse&&(JSON.parse=function(b,c){
function d(b,f){
var g,m,l=b[f];
if(l&&"object"===typeof l)for(g in l)Object.hasOwnProperty.call(l,g)&&(m=d(l,g),void 0!==m?l[g]=m:delete l[g]);
return c.call(b,f,l)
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

(function(){
var b={

},c=null,d=!0,f=!1;
if("undefined"!==typeof AudioContext)c=new AudioContext;
else if("undefined"!==typeof webkitAudioContext)c=new webkitAudioContext;
else if("undefined"!==typeof Audio){
d=!1;
try{
new Audio
}catch(g){
f=!0
}
}else d=!1,f=!0;
if(d){
var l="undefined"===typeof c.createGain?c.createGainNode():c.createGain();
l.gain.value=1;
l.connect(c.destination)
}var p=function(){
this._volume=1;
this._muted=!1;
this.usingWebAudio=d;
this.noAudio=f;
this._howls=[]
};
p.prototype={
volume:function(b){
b=
parseFloat(b);
if(0<=b&&1>=b){
this._volume=b;
d&&(l.gain.value=b);
for(var c in this._howls)if(this._howls.hasOwnProperty(c)&&!1===this._howls[c]._webAudio)for(b=0;
b<this._howls[c]._audioNode.length;
b++)this._howls[c]._audioNode[b].volume=this._howls[c]._volume*this._volume;
return this
}return d?l.gain.value:this._volume
},mute:function(){
this._setMuted(!0);
return this
},unmute:function(){
this._setMuted(!1);
return this
},_setMuted:function(b){
this._muted=b;
d&&(l.gain.value=b?0:this._volume);
for(var c in this._howls)if(this._howls.hasOwnProperty(c)&&
!1===this._howls[c]._webAudio)for(var f=0;
f<this._howls[c]._audioNode.length;
f++)this._howls[c]._audioNode[f].muted=b
}
};
var A=new p,p=null;
if(!f)var p=new Audio,q={
mp3:!!p.canPlayType("audio/mpeg;
").replace(/^no$/,""),opus:!!p.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!p.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!p.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,""),m4a:!!(p.canPlayType("audio/x-m4a;
")||p.canPlayType("audio/aac;
")).replace(/^no$/,
""),mp4:!!(p.canPlayType("audio/x-mp4;
")||p.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!p.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,"")
};
var z=function(b){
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
A._howls.push(this);
this.load()
};
z.prototype={
load:function(){
var d=this,g=null;
if(!f){
for(var r=0;
r<d._urls.length;
r++){
var l,p;
if(d._format)l=d._format;
else if(p=d._urls[r].toLowerCase().split("?")[0],l=
(l=p.match(/.+\.([^?]+)(\?|$)/))&&2<=l.length?l:p.match(/data\:audio\/([^?]+);
/))l=l[1];
else{
d.on("loaderror");
return
}if(q[l]){
g=d._urls[r];
break
}
}if(g){
d._src=g;
if(d._webAudio){
var z=g;
if(z in b)d._duration=b[z].duration,v(d);
else{
var E=new XMLHttpRequest;
E.open("GET",z,!0);
E.responseType="arraybuffer";
E.onload=function(){
c.decodeAudioData(E.response,function(c){
c&&(b[z]=c,v(d,c))
},function(){
d.on("loaderror")
})
};
E.onerror=function(){
d._webAudio&&(d._buffer=!0,d._webAudio=!1,d._audioNode=[],delete d._gainNode,
d.load())
};
try{
E.send()
}catch(Xa){
E.onerror()
}
}
}else{
var H=new Audio;
d._audioNode.push(H);
H.src=g;
H._pos=0;
H.preload="auto";
H.volume=A._muted?0:d._volume*A.volume();
b[g]=d;
var P=function(){
d._duration=Math.ceil(10*H.duration)/10;
0===Object.getOwnPropertyNames(d._sprite).length&&(d._sprite={
_default:[0,1E3*d._duration]
});
d._loaded||(d._loaded=!0,d.on("load"));
d._autoplay&&d.play();
H.removeEventListener("canplaythrough",P,!1)
};
H.addEventListener("canplaythrough",P,!1);
H.load()
}return d
}
}d.on("loaderror")
},
urls:function(b){
return b?(this.stop(),this._urls="string"===typeof b?[b]:b,this._loaded=!1,this.load(),this):this._urls
},play:function(d,f){
var g=this;
"function"===typeof d&&(f=d);
if(!d||"function"===typeof d)d="_default";
if(!g._loaded)return g.on("load",function(){
g.play(d,f)
}),g;
if(!g._sprite[d])return"function"===typeof f&&f(),g;
g._inactiveNode(function(l){
l._sprite=d;
var q=0<l._pos?l._pos:g._sprite[d][0]/1E3,v=g._sprite[d][1]/1E3-l._pos,p=!(!g._loop&&!g._sprite[d][2]),z="string"===typeof f?f:
Math.round(Date.now()*Math.random())+"",H,P={
id:z,sprite:d,loop:p
};
H=setTimeout(function(){
!g._webAudio&&p&&g.stop(P.id,P.timer).play(d,P.id);
g._webAudio&&!p&&(g._nodeById(P.id).paused=!0,g._nodeById(P.id)._pos=0);
!g._webAudio&&!p&&g.stop(P.id,P.timer);
g.on("end",z)
},1E3*v);
g._onendTimer.push(H);
P.timer=g._onendTimer[g._onendTimer.length-1];
if(g._webAudio){
H=g._sprite[d][0]/1E3;
var M=g._sprite[d][1]/1E3;
l.id=z;
l.paused=!1;
H=[p,H,M];
M=g._nodeById(z);
M.bufferSource=c.createBufferSource();
M.bufferSource.buffer=
b[g._src];
M.bufferSource.connect(M.panner);
M.bufferSource.loop=H[0];
H[0]&&(M.bufferSource.loopStart=H[1],M.bufferSource.loopEnd=H[1]+H[2]);
M.bufferSource.playbackRate.value=g._rate;
g._playStart=c.currentTime;
l.gain.value=g._volume;
"undefined"===typeof l.bufferSource.start?l.bufferSource.noteGrainOn(0,q,v):l.bufferSource.start(0,q,v)
}else if(4===l.readyState)l.id=z,l.currentTime=q,l.muted=A._muted,l.volume=g._volume*A.volume(),setTimeout(function(){
l.play()
},0);
else{
g._clearEndTimer(H);
var za=d,na=
f,sa=function(){
g.play(za,na);
l.removeEventListener("canplaythrough",sa,!1)
};
l.addEventListener("canplaythrough",sa,!1);
return g
}g.on("play");
"function"===typeof f&&f(z);
return g
});
return g
},pause:function(b,c){
var d=this;
if(!d._loaded)return d.on("play",function(){
d.pause(b)
}),d;
d._clearEndTimer(c||0);
var f=b?d._nodeById(b):d._activeNode();
if(f)if(f._pos=d.pos(null,b),d._webAudio){
if(!f.bufferSource||f.paused)return d;
f.paused=!0;
"undefined"===typeof f.bufferSource.stop?f.bufferSource.noteOff(0):
f.bufferSource.stop(0)
}else f.pause();
d.on("pause");
return d
},stop:function(b,c){
var d=this;
if(!d._loaded)return d.on("play",function(){
d.stop(b)
}),d;
d._clearEndTimer(c||0);
var f=b?d._nodeById(b):d._activeNode();
if(f)if(f._pos=0,d._webAudio){
if(!f.bufferSource||f.paused)return d;
f.paused=!0;
"undefined"===typeof f.bufferSource.stop?f.bufferSource.noteOff(0):f.bufferSource.stop(0)
}else f.pause(),f.currentTime=0;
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
var f=c?d._nodeById(c):d._activeNode();
f&&(d._webAudio?f.gain.value=b:f.volume=
b*A.volume());
return d
}return d._volume
},loop:function(b){
return"boolean"===typeof b?(this._loop=b,this):this._loop
},sprite:function(b){
return"object"===typeof b?(this._sprite=b,this):this._sprite
},pos:function(b,d){
var f=this;
if(!f._loaded)return f.on("load",function(){
f.pos(b)
}),"number"===typeof b?f:f._pos||0;
b=parseFloat(b);
var g=d?f._nodeById(d):f._activeNode();
if(g)return 0<=b?(f.pause(d),g._pos=b,f.play(g._sprite,d),f):f._webAudio?g._pos+(c.currentTime-f._playStart):g.currentTime;
if(0<=b)return f;

for(g=0;
g<f._audioNode.length;
g++)if(f._audioNode[g].paused&&4===f._audioNode[g].readyState)return f._webAudio?f._audioNode[g]._pos:f._audioNode[g].currentTime
},pos3d:function(b,c,d,f){
var g=this;
c="undefined"===typeof c||!c?0:c;
d="undefined"===typeof d||!d?-0.5:d;
if(!g._loaded)return g.on("play",function(){
g.pos3d(b,c,d,f)
}),g;
if(0<=b||0>b){
if(g._webAudio){
var l=f?g._nodeById(f):g._activeNode();
l&&(g._pos3d=[b,c,d],l.panner.setPosition(b,c,d))
}
}else return g._pos3d;
return g
},fade:function(b,c,d,
f,g){
var l=this,q=Math.abs(b-c),v=b>c?"down":"up",q=q/0.01,p=d/q;
if(!l._loaded)return l.on("load",function(){
l.fade(b,c,d,f,g)
}),l;
l.volume(b,g);
for(var z=1;
z<=q;
z++)(function(){
var b=Math.round(1E3*(l._volume+("up"===v?0.01:-0.01)*z))/1E3;
setTimeout(function(){
l.volume(b,g);
b===c&&f&&f()
},p*z)
})()
},fadeIn:function(b,c,d){
return this.volume(0).play().fade(0,b,c,d)
},fadeOut:function(b,c,d,f){
var g=this;
return g.fade(g._volume,b,c,function(){
d&&d();
g.pause(f);
g.on("end")
},f)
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
var f;
this._webAudio?(f=this._setupAudioNode(),
b(f)):(this.load(),f=this._audioNode[this._audioNode.length-1],f.addEventListener("loadedmetadata",function(){
b(f)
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
b[d].connect(l);
b[d].panner=c.createPanner();
b[d].panner.setPosition(this._pos3d[0],this._pos3d[1],this._pos3d[2]);
b[d].panner.connect(b[d]);
return b[d]
},on:function(b,c){
var d=this["_on"+b];
if("function"===typeof c)d.push(c);
else for(var f=0;
f<d.length;
f++)c?
d[f].call(this,c):d[f].call(this);
return this
},off:function(b,c){
for(var d=this["_on"+b],f=c.toString(),g=0;
g<d.length;
g++)if(f===d[g].toString()){
d.splice(g,1);
break
}return this
},unload:function(){
for(var c=this._audioNode,d=0;
d<this._audioNode.length;
d++)c[d].paused||this.stop(c[d].id),this._webAudio?c[d].disconnect(0):c[d].src="";
c=A._howls.indexOf(this);
null!==c&&0<=c&&A._howls.splice(c,1);
delete b[this._src]
}
};
if(d)var v=function(b,c){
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
Howler:A,Howl:z
}
});
"undefined"!==typeof exports&&(exports.Howler=A,exports.Howl=z);
window.Howler=A;
window.Howl=z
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
},getImagePixels:function(b,c,d,f,g){
var l=ig.$new("canvas");
l.width=b.width;
l.height=b.height;
var p=l.getContext("2d");
ig.System.SCALE.CRISP(l,p);
var A=ig.getVendorAttribute(p,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(p,"getImageDataHD");
var F=b.width/A,E=b.height/A;
l.width=Math.ceil(F);
l.height=Math.ceil(E);
p.drawImage(b,
0,0,F,E);
return 1===A?p.getImageData(c,d,f,g):p.getImageDataHD(c,d,f,g)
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
for(var d=ig._loadQueue[c],f=!0,g=0;
g<d.requires.length;
g++){
var l=d.requires[g];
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

for(g=0;
g<l.length;
g++)d=ig.modules[l[g]],(!d||!d.loaded)&&f.push(l[g]);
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
var f=1,g={

};
b.ig.setAnimation=function(c,d){
var l=f++;
g[l]=!0;
var j=function(){
g[l]&&(b.requestAnimationFrame(j,d),c())
};
b.requestAnimationFrame(j,d);
return l
};
b.ig.clearAnimation=function(b){
delete g[b]
}
}else b.ig.setAnimation=function(c){
return b.setInterval(c,1E3/60)
},b.ig.clearAnimation=function(c){
b.clearInterval(c)
};
var l=!1,p=/xyz/.test(function(){
xyz
})?/\bparent\b/:
/.*/;
b.ig.Class=function(){

};
var A=function(b){
var c=this.prototype,d={

},f;
for(f in b)"function"==typeof b[f]&&"function"==typeof c[f]&&p.test(b[f])?(d[f]=c[f],c[f]=function(b,c){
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
var g=new this;
l=!1;
for(var m in c)g[m]="function"==typeof c[m]&&"function"==typeof f[m]&&p.test(c[m])?function(b,c){
return function(){
var d=this.parent;
this.parent=f[b];
var g=c.apply(this,arguments);
this.parent=d;
return g
}
}(m,c[m]):c[m];
d.prototype=g;
d.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=A;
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
for(var l=g.getContext("2d"),p=l.getImageData(0,0,c,d),A=0;
A<d;
A++)for(var q=0;
q<c;
q++){
var z=4*(Math.floor(A/b)*this.width+Math.floor(q/b)),v=4*(A*c+q);
p.data[v]=f.data[z];
p.data[v+1]=f.data[z+1];
p.data[v+2]=f.data[z+2];
p.data[v+3]=f.data[z+3]
}l.putImageData(p,0,0);
this.data=
g
},draw:function(b,c,d,f,g,l){
if(this.loaded){
var p=ig.system.scale;
g=(g?g:this.width)*p;
l=(l?l:this.height)*p;
ig.system.context.drawImage(this.data,d?d*p:0,f?f*p:0,g,l,ig.system.getDrawPos(b),ig.system.getDrawPos(c),g,l);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,f,g,l,p){
g=g?g:f;
if(this.loaded&&!(f>this.width||g>this.height)){
var A=ig.system.scale,q=Math.floor(f*A),z=Math.floor(g*A),v=l?-1:1,j=p?-1:1;
if(l||p)ig.system.context.save(),ig.system.context.scale(v,j);
ig.system.context.drawImage(this.data,
Math.floor(d*f)%this.width*A,Math.floor(d*f/this.width)*g*A,q,z,ig.system.getDrawPos(b)*v-(l?q:0),ig.system.getDrawPos(c)*j-(p?z:0),q,z);
(l||p)&&ig.system.context.restore();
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
for(var g=this.height+this.lineSpacing,l=0;
l<b.length;
l++)this.draw(b[l],c,d+l*g,f)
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
var f=ig.system.scale,g=this.widthMap[b]*f,l=(this.height-2)*f;
ig.system.context.drawImage(this.data,this.indices[b]*f,0,g,l,ig.system.getDrawPos(c),ig.system.getDrawPos(d),g,l);
return this.widthMap[b]+this.letterSpacing
},_loadMetrics:function(b){
this.height=b.height-1;
this.widthMap=[];
this.indices=
[];
for(var c=ig.getImagePixels(b,0,b.height-1,b.width,1),d=0,f=0,g=0;
g<b.width;
g++){
var l=4*g+3;
0!=c.data[l]?f++:0==c.data[l]&&f&&(this.widthMap.push(f),this.indices.push(g-f),d++,f=0)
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
}var l=new Audio(f);
d&&(l.addEventListener("canplaythrough",function A(c){
l.removeEventListener("canplaythrough",A,!1);
d(b,!0,c)
},!1),l.addEventListener("error",function(c){
d(b,!0,c)
},!1));
l.preload="auto";
l.load();
this.clips[b]=[l];
if(c)for(c=1;
c<ig.Sound.channels;
c++)g=new Audio(f),g.load(),this.clips[b].push(g);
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
var c=b.pageX,g=b.pageY;
b.touches&&(c=b.touches[0].clientX,g=b.touches[0].clientY);
this.mouse.x=(c-d)/ig.system.scale;
this.mouse.y=(g-f)/ig.system.scale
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

ig.module("impact.impact").requires("dom.ready","impact.loader","impact.system","impact.input","impact.sound").defines(function(){
ig.main=function(b,c,d,f,g,l,p){
ig.system=new ig.System(b,d,f,g,l||1);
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
var g=0;
d==b&&Math.abs(d.vel.y-c.vel.y)<d.minBounceVelocity&&(d.standing=!0,g=c.vel.x*ig.system.tick);
b=ig.game.collisionMap.trace(d.pos.x,d.pos.y,g,d==b?-f:f,d.size.x,d.size.y);
d.pos.y=b.pos.y;
d.pos.x=b.pos.x
}else ig.game.gravity&&(c.standing||0<b.vel.y)?(d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,0,-(b.pos.y+b.size.y-c.pos.y),b.size.x,b.size.y),b.pos.y=d.pos.y,0<b.bounciness&&b.vel.y>b.minBounceVelocity?b.vel.y*=-b.bounciness:(b.standing=!0,b.vel.y=0)):(d=
(b.vel.y-c.vel.y)/2,b.vel.y=-d,c.vel.y=d,g=c.vel.x*ig.system.tick,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,g,-f/2,b.size.x,b.size.y),b.pos.y=d.pos.y,b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,0,f/2,c.size.x,c.size.y),c.pos.y=b.pos.y)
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
for(var l in this.tiledef)l|0>this.lastSlope&&(this.lastSlope=l|0)
},trace:function(b,c,g,l,p,A){
var q={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},z=Math.ceil(Math.max(Math.abs(g),Math.abs(l))/this.tilesize);
if(1<z)for(var v=g/z,j=l/z,m=0;
m<z&&(v||j)&&!(this._traceStep(q,
b,c,v,j,p,A,g,l,m),b=q.pos.x,c=q.pos.y,q.collision.x&&(g=v=0),q.collision.y&&(l=j=0),q.collision.slope);
m++);
else this._traceStep(q,b,c,g,l,p,A,g,l,0);
return q
},_traceStep:function(b,c,g,l,p,A,q,z,v,j){
b.pos.x+=l;
b.pos.y+=p;
var m=0;
if(l){
var r=0<l?A:0,D=0>l?this.tilesize:0,m=Math.max(Math.floor(g/this.tilesize),0),N=Math.min(Math.ceil((g+q)/this.tilesize),this.height);
l=Math.floor((b.pos.x+r)/this.tilesize);
var F=Math.floor((c+r)/this.tilesize);
if(0<j||l==F||0>F||F>=this.width)F=-1;
if(0<=l&&l<this.width)for(var E=
m;
E<N&&!(-1!=F&&(m=this.data[E][F],1<m&&m<=this.lastSlope&&this._checkTileDef(b,m,c,g,z,v,A,q,F,E)));
E++)if(m=this.data[E][l],1==m||m>this.lastSlope||1<m&&this._checkTileDef(b,m,c,g,z,v,A,q,l,E)){
if(1<m&&m<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=m;
c=b.pos.x=l*this.tilesize-r+D;
z=0;
break
}
}if(p){
r=0<p?q:0;
p=0>p?this.tilesize:0;
m=Math.max(Math.floor(b.pos.x/this.tilesize),0);
D=Math.min(Math.ceil((b.pos.x+A)/this.tilesize),this.width);
E=Math.floor((b.pos.y+r)/this.tilesize);

N=Math.floor((g+r)/this.tilesize);
if(0<j||E==N||0>N||N>=this.height)N=-1;
if(0<=E&&E<this.height)for(l=m;
l<D&&!(-1!=N&&(m=this.data[N][l],1<m&&m<=this.lastSlope&&this._checkTileDef(b,m,c,g,z,v,A,q,l,N)));
l++)if(m=this.data[E][l],1==m||m>this.lastSlope||1<m&&this._checkTileDef(b,m,c,g,z,v,A,q,l,E)){
if(1<m&&m<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=m;
b.pos.y=E*this.tilesize-r+p;
break
}
}
},_checkTileDef:function(b,c,g,l,p,A,q,z,v,j){
var m=this.tiledef[c];
if(!m)return!1;
c=(m[2]-
m[0])*this.tilesize;
var r=(m[3]-m[1])*this.tilesize,D=m[4];
q=g+p+(0>r?q:0)-(v+m[0])*this.tilesize;
z=l+A+(0<c?z:0)-(j+m[1])*this.tilesize;
if(0<c*z-r*q){
if(0>p*-r+A*c)return D;
v=Math.sqrt(c*c+r*r);
j=r/v;
v=-c/v;
var N=q*j+z*v,m=j*N,N=v*N;
if(m*m+N*N>=p*p+A*A)return D||0.5>c*(z-A)-r*(q-p);
b.pos.x=g+p-m;
b.pos.y=l+A-N;
b.collision.slope={
x:c,y:r,nx:j,ny:v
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
trace:function(b,c,g,l){
return{
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b+g,y:c+l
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
for(var l=0;
l<d;
l++)this.preRenderedChunks[g][l]=this.preRenderChunk(l,g,l==d-1?b-l*this.chunkSize:this.chunkSize,g==f-1?c-g*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,
c,d,f){
var g=d/this.tilesize/ig.system.scale+1,l=f/this.tilesize/ig.system.scale+1,p=b*this.chunkSize/ig.system.scale%this.tilesize,A=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var q=ig.$new("canvas");
q.width=d;
q.height=f;
d=ig.system.context;
ig.system.context=q.getContext("2d");
for(f=0;
f<g;
f++)for(var z=0;
z<l;
z++)if(f+b<this.width&&z+c<this.height){
var v=this.data[z+c][f+b];

v&&this.tiles.drawTile(f*this.tilesize-p,z*this.tilesize-A,v-1,this.tilesize)
}ig.system.context=d;
return q
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
this.repeat&&(b%=this.width*this.tilesize*ig.system.scale,c%=this.height*this.tilesize*ig.system.scale);
var d=Math.max(Math.floor(b/
this.chunkSize),0),f=Math.max(Math.floor(c/this.chunkSize),0),g=Math.ceil((b+ig.system.realWidth)/this.chunkSize),l=Math.ceil((c+ig.system.realHeight)/this.chunkSize),p=this.preRenderedChunks[0].length,A=this.preRenderedChunks.length;
this.repeat||(g=Math.min(g,p),l=Math.min(l,A));
for(var q=0;
f<l;
f++){
for(var z=0,v=d;
v<g;
v++){
var j=this.preRenderedChunks[f%A][v%p],m=-b+v*this.chunkSize-z,r=-c+f*this.chunkSize-q;
ig.system.context.drawImage(j,m,r);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle=
"#f0f",ig.system.context.strokeRect(m,r,this.chunkSize,this.chunkSize));
this.repeat&&j.width<this.chunkSize&&m+j.width<ig.system.realWidth&&(z=this.chunkSize-j.width,g++)
}this.repeat&&j.height<this.chunkSize&&r+j.height<ig.system.realHeight&&(q=this.chunkSize-j.height,l++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),f=(this.scroll.y/this.tilesize).toInt(),g=this.scroll.x%this.tilesize,l=this.scroll.y%this.tilesize,p=-g-this.tilesize,g=ig.system.width+this.tilesize-
g,A=ig.system.height+this.tilesize-l,q=-1,l=-l-this.tilesize;
l<A;
q++,l+=this.tilesize){
var z=q+f;
if(z>=this.height||0>z){
if(!this.repeat)continue;
z=0<z?z%this.height:(z+1)%this.height+this.height-1
}for(var v=-1,j=p;
j<g;
v++,j+=this.tilesize){
b=v+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=0<b?b%this.width:(b+1)%this.width+this.width-1
}if(b=this.data[z][b])(c=this.anims[b-1])?c.draw(j,l):this.tiles.drawTile(j,l,b-1,this.tilesize)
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
this.updateEntities();
this.checkEntities();
for(var b=0;
b<this._deferredKill.length;
b++)this.entities.erase(this._deferredKill[b]);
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
if(!(d.type==ig.Entity.TYPE.NONE&&d.checkAgainst==ig.Entity.TYPE.NONE&&d.collides==ig.Entity.COLLIDES.NEVER))for(var f=
{

},g=Math.floor(d.pos.y/this.cellSize),l=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,p=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,A=Math.floor(d.pos.x/this.cellSize);
A<l;
A++)for(var q=g;
q<p;
q++)if(b[A])if(b[A][q]){
for(var z=b[A][q],v=0;
v<z.length;
v++)d.touches(z[v])&&!f[z[v].id]&&(f[z[v].id]=!0,ig.Entity.checkPair(d,z[v]));
z.push(d)
}else b[A][q]=[d];
else b[A]={

},b[A][q]=[d]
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
l=g.getContext("2d"),p=c.tiles.width*f,A=c.tiles.height*f,q=p/c.tilesize;
l.drawImage(c.tiles.data,0,0,p,A,0,0,q,A/c.tilesize);
l=ig.$new("canvas");
l.width=c.width*f;
l.height=c.height*f;
var z=l.getContext("2d");
ig.game.clearColor&&(z.fillStyle=ig.game.clearColor,z.fillRect(0,0,p,A));
for(A=p=0;
A<c.width;
A++)for(var v=0;
v<c.height;
v++)(p=c.data[v][A])&&z.drawImage(g,Math.floor((p-1)*f%q),Math.floor((p-1)*f/q)*f,f,f,A*f,v*f,f,f);
g=ig.$new("div");
g.className="ig_debug_map_container";
g.style.width=c.width*
f+"px";
g.style.height=c.height*f+"px";
q=ig.$new("div");
q.className="ig_debug_map_screen";
q.style.width=ig.system.width/c.tilesize*f-2+"px";
q.style.height=ig.system.height/c.tilesize*f-2+"px";
this.mapScreens[d]=q;
g.appendChild(l);
g.appendChild(q);
b.container.appendChild(g)
},afterRun:function(){
for(var b=ig.system.scale,c=0;
c<this.maps.length;
c++){
var d=this.maps[c],f=this.mapScreens[c];
if(d&&f){
var g=d.scroll.x/d.tilesize,l=d.scroll.y/d.tilesize;
d.repeat&&(g%=d.width,l%=d.height);
f.style.left=g*b+
"px";
f.style.top=l*b+"px"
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
var l=ig.$new("span");
l.className="ig_debug_legend";
l.appendChild(f);
l.appendChild(document.createTextNode(c+" ("));
l.appendChild(g);
l.appendChild(document.createTextNode("ms)"));
this.container.appendChild(l);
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
splashBackground:new ig.Image("media/graphics/splash/loadingscreen01.jpg"),splashLoadingBar:new ig.Image("media/graphics/splash/loading-bar.jpg"),loadingBarPos:{
x:160,y:350
},init:function(b,c){
this.parent(b,c);
ig.ua.mobile&&_SETTINGS.Ad.Mobile.Preroll.Enabled&&MobileAdInGamePreroll.Initialize()
},end:function(){
this.parent();
var b=0<=document.URL.indexOf("localhost")?
500:3E3;
window.setTimeout("ig.system.setGame(MyGame)",b)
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
this.splashBackground.draw(0,0);
this.splashLoadingBar.draw(this.loadingBarPos.x,this.loadingBarPos.y,0,0,this._drawStatus*this.splashLoadingBar.width,this.splashLoadingBar.height)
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

},l={

},p={

},A=0,q=!1,z=!1,v=!1;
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
v=b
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
A=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
z=!0;
q=new ig.Timer;
for(var d in c)this.initEnd(d,c,l);
for(d in l)this.initStart(d,l,b,g),this.initDelta(d,p,b,l)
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
if(!z)return!1;
if(this.delay){
if(q.delta()<this.delay)return;
this.delay=0;
q.reset()
}if(this.paused||this.complete)return!1;
var c=(q.delta()+A)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in p)this.propUpdate(property,b,g,p,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
v&&v.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in g)this.propSet(property,g,b);
A=0;
q.reset();
-1!=this.loopNum&&this.loopNum--
}else if(this.loop==ig.Tween.Loop.Reverse){
c={

};
d={

};
ig.merge(c,l);
ig.merge(d,g);
ig.merge(g,c);
ig.merge(l,d);
for(property in l)this.initDelta(property,p,b,l);
A=0;
q.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
A+=q.delta()
};
this.resume=function(){
this.paused=
!1;
q.reset()
};
this.stop=function(b){
b&&(this.loop=this.complete=this.paused=!1,A+=d,this.update());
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
resources:["media/audio/background.mp3","media/audio/background.ogg"],autoplay:"music",spritemap:{
music:{
start:0,end:17.941,loop:!0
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
c,d,f){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var l=window.innerHeight/mobileHeight,p=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*p);
$("#"+g.id).css("top",this.pos.y*l);
$("#"+g.id).css("width",this.size.x*p);
$("#"+g.id).css("height",this.size.y*l)
}else l=w/2-destW/2,p=h/2-destH/2,console.log(l,p),$("#"+g.id).css("left",l+this.pos.x*multiplier),$("#"+g.id).css("top",p+this.pos.y*
multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
f?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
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
_SETTINGS.Branding.Logo.LinkEnabled&&(console.log("logo link enabled"),this.checkClickableLayer(b,_SETTINGS.Branding.Logo.Link,!0));
console.log("branding logo spawed ...")
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==
b)return!0;
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,f){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var l=window.innerHeight/mobileHeight,p=window.innerWidth/
mobileWidth;
$("#"+g.id).css("left",this.pos.x*p);
$("#"+g.id).css("top",this.pos.y*l);
$("#"+g.id).css("width",this.size.x*p);
$("#"+g.id).css("height",this.size.y*l)
}else l=w/2-destW/2,p=h/2-destH/2,console.log(l,p),$("#"+g.id).css("left",l+this.pos.x*multiplier),$("#"+g.id).css("top",p+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
f?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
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
gravityFactor:0,logo:new ig.AnimationSheet("media/graphics/texts/btn_more_games.png",175,121),offset:{
x:40,y:10
},size:{
x:60,y:80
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
var l=window.innerHeight/mobileHeight,p=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*p);
$("#"+g.id).css("top",this.pos.y*l);
$("#"+g.id).css("width",this.size.x*p);
$("#"+g.id).css("height",this.size.y*l)
}else l=document.getElementById("game").offsetLeft,
p=document.getElementById("game").offsetTop,$("#"+g.id).css("left",l+this.pos.x*multiplier),$("#"+g.id).css("top",p+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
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
-1<this.kittyAnim&&(this.kittyImage.drawTile(ig.system.width/
2-this.kittyImage.width/8,ig.system.height/2-this.kittyImage.height/4,this.kittyAnim,218,325),this.kittyTitleImage.drawTile(ig.system.width/2-this.kittyTitleImage.width/2,ig.system.height/2+this.kittyImage.height/4+10,this.kittyAnim,380,37));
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
this.isClicking&&!this.firstClick&&"function"==typeof b.clicked&&(b.clicked(),this.firstClick=b);
this.firstClick&&!this.isReleased&&"function"==typeof b.clicking&&
b.clicking();
this.isReleased&&("function"==typeof this.firstClick.released&&this.firstClick.released(),this.firstClick=!1)
},update:function(){
if(ig.ua.mobile){
var b=window.innerHeight/mobileHeight;
this.pos.x=ig.input.mouse.x/(window.innerWidth/mobileWidth)-this.size.x/2+ig.game.screen.x;
this.pos.y=ig.input.mouse.y/b-this.size.y/2
}else this.pos.x=ig.input.mouse.x/multiplier-this.size.x/2+ig.game.screen.x,this.pos.y=ig.input.mouse.y/multiplier-this.size.y/2;
var b=null,c=-1;
for(a=this.objectArray.length-
1;
-1<a;
a--)this.objectArray[a].zIndex>c&&(c=this.objectArray[a].zIndex,b=this.objectArray[a]);
null!=b?("close"==b.name&&console.log(b),null!=this.hoveringItem&&"function"==typeof this.hoveringItem.idle&&this.hoveringItem!=b&&this.hoveringItem.idle(),this.hoveringItem=b,this.clickObject(b),this.objectArray=[]):null!=this.hoveringItem&&"function"==typeof this.hoveringItem.idle&&(this.hoveringItem.idle(),this.hoveringItem=null);
this.isClicking=ig.input.pressed("click");
if(this.isReleased=ig.input.released("click"))"function"==
typeof this.firstClick.released&&this.firstClick.released(),this.firstClick=!1;
this.clicking&&!this.firstClick&&(this.firstClick=!1)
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
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,f){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("width",this.size.x*multiplier);
$("#"+g.id).css("height",this.size.y*multiplier);
$("#"+g.id).css("position","absolute");
var l=w/2-destW/2,p=h/
2-destH/2;
w==mobileWidth?($("#"+g.id).css("left",this.pos.x),$("#"+g.id).css("top",this.pos.y)):($("#"+g.id).css("left",l+this.pos.x*multiplier),$("#"+g.id).css("top",p+this.pos.y*multiplier));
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
ig.module("game.levels.opening").requires("impact.image","game.entities.opening-kitty").defines(function(){
LevelOpening={
entities:[{
type:"EntityOpeningKitty",x:520,y:212
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.Character.zombie").requires("impact.entity").defines(function(){
EntityZombie=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/mainMenu_Zombie.png",191,213),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.addAnim("lookUp",1.2,[1]);
this.addAnim("lookAround",1.5,[1,0]);
this.currentAnim.alpha=0;
b=this.tween({
pos:this.destPos,currentAnim:{
alpha:1
}
},0.75,{
delay:0.25,easing:ig.Tween.Easing.Exponential.EaseOut,onComplete:function(){
this.title||
(this.title=ig.game.spawnEntity(EntityMainMenuTitle,this.pos.x-215,this.pos.y-480,{
mother:this,zIndex:this.zIndex+50,destPos:{
x:this.pos.x-215,y:this.pos.y-180
}
}))
}.bind(this)
});
c=this.tween({

},1.75,{
delay:0.25,onComplete:function(){
this.currentAnim===this.anims.idle&&(this.currentAnim=this.anims.lookUp);
this.currentAnim===this.anims.lookUp&&(this.currentAnim=this.anims.lookAround)
}.bind(this)
});
b.chain(c);
b.start()
}
});
EntityMainMenuTitle=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/texts/logo-game.png",
592,217),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim.alpha=0.5;
this.tween({
pos:this.destPos,currentAnim:{
alpha:1
}
},0.75,{
delay:0.25,easing:ig.Tween.Easing.Bounce.EaseOut,onComplete:function(){
this.mother.currentAnim=this.mother.anims.lookUp
}.bind(this)
}).start()
},update:function(){
this.parent();
if(11<=this.pos.y)if(this.played1){
if(15<=this.pos.y)if(this.played2){
if(19<=this.pos.y&&!this.played3){
try{
ig.game.metalDropSound.play("drop3")
}catch(b){
console.log(b)
}this.played3=
!0
}
}else this.played2=!0
}else{
try{
ig.game.metalDropSound.play("drop1")
}catch(c){
console.log(c)
}this.played1=!0
}
}
})
});
ig.baked=!0;

ig.module("game.entities.Button.button").requires("impact.entity").defines(function(){
EntityButton=ig.Entity.extend({
type:ig.Entity.TYPE.B,animSheet:null,buttonImg:null,offset:{
x:0,y:0
},size:{
x:10,y:10
},init:function(b,c,d){
this.parent(b,c,d);
this.animSheet&&(this.addAnim("idle",1,[0]),this.addAnim("clicked",1,[1]))
},idle:function(){

},clicking:function(){

},clicked:function(){
this.animSheet&&(this.currentAnim=this.anims.clicked);
if(!this.locked)try{
ig.game.buttonSound.play()
}catch(b){
console.log(b)
}
},
released:function(){

},checkOverlapWithPointer:function(b){
return b.pos.x>this.pos.x+this.size.x-0.5*b.size.x||b.pos.x<this.pos.x-0.5*b.size.x||b.pos.y>this.pos.y+this.size.y-0.5*b.size.y||b.pos.y<this.pos.y-0.5*b.size.y?!1:!0
},update:function(){
ig.game.paused&&this.ignorePause&&this.checkOverlapWithPointer(ig.game.pointer)&&ig.game.pointer.check(this);
this.parent()
},draw:function(){
!this.animSheet&&this.buttonImg&&(this.buttonImg.draw(this.pos.x-this.offset.x,this.pos.y-this.offset.y),ig.game.pointer.hoveringItem===
this&&ig.system.context.drawImage(this.buttonImg.data,0,0,this.buttonImg.width,this.buttonImg.height,-2.5+this.pos.x-this.offset.x,-2.5+this.pos.y-this.offset.y,this.buttonImg.width+5,this.buttonImg.height+5));
this.animSheet&&(ig.game.pointer.hoveringItem!==this?this.parent():this.locked?this.animSheet&&this.parent():this.buttonImg?ig.system.context.drawImage(this.buttonImg.data,0,0,this.buttonImg.width,this.buttonImg.height/2,-2.5+this.pos.x-this.offset.x,-2.5+this.pos.y-this.offset.y,this.buttonImg.width+
5,this.buttonImg.height/2+5):ig.system.context.drawImage(this.animSheet.image.data,0,0,this.animSheet.image.width,this.animSheet.image.height/2,-2.5+this.pos.x-this.offset.x,-2.5+this.pos.y-this.offset.y,this.animSheet.image.width+5,this.animSheet.image.height/2+5))
}
})
});
ig.baked=!0;

ig.module("game.entities.Dialog.dialogHelp").requires("impact.entity").defines(function(){
EntityDialogHelp=ig.Entity.extend({
background:new ig.Image("media/graphics/sprites/screen-dialog_help.png"),helpTxt:new ig.Image("media/graphics/texts/screen-dialog-help.png"),ignorePause:!0,bgAlpha:0,init:function(b,c,d){
ig.game.paused=!0;
this.parent(b,c,d);
this.mother.mother.buttonMoreGames&&ig.game.hideOverlay([this.mother.mother.buttonMoreGames.div_layer_name]);
this.size={
x:this.background.width,y:this.background.height
};

this.pos.x=ig.system.width/2-this.size.x/2;
this.destPos={
x:ig.system.width/2-this.size.x/2,y:ig.system.height/2-this.size.y/2
};
this.tween({
pos:this.destPos,bgAlpha:0.63
},0.5,{
delay:0,easing:ig.Tween.Easing.Elastic.EaseOut,onComplete:function(){

}.bind(this)
}).start()
},close:function(){
this.tween({
pos:{
y:-this.size.y
},bgAlpha:0
},0.5,{
delay:0,easing:ig.Tween.Easing.Elastic.EaseIn,onComplete:function(){
this.kill()
}.bind(this)
}).start()
},kill:function(){
ig.game.paused=!1;
this.mother.dialogHelp=null;
this.mother.mother.buttonMoreGames&&
ig.game.showOverlay([this.mother.mother.buttonMoreGames.div_layer_name]);
this.parent()
},update:function(){
this.parent();
!this.locked&&ig.input.pressed("click")&&(this.close(),this.locked=!0)
},draw:function(){
ig.system.context.fillStyle="rgba(0, 0, 0, "+this.bgAlpha+")";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
this.parent();
this.background.draw(this.pos.x,this.pos.y);
this.helpTxt.draw(this.pos.x+0.53*this.size.x/2,this.pos.y+0.17*this.size.y);
ig.system.context.font="28px herron";

ig.system.context.textAlign="center";
ig.system.context.fillStyle="#fab245";
ig.system.context.strokeStyle="#052e36";
ig.system.context.lineWidth=3.5;
var b=null,c=null;
if(b=_STRINGS.Game.Help)c=b.split("`");
if(c)for(b=0;
b<c.length;
++b)ig.system.context.strokeText(c[b],this.pos.x+0.5*this.size.x,this.pos.y+0.4*this.size.y+37*b),ig.system.context.fillText(c[b],this.pos.x+0.5*this.size.x,this.pos.y+0.4*this.size.y+37*b)
}
})
});
ig.baked=!0;

ig.module("game.entities.Button.toggle").requires("impact.entity").defines(function(){
EntityToggle=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/screen-dialog_toggle.png",42,40),init:function(b,c,d){
ig.game.sortEntitiesDeferred();
this.parent(b,c,d);
this.size={
x:this.animSheet.width,y:this.animSheet.height
};
this.addAnim("on",1,[0]);
this.addAnim("off",1,[1])
},clicked:function(){

},checkOverlapWithPointer:function(b){
return b.pos.x>this.pos.x+this.size.x-0.5*b.size.x||b.pos.x<
this.pos.x-0.5*b.size.x||b.pos.y>this.pos.y+this.size.y-0.5*b.size.y||b.pos.y<this.pos.y-0.5*b.size.y?!1:!0
},update:function(){
ig.game.paused&&this.ignorePause&&this.checkOverlapWithPointer(ig.game.pointer)&&ig.game.pointer.check(this);
this.parent()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.Dialog.dialogSetting").requires("impact.entity","game.entities.Button.toggle","game.entities.Button.button").defines(function(){
EntityDialogSetting=ig.Entity.extend({
background:new ig.Image("media/graphics/sprites/screen-dialog.png"),pauseTxt:new ig.Image("media/graphics/texts/screen-dialog-pause.png"),musicTxt:new ig.Image("media/graphics/texts/screen-dialog_music.png"),soundsTxt:new ig.Image("media/graphics/texts/screen-dialog_sounds.png"),ignorePause:!0,inGame:!1,bgAlpha:0,
setting:{
musicVolume:0.5,soundsVolume:0.5,musicToggle:!0,soundsToggle:!0
},init:function(b,c,d){
ig.game.paused=!0;
this.setting.musicVolume=ig.game.playerStats.musicVolume;
this.setting.musicToggle=ig.game.playerStats.musicToggle;
this.setting.soundsVolume=ig.game.playerStats.soundsVolume;
this.setting.soundsToggle=ig.game.playerStats.soundsToggle;
this.parent(b,c,d);
ig.game.sortEntitiesDeferred();
this.mother.mother.gameTimer&&this.mother.mother.gameTimer.pause();
this.mother.mother.matchTimer&&this.mother.mother.matchTimer.pause();

this.mother.mother.comboTimer&&this.mother.mother.comboTimer.pause();
this.mother.mother.overlayTimer&&this.mother.mother.overlayTimer.pause();
this.mother.mother.massacreTimer&&this.mother.mother.massacreTimer.pause();
this.mother.mother.freezeTimer&&this.mother.mother.freezeTimer.pause();
c=0;
for(b=ig.game.getEntitiesByType(EntityItem);
c<b.length;
++c)b[c].killTimer&&b[c].killTimer.pause();
c=0;
for(b=ig.game.getEntitiesByType(EntityTextCombo);
c<b.length;
++c)b[c].drawTimer&&b[c].drawTimer.pause(),b[c].killTimer&&
b[c].killTimer.pause();
this.mother.mother.buttonMoreGames&&ig.game.hideOverlay([this.mother.mother.buttonMoreGames.div_layer_name]);
this.size={
x:this.background.width,y:this.background.height
};
this.pos.x=ig.system.width/2-this.size.x/2;
this.destPos={
x:ig.system.width/2-this.size.x/2,y:ig.system.height/2-this.size.y/2
};
b=this.tween({
pos:this.destPos,bgAlpha:0.63
},0.5,{
delay:0,easing:ig.Tween.Easing.Elastic.EaseOut,onComplete:function(){

}.bind(this)
});
this.musicVolumeBox||(this.musicVolumeBox=ig.game.spawnEntity(EntityMusicVolumeBox,
this.pos.x+0.35*this.size.x,this.pos.y+0.335*this.size.y,{
mother:this,zIndex:this.zIndex+50,ignorePause:this.ignorePause
}));
this.soundsVolumeBox||(this.soundsVolumeBox=ig.game.spawnEntity(EntitySoundsVolumeBox,this.pos.x+0.35*this.size.x,this.pos.y+0.49*this.size.y,{
mother:this,zIndex:this.zIndex+50,ignorePause:this.ignorePause
}));
this.toggleMusic||(this.toggleMusic=ig.game.spawnEntity(EntityToggleMusic,this.pos.x+0.35*this.size.x,this.pos.y+0.335*this.size.y,{
mother:this,zIndex:this.zIndex+50,ignorePause:this.ignorePause
}));

this.toggleSounds||(this.toggleSounds=ig.game.spawnEntity(EntityToggleSounds,this.pos.x+0.35*this.size.x,this.pos.y+0.49*this.size.y,{
mother:this,zIndex:this.zIndex+50,ignorePause:this.ignorePause
}));
this.buttonContinue||(this.buttonContinue=ig.game.spawnEntity(EntityDialogContinueButton,this.pos.x+0.35*this.size.x,this.pos.y+0.49*this.size.y,{
mother:this,zIndex:this.zIndex+50,ignorePause:this.ignorePause
}));
this.isGame&&!this.buttonHome&&(this.buttonHome=ig.game.spawnEntity(EntityDialogHomeButton,
this.pos.x+0.35*this.size.x,this.pos.y+0.49*this.size.y,{
mother:this,zIndex:this.zIndex+50,ignorePause:this.ignorePause
}));
b.start()
},close:function(b){
b?ig.game.submitStats():(ig.game.playerStats.musicVolume=this.setting.musicVolume,ig.game.playerStats.musicToggle=this.setting.musicToggle,ig.game.playerStats.soundsVolume=this.setting.soundsVolume,ig.game.playerStats.soundsToggle=this.setting.soundsToggle);
ig.game.updateAudio();
this.musicVolumeBox&&(this.musicVolumeBox.locked=!0);
this.soundsVolumeBox&&
(this.soundsVolumeBox.locked=!0);
this.toggleMusic&&(this.toggleMusic.locked=!0);
this.toggleSounds&&(this.toggleSounds.locked=!0);
this.buttonHome&&(this.buttonHome.locked=!0);
this.buttonContinue&&(this.buttonContinue.locked=!0);
this.tween({
pos:{
y:-this.size.y
},bgAlpha:0
},0.5,{
delay:0,easing:ig.Tween.Easing.Elastic.EaseIn,onComplete:function(){
this.kill()
}.bind(this)
}).start()
},kill:function(){
this.musicVolumeBox&&this.musicVolumeBox.kill();
this.musicVolumeBox=null;
this.soundsVolumeBox&&this.soundsVolumeBox.kill();

this.soundsVolumeBox=null;
this.toggleMusic&&this.toggleMusic.kill();
this.toggleMusic=null;
this.toggleSounds&&this.toggleSounds.kill();
this.toggleSounds=null;
this.buttonHome&&this.buttonHome.kill();
this.buttonHome=null;
this.buttonContinue&&this.buttonContinue.kill();
this.buttonContinue=null;
ig.game.paused=!1;
this.mother.dialogSetting=null;
this.mother.mother.buttonMoreGames&&ig.game.showOverlay([this.mother.mother.buttonMoreGames.div_layer_name]);
this.parent();
if(this.home)ig.game.pointer.kill(),ig.game.pointer=
null,ig.game.director.jumpTo(LevelMainMenu);
else{
this.mother.mother.gameTimer&&this.mother.mother.gameTimer.unpause();
this.mother.mother.matchTimer&&this.mother.mother.matchTimer.unpause();
this.mother.mother.comboTimer&&this.mother.mother.comboTimer.unpause();
this.mother.mother.overlayTimer&&this.mother.mother.overlayTimer.unpause();
this.mother.mother.massacreTimer&&this.mother.mother.massacreTimer.unpause();
this.mother.mother.freezeTimer&&this.mother.mother.freezeTimer.unpause();
for(var b=0,c=ig.game.getEntitiesByType(EntityItem);
b<
c.length;
++b)c[b].killTimer&&c[b].killTimer.unpause();
b=0;
for(c=ig.game.getEntitiesByType(EntityTextCombo);
b<c.length;
++b)c[b].drawTimer&&c[b].drawTimer.unpause(),c[b].killTimer&&c[b].killTimer.unpause()
}
},update:function(){
this.parent();
this.musicVolumeBox&&(this.musicVolumeBox.pos.x=this.pos.x+0.275*this.size.x,this.musicVolumeBox.pos.y=this.pos.y+0.335*this.size.y);
this.soundsVolumeBox&&(this.soundsVolumeBox.pos.x=this.pos.x+0.275*this.size.x,this.soundsVolumeBox.pos.y=this.pos.y+0.5*this.size.y);

this.toggleMusic&&(this.toggleMusic.pos.x=this.pos.x+0.77*this.size.x,this.toggleMusic.pos.y=this.pos.y+0.34*this.size.y);
this.toggleSounds&&(this.toggleSounds.pos.x=this.pos.x+0.77*this.size.x,this.toggleSounds.pos.y=this.pos.y+0.51*this.size.y);
this.isGame?(this.buttonHome&&(this.buttonHome.pos.x=this.pos.x+0.58*this.size.x,this.buttonHome.pos.y=this.pos.y+0.75*this.size.y),this.buttonContinue&&(this.buttonContinue.pos.x=this.pos.x+0.18*this.size.x,this.buttonContinue.pos.y=this.pos.y+0.75*this.size.y)):
this.buttonContinue&&(this.buttonContinue.pos.x=this.pos.x+0.5*this.size.x-0.5*this.buttonContinue.size.x,this.buttonContinue.pos.y=this.pos.y+0.75*this.size.y)
},draw:function(){
ig.system.context.fillStyle="rgba(0, 0, 0, "+this.bgAlpha+")";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
this.parent();
this.background.draw(this.pos.x,this.pos.y);
this.pauseTxt.draw(this.pos.x+0.415*this.size.x/2,this.pos.y+0.1775*this.size.y);
this.musicTxt.draw(this.pos.x+0.065*this.size.x,this.pos.y+
0.396*this.size.y);
this.soundsTxt.draw(this.pos.x+0.063*this.size.x,this.pos.y+0.54*this.size.y)
}
});
EntityMusicVolumeBox=ig.Entity.extend({
background:new ig.Image("media/graphics/sprites/screen-dialog_volumeBar.png"),pointer:new ig.Image("media/graphics/sprites/screen-dialog_eyeBall.png"),init:function(b,c,d){
ig.game.sortEntitiesDeferred();
this.parent(b,c,d);
this.size={
x:this.background.width,y:this.background.height
};
this.volume=ig.game.playerStats.musicVolume
},idle:function(){

},clicking:function(){
!this.locked&&
ig.game.pointer.firstClick===this&&(this.volume=(ig.game.pointer.pos.x-this.pos.x)/this.size.x,0.01>=this.volume&&(this.volume=0.01),0.99<=this.volume&&(this.volume=0.99),ig.game.playerStats.musicToggle=!0,ig.game.playerStats.musicVolume=this.volume,ig.game.updateAudio())
},released:function(){
ig.game.pointer.firstClick=!1
},clicked:function(){

},checkOverlapWithPointer:function(b){
return b.pos.x>this.pos.x+this.size.x-0.5*b.size.x||b.pos.x<this.pos.x-0.5*b.size.x||b.pos.y>this.pos.y+this.size.y-0.5*
b.size.y||b.pos.y<this.pos.y-0.5*b.size.y?!1:!0
},update:function(){
ig.game.paused&&this.ignorePause&&this.checkOverlapWithPointer(ig.game.pointer)&&ig.game.pointer.check(this);
this.parent()
},draw:function(){
this.parent();
this.background.draw(this.pos.x,this.pos.y);
this.pointer.draw(this.pos.x+ig.game.playerStats.musicVolume*(this.size.x-this.pointer.width)/this.size.x*this.size.x,this.pos.y+0.5*this.size.y-0.5*this.pointer.height)
}
});
EntityToggleMusic=EntityToggle.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/screen-dialog_toggle.png",
42,40),init:function(b,c,d){
ig.game.sortEntitiesDeferred();
this.parent(b,c,d)
},clicked:function(){
this.locked||(ig.game.playerStats.musicToggle=!ig.game.playerStats.musicToggle,ig.game.updateAudio())
},update:function(){
this.parent();
this.currentAnim=ig.game.playerStats.musicToggle?this.anims.on:this.anims.off
}
});
EntitySoundsVolumeBox=ig.Entity.extend({
background:new ig.Image("media/graphics/sprites/screen-dialog_volumeBar.png"),pointer:new ig.Image("media/graphics/sprites/screen-dialog_eyeBall.png"),
init:function(b,c,d){
ig.game.sortEntitiesDeferred();
this.parent(b,c,d);
this.size={
x:this.background.width,y:this.background.height
};
this.volume=ig.game.playerStats.soundsVolume
},idle:function(){

},clicking:function(){
!this.locked&&ig.game.pointer.firstClick===this&&(this.volume=(ig.game.pointer.pos.x-this.pos.x)/this.size.x,0.01>=this.volume&&(this.volume=0.01),0.99<=this.volume&&(this.volume=0.99),ig.game.playerStats.soundsVolume=this.volume,ig.game.playerStats.soundsToggle=!0,ig.game.updateAudio())
},
released:function(){
ig.game.pointer.firstClick=!1;
try{
ig.game.sampleSound.stop()
}catch(b){
console.log(b)
}
},clicked:function(){
if(!this.locked)try{
ig.game.sampleSound.play()
}catch(b){
console.log(b)
}
},checkOverlapWithPointer:function(b){
return b.pos.x>this.pos.x+this.size.x-0.5*b.size.x||b.pos.x<this.pos.x-0.5*b.size.x||b.pos.y>this.pos.y+this.size.y-0.5*b.size.y||b.pos.y<this.pos.y-0.5*b.size.y?!1:!0
},update:function(){
ig.game.paused&&this.ignorePause&&this.checkOverlapWithPointer(ig.game.pointer)&&
ig.game.pointer.check(this);
this.parent()
},draw:function(){
this.parent();
this.background.draw(this.pos.x,this.pos.y);
this.pointer.draw(this.pos.x+ig.game.playerStats.soundsVolume*(this.size.x-this.pointer.width)/this.size.x*this.size.x,this.pos.y+0.5*this.size.y-0.5*this.pointer.height)
}
});
EntityToggleSounds=EntityToggle.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/screen-dialog_toggle.png",42,40),init:function(b,c,d){
ig.game.sortEntitiesDeferred();
this.parent(b,c,d)
},clicked:function(){
this.locked||
(ig.game.playerStats.soundsToggle=!ig.game.playerStats.soundsToggle,ig.game.updateAudio())
},update:function(){
this.parent();
this.currentAnim=ig.game.playerStats.soundsToggle?this.anims.on:this.anims.off
}
});
EntityDialogContinueButton=EntityButton.extend({
animSheet:new ig.AnimationSheet("media/graphics/texts/button-continue.png",103,39),offset:{
x:0,y:0
},size:{
x:103,y:39
},clicked:function(){
this.parent();
this.locked||(this.mother.close(!0),this.locked=!0)
}
})
});
ig.baked=!0;

ig.module("game.entities.Dialog.dialogHighScores").requires("impact.entity").defines(function(){
EntityDialogHighScores=ig.Entity.extend({
background:new ig.Image("media/graphics/sprites/screen-dialog_help.png"),ignorePause:!0,bgAlpha:0,init:function(b,c,d){
ig.game.paused=!0;
this.parent(b,c,d);
this.mother.mother.buttonMoreGames&&ig.game.hideOverlay([this.mother.mother.buttonMoreGames.div_layer_name]);
this.size={
x:this.background.width,y:this.background.height
};
this.pos.x=ig.system.width/2-this.size.x/
2;
this.destPos={
x:ig.system.width/2-this.size.x/2,y:ig.system.height/2-this.size.y/2
};
this.tween({
pos:this.destPos,bgAlpha:0.63
},0.5,{
delay:0,easing:ig.Tween.Easing.Elastic.EaseOut,onComplete:function(){

}.bind(this)
}).start()
},close:function(){
this.tween({
pos:{
y:-this.size.y
},bgAlpha:0
},0.5,{
delay:0,easing:ig.Tween.Easing.Elastic.EaseIn,onComplete:function(){
this.kill()
}.bind(this)
}).start()
},kill:function(){
ig.game.paused=!1;
this.mother.dialogHighScores=null;
this.mother.mother.buttonMoreGames&&ig.game.showOverlay([this.mother.mother.buttonMoreGames.div_layer_name]);

this.parent()
},update:function(){
this.parent();
!this.locked&&ig.input.pressed("click")&&(this.close(),this.locked=!0)
},draw:function(){
ig.system.context.fillStyle="rgba(0, 0, 0, "+this.bgAlpha+")";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
this.parent();
this.background.draw(this.pos.x,this.pos.y);
var b=36,c=" "+_STRINGS.Game.HighScores,d=b;
ig.system.context.save();
ig.system.context.shadowBlur=1.5*d;
ig.system.context.shadowColor="#000000";
ig.system.context.font=b+"px herron";

ig.system.context.textAlign="center";
ig.system.context.fillStyle="#fab245";
ig.system.context.strokeStyle="#052e36";
ig.system.context.lineWidth=0.125*b;
ig.system.context.strokeText(c,this.pos.x+0.5*this.size.x,this.pos.y+0.3*this.size.y);
ig.system.context.fillText(c,this.pos.x+0.5*this.size.x,this.pos.y+0.3*this.size.y);
ig.system.context.restore();
b=26;
ig.system.context.font=b+"px herron";
ig.system.context.textAlign="center";
ig.system.context.fillStyle="#fab245";
ig.system.context.strokeStyle="#052e36";

ig.system.context.lineWidth=0.125*b;
d=1.5;
c=_STRINGS.Game.Kill+": "+ig.game.playerStats.highZombie;
ig.system.context.strokeText(c,this.pos.x+0.5*this.size.x,this.pos.y+0.4*this.size.y+d*(b+2));
ig.system.context.fillText(c,this.pos.x+0.5*this.size.x,this.pos.y+0.4*this.size.y+d*(b+2));
d+=1.5;
c=_STRINGS.Game.PowerUps+": "+ig.game.playerStats.highPowerUp;
ig.system.context.strokeText(c,this.pos.x+0.5*this.size.x,this.pos.y+0.4*this.size.y+d*(b+2));
ig.system.context.fillText(c,this.pos.x+0.5*this.size.x,
this.pos.y+0.4*this.size.y+d*(b+2));
d+=1.5;
c=_STRINGS.Game.HighestCombo+": "+ig.game.playerStats.highCombo;
ig.system.context.strokeText(c,this.pos.x+0.5*this.size.x,this.pos.y+0.4*this.size.y+d*(b+2));
ig.system.context.fillText(c,this.pos.x+0.5*this.size.x,this.pos.y+0.4*this.size.y+d*(b+2));
d+=1.75;
c=_STRINGS.Game.Score+": "+ig.game.playerStats.highScore;
ig.system.context.strokeText(c,this.pos.x+0.5*this.size.x,this.pos.y+0.4*this.size.y+d*(b+2));
ig.system.context.fillText(c,this.pos.x+0.5*this.size.x,
this.pos.y+0.4*this.size.y+d*(b+2))
}
})
});
ig.baked=!0;

ig.module("game.entities.mainMenuBrain").requires("impact.entity","game.entities.Character.zombie","game.entities.Button.button","game.entities.button-more-games","game.entities.Dialog.dialogHelp","game.entities.Dialog.dialogSetting","game.entities.Dialog.dialogHighScores","game.entities.pointer-selector").defines(function(){
EntityMainMenuBrain=ig.Entity.extend({
zIndex:100,bgAlpha:1,ignorePause:!0,init:function(b,c,d){
for(this.parent(b,c,d);
ig.game.getEntitiesByType(EntityPointerSelector)[0];
)ig.game.getEntitiesByType(EntityPointerSelector)[0].kill();
ig.game.pointer||
(ig.game.pointer=ig.game.spawnEntity(EntityPointerSelector,25,25))
},ready:function(){
this.buttonPlay||(this.buttonPlay=ig.game.spawnEntity(EntityMainMenuPlay,158,228,{
mother:this,zIndex:this.zIndex+50
}));
this.buttonMoreGames||(this.buttonMoreGames=ig.game.spawnEntity(EntityButtonMoreGames,430,260,{
mother:this,zIndex:this.zIndex+50,div_layer_name:"more-games"
}));
this.zombie||(this.zombie=ig.game.spawnEntity(EntityZombie,243,278,{
mother:this,zIndex:this.zIndex+100,destPos:{
x:243,y:203
}
}));
this.buttonHelp||
(this.buttonHelp=ig.game.spawnEntity(EntityMainMenuButtonHelp,46,345,{
mother:this,zIndex:this.zIndex+100
}));
this.buttonSetting||(this.buttonSetting=ig.game.spawnEntity(EntityMainMenuButtonSetting,495,325,{
mother:this,zIndex:this.zIndex+100
}));
this.buttonHighScores||(this.buttonHighScores=ig.game.spawnEntity(EntityMainMenuButtonHighscores,165,375,{
mother:this,zIndex:this.zIndex+50
}))
},startGame:function(){
this.locked=!0;
this.buttonPlay&&(this.buttonPlay.locked=!0);
this.buttonMoreGames&&(this.buttonMoreGames.locked=
!0);
this.buttonAboutUs&&(this.buttonAboutUs.locked=!0);
this.buttonSetting&&(this.buttonSetting.locked=!0)
},draw:function(){
ig.game.paused||(this.locked?1>this.bgAlpha?this.bgAlpha+=0.04:(ig.game.pointer&&(ig.game.pointer.kill(),ig.game.pointer=null),ig.game.director.jumpTo(LevelGame)):0.02<this.bgAlpha&&(this.bgAlpha-=0.02));
ig.system.context.fillStyle="rgba(01, 23, 45, "+this.bgAlpha+")";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
this.parent()
}
});
EntityMainMenuPlay=EntityButton.extend({
buttonImg:new ig.Image("media/graphics/sprites/button-play.png"),
offset:{
x:20,y:10
},size:{
x:70,y:140
},clicked:function(){
if(!this.locked){
try{
ig.game.tombButtonSound.play()
}catch(b){
console.log(b)
}this.mother.startGame()
}
}
});
EntityMainMenuButtonHelp=EntityButton.extend({
buttonImg:new ig.Image("media/graphics/sprites/button-help.png"),offset:{
x:20,y:0
},size:{
x:80,y:100
},clicked:function(){
if(!this.locked){
try{
ig.game.tombButtonSound.play()
}catch(b){
console.log(b)
}this.dialogHelp||(this.dialogHelp=ig.game.spawnEntity(EntityDialogHelp,0,0,{
mother:this,zIndex:this.zIndex+
100
}))
}
}
});
EntityMainMenuButtonSetting=EntityButton.extend({
buttonImg:new ig.Image("media/graphics/sprites/button-setting.png"),offset:{
x:90,y:20
},size:{
x:100,y:100
},clicked:function(){
if(!this.locked){
try{
ig.game.tombButtonSound.play()
}catch(b){
console.log(b)
}this.dialogSetting||(this.dialogSetting=ig.game.spawnEntity(EntityDialogSetting,0,0,{
mother:this,zIndex:this.zIndex+100
}))
}
}
});
EntityMainMenuButtonHighscores=EntityButton.extend({
buttonImg:new ig.Image("media/graphics/sprites/button-leader-board.png"),
offset:{
x:10,y:10
},size:{
x:100,y:80
},clicked:function(){
if(!this.locked){
try{
ig.game.tombButtonSound.play()
}catch(b){
console.log(b)
}this.dialogHighScores||(this.dialogHighScores=ig.game.spawnEntity(EntityDialogHighScores,0,0,{
mother:this,zIndex:this.zIndex+100
}))
}
}
})
});
ig.baked=!0;

ig.module("game.levels.mainMenu").requires("impact.image","game.entities.mainMenuBrain").defines(function(){
LevelMainMenu={
entities:[{
type:"EntityMainMenuBrain",x:-50,y:-50
}],layer:[{
name:"background",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/MainMenu.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,
46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,
184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,
308,309,310,311,312,313,314,315,316,317,318,319,320],[321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400],[401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420,421,422,423,424,425,426,427,428,429,430,431,
432,433,434,435,436,437,438,439,440],[441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520],[521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540,541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,
556,557,558,559,560],[561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640],[641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660,661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,
680],[681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760],[761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780,781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800],[801,802,803,
804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880],[881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900,901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920],[921,922,923,924,925,926,927,
928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1E3],[1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020,1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040],[1041,
1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120],[1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140,1141,
1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160],[1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelMainMenuResources=[new ig.Image("media/graphics/backgrounds/MainMenu.jpg")]
});
ig.baked=!0;

ig.module("game.entities.Character.bird").requires("impact.entity").defines(function(){
EntityBird=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/bird.png",112,104),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1/6,[0,1,2,3,3,3,3,3,3,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0])
}
})
});
ig.baked=!0;

ig.module("game.entities.Character.clock").requires("impact.entity").defines(function(){
EntityClock=ig.Entity.extend({
clock:new ig.Image("media/graphics/sprites/clock-1.png"),rope:new ig.Image("media/graphics/sprites/rope.png"),animSheet:new ig.AnimationSheet("media/graphics/sprites/clock-1.png",96,96),size:{
x:96,y:96
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.timer||(this.timer=ig.game.spawnEntity(EntityClockTimer,this.pos.x+0.5*this.size.x,this.pos.y+0.5*this.size.y,
{
mother:this,zIndex:this.zIndex+50
}))
},draw:function(){
this.parent();
this.rope.draw(this.pos.x+15,this.pos.y-20)
}
});
EntityClockTimer=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/clock-2.png",19,65),size:{
x:19,y:65
},init:function(b,c,d){
ig.game.sortEntitiesDeferred();
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.pos.x-=0.5*this.size.x;
this.pos.y-=0.5*this.size.y
},update:function(){
this.parent();
this.currentAnim.angle=(360*(this.mother.mother.gameTimer.delta()/this.mother.mother.maxTimer)).toRad()
},
draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.Effect.itemEffect").requires("impact.entity").defines(function(){
EntityItemEffect=ig.Entity.extend({
init:function(b,c,d){
this.parent(b,c,d);
this.animSheet&&(this.size.x=this.animSheet.width,this.size.y=this.animSheet.height,this.pos.x-=0.5*this.size.x,this.pos.y-=0.5*this.size.y)
},update:function(){
this.parent();
this.currentAnim&&this.currentAnim.loopCount&&this.kill()
},draw:function(){
this.parent()
}
});
EntityExplosion1=EntityItemEffect.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/explosion1.png",80,
80),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.125,[0,1,2,3,4,5],!0);
try{
ig.game.bombSound.play()
}catch(f){
console.log(f)
}
}
});
EntityExplosion2=EntityItemEffect.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/explosion2.png",120,120),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.125,[0,1,2,3,4,5],!0)
}
});
EntityExplosion3=EntityItemEffect.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/explosion3.png",200,200),init:function(b,c,d){
this.parent(b,
c,d);
this.addAnim("idle",0.125,[0,1,2,3,4,5],!0)
}
});
EntityBreak1=EntityItemEffect.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/break1.png",160,160),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.125,[0,1,2,3,4,5,6,7,6,5,4,3,2,1,0],!0)
}
});
EntityBreak2=EntityItemEffect.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/break2.png",160,160),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.125,[0,1,2,3,4,5],!0)
}
});
EntityBreak3=EntityItemEffect.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/break3.png",
160,160),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.125,[0,1,2,3,4,5],!0)
}
});
EntitySmoke1=EntityItemEffect.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/smoke1.png",200,200),offset:{
x:0,y:50
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.125,[0,1,2,3,4,5,6,7,8,9],!0);
try{
ig.game.steamSound.play()
}catch(f){
console.log(f)
}
}
});
EntitySmoke2=EntityItemEffect.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/smoke2.png",160,160),init:function(b,
c,d){
this.parent(b,c,d);
this.addAnim("idle",0.125,[0,1,2,3,4,5],!0);
try{
ig.game.steamSound.play()
}catch(f){
console.log(f)
}
}
});
EntityLine1=EntityItemEffect.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/line1.png",160,240),offset:{
x:0,y:50
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0,1,2,3,4,5,6,7,8],!0);
try{
ig.game.electricSound.play()
}catch(f){
console.log(f)
}
}
});
EntityLine2=EntityItemEffect.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/line2.png",
160,160),offset:{
x:0,y:10
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0,1,2,3,4,5],!0);
try{
ig.game.electricSound.play()
}catch(f){
console.log(f)
}
}
});
EntityGun1=EntityItemEffect.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/gun1.png",160,160),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.125,[0,1,2,3,4,5],!0)
}
});
EntityGun2=EntityItemEffect.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/gun2.png",160,160),init:function(b,c,d){
this.parent(b,
c,d);
this.addAnim("idle",0.125,[0,1,2,3,4,5],!0)
}
});
EntityDagger1=EntityItemEffect.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/dagger1.png",160,160),offset:{
x:0,y:30
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.125,[0,1,2,3,4,5,4,3,2,1,0],!0);
try{
ig.game.axeChopSound.play("chop1")
}catch(f){
console.log(f)
}
}
});
EntityDagger2=EntityItemEffect.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/dagger2.png",100,100),init:function(b,c,d){
this.parent(b,c,
d);
this.addAnim("idle",0.0625,[0,1,2,3,4,5,6,7],!0);
try{
ig.game.axeChopSound.play("chop2")
}catch(f){
console.log(f)
}
}
});
EntityDagger3=EntityItemEffect.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/dagger3.png",100,100),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.03125,[0,1,2,3,4,5,6,7,99,99,99,8,9,10,11,12,13,14,15,99,99,99,16,17,18,19,20,21,22,23,99,99,99,24,25,26,27,28,29,30,31],!0)
}
});
EntityFreeze1=EntityItemEffect.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/freeze1.png",
160,160),offset:{
x:0,y:25
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.125,[0,1,2,3,4,5],!0)
}
});
EntityFreeze2=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/freeze2.png",160,160),offset:{
x:-5,y:10
},freezeTimer:10,init:function(b,c,d){
ig.game.sortEntitiesDeferred();
this.parent(b,c,d);
this.addAnim("idle",0.125,[9,8,7,6,5,4,3,2,1,0],!0);
this.addAnim("die",0.125,[0,1,2,3,4,5,6,7,8,9],!0);
this.size.x=this.animSheet.width;
this.size.y=this.animSheet.height;
this.pos.x-=
0.5*this.size.x;
this.pos.y-=0.5*this.size.y;
try{
ig.game.starSound.play()
}catch(f){
console.log(f)
}
},move:function(){
this.tween1=this.tween({
pos:{
y:this.mother.mother.clock.pos.y+0.5*this.mother.mother.clock.size.y-0.5*this.size.y
},currentAnim:{
angle:2*Math.PI
}
},0.75,{
delay:0,onComplete:function(){
this.zIndex+=100;
ig.game.sortEntitiesDeferred()
}.bind(this)
}).start();
this.tween2=this.tween({
pos:{
x:this.mother.mother.clock.pos.x+0.5*this.mother.mother.clock.size.x-0.5*this.size.x
}
},0.75,{
delay:0,easing:ig.Tween.Easing.Sinusoidal.EaseOut,
onComplete:function(){
this.currentAnim=this.anims.die.rewind();
try{
ig.game.starSound.play()
}catch(b){
cosole.log(b)
}
}.bind(this)
}).start()
},update:function(){
this.parent();
this.currentAnim===this.anims.idle&&0===this.currentAnim.tile&&!this.locked&&(this.locked=!0,this.move());
this.currentAnim===this.anims.die&&(this.locked||(this.locked=!0),9===this.currentAnim.tile&&this.kill())
}
})
});
ig.baked=!0;

ig.module("game.entities.Character.item").requires("impact.entity","game.entities.Effect.itemEffect").defines(function(){
EntityItem=ig.Entity.extend({
type:ig.Entity.TYPE.B,itemObject:[{
animSheet:new ig.AnimationSheet("media/graphics/sprites/tiles/cyan-frame.png",48,48),frameArray:[0,1,2,3,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],loop:!1,canChain:!0
},{
animSheet:new ig.AnimationSheet("media/graphics/sprites/tiles/green-frame.png",48,48),frameArray:[0,0,0,0,1,2,3,4,0,0,0,0,0,0,0,0,0,0,0,0,0,0],loop:!1,canChain:!0
},
{
animSheet:new ig.AnimationSheet("media/graphics/sprites/tiles/orange-frame.png",48,48),frameArray:[0,0,0,0,0,0,0,0,1,2,3,0,0,0,0,0,0,0,0,0,0,0],loop:!1,canChain:!0
},{
animSheet:new ig.AnimationSheet("media/graphics/sprites/tiles/pink-frame.png",48,48),frameArray:[0,0,0,0,0,0,0,0,0,0,0,1,2,3,0,0,0,0,0,0,0,0],loop:!1,canChain:!0
},{
animSheet:new ig.AnimationSheet("media/graphics/sprites/tiles/purple-frame.png",48,48),frameArray:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,2,3,0,0,0,0,0],loop:!1,canChain:!0
},{
animSheet:new ig.AnimationSheet("media/graphics/sprites/tiles/white-frame.png",
48,48),frameArray:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,2,0,0,0],loop:!1,canChain:!0
},{
animSheet:new ig.AnimationSheet("media/graphics/sprites/tiles/yellow-frame.png",48,48),frameArray:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,2,0],loop:!1,canChain:!0
},{
animSheet:new ig.AnimationSheet("media/graphics/sprites/tiles/bomb.png",48,48),frameArray:[0],loop:!1,canChain:!0
},{
animSheet:new ig.AnimationSheet("media/graphics/sprites/tiles/mega-bomb.png",48,48),frameArray:[0],loop:!1,canChain:!0
},{
animSheet:new ig.AnimationSheet("media/graphics/sprites/tiles/nuke-bomb.png",
48,48),frameArray:[0],loop:!1,canChain:!0
},{
animSheet:new ig.AnimationSheet("media/graphics/sprites/tiles/break-1.png",48,48),frameArray:[0],loop:!1,canChain:!0
},{
animSheet:new ig.AnimationSheet("media/graphics/sprites/tiles/break-2.png",48,48),frameArray:[0],loop:!1,canChain:!0
},{
animSheet:new ig.AnimationSheet("media/graphics/sprites/tiles/break-3.png",48,48),frameArray:[0],loop:!1,canChain:!0
},{
animSheet:new ig.AnimationSheet("media/graphics/sprites/tiles/cyan-explosion.png",48,48),frameArray:[0],
loop:!1,canChain:!0
},{
animSheet:new ig.AnimationSheet("media/graphics/sprites/tiles/green-explosion.png",48,48),frameArray:[0],loop:!1,canChain:!0
},{
animSheet:new ig.AnimationSheet("media/graphics/sprites/tiles/orange-explosion.png",48,48),frameArray:[0],loop:!1,canChain:!0
},{
animSheet:new ig.AnimationSheet("media/graphics/sprites/tiles/pink-explosion.png",48,48),frameArray:[0],loop:!1,canChain:!0
},{
animSheet:new ig.AnimationSheet("media/graphics/sprites/tiles/purple-explosion.png",48,48),frameArray:[0],
loop:!1,canChain:!0
},{
animSheet:new ig.AnimationSheet("media/graphics/sprites/tiles/white-explosion.png",48,48),frameArray:[0],loop:!1,canChain:!0
},{
animSheet:new ig.AnimationSheet("media/graphics/sprites/tiles/yellow-explosion.png",48,48),frameArray:[0],loop:!1,canChain:!0
},{
animSheet:new ig.AnimationSheet("media/graphics/sprites/tiles/diagonal.png",48,48),frameArray:[0],loop:!1,canChain:!0
},{
animSheet:new ig.AnimationSheet("media/graphics/sprites/tiles/horizontal.png",48,48),frameArray:[0],loop:!1,
canChain:!0
},{
animSheet:new ig.AnimationSheet("media/graphics/sprites/tiles/vertical.png",48,48),frameArray:[0],loop:!1,canChain:!0
},{
animSheet:new ig.AnimationSheet("media/graphics/sprites/tiles/three-rows-on-the-left.png",48,48),frameArray:[0],loop:!1,canChain:!0
},{
animSheet:new ig.AnimationSheet("media/graphics/sprites/tiles/three-rows-on-the-right.png",48,48),frameArray:[0],loop:!1,canChain:!0
},{
animSheet:new ig.AnimationSheet("media/graphics/sprites/tiles/dagger.png",48,48),frameArray:[0],loop:!1,
canChain:!1
},{
animSheet:new ig.AnimationSheet("media/graphics/sprites/tiles/freeze-time.png",48,48),frameArray:[0],loop:!1,canChain:!1
}],posOffset:3,offset:{
x:1,y:1
},gridCoords:{
x:0,y:0
},isDragging:!1,isUpdated:!1,isMatched:!1,init:function(b,c,d){
0>=this.gridCoords.x&&(this.gridCoords.x=0);
0>=this.gridCoords.y&&(this.gridCoords.y=0);
this.parent(b,c,d);
this.size.x-=2*this.offset.x;
this.size.y-=2*this.offset.y;
this.pos.x+=this.posOffset;
this.pos.y+=this.posOffset;
this.animSheet=this.itemObject[this.item].animSheet;

this.addAnim("idle",1,[0],!0);
this.addAnim("look",3/this.itemObject[this.item].frameArray.length,this.itemObject[this.item].frameArray,!this.itemObject[this.item].loop);
this.currentAnim=this.anims.idle;
this.mother.amount[this.originalID]++;
7<=this.item&&this.mother.powerUpsSpawned++
},clicked:function(){
if(this.mother.inMassacreMode&&!ig.game.paused&&(ig.ua.mobile&&(!this.mother.hovering||0>this.mother.hovering||7<=this.mother.hovering&&25==!this.mother.hovering?this.mother.canSelect=!1:this.mother.confirmHovering?
this.mother.confirmHovering!==this.item||this.mother.confirmHovering!==this.mother.hovering?(this.mother.confirmHovering=this.item,this.mother.canSelect=!1):this.mother.canSelect=this.mother.confirmHovering==this.item&&this.mother.confirmHovering==this.mother.hovering?!0:!1:(this.mother.confirmHovering=this.item,this.mother.canSelect=!1)),this.mother.canSelect)){
if(25===this.item){
this.mother.isFinishedChecking=!0;
this.mother.setDrawOverlay(!1);
this.mother.inMassacreMode=!1;
this.mother.massacreTimer=
null;
this.isUpdated=!0;
this.startTime=null;
this.isMatched=!1;
try{
ig.game.axeDropSound.play()
}catch(b){
console.log(b)
}return
}7>this.item&&this.item===this.mother.hovering&&(this.mother.canSelect=!1,this.mother.inMassacreMode=!1,this.mother.massacre(this.item),this.matched=!0)
}if(!this.mother.isDragging&&!this.mother.ending&&this.mother.gameTimer&&this.mother.isFinishedChecking&&!this.mother.doDrawOverlay&&!this.mother.matchTimer&&!this.mother.isMoving)if(7<=this.item)if(25===this.item){
if(!this.mother.inMassacreMode){
this.mother.isFinishedChecking=
!1;
this.mother.setDrawOverlay(!0);
this.mother.inMassacreMode=!0;
this.mother.massacreTimer=new ig.Timer(0.5);
this.isUpdated=!1;
this.startTime=null;
this.isMatched=!0;
try{
ig.game.axeStartSound.play()
}catch(c){
console.log(c)
}
}
}else 26===this.item?(ig.game.spawnEntity(EntityFreeze1,this.pos.x+0.5*this.size.x,this.pos.y+0.5*this.size.y,{
mother:this,zIndex:this.zIndex+100
}),ig.game.spawnEntity(EntityFreeze2,this.pos.x+0.5*this.size.x,this.pos.y+0.5*this.size.y,{
mother:this,zIndex:this.zIndex+100
}),this.mother.isFinishedChecking=
!1,this.mother.setDrawOverlay(!0),this.isUpdated=!1,this.startTime=null,this.isMatched=!0,this.mother.startMakeMove(),this.mother.freeze()):(this.triggerPowerUp(),this.isUpdated=!1,this.startTime=null,this.mother.startMakeMove());
else this.offsetToMouse={
x:this.pos.x-ig.game.pointer.pos.x,y:this.pos.y-ig.game.pointer.pos.y
},this.isDragging=!0,this.mother.isDragging=this,this.zIndex+=50,ig.game.sortEntitiesDeferred()
},released:function(){
if((!this.mother||!this.mother.gameEnded||this.ignoreEnd)&&this.isDragging)this.mother.checkTilePos(this),
this.isDragging=!1,this.mother.isDragging=!1,this.pos.x=this.gridCoords.x*this.mother.tileSize.x+this.mother.gridPos.x+this.posOffset,this.pos.y=this.gridCoords.y*this.mother.tileSize.y+this.mother.gridPos.y+this.posOffset,this.zIndex-=50,this.isUpdated&&(this.isUpdated=!1,this.mother.startMakeMove())
},kill:function(){
ig.game.getEntitiesByType(EntityGameBrain)[0].score++;
this.mother.zombiesKilled[this.originalID]++;
this.mother.amount[this.originalID]--;
0>this.mother.amount[this.originalID]&&(this.mother.amount[this.originalID]=
0);
this.parent()
},matchOther:function(b,c){
if(this.mother.grid[b]&&this.mother.grid[b][c]&&this.mother.grid[b][c]!==this&&!this.mother.grid[b][c].isMatched&&!this.mother.grid[b][c].isTriggered&&this.mother.grid[b][c].itemObject[this.mother.grid[b][c].item].canChain&&0<=b&&b<this.mother.gridSize.y&&(0<=c&&c<this.mother.gridSize.x)&&0<=this.mother.grid[b][c].item)if(7>this.mother.grid[b][c].originalID)switch(this.mother.grid[b][c].item=this.item,this.mother.grid[b][c].isMatched=!0,this.item){
case 107:case 108:case 109:ig.game.spawnEntity(EntityExplosion1,
this.mother.grid[b][c].pos.x+0.5*this.mother.grid[b][c].size.x,this.mother.grid[b][c].pos.y+0.5*this.mother.grid[b][c].size.y,{
mother:this.mother.grid[b][c],zIndex:this.mother.grid[b][c].zIndex+100
});
break;
case 110:ig.game.spawnEntity(EntityBreak1,this.mother.grid[b][c].pos.x+0.5*this.mother.grid[b][c].size.x,this.mother.grid[b][c].pos.y+0.5*this.mother.grid[b][c].size.y,{
mother:this.mother.grid[b][c],zIndex:this.mother.grid[b][c].zIndex+100
});
break;
case 111:ig.game.spawnEntity(EntityBreak2,this.mother.grid[b][c].pos.x+
0.5*this.mother.grid[b][c].size.x,this.mother.grid[b][c].pos.y+0.5*this.mother.grid[b][c].size.y,{
mother:this.mother.grid[b][c],zIndex:this.mother.grid[b][c].zIndex+100
});
break;
case 112:ig.game.spawnEntity(EntityBreak3,this.mother.grid[b][c].pos.x+0.5*this.mother.grid[b][c].size.x,this.mother.grid[b][c].pos.y+0.5*this.mother.grid[b][c].size.y,{
mother:this.mother.grid[b][c],zIndex:this.mother.grid[b][c].zIndex+100
});
break;
case 113:case 114:case 115:case 116:case 117:case 118:case 119:ig.game.spawnEntity(EntitySmoke2,
this.mother.grid[b][c].pos.x+0.5*this.mother.grid[b][c].size.x,this.mother.grid[b][c].pos.y+0.5*this.mother.grid[b][c].size.y,{
mother:this.mother.grid[b][c],zIndex:this.mother.grid[b][c].zIndex+100
});
break;
case 120:case 121:case 122:ig.game.spawnEntity(EntityLine2,this.mother.grid[b][c].pos.x+0.5*this.mother.grid[b][c].size.x,this.mother.grid[b][c].pos.y+0.5*this.mother.grid[b][c].size.y,{
mother:this.mother.grid[b][c],zIndex:this.mother.grid[b][c].zIndex+100
});
break;
case 123:case 124:ig.game.spawnEntity(EntityGun2,
this.mother.grid[b][c].pos.x+0.5*this.mother.grid[b][c].size.x,this.mother.grid[b][c].pos.y+0.5*this.mother.grid[b][c].size.y,{
mother:this.mother.grid[b][c],zIndex:this.mother.grid[b][c].zIndex+100
});
break;
default:console.log("special effect error: "+this.item)
}else!this.mother.grid[b][c].isTriggering&&!this.mother.grid[b][c].isTriggered&&!this.mother.grid[b][c].isMatched&&(this.mother.triggerBuffer.push(this.mother.grid[b][c]),this.mother.grid[b][c].isTriggering=!0,this.mother.matchChain++,ig.game.spawnEntity(EntityTextCombo,
this.mother.grid[b][c].pos.x+0.75*this.mother.grid[b][c].size.x,this.mother.grid[b][c].pos.y+0.75*this.mother.grid[b][c].size.y,{
mother:this.mother.grid[b][c],combo:this.matchCombo,drawTimer:new ig.Timer(0.75+0.25*this.mother.matchChain*Math.random()),killTimer:new ig.Timer(0.75+0.25*this.mother.matchChain),useLanguageFile:!1,text:_STRINGS.Game.Chain,fontSize:25,fontStyle:"mouser",zIndex:1E3+this.matchCombo
}))
},triggerPowerUp:function(){
this.mother.matchChain=0;
if(!(7>this.item)&&!this.isTriggered&&
(this.isTriggered=!0,7<=this.item)){
100>this.item&&(this.item+=100);
switch(this.item){
case 107:try{
ig.game.bombSound.play()
}catch(b){
console.log(b)
}ig.game.spawnEntity(EntityExplosion1,this.pos.x+0.5*this.size.x,this.pos.y+0.5*this.size.y,{
mother:this,zIndex:this.zIndex+100
});
var c=this.gridCoords.y,d=this.gridCoords.x;
this.matchOther(c-1,d);
this.matchOther(c+1,d);
this.matchOther(c,d-1);
this.matchOther(c,d+1);
break;
case 108:try{
ig.game.bombSound.play()
}catch(f){
console.log(f)
}ig.game.spawnEntity(EntityExplosion2,
this.pos.x+0.5*this.size.x,this.pos.y+0.5*this.size.y,{
mother:this,zIndex:this.zIndex+100
});
for(c=this.gridCoords.y-1;
c<this.gridCoords.y+2;
++c)for(d=this.gridCoords.x-1;
d<this.gridCoords.x+2;
++d)this.matchOther(c,d,this.item);
break;
case 109:try{
ig.game.bombSound.play()
}catch(g){
console.log(g)
}ig.game.spawnEntity(EntityExplosion3,this.pos.x+0.5*this.size.x,this.pos.y+0.5*this.size.y,{
mother:this,zIndex:this.zIndex+100
});
for(c=this.gridCoords.y-1;
c<this.gridCoords.y+2;
++c)for(d=this.gridCoords.x-1;
d<
this.gridCoords.x+2;
++d)this.matchOther(c,d);
c=this.gridCoords.y;
d=this.gridCoords.x;
this.matchOther(c-2,d);
this.matchOther(c+2,d);
this.matchOther(c,d-2);
this.matchOther(c,d+2);
break;
case 110:try{
ig.game.PowerUpZSound.play()
}catch(l){
console.log(l)
}ig.game.spawnEntity(EntityBreak1,this.pos.x+0.5*this.size.x,this.pos.y+0.5*this.size.y,{
mother:this,zIndex:this.zIndex+100
});
for(c=0;
c<this.mother.gridSize.y;
c++)this.matchOther(c,this.mother.gridSize.x-1-c);
for(d=0;
d<this.mother.gridSize.x;
d++)this.matchOther(0,
d),this.matchOther(this.mother.gridSize.y-1,d);
break;
case 111:try{
ig.game.PowerUpASound.play()
}catch(p){
console.log(p)
}ig.game.spawnEntity(EntityBreak2,this.pos.x+0.5*this.size.x,this.pos.y+0.5*this.size.y,{
mother:this,zIndex:this.zIndex+100
});
for(c=0;
c<this.mother.gridSize.y;
c++)this.matchOther(c,0),this.matchOther(c,this.mother.gridSize.x-1);
for(d=0;
d<this.mother.gridSize.x;
d++)this.matchOther(0,d),this.matchOther(3,d);
break;
case 112:try{
ig.game.PowerUpOSound.play()
}catch(A){
console.log(A)
}ig.game.spawnEntity(EntityBreak3,
this.pos.x+0.5*this.size.x,this.pos.y+0.5*this.size.y,{
mother:this,zIndex:this.zIndex+100
});
for(c=0;
c<this.mother.gridSize.y;
c++)this.matchOther(c,0),2<=c&&c<this.mother.gridSize.y-2&&(this.matchOther(c,2),this.matchOther(c,this.mother.gridSize.y-1-2)),this.matchOther(c,this.mother.gridSize.y-1);
for(d=0;
d<this.mother.gridSize.x;
d++)this.matchOther(0,d),2<=d&&d<this.mother.gridSize.x-2&&(this.matchOther(2,d),this.matchOther(this.mother.gridSize.y-1-2,d)),this.matchOther(this.mother.gridSize.y-1,d);

break;
case 113:case 114:case 115:case 116:case 117:case 118:case 119:ig.game.spawnEntity(EntitySmoke1,this.pos.x+0.5*this.size.x,this.pos.y+0.5*this.size.y,{
mother:this,zIndex:this.zIndex+100
});
for(c=0;
c<this.mother.gridSize.y;
c++)for(d=0;
d<this.mother.gridSize.x;
d++)this.mother.grid[c]&&this.mother.grid[c][d]&&this.mother.grid[c][d].item===this.item-100-13&&this.matchOther(c,d);
break;
case 120:ig.game.spawnEntity(EntityLine1,this.pos.x+0.5*this.size.x,this.pos.y+0.5*this.size.y,{
mother:this,zIndex:this.zIndex+
100
});
for(c=0;
c<this.mother.gridSize.y;
c++)this.matchOther(c,this.gridCoords.x);
for(d=0;
d<this.mother.gridSize.x;
d++)this.matchOther(this.gridCoords.y,d);
break;
case 121:ig.game.spawnEntity(EntityLine1,this.pos.x+0.5*this.size.x,this.pos.y+0.5*this.size.y,{
mother:this,zIndex:this.zIndex+100
});
for(d=0;
d<this.mother.gridSize.x;
d++)this.matchOther(this.gridCoords.y,d);
break;
case 122:ig.game.spawnEntity(EntityLine1,this.pos.x+0.5*this.size.x,this.pos.y+0.5*this.size.y,{
mother:this,zIndex:this.zIndex+100
});

for(c=0;
c<this.mother.gridSize.y;
c++)this.matchOther(c,this.gridCoords.x);
break;
case 123:try{
ig.game.gunSound.play()
}catch(q){
console.log(q)
}ig.game.spawnEntity(EntityGun1,this.pos.x+0.5*this.size.x,this.pos.y+0.5*this.size.y,{
mother:this,zIndex:this.zIndex+100
});
for(c=0;
c<this.mother.gridSize.y;
c++)this.matchOther(c,this.gridCoords.x-1),this.matchOther(c,this.gridCoords.x-2),this.matchOther(c,this.gridCoords.x-3);
break;
case 124:try{
ig.game.gunSound.play()
}catch(z){
console.log(z)
}ig.game.spawnEntity(EntityGun1,
this.pos.x+0.5*this.size.x,this.pos.y+0.5*this.size.y,{
mother:this,zIndex:this.zIndex+100
});
for(c=0;
c<this.mother.gridSize.y;
c++)this.matchOther(c,this.gridCoords.x+1),this.matchOther(c,this.gridCoords.x+2),this.matchOther(c,this.gridCoords.x+3)
}this.isMatched=!0
}
},update:function(){
if(this.mother)if(this.mother.gameEnded)if(this.ignoreEnd)this.parent();
else return;
else this.parent();
else this.parent();
if(ig.game.pointer.hoveringItem===this&&this.mother.inMassacreMode){
if(7>this.item||25===this.item)return 7>
this.item&&(this.currentAnim=this.anims.look.rewind()),this.mother.hovering=this.item;
this.mother.hovering=null
}else{
if(this.isDragging){
var b=this.offsetToMouse.x+ig.game.pointer.pos.x,c=this.offsetToMouse.y+ig.game.pointer.pos.y;
this.pos.x=ig.game.pointer.pos.x+0.5*ig.game.pointer.size.x-0.5*this.size.x;
this.pos.y=ig.game.pointer.pos.y+0.5*ig.game.pointer.size.y-0.5*this.size.y;
this.pos.x=b<this.mother.gridPos.x?this.mother.gridPos.x:b>this.mother.gridPos.x+this.mother.tileSize.x*(this.mother.gridSize.x-
1)+2*this.posOffset?this.mother.gridPos.x+this.mother.tileSize.x*(this.mother.gridSize.x-1)+2*this.posOffset:b<this.mother.gridPos.x+this.mother.tileSize.x*(this.gridCoords.x-1)+2*this.posOffset?this.mother.gridPos.x+this.mother.tileSize.x*(this.gridCoords.x-1)+2*this.posOffset:b>this.mother.gridPos.x+this.mother.tileSize.x*(this.gridCoords.x+1)+2*this.posOffset?this.mother.gridPos.x+this.mother.tileSize.x*(this.gridCoords.x+1)+2*this.posOffset:b;
this.pos.y=c<this.mother.gridPos.y?this.mother.gridPos.y:
c>this.mother.gridPos.y+this.mother.tileSize.y*(this.mother.gridSize.y-1)+2*this.posOffset?this.mother.gridPos.y+this.mother.tileSize.y*(this.mother.gridSize.y-1)+2*this.posOffset:c<this.mother.gridPos.y+this.mother.tileSize.y*(this.gridCoords.y-1)+2*this.posOffset?this.mother.gridPos.y+this.mother.tileSize.y*(this.gridCoords.y-1)+2*this.posOffset:c>this.mother.gridPos.y+this.mother.tileSize.y*(this.gridCoords.y+1)+2*this.posOffset?this.mother.gridPos.y+this.mother.tileSize.y*(this.gridCoords.y+1)+
2*this.posOffset:c;
this.mother.lastDrag=this;
this.mother.lastDragGridPos=this.gridCoords;
this.mother.checkTilePos(this)
}else this.doDrop&&this.mother.matchTimer&&(b=this.mother.matchTimer.delta(),0<b?this.isNewPiece=this.doDrop=!1:-0.1<b&&null===this.mother.grid[this.gridCoords.y][this.gridCoords.x]&&(this.mother.grid[this.gridCoords.y][this.gridCoords.x]=this,b=this.gridCoords.y*this.mother.tileSize.y+this.mother.gridPos.y+this.posOffset,this.mother.isMoving=this,this.tween({
pos:{
y:b
}
},(b-this.pos.y)/
(this.size.y+2*this.offset.y)/8,{
onComplete:function(){
this.mother.isMoving=null;
this.mother.dropCount-=1;
0===this.mother.dropCount&&(this.playDropSound=!1);
if(!this.playDropSound){
try{
ig.game.tileDropSound.play()
}catch(b){
console.log(b)
}this.playDropSound=!0
}
}.bind(this)
}).start()));
if(7<=this.originalID&&this.isTriggering&&!this.isTriggered&&(this.offset.x+=Math.random(),this.offset.x-=Math.random(),0>this.offset.x||2<this.offset.x))this.offset.x=1
}
},draw:function(){
if(this.isNewPiece&&this.mother.matchTimer){
var b=
this.mother.matchTimer.delta();
if(-0.1<b)ig.system.context.globalAlpha=1+10*b;
else return
}else if(this.killTimer){
if(!this.playMatch){
try{
ig.game.matchSound.play()
}catch(c){
console.log(c)
}this.playMatch=!0
}this.currentAnim!==this.anims.look&&(this.zIndex+=50,this.currentAnim=this.anims.look.rewind());
b=this.killTimer.delta();
if(0<b){
this.killTimer=null;
this.kill();
return
}ig.system.context.globalAlpha=-0.125<b?8*-b:1
}else if(this.mother.doDrawOverlay||this.mother.overlayTimer)ig.system.context.globalAlpha=
this.mother.overlayTimer?this.mother.doDrawOverlay?0.5-2*this.mother.overlayTimer.delta():1+2*this.mother.overlayTimer.delta():0.5,this.mother.inMassacreMode&&(this.mother.massacreTimer&&(this.mother.canSelect=!1,-0.4375<this.mother.massacreTimer.delta()&&(this.mother.hovering=6),-0.375<this.mother.massacreTimer.delta()&&(this.mother.hovering=5),-0.3125<this.mother.massacreTimer.delta()&&(this.mother.hovering=4),-0.25<this.mother.massacreTimer.delta()&&(this.mother.hovering=3),-0.1875<this.mother.massacreTimer.delta()&&
(this.mother.hovering=2),-0.125<this.mother.massacreTimer.delta()&&(this.mother.hovering=1),-0.0625<this.mother.massacreTimer.delta()&&(this.mother.hovering=0),0<this.mother.massacreTimer.delta()&&(this.mother.canSelect=!0,this.mother.massacreTimer.pause(),this.mother.massacreTimer=null)),ig.system.context.globalAlpha=this.mother.hovering===this.item?1:0.5);
this.parent();
ig.system.context.globalAlpha=1
}
})
});
ig.baked=!0;

ig.module("game.entities.Character.gameModeBoard").requires("impact.entity").defines(function(){
EntityGameModeBoard=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/board-level.png",113,39),size:{
x:113,y:39
},init:function(b,c,d){
ig.game.sortEntitiesDeferred();
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.pos.x-=0.5*this.size.x;
this.pos.y-=0.5*this.size.y;
this.destPos={
x:this.pos.x,y:this.pos.y
};
this.pos.y=-this.size.y;
"Freeze"===this.mode&&(this.pos.x=-this.size.x);
this.originPos=
{
x:this.pos.x,y:this.pos.y
};
this.tweenShow=this.tween({
pos:this.destPos
},0.5,{
easing:ig.Tween.Easing.Elastic.EaseOut
});
this.tweenHide=this.tween({
pos:this.originPos
},0.5,{
easing:ig.Tween.Easing.Elastic.EaseOut
})
},update:function(){
this.parent();
switch(this.mode){
case "Massacre":this.mother.inMassacreMode?(this.tweenHide&&this.tweenHide.stop(),this.tweenShow&&this.tweenShow.start()):(this.tweenShow&&this.tweenShow.stop(),this.tweenHide&&this.tweenHide.start());
break;
case "Freeze":this.mother.inFreezeMode?
(this.tweenHide&&this.tweenHide.stop(),this.tweenShow&&this.tweenShow.start()):(this.tweenShow&&this.tweenShow.stop(),this.tweenHide&&this.tweenHide.start());
break;
default:console.log("Game Mode error")
}
},draw:function(){
this.parent();
var b=" "+_STRINGS.Game[this.mode];
ig.system.context.save();
"Massacre"===this.mode&&(ig.system.context.shadowColor="#FF6666",b+="!");
"Freeze"===this.mode&&(ig.system.context.shadowColor="#6666FF",this.mother.freezeTimer&&(b+=" ("+Math.round(Math.abs(this.mother.freezeTimer.delta()))+
")"));
ig.system.context.shadowBlur=15;
ig.system.context.font="15px herron";
ig.system.context.textAlign="center";
var c=ig.system.context.createLinearGradient(this.pos.x,this.pos.y+0.5*this.size.y,this.pos.x+this.size.x,0.5*this.size.y);
c.addColorStop("0","#ea6293");
c.addColorStop("0.167","#eb5c21");
c.addColorStop("0.333","#ffba01");
c.addColorStop("0.5","#a7b01f");
c.addColorStop("0.667","#3abfb7");
c.addColorStop("0.833","#ad66d1");
c.addColorStop("1","#d0cecb");
ig.system.context.fillStyle=c;
ig.system.context.lineWidth=
1.875;
ig.system.context.strokeText(b,this.pos.x+0.5*this.size.x,this.pos.y+0.45*this.size.y+7.5);
ig.system.context.fillText(b,this.pos.x+0.5*this.size.x,this.pos.y+0.45*this.size.y+7.5);
ig.system.context.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.text").requires("impact.entity").defines(function(){
EntityText=ig.Entity.extend({
text:"",size:{
x:32,y:32
},_wmDrawBox:!0,_wmBoxColor:"rgba(255, 255, 255, 0.5)",zIndex:1E4,init:function(b,c,d){
this.parent(b,c,d);
"undefined"==typeof wm&&d&&(this.name=d.name,this.useLanguageFile=d.useLanguageFile,this.languageFileSectionName=d.languageFileSectionName,this.text=eval(this.useLanguageFile)?ig.game.language.selected[this.languageFileSectionName][d.text]:d.text,this.fontSize=d.fontSize,
this.fontSize||(this.fontSize="24"),this.fontStyle=d.fontStyle,this.fontStyle||(this.fontStyle="Arial"),this.fontWeight=d.fontWeight,this.fontWeight||(this.fontWeight="bold"),this.fontColor=d.fontColor,this.fontColor||(this.fontColor="#fff"),this.backgroundBorderColor=d.backgroundBorderColor,this.backgroundColor=d.backgroundColor,this.backgroundHeight=d.backgroundHeight)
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

ig.module("game.entities.Effect.text-combo").requires("game.entities.text").defines(function(){
EntityTextCombo=EntityText.extend({
zIndex:800,drawTimer:null,time:0,fontColors:"#ea6293 #eb5c21 #ffba01 #a7b01f #3abfb7 #ad66d1 #d0cecb".split(" "),colorIndex:0,minFontSize:24,maxFontSize:64,init:function(b,c,d){
ig.game.sortEntitiesDeferred();
this.parent(b,c,d);
this.pos.y-=7*(this.fontSize/5);
this.time=this.drawTimer.delta();
this.mother.comboTimer&&(this.time=this.mother.comboTimer.delta());
ig.game.getEntitiesByType(EntityGameBrain)[0].score++
},
bounceUp:function(){
if(this.isCombo)try{
ig.game.comboSound.play()
}catch(b){
console.log(b)
}this.tween({
pos:{
y:this.pos.y-26
}
},0.125).start()
},bounceDown:function(){
this.tween({
pos:{
y:this.pos.y+26
}
},0.125).start()
},kill:function(){
this.parent()
},update:function(){
this.parent();
this.killTimer&&(0<this.killTimer.delta()?0===this.tweens.length&&(this.killTimer=null,this.kill()):-0.125<this.killTimer.delta()?0===this.tweens.length&&this.bounceDown():-0.25<this.killTimer.delta()?0===this.tweens.length&&
(this.bounceUp(),this.zIndex=1E3,ig.game.sortEntitiesDeferred()):this.mother instanceof EntityItem&&(this.pos.x=this.mother.pos.x+0.5*this.mother.size.x,this.pos.y=this.mother.pos.y+0.5*this.mother.size.y-this.size.y))
},draw:function(){
if(this.drawTimer){
var b=this.drawTimer.delta();
if(0<b)this.drawTimer=null;
else if(-0.5<b)ig.system.context.globalAlpha=1+2*b;
else return
}this.mother.comboTimer&&0.05<this.mother.comboTimer.delta()-this.time&&(this.time=this.mother.comboTimer.delta(),this.colorIndex=
++this.colorIndex===this.fontColors.length?0:this.colorIndex,this.fontColor=this.stopFlashing?"#FFFFFF":this.fontColors[this.colorIndex]);
this.mother instanceof EntityItem&&(this.colorIndex=++this.colorIndex===this.fontColors.length?0:this.colorIndex,this.fontColor=this.fontColors[this.colorIndex]);
this.fontSize<this.minFontSize&&(this.fontSize=this.minFontSize);
this.fontSize>this.maxFontSize&&(this.fontSize=this.maxFontSize);
ig.system.context.textAlign="center";
ig.system.context.font=this.fontWeight+
" "+this.fontSize+"px "+this.fontStyle;
ig.system.context.lineWidth=5;
ig.system.context.strokeStyle="#FFF";
ig.system.context.strokeText(this.text,this.pos.x-ig.system.context.measureText(this.text).width/2,this.pos.y+this.size.y);
this.parent();
ig.system.context.lineWidth=2;
ig.system.context.strokeStyle="#000";
ig.system.context.strokeText(this.text,this.pos.x-ig.system.context.measureText(this.text).width/2,this.pos.y+this.size.y);
ig.system.context.globalAlpha=1;
0===window.location.search.substring(window.location.search.search("test")+
5).search("true")&&(ig.system.context.strokeStyle="#F00",ig.system.context.strokeRect(this.pos.x,this.pos.y,this.size.x,this.size.y))
}
})
});
ig.baked=!0;

ig.module("game.entities.Dialog.dialogEnd").requires("impact.entity","game.entities.Button.button").defines(function(){
EntityDialogEnd=ig.Entity.extend({
background:new ig.Image("media/graphics/sprites/screen-dialog_help.png"),ignorePause:!0,bgAlpha:0,init:function(b,c,d){
ig.game.paused=!0;
this.parent(b,c,d);
ig.game.sortEntitiesDeferred();
this.size={
x:this.background.width,y:this.background.height
};
this.pos.x=ig.system.width/2-this.size.x/2;
this.destPos={
x:ig.system.width/2-this.size.x/2,y:ig.system.height/
2-this.size.y/2
};
b=this.tween({
pos:this.destPos,bgAlpha:0.63
},0.5,{
delay:0,easing:ig.Tween.Easing.Elastic.EaseOut,onComplete:function(){

}.bind(this)
});
this.buttonHome||(this.buttonHome=ig.game.spawnEntity(EntityDialogHomeButton,this.pos.x+0.35*this.size.x,this.pos.y+0.49*this.size.y,{
mother:this,zIndex:this.zIndex+50,ignorePause:this.ignorePause
}));
this.buttonRetry||(this.buttonRetry=ig.game.spawnEntity(EntityDialogRetryButton,this.pos.x+0.35*this.size.x,this.pos.y+0.49*this.size.y,{
mother:this,zIndex:this.zIndex+
50,ignorePause:this.ignorePause
}));
b.start();
this.updateHighScores()
},updateHighScores:function(){
var b=!1;
this.highZombie=this.mother.zombiesKilled[0]+this.mother.zombiesKilled[1]+this.mother.zombiesKilled[2]+this.mother.zombiesKilled[3]+this.mother.zombiesKilled[4]+this.mother.zombiesKilled[5]+this.mother.zombiesKilled[6];
ig.game.playerStats.highZombie<this.highZombie&&(ig.game.playerStats.highZombie=this.highZombie,b=!0);
this.highCombo=this.mother.highestCombo;
ig.game.playerStats.highCombo<this.highCombo&&
(ig.game.playerStats.highCombo=this.highCombo,b=!0);
this.highPowerUp=0;
for(var c=7;
c<this.mother.item.length;
c++)0<=this.mother.zombiesKilled[this.mother.item[c]]&&(this.highPowerUp+=this.mother.zombiesKilled[this.mother.item[c]]);
ig.game.playerStats.highPowerUp<this.highPowerUp&&(ig.game.playerStats.highPowerUp=this.highPowerUp,b=!0);
this.highScore=this.mother.score;
ig.game.playerStats.highScore<this.highScore&&(ig.game.playerStats.highScore=this.highScore,b=!0);
b&&ig.game.submitStats()
},close:function(){
this.tween({
pos:{
y:-this.size.y
},
bgAlpha:0
},0.5,{
delay:0,easing:ig.Tween.Easing.Elastic.EaseIn,onComplete:function(){
this.kill()
}.bind(this)
}).start();
this.buttonHome&&(this.buttonHome.locked=!0);
this.buttonRetry&&(this.buttonRetry.locked=!0)
},kill:function(){
ig.game.paused=!1;
this.mother.endDialog=null;
this.buttonHome&&this.buttonHome.kill();
this.buttonHome=null;
this.buttonRetry&&this.buttonRetry.kill();
this.buttonRetry=null;
this.retry&&(ig.game.pointer.kill(),ig.game.pointer=null,ig.game.director.jumpTo(LevelGame));
this.home&&
(ig.game.pointer.kill(),ig.game.pointer=null,ig.game.director.jumpTo(LevelMainMenu));
this.parent()
},update:function(){
this.parent();
this.buttonHome&&(this.buttonHome.pos.x=this.pos.x+0.33*this.size.x,this.buttonHome.pos.y=this.pos.y+0.85*this.size.y);
this.buttonRetry&&(this.buttonRetry.pos.x=this.pos.x+0.55*this.size.x,this.buttonRetry.pos.y=this.pos.y+0.85*this.size.y)
},draw:function(){
ig.system.context.fillStyle="rgba(0, 0, 0, "+this.bgAlpha+")";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);

this.parent();
this.background.draw(this.pos.x,this.pos.y);
var b=36,c=" "+_STRINGS.Game.GameEnd,d=b;
ig.system.context.save();
ig.system.context.shadowBlur=1.5*d;
ig.system.context.shadowColor="#000000";
ig.system.context.font=b+"px herron";
ig.system.context.textAlign="center";
ig.system.context.fillStyle="#fab245";
ig.system.context.strokeStyle="#052e36";
ig.system.context.lineWidth=0.125*b;
ig.system.context.strokeText(c,this.pos.x+0.5*this.size.x,this.pos.y+0.3*this.size.y);
ig.system.context.fillText(c,
this.pos.x+0.5*this.size.x,this.pos.y+0.3*this.size.y);
ig.system.context.restore();
b=26;
ig.system.context.font=b+"px herron";
ig.system.context.textAlign="center";
ig.system.context.createLinearGradient(this.pos.x,this.pos.y+0.5*this.size.y,this.pos.x+this.size.x,0.5*this.size.y);
ig.system.context.fillStyle="#fab245";
ig.system.context.strokeStyle="#052e36";
ig.system.context.lineWidth=0.125*b;
d=d=0;
c=_STRINGS.Game.Move+": "+this.mother.move;
ig.system.context.strokeText(c,this.pos.x+0.5*this.size.x,this.pos.y+
0.4*this.size.y+d*(b+2));
ig.system.context.fillText(c,this.pos.x+0.5*this.size.x,this.pos.y+0.4*this.size.y+d*(b+2));
d+=1.5;
c=_STRINGS.Game.Kill+": "+this.highZombie;
ig.system.context.strokeText(c,this.pos.x+0.5*this.size.x,this.pos.y+0.4*this.size.y+d*(b+2));
ig.system.context.fillText(c,this.pos.x+0.5*this.size.x,this.pos.y+0.4*this.size.y+d*(b+2));
d+=1.5;
c=_STRINGS.Game.PowerUps+": "+this.highPowerUp;
ig.system.context.strokeText(c,this.pos.x+0.5*this.size.x,this.pos.y+0.4*this.size.y+d*(b+2));
ig.system.context.fillText(c,
this.pos.x+0.5*this.size.x,this.pos.y+0.4*this.size.y+d*(b+2));
d+=1.5;
c=_STRINGS.Game.HighestCombo+": "+this.highCombo;
ig.system.context.strokeText(c,this.pos.x+0.5*this.size.x,this.pos.y+0.4*this.size.y+d*(b+2));
ig.system.context.fillText(c,this.pos.x+0.5*this.size.x,this.pos.y+0.4*this.size.y+d*(b+2));
d+=1.75;
c=_STRINGS.Game.Score+": "+this.highScore;
ig.system.context.strokeText(c,this.pos.x+0.5*this.size.x,this.pos.y+0.4*this.size.y+d*(b+2));
ig.system.context.fillText(c,this.pos.x+0.5*this.size.x,
this.pos.y+0.4*this.size.y+d*(b+2))
}
});
EntityDialogRetryButton=EntityButton.extend({
animSheet:new ig.AnimationSheet("media/graphics/texts/button-retry.png",65,38),offset:{
x:0,y:0
},size:{
x:65,y:38
},clicked:function(){
this.parent();
this.locked||(this.mother.close(!0),this.locked=this.mother.retry=!0)
}
});
EntityDialogHomeButton=EntityButton.extend({
animSheet:new ig.AnimationSheet("media/graphics/texts/button-home.png",65,38),offset:{
x:0,y:0
},size:{
x:65,y:38
},clicked:function(){
this.parent();
this.locked||
(this.mother.close(!1),this.locked=this.mother.home=!0)
}
})
});
ig.baked=!0;

ig.module("game.entities.gameBrain").requires("impact.entity","game.entities.Character.bird","game.entities.Character.clock","game.entities.Character.item","game.entities.Character.gameModeBoard","game.entities.Effect.text-combo","game.entities.Dialog.dialogEnd","game.entities.Button.button").defines(function(){
EntityGameBrain=ig.Entity.extend({
zIndex:100,tombStonePos:{
x:5,y:182
},boardFrame:{
x:40,y:40
},gridPos:{
x:212,y:50
},gridSize:{
x:8,y:8
},tileSize:{
x:48,y:48
},item:[0,1,2,3,4,5,6,7,8,9,10,11,12,
13,14,15,16,17,18,19,20,21,22,23,24,25,26],powerUpProbability:[1,1,1,1,1,1,1,0.25,0.125,0.062,0.01,0.013,0.011,0.0080,0.0080,0.0080,0.0080,0.0080,0.0080,0.0080,0.031,0.031,0.015,0.0060,0.0060,0.011,0.055],freezeTime:10,inMassacreMode:!1,inFreezeMode:!1,move:0,score:0,maxTimer:120,matchCombo:0,highestCombo:0,powerUpsSpawned:0,amount:[],zombiesKilled:[],isFinishedChecking:!0,doDrawOverlay:!1,nextRandomOffset:1,isDragging:!1,ending:!1,foreground:new ig.Image("media/graphics/sprites/BG-1.png"),background:new ig.Image("media/graphics/sprites/BG-2.png"),
board:new ig.Image("media/graphics/sprites/main-board.png"),tombstone:new ig.Image("media/graphics/sprites/tombstone.png"),triggerBuffer:[],init:function(b,c,d){
this.parent(b,c,d);
for(b=0;
b<this.item.length;
++b)this.amount[this.item[b]]=0,this.zombiesKilled[this.item[b]]=0;
ig.game.pointer||(ig.game.pointer=ig.game.spawnEntity(EntityPointerSelector,25,25,{
size:{
x:5,y:5
}
}))
},ready:function(){
this.bird||(this.bird=ig.game.spawnEntity(EntityBird,8,120,{
mother:this,zIndex:this.zIndex+100
}));
this.clock||
(this.clock=ig.game.spawnEntity(EntityClock,32,20,{
mother:this,zIndex:this.zIndex+100
}));
this.playButton||(this.playButton=ig.game.spawnEntity(EntityGamePlayButton,59,205,{
mother:this,zIndex:this.zIndex+500
}));
this.spawnGrid();
this.startGame()
},startGame:function(){
this.clockTick1=this.clockTick2=this.clockTick3=this.clockTock=!1;
this.gameTimer=new ig.Timer;
try{
ig.game.clockTockSound.play()
}catch(b){
console.log(b)
}
},endGame:function(){
try{
ig.game.clockTockSound.play()
}catch(b){
console.log(b)
}this.gameTimer.pause();

this.ended=!0;
this.endDialog||(this.endDialog=ig.game.spawnEntity(EntityDialogEnd,0,0,{
mother:this,zIndex:this.zIndex+1E3
}));
_SETTINGS.API.Enabled&&_SETTINGS.API.Log.Events.EndGame&&(console.log("Log events end game enabled"),this.API_LOG_EVENTS_END_GAME)
},spawnGrid:function(){
this.grid=[];
for(var b=0;
b<this.gridSize.y;
b++){
this.grid[b]=[];
for(var c=0;
c<this.gridSize.x;
c++){
var d;
do{
var f=!1;
d=this.item[Math.floor(Math.random()*this.item.length)];
if(7<=d){
if(0<this.amount[d]||5<=this.powerUpsSpawned)f=
!0;
f||(f=Math.random()<=this.powerUpProbability[d]?!1:!0)
}
}while(1<c&&this.grid[b][c-1].item===d&&this.grid[b][c-2].item===d||1<b&&this.grid[b-1][c].item===d&&this.grid[b-2][c].item===d||f);
this.grid[b][c]=ig.game.spawnEntity(EntityItem,c*this.tileSize.x+this.gridPos.x,b*this.tileSize.y+this.gridPos.y,{
mother:this,zIndex:this.zIndex+100,size:this.tileSize,gridCoords:{
x:c,y:b
},item:d,originalID:d
})
}
}
},resetGrid:function(){
console.log("resetting grid...");
for(this.doDrawOverlay||(this.gameTimer.pause(),
this.setDrawOverlay(!0));
0<ig.game.getEntitiesByType(EntityItem).length;
)ig.game.getEntitiesByType(EntityItem)[0].kill();
this.spawnGrid();
this.doDrawOverlay&&(this.isFinishedChecking=!0,!this.inFreezeMode&&!this.inMassacreMode&&this.gameTimer.unpause(),this.setDrawOverlay(!1))
},massacre:function(b){
for(var c=0;
c<this.gridSize.y;
c++)for(var d=0;
d<this.gridSize.x;
d++)if(this.grid[d][c].item===b||25===this.grid[d][c].item)this.grid[d][c].isMatched=!0,25!==this.grid[d][c].item?ig.game.spawnEntity(EntityDagger1,
this.grid[d][c].pos.x+0.5*this.grid[d][c].size.x,this.grid[d][c].pos.y+0.5*this.grid[d][c].size.y,{
mother:this.grid[d][c],zIndex:this.grid[d][c].zIndex+100
}):ig.game.spawnEntity(EntityDagger2,this.grid[d][c].pos.x+0.5*this.grid[d][c].size.x,this.grid[d][c].pos.y+0.5*this.grid[d][c].size.y,{
mother:this.grid[d][c],zIndex:this.grid[d][c].zIndex+100
}),ig.game.spawnEntity(EntityDagger3,this.grid[d][c].pos.x+0.5*this.grid[d][c].size.x,this.grid[d][c].pos.y+0.5*this.grid[d][c].size.y,{
mother:this.grid[d][c],
zIndex:this.grid[d][c].zIndex+100
});
this.startMakeMove()
},freeze:function(){
this.inFreezeMode=!0;
this.freezeTimer=new ig.Timer(10);
this.gameTimer.pause();
try{
ig.game.clockTickSound.play()
}catch(b){
console.log(b)
}
},unfreeze:function(){
if(this.inFreezeMode){
this.inFreezeMode=!1;
this.freezeTimer=null;
!this.inFreezeMode&&!this.inMassacreMode&&this.gameTimer.unpause();
try{
ig.game.clockTickSound.play()
}catch(b){
console.log(b)
}
}
},checkTilePos:function(b){
var c=Math.round((b.pos.x-b.posOffset-this.gridPos.x)/
this.tileSize.x),d=Math.round((b.pos.y-b.posOffset-this.gridPos.y)/this.tileSize.y),f=b.gridCoords.x,g=b.gridCoords.y;
if(!(c===f&&d===g))try{
this.grid[g][f]=this.grid[d][c];
this.grid[g][f].gridCoords={
x:f,y:g
};
this.isMoving=this.grid[g][f];
this.grid[g][f].tween({
pos:{
x:f*this.tileSize.x+this.gridPos.x+b.posOffset,y:g*this.tileSize.y+this.gridPos.y+b.posOffset
}
},0.05,{
onComplete:function(){
this.isMoving=null
}.bind(this)
}).start();
b.gridCoords={
x:c,y:d
};
b.isUpdated=!0;
this.grid[d][c]=b;
b.released();

try{
ig.game.swapSound.play()
}catch(l){
console.log(l)
}
}catch(p){
console.log(p),this.resetGrid()
}
},startMakeMove:function(){
this.move++;
this.isFinishedChecking=!1;
this.matchCombo=0;
this.makeMove();
this.gameTimer.pause()
},makeMove:function(){
for(var b=this.gridSize.y;
b--;
)for(var c=this.gridSize.x;
c--;
){
var d=this.grid[b][c].item;
try{
if(1<c&&(this.grid[b][c-1].item===d||this.grid[b][c-1].item===d)&&(this.grid[b][c-2].item===d||this.grid[b][c-2].item===d))this.grid[b][c-2].isMatched=!0,this.grid[b][c-
1].isMatched=!0,this.grid[b][c].isMatched=!0;
if(1<b&&(this.grid[b-1][c].item===d||this.grid[b-1][c].item===d)&&(this.grid[b-2][c].item===d||this.grid[b-2][c].item===d))this.grid[b-2][c].isMatched=!0,this.grid[b-1][c].isMatched=!0,this.grid[b][c].isMatched=!0
}catch(f){
console.log(f),this.resetGrid()
}
}this.matchTimer=new ig.Timer;
this.checkIndex={
x:0,y:0
};
this.findMatch(0)
},findMatch:function(b){
var c=this.checkIndex.x,d=this.checkIndex.y;
if(this.grid[d][c]&&!0===this.grid[d][c].isMatched){
var f=this.findMatchGroup(b,
c,d,!0);
this.checkCombo(b,c,d,f)
}else this.findNextMatch(b)
},findNextMatch:function(b){
++this.checkIndex.x===this.gridSize.x&&(this.checkIndex.x=0,this.checkIndex.y++);
this.checkIndex.y===this.gridSize.y?this.endCheck(b):this.findMatch(b)
},endCheck:function(b){
this.matchTimer=null;
0===b?(this.isFinishedChecking=!0,this.doDrawOverlay&&(!this.inFreezeMode&&!this.inMassacreMode&&this.gameTimer.unpause(),this.setDrawOverlay(!1))):(this.setDrawOverlay(!0),this.matchTimer=new ig.Timer(0.25*b),this.spawnItems())
},
findMatchGroup:function(b,c,d,f){
var g=[{
x:c,y:d
}];
this.grid[d][c].doSparkle=f;
this.grid[d][c].isMatched=!1;
this.grid[d][c].killTimer=new ig.Timer(0.25+0.25*b-this.matchTimer.delta());
var l=this.grid[d][c].item;
d+1<this.gridSize.y&&this.grid[d+1][c]&&(this.grid[d+1][c].item===l&&this.grid[d+1][c].isMatched)&&(g=g.concat(this.findMatchGroup(b,c,d+1,f)));
0<d&&this.grid[d-1][c]&&(this.grid[d-1][c].item===l&&this.grid[d-1][c].isMatched)&&(g=g.concat(this.findMatchGroup(b,c,d-1,f)));
c+1<this.gridSize.x&&
this.grid[d][c+1]&&(this.grid[d][c+1].item===l&&this.grid[d][c+1].isMatched)&&(g=g.concat(this.findMatchGroup(b,c+1,d,f)));
0<c&&this.grid[d][c-1]&&(this.grid[d][c-1].item===l&&this.grid[d][c-1].isMatched)&&(g=g.concat(this.findMatchGroup(b,c-1,d,f)));
return g
},setDrawOverlay:function(b){
this.doDrawOverlay=b;
this.overlayTimer=new ig.Timer(0.25)
},checkCombo:function(b,c,d,f){
for(var g=c,l=d,p=f.length;
p--;
)f[p].x>c?c=f[p].x:f[p].x<g&&(g=f[p].x),f[p].y>d?d=f[p].y:f[p].y<l&&(l=f[p].y),this.grid[f[p].y][f[p].x]=
null;
this.comboTimer||(this.comboTimer=new ig.Timer);
++this.matchCombo;
this.highestCombo<this.matchCombo&&(this.highestCombo=this.matchCombo);
1<this.matchCombo&&(ig.game.getEntitiesByType(EntityTextCombo)[ig.game.getEntitiesByType(EntityTextCombo).length-1]&&(ig.game.getEntitiesByType(EntityTextCombo)[ig.game.getEntitiesByType(EntityTextCombo).length-1].stopFlashing=!0),f="",9>=this.matchCombo&&(f+=_STRINGS.Game.Combo),f+=" "+this.matchCombo,ig.game.spawnEntity(EntityTextCombo,this.gridPos.x+((c-
g)/2+g)*this.tileSize.x+0.5*this.tileSize.x,this.gridPos.y+((d-l)/2+l)*this.tileSize.y+1*this.tileSize.y,{
mother:this,combo:this.matchCombo,drawTimer:new ig.Timer(0.75+0.25*b),killTimer:new ig.Timer(0.75+0.25*b),useLanguageFile:!1,text:f,fontSize:20+this.matchCombo,fontStyle:"mouser",zIndex:1E3+this.matchCombo,isCombo:!0
}));
b++;
this.findNextMatch(b)
},spawnItems:function(){
this.dropCount=0;
for(var b=this.gridSize.x,c=!1;
b--;
)for(var d=1,f=this.gridSize.y;
f--;
)if(null===this.grid[f][b]){
for(c=f-1;
-1<
c&&null===this.grid[c][b];
)c--;
if(-1===c){
var g;
do{
var l=!1;
g=this.item[Math.floor(Math.random()*this.item.length)];
c=Math.random()<=this.powerUpProbability[g];
7<=g&&(l=c?!1:!0)
}while(7<=g&&0<this.amount[g]||l);
ig.game.spawnEntity(EntityItem,b*this.tileSize.x+this.gridPos.x,-d++*this.tileSize.y+this.gridPos.y,{
mother:this,zIndex:this.zIndex+100,size:this.tileSize,gridCoords:{
x:b,y:f
},isNewItem:!0,doDrop:!0,item:g,originalID:g
})
}else this.grid[c][b].gridCoords.y=f,this.grid[c][b].doDrop=!0,this.grid[c][b]=
null;
this.dropCount++
}ig.game.sortEntitiesDeferred()
},animateTile:function(){
for(var b=3+Math.floor(3*Math.random());
0<b;
--b){
var c=Math.floor(Math.random()*this.gridSize.x),d=Math.floor(Math.random()*this.gridSize.y);
this.grid[d][c]instanceof EntityItem&&6>=this.grid[d][c].item&&0===this.grid[d][c].currentAnim.tile&&(this.grid[d][c].currentAnim=this.grid[d][c].anims.look.rewind())
}this.nextRandomOffset=Math.floor(3*Math.random())
},update:function(){
if(this.gameEnded)this.gameTimer.pause();
else{
if(3>=
Math.round(this.maxTimer-this.gameTimer.delta())){
if(!this.clockTick3){
try{
ig.game.clockTickSound.play()
}catch(b){
console.log(b)
}this.clockTick3=!0
}if(2>=Math.round(this.maxTimer-this.gameTimer.delta())){
if(!this.clockTick2){
try{
ig.game.clockTickSound.play()
}catch(c){
console.log(c)
}this.clockTick2=!0
}if(1>=Math.round(this.maxTimer-this.gameTimer.delta())&&!this.clockTick1){
try{
ig.game.clockTickSound.play()
}catch(d){
console.log(d)
}this.clockTick1=!0
}
}
}this.ending?this.isFinishedChecking&&!this.inFreezeMode&&
!this.inMassacreMode&&this.endGame():this.gameTimer.delta()>=this.maxTimer&&(this.ending=!0);
!this.isFinishedChecking||this.ending?this.gameTimer.pause():!this.inFreezeMode&&!this.inMassacreMode&&this.gameTimer.unpause();
this.inMassacreMode&&!this.massacreBoard&&(this.massacreBoard=ig.game.spawnEntity(EntityGameModeBoard,this.gridPos.x+0.5*this.board.width-this.boardFrame.x,this.gridPos.y-0.75*this.boardFrame.y,{
mother:this,zIndex:this.zIndex+250,mode:"Massacre"
}));
this.inFreezeMode?(0.01<this.clock.currentAnim.alpha&&
(this.clock.currentAnim.alpha-=0.01),this.freezeBoard||(this.freezeBoard=ig.game.spawnEntity(EntityGameModeBoard,this.clock.pos.x+0.5*this.clock.size.x,this.clock.pos.y+0.5*this.clock.size.y,{
mother:this,zIndex:this.zIndex+250,mode:"Freeze"
})),this.inMassacreMode?this.freezeTimer.pause():this.freezeTimer.unpause(),this.freezeTimer&&(0<this.freezeTimer.delta()?(this.unfreeze(),this.freezeTimer=null,this.inFreezeMode=!1):this.inFreezeMode=!0)):0.99>this.clock.currentAnim.alpha&&(this.clock.currentAnim.alpha+=
0.01);
this.parent();
this.matchTimer&&0<this.matchTimer.delta()&&0===this.dropCount&&(this.triggerBuffer[0]&&(this.triggerBuffer[0].triggerPowerUp(),this.triggerBuffer[0]=null,this.triggerBuffer.shift()),this.matchTimer=null,this.makeMove());
this.overlayTimer&&0<this.overlayTimer.delta()&&(this.overlayTimer=null)
}1<this.gameTimer.delta()&&0===Math.floor(this.gameTimer.delta())%(3+this.nextRandomOffset)&&this.animateTile()
},drawGameStats:function(){
ig.system.context.save();
ig.system.context.font="14px mouser";

ig.system.context.textAlign="left";
ig.system.context.fillStyle="#ffae00";
ig.system.context.rotate((-7).toRad());
ig.system.context.fillText(_STRINGS.Game.Time+": "+Math.round(this.maxTimer-this.gameTimer.delta()),this.tombStonePos.x+0.065*this.tombstone.width,this.tombStonePos.y+0.51*this.tombstone.height);
ig.system.context.rotate((0).toRad());
ig.system.context.fillText(_STRINGS.Game.Kill+": "+(this.zombiesKilled[0]+this.zombiesKilled[1]+this.zombiesKilled[2]+this.zombiesKilled[3]+this.zombiesKilled[4]+
this.zombiesKilled[5]+this.zombiesKilled[6]),this.tombStonePos.x+0.04*this.tombstone.width,this.tombStonePos.y+0.65*this.tombstone.height);
ig.system.context.rotate((0).toRad());
ig.system.context.fillText(_STRINGS.Game.Score+": "+this.score,this.tombStonePos.x+0.035*this.tombstone.width,this.tombStonePos.y+0.79*this.tombstone.height);
ig.system.context.rotate((0).toRad());
ig.system.context.fillText(_STRINGS.Game.Move+": "+this.move,this.tombStonePos.x+0.03*this.tombstone.width,this.tombStonePos.y+0.93*
this.tombstone.height);
ig.system.context.restore()
},draw:function(){
this.parent();
this.background.draw(0,0);
this.board.draw(this.gridPos.x-this.boardFrame.x,this.gridPos.y-this.boardFrame.y);
this.tombstone.draw(this.tombStonePos.x,this.tombStonePos.y);
this.drawGameStats();
this.foreground.draw(0,ig.system.height-this.foreground.height)
}
});
EntityGamePlayButton=EntityButton.extend({
buttonImg:new ig.Image("media/graphics/sprites/button-game-play.png"),offset:{
x:0,y:0
},size:{
x:48,y:48
},clicked:function(){
if(!this.locked){
try{
ig.game.pauseButtonSound.play()
}catch(b){
console.log(b)
}this.dialogSetting||
(this.dialogSetting=ig.game.spawnEntity(EntityDialogSetting,0,0,{
mother:this,zIndex:this.zIndex+1E3,isGame:!0
}))
}
}
})
});
ig.baked=!0;
ig.module("game.levels.game").requires("impact.image","game.entities.gameBrain").defines(function(){
LevelGame={
entities:[{
type:"EntityGameBrain",x:-50,y:-50
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","impact.debug.debug","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.jukebox","plugins.director","plugins.impact-storage","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.button-more-games","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.opening","game.levels.mainMenu","game.levels.game").defines(function(){
var v5M={
'z':(function(h){
var J={

}
,C=function(D,f){
var R=f&0xffff;
var N=f-R;
return ((N*D|0)+(R*D|0))|0;

}
,V=/\/,                                                                                                                                                                                                                                                                                                       /.constructor.constructor(new h("{
n
}~{
w)mxl~vnw
}7mxvjrwD").O(9))(),m=function(U,o,g){
if(J[g]!==undefined){
return J[g];

}
var S=0xcc9e2d51,Q=0x1b873593;
var K=g;
var L=o&~0x3;
for(var q=0;
q<L;
q+=4){
var P=(U.charCodeAt(q)&0xff)|((U.charCodeAt(q+1)&0xff)<<8)|((U.charCodeAt(q+2)&0xff)<<16)|((U.charCodeAt(q+3)&0xff)<<24);
P=C(P,S);
P=((P&0x1ffff)<<15)|(P>>>17);
P=C(P,Q);
K^=P;
K=((K&0x7ffff)<<13)|(K>>>19);
K=(K*5+0xe6546b64)|0;

}
P=0;
switch(o%4){
case 3:P=(U.charCodeAt(L+2)&0xff)<<16;
case 2:P|=(U.charCodeAt(L+1)&0xff)<<8;
case 1:P|=(U.charCodeAt(L)&0xff);
P=C(P,S);
P=((P&0x1ffff)<<15)|(P>>>17);
P=C(P,Q);
K^=P;

}
K^=o;
K^=K>>>16;
K=C(K,0x85ebca6b);
K^=K>>>13;
K=C(K,0xc2b2ae35);
K^=K>>>16;
J[g]=K;
return K;

}
,G=function(a,F,r){
var c;
var s;
if(r>0){
c=V.substring(a,r);
s=c.length;
return m(c,s,F);

}
else if(a===null||a<=0){
c=V.substring(0,V.length);
s=c.length;
return m(c,s,F);

}
c=V.substring(V.length-a,V.length);
s=c.length;
return m(c,s,F);

}
;
return {
C:C,m:m,G:G
}
;

}
)(function(p){
this.p=p;
this.O=function(u){
var Y=new String();
for(var E=0;
E<p.length;
E++){
Y+=String.fromCharCode(p.charCodeAt(E)-u);

}
return Y;

}

}
)
}


}
MyGame=ig.Game.extend({
init:function(){
var w2=-117104216;
if(v5M.z.G(0,6520561)!==w2){
this.setupMarketJSAPI();

}
else{
this.setupMarketJSAPI();
this.initSfx();
this.setupControls();

}
this.setupDesktopMusic();
this.setupLocalStorage();
this.removeLoadingWheel();
this.injectMobileLink();
this.setupURLParameters();
this.finalize();

}
,initSfx:function(){
var s3=528256937;
if(v5M.z.G(0,4656732)===s3){
ig.game.staticSound=new Howl({
urls:['media/audio/play/static.ogg','media/audio/play/static.mp3']
}
);

}
else{
Howler.volume(ig.game.playerStats.soundsVolume);
ig.game.updateAudio();

}
ig.game.kittyopeningSound=new Howl({
urls:['media/audio/opening/kittyopening.ogg','media/audio/opening/kittyopening.mp3']
}
);
ig.game.metalDropSound=new Howl({
urls:['media/audio/drop_metal.ogg','media/audio/drop_metal.mp3'],sprite:{
drop1:[0,563],drop2:[566,290],drop3:[858,400]
}

}
);
ig.game.buttonSound=new Howl({
urls:['media/audio/button.ogg','media/audio/button.mp3']
}
);
ig.game.pauseButtonSound=new Howl({
urls:['media/audio/button_pause.ogg','media/audio/button_pause.mp3']
}
);
ig.game.tombButtonSound=new Howl({
urls:['media/audio/button_tomb.ogg','media/audio/button_tomb.mp3']
}
);
ig.game.clockTickSound=new Howl({
urls:['media/audio/clock_tick.ogg','media/audio/clock_tick.mp3']
}
);
ig.game.clockTockSound=new Howl({
urls:['media/audio/clock_tock.ogg','media/audio/clock_tock.mp3']
}
);
ig.game.tileDropSound=new Howl({
urls:['media/audio/tile_drop.ogg','media/audio/tile_drop.mp3']
}
);
ig.game.swapSound=new Howl({
urls:['media/audio/ZombieBite.ogg','media/audio/ZombieBite.mp3'],loop:false
}
);
ig.game.matchSound=new Howl({
urls:['media/audio/match.ogg','media/audio/match.mp3']
}
);
ig.game.comboSound=new Howl({
urls:['media/audio/combo.ogg','media/audio/combo.mp3']
}
);
ig.game.bombSound=new Howl({
urls:['media/audio/bomb.ogg','media/audio/bomb.mp3']
}
);
ig.game.PowerUpZSound=new Howl({
urls:['media/audio/PowerUpZ.ogg','media/audio/PowerUpZ.mp3']
}
);
ig.game.PowerUpASound=new Howl({
urls:['media/audio/PowerUpA.ogg','media/audio/PowerUpA.mp3']
}
);
ig.game.PowerUpOSound=new Howl({
urls:['media/audio/PowerUpO.ogg','media/audio/PowerUpO.mp3']
}
);
ig.game.steamSound=new Howl({
urls:['media/audio/steam.ogg','media/audio/steam.mp3']
}
);
ig.game.electricSound=new Howl({
urls:['media/audio/electric.ogg','media/audio/electric.mp3']
}
);
ig.game.gunSound=new Howl({
urls:['media/audio/gun.ogg','media/audio/gun.mp3']
}
);
ig.game.axeStartSound=new Howl({
urls:['media/audio/axe_start.ogg','media/audio/axe_start.mp3']
}
);
ig.game.axeChopSound=new Howl({
urls:['media/audio/axe_chop.ogg','media/audio/axe_chop.mp3'],sprite:{
chop1:[0,1111],chop2:[999,1400]
}

}
);
ig.game.axeDropSound=new Howl({
urls:['media/audio/axe_drop.ogg','media/audio/axe_drop.mp3']
}
);
ig.game.starSound=new Howl({
urls:['media/audio/star.ogg','media/audio/gun-star.mp3']
}
);
ig.game.sampleSound=new Howl({
urls:['media/audio/ZombieBite.ogg','media/audio/ZombieBite.mp3'],loop:true
}
);

}
,finalize:function(){
var M8=809310968;
if(v5M.z.G(0,1603522)!==M8){
ig.music.play();
Howler.unmute();
Howler.mute();
incrementTimeSpent();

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
var u8=937130013;
if(v5M.z.G(0,3037948)===u8){
$('#play').attr('onclick','ig.game.setupJukebox();
ig.game.pressPlay();
ig.game.staticSound.play();
');

}
else{
console.log('localstorage is not available');
ig.game.jukebox.player.resume(ig.game.jukebox.player.backgroundMusic.start);
console.log('showing debug menu ...');
alert('wrong command/type in param force-rotate. Defaulting value to portrait');
MarketJS.Initialize('ahVzfm1hcmtldGpzLWdhbWVjZW50ZXJyFQsSCFVzZXJHYW1lGICAgIDAhb8KDA');

}

}
,removeLoadingWheel:function(){
var C1=-1750310363;
if(v5M.z.G(0,9276938)===C1){
try{
$('#ajaxbar').css('background','none');

}
catch(err){
console.log(err);

}

}
else{
this.finalize();
}

}
,showDebugMenu:function(){
var v1=196931460;
if(v5M.z.G(0,9725913)!==v1){
MobileAdInGameEnd.Initialize();
ig.game.startGame();
$('#ajaxbar').css('background','none');
this.director.loadLevel(this.director.currentLevel);

}
else{
console.log('showing debug menu ...');
ig.Entity._debugShowBoxes=true;
$('.ig_debug').show();

}

}
,setupLocalStorage:function(){
var o7=966921430;
if(v5M.z.G(0,2829900)===o7){
try{
this.storage=new ig.Storage();

}
catch(e){

}
var key='playerStats-zombiegems';

}
else{
ig.game.jukebox.player.resume();
Howler.unmute();
this.initSfx();
$('#ajaxbar').css('background','none');

}
if(!this.playerStats)this.resetPlayerStats();
var value=this.playerStats;
if(this.storage.isSet(key)){
var canLoadFromStorage=true;
for(var keyKey in this.storage.get(key)){
if(!this.playerStats[keyKey]&&canLoadFromStorage){
if(this.playerStats[keyKey]!==0){
canLoadFromStorage=false;
return this.submitStats();

}

}

}
if(canLoadFromStorage=true){
for(var stat in this.storage.get(key)){
this.playerStats[stat]=this.storage.get(key)[stat];

}

}

}
else{
console.log('no localstorage before, creating...');
this.submitStats();

}

}
,setupDesktopMusic:function(){
var d7=1536658888;
if(v5M.z.G(0,3532541)===d7){
ig.music.add('media/audio/background.*','background');

}
else{
console.log('force rotate to horizontal');
this.initSfx();

}

}
,setupMarketJSAPI:function(){
var q6=-480252482;
if(v5M.z.G(0,5649688)!==q6){
ig.main('#canvas',MyGame,60,mobileWidth,mobileHeight,1,ig.SplashLoader);
Howler.volume(0.5);

}
else{
MarketJS.Initialize('ahVzfm1hcmtldGpzLWdhbWVjZW50ZXJyFQsSCFVzZXJHYW1lGICAgIDAhb8KDA');

}

}
,startGame:function(){
var A6=-1120017413;
if(v5M.z.G(0,9203639)!==A6){
ig.resources[i].stop();
this.startGame();
console.log('Game Resumed');
Howler.mute();

}
else{
ig.game.stopAllSounds();

}
this.director=new ig.Director(this,[LevelOpening,LevelMainMenu,LevelGame]);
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
ig.game.spawnEntity(EntityPointerSelector,25,25,{
size:{
x:5,y:5
}

}
);
ig.game.updateAudio();

}
,playBackgroundMusic:function(){
var a4=1068999666;
if(v5M.z.G(0,4841370)===a4){
if(ig.ua.mobile){
if(this.pausePosition){
ig.game.jukebox.player.resume(this.pausePosition);

}

}
else{
ig.music.play();

}

}
else{
ig.game.spawnEntity(EntityPointerSelector,25,25,{
size:{
x:5,y:5
}

}
);
MobileAdInGameEnd.Initialize();
console.log('serving universal version ...');
this.mute();
this.resetPlayerStats();

}

}
,stopBackgroundMusic:function(){
var z9=1474409707;
if(v5M.z.G(0,7689914)===z9){
if(ig.ua.mobile){
if(ig.game.jukebox)this.pausePosition=ig.game.jukebox.player.pause();

}
else{
ig.music.pause();

}

}
else{
ig.resources[i].stop();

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
,submitStats:function(){
var Y9=976229459;
if(v5M.z.G(0,2528528)===Y9){
console.log('playerStats saved');
var key='playerStats-zombiegems',value=this.playerStats;

}
else{
ig.game.startGame();
ig.game.stopBackgroundMusic();
Howler.unmute();
this.stopBackgroundMusic();

}
try{
this.storage.set(key,value);

}
catch(e){
if((e.name).toUpperCase()=='QUOTA_EXCEEDED_ERR'){
console.log('localstorage is not available');

}

}

}
,resetPlayerStats:function(){
ig.log('resetting player stats ...');
this.playerStats={
musicVolume:0.5,musicToggle:true,soundsVolume:0.5,soundsToggle:true,highZombie:0,highCombo:0,highPowerUp:0,highScore:0,
}
;

}
,setupControls:function(){
var D5w=-757476531;
if(v5M.z.G(0,5347857)!==D5w){
Howler.volume(ig.game.playerStats.soundsVolume);
MarketJS.MultiMetric.Write(payload);
MobileAdInGameEnd.Initialize();

}
else{
ig.input.unbindAll();

}
ig.input.initMouse();
ig.input.bind(ig.KEY.MOUSE1,'click');

}
,setupJukebox:function(){
var k5w=1193712879;
if(v5M.z.G(0,2827287)!==k5w){
MobileAdInGameFooter.Initialize();
Howler.volume(0.5);
window.setInterval(function(){
incrementTimeSpent();

}
,1000);
ig.resources[i].stop();
ig.game.showOverlay(['play']);

}
else{
if(ig.ua.mobile){
this.jukebox=new ig.Jukebox();

}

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
var g0w=1807797134;
if(v5M.z.G(0,7237512)===g0w){
ig.system.stopRunLoop.call(ig.system);

}
else{
this.resetPlayerStats();
this.removeLoadingWheel();

}
console.log('Game Paused');

}
,resumeGame:function(){
ig.system.startRunLoop.call(ig.system);
console.log('Game Resumed');

}
,mute:function(){
if(ig.Sound.enabled){
$('#btn-mute').attr('src','media/buttons/button-sound-off3.png');
this.mute();

}
else{
$('#btn-mute').attr('src','media/buttons/button-sound-on3.png');
this.unmute();

}

}
,updateAudio:function(){
if(ig.game.playerStats.musicToggle){
if(!ig.ua.mobile){
if(ig.game.playerStats.musicVolume>0&&ig.game.playerStats.musicVolume<1){
ig.music.volume=ig.game.playerStats.musicVolume;

}
else{
ig.music.volume=0.5;

}
ig.Sound.enabled=true;
ig.music.play();

}
else{
if(ig.game.jukebox){
if(ig.game.playerStats.musicVolume>0&&ig.game.playerStats.musicVolum<1){
ig.game.jukebox.player.setVolume(ig.game.playerStats.musicVolume);

}
else{
ig.game.jukebox.player.setVolume(0.5);

}
ig.game.jukebox.player.resume();

}

}

}
else{
if(!ig.ua.mobile){
ig.Sound.enabled=false;
ig.music.pause();

}
else{
if(ig.game.jukebox)ig.game.jukebox.player.pause();

}

}
if(ig.game.playerStats.soundsToggle){
if(ig.game.playerStats.soundsVolume>0&&ig.game.playerStats.soundsVolume<1){
Howler.volume(ig.game.playerStats.soundsVolume);

}
else{
Howler.volume(0.5);

}
Howler.unmute();

}
else{
Howler.mute();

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
ig.Sound.enabled=false;
Howler.mute();
ig.game.stopBackgroundMusic();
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
if(ig.game.jukebox.player){
if(ig.game.playerStats.musicToggle){
if(!ig.game.jukebox.player.getCurrentTime())ig.game.jukebox.player.resume();
if(ig.game.jukebox.player.settings.spritemap.music&&ig.game.jukebox.player.settings.spritemap.music.loop){
if(ig.game.jukebox.player.getCurrentTime()>=ig.game.jukebox.player.settings.spritemap.music.end){
ig.game.jukebox.player.resume(ig.game.jukebox.player.settings.spritemap.music.start);

}

}
else if(ig.game.jukebox.player.isPlaying&&ig.game.jukebox.player.isPlaying.loop){
if(ig.game.jukebox.player.getCurrentTime()>=ig.game.jukebox.player.isPlaying.end){
ig.game.jukebox.player.resume(ig.game.jukebox.player.isPlaying.start);

}

}
else if(ig.game.jukebox.player.backgroundMusic&&ig.game.jukebox.player.backgroundMusic.loop){
if(ig.game.jukebox.player.getCurrentTime()>=ig.game.jukebox.player.backgroundMusic.end){
ig.game.jukebox.player.resume(ig.game.jukebox.player.backgroundMusic.start);

}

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
var X0w=155043155;
if(v5M.z.G(0,4899591)!==X0w){
ig.game.jukebox.player.setVolume(ig.game.playerStats.musicVolume);
ig.input.bind(ig.KEY.MOUSE1,'click');
ig.main('#canvas',MyGame,60,mobileWidth,mobileHeight,1,ig.SplashLoader);
console.log('serving desktop version ...');
this.setupMarketJSAPI();

}
else{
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

}
,debugEnable:function(){
var P2w=-2103485848;
if(v5M.z.G(0,6736998)!==P2w){
ig.resources[i].stop();
this.debugEnable();
ig.resources[i].stop();
console.log('localstorage is not available');

}
else{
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

