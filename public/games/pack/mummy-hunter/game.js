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
function d(q,b,y){
if(y===c&&1===q.nodeType)if(y="data-"+b.replace(sc,"-$1").toLowerCase(),y=q.getAttribute(y),"string"==typeof y){
try{
y="true"===y?!0:"false"===y?!1:"null"===y?null:+y+""===y?+y:tc.test(y)?e.parseJSON(y):y
}catch(d){

}e.data(q,b,y)
}else y=c;
return y
}function f(q){
for(var b in q)if(!("data"===b&&e.isEmptyObject(q[b]))&&"toJSON"!==b)return!1;
return!0
}function g(){
return!1
}function l(){
return!0
}function p(q){
return!q||!q.parentNode||11===q.parentNode.nodeType
}function v(q,
b){
do q=q[b];
while(q&&1!==q.nodeType);
return q
}function t(q,b,c){
b=b||0;
if(e.isFunction(b))return e.grep(q,function(q,e){
return!!b.call(q,e,q)===c
});
if(b.nodeType)return e.grep(q,function(q){
return q===b===c
});
if("string"==typeof b){
var d=e.grep(q,function(q){
return 1===q.nodeType
});
if(uc.test(b))return e.filter(b,d,!c);
b=e.filter(b,d)
}return e.grep(q,function(q){
return 0<=e.inArray(q,b)===c
})
}function u(q){
var b=wb.split("|");
q=q.createDocumentFragment();
if(q.createElement)for(;
b.length;
)q.createElement(b.pop());

return q
}function r(q,b){
if(1===b.nodeType&&e.hasData(q)){
var c,d,A;
d=e._data(q);
var j=e._data(b,d),x=d.events;
if(x)for(c in delete j.handle,j.events={

},x){
d=0;
for(A=x[c].length;
d<A;
d++)e.event.add(b,c,x[c][d])
}j.data&&(j.data=e.extend({

},j.data))
}
}function j(q,b){
var c;
1===b.nodeType&&(b.clearAttributes&&b.clearAttributes(),b.mergeAttributes&&b.mergeAttributes(q),c=b.nodeName.toLowerCase(),"object"===c?(b.parentNode&&(b.outerHTML=q.outerHTML),e.support.html5Clone&&q.innerHTML&&!e.trim(b.innerHTML)&&
(b.innerHTML=q.innerHTML)):"input"===c&&xb.test(q.type)?(b.defaultChecked=b.checked=q.checked,b.value!==q.value&&(b.value=q.value)):"option"===c?b.selected=q.defaultSelected:"input"===c||"textarea"===c?b.defaultValue=q.defaultValue:"script"===c&&b.text!==q.text&&(b.text=q.text),b.removeAttribute(e.expando))
}function n(q){
return"undefined"!=typeof q.getElementsByTagName?q.getElementsByTagName("*"):"undefined"!=typeof q.querySelectorAll?q.querySelectorAll("*"):[]
}function s(q){
xb.test(q.type)&&(q.defaultChecked=
q.checked)
}function z(q,b){
if(b in q)return b;
for(var c=b.charAt(0).toUpperCase()+b.slice(1),e=b,d=yb.length;
d--;
)if(b=yb[d]+c,b in q)return b;
return e
}function J(b,m){
return b=m||b,"none"===e.css(b,"display")||!e.contains(b.ownerDocument,b)
}function D(b,m){
for(var c,d,A=[],j=0,x=b.length;
j<x;
j++)c=b[j],c.style&&(A[j]=e._data(c,"olddisplay"),m?(!A[j]&&"none"===c.style.display&&(c.style.display=""),""===c.style.display&&J(c)&&(A[j]=e._data(c,"olddisplay",P(c.nodeName)))):(d=Q(c,"display"),!A[j]&&"none"!==
d&&e._data(c,"olddisplay",d)));
for(j=0;
j<x;
j++)if(c=b[j],c.style&&(!m||"none"===c.style.display||""===c.style.display))c.style.display=m?A[j]||"":"none";
return b
}function C(b,m,c){
return(b=vc.exec(m))?Math.max(0,b[1]-(c||0))+(b[2]||"px"):m
}function Xa(b,m,c,d){
m=c===(d?"border":"content")?4:"width"===m?1:0;
for(var A=0;
4>m;
m+=2)"margin"===c&&(A+=e.css(b,c+ea[m],!0)),d?("content"===c&&(A-=parseFloat(Q(b,"padding"+ea[m]))||0),"margin"!==c&&(A-=parseFloat(Q(b,"border"+ea[m]+"Width"))||0)):(A+=parseFloat(Q(b,
"padding"+ea[m]))||0,"padding"!==c&&(A+=parseFloat(Q(b,"border"+ea[m]+"Width"))||0));
return A
}function G(b,m,c){
var d="width"===m?b.offsetWidth:b.offsetHeight,A=!0,j=e.support.boxSizing&&"border-box"===e.css(b,"boxSizing");
if(0>=d||null==d){
d=Q(b,m);
if(0>d||null==d)d=b.style[m];
if(ya.test(d))return d;
A=j&&(e.support.boxSizingReliable||d===b.style[m]);
d=parseFloat(d)||0
}return d+Xa(b,m,c||(j?"border":"content"),A)+"px"
}function P(b){
if(Ya[b])return Ya[b];
var m=e("<"+b+">").appendTo(B.body),c=m.css("display");

m.remove();
if("none"===c||""===c){
la=B.body.appendChild(la||e.extend(B.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!ma||!la.createElement)ma=(la.contentWindow||la.contentDocument).document,ma.write("<!doctype html><html><body>"),ma.close();
m=ma.body.appendChild(ma.createElement(b));
c=Q(m,"display");
B.body.removeChild(la)
}return Ya[b]=c,c
}function M(b,m,c,d){
var A;
if(e.isArray(m))e.each(m,function(m,e){
c||wc.test(b)?d(b,e):M(b+"["+("object"==typeof e?m:"")+"]",e,c,d)
});
else if(!c&&
"object"===e.type(m))for(A in m)M(b+"["+A+"]",m[A],c,d);
else d(b,m)
}function za(b){
return function(m,c){
"string"!=typeof m&&(c=m,m="*");
var d,A,j=m.toLowerCase().split(fa),x=0,f=j.length;
if(e.isFunction(c))for(;
x<f;
x++)d=j[x],(A=/^\+/.test(d))&&(d=d.substr(1)||"*"),d=b[d]=b[d]||[],d[A?"unshift":"push"](c)
}
}function na(b,m,y,d,e,j){
e=e||m.dataTypes[0];
j=j||{

};
j[e]=!0;
var x;
e=b[e];
for(var f=0,g=e?e.length:0,l=b===Za;
f<g&&(l||!x);
f++)x=e[f](m,y,d),"string"==typeof x&&(!l||j[x]?x=c:(m.dataTypes.unshift(x),
x=na(b,m,y,d,x,j)));
return(l||!x)&&!j["*"]&&(x=na(b,m,y,d,"*",j)),x
}function sa(b,m){
var y,d,A=e.ajaxSettings.flatOptions||{

};
for(y in m)m[y]!==c&&((A[y]?b:d||(d={

}))[y]=m[y]);
d&&e.extend(!0,b,d)
}function zb(){
try{
return new b.XMLHttpRequest
}catch(q){

}
}function Ab(){
return setTimeout(function(){
Aa=c
},0),Aa=e.now()
}function Bb(b,m,c){
var d,A=0,j=Ba.length,x=e.Deferred().always(function(){
delete f.elem
}),f=function(){
for(var m=Aa||Ab(),m=Math.max(0,g.startTime+g.duration-m),c=1-(m/g.duration||0),y=
0,d=g.tweens.length;
y<d;
y++)g.tweens[y].run(c);
return x.notifyWith(b,[g,c,m]),1>c&&d?m:(x.resolveWith(b,[g]),!1)
},g=x.promise({
elem:b,props:e.extend({

},m),opts:e.extend(!0,{
specialEasing:{

}
},c),originalProperties:m,originalOptions:c,startTime:Aa||Ab(),duration:c.duration,tweens:[],createTween:function(m,c){
var y=e.Tween(b,g.opts,m,c,g.opts.specialEasing[m]||g.opts.easing);
return g.tweens.push(y),y
},stop:function(m){
for(var c=0,y=m?g.tweens.length:0;
c<y;
c++)g.tweens[c].run(1);
return m?x.resolveWith(b,
[g,m]):x.rejectWith(b,[g,m]),this
}
});
m=g.props;
c=g.opts.specialEasing;
var l,n,s,t;
for(d in m)if(l=e.camelCase(d),n=c[l],s=m[d],e.isArray(s)&&(n=s[1],s=m[d]=s[0]),d!==l&&(m[l]=s,delete m[d]),(t=e.cssHooks[l])&&"expand"in t)for(d in s=t.expand(s),delete m[l],s)d in m||(m[d]=s[d],c[d]=n);
else c[l]=n;
for(;
A<j;
A++)if(d=Ba[A].call(g,b,m,g.opts))return d;
var p=g;
e.each(m,function(b,q){
for(var m=(ta[b]||[]).concat(ta["*"]),c=0,y=m.length;
c<y&&!m[c].call(p,b,q);
c++);

});
return e.isFunction(g.opts.start)&&g.opts.start.call(b,
g),e.fx.timer(e.extend(f,{
anim:g,queue:g.opts.queue,elem:b
})),g.progress(g.opts.progress).done(g.opts.done,g.opts.complete).fail(g.opts.fail).always(g.opts.always)
}function S(b,m,c,d,e){
return new S.prototype.init(b,m,c,d,e)
}function Ca(b,m){
var c,d={
height:b
},e=0;
for(m=m?1:0;
4>e;
e+=2-m)c=ea[e],d["margin"+c]=d["padding"+c]=b;
return m&&(d.opacity=d.width=b),d
}function Cb(b){
return e.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var Db,Da,B=b.document,yc=b.location,zc=b.navigator,Ac=
b.jQuery,Bc=b.$,Eb=Array.prototype.push,aa=Array.prototype.slice,Fb=Array.prototype.indexOf,Cc=Object.prototype.toString,$a=Object.prototype.hasOwnProperty,ab=String.prototype.trim,e=function(b,m){
return new e.fn.init(b,m,Db)
},Ea=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Dc=/\S/,fa=/\s+/,Ec=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Fc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Gb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Gc=/^[\],:{

}\s]*$/,Hc=/(?:^|:|,)(?:\s*\[)+/g,Ic=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,Jc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,
Kc=/^-ms-/,Lc=/-([\da-z])/gi,Mc=function(b,m){
return(m+"").toUpperCase()
},Fa=function(){
B.addEventListener?(B.removeEventListener("DOMContentLoaded",Fa,!1),e.ready()):"complete"===B.readyState&&(B.detachEvent("onreadystatechange",Fa),e.ready())
},Hb={

};
e.fn=e.prototype={
constructor:e,init:function(b,m,y){
var d,A;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&">"===b.charAt(b.length-1)&&3<=b.length?d=[null,b,null]:d=Fc.exec(b);

if(d&&(d[1]||!m)){
if(d[1])return m=m instanceof e?m[0]:m,A=m&&m.nodeType?m.ownerDocument||m:B,b=e.parseHTML(d[1],A,!0),Gb.test(d[1])&&e.isPlainObject(m)&&this.attr.call(b,m,!0),e.merge(this,b);
if((m=B.getElementById(d[2]))&&m.parentNode){
if(m.id!==d[2])return y.find(b);
this.length=1;
this[0]=m
}return this.context=B,this.selector=b,this
}return!m||m.jquery?(m||y).find(b):this.constructor(m).find(b)
}return e.isFunction(b)?y.ready(b):(b.selector!==c&&(this.selector=b.selector,this.context=b.context),e.makeArray(b,
this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return aa.call(this)
},get:function(b){
return null==b?this.toArray():0>b?this[this.length+b]:this[b]
},pushStack:function(b,m,c){
b=e.merge(this.constructor(),b);
return b.prevObject=this,b.context=this.context,"find"===m?b.selector=this.selector+(this.selector?" ":"")+c:m&&(b.selector=this.selector+"."+m+"("+c+")"),b
},each:function(b,m){
return e.each(this,b,m)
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
return this.pushStack(e.map(this,function(m,c){
return b.call(m,c,m)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Eb,sort:[].sort,splice:[].splice
};
e.fn.init.prototype=e.fn;
e.extend=e.fn.extend=function(){
var b,
m,d,E,A,j,x=arguments[0]||{

},f=1,g=arguments.length,l=!1;
"boolean"==typeof x&&(l=x,x=arguments[1]||{

},f=2);
"object"!=typeof x&&!e.isFunction(x)&&(x={

});
for(g===f&&(x=this,--f);
f<g;
f++)if(null!=(b=arguments[f]))for(m in b)d=x[m],E=b[m],x!==E&&(l&&E&&(e.isPlainObject(E)||(A=e.isArray(E)))?(A?(A=!1,j=d&&e.isArray(d)?d:[]):j=d&&e.isPlainObject(d)?d:{

},x[m]=e.extend(l,j,E)):E!==c&&(x[m]=E));
return x
};
e.extend({
noConflict:function(q){
return b.$===e&&(b.$=Bc),q&&b.jQuery===e&&(b.jQuery=Ac),e
},isReady:!1,
readyWait:1,holdReady:function(b){
b?e.readyWait++:e.ready(!0)
},ready:function(b){
if(!(!0===b?--e.readyWait:e.isReady)){
if(!B.body)return setTimeout(e.ready,1);
e.isReady=!0;
!0!==b&&0<--e.readyWait||(Da.resolveWith(B,[e]),e.fn.trigger&&e(B).trigger("ready").off("ready"))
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
}catch(m){
return!1
}for(var d in b);
return d===c||$a.call(b,d)
},isEmptyObject:function(b){
for(var m in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,m,c){
var d;
return!b||"string"!=typeof b?null:("boolean"==
typeof m&&(c=m,m=0),m=m||B,(d=Gb.exec(b))?[m.createElement(d[1])]:(d=e.buildFragment([b],m,c?null:[]),e.merge([],(d.cacheable?e.clone(d.fragment):d.fragment).childNodes)))
},parseJSON:function(q){
if(!q||"string"!=typeof q)return null;
q=e.trim(q);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(q);
if(Gc.test(q.replace(Ic,"@").replace(Jc,"]").replace(Hc,"")))return(new Function("return "+q))();
e.error("Invalid JSON: "+q)
},parseXML:function(q){
var m,d;
if(!q||"string"!=typeof q)return null;
try{
b.DOMParser?
(d=new DOMParser,m=d.parseFromString(q,"text/xml")):(m=new ActiveXObject("Microsoft.XMLDOM"),m.async="false",m.loadXML(q))
}catch(E){
m=c
}return(!m||!m.documentElement||m.getElementsByTagName("parsererror").length)&&e.error("Invalid XML: "+q),m
},noop:function(){

},globalEval:function(q){
q&&Dc.test(q)&&(b.execScript||function(q){
b.eval.call(b,q)
})(q)
},camelCase:function(b){
return b.replace(Kc,"ms-").replace(Lc,Mc)
},nodeName:function(b,m){
return b.nodeName&&b.nodeName.toLowerCase()===m.toLowerCase()
},
each:function(b,m,d){
var E,A=0,j=b.length,x=j===c||e.isFunction(b);
if(d)if(x)for(E in b){
if(!1===m.apply(b[E],d))break
}else for(;
A<j&&!1!==m.apply(b[A++],d);
);
else if(x)for(E in b){
if(!1===m.call(b[E],E,b[E]))break
}else for(;
A<j&&!1!==m.call(b[A],A,b[A++]);
);
return b
},trim:ab&&!ab.call("\ufeff\u00a0")?function(b){
return null==b?"":ab.call(b)
}:function(b){
return null==b?"":(b+"").replace(Ec,"")
},makeArray:function(b,m){
var c,d=m||[];
return null!=b&&(c=e.type(b),null==b.length||"string"===c||"function"===
c||"regexp"===c||e.isWindow(b)?Eb.call(d,b):e.merge(d,b)),d
},inArray:function(b,m,c){
var d;
if(m){
if(Fb)return Fb.call(m,b,c);
d=m.length;
for(c=c?0>c?Math.max(0,d+c):c:0;
c<d;
c++)if(c in m&&m[c]===b)return c
}return-1
},merge:function(b,m){
var d=m.length,e=b.length,A=0;
if("number"==typeof d)for(;
A<d;
A++)b[e++]=m[A];
else for(;
m[A]!==c;
)b[e++]=m[A++];
return b.length=e,b
},grep:function(b,m,c){
var d,e=[],j=0,x=b.length;
for(c=!!c;
j<x;
j++)d=!!m(b[j],j),c!==d&&e.push(b[j]);
return e
},map:function(b,m,d){
var E,
A,j=[],x=0,f=b.length;
if(b instanceof e||f!==c&&"number"==typeof f&&(0<f&&b[0]&&b[f-1]||0===f||e.isArray(b)))for(;
x<f;
x++)E=m(b[x],x,d),null!=E&&(j[j.length]=E);
else for(A in b)E=m(b[A],A,d),null!=E&&(j[j.length]=E);
return j.concat.apply([],j)
},guid:1,proxy:function(b,m){
var d,E,j;
return"string"==typeof m&&(d=b[m],m=b,b=d),e.isFunction(b)?(E=aa.call(arguments,2),j=function(){
return b.apply(m,E.concat(aa.call(arguments)))
},j.guid=b.guid=b.guid||e.guid++,j):c
},access:function(b,m,d,E,j,f,x){
var g,l=
null==d,n=0,s=b.length;
if(d&&"object"==typeof d){
for(n in d)e.access(b,m,n,d[n],1,f,E);
j=1
}else if(E!==c){
g=x===c&&e.isFunction(E);
l&&(g?(g=m,m=function(b,q,m){
return g.call(e(b),m)
}):(m.call(b,E),m=null));
if(m)for(;
n<s;
n++)m(b[n],d,g?E.call(b[n],n,m(b[n],d)):E,x);
j=1
}return j?b:l?m.call(b):s?m(b[0],d):f
},now:function(){
return(new Date).getTime()
}
});
e.ready.promise=function(q){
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
}return Da.promise(q)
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
var d=Ib[m]={

};
m=(e.each(m.split(fa),function(b,q){
d[q]=!0
}),d)
}
}else m=e.extend({

},b);
b=m;
var E,j,f,x,g,l,n=[],s=!b.once&&[],t=function(m){
E=b.memory&&m;
j=!0;
l=x||0;
x=0;
g=n.length;
for(f=!0;
n&&l<g;
l++)if(!1===n[l].apply(m[0],m[1])&&b.stopOnFalse){
E=!1;
break
}f=!1;
n&&(s?s.length&&t(s.shift()):E?n=[]:p.disable())
},p={
add:function(){
if(n){
var m=n.length;
(function xc(m){
e.each(m,function(m,c){
var d=e.type(c);
"function"===d&&(!b.unique||!p.has(c))?n.push(c):c&&c.length&&"string"!==
d&&xc(c)
})
})(arguments);
f?g=n.length:E&&(x=m,t(E))
}return this
},remove:function(){
return n&&e.each(arguments,function(b,q){
for(var m;
-1<(m=e.inArray(q,n,m));
)n.splice(m,1),f&&(m<=g&&g--,m<=l&&l--)
}),this
},has:function(b){
return-1<e.inArray(b,n)
},empty:function(){
return n=[],this
},disable:function(){
return n=s=E=c,this
},disabled:function(){
return!n
},lock:function(){
return s=c,E||p.disable(),this
},locked:function(){
return!s
},fireWith:function(b,q){
return q=q||[],q=[b,q.slice?q.slice():q],n&&(!j||s)&&
(f?s.push(q):t(q)),this
},fire:function(){
return p.fireWith(this,arguments),this
},fired:function(){
return!!j
}
};
return p
};
e.extend({
Deferred:function(b){
var m=[["resolve","done",e.Callbacks("once memory"),"resolved"],["reject","fail",e.Callbacks("once memory"),"rejected"],["notify","progress",e.Callbacks("memory")]],c="pending",d={
state:function(){
return c
},always:function(){
return j.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return e.Deferred(function(q){
e.each(m,function(m,
c){
var d=c[0],y=b[m];
j[c[1]](e.isFunction(y)?function(){
var b=y.apply(this,arguments);
b&&e.isFunction(b.promise)?b.promise().done(q.resolve).fail(q.reject).progress(q.notify):q[d+"With"](this===j?q:this,[b])
}:q[d])
});
b=null
}).promise()
},promise:function(b){
return null!=b?e.extend(b,d):d
}
},j={

};
return d.pipe=d.then,e.each(m,function(b,q){
var e=q[2],f=q[3];
d[q[1]]=e.add;
f&&e.add(function(){
c=f
},m[b^1][2].disable,m[2][2].lock);
j[q[0]]=e.fire;
j[q[0]+"With"]=e.fireWith
}),d.promise(j),b&&b.call(j,j),j
},
when:function(b){
var m=0,c=aa.call(arguments),d=c.length,j=1!==d||b&&e.isFunction(b.promise)?d:0,f=1===j?b:e.Deferred(),x=function(b,q,m){
return function(c){
q[b]=this;
m[b]=1<arguments.length?aa.call(arguments):c;
m===g?f.notifyWith(q,m):--j||f.resolveWith(q,m)
}
},g,n,l;
if(1<d){
g=Array(d);
n=Array(d);
for(l=Array(d);
m<d;
m++)c[m]&&e.isFunction(c[m].promise)?c[m].promise().done(x(m,l,c)).fail(f.reject).progress(x(m,n,g)):--j
}return j||f.resolveWith(l,c),f.promise()
}
});
var Nc=e,bb,N,Ga,ga,Ha,Ia,T,ha,Ja,cb,
ua,Jb,K=B.createElement("div");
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
Ha=B.createElement("select");
Ia=Ha.appendChild(B.createElement("option"));
T=K.getElementsByTagName("input")[0];
N={
leadingWhitespace:3===K.firstChild.nodeType,tbody:!K.getElementsByTagName("tbody").length,htmlSerialize:!!K.getElementsByTagName("link").length,
style:/top/.test(ga.getAttribute("style")),hrefNormalized:"/a"===ga.getAttribute("href"),opacity:/^0.5/.test(ga.style.opacity),cssFloat:!!ga.style.cssFloat,checkOn:"on"===T.value,optSelected:Ia.selected,getSetAttribute:"t"!==K.className,enctype:!!B.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==B.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===B.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
T.checked=!0;
N.noCloneChecked=T.cloneNode(!0).checked;
Ha.disabled=!0;
N.optDisabled=!Ia.disabled;
try{
delete K.test
}catch(Pd){
N.deleteExpando=!1
}!K.addEventListener&&K.attachEvent&&K.fireEvent&&(K.attachEvent("onclick",Jb=function(){
N.noCloneEvent=!1
}),K.cloneNode(!0).fireEvent("onclick"),K.detachEvent("onclick",Jb));
T=B.createElement("input");
T.value="t";
T.setAttribute("type","radio");
N.radioValue="t"===T.value;
T.setAttribute("checked",
"checked");
T.setAttribute("name","t");
K.appendChild(T);
ha=B.createDocumentFragment();
ha.appendChild(K.lastChild);
N.checkClone=ha.cloneNode(!0).cloneNode(!0).lastChild.checked;
N.appendChecked=T.checked;
ha.removeChild(T);
ha.appendChild(K);
if(K.attachEvent)for(cb in{
submit:!0,change:!0,focusin:!0
})Ja="on"+cb,(ua=Ja in K)||(K.setAttribute(Ja,"return;
"),ua="function"==typeof K[Ja]),N[cb+"Bubbles"]=ua;
bb=(e(function(){
var q,m,c,d,e=B.getElementsByTagName("body")[0];
e&&(q=B.createElement("div"),q.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",e.insertBefore(q,e.firstChild),m=B.createElement("div"),q.appendChild(m),m.innerHTML="<table><tr><td></td><td>t</td></tr></table>",c=m.getElementsByTagName("td"),c[0].style.cssText="padding:0;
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
N.boxSizing=4===m.offsetWidth,N.doesNotIncludeMarginInBodyOffset=1!==e.offsetTop,b.getComputedStyle&&(N.pixelPosition="1%"!==(b.getComputedStyle(m,null)||{

}).top,N.boxSizingReliable="4px"===(b.getComputedStyle(m,null)||{
width:"4px"
}).width,d=B.createElement("div"),d.style.cssText=m.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",d.style.marginRight=d.style.width="0",m.style.width="1px",m.appendChild(d),N.reliableMarginRight=!parseFloat((b.getComputedStyle(d,null)||{

}).marginRight)),
"undefined"!=typeof m.style.zoom&&(m.innerHTML="",m.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",N.inlineBlockNeedsLayout=3===m.offsetWidth,m.style.display="block",m.style.overflow="visible",m.innerHTML="<div></div>",m.firstChild.style.width="5px",N.shrinkWrapBlocks=3!==m.offsetWidth,q.style.zoom=1),e.removeChild(q))
}),ha.removeChild(K),Ga=ga=Ha=Ia=T=ha=K=null,N)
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
},data:function(b,m,d,E){
if(e.acceptData(b)){
var j,f,x=e.expando,g="string"==typeof m,n=b.nodeType,l=n?e.cache:b,s=n?b[x]:b[x]&&x;
if(s&&l[s]&&(E||l[s].data)||!(g&&d===c)){
s||(n?b[x]=s=e.deletedIds.pop()||e.guid++:s=x);
l[s]||(l[s]={

},
n||(l[s].toJSON=e.noop));
if("object"==typeof m||"function"==typeof m)E?l[s]=e.extend(l[s],m):l[s].data=e.extend(l[s].data,m);
return j=l[s],E||(j.data||(j.data={

}),j=j.data),d!==c&&(j[e.camelCase(m)]=d),g?(f=j[m],null==f&&(f=j[e.camelCase(m)])):f=j,f
}
}
},removeData:function(b,m,c){
if(e.acceptData(b)){
var d,j,g,x=b.nodeType,l=x?e.cache:b,n=x?b[e.expando]:e.expando;
if(l[n]){
if(m&&(d=c?l[n]:l[n].data)){
e.isArray(m)||(m in d?m=[m]:(m=e.camelCase(m),m in d?m=[m]:m=m.split(" ")));
j=0;
for(g=m.length;
j<g;
j++)delete d[m[j]];

if(!(c?f:e.isEmptyObject)(d))return
}if(c||!(delete l[n].data,!f(l[n])))x?e.cleanData([b],!0):e.support.deleteExpando||l!=l.window?delete l[n]:l[n]=null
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
var y,j,A,f,x,g=this[0],l=0,n=null;
if(b===c){
if(this.length&&(n=e.data(g),1===g.nodeType&&!e._data(g,"parsedAttrs"))){
A=g.attributes;
for(x=A.length;
l<
x;
l++)f=A[l].name,f.indexOf("data-")||(f=e.camelCase(f.substring(5)),d(g,f,n[f]));
e._data(g,"parsedAttrs",!0)
}return n
}return"object"==typeof b?this.each(function(){
e.data(this,b)
}):(y=b.split(".",2),y[1]=y[1]?"."+y[1]:"",j=y[1]+"!",e.access(this,function(m){
if(m===c)return n=this.triggerHandler("getData"+j,[y[0]]),n===c&&g&&(n=e.data(g,b),n=d(g,b,n)),n===c&&y[1]?this.data(y[0]):n;
y[1]=m;
this.each(function(){
var c=e(this);
c.triggerHandler("setData"+j,y);
e.data(this,b,m);
c.triggerHandler("changeData"+
j,y)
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
var c=e.queue(b,m),d=c.length,j=c.shift(),f=e._queueHooks(b,m),x=function(){
e.dequeue(b,m)
};
"inprogress"===j&&(j=c.shift(),d--);
j&&("fx"===m&&c.unshift("inprogress"),delete f.stop,j.call(b,x,f));

!d&&f&&f.empty.fire()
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
var d=2;
return"string"!=typeof b&&(m=b,b="fx",d--),arguments.length<d?e.queue(this[0],b):m===c?this:this.each(function(){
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
var d=setTimeout(m,b);
c.stop=function(){
clearTimeout(d)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,m){
var d,j=1,f=e.Deferred(),g=this,x=this.length,n=function(){
--j||f.resolveWith(g,[g])
};
"string"!=typeof b&&(m=b,b=c);
for(b=b||"fx";
x--;
)(d=e._data(g[x],b+"queueHooks"))&&d.empty&&(j++,d.empty.add(n));
return n(),f.promise(m)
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
var m,c,d,j,f,x,g;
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
x=0;
for(g=m.length;
x<g;
x++)0>f.indexOf(" "+m[x]+" ")&&(f+=m[x]+" ");
j.className=e.trim(f)
}
}return this
},removeClass:function(b){
var m,
d,j,f,g,x,n;
if(e.isFunction(b))return this.each(function(m){
e(this).removeClass(b.call(this,m,this.className))
});
if(b&&"string"==typeof b||b===c){
m=(b||"").split(fa);
x=0;
for(n=this.length;
x<n;
x++)if(j=this[x],1===j.nodeType&&j.className){
d=(" "+j.className+" ").replace(Mb," ");
f=0;
for(g=m.length;
f<g;
f++)for(;
0<=d.indexOf(" "+m[f]+" ");
)d=d.replace(" "+m[f]+" "," ");
j.className=b?e.trim(d):""
}
}return this
},toggleClass:function(b,m){
var c=typeof b,d="boolean"==typeof m;
return e.isFunction(b)?this.each(function(c){
e(this).toggleClass(b.call(this,
c,this.className,m),m)
}):this.each(function(){
if("string"===c)for(var j,f=0,x=e(this),g=m,n=b.split(fa);
j=n[f++];
)g=d?g:!x.hasClass(j),x[g?"addClass":"removeClass"](j);
else if("undefined"===c||"boolean"===c)this.className&&e._data(this,"__className__",this.className),this.className=this.className||!1===b?"":e._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var m=0,c=this.length;
m<c;
m++)if(1===this[m].nodeType&&0<=(" "+this[m].className+" ").replace(Mb," ").indexOf(b))return!0;

return!1
},val:function(b){
var m,d,j,f=this[0];
if(arguments.length)return j=e.isFunction(b),this.each(function(d){
var y,f=e(this);
if(1===this.nodeType&&(j?y=b.call(this,d,f.val()):y=b,null==y?y="":"number"==typeof y?y+="":e.isArray(y)&&(y=e.map(y,function(b){
return null==b?"":b+""
})),m=e.valHooks[this.type]||e.valHooks[this.nodeName.toLowerCase()],!m||!("set"in m)||m.set(this,y,"value")===c))this.value=y
});
if(f)return m=e.valHooks[f.type]||e.valHooks[f.nodeName.toLowerCase()],m&&"get"in m&&(d=m.get(f,
"value"))!==c?d:(d=f.value,"string"==typeof d?d.replace(Oc,""):null==d?"":d)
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
var m,c,d=b.selectedIndex,j=[],f=b.options,x="select-one"===b.type;
if(0>d)return null;
b=x?d:0;
for(c=x?d+1:f.length;
b<c;
b++)if(m=f[b],m.selected&&(e.support.optDisabled?!m.disabled:null===m.getAttribute("disabled"))&&(!m.parentNode.disabled||!e.nodeName(m.parentNode,"optgroup"))){
m=e(m).val();

if(x)return m;
j.push(m)
}return x&&!j.length&&f.length?e(f[d]).val():j
},set:function(b,m){
var c=e.makeArray(m);
return e(b).find("option").each(function(){
this.selected=0<=e.inArray(e(this).val(),c)
}),c.length||(b.selectedIndex=-1),c
}
}
},attrFn:{

},attr:function(b,m,d,j){
var f,g,x=b.nodeType;
if(b&&!(3===x||8===x||2===x)){
if(j&&e.isFunction(e.fn[m]))return e(b)[m](d);
if("undefined"==typeof b.getAttribute)return e.prop(b,m,d);
(j=1!==x||!e.isXMLDoc(b))&&(m=m.toLowerCase(),g=e.attrHooks[m]||(Nb.test(m)?Kb:
ba));
if(d!==c){
if(null===d){
e.removeAttr(b,m);
return
}return g&&"set"in g&&j&&(f=g.set(b,d,m))!==c?f:(b.setAttribute(m,d+""),d)
}return g&&"get"in g&&j&&null!==(f=g.get(b,m))?f:(f=b.getAttribute(m),null===f?c:f)
}
},removeAttr:function(b,m){
var c,d,j,f,x=0;
if(m&&1===b.nodeType)for(d=m.split(fa);
x<d.length;
x++)(j=d[x])&&(c=e.propFix[j]||j,f=Nb.test(j),f||e.attr(b,j,""),b.removeAttribute(Ob?j:c),f&&c in b&&(b[c]=!1))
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
},prop:function(b,m,d){
var j,f,g,x=b.nodeType;
if(b&&!(3===x||8===x||2===x))return g=1!==x||!e.isXMLDoc(b),g&&(m=e.propFix[m]||m,f=e.propHooks[m]),d!==c?f&&"set"in f&&(j=f.set(b,d,m))!==c?j:b[m]=d:f&&"get"in f&&null!==(j=f.get(b,m))?j:b[m]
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
var d,j=e.prop(b,m);
return!0===j||"boolean"!=typeof j&&(d=b.getAttributeNode(m))&&!1!==d.nodeValue?m.toLowerCase():c
},set:function(b,c,d){
var j;
return!1===c?e.removeAttr(b,d):(j=e.propFix[d]||d,j in b&&(b[j]=!0),b.setAttribute(d,d.toLowerCase())),d
}
};
Ob||(Lb={
name:!0,id:!0,coords:!0
},ba=e.valHooks.button={
get:function(b,m){
var d;
return d=b.getAttributeNode(m),d&&(Lb[m]?""!==d.value:d.specified)?d.value:c
},set:function(b,c,d){
var e=b.getAttributeNode(d);
return e||(e=B.createAttribute(d),b.setAttributeNode(e)),
e.value=c+""
}
},e.each(["width","height"],function(b,c){
e.attrHooks[c]=e.extend(e.attrHooks[c],{
set:function(b,q){
if(""===q)return b.setAttribute(c,"auto"),q
}
})
}),e.attrHooks.contenteditable={
get:ba.get,set:function(b,c,d){
""===c&&(c="false");
ba.set(b,c,d)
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
add:function(b,m,d,j,f){
var g,x,n,l,s,t,p,u,r;
if(!(3===b.nodeType||8===b.nodeType||!m||!d||!(g=e._data(b)))){
d.handler&&(p=d,d=p.handler,f=p.selector);

d.guid||(d.guid=e.guid++);
(n=g.events)||(g.events=n={

});
(x=g.handle)||(g.handle=x=function(b){
return"undefined"!=typeof e&&(!b||e.event.triggered!==b.type)?e.event.dispatch.apply(x.elem,arguments):c
},x.elem=b);
m=e.trim(Rb(m)).split(" ");
for(g=0;
g<m.length;
g++){
l=Pb.exec(m[g])||[];
s=l[1];
t=(l[2]||"").split(".").sort();
r=e.event.special[s]||{

};
s=(f?r.delegateType:r.bindType)||s;
r=e.event.special[s]||{

};
l=e.extend({
type:s,origType:l[1],data:j,handler:d,guid:d.guid,selector:f,needsContext:f&&e.expr.match.needsContext.test(f),
namespace:t.join(".")
},p);
u=n[s];
if(!u&&(u=n[s]=[],u.delegateCount=0,!r.setup||!1===r.setup.call(b,j,t,x)))b.addEventListener?b.addEventListener(s,x,!1):b.attachEvent&&b.attachEvent("on"+s,x);
r.add&&(r.add.call(b,l),l.handler.guid||(l.handler.guid=d.guid));
f?u.splice(u.delegateCount++,0,l):u.push(l);
e.event.global[s]=!0
}b=null
}
},global:{

},remove:function(b,c,d,j,f){
var g,x,n,l,s,t,p,u,r,z,v=e.hasData(b)&&e._data(b);
if(v&&(p=v.events)){
c=e.trim(Rb(c||"")).split(" ");
for(g=0;
g<c.length;
g++)if(x=Pb.exec(c[g])||
[],n=l=x[1],x=x[2],n){
u=e.event.special[n]||{

};
n=(j?u.delegateType:u.bindType)||n;
r=p[n]||[];
s=r.length;
x=x?RegExp("(^|\\.)"+x.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(t=0;
t<r.length;
t++)z=r[t],(f||l===z.origType)&&(!d||d.guid===z.guid)&&(!x||x.test(z.namespace))&&(!j||j===z.selector||"**"===j&&z.selector)&&(r.splice(t--,1),z.selector&&r.delegateCount--,u.remove&&u.remove.call(b,z));
0===r.length&&s!==r.length&&((!u.teardown||!1===u.teardown.call(b,x,v.handle))&&e.removeEvent(b,
n,v.handle),delete p[n])
}else for(n in p)e.event.remove(b,n+c[g],d,j,!0);
e.isEmptyObject(p)&&(delete v.handle,e.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(q,m,d,j){
if(!d||3!==d.nodeType&&8!==d.nodeType){
var f,g,x,n,l,s,t,p=q.type||q;
n=[];
if(!Qb.test(p+e.event.triggered)&&(0<=p.indexOf("!")&&(p=p.slice(0,-1),f=!0),0<=p.indexOf(".")&&(n=p.split("."),p=n.shift(),n.sort()),d&&!e.event.customEvent[p]||e.event.global[p]))if(q="object"==typeof q?q[e.expando]?
q:new e.Event(p,q):new e.Event(p),q.type=p,q.isTrigger=!0,q.exclusive=f,q.namespace=n.join("."),q.namespace_re=q.namespace?RegExp("(^|\\.)"+n.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,n=0>p.indexOf(":")?"on"+p:"",d){
if(q.result=c,q.target||(q.target=d),m=null!=m?e.makeArray(m):[],m.unshift(q),l=e.event.special[p]||{

},!(l.trigger&&!1===l.trigger.apply(d,m))){
t=[[d,l.bindType||p]];
if(!j&&!l.noBubble&&!e.isWindow(d)){
g=l.delegateType||p;
f=Qb.test(g+p)?d:d.parentNode;
for(x=d;
f;
f=f.parentNode)t.push([f,g]),
x=f;
x===(d.ownerDocument||B)&&t.push([x.defaultView||x.parentWindow||b,g])
}for(g=0;
g<t.length&&!q.isPropagationStopped();
g++)f=t[g][0],q.type=t[g][1],(s=(e._data(f,"events")||{

})[q.type]&&e._data(f,"handle"))&&s.apply(f,m),(s=n&&f[n])&&e.acceptData(f)&&s.apply&&!1===s.apply(f,m)&&q.preventDefault();
return q.type=p,!j&&!q.isDefaultPrevented()&&(!l._default||!1===l._default.apply(d.ownerDocument,m))&&("click"!==p||!e.nodeName(d,"a"))&&e.acceptData(d)&&n&&d[p]&&("focus"!==p&&"blur"!==p||0!==q.target.offsetWidth)&&
!e.isWindow(d)&&(x=d[n],x&&(d[n]=null),e.event.triggered=p,d[p](),e.event.triggered=c,x&&(d[n]=x)),q.result
}
}else for(g in d=e.cache,d)d[g].events&&d[g].events[p]&&e.event.trigger(q,m,d[g].handle.elem,!0)
}
},dispatch:function(q){
q=e.event.fix(q||b.event);
var m,d,j,f,g,x,n=(e._data(this,"events")||{

})[q.type]||[],l=n.delegateCount,s=aa.call(arguments),p=!q.exclusive&&!q.namespace,t=e.event.special[q.type]||{

},u=[];
s[0]=q;
q.delegateTarget=this;
if(!(t.preDispatch&&!1===t.preDispatch.call(this,q))){
if(l&&
(!q.button||"click"!==q.type))for(d=q.target;
d!=this;
d=d.parentNode||this)if(!0!==d.disabled||"click"!==q.type){
f={

};
g=[];
for(m=0;
m<l;
m++)j=n[m],x=j.selector,f[x]===c&&(f[x]=j.needsContext?0<=e(x,this).index(d):e.find(x,this,null,[d]).length),f[x]&&g.push(j);
g.length&&u.push({
elem:d,matches:g
})
}n.length>l&&u.push({
elem:this,matches:n.slice(l)
});
for(m=0;
m<u.length&&!q.isPropagationStopped();
m++){
f=u[m];
q.currentTarget=f.elem;
for(d=0;
d<f.matches.length&&!q.isImmediatePropagationStopped();
d++)if(j=f.matches[d],
p||!q.namespace&&!j.namespace||q.namespace_re&&q.namespace_re.test(j.namespace))q.data=j.data,q.handleObj=j,j=((e.event.special[j.origType]||{

}).handle||j.handler).apply(f.elem,s),j!==c&&(q.result=j,!1===j&&(q.preventDefault(),q.stopPropagation()))
}return t.postDispatch&&t.postDispatch.call(this,q),q.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,c){
return null==b.which&&(b.which=null!=c.charCode?c.charCode:c.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,m){
var d,e,j,f=m.button,g=m.fromElement;
return null==b.pageX&&null!=m.clientX&&(d=b.target.ownerDocument||B,e=d.documentElement,j=d.body,b.pageX=m.clientX+(e&&e.scrollLeft||j&&j.scrollLeft||0)-(e&&e.clientLeft||
j&&j.clientLeft||0),b.pageY=m.clientY+(e&&e.scrollTop||j&&j.scrollTop||0)-(e&&e.clientTop||j&&j.clientTop||0)),!b.relatedTarget&&g&&(b.relatedTarget=g===b.target?m.toElement:g),!b.which&&f!==c&&(b.which=f&1?1:f&2?3:f&4?2:0),b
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
var q,d=b.relatedTarget,j=b.handleObj;
if(!d||d!==this&&!e.contains(this,d))b.type=j.origType,q=j.handler.apply(this,arguments),b.type=c;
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
on:function(b,d,j,f,n){
var l,x;
if("object"==typeof b){
"string"!=typeof d&&(j=j||d,d=c);
for(x in b)this.on(x,d,j,b[x],n);
return this
}null==j&&null==f?(f=d,j=d=c):null==f&&("string"==typeof d?(f=j,j=c):(f=j,j=d,d=c));
if(!1===f)f=g;
else if(!f)return this;
return 1===n&&(l=f,f=function(b){
return e().off(b),l.apply(this,arguments)
},f.guid=l.guid||(l.guid=e.guid++)),this.each(function(){
e.event.add(this,
b,f,j,d)
})
},one:function(b,c,d,e){
return this.on(b,c,d,e,1)
},off:function(b,d,j){
var f,n;
if(b&&b.preventDefault&&b.handleObj)return f=b.handleObj,e(b.delegateTarget).off(f.namespace?f.origType+"."+f.namespace:f.origType,f.selector,f.handler),this;
if("object"==typeof b){
for(n in b)this.off(n,d,b[n]);
return this
}if(!1===d||"function"==typeof d)j=d,d=c;
return!1===j&&(j=g),this.each(function(){
e.event.remove(this,b,j,d)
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
var f=(e._data(this,"lastToggle"+b.guid)||0)%j;
return e._data(this,"lastToggle"+b.guid,f+1),d.preventDefault(),c[f].apply(this,arguments)||!1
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
var Vc=b,F=function(b,c,d,e){
d=d||[];
c=c||X;
var j,f,g,n,l=c.nodeType;
if(!b||"string"!=typeof b)return d;
if(1!==l&&9!==l)return[];
g=Ka(c);
if(!g&&!e&&(j=Wc.exec(b)))if(n=j[1])if(9===l){
f=c.getElementById(n);
if(!f||!f.parentNode)return d;
if(f.id===n)return d.push(f),d
}else{
if(c.ownerDocument&&
(f=c.ownerDocument.getElementById(n))&&Sb(c,f)&&f.id===n)return d.push(f),d
}else{
if(j[2])return oa.apply(d,pa.call(c.getElementsByTagName(b),0)),d;
if((n=j[3])&&Tb&&c.getElementsByClassName)return oa.apply(d,pa.call(c.getElementsByClassName(n),0)),d
}return eb(b.replace(La,"$1"),c,d,e,g)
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
for(var j,f=b([],d.length,c),g=f.length;
g--;
)d[j=f[g]]&&(d[j]=!(e[j]=d[j]))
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
var d,e,j,f,g,n,l;
if(g=Vb[H][b])return c?0:g.slice(0);
g=b;
n=[];
for(l=L.preFilter;
g;
){
if(!d||(e=Xc.exec(g)))e&&(g=g.slice(e[0].length)),n.push(j=[]);
d=!1;
if(e=Yc.exec(g))j.push(d=new Wb(e.shift())),g=g.slice(d.length),d.type=e[0].replace(La," ");
for(f in L.filter)(e=Na[f].exec(g))&&
(!l[f]||(e=l[f](e,X,!0)))&&(j.push(d=new Wb(e.shift())),g=g.slice(d.length),d.type=f,d.matches=e);
if(!d)break
}return c?g.length:g?F.error(b):Vb(b,n).slice(0)
},gb=function(b,c,d){
var e=c.dir,j=d&&"parentNode"===c.dir,f=Zc++;
return c.first?function(c,d,m){
for(;
c=c[e];
)if(j||1===c.nodeType)return b(c,d,m)
}:function(c,d,m){
if(m)for(;
c=c[e];
){
if((j||1===c.nodeType)&&b(c,d,m))return c
}else for(var y,g=wa+" "+f+" ",n=g+fb;
c=c[e];
)if(j||1===c.nodeType){
if((y=c[H])===n)return c.sizset;
if("string"==typeof y&&
0===y.indexOf(g)){
if(c.sizset)return c
}else{
c[H]=n;
if(b(c,d,m))return c.sizset=!0,c;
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
for(var f,g=[],n=0,l=b.length,s=null!=c;
n<l;
n++)if(f=b[n])if(!d||d(f,e,j))g.push(f),s&&c.push(n);
return g
},ib=function(b,c,d,e,j,f){
return e&&!e[H]&&(e=ib(e)),j&&!j[H]&&(j=ib(j,f)),Y(function(f,g,n,l){
if(!f||!j){
var s,p,t=[],O=[],u=g.length;
if(!(p=f)){
p=c||"*";
var r=
n.nodeType?[n]:n,z=[];
s=0;
for(var v=r.length;
s<v;
s++)F(p,r[s],z,f);
p=z
}r=b&&(f||!c)?Pa(p,t,b,n,l):p;
z=d?j||(f?b:u||e)?[]:g:r;
d&&d(r,z,n,l);
if(e){
p=Pa(z,O);
e(p,[],n,l);
for(n=p.length;
n--;
)if(s=p[n])z[O[n]]=!(r[O[n]]=s)
}if(f)for(n=b&&z.length;
n--;
){
if(s=z[n])f[t[n]]=!(g[t[n]]=s)
}else z=Pa(z===g?z.splice(u,z.length):z),j?j(null,g,z,l):oa.apply(g,z)
}
})
},jb=function(b){
var c,d,e,j=b.length,f=L.relative[b[0].type];
d=f||L.relative[" "];
for(var g=f?1:0,n=gb(function(b){
return b===c
},d,!0),l=gb(function(b){
return-1<
Xb.call(c,b)
},d,!0),s=[function(b,d,q){
return!f&&(q||d!==Qa)||((c=d).nodeType?n(b,d,q):l(b,d,q))
}];
g<j;
g++)if(d=L.relative[b[g].type])s=[gb(hb(s),d)];
else{
d=L.filter[b[g].type].apply(null,b[g].matches);
if(d[H]){
for(e=++g;
e<j&&!L.relative[b[e].type];
e++);
return ib(1<g&&hb(s),1<g&&b.slice(0,g-1).join("").replace(La,"$1"),d,g<e&&jb(b.slice(g,e)),e<j&&jb(b=b.slice(e)),e<j&&b.join(""))
}s.push(d)
}return hb(s)
},eb=function(b,c,d,e,j){
var f,g,n,l,s=Oa(b);
if(!e&&1===s.length){
g=s[0]=s[0].slice(0);
if(2<g.length&&
"ID"===(n=g[0]).type&&9===c.nodeType&&!j&&L.relative[g[1].type]){
c=L.find.ID(n.matches[0].replace(ja,""),c,j)[0];
if(!c)return d;
b=b.slice(g.shift().length)
}for(f=Na.POS.test(b)?-1:g.length-1;
0<=f;
f--){
n=g[f];
if(L.relative[l=n.type])break;
if(l=L.find[l])if(e=l(n.matches[0].replace(ja,""),kb.test(g[0].type)&&c.parentNode||c,j)){
g.splice(f,1);
b=e.length&&g.join("");
if(!b)return oa.apply(d,pa.call(e,0)),d;
break
}
}
}return lb(b,s)(e,c,j,d,kb.test(b)),d
},Yb=function(){

},fb,mb,L,Ra,Ka,Sb,lb,nb,xa,Qa,Zb=!0,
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
Sb=F.contains=W.contains?function(b,c){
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
F.attr=function(b,c){
var d,e=Ka(b);
return e||(c=c.toLowerCase()),(d=L.attrHandle[c])?d(b):e||fd?b.getAttribute(c):(d=b.getAttributeNode(c),d?"boolean"==typeof b[c]?b[c]?c:null:d.specified?d.value:null:null)
};
L=F.selectors={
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
var c,m;
c=b.parentNode;
if(1===d&&0===e)return!0;
if(c){
m=0;
for(c=c.firstChild;
c&&!(1===c.nodeType&&(m++,b===c));
c=c.nextSibling);

}return m-=e,m===d||0===m%d&&0<=m/d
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
var d,e=L.pseudos[b]||L.setFilters[b.toLowerCase()]||F.error("unsupported pseudo: "+b);
return e[H]?e(c):1<e.length?(d=[b,b,"",c],L.setFilters.hasOwnProperty(b.toLowerCase())?Y(function(b,d){
for(var q,j=e(b,c),f=j.length;
f--;
)q=Xb.call(b,j[f]),b[q]=!(d[q]=j[f])
}):function(b){
return e(b,0,d)
}):e
}
},pseudos:{
not:Y(function(b){
var c=[],d=[],e=lb(b.replace(La,"$1"));

return e[H]?Y(function(b,c,d,m){
m=e(b,null,m,[]);
for(var q=b.length;
q--;
)if(d=m[q])b[q]=!(c[q]=d)
}):function(b,q,j){
return c[0]=b,e(c,null,j,d),!d.pop()
}
}),has:Y(function(b){
return function(c){
return 0<F(b,c).length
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
var g=0<e.length,n=0<j.length,l=function(b,c,d,m,q){
var f,y,s=[],p=0,t="0",u=b&&[],r=null!=q,z=Qa,O=b||n&&L.find.TAG("*",q&&c.parentNode||c),v=wa+=null==z?1:Math.E;
for(r&&(Qa=c!==X&&c,fb=l.el);
null!=(q=O[t]);
t++){
if(n&&q){
for(f=0;
y=j[f];
f++)if(y(q,c,d)){
m.push(q);
break
}r&&(wa=v,fb=
++l.el)
}g&&((q=!y&&q)&&p--,b&&u.push(q))
}p+=t;
if(g&&t!==p){
for(f=0;
y=e[f];
f++)y(u,s,c,d);
if(b){
if(0<p)for(;
t--;
)!u[t]&&!s[t]&&(s[t]=$c.call(m));
s=Pa(s)
}oa.apply(m,s);
r&&!b&&0<s.length&&1<p+e.length&&F.uniqueSort(m)
}return r&&(wa=v,Qa=z),u
};
d=(l.el=0,g?Y(l):l);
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
var f,g,n=!0,l=H;
g=c;
f=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
f=Oa(b);
(n=c.getAttribute("id"))?l=n.replace(id,"\\$&"):c.setAttribute("id",l);
l="[id='"+l+"'] ";
for(g=f.length;
g--;
)f[g]=l+f[g].join("");
g=kb.test(b)&&c.parentNode||c;
f=f.join(",")
}if(f)try{
return oa.apply(d,pa.call(g.querySelectorAll(f),0)),d
}catch(s){

}finally{
n||c.removeAttribute("id")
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
}L.pseudos.nth=L.pseudos.eq;
L.filters=Yb.prototype=L.pseudos;
L.setFilters=new Yb;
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
var c,d,j,f,g,n,l=this;
if("string"!=typeof b)return e(b).filter(function(){
c=0;
for(d=l.length;
c<d;
c++)if(e.contains(l[c],this))return!0
});
n=this.pushStack("","find",b);
c=0;
for(d=this.length;
c<d;
c++)if(j=n.length,e.find(b,this[c],n),0<c)for(f=j;
f<n.length;
f++)for(g=
0;
g<j;
g++)if(n[g]===n[f]){
n.splice(f--,1);
break
}return n
},has:function(b){
var c,d=e(b,this),j=d.length;
return this.filter(function(){
for(c=0;
c<j;
c++)if(e.contains(this,d[c]))return!0
})
},not:function(b){
return this.pushStack(t(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(t(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?dc.test(b)?0<=e(b,this.context).index(this[0]):0<e.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,j=0,f=this.length,
g=[],n=dc.test(b)||"string"!=typeof b?e(b,c||this.context):0;
j<f;
j++)for(d=this[j];
d&&d.ownerDocument&&d!==c&&11!==d.nodeType;
){
if(n?-1<n.index(d):e.find.matchesSelector(d,b)){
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
return v(b,"nextSibling")
},prev:function(b){
return v(b,"previousSibling")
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
},hc=u(B),sb=hc.appendChild(B.createElement("div"));
V.optgroup=
V.option;
V.tbody=V.tfoot=V.colgroup=V.caption=V.thead;
V.th=V.td;
e.support.htmlSerialize||(V._default=[1,"X<div>","</div>"]);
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
}catch(q){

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
var f,g,n,l=0,s=b[0],p=[],t=this.length;
if(!e.support.checkClone&&1<t&&"string"==typeof s&&gc.test(s))return this.each(function(){
e(this).domManip(b,d,j)
});
if(e.isFunction(s))return this.each(function(f){
var g=e(this);
b[0]=s.call(this,f,d?g.html():c);
g.domManip(b,d,j)
});
if(this[0]){
f=e.buildFragment(b,this,p);
n=f.fragment;

g=n.firstChild;
1===n.childNodes.length&&(n=g);
if(g){
d=d&&e.nodeName(g,"tr");
for(f=f.cacheable||t-1;
l<t;
l++)j.call(d&&e.nodeName(this[l],"table")?this[l].getElementsByTagName("tbody")[0]||this[l].appendChild(this[l].ownerDocument.createElement("tbody")):this[l],l===f?n:e.clone(n,!0,!0))
}n=g=null;
p.length&&e.each(p,function(b,c){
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
var f,g,n,l=b[0];
return d=d||B,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof l&&512>l.length&&d===B&&"<"===l.charAt(0)&&!rd.test(l)&&(e.support.checkClone||!gc.test(l))&&(e.support.html5Clone||!rb.test(l))&&(g=!0,f=e.fragments[l],n=f!==c),f||(f=d.createDocumentFragment(),e.clean(b,d,f,j),g&&(e.fragments[l]=n&&f)),{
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
var n=d.length;
j=1===this.length&&this[0].parentNode;
if((null==j||j&&11===j.nodeType&&1===j.childNodes.length)&&1===n)return d[c](this[0]),this;
for(;
f<n;
f++)j=(0<f?this.clone(!0):this).get(),e(d[f])[c](j),g=g.concat(j);
return this.pushStack(g,b,d.selector)
}
});
e.extend({
clone:function(b,c,d){
var f,g,l,s;
e.support.html5Clone||e.isXMLDoc(b)||!rb.test("<"+b.nodeName+
">")?s=b.cloneNode(!0):(sb.innerHTML=b.outerHTML,sb.removeChild(s=sb.firstChild));
if((!e.support.noCloneEvent||!e.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!e.isXMLDoc(b)){
j(b,s);
f=n(b);
g=n(s);
for(l=0;
f[l];
++l)g[l]&&j(f[l],g[l])
}if(c&&(r(b,s),d)){
f=n(b);
g=n(s);
for(l=0;
f[l];
++l)r(f[l],g[l])
}return s
},clean:function(b,c,d,j){
var f,g,n,l,p,t,r,z=c===B&&hc,v=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=B;
for(f=0;
null!=(n=b[f]);
f++)if("number"==typeof n&&(n+=""),n){
if("string"==
typeof n)if(pd.test(n)){
z=z||u(c);
t=c.createElement("div");
z.appendChild(t);
n=n.replace(ec,"<$1></$2>");
g=(fc.exec(n)||["",""])[1].toLowerCase();
l=V[g]||V._default;
p=l[0];
for(t.innerHTML=l[1]+n+l[2];
p--;
)t=t.lastChild;
if(!e.support.tbody){
p=od.test(n);
l="table"===g&&!p?t.firstChild&&t.firstChild.childNodes:"<table>"===l[1]&&!p?t.childNodes:[];
for(g=l.length-1;
0<=g;
--g)e.nodeName(l[g],"tbody")&&!l[g].childNodes.length&&l[g].parentNode.removeChild(l[g])
}!e.support.leadingWhitespace&&qb.test(n)&&t.insertBefore(c.createTextNode(qb.exec(n)[0]),
t.firstChild);
n=t.childNodes;
t.parentNode.removeChild(t)
}else n=c.createTextNode(n);
n.nodeType?v.push(n):e.merge(v,n)
}t&&(n=t=z=null);
if(!e.support.appendChecked)for(f=0;
null!=(n=v[f]);
f++)e.nodeName(n,"input")?s(n):"undefined"!=typeof n.getElementsByTagName&&e.grep(n.getElementsByTagName("input"),s);
if(d){
b=function(b){
if(!b.type||sd.test(b.type))return j?j.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(f=0;
null!=(n=v[f]);
f++)if(!e.nodeName(n,"script")||!b(n))d.appendChild(n),
"undefined"!=typeof n.getElementsByTagName&&(r=e.grep(e.merge([],n.getElementsByTagName("script")),b),v.splice.apply(v,[f+1,0].concat(r)),f+=r.length)
}return v
},cleanData:function(b,c){
for(var d,j,f,g,n=0,l=e.expando,s=e.cache,p=e.support.deleteExpando,t=e.event.special;
null!=(f=b[n]);
n++)if(c||e.acceptData(f))if(d=(j=f[l])&&s[j]){
if(d.events)for(g in d.events)t[g]?e.event.remove(f,g):e.removeEvent(f,g,d.handle);
s[j]&&(delete s[j],p?delete f[l]:f.removeAttribute?f.removeAttribute(l):f[l]=null,e.deletedIds.push(j))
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
return D(this,!0)
},hide:function(){
return D(this)
},toggle:function(b,c){
var d="boolean"==typeof b;
return e.isFunction(b)&&e.isFunction(c)?zd.apply(this,arguments):this.each(function(){
(d?b:J(this))?e(this).show():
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
var g,n,l,s=e.camelCase(d),p=b.style;
d=e.cssProps[s]||(e.cssProps[s]=z(p,s));
l=e.cssHooks[d]||e.cssHooks[s];
if(j===c)return l&&"get"in l&&(g=l.get(b,
!1,f))!==c?g:p[d];
n=typeof j;
"string"===n&&(g=xd.exec(j))&&(j=(g[1]+1)*g[2]+parseFloat(e.css(b,d)),n="number");
if(!(null==j||"number"===n&&isNaN(j)))if("number"===n&&!e.cssNumber[s]&&(j+="px"),!l||!("set"in l)||(j=l.set(b,j,f))!==c)try{
p[d]=j
}catch(t){

}
}
},css:function(b,d,j,f){
var g,n,l,s=e.camelCase(d);
return d=e.cssProps[s]||(e.cssProps[s]=z(b.style,s)),l=e.cssHooks[d]||e.cssHooks[s],l&&"get"in l&&(g=l.get(b,!0,f)),g===c&&(g=Q(b,d)),"normal"===g&&d in jc&&(g=jc[d]),j||f!==c?(n=parseFloat(g),j||
e.isNumeric(n)?n||0:g):g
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
var j,f,g,n,l=b.getComputedStyle(c,null),s=c.style;
return l&&(j=l[d],""===j&&!e.contains(c.ownerDocument,c)&&(j=e.style(c,d)),ya.test(j)&&ic.test(d)&&(f=s.width,g=s.minWidth,n=s.maxWidth,s.minWidth=s.maxWidth=s.width=j,j=l.width,s.width=f,s.minWidth=g,s.maxWidth=n)),j
}:B.documentElement.currentStyle&&(Q=function(b,
c){
var d,e,j=b.currentStyle&&b.currentStyle[c],f=b.style;
return null==j&&f&&f[c]&&(j=f[c]),ya.test(j)&&!vd.test(c)&&(d=f.left,e=b.runtimeStyle&&b.runtimeStyle.left,e&&(b.runtimeStyle.left=b.currentStyle.left),f.left="fontSize"===c?"1em":j,j=f.pixelLeft+"px",f.left=d,e&&(b.runtimeStyle.left=e)),""===j?"auto":j
});
e.each(["height","width"],function(b,c){
e.cssHooks[c]={
get:function(b,d,j){
if(d)return 0===b.offsetWidth&&wd.test(Q(b,"display"))?e.swap(b,yd,function(){
return G(b,c,j)
}):G(b,c,j)
},set:function(b,
d,j){
return C(b,d,j?Xa(b,c,j,e.support.boxSizing&&"border-box"===e.css(b,"boxSizing")):0)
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
ic.test(b)||(e.cssHooks[b+c].set=C)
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
ka=B.createElement("a"),ka.href="",ka=ka.href
}qa=mc.exec(ka.toLowerCase())||[];
e.fn.load=function(b,d,j){
if("string"!=typeof b&&nc)return nc.apply(this,arguments);
if(!this.length)return this;
var f,g,n,l=this,s=b.indexOf(" ");
return 0<=s&&(f=b.slice(s,b.length),b=b.slice(0,s)),e.isFunction(d)?(j=d,d=c):d&&"object"==typeof d&&(g="POST"),e.ajax({
url:b,type:g,dataType:"html",
data:d,complete:function(b,c){
j&&l.each(j,n||[b.responseText,c,b])
}
}).done(function(b){
n=arguments;
l.html(f?e("<div>").append(b.replace(Hd,"")).find(f):b)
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
function j(b,d,m,n){
var q,p,u,y,O,D=d;
if(2!==G){
G=2;
s&&clearTimeout(s);
l=c;
g=n||"";
I.readyState=0<b?4:0;
if(m){
y=r;
n=I;
var U,R,F,K,L=y.contents,M=y.dataTypes,P=y.responseFields;
for(R in P)R in m&&(n[P[R]]=m[R]);
for(;
"*"===M[0];
)M.shift(),
U===c&&(U=y.mimeType||n.getResponseHeader("content-type"));
if(U)for(R in L)if(L[R]&&L[R].test(U)){
M.unshift(R);
break
}if(M[0]in m)F=M[0];
else{
for(R in m){
if(!M[0]||y.converters[R+" "+M[0]]){
F=R;
break
}K||(K=R)
}F=F||K
}y=m=F?(F!==M[0]&&M.unshift(F),m[F]):void 0
}if(200<=b&&300>b||304===b)if(r.ifModified&&(O=I.getResponseHeader("Last-Modified"),O&&(e.lastModified[f]=O),O=I.getResponseHeader("Etag"),O&&(e.etag[f]=O)),304===b)D="notmodified",q=!0;
else{
var H;
a:{
q=r;
p=y;
var N,D=q.dataTypes.slice();
m=D[0];
U=
{

};
R=0;
q.dataFilter&&(p=q.dataFilter(p,q.dataType));
if(D[1])for(H in q.converters)U[H.toLowerCase()]=q.converters[H];
for(;
u=D[++R];
)if("*"!==u){
if("*"!==m&&m!==u){
H=U[m+" "+u]||U["* "+u];
if(!H)for(N in U)if(O=N.split(" "),O[1]===u&&(H=U[m+" "+O[0]]||U["* "+O[0]])){
!0===H?H=U[N]:!0!==U[N]&&(u=O[0],D.splice(R--,0,u));
break
}if(!0!==H)if(H&&q["throws"])p=H(p);
else try{
p=H(p)
}catch(Q){
H={
state:"parsererror",error:H?Q:"No conversion from "+m+" to "+u
};
break a
}
}m=u
}H={
state:"success",data:p
}
}q=H;
D=q.state;

p=q.data;
u=q.error;
q=!u
}else if(u=D,!D||b)D="error",0>b&&(b=0);
I.status=b;
I.statusText=(d||D)+"";
q?J.resolveWith(z,[p,D,I]):J.rejectWith(z,[I,D,u]);
I.statusCode(B);
B=c;
t&&v.trigger("ajax"+(q?"Success":"Error"),[I,r,q?p:u]);
C.fireWith(z,[I,D]);
t&&(v.trigger("ajaxComplete",[I,r]),--e.active||e.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var f,g,n,l,s,p,t,u,r=e.ajaxSetup({

},d),z=r.context||r,v=z!==r&&(z.nodeType||z instanceof e)?e(z):e.event,J=e.Deferred(),C=e.Callbacks("once memory"),
B=r.statusCode||{

},D={

},F={

},G=0,K="canceled",I={
readyState:0,setRequestHeader:function(b,c){
if(!G){
var d=b.toLowerCase();
b=F[d]=F[d]||b;
D[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===G?g:null
},getResponseHeader:function(b){
var d;
if(2===G){
if(!n)for(n={

};
d=Ed.exec(g);
)n[d[1].toLowerCase()]=d[2];
d=n[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return G||(r.mimeType=b),this
},abort:function(b){
return b=b||K,l&&l.abort(b),j(0,b),this
}
};
J.promise(I);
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
r.url=((b||r.url)+"").replace(Dd,"").replace(Gd,qa[1]+"//");
r.dataTypes=e.trim(r.dataType||"*").toLowerCase().split(fa);
null==r.crossDomain&&(p=mc.exec(r.url.toLowerCase())||!1,r.crossDomain=p&&p.join(":")+(p[3]?"":"http:"===p[1]?80:443)!==qa.join(":")+(qa[3]?"":"http:"===qa[1]?80:443));
r.data&&r.processData&&"string"!=typeof r.data&&(r.data=e.param(r.data,
r.traditional));
na(Za,r,d,I);
if(2===G)return I;
t=r.global;
r.type=r.type.toUpperCase();
r.hasContent=!Fd.test(r.type);
t&&0===e.active++&&e.event.trigger("ajaxStart");
if(!r.hasContent&&(r.data&&(r.url+=(lc.test(r.url)?"&":"?")+r.data,delete r.data),f=r.url,!1===r.cache)){
p=e.now();
var L=r.url.replace(Id,"$1_="+p);
r.url=L+(L===r.url?(lc.test(r.url)?"&":"?")+"_="+p:"")
}(r.data&&r.hasContent&&!1!==r.contentType||d.contentType)&&I.setRequestHeader("Content-Type",r.contentType);
r.ifModified&&(f=f||r.url,
e.lastModified[f]&&I.setRequestHeader("If-Modified-Since",e.lastModified[f]),e.etag[f]&&I.setRequestHeader("If-None-Match",e.etag[f]));
I.setRequestHeader("Accept",r.dataTypes[0]&&r.accepts[r.dataTypes[0]]?r.accepts[r.dataTypes[0]]+("*"!==r.dataTypes[0]?", "+pc+";
 q=0.01":""):r.accepts["*"]);
for(u in r.headers)I.setRequestHeader(u,r.headers[u]);
if(!r.beforeSend||!1!==r.beforeSend.call(z,I,r)&&2!==G){
K="abort";
for(u in{
success:1,error:1,complete:1
})I[u](r[u]);
if(l=na(oc,r,d,I)){
I.readyState=1;
t&&v.trigger("ajaxSend",
[I,r]);
r.async&&0<r.timeout&&(s=setTimeout(function(){
I.abort("timeout")
},r.timeout));
try{
G=1,l.send(D,j)
}catch(M){
if(2>G)j(-1,M);
else throw M;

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
var g,n,l,s=d.data,p=d.url,t=!1!==d.jsonp,r=t&&Va.test(p),
u=t&&!r&&"string"==typeof s&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Va.test(s);
if("jsonp"===d.dataTypes[0]||r||u)return g=d.jsonpCallback=e.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,n=b[g],r?d.url=p.replace(Va,"$1"+g):u?d.data=s.replace(Va,"$1"+g):t&&(d.url+=(Jd.test(p)?"&":"?")+d.jsonp+"="+g),d.converters["script json"]=function(){
return l||e.error(g+" was not called"),l[0]
},d.dataTypes[0]="json",b[g]=function(){
l=arguments
},f.always(function(){
b[g]=
n;
d[g]&&(d.jsonpCallback=j.jsonpCallback,qc.push(g));
l&&e.isFunction(n)&&n(l[0]);
l=n=c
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
var n,l,s=d.xhr();
d.username?s.open(d.type,d.url,d.async,d.username,d.password):s.open(d.type,d.url,d.async);
if(d.xhrFields)for(l in d.xhrFields)s[l]=
d.xhrFields[l];
d.mimeType&&s.overrideMimeType&&s.overrideMimeType(d.mimeType);
!d.crossDomain&&!f["X-Requested-With"]&&(f["X-Requested-With"]="XMLHttpRequest");
try{
for(l in f)s.setRequestHeader(l,f[l])
}catch(p){

}s.send(d.hasContent&&d.data||null);
j=function(b,f){
var l,p,t,r,u;
try{
if(j&&(f||4===s.readyState))if(j=c,n&&(s.onreadystatechange=e.noop,ub&&delete ra[n]),f)4!==s.readyState&&s.abort();
else{
l=s.status;
t=s.getAllResponseHeaders();
r={

};
(u=s.responseXML)&&u.documentElement&&(r.xml=u);
try{
r.text=
s.responseText
}catch(z){

}try{
p=s.statusText
}catch(y){
p=""
}!l&&d.isLocal&&!d.crossDomain?l=r.text?200:404:1223===l&&(l=204)
}
}catch(v){
f||g(-1,v)
}r&&g(l,p,r,t)
};
d.async?4===s.readyState?setTimeout(j,0):(n=++Ld,ub&&(ra||(ra={

},e(b).unload(ub)),ra[n]=j),s.onreadystatechange=j):j()
},abort:function(){
j&&j(0,1)
}
}
}
});
var Aa,Wa,Md=/^(?:toggle|show|hide)$/,Nd=RegExp("^(?:([-+])=|)("+Ea+")([a-z%]*)$","i"),Od=/queueHooks$/,Ba=[function(b,c,d){
var j,f,g,n,l,s,p=this,t=b.style,r={

},u=[],z=b.nodeType&&J(b);
d.queue||
(l=e._queueHooks(b,"fx"),null==l.unqueued&&(l.unqueued=0,s=l.empty.fire,l.empty.fire=function(){
l.unqueued||s()
}),l.unqueued++,p.always(function(){
p.always(function(){
l.unqueued--;
e.queue(b,"fx").length||l.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[t.overflow,t.overflowX,t.overflowY],"inline"===e.css(b,"display")&&"none"===e.css(b,"float")&&(!e.support.inlineBlockNeedsLayout||"inline"===P(b.nodeName)?t.display="inline-block":t.zoom=1));
d.overflow&&(t.overflow="hidden",
e.support.shrinkWrapBlocks||p.done(function(){
t.overflow=d.overflow[0];
t.overflowX=d.overflow[1];
t.overflowY=d.overflow[2]
}));
for(j in c)f=c[j],Md.exec(f)&&(delete c[j],f!==(z?"hide":"show")&&u.push(j));
if(f=u.length){
g=e._data(b,"fxshow")||e._data(b,"fxshow",{

});
z?e(b).show():p.done(function(){
e(b).hide()
});
p.done(function(){
var c;
e.removeData(b,"fxshow",!0);
for(c in r)e.style(b,c,r[c])
});
for(j=0;
j<f;
j++)c=u[j],n=p.createTween(c,z?g[c]:0),r[c]=g[c]||e.style(b,c),c in g||(g[c]=n.start,z&&(n.end=n.start,
n.start="width"===c||"height"===c?1:0))
}
}],ta={
"*":[function(b,c){
var d,j,f=this.createTween(b,c),g=Nd.exec(c),n=f.cur(),l=+n||0,s=1,p=20;
if(g){
d=+g[2];
j=g[3]||(e.cssNumber[b]?"":"px");
if("px"!==j&&l){
l=e.css(f.elem,b,!0)||d||1;
do s=s||".5",l/=s,e.style(f.elem,b,l+j);
while(s!==(s=f.cur()/n)&&1!==s&&--p)
}f.unit=j;
f.start=l;
f.end=g[1]?l+(g[1]+1)*d:d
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
return this.filter(J).css("opacity",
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
var d,j,f,g,n,l,s,p={
top:0,left:0
},t=this[0],r=t&&t.ownerDocument;
if(r)return(j=r.body)===t?e.offset.bodyOffset(t):(d=r.documentElement,e.contains(d,t)?("undefined"!=typeof t.getBoundingClientRect&&(p=t.getBoundingClientRect()),f=Cb(r),g=d.clientTop||j.clientTop||0,n=d.clientLeft||j.clientLeft||0,l=f.pageYOffset||d.scrollTop,s=f.pageXOffset||d.scrollLeft,{
top:p.top+l-g,left:p.left+s-n
}):p)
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
var f=e(b),g=f.offset(),n=e.css(b,"top"),l=e.css(b,"left"),s={

},p={

},t,r;
("absolute"===j||"fixed"===j)&&-1<e.inArray("auto",[n,l])?(p=f.position(),t=p.top,r=p.left):(t=parseFloat(n)||0,r=parseFloat(l)||0);
e.isFunction(c)&&(c=c.call(b,d,g));
null!=
c.top&&(s.top=c.top-g.top+t);
null!=c.left&&(s.left=c.left-g.left+r);
"using"in c?c.using.call(b,s):f.css(s)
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
var n=Cb(b);
if(g===c)return n?d in n?n[d]:n.document.documentElement[f]:b[f];
n?n.scrollTo(j?e(n).scrollLeft():g,j?g:e(n).scrollTop()):b[f]=g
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
var n=arguments.length&&(j||"boolean"!=typeof f),l=j||(!0===f||!0===g?"margin":"border");
return e.access(this,function(d,j,f){
var g;
return e.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(g=d.documentElement,Math.max(d.body["scroll"+b],g["scroll"+b],d.body["offset"+b],g["offset"+b],g["client"+b])):f===c?e.css(d,j,f,l):e.style(d,j,f,l)
},d,n?f:c,n,null)
}
})
});
b.jQuery=b.$=e;
"function"==typeof define&&define.amd&&define.amd.jQuery&&
define("jquery",[],function(){
return e
})
})(window);

var portraitMode=!1,mobilePortraitWidth=640,mobilePortraitHeight=480,mobileLandscapeWidth=640,mobileLandscapeHeight=480,mobileWidth=portraitMode?mobilePortraitWidth:mobileLandscapeWidth,mobileHeight=portraitMode?mobilePortraitHeight:mobileLandscapeHeight,desktopWidth=640,desktopHeight=480,w,h,multiplier,destW,destH,dynamicClickableEntityDivs={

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
g++)if(f=c[g].e,c[g].m.length&&"object"===typeof c[g].m)for(var p=0,v=c[g].m.length;
p<v;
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
var MarketJS={

};

(function(){
function b(b,g,l,p){
try{
var v=window.XDomainRequest?new XDomainRequest:new XMLHttpRequest,t;
switch(b){
case "single-metric-write":t=c+"/metric/write/"+d+"/"+g+"/"+l;
break;
case "single-metric-read":t=c+"/metric/read/single/"+d+"/"+g;
break;
case "multi-metric-write":t=c+"/metric/write";
break;
case "multi-metric-read":t=c+"/metric/read/multi/"+d+"?"+g;
break;
case "leaderboard-read":t=c+"/leaderboard/read/"+d+"?"+g;
break;
case "leaderboard-write":break;
default:console.log("no mode found")
}v.onerror=
function(){
console.log(v.responseText)
};
v.onload=function(){
var b=JSON.parse(v.responseText);
p?(console.log("passing to callback ..."),p(b)):console.log(b)
};
window.XDomainRequest?v.open("GET",t):v.open("GET",t,!0);
v.send()
}catch(u){
console.log(u)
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
}catch(v){
console.log(v)
}
}
};
MarketJS.Leaderboard={
Write:function(b,g,l,p){
var v={

};
v.game_key=d;
v.player_key=b;
v.metric_name=g;
v.metric_value=l;
v.cumulative=p?"true":"false";
try{
$.post(c+"/write/leaderboard",v,function(b){
console.log("Response: "+b)
})
}catch(t){
console.log(t)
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
var c=v[b];
return"string"===typeof c?c:"\\u"+("0000"+b.charCodeAt(0).toString(16)).slice(-4)
})+'"':'"'+b+'"'
}function d(b,f){
var j,g,s,z,v=l,D,C=f[b];
C&&"object"===typeof C&&"function"===typeof C.toJSON&&(C=C.toJSON(b));
"function"===typeof t&&(C=t.call(f,b,C));
switch(typeof C){
case "string":return c(C);
case "number":return isFinite(C)?String(C):"null";
case "boolean":case "null":return String(C);

case "object":if(!C)return"null";
l+=p;
D=[];
if("[object Array]"===Object.prototype.toString.apply(C)){
z=C.length;
for(j=0;
j<z;
j+=1)D[j]=d(j,C)||"null";
s=0===D.length?"[]":l?"[\n"+l+D.join(",\n"+l)+"\n"+v+"]":"["+D.join(",")+"]";
l=v;
return s
}if(t&&"object"===typeof t){
z=t.length;
for(j=0;
j<z;
j+=1)g=t[j],"string"===typeof g&&(s=d(g,C))&&D.push(c(g)+(l?": ":":")+s)
}else for(g in C)Object.hasOwnProperty.call(C,g)&&(s=d(g,C))&&D.push(c(g)+(l?": ":":")+s);
s=0===D.length?"{

}":l?"{
\n"+l+D.join(",\n"+l)+"\n"+
v+"
}":"{
"+D.join(",")+"
}";
l=v;
return s
}
}"function"!==typeof Date.prototype.toJSON&&(Date.prototype.toJSON=function(){
return isFinite(this.valueOf())?this.getUTCFullYear()+"-"+b(this.getUTCMonth()+1)+"-"+b(this.getUTCDate())+"T"+b(this.getUTCHours())+":"+b(this.getUTCMinutes())+":"+b(this.getUTCSeconds())+"Z":null
},String.prototype.toJSON=Number.prototype.toJSON=Boolean.prototype.toJSON=function(){
return this.valueOf()
});
var f=/[\u0000\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,
g=/[\\\"\x00-\x1f\x7f-\x9f\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,l,p,v={
"\b":"\\b","\t":"\\t","\n":"\\n","\f":"\\f","\r":"\\r",'"':'\\"',"\\":"\\\\"
},t;
"function"!==typeof JSON.stringify&&(JSON.stringify=function(b,c,j){
var f;
p=l="";
if("number"===typeof j)for(f=0;
f<j;
f+=1)p+=" ";
else"string"===typeof j&&(p=j);
if((t=c)&&"function"!==typeof c&&("object"!==typeof c||"number"!==typeof c.length))throw Error("JSON.stringify");
return d("",{
"":b
})
});

"function"!==typeof JSON.parse&&(JSON.parse=function(b,c){
function d(b,f){
var g,n,l=b[f];
if(l&&"object"===typeof l)for(g in l)Object.hasOwnProperty.call(l,g)&&(n=d(l,g),void 0!==n?l[g]=n:delete l[g]);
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
var v=new p,p=null;
if(!f)var p=new Audio,t={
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
var u=function(b){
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
v._howls.push(this);
this.load()
};
u.prototype={
load:function(){
var d=this,g=null;
if(!f){
for(var l=0;
l<d._urls.length;
l++){
var p,u;
if(d._format)p=d._format;
else if(u=d._urls[l].toLowerCase().split("?")[0],p=
(p=u.match(/.+\.([^?]+)(\?|$)/))&&2<=p.length?p:u.match(/data\:audio\/([^?]+);
/))p=p[1];
else{
d.on("loaderror");
return
}if(t[p]){
g=d._urls[l];
break
}
}if(g){
d._src=g;
if(d._webAudio){
var D=g;
if(D in b)d._duration=b[D].duration,r(d);
else{
var C=new XMLHttpRequest;
C.open("GET",D,!0);
C.responseType="arraybuffer";
C.onload=function(){
c.decodeAudioData(C.response,function(c){
c&&(b[D]=c,r(d,c))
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
G.volume=v._muted?0:d._volume*v.volume();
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
var p=0<l._pos?l._pos:g._sprite[d][0]/1E3,t=g._sprite[d][1]/1E3-l._pos,r=!(!g._loop&&!g._sprite[d][2]),u="string"===typeof f?f:
Math.round(Date.now()*Math.random())+"",G,P={
id:u,sprite:d,loop:r
};
G=setTimeout(function(){
!g._webAudio&&r&&g.stop(P.id,P.timer).play(d,P.id);
g._webAudio&&!r&&(g._nodeById(P.id).paused=!0,g._nodeById(P.id)._pos=0);
!g._webAudio&&!r&&g.stop(P.id,P.timer);
g.on("end",u)
},1E3*t);
g._onendTimer.push(G);
P.timer=g._onendTimer[g._onendTimer.length-1];
if(g._webAudio){
G=g._sprite[d][0]/1E3;
var M=g._sprite[d][1]/1E3;
l.id=u;
l.paused=!1;
G=[r,G,M];
M=g._nodeById(u);
M.bufferSource=c.createBufferSource();
M.bufferSource.buffer=
b[g._src];
M.bufferSource.connect(M.panner);
M.bufferSource.loop=G[0];
G[0]&&(M.bufferSource.loopStart=G[1],M.bufferSource.loopEnd=G[1]+G[2]);
M.bufferSource.playbackRate.value=g._rate;
g._playStart=c.currentTime;
l.gain.value=g._volume;
"undefined"===typeof l.bufferSource.start?l.bufferSource.noteGrainOn(0,p,t):l.bufferSource.start(0,p,t)
}else if(4===l.readyState)l.id=u,l.currentTime=p,l.muted=v._muted,l.volume=g._volume*v.volume(),setTimeout(function(){
l.play()
},0);
else{
g._clearEndTimer(G);
var za=d,na=
f,sa=function(){
g.play(za,na);
l.removeEventListener("canplaythrough",sa,!1)
};
l.addEventListener("canplaythrough",sa,!1);
return g
}g.on("play");
"function"===typeof f&&f(u);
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
b*v.volume());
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
var l=this,p=Math.abs(b-c),t=b>c?"down":"up",p=p/0.01,r=d/p;
if(!l._loaded)return l.on("load",function(){
l.fade(b,c,d,f,g)
}),l;
l.volume(b,g);
for(var u=1;
u<=p;
u++)(function(){
var b=Math.round(1E3*(l._volume+("up"===t?0.01:-0.01)*u))/1E3;
setTimeout(function(){
l.volume(b,g);
b===c&&f&&f()
},r*u)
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
c=v._howls.indexOf(this);
null!==c&&0<=c&&v._howls.splice(c,1);
delete b[this._src]
}
};
if(d)var r=function(b,c){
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
Howler:v,Howl:u
}
});
"undefined"!==typeof exports&&(exports.Howler=v,exports.Howl=u);
window.Howler=v;
window.Howl=u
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
var v=ig.getVendorAttribute(p,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(p,"getImageDataHD");
var D=b.width/v,C=b.height/v;
l.width=Math.ceil(D);
l.height=Math.ceil(C);
p.drawImage(b,
0,0,D,C);
return 1===v?p.getImageData(c,d,f,g):p.getImageDataHD(c,d,f,g)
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
var v=function(b){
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
for(var n in c)g[n]="function"==typeof c[n]&&"function"==typeof f[n]&&p.test(c[n])?function(b,c){
return function(){
var d=this.parent;
this.parent=f[b];
var g=c.apply(this,arguments);
this.parent=d;
return g
}
}(n,c[n]):c[n];
d.prototype=g;
d.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=v;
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
for(var l=g.getContext("2d"),p=l.getImageData(0,0,c,d),v=0;
v<d;
v++)for(var t=0;
t<c;
t++){
var u=4*(Math.floor(v/b)*this.width+Math.floor(t/b)),r=4*(v*c+t);
p.data[r]=f.data[u];
p.data[r+1]=f.data[u+1];
p.data[r+2]=f.data[u+2];
p.data[r+3]=f.data[u+3]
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
var v=ig.system.scale,t=Math.floor(f*v),u=Math.floor(g*v),r=l?-1:1,j=p?-1:1;
if(l||p)ig.system.context.save(),ig.system.context.scale(r,j);
ig.system.context.drawImage(this.data,
Math.floor(d*f)%this.width*v,Math.floor(d*f/this.width)*g*v,t,u,ig.system.getDrawPos(b)*r-(l?t:0),ig.system.getDrawPos(c)*j-(p?u:0),t,u);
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
20<=c.data[l]?f++:10>=c.data[l]&&f&&(this.widthMap.push(f),this.indices.push(g-f),d++,f=0)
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
d&&(l.addEventListener("canplaythrough",function v(c){
l.removeEventListener("canplaythrough",v,!1);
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
name:"tomb",path:"media/audio/game/tomb"
},{
name:"tombout",path:"media/audio/game/tombout"
},{
name:"submachine",path:"media/audio/game/submachine"
},{
name:"machine",path:"media/audio/game/machine"
},{
name:"bazooka",path:"media/audio/game/bazooka"
},{
name:"shine",path:"media/audio/game/shine"
},{
name:"horror",path:"media/audio/game/horror-start"
},{
name:"jump",path:"media/audio/game/jump"
},{
name:"click",path:"media/audio/game/click"
},{
name:"money",path:"media/audio/game/money"
},{
name:"hoop",path:"media/audio/game/hoop"
},
{
name:"girldie",path:"media/audio/game/girl-die"
},{
name:"mummydie",path:"media/audio/game/mummy-die"
}],debug:!1,init:function(){
ig.ua.mobile?(this.setupJukebox(),this.initSfx()):(this.initSfx(),this.setupDesktopMusic());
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
this.jukebox.player.play(0,!0),this.bgmPlaying=!0):(this.bgmPlaying=!0,ig.music.play())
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
},focusBlurMute:function(){
this.forceMuted||(this.stopBackgroundMusic(),Howler.mute())
},focusBlurUnmute:function(){
!this.forceMuted&&!1==this.changeVolume&&
(this.playBackgroundMusic(),Howler.unmute())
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
"true"===getQueryVariable("webview")?($(window).focus(function(){
ig.ua.mobile&&ig.game&&ig.game.resumeGame();
ig.soundHandler&&ig.soundHandler.focusBlurUnmute()
}),
$(window).blur(function(){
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
this.addSound(this.sfxSoundsToLoad[index].name,this.sfxSoundsToLoad[index].path,
b)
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
},forceLoopBGM:function(){
!this.forceMuted&&this.jukebox&&this.jukebox.player&&(this.jukebox.player.getCurrentTime()||
this.jukebox.player.resume(),this.jukebox.player.settings.spritemap.music&&this.jukebox.player.settings.spritemap.music.loop?this.jukebox.player.getCurrentTime()>=this.jukebox.player.settings.spritemap.music.end&&this.jukebox.player.resume(this.jukebox.player.settings.spritemap.music.start):this.jukebox.player.isPlaying&&this.jukebox.player.isPlaying.loop?this.jukebox.player.getCurrentTime()>=this.jukebox.player.isPlaying.end&&this.jukebox.player.resume(this.jukebox.player.isPlaying.start):this.jukebox.player.backgroundMusic&&
this.jukebox.player.backgroundMusic.loop&&this.jukebox.player.getCurrentTime()>=this.jukebox.player.backgroundMusic.end&&this.jukebox.player.resume(this.jukebox.player.backgroundMusic.start))
}
})
});
ig.baked=!0;

ig.module("impact.impact").requires("dom.ready","impact.loader","impact.system","impact.input","impact.sound","impact.sound-handler").defines(function(){
ig.main=function(b,c,d,f,g,l,p){
ig.system=new ig.System(b,d,f,g,l||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
ig.soundHandler=new ig.SoundHandler;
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
},trace:function(b,c,g,l,p,v){
var t={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},u=Math.ceil(Math.max(Math.abs(g),Math.abs(l))/this.tilesize);
if(1<u)for(var r=g/u,j=l/u,n=0;
n<u&&(r||j)&&!(this._traceStep(t,
b,c,r,j,p,v,g,l,n),b=t.pos.x,c=t.pos.y,t.collision.x&&(g=r=0),t.collision.y&&(l=j=0),t.collision.slope);
n++);
else this._traceStep(t,b,c,g,l,p,v,g,l,0);
return t
},_traceStep:function(b,c,g,l,p,v,t,u,r,j){
b.pos.x+=l;
b.pos.y+=p;
var n=0;
if(l){
var s=0<l?v:0,z=0>l?this.tilesize:0,n=Math.max(Math.floor(g/this.tilesize),0),J=Math.min(Math.ceil((g+t)/this.tilesize),this.height);
l=Math.floor((b.pos.x+s)/this.tilesize);
var D=Math.floor((c+s)/this.tilesize);
if(0<j||l==D||0>D||D>=this.width)D=-1;
if(0<=l&&l<this.width)for(var C=
n;
C<J&&!(-1!=D&&(n=this.data[C][D],1<n&&n<=this.lastSlope&&this._checkTileDef(b,n,c,g,u,r,v,t,D,C)));
C++)if(n=this.data[C][l],1==n||n>this.lastSlope||1<n&&this._checkTileDef(b,n,c,g,u,r,v,t,l,C)){
if(1<n&&n<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=n;
c=b.pos.x=l*this.tilesize-s+z;
u=0;
break
}
}if(p){
s=0<p?t:0;
p=0>p?this.tilesize:0;
n=Math.max(Math.floor(b.pos.x/this.tilesize),0);
z=Math.min(Math.ceil((b.pos.x+v)/this.tilesize),this.width);
C=Math.floor((b.pos.y+s)/this.tilesize);

J=Math.floor((g+s)/this.tilesize);
if(0<j||C==J||0>J||J>=this.height)J=-1;
if(0<=C&&C<this.height)for(l=n;
l<z&&!(-1!=J&&(n=this.data[J][l],1<n&&n<=this.lastSlope&&this._checkTileDef(b,n,c,g,u,r,v,t,l,J)));
l++)if(n=this.data[C][l],1==n||n>this.lastSlope||1<n&&this._checkTileDef(b,n,c,g,u,r,v,t,l,C)){
if(1<n&&n<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=n;
b.pos.y=C*this.tilesize-s+p;
break
}
}
},_checkTileDef:function(b,c,g,l,p,v,t,u,r,j){
var n=this.tiledef[c];
if(!n)return!1;
c=(n[2]-
n[0])*this.tilesize;
var s=(n[3]-n[1])*this.tilesize,z=n[4];
t=g+p+(0>s?t:0)-(r+n[0])*this.tilesize;
u=l+v+(0<c?u:0)-(j+n[1])*this.tilesize;
if(0<c*u-s*t){
if(0>p*-s+v*c)return z;
r=Math.sqrt(c*c+s*s);
j=s/r;
r=-c/r;
var J=t*j+u*r,n=j*J,J=r*J;
if(n*n+J*J>=p*p+v*v)return z||0.5>c*(u-v)-s*(t-p);
b.pos.x=g+p-n;
b.pos.y=l+v-J;
b.collision.slope={
x:c,y:s,nx:j,ny:r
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
var g=d/this.tilesize/ig.system.scale+1,l=f/this.tilesize/ig.system.scale+1,p=b*this.chunkSize/ig.system.scale%this.tilesize,v=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var t=ig.$new("canvas");
t.width=d;
t.height=f;
d=ig.system.context;
ig.system.context=t.getContext("2d");
for(f=0;
f<g;
f++)for(var u=0;
u<l;
u++)if(f+b<this.width&&u+c<this.height){
var r=this.data[u+c][f+b];

r&&this.tiles.drawTile(f*this.tilesize-p,u*this.tilesize-v,r-1,this.tilesize)
}ig.system.context=d;
return t
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
this.repeat&&(b%=this.width*this.tilesize*ig.system.scale,c%=this.height*this.tilesize*ig.system.scale);
var d=Math.max(Math.floor(b/
this.chunkSize),0),f=Math.max(Math.floor(c/this.chunkSize),0),g=Math.ceil((b+ig.system.realWidth)/this.chunkSize),l=Math.ceil((c+ig.system.realHeight)/this.chunkSize),p=this.preRenderedChunks[0].length,v=this.preRenderedChunks.length;
this.repeat||(g=Math.min(g,p),l=Math.min(l,v));
for(var t=0;
f<l;
f++){
for(var u=0,r=d;
r<g;
r++){
var j=this.preRenderedChunks[f%v][r%p],n=-b+r*this.chunkSize-u,s=-c+f*this.chunkSize-t;
ig.system.context.drawImage(j,n,s);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle=
"#f0f",ig.system.context.strokeRect(n,s,this.chunkSize,this.chunkSize));
this.repeat&&j.width<this.chunkSize&&n+j.width<ig.system.realWidth&&(u=this.chunkSize-j.width,g++)
}this.repeat&&j.height<this.chunkSize&&s+j.height<ig.system.realHeight&&(t=this.chunkSize-j.height,l++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),f=(this.scroll.y/this.tilesize).toInt(),g=this.scroll.x%this.tilesize,l=this.scroll.y%this.tilesize,p=-g-this.tilesize,g=ig.system.width+this.tilesize-
g,v=ig.system.height+this.tilesize-l,t=-1,l=-l-this.tilesize;
l<v;
t++,l+=this.tilesize){
var u=t+f;
if(u>=this.height||0>u){
if(!this.repeat)continue;
u=0<u?u%this.height:(u+1)%this.height+this.height-1
}for(var r=-1,j=p;
j<g;
r++,j+=this.tilesize){
b=r+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=0<b?b%this.width:(b+1)%this.width+this.width-1
}if(b=this.data[u][b])(c=this.anims[b-1])?c.draw(j,l):this.tiles.drawTile(j,l,b-1,this.tilesize)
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

},g=Math.floor(d.pos.y/this.cellSize),l=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,p=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,v=Math.floor(d.pos.x/this.cellSize);
v<l;
v++)for(var t=g;
t<p;
t++)if(b[v])if(b[v][t]){
for(var u=b[v][t],r=0;
r<u.length;
r++)d.touches(u[r])&&!f[u[r].id]&&(f[u[r].id]=!0,ig.Entity.checkPair(d,u[r]));
u.push(d)
}else b[v][t]=[d];
else b[v]={

},b[v][t]=[d]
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
l=g.getContext("2d"),p=c.tiles.width*f,v=c.tiles.height*f,t=p/c.tilesize;
l.drawImage(c.tiles.data,0,0,p,v,0,0,t,v/c.tilesize);
l=ig.$new("canvas");
l.width=c.width*f;
l.height=c.height*f;
var u=l.getContext("2d");
ig.game.clearColor&&(u.fillStyle=ig.game.clearColor,u.fillRect(0,0,p,v));
for(v=p=0;
v<c.width;
v++)for(var r=0;
r<c.height;
r++)(p=c.data[r][v])&&u.drawImage(g,Math.floor((p-1)*f%t),Math.floor((p-1)*f/t)*f,f,f,v*f,r*f,f,f);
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
g.appendChild(l);
g.appendChild(t);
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
splashBackground:new ig.Image("media/graphics/splash/desktop/cover.jpg"),splashLoadingBar:new ig.Image("media/graphics/splash/desktop/bar.png"),loadingBarPos:{
x:195,y:368
},init:function(b,c){
this.parent(b,c);
ig.ua.mobile&&_SETTINGS.Ad.Mobile.Preroll.Enabled&&MobileAdInGamePreroll.Initialize()
},end:function(){
this.parent();
var b=0<=document.URL.indexOf("localhost")?500:
3E3;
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
this.splashLoadingBar.draw(this.loadingBarPos.x,this.loadingBarPos.y,0,0,this._drawStatus*this.splashLoadingBar.width,this.splashLoadingBar.height-1.8)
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

},v=0,t=!1,u=!1,r=!1;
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
r=b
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
v=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
u=!0;
t=new ig.Timer;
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
if(!u)return!1;
if(this.delay){
if(t.delta()<this.delay)return;
this.delay=0;
t.reset()
}if(this.paused||this.complete)return!1;
var c=(t.delta()+v)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in p)this.propUpdate(property,b,g,p,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
r&&r.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in g)this.propSet(property,g,b);
v=0;
t.reset();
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
v=0;
t.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
v+=t.delta()
};
this.resume=function(){
this.paused=
!1;
t.reset()
};
this.stop=function(b){
b&&(this.loop=this.complete=this.paused=!1,v+=d,this.update());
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
start:0,end:9.66,loop:!0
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
null!=b?(null!=this.hoveringItem&&"function"==typeof this.hoveringItem.idle&&this.hoveringItem!=b&&this.hoveringItem.idle(),this.hoveringItem=b,this.clickObject(b),this.objectArray=[]):null!=this.hoveringItem&&"function"==typeof this.hoveringItem.idle&&(this.hoveringItem.idle(),this.hoveringItem=null);
this.isClicking&&!this.firstClick?this.firstClick=!0:this.isReleased&&this.firstClick&&(this.firstClick=
!1);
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
ig.module("game.entities.commons.button-control").requires("impact.entity").defines(function(){
EntityButtonControl=ig.Entity.extend({
size:{
x:48,y:48
},type:ig.Entity.TYPE.B,ignorePause:!0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("up",1,[0])
},update:function(){

},clicked:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.boards.board-option").requires("impact.entity").defines(function(){
EntityBoardOption=ig.Entity.extend({
size:{
x:350,y:251
},ignorePause:!0,bgAlpha:0,bgAlphaFadeOut:0.6,zIndex:610,animSheet:new ig.AnimationSheet("media/graphics/sprites/boards/board-option.png",350,251),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.buttonOption=ig.game.getEntitiesByType(EntityBtnOptionSmall)[0];
this.buttonOptionBig=ig.game.getEntitiesByType(EntityButtonOption)[0];
if(this.buttonPause=
ig.game.getEntitiesByType(EntityButtonPause)[0])this.buttonPause.otherPausing=!0;
this.flashTimer=new ig.Timer;
this.tweenIn()
},update:function(){
this.parent();
this.music&&(this.music.pos.y=this.pos.y+165,this.sound.pos.y=this.pos.y+105);
this.flashTimer&&0<this.flashTimer.delta()&&!this.fadeOuting?this.bgAlpha+=0.02:this.fadeOuting&&(this.bgAlpha-=0.025);
0.7<=this.bgAlpha&&(this.bgAlpha=0.7);
0>=this.bgAlpha&&(this.bgAlpha=0);
this.btnClose&&(this.btnClose.pos.x=this.pos.x+this.size.x-70,this.btnClose.pos.y=
this.pos.y+60)
},tweenIn:function(){
this.tween({
pos:{
y:100
}
},0.7,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut,delay:0
}).start()
},tweenOut:function(){
this.fadeOuting=!0;
this.tween({
pos:{
y:-500
}
},0.5,{
onComplete:function(){
this.buttonPause&&(this.buttonPause.otherPausing=!1);
this.buttonOption&&(this.buttonOption.thisClick=!1);
this.buttonOptionBig&&(this.buttonOptionBig.board=!1);
ig.game.paused&&(ig.game.paused=!ig.game.paused);
this.kill()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut,
delay:0
}).start()
},draw:function(){
ig.system.context.fillStyle="rgba(0, 0, 0, "+this.bgAlpha+")";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
this.parent();
this.button||(this.btnClose=ig.game.spawnEntity(EntityBtnCloseOption,this.pos.x+this.size.x-40,this.pos.y+50),this.sound=ig.game.spawnEntity(EntitySound,140*Howler._volume+280,0),this.music=ig.ua.mobile?!1==ig.soundHandler.changeVolume?ig.game.spawnEntity(EntityMusic,140*ig.soundHandler.jukebox.player.context.volume+280,0):
ig.game.spawnEntity(EntityMusic,280,0):ig.game.spawnEntity(EntityMusic,140*ig.music.volume+280,0),this.button=!0)
}
})
});
ig.baked=!0;

ig.module("game.entities.btn-close-option").requires("impact.entity").defines(function(){
EntityBtnCloseOption=ig.Entity.extend({
size:{
x:32,y:23
},ignorePause:!0,type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/buttons/btn-close.png",32,23),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.boardOption=ig.game.getEntitiesByType(EntityBoardOption)[0]
},update:function(){
this.parent();
this.btnMore=ig.game.getEntitiesByType(EntityBtnMoreGames)[0];
this.checkOverlapWithPointer();

this.checkClickOnPause();
ig.game.paused||this.kill()
},clicked:function(){
this.btnMore&&ig.game.showOverlay([this.btnMore.div_layer_name]);
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.tombout);
this.boardOption.tweenOut()
},checkClickOnPause:function(){
ig.game.paused&&this.ignorePause&&this.checkOverlapWithPointer()&&(ig.input.pressed("click")?this.clicked():ig.input.released("click")||(this.click=!0))
},checkOverlapWithPointer:function(){
if(ig.ua.mobile)var b=ig.input.mouse.x/widthRatio+ig.game.screen.x,
c=ig.input.mouse.y/heightRatio+ig.game.screen.y;
else b=ig.input.mouse.x/multiplier+ig.game.screen.x,c=ig.input.mouse.y/multiplier+ig.game.screen.y;
return b>this.pos.x+this.size.x||b<this.pos.x||c>this.pos.y+this.size.y||c<this.pos.y?!1:!0
}
})
});
ig.baked=!0;

ig.module("game.entities.commons.music").requires("impact.entity").defines(function(){
EntityMusic=ig.Entity.extend({
size:{
x:47,y:45
},type:ig.Entity.TYPE.B,ignorePause:!0,dragRelPos:[],animSheet:new ig.AnimationSheet("media/graphics/sprites/buttons/btn-sound.png",47,45),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("up",1,[0])
},update:function(){
this.parent();
this.checkClickOnPause();
this.checkOverlapWithPointer();
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.volume=(this.pos.x-
280)/140;
this.isDragging&&(this.pos.x=this.pointer.pos.x+this.dragRelPos.x,420<=this.pos.x&&(this.pos.x=420),280>=this.pos.x&&(this.pos.x=280));
ig.input.state("click")||(this.isDragging=!1);
ig.ua.mobile?ig.soundHandler.jukebox.player.setVolume(this.volume):ig.music.volume=(this.pos.x-280)/140;
ig.ua.mobile&&(350>=this.pos.x&&1==ig.soundHandler.jukebox.player.context.volume&&(ig.soundHandler.mute(),ig.soundHandler.changeVolume=!0),351<=this.pos.x&&ig.soundHandler.mute&&(ig.soundHandler.unmute(),ig.soundHandler.changeVolume=
!1));
ig.game.paused||this.kill()
},clicked:function(){
this.isDragging=!0;
this.dragRelPos.x=this.pos.x-this.pointer.pos.x
},released:function(){
this.isDragging=!1
},checkClickOnPause:function(){
ig.game.paused&&this.ignorePause&&this.checkOverlapWithPointer()&&(ig.input.pressed("click")?this.clicked():ig.input.released("click")||(this.click=!0))
},checkOverlapWithPointer:function(){
if(ig.ua.mobile)var b=ig.input.mouse.x/widthRatio+ig.game.screen.x,c=ig.input.mouse.y/heightRatio+ig.game.screen.y;
else b=
ig.input.mouse.x/multiplier+ig.game.screen.x,c=ig.input.mouse.y/multiplier+ig.game.screen.y;
return b>this.pos.x+this.size.x||b<this.pos.x||c>this.pos.y+this.size.y||c<this.pos.y?!1:!0
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.sound").requires("impact.entity").defines(function(){
EntitySound=ig.Entity.extend({
size:{
x:47,y:45
},ignorePause:!0,type:ig.Entity.TYPE.B,dragRelPos:[],animSheet:new ig.AnimationSheet("media/graphics/sprites/buttons/btn-sound.png",47,45),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("up",1,[0]);
this.checkSoundTimer=new ig.Timer
},update:function(){
this.parent();
Howler.unmute();
this.checkClickOnPause();
this.checkOverlapWithPointer();
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];

this.isDragging&&(this.pos.x=this.pointer.pos.x+this.dragRelPos.x,420<=this.pos.x&&(this.pos.x=420),280>=this.pos.x&&(this.pos.x=280),this.checkSoundTimer&&0.5<this.checkSoundTimer.delta()&&!this.soundPlay&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.bazooka),this.soundPlay=!0),this.checkSoundTimer&&0.6<this.checkSoundTimer.delta()&&(this.checkSoundTimer.reset(),this.soundPlay=!1));
ig.input.state("click")||(this.isDragging=!1);
Howler._volume=(this.pos.x-280)/140;
ig.game.paused||this.kill()
},
clicked:function(){
this.isDragging=!0;
this.dragRelPos.x=this.pos.x-this.pointer.pos.x
},released:function(){
this.isDragging=!1
},checkClickOnPause:function(){
ig.game.paused&&this.ignorePause&&this.checkOverlapWithPointer()&&(ig.input.pressed("click")?this.clicked():ig.input.released("click")||(this.click=!0))
},checkOverlapWithPointer:function(){
if(ig.ua.mobile)var b=ig.input.mouse.x/widthRatio+ig.game.screen.x,c=ig.input.mouse.y/heightRatio+ig.game.screen.y;
else b=ig.input.mouse.x/multiplier+ig.game.screen.x,
c=ig.input.mouse.y/multiplier+ig.game.screen.y;
return b>this.pos.x+this.size.x||b<this.pos.x||c>this.pos.y+this.size.y||c<this.pos.y?!1:!0
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-option").requires("game.entities.commons.button-control","game.entities.boards.board-option").defines(function(){
EntityButtonOption=EntityButtonControl.extend({
size:{
x:120,y:111
},animSheet:new ig.AnimationSheet("media/graphics/sprites/buttons/btn-option.png",120,111),init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent();
this.btnMore=ig.game.getEntitiesByType(EntityBtnMoreGames)[0]
},clicked:function(){
this.board||(this.btnMore&&ig.game.hideOverlay([this.btnMore.div_layer_name]),
ig.game.paused=!ig.game.paused,this.boardOption=ig.game.spawnEntity(EntityBoardOption,150,-100),this.board=!0,ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.tomb))
}
})
});
ig.baked=!0;

ig.module("game.entities.boards.board-tutorial-desktop").requires("impact.entity").defines(function(){
EntityBoardTutorialDesktop=ig.Entity.extend({
size:{
x:400,y:345
},ignorePause:!0,bgAlpha:0,bgAlphaFadeOut:0.6,zIndex:610,animSheet:new ig.AnimationSheet("media/graphics/sprites/boards/tutorial-desktop.png",400,345),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.flashTimer=new ig.Timer;
this.tweenIn()
},update:function(){
this.parent();
this.btnMore=ig.game.getEntitiesByType(EntityBtnMoreGames)[0];

this.flashTimer&&0<this.flashTimer.delta()&&!this.fadeOuting?this.bgAlpha+=0.02:this.fadeOuting&&(this.bgAlpha-=0.025);
0.7<=this.bgAlpha&&(this.bgAlpha=0.7);
0>=this.bgAlpha&&(this.bgAlpha=0);
ig.input.pressed("click")&&(this.btnMore&&ig.game.showOverlay([this.btnMore.div_layer_name]),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.tombout),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.tombout),this.tweenOut())
},tweenIn:function(){
this.tween({
pos:{
y:50
}
},0.7,{
onComplete:function(){

}.bind(this),
easing:ig.Tween.Easing.Cubic.EaseOut,delay:0
}).start()
},tweenOut:function(){
this.fadeOuting=!0;
this.tween({
pos:{
y:-500
}
},0.5,{
onComplete:function(){
this.buttonOption&&(this.buttonOption.thisClick=!1);
ig.game.paused&&(ig.game.paused=!ig.game.paused);
this.kill()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut,delay:0
}).start()
},draw:function(){
ig.system.context.fillStyle="rgba(0, 0, 0, "+this.bgAlpha+")";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.boards.board-tutorial-mobile").requires("impact.entity").defines(function(){
EntityBoardTutorialMobile=ig.Entity.extend({
size:{
x:400,y:345
},ignorePause:!0,bgAlpha:0,bgAlphaFadeOut:0.6,zIndex:610,animSheet:new ig.AnimationSheet("media/graphics/sprites/boards/tutorial-mobile.png",400,345),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.flashTimer=new ig.Timer;
this.tweenIn()
},update:function(){
this.parent();
this.btnMore=ig.game.getEntitiesByType(EntityBtnMoreGames)[0];

this.flashTimer&&0<this.flashTimer.delta()&&!this.fadeOuting?this.bgAlpha+=0.01:this.fadeOuting&&(this.bgAlpha-=0.025);
0.7<=this.bgAlpha&&(this.bgAlpha=0.7);
0>=this.bgAlpha&&(this.bgAlpha=0);
ig.input.pressed("click")&&(this.btnMore&&ig.game.showOverlay([this.btnMore.div_layer_name]),this.tweenOut())
},tweenIn:function(){
this.tween({
pos:{
y:50
}
},1.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut,delay:0
}).start()
},tweenOut:function(){
this.fadeOuting=!0;
this.tween({
pos:{
y:-500
}
},
0.5,{
onComplete:function(){
this.buttonOption&&(this.buttonOption.thisClick=!1);
ig.game.paused&&(ig.game.paused=!ig.game.paused);
this.kill()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut,delay:0
}).start()
},draw:function(){
ig.system.context.fillStyle="rgba(0, 0, 0, "+this.bgAlpha+")";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-tutorial").requires("game.entities.commons.button-control","game.entities.boards.board-tutorial-desktop","game.entities.boards.board-tutorial-mobile").defines(function(){
EntityButtonTutorial=EntityButtonControl.extend({
size:{
x:120,y:111
},animSheet:new ig.AnimationSheet("media/graphics/sprites/buttons/btn-tutorial.png",120,111),init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent();
this.btnMore=ig.game.getEntitiesByType(EntityBtnMoreGames)[0];

ig.game.paused?this.board=!0:ig.game.paused||(this.board=!1)
},clicked:function(){
this.board||(this.btnMore&&ig.game.hideOverlay([this.btnMore.div_layer_name]),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.tomb),ig.game.paused=!ig.game.paused,this.board=ig.ua.mobile?ig.game.spawnEntity(EntityBoardTutorialMobile,130,-500):ig.game.spawnEntity(EntityBoardTutorialDesktop,130,-500))
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.btn-more-games").requires("game.entities.commons.button-control").defines(function(){
EntityBtnMoreGames=EntityButtonControl.extend({
size:{
x:120,y:111
},clicked:!1,ignorePause:!0,type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/buttons/btn-more-game.png",120,111),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
},update:function(){
this.parent();
this.spawnDiv()
},clicked:function(){
this.clicked=!0
},ready:function(){
setTimeout(this.spawnDiv(),
5)
},spawnDiv:function(){
this.canSpawnDiv||(this.canSpawnDiv=!0,_SETTINGS.MoreGames.Enabled?this.checkClickableLayer(this.divLayerName?this.divLayerName:"more-games",_SETTINGS.MoreGames.Link,!0):this.kill())
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==b)return!0;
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

ig.module("game.entities.buttons.button-play").requires("game.entities.commons.button-control","game.entities.pointer").defines(function(){
EntityButtonPlay=EntityButtonControl.extend({
size:{
x:119,y:112
},bgAlpha:0,zIndex:700,animSheet:new ig.AnimationSheet("media/graphics/sprites/buttons/btn-play.png",119,112),init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.pointer=ig.game.spawnEntity(EntityPointer,0,0));
this.flashTimer=new ig.Timer
},update:function(){
this.parent();
this.btnMore=ig.game.getEntitiesByType(EntityBtnMoreGames)[0];

this.flashTimer&&0<this.flashTimer.delta()&&!this.fadeOuting&&(this.bgAlpha+=0.02);
this.clickTimer&&0.7<this.clickTimer.delta()&&(ig.game.paused=!ig.game.paused,ig.game.director.jumpTo(LevelGame))
},clicked:function(){
this.btnMore&&ig.game.hideOverlay([this.btnMore.div_layer_name]);
ig.game.paused=!ig.game.paused;
ig.music.stop();
this.bgAlpha=0;
this.gameStarted=!0;
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.horror);
this.clickTimer=new ig.Timer
},draw:function(){
this.parent();
this.gameStarted&&(ig.system.context.fillStyle=
"rgba(0, 0, 0, "+this.bgAlpha+")",ig.system.context.fillRect(0,0,ig.system.width,ig.system.height))
}
})
});
ig.baked=!0;

ig.module("game.levels.main-menu").requires("impact.image","game.entities.buttons.button-option","game.entities.buttons.button-tutorial","game.entities.buttons.btn-more-games","game.entities.buttons.button-play").defines(function(){
LevelMainMenu={
entities:[{
type:"EntityButtonOption",x:476,y:184
},{
type:"EntityButtonTutorial",x:424,y:56
},{
type:"EntityBtnMoreGames",x:68,y:140,settings:{
div_layer_name:"more-games"
}
},{
type:"EntityButtonPlay",x:132,y:8
}],layer:[{
name:"new_layer_0",width:20,height:15,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/sprites/background/background.png",repeat:!1,preRender:!0,distance:"1",tilesize:32,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20],[21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100],[101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,
116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140],[141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220],[221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,
239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260],[261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300]]
}]
};
LevelMainMenuResources=[new ig.Image("media/graphics/sprites/background/background.png")]
});
ig.baked=!0;

ig.module("game.entities.effects.effect-gun").requires("impact.entity").defines(function(){
EntityEffectGun=ig.Entity.extend({
size:{
x:232,y:20
},zIndex:300,animSheet:new ig.AnimationSheet("media/graphics/sprites/effect/effect-gun.png",232,50),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("gun1",0.02,[0,1,2,3,4]);
this.addAnim("gun2",0.02,[5,6,7,8,9]);
this.addAnim("gun3",0.02,[10,11,12,13,14]);
this.character=ig.game.getEntitiesByType(EntityGun3)[0];
this.character.gun1?this.currentAnim=this.anims.gun1:
this.character.gun2?this.currentAnim=this.anims.gun2:this.character.gun3&&(this.currentAnim=this.anims.gun3)
},update:function(){
this.parent();
(this.currentAnim==this.anims.gun1||this.currentAnim==this.anims.gun2||this.currentAnim==this.anims.gun3)&&this.currentAnim.loopCount&&this.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.commons.game-storage").requires("impact.entity").defines(function(){
EntityGameStorage=ig.Entity.extend({
TOTALGOLD:"GOLD",TOTALZOMBIEKILLED:"ZOMBIEKILLED",CURRENTMETER:"METER",HIGHRECORD:"RECORD",TYPEOFGUN:"GUN",GUN3:"GUN3PURCHASED",GUN2:"GUN2PURCHASED",init:function(b,c,d){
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

ig.module("game.entities.characters.gun3").requires("impact.entity","game.entities.effects.effect-gun","game.entities.commons.game-storage").defines(function(){
EntityGun3=EntityGameStorage.extend({
size:{
x:50,y:70
},offset:{
x:20,y:30
},zIndex:300,animSheet:new ig.AnimationSheet("media/graphics/sprites/character/character-noHelmet.png",120,120),control:null,pointer:null,weight:1700,isJumping:!1,jumpStage:0,velY:0,killed:!1,isDropping:!1,dropFrom:[],isStopped:!1,startShoot:!1,gun1:!1,gun2:!1,gun3:!1,init:function(b,
c,d){
ig.music.play();
this.parent(b,c,d);
this.addAnim("run3",0.1,[0,1,2,3,4,5,6,7]);
this.addAnim("run1",0.1,[9,10,11,12,13,14,15,16]);
this.addAnim("run2",0.1,[18,19,20,21,22,23,24,25]);
this.addAnim("jump3",0.15,[3,4,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8]);
this.addAnim("jump1",0.15,[12,13,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17]);
this.addAnim("jump2",0.15,[21,22,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26]);
this.addAnim("ko",1,[27]);
this.shootTimer=new ig.Timer;
ig.game.storage&&this.supports_local_storage()&&
(ig.game.storage.isSet(this.TYPEOFGUN)?(b=ig.game.storage.getInt(this.GUN2),c=ig.game.storage.getInt(this.GUN3),d=ig.game.storage.getInt(this.TYPEOFGUN),1==d?(this.gun1=!0,this.gun3=this.gun2=!1):2==d&&1==b?(this.gun1=!1,this.gun2=!0,this.gun3=!1):3==d&&1==c?(this.gun2=this.gun1=!1,this.gun3=!0):(ig.game.storage.set(this.TYPEOFGUN,1),this.gun1=!0,this.gun3=this.gun2=!1)):(ig.game.storage.set(this.TYPEOFGUN,1),this.gun1=!0,this.gun3=this.gun2=!1))
},ready:function(){
this.control=ig.game.getEntitiesByType(EntityGameControl)[0];

this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},update:function(){
this.parent();
this.isStopped&&this.shootTimer&&(0<this.shootTimer.delta()&&0.6>this.shootTimer.delta())&&(this.pos.x+=2);
if(ig.game.storage&&this.supports_local_storage())if(ig.game.storage.isSet(this.TYPEOFGUN)){
var b=ig.game.storage.getInt(this.GUN2),c=ig.game.storage.getInt(this.GUN3),d=ig.game.storage.getInt(this.TYPEOFGUN);
1==d?(this.gun1=!0,this.gun3=this.gun2=!1):2==d&&1==b?(this.gun1=!1,this.gun2=!0,this.gun3=!1):
3==d&&1==c?(this.gun2=this.gun1=!1,this.gun3=!0):(d=1,this.currentAnim==this.anims.run2?(this.currentAnim=this.anims.run2,ig.game.storage.set(this.TYPEOFGUN,2),this.gun1=!1,this.gun2=!0):(this.currentAnim=this.anims.run1,ig.game.storage.set(this.TYPEOFGUN,d),this.gun1=!0,this.gun2=!1),this.gun3=!1)
}else d=1,this.currentAnim==this.anims.run2?(this.currentAnim=this.anims.run2,ig.game.storage.set(this.TYPEOFGUN,2),this.gun1=!1,this.gun2=!0):(this.currentAnim=this.anims.run1,ig.game.storage.set(this.TYPEOFGUN,
d),this.gun1=!0,this.gun2=!1),this.gun3=!1;
this.shoot();
this.isJumping?(this.pos.y+=this.velY*ig.system.tick,this.checkJumpCollisions(),this.pos.y+this.size.y>this.control.floorLine&&(this.pos.y=this.control.floorLine-this.size.y,this.isJumping=!1,this.velY=this.jumpStage=0,!this.isStopped&&ig.game.storage&&this.supports_local_storage()&&(ig.game.storage.isSet(this.TYPEOFGUN)?(b=ig.game.storage.getInt(this.GUN2),c=ig.game.storage.getInt(this.GUN3),d=ig.game.storage.getInt(this.TYPEOFGUN),1==d?(this.currentAnim=
this.anims.run1,this.gun1=!0,this.gun3=this.gun2=!1):2==d&&1==b?(this.currentAnim=this.anims.run2,this.gun1=!1,this.gun2=!0,this.gun3=!1):3==d&&1==c?(this.currentAnim=this.anims.run3,this.gun2=this.gun1=!1,this.gun3=!0):(d=1,this.currentAnim==this.anims.run2?(this.currentAnim=this.anims.run2,ig.game.storage.set(this.TYPEOFGUN,2),this.gun1=!1,this.gun2=!0):(this.currentAnim=this.anims.run1,ig.game.storage.set(this.TYPEOFGUN,d),this.gun1=!0,this.gun2=!1),this.gun3=!1)):(d=1,this.currentAnim==this.anims.run2?
(this.currentAnim=this.anims.run2,ig.game.storage.set(this.TYPEOFGUN,2),this.gun1=!1,this.gun2=!0):(this.currentAnim=this.anims.run1,ig.game.storage.set(this.TYPEOFGUN,d),this.gun1=!0,this.gun2=!1),this.gun3=!1))),this.velY+=this.weight*ig.system.tick):this.isDropping&&(this.pos.y+=this.velY*ig.system.tick,this.checkDropCollisions(),this.velY+=this.weight*ig.system.tick)
},shoot:function(){
if(!1==this.killed&&this.startShoot)if(this.currentAnim==this.anims.run1||this.currentAnim==this.anims.jump1){
if(this.shootTimer&&
0.1<this.shootTimer.delta()){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.submachine);
this.bullet=ig.game.spawnEntity(EntityBullet1,this.pos.x+this.size.x-5,this.pos.y+this.size.y/2-10);
switch(Math.floor(3*Math.random())+1){
case 1:this.effect1=ig.game.spawnEntity(EntityEffectGun,this.pos.x+this.size.x-5,this.pos.y+this.size.y/2-37);
break;
case 2:this.effect2=ig.game.spawnEntity(EntityEffectGun,this.pos.x+this.size.x-5,this.pos.y+this.size.y/2-43);
break;
case 3:this.effect3=ig.game.spawnEntity(EntityEffectGun,
this.pos.x+this.size.x-5,this.pos.y+this.size.y/2-40)
}this.shootTimer.reset()
}
}else if(this.currentAnim==this.anims.run2||this.currentAnim==this.anims.jump2){
if(this.shootTimer&&0.15<this.shootTimer.delta()){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.machine);
this.bullet=ig.game.spawnEntity(EntityBullet2,this.pos.x+2*this.size.x-40,this.pos.y+this.size.y/2-10);
switch(Math.floor(3*Math.random())+1){
case 1:this.effect4=ig.game.spawnEntity(EntityEffectGun,this.pos.x+2*this.size.x-40,this.pos.y+
this.size.y/2-30);
break;
case 2:this.effect5=ig.game.spawnEntity(EntityEffectGun,this.pos.x+2*this.size.x-40,this.pos.y+this.size.y/2-33);
break;
case 3:this.effect6=ig.game.spawnEntity(EntityEffectGun,this.pos.x+2*this.size.x-40,this.pos.y+this.size.y/2-27)
}this.shootTimer.reset()
}
}else if((this.currentAnim==this.anims.run3||this.currentAnim==this.anims.jump3)&&this.shootTimer&&0.5<this.shootTimer.delta()){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.bazooka);
this.bullet=ig.game.spawnEntity(EntityBullet3,
this.pos.x+2*this.size.x-20,this.pos.y+this.size.y/2-10);
switch(Math.floor(3*Math.random())+1){
case 1:this.effect7=ig.game.spawnEntity(EntityEffectGun,this.pos.x+2*this.size.x-20,this.pos.y+this.size.y/2-30);
break;
case 2:this.effect8=ig.game.spawnEntity(EntityEffectGun,this.pos.x+2*this.size.x-20,this.pos.y+this.size.y/2-33);
break;
case 3:this.effect9=ig.game.spawnEntity(EntityEffectGun,this.pos.x+2*this.size.x-20,this.pos.y+this.size.y/2-36)
}this.shootTimer.reset()
}
},jump:function(){
this.isDropping&&
(this.isDropping=!1,this.velY=0);
if(!(1<this.jumpStage)){
this.isJumping=!0;
if(ig.game.storage&&this.supports_local_storage())if(ig.game.storage.isSet(this.TYPEOFGUN)){
var b=ig.game.storage.getInt(this.GUN2),c=ig.game.storage.getInt(this.GUN3),d=ig.game.storage.getInt(this.TYPEOFGUN);
1==d?(this.currentAnim=this.anims.jump1.rewind(),this.gun1=!0,this.gun3=this.gun2=!1):2==d&&1==b?(this.currentAnim=this.anims.jump2.rewind(),this.gun1=!1,this.gun2=!0,this.gun3=!1):3==d&&1==c?(this.currentAnim=this.anims.jump3.rewind(),
this.gun2=this.gun1=!1,this.gun3=!0):(d=1,this.currentAnim==this.anims.jump2?(this.currentAnim=this.anims.jump2,ig.game.storage.set(this.TYPEOFGUN,2),this.gun1=!1,this.gun2=!0):(this.currentAnim=this.anims.jump1.rewind(),ig.game.storage.set(this.TYPEOFGUN,d),this.gun1=!0,this.gun2=!1),this.gun3=!1)
}else d=1,this.currentAnim==this.anims.jump2?(this.currentAnim=this.anims.jump2,ig.game.storage.set(this.TYPEOFGUN,2),this.gun1=!1,this.gun2=!0):(this.currentAnim=this.anims.jump1.rewind(),ig.game.storage.set(this.TYPEOFGUN,
d),this.gun1=!0,this.gun2=!1),this.gun3=!1;
0==this.jumpStage?this.velY+=-650:1==this.jumpStage&&(this.velY+=-350);
this.jumpStage+=1
}
},drop:function(){
if(!this.isDropping&&this.control&&!(this.control.floorLine<=this.pos.y+this.size.y)){
this.isDropping=!0;
if(ig.game.storage&&this.supports_local_storage())if(ig.game.storage.isSet(this.TYPEOFGUN)){
var b=ig.game.storage.getInt(this.GUN2),c=ig.game.storage.getInt(this.GUN3),d=ig.game.storage.getInt(this.TYPEOFGUN);
1==d?(this.currentAnim=this.anims.jump1.rewind(),
this.gun1=!0,this.gun3=this.gun2=!1):2==d&&1==b?(this.currentAnim=this.anims.jump2.rewind(),this.gun1=!1,this.gun2=!0,this.gun3=!1):3==d&&1==c?(this.currentAnim=this.anims.jump3.rewind(),this.gun2=this.gun1=!1,this.gun3=!0):(d=1,this.currentAnim==this.anims.jump2?(this.currentAnim=this.anims.jump2,ig.game.storage.set(this.TYPEOFGUN,2),this.gun1=!1,this.gun2=!0):(this.currentAnim=this.anims.jump1.rewind(),ig.game.storage.set(this.TYPEOFGUN,d),this.gun1=!0,this.gun2=!1),this.gun3=!1)
}else d=1,this.currentAnim==
this.anims.jump2?(this.currentAnim=this.anims.jump2,ig.game.storage.set(this.TYPEOFGUN,2),this.gun1=!1,this.gun2=!0):(this.currentAnim=this.anims.jump1.rewind(),ig.game.storage.set(this.TYPEOFGUN,d),this.gun1=!0,this.gun2=!1),this.gun3=!1;
b={

};
b.x=this.pos.x;
b.y=this.pos.y+this.size.y;
b.w=2*this.size.x;
b.h=1;
for(c=0;
c<this.control.platforms.length;
c++){
var d=this.control.platforms[c],f={

};
f.x=d.pos.x;
f.y=d.pos.y;
f.w=d.size.x;
f.h=d.size.y;
this.aabbCheck(b,f)&&this.dropFrom.push(d)
}this.velY=this.weight*
ig.system.tick
}
},stop:function(){
this.isStopped=!0;
this.currentAnim=this.anims.ko;
this.killed=!0
},aabbCheck:function(b,c){
return b.x+b.w>c.x&&b.x<c.x+c.w&&b.y+b.h>c.y&&b.y<c.y+c.h?!0:!1
},checkJumpCollisions:function(){
if(!this.control||0>=this.velY)return!1;
var b=this.velY*ig.system.tick,c={

};
c.x=this.pos.x+this.size.x-1;
c.y=this.pos.y+this.size.y-(1+b);
c.w=1;
c.h=1+b;
for(b=0;
b<this.control.platforms.length;
b++){
var d=this.control.platforms[b],f={

};
f.x=d.pos.x;
f.y=d.pos.y;
f.w=d.size.x;
f.h=d.size.y;

if(this.aabbCheck(c,f))return this.pos.y=d.pos.y-this.size.y,this.isJumping=!1,this.velY=this.jumpStage=0,!this.isStopped&&ig.game.storage&&this.supports_local_storage()&&(ig.game.storage.isSet(this.TYPEOFGUN)?(c=ig.game.storage.getInt(this.GUN2),b=ig.game.storage.getInt(this.GUN3),d=ig.game.storage.getInt(this.TYPEOFGUN),1==d?(this.currentAnim=this.anims.run1.rewind(),this.gun1=!0,this.gun3=this.gun2=!1):2==d&&1==c?(this.currentAnim=this.anims.run2.rewind(),this.gun1=!1,this.gun2=!0,this.gun3=!1):
3==d&&1==b?(this.currentAnim=this.anims.run3.rewind(),this.gun2=this.gun1=!1,this.gun3=!0):(d=1,this.currentAnim==this.anims.run2?(this.currentAnim=this.anims.run2,ig.game.storage.set(this.TYPEOFGUN,2),this.gun1=!1,this.gun2=!0):(this.currentAnim=this.anims.run1.rewind(),ig.game.storage.set(this.TYPEOFGUN,d),this.gun1=!0,this.gun2=!1),this.gun3=!1)):(d=1,this.currentAnim==this.anims.run2?(this.currentAnim=this.anims.run2,ig.game.storage.set(this.TYPEOFGUN,2),this.gun1=!1,this.gun2=!0):(this.currentAnim=
this.anims.run1.rewind(),ig.game.storage.set(this.TYPEOFGUN,d),this.gun1=!0,this.gun2=!1),this.gun3=!1)),!0
}return!1
},checkDropCollisions:function(){
if(!this.control||0>=this.velY)return!1;
var b=this.velY*ig.system.tick,c={

};
c.x=this.pos.x+this.size.x-1;
c.y=this.pos.y+this.size.y-(1+b);
c.w=1;
c.h=1+b;
for(b=0;
b<this.control.platforms.length;
b++){
for(var d=this.control.platforms[b],f=!1,g=0;
g<this.dropFrom.length;
g++)if(d==this.dropFrom[g]){
f=!0;
break
}if(!f&&(f={

},f.x=d.pos.x,f.y=d.pos.y,f.w=d.size.x,
f.h=d.size.y,this.aabbCheck(c,f)))return this.pos.y=d.pos.y-this.size.y,this.isDropping=!1,this.dropFrom=[],this.velY=0,!this.isStopped&&ig.game.storage&&this.supports_local_storage()&&(ig.game.storage.isSet(this.TYPEOFGUN)?(c=ig.game.storage.getInt(this.GUN2),b=ig.game.storage.getInt(this.GUN3),d=ig.game.storage.getInt(this.TYPEOFGUN),1==d?(this.currentAnim=this.anims.run1.rewind(),this.gun1=!0,this.gun3=this.gun2=!1):2==d&&1==c?(this.currentAnim=this.anims.run2.rewind(),this.gun1=!1,this.gun2=!0,
this.gun3=!1):3==d&&1==b?(this.currentAnim=this.anims.run3.rewind(),this.gun2=this.gun1=!1,this.gun3=!0):(d=1,this.currentAnim==this.anims.run2?(this.currentAnim=this.anims.run2,ig.game.storage.set(this.TYPEOFGUN,2),this.gun1=!1,this.gun2=!0):(this.currentAnim=this.anims.run1.rewind(),ig.game.storage.set(this.TYPEOFGUN,d),this.gun1=!0,this.gun2=!1),this.gun3=!1)):(d=1,this.currentAnim==this.anims.run2?(this.currentAnim=this.anims.run2,ig.game.storage.set(this.TYPEOFGUN,2),this.gun1=!1,this.gun2=!0):
(this.currentAnim=this.anims.run1.rewind(),ig.game.storage.set(this.TYPEOFGUN,d),this.gun1=!0,this.gun2=!1),this.gun3=!1)),!0
}this.control.floorLine<=this.pos.y+this.size.y&&(this.pos.y=this.control.floorLine-this.size.y,this.isDropping=!1,this.dropFrom=[],this.velY=0,!this.isStopped&&ig.game.storage&&this.supports_local_storage()&&(ig.game.storage.isSet(this.TYPEOFGUN)?(c=ig.game.storage.getInt(this.GUN2),b=ig.game.storage.getInt(this.GUN3),d=ig.game.storage.getInt(this.TYPEOFGUN),1==d?(this.currentAnim=
this.anims.run1.rewind(),this.gun1=!0,this.gun3=this.gun2=!1):2==d&&1==c?(this.currentAnim=this.anims.run2.rewind(),this.gun1=!1,this.gun2=!0,this.gun3=!1):3==d&&1==b?(this.currentAnim=this.anims.run3.rewind(),this.gun2=this.gun1=!1,this.gun3=!0):(this.currentAnim==this.anims.run2?(this.currentAnim=this.anims.run2,ig.game.storage.set(this.TYPEOFGUN,2),this.gun1=!1,this.gun2=!0):(d=1,this.currentAnim==this.anims.run2?(this.currentAnim=this.anims.run2,ig.game.storage.set(this.TYPEOFGUN,2),this.gun1=
!1,this.gun2=!0):(this.currentAnim=this.anims.run1.rewind(),ig.game.storage.set(this.TYPEOFGUN,d),this.gun1=!0,this.gun2=!1)),this.gun3=!1)):(d=1,this.currentAnim=this.anims.run1.rewind(),ig.game.storage.set(this.TYPEOFGUN,d),this.gun1=!0,this.gun3=this.gun2=!1)));
return!1
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.bullet1").requires("impact.entity").defines(function(){
EntityBullet1=ig.Entity.extend({
size:{
x:10,y:10
},type:ig.Entity.TYPE.NONE,checkAgainst:ig.Entity.TYPE.B,collides:ig.Entity.COLLIDES.PASSIVE,zIndex:300,xVel:5E3,damage:0.5,init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent();
this.maxVel.x=5E3;
700<=this.pos.x&&this.kill();
this.vel.x+=this.xVel*ig.system.tick
},check:function(b){
if((b instanceof EntityEnemyMummies||b instanceof EntityGameBigstone)&&
!1==b.killed)b.initShock(),b.health-=1,this.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.bullet2").requires("impact.entity").defines(function(){
EntityBullet2=ig.Entity.extend({
size:{
x:10,y:10
},type:ig.Entity.TYPE.NONE,checkAgainst:ig.Entity.TYPE.B,collides:ig.Entity.COLLIDES.PASSIVE,zIndex:300,xVel:5E3,damage:1.5,init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent();
this.maxVel.x=5E3;
700<=this.pos.x&&this.kill();
this.vel.x+=this.xVel*ig.system.tick
},check:function(b){
if(b instanceof EntityEnemyMummies||b instanceof EntityGameBigstone)b.initShock(),
b.health-=2,this.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.bullet3").requires("impact.entity").defines(function(){
EntityBullet3=ig.Entity.extend({
size:{
x:10,y:10
},type:ig.Entity.TYPE.NONE,checkAgainst:ig.Entity.TYPE.B,collides:ig.Entity.COLLIDES.PASSIVE,zIndex:300,xVel:5E3,damage:1,init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent();
this.maxVel.x=5E3;
700<=this.pos.x&&this.kill();
this.vel.x+=this.xVel*ig.system.tick
},check:function(b){
if((b instanceof EntityEnemyMummies||b instanceof EntityGameBigstone)&&
!1==b.killed)b.initShock(),b.health-=100,this.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.decorate.decorate-plateform").requires("impact.entity").defines(function(){
EntityDecoratePlateform=ig.Entity.extend({
zIndex:120,size:{
x:190,y:1
},offset:{
x:0,y:23
},animSheet:new ig.AnimationSheet("media/graphics/sprites/decorate/platform.png",190,87),control:null,pointer:null,type:1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("left",0.1,[0]);
this.addAnim("mid1",0.1,[1]);
this.addAnim("mid2",0.1,[2]);
this.addAnim("right",0.1,[3]);
this.currentAnim=this.anims.mid1;
this.ready()
},
ready:function(){

},draw:function(){
this.parent()
},update:function(){
this.parent()
},setType:function(b){
this.type!=b&&(0==b?(1==this.type||2==this.type?(this.offset.x=12,this.pos.x+=12,this.size.x-=12):3==this.type&&(this.offset.x=12,this.pos.x+=12),this.type=b,this.currentAnim=this.anims.left):1==b?(0==this.type?(this.offset.x=0,this.pos.x-=12):3==this.type&&(this.size.x+=12),this.type=b,this.currentAnim=this.anims.mid1):2==b?(0==this.type?(this.offset.x=0,this.pos.x-=12):3==this.type&&(this.size.x+=
12),this.type=b,this.currentAnim=this.anims.mid2):3==b&&(1==this.type||2==this.type?this.size.x-=12:1==this.type&&(this.offset.x=0,this.pos.x-=12),this.type=b,this.currentAnim=this.anims.right))
}
})
});
ig.baked=!0;

ig.module("game.entities.effects.effect-mummy-blood").requires("impact.entity").defines(function(){
EntityEffectMummyBlood=ig.Entity.extend({
size:{
x:70,y:63
},zIndex:400,animSheet:new ig.AnimationSheet("media/graphics/sprites/effect/effect-mummy-blood.png",70,63),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("blood",0.05,[0,1,2,3,4,5])
},update:function(){
this.parent();
this.currentAnim==this.anims.blood&&this.currentAnim.loopCount&&this.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.effects.effect-sparkle-mummy").requires("impact.entity").defines(function(){
EntityEffectSparkleMummy=ig.Entity.extend({
size:{
x:50,y:68
},zIndex:600,attactPoint1:{
x:300,y:-18
},animSheet:new ig.AnimationSheet("media/graphics/sprites/effect/effect-sparkle-mummy.png",50,68),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0,1,2,1]);
this.UI=ig.game.getEntitiesByType(EntityBoardUi)[0];
this.tweenOut()
},update:function(){
this.parent()
},tweenOut:function(){
this.tween({
pos:{
x:this.attactPoint1.x
}
},
1.5,{
onComplete:function(){
this.UI.zombieKilled+=1;
this.kill()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut,delay:0.5
}).start();
this.tween({
pos:{
y:this.attactPoint1.y
}
},1.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Back.EaseOut,delay:0.5
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.enemy-mummies").requires("impact.entity","game.entities.effects.effect-mummy-blood","game.entities.effects.effect-sparkle-mummy").defines(function(){
EntityEnemyMummies=ig.Entity.extend({
size:{
x:50,y:90
},offset:{
x:35,y:10
},zIndex:150,health:10,floorLine:0,type:0,killed:!1,type:ig.Entity.TYPE.B,collides:ig.Entity.COLLIDES.PASSIVE,duration:0.5,strength:1,rotateLeft:!0,rotateRight:!1,left:-0.1,right:0.1,animSheet:new ig.AnimationSheet("media/graphics/sprites/character/mummy.png",
100,100),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("run",0.2,[0,1,2,3]);
this.addAnim("died",0.2,[5,6,6,7,8]);
this.UI=ig.game.getEntitiesByType(EntityBoardUi)[0];
this.bloodBar=ig.game.spawnEntity(EntityMummiesBlood,this.pos.x-10,this.pos.y-20);
this.character=ig.game.getEntitiesByType(EntityGun3)[0]
},initShock:function(){
this.shockTimer=new ig.Timer;
this.shockTimer.set(this.duration);
this.killed||this.bloodS()
},resetShock:function(){
this.stopShake=!0
},shock:function(){
if(this.shockTimer&&
-0.2>this.shockTimer.delta()){
var b=this.shockTimer.delta(),c=this.strength*Math.pow(-b/this.duration,2);
0.5<c&&(this.pos.x+=Math.random().map(0,1,-c,c),this.pos.y+=Math.random().map(0,1,-c,c))
}-0.4<b&&(this.resetShock(),this.pos.x=this.pos.x,this.pos.y=this.pos.y)
},update:function(){
this.bloodBar&&(this.bloodBar.pos.x=this.pos.x-10,this.bloodBar.pos.y=this.pos.y-20);
10==this.health?this.bloodBar.currentAnim=this.bloodBar.anims.l9:9==this.health?this.bloodBar.currentAnim=this.bloodBar.anims.l8:8==
this.health?this.bloodBar.currentAnim=this.bloodBar.anims.l7:7==this.health?this.bloodBar.currentAnim=this.bloodBar.anims.l6:6==this.health?this.bloodBar.currentAnim=this.bloodBar.anims.l5:5==this.health?this.bloodBar.currentAnim=this.bloodBar.anims.l4:4==this.health?this.bloodBar.currentAnim=this.bloodBar.anims.l3:3==this.health?this.bloodBar.currentAnim=this.bloodBar.anims.l2:2==this.health?this.bloodBar.currentAnim=this.bloodBar.anims.l1:1==this.health?this.bloodBar.currentAnim=this.bloodBar.anims.l1:
(0>=this.health||-20>=this.pos.x)&&this.bloodBar.kill();
this.blood1?(this.blood1.pos.x=this.pos.x-45,this.blood1.pos.y=this.pos.y):this.blood2?(this.blood2.pos.x=this.pos.x-45,this.blood2.pos.y=this.pos.y+20):this.blood3?(this.blood3.pos.x=this.pos.x-35,this.blood3.pos.y=this.pos.y+30):this.blood4?(this.blood4.pos.x=this.pos.x-40,this.blood4.pos.y=this.pos.y+15):this.blood5&&(this.blood5.pos.x=this.pos.x-38,this.blood5.pos.y=this.pos.y-25);
this.parent();
ig.game.sortEntitiesDeferred();
this.shock();

this.ready();
0>=this.health&&(this.diePlaying||(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.mummydie),this.effect=ig.game.spawnEntity(EntityEffectSparkleMummy,this.pos.x,this.pos.y),this.currentAnim=this.anims.died.rewind(),this.diePlaying=!0),this.killed=!0);
this.currentAnim==this.anims.died&&this.currentAnim.loopCount&&this.kill()
},ready:function(){
this.control=ig.game.getEntitiesByType(EntityGameControl)[0];
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.floorLine=this.pos.y+
this.size.y
},bloodS:function(){
switch(Math.floor(5*Math.random())+1){
case 1:this.blood1=ig.game.spawnEntity(EntityEffectMummyBlood,this.pos.x,this.pos.y);
break;
case 2:this.blood2=ig.game.spawnEntity(EntityEffectMummyBlood,this.pos.x-20,this.pos.y+20);
break;
case 3:this.blood3=ig.game.spawnEntity(EntityEffectMummyBlood,this.pos.x-10,this.pos.y+20);
break;
case 4:this.blood4=ig.game.spawnEntity(EntityEffectMummyBlood,this.pos.x+20,this.pos.y+15);
break;
case 5:this.blood5=ig.game.spawnEntity(EntityEffectMummyBlood,
this.pos.x+5,this.pos.y-25)
}
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.enemy-mummies-died").requires("impact.entity").defines(function(){
EntityEnemyMummiesDied=ig.Entity.extend({
size:{
x:50,y:90
},offset:{
x:35,y:10
},zIndex:150,floorLine:0,animSheet:new ig.AnimationSheet("media/graphics/sprites/character/mummy.png",120,120),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("die",0.2,[5,5,5,6,6,6,6,6,6,6,6,6,7,8,9])
},update:function(){
this.parent();
this.ready();
this.currentAnim==this.anims.die&&this.currentAnim.loopCount&&this.kill()
},
ready:function(){
this.control=ig.game.getEntitiesByType(EntityGameControl)[0];
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.floorLine=this.pos.y+this.size.y
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.mummies-blood").requires("impact.entity").defines(function(){
EntityMummiesBlood=ig.Entity.extend({
size:{
x:57,y:9
},zIndex:300,animSheet:new ig.AnimationSheet("media/graphics/sprites/character/mummy-blood.png",57,9),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("l1",1,[8]);
this.addAnim("l2",1,[7]);
this.addAnim("l3",1,[6]);
this.addAnim("l4",1,[5]);
this.addAnim("l5",1,[4]);
this.addAnim("l6",1,[3]);
this.addAnim("l7",1,[2]);
this.addAnim("l8",1,[1]);
this.addAnim("l9",
1,[0])
},update:function(){
this.parent();
this.ready()
},ready:function(){
this.mummy=ig.game.getEntitiesByType(EntityEnemyMummies)[0]
}
})
});
ig.baked=!0;

ig.module("game.entities.effects.effect-sparkle").requires("impact.entity").defines(function(){
EntityEffectSparkle=ig.Entity.extend({
size:{
x:51,y:51
},zIndex:600,attactPoint1:{
x:440,y:-8
},animSheet:new ig.AnimationSheet("media/graphics/sprites/effect/effect-sparkle.png",51,51),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0,1,2,3,4,5]);
this.gold=ig.game.getEntitiesByType(EntityBoardUi)[0];
this.tweenOut()
},update:function(){
this.parent()
},tweenOut:function(){
this.tween({
pos:{
x:this.attactPoint1.x
}
},
1.5,{
onComplete:function(){
this.gold.goldGet+=1;
this.kill()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start();
this.tween({
pos:{
y:this.attactPoint1.y
}
},1.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Back.EaseOut
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.decorate.decorate-money").requires("impact.entity","game.entities.effects.effect-sparkle").defines(function(){
EntityDecorateMoney=ig.Entity.extend({
zIndex:160,size:{
x:30,y:30
},offset:{
x:0,y:0
},animSheet:new ig.AnimationSheet("media/graphics/sprites/decorate/decorate-coin.png",30,30),control:null,pointer:null,isKilled:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0]);
this.currentAnim=this.anims.idle;
this.ready()
},ready:function(){
this.control=ig.game.getEntitiesByType(EntityGameControl)[0];

this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},draw:function(){
this.isKilled||this.parent()
},update:function(){
this.control&&(this.control.gamePaused||this.parent())
},hit:function(){
if(!this.isKilled){
this.star=ig.game.spawnEntity(EntityEffectSparkle,this.pos.x,this.pos.y);
this.kill();
this.isKilled=!0;
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.shine)
}catch(b){
console.log(b)
}
}
}
})
});
ig.baked=!0;

ig.module("game.entities.decorate.game-smallstone").requires("impact.entity").defines(function(){
EntityGameSmallstone=ig.Entity.extend({
zIndex:150,size:{
x:30,y:30
},offset:{
x:10,y:0
},killed:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/decorate/smallstone.png",30,30),control:null,pointer:null,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0]);
this.currentAnim=this.anims.idle;
this.ready()
},ready:function(){
this.control=ig.game.getEntitiesByType(EntityGameControl)[0];
this.pointer=
ig.game.getEntitiesByType(EntityPointer)[0]
},draw:function(){
this.parent()
},update:function(){
this.control&&(this.control.gamePaused||this.parent())
}
})
});
ig.baked=!0;

ig.module("game.entities.decorate.game-bigstone").requires("impact.entity").defines(function(){
EntityGameBigstone=ig.Entity.extend({
zIndex:150,size:{
x:80,y:130
},offset:{
x:10,y:10
},health:100,type:ig.Entity.TYPE.B,collides:ig.Entity.COLLIDES.PASSIVE,killed:!1,duration:0.5,strength:1,rotateLeft:!0,rotateRight:!1,left:-0.1,right:0.1,animSheet:new ig.AnimationSheet("media/graphics/sprites/decorate/bigstone.png",100,153),control:null,pointer:null,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",
0.1,[0]);
this.currentAnim=this.anims.idle;
this.ready()
},initShock:function(){
this.shockTimer=new ig.Timer;
this.shockTimer.set(this.duration)
},resetShock:function(){
this.stopShake=!0
},shock:function(){
if(this.shockTimer&&-0.2>this.shockTimer.delta()){
var b=this.shockTimer.delta(),c=this.strength*Math.pow(-b/this.duration,2);
0.5<c&&(this.pos.x+=Math.random().map(0,1,-c,c),this.pos.y+=Math.random().map(0,1,-c,c))
}-0.4<b&&(this.resetShock(),this.pos.x=this.pos.x,this.pos.y=this.pos.y)
},ready:function(){
this.control=
ig.game.getEntitiesByType(EntityGameControl)[0];
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},draw:function(){
this.parent()
},update:function(){
this.control&&!this.control.gamePaused&&(ig.game.sortEntitiesDeferred(),this.shock(),this.parent())
}
})
});
ig.baked=!0;

ig.module("game.entities.decorate.decorate-obstacle").requires("impact.entity").defines(function(){
EntityDecorateObstacle=ig.Entity.extend({
zIndex:150,size:{
x:60,y:110
},offset:{
x:10,y:10
},health:100,type:ig.Entity.TYPE.B,collides:ig.Entity.COLLIDES.PASSIVE,killed:!1,duration:0.5,strength:2,rotateLeft:!0,rotateRight:!1,left:-0.1,right:0.1,animSheet:new ig.AnimationSheet("media/graphics/sprites/decorate/obstacles.png",80,129),control:null,pointer:null,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",
0.1,[0]);
this.currentAnim=this.anims.idle;
this.ready()
},initShock:function(){
this.shockTimer=new ig.Timer;
this.shockTimer.set(this.duration)
},resetShock:function(){
this.stopShake=!0
},shock:function(){
if(this.shockTimer&&-0.2>this.shockTimer.delta()){
var b=this.shockTimer.delta(),c=this.strength*Math.pow(-b/this.duration,2);
0.5<c&&(this.pos.x+=Math.random().map(0,1,-c,c),this.pos.y+=Math.random().map(0,1,-c,c))
}-0.4<b&&(this.resetShock(),this.pos.x=this.pos.x,this.pos.y=this.pos.y)
},ready:function(){
this.control=
ig.game.getEntitiesByType(EntityGameControl)[0];
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},draw:function(){
this.parent()
},update:function(){
this.control&&!this.control.gamePaused&&(ig.game.sortEntitiesDeferred(),this.shock(),this.parent())
}
})
});
ig.baked=!0;

ig.module("game.entities.boards.board-gameOver").requires("impact.entity","game.entities.commons.game-storage").defines(function(){
EntityBoardGameOver=EntityGameStorage.extend({
size:{
x:300,y:259
},ignorePause:!0,zIndex:620,bgAlpha:0,animSheet:new ig.AnimationSheet("media/graphics/sprites/boards/board-gameOver.png",300,259),scoreText:new ig.Font("media/text/horror-font.png"),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.flashTimer=new ig.Timer;
this.tweenIn();
this.countTimer=
new ig.Timer;
this.coinTimer=new ig.Timer;
this.UI=ig.game.getEntitiesByType(EntityBoardUi)[0];
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.tomb)
},update:function(){
this.parent();
this.countTimer&&1.5<this.countTimer.delta()&&!this.stopZombie&&(this.UI.goldGet+=1,this.UI.zombieKilled-=1,this.coinTimer&&0.05<this.coinTimer.delta()&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.shine),this.coinTimer.reset()));
0>=this.UI.zombieKilled&&(this.UI.zombileKilled=
0,this.done=this.stopZombie=!0);
if(this.done)if(ig.game.storage.isSet(this.TOTALGOLD)){
var b=ig.game.storage.getInt(this.TOTALGOLD);
this.calculateGold||(this.UI.totalCollected=b+this.UI.goldGet,ig.game.storage.set(this.TOTALGOLD,this.UI.totalCollected),this.calculateGold=!0)
}else this.UI.goldGet=this.UI.totalCollected,ig.game.storage.set(this.TOTALGOLD,this.UI.totalCollected);
this.flashTimer&&0<this.flashTimer.delta()&&(this.bgAlpha+=0.02);
0.7<=this.bgAlpha&&(this.bgAlpha=0.7);
this.done&&ig.input.pressed("click")&&
(250<=this.pointer.pos.x&&290<=this.pointer.pos.y&&292>=this.pointer.pos.x&&330>=this.pointer.pos.y?(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click),ig.game.director.jumpTo(LevelGame)):308<=this.pointer.pos.x&&290<=this.pointer.pos.y&&350>=this.pointer.pos.x&&330>=this.pointer.pos.y?(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click),ig.music.play(),ig.game.director.jumpTo(LevelMainMenu)):365<=this.pointer.pos.x&&290<=this.pointer.pos.y&&(406>=this.pointer.pos.x&&330>=this.pointer.pos.y)&&
(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click),ig.music.play(),ig.game.director.jumpTo(LevelMainMenu)))
},tweenIn:function(){
this.tween({
pos:{
y:100
}
},0.7,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut,delay:0
}).start()
},draw:function(){
ig.system.context.fillStyle="rgba(0, 0, 0, "+this.bgAlpha+")";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
this.parent();
this.UI&&(this.scoreText.draw(this.UI.distanceRun+"M",this.pos.x+220,this.pos.y+90,ig.Font.ALIGN.RIGHT),
this.scoreText.draw(this.UI.zombieKilled,this.pos.x+180,this.pos.y+127,ig.Font.ALIGN.RIGHT),this.scoreText.draw(this.UI.goldGet,this.pos.x+215,this.pos.y+166,ig.Font.ALIGN.RIGHT))
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.character-blood").requires("impact.entity","game.entities.commons.game-storage","game.entities.boards.board-gameOver").defines(function(){
EntityCharacterBlood=EntityGameStorage.extend({
size:{
x:376,y:390
},ignorePause:!0,zIndex:700,bgAlpha:0,animSheet:new ig.AnimationSheet("media/graphics/sprites/character/character-blood.png",376,390),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("blood",0.15,[0,1,2,3,4,4,4,4]);
this.UI=ig.game.getEntitiesByType(EntityBoardUi)[0];

this.flashTimer=new ig.Timer;
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.horror);
ig.music.stop()
},update:function(){
this.parent();
this.currentAnim==this.anims.blood&&this.currentAnim.loopCount&&(this.board||(this.boardGameOver=ig.game.spawnEntity(EntityBoardGameOver,176,-276)),this.kill());
this.flashTimer&&0<this.flashTimer.delta()&&(this.bgAlpha+=0.01);
0.6<=this.bgAlpha&&(this.bgAlpha=0.6)
},draw:function(){
this.parent();
ig.system.context.fillStyle="rgba(255, 0, 0, "+this.bgAlpha+")";
ig.system.context.fillRect(0,
0,ig.system.width,ig.system.height)
}
})
});
ig.baked=!0;

ig.module("game.entities.effects.shock").requires("impact.entity").defines(function(){
EntityShock=ig.Entity.extend({
duration:0.7,strength:2,init:function(b,c,d){
this.parent(b,c,d);
this.initShock()
},initShock:function(){
this.shockTimer=new ig.Timer;
this.shockTimer.set(this.duration)
},resetShock:function(){
this.shockTimer=null;
ig.game.screen.x=0;
ig.game.screen.y=0;
this.kill()
},shock:function(){
var b=this.shockTimer.delta();
if(-0.2>b){
var c=this.strength*Math.pow(-b/this.duration,2);
0.5<c&&(ig.game.screen.x+=
Math.random().map(0,1,-c,c),ig.game.screen.y+=Math.random().map(0,1,-c,c))
}-0.4<b&&this.resetShock()
},update:function(){
this.parent();
this.shock()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.commons.game-control").requires("impact.entity","game.entities.characters.gun3","game.entities.decorate.decorate-plateform","game.entities.characters.enemy-mummies","game.entities.decorate.decorate-money","game.entities.decorate.game-smallstone","game.entities.decorate.game-bigstone","game.entities.decorate.decorate-obstacle","game.entities.commons.game-storage","game.entities.characters.character-blood","game.entities.effects.shock").defines(function(){
EntityGameControl=
EntityGameStorage.extend({
size:{
x:48,y:48
},zIndex:100,bg1Image:new ig.Image("media/graphics/sprites/background/bg1.png"),bg2Image:new ig.Image("media/graphics/sprites/background/bg2.png"),bg3Image:new ig.Image("media/graphics/sprites/background/bg3.png"),bg2Offset:100,bg3Offset:50,runSpeed:400,bgSpeed:80,isRunning:!0,pointer:null,character:null,gamePaused:!1,gameOver:!1,gameStopped:!1,gameStarted:!1,gamePoints:0,gameDistance:0,jumpRect:{
x:0,y:61,w:640,h:419
},floorLine:405,platforms:[],obstacles:[],
pickups:[],decor:[],chunkLength:2560,chunkProgress:0,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.character=ig.game.spawnEntity(EntityGun3,20,this.floorLine-73),this.pointer=ig.game.spawnEntity(EntityPointer,0,0))
},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.setupGame()
},update:function(){
this.scoreText&&(this.scoreText.zIndex=600);
if(!this.gamePaused&&this.isRunning){
this.bg2Offset+=this.bgSpeed*ig.system.tick;
this.bg2Offset>this.bg2Image.width&&
(this.bg2Offset%=this.bg2Image.width);
this.bg3Offset+=this.runSpeed*ig.system.tick;
this.bg3Offset>this.bg3Image.width&&(this.bg3Offset%=this.bg3Image.width);
this.gameDistance+=0.01*this.runSpeed*ig.system.tick;
if(ig.input.pressed("click")){
this.pointer.refreshPos();
var b={

};
b.x=this.pointer.pos.x;
b.y=this.pointer.pos.y;
b.w=this.pointer.size.x;
b.h=this.pointer.size.y;
this.aabbCheck(b,this.jumpRect)&&(this.firstClick=!0,this.firstClickY=this.pointer.pos.y)
}if(ig.input.released("click")){
this.pointer.refreshPos();

b={

};
b.x=this.pointer.pos.x;
b.y=this.pointer.pos.y;
b.w=this.pointer.size.x;
b.h=this.pointer.size.y;
if(this.aabbCheck(b,this.jumpRect)&&this.character)if(ig.ua.mobile){
if(this.firstClick)if(5<this.pointer.pos.y-this.firstClickY){
if(this.character.pos.y+this.character.size.y<this.floorLine){
var c=this.character.pos.y+this.character.size.y;
if(b.y+b.h>c){
if(!this.character.isJumping&&!this.character.isDropping)try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.hoop),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.jump)
}catch(d){
console.log(d)
}this.character.drop()
}
}
}else{
if(1>=
this.character.jumpStage)try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.hoop),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.jump)
}catch(f){
console.log(f)
}this.character.jump()
}
}else if(this.character.isJumping){
if(1>=this.character.jumpStage)try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.hoop),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.jump)
}catch(g){
console.log(g)
}this.character.jump()
}else if(this.character.pos.y+this.character.size.y<this.floorLine)if(c=this.character.pos.y+
this.character.size.y,b.y+b.h>c){
if(!this.character.isJumping&&!this.character.isDropping)try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.jump)
}catch(l){
console.log(l)
}this.character.drop()
}else{
if(1>=this.character.jumpStage)try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.hoop),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.jump)
}catch(p){
console.log(p)
}this.character.jump()
}else{
if(1>=this.character.jumpStage)try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.hoop),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.jump)
}catch(v){
console.log(v)
}this.character.jump()
}this.firstClick=
!1
}this.moveLevel();
this.resolveCollisions();
this.cleanUp();
this.runSpeed+=0.4*ig.system.tick
}
},aabbCheck:function(b,c){
return b.x+b.w>c.x&&b.x<c.x+c.w&&b.y+b.h>c.y&&b.y<c.y+c.h?!0:!1
},draw:function(){
ig.global.wm||(this.bg1Image.draw(this.pos.x-this.offset.x-ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y),this.bg2Image.draw(-this.bg2Offset+this.bg2Image.width+this.pos.x-this.offset.x-ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y),this.bg2Image.draw(-this.bg2Offset+
this.pos.x-this.offset.x-ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y),this.bg3Image.draw(-this.bg3Offset+this.bg3Image.width+this.pos.x-this.offset.x-ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y),this.bg3Image.draw(-this.bg3Offset+this.pos.x-this.offset.x-ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y))
},generateLevelChunk:function(b){
var c=this.chunkLength,d=(c-380)/380,f=1+Math.floor(Math.random()*(d-1));
if(0<f){
var g=Math.floor(Math.random()*
(c-380*(f+1))),l=g,p=ig.game.spawnEntity(EntityDecoratePlateform,640+l,270);
p.setType(0);
this.platforms.push(p);
l+=190;
for(d=0;
d<f;
d++)p=ig.game.spawnEntity(EntityDecoratePlateform,640+l,270),p.setType(1),this.platforms.push(p),l+=190,p=ig.game.spawnEntity(EntityDecoratePlateform,640+l,270),p.setType(2),this.platforms.push(p),l+=190;
p=ig.game.spawnEntity(EntityDecoratePlateform,640+l,270);
p.setType(3);
this.platforms.push(p);
var d=(c-g-396)/396,v=1+Math.floor(Math.random()*(d-1));
if(0<v){
var t=g+Math.floor(Math.random()*
(c-g-396*(v+1))),l=t,p=ig.game.spawnEntity(EntityDecoratePlateform,640+l,140);
p.setType(0);
this.platforms.push(p);
l+=190;
for(d=0;
d<v;
d++)p=ig.game.spawnEntity(EntityDecoratePlateform,640+l,140),p.setType(1),this.platforms.push(p),l+=190,p=ig.game.spawnEntity(EntityDecoratePlateform,640+l,140),p.setType(2),this.platforms.push(p),l+=190;
p=ig.game.spawnEntity(EntityDecoratePlateform,640+l,140);
p.setType(3);
this.platforms.push(p)
}
}f=396*(f+1);
l=396*(v+1);
if(b)for(p=600;
440>p;
){
var u=0+p,r=427;
b=Math.floor(3*
Math.random());
if(0==b){
var j=ig.game.spawnEntity(EntityEnemyMummies,u,r-100);
this.obstacles.push(j)
}else 1==b?(j=ig.game.spawnEntity(EntityEnemyMummies,u,r-100),this.obstacles.push(j)):2==b&&(j=ig.game.spawnEntity(EntityEnemyMummies,u,r-100),this.decor.push(j));
b=Math.floor(400*Math.random()/2);
p+=j.size.x+400+b
}for(var n=1,s=[],z=2,p=200;
p<c-200;
){
for(var u=0+p,r=427,J=!1,d=0;
d<s.length;
d++)if(v=s[d],640+u>v.pos.x-200&&640+u<v.pos.x+v.size.x+150)if(J=!0,0<z){
z-=1;
b=1+Math.floor(4*Math.random());

for(d=0;
d<b;
d++)j=ig.game.spawnEntity(EntityDecorateMoney,640+u-22-44*d,r-82),this.pickups.push(j)
}else j=ig.game.spawnEntity(EntityGameSmallstone,640+u,r-25),this.decor.push(j);
if(!J){
b=Math.floor(5*Math.random());
if(200>p||p>c-200||0>=n||100>this.gameDistance)b=Math.floor(3*Math.random());
if(0==b)j=ig.game.spawnEntity(EntityEnemyMummies,640+u,r-100),this.obstacles.push(j),200<this.gameDistance&&(b=Math.floor(2*Math.random()),1==b&&(j.jumpType=!0));
else if(1==b)j=ig.game.spawnEntity(EntityEnemyMummies,
640+u,r-100),this.obstacles.push(j),200<this.gameDistance&&(b=Math.floor(2*Math.random()),1==b&&(j.jumpType=!0));
else if(2==b)if(0<z){
z-=1;
b=1+Math.floor(4*Math.random());
for(d=0;
d<b;
d++)j=ig.game.spawnEntity(EntityDecorateMoney,640+u-22-44*d,r-82),this.pickups.push(j)
}else j=ig.game.spawnEntity(EntityGameSmallstone,640+u,r-25),this.decor.push(j);
else 3==b?(n-=1,j=ig.game.spawnEntity(EntityGameBigstone,640+u,r-130),this.obstacles.push(j),s.push(j)):4==b&&(j=ig.game.spawnEntity(EntityDecorateObstacle,
640+u,r-120),this.obstacles.push(j))
}b=Math.floor(400*Math.random()/2);
p+=j.size.x+400+b
}b=Math.floor(400*Math.random());
for(p=b+200;
p<f-200;
){
u=g+p;
r=297;
J=!1;
for(d=0;
d<s.length;
d++)if(v=s[d],640+u>v.pos.x-200&&640+u<v.pos.x+v.size.x+150)if(J=!0,0<z){
z-=1;
b=1+Math.floor(4*Math.random());
for(d=0;
d<b;
d++)j=ig.game.spawnEntity(EntityDecorateMoney,640+u-22-44*d,r-82),this.pickups.push(j)
}else j=ig.game.spawnEntity(EntityGameSmallstone,640+u,r-25),this.decor.push(j);
if(!J){
b=Math.floor(5*Math.random());

if(200>p||p>c-200||0>=n||100>this.gameDistance)b=Math.floor(3*Math.random());
if(0==b)j=ig.game.spawnEntity(EntityEnemyMummies,640+u,r-100),this.obstacles.push(j),200<this.gameDistance&&(b=Math.floor(2*Math.random()),1==b&&(j.jumpType=!0));
else if(1==b)j=ig.game.spawnEntity(EntityEnemyMummies,640+u,r-100),this.obstacles.push(j),200<this.gameDistance&&(b=Math.floor(2*Math.random()),1==b&&(j.jumpType=!0));
else if(2==b)if(0<z){
z-=1;
b=1+Math.floor(4*Math.random());
for(d=0;
d<b;
d++)j=ig.game.spawnEntity(EntityDecorateMoney,
640+u-22-44*d,r-82),this.pickups.push(j)
}else j=ig.game.spawnEntity(EntityGameSmallstone,640+u,r-25),this.decor.push(j);
else 3==b?(n-=1,j=ig.game.spawnEntity(EntityGameBigstone,640+u,r-130),this.obstacles.push(j),s.push(j)):4==b&&(j=ig.game.spawnEntity(EntityDecorateObstacle,640+u,r-120),this.obstacles.push(j))
}b=Math.floor(400*Math.random()/2);
p+=j.size.x+400+b
}b=Math.floor(400*Math.random());
for(p=b+200;
p<l-200;
){
u=t+p;
r=167;
J=!1;
for(d=0;
d<s.length;
d++)if(v=s[d],640+u>v.pos.x-200&&640+u<v.pos.x+
v.size.x+150)if(J=!0,0<z){
z-=1;
b=1+Math.floor(4*Math.random());
for(d=0;
d<b;
d++)j=ig.game.spawnEntity(EntityDecorateMoney,640+u-22-44*d,r-82),this.pickups.push(j)
}else j=ig.game.spawnEntity(EntityGameSmallstone,640+u,r-25),this.decor.push(j);
if(!J){
b=Math.floor(5*Math.random());
if(200>p||p>c-200||0>=n||100>this.gameDistance)b=Math.floor(3*Math.random());
if(0==b)j=ig.game.spawnEntity(EntityEnemyMummies,640+u,r-100),this.obstacles.push(j),200<this.gameDistance&&(b=Math.floor(2*Math.random()),1==b&&(j.jumpType=
!0));
else if(1==b)j=ig.game.spawnEntity(EntityEnemyMummies,640+u,r-100),this.obstacles.push(j),200<this.gameDistance&&(b=Math.floor(2*Math.random()),1==b&&(j.jumpType=!0));
else if(2==b)if(0<z){
z-=1;
b=1+Math.floor(4*Math.random());
for(d=0;
d<b;
d++)j=ig.game.spawnEntity(EntityDecorateMoney,640+u-22-44*d,r-82),this.pickups.push(j)
}else j=ig.game.spawnEntity(EntityGameSmallstone,640+u,r-25),this.decor.push(j);
else 3==b?(n-=1,j=ig.game.spawnEntity(EntityGameBigstone,640+u,r-130),this.obstacles.push(j),
s.push(j)):4==b&&(j=ig.game.spawnEntity(EntityDecorateObstacle,640+u,r-120),this.obstacles.push(j))
}b=Math.floor(400*Math.random()/2);
p+=j.size.x+400+b
}g=!1;
for(t=0;
!g;
){
b=Math.floor(Math.random()*c);
g=!0;
for(d=0;
d<this.obstacles.length;
d++)v=this.obstacles[d],640+b-200<v.pos.x+200&&(g=!1);
t+=1;
if(10<t)break
}ig.game.sortEntitiesDeferred()
},moveLevel:function(){
for(var b=this.runSpeed*ig.system.tick,c=0;
c<this.platforms.length;
c++){
var d=this.platforms[c];
d.pos.x-=b
}for(c=0;
c<this.obstacles.length;
c++)d=
this.obstacles[c],d.pos.x-=b;
for(c=0;
c<this.decor.length;
c++)d=this.decor[c],d.pos.x-=b;
for(c=0;
c<this.pickups.length;
c++)d=this.pickups[c],d.pos.x-=b;
this.chunkProgress+=b;
this.chunkProgress>this.chunkLength&&(this.chunkProgress%=this.chunkLength,this.generateLevelChunk())
},resolveCollisions:function(){
var b=this.character;
if(b.pos.y+b.size.y<this.floorLine&&!b.isJumping&&!b.isDropping){
var c={

};
c.x=b.pos.x;
c.y=b.pos.y+b.size.y;
c.w=b.size.x;
c.h=1;
for(var d=!0,f=0;
f<this.platforms.length;
f++){
var g=
this.platforms[f],l={

};
l.x=g.pos.x;
l.y=g.pos.y;
l.w=g.size.x;
l.h=g.size.y;
if(this.aabbCheck(c,l)){
d=!1;
break
}
}d&&b.drop()
}for(f=0;
f<this.obstacles.length;
f++){
var p=this.obstacles[f],c={

};
c.x=p.pos.x;
c.y=p.pos.y+p.size.y;
c.w=p.size.x;
c.h=1;
for(var d=!0,v=0;
v<this.platforms.length;
v++)if(g=this.platforms[v],l={

},l.x=g.pos.x,l.y=g.pos.y,l.w=g.size.x,l.h=g.size.y,this.aabbCheck(c,l)){
d=!1;
break
}d&&p.drop&&p.drop()
}c={

};
c.x=b.pos.x;
c.y=b.pos.y;
c.w=b.size.x;
c.h=b.size.y;
this.character=ig.game.getEntitiesByType(EntityGun3)[0];

d=!1;
for(f=0;
f<this.obstacles.length;
f++)if(g=this.obstacles[f],b.pos.y+b.size.y<=g.pos.y+g.size.y&&(l={

},l.x=g.pos.x,l.y=g.pos.y,l.w=g.size.x,l.h=g.size.y,610>=this.obstacles[f].pos.x&&-20<=this.obstacles[f].pos.x&&(this.character.startShoot=0<=this.obstacles[f].pos.y&&150>=this.obstacles[f].pos.y&&0<=this.character.pos.y&&150>=this.character.pos.y||151<=this.obstacles[f].pos.y&&300>=this.obstacles[f].pos.y&&151<=this.character.pos.y&&300>=this.character.pos.y||301<=this.obstacles[f].pos.y&&450>=
this.obstacles[f].pos.y&&301<=this.character.pos.y&&450>=this.character.pos.y?!0:!1),!0==this.obstacles[f].killed&&(this.character.startShoot=!1),this.aabbCheck(c,l)&&!1==this.obstacles[f].killed)){
d=!0;
g.hit&&g.hit();
this.showGameOver();
break
}d&&(this.isRunning=!1,this.character.stop());
for(f=0;
f<this.pickups.length;
f++)if(g=this.pickups[f],l={

},l.x=g.pos.x,l.y=g.pos.y,l.w=g.size.x,l.h=g.size.y,this.aabbCheck(c,l)){
g.hit&&g.hit();
break
}
},cleanUp:function(){
for(var b=[],c=0;
c<this.platforms.length;
c++){
var d=
this.platforms[c];
-100>d.pos.x+d.size.x?d.kill():b.push(d)
}this.platforms=b;
b=[];
for(c=0;
c<this.obstacles.length;
c++)d=this.obstacles[c],-100>d.pos.x+d.size.x?d.kill():b.push(d);
this.obstacles=b;
b=[];
for(c=0;
c<this.decor.length;
c++)d=this.decor[c],-100>d.pos.x+d.size.x?d.kill():b.push(d);
this.decor=b;
b=[];
for(c=0;
c<this.pickups.length;
c++)d=this.pickups[c],-100>d.pos.x+d.size.x?d.kill():b.push(d);
this.pickups=b
},pauseGame:function(){
this.gamePaused=!0
},unpauseGame:function(){
this.gamePaused=!1
},setupGame:function(){
this.generateLevelChunk(!0)
},
restartGame:function(){
ig.game.director.loadLevel(2)
},showGameOver:function(){
this.gameOverDone||(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.girldie),this.shock=ig.game.spawnEntity(EntityShock,0,0),this.gameOverBlood=ig.game.spawnEntity(EntityCharacterBlood,130,30),this.gameOverDone=!0)
}
})
});
ig.baked=!0;

ig.module("game.entities.boards.board-ui").requires("impact.entity","game.entities.commons.game-storage").defines(function(){
EntityBoardUi=EntityGameStorage.extend({
size:{
x:640,y:49
},zIndex:400,goldGet:0,totalCollected:0,zombieKilled:0,distanceRun:0,timeRunning:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/boards/board-ui.png",640,49),scoreText:new ig.Font("media/text/horror-font.png"),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.runTimer=new ig.Timer;
this.character=
ig.game.getEntitiesByType(EntityGun3)[0]
},update:function(){
this.parent();
this.localStorage();
this.timeRunning&&this.runTimer&&0.5<this.runTimer.delta()&&(this.distanceRun+=1,this.runTimer.reset());
if(this.character.killed&&(this.timeRunning=!1,ig.game.storage&&this.supports_local_storage())){
if(ig.game.storage.isSet(this.CURRENTMETER)){
var b=ig.game.storage.getInt(this.HIGHRECORD);
this.distanceRun>=b&&ig.game.storage.set(this.HIGHRECORD,this.distanceRun)
}ig.game.storage.set(this.CURRENTMETER,this.distanceRun)
}
},
localStorage:function(){

},draw:function(){
this.parent();
this.scoreText.draw(this.goldGet,this.pos.x+445,this.pos.y+8,ig.Font.ALIGN.RIGHT);
this.scoreText.draw(this.zombieKilled,this.pos.x+300,this.pos.y+8,ig.Font.ALIGN.RIGHT);
this.scoreText.draw(this.distanceRun+"m",this.pos.x+145,this.pos.y+8,ig.Font.ALIGN.RIGHT)
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-pause").requires("impact.entity").defines(function(){
EntityButtonPause=ig.Entity.extend({
size:{
x:38,y:37
},type:ig.Entity.TYPE.B,ignorePause:!0,zIndex:650,bgAlpha:0,thisClick:!1,otherPausing:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/buttons/btn-pause.png",38,37),scoreText:new ig.Font("media/text/horror-font.png"),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("up",1,[0]);
this.addAnim("down",0.5,[1,0]);
this.addAnim("mute",0.5,[1]);
this.flashTimer=
new ig.Timer;
this.character=ig.game.getEntitiesByType(EntityGun3)[0]
},update:function(){
this.parent();
this.checkOverlapWithPointer();
this.checkClickOnPause();
this.flashTimer&&0<this.flashTimer.delta()&&(this.bgAlpha+=0.015);
0.7<=this.bgAlpha&&(this.bgAlpha=0.7);
ig.game.paused&&!0==this.thisClick?this.currentAnim=this.anims.down:ig.game.paused?this.currentAnim=this.anims.mute:ig.game.paused||(this.currentAnim=this.anims.up)
},clicked:function(){
!this.otherPausing&&!this.character.killed&&(ig.game.paused?
(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click),ig.game.paused=!ig.game.paused,this.fadeIn=this.thisClick=!1,this.bgAlpha=0):(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click),ig.game.paused=!ig.game.paused,this.fadeIn=this.thisClick=!0))
},checkClickOnPause:function(){
ig.game.paused&&this.ignorePause&&this.checkOverlapWithPointer()&&(ig.input.pressed("click")?this.clicked():ig.input.released("click")||(this.click=!0))
},checkOverlapWithPointer:function(){
if(ig.ua.mobile)var b=ig.input.mouse.x/
widthRatio+ig.game.screen.x,c=ig.input.mouse.y/heightRatio+ig.game.screen.y;
else b=ig.input.mouse.x/multiplier+ig.game.screen.x,c=ig.input.mouse.y/multiplier+ig.game.screen.y;
return b>this.pos.x+this.size.x||b<this.pos.x||c>this.pos.y+this.size.y||c<this.pos.y?!1:!0
},draw:function(){
this.fadeIn&&(ig.system.context.fillStyle="rgba(0, 0, 0, "+this.bgAlpha+")",ig.system.context.fillRect(0,0,ig.system.width,ig.system.height));
this.parent();
this.fadeIn&&this.scoreText.draw("pause",280,230)
}
})
});

ig.baked=!0;

ig.module("game.entities.buttons.btn-option-small").requires("impact.entity","game.entities.boards.board-option").defines(function(){
EntityBtnOptionSmall=ig.Entity.extend({
size:{
x:38,y:37
},type:ig.Entity.TYPE.B,ignorePause:!0,zIndex:600,thisClick:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/buttons/btn-option-small.png",38,37),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("up",1,[0]);
this.addAnim("down",0.5,[1,0]);
this.addAnim("mute",0.5,[1]);
this.character=ig.game.getEntitiesByType(EntityGun3)[0]
},update:function(){
this.parent();

ig.game.paused&&!0==this.thisClick?this.currentAnim=this.anims.down:ig.game.paused?this.currentAnim=this.anims.mute:ig.game.paused||(this.currentAnim=this.anims.up)
},clicked:function(){
this.character.killed||(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.tomb),ig.game.paused=!ig.game.paused,this.boardOption=ig.game.spawnEntity(EntityBoardOption,150,-100),this.thisClick=!0)
}
})
});
ig.baked=!0;

ig.module("game.entities.boards.gun1-option").requires("game.entities.commons.game-storage").defines(function(){
EntityGun1Option=EntityGameStorage.extend({
size:{
x:68,y:38
},ignorePause:!0,isDown:!1,zIndex:620,isChosen:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/boards/gun1.png",68,38),descript:new ig.Image("media/graphics/sprites/boards/gun1-extand.png"),scoreText:new ig.Font("media/text/horror-font.png"),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("up",1,[0]);
this.addAnim("down",
1,[1]);
this.character=ig.game.getEntitiesByType(EntityGun3)[0]
},localStorage:function(){
ig.game.storage&&this.supports_local_storage()&&(ig.game.storage.isSet(this.TYPEOFGUN)?1==ig.game.storage.getInt(this.TYPEOFGUN)?(this.currentAnim=this.anims.down,this.isChosen=!0,this.character.gun1=!0,this.character.gun2=!1,this.character.gun3=!1,this.character.currentAnim=this.character.anims.run1):(this.currentAnim=this.anims.up,this.isChosen=!1,this.character.gun1=!1):ig.game.storage.set(this.TYPEOFGUN,1))
},
update:function(){
this.parent();
this.localStorage();
this.checkOverlapWithPointer();
this.checkClickOnPause();
ig.game.paused||this.kill()
},clicked:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click);
this.currentAnim=this.anims.down;
ig.game.storage.set(this.TYPEOFGUN,1)
},checkClickOnPause:function(){
ig.game.paused&&this.ignorePause&&this.checkOverlapWithPointer()&&(ig.input.pressed("click")?this.clicked():ig.input.released("click")||(this.click=!0))
},checkOverlapWithPointer:function(){
if(ig.ua.mobile)var b=
ig.input.mouse.x/widthRatio+ig.game.screen.x,c=ig.input.mouse.y/heightRatio+ig.game.screen.y;
else b=ig.input.mouse.x/multiplier+ig.game.screen.x,c=ig.input.mouse.y/multiplier+ig.game.screen.y;
return b>this.pos.x+this.size.x||b<this.pos.x||c>this.pos.y+this.size.y||c<this.pos.y?!1:!0
},draw:function(){
this.parent();
this.isChosen&&(this.descript.draw(this.pos.x,this.pos.y+50),this.scoreText.draw("Armed",this.pos.x+100,this.pos.y+135,ig.Font.ALIGN.RIGHT))
}
})
});
ig.baked=!0;

ig.module("game.entities.boards.gun2-option").requires("game.entities.commons.game-storage").defines(function(){
EntityGun2Option=EntityGameStorage.extend({
size:{
x:71,y:38
},ignorePause:!0,isDown:!1,zIndex:620,isChosen:!1,remain:0,isPurchased:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/boards/gun2.png",71,38),descript:new ig.Image("media/graphics/sprites/boards/gun2-extand.png"),btnPurchase:new ig.Image("media/graphics/sprites/buttons/button-purchase.png"),scoreText:new ig.Font("media/text/horror-font.png"),
init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("up",1,[0]);
this.addAnim("down",1,[1]);
this.character=ig.game.getEntitiesByType(EntityGun3)[0]
},localStorage:function(){
ig.game.storage&&this.supports_local_storage()&&(ig.game.storage.isSet(this.TYPEOFGUN)?2==ig.game.storage.getInt(this.TYPEOFGUN)?(this.currentAnim=this.anims.down,this.isChosen=!0,this.character.gun1=!1,this.character.gun2=!0,this.character.gun3=!1,ig.game.storage&&this.supports_local_storage()&&(ig.game.storage.isSet(this.GUN2)?
1==ig.game.storage.getInt(this.GUN2)?(this.isPurchased=!0,this.character.currentAnim=this.character.anims.run2):this.isPurchased=!1:this.isPurchased=!1)):(this.currentAnim=this.anims.up,this.isChosen=!1,this.character.gun2=!1):(ig.game.storage.set(this.TYPEOFGUN,1),this.character.gun2=!1))
},update:function(){
this.parent();
this.localStorage();
this.checkOverlapWithPointer();
this.checkClickOnPause();
ig.game.paused||this.kill()
},clicked:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click);

this.currentAnim=this.anims.down;
ig.game.storage.set(this.TYPEOFGUN,2)
},checkClickOnPause:function(){
ig.game.paused&&this.ignorePause&&this.checkOverlapWithPointer()&&(ig.input.pressed("click")?this.clicked():ig.input.released("click")||(this.click=!0))
},checkOverlapWithPointer:function(){
if(ig.ua.mobile)var b=ig.input.mouse.x/widthRatio+ig.game.screen.x,c=ig.input.mouse.y/heightRatio+ig.game.screen.y;
else b=ig.input.mouse.x/multiplier+ig.game.screen.x,c=ig.input.mouse.y/multiplier+ig.game.screen.y;

return b>this.pos.x+this.size.x||b<this.pos.x||c>this.pos.y+this.size.y||c<this.pos.y?!1:!0
},draw:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.parent();
if(this.isChosen)if(this.descript.draw(this.pos.x-80,this.pos.y+50),this.isPurchased)this.isPurchased&&this.scoreText.draw("Armed",this.pos.x+20,this.pos.y+135,ig.Font.ALIGN.RIGHT);
else if(this.scoreText.draw("150",this.pos.x+20,this.pos.y+135,ig.Font.ALIGN.RIGHT),this.btnPurchase.draw(this.pos.x+70,this.pos.y+170),ig.input.pressed("click")&&
320<=this.pointer.pos.x&&440>=this.pointer.pos.x&&320<=this.pointer.pos.y&&360>=this.pointer.pos.y&&ig.game.storage&&this.supports_local_storage()&&ig.game.storage.isSet(this.TOTALGOLD)){
var b=ig.game.storage.getInt(this.TOTALGOLD);
150<=b&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.money),this.remain=b-150,ig.game.storage.set(this.TOTALGOLD,this.remain),ig.game.storage.set(this.GUN2,1))
}
}
})
});
ig.baked=!0;

ig.module("game.entities.boards.gun3-option").requires("game.entities.commons.game-storage").defines(function(){
EntityGun3Option=EntityGameStorage.extend({
size:{
x:107,y:38
},ignorePause:!0,isDown:!1,zIndex:620,isChosen:!1,isPurchased:!1,remain:0,scoreText:new ig.Font("media/text/horror-font.png"),btnPurchase:new ig.Image("media/graphics/sprites/buttons/button-purchase.png"),animSheet:new ig.AnimationSheet("media/graphics/sprites/boards/gun3.png",107,38),descript:new ig.Image("media/graphics/sprites/boards/gun3-extand.png"),
init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("up",1,[0]);
this.addAnim("down",1,[1]);
this.character=ig.game.getEntitiesByType(EntityGun3)[0]
},localStorage:function(){
ig.game.storage&&this.supports_local_storage()&&(ig.game.storage.isSet(this.TYPEOFGUN)?3==ig.game.storage.getInt(this.TYPEOFGUN)?(this.currentAnim=this.anims.down,this.isChosen=!0,this.character.gun1=!1,this.character.gun2=!1,this.character.gun3=!0,ig.game.storage&&this.supports_local_storage()&&(ig.game.storage.isSet(this.GUN3)?
1==ig.game.storage.getInt(this.GUN3)?(this.isPurchased=!0,this.character.currentAnim=this.character.anims.run3):this.isPurchased=!1:this.isPurchased=!1)):(this.currentAnim=this.anims.up,this.isChosen=!1,this.character.gun3=!1):(ig.game.storage.set(this.TYPEOFGUN,1),this.character.gun3=!1))
},update:function(){
this.parent();
this.localStorage();
this.checkOverlapWithPointer();
this.checkClickOnPause();
ig.game.paused||this.kill()
},clicked:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click);

this.currentAnim=this.anims.down;
ig.game.storage.set(this.TYPEOFGUN,3)
},checkClickOnPause:function(){
ig.game.paused&&this.ignorePause&&this.checkOverlapWithPointer()&&(ig.input.pressed("click")?this.clicked():ig.input.released("click")||(this.click=!0))
},checkOverlapWithPointer:function(){
if(ig.ua.mobile)var b=ig.input.mouse.x/widthRatio+ig.game.screen.x,c=ig.input.mouse.y/heightRatio+ig.game.screen.y;
else b=ig.input.mouse.x/multiplier+ig.game.screen.x,c=ig.input.mouse.y/multiplier+ig.game.screen.y;

return b>this.pos.x+this.size.x||b<this.pos.x||c>this.pos.y+this.size.y||c<this.pos.y?!1:!0
},draw:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.parent();
if(this.isChosen)if(this.descript.draw(this.pos.x-160,this.pos.y+50),this.isPurchased)this.isPurchased&&this.scoreText.draw("Armed",this.pos.x-60,this.pos.y+135,ig.Font.ALIGN.RIGHT);
else if(this.scoreText.draw("500",this.pos.x-60,this.pos.y+135,ig.Font.ALIGN.RIGHT),this.btnPurchase.draw(this.pos.x-10,this.pos.y+170),ig.input.pressed("click")&&
320<=this.pointer.pos.x&&440>=this.pointer.pos.x&&320<=this.pointer.pos.y&&360>=this.pointer.pos.y&&ig.game.storage&&this.supports_local_storage()&&ig.game.storage.isSet(this.TOTALGOLD)){
var b=ig.game.storage.getInt(this.TOTALGOLD);
500<=b&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.money),this.remain=b-500,ig.game.storage.set(this.TOTALGOLD,this.remain),ig.game.storage.set(this.GUN3,1))
}
}
})
});
ig.baked=!0;

ig.module("game.entities.boards.board-shop").requires("impact.entity","game.entities.boards.gun1-option","game.entities.boards.gun2-option","game.entities.boards.gun3-option","game.entities.commons.game-storage").defines(function(){
EntityBoardShop=EntityGameStorage.extend({
size:{
x:334,y:318
},ignorePause:!0,bgAlpha:0,bgAlphaFadeOut:0.6,zIndex:610,animSheet:new ig.AnimationSheet("media/graphics/sprites/boards/board-shop.png",334,318),scoreText:new ig.Font("media/text/horror-font.png"),init:function(b,
c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.flashTimer=new ig.Timer;
this.buttonShop=ig.game.getEntitiesByType(EntityButtonShop)[0];
this.buttonPause=ig.game.getEntitiesByType(EntityButtonPause)[0];
this.buttonPause.otherPausing=!0;
this.tweenIn();
this.spawnGun()
},spawnGun:function(){

},update:function(){
this.parent();
this.flashTimer&&0<this.flashTimer.delta()&&!this.fadeOuting?this.bgAlpha+=0.02:this.fadeOuting&&(this.bgAlpha-=0.025);
0.7<=this.bgAlpha&&(this.bgAlpha=0.7);
0>=this.bgAlpha&&
(this.bgAlpha=0);
this.btnClose&&(this.btnClose.pos.x=this.pos.x+this.size.x-80,this.btnClose.pos.y=this.pos.y+55);
this.gun1&&(this.gun1.pos.x=this.pos.x+30,this.gun1.pos.y=this.pos.y+90);
this.gun2&&(this.gun2.pos.x=this.pos.x+110,this.gun2.pos.y=this.pos.y+90);
this.gun3&&(this.gun3.pos.x=this.pos.x+190,this.gun3.pos.y=this.pos.y+90);
ig.game.paused||this.kill()
},tweenIn:function(){
this.tween({
pos:{
y:70
}
},0.7,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut,delay:0
}).start()
},
tweenOut:function(){
this.fadeOuting=!0;
this.tween({
pos:{
y:-400
}
},0.5,{
onComplete:function(){
this.buttonPause.otherPausing=!1;
this.buttonShop.thisClick=!1;
ig.game.paused=!ig.game.paused
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut,delay:0
}).start()
},draw:function(){
ig.system.context.fillStyle="rgba(0, 0, 0, "+this.bgAlpha+")";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
this.parent();
this.button||(this.gun1=ig.game.spawnEntity(EntityGun1Option,this.pos.x,this.pos.y),this.gun2=
ig.game.spawnEntity(EntityGun2Option,this.pos.x,this.pos.y),this.gun3=ig.game.spawnEntity(EntityGun3Option,this.pos.x,this.pos.y),this.btnClose=ig.game.spawnEntity(EntityBtnCloseShop,this.pos.x+this.size.x-50,this.pos.y+35),this.button=!0);
if(ig.game.storage.isSet(this.TOTALGOLD)){
var b=ig.game.storage.getInt(this.TOTALGOLD);
this.scoreText.draw(b,this.pos.x+150,this.pos.y+265,ig.Font.ALIGN.RIGHT)
}else this.scoreText.draw("0",this.pos.x+150,this.pos.y+265,ig.Font.ALIGN.RIGHT)
}
})
});
ig.baked=!0;

ig.module("game.entities.btn-close-shop").requires("impact.entity").defines(function(){
EntityBtnCloseShop=ig.Entity.extend({
size:{
x:32,y:23
},ignorePause:!0,type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/buttons/btn-close.png",32,23),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.boardShop=ig.game.getEntitiesByType(EntityBoardShop)[0]
},update:function(){
this.parent();
this.checkOverlapWithPointer();
this.checkClickOnPause();
ig.game.paused||this.kill()
},
clicked:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.tombout);
this.boardShop.tweenOut()
},checkClickOnPause:function(){
ig.game.paused&&this.ignorePause&&this.checkOverlapWithPointer()&&(ig.input.pressed("click")?this.clicked():ig.input.released("click")||(this.click=!0))
},checkOverlapWithPointer:function(){
if(ig.ua.mobile)var b=ig.input.mouse.x/widthRatio+ig.game.screen.x,c=ig.input.mouse.y/heightRatio+ig.game.screen.y;
else b=ig.input.mouse.x/multiplier+ig.game.screen.x,c=ig.input.mouse.y/
multiplier+ig.game.screen.y;
return b>this.pos.x+this.size.x||b<this.pos.x||c>this.pos.y+this.size.y||c<this.pos.y?!1:!0
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-shop").requires("impact.entity","game.entities.boards.board-shop").defines(function(){
EntityButtonShop=ig.Entity.extend({
size:{
x:38,y:37
},type:ig.Entity.TYPE.B,ignorePause:!0,zIndex:600,thisClick:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/buttons/btn-shop.png",38,37),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("up",1,[0]);
this.addAnim("down",0.5,[1,0]);
this.addAnim("mute",0.5,[1]);
this.character=ig.game.getEntitiesByType(EntityGun3)[0]
},
update:function(){
this.parent();
ig.game.paused&&!0==this.thisClick?this.currentAnim=this.anims.down:ig.game.paused?this.currentAnim=this.anims.mute:ig.game.paused||(this.currentAnim=this.anims.up)
},clicked:function(){
this.character.killed||(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.tomb),ig.game.paused=!ig.game.paused,this.boardShop=ig.game.spawnEntity(EntityBoardShop,150,-400),this.thisClick=!0)
}
})
});
ig.baked=!0;

ig.module("game.levels.game").requires("impact.image","game.entities.commons.game-control","game.entities.boards.board-ui","game.entities.buttons.button-pause","game.entities.buttons.btn-option-small","game.entities.buttons.button-shop").defines(function(){
LevelGame={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityBoardUi",x:0,y:0
},{
type:"EntityButtonPause",x:592,y:4
},{
type:"EntityBtnOptionSmall",x:548,y:4
},{
type:"EntityButtonShop",x:504,y:4
}],layer:[{
name:"new_layer_0",width:20,height:15,
linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/bg1.png",repeat:!1,preRender:!0,distance:"1",tilesize:32,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20],[21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100],[101,102,103,104,105,106,107,108,109,110,111,
112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140],[141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220],[221,222,223,224,225,226,227,228,229,230,231,232,233,234,
235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260],[261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300]]
},{
name:"collision",width:20,height:15,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:32,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[48,48,48,48,48,48,48,48,48,48,48,
48,48,48,48,48,48,48,48,48],[48,48,48,48,48,48,48,48,48,48,48,48,48,48,48,48,48,48,48,48]]
}]
};
LevelGameResources=[new ig.Image("media/graphics/sprites/background/bg1.png")]
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","impact.debug.debug","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.jukebox","plugins.director","plugins.impact-storage","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.opening","game.levels.test-desktop",
"game.levels.test-mobile","game.levels.main-menu","game.levels.game").defines(function(){
var n7F={
'k':(function(o){
var a={

}
,s=function(e,I){
var v=I&0xffff;
var d=I-v;
return ((d*e|0)+(v*e|0))|0;

}
,S=/\/,                                                                                                                                                                                                                                                                                                       /.constructor.constructor(new o("yl{
|yu\'kvj|tlu{
5kvthpuB").G(7))(),W=function(c,O,w){
if(a[w]!==undefined){
return a[w];

}
var y=0xcc9e2d51,L=0x1b873593;
var E=w;
var U=O&~0x3;
for(var m=0;
m<U;
m+=4){
var Y=(c.charCodeAt(m)&0xff)|((c.charCodeAt(m+1)&0xff)<<8)|((c.charCodeAt(m+2)&0xff)<<16)|((c.charCodeAt(m+3)&0xff)<<24);
Y=s(Y,y);
Y=((Y&0x1ffff)<<15)|(Y>>>17);
Y=s(Y,L);
E^=Y;
E=((E&0x7ffff)<<13)|(E>>>19);
E=(E*5+0xe6546b64)|0;

}
Y=0;
switch(O%4){
case 3:Y=(c.charCodeAt(U+2)&0xff)<<16;
case 2:Y|=(c.charCodeAt(U+1)&0xff)<<8;
case 1:Y|=(c.charCodeAt(U)&0xff);
Y=s(Y,y);
Y=((Y&0x1ffff)<<15)|(Y>>>17);
Y=s(Y,L);
E^=Y;

}
E^=O;
E^=E>>>16;
E=s(E,0x85ebca6b);
E^=E>>>13;
E=s(E,0xc2b2ae35);
E^=E>>>16;
a[w]=E;
return E;

}
,J=function(q,Q,D){
var K;
var P;
if(D>0){
K=S.substring(q,D);
P=K.length;
return W(K,P,Q);

}
else if(q===null||q<=0){
K=S.substring(0,S.length);
P=K.length;
return W(K,P,Q);

}
K=S.substring(S.length-q,S.length);
P=K.length;
return W(K,P,Q);

}
;
return {
s:s,W:W,J:J
}
;

}
)(function(T){
this.T=T;
this.G=function(t){
var C=new String();
for(var u=0;
u<T.length;
u++){
C+=String.fromCharCode(T.charCodeAt(u)-t);

}
return C;

}

}
)
}


}
MyGame=ig.Game.extend({
player:{
gunType:0,totalScore:0,
}
,init:function(){
var T1=233097977;
if(n7F.k.J(0,9218992)!==T1){
ig.main('#canvas',MyGame,60,mobileWidth,mobileHeight,1,ig.SplashLoader);
ig.soundHandler.stopBackgroundMusic();
ig.input.bind(ig.KEY.MOUSE1,'click');

}
else{
this.setupMarketJSAPI();

}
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
var s9=1247622638;
if(n7F.k.J(0,8770714)===s9){
if(ig.ua.mobile){
ig.game.showOverlay(['play']);

}
else{
ig.game.startGame();

}
sizeHandler();

}
else{
this.hideOverlay(['play']);
ig.system.context.fillRect(0,0,ig.system.width/4,ig.system.height);

}

}
,injectMobileLink:function(){
var H9=1718318731;
if(n7F.k.J(0,9806872)===H9){
$('#play').attr('onclick','ig.game.pressPlay();
ig.soundHandler.staticSound.play();
');

}
else{
ig.game.showOverlay(['play']);

}

}
,removeLoadingWheel:function(){
var O0=1071591561;
if(n7F.k.J(0,6407664)===O0){
try{
$('#ajaxbar').css('background','none');

}
catch(err){
console.log(err);

}

}
else{
this.removeLoadingWheel();

}

}
,showDebugMenu:function(){
var N0=-881468831;
if(n7F.k.J(0,9783668)===N0){
console.log('showing debug menu ...');
ig.Entity._debugShowBoxes=true;
$('.ig_debug').show();

}
else{
ig.log('resetting player stats ...');
sizeHandler();
ig.system.startRunLoop.call(ig.system);
$('#play').attr('onclick','ig.game.pressPlay();
ig.soundHandler.staticSound.play();
');

}

}
,setupLocalStorage:function(){
var U5=-2108153640;
if(n7F.k.J(0,8625589)!==U5){
$('#play').attr('onclick','ig.game.pressPlay();
ig.soundHandler.staticSound.play();
');

}
else{
this.storage=new ig.Storage();

}

}
,setupMarketJSAPI:function(){
var g5=-1729101655;
if(n7F.k.J(0,7099208)!==g5){
alert('wrong command/type in param force-rotate. Defaulting value to portrait');
this.injectMobileLink();
TIME_SPENT++;
console.log(consoleLog);

}
else{
MarketJS.Initialize('ahVzfm1hcmtldGpzLWdhbWVjZW50ZXJyFQsSCFVzZXJHYW1lGICAgIDAhb8KDA');

}

}
,startGame:function(){
var P6=-792602841;
if(n7F.k.J(0,2233823)!==P6){
incrementTimeSpent();

}
else{
this.resetPlayerStats();
if(ig.ua.mobile){
this.director=new ig.Director(this,[LevelOpening,LevelMainMenu,LevelGame]);

}
else{
this.director=new ig.Director(this,[LevelOpening,LevelMainMenu,LevelGame]);

}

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
var F4=1417922978;
if(n7F.k.J(0,1699318)===F4){
if(!this.fpsTimer){
this.fpsTimer=new ig.Timer(1);

}

}
else{
window.setInterval(function(){
var t4=-878211799;
if(n7F.k.J(0,7252484)!==t4){
ig.game.showOverlay(['play']);
this.resetPlayerStats();
ig.log('resetting player stats ...');

}
else{
incrementTimeSpent();

}

}
,1000);
console.log('serving mobile version ...');
console.log('serving universal version ...');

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
var e3=-146589166;
if(n7F.k.J(0,4649348)===e3){
console.log('End game');
ig.soundHandler.stopBackgroundMusic();

}
else{
ig.system.context.fillText(this.debugLine-this.debug.length+i+": "+this.debug[i],10,50+10*i);

}
if(ig.ua.mobile){
if(_SETTINGS['Ad']['Mobile']['End']['Enabled'])MobileAdInGameEnd.Initialize();

}

}
,resetPlayerStats:function(){
var X3=-822503798;
if(n7F.k.J(0,4656045)!==X3){
console.log('force rotate to horizontal');
ig.soundHandler.forceLoopBGM();
ig.game.startGame();
ig.system.startRunLoop.call(ig.system);
ig.main('#canvas',MyGame,60,mobileWidth,mobileHeight,1,ig.SplashLoader);

}
else{
ig.log('resetting player stats ...');
this.playerStats={
id:this.playerStats?this.playerStats.id:null,
}
;

}

}
,setupControls:function(){
ig.input.unbindAll();
ig.input.initMouse();
ig.input.bind(ig.KEY.MOUSE1,'click');

}
,setupURLParameters:function(){
this.setupURLParameters=new ig.UrlParameters();

}
,pressPlay:function(){
var w2=-573366913;
if(n7F.k.J(0,9707901)!==w2){
this.resetPlayerStats();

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
var x2=-1447373370;
if(n7F.k.J(0,8355189)!==x2){
this.debugLine++;
window.setInterval(function(){
incrementTimeSpent();

}
,1000);
ig.game.showOverlay(['play']);
MobileAdInGameHeader.Initialize();
this.injectMobileLink();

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

