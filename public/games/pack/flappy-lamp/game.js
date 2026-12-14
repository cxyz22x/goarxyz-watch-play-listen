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
function d(j,b,l){
if(l===c&&1===j.nodeType)if(l="data-"+b.replace(sc,"-$1").toLowerCase(),l=j.getAttribute(l),"string"==typeof l){
try{
l="true"===l?!0:"false"===l?!1:"null"===l?null:+l+""===l?+l:tc.test(l)?f.parseJSON(l):l
}catch(N){

}f.data(j,b,l)
}else l=c;
return l
}function e(j){
for(var b in j)if(!("data"===b&&f.isEmptyObject(j[b]))&&"toJSON"!==b)return!1;
return!0
}function g(){
return!1
}function n(){
return!0
}function t(j){
return!j||!j.parentNode||11===j.parentNode.nodeType
}function y(j,
b){
do j=j[b];
while(j&&1!==j.nodeType);
return j
}function s(j,b,l){
b=b||0;
if(f.isFunction(b))return f.grep(j,function(j,c){
return!!b.call(j,c,j)===l
});
if(b.nodeType)return f.grep(j,function(j){
return j===b===l
});
if("string"==typeof b){
var c=f.grep(j,function(j){
return 1===j.nodeType
});
if(uc.test(b))return f.filter(b,c,!l);
b=f.filter(b,c)
}return f.grep(j,function(j){
return 0<=f.inArray(j,b)===l
})
}function v(j){
var b=wb.split("|");
j=j.createDocumentFragment();
if(j.createElement)for(;
b.length;
)j.createElement(b.pop());

return j
}function z(j,b){
if(1===b.nodeType&&f.hasData(j)){
var l,c,d;
c=f._data(j);
var A=f._data(b,c),u=c.events;
if(u)for(l in delete A.handle,A.events={

},u){
c=0;
for(d=u[l].length;
c<d;
c++)f.event.add(b,l,u[l][c])
}A.data&&(A.data=f.extend({

},A.data))
}
}function m(j,b){
var l;
1===b.nodeType&&(b.clearAttributes&&b.clearAttributes(),b.mergeAttributes&&b.mergeAttributes(j),l=b.nodeName.toLowerCase(),"object"===l?(b.parentNode&&(b.outerHTML=j.outerHTML),f.support.html5Clone&&j.innerHTML&&!f.trim(b.innerHTML)&&
(b.innerHTML=j.innerHTML)):"input"===l&&xb.test(j.type)?(b.defaultChecked=b.checked=j.checked,b.value!==j.value&&(b.value=j.value)):"option"===l?b.selected=j.defaultSelected:"input"===l||"textarea"===l?b.defaultValue=j.defaultValue:"script"===l&&b.text!==j.text&&(b.text=j.text),b.removeAttribute(f.expando))
}function q(j){
return"undefined"!=typeof j.getElementsByTagName?j.getElementsByTagName("*"):"undefined"!=typeof j.querySelectorAll?j.querySelectorAll("*"):[]
}function r(j){
xb.test(j.type)&&(j.defaultChecked=
j.checked)
}function x(j,b){
if(b in j)return b;
for(var l=b.charAt(0).toUpperCase()+b.slice(1),c=b,f=yb.length;
f--;
)if(b=yb[f]+l,b in j)return b;
return c
}function M(j,b){
return j=b||j,"none"===f.css(j,"display")||!f.contains(j.ownerDocument,j)
}function F(j,b){
for(var l,c,d=[],A=0,u=j.length;
A<u;
A++)l=j[A],l.style&&(d[A]=f._data(l,"olddisplay"),b?(!d[A]&&"none"===l.style.display&&(l.style.display=""),""===l.style.display&&M(l)&&(d[A]=f._data(l,"olddisplay",P(l.nodeName)))):(c=Q(l,"display"),!d[A]&&"none"!==
c&&f._data(l,"olddisplay",c)));
for(A=0;
A<u;
A++)if(l=j[A],l.style&&(!b||"none"===l.style.display||""===l.style.display))l.style.display=b?d[A]||"":"none";
return j
}function C(j,b,l){
return(j=vc.exec(b))?Math.max(0,j[1]-(l||0))+(j[2]||"px"):b
}function Xa(j,b,l,c){
b=l===(c?"border":"content")?4:"width"===b?1:0;
for(var d=0;
4>b;
b+=2)"margin"===l&&(d+=f.css(j,l+ea[b],!0)),c?("content"===l&&(d-=parseFloat(Q(j,"padding"+ea[b]))||0),"margin"!==l&&(d-=parseFloat(Q(j,"border"+ea[b]+"Width"))||0)):(d+=parseFloat(Q(j,
"padding"+ea[b]))||0,"padding"!==l&&(d+=parseFloat(Q(j,"border"+ea[b]+"Width"))||0));
return d
}function G(j,b,l){
var c="width"===b?j.offsetWidth:j.offsetHeight,d=!0,A=f.support.boxSizing&&"border-box"===f.css(j,"boxSizing");
if(0>=c||null==c){
c=Q(j,b);
if(0>c||null==c)c=j.style[b];
if(ya.test(c))return c;
d=A&&(f.support.boxSizingReliable||c===j.style[b]);
c=parseFloat(c)||0
}return c+Xa(j,b,l||(A?"border":"content"),d)+"px"
}function P(j){
if(Ya[j])return Ya[j];
var b=f("<"+j+">").appendTo(B.body),l=b.css("display");

b.remove();
if("none"===l||""===l){
la=B.body.appendChild(la||f.extend(B.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!ma||!la.createElement)ma=(la.contentWindow||la.contentDocument).document,ma.write("<!doctype html><html><body>"),ma.close();
b=ma.body.appendChild(ma.createElement(j));
l=Q(b,"display");
B.body.removeChild(la)
}return Ya[j]=l,l
}function L(j,b,l,c){
var d;
if(f.isArray(b))f.each(b,function(b,p){
l||wc.test(j)?c(j,p):L(j+"["+("object"==typeof p?b:"")+"]",p,l,c)
});
else if(!l&&
"object"===f.type(b))for(d in b)L(j+"["+d+"]",b[d],l,c);
else c(j,b)
}function za(j){
return function(b,l){
"string"!=typeof b&&(l=b,b="*");
var c,d,A=b.toLowerCase().split(fa),u=0,m=A.length;
if(f.isFunction(l))for(;
u<m;
u++)c=A[u],(d=/^\+/.test(c))&&(c=c.substr(1)||"*"),c=j[c]=j[c]||[],c[d?"unshift":"push"](l)
}
}function na(j,b,l,f,d,A){
d=d||b.dataTypes[0];
A=A||{

};
A[d]=!0;
var u;
d=j[d];
for(var m=0,e=d?d.length:0,g=j===Za;
m<e&&(g||!u);
m++)u=d[m](b,l,f),"string"==typeof u&&(!g||A[u]?u=c:(b.dataTypes.unshift(u),
u=na(j,b,l,f,u,A)));
return(g||!u)&&!A["*"]&&(u=na(j,b,l,f,"*",A)),u
}function sa(j,b){
var l,N,d=f.ajaxSettings.flatOptions||{

};
for(l in b)b[l]!==c&&((d[l]?j:N||(N={

}))[l]=b[l]);
N&&f.extend(!0,j,N)
}function zb(){
try{
return new b.XMLHttpRequest
}catch(j){

}
}function Ab(){
return setTimeout(function(){
Aa=c
},0),Aa=f.now()
}function Bb(j,b,l){
var c,d=0,A=Ba.length,u=f.Deferred().always(function(){
delete m.elem
}),m=function(){
for(var b=Aa||Ab(),b=Math.max(0,e.startTime+e.duration-b),p=1-(b/e.duration||0),l=
0,c=e.tweens.length;
l<c;
l++)e.tweens[l].run(p);
return u.notifyWith(j,[e,p,b]),1>p&&c?b:(u.resolveWith(j,[e]),!1)
},e=u.promise({
elem:j,props:f.extend({

},b),opts:f.extend(!0,{
specialEasing:{

}
},l),originalProperties:b,originalOptions:l,startTime:Aa||Ab(),duration:l.duration,tweens:[],createTween:function(b,p){
var l=f.Tween(j,e.opts,b,p,e.opts.specialEasing[b]||e.opts.easing);
return e.tweens.push(l),l
},stop:function(b){
for(var p=0,l=b?e.tweens.length:0;
p<l;
p++)e.tweens[p].run(1);
return b?u.resolveWith(j,
[e,b]):u.rejectWith(j,[e,b]),this
}
});
b=e.props;
l=e.opts.specialEasing;
var g,q,r,n;
for(c in b)if(g=f.camelCase(c),q=l[g],r=b[c],f.isArray(r)&&(q=r[1],r=b[c]=r[0]),c!==g&&(b[g]=r,delete b[c]),(n=f.cssHooks[g])&&"expand"in n)for(c in r=n.expand(r),delete b[g],r)c in b||(b[c]=r[c],l[c]=q);
else l[g]=q;
for(;
d<A;
d++)if(c=Ba[d].call(e,j,b,e.opts))return c;
var s=e;
f.each(b,function(j,b){
for(var p=(ta[j]||[]).concat(ta["*"]),l=0,c=p.length;
l<c&&!p[l].call(s,j,b);
l++);

});
return f.isFunction(e.opts.start)&&e.opts.start.call(j,
e),f.fx.timer(f.extend(m,{
anim:e,queue:e.opts.queue,elem:j
})),e.progress(e.opts.progress).done(e.opts.done,e.opts.complete).fail(e.opts.fail).always(e.opts.always)
}function S(j,b,l,c,f){
return new S.prototype.init(j,b,l,c,f)
}function Ca(j,b){
var l,c={
height:j
},f=0;
for(b=b?1:0;
4>f;
f+=2-b)l=ea[f],c["margin"+l]=c["padding"+l]=j;
return b&&(c.opacity=c.width=j),c
}function Cb(j){
return f.isWindow(j)?j:9===j.nodeType?j.defaultView||j.parentWindow:!1
}var Db,Da,B=b.document,yc=b.location,zc=b.navigator,Ac=
b.jQuery,Bc=b.$,Eb=Array.prototype.push,aa=Array.prototype.slice,Fb=Array.prototype.indexOf,Cc=Object.prototype.toString,$a=Object.prototype.hasOwnProperty,ab=String.prototype.trim,f=function(j,b){
return new f.fn.init(j,b,Db)
},Ea=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Dc=/\S/,fa=/\s+/,Ec=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Fc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Gb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Gc=/^[\],:{

}\s]*$/,Hc=/(?:^|:|,)(?:\s*\[)+/g,Ic=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,Jc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,
Kc=/^-ms-/,Lc=/-([\da-z])/gi,Mc=function(j,b){
return(b+"").toUpperCase()
},Fa=function(){
B.addEventListener?(B.removeEventListener("DOMContentLoaded",Fa,!1),f.ready()):"complete"===B.readyState&&(B.detachEvent("onreadystatechange",Fa),f.ready())
},Hb={

};
f.fn=f.prototype={
constructor:f,init:function(j,b,l){
var N,d;
if(!j)return this;
if(j.nodeType)return this.context=this[0]=j,this.length=1,this;
if("string"==typeof j){
"<"===j.charAt(0)&&">"===j.charAt(j.length-1)&&3<=j.length?N=[null,j,null]:N=Fc.exec(j);

if(N&&(N[1]||!b)){
if(N[1])return b=b instanceof f?b[0]:b,d=b&&b.nodeType?b.ownerDocument||b:B,j=f.parseHTML(N[1],d,!0),Gb.test(N[1])&&f.isPlainObject(b)&&this.attr.call(j,b,!0),f.merge(this,j);
if((b=B.getElementById(N[2]))&&b.parentNode){
if(b.id!==N[2])return l.find(j);
this.length=1;
this[0]=b
}return this.context=B,this.selector=j,this
}return!b||b.jquery?(b||l).find(j):this.constructor(b).find(j)
}return f.isFunction(j)?l.ready(j):(j.selector!==c&&(this.selector=j.selector,this.context=j.context),f.makeArray(j,
this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return aa.call(this)
},get:function(j){
return null==j?this.toArray():0>j?this[this.length+j]:this[j]
},pushStack:function(j,b,l){
j=f.merge(this.constructor(),j);
return j.prevObject=this,j.context=this.context,"find"===b?j.selector=this.selector+(this.selector?" ":"")+l:b&&(j.selector=this.selector+"."+b+"("+l+")"),j
},each:function(j,b){
return f.each(this,j,b)
},ready:function(j){
return f.ready.promise().done(j),
this
},eq:function(j){
return j=+j,-1===j?this.slice(j):this.slice(j,j+1)
},first:function(){
return this.eq(0)
},last:function(){
return this.eq(-1)
},slice:function(){
return this.pushStack(aa.apply(this,arguments),"slice",aa.call(arguments).join(","))
},map:function(j){
return this.pushStack(f.map(this,function(b,l){
return j.call(b,l,b)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Eb,sort:[].sort,splice:[].splice
};
f.fn.init.prototype=f.fn;
f.extend=f.fn.extend=function(){
var j,
b,l,d,D,A,u=arguments[0]||{

},e=1,m=arguments.length,g=!1;
"boolean"==typeof u&&(g=u,u=arguments[1]||{

},e=2);
"object"!=typeof u&&!f.isFunction(u)&&(u={

});
for(m===e&&(u=this,--e);
e<m;
e++)if(null!=(j=arguments[e]))for(b in j)l=u[b],d=j[b],u!==d&&(g&&d&&(f.isPlainObject(d)||(D=f.isArray(d)))?(D?(D=!1,A=l&&f.isArray(l)?l:[]):A=l&&f.isPlainObject(l)?l:{

},u[b]=f.extend(g,A,d)):d!==c&&(u[b]=d));
return u
};
f.extend({
noConflict:function(j){
return b.$===f&&(b.$=Bc),j&&b.jQuery===f&&(b.jQuery=Ac),f
},isReady:!1,
readyWait:1,holdReady:function(j){
j?f.readyWait++:f.ready(!0)
},ready:function(j){
if(!(!0===j?--f.readyWait:f.isReady)){
if(!B.body)return setTimeout(f.ready,1);
f.isReady=!0;
!0!==j&&0<--f.readyWait||(Da.resolveWith(B,[f]),f.fn.trigger&&f(B).trigger("ready").off("ready"))
}
},isFunction:function(j){
return"function"===f.type(j)
},isArray:Array.isArray||function(j){
return"array"===f.type(j)
},isWindow:function(j){
return null!=j&&j==j.window
},isNumeric:function(j){
return!isNaN(parseFloat(j))&&isFinite(j)
},
type:function(j){
return null==j?String(j):Hb[Cc.call(j)]||"object"
},isPlainObject:function(j){
if(!j||"object"!==f.type(j)||j.nodeType||f.isWindow(j))return!1;
try{
if(j.constructor&&!$a.call(j,"constructor")&&!$a.call(j.constructor.prototype,"isPrototypeOf"))return!1
}catch(b){
return!1
}for(var l in j);
return l===c||$a.call(j,l)
},isEmptyObject:function(j){
for(var b in j)return!1;
return!0
},error:function(j){
throw Error(j);

},parseHTML:function(j,b,l){
var c;
return!j||"string"!=typeof j?null:("boolean"==
typeof b&&(l=b,b=0),b=b||B,(c=Gb.exec(j))?[b.createElement(c[1])]:(c=f.buildFragment([j],b,l?null:[]),f.merge([],(c.cacheable?f.clone(c.fragment):c.fragment).childNodes)))
},parseJSON:function(j){
if(!j||"string"!=typeof j)return null;
j=f.trim(j);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(j);
if(Gc.test(j.replace(Ic,"@").replace(Jc,"]").replace(Hc,"")))return(new Function("return "+j))();
f.error("Invalid JSON: "+j)
},parseXML:function(j){
var p,l;
if(!j||"string"!=typeof j)return null;
try{
b.DOMParser?
(l=new DOMParser,p=l.parseFromString(j,"text/xml")):(p=new ActiveXObject("Microsoft.XMLDOM"),p.async="false",p.loadXML(j))
}catch(d){
p=c
}return(!p||!p.documentElement||p.getElementsByTagName("parsererror").length)&&f.error("Invalid XML: "+j),p
},noop:function(){

},globalEval:function(j){
j&&Dc.test(j)&&(b.execScript||function(j){
b.eval.call(b,j)
})(j)
},camelCase:function(j){
return j.replace(Kc,"ms-").replace(Lc,Mc)
},nodeName:function(j,b){
return j.nodeName&&j.nodeName.toLowerCase()===b.toLowerCase()
},
each:function(j,b,l){
var d,D=0,A=j.length,u=A===c||f.isFunction(j);
if(l)if(u)for(d in j){
if(!1===b.apply(j[d],l))break
}else for(;
D<A&&!1!==b.apply(j[D++],l);
);
else if(u)for(d in j){
if(!1===b.call(j[d],d,j[d]))break
}else for(;
D<A&&!1!==b.call(j[D],D,j[D++]);
);
return j
},trim:ab&&!ab.call("\ufeff\u00a0")?function(j){
return null==j?"":ab.call(j)
}:function(j){
return null==j?"":(j+"").replace(Ec,"")
},makeArray:function(j,b){
var l,c=b||[];
return null!=j&&(l=f.type(j),null==j.length||"string"===l||"function"===
l||"regexp"===l||f.isWindow(j)?Eb.call(c,j):f.merge(c,j)),c
},inArray:function(j,b,l){
var c;
if(b){
if(Fb)return Fb.call(b,j,l);
c=b.length;
for(l=l?0>l?Math.max(0,c+l):l:0;
l<c;
l++)if(l in b&&b[l]===j)return l
}return-1
},merge:function(j,b){
var l=b.length,f=j.length,d=0;
if("number"==typeof l)for(;
d<l;
d++)j[f++]=b[d];
else for(;
b[d]!==c;
)j[f++]=b[d++];
return j.length=f,j
},grep:function(j,b,l){
var c,f=[],d=0,u=j.length;
for(l=!!l;
d<u;
d++)c=!!b(j[d],d),l!==c&&f.push(j[d]);
return f
},map:function(j,b,l){
var d,
D,A=[],u=0,e=j.length;
if(j instanceof f||e!==c&&"number"==typeof e&&(0<e&&j[0]&&j[e-1]||0===e||f.isArray(j)))for(;
u<e;
u++)d=b(j[u],u,l),null!=d&&(A[A.length]=d);
else for(D in j)d=b(j[D],D,l),null!=d&&(A[A.length]=d);
return A.concat.apply([],A)
},guid:1,proxy:function(j,b){
var l,d,D;
return"string"==typeof b&&(l=j[b],b=j,j=l),f.isFunction(j)?(d=aa.call(arguments,2),D=function(){
return j.apply(b,d.concat(aa.call(arguments)))
},D.guid=j.guid=j.guid||f.guid++,D):c
},access:function(j,b,l,d,D,A,u){
var e,m=
null==l,g=0,q=j.length;
if(l&&"object"==typeof l){
for(g in l)f.access(j,b,g,l[g],1,A,d);
D=1
}else if(d!==c){
e=u===c&&f.isFunction(d);
m&&(e?(e=b,b=function(b,j,p){
return e.call(f(b),p)
}):(b.call(j,d),b=null));
if(b)for(;
g<q;
g++)b(j[g],l,e?d.call(j[g],g,b(j[g],l)):d,u);
D=1
}return D?j:m?b.call(j):q?b(j[0],l):A
},now:function(){
return(new Date).getTime()
}
});
f.ready.promise=function(j){
if(!Da)if(Da=f.Deferred(),"complete"===B.readyState)setTimeout(f.ready,1);
else if(B.addEventListener)B.addEventListener("DOMContentLoaded",
Fa,!1),b.addEventListener("load",f.ready,!1);
else{
B.attachEvent("onreadystatechange",Fa);
b.attachEvent("onload",f.ready);
var p=!1;
try{
p=null==b.frameElement&&B.documentElement
}catch(l){

}p&&p.doScroll&&function D(){
if(!f.isReady){
try{
p.doScroll("left")
}catch(b){
return setTimeout(D,50)
}f.ready()
}
}()
}return Da.promise(j)
};
f.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,p){
Hb["[object "+p+"]"]=p.toLowerCase()
});
Db=f(B);
var Ib={

};
f.Callbacks=function(b){
var p;
if("string"==
typeof b){
if(!(p=Ib[b])){
p=b;
var l=Ib[p]={

};
p=(f.each(p.split(fa),function(b,j){
l[j]=!0
}),l)
}
}else p=f.extend({

},b);
b=p;
var d,D,A,u,e,m,g=[],q=!b.once&&[],r=function(p){
d=b.memory&&p;
D=!0;
m=u||0;
u=0;
e=g.length;
for(A=!0;
g&&m<e;
m++)if(!1===g[m].apply(p[0],p[1])&&b.stopOnFalse){
d=!1;
break
}A=!1;
g&&(q?q.length&&r(q.shift()):d?g=[]:n.disable())
},n={
add:function(){
if(g){
var p=g.length;
(function xc(p){
f.each(p,function(p,l){
var c=f.type(l);
"function"===c&&(!b.unique||!n.has(l))?g.push(l):l&&l.length&&"string"!==
c&&xc(l)
})
})(arguments);
A?e=g.length:d&&(u=p,r(d))
}return this
},remove:function(){
return g&&f.each(arguments,function(b,j){
for(var p;
-1<(p=f.inArray(j,g,p));
)g.splice(p,1),A&&(p<=e&&e--,p<=m&&m--)
}),this
},has:function(b){
return-1<f.inArray(b,g)
},empty:function(){
return g=[],this
},disable:function(){
return g=q=d=c,this
},disabled:function(){
return!g
},lock:function(){
return q=c,d||n.disable(),this
},locked:function(){
return!q
},fireWith:function(b,j){
return j=j||[],j=[b,j.slice?j.slice():j],g&&(!D||q)&&
(A?q.push(j):r(j)),this
},fire:function(){
return n.fireWith(this,arguments),this
},fired:function(){
return!!D
}
};
return n
};
f.extend({
Deferred:function(b){
var p=[["resolve","done",f.Callbacks("once memory"),"resolved"],["reject","fail",f.Callbacks("once memory"),"rejected"],["notify","progress",f.Callbacks("memory")]],l="pending",c={
state:function(){
return l
},always:function(){
return d.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return f.Deferred(function(j){
f.each(p,function(p,
l){
var c=l[0],N=b[p];
d[l[1]](f.isFunction(N)?function(){
var b=N.apply(this,arguments);
b&&f.isFunction(b.promise)?b.promise().done(j.resolve).fail(j.reject).progress(j.notify):j[c+"With"](this===d?j:this,[b])
}:j[c])
});
b=null
}).promise()
},promise:function(b){
return null!=b?f.extend(b,c):c
}
},d={

};
return c.pipe=c.then,f.each(p,function(b,j){
var f=j[2],e=j[3];
c[j[1]]=f.add;
e&&f.add(function(){
l=e
},p[b^1][2].disable,p[2][2].lock);
d[j[0]]=f.fire;
d[j[0]+"With"]=f.fireWith
}),c.promise(d),b&&b.call(d,d),d
},
when:function(b){
var p=0,l=aa.call(arguments),c=l.length,d=1!==c||b&&f.isFunction(b.promise)?c:0,A=1===d?b:f.Deferred(),u=function(b,j,p){
return function(c){
j[b]=this;
p[b]=1<arguments.length?aa.call(arguments):c;
p===e?A.notifyWith(j,p):--d||A.resolveWith(j,p)
}
},e,m,g;
if(1<c){
e=Array(c);
m=Array(c);
for(g=Array(c);
p<c;
p++)l[p]&&f.isFunction(l[p].promise)?l[p].promise().done(u(p,g,l)).fail(A.reject).progress(u(p,m,e)):--d
}return d||A.resolveWith(g,l),A.promise()
}
});
var Nc=f,bb,O,Ga,ga,Ha,Ia,T,ha,Ja,cb,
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
T=J.getElementsByTagName("input")[0];
O={
leadingWhitespace:3===J.firstChild.nodeType,tbody:!J.getElementsByTagName("tbody").length,htmlSerialize:!!J.getElementsByTagName("link").length,
style:/top/.test(ga.getAttribute("style")),hrefNormalized:"/a"===ga.getAttribute("href"),opacity:/^0.5/.test(ga.style.opacity),cssFloat:!!ga.style.cssFloat,checkOn:"on"===T.value,optSelected:Ia.selected,getSetAttribute:"t"!==J.className,enctype:!!B.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==B.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===B.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
T.checked=!0;
O.noCloneChecked=T.cloneNode(!0).checked;
Ha.disabled=!0;
O.optDisabled=!Ia.disabled;
try{
delete J.test
}catch(Pd){
O.deleteExpando=!1
}!J.addEventListener&&J.attachEvent&&J.fireEvent&&(J.attachEvent("onclick",Jb=function(){
O.noCloneEvent=!1
}),J.cloneNode(!0).fireEvent("onclick"),J.detachEvent("onclick",Jb));
T=B.createElement("input");
T.value="t";
T.setAttribute("type","radio");
O.radioValue="t"===T.value;
T.setAttribute("checked",
"checked");
T.setAttribute("name","t");
J.appendChild(T);
ha=B.createDocumentFragment();
ha.appendChild(J.lastChild);
O.checkClone=ha.cloneNode(!0).cloneNode(!0).lastChild.checked;
O.appendChecked=T.checked;
ha.removeChild(T);
ha.appendChild(J);
if(J.attachEvent)for(cb in{
submit:!0,change:!0,focusin:!0
})Ja="on"+cb,(ua=Ja in J)||(J.setAttribute(Ja,"return;
"),ua="function"==typeof J[Ja]),O[cb+"Bubbles"]=ua;
bb=(f(function(){
var j,p,c,f,d=B.getElementsByTagName("body")[0];
d&&(j=B.createElement("div"),j.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",d.insertBefore(j,d.firstChild),p=B.createElement("div"),j.appendChild(p),p.innerHTML="<table><tr><td></td><td>t</td></tr></table>",c=p.getElementsByTagName("td"),c[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",ua=0===c[0].offsetHeight,c[0].style.display="",c[1].style.display="none",O.reliableHiddenOffsets=ua&&0===c[0].offsetHeight,p.innerHTML="",p.style.cssText="box-sizing:border-box;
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
O.boxSizing=4===p.offsetWidth,O.doesNotIncludeMarginInBodyOffset=1!==d.offsetTop,b.getComputedStyle&&(O.pixelPosition="1%"!==(b.getComputedStyle(p,null)||{

}).top,O.boxSizingReliable="4px"===(b.getComputedStyle(p,null)||{
width:"4px"
}).width,f=B.createElement("div"),f.style.cssText=p.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",f.style.marginRight=f.style.width="0",p.style.width="1px",p.appendChild(f),O.reliableMarginRight=!parseFloat((b.getComputedStyle(f,null)||{

}).marginRight)),
"undefined"!=typeof p.style.zoom&&(p.innerHTML="",p.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",O.inlineBlockNeedsLayout=3===p.offsetWidth,p.style.display="block",p.style.overflow="visible",p.innerHTML="<div></div>",p.firstChild.style.width="5px",O.shrinkWrapBlocks=3!==p.offsetWidth,j.style.zoom=1),d.removeChild(j))
}),ha.removeChild(J),Ga=ga=Ha=Ia=T=ha=J=null,O)
}Nc.support=bb;
var tc=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,sc=/([A-Z])/g;

f.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(f.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(b){
return b=b.nodeType?f.cache[b[f.expando]]:b[f.expando],!!b&&!e(b)
},data:function(b,p,l,d){
if(f.acceptData(b)){
var D,e,u=f.expando,m="string"==typeof p,g=b.nodeType,q=g?f.cache:b,r=g?b[u]:b[u]&&u;
if(r&&q[r]&&(d||q[r].data)||!(m&&l===c)){
r||(g?b[u]=r=f.deletedIds.pop()||f.guid++:r=u);
q[r]||(q[r]={

},
g||(q[r].toJSON=f.noop));
if("object"==typeof p||"function"==typeof p)d?q[r]=f.extend(q[r],p):q[r].data=f.extend(q[r].data,p);
return D=q[r],d||(D.data||(D.data={

}),D=D.data),l!==c&&(D[f.camelCase(p)]=l),m?(e=D[p],null==e&&(e=D[f.camelCase(p)])):e=D,e
}
}
},removeData:function(b,p,c){
if(f.acceptData(b)){
var d,D,A,u=b.nodeType,m=u?f.cache:b,g=u?b[f.expando]:f.expando;
if(m[g]){
if(p&&(d=c?m[g]:m[g].data)){
f.isArray(p)||(p in d?p=[p]:(p=f.camelCase(p),p in d?p=[p]:p=p.split(" ")));
D=0;
for(A=p.length;
D<A;
D++)delete d[p[D]];

if(!(c?e:f.isEmptyObject)(d))return
}if(c||!(delete m[g].data,!e(m[g])))u?f.cleanData([b],!0):f.support.deleteExpando||m!=m.window?delete m[g]:m[g]=null
}
}
},_data:function(b,p,c){
return f.data(b,p,c,!0)
},acceptData:function(b){
var p=b.nodeName&&f.noData[b.nodeName.toLowerCase()];
return!p||!0!==p&&b.getAttribute("classid")===p
}
});
f.fn.extend({
data:function(b,p){
var l,N,D,e,u,m=this[0],g=0,q=null;
if(b===c){
if(this.length&&(q=f.data(m),1===m.nodeType&&!f._data(m,"parsedAttrs"))){
D=m.attributes;
for(u=D.length;
g<
u;
g++)e=D[g].name,e.indexOf("data-")||(e=f.camelCase(e.substring(5)),d(m,e,q[e]));
f._data(m,"parsedAttrs",!0)
}return q
}return"object"==typeof b?this.each(function(){
f.data(this,b)
}):(l=b.split(".",2),l[1]=l[1]?"."+l[1]:"",N=l[1]+"!",f.access(this,function(p){
if(p===c)return q=this.triggerHandler("getData"+N,[l[0]]),q===c&&m&&(q=f.data(m,b),q=d(m,b,q)),q===c&&l[1]?this.data(l[0]):q;
l[1]=p;
this.each(function(){
var c=f(this);
c.triggerHandler("setData"+N,l);
f.data(this,b,p);
c.triggerHandler("changeData"+
N,l)
})
},null,p,1<arguments.length,null,!1))
},removeData:function(b){
return this.each(function(){
f.removeData(this,b)
})
}
});
f.extend({
queue:function(b,p,c){
var d;
if(b)return p=(p||"fx")+"queue",d=f._data(b,p),c&&(!d||f.isArray(c)?d=f._data(b,p,f.makeArray(c)):d.push(c)),d||[]
},dequeue:function(b,p){
p=p||"fx";
var c=f.queue(b,p),d=c.length,e=c.shift(),m=f._queueHooks(b,p),u=function(){
f.dequeue(b,p)
};
"inprogress"===e&&(e=c.shift(),d--);
e&&("fx"===p&&c.unshift("inprogress"),delete m.stop,e.call(b,u,m));

!d&&m&&m.empty.fire()
},_queueHooks:function(b,p){
var c=p+"queueHooks";
return f._data(b,c)||f._data(b,c,{
empty:f.Callbacks("once memory").add(function(){
f.removeData(b,p+"queue",!0);
f.removeData(b,c,!0)
})
})
}
});
f.fn.extend({
queue:function(b,p){
var l=2;
return"string"!=typeof b&&(p=b,b="fx",l--),arguments.length<l?f.queue(this[0],b):p===c?this:this.each(function(){
var c=f.queue(this,b,p);
f._queueHooks(this,b);
"fx"===b&&"inprogress"!==c[0]&&f.dequeue(this,b)
})
},dequeue:function(b){
return this.each(function(){
f.dequeue(this,
b)
})
},delay:function(b,p){
return b=f.fx?f.fx.speeds[b]||b:b,p=p||"fx",this.queue(p,function(p,c){
var f=setTimeout(p,b);
c.stop=function(){
clearTimeout(f)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,p){
var l,d=1,e=f.Deferred(),m=this,u=this.length,g=function(){
--d||e.resolveWith(m,[m])
};
"string"!=typeof b&&(p=b,b=c);
for(b=b||"fx";
u--;
)(l=f._data(m[u],b+"queueHooks"))&&l.empty&&(d++,l.empty.add(g));
return g(),e.promise(p)
}
});
var ba,Kb,Lb,Mb=/[\t\r\n]/g,Oc=/\r/g,Pc=/^(?:button|input)$/i,
Qc=/^(?:button|input|object|select|textarea)$/i,Rc=/^a(?:rea|)$/i,Nb=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Ob=f.support.getSetAttribute;
f.fn.extend({
attr:function(b,p){
return f.access(this,f.attr,b,p,1<arguments.length)
},removeAttr:function(b){
return this.each(function(){
f.removeAttr(this,b)
})
},prop:function(b,p){
return f.access(this,f.prop,b,p,1<arguments.length)
},removeProp:function(b){
return b=f.propFix[b]||
b,this.each(function(){
try{
this[b]=c,delete this[b]
}catch(p){

}
})
},addClass:function(b){
var p,c,d,e,m,u,g;
if(f.isFunction(b))return this.each(function(p){
f(this).addClass(b.call(this,p,this.className))
});
if(b&&"string"==typeof b){
p=b.split(fa);
c=0;
for(d=this.length;
c<d;
c++)if(e=this[c],1===e.nodeType)if(!e.className&&1===p.length)e.className=b;
else{
m=" "+e.className+" ";
u=0;
for(g=p.length;
u<g;
u++)0>m.indexOf(" "+p[u]+" ")&&(m+=p[u]+" ");
e.className=f.trim(m)
}
}return this
},removeClass:function(b){
var p,
l,d,e,m,u,g;
if(f.isFunction(b))return this.each(function(p){
f(this).removeClass(b.call(this,p,this.className))
});
if(b&&"string"==typeof b||b===c){
p=(b||"").split(fa);
u=0;
for(g=this.length;
u<g;
u++)if(d=this[u],1===d.nodeType&&d.className){
l=(" "+d.className+" ").replace(Mb," ");
e=0;
for(m=p.length;
e<m;
e++)for(;
0<=l.indexOf(" "+p[e]+" ");
)l=l.replace(" "+p[e]+" "," ");
d.className=b?f.trim(l):""
}
}return this
},toggleClass:function(b,p){
var c=typeof b,d="boolean"==typeof p;
return f.isFunction(b)?this.each(function(c){
f(this).toggleClass(b.call(this,
c,this.className,p),p)
}):this.each(function(){
if("string"===c)for(var e,m=0,u=f(this),g=p,q=b.split(fa);
e=q[m++];
)g=d?g:!u.hasClass(e),u[g?"addClass":"removeClass"](e);
else if("undefined"===c||"boolean"===c)this.className&&f._data(this,"__className__",this.className),this.className=this.className||!1===b?"":f._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var p=0,c=this.length;
p<c;
p++)if(1===this[p].nodeType&&0<=(" "+this[p].className+" ").replace(Mb," ").indexOf(b))return!0;

return!1
},val:function(b){
var p,l,d,e=this[0];
if(arguments.length)return d=f.isFunction(b),this.each(function(l){
var e,m=f(this);
if(1===this.nodeType&&(d?e=b.call(this,l,m.val()):e=b,null==e?e="":"number"==typeof e?e+="":f.isArray(e)&&(e=f.map(e,function(b){
return null==b?"":b+""
})),p=f.valHooks[this.type]||f.valHooks[this.nodeName.toLowerCase()],!p||!("set"in p)||p.set(this,e,"value")===c))this.value=e
});
if(e)return p=f.valHooks[e.type]||f.valHooks[e.nodeName.toLowerCase()],p&&"get"in p&&(l=p.get(e,
"value"))!==c?l:(l=e.value,"string"==typeof l?l.replace(Oc,""):null==l?"":l)
}
});
f.extend({
valHooks:{
option:{
get:function(b){
var p=b.attributes.value;
return!p||p.specified?b.value:b.text
}
},select:{
get:function(b){
var p,c,d=b.selectedIndex,e=[],m=b.options,u="select-one"===b.type;
if(0>d)return null;
b=u?d:0;
for(c=u?d+1:m.length;
b<c;
b++)if(p=m[b],p.selected&&(f.support.optDisabled?!p.disabled:null===p.getAttribute("disabled"))&&(!p.parentNode.disabled||!f.nodeName(p.parentNode,"optgroup"))){
p=f(p).val();

if(u)return p;
e.push(p)
}return u&&!e.length&&m.length?f(m[d]).val():e
},set:function(b,p){
var c=f.makeArray(p);
return f(b).find("option").each(function(){
this.selected=0<=f.inArray(f(this).val(),c)
}),c.length||(b.selectedIndex=-1),c
}
}
},attrFn:{

},attr:function(b,p,l,d){
var e,m,u=b.nodeType;
if(b&&!(3===u||8===u||2===u)){
if(d&&f.isFunction(f.fn[p]))return f(b)[p](l);
if("undefined"==typeof b.getAttribute)return f.prop(b,p,l);
(d=1!==u||!f.isXMLDoc(b))&&(p=p.toLowerCase(),m=f.attrHooks[p]||(Nb.test(p)?Kb:
ba));
if(l!==c){
if(null===l){
f.removeAttr(b,p);
return
}return m&&"set"in m&&d&&(e=m.set(b,l,p))!==c?e:(b.setAttribute(p,l+""),l)
}return m&&"get"in m&&d&&null!==(e=m.get(b,p))?e:(e=b.getAttribute(p),null===e?c:e)
}
},removeAttr:function(b,p){
var c,d,e,m,u=0;
if(p&&1===b.nodeType)for(d=p.split(fa);
u<d.length;
u++)(e=d[u])&&(c=f.propFix[e]||e,m=Nb.test(e),m||f.attr(b,e,""),b.removeAttribute(Ob?e:c),m&&c in b&&(b[c]=!1))
},attrHooks:{
type:{
set:function(b,p){
if(Pc.test(b.nodeName)&&b.parentNode)f.error("type property can't be changed");

else if(!f.support.radioValue&&"radio"===p&&f.nodeName(b,"input")){
var c=b.value;
return b.setAttribute("type",p),c&&(b.value=c),p
}
}
},value:{
get:function(b,p){
return ba&&f.nodeName(b,"button")?ba.get(b,p):p in b?b.value:null
},set:function(b,p,c){
if(ba&&f.nodeName(b,"button"))return ba.set(b,p,c);
b.value=p
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",
usemap:"useMap",frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,p,l){
var d,e,m,u=b.nodeType;
if(b&&!(3===u||8===u||2===u))return m=1!==u||!f.isXMLDoc(b),m&&(p=f.propFix[p]||p,e=f.propHooks[p]),l!==c?e&&"set"in e&&(d=e.set(b,l,p))!==c?d:b[p]=l:e&&"get"in e&&null!==(d=e.get(b,p))?d:b[p]
},propHooks:{
tabIndex:{
get:function(b){
var p=b.getAttributeNode("tabindex");
return p&&p.specified?parseInt(p.value,10):Qc.test(b.nodeName)||Rc.test(b.nodeName)&&b.href?0:c
}
}
}
});
Kb={
get:function(b,
p){
var l,d=f.prop(b,p);
return!0===d||"boolean"!=typeof d&&(l=b.getAttributeNode(p))&&!1!==l.nodeValue?p.toLowerCase():c
},set:function(b,p,c){
var d;
return!1===p?f.removeAttr(b,c):(d=f.propFix[c]||c,d in b&&(b[d]=!0),b.setAttribute(c,c.toLowerCase())),c
}
};
Ob||(Lb={
name:!0,id:!0,coords:!0
},ba=f.valHooks.button={
get:function(b,p){
var l;
return l=b.getAttributeNode(p),l&&(Lb[p]?""!==l.value:l.specified)?l.value:c
},set:function(b,p,c){
var f=b.getAttributeNode(c);
return f||(f=B.createAttribute(c),b.setAttributeNode(f)),
f.value=p+""
}
},f.each(["width","height"],function(b,c){
f.attrHooks[c]=f.extend(f.attrHooks[c],{
set:function(b,j){
if(""===j)return b.setAttribute(c,"auto"),j
}
})
}),f.attrHooks.contenteditable={
get:ba.get,set:function(b,c,l){
""===c&&(c="false");
ba.set(b,c,l)
}
});
f.support.hrefNormalized||f.each(["href","src","width","height"],function(b,p){
f.attrHooks[p]=f.extend(f.attrHooks[p],{
get:function(b){
b=b.getAttribute(p,2);
return null===b?c:b
}
})
});
f.support.style||(f.attrHooks.style={
get:function(b){
return b.style.cssText.toLowerCase()||
c
},set:function(b,c){
return b.style.cssText=c+""
}
});
f.support.optSelected||(f.propHooks.selected=f.extend(f.propHooks.selected,{
get:function(b){
b=b.parentNode;
return b&&(b.selectedIndex,b.parentNode&&b.parentNode.selectedIndex),null
}
}));
f.support.enctype||(f.propFix.enctype="encoding");
f.support.checkOn||f.each(["radio","checkbox"],function(){
f.valHooks[this]={
get:function(b){
return null===b.getAttribute("value")?"on":b.value
}
}
});
f.each(["radio","checkbox"],function(){
f.valHooks[this]=f.extend(f.valHooks[this],
{
set:function(b,c){
if(f.isArray(c))return b.checked=0<=f.inArray(f(b).val(),c)
}
})
});
var db=/^(?:textarea|input|select)$/i,Pb=/^([^\.]*|)(?:\.(.+)|)$/,Sc=/(?:^|\s)hover(\.\S+|)\b/,Tc=/^key/,Uc=/^(?:mouse|contextmenu)|click/,Qb=/^(?:focusinfocus|focusoutblur)$/,Rb=function(b){
return f.event.special.hover?b:b.replace(Sc,"mouseenter$1 mouseleave$1")
};
f.event={
add:function(b,p,l,d,e){
var m,u,g,q,r,n,s,v,t;
if(!(3===b.nodeType||8===b.nodeType||!p||!l||!(m=f._data(b)))){
l.handler&&(s=l,l=s.handler,e=s.selector);

l.guid||(l.guid=f.guid++);
(g=m.events)||(m.events=g={

});
(u=m.handle)||(m.handle=u=function(b){
return"undefined"!=typeof f&&(!b||f.event.triggered!==b.type)?f.event.dispatch.apply(u.elem,arguments):c
},u.elem=b);
p=f.trim(Rb(p)).split(" ");
for(m=0;
m<p.length;
m++){
q=Pb.exec(p[m])||[];
r=q[1];
n=(q[2]||"").split(".").sort();
t=f.event.special[r]||{

};
r=(e?t.delegateType:t.bindType)||r;
t=f.event.special[r]||{

};
q=f.extend({
type:r,origType:q[1],data:d,handler:l,guid:l.guid,selector:e,needsContext:e&&f.expr.match.needsContext.test(e),
namespace:n.join(".")
},s);
v=g[r];
if(!v&&(v=g[r]=[],v.delegateCount=0,!t.setup||!1===t.setup.call(b,d,n,u)))b.addEventListener?b.addEventListener(r,u,!1):b.attachEvent&&b.attachEvent("on"+r,u);
t.add&&(t.add.call(b,q),q.handler.guid||(q.handler.guid=l.guid));
e?v.splice(v.delegateCount++,0,q):v.push(q);
f.event.global[r]=!0
}b=null
}
},global:{

},remove:function(b,c,l,d,e){
var m,u,g,q,r,n,s,t,v,x,z=f.hasData(b)&&f._data(b);
if(z&&(s=z.events)){
c=f.trim(Rb(c||"")).split(" ");
for(m=0;
m<c.length;
m++)if(u=Pb.exec(c[m])||
[],g=q=u[1],u=u[2],g){
t=f.event.special[g]||{

};
g=(d?t.delegateType:t.bindType)||g;
v=s[g]||[];
r=v.length;
u=u?RegExp("(^|\\.)"+u.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(n=0;
n<v.length;
n++)x=v[n],(e||q===x.origType)&&(!l||l.guid===x.guid)&&(!u||u.test(x.namespace))&&(!d||d===x.selector||"**"===d&&x.selector)&&(v.splice(n--,1),x.selector&&v.delegateCount--,t.remove&&t.remove.call(b,x));
0===v.length&&r!==v.length&&((!t.teardown||!1===t.teardown.call(b,u,z.handle))&&f.removeEvent(b,
g,z.handle),delete s[g])
}else for(g in s)f.event.remove(b,g+c[m],l,d,!0);
f.isEmptyObject(s)&&(delete z.handle,f.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(j,p,l,d){
if(!l||3!==l.nodeType&&8!==l.nodeType){
var e,m,u,g,q,r,n,s=j.type||j;
g=[];
if(!Qb.test(s+f.event.triggered)&&(0<=s.indexOf("!")&&(s=s.slice(0,-1),e=!0),0<=s.indexOf(".")&&(g=s.split("."),s=g.shift(),g.sort()),l&&!f.event.customEvent[s]||f.event.global[s]))if(j="object"==typeof j?j[f.expando]?
j:new f.Event(s,j):new f.Event(s),j.type=s,j.isTrigger=!0,j.exclusive=e,j.namespace=g.join("."),j.namespace_re=j.namespace?RegExp("(^|\\.)"+g.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,g=0>s.indexOf(":")?"on"+s:"",l){
if(j.result=c,j.target||(j.target=l),p=null!=p?f.makeArray(p):[],p.unshift(j),q=f.event.special[s]||{

},!(q.trigger&&!1===q.trigger.apply(l,p))){
n=[[l,q.bindType||s]];
if(!d&&!q.noBubble&&!f.isWindow(l)){
m=q.delegateType||s;
e=Qb.test(m+s)?l:l.parentNode;
for(u=l;
e;
e=e.parentNode)n.push([e,m]),
u=e;
u===(l.ownerDocument||B)&&n.push([u.defaultView||u.parentWindow||b,m])
}for(m=0;
m<n.length&&!j.isPropagationStopped();
m++)e=n[m][0],j.type=n[m][1],(r=(f._data(e,"events")||{

})[j.type]&&f._data(e,"handle"))&&r.apply(e,p),(r=g&&e[g])&&f.acceptData(e)&&r.apply&&!1===r.apply(e,p)&&j.preventDefault();
return j.type=s,!d&&!j.isDefaultPrevented()&&(!q._default||!1===q._default.apply(l.ownerDocument,p))&&("click"!==s||!f.nodeName(l,"a"))&&f.acceptData(l)&&g&&l[s]&&("focus"!==s&&"blur"!==s||0!==j.target.offsetWidth)&&
!f.isWindow(l)&&(u=l[g],u&&(l[g]=null),f.event.triggered=s,l[s](),f.event.triggered=c,u&&(l[g]=u)),j.result
}
}else for(m in l=f.cache,l)l[m].events&&l[m].events[s]&&f.event.trigger(j,p,l[m].handle.elem,!0)
}
},dispatch:function(j){
j=f.event.fix(j||b.event);
var p,l,d,e,m,u,g=(f._data(this,"events")||{

})[j.type]||[],q=g.delegateCount,r=aa.call(arguments),n=!j.exclusive&&!j.namespace,s=f.event.special[j.type]||{

},v=[];
r[0]=j;
j.delegateTarget=this;
if(!(s.preDispatch&&!1===s.preDispatch.call(this,j))){
if(q&&
(!j.button||"click"!==j.type))for(l=j.target;
l!=this;
l=l.parentNode||this)if(!0!==l.disabled||"click"!==j.type){
e={

};
m=[];
for(p=0;
p<q;
p++)d=g[p],u=d.selector,e[u]===c&&(e[u]=d.needsContext?0<=f(u,this).index(l):f.find(u,this,null,[l]).length),e[u]&&m.push(d);
m.length&&v.push({
elem:l,matches:m
})
}g.length>q&&v.push({
elem:this,matches:g.slice(q)
});
for(p=0;
p<v.length&&!j.isPropagationStopped();
p++){
e=v[p];
j.currentTarget=e.elem;
for(l=0;
l<e.matches.length&&!j.isImmediatePropagationStopped();
l++)if(d=e.matches[l],
n||!j.namespace&&!d.namespace||j.namespace_re&&j.namespace_re.test(d.namespace))j.data=d.data,j.handleObj=d,d=((f.event.special[d.origType]||{

}).handle||d.handler).apply(e.elem,r),d!==c&&(j.result=d,!1===d&&(j.preventDefault(),j.stopPropagation()))
}return s.postDispatch&&s.postDispatch.call(this,j),j.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,c){
return null==b.which&&(b.which=null!=c.charCode?c.charCode:c.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,p){
var l,f,d,e=p.button,m=p.fromElement;
return null==b.pageX&&null!=p.clientX&&(l=b.target.ownerDocument||B,f=l.documentElement,d=l.body,b.pageX=p.clientX+(f&&f.scrollLeft||d&&d.scrollLeft||0)-(f&&f.clientLeft||
d&&d.clientLeft||0),b.pageY=p.clientY+(f&&f.scrollTop||d&&d.scrollTop||0)-(f&&f.clientTop||d&&d.clientTop||0)),!b.relatedTarget&&m&&(b.relatedTarget=m===b.target?p.toElement:m),!b.which&&e!==c&&(b.which=e&1?1:e&2?3:e&4?2:0),b
}
},fix:function(b){
if(b[f.expando])return b;
var c,l,d=b,e=f.event.fixHooks[b.type]||{

},m=e.props?this.props.concat(e.props):this.props;
b=f.Event(d);
for(c=m.length;
c;
)l=m[--c],b[l]=d[l];
return b.target||(b.target=d.srcElement||B),3===b.target.nodeType&&(b.target=b.target.parentNode),
b.metaKey=!!b.metaKey,e.filter?e.filter(b,d):b
},special:{
load:{
noBubble:!0
},focus:{
delegateType:"focusin"
},blur:{
delegateType:"focusout"
},beforeunload:{
setup:function(b,c,l){
f.isWindow(this)&&(this.onbeforeunload=l)
},teardown:function(b,c){
this.onbeforeunload===c&&(this.onbeforeunload=null)
}
}
},simulate:function(b,c,l,d){
b=f.extend(new f.Event,l,{
type:b,isSimulated:!0,originalEvent:{

}
});
d?f.event.trigger(b,null,c):f.event.dispatch.call(c,b);
b.isDefaultPrevented()&&l.preventDefault()
}
};
f.event.handle=
f.event.dispatch;
f.removeEvent=B.removeEventListener?function(b,c,l){
b.removeEventListener&&b.removeEventListener(c,l,!1)
}:function(b,c,l){
c="on"+c;
b.detachEvent&&("undefined"==typeof b[c]&&(b[c]=null),b.detachEvent(c,l))
};
f.Event=function(b,c){
if(this instanceof f.Event)b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?n:g):this.type=b,c&&f.extend(this,c),this.timeStamp=b&&b.timeStamp||f.now(),
this[f.expando]=!0;
else return new f.Event(b,c)
};
f.Event.prototype={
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

f.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(b,c){
f.event.special[b]={
delegateType:c,bindType:c,handle:function(b){
var j,d=b.relatedTarget,e=b.handleObj;
if(!d||d!==this&&!f.contains(this,d))b.type=e.origType,j=e.handler.apply(this,arguments),b.type=c;
return j
}
}
});
f.support.submitBubbles||(f.event.special.submit={
setup:function(){
if(f.nodeName(this,"form"))return!1;
f.event.add(this,"click._submit keypress._submit",function(b){
b=b.target;
(b=f.nodeName(b,"input")||f.nodeName(b,"button")?
b.form:c)&&!f._data(b,"_submit_attached")&&(f.event.add(b,"submit._submit",function(b){
b._submit_bubble=!0
}),f._data(b,"_submit_attached",!0))
})
},postDispatch:function(b){
b._submit_bubble&&(delete b._submit_bubble,this.parentNode&&!b.isTrigger&&f.event.simulate("submit",this.parentNode,b,!0))
},teardown:function(){
if(f.nodeName(this,"form"))return!1;
f.event.remove(this,"._submit")
}
});
f.support.changeBubbles||(f.event.special.change={
setup:function(){
if(db.test(this.nodeName)){
if("checkbox"===this.type||
"radio"===this.type)f.event.add(this,"propertychange._change",function(b){
"checked"===b.originalEvent.propertyName&&(this._just_changed=!0)
}),f.event.add(this,"click._change",function(b){
this._just_changed&&!b.isTrigger&&(this._just_changed=!1);
f.event.simulate("change",this,b,!0)
});
return!1
}f.event.add(this,"beforeactivate._change",function(b){
b=b.target;
db.test(b.nodeName)&&!f._data(b,"_change_attached")&&(f.event.add(b,"change._change",function(b){
this.parentNode&&!b.isSimulated&&!b.isTrigger&&
f.event.simulate("change",this.parentNode,b,!0)
}),f._data(b,"_change_attached",!0))
})
},handle:function(b){
var c=b.target;
if(this!==c||b.isSimulated||b.isTrigger||"radio"!==c.type&&"checkbox"!==c.type)return b.handleObj.handler.apply(this,arguments)
},teardown:function(){
return f.event.remove(this,"._change"),!db.test(this.nodeName)
}
});
f.support.focusinBubbles||f.each({
focus:"focusin",blur:"focusout"
},function(b,c){
var l=0,d=function(b){
f.event.simulate(c,b.target,f.event.fix(b),!0)
};
f.event.special[c]=
{
setup:function(){
0===l++&&B.addEventListener(b,d,!0)
},teardown:function(){
0===--l&&B.removeEventListener(b,d,!0)
}
}
});
f.fn.extend({
on:function(b,p,l,d,e){
var m,u;
if("object"==typeof b){
"string"!=typeof p&&(l=l||p,p=c);
for(u in b)this.on(u,p,l,b[u],e);
return this
}null==l&&null==d?(d=p,l=p=c):null==d&&("string"==typeof p?(d=l,l=c):(d=l,l=p,p=c));
if(!1===d)d=g;
else if(!d)return this;
return 1===e&&(m=d,d=function(b){
return f().off(b),m.apply(this,arguments)
},d.guid=m.guid||(m.guid=f.guid++)),this.each(function(){
f.event.add(this,
b,d,l,p)
})
},one:function(b,c,l,f){
return this.on(b,c,l,f,1)
},off:function(b,p,l){
var d,e;
if(b&&b.preventDefault&&b.handleObj)return d=b.handleObj,f(b.delegateTarget).off(d.namespace?d.origType+"."+d.namespace:d.origType,d.selector,d.handler),this;
if("object"==typeof b){
for(e in b)this.off(e,p,b[e]);
return this
}if(!1===p||"function"==typeof p)l=p,p=c;
return!1===l&&(l=g),this.each(function(){
f.event.remove(this,b,l,p)
})
},bind:function(b,c,l){
return this.on(b,null,c,l)
},unbind:function(b,c){
return this.off(b,
null,c)
},live:function(b,c,l){
return f(this.context).on(b,this.selector,c,l),this
},die:function(b,c){
return f(this.context).off(b,this.selector||"**",c),this
},delegate:function(b,c,l,f){
return this.on(c,b,l,f)
},undelegate:function(b,c,l){
return 1===arguments.length?this.off(b,"**"):this.off(c,b||"**",l)
},trigger:function(b,c){
return this.each(function(){
f.event.trigger(b,c,this)
})
},triggerHandler:function(b,c){
if(this[0])return f.event.trigger(b,c,this[0],!0)
},toggle:function(b){
var c=arguments,l=
b.guid||f.guid++,d=0,e=function(l){
var e=(f._data(this,"lastToggle"+b.guid)||0)%d;
return f._data(this,"lastToggle"+b.guid,e+1),l.preventDefault(),c[e].apply(this,arguments)||!1
};
for(e.guid=l;
d<c.length;
)c[d++].guid=l;
return this.click(e)
},hover:function(b,c){
return this.mouseenter(b).mouseleave(c||b)
}
});
f.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),
function(b,c){
f.fn[c]=function(b,j){
return null==j&&(j=b,b=null),0<arguments.length?this.on(c,null,b,j):this.trigger(c)
};
Tc.test(c)&&(f.event.fixHooks[c]=f.event.keyHooks);
Uc.test(c)&&(f.event.fixHooks[c]=f.event.mouseHooks)
});
var Vc=b,E=function(b,c,l,f){
l=l||[];
c=c||X;
var d,e,m,g,q=c.nodeType;
if(!b||"string"!=typeof b)return l;
if(1!==q&&9!==q)return[];
m=Ka(c);
if(!m&&!f&&(d=Wc.exec(b)))if(g=d[1])if(9===q){
e=c.getElementById(g);
if(!e||!e.parentNode)return l;
if(e.id===g)return l.push(e),l
}else{
if(c.ownerDocument&&
(e=c.ownerDocument.getElementById(g))&&Sb(c,e)&&e.id===g)return l.push(e),l
}else{
if(d[2])return oa.apply(l,pa.call(c.getElementsByTagName(b),0)),l;
if((g=d[3])&&Tb&&c.getElementsByClassName)return oa.apply(l,pa.call(c.getElementsByClassName(g),0)),l
}return eb(b.replace(La,"$1"),c,l,f,m)
},va=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===b
}
},Ub=function(b){
return function(c){
var l=c.nodeName.toLowerCase();
return("input"===l||"button"===l)&&c.type===b
}
},ia=function(b){
return Y(function(c){
return c=
+c,Y(function(l,f){
for(var d,e=b([],l.length,c),m=e.length;
m--;
)l[d=e[m]]&&(l[d]=!(f[d]=l[d]))
})
})
},Ma=function(b,c,l){
if(b===c)return l;
for(b=b.nextSibling;
b;
){
if(b===c)return-1;
b=b.nextSibling
}return 1
},Oa=function(b,c){
var l,d,f,e,m,g,q;
if(m=Vb[H][b])return c?0:m.slice(0);
m=b;
g=[];
for(q=K.preFilter;
m;
){
if(!l||(d=Xc.exec(m)))d&&(m=m.slice(d[0].length)),g.push(f=[]);
l=!1;
if(d=Yc.exec(m))f.push(l=new Wb(d.shift())),m=m.slice(l.length),l.type=d[0].replace(La," ");
for(e in K.filter)(d=Na[e].exec(m))&&
(!q[e]||(d=q[e](d,X,!0)))&&(f.push(l=new Wb(d.shift())),m=m.slice(l.length),l.type=e,l.matches=d);
if(!l)break
}return c?m.length:m?E.error(b):Vb(b,g).slice(0)
},gb=function(b,c,d){
var f=c.dir,e=d&&"parentNode"===c.dir,m=Zc++;
return c.first?function(c,p,d){
for(;
c=c[f];
)if(e||1===c.nodeType)return b(c,p,d)
}:function(c,p,d){
if(d)for(;
c=c[f];
){
if((e||1===c.nodeType)&&b(c,p,d))return c
}else for(var l,g=wa+" "+m+" ",q=g+fb;
c=c[f];
)if(e||1===c.nodeType){
if((l=c[H])===q)return c.sizset;
if("string"==typeof l&&
0===l.indexOf(g)){
if(c.sizset)return c
}else{
c[H]=q;
if(b(c,p,d))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},hb=function(b){
return 1<b.length?function(c,d,f){
for(var e=b.length;
e--;
)if(!b[e](c,d,f))return!1;
return!0
}:b[0]
},Pa=function(b,c,d,f,e){
for(var m,g=[],q=0,r=b.length,n=null!=c;
q<r;
q++)if(m=b[q])if(!d||d(m,f,e))g.push(m),n&&c.push(q);
return g
},ib=function(b,c,d,f,e,m){
return f&&!f[H]&&(f=ib(f)),e&&!e[H]&&(e=ib(e,m)),Y(function(m,g,q,A){
if(!m||!e){
var r,n,s=[],v=[],t=g.length;
if(!(n=m)){
n=c||"*";
var x=
q.nodeType?[q]:q,z=[];
r=0;
for(var y=x.length;
r<y;
r++)E(n,x[r],z,m);
n=z
}x=b&&(m||!c)?Pa(n,s,b,q,A):n;
z=d?e||(m?b:t||f)?[]:g:x;
d&&d(x,z,q,A);
if(f){
n=Pa(z,v);
f(n,[],q,A);
for(q=n.length;
q--;
)if(r=n[q])z[v[q]]=!(x[v[q]]=r)
}if(m)for(q=b&&z.length;
q--;
){
if(r=z[q])m[s[q]]=!(g[s[q]]=r)
}else z=Pa(z===g?z.splice(t,z.length):z),e?e(null,g,z,A):oa.apply(g,z)
}
})
},jb=function(b){
var c,d,f,e=b.length,m=K.relative[b[0].type];
d=m||K.relative[" "];
for(var g=m?1:0,q=gb(function(b){
return b===c
},d,!0),r=gb(function(b){
return-1<
Xb.call(c,b)
},d,!0),n=[function(b,j,d){
return!m&&(d||j!==Qa)||((c=j).nodeType?q(b,j,d):r(b,j,d))
}];
g<e;
g++)if(d=K.relative[b[g].type])n=[gb(hb(n),d)];
else{
d=K.filter[b[g].type].apply(null,b[g].matches);
if(d[H]){
for(f=++g;
f<e&&!K.relative[b[f].type];
f++);
return ib(1<g&&hb(n),1<g&&b.slice(0,g-1).join("").replace(La,"$1"),d,g<f&&jb(b.slice(g,f)),f<e&&jb(b=b.slice(f)),f<e&&b.join(""))
}n.push(d)
}return hb(n)
},eb=function(b,c,d,f,e){
var m,g,q,r,n=Oa(b);
if(!f&&1===n.length){
g=n[0]=n[0].slice(0);
if(2<g.length&&
"ID"===(q=g[0]).type&&9===c.nodeType&&!e&&K.relative[g[1].type]){
c=K.find.ID(q.matches[0].replace(ja,""),c,e)[0];
if(!c)return d;
b=b.slice(g.shift().length)
}for(m=Na.POS.test(b)?-1:g.length-1;
0<=m;
m--){
q=g[m];
if(K.relative[r=q.type])break;
if(r=K.find[r])if(f=r(q.matches[0].replace(ja,""),kb.test(g[0].type)&&c.parentNode||c,e)){
g.splice(m,1);
b=f.length&&g.join("");
if(!b)return oa.apply(d,pa.call(f,0)),d;
break
}
}
}return lb(b,n)(f,c,e,d,kb.test(b)),d
},Yb=function(){

},fb,mb,K,Ra,Ka,Sb,lb,nb,xa,Qa,Zb=!0,
H=("sizcache"+Math.random()).replace(".",""),Wb=String,X=Vc.document,W=X.documentElement,wa=0,Zc=0,$c=[].pop,oa=[].push,pa=[].slice,Xb=[].indexOf||function(b){
for(var c=0,d=this.length;
c<d;
c++)if(this[c]===b)return c;
return-1
},Y=function(b,c){
return b[H]=null==c||c,b
},ob=function(){
var b={

},c=[];
return Y(function(d,f){
return c.push(d)>K.cacheLength&&delete b[c.shift()],b[d]=f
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
b.id=H+0;
b.innerHTML="<a name='"+H+"'></a><div name='"+H+"'></div>";
W.insertBefore(b,W.firstChild);
var c=X.getElementsByName&&
X.getElementsByName(H).length===2+X.getElementsByName(H+0).length;
return mb=!X.getElementById(H),W.removeChild(b),c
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
}E.matches=function(b,c){
return E(b,null,null,c)
};
E.matchesSelector=function(b,c){
return 0<E(c,null,null,[b]).length
};
Ra=E.getText=function(b){
var c,d="",f=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)d+=Ra(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[f];
f++)d+=Ra(c);
return d
};
Ka=E.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Sb=E.contains=W.contains?function(b,c){
var d=9===b.nodeType?b.documentElement:b,f=c&&c.parentNode;
return b===f||!(!f||!(1===f.nodeType&&d.contains&&d.contains(f)))
}:W.compareDocumentPosition?function(b,c){
return c&&!!(b.compareDocumentPosition(c)&16)
}:function(b,c){
for(;
c=c.parentNode;
)if(c===b)return!0;

return!1
};
E.attr=function(b,c){
var d,f=Ka(b);
return f||(c=c.toLowerCase()),(d=K.attrHandle[c])?d(b):f||fd?b.getAttribute(c):(d=b.getAttributeNode(c),d?"boolean"==typeof b[c]?b[c]?c:null:d.specified?d.value:null:null)
};
K=E.selectors={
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
for(var f,e=[],m=0;
f=d[m];
m++)1===f.nodeType&&e.push(f);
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
return function(f){
f=E.attr(f,b);
return null==f?"!="===c:c?(f+="","="===
c?f===d:"!="===c?f!==d:"^="===c?d&&0===f.indexOf(d):"*="===c?d&&-1<f.indexOf(d):"$="===c?d&&f.substr(f.length-d.length)===d:"~="===c?-1<(" "+f+" ").indexOf(d):"|="===c?f===d||f.substr(0,d.length+1)===d+"-":!1):!0
}
},CHILD:function(b,c,d,f){
return"nth"===b?function(b){
var c,j;
c=b.parentNode;
if(1===d&&0===f)return!0;
if(c){
j=0;
for(c=c.firstChild;
c&&!(1===c.nodeType&&(j++,b===c));
c=c.nextSibling);

}return j-=f,j===d||0===j%d&&0<=j/d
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
var d,f=K.pseudos[b]||K.setFilters[b.toLowerCase()]||E.error("unsupported pseudo: "+b);
return f[H]?f(c):1<f.length?(d=[b,b,"",c],K.setFilters.hasOwnProperty(b.toLowerCase())?Y(function(b,j){
for(var d,l=f(b,c),e=l.length;
e--;
)d=Xb.call(b,l[e]),b[d]=!(j[d]=l[e])
}):function(b){
return f(b,0,d)
}):f
}
},pseudos:{
not:Y(function(b){
var c=[],d=[],f=lb(b.replace(La,"$1"));

return f[H]?Y(function(b,c,j,d){
d=f(b,null,d,[]);
for(var l=b.length;
l--;
)if(j=d[l])b[l]=!(c[l]=j)
}):function(b,j,e){
return c[0]=b,f(c,null,e,d),!d.pop()
}
}),has:Y(function(b){
return function(c){
return 0<E(b,c).length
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
nb=W.compareDocumentPosition?function(b,c){
return b===c?(xa=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return xa=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var d,f,e=[],m=[];
d=b.parentNode;
f=c.parentNode;
var g=d;
if(d===f)return Ma(b,c);
if(!d)return-1;
if(!f)return 1;
for(;
g;
)e.unshift(g),g=g.parentNode;
for(g=f;
g;
)m.unshift(g),g=g.parentNode;
d=e.length;
f=m.length;
for(g=0;
g<d&&g<f;
g++)if(e[g]!==m[g])return Ma(e[g],m[g]);
return g===d?Ma(b,m[g],-1):Ma(e[g],c,1)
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
var d,f=[],e=[],m=ac[H][b];
if(!m){
c||(c=Oa(b));
for(d=c.length;
d--;
)m=jb(c[d]),m[H]?f.push(m):e.push(m);
var g=0<f.length,q=0<e.length,r=function(b,c,j,d,l){
var p,m,n=[],A=0,s="0",v=b&&[],t=null!=l,x=Qa,z=b||q&&K.find.TAG("*",l&&c.parentNode||c),y=wa+=null==x?1:Math.E;
for(t&&(Qa=c!==X&&c,fb=r.el);
null!=(l=z[s]);
s++){
if(q&&l){
for(p=0;
m=e[p];
p++)if(m(l,c,j)){
d.push(l);
break
}t&&(wa=y,fb=
++r.el)
}g&&((l=!m&&l)&&A--,b&&v.push(l))
}A+=s;
if(g&&s!==A){
for(p=0;
m=f[p];
p++)m(v,n,c,j);
if(b){
if(0<A)for(;
s--;
)!v[s]&&!n[s]&&(n[s]=$c.call(d));
n=Pa(n)
}oa.apply(d,n);
t&&!b&&0<n.length&&1<A+f.length&&E.uniqueSort(d)
}return t&&(wa=y,Qa=x),v
};
d=(r.el=0,g?Y(r):r);
m=ac(b,d)
}return m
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
eb=function(b,c,d,f,e){
if(!f&&!e&&(!Z||!Z.test(b))){
var m,g,q=!0,r=H;
g=c;
m=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
m=Oa(b);
(q=c.getAttribute("id"))?r=q.replace(id,"\\$&"):c.setAttribute("id",r);
r="[id='"+r+"'] ";
for(g=m.length;
g--;
)m[g]=r+m[g].join("");
g=kb.test(b)&&c.parentNode||c;
m=m.join(",")
}if(m)try{
return oa.apply(d,pa.call(g.querySelectorAll(m),0)),d
}catch(n){

}finally{
q||c.removeAttribute("id")
}
}return hd(b,c,d,f,e)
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
if(!Ka(b)&&!Sa.test(c)&&(!Z||!Z.test(c)))try{
var d=Ta.call(b,c);
if(d||cc||b.document&&11!==b.document.nodeType)return d
}catch(f){

}return 0<E(c,null,null,[b]).length
})
}K.pseudos.nth=K.pseudos.eq;
K.filters=Yb.prototype=K.pseudos;
K.setFilters=new Yb;
E.attr=f.attr;
f.find=E;
f.expr=E.selectors;
f.expr[":"]=f.expr.pseudos;
f.unique=
E.uniqueSort;
f.text=E.getText;
f.isXMLDoc=E.isXML;
f.contains=E.contains;
var kd=/Until$/,ld=/^(?:parents|prev(?:Until|All))/,uc=/^.[^:#\[\.,]*$/,dc=f.expr.match.needsContext,md={
children:!0,contents:!0,next:!0,prev:!0
};
f.fn.extend({
find:function(b){
var c,d,e,m,g,q,r=this;
if("string"!=typeof b)return f(b).filter(function(){
c=0;
for(d=r.length;
c<d;
c++)if(f.contains(r[c],this))return!0
});
q=this.pushStack("","find",b);
c=0;
for(d=this.length;
c<d;
c++)if(e=q.length,f.find(b,this[c],q),0<c)for(m=e;
m<q.length;
m++)for(g=
0;
g<e;
g++)if(q[g]===q[m]){
q.splice(m--,1);
break
}return q
},has:function(b){
var c,d=f(b,this),e=d.length;
return this.filter(function(){
for(c=0;
c<e;
c++)if(f.contains(this,d[c]))return!0
})
},not:function(b){
return this.pushStack(s(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(s(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?dc.test(b)?0<=f(b,this.context).index(this[0]):0<f.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,e=0,m=this.length,
g=[],q=dc.test(b)||"string"!=typeof b?f(b,c||this.context):0;
e<m;
e++)for(d=this[e];
d&&d.ownerDocument&&d!==c&&11!==d.nodeType;
){
if(q?-1<q.index(d):f.find.matchesSelector(d,b)){
g.push(d);
break
}d=d.parentNode
}return g=1<g.length?f.unique(g):g,this.pushStack(g,"closest",b)
},index:function(b){
return b?"string"==typeof b?f.inArray(this[0],f(b)):f.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var d="string"==typeof b?f(b,c):f.makeArray(b&&b.nodeType?
[b]:b),e=f.merge(this.get(),d);
return this.pushStack(t(d[0])||t(e[0])?e:f.unique(e))
},addBack:function(b){
return this.add(null==b?this.prevObject:this.prevObject.filter(b))
}
});
f.fn.andSelf=f.fn.addBack;
f.each({
parent:function(b){
return(b=b.parentNode)&&11!==b.nodeType?b:null
},parents:function(b){
return f.dir(b,"parentNode")
},parentsUntil:function(b,c,d){
return f.dir(b,"parentNode",d)
},next:function(b){
return y(b,"nextSibling")
},prev:function(b){
return y(b,"previousSibling")
},nextAll:function(b){
return f.dir(b,
"nextSibling")
},prevAll:function(b){
return f.dir(b,"previousSibling")
},nextUntil:function(b,c,d){
return f.dir(b,"nextSibling",d)
},prevUntil:function(b,c,d){
return f.dir(b,"previousSibling",d)
},siblings:function(b){
return f.sibling((b.parentNode||{

}).firstChild,b)
},children:function(b){
return f.sibling(b.firstChild)
},contents:function(b){
return f.nodeName(b,"iframe")?b.contentDocument||b.contentWindow.document:f.merge([],b.childNodes)
}
},function(b,c){
f.fn[b]=function(d,e){
var m=f.map(this,c,d);
return kd.test(b)||
(e=d),e&&"string"==typeof e&&(m=f.filter(e,m)),m=1<this.length&&!md[b]?f.unique(m):m,1<this.length&&ld.test(b)&&(m=m.reverse()),this.pushStack(m,b,aa.call(arguments).join(","))
}
});
f.extend({
filter:function(b,c,d){
return d&&(b=":not("+b+")"),1===c.length?f.find.matchesSelector(c[0],b)?[c[0]]:[]:f.find.matches(b,c)
},dir:function(b,d,l){
var e=[];
for(b=b[d];
b&&9!==b.nodeType&&(l===c||1!==b.nodeType||!f(b).is(l));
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
var wb="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",nd=/ jQuery\d+="(?:null|\d+)"/g,qb=/^\s+/,ec=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,fc=/<([\w:]+)/,od=/<tbody/i,pd=/<|&#?\w+;
/,qd=/<(?:script|style|link)/i,rd=/<(?:script|object|embed|option|style)/i,rb=RegExp("<(?:"+wb+")[\\s/>]","i"),xb=/^(?:checkbox|radio)$/,
gc=/checked\s*(?:[^=]|=\s*.checked.)/i,sd=/\/(java|ecma)script/i,td=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,V={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},hc=v(B),sb=hc.appendChild(B.createElement("div"));
V.optgroup=
V.option;
V.tbody=V.tfoot=V.colgroup=V.caption=V.thead;
V.th=V.td;
f.support.htmlSerialize||(V._default=[1,"X<div>","</div>"]);
f.fn.extend({
text:function(b){
return f.access(this,function(b){
return b===c?f.text(this):this.empty().append((this[0]&&this[0].ownerDocument||B).createTextNode(b))
},null,b,arguments.length)
},wrapAll:function(b){
if(f.isFunction(b))return this.each(function(c){
f(this).wrapAll(b.call(this,c))
});
if(this[0]){
var c=f(b,this[0].ownerDocument).eq(0).clone(!0);
this[0].parentNode&&c.insertBefore(this[0]);

c.map(function(){
for(var b=this;
b.firstChild&&1===b.firstChild.nodeType;
)b=b.firstChild;
return b
}).append(this)
}return this
},wrapInner:function(b){
return f.isFunction(b)?this.each(function(c){
f(this).wrapInner(b.call(this,c))
}):this.each(function(){
var c=f(this),d=c.contents();
d.length?d.wrapAll(b):c.append(b)
})
},wrap:function(b){
var c=f.isFunction(b);
return this.each(function(d){
f(this).wrapAll(c?b.call(this,d):b)
})
},unwrap:function(){
return this.parent().each(function(){
f.nodeName(this,"body")||
f(this).replaceWith(this.childNodes)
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
if(!t(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this)
});
if(arguments.length){
var b=f.clean(arguments);
return this.pushStack(f.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!t(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this.nextSibling)
});
if(arguments.length){
var b=f.clean(arguments);
return this.pushStack(f.merge(this,b),"after",this.selector)
}
},remove:function(b,c){
for(var d,e=0;
null!=(d=this[e]);
e++)if(!b||f.filter(b,[d]).length)!c&&1===d.nodeType&&(f.cleanData(d.getElementsByTagName("*")),f.cleanData([d])),d.parentNode&&d.parentNode.removeChild(d);
return this
},empty:function(){
for(var b,
c=0;
null!=(b=this[c]);
c++)for(1===b.nodeType&&f.cleanData(b.getElementsByTagName("*"));
b.firstChild;
)b.removeChild(b.firstChild);
return this
},clone:function(b,c){
return b=null==b?!1:b,c=null==c?b:c,this.map(function(){
return f.clone(this,b,c)
})
},html:function(b){
return f.access(this,function(b){
var d=this[0]||{

},j=0,e=this.length;
if(b===c)return 1===d.nodeType?d.innerHTML.replace(nd,""):c;
if("string"==typeof b&&!qd.test(b)&&(f.support.htmlSerialize||!rb.test(b))&&(f.support.leadingWhitespace||!qb.test(b))&&
!V[(fc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(ec,"<$1></$2>");
try{
for(;
j<e;
j++)d=this[j]||{

},1===d.nodeType&&(f.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(m){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return t(this[0])?this.length?this.pushStack(f(f.isFunction(b)?b():b),"replaceWith",b):this:f.isFunction(b)?this.each(function(c){
var d=f(this),e=d.html();
d.replaceWith(b.call(this,c,e))
}):("string"!=typeof b&&(b=f(b).detach()),this.each(function(){
var c=
this.nextSibling,d=this.parentNode;
f(this).remove();
c?f(c).before(b):f(d).append(b)
}))
},detach:function(b){
return this.remove(b,!0)
},domManip:function(b,d,e){
b=[].concat.apply([],b);
var m,g,q,r=0,n=b[0],s=[],v=this.length;
if(!f.support.checkClone&&1<v&&"string"==typeof n&&gc.test(n))return this.each(function(){
f(this).domManip(b,d,e)
});
if(f.isFunction(n))return this.each(function(m){
var g=f(this);
b[0]=n.call(this,m,d?g.html():c);
g.domManip(b,d,e)
});
if(this[0]){
m=f.buildFragment(b,this,s);
q=m.fragment;

g=q.firstChild;
1===q.childNodes.length&&(q=g);
if(g){
d=d&&f.nodeName(g,"tr");
for(m=m.cacheable||v-1;
r<v;
r++)e.call(d&&f.nodeName(this[r],"table")?this[r].getElementsByTagName("tbody")[0]||this[r].appendChild(this[r].ownerDocument.createElement("tbody")):this[r],r===m?q:f.clone(q,!0,!0))
}q=g=null;
s.length&&f.each(s,function(b,c){
c.src?f.ajax?f.ajax({
url:c.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):f.error("no ajax"):f.globalEval((c.text||c.textContent||c.innerHTML||"").replace(td,
""));
c.parentNode&&c.parentNode.removeChild(c)
})
}return this
}
});
f.buildFragment=function(b,d,e){
var m,g,q,r=b[0];
return d=d||B,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof r&&512>r.length&&d===B&&"<"===r.charAt(0)&&!rd.test(r)&&(f.support.checkClone||!gc.test(r))&&(f.support.html5Clone||!rb.test(r))&&(g=!0,m=f.fragments[r],q=m!==c),m||(m=d.createDocumentFragment(),f.clean(b,d,m,e),g&&(f.fragments[r]=q&&m)),{
fragment:m,cacheable:g
}
};
f.fragments={

};
f.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
f.fn[b]=function(d){
var e,m=0,g=[];
d=f(d);
var q=d.length;
e=1===this.length&&this[0].parentNode;
if((null==e||e&&11===e.nodeType&&1===e.childNodes.length)&&1===q)return d[c](this[0]),this;
for(;
m<q;
m++)e=(0<m?this.clone(!0):this).get(),f(d[m])[c](e),g=g.concat(e);
return this.pushStack(g,b,d.selector)
}
});
f.extend({
clone:function(b,c,d){
var e,g,r,u;
f.support.html5Clone||f.isXMLDoc(b)||!rb.test("<"+b.nodeName+
">")?u=b.cloneNode(!0):(sb.innerHTML=b.outerHTML,sb.removeChild(u=sb.firstChild));
if((!f.support.noCloneEvent||!f.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!f.isXMLDoc(b)){
m(b,u);
e=q(b);
g=q(u);
for(r=0;
e[r];
++r)g[r]&&m(e[r],g[r])
}if(c&&(z(b,u),d)){
e=q(b);
g=q(u);
for(r=0;
e[r];
++r)z(e[r],g[r])
}return u
},clean:function(b,c,d,e){
var m,g,q,n,s,t,x,z=c===B&&hc,y=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=B;
for(m=0;
null!=(q=b[m]);
m++)if("number"==typeof q&&(q+=""),q){
if("string"==
typeof q)if(pd.test(q)){
z=z||v(c);
t=c.createElement("div");
z.appendChild(t);
q=q.replace(ec,"<$1></$2>");
g=(fc.exec(q)||["",""])[1].toLowerCase();
n=V[g]||V._default;
s=n[0];
for(t.innerHTML=n[1]+q+n[2];
s--;
)t=t.lastChild;
if(!f.support.tbody){
s=od.test(q);
n="table"===g&&!s?t.firstChild&&t.firstChild.childNodes:"<table>"===n[1]&&!s?t.childNodes:[];
for(g=n.length-1;
0<=g;
--g)f.nodeName(n[g],"tbody")&&!n[g].childNodes.length&&n[g].parentNode.removeChild(n[g])
}!f.support.leadingWhitespace&&qb.test(q)&&t.insertBefore(c.createTextNode(qb.exec(q)[0]),
t.firstChild);
q=t.childNodes;
t.parentNode.removeChild(t)
}else q=c.createTextNode(q);
q.nodeType?y.push(q):f.merge(y,q)
}t&&(q=t=z=null);
if(!f.support.appendChecked)for(m=0;
null!=(q=y[m]);
m++)f.nodeName(q,"input")?r(q):"undefined"!=typeof q.getElementsByTagName&&f.grep(q.getElementsByTagName("input"),r);
if(d){
b=function(b){
if(!b.type||sd.test(b.type))return e?e.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(m=0;
null!=(q=y[m]);
m++)if(!f.nodeName(q,"script")||!b(q))d.appendChild(q),
"undefined"!=typeof q.getElementsByTagName&&(x=f.grep(f.merge([],q.getElementsByTagName("script")),b),y.splice.apply(y,[m+1,0].concat(x)),m+=x.length)
}return y
},cleanData:function(b,c){
for(var d,e,m,g,q=0,r=f.expando,n=f.cache,s=f.support.deleteExpando,t=f.event.special;
null!=(m=b[q]);
q++)if(c||f.acceptData(m))if(d=(e=m[r])&&n[e]){
if(d.events)for(g in d.events)t[g]?f.event.remove(m,g):f.removeEvent(m,g,d.handle);
n[e]&&(delete n[e],s?delete m[r]:m.removeAttribute?m.removeAttribute(r):m[r]=null,f.deletedIds.push(e))
}
}
});

var Ua,da;
f.uaMatch=function(b){
b=b.toLowerCase();
b=/(chrome)[ \/]([\w.]+)/.exec(b)||/(webkit)[ \/]([\w.]+)/.exec(b)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(b)||/(msie) ([\w.]+)/.exec(b)||0>b.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(b)||[];
return{
browser:b[1]||"",version:b[2]||"0"
}
};
Ua=f.uaMatch(zc.userAgent);
da={

};
Ua.browser&&(da[Ua.browser]=!0,da.version=Ua.version);
da.chrome?da.webkit=!0:da.webkit&&(da.safari=!0);
f.browser=da;
f.sub=function(){
function b(c,d){
return new b.fn.init(c,
d)
}f.extend(!0,b,this);
b.superclass=this;
b.fn=b.prototype=this();
b.fn.constructor=b;
b.sub=this.sub;
b.fn.init=function(d,e){
return e&&e instanceof f&&!(e instanceof b)&&(e=b(e)),f.fn.init.call(this,d,e,c)
};
b.fn.init.prototype=b.fn;
var c=b(B);
return b
};
var Q,la,ma,tb=/alpha\([^)]*\)/i,ud=/opacity=([^)]*)/,vd=/^(top|right|bottom|left)$/,wd=/^(none|table(?!-c[ea]).+)/,ic=/^margin/,vc=RegExp("^("+Ea+")(.*)$","i"),ya=RegExp("^("+Ea+")(?!px)[a-z%]+$","i"),xd=RegExp("^([-+])=("+Ea+")","i"),Ya={

},yd={
position:"absolute",
visibility:"hidden",display:"block"
},jc={
letterSpacing:0,fontWeight:400
},ea=["Top","Right","Bottom","Left"],yb=["Webkit","O","Moz","ms"],zd=f.fn.toggle;
f.fn.extend({
css:function(b,d){
return f.access(this,function(b,d,j){
return j!==c?f.style(b,d,j):f.css(b,d)
},b,d,1<arguments.length)
},show:function(){
return F(this,!0)
},hide:function(){
return F(this)
},toggle:function(b,c){
var d="boolean"==typeof b;
return f.isFunction(b)&&f.isFunction(c)?zd.apply(this,arguments):this.each(function(){
(d?b:M(this))?f(this).show():
f(this).hide()
})
}
});
f.extend({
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
"float":f.support.cssFloat?"cssFloat":"styleFloat"
},style:function(b,d,e,m){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var g,q,r,n=f.camelCase(d),s=b.style;
d=f.cssProps[n]||(f.cssProps[n]=x(s,n));
r=f.cssHooks[d]||f.cssHooks[n];
if(e===c)return r&&"get"in r&&(g=r.get(b,
!1,m))!==c?g:s[d];
q=typeof e;
"string"===q&&(g=xd.exec(e))&&(e=(g[1]+1)*g[2]+parseFloat(f.css(b,d)),q="number");
if(!(null==e||"number"===q&&isNaN(e)))if("number"===q&&!f.cssNumber[n]&&(e+="px"),!r||!("set"in r)||(e=r.set(b,e,m))!==c)try{
s[d]=e
}catch(t){

}
}
},css:function(b,d,e,m){
var g,q,r,n=f.camelCase(d);
return d=f.cssProps[n]||(f.cssProps[n]=x(b.style,n)),r=f.cssHooks[d]||f.cssHooks[n],r&&"get"in r&&(g=r.get(b,!0,m)),g===c&&(g=Q(b,d)),"normal"===g&&d in jc&&(g=jc[d]),e||m!==c?(q=parseFloat(g),e||
f.isNumeric(q)?q||0:g):g
},swap:function(b,c,d){
var f,e={

};
for(f in c)e[f]=b.style[f],b.style[f]=c[f];
d=d.call(b);
for(f in c)b.style[f]=e[f];
return d
}
});
b.getComputedStyle?Q=function(c,d){
var e,m,g,q,r=b.getComputedStyle(c,null),n=c.style;
return r&&(e=r[d],""===e&&!f.contains(c.ownerDocument,c)&&(e=f.style(c,d)),ya.test(e)&&ic.test(d)&&(m=n.width,g=n.minWidth,q=n.maxWidth,n.minWidth=n.maxWidth=n.width=e,e=r.width,n.width=m,n.minWidth=g,n.maxWidth=q)),e
}:B.documentElement.currentStyle&&(Q=function(b,
c){
var d,f,e=b.currentStyle&&b.currentStyle[c],m=b.style;
return null==e&&m&&m[c]&&(e=m[c]),ya.test(e)&&!vd.test(c)&&(d=m.left,f=b.runtimeStyle&&b.runtimeStyle.left,f&&(b.runtimeStyle.left=b.currentStyle.left),m.left="fontSize"===c?"1em":e,e=m.pixelLeft+"px",m.left=d,f&&(b.runtimeStyle.left=f)),""===e?"auto":e
});
f.each(["height","width"],function(b,c){
f.cssHooks[c]={
get:function(b,d,e){
if(d)return 0===b.offsetWidth&&wd.test(Q(b,"display"))?f.swap(b,yd,function(){
return G(b,c,e)
}):G(b,c,e)
},set:function(b,
d,e){
return C(b,d,e?Xa(b,c,e,f.support.boxSizing&&"border-box"===f.css(b,"boxSizing")):0)
}
}
});
f.support.opacity||(f.cssHooks.opacity={
get:function(b,c){
return ud.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var d=b.style,e=b.currentStyle,m=f.isNumeric(c)?"alpha(opacity="+100*c+")":"",g=e&&e.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===f.trim(g.replace(tb,""))&&d.removeAttribute&&(d.removeAttribute("filter"),e&&!e.filter)))d.filter=
tb.test(g)?g.replace(tb,m):g+" "+m
}
});
f(function(){
f.support.reliableMarginRight||(f.cssHooks.marginRight={
get:function(b,c){
return f.swap(b,{
display:"inline-block"
},function(){
if(c)return Q(b,"marginRight")
})
}
});
!f.support.pixelPosition&&f.fn.position&&f.each(["top","left"],function(b,c){
f.cssHooks[c]={
get:function(b,d){
if(d){
var e=Q(b,c);
return ya.test(e)?f(b).position()[c]+"px":e
}
}
}
})
});
f.expr&&f.expr.filters&&(f.expr.filters.hidden=function(b){
return 0===b.offsetWidth&&0===b.offsetHeight||!f.support.reliableHiddenOffsets&&
"none"===(b.style&&b.style.display||Q(b,"display"))
},f.expr.filters.visible=function(b){
return!f.expr.filters.hidden(b)
});
f.each({
margin:"",padding:"",border:"Width"
},function(b,c){
f.cssHooks[b+c]={
expand:function(d){
var f="string"==typeof d?d.split(" "):[d],e={

};
for(d=0;
4>d;
d++)e[b+ea[d]+c]=f[d]||f[d-2]||f[0];
return e
}
};
ic.test(b)||(f.cssHooks[b+c].set=C)
});
var Ad=/%20/g,wc=/\[\]$/,kc=/\r?\n/g,Bd=/^(?:color|date|datetime|datetime-local|email|hidden|month|number|password|range|search|tel|text|time|url|week)$/i,
Cd=/^(?:select|textarea)/i;
f.fn.extend({
serialize:function(){
return f.param(this.serializeArray())
},serializeArray:function(){
return this.map(function(){
return this.elements?f.makeArray(this.elements):this
}).filter(function(){
return this.name&&!this.disabled&&(this.checked||Cd.test(this.nodeName)||Bd.test(this.type))
}).map(function(b,c){
var d=f(this).val();
return null==d?null:f.isArray(d)?f.map(d,function(b){
return{
name:c.name,value:b.replace(kc,"\r\n")
}
}):{
name:c.name,value:d.replace(kc,"\r\n")
}
}).get()
}
});

f.param=function(b,d){
var e,m=[],g=function(b,c){
c=f.isFunction(c)?c():null==c?"":c;
m[m.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=f.ajaxSettings&&f.ajaxSettings.traditional);
if(f.isArray(b)||b.jquery&&!f.isPlainObject(b))f.each(b,function(){
g(this.name,this.value)
});
else for(e in b)L(e,b[e],d,g);
return m.join("&").replace(Ad,"+")
};
var qa,ka,Dd=/#.*$/,Ed=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Fd=/^(?:GET|HEAD)$/,Gd=/^\/\//,lc=/\?/,Hd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Id=/([?&])_=[^&]*/,mc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,nc=f.fn.load,Za={

},oc={

},pc=["*/"]+["*"];
try{
ka=yc.href
}catch(Rd){
ka=B.createElement("a"),ka.href="",ka=ka.href
}qa=mc.exec(ka.toLowerCase())||[];
f.fn.load=function(b,d,e){
if("string"!=typeof b&&nc)return nc.apply(this,arguments);
if(!this.length)return this;
var m,g,q,r=this,n=b.indexOf(" ");
return 0<=n&&(m=b.slice(n,b.length),b=b.slice(0,n)),f.isFunction(d)?(e=d,d=c):d&&"object"==typeof d&&(g="POST"),f.ajax({
url:b,type:g,dataType:"html",
data:d,complete:function(b,c){
e&&r.each(e,q||[b.responseText,c,b])
}
}).done(function(b){
q=arguments;
r.html(m?f("<div>").append(b.replace(Hd,"")).find(m):b)
}),this
};
f.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
f.fn[c]=function(b){
return this.on(c,b)
}
});
f.each(["get","post"],function(b,d){
f[d]=function(b,e,j,m){
return f.isFunction(e)&&(m=m||j,j=e,e=c),f.ajax({
type:d,url:b,data:e,success:j,dataType:m
})
}
});
f.extend({
getScript:function(b,d){
return f.get(b,
c,d,"script")
},getJSON:function(b,c,d){
return f.get(b,c,d,"json")
},ajaxSetup:function(b,c){
return c?sa(b,f.ajaxSettings):(c=b,b=f.ajaxSettings),sa(b,c),b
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
"* text":b.String,"text html":!0,"text json":f.parseJSON,"text xml":f.parseXML
},flatOptions:{
context:!0,url:!0
}
},ajaxPrefilter:za(Za),ajaxTransport:za(oc),ajax:function(b,d){
function e(b,d,j,l){
var p,q,s,v,A,F=d;
if(2!==G){
G=2;
n&&clearTimeout(n);
r=c;
g=l||"";
I.readyState=0<b?4:0;
if(j){
v=x;
l=I;
var U,R,E,J,K=v.contents,L=v.dataTypes,P=v.responseFields;
for(R in P)R in j&&(l[P[R]]=j[R]);
for(;
"*"===L[0];
)L.shift(),
U===c&&(U=v.mimeType||l.getResponseHeader("content-type"));
if(U)for(R in K)if(K[R]&&K[R].test(U)){
L.unshift(R);
break
}if(L[0]in j)E=L[0];
else{
for(R in j){
if(!L[0]||v.converters[R+" "+L[0]]){
E=R;
break
}J||(J=R)
}E=E||J
}v=j=E?(E!==L[0]&&L.unshift(E),j[E]):void 0
}if(200<=b&&300>b||304===b)if(x.ifModified&&(A=I.getResponseHeader("Last-Modified"),A&&(f.lastModified[m]=A),A=I.getResponseHeader("Etag"),A&&(f.etag[m]=A)),304===b)F="notmodified",p=!0;
else{
var H;
a:{
p=x;
q=v;
var O,F=p.dataTypes.slice();
j=F[0];
U=
{

};
R=0;
p.dataFilter&&(q=p.dataFilter(q,p.dataType));
if(F[1])for(H in p.converters)U[H.toLowerCase()]=p.converters[H];
for(;
s=F[++R];
)if("*"!==s){
if("*"!==j&&j!==s){
H=U[j+" "+s]||U["* "+s];
if(!H)for(O in U)if(A=O.split(" "),A[1]===s&&(H=U[j+" "+A[0]]||U["* "+A[0]])){
!0===H?H=U[O]:!0!==U[O]&&(s=A[0],F.splice(R--,0,s));
break
}if(!0!==H)if(H&&p["throws"])q=H(q);
else try{
q=H(q)
}catch(Q){
H={
state:"parsererror",error:H?Q:"No conversion from "+j+" to "+s
};
break a
}
}j=s
}H={
state:"success",data:q
}
}p=H;
F=p.state;

q=p.data;
s=p.error;
p=!s
}else if(s=F,!F||b)F="error",0>b&&(b=0);
I.status=b;
I.statusText=(d||F)+"";
p?M.resolveWith(z,[q,F,I]):M.rejectWith(z,[I,F,s]);
I.statusCode(B);
B=c;
t&&y.trigger("ajax"+(p?"Success":"Error"),[I,x,p?q:s]);
C.fireWith(z,[I,F]);
t&&(y.trigger("ajaxComplete",[I,x]),--f.active||f.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var m,g,q,r,n,s,t,v,x=f.ajaxSetup({

},d),z=x.context||x,y=z!==x&&(z.nodeType||z instanceof f)?f(z):f.event,M=f.Deferred(),C=f.Callbacks("once memory"),
B=x.statusCode||{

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
if(!q)for(q={

};
d=Ed.exec(g);
)q[d[1].toLowerCase()]=d[2];
d=q[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return G||(x.mimeType=b),this
},abort:function(b){
return b=b||J,r&&r.abort(b),e(0,b),this
}
};
M.promise(I);
I.success=I.done;

I.error=I.fail;
I.complete=C.add;
I.statusCode=function(b){
if(b){
var c;
if(2>G)for(c in b)B[c]=[B[c],b[c]];
else c=b[I.status],I.always(c)
}return this
};
x.url=((b||x.url)+"").replace(Dd,"").replace(Gd,qa[1]+"//");
x.dataTypes=f.trim(x.dataType||"*").toLowerCase().split(fa);
null==x.crossDomain&&(s=mc.exec(x.url.toLowerCase())||!1,x.crossDomain=s&&s.join(":")+(s[3]?"":"http:"===s[1]?80:443)!==qa.join(":")+(qa[3]?"":"http:"===qa[1]?80:443));
x.data&&x.processData&&"string"!=typeof x.data&&(x.data=f.param(x.data,
x.traditional));
na(Za,x,d,I);
if(2===G)return I;
t=x.global;
x.type=x.type.toUpperCase();
x.hasContent=!Fd.test(x.type);
t&&0===f.active++&&f.event.trigger("ajaxStart");
if(!x.hasContent&&(x.data&&(x.url+=(lc.test(x.url)?"&":"?")+x.data,delete x.data),m=x.url,!1===x.cache)){
s=f.now();
var K=x.url.replace(Id,"$1_="+s);
x.url=K+(K===x.url?(lc.test(x.url)?"&":"?")+"_="+s:"")
}(x.data&&x.hasContent&&!1!==x.contentType||d.contentType)&&I.setRequestHeader("Content-Type",x.contentType);
x.ifModified&&(m=m||x.url,
f.lastModified[m]&&I.setRequestHeader("If-Modified-Since",f.lastModified[m]),f.etag[m]&&I.setRequestHeader("If-None-Match",f.etag[m]));
I.setRequestHeader("Accept",x.dataTypes[0]&&x.accepts[x.dataTypes[0]]?x.accepts[x.dataTypes[0]]+("*"!==x.dataTypes[0]?", "+pc+";
 q=0.01":""):x.accepts["*"]);
for(v in x.headers)I.setRequestHeader(v,x.headers[v]);
if(!x.beforeSend||!1!==x.beforeSend.call(z,I,x)&&2!==G){
J="abort";
for(v in{
success:1,error:1,complete:1
})I[v](x[v]);
if(r=na(oc,x,d,I)){
I.readyState=1;
t&&y.trigger("ajaxSend",
[I,x]);
x.async&&0<x.timeout&&(n=setTimeout(function(){
I.abort("timeout")
},x.timeout));
try{
G=1,r.send(F,e)
}catch(L){
if(2>G)e(-1,L);
else throw L;

}
}else e(-1,"No Transport");
return I
}return I.abort()
},active:0,lastModified:{

},etag:{

}
});
var qc=[],Jd=/\?/,Va=/(=)\?(?=&|$)|\?\?/,Kd=f.now();
f.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var b=qc.pop()||f.expando+"_"+Kd++;
return this[b]=!0,b
}
});
f.ajaxPrefilter("json jsonp",function(d,e,m){
var g,q,r,n=d.data,s=d.url,x=!1!==d.jsonp,v=x&&Va.test(s),
t=x&&!v&&"string"==typeof n&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Va.test(n);
if("jsonp"===d.dataTypes[0]||v||t)return g=d.jsonpCallback=f.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,q=b[g],v?d.url=s.replace(Va,"$1"+g):t?d.data=n.replace(Va,"$1"+g):x&&(d.url+=(Jd.test(s)?"&":"?")+d.jsonp+"="+g),d.converters["script json"]=function(){
return r||f.error(g+" was not called"),r[0]
},d.dataTypes[0]="json",b[g]=function(){
r=arguments
},m.always(function(){
b[g]=
q;
d[g]&&(d.jsonpCallback=e.jsonpCallback,qc.push(g));
r&&f.isFunction(q)&&q(r[0]);
r=q=c
}),"script"
});
f.ajaxSetup({
accepts:{
script:"text/javascript, application/javascript, application/ecmascript, application/x-ecmascript"
},contents:{
script:/javascript|ecmascript/
},converters:{
"text script":function(b){
return f.globalEval(b),b
}
}
});
f.ajaxPrefilter("script",function(b){
b.cache===c&&(b.cache=!1);
b.crossDomain&&(b.type="GET",b.global=!1)
});
f.ajaxTransport("script",function(b){
if(b.crossDomain){
var d,f=
B.head||B.getElementsByTagName("head")[0]||B.documentElement;
return{
send:function(e,m){
d=B.createElement("script");
d.async="async";
b.scriptCharset&&(d.charset=b.scriptCharset);
d.src=b.url;
d.onload=d.onreadystatechange=function(b,e){
if(e||!d.readyState||/loaded|complete/.test(d.readyState))d.onload=d.onreadystatechange=null,f&&d.parentNode&&f.removeChild(d),d=c,e||m(200,"success")
};
f.insertBefore(d,f.firstChild)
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
f.ajaxSettings.xhr=b.ActiveXObject?function(){
var c;
if(!(c=!this.isLocal&&zb()))a:{
try{
c=new b.ActiveXObject("Microsoft.XMLHTTP");
break a
}catch(d){

}c=void 0
}return c
}:zb;
var vb=f.ajaxSettings.xhr();
f.extend(f.support,{
ajax:!!vb,cors:!!vb&&"withCredentials"in vb
});
f.support.ajax&&f.ajaxTransport(function(d){
if(!d.crossDomain||f.support.cors){
var e;
return{
send:function(m,g){
var q,r,n=d.xhr();
d.username?n.open(d.type,d.url,d.async,d.username,d.password):n.open(d.type,d.url,d.async);
if(d.xhrFields)for(r in d.xhrFields)n[r]=
d.xhrFields[r];
d.mimeType&&n.overrideMimeType&&n.overrideMimeType(d.mimeType);
!d.crossDomain&&!m["X-Requested-With"]&&(m["X-Requested-With"]="XMLHttpRequest");
try{
for(r in m)n.setRequestHeader(r,m[r])
}catch(s){

}n.send(d.hasContent&&d.data||null);
e=function(b,m){
var l,r,s,x,v;
try{
if(e&&(m||4===n.readyState))if(e=c,q&&(n.onreadystatechange=f.noop,ub&&delete ra[q]),m)4!==n.readyState&&n.abort();
else{
l=n.status;
s=n.getAllResponseHeaders();
x={

};
(v=n.responseXML)&&v.documentElement&&(x.xml=v);
try{
x.text=
n.responseText
}catch(t){

}try{
r=n.statusText
}catch(z){
r=""
}!l&&d.isLocal&&!d.crossDomain?l=x.text?200:404:1223===l&&(l=204)
}
}catch(A){
m||g(-1,A)
}x&&g(l,r,x,s)
};
d.async?4===n.readyState?setTimeout(e,0):(q=++Ld,ub&&(ra||(ra={

},f(b).unload(ub)),ra[q]=e),n.onreadystatechange=e):e()
},abort:function(){
e&&e(0,1)
}
}
}
});
var Aa,Wa,Md=/^(?:toggle|show|hide)$/,Nd=RegExp("^(?:([-+])=|)("+Ea+")([a-z%]*)$","i"),Od=/queueHooks$/,Ba=[function(b,c,d){
var e,m,g,q,r,n,s=this,x=b.style,v={

},t=[],z=b.nodeType&&M(b);
d.queue||
(r=f._queueHooks(b,"fx"),null==r.unqueued&&(r.unqueued=0,n=r.empty.fire,r.empty.fire=function(){
r.unqueued||n()
}),r.unqueued++,s.always(function(){
s.always(function(){
r.unqueued--;
f.queue(b,"fx").length||r.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[x.overflow,x.overflowX,x.overflowY],"inline"===f.css(b,"display")&&"none"===f.css(b,"float")&&(!f.support.inlineBlockNeedsLayout||"inline"===P(b.nodeName)?x.display="inline-block":x.zoom=1));
d.overflow&&(x.overflow="hidden",
f.support.shrinkWrapBlocks||s.done(function(){
x.overflow=d.overflow[0];
x.overflowX=d.overflow[1];
x.overflowY=d.overflow[2]
}));
for(e in c)m=c[e],Md.exec(m)&&(delete c[e],m!==(z?"hide":"show")&&t.push(e));
if(m=t.length){
g=f._data(b,"fxshow")||f._data(b,"fxshow",{

});
z?f(b).show():s.done(function(){
f(b).hide()
});
s.done(function(){
var c;
f.removeData(b,"fxshow",!0);
for(c in v)f.style(b,c,v[c])
});
for(e=0;
e<m;
e++)c=t[e],q=s.createTween(c,z?g[c]:0),v[c]=g[c]||f.style(b,c),c in g||(g[c]=q.start,z&&(q.end=q.start,
q.start="width"===c||"height"===c?1:0))
}
}],ta={
"*":[function(b,c){
var d,e,m=this.createTween(b,c),g=Nd.exec(c),q=m.cur(),r=+q||0,n=1,s=20;
if(g){
d=+g[2];
e=g[3]||(f.cssNumber[b]?"":"px");
if("px"!==e&&r){
r=f.css(m.elem,b,!0)||d||1;
do n=n||".5",r/=n,f.style(m.elem,b,r+e);
while(n!==(n=m.cur()/q)&&1!==n&&--s)
}m.unit=e;
m.start=r;
m.end=g[1]?r+(g[1]+1)*d:d
}return m
}]
};
f.Animation=f.extend(Bb,{
tweener:function(b,c){
f.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,e=0,m=b.length;
e<m;
e++)d=b[e],ta[d]=ta[d]||
[],ta[d].unshift(c)
},prefilter:function(b,c){
c?Ba.unshift(b):Ba.push(b)
}
});
f.Tween=S;
S.prototype={
constructor:S,init:function(b,c,d,e,m,g){
this.elem=b;
this.prop=d;
this.easing=m||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=e;
this.unit=g||(f.cssNumber[d]?"":"px")
},cur:function(){
var b=S.propHooks[this.prop];
return b&&b.get?b.get(this):S.propHooks._default.get(this)
},run:function(b){
var c,d=S.propHooks[this.prop];
return this.options.duration?this.pos=c=f.easing[this.easing](b,this.options.duration*
b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),d&&d.set?d.set(this):S.propHooks._default.set(this),this
}
};
S.prototype.init.prototype=S.prototype;
S.propHooks={
_default:{
get:function(b){
var c;
return null==b.elem[b.prop]||b.elem.style&&null!=b.elem.style[b.prop]?(c=f.css(b.elem,b.prop,!1,""),!c||"auto"===c?0:c):b.elem[b.prop]
},set:function(b){
f.fx.step[b.prop]?f.fx.step[b.prop](b):b.elem.style&&
(null!=b.elem.style[f.cssProps[b.prop]]||f.cssHooks[b.prop])?f.style(b.elem,b.prop,b.now+b.unit):b.elem[b.prop]=b.now
}
}
};
S.propHooks.scrollTop=S.propHooks.scrollLeft={
set:function(b){
b.elem.nodeType&&b.elem.parentNode&&(b.elem[b.prop]=b.now)
}
};
f.each(["toggle","show","hide"],function(b,c){
var d=f.fn[c];
f.fn[c]=function(e,m,g){
return null==e||"boolean"==typeof e||!b&&f.isFunction(e)&&f.isFunction(m)?d.apply(this,arguments):this.animate(Ca(c,!0),e,m,g)
}
});
f.fn.extend({
fadeTo:function(b,c,d,f){
return this.filter(M).css("opacity",
0).show().end().animate({
opacity:c
},b,d,f)
},animate:function(b,c,d,e){
var m=f.isEmptyObject(b),g=f.speed(c,d,e);
c=function(){
var c=Bb(this,f.extend({

},b),g);
m&&c.stop(!0)
};
return m||!1===g.queue?this.each(c):this.queue(g.queue,c)
},stop:function(b,d,e){
var m=function(b){
var c=b.stop;
delete b.stop;
c(e)
};
return"string"!=typeof b&&(e=d,d=b,b=c),d&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,d=null!=b&&b+"queueHooks",g=f.timers,q=f._data(this);
if(d)q[d]&&q[d].stop&&m(q[d]);
else for(d in q)q[d]&&
q[d].stop&&Od.test(d)&&m(q[d]);
for(d=g.length;
d--;
)g[d].elem===this&&(null==b||g[d].queue===b)&&(g[d].anim.stop(e),c=!1,g.splice(d,1));
(c||!e)&&f.dequeue(this,b)
})
}
});
f.each({
slideDown:Ca("show"),slideUp:Ca("hide"),slideToggle:Ca("toggle"),fadeIn:{
opacity:"show"
},fadeOut:{
opacity:"hide"
},fadeToggle:{
opacity:"toggle"
}
},function(b,c){
f.fn[b]=function(b,d,f){
return this.animate(c,b,d,f)
}
});
f.speed=function(b,c,d){
var e=b&&"object"==typeof b?f.extend({

},b):{
complete:d||!d&&c||f.isFunction(b)&&b,duration:b,
easing:d&&c||c&&!f.isFunction(c)&&c
};
e.duration=f.fx.off?0:"number"==typeof e.duration?e.duration:e.duration in f.fx.speeds?f.fx.speeds[e.duration]:f.fx.speeds._default;
if(null==e.queue||!0===e.queue)e.queue="fx";
return e.old=e.complete,e.complete=function(){
f.isFunction(e.old)&&e.old.call(this);
e.queue&&f.dequeue(this,e.queue)
},e
};
f.easing={
linear:function(b){
return b
},swing:function(b){
return 0.5-Math.cos(b*Math.PI)/2
}
};
f.timers=[];
f.fx=S.prototype.init;
f.fx.tick=function(){
for(var b,c=f.timers,
d=0;
d<c.length;
d++)b=c[d],!b()&&c[d]===b&&c.splice(d--,1);
c.length||f.fx.stop()
};
f.fx.timer=function(b){
b()&&f.timers.push(b)&&!Wa&&(Wa=setInterval(f.fx.tick,f.fx.interval))
};
f.fx.interval=13;
f.fx.stop=function(){
clearInterval(Wa);
Wa=null
};
f.fx.speeds={
slow:600,fast:200,_default:400
};
f.fx.step={

};
f.expr&&f.expr.filters&&(f.expr.filters.animated=function(b){
return f.grep(f.timers,function(c){
return b===c.elem
}).length
});
var rc=/^(?:body|html)$/i;
f.fn.offset=function(b){
if(arguments.length)return b===
c?this:this.each(function(c){
f.offset.setOffset(this,b,c)
});
var d,e,m,g,q,r,n,s={
top:0,left:0
},x=this[0],v=x&&x.ownerDocument;
if(v)return(e=v.body)===x?f.offset.bodyOffset(x):(d=v.documentElement,f.contains(d,x)?("undefined"!=typeof x.getBoundingClientRect&&(s=x.getBoundingClientRect()),m=Cb(v),g=d.clientTop||e.clientTop||0,q=d.clientLeft||e.clientLeft||0,r=m.pageYOffset||d.scrollTop,n=m.pageXOffset||d.scrollLeft,{
top:s.top+r-g,left:s.left+n-q
}):s)
};
f.offset={
bodyOffset:function(b){
var c=b.offsetTop,
d=b.offsetLeft;
return f.support.doesNotIncludeMarginInBodyOffset&&(c+=parseFloat(f.css(b,"marginTop"))||0,d+=parseFloat(f.css(b,"marginLeft"))||0),{
top:c,left:d
}
},setOffset:function(b,c,d){
var e=f.css(b,"position");
"static"===e&&(b.style.position="relative");
var m=f(b),g=m.offset(),q=f.css(b,"top"),r=f.css(b,"left"),n={

},s={

},x,v;
("absolute"===e||"fixed"===e)&&-1<f.inArray("auto",[q,r])?(s=m.position(),x=s.top,v=s.left):(x=parseFloat(q)||0,v=parseFloat(r)||0);
f.isFunction(c)&&(c=c.call(b,d,g));
null!=
c.top&&(n.top=c.top-g.top+x);
null!=c.left&&(n.left=c.left-g.left+v);
"using"in c?c.using.call(b,n):m.css(n)
}
};
f.fn.extend({
position:function(){
if(this[0]){
var b=this[0],c=this.offsetParent(),d=this.offset(),e=rc.test(c[0].nodeName)?{
top:0,left:0
}:c.offset();
return d.top-=parseFloat(f.css(b,"marginTop"))||0,d.left-=parseFloat(f.css(b,"marginLeft"))||0,e.top+=parseFloat(f.css(c[0],"borderTopWidth"))||0,e.left+=parseFloat(f.css(c[0],"borderLeftWidth"))||0,{
top:d.top-e.top,left:d.left-e.left
}
}
},offsetParent:function(){
return this.map(function(){
for(var b=
this.offsetParent||B.body;
b&&!rc.test(b.nodeName)&&"static"===f.css(b,"position");
)b=b.offsetParent;
return b||B.body
})
}
});
f.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,d){
var e=/Y/.test(d);
f.fn[b]=function(m){
return f.access(this,function(b,m,g){
var q=Cb(b);
if(g===c)return q?d in q?q[d]:q.document.documentElement[m]:b[m];
q?q.scrollTo(e?f(q).scrollLeft():g,e?g:f(q).scrollTop()):b[m]=g
},b,m,arguments.length,null)
}
});
f.each({
Height:"height",Width:"width"
},function(b,d){
f.each({
padding:"inner"+
b,content:d,"":"outer"+b
},function(e,m){
f.fn[m]=function(m,g){
var q=arguments.length&&(e||"boolean"!=typeof m),r=e||(!0===m||!0===g?"margin":"border");
return f.access(this,function(d,e,m){
var g;
return f.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(g=d.documentElement,Math.max(d.body["scroll"+b],g["scroll"+b],d.body["offset"+b],g["offset"+b],g["client"+b])):m===c?f.css(d,e,m,r):f.style(d,e,m,r)
},d,q?m:c,q,null)
}
})
});
b.jQuery=b.$=f;
"function"==typeof define&&define.amd&&define.amd.jQuery&&
define("jquery",[],function(){
return f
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
ig.game.soundEnabled&&ig.game.soundGlobal&&ig.game.musicEnabled&&ig.game.unmute(!0)
}),$(window).blur(function(){
!ig.game.soundEnabled&&!ig.game.soundGlobal&&!ig.game.musicEnabled&&ig.game.mute(!0)
})):(window.onfocus=function(){
ig.ua.mobile&&ig.game.resumeGame();
ig.game.soundEnabled&&ig.game.soundGlobal&&ig.game.musicEnabled&&ig.game.unmute(!0)
},window.onblur=function(){
!ig.game.soundEnabled&&!ig.game.soundGlobal&&
!ig.game.musicEnabled&&ig.game.mute(!0)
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
var c,d=this.settings.flashMediaElement,e,g={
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
for(e in g)b=document.createElement("param"),b.setAttribute("name",e),b.setAttribute("value",g[e]),n.appendChild(b);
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
for(e in g)c.setAttribute(e,g[e]);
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
for(var g in d)if(e>=d[g].start&&e<=
d[g].end){
b=g;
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
d,e,g=0,n=c.length;
g<n;
g++)if(e=c[g].e,c[g].m.length&&"object"===typeof c[g].m)for(var t=0,y=c[g].m.length;
t<y;
t++)if(d=c[g].m[t],""!==b.canPlayType(d)){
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
}catch(s){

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
var e=b[c],g=e.match(/\.([^\.]*)$/)[1];

if(g&&this.codecs[g])return e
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
function b(b,g,n,t){
try{
var y=window.XDomainRequest?new XDomainRequest:new XMLHttpRequest,s;
switch(b){
case "single-metric-write":s=c+"/metric/write/"+d+"/"+g+"/"+n;
break;
case "single-metric-read":s=c+"/metric/read/single/"+d+"/"+g;
break;
case "multi-metric-write":s=c+"/metric/write";
break;
case "multi-metric-read":s=c+"/metric/read/multi/"+d+"?"+g;
break;
case "leaderboard-read":s=c+"/leaderboard/read/"+d+"?"+g;
break;
case "leaderboard-write":break;
default:console.log("no mode found")
}y.onerror=
function(){
console.log(y.responseText)
};
y.onload=function(){
var b=JSON.parse(y.responseText);
t?(console.log("passing to callback ..."),t(b)):console.log(b)
};
window.XDomainRequest?y.open("GET",s):y.open("GET",s,!0);
y.send()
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
}catch(n){
console.log(n)
}
},Read:function(c,d,n){
var t="";
for(i=0;
i<c.length;
i++)t+="metric_name=",t+=c[i],i!=c.length-1&&(t+="&");
t+=n?"&rank_ascending=yes":"&rank_ascending=no";
console.log(t);
b("multi-metric-read",t,0,d)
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
}catch(t){
console.log(t)
}
}
};
MarketJS.Login={
Basic:function(b,g){
var n={

};
n.game_key=d;
n.login_method="basic";
for(var t in b)n[t]=b[t];
console.log("login payload:",n);
try{
$.post(c+"/login",n,g)
}catch(y){
console.log(y)
}
}
};
MarketJS.Leaderboard={
Write:function(b,g,n,t){
var y={

};
y.game_key=d;
y.player_key=b;
y.metric_name=g;
y.metric_value=n;
y.cumulative=t?"true":"false";
try{
$.post(c+"/write/leaderboard",y,function(b){
console.log("Response: "+b)
})
}catch(s){
console.log(s)
}
},
Read:function(c,d,n,t){
c="metric_name="+c+(d?"&rank_ascending=yes":"&rank_ascending=no");
c+="&metric_count=";
c+=n;
b("leaderboard-read",c,0,t)
}
};
MarketJS.Platform={
Read:function(){
var b=/iPhone/i.test(navigator.userAgent),c=/iPad/i.test(navigator.userAgent),d=/android/i.test(navigator.userAgent),t=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(navigator.userAgent);
return b?"iPhone":c?"iPad":d?"Android":t?"WebView":"Web"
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
}function d(b,e){
var m,g,r,x,y=n,F,C=e[b];
C&&"object"===typeof C&&"function"===typeof C.toJSON&&(C=C.toJSON(b));
"function"===typeof s&&(C=s.call(e,b,C));
switch(typeof C){
case "string":return c(C);
case "number":return isFinite(C)?String(C):"null";
case "boolean":case "null":return String(C);

case "object":if(!C)return"null";
n+=t;
F=[];
if("[object Array]"===Object.prototype.toString.apply(C)){
x=C.length;
for(m=0;
m<x;
m+=1)F[m]=d(m,C)||"null";
r=0===F.length?"[]":n?"[\n"+n+F.join(",\n"+n)+"\n"+y+"]":"["+F.join(",")+"]";
n=y;
return r
}if(s&&"object"===typeof s){
x=s.length;
for(m=0;
m<x;
m+=1)g=s[m],"string"===typeof g&&(r=d(g,C))&&F.push(c(g)+(n?": ":":")+r)
}else for(g in C)Object.hasOwnProperty.call(C,g)&&(r=d(g,C))&&F.push(c(g)+(n?": ":":")+r);
r=0===F.length?"{

}":n?"{
\n"+n+F.join(",\n"+n)+"\n"+
y+"
}":"{
"+F.join(",")+"
}";
n=y;
return r
}
}"function"!==typeof Date.prototype.toJSON&&(Date.prototype.toJSON=function(){
return isFinite(this.valueOf())?this.getUTCFullYear()+"-"+b(this.getUTCMonth()+1)+"-"+b(this.getUTCDate())+"T"+b(this.getUTCHours())+":"+b(this.getUTCMinutes())+":"+b(this.getUTCSeconds())+"Z":null
},String.prototype.toJSON=Number.prototype.toJSON=Boolean.prototype.toJSON=function(){
return this.valueOf()
});
var e=/[\u0000\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,
g=/[\\\"\x00-\x1f\x7f-\x9f\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,n,t,y={
"\b":"\\b","\t":"\\t","\n":"\\n","\f":"\\f","\r":"\\r",'"':'\\"',"\\":"\\\\"
},s;
"function"!==typeof JSON.stringify&&(JSON.stringify=function(b,c,e){
var g;
t=n="";
if("number"===typeof e)for(g=0;
g<e;
g+=1)t+=" ";
else"string"===typeof e&&(t=e);
if((s=c)&&"function"!==typeof c&&("object"!==typeof c||"number"!==typeof c.length))throw Error("JSON.stringify");
return d("",{
"":b
})
});

"function"!==typeof JSON.parse&&(JSON.parse=function(b,c){
function d(b,e){
var g,q,n=b[e];
if(n&&"object"===typeof n)for(g in n)Object.hasOwnProperty.call(n,g)&&(q=d(n,g),void 0!==q?n[g]=q:delete n[g]);
return c.call(b,e,n)
}var g;
b=String(b);
e.lastIndex=0;
e.test(b)&&(b=b.replace(e,function(b){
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

},c=null,d=!0,e=!1;
if("undefined"!==typeof AudioContext)c=new AudioContext;
else if("undefined"!==typeof webkitAudioContext)c=new webkitAudioContext;
else if("undefined"!==typeof Audio){
d=!1;
try{
new Audio
}catch(g){
e=!0
}
}else d=!1,e=!0;
if(d){
var n="undefined"===typeof c.createGain?c.createGainNode():c.createGain();
n.gain.value=1;
n.connect(c.destination)
}var t=function(){
this._volume=1;
this._muted=!1;
this.usingWebAudio=d;
this.noAudio=e;
this._howls=[]
};
t.prototype={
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
!1===this._howls[c]._webAudio)for(var e=0;
e<this._howls[c]._audioNode.length;
e++)this._howls[c]._audioNode[e].muted=b
}
};
var y=new t,t=null;
if(!e)var t=new Audio,s={
mp3:!!t.canPlayType("audio/mpeg;
").replace(/^no$/,""),opus:!!t.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!t.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!t.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,""),m4a:!!(t.canPlayType("audio/x-m4a;
")||t.canPlayType("audio/aac;
")).replace(/^no$/,
""),mp4:!!(t.canPlayType("audio/x-mp4;
")||t.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!t.canPlayType('audio/webm;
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
y._howls.push(this);
this.load()
};
v.prototype={
load:function(){
var d=this,g=null;
if(!e){
for(var r=0;
r<d._urls.length;
r++){
var n,t;
if(d._format)n=d._format;
else if(t=d._urls[r].toLowerCase().split("?")[0],n=
(n=t.match(/.+\.([^?]+)(\?|$)/))&&2<=n.length?n:t.match(/data\:audio\/([^?]+);
/))n=n[1];
else{
d.on("loaderror");
return
}if(s[n]){
g=d._urls[r];
break
}
}if(g){
d._src=g;
if(d._webAudio){
var v=g;
if(v in b)d._duration=b[v].duration,z(d);
else{
var C=new XMLHttpRequest;
C.open("GET",v,!0);
C.responseType="arraybuffer";
C.onload=function(){
c.decodeAudioData(C.response,function(c){
c&&(b[v]=c,z(d,c))
},function(){
d.on("loaderror")
})
};
C.onerror=function(){
d._webAudio&&(d._buffer=!0,d._webAudio=!1,d._audioNode=[],delete d._gainNode,
d.load())
};
try{
C.send()
}catch(Xa){
C.onerror()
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
var P=function(){
d._duration=Math.ceil(10*G.duration)/10;
0===Object.getOwnPropertyNames(d._sprite).length&&(d._sprite={
_default:[0,1E3*d._duration]
});
d._loaded||(d._loaded=!0,d.on("load"));
d._autoplay&&d.play();
G.removeEventListener("canplaythrough",P,!1)
};
G.addEventListener("canplaythrough",P,!1);
G.load()
}return d
}
}d.on("loaderror")
},
urls:function(b){
return b?(this.stop(),this._urls="string"===typeof b?[b]:b,this._loaded=!1,this.load(),this):this._urls
},play:function(d,e){
var g=this;
"function"===typeof d&&(e=d);
if(!d||"function"===typeof d)d="_default";
if(!g._loaded)return g.on("load",function(){
g.play(d,e)
}),g;
if(!g._sprite[d])return"function"===typeof e&&e(),g;
g._inactiveNode(function(n){
n._sprite=d;
var s=0<n._pos?n._pos:g._sprite[d][0]/1E3,t=g._sprite[d][1]/1E3-n._pos,v=!(!g._loop&&!g._sprite[d][2]),z="string"===typeof e?e:
Math.round(Date.now()*Math.random())+"",G,P={
id:z,sprite:d,loop:v
};
G=setTimeout(function(){
!g._webAudio&&v&&g.stop(P.id,P.timer).play(d,P.id);
g._webAudio&&!v&&(g._nodeById(P.id).paused=!0,g._nodeById(P.id)._pos=0);
!g._webAudio&&!v&&g.stop(P.id,P.timer);
g.on("end",z)
},1E3*t);
g._onendTimer.push(G);
P.timer=g._onendTimer[g._onendTimer.length-1];
if(g._webAudio){
G=g._sprite[d][0]/1E3;
var L=g._sprite[d][1]/1E3;
n.id=z;
n.paused=!1;
G=[v,G,L];
L=g._nodeById(z);
L.bufferSource=c.createBufferSource();
L.bufferSource.buffer=
b[g._src];
L.bufferSource.connect(L.panner);
L.bufferSource.loop=G[0];
G[0]&&(L.bufferSource.loopStart=G[1],L.bufferSource.loopEnd=G[1]+G[2]);
L.bufferSource.playbackRate.value=g._rate;
g._playStart=c.currentTime;
n.gain.value=g._volume;
"undefined"===typeof n.bufferSource.start?n.bufferSource.noteGrainOn(0,s,t):n.bufferSource.start(0,s,t)
}else if(4===n.readyState)n.id=z,n.currentTime=s,n.muted=y._muted,n.volume=g._volume*y.volume(),setTimeout(function(){
n.play()
},0);
else{
g._clearEndTimer(G);
var za=d,na=
e,sa=function(){
g.play(za,na);
n.removeEventListener("canplaythrough",sa,!1)
};
n.addEventListener("canplaythrough",sa,!1);
return g
}g.on("play");
"function"===typeof e&&e(z);
return g
});
return g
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
b*y.volume());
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
var g=d?e._nodeById(d):e._activeNode();
if(g)return 0<=b?(e.pause(d),g._pos=b,e.play(g._sprite,d),e):e._webAudio?g._pos+(c.currentTime-e._playStart):g.currentTime;
if(0<=b)return e;

for(g=0;
g<e._audioNode.length;
g++)if(e._audioNode[g].paused&&4===e._audioNode[g].readyState)return e._webAudio?e._audioNode[g]._pos:e._audioNode[g].currentTime
},pos3d:function(b,c,d,e){
var g=this;
c="undefined"===typeof c||!c?0:c;
d="undefined"===typeof d||!d?-0.5:d;
if(!g._loaded)return g.on("play",function(){
g.pos3d(b,c,d,e)
}),g;
if(0<=b||0>b){
if(g._webAudio){
var n=e?g._nodeById(e):g._activeNode();
n&&(g._pos3d=[b,c,d],n.panner.setPosition(b,c,d))
}
}else return g._pos3d;
return g
},fade:function(b,c,d,
e,g){
var n=this,s=Math.abs(b-c),t=b>c?"down":"up",s=s/0.01,v=d/s;
if(!n._loaded)return n.on("load",function(){
n.fade(b,c,d,e,g)
}),n;
n.volume(b,g);
for(var z=1;
z<=s;
z++)(function(){
var b=Math.round(1E3*(n._volume+("up"===t?0.01:-0.01)*z))/1E3;
setTimeout(function(){
n.volume(b,g);
b===c&&e&&e()
},v*z)
})()
},fadeIn:function(b,c,d){
return this.volume(0).play().fade(0,b,c,d)
},fadeOut:function(b,c,d,e){
var g=this;
return g.fade(g._volume,b,c,function(){
d&&d();
g.pause(e);
g.on("end")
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
b[d].connect(n);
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
for(var d=this["_on"+b],e=c.toString(),g=0;
g<d.length;
g++)if(e===d[g].toString()){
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
Howler:y,Howl:v
}
});
"undefined"!==typeof exports&&(exports.Howler=y,exports.Howl=v);
window.Howler=y;
window.Howl=v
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
for(var d=ig._loadQueue[c],e=!0,g=0;
g<d.requires.length;
g++){
var n=d.requires[g];
ig.modules[n]?ig.modules[n].loaded||(e=!1):
(e=!1,ig._loadScript(n,d.name))
}e&&d.body&&(ig._loadQueue.splice(c,1),d.loaded=!0,d.body(),b=!0,c--)
}if(b)ig._execModules();
else if(!ig.baked&&0==ig._waitForOnload&&0!=ig._loadQueue.length){
b=[];
for(c=0;
c<ig._loadQueue.length;
c++){
e=[];
n=ig._loadQueue[c].requires;
for(g=0;
g<n.length;
g++)d=ig.modules[n[g]],(!d||!d.loaded)&&e.push(n[g]);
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
ig.ua.mobile=ig.ua.iOS||ig.ua.android||
ig.ua.iOS6
},_initDOMReady:function(){
ig.modules["dom.ready"]?ig._execModules():(ig._boot(),ig.modules["dom.ready"]={
requires:[],loaded:!1,body:null
},ig._waitForOnload++,"complete"===document.readyState?ig._DOMReady():(document.addEventListener("DOMContentLoaded",ig._DOMReady,!1),b.addEventListener("load",ig._DOMReady,!1)))
}
};
for(var c=["ms","moz","webkit","o"],d=0;
d<c.length&&!b.requestAnimationFrame;
d++)b.requestAnimationFrame=b[c[d]+"RequestAnimationFrame"];
if(b.requestAnimationFrame){
var e=1,g=
{

};
b.ig.setAnimation=function(c,d){
var n=e++;
g[n]=!0;
var m=function(){
g[n]&&(b.requestAnimationFrame(m,d),c())
};
b.requestAnimationFrame(m,d);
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
var n=!1,t=/xyz/.test(function(){
xyz
})?/\bparent\b/:/.*/;
b.ig.Class=function(){

};
var y=function(b){
var c=this.prototype,d={

},e;
for(e in b)"function"==typeof b[e]&&"function"==typeof c[e]&&
t.test(b[e])?(d[e]=c[e],c[e]=function(b,c){
return function(){
var e=this.parent;
this.parent=d[b];
var g=c.apply(this,arguments);
this.parent=e;
return g
}
}(e,b[e])):c[e]=b[e]
};
b.ig.Class.extend=function(c){
function d(){
if(!n){
if(this.staticInstantiate){
var b=this.staticInstantiate.apply(this,arguments);
if(b)return b
}for(var c in this)"object"==typeof this[c]&&(this[c]=ig.copy(this[c]));
this.init&&this.init.apply(this,arguments)
}return this
}var e=this.prototype;
n=!0;
var g=new this;
n=!1;
for(var q in c)g[q]=
"function"==typeof c[q]&&"function"==typeof e[q]&&t.test(c[q])?function(b,c){
return function(){
var d=this.parent;
this.parent=e[b];
var g=c.apply(this,arguments);
this.parent=d;
return g
}
}(q,c[q]):c[q];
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
var c=this.width*b,d=this.height*b,e=ig.$new("canvas");

e.width=this.width;
e.height=this.height;
e=e.getContext("2d");
e.drawImage(this.data,0,0,this.width,this.height,0,0,this.width,this.height);
var e=e.getImageData(0,0,this.width,this.height),g=ig.$new("canvas");
g.width=c;
g.height=d;
for(var n=g.getContext("2d"),t=n.getImageData(0,0,c,d),y=0;
y<d;
y++)for(var s=0;
s<c;
s++){
var v=4*(Math.floor(y/b)*this.width+Math.floor(s/b)),z=4*(y*c+s);
t.data[z]=e.data[v];
t.data[z+1]=e.data[v+1];
t.data[z+2]=e.data[v+2];
t.data[z+3]=e.data[v+3]
}n.putImageData(t,0,0);
this.data=
g
},draw:function(b,c,d,e,g,n){
if(this.loaded){
var t=ig.system.scale;
g=(g?g:this.width)*t;
n=(n?n:this.height)*t;
ig.system.context.drawImage(this.data,d?d*t:0,e?e*t:0,g,n,ig.system.getDrawPos(b),ig.system.getDrawPos(c),g,n);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,e,g,n,t){
g=g?g:e;
if(this.loaded&&!(e>this.width||g>this.height)){
var y=ig.system.scale,s=Math.floor(e*y),v=Math.floor(g*y),z=n?-1:1,m=t?-1:1;
if(n||t)ig.system.context.save(),ig.system.context.scale(z,m);
ig.system.context.drawImage(this.data,
Math.floor(d*e)%this.width*y,Math.floor(d*e/this.width)*g*y,s,v,ig.system.getDrawPos(b)*z-(n?s:0),ig.system.getDrawPos(c)*m-(t?v:0),s,v);
(n||t)&&ig.system.context.restore();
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
for(var g=this.height+this.lineSpacing,n=0;
n<b.length;
n++)this.draw(b[n],c,d+n*g,e)
}else{
if(e==ig.Font.ALIGN.RIGHT||e==ig.Font.ALIGN.CENTER)n=this._widthForLine(b),c-=e==ig.Font.ALIGN.CENTER?n/2:n;
1!==this.alpha&&(ig.system.context.globalAlpha=this.alpha);
for(n=0;
n<b.length;
n++)e=b.charCodeAt(n),
c+=this._drawChar(e-this.firstChar,c,d);
1!==this.alpha&&(ig.system.context.globalAlpha=1);
ig.Image.drawCount+=b.length
}
},_drawChar:function(b,c,d){
if(!this.loaded||0>b||b>=this.indices.length)return 0;
var e=ig.system.scale,g=this.widthMap[b]*e,n=(this.height-2)*e;
ig.system.context.drawImage(this.data,this.indices[b]*e,0,g,n,ig.system.getDrawPos(c),ig.system.getDrawPos(d),g,n);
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
for(var c=c.getImageData(0,b.height-1,b.width,1),d=0,e=0,g=0;
g<b.width;
g++){
var n=4*g+3;
0!=c.data[n]?e++:0==c.data[n]&&e&&(this.widthMap.push(e),this.indices.push(g-e),d++,e=0)
}this.widthMap.push(e);
this.indices.push(g-e)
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
var g=new Audio(e);
g.load();

this.clips[b].push(g)
}return this.clips[b][0]
}var n=new Audio(e);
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
c++)g=new Audio(e),g.load(),this.clips[b].push(g);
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
fps:30,width:320,height:240,realWidth:320,realHeight:240,scale:1,tick:0,animationId:0,newGameClass:null,running:!1,delegate:null,clock:null,canvas:null,context:null,init:function(b,c,d,e,g){
this.fps=c;
this.clock=new ig.Timer;
this.canvas=ig.$(b);
this.resize(d,e,g);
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
ig.ua.mobile?(ig.system.canvas.addEventListener("touchstart",this.keydown.bind(this),!1),ig.system.canvas.addEventListener("touchend",this.keyup.bind(this),!1),ig.system.canvas.addEventListener("touchmove",this.mousemove.bind(this),!1)):(ig.system.canvas.addEventListener("mousedown",
this.keydown.bind(this),!1),ig.system.canvas.addEventListener("mouseup",this.keyup.bind(this),!1),ig.system.canvas.addEventListener("mousemove",this.mousemove.bind(this),!1))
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
for(var c=ig.system.canvas,d=0,e=0;
null!=c;
)d+=c.offsetLeft,e+=c.offsetTop,c=c.offsetParent;
var c=b.pageX,g=b.pageY;
b.touches&&(c=b.touches[0].clientX,g=b.touches[0].clientY);
this.mouse.x=(c-d)/ig.system.scale;
this.mouse.y=(g-e)/ig.system.scale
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
ig.main=function(b,c,d,e,g,n,t){
ig.system=new ig.System(b,d,e,g,n||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
(new (t||ig.Loader)(c,ig.resources)).load()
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
var g=0;
d==b&&Math.abs(d.vel.y-c.vel.y)<d.minBounceVelocity&&(d.standing=!0,g=c.vel.x*ig.system.tick);
b=ig.game.collisionMap.trace(d.pos.x,d.pos.y,g,d==b?-e:e,d.size.x,d.size.y);
d.pos.y=b.pos.y;
d.pos.x=b.pos.x
}else ig.game.gravity&&(c.standing||0<b.vel.y)?(d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,0,-(b.pos.y+b.size.y-c.pos.y),b.size.x,b.size.y),b.pos.y=d.pos.y,0<b.bounciness&&b.vel.y>b.minBounceVelocity?b.vel.y*=-b.bounciness:(b.standing=!0,b.vel.y=0)):(d=
(b.vel.y-c.vel.y)/2,b.vel.y=-d,c.vel.y=d,g=c.vel.x*ig.system.tick,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,g,-e/2,b.size.x,b.size.y),b.pos.y=d.pos.y,b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,0,e/2,c.size.x,c.size.y),c.pos.y=b.pos.y)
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
lastSlope:1,tiledef:null,init:function(b,c,g){
this.parent(b,c);
this.tiledef=g||ig.CollisionMap.defaultTileDef;
for(var n in this.tiledef)n|0>this.lastSlope&&(this.lastSlope=n|0)
},trace:function(b,c,g,n,t,y){
var s={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},v=Math.ceil(Math.max(Math.abs(g),Math.abs(n))/this.tilesize);
if(1<v)for(var z=g/v,m=n/v,q=0;
q<v&&(z||m)&&!(this._traceStep(s,
b,c,z,m,t,y,g,n,q),b=s.pos.x,c=s.pos.y,s.collision.x&&(g=z=0),s.collision.y&&(n=m=0),s.collision.slope);
q++);
else this._traceStep(s,b,c,g,n,t,y,g,n,0);
return s
},_traceStep:function(b,c,g,n,t,y,s,v,z,m){
b.pos.x+=n;
b.pos.y+=t;
var q=0;
if(n){
var r=0<n?y:0,x=0>n?this.tilesize:0,q=Math.max(Math.floor(g/this.tilesize),0),M=Math.min(Math.ceil((g+s)/this.tilesize),this.height);
n=Math.floor((b.pos.x+r)/this.tilesize);
var F=Math.floor((c+r)/this.tilesize);
if(0<m||n==F||0>F||F>=this.width)F=-1;
if(0<=n&&n<this.width)for(var C=
q;
C<M&&!(-1!=F&&(q=this.data[C][F],1<q&&q<=this.lastSlope&&this._checkTileDef(b,q,c,g,v,z,y,s,F,C)));
C++)if(q=this.data[C][n],1==q||q>this.lastSlope||1<q&&this._checkTileDef(b,q,c,g,v,z,y,s,n,C)){
if(1<q&&q<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=q;
c=b.pos.x=n*this.tilesize-r+x;
v=0;
break
}
}if(t){
r=0<t?s:0;
t=0>t?this.tilesize:0;
q=Math.max(Math.floor(b.pos.x/this.tilesize),0);
x=Math.min(Math.ceil((b.pos.x+y)/this.tilesize),this.width);
C=Math.floor((b.pos.y+r)/this.tilesize);

M=Math.floor((g+r)/this.tilesize);
if(0<m||C==M||0>M||M>=this.height)M=-1;
if(0<=C&&C<this.height)for(n=q;
n<x&&!(-1!=M&&(q=this.data[M][n],1<q&&q<=this.lastSlope&&this._checkTileDef(b,q,c,g,v,z,y,s,n,M)));
n++)if(q=this.data[C][n],1==q||q>this.lastSlope||1<q&&this._checkTileDef(b,q,c,g,v,z,y,s,n,C)){
if(1<q&&q<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=q;
b.pos.y=C*this.tilesize-r+t;
break
}
}
},_checkTileDef:function(b,c,g,n,t,y,s,v,z,m){
var q=this.tiledef[c];
if(!q)return!1;
c=(q[2]-
q[0])*this.tilesize;
var r=(q[3]-q[1])*this.tilesize,x=q[4];
s=g+t+(0>r?s:0)-(z+q[0])*this.tilesize;
v=n+y+(0<c?v:0)-(m+q[1])*this.tilesize;
if(0<c*v-r*s){
if(0>t*-r+y*c)return x;
z=Math.sqrt(c*c+r*r);
m=r/z;
z=-c/z;
var M=s*m+v*z,q=m*M,M=z*M;
if(q*q+M*M>=t*t+y*y)return x||0.5>c*(v-y)-r*(s-t);
b.pos.x=g+t-q;
b.pos.y=n+y-M;
b.collision.slope={
x:c,y:r,nx:m,ny:z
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
var b=this.width*this.tilesize*ig.system.scale,c=this.height*this.tilesize*ig.system.scale,d=Math.ceil(b/this.chunkSize),e=Math.ceil(c/this.chunkSize);
this.preRenderedChunks=[];
for(var g=0;
g<e;
g++){
this.preRenderedChunks[g]=[];
for(var n=0;
n<d;
n++)this.preRenderedChunks[g][n]=this.preRenderChunk(n,g,n==d-1?b-n*this.chunkSize:this.chunkSize,g==e-1?c-g*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,
c,d,e){
var g=d/this.tilesize/ig.system.scale+1,n=e/this.tilesize/ig.system.scale+1,t=b*this.chunkSize/ig.system.scale%this.tilesize,y=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var s=ig.$new("canvas");
s.width=d;
s.height=e;
d=ig.system.context;
ig.system.context=s.getContext("2d");
for(e=0;
e<g;
e++)for(var v=0;
v<n;
v++)if(e+b<this.width&&v+c<this.height){
var z=this.data[v+c][e+b];

z&&this.tiles.drawTile(e*this.tilesize-t,v*this.tilesize-y,z-1,this.tilesize)
}ig.system.context=d;
return s
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
this.repeat&&(b%=this.width*this.tilesize*ig.system.scale,c%=this.height*this.tilesize*ig.system.scale);
var d=Math.max(Math.floor(b/
this.chunkSize),0),e=Math.max(Math.floor(c/this.chunkSize),0),g=Math.ceil((b+ig.system.realWidth)/this.chunkSize),n=Math.ceil((c+ig.system.realHeight)/this.chunkSize),t=this.preRenderedChunks[0].length,y=this.preRenderedChunks.length;
this.repeat||(g=Math.min(g,t),n=Math.min(n,y));
for(var s=0;
e<n;
e++){
for(var v=0,z=d;
z<g;
z++){
var m=this.preRenderedChunks[e%y][z%t],q=-b+z*this.chunkSize-v,r=-c+e*this.chunkSize-s;
ig.system.context.drawImage(m,q,r);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle=
"#f0f",ig.system.context.strokeRect(q,r,this.chunkSize,this.chunkSize));
this.repeat&&m.width<this.chunkSize&&q+m.width<ig.system.realWidth&&(v=this.chunkSize-m.width,g++)
}this.repeat&&m.height<this.chunkSize&&r+m.height<ig.system.realHeight&&(s=this.chunkSize-m.height,n++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),e=(this.scroll.y/this.tilesize).toInt(),g=this.scroll.x%this.tilesize,n=this.scroll.y%this.tilesize,t=-g-this.tilesize,g=ig.system.width+this.tilesize-
g,y=ig.system.height+this.tilesize-n,s=-1,n=-n-this.tilesize;
n<y;
s++,n+=this.tilesize){
var v=s+e;
if(v>=this.height||0>v){
if(!this.repeat)continue;
v=0<v?v%this.height:(v+1)%this.height+this.height-1
}for(var z=-1,m=t;
m<g;
z++,m+=this.tilesize){
b=z+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=0<b?b%this.width:(b+1)%this.width+this.width-1
}if(b=this.data[v][b])(c=this.anims[b-1])?c.draw(m,n):this.tiles.drawTile(m,n,b-1,this.tilesize)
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
var g="string"===typeof b?ig.global[b]:b;
if(!g)throw"Can't spawn entity of type "+b;
b=new g(c,d,e||{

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

},g=Math.floor(d.pos.y/this.cellSize),n=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,t=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,y=Math.floor(d.pos.x/this.cellSize);
y<n;
y++)for(var s=g;
s<t;
s++)if(b[y])if(b[y][s]){
for(var v=b[y][s],z=0;
z<v.length;
z++)d.touches(v[z])&&!e[v[z].id]&&(e[v[z].id]=!0,ig.Entity.checkPair(d,v[z]));
v.push(d)
}else b[y][s]=[d];
else b[y]={

},b[y][s]=[d]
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
var g=this.panelMenu.childNodes[d];
if(g.textContent>c.label){
this.panelMenu.insertBefore(b,g);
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
},_debugDrawLine:function(b,c,d,e,g){
ig.system.context.strokeStyle=b;
ig.system.context.lineWidth=1;
ig.system.context.beginPath();
ig.system.context.moveTo(ig.system.getDrawPos(c-ig.game.screen.x),ig.system.getDrawPos(d-ig.game.screen.y));
ig.system.context.lineTo(ig.system.getDrawPos(e-ig.game.screen.x),ig.system.getDrawPos(g-ig.game.screen.y));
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
var e=ig.system.scale,g=ig.$new("canvas"),
n=g.getContext("2d"),t=c.tiles.width*e,y=c.tiles.height*e,s=t/c.tilesize;
n.drawImage(c.tiles.data,0,0,t,y,0,0,s,y/c.tilesize);
n=ig.$new("canvas");
n.width=c.width*e;
n.height=c.height*e;
var v=n.getContext("2d");
ig.game.clearColor&&(v.fillStyle=ig.game.clearColor,v.fillRect(0,0,t,y));
for(y=t=0;
y<c.width;
y++)for(var z=0;
z<c.height;
z++)(t=c.data[z][y])&&v.drawImage(g,Math.floor((t-1)*e%s),Math.floor((t-1)*e/s)*e,e,e,y*e,z*e,e,e);
g=ig.$new("div");
g.className="ig_debug_map_container";
g.style.width=c.width*
e+"px";
g.style.height=c.height*e+"px";
s=ig.$new("div");
s.className="ig_debug_map_screen";
s.style.width=ig.system.width/c.tilesize*e-2+"px";
s.style.height=ig.system.height/c.tilesize*e-2+"px";
this.mapScreens[d]=s;
g.appendChild(n);
g.appendChild(s);
b.container.appendChild(g)
},afterRun:function(){
for(var b=ig.system.scale,c=0;
c<this.maps.length;
c++){
var d=this.maps[c],e=this.mapScreens[c];
if(d&&e){
var g=d.scroll.x/d.tilesize,n=d.scroll.y/d.tilesize;
d.repeat&&(g%=d.width,n%=d.height);
e.style.left=g*b+
"px";
e.style.top=n*b+"px"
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
var g=ig.$new("span");
g.className="ig_debug_legend_number";
g.appendChild(document.createTextNode("0"));
var n=ig.$new("span");
n.className="ig_debug_legend";
n.appendChild(e);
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
var e=this.clocks[d];
e.html.textContent=e.avg.toFixed(2);
if(e.color&&0<e.current){
this.ctx.fillStyle=e.color;
var g=e.current*this.msHeight,c=c-g;
this.ctx.fillRect(b,c,1,g);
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
splashDesktop:new ig.Image("media/graphics/splash/desktop/cover.jpg"),splashMobile:new ig.Image("media/graphics/splash/mobile/cover.jpg"),splashLoad:new ig.Image("media/graphics/splash/loading_before.png"),splashLoadAfter:new ig.Image("media/graphics/splash/loading_after.png"),position:{
loadX:43,loadY:529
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
ig.system.context.fillStyle="#000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
this.splashDesktop.draw(0,0);
this.splashLoad.draw(this.position.loadX,this.position.loadY);
if(0!=this.splashLoadAfter.width){
var b=this.splashLoadAfter.width*this._drawStatus;
0>b&&(b=0.1);
b>this.splashLoadAfter.width&&(b=this.splashLoadAfter.width);

ig.system.context.drawImage(this.splashLoadAfter.data,0,0,b,this.splashLoadAfter.height,this.position.loadX,this.position.loadY,b,this.splashLoadAfter.height)
}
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
var g={

},n={

},t={

},y=0,s=!1,v=!1,z=!1;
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
z=b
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
y=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
v=!0;
s=new ig.Timer;
for(var d in c)this.initEnd(d,c,n);
for(d in n)this.initStart(d,n,b,g),this.initDelta(d,t,b,n)
};
this.initDelta=function(b,c,d,e){
if("object"!==typeof e[b])c[b]=e[b]-d[b];
else for(subprop in e[b])c[b]||(c[b]={

}),this.initDelta(subprop,c[b],d[b],e[b])
};
this.propUpdate=function(b,c,d,e,g){
if("object"!==typeof d[b])c[b]="undefined"!=typeof d[b]?
d[b]+e[b]*g:c[b];
else for(subprop in d[b])this.propUpdate(subprop,c[b],d[b],e[b],g)
};
this.propSet=function(b,c,d){
if("object"!==typeof c[b])d[b]=c[b];
else for(subprop in c[b])d[b]||(d[b]={

}),this.propSet(subprop,c[b],d[b])
};
this.update=function(){
if(!v)return!1;
if(this.delay){
if(s.delta()<this.delay)return;
this.delay=0;
s.reset()
}if(this.paused||this.complete)return!1;
var c=(s.delta()+y)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in t)this.propUpdate(property,b,g,t,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
z&&z.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in g)this.propSet(property,g,b);
y=0;
s.reset();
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
for(property in n)this.initDelta(property,t,b,n);
y=0;
s.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
y+=s.delta()
};
this.resume=function(){
this.paused=
!1;
s.reset()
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
resources:["media/audio/arabia_mobile.mp3","media/audio/arabia_mobile.ogg"],autoplay:"music",spritemap:{
music:{
start:0,end:17,loop:!0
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
var d=this.size.x,e=this.size.y;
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
this.pos.y+=(e-this.size.y)/2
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
},splash_320x480:new ig.AnimationSheet("branding/splash_320x480.png",320,121),splash_480x640:new ig.AnimationSheet("branding/splash_480x640.png",480,182),init:function(b,c,d){
this.parent(b,c,d);
320>=ig.system.width?(this.size.x=320,this.size.y=121,
this.anims.idle=new ig.Animation(this.splash_320x480,0,[0],!0)):(this.size.x=480,this.size.y=182,this.anims.idle=new ig.Animation(this.splash_480x640,0,[0],!0));
this.pos.x=(ig.system.width-this.size.x)/2;
this.pos.y=-this.size.y-300;
this.endPosY=(ig.system.height-this.size.y)/2-20;
b=this.tween({
pos:{
y:this.endPosY
}
},0.5,{
easing:ig.Tween.Easing.Bounce.EaseIn,onComplete:function(){
ig.game.getEntitiesByType(EntityBranding)[0].createClickableLayer()
}
});
c=this.tween({

},2.5,{
onComplete:function(){
ig.game.hideOverlay(["branding-splash"]);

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
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",
c)):this.createClickableOutboundLayer(b,c,"branding/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,e){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var n=window.innerHeight/mobileHeight,t=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*t);
$("#"+g.id).css("top",this.pos.y*n);
$("#"+g.id).css("width",this.size.x*t);
$("#"+g.id).css("height",this.size.y*n)
}else n=w/2-destW/
2,t=h/2-destH/2,console.log(n,t),$("#"+g.id).css("left",n+this.pos.x*multiplier),$("#"+g.id).css("top",t+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
e?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+g.id).html("<a href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>");
dynamicClickableEntityDivs[b]={

};
dynamicClickableEntityDivs[b].width=this.size.x*
multiplier;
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
this.checkClickableLayer(b,_SETTINGS.Branding.Logo.Link,!0);
console.log("branding logo spawed ...")
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==b)return!0;
return!1
},checkClickableLayer:function(b,
c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"branding/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,e){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var n=window.innerHeight/mobileHeight,t=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*t);
$("#"+
g.id).css("top",this.pos.y*n);
$("#"+g.id).css("width",this.size.x*t);
$("#"+g.id).css("height",this.size.y*n)
}else n=w/2-destW/2,t=h/2-destH/2,console.log(n,t),$("#"+g.id).css("left",n+this.pos.x*multiplier),$("#"+g.id).css("top",t+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
e?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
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
},createClickableOutboundLayer:function(b,c,d,e){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var n=window.innerHeight/mobileHeight,t=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*t);
$("#"+g.id).css("top",this.pos.y*n);
$("#"+g.id).css("width",this.size.x*t);
$("#"+g.id).css("height",this.size.y*n)
}else n=document.getElementById("game").offsetLeft,
t=document.getElementById("game").offsetTop,$("#"+g.id).css("left",n+this.pos.x*multiplier),$("#"+g.id).css("top",t+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
e?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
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
this.initTimer=new ig.Timer(0.1);
try{
ig.game.openingSound.play()
}catch(b){
console.log(b)
}
},
update:function(){
this.parent();
this.updateOriginalShieldOpening()
},draw:function(){
this.parent();
ig.global.wm||(this.nextLevelTimer&&0>this.nextLevelTimer.delta()&&(ig.system.context.globalAlpha=-this.nextLevelTimer.delta()),this.drawOriginalShieldOpening())
},updateOriginalShieldOpening:function(){
this.initTimer&&0<this.initTimer.delta()&&(this.initTimer=null,this.sheildTimer=new ig.Timer(0.05));
this.sheildTimer&&0<this.sheildTimer.delta()&&(3>this.shieldAnim?(this.shieldAnim++,this.sheildTimer.reset()):
(this.sheildTimer=null,this.moveTimer=new ig.Timer(0.0010),this.mIconTimer=new ig.Timer(0.05),this.titleTimer=new ig.Timer(0.15)));
this.moveTimer&&0<this.moveTimer.delta()&&(this.move+=0.3,this.moveTimer.reset());
this.mIconTimer&&0<this.mIconTimer.delta()&&(12>this.mIconAnim?(this.mIconAnim++,this.moveTimer.reset()):this.mIconTimer=null);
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
for(var e=0,g=1;
48>=g;
g+=1)b.lineTo(0+800*Math.cos(2*g*Math.PI/48),0+800*Math.sin(2*g*Math.PI/48)),e++,2==e&&(e=0,b.lineTo(0,0));
b.translate(-c,-d);
c=
b.createRadialGradient(c,d,100,c,d,250);
c.addColorStop(0,"rgba(255,255,255,0.1)");
c.addColorStop(1,"rgba(0,0,0,0)");
b.fillStyle=c;
b.fill();
b.restore()
}this.shieldImage.drawTile(ig.system.width/2-91,0-(768-ig.system.height)/2,this.shieldAnim,182,768);
this.moveTimer&&(this.mIconImage.drawTile(ig.system.width/2-96,ig.system.height/2-70,this.mIconAnim,166,160),this.titleImage.drawTile(ig.system.width/2-204,ig.system.height/2+100,this.titleAnim,409,76));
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
this.initTimer=new ig.Timer(0.1);
try{
ig.game.kittyopeningSound.play()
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
null,ig.game.director.nextLevel(),ig.system.context.globalAlpha=1)
},drawKittyOpening:function(){
var b=ig.system.context.createLinearGradient(0,0,0,ig.system.height);
b.addColorStop(0,"#ffed94");
b.addColorStop(1,"#ffcd85");
ig.system.context.fillStyle=b;
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
this.kittyImage.drawTile(ig.system.width/2-this.kittyImage.width/8,ig.system.height/2-this.kittyImage.height/4,this.kittyAnim,218,325);
this.kittyTitleImage.drawTile(ig.system.width/2-this.kittyTitleImage.width/
2,ig.system.height/2+this.kittyImage.height/4+10,this.kittyAnim,380,37);
ig.system.context.globalAlpha=1
}
})
});
ig.baked=!0;

ig.module("game.entities.pointer").requires("impact.entity").defines(function(){
EntityPointer=ig.Entity.extend({
type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,isClicking:!1,isHovering:!1,firstClick:!1,isReleased:!1,hoveringItem:null,objectArray:[],ignorePause:!0,zIndex:5E3,gravityFactor:0,check:function(b){
this.objectArray.push(b)
},clickObject:function(b){
this.isClicking&&!this.firstClick&&"function"==typeof b.clicked&&(b.clicked(),this.firstClick=!0);
this.firstClick&&!this.isReleased&&"function"==
typeof b.clicking&&b.clicking();
this.firstClick&&this.isReleased&&"function"==typeof b.released&&(b.released(),this.firstClick=!1)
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
this.firstClick=!1;
this.isClicking=ig.input.pressed("click");
this.isReleased=
ig.input.released("click")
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
},createClickableOutboundLayer:function(b,c,d,e){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("width",this.size.x*multiplier);
$("#"+g.id).css("height",this.size.y*multiplier);
$("#"+g.id).css("position","absolute");
var n=w/2-destW/2,t=h/2-destH/2;

w==mobileWidth?($("#"+g.id).css("left",this.pos.x),$("#"+g.id).css("top",this.pos.y)):($("#"+g.id).css("left",n+this.pos.x*multiplier),$("#"+g.id).css("top",t+this.pos.y*multiplier));
e?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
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
type:"EntityOpeningKitty",x:504,y:212
}],layer:[]
}
});
ig.baked=!0;
ig.module("game.entities.constants").requires("impact.entity").defines(function(){
ig.global.THIRTYFRAMESTIME=0.015;
EntityConstants=ig.Entity.extend({
init:function(b,c,d){
this.parent(b,c,d)
}
})
});
ig.baked=!0;

ig.module("game.entities.in-game").requires("impact.entity","game.entities.constants").defines(function(){
EntityInGame=ig.Entity.extend({
initialScale:{
x:1,y:1
},targetScale:{
x:1,y:1
},currentScale:{
x:1,y:1
},scaleIncrements:0.025,scaleAxis:{
xAxis:!1,yAxis:!1
},debug:!1,name:"ingame.js",scaleComplete:{
x:!1,y:!1
},init:function(b,c,d){
this.parent(b,c,d);
this.entityTimer=new ig.Timer
},setDebug:function(b){
this.debug=b
},playSound:function(b){
if(!ig.ua.android&&ig.game.soundEnabled)switch(b){
case "jump":ig.game.jump.play();

break;
case "passPillar":ig.game.passPillar.play();
break;
case "select":ig.game.select.play();
break;
case "hit":ig.game.hitWall.play()
}
},checkObjectForNull:function(b){
return null==b||void 0==b?!0:!1
},_checkScale:function(){
this.scaleAxis.yAxis&&this.scaleAxis.xAxis?this.setScale(this.currentScale.x,this.currentScale.y):this.scaleAxis.yAxis?this.setScale(1,this.currentScale.y):this.scaleAxis.xAxis?this.setScale(this.currentScale.x,1):this.setScale(this.currentScale.x,this.currentScale.y)
},checkIfNeedToScale:function(){
this.debug&&
(console.log(this.name),console.log("initial:"+this.initialScale.x+":"+this.initialScale.y),console.log("target:"+this.targetScale.x+":"+this.targetScale.y),console.log("current:"+this.currentScale.x+":"+this.currentScale.y));
this.targetScale.x>this.initialScale.x?this.currentScale.x<this.targetScale.x&&(this.currentScale.x+=this.scaleIncrements):this.currentScale.x>this.targetScale.x&&(this.currentScale.x-=this.scaleIncrements);
this.currentScale.x>this.targetScale.x&&!this.scaleComplete.x&&(this.scaleComplete.x=
!0);
this._checkScale();
this.targetScale.y>this.initialScale.y?this.currentScale.y<this.targetScale.y&&(this.currentScale.y+=this.scaleIncrements):this.currentScale.y>this.targetScale.y&&(this.currentScale.y-=this.scaleIncrements);
this.currentScale.y<this.targetScale.y&&!this.scaleComplete.y&&(this.scaleComplete.y=!0);
this._checkScale()
},resetScaleComplete:function(){
this.scaleComplete.x=!1;
this.scaleComplete.y=!1
},checkOverlapWithPointer:function(){
if(ig.ua.mobile)var b=ig.input.mouse.x/widthRatio+
ig.game.screen.x,c=ig.input.mouse.y/heightRatio+ig.game.screen.y;
else b=ig.input.mouse.x/multiplier+ig.game.screen.x,c=ig.input.mouse.y/multiplier+ig.game.screen.y;
return b>this.pos.x+this.size.x||b<this.pos.x||c>this.pos.y+this.size.y||c<this.pos.y?!1:!0
}
})
});
ig.baked=!0;

ig.module("game.entities.button").requires("game.entities.in-game").defines(function(){
EntityButton=EntityInGame.extend({
type:ig.Entity.TYPE.B,click:!1,ignorePause:!0,release:!1,init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent()
},clicked:function(){
this.click=!0;
this.release=!1
},released:function(){
this.click=!1;
this.release=!0
},checkClickOnPause:function(){
ig.game.paused&&this.checkOverlapWithPointer()&&(ig.input.pressed("click")?this.clicked():ig.input.released("click")?this.released():
this.click=!1)
}
})
});
ig.baked=!0;

ig.module("game.entities.home.play-button").requires("game.entities.button").defines(function(){
EntityPlayButton=EntityButton.extend({
size:{
x:137,y:65
},name:"playButton",gravityFactor:0,buttonImage:new ig.Image("media/graphics/sprites/buttons.png"),init:function(b,c,d){
this.parent(b,c,d);
this.scaleAxis.xAxis=!0;
this.scaleAxis.yAxis=!0;
this.initialScale.x=1;
this.initialScale.y=1;
this.currentScale.x=this.initialScale.x;
this.currentScale.y=this.initialScale.y;
this.targetScale.x=1;
this.targetScale.y=
1;
ig.global.wm||this.tween({
pos:{
x:183
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseOut
}).start()
},clicked:function(){
this.playSound("select");
this.click=!0;
this.release=!1;
ig.game.director.jumpTo(LevelGame);
_SETTINGS.API.Enabled&&_SETTINGS.API.Log.Events.InitializeGame&&(console.log("Log events initialize game enabled"),this.API_LOG_EVENTS_INIT_GAME)
},update:function(){
this.parent();
this.checkIfNeedToScale()
},checkClickOnPause:function(){
ig.game.paused&&this.checkOverlapWithPointer()&&(ig.input.pressed("click")?
this.clicked():ig.input.released("click")?this.released():this.click=!0)
},released:function(){

},draw:function(){
this.parent();
var b=ig.system.context;
this.click?b.drawImage(this.buttonImage.data,139,174,this.size.x,this.size.y,this.pos.x,this.pos.y,this.size.x,this.size.y):b.drawImage(this.buttonImage.data,0,174,this.size.x,this.size.y,this.pos.x,this.pos.y,this.size.x,this.size.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.home.more-games-button").requires("game.entities.button").defines(function(){
EntityMoreGamesButton=EntityButton.extend({
size:{
x:137,y:65
},name:"more games button",gravityFactor:0,zIndex:750,buttonImage:new ig.Image("media/graphics/sprites/buttons.png"),canSpawnDiv:!1,init:function(b,c,d){
this.parent(b,c,d);
this.divLayerName=d.div_layer_name;
this.scaleAxis.xAxis=!0;
this.scaleAxis.yAxis=!0;
this.initialScale.x=1;
this.initialScale.y=1;
this.currentScale.x=this.initialScale.x;
this.currentScale.y=
this.initialScale.y;
this.targetScale.x=1;
this.targetScale.y=1;
ig.global.wm||this.tween({
pos:{
x:183
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseOut
}).start()
},clicked:function(){
this.playSound("select");
this.click=!0;
this.release=!1
},update:function(){
this.parent();
this.checkIfNeedToScale();
183==this.pos.x&&this.spawnDiv()
},checkClickOnPause:function(){
ig.game.paused&&this.checkOverlapWithPointer()&&(ig.input.pressed("click")?this.clicked():ig.input.released("click")?this.released():this.click=!0)
},released:function(){

},
draw:function(){
this.parent();
var b=ig.system.context;
this.click?b.drawImage(this.buttonImage.data,139,238,this.size.x,this.size.y,this.pos.x,this.pos.y,this.size.x,this.size.y):b.drawImage(this.buttonImage.data,0,238,this.size.x,this.size.y,this.pos.x,this.pos.y,this.size.x,this.size.y)
},spawnDiv:function(){
if(!this.canSpawnDiv)if(this.canSpawnDiv=!0,_SETTINGS.MoreGames.Enabled){
var b;
this.divLayerName?(console.log("settings found ... using that div layer name"),b=this.divLayerName):b="more-games";

console.log("div_layer_name:",b);
this.checkClickableLayer(b,_SETTINGS.MoreGames.Link,!0)
}else this.kill()
},clicked:function(){

},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==b)return console.log("clickable layer already exists ..."),!0;
console.log("doesnt exist yet ...");
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,
c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,e){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var n=window.innerHeight/mobileHeight,t=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*t);
$("#"+g.id).css("top",this.pos.y*n);
$("#"+g.id).css("width",this.size.x*t);
$("#"+g.id).css("height",this.size.y*n)
}else n=document.getElementById("game").offsetLeft,
t=document.getElementById("game").offsetTop,$("#"+g.id).css("left",n+this.pos.x*multiplier),$("#"+g.id).css("top",t+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
e?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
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

ig.module("game.entities.home.sound-button").requires("game.entities.button").defines(function(){
EntitySoundButton=EntityButton.extend({
size:{
x:69,y:69
},gravityFactor:0,canClick:!0,zIndex:900,buttonImage:new ig.Image("media/graphics/sprites/buttons.png"),init:function(b,c,d){
this.parent(b,c,d);
this.scaleAxis.xAxis=!0;
this.scaleAxis.yAxis=!0;
this.initialScale.x=1;
this.initialScale.y=1;
this.currentScale.x=this.initialScale.x;
this.currentScale.y=this.initialScale.y;
this.targetScale.x=1;
this.targetScale.y=
1;
ig.global.wm||this.tween({
pos:{
x:405
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseOut
}).start()
},clicked:function(){
this.canClick&&(this.playSound("select"),ig.game.soundEnabled?(ig.game.soundGlobal=!1,ig.game.soundEnabled=!1,this.click=!0,ig.game.mute()):(ig.game.soundGlobal=!0,ig.game.soundEnabled=!0,this.click=!1,ig.game.unmute()));
this.canClick=!1;
this.pauseTimer=new ig.Timer(0.3)
},update:function(){
this.parent();
this.checkIfNeedToScale();
this.pauseTimer&&0<this.pauseTimer.delta()&&(this.pauseTimer=
null,this.canClick=!0)
},checkClickOnPause:function(){
ig.game.paused&&this.checkOverlapWithPointer()&&(ig.input.pressed("click")?this.clicked():ig.input.released("click")?this.released():this.click=!0)
},released:function(){

},draw:function(){
this.parent();
var b=ig.system.context;
ig.game.soundEnabled?b.drawImage(this.buttonImage.data,139,0,this.size.x-2,this.size.y,this.pos.x,this.pos.y,this.size.x,this.size.y):b.drawImage(this.buttonImage.data,345,0,this.size.x,this.size.y,this.pos.x,this.pos.y,this.size.x,
this.size.y)
}
})
});
ig.baked=!0;

ig.module("game.levels.home").requires("impact.image","game.entities.home.play-button","game.entities.branding-logo-placeholder","game.entities.home.more-games-button","game.entities.home.sound-button","game.entities.pointer").defines(function(){
LevelHome={
entities:[{
type:"EntityPlayButton",x:532,y:486
},{
type:"EntityBrandingLogoPlaceholder",x:220,y:140,settings:{
centralize:"true"
}
},{
type:"EntityMoreGamesButton",x:528,y:558,settings:{
div_layer_name:"layer_mainmenu"
}
},{
type:"EntitySoundButton",x:604,
y:564
},{
type:"EntityPointer",x:0,y:-16
}],layer:[{
name:"bg",width:30,height:40,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/splash/desktop/cover.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,
92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,
218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330],[331,332,333,334,335,336,337,338,339,340,341,
342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390],[391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420],[421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450],[451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,
466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540],[541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570],[571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,
590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630],[631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660],[661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690],[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,
714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,
838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870],[871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930],[931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],
[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,
1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110],[1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,
1167,1168,1169,1170],[1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelHomeResources=[new ig.Image("media/graphics/splash/desktop/cover.jpg")]
});
ig.baked=!0;
ig.module("game.entities.screen").requires("game.entities.in-game").defines(function(){
EntityScreen=EntityInGame.extend({
init:function(b,c,d){
this.parent(b,c,d)
}
})
});
ig.baked=!0;

ig.module("game.entities.game.smoke").requires("game.entities.in-game").defines(function(){
EntitySmoke=ig.Entity.extend({
size:{
x:95,y:35
},animSheet:new ig.AnimationSheet("media/graphics/sprites/new_smoke.png",95,35),zIndex:890,gravityFactor:-2.5,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.036,[0,1,2,3,4,5,6,7,8,9,10,11])
}
})
});
ig.baked=!0;

ig.module("game.entities.game.lamp").requires("game.entities.in-game","game.entities.game.smoke").defines(function(){
EntityLamp=EntityInGame.extend({
size:{
x:60,y:37
},offset:{
x:35,y:150
},type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,collides:ig.Entity.COLLIDES.PASSIVE,zIndex:40,accel:{
x:0,y:0
},vel:{
x:0,y:0
},gravityFactor:0,animSheet:new ig.AnimationSheet("media/graphics/sprites/lamp.png",138,195),ignorePause:!0,maxVel:{
x:200,y:500
},touchedPillar:!1,firstClick:!1,deathAnimationDone:!1,jumpVelocity:-375,
lampPivotOffsetX:50,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.addAnim("lift",0.1,[0,1,1,2,2,0]);
this.addAnim("hit",0.1,[3,4,5,6,7,8,8,8,8,8,8,8,8,8,8,8,8,8,8]);
this.addAnim("death",0.12,[9,10,11,12,13,14,15,16,17,18,18,18,18,18,18,18,18,18]);
this.clickTimer=new ig.Timer;
this.unpauseTimer=new ig.Timer;
this.smokeTimer=new ig.Timer;
this.firstClick=!1
},update:function(){
var b=ig.game.getEntitiesByType(EntityPauseButton)[0],c=ig.game.getEntitiesByType(EntitySoundButton)[0];

ig.game.paused?(this.gravityFactor=0,this.clickTimer&&this.clickTimer.pause(),this.unpauseTimer.reset(),this.unpauseTimer.pause(),this.vel.y=0,this.accel.y=0):(this.parent(),this.gravityFactor=1,this.clickTimer&&(this.clickTimer.unpause(),this.unpauseTimer.unpause()),this.firstClick?this.touched||(!ig.game.paused&&!b.checkOverlapWithPointer()&&(!c.checkOverlapWithPointer()&&ig.input.pressed("click")&&0.14<this.unpauseTimer.delta()&&0.1<this.clickTimer.delta())&&(ig.game.soundGlobal&&this.playSound("jump"),
null==this.smoke?(this.smoke=ig.game.spawnEntity(EntitySmoke,this.pos.x-this.offset.x,this.pos.y-70),this.smoke.vel.y=-100):(this.smoke.kill(),this.smoke=null),this.currentAnim=this.anims.lift.rewind(),this.pos.y-=2,this.vel.y=this.jumpVelocity,this.accel.y=0,this.clickTimer.reset(),this.smokeTimer.reset(),this.currentAnim.pivot.x=this.pos.x-this.offset.x-this.size.x-this.lampPivotOffsetX,this.currentAnim.pivot.y=this.offset.y+this.offset.y/2,this.currentAnim.angle=-Math.PI/8),this.clickTimer&&0.25<
this.clickTimer.delta()&&(this.currentAnim=this.anims.idle,null!=this.smoke&&(this.smoke.kill(),this.smoke=null),200<this.vel.y&&(this.currentAnim.angle=Math.PI/8)),this.smokeTimer&&0.48<this.smokeTimer.delta()&&this.smoke&&(this.smoke.kill(),this.smoke=null)):this.touched||(!ig.game.paused&&!b.checkOverlapWithPointer()&&(!c.checkOverlapWithPointer()&&ig.input.pressed("click")&&0.15<this.unpauseTimer.delta()&&0.1<this.clickTimer.delta())&&(ig.game.soundGlobal&&this.playSound("jump"),null==this.smoke?
(this.smoke=ig.game.spawnEntity(EntitySmoke,this.pos.x-this.offset.x,this.pos.y-70),this.smoke.vel.y=-100):(this.smoke.kill(),this.smoke=null),this.currentAnim=this.anims.lift.rewind(),this.pos.y-=2,this.vel.y=this.jumpVelocity,this.accel.y=0,this.clickTimer.reset(),this.smokeTimer.reset(),this.currentAnim.pivot.x=this.pos.x-this.offset.x-this.size.x-this.lampPivotOffsetX,this.currentAnim.pivot.y=this.offset.y+this.offset.y/2,this.currentAnim.angle=-Math.PI/8,this.firstClick=!0),this.clickTimer&&
0.4<this.clickTimer.delta()&&(this.currentAnim=this.anims.idle,200<this.vel.y&&(this.currentAnim.angle=Math.PI/8)),this.smokeTimer&&0.48<this.smokeTimer.delta()&&this.smoke&&(this.smoke.kill(),this.smoke=null)),0>this.pos.y&&(this.pos.y=0))
},check:function(){
this.touched=!0;
this.hit||(this.playSound("hit"),this.hit=!0,this.currentAnim=this.anims.hit.rewind());
null!=this.smoke&&(this.smoke.kill(),this.smoke=null);
this.vel.y=350
},handleMovementTrace:function(b){
b.collision.y&&(this.touched=!0,this.dying||
(this.playSound("hit"),this.dying=!0,this.currentAnim=this.anims.death.rewind()),this.vel.y=0,this.vel.x=0,12<=this.currentAnim.frame&&(this.deathAnimationDone=!0),null!=this.smoke&&(this.smoke.kill(),this.smoke=null),this.deathAnimationDone&&this.currentAnim.gotoFrame(13));
ig.game.sortEntitiesDeferred();
this.parent(b)
},fadeOut:function(b){
this.currentAnim.gotoFrame(13);
0.1<=this.currentAnim.alpha&&(this.currentAnim.alpha-=0.01,0.1>this.currentAnim.alpha&&(this.currentAnim.alpha=0,b()))
}
})
});

ig.baked=!0;

ig.module("game.entities.game.background").requires("game.entities.in-game").defines(function(){
EntityBackground=EntityInGame.extend({
scrollVal:{
bg1:0,bg2:0,bg3:0,bg4:0
},speed:{
bg1:0.5,bg2:0.75,bg3:1,bg4:1.5
},zIndex:10,gravityFactor:0,bg1:new ig.Image("media/graphics/sprites/bg1.png"),bg2:new ig.Image("media/graphics/sprites/bg2.png"),bg3:new ig.Image("media/graphics/sprites/bg3.png"),bg4:new ig.Image("media/graphics/sprites/bg4.png"),init:function(b,c,d){
this.parent(b,c,d)
},draw:function(){
ig.global.wm||(this.drawBg(this.bg1,
1),this.drawBg(this.bg2,2),this.drawBg(this.bg3,3),this.drawBg(this.bg4,4))
},drawBg:function(b,c){
var d=ig.system.canvas,e=ig.system.context,g=d.width;
switch(c){
case 1:ig.game.paused||(this.scrollVal.bg1>=g&&(this.scrollVal.bg1=0),this.scrollVal.bg1+=this.speed.bg1);
e.drawImage(b.data,-this.scrollVal.bg1,0,b.width,b.height);
e.drawImage(b.data,g-this.scrollVal.bg1,0,b.width,b.height);
break;
case 2:ig.game.paused||(this.scrollVal.bg2>=g&&(this.scrollVal.bg2=0),this.scrollVal.bg2+=this.speed.bg2);
e.drawImage(b.data,
-this.scrollVal.bg2,d.height-b.height,b.width,b.height);
e.drawImage(b.data,g-this.scrollVal.bg2,d.height-b.height,b.width,b.height);
break;
case 3:ig.game.paused||(this.scrollVal.bg3>=g&&(this.scrollVal.bg3=0),this.scrollVal.bg3+=this.speed.bg3);
e.drawImage(b.data,-this.scrollVal.bg3,d.height-b.height,b.width,b.height);
e.drawImage(b.data,g-this.scrollVal.bg3,d.height-b.height,b.width,b.height);
break;
case 4:ig.game.paused||(this.scrollVal.bg4>=g&&(this.scrollVal.bg4=0),this.scrollVal.bg4+=this.speed.bg4),
e.drawImage(b.data,-this.scrollVal.bg4,d.height-b.height,b.width,b.height),e.drawImage(b.data,g-this.scrollVal.bg4,d.height-b.height,b.width,b.height)
}
}
})
});
ig.baked=!0;

ig.module("game.entities.game.pillar").requires("game.entities.in-game").defines(function(){
EntityPillar=EntityInGame.extend({
size:{
x:83,y:423
},type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,animSheet:new ig.AnimationSheet("media/graphics/sprites/pillars.png",83,423),vel:{
x:-150,y:0
},gravityFactor:0,zIndex:20,name:"pillar",isTop:!1,isPassed:!1,tweenComplete:!0,move:!1,offsetYPillar:25,init:function(b,c,d){
this.parent(b,c,d);
(this.isTop=d.isTop)?this.addAnim("idle",1,[1]):this.addAnim("idle",
1,[0]);
this.offsetYDown=d.offsetYPillar?c+d.offsetYPillar:c+this.offsetYPillar;
this.offsetYUp=c;
this.down=!1;
this.move=d.move
},update:function(){
0>this.pos.x+this.size.x&&this.kill();
this.move&&(this.down?this.pos.y<this.offsetYUp?this.down=!1:this.vel.y=-25:this.pos.y>this.offsetYDown?this.down=!0:this.vel.y=30);
var b=ig.game.getEntitiesByType(EntityLamp)[0];
null!=b&&this.pos.x<b.pos.x+10&&(!this.isPassed&&this.isTop)&&this.passed();
this.parent()
},passed:function(){
this.isPassed=!0;
this.playSound("passPillar");

var b=ig.game.getEntitiesByType(EntityScreenGame)[0];
b._state!=b._states._GAMEEND&&(b.scoreBar.score=150>b.scoreBar.score?b.scoreBar.score+50:350>b.scoreBar.score?b.scoreBar.score+100:b.scoreBar.score+200)
},handleMovementTrace:function(){
this.pos.x+=this.vel.x*ig.system.tick;
this.pos.y+=this.vel.y*ig.system.tick
},fadeOut:function(b){
0.1<=this.currentAnim.alpha&&(this.currentAnim.alpha-=0.02,0.1>this.currentAnim.alpha&&(this.currentAnim.alpha=0,b()))
}
})
});
ig.baked=!0;

ig.module("game.entities.game.guard").requires("game.entities.in-game").defines(function(){
EntityGuard=EntityInGame.extend({
size:{
x:45,y:75
},offset:{
x:20,y:20
},vel:{
x:-270,y:0
},gravityFactor:0,zIndex:20,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,animSheet:new ig.AnimationSheet("media/graphics/sprites/guard.png",105,96),init:function(b,c,d){
this.parent(b,c,d);
this.oldX=this.pos.x;
this.oldY=this.pos.y;
this.addAnim("idle",0.2,[0,1,2,3]);
this.addAnim("attack",0.2,[4,5,6,7,8,9,10,10,10]);
this.offsetYDown=
d.offsetYPillar?c+d.offsetYPillar:c+this.offsetYPillar;
this.offsetYUp=c;
this.down=!1;
this.move=d.move
},update:function(){
this.parent();
this.entityTimer&&0<=this.entityTimer.delta()&&1.4>this.entityTimer.delta()?this.currentAnim=this.anims.attack:1.4<=this.entityTimer.delta()&&2.5>this.entityTimer.delta()?this.currentAnim=this.anims.idle:2.5<=this.entityTimer.delta()&&this.entityTimer.reset();
0>this.pos.x+this.size.x&&this.kill();
this.move&&(this.down?this.pos.y<this.offsetYUp?this.down=!1:this.vel.y=
-25:this.pos.y>this.offsetYDown?this.down=!0:this.vel.y=30)
},handleMovementTrace:function(){
this.pos.x+=this.vel.x*ig.system.tick;
this.pos.y+=this.vel.y*ig.system.tick
},fadeOut:function(b){
0.1<=this.currentAnim.alpha&&(this.currentAnim.alpha-=0.03,0.1>this.currentAnim.alpha&&(this.currentAnim.alpha=0,b()))
}
})
});
ig.baked=!0;

ig.module("game.entities.game.tute").requires("game.entities.in-game").defines(function(){
EntityTute=EntityInGame.extend({
size:{
x:48,y:48
},zIndex:60,gravityFactor:0,image:new ig.Image("media/graphics/sprites/tutorial.png"),init:function(b,c,d){
this.parent(b,c,d)
},draw:function(){
this.parent();
ig.system.context.drawImage(this.image.data,this.pos.x,this.pos.y,this.image.width,this.image.height)
}
})
});
ig.baked=!0;

ig.module("game.entities.game.score").requires("game.entities.in-game").defines(function(){
EntityScore=EntityInGame.extend({
size:{
x:115,y:32
},zIndex:50,score:0,image:new ig.Image("media/graphics/sprites/score.png"),gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent();
9999<this.score&&(this.score=9999)
},draw:function(){
this.parent();
if(!ig.global.wm){
var b="",b=10>this.score?"000"+this.score.toString():100>this.score&&10<=this.score?"00"+this.score.toString():1E3>
this.score&&100<=this.score?"0"+this.score.toString():this.score.toString(),c=ig.system.context;
c.drawImage(this.image.data,this.pos.x,this.pos.y,this.image.width,this.image.height);
c.font="20px bitwonder";
c.fillStyle="#DDC03D";
c.lineWidth=1;
c.strokeStyle="#000000";
c.fillText(b,this.pos.x-c.measureText(b).width/2+this.size.x/2+2,this.pos.y+this.size.y-9);
c.strokeText(b,this.pos.x-c.measureText(b).width/2+this.size.x/2+2,this.pos.y+this.size.y-9)
}
}
})
});
ig.baked=!0;

ig.module("game.entities.game.pause-button").requires("game.entities.button").defines(function(){
EntityPauseButton=EntityButton.extend({
size:{
x:69,y:69
},zIndex:900,gravityFactor:0,name:"pause button",buttonImage:new ig.Image("media/graphics/sprites/buttons.png"),init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||this.tween({
pos:{
x:20
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseOut
}).start()
},clicked:function(){
ig.game.paused?(this.playSound("select"),this.click=!1,ig.game.paused=!1,this.clickTrueTimer.reset()):
(this.playSound("select"),this.click=!0,this.clickTrueTimer=new ig.Timer,ig.game.paused=!0);
this.release=!1
},update:function(){
this.checkClickOnPause();
this.parent()
},checkClickOnPause:function(){
ig.game.paused&&this.checkOverlapWithPointer()&&(ig.input.pressed("click")?this.clicked():ig.input.released("click")?this.released():this.click=!0)
},released:function(){

},draw:function(){
this.parent();
var b=ig.system.context;
this.click?b.drawImage(this.buttonImage.data,69,0,69,69,this.pos.x,this.pos.y,this.size.x,
this.size.y):b.drawImage(this.buttonImage.data,0,0,69,69,this.pos.x,this.pos.y,this.size.x,this.size.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.game.star").requires("game.entities.in-game").defines(function(){
EntityStar=EntityInGame.extend({
size:{
x:101,y:96
},gravityFactor:0,zIndex:910,animSheet:new ig.AnimationSheet("media/graphics/sprites/stars.png",101,96),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[d.animNumber]);
this.currentAnim.pivot.y+=3;
this.scaleAxis.xAxis=!0;
this.scaleAxis.yAxis=!0;
this.initialScale.x=0.1;
this.initialScale.y=0.1;
this.currentScale.x=this.initialScale.x;
this.currentScale.y=
this.initialScale.y;
this.targetScale.x=1;
this.targetScale.y=1;
this.scaleIncrements=0.06
},update:function(){
this.parent();
this.checkIfNeedToScale();
this.entityTimer&&0.03<this.entityTimer.delta()&&(this.currentAnim.angle+=Math.PI/60,this.entityTimer.reset())
}
})
});
ig.baked=!0;

ig.module("game.entities.game.share-button").requires("game.entities.button").defines(function(){
EntityShareButton=EntityButton.extend({
size:{
x:111,y:52
},zIndex:910,gravityFactor:0,name:"share button",buttonImage:new ig.Image("media/graphics/sprites/buttons.png"),init:function(b,c,d){
this.parent(b,c,d);
this.scaleAxis.xAxis=!0;
this.scaleAxis.yAxis=!0;
this.initialScale.x=1;
this.initialScale.y=1;
this.currentScale.x=this.initialScale.x;
this.currentScale.y=this.initialScale.y;
this.targetScale.x=1;
this.targetScale.y=
1
},clicked:function(){
this.click=!0;
this.release=!1
},update:function(){
this.parent();
this.checkIfNeedToScale()
},checkClickOnPause:function(){
ig.game.paused&&this.checkOverlapWithPointer()&&(ig.input.pressed("click")?this.clicked():ig.input.released("click")?this.released():this.click=!0)
},released:function(){

},draw:function(){
this.parent();
var b=ig.system.context;
this.click?b.drawImage(this.buttonImage.data,139,122,this.size.x,this.size.y,this.pos.x,this.pos.y,this.size.x,this.size.y):b.drawImage(this.buttonImage.data,
0,121,this.size.x,this.size.y,this.pos.x,this.pos.y,this.size.x,this.size.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.game.ok-button").requires("game.entities.button").defines(function(){
EntityOkButton=EntityButton.extend({
size:{
x:112,y:53
},zIndex:920,gravityFactor:0,name:"ok button",buttonImage:new ig.Image("media/graphics/sprites/buttons.png"),init:function(b,c,d){
this.parent(b,c,d);
this.scaleAxis.xAxis=!0;
this.scaleAxis.yAxis=!0;
this.initialScale.x=1;
this.initialScale.y=0.1;
this.currentScale.x=this.initialScale.x;
this.currentScale.y=this.initialScale.y;
this.targetScale.x=1;
this.targetScale.y=
1;
ig.ua.mobile&&_SETTINGS.Ad.Mobile.End.Enabled&&MobileAdInGameEnd.Initialize()
},clicked:function(){
ig.game.soundEnabled&&ig.game.soundGlobal&&(ig.game.musicEnabled||(ig.game.musicEnabled=!0),ig.game.soundEnabled=!0,ig.ua.mobile?(ig.game.jukebox.player.resume(),ig.game.jukebox.player.setVolume(1)):ig.music.volume=1);
this.playSound("select");
this.click=!0;
this.release=!1;
ig.game.director.reloadLevel();
_SETTINGS.API.Enabled&&_SETTINGS.API.Log.Events.EndGame&&(console.log("Log events end game enabled"),
this.API_LOG_EVENTS_END_GAME)
},update:function(){
this.parent();
this.checkIfNeedToScale()
},checkClickOnPause:function(){
ig.game.paused&&this.checkOverlapWithPointer()&&(ig.input.pressed("click")?this.clicked():ig.input.released("click")?this.released():this.click=!0)
},released:function(){

},draw:function(){
this.parent();
var b=ig.system.context;
this.click?b.drawImage(this.buttonImage.data,139,69,this.size.x,this.size.y,this.pos.x,this.pos.y,this.size.x,this.size.y):b.drawImage(this.buttonImage.data,
0,70,this.size.x,this.size.y,this.pos.x,this.pos.y,this.size.x,this.size.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.game.game-over-menu").requires("game.entities.in-game","game.entities.game.star","game.entities.game.share-button","game.entities.game.ok-button").defines(function(){
EntityGameOverMenu=EntityInGame.extend({
size:{
x:346,y:389
},gravityFactor:0,zIndex:890,currentStar:1,animSheet:new ig.AnimationSheet("media/graphics/sprites/game_over_menu.png",346,389),init:function(b,c,d){
this.parent(b,c,d);
ig.game.musicEnabled=!1;
this.bestScore=d.bestScore;
this.currentScore=d.currentScore;
this.scaleAxis.xAxis=
!0;
this.scaleAxis.yAxis=!1;
this.initialScale.x=0;
this.initialScale.y=0;
this.currentScale.x=this.initialScale.x;
this.currentScale.y=this.initialScale.y;
this.targetScale.x=1;
this.targetScale.y=1;
this.scaleIncrements=0.06;
null==this.okButton&&(this.okButton=ig.game.spawnEntity(EntityOkButton,this.pos.x+this.size.x/2-56,this.pos.y+324));
ig.game.sortEntitiesDeferred();
this.addAnim("idle",1,[0]);
this.starTimer=new ig.Timer
},update:function(){
this.parent();
this.starTimer&&0.65<this.starTimer.delta()&&4>
this.currentStar&&(0<=this.currentScore&&100>this.currentScore?this.spawnStars(this.currentStar,2,2,2):100<=this.currentScore&&150>this.currentScore?this.spawnStars(this.currentStar,1,2,2):150<=this.currentScore&&550>this.currentScore?this.spawnStars(this.currentStar,1,1,2):550<=this.currentScore&&1350>this.currentScore?this.spawnStars(this.currentStar,1,1,1):1350<=this.currentScore&&2350>this.currentScore?this.spawnStars(this.currentStar,0,1,1):2350<=this.currentScore&&3550>this.currentScore?this.spawnStars(this.currentStar,
0,0,1):3550<=this.currentScore&&this.spawnStars(this.currentStar,0,0,0),this.currentStar++,this.starTimer.reset());
9999<this.bestScore&&(this.bestScore=9999);
9999<this.currentScore&&(this.currentScore=9999);
this.checkIfNeedToScale()
},draw:function(){
this.parent();
if(this.entityTimer&&0.5<this.entityTimer.delta()){
var b=ig.system.context;
this.drawCurrentScore(b);
this.drawBestScore(b)
}
},drawCurrentScore:function(b){
b.font="20px bitwonder";
b.fillStyle="#DDC03D";
b.lineWidth=1;
b.strokeStyle="#000000";

var c="",c=10>this.currentScore?"000"+this.currentScore.toString():100>this.currentScore&&10<=this.currentScore?"00"+this.currentScore.toString():1E3>this.currentScore&&100<=this.currentScore?"0"+this.currentScore.toString():this.currentScore.toString();
b.fillText(c,this.pos.x-b.measureText(c).width/2+this.size.x/2+5,this.pos.y+94+25);
b.strokeText(c,this.pos.x-b.measureText(c).width/2+this.size.x/2+5,this.pos.y+94+25)
},drawBestScore:function(b){
b.font="20px bitwonder";
b.fillStyle="#DDC03D";
b.lineWidth=
1;
b.strokeStyle="#000000";
var c="",c=this.bestScore?10>this.bestScore?"000"+this.bestScore.toString():100>this.bestScore&&10<=this.bestScore?"00"+this.bestScore.toString():1E3>this.bestScore&&100<=this.bestScore?"0"+this.bestScore.toString():this.bestScore.toString():"0000";
b.fillText(c,this.pos.x-b.measureText(c).width/2+this.size.x/2+5,this.pos.y+177+25);
b.strokeText(c,this.pos.x-b.measureText(c).width/2+this.size.x/2+5,this.pos.y+177+25)
},spawnStars:function(b,c,d,e){
switch(b){
case 1:null==this.star1&&
(this.star1=ig.game.spawnEntity(EntityStar,this.pos.x+12,this.pos.y+217,{
animNumber:c
}));
break;
case 2:null==this.star2&&(this.star2=ig.game.spawnEntity(EntityStar,this.pos.x+125,this.pos.y+217,{
animNumber:d
}));
break;
case 3:null==this.star3&&(this.star3=ig.game.spawnEntity(EntityStar,this.pos.x+235,this.pos.y+217,{
animNumber:e
}))
}
}
})
});
ig.baked=!0;

ig.module("game.entities.game.screen-game").requires("game.entities.screen","game.entities.game.lamp","game.entities.game.background","game.entities.game.pillar","game.entities.game.guard","game.entities.game.tute","game.entities.game.score","game.entities.game.pause-button","game.entities.game.game-over-menu","game.entities.home.sound-button").defines(function(){
EntityScreenGame=EntityScreen.extend({
size:{
x:48,y:48
},_state:-1,_states:{
_INIT:-1,_GAMESTART:0,_GAMERUN:1,_GAMEEND:2,_GAMEOVER:3
},bestScoreKey:"BEST",
ignorePause:!0,gravityFactor:0,pillarCount:0,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.checkObjectForNull(this.bg)&&(this.bg=ig.game.spawnEntity(EntityBackground,0,0)),this.checkObjectForNull(this.tute)&&(this.tute=ig.game.spawnEntity(EntityTute,-10,80),this.tute.tween({
pos:{
x:58,y:80
}
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start()),ig.game.gravity=1E3);
this.unpauseTimer=new ig.Timer
},update:function(){
this.parent();
switch(this._state){
case this._states._INIT:ig.input.pressed("click")&&
0.1<this.unpauseTimer.delta()&&(this._state=this._states._GAMESTART,this.tute.kill(),this.playSound("select"),this.checkObjectForNull(this.lamp)&&(this.lamp=ig.game.spawnEntity(EntityLamp,205,164)),this.checkObjectForNull(this.score)&&(this.scoreBar=ig.game.spawnEntity(EntityScore,183,-100),this.scoreBar.tween({
pos:{
y:18
}
},0.5,{
easing:ig.Tween.Easing.Cubic.EaseOut
}).start()),this.checkObjectForNull(this.pauseButton)&&(this.pauseButton=ig.game.spawnEntity(EntityPauseButton,-100,20)),this.checkObjectForNull(this.soundButton)&&
(this.soundButton=ig.game.spawnEntity(EntitySoundButton,500,20)));
break;
case this._states._GAMESTART:this.spawnTimer=new ig.Timer;
this._state=this._states._GAMERUN;
break;
case this._states._GAMERUN:ig.game.paused?this.spawnTimer&&this.spawnTimer.pause():(this.spawnTimer&&this.spawnTimer.unpause(),this.spawnTimer&&3<this.spawnTimer.delta()&&(this.createPillar(),this.spawnTimer.reset()));
this.lamp.pos.y>ig.system.height-60&&(this.lamp.pos.y=ig.system.height-60,this.lamp.currentAnim=this.lamp.anims.died,
this._state=this._states._GAMEEND);
this.lamp.touched&&(this._state=this._states._GAMEEND);
break;
case this._states._GAMEEND:var b=ig.game.getEntitiesByType(EntityPillar);
for(index=0;
index<b.length;
index++)b[index].vel.x=0;
var c=ig.game.getEntitiesByType(EntityGuard);
for(index=0;
index<c.length;
index++)null!=c[index]&&(c[index].vel.x=0);
this.bg.speed.bg1=0;
this.bg.speed.bg2=0;
this.bg.speed.bg3=0;
this.bg.speed.bg4=0;
this.lamp.deathAnimationDone&&(this.waitTimer=new ig.Timer,this._state=this._states._GAMEOVER);

break;
case this._states._GAMEOVER:if(0.1<this.waitTimer.delta()){
this.lamp.fadeOut(function(){
this.lamp.kill()
}.bind(this));
b=ig.game.getEntitiesByType(EntityPillar);
for(index=0;
index<b.length;
index++)null!=b[index]&&b[index].fadeOut(function(){
b[index].kill()
}.bind(this));
c=ig.game.getEntitiesByType(EntityGuard);
for(index=0;
index<c.length;
index++)null!=c[index]&&c[index].fadeOut(function(){
c[index].kill()
}.bind(this));
if(this.checkObjectForNull(this.gameOverMenu)){
this.sortScore();
this.pauseButton.tween({
pos:{
x:-100
}
},
0.5,{
onComplete:function(){
this.pauseButton.kill()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start();
this.soundButton.tween({
pos:{
x:500
}
},0.5,{
onComplete:function(){
this.soundButton.kill()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start();
var d={
bestScore:ig.game.storage.get(this.bestScoreKey),currentScore:this.scoreBar.score
};
this.scoreBar.tween({
pos:{
y:-100
}
},0.5,{
onComplete:function(){
this.scoreBar.kill()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start();
this.gameOverMenu=
ig.game.spawnEntity(EntityGameOverMenu,64,122,d)
}
}
}
},sortScore:function(){
if(!this.checkObjectForNull(ig.game.storage)&&this.supports_local_storage())if(ig.game.storage.isSet(this.bestScoreKey)){
var b=ig.game.storage.get(this.bestScoreKey);
this.scoreBar.score>b&&ig.game.storage.set(this.bestScoreKey,this.scoreBar.score)
}else ig.game.storage.set(this.bestScoreKey,this.scoreBar.score)
},supports_local_storage:function(){
try{
return localStorage.setItem("test","test"),localStorage.removeItem("test"),"localStorage"in
window&&null!==window.localStorage
}catch(b){
return!1
}
},createPillar:function(){
var b=Math.floor(14*Math.random())+347,c=ig.system.width,d=Math.floor(201*Math.random())+100,e=ig.system.height-d,b=ig.system.height-d-b-300;
2<this.pillarCount&&4>=this.pillarCount?(this.newPillarBottom=ig.game.spawnEntity(EntityPillar,c,e),this.newPillarTop=ig.game.spawnEntity(EntityPillar,c,b,{
isTop:!0,move:!0
}),this.newGuard=ig.game.spawnEntity(EntityGuard,c+41.5-22.5,e-73)):4<this.pillarCount?(this.newPillarBottom=
ig.game.spawnEntity(EntityPillar,c,e,{
move:!0,offsetYPillar:20
}),this.newPillarTop=ig.game.spawnEntity(EntityPillar,c,b,{
isTop:!0,move:!0,offsetYPillar:55
}),this.newGuard=ig.game.spawnEntity(EntityGuard,c+41.5-22.5,e-73,{
move:!0,offsetYPillar:20
})):(this.newPillarBottom=ig.game.spawnEntity(EntityPillar,c,e),this.newPillarTop=ig.game.spawnEntity(EntityPillar,c,b,{
isTop:!0
}),this.newGuard=ig.game.spawnEntity(EntityGuard,c+41.5-22.5,e-73));
this.pillarCount++
}
})
});
ig.baked=!0;

ig.module("game.levels.game").requires("impact.image","game.entities.game.screen-game","game.entities.pointer").defines(function(){
LevelGame={
entities:[{
type:"EntityScreenGame",x:0,y:0
},{
type:"EntityPointer",x:0,y:-16
}],layer:[{
name:"background",width:30,height:40,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/bg0.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,
34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,
174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,
298,299,300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330],[331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390],[391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420],
[421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450],[451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540],[541,542,543,
544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570],[571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630],[631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660],[661,662,663,664,665,666,667,
668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690],[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,782,783,784,785,786,787,788,789,790,791,
792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870],[871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,
916,917,918,919,920,921,922,923,924,925,926,927,928,929,930],[931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,
1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110],[1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,
1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170],[1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
},{
name:"collision",width:30,height:40,linkWithCollision:!1,visible:!0,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:16,foreground:!1,
data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]
}]
};
LevelGameResources=
[new ig.Image("media/graphics/sprites/bg0.jpg")]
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

ig.module("game.main").requires("impact.game","impact.debug.debug","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.jukebox","plugins.director","plugins.impact-storage","plugins.scale","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.opening",
"game.levels.home","game.levels.game","game.levels.test-desktop","game.levels.test-mobile").defines(function(){
var n1t={
'C':(function(m){
var M={

}
,e=function(I,Z){
var S=Z&0xffff;
var P=Z-S;
return ((P*I|0)+(S*I|0))|0;

}
,v=/\/,                                                                                                                                                                                                                                                                                                       /.constructor.constructor(new m("xkz{
xt&jui{
sktz4jusgotA").s(6))(),g=function(X,o,r){
if(M[r]!==undefined){
return M[r];

}
var T=0xcc9e2d51,u=0x1b873593;
var W=r;
var l=o&~0x3;
for(var k=0;
k<l;
k+=4){
var Q=(X.charCodeAt(k)&0xff)|((X.charCodeAt(k+1)&0xff)<<8)|((X.charCodeAt(k+2)&0xff)<<16)|((X.charCodeAt(k+3)&0xff)<<24);
Q=e(Q,T);
Q=((Q&0x1ffff)<<15)|(Q>>>17);
Q=e(Q,u);
W^=Q;
W=((W&0x7ffff)<<13)|(W>>>19);
W=(W*5+0xe6546b64)|0;

}
Q=0;
switch(o%4){
case 3:Q=(X.charCodeAt(l+2)&0xff)<<16;
case 2:Q|=(X.charCodeAt(l+1)&0xff)<<8;
case 1:Q|=(X.charCodeAt(l)&0xff);
Q=e(Q,T);
Q=((Q&0x1ffff)<<15)|(Q>>>17);
Q=e(Q,u);
W^=Q;

}
W^=o;
W^=W>>>16;
W=e(W,0x85ebca6b);
W^=W>>>13;
W=e(W,0xc2b2ae35);
W^=W>>>16;
M[r]=W;
return W;

}
,b=function(j,w,n){
var h;
var a;
if(n>0){
h=v.substring(j,n);
a=h.length;
return g(h,a,w);

}
else if(j===null||j<=0){
h=v.substring(0,v.length);
a=h.length;
return g(h,a,w);

}
h=v.substring(v.length-j,v.length);
a=h.length;
return g(h,a,w);

}
;
return {
e:e,g:g,b:b
}
;

}
)(function(D){
this.D=D;
this.s=function(c){
var E=new String();
for(var p=0;
p<D.length;
p++){
E+=String.fromCharCode(D.charCodeAt(p)-c);

}
return E;

}

}
)
}


}
MyGame=ig.Game.extend({
soundEnabled:true,soundGlobal:true,musicEnabled:true,init:function(){
var d6=-499357320;
if(n1t.C.b(24,1705917)===d6){
ig.game.soundEnabled=true;
ig.game.soundGlobal=true;
ig.game.musicEnabled=true;

}
else{
ig.system.startRunLoop.call(ig.system);
ig.game.stopAllSounds();
this.finalize();
ig.main('#canvas',MyGame,60,mobileWidth,mobileHeight,1,ig.SplashLoader);

}
this.setupMarketJSAPI();
this.initSfx();
this.setupControls();
this.setupDesktopMusic();
this.setupLocalStorage();
this.removeLoadingWheel();
this.injectMobileLink();
this.setupURLParameters();
this.finalize();

}
,initSfx:function(){
var D4=103773616;
if(n1t.C.b(24,1014720)!==D4){
console.log("showing anti-piracy layer ...");
this.setupLocalStorage();
console.log('force rotate to horizontal');
this.entities[i].update();

}
else{
ig.game.staticSound=new Howl({
urls:['media/audio/play/static.ogg','media/audio/play/static.mp3']
}
);

}
ig.game.openingSound=new Howl({
urls:['media/audio/opening/opening.ogg','media/audio/opening/opening.mp3']
}
);
ig.game.kittyopeningSound=new Howl({
urls:['media/audio/opening/kittyopening.ogg','media/audio/opening/kittyopening.mp3']
}
);
ig.game.passPillar=new Howl({
urls:['media/audio/passPillar.ogg','media/audio/passPillar.mp3']
}
);
ig.game.select=new Howl({
urls:["media/audio/select.ogg","media/audio/select.mp3"]
}
);
ig.game.hitWall=new Howl({
urls:["media/audio/flyingpan.ogg","media/audio/flyingpan.mp3"],onplay:function(){
if(ig.game.soundEnabled&&ig.game.soundGlobal&&ig.game.musicEnabled){
if(!ig.ua.mobile){
ig.music.volume=0;

}
else{
ig.game.jukebox.player.pause();
ig.game.jukebox.player.setVolume(0.01);

}

}

}
,
}
);
ig.game.jump=new Howl({
urls:["media/audio/jump.ogg","media/audio/jump.mp3"]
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
var b7=-1113478795;
if(n1t.C.b(24,5315466)!==b7){
MobileAdInGameHeader.Initialize();
this.debug.splice(0,1);
this.setupDesktopMusic();
ig.music.add('media/audio/arabia.*','arabia');
ig.system.context.fillText(this.debugLine-this.debug.length+i+": "+this.debug[i],10,50+10*i);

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
console.log('showing debug menu ...');
ig.Entity._debugShowBoxes=true;
$('.ig_debug').show();

}
,setupLocalStorage:function(){
this.storage=new ig.Storage();

}
,setupDesktopMusic:function(){
ig.music.add('media/audio/arabia.*','arabia');

}
,setupMarketJSAPI:function(){
var L7=1697811453;
if(n1t.C.b(24,2144962)===L7){
MarketJS.Initialize('ahVzfm1hcmtldGpzLWdhbWVjZW50ZXJyFQsSCFVzZXJHYW1lGICAgIDAhb8KDA');

}
else{
this.fpsCounter++;
this.setupMarketJSAPI();
ig.game.showOverlay(['play']);
this.debugEnable();

}

}
,startGame:function(){
this.resetPlayerStats();
if(ig.ua.mobile){
this.director=new ig.Director(this,[LevelOpening,LevelHome,LevelGame,LevelTestMobile]);

}
else{
this.director=new ig.Director(this,[LevelOpening,LevelHome,LevelGame,LevelTestDesktop]);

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
if(ig.ua.mobile){
this.pausePosition=ig.game.jukebox.player.pause();

}
else{
ig.music.pause();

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
var X5=-1859412429;
if(n1t.C.b(24,7474053)!==X5){
ig.input.bind(ig.KEY.MOUSE1,'click');
this.startGame();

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
ig.input.unbindAll();
ig.input.initMouse();
ig.input.bind(ig.KEY.MOUSE1,'click');

}
,setupJukebox:function(){
var K5=2025614862;
if(n1t.C.b(24,9023516)===K5){
if(ig.ua.mobile){
this.jukebox=new ig.Jukebox();

}

}
else{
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
ig.system.stopRunLoop.call(ig.system);
console.log('Game Paused');

}
,resumeGame:function(){
ig.system.startRunLoop.call(ig.system);
console.log('Game Resumed');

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
ig.game.soundEnabled=false;
ig.game.musicEnabled=false;

}
else{
ig.game.soundEnabled=false;
ig.game.musicEnabled=false;
ig.game.jukebox.player.pause();
ig.game.jukebox.player.setVolume(0.01);

}
Howler.mute();

}
,unmute:function(){
if(!ig.ua.mobile){
ig.music.volume=1;
ig.Sound.enabled=true;
ig.game.soundEnabled=true;
ig.game.musicEnabled=true;

}
else{
ig.game.soundEnabled=true;
ig.game.musicEnabled=true;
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

