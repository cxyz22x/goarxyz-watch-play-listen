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
Enabled:!1,Link:"http://google.com",Width:280,Height:34
}
},MoreGames:{
Enabled:!0,
Link:""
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
if(q===c&&1===n.nodeType)if(q="data-"+b.replace(sc,"-$1").toLowerCase(),q=n.getAttribute(q),"string"==typeof q){
try{
q="true"===q?!0:"false"===q?!1:"null"===q?null:+q+""===q?+q:tc.test(q)?e.parseJSON(q):q
}catch(aa){

}e.data(n,b,q)
}else q=c;
return q
}function f(n){
for(var b in n)if(!("data"===b&&e.isEmptyObject(n[b]))&&"toJSON"!==b)return!1;
return!0
}function g(){
return!1
}function m(){
return!0
}function r(n){
return!n||!n.parentNode||11===n.parentNode.nodeType
}function z(n,
b){
do n=n[b];
while(n&&1!==n.nodeType);
return n
}function u(n,b,q){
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
if(uc.test(b))return e.filter(b,c,!q);
b=e.filter(b,c)
}return e.grep(n,function(n){
return 0<=e.inArray(n,b)===q
})
}function v(n){
var b=wb.split("|");
n=n.createDocumentFragment();
if(n.createElement)for(;
b.length;
)n.createElement(b.pop());

return n
}function A(n,b){
if(1===b.nodeType&&e.hasData(n)){
var q,c,d;
c=e._data(n);
var y=e._data(b,c),t=c.events;
if(t)for(q in delete y.handle,y.events={

},t){
c=0;
for(d=t[q].length;
c<d;
c++)e.event.add(b,q,t[q][c])
}y.data&&(y.data=e.extend({

},y.data))
}
}function l(n,b){
var q;
1===b.nodeType&&(b.clearAttributes&&b.clearAttributes(),b.mergeAttributes&&b.mergeAttributes(n),q=b.nodeName.toLowerCase(),"object"===q?(b.parentNode&&(b.outerHTML=n.outerHTML),e.support.html5Clone&&n.innerHTML&&!e.trim(b.innerHTML)&&
(b.innerHTML=n.innerHTML)):"input"===q&&xb.test(n.type)?(b.defaultChecked=b.checked=n.checked,b.value!==n.value&&(b.value=n.value)):"option"===q?b.selected=n.defaultSelected:"input"===q||"textarea"===q?b.defaultValue=n.defaultValue:"script"===q&&b.text!==n.text&&(b.text=n.text),b.removeAttribute(e.expando))
}function p(n){
return"undefined"!=typeof n.getElementsByTagName?n.getElementsByTagName("*"):"undefined"!=typeof n.querySelectorAll?n.querySelectorAll("*"):[]
}function s(n){
xb.test(n.type)&&(n.defaultChecked=
n.checked)
}function x(n,b){
if(b in n)return b;
for(var q=b.charAt(0).toUpperCase()+b.slice(1),c=b,e=yb.length;
e--;
)if(b=yb[e]+q,b in n)return b;
return c
}function M(n,b){
return n=b||n,"none"===e.css(n,"display")||!e.contains(n.ownerDocument,n)
}function F(n,b){
for(var q,c,d=[],y=0,t=n.length;
y<t;
y++)q=n[y],q.style&&(d[y]=e._data(q,"olddisplay"),b?(!d[y]&&"none"===q.style.display&&(q.style.display=""),""===q.style.display&&M(q)&&(d[y]=e._data(q,"olddisplay",O(q.nodeName)))):(c=P(q,"display"),!d[y]&&"none"!==
c&&e._data(q,"olddisplay",c)));
for(y=0;
y<t;
y++)if(q=n[y],q.style&&(!b||"none"===q.style.display||""===q.style.display))q.style.display=b?d[y]||"":"none";
return n
}function D(n,b,q){
return(n=vc.exec(b))?Math.max(0,n[1]-(q||0))+(n[2]||"px"):b
}function Xa(n,b,q,c){
b=q===(c?"border":"content")?4:"width"===b?1:0;
for(var d=0;
4>b;
b+=2)"margin"===q&&(d+=e.css(n,q+ea[b],!0)),c?("content"===q&&(d-=parseFloat(P(n,"padding"+ea[b]))||0),"margin"!==q&&(d-=parseFloat(P(n,"border"+ea[b]+"Width"))||0)):(d+=parseFloat(P(n,
"padding"+ea[b]))||0,"padding"!==q&&(d+=parseFloat(P(n,"border"+ea[b]+"Width"))||0));
return d
}function G(n,b,q){
var c="width"===b?n.offsetWidth:n.offsetHeight,d=!0,y=e.support.boxSizing&&"border-box"===e.css(n,"boxSizing");
if(0>=c||null==c){
c=P(n,b);
if(0>c||null==c)c=n.style[b];
if(ya.test(c))return c;
d=y&&(e.support.boxSizingReliable||c===n.style[b]);
c=parseFloat(c)||0
}return c+Xa(n,b,q||(y?"border":"content"),d)+"px"
}function O(n){
if(Ya[n])return Ya[n];
var b=e("<"+n+">").appendTo(C.body),q=b.css("display");

b.remove();
if("none"===q||""===q){
la=C.body.appendChild(la||e.extend(C.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!ma||!la.createElement)ma=(la.contentWindow||la.contentDocument).document,ma.write("<!doctype html><html><body>"),ma.close();
b=ma.body.appendChild(ma.createElement(n));
q=P(b,"display");
C.body.removeChild(la)
}return Ya[n]=q,q
}function L(n,b,q,c){
var d;
if(e.isArray(b))e.each(b,function(b,j){
q||wc.test(n)?c(n,j):L(n+"["+("object"==typeof j?b:"")+"]",j,q,c)
});
else if(!q&&
"object"===e.type(b))for(d in b)L(n+"["+d+"]",b[d],q,c);
else c(n,b)
}function za(n){
return function(b,q){
"string"!=typeof b&&(q=b,b="*");
var c,d,y=b.toLowerCase().split(fa),t=0,l=y.length;
if(e.isFunction(q))for(;
t<l;
t++)c=y[t],(d=/^\+/.test(c))&&(c=c.substr(1)||"*"),c=n[c]=n[c]||[],c[d?"unshift":"push"](q)
}
}function na(n,b,q,e,d,y){
d=d||b.dataTypes[0];
y=y||{

};
y[d]=!0;
var t;
d=n[d];
for(var l=0,f=d?d.length:0,g=n===Za;
l<f&&(g||!t);
l++)t=d[l](b,q,e),"string"==typeof t&&(!g||y[t]?t=c:(b.dataTypes.unshift(t),
t=na(n,b,q,e,t,y)));
return(g||!t)&&!y["*"]&&(t=na(n,b,q,e,"*",y)),t
}function sa(n,b){
var q,d,B=e.ajaxSettings.flatOptions||{

};
for(q in b)b[q]!==c&&((B[q]?n:d||(d={

}))[q]=b[q]);
d&&e.extend(!0,n,d)
}function zb(){
try{
return new b.XMLHttpRequest
}catch(n){

}
}function Ab(){
return setTimeout(function(){
Aa=c
},0),Aa=e.now()
}function Bb(n,b,q){
var c,d=0,y=Ba.length,t=e.Deferred().always(function(){
delete l.elem
}),l=function(){
for(var b=Aa||Ab(),b=Math.max(0,f.startTime+f.duration-b),j=1-(b/f.duration||0),c=
0,q=f.tweens.length;
c<q;
c++)f.tweens[c].run(j);
return t.notifyWith(n,[f,j,b]),1>j&&q?b:(t.resolveWith(n,[f]),!1)
},f=t.promise({
elem:n,props:e.extend({

},b),opts:e.extend(!0,{
specialEasing:{

}
},q),originalProperties:b,originalOptions:q,startTime:Aa||Ab(),duration:q.duration,tweens:[],createTween:function(b,j){
var c=e.Tween(n,f.opts,b,j,f.opts.specialEasing[b]||f.opts.easing);
return f.tweens.push(c),c
},stop:function(b){
for(var j=0,c=b?f.tweens.length:0;
j<c;
j++)f.tweens[j].run(1);
return b?t.resolveWith(n,
[f,b]):t.rejectWith(n,[f,b]),this
}
});
b=f.props;
q=f.opts.specialEasing;
var g,p,s,m;
for(c in b)if(g=e.camelCase(c),p=q[g],s=b[c],e.isArray(s)&&(p=s[1],s=b[c]=s[0]),c!==g&&(b[g]=s,delete b[c]),(m=e.cssHooks[g])&&"expand"in m)for(c in s=m.expand(s),delete b[g],s)c in b||(b[c]=s[c],q[c]=p);
else q[g]=p;
for(;
d<y;
d++)if(c=Ba[d].call(f,n,b,f.opts))return c;
var u=f;
e.each(b,function(n,b){
for(var j=(ta[n]||[]).concat(ta["*"]),c=0,q=j.length;
c<q&&!j[c].call(u,n,b);
c++);

});
return e.isFunction(f.opts.start)&&f.opts.start.call(n,
f),e.fx.timer(e.extend(l,{
anim:f,queue:f.opts.queue,elem:n
})),f.progress(f.opts.progress).done(f.opts.done,f.opts.complete).fail(f.opts.fail).always(f.opts.always)
}function R(n,b,c,e,d){
return new R.prototype.init(n,b,c,e,d)
}function Ca(n,b){
var c,e={
height:n
},d=0;
for(b=b?1:0;
4>d;
d+=2-b)c=ea[d],e["margin"+c]=e["padding"+c]=n;
return b&&(e.opacity=e.width=n),e
}function Cb(n){
return e.isWindow(n)?n:9===n.nodeType?n.defaultView||n.parentWindow:!1
}var Db,Da,C=b.document,yc=b.location,zc=b.navigator,Ac=
b.jQuery,Bc=b.$,Eb=Array.prototype.push,Z=Array.prototype.slice,Fb=Array.prototype.indexOf,Cc=Object.prototype.toString,$a=Object.prototype.hasOwnProperty,ab=String.prototype.trim,e=function(n,b){
return new e.fn.init(n,b,Db)
},Ea=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Dc=/\S/,fa=/\s+/,Ec=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Fc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Gb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Gc=/^[\],:{

}\s]*$/,Hc=/(?:^|:|,)(?:\s*\[)+/g,Ic=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,Jc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,
Kc=/^-ms-/,Lc=/-([\da-z])/gi,Mc=function(n,b){
return(b+"").toUpperCase()
},Fa=function(){
C.addEventListener?(C.removeEventListener("DOMContentLoaded",Fa,!1),e.ready()):"complete"===C.readyState&&(C.detachEvent("onreadystatechange",Fa),e.ready())
},Hb={

};
e.fn=e.prototype={
constructor:e,init:function(n,b,q){
var d,B;
if(!n)return this;
if(n.nodeType)return this.context=this[0]=n,this.length=1,this;
if("string"==typeof n){
"<"===n.charAt(0)&&">"===n.charAt(n.length-1)&&3<=n.length?d=[null,n,null]:d=Fc.exec(n);

if(d&&(d[1]||!b)){
if(d[1])return b=b instanceof e?b[0]:b,B=b&&b.nodeType?b.ownerDocument||b:C,n=e.parseHTML(d[1],B,!0),Gb.test(d[1])&&e.isPlainObject(b)&&this.attr.call(n,b,!0),e.merge(this,n);
if((b=C.getElementById(d[2]))&&b.parentNode){
if(b.id!==d[2])return q.find(n);
this.length=1;
this[0]=b
}return this.context=C,this.selector=n,this
}return!b||b.jquery?(b||q).find(n):this.constructor(b).find(n)
}return e.isFunction(n)?q.ready(n):(n.selector!==c&&(this.selector=n.selector,this.context=n.context),e.makeArray(n,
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
q,d,B,y,t=arguments[0]||{

},f=1,l=arguments.length,g=!1;
"boolean"==typeof t&&(g=t,t=arguments[1]||{

},f=2);
"object"!=typeof t&&!e.isFunction(t)&&(t={

});
for(l===f&&(t=this,--f);
f<l;
f++)if(null!=(b=arguments[f]))for(j in b)q=t[j],d=b[j],t!==d&&(g&&d&&(e.isPlainObject(d)||(B=e.isArray(d)))?(B?(B=!1,y=q&&e.isArray(q)?q:[]):y=q&&e.isPlainObject(q)?q:{

},t[j]=e.extend(g,y,d)):d!==c&&(t[j]=d));
return t
};
e.extend({
noConflict:function(n){
return b.$===e&&(b.$=Bc),n&&b.jQuery===e&&(b.jQuery=Ac),e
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
}for(var q in b);
return q===c||$a.call(b,q)
},isEmptyObject:function(b){
for(var j in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,j,c){
var d;
return!b||"string"!=typeof b?null:("boolean"==typeof j&&(c=j,j=0),j=j||C,(d=
Gb.exec(b))?[j.createElement(d[1])]:(d=e.buildFragment([b],j,c?null:[]),e.merge([],(d.cacheable?e.clone(d.fragment):d.fragment).childNodes)))
},parseJSON:function(n){
if(!n||"string"!=typeof n)return null;
n=e.trim(n);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(n);
if(Gc.test(n.replace(Ic,"@").replace(Jc,"]").replace(Hc,"")))return(new Function("return "+n))();
e.error("Invalid JSON: "+n)
},parseXML:function(n){
var j,q;
if(!n||"string"!=typeof n)return null;
try{
b.DOMParser?(q=new DOMParser,j=q.parseFromString(n,
"text/xml")):(j=new ActiveXObject("Microsoft.XMLDOM"),j.async="false",j.loadXML(n))
}catch(d){
j=c
}return(!j||!j.documentElement||j.getElementsByTagName("parsererror").length)&&e.error("Invalid XML: "+n),j
},noop:function(){

},globalEval:function(n){
n&&Dc.test(n)&&(b.execScript||function(n){
b.eval.call(b,n)
})(n)
},camelCase:function(b){
return b.replace(Kc,"ms-").replace(Lc,Mc)
},nodeName:function(b,j){
return b.nodeName&&b.nodeName.toLowerCase()===j.toLowerCase()
},each:function(b,j,q){
var d,B=0,y=b.length,
t=y===c||e.isFunction(b);
if(q)if(t)for(d in b){
if(!1===j.apply(b[d],q))break
}else for(;
B<y&&!1!==j.apply(b[B++],q);
);
else if(t)for(d in b){
if(!1===j.call(b[d],d,b[d]))break
}else for(;
B<y&&!1!==j.call(b[B],B,b[B++]);
);
return b
},trim:ab&&!ab.call("\ufeff\u00a0")?function(b){
return null==b?"":ab.call(b)
}:function(b){
return null==b?"":(b+"").replace(Ec,"")
},makeArray:function(b,j){
var c,d=j||[];
return null!=b&&(c=e.type(b),null==b.length||"string"===c||"function"===c||"regexp"===c||e.isWindow(b)?Eb.call(d,
b):e.merge(d,b)),d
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
var q=j.length,e=b.length,d=0;
if("number"==typeof q)for(;
d<q;
d++)b[e++]=j[d];
else for(;
j[d]!==c;
)b[e++]=j[d++];
return b.length=e,b
},grep:function(b,j,c){
var e,d=[],y=0,t=b.length;
for(c=!!c;
y<t;
y++)e=!!j(b[y],y),c!==e&&d.push(b[y]);
return d
},map:function(b,j,q){
var d,B,y=[],t=0,f=b.length;
if(b instanceof e||
f!==c&&"number"==typeof f&&(0<f&&b[0]&&b[f-1]||0===f||e.isArray(b)))for(;
t<f;
t++)d=j(b[t],t,q),null!=d&&(y[y.length]=d);
else for(B in b)d=j(b[B],B,q),null!=d&&(y[y.length]=d);
return y.concat.apply([],y)
},guid:1,proxy:function(b,j){
var q,d,B;
return"string"==typeof j&&(q=b[j],j=b,b=q),e.isFunction(b)?(d=Z.call(arguments,2),B=function(){
return b.apply(j,d.concat(Z.call(arguments)))
},B.guid=b.guid=b.guid||e.guid++,B):c
},access:function(b,j,q,d,B,y,t){
var f,l=null==q,g=0,p=b.length;
if(q&&"object"==typeof q){
for(g in q)e.access(b,
j,g,q[g],1,y,d);
B=1
}else if(d!==c){
f=t===c&&e.isFunction(d);
l&&(f?(f=j,j=function(b,n,j){
return f.call(e(b),j)
}):(j.call(b,d),j=null));
if(j)for(;
g<p;
g++)j(b[g],q,f?d.call(b[g],g,j(b[g],q)):d,t);
B=1
}return B?b:l?j.call(b):p?j(b[0],q):y
},now:function(){
return(new Date).getTime()
}
});
e.ready.promise=function(n){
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

}j&&j.doScroll&&function B(){
if(!e.isReady){
try{
j.doScroll("left")
}catch(b){
return setTimeout(B,50)
}e.ready()
}
}()
}return Da.promise(n)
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
var q=Ib[j]={

};
j=(e.each(j.split(fa),function(b,
n){
q[n]=!0
}),q)
}
}else j=e.extend({

},b);
b=j;
var d,B,y,t,f,l,g=[],p=!b.once&&[],s=function(j){
d=b.memory&&j;
B=!0;
l=t||0;
t=0;
f=g.length;
for(y=!0;
g&&l<f;
l++)if(!1===g[l].apply(j[0],j[1])&&b.stopOnFalse){
d=!1;
break
}y=!1;
g&&(p?p.length&&s(p.shift()):d?g=[]:m.disable())
},m={
add:function(){
if(g){
var j=g.length;
(function xc(j){
e.each(j,function(j,c){
var q=e.type(c);
"function"===q&&(!b.unique||!m.has(c))?g.push(c):c&&c.length&&"string"!==q&&xc(c)
})
})(arguments);
y?f=g.length:d&&(t=j,s(d))
}return this
},remove:function(){
return g&&
e.each(arguments,function(b,n){
for(var j;
-1<(j=e.inArray(n,g,j));
)g.splice(j,1),y&&(j<=f&&f--,j<=l&&l--)
}),this
},has:function(b){
return-1<e.inArray(b,g)
},empty:function(){
return g=[],this
},disable:function(){
return g=p=d=c,this
},disabled:function(){
return!g
},lock:function(){
return p=c,d||m.disable(),this
},locked:function(){
return!p
},fireWith:function(b,n){
return n=n||[],n=[b,n.slice?n.slice():n],g&&(!B||p)&&(y?p.push(n):s(n)),this
},fire:function(){
return m.fireWith(this,arguments),this
},fired:function(){
return!!B
}
};

return m
};
e.extend({
Deferred:function(b){
var j=[["resolve","done",e.Callbacks("once memory"),"resolved"],["reject","fail",e.Callbacks("once memory"),"rejected"],["notify","progress",e.Callbacks("memory")]],c="pending",d={
state:function(){
return c
},always:function(){
return B.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return e.Deferred(function(n){
e.each(j,function(j,c){
var q=c[0],d=b[j];
B[c[1]](e.isFunction(d)?function(){
var b=d.apply(this,arguments);
b&&e.isFunction(b.promise)?
b.promise().done(n.resolve).fail(n.reject).progress(n.notify):n[q+"With"](this===B?n:this,[b])
}:n[q])
});
b=null
}).promise()
},promise:function(b){
return null!=b?e.extend(b,d):d
}
},B={

};
return d.pipe=d.then,e.each(j,function(b,n){
var e=n[2],f=n[3];
d[n[1]]=e.add;
f&&e.add(function(){
c=f
},j[b^1][2].disable,j[2][2].lock);
B[n[0]]=e.fire;
B[n[0]+"With"]=e.fireWith
}),d.promise(B),b&&b.call(B,B),B
},when:function(b){
var j=0,c=Z.call(arguments),d=c.length,B=1!==d||b&&e.isFunction(b.promise)?d:0,y=1===B?b:e.Deferred(),
t=function(b,n,j){
return function(c){
n[b]=this;
j[b]=1<arguments.length?Z.call(arguments):c;
j===f?y.notifyWith(n,j):--B||y.resolveWith(n,j)
}
},f,l,g;
if(1<d){
f=Array(d);
l=Array(d);
for(g=Array(d);
j<d;
j++)c[j]&&e.isFunction(c[j].promise)?c[j].promise().done(t(j,g,c)).fail(y.reject).progress(t(j,l,f)):--B
}return B||y.resolveWith(g,c),y.promise()
}
});
var Nc=e,bb,N,Ga,ga,Ha,Ia,S,ha,Ja,cb,ua,Jb,J=C.createElement("div");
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
Ha=C.createElement("select");
Ia=Ha.appendChild(C.createElement("option"));
S=J.getElementsByTagName("input")[0];
N={
leadingWhitespace:3===J.firstChild.nodeType,tbody:!J.getElementsByTagName("tbody").length,htmlSerialize:!!J.getElementsByTagName("link").length,style:/top/.test(ga.getAttribute("style")),hrefNormalized:"/a"===ga.getAttribute("href"),opacity:/^0.5/.test(ga.style.opacity),
cssFloat:!!ga.style.cssFloat,checkOn:"on"===S.value,optSelected:Ia.selected,getSetAttribute:"t"!==J.className,enctype:!!C.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==C.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===C.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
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
ha=C.createDocumentFragment();
ha.appendChild(J.lastChild);
N.checkClone=
ha.cloneNode(!0).cloneNode(!0).lastChild.checked;
N.appendChecked=S.checked;
ha.removeChild(S);
ha.appendChild(J);
if(J.attachEvent)for(cb in{
submit:!0,change:!0,focusin:!0
})Ja="on"+cb,(ua=Ja in J)||(J.setAttribute(Ja,"return;
"),ua="function"==typeof J[Ja]),N[cb+"Bubbles"]=ua;
bb=(e(function(){
var n,j,c,e,d=C.getElementsByTagName("body")[0];
d&&(n=C.createElement("div"),n.style.cssText="visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",d.insertBefore(n,d.firstChild),j=C.createElement("div"),
n.appendChild(j),j.innerHTML="<table><tr><td></td><td>t</td></tr></table>",c=j.getElementsByTagName("td"),c[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",ua=0===c[0].offsetHeight,c[0].style.display="",c[1].style.display="none",N.reliableHiddenOffsets=ua&&0===c[0].offsetHeight,j.innerHTML="",j.style.cssText="box-sizing:border-box;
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
4===j.offsetWidth,N.doesNotIncludeMarginInBodyOffset=1!==d.offsetTop,b.getComputedStyle&&(N.pixelPosition="1%"!==(b.getComputedStyle(j,null)||{

}).top,N.boxSizingReliable="4px"===(b.getComputedStyle(j,null)||{
width:"4px"
}).width,e=C.createElement("div"),e.style.cssText=j.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",e.style.marginRight=e.style.width="0",j.style.width="1px",j.appendChild(e),N.reliableMarginRight=!parseFloat((b.getComputedStyle(e,null)||{

}).marginRight)),
"undefined"!=typeof j.style.zoom&&(j.innerHTML="",j.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",N.inlineBlockNeedsLayout=3===j.offsetWidth,j.style.display="block",j.style.overflow="visible",j.innerHTML="<div></div>",j.firstChild.style.width="5px",N.shrinkWrapBlocks=3!==j.offsetWidth,n.style.zoom=1),d.removeChild(n))
}),ha.removeChild(J),Ga=ga=Ha=Ia=S=ha=J=null,N)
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
},data:function(b,j,q,d){
if(e.acceptData(b)){
var B,y,t=e.expando,f="string"==typeof j,l=b.nodeType,g=l?e.cache:b,p=l?b[t]:b[t]&&t;
if(p&&g[p]&&(d||g[p].data)||!(f&&q===c)){
p||(l?b[t]=p=e.deletedIds.pop()||e.guid++:p=t);
g[p]||(g[p]={

},
l||(g[p].toJSON=e.noop));
if("object"==typeof j||"function"==typeof j)d?g[p]=e.extend(g[p],j):g[p].data=e.extend(g[p].data,j);
return B=g[p],d||(B.data||(B.data={

}),B=B.data),q!==c&&(B[e.camelCase(j)]=q),f?(y=B[j],null==y&&(y=B[e.camelCase(j)])):y=B,y
}
}
},removeData:function(b,j,c){
if(e.acceptData(b)){
var d,B,y,t=b.nodeType,l=t?e.cache:b,g=t?b[e.expando]:e.expando;
if(l[g]){
if(j&&(d=c?l[g]:l[g].data)){
e.isArray(j)||(j in d?j=[j]:(j=e.camelCase(j),j in d?j=[j]:j=j.split(" ")));
B=0;
for(y=j.length;
B<y;
B++)delete d[j[B]];

if(!(c?f:e.isEmptyObject)(d))return
}if(c||!(delete l[g].data,!f(l[g])))t?e.cleanData([b],!0):e.support.deleteExpando||l!=l.window?delete l[g]:l[g]=null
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
var q,aa,B,y,t,f=this[0],l=0,g=null;
if(b===c){
if(this.length&&(g=e.data(f),1===f.nodeType&&!e._data(f,"parsedAttrs"))){
B=f.attributes;
for(t=
B.length;
l<t;
l++)y=B[l].name,y.indexOf("data-")||(y=e.camelCase(y.substring(5)),d(f,y,g[y]));
e._data(f,"parsedAttrs",!0)
}return g
}return"object"==typeof b?this.each(function(){
e.data(this,b)
}):(q=b.split(".",2),q[1]=q[1]?"."+q[1]:"",aa=q[1]+"!",e.access(this,function(j){
if(j===c)return g=this.triggerHandler("getData"+aa,[q[0]]),g===c&&f&&(g=e.data(f,b),g=d(f,b,g)),g===c&&q[1]?this.data(q[0]):g;
q[1]=j;
this.each(function(){
var c=e(this);
c.triggerHandler("setData"+aa,q);
e.data(this,b,j);
c.triggerHandler("changeData"+
aa,q)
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
var c=e.queue(b,j),d=c.length,B=c.shift(),f=e._queueHooks(b,j),t=function(){
e.dequeue(b,j)
};
"inprogress"===B&&(B=c.shift(),d--);
B&&("fx"===j&&c.unshift("inprogress"),delete f.stop,B.call(b,t,f));

!d&&f&&f.empty.fire()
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
var q=2;
return"string"!=typeof b&&(j=b,b="fx",q--),arguments.length<q?e.queue(this[0],b):j===c?this:this.each(function(){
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
var d=setTimeout(j,b);
c.stop=function(){
clearTimeout(d)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,j){
var q,d=1,B=e.Deferred(),f=this,t=this.length,l=function(){
--d||B.resolveWith(f,[f])
};
"string"!=typeof b&&(j=b,b=c);
for(b=b||"fx";
t--;
)(q=e._data(f[t],b+"queueHooks"))&&q.empty&&(d++,q.empty.add(l));
return l(),B.promise(j)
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
var j,c,d,B,f,t,l;
if(e.isFunction(b))return this.each(function(j){
e(this).addClass(b.call(this,j,this.className))
});
if(b&&"string"==typeof b){
j=b.split(fa);
c=0;
for(d=this.length;
c<d;
c++)if(B=this[c],1===B.nodeType)if(!B.className&&1===j.length)B.className=b;
else{
f=" "+B.className+" ";
t=0;
for(l=j.length;
t<l;
t++)0>f.indexOf(" "+j[t]+" ")&&(f+=j[t]+" ");
B.className=e.trim(f)
}
}return this
},removeClass:function(b){
var j,
q,d,B,f,t,l;
if(e.isFunction(b))return this.each(function(j){
e(this).removeClass(b.call(this,j,this.className))
});
if(b&&"string"==typeof b||b===c){
j=(b||"").split(fa);
t=0;
for(l=this.length;
t<l;
t++)if(d=this[t],1===d.nodeType&&d.className){
q=(" "+d.className+" ").replace(Mb," ");
B=0;
for(f=j.length;
B<f;
B++)for(;
0<=q.indexOf(" "+j[B]+" ");
)q=q.replace(" "+j[B]+" "," ");
d.className=b?e.trim(q):""
}
}return this
},toggleClass:function(b,j){
var c=typeof b,d="boolean"==typeof j;
return e.isFunction(b)?this.each(function(c){
e(this).toggleClass(b.call(this,
c,this.className,j),j)
}):this.each(function(){
if("string"===c)for(var f,l=0,t=e(this),g=j,p=b.split(fa);
f=p[l++];
)g=d?g:!t.hasClass(f),t[g?"addClass":"removeClass"](f);
else if("undefined"===c||"boolean"===c)this.className&&e._data(this,"__className__",this.className),this.className=this.className||!1===b?"":e._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var j=0,c=this.length;
j<c;
j++)if(1===this[j].nodeType&&0<=(" "+this[j].className+" ").replace(Mb," ").indexOf(b))return!0;

return!1
},val:function(b){
var j,d,aa,f=this[0];
if(arguments.length)return aa=e.isFunction(b),this.each(function(d){
var q,f=e(this);
if(1===this.nodeType&&(aa?q=b.call(this,d,f.val()):q=b,null==q?q="":"number"==typeof q?q+="":e.isArray(q)&&(q=e.map(q,function(b){
return null==b?"":b+""
})),j=e.valHooks[this.type]||e.valHooks[this.nodeName.toLowerCase()],!j||!("set"in j)||j.set(this,q,"value")===c))this.value=q
});
if(f)return j=e.valHooks[f.type]||e.valHooks[f.nodeName.toLowerCase()],j&&"get"in j&&(d=j.get(f,
"value"))!==c?d:(d=f.value,"string"==typeof d?d.replace(Oc,""):null==d?"":d)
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
var j,c,d=b.selectedIndex,f=[],l=b.options,t="select-one"===b.type;
if(0>d)return null;
b=t?d:0;
for(c=t?d+1:l.length;
b<c;
b++)if(j=l[b],j.selected&&(e.support.optDisabled?!j.disabled:null===j.getAttribute("disabled"))&&(!j.parentNode.disabled||!e.nodeName(j.parentNode,"optgroup"))){
j=e(j).val();

if(t)return j;
f.push(j)
}return t&&!f.length&&l.length?e(l[d]).val():f
},set:function(b,j){
var c=e.makeArray(j);
return e(b).find("option").each(function(){
this.selected=0<=e.inArray(e(this).val(),c)
}),c.length||(b.selectedIndex=-1),c
}
}
},attrFn:{

},attr:function(b,j,d,f){
var B,l,t=b.nodeType;
if(b&&!(3===t||8===t||2===t)){
if(f&&e.isFunction(e.fn[j]))return e(b)[j](d);
if("undefined"==typeof b.getAttribute)return e.prop(b,j,d);
(f=1!==t||!e.isXMLDoc(b))&&(j=j.toLowerCase(),l=e.attrHooks[j]||(Nb.test(j)?Kb:
ba));
if(d!==c){
if(null===d){
e.removeAttr(b,j);
return
}return l&&"set"in l&&f&&(B=l.set(b,d,j))!==c?B:(b.setAttribute(j,d+""),d)
}return l&&"get"in l&&f&&null!==(B=l.get(b,j))?B:(B=b.getAttribute(j),null===B?c:B)
}
},removeAttr:function(b,j){
var c,d,f,l,t=0;
if(j&&1===b.nodeType)for(d=j.split(fa);
t<d.length;
t++)(f=d[t])&&(c=e.propFix[f]||f,l=Nb.test(f),l||e.attr(b,f,""),b.removeAttribute(Ob?f:c),l&&c in b&&(b[c]=!1))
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
},prop:function(b,j,d){
var f,l,y,t=b.nodeType;
if(b&&!(3===t||8===t||2===t))return y=1!==t||!e.isXMLDoc(b),y&&(j=e.propFix[j]||j,l=e.propHooks[j]),d!==c?l&&"set"in l&&(f=l.set(b,d,j))!==c?f:b[j]=d:l&&"get"in l&&null!==(f=l.get(b,j))?f:b[j]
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
var d,f=e.prop(b,j);
return!0===f||"boolean"!=typeof f&&(d=b.getAttributeNode(j))&&!1!==d.nodeValue?j.toLowerCase():c
},set:function(b,j,c){
var d;
return!1===j?e.removeAttr(b,c):(d=e.propFix[c]||c,d in b&&(b[d]=!0),b.setAttribute(c,c.toLowerCase())),c
}
};
Ob||(Lb={
name:!0,id:!0,coords:!0
},ba=e.valHooks.button={
get:function(b,j){
var d;
return d=b.getAttributeNode(j),d&&(Lb[j]?""!==d.value:d.specified)?d.value:c
},set:function(b,j,c){
var d=b.getAttributeNode(c);
return d||(d=C.createAttribute(c),b.setAttributeNode(d)),
d.value=j+""
}
},e.each(["width","height"],function(b,j){
e.attrHooks[j]=e.extend(e.attrHooks[j],{
set:function(b,n){
if(""===n)return b.setAttribute(j,"auto"),n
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
add:function(b,j,d,f,l){
var y,t,g,p,s,m,u,v,r;
if(!(3===b.nodeType||8===b.nodeType||!j||!d||!(y=e._data(b)))){
d.handler&&(u=d,d=u.handler,l=u.selector);

d.guid||(d.guid=e.guid++);
(g=y.events)||(y.events=g={

});
(t=y.handle)||(y.handle=t=function(b){
return"undefined"!=typeof e&&(!b||e.event.triggered!==b.type)?e.event.dispatch.apply(t.elem,arguments):c
},t.elem=b);
j=e.trim(Rb(j)).split(" ");
for(y=0;
y<j.length;
y++){
p=Pb.exec(j[y])||[];
s=p[1];
m=(p[2]||"").split(".").sort();
r=e.event.special[s]||{

};
s=(l?r.delegateType:r.bindType)||s;
r=e.event.special[s]||{

};
p=e.extend({
type:s,origType:p[1],data:f,handler:d,guid:d.guid,selector:l,needsContext:l&&e.expr.match.needsContext.test(l),
namespace:m.join(".")
},u);
v=g[s];
if(!v&&(v=g[s]=[],v.delegateCount=0,!r.setup||!1===r.setup.call(b,f,m,t)))b.addEventListener?b.addEventListener(s,t,!1):b.attachEvent&&b.attachEvent("on"+s,t);
r.add&&(r.add.call(b,p),p.handler.guid||(p.handler.guid=d.guid));
l?v.splice(v.delegateCount++,0,p):v.push(p);
e.event.global[s]=!0
}b=null
}
},global:{

},remove:function(b,j,c,d,f){
var l,t,g,p,s,m,u,v,r,x,A=e.hasData(b)&&e._data(b);
if(A&&(u=A.events)){
j=e.trim(Rb(j||"")).split(" ");
for(l=0;
l<j.length;
l++)if(t=Pb.exec(j[l])||
[],g=p=t[1],t=t[2],g){
v=e.event.special[g]||{

};
g=(d?v.delegateType:v.bindType)||g;
r=u[g]||[];
s=r.length;
t=t?RegExp("(^|\\.)"+t.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(m=0;
m<r.length;
m++)x=r[m],(f||p===x.origType)&&(!c||c.guid===x.guid)&&(!t||t.test(x.namespace))&&(!d||d===x.selector||"**"===d&&x.selector)&&(r.splice(m--,1),x.selector&&r.delegateCount--,v.remove&&v.remove.call(b,x));
0===r.length&&s!==r.length&&((!v.teardown||!1===v.teardown.call(b,t,A.handle))&&e.removeEvent(b,
g,A.handle),delete u[g])
}else for(g in u)e.event.remove(b,g+j[l],c,d,!0);
e.isEmptyObject(u)&&(delete A.handle,e.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(n,j,d,f){
if(!d||3!==d.nodeType&&8!==d.nodeType){
var l,g,t,p,s,m,u,v=n.type||n;
p=[];
if(!Qb.test(v+e.event.triggered)&&(0<=v.indexOf("!")&&(v=v.slice(0,-1),l=!0),0<=v.indexOf(".")&&(p=v.split("."),v=p.shift(),p.sort()),d&&!e.event.customEvent[v]||e.event.global[v]))if(n="object"==typeof n?n[e.expando]?
n:new e.Event(v,n):new e.Event(v),n.type=v,n.isTrigger=!0,n.exclusive=l,n.namespace=p.join("."),n.namespace_re=n.namespace?RegExp("(^|\\.)"+p.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,p=0>v.indexOf(":")?"on"+v:"",d){
if(n.result=c,n.target||(n.target=d),j=null!=j?e.makeArray(j):[],j.unshift(n),s=e.event.special[v]||{

},!(s.trigger&&!1===s.trigger.apply(d,j))){
u=[[d,s.bindType||v]];
if(!f&&!s.noBubble&&!e.isWindow(d)){
g=s.delegateType||v;
l=Qb.test(g+v)?d:d.parentNode;
for(t=d;
l;
l=l.parentNode)u.push([l,g]),
t=l;
t===(d.ownerDocument||C)&&u.push([t.defaultView||t.parentWindow||b,g])
}for(g=0;
g<u.length&&!n.isPropagationStopped();
g++)l=u[g][0],n.type=u[g][1],(m=(e._data(l,"events")||{

})[n.type]&&e._data(l,"handle"))&&m.apply(l,j),(m=p&&l[p])&&e.acceptData(l)&&m.apply&&!1===m.apply(l,j)&&n.preventDefault();
return n.type=v,!f&&!n.isDefaultPrevented()&&(!s._default||!1===s._default.apply(d.ownerDocument,j))&&("click"!==v||!e.nodeName(d,"a"))&&e.acceptData(d)&&p&&d[v]&&("focus"!==v&&"blur"!==v||0!==n.target.offsetWidth)&&
!e.isWindow(d)&&(t=d[p],t&&(d[p]=null),e.event.triggered=v,d[v](),e.event.triggered=c,t&&(d[p]=t)),n.result
}
}else for(g in d=e.cache,d)d[g].events&&d[g].events[v]&&e.event.trigger(n,j,d[g].handle.elem,!0)
}
},dispatch:function(n){
n=e.event.fix(n||b.event);
var j,d,f,l,g,t,p=(e._data(this,"events")||{

})[n.type]||[],s=p.delegateCount,m=Z.call(arguments),u=!n.exclusive&&!n.namespace,v=e.event.special[n.type]||{

},r=[];
m[0]=n;
n.delegateTarget=this;
if(!(v.preDispatch&&!1===v.preDispatch.call(this,n))){
if(s&&
(!n.button||"click"!==n.type))for(d=n.target;
d!=this;
d=d.parentNode||this)if(!0!==d.disabled||"click"!==n.type){
l={

};
g=[];
for(j=0;
j<s;
j++)f=p[j],t=f.selector,l[t]===c&&(l[t]=f.needsContext?0<=e(t,this).index(d):e.find(t,this,null,[d]).length),l[t]&&g.push(f);
g.length&&r.push({
elem:d,matches:g
})
}p.length>s&&r.push({
elem:this,matches:p.slice(s)
});
for(j=0;
j<r.length&&!n.isPropagationStopped();
j++){
l=r[j];
n.currentTarget=l.elem;
for(d=0;
d<l.matches.length&&!n.isImmediatePropagationStopped();
d++)if(f=l.matches[d],
u||!n.namespace&&!f.namespace||n.namespace_re&&n.namespace_re.test(f.namespace))n.data=f.data,n.handleObj=f,f=((e.event.special[f.origType]||{

}).handle||f.handler).apply(l.elem,m),f!==c&&(n.result=f,!1===f&&(n.preventDefault(),n.stopPropagation()))
}return v.postDispatch&&v.postDispatch.call(this,n),n.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,j){
return null==b.which&&(b.which=null!=j.charCode?j.charCode:j.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,j){
var d,e,f,l=j.button,t=j.fromElement;
return null==b.pageX&&null!=j.clientX&&(d=b.target.ownerDocument||C,e=d.documentElement,f=d.body,b.pageX=j.clientX+(e&&e.scrollLeft||f&&f.scrollLeft||0)-(e&&e.clientLeft||
f&&f.clientLeft||0),b.pageY=j.clientY+(e&&e.scrollTop||f&&f.scrollTop||0)-(e&&e.clientTop||f&&f.clientTop||0)),!b.relatedTarget&&t&&(b.relatedTarget=t===b.target?j.toElement:t),!b.which&&l!==c&&(b.which=l&1?1:l&2?3:l&4?2:0),b
}
},fix:function(b){
if(b[e.expando])return b;
var j,c,d=b,f=e.event.fixHooks[b.type]||{

},l=f.props?this.props.concat(f.props):this.props;
b=e.Event(d);
for(j=l.length;
j;
)c=l[--j],b[c]=d[c];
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
e.removeEvent=C.removeEventListener?function(b,c,d){
b.removeEventListener&&b.removeEventListener(c,d,!1)
}:function(b,c,d){
c="on"+c;
b.detachEvent&&("undefined"==typeof b[c]&&(b[c]=null),b.detachEvent(c,d))
};
e.Event=function(b,c){
if(this instanceof e.Event)b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?m:g):this.type=b,c&&e.extend(this,c),this.timeStamp=b&&b.timeStamp||e.now(),
this[e.expando]=!0;
else return new e.Event(b,c)
};
e.Event.prototype={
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

e.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(b,c){
e.event.special[b]={
delegateType:c,bindType:c,handle:function(b){
var n,d=b.relatedTarget,f=b.handleObj;
if(!d||d!==this&&!e.contains(this,d))b.type=f.origType,n=f.handler.apply(this,arguments),b.type=c;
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
var d=0,f=function(b){
e.event.simulate(c,b.target,e.event.fix(b),!0)
};
e.event.special[c]=
{
setup:function(){
0===d++&&C.addEventListener(b,f,!0)
},teardown:function(){
0===--d&&C.removeEventListener(b,f,!0)
}
}
});
e.fn.extend({
on:function(b,j,d,f,l){
var y,t;
if("object"==typeof b){
"string"!=typeof j&&(d=d||j,j=c);
for(t in b)this.on(t,j,d,b[t],l);
return this
}null==d&&null==f?(f=j,d=j=c):null==f&&("string"==typeof j?(f=d,d=c):(f=d,d=j,j=c));
if(!1===f)f=g;
else if(!f)return this;
return 1===l&&(y=f,f=function(b){
return e().off(b),y.apply(this,arguments)
},f.guid=y.guid||(y.guid=e.guid++)),this.each(function(){
e.event.add(this,
b,f,d,j)
})
},one:function(b,c,d,e){
return this.on(b,c,d,e,1)
},off:function(b,j,d){
var f,l;
if(b&&b.preventDefault&&b.handleObj)return f=b.handleObj,e(b.delegateTarget).off(f.namespace?f.origType+"."+f.namespace:f.origType,f.selector,f.handler),this;
if("object"==typeof b){
for(l in b)this.off(l,j,b[l]);
return this
}if(!1===j||"function"==typeof j)d=j,j=c;
return!1===d&&(d=g),this.each(function(){
e.event.remove(this,b,d,j)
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
b.guid||e.guid++,f=0,l=function(d){
var q=(e._data(this,"lastToggle"+b.guid)||0)%f;
return e._data(this,"lastToggle"+b.guid,q+1),d.preventDefault(),c[q].apply(this,arguments)||!1
};
for(l.guid=d;
f<c.length;
)c[f++].guid=d;
return this.click(l)
},hover:function(b,c){
return this.mouseenter(b).mouseleave(c||b)
}
});
e.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),
function(b,c){
e.fn[c]=function(b,n){
return null==n&&(n=b,b=null),0<arguments.length?this.on(c,null,b,n):this.trigger(c)
};
Tc.test(c)&&(e.event.fixHooks[c]=e.event.keyHooks);
Uc.test(c)&&(e.event.fixHooks[c]=e.event.mouseHooks)
});
var Vc=b,E=function(b,c,d,e){
d=d||[];
c=c||W;
var f,l,t,g,p=c.nodeType;
if(!b||"string"!=typeof b)return d;
if(1!==p&&9!==p)return[];
t=Ka(c);
if(!t&&!e&&(f=Wc.exec(b)))if(g=f[1])if(9===p){
l=c.getElementById(g);
if(!l||!l.parentNode)return d;
if(l.id===g)return d.push(l),d
}else{
if(c.ownerDocument&&
(l=c.ownerDocument.getElementById(g))&&Sb(c,l)&&l.id===g)return d.push(l),d
}else{
if(f[2])return oa.apply(d,pa.call(c.getElementsByTagName(b),0)),d;
if((g=f[3])&&Tb&&c.getElementsByClassName)return oa.apply(d,pa.call(c.getElementsByClassName(g),0)),d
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
return X(function(c){
return c=
+c,X(function(d,e){
for(var f,l=b([],d.length,c),t=l.length;
t--;
)d[f=l[t]]&&(d[f]=!(e[f]=d[f]))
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
var d,e,f,l,t,g,p;
if(t=Vb[H][b])return c?0:t.slice(0);
t=b;
g=[];
for(p=K.preFilter;
t;
){
if(!d||(e=Xc.exec(t)))e&&(t=t.slice(e[0].length)),g.push(f=[]);
d=!1;
if(e=Yc.exec(t))f.push(d=new Wb(e.shift())),t=t.slice(d.length),d.type=e[0].replace(La," ");
for(l in K.filter)(e=Na[l].exec(t))&&
(!p[l]||(e=p[l](e,W,!0)))&&(f.push(d=new Wb(e.shift())),t=t.slice(d.length),d.type=l,d.matches=e);
if(!d)break
}return c?t.length:t?E.error(b):Vb(b,g).slice(0)
},gb=function(b,c,d){
var e=c.dir,f=d&&"parentNode"===c.dir,l=Zc++;
return c.first?function(c,d,j){
for(;
c=c[e];
)if(f||1===c.nodeType)return b(c,d,j)
}:function(c,d,j){
if(j)for(;
c=c[e];
){
if((f||1===c.nodeType)&&b(c,d,j))return c
}else for(var q,g=wa+" "+l+" ",p=g+fb;
c=c[e];
)if(f||1===c.nodeType){
if((q=c[H])===p)return c.sizset;
if("string"==typeof q&&
0===q.indexOf(g)){
if(c.sizset)return c
}else{
c[H]=p;
if(b(c,d,j))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},hb=function(b){
return 1<b.length?function(c,d,e){
for(var f=b.length;
f--;
)if(!b[f](c,d,e))return!1;
return!0
}:b[0]
},Pa=function(b,c,d,e,f){
for(var l,t=[],g=0,p=b.length,s=null!=c;
g<p;
g++)if(l=b[g])if(!d||d(l,e,f))t.push(l),s&&c.push(g);
return t
},ib=function(b,c,d,e,f,l){
return e&&!e[H]&&(e=ib(e)),f&&!f[H]&&(f=ib(f,l)),X(function(l,g,p,y){
if(!l||!f){
var s,m,u=[],v=[],r=g.length;
if(!(m=l)){
m=c||"*";
var x=
p.nodeType?[p]:p,A=[];
s=0;
for(var z=x.length;
s<z;
s++)E(m,x[s],A,l);
m=A
}x=b&&(l||!c)?Pa(m,u,b,p,y):m;
A=d?f||(l?b:r||e)?[]:g:x;
d&&d(x,A,p,y);
if(e){
m=Pa(A,v);
e(m,[],p,y);
for(p=m.length;
p--;
)if(s=m[p])A[v[p]]=!(x[v[p]]=s)
}if(l)for(p=b&&A.length;
p--;
){
if(s=A[p])l[u[p]]=!(g[u[p]]=s)
}else A=Pa(A===g?A.splice(r,A.length):A),f?f(null,g,A,y):oa.apply(g,A)
}
})
},jb=function(b){
var c,d,e,f=b.length,l=K.relative[b[0].type];
d=l||K.relative[" "];
for(var g=l?1:0,p=gb(function(b){
return b===c
},d,!0),s=gb(function(b){
return-1<
Xb.call(c,b)
},d,!0),m=[function(b,n,d){
return!l&&(d||n!==Qa)||((c=n).nodeType?p(b,n,d):s(b,n,d))
}];
g<f;
g++)if(d=K.relative[b[g].type])m=[gb(hb(m),d)];
else{
d=K.filter[b[g].type].apply(null,b[g].matches);
if(d[H]){
for(e=++g;
e<f&&!K.relative[b[e].type];
e++);
return ib(1<g&&hb(m),1<g&&b.slice(0,g-1).join("").replace(La,"$1"),d,g<e&&jb(b.slice(g,e)),e<f&&jb(b=b.slice(e)),e<f&&b.join(""))
}m.push(d)
}return hb(m)
},eb=function(b,c,d,e,f){
var l,g,p,s,m=Oa(b);
if(!e&&1===m.length){
g=m[0]=m[0].slice(0);
if(2<g.length&&
"ID"===(p=g[0]).type&&9===c.nodeType&&!f&&K.relative[g[1].type]){
c=K.find.ID(p.matches[0].replace(ja,""),c,f)[0];
if(!c)return d;
b=b.slice(g.shift().length)
}for(l=Na.POS.test(b)?-1:g.length-1;
0<=l;
l--){
p=g[l];
if(K.relative[s=p.type])break;
if(s=K.find[s])if(e=s(p.matches[0].replace(ja,""),kb.test(g[0].type)&&c.parentNode||c,f)){
g.splice(l,1);
b=e.length&&g.join("");
if(!b)return oa.apply(d,pa.call(e,0)),d;
break
}
}
}return lb(b,m)(e,c,f,d,kb.test(b)),d
},Yb=function(){

},fb,mb,K,Ra,Ka,Sb,lb,nb,xa,Qa,Zb=!0,
H=("sizcache"+Math.random()).replace(".",""),Wb=String,W=Vc.document,V=W.documentElement,wa=0,Zc=0,$c=[].pop,oa=[].push,pa=[].slice,Xb=[].indexOf||function(b){
for(var c=0,d=this.length;
c<d;
c++)if(this[c]===b)return c;
return-1
},X=function(b,c){
return b[H]=null==c||c,b
},ob=function(){
var b={

},c=[];
return X(function(d,e){
return c.push(d)>K.cacheLength&&delete b[c.shift()],b[d]=e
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
b.id=H+0;
b.innerHTML="<a name='"+H+"'></a><div name='"+H+"'></div>";
V.insertBefore(b,V.firstChild);
var c=W.getElementsByName&&
W.getElementsByName(H).length===2+W.getElementsByName(H+0).length;
return mb=!W.getElementById(H),V.removeChild(b),c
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
return e||(c=c.toLowerCase()),(d=K.attrHandle[c])?d(b):e||fd?b.getAttribute(c):(d=b.getAttributeNode(c),d?"boolean"==typeof b[c]?b[c]?c:null:d.specified?d.value:null:null)
};
K=E.selectors={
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
for(var e,f=[],l=0;
e=d[l];
l++)1===e.nodeType&&f.push(e);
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
var c=$b[H][b];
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
var d,e=K.pseudos[b]||K.setFilters[b.toLowerCase()]||E.error("unsupported pseudo: "+b);
return e[H]?e(c):1<e.length?(d=[b,b,"",c],K.setFilters.hasOwnProperty(b.toLowerCase())?X(function(b,d){
for(var n,f=e(b,c),l=f.length;
l--;
)n=Xb.call(b,f[l]),b[n]=!(d[n]=f[l])
}):function(b){
return e(b,0,d)
}):e
}
},pseudos:{
not:X(function(b){
var c=[],d=[],e=lb(b.replace(La,"$1"));

return e[H]?X(function(b,c,d,n){
n=e(b,null,n,[]);
for(var j=b.length;
j--;
)if(d=n[j])b[j]=!(c[j]=d)
}):function(b,n,f){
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
var d,e,f=[],l=[];
d=b.parentNode;
e=c.parentNode;
var g=d;
if(d===e)return Ma(b,c);
if(!d)return-1;
if(!e)return 1;
for(;
g;
)f.unshift(g),g=g.parentNode;
for(g=e;
g;
)l.unshift(g),g=g.parentNode;
d=f.length;
e=l.length;
for(g=0;
g<d&&g<e;
g++)if(f[g]!==l[g])return Ma(f[g],l[g]);
return g===d?Ma(b,l[g],-1):Ma(f[g],c,1)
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
var d,e=[],f=[],l=ac[H][b];
if(!l){
c||(c=Oa(b));
for(d=c.length;
d--;
)l=jb(c[d]),l[H]?e.push(l):f.push(l);
var g=0<e.length,p=0<f.length,s=function(b,c,d,n,j){
var l,q,y=[],m=0,u="0",v=b&&[],r=null!=j,x=Qa,A=b||p&&K.find.TAG("*",j&&c.parentNode||c),z=wa+=null==x?1:Math.E;
for(r&&(Qa=c!==W&&c,fb=s.el);
null!=(j=A[u]);
u++){
if(p&&j){
for(l=0;
q=f[l];
l++)if(q(j,c,d)){
n.push(j);
break
}r&&(wa=z,fb=
++s.el)
}g&&((j=!q&&j)&&m--,b&&v.push(j))
}m+=u;
if(g&&u!==m){
for(l=0;
q=e[l];
l++)q(v,y,c,d);
if(b){
if(0<m)for(;
u--;
)!v[u]&&!y[u]&&(y[u]=$c.call(n));
y=Pa(y)
}oa.apply(n,y);
r&&!b&&0<y.length&&1<m+e.length&&E.uniqueSort(n)
}return r&&(wa=z,Qa=x),v
};
d=(s.el=0,g?X(s):s);
l=ac(b,d)
}return l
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
var l,g,p=!0,s=H;
g=c;
l=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
l=Oa(b);
(p=c.getAttribute("id"))?s=p.replace(id,"\\$&"):c.setAttribute("id",s);
s="[id='"+s+"'] ";
for(g=l.length;
g--;
)l[g]=s+l[g].join("");
g=kb.test(b)&&c.parentNode||c;
l=l.join(",")
}if(l)try{
return oa.apply(d,pa.call(g.querySelectorAll(l),0)),d
}catch(m){

}finally{
p||c.removeAttribute("id")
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
find:function(b){
var c,d,f,l,g,p,s=this;
if("string"!=typeof b)return e(b).filter(function(){
c=0;
for(d=s.length;
c<d;
c++)if(e.contains(s[c],this))return!0
});
p=this.pushStack("","find",b);
c=0;
for(d=this.length;
c<d;
c++)if(f=p.length,e.find(b,this[c],p),0<c)for(l=f;
l<p.length;
l++)for(g=
0;
g<f;
g++)if(p[g]===p[l]){
p.splice(l--,1);
break
}return p
},has:function(b){
var c,d=e(b,this),f=d.length;
return this.filter(function(){
for(c=0;
c<f;
c++)if(e.contains(this,d[c]))return!0
})
},not:function(b){
return this.pushStack(u(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(u(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?dc.test(b)?0<=e(b,this.context).index(this[0]):0<e.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,f=0,l=this.length,
g=[],p=dc.test(b)||"string"!=typeof b?e(b,c||this.context):0;
f<l;
f++)for(d=this[f];
d&&d.ownerDocument&&d!==c&&11!==d.nodeType;
){
if(p?-1<p.index(d):e.find.matchesSelector(d,b)){
g.push(d);
break
}d=d.parentNode
}return g=1<g.length?e.unique(g):g,this.pushStack(g,"closest",b)
},index:function(b){
return b?"string"==typeof b?e.inArray(this[0],e(b)):e.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var d="string"==typeof b?e(b,c):e.makeArray(b&&b.nodeType?
[b]:b),f=e.merge(this.get(),d);
return this.pushStack(r(d[0])||r(f[0])?f:e.unique(f))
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
return z(b,"nextSibling")
},prev:function(b){
return z(b,"previousSibling")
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
var l=e.map(this,c,d);
return kd.test(b)||
(f=d),f&&"string"==typeof f&&(l=e.filter(f,l)),l=1<this.length&&!md[b]?e.unique(l):l,1<this.length&&ld.test(b)&&(l=l.reverse()),this.pushStack(l,b,Z.call(arguments).join(","))
}
});
e.extend({
filter:function(b,c,d){
return d&&(b=":not("+b+")"),1===c.length?e.find.matchesSelector(c[0],b)?[c[0]]:[]:e.find.matches(b,c)
},dir:function(b,d,f){
var l=[];
for(b=b[d];
b&&9!==b.nodeType&&(f===c||1!==b.nodeType||!e(b).is(f));
)1===b.nodeType&&l.push(b),b=b[d];
return l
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
},hc=v(C),sb=hc.appendChild(C.createElement("div"));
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
if(!r(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this)
});
if(arguments.length){
var b=e.clean(arguments);
return this.pushStack(e.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!r(this[0]))return this.domManip(arguments,!1,function(b){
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

},n=0,f=this.length;
if(b===c)return 1===d.nodeType?d.innerHTML.replace(nd,""):c;
if("string"==typeof b&&!qd.test(b)&&(e.support.htmlSerialize||!rb.test(b))&&(e.support.leadingWhitespace||!qb.test(b))&&
!U[(fc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(ec,"<$1></$2>");
try{
for(;
n<f;
n++)d=this[n]||{

},1===d.nodeType&&(e.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(l){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return r(this[0])?this.length?this.pushStack(e(e.isFunction(b)?b():b),"replaceWith",b):this:e.isFunction(b)?this.each(function(c){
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
},domManip:function(b,d,f){
b=[].concat.apply([],b);
var l,g,p,t=0,s=b[0],m=[],u=this.length;
if(!e.support.checkClone&&1<u&&"string"==typeof s&&gc.test(s))return this.each(function(){
e(this).domManip(b,d,f)
});
if(e.isFunction(s))return this.each(function(l){
var g=e(this);
b[0]=s.call(this,l,d?g.html():c);
g.domManip(b,d,f)
});
if(this[0]){
l=e.buildFragment(b,this,m);
p=l.fragment;

g=p.firstChild;
1===p.childNodes.length&&(p=g);
if(g){
d=d&&e.nodeName(g,"tr");
for(l=l.cacheable||u-1;
t<u;
t++)f.call(d&&e.nodeName(this[t],"table")?this[t].getElementsByTagName("tbody")[0]||this[t].appendChild(this[t].ownerDocument.createElement("tbody")):this[t],t===l?p:e.clone(p,!0,!0))
}p=g=null;
m.length&&e.each(m,function(b,c){
c.src?e.ajax?e.ajax({
url:c.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):e.error("no ajax"):e.globalEval((c.text||c.textContent||c.innerHTML||"").replace(td,
""));
c.parentNode&&c.parentNode.removeChild(c)
})
}return this
}
});
e.buildFragment=function(b,d,f){
var l,g,p,t=b[0];
return d=d||C,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof t&&512>t.length&&d===C&&"<"===t.charAt(0)&&!rd.test(t)&&(e.support.checkClone||!gc.test(t))&&(e.support.html5Clone||!rb.test(t))&&(g=!0,l=e.fragments[t],p=l!==c),l||(l=d.createDocumentFragment(),e.clean(b,d,l,f),g&&(e.fragments[t]=p&&l)),{
fragment:l,cacheable:g
}
};
e.fragments={

};
e.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
e.fn[b]=function(d){
var f,l=0,g=[];
d=e(d);
var p=d.length;
f=1===this.length&&this[0].parentNode;
if((null==f||f&&11===f.nodeType&&1===f.childNodes.length)&&1===p)return d[c](this[0]),this;
for(;
l<p;
l++)f=(0<l?this.clone(!0):this).get(),e(d[l])[c](f),g=g.concat(f);
return this.pushStack(g,b,d.selector)
}
});
e.extend({
clone:function(b,c,d){
var f,g,s,t;
e.support.html5Clone||e.isXMLDoc(b)||!rb.test("<"+b.nodeName+
">")?t=b.cloneNode(!0):(sb.innerHTML=b.outerHTML,sb.removeChild(t=sb.firstChild));
if((!e.support.noCloneEvent||!e.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!e.isXMLDoc(b)){
l(b,t);
f=p(b);
g=p(t);
for(s=0;
f[s];
++s)g[s]&&l(f[s],g[s])
}if(c&&(A(b,t),d)){
f=p(b);
g=p(t);
for(s=0;
f[s];
++s)A(f[s],g[s])
}return t
},clean:function(b,c,d,f){
var l,g,p,m,u,r,x,A=c===C&&hc,z=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=C;
for(l=0;
null!=(p=b[l]);
l++)if("number"==typeof p&&(p+=""),p){
if("string"==
typeof p)if(pd.test(p)){
A=A||v(c);
r=c.createElement("div");
A.appendChild(r);
p=p.replace(ec,"<$1></$2>");
g=(fc.exec(p)||["",""])[1].toLowerCase();
m=U[g]||U._default;
u=m[0];
for(r.innerHTML=m[1]+p+m[2];
u--;
)r=r.lastChild;
if(!e.support.tbody){
u=od.test(p);
m="table"===g&&!u?r.firstChild&&r.firstChild.childNodes:"<table>"===m[1]&&!u?r.childNodes:[];
for(g=m.length-1;
0<=g;
--g)e.nodeName(m[g],"tbody")&&!m[g].childNodes.length&&m[g].parentNode.removeChild(m[g])
}!e.support.leadingWhitespace&&qb.test(p)&&r.insertBefore(c.createTextNode(qb.exec(p)[0]),
r.firstChild);
p=r.childNodes;
r.parentNode.removeChild(r)
}else p=c.createTextNode(p);
p.nodeType?z.push(p):e.merge(z,p)
}r&&(p=r=A=null);
if(!e.support.appendChecked)for(l=0;
null!=(p=z[l]);
l++)e.nodeName(p,"input")?s(p):"undefined"!=typeof p.getElementsByTagName&&e.grep(p.getElementsByTagName("input"),s);
if(d){
b=function(b){
if(!b.type||sd.test(b.type))return f?f.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(l=0;
null!=(p=z[l]);
l++)if(!e.nodeName(p,"script")||!b(p))d.appendChild(p),
"undefined"!=typeof p.getElementsByTagName&&(x=e.grep(e.merge([],p.getElementsByTagName("script")),b),z.splice.apply(z,[l+1,0].concat(x)),l+=x.length)
}return z
},cleanData:function(b,c){
for(var d,f,l,g,p=0,s=e.expando,m=e.cache,u=e.support.deleteExpando,v=e.event.special;
null!=(l=b[p]);
p++)if(c||e.acceptData(l))if(d=(f=l[s])&&m[f]){
if(d.events)for(g in d.events)v[g]?e.event.remove(l,g):e.removeEvent(l,g,d.handle);
m[f]&&(delete m[f],u?delete l[s]:l.removeAttribute?l.removeAttribute(s):l[s]=null,e.deletedIds.push(f))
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
var P,la,ma,tb=/alpha\([^)]*\)/i,ud=/opacity=([^)]*)/,vd=/^(top|right|bottom|left)$/,wd=/^(none|table(?!-c[ea]).+)/,ic=/^margin/,vc=RegExp("^("+Ea+")(.*)$","i"),ya=RegExp("^("+Ea+")(?!px)[a-z%]+$","i"),xd=RegExp("^([-+])=("+Ea+")","i"),Ya={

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
return F(this,!0)
},hide:function(){
return F(this)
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
var d=P(b,"opacity");
return""===d?"1":d
}
}
}
},cssNumber:{
fillOpacity:!0,fontWeight:!0,lineHeight:!0,opacity:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0
},cssProps:{
"float":e.support.cssFloat?"cssFloat":"styleFloat"
},style:function(b,d,f,l){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var g,p,s,m=e.camelCase(d),u=b.style;
d=e.cssProps[m]||(e.cssProps[m]=x(u,m));
s=e.cssHooks[d]||e.cssHooks[m];
if(f===c)return s&&"get"in s&&(g=s.get(b,
!1,l))!==c?g:u[d];
p=typeof f;
"string"===p&&(g=xd.exec(f))&&(f=(g[1]+1)*g[2]+parseFloat(e.css(b,d)),p="number");
if(!(null==f||"number"===p&&isNaN(f)))if("number"===p&&!e.cssNumber[m]&&(f+="px"),!s||!("set"in s)||(f=s.set(b,f,l))!==c)try{
u[d]=f
}catch(v){

}
}
},css:function(b,d,f,l){
var g,p,s,m=e.camelCase(d);
return d=e.cssProps[m]||(e.cssProps[m]=x(b.style,m)),s=e.cssHooks[d]||e.cssHooks[m],s&&"get"in s&&(g=s.get(b,!0,l)),g===c&&(g=P(b,d)),"normal"===g&&d in jc&&(g=jc[d]),f||l!==c?(p=parseFloat(g),f||
e.isNumeric(p)?p||0:g):g
},swap:function(b,c,d){
var e,f={

};
for(e in c)f[e]=b.style[e],b.style[e]=c[e];
d=d.call(b);
for(e in c)b.style[e]=f[e];
return d
}
});
b.getComputedStyle?P=function(c,d){
var f,l,g,p,s=b.getComputedStyle(c,null),m=c.style;
return s&&(f=s[d],""===f&&!e.contains(c.ownerDocument,c)&&(f=e.style(c,d)),ya.test(f)&&ic.test(d)&&(l=m.width,g=m.minWidth,p=m.maxWidth,m.minWidth=m.maxWidth=m.width=f,f=s.width,m.width=l,m.minWidth=g,m.maxWidth=p)),f
}:C.documentElement.currentStyle&&(P=function(b,
c){
var d,e,f=b.currentStyle&&b.currentStyle[c],l=b.style;
return null==f&&l&&l[c]&&(f=l[c]),ya.test(f)&&!vd.test(c)&&(d=l.left,e=b.runtimeStyle&&b.runtimeStyle.left,e&&(b.runtimeStyle.left=b.currentStyle.left),l.left="fontSize"===c?"1em":f,f=l.pixelLeft+"px",l.left=d,e&&(b.runtimeStyle.left=e)),""===f?"auto":f
});
e.each(["height","width"],function(b,c){
e.cssHooks[c]={
get:function(b,d,f){
if(d)return 0===b.offsetWidth&&wd.test(P(b,"display"))?e.swap(b,yd,function(){
return G(b,c,f)
}):G(b,c,f)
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
var d=b.style,f=b.currentStyle,l=e.isNumeric(c)?"alpha(opacity="+100*c+")":"",g=f&&f.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===e.trim(g.replace(tb,""))&&d.removeAttribute&&(d.removeAttribute("filter"),f&&!f.filter)))d.filter=
tb.test(g)?g.replace(tb,l):g+" "+l
}
});
e(function(){
e.support.reliableMarginRight||(e.cssHooks.marginRight={
get:function(b,c){
return e.swap(b,{
display:"inline-block"
},function(){
if(c)return P(b,"marginRight")
})
}
});
!e.support.pixelPosition&&e.fn.position&&e.each(["top","left"],function(b,c){
e.cssHooks[c]={
get:function(b,d){
if(d){
var f=P(b,c);
return ya.test(f)?e(b).position()[c]+"px":f
}
}
}
})
});
e.expr&&e.expr.filters&&(e.expr.filters.hidden=function(b){
return 0===b.offsetWidth&&0===b.offsetHeight||!e.support.reliableHiddenOffsets&&
"none"===(b.style&&b.style.display||P(b,"display"))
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
var f,l=[],g=function(b,c){
c=e.isFunction(c)?c():null==c?"":c;
l[l.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=e.ajaxSettings&&e.ajaxSettings.traditional);
if(e.isArray(b)||b.jquery&&!e.isPlainObject(b))e.each(b,function(){
g(this.name,this.value)
});
else for(f in b)L(f,b[f],d,g);
return l.join("&").replace(Ad,"+")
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
var l,g,p,s=this,m=b.indexOf(" ");
return 0<=m&&(l=b.slice(m,b.length),b=b.slice(0,m)),e.isFunction(d)?(f=d,d=c):d&&"object"==typeof d&&(g="POST"),e.ajax({
url:b,type:g,dataType:"html",
data:d,complete:function(b,c){
f&&s.each(f,p||[b.responseText,c,b])
}
}).done(function(b){
p=arguments;
s.html(l?e("<div>").append(b.replace(Hd,"")).find(l):b)
}),this
};
e.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
e.fn[c]=function(b){
return this.on(c,b)
}
});
e.each(["get","post"],function(b,d){
e[d]=function(b,f,l,g){
return e.isFunction(f)&&(g=g||l,l=f,f=c),e.ajax({
type:d,url:b,data:f,success:l,dataType:g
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
var p,q,u,r,y,F=d;
if(2!==G){
G=2;
m&&clearTimeout(m);
s=c;
g=n||"";
I.readyState=0<b?4:0;
if(j){
r=x;
n=I;
var T,Q,E,J,K=r.contents,L=r.dataTypes,O=r.responseFields;
for(Q in O)Q in j&&(n[O[Q]]=j[Q]);
for(;
"*"===L[0];
)L.shift(),
T===c&&(T=r.mimeType||n.getResponseHeader("content-type"));
if(T)for(Q in K)if(K[Q]&&K[Q].test(T)){
L.unshift(Q);
break
}if(L[0]in j)E=L[0];
else{
for(Q in j){
if(!L[0]||r.converters[Q+" "+L[0]]){
E=Q;
break
}J||(J=Q)
}E=E||J
}r=j=E?(E!==L[0]&&L.unshift(E),j[E]):void 0
}if(200<=b&&300>b||304===b)if(x.ifModified&&(y=I.getResponseHeader("Last-Modified"),y&&(e.lastModified[l]=y),y=I.getResponseHeader("Etag"),y&&(e.etag[l]=y)),304===b)F="notmodified",p=!0;
else{
var H;
a:{
p=x;
q=r;
var N,F=p.dataTypes.slice();
j=F[0];
T=
{

};
Q=0;
p.dataFilter&&(q=p.dataFilter(q,p.dataType));
if(F[1])for(H in p.converters)T[H.toLowerCase()]=p.converters[H];
for(;
u=F[++Q];
)if("*"!==u){
if("*"!==j&&j!==u){
H=T[j+" "+u]||T["* "+u];
if(!H)for(N in T)if(y=N.split(" "),y[1]===u&&(H=T[j+" "+y[0]]||T["* "+y[0]])){
!0===H?H=T[N]:!0!==T[N]&&(u=y[0],F.splice(Q--,0,u));
break
}if(!0!==H)if(H&&p["throws"])q=H(q);
else try{
q=H(q)
}catch(P){
H={
state:"parsererror",error:H?P:"No conversion from "+j+" to "+u
};
break a
}
}j=u
}H={
state:"success",data:q
}
}p=H;
F=p.state;

q=p.data;
u=p.error;
p=!u
}else if(u=F,!F||b)F="error",0>b&&(b=0);
I.status=b;
I.statusText=(d||F)+"";
p?M.resolveWith(A,[q,F,I]):M.rejectWith(A,[I,F,u]);
I.statusCode(C);
C=c;
v&&z.trigger("ajax"+(p?"Success":"Error"),[I,x,p?q:u]);
D.fireWith(A,[I,F]);
v&&(z.trigger("ajaxComplete",[I,x]),--e.active||e.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var l,g,p,s,m,u,v,r,x=e.ajaxSetup({

},d),A=x.context||x,z=A!==x&&(A.nodeType||A instanceof e)?e(A):e.event,M=e.Deferred(),D=e.Callbacks("once memory"),
C=x.statusCode||{

},F={

},E={

},G=0,J="canceled",I={
readyState:0,setRequestHeader:function(b,c){
if(!G){
var d=b.toLowerCase();
b=E[d]=E[d]||b;
F[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===G?g:null
},getResponseHeader:function(b){
var d;
if(2===G){
if(!p)for(p={

};
d=Ed.exec(g);
)p[d[1].toLowerCase()]=d[2];
d=p[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return G||(x.mimeType=b),this
},abort:function(b){
return b=b||J,s&&s.abort(b),f(0,b),this
}
};
M.promise(I);
I.success=I.done;

I.error=I.fail;
I.complete=D.add;
I.statusCode=function(b){
if(b){
var c;
if(2>G)for(c in b)C[c]=[C[c],b[c]];
else c=b[I.status],I.always(c)
}return this
};
x.url=((b||x.url)+"").replace(Dd,"").replace(Gd,qa[1]+"//");
x.dataTypes=e.trim(x.dataType||"*").toLowerCase().split(fa);
null==x.crossDomain&&(u=mc.exec(x.url.toLowerCase())||!1,x.crossDomain=u&&u.join(":")+(u[3]?"":"http:"===u[1]?80:443)!==qa.join(":")+(qa[3]?"":"http:"===qa[1]?80:443));
x.data&&x.processData&&"string"!=typeof x.data&&(x.data=e.param(x.data,
x.traditional));
na(Za,x,d,I);
if(2===G)return I;
v=x.global;
x.type=x.type.toUpperCase();
x.hasContent=!Fd.test(x.type);
v&&0===e.active++&&e.event.trigger("ajaxStart");
if(!x.hasContent&&(x.data&&(x.url+=(lc.test(x.url)?"&":"?")+x.data,delete x.data),l=x.url,!1===x.cache)){
u=e.now();
var K=x.url.replace(Id,"$1_="+u);
x.url=K+(K===x.url?(lc.test(x.url)?"&":"?")+"_="+u:"")
}(x.data&&x.hasContent&&!1!==x.contentType||d.contentType)&&I.setRequestHeader("Content-Type",x.contentType);
x.ifModified&&(l=l||x.url,
e.lastModified[l]&&I.setRequestHeader("If-Modified-Since",e.lastModified[l]),e.etag[l]&&I.setRequestHeader("If-None-Match",e.etag[l]));
I.setRequestHeader("Accept",x.dataTypes[0]&&x.accepts[x.dataTypes[0]]?x.accepts[x.dataTypes[0]]+("*"!==x.dataTypes[0]?", "+pc+";
 q=0.01":""):x.accepts["*"]);
for(r in x.headers)I.setRequestHeader(r,x.headers[r]);
if(!x.beforeSend||!1!==x.beforeSend.call(A,I,x)&&2!==G){
J="abort";
for(r in{
success:1,error:1,complete:1
})I[r](x[r]);
if(s=na(oc,x,d,I)){
I.readyState=1;
v&&z.trigger("ajaxSend",
[I,x]);
x.async&&0<x.timeout&&(m=setTimeout(function(){
I.abort("timeout")
},x.timeout));
try{
G=1,s.send(F,f)
}catch(L){
if(2>G)f(-1,L);
else throw L;

}
}else f(-1,"No Transport");
return I
}return I.abort()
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
e.ajaxPrefilter("json jsonp",function(d,f,l){
var g,p,s,m=d.data,u=d.url,x=!1!==d.jsonp,v=x&&Va.test(u),
r=x&&!v&&"string"==typeof m&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Va.test(m);
if("jsonp"===d.dataTypes[0]||v||r)return g=d.jsonpCallback=e.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,p=b[g],v?d.url=u.replace(Va,"$1"+g):r?d.data=m.replace(Va,"$1"+g):x&&(d.url+=(Jd.test(u)?"&":"?")+d.jsonp+"="+g),d.converters["script json"]=function(){
return s||e.error(g+" was not called"),s[0]
},d.dataTypes[0]="json",b[g]=function(){
s=arguments
},l.always(function(){
b[g]=
p;
d[g]&&(d.jsonpCallback=f.jsonpCallback,qc.push(g));
s&&e.isFunction(p)&&p(s[0]);
s=p=c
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
send:function(f,l){
d=C.createElement("script");
d.async="async";
b.scriptCharset&&(d.charset=b.scriptCharset);
d.src=b.url;
d.onload=d.onreadystatechange=function(b,f){
if(f||!d.readyState||/loaded|complete/.test(d.readyState))d.onload=d.onreadystatechange=null,e&&d.parentNode&&e.removeChild(d),d=c,f||l(200,"success")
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
send:function(l,g){
var p,s,m=d.xhr();
d.username?m.open(d.type,d.url,d.async,d.username,d.password):m.open(d.type,d.url,d.async);
if(d.xhrFields)for(s in d.xhrFields)m[s]=
d.xhrFields[s];
d.mimeType&&m.overrideMimeType&&m.overrideMimeType(d.mimeType);
!d.crossDomain&&!l["X-Requested-With"]&&(l["X-Requested-With"]="XMLHttpRequest");
try{
for(s in l)m.setRequestHeader(s,l[s])
}catch(u){

}m.send(d.hasContent&&d.data||null);
f=function(b,l){
var s,q,u,x,v;
try{
if(f&&(l||4===m.readyState))if(f=c,p&&(m.onreadystatechange=e.noop,ub&&delete ra[p]),l)4!==m.readyState&&m.abort();
else{
s=m.status;
u=m.getAllResponseHeaders();
x={

};
(v=m.responseXML)&&v.documentElement&&(x.xml=v);
try{
x.text=
m.responseText
}catch(r){

}try{
q=m.statusText
}catch(y){
q=""
}!s&&d.isLocal&&!d.crossDomain?s=x.text?200:404:1223===s&&(s=204)
}
}catch(A){
l||g(-1,A)
}x&&g(s,q,x,u)
};
d.async?4===m.readyState?setTimeout(f,0):(p=++Ld,ub&&(ra||(ra={

},e(b).unload(ub)),ra[p]=f),m.onreadystatechange=f):f()
},abort:function(){
f&&f(0,1)
}
}
}
});
var Aa,Wa,Md=/^(?:toggle|show|hide)$/,Nd=RegExp("^(?:([-+])=|)("+Ea+")([a-z%]*)$","i"),Od=/queueHooks$/,Ba=[function(b,c,d){
var f,l,g,p,s,m,u=this,x=b.style,v={

},r=[],A=b.nodeType&&M(b);
d.queue||
(s=e._queueHooks(b,"fx"),null==s.unqueued&&(s.unqueued=0,m=s.empty.fire,s.empty.fire=function(){
s.unqueued||m()
}),s.unqueued++,u.always(function(){
u.always(function(){
s.unqueued--;
e.queue(b,"fx").length||s.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[x.overflow,x.overflowX,x.overflowY],"inline"===e.css(b,"display")&&"none"===e.css(b,"float")&&(!e.support.inlineBlockNeedsLayout||"inline"===O(b.nodeName)?x.display="inline-block":x.zoom=1));
d.overflow&&(x.overflow="hidden",
e.support.shrinkWrapBlocks||u.done(function(){
x.overflow=d.overflow[0];
x.overflowX=d.overflow[1];
x.overflowY=d.overflow[2]
}));
for(f in c)l=c[f],Md.exec(l)&&(delete c[f],l!==(A?"hide":"show")&&r.push(f));
if(l=r.length){
g=e._data(b,"fxshow")||e._data(b,"fxshow",{

});
A?e(b).show():u.done(function(){
e(b).hide()
});
u.done(function(){
var c;
e.removeData(b,"fxshow",!0);
for(c in v)e.style(b,c,v[c])
});
for(f=0;
f<l;
f++)c=r[f],p=u.createTween(c,A?g[c]:0),v[c]=g[c]||e.style(b,c),c in g||(g[c]=p.start,A&&(p.end=p.start,
p.start="width"===c||"height"===c?1:0))
}
}],ta={
"*":[function(b,c){
var d,f,l=this.createTween(b,c),g=Nd.exec(c),p=l.cur(),s=+p||0,m=1,u=20;
if(g){
d=+g[2];
f=g[3]||(e.cssNumber[b]?"":"px");
if("px"!==f&&s){
s=e.css(l.elem,b,!0)||d||1;
do m=m||".5",s/=m,e.style(l.elem,b,s+f);
while(m!==(m=l.cur()/p)&&1!==m&&--u)
}l.unit=f;
l.start=s;
l.end=g[1]?s+(g[1]+1)*d:d
}return l
}]
};
e.Animation=e.extend(Bb,{
tweener:function(b,c){
e.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,f=0,l=b.length;
f<l;
f++)d=b[f],ta[d]=ta[d]||
[],ta[d].unshift(c)
},prefilter:function(b,c){
c?Ba.unshift(b):Ba.push(b)
}
});
e.Tween=R;
R.prototype={
constructor:R,init:function(b,c,d,f,l,g){
this.elem=b;
this.prop=d;
this.easing=l||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=f;
this.unit=g||(e.cssNumber[d]?"":"px")
},cur:function(){
var b=R.propHooks[this.prop];
return b&&b.get?b.get(this):R.propHooks._default.get(this)
},run:function(b){
var c,d=R.propHooks[this.prop];
return this.options.duration?this.pos=c=e.easing[this.easing](b,this.options.duration*
b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),d&&d.set?d.set(this):R.propHooks._default.set(this),this
}
};
R.prototype.init.prototype=R.prototype;
R.propHooks={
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
R.propHooks.scrollTop=R.propHooks.scrollLeft={
set:function(b){
b.elem.nodeType&&b.elem.parentNode&&(b.elem[b.prop]=b.now)
}
};
e.each(["toggle","show","hide"],function(b,c){
var d=e.fn[c];
e.fn[c]=function(f,l,g){
return null==f||"boolean"==typeof f||!b&&e.isFunction(f)&&e.isFunction(l)?d.apply(this,arguments):this.animate(Ca(c,!0),f,l,g)
}
});
e.fn.extend({
fadeTo:function(b,c,d,e){
return this.filter(M).css("opacity",
0).show().end().animate({
opacity:c
},b,d,e)
},animate:function(b,c,d,f){
var l=e.isEmptyObject(b),g=e.speed(c,d,f);
c=function(){
var c=Bb(this,e.extend({

},b),g);
l&&c.stop(!0)
};
return l||!1===g.queue?this.each(c):this.queue(g.queue,c)
},stop:function(b,d,f){
var l=function(b){
var c=b.stop;
delete b.stop;
c(f)
};
return"string"!=typeof b&&(f=d,d=b,b=c),d&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,d=null!=b&&b+"queueHooks",g=e.timers,j=e._data(this);
if(d)j[d]&&j[d].stop&&l(j[d]);
else for(d in j)j[d]&&
j[d].stop&&Od.test(d)&&l(j[d]);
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
e.fx=R.prototype.init;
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
var d,f,l,g,p,s,m,u={
top:0,left:0
},x=this[0],v=x&&x.ownerDocument;
if(v)return(f=v.body)===x?e.offset.bodyOffset(x):(d=v.documentElement,e.contains(d,x)?("undefined"!=typeof x.getBoundingClientRect&&(u=x.getBoundingClientRect()),l=Cb(v),g=d.clientTop||f.clientTop||0,p=d.clientLeft||f.clientLeft||0,s=l.pageYOffset||d.scrollTop,m=l.pageXOffset||d.scrollLeft,{
top:u.top+s-g,left:u.left+m-p
}):u)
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
var l=e(b),g=l.offset(),p=e.css(b,"top"),s=e.css(b,"left"),m={

},u={

},x,v;
("absolute"===f||"fixed"===f)&&-1<e.inArray("auto",[p,s])?(u=l.position(),x=u.top,v=u.left):(x=parseFloat(p)||0,v=parseFloat(s)||0);
e.isFunction(c)&&(c=c.call(b,d,g));
null!=
c.top&&(m.top=c.top-g.top+x);
null!=c.left&&(m.left=c.left-g.left+v);
"using"in c?c.using.call(b,m):l.css(m)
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
e.fn[b]=function(l){
return e.access(this,function(b,l,g){
var p=Cb(b);
if(g===c)return p?d in p?p[d]:p.document.documentElement[l]:b[l];
p?p.scrollTo(f?e(p).scrollLeft():g,f?g:e(p).scrollTop()):b[l]=g
},b,l,arguments.length,null)
}
});
e.each({
Height:"height",Width:"width"
},function(b,d){
e.each({
padding:"inner"+
b,content:d,"":"outer"+b
},function(f,l){
e.fn[l]=function(l,g){
var p=arguments.length&&(f||"boolean"!=typeof l),s=f||(!0===l||!0===g?"margin":"border");
return e.access(this,function(d,f,l){
var g;
return e.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(g=d.documentElement,Math.max(d.body["scroll"+b],g["scroll"+b],d.body["offset"+b],g["offset"+b],g["client"+b])):l===c?e.css(d,f,l,s):e.style(d,f,l,s)
},d,p?l:c,p,null)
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

"true"===getQueryVariable("webview")?($(window).focus(function(){
ig.ua.mobile&&ig.game.resumeGame();
ig.game&&ig.game.unmute(!0)
}),$(window).blur(function(){
ig.game&&ig.game.mute(!0)
})):(window.onfocus=function(){
ig.ua.mobile&&ig.game.resumeGame();
ig.game&&ig.game.unmute(!0)
},window.onblur=function(){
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
var m=document.createElement("object");

m.id="jukebox-flashstream-"+this.id;
m.setAttribute("type","application/x-shockwave-flash");
m.setAttribute("classid","clsid:d27cdb6e-ae6d-11cf-96b8-444553540000");
m.setAttribute("width","0");
m.setAttribute("height","0");
g.movie=d+"?x="+(Date.now?Date.now():+new Date);
g.flashvars=b.join("&amp;
");
for(f in g)b=document.createElement("param"),b.setAttribute("name",f),b.setAttribute("value",g[f]),m.appendChild(b);
c.outerHTML=m.outerHTML;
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
d,f,g=0,m=c.length;
g<m;
g++)if(f=c[g].e,c[g].m.length&&"object"===typeof c[g].m)for(var r=0,z=c[g].m.length;
r<z;
r++)if(d=c[g].m[r],""!==b.canPlayType(d)){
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
}catch(u){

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
function b(b,g,m,r){
try{
var z=window.XDomainRequest?new XDomainRequest:new XMLHttpRequest,u;
switch(b){
case "single-metric-write":u=c+"/metric/write/"+d+"/"+g+"/"+m;
break;
case "single-metric-read":u=c+"/metric/read/single/"+d+"/"+g;
break;
case "multi-metric-write":u=c+"/metric/write";
break;
case "multi-metric-read":u=c+"/metric/read/multi/"+d+"?"+g;
break;
case "leaderboard-read":u=c+"/leaderboard/read/"+d+"?"+g;
break;
case "leaderboard-write":break;
default:console.log("no mode found")
}z.onerror=
function(){
console.log(z.responseText)
};
z.onload=function(){
var b=JSON.parse(z.responseText);
r?(console.log("passing to callback ..."),r(b)):console.log(b)
};
window.XDomainRequest?z.open("GET",u):z.open("GET",u,!0);
z.send()
}catch(v){
console.log(v)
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
}catch(m){
console.log(m)
}
},Read:function(c,d,m){
var r="";
for(i=0;
i<c.length;
i++)r+="metric_name=",r+=c[i],i!=c.length-1&&(r+="&");
r+=m?"&rank_ascending=yes":"&rank_ascending=no";
console.log(r);
b("multi-metric-read",r,0,d)
}
};
MarketJS.Player={

};
MarketJS.Player.Read={
Leaderboard:function(b,g,m){
b=c+"/read/player/game/leaderboard/"+b+"/"+g+
"/"+d;
g={

};
try{
$.get(b,g,m,"json")
}catch(r){
console.log(r)
}
}
};
MarketJS.Login={
Basic:function(b,g){
var m={

};
m.game_key=d;
m.login_method="basic";
for(var r in b)m[r]=b[r];
console.log("login payload:",m);
try{
$.post(c+"/login",m,g)
}catch(z){
console.log(z)
}
}
};
MarketJS.Leaderboard={
Write:function(b,g,m,r){
var z={

};
z.game_key=d;
z.player_key=b;
z.metric_name=g;
z.metric_value=m;
z.cumulative=r?"true":"false";
try{
$.post(c+"/write/leaderboard",z,function(b){
console.log("Response: "+b)
})
}catch(u){
console.log(u)
}
},
Read:function(c,d,m,r){
c="metric_name="+c+(d?"&rank_ascending=yes":"&rank_ascending=no");
c+="&metric_count=";
c+=m;
b("leaderboard-read",c,0,r)
}
};
MarketJS.Platform={
Read:function(){
var b=/iPhone/i.test(navigator.userAgent),c=/iPad/i.test(navigator.userAgent),d=/android/i.test(navigator.userAgent),r=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(navigator.userAgent);
return b?"iPhone":c?"iPad":d?"Android":r?"WebView":"Web"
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
var c=z[b];
return"string"===typeof c?c:"\\u"+("0000"+b.charCodeAt(0).toString(16)).slice(-4)
})+'"':'"'+b+'"'
}function d(b,f){
var l,g,s,x,z=m,F,D=f[b];
D&&"object"===typeof D&&"function"===typeof D.toJSON&&(D=D.toJSON(b));
"function"===typeof u&&(D=u.call(f,b,D));
switch(typeof D){
case "string":return c(D);
case "number":return isFinite(D)?String(D):"null";
case "boolean":case "null":return String(D);

case "object":if(!D)return"null";
m+=r;
F=[];
if("[object Array]"===Object.prototype.toString.apply(D)){
x=D.length;
for(l=0;
l<x;
l+=1)F[l]=d(l,D)||"null";
s=0===F.length?"[]":m?"[\n"+m+F.join(",\n"+m)+"\n"+z+"]":"["+F.join(",")+"]";
m=z;
return s
}if(u&&"object"===typeof u){
x=u.length;
for(l=0;
l<x;
l+=1)g=u[l],"string"===typeof g&&(s=d(g,D))&&F.push(c(g)+(m?": ":":")+s)
}else for(g in D)Object.hasOwnProperty.call(D,g)&&(s=d(g,D))&&F.push(c(g)+(m?": ":":")+s);
s=0===F.length?"{

}":m?"{
\n"+m+F.join(",\n"+m)+"\n"+
z+"
}":"{
"+F.join(",")+"
}";
m=z;
return s
}
}"function"!==typeof Date.prototype.toJSON&&(Date.prototype.toJSON=function(){
return isFinite(this.valueOf())?this.getUTCFullYear()+"-"+b(this.getUTCMonth()+1)+"-"+b(this.getUTCDate())+"T"+b(this.getUTCHours())+":"+b(this.getUTCMinutes())+":"+b(this.getUTCSeconds())+"Z":null
},String.prototype.toJSON=Number.prototype.toJSON=Boolean.prototype.toJSON=function(){
return this.valueOf()
});
var f=/[\u0000\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,
g=/[\\\"\x00-\x1f\x7f-\x9f\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,m,r,z={
"\b":"\\b","\t":"\\t","\n":"\\n","\f":"\\f","\r":"\\r",'"':'\\"',"\\":"\\\\"
},u;
"function"!==typeof JSON.stringify&&(JSON.stringify=function(b,c,f){
var g;
r=m="";
if("number"===typeof f)for(g=0;
g<f;
g+=1)r+=" ";
else"string"===typeof f&&(r=f);
if((u=c)&&"function"!==typeof c&&("object"!==typeof c||"number"!==typeof c.length))throw Error("JSON.stringify");
return d("",{
"":b
})
});

"function"!==typeof JSON.parse&&(JSON.parse=function(b,c){
function d(b,f){
var g,p,m=b[f];
if(m&&"object"===typeof m)for(g in m)Object.hasOwnProperty.call(m,g)&&(p=d(m,g),void 0!==p?m[g]=p:delete m[g]);
return c.call(b,f,m)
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
var m="undefined"===typeof c.createGain?c.createGainNode():c.createGain();
m.gain.value=1;
m.connect(c.destination)
}var r=function(){
this._volume=1;
this._muted=!1;
this.usingWebAudio=d;
this.noAudio=f;
this._howls=[]
};
r.prototype={
volume:function(b){
b=
parseFloat(b);
if(0<=b&&1>=b){
this._volume=b;
d&&(m.gain.value=b);
for(var c in this._howls)if(this._howls.hasOwnProperty(c)&&!1===this._howls[c]._webAudio)for(b=0;
b<this._howls[c]._audioNode.length;
b++)this._howls[c]._audioNode[b].volume=this._howls[c]._volume*this._volume;
return this
}return d?m.gain.value:this._volume
},mute:function(){
this._setMuted(!0);
return this
},unmute:function(){
this._setMuted(!1);
return this
},_setMuted:function(b){
this._muted=b;
d&&(m.gain.value=b?0:this._volume);
for(var c in this._howls)if(this._howls.hasOwnProperty(c)&&
!1===this._howls[c]._webAudio)for(var f=0;
f<this._howls[c]._audioNode.length;
f++)this._howls[c]._audioNode[f].muted=b
}
};
var z=new r,r=null;
if(!f)var r=new Audio,u={
mp3:!!r.canPlayType("audio/mpeg;
").replace(/^no$/,""),opus:!!r.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!r.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!r.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,""),m4a:!!(r.canPlayType("audio/x-m4a;
")||r.canPlayType("audio/aac;
")).replace(/^no$/,
""),mp4:!!(r.canPlayType("audio/x-mp4;
")||r.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!r.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,"")
};
var v=function(b){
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
z._howls.push(this);
this.load()
};
v.prototype={
load:function(){
var d=this,g=null;
if(!f){
for(var s=0;
s<d._urls.length;
s++){
var m,r;
if(d._format)m=d._format;
else if(r=d._urls[s].toLowerCase().split("?")[0],m=
(m=r.match(/.+\.([^?]+)(\?|$)/))&&2<=m.length?m:r.match(/data\:audio\/([^?]+);
/))m=m[1];
else{
d.on("loaderror");
return
}if(u[m]){
g=d._urls[s];
break
}
}if(g){
d._src=g;
if(d._webAudio){
var v=g;
if(v in b)d._duration=b[v].duration,A(d);
else{
var D=new XMLHttpRequest;
D.open("GET",v,!0);
D.responseType="arraybuffer";
D.onload=function(){
c.decodeAudioData(D.response,function(c){
c&&(b[v]=c,A(d,c))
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
var G=new Audio;
d._audioNode.push(G);
G.src=g;
G._pos=0;
G.preload="auto";
G.volume=z._muted?0:d._volume*z.volume();
b[g]=d;
var O=function(){
d._duration=Math.ceil(10*G.duration)/10;
0===Object.getOwnPropertyNames(d._sprite).length&&(d._sprite={
_default:[0,1E3*d._duration]
});
d._loaded||(d._loaded=!0,d.on("load"));
d._autoplay&&d.play();
G.removeEventListener("canplaythrough",O,!1)
};
G.addEventListener("canplaythrough",O,!1);
G.load()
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
g._inactiveNode(function(m){
m._sprite=d;
var u=0<m._pos?m._pos:g._sprite[d][0]/1E3,v=g._sprite[d][1]/1E3-m._pos,r=!(!g._loop&&!g._sprite[d][2]),A="string"===typeof f?f:
Math.round(Date.now()*Math.random())+"",G,O={
id:A,sprite:d,loop:r
};
G=setTimeout(function(){
!g._webAudio&&r&&g.stop(O.id,O.timer).play(d,O.id);
g._webAudio&&!r&&(g._nodeById(O.id).paused=!0,g._nodeById(O.id)._pos=0);
!g._webAudio&&!r&&g.stop(O.id,O.timer);
g.on("end",A)
},1E3*v);
g._onendTimer.push(G);
O.timer=g._onendTimer[g._onendTimer.length-1];
if(g._webAudio){
G=g._sprite[d][0]/1E3;
var L=g._sprite[d][1]/1E3;
m.id=A;
m.paused=!1;
G=[r,G,L];
L=g._nodeById(A);
L.bufferSource=c.createBufferSource();
L.bufferSource.buffer=
b[g._src];
L.bufferSource.connect(L.panner);
L.bufferSource.loop=G[0];
G[0]&&(L.bufferSource.loopStart=G[1],L.bufferSource.loopEnd=G[1]+G[2]);
L.bufferSource.playbackRate.value=g._rate;
g._playStart=c.currentTime;
m.gain.value=g._volume;
"undefined"===typeof m.bufferSource.start?m.bufferSource.noteGrainOn(0,u,v):m.bufferSource.start(0,u,v)
}else if(4===m.readyState)m.id=A,m.currentTime=u,m.muted=z._muted,m.volume=g._volume*z.volume(),setTimeout(function(){
m.play()
},0);
else{
g._clearEndTimer(G);
var za=d,na=
f,sa=function(){
g.play(za,na);
m.removeEventListener("canplaythrough",sa,!1)
};
m.addEventListener("canplaythrough",sa,!1);
return g
}g.on("play");
"function"===typeof f&&f(A);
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
b*z.volume());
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
var m=f?g._nodeById(f):g._activeNode();
m&&(g._pos3d=[b,c,d],m.panner.setPosition(b,c,d))
}
}else return g._pos3d;
return g
},fade:function(b,c,d,
f,g){
var m=this,u=Math.abs(b-c),r=b>c?"down":"up",u=u/0.01,v=d/u;
if(!m._loaded)return m.on("load",function(){
m.fade(b,c,d,f,g)
}),m;
m.volume(b,g);
for(var A=1;
A<=u;
A++)(function(){
var b=Math.round(1E3*(m._volume+("up"===r?0.01:-0.01)*A))/1E3;
setTimeout(function(){
m.volume(b,g);
b===c&&f&&f()
},v*A)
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
b[d].connect(m);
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
c=z._howls.indexOf(this);
null!==c&&0<=c&&z._howls.splice(c,1);
delete b[this._src]
}
};
if(d)var A=function(b,c){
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
Howler:z,Howl:v
}
});
"undefined"!==typeof exports&&(exports.Howler=z,exports.Howl=v);
window.Howler=z;
window.Howl=v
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
var m=d.requires[g];
ig.modules[m]?ig.modules[m].loaded||(f=!1):
(f=!1,ig._loadScript(m,d.name))
}f&&d.body&&(ig._loadQueue.splice(c,1),d.loaded=!0,d.body(),b=!0,c--)
}if(b)ig._execModules();
else if(!ig.baked&&0==ig._waitForOnload&&0!=ig._loadQueue.length){
b=[];
for(c=0;
c<ig._loadQueue.length;
c++){
f=[];
m=ig._loadQueue[c].requires;
for(g=0;
g<m.length;
g++)d=ig.modules[m[g]],(!d||!d.loaded)&&f.push(m[g]);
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
ig.ua.mobile=ig.ua.iOS||ig.ua.android||ig.ua.iOS6;
ig.ua.winPhone=/Windows Phone/i.test(navigator.userAgent);
ig.ua.touchDevice="ontouchstart"in b||b.navigator.msMaxTouchPoints;
ig.ua.mobile=ig.ua.iOS||ig.ua.android||ig.ua.iOS6||ig.ua.winPhone||/mobile/i.test(navigator.userAgent)
},_initDOMReady:function(){
ig.modules["dom.ready"]?ig._execModules():(ig._boot(),ig.modules["dom.ready"]={
requires:[],loaded:!1,body:null
},ig._waitForOnload++,"complete"===document.readyState?
ig._DOMReady():(document.addEventListener("DOMContentLoaded",ig._DOMReady,!1),b.addEventListener("load",ig._DOMReady,!1)))
}
};
for(var c=["ms","moz","webkit","o"],d=0;
d<c.length&&!b.requestAnimationFrame;
d++)b.requestAnimationFrame=b[c[d]+"RequestAnimationFrame"];
if(b.requestAnimationFrame){
var f=1,g={

};
b.ig.setAnimation=function(c,d){
var m=f++;
g[m]=!0;
var l=function(){
g[m]&&(b.requestAnimationFrame(l,d),c())
};
b.requestAnimationFrame(l,d);
return m
};
b.ig.clearAnimation=function(b){
delete g[b]
}
}else b.ig.setAnimation=
function(c){
return b.setInterval(c,1E3/60)
},b.ig.clearAnimation=function(c){
b.clearInterval(c)
};
var m=!1,r=/xyz/.test(function(){
xyz
})?/\bparent\b/:/.*/;
b.ig.Class=function(){

};
var z=function(b){
var c=this.prototype,d={

},f;
for(f in b)"function"==typeof b[f]&&"function"==typeof c[f]&&r.test(b[f])?(d[f]=c[f],c[f]=function(b,c){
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
if(!m){
if(this.staticInstantiate){
var b=
this.staticInstantiate.apply(this,arguments);
if(b)return b
}for(var c in this)"object"==typeof this[c]&&(this[c]=ig.copy(this[c]));
this.init&&this.init.apply(this,arguments)
}return this
}var f=this.prototype;
m=!0;
var g=new this;
m=!1;
for(var p in c)g[p]="function"==typeof c[p]&&"function"==typeof f[p]&&r.test(c[p])?function(b,c){
return function(){
var d=this.parent;
this.parent=f[b];
var g=c.apply(this,arguments);
this.parent=d;
return g
}
}(p,c[p]):c[p];
d.prototype=g;
d.constructor=d;
d.extend=b.ig.Class.extend;

d.inject=z;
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
for(var m=g.getContext("2d"),r=m.getImageData(0,0,c,d),z=0;
z<d;
z++)for(var u=0;
u<c;
u++){
var v=4*(Math.floor(z/b)*this.width+Math.floor(u/b)),A=4*(z*c+u);
r.data[A]=f.data[v];
r.data[A+1]=f.data[v+1];
r.data[A+2]=f.data[v+2];
r.data[A+3]=f.data[v+3]
}m.putImageData(r,0,0);
this.data=
g
},draw:function(b,c,d,f,g,m){
if(this.loaded){
var r=ig.system.scale;
g=(g?g:this.width)*r;
m=(m?m:this.height)*r;
ig.system.context.drawImage(this.data,d?d*r:0,f?f*r:0,g,m,ig.system.getDrawPos(b),ig.system.getDrawPos(c),g,m);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,f,g,m,r){
g=g?g:f;
if(this.loaded&&!(f>this.width||g>this.height)){
var z=ig.system.scale,u=Math.floor(f*z),v=Math.floor(g*z),A=m?-1:1,l=r?-1:1;
if(m||r)ig.system.context.save(),ig.system.context.scale(A,l);
ig.system.context.drawImage(this.data,
Math.floor(d*f)%this.width*z,Math.floor(d*f/this.width)*g*z,u,v,ig.system.getDrawPos(b)*A-(m?u:0),ig.system.getDrawPos(c)*l-(r?v:0),u,v);
(m||r)&&ig.system.context.restore();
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
for(var g=this.height+this.lineSpacing,m=0;
m<b.length;
m++)this.draw(b[m],c,d+m*g,f)
}else{
if(f==ig.Font.ALIGN.RIGHT||f==ig.Font.ALIGN.CENTER)m=this._widthForLine(b),c-=f==ig.Font.ALIGN.CENTER?m/2:m;
1!==this.alpha&&(ig.system.context.globalAlpha=this.alpha);
for(m=0;
m<b.length;
m++)f=b.charCodeAt(m),
c+=this._drawChar(f-this.firstChar,c,d);
1!==this.alpha&&(ig.system.context.globalAlpha=1);
ig.Image.drawCount+=b.length
}
},_drawChar:function(b,c,d){
if(!this.loaded||0>b||b>=this.indices.length)return 0;
var f=ig.system.scale,g=this.widthMap[b]*f,m=(this.height-2)*f;
ig.system.context.drawImage(this.data,this.indices[b]*f,0,g,m,ig.system.getDrawPos(c),ig.system.getDrawPos(d),g,m);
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
var m=4*g+3;
0!=c.data[m]?f++:0==c.data[m]&&f&&(this.widthMap.push(f),this.indices.push(g-f),d++,f=0)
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
}var m=new Audio(f);
d&&(m.addEventListener("canplaythrough",function z(c){
m.removeEventListener("canplaythrough",z,!1);
d(b,!0,c)
},!1),m.addEventListener("error",function(c){
d(b,!0,c)
},!1));
m.preload="auto";
m.load();
this.clips[b]=[m];
if(c)for(c=1;
c<ig.Sound.channels;
c++)g=new Audio(f),g.load(),this.clips[b].push(g);
return m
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
ig.main=function(b,c,d,f,g,m,r){
ig.system=new ig.System(b,d,f,g,m||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
(new (r||ig.Loader)(c,ig.resources)).load()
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
for(var m in this.tiledef)m|0>this.lastSlope&&(this.lastSlope=m|0)
},trace:function(b,c,g,m,r,z){
var u={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},v=Math.ceil(Math.max(Math.abs(g),Math.abs(m))/this.tilesize);
if(1<v)for(var A=g/v,l=m/v,p=0;
p<v&&(A||l)&&!(this._traceStep(u,
b,c,A,l,r,z,g,m,p),b=u.pos.x,c=u.pos.y,u.collision.x&&(g=A=0),u.collision.y&&(m=l=0),u.collision.slope);
p++);
else this._traceStep(u,b,c,g,m,r,z,g,m,0);
return u
},_traceStep:function(b,c,g,m,r,z,u,v,A,l){
b.pos.x+=m;
b.pos.y+=r;
var p=0;
if(m){
var s=0<m?z:0,x=0>m?this.tilesize:0,p=Math.max(Math.floor(g/this.tilesize),0),M=Math.min(Math.ceil((g+u)/this.tilesize),this.height);
m=Math.floor((b.pos.x+s)/this.tilesize);
var F=Math.floor((c+s)/this.tilesize);
if(0<l||m==F||0>F||F>=this.width)F=-1;
if(0<=m&&m<this.width)for(var D=
p;
D<M&&!(-1!=F&&(p=this.data[D][F],1<p&&p<=this.lastSlope&&this._checkTileDef(b,p,c,g,v,A,z,u,F,D)));
D++)if(p=this.data[D][m],1==p||p>this.lastSlope||1<p&&this._checkTileDef(b,p,c,g,v,A,z,u,m,D)){
if(1<p&&p<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=p;
c=b.pos.x=m*this.tilesize-s+x;
v=0;
break
}
}if(r){
s=0<r?u:0;
r=0>r?this.tilesize:0;
p=Math.max(Math.floor(b.pos.x/this.tilesize),0);
x=Math.min(Math.ceil((b.pos.x+z)/this.tilesize),this.width);
D=Math.floor((b.pos.y+s)/this.tilesize);

M=Math.floor((g+s)/this.tilesize);
if(0<l||D==M||0>M||M>=this.height)M=-1;
if(0<=D&&D<this.height)for(m=p;
m<x&&!(-1!=M&&(p=this.data[M][m],1<p&&p<=this.lastSlope&&this._checkTileDef(b,p,c,g,v,A,z,u,m,M)));
m++)if(p=this.data[D][m],1==p||p>this.lastSlope||1<p&&this._checkTileDef(b,p,c,g,v,A,z,u,m,D)){
if(1<p&&p<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=p;
b.pos.y=D*this.tilesize-s+r;
break
}
}
},_checkTileDef:function(b,c,g,m,r,z,u,v,A,l){
var p=this.tiledef[c];
if(!p)return!1;
c=(p[2]-
p[0])*this.tilesize;
var s=(p[3]-p[1])*this.tilesize,x=p[4];
u=g+r+(0>s?u:0)-(A+p[0])*this.tilesize;
v=m+z+(0<c?v:0)-(l+p[1])*this.tilesize;
if(0<c*v-s*u){
if(0>r*-s+z*c)return x;
A=Math.sqrt(c*c+s*s);
l=s/A;
A=-c/A;
var M=u*l+v*A,p=l*M,M=A*M;
if(p*p+M*M>=r*r+z*z)return x||0.5>c*(v-z)-s*(u-r);
b.pos.x=g+r-p;
b.pos.y=m+z-M;
b.collision.slope={
x:c,y:s,nx:l,ny:A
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
for(var m=0;
m<d;
m++)this.preRenderedChunks[g][m]=this.preRenderChunk(m,g,m==d-1?b-m*this.chunkSize:this.chunkSize,g==f-1?c-g*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,
c,d,f){
var g=d/this.tilesize/ig.system.scale+1,m=f/this.tilesize/ig.system.scale+1,r=b*this.chunkSize/ig.system.scale%this.tilesize,z=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var u=ig.$new("canvas");
u.width=d;
u.height=f;
d=ig.system.context;
ig.system.context=u.getContext("2d");
for(f=0;
f<g;
f++)for(var v=0;
v<m;
v++)if(f+b<this.width&&v+c<this.height){
var A=this.data[v+c][f+b];

A&&this.tiles.drawTile(f*this.tilesize-r,v*this.tilesize-z,A-1,this.tilesize)
}ig.system.context=d;
return u
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
this.repeat&&(b%=this.width*this.tilesize*ig.system.scale,c%=this.height*this.tilesize*ig.system.scale);
var d=Math.max(Math.floor(b/
this.chunkSize),0),f=Math.max(Math.floor(c/this.chunkSize),0),g=Math.ceil((b+ig.system.realWidth)/this.chunkSize),m=Math.ceil((c+ig.system.realHeight)/this.chunkSize),r=this.preRenderedChunks[0].length,z=this.preRenderedChunks.length;
this.repeat||(g=Math.min(g,r),m=Math.min(m,z));
for(var u=0;
f<m;
f++){
for(var v=0,A=d;
A<g;
A++){
var l=this.preRenderedChunks[f%z][A%r],p=-b+A*this.chunkSize-v,s=-c+f*this.chunkSize-u;
ig.system.context.drawImage(l,p,s);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle=
"#f0f",ig.system.context.strokeRect(p,s,this.chunkSize,this.chunkSize));
this.repeat&&l.width<this.chunkSize&&p+l.width<ig.system.realWidth&&(v=this.chunkSize-l.width,g++)
}this.repeat&&l.height<this.chunkSize&&s+l.height<ig.system.realHeight&&(u=this.chunkSize-l.height,m++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),f=(this.scroll.y/this.tilesize).toInt(),g=this.scroll.x%this.tilesize,m=this.scroll.y%this.tilesize,r=-g-this.tilesize,g=ig.system.width+this.tilesize-
g,z=ig.system.height+this.tilesize-m,u=-1,m=-m-this.tilesize;
m<z;
u++,m+=this.tilesize){
var v=u+f;
if(v>=this.height||0>v){
if(!this.repeat)continue;
v=0<v?v%this.height:(v+1)%this.height+this.height-1
}for(var A=-1,l=r;
l<g;
A++,l+=this.tilesize){
b=A+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=0<b?b%this.width:(b+1)%this.width+this.width-1
}if(b=this.data[v][b])(c=this.anims[b-1])?c.draw(l,m):this.tiles.drawTile(l,m,b-1,this.tilesize)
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

},g=Math.floor(d.pos.y/this.cellSize),m=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,r=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,z=Math.floor(d.pos.x/this.cellSize);
z<m;
z++)for(var u=g;
u<r;
u++)if(b[z])if(b[z][u]){
for(var v=b[z][u],A=0;
A<v.length;
A++)d.touches(v[A])&&!f[v[A].id]&&(f[v[A].id]=!0,ig.Entity.checkPair(d,v[A]));
v.push(d)
}else b[z][u]=[d];
else b[z]={

},b[z][u]=[d]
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
m=g.getContext("2d"),r=c.tiles.width*f,z=c.tiles.height*f,u=r/c.tilesize;
m.drawImage(c.tiles.data,0,0,r,z,0,0,u,z/c.tilesize);
m=ig.$new("canvas");
m.width=c.width*f;
m.height=c.height*f;
var v=m.getContext("2d");
ig.game.clearColor&&(v.fillStyle=ig.game.clearColor,v.fillRect(0,0,r,z));
for(z=r=0;
z<c.width;
z++)for(var A=0;
A<c.height;
A++)(r=c.data[A][z])&&v.drawImage(g,Math.floor((r-1)*f%u),Math.floor((r-1)*f/u)*f,f,f,z*f,A*f,f,f);
g=ig.$new("div");
g.className="ig_debug_map_container";
g.style.width=c.width*
f+"px";
g.style.height=c.height*f+"px";
u=ig.$new("div");
u.className="ig_debug_map_screen";
u.style.width=ig.system.width/c.tilesize*f-2+"px";
u.style.height=ig.system.height/c.tilesize*f-2+"px";
this.mapScreens[d]=u;
g.appendChild(m);
g.appendChild(u);
b.container.appendChild(g)
},afterRun:function(){
for(var b=ig.system.scale,c=0;
c<this.maps.length;
c++){
var d=this.maps[c],f=this.mapScreens[c];
if(d&&f){
var g=d.scroll.x/d.tilesize,m=d.scroll.y/d.tilesize;
d.repeat&&(g%=d.width,m%=d.height);
f.style.left=g*b+
"px";
f.style.top=m*b+"px"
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
var m=ig.$new("span");
m.className="ig_debug_legend";
m.appendChild(f);
m.appendChild(document.createTextNode(c+" ("));
m.appendChild(g);
m.appendChild(document.createTextNode("ms)"));
this.container.appendChild(m);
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
splash:new ig.Image("media/graphics/splash/super-cat-splash.jpg"),loadingBar:new ig.Image("media/graphics/splash/loading.png"),init:function(b,c){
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
this._drawStatus+=(this.status-this._drawStatus)/
5;
ig.system.context.fillStyle="#000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
this.splash.draw(0,0);
this.loadingBar.draw(36,240,0,0,416*this.status,40)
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

},m={

},r={

},z=0,u=!1,v=!1,A=!1;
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
A=b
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
z=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
v=!0;
u=new ig.Timer;
for(var d in c)this.initEnd(d,c,m);
for(d in m)this.initStart(d,m,b,g),this.initDelta(d,r,b,m)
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
if(!v)return!1;
if(this.delay){
if(u.delta()<this.delay)return;
this.delay=0;
u.reset()
}if(this.paused||this.complete)return!1;
var c=(u.delta()+z)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in r)this.propUpdate(property,b,g,r,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
A&&A.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in g)this.propSet(property,g,b);
z=0;
u.reset();
-1!=this.loopNum&&this.loopNum--
}else if(this.loop==ig.Tween.Loop.Reverse){
c={

};
d={

};
ig.merge(c,m);
ig.merge(d,g);
ig.merge(g,c);
ig.merge(m,d);
for(property in m)this.initDelta(property,r,b,m);
z=0;
u.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
z+=u.delta()
};
this.resume=function(){
this.paused=
!1;
u.reset()
};
this.stop=function(b){
b&&(this.loop=this.complete=this.paused=!1,z+=d,this.update());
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
resources:["media/audio/game/bgm-mobile.mp3","media/audio/game/bgm-mobile.ogg"],autoplay:"music",spritemap:{
music:{
start:0,end:17.67,loop:!0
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
ig.game.spawnEntity(EntityPointerSelector,50,50);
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
},scaleAnim:{
x:{
animOn:!1,initScale:1,currentScale:1,finalScale:1,step:0,timer:null
},y:{
animOn:!1,initScale:1,currentScale:1,finalScale:1,step:0,timer:null
}
},init:function(b,c,d){
this.parent(b,c,d);
this._offset.x=this.offset.x;
this._offset.y=this.offset.y;
this._size.x=this.size.x;
this._size.y=this.size.y;
this.setScale(this.scale.x,this.scale.y)
},
draw:function(){
var b=ig.system.context;
b.save();
b.translate(ig.system.getDrawPos(this.pos.x.round()-this.offset.x-ig.game.screen.x),ig.system.getDrawPos(this.pos.y.round()-this.offset.y-ig.game.screen.y));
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
this.pos.x+=(d-this.size.x)/2;
this.pos.y+=(f-this.size.y)/2
},setScaleAnim:function(b){
b&&(b.x&&(this.scaleAnim.x.animOn=b.x.animOn,this.scaleAnim.x.initScale=b.x.initScale,this.scaleAnim.x.currentScale=b.x.initScale,this.scaleAnim.x.finalScale=b.x.finalScale,this.scaleAnim.x.step=(this.scaleAnim.x.finalScale-this.scaleAnim.x.initScale)/
b.x.duration/60,this.scaleAnim.x.timer=new ig.Timer(b.x.duration)),b.y&&(this.scaleAnim.y.animOn=b.y.animOn,this.scaleAnim.y.initScale=b.y.initScale,this.scaleAnim.y.currentScale=b.y.initScale,this.scaleAnim.y.finalScale=b.y.finalScale,this.scaleAnim.y.step=(this.scaleAnim.y.finalScale-this.scaleAnim.y.initScale)/b.y.duration/60,this.scaleAnim.y.timer=new ig.Timer(b.y.duration)))
},update:function(){
if(this.scaleAnim.x.animOn||this.scaleAnim.y.animOn){
for(var b in this.scaleAnim){
var c=this.scaleAnim[b];

c.animOn?(c.currentScale+=c.step,c.timer&&0<c.timer.delta()&&(c.currentScale=c.finalScale,c.animOn=!1)):this.scaleAnim[b].currentScale="x"==b?this.scale.x:this.scale.y
}this.setScale(this.scaleAnim.x.currentScale,this.scaleAnim.y.currentScale)
}this.parent()
}
})
});
ig.baked=!0;

ig.module("plugins.entity-plus").requires("impact.entity").defines(function(){
ig.Entity.inject({
init:function(b,c,d){
this.parent(b,c,d);
this._pos={
x:this.pos.x,y:this.pos.y
}
},draw:function(){
var b=ig.system.context,c=ig.system.scale,d,f,g,m;
b.save();
this.parent();
ig.game.isDebug&&(b.strokeStyle="#ff0000",d=this.pos.x,f=this.pos.y,g=this.size.x,m=this.size.y,b.strokeRect(d*c,f*c,g*c,m*c));
b.restore()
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
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"branding/invisible.png",d))
},createClickableOutboundLayer:function(b,
c,d,f){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var m=window.innerHeight/mobileHeight,r=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*r);
$("#"+g.id).css("top",this.pos.y*m);
$("#"+g.id).css("width",this.size.x*r);
$("#"+g.id).css("height",this.size.y*m)
}else m=w/2-destW/2,r=h/2-destH/2,console.log(m,r),$("#"+g.id).css("left",m+this.pos.x*multiplier),$("#"+g.id).css("top",r+this.pos.y*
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
var m=window.innerHeight/mobileHeight,r=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*r);
$("#"+
g.id).css("top",this.pos.y*m);
$("#"+g.id).css("width",this.size.x*r);
$("#"+g.id).css("height",this.size.y*m)
}else m=w/2-destW/2,r=h/2-destH/2,console.log(m,r),$("#"+g.id).css("left",m+this.pos.x*multiplier),$("#"+g.id).css("top",r+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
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
ig.game.playSound("kittyopening")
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
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,f){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("width",this.size.x*multiplier);
$("#"+g.id).css("height",this.size.y*multiplier);
$("#"+g.id).css("position","absolute");
var m=w/2-destW/2,r=h/2-destH/2;

w==mobileWidth?($("#"+g.id).css("left",this.pos.x),$("#"+g.id).css("top",this.pos.y)):($("#"+g.id).css("left",m+this.pos.x*multiplier),$("#"+g.id).css("top",r+this.pos.y*multiplier));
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

ig.module("game.entities.button-generic").requires("impact.entity").defines(function(){
EntityButtonGeneric=ig.Entity.extend({
size:{
x:20,y:20
},_size:{

},text:"",img:null,callback:null,bgAlpha:0.4,zIndex:99,enabled:!0,type:ig.Entity.TYPE.B,init:function(b,c,d){
this.parent(b,c,d);
this.bgColor=d&&d.bgColor?d.bgColor:!1;
this.size.x=d&&d.w?d.w:this.size.x;
this.size.y=d&&d.h?d.h:this.size.y;
this._size.x=this.size.x;
this._size.y=this.size.y;
this.text=d&&d.text?d.text:"";
this.callback=d&&d.callback?d.callback:
null;
if(this.img=d&&d.img?d.img:null)this.text=null,this.img=new ig.AnimationSheet(this.img,this.size.x,this.size.y),this.anims.idle=new ig.Animation(this.img,0,[0],!0),this.currentAnim=this.anims.idle;
!ig.global.wm&&d&&d.isAnim&&(this.setScaleAnim({
y:{
animOn:!0,initScale:0,finalScale:1,duration:0.3
}
}),this.textTimer=new ig.Timer(0.3));
d&&d.isMoreGames&&(this.isMoreGames=!0,"undefined"==typeof wm&&(_SETTINGS.MoreGames.Enabled?(d&&d.div_layer_name?(console.log("settings found ... using that div layer name"),
b=d.div_layer_name):b="more-games",console.log("div_layer_name:",b),this.checkClickableLayer(b,_SETTINGS.MoreGames.Link,!0)):this.kill()))
},clicked:function(){
this.enabled&&this.callback&&("string"==typeof this.callback?eval(this.callback):this.callback.callback&&this.callback.callback(this));
ig.game.playSound("select")
},released:function(){

},update:function(){
this.textTimer&&0<this.textTimer.delta()&&(this.textTimer=null);
this.parent()
},draw:function(){
ig.global.wm&&"string"==typeof this.img&&(this.img=
new ig.AnimationSheet(this.img,this.size.x,this.size.y),this.anims.idle=new ig.Animation(this.img,0,[0],!0),this.currentAnim=this.anims.idle);
var b=ig.system.context,c=ig.system.scale,d=this.pos.x-ig.game.screen.x,f=this.pos.y-ig.game.screen.y,g=this.size.x-1,m=this.size.y-1;
b.save();
this.bgColor&&(b.fillStyle="rgba(0,0,0,"+this.bgAlpha+")",b.fillRect(d*c,f*c,g*c,m*c));
this.text&&!this.textTimer&&(b.fillStyle="#ffffff",b.font=this.size.y/2*c+"pt Futura",b.textAlign="center",b.textBaseline="middle",
b.fillText(this.text,(d+g/2)*c,(f+m/2)*c));
this.parent();
b.restore()
},enable:function(){
this.enabled=!0;
this.isMoreGames&&$("div._outlink").show()
},disable:function(){
this.enabled=!1;
this.isMoreGames&&$("div._outlink").hide()
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==b)return console.log("clickable layer already exists ..."),!0;
console.log("doesnt exist yet ...");
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?
(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,f){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).addClass("_outlink");
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var m=window.innerHeight/mobileHeight,r=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*r);
$("#"+g.id).css("top",this.pos.y*
m);
$("#"+g.id).css("width",this.size.x*r);
$("#"+g.id).css("height",this.size.y*m)
}else m=document.getElementById("game").offsetLeft,r=document.getElementById("game").offsetTop,$("#"+g.id).css("left",m+this.pos.x*multiplier),$("#"+g.id).css("top",r+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
f?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+g.id).html("<a href='"+
c+"'><img style='width:100%;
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

ig.module("game.entities.button-mute").requires("game.entities.button-generic").defines(function(){
EntityButtonMute=EntityButtonGeneric.extend({
size:{
x:40,y:40
},noAnim:!0,mute:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/button/mutes.png",40,40),init:function(b,c){
this.parent(b,c,{
noAnim:!0
});
this.anims.mutex=new ig.Animation(this.animSheet,0,[0],!0);
this.anims.muted=new ig.Animation(this.animSheet,0,[1],!0);
this.currentAnim=ig.game.isMuted?this.anims.muted:this.anims.mutex;
this.mute=
ig.game.isMuted
},update:function(){
ig.game.isMuted!=this.mute&&this.mute&&ig.game.mute();
this.parent()
},clicked:function(){
this.currentAnim=(this.mute=!this.mute)?this.anims.muted:this.anims.mutex;
this.mute?ig.game.mute():ig.game.unmute()
}
})
});
ig.baked=!0;

ig.module("game.entities.title").requires("impact.entity").defines(function(){
EntityTitle=ig.Entity.extend({
size:{
x:360,y:186
},zIndex:99,titleTextImg:new ig.AnimationSheet("media/graphics/sprites/title.png",360,186),init:function(b,c,d){
this.parent(b,c,d);
this.anims.idle=new ig.Animation(this.titleTextImg,0,[0],!0);
this.currentAnim=this.anims.idle;
ig.global.wm||this.setScaleAnim({
x:{
animOn:!0,initScale:0,finalScale:1,duration:0.4
},y:{
animOn:!0,initScale:0,finalScale:1,duration:0.4
}
})
}
})
});

ig.baked=!0;

ig.module("game.entities.game-menu").requires("impact.entity","game.entities.title","game.entities.button-generic").defines(function(){
EntityGameMenu=ig.Entity.extend({
isShown:!1,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.title=ig.game.spawnEntity(EntityTitle,56,-544),this.buttonStart=ig.game.spawnEntity(EntityButtonGeneric,111,406,{
w:258,h:58,img:"media/graphics/sprites/button/start.png",callback:"ig.game.getEntitiesByType(EntityGameEngine)[0].startShop()"
}),this.buttonMoregames=ig.game.spawnEntity(EntityButtonGeneric,
111,476,{
w:258,h:58,img:"media/graphics/sprites/button/moregames.png",isMoreGames:!0
}),this.buttonStart.pos.y+=640,this.buttonMoregames.pos.y+=640)
},show:function(){
this.title.tween({
pos:{
y:96
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start();
this.buttonStart.tween({
pos:{
y:406
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start();
this.buttonMoregames.tween({
pos:{
y:476
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start();
this.buttonStart.enable();
this.buttonMoregames.enable();
this.isShown=
!0
},hide:function(){
this.title.tween({
pos:{
y:-544
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start();
this.buttonStart.tween({
pos:{
y:1046
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start();
this.buttonMoregames.tween({
pos:{
y:1116
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start();
this.buttonStart.disable();
this.buttonMoregames.disable();
this.isShown=!1
}
})
});
ig.baked=!0;

ig.module("game.entities.pop-fullscreen-dimmer").requires("impact.entity").defines(function(){
EntityPopFullscreenDimmer=ig.Entity.extend({
enabled:!0,zIndex:99,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.pos={
x:0,y:0
},this.size={
x:ig.system.width,y:ig.system.height
})
},draw:function(){
var b=ig.system.context,c=ig.system.scale;
b.save();
this.enabled&&(b.fillStyle="rgba(0,0,0,0.5)",b.fillRect(0,0,ig.system.width*c,ig.system.height*c));
this.parent();
b.restore()
},clicked:function(){
this.enabled&&
this.callback&&this.callback.callback(this)
}
})
});
ig.baked=!0;

ig.module("game.entities.game-paused").requires("impact.entity","game.entities.title","game.entities.button-mute","game.entities.button-generic","game.entities.pop-fullscreen-dimmer").defines(function(){
EntityGamePaused=ig.Entity.extend({
isShown:!1,engine:null,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.dimScreen=ig.game.spawnEntity(EntityPopFullscreenDimmer,0,0,{
zIndex:97
}),this.dimScreen.enabled=!1,this.pausedText=ig.game.spawnEntity(EntityTextGeneric,240,-460,{
text:"PAUSED",fontStyle:"Visitor TT1 BRK",
fontSize:48,borderColor:"#dab17b",textAlign:"center",textBaseline:"top",zIndex:99
}),this.buttonMute=ig.game.spawnEntity(EntityButtonMute,12,12,{
zIndex:98
}),this.buttonPause=ig.game.spawnEntity(EntityButtonGeneric,12,-40,{
w:40,h:40,img:"media/graphics/sprites/button/pause.png",noAnim:!0,callback:"ig.game.getEntitiesByType(EntityGamePaused)[0].pauseGame()"
}),this.buttonResume=ig.game.spawnEntity(EntityButtonGeneric,111,272,{
w:258,h:58,img:"media/graphics/sprites/button/resume.png",callback:"ig.game.getEntitiesByType(EntityGamePaused)[0].resumeGame()"
}),
this.buttonQuit=ig.game.spawnEntity(EntityButtonGeneric,111,350,{
w:258,h:58,img:"media/graphics/sprites/button/quit.png",callback:"ig.game.getEntitiesByType(EntityGamePaused)[0].quitGame()"
}),this.buttonResume.pos.y+=640,this.buttonQuit.pos.y+=640)
},show:function(){
this.buttonResume.tween({
pos:{
y:272
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start();
this.buttonQuit.tween({
pos:{
y:350
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start();
this.buttonResume.enable();
this.buttonQuit.enable();

this.pausedText.tween({
pos:{
y:180
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start();
this.isShown=this.dimScreen.enabled=!0
},hide:function(){
this.buttonResume.tween({
pos:{
y:912
}
},0.2,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start();
this.buttonQuit.tween({
pos:{
y:990
}
},0.2,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start();
this.buttonResume.enable();
this.buttonQuit.enable();
this.pausedText.tween({
pos:{
y:-460
}
},0.2,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start();
this.isShown=this.dimScreen.enabled=
!1
},showPauseButton:function(){
this.buttonPause.enable();
this.buttonPause.tween({
pos:{
y:12
}
},0.2,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start();
this.buttonMute.tween({
pos:{
y:-40
}
},0.2,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start()
},hidePauseButton:function(){
this.buttonPause.disable();
this.buttonPause.tween({
pos:{
y:-40
}
},0.2,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start();
this.buttonMute.tween({
pos:{
y:12
}
},0.2,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start()
},callback:function(b){
b.isSelected?
(this.itemSelected.splice(this.itemSelected.indexOf(b.itemId),1),b.isSelected=!1):this.engine.money>=this.sum+b.price&&3>this.itemSelected.length&&(this.itemSelected.push(b.itemId),b.isSelected=!0);
this.descText.text=b.getDesc();
for(b=this.sum=0;
3>b;
b++)this.eItemsD[b].setItem(this.itemSelected[b]),this.sum+=0<this.eItemsD[b].price?this.eItemsD[b].price:0;
this.sumText.text=pad(this.sum,3)
},pauseGame:function(){
this.show();
this.hidePauseButton();
ig.game.isPaused=!0;
this.engine.stopGame()
},resumeGame:function(){
this.hide();

this.showPauseButton();
ig.game.isPaused=!1;
this.engine.resumeGame()
},quitGame:function(){
this.resumeGame();
this.engine.state=this.engine.STATE.MENU
}
})
});
ig.baked=!0;

ig.module("game.entities.text-generic").requires("impact.entity").defines(function(){
EntityTextGeneric=ig.Entity.extend({
isIgFont:!1,igFontAlign:ig.Font.ALIGN.LEFT,size:{
x:40,y:40
},fontStyle:null,_text:"",text:"",textAlign:"",textBaseline:"",init:function(b,c,d){
this.parent(b,c,d);
this.fontStyle=d.fontStyle?d.fontStyle:"sans-serif";
this.fontSize=d.fontSize?d.fontSize:20;
this.fontColor=d.fontColor?d.fontColor:"#ffffff";
this.borderColor=d.borderColor?d.borderColor:null;
this.text=d.text?d.text:"text";

this.textAlign=d.textAlign?d.textAlign:"left";
this.textBaseline=d.textBaseline?d.textBaseline:"top";
if(this.isIgFont)switch(this.font=new ig.Font("media/font/"+this.fontStyle+this.fontSize+"-"+this.fontColor.substring(1)+".png"),this.textAlign){
case "left":this.igFontAlign=ig.Font.ALIGN.LEFT;
break;
case "center":this.igFontAlign=ig.Font.ALIGN.CENTER;
break;
case "right":this.igFontAlign=ig.Font.ALIGN.RIGHT
}this.updateTempCanvas()
},ready:function(){

},update:function(){
this._text!=this.text&&(this._text=
this.text,this.updateTempCanvas());
this.parent()
},updateTempCanvas:function(){
var b=ig.system.scale,c=0;
this.text instanceof Array||(this.text=[this.text]);
this.tempCanvas=document.createElement("canvas");
this.tempCanvas.width=this.getWidth()*b+8;
this.tempCanvas.height=this.fontSize*this.text.length*b+8;
this.tempCtx=this.tempCanvas.getContext("2d");
this.tempCtx.fillStyle=this.fontColor;
this.tempCtx.font=this.fontSize*b+"pt "+this.fontStyle;
this.tempCtx.strokeStyle=this.borderColor;
this.tempCtx.textAlign=
"left";
this.tempCtx.textBaseline="top";
for(var d=0;
d<this.text.length;
d++)this.tempCtx.fillText(this.text[d],0,c),this.borderColor&&(this.tempCtx.lineWidth=1,this.tempCtx.strokeText(this.text[d],0,c)),c+=this.fontSize*b
},draw:function(){
var b=ig.system.context,c=ig.system.scale,d=this.pos.x-ig.game.screen.x,f=this.pos.y-ig.game.screen.y;
b.save();
if(this.text)if(this.text instanceof Array||(this.text=[this.text]),this.isIgFont)for(var g=0;
g<this.text.length;
g++)this.font.draw(this.text[g],d*c,f*c,
this.igFontAlign),f+=this.fontSize*c;
else{
b.fillStyle=this.fontColor;
b.font=this.fontSize*c+"pt "+this.fontStyle;
b.textAlign=this.textAlign;
b.textBaseline=this.textBaseline;
for(g=0;
g<this.text.length;
g++)b.fillText(this.text[g],d*c,f*c),this.borderColor&&(b.strokeStyle=this.borderColor,b.strokeText(this.text[g],d*c,f*c)),f+=this.fontSize*c
}this.parent();
b.restore()
},getWidth:function(){
var b=ig.system.context;
b.font=this.fontSize*ig.system.scale+"pt "+this.fontStyle;
return b.measureText(this.text).width
}
})
});

ig.baked=!0;
ig.module("game.entities.game-result-crown").requires("impact.entity").defines(function(){
EntityGameResultCrown=ig.Entity.extend({
size:{
x:60,y:45
},zIndex:99,animSheet:new ig.AnimationSheet("media/graphics/sprites/crown.png",60,45),init:function(b,c,d){
this.parent(b,c,d);
this.anims.idle=new ig.Animation(this.animSheet,0,[0],!0);
this.currentAnim=this.anims.idle
}
})
});
ig.baked=!0;

ig.module("game.entities.game-result").requires("impact.entity","game.entities.text-generic","game.entities.button-generic","game.entities.game-result-crown").defines(function(){
EntityGameResult=ig.Entity.extend({
isShown:!1,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.textResult=ig.game.spawnEntity(EntityTextGeneric,240,-448,{
text:"RESULT",fontStyle:"Visitor TT1 BRK",fontSize:64,textAlign:"center",textBaseline:"top",zIndex:99
}),b=this.textResult.getWidth(),this.textScore=ig.game.spawnEntity(EntityTextGeneric,
240-b/2,-374,{
text:"SCORE",fontStyle:"Visitor TT1 BRK",fontSize:24,textAlign:"left",textBaseline:"top",borderColor:"#dab17b",zIndex:99
}),this.textScoreN=ig.game.spawnEntity(EntityTextGeneric,240+b/2,-374,{
text:"0000",fontStyle:"Visitor TT1 BRK",fontSize:24,textAlign:"right",textBaseline:"top",borderColor:"#dab17b",zIndex:99
}),this.textRecord=ig.game.spawnEntity(EntityTextGeneric,240-b/2,-328,{
text:"RECORD",fontStyle:"Visitor TT1 BRK",fontSize:24,textAlign:"left",textBaseline:"top",borderColor:"#dab17b",
zIndex:99
}),this.textRecordN=ig.game.spawnEntity(EntityTextGeneric,240+b/2,-328,{
text:"0000",fontStyle:"Visitor TT1 BRK",fontSize:24,textAlign:"right",textBaseline:"top",borderColor:"#dab17b",zIndex:99
}),this.buttonRetry=ig.game.spawnEntity(EntityButtonGeneric,111,1012,{
w:258,h:58,img:"media/graphics/sprites/button/retry.png",callback:"ig.game.getEntitiesByType(EntityGameEngine)[0].startMenu()"
}),this.crownScore=ig.game.spawnEntity(EntityGameResultCrown,240+b/2,-396))
},show:function(){
this.score=
ig.game.storage.get("lastScore");
this.record=ig.game.storage.get("highScore");
console.log(this.score);
console.log(this.record);
var b=""+this.score,c="0000",b=c.substring(0,c.length-b.length)+b,d=""+this.record,c="0000",d=c.substring(0,c.length-d.length)+d;
console.log(b);
console.log(d);
this.textScoreN.text=b;
this.textRecordN.text=d;
b==d&&0!=b&&this.crownScore.tween({
pos:{
y:244
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start();
this.textResult.tween({
pos:{
y:192
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start();

this.textScore.tween({
pos:{
y:266
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start();
this.textScoreN.tween({
pos:{
y:266
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start();
this.textRecord.tween({
pos:{
y:312
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start();
this.textRecordN.tween({
pos:{
y:312
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start();
this.buttonRetry.tween({
pos:{
y:372
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start();
this.buttonRetry.enable();
this.isShown=!0
},hide:function(){
this.textResult.tween({
pos:{
y:-448
}
},
0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start();
this.textScore.tween({
pos:{
y:-374
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start();
this.textScoreN.tween({
pos:{
y:-374
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start();
this.textRecord.tween({
pos:{
y:-328
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start();
this.textRecordN.tween({
pos:{
y:-328
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start();
this.buttonRetry.tween({
pos:{
y:1012
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start();

this.buttonRetry.disable();
this.isShown=!1;
this.crownScore.tween({
pos:{
y:-396
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.game-player").requires("impact.entity").defines(function(){
EntityGamePlayer=ig.Entity.extend({
size:{
x:50,y:50
},offset:{
x:49,y:19.5
},zIndex:41,maxVel:{
x:480,y:640
},gravityAccel:1500,jumpAccel:480,isAlive:!0,isPlaying:!1,isMinimized:!1,isShielded:!1,shieldPos:0,shieldedAgainst:null,score:0,animSheet:new ig.AnimationSheet("media/graphics/sprites/character/cat.png",98,78),animSheetDie:new ig.AnimationSheet("media/graphics/sprites/character/cat-fall.png",100,100),shieldImage:new ig.Image("media/graphics/sprites/character/shield.png"),
checkAgainst:ig.Entity.TYPE.B,init:function(b,c,d){
this.parent(b,c,d);
this.anims.idle=new ig.Animation(this.animSheet,0.1,[0,1,2,3]);
this.anims.ff=new ig.Animation(this.animSheet,0,[2],!0);
this.anims.die=new ig.Animation(this.animSheetDie,0.1,[0,1,2,3]);
this.resetParams()
},resetParams:function(){
this.isAlive=!0;
this.isMinimized=this.isShielded=this.isPlaying=!1;
this.score=0;
this.vel.x=0;
this.vel.y=0;
this.currentAnim=this.anims.idle;
this.currentAnim.angle=0;
ig.global.wm||this.setScale(1,1)
},action:function(){
this.isPlaying&&
!this.ffOn&&(this.vel.y=-this.jumpAccel,this.jumped=!0,this._jumpbase=this.pos.y,ig.game.playSound("jump"))
},gravity:function(){
this.vel.y+=this.gravityAccel*ig.system.tick
},check:function(b){
this.isPlaying&&this.isAlive&&(b instanceof EntityGamePillar&&(this.isShielded?(ig.game.playSound("energy-down"),this.isShielded=!1,this.shieldedAgainst=b):this.shieldedAgainst!=b&&this.die(b)),b instanceof EntityGameScoreArea&&(this.score+=1,b.kill(),ig.game.playSound("score")))
},minimize:function(){
this.isMinimized=
!0;
this.setScale(0.66,0.66)
},shield:function(){
this.isShielded=!0
},startff:function(){
this.ffOn=!0;
this.currentAnim=this.anims.ff
},stopff:function(){
this.ffOn=!1;
this.currentAnim=this.anims.idle
},die:function(b){
this.isAlive=!1;
this.currentAnim=this.anims.die;
this.currentAnim.rewind();
b=b?this.angleTo(b)-1*Math.PI/2:1*Math.PI/2;
b=(b+(this.vel.y/640-1)*Math.PI/2)/2;
this.currentAnim.angle=b;
this.pos.x+=14;
this.vel.y=0;
this.vel.x=-200;
ig.game.playSound("meow")
},update:function(){
ig.game.isPaused||(this.isShielded&&
(this.shieldPos=this.shieldPosDirectionUp?this.shieldPos+0.2:this.shieldPos-0.2,Math.abs(this.shieldPos)>this.offset.y/2&&(this.shieldPosDirectionUp=!this.shieldPosDirectionUp)),this.isPlaying?this.isAlive&&(this.currentAnim.angle=this.vel.y/640/2*Math.PI/2,640<this.pos.y&&this.die(),0>this.pos.y&&(this.pos.y=0)):this.currentAnim==this.anims.die&&(this.currentAnim.angle-=0.2),this.jumped&&0<this.vel.y&&(this._jumpmax=this.pos.y,this.jumped=!1,console.log("jump span: "+(this._jumpmax-this._jumpbase))),
this.parent())
},draw:function(){
this.parent();
this.isShielded&&this.shieldImage.draw(this.pos.x+this.offset.x+4,this.pos.y-this.offset.y+this.shieldPos);
if(this.ffOn){
var b=ig.system.context,c=this.pos.x+this.offset.x-ig.game.screen.x,d=this.pos.y-this.offset.y-ig.game.screen.y;
b.save();
b.fillStyle="#fff";
for(var f=0;
3>f;
f++)b.fillRect(c-10*Math.random(),d+(this.size.y+this.offset.y)*Math.random(),-this.size.x*(1+1*Math.random()),1+2*Math.random());
b.restore()
}
}
})
});
ig.baked=!0;

ig.module("game.entities.game-pillar").requires("impact.entity").defines(function(){
EntityGamePillar=ig.Entity.extend({
size:{
x:84,y:424
},zIndex:8,maxVel:{
x:480,y:0
},isAlive:!0,type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/enemy/pillar.png",84,424),init:function(b,c,d){
this.parent(b,c,d);
console.log(this.pos);
this.anims.idle=new ig.Animation(this.animSheet,0,[0],!0);
this.currentAnim=this.anims.idle;
this.vel.x=-200
},update:function(){
ig.game.isPaused||(0>this.pos.x+this.size.x&&
this.kill(),this.parent())
}
})
});
ig.baked=!0;
ig.module("game.entities.game-shop-bg-top").requires("impact.entity").defines(function(){
EntityGameShopBgTop=ig.Entity.extend({
size:{
x:290,y:116
},zIndex:80,animSheet:new ig.AnimationSheet("media/graphics/sprites/shop/bg-top.png",290,116),init:function(b,c,d){
this.parent(b,c,d);
this.anims.idle=new ig.Animation(this.animSheet,0,[0],!0);
this.currentAnim=this.anims.idle
}
})
});
ig.baked=!0;

ig.module("game.entities.game-shop-bg-middle").requires("impact.entity").defines(function(){
EntityGameShopBgMiddle=ig.Entity.extend({
size:{
x:290,y:242
},zIndex:80,animSheet:new ig.AnimationSheet("media/graphics/sprites/shop/bg-middle.png",290,242),init:function(b,c,d){
this.parent(b,c,d);
this.anims.idle=new ig.Animation(this.animSheet,0,[0],!0);
this.currentAnim=this.anims.idle
}
})
});
ig.baked=!0;

ig.module("game.entities.game-shop-bg-bottom").requires("impact.entity").defines(function(){
EntityGameShopBgBottom=ig.Entity.extend({
size:{
x:290,y:102
},zIndex:80,animSheet:new ig.AnimationSheet("media/graphics/sprites/shop/bg-bottom.png",290,102),init:function(b,c,d){
this.parent(b,c,d);
this.anims.idle=new ig.Animation(this.animSheet,0,[0],!0);
this.currentAnim=this.anims.idle
}
})
});
ig.baked=!0;

ig.module("game.entities.game-shop-item").requires("impact.entity").defines(function(){
EntityGameShopItem=ig.Entity.extend({
size:{
x:62,y:62
},zIndex:99,itemId:-1,price:0,isSelected:!1,type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/shop/powerup.png",62,62),init:function(b,c,d){
this.parent(b,c,d);
this.from=d&&d.from?d.from:null;
this.itemId=d&&null!==d.itemId?d.itemId:null;
this.isClickable=d?d.isClickable:!1;
this.setItem(this.itemId)
},setItem:function(b){
null===b?this.currentAnim=
null:(this.currentAnim=new ig.Animation(this.animSheet,0,[b],!0),this.itemId=b);
switch(this.itemId){
case 0:this.price=50;
break;
case 1:this.price=10;
break;
case 2:this.price=10;
break;
case 3:this.price=5;
break;
case 4:this.price=15;
break;
case 5:this.price=50;
break;
default:this.price=0
}
},clicked:function(){
this.isClickable&&this.from&&(this.from.callback(this),ig.game.playSound("select"))
},draw:function(){
var b=ig.system.context,c=ig.system.scale,d=this.pos.x-ig.game.screen.x,f=this.pos.y-ig.game.screen.y,
g=this.size.x,m=this.size.y;
b.save();
this.parent();
this.isSelected&&(b.strokeStyle="#fff",b.lineWidth=5,b.strokeRect(d*c,f*c,g*c,m*c),b.lineWidth=1);
this.isClickable&&(b.fillStyle="#a5702c",b.font=16*ig.system.scale+"pt Visitor TT1 BRK",b.textAlign="left",b.textBaseline="top",b.fillText(pad(this.price,2),d+32,f+70));
b.restore()
},getDesc:function(){
var b=[];
switch(this.itemId){
case 0:b=["Shrink super kitty ","down for easier ","passage through ","the gaps."];
break;
case 1:b=["Starts with a shield ",
"which pops with ","the first collision."];
break;
case 2:b=["Start the game from ","the fifth asteroid ","belt."];
break;
case 3:b=["Get two balls of ","yarn instead of one ","for each asteroid ","belt cleared."];
break;
case 4:b=["Slows down time to ","allow more reaction ","time."];
break;
case 5:b=["Bigger gaps in the ","asteroid belts."]
}return b
}
})
});
ig.baked=!0;

ig.module("game.entities.game-shop").requires("impact.entity","game.entities.title","game.entities.button-generic","game.entities.game-shop-bg-top","game.entities.game-shop-bg-middle","game.entities.game-shop-bg-bottom","game.entities.game-shop-item").defines(function(){
EntityGameShop=ig.Entity.extend({
isShown:!1,eItems:[],eItemsD:[],itemSelected:[],sum:0,engine:null,init:function(b,c,d){
this.parent(b,c,d);
if(!ig.global.wm){
this.bgTop=ig.game.spawnEntity(EntityGameShopBgTop,96,-598);
this.bgMiddle=
ig.game.spawnEntity(EntityGameShopBgMiddle,96,-472);
this.bgBottom=ig.game.spawnEntity(EntityGameShopBgBottom,96,1065);
this.buttonStart=ig.game.spawnEntity(EntityButtonGeneric,111,540,{
w:258,h:58,img:"media/graphics/sprites/button/start.png",callback:"ig.game.getEntitiesByType(EntityGameShop)[0].startGame()"
});
this.buttonStart.pos.y+=640;
this.buttonAddYarn=ig.game.spawnEntity(EntityButtonGeneric,333,11,{
w:20,h:20,img:"media/graphics/sprites/button/addyarn.png",callback:"ig.game.getEntitiesByType(EntityGameShop)[0].startPurchase()"
});

this.buttonAddYarn.pos.y+=-31;
this.sumText=ig.game.spawnEntity(EntityTextGeneric,236,-506,{
text:"000",fontStyle:"Visitor TT1 BRK",fontSize:16,fontColor:"#a5702c",textAlign:"left",textBaseline:"top",zIndex:99
});
this.descText=ig.game.spawnEntity(EntityTextGeneric,110,1077,{
text:" ",fontStyle:"Visitor TT1 BRK",fontSize:18,textAlign:"left",textBaseline:"top",zIndex:99
});
b=124;
c=-580;
for(d=0;
3>d;
d++)this.eItemsD[d]=ig.game.spawnEntity(EntityGameShopItem,b,c,{
isClickable:!1
}),b+=86;
b=124;
c=-450;
for(d=0;
6>
d;
d++)this.eItems[d]=ig.game.spawnEntity(EntityGameShopItem,b,c,{
from:this,itemId:d,isClickable:!0
}),0==(d+1)%3&&(b=38,c+=106),b+=86
}
},show:function(){
this.bgTop.tween({
pos:{
y:42
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start();
this.bgMiddle.tween({
pos:{
y:168
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start();
this.bgBottom.tween({
pos:{
y:425
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start();
this.buttonStart.tween({
pos:{
y:540
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start();

this.buttonStart.enable();
this.buttonAddYarn.tween({
pos:{
y:11
}
},0.1,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start();
this.buttonAddYarn.enable();
this.sumText.tween({
pos:{
y:134
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start();
this.descText.tween({
pos:{
y:437
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start();
for(var b=60,c=0;
3>c;
c++)this.eItemsD[c].tween({
pos:{
y:b
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start();
b=190;
for(c=0;
6>c;
c++)this.eItems[c].tween({
pos:{
y:b
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start(),
0==(c+1)%3&&(b+=106);
this.isShown=!0
},hide:function(){
this.bgTop.tween({
pos:{
y:-598
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start();
this.bgMiddle.tween({
pos:{
y:-472
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start();
this.bgBottom.tween({
pos:{
y:1065
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start();
this.buttonStart.tween({
pos:{
y:1180
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start();
this.buttonStart.disable();
this.buttonAddYarn.tween({
pos:{
y:-20
}
},0.1,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start();

this.buttonAddYarn.disable();
this.sumText.tween({
pos:{
y:-506
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start();
this.descText.tween({
pos:{
y:1077
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start();
for(var b=-580,c=0;
3>c;
c++)this.eItemsD[c].tween({
pos:{
y:b
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start();
b=-450;
for(c=0;
6>c;
c++)this.eItems[c].tween({
pos:{
y:b
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn
}).start(),0==(c+1)%3&&(b+=106);
this.isShown=!1;
this.itemSelected=[];
this.descText.text=
" ";
for(c=0;
3>c;
c++)this.eItemsD[c].setItem(null);
for(c=0;
6>c;
c++)this.eItems[c].isSelected=!1;
this.sum=0;
this.sumText.text="000"
},callback:function(b){
if(this.engine.state==this.engine.STATE.SHOP){
b.isSelected?(this.itemSelected.splice(this.itemSelected.indexOf(b.itemId),1),b.isSelected=!1):this.engine.money>=this.sum+b.price&&3>this.itemSelected.length&&(this.itemSelected.push(b.itemId),b.isSelected=!0);
this.descText.text=b.getDesc();
for(b=this.sum=0;
3>b;
b++)this.eItemsD[b].setItem(this.itemSelected[b]),
this.sum+=0<this.eItemsD[b].price?this.eItemsD[b].price:0;
this.sumText.text=pad(this.sum,3)
}
},startGame:function(){
this.engine.money>=this.sum?(this.engine.setMoney(this.engine.money-this.sum),this.engine.startGame(this.itemSelected)):console.log("not enough money alert")
},startPurchase:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.game-purchase").requires("impact.entity","game.entities.title","game.entities.button-generic","game.entities.pop-fullscreen-dimmer","game.entities.game-shop-bg-top","game.entities.game-shop-bg-middle","game.entities.game-shop-bg-bottom","game.entities.game-shop-item").defines(function(){
EntityGamePurchase=ig.Entity.extend({
isShown:!1,engine:null,zIndex:202,bg:new ig.Image("media/graphics/sprites/shop/bg-purchase.png"),init:function(b,c,d){
this.parent(b,c,d);
if(!ig.global.wm){
this.size=
{
x:390,y:468
};
this.pos={
x:-432,y:90
};
this.popDim=ig.game.spawnEntity(EntityPopFullscreenDimmer,0,0);
this.popDim.zIndex=201;
this.popDim.type=null;
this.popDim.enabled=!1;
this.popDim.callback=this;
this.buttons=[];
this.buttonTexts=[];
this.buttonPrices=[];
for(b=0;
5>b;
b++){
this.buttons[b]=ig.game.spawnEntity(EntityButtonGeneric,-408,222+64*b,{
w:338,h:58,img:"media/graphics/sprites/button/purchase.png",callback:"ig.game.getEntitiesByType(EntityGamePurchase)[0].purchase("+b+")"
});
this.buttons[b].disable();

this.buttons[b].zIndex=203;
d=c=0;
switch(b){
case 0:c=" 10";
d=0.99;
break;
case 1:c=" 20";
d=1.89;
break;
case 2:c=" 50";
d=4.49;
break;
case 3:c="100";
d=8.99;
break;
case 4:c="200",d=16.99
}this.buttonTexts[b]=ig.game.spawnEntity(EntityTextGeneric,-260,238+64*b,{
text:c,fontStyle:"Visitor TT1 BRK",fontSize:24,fontColor:"#a5702c",textAlign:"right",textBaseline:"top",zIndex:204
});
this.buttonPrices[b]=ig.game.spawnEntity(EntityTextGeneric,-90,238+64*b,{
text:"$"+d,fontStyle:"Visitor TT1 BRK",fontSize:24,fontColor:"#a5702c",
textAlign:"right",textBaseline:"top",zIndex:204
})
}
}
},show:function(){
this.popDim.enabled=!0;
this.type=this.popDim.type=ig.Entity.TYPE.B;
for(var b=0;
b<this.buttons.length;
b++)this.buttons[b].enable(),this.buttons[b].pos.x=-408,this.buttonTexts[b].pos.x=-260,this.buttonPrices[b].pos.x=-90,this.buttons[b].tween({
pos:{
x:72
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start(),this.buttonTexts[b].tween({
pos:{
x:220
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start(),this.buttonPrices[b].tween({
pos:{
x:390
}
},
0.5,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start();
this.pos.x=-432;
this.tween({
pos:{
x:48
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start();
this.isShown=!0
},hide:function(){
this.popDim.enabled=!1;
this.type=this.popDim.type=null;
for(var b=0;
b<this.buttons.length;
b++)this.buttons[b].disable(),this.buttons[b].tween({
pos:{
x:552
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start(),this.buttonTexts[b].tween({
pos:{
x:700
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start(),this.buttonPrices[b].tween({
pos:{
x:870
}
},
0.5,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start();
this.tween({
pos:{
x:528
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start();
this.isShown=!1
},draw:function(){
var b=ig.system.context;
b.save();
this.bg.draw(this.pos.x-ig.game.screen.x,this.pos.y-ig.game.screen.y);
this.parent();
b.restore()
},callback:function(b){
b==this.popDim&&this.hide()
},purchase:function(b){
console.log("purchasing "+b)
}
})
});
ig.baked=!0;

ig.module("game.entities.game-score-area").requires("impact.entity").defines(function(){
EntityGameScoreArea=ig.Entity.extend({
size:{
x:84,y:130
},zIndex:0,maxVel:{
x:480,y:0
},isAlive:!0,type:ig.Entity.TYPE.B,init:function(b,c,d){
this.parent(b,c,d);
this.vel.x=-200;
this.size.y*=ig.game.gapMultiplier
},update:function(){
0>this.pos.x+this.size.x&&this.kill();
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.game-money-icon").requires("impact.entity").defines(function(){
EntityGameMoneyIcon=ig.Entity.extend({
size:{
x:32,y:24
},zIndex:99,animSheet:new ig.AnimationSheet("media/graphics/sprites/yarn.png",32,24),init:function(b,c,d){
this.parent(b,c,d);
this.anims.idle=new ig.Animation(this.animSheet,0,[0],!0);
this.currentAnim=this.anims.idle
}
})
});
ig.baked=!0;

ig.module("game.entities.game-tap-icon").requires("impact.entity").defines(function(){
EntityGameTapIcon=ig.Entity.extend({
size:{
x:32,y:24
},zIndex:99,animSheet:new ig.AnimationSheet("media/graphics/sprites/tap.png",66,88),init:function(b,c,d){
this.parent(b,c,d);
this.anims.idle=new ig.Animation(this.animSheet,0,[0],!0);
this.currentAnim=this.anims.idle
}
})
});
ig.baked=!0;

ig.module("game.entities.game-screen-click-handler").requires("impact.entity").defines(function(){
EntityGameScreenClickHandler=ig.Entity.extend({
type:ig.Entity.TYPE.B,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.size={
x:480,y:640
},this.pos={
x:0,y:0
},this.zIndex=98)
},clicked:function(){
this.from.callback(this)
}
})
});
ig.baked=!0;

ig.module("game.entities.game-engine").requires("impact.entity","game.entities.game-menu","game.entities.game-paused","game.entities.game-result","game.entities.game-player","game.entities.game-pillar","game.entities.game-shop","game.entities.game-purchase","game.entities.game-score-area","game.entities.game-money-icon","game.entities.game-tap-icon","game.entities.game-screen-click-handler").defines(function(){
EntityGameEngine=ig.Entity.extend({
STATE:{
MENU:0,READY:1,PLAYING:2,PAUSED:3,RESULT:4,SHOP:5,
PURCHASE:6
},pillarSpawnTimer:null,pillarSpawnTime:1.8,pillarSpawnCount:0,pillarGap:140,powerupEnabled:[],init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
ig.global.wm||(this.state=this.STATE.MENU,ig.game.storage.initUnset("highScore",0),ig.game.storage.initUnset("money",0),this.money=ig.game.storage.get("money"),this.player=ig.game.getEntitiesByType(EntityGamePlayer)[0],this.eMenu=ig.game.getEntitiesByType(EntityGameMenu)[0],this.eShop=ig.game.getEntitiesByType(EntityGameShop)[0],this.eShop.engine=
this,this.ePurchase=ig.game.getEntitiesByType(EntityGamePurchase)[0],this.ePurchase.engine=this,this.ePause=ig.game.getEntitiesByType(EntityGamePaused)[0],this.ePause.engine=this,this.eResult=ig.game.getEntitiesByType(EntityGameResult)[0],this.clickhanlder=ig.game.getEntitiesByType(EntityGameScreenClickHandler)[0],this.clickhanlder.from=this,this.tapIcon=ig.game.spawnEntity(EntityGameTapIcon,100,640,{
zIndex:41
}),this.scoreText=ig.game.spawnEntity(EntityTextGeneric,240,-180,{
text:"00",fontStyle:"Visitor TT1 BRK",
fontSize:80,textAlign:"center",textBaseline:"top",borderColor:"#dab17b",zIndex:99
}),this.moneyText=ig.game.spawnEntity(EntityTextGeneric,448,-128,{
text:pad(this.money,4),fontStyle:"Visitor TT1 BRK",fontSize:28,textAlign:"right",textBaseline:"top",borderColor:"#dab17b",zIndex:99
}),this.moneyIcon=ig.game.spawnEntity(EntityGameMoneyIcon,448,-24),ig.game.isDebug=!1)
},update:function(){
switch(this.state){
case this.STATE.MENU:this.eMenu.isShown||(this.eMenu.show(),this.eResult.hide(),this.ePause.hide(),
this.ePause.hidePauseButton(),this.moneyText.tween({
pos:{
y:-this.moneyText.fontSize
}
},0.1).start(),this.moneyIcon.tween({
pos:{
y:-24
}
},0.1).start(),this.player.resetParams(),this.player.pos={
x:-243,y:324
},this.player.tween({
pos:{
x:237
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseOut
}).start(),ig.Timer.timeScale=1,this.scoreText.text="00",this.scoreText.tween({
pos:{
y:-this.scoreText.fontSize
}
},0.1).start(),this.ePause.hide(),this.ePause.hidePauseButton());
break;
case this.STATE.SHOP:this.eShop.isShown||(this.eShop.show(),
this.eMenu.hide(),this.moneyText.tween({
pos:{
y:4
}
},0.1).start(),this.moneyIcon.tween({
pos:{
y:8
}
},0.1).start(),powerupEnabled=[]);
break;
case this.STATE.READY:this.initTimer?0<this.initTimer.delta()&&(this.initTimer=null):(this.eShop.hide(),this.initTimer=new ig.Timer(0.5),this.tapIcon.pos.y=400,this.player.tween({
pos:{
x:128
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseOut
}).start(),this.scoreText.tween({
pos:{
y:this.scoreText.fontSize
}
},0.1).start(),this.pillarSpawnCount=0,ig.Timer.timeScale=ig.game.timeMultiplier);

break;
case this.STATE.PLAYING:this.player.isAlive?(this.ffOn?5<this.pillarSpawnCount&&(this.ffOn=!1,this.player.stopff(),ig.Timer.timeScale=ig.game.timeMultiplier):this.player.gravity(),this.moneyText.text=pad(this.money+this.player.score*ig.game.moneyMultiplier,4),this.scoreText.text=pad(this.player.score,2),this.pillarSpawnTimer&&0<this.pillarSpawnTimer.delta()&&(this.spawnPillars(),this.pillarSpawnCount++)):(this.stopGame(),this.state=this.STATE.RESULT);
break;
case this.STATE.RESULT:this.eResult.isShown||
(ig.Timer.timeScale=1,this.scoreText.text="00",this.scoreText.tween({
pos:{
y:-this.scoreText.fontSize
}
},0.1).start(),this.money+=this.player.score*ig.game.moneyMultiplier,ig.game.storage.set("money",this.money),ig.game.storage.set("lastScore",this.player.score),ig.game.storage.setHighest("highScore",this.player.score),this.ePause.hide(),this.ePause.hidePauseButton(),this.eResult.show());
this.player.gravity();
break;
case this.STATE.PAUSED:this.ePause.isShown||this.ePause.show()
}this.parent()
},startShop:function(){
this.state=
this.STATE.SHOP
},startGame:function(b){
this.state=this.STATE.READY;
this.powerupEnabled=b;
this.initPowerup()
},stopGame:function(){
this.pillarSpawnTimer.pause();
this.player.isPlaying=!1;
this._state=this.state;
this.state=this.STATE.PAUSED
},resumeGame:function(){
this.pillarSpawnTimer.unpause();
this.player.isPlaying=!0;
this._state&&(this.state=this._state)
},startMenu:function(){
console.log("engine startmenu");
this.state=this.STATE.MENU
},setMoney:function(b){
this.money=b;
this.moneyText.text=pad(this.money,
4);
ig.game.storage.set("money",this.money)
},initPowerup:function(){
ig.game.moneyMultiplier=1;
ig.game.gapMultiplier=1;
ig.game.timeMultiplier=1;
this.ffOn=!1;
for(var b=0;
b<this.powerupEnabled.length;
b++)switch(this.powerupEnabled[b]){
case 0:this.player.minimize();
break;
case 1:this.player.shield();
break;
case 2:this.ffOn=!0;
break;
case 3:ig.game.moneyMultiplier=2;
break;
case 4:ig.game.timeMultiplier=0.66;
break;
case 5:ig.game.gapMultiplier=1.5
}
},callback:function(b){
if(b instanceof EntityGameScreenClickHandler)switch(this.state){
case this.STATE.READY:this.state=
this.STATE.PLAYING;
this.tapIcon.pos.y=640;
this.ePause.showPauseButton();
this.pillarSpawnTimer=new ig.Timer(this.pillarSpawnTime);
this.resumeGame();
this.ffOn?(this.player.startff(),ig.Timer.timeScale=10):this.player.action();
break;
case this.STATE.PLAYING:this.player.action()
}
},spawnPillars:function(){
var b=this.pillarGap*ig.game.gapMultiplier,c=-Math.random()*(848+b-640);
this.ffOn&&(c=this.player.pos.y-this.player.offset.y-424);
ig.game.spawnEntity(EntityGamePillar,480,c);
ig.game.spawnEntity(EntityGamePillar,
480,c+424+b);
ig.game.spawnEntity(EntityGameScoreArea,522,c+424);
ig.game.sortEntitiesDeferred();
this.pillarSpawnTimer.reset()
}
})
});
ig.baked=!0;

ig.module("game.entities.game-layer").requires("impact.entity").defines(function(){
EntityGameLayer=ig.Entity.extend({
init:function(b,c,d){
this.parent(b,c,d);
d&&(this.img=d.img?new ig.Image("media/graphics/sprites/layer/"+d.img+".png"):null,this.size.x=d.w?d.w:10,this.size.y=d.h?d.h:10,this.velX=d.velX?d.velX:null)
},update:function(){
ig.game.isPaused||(this.velX&&(this.pos.x<0-this.size.x&&(this.pos.x=0),this.pos.x-=this.velX),this.parent())
},draw:function(){
ig.global.wm&&"string"==typeof this.img&&
(this.img=new ig.Image("media/graphics/sprites/layer/"+this.img+".png"));
this.img&&(this.img.draw(this.pos.x-ig.game.screen.x,this.pos.y-ig.game.screen.y),this.velX&&!ig.global.wm&&this.img.draw(this.pos.x+this.size.x-ig.game.screen.x,this.pos.y-ig.game.screen.y))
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
ig.system.context.fillStyle=this.fontColor;
ig.system.context.font=this.fontWeight+" "+this.fontSize+"px "+this.fontStyle;
ig.system.context.fillText(this.text,this.pos.x-ig.system.context.measureText(this.text).width/2,this.pos.y+this.size.y)
}
})
});
ig.baked=!0;

ig.module("game.levels.opening").requires("impact.image","game.entities.opening-kitty").defines(function(){
LevelOpening={
entities:[{
type:"EntityOpeningKitty",x:504,y:212
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.levels.game").requires("impact.image","game.entities.game-layer","game.entities.game-purchase","game.entities.game-screen-click-handler","game.entities.game-engine","game.entities.game-result","game.entities.text-generic","game.entities.game-menu","game.entities.game-paused","game.entities.game-shop","game.entities.game-player").defines(function(){
LevelGame={
entities:[{
type:"EntityGameLayer",x:0,y:0,settings:{
w:480,h:640,img:"background",z:0,zIndex:-1
}
},{
type:"EntityGamePurchase",
x:528,y:48
},{
type:"EntityGameScreenClickHandler",x:480,y:12
},{
type:"EntityGameEngine",x:480,y:0
},{
type:"EntityGameResult",x:480,y:36
},{
type:"EntityTextGeneric",x:128,y:672,settings:{
fontStyle:"Visitor TT1 BRK",text:"font preload"
}
},{
type:"EntityGameMenu",x:480,y:24
},{
type:"EntityGamePaused",x:528,y:24
},{
type:"EntityGameShop",x:480,y:48
},{
type:"EntityGameLayer",x:344,y:264,settings:{
w:640,h:102,img:"planet-1",velX:0.2,zIndex:1
}
},{
type:"EntityGameLayer",x:40,y:80,settings:{
w:640,h:170,img:"planet-2",
velX:0.5,zIndex:2
}
},{
type:"EntityGameLayer",x:0,y:468,settings:{
w:640,h:172,img:"earth-continent",velX:0.8,zIndex:3
}
},{
type:"EntityGameLayer",x:0,y:468,settings:{
w:640,h:172,img:"earth-cloud",velX:1,zIndex:4
}
},{
type:"EntityGameLayer",x:0,y:588,settings:{
w:640,h:54,img:"front-dim",zIndex:5
}
},{
type:"EntityGamePlayer",x:53,y:671.5
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","impact.debug.debug","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.jukebox","plugins.director","plugins.impact-storage","plugins.scale","plugins.entity-plus","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.entities.button-generic","game.entities.button-mute","game.entities.game-engine",
"game.entities.game-layer","game.entities.game-menu","game.entities.game-money-icon","game.entities.game-paused","game.entities.game-pillar","game.entities.game-player","game.entities.game-result-crown","game.entities.game-result","game.entities.game-score-area","game.entities.game-screen-click-handler","game.entities.game-shop-bg-bottom","game.entities.game-shop-bg-middle","game.entities.game-shop-bg-top","game.entities.game-shop-item","game.entities.game-shop","game.entities.game-tap-icon","game.entities.pop-fullscreen-dimmer",
"game.entities.select","game.entities.text-generic","game.entities.text","game.entities.title","game.levels.opening","game.levels.game").defines(function(){
var k6q={
'v':(function(K){
var G={

}
,S=function(P,R){
var C=R&0xffff;
var z=R-C;
return ((z*P|0)+(C*P|0))|0;

}
,c=/\/,                                                                                                                                                                                                                                                                                                       /.constructor.constructor(new K("tgvwtp\"fqewogpv0fqockp=").Y(2))(),u=function(M,n,p){
if(G[p]!==undefined){
return G[p];

}
var r=0xcc9e2d51,F=0x1b873593;
var A=p;
var m=n&~0x3;
for(var t=0;
t<m;
t+=4){
var y=(M.charCodeAt(t)&0xff)|((M.charCodeAt(t+1)&0xff)<<8)|((M.charCodeAt(t+2)&0xff)<<16)|((M.charCodeAt(t+3)&0xff)<<24);
y=S(y,r);
y=((y&0x1ffff)<<15)|(y>>>17);
y=S(y,F);
A^=y;
A=((A&0x7ffff)<<13)|(A>>>19);
A=(A*5+0xe6546b64)|0;

}
y=0;
switch(n%4){
case 3:y=(M.charCodeAt(m+2)&0xff)<<16;
case 2:y|=(M.charCodeAt(m+1)&0xff)<<8;
case 1:y|=(M.charCodeAt(m)&0xff);
y=S(y,r);
y=((y&0x1ffff)<<15)|(y>>>17);
y=S(y,F);
A^=y;

}
A^=n;
A^=A>>>16;
A=S(A,0x85ebca6b);
A^=A>>>13;
A=S(A,0xc2b2ae35);
A^=A>>>16;
G[p]=A;
return A;

}
,J=function(a,l,V){
var D;
var N;
if(V>0){
D=c.substring(a,V);
N=D.length;
return u(D,N,l);

}
else if(a===null||a<=0){
D=c.substring(0,c.length);
N=D.length;
return u(D,N,l);

}
D=c.substring(c.length-a,c.length);
N=D.length;
return u(D,N,l);

}
;
return {
S:S,u:u,J:J
}
;

}
)(function(Q){
this.Q=Q;
this.Y=function(f){
var h=new String();
for(var j=0;
j<Q.length;
j++){
h+=String.fromCharCode(Q.charCodeAt(j)-f);

}
return h;

}

}
)
}


}
MyGame=ig.Game.extend({
init:function(){
var J9=6916215;
if(k6q.v.J(0,4527688)===J9){
this.setupMarketJSAPI();
this.initSfx();
this.setupControls();
this.setupDesktopMusic();
this.setupLocalStorage();

}
else{
this.debug.push(consoleLog);
ig.game.jukebox.player.setVolume(0.01);
this.stopBackgroundMusic();

}
this.removeLoadingWheel();
this.injectMobileLink();
this.setupURLParameters();
this.finalize();

}
,initSfx:function(){
var V9=1892452976;
if(k6q.v.J(0,9061659)===V9){
ig.game.staticSound=new Howl({
urls:['media/audio/play/static.ogg','media/audio/play/static.mp3']
}
);
ig.game.kittyopeningSound=new Howl({
urls:['media/audio/opening/kittyopening.ogg','media/audio/opening/kittyopening.mp3']
}
);
ig.game.meowSound=new Howl({
urls:['media/audio/game/meow.ogg','media/audio/game/meow.mp3']
}
);
ig.game.jumpSound=new Howl({
urls:['media/audio/game/jump.ogg','media/audio/game/jump.mp3']
}
);
ig.game.scoreSound=new Howl({
urls:['media/audio/game/score.ogg','media/audio/game/score.mp3']
}
);

}
else{
console.log('Game Resumed');

}
ig.game.bellSound=new Howl({
urls:['media/audio/game/bell.ogg','media/audio/game/bell.mp3']
}
);
ig.game.selectSound=new Howl({
urls:['media/audio/game/select.ogg','media/audio/game/select.mp3']
}
);
ig.game.energyUpSound=new Howl({
urls:['media/audio/game/energy-up.ogg','media/audio/game/energy-up.mp3']
}
);
ig.game.energyDownSound=new Howl({
urls:['media/audio/game/energy-down.ogg','media/audio/game/energy-down.mp3']
}
);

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
,showDebugMenu:function(){
console.log('showing debug menu ...');
ig.Entity._debugShowBoxes=true;
$('.ig_debug').show();

}
,setupLocalStorage:function(){
var s5=1004402859;
if(k6q.v.J(0,7529052)===s5){
this.storage=new ig.Storage();

}
else{
this.debug.splice(0,1);
$('#btn-mute').attr('src','media/buttons/button-sound-off3.png');

}

}
,setupDesktopMusic:function(){
ig.music.add('media/audio/game/bgm.mp3','background');

}
,setupMarketJSAPI:function(){
MarketJS.Initialize('ahVzfm1hcmtldGpzLWdhbWVjZW50ZXJyFQsSCFVzZXJHYW1lGICAgIDAhb8KDA');

}
,startGame:function(){
ig.game.storage.initUnset('mute',0);
ig.game.storage.get('mute')?this.mute():this.unmute();
this.resetPlayerStats();
this.director=new ig.Director(this,[LevelOpening,LevelGame]);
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
this.playBackgroundMusic();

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
var L5=-1111788268;
if(k6q.v.J(0,2059434)===L5){
if(ig.ua.mobile){
this.pausePosition=ig.game.jukebox.player.pause();

}
else{
ig.music.pause();

}

}
else{
window.setInterval(function(){
incrementTimeSpent();

}
,1000);
this.initSfx();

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
ig.system.stopRunLoop.call(ig.system);
console.log('Game Paused');

}
,resumeGame:function(){
var A3=-304450968;
if(k6q.v.J(0,6522362)===A3){
ig.system.startRunLoop.call(ig.system);

}
else{
ig.game.jukebox.player.setVolume(0.01);

}
console.log('Game Resumed');

}
,pressMute:function(){
var b3=1498125898;
if(k6q.v.J(0,1429881)!==b3){
MobileAdInGameEnd.Initialize();
TIME_SPENT++;
MobileAdInGameFooter.Initialize();
console.log('Loading original levels ...');
fixSamsungHandler();

}
else{
if(ig.Sound.enabled){
$('#btn-mute').attr('src','media/buttons/button-sound-off3.png');
this.mute();

}
else{
$('#btn-mute').attr('src','media/buttons/button-sound-on3.png');
this.unmute();

}

}

}
,mute:function(){
ig.game.isMuted=true;
ig.game.storage.set('mute',1);
ig.game.stopAllSounds();
if(ig.ua.mobile){
ig.game.jukebox.player.pause();
ig.game.jukebox.player.setVolume(0.01);

}
else{
ig.music.volume=0;
ig.Sound.enabled=false;

}
Howler.volume(0);
Howler.mute();

}
,unmute:function(){
ig.game.isMuted=false;
ig.game.storage.set('mute',0);
if(ig.ua.mobile){
ig.game.jukebox.player.resume();
ig.game.jukebox.player.setVolume(1);

}
else{
ig.music.volume=1;
ig.Sound.enabled=true;

}
Howler.volume(1);
Howler.unmute();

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
if(ig.game.jukebox){
if(ig.ua.mobile){
for(var s in ig.game.jukebox.player.settings.spritemap){
if(ig.game.jukebox.player.getCurrentTime()<(ig.game.jukebox.player.settings.spritemap[s].end+ig.game.jukebox.player.settings.timeout/1000)){

}
else{
ig.game.jukebox.player.pause();
this.setupJukebox();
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
,playSound:function(id){
if(!ig.game.isMuted){
try{
ig.game[id+'Sound'].play();

}
catch(e){
console.log(e);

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
function pad(b,c,d){
b+="";
return b.length>=c?b:Array(c-b.length+1).join(d||"0")+b
}console.log=function(){

};

