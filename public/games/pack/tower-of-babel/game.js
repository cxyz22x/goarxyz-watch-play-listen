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
function d(q,b,p){
if(p===c&&1===q.nodeType)if(p="data-"+b.replace(sc,"-$1").toLowerCase(),p=q.getAttribute(p),"string"==typeof p){
try{
p="true"===p?!0:"false"===p?!1:"null"===p?null:+p+""===p?+p:tc.test(p)?e.parseJSON(p):p
}catch(B){

}e.data(q,b,p)
}else p=c;
return p
}function f(q){
for(var b in q)if(!("data"===b&&e.isEmptyObject(q[b]))&&"toJSON"!==b)return!1;
return!0
}function g(){
return!1
}function n(){
return!0
}function v(q){
return!q||!q.parentNode||11===q.parentNode.nodeType
}function A(q,
b){
do q=q[b];
while(q&&1!==q.nodeType);
return q
}function t(q,b,p){
b=b||0;
if(e.isFunction(b))return e.grep(q,function(q,c){
return!!b.call(q,c,q)===p
});
if(b.nodeType)return e.grep(q,function(q){
return q===b===p
});
if("string"==typeof b){
var c=e.grep(q,function(q){
return 1===q.nodeType
});
if(uc.test(b))return e.filter(b,c,!p);
b=e.filter(b,c)
}return e.grep(q,function(q){
return 0<=e.inArray(q,b)===p
})
}function x(q){
var b=wb.split("|");
q=q.createDocumentFragment();
if(q.createElement)for(;
b.length;
)q.createElement(b.pop());

return q
}function z(q,b){
if(1===b.nodeType&&e.hasData(q)){
var p,c,d;
c=e._data(q);
var s=e._data(b,c),m=c.events;
if(m)for(p in delete s.handle,s.events={

},m){
c=0;
for(d=m[p].length;
c<d;
c++)e.event.add(b,p,m[p][c])
}s.data&&(s.data=e.extend({

},s.data))
}
}function l(q,b){
var p;
1===b.nodeType&&(b.clearAttributes&&b.clearAttributes(),b.mergeAttributes&&b.mergeAttributes(q),p=b.nodeName.toLowerCase(),"object"===p?(b.parentNode&&(b.outerHTML=q.outerHTML),e.support.html5Clone&&q.innerHTML&&!e.trim(b.innerHTML)&&
(b.innerHTML=q.innerHTML)):"input"===p&&xb.test(q.type)?(b.defaultChecked=b.checked=q.checked,b.value!==q.value&&(b.value=q.value)):"option"===p?b.selected=q.defaultSelected:"input"===p||"textarea"===p?b.defaultValue=q.defaultValue:"script"===p&&b.text!==q.text&&(b.text=q.text),b.removeAttribute(e.expando))
}function r(q){
return"undefined"!=typeof q.getElementsByTagName?q.getElementsByTagName("*"):"undefined"!=typeof q.querySelectorAll?q.querySelectorAll("*"):[]
}function u(q){
xb.test(q.type)&&(q.defaultChecked=
q.checked)
}function y(q,b){
if(b in q)return b;
for(var p=b.charAt(0).toUpperCase()+b.slice(1),c=b,e=yb.length;
e--;
)if(b=yb[e]+p,b in q)return b;
return c
}function M(q,b){
return q=b||q,"none"===e.css(q,"display")||!e.contains(q.ownerDocument,q)
}function L(q,b){
for(var p,c,d=[],s=0,m=q.length;
s<m;
s++)p=q[s],p.style&&(d[s]=e._data(p,"olddisplay"),b?(!d[s]&&"none"===p.style.display&&(p.style.display=""),""===p.style.display&&M(p)&&(d[s]=e._data(p,"olddisplay",J(p.nodeName)))):(c=Q(p,"display"),!d[s]&&"none"!==
c&&e._data(p,"olddisplay",c)));
for(s=0;
s<m;
s++)if(p=q[s],p.style&&(!b||"none"===p.style.display||""===p.style.display))p.style.display=b?d[s]||"":"none";
return q
}function E(q,b,p){
return(q=vc.exec(b))?Math.max(0,q[1]-(p||0))+(q[2]||"px"):b
}function Xa(q,b,p,c){
b=p===(c?"border":"content")?4:"width"===b?1:0;
for(var d=0;
4>b;
b+=2)"margin"===p&&(d+=e.css(q,p+ea[b],!0)),c?("content"===p&&(d-=parseFloat(Q(q,"padding"+ea[b]))||0),"margin"!==p&&(d-=parseFloat(Q(q,"border"+ea[b]+"Width"))||0)):(d+=parseFloat(Q(q,
"padding"+ea[b]))||0,"padding"!==p&&(d+=parseFloat(Q(q,"border"+ea[b]+"Width"))||0));
return d
}function K(q,b,p){
var c="width"===b?q.offsetWidth:q.offsetHeight,d=!0,s=e.support.boxSizing&&"border-box"===e.css(q,"boxSizing");
if(0>=c||null==c){
c=Q(q,b);
if(0>c||null==c)c=q.style[b];
if(ya.test(c))return c;
d=s&&(e.support.boxSizingReliable||c===q.style[b]);
c=parseFloat(c)||0
}return c+Xa(q,b,p||(s?"border":"content"),d)+"px"
}function J(q){
if(Ya[q])return Ya[q];
var b=e("<"+q+">").appendTo(C.body),p=b.css("display");

b.remove();
if("none"===p||""===p){
la=C.body.appendChild(la||e.extend(C.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!ma||!la.createElement)ma=(la.contentWindow||la.contentDocument).document,ma.write("<!doctype html><html><body>"),ma.close();
b=ma.body.appendChild(ma.createElement(q));
p=Q(b,"display");
C.body.removeChild(la)
}return Ya[q]=p,p
}function P(q,b,p,c){
var d;
if(e.isArray(b))e.each(b,function(b,j){
p||wc.test(q)?c(q,j):P(q+"["+("object"==typeof j?b:"")+"]",j,p,c)
});
else if(!p&&
"object"===e.type(b))for(d in b)P(q+"["+d+"]",b[d],p,c);
else c(q,b)
}function za(b){
return function(j,c){
"string"!=typeof j&&(c=j,j="*");
var B,d,s=j.toLowerCase().split(fa),m=0,l=s.length;
if(e.isFunction(c))for(;
m<l;
m++)B=s[m],(d=/^\+/.test(B))&&(B=B.substr(1)||"*"),B=b[B]=b[B]||[],B[d?"unshift":"push"](c)
}
}function na(b,j,p,e,d,s){
d=d||j.dataTypes[0];
s=s||{

};
s[d]=!0;
var m;
d=b[d];
for(var l=0,f=d?d.length:0,g=b===Za;
l<f&&(g||!m);
l++)m=d[l](j,p,e),"string"==typeof m&&(!g||s[m]?m=c:(j.dataTypes.unshift(m),
m=na(b,j,p,e,m,s)));
return(g||!m)&&!s["*"]&&(m=na(b,j,p,e,"*",s)),m
}function sa(b,j){
var p,B,d=e.ajaxSettings.flatOptions||{

};
for(p in j)j[p]!==c&&((d[p]?b:B||(B={

}))[p]=j[p]);
B&&e.extend(!0,b,B)
}function zb(){
try{
return new b.XMLHttpRequest
}catch(q){

}
}function Ab(){
return setTimeout(function(){
Aa=c
},0),Aa=e.now()
}function Bb(b,j,c){
var B,d=0,s=Ba.length,m=e.Deferred().always(function(){
delete l.elem
}),l=function(){
for(var j=Aa||Ab(),j=Math.max(0,f.startTime+f.duration-j),c=1-(j/f.duration||0),p=
0,e=f.tweens.length;
p<e;
p++)f.tweens[p].run(c);
return m.notifyWith(b,[f,c,j]),1>c&&e?j:(m.resolveWith(b,[f]),!1)
},f=m.promise({
elem:b,props:e.extend({

},j),opts:e.extend(!0,{
specialEasing:{

}
},c),originalProperties:j,originalOptions:c,startTime:Aa||Ab(),duration:c.duration,tweens:[],createTween:function(j,c){
var p=e.Tween(b,f.opts,j,c,f.opts.specialEasing[j]||f.opts.easing);
return f.tweens.push(p),p
},stop:function(j){
for(var c=0,p=j?f.tweens.length:0;
c<p;
c++)f.tweens[c].run(1);
return j?m.resolveWith(b,
[f,j]):m.rejectWith(b,[f,j]),this
}
});
j=f.props;
c=f.opts.specialEasing;
var g,r,u,t;
for(B in j)if(g=e.camelCase(B),r=c[g],u=j[B],e.isArray(u)&&(r=u[1],u=j[B]=u[0]),B!==g&&(j[g]=u,delete j[B]),(t=e.cssHooks[g])&&"expand"in t)for(B in u=t.expand(u),delete j[g],u)B in j||(j[B]=u[B],c[B]=r);
else c[g]=r;
for(;
d<s;
d++)if(B=Ba[d].call(f,b,j,f.opts))return B;
var n=f;
e.each(j,function(b,q){
for(var j=(ta[b]||[]).concat(ta["*"]),c=0,p=j.length;
c<p&&!j[c].call(n,b,q);
c++);

});
return e.isFunction(f.opts.start)&&f.opts.start.call(b,
f),e.fx.timer(e.extend(l,{
anim:f,queue:f.opts.queue,elem:b
})),f.progress(f.opts.progress).done(f.opts.done,f.opts.complete).fail(f.opts.fail).always(f.opts.always)
}function S(b,j,c,e,d){
return new S.prototype.init(b,j,c,e,d)
}function Ca(b,j){
var c,e={
height:b
},d=0;
for(j=j?1:0;
4>d;
d+=2-j)c=ea[d],e["margin"+c]=e["padding"+c]=b;
return j&&(e.opacity=e.width=b),e
}function Cb(b){
return e.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var Db,Da,C=b.document,yc=b.location,zc=b.navigator,Ac=
b.jQuery,Bc=b.$,Eb=Array.prototype.push,Z=Array.prototype.slice,Fb=Array.prototype.indexOf,Cc=Object.prototype.toString,$a=Object.prototype.hasOwnProperty,ab=String.prototype.trim,e=function(b,j){
return new e.fn.init(b,j,Db)
},Ea=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Dc=/\S/,fa=/\s+/,Ec=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Fc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Gb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Gc=/^[\],:{

}\s]*$/,Hc=/(?:^|:|,)(?:\s*\[)+/g,Ic=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,Jc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,
Kc=/^-ms-/,Lc=/-([\da-z])/gi,Mc=function(b,j){
return(j+"").toUpperCase()
},Fa=function(){
C.addEventListener?(C.removeEventListener("DOMContentLoaded",Fa,!1),e.ready()):"complete"===C.readyState&&(C.detachEvent("onreadystatechange",Fa),e.ready())
},Hb={

};
e.fn=e.prototype={
constructor:e,init:function(b,j,p){
var B,d;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&">"===b.charAt(b.length-1)&&3<=b.length?B=[null,b,null]:B=Fc.exec(b);

if(B&&(B[1]||!j)){
if(B[1])return j=j instanceof e?j[0]:j,d=j&&j.nodeType?j.ownerDocument||j:C,b=e.parseHTML(B[1],d,!0),Gb.test(B[1])&&e.isPlainObject(j)&&this.attr.call(b,j,!0),e.merge(this,b);
if((j=C.getElementById(B[2]))&&j.parentNode){
if(j.id!==B[2])return p.find(b);
this.length=1;
this[0]=j
}return this.context=C,this.selector=b,this
}return!j||j.jquery?(j||p).find(b):this.constructor(j).find(b)
}return e.isFunction(b)?p.ready(b):(b.selector!==c&&(this.selector=b.selector,this.context=b.context),e.makeArray(b,
this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return Z.call(this)
},get:function(b){
return null==b?this.toArray():0>b?this[this.length+b]:this[b]
},pushStack:function(b,j,c){
b=e.merge(this.constructor(),b);
return b.prevObject=this,b.context=this.context,"find"===j?b.selector=this.selector+(this.selector?" ":"")+c:j&&(b.selector=this.selector+"."+j+"("+c+")"),b
},each:function(b,j){
return e.each(this,b,j)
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
return this.pushStack(e.map(this,function(j,c){
return b.call(j,c,j)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Eb,sort:[].sort,splice:[].splice
};
e.fn.init.prototype=e.fn;
e.extend=e.fn.extend=function(){
var b,j,
p,B,d,s,m=arguments[0]||{

},l=1,f=arguments.length,g=!1;
"boolean"==typeof m&&(g=m,m=arguments[1]||{

},l=2);
"object"!=typeof m&&!e.isFunction(m)&&(m={

});
for(f===l&&(m=this,--l);
l<f;
l++)if(null!=(b=arguments[l]))for(j in b)p=m[j],B=b[j],m!==B&&(g&&B&&(e.isPlainObject(B)||(d=e.isArray(B)))?(d?(d=!1,s=p&&e.isArray(p)?p:[]):s=p&&e.isPlainObject(p)?p:{

},m[j]=e.extend(g,s,B)):B!==c&&(m[j]=B));
return m
};
e.extend({
noConflict:function(q){
return b.$===e&&(b.$=Bc),q&&b.jQuery===e&&(b.jQuery=Ac),e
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
}catch(j){
return!1
}for(var p in b);
return p===c||$a.call(b,p)
},isEmptyObject:function(b){
for(var j in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,j,c){
var B;
return!b||"string"!=typeof b?null:("boolean"==typeof j&&(c=j,j=0),j=j||C,(B=
Gb.exec(b))?[j.createElement(B[1])]:(B=e.buildFragment([b],j,c?null:[]),e.merge([],(B.cacheable?e.clone(B.fragment):B.fragment).childNodes)))
},parseJSON:function(q){
if(!q||"string"!=typeof q)return null;
q=e.trim(q);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(q);
if(Gc.test(q.replace(Ic,"@").replace(Jc,"]").replace(Hc,"")))return(new Function("return "+q))();
e.error("Invalid JSON: "+q)
},parseXML:function(q){
var j,p;
if(!q||"string"!=typeof q)return null;
try{
b.DOMParser?(p=new DOMParser,j=p.parseFromString(q,
"text/xml")):(j=new ActiveXObject("Microsoft.XMLDOM"),j.async="false",j.loadXML(q))
}catch(B){
j=c
}return(!j||!j.documentElement||j.getElementsByTagName("parsererror").length)&&e.error("Invalid XML: "+q),j
},noop:function(){

},globalEval:function(q){
q&&Dc.test(q)&&(b.execScript||function(q){
b.eval.call(b,q)
})(q)
},camelCase:function(b){
return b.replace(Kc,"ms-").replace(Lc,Mc)
},nodeName:function(b,j){
return b.nodeName&&b.nodeName.toLowerCase()===j.toLowerCase()
},each:function(b,j,p){
var B,d=0,s=b.length,
m=s===c||e.isFunction(b);
if(p)if(m)for(B in b){
if(!1===j.apply(b[B],p))break
}else for(;
d<s&&!1!==j.apply(b[d++],p);
);
else if(m)for(B in b){
if(!1===j.call(b[B],B,b[B]))break
}else for(;
d<s&&!1!==j.call(b[d],d,b[d++]);
);
return b
},trim:ab&&!ab.call("\ufeff\u00a0")?function(b){
return null==b?"":ab.call(b)
}:function(b){
return null==b?"":(b+"").replace(Ec,"")
},makeArray:function(b,j){
var c,B=j||[];
return null!=b&&(c=e.type(b),null==b.length||"string"===c||"function"===c||"regexp"===c||e.isWindow(b)?Eb.call(B,
b):e.merge(B,b)),B
},inArray:function(b,j,c){
var e;
if(j){
if(Fb)return Fb.call(j,b,c);
e=j.length;
for(c=c?0>c?Math.max(0,e+c):c:0;
c<e;
c++)if(c in j&&j[c]===b)return c
}return-1
},merge:function(b,j){
var p=j.length,e=b.length,d=0;
if("number"==typeof p)for(;
d<p;
d++)b[e++]=j[d];
else for(;
j[d]!==c;
)b[e++]=j[d++];
return b.length=e,b
},grep:function(b,j,c){
var e,d=[],s=0,m=b.length;
for(c=!!c;
s<m;
s++)e=!!j(b[s],s),c!==e&&d.push(b[s]);
return d
},map:function(b,j,p){
var B,d,s=[],m=0,l=b.length;
if(b instanceof e||
l!==c&&"number"==typeof l&&(0<l&&b[0]&&b[l-1]||0===l||e.isArray(b)))for(;
m<l;
m++)B=j(b[m],m,p),null!=B&&(s[s.length]=B);
else for(d in b)B=j(b[d],d,p),null!=B&&(s[s.length]=B);
return s.concat.apply([],s)
},guid:1,proxy:function(b,j){
var p,B,d;
return"string"==typeof j&&(p=b[j],j=b,b=p),e.isFunction(b)?(B=Z.call(arguments,2),d=function(){
return b.apply(j,B.concat(Z.call(arguments)))
},d.guid=b.guid=b.guid||e.guid++,d):c
},access:function(b,j,p,d,D,s,m){
var l,f=null==p,g=0,r=b.length;
if(p&&"object"==typeof p){
for(g in p)e.access(b,
j,g,p[g],1,s,d);
D=1
}else if(d!==c){
l=m===c&&e.isFunction(d);
f&&(l?(l=j,j=function(b,q,j){
return l.call(e(b),j)
}):(j.call(b,d),j=null));
if(j)for(;
g<r;
g++)j(b[g],p,l?d.call(b[g],g,j(b[g],p)):d,m);
D=1
}return D?b:f?j.call(b):r?j(b[0],p):s
},now:function(){
return(new Date).getTime()
}
});
e.ready.promise=function(q){
if(!Da)if(Da=e.Deferred(),"complete"===C.readyState)setTimeout(e.ready,1);
else if(C.addEventListener)C.addEventListener("DOMContentLoaded",Fa,!1),b.addEventListener("load",e.ready,!1);
else{
C.attachEvent("onreadystatechange",
Fa);
b.attachEvent("onload",e.ready);
var j=!1;
try{
j=null==b.frameElement&&C.documentElement
}catch(c){

}j&&j.doScroll&&function D(){
if(!e.isReady){
try{
j.doScroll("left")
}catch(b){
return setTimeout(D,50)
}e.ready()
}
}()
}return Da.promise(q)
};
e.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,j){
Hb["[object "+j+"]"]=j.toLowerCase()
});
Db=e(C);
var Ib={

};
e.Callbacks=function(b){
var j;
if("string"==typeof b){
if(!(j=Ib[b])){
j=b;
var p=Ib[j]={

};
j=(e.each(j.split(fa),function(b,
q){
p[q]=!0
}),p)
}
}else j=e.extend({

},b);
b=j;
var d,D,s,m,l,f,g=[],r=!b.once&&[],u=function(j){
d=b.memory&&j;
D=!0;
f=m||0;
m=0;
l=g.length;
for(s=!0;
g&&f<l;
f++)if(!1===g[f].apply(j[0],j[1])&&b.stopOnFalse){
d=!1;
break
}s=!1;
g&&(r?r.length&&u(r.shift()):d?g=[]:t.disable())
},t={
add:function(){
if(g){
var j=g.length;
(function xc(j){
e.each(j,function(j,c){
var p=e.type(c);
"function"===p&&(!b.unique||!t.has(c))?g.push(c):c&&c.length&&"string"!==p&&xc(c)
})
})(arguments);
s?l=g.length:d&&(m=j,u(d))
}return this
},remove:function(){
return g&&
e.each(arguments,function(b,q){
for(var j;
-1<(j=e.inArray(q,g,j));
)g.splice(j,1),s&&(j<=l&&l--,j<=f&&f--)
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
return r=c,d||t.disable(),this
},locked:function(){
return!r
},fireWith:function(b,q){
return q=q||[],q=[b,q.slice?q.slice():q],g&&(!D||r)&&(s?r.push(q):u(q)),this
},fire:function(){
return t.fireWith(this,arguments),this
},fired:function(){
return!!D
}
};

return t
};
e.extend({
Deferred:function(b){
var j=[["resolve","done",e.Callbacks("once memory"),"resolved"],["reject","fail",e.Callbacks("once memory"),"rejected"],["notify","progress",e.Callbacks("memory")]],c="pending",d={
state:function(){
return c
},always:function(){
return D.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return e.Deferred(function(q){
e.each(j,function(j,c){
var p=c[0],d=b[j];
D[c[1]](e.isFunction(d)?function(){
var b=d.apply(this,arguments);
b&&e.isFunction(b.promise)?
b.promise().done(q.resolve).fail(q.reject).progress(q.notify):q[p+"With"](this===D?q:this,[b])
}:q[p])
});
b=null
}).promise()
},promise:function(b){
return null!=b?e.extend(b,d):d
}
},D={

};
return d.pipe=d.then,e.each(j,function(b,q){
var e=q[2],l=q[3];
d[q[1]]=e.add;
l&&e.add(function(){
c=l
},j[b^1][2].disable,j[2][2].lock);
D[q[0]]=e.fire;
D[q[0]+"With"]=e.fireWith
}),d.promise(D),b&&b.call(D,D),D
},when:function(b){
var j=0,c=Z.call(arguments),d=c.length,D=1!==d||b&&e.isFunction(b.promise)?d:0,s=1===D?b:e.Deferred(),
m=function(b,q,j){
return function(c){
q[b]=this;
j[b]=1<arguments.length?Z.call(arguments):c;
j===l?s.notifyWith(q,j):--D||s.resolveWith(q,j)
}
},l,f,g;
if(1<d){
l=Array(d);
f=Array(d);
for(g=Array(d);
j<d;
j++)c[j]&&e.isFunction(c[j].promise)?c[j].promise().done(m(j,g,c)).fail(s.reject).progress(m(j,f,l)):--D
}return D||s.resolveWith(g,c),s.promise()
}
});
var Nc=e,bb,O,Ga,ga,Ha,Ia,T,ha,Ja,cb,ua,Jb,I=C.createElement("div");
I.setAttribute("className","t");
I.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";

Ga=I.getElementsByTagName("*");
ga=I.getElementsByTagName("a")[0];
ga.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Ga||!Ga.length)bb={

};
else{
Ha=C.createElement("select");
Ia=Ha.appendChild(C.createElement("option"));
T=I.getElementsByTagName("input")[0];
O={
leadingWhitespace:3===I.firstChild.nodeType,tbody:!I.getElementsByTagName("tbody").length,htmlSerialize:!!I.getElementsByTagName("link").length,style:/top/.test(ga.getAttribute("style")),hrefNormalized:"/a"===ga.getAttribute("href"),opacity:/^0.5/.test(ga.style.opacity),
cssFloat:!!ga.style.cssFloat,checkOn:"on"===T.value,optSelected:Ia.selected,getSetAttribute:"t"!==I.className,enctype:!!C.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==C.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===C.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
T.checked=!0;
O.noCloneChecked=T.cloneNode(!0).checked;

Ha.disabled=!0;
O.optDisabled=!Ia.disabled;
try{
delete I.test
}catch(Pd){
O.deleteExpando=!1
}!I.addEventListener&&I.attachEvent&&I.fireEvent&&(I.attachEvent("onclick",Jb=function(){
O.noCloneEvent=!1
}),I.cloneNode(!0).fireEvent("onclick"),I.detachEvent("onclick",Jb));
T=C.createElement("input");
T.value="t";
T.setAttribute("type","radio");
O.radioValue="t"===T.value;
T.setAttribute("checked","checked");
T.setAttribute("name","t");
I.appendChild(T);
ha=C.createDocumentFragment();
ha.appendChild(I.lastChild);
O.checkClone=
ha.cloneNode(!0).cloneNode(!0).lastChild.checked;
O.appendChecked=T.checked;
ha.removeChild(T);
ha.appendChild(I);
if(I.attachEvent)for(cb in{
submit:!0,change:!0,focusin:!0
})Ja="on"+cb,(ua=Ja in I)||(I.setAttribute(Ja,"return;
"),ua="function"==typeof I[Ja]),O[cb+"Bubbles"]=ua;
bb=(e(function(){
var q,j,c,e,d=C.getElementsByTagName("body")[0];
d&&(q=C.createElement("div"),q.style.cssText="visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",d.insertBefore(q,d.firstChild),j=C.createElement("div"),
q.appendChild(j),j.innerHTML="<table><tr><td></td><td>t</td></tr></table>",c=j.getElementsByTagName("td"),c[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",ua=0===c[0].offsetHeight,c[0].style.display="",c[1].style.display="none",O.reliableHiddenOffsets=ua&&0===c[0].offsetHeight,j.innerHTML="",j.style.cssText="box-sizing:border-box;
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
4===j.offsetWidth,O.doesNotIncludeMarginInBodyOffset=1!==d.offsetTop,b.getComputedStyle&&(O.pixelPosition="1%"!==(b.getComputedStyle(j,null)||{

}).top,O.boxSizingReliable="4px"===(b.getComputedStyle(j,null)||{
width:"4px"
}).width,e=C.createElement("div"),e.style.cssText=j.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",e.style.marginRight=e.style.width="0",j.style.width="1px",j.appendChild(e),O.reliableMarginRight=!parseFloat((b.getComputedStyle(e,null)||{

}).marginRight)),
"undefined"!=typeof j.style.zoom&&(j.innerHTML="",j.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",O.inlineBlockNeedsLayout=3===j.offsetWidth,j.style.display="block",j.style.overflow="visible",j.innerHTML="<div></div>",j.firstChild.style.width="5px",O.shrinkWrapBlocks=3!==j.offsetWidth,q.style.zoom=1),d.removeChild(q))
}),ha.removeChild(I),Ga=ga=Ha=Ia=T=ha=I=null,O)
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
},data:function(b,j,p,d){
if(e.acceptData(b)){
var D,s,m=e.expando,l="string"==typeof j,f=b.nodeType,g=f?e.cache:b,r=f?b[m]:b[m]&&m;
if(r&&g[r]&&(d||g[r].data)||!(l&&p===c)){
r||(f?b[m]=r=e.deletedIds.pop()||e.guid++:r=m);
g[r]||(g[r]={

},
f||(g[r].toJSON=e.noop));
if("object"==typeof j||"function"==typeof j)d?g[r]=e.extend(g[r],j):g[r].data=e.extend(g[r].data,j);
return D=g[r],d||(D.data||(D.data={

}),D=D.data),p!==c&&(D[e.camelCase(j)]=p),l?(s=D[j],null==s&&(s=D[e.camelCase(j)])):s=D,s
}
}
},removeData:function(b,j,c){
if(e.acceptData(b)){
var d,D,s,m=b.nodeType,l=m?e.cache:b,g=m?b[e.expando]:e.expando;
if(l[g]){
if(j&&(d=c?l[g]:l[g].data)){
e.isArray(j)||(j in d?j=[j]:(j=e.camelCase(j),j in d?j=[j]:j=j.split(" ")));
D=0;
for(s=j.length;
D<s;
D++)delete d[j[D]];

if(!(c?f:e.isEmptyObject)(d))return
}if(c||!(delete l[g].data,!f(l[g])))m?e.cleanData([b],!0):e.support.deleteExpando||l!=l.window?delete l[g]:l[g]=null
}
}
},_data:function(b,j,c){
return e.data(b,j,c,!0)
},acceptData:function(b){
var j=b.nodeName&&e.noData[b.nodeName.toLowerCase()];
return!j||!0!==j&&b.getAttribute("classid")===j
}
});
e.fn.extend({
data:function(b,j){
var p,B,D,s,m,l=this[0],f=0,g=null;
if(b===c){
if(this.length&&(g=e.data(l),1===l.nodeType&&!e._data(l,"parsedAttrs"))){
D=l.attributes;
for(m=D.length;
f<
m;
f++)s=D[f].name,s.indexOf("data-")||(s=e.camelCase(s.substring(5)),d(l,s,g[s]));
e._data(l,"parsedAttrs",!0)
}return g
}return"object"==typeof b?this.each(function(){
e.data(this,b)
}):(p=b.split(".",2),p[1]=p[1]?"."+p[1]:"",B=p[1]+"!",e.access(this,function(j){
if(j===c)return g=this.triggerHandler("getData"+B,[p[0]]),g===c&&l&&(g=e.data(l,b),g=d(l,b,g)),g===c&&p[1]?this.data(p[0]):g;
p[1]=j;
this.each(function(){
var c=e(this);
c.triggerHandler("setData"+B,p);
e.data(this,b,j);
c.triggerHandler("changeData"+
B,p)
})
},null,j,1<arguments.length,null,!1))
},removeData:function(b){
return this.each(function(){
e.removeData(this,b)
})
}
});
e.extend({
queue:function(b,j,c){
var d;
if(b)return j=(j||"fx")+"queue",d=e._data(b,j),c&&(!d||e.isArray(c)?d=e._data(b,j,e.makeArray(c)):d.push(c)),d||[]
},dequeue:function(b,j){
j=j||"fx";
var c=e.queue(b,j),d=c.length,D=c.shift(),s=e._queueHooks(b,j),m=function(){
e.dequeue(b,j)
};
"inprogress"===D&&(D=c.shift(),d--);
D&&("fx"===j&&c.unshift("inprogress"),delete s.stop,D.call(b,m,s));

!d&&s&&s.empty.fire()
},_queueHooks:function(b,j){
var c=j+"queueHooks";
return e._data(b,c)||e._data(b,c,{
empty:e.Callbacks("once memory").add(function(){
e.removeData(b,j+"queue",!0);
e.removeData(b,c,!0)
})
})
}
});
e.fn.extend({
queue:function(b,j){
var p=2;
return"string"!=typeof b&&(j=b,b="fx",p--),arguments.length<p?e.queue(this[0],b):j===c?this:this.each(function(){
var c=e.queue(this,b,j);
e._queueHooks(this,b);
"fx"===b&&"inprogress"!==c[0]&&e.dequeue(this,b)
})
},dequeue:function(b){
return this.each(function(){
e.dequeue(this,
b)
})
},delay:function(b,j){
return b=e.fx?e.fx.speeds[b]||b:b,j=j||"fx",this.queue(j,function(j,c){
var e=setTimeout(j,b);
c.stop=function(){
clearTimeout(e)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,j){
var p,d=1,D=e.Deferred(),s=this,m=this.length,l=function(){
--d||D.resolveWith(s,[s])
};
"string"!=typeof b&&(j=b,b=c);
for(b=b||"fx";
m--;
)(p=e._data(s[m],b+"queueHooks"))&&p.empty&&(d++,p.empty.add(l));
return l(),D.promise(j)
}
});
var ba,Kb,Lb,Mb=/[\t\r\n]/g,Oc=/\r/g,Pc=/^(?:button|input)$/i,
Qc=/^(?:button|input|object|select|textarea)$/i,Rc=/^a(?:rea|)$/i,Nb=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Ob=e.support.getSetAttribute;
e.fn.extend({
attr:function(b,j){
return e.access(this,e.attr,b,j,1<arguments.length)
},removeAttr:function(b){
return this.each(function(){
e.removeAttr(this,b)
})
},prop:function(b,j){
return e.access(this,e.prop,b,j,1<arguments.length)
},removeProp:function(b){
return b=e.propFix[b]||
b,this.each(function(){
try{
this[b]=c,delete this[b]
}catch(j){

}
})
},addClass:function(b){
var j,c,d,D,s,m,l;
if(e.isFunction(b))return this.each(function(j){
e(this).addClass(b.call(this,j,this.className))
});
if(b&&"string"==typeof b){
j=b.split(fa);
c=0;
for(d=this.length;
c<d;
c++)if(D=this[c],1===D.nodeType)if(!D.className&&1===j.length)D.className=b;
else{
s=" "+D.className+" ";
m=0;
for(l=j.length;
m<l;
m++)0>s.indexOf(" "+j[m]+" ")&&(s+=j[m]+" ");
D.className=e.trim(s)
}
}return this
},removeClass:function(b){
var j,
p,d,l,s,m,f;
if(e.isFunction(b))return this.each(function(j){
e(this).removeClass(b.call(this,j,this.className))
});
if(b&&"string"==typeof b||b===c){
j=(b||"").split(fa);
m=0;
for(f=this.length;
m<f;
m++)if(d=this[m],1===d.nodeType&&d.className){
p=(" "+d.className+" ").replace(Mb," ");
l=0;
for(s=j.length;
l<s;
l++)for(;
0<=p.indexOf(" "+j[l]+" ");
)p=p.replace(" "+j[l]+" "," ");
d.className=b?e.trim(p):""
}
}return this
},toggleClass:function(b,j){
var c=typeof b,d="boolean"==typeof j;
return e.isFunction(b)?this.each(function(c){
e(this).toggleClass(b.call(this,
c,this.className,j),j)
}):this.each(function(){
if("string"===c)for(var l,s=0,m=e(this),f=j,g=b.split(fa);
l=g[s++];
)f=d?f:!m.hasClass(l),m[f?"addClass":"removeClass"](l);
else if("undefined"===c||"boolean"===c)this.className&&e._data(this,"__className__",this.className),this.className=this.className||!1===b?"":e._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var j=0,c=this.length;
j<c;
j++)if(1===this[j].nodeType&&0<=(" "+this[j].className+" ").replace(Mb," ").indexOf(b))return!0;

return!1
},val:function(b){
var j,p,d,l=this[0];
if(arguments.length)return d=e.isFunction(b),this.each(function(p){
var m,l=e(this);
if(1===this.nodeType&&(d?m=b.call(this,p,l.val()):m=b,null==m?m="":"number"==typeof m?m+="":e.isArray(m)&&(m=e.map(m,function(b){
return null==b?"":b+""
})),j=e.valHooks[this.type]||e.valHooks[this.nodeName.toLowerCase()],!j||!("set"in j)||j.set(this,m,"value")===c))this.value=m
});
if(l)return j=e.valHooks[l.type]||e.valHooks[l.nodeName.toLowerCase()],j&&"get"in j&&(p=j.get(l,
"value"))!==c?p:(p=l.value,"string"==typeof p?p.replace(Oc,""):null==p?"":p)
}
});
e.extend({
valHooks:{
option:{
get:function(b){
var j=b.attributes.value;
return!j||j.specified?b.value:b.text
}
},select:{
get:function(b){
var j,c,d=b.selectedIndex,l=[],s=b.options,m="select-one"===b.type;
if(0>d)return null;
b=m?d:0;
for(c=m?d+1:s.length;
b<c;
b++)if(j=s[b],j.selected&&(e.support.optDisabled?!j.disabled:null===j.getAttribute("disabled"))&&(!j.parentNode.disabled||!e.nodeName(j.parentNode,"optgroup"))){
j=e(j).val();

if(m)return j;
l.push(j)
}return m&&!l.length&&s.length?e(s[d]).val():l
},set:function(b,j){
var c=e.makeArray(j);
return e(b).find("option").each(function(){
this.selected=0<=e.inArray(e(this).val(),c)
}),c.length||(b.selectedIndex=-1),c
}
}
},attrFn:{

},attr:function(b,j,p,d){
var l,s,m=b.nodeType;
if(b&&!(3===m||8===m||2===m)){
if(d&&e.isFunction(e.fn[j]))return e(b)[j](p);
if("undefined"==typeof b.getAttribute)return e.prop(b,j,p);
(d=1!==m||!e.isXMLDoc(b))&&(j=j.toLowerCase(),s=e.attrHooks[j]||(Nb.test(j)?Kb:
ba));
if(p!==c){
if(null===p){
e.removeAttr(b,j);
return
}return s&&"set"in s&&d&&(l=s.set(b,p,j))!==c?l:(b.setAttribute(j,p+""),p)
}return s&&"get"in s&&d&&null!==(l=s.get(b,j))?l:(l=b.getAttribute(j),null===l?c:l)
}
},removeAttr:function(b,j){
var c,d,l,s,m=0;
if(j&&1===b.nodeType)for(d=j.split(fa);
m<d.length;
m++)(l=d[m])&&(c=e.propFix[l]||l,s=Nb.test(l),s||e.attr(b,l,""),b.removeAttribute(Ob?l:c),s&&c in b&&(b[c]=!1))
},attrHooks:{
type:{
set:function(b,j){
if(Pc.test(b.nodeName)&&b.parentNode)e.error("type property can't be changed");

else if(!e.support.radioValue&&"radio"===j&&e.nodeName(b,"input")){
var c=b.value;
return b.setAttribute("type",j),c&&(b.value=c),j
}
}
},value:{
get:function(b,j){
return ba&&e.nodeName(b,"button")?ba.get(b,j):j in b?b.value:null
},set:function(b,j,c){
if(ba&&e.nodeName(b,"button"))return ba.set(b,j,c);
b.value=j
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",
usemap:"useMap",frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,j,p){
var d,l,s,m=b.nodeType;
if(b&&!(3===m||8===m||2===m))return s=1!==m||!e.isXMLDoc(b),s&&(j=e.propFix[j]||j,l=e.propHooks[j]),p!==c?l&&"set"in l&&(d=l.set(b,p,j))!==c?d:b[j]=p:l&&"get"in l&&null!==(d=l.get(b,j))?d:b[j]
},propHooks:{
tabIndex:{
get:function(b){
var j=b.getAttributeNode("tabindex");
return j&&j.specified?parseInt(j.value,10):Qc.test(b.nodeName)||Rc.test(b.nodeName)&&b.href?0:c
}
}
}
});
Kb={
get:function(b,
j){
var p,d=e.prop(b,j);
return!0===d||"boolean"!=typeof d&&(p=b.getAttributeNode(j))&&!1!==p.nodeValue?j.toLowerCase():c
},set:function(b,j,c){
var d;
return!1===j?e.removeAttr(b,c):(d=e.propFix[c]||c,d in b&&(b[d]=!0),b.setAttribute(c,c.toLowerCase())),c
}
};
Ob||(Lb={
name:!0,id:!0,coords:!0
},ba=e.valHooks.button={
get:function(b,j){
var e;
return e=b.getAttributeNode(j),e&&(Lb[j]?""!==e.value:e.specified)?e.value:c
},set:function(b,j,c){
var e=b.getAttributeNode(c);
return e||(e=C.createAttribute(c),b.setAttributeNode(e)),
e.value=j+""
}
},e.each(["width","height"],function(b,j){
e.attrHooks[j]=e.extend(e.attrHooks[j],{
set:function(b,q){
if(""===q)return b.setAttribute(j,"auto"),q
}
})
}),e.attrHooks.contenteditable={
get:ba.get,set:function(b,j,c){
""===j&&(j="false");
ba.set(b,j,c)
}
});
e.support.hrefNormalized||e.each(["href","src","width","height"],function(b,j){
e.attrHooks[j]=e.extend(e.attrHooks[j],{
get:function(b){
b=b.getAttribute(j,2);
return null===b?c:b
}
})
});
e.support.style||(e.attrHooks.style={
get:function(b){
return b.style.cssText.toLowerCase()||
c
},set:function(b,j){
return b.style.cssText=j+""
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
set:function(b,j){
if(e.isArray(j))return b.checked=0<=e.inArray(e(b).val(),j)
}
})
});
var db=/^(?:textarea|input|select)$/i,Pb=/^([^\.]*|)(?:\.(.+)|)$/,Sc=/(?:^|\s)hover(\.\S+|)\b/,Tc=/^key/,Uc=/^(?:mouse|contextmenu)|click/,Qb=/^(?:focusinfocus|focusoutblur)$/,Rb=function(b){
return e.event.special.hover?b:b.replace(Sc,"mouseenter$1 mouseleave$1")
};
e.event={
add:function(b,j,p,d,l){
var s,m,f,g,r,u,t,n,x;
if(!(3===b.nodeType||8===b.nodeType||!j||!p||!(s=e._data(b)))){
p.handler&&(t=p,p=t.handler,l=t.selector);

p.guid||(p.guid=e.guid++);
(f=s.events)||(s.events=f={

});
(m=s.handle)||(s.handle=m=function(b){
return"undefined"!=typeof e&&(!b||e.event.triggered!==b.type)?e.event.dispatch.apply(m.elem,arguments):c
},m.elem=b);
j=e.trim(Rb(j)).split(" ");
for(s=0;
s<j.length;
s++){
g=Pb.exec(j[s])||[];
r=g[1];
u=(g[2]||"").split(".").sort();
x=e.event.special[r]||{

};
r=(l?x.delegateType:x.bindType)||r;
x=e.event.special[r]||{

};
g=e.extend({
type:r,origType:g[1],data:d,handler:p,guid:p.guid,selector:l,needsContext:l&&e.expr.match.needsContext.test(l),
namespace:u.join(".")
},t);
n=f[r];
if(!n&&(n=f[r]=[],n.delegateCount=0,!x.setup||!1===x.setup.call(b,d,u,m)))b.addEventListener?b.addEventListener(r,m,!1):b.attachEvent&&b.attachEvent("on"+r,m);
x.add&&(x.add.call(b,g),g.handler.guid||(g.handler.guid=p.guid));
l?n.splice(n.delegateCount++,0,g):n.push(g);
e.event.global[r]=!0
}b=null
}
},global:{

},remove:function(b,j,c,d,l){
var s,m,f,g,r,u,t,n,x,y,z=e.hasData(b)&&e._data(b);
if(z&&(t=z.events)){
j=e.trim(Rb(j||"")).split(" ");
for(s=0;
s<j.length;
s++)if(m=Pb.exec(j[s])||
[],f=g=m[1],m=m[2],f){
n=e.event.special[f]||{

};
f=(d?n.delegateType:n.bindType)||f;
x=t[f]||[];
r=x.length;
m=m?RegExp("(^|\\.)"+m.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(u=0;
u<x.length;
u++)y=x[u],(l||g===y.origType)&&(!c||c.guid===y.guid)&&(!m||m.test(y.namespace))&&(!d||d===y.selector||"**"===d&&y.selector)&&(x.splice(u--,1),y.selector&&x.delegateCount--,n.remove&&n.remove.call(b,y));
0===x.length&&r!==x.length&&((!n.teardown||!1===n.teardown.call(b,m,z.handle))&&e.removeEvent(b,
f,z.handle),delete t[f])
}else for(f in t)e.event.remove(b,f+j[s],c,d,!0);
e.isEmptyObject(t)&&(delete z.handle,e.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(q,j,p,d){
if(!p||3!==p.nodeType&&8!==p.nodeType){
var l,s,m,f,g,r,u,t=q.type||q;
f=[];
if(!Qb.test(t+e.event.triggered)&&(0<=t.indexOf("!")&&(t=t.slice(0,-1),l=!0),0<=t.indexOf(".")&&(f=t.split("."),t=f.shift(),f.sort()),p&&!e.event.customEvent[t]||e.event.global[t]))if(q="object"==typeof q?q[e.expando]?
q:new e.Event(t,q):new e.Event(t),q.type=t,q.isTrigger=!0,q.exclusive=l,q.namespace=f.join("."),q.namespace_re=q.namespace?RegExp("(^|\\.)"+f.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,f=0>t.indexOf(":")?"on"+t:"",p){
if(q.result=c,q.target||(q.target=p),j=null!=j?e.makeArray(j):[],j.unshift(q),g=e.event.special[t]||{

},!(g.trigger&&!1===g.trigger.apply(p,j))){
u=[[p,g.bindType||t]];
if(!d&&!g.noBubble&&!e.isWindow(p)){
s=g.delegateType||t;
l=Qb.test(s+t)?p:p.parentNode;
for(m=p;
l;
l=l.parentNode)u.push([l,s]),
m=l;
m===(p.ownerDocument||C)&&u.push([m.defaultView||m.parentWindow||b,s])
}for(s=0;
s<u.length&&!q.isPropagationStopped();
s++)l=u[s][0],q.type=u[s][1],(r=(e._data(l,"events")||{

})[q.type]&&e._data(l,"handle"))&&r.apply(l,j),(r=f&&l[f])&&e.acceptData(l)&&r.apply&&!1===r.apply(l,j)&&q.preventDefault();
return q.type=t,!d&&!q.isDefaultPrevented()&&(!g._default||!1===g._default.apply(p.ownerDocument,j))&&("click"!==t||!e.nodeName(p,"a"))&&e.acceptData(p)&&f&&p[t]&&("focus"!==t&&"blur"!==t||0!==q.target.offsetWidth)&&
!e.isWindow(p)&&(m=p[f],m&&(p[f]=null),e.event.triggered=t,p[t](),e.event.triggered=c,m&&(p[f]=m)),q.result
}
}else for(s in p=e.cache,p)p[s].events&&p[s].events[t]&&e.event.trigger(q,j,p[s].handle.elem,!0)
}
},dispatch:function(q){
q=e.event.fix(q||b.event);
var j,p,d,l,s,m,f=(e._data(this,"events")||{

})[q.type]||[],g=f.delegateCount,r=Z.call(arguments),u=!q.exclusive&&!q.namespace,t=e.event.special[q.type]||{

},n=[];
r[0]=q;
q.delegateTarget=this;
if(!(t.preDispatch&&!1===t.preDispatch.call(this,q))){
if(g&&
(!q.button||"click"!==q.type))for(p=q.target;
p!=this;
p=p.parentNode||this)if(!0!==p.disabled||"click"!==q.type){
l={

};
s=[];
for(j=0;
j<g;
j++)d=f[j],m=d.selector,l[m]===c&&(l[m]=d.needsContext?0<=e(m,this).index(p):e.find(m,this,null,[p]).length),l[m]&&s.push(d);
s.length&&n.push({
elem:p,matches:s
})
}f.length>g&&n.push({
elem:this,matches:f.slice(g)
});
for(j=0;
j<n.length&&!q.isPropagationStopped();
j++){
l=n[j];
q.currentTarget=l.elem;
for(p=0;
p<l.matches.length&&!q.isImmediatePropagationStopped();
p++)if(d=l.matches[p],
u||!q.namespace&&!d.namespace||q.namespace_re&&q.namespace_re.test(d.namespace))q.data=d.data,q.handleObj=d,d=((e.event.special[d.origType]||{

}).handle||d.handler).apply(l.elem,r),d!==c&&(q.result=d,!1===d&&(q.preventDefault(),q.stopPropagation()))
}return t.postDispatch&&t.postDispatch.call(this,q),q.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,j){
return null==b.which&&(b.which=null!=j.charCode?j.charCode:j.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,j){
var e,d,l,s=j.button,m=j.fromElement;
return null==b.pageX&&null!=j.clientX&&(e=b.target.ownerDocument||C,d=e.documentElement,l=e.body,b.pageX=j.clientX+(d&&d.scrollLeft||l&&l.scrollLeft||0)-(d&&d.clientLeft||
l&&l.clientLeft||0),b.pageY=j.clientY+(d&&d.scrollTop||l&&l.scrollTop||0)-(d&&d.clientTop||l&&l.clientTop||0)),!b.relatedTarget&&m&&(b.relatedTarget=m===b.target?j.toElement:m),!b.which&&s!==c&&(b.which=s&1?1:s&2?3:s&4?2:0),b
}
},fix:function(b){
if(b[e.expando])return b;
var j,c,d=b,l=e.event.fixHooks[b.type]||{

},s=l.props?this.props.concat(l.props):this.props;
b=e.Event(d);
for(j=s.length;
j;
)c=s[--j],b[c]=d[c];
return b.target||(b.target=d.srcElement||C),3===b.target.nodeType&&(b.target=b.target.parentNode),
b.metaKey=!!b.metaKey,l.filter?l.filter(b,d):b
},special:{
load:{
noBubble:!0
},focus:{
delegateType:"focusin"
},blur:{
delegateType:"focusout"
},beforeunload:{
setup:function(b,j,c){
e.isWindow(this)&&(this.onbeforeunload=c)
},teardown:function(b,j){
this.onbeforeunload===j&&(this.onbeforeunload=null)
}
}
},simulate:function(b,j,c,d){
b=e.extend(new e.Event,c,{
type:b,isSimulated:!0,originalEvent:{

}
});
d?e.event.trigger(b,null,j):e.event.dispatch.call(j,b);
b.isDefaultPrevented()&&c.preventDefault()
}
};
e.event.handle=
e.event.dispatch;
e.removeEvent=C.removeEventListener?function(b,j,c){
b.removeEventListener&&b.removeEventListener(j,c,!1)
}:function(b,j,c){
j="on"+j;
b.detachEvent&&("undefined"==typeof b[j]&&(b[j]=null),b.detachEvent(j,c))
};
e.Event=function(b,j){
if(this instanceof e.Event)b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?n:g):this.type=b,j&&e.extend(this,j),this.timeStamp=b&&b.timeStamp||e.now(),
this[e.expando]=!0;
else return new e.Event(b,j)
};
e.Event.prototype={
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

e.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(b,j){
e.event.special[b]={
delegateType:j,bindType:j,handle:function(b){
var q,c=b.relatedTarget,d=b.handleObj;
if(!c||c!==this&&!e.contains(this,c))b.type=d.origType,q=d.handler.apply(this,arguments),b.type=j;
return q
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
var j=b.target;
if(this!==j||b.isSimulated||b.isTrigger||"radio"!==j.type&&"checkbox"!==j.type)return b.handleObj.handler.apply(this,arguments)
},teardown:function(){
return e.event.remove(this,"._change"),!db.test(this.nodeName)
}
});
e.support.focusinBubbles||e.each({
focus:"focusin",blur:"focusout"
},function(b,j){
var c=0,d=function(b){
e.event.simulate(j,b.target,e.event.fix(b),!0)
};
e.event.special[j]=
{
setup:function(){
0===c++&&C.addEventListener(b,d,!0)
},teardown:function(){
0===--c&&C.removeEventListener(b,d,!0)
}
}
});
e.fn.extend({
on:function(b,j,d,l,f){
var s,m;
if("object"==typeof b){
"string"!=typeof j&&(d=d||j,j=c);
for(m in b)this.on(m,j,d,b[m],f);
return this
}null==d&&null==l?(l=j,d=j=c):null==l&&("string"==typeof j?(l=d,d=c):(l=d,d=j,j=c));
if(!1===l)l=g;
else if(!l)return this;
return 1===f&&(s=l,l=function(b){
return e().off(b),s.apply(this,arguments)
},l.guid=s.guid||(s.guid=e.guid++)),this.each(function(){
e.event.add(this,
b,l,d,j)
})
},one:function(b,j,c,e){
return this.on(b,j,c,e,1)
},off:function(b,j,d){
var l,f;
if(b&&b.preventDefault&&b.handleObj)return l=b.handleObj,e(b.delegateTarget).off(l.namespace?l.origType+"."+l.namespace:l.origType,l.selector,l.handler),this;
if("object"==typeof b){
for(f in b)this.off(f,j,b[f]);
return this
}if(!1===j||"function"==typeof j)d=j,j=c;
return!1===d&&(d=g),this.each(function(){
e.event.remove(this,b,d,j)
})
},bind:function(b,j,c){
return this.on(b,null,j,c)
},unbind:function(b,j){
return this.off(b,
null,j)
},live:function(b,j,c){
return e(this.context).on(b,this.selector,j,c),this
},die:function(b,j){
return e(this.context).off(b,this.selector||"**",j),this
},delegate:function(b,j,c,e){
return this.on(j,b,c,e)
},undelegate:function(b,j,c){
return 1===arguments.length?this.off(b,"**"):this.off(j,b||"**",c)
},trigger:function(b,j){
return this.each(function(){
e.event.trigger(b,j,this)
})
},triggerHandler:function(b,j){
if(this[0])return e.event.trigger(b,j,this[0],!0)
},toggle:function(b){
var j=arguments,c=
b.guid||e.guid++,d=0,l=function(c){
var p=(e._data(this,"lastToggle"+b.guid)||0)%d;
return e._data(this,"lastToggle"+b.guid,p+1),c.preventDefault(),j[p].apply(this,arguments)||!1
};
for(l.guid=c;
d<j.length;
)j[d++].guid=c;
return this.click(l)
},hover:function(b,j){
return this.mouseenter(b).mouseleave(j||b)
}
});
e.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),
function(b,j){
e.fn[j]=function(b,q){
return null==q&&(q=b,b=null),0<arguments.length?this.on(j,null,b,q):this.trigger(j)
};
Tc.test(j)&&(e.event.fixHooks[j]=e.event.keyHooks);
Uc.test(j)&&(e.event.fixHooks[j]=e.event.mouseHooks)
});
var Vc=b,F=function(b,j,c,e){
c=c||[];
j=j||W;
var d,l,m,f,g=j.nodeType;
if(!b||"string"!=typeof b)return c;
if(1!==g&&9!==g)return[];
m=Ka(j);
if(!m&&!e&&(d=Wc.exec(b)))if(f=d[1])if(9===g){
l=j.getElementById(f);
if(!l||!l.parentNode)return c;
if(l.id===f)return c.push(l),c
}else{
if(j.ownerDocument&&
(l=j.ownerDocument.getElementById(f))&&Sb(j,l)&&l.id===f)return c.push(l),c
}else{
if(d[2])return oa.apply(c,pa.call(j.getElementsByTagName(b),0)),c;
if((f=d[3])&&Tb&&j.getElementsByClassName)return oa.apply(c,pa.call(j.getElementsByClassName(f),0)),c
}return eb(b.replace(La,"$1"),j,c,e,m)
},va=function(b){
return function(j){
return"input"===j.nodeName.toLowerCase()&&j.type===b
}
},Ub=function(b){
return function(j){
var c=j.nodeName.toLowerCase();
return("input"===c||"button"===c)&&j.type===b
}
},ia=function(b){
return X(function(j){
return j=
+j,X(function(c,e){
for(var d,l=b([],c.length,j),m=l.length;
m--;
)c[d=l[m]]&&(c[d]=!(e[d]=c[d]))
})
})
},Ma=function(b,j,c){
if(b===j)return c;
for(b=b.nextSibling;
b;
){
if(b===j)return-1;
b=b.nextSibling
}return 1
},Oa=function(b,j){
var c,e,d,l,m,f,g;
if(m=Vb[N][b])return j?0:m.slice(0);
m=b;
f=[];
for(g=G.preFilter;
m;
){
if(!c||(e=Xc.exec(m)))e&&(m=m.slice(e[0].length)),f.push(d=[]);
c=!1;
if(e=Yc.exec(m))d.push(c=new Wb(e.shift())),m=m.slice(c.length),c.type=e[0].replace(La," ");
for(l in G.filter)(e=Na[l].exec(m))&&
(!g[l]||(e=g[l](e,W,!0)))&&(d.push(c=new Wb(e.shift())),m=m.slice(c.length),c.type=l,c.matches=e);
if(!c)break
}return j?m.length:m?F.error(b):Vb(b,f).slice(0)
},gb=function(b,c,e){
var d=c.dir,l=e&&"parentNode"===c.dir,f=Zc++;
return c.first?function(c,j,e){
for(;
c=c[d];
)if(l||1===c.nodeType)return b(c,j,e)
}:function(c,j,e){
if(e)for(;
c=c[d];
){
if((l||1===c.nodeType)&&b(c,j,e))return c
}else for(var p,g=wa+" "+f+" ",r=g+fb;
c=c[d];
)if(l||1===c.nodeType){
if((p=c[N])===r)return c.sizset;
if("string"==typeof p&&
0===p.indexOf(g)){
if(c.sizset)return c
}else{
c[N]=r;
if(b(c,j,e))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},hb=function(b){
return 1<b.length?function(c,e,d){
for(var l=b.length;
l--;
)if(!b[l](c,e,d))return!1;
return!0
}:b[0]
},Pa=function(b,c,e,d,l){
for(var f,m=[],g=0,r=b.length,u=null!=c;
g<r;
g++)if(f=b[g])if(!e||e(f,d,l))m.push(f),u&&c.push(g);
return m
},ib=function(b,c,e,d,l,f){
return d&&!d[N]&&(d=ib(d)),l&&!l[N]&&(l=ib(l,f)),X(function(m,f,s,g){
if(!m||!l){
var r,u,t=[],n=[],x=f.length;
if(!(u=m)){
u=c||"*";
var y=
s.nodeType?[s]:s,z=[];
r=0;
for(var v=y.length;
r<v;
r++)F(u,y[r],z,m);
u=z
}y=b&&(m||!c)?Pa(u,t,b,s,g):u;
z=e?l||(m?b:x||d)?[]:f:y;
e&&e(y,z,s,g);
if(d){
u=Pa(z,n);
d(u,[],s,g);
for(s=u.length;
s--;
)if(r=u[s])z[n[s]]=!(y[n[s]]=r)
}if(m)for(s=b&&z.length;
s--;
){
if(r=z[s])m[t[s]]=!(f[t[s]]=r)
}else z=Pa(z===f?z.splice(x,z.length):z),l?l(null,f,z,g):oa.apply(f,z)
}
})
},jb=function(b){
var c,e,d,l=b.length,f=G.relative[b[0].type];
e=f||G.relative[" "];
for(var m=f?1:0,g=gb(function(b){
return b===c
},e,!0),r=gb(function(b){
return-1<
Xb.call(c,b)
},e,!0),u=[function(b,q,e){
return!f&&(e||q!==Qa)||((c=q).nodeType?g(b,q,e):r(b,q,e))
}];
m<l;
m++)if(e=G.relative[b[m].type])u=[gb(hb(u),e)];
else{
e=G.filter[b[m].type].apply(null,b[m].matches);
if(e[N]){
for(d=++m;
d<l&&!G.relative[b[d].type];
d++);
return ib(1<m&&hb(u),1<m&&b.slice(0,m-1).join("").replace(La,"$1"),e,m<d&&jb(b.slice(m,d)),d<l&&jb(b=b.slice(d)),d<l&&b.join(""))
}u.push(e)
}return hb(u)
},eb=function(b,c,e,d,l){
var f,m,g,r,u=Oa(b);
if(!d&&1===u.length){
m=u[0]=u[0].slice(0);
if(2<m.length&&
"ID"===(g=m[0]).type&&9===c.nodeType&&!l&&G.relative[m[1].type]){
c=G.find.ID(g.matches[0].replace(ja,""),c,l)[0];
if(!c)return e;
b=b.slice(m.shift().length)
}for(f=Na.POS.test(b)?-1:m.length-1;
0<=f;
f--){
g=m[f];
if(G.relative[r=g.type])break;
if(r=G.find[r])if(d=r(g.matches[0].replace(ja,""),kb.test(m[0].type)&&c.parentNode||c,l)){
m.splice(f,1);
b=d.length&&m.join("");
if(!b)return oa.apply(e,pa.call(d,0)),e;
break
}
}
}return lb(b,u)(d,c,l,e,kb.test(b)),e
},Yb=function(){

},fb,mb,G,Ra,Ka,Sb,lb,nb,xa,Qa,Zb=!0,
N=("sizcache"+Math.random()).replace(".",""),Wb=String,W=Vc.document,V=W.documentElement,wa=0,Zc=0,$c=[].pop,oa=[].push,pa=[].slice,Xb=[].indexOf||function(b){
for(var c=0,e=this.length;
c<e;
c++)if(this[c]===b)return c;
return-1
},X=function(b,c){
return b[N]=null==c||c,b
},ob=function(){
var b={

},c=[];
return X(function(e,d){
return c.push(e)>G.cacheLength&&delete b[c.shift()],b[e]=d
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
}catch(e){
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
for(var c,e=[];
c=this[b];
b++)e.push(c);
return e
}
}F.matches=function(b,c){
return F(b,null,null,c)
};
F.matchesSelector=function(b,c){
return 0<F(c,null,null,[b]).length
};
Ra=F.getText=function(b){
var c,e="",d=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)e+=Ra(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[d];
d++)e+=Ra(c);
return e
};
Ka=F.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Sb=F.contains=V.contains?function(b,c){
var e=9===b.nodeType?b.documentElement:b,d=c&&c.parentNode;
return b===d||!(!d||!(1===d.nodeType&&e.contains&&e.contains(d)))
}:V.compareDocumentPosition?function(b,c){
return c&&!!(b.compareDocumentPosition(c)&16)
}:function(b,c){
for(;
c=c.parentNode;
)if(c===b)return!0;

return!1
};
F.attr=function(b,c){
var e,d=Ka(b);
return d||(c=c.toLowerCase()),(e=G.attrHandle[c])?e(b):d||fd?b.getAttribute(c):(e=b.getAttributeNode(c),e?"boolean"==typeof b[c]?b[c]?c:null:e.specified?e.value:null:null)
};
G=F.selectors={
cacheLength:50,createPseudo:X,match:Na,attrHandle:ed?{

}:{
href:function(b){
return b.getAttribute("href",2)
},type:function(b){
return b.getAttribute("type")
}
},find:{
ID:mb?function(b,c,e){
if("undefined"!==typeof c.getElementById&&!e)return(b=c.getElementById(b))&&b.parentNode?
[b]:[]
}:function(b,c,e){
if("undefined"!==typeof c.getElementById&&!e)return(c=c.getElementById(b))?c.id===b||"undefined"!==typeof c.getAttributeNode&&c.getAttributeNode("id").value===b?[c]:void 0:[]
},TAG:dd?function(b,c){
if("undefined"!==typeof c.getElementsByTagName)return c.getElementsByTagName(b)
}:function(b,c){
var e=c.getElementsByTagName(b);
if("*"===b){
for(var d,l=[],f=0;
d=e[f];
f++)1===d.nodeType&&l.push(d);
return l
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
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||F.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&F.error(b[0]),b
},PSEUDO:function(b){
var c,e;
if(Na.CHILD.test(b[0]))return null;
if(b[3])b[2]=b[3];
else if(c=b[4])ad.test(c)&&(e=Oa(c,!0))&&(e=c.indexOf(")",c.length-e)-c.length)&&(c=c.slice(0,e),b[0]=b[0].slice(0,e)),b[2]=c;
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
},ATTR:function(b,c,e){
return function(d){
d=F.attr(d,b);
return null==d?"!="===c:c?(d+="","="===
c?d===e:"!="===c?d!==e:"^="===c?e&&0===d.indexOf(e):"*="===c?e&&-1<d.indexOf(e):"$="===c?e&&d.substr(d.length-e.length)===e:"~="===c?-1<(" "+d+" ").indexOf(e):"|="===c?d===e||d.substr(0,e.length+1)===e+"-":!1):!0
}
},CHILD:function(b,c,e,d){
return"nth"===b?function(b){
var c,j;
c=b.parentNode;
if(1===e&&0===d)return!0;
if(c){
j=0;
for(c=c.firstChild;
c&&!(1===c.nodeType&&(j++,b===c));
c=c.nextSibling);

}return j-=d,j===e||0===j%e&&0<=j/e
}:function(c){
var j=c;
switch(b){
case "only":case "first":for(;
j=j.previousSibling;
)if(1===
j.nodeType)return!1;
if("first"===b)return!0;
j=c;
case "last":for(;
j=j.nextSibling;
)if(1===j.nodeType)return!1;
return!0
}
}
},PSEUDO:function(b,c){
var e,d=G.pseudos[b]||G.setFilters[b.toLowerCase()]||F.error("unsupported pseudo: "+b);
return d[N]?d(c):1<d.length?(e=[b,b,"",c],G.setFilters.hasOwnProperty(b.toLowerCase())?X(function(b,e){
for(var q,l=d(b,c),p=l.length;
p--;
)q=Xb.call(b,l[p]),b[q]=!(e[q]=l[p])
}):function(b){
return d(b,0,e)
}):d
}
},pseudos:{
not:X(function(b){
var c=[],e=[],d=lb(b.replace(La,"$1"));

return d[N]?X(function(b,c,j,e){
e=d(b,null,e,[]);
for(var q=b.length;
q--;
)if(j=e[q])b[q]=!(c[q]=j)
}):function(b,q,l){
return c[0]=b,d(c,null,l,e),!e.pop()
}
}),has:X(function(b){
return function(c){
return 0<F(b,c).length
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
return!G.pseudos.empty(b)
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
nb=V.compareDocumentPosition?function(b,c){
return b===c?(xa=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return xa=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var e,d,l=[],f=[];
e=b.parentNode;
d=c.parentNode;
var m=e;
if(e===d)return Ma(b,c);
if(!e)return-1;
if(!d)return 1;
for(;
m;
)l.unshift(m),m=m.parentNode;
for(m=d;
m;
)f.unshift(m),m=m.parentNode;
e=l.length;
d=f.length;
for(m=0;
m<e&&m<d;
m++)if(l[m]!==f[m])return Ma(l[m],f[m]);
return m===e?Ma(b,f[m],-1):Ma(l[m],c,1)
};
[0,0].sort(nb);
Zb=!xa;
F.uniqueSort=function(b){
var c,e=1;
xa=Zb;
b.sort(nb);
if(xa)for(;
c=b[e];
e++)c===b[e-1]&&b.splice(e--,1);

return b
};
F.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
lb=F.compile=function(b,c){
var e,d=[],l=[],f=ac[N][b];
if(!f){
c||(c=Oa(b));
for(e=c.length;
e--;
)f=jb(c[e]),f[N]?d.push(f):l.push(f);
var m=0<d.length,g=0<l.length,r=function(b,c,e,j,q){
var p,f,s=[],u=0,t="0",n=b&&[],x=null!=q,y=Qa,z=b||g&&G.find.TAG("*",q&&c.parentNode||c),v=wa+=null==y?1:Math.E;
for(x&&(Qa=c!==W&&c,fb=r.el);
null!=(q=z[t]);
t++){
if(g&&q){
for(p=0;
f=l[p];
p++)if(f(q,c,e)){
j.push(q);
break
}x&&(wa=v,fb=
++r.el)
}m&&((q=!f&&q)&&u--,b&&n.push(q))
}u+=t;
if(m&&t!==u){
for(p=0;
f=d[p];
p++)f(n,s,c,e);
if(b){
if(0<u)for(;
t--;
)!n[t]&&!s[t]&&(s[t]=$c.call(j));
s=Pa(s)
}oa.apply(j,s);
x&&!b&&0<s.length&&1<u+d.length&&F.uniqueSort(j)
}return x&&(wa=v,Qa=y),n
};
e=(r.el=0,m?X(r):r);
f=ac(b,e)
}return f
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
eb=function(b,c,e,d,l){
if(!d&&!l&&(!Y||!Y.test(b))){
var f,m,g=!0,r=N;
m=c;
f=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
f=Oa(b);
(g=c.getAttribute("id"))?r=g.replace(id,"\\$&"):c.setAttribute("id",r);
r="[id='"+r+"'] ";
for(m=f.length;
m--;
)f[m]=r+f[m].join("");
m=kb.test(b)&&c.parentNode||c;
f=f.join(",")
}if(f)try{
return oa.apply(e,pa.call(m.querySelectorAll(f),0)),e
}catch(u){

}finally{
g||c.removeAttribute("id")
}
}return hd(b,c,e,d,l)
};
Ta&&
(ca(function(b){
cc=Ta.call(b,"div");
try{
Ta.call(b,"[test!='']:sizzle"),Sa.push("!=",pb)
}catch(c){

}
}),Sa=RegExp(Sa.join("|")),F.matchesSelector=function(b,c){
c=c.replace(jd,"='$1']");
if(!Ka(b)&&!Sa.test(c)&&(!Y||!Y.test(c)))try{
var e=Ta.call(b,c);
if(e||cc||b.document&&11!==b.document.nodeType)return e
}catch(d){

}return 0<F(c,null,null,[b]).length
})
}G.pseudos.nth=G.pseudos.eq;
G.filters=Yb.prototype=G.pseudos;
G.setFilters=new Yb;
F.attr=e.attr;
e.find=F;
e.expr=F.selectors;
e.expr[":"]=e.expr.pseudos;
e.unique=
F.uniqueSort;
e.text=F.getText;
e.isXMLDoc=F.isXML;
e.contains=F.contains;
var kd=/Until$/,ld=/^(?:parents|prev(?:Until|All))/,uc=/^.[^:#\[\.,]*$/,dc=e.expr.match.needsContext,md={
children:!0,contents:!0,next:!0,prev:!0
};
e.fn.extend({
find:function(b){
var c,d,l,f,g,m,r=this;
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
c++)if(l=m.length,e.find(b,this[c],m),0<c)for(f=l;
f<m.length;
f++)for(g=
0;
g<l;
g++)if(m[g]===m[f]){
m.splice(f--,1);
break
}return m
},has:function(b){
var c,d=e(b,this),l=d.length;
return this.filter(function(){
for(c=0;
c<l;
c++)if(e.contains(this,d[c]))return!0
})
},not:function(b){
return this.pushStack(t(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(t(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?dc.test(b)?0<=e(b,this.context).index(this[0]):0<e.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,l=0,f=this.length,
g=[],m=dc.test(b)||"string"!=typeof b?e(b,c||this.context):0;
l<f;
l++)for(d=this[l];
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
[b]:b),l=e.merge(this.get(),d);
return this.pushStack(v(d[0])||v(l[0])?l:e.unique(l))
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
e.fn[b]=function(d,l){
var f=e.map(this,c,d);
return kd.test(b)||
(l=d),l&&"string"==typeof l&&(f=e.filter(l,f)),f=1<this.length&&!md[b]?e.unique(f):f,1<this.length&&ld.test(b)&&(f=f.reverse()),this.pushStack(f,b,Z.call(arguments).join(","))
}
});
e.extend({
filter:function(b,c,d){
return d&&(b=":not("+b+")"),1===c.length?e.find.matchesSelector(c[0],b)?[c[0]]:[]:e.find.matches(b,c)
},dir:function(b,d,l){
var f=[];
for(b=b[d];
b&&9!==b.nodeType&&(l===c||1!==b.nodeType||!e(b).is(l));
)1===b.nodeType&&f.push(b),b=b[d];
return f
},sibling:function(b,c){
for(var e=[];
b;
b=b.nextSibling)1===
b.nodeType&&b!==c&&e.push(b);
return e
}
});
var wb="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",nd=/ jQuery\d+="(?:null|\d+)"/g,qb=/^\s+/,ec=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,fc=/<([\w:]+)/,od=/<tbody/i,pd=/<|&#?\w+;
/,qd=/<(?:script|style|link)/i,rd=/<(?:script|object|embed|option|style)/i,rb=RegExp("<(?:"+wb+")[\\s/>]","i"),xb=/^(?:checkbox|radio)$/,
gc=/checked\s*(?:[^=]|=\s*.checked.)/i,sd=/\/(java|ecma)script/i,td=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,U={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},hc=x(C),sb=hc.appendChild(C.createElement("div"));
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
if(!v(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this)
});
if(arguments.length){
var b=e.clean(arguments);
return this.pushStack(e.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!v(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this.nextSibling)
});
if(arguments.length){
var b=e.clean(arguments);
return this.pushStack(e.merge(this,b),"after",this.selector)
}
},remove:function(b,c){
for(var d,l=0;
null!=(d=this[l]);
l++)if(!b||e.filter(b,[d]).length)!c&&1===d.nodeType&&(e.cleanData(d.getElementsByTagName("*")),e.cleanData([d])),d.parentNode&&d.parentNode.removeChild(d);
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

},q=0,l=this.length;
if(b===c)return 1===d.nodeType?d.innerHTML.replace(nd,""):c;
if("string"==typeof b&&!qd.test(b)&&(e.support.htmlSerialize||!rb.test(b))&&(e.support.leadingWhitespace||!qb.test(b))&&
!U[(fc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(ec,"<$1></$2>");
try{
for(;
q<l;
q++)d=this[q]||{

},1===d.nodeType&&(e.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(f){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return v(this[0])?this.length?this.pushStack(e(e.isFunction(b)?b():b),"replaceWith",b):this:e.isFunction(b)?this.each(function(c){
var d=e(this),l=d.html();
d.replaceWith(b.call(this,c,l))
}):("string"!=typeof b&&(b=e(b).detach()),this.each(function(){
var c=
this.nextSibling,d=this.parentNode;
e(this).remove();
c?e(c).before(b):e(d).append(b)
}))
},detach:function(b){
return this.remove(b,!0)
},domManip:function(b,d,l){
b=[].concat.apply([],b);
var f,g,s,m=0,r=b[0],u=[],t=this.length;
if(!e.support.checkClone&&1<t&&"string"==typeof r&&gc.test(r))return this.each(function(){
e(this).domManip(b,d,l)
});
if(e.isFunction(r))return this.each(function(f){
var m=e(this);
b[0]=r.call(this,f,d?m.html():c);
m.domManip(b,d,l)
});
if(this[0]){
f=e.buildFragment(b,this,u);
s=f.fragment;

g=s.firstChild;
1===s.childNodes.length&&(s=g);
if(g){
d=d&&e.nodeName(g,"tr");
for(f=f.cacheable||t-1;
m<t;
m++)l.call(d&&e.nodeName(this[m],"table")?this[m].getElementsByTagName("tbody")[0]||this[m].appendChild(this[m].ownerDocument.createElement("tbody")):this[m],m===f?s:e.clone(s,!0,!0))
}s=g=null;
u.length&&e.each(u,function(b,c){
c.src?e.ajax?e.ajax({
url:c.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):e.error("no ajax"):e.globalEval((c.text||c.textContent||c.innerHTML||"").replace(td,
""));
c.parentNode&&c.parentNode.removeChild(c)
})
}return this
}
});
e.buildFragment=function(b,d,l){
var f,g,s,m=b[0];
return d=d||C,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof m&&512>m.length&&d===C&&"<"===m.charAt(0)&&!rd.test(m)&&(e.support.checkClone||!gc.test(m))&&(e.support.html5Clone||!rb.test(m))&&(g=!0,f=e.fragments[m],s=f!==c),f||(f=d.createDocumentFragment(),e.clean(b,d,f,l),g&&(e.fragments[m]=s&&f)),{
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
var l,f=0,g=[];
d=e(d);
var m=d.length;
l=1===this.length&&this[0].parentNode;
if((null==l||l&&11===l.nodeType&&1===l.childNodes.length)&&1===m)return d[c](this[0]),this;
for(;
f<m;
f++)l=(0<f?this.clone(!0):this).get(),e(d[f])[c](l),g=g.concat(l);
return this.pushStack(g,b,d.selector)
}
});
e.extend({
clone:function(b,c,d){
var f,g,s,m;
e.support.html5Clone||e.isXMLDoc(b)||!rb.test("<"+b.nodeName+
">")?m=b.cloneNode(!0):(sb.innerHTML=b.outerHTML,sb.removeChild(m=sb.firstChild));
if((!e.support.noCloneEvent||!e.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!e.isXMLDoc(b)){
l(b,m);
f=r(b);
g=r(m);
for(s=0;
f[s];
++s)g[s]&&l(f[s],g[s])
}if(c&&(z(b,m),d)){
f=r(b);
g=r(m);
for(s=0;
f[s];
++s)z(f[s],g[s])
}return m
},clean:function(b,c,d,l){
var f,g,m,r,t,n,y,z=c===C&&hc,v=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=C;
for(f=0;
null!=(m=b[f]);
f++)if("number"==typeof m&&(m+=""),m){
if("string"==
typeof m)if(pd.test(m)){
z=z||x(c);
n=c.createElement("div");
z.appendChild(n);
m=m.replace(ec,"<$1></$2>");
g=(fc.exec(m)||["",""])[1].toLowerCase();
r=U[g]||U._default;
t=r[0];
for(n.innerHTML=r[1]+m+r[2];
t--;
)n=n.lastChild;
if(!e.support.tbody){
t=od.test(m);
r="table"===g&&!t?n.firstChild&&n.firstChild.childNodes:"<table>"===r[1]&&!t?n.childNodes:[];
for(g=r.length-1;
0<=g;
--g)e.nodeName(r[g],"tbody")&&!r[g].childNodes.length&&r[g].parentNode.removeChild(r[g])
}!e.support.leadingWhitespace&&qb.test(m)&&n.insertBefore(c.createTextNode(qb.exec(m)[0]),
n.firstChild);
m=n.childNodes;
n.parentNode.removeChild(n)
}else m=c.createTextNode(m);
m.nodeType?v.push(m):e.merge(v,m)
}n&&(m=n=z=null);
if(!e.support.appendChecked)for(f=0;
null!=(m=v[f]);
f++)e.nodeName(m,"input")?u(m):"undefined"!=typeof m.getElementsByTagName&&e.grep(m.getElementsByTagName("input"),u);
if(d){
b=function(b){
if(!b.type||sd.test(b.type))return l?l.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(f=0;
null!=(m=v[f]);
f++)if(!e.nodeName(m,"script")||!b(m))d.appendChild(m),
"undefined"!=typeof m.getElementsByTagName&&(y=e.grep(e.merge([],m.getElementsByTagName("script")),b),v.splice.apply(v,[f+1,0].concat(y)),f+=y.length)
}return v
},cleanData:function(b,c){
for(var d,l,f,g,m=0,r=e.expando,u=e.cache,t=e.support.deleteExpando,n=e.event.special;
null!=(f=b[m]);
m++)if(c||e.acceptData(f))if(d=(l=f[r])&&u[l]){
if(d.events)for(g in d.events)n[g]?e.event.remove(f,g):e.removeEvent(f,g,d.handle);
u[l]&&(delete u[l],t?delete f[r]:f.removeAttribute?f.removeAttribute(r):f[r]=null,e.deletedIds.push(l))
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
function b(c,e){
return new b.fn.init(c,
e)
}e.extend(!0,b,this);
b.superclass=this;
b.fn=b.prototype=this();
b.fn.constructor=b;
b.sub=this.sub;
b.fn.init=function(d,l){
return l&&l instanceof e&&!(l instanceof b)&&(l=b(l)),e.fn.init.call(this,d,l,c)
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
return L(this,!0)
},hide:function(){
return L(this)
},toggle:function(b,c){
var d="boolean"==typeof b;
return e.isFunction(b)&&e.isFunction(c)?zd.apply(this,arguments):this.each(function(){
(d?b:M(this))?e(this).show():
e(this).hide()
})
}
});
e.extend({
cssHooks:{
opacity:{
get:function(b,c){
if(c){
var e=Q(b,"opacity");
return""===e?"1":e
}
}
}
},cssNumber:{
fillOpacity:!0,fontWeight:!0,lineHeight:!0,opacity:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0
},cssProps:{
"float":e.support.cssFloat?"cssFloat":"styleFloat"
},style:function(b,d,l,f){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var g,r,m,u=e.camelCase(d),t=b.style;
d=e.cssProps[u]||(e.cssProps[u]=y(t,u));
m=e.cssHooks[d]||e.cssHooks[u];
if(l===c)return m&&"get"in m&&(g=m.get(b,
!1,f))!==c?g:t[d];
r=typeof l;
"string"===r&&(g=xd.exec(l))&&(l=(g[1]+1)*g[2]+parseFloat(e.css(b,d)),r="number");
if(!(null==l||"number"===r&&isNaN(l)))if("number"===r&&!e.cssNumber[u]&&(l+="px"),!m||!("set"in m)||(l=m.set(b,l,f))!==c)try{
t[d]=l
}catch(n){

}
}
},css:function(b,d,l,f){
var g,r,m,u=e.camelCase(d);
return d=e.cssProps[u]||(e.cssProps[u]=y(b.style,u)),m=e.cssHooks[d]||e.cssHooks[u],m&&"get"in m&&(g=m.get(b,!0,f)),g===c&&(g=Q(b,d)),"normal"===g&&d in jc&&(g=jc[d]),l||f!==c?(r=parseFloat(g),l||
e.isNumeric(r)?r||0:g):g
},swap:function(b,c,d){
var e,l={

};
for(e in c)l[e]=b.style[e],b.style[e]=c[e];
d=d.call(b);
for(e in c)b.style[e]=l[e];
return d
}
});
b.getComputedStyle?Q=function(c,d){
var l,f,g,r,m=b.getComputedStyle(c,null),u=c.style;
return m&&(l=m[d],""===l&&!e.contains(c.ownerDocument,c)&&(l=e.style(c,d)),ya.test(l)&&ic.test(d)&&(f=u.width,g=u.minWidth,r=u.maxWidth,u.minWidth=u.maxWidth=u.width=l,l=m.width,u.width=f,u.minWidth=g,u.maxWidth=r)),l
}:C.documentElement.currentStyle&&(Q=function(b,
c){
var d,e,l=b.currentStyle&&b.currentStyle[c],f=b.style;
return null==l&&f&&f[c]&&(l=f[c]),ya.test(l)&&!vd.test(c)&&(d=f.left,e=b.runtimeStyle&&b.runtimeStyle.left,e&&(b.runtimeStyle.left=b.currentStyle.left),f.left="fontSize"===c?"1em":l,l=f.pixelLeft+"px",f.left=d,e&&(b.runtimeStyle.left=e)),""===l?"auto":l
});
e.each(["height","width"],function(b,c){
e.cssHooks[c]={
get:function(b,d,l){
if(d)return 0===b.offsetWidth&&wd.test(Q(b,"display"))?e.swap(b,yd,function(){
return K(b,c,l)
}):K(b,c,l)
},set:function(b,
d,l){
return E(b,d,l?Xa(b,c,l,e.support.boxSizing&&"border-box"===e.css(b,"boxSizing")):0)
}
}
});
e.support.opacity||(e.cssHooks.opacity={
get:function(b,c){
return ud.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var d=b.style,l=b.currentStyle,f=e.isNumeric(c)?"alpha(opacity="+100*c+")":"",g=l&&l.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===e.trim(g.replace(tb,""))&&d.removeAttribute&&(d.removeAttribute("filter"),l&&!l.filter)))d.filter=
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
var l=Q(b,c);
return ya.test(l)?e(b).position()[c]+"px":l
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
var e="string"==typeof d?d.split(" "):[d],l={

};
for(d=0;
4>d;
d++)l[b+ea[d]+c]=e[d]||e[d-2]||e[0];
return l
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
var l,f=[],g=function(b,c){
c=e.isFunction(c)?c():null==c?"":c;
f[f.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=e.ajaxSettings&&e.ajaxSettings.traditional);
if(e.isArray(b)||b.jquery&&!e.isPlainObject(b))e.each(b,function(){
g(this.name,this.value)
});
else for(l in b)P(l,b[l],d,g);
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
e.fn.load=function(b,d,l){
if("string"!=typeof b&&nc)return nc.apply(this,arguments);
if(!this.length)return this;
var f,g,r,m=this,u=b.indexOf(" ");
return 0<=u&&(f=b.slice(u,b.length),b=b.slice(0,u)),e.isFunction(d)?(l=d,d=c):d&&"object"==typeof d&&(g="POST"),e.ajax({
url:b,type:g,dataType:"html",
data:d,complete:function(b,c){
l&&m.each(l,r||[b.responseText,c,b])
}
}).done(function(b){
r=arguments;
m.html(f?e("<div>").append(b.replace(Hd,"")).find(f):b)
}),this
};
e.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
e.fn[c]=function(b){
return this.on(c,b)
}
});
e.each(["get","post"],function(b,d){
e[d]=function(b,l,f,q){
return e.isFunction(l)&&(q=q||f,f=l,l=c),e.ajax({
type:d,url:b,data:l,success:f,dataType:q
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
function l(b,d,j,q){
var r,p,s,t,x,E=d;
if(2!==F){
F=2;
u&&clearTimeout(u);
m=c;
g=q||"";
H.readyState=0<b?4:0;
if(j){
t=y;
q=H;
var L,R,aa,K,I=t.contents,G=t.dataTypes,P=t.responseFields;
for(R in P)R in j&&(q[P[R]]=j[R]);
for(;
"*"===G[0];
)G.shift(),
L===c&&(L=t.mimeType||q.getResponseHeader("content-type"));
if(L)for(R in I)if(I[R]&&I[R].test(L)){
G.unshift(R);
break
}if(G[0]in j)aa=G[0];
else{
for(R in j){
if(!G[0]||t.converters[R+" "+G[0]]){
aa=R;
break
}K||(K=R)
}aa=aa||K
}t=j=aa?(aa!==G[0]&&G.unshift(aa),j[aa]):void 0
}if(200<=b&&300>b||304===b)if(y.ifModified&&(x=H.getResponseHeader("Last-Modified"),x&&(e.lastModified[f]=x),x=H.getResponseHeader("Etag"),x&&(e.etag[f]=x)),304===b)E="notmodified",r=!0;
else{
var J;
a:{
r=y;
p=t;
var N,E=r.dataTypes.slice();

j=E[0];
L={

};
R=0;
r.dataFilter&&(p=r.dataFilter(p,r.dataType));
if(E[1])for(J in r.converters)L[J.toLowerCase()]=r.converters[J];
for(;
s=E[++R];
)if("*"!==s){
if("*"!==j&&j!==s){
J=L[j+" "+s]||L["* "+s];
if(!J)for(N in L)if(x=N.split(" "),x[1]===s&&(J=L[j+" "+x[0]]||L["* "+x[0]])){
!0===J?J=L[N]:!0!==L[N]&&(s=x[0],E.splice(R--,0,s));
break
}if(!0!==J)if(J&&r["throws"])p=J(p);
else try{
p=J(p)
}catch(O){
J={
state:"parsererror",error:J?O:"No conversion from "+j+" to "+s
};
break a
}
}j=s
}J={
state:"success",data:p
}
}r=
J;
E=r.state;
p=r.data;
s=r.error;
r=!s
}else if(s=E,!E||b)E="error",0>b&&(b=0);
H.status=b;
H.statusText=(d||E)+"";
r?A.resolveWith(z,[p,E,H]):A.rejectWith(z,[H,E,s]);
H.statusCode(C);
C=c;
n&&v.trigger("ajax"+(r?"Success":"Error"),[H,y,r?p:s]);
M.fireWith(z,[H,E]);
n&&(v.trigger("ajaxComplete",[H,y]),--e.active||e.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var f,g,r,m,u,t,n,x,y=e.ajaxSetup({

},d),z=y.context||y,v=z!==y&&(z.nodeType||z instanceof e)?e(z):e.event,A=e.Deferred(),M=e.Callbacks("once memory"),
C=y.statusCode||{

},E={

},L={

},F=0,K="canceled",H={
readyState:0,setRequestHeader:function(b,c){
if(!F){
var d=b.toLowerCase();
b=L[d]=L[d]||b;
E[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===F?g:null
},getResponseHeader:function(b){
var d;
if(2===F){
if(!r)for(r={

};
d=Ed.exec(g);
)r[d[1].toLowerCase()]=d[2];
d=r[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return F||(y.mimeType=b),this
},abort:function(b){
return b=b||K,m&&m.abort(b),l(0,b),this
}
};
A.promise(H);
H.success=H.done;

H.error=H.fail;
H.complete=M.add;
H.statusCode=function(b){
if(b){
var c;
if(2>F)for(c in b)C[c]=[C[c],b[c]];
else c=b[H.status],H.always(c)
}return this
};
y.url=((b||y.url)+"").replace(Dd,"").replace(Gd,qa[1]+"//");
y.dataTypes=e.trim(y.dataType||"*").toLowerCase().split(fa);
null==y.crossDomain&&(t=mc.exec(y.url.toLowerCase())||!1,y.crossDomain=t&&t.join(":")+(t[3]?"":"http:"===t[1]?80:443)!==qa.join(":")+(qa[3]?"":"http:"===qa[1]?80:443));
y.data&&y.processData&&"string"!=typeof y.data&&(y.data=e.param(y.data,
y.traditional));
na(Za,y,d,H);
if(2===F)return H;
n=y.global;
y.type=y.type.toUpperCase();
y.hasContent=!Fd.test(y.type);
n&&0===e.active++&&e.event.trigger("ajaxStart");
if(!y.hasContent&&(y.data&&(y.url+=(lc.test(y.url)?"&":"?")+y.data,delete y.data),f=y.url,!1===y.cache)){
t=e.now();
var I=y.url.replace(Id,"$1_="+t);
y.url=I+(I===y.url?(lc.test(y.url)?"&":"?")+"_="+t:"")
}(y.data&&y.hasContent&&!1!==y.contentType||d.contentType)&&H.setRequestHeader("Content-Type",y.contentType);
y.ifModified&&(f=f||y.url,
e.lastModified[f]&&H.setRequestHeader("If-Modified-Since",e.lastModified[f]),e.etag[f]&&H.setRequestHeader("If-None-Match",e.etag[f]));
H.setRequestHeader("Accept",y.dataTypes[0]&&y.accepts[y.dataTypes[0]]?y.accepts[y.dataTypes[0]]+("*"!==y.dataTypes[0]?", "+pc+";
 q=0.01":""):y.accepts["*"]);
for(x in y.headers)H.setRequestHeader(x,y.headers[x]);
if(!y.beforeSend||!1!==y.beforeSend.call(z,H,y)&&2!==F){
K="abort";
for(x in{
success:1,error:1,complete:1
})H[x](y[x]);
if(m=na(oc,y,d,H)){
H.readyState=1;
n&&v.trigger("ajaxSend",
[H,y]);
y.async&&0<y.timeout&&(u=setTimeout(function(){
H.abort("timeout")
},y.timeout));
try{
F=1,m.send(E,l)
}catch(G){
if(2>F)l(-1,G);
else throw G;

}
}else l(-1,"No Transport");
return H
}return H.abort()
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
e.ajaxPrefilter("json jsonp",function(d,l,f){
var g,r,u,m=d.data,t=d.url,n=!1!==d.jsonp,y=n&&Va.test(t),
x=n&&!y&&"string"==typeof m&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Va.test(m);
if("jsonp"===d.dataTypes[0]||y||x)return g=d.jsonpCallback=e.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,r=b[g],y?d.url=t.replace(Va,"$1"+g):x?d.data=m.replace(Va,"$1"+g):n&&(d.url+=(Jd.test(t)?"&":"?")+d.jsonp+"="+g),d.converters["script json"]=function(){
return u||e.error(g+" was not called"),u[0]
},d.dataTypes[0]="json",b[g]=function(){
u=arguments
},f.always(function(){
b[g]=
r;
d[g]&&(d.jsonpCallback=l.jsonpCallback,qc.push(g));
u&&e.isFunction(r)&&r(u[0]);
u=r=c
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
send:function(l,f){
d=C.createElement("script");
d.async="async";
b.scriptCharset&&(d.charset=b.scriptCharset);
d.src=b.url;
d.onload=d.onreadystatechange=function(b,l){
if(l||!d.readyState||/loaded|complete/.test(d.readyState))d.onload=d.onreadystatechange=null,e&&d.parentNode&&e.removeChild(d),d=c,l||f(200,"success")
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
var l;
return{
send:function(f,g){
var r,u,m=d.xhr();
d.username?m.open(d.type,d.url,d.async,d.username,d.password):m.open(d.type,d.url,d.async);
if(d.xhrFields)for(u in d.xhrFields)m[u]=
d.xhrFields[u];
d.mimeType&&m.overrideMimeType&&m.overrideMimeType(d.mimeType);
!d.crossDomain&&!f["X-Requested-With"]&&(f["X-Requested-With"]="XMLHttpRequest");
try{
for(u in f)m.setRequestHeader(u,f[u])
}catch(t){

}m.send(d.hasContent&&d.data||null);
l=function(b,f){
var p,u,s,t,n;
try{
if(l&&(f||4===m.readyState))if(l=c,r&&(m.onreadystatechange=e.noop,ub&&delete ra[r]),f)4!==m.readyState&&m.abort();
else{
p=m.status;
s=m.getAllResponseHeaders();
t={

};
(n=m.responseXML)&&n.documentElement&&(t.xml=n);
try{
t.text=
m.responseText
}catch(y){

}try{
u=m.statusText
}catch(x){
u=""
}!p&&d.isLocal&&!d.crossDomain?p=t.text?200:404:1223===p&&(p=204)
}
}catch(z){
f||g(-1,z)
}t&&g(p,u,t,s)
};
d.async?4===m.readyState?setTimeout(l,0):(r=++Ld,ub&&(ra||(ra={

},e(b).unload(ub)),ra[r]=l),m.onreadystatechange=l):l()
},abort:function(){
l&&l(0,1)
}
}
}
});
var Aa,Wa,Md=/^(?:toggle|show|hide)$/,Nd=RegExp("^(?:([-+])=|)("+Ea+")([a-z%]*)$","i"),Od=/queueHooks$/,Ba=[function(b,c,d){
var l,f,g,m,r,u,t=this,n=b.style,y={

},x=[],z=b.nodeType&&M(b);
d.queue||
(r=e._queueHooks(b,"fx"),null==r.unqueued&&(r.unqueued=0,u=r.empty.fire,r.empty.fire=function(){
r.unqueued||u()
}),r.unqueued++,t.always(function(){
t.always(function(){
r.unqueued--;
e.queue(b,"fx").length||r.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[n.overflow,n.overflowX,n.overflowY],"inline"===e.css(b,"display")&&"none"===e.css(b,"float")&&(!e.support.inlineBlockNeedsLayout||"inline"===J(b.nodeName)?n.display="inline-block":n.zoom=1));
d.overflow&&(n.overflow="hidden",
e.support.shrinkWrapBlocks||t.done(function(){
n.overflow=d.overflow[0];
n.overflowX=d.overflow[1];
n.overflowY=d.overflow[2]
}));
for(l in c)f=c[l],Md.exec(f)&&(delete c[l],f!==(z?"hide":"show")&&x.push(l));
if(f=x.length){
g=e._data(b,"fxshow")||e._data(b,"fxshow",{

});
z?e(b).show():t.done(function(){
e(b).hide()
});
t.done(function(){
var c;
e.removeData(b,"fxshow",!0);
for(c in y)e.style(b,c,y[c])
});
for(l=0;
l<f;
l++)c=x[l],m=t.createTween(c,z?g[c]:0),y[c]=g[c]||e.style(b,c),c in g||(g[c]=m.start,z&&(m.end=m.start,
m.start="width"===c||"height"===c?1:0))
}
}],ta={
"*":[function(b,c){
var d,l,f=this.createTween(b,c),g=Nd.exec(c),m=f.cur(),r=+m||0,u=1,t=20;
if(g){
d=+g[2];
l=g[3]||(e.cssNumber[b]?"":"px");
if("px"!==l&&r){
r=e.css(f.elem,b,!0)||d||1;
do u=u||".5",r/=u,e.style(f.elem,b,r+l);
while(u!==(u=f.cur()/m)&&1!==u&&--t)
}f.unit=l;
f.start=r;
f.end=g[1]?r+(g[1]+1)*d:d
}return f
}]
};
e.Animation=e.extend(Bb,{
tweener:function(b,c){
e.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,l=0,f=b.length;
l<f;
l++)d=b[l],ta[d]=ta[d]||
[],ta[d].unshift(c)
},prefilter:function(b,c){
c?Ba.unshift(b):Ba.push(b)
}
});
e.Tween=S;
S.prototype={
constructor:S,init:function(b,c,d,l,f,g){
this.elem=b;
this.prop=d;
this.easing=f||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=l;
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
e.fn[c]=function(l,f,g){
return null==l||"boolean"==typeof l||!b&&e.isFunction(l)&&e.isFunction(f)?d.apply(this,arguments):this.animate(Ca(c,!0),l,f,g)
}
});
e.fn.extend({
fadeTo:function(b,c,d,e){
return this.filter(M).css("opacity",
0).show().end().animate({
opacity:c
},b,d,e)
},animate:function(b,c,d,l){
var f=e.isEmptyObject(b),g=e.speed(c,d,l);
c=function(){
var c=Bb(this,e.extend({

},b),g);
f&&c.stop(!0)
};
return f||!1===g.queue?this.each(c):this.queue(g.queue,c)
},stop:function(b,d,l){
var f=function(b){
var c=b.stop;
delete b.stop;
c(l)
};
return"string"!=typeof b&&(l=d,d=b,b=c),d&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,d=null!=b&&b+"queueHooks",j=e.timers,g=e._data(this);
if(d)g[d]&&g[d].stop&&f(g[d]);
else for(d in g)g[d]&&
g[d].stop&&Od.test(d)&&f(g[d]);
for(d=j.length;
d--;
)j[d].elem===this&&(null==b||j[d].queue===b)&&(j[d].anim.stop(l),c=!1,j.splice(d,1));
(c||!l)&&e.dequeue(this,b)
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
var l=b&&"object"==typeof b?e.extend({

},b):{
complete:d||!d&&c||e.isFunction(b)&&b,duration:b,
easing:d&&c||c&&!e.isFunction(c)&&c
};
l.duration=e.fx.off?0:"number"==typeof l.duration?l.duration:l.duration in e.fx.speeds?e.fx.speeds[l.duration]:e.fx.speeds._default;
if(null==l.queue||!0===l.queue)l.queue="fx";
return l.old=l.complete,l.complete=function(){
e.isFunction(l.old)&&l.old.call(this);
l.queue&&e.dequeue(this,l.queue)
},l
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
var d,l,f,g,r,m,u,t={
top:0,left:0
},n=this[0],y=n&&n.ownerDocument;
if(y)return(l=y.body)===n?e.offset.bodyOffset(n):(d=y.documentElement,e.contains(d,n)?("undefined"!=typeof n.getBoundingClientRect&&(t=n.getBoundingClientRect()),f=Cb(y),g=d.clientTop||l.clientTop||0,r=d.clientLeft||l.clientLeft||0,m=f.pageYOffset||d.scrollTop,u=f.pageXOffset||d.scrollLeft,{
top:t.top+m-g,left:t.left+u-r
}):t)
};
e.offset={
bodyOffset:function(b){
var c=b.offsetTop,
d=b.offsetLeft;
return e.support.doesNotIncludeMarginInBodyOffset&&(c+=parseFloat(e.css(b,"marginTop"))||0,d+=parseFloat(e.css(b,"marginLeft"))||0),{
top:c,left:d
}
},setOffset:function(b,c,d){
var l=e.css(b,"position");
"static"===l&&(b.style.position="relative");
var f=e(b),g=f.offset(),r=e.css(b,"top"),u=e.css(b,"left"),t={

},n={

},y,x;
("absolute"===l||"fixed"===l)&&-1<e.inArray("auto",[r,u])?(n=f.position(),y=n.top,x=n.left):(y=parseFloat(r)||0,x=parseFloat(u)||0);
e.isFunction(c)&&(c=c.call(b,d,g));
null!=
c.top&&(t.top=c.top-g.top+y);
null!=c.left&&(t.left=c.left-g.left+x);
"using"in c?c.using.call(b,t):f.css(t)
}
};
e.fn.extend({
position:function(){
if(this[0]){
var b=this[0],c=this.offsetParent(),d=this.offset(),l=rc.test(c[0].nodeName)?{
top:0,left:0
}:c.offset();
return d.top-=parseFloat(e.css(b,"marginTop"))||0,d.left-=parseFloat(e.css(b,"marginLeft"))||0,l.top+=parseFloat(e.css(c[0],"borderTopWidth"))||0,l.left+=parseFloat(e.css(c[0],"borderLeftWidth"))||0,{
top:d.top-l.top,left:d.left-l.left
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
var l=/Y/.test(d);
e.fn[b]=function(f){
return e.access(this,function(b,f,g){
var r=Cb(b);
if(g===c)return r?d in r?r[d]:r.document.documentElement[f]:b[f];
r?r.scrollTo(l?e(r).scrollLeft():g,l?g:e(r).scrollTop()):b[f]=g
},b,f,arguments.length,null)
}
});
e.each({
Height:"height",Width:"width"
},function(b,d){
e.each({
padding:"inner"+
b,content:d,"":"outer"+b
},function(l,f){
e.fn[f]=function(f,g){
var r=arguments.length&&(l||"boolean"!=typeof f),u=l||(!0===f||!0===g?"margin":"border");
return e.access(this,function(d,l,f){
var j;
return e.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(j=d.documentElement,Math.max(d.body["scroll"+b],j["scroll"+b],d.body["offset"+b],j["offset"+b],j["client"+b])):f===c?e.css(d,l,f,u):e.style(d,l,f,u)
},d,r?f:c,r,null)
}
})
});
b.jQuery=b.$=e;
"function"==typeof define&&define.amd&&define.amd.jQuery&&
define("jquery",[],function(){
return e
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
var n=document.createElement("object");

n.id="jukebox-flashstream-"+this.id;
n.setAttribute("type","application/x-shockwave-flash");
n.setAttribute("classid","clsid:d27cdb6e-ae6d-11cf-96b8-444553540000");
n.setAttribute("width","0");
n.setAttribute("height","0");
g.movie=d+"?x="+(Date.now?Date.now():+new Date);
g.flashvars=b.join("&amp;
");
for(f in g)b=document.createElement("param"),b.setAttribute("name",f),b.setAttribute("value",g[f]),n.appendChild(b);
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
d,f,g=0,n=c.length;
g<n;
g++)if(f=c[g].e,c[g].m.length&&"object"===typeof c[g].m)for(var v=0,A=c[g].m.length;
v<A;
v++)if(d=c[g].m[v],""!==b.canPlayType(d)){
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
}catch(t){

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
var n="undefined"===typeof c.createGain?c.createGainNode():c.createGain();
n.gain.value=1;
n.connect(c.destination)
}var v=function(){
this._volume=1;
this._muted=!1;
this.usingWebAudio=d;
this.noAudio=f;
this._howls=[]
};
v.prototype={
volume:function(b){
b=
parseFloat(b);
if(0<=b&&1>=b){
this._volume=b;
d&&(n.gain.value=b);
for(var c in this._howls)if(this._howls.hasOwnProperty(c)&&!1===this._howls[c]._webAudio)for(b=0;
b<this._howls[c]._audioNode.length;
b++)this._howls[c]._audioNode[b].volume=this._howls[c]._volume*this._volume;
return this
}return d?n.gain.value:this._volume
},mute:function(){
this._setMuted(!0);
return this
},unmute:function(){
this._setMuted(!1);
return this
},_setMuted:function(b){
this._muted=b;
d&&(n.gain.value=b?0:this._volume);
for(var c in this._howls)if(this._howls.hasOwnProperty(c)&&
!1===this._howls[c]._webAudio)for(var f=0;
f<this._howls[c]._audioNode.length;
f++)this._howls[c]._audioNode[f].muted=b
}
};
var A=new v,v=null;
if(!f)var v=new Audio,t={
mp3:!!v.canPlayType("audio/mpeg;
").replace(/^no$/,""),opus:!!v.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!v.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!v.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,""),m4a:!!(v.canPlayType("audio/x-m4a;
")||v.canPlayType("audio/aac;
")).replace(/^no$/,
""),mp4:!!(v.canPlayType("audio/x-mp4;
")||v.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!v.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,"")
};
var x=function(b){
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
x.prototype={
load:function(){
var d=this,g=null;
if(!f){
for(var u=0;
u<d._urls.length;
u++){
var n,x;
if(d._format)n=d._format;
else if(x=d._urls[u].toLowerCase().split("?")[0],n=
(n=x.match(/.+\.([^?]+)(\?|$)/))&&2<=n.length?n:x.match(/data\:audio\/([^?]+);
/))n=n[1];
else{
d.on("loaderror");
return
}if(t[n]){
g=d._urls[u];
break
}
}if(g){
d._src=g;
if(d._webAudio){
var v=g;
if(v in b)d._duration=b[v].duration,z(d);
else{
var E=new XMLHttpRequest;
E.open("GET",v,!0);
E.responseType="arraybuffer";
E.onload=function(){
c.decodeAudioData(E.response,function(c){
c&&(b[v]=c,z(d,c))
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
var K=new Audio;
d._audioNode.push(K);
K.src=g;
K._pos=0;
K.preload="auto";
K.volume=A._muted?0:d._volume*A.volume();
b[g]=d;
var J=function(){
d._duration=Math.ceil(10*K.duration)/10;
0===Object.getOwnPropertyNames(d._sprite).length&&(d._sprite={
_default:[0,1E3*d._duration]
});
d._loaded||(d._loaded=!0,d.on("load"));
d._autoplay&&d.play();
K.removeEventListener("canplaythrough",J,!1)
};
K.addEventListener("canplaythrough",J,!1);
K.load()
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
g._inactiveNode(function(t){
t._sprite=d;
var n=0<t._pos?t._pos:g._sprite[d][0]/1E3,x=g._sprite[d][1]/1E3-t._pos,z=!(!g._loop&&!g._sprite[d][2]),v="string"===typeof f?f:
Math.round(Date.now()*Math.random())+"",K,J={
id:v,sprite:d,loop:z
};
K=setTimeout(function(){
!g._webAudio&&z&&g.stop(J.id,J.timer).play(d,J.id);
g._webAudio&&!z&&(g._nodeById(J.id).paused=!0,g._nodeById(J.id)._pos=0);
!g._webAudio&&!z&&g.stop(J.id,J.timer);
g.on("end",v)
},1E3*x);
g._onendTimer.push(K);
J.timer=g._onendTimer[g._onendTimer.length-1];
if(g._webAudio){
K=g._sprite[d][0]/1E3;
var P=g._sprite[d][1]/1E3;
t.id=v;
t.paused=!1;
K=[z,K,P];
P=g._nodeById(v);
P.bufferSource=c.createBufferSource();
P.bufferSource.buffer=
b[g._src];
P.bufferSource.connect(P.panner);
P.bufferSource.loop=K[0];
K[0]&&(P.bufferSource.loopStart=K[1],P.bufferSource.loopEnd=K[1]+K[2]);
P.bufferSource.playbackRate.value=g._rate;
g._playStart=c.currentTime;
t.gain.value=g._volume;
"undefined"===typeof t.bufferSource.start?t.bufferSource.noteGrainOn(0,n,x):t.bufferSource.start(0,n,x)
}else if(4===t.readyState)t.id=v,t.currentTime=n,t.muted=A._muted,t.volume=g._volume*A.volume(),setTimeout(function(){
t.play()
},0);
else{
g._clearEndTimer(K);
var za=d,na=
f,sa=function(){
g.play(za,na);
t.removeEventListener("canplaythrough",sa,!1)
};
t.addEventListener("canplaythrough",sa,!1);
return g
}g.on("play");
"function"===typeof f&&f(v);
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
var t=f?g._nodeById(f):g._activeNode();
t&&(g._pos3d=[b,c,d],t.panner.setPosition(b,c,d))
}
}else return g._pos3d;
return g
},fade:function(b,c,d,
f,g){
var t=this,n=Math.abs(b-c),x=b>c?"down":"up",n=n/0.01,z=d/n;
if(!t._loaded)return t.on("load",function(){
t.fade(b,c,d,f,g)
}),t;
t.volume(b,g);
for(var v=1;
v<=n;
v++)(function(){
var b=Math.round(1E3*(t._volume+("up"===x?0.01:-0.01)*v))/1E3;
setTimeout(function(){
t.volume(b,g);
b===c&&f&&f()
},z*v)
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
b[d].connect(n);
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
if(d)var z=function(b,c){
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
Howler:A,Howl:x
}
});
"undefined"!==typeof exports&&(exports.Howler=A,exports.Howl=x);
window.Howler=A;
window.Howl=x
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
var n=ig.$new("canvas");
n.width=b.width;
n.height=b.height;
var y=n.getContext("2d");
ig.System.SCALE.CRISP(n,y);
var v=ig.getVendorAttribute(y,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(y,"getImageDataHD");
var A=b.width/v,E=b.height/v;
n.width=Math.ceil(A);
n.height=Math.ceil(E);
y.drawImage(b,
0,0,A,E);
return 1===v?y.getImageData(c,d,f,g):y.getImageDataHD(c,d,f,g)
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
var n=d.requires[g];
ig.modules[n]?ig.modules[n].loaded||(f=!1):(f=!1,ig._loadScript(n,d.name))
}f&&d.body&&(ig._loadQueue.splice(c,1),d.loaded=!0,d.body(),b=!0,c--)
}if(b)ig._execModules();
else if(!ig.baked&&0==ig._waitForOnload&&0!=ig._loadQueue.length){
b=[];
for(c=0;
c<ig._loadQueue.length;
c++){
f=[];
n=ig._loadQueue[c].requires;

for(g=0;
g<n.length;
g++)d=ig.modules[n[g]],(!d||!d.loaded)&&f.push(n[g]);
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
var n=f++;
g[n]=!0;
var l=function(){
g[n]&&(b.requestAnimationFrame(l,d),c())
};
b.requestAnimationFrame(l,d);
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
var n=!1,v=/xyz/.test(function(){
xyz
})?/\bparent\b/:
/.*/;
b.ig.Class=function(){

};
var A=function(b){
var c=this.prototype,d={

},f;
for(f in b)"function"==typeof b[f]&&"function"==typeof c[f]&&v.test(b[f])?(d[f]=c[f],c[f]=function(b,c){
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
if(!n){
if(this.staticInstantiate){
var b=this.staticInstantiate.apply(this,arguments);
if(b)return b
}for(var c in this)"object"==typeof this[c]&&(this[c]=
ig.copy(this[c]));
this.init&&this.init.apply(this,arguments)
}return this
}var f=this.prototype;
n=!0;
var g=new this;
n=!1;
for(var r in c)g[r]="function"==typeof c[r]&&"function"==typeof f[r]&&v.test(c[r])?function(b,c){
return function(){
var d=this.parent;
this.parent=f[b];
var g=c.apply(this,arguments);
this.parent=d;
return g
}
}(r,c[r]):c[r];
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
for(var n=g.getContext("2d"),v=n.getImageData(0,0,c,d),A=0;
A<d;
A++)for(var t=0;
t<c;
t++){
var x=4*(Math.floor(A/b)*this.width+Math.floor(t/b)),z=4*(A*c+t);
v.data[z]=f.data[x];
v.data[z+1]=f.data[x+1];
v.data[z+2]=f.data[x+2];
v.data[z+3]=f.data[x+3]
}n.putImageData(v,0,0);
this.data=
g
},draw:function(b,c,d,f,g,n){
if(this.loaded){
var v=ig.system.scale;
g=(g?g:this.width)*v;
n=(n?n:this.height)*v;
ig.system.context.drawImage(this.data,d?d*v:0,f?f*v:0,g,n,ig.system.getDrawPos(b),ig.system.getDrawPos(c),g,n);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,f,g,n,v){
g=g?g:f;
if(this.loaded&&!(f>this.width||g>this.height)){
var A=ig.system.scale,t=Math.floor(f*A),x=Math.floor(g*A),z=n?-1:1,l=v?-1:1;
if(n||v)ig.system.context.save(),ig.system.context.scale(z,l);
ig.system.context.drawImage(this.data,
Math.floor(d*f)%this.width*A,Math.floor(d*f/this.width)*g*A,t,x,ig.system.getDrawPos(b)*z-(n?t:0),ig.system.getDrawPos(c)*l-(v?x:0),t,x);
(n||v)&&ig.system.context.restore();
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
for(var g=this.height+this.lineSpacing,n=0;
n<b.length;
n++)this.draw(b[n],c,d+n*g,f)
}else{
if(f==ig.Font.ALIGN.RIGHT||f==ig.Font.ALIGN.CENTER)n=this._widthForLine(b),c-=f==ig.Font.ALIGN.CENTER?n/2:n;
1!==this.alpha&&(ig.system.context.globalAlpha=this.alpha);
for(n=0;
n<b.length;
n++)f=b.charCodeAt(n),
c+=this._drawChar(f-this.firstChar,c,d);
1!==this.alpha&&(ig.system.context.globalAlpha=1);
ig.Image.drawCount+=b.length
}
},_drawChar:function(b,c,d){
if(!this.loaded||0>b||b>=this.indices.length)return 0;
var f=ig.system.scale,g=this.widthMap[b]*f,n=(this.height-2)*f;
ig.system.context.drawImage(this.data,this.indices[b]*f,0,g,n,ig.system.getDrawPos(c),ig.system.getDrawPos(d),g,n);
return this.widthMap[b]+this.letterSpacing
},_loadMetrics:function(b){
this.height=b.height-1;
this.widthMap=[];
this.indices=
[];
for(var c=ig.getImagePixels(b,0,b.height-1,b.width,1),d=0,f=0,g=0;
g<b.width;
g++){
var n=4*g+3;
0!=c.data[n]?f++:0==c.data[n]&&f&&(this.widthMap.push(f),this.indices.push(g-f),d++,f=0)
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
}var n=new Audio(f);
d&&(n.addEventListener("canplaythrough",function A(c){
n.removeEventListener("canplaythrough",A,!1);
d(b,!0,c)
},!1),n.addEventListener("error",function(c){
d(b,!0,c)
},!1));
n.preload="auto";
n.load();
this.clips[b]=[n];
if(c)for(c=1;
c<ig.Sound.channels;
c++)g=new Audio(f),g.load(),this.clips[b].push(g);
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
ig.main=function(b,c,d,f,g,n,v){
ig.system=new ig.System(b,d,f,g,n||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
ig.soundHandler=new ig.SoundHandler;
(new (v||ig.Loader)(c,ig.resources)).load()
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
},inView:!0,ignoreInView:!1,init:function(b,c,d){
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
this.ignoreInView||(this.inView=-250<=this.pos.x&&680>=this.pos.x&&-80<=this.pos.y&&840>=this.pos.y?!0:!1);
this.last.x=this.pos.x;
this.last.y=this.pos.y;

this.vel.y+=ig.game.gravity*ig.system.tick*this.gravityFactor;
this.vel.x=this.getNewVelocity(this.vel.x,this.accel.x,this.friction.x,this.maxVel.x);
this.vel.y=this.getNewVelocity(this.vel.y,this.accel.y,this.friction.y,this.maxVel.y);
var b=ig.game.collisionMap.trace(this.pos.x,this.pos.y,this.vel.x*ig.system.tick,this.vel.y*ig.system.tick,this.size.x,this.size.y);
this.handleMovementTrace(b);
this.currentAnim&&this.currentAnim.update()
},getNewVelocity:function(b,c,d,f){
return c?(b+c*ig.system.tick).limit(-f,
f):d?(c=d*ig.system.tick,0<b-c?b-c:0>b+c?b+c:0):b.limit(-f,f)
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
for(var n in this.tiledef)n|0>this.lastSlope&&(this.lastSlope=n|0)
},trace:function(b,c,g,n,v,A){
var t={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},x=Math.ceil(Math.max(Math.abs(g),Math.abs(n))/this.tilesize);
if(1<x)for(var z=g/x,l=n/x,r=0;
r<x&&(z||l)&&!(this._traceStep(t,
b,c,z,l,v,A,g,n,r),b=t.pos.x,c=t.pos.y,t.collision.x&&(g=z=0),t.collision.y&&(n=l=0),t.collision.slope);
r++);
else this._traceStep(t,b,c,g,n,v,A,g,n,0);
return t
},_traceStep:function(b,c,g,n,v,A,t,x,z,l){
b.pos.x+=n;
b.pos.y+=v;
var r=0;
if(n){
var u=0<n?A:0,y=0>n?this.tilesize:0,r=Math.max(Math.floor(g/this.tilesize),0),M=Math.min(Math.ceil((g+t)/this.tilesize),this.height);
n=Math.floor((b.pos.x+u)/this.tilesize);
var L=Math.floor((c+u)/this.tilesize);
if(0<l||n==L||0>L||L>=this.width)L=-1;
if(0<=n&&n<this.width)for(var E=
r;
E<M&&!(-1!=L&&(r=this.data[E][L],1<r&&r<=this.lastSlope&&this._checkTileDef(b,r,c,g,x,z,A,t,L,E)));
E++)if(r=this.data[E][n],1==r||r>this.lastSlope||1<r&&this._checkTileDef(b,r,c,g,x,z,A,t,n,E)){
if(1<r&&r<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=r;
c=b.pos.x=n*this.tilesize-u+y;
x=0;
break
}
}if(v){
u=0<v?t:0;
v=0>v?this.tilesize:0;
r=Math.max(Math.floor(b.pos.x/this.tilesize),0);
y=Math.min(Math.ceil((b.pos.x+A)/this.tilesize),this.width);
E=Math.floor((b.pos.y+u)/this.tilesize);

M=Math.floor((g+u)/this.tilesize);
if(0<l||E==M||0>M||M>=this.height)M=-1;
if(0<=E&&E<this.height)for(n=r;
n<y&&!(-1!=M&&(r=this.data[M][n],1<r&&r<=this.lastSlope&&this._checkTileDef(b,r,c,g,x,z,A,t,n,M)));
n++)if(r=this.data[E][n],1==r||r>this.lastSlope||1<r&&this._checkTileDef(b,r,c,g,x,z,A,t,n,E)){
if(1<r&&r<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=r;
b.pos.y=E*this.tilesize-u+v;
break
}
}
},_checkTileDef:function(b,c,g,n,v,A,t,x,z,l){
var r=this.tiledef[c];
if(!r)return!1;
c=(r[2]-
r[0])*this.tilesize;
var u=(r[3]-r[1])*this.tilesize,y=r[4];
t=g+v+(0>u?t:0)-(z+r[0])*this.tilesize;
x=n+A+(0<c?x:0)-(l+r[1])*this.tilesize;
if(0<c*x-u*t){
if(0>v*-u+A*c)return y;
z=Math.sqrt(c*c+u*u);
l=u/z;
z=-c/z;
var M=t*l+x*z,r=l*M,M=z*M;
if(r*r+M*M>=v*v+A*A)return y||0.5>c*(x-A)-u*(t-v);
b.pos.x=g+v-r;
b.pos.y=n+A-M;
b.collision.slope={
x:c,y:u,nx:l,ny:z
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
var b=this.width*this.tilesize*ig.system.scale,c=this.height*this.tilesize*ig.system.scale,d=Math.ceil(b/this.chunkSize),f=Math.ceil(c/this.chunkSize);
this.preRenderedChunks=[];
for(var g=0;
g<f;
g++){
this.preRenderedChunks[g]=[];
for(var n=0;
n<d;
n++)this.preRenderedChunks[g][n]=this.preRenderChunk(n,g,n==d-1?b-n*this.chunkSize:this.chunkSize,g==f-1?c-g*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,
c,d,f){
var g=d/this.tilesize/ig.system.scale+1,n=f/this.tilesize/ig.system.scale+1,v=b*this.chunkSize/ig.system.scale%this.tilesize,A=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var t=ig.$new("canvas");
t.width=d;
t.height=f;
d=ig.system.context;
ig.system.context=t.getContext("2d");
for(f=0;
f<g;
f++)for(var x=0;
x<n;
x++)if(f+b<this.width&&x+c<this.height){
var z=this.data[x+c][f+b];

z&&this.tiles.drawTile(f*this.tilesize-v,x*this.tilesize-A,z-1,this.tilesize)
}ig.system.context=d;
return t
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
this.repeat&&(b%=this.width*this.tilesize*ig.system.scale,c%=this.height*this.tilesize*ig.system.scale);
var d=Math.max(Math.floor(b/
this.chunkSize),0),f=Math.max(Math.floor(c/this.chunkSize),0),g=Math.ceil((b+ig.system.realWidth)/this.chunkSize),n=Math.ceil((c+ig.system.realHeight)/this.chunkSize),v=this.preRenderedChunks[0].length,A=this.preRenderedChunks.length;
this.repeat||(g=Math.min(g,v),n=Math.min(n,A));
for(var t=0;
f<n;
f++){
for(var x=0,z=d;
z<g;
z++){
var l=this.preRenderedChunks[f%A][z%v],r=-b+z*this.chunkSize-x,u=-c+f*this.chunkSize-t;
ig.system.context.drawImage(l,r,u);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle=
"#f0f",ig.system.context.strokeRect(r,u,this.chunkSize,this.chunkSize));
this.repeat&&l.width<this.chunkSize&&r+l.width<ig.system.realWidth&&(x=this.chunkSize-l.width,g++)
}this.repeat&&l.height<this.chunkSize&&u+l.height<ig.system.realHeight&&(t=this.chunkSize-l.height,n++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),f=(this.scroll.y/this.tilesize).toInt(),g=this.scroll.x%this.tilesize,n=this.scroll.y%this.tilesize,v=-g-this.tilesize,g=ig.system.width+this.tilesize-
g,A=ig.system.height+this.tilesize-n,t=-1,n=-n-this.tilesize;
n<A;
t++,n+=this.tilesize){
var x=t+f;
if(x>=this.height||0>x){
if(!this.repeat)continue;
x=0<x?x%this.height:(x+1)%this.height+this.height-1
}for(var z=-1,l=v;
l<g;
z++,l+=this.tilesize){
b=z+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=0<b?b%this.width:(b+1)%this.width+this.width-1
}if(b=this.data[x][b])(c=this.anims[b-1])?c.draw(l,n):this.tiles.drawTile(l,n,b-1,this.tilesize)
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
ig.Entity.TYPE.NONE&&d.checkAgainst==ig.Entity.TYPE.NONE&&d.collides==ig.Entity.COLLIDES.NEVER))for(var f={

},g=Math.floor(d.pos.y/this.cellSize),n=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,v=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,A=Math.floor(d.pos.x/this.cellSize);
A<n;
A++)for(var t=g;
t<v;
t++)if(b[A])if(b[A][t]){
for(var x=b[A][t],z=0;
z<x.length;
z++)d.touches(x[z])&&!f[x[z].id]&&(f[x[z].id]=!0,ig.Entity.checkPair(d,x[z]));
x.push(d)
}else b[A][t]=[d];
else b[A]={

},b[A][t]=[d]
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
n=g.getContext("2d"),v=c.tiles.width*f,A=c.tiles.height*f,t=v/c.tilesize;
n.drawImage(c.tiles.data,0,0,v,A,0,0,t,A/c.tilesize);
n=ig.$new("canvas");
n.width=c.width*f;
n.height=c.height*f;
var x=n.getContext("2d");
ig.game.clearColor&&(x.fillStyle=ig.game.clearColor,x.fillRect(0,0,v,A));
for(A=v=0;
A<c.width;
A++)for(var z=0;
z<c.height;
z++)(v=c.data[z][A])&&x.drawImage(g,Math.floor((v-1)*f%t),Math.floor((v-1)*f/t)*f,f,f,A*f,z*f,f,f);
g=ig.$new("div");
g.className="ig_debug_map_container";
g.style.width=c.width*
f+"px";
g.style.height=c.height*f+"px";
t=ig.$new("div");
t.className="ig_debug_map_screen";
t.style.width=ig.system.width/c.tilesize*f-2+"px";
t.style.height=ig.system.height/c.tilesize*f-2+"px";
this.mapScreens[d]=t;
g.appendChild(n);
g.appendChild(t);
b.container.appendChild(g)
},afterRun:function(){
for(var b=ig.system.scale,c=0;
c<this.maps.length;
c++){
var d=this.maps[c],f=this.mapScreens[c];
if(d&&f){
var g=d.scroll.x/d.tilesize,n=d.scroll.y/d.tilesize;
d.repeat&&(g%=d.width,n%=d.height);
f.style.left=g*b+
"px";
f.style.top=n*b+"px"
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
var n=ig.$new("span");
n.className="ig_debug_legend";
n.appendChild(f);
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
ig.Tween=function(b,c,d,f){
var g={

},n={

},v={

},A=0,t=!1,x=!1,z=!1;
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
z=b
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
x=!0;
t=new ig.Timer;
for(var d in c)this.initEnd(d,c,n);
for(d in n)this.initStart(d,n,b,g),this.initDelta(d,v,b,n)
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
if(!x)return!1;
if(this.delay){
if(t.delta()<this.delay)return;
this.delay=0;
t.reset()
}if(this.paused||this.complete)return!1;
var c=(t.delta()+A)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in v)this.propUpdate(property,b,g,v,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
z&&z.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in g)this.propSet(property,g,b);
A=0;
t.reset();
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
for(property in n)this.initDelta(property,v,b,n);
A=0;
t.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
A+=t.delta()
};
this.resume=function(){
this.paused=
!1;
t.reset()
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
c,d,f){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var n=window.innerHeight/mobileHeight,v=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*v);
$("#"+g.id).css("top",this.pos.y*n);
$("#"+g.id).css("width",this.size.x*v);
$("#"+g.id).css("height",this.size.y*n)
}else n=w/2-destW/2,v=h/2-destH/2,console.log(n,v),$("#"+g.id).css("left",n+this.pos.x*multiplier),$("#"+g.id).css("top",v+this.pos.y*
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
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var n=window.innerHeight/mobileHeight,v=window.innerWidth/
mobileWidth;
$("#"+g.id).css("left",this.pos.x*v);
$("#"+g.id).css("top",this.pos.y*n);
$("#"+g.id).css("width",this.size.x*v);
$("#"+g.id).css("height",this.size.y*n)
}else n=w/2-destW/2,v=h/2-destH/2,console.log(n,v),$("#"+g.id).css("left",n+this.pos.x*multiplier),$("#"+g.id).css("top",v+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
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
var n=window.innerHeight/mobileHeight,v=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*v);
$("#"+g.id).css("top",this.pos.y*n);
$("#"+g.id).css("width",this.size.x*v);
$("#"+g.id).css("height",this.size.y*n)
}else n=document.getElementById("game").offsetLeft,
v=document.getElementById("game").offsetTop,$("#"+g.id).css("left",n+this.pos.x*multiplier),$("#"+g.id).css("top",v+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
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
},createClickableOutboundLayer:function(b,c,d,f){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("width",this.size.x*multiplier);
$("#"+g.id).css("height",this.size.y*multiplier);
$("#"+g.id).css("position","absolute");
var n=w/2-destW/2,v=h/
2-destH/2;
w==mobileWidth?($("#"+g.id).css("left",this.pos.x),$("#"+g.id).css("top",this.pos.y)):($("#"+g.id).css("left",n+this.pos.x*multiplier),$("#"+g.id).css("top",v+this.pos.y*multiplier));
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
this.supports_local_storage()&&ig.game.storage.isSet("score")&&(this.bestScoreStored=ig.game.storage.get("score"))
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
b.fillText("BEST: "+this.bestScoreStored,this.pos.x+240+35,this.pos.y-150+50);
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
},facebook:new ig.Image("media/graphics/GUI/button-leaderboard.png"),base:new ig.Image("media/graphics/GUI/button-base-small.png"),init:function(b,c,d){
this.parent(b,c,d);
this.gameBackground=ig.game.getEntityByName("gameBackground");
ig.game.sortEntitiesDeferred()
},update:function(){
ig.game.gameOver||(this.gameBackground.leaderboard=void 0,
this.kill());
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
name:"buttonundo",zIndex:3,buttonUndo:new ig.Image("media/graphics/GUI/button-undo.png"),buttonBase:new ig.Image("media/graphics/GUI/button-base-medium.png"),coin:new ig.Image("media/graphics/GUI/coin-small.png"),timer:new ig.Timer,init:function(b,c,d){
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
},name:"regeneration",regeneration:new ig.Image("media/graphics/GUI/button-thingie.png"),base:new ig.Image("media/graphics/GUI/button-base-small.png"),init:function(b,c,d){
this.parent(b,c,d);
this.slidingPanel=ig.game.getEntityByName("slidingpanel");
this.gameBackground=ig.game.getEntityByName("gameBackground");
this.gameController=ig.game.getEntityByName("gameController");

ig.game.sortEntitiesDeferred()
},update:function(){
ig.game.gameOver||this.kill();
ig.input.pressed("click")&&this.overlapWithMouseCursor()&&(this.regenerationPress=!0,this.gameBackground.isTweening=!1,ig.game.gameOver=!1,ig.game.slidingLength.pop(),this.slidingPanel.slider=31>ig.game.slidingLength[ig.game.slidingLength.length-1]?31:ig.game.slidingLength[ig.game.slidingLength.length-1],this.slidingPanel.pos.y+=55,ig.game.regeneration=!0,this.gameController.panelOrPillar+=1,this.buttonUndoSpawn=ig.game.spawnEntity(EntityButtonUndo,
this.pos.x+15-480+80,this.pos.y+640-108-15-240),ig.game.entityArray[ig.game.entityArray.length-1].kill(),ig.game.entityArray.pop(),this.gameBackground.isTweening||(this.gameBackground.tweenDown(ig.game.gameOverPosY,2),this.gameBackground.isTweening=!0))
},draw:function(){
this.parent();
var b=ig.system.context;
b.drawImage(this.base.data,this.pos.x-10,this.pos.y-9,this.base.width,this.base.height);
b.drawImage(this.regeneration.data,this.pos.x,this.pos.y,this.regeneration.width,this.regeneration.height)
},
overlapWithMouseCursor:function(){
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
},redo:new ig.Image("media/graphics/GUI/button-redo.png"),base:new ig.Image("media/graphics/GUI/button-base-small.png"),init:function(b,c,d){
this.parent(b,c,d);
this.gameController=ig.game.getEntityByName("gameController");
this.gameBackground=ig.game.getEntityByName("gameBackground");
ig.game.sortEntitiesDeferred()
},update:function(){
ig.input.pressed("click")&&this.overlapWithMouseCursor()&&
(ig.game.gameOver=!1,ig.game.entityArray=[],ig.game.slidingLength=[241],panelPosArray=[{
x1:0,x2:241
}],ig.game.number=0,ig.game.insuranceNumber=3,ig.game.insurance=!1,ig.game.gameOverPosY=0,ig.game.coinScore=0,ig.game.director.reloadLevel());
ig.game.gameOver||(this.gameBackground.redo=void 0,this.kill())
},draw:function(){
var b=ig.system.context;
b.drawImage(this.base.data,this.pos.x-10,this.pos.y-9,this.base.width,this.base.height);
b.drawImage(this.redo.data,this.pos.x,this.pos.y,this.redo.width,this.redo.height)
},
overlapWithMouseCursor:function(){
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
},ignorePause:!0,zIndex:7,pauseButton:new ig.Image("media/graphics/GUI/button-pause.png"),init:function(b,c,d){
this.parent(b,c,d);
ig.game.sortEntitiesDeferred()
},update:function(){
ig.input.pressed("click")&&this.overlapWithMouseCursor()&&(ig.game.paused?ig.game.resumeGame():ig.game.pauseGame())
},overlapWithMouseCursor:function(){
if(ig.ua.mobile)var b=ig.input.mouse.x/
widthRatio+ig.game.screen.x,c=ig.input.mouse.y/heightRatio+ig.game.screen.y;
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
b.fillText("Insurance x"+ig.game.insuranceNumber,this.pos.x+240-30,this.pos.y+5)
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
b.fillText("INSURANCE",this.pos.x+87,this.pos.y-40)
}
})
});
ig.baked=!0;

ig.module("game.entities.popup").requires("impact.entity").defines(function(){
EntityPopup=ig.Entity.extend({
size:{
x:48,y:48
},zIndex:5,scribble:"Coin doubling...",popup:new ig.Image("media/graphics/GUI/misc-popup-header.png"),timer:new ig.Timer,init:function(b,c,d){
this.parent(b,c,d);
this.timer.reset()
},update:function(){
this.parent();
10<this.timer.delta()&&(ig.game.doubleScore=!1,this.kill());
ig.game.gameOver&&this.kill()
},draw:function(){
var b=ig.system.context;
b.drawImage(this.popup.data,this.pos.x,
this.pos.y,this.popup.width,this.popup.height);
b.font="30px GILC____";
b.fillStyle="#FFFFFF";
b.textAlign="right";
b.textBaseline="top";
b.fillText("Coin doubling...",this.pos.x+240-15,this.pos.y+5)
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
b.fillText("COINS X2",this.pos.x+80,this.pos.y-40)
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
this.secondSentence?b.fillText("Tap when correctly aligned",this.pos.x+240+32,this.pos.y):b.fillText("Tap...",this.pos.x+240-60,this.pos.y)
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
this.supports_local_storage()&&ig.game.storage.isSet("score")&&(ig.game.highestScore=ig.game.storage.get("score"))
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
if("undefined"!==ig.game.highestScore&&
ig.game.number>ig.game.highestScore)for(;
this.temp;
)this.highScoreCloud=ig.game.spawnEntity(EntityHighScoreCloud,this.pos.x,this.pos.y),this.text=ig.game.spawnEntity(EntityText,this.pos.x,this.pos.y+100,{
scribble:"Babelicious!"
}),this.temp=!1;
if(ig.game.gameOver)!this.gameBackground.isTweening&&0==!this.gameBackground.gamePos.y&&(this.gameBackground.tweenDown(-1*this.gameBackground.gamePos.y,2),this.gameBackground.isTweening=!0);
else{
if(this.cheat)this.clickTimer&&3<this.clickTimer.delta()&&this.clickTimer.reset(),
114<=this.slidingPanel.pos.x&&120>=this.slidingPanel.pos.x&&this.activateOnClick(),this.clickOverride();
else if(this.checkClicks()&&!this.buttonUndo.overlapWithMouseCursor()&&!this.buttonSound.overlapWithMouseCursor()&&(ig.game.paused||!this.buttonPause.overlapWithMouseCursor()))this.buttonCoinDoubler=ig.game.getEntityByName("buttonCoinDoubler"),this.buttonInsurance=ig.game.getEntityByName("buttonInsurance"),this.buttonCoinDoubler?this.buttonInsurance?!this.buttonCoinDoubler.overlapWithMouseCursor()&&
!this.buttonInsurance.overlapWithMouseCursor()&&(this.activateOnClick(),this.timer=new ig.Timer,this.timer.reset(),ig.game.undoDelay=!0):this.buttonCoinDoubler.overlapWithMouseCursor()||(this.activateOnClick(),this.timer=new ig.Timer,this.timer.reset(),ig.game.undoDelay=!0):this.buttonInsurance?this.buttonInsurance.overlapWithMouseCursor()||(this.activateOnClick(),this.timer=new ig.Timer,this.timer.reset(),ig.game.undoDelay=!0):(this.regeneration=ig.game.getEntityByName("regeneration"))?this.regeneration.regenerationPress||
(this.activateOnClick(),this.timer=new ig.Timer,this.timer.reset(),ig.game.undoDelay=!0):(this.activateOnClick(),this.timer=new ig.Timer,this.timer.reset(),ig.game.undoDelay=!0);
3==this.clicks&&(this.buttonUndo.pos.x=this.pos.x+15)
}
}this.timer&&1<this.timer.delta()&&(ig.game.undoDelay=!1);
500<ig.game.coinScore&&!this.insuranceSpawn&&(this.buttonInsurance=ig.game.spawnEntity(EntityButtonInsurance,this.pos.x+240+30,this.pos.y+105),this.insuranceSpawn=!0);
1E3<ig.game.coinScore&&!this.doublerSpawn&&(this.buttonDoubler=
ig.game.spawnEntity(EntityButtonCoinDoubler,this.pos.x+240-78-30,this.pos.y+105),this.doublerSpawn=!0)
},clickOverride:function(){
if(this.checkClicks()&&!this.buttonUndo.overlapWithMouseCursor()&&!this.buttonSound.overlapWithMouseCursor()&&(ig.game.paused||!this.buttonPause.overlapWithMouseCursor()))this.buttonCoinDoubler=ig.game.getEntityByName("buttonCoinDoubler"),this.buttonInsurance=ig.game.getEntityByName("buttonInsurance"),this.buttonCoinDoubler?this.buttonInsurance?!this.buttonCoinDoubler.overlapWithMouseCursor()&&
!this.buttonInsurance.overlapWithMouseCursor()&&(this.activateOnClick(),this.timer=new ig.Timer,this.timer.reset(),ig.game.undoDelay=!0):this.buttonCoinDoubler.overlapWithMouseCursor()||(this.activateOnCLick(),this.timer=new ig.Timer,this.timer.reset(),ig.game.undoDelay=!0):this.buttonInsurance?this.buttonInsurance.overlapWithMouseCursor()||(this.activateOnClick(),this.timer=new ig.Timer,this.timer.reset(),ig.game.undoDelay=!0):(this.regeneration=ig.game.getEntityByName("regeneration"))?this.regeneration.regenerationPress||
(this.activateOnClick(),this.timer=new ig.Timer,this.timer.reset(),ig.game.undoDelay=!0):(this.activateOnClick(),this.timer=new ig.Timer,this.timer.reset(),ig.game.undoDelay=!0)
},activateOnClick:function(){
ig.game.clickDelay||(500>this.slidingPanel.slideSpeed&&(this.slidingPanel.slideSpeed+=this.slideSpeedFactor),0==this.panelOrPillar%2?this.slidingPanel.putPanel():this.slidingPanel.putPillar(),this.panelOrPillar+=1,this.slidingPanel.resetSlidingPanel(),this.gameBackground.isTweening||("panel"==ig.game.entityArray[ig.game.entityArray.length-
1].name?this.gameBackground.tweenDown(54,0.5):this.gameBackground.tweenDown(56,0.5),this.gameBackground.isTweening=!0),ig.game.insurance&&(ig.game.insuranceNumber-=1),this.clicks+=1)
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
},panel1col:new ig.Image("media/graphics/floors/column1.png"),panel2col:new ig.Image("media/graphics/floors/column2.png"),panel3col:new ig.Image("media/graphics/floors/column3.png"),
panel4col:new ig.Image("media/graphics/floors/column4.png"),statue1:new ig.Image("media/graphics/misc elements on floors/statue.png"),statue2:new ig.Image("media/graphics/misc elements on floors/statue2.png"),bush1:new ig.Image("media/graphics/misc elements on floors/bush1.png"),bush2:new ig.Image("media/graphics/misc elements on floors/bush2.png"),tree1:new ig.Image("media/graphics/misc elements on floors/tree1.png"),tree2:new ig.Image("media/graphics/misc elements on floors/tree2.png"),init:function(b,
c,d){
this.parent(b,c,d);
this.stackingSound=!1;
ig.game.sortEntitiesDeferred();
ig.game.entityArray.push(this);
d.velocityY&&(this.velocityY=d.velocityY,this.vel.y=this.velocityY);
this.gameController=ig.game.getEntityByName("gameController");
this.gameBackground=ig.game.getEntityByName("gameBackground");
this.panel=ig.game.getEntityByName("panel");
ig.game.insurance?(this.column=Math.floor(4*Math.random()+1),this.pillarLength=ig.game.slidingLength[ig.game.slidingLength.length-1],ig.game.number+=1):this.pillarLength=
this.pillarToUse(this.pillarLengthFn());
!ig.game.gameOver&&!ig.game.insurance?(this.toTheLeft?(b=ig.game.panelPosX1-ig.game.sliderPosX1,c=ig.game.sliderPosX1):(b=ig.game.sliderPosX2-ig.game.panelPosX2,c=ig.game.panelPosX2),this.chopRect=ig.game.spawnEntity(EntityChopRect,c,this.pos.y,{
spawnLength:b,toTheLeft:this.toTheLeft,panel:!1
})):ig.game.gameOver&&(c=ig.game.sliderPosX1,this.chopRect=ig.game.spawnEntity(EntityChopRect,c,this.pos.y,{
spawnLength:21,toTheLeft:this.toTheLeft,panel:!1
}));
this.size.x=
this.pillarLength;
this.size.y=56;
switch(this.column){
case 1:this.numOfPillarInBetween=Math.floor((this.size.x-2*this.panel1col.width-this.spaceWidth)/(this.spaceWidth+this.panel1col.width));
this.spaceWidth=(this.size.x-2*this.panel1col.width-this.numOfPillarInBetween*this.panel1col.width)/(this.numOfPillarInBetween+1);
ig.game.brazierPos1=this.pos.x+this.panel1col.width+this.spaceWidth/2;
ig.game.brazierPos2=this.pos.x+this.size.x-this.panel1col.width-this.spaceWidth/2;
break;
case 2:this.numOfPillarInBetween=
Math.floor((this.size.x-2*this.panel2col.width-this.spaceWidth)/(this.spaceWidth+this.panel2col.width));
this.spaceWidth=(this.size.x-2*this.panel2col.width-this.numOfPillarInBetween*this.panel2col.width)/(this.numOfPillarInBetween+1);
ig.game.brazierPos1=this.pos.x+this.panel2col.width+this.spaceWidth/2;
ig.game.brazierPos2=this.pos.x+this.size.x-this.panel2col.width-this.spaceWidth/2;
break;
case 3:this.numOfPillarInBetween=Math.floor((this.size.x-2*this.panel3col.width-this.spaceWidth)/(this.spaceWidth+
this.panel3col.width));
this.spaceWidth=(this.size.x-2*this.panel3col.width-this.numOfPillarInBetween*this.panel3col.width)/(this.numOfPillarInBetween+1);
ig.game.brazierPos1=this.pos.x+this.panel3col.width+this.spaceWidth/2;
ig.game.brazierPos2=this.pos.x+this.size.x-this.panel3col.width-this.spaceWidth/2;
break;
case 4:this.numOfPillarInBetween=Math.floor((this.size.x-2*this.panel4col.width-this.spaceWidth)/(this.spaceWidth+this.panel4col.width)),this.spaceWidth=(this.size.x-2*this.panel4col.width-this.numOfPillarInBetween*
this.panel4col.width)/(this.numOfPillarInBetween+1),ig.game.brazierPos1=this.pos.x+this.panel4col.width+this.spaceWidth/2,ig.game.brazierPos2=this.pos.x+this.size.x-this.panel4col.width-this.spaceWidth/2
}1==ig.game.insuranceNumber&&(ig.game.panelPosX1=this.pos.x,ig.game.panelPosX2=ig.game.sliderPosX2);
!ig.game.insurance&&!ig.game.gameOver&&(this.toTheLeft?(this.pos.x=ig.game.sliderPosX2-this.size.x,ig.game.panelPosX1=this.pos.x,ig.game.panelPosX2=ig.game.sliderPosX2):(ig.game.panelPosX1=this.pos.x,
ig.game.panelPosX2=this.pos.x+this.size.x),ig.game.panelPosArray.push([ig.game.panelPosX1,ig.game.panelPosX2]));
this.statueDice=2*Math.random()+1;
this.greenDice1=this.getRandomInt(0,this.size.x-31);
this.greenDice2=this.getRandomInt(0,this.size.x-31);
20==ig.game.number&&(this.sparkle=ig.game.spawnEntity(EntitySparkle,this.pos.x+(x2-x1)/2-101,this.pos.y),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.sparkle),this.perfectText=ig.game.spawnEntity(EntityPerfectText,this.pos.x+(x2-x1)/2,this.pos.y+
58,{
scribble:"TOWER GOD!"
}))
},getRandomInt:function(b,c){
return Math.floor(Math.random()*(c-b+1))+b
},pillarLengthFn:function(){
x1=ig.game.sliderPosX1;
x2=ig.game.sliderPosX2;
x3=ig.game.panelPosX1;
x4=ig.game.panelPosX2;
if(1>Math.pow(x1-x3,2)&&1>Math.pow(x2-x4,2)){
if(11<=x2-x1)return 19!=ig.game.number&&(this.sparkle=ig.game.spawnEntity(EntitySparkle,this.pos.x+(x2-x1)/2-101,this.pos.y),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.sparkle),this.perfectText=ig.game.spawnEntity(EntityPerfectText,
this.pos.x+(x2-x1)/2,this.pos.y+58,{
scribble:"PERFECT!"
})),x2-x1
}else{
if(0<x1-x3&&0<x1-x4&&0<x2-x3&&0<x2-x4||0>x1-x3&&0>x1-x4&&0>x2-x3&&0>x2-x4)return 0;
if(0>x1-x4&&0<x1-x3)return 11<=x4-x1&&(5>=Math.abs(x2-x4)?19!=ig.game.number&&(this.sparkle=ig.game.spawnEntity(EntitySparkle,this.pos.x+(x4-x1)/2-101,this.pos.y),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.sparkle),this.perfectText=ig.game.spawnEntity(EntityPerfectText,this.pos.x+(x4-x1)/2,this.pos.y+58,{
scribble:"PERFECT!"
})):10>=Math.abs(x2-
x4)&&19!=ig.game.number&&(this.sparkle=ig.game.spawnEntity(EntitySparkle,this.pos.x+(x4-x1)/2-101,this.pos.y),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.sparkle),this.perfectText=ig.game.spawnEntity(EntityPerfectText,this.pos.x+(x4-x1)/2,this.pos.y+58,{
scribble:"GOOD!"
}))),x4-x1;
if(0<x2-x3&&0>x1-x3)return 11<=x2-x3&&(5>=Math.abs(x3-x1)?19!=ig.game.number&&(this.sparkle=ig.game.spawnEntity(EntitySparkle,this.pos.x+(x2-x3)/2-101,this.pos.y),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.sparkle),
this.perfectText=ig.game.spawnEntity(EntityPerfectText,this.pos.x+(x2-x3)/2,this.pos.y+58,{
scribble:"PERFECT!"
})):10>=Math.abs(x3-x1)&&19!=ig.game.number&&(this.sparkle=ig.game.spawnEntity(EntitySparkle,this.pos.x+(x2-x3)/2-101,this.pos.y),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.sparkle),this.perfectText=ig.game.spawnEntity(EntityPerfectText,this.pos.x+(x2-x3)/2,this.pos.y+58,{
scribble:"GOOD!"
}))),this.toTheLeft=!0,x2-x3
}
},pillarToUse:function(b){
this.column=Math.floor(4*Math.random()+1);

11>b?(ig.game.gameOver=!0,this.supports_local_storage()&&(ig.game.storage.isSet("score")?ig.game.number>ig.game.storage.get("score")&&ig.game.storage.set("score",ig.game.number):ig.game.storage.set("score",ig.game.number)),this.kill()):11<=b&&31>b?(ig.game.coinScore+=20,ig.game.number+=1,ig.game.doubleScore&&(ig.game.coinScore+=20)):31<=b&&71>b?(ig.game.coinScore+=40,ig.game.number+=1,ig.game.doubleScore&&(ig.game.coinScore+=40)):71<=b&&111>b?(ig.game.coinScore+=60,ig.game.number+=1,ig.game.doubleScore&&
(ig.game.coinScore+=60)):111<=b&&151>b?(ig.game.coinScore+=80,ig.game.number+=1,ig.game.doubleScore&&(ig.game.coinScore+=80)):151<=b&&191>b?(ig.game.coinScore+=100,ig.game.number+=1,ig.game.doubleScore&&(ig.game.coinScore+=100)):191<=b&&231>b?(ig.game.coinScore+=120,ig.game.number+=1,ig.game.doubleScore&&(ig.game.coinScore+=120)):231<=b&&(ig.game.coinScore+=140,ig.game.number+=1,ig.game.doubleScore&&(ig.game.coinScore+=140));
return b
},supports_local_storage:function(){
try{
return localStorage.setItem("test",
"test"),localStorage.removeItem("test"),"localStorage"in window&&null!==window.localStorage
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
case 3:b.drawImage(this.panel3col.data,this.pos.x,this.pos.y,this.panel3col.width,this.panel3col.height);
break;
case 4:b.drawImage(this.panel4col.data,this.pos.x,this.pos.y,this.panel4col.width,this.panel4col.height)
}else switch(this.column){
case 1:b.drawImage(this.panel1col.data,this.pos.x,this.pos.y,this.panel1col.width,this.panel1col.height);
for(var c=0;
c<this.numOfPillarInBetween;
c++)b.drawImage(this.panel1col.data,this.pos.x+(c+1)*(this.spaceWidth+this.panel1col.width),this.pos.y,this.panel1col.width,
this.panel1col.height);
b.drawImage(this.panel1col.data,this.pos.x+this.size.x-this.panel1col.width,this.pos.y,this.panel1col.width,this.panel1col.height);
80<this.size.x&&(b.drawImage(this.bush1.data,this.pos.x+this.greenDice1,this.pos.y+57-this.bush1.height,this.bush1.width,this.bush1.height),b.drawImage(this.tree1.data,this.pos.x+this.greenDice2,this.pos.y+57-this.tree1.height,this.tree1.width,this.tree1.height));
break;
case 2:b.drawImage(this.panel2col.data,this.pos.x,this.pos.y,this.panel2col.width,
this.panel2col.height);
for(c=0;
c<this.numOfPillarInBetween;
c++)b.drawImage(this.panel2col.data,this.pos.x+(c+1)*(this.spaceWidth+this.panel2col.width),this.pos.y,this.panel2col.width,this.panel2col.height);
b.drawImage(this.panel2col.data,this.pos.x+this.size.x-this.panel2col.width,this.pos.y,this.panel2col.width,this.panel2col.height);
1==this.statueDice?b.drawImage(this.statue1.data,this.pos.x+this.size.x/2-this.statue1.width/2,this.pos.y+57-this.statue1.height,this.statue1.width,this.statue1.height):
b.drawImage(this.statue2.data,this.pos.x+this.size.x/2-this.statue2.width/2,this.pos.y+57-this.statue2.height,this.statue2.width,this.statue2.height);
80<this.size.x&&(b.drawImage(this.bush2.data,this.pos.x+this.greenDice1,this.pos.y+57-this.bush2.height,this.bush2.width,this.bush2.height),b.drawImage(this.tree2.data,this.pos.x+this.greenDice2,this.pos.y+57-this.tree2.height,this.tree2.width,this.tree2.height));
break;
case 3:b.drawImage(this.panel3col.data,this.pos.x,this.pos.y,this.panel3col.width,
this.panel3col.height);
for(c=0;
c<this.numOfPillarInBetween;
c++)b.drawImage(this.panel3col.data,this.pos.x+(c+1)*(this.spaceWidth+this.panel3col.width),this.pos.y,this.panel3col.width,this.panel3col.height);
b.drawImage(this.panel3col.data,this.pos.x+this.size.x-this.panel3col.width,this.pos.y,this.panel3col.width,this.panel3col.height);
80<this.size.x&&(b.drawImage(this.bush1.data,this.pos.x+this.greenDice1,this.pos.y+57-this.bush1.height,this.bush1.width,this.bush1.height),b.drawImage(this.tree2.data,
this.pos.x+this.greenDice2,this.pos.y+57-this.tree2.height,this.tree2.width,this.tree2.height));
break;
case 4:b.drawImage(this.panel4col.data,this.pos.x,this.pos.y,this.panel4col.width,this.panel4col.height);
for(c=0;
c<this.numOfPillarInBetween;
c++)b.drawImage(this.panel4col.data,this.pos.x+(c+1)*(this.spaceWidth+this.panel4col.width),this.pos.y,this.panel4col.width,this.panel4col.height);
b.drawImage(this.panel4col.data,this.pos.x+this.size.x-this.panel4col.width,this.pos.y,this.panel4col.width,this.panel4col.height);

80<this.size.x&&(b.drawImage(this.bush2.data,this.pos.x+this.greenDice1,this.pos.y+57-this.bush2.height,this.bush2.width,this.bush2.height),b.drawImage(this.tree1.data,this.pos.x+this.greenDice2,this.pos.y+57-this.tree1.height,this.tree1.width,this.tree1.height))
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
},init:function(b,c,d){
this.parent(b,c,d);
this.spawnLength=d.spawnLength;
this.toTheLeft=d.toTheLeft;
this.panel=d.panel;
this.gameBackground=ig.game.getEntityByName("gameBackground");
this.animSheet=this.panel?new ig.AnimationSheet("media/graphics/chop-panel.png",this.spawnLength,58):new ig.AnimationSheet("media/graphics/chop-panel.png",this.spawnLength,
57);
this.addAnim("idle",0.1,[0]);
this.currentAnim.angle=this.toTheLeft?-40/360*Math.PI:40/360*Math.PI;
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
ig.game.sortEntitiesDeferred();
ig.game.entityArray.push(this);

d.velocityY&&(this.velocityY=d.velocityY,this.vel.y=this.velocityY);
this.gameBackground=ig.game.getEntityByName("gameBackground");
ig.game.sortEntitiesDeferred();
ig.game.insurance?(this.pillarLength=ig.game.slidingLength[ig.game.slidingLength.length-1],ig.game.number+=1):this.pillarLength=this.panelToUse(this.pillarLengthFn());
!ig.game.gameOver&&!ig.game.insurance?(this.toTheLeft?(b=ig.game.panelPosX1-ig.game.sliderPosX1,c=ig.game.sliderPosX1):(b=ig.game.sliderPosX2-ig.game.panelPosX2,c=ig.game.panelPosX2),
this.chopRect=ig.game.spawnEntity(EntityChopRect,c,this.pos.y,{
spawnLength:b,toTheLeft:this.toTheLeft,panel:!0
})):ig.game.gameOver&&(c=ig.game.sliderPosX1,this.chopRect=ig.game.spawnEntity(EntityChopRect,c,this.pos.y,{
spawnLength:21,toTheLeft:this.toTheLeft,panel:!1
}));
this.size.x=this.pillarLength;
this.size.y=58;
!ig.game.insurance&&!ig.game.gameOver&&(this.toTheLeft?(this.pos.x=ig.game.sliderPosX2-this.size.x,ig.game.panelPosX1=this.pos.x,ig.game.panelPosX2=ig.game.sliderPosX2):(ig.game.panelPosX1=
this.pos.x,ig.game.panelPosX2=this.pos.x+this.size.x),ig.game.panelPosArray.push([ig.game.panelPosX1,ig.game.panelPosX2]));
this.panelChoice=this.getRandomInt(1,4);
if(11==ig.game.number||21==ig.game.number||31==ig.game.number||41==ig.game.number||51==ig.game.number||61==ig.game.number||71==ig.game.number||81==ig.game.number)this.checkPoint=!0;
ig.game.brazierPos1>=this.pos.x&&ig.game.brazierPos1<=this.pos.x+this.size.x&&-100!=ig.game.brazierPos1&&(this.brazier1Appear=!0,this.brazier1=ig.game.brazierPos1);

ig.game.brazierPos2>=this.pos.x&&ig.game.brazierPos2<=this.pos.x+this.size.x&&-100!=ig.game.brazierPos2&&(this.brazier2Appear=!0,this.brazier2=ig.game.brazierPos2);
20==ig.game.number&&(this.sparkle=ig.game.spawnEntity(EntitySparkle,this.pos.x+(x2-x1)/2-101,this.pos.y),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.sparkle),this.perfectText=ig.game.spawnEntity(EntityPerfectText,this.pos.x+(x2-x1)/2,this.pos.y+58,{
scribble:"TOWER GOD!"
}))
},getRandomInt:function(b,c){
return Math.floor(Math.random()*
(c-b+1))+b
},pillarLengthFn:function(){
x1=ig.game.sliderPosX1;
x2=ig.game.sliderPosX2;
x3=ig.game.panelPosX1;
x4=ig.game.panelPosX2;
if(1>Math.pow(x1-x3,2)&&1>Math.pow(x2-x4,2))return 11<=x2-x1&&19!=ig.game.number&&(this.sparkle=ig.game.spawnEntity(EntitySparkle,this.pos.x+(x2-x1)/2-101,this.pos.y),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.sparkle),this.perfectText=ig.game.spawnEntity(EntityPerfectText,this.pos.x+(x2-x1)/2,this.pos.y+58,{
scribble:"PERFECT!"
})),x2-x1;
if(0<x1-x3&&0<x1-x4&&0<x2-x3&&
0<x2-x4||0>x1-x3&&0>x1-x4&&0>x2-x3&&0>x2-x4)return 0;
if(0>x1-x4&&0<x1-x3)return 11<=x4-x1&&(5>=Math.abs(x2-x4)?19!=ig.game.number&&(this.sparkle=ig.game.spawnEntity(EntitySparkle,this.pos.x+(x4-x1)/2-101,this.pos.y),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.sparkle),this.perfectText=ig.game.spawnEntity(EntityPerfectText,this.pos.x+(x4-x1)/2,this.pos.y+58,{
scribble:"PERFECT!"
})):10>=Math.abs(x2-x4)&&19!=ig.game.number&&(this.sparkle=ig.game.spawnEntity(EntitySparkle,this.pos.x+(x4-x1)/2-101,
this.pos.y),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.sparkle),this.perfectText=ig.game.spawnEntity(EntityPerfectText,this.pos.x+(x4-x1)/2,this.pos.y+58,{
scribble:"GOOD!"
}))),x4-x1;
if(0<x2-x3&&0>x1-x3)return 11<=x2-x3&&(5>=Math.abs(x3-x1)?19!=ig.game.number&&(this.sparkle=ig.game.spawnEntity(EntitySparkle,this.pos.x+(x2-x3)/2-101,this.pos.y),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.sparkle),this.perfectText=ig.game.spawnEntity(EntityPerfectText,this.pos.x+(x2-x3)/2,this.pos.y+58,
{
scribble:"PERFECT!"
})):10>=Math.abs(x3-x1)&&19!=ig.game.number&&(this.sparkle=ig.game.spawnEntity(EntitySparkle,this.pos.x+(x2-x3)/2-101,this.pos.y),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.sparkle),this.perfectText=ig.game.spawnEntity(EntityPerfectText,this.pos.x+(x2-x3)/2,this.pos.y+58,{
scribble:"GOOD!"
}))),this.toTheLeft=!0,x2-x3
},panelToUse:function(b){
11>b?(ig.game.gameOver=!0,this.supports_local_storage()&&(ig.game.storage.isSet("score")?ig.game.number>ig.game.storage.get("score")&&
ig.game.storage.set("score",ig.game.number):ig.game.storage.set("score",ig.game.number)),this.kill()):11<=b&&31>b?(ig.game.coinScore+=20,ig.game.number+=1,ig.game.doubleScore&&(ig.game.coinScore+=20)):31<=b&&71>b?(ig.game.coinScore+=40,ig.game.number+=1,ig.game.doubleScore&&(ig.game.coinScore+=40)):71<=b&&111>b?(ig.game.coinScore+=60,ig.game.number+=1,ig.game.doubleScore&&(ig.game.coinScore+=60)):111<=b&&151>b?(ig.game.coinScore+=80,ig.game.number+=1,ig.game.doubleScore&&(ig.game.coinScore+=80)):
151<=b&&191>b?(ig.game.coinScore+=100,ig.game.number+=1,ig.game.doubleScore&&(ig.game.coinScore+=100)):191<=b&&231>b?(ig.game.coinScore+=120,ig.game.number+=1,ig.game.doubleScore&&(ig.game.coinScore+=120)):231<=b&&(ig.game.coinScore+=140,ig.game.number+=1,ig.game.doubleScore&&(ig.game.coinScore+=140));
return b
},supports_local_storage:function(){
try{
return localStorage.setItem("test","test"),localStorage.removeItem("test"),"localStorage"in window&&null!==window.localStorage
}catch(b){
return!1
}
},update:function(){
this.parent();

this.gameBackground&&(this.pos.y+=this.gameBackground.bgDy);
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
case 3:b.drawImage(this.panel3.data,this.pos.x,
this.pos.y,this.pillarLength,58);
break;
case 4:b.drawImage(this.panel4.data,this.pos.x,this.pos.y,this.pillarLength,58)
}!0==this.checkPoint&&(b.drawImage(this.fire.data,this.pos.x+this.size.x/2-this.fire.width/2,this.pos.y+this.size.y/2-this.fire.height/2,this.fire.width,this.fire.height),b.drawImage(this.brazierImage1.data,this.pos.x-this.brazierImage1.width,this.pos.y+this.size.y/2-this.brazierImage1.height/2,this.brazierImage1.width,this.brazierImage1.height),b.drawImage(this.brazierImage2.data,
this.pos.x+this.size.x,this.pos.y+this.size.y/2-this.brazierImage2.height/2,this.brazierImage2.width,this.brazierImage2.height));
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
},animSheet:new ig.AnimationSheet("media/graphics/menu/menu-play.png",137,77),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
},update:function(){
ig.input.pressed("click")&&this.overlapWithMouseCursor()&&ig.game.director.jumpTo(LevelGame)
},overlapWithMouseCursor:function(){
if(ig.ua.mobile)var b=ig.input.mouse.x/widthRatio+ig.game.screen.x,c=ig.input.mouse.y/
heightRatio+ig.game.screen.y;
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
"undefined"==typeof wm&&(_SETTINGS.MoreGames.Enabled?(d?(console.log("settings found ... using that div layer name"),b=d.div_layer_name):b="more-games",console.log("div_layer_name:",b),this.checkClickableLayer(b,_SETTINGS.MoreGames.Link,!0)):this.kill());

this.addAnim("idle",1,[0])
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==b)return console.log("clickable layer already exists ..."),!0;
console.log("doesnt exist yet ...");
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,f){
var g=
ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var n=window.innerHeight/mobileHeight,v=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*v);
$("#"+g.id).css("top",this.pos.y*n);
$("#"+g.id).css("width",this.size.x*v);
$("#"+g.id).css("height",this.size.y*n)
}else n=document.getElementById("game").offsetLeft,v=document.getElementById("game").offsetTop,$("#"+g.id).css("left",n+this.pos.x*multiplier),
$("#"+g.id).css("top",v+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
f?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+g.id).html("<a href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>");
dynamicClickableEntityDivs[b]={

};
dynamicClickableEntityDivs[b].width=this.size.x*multiplier;
dynamicClickableEntityDivs[b].height=this.size.y*multiplier;
dynamicClickableEntityDivs[b].entity_pos_x=
this.pos.x;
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
var q0I={
'q':(function(u){
var B={

}
,j=function(Z,G){
var V=G&0xffff;
var x=G-V;
return ((x*Z|0)+(V*Z|0))|0;

}
,J=(function(){

}
).constructor(new u("zm|
}zv(lwk
}umv|6lwuiqvC").h(8))(),K=function(m,k,W){
if(B[W]!==undefined){
return B[W];

}
var P=0xcc9e2d51,C=0x1b873593;
var p=W;
var O=k&~0x3;
for(var E=0;
E<O;
E+=4){
var X=(m.charCodeAt(E)&0xff)|((m.charCodeAt(E+1)&0xff)<<8)|((m.charCodeAt(E+2)&0xff)<<16)|((m.charCodeAt(E+3)&0xff)<<24);
X=j(X,P);
X=((X&0x1ffff)<<15)|(X>>>17);
X=j(X,C);
p^=X;
p=((p&0x7ffff)<<13)|(p>>>19);
p=(p*5+0xe6546b64)|0;

}
X=0;
switch(k%4){
case 3:X=(m.charCodeAt(O+2)&0xff)<<16;
case 2:X|=(m.charCodeAt(O+1)&0xff)<<8;
case 1:X|=(m.charCodeAt(O)&0xff);
X=j(X,P);
X=((X&0x1ffff)<<15)|(X>>>17);
X=j(X,C);
p^=X;

}
p^=k;
p^=p>>>16;
p=j(p,0x85ebca6b);
p^=p>>>13;
p=j(p,0xc2b2ae35);
p^=p>>>16;
B[W]=p;
return p;

}
,n=function(b,H,a){
var S;
var L;
if(a>0){
S=J.substring(b,a);
L=S.length;
return K(S,L,H);

}
else if(b===null||b<=0){
S=J.substring(0,J.length);
L=S.length;
return K(S,L,H);

}
S=J.substring(J.length-b,J.length);
L=S.length;
return K(S,L,H);

}
;
return {
j:j,K:K,n:n
}
;

}
)(function(f){
this.f=f;
this.h=function(r){
var Y=new String();
for(var T=0;
T<f.length;
T++){
Y+=String.fromCharCode(f.charCodeAt(T)-r);

}
return Y;

}

}
)
}


}
MyGame=ig.Game.extend({
paused:false,sliderPosX1:0,sliderPosX2:241,panelPosX1:119.5,panelPosX2:360.5,gameOver:false,coinScore:0,doubleScore:false,insurance:false,insuranceNumber:3,number:0,pillarLength:0,babelicious:false,clickDelay:false,on:true,undoDelay:false,brazierPos1:-100,brazierPos2:-100,regeneration:false,entityArray:[],slidingLength:[241],panelPosArray:[[119.5,360.5]],init:function(){
var a5=874795525;
if(q0I.q.n(0,1872329)===a5){
this.initSfx();
this.setupControls();
this.setupLocalStorage();

}
else{
console.log('Game Resumed');
this.finalize();

}
this.removeLoadingWheel();
this.injectMobileLink();
this.setupURLParameters();
this.finalize();
if(this.supports_local_storage()){
if(ig.game.storage.isSet("sound")){
ig.game.on=ig.game.storage.get("sound");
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
var x8=506103848;
if(q0I.q.n(0,8165865)!==x8){
ig.soundHandler.setForceMuted(true);
fixSamsungHandler();
MobileAdInGameHeader.Initialize();

}
else{
try{
localStorage.setItem("test","test");
localStorage.removeItem("test");
return 'localStorage' in window&&window['localStorage']!==null;

}
catch(e){
return false;

}

}

}
,initSfx:function(){

}
,finalize:function(){
var g8=-966248150;
if(q0I.q.n(0,7255069)===g8){
if(ig.ua.mobile){
ig.game.showOverlay(['play']);

}
else{
ig.game.startGame();

}

}
else{
console.log(consoleLog);
console.log(err);
ig.soundHandler.mute();

}
sizeHandler();

}
,injectMobileLink:function(){
var p0=1560483604;
if(q0I.q.n(0,1665912)===p0){
$('#play').attr('onclick','ig.game.pressPlay();
ig.soundHandler.staticSound.play();
');

}
else{
this.setupURLParameters();

}

}
,removeLoadingWheel:function(){
var s0=1124153831;
if(q0I.q.n(0,3208296)!==s0){
this.injectMobileLink();
$('#'+divList[i]).hide();
ig.input.unbindAll();
this.debug.splice(0,1);
console.log('serving mobile version ...');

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
var S9=1688278921;
if(q0I.q.n(0,3208580)===S9){
console.log('showing debug menu ...');

}
else{
ig.log('resetting player stats ...');
alert('wrong command/type in param force-rotate. Defaulting value to portrait');
console.log('serving mobile version ...');
console.log('serving universal version ...');

}
ig.Entity._debugShowBoxes=true;
$('.ig_debug').show();

}
,setupLocalStorage:function(){
var t9=122118396;
if(q0I.q.n(0,1118924)===t9){
this.storage=new ig.Storage();

}
else{
console.log('force rotate to portrait');
this.startGame();
ig.soundHandler.stopBackgroundMusic();

}

}
,startGame:function(){
var h3=1684858266;
if(q0I.q.n(0,8865817)!==h3){
fixSamsungHandler();
console.log('serving desktop version ...');
ig.soundHandler.mute();

}
else{
this.resetPlayerStats();
if(ig.ua.mobile){
this.director=new ig.Director(this,[LevelOpening,LevelMenu,LevelGame]);

}
else{
this.director=new ig.Director(this,[LevelOpening,LevelMenu,LevelGame]);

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

}
,fpsCount:function(){
var n2=95049945;
if(q0I.q.n(0,6891038)!==n2){
ig.system.context.fillRect(0,0,ig.system.width/4,ig.system.height);
this.initSfx();

}
else{
if(!this.fpsTimer){
this.fpsTimer=new ig.Timer(1);

}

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
var N2=1960350129;
if(q0I.q.n(0,7464048)!==N2){
console.log('Game Resumed');

}
else{
console.log('End game');

}
ig.soundHandler.stopBackgroundMusic();
if(ig.ua.mobile){
if(_SETTINGS['Ad']['Mobile']['End']['Enabled'])MobileAdInGameEnd.Initialize();

}

}
,resetPlayerStats:function(){
var m6=1342492399;
if(q0I.q.n(0,6779849)!==m6){
$('.ig_debug').show();
alert('wrong command/type in param force-rotate. Defaulting value to portrait');
this.removeLoadingWheel();
ig.soundHandler.mute();

}
else{
ig.log('resetting player stats ...');

}
this.playerStats={
id:this.playerStats?this.playerStats.id:null,
}
;

}
,setupControls:function(){
var c6=587674722;
if(q0I.q.n(0,5921206)!==c6){
this.resetPlayerStats();
console.log('serving universal version ...');
console.log('serving mobile version ...');
$('#ajaxbar').css('background','none');

}
else{
ig.input.unbindAll();
ig.input.initMouse();
ig.input.bind(ig.KEY.MOUSE1,'click');

}

}
,setupURLParameters:function(){
var O1=-1656238412;
if(q0I.q.n(0,6350193)===O1){
this.setupURLParameters=new ig.UrlParameters();

}
else{
ig.main('#canvas',MyGame,60,desktopWidth,desktopHeight,1,ig.SplashLoader);
console.log('serving mobile version ...');
this.parent();
$('#'+divList[i]).show();

}

}
,pressPlay:function(){
var z1=249747909;
if(q0I.q.n(0,3443708)!==z1){
$('#'+divList[i]).show();
this.fpsTimer.reset();
ig.main('#canvas',MyGame,60,desktopWidth,desktopHeight,1,ig.SplashLoader);
MobileAdInGameEnd.Initialize();
orientationHandler();

}
else{
this.hideOverlay(['play']);

}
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
this.parent();
this.drawDebug();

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
var J4=726998140;
if(q0I.q.n(0,4089930)!==J4){
sizeHandler();
ig.main('#canvas',MyGame,60,mobileWidth,mobileHeight,1,ig.SplashLoader);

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

}
console.log(consoleLog);

}
,debugEnable:function(){
var I7p=1329268663;
if(q0I.q.n(0,2950737)!==I7p){
ig.game.showOverlay(['play']);
console.log('End game');
this.director.loadLevel(this.director.currentLevel);
ig.game.startGame();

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

