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
},
TUTORIAL:{
1:"Attention soldier! ",2:"A virus spreading on this planet is turning our friends into zombies.",3:"To protect those left, you are our last line of defense.",4:"Don't let the zombies reach the red zone. ",5:" ",6:"Zombie can appear from nowhere.",7:"Point your gun at them, and take them out before they reach you!",8:"Point your gun at them, and take them out before they reach you!",9:"Good job! When the zombie is killed, a power-up may be left behind.",10:"Shoot the power-up to change weapons.",
11:"Try to shoot the power-up to change weapons.",12:"Your weapon has been changed to new weapon.",13:"Different weapons have their own effects, lets try it. ",14:"Different weapons have their own effects, lets try it. ",15:"The banana will slow down the zombies.",16:"Be careful and conserve your ammo.",17:"Remember to use the points earned to upgrade the weapons in the shop.",18:"Alright! Incoming! ",19:" "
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
function d(b,n,j){
if(j===c&&1===b.nodeType)if(j="data-"+n.replace(sc,"-$1").toLowerCase(),j=b.getAttribute(j),"string"==typeof j){
try{
j="true"===j?!0:"false"===j?!1:"null"===j?null:+j+""===j?+j:tc.test(j)?e.parseJSON(j):j
}catch(y){

}e.data(b,n,j)
}else j=c;
return j
}function f(b){
for(var n in b)if(!("data"===n&&e.isEmptyObject(b[n]))&&"toJSON"!==n)return!1;
return!0
}function g(){
return!1
}function p(){
return!0
}function z(b){
return!b||!b.parentNode||11===b.parentNode.nodeType
}function q(b,
n){
do b=b[n];
while(b&&1!==b.nodeType);
return b
}function x(b,n,c){
n=n||0;
if(e.isFunction(n))return e.grep(b,function(b,t){
return!!n.call(b,t,b)===c
});
if(n.nodeType)return e.grep(b,function(b){
return b===n===c
});
if("string"==typeof n){
var y=e.grep(b,function(b){
return 1===b.nodeType
});
if(uc.test(n))return e.filter(n,y,!c);
n=e.filter(n,y)
}return e.grep(b,function(b){
return 0<=e.inArray(b,n)===c
})
}function A(b){
var n=wb.split("|");
b=b.createDocumentFragment();
if(b.createElement)for(;
n.length;
)b.createElement(n.pop());

return b
}function u(b,n){
if(1===n.nodeType&&e.hasData(b)){
var c,y,d;
y=e._data(b);
var s=e._data(n,y),l=y.events;
if(l)for(c in delete s.handle,s.events={

},l){
y=0;
for(d=l[c].length;
y<d;
y++)e.event.add(n,c,l[c][y])
}s.data&&(s.data=e.extend({

},s.data))
}
}function m(b,n){
var c;
1===n.nodeType&&(n.clearAttributes&&n.clearAttributes(),n.mergeAttributes&&n.mergeAttributes(b),c=n.nodeName.toLowerCase(),"object"===c?(n.parentNode&&(n.outerHTML=b.outerHTML),e.support.html5Clone&&b.innerHTML&&!e.trim(n.innerHTML)&&
(n.innerHTML=b.innerHTML)):"input"===c&&xb.test(b.type)?(n.defaultChecked=n.checked=b.checked,n.value!==b.value&&(n.value=b.value)):"option"===c?n.selected=b.defaultSelected:"input"===c||"textarea"===c?n.defaultValue=b.defaultValue:"script"===c&&n.text!==b.text&&(n.text=b.text),n.removeAttribute(e.expando))
}function r(b){
return"undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName("*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll("*"):[]
}function v(b){
xb.test(b.type)&&(b.defaultChecked=
b.checked)
}function M(b,n){
if(n in b)return n;
for(var c=n.charAt(0).toUpperCase()+n.slice(1),e=n,d=yb.length;
d--;
)if(n=yb[d]+c,n in b)return n;
return e
}function L(b,n){
return b=n||b,"none"===e.css(b,"display")||!e.contains(b.ownerDocument,b)
}function K(b,n){
for(var c,y,d=[],s=0,l=b.length;
s<l;
s++)c=b[s],c.style&&(d[s]=e._data(c,"olddisplay"),n?(!d[s]&&"none"===c.style.display&&(c.style.display=""),""===c.style.display&&L(c)&&(d[s]=e._data(c,"olddisplay",I(c.nodeName)))):(y=Q(c,"display"),!d[s]&&"none"!==
y&&e._data(c,"olddisplay",y)));
for(s=0;
s<l;
s++)if(c=b[s],c.style&&(!n||"none"===c.style.display||""===c.style.display))c.style.display=n?d[s]||"":"none";
return b
}function D(b,n,c){
return(b=vc.exec(n))?Math.max(0,b[1]-(c||0))+(b[2]||"px"):n
}function Xa(b,n,c,y){
n=c===(y?"border":"content")?4:"width"===n?1:0;
for(var d=0;
4>n;
n+=2)"margin"===c&&(d+=e.css(b,c+ea[n],!0)),y?("content"===c&&(d-=parseFloat(Q(b,"padding"+ea[n]))||0),"margin"!==c&&(d-=parseFloat(Q(b,"border"+ea[n]+"Width"))||0)):(d+=parseFloat(Q(b,
"padding"+ea[n]))||0,"padding"!==c&&(d+=parseFloat(Q(b,"border"+ea[n]+"Width"))||0));
return d
}function J(b,n,c){
var y="width"===n?b.offsetWidth:b.offsetHeight,d=!0,s=e.support.boxSizing&&"border-box"===e.css(b,"boxSizing");
if(0>=y||null==y){
y=Q(b,n);
if(0>y||null==y)y=b.style[n];
if(ya.test(y))return y;
d=s&&(e.support.boxSizingReliable||y===b.style[n]);
y=parseFloat(y)||0
}return y+Xa(b,n,c||(s?"border":"content"),d)+"px"
}function I(b){
if(Ya[b])return Ya[b];
var c=e("<"+b+">").appendTo(C.body),j=c.css("display");

c.remove();
if("none"===j||""===j){
la=C.body.appendChild(la||e.extend(C.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!ma||!la.createElement)ma=(la.contentWindow||la.contentDocument).document,ma.write("<!doctype html><html><body>"),ma.close();
c=ma.body.appendChild(ma.createElement(b));
j=Q(c,"display");
C.body.removeChild(la)
}return Ya[b]=j,j
}function P(b,c,j,y){
var d;
if(e.isArray(c))e.each(c,function(c,n){
j||wc.test(b)?y(b,n):P(b+"["+("object"==typeof n?c:"")+"]",n,j,y)
});
else if(!j&&
"object"===e.type(c))for(d in c)P(b+"["+d+"]",c[d],j,y);
else y(b,c)
}function za(b){
return function(c,j){
"string"!=typeof c&&(j=c,c="*");
var y,d,s=c.toLowerCase().split(fa),l=0,m=s.length;
if(e.isFunction(j))for(;
l<m;
l++)y=s[l],(d=/^\+/.test(y))&&(y=y.substr(1)||"*"),y=b[y]=b[y]||[],y[d?"unshift":"push"](j)
}
}function na(b,n,j,e,d,s){
d=d||n.dataTypes[0];
s=s||{

};
s[d]=!0;
var l;
d=b[d];
for(var m=0,f=d?d.length:0,g=b===Za;
m<f&&(g||!l);
m++)l=d[m](n,j,e),"string"==typeof l&&(!g||s[l]?l=c:(n.dataTypes.unshift(l),
l=na(b,n,j,e,l,s)));
return(g||!l)&&!s["*"]&&(l=na(b,n,j,e,"*",s)),l
}function sa(b,n){
var j,y,d=e.ajaxSettings.flatOptions||{

};
for(j in n)n[j]!==c&&((d[j]?b:y||(y={

}))[j]=n[j]);
y&&e.extend(!0,b,y)
}function zb(){
try{
return new b.XMLHttpRequest
}catch(t){

}
}function Ab(){
return setTimeout(function(){
Aa=c
},0),Aa=e.now()
}function Bb(b,c,j){
var y,d=0,s=Ba.length,l=e.Deferred().always(function(){
delete m.elem
}),m=function(){
for(var c=Aa||Ab(),c=Math.max(0,f.startTime+f.duration-c),n=1-(c/f.duration||0),j=
0,e=f.tweens.length;
j<e;
j++)f.tweens[j].run(n);
return l.notifyWith(b,[f,n,c]),1>n&&e?c:(l.resolveWith(b,[f]),!1)
},f=l.promise({
elem:b,props:e.extend({

},c),opts:e.extend(!0,{
specialEasing:{

}
},j),originalProperties:c,originalOptions:j,startTime:Aa||Ab(),duration:j.duration,tweens:[],createTween:function(c,n){
var j=e.Tween(b,f.opts,c,n,f.opts.specialEasing[c]||f.opts.easing);
return f.tweens.push(j),j
},stop:function(c){
for(var n=0,j=c?f.tweens.length:0;
n<j;
n++)f.tweens[n].run(1);
return c?l.resolveWith(b,
[f,c]):l.rejectWith(b,[f,c]),this
}
});
c=f.props;
j=f.opts.specialEasing;
var g,r,v,q;
for(y in c)if(g=e.camelCase(y),r=j[g],v=c[y],e.isArray(v)&&(r=v[1],v=c[y]=v[0]),y!==g&&(c[g]=v,delete c[y]),(q=e.cssHooks[g])&&"expand"in q)for(y in v=q.expand(v),delete c[g],v)y in c||(c[y]=v[y],j[y]=r);
else j[g]=r;
for(;
d<s;
d++)if(y=Ba[d].call(f,b,c,f.opts))return y;
var p=f;
e.each(c,function(b,t){
for(var c=(ta[b]||[]).concat(ta["*"]),n=0,j=c.length;
n<j&&!c[n].call(p,b,t);
n++);

});
return e.isFunction(f.opts.start)&&f.opts.start.call(b,
f),e.fx.timer(e.extend(m,{
anim:f,queue:f.opts.queue,elem:b
})),f.progress(f.opts.progress).done(f.opts.done,f.opts.complete).fail(f.opts.fail).always(f.opts.always)
}function S(b,c,j,e,d){
return new S.prototype.init(b,c,j,e,d)
}function Ca(b,c){
var j,e={
height:b
},d=0;
for(c=c?1:0;
4>d;
d+=2-c)j=ea[d],e["margin"+j]=e["padding"+j]=b;
return c&&(e.opacity=e.width=b),e
}function Cb(b){
return e.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var Db,Da,C=b.document,yc=b.location,zc=b.navigator,Ac=
b.jQuery,Bc=b.$,Eb=Array.prototype.push,Z=Array.prototype.slice,Fb=Array.prototype.indexOf,Cc=Object.prototype.toString,$a=Object.prototype.hasOwnProperty,ab=String.prototype.trim,e=function(b,c){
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
constructor:e,init:function(b,n,j){
var y,d;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&">"===b.charAt(b.length-1)&&3<=b.length?y=[null,b,null]:y=Fc.exec(b);

if(y&&(y[1]||!n)){
if(y[1])return n=n instanceof e?n[0]:n,d=n&&n.nodeType?n.ownerDocument||n:C,b=e.parseHTML(y[1],d,!0),Gb.test(y[1])&&e.isPlainObject(n)&&this.attr.call(b,n,!0),e.merge(this,b);
if((n=C.getElementById(y[2]))&&n.parentNode){
if(n.id!==y[2])return j.find(b);
this.length=1;
this[0]=n
}return this.context=C,this.selector=b,this
}return!n||n.jquery?(n||j).find(b):this.constructor(n).find(b)
}return e.isFunction(b)?j.ready(b):(b.selector!==c&&(this.selector=b.selector,this.context=b.context),e.makeArray(b,
this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return Z.call(this)
},get:function(b){
return null==b?this.toArray():0>b?this[this.length+b]:this[b]
},pushStack:function(b,c,j){
b=e.merge(this.constructor(),b);
return b.prevObject=this,b.context=this.context,"find"===c?b.selector=this.selector+(this.selector?" ":"")+j:c&&(b.selector=this.selector+"."+c+"("+j+")"),b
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
return this.pushStack(Z.apply(this,arguments),"slice",Z.call(arguments).join(","))
},map:function(b){
return this.pushStack(e.map(this,function(c,j){
return b.call(c,j,c)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Eb,sort:[].sort,splice:[].splice
};
e.fn.init.prototype=e.fn;
e.extend=e.fn.extend=function(){
var b,n,
j,y,d,s,l=arguments[0]||{

},f=1,m=arguments.length,g=!1;
"boolean"==typeof l&&(g=l,l=arguments[1]||{

},f=2);
"object"!=typeof l&&!e.isFunction(l)&&(l={

});
for(m===f&&(l=this,--f);
f<m;
f++)if(null!=(b=arguments[f]))for(n in b)j=l[n],y=b[n],l!==y&&(g&&y&&(e.isPlainObject(y)||(d=e.isArray(y)))?(d?(d=!1,s=j&&e.isArray(j)?j:[]):s=j&&e.isPlainObject(j)?j:{

},l[n]=e.extend(g,s,y)):y!==c&&(l[n]=y));
return l
};
e.extend({
noConflict:function(t){
return b.$===e&&(b.$=Bc),t&&b.jQuery===e&&(b.jQuery=Ac),e
},isReady:!1,readyWait:1,
holdReady:function(b){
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
},type:function(b){
return null==
b?String(b):Hb[Cc.call(b)]||"object"
},isPlainObject:function(b){
if(!b||"object"!==e.type(b)||b.nodeType||e.isWindow(b))return!1;
try{
if(b.constructor&&!$a.call(b,"constructor")&&!$a.call(b.constructor.prototype,"isPrototypeOf"))return!1
}catch(n){
return!1
}for(var j in b);
return j===c||$a.call(b,j)
},isEmptyObject:function(b){
for(var c in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,c,j){
var y;
return!b||"string"!=typeof b?null:("boolean"==typeof c&&(j=c,c=0),c=c||C,(y=
Gb.exec(b))?[c.createElement(y[1])]:(y=e.buildFragment([b],c,j?null:[]),e.merge([],(y.cacheable?e.clone(y.fragment):y.fragment).childNodes)))
},parseJSON:function(t){
if(!t||"string"!=typeof t)return null;
t=e.trim(t);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(t);
if(Gc.test(t.replace(Ic,"@").replace(Jc,"]").replace(Hc,"")))return(new Function("return "+t))();
e.error("Invalid JSON: "+t)
},parseXML:function(t){
var n,j;
if(!t||"string"!=typeof t)return null;
try{
b.DOMParser?(j=new DOMParser,n=j.parseFromString(t,
"text/xml")):(n=new ActiveXObject("Microsoft.XMLDOM"),n.async="false",n.loadXML(t))
}catch(y){
n=c
}return(!n||!n.documentElement||n.getElementsByTagName("parsererror").length)&&e.error("Invalid XML: "+t),n
},noop:function(){

},globalEval:function(t){
t&&Dc.test(t)&&(b.execScript||function(t){
b.eval.call(b,t)
})(t)
},camelCase:function(b){
return b.replace(Kc,"ms-").replace(Lc,Mc)
},nodeName:function(b,c){
return b.nodeName&&b.nodeName.toLowerCase()===c.toLowerCase()
},each:function(b,n,j){
var y,d=0,s=b.length,
l=s===c||e.isFunction(b);
if(j)if(l)for(y in b){
if(!1===n.apply(b[y],j))break
}else for(;
d<s&&!1!==n.apply(b[d++],j);
);
else if(l)for(y in b){
if(!1===n.call(b[y],y,b[y]))break
}else for(;
d<s&&!1!==n.call(b[d],d,b[d++]);
);
return b
},trim:ab&&!ab.call("\ufeff\u00a0")?function(b){
return null==b?"":ab.call(b)
}:function(b){
return null==b?"":(b+"").replace(Ec,"")
},makeArray:function(b,c){
var j,y=c||[];
return null!=b&&(j=e.type(b),null==b.length||"string"===j||"function"===j||"regexp"===j||e.isWindow(b)?Eb.call(y,
b):e.merge(y,b)),y
},inArray:function(b,c,j){
var e;
if(c){
if(Fb)return Fb.call(c,b,j);
e=c.length;
for(j=j?0>j?Math.max(0,e+j):j:0;
j<e;
j++)if(j in c&&c[j]===b)return j
}return-1
},merge:function(b,n){
var j=n.length,e=b.length,d=0;
if("number"==typeof j)for(;
d<j;
d++)b[e++]=n[d];
else for(;
n[d]!==c;
)b[e++]=n[d++];
return b.length=e,b
},grep:function(b,c,j){
var e,d=[],s=0,l=b.length;
for(j=!!j;
s<l;
s++)e=!!c(b[s],s),j!==e&&d.push(b[s]);
return d
},map:function(b,n,j){
var y,d,s=[],l=0,f=b.length;
if(b instanceof e||
f!==c&&"number"==typeof f&&(0<f&&b[0]&&b[f-1]||0===f||e.isArray(b)))for(;
l<f;
l++)y=n(b[l],l,j),null!=y&&(s[s.length]=y);
else for(d in b)y=n(b[d],d,j),null!=y&&(s[s.length]=y);
return s.concat.apply([],s)
},guid:1,proxy:function(b,n){
var j,y,d;
return"string"==typeof n&&(j=b[n],n=b,b=j),e.isFunction(b)?(y=Z.call(arguments,2),d=function(){
return b.apply(n,y.concat(Z.call(arguments)))
},d.guid=b.guid=b.guid||e.guid++,d):c
},access:function(b,n,j,y,d,s,l){
var f,m=null==j,g=0,r=b.length;
if(j&&"object"==typeof j){
for(g in j)e.access(b,
n,g,j[g],1,s,y);
d=1
}else if(y!==c){
f=l===c&&e.isFunction(y);
m&&(f?(f=n,n=function(b,t,c){
return f.call(e(b),c)
}):(n.call(b,y),n=null));
if(n)for(;
g<r;
g++)n(b[g],j,f?y.call(b[g],g,n(b[g],j)):y,l);
d=1
}return d?b:m?n.call(b):r?n(b[0],j):s
},now:function(){
return(new Date).getTime()
}
});
e.ready.promise=function(t){
if(!Da)if(Da=e.Deferred(),"complete"===C.readyState)setTimeout(e.ready,1);
else if(C.addEventListener)C.addEventListener("DOMContentLoaded",Fa,!1),b.addEventListener("load",e.ready,!1);
else{
C.attachEvent("onreadystatechange",
Fa);
b.attachEvent("onload",e.ready);
var c=!1;
try{
c=null==b.frameElement&&C.documentElement
}catch(j){

}c&&c.doScroll&&function B(){
if(!e.isReady){
try{
c.doScroll("left")
}catch(b){
return setTimeout(B,50)
}e.ready()
}
}()
}return Da.promise(t)
};
e.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,c){
Hb["[object "+c+"]"]=c.toLowerCase()
});
Db=e(C);
var Ib={

};
e.Callbacks=function(b){
var n;
if("string"==typeof b){
if(!(n=Ib[b])){
n=b;
var j=Ib[n]={

};
n=(e.each(n.split(fa),function(b,
t){
j[t]=!0
}),j)
}
}else n=e.extend({

},b);
b=n;
var d,B,s,l,f,m,g=[],r=!b.once&&[],v=function(c){
d=b.memory&&c;
B=!0;
m=l||0;
l=0;
f=g.length;
for(s=!0;
g&&m<f;
m++)if(!1===g[m].apply(c[0],c[1])&&b.stopOnFalse){
d=!1;
break
}s=!1;
g&&(r?r.length&&v(r.shift()):d?g=[]:q.disable())
},q={
add:function(){
if(g){
var c=g.length;
(function xc(c){
e.each(c,function(c,n){
var j=e.type(n);
"function"===j&&(!b.unique||!q.has(n))?g.push(n):n&&n.length&&"string"!==j&&xc(n)
})
})(arguments);
s?f=g.length:d&&(l=c,v(d))
}return this
},remove:function(){
return g&&
e.each(arguments,function(b,t){
for(var c;
-1<(c=e.inArray(t,g,c));
)g.splice(c,1),s&&(c<=f&&f--,c<=m&&m--)
}),this
},has:function(b){
return-1<e.inArray(b,g)
},empty:function(){
return g=[],this
},disable:function(){
return g=r=d=c,this
},disabled:function(){
return!g
},lock:function(){
return r=c,d||q.disable(),this
},locked:function(){
return!r
},fireWith:function(b,t){
return t=t||[],t=[b,t.slice?t.slice():t],g&&(!B||r)&&(s?r.push(t):v(t)),this
},fire:function(){
return q.fireWith(this,arguments),this
},fired:function(){
return!!B
}
};

return q
};
e.extend({
Deferred:function(b){
var c=[["resolve","done",e.Callbacks("once memory"),"resolved"],["reject","fail",e.Callbacks("once memory"),"rejected"],["notify","progress",e.Callbacks("memory")]],j="pending",d={
state:function(){
return j
},always:function(){
return B.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return e.Deferred(function(t){
e.each(c,function(c,n){
var j=n[0],d=b[c];
B[n[1]](e.isFunction(d)?function(){
var b=d.apply(this,arguments);
b&&e.isFunction(b.promise)?
b.promise().done(t.resolve).fail(t.reject).progress(t.notify):t[j+"With"](this===B?t:this,[b])
}:t[j])
});
b=null
}).promise()
},promise:function(b){
return null!=b?e.extend(b,d):d
}
},B={

};
return d.pipe=d.then,e.each(c,function(b,t){
var e=t[2],f=t[3];
d[t[1]]=e.add;
f&&e.add(function(){
j=f
},c[b^1][2].disable,c[2][2].lock);
B[t[0]]=e.fire;
B[t[0]+"With"]=e.fireWith
}),d.promise(B),b&&b.call(B,B),B
},when:function(b){
var c=0,j=Z.call(arguments),d=j.length,B=1!==d||b&&e.isFunction(b.promise)?d:0,s=1===B?b:e.Deferred(),
l=function(b,t,c){
return function(n){
t[b]=this;
c[b]=1<arguments.length?Z.call(arguments):n;
c===f?s.notifyWith(t,c):--B||s.resolveWith(t,c)
}
},f,m,g;
if(1<d){
f=Array(d);
m=Array(d);
for(g=Array(d);
c<d;
c++)j[c]&&e.isFunction(j[c].promise)?j[c].promise().done(l(c,g,j)).fail(s.reject).progress(l(c,m,f)):--B
}return B||s.resolveWith(g,j),s.promise()
}
});
var Nc=e,bb,O,Ga,ga,Ha,Ia,T,ha,Ja,cb,ua,Jb,H=C.createElement("div");
H.setAttribute("className","t");
H.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";

Ga=H.getElementsByTagName("*");
ga=H.getElementsByTagName("a")[0];
ga.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Ga||!Ga.length)bb={

};
else{
Ha=C.createElement("select");
Ia=Ha.appendChild(C.createElement("option"));
T=H.getElementsByTagName("input")[0];
O={
leadingWhitespace:3===H.firstChild.nodeType,tbody:!H.getElementsByTagName("tbody").length,htmlSerialize:!!H.getElementsByTagName("link").length,style:/top/.test(ga.getAttribute("style")),hrefNormalized:"/a"===ga.getAttribute("href"),opacity:/^0.5/.test(ga.style.opacity),
cssFloat:!!ga.style.cssFloat,checkOn:"on"===T.value,optSelected:Ia.selected,getSetAttribute:"t"!==H.className,enctype:!!C.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==C.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===C.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
T.checked=!0;
O.noCloneChecked=T.cloneNode(!0).checked;

Ha.disabled=!0;
O.optDisabled=!Ia.disabled;
try{
delete H.test
}catch(Pd){
O.deleteExpando=!1
}!H.addEventListener&&H.attachEvent&&H.fireEvent&&(H.attachEvent("onclick",Jb=function(){
O.noCloneEvent=!1
}),H.cloneNode(!0).fireEvent("onclick"),H.detachEvent("onclick",Jb));
T=C.createElement("input");
T.value="t";
T.setAttribute("type","radio");
O.radioValue="t"===T.value;
T.setAttribute("checked","checked");
T.setAttribute("name","t");
H.appendChild(T);
ha=C.createDocumentFragment();
ha.appendChild(H.lastChild);
O.checkClone=
ha.cloneNode(!0).cloneNode(!0).lastChild.checked;
O.appendChecked=T.checked;
ha.removeChild(T);
ha.appendChild(H);
if(H.attachEvent)for(cb in{
submit:!0,change:!0,focusin:!0
})Ja="on"+cb,(ua=Ja in H)||(H.setAttribute(Ja,"return;
"),ua="function"==typeof H[Ja]),O[cb+"Bubbles"]=ua;
bb=(e(function(){
var t,c,j,e,d=C.getElementsByTagName("body")[0];
d&&(t=C.createElement("div"),t.style.cssText="visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",d.insertBefore(t,d.firstChild),c=C.createElement("div"),
t.appendChild(c),c.innerHTML="<table><tr><td></td><td>t</td></tr></table>",j=c.getElementsByTagName("td"),j[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",ua=0===j[0].offsetHeight,j[0].style.display="",j[1].style.display="none",O.reliableHiddenOffsets=ua&&0===j[0].offsetHeight,c.innerHTML="",c.style.cssText="box-sizing:border-box;
-moz-box-sizing:border-box;
-webkit-box-sizing:border-box;
padding:1px;
border:1px;
display:block;
width:4px;
margin-top:1%;
position:absolute;
top:1%;
",O.boxSizing=
4===c.offsetWidth,O.doesNotIncludeMarginInBodyOffset=1!==d.offsetTop,b.getComputedStyle&&(O.pixelPosition="1%"!==(b.getComputedStyle(c,null)||{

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
zoom:1",O.inlineBlockNeedsLayout=3===c.offsetWidth,c.style.display="block",c.style.overflow="visible",c.innerHTML="<div></div>",c.firstChild.style.width="5px",O.shrinkWrapBlocks=3!==c.offsetWidth,t.style.zoom=1),d.removeChild(t))
}),ha.removeChild(H),Ga=ga=Ha=Ia=T=ha=H=null,O)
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
},data:function(b,n,j,d){
if(e.acceptData(b)){
var B,s,l=e.expando,f="string"==typeof n,m=b.nodeType,g=m?e.cache:b,r=m?b[l]:b[l]&&l;
if(r&&g[r]&&(d||g[r].data)||!(f&&j===c)){
r||(m?b[l]=r=e.deletedIds.pop()||e.guid++:r=l);
g[r]||(g[r]={

},
m||(g[r].toJSON=e.noop));
if("object"==typeof n||"function"==typeof n)d?g[r]=e.extend(g[r],n):g[r].data=e.extend(g[r].data,n);
return B=g[r],d||(B.data||(B.data={

}),B=B.data),j!==c&&(B[e.camelCase(n)]=j),f?(s=B[n],null==s&&(s=B[e.camelCase(n)])):s=B,s
}
}
},removeData:function(b,c,j){
if(e.acceptData(b)){
var d,B,s,l=b.nodeType,m=l?e.cache:b,g=l?b[e.expando]:e.expando;
if(m[g]){
if(c&&(d=j?m[g]:m[g].data)){
e.isArray(c)||(c in d?c=[c]:(c=e.camelCase(c),c in d?c=[c]:c=c.split(" ")));
B=0;
for(s=c.length;
B<s;
B++)delete d[c[B]];

if(!(j?f:e.isEmptyObject)(d))return
}if(j||!(delete m[g].data,!f(m[g])))l?e.cleanData([b],!0):e.support.deleteExpando||m!=m.window?delete m[g]:m[g]=null
}
}
},_data:function(b,c,j){
return e.data(b,c,j,!0)
},acceptData:function(b){
var c=b.nodeName&&e.noData[b.nodeName.toLowerCase()];
return!c||!0!==c&&b.getAttribute("classid")===c
}
});
e.fn.extend({
data:function(b,n){
var j,y,B,s,l,f=this[0],m=0,g=null;
if(b===c){
if(this.length&&(g=e.data(f),1===f.nodeType&&!e._data(f,"parsedAttrs"))){
B=f.attributes;
for(l=B.length;
m<
l;
m++)s=B[m].name,s.indexOf("data-")||(s=e.camelCase(s.substring(5)),d(f,s,g[s]));
e._data(f,"parsedAttrs",!0)
}return g
}return"object"==typeof b?this.each(function(){
e.data(this,b)
}):(j=b.split(".",2),j[1]=j[1]?"."+j[1]:"",y=j[1]+"!",e.access(this,function(n){
if(n===c)return g=this.triggerHandler("getData"+y,[j[0]]),g===c&&f&&(g=e.data(f,b),g=d(f,b,g)),g===c&&j[1]?this.data(j[0]):g;
j[1]=n;
this.each(function(){
var c=e(this);
c.triggerHandler("setData"+y,j);
e.data(this,b,n);
c.triggerHandler("changeData"+
y,j)
})
},null,n,1<arguments.length,null,!1))
},removeData:function(b){
return this.each(function(){
e.removeData(this,b)
})
}
});
e.extend({
queue:function(b,c,j){
var d;
if(b)return c=(c||"fx")+"queue",d=e._data(b,c),j&&(!d||e.isArray(j)?d=e._data(b,c,e.makeArray(j)):d.push(j)),d||[]
},dequeue:function(b,c){
c=c||"fx";
var j=e.queue(b,c),d=j.length,B=j.shift(),s=e._queueHooks(b,c),l=function(){
e.dequeue(b,c)
};
"inprogress"===B&&(B=j.shift(),d--);
B&&("fx"===c&&j.unshift("inprogress"),delete s.stop,B.call(b,l,s));

!d&&s&&s.empty.fire()
},_queueHooks:function(b,c){
var j=c+"queueHooks";
return e._data(b,j)||e._data(b,j,{
empty:e.Callbacks("once memory").add(function(){
e.removeData(b,c+"queue",!0);
e.removeData(b,j,!0)
})
})
}
});
e.fn.extend({
queue:function(b,n){
var j=2;
return"string"!=typeof b&&(n=b,b="fx",j--),arguments.length<j?e.queue(this[0],b):n===c?this:this.each(function(){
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
var e=setTimeout(c,b);
n.stop=function(){
clearTimeout(e)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,n){
var j,d=1,B=e.Deferred(),s=this,l=this.length,f=function(){
--d||B.resolveWith(s,[s])
};
"string"!=typeof b&&(n=b,b=c);
for(b=b||"fx";
l--;
)(j=e._data(s[l],b+"queueHooks"))&&j.empty&&(d++,j.empty.add(f));
return f(),B.promise(n)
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
var c,j,d,B,s,l,f;
if(e.isFunction(b))return this.each(function(c){
e(this).addClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b){
c=b.split(fa);
j=0;
for(d=this.length;
j<d;
j++)if(B=this[j],1===B.nodeType)if(!B.className&&1===c.length)B.className=b;
else{
s=" "+B.className+" ";
l=0;
for(f=c.length;
l<f;
l++)0>s.indexOf(" "+c[l]+" ")&&(s+=c[l]+" ");
B.className=e.trim(s)
}
}return this
},removeClass:function(b){
var n,
j,d,B,s,l,f;
if(e.isFunction(b))return this.each(function(c){
e(this).removeClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b||b===c){
n=(b||"").split(fa);
l=0;
for(f=this.length;
l<f;
l++)if(d=this[l],1===d.nodeType&&d.className){
j=(" "+d.className+" ").replace(Mb," ");
B=0;
for(s=n.length;
B<s;
B++)for(;
0<=j.indexOf(" "+n[B]+" ");
)j=j.replace(" "+n[B]+" "," ");
d.className=b?e.trim(j):""
}
}return this
},toggleClass:function(b,c){
var j=typeof b,d="boolean"==typeof c;
return e.isFunction(b)?this.each(function(j){
e(this).toggleClass(b.call(this,
j,this.className,c),c)
}):this.each(function(){
if("string"===j)for(var B,s=0,l=e(this),f=c,m=b.split(fa);
B=m[s++];
)f=d?f:!l.hasClass(B),l[f?"addClass":"removeClass"](B);
else if("undefined"===j||"boolean"===j)this.className&&e._data(this,"__className__",this.className),this.className=this.className||!1===b?"":e._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var c=0,j=this.length;
c<j;
c++)if(1===this[c].nodeType&&0<=(" "+this[c].className+" ").replace(Mb," ").indexOf(b))return!0;

return!1
},val:function(b){
var n,j,d,B=this[0];
if(arguments.length)return d=e.isFunction(b),this.each(function(j){
var l,B=e(this);
if(1===this.nodeType&&(d?l=b.call(this,j,B.val()):l=b,null==l?l="":"number"==typeof l?l+="":e.isArray(l)&&(l=e.map(l,function(b){
return null==b?"":b+""
})),n=e.valHooks[this.type]||e.valHooks[this.nodeName.toLowerCase()],!n||!("set"in n)||n.set(this,l,"value")===c))this.value=l
});
if(B)return n=e.valHooks[B.type]||e.valHooks[B.nodeName.toLowerCase()],n&&"get"in n&&(j=n.get(B,
"value"))!==c?j:(j=B.value,"string"==typeof j?j.replace(Oc,""):null==j?"":j)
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
var c,j,d=b.selectedIndex,B=[],s=b.options,l="select-one"===b.type;
if(0>d)return null;
b=l?d:0;
for(j=l?d+1:s.length;
b<j;
b++)if(c=s[b],c.selected&&(e.support.optDisabled?!c.disabled:null===c.getAttribute("disabled"))&&(!c.parentNode.disabled||!e.nodeName(c.parentNode,"optgroup"))){
c=e(c).val();

if(l)return c;
B.push(c)
}return l&&!B.length&&s.length?e(s[d]).val():B
},set:function(b,c){
var j=e.makeArray(c);
return e(b).find("option").each(function(){
this.selected=0<=e.inArray(e(this).val(),j)
}),j.length||(b.selectedIndex=-1),j
}
}
},attrFn:{

},attr:function(b,n,j,d){
var B,s,l=b.nodeType;
if(b&&!(3===l||8===l||2===l)){
if(d&&e.isFunction(e.fn[n]))return e(b)[n](j);
if("undefined"==typeof b.getAttribute)return e.prop(b,n,j);
(d=1!==l||!e.isXMLDoc(b))&&(n=n.toLowerCase(),s=e.attrHooks[n]||(Nb.test(n)?Kb:
ba));
if(j!==c){
if(null===j){
e.removeAttr(b,n);
return
}return s&&"set"in s&&d&&(B=s.set(b,j,n))!==c?B:(b.setAttribute(n,j+""),j)
}return s&&"get"in s&&d&&null!==(B=s.get(b,n))?B:(B=b.getAttribute(n),null===B?c:B)
}
},removeAttr:function(b,c){
var j,d,B,s,l=0;
if(c&&1===b.nodeType)for(d=c.split(fa);
l<d.length;
l++)(B=d[l])&&(j=e.propFix[B]||B,s=Nb.test(B),s||e.attr(b,B,""),b.removeAttribute(Ob?B:j),s&&j in b&&(b[j]=!1))
},attrHooks:{
type:{
set:function(b,c){
if(Pc.test(b.nodeName)&&b.parentNode)e.error("type property can't be changed");

else if(!e.support.radioValue&&"radio"===c&&e.nodeName(b,"input")){
var j=b.value;
return b.setAttribute("type",c),j&&(b.value=j),c
}
}
},value:{
get:function(b,c){
return ba&&e.nodeName(b,"button")?ba.get(b,c):c in b?b.value:null
},set:function(b,c,j){
if(ba&&e.nodeName(b,"button"))return ba.set(b,c,j);
b.value=c
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",
usemap:"useMap",frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,n,j){
var d,B,s,l=b.nodeType;
if(b&&!(3===l||8===l||2===l))return s=1!==l||!e.isXMLDoc(b),s&&(n=e.propFix[n]||n,B=e.propHooks[n]),j!==c?B&&"set"in B&&(d=B.set(b,j,n))!==c?d:b[n]=j:B&&"get"in B&&null!==(d=B.get(b,n))?d:b[n]
},propHooks:{
tabIndex:{
get:function(b){
var n=b.getAttributeNode("tabindex");
return n&&n.specified?parseInt(n.value,10):Qc.test(b.nodeName)||Rc.test(b.nodeName)&&b.href?0:c
}
}
}
});
Kb={
get:function(b,
n){
var j,d=e.prop(b,n);
return!0===d||"boolean"!=typeof d&&(j=b.getAttributeNode(n))&&!1!==j.nodeValue?n.toLowerCase():c
},set:function(b,c,j){
var d;
return!1===c?e.removeAttr(b,j):(d=e.propFix[j]||j,d in b&&(b[d]=!0),b.setAttribute(j,j.toLowerCase())),j
}
};
Ob||(Lb={
name:!0,id:!0,coords:!0
},ba=e.valHooks.button={
get:function(b,n){
var j;
return j=b.getAttributeNode(n),j&&(Lb[n]?""!==j.value:j.specified)?j.value:c
},set:function(b,c,j){
var e=b.getAttributeNode(j);
return e||(e=C.createAttribute(j),b.setAttributeNode(e)),
e.value=c+""
}
},e.each(["width","height"],function(b,c){
e.attrHooks[c]=e.extend(e.attrHooks[c],{
set:function(b,t){
if(""===t)return b.setAttribute(c,"auto"),t
}
})
}),e.attrHooks.contenteditable={
get:ba.get,set:function(b,c,j){
""===c&&(c="false");
ba.set(b,c,j)
}
});
e.support.hrefNormalized||e.each(["href","src","width","height"],function(b,n){
e.attrHooks[n]=e.extend(e.attrHooks[n],{
get:function(b){
b=b.getAttribute(n,2);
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
add:function(b,n,j,d,B){
var s,l,f,m,g,r,v,q,p;
if(!(3===b.nodeType||8===b.nodeType||!n||!j||!(s=e._data(b)))){
j.handler&&(v=j,j=v.handler,B=v.selector);

j.guid||(j.guid=e.guid++);
(f=s.events)||(s.events=f={

});
(l=s.handle)||(s.handle=l=function(b){
return"undefined"!=typeof e&&(!b||e.event.triggered!==b.type)?e.event.dispatch.apply(l.elem,arguments):c
},l.elem=b);
n=e.trim(Rb(n)).split(" ");
for(s=0;
s<n.length;
s++){
m=Pb.exec(n[s])||[];
g=m[1];
r=(m[2]||"").split(".").sort();
p=e.event.special[g]||{

};
g=(B?p.delegateType:p.bindType)||g;
p=e.event.special[g]||{

};
m=e.extend({
type:g,origType:m[1],data:d,handler:j,guid:j.guid,selector:B,needsContext:B&&e.expr.match.needsContext.test(B),
namespace:r.join(".")
},v);
q=f[g];
if(!q&&(q=f[g]=[],q.delegateCount=0,!p.setup||!1===p.setup.call(b,d,r,l)))b.addEventListener?b.addEventListener(g,l,!1):b.attachEvent&&b.attachEvent("on"+g,l);
p.add&&(p.add.call(b,m),m.handler.guid||(m.handler.guid=j.guid));
B?q.splice(q.delegateCount++,0,m):q.push(m);
e.event.global[g]=!0
}b=null
}
},global:{

},remove:function(b,c,j,d,B){
var s,l,f,m,g,r,v,q,p,x,A=e.hasData(b)&&e._data(b);
if(A&&(v=A.events)){
c=e.trim(Rb(c||"")).split(" ");
for(s=0;
s<c.length;
s++)if(l=Pb.exec(c[s])||
[],f=m=l[1],l=l[2],f){
q=e.event.special[f]||{

};
f=(d?q.delegateType:q.bindType)||f;
p=v[f]||[];
g=p.length;
l=l?RegExp("(^|\\.)"+l.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(r=0;
r<p.length;
r++)x=p[r],(B||m===x.origType)&&(!j||j.guid===x.guid)&&(!l||l.test(x.namespace))&&(!d||d===x.selector||"**"===d&&x.selector)&&(p.splice(r--,1),x.selector&&p.delegateCount--,q.remove&&q.remove.call(b,x));
0===p.length&&g!==p.length&&((!q.teardown||!1===q.teardown.call(b,l,A.handle))&&e.removeEvent(b,
f,A.handle),delete v[f])
}else for(f in v)e.event.remove(b,f+c[s],j,d,!0);
e.isEmptyObject(v)&&(delete A.handle,e.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(t,n,j,d){
if(!j||3!==j.nodeType&&8!==j.nodeType){
var f,s,l,m,g,r,v,q=t.type||t;
m=[];
if(!Qb.test(q+e.event.triggered)&&(0<=q.indexOf("!")&&(q=q.slice(0,-1),f=!0),0<=q.indexOf(".")&&(m=q.split("."),q=m.shift(),m.sort()),j&&!e.event.customEvent[q]||e.event.global[q]))if(t="object"==typeof t?t[e.expando]?
t:new e.Event(q,t):new e.Event(q),t.type=q,t.isTrigger=!0,t.exclusive=f,t.namespace=m.join("."),t.namespace_re=t.namespace?RegExp("(^|\\.)"+m.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,m=0>q.indexOf(":")?"on"+q:"",j){
if(t.result=c,t.target||(t.target=j),n=null!=n?e.makeArray(n):[],n.unshift(t),g=e.event.special[q]||{

},!(g.trigger&&!1===g.trigger.apply(j,n))){
v=[[j,g.bindType||q]];
if(!d&&!g.noBubble&&!e.isWindow(j)){
s=g.delegateType||q;
f=Qb.test(s+q)?j:j.parentNode;
for(l=j;
f;
f=f.parentNode)v.push([f,s]),
l=f;
l===(j.ownerDocument||C)&&v.push([l.defaultView||l.parentWindow||b,s])
}for(s=0;
s<v.length&&!t.isPropagationStopped();
s++)f=v[s][0],t.type=v[s][1],(r=(e._data(f,"events")||{

})[t.type]&&e._data(f,"handle"))&&r.apply(f,n),(r=m&&f[m])&&e.acceptData(f)&&r.apply&&!1===r.apply(f,n)&&t.preventDefault();
return t.type=q,!d&&!t.isDefaultPrevented()&&(!g._default||!1===g._default.apply(j.ownerDocument,n))&&("click"!==q||!e.nodeName(j,"a"))&&e.acceptData(j)&&m&&j[q]&&("focus"!==q&&"blur"!==q||0!==t.target.offsetWidth)&&
!e.isWindow(j)&&(l=j[m],l&&(j[m]=null),e.event.triggered=q,j[q](),e.event.triggered=c,l&&(j[m]=l)),t.result
}
}else for(s in j=e.cache,j)j[s].events&&j[s].events[q]&&e.event.trigger(t,n,j[s].handle.elem,!0)
}
},dispatch:function(t){
t=e.event.fix(t||b.event);
var n,j,d,f,s,l,m=(e._data(this,"events")||{

})[t.type]||[],g=m.delegateCount,r=Z.call(arguments),q=!t.exclusive&&!t.namespace,v=e.event.special[t.type]||{

},p=[];
r[0]=t;
t.delegateTarget=this;
if(!(v.preDispatch&&!1===v.preDispatch.call(this,t))){
if(g&&
(!t.button||"click"!==t.type))for(j=t.target;
j!=this;
j=j.parentNode||this)if(!0!==j.disabled||"click"!==t.type){
f={

};
s=[];
for(n=0;
n<g;
n++)d=m[n],l=d.selector,f[l]===c&&(f[l]=d.needsContext?0<=e(l,this).index(j):e.find(l,this,null,[j]).length),f[l]&&s.push(d);
s.length&&p.push({
elem:j,matches:s
})
}m.length>g&&p.push({
elem:this,matches:m.slice(g)
});
for(n=0;
n<p.length&&!t.isPropagationStopped();
n++){
f=p[n];
t.currentTarget=f.elem;
for(j=0;
j<f.matches.length&&!t.isImmediatePropagationStopped();
j++)if(d=f.matches[j],
q||!t.namespace&&!d.namespace||t.namespace_re&&t.namespace_re.test(d.namespace))t.data=d.data,t.handleObj=d,d=((e.event.special[d.origType]||{

}).handle||d.handler).apply(f.elem,r),d!==c&&(t.result=d,!1===d&&(t.preventDefault(),t.stopPropagation()))
}return v.postDispatch&&v.postDispatch.call(this,t),t.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,c){
return null==b.which&&(b.which=null!=c.charCode?c.charCode:c.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,n){
var j,e,d,f=n.button,l=n.fromElement;
return null==b.pageX&&null!=n.clientX&&(j=b.target.ownerDocument||C,e=j.documentElement,d=j.body,b.pageX=n.clientX+(e&&e.scrollLeft||d&&d.scrollLeft||0)-(e&&e.clientLeft||
d&&d.clientLeft||0),b.pageY=n.clientY+(e&&e.scrollTop||d&&d.scrollTop||0)-(e&&e.clientTop||d&&d.clientTop||0)),!b.relatedTarget&&l&&(b.relatedTarget=l===b.target?n.toElement:l),!b.which&&f!==c&&(b.which=f&1?1:f&2?3:f&4?2:0),b
}
},fix:function(b){
if(b[e.expando])return b;
var c,j,d=b,f=e.event.fixHooks[b.type]||{

},s=f.props?this.props.concat(f.props):this.props;
b=e.Event(d);
for(c=s.length;
c;
)j=s[--c],b[j]=d[j];
return b.target||(b.target=d.srcElement||C),3===b.target.nodeType&&(b.target=b.target.parentNode),
b.metaKey=!!b.metaKey,f.filter?f.filter(b,d):b
},special:{
load:{
noBubble:!0
},focus:{
delegateType:"focusin"
},blur:{
delegateType:"focusout"
},beforeunload:{
setup:function(b,c,j){
e.isWindow(this)&&(this.onbeforeunload=j)
},teardown:function(b,c){
this.onbeforeunload===c&&(this.onbeforeunload=null)
}
}
},simulate:function(b,c,j,d){
b=e.extend(new e.Event,j,{
type:b,isSimulated:!0,originalEvent:{

}
});
d?e.event.trigger(b,null,c):e.event.dispatch.call(c,b);
b.isDefaultPrevented()&&j.preventDefault()
}
};
e.event.handle=
e.event.dispatch;
e.removeEvent=C.removeEventListener?function(b,c,j){
b.removeEventListener&&b.removeEventListener(c,j,!1)
}:function(b,c,j){
c="on"+c;
b.detachEvent&&("undefined"==typeof b[c]&&(b[c]=null),b.detachEvent(c,j))
};
e.Event=function(b,c){
if(this instanceof e.Event)b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?p:g):this.type=b,c&&e.extend(this,c),this.timeStamp=b&&b.timeStamp||e.now(),
this[e.expando]=!0;
else return new e.Event(b,c)
};
e.Event.prototype={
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

e.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(b,c){
e.event.special[b]={
delegateType:c,bindType:c,handle:function(b){
var t,d=b.relatedTarget,f=b.handleObj;
if(!d||d!==this&&!e.contains(this,d))b.type=f.origType,t=f.handler.apply(this,arguments),b.type=c;
return t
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
var j=0,d=function(b){
e.event.simulate(c,b.target,e.event.fix(b),!0)
};
e.event.special[c]=
{
setup:function(){
0===j++&&C.addEventListener(b,d,!0)
},teardown:function(){
0===--j&&C.removeEventListener(b,d,!0)
}
}
});
e.fn.extend({
on:function(b,n,j,d,f){
var s,l;
if("object"==typeof b){
"string"!=typeof n&&(j=j||n,n=c);
for(l in b)this.on(l,n,j,b[l],f);
return this
}null==j&&null==d?(d=n,j=n=c):null==d&&("string"==typeof n?(d=j,j=c):(d=j,j=n,n=c));
if(!1===d)d=g;
else if(!d)return this;
return 1===f&&(s=d,d=function(b){
return e().off(b),s.apply(this,arguments)
},d.guid=s.guid||(s.guid=e.guid++)),this.each(function(){
e.event.add(this,
b,d,j,n)
})
},one:function(b,c,j,e){
return this.on(b,c,j,e,1)
},off:function(b,n,j){
var d,f;
if(b&&b.preventDefault&&b.handleObj)return d=b.handleObj,e(b.delegateTarget).off(d.namespace?d.origType+"."+d.namespace:d.origType,d.selector,d.handler),this;
if("object"==typeof b){
for(f in b)this.off(f,n,b[f]);
return this
}if(!1===n||"function"==typeof n)j=n,n=c;
return!1===j&&(j=g),this.each(function(){
e.event.remove(this,b,j,n)
})
},bind:function(b,c,j){
return this.on(b,null,c,j)
},unbind:function(b,c){
return this.off(b,
null,c)
},live:function(b,c,j){
return e(this.context).on(b,this.selector,c,j),this
},die:function(b,c){
return e(this.context).off(b,this.selector||"**",c),this
},delegate:function(b,c,j,e){
return this.on(c,b,j,e)
},undelegate:function(b,c,j){
return 1===arguments.length?this.off(b,"**"):this.off(c,b||"**",j)
},trigger:function(b,c){
return this.each(function(){
e.event.trigger(b,c,this)
})
},triggerHandler:function(b,c){
if(this[0])return e.event.trigger(b,c,this[0],!0)
},toggle:function(b){
var c=arguments,j=
b.guid||e.guid++,d=0,f=function(j){
var f=(e._data(this,"lastToggle"+b.guid)||0)%d;
return e._data(this,"lastToggle"+b.guid,f+1),j.preventDefault(),c[f].apply(this,arguments)||!1
};
for(f.guid=j;
d<c.length;
)c[d++].guid=j;
return this.click(f)
},hover:function(b,c){
return this.mouseenter(b).mouseleave(c||b)
}
});
e.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),
function(b,c){
e.fn[c]=function(b,t){
return null==t&&(t=b,b=null),0<arguments.length?this.on(c,null,b,t):this.trigger(c)
};
Tc.test(c)&&(e.event.fixHooks[c]=e.event.keyHooks);
Uc.test(c)&&(e.event.fixHooks[c]=e.event.mouseHooks)
});
var Vc=b,E=function(b,c,j,e){
j=j||[];
c=c||W;
var d,f,l,m,g=c.nodeType;
if(!b||"string"!=typeof b)return j;
if(1!==g&&9!==g)return[];
l=Ka(c);
if(!l&&!e&&(d=Wc.exec(b)))if(m=d[1])if(9===g){
f=c.getElementById(m);
if(!f||!f.parentNode)return j;
if(f.id===m)return j.push(f),j
}else{
if(c.ownerDocument&&
(f=c.ownerDocument.getElementById(m))&&Sb(c,f)&&f.id===m)return j.push(f),j
}else{
if(d[2])return oa.apply(j,pa.call(c.getElementsByTagName(b),0)),j;
if((m=d[3])&&Tb&&c.getElementsByClassName)return oa.apply(j,pa.call(c.getElementsByClassName(m),0)),j
}return eb(b.replace(La,"$1"),c,j,e,l)
},va=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===b
}
},Ub=function(b){
return function(c){
var j=c.nodeName.toLowerCase();
return("input"===j||"button"===j)&&c.type===b
}
},ia=function(b){
return X(function(c){
return c=
+c,X(function(j,e){
for(var d,f=b([],j.length,c),l=f.length;
l--;
)j[d=f[l]]&&(j[d]=!(e[d]=j[d]))
})
})
},Ma=function(b,c,j){
if(b===c)return j;
for(b=b.nextSibling;
b;
){
if(b===c)return-1;
b=b.nextSibling
}return 1
},Oa=function(b,c){
var j,d,e,f,l,m,g;
if(l=Vb[N][b])return c?0:l.slice(0);
l=b;
m=[];
for(g=F.preFilter;
l;
){
if(!j||(d=Xc.exec(l)))d&&(l=l.slice(d[0].length)),m.push(e=[]);
j=!1;
if(d=Yc.exec(l))e.push(j=new Wb(d.shift())),l=l.slice(j.length),j.type=d[0].replace(La," ");
for(f in F.filter)(d=Na[f].exec(l))&&
(!g[f]||(d=g[f](d,W,!0)))&&(e.push(j=new Wb(d.shift())),l=l.slice(j.length),j.type=f,j.matches=d);
if(!j)break
}return c?l.length:l?E.error(b):Vb(b,m).slice(0)
},gb=function(b,c,j){
var d=c.dir,e=j&&"parentNode"===c.dir,f=Zc++;
return c.first?function(c,n,j){
for(;
c=c[d];
)if(e||1===c.nodeType)return b(c,n,j)
}:function(c,n,j){
if(j)for(;
c=c[d];
){
if((e||1===c.nodeType)&&b(c,n,j))return c
}else for(var m,g=wa+" "+f+" ",r=g+fb;
c=c[d];
)if(e||1===c.nodeType){
if((m=c[N])===r)return c.sizset;
if("string"==typeof m&&
0===m.indexOf(g)){
if(c.sizset)return c
}else{
c[N]=r;
if(b(c,n,j))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},hb=function(b){
return 1<b.length?function(c,j,d){
for(var e=b.length;
e--;
)if(!b[e](c,j,d))return!1;
return!0
}:b[0]
},Pa=function(b,c,j,d,e){
for(var f,l=[],m=0,g=b.length,r=null!=c;
m<g;
m++)if(f=b[m])if(!j||j(f,d,e))l.push(f),r&&c.push(m);
return l
},ib=function(b,c,j,d,e,f){
return d&&!d[N]&&(d=ib(d)),e&&!e[N]&&(e=ib(e,f)),X(function(f,m,s,g){
if(!f||!e){
var r,q,v=[],p=[],x=m.length;
if(!(q=f)){
q=c||"*";
var A=
s.nodeType?[s]:s,u=[];
r=0;
for(var M=A.length;
r<M;
r++)E(q,A[r],u,f);
q=u
}A=b&&(f||!c)?Pa(q,v,b,s,g):q;
u=j?e||(f?b:x||d)?[]:m:A;
j&&j(A,u,s,g);
if(d){
q=Pa(u,p);
d(q,[],s,g);
for(s=q.length;
s--;
)if(r=q[s])u[p[s]]=!(A[p[s]]=r)
}if(f)for(s=b&&u.length;
s--;
){
if(r=u[s])f[v[s]]=!(m[v[s]]=r)
}else u=Pa(u===m?u.splice(x,u.length):u),e?e(null,m,u,g):oa.apply(m,u)
}
})
},jb=function(b){
var c,d,e,f=b.length,m=F.relative[b[0].type];
d=m||F.relative[" "];
for(var l=m?1:0,g=gb(function(b){
return b===c
},d,!0),r=gb(function(b){
return-1<
Xb.call(c,b)
},d,!0),q=[function(b,t,d){
return!m&&(d||t!==Qa)||((c=t).nodeType?g(b,t,d):r(b,t,d))
}];
l<f;
l++)if(d=F.relative[b[l].type])q=[gb(hb(q),d)];
else{
d=F.filter[b[l].type].apply(null,b[l].matches);
if(d[N]){
for(e=++l;
e<f&&!F.relative[b[e].type];
e++);
return ib(1<l&&hb(q),1<l&&b.slice(0,l-1).join("").replace(La,"$1"),d,l<e&&jb(b.slice(l,e)),e<f&&jb(b=b.slice(e)),e<f&&b.join(""))
}q.push(d)
}return hb(q)
},eb=function(b,c,d,e,f){
var m,l,g,r,q=Oa(b);
if(!e&&1===q.length){
l=q[0]=q[0].slice(0);
if(2<l.length&&
"ID"===(g=l[0]).type&&9===c.nodeType&&!f&&F.relative[l[1].type]){
c=F.find.ID(g.matches[0].replace(ja,""),c,f)[0];
if(!c)return d;
b=b.slice(l.shift().length)
}for(m=Na.POS.test(b)?-1:l.length-1;
0<=m;
m--){
g=l[m];
if(F.relative[r=g.type])break;
if(r=F.find[r])if(e=r(g.matches[0].replace(ja,""),kb.test(l[0].type)&&c.parentNode||c,f)){
l.splice(m,1);
b=e.length&&l.join("");
if(!b)return oa.apply(d,pa.call(e,0)),d;
break
}
}
}return lb(b,q)(e,c,f,d,kb.test(b)),d
},Yb=function(){

},fb,mb,F,Ra,Ka,Sb,lb,nb,xa,Qa,Zb=!0,
N=("sizcache"+Math.random()).replace(".",""),Wb=String,W=Vc.document,V=W.documentElement,wa=0,Zc=0,$c=[].pop,oa=[].push,pa=[].slice,Xb=[].indexOf||function(b){
for(var c=0,d=this.length;
c<d;
c++)if(this[c]===b)return c;
return-1
},X=function(b,c){
return b[N]=null==c||c,b
},ob=function(){
var b={

},c=[];
return X(function(d,e){
return c.push(d)>F.cacheLength&&delete b[c.shift()],b[d]=e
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
b.id=N+0;
b.innerHTML="<a name='"+N+"'></a><div name='"+N+"'></div>";
V.insertBefore(b,V.firstChild);
var c=W.getElementsByName&&
W.getElementsByName(N).length===2+W.getElementsByName(N+0).length;
return mb=!W.getElementById(N),V.removeChild(b),c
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
}E.matches=function(b,c){
return E(b,null,null,c)
};
E.matchesSelector=function(b,c){
return 0<E(c,null,null,[b]).length
};
Ra=E.getText=function(b){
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
Ka=E.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Sb=E.contains=V.contains?function(b,c){
var d=9===b.nodeType?b.documentElement:b,e=c&&c.parentNode;
return b===e||!(!e||!(1===e.nodeType&&d.contains&&d.contains(e)))
}:V.compareDocumentPosition?function(b,c){
return c&&!!(b.compareDocumentPosition(c)&16)
}:function(b,c){
for(;
c=c.parentNode;
)if(c===b)return!0;

return!1
};
E.attr=function(b,c){
var d,e=Ka(b);
return e||(c=c.toLowerCase()),(d=F.attrHandle[c])?d(b):e||fd?b.getAttribute(c):(d=b.getAttributeNode(c),d?"boolean"==typeof b[c]?b[c]?c:null:d.specified?d.value:null:null)
};
F=E.selectors={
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
for(var e,f=[],m=0;
e=d[m];
m++)1===e.nodeType&&f.push(e);
return f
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
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||E.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&E.error(b[0]),b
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
var c=$b[N][b];
return c||(c=$b(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
return c.test(b.className||"undefined"!==typeof b.getAttribute&&b.getAttribute("class")||"")
}
},ATTR:function(b,c,d){
return function(e){
e=E.attr(e,b);
return null==e?"!="===c:c?(e+="","="===
c?e===d:"!="===c?e!==d:"^="===c?d&&0===e.indexOf(d):"*="===c?d&&-1<e.indexOf(d):"$="===c?d&&e.substr(e.length-d.length)===d:"~="===c?-1<(" "+e+" ").indexOf(d):"|="===c?e===d||e.substr(0,d.length+1)===d+"-":!1):!0
}
},CHILD:function(b,c,d,e){
return"nth"===b?function(b){
var c,t;
c=b.parentNode;
if(1===d&&0===e)return!0;
if(c){
t=0;
for(c=c.firstChild;
c&&!(1===c.nodeType&&(t++,b===c));
c=c.nextSibling);

}return t-=e,t===d||0===t%d&&0<=t/d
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
var d,e=F.pseudos[b]||F.setFilters[b.toLowerCase()]||E.error("unsupported pseudo: "+b);
return e[N]?e(c):1<e.length?(d=[b,b,"",c],F.setFilters.hasOwnProperty(b.toLowerCase())?X(function(b,d){
for(var t,j=e(b,c),f=j.length;
f--;
)t=Xb.call(b,j[f]),b[t]=!(d[t]=j[f])
}):function(b){
return e(b,0,d)
}):e
}
},pseudos:{
not:X(function(b){
var c=[],d=[],e=lb(b.replace(La,"$1"));

return e[N]?X(function(b,c,d,t){
t=e(b,null,t,[]);
for(var j=b.length;
j--;
)if(d=t[j])b[j]=!(c[j]=d)
}):function(b,t,f){
return c[0]=b,e(c,null,f,d),!d.pop()
}
}),has:X(function(b){
return function(c){
return 0<E(b,c).length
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
return!F.pseudos.empty(b)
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
var d,e,f=[],m=[];
d=b.parentNode;
e=c.parentNode;
var l=d;
if(d===e)return Ma(b,c);
if(!d)return-1;
if(!e)return 1;
for(;
l;
)f.unshift(l),l=l.parentNode;
for(l=e;
l;
)m.unshift(l),l=l.parentNode;
d=f.length;
e=m.length;
for(l=0;
l<d&&l<e;
l++)if(f[l]!==m[l])return Ma(f[l],m[l]);
return l===d?Ma(b,m[l],-1):Ma(f[l],c,1)
};
[0,0].sort(nb);
Zb=!xa;
E.uniqueSort=function(b){
var c,d=1;
xa=Zb;
b.sort(nb);
if(xa)for(;
c=b[d];
d++)c===b[d-1]&&b.splice(d--,1);

return b
};
E.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
lb=E.compile=function(b,c){
var d,e=[],f=[],m=ac[N][b];
if(!m){
c||(c=Oa(b));
for(d=c.length;
d--;
)m=jb(c[d]),m[N]?e.push(m):f.push(m);
var l=0<e.length,g=0<f.length,r=function(b,c,d,j,t){
var n,m,s=[],q=0,v="0",p=b&&[],x=null!=t,A=Qa,u=b||g&&F.find.TAG("*",t&&c.parentNode||c),M=wa+=null==A?1:Math.E;
for(x&&(Qa=c!==W&&c,fb=r.el);
null!=(t=u[v]);
v++){
if(g&&t){
for(n=0;
m=f[n];
n++)if(m(t,c,d)){
j.push(t);
break
}x&&(wa=M,fb=
++r.el)
}l&&((t=!m&&t)&&q--,b&&p.push(t))
}q+=v;
if(l&&v!==q){
for(n=0;
m=e[n];
n++)m(p,s,c,d);
if(b){
if(0<q)for(;
v--;
)!p[v]&&!s[v]&&(s[v]=$c.call(j));
s=Pa(s)
}oa.apply(j,s);
x&&!b&&0<s.length&&1<q+e.length&&E.uniqueSort(j)
}return x&&(wa=M,Qa=A),p
};
d=(r.el=0,l?X(r):r);
m=ac(b,d)
}return m
};
if(W.querySelectorAll){
var cc,hd=eb,id=/'|\\/g,jd=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,Y=[":focus"],Sa=[":active",":focus"],Ta=V.matchesSelector||V.mozMatchesSelector||V.webkitMatchesSelector||V.oMatchesSelector||
V.msMatchesSelector;
ca(function(b){
b.innerHTML="<select><option selected=''></option></select>";
b.querySelectorAll("[selected]").length||Y.push("\\[[\\x20\\t\\r\\n\\f]*(?:checked|disabled|ismap|multiple|readonly|selected|value)");
b.querySelectorAll(":checked").length||Y.push(":checked")
});
ca(function(b){
b.innerHTML="<p test=''></p>";
b.querySelectorAll("[test^='']").length&&Y.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:\"\"|'')");
b.innerHTML="<input type='hidden'/>";
b.querySelectorAll(":enabled").length||Y.push(":enabled",
":disabled")
});
Y=RegExp(Y.join("|"));
eb=function(b,c,d,e,f){
if(!e&&!f&&(!Y||!Y.test(b))){
var m,l,g=!0,r=N;
l=c;
m=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
m=Oa(b);
(g=c.getAttribute("id"))?r=g.replace(id,"\\$&"):c.setAttribute("id",r);
r="[id='"+r+"'] ";
for(l=m.length;
l--;
)m[l]=r+m[l].join("");
l=kb.test(b)&&c.parentNode||c;
m=m.join(",")
}if(m)try{
return oa.apply(d,pa.call(l.querySelectorAll(m),0)),d
}catch(q){

}finally{
g||c.removeAttribute("id")
}
}return hd(b,c,d,e,f)
};
Ta&&
(ca(function(b){
cc=Ta.call(b,"div");
try{
Ta.call(b,"[test!='']:sizzle"),Sa.push("!=",pb)
}catch(c){

}
}),Sa=RegExp(Sa.join("|")),E.matchesSelector=function(b,c){
c=c.replace(jd,"='$1']");
if(!Ka(b)&&!Sa.test(c)&&(!Y||!Y.test(c)))try{
var d=Ta.call(b,c);
if(d||cc||b.document&&11!==b.document.nodeType)return d
}catch(e){

}return 0<E(c,null,null,[b]).length
})
}F.pseudos.nth=F.pseudos.eq;
F.filters=Yb.prototype=F.pseudos;
F.setFilters=new Yb;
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
find:function(b){
var c,d,f,m,g,l,r=this;
if("string"!=typeof b)return e(b).filter(function(){
c=0;
for(d=r.length;
c<d;
c++)if(e.contains(r[c],this))return!0
});
l=this.pushStack("","find",b);
c=0;
for(d=this.length;
c<d;
c++)if(f=l.length,e.find(b,this[c],l),0<c)for(m=f;
m<l.length;
m++)for(g=
0;
g<f;
g++)if(l[g]===l[m]){
l.splice(m--,1);
break
}return l
},has:function(b){
var c,d=e(b,this),f=d.length;
return this.filter(function(){
for(c=0;
c<f;
c++)if(e.contains(this,d[c]))return!0
})
},not:function(b){
return this.pushStack(x(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(x(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?dc.test(b)?0<=e(b,this.context).index(this[0]):0<e.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,f=0,m=this.length,
g=[],l=dc.test(b)||"string"!=typeof b?e(b,c||this.context):0;
f<m;
f++)for(d=this[f];
d&&d.ownerDocument&&d!==c&&11!==d.nodeType;
){
if(l?-1<l.index(d):e.find.matchesSelector(d,b)){
g.push(d);
break
}d=d.parentNode
}return g=1<g.length?e.unique(g):g,this.pushStack(g,"closest",b)
},index:function(b){
return b?"string"==typeof b?e.inArray(this[0],e(b)):e.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var d="string"==typeof b?e(b,c):e.makeArray(b&&b.nodeType?
[b]:b),f=e.merge(this.get(),d);
return this.pushStack(z(d[0])||z(f[0])?f:e.unique(f))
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
return q(b,"nextSibling")
},prev:function(b){
return q(b,"previousSibling")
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
e.fn[b]=function(d,f){
var m=e.map(this,c,d);
return kd.test(b)||
(f=d),f&&"string"==typeof f&&(m=e.filter(f,m)),m=1<this.length&&!md[b]?e.unique(m):m,1<this.length&&ld.test(b)&&(m=m.reverse()),this.pushStack(m,b,Z.call(arguments).join(","))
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
}>\s*$/g,U={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},hc=A(C),sb=hc.appendChild(C.createElement("div"));
U.optgroup=
U.option;
U.tbody=U.tfoot=U.colgroup=U.caption=U.thead;
U.th=U.td;
e.support.htmlSerialize||(U._default=[1,"X<div>","</div>"]);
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
if(!z(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this)
});
if(arguments.length){
var b=e.clean(arguments);
return this.pushStack(e.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!z(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this.nextSibling)
});
if(arguments.length){
var b=e.clean(arguments);
return this.pushStack(e.merge(this,b),"after",this.selector)
}
},remove:function(b,c){
for(var d,f=0;
null!=(d=this[f]);
f++)if(!b||e.filter(b,[d]).length)!c&&1===d.nodeType&&(e.cleanData(d.getElementsByTagName("*")),e.cleanData([d])),d.parentNode&&d.parentNode.removeChild(d);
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

},f=0,t=this.length;
if(b===c)return 1===d.nodeType?d.innerHTML.replace(nd,""):c;
if("string"==typeof b&&!qd.test(b)&&(e.support.htmlSerialize||!rb.test(b))&&(e.support.leadingWhitespace||!qb.test(b))&&
!U[(fc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(ec,"<$1></$2>");
try{
for(;
f<t;
f++)d=this[f]||{

},1===d.nodeType&&(e.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(m){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return z(this[0])?this.length?this.pushStack(e(e.isFunction(b)?b():b),"replaceWith",b):this:e.isFunction(b)?this.each(function(c){
var d=e(this),f=d.html();
d.replaceWith(b.call(this,c,f))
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
var f,m,g,l=0,r=b[0],q=[],v=this.length;
if(!e.support.checkClone&&1<v&&"string"==typeof r&&gc.test(r))return this.each(function(){
e(this).domManip(b,d,j)
});
if(e.isFunction(r))return this.each(function(f){
var m=e(this);
b[0]=r.call(this,f,d?m.html():c);
m.domManip(b,d,j)
});
if(this[0]){
f=e.buildFragment(b,this,q);
g=f.fragment;

m=g.firstChild;
1===g.childNodes.length&&(g=m);
if(m){
d=d&&e.nodeName(m,"tr");
for(f=f.cacheable||v-1;
l<v;
l++)j.call(d&&e.nodeName(this[l],"table")?this[l].getElementsByTagName("tbody")[0]||this[l].appendChild(this[l].ownerDocument.createElement("tbody")):this[l],l===f?g:e.clone(g,!0,!0))
}g=m=null;
q.length&&e.each(q,function(b,c){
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
var f,m,g,l=b[0];
return d=d||C,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof l&&512>l.length&&d===C&&"<"===l.charAt(0)&&!rd.test(l)&&(e.support.checkClone||!gc.test(l))&&(e.support.html5Clone||!rb.test(l))&&(m=!0,f=e.fragments[l],g=f!==c),f||(f=d.createDocumentFragment(),e.clean(b,d,f,j),m&&(e.fragments[l]=g&&f)),{
fragment:f,cacheable:m
}
};
e.fragments={

};
e.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
e.fn[b]=function(d){
var f,m=0,g=[];
d=e(d);
var l=d.length;
f=1===this.length&&this[0].parentNode;
if((null==f||f&&11===f.nodeType&&1===f.childNodes.length)&&1===l)return d[c](this[0]),this;
for(;
m<l;
m++)f=(0<m?this.clone(!0):this).get(),e(d[m])[c](f),g=g.concat(f);
return this.pushStack(g,b,d.selector)
}
});
e.extend({
clone:function(b,c,d){
var f,g,s,l;
e.support.html5Clone||e.isXMLDoc(b)||!rb.test("<"+b.nodeName+
">")?l=b.cloneNode(!0):(sb.innerHTML=b.outerHTML,sb.removeChild(l=sb.firstChild));
if((!e.support.noCloneEvent||!e.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!e.isXMLDoc(b)){
m(b,l);
f=r(b);
g=r(l);
for(s=0;
f[s];
++s)g[s]&&m(f[s],g[s])
}if(c&&(u(b,l),d)){
f=r(b);
g=r(l);
for(s=0;
f[s];
++s)u(f[s],g[s])
}return l
},clean:function(b,c,d,f){
var m,g,l,r,q,p,x,u=c===C&&hc,M=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=C;
for(m=0;
null!=(l=b[m]);
m++)if("number"==typeof l&&(l+=""),l){
if("string"==
typeof l)if(pd.test(l)){
u=u||A(c);
p=c.createElement("div");
u.appendChild(p);
l=l.replace(ec,"<$1></$2>");
g=(fc.exec(l)||["",""])[1].toLowerCase();
r=U[g]||U._default;
q=r[0];
for(p.innerHTML=r[1]+l+r[2];
q--;
)p=p.lastChild;
if(!e.support.tbody){
q=od.test(l);
r="table"===g&&!q?p.firstChild&&p.firstChild.childNodes:"<table>"===r[1]&&!q?p.childNodes:[];
for(g=r.length-1;
0<=g;
--g)e.nodeName(r[g],"tbody")&&!r[g].childNodes.length&&r[g].parentNode.removeChild(r[g])
}!e.support.leadingWhitespace&&qb.test(l)&&p.insertBefore(c.createTextNode(qb.exec(l)[0]),
p.firstChild);
l=p.childNodes;
p.parentNode.removeChild(p)
}else l=c.createTextNode(l);
l.nodeType?M.push(l):e.merge(M,l)
}p&&(l=p=u=null);
if(!e.support.appendChecked)for(m=0;
null!=(l=M[m]);
m++)e.nodeName(l,"input")?v(l):"undefined"!=typeof l.getElementsByTagName&&e.grep(l.getElementsByTagName("input"),v);
if(d){
b=function(b){
if(!b.type||sd.test(b.type))return f?f.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(m=0;
null!=(l=M[m]);
m++)if(!e.nodeName(l,"script")||!b(l))d.appendChild(l),
"undefined"!=typeof l.getElementsByTagName&&(x=e.grep(e.merge([],l.getElementsByTagName("script")),b),M.splice.apply(M,[m+1,0].concat(x)),m+=x.length)
}return M
},cleanData:function(b,c){
for(var d,f,m,g,l=0,r=e.expando,q=e.cache,v=e.support.deleteExpando,p=e.event.special;
null!=(m=b[l]);
l++)if(c||e.acceptData(m))if(d=(f=m[r])&&q[f]){
if(d.events)for(g in d.events)p[g]?e.event.remove(m,g):e.removeEvent(m,g,d.handle);
q[f]&&(delete q[f],v?delete m[r]:m.removeAttribute?m.removeAttribute(r):m[r]=null,e.deletedIds.push(f))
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
b.fn.init=function(d,f){
return f&&f instanceof e&&!(f instanceof b)&&(f=b(f)),e.fn.init.call(this,d,f,c)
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
return e.access(this,function(b,d,f){
return f!==c?e.style(b,d,f):e.css(b,d)
},b,d,1<arguments.length)
},show:function(){
return K(this,!0)
},hide:function(){
return K(this)
},toggle:function(b,c){
var d="boolean"==typeof b;
return e.isFunction(b)&&e.isFunction(c)?zd.apply(this,arguments):this.each(function(){
(d?b:L(this))?e(this).show():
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
},style:function(b,d,f,m){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var g,r,l,q=e.camelCase(d),v=b.style;
d=e.cssProps[q]||(e.cssProps[q]=M(v,q));
l=e.cssHooks[d]||e.cssHooks[q];
if(f===c)return l&&"get"in l&&(g=l.get(b,
!1,m))!==c?g:v[d];
r=typeof f;
"string"===r&&(g=xd.exec(f))&&(f=(g[1]+1)*g[2]+parseFloat(e.css(b,d)),r="number");
if(!(null==f||"number"===r&&isNaN(f)))if("number"===r&&!e.cssNumber[q]&&(f+="px"),!l||!("set"in l)||(f=l.set(b,f,m))!==c)try{
v[d]=f
}catch(p){

}
}
},css:function(b,d,f,m){
var g,r,l,q=e.camelCase(d);
return d=e.cssProps[q]||(e.cssProps[q]=M(b.style,q)),l=e.cssHooks[d]||e.cssHooks[q],l&&"get"in l&&(g=l.get(b,!0,m)),g===c&&(g=Q(b,d)),"normal"===g&&d in jc&&(g=jc[d]),f||m!==c?(r=parseFloat(g),f||
e.isNumeric(r)?r||0:g):g
},swap:function(b,c,d){
var e,f={

};
for(e in c)f[e]=b.style[e],b.style[e]=c[e];
d=d.call(b);
for(e in c)b.style[e]=f[e];
return d
}
});
b.getComputedStyle?Q=function(c,d){
var f,m,g,r,l=b.getComputedStyle(c,null),q=c.style;
return l&&(f=l[d],""===f&&!e.contains(c.ownerDocument,c)&&(f=e.style(c,d)),ya.test(f)&&ic.test(d)&&(m=q.width,g=q.minWidth,r=q.maxWidth,q.minWidth=q.maxWidth=q.width=f,f=l.width,q.width=m,q.minWidth=g,q.maxWidth=r)),f
}:C.documentElement.currentStyle&&(Q=function(b,
c){
var d,e,f=b.currentStyle&&b.currentStyle[c],m=b.style;
return null==f&&m&&m[c]&&(f=m[c]),ya.test(f)&&!vd.test(c)&&(d=m.left,e=b.runtimeStyle&&b.runtimeStyle.left,e&&(b.runtimeStyle.left=b.currentStyle.left),m.left="fontSize"===c?"1em":f,f=m.pixelLeft+"px",m.left=d,e&&(b.runtimeStyle.left=e)),""===f?"auto":f
});
e.each(["height","width"],function(b,c){
e.cssHooks[c]={
get:function(b,d,f){
if(d)return 0===b.offsetWidth&&wd.test(Q(b,"display"))?e.swap(b,yd,function(){
return J(b,c,f)
}):J(b,c,f)
},set:function(b,
d,f){
return D(b,d,f?Xa(b,c,f,e.support.boxSizing&&"border-box"===e.css(b,"boxSizing")):0)
}
}
});
e.support.opacity||(e.cssHooks.opacity={
get:function(b,c){
return ud.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var d=b.style,f=b.currentStyle,m=e.isNumeric(c)?"alpha(opacity="+100*c+")":"",g=f&&f.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===e.trim(g.replace(tb,""))&&d.removeAttribute&&(d.removeAttribute("filter"),f&&!f.filter)))d.filter=
tb.test(g)?g.replace(tb,m):g+" "+m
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
var f=Q(b,c);
return ya.test(f)?e(b).position()[c]+"px":f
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
var e="string"==typeof d?d.split(" "):[d],f={

};
for(d=0;
4>d;
d++)f[b+ea[d]+c]=e[d]||e[d-2]||e[0];
return f
}
};
ic.test(b)||(e.cssHooks[b+c].set=D)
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
var f,m=[],g=function(b,c){
c=e.isFunction(c)?c():null==c?"":c;
m[m.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=e.ajaxSettings&&e.ajaxSettings.traditional);
if(e.isArray(b)||b.jquery&&!e.isPlainObject(b))e.each(b,function(){
g(this.name,this.value)
});
else for(f in b)P(f,b[f],d,g);
return m.join("&").replace(Ad,"+")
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
e.fn.load=function(b,d,f){
if("string"!=typeof b&&nc)return nc.apply(this,arguments);
if(!this.length)return this;
var m,g,r,l=this,q=b.indexOf(" ");
return 0<=q&&(m=b.slice(q,b.length),b=b.slice(0,q)),e.isFunction(d)?(f=d,d=c):d&&"object"==typeof d&&(g="POST"),e.ajax({
url:b,type:g,dataType:"html",
data:d,complete:function(b,c){
f&&l.each(f,r||[b.responseText,c,b])
}
}).done(function(b){
r=arguments;
l.html(m?e("<div>").append(b.replace(Hd,"")).find(m):b)
}),this
};
e.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
e.fn[c]=function(b){
return this.on(c,b)
}
});
e.each(["get","post"],function(b,d){
e[d]=function(b,f,m,g){
return e.isFunction(f)&&(g=g||m,m=f,f=c),e.ajax({
type:d,url:b,data:f,success:m,dataType:g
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
function f(b,d,j,n){
var t,r,v,s,x,D=d;
if(2!==E){
E=2;
q&&clearTimeout(q);
l=c;
g=n||"";
G.readyState=0<b?4:0;
if(j){
s=u;
n=G;
var K,R,aa,J,H=s.contents,F=s.dataTypes,P=s.responseFields;
for(R in P)R in j&&(n[P[R]]=j[R]);
for(;
"*"===F[0];
)F.shift(),
K===c&&(K=s.mimeType||n.getResponseHeader("content-type"));
if(K)for(R in H)if(H[R]&&H[R].test(K)){
F.unshift(R);
break
}if(F[0]in j)aa=F[0];
else{
for(R in j){
if(!F[0]||s.converters[R+" "+F[0]]){
aa=R;
break
}J||(J=R)
}aa=aa||J
}s=j=aa?(aa!==F[0]&&F.unshift(aa),j[aa]):void 0
}if(200<=b&&300>b||304===b)if(u.ifModified&&(x=G.getResponseHeader("Last-Modified"),x&&(e.lastModified[m]=x),x=G.getResponseHeader("Etag"),x&&(e.etag[m]=x)),304===b)D="notmodified",t=!0;
else{
var I;
a:{
t=u;
r=s;
var N,D=t.dataTypes.slice();

j=D[0];
K={

};
R=0;
t.dataFilter&&(r=t.dataFilter(r,t.dataType));
if(D[1])for(I in t.converters)K[I.toLowerCase()]=t.converters[I];
for(;
v=D[++R];
)if("*"!==v){
if("*"!==j&&j!==v){
I=K[j+" "+v]||K["* "+v];
if(!I)for(N in K)if(x=N.split(" "),x[1]===v&&(I=K[j+" "+x[0]]||K["* "+x[0]])){
!0===I?I=K[N]:!0!==K[N]&&(v=x[0],D.splice(R--,0,v));
break
}if(!0!==I)if(I&&t["throws"])r=I(r);
else try{
r=I(r)
}catch(O){
I={
state:"parsererror",error:I?O:"No conversion from "+j+" to "+v
};
break a
}
}j=v
}I={
state:"success",data:r
}
}t=
I;
D=t.state;
r=t.data;
v=t.error;
t=!v
}else if(v=D,!D||b)D="error",0>b&&(b=0);
G.status=b;
G.statusText=(d||D)+"";
t?z.resolveWith(A,[r,D,G]):z.rejectWith(A,[G,D,v]);
G.statusCode(C);
C=c;
p&&M.trigger("ajax"+(t?"Success":"Error"),[G,u,t?r:v]);
L.fireWith(A,[G,D]);
p&&(M.trigger("ajaxComplete",[G,u]),--e.active||e.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var m,g,r,l,q,v,p,x,u=e.ajaxSetup({

},d),A=u.context||u,M=A!==u&&(A.nodeType||A instanceof e)?e(A):e.event,z=e.Deferred(),L=e.Callbacks("once memory"),
C=u.statusCode||{

},D={

},K={

},E=0,J="canceled",G={
readyState:0,setRequestHeader:function(b,c){
if(!E){
var d=b.toLowerCase();
b=K[d]=K[d]||b;
D[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===E?g:null
},getResponseHeader:function(b){
var d;
if(2===E){
if(!r)for(r={

};
d=Ed.exec(g);
)r[d[1].toLowerCase()]=d[2];
d=r[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return E||(u.mimeType=b),this
},abort:function(b){
return b=b||J,l&&l.abort(b),f(0,b),this
}
};
z.promise(G);
G.success=G.done;

G.error=G.fail;
G.complete=L.add;
G.statusCode=function(b){
if(b){
var c;
if(2>E)for(c in b)C[c]=[C[c],b[c]];
else c=b[G.status],G.always(c)
}return this
};
u.url=((b||u.url)+"").replace(Dd,"").replace(Gd,qa[1]+"//");
u.dataTypes=e.trim(u.dataType||"*").toLowerCase().split(fa);
null==u.crossDomain&&(v=mc.exec(u.url.toLowerCase())||!1,u.crossDomain=v&&v.join(":")+(v[3]?"":"http:"===v[1]?80:443)!==qa.join(":")+(qa[3]?"":"http:"===qa[1]?80:443));
u.data&&u.processData&&"string"!=typeof u.data&&(u.data=e.param(u.data,
u.traditional));
na(Za,u,d,G);
if(2===E)return G;
p=u.global;
u.type=u.type.toUpperCase();
u.hasContent=!Fd.test(u.type);
p&&0===e.active++&&e.event.trigger("ajaxStart");
if(!u.hasContent&&(u.data&&(u.url+=(lc.test(u.url)?"&":"?")+u.data,delete u.data),m=u.url,!1===u.cache)){
v=e.now();
var H=u.url.replace(Id,"$1_="+v);
u.url=H+(H===u.url?(lc.test(u.url)?"&":"?")+"_="+v:"")
}(u.data&&u.hasContent&&!1!==u.contentType||d.contentType)&&G.setRequestHeader("Content-Type",u.contentType);
u.ifModified&&(m=m||u.url,
e.lastModified[m]&&G.setRequestHeader("If-Modified-Since",e.lastModified[m]),e.etag[m]&&G.setRequestHeader("If-None-Match",e.etag[m]));
G.setRequestHeader("Accept",u.dataTypes[0]&&u.accepts[u.dataTypes[0]]?u.accepts[u.dataTypes[0]]+("*"!==u.dataTypes[0]?", "+pc+";
 q=0.01":""):u.accepts["*"]);
for(x in u.headers)G.setRequestHeader(x,u.headers[x]);
if(!u.beforeSend||!1!==u.beforeSend.call(A,G,u)&&2!==E){
J="abort";
for(x in{
success:1,error:1,complete:1
})G[x](u[x]);
if(l=na(oc,u,d,G)){
G.readyState=1;
p&&M.trigger("ajaxSend",
[G,u]);
u.async&&0<u.timeout&&(q=setTimeout(function(){
G.abort("timeout")
},u.timeout));
try{
E=1,l.send(D,f)
}catch(F){
if(2>E)f(-1,F);
else throw F;

}
}else f(-1,"No Transport");
return G
}return G.abort()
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
e.ajaxPrefilter("json jsonp",function(d,f,m){
var g,r,q,l=d.data,v=d.url,p=!1!==d.jsonp,u=p&&Va.test(v),
x=p&&!u&&"string"==typeof l&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Va.test(l);
if("jsonp"===d.dataTypes[0]||u||x)return g=d.jsonpCallback=e.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,r=b[g],u?d.url=v.replace(Va,"$1"+g):x?d.data=l.replace(Va,"$1"+g):p&&(d.url+=(Jd.test(v)?"&":"?")+d.jsonp+"="+g),d.converters["script json"]=function(){
return q||e.error(g+" was not called"),q[0]
},d.dataTypes[0]="json",b[g]=function(){
q=arguments
},m.always(function(){
b[g]=
r;
d[g]&&(d.jsonpCallback=f.jsonpCallback,qc.push(g));
q&&e.isFunction(r)&&r(q[0]);
q=r=c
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
send:function(f,m){
d=C.createElement("script");
d.async="async";
b.scriptCharset&&(d.charset=b.scriptCharset);
d.src=b.url;
d.onload=d.onreadystatechange=function(b,f){
if(f||!d.readyState||/loaded|complete/.test(d.readyState))d.onload=d.onreadystatechange=null,e&&d.parentNode&&e.removeChild(d),d=c,f||m(200,"success")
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
var f;
return{
send:function(m,g){
var r,q,l=d.xhr();
d.username?l.open(d.type,d.url,d.async,d.username,d.password):l.open(d.type,d.url,d.async);
if(d.xhrFields)for(q in d.xhrFields)l[q]=
d.xhrFields[q];
d.mimeType&&l.overrideMimeType&&l.overrideMimeType(d.mimeType);
!d.crossDomain&&!m["X-Requested-With"]&&(m["X-Requested-With"]="XMLHttpRequest");
try{
for(q in m)l.setRequestHeader(q,m[q])
}catch(v){

}l.send(d.hasContent&&d.data||null);
f=function(b,m){
var j,q,v,s,p;
try{
if(f&&(m||4===l.readyState))if(f=c,r&&(l.onreadystatechange=e.noop,ub&&delete ra[r]),m)4!==l.readyState&&l.abort();
else{
j=l.status;
v=l.getAllResponseHeaders();
s={

};
(p=l.responseXML)&&p.documentElement&&(s.xml=p);
try{
s.text=
l.responseText
}catch(u){

}try{
q=l.statusText
}catch(x){
q=""
}!j&&d.isLocal&&!d.crossDomain?j=s.text?200:404:1223===j&&(j=204)
}
}catch(A){
m||g(-1,A)
}s&&g(j,q,s,v)
};
d.async?4===l.readyState?setTimeout(f,0):(r=++Ld,ub&&(ra||(ra={

},e(b).unload(ub)),ra[r]=f),l.onreadystatechange=f):f()
},abort:function(){
f&&f(0,1)
}
}
}
});
var Aa,Wa,Md=/^(?:toggle|show|hide)$/,Nd=RegExp("^(?:([-+])=|)("+Ea+")([a-z%]*)$","i"),Od=/queueHooks$/,Ba=[function(b,c,d){
var f,m,g,l,r,q,v=this,p=b.style,u={

},x=[],A=b.nodeType&&L(b);
d.queue||
(r=e._queueHooks(b,"fx"),null==r.unqueued&&(r.unqueued=0,q=r.empty.fire,r.empty.fire=function(){
r.unqueued||q()
}),r.unqueued++,v.always(function(){
v.always(function(){
r.unqueued--;
e.queue(b,"fx").length||r.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[p.overflow,p.overflowX,p.overflowY],"inline"===e.css(b,"display")&&"none"===e.css(b,"float")&&(!e.support.inlineBlockNeedsLayout||"inline"===I(b.nodeName)?p.display="inline-block":p.zoom=1));
d.overflow&&(p.overflow="hidden",
e.support.shrinkWrapBlocks||v.done(function(){
p.overflow=d.overflow[0];
p.overflowX=d.overflow[1];
p.overflowY=d.overflow[2]
}));
for(f in c)m=c[f],Md.exec(m)&&(delete c[f],m!==(A?"hide":"show")&&x.push(f));
if(m=x.length){
g=e._data(b,"fxshow")||e._data(b,"fxshow",{

});
A?e(b).show():v.done(function(){
e(b).hide()
});
v.done(function(){
var c;
e.removeData(b,"fxshow",!0);
for(c in u)e.style(b,c,u[c])
});
for(f=0;
f<m;
f++)c=x[f],l=v.createTween(c,A?g[c]:0),u[c]=g[c]||e.style(b,c),c in g||(g[c]=l.start,A&&(l.end=l.start,
l.start="width"===c||"height"===c?1:0))
}
}],ta={
"*":[function(b,c){
var d,f,m=this.createTween(b,c),g=Nd.exec(c),l=m.cur(),r=+l||0,q=1,v=20;
if(g){
d=+g[2];
f=g[3]||(e.cssNumber[b]?"":"px");
if("px"!==f&&r){
r=e.css(m.elem,b,!0)||d||1;
do q=q||".5",r/=q,e.style(m.elem,b,r+f);
while(q!==(q=m.cur()/l)&&1!==q&&--v)
}m.unit=f;
m.start=r;
m.end=g[1]?r+(g[1]+1)*d:d
}return m
}]
};
e.Animation=e.extend(Bb,{
tweener:function(b,c){
e.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,f=0,m=b.length;
f<m;
f++)d=b[f],ta[d]=ta[d]||
[],ta[d].unshift(c)
},prefilter:function(b,c){
c?Ba.unshift(b):Ba.push(b)
}
});
e.Tween=S;
S.prototype={
constructor:S,init:function(b,c,d,f,m,g){
this.elem=b;
this.prop=d;
this.easing=m||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=f;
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
e.fn[c]=function(f,m,g){
return null==f||"boolean"==typeof f||!b&&e.isFunction(f)&&e.isFunction(m)?d.apply(this,arguments):this.animate(Ca(c,!0),f,m,g)
}
});
e.fn.extend({
fadeTo:function(b,c,d,e){
return this.filter(L).css("opacity",
0).show().end().animate({
opacity:c
},b,d,e)
},animate:function(b,c,d,f){
var m=e.isEmptyObject(b),g=e.speed(c,d,f);
c=function(){
var c=Bb(this,e.extend({

},b),g);
m&&c.stop(!0)
};
return m||!1===g.queue?this.each(c):this.queue(g.queue,c)
},stop:function(b,d,f){
var m=function(b){
var c=b.stop;
delete b.stop;
c(f)
};
return"string"!=typeof b&&(f=d,d=b,b=c),d&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,d=null!=b&&b+"queueHooks",g=e.timers,r=e._data(this);
if(d)r[d]&&r[d].stop&&m(r[d]);
else for(d in r)r[d]&&
r[d].stop&&Od.test(d)&&m(r[d]);
for(d=g.length;
d--;
)g[d].elem===this&&(null==b||g[d].queue===b)&&(g[d].anim.stop(f),c=!1,g.splice(d,1));
(c||!f)&&e.dequeue(this,b)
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
var f=b&&"object"==typeof b?e.extend({

},b):{
complete:d||!d&&c||e.isFunction(b)&&b,duration:b,
easing:d&&c||c&&!e.isFunction(c)&&c
};
f.duration=e.fx.off?0:"number"==typeof f.duration?f.duration:f.duration in e.fx.speeds?e.fx.speeds[f.duration]:e.fx.speeds._default;
if(null==f.queue||!0===f.queue)f.queue="fx";
return f.old=f.complete,f.complete=function(){
e.isFunction(f.old)&&f.old.call(this);
f.queue&&e.dequeue(this,f.queue)
},f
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
var d,f,m,g,r,l,q,v={
top:0,left:0
},p=this[0],u=p&&p.ownerDocument;
if(u)return(f=u.body)===p?e.offset.bodyOffset(p):(d=u.documentElement,e.contains(d,p)?("undefined"!=typeof p.getBoundingClientRect&&(v=p.getBoundingClientRect()),m=Cb(u),g=d.clientTop||f.clientTop||0,r=d.clientLeft||f.clientLeft||0,l=m.pageYOffset||d.scrollTop,q=m.pageXOffset||d.scrollLeft,{
top:v.top+l-g,left:v.left+q-r
}):v)
};
e.offset={
bodyOffset:function(b){
var c=b.offsetTop,
d=b.offsetLeft;
return e.support.doesNotIncludeMarginInBodyOffset&&(c+=parseFloat(e.css(b,"marginTop"))||0,d+=parseFloat(e.css(b,"marginLeft"))||0),{
top:c,left:d
}
},setOffset:function(b,c,d){
var f=e.css(b,"position");
"static"===f&&(b.style.position="relative");
var m=e(b),g=m.offset(),r=e.css(b,"top"),q=e.css(b,"left"),v={

},p={

},u,x;
("absolute"===f||"fixed"===f)&&-1<e.inArray("auto",[r,q])?(p=m.position(),u=p.top,x=p.left):(u=parseFloat(r)||0,x=parseFloat(q)||0);
e.isFunction(c)&&(c=c.call(b,d,g));
null!=
c.top&&(v.top=c.top-g.top+u);
null!=c.left&&(v.left=c.left-g.left+x);
"using"in c?c.using.call(b,v):m.css(v)
}
};
e.fn.extend({
position:function(){
if(this[0]){
var b=this[0],c=this.offsetParent(),d=this.offset(),f=rc.test(c[0].nodeName)?{
top:0,left:0
}:c.offset();
return d.top-=parseFloat(e.css(b,"marginTop"))||0,d.left-=parseFloat(e.css(b,"marginLeft"))||0,f.top+=parseFloat(e.css(c[0],"borderTopWidth"))||0,f.left+=parseFloat(e.css(c[0],"borderLeftWidth"))||0,{
top:d.top-f.top,left:d.left-f.left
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
var f=/Y/.test(d);
e.fn[b]=function(m){
return e.access(this,function(b,m,g){
var r=Cb(b);
if(g===c)return r?d in r?r[d]:r.document.documentElement[m]:b[m];
r?r.scrollTo(f?e(r).scrollLeft():g,f?g:e(r).scrollTop()):b[m]=g
},b,m,arguments.length,null)
}
});
e.each({
Height:"height",Width:"width"
},function(b,d){
e.each({
padding:"inner"+
b,content:d,"":"outer"+b
},function(f,m){
e.fn[m]=function(m,g){
var r=arguments.length&&(f||"boolean"!=typeof m),q=f||(!0===m||!0===g?"margin":"border");
return e.access(this,function(d,f,m){
var g;
return e.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(g=d.documentElement,Math.max(d.body["scroll"+b],g["scroll"+b],d.body["offset"+b],g["offset"+b],g["client"+b])):m===c?e.css(d,f,m,q):e.style(d,f,m,q)
},d,r?m:c,r,null)
}
})
});
b.jQuery=b.$=e;
"function"==typeof define&&define.amd&&define.amd.jQuery&&
define("jquery",[],function(){
return e
})
})(window);

var portraitMode=!0,mobilePortraitWidth=480,mobilePortraitHeight=640,mobileLandscapeWidth=480,mobileLandscapeHeight=640,mobileWidth=portraitMode?mobilePortraitWidth:mobileLandscapeWidth,mobileHeight=portraitMode?mobilePortraitHeight:mobileLandscapeHeight,desktopWidth=640,desktopHeight=640,w,h,multiplier,destW,destH,dynamicClickableEntityDivs={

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
}var minHeight=99999999;

function sizeHandler(){
if($("#game")){
w=window.innerWidth;
h=window.innerHeight;
ig.ua.mobile?(multiplier=Math.min(h/mobileHeight,w/mobileWidth),destW=mobileWidth*multiplier,destH=mobileHeight*multiplier):(multiplier=Math.min(h/desktopHeight,w/desktopWidth),destW=desktopWidth*multiplier,destH=desktopHeight*multiplier);
widthRatio=window.innerWidth/mobileWidth;
heightRatio=window.innerHeight/mobileHeight;
adjustLayers();
window.scrollTo(0,1);
ig.ua.mobile||$("#tempdiv").hide();
for(var b=navigator.userAgent.split(" "),
c=null,d=0;
d<b.length;
d++)"Version/"==b[d].substr(0,8)&&(c=b[d]);
b=window.chrome;
-1<navigator.userAgent.indexOf("Chrome")&&null==c?ig.ua.mobile&&null!==b&&void 0!==b&&$(window)&&(c=document.getElementById("scrollDown"),c.src="media/graphics/orientate/scroll_down.png",c.style.height="40%",c.style.width="20%",c.style.backgroundColor="rgba(11,156,49,0.4)",0==window.orientation&&$("#scrollDown").hide(),90==Math.abs(window.orientation)&&(c=document.body.offsetHeight,c<minHeight&&(minHeight=c),c=portraitMode?
document.getElementById("orientate"):document.getElementById("game"),b=document.getElementById("tempdiv"),c=c.clientHeight+b.clientHeight,console.log(c+","+minHeight),c>minHeight?$("#scrollDown").hide():$("#scrollDown").show()),$(window).on("orientationchange",function(){
0==window.orientation&&$("#scrollDown").hide();
Math.abs(window.orientation);
$("#scrollDown").show();
0==window.orientation&&$("#scrollDown").hide()
}),window.addEventListener("resize",function(){
0==window.orientation&&$("#scrollDown").hide();

if(90==Math.abs(window.orientation)){
var b=portraitMode?document.getElementById("orientate"):document.getElementById("game"),c=document.getElementById("tempdiv");
b.clientHeight+c.clientHeight>minHeight?$("#scrollDown").hide():$("#scrollDown").show()
}
})):($("#scrollDown").hide(),$("#tempdiv").hide())
}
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
var p=document.createElement("object");

p.id="jukebox-flashstream-"+this.id;
p.setAttribute("type","application/x-shockwave-flash");
p.setAttribute("classid","clsid:d27cdb6e-ae6d-11cf-96b8-444553540000");
p.setAttribute("width","0");
p.setAttribute("height","0");
g.movie=d+"?x="+(Date.now?Date.now():+new Date);
g.flashvars=b.join("&amp;
");
for(f in g)b=document.createElement("param"),b.setAttribute("name",f),b.setAttribute("value",g[f]),p.appendChild(b);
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
d,f,g=0,p=c.length;
g<p;
g++)if(f=c[g].e,c[g].m.length&&"object"===typeof c[g].m)for(var z=0,q=c[g].m.length;
z<q;
z++)if(d=c[g].m[z],""!==b.canPlayType(d)){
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
}catch(x){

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
var p="undefined"===typeof c.createGain?c.createGainNode():c.createGain();
p.gain.value=1;
p.connect(c.destination)
}var z=function(){
this._volume=1;
this._muted=!1;
this.usingWebAudio=d;
this.noAudio=f;
this._howls=[]
};
z.prototype={
volume:function(b){
b=
parseFloat(b);
if(0<=b&&1>=b){
this._volume=b;
d&&(p.gain.value=b);
for(var c in this._howls)if(this._howls.hasOwnProperty(c)&&!1===this._howls[c]._webAudio)for(b=0;
b<this._howls[c]._audioNode.length;
b++)this._howls[c]._audioNode[b].volume=this._howls[c]._volume*this._volume;
return this
}return d?p.gain.value:this._volume
},mute:function(){
this._setMuted(!0);
return this
},unmute:function(){
this._setMuted(!1);
return this
},_setMuted:function(b){
this._muted=b;
d&&(p.gain.value=b?0:this._volume);
for(var c in this._howls)if(this._howls.hasOwnProperty(c)&&
!1===this._howls[c]._webAudio)for(var f=0;
f<this._howls[c]._audioNode.length;
f++)this._howls[c]._audioNode[f].muted=b
}
};
var q=new z,z=null;
if(!f)var z=new Audio,x={
mp3:!!z.canPlayType("audio/mpeg;
").replace(/^no$/,""),opus:!!z.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!z.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!z.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,""),m4a:!!(z.canPlayType("audio/x-m4a;
")||z.canPlayType("audio/aac;
")).replace(/^no$/,
""),mp4:!!(z.canPlayType("audio/x-mp4;
")||z.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!z.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,"")
};
var A=function(b){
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
q._howls.push(this);
this.load()
};
A.prototype={
load:function(){
var d=this,g=null;
if(!f){
for(var v=0;
v<d._urls.length;
v++){
var p,A;
if(d._format)p=d._format;
else if(A=d._urls[v].toLowerCase().split("?")[0],p=
(p=A.match(/.+\.([^?]+)(\?|$)/))&&2<=p.length?p:A.match(/data\:audio\/([^?]+);
/))p=p[1];
else{
d.on("loaderror");
return
}if(x[p]){
g=d._urls[v];
break
}
}if(g){
d._src=g;
if(d._webAudio){
var z=g;
if(z in b)d._duration=b[z].duration,u(d);
else{
var D=new XMLHttpRequest;
D.open("GET",z,!0);
D.responseType="arraybuffer";
D.onload=function(){
c.decodeAudioData(D.response,function(c){
c&&(b[z]=c,u(d,c))
},function(){
d.on("loaderror")
})
};
D.onerror=function(){
d._webAudio&&(d._buffer=!0,d._webAudio=!1,d._audioNode=[],delete d._gainNode,
d.load())
};
try{
D.send()
}catch(Xa){
D.onerror()
}
}
}else{
var J=new Audio;
d._audioNode.push(J);
J.src=g;
J._pos=0;
J.preload="auto";
J.volume=q._muted?0:d._volume*q.volume();
b[g]=d;
var I=function(){
d._duration=Math.ceil(10*J.duration)/10;
0===Object.getOwnPropertyNames(d._sprite).length&&(d._sprite={
_default:[0,1E3*d._duration]
});
d._loaded||(d._loaded=!0,d.on("load"));
d._autoplay&&d.play();
J.removeEventListener("canplaythrough",I,!1)
};
J.addEventListener("canplaythrough",I,!1);
J.load()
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
g._inactiveNode(function(p){
p._sprite=d;
var u=0<p._pos?p._pos:g._sprite[d][0]/1E3,x=g._sprite[d][1]/1E3-p._pos,A=!(!g._loop&&!g._sprite[d][2]),z="string"===typeof f?f:
Math.round(Date.now()*Math.random())+"",J,I={
id:z,sprite:d,loop:A
};
J=setTimeout(function(){
!g._webAudio&&A&&g.stop(I.id,I.timer).play(d,I.id);
g._webAudio&&!A&&(g._nodeById(I.id).paused=!0,g._nodeById(I.id)._pos=0);
!g._webAudio&&!A&&g.stop(I.id,I.timer);
g.on("end",z)
},1E3*x);
g._onendTimer.push(J);
I.timer=g._onendTimer[g._onendTimer.length-1];
if(g._webAudio){
J=g._sprite[d][0]/1E3;
var P=g._sprite[d][1]/1E3;
p.id=z;
p.paused=!1;
J=[A,J,P];
P=g._nodeById(z);
P.bufferSource=c.createBufferSource();
P.bufferSource.buffer=
b[g._src];
P.bufferSource.connect(P.panner);
P.bufferSource.loop=J[0];
J[0]&&(P.bufferSource.loopStart=J[1],P.bufferSource.loopEnd=J[1]+J[2]);
P.bufferSource.playbackRate.value=g._rate;
g._playStart=c.currentTime;
p.gain.value=g._volume;
"undefined"===typeof p.bufferSource.start?p.bufferSource.noteGrainOn(0,u,x):p.bufferSource.start(0,u,x)
}else if(4===p.readyState)p.id=z,p.currentTime=u,p.muted=q._muted,p.volume=g._volume*q.volume(),setTimeout(function(){
p.play()
},0);
else{
g._clearEndTimer(J);
var za=d,na=
f,sa=function(){
g.play(za,na);
p.removeEventListener("canplaythrough",sa,!1)
};
p.addEventListener("canplaythrough",sa,!1);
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
b*q.volume());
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
var q=f?g._nodeById(f):g._activeNode();
q&&(g._pos3d=[b,c,d],q.panner.setPosition(b,c,d))
}
}else return g._pos3d;
return g
},fade:function(b,c,d,
f,g){
var q=this,p=Math.abs(b-c),u=b>c?"down":"up",p=p/0.01,x=d/p;
if(!q._loaded)return q.on("load",function(){
q.fade(b,c,d,f,g)
}),q;
q.volume(b,g);
for(var A=1;
A<=p;
A++)(function(){
var b=Math.round(1E3*(q._volume+("up"===u?0.01:-0.01)*A))/1E3;
setTimeout(function(){
q.volume(b,g);
b===c&&f&&f()
},x*A)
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
b[d].connect(p);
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
c=q._howls.indexOf(this);
null!==c&&0<=c&&q._howls.splice(c,1);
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
Howler:q,Howl:A
}
});
"undefined"!==typeof exports&&(exports.Howler=q,exports.Howl=A);
window.Howler=q;
window.Howl=A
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
if("function"!==typeof this)throw new TypeError("Function.prototype.bind - what is trying to be bound is not callable");
var c=Array.prototype.slice.call(arguments,1),d=this,f=function(){

},g=function(){
return d.apply(this instanceof f&&b?
this:b,c.concat(Array.prototype.slice.call(arguments)))
};
f.prototype=this.prototype;
g.prototype=new f;
return g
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
if(b instanceof Array)for(var c=[],d=0,f=b.length;
d<f;
d++)c[d]=ig.copy(b[d]);
else for(d in c={

},b)c[d]=ig.copy(b[d]);
return c
},merge:function(b,c){
for(var d in c){
var f=c[d];
if("object"!=typeof f||f instanceof HTMLElement||f instanceof ig.Class||null===f)b[d]=f;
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
b[c]=b["ms"+f]=b["moz"+f]=b["o"+f]=d
},getVendorAttribute:function(b,c){
var d=c.charAt(0).toUpperCase()+c.substr(1);
return b[c]||b["ms"+d]||b["moz"+d]||b["o"+d]
},normalizeVendorAttribute:function(b,c){
var d=ig.getVendorAttribute(b,c);
!b[c]&&d&&(b[c]=d)
},getImagePixels:function(b,c,d,f,g){
var r=ig.$new("canvas");
r.width=b.width;
r.height=b.height;
var p=r.getContext("2d");

ig.System.SCALE.CRISP(r,p);
var z=ig.getVendorAttribute(p,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(p,"getImageDataHD");
var L=b.width/z,K=b.height/z;
r.width=Math.ceil(L);
r.height=Math.ceil(K);
p.drawImage(b,0,0,L,K);
return 1===z?p.getImageData(c,d,f,g):p.getImageDataHD(c,d,f,g)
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
var p=d.requires[g];
ig.modules[p]?ig.modules[p].loaded||(f=!1):(f=!1,ig._loadScript(p,
d.name))
}f&&d.body&&(ig._loadQueue.splice(c,1),d.loaded=!0,d.body(),b=!0,c--)
}if(b)ig._execModules();
else if(!ig.baked&&0==ig._waitForOnload&&0!=ig._loadQueue.length){
b=[];
for(c=0;
c<ig._loadQueue.length;
c++){
f=[];
p=ig._loadQueue[c].requires;
for(g=0;
g<p.length;
g++)d=ig.modules[p[g]],(!d||!d.loaded)&&f.push(p[g]);
b.push(ig._loadQueue[c].name+" (requires: "+f.join(", ")+")")
}throw"Unresolved (or circular?) dependencies. Most likely there's a name/path mismatch for one of the listed modules or a previous syntax error prevents a module from loading:\n"+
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
ig.ua.winPhone=/Windows Phone/i.test(navigator.userAgent);
ig.ua.is_uiwebview=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(navigator.userAgent);
ig.ua.is_safari_or_uiwebview=/(iPhone|iPod|iPad).*AppleWebKit/i.test(navigator.userAgent);
ig.ua.iOS=ig.ua.iPhone||ig.ua.iPad;
ig.ua.iOS6_tag=/OS 6_/i.test(navigator.userAgent);
ig.ua.iOS6=(ig.ua.iPhone||ig.ua.iPad)&&
ig.ua.iOS6_tag;
ig.ua.iOSgt5=ig.ua.iOS&&5<parseInt(navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/)[1]);
ig.ua.HTCONE=/HTC_One/i.test(navigator.userAgent);
ig.ua.winPhone=/Windows Phone/i.test(navigator.userAgent);
ig.ua.Kindle=/Silk/i.test(navigator.userAgent);
ig.ua.touchDevice="ontouchstart"in b||b.navigator.msMaxTouchPoints;
ig.ua.mobile=ig.ua.iOS||ig.ua.android||ig.ua.iOS6||ig.ua.winPhone||ig.ua.Kindle||/mobile/i.test(navigator.userAgent)
},_initDOMReady:function(){
ig.modules["dom.ready"]?ig._execModules():
(ig._boot(),ig.modules["dom.ready"]={
requires:[],loaded:!1,body:null
},ig._waitForOnload++,"complete"===document.readyState?ig._DOMReady():(document.addEventListener("DOMContentLoaded",ig._DOMReady,!1),b.addEventListener("load",ig._DOMReady,!1)))
}
};
ig.normalizeVendorAttribute(b,"requestAnimationFrame");
if(b.requestAnimationFrame){
var c=1,d={

};
b.ig.setAnimation=function(f,g){
var p=c++;
d[p]=!0;
var u=function(){
d[p]&&(b.requestAnimationFrame(u,g),f())
};
b.requestAnimationFrame(u,g);
return p
};
b.ig.clearAnimation=
function(b){
delete d[b]
}
}else b.ig.setAnimation=function(c){
return b.setInterval(c,1E3/60)
},b.ig.clearAnimation=function(c){
b.clearInterval(c)
};
var f=!1,g=/xyz/.test(function(){
xyz
})?/\bparent\b/:/.*/,p=0;
b.ig.Class=function(){

};
var z=function(b){
var c=this.prototype,d={

},f;
for(f in b)"function"==typeof b[f]&&"function"==typeof c[f]&&g.test(b[f])?(d[f]=c[f],c[f]=function(b,c){
return function(){
var f=this.parent;
this.parent=d[b];
var g=c.apply(this,arguments);
this.parent=f;
return g
}
}(f,b[f])):c[f]=
b[f]
};
b.ig.Class.extend=function(c){
function d(){
if(!f){
if(this.staticInstantiate){
var b=this.staticInstantiate.apply(this,arguments);
if(b)return b
}for(var c in this)"object"==typeof this[c]&&(this[c]=ig.copy(this[c]));
this.init&&this.init.apply(this,arguments)
}return this
}var A=this.prototype;
f=!0;
var u=new this;
f=!1;
for(var m in c)u[m]="function"==typeof c[m]&&"function"==typeof A[m]&&g.test(c[m])?function(b,c){
return function(){
var d=this.parent;
this.parent=A[b];
var f=c.apply(this,arguments);
this.parent=
d;
return f
}
}(m,c[m]):c[m];
d.prototype=u;
d.prototype.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=z;
d.classId=u.classId=++p;
return d
};
b.ImpactMixin&&ig.merge(ig,b.ImpactMixin)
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
var c=ig.getImagePixels(this.data,0,0,this.width,
this.height),d=this.width*b,f=this.height*b,g=ig.$new("canvas");
g.width=d;
g.height=f;
for(var p=g.getContext("2d"),z=p.getImageData(0,0,d,f),q=0;
q<f;
q++)for(var x=0;
x<d;
x++){
var A=4*(Math.floor(q/b)*this.width+Math.floor(x/b)),u=4*(q*d+x);
z.data[u]=c.data[A];
z.data[u+1]=c.data[A+1];
z.data[u+2]=c.data[A+2];
z.data[u+3]=c.data[A+3]
}p.putImageData(z,0,0);
this.data=g
},draw:function(b,c,d,f,g,p){
if(this.loaded){
var z=ig.system.scale;
g=(g?g:this.width)*z;
p=(p?p:this.height)*z;
ig.system.context.drawImage(this.data,
d?d*z:0,f?f*z:0,g,p,ig.system.getDrawPos(b),ig.system.getDrawPos(c),g,p);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,f,g,p,z){
g=g?g:f;
if(this.loaded&&!(f>this.width||g>this.height)){
var q=ig.system.scale,x=Math.floor(f*q),A=Math.floor(g*q),u=p?-1:1,m=z?-1:1;
if(p||z)ig.system.context.save(),ig.system.context.scale(u,m);
ig.system.context.drawImage(this.data,Math.floor(d*f)%this.width*q,Math.floor(d*f/this.width)*g*q,x,A,ig.system.getDrawPos(b)*u-(p?x:0),ig.system.getDrawPos(c)*m-(z?A:0),x,A);
(p||
z)&&ig.system.context.restore();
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
for(var g=this.height+this.lineSpacing,p=0;
p<b.length;
p++)this.draw(b[p],c,d+p*g,f)
}else{
if(f==ig.Font.ALIGN.RIGHT||f==ig.Font.ALIGN.CENTER)p=this._widthForLine(b),c-=f==ig.Font.ALIGN.CENTER?p/2:p;
1!==this.alpha&&(ig.system.context.globalAlpha=this.alpha);
for(p=0;
p<b.length;
p++)f=b.charCodeAt(p),
c+=this._drawChar(f-this.firstChar,c,d);
1!==this.alpha&&(ig.system.context.globalAlpha=1);
ig.Image.drawCount+=b.length
}
},_drawChar:function(b,c,d){
if(!this.loaded||0>b||b>=this.indices.length)return 0;
var f=ig.system.scale,g=this.widthMap[b]*f,p=(this.height-2)*f;
ig.system.context.drawImage(this.data,this.indices[b]*f,0,g,p,ig.system.getDrawPos(c),ig.system.getDrawPos(d),g,p);
return this.widthMap[b]+this.letterSpacing
},_loadMetrics:function(b){
this.height=b.height-1;
this.widthMap=[];
this.indices=
[];
for(var c=ig.getImagePixels(b,0,b.height-1,b.width,1),d=0,f=0,g=0;
g<b.width;
g++){
var p=4*g+3;
127<c.data[p]?f++:128>c.data[p]&&f&&(this.widthMap.push(f),this.indices.push(g-f),d++,f=0)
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
var f=ig.prefix+b.replace(/[^\.]+$/,this.format.ext)+ig.nocache;
if(this.clips[b]){
if(c&&this.clips[b].length<ig.Sound.channels)for(c=this.clips[b].length;
c<
ig.Sound.channels;
c++){
var g=new Audio(f);
g.load();
this.clips[b].push(g)
}return this.clips[b][0]
}var p=new Audio(f);
d&&(p.addEventListener("canplaythrough",function q(c){
p.removeEventListener("canplaythrough",q,!1);
d(b,!0,c)
},!1),p.addEventListener("error",function(c){
d(b,!1,c)
},!1));
p.preload="auto";
p.load();
this.clips[b]=[p];
if(c)for(c=1;
c<ig.Sound.channels;
c++)g=new Audio(f),g.load(),this.clips[b].push(g);
return p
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
fps:30,width:320,height:240,realWidth:320,realHeight:240,scale:1,tick:0,animationId:0,newGameClass:null,running:!1,delegate:null,clock:null,canvas:null,context:null,init:function(b,c,d,f,g){
this.fps=c;
this.clock=new ig.Timer;
this.canvas=ig.$(b);
this.resize(d,f,g);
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
c))if(c="keydown"==b.type?b.keyCode:2==b.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1,("touchstart"==b.type||"mousedown"==b.type)&&this.mousemove(b),c=this.bindings[c])this.actions[c]=!0,this.locks[c]||(this.presses[c]=!0,this.locks[c]=!0),b.stopPropagation(),window.frameElement&&"IFRAME"==window.frameElement.nodeName||b.preventDefault()
},keyup:function(b){
var c=b.target.tagName;
if(!("INPUT"==c||"TEXTAREA"==c))if(c=this.bindings["keyup"==b.type?b.keyCode:2==b.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1])this.delayedKeyup[c]=
!0,b.stopPropagation(),b.preventDefault()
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
},!1);
d.addEventListener("MSPointerDown",function(b){
f.touchStart(b,c)
},!1);
d.addEventListener("MSPointerUp",function(b){
f.touchEnd(b,c)
},
!1)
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
},jukebox:null,pausePosition:null,globalMute:!1,forceMuted:!1,muted:!1,bgmStarted:!1,bgmPlaying:!1,soundPlaying:!1,currentSoundPlaying:null,soundBuffer:[],voSoundLoaded:[],sfxSoundLoaded:[],SOUNDID:{

},voSoundsToLoad:[],sfxSoundsToLoad:[{
name:"staticSound",path:"media/audio/play/static"
},{
name:"openingSound",path:"media/audio/opening/opening"
},{
name:"kittyopeningSound",path:"media/audio/opening/kittyopening"
},
{
name:"tomb",path:"media/audio/game/tomb"
},{
name:"doorClose",path:"media/audio/game/doorClose"
},{
name:"typing",path:"media/audio/game/typing"
},{
name:"gun",path:"media/audio/game/gun"
},{
name:"explore",path:"media/audio/game/explore"
},{
name:"roar",path:"media/audio/game/roar"
},{
name:"hitted",path:"media/audio/game/hitted"
},{
name:"digging",path:"media/audio/game/digging"
},{
name:"reload",path:"media/audio/game/reload"
},{
name:"crash",path:"media/audio/game/crash"
},{
name:"click",path:"media/audio/game/click"
},
{
name:"bounce",path:"media/audio/game/bounce"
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
}.bind(this,this.voSoundLoaded[index])),this.voSoundLoaded[index].on("play",
function(b){
b.isPlaying=!0
}.bind(this,this.voSoundLoaded[index]));
return!0
}return!1
},allSfxSoundLoaded:function(){
return this.sfxSoundLoaded.length>=this.sfxSoundsToLoad.length?!0:!1
},stopBackgroundMusic:function(){
ig.ua.mobile?this.pausePosition=this.jukebox.player.pause():ig.music.pause();
this.bgmPlaying=!1
},playBackgroundMusic:function(){
this.bgmPlaying||(this.bgmStarted=!0,ig.ua.mobile?this.pausePosition?this.jukebox.player.resume(this.pausePosition):this.jukebox.player.play(this.jukebox.player.settings.spritemap.music.start,
!0):ig.music.play(),this._unMuteBackgroundMusic(),this.bgmPlaying=!0)
},playSound:function(b){
if((b=this[b])&&(!this.forceMuted||!this.muted)&&!b.isPlaying)this.soundBuffer.push(b),b.play()
},stopAllAndPlaySound:function(b){
this.stopAllSounds();
this.playSound(b)
},stopAllSounds:function(){
for(index=0;
index<this.soundBuffer.length;
index++)this.soundBuffer[index].isPlaying=!1,this.soundBuffer.splice(0,1)[0].stop()
},addSound:function(b,c,d){
var f=c+this.formats.ogg;
c+=this.formats.mp3;
this.SOUNDID[b]=b;

this[b]=d?new Howl({
urls:[f,c],onload:d
}):new Howl({
urls:[f,c]
})
},_muteSounds:function(){
for(i=0;
i<ig.resources.length;
i++)ig.resources[i].multiChannel&&ig.resources[i].stop();
Howler.mute();
this.debug&&console.log("Sounds muted")
},_unMuteSounds:function(){
Howler.unmute();
ig.Sound.enabled=!0;
this.debug&&console.log("Sounds can play")
},_muteBackgroundMusic:function(){
ig.ua.mobile?(this.stopBackgroundMusic(),this.jukebox.player.setVolume(0)):ig.music.volume=0;
this.debug&&console.log("BGM muted")
},_unMuteBackgroundMusic:function(){
this.bgmStarted&&
(ig.ua.mobile?(this.pausePosition?this.jukebox.player.resume(this.pausePosition):this.jukebox.player.play(this.jukebox.player.settings.spritemap.music.start,!0),this.jukebox.player.setVolume(1)):ig.music.volume=1,this.debug&&console.log("BGM can play"))
},focusBlurMute:function(){
this.forceMuted||(this._muteSounds(),this._muteBackgroundMusic())
},focusBlurUnmute:function(){
!this.forceMuted&&!0!=this.muted&&(this._unMuteSounds(),this._unMuteBackgroundMusic())
},setForceMuted:function(b){
this.forceMuted=
b
},mute:function(){
this.muted||(this._muteSounds(),this._muteBackgroundMusic(),this.muted=!0)
},unmute:function(){
this.muted&&(this._unMuteSounds(),this._unMuteBackgroundMusic(),this.muted=!1)
},setupWindowHandler:function(){
"true"===getQueryVariable("webview")?($(window).focus(function(){
ig.ua.mobile&&ig.game&&ig.game.resumeGame();
ig.soundHandler&&ig.soundHandler.focusBlurUnmute()
}),$(window).blur(function(){
ig.soundHandler&&ig.soundHandler.focusBlurMute()
})):(window.onfocus=function(){
ig.ua.mobile&&
ig.game&&ig.game.resumeGame();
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
}.bind(this,
this.voSoundsToLoad[index].name);
this.addSound(this.voSoundsToLoad[index].name,this.voSoundsToLoad[index].path,b)
}
},setupDesktopMusic:function(){
ig.music.add("media/audio/game/bgm.*","bgm")
},setupJukebox:function(){
ig.ua.mobile&&(this.jukebox=new ig.Jukebox,this.pausePosition=this.jukebox.player.settings.spritemap.music.start)
},forceLoopBGM:function(){
if(!this.forceMuted&&this.bgmPlaying&&this.jukebox&&this.jukebox.player&&this.jukebox.player.settings.spritemap.music&&this.jukebox.player.settings.spritemap.music.loop){
if(0<=
this.prevTime)if(this.jukebox.player.getCurrentTime()===this.prevTime){
if(this.silentCounter||(this.silentCounter=0),this.silentCounter++,this.jukebox.player.getCurrentTime()>=this.jukebox.player.settings.spritemap.music.end||this.silentCounter>0.0010*ig.soundHandler.jukebox.player.settings.timeout*ig.system.fps)this.jukebox.player.pause(),this.jukebox.player.play(this.jukebox.player.settings.spritemap.music.start,!0),this.silentCounter=null
}else this.silentCounter=null;
this.prevTime=this.jukebox.player.getCurrentTime()
}
}
})
});

function getHiddenProp(){
var b=["webkit","moz","ms","o"];
if("hidden"in document)return"hidden";
for(var c=0;
c<b.length;
c++)if(b[c]+"Hidden"in document)return b[c]+"Hidden";
return null
}function isHidden(){
var b=getHiddenProp();
return!b?!1:document[b]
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
ig.main=function(b,c,d,f,g,p,z){
ig.system=new ig.System(b,d,f,g,p||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
ig.soundHandler=new ig.SoundHandler;
(new (z||ig.Loader)(c,ig.resources)).load()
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
},init:function(b,
c,d){
this.id=++ig.Entity._lastId;
this.pos.x=this.last.x=b;
this.pos.y=this.last.y=c;
ig.merge(this,d)
},reset:function(b,c,d){
var f=this.constructor.prototype;
this.pos.x=b;
this.pos.y=c;
this.last.x=b;
this.last.y=c;
this.vel.x=f.vel.x;
this.vel.y=f.vel.y;
this.accel.x=f.accel.x;
this.accel.y=f.accel.y;
this.health=f.health;
this._killed=f._killed;
this.standing=f.standing;
this.type=f.type;
this.checkAgainst=f.checkAgainst;
this.collides=f.collides;
ig.merge(this,d)
},addAnim:function(b,c,d,f){
if(!this.animSheet)throw"No animSheet to add the animation "+
b+" to.";
c=new ig.Animation(this.animSheet,c,d,f);
this.anims[b]=c;
this.currentAnim||(this.currentAnim=c);
return c
},update:function(){
this.last.x=this.pos.x;
this.last.y=this.pos.y;
this.vel.y+=ig.game.gravity*ig.system.tick*this.gravityFactor;
this.vel.x=this.getNewVelocity(this.vel.x,this.accel.x,this.friction.x,this.maxVel.x);
this.vel.y=this.getNewVelocity(this.vel.y,this.accel.y,this.friction.y,this.maxVel.y);
var b=ig.game.collisionMap.trace(this.pos.x,this.pos.y,this.vel.x*ig.system.tick,this.vel.y*
ig.system.tick,this.size.x,this.size.y);
this.handleMovementTrace(b);
this.currentAnim&&this.currentAnim.update()
},getNewVelocity:function(b,c,d,f){
return c?(b+c*ig.system.tick).limit(-f,f):d?(c=d*ig.system.tick,0<b-c?b-c:0>b+c?b+c:0):b.limit(-f,f)
},handleMovementTrace:function(b){
this.standing=!1;
b.collision.y&&(0<this.bounciness&&Math.abs(this.vel.y)>this.minBounceVelocity?this.vel.y*=-this.bounciness:(0<this.vel.y&&(this.standing=!0),this.vel.y=0));
b.collision.x&&(this.vel.x=0<this.bounciness&&Math.abs(this.vel.x)>
this.minBounceVelocity?this.vel.x*-this.bounciness:0);
if(b.collision.slope){
var c=b.collision.slope;
if(0<this.bounciness){
var d=this.vel.x*c.nx+this.vel.y*c.ny;
this.vel.x=(this.vel.x-2*c.nx*d)*this.bounciness;
this.vel.y=(this.vel.y-2*c.ny*d)*this.bounciness
}else d=(this.vel.x*c.x+this.vel.y*c.y)/(c.x*c.x+c.y*c.y),this.vel.x=c.x*d,this.vel.y=c.y*d,c=Math.atan2(c.x,c.y),c>this.slopeStanding.min&&c<this.slopeStanding.max&&(this.standing=!0)
}this.pos=b.pos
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
var f=b.pos.x+b.size.x-c.pos.x;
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
}else ig.game.gravity&&(c.standing||0<b.vel.y)?(d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,0,-(b.pos.y+b.size.y-c.pos.y),b.size.x,b.size.y),b.pos.y=d.pos.y,0<b.bounciness&&
b.vel.y>b.minBounceVelocity?b.vel.y*=-b.bounciness:(b.standing=!0,b.vel.y=0)):(d=(b.vel.y-c.vel.y)/2,b.vel.y=-d,c.vel.y=d,g=c.vel.x*ig.system.tick,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,g,-f/2,b.size.x,b.size.y),b.pos.y=d.pos.y,b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,0,f/2,c.size.x,c.size.y),c.pos.y=b.pos.y)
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
var d=Math.floor(b/this.tilesize),f=Math.floor(c/this.tilesize);
return 0<=d&&d<this.width&&0<=f&&f<this.height?this.data[f][d]:0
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
lastSlope:1,tiledef:null,init:function(b,c,g){
this.parent(b,c);
this.tiledef=g||ig.CollisionMap.defaultTileDef;
for(var p in this.tiledef)p|0>this.lastSlope&&(this.lastSlope=p|0)
},trace:function(b,c,g,p,z,q){
var x={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},A=Math.ceil(Math.max(Math.abs(g),Math.abs(p))/this.tilesize);
if(1<A)for(var u=g/A,m=p/A,r=0;
r<A&&(u||m)&&!(this._traceStep(x,
b,c,u,m,z,q,g,p,r),b=x.pos.x,c=x.pos.y,x.collision.x&&(g=u=0),x.collision.y&&(p=m=0),x.collision.slope);
r++);
else this._traceStep(x,b,c,g,p,z,q,g,p,0);
return x
},_traceStep:function(b,c,g,p,z,q,x,A,u,m){
b.pos.x+=p;
b.pos.y+=z;
var r=0;
if(p){
var v=0<p?q:0,M=0>p?this.tilesize:0,r=Math.max(Math.floor(g/this.tilesize),0),L=Math.min(Math.ceil((g+x)/this.tilesize),this.height);
p=Math.floor((b.pos.x+v)/this.tilesize);
var K=Math.floor((c+v)/this.tilesize);
if(0<m||p==K||0>K||K>=this.width)K=-1;
if(0<=p&&p<this.width)for(var D=
r;
D<L&&!(-1!=K&&(r=this.data[D][K],1<r&&r<=this.lastSlope&&this._checkTileDef(b,r,c,g,A,u,q,x,K,D)));
D++)if(r=this.data[D][p],1==r||r>this.lastSlope||1<r&&this._checkTileDef(b,r,c,g,A,u,q,x,p,D)){
if(1<r&&r<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=r;
c=b.pos.x=p*this.tilesize-v+M;
A=0;
break
}
}if(z){
v=0<z?x:0;
z=0>z?this.tilesize:0;
r=Math.max(Math.floor(b.pos.x/this.tilesize),0);
M=Math.min(Math.ceil((b.pos.x+q)/this.tilesize),this.width);
D=Math.floor((b.pos.y+v)/this.tilesize);

L=Math.floor((g+v)/this.tilesize);
if(0<m||D==L||0>L||L>=this.height)L=-1;
if(0<=D&&D<this.height)for(p=r;
p<M&&!(-1!=L&&(r=this.data[L][p],1<r&&r<=this.lastSlope&&this._checkTileDef(b,r,c,g,A,u,q,x,p,L)));
p++)if(r=this.data[D][p],1==r||r>this.lastSlope||1<r&&this._checkTileDef(b,r,c,g,A,u,q,x,p,D)){
if(1<r&&r<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=r;
b.pos.y=D*this.tilesize-v+z;
break
}
}
},_checkTileDef:function(b,c,g,p,z,q,x,A,u,m){
var r=this.tiledef[c];
if(!r)return!1;
c=(r[2]-
r[0])*this.tilesize;
var v=(r[3]-r[1])*this.tilesize,M=r[4];
x=g+z+(0>v?x:0)-(u+r[0])*this.tilesize;
A=p+q+(0<c?A:0)-(m+r[1])*this.tilesize;
if(0<c*A-v*x){
if(0>z*-v+q*c)return M;
u=Math.sqrt(c*c+v*v);
m=v/u;
u=-c/u;
var L=x*m+A*u,r=m*L,L=u*L;
if(r*r+L*L>=z*z+q*q)return M||0.5>c*(A-q)-v*(x-z);
b.pos.x=g+z-r;
b.pos.y=p+q-L;
b.collision.slope={
x:c,y:v,nx:m,ny:u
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
var b=this.width*this.tilesize*ig.system.scale,c=this.height*this.tilesize*ig.system.scale;
this.chunkSize=Math.min(Math.max(b,c),this.chunkSize);
var d=Math.ceil(b/this.chunkSize),f=Math.ceil(c/this.chunkSize);
this.preRenderedChunks=[];
for(var g=0;
g<f;
g++){
this.preRenderedChunks[g]=[];
for(var p=0;
p<d;
p++)this.preRenderedChunks[g][p]=this.preRenderChunk(p,g,p==d-1?b-p*this.chunkSize:this.chunkSize,g==f-1?
c-g*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,c,d,f){
var g=d/this.tilesize/ig.system.scale+1,p=f/this.tilesize/ig.system.scale+1,z=b*this.chunkSize/ig.system.scale%this.tilesize,q=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var x=ig.$new("canvas");
x.width=d;
x.height=f;
x.retinaResolutionEnabled=!1;
f=x.getContext("2d");
ig.System.scaleMode(x,f);
d=ig.system.context;

ig.system.context=f;
for(f=0;
f<g;
f++)for(var A=0;
A<p;
A++)if(f+b<this.width&&A+c<this.height){
var u=this.data[A+c][f+b];
u&&this.tiles.drawTile(f*this.tilesize-z,A*this.tilesize-q,u-1,this.tilesize)
}ig.system.context=d;
return x
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
if(this.repeat)var d=
this.width*this.tilesize*ig.system.scale,b=(b%d+d)%d,d=this.height*this.tilesize*ig.system.scale,c=(c%d+d)%d;
var d=Math.max(Math.floor(b/this.chunkSize),0),f=Math.max(Math.floor(c/this.chunkSize),0),g=Math.ceil((b+ig.system.realWidth)/this.chunkSize),p=Math.ceil((c+ig.system.realHeight)/this.chunkSize),z=this.preRenderedChunks[0].length,q=this.preRenderedChunks.length;
this.repeat||(g=Math.min(g,z),p=Math.min(p,q));
for(var x=0;
f<p;
f++){
for(var A=0,u=d;
u<g;
u++){
var m=this.preRenderedChunks[f%q][u%z],
r=-b+u*this.chunkSize-A,v=-c+f*this.chunkSize-x;
ig.system.context.drawImage(m,r,v);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle="#f0f",ig.system.context.strokeRect(r,v,this.chunkSize,this.chunkSize));
this.repeat&&m.width<this.chunkSize&&r+m.width<ig.system.realWidth&&(A+=this.chunkSize-m.width,g++)
}this.repeat&&m.height<this.chunkSize&&v+m.height<ig.system.realHeight&&(x+=this.chunkSize-m.height,p++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),
f=(this.scroll.y/this.tilesize).toInt(),g=this.scroll.x%this.tilesize,p=this.scroll.y%this.tilesize,z=-g-this.tilesize,g=ig.system.width+this.tilesize-g,q=ig.system.height+this.tilesize-p,x=-1,p=-p-this.tilesize;
p<q;
x++,p+=this.tilesize){
var A=x+f;
if(A>=this.height||0>A){
if(!this.repeat)continue;
A=(A%this.height+this.height)%this.height
}for(var u=-1,m=z;
m<g;
u++,m+=this.tilesize){
b=u+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=(b%this.width+this.width)%this.width
}if(b=this.data[A][b])(c=this.anims[b-
1])?c.draw(m,p):this.tiles.drawTile(m,p,b-1,this.tilesize)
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
var f=new ig.BackgroundMap(d.tilesize,d.data,d.tilesetName);
f.anims=this.backgroundAnims[d.tilesetName]||
{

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
},getEntitiesByType:function(b){
b=
"string"===typeof b?ig.global[b]:b;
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
if(!(d.type==ig.Entity.TYPE.NONE&&d.checkAgainst==ig.Entity.TYPE.NONE&&d.collides==ig.Entity.COLLIDES.NEVER))for(var f=
{

},g=Math.floor(d.pos.y/this.cellSize),p=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,z=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,q=Math.floor(d.pos.x/this.cellSize);
q<p;
q++)for(var x=g;
x<z;
x++)if(b[q])if(b[q][x]){
for(var A=b[q][x],u=0;
u<A.length;
u++)d.touches(A[u])&&!f[A[u].id]&&(f[A[u].id]=!0,ig.Entity.checkPair(d,A[u]));
A.push(d)
}else b[q][x]=[d];
else b[q]={

},b[q][x]=[d]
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
var b=ig.$new("link");
b.rel="stylesheet";
b.type="text/css";
b.href=ig.prefix+"lib/impact/debug/debug.css";

ig.$("body")[0].appendChild(b);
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
window.console&&window.console.log&&
window.console.assert&&(ig.log=console.log.bind?console.log.bind(console):console.log,ig.assert=console.assert.bind?console.assert.bind(console):console.assert);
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
}this.panels[c.name]=c;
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
this.panelMenu.insertBefore(b,
g);
f=!0;
break
}
}f||this.panelMenu.appendChild(b)
},showPanel:function(b){
this.togglePanel(this.panels[b])
},togglePanel:function(b){
b!=this.activePanel&&this.activePanel&&(this.activePanel.toggle(!1),this.activePanel.menuItem.className="ig_debug_menu_item",this.activePanel=null);
var c="block"!=b.container.style.display;
b.toggle(c);
b.menuItem.className="ig_debug_menu_item"+(c?" active":"");
c&&(this.activePanel=b)
},ready:function(){
for(var b in this.panels)this.panels[b].ready()
},beforeRun:function(){
var b=
Date.now();
this.debugTickAvg=0.8*this.debugTickAvg+0.2*(b-this.debugRealTime);
this.debugRealTime=b;
this.activePanel&&this.activePanel.beforeRun()
},afterRun:function(){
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
active:!1,container:null,options:[],panels:[],label:"",name:"",init:function(b,c){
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

},
beforeRun:function(){

},afterRun:function(){

}
});
ig.DebugOption=ig.Class.extend({
name:"",labelName:"",className:"ig_debug_option",label:null,mark:null,container:null,active:!1,colors:{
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
p=g.getContext("2d"),z=c.tiles.width*f,q=c.tiles.height*f,x=z/c.tilesize,A=q/c.tilesize;
g.width=x;
g.height=A;
p.drawImage(c.tiles.data,0,0,z,q,0,0,x,A);
p=ig.$new("canvas");
p.width=c.width*f;
p.height=c.height*f;
A=p.getContext("2d");
ig.game.clearColor&&(A.fillStyle=ig.game.clearColor,A.fillRect(0,0,z,q));
for(q=z=0;
q<c.width;
q++)for(var u=0;
u<c.height;
u++)(z=c.data[u][q])&&A.drawImage(g,Math.floor((z-1)*f%x),Math.floor((z-1)*f/x)*f,f,f,q*f,u*f,f,f);
g=ig.$new("div");
g.className="ig_debug_map_container";

g.style.width=c.width*f+"px";
g.style.height=c.height*f+"px";
x=ig.$new("div");
x.className="ig_debug_map_screen";
x.style.width=ig.system.width/c.tilesize*f-2+"px";
x.style.height=ig.system.height/c.tilesize*f-2+"px";
this.mapScreens[d]=x;
g.appendChild(p);
g.appendChild(x);
b.container.appendChild(g)
},afterRun:function(){
for(var b=ig.system.scale,c=0;
c<this.maps.length;
c++){
var d=this.maps[c],f=this.mapScreens[c];
if(d&&f){
var g=d.scroll.x/d.tilesize,p=d.scroll.y/d.tilesize;
d.repeat&&(g%=d.width,p%=d.height);

f.style.left=g*b+"px";
f.style.top=p*b+"px"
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
var p=ig.$new("span");
p.className="ig_debug_legend";
p.appendChild(f);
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
splashDesktop:new ig.Image("media/graphics/splash/desktop/cover.jpg"),splashMobile:new ig.Image("media/graphics/splash/mobile/cover.jpg"),loading:new ig.Image("media/graphics/game/props/loading-bar.png"),init:function(b,c){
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
ig.ua.mobile?this.splashMobile.draw(0,0):this.splashDesktop.draw(0,0);
var b=ig.system.context;
b.drawImage(this.loading.data,0,0,407,41,ig.system.width/2-this.loading.width/2,ig.system.height-170,407,41);
0<this.loading.width*this._drawStatus&&0<=this._drawStatus&&b.drawImage(this.loading.data,0,this.loading.height/2,this.loading.width*this._drawStatus,this.loading.height/2,ig.system.width/2-this.loading.width/2,ig.system.height-170,this.loading.width*this._drawStatus,
this.loading.height/2)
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

},p={

},z={

},q=0,x=!1,A=!1,u=!1;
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
u=b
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
q=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
A=!0;
x=new ig.Timer;
for(var d in c)this.initEnd(d,c,p);
for(d in p)this.initStart(d,p,b,g),this.initDelta(d,z,b,p)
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
if(!A)return!1;
if(this.delay){
if(x.delta()<this.delay)return;
this.delay=0;
x.reset()
}if(this.paused||this.complete)return!1;
var c=(x.delta()+q)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in z)this.propUpdate(property,b,g,z,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
u&&u.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in g)this.propSet(property,g,b);
q=0;
x.reset();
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
for(property in p)this.initDelta(property,z,b,p);
q=0;
x.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
q+=x.delta()
};
this.resume=function(){
this.paused=
!1;
x.reset()
};
this.stop=function(b){
b&&(this.loop=this.complete=this.paused=!1,q+=d,this.update());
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
resources:["media/audio/game/bgm.mp3","media/audio/game/bgm.ogg"],autoplay:!1,spritemap:{
music:{
start:0,end:14.423,loop:!0
}
},timeout:1E3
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

ig.module("plugins.shock").requires("impact.entity").defines(function(){
EntityShock=ig.Entity.extend({
zIndex:5E3,duration:0.7,strength:3,bgAlpha:0,bloodAlpha:1,blood:new ig.Image("media/graphics/game/props/blood.png"),init:function(b,c,d){
this.parent(b,c,d);
this.initShock()
},initShock:function(){
this.shockTimer=new ig.Timer;
this.shockTimer.set(this.duration);
this.flashTimer=new ig.Timer
},resetShock:function(){
ig.game.screen.x=0;
ig.game.screen.y=0;
0.05>=this.bloodAlpha&&(this.shockTimer=null,this.kill())
},
shock:function(){
var b=this.shockTimer.delta();
if(-0.2>b){
var c=this.strength*Math.pow(-b/this.duration,2);
0.5<c&&(ig.game.screen.x+=Math.random().map(0,1,-c,c),ig.game.screen.y+=Math.random().map(0,1,-c,c))
}-0.2<b&&(this.resetShock(),ig.game.crashPlay=!1,ig.game.hitted=!1)
},update:function(){
this.parent();
this.shock();
this.flashTimer&&0<this.flashTimer.delta()&&0.34>this.flashTimer.delta()&&(this.bgAlpha+=0.02);
this.flashTimer&&0.35<this.flashTimer.delta()&&0.02<this.bgAlpha&&(this.bgAlpha-=0.02);

this.flashTimer&&0.35<this.flashTimer.delta()&&(this.bloodAlpha-=0.01)
},draw:function(){
this.parent();
ig.system.context.fillStyle="rgba(255, 0, 0, "+this.bgAlpha+")";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
var b=ig.system.context;
b.save();
b.globalAlpha=this.bloodAlpha;
this.blood.draw(ig.system.width/2-this.blood.width/2,0);
b.restore()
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
},init:function(b,c,d){
this.parent(b,c,d);
this._offset.x=this.offset.x;
this._offset.y=this.offset.y;
this._size.x=this.size.x;
this._size.y=this.size.y;
this.setScale(this.scale.x,this.scale.y)
},draw:function(){
var b=ig.system.context;
b.save();
b.translate(ig.system.getDrawPos(this.pos.x.round()-this.offset.x-ig.game.screen.x),ig.system.getDrawPos(this.pos.y.round()-
this.offset.y-ig.game.screen.y));
b.scale(this._scale.x,this._scale.y);
null!=this.currentAnim&&this.currentAnim.draw(0,0);
b.restore()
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
this.pos.x+=
(d-this.size.x)/2;
this.pos.y+=(f-this.size.y)/2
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
},createClickableOutboundLayer:function(b,c,d,f){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var p=window.innerHeight/mobileHeight,z=window.innerWidth/
mobileWidth;
$("#"+g.id).css("left",this.pos.x*z);
$("#"+g.id).css("top",this.pos.y*p);
$("#"+g.id).css("width",this.size.x*z);
$("#"+g.id).css("height",this.size.y*p)
}else p=w/2-destW/2,z=h/2-destH/2,console.log(p,z),$("#"+g.id).css("left",p+this.pos.x*multiplier),$("#"+g.id).css("top",z+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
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
_SETTINGS.Branding.Logo.LinkEnabled&&(console.log("logo link enabled"),this.checkClickableLayer(b,_SETTINGS.Branding.Logo.Link,_SETTINGS.Branding.Logo.NewWindow));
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
var p=window.innerHeight/mobileHeight,z=window.innerWidth/
mobileWidth;
$("#"+g.id).css("left",this.pos.x*z);
$("#"+g.id).css("top",this.pos.y*p);
$("#"+g.id).css("width",this.size.x*z);
$("#"+g.id).css("height",this.size.y*p)
}else p=w/2-destW/2,z=h/2-destH/2,console.log(p,z),$("#"+g.id).css("left",p+this.pos.x*multiplier),$("#"+g.id).css("top",z+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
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
gravityFactor:0,logo:new ig.AnimationSheet("media/graphics/sprites/btn_more_games.png",64,66),size:{
x:64,y:66
},zIndex:750,init:function(b,c,d){
this.parent(b,c,d);
"undefined"==typeof wm&&(_SETTINGS.MoreGames.Enabled?(d.div_layer_name?(console.log("settings found ... using that div layer name"),b=d.div_layer_name):b="more-games",console.log("div_layer_name:",b),this.checkClickableLayer(b,
_SETTINGS.MoreGames.Link,_SETTINGS.MoreGames.NewWindow)):this.kill());
this.anims.idle=new ig.Animation(this.logo,0,[0],!0);
this.currentAnim=this.anims.idle
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==b)return console.log("clickable layer already exists ..."),!0;
console.log("doesnt exist yet ...");
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):
this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,f){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var p=window.innerHeight/mobileHeight,z=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*z);
$("#"+g.id).css("top",this.pos.y*p);
$("#"+g.id).css("width",this.size.x*z);
$("#"+g.id).css("height",this.size.y*p)
}else p=document.getElementById("game").offsetLeft,
z=document.getElementById("game").offsetTop,$("#"+g.id).css("left",p+this.pos.x*multiplier),$("#"+g.id).css("top",z+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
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
for(var f=0,g=1;
48>=g;
g+=1)b.lineTo(0+800*Math.cos(2*g*Math.PI/48),0+800*Math.sin(2*g*Math.PI/48)),f++,2==f&&(f=0,b.lineTo(0,0));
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
0<=this.kittyAnim&&(this.kittyImage.drawTile(ig.system.width/
2-this.kittyImage.width/8,ig.system.height/2-this.kittyImage.height/4,this.kittyAnim,218,325),this.kittyTitleImage.drawTile(ig.system.width/2-this.kittyTitleImage.width/2,ig.system.height/2+this.kittyImage.height/4+10,this.kittyAnim,380,37));
ig.system.context.globalAlpha=1
}
})
});
ig.baked=!0;

ig.module("game.entities.pointer").requires("impact.entity").defines(function(){
EntityPointer=ig.Entity.extend({
type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,isClicking:!1,isHovering:!1,firstClick:!1,isReleased:!1,hoveringItem:null,objectArray:[],ignorePause:!0,zIndex:5E3,cursor:new ig.Image("media/graphics/game/props/cursor.png"),check:function(b){
this.objectArray.push(b)
},clickObject:function(b){
this.isClicking&&!this.firstClick&&"function"==typeof b.clicked&&(b.clicked(),this.firstClick=
!0);
this.firstClick&&!this.isReleased&&"function"==typeof b.clicking&&b.clicking();
this.firstClick&&this.isReleased&&"function"==typeof b.released&&(b.released(),this.firstClick=!1)
},update:function(){
this.zIndex=5E3;
if(ig.ua.mobile){
var b=window.innerHeight/mobileHeight;
this.pos.x=ig.input.mouse.x/(window.innerWidth/mobileWidth)-this.size.x/2+ig.game.screen.x;
this.pos.y=ig.input.mouse.y/b-this.size.y/2
}else this.pos.x=ig.input.mouse.x-this.size.x/2,this.pos.y=ig.input.mouse.y-this.size.y/2;
var b=
null,c=-1;
for(a=this.objectArray.length-1;
-1<a;
a--)this.objectArray[a].zIndex>c&&(c=this.objectArray[a].zIndex,b=this.objectArray[a]);
null!=b?("close"==b.name&&console.log(b),null!=this.hoveringItem&&"function"==typeof this.hoveringItem.idle&&this.hoveringItem!=b&&this.hoveringItem.idle(),this.hoveringItem=b,this.clickObject(b),this.objectArray=[]):null!=this.hoveringItem&&"function"==typeof this.hoveringItem.idle&&(this.hoveringItem.idle(),this.hoveringItem=null);
this.isClicking=ig.input.pressed("click");

this.isReleased=ig.input.released("click")
},draw:function(){
this.parent();
ig.game.director&&0<ig.game.director.currentLevel&&!ig.ua.mobile&&this.cursor.draw(this.pos.x-23,this.pos.y-23)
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
},createClickableOutboundLayer:function(b,c,d,f){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("width",this.size.x*multiplier);
$("#"+g.id).css("height",this.size.y*multiplier);
$("#"+g.id).css("position","absolute");
var p=w/2-destW/2,z=h/
2-destH/2;
w==mobileWidth?($("#"+g.id).css("left",this.pos.x),$("#"+g.id).css("top",this.pos.y)):($("#"+g.id).css("left",p+this.pos.x*multiplier),$("#"+g.id).css("top",z+this.pos.y*multiplier));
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

ig.module("game.entities.props.digging").requires("impact.entity").defines(function(){
EntityDigging=ig.Entity.extend({
zIndex:0,ignorePause:!0,size:{
x:150,y:50
},alpha:1,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/characters/digging.png",150,50),init:function(b,c,d){
this.parent(b,c,d);
!0==this.big?(this.setScale(1.5,1.5),this.addAnim("idle",0.05,[100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,
100,100,100,100,100,100,100,100,100,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,18,19,20,21,22,23,24,25,26,18,19,20,21,22,23,24,25,26,18,19,20,21,22,23,24,25,26,18,19,20,21,22,23,24,25,26,18,19,20,21,22,23,24,25,26,18,19,20,21,22,23,24,25,26,18,19,20,21,22,23,24,25,26,18,19,20,21,22,23,24,25,26,18,19,20,21,22,23,24,25,26,18,19,20,21,22,23,24,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26])):this.addAnim("idle",0.05,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,
14,15,16,17,18,19,20,21,22,23,24,25,26,18,19,20,21,22,23,24,25,26,18,19,20,21,22,23,24,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26]);
this.addAnim("stop",0.15,[26])
},update:function(){
this.parent();
ig.game.sortEntitiesDeferred();
!0==this.big&&this.currentAnim&&(100>this.currentAnim.frame&&!this.playSound)&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.digging),this.playSound=!0);
this.currentAnim.loopCount&&(this.currentAnim=this.anims.stop);
this.currentAnim==this.anims.stop&&
(0.1<this.alpha?this.alpha-=0.02:this.kill());
this.currentAnim.alpha=ig.game.paused?0:this.alpha;
this.currentAnim&&(ig.game.paused?(this.currentAnim.timer.pause(),this.zIndex=0):this.currentAnim.timer.unpause())
},check:function(b){
b instanceof EntityDigging&&this.zIndex==b.zIndex&&this.id>b.id&&(this.zIndex-=5)
}
})
});
ig.baked=!0;

ig.module("game.entities.props.rabbit-head").requires("impact.entity","game.entities.props.digging").defines(function(){
EntityRabbitHead=ig.Entity.extend({
zIndex:200,size:{
x:72,y:93
},type:ig.Entity.TYPE.B,bodyX:72,bodyY:93,startY:93,diggingOut:0,shakeTimer:5,shakeStopTimer:6,head:new ig.Image("media/graphics/game/props/rabbit-head.png"),init:function(b,c,d){
this.parent(b,c,d);
this.timer=new ig.Timer;
ig.global.wm||(this.digging=ig.game.spawnEntity(EntityDigging,this.pos.x+this.size.x/2-75+5,this.pos.y+
this.size.y-30))
},update:function(){
this.parent();
this.timer&&!this.digOut&&this.diggingOut<this.size.y-2?1<this.timer.delta()&&(this.diggingOut+=2):(this.diggingOut=this.size.y,this.zIndex=900,ig.game.sortEntitiesDeferred(),this.digOut=!0);
!0==this.digOut&&!this.step1&&(this.startY>this.bodyY-10?(this.startY-=0.2,this.pos.y+=0.2):this.step2=this.step1=!0);
!0==this.step2&&(this.startY<this.bodyY?(this.startY+=0.2,this.pos.y-=0.2):this.step2=this.step1=!1)
},draw:function(){
this.parent();
ig.system.context.drawImage(this.head.data,
0,this.diggingOut,72,93,this.pos.x,this.pos.y,72,this.startY)
}
})
});
ig.baked=!0;

ig.module("game.entities.props.grass1").requires("impact.entity").defines(function(){
EntityGrass1=ig.Entity.extend({
zIndex:700,size:{
x:75,y:125
},type:ig.Entity.TYPE.B,bodyX:75,bodyY:125,shakeTimer:2,shakeStopTimer:3,grass:new ig.Image("media/graphics/game/props/grass1.png"),init:function(b,c,d){
this.parent(b,c,d);
this.timer=new ig.Timer
},update:function(){
this.parent();
this.timer&&this.timer.delta()>this.shakeTimer&&this.timer.delta()<this.shakeStopTimer?(this.step1||(100>this.bodyX?(this.bodyX+=
2,this.bodyY-=1,this.pos.y+=1,this.pos.x-=1):this.step2=this.step1=!0),this.step2&&(75<this.bodyX?(this.bodyX-=2,this.bodyY+=1,this.pos.y-=1,this.pos.x+=1):this.step2=this.step1=!1)):75<this.bodyX&&(this.bodyX-=2,this.bodyY+=1,this.pos.y-=1,this.pos.x+=1);
this.timer&&this.timer.delta()>this.shakeStopTimer&&this.timer.reset()
},draw:function(){
this.parent();
var b=ig.system.context;
0<this.bodyX&&0<this.bodyY&&b.drawImage(this.grass.data,0,0,75,125,this.pos.x,this.pos.y,this.bodyX,this.bodyY)
}
})
});

ig.baked=!0;

ig.module("game.entities.props.grass2").requires("impact.entity").defines(function(){
EntityGrass2=ig.Entity.extend({
zIndex:700,size:{
x:55,y:119
},type:ig.Entity.TYPE.B,bodyX:55,bodyY:119,shakeTimer:5,shakeStopTimer:6,grass:new ig.Image("media/graphics/game/props/grass2.png"),init:function(b,c,d){
this.parent(b,c,d);
this.timer=new ig.Timer
},update:function(){
this.parent();
this.timer&&this.timer.delta()>this.shakeTimer&&this.timer.delta()<this.shakeStopTimer?(this.step1||(80>this.bodyX?(this.bodyX+=2,
this.bodyY-=1,this.pos.y+=1,this.pos.x-=1):this.step2=this.step1=!0),this.step2&&(55<this.bodyX?(this.bodyX-=2,this.bodyY+=1,this.pos.y-=1,this.pos.x+=1):this.step2=this.step1=!1)):55<this.bodyX&&(this.bodyX-=2,this.bodyY+=1,this.pos.y-=1,this.pos.x+=1);
this.timer&&this.timer.delta()>this.shakeStopTimer&&this.timer.reset()
},draw:function(){
this.parent();
var b=ig.system.context;
0<this.bodyX&&0<this.bodyY&&b.drawImage(this.grass.data,0,0,55,119,this.pos.x,this.pos.y,this.bodyX,this.bodyY)
}
})
});

ig.baked=!0;

ig.module("game.entities.props.door").requires("impact.entity").defines(function(){
EntityDoor=ig.Entity.extend({
zIndex:2E3,size:{
x:320,y:640
},type:ig.Entity.TYPE.B,ignorePause:!0,animSheet:new ig.AnimationSheet("media/graphics/game/props/door.png",320,640),hold:new ig.Image("media/graphics/game/props/door-hold.png"),home:new ig.Image("media/graphics/game/buttons/btn-home.png"),reply:new ig.Image("media/graphics/game/buttons/btn-return.png"),weapon:new ig.Image("media/graphics/game/buttons/btn-weapon.png"),play:new ig.Image("media/graphics/game/buttons/btn-play.png"),
sound:new ig.Image("media/graphics/game/buttons/btn-sound.png"),soundAlpha:1,bar:new ig.Image("media/graphics/game/props/bar.png"),init:function(b,c,d){
this.parent(b,c,d);
this.tweenTimer=new ig.Timer;
this.different=ig.system.width/2-this.size.x;
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.opened&&(ig.game.spawnEntity(EntityDoor2,150,ig.system.height-this.size.y,{
mother:this
}),this.pos.x=-this.size.x,this.tweenClose());
this.closed&&(ig.game.spawnEntity(EntityDoor2,ig.system.width/
2,ig.system.height-this.size.y,{
mother:this
}),this.pos.x=this.different,1>=ig.game.level?this.tweenOpen():this.tweenOpenInGame());
this.addAnim("idle",1,[0]);
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},update:function(){
this.parent();
ig.game.sortEntitiesDeferred();
this.closed&&this.tweenTimer&&(0.5<this.tweenTimer.delta()&&!this.isOpening)&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.tomb),this.isOpening=!0);
this.soundAlpha=ig.soundHandler&&!1==ig.soundHandler.muted?1:0.5
},tweenClose:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.tomb);

this.tween({
pos:{
x:this.different
}
},0.7,{
onComplete:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.doorClose);
this.paused?this.pausedTweenComplete=!0:this.upgradeWeapon?(!0==this.levelPlus&&(ig.game.level+=1),ig.game.director.jumpTo(LevelWeapon_desk)):this.backToHome?ig.ua.mobile?ig.game.director.jumpTo(LevelMenu_tablet):ig.game.director.jumpTo(LevelMenu_desk):this.lose?(this.complete=!0,ig.game.spawnEntity(EntityWords,ig.system.width/2-184,ig.system.height/2-200)):ig.ua.mobile?ig.game.director.jumpTo(LevelGame_tablet):
ig.game.director.jumpTo(LevelGame_desk)
}.bind(this),easing:ig.Tween.Easing.Circular.EaseOut,delay:0
}).start()
},tweenOpen:function(){
this.tween({
pos:{
x:-this.size.x-150
}
},0.7,{
onComplete:function(){
this.paused&&ig.game.paused&&(ig.game.paused=!ig.game.paused);
this.kill()
}.bind(this),easing:ig.Tween.Easing.Circular.EaseIn,delay:0.5
}).start()
},tweenOpenInGame:function(){
this.tween({
pos:{
x:-this.size.x-150
}
},0.7,{
onComplete:function(){
this.paused&&ig.game.paused&&(ig.game.paused=!ig.game.paused);
this.kill()
}.bind(this),
easing:ig.Tween.Easing.Circular.EaseIn,delay:1
}).start()
},tweenOpenWhenPaused:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.tomb);
this.tween({
pos:{
x:-this.size.x-150
}
},0.7,{
onComplete:function(){
this.paused&&ig.game.paused&&(ig.game.paused=!ig.game.paused);
this.kill()
}.bind(this),easing:ig.Tween.Easing.Circular.EaseIn,delay:0
}).start()
},draw:function(){
this.parent();
this.hold.draw(this.pos.x+this.size.x-68,this.pos.y+this.size.y/2-67.5);
this.drawPaused();
if(this.lose&&this.complete){
this.bar.draw(ig.system.width/
2-this.bar.width/2,ig.system.height/2-this.bar.height/2);
this.home.draw(ig.system.width/2-this.home.width/2,ig.system.height-200);
this.weapon.draw(ig.system.width/2-230,ig.system.height-200);
this.reply.draw(ig.system.width/2+this.home.width,ig.system.height-200);
ig.system.context.save();
ig.system.context.font="40px cloudy";
ig.system.context.fillStyle="#666666";
ig.system.context.textAlign="left";
var b=ig.system.width/2-146,c=ig.system.height/2-30;
ig.system.context.fillText("Points : "+ig.game.killedZombie,
b,c);
ig.system.context.restore();
ig.system.context.save();
ig.system.context.font="40px cloudy";
ig.system.context.fillStyle="#FFFFFF";
ig.system.context.textAlign="left";
b=ig.system.width/2-150;
c=ig.system.height/2-34;
ig.system.context.fillText("Points : "+ig.game.killedZombie,b,c);
ig.system.context.restore();
this.saved||(this.saved=!0);
ig.system.context.save();
ig.system.context.font="40px cloudy";
ig.system.context.fillStyle="#666666";
ig.system.context.textAlign="left";
b=ig.system.width/2-146;
c=ig.system.height/
2+44;
ig.system.context.fillText("Total : "+ig.game.storage.get("RabbitPoints :"),b,c);
ig.system.context.restore();
ig.system.context.save();
ig.system.context.font="40px cloudy";
ig.system.context.fillStyle="#FFCC66";
ig.system.context.textAlign="left";
b=ig.system.width/2-150;
c=ig.system.height/2+40;
ig.system.context.fillText("Total : "+ig.game.storage.get("RabbitPoints :"),b,c);
ig.system.context.restore();
ig.ua.mobile?ig.input.pressed("click")&&(5<=this.pointer.pos.x&&100>=this.pointer.pos.x&&435<=this.pointer.pos.y&&
(ig.game.killedZombie=0,ig.game.director.jumpTo(LevelWeapon_desk),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click)),180<=this.pointer.pos.x&&268>=this.pointer.pos.x&&435<=this.pointer.pos.y&&(ig.game.killedZombie=0,ig.game.life=3,ig.game.level=1,ig.game.bulletType=0,ig.game.director.jumpTo(LevelMenu_tablet),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click)),349<=this.pointer.pos.x&&436>=this.pointer.pos.x&&435<=this.pointer.pos.y&&(ig.game.continueLevel=!1,ig.game.killedZombie=0,ig.game.life=
3,ig.game.level=1,ig.game.bulletType=0,ig.ua.mobile?ig.game.director.jumpTo(LevelGame_tablet):ig.game.director.jumpTo(LevelGame_desk),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click))):ig.input.pressed("click")&&(91<=this.pointer.pos.x&&178>=this.pointer.pos.x&&this.pointer.pos.y>=ig.system.height-200&&(ig.game.killedZombie=0,ig.game.director.jumpTo(LevelWeapon_desk),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click)),258<=this.pointer.pos.x&&349>=this.pointer.pos.x&&this.pointer.pos.y>=
ig.system.height-200&&(ig.game.life=3,ig.game.level=1,ig.game.bulletType=0,ig.game.killedZombie=0,ig.ua.mobile?ig.game.director.jumpTo(LevelMenu_tablet):ig.game.director.jumpTo(LevelMenu_desk),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click)),427<=this.pointer.pos.x&&518>=this.pointer.pos.x&&this.pointer.pos.y>=ig.system.height-200&&(ig.game.continueLevel=!1,ig.game.killedZombie=0,ig.game.life=3,ig.game.level=1,ig.game.bulletType=0,ig.ua.mobile?ig.game.director.jumpTo(LevelGame_tablet):ig.game.director.jumpTo(LevelGame_desk),
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click)))
}!0==ig.game.continueLevel&&(ig.system.context.save(),ig.system.context.font="40px cloudy",ig.system.context.fillStyle="#666666",ig.system.context.textAlign="center",b=ig.system.width/2+5,c=ig.system.height/2+150,99>ig.game.level?this.opened?ig.system.context.fillText("Wave  "+ig.game.level+" cleared",b,c):ig.system.context.fillText("Wave  "+(ig.game.level-1)+" cleared",b,c):ig.system.context.fillText("All wave cleared",b,c-370),ig.system.context.restore(),
ig.system.context.save(),ig.system.context.font="40px cloudy",ig.system.context.fillStyle="#FFCC66",ig.system.context.textAlign="center",b=ig.system.width/2,c=ig.system.height/2+145,99>ig.game.level?this.opened?ig.system.context.fillText("Wave  "+ig.game.level+" cleared",b,c):ig.system.context.fillText("Wave  "+(ig.game.level-1)+" cleared",b,c):ig.system.context.fillText("All wave cleared",b,c-370),ig.system.context.restore())
},drawPaused:function(){
this.pausedTweenComplete&&(this.play.draw(ig.system.width/
2-this.play.width/2,ig.system.height/2),this.home.draw(ig.system.width-this.home.width-10,ig.system.height-110),ig.system.context.save(),ig.system.context.globalAlpha=this.soundAlpha,ig.system.context.drawImage(this.sound.data,0,this.sound.height/2,this.sound.width,this.sound.height/2,10,ig.system.height-110,this.sound.width,this.sound.height/2),ig.system.context.restore(),ig.input.pressed("click")&&(this.pointer.pos.x>ig.system.width/2-this.play.width/2&&this.pointer.pos.x<ig.system.width/2-this.play.width/
2+this.play.width&&(this.pointer.pos.y>ig.system.height/2&&this.pointer.pos.y<ig.system.height/2+this.play.height)&&(this.pausedTweenComplete=!1,ig.game.getEntitiesByType(EntityDoor2)[0].tweenOpenWhenPaused(),this.tweenOpenWhenPaused()),this.pointer.pos.x>ig.system.width-this.home.width-10&&this.pointer.pos.y>ig.system.height-110&&(ig.game.paused&&(ig.game.paused=!ig.game.paused),ig.game.killedZombie=0,ig.game.life=3,ig.game.level=1,ig.game.bulletType=0,ig.ua.mobile?ig.game.director.jumpTo(LevelMenu_tablet):
ig.game.director.jumpTo(LevelMenu_desk)),this.pointer.pos.x<10+this.sound.width&&this.pointer.pos.y>ig.system.height-110&&(!1==ig.soundHandler.muted?ig.soundHandler.mute():ig.soundHandler.unmute())))
}
});
EntityDoor2=ig.Entity.extend({
zIndex:1900,size:{
x:320,y:640
},type:ig.Entity.TYPE.B,ignorePause:!0,animSheet:new ig.AnimationSheet("media/graphics/game/props/door.png",320,640),init:function(b,c,d){
this.parent(b,c,d);
this.mother.opened&&(this.pos.x=ig.system.width,this.tweenClose());
this.mother.closed&&
(this.pos.x=ig.system.width/2,1>=ig.game.level?this.tweenOpen():this.tweenOpenInGame());
this.addAnim("idle",1,[0])
},update:function(){
this.parent()
},tweenClose:function(){
this.tween({
pos:{
x:ig.system.width/2
}
},0.7,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Circular.EaseOut,delay:0
}).start()
},tweenOpen:function(){
this.tween({
pos:{
x:ig.system.width+150
}
},0.7,{
onComplete:function(){
this.kill()
}.bind(this),easing:ig.Tween.Easing.Circular.EaseIn,delay:0.5
}).start()
},tweenOpenInGame:function(){
this.tween({
pos:{
x:ig.system.width+
150
}
},0.7,{
onComplete:function(){
this.kill()
}.bind(this),easing:ig.Tween.Easing.Circular.EaseIn,delay:1
}).start()
},tweenOpenWhenPaused:function(){
this.tween({
pos:{
x:ig.system.width+150
}
},0.7,{
onComplete:function(){
this.kill()
}.bind(this),easing:ig.Tween.Easing.Circular.EaseIn,delay:0
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.btn-play").requires("impact.entity","game.entities.props.digging","game.entities.props.door").defines(function(){
EntityBtnPlay=ig.Entity.extend({
zIndex:700,size:{
x:147,y:103
},type:ig.Entity.TYPE.B,bodyY:0,play:new ig.Image("media/graphics/game/buttons/btn-play.png"),init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(ig.game.spawnEntity(EntityDoor,ig.system.width/2,ig.system.height-640,{
closed:!0
}),this.digging=ig.game.spawnEntity(EntityDigging,this.pos.x+this.size.x/
2-75-5,this.pos.y+this.size.y-25),this.timer=new ig.Timer)
},update:function(){
this.parent();
0==ig.game.getEntitiesByType(EntityPointer).length&&(this.pointer=ig.game.spawnEntity(EntityPointer,0,0));
this.timer&&1<this.timer.delta()&&(this.bodyY=ig.ua.mobile?this.bodyY<this.size.y-4?this.bodyY+4:this.size.y:this.bodyY<this.size.y-2?this.bodyY+2:this.size.y)
},clicked:function(){
!(0<ig.game.getEntitiesByType(EntityDoor).length)&&0<=this.bodyY&&0==ig.game.getEntitiesByType(EntityDoor).length&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click),
ig.game.spawnEntity(EntityDoor,-500,ig.system.height-640,{
opened:!0
}))
},released:function(){

},draw:function(){
this.parent();
ig.system.context.drawImage(this.play.data,0,this.bodyY,this.size.x,this.size.y,this.pos.x,this.pos.y,this.size.x,this.size.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.btn-sound").requires("impact.entity","game.entities.props.digging").defines(function(){
EntityBtnSound=ig.Entity.extend({
zIndex:700,size:{
x:103,y:103
},type:ig.Entity.TYPE.B,bodyY:0,btnAlpha:1,play:new ig.Image("media/graphics/game/buttons/btn-sound.png"),init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.digging=ig.game.spawnEntity(EntityDigging,this.pos.x+this.size.x/2-75-5,this.pos.y+this.size.y-25));
this.timer=new ig.Timer
},update:function(){
this.parent();

this.timer&&1<this.timer.delta()&&(this.bodyY=ig.ua.mobile?this.bodyY<this.size.y-4?this.bodyY+4:this.size.y:this.bodyY<this.size.y-2?this.bodyY+2:this.size.y);
this.btnAlpha=!1==ig.soundHandler.muted?1:0.5
},draw:function(){
this.parent();
var b=ig.system.context;
b.save();
b.globalAlpha=this.btnAlpha;
b.drawImage(this.play.data,0,this.bodyY,this.size.x,this.size.y,this.pos.x,this.pos.y,this.size.x,this.size.y);
b.restore();
ig.global.wm||(this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]);
ig.input.pressed("click")&&
this.pointer&&this.pointer.pos.x>this.pos.x&&this.pointer.pos.x<this.pos.x+this.size.x&&(this.pointer.pos.y>this.pos.y&&this.pointer.pos.y<this.pos.y+this.size.y)&&this.click()
},click:function(){
1==this.btnAlpha?ig.soundHandler.mute():0.5==this.btnAlpha&&ig.soundHandler.unmute()
},released:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.btn-info").requires("impact.entity","game.entities.props.digging").defines(function(){
EntityBtnInfo=ig.Entity.extend({
zIndex:700,size:{
x:103,y:103
},type:ig.Entity.TYPE.B,bodyY:0,info:new ig.Image("media/graphics/game/buttons/btn-info.png"),init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(ig.game.storage.isSet("Weapon0Amount :")?this.digging=ig.game.spawnEntity(EntityDigging,this.pos.x+this.size.x/2-75-5,this.pos.y+this.size.y-25):this.kill());
this.timer=new ig.Timer
},
update:function(){
this.parent();
this.timer&&1<this.timer.delta()&&(this.bodyY=this.bodyY<this.size.y-6?this.bodyY+2:this.size.y-6)
},draw:function(){
this.parent();
ig.system.context.drawImage(this.info.data,0,this.bodyY,this.size.x,this.size.y,this.pos.x,this.pos.y,this.size.x,this.size.y)
},clicked:function(){
0<ig.game.getEntitiesByType(EntityDoor).length||(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click),ig.game.spawnEntity(EntityDoor,-500,ig.system.height-640,{
opened:!0,upgradeWeapon:!0
}))
}
})
});

ig.baked=!0;

ig.module("game.entities.buttons.btn-more-games").requires("impact.entity").defines(function(){
EntityBtnMoreGames=ig.Entity.extend({
zIndex:700,size:{
x:156,y:96
},type:ig.Entity.TYPE.B,animation:!0,animSheet:new ig.AnimationSheet("media/graphics/game/buttons/more-games.png",156,96),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
"undefined"==typeof wm&&(_SETTINGS.MoreGames.Enabled?this.checkClickableLayer(d.div_layer_name?d.div_layer_name:"more-games",_SETTINGS.MoreGames.Link,_SETTINGS.MoreGames.NewWindow):
this.kill())
},update:function(){
this.parent()
},ready:function(){
this.spawnDiv()
},spawnDiv:function(){
this.canSpawnDiv||(this.canSpawnDiv=!0,_SETTINGS.MoreGames.Enabled?this.checkClickableLayer(this.divLayerName?this.divLayerName:"more-games",_SETTINGS.MoreGames.Link,!0):this.kill())
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==b)return!0;
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),
$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d){
var f=ig.$new("div");
f.id=b;
document.body.appendChild(f);
$("#"+f.id).css("float","left");
$("#"+f.id).css("position","absolute");
if(ig.ua.mobile){
var g=window.innerHeight/mobileHeight,p=window.innerWidth/mobileWidth;
$("#"+f.id).css("left",this.pos.x*p);
$("#"+f.id).css("top",this.pos.y*g)
}else g=document.getElementById("game").offsetLeft,
p=document.getElementById("game").offsetTop,$("#"+f.id).css("left",g+this.pos.x*multiplier),$("#"+f.id).css("top",p+this.pos.y*multiplier);
$("#"+f.id).css("width",156);
$("#"+f.id).css("height",96);
$("#"+f.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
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

ig.module("game.entities.props.title").requires("impact.entity").defines(function(){
EntityTitle=ig.Entity.extend({
zIndex:900,size:{
x:219,y:214
},sizeX:346,sizeY:133,bodyY:0,type:ig.Entity.TYPE.B,title:new ig.Image("media/graphics/game/props/title.png"),zombie:new ig.Image("media/graphics/game/props/title-zombie.png"),init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||this.tweenIN()
},update:function(){
this.parent()
},tweenIN:function(){
this.tween({
pos:{
y:200
}
},1.5,{
onComplete:function(){
this.tweenComplete=
!0
}.bind(this),easing:ig.Tween.Easing.Circular.EaseOut,delay:0
}).start()
},draw:function(){
this.parent();
this.title.draw(this.pos.x,this.pos.y);
var b=ig.system.context;
this.tweenComplete&&(this.complete||(this.bodyY<this.sizeY?this.bodyY+=2:this.step1=this.complete=!0),this.step1&&(this.bodyY<this.sizeY+20?(this.pos.y-=0.2,this.bodyY+=0.5):(this.step1=!1,this.step2=!0)),this.step2&&(this.bodyY>this.sizeY?(this.pos.y+=0.2,this.bodyY-=0.5):(this.step2=!1,this.step1=!0)),b.drawImage(this.zombie.data,
0,0,this.sizeX,this.sizeY,this.pos.x-55,this.pos.y+60,this.sizeX,this.bodyY))
}
})
});
ig.baked=!0;

ig.module("game.levels.menu_desk").requires("impact.image","game.entities.props.rabbit-head","game.entities.props.grass1","game.entities.props.grass2","game.entities.buttons.btn-play","game.entities.buttons.btn-sound","game.entities.buttons.btn-info","game.entities.buttons.btn-more-games","game.entities.props.title").defines(function(){
LevelMenu_desk={
entities:[{
type:"EntityRabbitHead",x:416,y:164
},{
type:"EntityGrass1",x:565,y:500
},{
type:"EntityGrass2",x:0,y:400
},{
type:"EntityBtnPlay",x:250,y:476
},
{
type:"EntityBtnSound",x:16,y:12
},{
type:"EntityBtnInfo",x:528,y:8
},{
type:"EntityBtnMoreGames",x:12,y:532
},{
type:"EntityTitle",x:211,y:-250
}],layer:[{
name:"menu_desktop",width:20,height:20,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/background/background-desk.png",repeat:!1,preRender:!0,distance:"1",tilesize:32,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20],[21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,
52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100],[101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140],[141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,
186,187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220],[221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260],[261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300],[301,302,303,304,305,306,307,308,
309,310,311,312,313,314,315,316,317,318,319,320],[321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340],[341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380],[381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400]]
}]
};
LevelMenu_deskResources=[new ig.Image("media/graphics/game/background/background-desk.png")]
});
ig.baked=!0;

ig.module("game.levels.menu_tablet").requires("impact.image","game.entities.props.rabbit-head","game.entities.buttons.btn-more-games","game.entities.buttons.btn-sound","game.entities.buttons.btn-info","game.entities.props.grass1","game.entities.props.grass2","game.entities.buttons.btn-play","game.entities.props.title").defines(function(){
LevelMenu_tablet={
entities:[{
type:"EntityRabbitHead",x:332,y:160
},{
type:"EntityBtnMoreGames",x:8,y:532
},{
type:"EntityBtnSound",x:8,y:12
},{
type:"EntityBtnInfo",x:368,
y:8
},{
type:"EntityGrass1",x:412,y:492
},{
type:"EntityGrass2",x:-12,y:288
},{
type:"EntityBtnPlay",x:172,y:456
},{
type:"EntityTitle",x:136,y:-232
}],layer:[{
name:"menu_tablet",width:15,height:20,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/background/background-tablet.png",repeat:!1,preRender:!0,distance:"1",tilesize:32,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],[16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45],[46,47,48,49,50,
51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75],[76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105],[106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135],[136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165],[166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,
184,185,186,187,188,189,190,191,192,193,194,195],[196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225],[226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255],[256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285],[286,287,288,289,290,291,292,293,294,295,296,297,298,299,300]]
}]
};
LevelMenu_tabletResources=
[new ig.Image("media/graphics/game/background/background-tablet.png")]
});
ig.baked=!0;

ig.module("game.entities.common.powerups").requires("impact.entity").defines(function(){
EntityPowerups=ig.Entity.extend({
size:{
x:69,y:69
},zIndex:200,gridSize:80,type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.A,bulletType:0,itemAlpha:1,ignorePause:!0,animSheet:new ig.AnimationSheet("media/graphics/game/props/bullets.png",69,69),init:function(b,c,d){
this.parent(b,c,d);
this.control=ig.game.getEntitiesByType(EntityGameControl)[0];
this.zIndex=this.zombies.zIndex+20;
this.timer=new ig.Timer;
this.tweenUP()
},
update:function(){
this.parent();
this.control.waveRest&&(this.zIndex=this.control.zIndex-1);
!0==this.mother.mother.tutorial?(this.addAnim("idle",1,[2]),this.addAnim("waiting",0.5,[2,3]),this.addAnim("disappear",1,[3]),this.bulletType=1):this.setType();
this.checkTimer()
},tweenUP:function(){
this.tween({
pos:{
y:this.pos.y-60
}
},0.3,{
onComplete:function(){
this.tweenDOWN()
}.bind(this),easing:ig.Tween.Easing.Circular.EaseOut,delay:0
}).start()
},tweenDOWN:function(){
this.tween({
pos:{
y:this.pos.y+80
}
},0.5,{
onComplete:function(){
this.tweenCompleted=
!0
}.bind(this),easing:ig.Tween.Easing.Circular.EaseIn,delay:0
}).start()
},checkTimer:function(){
!0!=this.mother.mother.tutorial&&this.currentAnim&&(this.timer&&4<this.timer.delta()&&this.currentAnim==this.anims.idle&&(this.currentAnim=this.anims.waiting),this.timer&&7<this.timer.delta()&&(this.currentAnim=this.anims.disappear,this.itemAlpha-=0.01),this.currentAnim.alpha=this.itemAlpha,0.01>=this.itemAlpha&&this.kill(),ig.game.paused&&this.timer?this.timer.pause():this.timer.unpause())
},setType:function(){
if(!this.currentAnim)switch(this.bulletType=
Math.floor(7*Math.random()),this.bulletType){
case 1:this.addAnim("idle",1,[2]);
this.addAnim("waiting",0.5,[2,3]);
this.addAnim("disappear",1,[3]);
break;
case 2:if(0>=ig.game.storage.get("Weapon2Amount :"))break;
this.addAnim("idle",1,[4]);
this.addAnim("waiting",0.5,[4,5]);
this.addAnim("disappear",1,[5]);
break;
case 3:if(0>=ig.game.storage.get("Weapon3Amount :"))break;
this.addAnim("idle",1,[6]);
this.addAnim("waiting",0.5,[6,7]);
this.addAnim("disappear",1,[7]);
break;
case 4:if(0>=ig.game.storage.get("Weapon4Amount :"))break;

this.addAnim("idle",1,[8]);
this.addAnim("waiting",0.5,[8,9]);
this.addAnim("disappear",1,[9]);
break;
case 5:if(0>=ig.game.storage.get("Weapon5Amount :"))break;
this.addAnim("idle",1,[10]);
this.addAnim("waiting",0.5,[10,11]);
this.addAnim("disappear",1,[11]);
break;
case 6:if(0>=ig.game.storage.get("Weapon6Amount :"))break;
this.addAnim("idle",1,[12]);
this.addAnim("waiting",0.5,[12,13]);
this.addAnim("disappear",1,[13]);
break;
case 0:switch(Math.floor(2*Math.random())){
case 1:this.addAnim("idle",1,[14]),this.addAnim("waiting",
0.5,[14,15]),this.addAnim("disappear",1,[15])
}
}
},check:function(b){
b instanceof EntityPowerups&&this.zIndex==b.zIndex&&this.id>b.id&&(this.zIndex-=5);
if(this.tweenCompleted&&(b instanceof EntityBullets||b instanceof EntityTennis))ig.soundHandler.playSound(ig.soundHandler.SOUNDID.reload),!0==this.mother.mother.tutorial&&(this.mother.mother.tutorialBar.startFont=0,this.mother.mother.tutorialStage+=1),0==this.bulletType?ig.game.life+=1:(this.mother.actualAmount[this.bulletType]=this.mother.initAmount[this.bulletType],
this.mother.bulletType=this.bulletType),this.mother.bullet&&(this.mother.bullet.kill(),this.mother.bullet=null),this.kill()
},draw:function(){
var b=ig.system.context;
this.currentAnim!=this.anims.disappear&&(b.save(),b.fillStyle="rgba(255,255,255,1.0)",b.fillRect(this.pos.x+5,this.pos.y,this.size.x-10,this.size.y),b.restore(),this.parent())
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.pink").requires("impact.entity","game.entities.props.digging","game.entities.common.powerups").defines(function(){
EntityPink=ig.Entity.extend({
zIndex:20,size:{
x:70,y:90
},bodysize:{
x:176,y:167
},type:ig.Entity.TYPE.B,spreadSheet:0,digOutDistance:0,duration:0.3,strength:10,zombiesAlpha:1,animationSpeed:0.1,slowTimeTimer:0,collides:ig.Entity.COLLIDES.PASSIVE,checkAgainst:ig.Entity.TYPE.B,movingSpeed:5,pushDistance:0,life:6,pink:new ig.Image("media/graphics/game/characters/pink_walk.png"),
purple:new ig.Image("media/graphics/game/characters/purple_walk.png"),init:function(b,c,d){
10>ig.game.level?this.isPink=!0:this.isPurple=!0;
this.parent(b,c,d);
19<ig.game.level&&29>ig.game.level?(this.animationSpeed=0.09,this.movingSpeed+=1):29<ig.game.level&&39>ig.game.level?(this.animationSpeed=0.07,this.movingSpeed+=2):39<ig.game.level&&(this.animationSpeed=0.05,this.movingSpeed+=3);
this.digOutDistance=this.regenerate?this.bodysize.y:-this.bodysize.y;
!ig.global.wm&&!this.regenerate&&(this.digging=
ig.game.spawnEntity(EntityDigging,this.pos.x+this.bodysize.x/2-130,this.pos.y+this.bodysize.y-80,{
mother:this
}));
this.timer=new ig.Timer
},ready:function(){
this.parent()
},update:function(){
this.parent();
this.shock();
this.slowDownFunction();
this.pushedBack&&(5>this.pushDistance?this.pushDistance+=1:(this.pushedBack=!1,this.pushDistance=0),this.pos.y-=this.pushDistance);
this.mother&&!0==this.mother.tutorial&&8!=this.mother.tutorialStage&&14!=this.mother.tutorialStage&&15!=this.mother.tutorialStage?(this.movingSpeed=
0,this.animationSpeed=200):this.mother&&!0==this.mother.tutorial&&14==this.mother.tutorialStage||this.mother&&8==this.mother.tutorialStage?this.movingSpeed=0:this.slowDown?(this.animationSpeed=0.2,this.movingSpeed=2):19<ig.game.level&&29>ig.game.level?(this.animationSpeed=0.09,this.movingSpeed=6):29<ig.game.level&&39>ig.game.level?(this.animationSpeed=0.07,this.movingSpeed=7):39<ig.game.level?(this.animationSpeed=0.05,this.movingSpeed=8):(this.animationSpeed=0.1,this.movingSpeed=5);
this.zIndex=this.pos.y+
this.bodysize.y;
ig.game.sortEntitiesDeferred();
this.timer&&this.timer.delta()>this.animationSpeed&&this.digOut&&(this.spreadSheet+=1,this.timer.reset(),5<this.spreadSheet&&8>this.spreadSheet&&(this.pos.y<ig.system.height-200?(this.pos.y+=this.movingSpeed,this.pos.x+=3):(this.isPink?ig.game.spawnEntity(EntityPinkDeath,this.pos.x-this.bodysize.x/2,this.pos.y-50,{
mother:this
}):ig.game.spawnEntity(EntityPurpleDeath,this.pos.x-this.bodysize.x/2,this.pos.y-50,{
mother:this,isPurple:!0
}),this.mother&&this.mother.stage!=
this.mother.stages.LOSE&&(ig.game.spawnEntity(EntityShock,0,0),ig.game.life-=1,ig.game.crashPlay=!1,ig.game.crashSound(),ig.game.hittedSound()),this.kill())),13<this.spreadSheet&&16>this.spreadSheet&&(this.pos.y<ig.system.height-200?(this.pos.y+=this.movingSpeed,this.pos.x-=3):(this.isPink?ig.game.spawnEntity(EntityPinkDeath,this.pos.x-this.bodysize.x/2,this.pos.y-50,{
mother:this
}):ig.game.spawnEntity(EntityPurpleDeath,this.pos.x-this.bodysize.x/2,this.pos.y-50,{
mother:this,isPurple:!0
}),this.mother&&
this.mother.stage!=this.mother.stages.LOSE&&(ig.game.spawnEntity(EntityShock,0,0),ig.game.life-=1,ig.game.crashPlay=!1,ig.game.crashSound(),ig.game.hittedSound()),this.kill())),16<this.spreadSheet&&(this.spreadSheet=0));
this.timer&&0<this.timer.delta()&&!this.digOut&&(ig.ua.mobile?this.digOutDistance<this.bodysize.y-4?this.digOutDistance+=4:(this.mother&&!0==this.mother.tutorial&&5==this.mother.tutorialStage&&(this.mother.tutorialBar.startFont=0,this.mother.tutorialStage+=1),this.digOutDistance=this.bodysize.y,
this.digOut=!0):this.digOutDistance<this.bodysize.y-2?this.digOutDistance+=2:(this.mother&&!0==this.mother.tutorial&&5==this.mother.tutorialStage&&(this.mother.tutorialBar.startFont=0,this.mother.tutorialStage+=1),this.digOutDistance=this.bodysize.y,this.digOut=!0));
this.pos.y>ig.system.height&&this.kill();
if(0>=this.life){
if(this.mother&&!0==this.mother.tutorial)this.mother.tutorialBar.startFont=0,this.mother.tutorialStage+=1,ig.game.spawnEntity(EntityPinkDeath,this.pos.x-this.bodysize.x/2,this.pos.y-
50,{
mother:this
}),this.spawnpowerups||(this.spawnpowerups=Math.floor(10*Math.random()),ig.game.spawnEntity(EntityPowerups,this.pos.x-this.bodysize.x/2-34.5,this.pos.y+80,{
zombies:this,mother:ig.game.getEntitiesByType(EntityRabbit)[0]
}));
else if(ig.game.killedZombie+=1,this.mother&&(this.mother.killedZombie+=1),this.isPink?ig.game.spawnEntity(EntityPinkDeath,this.pos.x-this.bodysize.x/2,this.pos.y-50,{
mother:this
}):ig.game.spawnEntity(EntityPurpleDeath,this.pos.x-this.bodysize.x/2,this.pos.y-50,{
mother:this,
isPurple:!0
}),!this.spawnpowerups)switch(this.spawnpowerups=Math.floor(10*Math.random()),this.spawnpowerups){
case 7:case 8:case 9:ig.game.spawnEntity(EntityPowerups,this.pos.x+this.bodysize.x/2-80,this.pos.y+50,{
zombies:this,mother:ig.game.getEntitiesByType(EntityRabbit)[0]
})
}ig.game.crashPlay=!1;
ig.game.crashSound();
this.kill()
}this.hitted&&(this.mother&&!0==this.mother.tutorial&&14==this.mother.tutorialStage&&(this.mother.tutorialBar.startFont=0,this.mother.tutorialStage+=1),(this.stopShake=!1)||
this.initShock(),this.isPink?ig.game.spawnEntity(EntityPinkHit,this.pos.x-this.bodysize.x/2,this.pos.y-20,{
mother:this
}):ig.game.spawnEntity(EntityPurpleHit,this.pos.x-this.bodysize.x/2,this.pos.y-20,{
mother:this,isPurple:!0
}),this.hitted=!1)
},slowDownFunction:function(){
this.slowDown&&(this.animationSpeed=0.2,this.movingSpeed=2,this.increase?0.95>this.zombiesAlpha?this.zombiesAlpha+=0.01:(this.slowTimeTimer+=1,this.increase=!1):0.85<this.zombiesAlpha?this.zombiesAlpha-=0.01:(this.slowTimeTimer+=
1,this.increase=!0),50<this.slowTimeTimer&&(this.animationSpeed=0.1,this.movingSpeed=5,this.zombiesAlpha=1,this.slowTimeTimer=0,this.slowDown=!1))
},draw:function(){
this.parent();
if(0<this.digOutDistance+this.bodysize.y*this.spreadSheet){
var b=ig.system.context;
b.save();
b.globalAlpha=this.zombiesAlpha;
this.isPink?b.drawImage(this.pink.data,0,this.digOutDistance+this.bodysize.y*this.spreadSheet,this.pink.width,167,this.pos.x-this.bodysize.x/2+20,this.pos.y-50,this.pink.width,167):b.drawImage(this.purple.data,
0,this.digOutDistance+this.bodysize.y*this.spreadSheet,this.purple.width,167,this.pos.x-this.bodysize.x/2+20,this.pos.y-50,this.pink.width,167);
b.restore()
}
},initShock:function(){
this.shockTimer=new ig.Timer;
this.shockTimer.set(this.duration)
},resetShock:function(){
this.stopShake=!0
},shock:function(){
if(this.shockTimer&&-0.2>this.shockTimer.delta()){
var b=this.shockTimer.delta(),c=this.strength*Math.pow(-b/this.duration,2);
0.5<c&&(this.pos.x+=Math.random().map(0,1,-c,c),this.pos.y-=0.5)
}-0.4<b&&(this.resetShock(),
this.pos.x=this.pos.x,this.pos.y=this.pos.y)
},check:function(b){
if((b instanceof EntityPink||b instanceof EntityGreen||b instanceof EntityBoss)&&this.zIndex==b.zIndex&&this.id>b.id)this.zIndex-=5
}
});
EntityPinkHit=ig.Entity.extend({
zIndex:20,size:{
x:201,y:135
},animSheet:new ig.AnimationSheet("media/graphics/game/characters/pink_hit.png",201,135),purple:new ig.AnimationSheet("media/graphics/game/characters/purple_hit.png",201,135),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("hit",0.05,[0,1,
2,3,4,5,6,7]);
this.currentAnim=this.anims.hit.rewind();
this.zIndex=this.mother.zIndex+10
},update:function(){
this.parent();
this.currentAnim.loopCount&&this.kill()
}
});
EntityPurpleHit=ig.Entity.extend({
zIndex:20,size:{
x:201,y:135
},animSheet:new ig.AnimationSheet("media/graphics/game/characters/purple_hit.png",201,135),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("hit",0.05,[0,1,2,3,4,5,6,7]);
this.currentAnim=this.anims.hit.rewind();
this.zIndex=this.mother.zIndex+10
},update:function(){
this.parent();

this.currentAnim.loopCount&&this.kill()
}
});
EntityPinkDeath=ig.Entity.extend({
zIndex:20,size:{
x:219,y:208
},animSheet:new ig.AnimationSheet("media/graphics/game/characters/pink_death.png",219,208),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("hit",0.05,[3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24]);
this.addAnim("idle",0.1,[24]);
this.currentAnim=this.anims.hit.rewind();
this.zIndex=this.mother.zIndex
},update:function(){
this.parent();
this.currentAnim.loopCount&&(this.currentAnim=
this.anims.idle);
this.currentAnim==this.anims.idle&&(0.05<this.currentAnim.alpha?this.currentAnim.alpha-=0.05:this.kill())
}
});
EntityPurpleDeath=ig.Entity.extend({
zIndex:20,size:{
x:219,y:208
},animSheet:new ig.AnimationSheet("media/graphics/game/characters/purple_death.png",219,208),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("hit",0.05,[3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24]);
this.addAnim("idle",0.1,[24]);
this.addAnim("recover",0.05,[24,23,22,21,20,19,18,17,16,15,14,13,
12,11,10,9,8,7,6,5,4,3]);
this.currentAnim=this.anims.hit.rewind();
this.zIndex=this.mother.zIndex
},update:function(){
this.parent();
this.currentAnim==this.anims.hit&&this.currentAnim.loopCount&&(this.currentAnim=this.anims.idle);
this.currentAnim==this.anims.recover&&this.currentAnim.loopCount&&(this.kill(),ig.game.spawnEntity(EntityPink,this.pos.x+88,this.pos.y+50,{
regenerate:!0,life:6,mother:ig.game.getEntitiesByType(EntityGameControl)[0]
}));
this.currentAnim==this.anims.idle&&(this.mother.regenerate?
0.05<this.currentAnim.alpha?this.currentAnim.alpha-=0.05:this.kill():this.currentAnim=this.anims.recover.rewind())
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.green").requires("impact.entity","game.entities.props.digging").defines(function(){
EntityGreen=ig.Entity.extend({
zIndex:20,size:{
x:70,y:90
},bodysize:{
x:184,y:167
},type:ig.Entity.TYPE.B,spreadSheet:0,digOutDistance:0,duration:0.3,strength:10,zombiesAlpha:1,animationSpeed:0.05,slowTimeTimer:0,collides:ig.Entity.COLLIDES.PASSIVE,checkAgainst:ig.Entity.TYPE.B,movingSpeed:8,life:4,green:new ig.Image("media/graphics/game/characters/green_walk.png"),init:function(b,c,
d){
this.parent(b,c,d);
this.digOutDistance=-this.bodysize.y;
ig.global.wm||(this.digging=ig.game.spawnEntity(EntityDigging,this.pos.x+this.bodysize.x/2-130,this.pos.y+this.bodysize.y-75,{
mother:this
}));
this.timer=new ig.Timer
},update:function(){
this.parent();
this.shock();
this.slowDownFunction();
this.zIndex=this.pos.y+this.bodysize.y;
ig.game.sortEntitiesDeferred();
this.timer&&this.timer.delta()>this.animationSpeed&&this.digOut&&(this.spreadSheet+=1,this.timer.reset(),5<this.spreadSheet&&8>this.spreadSheet&&
(this.pos.y<ig.system.height-200?(this.pos.y+=this.movingSpeed,this.pos.x+=3):(ig.game.spawnEntity(EntityGreenDeath,this.pos.x-this.bodysize.x/2,this.pos.y-50,{
mother:this
}),this.mother.stage!=this.mother.stages.LOSE&&ig.game.spawnEntity(EntityShock,0,0),this.mother&&this.mother.stage!=this.mother.stages.LOSE&&(ig.game.life-=1,ig.game.crashPlay=!1,ig.game.crashSound(),ig.game.hittedSound()),this.kill())),13<this.spreadSheet&&16>this.spreadSheet&&(this.pos.y<ig.system.height-200?(this.pos.y+=this.movingSpeed,
this.pos.x-=3):(ig.game.spawnEntity(EntityGreenDeath,this.pos.x-this.bodysize.x/2,this.pos.y-50,{
mother:this
}),this.mother.stage!=this.mother.stages.LOSE&&ig.game.spawnEntity(EntityShock,0,0),ig.game.life-=1,ig.game.crashPlay=!1,ig.game.crashSound(),this.kill())),16<this.spreadSheet&&(this.spreadSheet=0));
this.timer&&0<this.timer.delta()&&!this.digOut&&(ig.ua.mobile?this.digOutDistance<this.bodysize.y-4?this.digOutDistance+=4:(this.digOutDistance=this.bodysize.y,this.digOut=!0):this.digOutDistance<
this.bodysize.y-2?this.digOutDistance+=2:(this.digOutDistance=this.bodysize.y,this.digOut=!0));
this.pos.y>ig.system.height&&this.kill();
if(0>=this.life){
ig.game.spawnEntity(EntityGreenDeath,this.pos.x-this.bodysize.x/2,this.pos.y-50,{
mother:this
});
ig.game.killedZombie+=1;
this.mother.killedZombie+=1;
if(!this.spawnpowerups)switch(this.spawnpowerups=Math.floor(10*Math.random()),this.spawnpowerups){
case 7:case 8:case 9:ig.game.spawnEntity(EntityPowerups,this.pos.x+this.bodysize.x/2-80,this.pos.y+50,{
zombies:this,
mother:ig.game.getEntitiesByType(EntityRabbit)[0]
})
}ig.game.crashPlay=!1;
ig.game.crashSound();
this.kill()
}this.hitted&&((this.stopShake=!1)||this.initShock(),ig.game.spawnEntity(EntityGreenHit,this.pos.x-this.bodysize.x/2,this.pos.y-20,{
mother:this
}),this.hitted=!1)
},slowDownFunction:function(){
this.slowDown&&(this.animationSpeed=0.2,this.movingSpeed=2,this.increase?0.95>this.zombiesAlpha?this.zombiesAlpha+=0.01:(this.slowTimeTimer+=1,this.increase=!1):0.85<this.zombiesAlpha?this.zombiesAlpha-=0.01:
(this.slowTimeTimer+=1,this.increase=!0),50<this.slowTimeTimer&&(this.animationSpeed=0.05,this.movingSpeed=5,this.zombiesAlpha=1,this.slowTimeTimer=0,this.slowDown=!1))
},draw:function(){
this.parent();
var b=ig.system.context;
b.save();
b.globalAlpha=this.zombiesAlpha;
0<this.digOutDistance+this.bodysize.y*this.spreadSheet&&(b.drawImage(this.green.data,0,this.digOutDistance+this.bodysize.y*this.spreadSheet,184,167,this.pos.x-this.bodysize.x/2+25,this.pos.y-50,184,167),b.restore())
},initShock:function(){
this.shockTimer=
new ig.Timer;
this.shockTimer.set(this.duration)
},resetShock:function(){
this.stopShake=!0
},shock:function(){
if(this.shockTimer&&-0.2>this.shockTimer.delta()){
var b=this.shockTimer.delta(),c=this.strength*Math.pow(-b/this.duration,2);
0.5<c&&(this.pos.x+=Math.random().map(0,1,-c,c),this.pos.y-=0.5)
}-0.4<b&&(this.resetShock(),this.pos.x=this.pos.x,this.pos.y=this.pos.y)
},check:function(b){
if((b instanceof EntityPink||b instanceof EntityGreen||b instanceof EntityBoss)&&this.zIndex==b.zIndex&&this.id>b.id)this.zIndex-=
5
}
});
EntityGreenHit=ig.Entity.extend({
zIndex:20,size:{
x:201,y:135
},animSheet:new ig.AnimationSheet("media/graphics/game/characters/green_hit.png",201,135),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("hit",0.05,[0,1,2,3,4,5,6,7]);
this.currentAnim=this.anims.hit.rewind();
this.zIndex=this.mother.zIndex+10
},update:function(){
this.parent();
this.currentAnim.loopCount&&this.kill()
}
});
EntityGreenDeath=ig.Entity.extend({
zIndex:20,size:{
x:225,y:208
},animSheet:new ig.AnimationSheet("media/graphics/game/characters/green_death.png",
225,208),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("hit",0.05,[3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24]);
this.addAnim("idle",0.1,[24]);
this.currentAnim=this.anims.hit.rewind();
this.zIndex=this.mother.zIndex
},update:function(){
this.parent();
this.currentAnim.loopCount&&(this.currentAnim=this.anims.idle);
this.currentAnim==this.anims.idle&&(0.05<this.currentAnim.alpha?this.currentAnim.alpha-=0.05:this.kill())
}
})
});
ig.baked=!0;

ig.module("game.entities.props.fireworks").requires("impact.entity").defines(function(){
EntityFireworks=ig.Entity.extend({
type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,zIndex:0,size:{
x:50,y:50
},offset:{
x:10,y:10
},animSheet:new ig.AnimationSheet("media/graphics/game/props/explode.png",64,64),init:function(b,c,d){
this.parent(b,c,d);
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.explore);
this.addAnim("idle",0.04,[12,13,14,15,8,9,10,11,4,5,6,7,0,0,1,1,2,2,3,3]);
this.currentAnim.angle=5*Math.random();

this.setScale(6,6);
this.zIndex=this.mother.zIndex
},update:function(){
this.parent();
this.currentAnim.loopCount&&this.kill()
},check:function(b){
if(b instanceof EntityPink||b instanceof EntityGreen){
if(10<this.currentAnim.frame||!b.digOut)return;
b.life-=this.mother.mother.bulletDamageTaken[this.mother.bulletNumber];
b.hitted=!0
}b instanceof EntityBoss&&!(10<this.currentAnim.frame)&&!this.hitted&&(b.life-=20,this.hitted=b.hitted=!0)
}
})
});
ig.baked=!0;

ig.module("game.entities.props.carrot-explore").requires("impact.entity").defines(function(){
EntityCarrotExplore=ig.Entity.extend({
zIndex:0,size:{
x:215,y:72
},offset:{
x:65,y:70
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/props/carrot_explore.png",215,72),init:function(b,c,d){
this.parent(b,c,d);
this.zIndex=this.mother.zIndex;
this.addAnim("idle",0.05,[0,1,2,3,4])
},update:function(){
this.parent();
this.currentAnim.loopCount&&this.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.props.banana-explore").requires("impact.entity").defines(function(){
EntityBananaExplore=ig.Entity.extend({
zIndex:0,size:{
x:185,y:83
},offset:{
x:70,y:70
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/props/banana_explore.png",185,83),init:function(b,c,d){
this.parent(b,c,d);
this.zIndex=this.mother.zIndex;
this.addAnim("idle",0.05,[0,1,2,3,4])
},update:function(){
this.parent();
this.currentAnim.loopCount&&this.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.props.tennis-explore").requires("impact.entity").defines(function(){
EntityTennisExplore=ig.Entity.extend({
zIndex:0,size:{
x:168,y:74
},offset:{
x:65,y:70
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/props/tennis_explore.png",168,74),init:function(b,c,d){
this.parent(b,c,d);
this.zIndex=this.mother.zIndex;
this.addAnim("idle",0.05,[0,1,2,3,4])
},update:function(){
this.parent();
this.currentAnim.loopCount&&this.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.props.baseball-explore").requires("impact.entity").defines(function(){
EntityBaseballExplore=ig.Entity.extend({
zIndex:0,size:{
x:185,y:86
},offset:{
x:70,y:70
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/props/baseball_explore.png",185,86),init:function(b,c,d){
this.parent(b,c,d);
this.zIndex=this.mother.zIndex;
this.addAnim("idle",0.05,[0,1,2,3,4])
},update:function(){
this.parent();
this.currentAnim.loopCount&&this.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.bullets").requires("impact.entity","game.entities.props.fireworks","game.entities.props.carrot-explore","game.entities.props.banana-explore","game.entities.props.tennis-explore","game.entities.props.baseball-explore").defines(function(){
EntityBullets=ig.Entity.extend({
zIndex:10,size:{
x:15,y:15
},type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,gunPoint:30,bulletSizeX:41,bulletSizeY:86,bounciness:5,maxVel:{
x:1E3,y:1E3
},x1:0,x2:54,x3:567,x4:640,y1:0,y2:96,y3:186,
y4:274,y5:361,y6:447,y7:535,y8:640,bulletType:[{
animSheet:new ig.AnimationSheet("media/graphics/game/props/carrot.png",41,86),neededAmmo:1
},{
animSheet:new ig.AnimationSheet("media/graphics/game/props/banana.png",41,86),neededAmmo:1
},{
animSheet:new ig.AnimationSheet("media/graphics/game/props/tennis-ball.png",41,86),neededAmmo:1
},{
animSheet:new ig.AnimationSheet("media/graphics/game/props/dart.png",41,86),neededAmmo:1
},{
animSheet:new ig.AnimationSheet("media/graphics/game/props/plunger.png",41,86),
neededAmmo:20
},{
animSheet:new ig.AnimationSheet("media/graphics/game/props/baseball.png",41,86),neededAmmo:10
},{
animSheet:new ig.AnimationSheet("media/graphics/game/props/rocket.png",41,86),neededAmmo:100
}],init:function(b,c,d){
this.parent(b,c,d);
this.animSheet=this.bulletType[this.mother.bulletType].animSheet;
this.neededAmmo=this.bulletType[this.mother.bulletType].neededAmmo;
this.addAnim("empty",0,[0]);
this.addAnim("idle",1,[0]);
this.offset.x=this.bulletSizeX/2-this.size.x/2;
this.offset.y=this.bulletSizeY/
2-this.size.y/2;
this.zIndex=this.mother.zIndex-10;
ig.game.sortEntitiesDeferred()
},update:function(){
this.parent();
ig.game.paused?this.shooting&&this.shooting.pause():this.shooting&&!0==this.shooting.paused&&this.shooting.resume();
0>this.pos.y&&this.kill();
if(this.pos.y<ig.system.height-200||this.pos.x<ig.system.width/2-94||this.pos.x>ig.system.width/2+79)this.currentAnim=this.anims.idle,this.currentAnim.angle=1==this.bulletNumber?this.currentAnim.angle+0.2:this.setShotPoint
},shoot:function(b,c,d){
this.mother.bullet=
null;
this.vel.x=1E3*Math.cos(d);
this.vel.y=1E3*Math.sin(d)
},shootRocket:function(){
this.mother.bullet=null;
this.shooting=this.tween({
pos:{
x:this.X,y:this.Y
}
},(800-this.mother.pointer.pos.y)/10/this.mother.bulletSpeed,{
onComplete:function(){
ig.game.spawnEntity(EntityFireworks,this.pos.x-30,this.pos.y-30,{
mother:this
});
this.kill()
}.bind(this),easing:ig.Tween.Easing.Linear.EaseNone,delay:0
});
this.shooting.start()
},check:function(b){
if(b instanceof EntityPink||b instanceof EntityGreen){
if(!b.digOut)return;

this.fired&&(6==this.bulletNumber?ig.game.spawnEntity(EntityFireworks,this.pos.x-30,this.pos.y-30,{
mother:this
}):(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.hitted),b.life-=this.mother.bulletDamageTaken[this.bulletNumber],b.hitted=!0),0==this.bulletNumber&&ig.game.spawnEntity(EntityCarrotExplore,this.pos.x,this.pos.y,{
mother:this
}),1==this.bulletNumber&&ig.game.spawnEntity(EntityBananaExplore,this.pos.x,this.pos.y,{
mother:this
}),2==this.bulletNumber&&ig.game.spawnEntity(EntityTennisExplore,
this.pos.x,this.pos.y,{
mother:this
}),5==this.bulletNumber&&ig.game.spawnEntity(EntityBaseballExplore,this.pos.x,this.pos.y,{
mother:this
}),1==this.bulletNumber&&(b.slowDown=!0),2==this.bulletNumber&&(b.pushedBack=!0),4!=this.bulletNumber&&this.kill())
}b instanceof EntityBoss&&b.digOut&&this.fired&&(0==this.bulletNumber&&ig.game.spawnEntity(EntityCarrotExplore,this.pos.x,this.pos.y,{
mother:this
}),1==this.bulletNumber&&ig.game.spawnEntity(EntityBananaExplore,this.pos.x,this.pos.y,{
mother:this
}),2==this.bulletNumber&&
ig.game.spawnEntity(EntityTennisExplore,this.pos.x,this.pos.y,{
mother:this
}),5==this.bulletNumber&&ig.game.spawnEntity(EntityBaseballExplore,this.pos.x,this.pos.y,{
mother:this
}),6==this.bulletNumber&&ig.game.spawnEntity(EntityFireworks,this.pos.x-30,this.pos.y-30,{
mother:this
}),5==this.bulletNumber&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.hitted),b.life-=this.mother.bulletDamageTaken[this.bulletNumber]+3,b.hitted=!0),4==this.bulletNumber?(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.hitted),
b.life-=this.mother.bulletDamageTaken[this.bulletNumber]-4):(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.hitted),b.life-=this.mother.bulletDamageTaken[this.bulletNumber]),b.hitted=!0,this.kill())
},draw:function(){
this.parent();
var b=ig.system.context;
this.mother.pointer.pos.y<ig.system.height-100&&(this.setTargetX=this.mother.pointer.pos.x+20-ig.system.width/2-12.5,this.setTargetY=this.mother.pointer.pos.y+10-(ig.system.height-80));
var c=Math.atan2(this.setTargetY,this.setTargetX);
b.save();

this.fired||(this.setShotPoint=c+Math.PI/2);
this.animSheet&&1==this.bulletNumber?this.currentAnim.angle+=0.2:this.animSheet&&(this.currentAnim.angle=this.setShotPoint);
var b=this.mother.pointer.pos.x,d=this.mother.pointer.pos.y;
this.filling=this.bulletNumber==this.mother.bulletType&&this.mother.actualAmount[this.bulletNumber]<this.neededAmmo?!0:!1;
ig.input.state("click")&&!this.mother.mother.waveRest&&!this.fired&&this.mother.pointer.pos.y<ig.system.height-100&&!this.mother.mother.lose&&0>=ig.game.getEntitiesByType(EntityDoor).length&&
!(this.mother.pointer.pos.y>ig.system.height-140&&this.mother.pointer.pos.x>this.mother.pos.x-40&&this.mother.pointer.pos.x<this.mother.pos.x+this.mother.size.x+40)&&!(!0==this.mother.mother.tutorial&&8!=this.mother.mother.tutorialStage&&11!=this.mother.mother.tutorialStage&&14!=this.mother.mother.tutorialStage)&&(this.mother.shootingTime&&this.mother.shootingTime.delta()>this.mother.bulletShootingTime[this.bulletNumber]/10&&0<this.mother.actualAmount[this.bulletNumber])&&(this.X=this.mother.pointer.pos.x,
this.Y=this.mother.pointer.pos.y,ig.soundHandler.playSound(ig.soundHandler.SOUNDID.gun),4!=this.mother.bulletType&&6!=this.mother.bulletType&&5!=this.mother.bulletType?(this.mother.recoil=5,this.shoot(b,d,c),0!=this.bulletNumber&&(this.mother.actualAmount[this.mother.bulletType]-=1),this.fired=this.mother.SHOOT=!0):4==this.mother.bulletType?(this.shoot(b,d,c),this.mother.recoil=5,this.mother.SHOOT=!0,this.mother.actualAmount[this.bulletNumber]-=10,this.fired=!0):5==this.bulletNumber?(this.shoot(b,
d,c),this.mother.recoil=5,this.mother.SHOOT=!0,this.mother.actualAmount[this.bulletNumber]-=5,this.fired=!0):6==this.bulletNumber&&(this.shootRocket(),this.mother.recoil=10,this.mother.SHOOT=!0,this.mother.actualAmount[this.bulletNumber]-=50,this.fired=!0),this.mother.shootingTime.reset())
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.tennis").requires("impact.entity","game.entities.props.fireworks","game.entities.props.carrot-explore","game.entities.props.banana-explore","game.entities.props.tennis-explore","game.entities.props.baseball-explore","game.entities.props.tennis-explore").defines(function(){
EntityTennis=ig.Entity.extend({
zIndex:10,size:{
x:15,y:15
},type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,collides:ig.Entity.COLLIDES.ACTIVE,gunPoint:30,bulletSizeX:41,bulletSizeY:86,life:4,
bounciness:5,maxVel:{
x:1200,y:1200
},x1:0,x2:54,x3:567,x4:640,y1:0,y2:96,y3:186,y4:274,y5:361,y6:447,y7:535,y8:640,animSheet:new ig.AnimationSheet("media/graphics/game/props/tennis-ball.png",41,86),neededAmmo:1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("empty",0,[0]);
this.addAnim("idle",1,[0]);
this.offset.x=this.bulletSizeX/2-this.size.x/2;
this.offset.y=this.bulletSizeY/2-this.size.y/2;
this.zIndex=this.mother.zIndex-10;
ig.game.sortEntitiesDeferred()
},update:function(){
this.parent();
(0>this.pos.y||
0>this.pos.x||this.pos.x>ig.system.width||this.pos.y>ig.game.height)&&this.kill();
if(this.pos.y<ig.system.height-200||this.pos.x<ig.system.width/2-94||this.pos.x>ig.system.width/2+79)this.spawnNew||(this.mother.bullet=null,this.spawnNew=!0),this.currentAnim=this.anims.idle,this.currentAnim.angle=1==this.bulletNumber?this.currentAnim.angle+0.2:this.setShotPoint;
0>=this.life&&(this.kill(),ig.game.spawnEntity(EntityTennisExplore,this.pos.x,this.pos.y,{
mother:this
}))
},shoot:function(b,c,d){
this.vel.x=
1200*Math.cos(d);
this.vel.y=1200*Math.sin(d)
},collideWith:function(b){
this.parent();
if(b instanceof EntityPink||b instanceof EntityGreen)ig.soundHandler.playSound(ig.soundHandler.SOUNDID.bounce),b.life-=this.mother.bulletDamageTaken[this.bulletNumber],b.hitted=!0,b.vel.y=0,b.vel.x=0,this.life-=1;
b instanceof EntityBoss&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.bounce),b.life-=this.mother.bulletDamageTaken[this.bulletNumber],b.hitted=!0,b.vel.y=0,b.vel.x=0,this.life-=1)
},draw:function(){
this.parent();

var b=ig.system.context;
this.mother.pointer.pos.y<ig.system.height-100&&(this.setTargetX=this.mother.pointer.pos.x+20-ig.system.width/2-12.5,this.setTargetY=this.mother.pointer.pos.y+10-(ig.system.height-80));
var c=Math.atan2(this.setTargetY,this.setTargetX);
b.save();
this.fired||(this.setShotPoint=c+Math.PI/2);
this.animSheet&&1==this.bulletNumber?this.currentAnim.angle+=0.2:this.animSheet&&(this.currentAnim.angle=this.setShotPoint);
var b=this.mother.pointer.pos.x,d=this.mother.pointer.pos.y;
this.filling=
this.bulletNumber==this.mother.bulletType&&this.mother.actualAmount[this.bulletNumber]<this.neededAmmo?!0:!1;
ig.input.state("click")&&!this.mother.mother.waveRest&&!this.fired&&this.mother.pointer.pos.y<ig.system.height-100&&!this.mother.mother.lose&&0>=ig.game.getEntitiesByType(EntityDoor).length&&!this.fired&&!(this.mother.pointer.pos.y>ig.system.height-140&&this.mother.pointer.pos.x>this.mother.pos.x-40&&this.mother.pointer.pos.x<this.mother.pos.x+this.mother.size.x+40)&&!(!0==this.mother.mother.tutorial&&
8!=this.mother.mother.tutorialStage&&11!=this.mother.mother.tutorialStage&&14!=this.mother.mother.tutorialStage)&&(this.mother.shootingTime&&this.mother.shootingTime.delta()>this.mother.bulletShootingTime[this.bulletNumber]/10&&0<this.mother.actualAmount[this.bulletNumber])&&(this.X=this.mother.pointer.pos.x,this.Y=this.mother.pointer.pos.y,ig.soundHandler.playSound(ig.soundHandler.SOUNDID.gun),this.mother.recoil=5,this.shoot(b,d,c),this.mother.actualAmount[this.mother.bulletType]-=1,this.fired=this.mother.SHOOT=
!0,this.mother.shootingTime.reset())
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.rabbit").requires("impact.entity","game.entities.characters.bullets","plugins.shock","game.entities.characters.tennis").defines(function(){
EntityRabbit=ig.Entity.extend({
size:{
x:113.5,y:150
},type:ig.Entity.TYPE.A,facingX:0,facingY:0,bodyY:150,bulletType:0,bulletSpeed:1E3,bulletDamage:1,bulletTime:10,bulletAmount:10,recoil:0,arraySpacePlus:0,pushDistance:[],effectDistance:0,gunEffect:0,rabbit:new ig.Image("media/graphics/game/characters/rabbit.png"),gun:new ig.Image("media/graphics/game/props/gun.png"),
defense:new ig.Image("media/graphics/game/props/defense.png"),carrot:new ig.Image("media/graphics/game/props/carrot.png"),banana:new ig.Image("media/graphics/game/props/banana.png"),baseball:new ig.Image("media/graphics/game/props/baseball.png"),dart:new ig.Image("media/graphics/game/props/dart.png"),plunger:new ig.Image("media/graphics/game/props/plunger.png"),rocket:new ig.Image("media/graphics/game/props/rocket.png"),tennisball:new ig.Image("media/graphics/game/props/tennis-ball.png"),weapons:new ig.Image("media/graphics/game/props/bullets.png"),
effect:new ig.Image("media/graphics/game/props/gun_effect.png"),levelBar:new ig.Image("media/graphics/game/props/level-bar.png"),heart:new ig.Image("media/graphics/game/props/heart.png"),init:function(b,c,d){
this.parent(b,c,d);
this.bulletType=ig.game.bulletType;
this.zIndex=this.pos.y+10*this.size.x;
0==ig.game.getEntitiesByType(EntityPointer).length&&(this.pointer=ig.game.spawnEntity(EntityPointer,0,0));
this.shootingTime=new ig.Timer;
this.bulletGenerateTime=new ig.Timer;
this.effectTimer=new ig.Timer;

this.initiateBulletAmount();
this.initButtonSize=this.weapons.width;
ig.game.storage.isSet("RabbitPoints :")||ig.game.storage.set("RabbitPoints :",500)
},update:function(){
this.parent();
this.setBulletSpeed();
this.setBulletDamage();
this.checkLife();
ig.input.pressed("click")&&this.pointer.update();
this.bullet||(this.bullet=2!=this.bulletType?ig.game.spawnEntity(EntityBullets,this.pos.x+this.size.x/2-8,this.pos.y+50,{
mother:this,bulletNumber:this.bulletType
}):ig.game.spawnEntity(EntityTennis,this.pos.x+
this.size.x/2-8,this.pos.y+50,{
mother:this,bulletNumber:this.bulletType
}));
this.bulletMovingSpeed();
this.checkBulletAmount()
},checkLife:function(){
0>=ig.game.life&&(ig.game.life=0,this.mother.stage=this.mother.stages.LOSE)
},checkBulletAmount:function(){
0>=this.actualAmount[this.bulletType]&&(this.bullet&&(this.bullet.kill(),this.bullet=null),this.actualAmount[this.bulletType]=this.initAmount[this.bulletType],this.bulletType=0)
},bulletMovingSpeed:function(){
this.bulletSpeed=6==this.bulletType?150:
1E3
},setBulletSpeed:function(){
this.bulletShootingTime=[];
this.bulletShootingTime[this.bulletType]=[];
ig.game.storage.isSet("RabbitWeapon0-speed :")?this.bulletShootingTime[0]=ig.game.storage.getInt("RabbitWeapon0-speed :"):(ig.game.storage.set("RabbitWeapon0-speed :",this.bulletTime),this.bulletShootingTime[0]=this.bulletTime);
ig.game.storage.isSet("RabbitWeapon1-speed :")?this.bulletShootingTime[1]=ig.game.storage.getInt("RabbitWeapon1-speed :"):(ig.game.storage.set("RabbitWeapon1-speed :",5),this.bulletShootingTime[1]=
this.bulletTime);
ig.game.storage.isSet("RabbitWeapon2-speed :")?this.bulletShootingTime[2]=ig.game.storage.getInt("RabbitWeapon2-speed :"):(ig.game.storage.set("RabbitWeapon2-speed :",8),this.bulletShootingTime[2]=this.bulletTime);
ig.game.storage.isSet("RabbitWeapon3-speed :")?this.bulletShootingTime[3]=ig.game.storage.getInt("RabbitWeapon3-speed :"):(ig.game.storage.set("RabbitWeapon3-speed :",2.5),this.bulletShootingTime[3]=this.bulletTime);
ig.game.storage.isSet("RabbitWeapon4-speed :")?this.bulletShootingTime[4]=
ig.game.storage.getInt("RabbitWeapon4-speed :"):(ig.game.storage.set("RabbitWeapon4-speed :",this.bulletTime-3),this.bulletShootingTime[4]=this.bulletTime);
ig.game.storage.isSet("RabbitWeapon5-speed :")?this.bulletShootingTime[5]=ig.game.storage.getInt("RabbitWeapon5-speed :"):(ig.game.storage.set("RabbitWeapon5-speed :",4),this.bulletShootingTime[5]=this.bulletTime);
ig.game.storage.isSet("RabbitWeapon6-speed :")?this.bulletShootingTime[6]=ig.game.storage.getInt("RabbitWeapon6-speed :"):(ig.game.storage.set("RabbitWeapon6-speed :",
this.bulletTime),this.bulletShootingTime[6]=this.bulletTime)
},setBulletDamage:function(){
this.bulletDamageTaken=[];
this.bulletDamageTaken[this.bulletType]=[];
ig.game.storage.isSet("RabbitWeapon0-damage :")?this.bulletDamageTaken[0]=ig.game.storage.getInt("RabbitWeapon0-damage :"):ig.game.storage.set("RabbitWeapon0-damage :",this.bulletDamage+1);
ig.game.storage.isSet("RabbitWeapon1-damage :")?this.bulletDamageTaken[1]=ig.game.storage.getInt("RabbitWeapon1-damage :"):ig.game.storage.set("RabbitWeapon1-damage :",
this.bulletDamage);
ig.game.storage.isSet("RabbitWeapon2-damage :")?this.bulletDamageTaken[2]=ig.game.storage.getInt("RabbitWeapon2-damage :"):ig.game.storage.set("RabbitWeapon2-damage :",this.bulletDamage);
ig.game.storage.isSet("RabbitWeapon3-damage :")?this.bulletDamageTaken[3]=ig.game.storage.getInt("RabbitWeapon3-damage :"):ig.game.storage.set("RabbitWeapon3-damage :",this.bulletDamage);
ig.game.storage.isSet("RabbitWeapon4-damage :")?this.bulletDamageTaken[4]=ig.game.storage.getInt("RabbitWeapon4-damage :"):
ig.game.storage.set("RabbitWeapon4-damage :",this.bulletDamage+3);
ig.game.storage.isSet("RabbitWeapon5-damage :")?this.bulletDamageTaken[5]=ig.game.storage.getInt("RabbitWeapon5-damage :"):ig.game.storage.set("RabbitWeapon5-damage :",10*this.bulletDamage);
ig.game.storage.isSet("RabbitWeapon6-damage :")?this.bulletDamageTaken[6]=ig.game.storage.getInt("RabbitWeapon6-damage :"):ig.game.storage.set("RabbitWeapon6-damage :",10*this.bulletDamage)
},draw:function(){
this.parent();
this.drawRabbit();
var b=
ig.system.context;
b.save();
b.globalAlpha=0.2;
b.fillStyle="rgba(255,255,255,1.0)";
b.fillRect(ig.system.width-this.weapons.width+5,ig.system.height-this.weapons.height/8-7,59,63);
b.drawImage(this.weapons.data,0,0+this.bulletType*this.weapons.height/8,this.weapons.width/2,this.weapons.height/8,ig.system.width-this.weapons.width,ig.system.height-this.weapons.height/8-10,this.weapons.width/2,this.weapons.height/8);
b.restore();
b.save();
b.fillStyle="rgba(255,255,255,1.0)";
b.fillRect(ig.system.width-this.weapons.width,
ig.system.height-this.weapons.height/8-5,67*(this.actualAmount[this.bulletType]/this.initAmount[this.bulletType]),60);
b.drawImage(this.weapons.data,0,0+this.bulletType*this.weapons.height/8,this.weapons.width/2*(this.actualAmount[this.bulletType]/this.initAmount[this.bulletType]),this.weapons.height/8,ig.system.width-this.weapons.width,ig.system.height-this.weapons.height/8-10,this.weapons.width/2*(this.actualAmount[this.bulletType]/this.initAmount[this.bulletType]),this.weapons.height/8);
b.restore()
},
drawRabbit:function(){
this.drawLevel();
this.drawLife();
ig.ua.mobile?this.defense.draw(ig.system.width/2-114,ig.system.width):this.defense.draw(ig.system.width/2-114,ig.system.width-130);
var b=ig.system.context;
this.pointer||(this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]);
this.pointer&&(this.pointer.pos.x<ig.system.width/3?this.facingY=this.facingX=0:this.pointer.pos.x>2*(ig.system.width/3)?(this.facingX=0,this.facingY=this.size.y):(this.facingX=this.size.x,this.facingY=0));
this.step1||
(this.bodyY>this.size.y-10?(this.pos.y+=0.2,this.bodyY-=0.2):this.step2=this.step1=!0);
this.step2&&(this.bodyY<this.size.y?(this.pos.y-=0.2,this.bodyY+=0.2):this.step2=this.step1=!1);
this.pointer.pos.y<ig.system.height-100&&(this.setTargetX=this.pointer.pos.x+20-ig.system.width/2-12.5,this.setTargetY=this.pointer.pos.y+10-(ig.system.height-80));
var c=Math.atan2(this.setTargetY,this.setTargetX);
0<this.recoil&&(this.recoil-=1);
b.save();
b.translate(ig.system.width/2-12.5+15,ig.system.height-80);
b.rotate(c+
Math.PI/2);
this.SHOOT&&(this.effectTimer&&0.03<this.effectTimer.delta()&&6>this.gunEffect&&(this.gunEffect+=1,this.effectTimer.reset()),5<this.gunEffect&&(this.gunEffect=0,this.SHOOT=!1),b.drawImage(this.effect.data,0,73*this.gunEffect,this.effect.width,73,-this.effect.width/2+3,-160,this.effect.width,73));
b.drawImage(this.gun.data,0,0,this.gun.width,this.gun.height,-this.gun.width/2,-this.gun.height+10+this.recoil,this.gun.width,this.gun.height);
b.restore();
b.drawImage(this.rabbit.data,this.facingX,
this.facingY,this.size.x,this.size.y,this.pos.x,this.pos.y,this.size.x,this.bodyY)
},initiateBulletAmount:function(){
this.initAmount=[];
this.initAmount[this.bulletType]=[];
this.requiredAmount=[];
this.requiredAmount[this.bulletType]=[];
this.actualAmount=[];
this.actualAmount[this.bulletType]=[];
this.weaponAmount=[];
this.weaponAmount[this.bulletType]=[];
ig.game.storage.isSet("Weapon0Amount :")||ig.game.storage.set("Weapon0Amount :",3E3);
this.weaponAmount[0]=ig.game.storage.getInt("Weapon0Amount :");
ig.game.storage.isSet("Weapon1Amount :")||
ig.game.storage.set("Weapon1Amount :",50);
this.weaponAmount[1]=ig.game.storage.getInt("Weapon1Amount :");
ig.game.storage.isSet("Weapon2Amount :")||ig.game.storage.set("Weapon2Amount :",0);
this.weaponAmount[2]=ig.game.storage.getInt("Weapon2Amount :");
ig.game.storage.isSet("Weapon3Amount :")||ig.game.storage.set("Weapon3Amount :",0);
this.weaponAmount[3]=ig.game.storage.getInt("Weapon3Amount :");
ig.game.storage.isSet("Weapon4Amount :")||ig.game.storage.set("Weapon4Amount :",0);
this.weaponAmount[4]=
ig.game.storage.getInt("Weapon4Amount :");
ig.game.storage.isSet("Weapon5Amount :")||ig.game.storage.set("Weapon5Amount :",0);
this.weaponAmount[5]=ig.game.storage.getInt("Weapon5Amount :");
ig.game.storage.isSet("Weapon6Amount :")||ig.game.storage.set("Weapon6Amount :",0);
this.weaponAmount[6]=ig.game.storage.getInt("Weapon6Amount :");
for(var b=0;
7>b;
b++)this.initAmount[b]=this.weaponAmount[b],this.actualAmount[b]=this.weaponAmount[b];
this.requiredAmount[0]=1;
this.requiredAmount[1]=1;
this.requiredAmount[2]=
1;
this.requiredAmount[3]=1;
this.requiredAmount[4]=10;
this.requiredAmount[5]=5;
this.requiredAmount[6]=50
},drawLife:function(){
ig.system.context.drawImage(this.levelBar.data,0,0,this.levelBar.width,this.levelBar.height/2,10,10,this.levelBar.width-40,this.levelBar.height/2);
this.heart.draw(25,20);
ig.system.context.save();
ig.system.context.font="32px cloudy";
ig.system.context.fillStyle="#FFFFFF";
ig.system.context.textAlign="left";
ig.system.context.fillText(ig.game.life,85,50);
ig.system.context.restore()
},
drawLevel:function(){
var b=ig.system.context;
this.mother.levelTimer&&(b.drawImage(this.levelBar.data,0,0,this.levelBar.width,this.levelBar.height/2,ig.system.width-this.levelBar.width-20,10,this.levelBar.width,this.levelBar.height/2),0<this.levelBar.width*(this.mother.levelTimer.delta()/this.mother.levelTime)&&b.drawImage(this.levelBar.data,0,this.levelBar.height/2,this.levelBar.width*(this.mother.levelTimer.delta()/this.mother.levelTime),this.levelBar.height/2,ig.system.width-this.levelBar.width-
20,10,this.levelBar.width*(this.mother.levelTimer.delta()/this.mother.levelTime),this.levelBar.height/2),ig.system.context.save(),ig.system.context.font="28px cloudy",ig.system.context.fillStyle="#FFFFFF",ig.system.context.textAlign="left",ig.system.context.fillText("Wave : "+ig.game.level,ig.system.width-175,50),ig.system.context.restore())
},drawWeapon:function(){
var b=ig.system.context;
this.initButtonSize=this.initButtonSize<this.weapons.width/2?this.initButtonSize+2:this.weapons.width/2;
for(var c=
0;
7>c;
c++)this.setted||(0>=this.initAmount[c]&&this.pushDistance.push(c),6<=c&&(this.arraySpacePlus=this.weapons.width/2/2*this.pushDistance.length,this.setted=!0)),0<this.initAmount[c]&&(c!=this.bulletType?(b.save(),b.fillStyle="rgba(255,255,255,1.0)",b.fillRect(this.arraySpacePlus+(ig.system.width/2-3.5*this.weapons.width/2)+69*c+8,ig.system.height-69,this.weapons.width-85,this.weapons.width/2),b.restore(),b.save(),b.globalAlpha=0.6,this.actualAmount[c]<this.requiredAmount[c]||(b.fillStyle="rgba(0,128,0,1.0)"),
b.fillRect(this.arraySpacePlus+(ig.system.width/2-3.5*this.weapons.width/2)+69*c+8,ig.system.height-69,(this.weapons.width-85)*(this.actualAmount[c]/this.initAmount[c]),this.weapons.width/2),b.restore(),b.drawImage(this.weapons.data,0,69*c,69,69,this.arraySpacePlus+ig.system.width/2-3.5*this.weapons.width/2+69*c,ig.system.height-69,69,69)):(b.save(),b.fillStyle="rgba(255,255,255,1.0)",b.fillRect(this.arraySpacePlus+(ig.system.width/2-3.5*this.weapons.width/2)+69*c+8,ig.system.height-69+(this.weapons.width/
2-this.initButtonSize)/2,this.weapons.width-85,this.initButtonSize),b.restore(),b.save(),b.globalAlpha=1,this.actualAmount[c]<this.requiredAmount[c]||(b.fillStyle="rgba(255,0,0,0.7)"),b.fillRect(this.arraySpacePlus+(ig.system.width/2-3.5*this.weapons.width/2)+69*c+8,ig.system.height-69+(this.weapons.width/2-this.initButtonSize)/2,(this.weapons.width-85)*(this.actualAmount[c]/this.initAmount[c]),this.initButtonSize),b.restore(),b.drawImage(this.weapons.data,0,69*c,69,69,this.arraySpacePlus+(ig.system.width/
2-3.5*this.weapons.width/2)+69*c+(this.weapons.width/2-this.initButtonSize)/2,ig.system.height-69+(this.weapons.width/2-this.initButtonSize)/2,this.initButtonSize,this.initButtonSize)),ig.input.pressed("click")&&this.pointer.pos.x>this.arraySpacePlus+(ig.system.width/2-3.5*this.weapons.width/2)+69*c&&(this.pointer.pos.x<this.arraySpacePlus+(ig.system.width/2-3.5*this.weapons.width/2)+69*c+69&&this.pointer.pos.y>ig.system.height-69)&&(this.bulletType=c,this.bullet&&(this.initButtonSize=50,this.bullet.kill(),
this.bullet=null)))
}
})
});
ig.baked=!0;

ig.module("game.entities.props.words").requires("impact.entity").defines(function(){
EntityWords=ig.Entity.extend({
zIndex:3E3,size:{
x:368,y:95
},ignorePause:!0,animSheet:new ig.AnimationSheet("media/graphics/game/props/words.png",368,95),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("ready",1,[0]);
this.addAnim("go",1,[1]);
this.addAnim("lose",1,[2]);
this.currentAnim=this.begin?this.anims.ready:this.anims.lose
},update:function(){
this.parent();
this.currentAnim==this.anims.ready&&this.currentAnim.loopCount&&
(this.currentAnim=this.anims.go.rewind());
this.currentAnim==this.anims.go&&this.currentAnim.loopCount&&this.kill();
ig.game.paused&&this.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.common.setZombiePosition").requires("impact.entity").defines(function(){
EntitySetZombiePosition=ig.Entity.extend({
size:{
x:10,y:10
},POSITION:[],init:function(b,c,d){
this.parent(b,c,d);
this.control=ig.game.getEntitiesByType(EntityGameControl)[0]
},update:function(){
this.parent();
this.setPositionPink();
this.setPositionGreen();
this.setPositionBoss()
},setPositionPink:function(){
if(!0==this.control.tutorial)this.POSITIONPINK=10>this.control.tutorialStage?[49]:[44];
else if(1>=ig.game.level)switch(Math.floor(7*
Math.random())){
case 0:this.POSITIONPINK=[18,29,13,51,35,8];
break;
case 1:this.POSITIONPINK=[49,39,29,19,9,41,33,25,17];
break;
case 2:this.POSITIONPINK=[49,40,31,22,13,14];
break;
case 3:this.POSITIONPINK=[45,37,29,19,13,23,32,51];
break;
case 4:this.POSITIONPINK=[36,38,40,42,44,11,15,58];
break;
case 5:this.POSITIONPINK=[47,33,21];
break;
case 6:this.POSITIONPINK=[26,0,36,57]
}else if(2<=ig.game.level)switch(Math.floor(11*Math.random())){
case 0:this.POSITIONPINK=[18,29,13,51,35,8];
break;
case 1:this.POSITIONPINK=
[49,39,29,19,9,41,33,25,17];
break;
case 2:this.POSITIONPINK=[49,40,31,22,13,14];
break;
case 3:this.POSITIONPINK=[45,37,29,19,13,23,32,51];
break;
case 4:this.POSITIONPINK=[36,38,40,42,44,11,15,58];
break;
case 5:this.POSITIONPINK=[46,28,18,1,3,71,43,32,25,15,67];
break;
case 6:this.POSITIONPINK=[55,47,37,29,19,10,8];
break;
case 7:this.POSITIONPINK=[36,46,38,48,31,23,24,34,26];
break;
case 8:this.POSITIONPINK=[45,47,49,50,51,53,27,29,31,33,35];
break;
case 9:this.POSITIONPINK=[54,46,36,28,18,10,14,24,32,42,50];

break;
case 10:this.POSITIONPINK=[67,49,29,33,25,12,18,43]
}
},setPositionGreen:function(){
if(3>=ig.game.level)switch(Math.floor(4*Math.random())){
case 0:this.POSITIONGREEN=[2,6];
break;
case 1:this.POSITIONGREEN=[19,25];
break;
case 2:this.POSITIONGREEN=[31,13];
break;
case 3:this.POSITIONGREEN=[9,19,25,16]
}else if(4>=ig.game.level)switch(Math.floor(5*Math.random())){
case 0:this.POSITIONGREEN=[46,52];
break;
case 1:this.POSITIONGREEN=[28,10,34,16];
break;
case 2:this.POSITIONGREEN=[2,4,6];
break;
case 3:this.POSITIONGREEN=
[0,8,22];
break;
case 4:this.POSITIONGREEN=[40,30,20,10,32,24,16]
}else switch(Math.floor(11*Math.random())){
case 0:this.POSITIONGREEN=[46,52];
break;
case 1:this.POSITIONGREEN=[28,10,34,16];
break;
case 2:this.POSITIONGREEN=[2,4,6];
break;
case 3:this.POSITIONGREEN=[0,8,22];
break;
case 4:this.POSITIONGREEN=[46,52];
break;
case 5:this.POSITIONGREEN=[28,10,34,16];
break;
case 6:this.POSITIONGREEN=[2,4,6];
break;
case 7:this.POSITIONGREEN=[0,8,22];
break;
case 8:this.POSITIONGREEN=[40,30,20,10,32,24,16];
break;
case 9:this.POSITIONGREEN=
[71];
break;
case 10:this.POSITIONGREEN=[46,55]
}
},setPositionBoss:function(){
if(10>=ig.game.level)switch(Math.floor(6*Math.random())){
case 0:this.POSITIONBOSS=[4];
break;
case 1:this.POSITIONBOSS=[10];
break;
case 3:this.POSITIONBOSS=[24];
break;
case 4:this.POSITIONBOSS=[7];
break;
case 5:this.POSITIONBOSS=[20]
}else if(15>=ig.game.level)switch(Math.floor(5*Math.random())){
case 0:this.POSITIONBOSS=[22,18];
break;
case 1:this.POSITIONBOSS=[11,15];
break;
case 2:this.POSITIONBOSS=[29,44];
break;
case 3:this.POSITIONBOSS=
[12,41];
break;
case 4:this.POSITIONBOSS=[28,7]
}else switch(Math.floor(9*Math.random())){
case 0:this.POSITIONBOSS=[0,4,8];
break;
case 1:this.POSITIONBOSS=[10,22,35];
break;
case 2:this.POSITIONBOSS=[46,31,19];
break;
case 3:this.POSITIONBOSS=[67];
break;
case 4:this.POSITIONBOSS=[22,18];
break;
case 5:this.POSITIONBOSS=[11,15];
break;
case 6:this.POSITIONBOSS=[29,44];
break;
case 7:this.POSITIONBOSS=[12,41];
break;
case 8:this.POSITIONBOSS=[28,7]
}
}
})
});
ig.baked=!0;

ig.module("game.entities.common.spawn-mechanic").requires("impact.entity","game.entities.common.setZombiePosition").defines(function(){
EntitySpawnMechanic=ig.Entity.extend({
size:{
x:10,y:10
},zIndex:1E3,gridSize:54,totalOfTile:71,init:function(b,c,d){
this.parent(b,c,d);
this.initPlaceX=ig.system.width/2-240;
this.posX=[];
this.posX[this]=[];
this.posY=[];
this.posY[this]=[];
this.pointX=[];
this.pointX[this]=[];
this.pointY=[];
this.pointY[this]=[]
},draw:function(){
this.parent();
for(var b=0;
9>b;
b++)for(var c=
0;
8>c;
c++)this.posX[b]=this.initPlaceX+b*this.gridSize,this.posY[c]=this.gridSize*c,0==b&&0==c&&(this.pointX[0]=[this.posX[b],this.posY[c]]),1==b&&0==c&&(this.pointX[1]=[this.posX[b],this.posY[c]]),2==b&&0==c&&(this.pointX[2]=[this.posX[b],this.posY[c]]),3==b&&0==c&&(this.pointX[3]=[this.posX[b],this.posY[c]]),4==b&&0==c&&(this.pointX[4]=[this.posX[b],this.posY[c]]),5==b&&0==c&&(this.pointX[5]=[this.posX[b],this.posY[c]]),6==b&&0==c&&(this.pointX[6]=[this.posX[b],this.posY[c]]),7==b&&0==c&&(this.pointX[7]=
[this.posX[b],this.posY[c]]),8==b&&0==c&&(this.pointX[8]=[this.posX[b],this.posY[c]]),0==b&&1==c&&(this.pointX[9]=[this.posX[b],this.posY[c]]),1==b&&1==c&&(this.pointX[10]=[this.posX[b],this.posY[c]]),2==b&&1==c&&(this.pointX[11]=[this.posX[b],this.posY[c]]),3==b&&1==c&&(this.pointX[12]=[this.posX[b],this.posY[c]]),4==b&&1==c&&(this.pointX[13]=[this.posX[b],this.posY[c]]),5==b&&1==c&&(this.pointX[14]=[this.posX[b],this.posY[c]]),6==b&&1==c&&(this.pointX[15]=[this.posX[b],this.posY[c]]),7==b&&1==c&&
(this.pointX[16]=[this.posX[b],this.posY[c]]),8==b&&1==c&&(this.pointX[17]=[this.posX[b],this.posY[c]]),0==b&&2==c&&(this.pointX[18]=[this.posX[b],this.posY[c]]),1==b&&2==c&&(this.pointX[19]=[this.posX[b],this.posY[c]]),2==b&&2==c&&(this.pointX[20]=[this.posX[b],this.posY[c]]),3==b&&2==c&&(this.pointX[21]=[this.posX[b],this.posY[c]]),4==b&&2==c&&(this.pointX[22]=[this.posX[b],this.posY[c]]),5==b&&2==c&&(this.pointX[23]=[this.posX[b],this.posY[c]]),6==b&&2==c&&(this.pointX[24]=[this.posX[b],this.posY[c]]),
7==b&&2==c&&(this.pointX[25]=[this.posX[b],this.posY[c]]),8==b&&2==c&&(this.pointX[26]=[this.posX[b],this.posY[c]]),0==b&&3==c&&(this.pointX[27]=[this.posX[b],this.posY[c]]),1==b&&3==c&&(this.pointX[28]=[this.posX[b],this.posY[c]]),2==b&&3==c&&(this.pointX[29]=[this.posX[b],this.posY[c]]),3==b&&3==c&&(this.pointX[30]=[this.posX[b],this.posY[c]]),4==b&&3==c&&(this.pointX[31]=[this.posX[b],this.posY[c]]),5==b&&3==c&&(this.pointX[32]=[this.posX[b],this.posY[c]]),6==b&&3==c&&(this.pointX[33]=[this.posX[b],
this.posY[c]]),7==b&&3==c&&(this.pointX[34]=[this.posX[b],this.posY[c]]),8==b&&3==c&&(this.pointX[35]=[this.posX[b],this.posY[c]]),0==b&&4==c&&(this.pointX[36]=[this.posX[b],this.posY[c]]),1==b&&4==c&&(this.pointX[37]=[this.posX[b],this.posY[c]]),2==b&&4==c&&(this.pointX[38]=[this.posX[b],this.posY[c]]),3==b&&4==c&&(this.pointX[39]=[this.posX[b],this.posY[c]]),4==b&&4==c&&(this.pointX[40]=[this.posX[b],this.posY[c]]),5==b&&4==c&&(this.pointX[41]=[this.posX[b],this.posY[c]]),6==b&&4==c&&(this.pointX[42]=
[this.posX[b],this.posY[c]]),7==b&&4==c&&(this.pointX[43]=[this.posX[b],this.posY[c]]),8==b&&4==c&&(this.pointX[44]=[this.posX[b],this.posY[c]]),0==b&&5==c&&(this.pointX[45]=[this.posX[b],this.posY[c]]),1==b&&5==c&&(this.pointX[46]=[this.posX[b],this.posY[c]]),2==b&&5==c&&(this.pointX[47]=[this.posX[b],this.posY[c]]),3==b&&5==c&&(this.pointX[48]=[this.posX[b],this.posY[c]]),4==b&&5==c&&(this.pointX[49]=[this.posX[b],this.posY[c]]),5==b&&5==c&&(this.pointX[50]=[this.posX[b],this.posY[c]]),6==b&&5==
c&&(this.pointX[51]=[this.posX[b],this.posY[c]]),7==b&&5==c&&(this.pointX[52]=[this.posX[b],this.posY[c]]),8==b&&5==c&&(this.pointX[53]=[this.posX[b],this.posY[c]]),0==b&&6==c&&(this.pointX[54]=[this.posX[b],this.posY[c]]),1==b&&6==c&&(this.pointX[55]=[this.posX[b],this.posY[c]]),2==b&&6==c&&(this.pointX[56]=[this.posX[b],this.posY[c]]),3==b&&6==c&&(this.pointX[57]=[this.posX[b],this.posY[c]]),4==b&&6==c&&(this.pointX[58]=[this.posX[b],this.posY[c]]),5==b&&6==c&&(this.pointX[59]=[this.posX[b],this.posY[c]]),
6==b&&6==c&&(this.pointX[60]=[this.posX[b],this.posY[c]]),7==b&&6==c&&(this.pointX[61]=[this.posX[b],this.posY[c]]),8==b&&6==c&&(this.pointX[62]=[this.posX[b],this.posY[c]]),0==b&&7==c&&(this.pointX[63]=[this.posX[b],this.posY[c]]),1==b&&7==c&&(this.pointX[64]=[this.posX[b],this.posY[c]]),2==b&&7==c&&(this.pointX[65]=[this.posX[b],this.posY[c]]),3==b&&7==c&&(this.pointX[66]=[this.posX[b],this.posY[c]]),4==b&&7==c&&(this.pointX[67]=[this.posX[b],this.posY[c]]),5==b&&7==c&&(this.pointX[68]=[this.posX[b],
this.posY[c]]),6==b&&7==c&&(this.pointX[69]=[this.posX[b],this.posY[c]]),7==b&&7==c&&(this.pointX[70]=[this.posX[b],this.posY[c]]),8==b&&7==c&&(this.pointX[71]=[this.posX[b],this.posY[c]]);
for(b=0;
b<=this.totalOfTile;
b++);
this.setLevel||(this.setLevel=ig.game.spawnEntity(EntitySetZombiePosition,0,0,{
mother:this
}))
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.btn-pause").requires("impact.entity").defines(function(){
EntityBtnPause=ig.Entity.extend({
zIndex:1500,ignorePause:!0,size:{
x:62,y:62
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/buttons/btn-pause.png",62,62),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},update:function(){
this.parent();
ig.game.sortEntitiesDeferred();
ig.input.pressed("click")&&this.pointer.pos.x>
this.pos.x&&this.pointer.pos.x<this.pos.x+this.size.x&&(this.pointer.pos.y>this.pos.y&&this.pointer.pos.y<this.pos.y+this.size.y)&&this.clicked()
},clicked:function(){
this.mother.stage==this.mother.stages.INIT&&!(0<ig.game.getEntitiesByType(EntityDoor).length)&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click),ig.game.spawnEntity(EntityDoor,-500,ig.system.height-640,{
opened:!0,paused:!0
}),ig.game.paused||(ig.game.paused=!ig.game.paused))
},released:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.characters.boss").requires("impact.entity","game.entities.props.digging","game.entities.common.powerups").defines(function(){
EntityBoss=ig.Entity.extend({
zIndex:20,size:{
x:100,y:150
},bodysize:{
x:230,y:232
},type:ig.Entity.TYPE.B,spreadSheet:0,digOutDistance:0,duration:0.3,strength:3,collides:ig.Entity.COLLIDES.PASSIVE,checkAgainst:ig.Entity.TYPE.B,movingSpeed:4,life:50,boss:new ig.Image("media/graphics/game/characters/boss.png"),init:function(b,c,d){
this.parent(b,c,d);
this.digOutDistance=
-this.bodysize.y;
ig.global.wm||(this.digging=ig.game.spawnEntity(EntityDigging,this.pos.x+this.bodysize.x/2-this.bodysize.x/2-20,this.pos.y+this.bodysize.y-75,{
mother:this,big:!0
}));
this.timer=new ig.Timer
},update:function(){
this.parent();
this.shock();
this.zIndex=this.pos.y+this.bodysize.y;
ig.game.sortEntitiesDeferred();
0==this.spreadSheet&&this.digOut||7==this.spreadSheet&&this.digOut?this.timer&&0.8<this.timer.delta()&&(this.pos.y>=ig.system.height-250&&this.mother.stage!=this.mother.stages.LOSE&&
(ig.game.spawnEntity(EntityShock,0,0),ig.game.life-=1,ig.game.hittedSound()),this.spreadSheet+=1,this.timer.reset()):this.timer&&0.15<this.timer.delta()&&this.digOut&&(this.spreadSheet+=1,this.timer.reset(),8<this.spreadSheet&&13>this.spreadSheet&&this.pos.y<ig.system.height-250&&(this.pos.y+=this.movingSpeed,this.pos.x-=2),1<this.spreadSheet&&6>this.spreadSheet&&this.pos.y<ig.system.height-250&&(this.pos.y+=this.movingSpeed,this.pos.x+=2),13<this.spreadSheet&&(this.spreadSheet=0));
this.timer&&0<
this.timer.delta()&&!this.digOut&&(ig.ua.mobile?this.digOutDistance<this.bodysize.y-4?this.digOutDistance+=2:(this.digOutDistance=this.bodysize.y,this.digOut=!0):this.digOutDistance<this.bodysize.y-2?this.digOutDistance+=1:(this.digOutDistance=this.bodysize.y,this.digOut=!0));
0>=this.life&&(ig.game.killedZombie+=20,this.mother.killedZombie+=20,ig.game.spawnEntity(EntityBossDeath,this.pos.x-140,this.pos.y-40,{
mother:this
}),this.spawnpowerups||(this.spawnpowerups=ig.game.spawnEntity(EntityPowerups,
this.pos.x+this.bodysize.x/2-100,this.pos.y+80,{
zombies:this,mother:ig.game.getEntitiesByType(EntityRabbit)[0]
})),ig.game.crashPlay=!1,ig.game.crashSound(),this.kill());
this.hitted&&((this.stopShake=!1)||this.initShock(),ig.game.spawnEntity(EntityBossHit,this.pos.x-40,this.pos.y,{
mother:this
}),this.hitted=!1)
},draw:function(){
this.parent();
var b=ig.system.context;
0<this.digOutDistance+this.bodysize.y*this.spreadSheet&&b.drawImage(this.boss.data,0,this.digOutDistance+this.bodysize.y*this.spreadSheet,
this.bodysize.x,this.bodysize.y,this.pos.x-this.bodysize.x/2+50,this.pos.y-50,this.bodysize.x,this.bodysize.y)
},initShock:function(){
this.shockTimer=new ig.Timer;
this.shockTimer.set(this.duration)
},resetShock:function(){
this.stopShake=!0
},shock:function(){
if(this.shockTimer&&-0.2>this.shockTimer.delta()){
var b=this.shockTimer.delta(),c=this.strength*Math.pow(-b/this.duration,2);
0.5<c&&(this.pos.x+=Math.random().map(0,1,-c,c),this.pos.y-=0)
}-0.4<b&&(this.resetShock(),this.pos.x=this.pos.x,this.pos.y=
this.pos.y)
},check:function(b){
if((b instanceof EntityPink||b instanceof EntityGreen||b instanceof EntityBoss)&&this.zIndex==b.zIndex&&this.id>b.id)this.zIndex-=5
}
});
EntityBossHit=ig.Entity.extend({
zIndex:20,size:{
x:201,y:135
},animSheet:new ig.AnimationSheet("media/graphics/game/characters/boss_hit.png",201,135),init:function(b,c,d){
this.parent(b,c,d);
this.setScale(1.2,1.2);
this.addAnim("hit",0.05,[0,1,2,3,4,5,6,7]);
this.currentAnim=this.anims.hit.rewind();
this.zIndex=this.mother.zIndex+10
},update:function(){
this.parent();

this.currentAnim.loopCount&&this.kill()
}
});
EntityBossDeath=ig.Entity.extend({
zIndex:20,size:{
x:303,y:270
},animSheet:new ig.AnimationSheet("media/graphics/game/characters/boss_death.png",303,270),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("hit",0.07,[0,1,2,3,4,5,6,7,8,9,10,11]);
this.addAnim("idle",0.2,[11]);
this.currentAnim=this.anims.hit.rewind();
this.zIndex=this.mother.zIndex
},update:function(){
this.parent();
this.currentAnim.loopCount&&(this.currentAnim=this.anims.idle);
this.currentAnim==
this.anims.idle&&(0.05<this.currentAnim.alpha?this.currentAnim.alpha-=0.05:this.kill())
}
})
});
ig.baked=!0;

ig.module("game.entities.common.tutorial-bar").requires("impact.entity").defines(function(){
EntityTutorialBar=ig.Entity.extend({
size:{
x:136,y:135
},zIndex:5E3,type:ig.Entity.TYPE.A,sizeBarX:0,startFont:0,animSheet:new ig.AnimationSheet("media/graphics/game/props/door-hold.png",136,135),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.fontTimer=new ig.Timer
},update:function(){
this.parent();
0<ig.game.getEntitiesByType(EntityDoor).length||(1==this.mother.tutorialStage&&!this.isTweenIN&&
1==ig.game.level&&(this.tweenIn(),this.isTweenIN=!0),ig.input.pressed("click")&&!0==this.mother.tutorial&&5!=this.mother.tutorialStage&&8!=this.mother.tutorialStage&&(11!=this.mother.tutorialStage&&14!=this.mother.tutorialStage&&19!=this.mother.tutorialStage)&&(7!=this.mother.tutorialStage&&10!=this.mother.tutorialStage&&13!=this.mother.tutorialStage&&(this.startFont=0),this.mother.tutorialStage+=1))
},tweenIn:function(){
this.tween({
pos:{
x:10
}
},1,{
onComplete:function(){
this.tweenComplete=!0
}.bind(this),
easing:ig.Tween.Easing.Elastic.EaseOut,delay:0
}).start()
},tweenOut:function(){
this.tween({
pos:{
x:-200
}
},1,{
onComplete:function(){
ig.game.tutorial=!1;
this.mother.tutorial=!1;
this.mother.tutorialStage=1
}.bind(this),easing:ig.Tween.Easing.Elastic.EaseOut,delay:0
}).start()
},draw:function(){
if(!1!=this.mother.tutorial){
this.tweenComplete&&(this.sizeBarX<ig.system.width-100&&!this.glow?this.sizeBarX+=30:(this.glow=!0,!0==this.glow&&19==this.mother.tutorialStage&&10<this.sizeBarX?this.sizeBarX-=30:10>=this.sizeBarX&&
!this.tweenBack&&(this.tweenOut(),this.tweenBack=!0)));
var b=ig.system.context;
b.save();
b.globalAlpha=0.3;
b.fillStyle="#1f9022";
b.fillRect(this.pos.x+this.size.x/2,this.pos.y,this.sizeBarX,this.size.y);
b.restore();
ig.system.context.save();
ig.system.context.font=ig.ua.mobile?"18px cloudy":"28px cloudy";
ig.system.context.fillStyle="#FFFFFF";
ig.system.context.textAlign="left";
this.wrapText(b);
ig.system.context.restore();
this.parent();
!0==this.mother.tutorial&&this.tweenComplete&&this.glow&&(ig.system.context.save(),
ig.system.context.font="28px cloudy",ig.system.context.fillStyle="#FFFFFF",ig.system.context.textAlign="left",ig.system.context.fillText("Skip",20,ig.system.height-40),ig.system.context.restore());
if((this.pointer=ig.game.getEntitiesByType(EntityPointer)[0])&&this.glow&&ig.input.pressed("click")&&18>this.mother.tutorialStage&&100>this.pointer.pos.x&&this.pointer.pos.y>ig.system.height-100)this.startFont=0,this.mother.tutorialStage=18
}
},wrapText:function(b){
var c=this.pos.x+150,d=this.pos.y+40;
this.maxLengthX=
ig.system.width-200;
var f=_STRINGS.TUTORIAL[this.mother.tutorialStage].split(" "),g="",p=ig.system.width-200,z=ig.ua.mobile?20:35;
this.tweenComplete&&this.fontTimer&&(0.1<this.fontTimer.delta()&&this.startFont<f.length)&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.typing),this.startFont+=1,this.fontTimer.reset());
for(var q=0;
q<this.startFont;
q++){
var x=g+f[q]+" ";
b.measureText(x).width>p&&0<q?(b.fillText(g,c,d),g=f[q]+" ",d+=z):g=x
}b.fillText(g,c,d)
}
})
});
ig.baked=!0;

ig.module("game.entities.common.game-control").requires("impact.entity","game.entities.characters.pink","game.entities.characters.green","game.entities.characters.rabbit","game.entities.props.door","game.entities.props.words","game.entities.common.spawn-mechanic","game.entities.buttons.btn-pause","game.entities.characters.boss","game.entities.common.tutorial-bar").defines(function(){
EntityGameControl=ig.Entity.extend({
zIndex:1,killedZombie:0,size:{
x:75,y:125
},levelTime:60,stage:1,stages:{
TUTORIAL:1,
INIT:2,LOSE:3
},tutorial:!1,tutorialStage:1,killedZombie:0,zombieTime:2,level:1,ignorePause:!0,roarTime:0,redAlpha:0,land:new ig.Image("media/graphics/game/props/land.png"),yes:new ig.Image("media/graphics/game/buttons/btn-yes.png"),weapon:new ig.Image("media/graphics/game/buttons/btn-info.png"),init:function(b,c,d){
this.tutorial=ig.game.tutorial;
this.parent(b,c,d);
this.timer=new ig.Timer;
this.wavePos=ig.system.width+400;
ig.global.wm||(this.grid=ig.game.spawnEntity(EntitySpawnMechanic,0,0),this.tutorialBar=
ig.game.spawnEntity(EntityTutorialBar,-150,100,{
mother:this
}),this.roarTimer=new ig.Timer,ig.game.spawnEntity(EntityWords,ig.system.width/2-184,ig.system.height/2+80,{
begin:!0
}),ig.game.spawnEntity(EntityDoor,ig.system.width/2,ig.system.height-640,{
closed:!0
}),this.rabbit||(this.rabbit=ig.game.spawnEntity(EntityRabbit,ig.system.width/2-56.75,ig.system.height-150,{
mother:this
})))
},update:function(){
!ig.global.wm&&!this.tutorial&&!this.pause&&(this.pause=ig.game.spawnEntity(EntityBtnPause,150,10,{
mother:this
}));

this.roarTimer&&(this.setRoarTimer||(this.roarTime=Math.floor(20*Math.random()),this.setRoarTimer=!0),this.roarTimer.delta()>this.roarTime&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.roar),this.setRoarTimer=!1,this.roarTimer.reset()));
this.parent();
switch(this.stage){
case this.stages.TUTORIAL:this.tutorial||(this.stage=this.stages.INIT);
1==ig.game.level?this.tutorialFunction():(this.tutorial=!1,this.stage=this.stages.INIT);
break;
case this.stages.INIT:this.spawnZombies();
break;
case this.stages.LOSE:this.levelTimer&&
this.levelTimer.pause(),this.lose||(ig.game.spawnEntity(EntityDoor,-150,ig.system.height-640,{
opened:!0,lose:!0,mother:this
}),this.lose=!0)
}
},spawnZombies:function(){
this.levelTimer||(this.levelTimer=new ig.Timer);
if(2>=ig.game.level&&!this.waveRest){
if(this.timer&&this.timer.delta()>this.zombieTime&&this.levelTimer.delta()<this.levelTime){
if(this.grid&&this.grid.setLevel&&0<this.grid.setLevel.POSITIONPINK.length&&0>=ig.game.getEntitiesByType(EntityPink).length){
for(var b=0;
b<this.grid.setLevel.POSITIONPINK.length;
b++)this.zombie=
ig.game.spawnEntity(EntityPink,this.grid.pointX[this.grid.setLevel.POSITIONPINK[b]][0],this.grid.pointX[this.grid.setLevel.POSITIONPINK[b]][1],{
mother:this
});
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.digging)
}this.timer.reset()
}
}else if(2<ig.game.level&&!this.waveRest&&this.levelTimer.delta()<this.levelTime&&this.timer&&this.timer.delta()>this.zombieTime){
if(this.grid&&this.grid.setLevel&&0<this.grid.setLevel.POSITIONPINK.length&&0>=ig.game.getEntitiesByType(EntityPink).length){
for(b=0;
b<
this.grid.setLevel.POSITIONPINK.length;
b++)this.zombie=ig.game.spawnEntity(EntityPink,this.grid.pointX[this.grid.setLevel.POSITIONPINK[b]][0],this.grid.pointX[this.grid.setLevel.POSITIONPINK[b]][1],{
mother:this
});
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.digging)
}if(this.grid&&this.grid.setLevel&&0<this.grid.setLevel.POSITIONGREEN.length&&0>=ig.game.getEntitiesByType(EntityGreen).length){
for(b=0;
b<this.grid.setLevel.POSITIONGREEN.length;
b++)this.zombie=ig.game.spawnEntity(EntityGreen,this.grid.pointX[this.grid.setLevel.POSITIONGREEN[b]][0],
this.grid.pointX[this.grid.setLevel.POSITIONGREEN[b]][1],{
mother:this
});
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.digging)
}if(5<=ig.game.level&&this.grid&&this.grid.setLevel&&0<this.grid.setLevel.POSITIONBOSS.length&&!this.bossComing)for(b=0;
b<this.grid.setLevel.POSITIONBOSS.length;
b++)this.boss=ig.game.spawnEntity(EntityBoss,this.grid.pointX[this.grid.setLevel.POSITIONBOSS[b]][0]-115,this.grid.pointX[this.grid.setLevel.POSITIONBOSS[b]][1]-150,{
mother:this
}),this.bossComing=!0;
this.timer.reset()
}this.gameWave()
},
gameWave:function(){
this.levelTimer.delta()>=this.levelTime&&99>this.level&&(0.6<this.zombieTime&&(this.zombieTime-=0.1),this.bossComing=!1,this.nextLevel?(ig.game.level+=1,this.levelTimer.reset(),this.nextLevel=!1):0>=ig.game.getEntitiesByType(EntityPink).length&&0>=ig.game.getEntitiesByType(EntityGreen).length&&(0>=ig.game.getEntitiesByType(EntityBoss).length&&0>=ig.game.getEntitiesByType(EntityPurpleDeath).length)&&(this.waveRest=!0));
ig.game.paused?this.levelTimer.pause():this.levelTimer.unpause()
},
tutorialFunction:function(){
if(!0==this.tutorial)switch(this.tutorialStage){
case 5:if(this.grid&&this.grid.setLevel&&this.grid.setLevel.POSITIONPINK&&0<this.grid.setLevel.POSITIONPINK.length&&!this.zombie)for(var b=0;
b<this.grid.setLevel.POSITIONPINK.length;
b++)ig.soundHandler.playSound(ig.soundHandler.SOUNDID.digging),this.zombie=ig.game.spawnEntity(EntityPink,this.grid.pointX[this.grid.setLevel.POSITIONPINK[b]][0]-92,this.grid.pointX[this.grid.setLevel.POSITIONPINK[b]][1]-100,{
mother:this
});
break;

case 13:if(this.grid&&this.grid.setLevel&&this.grid.setLevel.POSITIONPINK&&0<this.grid.setLevel.POSITIONPINK.length&&!this.zombie2)for(b=0;
b<this.grid.setLevel.POSITIONPINK.length;
b++)ig.soundHandler.playSound(ig.soundHandler.SOUNDID.digging),this.zombie2=ig.game.spawnEntity(EntityPink,this.grid.pointX[this.grid.setLevel.POSITIONPINK[b]][0]-92,this.grid.pointX[this.grid.setLevel.POSITIONPINK[b]][1]-100,{
mother:this
})
}
},draw:function(){
this.parent();
this.land.draw(ig.system.width/2-320,ig.system.height-
this.land.height);
if(4==this.tutorialStage){
0.95>this.redAlpha&&!this.stopGlow?this.redAlpha+=0.02:(this.stopGlow=!0,0.05<this.redAlpha&&this.stopGlow?this.redAlpha-=0.02:this.stopGlow=!1);
var b=ig.system.context;
b.save();
b.globalAlpha=this.redAlpha;
b.fillStyle="#ff0000";
b.fillRect(0,ig.system.height-100,ig.system.width,40);
b.restore()
}this.waveRest&&!ig.game.paused&&(this.saved||(ig.game.storage.set("RabbitPoints :",ig.game.storage.get("RabbitPoints :")+this.killedZombie),this.saved=!0),this.goNextLevel?
-200<this.wavePos?this.wavePos-=10:(this.nextLevel=!0,this.goNextLevel=this.waveRest=!1,this.wavePos=ig.system.width+200):this.wavePos>ig.system.width/2?this.wavePos-=10:(ig.game.bulletType=this.rabbit.bulletType,ig.game.continueLevel=!0,this.closeDoor||(99>ig.game.level?ig.game.spawnEntity(EntityDoor,-500,ig.system.height-640,{
opened:!0,upgradeWeapon:!0,levelPlus:!0
}):ig.game.spawnEntity(EntityDoor,-150,ig.system.height-640,{
opened:!0,lose:!0,mother:this
}),this.closeDoor=!0)))
}
})
});
ig.baked=!0;

ig.module("game.levels.game_desk").requires("impact.image","game.entities.common.game-control").defines(function(){
LevelGame_desk={
entities:[{
type:"EntityGameControl",x:12,y:8
}],layer:[{
name:"new_layer_0",width:20,height:20,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/background/background-desk.png",repeat:!1,preRender:!0,distance:"1",tilesize:32,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20],[21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],
[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100],[101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140],[141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,
178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220],[221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260],[261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300],
[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320],[321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340],[341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380],[381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400]]
},{
name:"collision",width:20,height:20,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,
preRender:!1,distance:1,tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,12,12,12,12,12,12,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
LevelGame_deskResources=[new ig.Image("media/graphics/game/background/background-desk.png")]
});

ig.baked=!0;

ig.module("game.levels.game_tablet").requires("impact.image","game.entities.common.game-control").defines(function(){
LevelGame_tablet={
entities:[{
type:"EntityGameControl",x:8,y:8
}],layer:[{
name:"new_layer_0",width:15,height:20,linkWithCollision:!1,visible:!0,tilesetName:"media/graphics/game/background/background-tablet.png",repeat:!1,preRender:!0,distance:"1",tilesize:32,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],[16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,
38,39,40,41,42,43,44,45],[46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75],[76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105],[106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135],[136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165],[166,167,168,169,170,171,172,173,174,
175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195],[196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225],[226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255],[256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285],[286,287,288,289,290,291,292,293,294,295,296,
297,298,299,300]]
},{
name:"collision",width:15,height:20,linkWithCollision:!1,visible:!0,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:32,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,12,12,12,12,12,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
LevelGame_tabletResources=[new ig.Image("media/graphics/game/background/background-tablet.png")]
});
ig.baked=!0;

ig.module("game.entities.props.weapon-upgrade").requires("impact.entity","game.entities.props.door").defines(function(){
EntityWeaponUpgrade=ig.Entity.extend({
zIndex:900,size:{
x:447,y:467
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/props/level-up.png",447,467),carrot:new ig.Image("media/graphics/game/props/carrot.png"),banana:new ig.Image("media/graphics/game/props/banana.png"),baseball:new ig.Image("media/graphics/game/props/baseball.png"),dart:new ig.Image("media/graphics/game/props/dart.png"),
plunger:new ig.Image("media/graphics/game/props/plunger.png"),rocket:new ig.Image("media/graphics/game/props/rocket.png"),tennisball:new ig.Image("media/graphics/game/props/tennis-ball.png"),weapons:new ig.Image("media/graphics/game/props/bullets.png"),plus:new ig.Image("media/graphics/game/props/plus.png"),levelBar:new ig.Image("media/graphics/game/props/level-bar.png"),bulletType:0,carrot2:new ig.Image("media/graphics/game/props/carrot-upgrade.png"),banana2:new ig.Image("media/graphics/game/props/banana-upgrade.png"),
tennis2:new ig.Image("media/graphics/game/props/tennis-upgrade.png"),dart2:new ig.Image("media/graphics/game/props/dart-upgrade.png"),plunger2:new ig.Image("media/graphics/game/props/plunger-upgrade.png"),baseball2:new ig.Image("media/graphics/game/props/baseball-upgrade.png"),rocket2:new ig.Image("media/graphics/game/props/rocket-upgrade.png"),home:new ig.Image("media/graphics/game/buttons/btn-home.png"),returnGame:new ig.Image("media/graphics/game/buttons/btn-return.png"),yes:new ig.Image("media/graphics/game/buttons/btn-yes.png"),
init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.pointer=ig.game.spawnEntity(EntityPointer,0,0),ig.game.spawnEntity(EntityDoor,ig.system.width/2,ig.system.height-640,{
closed:!0
}));
this.pos.x=ig.system.width/2-this.size.x/2;
this.pos.y=-this.size.y;
this.addAnim("idle",1,[0]);
ig.global.wm||this.tweenIN()
},tweenIN:function(){
this.tween({
pos:{
y:5
}
},1.5,{
onComplete:function(){
this.tweenComplete=!0
}.bind(this),easing:ig.Tween.Easing.Circular.EaseOut,delay:0
}).start()
},draw:function(){
this.parent();

var b=ig.system.context;
ig.game.continueLevel?99>ig.game.level?b.drawImage(this.returnGame.data,0,0,this.returnGame.width,this.returnGame.height,ig.system.width-this.returnGame.width+35,ig.system.height-this.returnGame.height+35,this.returnGame.width-30,this.returnGame.height-30):b.drawImage(this.home.data,0,0,this.home.width,this.home.height,ig.system.width-this.home.width+35,ig.system.height-this.home.height+35,this.home.width-30,this.home.height-30):b.drawImage(this.home.data,0,0,this.home.width,
this.home.height,ig.system.width-this.home.width+35,ig.system.height-this.home.height+35,this.home.width-30,this.home.height-30);
ig.input.pressed("click")&&0==ig.game.getEntitiesByType(EntityDoor).length&&this.pointer.pos.x>ig.system.width-this.home.width+35&&this.pointer.pos.y>ig.system.height-this.home.height+35&&(ig.game.continueLevel?99>ig.game.level?(ig.game.continueLevel=!1,ig.game.spawnEntity(EntityDoor,-500,ig.system.height-640,{
opened:!0
})):(ig.game.life=3,ig.game.level=1,ig.game.bulletType=
0,ig.game.killedZombie=0,ig.game.continueLevel=!1,ig.game.spawnEntity(EntityDoor,-500,ig.system.height-640,{
opened:!0,backToHome:!0
})):(ig.game.life=3,ig.game.level=1,ig.game.bulletType=0,ig.game.killedZombie=0,ig.game.spawnEntity(EntityDoor,-500,ig.system.height-640,{
opened:!0,backToHome:!0
})),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click));
this.drawLevelUp();
this.initButtonSize=this.initButtonSize<this.weapons.width/2?this.initButtonSize+2:this.weapons.width/2;
for(var c=0;
7>c;
c++){
this.setAmount||
(this.amount=[],this.amount[this]=[],this.setAmount=!0);
0==c&&(this.amount[c]=ig.game.storage.get("Weapon0Amount :"));
1==c&&(this.amount[c]=ig.game.storage.get("Weapon1Amount :"));
2==c&&(this.amount[c]=ig.game.storage.get("Weapon2Amount :"));
3==c&&(this.amount[c]=ig.game.storage.get("Weapon3Amount :"));
4==c&&(this.amount[c]=ig.game.storage.get("Weapon4Amount :"));
5==c&&(this.amount[c]=ig.game.storage.get("Weapon5Amount :"));
6==c&&(this.amount[c]=ig.game.storage.get("Weapon6Amount :"));
if(c!=this.bulletType)4>
c?(b.save(),b.fillStyle=1<c&&0>=this.amount[c]?"rgba(0,0,0,1)":"rgba(255,255,255,1.0)",b.fillRect(ig.system.width/2-175+100*c+8,ig.system.height-150,this.weapons.width-85,this.weapons.width/2),b.restore(),b.drawImage(this.weapons.data,0,69*c,69,69,ig.system.width/2-175+100*c,ig.system.height-150,69,69)):(b.save(),b.fillStyle=1<c&&0>=this.amount[c]?"rgba(0,0,0,1)":"rgba(255,255,255,1.0)",b.fillRect(ig.system.width/2-175+100*c+8-400,ig.system.height-70,this.weapons.width-85,this.weapons.width/2),b.restore(),
b.drawImage(this.weapons.data,0,69*c,69,69,ig.system.width/2-175+100*c-400,ig.system.height-70,69,69));
else if(2==c&&(this.unlockCost=200),3==c&&(this.unlockCost=200),4==c&&(this.unlockCost=300),5==c&&(this.unlockCost=300),6==c&&(this.unlockCost=500),4>c){
b.save();
if(1<c&&0>=this.amount[c]){
b.fillStyle="rgba(255,0,0,0.6)";
ig.system.context.save();
ig.system.context.font="35px cloudy";
ig.system.context.fillStyle="#FFFFFF";
ig.system.context.textAlign="left";
var d=this.pos.x+200,f=this.pos.y+210;
ig.system.context.fillText("Unlock this? ",
d,f);
ig.system.context.fillText(this.unlockCost+" Points",d+10,f+50);
ig.system.context.restore();
this.yes.draw(this.pos.x+245,this.pos.y+280);
ig.input.pressed("click")&&0==ig.game.getEntitiesByType(EntityDoor).length&&this.pointer.pos.x>this.pos.x+245&&(this.pointer.pos.x<this.pos.x+245+this.yes.width&&(this.pointer.pos.y>this.pos.y+280&&this.pointer.pos.y<this.pos.y+280+this.yes.height)&&ig.game.storage.get("RabbitPoints :")>=this.unlockCost)&&(2==c&&ig.game.storage.set("Weapon2Amount :",ig.game.storage.get("Weapon2Amount :")+
50),3==c&&ig.game.storage.set("Weapon3Amount :",ig.game.storage.get("Weapon3Amount :")+50),4==c&&ig.game.storage.set("Weapon4Amount :",ig.game.storage.get("Weapon4Amount :")+50),5==c&&ig.game.storage.set("Weapon5Amount :",ig.game.storage.get("Weapon5Amount :")+50),6==c&&ig.game.storage.set("Weapon6Amount :",ig.game.storage.get("Weapon6Amount :")+50),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.reload),ig.game.storage.set("RabbitPoints :",ig.game.storage.get("RabbitPoints :")-this.unlockCost),
this.amount[c]=50)
}else b.fillStyle="rgba(0,128,0,1.0)";
b.fillRect(ig.system.width/2-175+100*c+8,ig.system.height-150+(this.weapons.width/2-this.initButtonSize)/2,this.weapons.width-85,this.initButtonSize);
b.restore();
b.drawImage(this.weapons.data,0,69*c,69,69,ig.system.width/2-175+100*c+(this.weapons.width/2-this.initButtonSize)/2,ig.system.height-150+(this.weapons.width/2-this.initButtonSize)/2,this.initButtonSize,this.initButtonSize)
}else b.save(),1<c&&0>=this.amount[c]?(b.fillStyle="rgba(255,0,0,0.6)",
ig.system.context.save(),ig.system.context.font="35px cloudy",ig.system.context.fillStyle="#FFFFFF",ig.system.context.textAlign="left",d=this.pos.x+200,f=this.pos.y+210,ig.system.context.fillText("Unlock this? ",d,f),ig.system.context.fillText(this.unlockCost+" Points",d+10,f+50),ig.system.context.restore(),this.yes.draw(this.pos.x+245,this.pos.y+280),ig.input.pressed("click")&&0==ig.game.getEntitiesByType(EntityDoor).length&&this.pointer.pos.x>this.pos.x+245&&(this.pointer.pos.x<this.pos.x+245+this.yes.width&&
(this.pointer.pos.y>this.pos.y+280&&this.pointer.pos.y<this.pos.y+280+this.yes.height)&&ig.game.storage.get("RabbitPoints :")>=this.unlockCost)&&(2==c&&ig.game.storage.set("Weapon2Amount :",ig.game.storage.get("Weapon2Amount :")+50),3==c&&ig.game.storage.set("Weapon3Amount :",ig.game.storage.get("Weapon3Amount :")+50),4==c&&ig.game.storage.set("Weapon4Amount :",ig.game.storage.get("Weapon4Amount :")+50),5==c&&ig.game.storage.set("Weapon5Amount :",ig.game.storage.get("Weapon5Amount :")+50),6==c&&ig.game.storage.set("Weapon6Amount :",
ig.game.storage.get("Weapon6Amount :")+50),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.reload),ig.game.storage.set("RabbitPoints :",ig.game.storage.get("RabbitPoints :")-this.unlockCost),this.amount[c]=50)):b.fillStyle="rgba(0,128,0,1.0)",b.fillRect(ig.system.width/2-175+100*c+8-400,ig.system.height-70+(this.weapons.width/2-this.initButtonSize)/2,this.weapons.width-85,this.initButtonSize),b.restore(),b.drawImage(this.weapons.data,0,69*c,69,69,ig.system.width/2-175+100*c-400+(this.weapons.width/
2-this.initButtonSize)/2,ig.system.height-70+(this.weapons.width/2-this.initButtonSize)/2,this.initButtonSize,this.initButtonSize);
ig.input.pressed("click")&&0==ig.game.getEntitiesByType(EntityDoor).length&&(this.pointer.pos.x>ig.system.width/2-175+100*c&&this.pointer.pos.x<ig.system.width/2-175+100*c+100&&this.pointer.pos.y>ig.system.height-150&&this.pointer.pos.y<ig.system.height-80?(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click),this.bulletType=c,this.initButtonSize=50):this.pointer.pos.x>
ig.system.width/2-175+100*c-400&&this.pointer.pos.x<ig.system.width/2-175+100*c-400+100&&(this.pointer.pos.y>ig.system.height-70&&3<c)&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click),this.bulletType=c,this.initButtonSize=50))
}
},drawLevelUp:function(){
0==this.bulletType&&ig.game.storage.isSet("Weapon0Amount :")&&(this.weaponDamage=ig.game.storage.get("RabbitWeapon0-damage :"),this.weaponSpeed=ig.game.storage.get("RabbitWeapon0-speed :"),this.weaponAmount=ig.game.storage.get("Weapon0Amount :"),
this.initDamage1=2,this.initSpeed1=10,this.initAmount1=50);
1==this.bulletType&&ig.game.storage.isSet("Weapon1Amount :")&&(this.weaponDamage=ig.game.storage.get("RabbitWeapon1-damage :"),this.weaponSpeed=ig.game.storage.get("RabbitWeapon1-speed :"),this.weaponAmount=ig.game.storage.get("Weapon1Amount :"),this.initDamage1=1,this.initSpeed1=5,this.initAmount1=50);
2==this.bulletType&&ig.game.storage.isSet("Weapon2Amount :")&&(this.weaponDamage=ig.game.storage.get("RabbitWeapon2-damage :"),this.weaponSpeed=
ig.game.storage.get("RabbitWeapon2-speed :"),this.weaponAmount=ig.game.storage.get("Weapon2Amount :"),this.initDamage1=3,this.initSpeed1=8,this.initAmount1=50);
3==this.bulletType&&ig.game.storage.isSet("Weapon3Amount :")&&(this.weaponDamage=ig.game.storage.get("RabbitWeapon3-damage :"),this.weaponSpeed=ig.game.storage.get("RabbitWeapon3-speed :"),this.weaponAmount=ig.game.storage.get("Weapon3Amount :"),this.initDamage1=1,this.initSpeed1=3,this.initAmount1=50);
4==this.bulletType&&ig.game.storage.isSet("Weapon4Amount :")&&
(this.weaponDamage=ig.game.storage.get("RabbitWeapon4-damage :"),this.weaponSpeed=ig.game.storage.get("RabbitWeapon4-speed :"),this.weaponAmount=ig.game.storage.get("Weapon4Amount :"),this.initDamage1=2,this.initSpeed1=10,this.initAmount1=50);
5==this.bulletType&&ig.game.storage.isSet("Weapon5Amount :")&&(this.weaponDamage=ig.game.storage.get("RabbitWeapon5-damage :"),this.weaponSpeed=ig.game.storage.get("RabbitWeapon5-speed :"),this.weaponAmount=ig.game.storage.get("Weapon5Amount :"),this.initDamage1=
5,this.initSpeed1=4,this.initAmount1=50);
6==this.bulletType&&ig.game.storage.isSet("Weapon6Amount :")&&(this.weaponDamage=ig.game.storage.get("RabbitWeapon6-damage :"),this.weaponSpeed=ig.game.storage.get("RabbitWeapon6-speed :"),this.weaponAmount=ig.game.storage.get("Weapon6Amount :"),this.initDamage1=1,this.initSpeed1=10,this.initAmount1=50);
this.drawDamage();
this.drawSpeed();
this.drawAmount()
},drawDamage:function(){
var b=ig.system.context;
if(this.weaponDamage&&4!=this.bulletType&&5!=this.bulletType&&
6!=this.bulletType&&this.weaponDamage<this.initDamage1+3&&0<this.weaponAmount){
if(b.save(),b.fillStyle=this.weaponDamage>this.initDamage1?"rgba(255,255,0,1.0)":"rgba(0,0,0,0.5)",b.fillRect(this.pos.x+200,this.pos.y+90,30,50),b.restore(),b.save(),b.fillStyle=this.weaponDamage>this.initDamage1+1?"rgba(255,255,0,1.0)":"rgba(0,0,0,0.5)",b.fillRect(this.pos.x+250,this.pos.y+90,30,50),b.restore(),b.save(),b.fillStyle=this.weaponDamage>this.initDamage1+2?"rgba(255,255,0,1.0)":"rgba(0,0,0,0.5)",b.fillRect(this.pos.x+
300,this.pos.y+90,30,50),b.restore(),this.weaponDamage<this.initDamage1+3){
if(this.weaponDamage>this.initDamage1+1)this.weaponCost=300;
else if(this.weaponDamage>this.initDamage1)this.weaponCost=200;
else if(this.weaponDamage=this.initDamage1)this.weaponCost=100;
ig.system.context.save();
ig.system.context.font="30px cloudy";
ig.system.context.fillStyle="#FFFFFF";
ig.system.context.textAlign="left";
ig.system.context.fillText(this.weaponCost+" Points",this.pos.x+200,this.pos.y+180);
ig.system.context.restore();

this.plus.draw(this.pos.x+350,this.pos.y+75);
ig.input.pressed("click")&&0==ig.game.getEntitiesByType(EntityDoor).length&&this.pointer.pos.x>this.pos.x+350&&(this.pointer.pos.y>this.pos.y+75&&this.pointer.pos.y<this.pos.y+115&&ig.game.storage.get("RabbitPoints :")>=this.weaponCost)&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.reload),ig.game.storage.set("RabbitPoints :",ig.game.storage.get("RabbitPoints :")-this.weaponCost),0==this.bulletType&&ig.game.storage.set("RabbitWeapon0-damage :",ig.game.storage.get("RabbitWeapon0-damage :")+
1),1==this.bulletType&&ig.game.storage.set("RabbitWeapon1-damage :",ig.game.storage.get("RabbitWeapon1-damage :")+1),2==this.bulletType&&ig.game.storage.set("RabbitWeapon2-damage :",ig.game.storage.get("RabbitWeapon2-damage :")+1),3==this.bulletType&&ig.game.storage.set("RabbitWeapon3-damage :",ig.game.storage.get("RabbitWeapon3-damage :")+1))
}
}else 0<this.weaponAmount&&(b.save(),b.fillStyle="rgba(255,255,0,1.0)",b.fillRect(this.pos.x+200,this.pos.y+90,30,50),b.restore(),b.save(),b.fillStyle="rgba(255,255,0,1.0)",
b.fillRect(this.pos.x+250,this.pos.y+90,30,50),b.restore(),b.save(),this.weaponDamage>this.initDamage1+2&&(b.fillStyle="rgba(255,255,0,1.0)"),b.fillRect(this.pos.x+300,this.pos.y+90,30,50),b.restore())
},drawSpeed:function(){
var b=ig.system.context;
if(this.weaponSpeed&&4!=this.bulletType&&5!=this.bulletType&&6!=this.bulletType&&3!=this.bulletType&&this.weaponSpeed>this.initSpeed1-3&&0<this.weaponAmount){
if(b.save(),b.fillStyle=this.weaponSpeed<this.initSpeed1?"rgba(255,255,0,1.0)":"rgba(0,0,0,0.5)",
b.fillRect(this.pos.x+200,this.pos.y+220,30,50),b.restore(),b.save(),b.fillStyle=this.weaponSpeed<this.initSpeed1-1?"rgba(255,255,0,1.0)":"rgba(0,0,0,0.5)",b.fillRect(this.pos.x+250,this.pos.y+220,30,50),b.restore(),b.save(),b.fillStyle=this.weaponSpeed<this.initSpeed1-2?"rgba(255,255,0,1.0)":"rgba(0,0,0,0.5)",b.fillRect(this.pos.x+300,this.pos.y+220,30,50),b.restore(),this.weaponSpeed>this.initSpeed1-3){
if(this.weaponSpeed>this.initSpeed1+1)this.speedCost=300;
else if(this.weaponSpeed>this.initSpeed1)this.speedCost=
200;
else if(this.speedCost=this.initSpeed1)this.speedCost=100;
ig.system.context.save();
ig.system.context.font="30px cloudy";
ig.system.context.fillStyle="#FFFFFF";
ig.system.context.textAlign="left";
ig.system.context.fillText(this.speedCost+" Points",this.pos.x+200,this.pos.y+310);
ig.system.context.restore();
this.plus.draw(this.pos.x+350,this.pos.y+205);
ig.input.pressed("click")&&0==ig.game.getEntitiesByType(EntityDoor).length&&this.pointer.pos.x>this.pos.x+350&&(this.pointer.pos.y>this.pos.y+205&&
this.pointer.pos.y<this.pos.y+245&&ig.game.storage.get("RabbitPoints :")>=this.speedCost)&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.reload),ig.game.storage.set("RabbitPoints :",ig.game.storage.get("RabbitPoints :")-this.speedCost),0==this.bulletType&&ig.game.storage.set("RabbitWeapon0-speed :",ig.game.storage.get("RabbitWeapon0-speed :")-1),1==this.bulletType&&ig.game.storage.set("RabbitWeapon1-speed :",ig.game.storage.get("RabbitWeapon1-speed :")-1),2==this.bulletType&&ig.game.storage.set("RabbitWeapon2-speed :",
ig.game.storage.get("RabbitWeapon2-speed :")-1))
}
}else 0<this.weaponAmount&&(b.save(),b.fillStyle="rgba(255,255,0,1.0)",b.fillRect(this.pos.x+200,this.pos.y+220,30,50),b.restore(),b.save(),b.fillStyle="rgba(255,255,0,1.0)",b.fillRect(this.pos.x+250,this.pos.y+220,30,50),b.restore(),b.save(),b.fillStyle="rgba(255,255,0,1.0)",b.fillRect(this.pos.x+300,this.pos.y+220,30,50),b.restore())
},drawAmount:function(){
var b=ig.system.context;
if(this.weaponAmount&&this.weaponAmount<this.initAmount1+150&&0<this.weaponAmount){
if(b.save(),
b.fillStyle=this.weaponAmount>this.initAmount1?"rgba(255,255,0,1.0)":"rgba(0,0,0,0.5)",b.fillRect(this.pos.x+200,this.pos.y+350,30,50),b.restore(),b.save(),b.fillStyle=this.weaponAmount>this.initAmount1+50?"rgba(255,255,0,1.0)":"rgba(0,0,0,0.5)",b.fillRect(this.pos.x+250,this.pos.y+350,30,50),b.restore(),b.save(),b.fillStyle=this.weaponAmount>this.initAmount1+100?"rgba(255,255,0,1.0)":"rgba(0,0,0,0.5)",b.fillRect(this.pos.x+300,this.pos.y+350,30,50),b.restore(),this.weaponAmount<this.initAmount1+
150){
if(this.weaponAmount>this.initAmount1+1)this.amountCost=300;
else if(this.weaponAmount>this.initAmount1)this.amountCost=200;
else if(this.weaponAmount=this.initAmount1)this.amountCost=100;
ig.system.context.save();
ig.system.context.font="30px cloudy";
ig.system.context.fillStyle="#FFFFFF";
ig.system.context.textAlign="left";
var b=this.pos.x+200,c=this.pos.y+430;
ig.system.context.fillText(this.amountCost+" Points",b,c);
ig.system.context.restore();
this.plus.draw(this.pos.x+350,this.pos.y+340);
ig.input.pressed("click")&&
0==ig.game.getEntitiesByType(EntityDoor).length&&this.pointer.pos.x>this.pos.x+350&&(this.pointer.pos.y>this.pos.y+340&&this.pointer.pos.y<this.pos.y+380&&ig.game.storage.get("RabbitPoints :")>=this.amountCost)&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.reload),ig.game.storage.set("RabbitPoints :",ig.game.storage.get("RabbitPoints :")-this.amountCost),0==this.bulletType&&ig.game.storage.set("Weapon0Amount :",ig.game.storage.get("Weapon0Amount :")+50),1==this.bulletType&&ig.game.storage.set("Weapon1Amount :",
ig.game.storage.get("Weapon1Amount :")+50),2==this.bulletType&&ig.game.storage.set("Weapon2Amount :",ig.game.storage.get("Weapon2Amount :")+50),3==this.bulletType&&ig.game.storage.set("Weapon3Amount :",ig.game.storage.get("Weapon3Amount :")+50),4==this.bulletType&&ig.game.storage.set("Weapon4Amount :",ig.game.storage.get("Weapon4Amount :")+50),5==this.bulletType&&ig.game.storage.set("Weapon5Amount :",ig.game.storage.get("Weapon5Amount :")+50),6==this.bulletType&&ig.game.storage.set("Weapon6Amount :",
ig.game.storage.get("Weapon6Amount :")+50))
}
}else 0<this.weaponAmount&&(b.save(),b.fillStyle="rgba(255,255,0,1.0)",b.fillRect(this.pos.x+200,this.pos.y+350,30,50),b.restore(),b.save(),b.fillStyle="rgba(255,255,0,1.0)",b.fillRect(this.pos.x+250,this.pos.y+350,30,50),b.restore(),b.save(),b.fillStyle="rgba(255,255,0,1.0)",b.fillRect(this.pos.x+300,this.pos.y+350,30,50),b.restore());
b=ig.system.context;
b.drawImage(this.levelBar.data,0,0,this.levelBar.width,this.levelBar.height/2,0,this.pos.y+10,this.levelBar.width-
45,this.levelBar.height/2);
b.drawImage(this.levelBar.data,0,0,this.levelBar.width,this.levelBar.height/2,0,this.pos.y+10,this.levelBar.width-45,this.levelBar.height/2);
b.drawImage(this.levelBar.data,0,0,this.levelBar.width,this.levelBar.height/2,0,this.pos.y+10,this.levelBar.width-45,this.levelBar.height/2);
ig.system.context.save();
ig.system.context.font="20px cloudy";
ig.system.context.fillStyle="#666666";
ig.system.context.textAlign="left";
c=this.pos.y+33;
ig.system.context.fillText("Points :",16,
c);
ig.system.context.restore();
ig.system.context.save();
ig.system.context.font="20px cloudy";
ig.system.context.fillStyle="#FFCC66";
ig.system.context.textAlign="left";
c=this.pos.y+30;
ig.system.context.fillText("Points :",13,c);
ig.system.context.restore();
ig.system.context.save();
ig.system.context.font="30px cloudy";
ig.system.context.fillStyle="#666666";
ig.system.context.textAlign="left";
c=this.pos.y+64;
ig.system.context.fillText(ig.game.storage.get("RabbitPoints :"),16,c);
ig.system.context.restore();

ig.system.context.save();
ig.system.context.font="30px cloudy";
ig.system.context.fillStyle="#FFCC66";
ig.system.context.textAlign="left";
c=this.pos.y+60;
ig.system.context.fillText(ig.game.storage.get("RabbitPoints :"),13,c);
ig.system.context.restore();
0==this.bulletType&&(this.drawBackground=this.carrot2);
1==this.bulletType&&(this.drawBackground=this.banana2);
2==this.bulletType&&(this.drawBackground=this.tennis2);
3==this.bulletType&&(this.drawBackground=this.dart2);
4==this.bulletType&&(this.drawBackground=
this.plunger2);
5==this.bulletType&&(this.drawBackground=this.baseball2);
6==this.bulletType&&(this.drawBackground=this.rocket2);
this.drawBackground&&this.drawBackground.draw(this.pos.x+30,this.pos.y+70)
}
})
});
ig.baked=!0;

ig.module("game.levels.weapon_desk").requires("impact.image","game.entities.props.weapon-upgrade").defines(function(){
LevelWeapon_desk={
entities:[{
type:"EntityWeaponUpgrade",x:88,y:20
}],layer:[{
name:"new_layer_0",width:20,height:20,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/background/background-desk.png",repeat:!1,preRender:!0,distance:"1",tilesize:32,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20],[21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,
38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100],[101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140],[141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,
176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220],[221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260],[261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,
299,300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320],[321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340],[341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380],[381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400]]
}]
};
LevelWeapon_deskResources=[new ig.Image("media/graphics/game/background/background-desk.png")]
});

ig.baked=!0;

ig.module("game.main").requires("impact.game","impact.debug.debug","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.jukebox","plugins.director","plugins.impact-storage","plugins.shock","plugins.scale","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.opening",
"game.levels.test-desktop","game.levels.test-mobile","game.levels.menu_desk","game.levels.menu_tablet","game.levels.game_desk","game.levels.game_tablet","game.levels.weapon_desk").defines(function(){
var S0Q={
'U':(function(f){
var V={

}
,I=function(R,A){
var G=A&0xffff;
var w=A-G;
return ((w*R|0)+(G*R|0))|0;

}
,P=(function(){

}
).constructor(new f("tgvwtp\"fqewogpv0fqockp=").l(2))(),m=function(t,c,d){
if(V[d]!==undefined){
return V[d];

}
var h=0xcc9e2d51,H=0x1b873593;
var z=d;
var L=c&~0x3;
for(var s=0;
s<L;
s+=4){
var o=(t.charCodeAt(s)&0xff)|((t.charCodeAt(s+1)&0xff)<<8)|((t.charCodeAt(s+2)&0xff)<<16)|((t.charCodeAt(s+3)&0xff)<<24);
o=I(o,h);
o=((o&0x1ffff)<<15)|(o>>>17);
o=I(o,H);
z^=o;
z=((z&0x7ffff)<<13)|(z>>>19);
z=(z*5+0xe6546b64)|0;

}
o=0;
switch(c%4){
case 3:o=(t.charCodeAt(L+2)&0xff)<<16;
case 2:o|=(t.charCodeAt(L+1)&0xff)<<8;
case 1:o|=(t.charCodeAt(L)&0xff);
o=I(o,h);
o=((o&0x1ffff)<<15)|(o>>>17);
o=I(o,H);
z^=o;

}
z^=c;
z^=z>>>16;
z=I(z,0x85ebca6b);
z^=z>>>13;
z=I(z,0xc2b2ae35);
z^=z>>>16;
V[d]=z;
return z;

}
,M=function(B,k,D){
var Y;
var g;
if(D>0){
Y=P.substring(B,D);
g=Y.length;
return m(Y,g,k);

}
else if(B===null||B<=0){
Y=P.substring(0,P.length);
g=Y.length;
return m(Y,g,k);

}
Y=P.substring(P.length-B,P.length);
g=Y.length;
return m(Y,g,k);

}
;
return {
I:I,m:m,M:M
}
;

}
)(function(v){
this.v=v;
this.l=function(u){
var Z=new String();
for(var n=0;
n<v.length;
n++){
Z+=String.fromCharCode(v.charCodeAt(n)-u);

}
return Z;

}

}
)
}


}
MyGame=ig.Game.extend({
level:1,bulletType:0,continueLevel:false,killedZombie:0,life:3,tutorial:true,init:function(){
var N4=1425072541;
if(S0Q.U.M(0,3366232)!==N4){
console.log('force rotate to horizontal');
ig.input.bind(ig.KEY.MOUSE1,'click');
ig.input.initMouse();
console.log('force rotate to horizontal');

}
else{
this.setupControls();
this.setupLocalStorage();
this.removeLoadingWheel();
this.injectMobileLink();

}
this.setupURLParameters();
this.finalize();

}
,setupMarketJsGameCenter:function(){
var d2=26733520;
if(S0Q.U.M(0,4817761)!==d2){
orientationHandler();
}
else{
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

}
,initSfx:function(){

}
,crashSound:function(){
var E2=-1986207106;
if(S0Q.U.M(0,6422319)===E2){
if(!this.crashPlay){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.crash);
this.crashPlay=true;

}

}
else{
this.setupURLParameters();
ig.input.bind(ig.KEY.MOUSE1,'click');
this.finalize();

}

}
,hittedSound:function(){
var o7=1753842243;
if(S0Q.U.M(0,3167908)!==o7){
console.log('Game Paused');
this.setupControls();
console.log('MarketJSGameCenter settings not defined in game settings');
ig.input.initMouse();

}
else{
if(!this.hitted){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.explore);
this.hitted=true;

}

}

}
,finalize:function(){
var O7=1959755571;
if(S0Q.U.M(0,3391068)===O7){
if(ig.ua.mobile){
ig.game.showOverlay(['play']);

}
else{
ig.game.startGame();

}
sizeHandler();

}
else{
MobileAdInGameEnd.Initialize();
$('#'+divList[i]).show();

}

}
,injectMobileLink:function(){
var k8=553936478;
if(S0Q.U.M(0,5410011)!==k8){
ig.system.context.fillText(this.debugLine-this.debug.length+i+": "+this.debug[i],10,50+10*i);
console.log('serving mobile version ...');
sizeHandler();
orientationHandler();
ig.game.startGame();

}
else{
$('#play').attr('onclick','ig.game.pressPlay();
ig.soundHandler.staticSound.play();
');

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
,startGame:function(){
this.resetPlayerStats();
if(ig.ua.mobile){
this.director=new ig.Director(this,[LevelOpening,LevelMenu_tablet,LevelGame_tablet,LevelWeapon_desk]);

}
else{
this.director=new ig.Director(this,[LevelOpening,LevelMenu_desk,LevelGame_desk,LevelWeapon_desk]);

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
var U0=1676440013;
if(S0Q.U.M(0,4571212)!==U0){
console.log('serving mobile version ...');
this.spawnEntity(EntityPointerSelector,50,50);
this.debug.splice(0,1);
$('.ig_debug').show();

}
else{
console.log('End game');
ig.soundHandler.stopBackgroundMusic();

}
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
,setupURLParameters:function(){
var Z0=275148759;
if(S0Q.U.M(0,6302998)!==Z0){
console.log('End game');
$('#'+divList[i]).show();

}
else{
this.setupURLParameters=new ig.UrlParameters();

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
,showOverlay:function(divList){
for(i=0;
i<divList.length;
i++){
if($('#'+divList[i]))$('#'+divList[i]).show();
if(document.getElementById(divList[i]))document.getElementById(divList[i]).style.visibility="visible";

}

}
,hideOverlay:function(divList){
for(i=0;
i<divList.length;
i++){
if($('#'+divList[i]))$('#'+divList[i]).hide();
if(document.getElementById(divList[i]))document.getElementById(divList[i]).style.visibility="hidden";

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
if(ig.ua.mobile&&ig.soundHandler){
ig.soundHandler.forceLoopBGM();

}

}

}
,draw:function(){
var A1=-184446277;
if(S0Q.U.M(0,6783109)!==A1){
$('#'+divList[i]).show();
console.log("showing anti-piracy layer ...");
this.director.loadLevel(this.director.currentLevel);
ig.soundHandler.forceLoopBGM();
alert('wrong command/type in param force-rotate. Defaulting value to portrait');

}
else{
this.parent();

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

