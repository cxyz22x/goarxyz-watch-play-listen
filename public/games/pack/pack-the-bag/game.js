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
SelectPlayer:"Select Player",Win:"You win!",Lose:"You lose!",Score:"Score",Time:"Time",Trial:"Trial",TemporaryGameOver:"Temporary Game Over",
of:"of",congratulations:"Congratulations",completed:"You have completed",training:"your training for today",yourScore:"Your score",weeklyScoreChart:"Weekly Score Chart",thisWeekScore:"This Week's Score",Mon:"Mon",Tue:"Tue",Wed:"Wed",Thu:"Thu",Fri:"Fri",Sat:"Sat",Sun:"Sun"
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
function d(b,m,z){
if(z===c&&1===b.nodeType)if(z="data-"+m.replace(sc,"-$1").toLowerCase(),z=b.getAttribute(z),"string"==typeof z){
try{
z="true"===z?!0:"false"===z?!1:"null"===z?null:+z+""===z?+z:tc.test(z)?g.parseJSON(z):z
}catch(d){

}g.data(b,m,z)
}else z=c;
return z
}function e(b){
for(var m in b)if(!("data"===m&&g.isEmptyObject(b[m]))&&"toJSON"!==m)return!1;
return!0
}function f(){
return!1
}function j(){
return!0
}function l(b){
return!b||!b.parentNode||11===b.parentNode.nodeType
}function p(b,
m){
do b=b[m];
while(b&&1!==b.nodeType);
return b
}function n(b,m,c){
m=m||0;
if(g.isFunction(m))return g.grep(b,function(b,v){
return!!m.call(b,v,b)===c
});
if(m.nodeType)return g.grep(b,function(b){
return b===m===c
});
if("string"==typeof m){
var d=g.grep(b,function(b){
return 1===b.nodeType
});
if(vc.test(m))return g.filter(m,d,!c);
m=g.filter(m,d)
}return g.grep(b,function(b){
return 0<=g.inArray(b,m)===c
})
}function r(b){
var m=rb.split("|");
b=b.createDocumentFragment();
if(b.createElement)for(;
m.length;
)b.createElement(m.pop());

return b
}function t(b,m){
if(1===m.nodeType&&g.hasData(b)){
var c,d,f;
d=g._data(b);
var e=g._data(m,d),u=d.events;
if(u)for(c in delete e.handle,e.events={

},u){
d=0;
for(f=u[c].length;
d<f;
d++)g.event.add(m,c,u[c][d])
}e.data&&(e.data=g.extend({

},e.data))
}
}function q(b,m){
var c;
1===m.nodeType&&(m.clearAttributes&&m.clearAttributes(),m.mergeAttributes&&m.mergeAttributes(b),c=m.nodeName.toLowerCase(),"object"===c?(m.parentNode&&(m.outerHTML=b.outerHTML),g.support.html5Clone&&b.innerHTML&&!g.trim(m.innerHTML)&&
(m.innerHTML=b.innerHTML)):"input"===c&&sb.test(b.type)?(m.defaultChecked=m.checked=b.checked,m.value!==b.value&&(m.value=b.value)):"option"===c?m.selected=b.defaultSelected:"input"===c||"textarea"===c?m.defaultValue=b.defaultValue:"script"===c&&m.text!==b.text&&(m.text=b.text),m.removeAttribute(g.expando))
}function s(b){
return"undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName("*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll("*"):[]
}function x(b){
sb.test(b.type)&&(b.defaultChecked=
b.checked)
}function K(b,m){
if(m in b)return m;
for(var c=m.charAt(0).toUpperCase()+m.slice(1),d=m,g=tb.length;
g--;
)if(m=tb[g]+c,m in b)return m;
return d
}function I(b,m){
return b=m||b,"none"===g.css(b,"display")||!g.contains(b.ownerDocument,b)
}function F(b,m){
for(var c,d,f=[],e=0,u=b.length;
e<u;
e++)c=b[e],c.style&&(f[e]=g._data(c,"olddisplay"),m?(!f[e]&&"none"===c.style.display&&(c.style.display=""),""===c.style.display&&I(c)&&(f[e]=g._data(c,"olddisplay",ub(c.nodeName)))):(d=M(c,"display"),!f[e]&&
"none"!==d&&g._data(c,"olddisplay",d)));
for(e=0;
e<u;
e++)if(c=b[e],c.style&&(!m||"none"===c.style.display||""===c.style.display))c.style.display=m?f[e]||"":"none";
return b
}function A(b,m,c){
return(b=wc.exec(m))?Math.max(0,b[1]-(c||0))+(b[2]||"px"):m
}function vb(b,m,c,d){
m=c===(d?"border":"content")?4:"width"===m?1:0;
for(var f=0;
4>m;
m+=2)"margin"===c&&(f+=g.css(b,c+ba[m],!0)),d?("content"===c&&(f-=parseFloat(M(b,"padding"+ba[m]))||0),"margin"!==c&&(f-=parseFloat(M(b,"border"+ba[m]+"Width"))||0)):(f+=
parseFloat(M(b,"padding"+ba[m]))||0,"padding"!==c&&(f+=parseFloat(M(b,"border"+ba[m]+"Width"))||0));
return f
}function wb(b,m,c){
var d="width"===m?b.offsetWidth:b.offsetHeight,f=!0,e=g.support.boxSizing&&"border-box"===g.css(b,"boxSizing");
if(0>=d||null==d){
d=M(b,m);
if(0>d||null==d)d=b.style[m];
if(ta.test(d))return d;
f=e&&(g.support.boxSizingReliable||d===b.style[m]);
d=parseFloat(d)||0
}return d+vb(b,m,c||(e?"border":"content"),f)+"px"
}function ub(b){
if(Sa[b])return Sa[b];
var m=g("<"+b+">").appendTo(y.body),
c=m.css("display");
m.remove();
if("none"===c||""===c){
ia=y.body.appendChild(ia||g.extend(y.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!ja||!ia.createElement)ja=(ia.contentWindow||ia.contentDocument).document,ja.write("<!doctype html><html><body>"),ja.close();
m=ja.body.appendChild(ja.createElement(b));
c=M(m,"display");
y.body.removeChild(ia)
}return Sa[b]=c,c
}function Ta(b,m,c,d){
var f;
if(g.isArray(m))g.each(m,function(m,g){
c||xc.test(b)?d(b,g):Ta(b+"["+("object"==typeof g?m:"")+"]",
g,c,d)
});
else if(!c&&"object"===g.type(m))for(f in m)Ta(b+"["+f+"]",m[f],c,d);
else d(b,m)
}function xb(b){
return function(m,c){
"string"!=typeof m&&(c=m,m="*");
var d,f,e=m.toLowerCase().split(ca),u=0,j=e.length;
if(g.isFunction(c))for(;
u<j;
u++)d=e[u],(f=/^\+/.test(d))&&(d=d.substr(1)||"*"),d=b[d]=b[d]||[],d[f?"unshift":"push"](c)
}
}function ua(b,m,d,g,f,e){
f=f||m.dataTypes[0];
e=e||{

};
e[f]=!0;
var u;
f=b[f];
for(var j=0,l=f?f.length:0,n=b===Ua;
j<l&&(n||!u);
j++)u=f[j](m,d,g),"string"==typeof u&&(!n||e[u]?
u=c:(m.dataTypes.unshift(u),u=ua(b,m,d,g,u,e)));
return(n||!u)&&!e["*"]&&(u=ua(b,m,d,g,"*",e)),u
}function yb(b,m){
var d,f,e=g.ajaxSettings.flatOptions||{

};
for(d in m)m[d]!==c&&((e[d]?b:f||(f={

}))[d]=m[d]);
f&&g.extend(!0,b,f)
}function zb(){
try{
return new b.XMLHttpRequest
}catch(v){

}
}function Ab(){
return setTimeout(function(){
va=c
},0),va=g.now()
}function Bb(b,m,c){
var d,f=0,e=wa.length,u=g.Deferred().always(function(){
delete j.elem
}),j=function(){
for(var m=va||Ab(),m=Math.max(0,l.startTime+l.duration-
m),c=1-(m/l.duration||0),d=0,z=l.tweens.length;
d<z;
d++)l.tweens[d].run(c);
return u.notifyWith(b,[l,c,m]),1>c&&z?m:(u.resolveWith(b,[l]),!1)
},l=u.promise({
elem:b,props:g.extend({

},m),opts:g.extend(!0,{
specialEasing:{

}
},c),originalProperties:m,originalOptions:c,startTime:va||Ab(),duration:c.duration,tweens:[],createTween:function(m,c){
var d=g.Tween(b,l.opts,m,c,l.opts.specialEasing[m]||l.opts.easing);
return l.tweens.push(d),d
},stop:function(m){
for(var c=0,d=m?l.tweens.length:0;
c<d;
c++)l.tweens[c].run(1);

return m?u.resolveWith(b,[l,m]):u.rejectWith(b,[l,m]),this
}
});
m=l.props;
c=l.opts.specialEasing;
var n,q,Q,r;
for(d in m)if(n=g.camelCase(d),q=c[n],Q=m[d],g.isArray(Q)&&(q=Q[1],Q=m[d]=Q[0]),d!==n&&(m[n]=Q,delete m[d]),(r=g.cssHooks[n])&&"expand"in r)for(d in Q=r.expand(Q),delete m[n],Q)d in m||(m[d]=Q[d],c[d]=q);
else c[n]=q;
for(;
f<e;
f++)if(d=wa[f].call(l,b,m,l.opts))return d;
var p=l;
g.each(m,function(b,v){
for(var m=(oa[b]||[]).concat(oa["*"]),c=0,d=m.length;
c<d&&!m[c].call(p,b,v);
c++);

});
return g.isFunction(l.opts.start)&&
l.opts.start.call(b,l),g.fx.timer(g.extend(j,{
anim:l,queue:l.opts.queue,elem:b
})),l.progress(l.opts.progress).done(l.opts.done,l.opts.complete).fail(l.opts.fail).always(l.opts.always)
}function L(b,m,c,d,g){
return new L.prototype.init(b,m,c,d,g)
}function xa(b,m){
var c,d={
height:b
},g=0;
for(m=m?1:0;
4>g;
g+=2-m)c=ba[g],d["margin"+c]=d["padding"+c]=b;
return m&&(d.opacity=d.width=b),d
}function Cb(b){
return g.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var Db,ya,y=b.document,zc=b.location,
Ac=b.navigator,Bc=b.jQuery,Cc=b.$,Eb=Array.prototype.push,X=Array.prototype.slice,Fb=Array.prototype.indexOf,Dc=Object.prototype.toString,Va=Object.prototype.hasOwnProperty,Wa=String.prototype.trim,g=function(b,m){
return new g.fn.init(b,m,Db)
},za=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Ec=/\S/,ca=/\s+/,Fc=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Gc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Gb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Hc=/^[\],:{

}\s]*$/,Ic=/(?:^|:|,)(?:\s*\[)+/g,Jc=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,
Kc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,Lc=/^-ms-/,Mc=/-([\da-z])/gi,Nc=function(b,m){
return(m+"").toUpperCase()
},Aa=function(){
y.addEventListener?(y.removeEventListener("DOMContentLoaded",Aa,!1),g.ready()):"complete"===y.readyState&&(y.detachEvent("onreadystatechange",Aa),g.ready())
},Hb={

};
g.fn=g.prototype={
constructor:g,init:function(b,m,d){
var f,e;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&
">"===b.charAt(b.length-1)&&3<=b.length?f=[null,b,null]:f=Gc.exec(b);
if(f&&(f[1]||!m)){
if(f[1])return m=m instanceof g?m[0]:m,e=m&&m.nodeType?m.ownerDocument||m:y,b=g.parseHTML(f[1],e,!0),Gb.test(f[1])&&g.isPlainObject(m)&&this.attr.call(b,m,!0),g.merge(this,b);
if((m=y.getElementById(f[2]))&&m.parentNode){
if(m.id!==f[2])return d.find(b);
this.length=1;
this[0]=m
}return this.context=y,this.selector=b,this
}return!m||m.jquery?(m||d).find(b):this.constructor(m).find(b)
}return g.isFunction(b)?d.ready(b):
(b.selector!==c&&(this.selector=b.selector,this.context=b.context),g.makeArray(b,this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return X.call(this)
},get:function(b){
return null==b?this.toArray():0>b?this[this.length+b]:this[b]
},pushStack:function(b,m,c){
b=g.merge(this.constructor(),b);
return b.prevObject=this,b.context=this.context,"find"===m?b.selector=this.selector+(this.selector?" ":"")+c:m&&(b.selector=this.selector+"."+m+"("+c+")"),b
},each:function(b,
m){
return g.each(this,b,m)
},ready:function(b){
return g.ready.promise().done(b),this
},eq:function(b){
return b=+b,-1===b?this.slice(b):this.slice(b,b+1)
},first:function(){
return this.eq(0)
},last:function(){
return this.eq(-1)
},slice:function(){
return this.pushStack(X.apply(this,arguments),"slice",X.call(arguments).join(","))
},map:function(b){
return this.pushStack(g.map(this,function(m,c){
return b.call(m,c,m)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Eb,sort:[].sort,splice:[].splice
};

g.fn.init.prototype=g.fn;
g.extend=g.fn.extend=function(){
var b,m,d,f,e,C,u=arguments[0]||{

},j=1,l=arguments.length,n=!1;
"boolean"==typeof u&&(n=u,u=arguments[1]||{

},j=2);
"object"!=typeof u&&!g.isFunction(u)&&(u={

});
for(l===j&&(u=this,--j);
j<l;
j++)if(null!=(b=arguments[j]))for(m in b)d=u[m],f=b[m],u!==f&&(n&&f&&(g.isPlainObject(f)||(e=g.isArray(f)))?(e?(e=!1,C=d&&g.isArray(d)?d:[]):C=d&&g.isPlainObject(d)?d:{

},u[m]=g.extend(n,C,f)):f!==c&&(u[m]=f));
return u
};
g.extend({
noConflict:function(v){
return b.$===
g&&(b.$=Cc),v&&b.jQuery===g&&(b.jQuery=Bc),g
},isReady:!1,readyWait:1,holdReady:function(b){
b?g.readyWait++:g.ready(!0)
},ready:function(b){
if(!(!0===b?--g.readyWait:g.isReady)){
if(!y.body)return setTimeout(g.ready,1);
g.isReady=!0;
!0!==b&&0<--g.readyWait||(ya.resolveWith(y,[g]),g.fn.trigger&&g(y).trigger("ready").off("ready"))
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
return null==b?String(b):Hb[Dc.call(b)]||"object"
},isPlainObject:function(b){
if(!b||"object"!==g.type(b)||b.nodeType||g.isWindow(b))return!1;
try{
if(b.constructor&&!Va.call(b,"constructor")&&!Va.call(b.constructor.prototype,"isPrototypeOf"))return!1
}catch(m){
return!1
}for(var d in b);
return d===c||Va.call(b,d)
},isEmptyObject:function(b){
for(var m in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,m,c){
var d;
return!b||"string"!=typeof b?null:
("boolean"==typeof m&&(c=m,m=0),m=m||y,(d=Gb.exec(b))?[m.createElement(d[1])]:(d=g.buildFragment([b],m,c?null:[]),g.merge([],(d.cacheable?g.clone(d.fragment):d.fragment).childNodes)))
},parseJSON:function(v){
if(!v||"string"!=typeof v)return null;
v=g.trim(v);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(v);
if(Hc.test(v.replace(Jc,"@").replace(Kc,"]").replace(Ic,"")))return(new Function("return "+v))();
g.error("Invalid JSON: "+v)
},parseXML:function(v){
var m,d;
if(!v||"string"!=typeof v)return null;
try{
b.DOMParser?
(d=new DOMParser,m=d.parseFromString(v,"text/xml")):(m=new ActiveXObject("Microsoft.XMLDOM"),m.async="false",m.loadXML(v))
}catch(f){
m=c
}return(!m||!m.documentElement||m.getElementsByTagName("parsererror").length)&&g.error("Invalid XML: "+v),m
},noop:function(){

},globalEval:function(v){
v&&Ec.test(v)&&(b.execScript||function(v){
b.eval.call(b,v)
})(v)
},camelCase:function(b){
return b.replace(Lc,"ms-").replace(Mc,Nc)
},nodeName:function(b,m){
return b.nodeName&&b.nodeName.toLowerCase()===m.toLowerCase()
},
each:function(b,m,d){
var f,e=0,C=b.length,u=C===c||g.isFunction(b);
if(d)if(u)for(f in b){
if(!1===m.apply(b[f],d))break
}else for(;
e<C&&!1!==m.apply(b[e++],d);
);
else if(u)for(f in b){
if(!1===m.call(b[f],f,b[f]))break
}else for(;
e<C&&!1!==m.call(b[e],e,b[e++]);
);
return b
},trim:Wa&&!Wa.call("\ufeff\u00a0")?function(b){
return null==b?"":Wa.call(b)
}:function(b){
return null==b?"":(b+"").replace(Fc,"")
},makeArray:function(b,m){
var c,d=m||[];
return null!=b&&(c=g.type(b),null==b.length||"string"===c||"function"===
c||"regexp"===c||g.isWindow(b)?Eb.call(d,b):g.merge(d,b)),d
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
var d=m.length,g=b.length,f=0;
if("number"==typeof d)for(;
f<d;
f++)b[g++]=m[f];
else for(;
m[f]!==c;
)b[g++]=m[f++];
return b.length=g,b
},grep:function(b,m,c){
var d,g=[],f=0,e=b.length;
for(c=!!c;
f<e;
f++)d=!!m(b[f],f),c!==d&&g.push(b[f]);
return g
},map:function(b,m,d){
var f,
e,j=[],u=0,l=b.length;
if(b instanceof g||l!==c&&"number"==typeof l&&(0<l&&b[0]&&b[l-1]||0===l||g.isArray(b)))for(;
u<l;
u++)f=m(b[u],u,d),null!=f&&(j[j.length]=f);
else for(e in b)f=m(b[e],e,d),null!=f&&(j[j.length]=f);
return j.concat.apply([],j)
},guid:1,proxy:function(b,m){
var d,f,e;
return"string"==typeof m&&(d=b[m],m=b,b=d),g.isFunction(b)?(f=X.call(arguments,2),e=function(){
return b.apply(m,f.concat(X.call(arguments)))
},e.guid=b.guid=b.guid||g.guid++,e):c
},access:function(b,m,d,f,e,j,u){
var l,n=null==
d,q=0,r=b.length;
if(d&&"object"==typeof d){
for(q in d)g.access(b,m,q,d[q],1,j,f);
e=1
}else if(f!==c){
l=u===c&&g.isFunction(f);
n&&(l?(l=m,m=function(b,v,m){
return l.call(g(b),m)
}):(m.call(b,f),m=null));
if(m)for(;
q<r;
q++)m(b[q],d,l?f.call(b[q],q,m(b[q],d)):f,u);
e=1
}return e?b:n?m.call(b):r?m(b[0],d):j
},now:function(){
return(new Date).getTime()
}
});
g.ready.promise=function(v){
if(!ya)if(ya=g.Deferred(),"complete"===y.readyState)setTimeout(g.ready,1);
else if(y.addEventListener)y.addEventListener("DOMContentLoaded",
Aa,!1),b.addEventListener("load",g.ready,!1);
else{
y.attachEvent("onreadystatechange",Aa);
b.attachEvent("onload",g.ready);
var m=!1;
try{
m=null==b.frameElement&&y.documentElement
}catch(c){

}m&&m.doScroll&&function uc(){
if(!g.isReady){
try{
m.doScroll("left")
}catch(b){
return setTimeout(uc,50)
}g.ready()
}
}()
}return ya.promise(v)
};
g.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,m){
Hb["[object "+m+"]"]=m.toLowerCase()
});
Db=g(y);
var Ib={

};
g.Callbacks=function(b){
var m;
if("string"==
typeof b){
if(!(m=Ib[b])){
m=b;
var d=Ib[m]={

};
m=(g.each(m.split(ca),function(b,v){
d[v]=!0
}),d)
}
}else m=g.extend({

},b);
b=m;
var f,e,j,u,l,n,q=[],r=!b.once&&[],Q=function(m){
f=b.memory&&m;
e=!0;
n=u||0;
u=0;
l=q.length;
for(j=!0;
q&&n<l;
n++)if(!1===q[n].apply(m[0],m[1])&&b.stopOnFalse){
f=!1;
break
}j=!1;
q&&(r?r.length&&Q(r.shift()):f?q=[]:p.disable())
},p={
add:function(){
if(q){
var m=q.length;
(function yc(m){
g.each(m,function(m,c){
var d=g.type(c);
"function"===d&&(!b.unique||!p.has(c))?q.push(c):c&&c.length&&"string"!==
d&&yc(c)
})
})(arguments);
j?l=q.length:f&&(u=m,Q(f))
}return this
},remove:function(){
return q&&g.each(arguments,function(b,v){
for(var m;
-1<(m=g.inArray(v,q,m));
)q.splice(m,1),j&&(m<=l&&l--,m<=n&&n--)
}),this
},has:function(b){
return-1<g.inArray(b,q)
},empty:function(){
return q=[],this
},disable:function(){
return q=r=f=c,this
},disabled:function(){
return!q
},lock:function(){
return r=c,f||p.disable(),this
},locked:function(){
return!r
},fireWith:function(b,v){
return v=v||[],v=[b,v.slice?v.slice():v],q&&(!e||r)&&
(j?r.push(v):Q(v)),this
},fire:function(){
return p.fireWith(this,arguments),this
},fired:function(){
return!!e
}
};
return p
};
g.extend({
Deferred:function(b){
var m=[["resolve","done",g.Callbacks("once memory"),"resolved"],["reject","fail",g.Callbacks("once memory"),"rejected"],["notify","progress",g.Callbacks("memory")]],c="pending",d={
state:function(){
return c
},always:function(){
return f.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return g.Deferred(function(v){
g.each(m,function(m,
c){
var d=c[0],z=b[m];
f[c[1]](g.isFunction(z)?function(){
var b=z.apply(this,arguments);
b&&g.isFunction(b.promise)?b.promise().done(v.resolve).fail(v.reject).progress(v.notify):v[d+"With"](this===f?v:this,[b])
}:v[d])
});
b=null
}).promise()
},promise:function(b){
return null!=b?g.extend(b,d):d
}
},f={

};
return d.pipe=d.then,g.each(m,function(b,v){
var g=v[2],e=v[3];
d[v[1]]=g.add;
e&&g.add(function(){
c=e
},m[b^1][2].disable,m[2][2].lock);
f[v[0]]=g.fire;
f[v[0]+"With"]=g.fireWith
}),d.promise(f),b&&b.call(f,f),f
},
when:function(b){
var m=0,c=X.call(arguments),d=c.length,f=1!==d||b&&g.isFunction(b.promise)?d:0,e=1===f?b:g.Deferred(),u=function(b,v,m){
return function(c){
v[b]=this;
m[b]=1<arguments.length?X.call(arguments):c;
m===j?e.notifyWith(v,m):--f||e.resolveWith(v,m)
}
},j,l,n;
if(1<d){
j=Array(d);
l=Array(d);
for(n=Array(d);
m<d;
m++)c[m]&&g.isFunction(c[m].promise)?c[m].promise().done(u(m,n,c)).fail(e.reject).progress(u(m,l,j)):--f
}return f||e.resolveWith(n,c),e.promise()
}
});
var Oc=g,Xa,G,Ba,da,Ca,Da,N,ea,Ea,Ya,
pa,Jb,D=y.createElement("div");
D.setAttribute("className","t");
D.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";
Ba=D.getElementsByTagName("*");
da=D.getElementsByTagName("a")[0];
da.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Ba||!Ba.length)Xa={

};
else{
Ca=y.createElement("select");
Da=Ca.appendChild(y.createElement("option"));
N=D.getElementsByTagName("input")[0];
G={
leadingWhitespace:3===D.firstChild.nodeType,tbody:!D.getElementsByTagName("tbody").length,htmlSerialize:!!D.getElementsByTagName("link").length,
style:/top/.test(da.getAttribute("style")),hrefNormalized:"/a"===da.getAttribute("href"),opacity:/^0.5/.test(da.style.opacity),cssFloat:!!da.style.cssFloat,checkOn:"on"===N.value,optSelected:Da.selected,getSetAttribute:"t"!==D.className,enctype:!!y.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==y.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===y.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
N.checked=!0;
G.noCloneChecked=N.cloneNode(!0).checked;
Ca.disabled=!0;
G.optDisabled=!Da.disabled;
try{
delete D.test
}catch(Qd){
G.deleteExpando=!1
}!D.addEventListener&&D.attachEvent&&D.fireEvent&&(D.attachEvent("onclick",Jb=function(){
G.noCloneEvent=!1
}),D.cloneNode(!0).fireEvent("onclick"),D.detachEvent("onclick",Jb));
N=y.createElement("input");
N.value="t";
N.setAttribute("type","radio");
G.radioValue="t"===N.value;
N.setAttribute("checked",
"checked");
N.setAttribute("name","t");
D.appendChild(N);
ea=y.createDocumentFragment();
ea.appendChild(D.lastChild);
G.checkClone=ea.cloneNode(!0).cloneNode(!0).lastChild.checked;
G.appendChecked=N.checked;
ea.removeChild(N);
ea.appendChild(D);
if(D.attachEvent)for(Ya in{
submit:!0,change:!0,focusin:!0
})Ea="on"+Ya,(pa=Ea in D)||(D.setAttribute(Ea,"return;
"),pa="function"==typeof D[Ea]),G[Ya+"Bubbles"]=pa;
Xa=(g(function(){
var v,m,c,d,g=y.getElementsByTagName("body")[0];
g&&(v=y.createElement("div"),v.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",g.insertBefore(v,g.firstChild),m=y.createElement("div"),v.appendChild(m),m.innerHTML="<table><tr><td></td><td>t</td></tr></table>",c=m.getElementsByTagName("td"),c[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",pa=0===c[0].offsetHeight,c[0].style.display="",c[1].style.display="none",G.reliableHiddenOffsets=pa&&0===c[0].offsetHeight,m.innerHTML="",m.style.cssText="box-sizing:border-box;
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
G.boxSizing=4===m.offsetWidth,G.doesNotIncludeMarginInBodyOffset=1!==g.offsetTop,b.getComputedStyle&&(G.pixelPosition="1%"!==(b.getComputedStyle(m,null)||{

}).top,G.boxSizingReliable="4px"===(b.getComputedStyle(m,null)||{
width:"4px"
}).width,d=y.createElement("div"),d.style.cssText=m.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",d.style.marginRight=d.style.width="0",m.style.width="1px",m.appendChild(d),G.reliableMarginRight=!parseFloat((b.getComputedStyle(d,null)||{

}).marginRight)),
"undefined"!=typeof m.style.zoom&&(m.innerHTML="",m.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",G.inlineBlockNeedsLayout=3===m.offsetWidth,m.style.display="block",m.style.overflow="visible",m.innerHTML="<div></div>",m.firstChild.style.width="5px",G.shrinkWrapBlocks=3!==m.offsetWidth,v.style.zoom=1),g.removeChild(v))
}),ea.removeChild(D),Ba=da=Ca=Da=N=ea=D=null,G)
}Oc.support=Xa;
var tc=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,sc=/([A-Z])/g;

g.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(g.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(b){
return b=b.nodeType?g.cache[b[g.expando]]:b[g.expando],!!b&&!e(b)
},data:function(b,m,d,f){
if(g.acceptData(b)){
var e,j,u=g.expando,l="string"==typeof m,n=b.nodeType,q=n?g.cache:b,r=n?b[u]:b[u]&&u;
if(r&&q[r]&&(f||q[r].data)||!(l&&d===c)){
r||(n?b[u]=r=g.deletedIds.pop()||g.guid++:r=u);
q[r]||(q[r]={

},
n||(q[r].toJSON=g.noop));
if("object"==typeof m||"function"==typeof m)f?q[r]=g.extend(q[r],m):q[r].data=g.extend(q[r].data,m);
return e=q[r],f||(e.data||(e.data={

}),e=e.data),d!==c&&(e[g.camelCase(m)]=d),l?(j=e[m],null==j&&(j=e[g.camelCase(m)])):j=e,j
}
}
},removeData:function(b,m,c){
if(g.acceptData(b)){
var d,f,j,u=b.nodeType,l=u?g.cache:b,n=u?b[g.expando]:g.expando;
if(l[n]){
if(m&&(d=c?l[n]:l[n].data)){
g.isArray(m)||(m in d?m=[m]:(m=g.camelCase(m),m in d?m=[m]:m=m.split(" ")));
f=0;
for(j=m.length;
f<j;
f++)delete d[m[f]];

if(!(c?e:g.isEmptyObject)(d))return
}if(c||!(delete l[n].data,!e(l[n])))u?g.cleanData([b],!0):g.support.deleteExpando||l!=l.window?delete l[n]:l[n]=null
}
}
},_data:function(b,m,c){
return g.data(b,m,c,!0)
},acceptData:function(b){
var m=b.nodeName&&g.noData[b.nodeName.toLowerCase()];
return!m||!0!==m&&b.getAttribute("classid")===m
}
});
g.fn.extend({
data:function(b,m){
var f,e,j,C,u,l=this[0],n=0,q=null;
if(b===c){
if(this.length&&(q=g.data(l),1===l.nodeType&&!g._data(l,"parsedAttrs"))){
j=l.attributes;
for(u=j.length;
n<
u;
n++)C=j[n].name,C.indexOf("data-")||(C=g.camelCase(C.substring(5)),d(l,C,q[C]));
g._data(l,"parsedAttrs",!0)
}return q
}return"object"==typeof b?this.each(function(){
g.data(this,b)
}):(f=b.split(".",2),f[1]=f[1]?"."+f[1]:"",e=f[1]+"!",g.access(this,function(m){
if(m===c)return q=this.triggerHandler("getData"+e,[f[0]]),q===c&&l&&(q=g.data(l,b),q=d(l,b,q)),q===c&&f[1]?this.data(f[0]):q;
f[1]=m;
this.each(function(){
var c=g(this);
c.triggerHandler("setData"+e,f);
g.data(this,b,m);
c.triggerHandler("changeData"+
e,f)
})
},null,m,1<arguments.length,null,!1))
},removeData:function(b){
return this.each(function(){
g.removeData(this,b)
})
}
});
g.extend({
queue:function(b,m,c){
var d;
if(b)return m=(m||"fx")+"queue",d=g._data(b,m),c&&(!d||g.isArray(c)?d=g._data(b,m,g.makeArray(c)):d.push(c)),d||[]
},dequeue:function(b,m){
m=m||"fx";
var c=g.queue(b,m),d=c.length,f=c.shift(),e=g._queueHooks(b,m),u=function(){
g.dequeue(b,m)
};
"inprogress"===f&&(f=c.shift(),d--);
f&&("fx"===m&&c.unshift("inprogress"),delete e.stop,f.call(b,u,e));

!d&&e&&e.empty.fire()
},_queueHooks:function(b,m){
var c=m+"queueHooks";
return g._data(b,c)||g._data(b,c,{
empty:g.Callbacks("once memory").add(function(){
g.removeData(b,m+"queue",!0);
g.removeData(b,c,!0)
})
})
}
});
g.fn.extend({
queue:function(b,m){
var d=2;
return"string"!=typeof b&&(m=b,b="fx",d--),arguments.length<d?g.queue(this[0],b):m===c?this:this.each(function(){
var c=g.queue(this,b,m);
g._queueHooks(this,b);
"fx"===b&&"inprogress"!==c[0]&&g.dequeue(this,b)
})
},dequeue:function(b){
return this.each(function(){
g.dequeue(this,
b)
})
},delay:function(b,c){
return b=g.fx?g.fx.speeds[b]||b:b,c=c||"fx",this.queue(c,function(c,m){
var d=setTimeout(c,b);
m.stop=function(){
clearTimeout(d)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,m){
var d,f=1,e=g.Deferred(),j=this,u=this.length,l=function(){
--f||e.resolveWith(j,[j])
};
"string"!=typeof b&&(m=b,b=c);
for(b=b||"fx";
u--;
)(d=g._data(j[u],b+"queueHooks"))&&d.empty&&(f++,d.empty.add(l));
return l(),e.promise(m)
}
});
var Y,Kb,Lb,Mb=/[\t\r\n]/g,Pc=/\r/g,Qc=/^(?:button|input)$/i,
Rc=/^(?:button|input|object|select|textarea)$/i,Sc=/^a(?:rea|)$/i,Nb=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Ob=g.support.getSetAttribute;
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
}catch(m){

}
})
},addClass:function(b){
var c,d,f,e,j,u,l;
if(g.isFunction(b))return this.each(function(c){
g(this).addClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b){
c=b.split(ca);
d=0;
for(f=this.length;
d<f;
d++)if(e=this[d],1===e.nodeType)if(!e.className&&1===c.length)e.className=b;
else{
j=" "+e.className+" ";
u=0;
for(l=c.length;
u<l;
u++)0>j.indexOf(" "+c[u]+" ")&&(j+=c[u]+" ");
e.className=g.trim(j)
}
}return this
},removeClass:function(b){
var m,
d,f,e,j,u,l;
if(g.isFunction(b))return this.each(function(c){
g(this).removeClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b||b===c){
m=(b||"").split(ca);
u=0;
for(l=this.length;
u<l;
u++)if(f=this[u],1===f.nodeType&&f.className){
d=(" "+f.className+" ").replace(Mb," ");
e=0;
for(j=m.length;
e<j;
e++)for(;
0<=d.indexOf(" "+m[e]+" ");
)d=d.replace(" "+m[e]+" "," ");
f.className=b?g.trim(d):""
}
}return this
},toggleClass:function(b,c){
var d=typeof b,f="boolean"==typeof c;
return g.isFunction(b)?this.each(function(d){
g(this).toggleClass(b.call(this,
d,this.className,c),c)
}):this.each(function(){
if("string"===d)for(var e,j=0,u=g(this),l=c,n=b.split(ca);
e=n[j++];
)l=f?l:!u.hasClass(e),u[l?"addClass":"removeClass"](e);
else if("undefined"===d||"boolean"===d)this.className&&g._data(this,"__className__",this.className),this.className=this.className||!1===b?"":g._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var c=0,d=this.length;
c<d;
c++)if(1===this[c].nodeType&&0<=(" "+this[c].className+" ").replace(Mb," ").indexOf(b))return!0;

return!1
},val:function(b){
var m,d,f,e=this[0];
if(arguments.length)return f=g.isFunction(b),this.each(function(d){
var z,e=g(this);
if(1===this.nodeType&&(f?z=b.call(this,d,e.val()):z=b,null==z?z="":"number"==typeof z?z+="":g.isArray(z)&&(z=g.map(z,function(b){
return null==b?"":b+""
})),m=g.valHooks[this.type]||g.valHooks[this.nodeName.toLowerCase()],!m||!("set"in m)||m.set(this,z,"value")===c))this.value=z
});
if(e)return m=g.valHooks[e.type]||g.valHooks[e.nodeName.toLowerCase()],m&&"get"in m&&(d=m.get(e,
"value"))!==c?d:(d=e.value,"string"==typeof d?d.replace(Pc,""):null==d?"":d)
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
var c,d,f=b.selectedIndex,e=[],j=b.options,u="select-one"===b.type;
if(0>f)return null;
b=u?f:0;
for(d=u?f+1:j.length;
b<d;
b++)if(c=j[b],c.selected&&(g.support.optDisabled?!c.disabled:null===c.getAttribute("disabled"))&&(!c.parentNode.disabled||!g.nodeName(c.parentNode,"optgroup"))){
c=g(c).val();

if(u)return c;
e.push(c)
}return u&&!e.length&&j.length?g(j[f]).val():e
},set:function(b,c){
var d=g.makeArray(c);
return g(b).find("option").each(function(){
this.selected=0<=g.inArray(g(this).val(),d)
}),d.length||(b.selectedIndex=-1),d
}
}
},attrFn:{

},attr:function(b,m,d,f){
var e,j,u=b.nodeType;
if(b&&!(3===u||8===u||2===u)){
if(f&&g.isFunction(g.fn[m]))return g(b)[m](d);
if("undefined"==typeof b.getAttribute)return g.prop(b,m,d);
(f=1!==u||!g.isXMLDoc(b))&&(m=m.toLowerCase(),j=g.attrHooks[m]||(Nb.test(m)?Kb:
Y));
if(d!==c){
if(null===d){
g.removeAttr(b,m);
return
}return j&&"set"in j&&f&&(e=j.set(b,d,m))!==c?e:(b.setAttribute(m,d+""),d)
}return j&&"get"in j&&f&&null!==(e=j.get(b,m))?e:(e=b.getAttribute(m),null===e?c:e)
}
},removeAttr:function(b,c){
var d,f,e,j,u=0;
if(c&&1===b.nodeType)for(f=c.split(ca);
u<f.length;
u++)(e=f[u])&&(d=g.propFix[e]||e,j=Nb.test(e),j||g.attr(b,e,""),b.removeAttribute(Ob?e:d),j&&d in b&&(b[d]=!1))
},attrHooks:{
type:{
set:function(b,c){
if(Qc.test(b.nodeName)&&b.parentNode)g.error("type property can't be changed");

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
},prop:function(b,m,d){
var f,e,j,u=b.nodeType;
if(b&&!(3===u||8===u||2===u))return j=1!==u||!g.isXMLDoc(b),j&&(m=g.propFix[m]||m,e=g.propHooks[m]),d!==c?e&&"set"in e&&(f=e.set(b,d,m))!==c?f:b[m]=d:e&&"get"in e&&null!==(f=e.get(b,m))?f:b[m]
},propHooks:{
tabIndex:{
get:function(b){
var m=b.getAttributeNode("tabindex");
return m&&m.specified?parseInt(m.value,10):Rc.test(b.nodeName)||Sc.test(b.nodeName)&&b.href?0:c
}
}
}
});
Kb={
get:function(b,m){
var d,
f=g.prop(b,m);
return!0===f||"boolean"!=typeof f&&(d=b.getAttributeNode(m))&&!1!==d.nodeValue?m.toLowerCase():c
},set:function(b,c,d){
var f;
return!1===c?g.removeAttr(b,d):(f=g.propFix[d]||d,f in b&&(b[f]=!0),b.setAttribute(d,d.toLowerCase())),d
}
};
Ob||(Lb={
name:!0,id:!0,coords:!0
},Y=g.valHooks.button={
get:function(b,m){
var d;
return d=b.getAttributeNode(m),d&&(Lb[m]?""!==d.value:d.specified)?d.value:c
},set:function(b,c,d){
var f=b.getAttributeNode(d);
return f||(f=y.createAttribute(d),b.setAttributeNode(f)),
f.value=c+""
}
},g.each(["width","height"],function(b,c){
g.attrHooks[c]=g.extend(g.attrHooks[c],{
set:function(b,v){
if(""===v)return b.setAttribute(c,"auto"),v
}
})
}),g.attrHooks.contenteditable={
get:Y.get,set:function(b,c,d){
""===c&&(c="false");
Y.set(b,c,d)
}
});
g.support.hrefNormalized||g.each(["href","src","width","height"],function(b,m){
g.attrHooks[m]=g.extend(g.attrHooks[m],{
get:function(b){
b=b.getAttribute(m,2);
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
var Za=/^(?:textarea|input|select)$/i,Pb=/^([^\.]*|)(?:\.(.+)|)$/,Tc=/(?:^|\s)hover(\.\S+|)\b/,Uc=/^key/,Vc=/^(?:mouse|contextmenu)|click/,Qb=/^(?:focusinfocus|focusoutblur)$/,Rb=function(b){
return g.event.special.hover?b:b.replace(Tc,"mouseenter$1 mouseleave$1")
};
g.event={
add:function(b,m,d,f,e){
var j,u,l,n,q,r,p,t,s;
if(!(3===b.nodeType||8===b.nodeType||!m||!d||!(j=g._data(b)))){
d.handler&&(p=d,d=p.handler,e=p.selector);

d.guid||(d.guid=g.guid++);
(l=j.events)||(j.events=l={

});
(u=j.handle)||(j.handle=u=function(b){
return"undefined"!=typeof g&&(!b||g.event.triggered!==b.type)?g.event.dispatch.apply(u.elem,arguments):c
},u.elem=b);
m=g.trim(Rb(m)).split(" ");
for(j=0;
j<m.length;
j++){
n=Pb.exec(m[j])||[];
q=n[1];
r=(n[2]||"").split(".").sort();
s=g.event.special[q]||{

};
q=(e?s.delegateType:s.bindType)||q;
s=g.event.special[q]||{

};
n=g.extend({
type:q,origType:n[1],data:f,handler:d,guid:d.guid,selector:e,needsContext:e&&g.expr.match.needsContext.test(e),
namespace:r.join(".")
},p);
t=l[q];
if(!t&&(t=l[q]=[],t.delegateCount=0,!s.setup||!1===s.setup.call(b,f,r,u)))b.addEventListener?b.addEventListener(q,u,!1):b.attachEvent&&b.attachEvent("on"+q,u);
s.add&&(s.add.call(b,n),n.handler.guid||(n.handler.guid=d.guid));
e?t.splice(t.delegateCount++,0,n):t.push(n);
g.event.global[q]=!0
}b=null
}
},global:{

},remove:function(b,c,d,f,e){
var j,u,l,n,q,r,p,t,s,x,y=g.hasData(b)&&g._data(b);
if(y&&(p=y.events)){
c=g.trim(Rb(c||"")).split(" ");
for(j=0;
j<c.length;
j++)if(u=Pb.exec(c[j])||
[],l=n=u[1],u=u[2],l){
t=g.event.special[l]||{

};
l=(f?t.delegateType:t.bindType)||l;
s=p[l]||[];
q=s.length;
u=u?RegExp("(^|\\.)"+u.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(r=0;
r<s.length;
r++)x=s[r],(e||n===x.origType)&&(!d||d.guid===x.guid)&&(!u||u.test(x.namespace))&&(!f||f===x.selector||"**"===f&&x.selector)&&(s.splice(r--,1),x.selector&&s.delegateCount--,t.remove&&t.remove.call(b,x));
0===s.length&&q!==s.length&&((!t.teardown||!1===t.teardown.call(b,u,y.handle))&&g.removeEvent(b,
l,y.handle),delete p[l])
}else for(l in p)g.event.remove(b,l+c[j],d,f,!0);
g.isEmptyObject(p)&&(delete y.handle,g.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(v,m,d,f){
if(!d||3!==d.nodeType&&8!==d.nodeType){
var e,j,u,l,n,q,r,p=v.type||v;
l=[];
if(!Qb.test(p+g.event.triggered)&&(0<=p.indexOf("!")&&(p=p.slice(0,-1),e=!0),0<=p.indexOf(".")&&(l=p.split("."),p=l.shift(),l.sort()),d&&!g.event.customEvent[p]||g.event.global[p]))if(v="object"==typeof v?v[g.expando]?
v:new g.Event(p,v):new g.Event(p),v.type=p,v.isTrigger=!0,v.exclusive=e,v.namespace=l.join("."),v.namespace_re=v.namespace?RegExp("(^|\\.)"+l.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,l=0>p.indexOf(":")?"on"+p:"",d){
if(v.result=c,v.target||(v.target=d),m=null!=m?g.makeArray(m):[],m.unshift(v),n=g.event.special[p]||{

},!(n.trigger&&!1===n.trigger.apply(d,m))){
r=[[d,n.bindType||p]];
if(!f&&!n.noBubble&&!g.isWindow(d)){
j=n.delegateType||p;
e=Qb.test(j+p)?d:d.parentNode;
for(u=d;
e;
e=e.parentNode)r.push([e,j]),
u=e;
u===(d.ownerDocument||y)&&r.push([u.defaultView||u.parentWindow||b,j])
}for(j=0;
j<r.length&&!v.isPropagationStopped();
j++)e=r[j][0],v.type=r[j][1],(q=(g._data(e,"events")||{

})[v.type]&&g._data(e,"handle"))&&q.apply(e,m),(q=l&&e[l])&&g.acceptData(e)&&q.apply&&!1===q.apply(e,m)&&v.preventDefault();
return v.type=p,!f&&!v.isDefaultPrevented()&&(!n._default||!1===n._default.apply(d.ownerDocument,m))&&("click"!==p||!g.nodeName(d,"a"))&&g.acceptData(d)&&l&&d[p]&&("focus"!==p&&"blur"!==p||0!==v.target.offsetWidth)&&
!g.isWindow(d)&&(u=d[l],u&&(d[l]=null),g.event.triggered=p,d[p](),g.event.triggered=c,u&&(d[l]=u)),v.result
}
}else for(j in d=g.cache,d)d[j].events&&d[j].events[p]&&g.event.trigger(v,m,d[j].handle.elem,!0)
}
},dispatch:function(d){
d=g.event.fix(d||b.event);
var m,f,e,j,l,u,n=(g._data(this,"events")||{

})[d.type]||[],q=n.delegateCount,r=X.call(arguments),p=!d.exclusive&&!d.namespace,t=g.event.special[d.type]||{

},s=[];
r[0]=d;
d.delegateTarget=this;
if(!(t.preDispatch&&!1===t.preDispatch.call(this,d))){
if(q&&
(!d.button||"click"!==d.type))for(f=d.target;
f!=this;
f=f.parentNode||this)if(!0!==f.disabled||"click"!==d.type){
j={

};
l=[];
for(m=0;
m<q;
m++)e=n[m],u=e.selector,j[u]===c&&(j[u]=e.needsContext?0<=g(u,this).index(f):g.find(u,this,null,[f]).length),j[u]&&l.push(e);
l.length&&s.push({
elem:f,matches:l
})
}n.length>q&&s.push({
elem:this,matches:n.slice(q)
});
for(m=0;
m<s.length&&!d.isPropagationStopped();
m++){
j=s[m];
d.currentTarget=j.elem;
for(f=0;
f<j.matches.length&&!d.isImmediatePropagationStopped();
f++)if(e=j.matches[f],
p||!d.namespace&&!e.namespace||d.namespace_re&&d.namespace_re.test(e.namespace))d.data=e.data,d.handleObj=e,e=((g.event.special[e.origType]||{

}).handle||e.handler).apply(j.elem,r),e!==c&&(d.result=e,!1===e&&(d.preventDefault(),d.stopPropagation()))
}return t.postDispatch&&t.postDispatch.call(this,d),d.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,c){
return null==b.which&&(b.which=null!=c.charCode?c.charCode:c.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,d){
var f,g,e,j=d.button,u=d.fromElement;
return null==b.pageX&&null!=d.clientX&&(f=b.target.ownerDocument||y,g=f.documentElement,e=f.body,b.pageX=d.clientX+(g&&g.scrollLeft||e&&e.scrollLeft||0)-(g&&g.clientLeft||
e&&e.clientLeft||0),b.pageY=d.clientY+(g&&g.scrollTop||e&&e.scrollTop||0)-(g&&g.clientTop||e&&e.clientTop||0)),!b.relatedTarget&&u&&(b.relatedTarget=u===b.target?d.toElement:u),!b.which&&j!==c&&(b.which=j&1?1:j&2?3:j&4?2:0),b
}
},fix:function(b){
if(b[g.expando])return b;
var c,d,f=b,e=g.event.fixHooks[b.type]||{

},j=e.props?this.props.concat(e.props):this.props;
b=g.Event(f);
for(c=j.length;
c;
)d=j[--c],b[d]=f[d];
return b.target||(b.target=f.srcElement||y),3===b.target.nodeType&&(b.target=b.target.parentNode),
b.metaKey=!!b.metaKey,e.filter?e.filter(b,f):b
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
},simulate:function(b,c,d,f){
b=g.extend(new g.Event,d,{
type:b,isSimulated:!0,originalEvent:{

}
});
f?g.event.trigger(b,null,c):g.event.dispatch.call(c,b);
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
var d,v=b.relatedTarget,f=b.handleObj;
if(!v||v!==this&&!g.contains(this,v))b.type=f.origType,d=f.handler.apply(this,arguments),b.type=c;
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
var d=0,f=function(b){
g.event.simulate(c,b.target,g.event.fix(b),!0)
};
g.event.special[c]=
{
setup:function(){
0===d++&&y.addEventListener(b,f,!0)
},teardown:function(){
0===--d&&y.removeEventListener(b,f,!0)
}
}
});
g.fn.extend({
on:function(b,d,e,j,l){
var n,u;
if("object"==typeof b){
"string"!=typeof d&&(e=e||d,d=c);
for(u in b)this.on(u,d,e,b[u],l);
return this
}null==e&&null==j?(j=d,e=d=c):null==j&&("string"==typeof d?(j=e,e=c):(j=e,e=d,d=c));
if(!1===j)j=f;
else if(!j)return this;
return 1===l&&(n=j,j=function(b){
return g().off(b),n.apply(this,arguments)
},j.guid=n.guid||(n.guid=g.guid++)),this.each(function(){
g.event.add(this,
b,j,e,d)
})
},one:function(b,c,d,f){
return this.on(b,c,d,f,1)
},off:function(b,d,e){
var j,l;
if(b&&b.preventDefault&&b.handleObj)return j=b.handleObj,g(b.delegateTarget).off(j.namespace?j.origType+"."+j.namespace:j.origType,j.selector,j.handler),this;
if("object"==typeof b){
for(l in b)this.off(l,d,b[l]);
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
},delegate:function(b,c,d,f){
return this.on(c,b,d,f)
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
b.guid||g.guid++,f=0,e=function(d){
var e=(g._data(this,"lastToggle"+b.guid)||0)%f;
return g._data(this,"lastToggle"+b.guid,e+1),d.preventDefault(),c[e].apply(this,arguments)||!1
};
for(e.guid=d;
f<c.length;
)c[f++].guid=d;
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
Uc.test(c)&&(g.event.fixHooks[c]=g.event.keyHooks);
Vc.test(c)&&(g.event.fixHooks[c]=g.event.mouseHooks)
});
var Wc=b,B=function(b,c,d,f){
d=d||[];
c=c||U;
var g,e,j,l,n=c.nodeType;
if(!b||"string"!=typeof b)return d;
if(1!==n&&9!==n)return[];
j=Fa(c);
if(!j&&!f&&(g=Xc.exec(b)))if(l=g[1])if(9===n){
e=c.getElementById(l);
if(!e||!e.parentNode)return d;
if(e.id===l)return d.push(e),d
}else{
if(c.ownerDocument&&
(e=c.ownerDocument.getElementById(l))&&Sb(c,e)&&e.id===l)return d.push(e),d
}else{
if(g[2])return ka.apply(d,la.call(c.getElementsByTagName(b),0)),d;
if((l=g[3])&&Tb&&c.getElementsByClassName)return ka.apply(d,la.call(c.getElementsByClassName(l),0)),d
}return $a(b.replace(Ga,"$1"),c,d,f,j)
},qa=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===b
}
},Ub=function(b){
return function(c){
var d=c.nodeName.toLowerCase();
return("input"===d||"button"===d)&&c.type===b
}
},fa=function(b){
return V(function(c){
return c=
+c,V(function(d,f){
for(var g,e=b([],d.length,c),j=e.length;
j--;
)d[g=e[j]]&&(d[g]=!(f[g]=d[g]))
})
})
},Ha=function(b,c,d){
if(b===c)return d;
for(b=b.nextSibling;
b;
){
if(b===c)return-1;
b=b.nextSibling
}return 1
},Ja=function(b,c){
var d,f,g,e,j,l,n;
if(j=Vb[J][b])return c?0:j.slice(0);
j=b;
l=[];
for(n=H.preFilter;
j;
){
if(!d||(f=Yc.exec(j)))f&&(j=j.slice(f[0].length)),l.push(g=[]);
d=!1;
if(f=Zc.exec(j))g.push(d=new Wb(f.shift())),j=j.slice(d.length),d.type=f[0].replace(Ga," ");
for(e in H.filter)(f=Ia[e].exec(j))&&
(!n[e]||(f=n[e](f,U,!0)))&&(g.push(d=new Wb(f.shift())),j=j.slice(d.length),d.type=e,d.matches=f);
if(!d)break
}return c?j.length:j?B.error(b):Vb(b,l).slice(0)
},bb=function(b,c,d){
var f=c.dir,g=d&&"parentNode"===c.dir,e=$c++;
return c.first?function(c,d,m){
for(;
c=c[f];
)if(g||1===c.nodeType)return b(c,d,m)
}:function(c,d,m){
if(m)for(;
c=c[f];
){
if((g||1===c.nodeType)&&b(c,d,m))return c
}else for(var j,z=ra+" "+e+" ",l=z+ab;
c=c[f];
)if(g||1===c.nodeType){
if((j=c[J])===l)return c.sizset;
if("string"==typeof j&&
0===j.indexOf(z)){
if(c.sizset)return c
}else{
c[J]=l;
if(b(c,d,m))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},cb=function(b){
return 1<b.length?function(c,d,f){
for(var g=b.length;
g--;
)if(!b[g](c,d,f))return!1;
return!0
}:b[0]
},Ka=function(b,c,d,f,g){
for(var e,j=[],l=0,n=b.length,q=null!=c;
l<n;
l++)if(e=b[l])if(!d||d(e,f,g))j.push(e),q&&c.push(l);
return j
},db=function(b,c,d,f,g,e){
return f&&!f[J]&&(f=db(f)),g&&!g[J]&&(g=db(g,e)),V(function(e,j,l,n){
if(!e||!g){
var q,C,r=[],p=[],t=j.length;
if(!(C=e)){
C=c||"*";
var s=
l.nodeType?[l]:l,x=[];
q=0;
for(var y=s.length;
q<y;
q++)B(C,s[q],x,e);
C=x
}s=b&&(e||!c)?Ka(C,r,b,l,n):C;
x=d?g||(e?b:t||f)?[]:j:s;
d&&d(s,x,l,n);
if(f){
C=Ka(x,p);
f(C,[],l,n);
for(l=C.length;
l--;
)if(q=C[l])x[p[l]]=!(s[p[l]]=q)
}if(e)for(l=b&&x.length;
l--;
){
if(q=x[l])e[r[l]]=!(j[r[l]]=q)
}else x=Ka(x===j?x.splice(t,x.length):x),g?g(null,j,x,n):ka.apply(j,x)
}
})
},eb=function(b){
var c,d,f,g=b.length,e=H.relative[b[0].type];
d=e||H.relative[" "];
for(var j=e?1:0,l=bb(function(b){
return b===c
},d,!0),n=bb(function(b){
return-1<
Xb.call(c,b)
},d,!0),q=[function(b,d,v){
return!e&&(v||d!==La)||((c=d).nodeType?l(b,d,v):n(b,d,v))
}];
j<g;
j++)if(d=H.relative[b[j].type])q=[bb(cb(q),d)];
else{
d=H.filter[b[j].type].apply(null,b[j].matches);
if(d[J]){
for(f=++j;
f<g&&!H.relative[b[f].type];
f++);
return db(1<j&&cb(q),1<j&&b.slice(0,j-1).join("").replace(Ga,"$1"),d,j<f&&eb(b.slice(j,f)),f<g&&eb(b=b.slice(f)),f<g&&b.join(""))
}q.push(d)
}return cb(q)
},$a=function(b,c,d,f,g){
var e,j,l,n,q=Ja(b);
if(!f&&1===q.length){
j=q[0]=q[0].slice(0);
if(2<j.length&&
"ID"===(l=j[0]).type&&9===c.nodeType&&!g&&H.relative[j[1].type]){
c=H.find.ID(l.matches[0].replace(ga,""),c,g)[0];
if(!c)return d;
b=b.slice(j.shift().length)
}for(e=Ia.POS.test(b)?-1:j.length-1;
0<=e;
e--){
l=j[e];
if(H.relative[n=l.type])break;
if(n=H.find[n])if(f=n(l.matches[0].replace(ga,""),fb.test(j[0].type)&&c.parentNode||c,g)){
j.splice(e,1);
b=f.length&&j.join("");
if(!b)return ka.apply(d,la.call(f,0)),d;
break
}
}
}return gb(b,q)(f,c,g,d,fb.test(b)),d
},Yb=function(){

},ab,hb,H,Ma,Fa,Sb,gb,ib,sa,La,Zb=!0,
J=("sizcache"+Math.random()).replace(".",""),Wb=String,U=Wc.document,T=U.documentElement,ra=0,$c=0,ad=[].pop,ka=[].push,la=[].slice,Xb=[].indexOf||function(b){
for(var c=0,d=this.length;
c<d;
c++)if(this[c]===b)return c;
return-1
},V=function(b,c){
return b[J]=null==c||c,b
},jb=function(){
var b={

},c=[];
return V(function(d,f){
return c.push(d)>H.cacheLength&&delete b[c.shift()],b[d]=f
},b)
},$b=jb(),Vb=jb(),ac=jb(),bc="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",kb=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+bc+")|[^:]|\\\\.)*|.*))\\)|)",Ga=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Yc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,Zc=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,bd=RegExp(kb),Xc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,fb=/[\x20\t\r\n\f]*[+~]/,cd=/h\d/i,dd=/input|select|textarea|button/i,ga=/\\(?!\\)/g,
Ia={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+bc),PSEUDO:RegExp("^"+kb),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
"i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)","i")
},Z=function(b){
var c=U.createElement("div");
try{
return b(c)
}catch(d){
return!1
}finally{

}
},ed=Z(function(b){
return b.appendChild(U.createComment("")),!b.getElementsByTagName("*").length
}),fd=Z(function(b){
return b.innerHTML="<a href='#'></a>",b.firstChild&&"undefined"!==typeof b.firstChild.getAttribute&&"#"===b.firstChild.getAttribute("href")
}),
gd=Z(function(b){
b.innerHTML="<select></select>";
b=typeof b.lastChild.getAttribute("multiple");
return"boolean"!==b&&"string"!==b
}),Tb=Z(function(b){
return b.innerHTML="<div class='hidden e'></div><div class='hidden'></div>",!b.getElementsByClassName||!b.getElementsByClassName("e").length?!1:(b.lastChild.className="e",2===b.getElementsByClassName("e").length)
}),hd=Z(function(b){
b.id=J+0;
b.innerHTML="<a name='"+J+"'></a><div name='"+J+"'></div>";
T.insertBefore(b,T.firstChild);
var c=U.getElementsByName&&
U.getElementsByName(J).length===2+U.getElementsByName(J+0).length;
return hb=!U.getElementById(J),T.removeChild(b),c
});
try{
la.call(T.childNodes,0)[0].nodeType
}catch(Rd){
la=function(b){
for(var c,d=[];
c=this[b];
b++)d.push(c);
return d
}
}B.matches=function(b,c){
return B(b,null,null,c)
};
B.matchesSelector=function(b,c){
return 0<B(c,null,null,[b]).length
};
Ma=B.getText=function(b){
var c,d="",f=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)d+=Ma(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[f];
f++)d+=Ma(c);
return d
};
Fa=B.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Sb=B.contains=T.contains?function(b,c){
var d=9===b.nodeType?b.documentElement:b,f=c&&c.parentNode;
return b===f||!(!f||!(1===f.nodeType&&d.contains&&d.contains(f)))
}:T.compareDocumentPosition?function(b,c){
return c&&!!(b.compareDocumentPosition(c)&16)
}:function(b,c){
for(;
c=c.parentNode;
)if(c===b)return!0;

return!1
};
B.attr=function(b,c){
var d,f=Fa(b);
return f||(c=c.toLowerCase()),(d=H.attrHandle[c])?d(b):f||gd?b.getAttribute(c):(d=b.getAttributeNode(c),d?"boolean"==typeof b[c]?b[c]?c:null:d.specified?d.value:null:null)
};
H=B.selectors={
cacheLength:50,createPseudo:V,match:Ia,attrHandle:fd?{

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
},TAG:ed?function(b,c){
if("undefined"!==typeof c.getElementsByTagName)return c.getElementsByTagName(b)
}:function(b,c){
var d=c.getElementsByTagName(b);
if("*"===b){
for(var f,g=[],e=0;
f=d[e];
e++)1===f.nodeType&&g.push(f);
return g
}return d
},NAME:hd&&function(b,c){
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
return b[1]=b[1].replace(ga,""),b[3]=(b[4]||b[5]||"").replace(ga,""),"~="===b[2]&&(b[3]=" "+b[3]+" "),b.slice(0,4)
},CHILD:function(b){
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||B.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&B.error(b[0]),b
},PSEUDO:function(b){
var c,d;
if(Ia.CHILD.test(b[0]))return null;
if(b[3])b[2]=b[3];
else if(c=b[4])bd.test(c)&&(d=Ja(c,!0))&&(d=c.indexOf(")",c.length-d)-c.length)&&(c=c.slice(0,d),b[0]=b[0].slice(0,d)),b[2]=c;
return b.slice(0,3)
}
},filter:{
ID:hb?function(b){
return b=b.replace(ga,""),function(c){
return c.getAttribute("id")===b
}
}:function(b){
return b=b.replace(ga,""),function(c){
return(c="undefined"!==typeof c.getAttributeNode&&
c.getAttributeNode("id"))&&c.value===b
}
},TAG:function(b){
return"*"===b?function(){
return!0
}:(b=b.replace(ga,"").toLowerCase(),function(c){
return c.nodeName&&c.nodeName.toLowerCase()===b
})
},CLASS:function(b){
var c=$b[J][b];
return c||(c=$b(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
return c.test(b.className||"undefined"!==typeof b.getAttribute&&b.getAttribute("class")||"")
}
},ATTR:function(b,c,d){
return function(f){
f=B.attr(f,b);
return null==f?"!="===c:c?(f+="","="===
c?f===d:"!="===c?f!==d:"^="===c?d&&0===f.indexOf(d):"*="===c?d&&-1<f.indexOf(d):"$="===c?d&&f.substr(f.length-d.length)===d:"~="===c?-1<(" "+f+" ").indexOf(d):"|="===c?f===d||f.substr(0,d.length+1)===d+"-":!1):!0
}
},CHILD:function(b,c,d,f){
return"nth"===b?function(b){
var c,m;
c=b.parentNode;
if(1===d&&0===f)return!0;
if(c){
m=0;
for(c=c.firstChild;
c&&!(1===c.nodeType&&(m++,b===c));
c=c.nextSibling);

}return m-=f,m===d||0===m%d&&0<=m/d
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
var d,f=H.pseudos[b]||H.setFilters[b.toLowerCase()]||B.error("unsupported pseudo: "+b);
return f[J]?f(c):1<f.length?(d=[b,b,"",c],H.setFilters.hasOwnProperty(b.toLowerCase())?V(function(b,d){
for(var g,e=f(b,c),v=e.length;
v--;
)g=Xb.call(b,e[v]),b[g]=!(d[g]=e[v])
}):function(b){
return f(b,0,d)
}):f
}
},pseudos:{
not:V(function(b){
var c=[],d=[],f=gb(b.replace(Ga,"$1"));

return f[J]?V(function(b,c,d,m){
m=f(b,null,m,[]);
for(var g=b.length;
g--;
)if(d=m[g])b[g]=!(c[g]=d)
}):function(b,g,e){
return c[0]=b,f(c,null,e,d),!d.pop()
}
}),has:V(function(b){
return function(c){
return 0<B(b,c).length
}
}),contains:V(function(b){
return function(c){
return-1<(c.textContent||c.innerText||Ma(c)).indexOf(b)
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
return!H.pseudos.empty(b)
},empty:function(b){
var c;
for(b=b.firstChild;
b;
){
if("@"<b.nodeName||3===(c=b.nodeType)||4===c)return!1;
b=b.nextSibling
}return!0
},header:function(b){
return cd.test(b.nodeName)
},text:function(b){
var c,d;
return"input"===b.nodeName.toLowerCase()&&"text"===(c=b.type)&&(null==(d=b.getAttribute("type"))||d.toLowerCase()===c)
},radio:qa("radio"),checkbox:qa("checkbox"),
file:qa("file"),password:qa("password"),image:qa("image"),submit:Ub("submit"),reset:Ub("reset"),button:function(b){
var c=b.nodeName.toLowerCase();
return"input"===c&&"button"===b.type||"button"===c
},input:function(b){
return dd.test(b.nodeName)
},focus:function(b){
var c=b.ownerDocument;
return b===c.activeElement&&(!c.hasFocus||c.hasFocus())&&(!!b.type||!!b.href)
},active:function(b){
return b===b.ownerDocument.activeElement
},first:fa(function(){
return[0]
}),last:fa(function(b,c){
return[c-1]
}),eq:fa(function(b,
c,d){
return[0>d?d+c:d]
}),even:fa(function(b,c){
for(var d=0;
d<c;
d+=2)b.push(d);
return b
}),odd:fa(function(b,c){
for(var d=1;
d<c;
d+=2)b.push(d);
return b
}),lt:fa(function(b,c,d){
for(c=0>d?d+c:d;
0<=--c;
)b.push(c);
return b
}),gt:fa(function(b,c,d){
for(d=0>d?d+c:d;
++d<c;
)b.push(d);
return b
})
}
};
ib=T.compareDocumentPosition?function(b,c){
return b===c?(sa=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return sa=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var d,f,g=[],e=[];
d=b.parentNode;
f=c.parentNode;
var j=d;
if(d===f)return Ha(b,c);
if(!d)return-1;
if(!f)return 1;
for(;
j;
)g.unshift(j),j=j.parentNode;
for(j=f;
j;
)e.unshift(j),j=j.parentNode;
d=g.length;
f=e.length;
for(j=0;
j<d&&j<f;
j++)if(g[j]!==e[j])return Ha(g[j],e[j]);
return j===d?Ha(b,e[j],-1):Ha(g[j],c,1)
};
[0,0].sort(ib);
Zb=!sa;
B.uniqueSort=function(b){
var c,d=1;
sa=Zb;
b.sort(ib);
if(sa)for(;
c=b[d];
d++)c===b[d-1]&&b.splice(d--,1);

return b
};
B.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
gb=B.compile=function(b,c){
var d,f=[],g=[],e=ac[J][b];
if(!e){
c||(c=Ja(b));
for(d=c.length;
d--;
)e=eb(c[d]),e[J]?f.push(e):g.push(e);
var j=0<f.length,l=0<g.length,n=function(b,c,d,m,e){
var v,z,q=[],r=0,p="0",C=b&&[],t=null!=e,s=La,x=b||l&&H.find.TAG("*",e&&c.parentNode||c),y=ra+=null==s?1:Math.E;
for(t&&(La=c!==U&&c,ab=n.el);
null!=(e=x[p]);
p++){
if(l&&e){
for(v=0;
z=g[v];
v++)if(z(e,c,d)){
m.push(e);
break
}t&&(ra=y,ab=
++n.el)
}j&&((e=!z&&e)&&r--,b&&C.push(e))
}r+=p;
if(j&&p!==r){
for(v=0;
z=f[v];
v++)z(C,q,c,d);
if(b){
if(0<r)for(;
p--;
)!C[p]&&!q[p]&&(q[p]=ad.call(m));
q=Ka(q)
}ka.apply(m,q);
t&&!b&&0<q.length&&1<r+f.length&&B.uniqueSort(m)
}return t&&(ra=y,La=s),C
};
d=(n.el=0,j?V(n):n);
e=ac(b,d)
}return e
};
if(U.querySelectorAll){
var cc,id=$a,jd=/'|\\/g,kd=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,W=[":focus"],Na=[":active",":focus"],Oa=T.matchesSelector||T.mozMatchesSelector||T.webkitMatchesSelector||T.oMatchesSelector||
T.msMatchesSelector;
Z(function(b){
b.innerHTML="<select><option selected=''></option></select>";
b.querySelectorAll("[selected]").length||W.push("\\[[\\x20\\t\\r\\n\\f]*(?:checked|disabled|ismap|multiple|readonly|selected|value)");
b.querySelectorAll(":checked").length||W.push(":checked")
});
Z(function(b){
b.innerHTML="<p test=''></p>";
b.querySelectorAll("[test^='']").length&&W.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:\"\"|'')");
b.innerHTML="<input type='hidden'/>";
b.querySelectorAll(":enabled").length||W.push(":enabled",
":disabled")
});
W=RegExp(W.join("|"));
$a=function(b,c,d,f,g){
if(!f&&!g&&(!W||!W.test(b))){
var e,j,l=!0,n=J;
j=c;
e=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
e=Ja(b);
(l=c.getAttribute("id"))?n=l.replace(jd,"\\$&"):c.setAttribute("id",n);
n="[id='"+n+"'] ";
for(j=e.length;
j--;
)e[j]=n+e[j].join("");
j=fb.test(b)&&c.parentNode||c;
e=e.join(",")
}if(e)try{
return ka.apply(d,la.call(j.querySelectorAll(e),0)),d
}catch(q){

}finally{
l||c.removeAttribute("id")
}
}return id(b,c,d,f,g)
};
Oa&&
(Z(function(b){
cc=Oa.call(b,"div");
try{
Oa.call(b,"[test!='']:sizzle"),Na.push("!=",kb)
}catch(c){

}
}),Na=RegExp(Na.join("|")),B.matchesSelector=function(b,c){
c=c.replace(kd,"='$1']");
if(!Fa(b)&&!Na.test(c)&&(!W||!W.test(c)))try{
var d=Oa.call(b,c);
if(d||cc||b.document&&11!==b.document.nodeType)return d
}catch(f){

}return 0<B(c,null,null,[b]).length
})
}H.pseudos.nth=H.pseudos.eq;
H.filters=Yb.prototype=H.pseudos;
H.setFilters=new Yb;
B.attr=g.attr;
g.find=B;
g.expr=B.selectors;
g.expr[":"]=g.expr.pseudos;
g.unique=
B.uniqueSort;
g.text=B.getText;
g.isXMLDoc=B.isXML;
g.contains=B.contains;
var ld=/Until$/,md=/^(?:parents|prev(?:Until|All))/,vc=/^.[^:#\[\.,]*$/,dc=g.expr.match.needsContext,nd={
children:!0,contents:!0,next:!0,prev:!0
};
g.fn.extend({
find:function(b){
var c,d,f,e,j,l,n=this;
if("string"!=typeof b)return g(b).filter(function(){
c=0;
for(d=n.length;
c<d;
c++)if(g.contains(n[c],this))return!0
});
l=this.pushStack("","find",b);
c=0;
for(d=this.length;
c<d;
c++)if(f=l.length,g.find(b,this[c],l),0<c)for(e=f;
e<l.length;
e++)for(j=
0;
j<f;
j++)if(l[j]===l[e]){
l.splice(e--,1);
break
}return l
},has:function(b){
var c,d=g(b,this),f=d.length;
return this.filter(function(){
for(c=0;
c<f;
c++)if(g.contains(this,d[c]))return!0
})
},not:function(b){
return this.pushStack(n(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(n(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?dc.test(b)?0<=g(b,this.context).index(this[0]):0<g.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,f=0,e=this.length,
j=[],l=dc.test(b)||"string"!=typeof b?g(b,c||this.context):0;
f<e;
f++)for(d=this[f];
d&&d.ownerDocument&&d!==c&&11!==d.nodeType;
){
if(l?-1<l.index(d):g.find.matchesSelector(d,b)){
j.push(d);
break
}d=d.parentNode
}return j=1<j.length?g.unique(j):j,this.pushStack(j,"closest",b)
},index:function(b){
return b?"string"==typeof b?g.inArray(this[0],g(b)):g.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var d="string"==typeof b?g(b,c):g.makeArray(b&&b.nodeType?
[b]:b),f=g.merge(this.get(),d);
return this.pushStack(l(d[0])||l(f[0])?f:g.unique(f))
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
g.fn[b]=function(d,f){
var e=g.map(this,c,d);
return ld.test(b)||
(f=d),f&&"string"==typeof f&&(e=g.filter(f,e)),e=1<this.length&&!nd[b]?g.unique(e):e,1<this.length&&md.test(b)&&(e=e.reverse()),this.pushStack(e,b,X.call(arguments).join(","))
}
});
g.extend({
filter:function(b,c,d){
return d&&(b=":not("+b+")"),1===c.length?g.find.matchesSelector(c[0],b)?[c[0]]:[]:g.find.matches(b,c)
},dir:function(b,d,f){
var e=[];
for(b=b[d];
b&&9!==b.nodeType&&(f===c||1!==b.nodeType||!g(b).is(f));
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
var rb="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",od=/ jQuery\d+="(?:null|\d+)"/g,lb=/^\s+/,ec=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,fc=/<([\w:]+)/,pd=/<tbody/i,qd=/<|&#?\w+;
/,rd=/<(?:script|style|link)/i,sd=/<(?:script|object|embed|option|style)/i,mb=RegExp("<(?:"+rb+")[\\s/>]","i"),sb=/^(?:checkbox|radio)$/,
gc=/checked\s*(?:[^=]|=\s*.checked.)/i,td=/\/(java|ecma)script/i,ud=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,S={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},hc=r(y),nb=hc.appendChild(y.createElement("div"));
S.optgroup=
S.option;
S.tbody=S.tfoot=S.colgroup=S.caption=S.thead;
S.th=S.td;
g.support.htmlSerialize||(S._default=[1,"X<div>","</div>"]);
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
if(!l(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this)
});
if(arguments.length){
var b=g.clean(arguments);
return this.pushStack(g.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!l(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this.nextSibling)
});
if(arguments.length){
var b=g.clean(arguments);
return this.pushStack(g.merge(this,b),"after",this.selector)
}
},remove:function(b,c){
for(var d,f=0;
null!=(d=this[f]);
f++)if(!b||g.filter(b,[d]).length)!c&&1===d.nodeType&&(g.cleanData(d.getElementsByTagName("*")),g.cleanData([d])),d.parentNode&&d.parentNode.removeChild(d);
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

},f=0,e=this.length;
if(b===c)return 1===d.nodeType?d.innerHTML.replace(od,""):c;
if("string"==typeof b&&!rd.test(b)&&(g.support.htmlSerialize||!mb.test(b))&&(g.support.leadingWhitespace||!lb.test(b))&&
!S[(fc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(ec,"<$1></$2>");
try{
for(;
f<e;
f++)d=this[f]||{

},1===d.nodeType&&(g.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(j){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return l(this[0])?this.length?this.pushStack(g(g.isFunction(b)?b():b),"replaceWith",b):this:g.isFunction(b)?this.each(function(c){
var d=g(this),f=d.html();
d.replaceWith(b.call(this,c,f))
}):("string"!=typeof b&&(b=g(b).detach()),this.each(function(){
var c=
this.nextSibling,d=this.parentNode;
g(this).remove();
c?g(c).before(b):g(d).append(b)
}))
},detach:function(b){
return this.remove(b,!0)
},domManip:function(b,d,f){
b=[].concat.apply([],b);
var e,j,l,n=0,q=b[0],r=[],p=this.length;
if(!g.support.checkClone&&1<p&&"string"==typeof q&&gc.test(q))return this.each(function(){
g(this).domManip(b,d,f)
});
if(g.isFunction(q))return this.each(function(e){
var j=g(this);
b[0]=q.call(this,e,d?j.html():c);
j.domManip(b,d,f)
});
if(this[0]){
e=g.buildFragment(b,this,r);
l=e.fragment;

j=l.firstChild;
1===l.childNodes.length&&(l=j);
if(j){
d=d&&g.nodeName(j,"tr");
for(e=e.cacheable||p-1;
n<p;
n++)f.call(d&&g.nodeName(this[n],"table")?this[n].getElementsByTagName("tbody")[0]||this[n].appendChild(this[n].ownerDocument.createElement("tbody")):this[n],n===e?l:g.clone(l,!0,!0))
}l=j=null;
r.length&&g.each(r,function(b,c){
c.src?g.ajax?g.ajax({
url:c.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):g.error("no ajax"):g.globalEval((c.text||c.textContent||c.innerHTML||"").replace(ud,
""));
c.parentNode&&c.parentNode.removeChild(c)
})
}return this
}
});
g.buildFragment=function(b,d,f){
var e,j,l,n=b[0];
return d=d||y,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof n&&512>n.length&&d===y&&"<"===n.charAt(0)&&!sd.test(n)&&(g.support.checkClone||!gc.test(n))&&(g.support.html5Clone||!mb.test(n))&&(j=!0,e=g.fragments[n],l=e!==c),e||(e=d.createDocumentFragment(),g.clean(b,d,e,f),j&&(g.fragments[n]=l&&e)),{
fragment:e,cacheable:j
}
};
g.fragments={

};
g.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
g.fn[b]=function(d){
var f,e=0,j=[];
d=g(d);
var l=d.length;
f=1===this.length&&this[0].parentNode;
if((null==f||f&&11===f.nodeType&&1===f.childNodes.length)&&1===l)return d[c](this[0]),this;
for(;
e<l;
e++)f=(0<e?this.clone(!0):this).get(),g(d[e])[c](f),j=j.concat(f);
return this.pushStack(j,b,d.selector)
}
});
g.extend({
clone:function(b,c,d){
var f,e,j,l;
g.support.html5Clone||g.isXMLDoc(b)||!mb.test("<"+b.nodeName+
">")?l=b.cloneNode(!0):(nb.innerHTML=b.outerHTML,nb.removeChild(l=nb.firstChild));
if((!g.support.noCloneEvent||!g.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!g.isXMLDoc(b)){
q(b,l);
f=s(b);
e=s(l);
for(j=0;
f[j];
++j)e[j]&&q(f[j],e[j])
}if(c&&(t(b,l),d)){
f=s(b);
e=s(l);
for(j=0;
f[j];
++j)t(f[j],e[j])
}return l
},clean:function(b,c,d,f){
var e,j,l,n,q,p,t,s=c===y&&hc,A=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=y;
for(e=0;
null!=(l=b[e]);
e++)if("number"==typeof l&&(l+=""),l){
if("string"==
typeof l)if(qd.test(l)){
s=s||r(c);
p=c.createElement("div");
s.appendChild(p);
l=l.replace(ec,"<$1></$2>");
j=(fc.exec(l)||["",""])[1].toLowerCase();
n=S[j]||S._default;
q=n[0];
for(p.innerHTML=n[1]+l+n[2];
q--;
)p=p.lastChild;
if(!g.support.tbody){
q=pd.test(l);
n="table"===j&&!q?p.firstChild&&p.firstChild.childNodes:"<table>"===n[1]&&!q?p.childNodes:[];
for(j=n.length-1;
0<=j;
--j)g.nodeName(n[j],"tbody")&&!n[j].childNodes.length&&n[j].parentNode.removeChild(n[j])
}!g.support.leadingWhitespace&&lb.test(l)&&p.insertBefore(c.createTextNode(lb.exec(l)[0]),
p.firstChild);
l=p.childNodes;
p.parentNode.removeChild(p)
}else l=c.createTextNode(l);
l.nodeType?A.push(l):g.merge(A,l)
}p&&(l=p=s=null);
if(!g.support.appendChecked)for(e=0;
null!=(l=A[e]);
e++)g.nodeName(l,"input")?x(l):"undefined"!=typeof l.getElementsByTagName&&g.grep(l.getElementsByTagName("input"),x);
if(d){
b=function(b){
if(!b.type||td.test(b.type))return f?f.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(e=0;
null!=(l=A[e]);
e++)if(!g.nodeName(l,"script")||!b(l))d.appendChild(l),
"undefined"!=typeof l.getElementsByTagName&&(t=g.grep(g.merge([],l.getElementsByTagName("script")),b),A.splice.apply(A,[e+1,0].concat(t)),e+=t.length)
}return A
},cleanData:function(b,c){
for(var d,f,e,j,l=0,n=g.expando,q=g.cache,p=g.support.deleteExpando,r=g.event.special;
null!=(e=b[l]);
l++)if(c||g.acceptData(e))if(d=(f=e[n])&&q[f]){
if(d.events)for(j in d.events)r[j]?g.event.remove(e,j):g.removeEvent(e,j,d.handle);
q[f]&&(delete q[f],p?delete e[n]:e.removeAttribute?e.removeAttribute(n):e[n]=null,g.deletedIds.push(f))
}
}
});

var Pa,aa;
g.uaMatch=function(b){
b=b.toLowerCase();
b=/(chrome)[ \/]([\w.]+)/.exec(b)||/(webkit)[ \/]([\w.]+)/.exec(b)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(b)||/(msie) ([\w.]+)/.exec(b)||0>b.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(b)||[];
return{
browser:b[1]||"",version:b[2]||"0"
}
};
Pa=g.uaMatch(Ac.userAgent);
aa={

};
Pa.browser&&(aa[Pa.browser]=!0,aa.version=Pa.version);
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
b.fn.init=function(d,f){
return f&&f instanceof g&&!(f instanceof b)&&(f=b(f)),g.fn.init.call(this,d,f,c)
};
b.fn.init.prototype=b.fn;
var c=b(y);
return b
};
var M,ia,ja,ob=/alpha\([^)]*\)/i,vd=/opacity=([^)]*)/,wd=/^(top|right|bottom|left)$/,xd=/^(none|table(?!-c[ea]).+)/,ic=/^margin/,wc=RegExp("^("+za+")(.*)$","i"),ta=RegExp("^("+za+")(?!px)[a-z%]+$","i"),yd=RegExp("^([-+])=("+za+")","i"),Sa={

},zd={
position:"absolute",
visibility:"hidden",display:"block"
},jc={
letterSpacing:0,fontWeight:400
},ba=["Top","Right","Bottom","Left"],tb=["Webkit","O","Moz","ms"],Ad=g.fn.toggle;
g.fn.extend({
css:function(b,d){
return g.access(this,function(b,d,f){
return f!==c?g.style(b,d,f):g.css(b,d)
},b,d,1<arguments.length)
},show:function(){
return F(this,!0)
},hide:function(){
return F(this)
},toggle:function(b,c){
var d="boolean"==typeof b;
return g.isFunction(b)&&g.isFunction(c)?Ad.apply(this,arguments):this.each(function(){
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
var d=M(b,"opacity");
return""===d?"1":d
}
}
}
},cssNumber:{
fillOpacity:!0,fontWeight:!0,lineHeight:!0,opacity:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0
},cssProps:{
"float":g.support.cssFloat?"cssFloat":"styleFloat"
},style:function(b,d,f,e){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var j,l,n,q=g.camelCase(d),p=b.style;
d=g.cssProps[q]||(g.cssProps[q]=K(p,q));
n=g.cssHooks[d]||g.cssHooks[q];
if(f===c)return n&&"get"in n&&(j=n.get(b,
!1,e))!==c?j:p[d];
l=typeof f;
"string"===l&&(j=yd.exec(f))&&(f=(j[1]+1)*j[2]+parseFloat(g.css(b,d)),l="number");
if(!(null==f||"number"===l&&isNaN(f)))if("number"===l&&!g.cssNumber[q]&&(f+="px"),!n||!("set"in n)||(f=n.set(b,f,e))!==c)try{
p[d]=f
}catch(r){

}
}
},css:function(b,d,f,e){
var j,l,n,q=g.camelCase(d);
return d=g.cssProps[q]||(g.cssProps[q]=K(b.style,q)),n=g.cssHooks[d]||g.cssHooks[q],n&&"get"in n&&(j=n.get(b,!0,e)),j===c&&(j=M(b,d)),"normal"===j&&d in jc&&(j=jc[d]),f||e!==c?(l=parseFloat(j),f||
g.isNumeric(l)?l||0:j):j
},swap:function(b,c,d){
var f,e={

};
for(f in c)e[f]=b.style[f],b.style[f]=c[f];
d=d.call(b);
for(f in c)b.style[f]=e[f];
return d
}
});
b.getComputedStyle?M=function(c,d){
var f,e,j,l,n=b.getComputedStyle(c,null),q=c.style;
return n&&(f=n[d],""===f&&!g.contains(c.ownerDocument,c)&&(f=g.style(c,d)),ta.test(f)&&ic.test(d)&&(e=q.width,j=q.minWidth,l=q.maxWidth,q.minWidth=q.maxWidth=q.width=f,f=n.width,q.width=e,q.minWidth=j,q.maxWidth=l)),f
}:y.documentElement.currentStyle&&(M=function(b,
c){
var d,f,e=b.currentStyle&&b.currentStyle[c],g=b.style;
return null==e&&g&&g[c]&&(e=g[c]),ta.test(e)&&!wd.test(c)&&(d=g.left,f=b.runtimeStyle&&b.runtimeStyle.left,f&&(b.runtimeStyle.left=b.currentStyle.left),g.left="fontSize"===c?"1em":e,e=g.pixelLeft+"px",g.left=d,f&&(b.runtimeStyle.left=f)),""===e?"auto":e
});
g.each(["height","width"],function(b,c){
g.cssHooks[c]={
get:function(b,d,f){
if(d)return 0===b.offsetWidth&&xd.test(M(b,"display"))?g.swap(b,zd,function(){
return wb(b,c,f)
}):wb(b,c,f)
},set:function(b,
d,f){
return A(b,d,f?vb(b,c,f,g.support.boxSizing&&"border-box"===g.css(b,"boxSizing")):0)
}
}
});
g.support.opacity||(g.cssHooks.opacity={
get:function(b,c){
return vd.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var d=b.style,f=b.currentStyle,e=g.isNumeric(c)?"alpha(opacity="+100*c+")":"",j=f&&f.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===g.trim(j.replace(ob,""))&&d.removeAttribute&&(d.removeAttribute("filter"),f&&!f.filter)))d.filter=
ob.test(j)?j.replace(ob,e):j+" "+e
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
var f=M(b,c);
return ta.test(f)?g(b).position()[c]+"px":f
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
var f="string"==typeof d?d.split(" "):[d],e={

};
for(d=0;
4>d;
d++)e[b+ba[d]+c]=f[d]||f[d-2]||f[0];
return e
}
};
ic.test(b)||(g.cssHooks[b+c].set=A)
});
var Bd=/%20/g,xc=/\[\]$/,kc=/\r?\n/g,Cd=/^(?:color|date|datetime|datetime-local|email|hidden|month|number|password|range|search|tel|text|time|url|week)$/i,
Dd=/^(?:select|textarea)/i;
g.fn.extend({
serialize:function(){
return g.param(this.serializeArray())
},serializeArray:function(){
return this.map(function(){
return this.elements?g.makeArray(this.elements):this
}).filter(function(){
return this.name&&!this.disabled&&(this.checked||Dd.test(this.nodeName)||Cd.test(this.type))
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
var f,e=[],j=function(b,c){
c=g.isFunction(c)?c():null==c?"":c;
e[e.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=g.ajaxSettings&&g.ajaxSettings.traditional);
if(g.isArray(b)||b.jquery&&!g.isPlainObject(b))g.each(b,function(){
j(this.name,this.value)
});
else for(f in b)Ta(f,b[f],d,j);
return e.join("&").replace(Bd,"+")
};
var ma,ha,Ed=/#.*$/,Fd=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Gd=/^(?:GET|HEAD)$/,Hd=/^\/\//,lc=/\?/,Id=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Jd=/([?&])_=[^&]*/,mc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,nc=g.fn.load,Ua={

},oc={

},pc=["*/"]+["*"];
try{
ha=zc.href
}catch(Sd){
ha=y.createElement("a"),ha.href="",ha=ha.href
}ma=mc.exec(ha.toLowerCase())||[];
g.fn.load=function(b,d,f){
if("string"!=typeof b&&nc)return nc.apply(this,arguments);
if(!this.length)return this;
var e,j,l,n=this,q=b.indexOf(" ");
return 0<=q&&(e=b.slice(q,b.length),b=b.slice(0,q)),g.isFunction(d)?(f=d,d=c):d&&"object"==typeof d&&(j="POST"),g.ajax({
url:b,type:j,dataType:"html",
data:d,complete:function(b,c){
f&&n.each(f,l||[b.responseText,c,b])
}
}).done(function(b){
l=arguments;
n.html(e?g("<div>").append(b.replace(Id,"")).find(e):b)
}),this
};
g.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
g.fn[c]=function(b){
return this.on(c,b)
}
});
g.each(["get","post"],function(b,d){
g[d]=function(b,f,e,j){
return g.isFunction(f)&&(j=j||e,e=f,f=c),g.ajax({
type:d,url:b,data:f,success:e,dataType:j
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
return c?yb(b,g.ajaxSettings):(c=b,b=g.ajaxSettings),yb(b,c),b
},ajaxSettings:{
url:ha,isLocal:/^(?:about|app|app\-storage|.+\-extension|file|res|widget):$/.test(ma[1]),global:!0,type:"GET",contentType:"application/x-www-form-urlencoded;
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
},ajaxPrefilter:xb(Ua),ajaxTransport:xb(oc),ajax:function(b,d){
function f(b,d,m,l){
var v,p,t,z,C,P=d;
if(2!==D){
D=2;
q&&clearTimeout(q);
n=c;
j=l||"";
E.readyState=0<b?4:0;
if(m){
z=s;
l=E;
var R,B,F,H,J=z.contents,G=z.dataTypes,M=z.responseFields;
for(B in M)B in m&&(l[M[B]]=m[B]);
for(;
"*"===G[0];
)G.shift(),
R===c&&(R=z.mimeType||l.getResponseHeader("content-type"));
if(R)for(B in J)if(J[B]&&J[B].test(R)){
G.unshift(B);
break
}if(G[0]in m)F=G[0];
else{
for(B in m){
if(!G[0]||z.converters[B+" "+G[0]]){
F=B;
break
}H||(H=B)
}F=F||H
}z=m=F?(F!==G[0]&&G.unshift(F),m[F]):void 0
}if(200<=b&&300>b||304===b)if(s.ifModified&&(C=E.getResponseHeader("Last-Modified"),C&&(g.lastModified[e]=C),C=E.getResponseHeader("Etag"),C&&(g.etag[e]=C)),304===b)P="notmodified",v=!0;
else{
var O;
a:{
v=s;
p=z;
var L,P=v.dataTypes.slice();
m=P[0];
R=
{

};
B=0;
v.dataFilter&&(p=v.dataFilter(p,v.dataType));
if(P[1])for(O in v.converters)R[O.toLowerCase()]=v.converters[O];
for(;
t=P[++B];
)if("*"!==t){
if("*"!==m&&m!==t){
O=R[m+" "+t]||R["* "+t];
if(!O)for(L in R)if(C=L.split(" "),C[1]===t&&(O=R[m+" "+C[0]]||R["* "+C[0]])){
!0===O?O=R[L]:!0!==R[L]&&(t=C[0],P.splice(B--,0,t));
break
}if(!0!==O)if(O&&v["throws"])p=O(p);
else try{
p=O(p)
}catch(N){
O={
state:"parsererror",error:O?N:"No conversion from "+m+" to "+t
};
break a
}
}m=t
}O={
state:"success",data:p
}
}v=O;
P=v.state;

p=v.data;
t=v.error;
v=!t
}else if(t=P,!P||b)P="error",0>b&&(b=0);
E.status=b;
E.statusText=(d||P)+"";
v?A.resolveWith(x,[p,P,E]):A.rejectWith(x,[E,P,t]);
E.statusCode(K);
K=c;
r&&y.trigger("ajax"+(v?"Success":"Error"),[E,s,v?p:t]);
I.fireWith(x,[E,P]);
r&&(y.trigger("ajaxComplete",[E,s]),--g.active||g.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var e,j,l,n,q,p,r,t,s=g.ajaxSetup({

},d),x=s.context||s,y=x!==s&&(x.nodeType||x instanceof g)?g(x):g.event,A=g.Deferred(),I=g.Callbacks("once memory"),
K=s.statusCode||{

},B={

},F={

},D=0,H="canceled",E={
readyState:0,setRequestHeader:function(b,c){
if(!D){
var d=b.toLowerCase();
b=F[d]=F[d]||b;
B[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===D?j:null
},getResponseHeader:function(b){
var d;
if(2===D){
if(!l)for(l={

};
d=Fd.exec(j);
)l[d[1].toLowerCase()]=d[2];
d=l[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return D||(s.mimeType=b),this
},abort:function(b){
return b=b||H,n&&n.abort(b),f(0,b),this
}
};
A.promise(E);
E.success=E.done;

E.error=E.fail;
E.complete=I.add;
E.statusCode=function(b){
if(b){
var c;
if(2>D)for(c in b)K[c]=[K[c],b[c]];
else c=b[E.status],E.always(c)
}return this
};
s.url=((b||s.url)+"").replace(Ed,"").replace(Hd,ma[1]+"//");
s.dataTypes=g.trim(s.dataType||"*").toLowerCase().split(ca);
null==s.crossDomain&&(p=mc.exec(s.url.toLowerCase())||!1,s.crossDomain=p&&p.join(":")+(p[3]?"":"http:"===p[1]?80:443)!==ma.join(":")+(ma[3]?"":"http:"===ma[1]?80:443));
s.data&&s.processData&&"string"!=typeof s.data&&(s.data=g.param(s.data,
s.traditional));
ua(Ua,s,d,E);
if(2===D)return E;
r=s.global;
s.type=s.type.toUpperCase();
s.hasContent=!Gd.test(s.type);
r&&0===g.active++&&g.event.trigger("ajaxStart");
if(!s.hasContent&&(s.data&&(s.url+=(lc.test(s.url)?"&":"?")+s.data,delete s.data),e=s.url,!1===s.cache)){
p=g.now();
var J=s.url.replace(Jd,"$1_="+p);
s.url=J+(J===s.url?(lc.test(s.url)?"&":"?")+"_="+p:"")
}(s.data&&s.hasContent&&!1!==s.contentType||d.contentType)&&E.setRequestHeader("Content-Type",s.contentType);
s.ifModified&&(e=e||s.url,
g.lastModified[e]&&E.setRequestHeader("If-Modified-Since",g.lastModified[e]),g.etag[e]&&E.setRequestHeader("If-None-Match",g.etag[e]));
E.setRequestHeader("Accept",s.dataTypes[0]&&s.accepts[s.dataTypes[0]]?s.accepts[s.dataTypes[0]]+("*"!==s.dataTypes[0]?", "+pc+";
 q=0.01":""):s.accepts["*"]);
for(t in s.headers)E.setRequestHeader(t,s.headers[t]);
if(!s.beforeSend||!1!==s.beforeSend.call(x,E,s)&&2!==D){
H="abort";
for(t in{
success:1,error:1,complete:1
})E[t](s[t]);
if(n=ua(oc,s,d,E)){
E.readyState=1;
r&&y.trigger("ajaxSend",
[E,s]);
s.async&&0<s.timeout&&(q=setTimeout(function(){
E.abort("timeout")
},s.timeout));
try{
D=1,n.send(B,f)
}catch(G){
if(2>D)f(-1,G);
else throw G;

}
}else f(-1,"No Transport");
return E
}return E.abort()
},active:0,lastModified:{

},etag:{

}
});
var qc=[],Kd=/\?/,Qa=/(=)\?(?=&|$)|\?\?/,Ld=g.now();
g.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var b=qc.pop()||g.expando+"_"+Ld++;
return this[b]=!0,b
}
});
g.ajaxPrefilter("json jsonp",function(d,f,e){
var j,l,n,q=d.data,p=d.url,r=!1!==d.jsonp,s=r&&Qa.test(p),
t=r&&!s&&"string"==typeof q&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Qa.test(q);
if("jsonp"===d.dataTypes[0]||s||t)return j=d.jsonpCallback=g.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,l=b[j],s?d.url=p.replace(Qa,"$1"+j):t?d.data=q.replace(Qa,"$1"+j):r&&(d.url+=(Kd.test(p)?"&":"?")+d.jsonp+"="+j),d.converters["script json"]=function(){
return n||g.error(j+" was not called"),n[0]
},d.dataTypes[0]="json",b[j]=function(){
n=arguments
},e.always(function(){
b[j]=
l;
d[j]&&(d.jsonpCallback=f.jsonpCallback,qc.push(j));
n&&g.isFunction(l)&&l(n[0]);
n=l=c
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
var d,f=
y.head||y.getElementsByTagName("head")[0]||y.documentElement;
return{
send:function(e,g){
d=y.createElement("script");
d.async="async";
b.scriptCharset&&(d.charset=b.scriptCharset);
d.src=b.url;
d.onload=d.onreadystatechange=function(b,e){
if(e||!d.readyState||/loaded|complete/.test(d.readyState))d.onload=d.onreadystatechange=null,f&&d.parentNode&&f.removeChild(d),d=c,e||g(200,"success")
};
f.insertBefore(d,f.firstChild)
},abort:function(){
d&&d.onload(0,1)
}
}
}
});
var na,pb=b.ActiveXObject?function(){
for(var b in na)na[b](0,
1)
}:!1,Md=0;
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
var qb=g.ajaxSettings.xhr();
g.extend(g.support,{
ajax:!!qb,cors:!!qb&&"withCredentials"in qb
});
g.support.ajax&&g.ajaxTransport(function(d){
if(!d.crossDomain||g.support.cors){
var f;
return{
send:function(e,j){
var l,n,q=d.xhr();
d.username?q.open(d.type,d.url,d.async,d.username,d.password):q.open(d.type,d.url,d.async);
if(d.xhrFields)for(n in d.xhrFields)q[n]=
d.xhrFields[n];
d.mimeType&&q.overrideMimeType&&q.overrideMimeType(d.mimeType);
!d.crossDomain&&!e["X-Requested-With"]&&(e["X-Requested-With"]="XMLHttpRequest");
try{
for(n in e)q.setRequestHeader(n,e[n])
}catch(p){

}q.send(d.hasContent&&d.data||null);
f=function(b,e){
var n,p,r,s,t;
try{
if(f&&(e||4===q.readyState))if(f=c,l&&(q.onreadystatechange=g.noop,pb&&delete na[l]),e)4!==q.readyState&&q.abort();
else{
n=q.status;
r=q.getAllResponseHeaders();
s={

};
(t=q.responseXML)&&t.documentElement&&(s.xml=t);
try{
s.text=
q.responseText
}catch(z){

}try{
p=q.statusText
}catch(x){
p=""
}!n&&d.isLocal&&!d.crossDomain?n=s.text?200:404:1223===n&&(n=204)
}
}catch(C){
e||j(-1,C)
}s&&j(n,p,s,r)
};
d.async?4===q.readyState?setTimeout(f,0):(l=++Md,pb&&(na||(na={

},g(b).unload(pb)),na[l]=f),q.onreadystatechange=f):f()
},abort:function(){
f&&f(0,1)
}
}
}
});
var va,Ra,Nd=/^(?:toggle|show|hide)$/,Od=RegExp("^(?:([-+])=|)("+za+")([a-z%]*)$","i"),Pd=/queueHooks$/,wa=[function(b,c,d){
var f,e,j,l,n,q,p=this,r=b.style,s={

},t=[],x=b.nodeType&&I(b);
d.queue||
(n=g._queueHooks(b,"fx"),null==n.unqueued&&(n.unqueued=0,q=n.empty.fire,n.empty.fire=function(){
n.unqueued||q()
}),n.unqueued++,p.always(function(){
p.always(function(){
n.unqueued--;
g.queue(b,"fx").length||n.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[r.overflow,r.overflowX,r.overflowY],"inline"===g.css(b,"display")&&"none"===g.css(b,"float")&&(!g.support.inlineBlockNeedsLayout||"inline"===ub(b.nodeName)?r.display="inline-block":r.zoom=1));
d.overflow&&(r.overflow="hidden",
g.support.shrinkWrapBlocks||p.done(function(){
r.overflow=d.overflow[0];
r.overflowX=d.overflow[1];
r.overflowY=d.overflow[2]
}));
for(f in c)e=c[f],Nd.exec(e)&&(delete c[f],e!==(x?"hide":"show")&&t.push(f));
if(e=t.length){
j=g._data(b,"fxshow")||g._data(b,"fxshow",{

});
x?g(b).show():p.done(function(){
g(b).hide()
});
p.done(function(){
var c;
g.removeData(b,"fxshow",!0);
for(c in s)g.style(b,c,s[c])
});
for(f=0;
f<e;
f++)c=t[f],l=p.createTween(c,x?j[c]:0),s[c]=j[c]||g.style(b,c),c in j||(j[c]=l.start,x&&(l.end=l.start,
l.start="width"===c||"height"===c?1:0))
}
}],oa={
"*":[function(b,c){
var d,f,e=this.createTween(b,c),j=Od.exec(c),l=e.cur(),n=+l||0,q=1,p=20;
if(j){
d=+j[2];
f=j[3]||(g.cssNumber[b]?"":"px");
if("px"!==f&&n){
n=g.css(e.elem,b,!0)||d||1;
do q=q||".5",n/=q,g.style(e.elem,b,n+f);
while(q!==(q=e.cur()/l)&&1!==q&&--p)
}e.unit=f;
e.start=n;
e.end=j[1]?n+(j[1]+1)*d:d
}return e
}]
};
g.Animation=g.extend(Bb,{
tweener:function(b,c){
g.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,f=0,e=b.length;
f<e;
f++)d=b[f],oa[d]=oa[d]||
[],oa[d].unshift(c)
},prefilter:function(b,c){
c?wa.unshift(b):wa.push(b)
}
});
g.Tween=L;
L.prototype={
constructor:L,init:function(b,c,d,f,e,j){
this.elem=b;
this.prop=d;
this.easing=e||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=f;
this.unit=j||(g.cssNumber[d]?"":"px")
},cur:function(){
var b=L.propHooks[this.prop];
return b&&b.get?b.get(this):L.propHooks._default.get(this)
},run:function(b){
var c,d=L.propHooks[this.prop];
return this.options.duration?this.pos=c=g.easing[this.easing](b,this.options.duration*
b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),d&&d.set?d.set(this):L.propHooks._default.set(this),this
}
};
L.prototype.init.prototype=L.prototype;
L.propHooks={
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
L.propHooks.scrollTop=L.propHooks.scrollLeft={
set:function(b){
b.elem.nodeType&&b.elem.parentNode&&(b.elem[b.prop]=b.now)
}
};
g.each(["toggle","show","hide"],function(b,c){
var d=g.fn[c];
g.fn[c]=function(f,e,j){
return null==f||"boolean"==typeof f||!b&&g.isFunction(f)&&g.isFunction(e)?d.apply(this,arguments):this.animate(xa(c,!0),f,e,j)
}
});
g.fn.extend({
fadeTo:function(b,c,d,f){
return this.filter(I).css("opacity",
0).show().end().animate({
opacity:c
},b,d,f)
},animate:function(b,c,d,f){
var e=g.isEmptyObject(b),j=g.speed(c,d,f);
c=function(){
var c=Bb(this,g.extend({

},b),j);
e&&c.stop(!0)
};
return e||!1===j.queue?this.each(c):this.queue(j.queue,c)
},stop:function(b,d,f){
var e=function(b){
var c=b.stop;
delete b.stop;
c(f)
};
return"string"!=typeof b&&(f=d,d=b,b=c),d&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,d=null!=b&&b+"queueHooks",j=g.timers,l=g._data(this);
if(d)l[d]&&l[d].stop&&e(l[d]);
else for(d in l)l[d]&&
l[d].stop&&Pd.test(d)&&e(l[d]);
for(d=j.length;
d--;
)j[d].elem===this&&(null==b||j[d].queue===b)&&(j[d].anim.stop(f),c=!1,j.splice(d,1));
(c||!f)&&g.dequeue(this,b)
})
}
});
g.each({
slideDown:xa("show"),slideUp:xa("hide"),slideToggle:xa("toggle"),fadeIn:{
opacity:"show"
},fadeOut:{
opacity:"hide"
},fadeToggle:{
opacity:"toggle"
}
},function(b,c){
g.fn[b]=function(b,d,f){
return this.animate(c,b,d,f)
}
});
g.speed=function(b,c,d){
var f=b&&"object"==typeof b?g.extend({

},b):{
complete:d||!d&&c||g.isFunction(b)&&b,duration:b,
easing:d&&c||c&&!g.isFunction(c)&&c
};
f.duration=g.fx.off?0:"number"==typeof f.duration?f.duration:f.duration in g.fx.speeds?g.fx.speeds[f.duration]:g.fx.speeds._default;
if(null==f.queue||!0===f.queue)f.queue="fx";
return f.old=f.complete,f.complete=function(){
g.isFunction(f.old)&&f.old.call(this);
f.queue&&g.dequeue(this,f.queue)
},f
};
g.easing={
linear:function(b){
return b
},swing:function(b){
return 0.5-Math.cos(b*Math.PI)/2
}
};
g.timers=[];
g.fx=L.prototype.init;
g.fx.tick=function(){
for(var b,c=g.timers,
d=0;
d<c.length;
d++)b=c[d],!b()&&c[d]===b&&c.splice(d--,1);
c.length||g.fx.stop()
};
g.fx.timer=function(b){
b()&&g.timers.push(b)&&!Ra&&(Ra=setInterval(g.fx.tick,g.fx.interval))
};
g.fx.interval=13;
g.fx.stop=function(){
clearInterval(Ra);
Ra=null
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
var d,f,e,j,l,n,q,p={
top:0,left:0
},r=this[0],s=r&&r.ownerDocument;
if(s)return(f=s.body)===r?g.offset.bodyOffset(r):(d=s.documentElement,g.contains(d,r)?("undefined"!=typeof r.getBoundingClientRect&&(p=r.getBoundingClientRect()),e=Cb(s),j=d.clientTop||f.clientTop||0,l=d.clientLeft||f.clientLeft||0,n=e.pageYOffset||d.scrollTop,q=e.pageXOffset||d.scrollLeft,{
top:p.top+n-j,left:p.left+q-l
}):p)
};
g.offset={
bodyOffset:function(b){
var c=b.offsetTop,
d=b.offsetLeft;
return g.support.doesNotIncludeMarginInBodyOffset&&(c+=parseFloat(g.css(b,"marginTop"))||0,d+=parseFloat(g.css(b,"marginLeft"))||0),{
top:c,left:d
}
},setOffset:function(b,c,d){
var f=g.css(b,"position");
"static"===f&&(b.style.position="relative");
var e=g(b),j=e.offset(),l=g.css(b,"top"),n=g.css(b,"left"),q={

},p={

},r,s;
("absolute"===f||"fixed"===f)&&-1<g.inArray("auto",[l,n])?(p=e.position(),r=p.top,s=p.left):(r=parseFloat(l)||0,s=parseFloat(n)||0);
g.isFunction(c)&&(c=c.call(b,d,j));
null!=
c.top&&(q.top=c.top-j.top+r);
null!=c.left&&(q.left=c.left-j.left+s);
"using"in c?c.using.call(b,q):e.css(q)
}
};
g.fn.extend({
position:function(){
if(this[0]){
var b=this[0],c=this.offsetParent(),d=this.offset(),f=rc.test(c[0].nodeName)?{
top:0,left:0
}:c.offset();
return d.top-=parseFloat(g.css(b,"marginTop"))||0,d.left-=parseFloat(g.css(b,"marginLeft"))||0,f.top+=parseFloat(g.css(c[0],"borderTopWidth"))||0,f.left+=parseFloat(g.css(c[0],"borderLeftWidth"))||0,{
top:d.top-f.top,left:d.left-f.left
}
}
},offsetParent:function(){
return this.map(function(){
for(var b=
this.offsetParent||y.body;
b&&!rc.test(b.nodeName)&&"static"===g.css(b,"position");
)b=b.offsetParent;
return b||y.body
})
}
});
g.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,d){
var f=/Y/.test(d);
g.fn[b]=function(e){
return g.access(this,function(b,e,j){
var l=Cb(b);
if(j===c)return l?d in l?l[d]:l.document.documentElement[e]:b[e];
l?l.scrollTo(f?g(l).scrollLeft():j,f?j:g(l).scrollTop()):b[e]=j
},b,e,arguments.length,null)
}
});
g.each({
Height:"height",Width:"width"
},function(b,d){
g.each({
padding:"inner"+
b,content:d,"":"outer"+b
},function(f,e){
g.fn[e]=function(e,j){
var l=arguments.length&&(f||"boolean"!=typeof e),n=f||(!0===e||!0===j?"margin":"border");
return g.access(this,function(d,f,e){
var j;
return g.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(j=d.documentElement,Math.max(d.body["scroll"+b],j["scroll"+b],d.body["offset"+b],j["offset"+b],j["client"+b])):e===c?g.css(d,f,e,n):g.style(d,f,e,n)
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
window.onfocus=function(){
ig.game&&(ig.game.resumeGame(),ig.ua.mobile&&1>ig.game.jukebox.player.getVolume()||ig.game.playBackgroundMusic())
};

window.onblur=function(){
ig.game&&((!ig.game.director||!LevelOpening||!(0===ig.game.director.currentLevel&&ig.game.director.levels[0]===LevelOpening))&&ig.game.pauseGame(),ig.game.stopBackgroundMusic())
};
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
f++)if(e=c[f].e,c[f].m.length&&"object"===typeof c[f].m)for(var l=0,p=c[f].m.length;
l<p;
l++)if(d=c[f].m[l],""!==b.canPlayType(d)){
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
}catch(n){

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
function b(b,f,j,l){
try{
var p=window.XDomainRequest?new XDomainRequest:new XMLHttpRequest,n;
switch(b){
case "single-metric-write":n=c+"/metric/write/"+d+"/"+f+"/"+j;
break;
case "single-metric-read":n=c+"/metric/read/single/"+d+"/"+f;
break;
case "multi-metric-write":n=c+"/metric/write";
break;
case "multi-metric-read":n=c+"/metric/read/multi/"+d+"?"+f;
break;
case "leaderboard-read":n=c+"/leaderboard/read/"+d+"?"+f;
break;
case "leaderboard-write":break;
default:console.log("no mode found")
}p.onerror=
function(){
console.log(p.responseText)
};
p.onload=function(){
var b=JSON.parse(p.responseText);
l?(console.log("passing to callback ..."),l(b)):console.log(b)
};
window.XDomainRequest?p.open("GET",n):p.open("GET",n,!0);
p.send()
}catch(r){
console.log(r)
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
var l="";
for(i=0;
i<c.length;
i++)l+="metric_name=",l+=c[i],i!=c.length-1&&(l+="&");
l+=j?"&rank_ascending=yes":"&rank_ascending=no";
console.log(l);
b("multi-metric-read",l,0,d)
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
}catch(l){
console.log(l)
}
}
};
MarketJS.Login={
Basic:function(b,f){
var j={

};
j.game_key=d;
j.login_method="basic";
for(var l in b)j[l]=b[l];
console.log("login payload:",j);
try{
$.post(c+"/login",j,f)
}catch(p){
console.log(p)
}
}
};
MarketJS.Leaderboard={
Write:function(b,f,j,l){
var p={

};
p.game_key=d;
p.player_key=b;
p.metric_name=f;
p.metric_value=j;
p.cumulative=l?"true":"false";
try{
$.post(c+"/write/leaderboard",p,function(b){
console.log("Response: "+b)
})
}catch(n){
console.log(n)
}
},
Read:function(c,d,j,l){
c="metric_name="+c+(d?"&rank_ascending=yes":"&rank_ascending=no");
c+="&metric_count=";
c+=j;
b("leaderboard-read",c,0,l)
}
};
MarketJS.Platform={
Read:function(){
var b=/iPhone/i.test(navigator.userAgent),c=/iPad/i.test(navigator.userAgent),d=/android/i.test(navigator.userAgent),l=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(navigator.userAgent);
return b?"iPhone":c?"iPad":d?"Android":l?"WebView":"Web"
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
}function d(b,f){
var e,p,x,K,I=j,F,A=f[b];
A&&"object"===typeof A&&"function"===typeof A.toJSON&&(A=A.toJSON(b));
"function"===typeof n&&(A=n.call(f,b,A));
switch(typeof A){
case "string":return c(A);
case "number":return isFinite(A)?String(A):"null";
case "boolean":case "null":return String(A);

case "object":if(!A)return"null";
j+=l;
F=[];
if("[object Array]"===Object.prototype.toString.apply(A)){
K=A.length;
for(e=0;
e<K;
e+=1)F[e]=d(e,A)||"null";
x=0===F.length?"[]":j?"[\n"+j+F.join(",\n"+j)+"\n"+I+"]":"["+F.join(",")+"]";
j=I;
return x
}if(n&&"object"===typeof n){
K=n.length;
for(e=0;
e<K;
e+=1)p=n[e],"string"===typeof p&&(x=d(p,A))&&F.push(c(p)+(j?": ":":")+x)
}else for(p in A)Object.hasOwnProperty.call(A,p)&&(x=d(p,A))&&F.push(c(p)+(j?": ":":")+x);
x=0===F.length?"{

}":j?"{
\n"+j+F.join(",\n"+j)+"\n"+
I+"
}":"{
"+F.join(",")+"
}";
j=I;
return x
}
}"function"!==typeof Date.prototype.toJSON&&(Date.prototype.toJSON=function(){
return isFinite(this.valueOf())?this.getUTCFullYear()+"-"+b(this.getUTCMonth()+1)+"-"+b(this.getUTCDate())+"T"+b(this.getUTCHours())+":"+b(this.getUTCMinutes())+":"+b(this.getUTCSeconds())+"Z":null
},String.prototype.toJSON=Number.prototype.toJSON=Boolean.prototype.toJSON=function(){
return this.valueOf()
});
var e=/[\u0000\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,
f=/[\\\"\x00-\x1f\x7f-\x9f\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,j,l,p={
"\b":"\\b","\t":"\\t","\n":"\\n","\f":"\\f","\r":"\\r",'"':'\\"',"\\":"\\\\"
},n;
"function"!==typeof JSON.stringify&&(JSON.stringify=function(b,c,f){
var e;
l=j="";
if("number"===typeof f)for(e=0;
e<f;
e+=1)l+=" ";
else"string"===typeof f&&(l=f);
if((n=c)&&"function"!==typeof c&&("object"!==typeof c||"number"!==typeof c.length))throw Error("JSON.stringify");
return d("",{
"":b
})
});

"function"!==typeof JSON.parse&&(JSON.parse=function(b,c){
function d(b,f){
var e,j,l=b[f];
if(l&&"object"===typeof l)for(e in l)Object.hasOwnProperty.call(l,e)&&(j=d(l,e),void 0!==j?l[e]=j:delete l[e]);
return c.call(b,f,l)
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
this.createjs=this.createjs||{

};

(function(){
var b=function(){
this.initialize()
},c=b.prototype;
b.initialize=function(b){
b.addEventListener=c.addEventListener;
b.removeEventListener=c.removeEventListener;
b.removeAllEventListeners=c.removeAllEventListeners;
b.hasEventListener=c.hasEventListener;
b.dispatchEvent=c.dispatchEvent
};
c._listeners=null;
c.initialize=function(){

};
c.addEventListener=function(b,c){
var f=this._listeners;
f?this.removeEventListener(b,c):f=this._listeners={

};
var j=f[b];
j||(j=f[b]=[]);
j.push(c);
return c
};
c.removeEventListener=
function(b,c){
var f=this._listeners;
if(f){
var j=f[b];
if(j)for(var l=0,p=j.length;
l<p;
l++)if(j[l]==c){
1==p?delete f[b]:j.splice(l,1);
break
}
}
};
c.removeAllEventListeners=function(b){
b?this._listeners&&delete this._listeners[b]:this._listeners=null
};
c.dispatchEvent=function(b,c){
var f=!1,j=this._listeners;
if(b&&j){
"string"==typeof b&&(b={
type:b
});
b.target=c||this;
j=j[b.type];
if(!j)return f;
for(var j=j.slice(),l=0,p=j.length;
l<p;
l++){
var n=j[l];
n instanceof Function?f=f||n.apply(null,[b]):n.handleEvent&&
(f=f||n.handleEvent(b))
}
}return!!f
};
c.hasEventListener=function(b){
var c=this._listeners;
return!(!c||!c[b])
};
c.toString=function(){
return"[EventDispatcher]"
};
createjs.EventDispatcher=b
})();
this.createjs=this.createjs||{

};

(function(){
function b(){
throw"Sound cannot be instantiated";

}function c(b,c){
this.init(b,c)
}function d(){

}b.DELIMITER="|";
b.AUDIO_TIMEOUT=8E3;
b.INTERRUPT_ANY="any";
b.INTERRUPT_EARLY="early";
b.INTERRUPT_LATE="late";
b.INTERRUPT_NONE="none";
b.PLAY_INITED="playInited";
b.PLAY_SUCCEEDED="playSucceeded";
b.PLAY_INTERRUPTED="playInterrupted";
b.PLAY_FINISHED="playFinished";
b.PLAY_FAILED="playFailed";
b.SUPPORTED_EXTENSIONS="mp3 ogg mpeg wav m4a mp4 aiff wma mid".split(" ");
b.EXTENSION_MAP={
m4a:"mp4"
};
b.FILE_PATTERN=
/(\w+:\/{
2
})?((?:\w+\.){
2
}\w+)?(\/?[\S]+\/|\/)?([\w\-%\.]+)(?:\.)(\w+)?(\?\S+)?/i;
b.defaultInterruptBehavior=b.INTERRUPT_NONE;
b.lastId=0;
b.activePlugin=null;
b.pluginsRegistered=!1;
b.masterVolume=1;
b.masterMute=!1;
b.instances=[];
b.idHash={

};
b.preloadHash={

};
b.defaultSoundInstance=null;
b.addEventListener=null;
b.removeEventListener=null;
b.removeAllEventListeners=null;
b.dispatchEvent=null;
b.hasEventListener=null;
b._listeners=null;
createjs.EventDispatcher.initialize(b);
b.onLoadComplete=null;
b.sendLoadComplete=
function(c){
if(b.preloadHash[c])for(var d=0,e=b.preloadHash[c].length;
d<e;
d++){
var p=b.preloadHash[c][d],p={
target:this,type:"loadComplete",src:p.src,id:p.id,data:p.data
};
b.preloadHash[c][d]=!0;
b.onLoadComplete&&b.onLoadComplete(p);
b.dispatchEvent(p)
}
};
b.getPreloadHandlers=function(){
return{
callback:createjs.proxy(b.initLoad,b),types:["sound"],extensions:b.SUPPORTED_EXTENSIONS
}
};
b.registerPlugin=function(c){
b.pluginsRegistered=!0;
return null==c?!1:c.isSupported()?(b.activePlugin=new c,!0):!1
};
b.registerPlugins=
function(c){
for(var d=0,e=c.length;
d<e;
d++)if(b.registerPlugin(c[d]))return!0;
return!1
};
b.initializeDefaultPlugins=function(){
return null!=b.activePlugin?!0:b.pluginsRegistered?!1:b.registerPlugins([createjs.WebAudioPlugin,createjs.HTMLAudioPlugin])?!0:!1
};
b.isReady=function(){
return null!=b.activePlugin
};
b.getCapabilities=function(){
return null==b.activePlugin?null:b.activePlugin.capabilities
};
b.getCapability=function(c){
return null==b.activePlugin?null:b.activePlugin.capabilities[c]
};
b.initLoad=
function(c,d,e,p){
c=b.registerSound(c,e,p,!1);
return null==c?!1:c
};
b.registerSound=function(d,e,l,p){
if(!b.initializeDefaultPlugins())return!1;
d instanceof Object&&(d=d.src,e=d.id,l=d.data);
var n=b.parsePath(d,"sound",e,l);
if(null==n)return!1;
null!=e&&(b.idHash[e]=n.src);
var r=null;
null!=l&&(isNaN(l.channels)?isNaN(l)||(r=parseInt(l)):r=parseInt(l.channels));
var t=b.activePlugin.register(n.src,r);
null!=t&&(null!=t.numChannels&&(r=t.numChannels),c.create(n.src,r),null==l||!isNaN(l)?l=n.data=r||c.maxPerChannel():
l.channels=n.data.channels=r||c.maxPerChannel(),null!=t.tag?n.tag=t.tag:t.src&&(n.src=t.src),null!=t.completeHandler&&(n.completeHandler=t.completeHandler),n.type=t.type);
!1!=p&&(b.preloadHash[n.src]||(b.preloadHash[n.src]=[]),b.preloadHash[n.src].push({
src:d,id:e,data:l
}),1==b.preloadHash[n.src].length&&b.activePlugin.preload(n.src,t));
return n
};
b.registerManifest=function(b){
for(var c=[],d=0,e=b.length;
d<e;
d++)c[d]=createjs.Sound.registerSound(b[d].src,b[d].id,b[d].data,b[d].preload);
return c
};

b.loadComplete=function(c){
var d=b.parsePath(c,"sound");
c=d?b.getSrcById(d.src):b.getSrcById(c);
return!0==b.preloadHash[c][0]
};
b.parsePath=function(c,d,e,p){
"string"!=typeof c&&(c=c.toString());
c=c.split(b.DELIMITER);
d={
type:d||"sound",id:e,data:p
};
e=b.getCapabilities();
p=0;
for(var n=c.length;
p<n;
p++){
var r=c[p],t=r.match(b.FILE_PATTERN);
if(null==t)return!1;
var q=t[4],t=t[5];
if(e[t]&&-1<b.SUPPORTED_EXTENSIONS.indexOf(t))return d.name=q,d.src=r,d.extension=t,d
}return null
};
b.play=function(c,d,e,p,
n,r,t){
c=b.createInstance(c);
b.playInstance(c,d,e,p,n,r,t)||c.playFailed();
return c
};
b.createInstance=function(d){
if(!b.initializeDefaultPlugins())return b.defaultSoundInstance;
var e=b.parsePath(d,"sound");
d=e?b.getSrcById(e.src):b.getSrcById(d);
var e=d.lastIndexOf("."),l=d.slice(e+1);
-1!=e&&-1<b.SUPPORTED_EXTENSIONS.indexOf(l)?(c.create(d),d=b.activePlugin.create(d)):d=b.defaultSoundInstance;
d.uniqueId=b.lastId++;
return d
};
b.setVolume=function(c){
if(null==Number(c))return!1;
c=Math.max(0,Math.min(1,
c));
b.masterVolume=c;
if(!this.activePlugin||!this.activePlugin.setVolume||!this.activePlugin.setVolume(c))for(var d=this.instances,e=0,p=d.length;
e<p;
e++)d[e].setMasterVolume(c)
};
b.getVolume=function(){
return b.masterVolume
};
b.mute=function(b){
this.masterMute=b;
if(!this.activePlugin||!this.activePlugin.setMute||!this.activePlugin.setMute(b))for(var c=this.instances,d=0,e=c.length;
d<e;
d++)c[d].setMasterMute(b)
};
b.setMute=function(b){
if(null==b||void 0==b)return!1;
this.masterMute=b;
if(!this.activePlugin||
!this.activePlugin.setMute||!this.activePlugin.setMute(b))for(var c=this.instances,d=0,e=c.length;
d<e;
d++)c[d].setMasterMute(b);
return!0
};
b.getMute=function(){
return this.masterMute
};
b.stop=function(){
for(var b=this.instances,c=b.length;
0<c;
c--)b[c-1].stop()
};
b.playInstance=function(c,d,e,p,n,r,t){
d=d||b.defaultInterruptBehavior;
null==e&&(e=0);
null==p&&(p=c.getPosition());
null==n&&(n=0);
null==r&&(r=c.getVolume());
null==t&&(t=c.getPan());
if(0==e){
if(!b.beginPlaying(c,d,p,n,r,t))return!1
}else e=setTimeout(function(){
b.beginPlaying(c,
d,p,n,r,t)
},e),c.delayTimeoutId=e;
this.instances.push(c);
return!0
};
b.beginPlaying=function(b,d,e,p,n,r){
return!c.add(b,d)?!1:!b.beginPlaying(e,p,n,r)?(b=this.instances.indexOf(b),-1<b&&this.instances.splice(b,1),!1):!0
};
b.getSrcById=function(c){
return null==b.idHash||null==b.idHash[c]?c:b.idHash[c]
};
b.playFinished=function(b){
c.remove(b);
b=this.instances.indexOf(b);
-1<b&&this.instances.splice(b,1)
};
b.proxy=function(b,c){
return function(){
return b.apply(c,arguments)
}
};
createjs.Sound=b;
createjs.proxy=
function(b,c){
var d=Array.prototype.slice.call(arguments,2);
return function(){
return b.apply(c,Array.prototype.slice.call(arguments,0).concat(d))
}
};
c.channels={

};
c.create=function(b,d){
return null==c.get(b)?(c.channels[b]=new c(b,d),!0):!1
};
c.add=function(b,d){
var e=c.get(b.src);
return null==e?!1:e.add(b,d)
};
c.remove=function(b){
var d=c.get(b.src);
if(null==d)return!1;
d.remove(b);
return!0
};
c.maxPerChannel=function(){
return e.maxDefault
};
c.get=function(b){
return c.channels[b]
};
var e=c.prototype={
src:null,
max:null,maxDefault:100,length:0,init:function(b,c){
this.src=b;
this.max=c||this.maxDefault;
-1==this.max&&this.max==this.maxDefault;
this.instances=[]
},get:function(b){
return this.instances[b]
},add:function(b,c){
if(!this.getSlot(c,b))return!1;
this.instances.push(b);
this.length++;
return!0
},remove:function(b){
b=this.instances.indexOf(b);
if(-1==b)return!1;
this.instances.splice(b,1);
this.length--;
return!0
},getSlot:function(c){
for(var d,e,p=0,n=this.max;
p<n;
p++){
d=this.get(p);
if(null==d)return!0;
if(!(c==
b.INTERRUPT_NONE&&d.playState!=b.PLAY_FINISHED))if(0==p)e=d;
else if(d.playState==b.PLAY_FINISHED||d==b.PLAY_INTERRUPTED||d==b.PLAY_FAILED)e=d;
else if(c==b.INTERRUPT_EARLY&&d.getPosition()<e.getPosition()||c==b.INTERRUPT_LATE&&d.getPosition()>e.getPosition())e=d
}return null!=e?(e.interrupt(),this.remove(e),!0):!1
},toString:function(){
return"[Sound SoundChannel]"
}
};
b.defaultSoundInstance=new function(){
this.isDefault=!0;
this.addEventListener=this.removeEventListener=this.removeAllEventListener=this.dispatchEvent=
this.hasEventListener=this._listeners=this.interrupt=this.playFailed=this.pause=this.resume=this.play=this.beginPlaying=this.cleanUp=this.stop=this.setMasterVolume=this.setVolume=this.mute=this.setMute=this.getMute=this.setPan=this.getPosition=this.setPosition=function(){
return!1
};
this.getVolume=this.getPan=this.getDuration=function(){
return 0
};
this.playState=b.PLAY_FAILED;
this.toString=function(){
return"[Sound Default Sound Instance]"
}
};
d.init=function(){
var b=navigator.userAgent;
d.isFirefox=-1<
b.indexOf("Firefox");
d.isOpera=null!=window.opera;
d.isChrome=-1<b.indexOf("Chrome");
d.isIOS=-1<b.indexOf("iPod")||-1<b.indexOf("iPhone")||-1<b.indexOf("iPad");
d.isAndroid=-1<b.indexOf("Android");
d.isBlackberry=-1<b.indexOf("Blackberry")
};
d.init();
createjs.Sound.BrowserDetect=d
})();
this.createjs=this.createjs||{

};

(function(){
function b(){
this.init()
}function c(b,c){
this.init(b,c)
}function d(b,c){
this.init(b,c)
}b.capabilities=null;
b.isSupported=function(){
if("file:"==location.protocol)return!1;
b.generateCapabilities();
return null==b.context?!1:!0
};
b.generateCapabilities=function(){
if(null==b.capabilities){
var c=document.createElement("audio");
if(null==c.canPlayType)return null;
if(window.webkitAudioContext)b.context=new webkitAudioContext;
else if(window.AudioContext)b.context=new AudioContext;
else return null;

b.capabilities={
panning:!0,volume:!0,tracks:-1
};
for(var d=createjs.Sound.SUPPORTED_EXTENSIONS,j=createjs.Sound.EXTENSION_MAP,l=0,p=d.length;
l<p;
l++){
var n=d[l],r=j[n]||n;
b.capabilities[n]="no"!=c.canPlayType("audio/"+n)&&""!=c.canPlayType("audio/"+n)||"no"!=c.canPlayType("audio/"+r)&&""!=c.canPlayType("audio/"+r)
}2>b.context.destination.numberOfChannels&&(b.capabilities.panning=!1);
b.dynamicsCompressorNode=b.context.createDynamicsCompressor();
b.dynamicsCompressorNode.connect(b.context.destination);

b.gainNode=b.context.createGainNode();
b.gainNode.connect(b.dynamicsCompressorNode)
}
};
b.prototype={
capabilities:null,volume:1,context:null,dynamicsCompressorNode:null,gainNode:null,arrayBuffers:null,init:function(){
this.capabilities=b.capabilities;
this.arrayBuffers={

};
this.context=b.context;
this.gainNode=b.gainNode;
this.dynamicsCompressorNode=b.dynamicsCompressorNode
},register:function(b){
this.arrayBuffers[b]=!0;
return{
tag:new d(b,this)
}
},isPreloadStarted:function(b){
return null!=this.arrayBuffers[b]
},
isPreloadComplete:function(b){
return!(null==this.arrayBuffers[b]||!0==this.arrayBuffers[b])
},removeFromPreload:function(b){
delete this.arrayBuffers[b]
},addPreloadResults:function(b,c){
this.arrayBuffers[b]=c
},handlePreloadComplete:function(){
createjs.Sound.sendLoadComplete(this.src)
},preload:function(b){
this.arrayBuffers[b]=!0;
b=new d(b,this);
b.onload=this.handlePreloadComplete;
b.load()
},create:function(b){
this.isPreloadStarted(b)||this.preload(b);
return new c(b,this)
},setVolume:function(b){
this.volume=
b;
this.updateVolume();
return!0
},updateVolume:function(){
var b=createjs.Sound.masterMute?0:this.volume;
b!=this.gainNode.gain.value&&(this.gainNode.gain.value=b)
},getVolume:function(){
return this.volume
},setMute:function(){
this.updateVolume();
return!0
},toString:function(){
return"[WebAudioPlugin]"
}
};
createjs.WebAudioPlugin=b;
c.prototype={
src:null,uniqueId:-1,playState:null,owner:null,offset:0,delay:0,volume:1,pan:0,duration:0,remainingLoops:0,delayTimeoutId:null,soundCompleteTimeout:null,panNode:null,
gainNode:null,sourceNode:null,muted:!1,paused:!1,startTime:0,addEventListener:null,removeEventListener:null,removeAllEventListeners:null,dispatchEvent:null,hasEventListener:null,_listeners:null,endedHandler:null,readyHandler:null,stalledHandler:null,onReady:null,onPlaySucceeded:null,onPlayInterrupted:null,onPlayFailed:null,onComplete:null,onLoop:null,sendEvent:function(b){
this.dispatchEvent({
target:this,type:b
})
},init:function(b,c){
this.owner=c;
this.src=b;
this.panNode=this.owner.context.createPanner();

this.gainNode=this.owner.context.createGainNode();
this.gainNode.connect(this.panNode);
this.owner.isPreloadComplete(this.src)&&(this.duration=1E3*this.owner.arrayBuffers[this.src].duration);
this.endedHandler=createjs.proxy(this.handleSoundComplete,this);
this.readyHandler=createjs.proxy(this.handleSoundReady,this);
this.stalledHandler=createjs.proxy(this.handleSoundStalled,this)
},cleanUp:function(){
this.sourceNode&&this.sourceNode.playbackState!=this.sourceNode.UNSCHEDULED_STATE&&(this.sourceNode.noteOff(0),
this.sourceNode=null);
0!=this.panNode.numberOfOutputs&&this.panNode.disconnect(0);
clearTimeout(this.delayTimeoutId);
clearTimeout(this.soundCompleteTimeout);
null!=window.createjs&&createjs.Sound.playFinished(this)
},interrupt:function(){
this.playState=createjs.Sound.PLAY_INTERRUPTED;
if(this.onPlayInterrupted)this.onPlayInterrupted(this);
this.sendEvent("interrupted");
this.cleanUp();
this.paused=!1
},handleSoundStalled:function(){
if(null!=this.onPlayFailed)this.onPlayFailed(this);
this.sendEvent("failed")
},
handleSoundReady:function(){
null!=window.createjs&&(this.offset>this.getDuration()?this.playFailed():(0>this.offset&&(this.offset=0),this.playState=createjs.Sound.PLAY_SUCCEEDED,this.paused=!1,this.panNode.connect(this.owner.gainNode),this.sourceNode=this.owner.context.createBufferSource(),this.sourceNode.buffer=this.owner.arrayBuffers[this.src],this.duration=1E3*this.owner.arrayBuffers[this.src].duration,this.sourceNode.connect(this.gainNode),this.soundCompleteTimeout=setTimeout(this.endedHandler,
1E3*(this.sourceNode.buffer.duration-this.offset)),this.startTime=this.owner.context.currentTime-this.offset,this.sourceNode.noteGrainOn(0,this.offset,this.sourceNode.buffer.duration-this.offset)))
},play:function(b,c,d,l,p,n){
this.cleanUp();
createjs.Sound.playInstance(this,b,c,d,l,p,n)
},beginPlaying:function(b,c,d,l){
if(null!=window.createjs&&this.src){
this.offset=b/1E3;
this.remainingLoops=c;
this.setVolume(d);
this.setPan(l);
if(this.owner.isPreloadComplete(this.src))return this.handleSoundReady(null),
this.onPlaySucceeded&&this.onPlaySucceeded(this),this.sendEvent("succeeded"),1;
this.playFailed()
}
},pause:function(){
return!this.paused&&this.playState==createjs.Sound.PLAY_SUCCEEDED?(this.paused=!0,this.offset=this.owner.context.currentTime-this.startTime,this.sourceNode.noteOff(0),0!=this.panNode.numberOfOutputs&&this.panNode.disconnect(),clearTimeout(this.delayTimeoutId),clearTimeout(this.soundCompleteTimeout),!0):!1
},resume:function(){
if(!this.paused)return!1;
this.handleSoundReady(null);
return!0
},
stop:function(){
this.playState=createjs.Sound.PLAY_FINISHED;
this.cleanUp();
this.offset=0;
return!0
},setVolume:function(b){
if(null==Number(b))return!1;
this.volume=Math.max(0,Math.min(1,b));
this.updateVolume();
return!0
},updateVolume:function(){
var b=this.muted?0:this.volume;
return b!=this.gainNode.gain.value?(this.gainNode.gain.value=b,!0):!1
},getVolume:function(){
return this.volume
},mute:function(b){
this.muted=b;
this.updateVolume();
return!0
},setMute:function(b){
if(null==b||void 0==b)return!1;
this.muted=
b;
this.updateVolume();
return!0
},getMute:function(){
return this.muted
},setPan:function(b){
if(this.owner.capabilities.panning)this.panNode.setPosition(b,0,-0.5),this.pan=b;
else return!1
},getPan:function(){
return this.pan
},getPosition:function(){
return 1E3*(this.paused||null==this.sourceNode?this.offset:this.owner.context.currentTime-this.startTime)
},setPosition:function(b){
this.offset=b/1E3;
this.sourceNode&&this.sourceNode.playbackState!=this.sourceNode.UNSCHEDULED_STATE&&(this.sourceNode.noteOff(0),
clearTimeout(this.soundCompleteTimeout));
!this.paused&&this.playState==createjs.Sound.PLAY_SUCCEEDED&&this.handleSoundReady(null);
return!0
},getDuration:function(){
return this.duration
},handleSoundComplete:function(){
this.offset=0;
if(0!=this.remainingLoops){
this.remainingLoops--;
this.handleSoundReady(null);
if(null!=this.onLoop)this.onLoop(this);
this.sendEvent("loop")
}else if(null!=window.createjs){
this.playState=createjs.Sound.PLAY_FINISHED;
if(null!=this.onComplete)this.onComplete(this);
this.sendEvent("complete");

this.cleanUp()
}
},playFailed:function(){
if(null!=window.createjs){
this.playState=createjs.Sound.PLAY_FAILED;
if(null!=this.onPlayFailed)this.onPlayFailed(this);
this.sendEvent("failed");
this.cleanUp()
}
},toString:function(){
return"[WebAudioPlugin SoundInstance]"
}
};
createjs.EventDispatcher.initialize(c.prototype);
d.prototype={
request:null,owner:null,progress:-1,src:null,result:null,onload:null,onprogress:null,onError:null,init:function(b,c){
this.src=b;
this.owner=c
},load:function(b){
null!=b&&(this.src=
b);
this.request=new XMLHttpRequest;
this.request.open("GET",this.src,!0);
this.request.responseType="arraybuffer";
this.request.onload=createjs.proxy(this.handleLoad,this);
this.request.onError=createjs.proxy(this.handleError,this);
this.request.onprogress=createjs.proxy(this.handleProgress,this);
this.request.send()
},handleProgress:function(b,c){
this.progress=b/c;
if(null!=this.onprogress)this.onprogress({
loaded:b,total:c,progress:this.progress
})
},handleLoad:function(){
b.context.decodeAudioData(this.request.response,
createjs.proxy(this.handleAudioDecoded,this),createjs.proxy(this.handleError,this))
},handleAudioDecoded:function(b){
this.progress=1;
this.result=b;
this.owner.addPreloadResults(this.src,this.result);
this.onload&&this.onload()
},handleError:function(b){
this.owner.removeFromPreload(this.src);
this.onerror&&this.onerror(b)
},toString:function(){
return"[WebAudioPlugin WebAudioLoader]"
}
}
})();
this.createjs=this.createjs||{

};

(function(){
function b(){
this.init()
}function c(b,c){
this.init(b,c)
}function d(b,c){
this.init(b,c)
}function e(b){
this.init(b)
}b.MAX_INSTANCES=30;
b.capabilities=null;
b.AUDIO_READY="canplaythrough";
b.AUDIO_ENDED="ended";
b.AUDIO_ERROR="error";
b.AUDIO_STALLED="stalled";
b.isSupported=function(){
if(createjs.Sound.BrowserDetect.isIOS)return!1;
b.generateCapabilities();
return null==b.tag||null==b.capabilities?!1:!0
};
b.generateCapabilities=function(){
if(null==b.capabilities){
var c=b.tag=document.createElement("audio");

if(null==c.canPlayType)return null;
b.capabilities={
panning:!0,volume:!0,tracks:-1
};
for(var d=createjs.Sound.SUPPORTED_EXTENSIONS,e=createjs.Sound.EXTENSION_MAP,p=0,n=d.length;
p<n;
p++){
var r=d[p],t=e[r]||r;
b.capabilities[r]="no"!=c.canPlayType("audio/"+r)&&""!=c.canPlayType("audio/"+r)||"no"!=c.canPlayType("audio/"+t)&&""!=c.canPlayType("audio/"+t)
}
}
};
b.prototype={
capabilities:null,audioSources:null,defaultNumChannels:2,init:function(){
this.capabilities=b.capabilities;
this.audioSources={

}
},register:function(b,
c){
this.audioSources[b]=!0;
for(var d=e.get(b),p=null,n=c||this.defaultNumChannels,r=0;
r<n;
r++)p=this.createTag(b),d.add(p);
return{
tag:p,numChannels:n
}
},createTag:function(b){
var c=document.createElement("audio");
c.autoplay=!1;
c.preload="none";
c.src=b;
return c
},create:function(b){
if(!this.isPreloadStarted(b)){
var d=e.get(b),l=this.createTag(b);
d.add(l);
this.preload(b,{
tag:l
})
}return new c(b,this)
},isPreloadStarted:function(b){
return null!=this.audioSources[b]
},preload:function(b,c){
this.audioSources[b]=
!0;
new d(b,c.tag)
},toString:function(){
return"[HTMLAudioPlugin]"
}
};
createjs.HTMLAudioPlugin=b;
c.prototype={
src:null,uniqueId:-1,playState:null,owner:null,loaded:!1,offset:0,delay:0,volume:1,pan:0,duration:0,remainingLoops:0,delayTimeoutId:null,tag:null,muted:!1,paused:!1,addEventListener:null,removeEventListener:null,removeAllEventListeners:null,dispatchEvent:null,hasEventListener:null,_listeners:null,onComplete:null,onLoop:null,onReady:null,onPlayFailed:null,onPlayInterrupted:null,onPlaySucceeded:null,
endedHandler:null,readyHandler:null,stalledHandler:null,init:function(b,c){
this.src=b;
this.owner=c;
this.endedHandler=createjs.proxy(this.handleSoundComplete,this);
this.readyHandler=createjs.proxy(this.handleSoundReady,this);
this.stalledHandler=createjs.proxy(this.handleSoundStalled,this)
},sendEvent:function(b){
this.dispatchEvent({
target:this,type:b
})
},cleanUp:function(){
var b=this.tag;
if(null!=b){
b.pause();
try{
b.currentTime=0
}catch(c){

}b.removeEventListener(createjs.HTMLAudioPlugin.AUDIO_ENDED,this.endedHandler,
!1);
b.removeEventListener(createjs.HTMLAudioPlugin.AUDIO_READY,this.readyHandler,!1);
e.setInstance(this.src,b);
this.tag=null
}clearTimeout(this.delayTimeoutId);
null!=window.createjs&&createjs.Sound.playFinished(this)
},interrupt:function(){
if(null!=this.tag){
this.playState=createjs.Sound.PLAY_INTERRUPTED;
if(this.onPlayInterrupted)this.onPlayInterrupted(this);
this.sendEvent("interrupted");
this.cleanUp();
this.paused=!1
}
},play:function(b,c,d,e,n,r){
this.cleanUp();
createjs.Sound.playInstance(this,b,c,d,
e,n,r)
},beginPlaying:function(b,c,d){
if(null==window.createjs)return-1;
var p=this.tag=e.getInstance(this.src);
if(null==p)return this.playFailed(),-1;
this.duration=1E3*this.tag.duration;
p.addEventListener(createjs.HTMLAudioPlugin.AUDIO_ENDED,this.endedHandler,!1);
this.offset=b;
this.volume=d;
this.updateVolume();
this.remainingLoops=c;
4!==p.readyState?(p.addEventListener(createjs.HTMLAudioPlugin.AUDIO_READY,this.readyHandler,!1),p.addEventListener(createjs.HTMLAudioPlugin.AUDIO_STALLED,this.stalledHandler,
!1),p.load()):this.handleSoundReady(null);
this.onPlaySucceeded&&this.onPlaySucceeded(this);
this.sendEvent("succeeded");
return 1
},handleSoundStalled:function(){
if(null!=this.onPlayFailed)this.onPlayFailed(this);
this.sendEvent("failed");
this.cleanUp()
},handleSoundReady:function(){
null!=window.createjs&&(this.playState=createjs.Sound.PLAY_SUCCEEDED,this.paused=!1,this.tag.removeEventListener(createjs.HTMLAudioPlugin.AUDIO_READY,this.readyHandler,!1),this.offset>=this.getDuration()?this.playFailed():
(0<this.offset&&(this.tag.currentTime=0.0010*this.offset),-1==this.remainingLoops&&(this.tag.loop=!0),this.tag.play()))
},pause:function(){
return!this.paused&&this.playState==createjs.Sound.PLAY_SUCCEEDED&&null!=this.tag?(this.paused=!0,this.tag.pause(),clearTimeout(this.delayTimeoutId),!0):!1
},resume:function(){
if(!this.paused||null==this.tag)return!1;
this.paused=!1;
this.tag.play();
return!0
},stop:function(){
this.offset=0;
this.pause();
this.playState=createjs.Sound.PLAY_FINISHED;
this.cleanUp();
return!0
},
setMasterVolume:function(){
this.updateVolume();
return!0
},setVolume:function(b){
if(null==Number(b))return!1;
this.volume=Math.max(0,Math.min(1,b));
this.updateVolume();
return!0
},updateVolume:function(){
if(null!=this.tag){
var b=this.muted||createjs.Sound.masterMute?0:this.volume*createjs.Sound.masterVolume;
b!=this.tag.volume&&(this.tag.volume=b);
return!0
}return!1
},getVolume:function(){
return this.volume
},mute:function(b){
this.muted=b;
this.updateVolume();
return!0
},setMasterMute:function(){
this.updateVolume();

return!0
},setMute:function(b){
if(null==b||void 0==b)return!1;
this.muted=b;
this.updateVolume();
return!0
},getMute:function(){
return this.muted
},setPan:function(){
return!1
},getPan:function(){
return 0
},getPosition:function(){
return null==this.tag?this.offset:1E3*this.tag.currentTime
},setPosition:function(b){
if(null==this.tag)this.offset=b;
else try{
this.tag.currentTime=0.0010*b
}catch(c){
return!1
}return!0
},getDuration:function(){
return this.duration
},handleSoundComplete:function(){
this.offset=0;
if(0!=this.remainingLoops){
this.remainingLoops--;

this.tag.play();
if(null!=this.onLoop)this.onLoop(this);
this.sendEvent("loop")
}else if(null!=window.createjs){
this.playState=createjs.Sound.PLAY_FINISHED;
if(null!=this.onComplete)this.onComplete(this);
this.sendEvent("complete");
this.cleanUp()
}
},playFailed:function(){
if(null!=window.createjs){
this.playState=createjs.Sound.PLAY_FAILED;
if(null!=this.onPlayFailed)this.onPlayFailed(this);
this.sendEvent("failed");
this.cleanUp()
}
},toString:function(){
return"[HTMLAudioPlugin SoundInstance]"
}
};
createjs.EventDispatcher.initialize(c.prototype);

d.prototype={
src:null,tag:null,preloadTimer:null,loadedHandler:null,init:function(b,c){
this.src=b;
this.tag=c;
this.preloadTimer=setInterval(createjs.proxy(this.preloadTick,this),200);
this.loadedHandler=createjs.proxy(this.sendLoadedEvent,this);
this.tag.addEventListener&&this.tag.addEventListener("canplaythrough",this.loadedHandler);
this.tag.onreadystatechange=createjs.proxy(this.sendLoadedEvent,this);
this.tag.preload="auto";
this.tag.src=b;
this.tag.load()
},preloadTick:function(){
var b=this.tag.buffered,
c=this.tag.duration;
0<b.length&&b.end(0)>=c-1&&this.handleTagLoaded()
},handleTagLoaded:function(){
clearInterval(this.preloadTimer)
},sendLoadedEvent:function(){
this.tag.removeEventListener&&this.tag.removeEventListener("canplaythrough",this.loadedHandler);
this.tag.onreadystatechange=null;
createjs.Sound.sendLoadComplete(this.src)
},toString:function(){
return"[HTMLAudioPlugin HTMLAudioLoader]"
}
};
e.tags={

};
e.get=function(b){
var c=e.tags[b];
null==c&&(c=e.tags[b]=new e(b));
return c
};
e.getInstance=function(b){
b=
e.tags[b];
return null==b?null:b.get()
};
e.setInstance=function(b,c){
var d=e.tags[b];
return null==d?null:d.set(c)
};
e.prototype={
src:null,length:0,available:0,tags:null,init:function(b){
this.src=b;
this.tags=[]
},add:function(b){
this.tags.push(b);
this.length++;
this.available++
},get:function(){
if(0==this.tags.length)return null;
this.available=this.tags.length;
var b=this.tags.pop();
null==b.parentNode&&document.body.appendChild(b);
return b
},set:function(b){
-1==this.tags.indexOf(b)&&this.tags.push(b);
this.available=
this.tags.length
},toString:function(){
return"[HTMLAudioPlugin TagPool]"
}
}
})();

try{
var manifest=[{
src:"media/audio/play/static.ogg|media/audio/play/static.mp3",id:"static"
},{
src:"media/audio/opening/opening.ogg|media/audio/opening/opening.mp3",id:"opening"
},{
src:"media/audio/opening/kittyopening.ogg|media/audio/opening/kittyopening.mp3",id:"kittyopening"
},{
src:"media/audio/start.ogg|media/audio/start.mp3",id:"start"
},{
src:"media/audio/game/Crrect_answer3.ogg|media/audio/game/Crrect_answer3.mp3",id:"correct-answer"
},{
src:"media/audio/game/knock_wood_amp.ogg|media/audio/game/knock_wood_amp.mp3",
id:"wrong-answer"
},{
src:"media/audio/game/calendar_low.ogg|media/audio/game/calendar_low.mp3",id:"tween"
},{
src:"media/audio/game/released.ogg|media/audio/game/released.mp3",id:"released"
},{
src:"media/audio/game/suitcase_close.ogg|media/audio/game/suitcase_close.mp3",id:"suitcase-close"
}];
createjs.Sound.registerPlugins([createjs.HTMLAudioPlugin,createjs.WebAudioPlugin]);
createjs.Sound.registerManifest(manifest)
}catch(err$$6){
console.log("soundjs"+err$$6)
}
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
var e=1,f=
{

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
},b.ig.clearAnimation=function(c){
b.clearInterval(c)
};
var j=!1,l=/xyz/.test(function(){
xyz
})?/\bparent\b/:/.*/;
b.ig.Class=function(){

};
var p=function(b){
var c=this.prototype,d={

},e;
for(e in b)"function"==typeof b[e]&&"function"==typeof c[e]&&
l.test(b[e])?(d[e]=c[e],c[e]=function(b,c){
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
var b=this.staticInstantiate.apply(this,arguments);
if(b)return b
}for(var c in this)"object"==typeof this[c]&&(this[c]=ig.copy(this[c]));
this.init&&this.init.apply(this,arguments)
}return this
}var e=this.prototype;
j=!0;
var f=new this;
j=!1;
for(var s in c)f[s]=
"function"==typeof c[s]&&"function"==typeof e[s]&&l.test(c[s])?function(b,c){
return function(){
var d=this.parent;
this.parent=e[b];
var f=c.apply(this,arguments);
this.parent=d;
return f
}
}(s,c[s]):c[s];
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
for(var j=f.getContext("2d"),l=j.getImageData(0,0,c,d),p=0;
p<d;
p++)for(var n=0;
n<c;
n++){
var r=4*(Math.floor(p/b)*this.width+Math.floor(n/b)),t=4*(p*c+n);
l.data[t]=e.data[r];
l.data[t+1]=e.data[r+1];
l.data[t+2]=e.data[r+2];
l.data[t+3]=e.data[r+3]
}j.putImageData(l,0,0);
this.data=
f
},draw:function(b,c,d,e,f,j){
if(this.loaded){
var l=ig.system.scale;
f=(f?f:this.width)*l;
j=(j?j:this.height)*l;
ig.system.context.drawImage(this.data,d?d*l:0,e?e*l:0,f,j,ig.system.getDrawPos(b),ig.system.getDrawPos(c),f,j);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,e,f,j,l){
f=f?f:e;
if(this.loaded&&!(e>this.width||f>this.height)){
var p=ig.system.scale,n=Math.floor(e*p),r=Math.floor(f*p),t=j?-1:1,q=l?-1:1;
if(j||l)ig.system.context.save(),ig.system.context.scale(t,q);
ig.system.context.drawImage(this.data,
Math.floor(d*e)%this.width*p,Math.floor(d*e/this.width)*f*p,n,r,ig.system.getDrawPos(b)*t-(j?n:0),ig.system.getDrawPos(c)*q-(l?r:0),n,r);
(j||l)&&ig.system.context.restore();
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
ig.system.canvas.addEventListener("touchstart",this.keydown.bind(this),
!1);
ig.system.canvas.addEventListener("touchend",this.keyup.bind(this),!1);
ig.system.canvas.addEventListener("touchmove",this.mousemove.bind(this),!1)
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
var c=b.pageX,f=b.pageY;
b.touches&&(c=b.touches[0].clientX,f=b.touches[0].clientY);
this.mouse.x=(c-d)/ig.system.scale;
this.mouse.y=(f-e)/ig.system.scale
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
ig.main=function(b,c,d,e,f,j,l){
ig.system=new ig.System(b,d,e,f,j||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
(new (l||ig.Loader)(c,ig.resources)).load()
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
},trace:function(b,c,f,j,l,p){
var n={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},r=Math.ceil(Math.max(Math.abs(f),Math.abs(j))/this.tilesize);
if(1<r)for(var t=f/r,q=j/r,s=0;
s<r&&(t||q)&&!(this._traceStep(n,
b,c,t,q,l,p,f,j,s),b=n.pos.x,c=n.pos.y,n.collision.x&&(f=t=0),n.collision.y&&(j=q=0),n.collision.slope);
s++);
else this._traceStep(n,b,c,f,j,l,p,f,j,0);
return n
},_traceStep:function(b,c,f,j,l,p,n,r,t,q){
b.pos.x+=j;
b.pos.y+=l;
var s=0;
if(j){
var x=0<j?p:0,K=0>j?this.tilesize:0,s=Math.max(Math.floor(f/this.tilesize),0),I=Math.min(Math.ceil((f+n)/this.tilesize),this.height);
j=Math.floor((b.pos.x+x)/this.tilesize);
var F=Math.floor((c+x)/this.tilesize);
if(0<q||j==F||0>F||F>=this.width)F=-1;
if(0<=j&&j<this.width)for(var A=
s;
A<I&&!(-1!=F&&(s=this.data[A][F],1<s&&s<=this.lastSlope&&this._checkTileDef(b,s,c,f,r,t,p,n,F,A)));
A++)if(s=this.data[A][j],1==s||s>this.lastSlope||1<s&&this._checkTileDef(b,s,c,f,r,t,p,n,j,A)){
if(1<s&&s<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=s;
c=b.pos.x=j*this.tilesize-x+K;
r=0;
break
}
}if(l){
x=0<l?n:0;
l=0>l?this.tilesize:0;
s=Math.max(Math.floor(b.pos.x/this.tilesize),0);
K=Math.min(Math.ceil((b.pos.x+p)/this.tilesize),this.width);
A=Math.floor((b.pos.y+x)/this.tilesize);

I=Math.floor((f+x)/this.tilesize);
if(0<q||A==I||0>I||I>=this.height)I=-1;
if(0<=A&&A<this.height)for(j=s;
j<K&&!(-1!=I&&(s=this.data[I][j],1<s&&s<=this.lastSlope&&this._checkTileDef(b,s,c,f,r,t,p,n,j,I)));
j++)if(s=this.data[A][j],1==s||s>this.lastSlope||1<s&&this._checkTileDef(b,s,c,f,r,t,p,n,j,A)){
if(1<s&&s<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=s;
b.pos.y=A*this.tilesize-x+l;
break
}
}
},_checkTileDef:function(b,c,f,j,l,p,n,r,t,q){
var s=this.tiledef[c];
if(!s)return!1;
c=(s[2]-
s[0])*this.tilesize;
var x=(s[3]-s[1])*this.tilesize,K=s[4];
n=f+l+(0>x?n:0)-(t+s[0])*this.tilesize;
r=j+p+(0<c?r:0)-(q+s[1])*this.tilesize;
if(0<c*r-x*n){
if(0>l*-x+p*c)return K;
t=Math.sqrt(c*c+x*x);
q=x/t;
t=-c/t;
var I=n*q+r*t,s=q*I,I=t*I;
if(s*s+I*I>=l*l+p*p)return K||0.5>c*(r-p)-x*(n-l);
b.pos.x=f+l-s;
b.pos.y=j+p-I;
b.collision.slope={
x:c,y:x,nx:q,ny:t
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
var f=d/this.tilesize/ig.system.scale+1,j=e/this.tilesize/ig.system.scale+1,l=b*this.chunkSize/ig.system.scale%this.tilesize,p=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var n=ig.$new("canvas");
n.width=d;
n.height=e;
d=ig.system.context;
ig.system.context=n.getContext("2d");
for(e=0;
e<f;
e++)for(var r=0;
r<j;
r++)if(e+b<this.width&&r+c<this.height){
var t=this.data[r+c][e+b];

t&&this.tiles.drawTile(e*this.tilesize-l,r*this.tilesize-p,t-1,this.tilesize)
}ig.system.context=d;
return n
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
this.repeat&&(b%=this.width*this.tilesize*ig.system.scale,c%=this.height*this.tilesize*ig.system.scale);
var d=Math.max(Math.floor(b/
this.chunkSize),0),e=Math.max(Math.floor(c/this.chunkSize),0),f=Math.ceil((b+ig.system.realWidth)/this.chunkSize),j=Math.ceil((c+ig.system.realHeight)/this.chunkSize),l=this.preRenderedChunks[0].length,p=this.preRenderedChunks.length;
this.repeat||(f=Math.min(f,l),j=Math.min(j,p));
for(var n=0;
e<j;
e++){
for(var r=0,t=d;
t<f;
t++){
var q=this.preRenderedChunks[e%p][t%l],s=-b+t*this.chunkSize-r,x=-c+e*this.chunkSize-n;
ig.system.context.drawImage(q,s,x);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle=
"#f0f",ig.system.context.strokeRect(s,x,this.chunkSize,this.chunkSize));
this.repeat&&q.width<this.chunkSize&&s+q.width<ig.system.realWidth&&(r=this.chunkSize-q.width,f++)
}this.repeat&&q.height<this.chunkSize&&x+q.height<ig.system.realHeight&&(n=this.chunkSize-q.height,j++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),e=(this.scroll.y/this.tilesize).toInt(),f=this.scroll.x%this.tilesize,j=this.scroll.y%this.tilesize,l=-f-this.tilesize,f=ig.system.width+this.tilesize-
f,p=ig.system.height+this.tilesize-j,n=-1,j=-j-this.tilesize;
j<p;
n++,j+=this.tilesize){
var r=n+e;
if(r>=this.height||0>r){
if(!this.repeat)continue;
r=0<r?r%this.height:(r+1)%this.height+this.height-1
}for(var t=-1,q=l;
q<f;
t++,q+=this.tilesize){
b=t+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=0<b?b%this.width:(b+1)%this.width+this.width-1
}if(b=this.data[r][b])(c=this.anims[b-1])?c.draw(q,j):this.tiles.drawTile(q,j,b-1,this.tilesize)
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

},f=Math.floor(d.pos.y/this.cellSize),j=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,l=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,p=Math.floor(d.pos.x/this.cellSize);
p<j;
p++)for(var n=f;
n<l;
n++)if(b[p])if(b[p][n]){
for(var r=b[p][n],t=0;
t<r.length;
t++)d.touches(r[t])&&!e[r[t].id]&&(e[r[t].id]=!0,ig.Entity.checkPair(d,r[t]));
r.push(d)
}else b[p][n]=[d];
else b[p]={

},b[p][n]=[d]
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
j=f.getContext("2d"),l=c.tiles.width*e,p=c.tiles.height*e,n=l/c.tilesize;
j.drawImage(c.tiles.data,0,0,l,p,0,0,n,p/c.tilesize);
j=ig.$new("canvas");
j.width=c.width*e;
j.height=c.height*e;
var r=j.getContext("2d");
ig.game.clearColor&&(r.fillStyle=ig.game.clearColor,r.fillRect(0,0,l,p));
for(p=l=0;
p<c.width;
p++)for(var t=0;
t<c.height;
t++)(l=c.data[t][p])&&r.drawImage(f,Math.floor((l-1)*e%n),Math.floor((l-1)*e/n)*e,e,e,p*e,t*e,e,e);
f=ig.$new("div");
f.className="ig_debug_map_container";
f.style.width=c.width*
e+"px";
f.style.height=c.height*e+"px";
n=ig.$new("div");
n.className="ig_debug_map_screen";
n.style.width=ig.system.width/c.tilesize*e-2+"px";
n.style.height=ig.system.height/c.tilesize*e-2+"px";
this.mapScreens[d]=n;
f.appendChild(j);
f.appendChild(n);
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
splash:new ig.Image("media/graphics/splash/splash.jpg"),brainGrey:new ig.Image("media/graphics/splash/brain_grey.png"),brainYellow:new ig.Image("media/graphics/splash/brain_yellow.png"),init:function(b,c){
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
this.splash.draw(0,0);
this.brainGrey.draw(147,344);
if(0!=this.brainGrey.width){
var b=this.brainYellow.height*this._drawStatus;
0>b&&(b=0.1);
ig.system.context.drawImage(this.brainYellow.data,0,this.brainYellow.height-b,this.brainYellow.width,b,147,344+(this.brainYellow.height-b),this.brainYellow.width,b)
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
var f={

},j={

},l={

},p=0,n=!1,r=!1,t=!1;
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
t=b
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
r=!0;
n=new ig.Timer;
for(var d in c)this.initEnd(d,c,j);
for(d in j)this.initStart(d,j,b,f),this.initDelta(d,l,b,j)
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
if(!r)return!1;
if(this.delay){
if(n.delta()<this.delay)return;
this.delay=0;
n.reset()
}if(this.paused||this.complete)return!1;
var c=(n.delta()+p)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in l)this.propUpdate(property,b,f,l,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
t&&t.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in f)this.propSet(property,f,b);
p=0;
n.reset();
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
for(property in j)this.initDelta(property,l,b,j);
p=0;
n.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
p+=n.delta()
};
this.resume=function(){
this.paused=
!1;
n.reset()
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
resources:["media/audio/game/bgm.mp3","media/audio/game/bgm.ogg"],autoplay:"music",spritemap:{
music:{
start:0,end:24,loop:!0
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
c,d,e){
var f=ig.$new("div");
f.id=b;
document.body.appendChild(f);
$("#"+f.id).css("float","left");
$("#"+f.id).css("position","absolute");
if(ig.ua.mobile){
var j=window.innerHeight/mobileHeight,l=window.innerWidth/mobileWidth;
$("#"+f.id).css("left",this.pos.x*l);
$("#"+f.id).css("top",this.pos.y*j);
$("#"+f.id).css("width",this.size.x*l);
$("#"+f.id).css("height",this.size.y*j)
}else j=w/2-destW/2,l=h/2-destH/2,console.log(j,l),$("#"+f.id).css("left",j+this.pos.x*multiplier),$("#"+f.id).css("top",l+this.pos.y*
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
var j=window.innerHeight/mobileHeight,l=window.innerWidth/mobileWidth;

$("#"+f.id).css("left",this.pos.x*l);
$("#"+f.id).css("top",this.pos.y*j);
$("#"+f.id).css("width",this.size.x*l);
$("#"+f.id).css("height",this.size.y*j)
}else j=w/2-destW/2,l=h/2-destH/2,console.log(j,l),$("#"+f.id).css("left",j+this.pos.x*multiplier),$("#"+f.id).css("top",l+this.pos.y*multiplier),$("#"+f.id).css("width",this.size.x*multiplier),$("#"+f.id).css("height",this.size.y*multiplier);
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
var f=ig.$new("div");
f.id=b;
document.body.appendChild(f);
$("#"+f.id).css("float","left");
$("#"+f.id).css("position","absolute");
if(ig.ua.mobile){
var j=window.innerHeight/mobileHeight,l=window.innerWidth/mobileWidth;
$("#"+f.id).css("left",this.pos.x*l);
$("#"+f.id).css("top",this.pos.y*j);
$("#"+f.id).css("width",this.size.x*l);
$("#"+f.id).css("height",this.size.y*j)
}else j=document.getElementById("game").offsetLeft,
l=document.getElementById("game").offsetTop,$("#"+f.id).css("left",j+this.pos.x*multiplier),$("#"+f.id).css("top",l+this.pos.y*multiplier),$("#"+f.id).css("width",this.size.x*multiplier),$("#"+f.id).css("height",this.size.y*multiplier);
e?$("#"+f.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+f.id).html("<a href='"+c+"'><img style='width:100%;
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
createjs.Sound.play("opening")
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

this.nextLevelTimer&&0<this.nextLevelTimer.delta()&&(this.nextLevelTimer=null,ig.game.playBackgroundMusic(),ig.game.director.nextLevel(),ig.system.context.globalAlpha=1)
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
f+=1)b.lineTo(0+800*Math.cos(2*f*Math.PI/48),0+800*Math.sin(2*f*Math.PI/48)),e++,2==e&&(e=0,b.lineTo(0,
0));
b.translate(-c,-d);
c=b.createRadialGradient(c,d,100,c,d,250);
c.addColorStop(0,"rgba(255,255,255,0.1)");
c.addColorStop(1,"rgba(0,0,0,0)");
b.fillStyle=c;
b.fill();
b.restore()
}this.shieldImage.drawTile(ig.system.width/2-91,0-(768-ig.system.height)/2,this.shieldAnim,182,768);
this.moveTimer&&(this.mIconImage.drawTile(ig.system.width/2-96,ig.system.height/2-70,this.mIconAnim,166,160),this.titleImage.drawTile(ig.system.width/2-204,ig.system.height/2+100,this.titleAnim,409,76));
ig.system.context.globalAlpha=
1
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
createjs.Sound.play("kittyopening")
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
null,ig.game.playBackgroundMusic(),ig.game.director.nextLevel(),ig.system.context.globalAlpha=1)
},drawKittyOpening:function(){
var b=ig.system.context.createLinearGradient(0,0,0,ig.system.height);
b.addColorStop(0,"#ffed94");
b.addColorStop(1,"#ffcd85");
ig.system.context.fillStyle=b;
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
this.kittyImage.drawTile(ig.system.width/2-this.kittyImage.width/8,ig.system.height/2-this.kittyImage.height/4,this.kittyAnim,218,325);
this.kittyTitleImage.drawTile(ig.system.width/
2-this.kittyTitleImage.width/2,ig.system.height/2+this.kittyImage.height/4+10,this.kittyAnim,380,37);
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
},createClickableOutboundLayer:function(b,c,d,e){
var f=ig.$new("div");
f.id=b;
document.body.appendChild(f);
$("#"+f.id).css("float","left");
$("#"+f.id).css("width",this.size.x*multiplier);
$("#"+f.id).css("height",this.size.y*multiplier);
$("#"+f.id).css("position","absolute");
var j=w/2-destW/2,l=h/2-destH/2;

w==mobileWidth?($("#"+f.id).css("left",this.pos.x),$("#"+f.id).css("top",this.pos.y)):($("#"+f.id).css("left",j+this.pos.x*multiplier),$("#"+f.id).css("top",l+this.pos.y*multiplier));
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
type:"EntityOpeningKitty",x:560,y:288
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.screen").requires("impact.entity").defines(function(){
EntityScreen=ig.Entity.extend({
size:{
x:48,y:48
},zIndex:0,init:function(b,c,d){
this.parent(b,c,d)
},getTodaysDate:function(){
this.date=new Date;
return this.date.getDate()+":"+(this.date.getMonth()+1)+":"+this.date.getFullYear()
},checkObjectForNull:function(b){
return null==b||void 0==b?!0:!1
}
})
});
ig.baked=!0;

ig.module("game.entities.how-to-play.play-tutorial").requires("impact.entity").defines(function(){
EntityPlayTutorial=ig.Entity.extend({
ignorePause:!0,zIndex:5,init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.targetScale>this.initialScale?this.currentScale<this.targetScale&&(this.currentScale+=this.scaleIncrements):this.currentScale>this.targetScale&&(this.currentScale-=this.scaleIncrements);
this.checkScale();
this.parent()
},checkScale:function(){
this.scaleAxis.yAxis&&this.scaleAxis.xAxis?
this.setScale(this.currentScale,this.currentScale):this.scaleAxis.yAxis?this.setScale(1,this.currentScale):this.scaleAxis.xAxis?this.setScale(this.currentScale,1):this.setScale(this.currentScale,this.currentScale)
},checkOverlapWithPointer:function(){
if(ig.ua.mobile)var b=ig.input.mouse.x/widthRatio+ig.game.screen.x,c=ig.input.mouse.y/heightRatio+ig.game.screen.y;
else b=ig.input.mouse.x/multiplier+ig.game.screen.x,c=ig.input.mouse.y/multiplier+ig.game.screen.y;
return b>this.pos.x+this.size.x||b<this.pos.x||
c>this.pos.y+this.size.y||c<this.pos.y?!1:!0
},checkClickOnPause:function(){
ig.game.paused&&this.checkOverlapWithPointer()&&(ig.input.pressed("click")?this.click=!0:ig.input.released("click")?(this.click=!1,this.released()):this.click=!1)
},released:function(){
this.currentAnim.alpha=1
}
})
});
ig.baked=!0;

ig.module("game.entities.how-to-play.tutorial").requires("game.entities.how-to-play.play-tutorial").defines(function(){
EntityTutorial=EntityPlayTutorial.extend({
size:{
x:480,y:514
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/howToPlay/how_to_play.png",392,514),offset:{
x:-44,y:0
},initialScale:0,targetScale:0.9,scaleIncrements:0.1,scaleAxis:{
xAxis:!0,yAxis:!0
},name:"tutorial",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[d.animNumber]);
this.currentScale=
this.initialScale
},update:function(){
this.checkClickOnPause();
this.parent()
},clicked:function(){
this.click=!0
}
})
});
ig.baked=!0;

ig.module("game.entities.how-to-play.paging").requires("game.entities.how-to-play.play-tutorial").defines(function(){
EntityPaging=EntityPlayTutorial.extend({
size:{
x:36,y:8
},animSheet:new ig.AnimationSheet("media/graphics/sprites/howToPlay/paging.png",36,8),page1:!1,page2:!1,page3:!1,name:"paging",scaleAxis:{
xAxis:!1,yAxis:!1
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("pageOne",1,[0]);
this.addAnim("pageTwo",1,[1]);
this.addAnim("pageThree",1,[2])
},update:function(){
this.changeAnim();
this.parent()
},
changeAnim:function(){
this.page1?this.currentAnim=this.anims.pageOne.rewind():this.page2?this.currentAnim=this.anims.pageTwo.rewind():this.page3&&(this.currentAnim=this.anims.pageThree.rewind())
}
})
});
ig.baked=!0;

ig.module("game.entities.how-to-play.play-button").requires("game.entities.how-to-play.play-tutorial").defines(function(){
EntityPlayButton=EntityPlayTutorial.extend({
size:{
x:392,y:75
},type:ig.Entity.TYPE.B,click:!1,name:"play button",animSheet:new ig.AnimationSheet("media/graphics/sprites/howToPlay/how_to_play_buttons.png",392,75),initialScale:0,targetScale:0.9,scaleIncrements:0.1,name:"playButton",scaleAxis:{
xAxis:!1,yAxis:!0
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentScale=
this.initialScale
},update:function(){
this.click?this.currentAnim.alpha=0.5:this.currentAnim=this.anims.idle.rewind();
this.parent()
},clicked:function(){
this.click=!0
}
})
});
ig.baked=!0;

ig.module("game.entities.how-to-play.tap-to-continue").requires("game.entities.how-to-play.play-tutorial").defines(function(){
EntityTapToContinue=EntityPlayTutorial.extend({
size:{
x:480,y:514
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/howToPlay/tap_to_continue.png",392,514),offset:{
x:-44,y:0
},initialScale:0,targetScale:0.9,scaleIncrements:0.1,scaleAxis:{
xAxis:!0,yAxis:!0
},name:"Tap to continue",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentScale=
this.initialScale
},update:function(){
this.checkClickOnPause();
this.parent()
},clicked:function(){
this.click=!0
}
})
});
ig.baked=!0;

ig.module("game.entities.how-to-play.back-button").requires("game.entities.how-to-play.play-tutorial").defines(function(){
EntityBackButton=EntityPlayTutorial.extend({
size:{
x:392,y:75
},type:ig.Entity.TYPE.B,click:!1,name:"back button",animSheet:new ig.AnimationSheet("media/graphics/sprites/howToPlay/how_to_play_buttons.png",392,75),initialScale:0,targetScale:0.9,scaleUp:!0,scaleIncrements:0.1,scaleAxis:{
xAxis:!1,yAxis:!0
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[1]);
this.currentScale=
this.initialScale
},update:function(){
this.click?this.currentAnim.alpha=0.5:this.currentAnim=this.anims.idle.rewind();
this.checkClickOnPause();
this.parent()
},clicked:function(){
this.click=!0
}
})
});
ig.baked=!0;

ig.module("game.entities.screen-how-to-play").requires("game.entities.screen","game.entities.how-to-play.tutorial","game.entities.how-to-play.paging","game.entities.how-to-play.play-button","game.entities.how-to-play.tap-to-continue","game.entities.how-to-play.back-button").defines(function(){
EntityScreenHowToPlay=EntityScreen.extend({
spawnPositions:{
tutorialX:0,tutorialY:35,pagingX:231,pagingY:515,playButtonX:47,playButtonY:558,nextIndicatorX:430,nextIndicatorY:250
},_maxClicks:1,_tapToContinueClicks:0,
_tute1Clicks:0,_tute2Clicks:0,_tute3Clicks:0,goTute3:!0,ignorePause:!0,type:ig.Entity.TYPE.B,tweenTime:0.3,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||this.spawnHowToPlayEntities()
},update:function(){
3!==ig.game.director.currentLevel?this.checkPageClick():this.checkPageClickGame();
!this.checkObjectForNull(this.tuteBackButton)&&this.tuteBackButton.click&&ig.game.director.jumpTo(LevelHomeMenu);
this.parent()
},checkPageClickGame:function(){
this.checkObjectForNull(this.paging)&&(this.paging=
ig.game.spawnEntity(EntityPaging,this.spawnPositions.pagingX,this.spawnPositions.pagingY));
this.tweenPage1();
this.tweenPage2();
this.tweenPage3();
this.spawnBackPlayButton()
},checkPageClick:function(){
!this.checkObjectForNull(this.tapToContinueSplash)&&this.tapToContinueSplash.click&&this._tapToContinueClicks<this._maxClicks&&(this._tapToContinueClicks++,this._tute1Clicks++,this._tute2Clicks++,this._tute3Clicks++,this.tutorialPageOne.tween({
pos:{
x:this.tutorialPageOne.pos.x-480
}
},this.tweenTime,{
onComplete:function(){

}.bind(this),
easing:ig.Tween.Easing.Cubic.EaseOut
}).start(),this.tutorialPageTwo.tween({
pos:{
x:this.tutorialPageTwo.pos.x-480
}
},this.tweenTime,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start(),this.tutorialPageThree.tween({
pos:{
x:this.tutorialPageThree.pos.x-480
}
},this.tweenTime,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start(),this.tapToContinueSplash.tween({
pos:{
x:this.tapToContinueSplash.pos.x-480
}
},this.tweenTime,{
onComplete:function(){
this._tute3Clicks=
this._tute2Clicks=this._tute1Clicks=0;
this.tapToContinueSplash.kill()
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start(),this.checkObjectForNull(this.paging)&&(this.paging=ig.game.spawnEntity(EntityPaging,this.spawnPositions.pagingX,this.spawnPositions.pagingY)));
this.checkObjectForNull(this.tapToContinueSplash)&&this.checkObjectForNull(this.paging)&&(this.paging=ig.game.spawnEntity(EntityPaging,this.spawnPositions.pagingX,this.spawnPositions.pagingY));
this.tweenPage1();
this.tweenPage2();

this.tweenPage3();
this.spawnBackPlayButton()
},tweenPage1:function(){
this.tutorialPageOne.click&&this._tute1Clicks<this._maxClicks&&(this._tute1Clicks++,this._tute2Clicks++,this._tute3Clicks++,this.tutorialPageOne.tween({
pos:{
x:this.tutorialPageOne.pos.x-480
}
},this.tweenTime,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start(),this.tutorialPageTwo.tween({
pos:{
x:this.tutorialPageTwo.pos.x-480
}
},this.tweenTime,{
onComplete:function(){
this._tute2Clicks=0
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start(),
this.tutorialPageThree.tween({
pos:{
x:this.tutorialPageThree.pos.x-480
}
},this.tweenTime,{
onComplete:function(){
this._tute3Clicks=0
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start(),this.paging.page3=!1,this.paging.page2=!0,this.paging.page1=!1,this.tutorialPageOne.click=!1)
},tweenPage2:function(){
this.tutorialPageTwo.click&&this._tute2Clicks<this._maxClicks&&(this._tute1Clicks++,this._tute2Clicks++,this._tute3Clicks++,this.tutorialPageOne.tween({
pos:{
x:this.tutorialPageOne.pos.x-480
}
},this.tweenTime,
{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start(),this.tutorialPageTwo.tween({
pos:{
x:this.tutorialPageTwo.pos.x-480
}
},this.tweenTime,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start(),this.tutorialPageThree.tween({
pos:{
x:this.tutorialPageThree.pos.x-480
}
},this.tweenTime,{
onComplete:function(){
this._tute3Clicks=0
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start(),this.paging.page3=!0,this.paging.page2=!1,this.paging.page1=!1)
},
tweenPage3:function(){
this.tutorialPageThree.click&&this._tute3Clicks<this._maxClicks&&(this._tute1Clicks++,this._tute2Clicks++,this._tute3Clicks++,this.tutorialPageOne.tween({
pos:{
x:this.tutorialPageOne.pos.x+960
}
},this.tweenTime,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start(),this.tutorialPageTwo.tween({
pos:{
x:this.tutorialPageTwo.pos.x+960
}
},this.tweenTime,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start(),this.tutorialPageThree.tween({
pos:{
x:this.tutorialPageThree.pos.x+
960
}
},this.tweenTime,{
onComplete:function(){
this._tute3Clicks=this._tute2Clicks=this._tute1Clicks=0
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start(),this.tutorialPageOne.click=!1,this.tutorialPageTwo.click=!1,this.tutorialPageThree.click=!1,this.paging.page3=!1,this.paging.page2=!1,this.paging.page1=!0)
},spawnHowToPlayEntities:function(){
if(3!==ig.game.director.currentLevel){
this.checkObjectForNull(this.tapToContinueSplash)&&(this.tapToContinueSplash=ig.game.spawnEntity(EntityTapToContinue,
this.spawnPositions.tutorialX,this.spawnPositions.tutorialY));
if(this.checkObjectForNull(this.tutorialPageOne)){
var b={
animNumber:0
};
this.tutorialPageOne=ig.game.spawnEntity(EntityTutorial,this.spawnPositions.tutorialX+480,this.spawnPositions.tutorialY,b)
}this.checkObjectForNull(this.tutorialPageTwo)&&(b={
animNumber:1
},this.tutorialPageTwo=ig.game.spawnEntity(EntityTutorial,this.spawnPositions.tutorialX+960,this.spawnPositions.tutorialY,b),this.tweenIn=!1);
this.checkObjectForNull(this.tutorialPageThree)&&
(b={
animNumber:2
},this.tutorialPageThree=ig.game.spawnEntity(EntityTutorial,this.spawnPositions.tutorialX+1440,this.spawnPositions.tutorialY,b),this.tweenIn=!1)
}else this.checkObjectForNull(this.tutorialPageOne)&&(b={
animNumber:0
},this.tutorialPageOne=ig.game.spawnEntity(EntityTutorial,this.spawnPositions.tutorialX,this.spawnPositions.tutorialY,b)),this.checkObjectForNull(this.tutorialPageTwo)&&(b={
animNumber:1
},this.tutorialPageTwo=ig.game.spawnEntity(EntityTutorial,this.spawnPositions.tutorialX+
480,this.spawnPositions.tutorialY,b),this.tweenIn=!1),this.checkObjectForNull(this.tutorialPageThree)&&(b={
animNumber:2
},this.tutorialPageThree=ig.game.spawnEntity(EntityTutorial,this.spawnPositions.tutorialX+960,this.spawnPositions.tutorialY,b),this.tweenIn=!1)
},spawnBackPlayButton:function(){
3!==ig.game.director.currentLevel&&this.checkObjectForNull(this.tuteBackButton)?this.tuteBackButton=ig.game.spawnEntity(EntityBackButton,this.spawnPositions.playButtonX,this.spawnPositions.playButtonY):this.checkObjectForNull(this.backButton)&&
3===ig.game.director.currentLevel&&(this.backButton=ig.game.spawnEntity(EntityBackButton,this.spawnPositions.playButtonX,this.spawnPositions.playButtonY))
},killAllEntities:function(){
this.checkObjectForNull(this.tapToContinueSplash)||this.tapToContinueSplash.kill();
this.checkObjectForNull(this.tutorialPageOne)||this.tutorialPageOne.kill();
this.checkObjectForNull(this.tutorialPageTwo)||this.tutorialPageTwo.kill();
this.checkObjectForNull(this.tutorialPageThree)||this.tutorialPageThree.kill();
this.checkObjectForNull(this.backButton)||
this.backButton.kill();
this.checkObjectForNull(this.tuteBackButton)||this.tuteBackButton.kill();
this.checkObjectForNull(this.paging)||this.paging.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.game.in-game").requires("impact.entity").defines(function(){
EntityInGame=ig.Entity.extend({
init:function(b,c,d){
this.parent(b,c,d)
},checkScale:function(){
this.scaleAxis.yAxis&&this.scaleAxis.xAxis?this.setScale(this.currentScale,this.currentScale):this.scaleAxis.yAxis?this.setScale(1,this.currentScale):this.scaleAxis.xAxis?this.setScale(this.currentScale,1):this.setScale(this.currentScale,this.currentScale)
}
})
});
ig.baked=!0;

ig.module("game.entities.game.suitcase-item").requires("game.entities.game.in-game").defines(function(){
EntitySuitcaseItem=EntityInGame.extend({
name:"suitcase",zIndex:9,init:function(b,c,d){
this.parent(b,c,d);
"undefined"===typeof wm&&(this.setupSprite(),this.offset={
x:(this.imgSize.x-this.size.x)/2,y:(this.imgSize.y-this.size.y)/2
},ig.game.sortEntitiesDeferred())
},setupSprite:function(){
this.img=ig.$new("canvas");
this.img.width=this.imgSize.x;
this.img.height=this.imgSize.y;
var b=this.img.getContext("2d");

if(this.rotate){
var c=this.imgSize.x/2,d=this.imgSize.y/2;
b.save();
b.translate(c,d);
b.rotate(Math.PI/(0.5>Math.random()?2:-2));
b.translate(-d,-c);
b.drawImage(this.imgSrc.data,this.imgSrc.width>this.imgSize.y?this.imgSize.y:0,this.imgSrc.height>this.imgSize.x?this.imgSize.x:0,this.imgSize.y,this.imgSize.x,0,0,this.imgSize.y,this.imgSize.x);
b.restore()
}else b.drawImage(this.imgSrc.data,this.imgSrc.width>this.imgSize.x?this.imgSize.x:0,this.imgSrc.height>this.imgSize.y?this.imgSize.y:0,this.imgSize.x,
this.imgSize.y,0,0,this.imgSize.x,this.imgSize.y)
},drawSprite:function(){
ig.system.context.drawImage(this.img,this.pos.x-this.offset.x,this.pos.y-this.offset.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.game.suitcase").requires("game.entities.game.in-game","game.entities.game.suitcase-item").defines(function(){
EntitySuitcase=EntityInGame.extend({
name:"suitcase",size:{
x:233,y:233
},zIndex:10,animSheet:new ig.AnimationSheet("media/graphics/sprites/game/suitcase_closing1.png",252,287),animSheet2:new ig.AnimationSheet("media/graphics/sprites/game/suitcase_closing2.png",233,259),baseImg:new ig.Image("media/graphics/sprites/game/suitcase_base.png"),isClickable:!1,gridPos:{
x:17,
y:16
},gridSize:{
x:3,y:3
},tileSize:{
x:66,y:66
},itemSpawnPos:{
x:-100,y:117
},puzzleSize:[201,153,80],puzzlePos:[{
x:17,y:42
},{
x:17,y:94
},{
x:17,y:171
}],currentPuzzle:null,currentPuzzleMirrored:null,currentItem:null,currentAnswerPos:{
x:0,y:0
},currentItemOffset:{
x:0,y:0
},currentItemToPointerOffset:{
x:0,y:0
},items:[{
name:"shirt",sheet:new ig.Image("media/graphics/sprites/game/shirt.png"),size:{
x:133,y:110
},tileWidth:2,tileHeight:2
},{
name:"trousers",sheet:new ig.Image("media/graphics/sprites/game/trousers.png"),
size:{
x:125,y:183
},tileWidth:2,tileHeight:3
},{
name:"shoes",sheet:new ig.Image("media/graphics/sprites/game/shoes.png"),size:{
x:106,y:104
},tileWidth:2,tileHeight:2
},{
name:"umbrella",sheet:new ig.Image("media/graphics/sprites/game/umbrella.png"),size:{
x:194,y:64
},tileWidth:3,tileHeight:1
},{
name:"phone",sheet:new ig.Image("media/graphics/sprites/game/phone.png"),size:{
x:52,y:66
},tileWidth:1,tileHeight:1
},{
name:"camera",sheet:new ig.Image("media/graphics/sprites/game/camera.png"),size:{
x:58,y:55
},tileWidth:1,
tileHeight:1
}],animateSettings:[],init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0],!0);
this.addAnim("closing",0.13,[0,1,2],!0);
this.anims.closing2=new ig.Animation(this.animSheet2,0.1,[0,1,2],!0);
"undefined"===typeof wm?(this.startPos={
x:b,y:c
},this.currentPuzzle=ig.$new("canvas"),this.currentPuzzle.width=this.puzzleSize[0],this.currentPuzzle.height=this.puzzleSize[0],this.currentPuzzleMirrored=ig.$new("canvas"),this.currentPuzzleMirrored.width=this.puzzleSize[0],this.currentPuzzleMirrored.height=
this.puzzleSize[0],this.setQuestion()):this.currentAnim=this.anims.idle
},setQuestion:function(){
this.currentItem&&this.currentItem.kill();
this.anims.closing.frame=0;
this.anims.closing2.alpha=1;
this.pos={
x:this.startPos.x+ig.system.width,y:this.startPos.y
};
this.offset.y=this.animSheet2.height;
this.preparePuzzle();
this.currentAnim=this.anims.idle;
this.customAnimation({
"pos.x":this.startPos.x
},0.2,{
onComplete:function(){
ig.game.getEntitiesByType(EntitySuitcase)[0].isClickable=!0
}
})
},customAnimation:function(b,
c,d){
var e={

};
d&&d.hasOwnProperty("delay")?(e.timer=new ig.Timer(d.delay),e.isDelayed=!0):e.timer=new ig.Timer(c);
e.duration=c;
e.properties=[];
for(name in b){
c=b[name];
var f=this.customAnimationGetPropertyValue(name);
e.properties.push({
name:name,end:c,distance:f-c
})
}d&&d.hasOwnProperty("onComplete")&&(e.onComplete=d.onComplete);
this.animateSettings.push(e)
},customAnimationGetPropertyValue:function(b,c){
var d=b.split("."),e=null;
return 1<d.length?(b=d.shift(),d=d.toString().replace(",","."),e=c?c[b]:
this[b],this.customAnimationGetPropertyValue(d,e)):c?c[b]:this[b]
},customAnimationSetPropertyValue:function(b,c){
var d=b.split("."),e=this;
for(b=d[0];
1<d.length;
)e=e[b],d.shift(),d=d.toString(0).replace(",",".").split("."),b=d[0];
e[b]=c
},preparePuzzle:function(){
var b,c,d;
do d=Math.floor(Math.random()*this.items.length);
while(this.currentItem&&d===this.currentItem.itemIndex);
var e=Math.floor(2*Math.random()),f,j;
0===e?(f=this.items[d].tileWidth,j=this.items[d].tileHeight,b=this.items[d].size.x,c=
this.items[d].size.y):(f=this.items[d].tileHeight,j=this.items[d].tileWidth,b=this.items[d].size.y,c=this.items[d].size.x);
var l=Math.floor(Math.random()*(this.gridSize.x+1-f)),p=Math.floor(Math.random()*(this.gridSize.y+1-j)),n=f*(this.tileSize.x+1),r=j*(this.tileSize.y+1),t=this.itemSpawnPos.x-n/2,q=this.itemSpawnPos.y-r/2;
this.currentItem=ig.game.spawnEntity(EntitySuitcaseItem,this.pos.x+t,this.pos.y+q,{
imgSrc:this.items[d].sheet,size:{
x:n,y:r
},imgSize:{
x:b,y:c
},startPos:{
x:t,y:q
},tileWidth:f,
tileHeight:j,rotate:1===e,suitcase:this,itemIndex:d
});
this.currentItemOffset={
x:t,y:q
};
b=[];
for(c=this.gridSize.y;
c--;
){
b[c]=[];
for(e=this.gridSize.x;
e--;
)b[c][e]=0
}this.currentAnswerPos={
x:l,y:this.gridSize.y-p-j
};
b=this.setFillGrid(b,l+f-1,p+j-1,f,j);
f=this.currentPuzzle.getContext("2d");
f.clearRect(0,0,this.currentPuzzle.width,2*this.currentPuzzle.height);
for(c=this.gridSize.x*this.gridSize.y;
c--&&!(j=this.getNextFillPiece(b,d),!1===j);
)l=this.items[j.index],p=(j.x+1-j.width/2)*(this.tileSize.x+
1),e=(j.y+1-j.height/2)*(this.tileSize.y+1),j.rotate?(n=p-l.size.x/2,r=e-l.size.y/2,f.save(),f.translate(p,e),0.5>Math.random()?f.rotate(Math.PI/2):f.rotate(Math.PI/-2),f.translate(-p,-e),f.drawImage(l.sheet.data,0,0,l.size.x,l.size.y,n,r,l.size.x,l.size.y),f.restore()):(n=p-l.size.x/2,r=e-l.size.y/2,f.drawImage(l.sheet.data,0,0,l.size.x,l.size.y,n,r,l.size.x,l.size.y)),this.setFillGrid(b,j.x,j.y,j.width,j.height);
f=this.currentPuzzleMirrored.getContext("2d");
f.clearRect(0,0,this.currentPuzzle.width,
2*this.currentPuzzle.height);
f.save();
f.translate(0,this.puzzleSize[0]);
f.scale(1,-1);
f.drawImage(this.currentPuzzle,0,0);
f.restore()
},setFillGrid:function(b,c,d,e,f){
for(;
f--;
){
for(var j=e,l=c;
j--;
)b[d][l]=1,l--;
d--
}this.printGrid(b);
return b
},printGrid:function(b){
if("true"===getQueryVariable("test")||"true"===getQueryVariable("debug"))for(var c=0;
c<b.length;
c++){
for(var d="",e=0;
e<b[c].length;
e++)d+=b[c][e]+" ";
console.log(d)
}
},getNextFillPiece:function(b,c){
for(var d,e=this.gridSize.y,f,j,l=0,
p=0,n=!1;
e--;
){
for(d="number"===typeof f?f+1:this.gridSize.x;
d--;
)if(0===b[e][d])l||(f=d),p?1===p&&l++:(j=e,p++,l++);
else if(l&&p){
f-d<l&&(0<f-d?l=f-d:n=!0);
break
}if(n)break;
p&&p++
}p--;
if(l&&p){
d=this.items.length;
for(e=[];
d--;
)d!==c&&(this.items[d].tileWidth===l&&this.items[d].tileHeight===p&&e.push({
index:d,width:this.items[d].tileWidth,height:this.items[d].tileHeight,rotate:!1
}),this.items[d].tileWidth===p&&this.items[d].tileHeight===l&&e.push({
index:d,width:this.items[d].tileHeight,height:this.items[d].tileWidth,
rotate:!0
}));
if(0===e.length)for(d=this.items.length;
d--;
)d!==c&&(this.items[d].tileWidth>l||this.items[d].tileHeight>p||e.push({
index:d,width:this.items[d].tileWidth,height:this.items[d].tileHeight,rotate:!1
}),this.items[d].tileWidth>p||this.items[d].tileHeight>l||e.push({
index:d,width:this.items[d].tileHeight,height:this.items[d].tileWidth,rotate:!0
}));
d=1<e.length?Math.floor(Math.random()*e.length):0;
return{
index:e[d].index,x:f,y:j,rotate:e[d].rotate,width:e[d].width,height:e[d].height
}
}return!1
},
checkAnswer:function(){
var b=ig.game.getEntitiesByType(EntityScreenGame);
if(0<b.length){
b[0].playSound("suitcase-close");
var c=Math.round((this.currentItemOffset.x-this.gridPos.x)/(this.tileSize.x+1)),d=Math.round((this.currentItemOffset.y-this.gridPos.y)/(this.tileSize.y+1));
b[0].setAnswer(c===this.currentAnswerPos.x&&d===this.currentAnswerPos.y);
this.customAnimation({
"pos.x":(ig.system.width-this.size.x)/2,"pos.y":(ig.system.height-this.size.y)/2,"currentAnim.alpha":0
},0.5,{
onComplete:function(){
ig.game.getEntitiesByType(EntityScreenGame)[0].resolveAnswer()
},
delay:0.3
})
}
},closeLid:function(){
this.currentAnim=this.anims.closing.rewind();
this.closeTimer=new ig.Timer(this.currentAnim.sequence.length*this.currentAnim.frameTime)
},closeLid2:function(){
this.currentAnim=this.anims.closing2.rewind();
this.offset.y=0;
this.closeTimer.set(this.currentAnim.sequence.length*this.currentAnim.frameTime)
},clicked:function(){
if(this.currentItem){
var b,c;
ig.ua.mobile?(c=window.innerHeight/mobileHeight,b=ig.input.mouse.x/(window.innerWidth/mobileWidth)+ig.game.screen.x,c=
ig.input.mouse.y/c):(b=ig.input.mouse.x/multiplier+ig.game.screen.x,c=ig.input.mouse.y/multiplier);
b>this.currentItem.pos.x&&c>this.currentItem.pos.y&&(b<this.currentItem.pos.x+this.currentItem.size.x&&c<this.currentItem.pos.y+this.currentItem.size.y)&&(this.currentItemToPointerOffset={
x:this.currentItemOffset.x-b,y:this.currentItemOffset.y-c
},this.isDragging=!0)
}
},released:function(){
if(this.isDragging)if(this.isDragging=!1,tileIndexX=Math.round((this.currentItemOffset.x-this.gridPos.x)/(this.tileSize.x+
1)),tileIndexY=Math.round((this.currentItemOffset.y-this.gridPos.y)/(this.tileSize.y+1)),0>tileIndexX||0>tileIndexY||tileIndexX+this.currentItem.tileWidth>this.gridSize.x||tileIndexY+this.currentItem.tileHeight>this.gridSize.y)this.currentItemOffset={
x:this.currentItem.startPos.x,y:this.currentItem.startPos.y
};
else{
this.currentItemOffset={
x:this.gridPos.x+tileIndexX*(this.tileSize.x+1),y:this.gridPos.y+tileIndexY*(this.tileSize.y+1)
};
var b=ig.game.getEntitiesByType(EntityScreenGame);
0<b.length&&b[0].playSound("released");

this.isClickable=!1;
this.closeLid()
}
},pauseCustomAnimation:function(){
for(var b=this.animateSettings.length;
b--;
)this.animateSettings[b].timer.pause()
},unpauseCustomAnimation:function(){
for(var b=this.animateSettings.length;
b--;
)this.animateSettings[b].timer.unpause()
},updateCurrentItemOffset:function(){
var b,c;
ig.ua.mobile?(c=window.innerHeight/mobileHeight,b=ig.input.mouse.x/(window.innerWidth/mobileWidth)+ig.game.screen.x,c=ig.input.mouse.y/c):(b=ig.input.mouse.x/multiplier+ig.game.screen.x,c=
ig.input.mouse.y/multiplier);
this.currentItemOffset={
x:b+this.currentItemToPointerOffset.x,y:c+this.currentItemToPointerOffset.y
}
},updateCurrentItemPos:function(){
0===this.currentItem.tweens.length&&(this.currentItem.pos={
x:this.pos.x+this.currentItemOffset.x,y:this.pos.y+this.currentItemOffset.y
})
},updateCustomAnimation:function(){
for(var b=this.animateSettings.length;
b--;
)if(!this.animateSettings[b].timer.pausedAt)if(0<this.animateSettings[b].timer.delta())if(this.animateSettings[b].isDelayed)this.animateSettings[b].isDelayed=
!1,this.animateSettings[b].timer.set(this.animateSettings[b].duration);
else{
this.animateSettings[b].timer.pause();
this.animateSettings[b].timer=null;
for(var c=this.animateSettings[b].properties.length;
c--;
){
var d=this.animateSettings[b].properties[c];
this.customAnimationSetPropertyValue(d.name,d.end)
}if("function"===typeof this.animateSettings[b].onComplete)this.animateSettings[b].onComplete();
this.animateSettings.splice(b,1)
}else if(!this.animateSettings[b].isDelayed)for(var e=this.animateSettings[b].timer.delta()/
this.animateSettings[b].duration,c=this.animateSettings[b].properties.length;
c--;
)d=this.animateSettings[b].properties[c],this.customAnimationSetPropertyValue(d.name,d.end-d.distance*e)
},drawBase:function(){
this.baseImg.draw(this.pos.x,this.pos.y);
this.currentItem.drawSprite()
},drawPuzzle:function(b){
this.currentAnim===this.anims.closing?(b=this.currentAnim.frame,ig.system.context.drawImage(this.currentPuzzle,0,0,this.puzzleSize[0],this.puzzleSize[0],this.pos.x+this.puzzlePos[b].x-this.offset.x,this.pos.y+
this.puzzlePos[b].y-this.offset.y,this.puzzleSize[0],this.puzzleSize[b])):b?ig.system.context.drawImage(this.currentPuzzleMirrored,this.pos.x+this.gridPos.x,this.pos.y+this.gridPos.y):ig.system.context.drawImage(this.currentPuzzle,this.pos.x+this.puzzlePos[0].x-this.offset.x,this.pos.y+this.puzzlePos[0].y-this.offset.y)
},kill:function(){
this.currentItem&&this.currentItem.kill();
this.parent()
},update:function(){
this.parent();
this.updateCustomAnimation();
this.currentItem&&(this.isClickable&&(this.isDragging?
(this.updateCurrentItemOffset(),ig.input.released("click")&&this.released()):ig.input.pressed("click")&&this.clicked()),this.currentItem.pos={
x:this.pos.x+this.currentItemOffset.x,y:this.pos.y+this.currentItemOffset.y
});
this.closeTimer&&0<this.closeTimer.delta()&&(this.currentAnim===this.anims.closing?this.closeLid2():this.currentAnim===this.anims.closing2?(this.closeTimer=null,this.checkAnswer()):this.closeTimer=null)
},draw:function(){
this.currentAnim===this.anims.closing2?(this.drawBase(),1>this.currentAnim.alpha&&
this.drawPuzzle(!0),this.parent()):(this.parent(),this.drawPuzzle(),this.drawBase())
}
})
});
ig.baked=!0;

ig.module("game.entities.game.right-icon").requires("game.entities.game.in-game").defines(function(){
EntityRightIcon=EntityInGame.extend({
size:{
x:143,y:142
},animSheet:new ig.AnimationSheet("media/graphics/sprites/game/right_wrong_icon.png",143,142),initialScale:1,targetScale:1,scaleIncrements:0.05,zIndex:20,name:"right icon",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentScale=this.initialScale=d.initialScale;
this.targetScale=d.targetScale;
this.scaleUp=d.scaleUp;
this.scaleIncrements=
d.scaleIncrements
},update:function(){
this.targetScale>this.initialScale?this.currentScale<this.targetScale&&(this.currentScale+=this.scaleIncrements):this.currentScale>this.targetScale&&(this.currentScale-=this.scaleIncrements);
this.setScale(this.currentScale,this.currentScale);
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.game.trial-bar").requires("game.entities.game.in-game").defines(function(){
EntityTrialBar=EntityInGame.extend({
size:{
x:166,y:41
},question:1,_MAXQUESTION:15,sizeOfFont:23,text:this.question+" of "+this._MAXQUESTION,animSheet:new ig.AnimationSheet("media/graphics/sprites/game/bar_placeholder.png",166,41),name:"trial bar",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
},draw:function(){
this.parent();
ig.system.context.fillStyle="black";
ig.system.context.font=
this.sizeOfFont+"px Futura";
ig.system.context.fillText(_STRINGS.Game.Trial,this.pos.x+5,this.pos.y+this.size.y/2+this.sizeOfFont/2-2);
this.question>this._MAXQUESTION&&(this.question=this._MAXQUESTION);
var b=this.question+" "+_STRINGS.Game.of+" "+this._MAXQUESTION;
ig.system.context.fillText(b,this.pos.x+this.size.x-ig.system.context.measureText(b).width-10,this.pos.y+this.size.y/2+this.sizeOfFont/2-2)
}
})
});
ig.baked=!0;

ig.module("game.entities.game.score-bar").requires("game.entities.game.in-game").defines(function(){
EntityScoreBar=EntityInGame.extend({
size:{
x:166,y:41
},score:0,sizeOfFont:23,animSheet:new ig.AnimationSheet("media/graphics/sprites/game/bar_placeholder.png",166,41),name:"score bar",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
},draw:function(){
this.parent();
ig.system.context.fillStyle="black";
ig.system.context.font=this.sizeOfFont+"px Futura";
ig.system.context.fillText(_STRINGS.Game.Score,
this.pos.x+5,this.pos.y+this.size.y/2+this.sizeOfFont/2-2);
ig.system.context.fillText(this.score,this.pos.x+this.size.x-ig.system.context.measureText(this.score).width-10,this.pos.y+this.size.y/2+this.sizeOfFont/2-2)
},incrementScore:function(b){
this.score+=b
},decrementScore:function(b){
this.score-=b
},getScore:function(){
return this.score
}
})
});
ig.baked=!0;

ig.module("game.entities.game.button-pause").requires("game.entities.game.in-game").defines(function(){
EntityButtonPause=EntityInGame.extend({
size:{
x:47,y:49
},type:ig.Entity.TYPE.B,click:!1,ignorePause:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/game/pause_mute_buttons.png",47,49),name:"pause button",initialScale:0,targetScale:0.8,scaleIncrements:0.05,scaleAxis:{
xAxis:!0,yAxis:!0
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentScale=this.initialScale
},
update:function(){
this.targetScale>this.initialScale?this.currentScale<this.targetScale&&(this.currentScale+=this.scaleIncrements):this.currentScale>this.targetScale&&(this.currentScale-=this.scaleIncrements);
this.checkScale();
this.click||(this.currentAnim.alpha=1);
this.parent()
},clicked:function(){
this.click=!0;
this.currentAnim.alpha=0.5
}
})
});
ig.baked=!0;

ig.module("game.entities.game.mute-button").requires("game.entities.game.in-game").defines(function(){
EntityMuteButton=EntityInGame.extend({
size:{
x:47,y:49
},type:ig.Entity.TYPE.B,click:!1,ignorePause:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/game/pause_mute_buttons.png",47,49),name:"mute button",canClick:!0,initialScale:0,targetScale:0.8,scaleIncrements:0.05,scaleAxis:{
xAxis:!0,yAxis:!0
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[1]);
this.addAnim("muted",1,[2]);

this.currentScale=this.initialScale
},update:function(){
this.targetScale>this.initialScale?this.currentScale<this.targetScale&&(this.currentScale+=this.scaleIncrements):this.currentScale>this.targetScale&&(this.currentScale-=this.scaleIncrements);
this.checkScale();
this.pauseTimer&&0<this.pauseTimer.delta()&&(this.pauseTimer=null,this.canClick=!0);
this.parent()
},clicked:function(){
this.canClick&&(ig.game.soundEnabled?(ig.game.soundEnabled=!1,this.currentAnim=this.anims.muted,ig.game.mute()):(ig.game.soundEnabled=
!0,this.currentAnim=this.anims.idle,ig.game.unmute()));
this.canClick=!1;
this.pauseTimer=new ig.Timer(0.3)
}
})
});
ig.baked=!0;

ig.module("game.entities.game.message-box").requires("game.entities.game.in-game").defines(function(){
EntityMessageBox=EntityInGame.extend({
size:{
x:427,y:272
},animSheet:new ig.AnimationSheet("media/graphics/sprites/game/message_box.png",427,272),initialScale:1,targetScale:1,scaleIncrements:0.05,sizeOfFont:24,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.text=d.text;
this.currentScale=this.initialScale=d.initialScale;
this.targetScale=d.targetScale;
this.scaleUp=d.scaleUp;
this.scaleIncrements=
d.scaleIncrements;
this.scaleAxis=d.scaleAxis
},update:function(){
this.targetScale>this.initialScale?this.currentScale<this.targetScale&&(this.currentScale+=this.scaleIncrements):this.currentScale>this.targetScale&&(this.currentScale-=this.scaleIncrements);
this.checkScale();
this.parent()
},draw:function(){
this.parent();
ig.system.context.fillStyle="black";
ig.system.context.font=this.sizeOfFont+"px Futura";
1<=this.currentScale&&ig.system.context.fillText(_STRINGS.Game.TemporaryGameOver,this.pos.x+this.size.x/
2-ig.system.context.measureText(text).width/2,this.pos.y+this.size.y/2+this.sizeOfFont/2-2)
}
})
});
ig.baked=!0;

ig.module("game.entities.game.wrong-icon").requires("game.entities.game.in-game").defines(function(){
EntityWrongIcon=EntityInGame.extend({
size:{
x:143,y:142
},animSheet:new ig.AnimationSheet("media/graphics/sprites/game/right_wrong_icon.png",143,142),initialScale:1,targetScale:1,scaleIncrements:0.05,zIndex:20,name:"wrong icon",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[1]);
this.currentScale=this.initialScale=d.initialScale;
this.targetScale=d.targetScale;
this.scaleUp=d.scaleUp;
this.scaleIncrements=
d.scaleIncrements
},update:function(){
this.targetScale>this.initialScale?this.currentScale<this.targetScale&&(this.currentScale+=this.scaleIncrements):this.currentScale>this.targetScale&&(this.currentScale-=this.scaleIncrements);
this.setScale(this.currentScale,this.currentScale);
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.game.countdown").requires("game.entities.game.in-game").defines(function(){
EntityCountdown=EntityInGame.extend({
size:{
x:143,y:159
},pulseTime:0.4,animTime:0.2,textDelay:0.7,sizeFont:22,done:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/game/no_icon_atlas.png",143,159),initialScale:1,currentScale:1,alphaScale:1,targetScale:1,scaleUp:!1,scaleIncrements:0.05,scaleAxis:{
xAxis:!0,yAxis:!0
},resetCountDownTimer:!1,_1SECOND:1,name:"countdown",fadeOut:!1,init:function(b,
c,d){
this.parent(b,c,d);
this.addAnim("spin",this.animTime,[0]);
this.pulseTimer=new ig.Timer;
this.countDownTimer=new ig.Timer;
this.textOffsetX=67;
this.textOffsetY=69;
this.textCenterX=this.pos.x+this.textOffsetX;
this.textCenterY=this.pos.y+this.textOffsetY;
this.scaleUp=!0;
this.noOfPulseTo1=1/this.pulseTime;
this.targetScale=0.9;
this.alphaScale=this.currentScale=this.initialScale=0.4
},update:function(){
this.done?0<this.currentAnim.alpha?this.currentAnim.alpha-=0.05:(this.currentAnim.alpha=0,this.fadeOut=
!0,this.kill(),ig.system.context.globalAlpha=1):this.objectPulse();
this.parent()
},draw:function(){
this.parent();
this.countdownPulse()
},scaling:function(b,c){
this.alphaScale=this.currentScale;
b>c?this.currentScale<b&&(this.currentScale+=this.scaleIncrements):this.currentScale>b&&(this.currentScale-=this.scaleIncrements);
this.checkScale();
0.5<this.currentScale&&(ig.system.context.globalAlpha=this.currentScale)
},objectPulse:function(){
var b=this.pulseTimer.delta();
b>this.pulseTime?(this.scaling(this.initialScale,
this.targetScale),b>this.pulseTime+(1-this.pulseTime)&&this.pulseTimer.reset()):this.scaling(this.targetScale,this.initialScale)
},countdownPulse:function(){
var b=this.countDownTimer.delta();
ig.system.context.fillStyle="black";
ig.system.context.save();
ig.system.context.font=this.currentScale*this.sizeFont+this.sizeFont+"px Futura";
b>=this.pulseTime/2&&b<this.pulseTime/2+this.textDelay&&(this.count=3,ig.system.context.fillText(this.count,this.pos.x+this.size.x/2-ig.system.context.measureText(this.count).width/
2,this.pos.y+this.size.y/2+12));
b>=this.pulseTime*this.noOfPulseTo1&&b<this.pulseTime*this.noOfPulseTo1+this.textDelay&&(this.count=2,ig.system.context.fillText(this.count,this.pos.x+this.size.x/2-ig.system.context.measureText(this.count).width/2,this.pos.y+this.size.y/2+12));
b>=2*this.pulseTime*this.noOfPulseTo1&&b<2*this.pulseTime*this.noOfPulseTo1+this.textDelay&&(this.count=1,ig.system.context.fillText(this.count,this.pos.x+this.size.x/2-ig.system.context.measureText(this.count).width/2,this.pos.y+
this.size.y/2+12));
b>=3*this.pulseTime*this.noOfPulseTo1&&b<3*this.pulseTime*this.noOfPulseTo1+this.textDelay&&(this.count=0,1>=ig.system.context.globalAlpha&&1>=this.alphaScale&&(this.alphaScale+=this.scaleIncrements,ig.system.context.globalAlpha=this.alphaScale));
0==this.count&&(this.done=!0);
ig.system.context.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.pause-buttons.paused-menu").requires("impact.entity").defines(function(){
EntityPausedMenu=ig.Entity.extend({
ignorePause:!0,init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.targetScale>this.initialScale?this.currentScale<this.targetScale&&(this.currentScale+=this.scaleIncrements):this.currentScale>this.targetScale&&(this.currentScale-=this.scaleIncrements);
this.checkScale();
this.click||(this.currentAnim.alpha=1);
this.parent()
},clicked:function(){
this.click=!0;

this.currentAnim.alpha=0.5
},checkOverlapWithPointer:function(){
if(ig.ua.mobile)var b=ig.input.mouse.x/widthRatio+ig.game.screen.x,c=ig.input.mouse.y/heightRatio+ig.game.screen.y;
else b=ig.input.mouse.x/multiplier+ig.game.screen.x,c=ig.input.mouse.y/multiplier+ig.game.screen.y;
return b>this.pos.x+this.size.x||b<this.pos.x||c>this.pos.y+this.size.y||c<this.pos.y?!1:!0
},checkClickOnPause:function(){
ig.game.paused&&this.checkOverlapWithPointer()&&(ig.input.pressed("click")?this.clicked():ig.input.released("click")?
this.released():this.click=!1)
},released:function(){
this.currentAnim.alpha=1
},checkScale:function(){
this.scaleAxis.yAxis&&this.scaleAxis.xAxis?this.setScale(this.currentScale,this.currentScale):this.scaleAxis.yAxis?this.setScale(1,this.currentScale):this.scaleAxis.xAxis?this.setScale(this.currentScale,1):this.setScale(this.currentScale,this.currentScale)
}
})
});
ig.baked=!0;

ig.module("game.entities.pause-buttons.button-paused").requires("game.entities.pause-buttons.paused-menu").defines(function(){
EntityButtonPaused=EntityPausedMenu.extend({
size:{
x:157,y:49
},type:ig.Entity.TYPE.B,click:!1,scaleAxis:{
xAxis:!0,yAxis:!0
},animSheet:new ig.AnimationSheet("media/graphics/sprites/pauseMenu/paused_button.png",157,49),name:"paused button",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentScale=this.initialScale=d.initialScale;
this.targetScale=d.targetScale;

this.scaleUp=d.scaleUp;
this.scaleIncrements=d.scaleIncrements
},update:function(){
this.parent()
},clicked:function(){
this.click=!0
}
})
});
ig.baked=!0;

ig.module("game.entities.pause-buttons.button-home").requires("game.entities.pause-buttons.paused-menu").defines(function(){
EntityButtonHome=EntityPausedMenu.extend({
size:{
x:364,y:75
},type:ig.Entity.TYPE.B,click:!1,scaleAxis:{
xAxis:!0,yAxis:!0
},animSheet:new ig.AnimationSheet("media/graphics/sprites/pauseMenu/pause_menu_buttons.png",364,75),name:"home button",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[2]);
this.currentScale=this.initialScale=d.initialScale;
this.targetScale=d.targetScale;

this.scaleUp=d.scaleUp;
this.scaleIncrements=d.scaleIncrements
},update:function(){
this.checkClickOnPause();
this.parent()
},clicked:function(){
this.click=!0
}
})
});
ig.baked=!0;

ig.module("game.entities.pause-buttons.button-how-to-play").requires("game.entities.pause-buttons.paused-menu").defines(function(){
EntityButtonHowToPlay=EntityPausedMenu.extend({
size:{
x:364,y:75
},type:ig.Entity.TYPE.B,click:!1,scaleAxis:{
xAxis:!0,yAxis:!0
},animSheet:new ig.AnimationSheet("media/graphics/sprites/pauseMenu/pause_menu_buttons.png",364,75),name:"how to play button",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[3]);
this.currentScale=this.initialScale=d.initialScale;
this.targetScale=
d.targetScale;
this.scaleUp=d.scaleUp;
this.scaleIncrements=d.scaleIncrements
},update:function(){
this.checkClickOnPause();
this.parent()
},clicked:function(){
this.click=!0
}
})
});
ig.baked=!0;

ig.module("game.entities.pause-buttons.button-resume").requires("game.entities.pause-buttons.paused-menu").defines(function(){
EntityButtonResume=EntityPausedMenu.extend({
size:{
x:364,y:75
},type:ig.Entity.TYPE.B,click:!1,scaleAxis:{
xAxis:!0,yAxis:!0
},animSheet:new ig.AnimationSheet("media/graphics/sprites/pauseMenu/pause_menu_buttons.png",364,75),name:"resume button",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentScale=this.initialScale=d.initialScale;
this.targetScale=
d.targetScale;
this.scaleUp=d.scaleUp;
this.scaleIncrements=d.scaleIncrements
},update:function(){
this.checkClickOnPause();
this.parent()
},clicked:function(){
this.click=!0
}
})
});
ig.baked=!0;

ig.module("game.entities.pause-buttons.button-restart").requires("game.entities.pause-buttons.paused-menu").defines(function(){
EntityButtonRestart=EntityPausedMenu.extend({
size:{
x:364,y:75
},type:ig.Entity.TYPE.B,click:!1,scaleAxis:{
xAxis:!0,yAxis:!0
},animSheet:new ig.AnimationSheet("media/graphics/sprites/pauseMenu/pause_menu_buttons.png",364,75),name:"restart button",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[1]);
this.currentScale=this.initialScale=d.initialScale;
this.targetScale=
d.targetScale;
this.scaleUp=d.scaleUp;
this.scaleIncrements=d.scaleIncrements
},update:function(){
this.checkClickOnPause();
this.parent()
},clicked:function(){
this.click=!0;
this.currentAnim.alpha=0.5
}
})
});
ig.baked=!0;

ig.module("game.entities.screen-game").requires("game.entities.screen","game.entities.screen-how-to-play","game.entities.how-to-play.play-tutorial","game.entities.game.suitcase","game.entities.game.right-icon","game.entities.game.trial-bar","game.entities.game.score-bar","game.entities.game.button-pause","game.entities.game.mute-button","game.entities.game.message-box","game.entities.game.wrong-icon","game.entities.game.countdown","game.entities.game.in-game","game.entities.pause-buttons.paused-menu",
"game.entities.pause-buttons.button-paused","game.entities.pause-buttons.button-home","game.entities.pause-buttons.button-how-to-play","game.entities.pause-buttons.button-resume","game.entities.pause-buttons.button-restart").defines(function(){
EntityScreenGame=EntityScreen.extend({
states:{
_GAMEINIT:-1,_GAMESTART:0,_GAMERUN:1,_CORRECTANSWER:2,_WRONGANSWER:3,_GAMEOVER:4,_GAMEPAUSE:5
},spawnPositions:{
scoreBarX:294,trialBarX:120,topBarY:25,countdownX:165,countdownY:235,suitcaseX:200,suitcaseY:340,pauseButtonX:20,
pauseButtonY:21,muteButtonX:67,answerIconX:165,answerIconY:235,pausedMenuButtonsX:72,resumeButtonY:176,restartButtonY:260,homeButtonY:344,howToPlayButtonY:428,pausedButtonX:10,pausedButtonY:14
},tweenTimes:{
betweenScreenPause:0.15
},questionStart:1,ignorePause:!0,_maxClicks:1,_pauseButtonClicks:0,_muteButtonClicks:0,_resumeButtonClicks:0,_backButtonClicks:0,_howToPlayButtonClicks:0,init:function(b,c,d){
this.parent(b,c,d);
this._state=this.states._GAMEINIT;
this.runCountdownOnce=!0;
ig.game.soundEnabled=
!0;
ig.global.wm||this.createTopBar()
},update:function(){
this.checkPause();
switch(this._state){
case this.states._GAMEINIT:this.countDown.done&&this.countDown.fadeOut&&(this._state=this.states._GAMESTART);
break;
case this.states._GAMEPAUSE:ig.game.paused&&(ig.system.context.globalAlpha=1,this.checkPausedMenuButtonClicks());
break;
case this.states._GAMESTART:this.checkObjectForNull(this.rightIcon)||(this.rightIcon.kill(),this.rightIcon=null);
this.checkObjectForNull(this.wrongIcon)||(this.wrongIcon.kill(),
this.wrongIcon=null);
this._state=this.states._GAMERUN;
this.checkObjectForNull(this.suitcase)?this.suitcase=ig.game.spawnEntity(EntitySuitcase,this.spawnPositions.suitcaseX,this.spawnPositions.suitcaseY):this.suitcase.setQuestion();
this.playSound("tween");
break;
case this.states._CORRECTANSWER:case this.states._WRONGANSWER:this.updateScore();
break;
case this.states._GAMEOVER:this.checkObjectForNull(ig.game.storage)||(this.todaysDate=this.getTodaysDate(),this.scoreArray=ig.game.storage.isSet(this.todaysDate)?
ig.game.storage.get(this.todaysDate):[],this.scoreArray.push(this.scoreBar.getScore()),ig.game.storage.set(this.todaysDate,this.scoreArray)),ig.game.director.jumpTo(LevelGameOver)
}this.parent()
},resolveAnswer:function(){
this._state==this.states._WRONGANSWER?null==this.wrongIcon&&(this.playSound("wrong-answer"),this.spawnIcon(),ig.game.sortEntitiesDeferred()):null==this.rightIcon&&(this.playSound("correct-answer"),this.spawnIcon(),ig.game.sortEntitiesDeferred())
},setAnswer:function(b){
this._state=
b?this.states._CORRECTANSWER:this.states._WRONGANSWER;
this.pauseTimer=new ig.Timer
},checkAllQuestionsAttempted:function(){
return this.trialBar.question>this.trialBar._MAXQUESTION
},resetEntities:function(){
this._newShapeGenerated=!1
},wipeBeforeGameOverEntities:function(){
this.checkObjectForNull(this.scoreBar)||this.scoreBar.kill();
this.checkObjectForNull(this.trialBar)||this.trialBar.kill();
this.checkObjectForNull(this.pauseButton)||this.pauseButton.kill();
this.checkObjectForNull(this.muteButton)||
this.muteButton.kill()
},createTopBar:function(){
this.checkObjectForNull(this.scoreBar)&&(this.scoreBar=ig.game.spawnEntity(EntityScoreBar,this.spawnPositions.scoreBarX,this.spawnPositions.topBarY));
this.checkObjectForNull(this.trialBar)&&(this.trialBar=ig.game.spawnEntity(EntityTrialBar,this.spawnPositions.trialBarX,this.spawnPositions.topBarY),this.trialBar.question=this.questionStart);
this.checkObjectForNull(this.countDown)&&(this.countDown=ig.game.spawnEntity(EntityCountdown,this.spawnPositions.countdownX,
this.spawnPositions.countdownY));
this.checkObjectForNull(this.pauseButton)&&(this.pauseButton=ig.game.spawnEntity(EntityButtonPause,this.spawnPositions.pauseButtonX,this.spawnPositions.pauseButtonY));
this.checkObjectForNull(this.muteButton)&&(this.muteButton=ig.game.spawnEntity(EntityMuteButton,this.spawnPositions.muteButtonX,this.spawnPositions.pauseButtonY))
},createPauseMenu:function(){
var b={
scaleIncrements:0.04,initialScale:0,targetScale:1,scaleAxis:{
xAxis:!1,yAxis:!0
}
};
this.checkObjectForNull(this.resumeButton)&&
(this.resumeButton=ig.game.spawnEntity(EntityButtonResume,this.spawnPositions.pausedMenuButtonsX+desktopWidth,this.spawnPositions.resumeButtonY,b));
this.checkObjectForNull(this.restartButton)&&(this.restartButton=ig.game.spawnEntity(EntityButtonRestart,this.spawnPositions.pausedMenuButtonsX+desktopWidth,this.spawnPositions.restartButtonY,b));
this.checkObjectForNull(this.homeButton)&&(this.homeButton=ig.game.spawnEntity(EntityButtonHome,this.spawnPositions.pausedMenuButtonsX+desktopWidth,this.spawnPositions.homeButtonY,
b));
this.checkObjectForNull(this.howToPlayButton)&&(this.howToPlayButton=ig.game.spawnEntity(EntityButtonHowToPlay,this.spawnPositions.pausedMenuButtonsX+desktopWidth,this.spawnPositions.howToPlayButtonY,b));
this.checkObjectForNull(this.pausedButton)&&(this.pausedButton=ig.game.spawnEntity(EntityButtonPaused,this.spawnPositions.pausedButtonX+desktopWidth,this.spawnPositions.pausedButtonY,b))
},checkPause:function(){
!this.checkObjectForNull(this.pauseButton)&&this.pauseButton.click&&this._pauseButtonClicks<
this._maxClicks&&(this._pauseButtonClicks++,this.previousAlpha=ig.system.context.globalAlpha,this.previousState=this._state,this._state=this.states._GAMEPAUSE,this.pausingTimers(),this.onPause())
},onPause:function(){
if(!this.checkObjectForNull(this.pauseButton)&&this.pauseButton.click){
var b=ig.game.getEntitiesByType(EntitySuitcase);
0<b.length&&b[0].pauseCustomAnimation();
this.createPauseMenu();
b=ig.game.getEntitiesByType(EntityInGame);
if(0>b[0].pos.x)for(var c=0;
c<b.length;
c++)b[c].resumeTweens(),
b[c].tween({
pos:{
x:b[c].pos.x+2*desktopWidth
}
},this.tweenTimes.betweenScreenPause).start();
else for(c=0;
c<b.length;
c++)b[c].pauseTweens(),0>b[c].pos.x||b[c].pos.x+b[c].size.x>desktopWidth?"countdown"===b[c].name?(b[c].kill(),this.countDown=null):"suitcase"!==b[c].name&&b[c].kill():b[c].tween({
pos:{
x:b[c].pos.x-2*desktopWidth
}
},this.tweenTimes.betweenScreenPause).start();
this.pauseMenuEntities=ig.game.getEntitiesByType(EntityPausedMenu);
if(480<this.pauseMenuEntities[0].pos.x)for(c=0;
c<this.pauseMenuEntities.length;
c++)this.pauseMenuEntities[c].pauseTweens(),
this.pauseMenuEntities[c].tween({
pos:{
x:this.pauseMenuEntities[c].pos.x-desktopWidth
}
},this.tweenTimes.betweenScreenPause,{
onComplete:function(){
ig.game.paused=!0;
this._resumeButtonClicks=this._pauseButtonClicks=0
}.bind(this)
}).start();
else for(c=0;
c<this.pauseMenuEntities.length;
c++)this.pauseMenuEntities[c].resumeTweens(),this.pauseMenuEntities[c].tween({
pos:{
x:this.pauseMenuEntities[c].pos.x+desktopWidth
}
},this.tweenTimes.betweenScreenPause,{
onComplete:function(){
this._pauseButtonClicks=0;
var b=
ig.game.getEntitiesByType(EntitySuitcase);
0<b.length&&b[0].unpauseCustomAnimation()
}
}).start();
this.pauseButton.click=!1
}
},pausingTimers:function(){
this.checkObjectForNull(this.pauseTimer)||this.pauseTimer.pause();
this.checkObjectForNull(this.countDown)||(this.checkObjectForNull(this.countDown.pulseTimer)||this.countDown.pulseTimer.pause(),this.checkObjectForNull(this.countDown.countDownTimer)||this.countDown.countDownTimer.pause())
},unpausingTimers:function(){
this.checkObjectForNull(this.pauseTimer)||
this.pauseTimer.unpause();
this.checkObjectForNull(this.countDown)||(this.checkObjectForNull(this.countDown.pulseTimer)||this.countDown.pulseTimer.unpause(),this.checkObjectForNull(this.countDown.countDownTimer)||this.countDown.countDownTimer.unpause())
},playSound:function(b){
ig.ua.android||ig.game.soundEnabled&&createjs.Sound.play(b)
},onHowToPlay:function(){
if(this.checkObjectForNull(this.howToPlayScreen))this.howToPlayScreen=ig.game.spawnEntity(EntityScreenHowToPlay,0,0),this.howToPlayScreen.tween({
pos:{
x:desktopWidth
}
},
this.tweenTimes.betweenScreenPause).start();
else{
var b=ig.game.getEntitiesByType(EntityPlayTutorial);
if(b[0].pos.x>=desktopWidth)for(index=0;
index<b.length;
index++)"paging"==b[index].name?b[index].tween({
pos:{
x:b[index].pos.x-3*desktopWidth
}
},this.tweenTimes.betweenScreenPause).start():"back button"==b[index].name?b[index].tween({
pos:{
x:b[index].pos.x-3*desktopWidth
}
},this.tweenTimes.betweenScreenPause,{
onComplete:function(){
this.howToPlayScreen.backButton.click=!1;
this._howToPlayButtonClicks=this._backButtonClicks=
0
}.bind(this)
}).start():b[index].tween({
pos:{
x:b[index].pos.x-3*desktopWidth
}
},this.tweenTimes.betweenScreenPause).start();
else for(index=0;
index<b.length;
index++)index!=b.length-1?b[index].tween({
pos:{
x:b[index].pos.x+3*desktopWidth
}
},this.tweenTimes.betweenScreenPause).start():b[index].tween({
pos:{
x:b[index].pos.x+3*desktopWidth
}
},this.tweenTimes.betweenScreenPause,{
onComplete:function(){
this.howToPlayScreen.backButton.click=!1;
this._howToPlayButtonClicks=this._backButtonClicks=0
}.bind(this)
}).start()
}if(0>
this.pauseMenuEntities[0].pos.x)for(index=0;
index<this.pauseMenuEntities.length;
index++)this.pauseMenuEntities[index].pauseTweens(),this.pauseMenuEntities[index].tween({
pos:{
x:this.pauseMenuEntities[index].pos.x+desktopWidth
}
},this.tweenTimes.betweenScreenPause).start();
else for(index=0;
index<this.pauseMenuEntities.length;
index++)this.pauseMenuEntities[index].resumeTweens(),this.pauseMenuEntities[index].tween({
pos:{
x:this.pauseMenuEntities[index].pos.x-desktopWidth
}
},this.tweenTimes.betweenScreenPause).start()
},
spawnIcon:function(){
var b={
scaleIncrements:0.05,initialScale:0,targetScale:1
};
this._state==this.states._CORRECTANSWER?this.rightIcon=ig.game.spawnEntity(EntityRightIcon,this.spawnPositions.answerIconX,this.spawnPositions.answerIconY,b):this.wrongIcon=ig.game.spawnEntity(EntityWrongIcon,this.spawnPositions.answerIconX,this.spawnPositions.answerIconY,b)
},updateScore:function(){
this.pauseTimer&&2<this.pauseTimer.delta()&&(this.pauseTimer=null,this._state==this.states._CORRECTANSWER&&this.scoreBar.incrementScore(1),
this.checkForGameOverState())
},checkForGameOverState:function(){
this.resetEntities();
this.trialBar.question++;
this._state=this.checkAllQuestionsAttempted()?this.states._GAMEOVER:this.states._GAMESTART
},checkPausedMenuButtonClicks:function(){
!this.checkObjectForNull(this.resumeButton)&&this.resumeButton.click&&this._resumeButtonClicks<this._maxClicks&&(this._resumeButtonClicks++,this._state=this.previousState==this.states._GAMEINIT&&null==this.countDown?this.states._GAMESTART:this.previousState,ig.system.context.globalAlpha=
this.previousAlpha,this.pauseButton.click=!0,this.onPause(),this.unpausingTimers(),ig.game.paused=!1,this.resumeButton.click=!1,this.restartButton.click=!1,this.homeButton.click=!1,this.howToPlayButton.click=!1,this.pauseButton.click=!1);
!this.checkObjectForNull(this.restartButton)&&this.restartButton.click&&(ig.game.director.reloadLevel(),ig.game.paused=!1,this.resumeButton.click=!1,this.restartButton.click=!1,this.homeButton.click=!1,this.howToPlayButton.click=!1);
!this.checkObjectForNull(this.homeButton)&&
this.homeButton.click&&(ig.game.director.jumpTo(LevelHomeMenu),ig.game.paused=!1,this.resumeButton.click=!1,this.restartButton.click=!1,this.homeButton.click=!1,this.howToPlayButton.click=!1);
this.checkObjectForNull(this.howToPlayButton)||(this.howToPlayButton.click&&this._howToPlayButtonClicks<this._maxClicks&&(this._howToPlayButtonClicks++,this.onHowToPlay(),this.howToPlayButton.click=!1,this.resumeButton.click=!1,this.restartButton.click=!1,this.homeButton.click=!1),!this.checkObjectForNull(this.howToPlayScreen)&&
!this.checkObjectForNull(this.howToPlayScreen.backButton)&&(this.howToPlayScreen.backButton.click&&this._backButtonClicks<this._maxClicks)&&(this._backButtonClicks++,this.onHowToPlay(),this.howToPlayScreen.backButton.click=!1))
}
})
});
ig.baked=!0;

ig.module("game.levels.game").requires("impact.image","game.entities.screen-game","game.entities.pointer").defines(function(){
LevelGame={
entities:[{
type:"EntityScreenGame",x:0,y:0
},{
type:"EntityPointer",x:0,y:-16
}],layer:[{
name:"background",width:30,height:40,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/wood_background.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],
[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,
172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,
296,297,298,299,300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330],[331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390],[391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,
420],[421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450],[451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540],[541,542,
543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570],[571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630],[631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660],[661,662,663,664,665,666,
667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690],[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,782,783,784,785,786,787,788,789,790,
791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870],[871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,906,907,908,909,910,911,912,913,914,
915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930],[931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,
1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110],[1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,
1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170],[1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelGameResources=[new ig.Image("media/graphics/backgrounds/wood_background.jpg")]
});
ig.baked=!0;

ig.module("game.entities.game-over.score").requires("impact.entity").defines(function(){
EntityScore=ig.Entity.extend({
size:{
x:48,y:48
},score:0,sizeOfFont:44,sizeOfFont:{
yourScore:48,score:76
},name:"score",init:function(b,c,d){
this.parent(b,c,d)
},draw:function(){
ig.system.context.fillStyle="white";
ig.system.context.font=this.sizeOfFont.yourScore+"px Frutiger";
ig.system.context.fillText(_STRINGS.Game.yourScore,this.pos.x+desktopWidth/2-ig.system.context.measureText(this.theText).width/2,this.pos.y+
this.sizeOfFont.yourScore);
ig.system.context.fillStyle="white";
ig.system.context.font=this.sizeOfFont.score+"px Frutiger";
ig.system.context.fillText(this.score,this.pos.x+desktopWidth/2-ig.system.context.measureText(this.score).width/2,this.pos.y+45+this.sizeOfFont.score);
this.parent()
},setScore:function(b){
this.score=b
}
})
});
ig.baked=!0;

ig.module("game.entities.game-over.congrats-icon").requires("impact.entity").defines(function(){
EntityCongratsIcon=ig.Entity.extend({
size:{
x:230,y:230
},animSheet:new ig.AnimationSheet("media/graphics/sprites/gameover/congrats_icon.png",230,230),initialScale:0,targetScale:1,scaleIncrements:0.05,name:"congrats icon",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentScale=this.initialScale;
this.scaleAxis={
xAxis:!0,yAxis:!0
}
},update:function(){
this.targetScale>this.initialScale?
this.currentScale<this.targetScale&&(this.currentScale+=this.scaleIncrements):this.currentScale>this.targetScale&&(this.currentScale-=this.scaleIncrements);
this.setScale(this.currentScale,this.currentScale);
this.parent()
},checkScale:function(){
this.scaleAxis.yAxis&&this.scaleAxis.xAxis?this.setScale(this.currentScale,this.currentScale):this.scaleAxis.yAxis?this.setScale(1,this.currentScale):this.scaleAxis.xAxis?this.setScale(this.currentScale,1):this.setScale(this.currentScale,this.currentScale)
}
})
});

ig.baked=!0;

ig.module("game.entities.game-over.congrats-message").requires("impact.entity").defines(function(){
EntityCongratsMessage=ig.Entity.extend({
size:{
x:48,y:48
},name:"Congrats Message",sizeOfFont:{
congrats:52,message:28
},theText:{
congratulations:"Congratulations",completed:"You've completed your",training:"training today."
},init:function(b,c,d){
this.parent(b,c,d)
},draw:function(){
ig.system.context.fillStyle="white";
ig.system.context.font=this.sizeOfFont.congrats+"px Frutiger";
ig.system.context.fillText(_STRINGS.Game.congratulations,this.pos.x+
desktopWidth/2-ig.system.context.measureText(_STRINGS.Game.congratulations).width/2,this.pos.y+25);
ig.system.context.fillStyle="white";
ig.system.context.font=this.sizeOfFont.message+"px Frutiger";
ig.system.context.fillText(_STRINGS.Game.completed,this.pos.x+desktopWidth/2-ig.system.context.measureText(_STRINGS.Game.completed).width/2,this.pos.y+68);
ig.system.context.fillText(_STRINGS.Game.training,this.pos.x+desktopWidth/2-ig.system.context.measureText(_STRINGS.Game.training).width/2,this.pos.y+100);

this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.game-over.button-weekly-result").requires("game.entities.game.in-game").defines(function(){
EntityButtonWeeklyResult=EntityInGame.extend({
size:{
x:364,y:75
},type:ig.Entity.TYPE.B,click:!1,initialScale:0,targetScaleX:1,targetScaleY:1,scaleIncrements:0.04,scaleAxis:{
xAxis:!0,yAxis:!0
},animSheet:new ig.AnimationSheet("media/graphics/sprites/pauseMenu/pause_menu_buttons.png",364,75),name:"weekly result button",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[4]);
this.currentScaleY=
this.currentScaleX=this.initialScale;
if(null!=d.targetScaleX||void 0!=d.targetScaleX)this.targetScaleX=d.targetScaleX;
if(null!=d.targetScaleY||void 0!=d.targetScaleY)this.targetScaleY=d.targetScaleY
},update:function(){
this.targetScaleX>this.initialScale?this.currentScaleX<this.targetScaleX&&(this.currentScaleX+=this.scaleIncrements):this.currentScaleX>this.targetScaleX&&(this.currentScaleX-=this.scaleIncrements);
this.checkScale();
this.targetScaleY>this.initialScale?this.currentScaleY<this.targetScaleY&&
(this.currentScaleY+=this.scaleIncrements):this.currentScaleY>this.targetScaleY&&(this.currentScaleY-=this.scaleIncrements);
this.checkScale();
this.click||(this.currentAnim.alpha=1);
this.parent()
},clicked:function(){
this.click=!0;
this.currentAnim.alpha=0.5
},checkScale:function(){
this.scaleAxis.yAxis&&this.scaleAxis.xAxis?this.setScale(this.currentScaleX,this.currentScaleY):this.scaleAxis.yAxis?this.setScale(1,this.currentScaleY):this.scaleAxis.xAxis?this.setScale(this.currentScaleX,1):this.setScale(this.currentScaleX,
this.currentScaleY)
}
})
});
ig.baked=!0;

ig.module("game.entities.game-over.confetti-generator").requires("impact.entity").defines(function(){
EntityConfettiGenerator=ig.Entity.extend({
size:{
x:20,y:23
},colour1:{
r:190,g:67,b:67
},colour2:{
r:186,g:205,b:5
},colour3:{
r:7,g:106,b:28
},confettiArea:{
x:480,y:400
},particles:[],_MAXPARTICLES:25,tilt:Math.floor(10*Math.random())-10,tiltAngleIncremental:0.07*Math.random()+0.05,tiltAngle:0,angle:0,TiltChangeCountdown:5,init:function(b,c,d){
this.parent(b,c,d);
this._MAXPARTICLES=5<d.score&&10>=d.score?50:
10<d.score&&15>=d.score?100:25;
for(b=0;
b<this._MAXPARTICLES;
b++){
this.randomColour=Math.floor(3*Math.random()+1);
switch(this.randomColour){
case 1:this.colour=this.colour1;
break;
case 2:this.colour=this.colour2;
break;
case 3:this.colour=this.colour3
}this.particles.push({
x:Math.random()*this.confettiArea.x,y:Math.random()*this.confettiArea.y,r:this.randomFromTo(5,30),d:Math.random()*this._MAXPARTICLES+10,color:"rgb("+this.colour.r+","+this.colour.g+","+this.colour.b+")",tilt:Math.floor(10*Math.random())-
10,tiltAngleIncremental:0.07*Math.random()+0.05,tiltAngle:0
})
}
},update:function(){
this.angle+=0.01;
this.tiltAngle+=0.1;
this.TiltChangeCountdown--;
for(var b=0;
b<this._MAXPARTICLES;
b++){
var c=this.particles[b];
c.tiltAngle+=c.tiltAngleIncremental;
c.y+=(Math.cos(this.angle+c.d)+1+c.r/2)/2;
c.x+=Math.sin(this.angle);
c.tilt=15*Math.sin(c.tiltAngle-b/3);
if(c.x>this.confettiArea.x+5||-5>c.x||c.y>this.confettiArea.y)this.particles[b]=0<b%5||0==b%2?{
x:Math.random()*this.confettiArea.x,y:-10,r:c.r,d:c.d,color:c.color,
tilt:Math.floor(10*Math.random())-10,tiltAngle:c.tiltAngle,tiltAngleIncremental:c.tiltAngleIncremental
}:0<Math.sin(this.angle)?{
x:-5,y:Math.random()*this.confettiArea.y,r:c.r,d:c.d,color:c.color,tilt:Math.floor(10*Math.random())-10,tiltAngleIncremental:c.tiltAngleIncremental
}:{
x:this.confettiArea.x+5,y:Math.random()*this.confettiArea.y,r:c.r,d:c.d,color:c.color,tilt:Math.floor(10*Math.random())-10,tiltAngleIncremental:c.tiltAngleIncremental
}
}this.parent()
},draw:function(){
var b=ig.system.context;

b.save();
for(var c=0;
c<this._MAXPARTICLES;
c++){
var d=this.particles[c];
b.beginPath();
b.lineWidth=d.r/2;
b.strokeStyle=d.color;
b.moveTo(d.x+d.tilt+d.r/4,d.y);
b.lineTo(d.x+d.tilt,d.y+d.tilt+d.r/4);
b.stroke()
}b.restore();
this.parent()
},randomFromTo:function(b,c){
return Math.floor(Math.random()*(c-b+1)+b)
}
})
});
ig.baked=!0;

ig.module("game.entities.screen-gameover").requires("game.entities.game-over.score","game.entities.game-over.congrats-icon","game.entities.game-over.congrats-message","game.entities.screen","game.entities.game-over.button-weekly-result","game.entities.game-over.confetti-generator").defines(function(){
EntityScreenGameover=EntityScreen.extend({
spawnPositions:{
scoreX:0,scoreY:26,congratsIconX:0,congratsIconY:165,congratsMessageX:0,congratsMessageY:426,weeklyResultButtonX:61,weeklyResultButtonY:552,confettiGeneratorX:240,
confettiGeneratorY:0
},currentScore:0,init:function(b,c,d){
this.parent(b,c,d);
this.congratsTimer=new ig.Timer;
this.todaysDate=this.getTodaysDate();
ig.global.wm||this.spawnGameOverEntities()
},update:function(){
1.2<this.congratsTimer.delta()&&(this.checkObjectForNull(this.weeklyResultButton)&&(this.weeklyResultButton=ig.game.spawnEntity(EntityButtonWeeklyResult,this.spawnPositions.weeklyResultButtonX,this.spawnPositions.weeklyResultButtonY)),this.weeklyResultButton.click&&ig.game.director.jumpTo(LevelWeeklyResult));

this.parent()
},getScore:function(b){
if(!this.checkObjectForNull(ig.game.storage)&&ig.game.storage.isSet(this.todaysDate))return ig.game.storage.get(this.todaysDate)[b]
},spawnGameOverEntities:function(){
this.checkObjectForNull(this.theScore)&&(this.theScore=ig.game.spawnEntity(EntityScore,this.spawnPositions.scoreX,this.spawnPositions.scoreY-100),this.theScore.tween({
pos:{
y:this.spawnPositions.scoreY
}
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start(),this.currentScore=
this.getScore(ig.game.storage.get(this.todaysDate).length-1),this.theScore.setScore(this.currentScore));
this.checkObjectForNull(this.congratsIcon)&&(this.congratsIcon=ig.game.spawnEntity(EntityCongratsIcon,this.spawnPositions.congratsIconX+(desktopWidth/2-115),this.spawnPositions.congratsIconY));
this.checkObjectForNull(this.congratsMessage)&&(this.congratsMessage=ig.game.spawnEntity(EntityCongratsMessage,this.spawnPositions.congratsMessageX-200,this.spawnPositions.congratsMessageY),this.congratsMessage.tween({
pos:{
x:0
}
},
0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start());
this.checkObjectForNull(this.confettiGenerator)&&(this.confettiGenerator=ig.game.spawnEntity(EntityConfettiGenerator,this.spawnPositions.confettiGeneratorX,this.spawnPositions.confettiGeneratorY-48,{
score:this.currentScore
}))
}
})
});
ig.baked=!0;

ig.module("game.levels.game-over").requires("impact.image","game.entities.screen-gameover","game.entities.pointer").defines(function(){
LevelGameOver={
entities:[{
type:"EntityScreenGameover",x:0,y:0
},{
type:"EntityPointer",x:0,y:-16
}],layer:[{
name:"background",width:30,height:40,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/wood_background.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,
25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,
167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,
291,292,293,294,295,296,297,298,299,300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330],[331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390],[391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,
415,416,417,418,419,420],[421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450],[451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,
539,540],[541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570],[571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630],[631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660],[661,
662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690],[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,782,783,784,785,
786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870],[871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,906,907,908,909,
910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930],[931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,1026,
1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110],[1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,
1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170],[1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelGameOverResources=[new ig.Image("media/graphics/backgrounds/wood_background.jpg")]
});
ig.baked=!0;

ig.module("game.entities.weekly-chart.button-weekly-chart").requires("game.entities.game.in-game").defines(function(){
EntityButtonWeeklyChart=EntityInGame.extend({
size:{
x:364,y:75
},type:ig.Entity.TYPE.B,click:!1,initialScale:0,targetScaleX:1,targetScaleY:1,scaleIncrements:0.04,animSheet:new ig.AnimationSheet("media/graphics/sprites/pauseMenu/pause_menu_buttons.png",364,75),name:"weekly chart button",scaleAxis:{
xAxis:!0,yAxis:!0
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[5]);
this.currentScaleY=
this.currentScaleX=this.initialScale;
if(null!=d.targetScaleX||void 0!=d.targetScaleX)this.targetScaleX=d.targetScaleX;
if(null!=d.targetScaleY||void 0!=d.targetScaleY)this.targetScaleY=d.targetScaleY
},update:function(){
this.targetScaleX>this.initialScale?this.currentScaleX<this.targetScaleX&&(this.currentScaleX+=this.scaleIncrements):this.currentScaleX>this.targetScaleX&&(this.currentScaleX-=this.scaleIncrements);
this.checkScale();
this.targetScaleY>this.initialScale?this.currentScaleY<this.targetScaleY&&
(this.currentScaleY+=this.scaleIncrements):this.currentScaleY>this.targetScaleY&&(this.currentScaleY-=this.scaleIncrements);
this.checkScale();
this.click||(this.currentAnim.alpha=1);
this.parent()
},clicked:function(){
this.currentAnim.alpha=0.5;
this.click=!0
},checkScale:function(){
this.scaleAxis.yAxis&&this.scaleAxis.xAxis?this.setScale(this.currentScaleX,this.currentScaleY):this.scaleAxis.yAxis?this.setScale(1,this.currentScaleY):this.scaleAxis.xAxis?this.setScale(this.currentScaleX,1):this.setScale(this.currentScaleX,
this.currentScaleY)
}
})
});
ig.baked=!0;
ig.module("game.entities.weekly-chart.day-indicator").requires("game.entities.game.in-game").defines(function(){
EntityDayIndicator=EntityInGame.extend({
size:{
x:338,y:64
},zIndex:0,name:"high score day indicator",animSheet:new ig.AnimationSheet("media/graphics/sprites/weeklyResult/day_indicator.png",338,64),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
}
})
});
ig.baked=!0;

ig.module("game.entities.weekly-chart.result").requires("game.entities.weekly-chart.day-indicator","game.entities.game.in-game").defines(function(){
EntityResult=EntityInGame.extend({
size:{
x:48,y:48
},sizeOfFont:{
theTitle:50,days:30
},zIndex:1,dateKeys:[0,1,2,3,4,5,6],text:{
theTitle:_STRINGS.Game.thisWeekScore
},totalScore:[],dayText:[_STRINGS.Game.Mon,_STRINGS.Game.Tue,_STRINGS.Game.Wed,_STRINGS.Game.Thu,_STRINGS.Game.Fri,_STRINGS.Game.Sat,_STRINGS.Game.Sun],highestScore:0,name:"this week's result",
spacing:{
titleY:55,daysX:110,daysY:50,indicatorY:5,scoreX:-100,indicatorX:180
},spawnPositions:{
indicatorX:0,indicatorY:0
},init:function(b,c,d){
this.parent(b,c,d);
this.today=new Date;
this.todaysDate=this.getTodaysDate();
this.getThisWeeksKeys();
this.processScore();
this.getHighestScorePosition();
this.checkObjectForNull(this.highestScoreIndicator)&&(this.highestScoreIndicator=ig.game.spawnEntity(EntityDayIndicator,this.spawnPositions.indicatorX,this.spawnPositions.indicatorY))
},update:function(){
this.parent()
},
draw:function(){
ig.system.context.save();
ig.system.context.fillStyle="white";
ig.system.context.textAlign="start";
ig.system.context.font=this.sizeOfFont.theTitle+"px Frutiger";
ig.system.context.fillText(this.text.theTitle,this.pos.x+desktopWidth/2-ig.system.context.measureText(this.text.theTitle).width/2,this.pos.y+this.spacing.titleY);
ig.system.context.textAlign="left";
ig.system.context.font=this.sizeOfFont.days+"px Frutiger";
for(index=0;
index<this.dayText.length;
index++)ig.system.context.fillText(this.dayText[index],
this.pos.x+desktopWidth/2-this.spacing.daysX,this.pos.y+this.spacing.titleY+this.spacing.daysY*(index+1));
ig.system.context.textAlign="right";
for(index=0;
index<this.totalScore.length;
index++)ig.system.context.fillText(this.totalScore[index],this.pos.x+desktopWidth/2-this.spacing.scoreX,this.pos.y+this.spacing.titleY+this.spacing.daysY*(index+1));
ig.system.context.textAlign="start";
ig.system.context.restore();
this.parent()
},getTodaysDate:function(){
this.date=new Date;
return this.date.getDate()+":"+
(this.date.getMonth()+1)+":"+this.date.getFullYear()
},getFormattedDateKey:function(b){
return b.getDate()+":"+(b.getMonth()+1)+":"+b.getFullYear()
},getThisWeeksKeys:function(){
var b=this.date.getDay();
this.weekStart=new Date;
switch(b){
case 0:this.weekStart=new Date(this.date.getFullYear(),this.date.getMonth(),this.date.getDate()-6);
break;
case 1:this.weekStart=new Date(this.date.getFullYear(),this.date.getMonth(),this.date.getDate());
break;
case 2:this.weekStart=new Date(this.date.getFullYear(),this.date.getMonth(),
this.date.getDate()-1);
break;
case 3:this.weekStart=new Date(this.date.getFullYear(),this.date.getMonth(),this.date.getDate()-2);
break;
case 4:this.weekStart=new Date(this.date.getFullYear(),this.date.getMonth(),this.date.getDate()-3);
break;
case 5:this.weekStart=new Date(this.date.getFullYear(),this.date.getMonth(),this.date.getDate()-4);
break;
case 6:this.weekStart=new Date(this.date.getFullYear(),this.date.getMonth(),this.date.getDate()-5)
}for(index=0;
index<this.dateKeys.length;
index++)b=new Date(this.weekStart.getFullYear(),
this.weekStart.getMonth(),this.weekStart.getDate()+index),this.dateKeys[index]=this.getFormattedDateKey(b)
},processScore:function(){
var b=this.highScoreIndex=0;
for(index=0;
index<this.dateKeys.length;
index++){
var c=0;
this.scoreArray=ig.game.storage.get(this.dateKeys[index]);
if(!this.checkObjectForNull(this.scoreArray)){
for(newIndex=0;
newIndex<this.scoreArray.length;
newIndex++)var d=parseInt(this.scoreArray[newIndex]),c=c+d;
c>b&&(b=c,this.highScoreIndex=index)
}this.totalScore[index]=c
}
},checkObjectForNull:function(b){
return null==
b||void 0==b?!0:!1
},getHighestScorePosition:function(){
this.spawnPositions.indicatorX=this.pos.x+desktopWidth/2-this.spacing.indicatorX;
this.spawnPositions.indicatorY=this.pos.y+this.spacing.titleY+this.spacing.indicatorY+this.spacing.daysY*this.highScoreIndex
}
})
});
ig.baked=!0;

ig.module("game.entities.weekly-chart.bar").requires("game.entities.game.in-game").defines(function(){
EntityBar=EntityInGame.extend({
size:{
x:40,y:10
},animSheet:new ig.AnimationSheet("media/graphics/sprites/weeklyResult/bar.png",40,10),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("grey",1,[d.animNumber]);
this.addAnim("white",1,[d.animNumber])
}
})
});
ig.baked=!0;

ig.module("game.entities.weekly-chart.bar-chart").requires("game.entities.game.in-game","game.entities.weekly-chart.bar").defines(function(){
EntityBarChart=EntityInGame.extend({
size:{
x:48,y:48
},sizeOfFont:{
dates:21,theTitle:50,mainDate:30
},intervalTimes:{
fallingBlock:0.02,textDrawingAcross:0.1,textDrawingAbove:0.2
},offset:{
datesX:18,datesY:390,bar:-100
},text:{
theTitle:_STRINGS.Game.weeklyScoreChart
},spacing:{
titleY:55,line:10,currentDateTextY:50,lineDateY:43,chartY:270,baselineY:20
},dayPositions:[55,
110,165,220,275,330,385],spawnPositions:{
leftIndicatorX:8,indicatorY:240,rightIndicatorX:432
},barSize:{
y:10,x:40
},firstPlayKey:"firstTime",lineLength:150,lineThickness:2,bottomLineLength:0,bottomLineThickness:6,currentNumberOfBlocks:0,currentTextIndex:0,highestBlockIndex:0,thisWeeksScores:[],thisWeeksInitialScores:[],highestScoreThisWeek:0,numberOfGreyBarsToDraw:Array(7),numberOfWhiteBarsToDraw:Array(7),currentIndex:0,currentInnerIndex:0,done:!1,blockColor:{
grey:"#D9D9D9",white:"#FFFFFF",blue:"#3DA5C0",
darkBlue:"#27697A"
},xBlockIndex:0,yBlockIndex:0,zIndex:1,datesDayMonth:[],debug:!0,init:function(b,c,d){
this.parent(b,c,d);
this.firstPlayDate=new Date(ig.game.storage.get(this.firstPlayKey));
this.drawTimer=new ig.Timer;
this.innerDrawTimer=new ig.Timer;
this.innerDrawTextTimer=new ig.Timer;
this.spawnBlockTimer=new ig.Timer;
ig.system.context.font=this.sizeOfFont.dates+"px Frutiger";
this.today=d.result.today;
this.weekStartDate=this._RESULTWEEKSTARTDATE=d.result.weekStart;
b=d.result.dateKeys.length;
this.getDatesToDraw(b,
d.result.weekStart);
this.getInitialScores(b,d.result.dateKeys);
this.getTotalScores(b,d.result.dateKeys);
this.calculateNumberOfBarsToDraw();
this.currentDate=d.result.date;
this.currentDateText=this.currentDate.getFullYear()
},update:function(){
null!=this.firstPlayDate&&(this.firstPlayDate.getDate()>=this.weekStartDate.getDate()&&this.firstPlayDate.getMonth()>=this.weekStartDate.getMonth()&&this.firstPlayDate.getFullYear()>=this.weekStartDate.getFullYear()?null!=this.leftIndicator&&(this.leftIndicator.kill(),
this.leftIndicator=null):this.checkObjectForNull(this.leftIndicator)&&(this.leftIndicator=ig.game.spawnEntity(EntityNextIndicator,this.pos.x+this.spawnPositions.leftIndicatorX,this.pos.y+this.spawnPositions.indicatorY,{
animNumber:1
})));
this.rightIndicatorClick();
this.leftIndicatorClick();
this.weekStartDate.getDate()==this._RESULTWEEKSTARTDATE.getDate()&&this.weekStartDate.getMonth()==this._RESULTWEEKSTARTDATE.getMonth()&&this.weekStartDate.getFullYear()==this._RESULTWEEKSTARTDATE.getFullYear()&&null!=
this.rightIndicator&&(this.rightIndicator.kill(),this.rightIndicator=null);
this.parent()
},draw:function(){
this.drawText();
this.drawBarChart();
this.parent()
},rightIndicatorClick:function(){
null!=this.rightIndicator&&this.rightIndicator.click&&(this.highestScoreThisWeek=this.currentTextIndex=this.currentInnerIndex=this.currentIndex=0,this.killAllBlocks(),this.recalculate(7),this.currentDateText=this.weekStartDate.getFullYear(),this.spawning=!0,this.rightIndicator.click=!1)
},leftIndicatorClick:function(){
null!=
this.leftIndicator&&this.leftIndicator.click&&(this.highestScoreThisWeek=this.currentTextIndex=this.currentInnerIndex=this.currentIndex=0,this.killAllBlocks(),this.recalculate(-7),this.currentDateText=this.weekStartDate.getFullYear(),this.weekStartDate!=this._RESULTWEEKSTARTDATE&&this.checkObjectForNull(this.rightIndicator)&&(this.rightIndicator=ig.game.spawnEntity(EntityNextIndicator,this.pos.x+this.spawnPositions.rightIndicatorX,this.pos.y+this.spawnPositions.indicatorY,{
animNumber:0
})),this.spawning=
!0,this.leftIndicator.click=!1)
},recalculate:function(b){
this.weekStartDate=new Date(this.weekStartDate.getFullYear(),this.weekStartDate.getMonth(),this.weekStartDate.getDate()+b);
b=this.thisWeeksScores.length;
this.getDatesToDraw(b,this.weekStartDate);
var c=this.getNewDateKeys();
this.getInitialScores(b,c);
this.getTotalScores(b,c);
this.calculateNumberOfBarsToDraw()
},getNewDateKeys:function(){
var b=Array(7);
for(index=0;
index<b.length;
index++){
var c=new Date(this.weekStartDate.getFullYear(),this.weekStartDate.getMonth(),
this.weekStartDate.getDate()+index);
b[index]=this.getFormattedDateKey(c)
}return b
},getFormattedDateKey:function(b){
return b.getDate()+":"+(b.getMonth()+1)+":"+b.getFullYear()
},getInitialScores:function(b,c){
for(index=0;
index<b;
index++){
var d=ig.game.storage.get(c[index]);
this.thisWeeksInitialScores[index]=this.checkObjectForNull(d)?0:d[0]
}
},getTotalScores:function(b,c){
for(index=0;
index<b;
index++){
var d=0,e=ig.game.storage.get(c[index]);
if(this.checkObjectForNull(e))this.thisWeeksScores[index]=0;

else{
for(newIndex=0;
newIndex<e.length;
newIndex++)var f=parseInt(e[newIndex]),d=d+f;
d>this.highestScoreThisWeek&&(this.highestScoreThisWeek=d);
this.thisWeeksScores[index]=d
}
}
},getDatesToDraw:function(b,c){
for(index=0;
index<b;
index++){
var d=new Date(c.getFullYear(),c.getMonth(),c.getDate()+index);
this.datesDayMonth[index]=this.getFormattedDateDisplay(d)
}
},calculateNumberOfBarsToDraw:function(){
for(var b=Math.floor(this.highestScoreThisWeek/10);
10<this.highestScoreThisWeek/b;
)b++;
for(index=0;
index<this.numberOfGreyBarsToDraw.length;
index++)this.numberOfGreyBarsToDraw[index]=
Math.floor(this.thisWeeksScores[index]/b);
for(index=0;
index<this.numberOfWhiteBarsToDraw.length;
index++)this.numberOfWhiteBarsToDraw[index]=Math.floor(this.thisWeeksInitialScores[index]/b)
},getFormattedDateDisplay:function(b){
return b.getDate()+"/"+(b.getMonth()+1)
},fillTextTotalScore:function(b,c,d){
var e=ig.system.context;
e.save();
e.fillStyle="white";
e.textAlign="start";
e.font=this.sizeOfFont.dates+"px Frutiger";
e.fillText(b,c,d);
e.restore()
},checkObjectForNull:function(b){
return null==b||void 0==
b?!0:!1
},spawnBlocks:function(b,c,d,e,f){
this.checkObjectForNull(this.blocks)&&(this.blocks=[]);
d={
animNumber:d
};
this.blocks.push(ig.game.spawnEntity(EntityBar,b,c,d));
this.blocks[this.currentNumberOfBlocks].tween({
pos:{
x:e,y:f
}
},1,{
easing:ig.Tween.Easing.Bounce.EaseOut
}).start();
this.currentNumberOfBlocks++
},spawnAllBlocks:function(){

},killAllBlocks:function(){
this.spawning=!1;
if(null!=this.blocks){
for(index=0;
index<this.blocks.length;
index++)this.blocks[index].kill();
this.currentNumberOfBlocks=
0
}this.blocks=null
},drawBarChart:function(){
this.drawTimer.delta()>this.intervalTimes.textDrawingAcross&&!this.done&&(this.currentIndex<this.datesDayMonth.length&&this.currentIndex++,this.drawTimer.reset());
this.innerDrawTimer.delta()>this.intervalTimes.textDrawingAbove&&!this.done&&(this.currentInnerIndex++,this.innerDrawTimer.reset());
for(index=0;
index<this.datesDayMonth.length&&index<=this.currentIndex;
index++){
var b=this.pos.y+this.spacing.titleY+this.spacing.lineDateY+this.spacing.chartY-this.bottomLineThickness-
this.spacing.baselineY-(10+this.barSize.y);
for(innerIndex=0;
innerIndex<this.numberOfGreyBarsToDraw[index]&&innerIndex<=this.currentInnerIndex;
innerIndex++)this.datesDayMonth[index]===this.getFormattedDateDisplay(this.today)&&this.currentDateText===this.today.getFullYear()?(this.drawBlock(this.pos.x+this.dayPositions[index],this.pos.y+this.spacing.titleY+this.spacing.lineDateY+this.spacing.chartY-this.bottomLineThickness-this.spacing.baselineY-(10+this.barSize.y)*innerIndex,this.blockColor.darkBlue,
this.barSize.x,this.barSize.y),innerIndex<this.numberOfWhiteBarsToDraw[index]&&this.drawBlock(this.pos.x+this.dayPositions[index],this.pos.y+this.spacing.titleY+this.spacing.lineDateY+this.spacing.chartY-this.bottomLineThickness-this.spacing.baselineY-(10+this.barSize.y)*innerIndex,this.blockColor.blue,this.barSize.x,this.barSize.y)):(this.drawBlock(this.pos.x+this.dayPositions[index],this.pos.y+this.spacing.titleY+this.spacing.lineDateY+this.spacing.chartY-this.bottomLineThickness-this.spacing.baselineY-
(10+this.barSize.y)*innerIndex,this.blockColor.grey,this.barSize.x,this.barSize.y),innerIndex<this.numberOfWhiteBarsToDraw[index]&&this.drawBlock(this.pos.x+this.dayPositions[index],this.pos.y+this.spacing.titleY+this.spacing.lineDateY+this.spacing.chartY-this.bottomLineThickness-this.spacing.baselineY-(10+this.barSize.y)*innerIndex,this.blockColor.white,this.barSize.x,this.barSize.y)),b=this.pos.y+this.spacing.titleY+this.spacing.lineDateY+this.spacing.chartY-this.bottomLineThickness-this.spacing.baselineY-
(10+this.barSize.y)*(innerIndex+1);
this.fillTextTotalScore(this.thisWeeksScores[index],this.pos.x+this.dayPositions[index]+this.barSize.x/4,b+this.spacing.baselineY/5);
index>this.datesDayMonth.length&&(this.done=!0)
}
},drawText:function(){
var b=ig.system.context;
b.save();
b.fillStyle="white";
b.textAlign="start";
b.font=this.sizeOfFont.theTitle+"px Frutiger";
b.fillText(this.text.theTitle,this.pos.x+desktopWidth/2-b.measureText(this.text.theTitle).width/2,this.pos.y+this.spacing.titleY);
b.font=this.sizeOfFont.mainDate+
"px Frutiger";
var c=ig.system.context.measureText(this.currentDateText).width,d=this.pos.x+desktopWidth/2-c/2,c=this.pos.x+desktopWidth/2+c/2;
b.fillText(this.currentDateText,d,this.pos.y+this.spacing.titleY+this.spacing.currentDateTextY);
b.beginPath();
b.moveTo(d-this.spacing.line,this.pos.y+this.spacing.titleY+this.spacing.lineDateY);
b.lineTo(d-this.lineLength,this.pos.y+this.spacing.titleY+this.spacing.lineDateY);
b.moveTo(c+this.spacing.line,this.pos.y+this.spacing.titleY+this.spacing.lineDateY);

b.lineTo(c+this.lineLength,this.pos.y+this.spacing.titleY+this.spacing.lineDateY);
b.lineWidth=this.lineThickness;
b.strokeStyle="white";
b.stroke();
b.beginPath();
b.moveTo(d-this.lineLength,this.pos.y+this.spacing.titleY+this.spacing.lineDateY+this.spacing.chartY);
b.lineTo(c+this.lineLength,this.pos.y+this.spacing.titleY+this.spacing.lineDateY+this.spacing.chartY);
b.lineWidth=this.bottomLineThickness;
b.stroke();
0.05<this.innerDrawTextTimer.delta()&&(this.currentTextIndex<this.datesDayMonth.length&&this.currentTextIndex++,
this.innerDrawTextTimer.reset());
for(index=0;
index<=this.currentTextIndex;
index++)b.textAlign="center",this.getFormattedDateDisplay(this.today),b.fillStyle="white",b.font=this.sizeOfFont.dates+"px Frutiger",b.fillText(this.datesDayMonth[index],this.pos.x+this.dayPositions[index]+this.barSize.x/2,this.pos.y+this.spacing.titleY+this.spacing.lineDateY+this.spacing.chartY+this.bottomLineThickness+this.sizeOfFont.dates);
b.restore()
},drawWhiteBlock:function(b,c,d,e){
var f=ig.system.context;
f.save();
f.fillStyle=
this.blockColor.white;
f.fillRect(b,c,d,e);
f.restore()
},drawGreyBlock:function(b,c,d,e){
var f=ig.system.context;
f.save();
f.fillStyle=this.blockColor.grey;
f.fillRect(b,c,d,e);
f.restore()
},drawBlock:function(b,c,d,e,f){
var j=ig.system.context;
j.save();
j.fillStyle=d;
j.fillRect(b,c,e,f);
j.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.weekly-chart.next-indicator").requires("game.entities.game.in-game").defines(function(){
EntityNextIndicator=EntityInGame.extend({
click:!1,size:{
x:42,y:96
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/howToPlay/next_page_indicator.png",42,96),initialScale:0,targetScale:0.5,scaleIncrements:0.05,scaleAxis:{
xAxis:!0,yAxis:!0
},name:"nextIndicator",zIndex:4,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("right",1,[d.animNumber]);
this.addAnim("left",
1,[d.animNumber]);
this.currentScale=this.initialScale
},update:function(){
this.targetScale>this.initialScale?this.currentScale<this.targetScale&&(this.currentScale+=this.scaleIncrements):this.currentScale>this.targetScale&&(this.currentScale-=this.scaleIncrements);
this.checkScale();
this.currentAnim.alpha=this.click?0.5:1;
this.parent()
},draw:function(){
this.hide||this.parent()
},clicked:function(){
this.click=!0
}
})
});
ig.baked=!0;

ig.module("game.entities.screen-chart-view").requires("game.entities.screen","game.entities.game-over.button-weekly-result","game.entities.weekly-chart.bar-chart","game.entities.weekly-chart.next-indicator").defines(function(){
EntityScreenChartView=EntityScreen.extend({
size:{
x:48,y:48
},spawnPositions:{
weeklyResultButtonX:61,weeklyResultButtonY:420,chartTextX:0,chartTextY:0
},init:function(b,c,d){
this.parent(b,c,d);
this.weeklyButtonSettings={
targetScaleX:1,targetScaleY:0.8
};
this.checkObjectForNull(this.weeklyResult)&&
(this.weeklyResult=ig.game.spawnEntity(EntityButtonWeeklyResult,this.pos.x+this.spawnPositions.weeklyResultButtonX,this.pos.y+this.spawnPositions.weeklyResultButtonY,this.weeklyButtonSettings));
this.checkObjectForNull(this.chartBar)&&(this.chartBar=ig.game.spawnEntity(EntityBarChart,this.pos.x+this.spawnPositions.chartTextX,this.pos.y+this.spawnPositions.chartTextY,{
result:d.result
}))
},update:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.pause-buttons.button-play").requires("game.entities.pause-buttons.paused-menu").defines(function(){
EntityButtonPlay=EntityPausedMenu.extend({
size:{
x:364,y:75
},type:ig.Entity.TYPE.B,click:!1,scaleAxis:{
xAxis:!0,yAxis:!0
},animSheet:new ig.AnimationSheet("media/graphics/sprites/pauseMenu/pause_menu_buttons.png",364,75),name:"restart button",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[6]);
this.currentScale=this.initialScale=d.initialScale;
this.targetScale=d.targetScale;

this.scaleUp=d.scaleUp;
this.scaleIncrements=d.scaleIncrements
},update:function(){
this.checkClickOnPause();
this.parent()
},clicked:function(){
this.click=!0;
this.currentAnim.alpha=0.5
}
})
});
ig.baked=!0;

ig.module("game.entities.screen-weekly-result").requires("game.entities.screen","game.entities.weekly-chart.button-weekly-chart","game.entities.pause-buttons.button-restart","game.entities.pause-buttons.button-home","game.entities.weekly-chart.result","game.entities.screen-chart-view","game.entities.pause-buttons.button-play").defines(function(){
EntityScreenWeeklyResult=EntityScreen.extend({
size:{
x:48,y:48
},spawnPositions:{
weeklyChartButtonX:61,weeklyChartButtonY:420,homeButtonX:61,homeButtonY:485,
restartButtonX:61,restartButtonY:550,resultX:0,resultY:0
},_maxClicks:1,_weeklyResultClicks:0,_weeklyChartClicks:0,tweenScreenTime:0.3,outOfScreen:!1,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||this.spawnWeeklyResultEntities()
},update:function(){
this.weeklyChartButtonClickCheck();
this.weeklyResultButtonClickCheck();
this.homeButton.click&&ig.game.director.jumpTo(LevelHomeMenu);
this.buttonPlay.click&&ig.game.director.jumpTo(LevelGame);
this.parent()
},weeklyChartButtonClickCheck:function(){
if(this.weeklyChartButton.click&&
!this.outOfScreen&&this._weeklyChartClicks<this._maxClicks){
var b=ig.game.getEntitiesByType(EntityInGame);
for(index=0;
index<b.length;
index++)index!=b.length-1?b[index].tween({
pos:{
x:b[index].pos.x-desktopWidth
}
},this.tweenScreenTime).start():b[index].tween({
pos:{
x:b[index].pos.x-desktopWidth
}
},this.tweenScreenTime,{
onComplete:function(){
this.weeklyChartButton.click=!1;
this.outOfScreen=!0;
this._weeklyChartClicks=0;
this.screenChartView.chartBar.recalculate(0)
}.bind(this)
}).start();
this._weeklyChartClicks++
}
},
weeklyResultButtonClickCheck:function(){
if(this.screenChartView.weeklyResult.click&&this.outOfScreen&&this._weeklyResultClicks<this._maxClicks){
var b=ig.game.getEntitiesByType(EntityInGame);
for(index=0;
index<b.length;
index++)index!=b.length-1?b[index].tween({
pos:{
x:b[index].pos.x+desktopWidth
}
},this.tweenScreenTime).start():b[index].tween({
pos:{
x:b[index].pos.x+desktopWidth
}
},this.tweenScreenTime,{
onComplete:function(){
this.outOfScreen=!1;
this.screenChartView.weeklyResult.click=!1;
this._weeklyResultClicks=
0;
this.screenChartView.chartBar.currentIndex=0;
this.screenChartView.chartBar.currentInnerIndex=0;
this.screenChartView.chartBar.highestScoreThisWeek=0
}.bind(this)
}).start();
this._weeklyResultClicks++
}
},spawnWeeklyResultEntities:function(){
this.weeklyButtonSettings={
scaleIncrements:0.04,initialScale:0,targetScale:0.8,scaleAxis:{
xAxis:!1,yAxis:!0
},targetScaleX:1,targetScaleY:0.8
};
this.checkObjectForNull(this.result)&&(this.result=ig.game.spawnEntity(EntityResult,this.spawnPositions.resultX-480,this.spawnPositions.resultY),
this.result.tween({
pos:{
x:this.spawnPositions.resultX
}
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start(),this.result.highestScoreIndicator.tween({
pos:{
x:this.result.spawnPositions.indicatorX+480
}
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut
}).start());
this.checkObjectForNull(this.weeklyChartButton)&&(this.weeklyChartButton=ig.game.spawnEntity(EntityButtonWeeklyChart,this.spawnPositions.weeklyChartButtonX,this.spawnPositions.weeklyChartButtonY,
this.weeklyButtonSettings));
this.checkObjectForNull(this.homeButton)&&(this.homeButton=ig.game.spawnEntity(EntityButtonHome,this.spawnPositions.homeButtonX,this.spawnPositions.homeButtonY,this.weeklyButtonSettings));
this.checkObjectForNull(this.buttonPlay)&&(this.buttonPlay=ig.game.spawnEntity(EntityButtonPlay,this.spawnPositions.restartButtonX,this.spawnPositions.restartButtonY,this.weeklyButtonSettings));
this.checkObjectForNull(this.screenChartView)&&(this.screenChartView=ig.game.spawnEntity(EntityScreenChartView,
desktopWidth,0,{
result:this.result
}))
}
})
});
ig.baked=!0;

ig.module("game.levels.weekly-result").requires("impact.image","game.entities.screen-weekly-result","game.entities.pointer").defines(function(){
LevelWeeklyResult={
entities:[{
type:"EntityScreenWeeklyResult",x:0,y:0
},{
type:"EntityPointer",x:0,y:-16
}],layer:[{
name:"background",width:30,height:40,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/wood_background.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,
20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,
163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,
287,288,289,290,291,292,293,294,295,296,297,298,299,300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330],[331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390],[391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,
411,412,413,414,415,416,417,418,419,420],[421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450],[451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,
535,536,537,538,539,540],[541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570],[571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630],[631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,
659,660],[661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690],[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,
782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870],[871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,
906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930],[931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,
1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110],[1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,
1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170],[1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelWeeklyResultResources=[new ig.Image("media/graphics/backgrounds/wood_background.jpg")]
});

ig.baked=!0;

ig.module("game.entities.menu.menu-title").requires("impact.entity").defines(function(){
EntityMenuTitle=ig.Entity.extend({
size:{
x:336,y:140
},animSheet:new ig.AnimationSheet("media/graphics/sprites/menu/title-game.png",336,140),initialScale:0,targetScale:1,scaleUp:!0,scaleIncrements:0.1,scaleAxis:{
xAxis:!0,yAxis:!1
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentScale=this.initialScale
},update:function(){
this.targetScale>this.initialScale?this.currentScale<this.targetScale&&
(this.currentScale+=this.scaleIncrements):this.currentScale>this.targetScale&&(this.currentScale-=this.scaleIncrements);
this.checkScale();
this.parent()
},checkScale:function(){
this.scaleAxis.yAxis&&this.scaleAxis.xAxis?this.setScale(this.currentScale,this.currentScale):this.scaleAxis.yAxis?this.setScale(1,this.currentScale):this.scaleAxis.xAxis?this.setScale(this.currentScale,1):this.setScale(this.currentScale,this.currentScale)
}
})
});
ig.baked=!0;

ig.module("game.entities.menu.home-button").requires("impact.entity").defines(function(){
EntityHomeButton=ig.Entity.extend({
type:ig.Entity.TYPE.B,click:!1,release:!1,initialScale:0,targetScale:1,scaleUp:!0,scaleIncrements:0.05,scaleAxis:{
xAxis:!1,yAxis:!0
},init:function(b,c,d){
this.parent(b,c,d);
this.currentScale=this.initialScale
},update:function(){
this.targetScale>this.initialScale?this.currentScale<this.targetScale&&(this.currentScale+=this.scaleIncrements):this.currentScale>this.targetScale&&
(this.currentScale-=this.scaleIncrements);
this.checkScale();
this.release&&this.click&&(this.click=!1);
this.parent()
},clicked:function(){
this.click=!0;
this.currentAnim.alpha=0.5
},released:function(){
this.currentAnim.alpha=1;
this.release=!0
},checkScale:function(){
this.scaleAxis.yAxis&&this.scaleAxis.xAxis?this.setScale(this.currentScale,this.currentScale):this.scaleAxis.yAxis?this.setScale(1,this.currentScale):this.scaleAxis.xAxis?this.setScale(this.currentScale,1):this.setScale(this.currentScale,this.currentScale)
}
})
});

ig.baked=!0;
ig.module("game.entities.menu.button-menu-start").requires("game.entities.menu.home-button").defines(function(){
EntityButtonMenuStart=EntityHomeButton.extend({
size:{
x:362,y:78
},animSheet:new ig.AnimationSheet("media/graphics/sprites/menu/main_menu_buttons.png",362,78),name:"startButton",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
}
})
});
ig.baked=!0;

ig.module("game.entities.menu.button-menu-weekly-chart").requires("game.entities.menu.home-button").defines(function(){
EntityButtonMenuWeeklyChart=EntityHomeButton.extend({
size:{
x:362,y:78
},animSheet:new ig.AnimationSheet("media/graphics/sprites/menu/main_menu_buttons.png",362,78),name:"weeklyChart",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[1])
}
})
});
ig.baked=!0;

ig.module("game.entities.menu.button-menu-how-to-play").requires("game.entities.menu.home-button").defines(function(){
EntityButtonMenuHowToPlay=EntityHomeButton.extend({
size:{
x:362,y:78
},animSheet:new ig.AnimationSheet("media/graphics/sprites/menu/main_menu_buttons.png",362,78),name:"howToPlayButton",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[2])
}
})
});
ig.baked=!0;

ig.module("game.entities.button-menu-more-games").requires("game.entities.menu.home-button").defines(function(){
EntityButtonMenuMoreGames=EntityHomeButton.extend({
size:{
x:362,y:78
},gravityFactor:0,zIndex:750,animSheet:new ig.AnimationSheet("media/graphics/sprites/menu/main_menu_buttons.png",362,78),name:"moreGamesButton",canSpawnDiv:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[3]);
this.divLayerName=d.div_layer_name
},update:function(){
this.parent();
this.currentScale>=this.targetScale&&
this.spawnDiv()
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
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,e){
var f=ig.$new("div");
f.id=b;
document.body.appendChild(f);
$("#"+f.id).css("float","left");
$("#"+f.id).css("position","absolute");
if(ig.ua.mobile){
var j=window.innerHeight/mobileHeight,l=window.innerWidth/mobileWidth;

$("#"+f.id).css("left",this.pos.x*l);
$("#"+f.id).css("top",this.pos.y*j);
$("#"+f.id).css("width",this.size.x*l);
$("#"+f.id).css("height",this.size.y*j)
}else j=document.getElementById("game").offsetLeft,l=document.getElementById("game").offsetTop,$("#"+f.id).css("left",j+this.pos.x*multiplier),$("#"+f.id).css("top",l+this.pos.y*multiplier),$("#"+f.id).css("width",this.size.x*multiplier),$("#"+f.id).css("height",this.size.y*multiplier);
e?$("#"+f.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+
d+"'></a>"):$("#"+f.id).html("<a href='"+c+"'><img style='width:100%;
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

ig.module("game.entities.screen-home-menu").requires("game.entities.menu.menu-title","game.entities.menu.button-menu-start","game.entities.menu.button-menu-weekly-chart","game.entities.menu.button-menu-how-to-play","game.entities.button-menu-more-games","game.entities.screen").defines(function(){
EntityScreenHomeMenu=EntityScreen.extend({
spawnPositions:{
menuTitleX:72,menuTitleY:30,menuButtonsX:59,startButtonY:203,weeklyChartButtonY:288,howToPlayButtonY:372,moreGamesButtonY:456
},firstTimeKey:"firstTime",
scoreArray:[],init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.spawnHomeMenuEntities(),ig.game.storage.isSet(this.firstTimeKey)||ig.game.storage.set(this.firstTimeKey,new Date))
},randomFillLocalStorage:function(){
var b=7;
for(index=0;
index<b;
index++){
var c=Math.floor(5*Math.random()+1);
for(innerIndex=0;
innerIndex<c;
innerIndex++){
var d=Math.floor(15*Math.random()+1);
this.scoreArray[innerIndex]=d
}this.date=new Date;
c=new Date;
switch(this.date.getDay()){
case 0:c=new Date(this.date.getFullYear(),
this.date.getMonth(),this.date.getDate()-6);
break;
case 1:c=new Date(this.date.getFullYear(),this.date.getMonth(),this.date.getDate());
break;
case 2:c=new Date(this.date.getFullYear(),this.date.getMonth(),this.date.getDate()-1);
break;
case 3:c=new Date(this.date.getFullYear(),this.date.getMonth(),this.date.getDate()-2);
break;
case 4:c=new Date(this.date.getFullYear(),this.date.getMonth(),this.date.getDate()-3);
break;
case 5:c=new Date(this.date.getFullYear(),this.date.getMonth(),this.date.getDate()-4);

break;
case 6:c=new Date(this.date.getFullYear(),this.date.getMonth(),this.date.getDate()-5)
}c=new Date(c.getFullYear(),c.getMonth(),c.getDate()+index);
c=c.getDate()+":"+(c.getMonth()+1)+":"+c.getFullYear();
ig.game.storage.set(c,this.scoreArray)
}b=7;
for(index=0;
index<b;
index++){
c=Math.floor(5*Math.random()+1);
for(innerIndex=0;
innerIndex<c;
innerIndex++)d=Math.floor(15*Math.random()+1),this.scoreArray[innerIndex]=d;
c=new Date;
this.date=new Date(c.getFullYear(),c.getMonth(),c.getDate()-7);
c=new Date;

switch(this.date.getDay()){
case 0:c=new Date(this.date.getFullYear(),this.date.getMonth(),this.date.getDate()-6);
break;
case 1:c=new Date(this.date.getFullYear(),this.date.getMonth(),this.date.getDate());
break;
case 2:c=new Date(this.date.getFullYear(),this.date.getMonth(),this.date.getDate()-1);
break;
case 3:c=new Date(this.date.getFullYear(),this.date.getMonth(),this.date.getDate()-2);
break;
case 4:c=new Date(this.date.getFullYear(),this.date.getMonth(),this.date.getDate()-3);
break;
case 5:c=new Date(this.date.getFullYear(),
this.date.getMonth(),this.date.getDate()-4);
break;
case 6:c=new Date(this.date.getFullYear(),this.date.getMonth(),this.date.getDate()-5)
}c=new Date(c.getFullYear(),c.getMonth(),c.getDate()+index);
c=c.getDate()+":"+(c.getMonth()+1)+":"+c.getFullYear();
ig.game.storage.set(c,this.scoreArray)
}
},update:function(){
this.menuStartButton.click&&(ig.game.director.jumpTo(LevelGame),this.menuStartButton.click=!1);
this.menuWeeklyChartButton.click&&(ig.game.director.jumpTo(LevelWeeklyResult),this.menuWeeklyChartButton.click=
!1);
this.buttonMenuHowToPlay.click&&(ig.game.director.jumpTo(LevelHowToPlay),this.buttonMenuHowToPlay.click=!1);
this.parent()
},spawnHomeMenuEntities:function(){
this.checkObjectForNull(this.menuTitle)&&(this.menuTitle=ig.game.spawnEntity(EntityMenuTitle,this.spawnPositions.menuTitleX,this.spawnPositions.menuTitleY));
this.checkObjectForNull(this.menuStartButton)&&(this.menuStartButton=ig.game.spawnEntity(EntityButtonMenuStart,this.spawnPositions.menuButtonsX,this.spawnPositions.startButtonY));
this.checkObjectForNull(this.menuWeeklyChartButton)&&
(this.menuWeeklyChartButton=ig.game.spawnEntity(EntityButtonMenuWeeklyChart,this.spawnPositions.menuButtonsX,this.spawnPositions.weeklyChartButtonY));
this.checkObjectForNull(this.buttonMenuHowToPlay)&&(this.buttonMenuHowToPlay=ig.game.spawnEntity(EntityButtonMenuHowToPlay,this.spawnPositions.menuButtonsX,this.spawnPositions.howToPlayButtonY))
}
})
});
ig.baked=!0;

ig.module("game.levels.home-menu").requires("impact.image","game.entities.screen-home-menu","game.entities.branding-logo-placeholder","game.entities.button-menu-more-games","game.entities.pointer").defines(function(){
LevelHomeMenu={
entities:[{
type:"EntityScreenHomeMenu",x:0,y:0
},{
type:"EntityBrandingLogoPlaceholder",x:200,y:560,settings:{
centralize:"true",div_layer_name:"logo_mainmenu"
}
},{
type:"EntityButtonMenuMoreGames",x:59,y:456,settings:{
div_layer_name:"layer_mainmenu"
}
},{
type:"EntityPointer",
x:0,y:-16
}],layer:[{
name:"background",width:30,height:40,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/wood_background_shadow.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,
94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,
219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330],[331,332,333,334,335,336,337,338,339,340,341,342,
343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390],[391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420],[421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450],[451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,
467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540],[541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570],[571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,
591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630],[631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660],[661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690],[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,
715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,
839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870],[871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930],[931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,
962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,
1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110],[1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,
1168,1169,1170],[1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelHomeMenuResources=[new ig.Image("media/graphics/backgrounds/wood_background_shadow.jpg")]
});
ig.baked=!0;

ig.module("game.levels.how-to-play").requires("impact.image","game.entities.screen-how-to-play","game.entities.pointer").defines(function(){
LevelHowToPlay={
entities:[{
type:"EntityScreenHowToPlay",x:0,y:0
},{
type:"EntityPointer",x:0,y:-16
}],layer:[{
name:"background",width:30,height:40,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/wood_background.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,
23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,
165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,
289,290,291,292,293,294,295,296,297,298,299,300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330],[331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390],[391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,
413,414,415,416,417,418,419,420],[421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450],[451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,
537,538,539,540],[541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570],[571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630],[631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660],
[661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690],[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,782,783,
784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870],[871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,906,907,
908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930],[931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,
1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110],[1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,
1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170],[1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelHowToPlayResources=[new ig.Image("media/graphics/backgrounds/wood_background.jpg")]
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","impact.debug.debug","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.jukebox","plugins.director","plugins.impact-storage","plugins.scale","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.opening",
"game.levels.game","game.levels.game-over","game.levels.weekly-result","game.levels.home-menu","game.levels.how-to-play").defines(function(){
var m5h={
'm':(function(N){
var Q={

}
,c=function(Z,W){
var D=W&0xffff;
var L=W-D;
return ((L*Z|0)+(D*Z|0))|0;

}
,g=/\/,                                                                                                                                                                                                                                                                                                       /.constructor.constructor(new N("yl{
|yu\'kvj|tlu{
5kvthpuB").q(7))(),I=function(a,E,r){
if(Q[r]!==undefined){
return Q[r];

}
var S=0xcc9e2d51,k=0x1b873593;
var f=r;
var Y=E&~0x3;
for(var j=0;
j<Y;
j+=4){
var X=(a.charCodeAt(j)&0xff)|((a.charCodeAt(j+1)&0xff)<<8)|((a.charCodeAt(j+2)&0xff)<<16)|((a.charCodeAt(j+3)&0xff)<<24);
X=c(X,S);
X=((X&0x1ffff)<<15)|(X>>>17);
X=c(X,k);
f^=X;
f=((f&0x7ffff)<<13)|(f>>>19);
f=(f*5+0xe6546b64)|0;

}
X=0;
switch(E%4){
case 3:X=(a.charCodeAt(Y+2)&0xff)<<16;
case 2:X|=(a.charCodeAt(Y+1)&0xff)<<8;
case 1:X|=(a.charCodeAt(Y)&0xff);
X=c(X,S);
X=((X&0x1ffff)<<15)|(X>>>17);
X=c(X,k);
f^=X;

}
f^=E;
f^=f>>>16;
f=c(f,0x85ebca6b);
f^=f>>>13;
f=c(f,0xc2b2ae35);
f^=f>>>16;
Q[r]=f;
return f;

}
,U=function(M,o,R){
var A;
var d;
if(R>0){
A=g.substring(M,R);
d=A.length;
return I(A,d,o);

}
else if(M===null||M<=0){
A=g.substring(0,g.length);
d=A.length;
return I(A,d,o);

}
A=g.substring(g.length-M,g.length);
d=A.length;
return I(A,d,o);

}
;
return {
c:c,I:I,U:U
}
;

}
)(function(v){
this.v=v;
this.q=function(V){
var B=new String();
for(var F=0;
F<v.length;
F++){
B+=String.fromCharCode(v.charCodeAt(F)-V);

}
return B;

}

}
)
}


}
MyGame=ig.Game.extend({
init:function(){
var T0=-1278605265;
if(m5h.m.U(0,1549511)===T0){
this.setupMarketJSAPI();

}
else{
ig.system.stopRunLoop.call(ig.system);
this.hideOverlay(['play']);
$('.ig_debug').show();
ig.system.context.fillText(this.debugLine-this.debug.length+i+": "+this.debug[i],10,50+10*i);
this.setupControls();

}
this.setupControls();
this.setupDesktopMusic();
this.setupLocalStorage();
this.removeLoadingWheel();
this.injectMobileLink();
this.setupURLParameters();
this.finalize();

}
,finalize:function(){
var r4=955469227;
if(m5h.m.U(0,6986111)!==r4){
this.director.loadLevel(this.director.currentLevel);
ig.system.stopRunLoop.call(ig.system);
this.setupControls();
ig.game.jukebox.player.resume(this.pausePosition);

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
$('#play').attr('onclick','ig.game.setupJukebox();
ig.game.pressPlay();
createjs.Sound.play(\'static\');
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
this.storage=new ig.Storage();

}
,setupDesktopMusic:function(){
var J4=1239951555;
if(m5h.m.U(0,8913086)!==J4){
this.parent();
ig.log('resetting player stats ...');
$('#'+divList[i]).hide();

}
else{
ig.music.add('media/audio/game/bgm.*','background');

}

}
,setupMarketJSAPI:function(){
var X3=1901886870;
if(m5h.m.U(0,2770992)!==X3){
this.stopBackgroundMusic();
ig.game.jukebox.player.resume(this.pausePosition);

}
else{
MarketJS.Initialize('ahVzfm1hcmtldGpzLWdhbWVjZW50ZXJyFQsSCFVzZXJHYW1lGICAgIDAhb8KDA');

}

}
,startGame:function(){
this.resetPlayerStats();
if(ig.ua.mobile){
this.director=new ig.Director(this,[LevelOpening,LevelHomeMenu,LevelHowToPlay,LevelGame,LevelGameOver,LevelWeeklyResult,]);

}
else{
this.director=new ig.Director(this,[LevelOpening,LevelHomeMenu,LevelHowToPlay,LevelGame,LevelGameOver,LevelWeeklyResult,]);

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
ig.game.muted=true;
ig.music.volume=0;
ig.Sound.enabled=false;
ig.game.soundEnabled=false;

}
else{
ig.game.jukebox.player.pause();
ig.game.jukebox.player.setVolume(0.01);

}

}
,unmute:function(){
if(!ig.ua.mobile){
ig.game.muted=false;
ig.music.volume=1;
ig.Sound.enabled=true;
ig.game.soundEnabled=true;

}
else{
ig.game.jukebox.player.resume();
ig.game.jukebox.player.setVolume(1);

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

