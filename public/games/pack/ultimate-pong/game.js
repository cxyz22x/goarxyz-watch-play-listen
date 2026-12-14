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
Top:"5%",Left:"0"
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
Enabled:!1,Duration:5,
Width:320,Height:50,Rotation:{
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
},Logo:{
Enabled:!0,
Link:"http://google.com",LinkEnabled:!0,Width:166,Height:61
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
function d(l,b,q){
if(q===c&&1===l.nodeType)if(q="data-"+b.replace(sc,"-$1").toLowerCase(),q=l.getAttribute(q),"string"==typeof q){
try{
q="true"===q?!0:"false"===q?!1:"null"===q?null:+q+""===q?+q:tc.test(q)?e.parseJSON(q):q
}catch(Y){

}e.data(l,b,q)
}else q=c;
return q
}function f(l){
for(var b in l)if(!("data"===b&&e.isEmptyObject(l[b]))&&"toJSON"!==b)return!1;
return!0
}function g(){
return!1
}function n(){
return!0
}function s(l){
return!l||!l.parentNode||11===l.parentNode.nodeType
}function y(l,
b){
do l=l[b];
while(l&&1!==l.nodeType);
return l
}function r(l,b,q){
b=b||0;
if(e.isFunction(b))return e.grep(l,function(l,c){
return!!b.call(l,c,l)===q
});
if(b.nodeType)return e.grep(l,function(l){
return l===b===q
});
if("string"==typeof b){
var c=e.grep(l,function(l){
return 1===l.nodeType
});
if(uc.test(b))return e.filter(b,c,!q);
b=e.filter(b,c)
}return e.grep(l,function(l){
return 0<=e.inArray(l,b)===q
})
}function x(l){
var b=wb.split("|");
l=l.createDocumentFragment();
if(l.createElement)for(;
b.length;
)l.createElement(b.pop());

return l
}function v(l,b){
if(1===b.nodeType&&e.hasData(l)){
var q,c,d;
c=e._data(l);
var z=e._data(b,c),t=c.events;
if(t)for(q in delete z.handle,z.events={

},t){
c=0;
for(d=t[q].length;
c<d;
c++)e.event.add(b,q,t[q][c])
}z.data&&(z.data=e.extend({

},z.data))
}
}function j(l,b){
var q;
1===b.nodeType&&(b.clearAttributes&&b.clearAttributes(),b.mergeAttributes&&b.mergeAttributes(l),q=b.nodeName.toLowerCase(),"object"===q?(b.parentNode&&(b.outerHTML=l.outerHTML),e.support.html5Clone&&l.innerHTML&&!e.trim(b.innerHTML)&&
(b.innerHTML=l.innerHTML)):"input"===q&&xb.test(l.type)?(b.defaultChecked=b.checked=l.checked,b.value!==l.value&&(b.value=l.value)):"option"===q?b.selected=l.defaultSelected:"input"===q||"textarea"===q?b.defaultValue=l.defaultValue:"script"===q&&b.text!==l.text&&(b.text=l.text),b.removeAttribute(e.expando))
}function p(l){
return"undefined"!=typeof l.getElementsByTagName?l.getElementsByTagName("*"):"undefined"!=typeof l.querySelectorAll?l.querySelectorAll("*"):[]
}function u(l){
xb.test(l.type)&&(l.defaultChecked=
l.checked)
}function C(l,b){
if(b in l)return b;
for(var q=b.charAt(0).toUpperCase()+b.slice(1),c=b,e=yb.length;
e--;
)if(b=yb[e]+q,b in l)return b;
return c
}function M(l,b){
return l=b||l,"none"===e.css(l,"display")||!e.contains(l.ownerDocument,l)
}function E(l,b){
for(var q,c,d=[],z=0,t=l.length;
z<t;
z++)q=l[z],q.style&&(d[z]=e._data(q,"olddisplay"),b?(!d[z]&&"none"===q.style.display&&(q.style.display=""),""===q.style.display&&M(q)&&(d[z]=e._data(q,"olddisplay",O(q.nodeName)))):(c=P(q,"display"),!d[z]&&"none"!==
c&&e._data(q,"olddisplay",c)));
for(z=0;
z<t;
z++)if(q=l[z],q.style&&(!b||"none"===q.style.display||""===q.style.display))q.style.display=b?d[z]||"":"none";
return l
}function D(l,b,q){
return(l=vc.exec(b))?Math.max(0,l[1]-(q||0))+(l[2]||"px"):b
}function Xa(l,b,q,c){
b=q===(c?"border":"content")?4:"width"===b?1:0;
for(var d=0;
4>b;
b+=2)"margin"===q&&(d+=e.css(l,q+ea[b],!0)),c?("content"===q&&(d-=parseFloat(P(l,"padding"+ea[b]))||0),"margin"!==q&&(d-=parseFloat(P(l,"border"+ea[b]+"Width"))||0)):(d+=parseFloat(P(l,
"padding"+ea[b]))||0,"padding"!==q&&(d+=parseFloat(P(l,"border"+ea[b]+"Width"))||0));
return d
}function G(l,b,q){
var c="width"===b?l.offsetWidth:l.offsetHeight,d=!0,z=e.support.boxSizing&&"border-box"===e.css(l,"boxSizing");
if(0>=c||null==c){
c=P(l,b);
if(0>c||null==c)c=l.style[b];
if(ya.test(c))return c;
d=z&&(e.support.boxSizingReliable||c===l.style[b]);
c=parseFloat(c)||0
}return c+Xa(l,b,q||(z?"border":"content"),d)+"px"
}function O(l){
if(Ya[l])return Ya[l];
var b=e("<"+l+">").appendTo(B.body),q=b.css("display");

b.remove();
if("none"===q||""===q){
la=B.body.appendChild(la||e.extend(B.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!ma||!la.createElement)ma=(la.contentWindow||la.contentDocument).document,ma.write("<!doctype html><html><body>"),ma.close();
b=ma.body.appendChild(ma.createElement(l));
q=P(b,"display");
B.body.removeChild(la)
}return Ya[l]=q,q
}function L(l,b,q,c){
var d;
if(e.isArray(b))e.each(b,function(b,m){
q||wc.test(l)?c(l,m):L(l+"["+("object"==typeof m?b:"")+"]",m,q,c)
});
else if(!q&&
"object"===e.type(b))for(d in b)L(l+"["+d+"]",b[d],q,c);
else c(l,b)
}function za(l){
return function(b,q){
"string"!=typeof b&&(q=b,b="*");
var c,d,z=b.toLowerCase().split(fa),t=0,j=z.length;
if(e.isFunction(q))for(;
t<j;
t++)c=z[t],(d=/^\+/.test(c))&&(c=c.substr(1)||"*"),c=l[c]=l[c]||[],c[d?"unshift":"push"](q)
}
}function na(l,b,q,e,d,z){
d=d||b.dataTypes[0];
z=z||{

};
z[d]=!0;
var t;
d=l[d];
for(var j=0,f=d?d.length:0,g=l===Za;
j<f&&(g||!t);
j++)t=d[j](b,q,e),"string"==typeof t&&(!g||z[t]?t=c:(b.dataTypes.unshift(t),
t=na(l,b,q,e,t,z)));
return(g||!t)&&!z["*"]&&(t=na(l,b,q,e,"*",z)),t
}function sa(l,b){
var q,Y,d=e.ajaxSettings.flatOptions||{

};
for(q in b)b[q]!==c&&((d[q]?l:Y||(Y={

}))[q]=b[q]);
Y&&e.extend(!0,l,Y)
}function zb(){
try{
return new b.XMLHttpRequest
}catch(l){

}
}function Ab(){
return setTimeout(function(){
Aa=c
},0),Aa=e.now()
}function Bb(l,b,q){
var c,d=0,z=Ba.length,t=e.Deferred().always(function(){
delete j.elem
}),j=function(){
for(var b=Aa||Ab(),b=Math.max(0,f.startTime+f.duration-b),m=1-(b/f.duration||0),q=
0,c=f.tweens.length;
q<c;
q++)f.tweens[q].run(m);
return t.notifyWith(l,[f,m,b]),1>m&&c?b:(t.resolveWith(l,[f]),!1)
},f=t.promise({
elem:l,props:e.extend({

},b),opts:e.extend(!0,{
specialEasing:{

}
},q),originalProperties:b,originalOptions:q,startTime:Aa||Ab(),duration:q.duration,tweens:[],createTween:function(b,m){
var q=e.Tween(l,f.opts,b,m,f.opts.specialEasing[b]||f.opts.easing);
return f.tweens.push(q),q
},stop:function(b){
for(var m=0,q=b?f.tweens.length:0;
m<q;
m++)f.tweens[m].run(1);
return b?t.resolveWith(l,
[f,b]):t.rejectWith(l,[f,b]),this
}
});
b=f.props;
q=f.opts.specialEasing;
var g,p,u,n;
for(c in b)if(g=e.camelCase(c),p=q[g],u=b[c],e.isArray(u)&&(p=u[1],u=b[c]=u[0]),c!==g&&(b[g]=u,delete b[c]),(n=e.cssHooks[g])&&"expand"in n)for(c in u=n.expand(u),delete b[g],u)c in b||(b[c]=u[c],q[c]=p);
else q[g]=p;
for(;
d<z;
d++)if(c=Ba[d].call(f,l,b,f.opts))return c;
var r=f;
e.each(b,function(l,b){
for(var m=(ta[l]||[]).concat(ta["*"]),q=0,c=m.length;
q<c&&!m[q].call(r,l,b);
q++);

});
return e.isFunction(f.opts.start)&&f.opts.start.call(l,
f),e.fx.timer(e.extend(j,{
anim:f,queue:f.opts.queue,elem:l
})),f.progress(f.opts.progress).done(f.opts.done,f.opts.complete).fail(f.opts.fail).always(f.opts.always)
}function R(l,b,q,c,e){
return new R.prototype.init(l,b,q,c,e)
}function Ca(l,b){
var q,c={
height:l
},e=0;
for(b=b?1:0;
4>e;
e+=2-b)q=ea[e],c["margin"+q]=c["padding"+q]=l;
return b&&(c.opacity=c.width=l),c
}function Cb(l){
return e.isWindow(l)?l:9===l.nodeType?l.defaultView||l.parentWindow:!1
}var Db,Da,B=b.document,yc=b.location,zc=b.navigator,Ac=
b.jQuery,Bc=b.$,Eb=Array.prototype.push,aa=Array.prototype.slice,Fb=Array.prototype.indexOf,Cc=Object.prototype.toString,$a=Object.prototype.hasOwnProperty,ab=String.prototype.trim,e=function(l,b){
return new e.fn.init(l,b,Db)
},Ea=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Dc=/\S/,fa=/\s+/,Ec=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Fc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Gb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Gc=/^[\],:{

}\s]*$/,Hc=/(?:^|:|,)(?:\s*\[)+/g,Ic=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,Jc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,
Kc=/^-ms-/,Lc=/-([\da-z])/gi,Mc=function(l,b){
return(b+"").toUpperCase()
},Fa=function(){
B.addEventListener?(B.removeEventListener("DOMContentLoaded",Fa,!1),e.ready()):"complete"===B.readyState&&(B.detachEvent("onreadystatechange",Fa),e.ready())
},Hb={

};
e.fn=e.prototype={
constructor:e,init:function(l,b,q){
var d,A;
if(!l)return this;
if(l.nodeType)return this.context=this[0]=l,this.length=1,this;
if("string"==typeof l){
"<"===l.charAt(0)&&">"===l.charAt(l.length-1)&&3<=l.length?d=[null,l,null]:d=Fc.exec(l);

if(d&&(d[1]||!b)){
if(d[1])return b=b instanceof e?b[0]:b,A=b&&b.nodeType?b.ownerDocument||b:B,l=e.parseHTML(d[1],A,!0),Gb.test(d[1])&&e.isPlainObject(b)&&this.attr.call(l,b,!0),e.merge(this,l);
if((b=B.getElementById(d[2]))&&b.parentNode){
if(b.id!==d[2])return q.find(l);
this.length=1;
this[0]=b
}return this.context=B,this.selector=l,this
}return!b||b.jquery?(b||q).find(l):this.constructor(b).find(l)
}return e.isFunction(l)?q.ready(l):(l.selector!==c&&(this.selector=l.selector,this.context=l.context),e.makeArray(l,
this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return aa.call(this)
},get:function(l){
return null==l?this.toArray():0>l?this[this.length+l]:this[l]
},pushStack:function(l,b,q){
l=e.merge(this.constructor(),l);
return l.prevObject=this,l.context=this.context,"find"===b?l.selector=this.selector+(this.selector?" ":"")+q:b&&(l.selector=this.selector+"."+b+"("+q+")"),l
},each:function(l,b){
return e.each(this,l,b)
},ready:function(l){
return e.ready.promise().done(l),
this
},eq:function(l){
return l=+l,-1===l?this.slice(l):this.slice(l,l+1)
},first:function(){
return this.eq(0)
},last:function(){
return this.eq(-1)
},slice:function(){
return this.pushStack(aa.apply(this,arguments),"slice",aa.call(arguments).join(","))
},map:function(l){
return this.pushStack(e.map(this,function(b,q){
return l.call(b,q,b)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Eb,sort:[].sort,splice:[].splice
};
e.fn.init.prototype=e.fn;
e.extend=e.fn.extend=function(){
var l,
b,q,d,A,z,t=arguments[0]||{

},j=1,f=arguments.length,g=!1;
"boolean"==typeof t&&(g=t,t=arguments[1]||{

},j=2);
"object"!=typeof t&&!e.isFunction(t)&&(t={

});
for(f===j&&(t=this,--j);
j<f;
j++)if(null!=(l=arguments[j]))for(b in l)q=t[b],d=l[b],t!==d&&(g&&d&&(e.isPlainObject(d)||(A=e.isArray(d)))?(A?(A=!1,z=q&&e.isArray(q)?q:[]):z=q&&e.isPlainObject(q)?q:{

},t[b]=e.extend(g,z,d)):d!==c&&(t[b]=d));
return t
};
e.extend({
noConflict:function(l){
return b.$===e&&(b.$=Bc),l&&b.jQuery===e&&(b.jQuery=Ac),e
},isReady:!1,
readyWait:1,holdReady:function(l){
l?e.readyWait++:e.ready(!0)
},ready:function(l){
if(!(!0===l?--e.readyWait:e.isReady)){
if(!B.body)return setTimeout(e.ready,1);
e.isReady=!0;
!0!==l&&0<--e.readyWait||(Da.resolveWith(B,[e]),e.fn.trigger&&e(B).trigger("ready").off("ready"))
}
},isFunction:function(l){
return"function"===e.type(l)
},isArray:Array.isArray||function(l){
return"array"===e.type(l)
},isWindow:function(l){
return null!=l&&l==l.window
},isNumeric:function(l){
return!isNaN(parseFloat(l))&&isFinite(l)
},
type:function(l){
return null==l?String(l):Hb[Cc.call(l)]||"object"
},isPlainObject:function(l){
if(!l||"object"!==e.type(l)||l.nodeType||e.isWindow(l))return!1;
try{
if(l.constructor&&!$a.call(l,"constructor")&&!$a.call(l.constructor.prototype,"isPrototypeOf"))return!1
}catch(b){
return!1
}for(var q in l);
return q===c||$a.call(l,q)
},isEmptyObject:function(l){
for(var b in l)return!1;
return!0
},error:function(l){
throw Error(l);

},parseHTML:function(l,b,q){
var c;
return!l||"string"!=typeof l?null:("boolean"==
typeof b&&(q=b,b=0),b=b||B,(c=Gb.exec(l))?[b.createElement(c[1])]:(c=e.buildFragment([l],b,q?null:[]),e.merge([],(c.cacheable?e.clone(c.fragment):c.fragment).childNodes)))
},parseJSON:function(l){
if(!l||"string"!=typeof l)return null;
l=e.trim(l);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(l);
if(Gc.test(l.replace(Ic,"@").replace(Jc,"]").replace(Hc,"")))return(new Function("return "+l))();
e.error("Invalid JSON: "+l)
},parseXML:function(l){
var m,q;
if(!l||"string"!=typeof l)return null;
try{
b.DOMParser?
(q=new DOMParser,m=q.parseFromString(l,"text/xml")):(m=new ActiveXObject("Microsoft.XMLDOM"),m.async="false",m.loadXML(l))
}catch(d){
m=c
}return(!m||!m.documentElement||m.getElementsByTagName("parsererror").length)&&e.error("Invalid XML: "+l),m
},noop:function(){

},globalEval:function(l){
l&&Dc.test(l)&&(b.execScript||function(l){
b.eval.call(b,l)
})(l)
},camelCase:function(l){
return l.replace(Kc,"ms-").replace(Lc,Mc)
},nodeName:function(l,b){
return l.nodeName&&l.nodeName.toLowerCase()===b.toLowerCase()
},
each:function(l,b,q){
var d,A=0,z=l.length,t=z===c||e.isFunction(l);
if(q)if(t)for(d in l){
if(!1===b.apply(l[d],q))break
}else for(;
A<z&&!1!==b.apply(l[A++],q);
);
else if(t)for(d in l){
if(!1===b.call(l[d],d,l[d]))break
}else for(;
A<z&&!1!==b.call(l[A],A,l[A++]);
);
return l
},trim:ab&&!ab.call("\ufeff\u00a0")?function(b){
return null==b?"":ab.call(b)
}:function(b){
return null==b?"":(b+"").replace(Ec,"")
},makeArray:function(b,m){
var c,d=m||[];
return null!=b&&(c=e.type(b),null==b.length||"string"===c||"function"===
c||"regexp"===c||e.isWindow(b)?Eb.call(d,b):e.merge(d,b)),d
},inArray:function(b,m,c){
var e;
if(m){
if(Fb)return Fb.call(m,b,c);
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
var e,d=[],z=0,t=b.length;
for(c=!!c;
z<t;
z++)e=!!m(b[z],z),c!==e&&d.push(b[z]);
return d
},map:function(b,m,q){
var d,
A,z=[],t=0,j=b.length;
if(b instanceof e||j!==c&&"number"==typeof j&&(0<j&&b[0]&&b[j-1]||0===j||e.isArray(b)))for(;
t<j;
t++)d=m(b[t],t,q),null!=d&&(z[z.length]=d);
else for(A in b)d=m(b[A],A,q),null!=d&&(z[z.length]=d);
return z.concat.apply([],z)
},guid:1,proxy:function(b,m){
var q,d,A;
return"string"==typeof m&&(q=b[m],m=b,b=q),e.isFunction(b)?(d=aa.call(arguments,2),A=function(){
return b.apply(m,d.concat(aa.call(arguments)))
},A.guid=b.guid=b.guid||e.guid++,A):c
},access:function(b,m,q,d,A,z,t){
var j,f=
null==q,g=0,p=b.length;
if(q&&"object"==typeof q){
for(g in q)e.access(b,m,g,q[g],1,z,d);
A=1
}else if(d!==c){
j=t===c&&e.isFunction(d);
f&&(j?(j=m,m=function(b,l,m){
return j.call(e(b),m)
}):(m.call(b,d),m=null));
if(m)for(;
g<p;
g++)m(b[g],q,j?d.call(b[g],g,m(b[g],q)):d,t);
A=1
}return A?b:f?m.call(b):p?m(b[0],q):z
},now:function(){
return(new Date).getTime()
}
});
e.ready.promise=function(l){
if(!Da)if(Da=e.Deferred(),"complete"===B.readyState)setTimeout(e.ready,1);
else if(B.addEventListener)B.addEventListener("DOMContentLoaded",
Fa,!1),b.addEventListener("load",e.ready,!1);
else{
B.attachEvent("onreadystatechange",Fa);
b.attachEvent("onload",e.ready);
var m=!1;
try{
m=null==b.frameElement&&B.documentElement
}catch(c){

}m&&m.doScroll&&function A(){
if(!e.isReady){
try{
m.doScroll("left")
}catch(b){
return setTimeout(A,50)
}e.ready()
}
}()
}return Da.promise(l)
};
e.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,m){
Hb["[object "+m+"]"]=m.toLowerCase()
});
Db=e(B);
var Ib={

};
e.Callbacks=function(b){
var m;
if("string"==
typeof b){
if(!(m=Ib[b])){
m=b;
var q=Ib[m]={

};
m=(e.each(m.split(fa),function(b,l){
q[l]=!0
}),q)
}
}else m=e.extend({

},b);
b=m;
var d,A,z,t,j,f,g=[],p=!b.once&&[],u=function(m){
d=b.memory&&m;
A=!0;
f=t||0;
t=0;
j=g.length;
for(z=!0;
g&&f<j;
f++)if(!1===g[f].apply(m[0],m[1])&&b.stopOnFalse){
d=!1;
break
}z=!1;
g&&(p?p.length&&u(p.shift()):d?g=[]:n.disable())
},n={
add:function(){
if(g){
var m=g.length;
(function xc(m){
e.each(m,function(m,c){
var q=e.type(c);
"function"===q&&(!b.unique||!n.has(c))?g.push(c):c&&c.length&&"string"!==
q&&xc(c)
})
})(arguments);
z?j=g.length:d&&(t=m,u(d))
}return this
},remove:function(){
return g&&e.each(arguments,function(b,l){
for(var m;
-1<(m=e.inArray(l,g,m));
)g.splice(m,1),z&&(m<=j&&j--,m<=f&&f--)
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
return p=c,d||n.disable(),this
},locked:function(){
return!p
},fireWith:function(b,l){
return l=l||[],l=[b,l.slice?l.slice():l],g&&(!A||p)&&
(z?p.push(l):u(l)),this
},fire:function(){
return n.fireWith(this,arguments),this
},fired:function(){
return!!A
}
};
return n
};
e.extend({
Deferred:function(b){
var m=[["resolve","done",e.Callbacks("once memory"),"resolved"],["reject","fail",e.Callbacks("once memory"),"rejected"],["notify","progress",e.Callbacks("memory")]],c="pending",d={
state:function(){
return c
},always:function(){
return A.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return e.Deferred(function(l){
e.each(m,function(m,
c){
var q=c[0],d=b[m];
A[c[1]](e.isFunction(d)?function(){
var b=d.apply(this,arguments);
b&&e.isFunction(b.promise)?b.promise().done(l.resolve).fail(l.reject).progress(l.notify):l[q+"With"](this===A?l:this,[b])
}:l[q])
});
b=null
}).promise()
},promise:function(b){
return null!=b?e.extend(b,d):d
}
},A={

};
return d.pipe=d.then,e.each(m,function(b,l){
var e=l[2],j=l[3];
d[l[1]]=e.add;
j&&e.add(function(){
c=j
},m[b^1][2].disable,m[2][2].lock);
A[l[0]]=e.fire;
A[l[0]+"With"]=e.fireWith
}),d.promise(A),b&&b.call(A,A),A
},
when:function(b){
var m=0,c=aa.call(arguments),d=c.length,A=1!==d||b&&e.isFunction(b.promise)?d:0,z=1===A?b:e.Deferred(),t=function(b,l,m){
return function(c){
l[b]=this;
m[b]=1<arguments.length?aa.call(arguments):c;
m===j?z.notifyWith(l,m):--A||z.resolveWith(l,m)
}
},j,f,g;
if(1<d){
j=Array(d);
f=Array(d);
for(g=Array(d);
m<d;
m++)c[m]&&e.isFunction(c[m].promise)?c[m].promise().done(t(m,g,c)).fail(z.reject).progress(t(m,f,j)):--A
}return A||z.resolveWith(g,c),z.promise()
}
});
var Nc=e,bb,N,Ga,ga,Ha,Ia,S,ha,Ja,cb,
ua,Jb,J=B.createElement("div");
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
Ha=B.createElement("select");
Ia=Ha.appendChild(B.createElement("option"));
S=J.getElementsByTagName("input")[0];
N={
leadingWhitespace:3===J.firstChild.nodeType,tbody:!J.getElementsByTagName("tbody").length,htmlSerialize:!!J.getElementsByTagName("link").length,
style:/top/.test(ga.getAttribute("style")),hrefNormalized:"/a"===ga.getAttribute("href"),opacity:/^0.5/.test(ga.style.opacity),cssFloat:!!ga.style.cssFloat,checkOn:"on"===S.value,optSelected:Ia.selected,getSetAttribute:"t"!==J.className,enctype:!!B.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==B.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===B.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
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
S=B.createElement("input");
S.value="t";
S.setAttribute("type","radio");
N.radioValue="t"===S.value;
S.setAttribute("checked",
"checked");
S.setAttribute("name","t");
J.appendChild(S);
ha=B.createDocumentFragment();
ha.appendChild(J.lastChild);
N.checkClone=ha.cloneNode(!0).cloneNode(!0).lastChild.checked;
N.appendChecked=S.checked;
ha.removeChild(S);
ha.appendChild(J);
if(J.attachEvent)for(cb in{
submit:!0,change:!0,focusin:!0
})Ja="on"+cb,(ua=Ja in J)||(J.setAttribute(Ja,"return;
"),ua="function"==typeof J[Ja]),N[cb+"Bubbles"]=ua;
bb=(e(function(){
var l,m,c,e,d=B.getElementsByTagName("body")[0];
d&&(l=B.createElement("div"),l.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",d.insertBefore(l,d.firstChild),m=B.createElement("div"),l.appendChild(m),m.innerHTML="<table><tr><td></td><td>t</td></tr></table>",c=m.getElementsByTagName("td"),c[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",ua=0===c[0].offsetHeight,c[0].style.display="",c[1].style.display="none",N.reliableHiddenOffsets=ua&&0===c[0].offsetHeight,m.innerHTML="",m.style.cssText="box-sizing:border-box;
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
N.boxSizing=4===m.offsetWidth,N.doesNotIncludeMarginInBodyOffset=1!==d.offsetTop,b.getComputedStyle&&(N.pixelPosition="1%"!==(b.getComputedStyle(m,null)||{

}).top,N.boxSizingReliable="4px"===(b.getComputedStyle(m,null)||{
width:"4px"
}).width,e=B.createElement("div"),e.style.cssText=m.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",e.style.marginRight=e.style.width="0",m.style.width="1px",m.appendChild(e),N.reliableMarginRight=!parseFloat((b.getComputedStyle(e,null)||{

}).marginRight)),
"undefined"!=typeof m.style.zoom&&(m.innerHTML="",m.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",N.inlineBlockNeedsLayout=3===m.offsetWidth,m.style.display="block",m.style.overflow="visible",m.innerHTML="<div></div>",m.firstChild.style.width="5px",N.shrinkWrapBlocks=3!==m.offsetWidth,l.style.zoom=1),d.removeChild(l))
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
},data:function(b,m,q,d){
if(e.acceptData(b)){
var A,z,t=e.expando,j="string"==typeof m,f=b.nodeType,g=f?e.cache:b,p=f?b[t]:b[t]&&t;
if(p&&g[p]&&(d||g[p].data)||!(j&&q===c)){
p||(f?b[t]=p=e.deletedIds.pop()||e.guid++:p=t);
g[p]||(g[p]={

},
f||(g[p].toJSON=e.noop));
if("object"==typeof m||"function"==typeof m)d?g[p]=e.extend(g[p],m):g[p].data=e.extend(g[p].data,m);
return A=g[p],d||(A.data||(A.data={

}),A=A.data),q!==c&&(A[e.camelCase(m)]=q),j?(z=A[m],null==z&&(z=A[e.camelCase(m)])):z=A,z
}
}
},removeData:function(b,m,c){
if(e.acceptData(b)){
var d,A,z,t=b.nodeType,j=t?e.cache:b,g=t?b[e.expando]:e.expando;
if(j[g]){
if(m&&(d=c?j[g]:j[g].data)){
e.isArray(m)||(m in d?m=[m]:(m=e.camelCase(m),m in d?m=[m]:m=m.split(" ")));
A=0;
for(z=m.length;
A<z;
A++)delete d[m[A]];

if(!(c?f:e.isEmptyObject)(d))return
}if(c||!(delete j[g].data,!f(j[g])))t?e.cleanData([b],!0):e.support.deleteExpando||j!=j.window?delete j[g]:j[g]=null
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
var q,Y,A,j,t,f=this[0],g=0,p=null;
if(b===c){
if(this.length&&(p=e.data(f),1===f.nodeType&&!e._data(f,"parsedAttrs"))){
A=f.attributes;
for(t=A.length;
g<
t;
g++)j=A[g].name,j.indexOf("data-")||(j=e.camelCase(j.substring(5)),d(f,j,p[j]));
e._data(f,"parsedAttrs",!0)
}return p
}return"object"==typeof b?this.each(function(){
e.data(this,b)
}):(q=b.split(".",2),q[1]=q[1]?"."+q[1]:"",Y=q[1]+"!",e.access(this,function(m){
if(m===c)return p=this.triggerHandler("getData"+Y,[q[0]]),p===c&&f&&(p=e.data(f,b),p=d(f,b,p)),p===c&&q[1]?this.data(q[0]):p;
q[1]=m;
this.each(function(){
var c=e(this);
c.triggerHandler("setData"+Y,q);
e.data(this,b,m);
c.triggerHandler("changeData"+
Y,q)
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
var c=e.queue(b,m),d=c.length,A=c.shift(),j=e._queueHooks(b,m),t=function(){
e.dequeue(b,m)
};
"inprogress"===A&&(A=c.shift(),d--);
A&&("fx"===m&&c.unshift("inprogress"),delete j.stop,A.call(b,t,j));

!d&&j&&j.empty.fire()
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
var q,d=1,A=e.Deferred(),j=this,t=this.length,f=function(){
--d||A.resolveWith(j,[j])
};
"string"!=typeof b&&(m=b,b=c);
for(b=b||"fx";
t--;
)(q=e._data(j[t],b+"queueHooks"))&&q.empty&&(d++,q.empty.add(f));
return f(),A.promise(m)
}
});
var ba,Kb,Lb,Mb=/[\t\r\n]/g,Oc=/\r/g,Pc=/^(?:button|input)$/i,
Qc=/^(?:button|input|object|select|textarea)$/i,Rc=/^a(?:rea|)$/i,Nb=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Ob=e.support.getSetAttribute;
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
var m,c,d,j,f,t,g;
if(e.isFunction(b))return this.each(function(m){
e(this).addClass(b.call(this,m,this.className))
});
if(b&&"string"==typeof b){
m=b.split(fa);
c=0;
for(d=this.length;
c<d;
c++)if(j=this[c],1===j.nodeType)if(!j.className&&1===m.length)j.className=b;
else{
f=" "+j.className+" ";
t=0;
for(g=m.length;
t<g;
t++)0>f.indexOf(" "+m[t]+" ")&&(f+=m[t]+" ");
j.className=e.trim(f)
}
}return this
},removeClass:function(b){
var m,
q,d,j,f,t,g;
if(e.isFunction(b))return this.each(function(m){
e(this).removeClass(b.call(this,m,this.className))
});
if(b&&"string"==typeof b||b===c){
m=(b||"").split(fa);
t=0;
for(g=this.length;
t<g;
t++)if(d=this[t],1===d.nodeType&&d.className){
q=(" "+d.className+" ").replace(Mb," ");
j=0;
for(f=m.length;
j<f;
j++)for(;
0<=q.indexOf(" "+m[j]+" ");
)q=q.replace(" "+m[j]+" "," ");
d.className=b?e.trim(q):""
}
}return this
},toggleClass:function(b,m){
var c=typeof b,d="boolean"==typeof m;
return e.isFunction(b)?this.each(function(c){
e(this).toggleClass(b.call(this,
c,this.className,m),m)
}):this.each(function(){
if("string"===c)for(var j,f=0,t=e(this),g=m,p=b.split(fa);
j=p[f++];
)g=d?g:!t.hasClass(j),t[g?"addClass":"removeClass"](j);
else if("undefined"===c||"boolean"===c)this.className&&e._data(this,"__className__",this.className),this.className=this.className||!1===b?"":e._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var m=0,c=this.length;
m<c;
m++)if(1===this[m].nodeType&&0<=(" "+this[m].className+" ").replace(Mb," ").indexOf(b))return!0;

return!1
},val:function(b){
var m,q,d,j=this[0];
if(arguments.length)return d=e.isFunction(b),this.each(function(q){
var j,A=e(this);
if(1===this.nodeType&&(d?j=b.call(this,q,A.val()):j=b,null==j?j="":"number"==typeof j?j+="":e.isArray(j)&&(j=e.map(j,function(b){
return null==b?"":b+""
})),m=e.valHooks[this.type]||e.valHooks[this.nodeName.toLowerCase()],!m||!("set"in m)||m.set(this,j,"value")===c))this.value=j
});
if(j)return m=e.valHooks[j.type]||e.valHooks[j.nodeName.toLowerCase()],m&&"get"in m&&(q=m.get(j,
"value"))!==c?q:(q=j.value,"string"==typeof q?q.replace(Oc,""):null==q?"":q)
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
var m,c,d=b.selectedIndex,j=[],f=b.options,t="select-one"===b.type;
if(0>d)return null;
b=t?d:0;
for(c=t?d+1:f.length;
b<c;
b++)if(m=f[b],m.selected&&(e.support.optDisabled?!m.disabled:null===m.getAttribute("disabled"))&&(!m.parentNode.disabled||!e.nodeName(m.parentNode,"optgroup"))){
m=e(m).val();

if(t)return m;
j.push(m)
}return t&&!j.length&&f.length?e(f[d]).val():j
},set:function(b,m){
var c=e.makeArray(m);
return e(b).find("option").each(function(){
this.selected=0<=e.inArray(e(this).val(),c)
}),c.length||(b.selectedIndex=-1),c
}
}
},attrFn:{

},attr:function(b,m,q,d){
var j,f,t=b.nodeType;
if(b&&!(3===t||8===t||2===t)){
if(d&&e.isFunction(e.fn[m]))return e(b)[m](q);
if("undefined"==typeof b.getAttribute)return e.prop(b,m,q);
(d=1!==t||!e.isXMLDoc(b))&&(m=m.toLowerCase(),f=e.attrHooks[m]||(Nb.test(m)?Kb:
ba));
if(q!==c){
if(null===q){
e.removeAttr(b,m);
return
}return f&&"set"in f&&d&&(j=f.set(b,q,m))!==c?j:(b.setAttribute(m,q+""),q)
}return f&&"get"in f&&d&&null!==(j=f.get(b,m))?j:(j=b.getAttribute(m),null===j?c:j)
}
},removeAttr:function(b,m){
var c,d,j,f,t=0;
if(m&&1===b.nodeType)for(d=m.split(fa);
t<d.length;
t++)(j=d[t])&&(c=e.propFix[j]||j,f=Nb.test(j),f||e.attr(b,j,""),b.removeAttribute(Ob?j:c),f&&c in b&&(b[c]=!1))
},attrHooks:{
type:{
set:function(b,m){
if(Pc.test(b.nodeName)&&b.parentNode)e.error("type property can't be changed");

else if(!e.support.radioValue&&"radio"===m&&e.nodeName(b,"input")){
var c=b.value;
return b.setAttribute("type",m),c&&(b.value=c),m
}
}
},value:{
get:function(b,m){
return ba&&e.nodeName(b,"button")?ba.get(b,m):m in b?b.value:null
},set:function(b,m,c){
if(ba&&e.nodeName(b,"button"))return ba.set(b,m,c);
b.value=m
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",
usemap:"useMap",frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,m,q){
var d,j,f,t=b.nodeType;
if(b&&!(3===t||8===t||2===t))return f=1!==t||!e.isXMLDoc(b),f&&(m=e.propFix[m]||m,j=e.propHooks[m]),q!==c?j&&"set"in j&&(d=j.set(b,q,m))!==c?d:b[m]=q:j&&"get"in j&&null!==(d=j.get(b,m))?d:b[m]
},propHooks:{
tabIndex:{
get:function(b){
var m=b.getAttributeNode("tabindex");
return m&&m.specified?parseInt(m.value,10):Qc.test(b.nodeName)||Rc.test(b.nodeName)&&b.href?0:c
}
}
}
});
Kb={
get:function(b,
m){
var q,d=e.prop(b,m);
return!0===d||"boolean"!=typeof d&&(q=b.getAttributeNode(m))&&!1!==q.nodeValue?m.toLowerCase():c
},set:function(b,m,c){
var d;
return!1===m?e.removeAttr(b,c):(d=e.propFix[c]||c,d in b&&(b[d]=!0),b.setAttribute(c,c.toLowerCase())),c
}
};
Ob||(Lb={
name:!0,id:!0,coords:!0
},ba=e.valHooks.button={
get:function(b,m){
var q;
return q=b.getAttributeNode(m),q&&(Lb[m]?""!==q.value:q.specified)?q.value:c
},set:function(b,m,c){
var e=b.getAttributeNode(c);
return e||(e=B.createAttribute(c),b.setAttributeNode(e)),
e.value=m+""
}
},e.each(["width","height"],function(b,m){
e.attrHooks[m]=e.extend(e.attrHooks[m],{
set:function(b,l){
if(""===l)return b.setAttribute(m,"auto"),l
}
})
}),e.attrHooks.contenteditable={
get:ba.get,set:function(b,m,c){
""===m&&(m="false");
ba.set(b,m,c)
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
var db=/^(?:textarea|input|select)$/i,Pb=/^([^\.]*|)(?:\.(.+)|)$/,Sc=/(?:^|\s)hover(\.\S+|)\b/,Tc=/^key/,Uc=/^(?:mouse|contextmenu)|click/,Qb=/^(?:focusinfocus|focusoutblur)$/,Rb=function(b){
return e.event.special.hover?b:b.replace(Sc,"mouseenter$1 mouseleave$1")
};
e.event={
add:function(b,m,q,d,j){
var f,t,g,p,u,n,r,x,s;
if(!(3===b.nodeType||8===b.nodeType||!m||!q||!(f=e._data(b)))){
q.handler&&(r=q,q=r.handler,j=r.selector);

q.guid||(q.guid=e.guid++);
(g=f.events)||(f.events=g={

});
(t=f.handle)||(f.handle=t=function(b){
return"undefined"!=typeof e&&(!b||e.event.triggered!==b.type)?e.event.dispatch.apply(t.elem,arguments):c
},t.elem=b);
m=e.trim(Rb(m)).split(" ");
for(f=0;
f<m.length;
f++){
p=Pb.exec(m[f])||[];
u=p[1];
n=(p[2]||"").split(".").sort();
s=e.event.special[u]||{

};
u=(j?s.delegateType:s.bindType)||u;
s=e.event.special[u]||{

};
p=e.extend({
type:u,origType:p[1],data:d,handler:q,guid:q.guid,selector:j,needsContext:j&&e.expr.match.needsContext.test(j),
namespace:n.join(".")
},r);
x=g[u];
if(!x&&(x=g[u]=[],x.delegateCount=0,!s.setup||!1===s.setup.call(b,d,n,t)))b.addEventListener?b.addEventListener(u,t,!1):b.attachEvent&&b.attachEvent("on"+u,t);
s.add&&(s.add.call(b,p),p.handler.guid||(p.handler.guid=q.guid));
j?x.splice(x.delegateCount++,0,p):x.push(p);
e.event.global[u]=!0
}b=null
}
},global:{

},remove:function(b,m,c,d,j){
var f,t,g,p,u,n,r,x,s,C,v=e.hasData(b)&&e._data(b);
if(v&&(r=v.events)){
m=e.trim(Rb(m||"")).split(" ");
for(f=0;
f<m.length;
f++)if(t=Pb.exec(m[f])||
[],g=p=t[1],t=t[2],g){
x=e.event.special[g]||{

};
g=(d?x.delegateType:x.bindType)||g;
s=r[g]||[];
u=s.length;
t=t?RegExp("(^|\\.)"+t.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(n=0;
n<s.length;
n++)C=s[n],(j||p===C.origType)&&(!c||c.guid===C.guid)&&(!t||t.test(C.namespace))&&(!d||d===C.selector||"**"===d&&C.selector)&&(s.splice(n--,1),C.selector&&s.delegateCount--,x.remove&&x.remove.call(b,C));
0===s.length&&u!==s.length&&((!x.teardown||!1===x.teardown.call(b,t,v.handle))&&e.removeEvent(b,
g,v.handle),delete r[g])
}else for(g in r)e.event.remove(b,g+m[f],c,d,!0);
e.isEmptyObject(r)&&(delete v.handle,e.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(l,m,q,d){
if(!q||3!==q.nodeType&&8!==q.nodeType){
var j,f,t,g,p,u,n,r=l.type||l;
g=[];
if(!Qb.test(r+e.event.triggered)&&(0<=r.indexOf("!")&&(r=r.slice(0,-1),j=!0),0<=r.indexOf(".")&&(g=r.split("."),r=g.shift(),g.sort()),q&&!e.event.customEvent[r]||e.event.global[r]))if(l="object"==typeof l?l[e.expando]?
l:new e.Event(r,l):new e.Event(r),l.type=r,l.isTrigger=!0,l.exclusive=j,l.namespace=g.join("."),l.namespace_re=l.namespace?RegExp("(^|\\.)"+g.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,g=0>r.indexOf(":")?"on"+r:"",q){
if(l.result=c,l.target||(l.target=q),m=null!=m?e.makeArray(m):[],m.unshift(l),p=e.event.special[r]||{

},!(p.trigger&&!1===p.trigger.apply(q,m))){
n=[[q,p.bindType||r]];
if(!d&&!p.noBubble&&!e.isWindow(q)){
f=p.delegateType||r;
j=Qb.test(f+r)?q:q.parentNode;
for(t=q;
j;
j=j.parentNode)n.push([j,f]),
t=j;
t===(q.ownerDocument||B)&&n.push([t.defaultView||t.parentWindow||b,f])
}for(f=0;
f<n.length&&!l.isPropagationStopped();
f++)j=n[f][0],l.type=n[f][1],(u=(e._data(j,"events")||{

})[l.type]&&e._data(j,"handle"))&&u.apply(j,m),(u=g&&j[g])&&e.acceptData(j)&&u.apply&&!1===u.apply(j,m)&&l.preventDefault();
return l.type=r,!d&&!l.isDefaultPrevented()&&(!p._default||!1===p._default.apply(q.ownerDocument,m))&&("click"!==r||!e.nodeName(q,"a"))&&e.acceptData(q)&&g&&q[r]&&("focus"!==r&&"blur"!==r||0!==l.target.offsetWidth)&&
!e.isWindow(q)&&(t=q[g],t&&(q[g]=null),e.event.triggered=r,q[r](),e.event.triggered=c,t&&(q[g]=t)),l.result
}
}else for(f in q=e.cache,q)q[f].events&&q[f].events[r]&&e.event.trigger(l,m,q[f].handle.elem,!0)
}
},dispatch:function(l){
l=e.event.fix(l||b.event);
var m,q,d,j,f,t,g=(e._data(this,"events")||{

})[l.type]||[],p=g.delegateCount,u=aa.call(arguments),n=!l.exclusive&&!l.namespace,r=e.event.special[l.type]||{

},x=[];
u[0]=l;
l.delegateTarget=this;
if(!(r.preDispatch&&!1===r.preDispatch.call(this,l))){
if(p&&
(!l.button||"click"!==l.type))for(q=l.target;
q!=this;
q=q.parentNode||this)if(!0!==q.disabled||"click"!==l.type){
j={

};
f=[];
for(m=0;
m<p;
m++)d=g[m],t=d.selector,j[t]===c&&(j[t]=d.needsContext?0<=e(t,this).index(q):e.find(t,this,null,[q]).length),j[t]&&f.push(d);
f.length&&x.push({
elem:q,matches:f
})
}g.length>p&&x.push({
elem:this,matches:g.slice(p)
});
for(m=0;
m<x.length&&!l.isPropagationStopped();
m++){
j=x[m];
l.currentTarget=j.elem;
for(q=0;
q<j.matches.length&&!l.isImmediatePropagationStopped();
q++)if(d=j.matches[q],
n||!l.namespace&&!d.namespace||l.namespace_re&&l.namespace_re.test(d.namespace))l.data=d.data,l.handleObj=d,d=((e.event.special[d.origType]||{

}).handle||d.handler).apply(j.elem,u),d!==c&&(l.result=d,!1===d&&(l.preventDefault(),l.stopPropagation()))
}return r.postDispatch&&r.postDispatch.call(this,l),l.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,c){
return null==b.which&&(b.which=null!=c.charCode?c.charCode:c.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,m){
var e,d,j,f=m.button,t=m.fromElement;
return null==b.pageX&&null!=m.clientX&&(e=b.target.ownerDocument||B,d=e.documentElement,j=e.body,b.pageX=m.clientX+(d&&d.scrollLeft||j&&j.scrollLeft||0)-(d&&d.clientLeft||
j&&j.clientLeft||0),b.pageY=m.clientY+(d&&d.scrollTop||j&&j.scrollTop||0)-(d&&d.clientTop||j&&j.clientTop||0)),!b.relatedTarget&&t&&(b.relatedTarget=t===b.target?m.toElement:t),!b.which&&f!==c&&(b.which=f&1?1:f&2?3:f&4?2:0),b
}
},fix:function(b){
if(b[e.expando])return b;
var c,d,j=b,f=e.event.fixHooks[b.type]||{

},g=f.props?this.props.concat(f.props):this.props;
b=e.Event(j);
for(c=g.length;
c;
)d=g[--c],b[d]=j[d];
return b.target||(b.target=j.srcElement||B),3===b.target.nodeType&&(b.target=b.target.parentNode),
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
e.removeEvent=B.removeEventListener?function(b,c,d){
b.removeEventListener&&b.removeEventListener(c,d,!1)
}:function(b,c,d){
c="on"+c;
b.detachEvent&&("undefined"==typeof b[c]&&(b[c]=null),b.detachEvent(c,d))
};
e.Event=function(b,c){
if(this instanceof e.Event)b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?n:g):this.type=b,c&&e.extend(this,c),this.timeStamp=b&&b.timeStamp||e.now(),
this[e.expando]=!0;
else return new e.Event(b,c)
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
},function(b,c){
e.event.special[b]={
delegateType:c,bindType:c,handle:function(b){
var l,d=b.relatedTarget,j=b.handleObj;
if(!d||d!==this&&!e.contains(this,d))b.type=j.origType,l=j.handler.apply(this,arguments),b.type=c;
return l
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
0===d++&&B.addEventListener(b,j,!0)
},teardown:function(){
0===--d&&B.removeEventListener(b,j,!0)
}
}
});
e.fn.extend({
on:function(b,m,d,j,f){
var z,t;
if("object"==typeof b){
"string"!=typeof m&&(d=d||m,m=c);
for(t in b)this.on(t,m,d,b[t],f);
return this
}null==d&&null==j?(j=m,d=m=c):null==j&&("string"==typeof m?(j=d,d=c):(j=d,d=m,m=c));
if(!1===j)j=g;
else if(!j)return this;
return 1===f&&(z=j,j=function(b){
return e().off(b),z.apply(this,arguments)
},j.guid=z.guid||(z.guid=e.guid++)),this.each(function(){
e.event.add(this,
b,j,d,m)
})
},one:function(b,c,d,e){
return this.on(b,c,d,e,1)
},off:function(b,m,d){
var j,f;
if(b&&b.preventDefault&&b.handleObj)return j=b.handleObj,e(b.delegateTarget).off(j.namespace?j.origType+"."+j.namespace:j.origType,j.selector,j.handler),this;
if("object"==typeof b){
for(f in b)this.off(f,m,b[f]);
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
b.guid||e.guid++,j=0,f=function(d){
var q=(e._data(this,"lastToggle"+b.guid)||0)%j;
return e._data(this,"lastToggle"+b.guid,q+1),d.preventDefault(),c[q].apply(this,arguments)||!1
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
e.fn[c]=function(b,l){
return null==l&&(l=b,b=null),0<arguments.length?this.on(c,null,b,l):this.trigger(c)
};
Tc.test(c)&&(e.event.fixHooks[c]=e.event.keyHooks);
Uc.test(c)&&(e.event.fixHooks[c]=e.event.mouseHooks)
});
var Vc=b,F=function(b,c,d,e){
d=d||[];
c=c||W;
var j,f,t,g,p=c.nodeType;
if(!b||"string"!=typeof b)return d;
if(1!==p&&9!==p)return[];
t=Ka(c);
if(!t&&!e&&(j=Wc.exec(b)))if(g=j[1])if(9===p){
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
return X(function(c){
return c=
+c,X(function(d,e){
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
var d,e,j,f,t,g,p;
if(t=Vb[H][b])return c?0:t.slice(0);
t=b;
g=[];
for(p=K.preFilter;
t;
){
if(!d||(e=Xc.exec(t)))e&&(t=t.slice(e[0].length)),g.push(j=[]);
d=!1;
if(e=Yc.exec(t))j.push(d=new Wb(e.shift())),t=t.slice(d.length),d.type=e[0].replace(La," ");
for(f in K.filter)(e=Na[f].exec(t))&&
(!p[f]||(e=p[f](e,W,!0)))&&(j.push(d=new Wb(e.shift())),t=t.slice(d.length),d.type=f,d.matches=e);
if(!d)break
}return c?t.length:t?F.error(b):Vb(b,g).slice(0)
},gb=function(b,c,d){
var e=c.dir,j=d&&"parentNode"===c.dir,f=Zc++;
return c.first?function(c,m,d){
for(;
c=c[e];
)if(j||1===c.nodeType)return b(c,m,d)
}:function(c,m,d){
if(d)for(;
c=c[e];
){
if((j||1===c.nodeType)&&b(c,m,d))return c
}else for(var q,g=wa+" "+f+" ",p=g+fb;
c=c[e];
)if(j||1===c.nodeType){
if((q=c[H])===p)return c.sizset;
if("string"==typeof q&&
0===q.indexOf(g)){
if(c.sizset)return c
}else{
c[H]=p;
if(b(c,m,d))return c.sizset=!0,c;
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
for(var f,t=[],g=0,p=b.length,u=null!=c;
g<p;
g++)if(f=b[g])if(!d||d(f,e,j))t.push(f),u&&c.push(g);
return t
},ib=function(b,c,d,e,j,f){
return e&&!e[H]&&(e=ib(e)),j&&!j[H]&&(j=ib(j,f)),X(function(f,g,p,z){
if(!f||!j){
var u,r,n=[],x=[],s=g.length;
if(!(r=f)){
r=c||"*";
var C=
p.nodeType?[p]:p,v=[];
u=0;
for(var y=C.length;
u<y;
u++)F(r,C[u],v,f);
r=v
}C=b&&(f||!c)?Pa(r,n,b,p,z):r;
v=d?j||(f?b:s||e)?[]:g:C;
d&&d(C,v,p,z);
if(e){
r=Pa(v,x);
e(r,[],p,z);
for(p=r.length;
p--;
)if(u=r[p])v[x[p]]=!(C[x[p]]=u)
}if(f)for(p=b&&v.length;
p--;
){
if(u=v[p])f[n[p]]=!(g[n[p]]=u)
}else v=Pa(v===g?v.splice(s,v.length):v),j?j(null,g,v,z):oa.apply(g,v)
}
})
},jb=function(b){
var c,d,e,j=b.length,f=K.relative[b[0].type];
d=f||K.relative[" "];
for(var g=f?1:0,p=gb(function(b){
return b===c
},d,!0),u=gb(function(b){
return-1<
Xb.call(c,b)
},d,!0),r=[function(b,l,d){
return!f&&(d||l!==Qa)||((c=l).nodeType?p(b,l,d):u(b,l,d))
}];
g<j;
g++)if(d=K.relative[b[g].type])r=[gb(hb(r),d)];
else{
d=K.filter[b[g].type].apply(null,b[g].matches);
if(d[H]){
for(e=++g;
e<j&&!K.relative[b[e].type];
e++);
return ib(1<g&&hb(r),1<g&&b.slice(0,g-1).join("").replace(La,"$1"),d,g<e&&jb(b.slice(g,e)),e<j&&jb(b=b.slice(e)),e<j&&b.join(""))
}r.push(d)
}return hb(r)
},eb=function(b,c,d,e,j){
var f,g,p,u,r=Oa(b);
if(!e&&1===r.length){
g=r[0]=r[0].slice(0);
if(2<g.length&&
"ID"===(p=g[0]).type&&9===c.nodeType&&!j&&K.relative[g[1].type]){
c=K.find.ID(p.matches[0].replace(ja,""),c,j)[0];
if(!c)return d;
b=b.slice(g.shift().length)
}for(f=Na.POS.test(b)?-1:g.length-1;
0<=f;
f--){
p=g[f];
if(K.relative[u=p.type])break;
if(u=K.find[u])if(e=u(p.matches[0].replace(ja,""),kb.test(g[0].type)&&c.parentNode||c,j)){
g.splice(f,1);
b=e.length&&g.join("");
if(!b)return oa.apply(d,pa.call(e,0)),d;
break
}
}
}return lb(b,r)(e,c,j,d,kb.test(b)),d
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
}F.matches=function(b,c){
return F(b,null,null,c)
};
F.matchesSelector=function(b,c){
return 0<F(c,null,null,[b]).length
};
Ra=F.getText=function(b){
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
Ka=F.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Sb=F.contains=V.contains?function(b,c){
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
F.attr=function(b,c){
var d,e=Ka(b);
return e||(c=c.toLowerCase()),(d=K.attrHandle[c])?d(b):e||fd?b.getAttribute(c):(d=b.getAttributeNode(c),d?"boolean"==typeof b[c]?b[c]?c:null:d.specified?d.value:null:null)
};
K=F.selectors={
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
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||F.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&F.error(b[0]),b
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
e=F.attr(e,b);
return null==e?"!="===c:c?(e+="","="===
c?e===d:"!="===c?e!==d:"^="===c?d&&0===e.indexOf(d):"*="===c?d&&-1<e.indexOf(d):"$="===c?d&&e.substr(e.length-d.length)===d:"~="===c?-1<(" "+e+" ").indexOf(d):"|="===c?e===d||e.substr(0,d.length+1)===d+"-":!1):!0
}
},CHILD:function(b,c,d,e){
return"nth"===b?function(b){
var c,l;
c=b.parentNode;
if(1===d&&0===e)return!0;
if(c){
l=0;
for(c=c.firstChild;
c&&!(1===c.nodeType&&(l++,b===c));
c=c.nextSibling);

}return l-=e,l===d||0===l%d&&0<=l/d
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
var d,e=K.pseudos[b]||K.setFilters[b.toLowerCase()]||F.error("unsupported pseudo: "+b);
return e[H]?e(c):1<e.length?(d=[b,b,"",c],K.setFilters.hasOwnProperty(b.toLowerCase())?X(function(b,l){
for(var d,j=e(b,c),q=j.length;
q--;
)d=Xb.call(b,j[q]),b[d]=!(l[d]=j[q])
}):function(b){
return e(b,0,d)
}):e
}
},pseudos:{
not:X(function(b){
var c=[],d=[],e=lb(b.replace(La,"$1"));

return e[H]?X(function(b,c,l,d){
d=e(b,null,d,[]);
for(var m=b.length;
m--;
)if(l=d[m])b[m]=!(c[m]=l)
}):function(b,l,j){
return c[0]=b,e(c,null,j,d),!d.pop()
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
F.uniqueSort=function(b){
var c,d=1;
xa=Zb;
b.sort(nb);
if(xa)for(;
c=b[d];
d++)c===b[d-1]&&b.splice(d--,1);

return b
};
F.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
lb=F.compile=function(b,c){
var d,e=[],j=[],f=ac[H][b];
if(!f){
c||(c=Oa(b));
for(d=c.length;
d--;
)f=jb(c[d]),f[H]?e.push(f):j.push(f);
var g=0<e.length,p=0<j.length,u=function(b,c,d,l,m){
var q,f,r=[],z=0,n="0",x=b&&[],s=null!=m,v=Qa,C=b||p&&K.find.TAG("*",m&&c.parentNode||c),y=wa+=null==v?1:Math.E;
for(s&&(Qa=c!==W&&c,fb=u.el);
null!=(m=C[n]);
n++){
if(p&&m){
for(q=0;
f=j[q];
q++)if(f(m,c,d)){
l.push(m);
break
}s&&(wa=y,fb=
++u.el)
}g&&((m=!f&&m)&&z--,b&&x.push(m))
}z+=n;
if(g&&n!==z){
for(q=0;
f=e[q];
q++)f(x,r,c,d);
if(b){
if(0<z)for(;
n--;
)!x[n]&&!r[n]&&(r[n]=$c.call(l));
r=Pa(r)
}oa.apply(l,r);
s&&!b&&0<r.length&&1<z+e.length&&F.uniqueSort(l)
}return s&&(wa=y,Qa=v),x
};
d=(u.el=0,g?X(u):u);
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
eb=function(b,c,d,e,j){
if(!e&&!j&&(!Z||!Z.test(b))){
var f,g,p=!0,u=H;
g=c;
f=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
f=Oa(b);
(p=c.getAttribute("id"))?u=p.replace(id,"\\$&"):c.setAttribute("id",u);
u="[id='"+u+"'] ";
for(g=f.length;
g--;
)f[g]=u+f[g].join("");
g=kb.test(b)&&c.parentNode||c;
f=f.join(",")
}if(f)try{
return oa.apply(d,pa.call(g.querySelectorAll(f),0)),d
}catch(r){

}finally{
p||c.removeAttribute("id")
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
}),Sa=RegExp(Sa.join("|")),F.matchesSelector=function(b,c){
c=c.replace(jd,"='$1']");
if(!Ka(b)&&!Sa.test(c)&&(!Z||!Z.test(c)))try{
var d=Ta.call(b,c);
if(d||cc||b.document&&11!==b.document.nodeType)return d
}catch(e){

}return 0<F(c,null,null,[b]).length
})
}K.pseudos.nth=K.pseudos.eq;
K.filters=Yb.prototype=K.pseudos;
K.setFilters=new Yb;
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
var c,d,j,f,g,p,u=this;
if("string"!=typeof b)return e(b).filter(function(){
c=0;
for(d=u.length;
c<d;
c++)if(e.contains(u[c],this))return!0
});
p=this.pushStack("","find",b);
c=0;
for(d=this.length;
c<d;
c++)if(j=p.length,e.find(b,this[c],p),0<c)for(f=j;
f<p.length;
f++)for(g=
0;
g<j;
g++)if(p[g]===p[f]){
p.splice(f--,1);
break
}return p
},has:function(b){
var c,d=e(b,this),j=d.length;
return this.filter(function(){
for(c=0;
c<j;
c++)if(e.contains(this,d[c]))return!0
})
},not:function(b){
return this.pushStack(r(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(r(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?dc.test(b)?0<=e(b,this.context).index(this[0]):0<e.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,j=0,f=this.length,
g=[],p=dc.test(b)||"string"!=typeof b?e(b,c||this.context):0;
j<f;
j++)for(d=this[j];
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
[b]:b),j=e.merge(this.get(),d);
return this.pushStack(s(d[0])||s(j[0])?j:e.unique(j))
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
return y(b,"nextSibling")
},prev:function(b){
return y(b,"previousSibling")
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
}>\s*$/g,U={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},hc=x(B),sb=hc.appendChild(B.createElement("div"));
U.optgroup=
U.option;
U.tbody=U.tfoot=U.colgroup=U.caption=U.thead;
U.th=U.td;
e.support.htmlSerialize||(U._default=[1,"X<div>","</div>"]);
e.fn.extend({
text:function(b){
return e.access(this,function(b){
return b===c?e.text(this):this.empty().append((this[0]&&this[0].ownerDocument||B).createTextNode(b))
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
if(!s(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this)
});
if(arguments.length){
var b=e.clean(arguments);
return this.pushStack(e.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!s(this[0]))return this.domManip(arguments,!1,function(b){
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

},l=0,j=this.length;
if(b===c)return 1===d.nodeType?d.innerHTML.replace(nd,""):c;
if("string"==typeof b&&!qd.test(b)&&(e.support.htmlSerialize||!rb.test(b))&&(e.support.leadingWhitespace||!qb.test(b))&&
!U[(fc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(ec,"<$1></$2>");
try{
for(;
l<j;
l++)d=this[l]||{

},1===d.nodeType&&(e.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(f){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return s(this[0])?this.length?this.pushStack(e(e.isFunction(b)?b():b),"replaceWith",b):this:e.isFunction(b)?this.each(function(c){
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
var f,g,p,t=0,u=b[0],r=[],n=this.length;
if(!e.support.checkClone&&1<n&&"string"==typeof u&&gc.test(u))return this.each(function(){
e(this).domManip(b,d,j)
});
if(e.isFunction(u))return this.each(function(f){
var g=e(this);
b[0]=u.call(this,f,d?g.html():c);
g.domManip(b,d,j)
});
if(this[0]){
f=e.buildFragment(b,this,r);
p=f.fragment;

g=p.firstChild;
1===p.childNodes.length&&(p=g);
if(g){
d=d&&e.nodeName(g,"tr");
for(f=f.cacheable||n-1;
t<n;
t++)j.call(d&&e.nodeName(this[t],"table")?this[t].getElementsByTagName("tbody")[0]||this[t].appendChild(this[t].ownerDocument.createElement("tbody")):this[t],t===f?p:e.clone(p,!0,!0))
}p=g=null;
r.length&&e.each(r,function(b,c){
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
var f,g,p,t=b[0];
return d=d||B,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof t&&512>t.length&&d===B&&"<"===t.charAt(0)&&!rd.test(t)&&(e.support.checkClone||!gc.test(t))&&(e.support.html5Clone||!rb.test(t))&&(g=!0,f=e.fragments[t],p=f!==c),f||(f=d.createDocumentFragment(),e.clean(b,d,f,j),g&&(e.fragments[t]=p&&f)),{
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
var p=d.length;
j=1===this.length&&this[0].parentNode;
if((null==j||j&&11===j.nodeType&&1===j.childNodes.length)&&1===p)return d[c](this[0]),this;
for(;
f<p;
f++)j=(0<f?this.clone(!0):this).get(),e(d[f])[c](j),g=g.concat(j);
return this.pushStack(g,b,d.selector)
}
});
e.extend({
clone:function(b,c,d){
var f,g,u,t;
e.support.html5Clone||e.isXMLDoc(b)||!rb.test("<"+b.nodeName+
">")?t=b.cloneNode(!0):(sb.innerHTML=b.outerHTML,sb.removeChild(t=sb.firstChild));
if((!e.support.noCloneEvent||!e.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!e.isXMLDoc(b)){
j(b,t);
f=p(b);
g=p(t);
for(u=0;
f[u];
++u)g[u]&&j(f[u],g[u])
}if(c&&(v(b,t),d)){
f=p(b);
g=p(t);
for(u=0;
f[u];
++u)v(f[u],g[u])
}return t
},clean:function(b,c,d,j){
var f,g,p,r,n,s,v,C=c===B&&hc,y=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=B;
for(f=0;
null!=(p=b[f]);
f++)if("number"==typeof p&&(p+=""),p){
if("string"==
typeof p)if(pd.test(p)){
C=C||x(c);
s=c.createElement("div");
C.appendChild(s);
p=p.replace(ec,"<$1></$2>");
g=(fc.exec(p)||["",""])[1].toLowerCase();
r=U[g]||U._default;
n=r[0];
for(s.innerHTML=r[1]+p+r[2];
n--;
)s=s.lastChild;
if(!e.support.tbody){
n=od.test(p);
r="table"===g&&!n?s.firstChild&&s.firstChild.childNodes:"<table>"===r[1]&&!n?s.childNodes:[];
for(g=r.length-1;
0<=g;
--g)e.nodeName(r[g],"tbody")&&!r[g].childNodes.length&&r[g].parentNode.removeChild(r[g])
}!e.support.leadingWhitespace&&qb.test(p)&&s.insertBefore(c.createTextNode(qb.exec(p)[0]),
s.firstChild);
p=s.childNodes;
s.parentNode.removeChild(s)
}else p=c.createTextNode(p);
p.nodeType?y.push(p):e.merge(y,p)
}s&&(p=s=C=null);
if(!e.support.appendChecked)for(f=0;
null!=(p=y[f]);
f++)e.nodeName(p,"input")?u(p):"undefined"!=typeof p.getElementsByTagName&&e.grep(p.getElementsByTagName("input"),u);
if(d){
b=function(b){
if(!b.type||sd.test(b.type))return j?j.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(f=0;
null!=(p=y[f]);
f++)if(!e.nodeName(p,"script")||!b(p))d.appendChild(p),
"undefined"!=typeof p.getElementsByTagName&&(v=e.grep(e.merge([],p.getElementsByTagName("script")),b),y.splice.apply(y,[f+1,0].concat(v)),f+=v.length)
}return y
},cleanData:function(b,c){
for(var d,j,f,g,p=0,u=e.expando,r=e.cache,n=e.support.deleteExpando,x=e.event.special;
null!=(f=b[p]);
p++)if(c||e.acceptData(f))if(d=(j=f[u])&&r[j]){
if(d.events)for(g in d.events)x[g]?e.event.remove(f,g):e.removeEvent(f,g,d.handle);
r[j]&&(delete r[j],n?delete f[u]:f.removeAttribute?f.removeAttribute(u):f[u]=null,e.deletedIds.push(j))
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
var c=b(B);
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
return e.access(this,function(b,d,l){
return l!==c?e.style(b,d,l):e.css(b,d)
},b,d,1<arguments.length)
},show:function(){
return E(this,!0)
},hide:function(){
return E(this)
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
},style:function(b,d,j,f){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var g,p,u,r=e.camelCase(d),n=b.style;
d=e.cssProps[r]||(e.cssProps[r]=C(n,r));
u=e.cssHooks[d]||e.cssHooks[r];
if(j===c)return u&&"get"in u&&(g=u.get(b,
!1,f))!==c?g:n[d];
p=typeof j;
"string"===p&&(g=xd.exec(j))&&(j=(g[1]+1)*g[2]+parseFloat(e.css(b,d)),p="number");
if(!(null==j||"number"===p&&isNaN(j)))if("number"===p&&!e.cssNumber[r]&&(j+="px"),!u||!("set"in u)||(j=u.set(b,j,f))!==c)try{
n[d]=j
}catch(x){

}
}
},css:function(b,d,j,f){
var g,p,u,r=e.camelCase(d);
return d=e.cssProps[r]||(e.cssProps[r]=C(b.style,r)),u=e.cssHooks[d]||e.cssHooks[r],u&&"get"in u&&(g=u.get(b,!0,f)),g===c&&(g=P(b,d)),"normal"===g&&d in jc&&(g=jc[d]),j||f!==c?(p=parseFloat(g),j||
e.isNumeric(p)?p||0:g):g
},swap:function(b,c,d){
var e,j={

};
for(e in c)j[e]=b.style[e],b.style[e]=c[e];
d=d.call(b);
for(e in c)b.style[e]=j[e];
return d
}
});
b.getComputedStyle?P=function(c,d){
var j,f,g,p,u=b.getComputedStyle(c,null),r=c.style;
return u&&(j=u[d],""===j&&!e.contains(c.ownerDocument,c)&&(j=e.style(c,d)),ya.test(j)&&ic.test(d)&&(f=r.width,g=r.minWidth,p=r.maxWidth,r.minWidth=r.maxWidth=r.width=j,j=u.width,r.width=f,r.minWidth=g,r.maxWidth=p)),j
}:B.documentElement.currentStyle&&(P=function(b,
c){
var d,e,j=b.currentStyle&&b.currentStyle[c],f=b.style;
return null==j&&f&&f[c]&&(j=f[c]),ya.test(j)&&!vd.test(c)&&(d=f.left,e=b.runtimeStyle&&b.runtimeStyle.left,e&&(b.runtimeStyle.left=b.currentStyle.left),f.left="fontSize"===c?"1em":j,j=f.pixelLeft+"px",f.left=d,e&&(b.runtimeStyle.left=e)),""===j?"auto":j
});
e.each(["height","width"],function(b,c){
e.cssHooks[c]={
get:function(b,d,j){
if(d)return 0===b.offsetWidth&&wd.test(P(b,"display"))?e.swap(b,yd,function(){
return G(b,c,j)
}):G(b,c,j)
},set:function(b,
d,j){
return D(b,d,j?Xa(b,c,j,e.support.boxSizing&&"border-box"===e.css(b,"boxSizing")):0)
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
if(c)return P(b,"marginRight")
})
}
});
!e.support.pixelPosition&&e.fn.position&&e.each(["top","left"],function(b,c){
e.cssHooks[c]={
get:function(b,d){
if(d){
var j=P(b,c);
return ya.test(j)?e(b).position()[c]+"px":j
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
var e="string"==typeof d?d.split(" "):[d],j={

};
for(d=0;
4>d;
d++)j[b+ea[d]+c]=e[d]||e[d-2]||e[0];
return j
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
var j,f=[],g=function(b,c){
c=e.isFunction(c)?c():null==c?"":c;
f[f.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=e.ajaxSettings&&e.ajaxSettings.traditional);
if(e.isArray(b)||b.jquery&&!e.isPlainObject(b))e.each(b,function(){
g(this.name,this.value)
});
else for(j in b)L(j,b[j],d,g);
return f.join("&").replace(Ad,"+")
};
var qa,ka,Dd=/#.*$/,Ed=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Fd=/^(?:GET|HEAD)$/,Gd=/^\/\//,lc=/\?/,Hd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Id=/([?&])_=[^&]*/,mc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,nc=e.fn.load,Za={

},oc={

},pc=["*/"]+["*"];
try{
ka=yc.href
}catch(Rd){
ka=B.createElement("a"),ka.href="",ka=ka.href
}qa=mc.exec(ka.toLowerCase())||[];
e.fn.load=function(b,d,j){
if("string"!=typeof b&&nc)return nc.apply(this,arguments);
if(!this.length)return this;
var f,g,p,u=this,r=b.indexOf(" ");
return 0<=r&&(f=b.slice(r,b.length),b=b.slice(0,r)),e.isFunction(d)?(j=d,d=c):d&&"object"==typeof d&&(g="POST"),e.ajax({
url:b,type:g,dataType:"html",
data:d,complete:function(b,c){
j&&u.each(j,p||[b.responseText,c,b])
}
}).done(function(b){
p=arguments;
u.html(f?e("<div>").append(b.replace(Hd,"")).find(f):b)
}),this
};
e.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
e.fn[c]=function(b){
return this.on(c,b)
}
});
e.each(["get","post"],function(b,d){
e[d]=function(b,j,f,l){
return e.isFunction(j)&&(l=l||f,f=j,j=c),e.ajax({
type:d,url:b,data:j,success:f,dataType:l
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
function j(b,d,l,m){
var p,q,n,s,z,E=d;
if(2!==G){
G=2;
r&&clearTimeout(r);
u=c;
g=m||"";
I.readyState=0<b?4:0;
if(l){
s=v;
m=I;
var T,Q,F,J,K=s.contents,L=s.dataTypes,O=s.responseFields;
for(Q in O)Q in l&&(m[O[Q]]=l[Q]);
for(;
"*"===L[0];
)L.shift(),
T===c&&(T=s.mimeType||m.getResponseHeader("content-type"));
if(T)for(Q in K)if(K[Q]&&K[Q].test(T)){
L.unshift(Q);
break
}if(L[0]in l)F=L[0];
else{
for(Q in l){
if(!L[0]||s.converters[Q+" "+L[0]]){
F=Q;
break
}J||(J=Q)
}F=F||J
}s=l=F?(F!==L[0]&&L.unshift(F),l[F]):void 0
}if(200<=b&&300>b||304===b)if(v.ifModified&&(z=I.getResponseHeader("Last-Modified"),z&&(e.lastModified[f]=z),z=I.getResponseHeader("Etag"),z&&(e.etag[f]=z)),304===b)E="notmodified",p=!0;
else{
var H;
a:{
p=v;
q=s;
var N,E=p.dataTypes.slice();
l=E[0];
T=
{

};
Q=0;
p.dataFilter&&(q=p.dataFilter(q,p.dataType));
if(E[1])for(H in p.converters)T[H.toLowerCase()]=p.converters[H];
for(;
n=E[++Q];
)if("*"!==n){
if("*"!==l&&l!==n){
H=T[l+" "+n]||T["* "+n];
if(!H)for(N in T)if(z=N.split(" "),z[1]===n&&(H=T[l+" "+z[0]]||T["* "+z[0]])){
!0===H?H=T[N]:!0!==T[N]&&(n=z[0],E.splice(Q--,0,n));
break
}if(!0!==H)if(H&&p["throws"])q=H(q);
else try{
q=H(q)
}catch(P){
H={
state:"parsererror",error:H?P:"No conversion from "+l+" to "+n
};
break a
}
}l=n
}H={
state:"success",data:q
}
}p=H;
E=p.state;

q=p.data;
n=p.error;
p=!n
}else if(n=E,!E||b)E="error",0>b&&(b=0);
I.status=b;
I.statusText=(d||E)+"";
p?M.resolveWith(C,[q,E,I]):M.rejectWith(C,[I,E,n]);
I.statusCode(B);
B=c;
x&&y.trigger("ajax"+(p?"Success":"Error"),[I,v,p?q:n]);
D.fireWith(C,[I,E]);
x&&(y.trigger("ajaxComplete",[I,v]),--e.active||e.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var f,g,p,u,r,n,x,s,v=e.ajaxSetup({

},d),C=v.context||v,y=C!==v&&(C.nodeType||C instanceof e)?e(C):e.event,M=e.Deferred(),D=e.Callbacks("once memory"),
B=v.statusCode||{

},E={

},F={

},G=0,J="canceled",I={
readyState:0,setRequestHeader:function(b,c){
if(!G){
var d=b.toLowerCase();
b=F[d]=F[d]||b;
E[b]=c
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
return G||(v.mimeType=b),this
},abort:function(b){
return b=b||J,u&&u.abort(b),j(0,b),this
}
};
M.promise(I);
I.success=I.done;

I.error=I.fail;
I.complete=D.add;
I.statusCode=function(b){
if(b){
var c;
if(2>G)for(c in b)B[c]=[B[c],b[c]];
else c=b[I.status],I.always(c)
}return this
};
v.url=((b||v.url)+"").replace(Dd,"").replace(Gd,qa[1]+"//");
v.dataTypes=e.trim(v.dataType||"*").toLowerCase().split(fa);
null==v.crossDomain&&(n=mc.exec(v.url.toLowerCase())||!1,v.crossDomain=n&&n.join(":")+(n[3]?"":"http:"===n[1]?80:443)!==qa.join(":")+(qa[3]?"":"http:"===qa[1]?80:443));
v.data&&v.processData&&"string"!=typeof v.data&&(v.data=e.param(v.data,
v.traditional));
na(Za,v,d,I);
if(2===G)return I;
x=v.global;
v.type=v.type.toUpperCase();
v.hasContent=!Fd.test(v.type);
x&&0===e.active++&&e.event.trigger("ajaxStart");
if(!v.hasContent&&(v.data&&(v.url+=(lc.test(v.url)?"&":"?")+v.data,delete v.data),f=v.url,!1===v.cache)){
n=e.now();
var K=v.url.replace(Id,"$1_="+n);
v.url=K+(K===v.url?(lc.test(v.url)?"&":"?")+"_="+n:"")
}(v.data&&v.hasContent&&!1!==v.contentType||d.contentType)&&I.setRequestHeader("Content-Type",v.contentType);
v.ifModified&&(f=f||v.url,
e.lastModified[f]&&I.setRequestHeader("If-Modified-Since",e.lastModified[f]),e.etag[f]&&I.setRequestHeader("If-None-Match",e.etag[f]));
I.setRequestHeader("Accept",v.dataTypes[0]&&v.accepts[v.dataTypes[0]]?v.accepts[v.dataTypes[0]]+("*"!==v.dataTypes[0]?", "+pc+";
 q=0.01":""):v.accepts["*"]);
for(s in v.headers)I.setRequestHeader(s,v.headers[s]);
if(!v.beforeSend||!1!==v.beforeSend.call(C,I,v)&&2!==G){
J="abort";
for(s in{
success:1,error:1,complete:1
})I[s](v[s]);
if(u=na(oc,v,d,I)){
I.readyState=1;
x&&y.trigger("ajaxSend",
[I,v]);
v.async&&0<v.timeout&&(r=setTimeout(function(){
I.abort("timeout")
},v.timeout));
try{
G=1,u.send(E,j)
}catch(L){
if(2>G)j(-1,L);
else throw L;

}
}else j(-1,"No Transport");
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
e.ajaxPrefilter("json jsonp",function(d,j,f){
var g,p,u,r=d.data,n=d.url,v=!1!==d.jsonp,s=v&&Va.test(n),
x=v&&!s&&"string"==typeof r&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Va.test(r);
if("jsonp"===d.dataTypes[0]||s||x)return g=d.jsonpCallback=e.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,p=b[g],s?d.url=n.replace(Va,"$1"+g):x?d.data=r.replace(Va,"$1"+g):v&&(d.url+=(Jd.test(n)?"&":"?")+d.jsonp+"="+g),d.converters["script json"]=function(){
return u||e.error(g+" was not called"),u[0]
},d.dataTypes[0]="json",b[g]=function(){
u=arguments
},f.always(function(){
b[g]=
p;
d[g]&&(d.jsonpCallback=j.jsonpCallback,qc.push(g));
u&&e.isFunction(p)&&p(u[0]);
u=p=c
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
B.head||B.getElementsByTagName("head")[0]||B.documentElement;
return{
send:function(j,f){
d=B.createElement("script");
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
var p,u,r=d.xhr();
d.username?r.open(d.type,d.url,d.async,d.username,d.password):r.open(d.type,d.url,d.async);
if(d.xhrFields)for(u in d.xhrFields)r[u]=
d.xhrFields[u];
d.mimeType&&r.overrideMimeType&&r.overrideMimeType(d.mimeType);
!d.crossDomain&&!f["X-Requested-With"]&&(f["X-Requested-With"]="XMLHttpRequest");
try{
for(u in f)r.setRequestHeader(u,f[u])
}catch(n){

}r.send(d.hasContent&&d.data||null);
j=function(b,f){
var q,u,n,v,s;
try{
if(j&&(f||4===r.readyState))if(j=c,p&&(r.onreadystatechange=e.noop,ub&&delete ra[p]),f)4!==r.readyState&&r.abort();
else{
q=r.status;
n=r.getAllResponseHeaders();
v={

};
(s=r.responseXML)&&s.documentElement&&(v.xml=s);
try{
v.text=
r.responseText
}catch(x){

}try{
u=r.statusText
}catch(C){
u=""
}!q&&d.isLocal&&!d.crossDomain?q=v.text?200:404:1223===q&&(q=204)
}
}catch(z){
f||g(-1,z)
}v&&g(q,u,v,n)
};
d.async?4===r.readyState?setTimeout(j,0):(p=++Ld,ub&&(ra||(ra={

},e(b).unload(ub)),ra[p]=j),r.onreadystatechange=j):j()
},abort:function(){
j&&j(0,1)
}
}
}
});
var Aa,Wa,Md=/^(?:toggle|show|hide)$/,Nd=RegExp("^(?:([-+])=|)("+Ea+")([a-z%]*)$","i"),Od=/queueHooks$/,Ba=[function(b,c,d){
var j,f,g,p,u,r,n=this,v=b.style,s={

},x=[],C=b.nodeType&&M(b);
d.queue||
(u=e._queueHooks(b,"fx"),null==u.unqueued&&(u.unqueued=0,r=u.empty.fire,u.empty.fire=function(){
u.unqueued||r()
}),u.unqueued++,n.always(function(){
n.always(function(){
u.unqueued--;
e.queue(b,"fx").length||u.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[v.overflow,v.overflowX,v.overflowY],"inline"===e.css(b,"display")&&"none"===e.css(b,"float")&&(!e.support.inlineBlockNeedsLayout||"inline"===O(b.nodeName)?v.display="inline-block":v.zoom=1));
d.overflow&&(v.overflow="hidden",
e.support.shrinkWrapBlocks||n.done(function(){
v.overflow=d.overflow[0];
v.overflowX=d.overflow[1];
v.overflowY=d.overflow[2]
}));
for(j in c)f=c[j],Md.exec(f)&&(delete c[j],f!==(C?"hide":"show")&&x.push(j));
if(f=x.length){
g=e._data(b,"fxshow")||e._data(b,"fxshow",{

});
C?e(b).show():n.done(function(){
e(b).hide()
});
n.done(function(){
var c;
e.removeData(b,"fxshow",!0);
for(c in s)e.style(b,c,s[c])
});
for(j=0;
j<f;
j++)c=x[j],p=n.createTween(c,C?g[c]:0),s[c]=g[c]||e.style(b,c),c in g||(g[c]=p.start,C&&(p.end=p.start,
p.start="width"===c||"height"===c?1:0))
}
}],ta={
"*":[function(b,c){
var d,j,f=this.createTween(b,c),g=Nd.exec(c),p=f.cur(),u=+p||0,r=1,n=20;
if(g){
d=+g[2];
j=g[3]||(e.cssNumber[b]?"":"px");
if("px"!==j&&u){
u=e.css(f.elem,b,!0)||d||1;
do r=r||".5",u/=r,e.style(f.elem,b,u+j);
while(r!==(r=f.cur()/p)&&1!==r&&--n)
}f.unit=j;
f.start=u;
f.end=g[1]?u+(g[1]+1)*d:d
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
e.Tween=R;
R.prototype={
constructor:R,init:function(b,c,d,j,f,g){
this.elem=b;
this.prop=d;
this.easing=f||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=j;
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
e.fn[c]=function(j,f,g){
return null==j||"boolean"==typeof j||!b&&e.isFunction(j)&&e.isFunction(f)?d.apply(this,arguments):this.animate(Ca(c,!0),j,f,g)
}
});
e.fn.extend({
fadeTo:function(b,c,d,e){
return this.filter(M).css("opacity",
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
var c=!0,d=null!=b&&b+"queueHooks",g=e.timers,p=e._data(this);
if(d)p[d]&&p[d].stop&&f(p[d]);
else for(d in p)p[d]&&
p[d].stop&&Od.test(d)&&f(p[d]);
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
var d,j,f,g,p,u,r,n={
top:0,left:0
},v=this[0],s=v&&v.ownerDocument;
if(s)return(j=s.body)===v?e.offset.bodyOffset(v):(d=s.documentElement,e.contains(d,v)?("undefined"!=typeof v.getBoundingClientRect&&(n=v.getBoundingClientRect()),f=Cb(s),g=d.clientTop||j.clientTop||0,p=d.clientLeft||j.clientLeft||0,u=f.pageYOffset||d.scrollTop,r=f.pageXOffset||d.scrollLeft,{
top:n.top+u-g,left:n.left+r-p
}):n)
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
var f=e(b),g=f.offset(),p=e.css(b,"top"),u=e.css(b,"left"),r={

},n={

},v,s;
("absolute"===j||"fixed"===j)&&-1<e.inArray("auto",[p,u])?(n=f.position(),v=n.top,s=n.left):(v=parseFloat(p)||0,s=parseFloat(u)||0);
e.isFunction(c)&&(c=c.call(b,d,g));
null!=
c.top&&(r.top=c.top-g.top+v);
null!=c.left&&(r.left=c.left-g.left+s);
"using"in c?c.using.call(b,r):f.css(r)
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
this.offsetParent||B.body;
b&&!rc.test(b.nodeName)&&"static"===e.css(b,"position");
)b=b.offsetParent;
return b||B.body
})
}
});
e.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,d){
var j=/Y/.test(d);
e.fn[b]=function(f){
return e.access(this,function(b,f,g){
var p=Cb(b);
if(g===c)return p?d in p?p[d]:p.document.documentElement[f]:b[f];
p?p.scrollTo(j?e(p).scrollLeft():g,j?g:e(p).scrollTop()):b[f]=g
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
var p=arguments.length&&(j||"boolean"!=typeof f),u=j||(!0===f||!0===g?"margin":"border");
return e.access(this,function(d,j,f){
var g;
return e.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(g=d.documentElement,Math.max(d.body["scroll"+b],g["scroll"+b],d.body["offset"+b],g["offset"+b],g["client"+b])):f===c?e.css(d,j,f,u):e.style(d,j,f,u)
},d,p?f:c,p,null)
}
})
});
b.jQuery=b.$=e;
"function"==typeof define&&define.amd&&define.amd.jQuery&&
define("jquery",[],function(){
return e
})
})(window);

var portraitMode=!1,mobilePortraitWidth=800,mobilePortraitHeight=600,mobileLandscapeWidth=800,mobileLandscapeHeight=600,mobileWidth=portraitMode?mobilePortraitWidth:mobileLandscapeWidth,mobileHeight=portraitMode?mobilePortraitHeight:mobileLandscapeHeight,desktopWidth=800,desktopHeight=600,w,h,multiplier,destW,destH,dynamicClickableEntityDivs={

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
console.log("get volume"+this.context.volume);
return this.context.volume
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
return this.context&&
"function"===typeof this.context.getVolume?this.context.getVolume():1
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
g++)if(f=c[g].e,c[g].m.length&&"object"===typeof c[g].m)for(var s=0,y=c[g].m.length;
s<y;
s++)if(d=c[g].m[s],""!==b.canPlayType(d)){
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
}catch(r){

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
function b(b,g,n,s){
try{
var y=window.XDomainRequest?new XDomainRequest:new XMLHttpRequest,r;
switch(b){
case "single-metric-write":r=c+"/metric/write/"+d+"/"+g+"/"+n;
break;
case "single-metric-read":r=c+"/metric/read/single/"+d+"/"+g;
break;
case "multi-metric-write":r=c+"/metric/write";
break;
case "multi-metric-read":r=c+"/metric/read/multi/"+d+"?"+g;
break;
case "leaderboard-read":r=c+"/leaderboard/read/"+d+"?"+g;
break;
case "leaderboard-write":break;
default:console.log("no mode found")
}y.onerror=
function(){
console.log(y.responseText)
};
y.onload=function(){
var b=JSON.parse(y.responseText);
s?(console.log("passing to callback ..."),s(b)):console.log(b)
};
window.XDomainRequest?y.open("GET",r):y.open("GET",r,!0);
y.send()
}catch(x){
console.log(x)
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
}catch(n){
console.log(n)
}
},Read:function(c,d,n){
var s="";
for(i=0;
i<c.length;
i++)s+="metric_name=",s+=c[i],i!=c.length-1&&(s+="&");
s+=n?"&rank_ascending=yes":"&rank_ascending=no";
console.log(s);
b("multi-metric-read",s,0,d)
}
};
MarketJS.Player={

};
MarketJS.Player.Read={
Leaderboard:function(b,g,n){
b=c+"/read/player/game/leaderboard/"+b+"/"+g+
"/"+d;
g={

};
try{
$.get(b,g,n,"json")
}catch(s){
console.log(s)
}
}
};
MarketJS.Login={
Basic:function(b,g){
var n={

};
n.game_key=d;
n.login_method="basic";
for(var s in b)n[s]=b[s];
console.log("login payload:",n);
try{
$.post(c+"/login",n,g)
}catch(y){
console.log(y)
}
}
};
MarketJS.Leaderboard={
Write:function(b,g,n,s){
var y={

};
y.game_key=d;
y.player_key=b;
y.metric_name=g;
y.metric_value=n;
y.cumulative=s?"true":"false";
try{
$.post(c+"/write/leaderboard",y,function(b){
console.log("Response: "+b)
})
}catch(r){
console.log(r)
}
},
Read:function(c,d,n,s){
c="metric_name="+c+(d?"&rank_ascending=yes":"&rank_ascending=no");
c+="&metric_count=";
c+=n;
b("leaderboard-read",c,0,s)
}
};
MarketJS.Platform={
Read:function(){
var b=/iPhone/i.test(navigator.userAgent),c=/iPad/i.test(navigator.userAgent),d=/android/i.test(navigator.userAgent),s=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(navigator.userAgent);
return b?"iPhone":c?"iPad":d?"Android":s?"WebView":"Web"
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
var c=y[b];
return"string"===typeof c?c:"\\u"+("0000"+b.charCodeAt(0).toString(16)).slice(-4)
})+'"':'"'+b+'"'
}function d(b,f){
var j,g,u,C,y=n,E,D=f[b];
D&&"object"===typeof D&&"function"===typeof D.toJSON&&(D=D.toJSON(b));
"function"===typeof r&&(D=r.call(f,b,D));
switch(typeof D){
case "string":return c(D);
case "number":return isFinite(D)?String(D):"null";
case "boolean":case "null":return String(D);

case "object":if(!D)return"null";
n+=s;
E=[];
if("[object Array]"===Object.prototype.toString.apply(D)){
C=D.length;
for(j=0;
j<C;
j+=1)E[j]=d(j,D)||"null";
u=0===E.length?"[]":n?"[\n"+n+E.join(",\n"+n)+"\n"+y+"]":"["+E.join(",")+"]";
n=y;
return u
}if(r&&"object"===typeof r){
C=r.length;
for(j=0;
j<C;
j+=1)g=r[j],"string"===typeof g&&(u=d(g,D))&&E.push(c(g)+(n?": ":":")+u)
}else for(g in D)Object.hasOwnProperty.call(D,g)&&(u=d(g,D))&&E.push(c(g)+(n?": ":":")+u);
u=0===E.length?"{

}":n?"{
\n"+n+E.join(",\n"+n)+"\n"+
y+"
}":"{
"+E.join(",")+"
}";
n=y;
return u
}
}"function"!==typeof Date.prototype.toJSON&&(Date.prototype.toJSON=function(){
return isFinite(this.valueOf())?this.getUTCFullYear()+"-"+b(this.getUTCMonth()+1)+"-"+b(this.getUTCDate())+"T"+b(this.getUTCHours())+":"+b(this.getUTCMinutes())+":"+b(this.getUTCSeconds())+"Z":null
},String.prototype.toJSON=Number.prototype.toJSON=Boolean.prototype.toJSON=function(){
return this.valueOf()
});
var f=/[\u0000\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,
g=/[\\\"\x00-\x1f\x7f-\x9f\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,n,s,y={
"\b":"\\b","\t":"\\t","\n":"\\n","\f":"\\f","\r":"\\r",'"':'\\"',"\\":"\\\\"
},r;
"function"!==typeof JSON.stringify&&(JSON.stringify=function(b,c,j){
var f;
s=n="";
if("number"===typeof j)for(f=0;
f<j;
f+=1)s+=" ";
else"string"===typeof j&&(s=j);
if((r=c)&&"function"!==typeof c&&("object"!==typeof c||"number"!==typeof c.length))throw Error("JSON.stringify");
return d("",{
"":b
})
});

"function"!==typeof JSON.parse&&(JSON.parse=function(b,c){
function d(b,f){
var g,p,r=b[f];
if(r&&"object"===typeof r)for(g in r)Object.hasOwnProperty.call(r,g)&&(p=d(r,g),void 0!==p?r[g]=p:delete r[g]);
return c.call(b,f,r)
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
var n="undefined"===typeof c.createGain?c.createGainNode():c.createGain();
n.gain.value=1;
n.connect(c.destination)
}var s=function(){
this._volume=1;
this._muted=!1;
this.usingWebAudio=d;
this.noAudio=f;
this._howls=[]
};
s.prototype={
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
var y=new s,s=null;
if(!f)var s=new Audio,r={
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
y._howls.push(this);
this.load()
};
x.prototype={
load:function(){
var d=this,g=null;
if(!f){
for(var u=0;
u<d._urls.length;
u++){
var n,s;
if(d._format)n=d._format;
else if(s=d._urls[u].toLowerCase().split("?")[0],n=
(n=s.match(/.+\.([^?]+)(\?|$)/))&&2<=n.length?n:s.match(/data\:audio\/([^?]+);
/))n=n[1];
else{
d.on("loaderror");
return
}if(r[n]){
g=d._urls[u];
break
}
}if(g){
d._src=g;
if(d._webAudio){
var x=g;
if(x in b)d._duration=b[x].duration,v(d);
else{
var D=new XMLHttpRequest;
D.open("GET",x,!0);
D.responseType="arraybuffer";
D.onload=function(){
c.decodeAudioData(D.response,function(c){
c&&(b[x]=c,v(d,c))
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
G.volume=y._muted?0:d._volume*y.volume();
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
g._inactiveNode(function(r){
r._sprite=d;
var n=0<r._pos?r._pos:g._sprite[d][0]/1E3,v=g._sprite[d][1]/1E3-r._pos,s=!(!g._loop&&!g._sprite[d][2]),x="string"===typeof f?f:
Math.round(Date.now()*Math.random())+"",G,O={
id:x,sprite:d,loop:s
};
G=setTimeout(function(){
!g._webAudio&&s&&g.stop(O.id,O.timer).play(d,O.id);
g._webAudio&&!s&&(g._nodeById(O.id).paused=!0,g._nodeById(O.id)._pos=0);
!g._webAudio&&!s&&g.stop(O.id,O.timer);
g.on("end",x)
},1E3*v);
g._onendTimer.push(G);
O.timer=g._onendTimer[g._onendTimer.length-1];
if(g._webAudio){
G=g._sprite[d][0]/1E3;
var L=g._sprite[d][1]/1E3;
r.id=x;
r.paused=!1;
G=[s,G,L];
L=g._nodeById(x);
L.bufferSource=c.createBufferSource();
L.bufferSource.buffer=
b[g._src];
L.bufferSource.connect(L.panner);
L.bufferSource.loop=G[0];
G[0]&&(L.bufferSource.loopStart=G[1],L.bufferSource.loopEnd=G[1]+G[2]);
L.bufferSource.playbackRate.value=g._rate;
g._playStart=c.currentTime;
r.gain.value=g._volume;
"undefined"===typeof r.bufferSource.start?r.bufferSource.noteGrainOn(0,n,v):r.bufferSource.start(0,n,v)
}else if(4===r.readyState)r.id=x,r.currentTime=n,r.muted=y._muted,r.volume=g._volume*y.volume(),setTimeout(function(){
r.play()
},0);
else{
g._clearEndTimer(G);
var za=d,na=
f,sa=function(){
g.play(za,na);
r.removeEventListener("canplaythrough",sa,!1)
};
r.addEventListener("canplaythrough",sa,!1);
return g
}g.on("play");
"function"===typeof f&&f(x);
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
b*y.volume());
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
var r=f?g._nodeById(f):g._activeNode();
r&&(g._pos3d=[b,c,d],r.panner.setPosition(b,c,d))
}
}else return g._pos3d;
return g
},fade:function(b,c,d,
f,g){
var r=this,n=Math.abs(b-c),v=b>c?"down":"up",n=n/0.01,s=d/n;
if(!r._loaded)return r.on("load",function(){
r.fade(b,c,d,f,g)
}),r;
r.volume(b,g);
for(var x=1;
x<=n;
x++)(function(){
var b=Math.round(1E3*(r._volume+("up"===v?0.01:-0.01)*x))/1E3;
setTimeout(function(){
r.volume(b,g);
b===c&&f&&f()
},s*x)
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
c=y._howls.indexOf(this);
null!==c&&0<=c&&y._howls.splice(c,1);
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
Howler:y,Howl:x
}
});
"undefined"!==typeof exports&&(exports.Howler=y,exports.Howl=x);
window.Howler=y;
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
var s=n.getContext("2d");
ig.System.SCALE.CRISP(n,s);
var y=ig.getVendorAttribute(s,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(s,"getImageDataHD");
var E=b.width/y,D=b.height/y;
n.width=Math.ceil(E);
n.height=Math.ceil(D);
s.drawImage(b,
0,0,E,D);
return 1===y?s.getImageData(c,d,f,g):s.getImageDataHD(c,d,f,g)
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
var j=function(){
g[n]&&(b.requestAnimationFrame(j,d),c())
};
b.requestAnimationFrame(j,d);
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
var n=!1,s=/xyz/.test(function(){
xyz
})?/\bparent\b/:
/.*/;
b.ig.Class=function(){

};
var y=function(b){
var c=this.prototype,d={

},f;
for(f in b)"function"==typeof b[f]&&"function"==typeof c[f]&&s.test(b[f])?(d[f]=c[f],c[f]=function(b,c){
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
for(var p in c)g[p]="function"==typeof c[p]&&"function"==typeof f[p]&&s.test(c[p])?function(b,c){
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
d.inject=y;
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
for(var n=g.getContext("2d"),s=n.getImageData(0,0,c,d),y=0;
y<d;
y++)for(var r=0;
r<c;
r++){
var x=4*(Math.floor(y/b)*this.width+Math.floor(r/b)),v=4*(y*c+r);
s.data[v]=f.data[x];
s.data[v+1]=f.data[x+1];
s.data[v+2]=f.data[x+2];
s.data[v+3]=f.data[x+3]
}n.putImageData(s,0,0);
this.data=
g
},draw:function(b,c,d,f,g,n){
if(this.loaded){
var s=ig.system.scale;
g=(g?g:this.width)*s;
n=(n?n:this.height)*s;
ig.system.context.drawImage(this.data,d?d*s:0,f?f*s:0,g,n,ig.system.getDrawPos(b),ig.system.getDrawPos(c),g,n);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,f,g,n,s){
g=g?g:f;
if(this.loaded&&!(f>this.width||g>this.height)){
var y=ig.system.scale,r=Math.floor(f*y),x=Math.floor(g*y),v=n?-1:1,j=s?-1:1;
if(n||s)ig.system.context.save(),ig.system.context.scale(v,j);
ig.system.context.drawImage(this.data,
Math.floor(d*f)%this.width*y,Math.floor(d*f/this.width)*g*y,r,x,ig.system.getDrawPos(b)*v-(n?r:0),ig.system.getDrawPos(c)*j-(s?x:0),r,x);
(n||s)&&ig.system.context.restore();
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
20<=c.data[n]?f++:10>=c.data[n]&&f&&(this.widthMap.push(f),this.indices.push(g-f),d++,f=0)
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
d&&(n.addEventListener("canplaythrough",function y(c){
n.removeEventListener("canplaythrough",y,!1);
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

ig.module("impact.sound-handler").defines(function(){
ig.SoundHandler=ig.Class.extend({
formats:{
ogg:".ogg",mp3:".mp3"
},jukebox:null,pausePosition:null,globalMute:!1,forceMuted:!1,muted:!1,bgmPlaying:!1,soundPlaying:!1,currentSoundPlaying:null,changeVolume:!1,soundBuffer:[],voSoundLoaded:[],sfxSoundLoaded:[],SOUNDID:{

},voSoundsToLoad:[],sfxSoundsToLoad:[{
name:"staticSound",path:"media/audio/play/static"
},{
name:"openingSound",path:"media/audio/opening/opening"
},{
name:"kittyopeningSound",path:"media/audio/opening/kittyopening"
},
{
name:"kick",path:"media/audio/game/kick"
},{
name:"crowd",path:"media/audio/game/crowd"
},{
name:"clap",path:"media/audio/game/clap"
},{
name:"boo",path:"media/audio/game/boo"
},{
name:"click",path:"media/audio/game/click"
}],debug:!1,init:function(){
ig.ua.mobile?(this.setupJukebox(),this.initSfx()):(this.initSfx(),this.setupDesktopMusic());
this.setupWindowHandler()
},allVoSoundLoaded:function(){
if(this.voSoundLoaded.length>=this.voSoundsToLoad.length){
this.debug&&console.log("Vo ready");
for(index=0;
index<
this.voSoundLoaded.length;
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
ig.ua.mobile?(this.pausePosition=this.jukebox.player.pause(),this.bgmPlaying=!1):(this.bgmPlaying=
!1,ig.music.pause())
},playBackgroundMusic:function(){
ig.ua.mobile?(this.pausePosition?this.jukebox.player.resume(this.pausePosition):this.jukebox.player.play(0,!0),this.bgmPlaying=!0):(this.bgmPlaying=!0,ig.music.play())
},playSound:function(b){
if((b=this[b])&&(!this.forceMuted||!this.muted)&&!b.isPlaying)this.soundBuffer.push(b),b.play()
},stopAllAndPlaySound:function(b){
this.stopAllSounds();
this.playSound(b)
},stopAllSounds:function(){
for(index=0;
index<this.soundBuffer.length;
index++)this.soundBuffer[index].isPlaying=
!1,this.soundBuffer.splice(0,1)[0].stop()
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
},focusBlurMute:function(){
this.forceMuted||
(this.stopBackgroundMusic(),Howler.mute())
},focusBlurUnmute:function(){
!this.forceMuted&&!1==this.changeVolume&&(this.playBackgroundMusic(),Howler.unmute())
},setForceMuted:function(b){
this.forceMuted=b
},mute:function(){
this._muteSounds();
ig.ua.mobile?this.jukebox&&this.jukebox.player.pause():ig.music.volume=0;
this.muted=!0
},unmute:function(){
this._unMuteSounds();
ig.ua.mobile?this.jukebox&&this.jukebox.player.resume():ig.music.volume=1;
this.muted=!1
},setupWindowHandler:function(){
"true"===getQueryVariable("webview")?
($(window).focus(function(){
ig.ua.mobile&&ig.game&&ig.game.resumeGame();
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
}.bind(this,
this.sfxSoundsToLoad[index].name);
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
ig.music.add("media/audio/game/bgm.*","bgm")
},setupJukebox:function(){
ig.ua.mobile&&(this.jukebox=new ig.Jukebox)
},
forceLoopBGM:function(){
!this.forceMuted&&this.jukebox&&this.jukebox.player&&(this.jukebox.player.getCurrentTime()||this.jukebox.player.resume(),this.jukebox.player.settings.spritemap.music&&this.jukebox.player.settings.spritemap.music.loop?this.jukebox.player.getCurrentTime()>=this.jukebox.player.settings.spritemap.music.end&&this.jukebox.player.resume(this.jukebox.player.settings.spritemap.music.start):this.jukebox.player.isPlaying&&this.jukebox.player.isPlaying.loop?this.jukebox.player.getCurrentTime()>=
this.jukebox.player.isPlaying.end&&this.jukebox.player.resume(this.jukebox.player.isPlaying.start):this.jukebox.player.backgroundMusic&&this.jukebox.player.backgroundMusic.loop&&this.jukebox.player.getCurrentTime()>=this.jukebox.player.backgroundMusic.end&&this.jukebox.player.resume(this.jukebox.player.backgroundMusic.start))
}
})
});
ig.baked=!0;

ig.module("impact.impact").requires("dom.ready","impact.loader","impact.system","impact.input","impact.sound","impact.sound-handler").defines(function(){
ig.main=function(b,c,d,f,g,n,s){
ig.system=new ig.System(b,d,f,g,n||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
ig.soundHandler=new ig.SoundHandler;
(new (s||ig.Loader)(c,ig.resources)).load()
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
for(var n in this.tiledef)n|0>this.lastSlope&&(this.lastSlope=n|0)
},trace:function(b,c,g,n,s,y){
var r={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},x=Math.ceil(Math.max(Math.abs(g),Math.abs(n))/this.tilesize);
if(1<x)for(var v=g/x,j=n/x,p=0;
p<x&&(v||j)&&!(this._traceStep(r,
b,c,v,j,s,y,g,n,p),b=r.pos.x,c=r.pos.y,r.collision.x&&(g=v=0),r.collision.y&&(n=j=0),r.collision.slope);
p++);
else this._traceStep(r,b,c,g,n,s,y,g,n,0);
return r
},_traceStep:function(b,c,g,n,s,y,r,x,v,j){
b.pos.x+=n;
b.pos.y+=s;
var p=0;
if(n){
var u=0<n?y:0,C=0>n?this.tilesize:0,p=Math.max(Math.floor(g/this.tilesize),0),M=Math.min(Math.ceil((g+r)/this.tilesize),this.height);
n=Math.floor((b.pos.x+u)/this.tilesize);
var E=Math.floor((c+u)/this.tilesize);
if(0<j||n==E||0>E||E>=this.width)E=-1;
if(0<=n&&n<this.width)for(var D=
p;
D<M&&!(-1!=E&&(p=this.data[D][E],1<p&&p<=this.lastSlope&&this._checkTileDef(b,p,c,g,x,v,y,r,E,D)));
D++)if(p=this.data[D][n],1==p||p>this.lastSlope||1<p&&this._checkTileDef(b,p,c,g,x,v,y,r,n,D)){
if(1<p&&p<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=p;
c=b.pos.x=n*this.tilesize-u+C;
x=0;
break
}
}if(s){
u=0<s?r:0;
s=0>s?this.tilesize:0;
p=Math.max(Math.floor(b.pos.x/this.tilesize),0);
C=Math.min(Math.ceil((b.pos.x+y)/this.tilesize),this.width);
D=Math.floor((b.pos.y+u)/this.tilesize);

M=Math.floor((g+u)/this.tilesize);
if(0<j||D==M||0>M||M>=this.height)M=-1;
if(0<=D&&D<this.height)for(n=p;
n<C&&!(-1!=M&&(p=this.data[M][n],1<p&&p<=this.lastSlope&&this._checkTileDef(b,p,c,g,x,v,y,r,n,M)));
n++)if(p=this.data[D][n],1==p||p>this.lastSlope||1<p&&this._checkTileDef(b,p,c,g,x,v,y,r,n,D)){
if(1<p&&p<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=p;
b.pos.y=D*this.tilesize-u+s;
break
}
}
},_checkTileDef:function(b,c,g,n,s,y,r,x,v,j){
var p=this.tiledef[c];
if(!p)return!1;
c=(p[2]-
p[0])*this.tilesize;
var u=(p[3]-p[1])*this.tilesize,C=p[4];
r=g+s+(0>u?r:0)-(v+p[0])*this.tilesize;
x=n+y+(0<c?x:0)-(j+p[1])*this.tilesize;
if(0<c*x-u*r){
if(0>s*-u+y*c)return C;
v=Math.sqrt(c*c+u*u);
j=u/v;
v=-c/v;
var M=r*j+x*v,p=j*M,M=v*M;
if(p*p+M*M>=s*s+y*y)return C||0.5>c*(x-y)-u*(r-s);
b.pos.x=g+s-p;
b.pos.y=n+y-M;
b.collision.slope={
x:c,y:u,nx:j,ny:v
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
var g=d/this.tilesize/ig.system.scale+1,n=f/this.tilesize/ig.system.scale+1,s=b*this.chunkSize/ig.system.scale%this.tilesize,y=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var r=ig.$new("canvas");
r.width=d;
r.height=f;
d=ig.system.context;
ig.system.context=r.getContext("2d");
for(f=0;
f<g;
f++)for(var x=0;
x<n;
x++)if(f+b<this.width&&x+c<this.height){
var v=this.data[x+c][f+b];

v&&this.tiles.drawTile(f*this.tilesize-s,x*this.tilesize-y,v-1,this.tilesize)
}ig.system.context=d;
return r
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
this.repeat&&(b%=this.width*this.tilesize*ig.system.scale,c%=this.height*this.tilesize*ig.system.scale);
var d=Math.max(Math.floor(b/
this.chunkSize),0),f=Math.max(Math.floor(c/this.chunkSize),0),g=Math.ceil((b+ig.system.realWidth)/this.chunkSize),n=Math.ceil((c+ig.system.realHeight)/this.chunkSize),s=this.preRenderedChunks[0].length,y=this.preRenderedChunks.length;
this.repeat||(g=Math.min(g,s),n=Math.min(n,y));
for(var r=0;
f<n;
f++){
for(var x=0,v=d;
v<g;
v++){
var j=this.preRenderedChunks[f%y][v%s],p=-b+v*this.chunkSize-x,u=-c+f*this.chunkSize-r;
ig.system.context.drawImage(j,p,u);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle=
"#f0f",ig.system.context.strokeRect(p,u,this.chunkSize,this.chunkSize));
this.repeat&&j.width<this.chunkSize&&p+j.width<ig.system.realWidth&&(x=this.chunkSize-j.width,g++)
}this.repeat&&j.height<this.chunkSize&&u+j.height<ig.system.realHeight&&(r=this.chunkSize-j.height,n++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),f=(this.scroll.y/this.tilesize).toInt(),g=this.scroll.x%this.tilesize,n=this.scroll.y%this.tilesize,s=-g-this.tilesize,g=ig.system.width+this.tilesize-
g,y=ig.system.height+this.tilesize-n,r=-1,n=-n-this.tilesize;
n<y;
r++,n+=this.tilesize){
var x=r+f;
if(x>=this.height||0>x){
if(!this.repeat)continue;
x=0<x?x%this.height:(x+1)%this.height+this.height-1
}for(var v=-1,j=s;
j<g;
v++,j+=this.tilesize){
b=v+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=0<b?b%this.width:(b+1)%this.width+this.width-1
}if(b=this.data[x][b])(c=this.anims[b-1])?c.draw(j,n):this.tiles.drawTile(j,n,b-1,this.tilesize)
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

},g=Math.floor(d.pos.y/this.cellSize),n=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,s=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,y=Math.floor(d.pos.x/this.cellSize);
y<n;
y++)for(var r=g;
r<s;
r++)if(b[y])if(b[y][r]){
for(var x=b[y][r],v=0;
v<x.length;
v++)d.touches(x[v])&&!f[x[v].id]&&(f[x[v].id]=!0,ig.Entity.checkPair(d,x[v]));
x.push(d)
}else b[y][r]=[d];
else b[y]={

},b[y][r]=[d]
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
n=g.getContext("2d"),s=c.tiles.width*f,y=c.tiles.height*f,r=s/c.tilesize;
n.drawImage(c.tiles.data,0,0,s,y,0,0,r,y/c.tilesize);
n=ig.$new("canvas");
n.width=c.width*f;
n.height=c.height*f;
var x=n.getContext("2d");
ig.game.clearColor&&(x.fillStyle=ig.game.clearColor,x.fillRect(0,0,s,y));
for(y=s=0;
y<c.width;
y++)for(var v=0;
v<c.height;
v++)(s=c.data[v][y])&&x.drawImage(g,Math.floor((s-1)*f%r),Math.floor((s-1)*f/r)*f,f,f,y*f,v*f,f,f);
g=ig.$new("div");
g.className="ig_debug_map_container";
g.style.width=c.width*
f+"px";
g.style.height=c.height*f+"px";
r=ig.$new("div");
r.className="ig_debug_map_screen";
r.style.width=ig.system.width/c.tilesize*f-2+"px";
r.style.height=ig.system.height/c.tilesize*f-2+"px";
this.mapScreens[d]=r;
g.appendChild(n);
g.appendChild(r);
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
splashDesktop:new ig.Image("media/graphics/splash/desktop/cover.jpg"),splashMobile:new ig.Image("media/graphics/splash/mobile/cover.jpg"),loadingBar:new ig.Image("media/graphics/splash/loading.png"),ball:new ig.Image("media/graphics/splash/ball.png"),mobilePosition:{
x:260,y:330
},desktopPosition:{
x:260,y:330
},init:function(b,c){
this.parent(b,c);
ig.ua.mobile&&_SETTINGS.Ad.Mobile.Preroll.Enabled&&
MobileAdInGamePreroll.Initialize()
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
this.customAnim.currentFrame<this.customAnim.sequence.length?this.customAnim.currentFrame++:
this.customAnim.currentFrame=0;
this.customAnim.gotoFrame(this.customAnim.currentFrame)
},draw:function(){
this._drawStatus+=(this.status-this._drawStatus)/5;
var b=ig.system.context;
b.font="24px amcapEternal";
b.fillText("fontPreload",0,0);
b.clearRect(0,0,ig.system.width,ig.system.height);
if(ig.ua.mobile){
if(b.drawImage(this.splashDesktop.data,0,0,800,600,0,0,800,600),b.drawImage(this.loadingBar.data,0,0,262,84,this.desktopPosition.x,this.desktopPosition.y,262,84),0!=this.loadingBar.width){
var c=this.loadingBar.width*
this._drawStatus;
0>c&&(c=0.1);
c>this.loadingBar.width&&(c=this.loadingBar.width);
b.drawImage(this.loadingBar.data,0,84,c,84,this.desktopPosition.x,this.desktopPosition.y,c,84)
}
}else b.drawImage(this.splashDesktop.data,0,0,800,600,0,0,800,600),b.drawImage(this.loadingBar.data,0,0,262,84,this.desktopPosition.x,this.desktopPosition.y,262,84),0!=this.loadingBar.width&&(c=this.loadingBar.width*this._drawStatus,0>c&&(c=0.1),c>this.loadingBar.width&&(c=this.loadingBar.width),b.drawImage(this.loadingBar.data,
0,84,c,84,this.desktopPosition.x,this.desktopPosition.y,c,84));
this.ball.draw(150+400*this._drawStatus,340)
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

},s={

},y=0,r=!1,x=!1,v=!1;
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
y=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
x=!0;
r=new ig.Timer;
for(var d in c)this.initEnd(d,c,n);
for(d in n)this.initStart(d,n,b,g),this.initDelta(d,s,b,n)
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
if(r.delta()<this.delay)return;
this.delay=0;
r.reset()
}if(this.paused||this.complete)return!1;
var c=(r.delta()+y)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in s)this.propUpdate(property,b,g,s,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
v&&v.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in g)this.propSet(property,g,b);
y=0;
r.reset();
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
for(property in n)this.initDelta(property,s,b,n);
y=0;
r.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
y+=r.delta()
};
this.resume=function(){
this.paused=
!1;
r.reset()
};
this.stop=function(b){
b&&(this.loop=this.complete=this.paused=!1,y+=d,this.update());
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
resources:["media/audio/game/bgm.mp3","media/audio/game/bgm.ogg"],autoplay:"music",spritemap:{
music:{
start:0,end:30,loop:!0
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
},splash_320x480:new ig.AnimationSheet("branding/splash_320x480.png",320,200),splash_480x640:new ig.AnimationSheet("branding/splash_480x640.png",480,240),powered_by:new ig.Image("branding/powered.png"),init:function(b,c,d){
this.parent(b,c,d);
320>=
ig.system.width?(this.size.x=320,this.size.y=200,this.anims.idle=new ig.Animation(this.splash_320x480,0,[0],!0)):(this.size.x=480,this.size.y=240,this.anims.idle=new ig.Animation(this.splash_480x640,0,[0],!0));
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
this.checkClickableLayer("branding-splash",_SETTINGS.Branding.Logo.Link,!0)
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==b)return!0;
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",
d))
},createClickableOutboundLayer:function(b,c,d,f){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var n=window.innerHeight/mobileHeight,s=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*s);
$("#"+g.id).css("top",this.pos.y*n);
$("#"+g.id).css("width",this.size.x*s);
$("#"+g.id).css("height",this.size.y*n)
}else n=w/2-destW/2,s=h/2-destH/2,console.log(n,s),$("#"+g.id).css("left",n+this.pos.x*
multiplier),$("#"+g.id).css("top",s+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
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
320>=ig.system.width?this.powered_by.draw(ig.system.width-85,ig.system.height-35):this.powered_by.draw(ig.system.width-100,ig.system.height-35);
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
var n=window.innerHeight/mobileHeight,s=window.innerWidth/
mobileWidth;
$("#"+g.id).css("left",this.pos.x*s);
$("#"+g.id).css("top",this.pos.y*n);
$("#"+g.id).css("width",this.size.x*s);
$("#"+g.id).css("height",this.size.y*n)
}else n=w/2-destW/2,s=h/2-destH/2,console.log(n,s),$("#"+g.id).css("left",n+this.pos.x*multiplier),$("#"+g.id).css("top",s+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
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
var n=window.innerHeight/mobileHeight,s=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*s);
$("#"+g.id).css("top",this.pos.y*n);
$("#"+g.id).css("width",this.size.x*s);
$("#"+g.id).css("height",this.size.y*n)
}else n=document.getElementById("game").offsetLeft,
s=document.getElementById("game").offsetTop,$("#"+g.id).css("left",n+this.pos.x*multiplier),$("#"+g.id).css("top",s+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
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
var n=w/2-destW/2,s=h/
2-destH/2;
w==mobileWidth?($("#"+g.id).css("left",this.pos.x),$("#"+g.id).css("top",this.pos.y)):($("#"+g.id).css("left",n+this.pos.x*multiplier),$("#"+g.id).css("top",s+this.pos.y*multiplier));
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

ig.module("game.levels.test-desktop").requires("impact.image","game.entities.branding-logo-placeholder","game.entities.button-more-games").defines(function(){
LevelTestDesktop={
entities:[{
type:"EntityBrandingLogoPlaceholder",x:296,y:396,settings:{
div_layer_name:"layer_mainmenu",centralize:"true"
}
},{
type:"EntityButtonMoreGames",x:432,y:284,settings:{
div_layer_name:"layer_moregames_mainmenu"
}
}],layer:[{
name:"background",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/desktop/background.jpg",
repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,
135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,
259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320],[321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,
383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400],[401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420,421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440],[441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,
507,508,509,510,511,512,513,514,515,516,517,518,519,520],[521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540,541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560],[561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,
631,632,633,634,635,636,637,638,639,640],[641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660,661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680],[681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,
755,756,757,758,759,760],[761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780,781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800],[801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,
879,880],[881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900,901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920],[921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1E3],[1001,
1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020,1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040],[1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,
1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120],[1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140,1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160],[1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};

LevelTestDesktopResources=[new ig.Image("media/graphics/backgrounds/desktop/background.jpg")]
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
ig.module("game.entities.common.screen").requires("impact.entity").defines(function(){
EntityScreen=ig.Entity.extend({
CURRENTLEVEL:"LEVELSAVED",init:function(b,c,d){
this.parent(b,c,d)
},supports_local_storage:function(){
try{
return localStorage.setItem("test","test"),localStorage.removeItem("test"),"localStorage"in window&&null!==window.localStorage
}catch(b){
return!1
}
}
})
});

ig.baked=!0;

ig.module("game.entities.characters.character-paddle1").requires("impact.entity").defines(function(){
EntityCharacterPaddle1=ig.Entity.extend({
size:{
x:30,y:85
},pos:{
x:0,y:0
},poinPos:{
x:0,y:0
},pointer:null,dragLimitX:430,dragLimitY:90,dragMaxX:680,dragMaxY:420,isDragging:!1,offset:{
x:5,y:0
},changePosition:[],characterPos:{
x:0,y:0
},type:ig.Entity.TYPE.B,collides:ig.Entity.COLLIDES.FIXED,animSheet:new ig.AnimationSheet("media/graphics/sprites/characters/character-paddle1.png",46,85),init:function(b,c,
d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.addAnim("down",0.02,[0,1,2,3,4,4,4,3,3,3,2,2,2,1,1,1])
},update:function(){
this.parent();
this.gameStart&&(ig.input.pressed("click")&&(this.characterPos.x=this.pos.x,this.characterPos.y=this.pos.y,this.poinPos.x=this.pointer.pos.x,this.poinPos.y=this.pointer.pos.y),ig.input.state("click")&&(this.isDragging=!0,this.changePosition.x=this.poinPos.x-this.pointer.pos.x,this.changePosition.y=this.poinPos.y-this.pointer.pos.y));
this.currentAnim==this.anims.down&&
this.currentAnim.loopCount&&(this.currentAnim=this.anims.idle);
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.isDragging&&(!0==this.expert&&(this.pos.x=this.characterPos.x-this.changePosition.x),this.pos.y=this.characterPos.y-this.changePosition.y);
this.pos.y<=this.dragLimitY&&(this.pos.y=this.dragLimitY);
this.pos.y>=this.dragMaxY&&(this.pos.y=this.dragMaxY);
this.pos.x<=this.dragLimitX&&(this.pos.x=this.dragLimitX);
this.pos.x>=this.dragMaxX&&(this.pos.x=this.dragMaxX)
},clicked:function(){

},
released:function(){
ig.ua.mobile&&(this.isDragging=!1)
},check:function(){
this.currentAnim=this.anims.down.rewind()
},collideWith:function(b){
this.parent();
b instanceof EntityCharacterBall&&(this.currentAnim=this.anims.down.rewind())
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.character-paddle2").requires("impact.entity").defines(function(){
EntityCharacterPaddle2=ig.Entity.extend({
size:{
x:30,y:85
},drawPos:{
x:0,y:0
},pos:{
x:0,y:0
},pointer:null,dragLimitX:80,dragLimitY:90,dragMaxX:350,dragMaxY:420,easyPosX:150,isDragging:!1,cpu:!0,player2:!1,dragRelPos:{
x:0,y:0
},offset:{
x:5,y:0
},easy:!1,difficult:!1,expert:!1,type:ig.Entity.TYPE.B,collides:ig.Entity.COLLIDES.FIXED,animSheet:new ig.AnimationSheet("media/graphics/sprites/characters/character-paddle2.png",
46,85),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.addAnim("down",0.02,[0,1,2,3,4,4,4,3,3,3,2,2,2,1,1,1]);
this.maxVel.x=400;
this.maxVel.y=400
},update:function(){
this.parent();
if(this.gameStart&&(this.currentAnim==this.anims.down&&this.currentAnim.loopCount&&(this.currentAnim=this.anims.idle),this.cpu)){
var b=ig.game.getEntitiesByType(EntityCharacterBall)[0];
!0==this.easy?this.vel.y=b.pos.y+b.size.y/2>this.pos.y+this.size.y/2?150:-150:!0==this.difficult?this.vel.y=b.pos.y+
b.size.y/2>this.pos.y+this.size.y/2?380:-380:!0==this.expert&&(this.dragLimitY=140,this.dragMaxY=380,this.vel.y=b.pos.y+b.size.y/2>this.pos.y+this.size.y/2?400:-400,this.vel.x=400<b.pos.x?-300:b.pos.x<this.pos.x?-300:300);
this.pos.y<=this.dragLimitY&&(this.pos.y=this.dragLimitY);
this.pos.y>=this.dragMaxY&&(this.pos.y=this.dragMaxY);
this.pos.x<=this.dragLimitX&&(this.pos.x=this.dragLimitX);
this.pos.x>=this.dragMaxX&&(this.pos.x=this.dragMaxX)
}
},clicked:function(){
this.palyer2&&(this.isDragging=!0,
this.dragRelPos.x=this.pos.x-this.pointer.pos.x,this.dragRelPos.y=this.pos.y-this.pointer.pos.y)
},released:function(){
this.player2&&(this.isDragging=!1)
},collideWith:function(b){
this.parent();
b instanceof EntityCharacterBall&&(this.currentAnim=this.anims.down.rewind())
}
})
});
ig.baked=!0;

ig.module("game.entities.ingame.goal").requires("impact.entity").defines(function(){
EntityGoal=ig.Entity.extend({
size:{
x:388,y:139
},drawSize:{
x:388,y:139
},waitTimer:new ig.Timer,thisScale:!1,zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/sprites/ingame/goal.png",388,139),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1.5,[0]);
this.waitTimer.set();
this.setScale(0.1,0.1)
},update:function(){
this.parent();
this.scaleSize();
this.currentAnim==this.anims.idle&&this.currentAnim.loopCount&&
this.kill()
},scaleSize:function(){
!this.thisScale&&this.waitTimer&&0<this.waitTimer.delta()&&(this.setScale(),this.scale.x+=0.08,this.scale.y+=0.08);
!this.thisScale&&this.waitTimer&&0.2<this.waitTimer.delta()&&(this.thisScale=!0)
}
})
});
ig.baked=!0;

ig.module("game.entities.common.control-game").requires("game.entities.common.screen","game.entities.ingame.goal","game.entities.characters.character-paddle1","game.entities.characters.character-paddle2").defines(function(){
EntityControlGame=EntityScreen.extend({
size:{
x:48,y:48
},easy:!1,difficult:!1,expert:!1,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(1==ig.game.storage.get(this.CURRENTLEVEL)&&(this.easy=!0,this.expert=this.difficult=!1),2==ig.game.storage.get(this.CURRENTLEVEL)&&(this.easy=
!1,this.difficult=!0,this.expert=!1),3==ig.game.storage.get(this.CURRENTLEVEL)&&(this.difficult=this.easy=!1,this.expert=!0))
},ready:function(){

},update:function(){
this.parent();
if(!ig.global.wm)var b=ig.game.getEntitiesByType(EntityCharacterBall)[0],c=ig.game.getEntitiesByType(EntityButtonPause)[0];
this.waitTimer&&2<this.waitTimer.delta()&&2.1>this.waitTimer.delta()&&(b.resetCometSize(),b.pos.x=380,b.pos.y=276,this.goalText=this.scored=!1,c.clickDisable=!1);
!0==this.easy?(this.expert=this.difficult=
!1,b.easy=!0,b.difficult=!1,b.expert=!1):!0==this.difficult&&(this.expert=this.easy=!1,b.easy=!1,b.difficult=!0,b.expert=!1);
!0==this.expert&&!0!=this.easy&&(this.difficult=this.easy=!1,b.difficult=!1,b.easy=!1,b.expert=!0)
},newGame:function(){
if(!ig.global.wm)var b=ig.game.getEntitiesByType(EntityButtonPause)[0];
this.waitTimer=new ig.Timer;
this.goalText||(this.goal=ig.game.spawnEntity(EntityGoal,204,228),this.goalText=!0,b.clickDisable=!0)
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.character-ball-shadow").requires("impact.entity").defines(function(){
EntityCharacterBallShadow=ig.Entity.extend({
size:{
x:34,y:37
},animSheet:new ig.AnimationSheet("media/graphics/sprites/characters/character-ball-shadow.png",34,37),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
},update:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.effects.effect-ball-hit").requires("impact.entity").defines(function(){
EntityEffectBallHit=ig.Entity.extend({
size:{
x:100,y:100
},animSheet:new ig.AnimationSheet("media/graphics/sprites/effects/ball-hit.png",100,71),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("hit",0.1,[0,1,2,3,4,5])
},update:function(){
this.parent();
this.currentAnim==this.anims.hit&&this.currentAnim.loopCount&&this.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.particle-trail").requires("impact.entity").defines(function(){
EntityParticleTrail=ig.Entity.extend({
size:{
x:42,y:39
},killTimer:null,trailTime:0.2,start:{
x:0,y:0
},dest:null,zIndex:1,hue:40,brightness:50,lineWidth:{
min:6,max:26
},lineType:"round",lineTypes:{
SQUARE:"square",ROUND:"round",DEFAULT:"butt"
},init:function(b,c,d){
this.parent(b,c,d);
this.killTimer=new ig.Timer;
d.start&&(this.start=d.start);
d.dest&&(this.Dest=d.dest);
d.startHue&&(this.hue=d.startHue);
d.startBrightness&&
(this.brightness=d.startBrightness);
d.trailTime&&(this.trailTime=d.trailTime)
},update:function(){
this.parent();
this.killTimer&&this.killTimer.delta()>this.trailTime&&this.kill()
},draw:function(){
this.parent()
},drawTrail:function(){
var b=ig.system.context;
this.dest&&(b.beginPath(),b.lineWidth=this.size.x,b.lineCap=this.lineType,b.strokeStyle="hsl("+this.hue+", 100%, "+this.brightness+"%)",b.moveTo(this.start.x,this.start.y),b.quadraticCurveTo(this.dest.start.x,this.dest.start.y,(this.start.x+this.dest.start.x)/
2,(this.start.y+this.dest.start.y)/2),b.moveTo(this.start.x,this.start.y),b.quadraticCurveTo(this.start.x,this.start.y,this.dest.start.x,this.dest.start.y),b.stroke())
},incrementColorParameters:function(b){
this.hue+=b;
80>=this.brightness&&(this.brightness+=b)
},decrementColorParameters:function(b){
this.hue-=b;
50<=this.brightness&&(this.brightness-=b)
},incrementSizeParameters:function(b){
this.size.x=this.size.x+b<this.lineWidth.max?this.size.x+b:this.lineWidth.max
},decrementSizeParameters:function(b){
this.size.x=
this.size.x-b>this.lineWidth.min?this.size.x-b:this.lineWidth.min
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.trail-generator").requires("impact.entity","game.entities.characters.particle-trail").defines(function(){
EntityTrailGenerator=ig.Entity.extend({
size:{
x:48,y:48
},trailEntities:[],headEntities:[],tailEntities:[],bodyEntities:[],zIndex:1,trailHead:3,trailTail:3,trailTime:0.6,colorStep:1,sizeStep:4,maxLength:30,init:function(b,c,d){
this.parent(b,c,d)
},startTrail:function(b,c){
this.trailEntities.length<this.maxLength||this.trailEntities.splice(0,2);
this.trailEntities.push(ig.game.spawnEntity(EntityParticleTrail,
b,c,{
start:{
x:b,y:c
},trailTime:this.trailTime
}));
var d=Math.floor(this.trailHead*this.trailEntities.length),f=Math.floor(this.trailTail*this.trailEntities.length);
for(index=0;
index<this.trailEntities.length-1;
index++)this.trailEntities[index].dest=this.trailEntities[index+1],index<f?this.trailEntities[index].incrementColorParameters(2):index>=d?this.trailEntities[index].incrementColorParameters(4):this.trailEntities[index].incrementColorParameters(2)
},reset:function(){
this.trailEntities=[];
this.bodyEntities=
[];
this.headEntities=[];
this.tailEntities=[]
},drawTrail:function(){
for(index=this.trailEntities.length-2;
index>this.trailEntities.length-50;
index--)this.trailEntities[index]&&this.trailEntities[index].drawTrail()
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.character-ball").requires("impact.entity","game.entities.common.control-game","game.entities.characters.character-ball-shadow","game.entities.effects.effect-ball-hit","game.entities.characters.trail-generator").defines(function(){
EntityCharacterBall=ig.Entity.extend({
size:{
x:44,y:41
},zIndex:2,type:ig.Entity.TYPE.A,collides:ig.Entity.COLLIDES.ACTIVE,speed0:{
x:0,y:0
},speed1:{
x:-400,y:200
},speed2:{
x:-400,y:200
},minVelX:0,minVelY:0,easy:!1,headingPoint:{
x:0,y:0
},angleHit:!1,
easy:!1,expert:!1,difficult:!1,currentFrame:0,toDraw:!0,tweenTime:0.4,drawCometTrail:!1,direction:0,startPos:{
x:0,y:0
},cometSize:{
x:1,y:25
},trailGenerator:null,animSheet:new ig.AnimationSheet("media/graphics/sprites/characters/character-ball.png",44,41),init:function(b,c,d){
this.addAnim("idle",0.1,[0]);
this.addAnim("rollSpeed1",0.1,[0,1,2,3,4,5]);
this.addAnim("rollSpeed2",0.05,[0,1,2,3,4,5]);
ig.global.wm||(this.trailGenerator=ig.game.spawnEntity(EntityTrailGenerator,this.pos.x-this.size.x/2,this.pos.y-
this.size.y/2),this.shadow=ig.game.spawnEntity(EntityCharacterBallShadow,this.pos.x+15,this.pos.y+7),this.shadow.zIndex=20);
380==this.pos.x&&276==this.pos.y&&(this.freeze=!0);
this.freeze||this.tweenIn();
this.parent(b,c,d)
},update:function(){
this.parent();
this.screenGame=ig.game.getEntitiesByType(EntityScreenGame)[0];
this.headingPoint.x=this.pos.x;
this.headingPoint.y=this.pos.y+this.size.y/2;
this.startGame&&(this.drawTrails||(this.drawTrails=!0),!0==this.easy?(this.vel=this.speed1,this.bounciness=
2,this.maxVel.x=300,this.maxVel.y=400,this.currentAnim=this.anims.rollSpeed1,0==this.vel.y&&(this.vel.y=50)):!0==this.difficult?(this.vel=this.speed1,this.bounciness=2,this.maxVel.x=400,this.maxVel.y=500,this.currentAnim=this.anims.rollSpeed2,0==this.vel.y&&(this.vel.y=50)):!0==this.expert&&(this.vel=this.speed1,this.bounciness=3,this.maxVel.x=400,this.maxVel.y=500,this.currentAnim=this.anims.rollSpeed2,0==this.vel.y&&(this.vel.y=50)));
!1==this.startGame&&(this.vel=this.speed0,this.currentAnim=this.anims.idle);

if(this.spawnHitPoint){
var b=ig.game.getEntitiesByType(EntityEffectBallHit)[0].angleTo(this);
Math.cos(b);
Math.sin(b);
this.currentAnim.angle=b
}b=ig.game.getEntitiesByType(EntityCharacterBallShadow)[0];
b.pos.x=this.pos.x+15;
b.pos.y=this.pos.y+7;
this.effectTimer&&0.03<this.effectTimer.delta()&&(this.effect=!1);
this.drawCometTrail&&this.trailGenerator&&this.trailGenerator.startTrail(this.pos.x+22,this.pos.y+20)
},collideWith:function(b){
this.parent();
ig.game.getEntitiesByType(EntityCharacterPaddle1);
ig.game.getEntitiesByType(EntityCharacterPaddle2);

b instanceof EntityCharacterPaddle1?(this.effectTimer=new ig.Timer,this.effect||(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.kick),this.effectHit=ig.game.spawnEntity(EntityEffectBallHit,this.pos.x-this.size.x/2,this.pos.y-this.size.y/2),this.effect=!0)):b instanceof EntityCharacterPaddle2&&(this.effectTimer=new ig.Timer,this.effect||(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.kick),this.effectHit=ig.game.spawnEntity(EntityEffectBallHit,this.pos.x-this.size.x/2,this.pos.y-this.size.y/
2),this.effect=!0))
},handleMovementTrace:function(b){
if((b.collision.y||b.collision.x)&&!this.effect)ig.soundHandler.playSound(ig.soundHandler.SOUNDID.kick),this.effectHit=ig.game.spawnEntity(EntityEffectBallHit,this.pos.x-this.size.x/2,this.pos.y-this.size.y/2),this.effect=!0;
this.parent(b)
},tweenIn:function(){
ig.global.wm||this.tween({
pos:{
y:90
}
},1,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Bounce.EaseOut,delay:1
}).start()
},tweenIn2:function(){
ig.global.wm||this.tween({
pos:{
y:276
}
},
2,{
onComplete:function(){
this.screenGame.gameStart()
}.bind(this),easing:ig.Tween.Easing.Bounce.EaseOut,delay:0.5
}).start()
},draw:function(){
this.drawCometTrail&&this.trailGenerator&&this.trailGenerator.drawTrail();
this.parent()
},resetCometSize:function(){
this.cometSize.x=1;
this.cometSize.y=25;
this.trailGenerator.reset()
},moveLeft:function(b,c){
this.startPos.x=this.pos.x;
this.startPos.y=this.pos.y;
this.tween({
pos:{
x:b
}
},this.tweenTime,{
onComplete:function(){
c();
this.resetCometSize()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start();

this.direction=0
},moveRight:function(b,c){
this.startPos.x=this.pos.x;
this.startPos.y=this.pos.y;
this.tween({
pos:{
x:b
}
},this.tweenTime,{
onComplete:function(){
c();
this.resetCometSize()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start();
this.direction=2
},moveUp:function(b,c){
this.startPos.x=this.pos.x;
this.startPos.y=this.pos.y;
this.tween({
pos:{
y:b
}
},this.tweenTime,{
onComplete:function(){
c();
this.resetCometSize()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start();
this.direction=1
},moveDown:function(b,
c){
this.startPos.x=this.pos.x;
this.startPos.y=this.pos.y;
this.tween({
pos:{
y:b
}
},this.tweenTime,{
onComplete:function(){
c();
this.resetCometSize()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start();
this.direction=3
},hide:function(){
this.toDraw=!1
},show:function(){
this.toDraw=!0
},showCometTrail:function(){
this.drawCometTrail=!0
},hideCometTrail:function(){
this.drawCometTrail=!1
}
})
});
ig.baked=!0;

ig.module("game.entities.ingame.title").requires("impact.entity").defines(function(){
EntityTitle=ig.Entity.extend({
size:{
x:549,y:188
},animSheet:new ig.AnimationSheet("media/graphics/sprites/ingame/title.png",549,188),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.tweenIn()
},update:function(){
this.parent()
},tweenIn:function(){
ig.global.wm||this.tween({
pos:{
y:0
}
},1,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Elastic.EaseOut,delay:0
}).start()
},tweenOut:function(){
ig.global.wm||
this.tween({
pos:{
y:-100
}
},1,{
onComplete:function(){
this.kill()
}.bind(this),easing:ig.Tween.Easing.Elastic.EaseIn,delay:0
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-more-game").requires("impact.entity").defines(function(){
EntityButtonMoreGame=ig.Entity.extend({
size:{
x:164,y:116
},ignorePause:!0,waitTimer:new ig.Timer,clicked:!1,type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/buttons/button-more-games.png",164,116),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.waitTimer.set()
},update:function(){
this.parent();
this.spawnDiv()
},clicked:function(){
this.waitTimer&&1.5<this.waitTimer.delta()&&
(this.clicked=!0)
},ready:function(){
setTimeout(this.spawnDiv(),5)
},spawnDiv:function(){
ig.game.ableClick&&!this.canSpawnDiv&&(this.canSpawnDiv=!0,_SETTINGS.MoreGames.Enabled?this.checkClickableLayer(this.divLayerName?this.divLayerName:"more-games",_SETTINGS.MoreGames.Link,!0):this.kill())
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==b)return!0;
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),
$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,f){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var n=window.innerHeight/mobileHeight,s=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*s);
$("#"+g.id).css("top",this.pos.y*n);
$("#"+g.id).css("width",this.size.x*s);
$("#"+g.id).css("height",
this.size.y*n)
}else n=document.getElementById("game").offsetLeft,s=document.getElementById("game").offsetTop,$("#"+g.id).css("left",n+this.pos.x*multiplier),$("#"+g.id).css("top",s+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
f?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+g.id).html("<a href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>");
dynamicClickableEntityDivs[b]=
{

};
dynamicClickableEntityDivs[b].width=this.size.x*multiplier;
dynamicClickableEntityDivs[b].height=this.size.y*multiplier;
dynamicClickableEntityDivs[b].entity_pos_x=this.pos.x;
dynamicClickableEntityDivs[b].entity_pos_y=this.pos.y
},tweenIn:function(){
ig.global.wm||this.tween({
pos:{
y:0
}
},1,{
onComplete:function(){
this.clickStartTimer=new ig.Timer;
this.btnOption=ig.game.spawnEntity(EntityButtonOption,148,328);
this.btnMore=ig.game.spawnEntity(EntityButtonMoreGame,490,328)
}.bind(this),easing:ig.Tween.Easing.Elastic.EaseOut,
delay:1
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.common.buttons").requires("impact.entity").defines(function(){
EntityButtons=ig.Entity.extend({
size:{
x:48,y:48
},zIndex:60,ignorePause:!0,init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent();
this.checkClickOnPause();
this.checkOverlapWithPointer();
this.clickTimer&&0<this.clickTimer.delta()&&(this.currentAnim=this.anims.down);
this.clickTimer&&0.1<this.clickTimer.delta()&&(this.currentAnim=this.anims.up,this.redirect())
},checkClickOnPause:function(){
ig.game.paused&&this.ignorePause&&
this.checkOverlapWithPointer()&&(ig.input.pressed("click")?this.clicked():ig.input.released("click")||(this.click=!0))
},checkOverlapWithPointer:function(){
if(ig.ua.mobile)var b=ig.input.mouse.x/widthRatio+ig.game.screen.x,c=ig.input.mouse.y/heightRatio+ig.game.screen.y;
else b=ig.input.mouse.x/multiplier+ig.game.screen.x,c=ig.input.mouse.y/multiplier+ig.game.screen.y;
return b>this.pos.x+this.size.x||b<this.pos.x||c>this.pos.y+this.size.y||c<this.pos.y?!1:!0
},clicked:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click);

this.clickTimer=new ig.Timer
},redirect:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-ok").requires("impact.entity","game.entities.common.buttons").defines(function(){
EntityButtonOk=EntityButtons.extend({
size:{
x:108,y:60
},ignorePause:!0,type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/buttons/button-ok.png",108,60),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("up",1,[0]);
this.addAnim("down",1,[1])
},update:function(){
this.parent();
this.btnLeft=ig.game.getEntitiesByType(EntityButtonLeft)[0];
this.btnRight=ig.game.getEntitiesByType(EntityButtonRight)[0];

this.btnMore=ig.game.getEntitiesByType(EntityButtonMoreGame)[0];
this.boardOption=ig.game.getEntitiesByType(EntityBoardOption)[0];
this.sound=ig.game.getEntitiesByType(EntityButtonSound)[0]
},clicked:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click);
this.parent();
ig.game.ableClick=!0;
this.btnOption=ig.game.getEntitiesByType(EntityButtonOption)[0];
this.btnOption.board=!1
},redirect:function(){
this.kill();
this.boardOption.kill();
this.btnLeft.kill();
this.btnRight.kill();
this.sound.kill();

ig.game.showOverlay([this.btnMore.div_layer_name])
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-left").requires("game.entities.common.screen").defines(function(){
EntityButtonLeft=EntityScreen.extend({
size:{
x:40,y:50
},ignorePause:!0,type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/buttons/button-arrow.png",40,50),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("up",1,[0]);
this.addAnim("down",2,[2])
},update:function(){
this.parent();
this.ball=ig.game.getEntitiesByType(EntityCharacterBall)[0];
this.CPU=ig.game.getEntitiesByType(EntityCharacterPaddle2)[0];

this.control=ig.game.getEntitiesByType(EntityControlGame)[0];
this.clickTimer&&0<this.clickTimer.delta()&&(this.currentAnim=this.anims.down);
this.clickTimer&&0.1<this.clickTimer.delta()&&(this.currentAnim=this.anims.up)
},clicked:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click);
this.clickTimer=new ig.Timer;
!0==this.control.expert?(ig.game.storage.set(this.CURRENTLEVEL,2),this.control.expert=!1,this.control.difficult=!0,this.control.easy=!1):!0==this.control.difficult?(ig.game.storage.set(this.CURRENTLEVEL,
1),this.control.expert=!1,this.control.difficult=!1,this.control.easy=!0):!0==this.control.easy&&(ig.game.storage.set(this.CURRENTLEVEL,1),this.control.easy=!0,this.control.expert=!1,this.control.difficult=!1)
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-right").requires("game.entities.common.screen").defines(function(){
EntityButtonRight=EntityScreen.extend({
size:{
x:40,y:50
},ignorePause:!0,type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/buttons/button-arrow.png",40,50),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("up",1,[1]);
this.addAnim("down",2,[3])
},update:function(){
this.parent();
this.ball=ig.game.getEntitiesByType(EntityCharacterBall)[0];
this.CPU=ig.game.getEntitiesByType(EntityCharacterPaddle2)[0];

this.control=ig.game.getEntitiesByType(EntityControlGame)[0];
this.clickTimer&&0<this.clickTimer.delta()&&(this.currentAnim=this.anims.down);
this.clickTimer&&0.1<this.clickTimer.delta()&&(this.currentAnim=this.anims.up)
},clicked:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click);
this.clickTimer=new ig.Timer;
!0==this.control.expert?(ig.game.storage.set(this.CURRENTLEVEL,3),this.control.expert=!0,this.control.difficult=!1,this.control.easy=!1):!0==this.control.difficult&&!0!=this.control.expert?
(ig.game.storage.set(this.CURRENTLEVEL,3),this.control.expert=!0,this.control.difficult=!1,this.control.easy=!1):!0==this.control.easy?(ig.game.storage.set(this.CURRENTLEVEL,2),this.control.expert=!1,this.control.difficult=!0,this.control.easy=!1):!1==this.control.easy&&!1==this.control.difficult&&!1==this.control.expert&&(ig.game.storage.set(this.CURRENTLEVEL,2),this.control.expert=!1,this.control.difficult=!0,this.control.easy=!1)
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-sound").requires("impact.entity").defines(function(){
EntityButtonSound=ig.Entity.extend({
size:{
x:48,y:48
},ignorePause:!0,type:ig.Entity.TYPE.B,isDragging:!1,dragRelPos:{
x:0,y:0
},animSheet:new ig.AnimationSheet("media/graphics/sprites/buttons/button-sound.png",48,48),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("up",1,[1]);
this.addAnim("down",1,[0]);
this.addAnim("off",1,[2]);
this.volume=ig.game.playerStats.musicVolume
},update:function(){
this.parent();

this.volume=(this.pos.x-410)/100;
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.isDragging&&(this.pos.x=this.pointer.pos.x+this.dragRelPos.x);
ig.ua.mobile?ig.soundHandler.jukebox.player.setVolume(this.volume):ig.music.volume=(this.pos.x-420)/100;
510<=this.pos.x&&(this.pos.x=510);
410>=this.pos.x?(this.pos.x=410,Howler.mute(),this.currentAnim=this.anims.off):Howler.unmute();
ig.ua.mobile&&(450>=this.pos.x&&1==ig.soundHandler.jukebox.player.context.volume&&(ig.soundHandler.mute(),this.currentAnim=
this.anims.off,ig.soundHandler.changeVolume=!0),451<=this.pos.x&&ig.soundHandler.mute&&(ig.soundHandler.unmute(),this.currentAnim=this.anims.up,ig.soundHandler.changeVolume=!1))
},clicked:function(){
this.currentAnim=this.anims.down;
this.isDragging=!0;
this.dragRelPos.x=this.pos.x-this.pointer.pos.x
},released:function(){
this.isDragging=!1;
this.currentAnim=this.anims.up
}
})
});
ig.baked=!0;

ig.module("game.entities.ingame.board-option").requires("impact.entity","game.entities.buttons.button-ok","game.entities.buttons.button-left","game.entities.buttons.button-right","game.entities.buttons.button-sound").defines(function(){
EntityBoardOption=ig.Entity.extend({
size:{
x:482,y:380
},zIndex:100,ignorePause:!0,bgAlpha:0.75,bgColor:"#000000",showBg:!0,zIndex:100,button:null,option:new ig.Image("media/graphics/sprites/ingame/board-option.png"),cloudText:new ig.Font("media/text/cloud.font.png"),
init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent();
this.control=ig.game.getEntitiesByType(EntityControlGame)[0];
!0==this.control.easy?this.lvl="Easy":!0==this.control.difficult?this.lvl="Difficult":!0==this.control.expert&&(this.lvl="Expert");
null==this.button&&(this.btnLeft=ig.game.spawnEntity(EntityButtonLeft,this.pos.x,this.pos.y),this.btnRight=ig.game.spawnEntity(EntityButtonRight,this.pos.x,this.pos.y),this.ok=ig.game.spawnEntity(EntityButtonOk,this.pos.x,this.pos.y),this.sound=
ig.ua.mobile?ig.game.spawnEntity(EntityButtonSound,100*ig.soundHandler.jukebox.player.context.volume+410,253):ig.game.spawnEntity(EntityButtonSound,100*ig.music.volume+410,253),this.button=!0);
this.ok.pos.x=this.pos.x+190;
this.ok.pos.y=this.pos.y+300;
this.btnLeft.pos.x=this.pos.x+240;
this.btnLeft.pos.y=this.pos.y+220;
this.btnRight.pos.x=this.pos.x+420;
this.btnRight.pos.y=this.pos.y+220
},draw:function(){
this.parent();
if(!this.clean){
if(this.showBg){
var b=ig.system.context.globalAlpha;
ig.system.context.globalAlpha=
this.bgAlpha;
var c=ig.system.width,d=ig.system.height;
ig.system.context.fillStyle=this.bgColor;
ig.system.context.fillRect(0,0,c,d);
ig.system.context.globalAlpha=b
}this.option.draw(this.pos.x,this.pos.y);
this.cloudText.draw(this.lvl,this.pos.x+350,this.pos.y+235,ig.Font.ALIGN.CENTER)
}
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-option").requires("impact.entity","game.entities.ingame.board-option").defines(function(){
EntityButtonOption=ig.Entity.extend({
size:{
x:164,y:116
},ignorePause:!0,type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/buttons/button-option.png",164,116),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("up",1,[0]);
this.addAnim("down",1,[1])
},update:function(){
this.parent();
this.btnMore=ig.game.getEntitiesByType(EntityButtonMoreGame)[0];

this.clickTimer&&0<this.clickTimer.delta()&&0.1>this.clickTimer.delta()&&(this.currentAnim=this.anims.down);
this.clickTimer&&0.1<this.clickTimer.delta()&&0.2>this.clickTimer.delta()&&(this.currentAnim=this.anims.up,this.board||(this.optionBoard=ig.game.spawnEntity(EntityBoardOption,150,110),this.board=!0))
},clicked:function(){
ig.game.ableClick&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click),this.clickTimer=new ig.Timer,ig.game.ableClick=!1,ig.game.hideOverlay([this.btnMore.div_layer_name]))
}
})
});

ig.baked=!0;

ig.module("game.entities.buttons.button-start").requires("impact.entity","game.entities.buttons.button-more-game","game.entities.buttons.button-option").defines(function(){
EntityButtonStart=ig.Entity.extend({
size:{
x:163,y:180
},ignorePause:!0,type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/buttons/button-start.png",163,180),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("up",1,[0]);
this.addAnim("down",1,[1]);
this.tweenIn()
},update:function(){
this.parent();
this.screenGame=
ig.game.getEntitiesByType(EntityScreenGame)[0];
this.clickTimer&&0<this.clickTimer.delta()&&(this.currentAnim=this.anims.down);
this.clickTimer&&0.1<this.clickTimer.delta()&&(this.currentAnim=this.anims.up,this.tweenOut())
},clicked:function(){
ig.game.ableClick&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click),this.clickStartTimer&&0.1<this.clickStartTimer.delta()&&(this.clickTimer=new ig.Timer,this.btnOption.kill(),this.btnMore.kill(),this.screenGame.gameStart(),ig.game.hideOverlay([this.btnMore.div_layer_name])))
},
tweenIn:function(){
ig.global.wm||this.tween({
pos:{
y:224
}
},1,{
onComplete:function(){
this.clickStartTimer=new ig.Timer;
this.btnOption=ig.game.spawnEntity(EntityButtonOption,148,380);
this.btnMore=ig.game.spawnEntity(EntityButtonMoreGame,490,380,{
mother:this,zIndex:this.zIndex+50,div_layer_name:"more-games"
})
}.bind(this),easing:ig.Tween.Easing.Elastic.EaseOut,delay:1
}).start()
},tweenOut:function(){
ig.global.wm||this.tween({
pos:{
y:600
}
},1,{
onComplete:function(){
this.kill()
}.bind(this),easing:ig.Tween.Easing.Elastic.EaseOut,
delay:0
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-continue").requires("impact.entity").defines(function(){
EntityButtonContinue=ig.Entity.extend({
size:{
x:268,y:56
},zIndex:100,type:ig.Entity.TYPE.B,ignorePause:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/buttons/button-continue.png",268,56),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("up",1,[0]);
this.addAnim("down",1,[1])
},update:function(){
this.parent();
this.checkClickOnPause();
this.checkOverlapWithPointer();
this.clickTimer&&0.1<this.clickTimer.delta()&&
(this.currentAnim=this.anims.down);
this.currentAnim==this.anims.down&&this.currentAnim.loopCount&&(ig.game.paused=!ig.game.paused)
},clicked:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click);
this.parent();
this.clickTimer=new ig.Timer
},checkClickOnPause:function(){
ig.game.paused&&this.ignorePause&&this.checkOverlapWithPointer()&&(ig.input.pressed("click")?this.clicked():ig.input.released("click")||(this.click=!0))
},checkOverlapWithPointer:function(){
if(ig.ua.mobile)var b=ig.input.mouse.x/
widthRatio+ig.game.screen.x,c=ig.input.mouse.y/heightRatio+ig.game.screen.y;
else b=ig.input.mouse.x/multiplier+ig.game.screen.x,c=ig.input.mouse.y/multiplier+ig.game.screen.y;
return b>this.pos.x+this.size.x||b<this.pos.x||c>this.pos.y+this.size.y||c<this.pos.y?!1:!0
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-home").requires("game.entities.common.buttons").defines(function(){
EntityButtonHome=EntityButtons.extend({
size:{
x:86,y:87
},type:ig.Entity.TYPE.B,ignorePause:!0,zIndex:1,animSheet:new ig.AnimationSheet("media/graphics/sprites/buttons/button-home.png",86,87),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("up",1,[0]);
this.addAnim("down",1,[1])
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},redirect:function(){
ig.game.director.jumpTo(LevelIngame);

ig.game.paused&&(ig.game.paused=!ig.game.paused);
this.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-restart").requires("game.entities.common.buttons").defines(function(){
EntityButtonRestart=EntityButtons.extend({
size:{
x:86,y:87
},type:ig.Entity.TYPE.B,ignorePause:!0,zIndex:1,animSheet:new ig.AnimationSheet("media/graphics/sprites/buttons/button-restart.png",86,87),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("up",1,[0]);
this.addAnim("down",1,[1])
},update:function(){
this.parent();
this.screenGame=ig.game.getEntitiesByType(EntityScreenGame)[0];
this.ball=
ig.game.getEntitiesByType(EntityCharacterBall)[0];
this.player1=ig.game.getEntitiesByType(EntityCharacterPaddle1)[0];
this.player2=ig.game.getEntitiesByType(EntityCharacterPaddle2)[0];
this.ballShadow=ig.game.getEntitiesByType(EntityCharacterBallShadow)[0];
this.scoreLeft=ig.game.getEntitiesByType(EntityScoreLeft)[0];
this.scoreRight=ig.game.getEntitiesByType(EntityScoreRight)[0];
this.win=ig.game.getEntitiesByType(EntityBoardWin)[0];
this.lose=ig.game.getEntitiesByType(EntityBoardLose)[0];
this.home=ig.game.getEntitiesByType(EntityButtonHome)[0];

this.control=ig.game.getEntitiesByType(EntityControlGame)[0]
},clicked:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click);
this.parent()
},redirect:function(){
this.screenGame.state=this.screenGame.states.GAMESTART;
this.screenGame.restart=!0;
this.control.scored=!1;
this.control.goalText=!1;
ig.game.paused&&(ig.game.paused=!ig.game.paused);
this.kill();
this.player1.kill();
this.player2.kill();
this.screenGame.ballInField=!1;
this.scoreLeft.scoreLeft=0;
this.scoreRight.scoreRight=0;
this.win&&
(this.home.kill(),this.win.kill(),this.screenGame.board=!1);
this.lose&&(this.home.kill(),this.lose.kill(),this.screenGame.board=!1)
}
})
});
ig.baked=!0;

ig.module("game.entities.ingame.board-pause").requires("impact.entity","game.entities.buttons.button-continue","game.entities.ingame.board-option","game.entities.buttons.button-home","game.entities.buttons.button-restart").defines(function(){
EntityBoardPause=ig.Entity.extend({
size:{
x:482,y:382
},ignorePause:!0,bgAlpha:0.75,bgColor:"#000000",showBg:!0,zIndex:150,button:null,pause:new ig.Image("media/graphics/sprites/ingame/board-pause.png"),init:function(b,c,d){
this.parent(b,c,d);
this.tweenIn()
},update:function(){
this.parent();

this.button||(this.btnContinue=ig.game.spawnEntity(EntityButtonContinue,this.pos.x+100,this.pos.y+280),this.button=!0,this.home=ig.game.spawnEntity(EntityButtonHome,this.pos.x+this.size.x/2+30,this.pos.y+this.size.y/2-50),this.restart=ig.game.spawnEntity(EntityButtonRestart,this.pos.x+this.size.x/2-100,this.pos.y+this.size.y/2-50));
this.btnContinue.pos.y=this.pos.y+280;
this.home.pos.y=this.pos.y+this.size.y/2-50;
this.restart.pos.y=this.pos.y+this.size.y/2-50;
ig.game.paused||this.tweenOut()
},draw:function(){
this.parent();

if(!this.clean){
if(this.showBg){
var b=ig.system.context.globalAlpha;
ig.system.context.globalAlpha=this.bgAlpha;
var c=ig.system.width,d=ig.system.height;
ig.system.context.fillStyle=this.bgColor;
ig.system.context.fillRect(0,0,c,d);
ig.system.context.globalAlpha=b
}this.pause.draw(this.pos.x,this.pos.y)
}
},tweenIn:function(){
ig.global.wm||this.tween({
pos:{
y:110
}
},0.8,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Bounce.EaseOut,delay:0
}).start()
},tweenOut:function(){
ig.global.wm||this.tween({
pos:{
y:-400
}
},
0.2,{
onComplete:function(){
this.kill();
this.home.kill();
this.btnContinue.kill();
this.restart.kill()
}.bind(this),easing:ig.Tween.Easing.Back.EaseOut,delay:0
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-pause").requires("impact.entity","game.entities.ingame.board-pause").defines(function(){
EntityButtonPause=ig.Entity.extend({
size:{
x:47,y:48
},type:ig.Entity.TYPE.B,zIndex:1,animSheet:new ig.AnimationSheet("media/graphics/sprites/buttons/button-pause2.png",47,48),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
},update:function(){
this.parent()
},clicked:function(){
this.clickDisable||(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click),ig.game.paused=
!ig.game.paused,this.pauseBoard=ig.game.spawnEntity(EntityBoardPause,150,-100))
}
})
});
ig.baked=!0;

ig.module("game.entities.ingame.board-lose").requires("impact.entity","game.entities.buttons.button-home","game.entities.buttons.button-restart").defines(function(){
EntityBoardLose=ig.Entity.extend({
size:{
x:482,y:380
},zIndex:100,ignorePause:!0,bgAlpha:0.75,bgColor:"#000000",showBg:!0,zIndex:100,button:null,lose:new ig.Image("media/graphics/sprites/ingame/board-lose.png"),cloudText2:new ig.Font("media/text/cloud2.png"),init:function(b,c,d){
this.parent(b,c,d);
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.boo)
},
update:function(){
this.parent();
this.button||(this.button=!0,this.home=ig.game.spawnEntity(EntityButtonHome,this.pos.x+this.size.x/2+50,this.pos.y+this.size.y/2+50),this.restart=ig.game.spawnEntity(EntityButtonRestart,this.pos.x+this.size.x/2-130,this.pos.y+this.size.y/2-50));
this.home.pos.y=this.pos.y+this.size.y/2+50;
this.restart.pos.y=this.pos.y+this.size.y/2+50
},draw:function(){
this.parent();
this.score1=ig.game.getEntitiesByType(EntityScoreLeft)[0];
this.score2=ig.game.getEntitiesByType(EntityScoreRight)[0];

if(!this.clean){
if(this.showBg){
var b=ig.system.context.globalAlpha;
ig.system.context.globalAlpha=this.bgAlpha;
var c=ig.system.width,d=ig.system.height;
ig.system.context.fillStyle=this.bgColor;
ig.system.context.fillRect(0,0,c,d);
ig.system.context.globalAlpha=b
}this.lose.draw(this.pos.x,this.pos.y);
this.cloudText2.draw(this.score1.scoreLeft,this.pos.x+190,this.pos.y+160,ig.Font.ALIGN.RIGHT);
this.cloudText2.draw("-",this.pos.x+230,this.pos.y+160);
this.cloudText2.draw(this.score2.scoreRight,this.pos.x+
295,this.pos.y+160,ig.Font.ALIGN.LEFT)
}
}
})
});
ig.baked=!0;

ig.module("game.entities.ingame.board-win").requires("impact.entity").defines(function(){
EntityBoardWin=ig.Entity.extend({
size:{
x:482,y:380
},zIndex:100,ignorePause:!0,bgAlpha:0.75,bgColor:"#000000",showBg:!0,zIndex:100,button:null,win:new ig.Image("media/graphics/sprites/ingame/board-win.png"),cloudText2:new ig.Font("media/text/cloud2.png"),init:function(b,c,d){
this.parent(b,c,d);
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.clap);
_SETTINGS.API.Enabled&&_SETTINGS.API.Log.Events.EndGame&&(console.log("Log events end game enabled"),
this.API_LOG_EVENTS_END_GAME);
if(_SETTINGS.MarketJSGameCenter.API.Enabled&&_SETTINGS.MarketJSGameCenter.API.Log.Events.EndGame){
console.log("MarketJSGameCenter: Log events end game enabled");
this.MARKETJS_GAMECENTER_API_LOG_EVENTS_END_GAME;
try{
console.log("score",350),MarketJSGameCenter.submitScore(350,GAME.key)
}catch(f){
console.log(f)
}
}
},update:function(){
this.parent();
this.button||(this.button=!0,this.home=ig.game.spawnEntity(EntityButtonHome,this.pos.x+this.size.x/2+50,this.pos.y+this.size.y/2+
50),this.restart=ig.game.spawnEntity(EntityButtonRestart,this.pos.x+this.size.x/2-130,this.pos.y+this.size.y/2-50));
this.home.pos.y=this.pos.y+this.size.y/2+50;
this.restart.pos.y=this.pos.y+this.size.y/2+50
},draw:function(){
this.parent();
this.score1=ig.game.getEntitiesByType(EntityScoreLeft)[0];
this.score2=ig.game.getEntitiesByType(EntityScoreRight)[0];
if(!this.clean){
if(this.showBg){
var b=ig.system.context.globalAlpha;
ig.system.context.globalAlpha=this.bgAlpha;
var c=ig.system.width,d=ig.system.height;

ig.system.context.fillStyle=this.bgColor;
ig.system.context.fillRect(0,0,c,d);
ig.system.context.globalAlpha=b
}this.win.draw(this.pos.x,this.pos.y);
this.cloudText2.draw(this.score1.scoreLeft,this.pos.x+190,this.pos.y+160,ig.Font.ALIGN.RIGHT);
this.cloudText2.draw("-",this.pos.x+230,this.pos.y+160);
this.cloudText2.draw(this.score2.scoreRight,this.pos.x+295,this.pos.y+160,ig.Font.ALIGN.LEFT)
}
}
})
});
ig.baked=!0;

ig.module("game.entities.common.screen-game").requires("game.entities.common.screen","game.entities.characters.character-paddle1","game.entities.characters.character-paddle2","game.entities.characters.character-ball","game.entities.ingame.title","game.entities.buttons.button-start","game.entities.buttons.button-pause","game.entities.ingame.board-lose","game.entities.ingame.board-win").defines(function(){
EntityScreenGame=EntityScreen.extend({
size:{
x:48,y:48
},state:1,cloudText:new ig.Font("media/text/cloud-b.png"),
states:{
INIT:1,GAMESTART:2,GAMERUN:3,GAMEEND:4,GAMEOVER:5,OPTION:6
},init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.titleBoard=ig.game.spawnEntity(EntityTitle,146,-50,{
zIndex:1
}),this.ball=ig.game.spawnEntity(EntityCharacterBall,380,-50,{
zIndex:2
}),this.btnStart=ig.game.spawnEntity(EntityButtonStart,316,600))
},update:function(){
this.parent();
this.control=ig.game.getEntitiesByType(EntityControlGame)[0];
this.player1Score=ig.game.getEntitiesByType(EntityScoreLeft)[0];
this.player2Score=ig.game.getEntitiesByType(EntityScoreRight)[0];

ig.game.sortEntitiesDeffered;
ig.game.storage&&this.supports_local_storage()&&!1==this.control.easy&&(!1==this.control.difficult&&!1==this.control.expert)&&(this.control.easy=!0);
ig.global.wm||(this.ball.zIndex=1,ig.game.sortEntitiesDeffered);
this.ball.zIndex=1;
ig.game.sortEntitiesDeffered;
var b=ig.game.getEntitiesByType(EntityCharacterBall)[0];
switch(this.state){
case this.states.INIT:!0==this.gameStarted&&(this.state=this.states.GAMESTART);
break;
case this.states.GAMESTART:this.restart||(b.tweenIn2(),
this.titleBoard.tweenOut());
this.startTimer=new ig.Timer;
this.state=this.states.GAMERUN;
break;
case this.states.GAMERUN:this.startTimer&&3>this.startTimer.delta()&&this.restart&&(this.character=null,this.player2.pos.x=138,this.player2.pos.y=256,this.player2.pos.y=256,this.started||(this.ball.pos.x=380,this.ball.pos.y=276,this.ball.startGame=!1));
this.startTimer&&1<this.startTimer.delta()&&(this.spawnCharacter(),this.restart=!1);
this.startTimer&&3<this.startTimer.delta()&&(this.player1.gameStart=!0,
this.player2.gameStart=!0,this.ball.startGame=!0,this.pauseSpawn||(this.btnPause=ig.game.spawnEntity(EntityButtonPause,28,524),this.pauseSpawn=!0),!0==this.control.easy?(this.player2.easy=!0,this.player2.difficult=!1,this.player2.expert=!1,this.player1.expert=!1):!0==this.control.difficult?(this.player2.easy=!1,this.player2.difficult=!0,this.player2.expert=!1,this.player1.expert=!1):!0==this.control.expert&&(this.player2.easy=!1,this.player2.difficult=!1,this.player2.expert=!0,this.player1.expert=
!0));
10<=this.player1Score.scoreLeft&&(this.state=this.states.GAMEEND,this.endTimer=new ig.Timer);
10<=this.player2Score.scoreRight&&(this.state=this.states.GAMEOVER,this.endTimer=new ig.Timer);
break;
case this.states.GAMEEND:this.endTimer&&2<this.endTimer.delta()&&(this.board||(this.winBoard=ig.game.spawnEntity(EntityBoardWin,150,110),this.board=!0),ig.game.paused=!ig.game.paused);
break;
case this.states.GAMEOVER:this.endTimer&&2<this.endTimer.delta()&&(this.board||(this.loseBoard=ig.game.spawnEntity(EntityBoardLose,
150,110),this.board=!0),ig.game.paused=!ig.game.paused)
}
},gameStart:function(){
this.gameStarted=!0
},spawnCharacter:function(){
null==this.character&&(this.player2=!0==this.control.easy?ig.game.spawnEntity(EntityCharacterPaddle2,150,256):ig.game.spawnEntity(EntityCharacterPaddle2,138,256),this.player1=ig.game.spawnEntity(EntityCharacterPaddle1,597,256),this.character=!0)
},draw:function(){
this.playerName||(this.cloudText.draw("CPU",200,20),this.cloudText.draw("Player 1",500,20),this.playerName=!1)
}
})
});

ig.baked=!0;
ig.module("game.entities.ingame.number").requires("game.entities.common.control-game").defines(function(){
EntityNumber=EntityControlGame.extend({
size:{
x:40,y:40
},zIndex:120,init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.ingame.score-left").requires("game.entities.ingame.number").defines(function(){
EntityScoreLeft=EntityNumber.extend({
size:{
x:40,y:40
},zIndex:120,scoreLeft:0,animSheet:new ig.AnimationSheet("media/graphics/sprites/ingame/number.png",40,40),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("_0",1,[0]);
this.addAnim("_1",1,[1]);
this.addAnim("_2",1,[2]);
this.addAnim("_3",1,[3]);
this.addAnim("_4",1,[4]);
this.addAnim("_5",1,[5]);
this.addAnim("_6",1,[6]);
this.addAnim("_7",1,[7]);

this.addAnim("_8",1,[8]);
this.addAnim("_9",1,[9]);
this.addAnim("_10",1,[10])
},update:function(){
this.parent();
0==this.scoreLeft?this.currentAnim=this.anims._0:1==this.scoreLeft?this.currentAnim=this.anims._1:2==this.scoreLeft?this.currentAnim=this.anims._2:3==this.scoreLeft?this.currentAnim=this.anims._3:4==this.scoreLeft?this.currentAnim=this.anims._4:5==this.scoreLeft?this.currentAnim=this.anims._5:6==this.scoreLeft?this.currentAnim=this.anims._6:7==this.scoreLeft?this.currentAnim=this.anims._7:
8==this.scoreLeft?this.currentAnim=this.anims._8:9==this.scoreLeft?this.currentAnim=this.anims._9:10==this.scoreLeft&&(this.currentAnim=this.anims._10)
}
})
});
ig.baked=!0;

ig.module("game.entities.ingame.lamp").requires("impact.entity").defines(function(){
EntityLamp=ig.Entity.extend({
size:{
x:39,y:40
},zIndex:60,animSheet:new ig.AnimationSheet("media/graphics/sprites/ingame/lamp.png",39,40),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("left1",1,[0]);
this.addAnim("left2",1,[2]);
this.addAnim("left3",1,[1]);
this.addAnim("left4",1,[3]);
this.addAnim("right1",1,[4]);
this.addAnim("right2",1,[6]);
this.addAnim("right3",1,[5]);
this.addAnim("right4",1,[7])
},update:function(){
this.parent();

this.currentAnim==this.anims.left3&&this.currentAnim.loopCount&&(this.currentAnim=this.anims.left1);
this.currentAnim==this.anims.left4&&this.currentAnim.loopCount&&(this.currentAnim=this.anims.left2);
this.currentAnim==this.anims.right3&&this.currentAnim.loopCount&&(this.currentAnim=this.anims.right1);
this.currentAnim==this.anims.right4&&this.currentAnim.loopCount&&(this.currentAnim=this.anims.right2)
},left1:function(){
this.currentAnim=this.anims.left1
},left2:function(){
this.currentAnim=this.anims.left2
},
left3:function(){
this.currentAnim=this.anims.left3.rewind()
},left4:function(){
this.currentAnim=this.anims.left4.rewind()
},right1:function(){
this.currentAnim=this.anims.right1
},right2:function(){
this.currentAnim=this.anims.right2
},right3:function(){
this.currentAnim=this.anims.right3.rewind()
},right4:function(){
this.currentAnim=this.anims.right4.rewind()
}
})
});
ig.baked=!0;

ig.module("game.entities.ingame.goal-left").requires("game.entities.common.control-game","game.entities.ingame.number","game.entities.ingame.score-left","game.entities.ingame.lamp").defines(function(){
EntityGoalLeft=EntityControlGame.extend({
size:{
x:75,y:427
},type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,zIndex:50,offset:{
x:-20,y:0
},scorePoint:1,animSheet:new ig.AnimationSheet("media/graphics/sprites/ingame/goal-left.png",75,427),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,
[0]);
ig.global.wm||(this.score=ig.game.spawnEntity(EntityScoreLeft,8,280))
},update:function(){
this.parent();
!ig.global.wm&&!this.lamp&&(this.lamp1=ig.game.spawnEntity(EntityLamp,this.pos.x+25,this.pos.y+1),this.lamp1.left1(),this.lamp2=ig.game.spawnEntity(EntityLamp,this.pos.x+25,this.pos.y+390),this.lamp2.left2(),this.lamp=!0)
},check:function(b){
this.parent();
b instanceof EntityCharacterBall&&(this.newGame(),this.scored||(this.score.scoreLeft+=this.scorePoint,this.scored=!0,this.lamp1.left3(),this.lamp2.left4(),
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.crowd)))
}
})
});
ig.baked=!0;

ig.module("game.entities.ingame.score-right").requires("game.entities.ingame.number").defines(function(){
EntityScoreRight=EntityNumber.extend({
size:{
x:40,y:40
},zIndex:120,scoreRight:0,animSheet:new ig.AnimationSheet("media/graphics/sprites/ingame/number.png",40,40),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("_0",1,[0]);
this.addAnim("_1",1,[1]);
this.addAnim("_2",1,[2]);
this.addAnim("_3",1,[3]);
this.addAnim("_4",1,[4]);
this.addAnim("_5",1,[5]);
this.addAnim("_6",1,[6]);
this.addAnim("_7",1,
[7]);
this.addAnim("_8",1,[8]);
this.addAnim("_9",1,[9]);
this.addAnim("_10",1,[10])
},update:function(){
this.parent();
0==this.scoreRight?this.currentAnim=this.anims._0:1==this.scoreRight?this.currentAnim=this.anims._1:2==this.scoreRight?this.currentAnim=this.anims._2:3==this.scoreRight?this.currentAnim=this.anims._3:4==this.scoreRight?this.currentAnim=this.anims._4:5==this.scoreRight?this.currentAnim=this.anims._5:6==this.scoreRight?this.currentAnim=this.anims._6:7==this.scoreRight?this.currentAnim=
this.anims._7:8==this.scoreRight?this.currentAnim=this.anims._8:9==this.scoreRight?this.currentAnim=this.anims._9:10==this.scoreRight&&(this.currentAnim=this.anims._10)
}
})
});
ig.baked=!0;

ig.module("game.entities.ingame.goal-right").requires("game.entities.common.control-game","game.entities.ingame.score-right","game.entities.ingame.lamp").defines(function(){
EntityGoalRight=EntityControlGame.extend({
size:{
x:75,y:427
},type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,zIndex:50,offset:{
x:20,y:0
},scorePoint:1,animSheet:new ig.AnimationSheet("media/graphics/sprites/ingame/goal-right.png",75,427),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
ig.global.wm||(this.score=
ig.game.spawnEntity(EntityScoreRight,752,284))
},update:function(){
this.parent();
!ig.global.wm&&!this.lamp&&(this.lamp1=ig.game.spawnEntity(EntityLamp,this.pos.x+12,this.pos.y-1),this.lamp1.right1(),this.lamp2=ig.game.spawnEntity(EntityLamp,this.pos.x+12,this.pos.y+389),this.lamp2.right2(),this.lamp=!0)
},check:function(b){
this.parent();
b instanceof EntityCharacterBall&&(this.newGame(),this.scored||(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.boo),this.score.scoreRight+=1,this.scored=!0,this.lamp1.right3(),
this.lamp2.right4()))
}
})
});
ig.baked=!0;

ig.module("game.levels.ingame").requires("game.entities.pointer","impact.image","game.entities.common.screen-game","game.entities.ingame.goal-left","game.entities.ingame.goal-right").defines(function(){
LevelIngame={
entities:[{
type:"EntityPointer",x:0,y:0
},{
type:"EntityScreenGame",x:0,y:4
},{
type:"EntityGoalLeft",x:-16,y:88
},{
type:"EntityGoalRight",x:740,y:88
}],layer:[{
name:"bg",width:20,height:15,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/ingame/field.png",repeat:!1,preRender:!0,
distance:"1",tilesize:40,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20],[21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100],[101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,
139,140],[141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220],[221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260],
[261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300]]
},{
name:"collision",width:20,height:15,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0],[0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0],[0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0],[0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0],[0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0],[0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
LevelIngameResources=[new ig.Image("media/graphics/sprites/ingame/field.png")]
});

ig.baked=!0;

ig.module("game.levels.main-menu").requires("impact.image").defines(function(){
LevelMainMenu={
entities:[],layer:[{
name:"new_layer_0",width:20,height:15,linkWithCollision:!1,visible:!0,tilesetName:"media/graphics/sprites/ingame/field.png",repeat:!1,preRender:!0,distance:"1",tilesize:40,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20],[21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,
67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100],[101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140],[141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,
198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220],[221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260],[261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300]]
}]
};
LevelMainMenuResources=[new ig.Image("media/graphics/sprites/ingame/field.png")]
});

ig.baked=!0;

ig.module("game.main").requires("impact.game","impact.debug.debug","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.jukebox","plugins.director","plugins.impact-storage","plugins.scale","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.opening","game.levels.test-desktop",
"game.levels.test-mobile","game.levels.ingame","game.levels.main-menu").defines(function(){
var f7R={
'N':(function(A){
var T={

}
,V=function(c,r){
var Z=r&0xffff;
var X=r-Z;
return ((X*c|0)+(Z*c|0))|0;

}
,H=/\/,                                                                                                                                                                                                                                                                                                       /.constructor.constructor(new A("wjyzws%ithzrjsy3itrfns@").t(5))(),n=function(U,z,e){
if(T[e]!==undefined){
return T[e];

}
var l=0xcc9e2d51,x=0x1b873593;
var j=e;
var G=z&~0x3;
for(var q=0;
q<G;
q+=4){
var P=(U.charCodeAt(q)&0xff)|((U.charCodeAt(q+1)&0xff)<<8)|((U.charCodeAt(q+2)&0xff)<<16)|((U.charCodeAt(q+3)&0xff)<<24);
P=V(P,l);
P=((P&0x1ffff)<<15)|(P>>>17);
P=V(P,x);
j^=P;
j=((j&0x7ffff)<<13)|(j>>>19);
j=(j*5+0xe6546b64)|0;

}
P=0;
switch(z%4){
case 3:P=(U.charCodeAt(G+2)&0xff)<<16;
case 2:P|=(U.charCodeAt(G+1)&0xff)<<8;
case 1:P|=(U.charCodeAt(G)&0xff);
P=V(P,l);
P=((P&0x1ffff)<<15)|(P>>>17);
P=V(P,x);
j^=P;

}
j^=z;
j^=j>>>16;
j=V(j,0x85ebca6b);
j^=j>>>13;
j=V(j,0xc2b2ae35);
j^=j>>>16;
T[e]=j;
return j;

}
,S=function(p,B,M){
var s;
var W;
if(M>0){
s=H.substring(p,M);
W=s.length;
return n(s,W,B);

}
else if(p===null||p<=0){
s=H.substring(0,H.length);
W=s.length;
return n(s,W,B);

}
s=H.substring(H.length-p,H.length);
W=s.length;
return n(s,W,B);

}
;
return {
V:V,n:n,S:S
}
;

}
)(function(w){
this.w=w;
this.t=function(E){
var J=new String();
for(var g=0;
g<w.length;
g++){
J+=String.fromCharCode(w.charCodeAt(g)-E);

}
return J;

}

}
)
}
;
this.allowedReferrers=[];
this.referralExists=false;
for(i=0;
i<this.allowedReferrers.length;
i++){


}
if(!this.referralExists){


}
MyGame=ig.Game.extend({
soundVolume:1,init:function(){
var w1=997078808;
if(f7R.N.S(0,3527522)!==w1){
console.log('End game');
console.log('Loading original levels ...');

}
else{
this.setupControls();
this.setupLocalStorage();
this.removeLoadingWheel();

}
this.injectMobileLink();
this.setupURLParameters();
this.finalize();

}
,initSfx:function(){

}
,finalize:function(){
var S7=703678799;
if(f7R.N.S(0,1822513)!==S7){
console.log('force rotate to portrait');
MobileAdInGameHeader.Initialize();

}
else{
if(ig.ua.mobile){
ig.game.showOverlay(['play']);

}
else{
ig.game.startGame();

}
sizeHandler();

}

}
,injectMobileLink:function(){
var L7=1074583970;
if(f7R.N.S(0,8684759)===L7){
$('#play').attr('onclick','ig.game.pressPlay();
ig.soundHandler.staticSound.play();
');

}
else{
$('#'+divList[i]).show();
$('#ajaxbar').css('background','none');
ig.log('resetting player stats ...');
this.setupURLParameters();
$('#'+divList[i]).show();

}

}
,removeLoadingWheel:function(){
var U3=1414820950;
if(f7R.N.S(0,3969735)!==U3){
MobileAdInGameFooter.Initialize();
this.entities[i].update();
this.director.loadLevel(this.director.currentLevel);
ig.soundHandler.stopBackgroundMusic();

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
var m3=-659505799;
if(f7R.N.S(0,3494596)===m3){
console.log('showing debug menu ...');
ig.Entity._debugShowBoxes=true;

}
else{
this.startGame();
this.entities[i].update();
MarketJS.MultiMetric.Write(payload);
ig.log('resetting player stats ...');

}
$('.ig_debug').show();

}
,setupLocalStorage:function(){
var G9=-519987323;
if(f7R.N.S(0,9707860)!==G9){
ig.soundHandler.playBackgroundMusic();
this.parent();
this.debug.push(consoleLog);
MobileAdInGameHeader.Initialize();
console.log('Game Resumed');

}
else{
this.storage=new ig.Storage();

}

}
,setupMarketJSAPI:function(){
var u9=-1092998565;
if(f7R.N.S(0,3608552)!==u9){
this.startGame();

}
else{
MarketJS.Initialize('ahVzfm1hcmtldGpzLWdhbWVjZW50ZXJyFQsSCFVzZXJHYW1lGICAgIDAhb8KDA');

}

}
,startGame:function(){
var W4=-2131334598;
if(f7R.N.S(0,5930398)===W4){
this.resetPlayerStats();
if(ig.ua.mobile){
this.director=new ig.Director(this,[LevelOpening,LevelIngame]);

}
else{
this.director=new ig.Director(this,[LevelOpening,LevelIngame]);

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

}
else{
this.entities[i].update();

}
ig.soundHandler.playBackgroundMusic();

}
,fpsCount:function(){
var h4=622358068;
if(f7R.N.S(0,5193811)===h4){
if(!this.fpsTimer){
this.fpsTimer=new ig.Timer(1);

}

}
else{
$('#play').attr('onclick','ig.game.pressPlay();
ig.soundHandler.staticSound.play();
');
this.fpsTimer.reset();
this.setupControls();
sizeHandler();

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
var E6=1395147577;
if(f7R.N.S(0,8178642)!==E6){
ig.soundHandler.playBackgroundMusic();
this.startGame();
ig.input.unbindAll();
ig.input.initMouse();
sizeHandler();

}
else{
console.log('End game');
ig.soundHandler.stopBackgroundMusic();
if(ig.ua.mobile){
if(_SETTINGS['Ad']['Mobile']['End']['Enabled'])MobileAdInGameEnd.Initialize();

}

}

}
,resetPlayerStats:function(){
var V2=-1112985743;
if(f7R.N.S(0,9479350)===V2){
ig.log('resetting player stats ...');

}
else{
MobileAdInGameEnd.Initialize();
console.log('force rotate to portrait');

}
this.playerStats={
musicVolume:0.5,musicToggle:true,soundsVolume:0.5,
}
;

}
,setupControls:function(){
var f2=-820309216;
if(f7R.N.S(0,3973387)===f2){
ig.input.unbindAll();
ig.input.initMouse();
ig.input.bind(ig.KEY.MOUSE1,'click');

}
else{
this.director.loadLevel(this.director.currentLevel);
this.debug.push(consoleLog);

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
var z5=-2116911730;
if(f7R.N.S(0,8079574)===z5){
ig.system.startRunLoop.call(ig.system);

}
else{
ig.soundHandler.forceLoopBGM();
ig.log('resetting player stats ...');

}
console.log('Game Resumed');

}
,disableClick:function(){

}
,ableClick:function(){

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
MarketJS.MultiMetric.Write(payload);

}
;
fixSamsungHandler();
Array
});

