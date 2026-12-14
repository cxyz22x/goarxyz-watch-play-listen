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
SelectPlayer:"Select Player",Win:"You win!",Lose:"You lose!",Option:"OPTIONS",Play:"PLAY",Moregames:"MORE GAMES",
Level:"LEVEL",Score:"Score",Time:"Time",Cuts:"CUTS",Pieces:"PIECES",ScoreUCase:"SCORE",HighScore:"BEST",Second:"SECONDS",TimeLeft:"TIME LEFT",TimesUp:"TIME'S OUT",LevelSelect:"LEVEL SELECT",Go:"Go!",Completed:"LEVEL COMPLETED",Failed:"LEVEL FAILED",Paused:"PAUSED",Settings:"SETTINGS",CutDuration:"CUT DURATION",Penalty1:"TOO MANY PIECES!",Penalty2:"NO CUTS REMAINING!",Penalty3:"TIME'S OUT!",ShapelimitInfo:"Slice the target into $ equal pieces"
},Tutorial:{
Slice1:"Slice the target equally",Slice2Click:["Click+",
"Tap+"],Slice2:"hold, drag, then release to slice"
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
function d(b,y,d){
if(d===c&&1===b.nodeType)if(d="data-"+y.replace(qc,"-$1").toLowerCase(),d=b.getAttribute(d),"string"==typeof d){
try{
d="true"===d?!0:"false"===d?!1:"null"===d?null:+d+""===d?+d:rc.test(d)?g.parseJSON(d):d
}catch(e){

}g.data(b,y,d)
}else d=c;
return d
}function e(b){
for(var c in b)if(!("data"===c&&g.isEmptyObject(b[c]))&&"toJSON"!==c)return!1;
return!0
}function f(){
return!1
}function j(){
return!0
}function p(b){
return!b||!b.parentNode||11===b.parentNode.nodeType
}function m(b,
c){
do b=b[c];
while(b&&1!==b.nodeType);
return b
}function l(b,c,d){
c=c||0;
if(g.isFunction(c))return g.grep(b,function(b,A){
return!!c.call(b,A,b)===d
});
if(c.nodeType)return g.grep(b,function(b){
return b===c===d
});
if("string"==typeof c){
var e=g.grep(b,function(b){
return 1===b.nodeType
});
if(tc.test(c))return g.filter(c,e,!d);
c=g.filter(c,e)
}return g.grep(b,function(b){
return 0<=g.inArray(b,c)===d
})
}function n(b){
var c=sb.split("|");
b=b.createDocumentFragment();
if(b.createElement)for(;
c.length;
)b.createElement(c.pop());

return b
}function q(b,c){
if(1===c.nodeType&&g.hasData(b)){
var d,e,l;
e=g._data(b);
var f=g._data(c,e),u=e.events;
if(u)for(d in delete f.handle,f.events={

},u){
e=0;
for(l=u[d].length;
e<l;
e++)g.event.add(c,d,u[d][e])
}f.data&&(f.data=g.extend({

},f.data))
}
}function r(b,c){
var d;
1===c.nodeType&&(c.clearAttributes&&c.clearAttributes(),c.mergeAttributes&&c.mergeAttributes(b),d=c.nodeName.toLowerCase(),"object"===d?(c.parentNode&&(c.outerHTML=b.outerHTML),g.support.html5Clone&&b.innerHTML&&!g.trim(c.innerHTML)&&
(c.innerHTML=b.innerHTML)):"input"===d&&tb.test(b.type)?(c.defaultChecked=c.checked=b.checked,c.value!==b.value&&(c.value=b.value)):"option"===d?c.selected=b.defaultSelected:"input"===d||"textarea"===d?c.defaultValue=b.defaultValue:"script"===d&&c.text!==b.text&&(c.text=b.text),c.removeAttribute(g.expando))
}function s(b){
return"undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName("*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll("*"):[]
}function t(b){
tb.test(b.type)&&(b.defaultChecked=
b.checked)
}function x(b,c){
if(c in b)return c;
for(var d=c.charAt(0).toUpperCase()+c.slice(1),e=c,g=ub.length;
g--;
)if(c=ub[g]+d,c in b)return c;
return e
}function B(b,c){
return b=c||b,"none"===g.css(b,"display")||!g.contains(b.ownerDocument,b)
}function J(b,c){
for(var d,e,l=[],f=0,u=b.length;
f<u;
f++)d=b[f],d.style&&(l[f]=g._data(d,"olddisplay"),c?(!l[f]&&"none"===d.style.display&&(d.style.display=""),""===d.style.display&&B(d)&&(l[f]=g._data(d,"olddisplay",ca(d.nodeName)))):(e=M(d,"display"),!l[f]&&
"none"!==e&&g._data(d,"olddisplay",e)));
for(f=0;
f<u;
f++)if(d=b[f],d.style&&(!c||"none"===d.style.display||""===d.style.display))d.style.display=c?l[f]||"":"none";
return b
}function C(b,c,d){
return(b=uc.exec(c))?Math.max(0,b[1]-(d||0))+(b[2]||"px"):c
}function D(b,c,d,e){
c=d===(e?"border":"content")?4:"width"===c?1:0;
for(var l=0;
4>c;
c+=2)"margin"===d&&(l+=g.css(b,d+da[c],!0)),e?("content"===d&&(l-=parseFloat(M(b,"padding"+da[c]))||0),"margin"!==d&&(l-=parseFloat(M(b,"border"+da[c]+"Width"))||0)):(l+=
parseFloat(M(b,"padding"+da[c]))||0,"padding"!==d&&(l+=parseFloat(M(b,"border"+da[c]+"Width"))||0));
return l
}function Y(b,c,d){
var e="width"===c?b.offsetWidth:b.offsetHeight,l=!0,f=g.support.boxSizing&&"border-box"===g.css(b,"boxSizing");
if(0>=e||null==e){
e=M(b,c);
if(0>e||null==e)e=b.style[c];
if(va.test(e))return e;
l=f&&(g.support.boxSizingReliable||e===b.style[c]);
e=parseFloat(e)||0
}return e+D(b,c,d||(f?"border":"content"),l)+"px"
}function ca(b){
if(Ua[b])return Ua[b];
var c=g("<"+b+">").appendTo(v.body),
d=c.css("display");
c.remove();
if("none"===d||""===d){
ka=v.body.appendChild(ka||g.extend(v.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!la||!ka.createElement)la=(ka.contentWindow||ka.contentDocument).document,la.write("<!doctype html><html><body>"),la.close();
c=la.body.appendChild(la.createElement(b));
d=M(c,"display");
v.body.removeChild(ka)
}return Ua[b]=d,d
}function F(b,c,d,e){
var l;
if(g.isArray(c))g.each(c,function(c,y){
d||vc.test(b)?e(b,y):F(b+"["+("object"==typeof y?c:"")+"]",
y,d,e)
});
else if(!d&&"object"===g.type(c))for(l in c)F(b+"["+l+"]",c[l],d,e);
else e(b,c)
}function vb(b){
return function(c,d){
"string"!=typeof c&&(d=c,c="*");
var e,l,f=c.toLowerCase().split(ea),u=0,n=f.length;
if(g.isFunction(d))for(;
u<n;
u++)e=f[u],(l=/^\+/.test(e))&&(e=e.substr(1)||"*"),e=b[e]=b[e]||[],e[l?"unshift":"push"](d)
}
}function wa(b,d,e,g,l,f){
l=l||d.dataTypes[0];
f=f||{

};
f[l]=!0;
var u;
l=b[l];
for(var n=0,j=l?l.length:0,q=b===Va;
n<j&&(q||!u);
n++)u=l[n](d,e,g),"string"==typeof u&&(!q||f[u]?u=
c:(d.dataTypes.unshift(u),u=wa(b,d,e,g,u,f)));
return(q||!u)&&!f["*"]&&(u=wa(b,d,e,g,"*",f)),u
}function wb(b,d){
var e,l,f=g.ajaxSettings.flatOptions||{

};
for(e in d)d[e]!==c&&((f[e]?b:l||(l={

}))[e]=d[e]);
l&&g.extend(!0,b,l)
}function xb(){
try{
return new b.XMLHttpRequest
}catch(c){

}
}function yb(){
return setTimeout(function(){
xa=c
},0),xa=g.now()
}function zb(b,c,d){
var e,l=0,f=ya.length,u=g.Deferred().always(function(){
delete n.elem
}),n=function(){
for(var c=xa||yb(),c=Math.max(0,j.startTime+j.duration-c),
d=1-(c/j.duration||0),y=0,e=j.tweens.length;
y<e;
y++)j.tweens[y].run(d);
return u.notifyWith(b,[j,d,c]),1>d&&e?c:(u.resolveWith(b,[j]),!1)
},j=u.promise({
elem:b,props:g.extend({

},c),opts:g.extend(!0,{
specialEasing:{

}
},d),originalProperties:c,originalOptions:d,startTime:xa||yb(),duration:d.duration,tweens:[],createTween:function(c,d){
var y=g.Tween(b,j.opts,c,d,j.opts.specialEasing[c]||j.opts.easing);
return j.tweens.push(y),y
},stop:function(c){
for(var d=0,y=c?j.tweens.length:0;
d<y;
d++)j.tweens[d].run(1);

return c?u.resolveWith(b,[j,c]):u.rejectWith(b,[j,c]),this
}
});
c=j.props;
d=j.opts.specialEasing;
var q,m,r,p;
for(e in c)if(q=g.camelCase(e),m=d[q],r=c[e],g.isArray(r)&&(m=r[1],r=c[e]=r[0]),e!==q&&(c[q]=r,delete c[e]),(p=g.cssHooks[q])&&"expand"in p)for(e in r=p.expand(r),delete c[q],r)e in c||(c[e]=r[e],d[e]=m);
else d[q]=m;
for(;
l<f;
l++)if(e=ya[l].call(j,b,c,j.opts))return e;
var s=j;
g.each(c,function(b,c){
for(var A=(qa[b]||[]).concat(qa["*"]),d=0,y=A.length;
d<y&&!A[d].call(s,b,c);
d++);

});
return g.isFunction(j.opts.start)&&
j.opts.start.call(b,j),g.fx.timer(g.extend(n,{
anim:j,queue:j.opts.queue,elem:b
})),j.progress(j.opts.progress).done(j.opts.done,j.opts.complete).fail(j.opts.fail).always(j.opts.always)
}function O(b,c,d,e,g){
return new O.prototype.init(b,c,d,e,g)
}function za(b,c){
var d,e={
height:b
},g=0;
for(c=c?1:0;
4>g;
g+=2-c)d=da[g],e["margin"+d]=e["padding"+d]=b;
return c&&(e.opacity=e.width=b),e
}function Ab(b){
return g.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var Bb,Aa,v=b.document,xc=b.location,
yc=b.navigator,zc=b.jQuery,Ac=b.$,Cb=Array.prototype.push,X=Array.prototype.slice,Db=Array.prototype.indexOf,Bc=Object.prototype.toString,Wa=Object.prototype.hasOwnProperty,Xa=String.prototype.trim,g=function(b,c){
return new g.fn.init(b,c,Bb)
},Ba=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Cc=/\S/,ea=/\s+/,Dc=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Ec=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Eb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Fc=/^[\],:{

}\s]*$/,Gc=/(?:^|:|,)(?:\s*\[)+/g,Hc=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,
Ic=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,Jc=/^-ms-/,Kc=/-([\da-z])/gi,Lc=function(b,c){
return(c+"").toUpperCase()
},Ca=function(){
v.addEventListener?(v.removeEventListener("DOMContentLoaded",Ca,!1),g.ready()):"complete"===v.readyState&&(v.detachEvent("onreadystatechange",Ca),g.ready())
},Fb={

};
g.fn=g.prototype={
constructor:g,init:function(b,d,e){
var l,f;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&
">"===b.charAt(b.length-1)&&3<=b.length?l=[null,b,null]:l=Ec.exec(b);
if(l&&(l[1]||!d)){
if(l[1])return d=d instanceof g?d[0]:d,f=d&&d.nodeType?d.ownerDocument||d:v,b=g.parseHTML(l[1],f,!0),Eb.test(l[1])&&g.isPlainObject(d)&&this.attr.call(b,d,!0),g.merge(this,b);
if((d=v.getElementById(l[2]))&&d.parentNode){
if(d.id!==l[2])return e.find(b);
this.length=1;
this[0]=d
}return this.context=v,this.selector=b,this
}return!d||d.jquery?(d||e).find(b):this.constructor(d).find(b)
}return g.isFunction(b)?e.ready(b):
(b.selector!==c&&(this.selector=b.selector,this.context=b.context),g.makeArray(b,this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return X.call(this)
},get:function(b){
return null==b?this.toArray():0>b?this[this.length+b]:this[b]
},pushStack:function(b,c,d){
b=g.merge(this.constructor(),b);
return b.prevObject=this,b.context=this.context,"find"===c?b.selector=this.selector+(this.selector?" ":"")+d:c&&(b.selector=this.selector+"."+c+"("+d+")"),b
},each:function(b,
c){
return g.each(this,b,c)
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
return this.pushStack(g.map(this,function(c,d){
return b.call(c,d,c)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Cb,sort:[].sort,splice:[].splice
};

g.fn.init.prototype=g.fn;
g.extend=g.fn.extend=function(){
var b,d,e,l,f,j,u=arguments[0]||{

},n=1,q=arguments.length,m=!1;
"boolean"==typeof u&&(m=u,u=arguments[1]||{

},n=2);
"object"!=typeof u&&!g.isFunction(u)&&(u={

});
for(q===n&&(u=this,--n);
n<q;
n++)if(null!=(b=arguments[n]))for(d in b)e=u[d],l=b[d],u!==l&&(m&&l&&(g.isPlainObject(l)||(f=g.isArray(l)))?(f?(f=!1,j=e&&g.isArray(e)?e:[]):j=e&&g.isPlainObject(e)?e:{

},u[d]=g.extend(m,j,l)):l!==c&&(u[d]=l));
return u
};
g.extend({
noConflict:function(c){
return b.$===
g&&(b.$=Ac),c&&b.jQuery===g&&(b.jQuery=zc),g
},isReady:!1,readyWait:1,holdReady:function(b){
b?g.readyWait++:g.ready(!0)
},ready:function(b){
if(!(!0===b?--g.readyWait:g.isReady)){
if(!v.body)return setTimeout(g.ready,1);
g.isReady=!0;
!0!==b&&0<--g.readyWait||(Aa.resolveWith(v,[g]),g.fn.trigger&&g(v).trigger("ready").off("ready"))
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
return null==b?String(b):Fb[Bc.call(b)]||"object"
},isPlainObject:function(b){
if(!b||"object"!==g.type(b)||b.nodeType||g.isWindow(b))return!1;
try{
if(b.constructor&&!Wa.call(b,"constructor")&&!Wa.call(b.constructor.prototype,"isPrototypeOf"))return!1
}catch(d){
return!1
}for(var e in b);
return e===c||Wa.call(b,e)
},isEmptyObject:function(b){
for(var c in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,c,d){
var e;
return!b||"string"!=typeof b?null:
("boolean"==typeof c&&(d=c,c=0),c=c||v,(e=Eb.exec(b))?[c.createElement(e[1])]:(e=g.buildFragment([b],c,d?null:[]),g.merge([],(e.cacheable?g.clone(e.fragment):e.fragment).childNodes)))
},parseJSON:function(c){
if(!c||"string"!=typeof c)return null;
c=g.trim(c);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(c);
if(Fc.test(c.replace(Hc,"@").replace(Ic,"]").replace(Gc,"")))return(new Function("return "+c))();
g.error("Invalid JSON: "+c)
},parseXML:function(A){
var d,e;
if(!A||"string"!=typeof A)return null;
try{
b.DOMParser?
(e=new DOMParser,d=e.parseFromString(A,"text/xml")):(d=new ActiveXObject("Microsoft.XMLDOM"),d.async="false",d.loadXML(A))
}catch(l){
d=c
}return(!d||!d.documentElement||d.getElementsByTagName("parsererror").length)&&g.error("Invalid XML: "+A),d
},noop:function(){

},globalEval:function(c){
c&&Cc.test(c)&&(b.execScript||function(c){
b.eval.call(b,c)
})(c)
},camelCase:function(b){
return b.replace(Jc,"ms-").replace(Kc,Lc)
},nodeName:function(b,c){
return b.nodeName&&b.nodeName.toLowerCase()===c.toLowerCase()
},
each:function(b,d,e){
var l,f=0,j=b.length,u=j===c||g.isFunction(b);
if(e)if(u)for(l in b){
if(!1===d.apply(b[l],e))break
}else for(;
f<j&&!1!==d.apply(b[f++],e);
);
else if(u)for(l in b){
if(!1===d.call(b[l],l,b[l]))break
}else for(;
f<j&&!1!==d.call(b[f],f,b[f++]);
);
return b
},trim:Xa&&!Xa.call("\ufeff\u00a0")?function(b){
return null==b?"":Xa.call(b)
}:function(b){
return null==b?"":(b+"").replace(Dc,"")
},makeArray:function(b,c){
var d,e=c||[];
return null!=b&&(d=g.type(b),null==b.length||"string"===d||"function"===
d||"regexp"===d||g.isWindow(b)?Cb.call(e,b):g.merge(e,b)),e
},inArray:function(b,c,d){
var e;
if(c){
if(Db)return Db.call(c,b,d);
e=c.length;
for(d=d?0>d?Math.max(0,e+d):d:0;
d<e;
d++)if(d in c&&c[d]===b)return d
}return-1
},merge:function(b,d){
var e=d.length,g=b.length,l=0;
if("number"==typeof e)for(;
l<e;
l++)b[g++]=d[l];
else for(;
d[l]!==c;
)b[g++]=d[l++];
return b.length=g,b
},grep:function(b,c,d){
var e,g=[],l=0,f=b.length;
for(d=!!d;
l<f;
l++)e=!!c(b[l],l),d!==e&&g.push(b[l]);
return g
},map:function(b,d,e){
var l,
f,j=[],u=0,n=b.length;
if(b instanceof g||n!==c&&"number"==typeof n&&(0<n&&b[0]&&b[n-1]||0===n||g.isArray(b)))for(;
u<n;
u++)l=d(b[u],u,e),null!=l&&(j[j.length]=l);
else for(f in b)l=d(b[f],f,e),null!=l&&(j[j.length]=l);
return j.concat.apply([],j)
},guid:1,proxy:function(b,d){
var e,l,f;
return"string"==typeof d&&(e=b[d],d=b,b=e),g.isFunction(b)?(l=X.call(arguments,2),f=function(){
return b.apply(d,l.concat(X.call(arguments)))
},f.guid=b.guid=b.guid||g.guid++,f):c
},access:function(b,d,e,l,f,j,u){
var n,q=null==
e,m=0,r=b.length;
if(e&&"object"==typeof e){
for(m in e)g.access(b,d,m,e[m],1,j,l);
f=1
}else if(l!==c){
n=u===c&&g.isFunction(l);
q&&(n?(n=d,d=function(b,c,d){
return n.call(g(b),d)
}):(d.call(b,l),d=null));
if(d)for(;
m<r;
m++)d(b[m],e,n?l.call(b[m],m,d(b[m],e)):l,u);
f=1
}return f?b:q?d.call(b):r?d(b[0],e):j
},now:function(){
return(new Date).getTime()
}
});
g.ready.promise=function(c){
if(!Aa)if(Aa=g.Deferred(),"complete"===v.readyState)setTimeout(g.ready,1);
else if(v.addEventListener)v.addEventListener("DOMContentLoaded",
Ca,!1),b.addEventListener("load",g.ready,!1);
else{
v.attachEvent("onreadystatechange",Ca);
b.attachEvent("onload",g.ready);
var d=!1;
try{
d=null==b.frameElement&&v.documentElement
}catch(e){

}d&&d.doScroll&&function sc(){
if(!g.isReady){
try{
d.doScroll("left")
}catch(b){
return setTimeout(sc,50)
}g.ready()
}
}()
}return Aa.promise(c)
};
g.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,c){
Fb["[object "+c+"]"]=c.toLowerCase()
});
Bb=g(v);
var Gb={

};
g.Callbacks=function(b){
var d;
if("string"==
typeof b){
if(!(d=Gb[b])){
d=b;
var e=Gb[d]={

};
d=(g.each(d.split(ea),function(b,c){
e[c]=!0
}),e)
}
}else d=g.extend({

},b);
b=d;
var l,f,j,u,n,q,m=[],r=!b.once&&[],p=function(c){
l=b.memory&&c;
f=!0;
q=u||0;
u=0;
n=m.length;
for(j=!0;
m&&q<n;
q++)if(!1===m[q].apply(c[0],c[1])&&b.stopOnFalse){
l=!1;
break
}j=!1;
m&&(r?r.length&&p(r.shift()):l?m=[]:s.disable())
},s={
add:function(){
if(m){
var c=m.length;
(function wc(c){
g.each(c,function(c,d){
var y=g.type(d);
"function"===y&&(!b.unique||!s.has(d))?m.push(d):d&&d.length&&"string"!==
y&&wc(d)
})
})(arguments);
j?n=m.length:l&&(u=c,p(l))
}return this
},remove:function(){
return m&&g.each(arguments,function(b,c){
for(var d;
-1<(d=g.inArray(c,m,d));
)m.splice(d,1),j&&(d<=n&&n--,d<=q&&q--)
}),this
},has:function(b){
return-1<g.inArray(b,m)
},empty:function(){
return m=[],this
},disable:function(){
return m=r=l=c,this
},disabled:function(){
return!m
},lock:function(){
return r=c,l||s.disable(),this
},locked:function(){
return!r
},fireWith:function(b,c){
return c=c||[],c=[b,c.slice?c.slice():c],m&&(!f||r)&&
(j?r.push(c):p(c)),this
},fire:function(){
return s.fireWith(this,arguments),this
},fired:function(){
return!!f
}
};
return s
};
g.extend({
Deferred:function(b){
var c=[["resolve","done",g.Callbacks("once memory"),"resolved"],["reject","fail",g.Callbacks("once memory"),"rejected"],["notify","progress",g.Callbacks("memory")]],d="pending",e={
state:function(){
return d
},always:function(){
return l.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return g.Deferred(function(d){
g.each(c,function(c,
A){
var y=A[0],e=b[c];
l[A[1]](g.isFunction(e)?function(){
var b=e.apply(this,arguments);
b&&g.isFunction(b.promise)?b.promise().done(d.resolve).fail(d.reject).progress(d.notify):d[y+"With"](this===l?d:this,[b])
}:d[y])
});
b=null
}).promise()
},promise:function(b){
return null!=b?g.extend(b,e):e
}
},l={

};
return e.pipe=e.then,g.each(c,function(b,A){
var g=A[2],f=A[3];
e[A[1]]=g.add;
f&&g.add(function(){
d=f
},c[b^1][2].disable,c[2][2].lock);
l[A[0]]=g.fire;
l[A[0]+"With"]=g.fireWith
}),e.promise(l),b&&b.call(l,l),l
},
when:function(b){
var c=0,d=X.call(arguments),e=d.length,l=1!==e||b&&g.isFunction(b.promise)?e:0,f=1===l?b:g.Deferred(),u=function(b,c,d){
return function(A){
c[b]=this;
d[b]=1<arguments.length?X.call(arguments):A;
d===j?f.notifyWith(c,d):--l||f.resolveWith(c,d)
}
},j,n,q;
if(1<e){
j=Array(e);
n=Array(e);
for(q=Array(e);
c<e;
c++)d[c]&&g.isFunction(d[c].promise)?d[c].promise().done(u(c,q,d)).fail(f.reject).progress(u(c,n,j)):--l
}return l||f.resolveWith(q,d),f.promise()
}
});
var Mc=g,Ya,K,Da,fa,Ea,Fa,Q,ga,Ga,Za,
ra,Hb,G=v.createElement("div");
G.setAttribute("className","t");
G.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";
Da=G.getElementsByTagName("*");
fa=G.getElementsByTagName("a")[0];
fa.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Da||!Da.length)Ya={

};
else{
Ea=v.createElement("select");
Fa=Ea.appendChild(v.createElement("option"));
Q=G.getElementsByTagName("input")[0];
K={
leadingWhitespace:3===G.firstChild.nodeType,tbody:!G.getElementsByTagName("tbody").length,htmlSerialize:!!G.getElementsByTagName("link").length,
style:/top/.test(fa.getAttribute("style")),hrefNormalized:"/a"===fa.getAttribute("href"),opacity:/^0.5/.test(fa.style.opacity),cssFloat:!!fa.style.cssFloat,checkOn:"on"===Q.value,optSelected:Fa.selected,getSetAttribute:"t"!==G.className,enctype:!!v.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==v.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===v.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
Q.checked=!0;
K.noCloneChecked=Q.cloneNode(!0).checked;
Ea.disabled=!0;
K.optDisabled=!Fa.disabled;
try{
delete G.test
}catch(Od){
K.deleteExpando=!1
}!G.addEventListener&&G.attachEvent&&G.fireEvent&&(G.attachEvent("onclick",Hb=function(){
K.noCloneEvent=!1
}),G.cloneNode(!0).fireEvent("onclick"),G.detachEvent("onclick",Hb));
Q=v.createElement("input");
Q.value="t";
Q.setAttribute("type","radio");
K.radioValue="t"===Q.value;
Q.setAttribute("checked",
"checked");
Q.setAttribute("name","t");
G.appendChild(Q);
ga=v.createDocumentFragment();
ga.appendChild(G.lastChild);
K.checkClone=ga.cloneNode(!0).cloneNode(!0).lastChild.checked;
K.appendChecked=Q.checked;
ga.removeChild(Q);
ga.appendChild(G);
if(G.attachEvent)for(Za in{
submit:!0,change:!0,focusin:!0
})Ga="on"+Za,(ra=Ga in G)||(G.setAttribute(Ga,"return;
"),ra="function"==typeof G[Ga]),K[Za+"Bubbles"]=ra;
Ya=(g(function(){
var c,d,e,l,g=v.getElementsByTagName("body")[0];
g&&(c=v.createElement("div"),c.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",g.insertBefore(c,g.firstChild),d=v.createElement("div"),c.appendChild(d),d.innerHTML="<table><tr><td></td><td>t</td></tr></table>",e=d.getElementsByTagName("td"),e[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",ra=0===e[0].offsetHeight,e[0].style.display="",e[1].style.display="none",K.reliableHiddenOffsets=ra&&0===e[0].offsetHeight,d.innerHTML="",d.style.cssText="box-sizing:border-box;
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
K.boxSizing=4===d.offsetWidth,K.doesNotIncludeMarginInBodyOffset=1!==g.offsetTop,b.getComputedStyle&&(K.pixelPosition="1%"!==(b.getComputedStyle(d,null)||{

}).top,K.boxSizingReliable="4px"===(b.getComputedStyle(d,null)||{
width:"4px"
}).width,l=v.createElement("div"),l.style.cssText=d.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",l.style.marginRight=l.style.width="0",d.style.width="1px",d.appendChild(l),K.reliableMarginRight=!parseFloat((b.getComputedStyle(l,null)||{

}).marginRight)),
"undefined"!=typeof d.style.zoom&&(d.innerHTML="",d.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",K.inlineBlockNeedsLayout=3===d.offsetWidth,d.style.display="block",d.style.overflow="visible",d.innerHTML="<div></div>",d.firstChild.style.width="5px",K.shrinkWrapBlocks=3!==d.offsetWidth,c.style.zoom=1),g.removeChild(c))
}),ga.removeChild(G),Da=fa=Ea=Fa=Q=ga=G=null,K)
}Mc.support=Ya;
var rc=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,qc=/([A-Z])/g;

g.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(g.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(b){
return b=b.nodeType?g.cache[b[g.expando]]:b[g.expando],!!b&&!e(b)
},data:function(b,d,e,l){
if(g.acceptData(b)){
var f,j,u=g.expando,n="string"==typeof d,q=b.nodeType,m=q?g.cache:b,r=q?b[u]:b[u]&&u;
if(r&&m[r]&&(l||m[r].data)||!(n&&e===c)){
r||(q?b[u]=r=g.deletedIds.pop()||g.guid++:r=u);
m[r]||(m[r]={

},
q||(m[r].toJSON=g.noop));
if("object"==typeof d||"function"==typeof d)l?m[r]=g.extend(m[r],d):m[r].data=g.extend(m[r].data,d);
return f=m[r],l||(f.data||(f.data={

}),f=f.data),e!==c&&(f[g.camelCase(d)]=e),n?(j=f[d],null==j&&(j=f[g.camelCase(d)])):j=f,j
}
}
},removeData:function(b,c,d){
if(g.acceptData(b)){
var l,f,j,u=b.nodeType,n=u?g.cache:b,q=u?b[g.expando]:g.expando;
if(n[q]){
if(c&&(l=d?n[q]:n[q].data)){
g.isArray(c)||(c in l?c=[c]:(c=g.camelCase(c),c in l?c=[c]:c=c.split(" ")));
f=0;
for(j=c.length;
f<j;
f++)delete l[c[f]];

if(!(d?e:g.isEmptyObject)(l))return
}if(d||!(delete n[q].data,!e(n[q])))u?g.cleanData([b],!0):g.support.deleteExpando||n!=n.window?delete n[q]:n[q]=null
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
data:function(b,e){
var l,f,j,n,u,q=this[0],m=0,r=null;
if(b===c){
if(this.length&&(r=g.data(q),1===q.nodeType&&!g._data(q,"parsedAttrs"))){
j=q.attributes;
for(u=j.length;
m<
u;
m++)n=j[m].name,n.indexOf("data-")||(n=g.camelCase(n.substring(5)),d(q,n,r[n]));
g._data(q,"parsedAttrs",!0)
}return r
}return"object"==typeof b?this.each(function(){
g.data(this,b)
}):(l=b.split(".",2),l[1]=l[1]?"."+l[1]:"",f=l[1]+"!",g.access(this,function(e){
if(e===c)return r=this.triggerHandler("getData"+f,[l[0]]),r===c&&q&&(r=g.data(q,b),r=d(q,b,r)),r===c&&l[1]?this.data(l[0]):r;
l[1]=e;
this.each(function(){
var c=g(this);
c.triggerHandler("setData"+f,l);
g.data(this,b,e);
c.triggerHandler("changeData"+
f,l)
})
},null,e,1<arguments.length,null,!1))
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
var d=g.queue(b,c),e=d.length,l=d.shift(),f=g._queueHooks(b,c),j=function(){
g.dequeue(b,c)
};
"inprogress"===l&&(l=d.shift(),e--);
l&&("fx"===c&&d.unshift("inprogress"),delete f.stop,l.call(b,j,f));

!e&&f&&f.empty.fire()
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
var e=2;
return"string"!=typeof b&&(d=b,b="fx",e--),arguments.length<e?g.queue(this[0],b):d===c?this:this.each(function(){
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
var e=setTimeout(c,b);
d.stop=function(){
clearTimeout(e)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,d){
var e,l=1,f=g.Deferred(),j=this,n=this.length,q=function(){
--l||f.resolveWith(j,[j])
};
"string"!=typeof b&&(d=b,b=c);
for(b=b||"fx";
n--;
)(e=g._data(j[n],b+"queueHooks"))&&e.empty&&(l++,e.empty.add(q));
return q(),f.promise(d)
}
});
var Z,Ib,Jb,Kb=/[\t\r\n]/g,Nc=/\r/g,Oc=/^(?:button|input)$/i,
Pc=/^(?:button|input|object|select|textarea)$/i,Qc=/^a(?:rea|)$/i,Lb=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Mb=g.support.getSetAttribute;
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
var c,d,e,l,f,j,n;
if(g.isFunction(b))return this.each(function(c){
g(this).addClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b){
c=b.split(ea);
d=0;
for(e=this.length;
d<e;
d++)if(l=this[d],1===l.nodeType)if(!l.className&&1===c.length)l.className=b;
else{
f=" "+l.className+" ";
j=0;
for(n=c.length;
j<n;
j++)0>f.indexOf(" "+c[j]+" ")&&(f+=c[j]+" ");
l.className=g.trim(f)
}
}return this
},removeClass:function(b){
var d,
e,l,f,j,n,q;
if(g.isFunction(b))return this.each(function(c){
g(this).removeClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b||b===c){
d=(b||"").split(ea);
n=0;
for(q=this.length;
n<q;
n++)if(l=this[n],1===l.nodeType&&l.className){
e=(" "+l.className+" ").replace(Kb," ");
f=0;
for(j=d.length;
f<j;
f++)for(;
0<=e.indexOf(" "+d[f]+" ");
)e=e.replace(" "+d[f]+" "," ");
l.className=b?g.trim(e):""
}
}return this
},toggleClass:function(b,c){
var d=typeof b,e="boolean"==typeof c;
return g.isFunction(b)?this.each(function(d){
g(this).toggleClass(b.call(this,
d,this.className,c),c)
}):this.each(function(){
if("string"===d)for(var l,f=0,j=g(this),n=c,q=b.split(ea);
l=q[f++];
)n=e?n:!j.hasClass(l),j[n?"addClass":"removeClass"](l);
else if("undefined"===d||"boolean"===d)this.className&&g._data(this,"__className__",this.className),this.className=this.className||!1===b?"":g._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var c=0,d=this.length;
c<d;
c++)if(1===this[c].nodeType&&0<=(" "+this[c].className+" ").replace(Kb," ").indexOf(b))return!0;

return!1
},val:function(b){
var d,e,l,f=this[0];
if(arguments.length)return l=g.isFunction(b),this.each(function(e){
var f,N=g(this);
if(1===this.nodeType&&(l?f=b.call(this,e,N.val()):f=b,null==f?f="":"number"==typeof f?f+="":g.isArray(f)&&(f=g.map(f,function(b){
return null==b?"":b+""
})),d=g.valHooks[this.type]||g.valHooks[this.nodeName.toLowerCase()],!d||!("set"in d)||d.set(this,f,"value")===c))this.value=f
});
if(f)return d=g.valHooks[f.type]||g.valHooks[f.nodeName.toLowerCase()],d&&"get"in d&&(e=d.get(f,
"value"))!==c?e:(e=f.value,"string"==typeof e?e.replace(Nc,""):null==e?"":e)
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
var c,d,e=b.selectedIndex,l=[],f=b.options,j="select-one"===b.type;
if(0>e)return null;
b=j?e:0;
for(d=j?e+1:f.length;
b<d;
b++)if(c=f[b],c.selected&&(g.support.optDisabled?!c.disabled:null===c.getAttribute("disabled"))&&(!c.parentNode.disabled||!g.nodeName(c.parentNode,"optgroup"))){
c=g(c).val();

if(j)return c;
l.push(c)
}return j&&!l.length&&f.length?g(f[e]).val():l
},set:function(b,c){
var d=g.makeArray(c);
return g(b).find("option").each(function(){
this.selected=0<=g.inArray(g(this).val(),d)
}),d.length||(b.selectedIndex=-1),d
}
}
},attrFn:{

},attr:function(b,d,e,l){
var f,j,n=b.nodeType;
if(b&&!(3===n||8===n||2===n)){
if(l&&g.isFunction(g.fn[d]))return g(b)[d](e);
if("undefined"==typeof b.getAttribute)return g.prop(b,d,e);
(l=1!==n||!g.isXMLDoc(b))&&(d=d.toLowerCase(),j=g.attrHooks[d]||(Lb.test(d)?Ib:
Z));
if(e!==c){
if(null===e){
g.removeAttr(b,d);
return
}return j&&"set"in j&&l&&(f=j.set(b,e,d))!==c?f:(b.setAttribute(d,e+""),e)
}return j&&"get"in j&&l&&null!==(f=j.get(b,d))?f:(f=b.getAttribute(d),null===f?c:f)
}
},removeAttr:function(b,c){
var d,e,l,f,j=0;
if(c&&1===b.nodeType)for(e=c.split(ea);
j<e.length;
j++)(l=e[j])&&(d=g.propFix[l]||l,f=Lb.test(l),f||g.attr(b,l,""),b.removeAttribute(Mb?l:d),f&&d in b&&(b[d]=!1))
},attrHooks:{
type:{
set:function(b,c){
if(Oc.test(b.nodeName)&&b.parentNode)g.error("type property can't be changed");

else if(!g.support.radioValue&&"radio"===c&&g.nodeName(b,"input")){
var d=b.value;
return b.setAttribute("type",c),d&&(b.value=d),c
}
}
},value:{
get:function(b,c){
return Z&&g.nodeName(b,"button")?Z.get(b,c):c in b?b.value:null
},set:function(b,c,d){
if(Z&&g.nodeName(b,"button"))return Z.set(b,c,d);
b.value=c
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",usemap:"useMap",
frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,d,e){
var l,f,j,n=b.nodeType;
if(b&&!(3===n||8===n||2===n))return j=1!==n||!g.isXMLDoc(b),j&&(d=g.propFix[d]||d,f=g.propHooks[d]),e!==c?f&&"set"in f&&(l=f.set(b,e,d))!==c?l:b[d]=e:f&&"get"in f&&null!==(l=f.get(b,d))?l:b[d]
},propHooks:{
tabIndex:{
get:function(b){
var d=b.getAttributeNode("tabindex");
return d&&d.specified?parseInt(d.value,10):Pc.test(b.nodeName)||Qc.test(b.nodeName)&&b.href?0:c
}
}
}
});
Ib={
get:function(b,d){
var e,
l=g.prop(b,d);
return!0===l||"boolean"!=typeof l&&(e=b.getAttributeNode(d))&&!1!==e.nodeValue?d.toLowerCase():c
},set:function(b,c,d){
var e;
return!1===c?g.removeAttr(b,d):(e=g.propFix[d]||d,e in b&&(b[e]=!0),b.setAttribute(d,d.toLowerCase())),d
}
};
Mb||(Jb={
name:!0,id:!0,coords:!0
},Z=g.valHooks.button={
get:function(b,d){
var e;
return e=b.getAttributeNode(d),e&&(Jb[d]?""!==e.value:e.specified)?e.value:c
},set:function(b,c,d){
var e=b.getAttributeNode(d);
return e||(e=v.createAttribute(d),b.setAttributeNode(e)),
e.value=c+""
}
},g.each(["width","height"],function(b,c){
g.attrHooks[c]=g.extend(g.attrHooks[c],{
set:function(b,d){
if(""===d)return b.setAttribute(c,"auto"),d
}
})
}),g.attrHooks.contenteditable={
get:Z.get,set:function(b,c,d){
""===c&&(c="false");
Z.set(b,c,d)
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
var $a=/^(?:textarea|input|select)$/i,Nb=/^([^\.]*|)(?:\.(.+)|)$/,Rc=/(?:^|\s)hover(\.\S+|)\b/,Sc=/^key/,Tc=/^(?:mouse|contextmenu)|click/,Ob=/^(?:focusinfocus|focusoutblur)$/,Pb=function(b){
return g.event.special.hover?b:b.replace(Rc,"mouseenter$1 mouseleave$1")
};
g.event={
add:function(b,d,e,l,f){
var j,n,q,m,r,p,s,t,x;
if(!(3===b.nodeType||8===b.nodeType||!d||!e||!(j=g._data(b)))){
e.handler&&(s=e,e=s.handler,f=s.selector);

e.guid||(e.guid=g.guid++);
(q=j.events)||(j.events=q={

});
(n=j.handle)||(j.handle=n=function(b){
return"undefined"!=typeof g&&(!b||g.event.triggered!==b.type)?g.event.dispatch.apply(n.elem,arguments):c
},n.elem=b);
d=g.trim(Pb(d)).split(" ");
for(j=0;
j<d.length;
j++){
m=Nb.exec(d[j])||[];
r=m[1];
p=(m[2]||"").split(".").sort();
x=g.event.special[r]||{

};
r=(f?x.delegateType:x.bindType)||r;
x=g.event.special[r]||{

};
m=g.extend({
type:r,origType:m[1],data:l,handler:e,guid:e.guid,selector:f,needsContext:f&&g.expr.match.needsContext.test(f),
namespace:p.join(".")
},s);
t=q[r];
if(!t&&(t=q[r]=[],t.delegateCount=0,!x.setup||!1===x.setup.call(b,l,p,n)))b.addEventListener?b.addEventListener(r,n,!1):b.attachEvent&&b.attachEvent("on"+r,n);
x.add&&(x.add.call(b,m),m.handler.guid||(m.handler.guid=e.guid));
f?t.splice(t.delegateCount++,0,m):t.push(m);
g.event.global[r]=!0
}b=null
}
},global:{

},remove:function(b,c,d,e,l){
var f,j,n,q,m,r,p,s,t,x,v=g.hasData(b)&&g._data(b);
if(v&&(p=v.events)){
c=g.trim(Pb(c||"")).split(" ");
for(f=0;
f<c.length;
f++)if(j=Nb.exec(c[f])||
[],n=q=j[1],j=j[2],n){
s=g.event.special[n]||{

};
n=(e?s.delegateType:s.bindType)||n;
t=p[n]||[];
m=t.length;
j=j?RegExp("(^|\\.)"+j.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(r=0;
r<t.length;
r++)x=t[r],(l||q===x.origType)&&(!d||d.guid===x.guid)&&(!j||j.test(x.namespace))&&(!e||e===x.selector||"**"===e&&x.selector)&&(t.splice(r--,1),x.selector&&t.delegateCount--,s.remove&&s.remove.call(b,x));
0===t.length&&m!==t.length&&((!s.teardown||!1===s.teardown.call(b,j,v.handle))&&g.removeEvent(b,
n,v.handle),delete p[n])
}else for(n in p)g.event.remove(b,n+c[f],d,e,!0);
g.isEmptyObject(p)&&(delete v.handle,g.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(d,e,l,f){
if(!l||3!==l.nodeType&&8!==l.nodeType){
var j,n,q,m,r,p,s,t=d.type||d;
m=[];
if(!Ob.test(t+g.event.triggered)&&(0<=t.indexOf("!")&&(t=t.slice(0,-1),j=!0),0<=t.indexOf(".")&&(m=t.split("."),t=m.shift(),m.sort()),l&&!g.event.customEvent[t]||g.event.global[t]))if(d="object"==typeof d?d[g.expando]?
d:new g.Event(t,d):new g.Event(t),d.type=t,d.isTrigger=!0,d.exclusive=j,d.namespace=m.join("."),d.namespace_re=d.namespace?RegExp("(^|\\.)"+m.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,m=0>t.indexOf(":")?"on"+t:"",l){
if(d.result=c,d.target||(d.target=l),e=null!=e?g.makeArray(e):[],e.unshift(d),r=g.event.special[t]||{

},!(r.trigger&&!1===r.trigger.apply(l,e))){
s=[[l,r.bindType||t]];
if(!f&&!r.noBubble&&!g.isWindow(l)){
n=r.delegateType||t;
j=Ob.test(n+t)?l:l.parentNode;
for(q=l;
j;
j=j.parentNode)s.push([j,n]),
q=j;
q===(l.ownerDocument||v)&&s.push([q.defaultView||q.parentWindow||b,n])
}for(n=0;
n<s.length&&!d.isPropagationStopped();
n++)j=s[n][0],d.type=s[n][1],(p=(g._data(j,"events")||{

})[d.type]&&g._data(j,"handle"))&&p.apply(j,e),(p=m&&j[m])&&g.acceptData(j)&&p.apply&&!1===p.apply(j,e)&&d.preventDefault();
return d.type=t,!f&&!d.isDefaultPrevented()&&(!r._default||!1===r._default.apply(l.ownerDocument,e))&&("click"!==t||!g.nodeName(l,"a"))&&g.acceptData(l)&&m&&l[t]&&("focus"!==t&&"blur"!==t||0!==d.target.offsetWidth)&&
!g.isWindow(l)&&(q=l[m],q&&(l[m]=null),g.event.triggered=t,l[t](),g.event.triggered=c,q&&(l[m]=q)),d.result
}
}else for(n in l=g.cache,l)l[n].events&&l[n].events[t]&&g.event.trigger(d,e,l[n].handle.elem,!0)
}
},dispatch:function(d){
d=g.event.fix(d||b.event);
var e,l,f,j,n,q,m=(g._data(this,"events")||{

})[d.type]||[],r=m.delegateCount,p=X.call(arguments),s=!d.exclusive&&!d.namespace,t=g.event.special[d.type]||{

},x=[];
p[0]=d;
d.delegateTarget=this;
if(!(t.preDispatch&&!1===t.preDispatch.call(this,d))){
if(r&&
(!d.button||"click"!==d.type))for(l=d.target;
l!=this;
l=l.parentNode||this)if(!0!==l.disabled||"click"!==d.type){
j={

};
n=[];
for(e=0;
e<r;
e++)f=m[e],q=f.selector,j[q]===c&&(j[q]=f.needsContext?0<=g(q,this).index(l):g.find(q,this,null,[l]).length),j[q]&&n.push(f);
n.length&&x.push({
elem:l,matches:n
})
}m.length>r&&x.push({
elem:this,matches:m.slice(r)
});
for(e=0;
e<x.length&&!d.isPropagationStopped();
e++){
j=x[e];
d.currentTarget=j.elem;
for(l=0;
l<j.matches.length&&!d.isImmediatePropagationStopped();
l++)if(f=j.matches[l],
s||!d.namespace&&!f.namespace||d.namespace_re&&d.namespace_re.test(f.namespace))d.data=f.data,d.handleObj=f,f=((g.event.special[f.origType]||{

}).handle||f.handler).apply(j.elem,p),f!==c&&(d.result=f,!1===f&&(d.preventDefault(),d.stopPropagation()))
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
var e,l,g,f=d.button,j=d.fromElement;
return null==b.pageX&&null!=d.clientX&&(e=b.target.ownerDocument||v,l=e.documentElement,g=e.body,b.pageX=d.clientX+(l&&l.scrollLeft||g&&g.scrollLeft||0)-(l&&l.clientLeft||
g&&g.clientLeft||0),b.pageY=d.clientY+(l&&l.scrollTop||g&&g.scrollTop||0)-(l&&l.clientTop||g&&g.clientTop||0)),!b.relatedTarget&&j&&(b.relatedTarget=j===b.target?d.toElement:j),!b.which&&f!==c&&(b.which=f&1?1:f&2?3:f&4?2:0),b
}
},fix:function(b){
if(b[g.expando])return b;
var c,d,e=b,l=g.event.fixHooks[b.type]||{

},f=l.props?this.props.concat(l.props):this.props;
b=g.Event(e);
for(c=f.length;
c;
)d=f[--c],b[d]=e[d];
return b.target||(b.target=e.srcElement||v),3===b.target.nodeType&&(b.target=b.target.parentNode),
b.metaKey=!!b.metaKey,l.filter?l.filter(b,e):b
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
g.removeEvent=v.removeEventListener?function(b,c,d){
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
var d,e=b.relatedTarget,A=b.handleObj;
if(!e||e!==this&&!g.contains(this,e))b.type=A.origType,d=A.handler.apply(this,arguments),b.type=c;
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
if($a.test(this.nodeName)){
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
$a.test(b.nodeName)&&!g._data(b,"_change_attached")&&(g.event.add(b,"change._change",function(b){
this.parentNode&&!b.isSimulated&&!b.isTrigger&&
g.event.simulate("change",this.parentNode,b,!0)
}),g._data(b,"_change_attached",!0))
})
},handle:function(b){
var c=b.target;
if(this!==c||b.isSimulated||b.isTrigger||"radio"!==c.type&&"checkbox"!==c.type)return b.handleObj.handler.apply(this,arguments)
},teardown:function(){
return g.event.remove(this,"._change"),!$a.test(this.nodeName)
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
0===d++&&v.addEventListener(b,e,!0)
},teardown:function(){
0===--d&&v.removeEventListener(b,e,!0)
}
}
});
g.fn.extend({
on:function(b,d,e,l,j){
var n,q;
if("object"==typeof b){
"string"!=typeof d&&(e=e||d,d=c);
for(q in b)this.on(q,d,e,b[q],j);
return this
}null==e&&null==l?(l=d,e=d=c):null==l&&("string"==typeof d?(l=e,e=c):(l=e,e=d,d=c));
if(!1===l)l=f;
else if(!l)return this;
return 1===j&&(n=l,l=function(b){
return g().off(b),n.apply(this,arguments)
},l.guid=n.guid||(n.guid=g.guid++)),this.each(function(){
g.event.add(this,
b,l,e,d)
})
},one:function(b,c,d,e){
return this.on(b,c,d,e,1)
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
},delegate:function(b,c,d,e){
return this.on(c,b,d,e)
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
b.guid||g.guid++,e=0,l=function(d){
var l=(g._data(this,"lastToggle"+b.guid)||0)%e;
return g._data(this,"lastToggle"+b.guid,l+1),d.preventDefault(),c[l].apply(this,arguments)||!1
};
for(l.guid=d;
e<c.length;
)c[e++].guid=d;
return this.click(l)
},hover:function(b,c){
return this.mouseenter(b).mouseleave(c||b)
}
});
g.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),
function(b,c){
g.fn[c]=function(b,d){
return null==d&&(d=b,b=null),0<arguments.length?this.on(c,null,b,d):this.trigger(c)
};
Sc.test(c)&&(g.event.fixHooks[c]=g.event.keyHooks);
Tc.test(c)&&(g.event.fixHooks[c]=g.event.mouseHooks)
});
var Uc=b,z=function(b,c,d,e){
d=d||[];
c=c||U;
var l,g,f,j,n=c.nodeType;
if(!b||"string"!=typeof b)return d;
if(1!==n&&9!==n)return[];
f=Ha(c);
if(!f&&!e&&(l=Vc.exec(b)))if(j=l[1])if(9===n){
g=c.getElementById(j);
if(!g||!g.parentNode)return d;
if(g.id===j)return d.push(g),d
}else{
if(c.ownerDocument&&
(g=c.ownerDocument.getElementById(j))&&Qb(c,g)&&g.id===j)return d.push(g),d
}else{
if(l[2])return ma.apply(d,na.call(c.getElementsByTagName(b),0)),d;
if((j=l[3])&&Rb&&c.getElementsByClassName)return ma.apply(d,na.call(c.getElementsByClassName(j),0)),d
}return ab(b.replace(Ia,"$1"),c,d,e,f)
},sa=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===b
}
},Sb=function(b){
return function(c){
var d=c.nodeName.toLowerCase();
return("input"===d||"button"===d)&&c.type===b
}
},ha=function(b){
return V(function(c){
return c=
+c,V(function(d,e){
for(var l,g=b([],d.length,c),f=g.length;
f--;
)d[l=g[f]]&&(d[l]=!(e[l]=d[l]))
})
})
},Ja=function(b,c,d){
if(b===c)return d;
for(b=b.nextSibling;
b;
){
if(b===c)return-1;
b=b.nextSibling
}return 1
},La=function(b,c){
var d,e,l,g,f,j,n;
if(f=Tb[H][b])return c?0:f.slice(0);
f=b;
j=[];
for(n=I.preFilter;
f;
){
if(!d||(e=Wc.exec(f)))e&&(f=f.slice(e[0].length)),j.push(l=[]);
d=!1;
if(e=Xc.exec(f))l.push(d=new Ub(e.shift())),f=f.slice(d.length),d.type=e[0].replace(Ia," ");
for(g in I.filter)(e=Ka[g].exec(f))&&
(!n[g]||(e=n[g](e,U,!0)))&&(l.push(d=new Ub(e.shift())),f=f.slice(d.length),d.type=g,d.matches=e);
if(!d)break
}return c?f.length:f?z.error(b):Tb(b,j).slice(0)
},cb=function(b,c,d){
var e=c.dir,l=d&&"parentNode"===c.dir,g=Yc++;
return c.first?function(c,d,g){
for(;
c=c[e];
)if(l||1===c.nodeType)return b(c,d,g)
}:function(c,d,f){
if(f)for(;
c=c[e];
){
if((l||1===c.nodeType)&&b(c,d,f))return c
}else for(var j,y=ta+" "+g+" ",n=y+bb;
c=c[e];
)if(l||1===c.nodeType){
if((j=c[H])===n)return c.sizset;
if("string"==typeof j&&
0===j.indexOf(y)){
if(c.sizset)return c
}else{
c[H]=n;
if(b(c,d,f))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},db=function(b){
return 1<b.length?function(c,d,e){
for(var l=b.length;
l--;
)if(!b[l](c,d,e))return!1;
return!0
}:b[0]
},Ma=function(b,c,d,e,l){
for(var g,f=[],j=0,n=b.length,q=null!=c;
j<n;
j++)if(g=b[j])if(!d||d(g,e,l))f.push(g),q&&c.push(j);
return f
},eb=function(b,c,d,e,l,g){
return e&&!e[H]&&(e=eb(e)),l&&!l[H]&&(l=eb(l,g)),V(function(g,f,j,n){
if(!g||!l){
var q,m,r=[],p=[],s=f.length;
if(!(m=g)){
m=c||"*";
var L=
j.nodeType?[j]:j,t=[];
q=0;
for(var x=L.length;
q<x;
q++)z(m,L[q],t,g);
m=t
}L=b&&(g||!c)?Ma(m,r,b,j,n):m;
t=d?l||(g?b:s||e)?[]:f:L;
d&&d(L,t,j,n);
if(e){
m=Ma(t,p);
e(m,[],j,n);
for(j=m.length;
j--;
)if(q=m[j])t[p[j]]=!(L[p[j]]=q)
}if(g)for(j=b&&t.length;
j--;
){
if(q=t[j])g[r[j]]=!(f[r[j]]=q)
}else t=Ma(t===f?t.splice(s,t.length):t),l?l(null,f,t,n):ma.apply(f,t)
}
})
},fb=function(b){
var c,d,e,l=b.length,g=I.relative[b[0].type];
d=g||I.relative[" "];
for(var f=g?1:0,j=cb(function(b){
return b===c
},d,!0),n=cb(function(b){
return-1<
Vb.call(c,b)
},d,!0),q=[function(b,d,e){
return!g&&(e||d!==Na)||((c=d).nodeType?j(b,d,e):n(b,d,e))
}];
f<l;
f++)if(d=I.relative[b[f].type])q=[cb(db(q),d)];
else{
d=I.filter[b[f].type].apply(null,b[f].matches);
if(d[H]){
for(e=++f;
e<l&&!I.relative[b[e].type];
e++);
return eb(1<f&&db(q),1<f&&b.slice(0,f-1).join("").replace(Ia,"$1"),d,f<e&&fb(b.slice(f,e)),e<l&&fb(b=b.slice(e)),e<l&&b.join(""))
}q.push(d)
}return db(q)
},ab=function(b,c,d,e,l){
var g,f,j,n,q=La(b);
if(!e&&1===q.length){
f=q[0]=q[0].slice(0);
if(2<f.length&&
"ID"===(j=f[0]).type&&9===c.nodeType&&!l&&I.relative[f[1].type]){
c=I.find.ID(j.matches[0].replace(ia,""),c,l)[0];
if(!c)return d;
b=b.slice(f.shift().length)
}for(g=Ka.POS.test(b)?-1:f.length-1;
0<=g;
g--){
j=f[g];
if(I.relative[n=j.type])break;
if(n=I.find[n])if(e=n(j.matches[0].replace(ia,""),gb.test(f[0].type)&&c.parentNode||c,l)){
f.splice(g,1);
b=e.length&&f.join("");
if(!b)return ma.apply(d,na.call(e,0)),d;
break
}
}
}return hb(b,q)(e,c,l,d,gb.test(b)),d
},Wb=function(){

},bb,ib,I,Oa,Ha,Qb,hb,jb,ua,Na,Xb=!0,
H=("sizcache"+Math.random()).replace(".",""),Ub=String,U=Uc.document,T=U.documentElement,ta=0,Yc=0,Zc=[].pop,ma=[].push,na=[].slice,Vb=[].indexOf||function(b){
for(var c=0,d=this.length;
c<d;
c++)if(this[c]===b)return c;
return-1
},V=function(b,c){
return b[H]=null==c||c,b
},kb=function(){
var b={

},c=[];
return V(function(d,e){
return c.push(d)>I.cacheLength&&delete b[c.shift()],b[d]=e
},b)
},Yb=kb(),Tb=kb(),Zb=kb(),$b="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",lb=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+$b+")|[^:]|\\\\.)*|.*))\\)|)",Ia=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Wc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,Xc=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,$c=RegExp(lb),Vc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,gb=/[\x20\t\r\n\f]*[+~]/,ad=/h\d/i,bd=/input|select|textarea|button/i,ia=/\\(?!\\)/g,
Ka={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+$b),PSEUDO:RegExp("^"+lb),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
"i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)","i")
},aa=function(b){
var c=U.createElement("div");
try{
return b(c)
}catch(d){
return!1
}finally{

}
},cd=aa(function(b){
return b.appendChild(U.createComment("")),!b.getElementsByTagName("*").length
}),dd=aa(function(b){
return b.innerHTML="<a href='#'></a>",b.firstChild&&"undefined"!==typeof b.firstChild.getAttribute&&"#"===b.firstChild.getAttribute("href")
}),
ed=aa(function(b){
b.innerHTML="<select></select>";
b=typeof b.lastChild.getAttribute("multiple");
return"boolean"!==b&&"string"!==b
}),Rb=aa(function(b){
return b.innerHTML="<div class='hidden e'></div><div class='hidden'></div>",!b.getElementsByClassName||!b.getElementsByClassName("e").length?!1:(b.lastChild.className="e",2===b.getElementsByClassName("e").length)
}),fd=aa(function(b){
b.id=H+0;
b.innerHTML="<a name='"+H+"'></a><div name='"+H+"'></div>";
T.insertBefore(b,T.firstChild);
var c=U.getElementsByName&&
U.getElementsByName(H).length===2+U.getElementsByName(H+0).length;
return ib=!U.getElementById(H),T.removeChild(b),c
});
try{
na.call(T.childNodes,0)[0].nodeType
}catch(Pd){
na=function(b){
for(var c,d=[];
c=this[b];
b++)d.push(c);
return d
}
}z.matches=function(b,c){
return z(b,null,null,c)
};
z.matchesSelector=function(b,c){
return 0<z(c,null,null,[b]).length
};
Oa=z.getText=function(b){
var c,d="",e=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)d+=Oa(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[e];
e++)d+=Oa(c);
return d
};
Ha=z.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Qb=z.contains=T.contains?function(b,c){
var d=9===b.nodeType?b.documentElement:b,e=c&&c.parentNode;
return b===e||!(!e||!(1===e.nodeType&&d.contains&&d.contains(e)))
}:T.compareDocumentPosition?function(b,c){
return c&&!!(b.compareDocumentPosition(c)&16)
}:function(b,c){
for(;
c=c.parentNode;
)if(c===b)return!0;

return!1
};
z.attr=function(b,c){
var d,e=Ha(b);
return e||(c=c.toLowerCase()),(d=I.attrHandle[c])?d(b):e||ed?b.getAttribute(c):(d=b.getAttributeNode(c),d?"boolean"==typeof b[c]?b[c]?c:null:d.specified?d.value:null:null)
};
I=z.selectors={
cacheLength:50,createPseudo:V,match:Ka,attrHandle:dd?{

}:{
href:function(b){
return b.getAttribute("href",2)
},type:function(b){
return b.getAttribute("type")
}
},find:{
ID:ib?function(b,c,d){
if("undefined"!==typeof c.getElementById&&!d)return(b=c.getElementById(b))&&b.parentNode?
[b]:[]
}:function(b,c,d){
if("undefined"!==typeof c.getElementById&&!d)return(c=c.getElementById(b))?c.id===b||"undefined"!==typeof c.getAttributeNode&&c.getAttributeNode("id").value===b?[c]:void 0:[]
},TAG:cd?function(b,c){
if("undefined"!==typeof c.getElementsByTagName)return c.getElementsByTagName(b)
}:function(b,c){
var d=c.getElementsByTagName(b);
if("*"===b){
for(var e,l=[],g=0;
e=d[g];
g++)1===e.nodeType&&l.push(e);
return l
}return d
},NAME:fd&&function(b,c){
if("undefined"!==typeof c.getElementsByName)return c.getElementsByName(name)
},
CLASS:Rb&&function(b,c,d){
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
return b[1]=b[1].replace(ia,""),b[3]=(b[4]||b[5]||"").replace(ia,""),"~="===b[2]&&(b[3]=" "+b[3]+" "),b.slice(0,4)
},CHILD:function(b){
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||z.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&z.error(b[0]),b
},PSEUDO:function(b){
var c,d;
if(Ka.CHILD.test(b[0]))return null;
if(b[3])b[2]=b[3];
else if(c=b[4])$c.test(c)&&(d=La(c,!0))&&(d=c.indexOf(")",c.length-d)-c.length)&&(c=c.slice(0,d),b[0]=b[0].slice(0,d)),b[2]=c;
return b.slice(0,3)
}
},filter:{
ID:ib?function(b){
return b=b.replace(ia,""),function(c){
return c.getAttribute("id")===b
}
}:function(b){
return b=b.replace(ia,""),function(c){
return(c="undefined"!==typeof c.getAttributeNode&&
c.getAttributeNode("id"))&&c.value===b
}
},TAG:function(b){
return"*"===b?function(){
return!0
}:(b=b.replace(ia,"").toLowerCase(),function(c){
return c.nodeName&&c.nodeName.toLowerCase()===b
})
},CLASS:function(b){
var c=Yb[H][b];
return c||(c=Yb(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
return c.test(b.className||"undefined"!==typeof b.getAttribute&&b.getAttribute("class")||"")
}
},ATTR:function(b,c,d){
return function(e){
e=z.attr(e,b);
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
var d,e=I.pseudos[b]||I.setFilters[b.toLowerCase()]||z.error("unsupported pseudo: "+b);
return e[H]?e(c):1<e.length?(d=[b,b,"",c],I.setFilters.hasOwnProperty(b.toLowerCase())?V(function(b,d){
for(var l,g=e(b,c),f=g.length;
f--;
)l=Vb.call(b,g[f]),b[l]=!(d[l]=g[f])
}):function(b){
return e(b,0,d)
}):e
}
},pseudos:{
not:V(function(b){
var c=[],d=[],e=hb(b.replace(Ia,"$1"));

return e[H]?V(function(b,c,d,l){
l=e(b,null,l,[]);
for(var g=b.length;
g--;
)if(d=l[g])b[g]=!(c[g]=d)
}):function(b,l,g){
return c[0]=b,e(c,null,g,d),!d.pop()
}
}),has:V(function(b){
return function(c){
return 0<z(b,c).length
}
}),contains:V(function(b){
return function(c){
return-1<(c.textContent||c.innerText||Oa(c)).indexOf(b)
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
return!I.pseudos.empty(b)
},empty:function(b){
var c;
for(b=b.firstChild;
b;
){
if("@"<b.nodeName||3===(c=b.nodeType)||4===c)return!1;
b=b.nextSibling
}return!0
},header:function(b){
return ad.test(b.nodeName)
},text:function(b){
var c,d;
return"input"===b.nodeName.toLowerCase()&&"text"===(c=b.type)&&(null==(d=b.getAttribute("type"))||d.toLowerCase()===c)
},radio:sa("radio"),checkbox:sa("checkbox"),
file:sa("file"),password:sa("password"),image:sa("image"),submit:Sb("submit"),reset:Sb("reset"),button:function(b){
var c=b.nodeName.toLowerCase();
return"input"===c&&"button"===b.type||"button"===c
},input:function(b){
return bd.test(b.nodeName)
},focus:function(b){
var c=b.ownerDocument;
return b===c.activeElement&&(!c.hasFocus||c.hasFocus())&&(!!b.type||!!b.href)
},active:function(b){
return b===b.ownerDocument.activeElement
},first:ha(function(){
return[0]
}),last:ha(function(b,c){
return[c-1]
}),eq:ha(function(b,
c,d){
return[0>d?d+c:d]
}),even:ha(function(b,c){
for(var d=0;
d<c;
d+=2)b.push(d);
return b
}),odd:ha(function(b,c){
for(var d=1;
d<c;
d+=2)b.push(d);
return b
}),lt:ha(function(b,c,d){
for(c=0>d?d+c:d;
0<=--c;
)b.push(c);
return b
}),gt:ha(function(b,c,d){
for(d=0>d?d+c:d;
++d<c;
)b.push(d);
return b
})
}
};
jb=T.compareDocumentPosition?function(b,c){
return b===c?(ua=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return ua=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var d,e,l=[],g=[];
d=b.parentNode;
e=c.parentNode;
var f=d;
if(d===e)return Ja(b,c);
if(!d)return-1;
if(!e)return 1;
for(;
f;
)l.unshift(f),f=f.parentNode;
for(f=e;
f;
)g.unshift(f),f=f.parentNode;
d=l.length;
e=g.length;
for(f=0;
f<d&&f<e;
f++)if(l[f]!==g[f])return Ja(l[f],g[f]);
return f===d?Ja(b,g[f],-1):Ja(l[f],c,1)
};
[0,0].sort(jb);
Xb=!ua;
z.uniqueSort=function(b){
var c,d=1;
ua=Xb;
b.sort(jb);
if(ua)for(;
c=b[d];
d++)c===b[d-1]&&b.splice(d--,1);

return b
};
z.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
hb=z.compile=function(b,c){
var d,e=[],l=[],g=Zb[H][b];
if(!g){
c||(c=La(b));
for(d=c.length;
d--;
)g=fb(c[d]),g[H]?e.push(g):l.push(g);
var f=0<e.length,j=0<l.length,n=function(b,c,d,g,A){
var q,m,y=[],r=0,p="0",s=b&&[],N=null!=A,t=Na,L=b||j&&I.find.TAG("*",A&&c.parentNode||c),x=ta+=null==t?1:Math.E;
for(N&&(Na=c!==U&&c,bb=n.el);
null!=(A=L[p]);
p++){
if(j&&A){
for(q=0;
m=l[q];
q++)if(m(A,c,d)){
g.push(A);
break
}N&&(ta=x,bb=
++n.el)
}f&&((A=!m&&A)&&r--,b&&s.push(A))
}r+=p;
if(f&&p!==r){
for(q=0;
m=e[q];
q++)m(s,y,c,d);
if(b){
if(0<r)for(;
p--;
)!s[p]&&!y[p]&&(y[p]=Zc.call(g));
y=Ma(y)
}ma.apply(g,y);
N&&!b&&0<y.length&&1<r+e.length&&z.uniqueSort(g)
}return N&&(ta=x,Na=t),s
};
d=(n.el=0,f?V(n):n);
g=Zb(b,d)
}return g
};
if(U.querySelectorAll){
var ac,gd=ab,hd=/'|\\/g,id=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,W=[":focus"],Pa=[":active",":focus"],Qa=T.matchesSelector||T.mozMatchesSelector||T.webkitMatchesSelector||T.oMatchesSelector||
T.msMatchesSelector;
aa(function(b){
b.innerHTML="<select><option selected=''></option></select>";
b.querySelectorAll("[selected]").length||W.push("\\[[\\x20\\t\\r\\n\\f]*(?:checked|disabled|ismap|multiple|readonly|selected|value)");
b.querySelectorAll(":checked").length||W.push(":checked")
});
aa(function(b){
b.innerHTML="<p test=''></p>";
b.querySelectorAll("[test^='']").length&&W.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:\"\"|'')");
b.innerHTML="<input type='hidden'/>";
b.querySelectorAll(":enabled").length||W.push(":enabled",
":disabled")
});
W=RegExp(W.join("|"));
ab=function(b,c,d,e,l){
if(!e&&!l&&(!W||!W.test(b))){
var g,f,j=!0,n=H;
f=c;
g=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
g=La(b);
(j=c.getAttribute("id"))?n=j.replace(hd,"\\$&"):c.setAttribute("id",n);
n="[id='"+n+"'] ";
for(f=g.length;
f--;
)g[f]=n+g[f].join("");
f=gb.test(b)&&c.parentNode||c;
g=g.join(",")
}if(g)try{
return ma.apply(d,na.call(f.querySelectorAll(g),0)),d
}catch(q){

}finally{
j||c.removeAttribute("id")
}
}return gd(b,c,d,e,l)
};
Qa&&
(aa(function(b){
ac=Qa.call(b,"div");
try{
Qa.call(b,"[test!='']:sizzle"),Pa.push("!=",lb)
}catch(c){

}
}),Pa=RegExp(Pa.join("|")),z.matchesSelector=function(b,c){
c=c.replace(id,"='$1']");
if(!Ha(b)&&!Pa.test(c)&&(!W||!W.test(c)))try{
var d=Qa.call(b,c);
if(d||ac||b.document&&11!==b.document.nodeType)return d
}catch(e){

}return 0<z(c,null,null,[b]).length
})
}I.pseudos.nth=I.pseudos.eq;
I.filters=Wb.prototype=I.pseudos;
I.setFilters=new Wb;
z.attr=g.attr;
g.find=z;
g.expr=z.selectors;
g.expr[":"]=g.expr.pseudos;
g.unique=
z.uniqueSort;
g.text=z.getText;
g.isXMLDoc=z.isXML;
g.contains=z.contains;
var jd=/Until$/,kd=/^(?:parents|prev(?:Until|All))/,tc=/^.[^:#\[\.,]*$/,bc=g.expr.match.needsContext,ld={
children:!0,contents:!0,next:!0,prev:!0
};
g.fn.extend({
find:function(b){
var c,d,e,l,f,j,n=this;
if("string"!=typeof b)return g(b).filter(function(){
c=0;
for(d=n.length;
c<d;
c++)if(g.contains(n[c],this))return!0
});
j=this.pushStack("","find",b);
c=0;
for(d=this.length;
c<d;
c++)if(e=j.length,g.find(b,this[c],j),0<c)for(l=e;
l<j.length;
l++)for(f=
0;
f<e;
f++)if(j[f]===j[l]){
j.splice(l--,1);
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
return this.pushStack(l(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(l(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?bc.test(b)?0<=g(b,this.context).index(this[0]):0<g.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,e=0,l=this.length,
f=[],j=bc.test(b)||"string"!=typeof b?g(b,c||this.context):0;
e<l;
e++)for(d=this[e];
d&&d.ownerDocument&&d!==c&&11!==d.nodeType;
){
if(j?-1<j.index(d):g.find.matchesSelector(d,b)){
f.push(d);
break
}d=d.parentNode
}return f=1<f.length?g.unique(f):f,this.pushStack(f,"closest",b)
},index:function(b){
return b?"string"==typeof b?g.inArray(this[0],g(b)):g.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var d="string"==typeof b?g(b,c):g.makeArray(b&&b.nodeType?
[b]:b),e=g.merge(this.get(),d);
return this.pushStack(p(d[0])||p(e[0])?e:g.unique(e))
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
return m(b,"nextSibling")
},prev:function(b){
return m(b,"previousSibling")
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
var l=g.map(this,c,d);
return jd.test(b)||
(e=d),e&&"string"==typeof e&&(l=g.filter(e,l)),l=1<this.length&&!ld[b]?g.unique(l):l,1<this.length&&kd.test(b)&&(l=l.reverse()),this.pushStack(l,b,X.call(arguments).join(","))
}
});
g.extend({
filter:function(b,c,d){
return d&&(b=":not("+b+")"),1===c.length?g.find.matchesSelector(c[0],b)?[c[0]]:[]:g.find.matches(b,c)
},dir:function(b,d,e){
var l=[];
for(b=b[d];
b&&9!==b.nodeType&&(e===c||1!==b.nodeType||!g(b).is(e));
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
var sb="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",md=/ jQuery\d+="(?:null|\d+)"/g,mb=/^\s+/,cc=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,dc=/<([\w:]+)/,nd=/<tbody/i,od=/<|&#?\w+;
/,pd=/<(?:script|style|link)/i,qd=/<(?:script|object|embed|option|style)/i,nb=RegExp("<(?:"+sb+")[\\s/>]","i"),tb=/^(?:checkbox|radio)$/,
ec=/checked\s*(?:[^=]|=\s*.checked.)/i,rd=/\/(java|ecma)script/i,sd=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,S={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},fc=n(v),ob=fc.appendChild(v.createElement("div"));
S.optgroup=
S.option;
S.tbody=S.tfoot=S.colgroup=S.caption=S.thead;
S.th=S.td;
g.support.htmlSerialize||(S._default=[1,"X<div>","</div>"]);
g.fn.extend({
text:function(b){
return g.access(this,function(b){
return b===c?g.text(this):this.empty().append((this[0]&&this[0].ownerDocument||v).createTextNode(b))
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
if(!p(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this)
});
if(arguments.length){
var b=g.clean(arguments);
return this.pushStack(g.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!p(this[0]))return this.domManip(arguments,!1,function(b){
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

},e=0,l=this.length;
if(b===c)return 1===d.nodeType?d.innerHTML.replace(md,""):c;
if("string"==typeof b&&!pd.test(b)&&(g.support.htmlSerialize||!nb.test(b))&&(g.support.leadingWhitespace||!mb.test(b))&&
!S[(dc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(cc,"<$1></$2>");
try{
for(;
e<l;
e++)d=this[e]||{

},1===d.nodeType&&(g.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(f){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return p(this[0])?this.length?this.pushStack(g(g.isFunction(b)?b():b),"replaceWith",b):this:g.isFunction(b)?this.each(function(c){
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
var l,f,j,n=0,q=b[0],m=[],r=this.length;
if(!g.support.checkClone&&1<r&&"string"==typeof q&&ec.test(q))return this.each(function(){
g(this).domManip(b,d,e)
});
if(g.isFunction(q))return this.each(function(l){
var f=g(this);
b[0]=q.call(this,l,d?f.html():c);
f.domManip(b,d,e)
});
if(this[0]){
l=g.buildFragment(b,this,m);
j=l.fragment;

f=j.firstChild;
1===j.childNodes.length&&(j=f);
if(f){
d=d&&g.nodeName(f,"tr");
for(l=l.cacheable||r-1;
n<r;
n++)e.call(d&&g.nodeName(this[n],"table")?this[n].getElementsByTagName("tbody")[0]||this[n].appendChild(this[n].ownerDocument.createElement("tbody")):this[n],n===l?j:g.clone(j,!0,!0))
}j=f=null;
m.length&&g.each(m,function(b,c){
c.src?g.ajax?g.ajax({
url:c.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):g.error("no ajax"):g.globalEval((c.text||c.textContent||c.innerHTML||"").replace(sd,
""));
c.parentNode&&c.parentNode.removeChild(c)
})
}return this
}
});
g.buildFragment=function(b,d,e){
var l,f,j,n=b[0];
return d=d||v,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof n&&512>n.length&&d===v&&"<"===n.charAt(0)&&!qd.test(n)&&(g.support.checkClone||!ec.test(n))&&(g.support.html5Clone||!nb.test(n))&&(f=!0,l=g.fragments[n],j=l!==c),l||(l=d.createDocumentFragment(),g.clean(b,d,l,e),f&&(g.fragments[n]=j&&l)),{
fragment:l,cacheable:f
}
};
g.fragments={

};
g.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
g.fn[b]=function(d){
var e,l=0,f=[];
d=g(d);
var j=d.length;
e=1===this.length&&this[0].parentNode;
if((null==e||e&&11===e.nodeType&&1===e.childNodes.length)&&1===j)return d[c](this[0]),this;
for(;
l<j;
l++)e=(0<l?this.clone(!0):this).get(),g(d[l])[c](e),f=f.concat(e);
return this.pushStack(f,b,d.selector)
}
});
g.extend({
clone:function(b,c,d){
var e,l,f,j;
g.support.html5Clone||g.isXMLDoc(b)||!nb.test("<"+b.nodeName+
">")?j=b.cloneNode(!0):(ob.innerHTML=b.outerHTML,ob.removeChild(j=ob.firstChild));
if((!g.support.noCloneEvent||!g.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!g.isXMLDoc(b)){
r(b,j);
e=s(b);
l=s(j);
for(f=0;
e[f];
++f)l[f]&&r(e[f],l[f])
}if(c&&(q(b,j),d)){
e=s(b);
l=s(j);
for(f=0;
e[f];
++f)q(e[f],l[f])
}return j
},clean:function(b,c,d,e){
var l,f,j,q,m,r,p,s=c===v&&fc,x=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=v;
for(l=0;
null!=(j=b[l]);
l++)if("number"==typeof j&&(j+=""),j){
if("string"==
typeof j)if(od.test(j)){
s=s||n(c);
r=c.createElement("div");
s.appendChild(r);
j=j.replace(cc,"<$1></$2>");
f=(dc.exec(j)||["",""])[1].toLowerCase();
q=S[f]||S._default;
m=q[0];
for(r.innerHTML=q[1]+j+q[2];
m--;
)r=r.lastChild;
if(!g.support.tbody){
m=nd.test(j);
q="table"===f&&!m?r.firstChild&&r.firstChild.childNodes:"<table>"===q[1]&&!m?r.childNodes:[];
for(f=q.length-1;
0<=f;
--f)g.nodeName(q[f],"tbody")&&!q[f].childNodes.length&&q[f].parentNode.removeChild(q[f])
}!g.support.leadingWhitespace&&mb.test(j)&&r.insertBefore(c.createTextNode(mb.exec(j)[0]),
r.firstChild);
j=r.childNodes;
r.parentNode.removeChild(r)
}else j=c.createTextNode(j);
j.nodeType?x.push(j):g.merge(x,j)
}r&&(j=r=s=null);
if(!g.support.appendChecked)for(l=0;
null!=(j=x[l]);
l++)g.nodeName(j,"input")?t(j):"undefined"!=typeof j.getElementsByTagName&&g.grep(j.getElementsByTagName("input"),t);
if(d){
b=function(b){
if(!b.type||rd.test(b.type))return e?e.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(l=0;
null!=(j=x[l]);
l++)if(!g.nodeName(j,"script")||!b(j))d.appendChild(j),
"undefined"!=typeof j.getElementsByTagName&&(p=g.grep(g.merge([],j.getElementsByTagName("script")),b),x.splice.apply(x,[l+1,0].concat(p)),l+=p.length)
}return x
},cleanData:function(b,c){
for(var d,e,l,f,j=0,n=g.expando,q=g.cache,m=g.support.deleteExpando,r=g.event.special;
null!=(l=b[j]);
j++)if(c||g.acceptData(l))if(d=(e=l[n])&&q[e]){
if(d.events)for(f in d.events)r[f]?g.event.remove(l,f):g.removeEvent(l,f,d.handle);
q[e]&&(delete q[e],m?delete l[n]:l.removeAttribute?l.removeAttribute(n):l[n]=null,g.deletedIds.push(e))
}
}
});

var Ra,ba;
g.uaMatch=function(b){
b=b.toLowerCase();
b=/(chrome)[ \/]([\w.]+)/.exec(b)||/(webkit)[ \/]([\w.]+)/.exec(b)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(b)||/(msie) ([\w.]+)/.exec(b)||0>b.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(b)||[];
return{
browser:b[1]||"",version:b[2]||"0"
}
};
Ra=g.uaMatch(yc.userAgent);
ba={

};
Ra.browser&&(ba[Ra.browser]=!0,ba.version=Ra.version);
ba.chrome?ba.webkit=!0:ba.webkit&&(ba.safari=!0);
g.browser=ba;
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
var c=b(v);
return b
};
var M,ka,la,pb=/alpha\([^)]*\)/i,td=/opacity=([^)]*)/,ud=/^(top|right|bottom|left)$/,vd=/^(none|table(?!-c[ea]).+)/,gc=/^margin/,uc=RegExp("^("+Ba+")(.*)$","i"),va=RegExp("^("+Ba+")(?!px)[a-z%]+$","i"),wd=RegExp("^([-+])=("+Ba+")","i"),Ua={

},xd={
position:"absolute",
visibility:"hidden",display:"block"
},hc={
letterSpacing:0,fontWeight:400
},da=["Top","Right","Bottom","Left"],ub=["Webkit","O","Moz","ms"],yd=g.fn.toggle;
g.fn.extend({
css:function(b,d){
return g.access(this,function(b,d,e){
return e!==c?g.style(b,d,e):g.css(b,d)
},b,d,1<arguments.length)
},show:function(){
return J(this,!0)
},hide:function(){
return J(this)
},toggle:function(b,c){
var d="boolean"==typeof b;
return g.isFunction(b)&&g.isFunction(c)?yd.apply(this,arguments):this.each(function(){
(d?b:B(this))?g(this).show():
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
},style:function(b,d,e,l){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var f,j,n,q=g.camelCase(d),m=b.style;
d=g.cssProps[q]||(g.cssProps[q]=x(m,q));
n=g.cssHooks[d]||g.cssHooks[q];
if(e===c)return n&&"get"in n&&(f=n.get(b,
!1,l))!==c?f:m[d];
j=typeof e;
"string"===j&&(f=wd.exec(e))&&(e=(f[1]+1)*f[2]+parseFloat(g.css(b,d)),j="number");
if(!(null==e||"number"===j&&isNaN(e)))if("number"===j&&!g.cssNumber[q]&&(e+="px"),!n||!("set"in n)||(e=n.set(b,e,l))!==c)try{
m[d]=e
}catch(r){

}
}
},css:function(b,d,e,l){
var f,j,n,q=g.camelCase(d);
return d=g.cssProps[q]||(g.cssProps[q]=x(b.style,q)),n=g.cssHooks[d]||g.cssHooks[q],n&&"get"in n&&(f=n.get(b,!0,l)),f===c&&(f=M(b,d)),"normal"===f&&d in hc&&(f=hc[d]),e||l!==c?(j=parseFloat(f),e||
g.isNumeric(j)?j||0:f):f
},swap:function(b,c,d){
var e,l={

};
for(e in c)l[e]=b.style[e],b.style[e]=c[e];
d=d.call(b);
for(e in c)b.style[e]=l[e];
return d
}
});
b.getComputedStyle?M=function(c,d){
var e,l,f,j,n=b.getComputedStyle(c,null),q=c.style;
return n&&(e=n[d],""===e&&!g.contains(c.ownerDocument,c)&&(e=g.style(c,d)),va.test(e)&&gc.test(d)&&(l=q.width,f=q.minWidth,j=q.maxWidth,q.minWidth=q.maxWidth=q.width=e,e=n.width,q.width=l,q.minWidth=f,q.maxWidth=j)),e
}:v.documentElement.currentStyle&&(M=function(b,
c){
var d,e,l=b.currentStyle&&b.currentStyle[c],f=b.style;
return null==l&&f&&f[c]&&(l=f[c]),va.test(l)&&!ud.test(c)&&(d=f.left,e=b.runtimeStyle&&b.runtimeStyle.left,e&&(b.runtimeStyle.left=b.currentStyle.left),f.left="fontSize"===c?"1em":l,l=f.pixelLeft+"px",f.left=d,e&&(b.runtimeStyle.left=e)),""===l?"auto":l
});
g.each(["height","width"],function(b,c){
g.cssHooks[c]={
get:function(b,d,e){
if(d)return 0===b.offsetWidth&&vd.test(M(b,"display"))?g.swap(b,xd,function(){
return Y(b,c,e)
}):Y(b,c,e)
},set:function(b,
d,e){
return C(b,d,e?D(b,c,e,g.support.boxSizing&&"border-box"===g.css(b,"boxSizing")):0)
}
}
});
g.support.opacity||(g.cssHooks.opacity={
get:function(b,c){
return td.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var d=b.style,e=b.currentStyle,l=g.isNumeric(c)?"alpha(opacity="+100*c+")":"",f=e&&e.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===g.trim(f.replace(pb,""))&&d.removeAttribute&&(d.removeAttribute("filter"),e&&!e.filter)))d.filter=
pb.test(f)?f.replace(pb,l):f+" "+l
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
var e=M(b,c);
return va.test(e)?g(b).position()[c]+"px":e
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
var e="string"==typeof d?d.split(" "):[d],l={

};
for(d=0;
4>d;
d++)l[b+da[d]+c]=e[d]||e[d-2]||e[0];
return l
}
};
gc.test(b)||(g.cssHooks[b+c].set=C)
});
var zd=/%20/g,vc=/\[\]$/,ic=/\r?\n/g,Ad=/^(?:color|date|datetime|datetime-local|email|hidden|month|number|password|range|search|tel|text|time|url|week)$/i,
Bd=/^(?:select|textarea)/i;
g.fn.extend({
serialize:function(){
return g.param(this.serializeArray())
},serializeArray:function(){
return this.map(function(){
return this.elements?g.makeArray(this.elements):this
}).filter(function(){
return this.name&&!this.disabled&&(this.checked||Bd.test(this.nodeName)||Ad.test(this.type))
}).map(function(b,c){
var d=g(this).val();
return null==d?null:g.isArray(d)?g.map(d,function(b){
return{
name:c.name,value:b.replace(ic,"\r\n")
}
}):{
name:c.name,value:d.replace(ic,"\r\n")
}
}).get()
}
});

g.param=function(b,d){
var e,l=[],f=function(b,c){
c=g.isFunction(c)?c():null==c?"":c;
l[l.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=g.ajaxSettings&&g.ajaxSettings.traditional);
if(g.isArray(b)||b.jquery&&!g.isPlainObject(b))g.each(b,function(){
f(this.name,this.value)
});
else for(e in b)F(e,b[e],d,f);
return l.join("&").replace(zd,"+")
};
var oa,ja,Cd=/#.*$/,Dd=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Ed=/^(?:GET|HEAD)$/,Fd=/^\/\//,jc=/\?/,Gd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Hd=/([?&])_=[^&]*/,kc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,lc=g.fn.load,Va={

},mc={

},nc=["*/"]+["*"];
try{
ja=xc.href
}catch(Qd){
ja=v.createElement("a"),ja.href="",ja=ja.href
}oa=kc.exec(ja.toLowerCase())||[];
g.fn.load=function(b,d,e){
if("string"!=typeof b&&lc)return lc.apply(this,arguments);
if(!this.length)return this;
var l,f,j,n=this,q=b.indexOf(" ");
return 0<=q&&(l=b.slice(q,b.length),b=b.slice(0,q)),g.isFunction(d)?(e=d,d=c):d&&"object"==typeof d&&(f="POST"),g.ajax({
url:b,type:f,dataType:"html",
data:d,complete:function(b,c){
e&&n.each(e,j||[b.responseText,c,b])
}
}).done(function(b){
j=arguments;
n.html(l?g("<div>").append(b.replace(Gd,"")).find(l):b)
}),this
};
g.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
g.fn[c]=function(b){
return this.on(c,b)
}
});
g.each(["get","post"],function(b,d){
g[d]=function(b,e,l,f){
return g.isFunction(e)&&(f=f||l,l=e,e=c),g.ajax({
type:d,url:b,data:e,success:l,dataType:f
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
return c?wb(b,g.ajaxSettings):(c=b,b=g.ajaxSettings),wb(b,c),b
},ajaxSettings:{
url:ja,isLocal:/^(?:about|app|app\-storage|.+\-extension|file|res|widget):$/.test(oa[1]),global:!0,type:"GET",contentType:"application/x-www-form-urlencoded;
 charset=UTF-8",processData:!0,async:!0,accepts:{
xml:"application/xml, text/xml",html:"text/html",text:"text/plain",json:"application/json, text/javascript","*":nc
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
},ajaxPrefilter:vb(Va),ajaxTransport:vb(mc),ajax:function(b,d){
function e(b,d,j,m){
var p,A,y,N,L,P=d;
if(2!==D){
D=2;
q&&clearTimeout(q);
n=c;
f=m||"";
E.readyState=0<b?4:0;
if(j){
N=s;
m=E;
var R,z,C,G,I=N.contents,H=N.dataTypes,K=N.responseFields;
for(z in K)z in j&&(m[K[z]]=j[z]);
for(;
"*"===H[0];
)H.shift(),
R===c&&(R=N.mimeType||m.getResponseHeader("content-type"));
if(R)for(z in I)if(I[z]&&I[z].test(R)){
H.unshift(z);
break
}if(H[0]in j)C=H[0];
else{
for(z in j){
if(!H[0]||N.converters[z+" "+H[0]]){
C=z;
break
}G||(G=z)
}C=C||G
}N=j=C?(C!==H[0]&&H.unshift(C),j[C]):void 0
}if(200<=b&&300>b||304===b)if(s.ifModified&&(L=E.getResponseHeader("Last-Modified"),L&&(g.lastModified[l]=L),L=E.getResponseHeader("Etag"),L&&(g.etag[l]=L)),304===b)P="notmodified",p=!0;
else{
var F;
a:{
p=s;
A=N;
var M,P=p.dataTypes.slice();
j=P[0];
R=
{

};
z=0;
p.dataFilter&&(A=p.dataFilter(A,p.dataType));
if(P[1])for(F in p.converters)R[F.toLowerCase()]=p.converters[F];
for(;
y=P[++z];
)if("*"!==y){
if("*"!==j&&j!==y){
F=R[j+" "+y]||R["* "+y];
if(!F)for(M in R)if(L=M.split(" "),L[1]===y&&(F=R[j+" "+L[0]]||R["* "+L[0]])){
!0===F?F=R[M]:!0!==R[M]&&(y=L[0],P.splice(z--,0,y));
break
}if(!0!==F)if(F&&p["throws"])A=F(A);
else try{
A=F(A)
}catch(O){
F={
state:"parsererror",error:F?O:"No conversion from "+j+" to "+y
};
break a
}
}j=y
}F={
state:"success",data:A
}
}p=F;
P=p.state;

A=p.data;
y=p.error;
p=!y
}else if(y=P,!P||b)P="error",0>b&&(b=0);
E.status=b;
E.statusText=(d||P)+"";
p?v.resolveWith(t,[A,P,E]):v.rejectWith(t,[E,P,y]);
E.statusCode(J);
J=c;
r&&x.trigger("ajax"+(p?"Success":"Error"),[E,s,p?A:y]);
B.fireWith(t,[E,P]);
r&&(x.trigger("ajaxComplete",[E,s]),--g.active||g.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var l,f,j,n,q,m,r,p,s=g.ajaxSetup({

},d),t=s.context||s,x=t!==s&&(t.nodeType||t instanceof g)?g(t):g.event,v=g.Deferred(),B=g.Callbacks("once memory"),
J=s.statusCode||{

},z={

},C={

},D=0,G="canceled",E={
readyState:0,setRequestHeader:function(b,c){
if(!D){
var d=b.toLowerCase();
b=C[d]=C[d]||b;
z[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===D?f:null
},getResponseHeader:function(b){
var d;
if(2===D){
if(!j)for(j={

};
d=Dd.exec(f);
)j[d[1].toLowerCase()]=d[2];
d=j[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return D||(s.mimeType=b),this
},abort:function(b){
return b=b||G,n&&n.abort(b),e(0,b),this
}
};
v.promise(E);
E.success=E.done;

E.error=E.fail;
E.complete=B.add;
E.statusCode=function(b){
if(b){
var c;
if(2>D)for(c in b)J[c]=[J[c],b[c]];
else c=b[E.status],E.always(c)
}return this
};
s.url=((b||s.url)+"").replace(Cd,"").replace(Fd,oa[1]+"//");
s.dataTypes=g.trim(s.dataType||"*").toLowerCase().split(ea);
null==s.crossDomain&&(m=kc.exec(s.url.toLowerCase())||!1,s.crossDomain=m&&m.join(":")+(m[3]?"":"http:"===m[1]?80:443)!==oa.join(":")+(oa[3]?"":"http:"===oa[1]?80:443));
s.data&&s.processData&&"string"!=typeof s.data&&(s.data=g.param(s.data,
s.traditional));
wa(Va,s,d,E);
if(2===D)return E;
r=s.global;
s.type=s.type.toUpperCase();
s.hasContent=!Ed.test(s.type);
r&&0===g.active++&&g.event.trigger("ajaxStart");
if(!s.hasContent&&(s.data&&(s.url+=(jc.test(s.url)?"&":"?")+s.data,delete s.data),l=s.url,!1===s.cache)){
m=g.now();
var I=s.url.replace(Hd,"$1_="+m);
s.url=I+(I===s.url?(jc.test(s.url)?"&":"?")+"_="+m:"")
}(s.data&&s.hasContent&&!1!==s.contentType||d.contentType)&&E.setRequestHeader("Content-Type",s.contentType);
s.ifModified&&(l=l||s.url,
g.lastModified[l]&&E.setRequestHeader("If-Modified-Since",g.lastModified[l]),g.etag[l]&&E.setRequestHeader("If-None-Match",g.etag[l]));
E.setRequestHeader("Accept",s.dataTypes[0]&&s.accepts[s.dataTypes[0]]?s.accepts[s.dataTypes[0]]+("*"!==s.dataTypes[0]?", "+nc+";
 q=0.01":""):s.accepts["*"]);
for(p in s.headers)E.setRequestHeader(p,s.headers[p]);
if(!s.beforeSend||!1!==s.beforeSend.call(t,E,s)&&2!==D){
G="abort";
for(p in{
success:1,error:1,complete:1
})E[p](s[p]);
if(n=wa(mc,s,d,E)){
E.readyState=1;
r&&x.trigger("ajaxSend",
[E,s]);
s.async&&0<s.timeout&&(q=setTimeout(function(){
E.abort("timeout")
},s.timeout));
try{
D=1,n.send(z,e)
}catch(H){
if(2>D)e(-1,H);
else throw H;

}
}else e(-1,"No Transport");
return E
}return E.abort()
},active:0,lastModified:{

},etag:{

}
});
var oc=[],Id=/\?/,Sa=/(=)\?(?=&|$)|\?\?/,Jd=g.now();
g.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var b=oc.pop()||g.expando+"_"+Jd++;
return this[b]=!0,b
}
});
g.ajaxPrefilter("json jsonp",function(d,e,l){
var f,j,n,q=d.data,m=d.url,r=!1!==d.jsonp,s=r&&Sa.test(m),
p=r&&!s&&"string"==typeof q&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Sa.test(q);
if("jsonp"===d.dataTypes[0]||s||p)return f=d.jsonpCallback=g.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,j=b[f],s?d.url=m.replace(Sa,"$1"+f):p?d.data=q.replace(Sa,"$1"+f):r&&(d.url+=(Id.test(m)?"&":"?")+d.jsonp+"="+f),d.converters["script json"]=function(){
return n||g.error(f+" was not called"),n[0]
},d.dataTypes[0]="json",b[f]=function(){
n=arguments
},l.always(function(){
b[f]=
j;
d[f]&&(d.jsonpCallback=e.jsonpCallback,oc.push(f));
n&&g.isFunction(j)&&j(n[0]);
n=j=c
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
v.head||v.getElementsByTagName("head")[0]||v.documentElement;
return{
send:function(l,f){
d=v.createElement("script");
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
var pa,qb=b.ActiveXObject?function(){
for(var b in pa)pa[b](0,
1)
}:!1,Kd=0;
g.ajaxSettings.xhr=b.ActiveXObject?function(){
var c;
if(!(c=!this.isLocal&&xb()))a:{
try{
c=new b.ActiveXObject("Microsoft.XMLHTTP");
break a
}catch(d){

}c=void 0
}return c
}:xb;
var rb=g.ajaxSettings.xhr();
g.extend(g.support,{
ajax:!!rb,cors:!!rb&&"withCredentials"in rb
});
g.support.ajax&&g.ajaxTransport(function(d){
if(!d.crossDomain||g.support.cors){
var e;
return{
send:function(l,f){
var j,n,q=d.xhr();
d.username?q.open(d.type,d.url,d.async,d.username,d.password):q.open(d.type,d.url,d.async);
if(d.xhrFields)for(n in d.xhrFields)q[n]=
d.xhrFields[n];
d.mimeType&&q.overrideMimeType&&q.overrideMimeType(d.mimeType);
!d.crossDomain&&!l["X-Requested-With"]&&(l["X-Requested-With"]="XMLHttpRequest");
try{
for(n in l)q.setRequestHeader(n,l[n])
}catch(m){

}q.send(d.hasContent&&d.data||null);
e=function(b,l){
var n,m,r,s,p;
try{
if(e&&(l||4===q.readyState))if(e=c,j&&(q.onreadystatechange=g.noop,qb&&delete pa[j]),l)4!==q.readyState&&q.abort();
else{
n=q.status;
r=q.getAllResponseHeaders();
s={

};
(p=q.responseXML)&&p.documentElement&&(s.xml=p);
try{
s.text=
q.responseText
}catch(t){

}try{
m=q.statusText
}catch(x){
m=""
}!n&&d.isLocal&&!d.crossDomain?n=s.text?200:404:1223===n&&(n=204)
}
}catch(N){
l||f(-1,N)
}s&&f(n,m,s,r)
};
d.async?4===q.readyState?setTimeout(e,0):(j=++Kd,qb&&(pa||(pa={

},g(b).unload(qb)),pa[j]=e),q.onreadystatechange=e):e()
},abort:function(){
e&&e(0,1)
}
}
}
});
var xa,Ta,Ld=/^(?:toggle|show|hide)$/,Md=RegExp("^(?:([-+])=|)("+Ba+")([a-z%]*)$","i"),Nd=/queueHooks$/,ya=[function(b,c,d){
var e,l,f,j,n,q,m=this,r=b.style,s={

},p=[],t=b.nodeType&&B(b);
d.queue||
(n=g._queueHooks(b,"fx"),null==n.unqueued&&(n.unqueued=0,q=n.empty.fire,n.empty.fire=function(){
n.unqueued||q()
}),n.unqueued++,m.always(function(){
m.always(function(){
n.unqueued--;
g.queue(b,"fx").length||n.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[r.overflow,r.overflowX,r.overflowY],"inline"===g.css(b,"display")&&"none"===g.css(b,"float")&&(!g.support.inlineBlockNeedsLayout||"inline"===ca(b.nodeName)?r.display="inline-block":r.zoom=1));
d.overflow&&(r.overflow="hidden",
g.support.shrinkWrapBlocks||m.done(function(){
r.overflow=d.overflow[0];
r.overflowX=d.overflow[1];
r.overflowY=d.overflow[2]
}));
for(e in c)l=c[e],Ld.exec(l)&&(delete c[e],l!==(t?"hide":"show")&&p.push(e));
if(l=p.length){
f=g._data(b,"fxshow")||g._data(b,"fxshow",{

});
t?g(b).show():m.done(function(){
g(b).hide()
});
m.done(function(){
var c;
g.removeData(b,"fxshow",!0);
for(c in s)g.style(b,c,s[c])
});
for(e=0;
e<l;
e++)c=p[e],j=m.createTween(c,t?f[c]:0),s[c]=f[c]||g.style(b,c),c in f||(f[c]=j.start,t&&(j.end=j.start,
j.start="width"===c||"height"===c?1:0))
}
}],qa={
"*":[function(b,c){
var d,e,l=this.createTween(b,c),f=Md.exec(c),j=l.cur(),n=+j||0,q=1,m=20;
if(f){
d=+f[2];
e=f[3]||(g.cssNumber[b]?"":"px");
if("px"!==e&&n){
n=g.css(l.elem,b,!0)||d||1;
do q=q||".5",n/=q,g.style(l.elem,b,n+e);
while(q!==(q=l.cur()/j)&&1!==q&&--m)
}l.unit=e;
l.start=n;
l.end=f[1]?n+(f[1]+1)*d:d
}return l
}]
};
g.Animation=g.extend(zb,{
tweener:function(b,c){
g.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,e=0,l=b.length;
e<l;
e++)d=b[e],qa[d]=qa[d]||
[],qa[d].unshift(c)
},prefilter:function(b,c){
c?ya.unshift(b):ya.push(b)
}
});
g.Tween=O;
O.prototype={
constructor:O,init:function(b,c,d,e,l,f){
this.elem=b;
this.prop=d;
this.easing=l||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=e;
this.unit=f||(g.cssNumber[d]?"":"px")
},cur:function(){
var b=O.propHooks[this.prop];
return b&&b.get?b.get(this):O.propHooks._default.get(this)
},run:function(b){
var c,d=O.propHooks[this.prop];
return this.options.duration?this.pos=c=g.easing[this.easing](b,this.options.duration*
b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),d&&d.set?d.set(this):O.propHooks._default.set(this),this
}
};
O.prototype.init.prototype=O.prototype;
O.propHooks={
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
O.propHooks.scrollTop=O.propHooks.scrollLeft={
set:function(b){
b.elem.nodeType&&b.elem.parentNode&&(b.elem[b.prop]=b.now)
}
};
g.each(["toggle","show","hide"],function(b,c){
var d=g.fn[c];
g.fn[c]=function(e,l,f){
return null==e||"boolean"==typeof e||!b&&g.isFunction(e)&&g.isFunction(l)?d.apply(this,arguments):this.animate(za(c,!0),e,l,f)
}
});
g.fn.extend({
fadeTo:function(b,c,d,e){
return this.filter(B).css("opacity",
0).show().end().animate({
opacity:c
},b,d,e)
},animate:function(b,c,d,e){
var l=g.isEmptyObject(b),f=g.speed(c,d,e);
c=function(){
var c=zb(this,g.extend({

},b),f);
l&&c.stop(!0)
};
return l||!1===f.queue?this.each(c):this.queue(f.queue,c)
},stop:function(b,d,e){
var l=function(b){
var c=b.stop;
delete b.stop;
c(e)
};
return"string"!=typeof b&&(e=d,d=b,b=c),d&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,d=null!=b&&b+"queueHooks",f=g.timers,j=g._data(this);
if(d)j[d]&&j[d].stop&&l(j[d]);
else for(d in j)j[d]&&
j[d].stop&&Nd.test(d)&&l(j[d]);
for(d=f.length;
d--;
)f[d].elem===this&&(null==b||f[d].queue===b)&&(f[d].anim.stop(e),c=!1,f.splice(d,1));
(c||!e)&&g.dequeue(this,b)
})
}
});
g.each({
slideDown:za("show"),slideUp:za("hide"),slideToggle:za("toggle"),fadeIn:{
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
g.fx=O.prototype.init;
g.fx.tick=function(){
for(var b,c=g.timers,
d=0;
d<c.length;
d++)b=c[d],!b()&&c[d]===b&&c.splice(d--,1);
c.length||g.fx.stop()
};
g.fx.timer=function(b){
b()&&g.timers.push(b)&&!Ta&&(Ta=setInterval(g.fx.tick,g.fx.interval))
};
g.fx.interval=13;
g.fx.stop=function(){
clearInterval(Ta);
Ta=null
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
var pc=/^(?:body|html)$/i;
g.fn.offset=function(b){
if(arguments.length)return b===
c?this:this.each(function(c){
g.offset.setOffset(this,b,c)
});
var d,e,l,f,j,n,q,m={
top:0,left:0
},r=this[0],s=r&&r.ownerDocument;
if(s)return(e=s.body)===r?g.offset.bodyOffset(r):(d=s.documentElement,g.contains(d,r)?("undefined"!=typeof r.getBoundingClientRect&&(m=r.getBoundingClientRect()),l=Ab(s),f=d.clientTop||e.clientTop||0,j=d.clientLeft||e.clientLeft||0,n=l.pageYOffset||d.scrollTop,q=l.pageXOffset||d.scrollLeft,{
top:m.top+n-f,left:m.left+q-j
}):m)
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
var l=g(b),f=l.offset(),j=g.css(b,"top"),n=g.css(b,"left"),q={

},m={

},r,s;
("absolute"===e||"fixed"===e)&&-1<g.inArray("auto",[j,n])?(m=l.position(),r=m.top,s=m.left):(r=parseFloat(j)||0,s=parseFloat(n)||0);
g.isFunction(c)&&(c=c.call(b,d,f));
null!=
c.top&&(q.top=c.top-f.top+r);
null!=c.left&&(q.left=c.left-f.left+s);
"using"in c?c.using.call(b,q):l.css(q)
}
};
g.fn.extend({
position:function(){
if(this[0]){
var b=this[0],c=this.offsetParent(),d=this.offset(),e=pc.test(c[0].nodeName)?{
top:0,left:0
}:c.offset();
return d.top-=parseFloat(g.css(b,"marginTop"))||0,d.left-=parseFloat(g.css(b,"marginLeft"))||0,e.top+=parseFloat(g.css(c[0],"borderTopWidth"))||0,e.left+=parseFloat(g.css(c[0],"borderLeftWidth"))||0,{
top:d.top-e.top,left:d.left-e.left
}
}
},offsetParent:function(){
return this.map(function(){
for(var b=
this.offsetParent||v.body;
b&&!pc.test(b.nodeName)&&"static"===g.css(b,"position");
)b=b.offsetParent;
return b||v.body
})
}
});
g.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,d){
var e=/Y/.test(d);
g.fn[b]=function(l){
return g.access(this,function(b,l,f){
var j=Ab(b);
if(f===c)return j?d in j?j[d]:j.document.documentElement[l]:b[l];
j?j.scrollTo(e?g(j).scrollLeft():f,e?f:g(j).scrollTop()):b[l]=f
},b,l,arguments.length,null)
}
});
g.each({
Height:"height",Width:"width"
},function(b,d){
g.each({
padding:"inner"+
b,content:d,"":"outer"+b
},function(e,l){
g.fn[l]=function(l,f){
var j=arguments.length&&(e||"boolean"!=typeof l),n=e||(!0===l||!0===f?"margin":"border");
return g.access(this,function(d,e,l){
var f;
return g.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(f=d.documentElement,Math.max(d.body["scroll"+b],f["scroll"+b],d.body["offset"+b],f["offset"+b],f["client"+b])):l===c?g.css(d,e,l,n):g.style(d,e,l,n)
},d,j?l:c,j,null)
}
})
});
b.jQuery=b.$=g;
"function"==typeof define&&define.amd&&define.amd.jQuery&&
define("jquery",[],function(){
return g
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
f++)if(e=c[f].e,c[f].m.length&&"object"===typeof c[f].m)for(var p=0,m=c[f].m.length;
p<m;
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
}catch(l){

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
d.ctx||m();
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
d.ctx||m();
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
b.usingWebAudio&&b.ctx&&"undefined"!==typeof b.ctx.close&&(b.ctx.close(),b.ctx=null,m());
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
c.ctx||m();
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
var q,m;
if(this._format&&this._format[d])q=this._format[d];
else{
m=this._src[d];
if("string"!==typeof m){
this._emit("loaderror",null,"Non-string found in selected audio sources - ignoring.");
continue
}(q=/^data:audio\/([^;
,]+);
/i.exec(m))||(q=/\.([^.]+)$/.exec(m.split("?",1)[0]));
q&&(q=q[1].toLowerCase())
}if(c.codecs(q)){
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
var s=this,t=s._src;
if(f[t])s._duration=f[t].duration,p(s);
else if(/^data:[^;
]+;
base64,/.test(t)){
b=atob(t.split(",")[1]);
d=new Uint8Array(b.length);
for(q=0;
q<b.length;
++q)d[q]=b.charCodeAt(q);
j(d.buffer,s)
}else{
var x=new XMLHttpRequest;
x.open("GET",t,!0);
x.responseType="arraybuffer";
x.onload=function(){
var b=(x.status+"")[0];
"0"!==b&&"2"!==b&&"3"!==b?s._emit("loaderror",null,"Failed loading audio file with status: "+
x.status+"."):j(x.response,s)
};
x.onerror=function(){
s._webAudio&&(s._html5=!0,s._webAudio=!1,s._sounds=[],delete f[t],s.load())
};
try{
x.send()
}catch(B){
x.onerror()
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
for(var j=0,m=0;
m<e._sounds.length;
m++)e._sounds[m]._paused&&
!e._sounds[m]._ended&&(j++,f=e._sounds[m]._id);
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
var B=Math.max(0,0<p._seek?p._seek:e._sprite[b][0]/1E3),J=Math.max(0,(e._sprite[b][0]+e._sprite[b][1])/
1E3-B),C=1E3*J/Math.abs(p._rate);
p._paused=!1;
p._ended=!1;
p._sprite=b;
p._seek=B;
p._start=e._sprite[b][0]/1E3;
p._stop=(e._sprite[b][0]+e._sprite[b][1])/1E3;
p._loop=!(!p._loop&&!e._sprite[b][2]);
var D=p._node;
if(e._webAudio)f=function(){
e._refreshBuffer(p);
D.gain.setValueAtTime(p._muted||e._muted?0:p._volume,c.ctx.currentTime);
p._playStart=c.ctx.currentTime;
"undefined"===typeof D.bufferSource.start?p._loop?D.bufferSource.noteGrainOn(0,B,86400):D.bufferSource.noteGrainOn(0,B,J):p._loop?D.bufferSource.start(0,
B,86400):D.bufferSource.start(0,B,J);
Infinity!==C&&(e._endTimers[p._id]=setTimeout(e._ended.bind(e,p),C));
d||setTimeout(function(){
e._emit("play",p._id)
},0)
},j="running"===c.state,"loaded"===e._state&&j?f():(e.once(j?"load":"resume",f,j?p._id:null),e._clearTimer(p._id));
else{
var Y=function(){
D.currentTime=B;
D.muted=p._muted||e._muted||c._muted||D.muted;
D.volume=p._volume*c.volume();
D.playbackRate=p._rate;
setTimeout(function(){
D.play();
Infinity!==C&&(e._endTimers[p._id]=setTimeout(e._ended.bind(e,
p),C));
d||e._emit("play",p._id)
},0)
},f="loaded"===e._state&&(window&&window.ejecta||!D.readyState&&c._navigator.isCocoonJS);
if(4===D.readyState||f)Y();
else{
var ca=function(){
Y();
D.removeEventListener(c._canPlayEvent,ca,!1)
};
D.addEventListener(c._canPlayEvent,ca,!1);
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
var m=e._soundById(f[j]);
m&&(m._muted=b,e._webAudio&&m._node?m._node.gain.setValueAtTime(b?0:m._volume,c.ctx.currentTime):m._node&&(m._node.muted=c._muted?!0:b),e._emit("mute",m._id))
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
for(var m=0;
m<f.length;
m++)if(j=b._soundById(f[m]))j._volume=
e,d[2]||b._stopFade(f[m]),b._webAudio&&j._node&&!j._muted?j._node.gain.setValueAtTime(e,c.ctx.currentTime):j._node&&!j._muted&&(j._node.volume=e*c.volume()),b._emit("volume",j._id)
}else return(j=f?b._soundById(f):b._sounds[0])?j._volume:0;
return b
},fade:function(b,d,e,f){
var j=this,m=Math.abs(b-d),p=b>d?"out":"in",B=m/0.01,m=0<B?e/B:e;
4>m&&(B=Math.ceil(B/(4/m)),m=4);
if("loaded"!==j._state)return j._queue.push({
event:"fade",action:function(){
j.fade(b,d,e,f)
}
}),j;
j.volume(b,f);
for(var J=j._getSoundIds(f),
C=0;
C<J.length;
C++){
var D=j._soundById(J[C]);
if(D){
f||j._stopFade(J[C]);
if(j._webAudio&&!D._muted){
var Y=c.ctx.currentTime,ca=Y+e/1E3;
D._volume=b;
D._node.gain.setValueAtTime(b,Y);
D._node.gain.linearRampToValueAtTime(d,ca)
}var F=b;
D._interval=setInterval(function(b,c){
0<B&&(F+="in"===p?0.01:-0.01);
F=Math.max(0,F);
F=Math.min(1,F);
F=Math.round(100*F)/100;
j._webAudio?("undefined"===typeof f&&(j._volume=F),c._volume=F):j.volume(F,b,!0);
F===d&&(clearInterval(c._interval),c._interval=null,j.volume(F,b),
j._emit("fade",b))
}.bind(j,J[C],D),m)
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
if("loaded"!==
b._state)return b._queue.push({
event:"rate",action:function(){
b.rate.apply(b,d)
}
}),b;
"undefined"===typeof f&&(b._rate=e);
f=b._getSoundIds(f);
for(var m=0;
m<f.length;
m++)if(j=b._soundById(f[m])){
j._rateSeek=b.seek(f[m]);
j._playStart=b._webAudio?c.ctx.currentTime:j._playStart;
j._rate=e;
b._webAudio&&j._node&&j._node.bufferSource?j._node.bufferSource.playbackRate.value=e:j._node&&(j._node.playbackRate=e);
var p=b.seek(f[m]),p=1E3*((b._sprite[j._sprite][0]+b._sprite[j._sprite][1])/1E3-p)/Math.abs(j._rate);

if(b._endTimers[f[m]]||!j._paused)b._clearTimer(f[m]),b._endTimers[f[m]]=setTimeout(b._ended.bind(b,j),p);
b._emit("rate",j._id)
}
}else return(j=b._soundById(f))?j._rate:b._rate;
return b
},seek:function(){
var b=this,d=arguments,e,f;
0===d.length?f=b._sounds[0]._id:1===d.length?0<=b._getSoundIds().indexOf(d[0])?f=parseInt(d[0],10):(f=b._sounds[0]._id,e=parseFloat(d[0])):2===d.length&&(e=parseFloat(d[0]),f=parseInt(d[1],10));
if("undefined"===typeof f)return b;
if("loaded"!==b._state)return b._queue.push({
event:"seek",
action:function(){
b.seek.apply(b,d)
}
}),b;
var j=b._soundById(f);
if(j)if("number"===typeof e&&0<=e){
var m=b.playing(f);
m&&b.pause(f,!0);
j._seek=e;
j._ended=!1;
b._clearTimer(f);
m&&b.play(f,!0);
!b._webAudio&&j._node&&(j._node.currentTime=e);
b._emit("seek",f)
}else return b._webAudio?(e=b.playing(f)?c.ctx.currentTime-j._playStart:0,j._seek+((j._rateSeek?j._rateSeek-j._seek:0)+e*Math.abs(j._rate))):j._node.currentTime;
return b
},playing:function(b){
if("number"===typeof b)return(b=this._soundById(b))?!b._paused:
!1;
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
base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=",b[d]._node.removeEventListener("error",
b[d]._errorFn,!1),b[d]._node.removeEventListener(c._canPlayEvent,b[d]._loadFn,!1));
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
var e=this["_on"+
b],f=0;
if(c)for(f=0;
f<e.length;
f++){
if(c===e[f].fn&&d===e[f].id){
e.splice(f,1);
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
},
_loadQueue:function(){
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
this._endTimers[b._id]=setTimeout(this._ended.bind(this,
b),e)
}this._webAudio&&!d&&(b._paused=!0,b._ended=!0,b._seek=b._start||0,b._rateSeek=0,this._clearTimer(b._id),this._cleanBuffer(b._node),c._autoSuspend());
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
b<
this._sounds.length;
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
b._node.bufferSource=c.ctx.createBufferSource();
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
}b.bufferSource=null;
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
var b=this._parent,d=c._muted||this._muted||
this._parent._muted?0:this._volume;
b._webAudio?(this._node="undefined"===typeof c.ctx.createGain?c.ctx.createGainNode():c.ctx.createGain(),this._node.gain.setValueAtTime(d,c.ctx.currentTime),this._node.paused=!0,this._node.connect(c.masterGain)):(this._node=new Audio,this._errorFn=this._errorListener.bind(this),this._node.addEventListener("error",this._errorFn,!1),this._loadFn=this._loadListener.bind(this),this._node.addEventListener(c._canPlayEvent,this._loadFn,!1),this._node.src=b._src,this._node.preload=
"auto",this._node.volume=d*c.volume(),this._node.load());
return this
},reset:function(){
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
this._node.removeEventListener("error",this._errorListener,
!1)
},_loadListener:function(){
var b=this._parent;
b._duration=Math.ceil(10*this._node.duration)/10;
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
},p=function(b,
c){
c&&!b._duration&&(b._duration=c.duration);
0===Object.keys(b._sprite).length&&(b._sprite={
__default:[0,1E3*b._duration]
});
"loaded"!==b._state&&(b._state="loaded",b._emit("load"),b._loadQueue())
},m=function(){
try{
"undefined"!==typeof AudioContext?c.ctx=new AudioContext:"undefined"!==typeof webkitAudioContext?c.ctx=new webkitAudioContext:c.usingWebAudio=!1
}catch(b){
c.usingWebAudio=!1
}var d=/iP(hone|od|ad)/.test(c._navigator&&c._navigator.platform),e=c._navigator&&c._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
e=e?parseInt(e[1],10):null;
if(d&&e&&9>e&&(d=/safari/.test(c._navigator&&c._navigator.userAgent.toLowerCase()),c._navigator&&c._navigator.standalone&&!d||c._navigator&&!c._navigator.standalone&&!d))c.usingWebAudio=!1;
c.usingWebAudio&&(c.masterGain="undefined"===typeof c.ctx.createGain?c.ctx.createGainNode():c.ctx.createGain(),c.masterGain.gain.value=1,c.masterGain.connect(c.ctx.destination));
c._setup()
};
"function"===typeof define&&define.amd&&define([],function(){
return{
Howler:c,Howl:d
}
});
"undefined"!==
typeof exports&&(exports.Howler=c,exports.Howl=d);
"undefined"!==typeof window?(window.HowlerGlobal=b,window.Howler=c,window.Howl=d,window.Sound=e):"undefined"!==typeof global&&(global.HowlerGlobal=b,global.Howler=c,global.Howl=d,global.Sound=e)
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
HowlerGlobal.prototype.orientation=function(b,c,d,e,l,n){
if(!this.ctx||!this.ctx.listener)return this;
var q=this._orientation;
c="number"!==typeof c?q[1]:c;
d="number"!==typeof d?q[2]:d;
e="number"!==typeof e?q[3]:e;
l="number"!==typeof l?q[4]:l;
n="number"!==typeof n?q[5]:n;
if("number"===typeof b)this._orientation=[b,c,d,e,l,n],this.ctx.listener.setOrientation(b,c,d,e,l,n);
else return q;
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
var m="undefined"===typeof Howler.ctx.createStereoPanner?"spatial":"stereo";
if("undefined"===typeof c)if("number"===typeof b)d._stereo=b,d._pos=[b,0,0];
else return d._stereo;
for(var l=d._getSoundIds(c),n=0;
n<l.length;
n++){
var q=d._soundById(l[n]);
if(q)if("number"===typeof b)q._stereo=b,q._pos=[b,0,0],q._node&&(q._pannerAttr.panningModel="equalpower",(!q._panner||!q._panner.pan)&&e(q,m),"spatial"===m?q._panner.setPosition(b,0,0):q._panner.pan.value=b),d._emit("stereo",q._id);
else return q._stereo
}return d
};

Howl.prototype.pos=function(b,c,d,m){
var l=this;
if(!l._webAudio)return l;
if("loaded"!==l._state)return l._queue.push({
event:"pos",action:function(){
l.pos(b,c,d,m)
}
}),l;
c="number"!==typeof c?0:c;
d="number"!==typeof d?-0.5:d;
if("undefined"===typeof m)if("number"===typeof b)l._pos=[b,c,d];
else return l._pos;
for(var n=l._getSoundIds(m),q=0;
q<n.length;
q++){
var r=l._soundById(n[q]);
if(r)if("number"===typeof b)r._pos=[b,c,d],r._node&&((!r._panner||r._panner.pan)&&e(r,"spatial"),r._panner.setPosition(b,c,
d)),l._emit("pos",r._id);
else return r._pos
}return l
};
Howl.prototype.orientation=function(b,c,d,m){
var l=this;
if(!l._webAudio)return l;
if("loaded"!==l._state)return l._queue.push({
event:"orientation",action:function(){
l.orientation(b,c,d,m)
}
}),l;
c="number"!==typeof c?l._orientation[1]:c;
d="number"!==typeof d?l._orientation[2]:d;
if("undefined"===typeof m)if("number"===typeof b)l._orientation=[b,c,d];
else return l._orientation;
for(var n=l._getSoundIds(m),q=0;
q<n.length;
q++){
var r=l._soundById(n[q]);

if(r)if("number"===typeof b)r._orientation=[b,c,d],r._node&&(r._panner||(r._pos||(r._pos=l._pos||[0,0,-0.5]),e(r,"spatial")),r._panner.setOrientation(b,c,d)),l._emit("orientation",r._id);
else return r._orientation
}return l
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
for(var m=0;
m<d.length;
m++)if(b=this._soundById(d[m])){
var l=b._pannerAttr,l={
coneInnerAngle:"undefined"!==typeof c.coneInnerAngle?c.coneInnerAngle:l.coneInnerAngle,coneOuterAngle:"undefined"!==typeof c.coneOuterAngle?c.coneOuterAngle:l.coneOuterAngle,
coneOuterGain:"undefined"!==typeof c.coneOuterGain?c.coneOuterGain:l.coneOuterGain,distanceModel:"undefined"!==typeof c.distanceModel?c.distanceModel:l.distanceModel,maxDistance:"undefined"!==typeof c.maxDistance?c.maxDistance:l.maxDistance,panningModel:"undefined"!==typeof c.panningModel?c.panningModel:l.panningModel,refDistance:"undefined"!==typeof c.refDistance?c.refDistance:l.refDistance,rolloffFactor:"undefined"!==typeof c.rolloffFactor?c.rolloffFactor:l.rolloffFactor
},n=b._panner;
n?(n.coneInnerAngle=
l.coneInnerAngle,n.coneOuterAngle=l.coneOuterAngle,n.coneOuterGain=l.coneOuterGain,n.distanceModel=l.distanceModel,n.maxDistance=l.maxDistance,n.panningModel=l.panningModel,n.refDistance=l.refDistance,n.rolloffFactor=l.rolloffFactor):(b._pos||(b._pos=this._pos||[0,0,-0.5]),e(b,"spatial"))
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
var x=ig.getVendorAttribute(p,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(p,"getImageDataHD");
var B=b.width/x,J=b.height/x;
j.width=Math.ceil(B);
j.height=Math.ceil(J);
p.drawImage(b,0,0,B,J);
return 1===x?p.getImageData(c,d,e,f):p.getImageDataHD(c,d,e,f)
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
}var n=this.prototype;
e=!0;

var q=new this;
e=!1;
for(var r in c)q[r]="function"==typeof c[r]&&"function"==typeof n[r]&&f.test(c[r])?function(b,c){
return function(){
var d=this.parent;
this.parent=n[b];
var e=c.apply(this,arguments);
this.parent=d;
return e
}
}(r,c[r]):c[r];
d.prototype=q;
d.prototype.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=p;
d.classId=q.classId=++j;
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
this.height),d=this.width*b,e=this.height*b,f=ig.$new("canvas");
f.width=d;
f.height=e;
for(var j=f.getContext("2d"),p=j.getImageData(0,0,d,e),m=0;
m<e;
m++)for(var l=0;
l<d;
l++){
var n=4*(Math.floor(m/b)*this.width+Math.floor(l/b)),q=4*(m*d+l);
p.data[q]=c.data[n];
p.data[q+1]=c.data[n+1];
p.data[q+2]=c.data[n+2];
p.data[q+3]=c.data[n+3]
}j.putImageData(p,0,0);
this.data=f
},draw:function(b,c,d,e,f,j){
if(this.loaded){
var p=ig.system.scale;
f=(f?f:this.width)*p;
j=(j?j:this.height)*p;
ig.system.context.drawImage(this.data,
d?d*p:0,e?e*p:0,f,j,ig.system.getDrawPos(b),ig.system.getDrawPos(c),f,j);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,e,f,j,p){
f=f?f:e;
if(this.loaded&&!(e>this.width||f>this.height)){
var m=ig.system.scale,l=Math.floor(e*m),n=Math.floor(f*m),q=j?-1:1,r=p?-1:1;
if(j||p)ig.system.context.save(),ig.system.context.scale(q,r);
ig.system.context.drawImage(this.data,Math.floor(d*e)%this.width*m,Math.floor(d*e/this.width)*f*m,l,n,ig.system.getDrawPos(b)*q-(j?l:0),ig.system.getDrawPos(c)*r-(p?n:0),l,n);
(j||
p)&&ig.system.context.restore();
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
d&&(j.addEventListener("canplaythrough",function m(c){
j.removeEventListener("canplaythrough",m,!1);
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
var e=this.constructor.prototype;
this.pos.x=b;
this.pos.y=c;
this.last.x=b;
this.last.y=c;
this.vel.x=e.vel.x;
this.vel.y=e.vel.y;
this.accel.x=e.accel.x;
this.accel.y=e.accel.y;
this.health=e.health;
this._killed=e._killed;
this.standing=e.standing;
this.type=e.type;
this.checkAgainst=e.checkAgainst;
this.collides=e.collides;
ig.merge(this,d)
},addAnim:function(b,c,d,e){
if(!this.animSheet)throw"No animSheet to add the animation "+
b+" to.";
c=new ig.Animation(this.animSheet,c,d,e);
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
},getNewVelocity:function(b,c,d,e){
return c?(b+c*ig.system.tick).limit(-e,e):d?(c=d*ig.system.tick,0<b-c?b-c:0>b+c?b+c:0):b.limit(-e,e)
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
var e=b.pos.x+b.size.x-c.pos.x;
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
}else ig.game.gravity&&(c.standing||0<b.vel.y)?(d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,0,-(b.pos.y+b.size.y-c.pos.y),b.size.x,b.size.y),b.pos.y=d.pos.y,0<b.bounciness&&
b.vel.y>b.minBounceVelocity?b.vel.y*=-b.bounciness:(b.standing=!0,b.vel.y=0)):(d=(b.vel.y-c.vel.y)/2,b.vel.y=-d,c.vel.y=d,f=c.vel.x*ig.system.tick,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,f,-e/2,b.size.x,b.size.y),b.pos.y=d.pos.y,b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,0,e/2,c.size.x,c.size.y),c.pos.y=b.pos.y)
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
},trace:function(b,c,f,j,p,m){
var l={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},n=Math.ceil(Math.max(Math.abs(f),Math.abs(j))/this.tilesize);
if(1<n)for(var q=f/n,r=j/n,s=0;
s<n&&(q||r)&&!(this._traceStep(l,
b,c,q,r,p,m,f,j,s),b=l.pos.x,c=l.pos.y,l.collision.x&&(f=q=0),l.collision.y&&(j=r=0),l.collision.slope);
s++);
else this._traceStep(l,b,c,f,j,p,m,f,j,0);
return l
},_traceStep:function(b,c,f,j,p,m,l,n,q,r){
b.pos.x+=j;
b.pos.y+=p;
var s=0;
if(j){
var t=0<j?m:0,x=0>j?this.tilesize:0,s=Math.max(Math.floor(f/this.tilesize),0),B=Math.min(Math.ceil((f+l)/this.tilesize),this.height);
j=Math.floor((b.pos.x+t)/this.tilesize);
var J=Math.floor((c+t)/this.tilesize);
if(0<r||j==J||0>J||J>=this.width)J=-1;
if(0<=j&&j<this.width)for(var C=
s;
C<B&&!(-1!=J&&(s=this.data[C][J],1<s&&s<=this.lastSlope&&this._checkTileDef(b,s,c,f,n,q,m,l,J,C)));
C++)if(s=this.data[C][j],1==s||s>this.lastSlope||1<s&&this._checkTileDef(b,s,c,f,n,q,m,l,j,C)){
if(1<s&&s<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=s;
c=b.pos.x=j*this.tilesize-t+x;
n=0;
break
}
}if(p){
t=0<p?l:0;
p=0>p?this.tilesize:0;
s=Math.max(Math.floor(b.pos.x/this.tilesize),0);
x=Math.min(Math.ceil((b.pos.x+m)/this.tilesize),this.width);
C=Math.floor((b.pos.y+t)/this.tilesize);

B=Math.floor((f+t)/this.tilesize);
if(0<r||C==B||0>B||B>=this.height)B=-1;
if(0<=C&&C<this.height)for(j=s;
j<x&&!(-1!=B&&(s=this.data[B][j],1<s&&s<=this.lastSlope&&this._checkTileDef(b,s,c,f,n,q,m,l,j,B)));
j++)if(s=this.data[C][j],1==s||s>this.lastSlope||1<s&&this._checkTileDef(b,s,c,f,n,q,m,l,j,C)){
if(1<s&&s<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=s;
b.pos.y=C*this.tilesize-t+p;
break
}
}
},_checkTileDef:function(b,c,f,j,p,m,l,n,q,r){
var s=this.tiledef[c];
if(!s)return!1;
c=(s[2]-
s[0])*this.tilesize;
var t=(s[3]-s[1])*this.tilesize,x=s[4];
l=f+p+(0>t?l:0)-(q+s[0])*this.tilesize;
n=j+m+(0<c?n:0)-(r+s[1])*this.tilesize;
if(0<c*n-t*l){
if(0>p*-t+m*c)return x;
q=Math.sqrt(c*c+t*t);
r=t/q;
q=-c/q;
var B=l*r+n*q,s=r*B,B=q*B;
if(s*s+B*B>=p*p+m*m)return x||0.5>c*(n-m)-t*(l-p);
b.pos.x=f+p-s;
b.pos.y=j+m-B;
b.collision.slope={
x:c,y:t,nx:r,ny:q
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
var f=d/this.tilesize/ig.system.scale+1,j=e/this.tilesize/ig.system.scale+1,p=b*this.chunkSize/ig.system.scale%this.tilesize,m=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var l=ig.$new("canvas");
l.width=d;
l.height=e;
l.retinaResolutionEnabled=!1;
e=l.getContext("2d");
ig.System.scaleMode(l,e);
d=ig.system.context;

ig.system.context=e;
for(e=0;
e<f;
e++)for(var n=0;
n<j;
n++)if(e+b<this.width&&n+c<this.height){
var q=this.data[n+c][e+b];
q&&this.tiles.drawTile(e*this.tilesize-p,n*this.tilesize-m,q-1,this.tilesize)
}ig.system.context=d;
return l
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
if(this.repeat)var d=
this.width*this.tilesize*ig.system.scale,b=(b%d+d)%d,d=this.height*this.tilesize*ig.system.scale,c=(c%d+d)%d;
var d=Math.max(Math.floor(b/this.chunkSize),0),e=Math.max(Math.floor(c/this.chunkSize),0),f=Math.ceil((b+ig.system.realWidth)/this.chunkSize),j=Math.ceil((c+ig.system.realHeight)/this.chunkSize),p=this.preRenderedChunks[0].length,m=this.preRenderedChunks.length;
this.repeat||(f=Math.min(f,p),j=Math.min(j,m));
for(var l=0;
e<j;
e++){
for(var n=0,q=d;
q<f;
q++){
var r=this.preRenderedChunks[e%m][q%p],
s=-b+q*this.chunkSize-n,t=-c+e*this.chunkSize-l;
ig.system.context.drawImage(r,s,t);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle="#f0f",ig.system.context.strokeRect(s,t,this.chunkSize,this.chunkSize));
this.repeat&&r.width<this.chunkSize&&s+r.width<ig.system.realWidth&&(n+=this.chunkSize-r.width,f++)
}this.repeat&&r.height<this.chunkSize&&t+r.height<ig.system.realHeight&&(l+=this.chunkSize-r.height,j++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),
e=(this.scroll.y/this.tilesize).toInt(),f=this.scroll.x%this.tilesize,j=this.scroll.y%this.tilesize,p=-f-this.tilesize,f=ig.system.width+this.tilesize-f,m=ig.system.height+this.tilesize-j,l=-1,j=-j-this.tilesize;
j<m;
l++,j+=this.tilesize){
var n=l+e;
if(n>=this.height||0>n){
if(!this.repeat)continue;
n=(n%this.height+this.height)%this.height
}for(var q=-1,r=p;
r<f;
q++,r+=this.tilesize){
b=q+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=(b%this.width+this.width)%this.width
}if(b=this.data[n][b])(c=this.anims[b-
1])?c.draw(r,j):this.tiles.drawTile(r,j,b-1,this.tilesize)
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

},f=Math.floor(d.pos.y/this.cellSize),j=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,p=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,m=Math.floor(d.pos.x/this.cellSize);
m<j;
m++)for(var l=f;
l<p;
l++)if(b[m])if(b[m][l]){
for(var n=b[m][l],q=0;
q<n.length;
q++)d.touches(n[q])&&!e[n[q].id]&&(e[n[q].id]=!0,ig.Entity.checkPair(d,n[q]));
n.push(d)
}else b[m][l]=[d];
else b[m]={

},b[m][l]=[d]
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
}
})
});
ig.baked=!0;

ig.module("plugins.handlers.size-handler").requires("plugins.data.vector").defines(function(){
ig.SizeHandler=ig.Class.extend({
portraitMode:!1,desktop:{
actualSize:new Vector2(window.innerWidth,window.innerHeight),actualResolution:new Vector2(640,480)
},mobile:{
actualSize:new Vector2(window.innerWidth,window.innerHeight),actualResolution:new Vector2(640,480)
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
p=this.dynamicClickableEntityDivs[d].entity_pos_y,f=this.dynamicClickableEntityDivs[d].width,e=this.dynamicClickableEntityDivs[d].height,m=Math.floor(j*this.scaleRatioMultiplier.x)+"px",p=Math.floor(p*this.scaleRatioMultiplier.y)+"px",f=Math.floor(f*this.scaleRatioMultiplier.x)+"px",c=Math.floor(e*this.scaleRatioMultiplier.y)+"px";
else var e=ig.domHandler.getElementById("#canvas"),e=ig.domHandler.getOffsets(e),m=e.left,l=e.top,j=this.dynamicClickableEntityDivs[d].entity_pos_x,p=this.dynamicClickableEntityDivs[d].entity_pos_y,
f=this.dynamicClickableEntityDivs[d].width,e=this.dynamicClickableEntityDivs[d].height,m=Math.floor(m+j*c)+"px",p=Math.floor(l+p*c)+"px",f=Math.floor(f*c)+"px",c=Math.floor(e*c)+"px";
ig.domHandler.css(b,{
"float":"left",position:"absolute",left:m,top:p,width:f,height:c,"z-index":3
})
}
},resize:function(){
this.sizeCalcs();
this.resizeLayers()
},reorient:function(){
if(ig.ua.mobile){
var b=this.portraitMode?window.innerHeight<window.innerWidth:window.innerHeight>window.innerWidth,c=this.domHandler.getElementById("#orientate"),
d=this.domHandler.getElementById("#game");
b?(this.domHandler.show(c),this.domHandler.hide(d)):(this.domHandler.show(d),this.domHandler.hide(c))
}ig.ua.mobile?(this.resize(),this.resizeAds()):this.resize()
},resizeAds:function(){
for(var b in this.adsToResize){
var c=ig.domHandler.getElementById("#"+b),d=ig.domHandler.getElementById("#"+b+"-Box"),e=(window.innerWidth-this.adsToResize[b]["box-width"])/2+"px",f=(window.innerHeight-this.adsToResize[b]["box-height"])/2+"px";
c&&ig.domHandler.css(c,{
width:window.innerWidth,
height:window.innerHeight
});
d&&ig.domHandler.css(d,{
left:e,top:f
})
}
},samsungFix:function(){
ig.ua.android&&!(4.2>parseFloat(navigator.userAgent.slice(navigator.userAgent.indexOf("Android")+8,navigator.userAgent.indexOf("Android")+11)))&&(!(0>navigator.userAgent.indexOf("GT"))&&!(0<navigator.userAgent.indexOf("Chrome"))&&!(0<navigator.userAgent.indexOf("Firefox")))&&(document.addEventListener("touchstart",function(b){
b.preventDefault();
return!1
},!1),document.addEventListener("touchmove",function(b){
b.preventDefault();

return!1
},!1),document.addEventListener("touchend",function(b){
b.preventDefault();
return!1
},!1))
},eventListenerSetup:function(){
window.addEventListener("resize",function(){
this.reorient();
window.scrollTo(0,1)
}.bind(this),!1);
window.addEventListener("orientationchange",function(){
this.reorient();
window.scrollTo(0,1)
}.bind(this),!1);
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
b.stop()
},volume:function(b){
for(var c in this.soundList){
if(0>
b){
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
for(var c in this.soundList){
if(0>b){
this.soundList[c].volume(0);
break
}isNaN(b)?this.soundList[c].volume(1):1<b?this.soundList[c].volume(1):this.soundList[c].volume(b)
}
},getVolume:function(){
for(var b in this.soundList)return this.soundList[b].volume()
},
mute:function(b){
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
},play:function(b){
if(this.isSupported)if(this.bgmPlaying=!0,this.webaudio)if(this.webaudio.buffer){
if(!this.muteFlag&&(this.bgmPlaying=!0,!this.webaudio.source_loop._playing)){
this.webaudio.source_loop=this.webaudio.context.createBufferSource();
this.webaudio.source_loop.buffer=this.webaudio.buffer;
this.webaudio.source_loop.loop=!0;
this.webaudio.source_loop.connect(this.webaudio.gainNode);
isNaN(b)&&(b=0,this.pausedTime&&
(b=this.pausedTime));
this.webaudio.source_loop._startTime=this.webaudio.context.currentTime;
if("noteOn"===this.webaudio.compatibility.start)this.webaudio.source_once=this.webaudio.context.createBufferSource(),this.webaudio.source_once.buffer=this.webaudio.buffer,this.webaudio.source_once.connect(this.webaudio.gainNode),this.webaudio.source_once.noteGrainOn(0,b,this.webaudio.buffer.duration-b),this.webaudio.source_loop[this.webaudio.compatibility.start](this.webaudio.context.currentTime+(this.webaudio.buffer.duration-
b));
else this.webaudio.source_loop[this.webaudio.compatibility.start](0,b);
this.webaudio.source_loop._playing=!0
}
}else this.bgmPlaying=!0;
else if(this.audio){
var c=this.audio;
if(!this.muteFlag){
this.bgmPlaying=!0;
isNaN(b)&&(b=0,this.pausedTime&&(b=this.pausedTime));
var d=this._duration-b;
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
}.bind(this),1E3*d+this.playDelay);
4===c.readyState||!c.readyState&&navigator.isCocoonJS?(c.readyState=4,c.currentTime=b,c.muted=this.muteFlag||c.muted,c.volume=this._volume,setTimeout(function(){
c.play()
},0)):(clearTimeout(this._onEndTimer),this._onEndTimer=null,function(){
var b=function(){
this.play();
c.removeEventListener("canplaythrough",b,!1)
}.bind(this);
c.addEventListener("canplaythrough",b,!1)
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
},cut:{
path:"media/audio/play/cut"
},slide:{
path:"media/audio/play/slide"
},click:{
path:"media/audio/play/click"
},ding1:{
path:"media/audio/play/ding1"
},ding2:{
path:"media/audio/play/ding2"
},ding3:{
path:"media/audio/play/ding3"
},tick:{
path:"media/audio/play/tick"
},
wrong:{
path:"media/audio/play/wrong"
}
},bgm:{
background:{
path:"media/audio/bgm",startOgg:0,endOgg:15.386,startMp3:0,endMp3:15.438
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
ig.game&&ig.game.controller&&"GameCtrl"==ig.game.controller.name&&(!ig.game.states.isPaused&&!ig.game.controller.startCounter)&&ig.game.controller.fnTriggerPause();
ig.soundHandler&&ig.soundHandler.forceMuteAll()
})):(window.onfocus=function(){
ig.soundHandler&&ig.soundHandler.forceUnMuteAll()
},
window.onblur=function(){
ig.game&&ig.game.controller&&"GameCtrl"==ig.game.controller.name&&(!ig.game.states.isPaused&&!ig.game.controller.startCounter)&&ig.game.controller.fnTriggerPause();
ig.soundHandler&&ig.soundHandler.forceMuteAll()
})
},initPowerButtonFix:function(){
var b=this.getHiddenProp();
b&&(b=b.replace(/[H|h]idden/,"")+"visibilitychange",document.addEventListener(b,this.visChange));
window.addEventListener("pagehide",function(){
ig.game&&ig.game.controller&&"GameCtrl"==ig.game.controller.name&&
(!ig.game.states.isPaused&&!ig.game.controller.startCounter)&&ig.game.controller.fnTriggerPause();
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
return!b?!1:document[b]
},
visChange:function(){
ig.soundHandler.isHidden()?(ig.ua.mobile&&ig.game&&ig.game.controller&&"GameCtrl"==ig.game.controller.name&&(!ig.game.states.isPaused&&!ig.game.controller.startCounter)&&ig.game.controller.fnTriggerPause(),ig.soundHandler&&ig.soundHandler.forceMuteAll()):ig.soundHandler&&ig.soundHandler.forceUnMuteAll()
},saveVolume:function(){
this.sfxPlayer&&ig.game.io.storageSet("soundVolume",this.sfxPlayer.getVolume());
this.bgmPlayer&&ig.game.io.storageSet("musicVolume",this.bgmPlayer.getVolume())
},
forceLoopBGM:function(){
var b;
if(!this.focusBlurMute&&this.bgmPlayer.bgmPlaying&&this.bgmPlayer){
var c=this.bgmPlayer.jukeboxPlayer;
if(c){
null!=window.mozInnerScreenX&&/firefox/.test(navigator.userAgent.toLowerCase());
b=Boolean(window.chrome);
!window.chrome&&/safari/.test(navigator.userAgent.toLowerCase());
var d=0.1;
ig.ua.mobile&&(d=0.115,ig.ua.android&&(d=0.45,b&&(d=0.3)));
c.settings.spritemap.music&&(b=c.settings.spritemap.music.end-d,c.getCurrentTime()>=b&&(b=c.settings.spritemap.music.start,ig.ua.android?
this.forcelooped||(c.play(b,!0),this.forcelooped=!0,setTimeout(function(){
ig.soundHandler.forcelooped=!1
},d)):c.setCurrentTime(b)))
}else"ImpactMusicPlayer"==this.bgmPlayer.tagName&&(null!=window.mozInnerScreenX&&/firefox/.test(navigator.userAgent.toLowerCase()),b=Boolean(window.chrome),!window.chrome&&/safari/.test(navigator.userAgent.toLowerCase()),d=0.1,ig.ua.mobile&&(d=0.115,ig.ua.android&&(d=0.45,b&&(d=0.3))),c=0,"mp3"==ig.soundManager.format.ext&&(c=0.05),ig.music.currentTrack&&(b=ig.music.currentTrack.duration-
d,ig.music.currentTrack.currentTime>=b&&(ig.ua.android?this.forcelooped||(ig.music.currentTrack.pause(),ig.music.currentTrack.currentTime=c,ig.music.currentTrack.play(),this.forcelooped=!0,setTimeout(function(){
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
for(var j=b[f],p="undefined"!=typeof j.identifier?j.identifier:"undefined"!=typeof j.pointerId?j.pointerId:1,m=(j.clientX-e.left)/c,j=(j.clientY-e.top)/d,l=0;
l<this.touches.length;
++l)this.touches[l].identifier==p&&this.touches.splice(l,1);
this.touches.push({
x:m,y:j,identifier:p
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
bg:new ig.Image("media/graphics/splash/desktop/cover.jpg"),frame:new ig.Image("media/graphics/splash/progress/frame.png"),bar:new ig.Image("media/graphics/splash/progress/bar.png"),res:[new ig.Image("media/graphics/backgrounds/desktop/background.jpg"),new ig.Image("media/graphics/backgrounds/desktop/slice-pad.png"),new ig.Image("media/graphics/backgrounds/mobile/background.jpg"),
new ig.Image("media/graphics/game/food/a.png"),new ig.Image("media/graphics/game/food/b.png"),new ig.Image("media/graphics/game/food/c.png"),new ig.Image("media/graphics/game/food/d.png"),new ig.Image("media/graphics/game/food/e.png"),new ig.Image("media/graphics/game/food/f.png"),new ig.Image("media/graphics/game/food/g.png"),new ig.Image("media/graphics/game/food/h.png"),new ig.Image("media/graphics/game/food/i.png"),new ig.Image("media/graphics/game/food/j.png"),new ig.Image("media/graphics/game/food/k.png"),
new ig.Image("media/graphics/game/food/l.png"),new ig.Image("media/graphics/game/food/m.png"),new ig.Image("media/graphics/game/food/n.png"),new ig.Image("media/graphics/game/food/o.png"),new ig.Image("media/graphics/game/food/p.png"),new ig.Image("media/graphics/game/food/q.png"),new ig.Image("media/graphics/game/food/r.png"),new ig.Image("media/graphics/game/food/s.png"),new ig.Image("media/graphics/game/food/t.png"),new ig.Image("media/graphics/game/food/u.png"),new ig.Image("media/graphics/game/food/v.png"),
new ig.Image("media/graphics/game/food/w.png"),new ig.Image("media/graphics/game/food/x.png"),new ig.Image("media/graphics/game/food/y.png"),new ig.Image("media/graphics/game/food/z.png"),new ig.Image("media/graphics/game/food/za.png"),new ig.Image("media/graphics/game/food/zb.png"),new ig.Image("media/graphics/game/food/zc.png"),new ig.Image("media/graphics/game/food/zd.png"),new ig.Image("media/graphics/game/food/ze.png"),new ig.Image("media/graphics/game/food/zf.png"),new ig.Image("media/graphics/game/food/zg.png"),
new ig.Image("media/graphics/game/ui/bg-back.png"),new ig.Image("media/graphics/game/ui/bg-front.png"),new ig.Image("media/graphics/game/ui/bgm.png"),new ig.Image("media/graphics/game/ui/button-icon-large.png"),new ig.Image("media/graphics/game/ui/button-icon-medium.png"),new ig.Image("media/graphics/game/ui/button-icon-small.png"),new ig.Image("media/graphics/game/ui/button-text.png"),new ig.Image("media/graphics/game/ui/close.png"),new ig.Image("media/graphics/game/ui/dialog.png"),new ig.Image("media/graphics/game/ui/endgame-field-bar.png"),
new ig.Image("media/graphics/game/ui/endgame-field-frame.png"),new ig.Image("media/graphics/game/ui/gauge-bar.png"),new ig.Image("media/graphics/game/ui/gauge-frame.png"),new ig.Image("media/graphics/game/ui/knife-star.png"),new ig.Image("media/graphics/game/ui/knife.png"),new ig.Image("media/graphics/game/ui/level-navigation.png"),new ig.Image("media/graphics/game/ui/level-selection.png"),new ig.Image("media/graphics/game/ui/light-spin.png"),new ig.Image("media/graphics/game/ui/progress-bar.png"),
new ig.Image("media/graphics/game/ui/progress-frame.png"),new ig.Image("media/graphics/game/ui/sfx.png"),new ig.Image("media/graphics/game/ui/sound-knob.png"),new ig.Image("media/graphics/game/ui/star-end.png"),new ig.Image("media/graphics/game/ui/status.png"),new ig.Image("media/graphics/game/ui/tutorial-line.png"),new ig.Image("media/graphics/game/ui/tutorial-pointer.png"),new ig.Image("media/graphics/splash/desktop/cover.jpg"),new ig.Image("media/graphics/splash/mobile/cover-start.jpg"),new ig.Image("media/graphics/splash/mobile/cover.jpg"),
new ig.Image("media/graphics/splash/progress/bar.png"),new ig.Image("media/graphics/splash/progress/frame.png"),new ig.Image("media/graphics/sprites/btn_more_games.png")],init:function(b,c){
ig.system.context.save();
ig.system.context.textAlign="center";
ig.system.context.fillStyle="black";
ig.system.context.font="1px nord-regular";
ig.system.context.fillText("test",-100,-100);
ig.system.context.font="1px nord-bold";
ig.system.context.fillText("test",-100,-100);
ig.system.context.restore();
this.parent(b,
c);
ig.apiHandler.run("MJSPreroll")
},end:function(){
this.parent();
if(ig.ua.mobile){
var b=ig.domHandler.getElementById("#play");
ig.domHandler.show(b)
}b=0<=document.URL.indexOf("localhost")?500:3E3;
window.setTimeout("ig.system.setGame(MyGame)",b)
},setupCustomAnimation:function(){
this.customAnim=new ig.Animation(this.customAnim,0.05,[0,1,2,3,4,5]);
this.customAnim.currentFrame=0;
ig.loadingScreen=this;
ig.loadingScreen.animationTimer=window.setInterval("ig.loadingScreen.animate()",100)
},animate:function(){
this.customAnim.currentFrame<
this.customAnim.sequence.length?this.customAnim.currentFrame++:this.customAnim.currentFrame=0;
this.customAnim.gotoFrame(this.customAnim.currentFrame)
},draw:function(){
this._drawStatus+=(this.status-this._drawStatus)/5;
if(0!==this._drawStatus){
var b=ig.system.scale,c,d,e;
c=this.frame.width;
d=this.frame.height;
e=0.5*ig.system.width-c/2;
this.bg.draw(0,0);
0<this.frame.width*b&&(this.frame.draw(e*b,360*b),this.bar.draw(e*b,360*b,0,0,c*b*this._drawStatus,d*b));
ig.system.context.save();
ig.system.context.font=
"18pt nord-bold";
ig.system.context.fillStyle="#661a2e";
ig.system.context.textAlign="center";
ig.system.context.fillText(_STRINGS.Splash.Loading,0.5*ig.system.width,395);
ig.system.context.restore()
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

},p={

},m=0,l=!1,n=!1,q=!1;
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
q=b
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
m=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
n=!0;
l=new ig.Timer;
for(var d in c)this.initEnd(d,c,j);
for(d in j)this.initStart(d,j,b,f),this.initDelta(d,p,b,j)
};
this.initDelta=function(b,c,d,e){
if("object"!==typeof e[b])c[b]=e[b]-d[b];
else for(subprop in e[b])c[b]||(c[b]={

}),this.initDelta(subprop,c[b],d[b],e[b])
};
this.propUpdate=function(b,c,d,e,f){
if("function"==typeof this.onUpdate){
var j=this.onUpdate(b,
c,d,e,f);
j&&j.pause&&this.pause();
b=j&&j.prop?j.prop:b;
c=j&&j.obj?j.obj:c;
d=j&&j.start?j.start:d;
e=j&&j.delta?j.delta:e;
f=j&&j.value?j.value:f
}if("object"!==typeof d[b])c[b]="undefined"!=typeof d[b]?d[b]+e[b]*f:c[b];
else for(subprop in d[b])this.propUpdate(subprop,c[b],d[b],e[b],f)
};
this.propSet=function(b,c,d){
if("object"!==typeof c[b])d[b]=c[b];
else for(subprop in c[b])d[b]||(d[b]={

}),this.propSet(subprop,c[b],d[b])
};
this.update=function(){
if(!n)return!1;
if(this.delay){
if(l.delta()<this.delay)return;

if(this.onPosDelay)this.onPosDelay();
this.delay=0;
l.reset()
}if(this.paused||this.complete)return!1;
var c=(l.delta()+m)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in p)this.propUpdate(property,b,f,p,d);
if(1<=c){
if(0==this.loopNum||!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
q&&q.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in f)this.propSet(property,f,b);
m=0;
l.reset();
-1!=this.loopNum&&this.loopNum--
}else if(this.loop==ig.Tween.Loop.Reverse){
c=
{

};
d={

};
ig.merge(c,j);
ig.merge(d,f);
ig.merge(f,c);
ig.merge(j,d);
for(property in j)this.initDelta(property,p,b,j);
m=0;
l.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
m+=l.delta()
};
this.resume=function(){
this.paused=!1;
l.reset()
};
this.stop=function(b){
b&&(this.loop=this.complete=this.paused=!1,m+=d,this.update());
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

},
Circular:{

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
ig.Tween.Easing.Quadratic.EaseInOut=function(b){
return 1>(b*=2)?0.5*b*b:-0.5*(--b*(b-2)-1)
};
ig.Tween.Easing.Cubic.EaseIn=function(b){
return b*b*b
};
ig.Tween.Easing.Cubic.EaseOut=function(b){
return--b*b*b+1
};
ig.Tween.Easing.Cubic.EaseInOut=function(b){
return 1>(b*=2)?0.5*b*b*b:0.5*((b-=2)*
b*b+2)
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
ig.Tween.Easing.Quintic.EaseIn=function(b){
return b*b*b*b*b
};
ig.Tween.Easing.Quintic.EaseOut=function(b){
return(b-=1)*b*b*b*b+1
};
ig.Tween.Easing.Quintic.EaseInOut=function(b){
return 1>(b*=2)?0.5*b*b*b*b*b:0.5*((b-=2)*b*b*b*b+2)
};
ig.Tween.Easing.Sinusoidal.EaseIn=function(b){
return-Math.cos(b*
Math.PI/2)+1
};
ig.Tween.Easing.Sinusoidal.EaseOut=function(b){
return Math.sin(b*Math.PI/2)
};
ig.Tween.Easing.Sinusoidal.EaseInOut=function(b){
return-0.5*(Math.cos(Math.PI*b)-1)
};
ig.Tween.Easing.Exponential.EaseIn=function(b){
return 0==b?0:Math.pow(2,10*(b-1))
};
ig.Tween.Easing.Exponential.EaseOut=function(b){
return 1==b?1:-Math.pow(2,-10*b)+1
};
ig.Tween.Easing.Exponential.EaseInOut=function(b){
return 0==b?0:1==b?1:1>(b*=2)?0.5*Math.pow(2,10*(b-1)):0.5*(-Math.pow(2,-10*(b-1))+2)
};
ig.Tween.Easing.Circular.EaseIn=
function(b){
return-(Math.sqrt(1-b*b)-1)
};
ig.Tween.Easing.Circular.EaseOut=function(b){
return Math.sqrt(1- --b*b)
};
ig.Tween.Easing.Circular.EaseInOut=function(b){
return 1>(b/=0.5)?-0.5*(Math.sqrt(1-b*b)-1):0.5*(Math.sqrt(1-(b-=2)*b)+1)
};
ig.Tween.Easing.Elastic.EaseIn=function(b){
var c,d=0.1,e=0.4;
if(0==b)return 0;
if(1==b)return 1;
e||(e=0.3);
!d||1>d?(d=1,c=e/4):c=e/(2*Math.PI)*Math.asin(1/d);
return-(d*Math.pow(2,10*(b-=1))*Math.sin(2*(b-c)*Math.PI/e))
};
ig.Tween.Easing.Elastic.EaseOut=function(b){
var c,
d=0.1,e=0.4;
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
return b*
b*(2.70158*b-1.70158)
};
ig.Tween.Easing.Back.EaseOut=function(b){
return(b-=1)*b*(2.70158*b+1.70158)+1
};
ig.Tween.Easing.Back.EaseInOut=function(b){
return 1>(b*=2)?0.5*b*b*(3.5949095*b-2.5949095):0.5*((b-=2)*b*(3.5949095*b+2.5949095)+2)
};
ig.Tween.Easing.Bounce.EaseIn=function(b){
return 1-ig.Tween.Easing.Bounce.EaseOut(1-b)
};
ig.Tween.Easing.Bounce.EaseOut=function(b){
return(b/=1)<1/2.75?7.5625*b*b:b<2/2.75?7.5625*(b-=1.5/2.75)*b+0.75:b<2.5/2.75?7.5625*(b-=2.25/2.75)*b+0.9375:7.5625*(b-=2.625/2.75)*b+
0.984375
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
ig.baked=!0;

ig.module("game.app.entity").requires("impact.game","impact.entity").defines(function(){
Entity=ig.Entity.extend({
init:function(b,c,d){
if(ig.global.wm){
var e=Math.floor(257*Math.random())+0,f=Math.floor(257*Math.random())+0,j=Math.floor(257*Math.random())+0;
this._wmDrawBox=!0;
this_wmBoxColor="rgba("+e+","+j+","+f+",1)"
}this.parent(b,c,d)
},fnGetCenter:function(b){
var c={

},c={
x:this.pos.x+this.size.x/2,y:this.pos.y+this.size.y/2
};
b&&(c.x-=ig.game.screen.x,c.y-=ig.game.screen.y);
return c
},fnGetPosByCenter:function(b,
c){
var d={
x:b.x-this.size.x/2,y:b.y-this.size.y/2
};
c&&(results.x-=ig.game.screen.x,results.y-=ig.game.screen.y);
return d
},fnGetBottomRight:function(b){
var c={
x:this.pos.x+this.size.x,y:this.pos.y+this.size.y
};
b&&(results.x-=ig.game.screen.x,results.y-=ig.game.screen.y);
return c
},fnGetState:function(b){
return b?void 0!==ig.game.states[b]?ig.game.states[b]:!1:ig.game.states
},fnGetLocalState:function(b){
return this.fnGetController().fnGetLocalState(b)
},fnGetSetting:function(b){
return b?ig.game.settings[b]?
ig.game.settings[b]:!1:ig.game.settings
},fnGetHelper:function(){
return ig.game.helper
},fnGetEntities:function(b){
return ig.game.getEntitiesByType(b)
},fnGetEntity:function(b){
return(b=this.fnGetEntities(b))&&b[0]?b[0]:!1
},fnGetController:function(){
return ig.game.controller
},fnGetPointer:function(){
return ig.game.pointer
},fnGetContext:function(){
return ig.system.context
},fnSetCenter:function(b,c,d,e){
if(!b||!c)return!1;
switch(b){
case "x":if("number"!=typeof c)return!1;
this.pos.x=c-this.size.x/2+(d&&
"number"==typeof d?d:0);
break;
case "y":if("number"!=typeof c)return!1;
this.pos.y=c-this.size.y/2+(d&&"number"==typeof d?d:0);
break;
case "both":if("object"!=typeof c||!c.x||!c.y)return!1;
b={
x:0,y:0
};
b.x=d&&d.x?d.x:0;
b.y=d&&d.y?d.y:0;
this.pos={
x:c.x-this.size.x/2+b.x,y:c.y-this.size.y/2+b.y
}
}e&&(this.pos.x-=ig.game.screen.x,this.pos.y-=ig.game.screen.y);
return this
},fnSpawn:function(b,c,d,e){
return ig.game.spawnEntity(b,c,d,e)
},fnCtxWrite:function(b,c,d,e,f,j,p){
ig.system.context.font=d+"pt "+c;
ig.system.context.textAlign=
f;
ig.system.context.fillStyle=e;
ig.system.context.fillText(b,j,p);
ig.system.context.restore()
},fnCtxDot:function(b,c,d,e){
e=e||2;
ig.system.context.fillStyle=d||"black";
ig.system.context.fillRect(b,c,e,e);
ig.system.context.restore()
},fnDrawOverlay:function(b,c,d){
ig.system.context.beginPath();
ig.system.context.rect(0,0,b,c);
ig.system.context.fillStyle=d;
ig.system.context.fill();
ig.system.context.restore()
},clicked:function(){
this.fnGetPointer().prefClickedObject=this;
this.pointerHold=!0
},clicking:function(){

},
released:function(){
if(!this.pointerHold&&this.fnGetPointer().hoveringItem==this)for(var b=0;
b<ig.game.entities.length;
b++)ig.game.entities[b].pointerHold&&(ig.game.entities[b].pointerHold=!1);
if(!this.pointerHold&&(b=this.fnGetPointer().prefClickedObject)&&"function"===typeof b.releasedOutside)this.fnGetPointer().prefClickedObject.releasedOutside(),this.fnGetPointer().prefClickedObject.pointerHold=!1;
this.pointerHold=!1;
this.fnGetPointer().fnLetGo()
},releasedOutside:function(){

},leave:function(){
document.body.style.cursor=
"inherit"
},over:function(){
this.cursor&&(document.body.style.cursor=this.cursor)
}
});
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
});
ig.Timer.inject({
countdown:function(){
if(0<this.delta())return null;
var b,c,d,e=Math.floor(Math.abs(this.delta())),e=e+1;
d=Math.floor(e/60);
e%=60;
c=Math.floor(d/60);
d%=60;
b=Math.floor(c/24);
c%=24;
return 0>=b&&0>=c&&0>=d&&0>=e?null:{
d:b,h:c,m:d,s:e
}
},countdownOstring:function(){
if(0<
this.delta())return null;
var b=this.countdown();
b.d=("0"+b.d).slice(-2);
b.h=("0"+b.h).slice(-2);
b.m=("0"+b.m).slice(-2);
b.s=("0"+b.s).slice(-2);
return b
},progress:function(){
return 0<this.delta()?null:(this.target+this.delta())/this.target
}
})
});
ig.baked=!0;

ig.module("game.app.polygon-area").requires("impact.impact").defines(function(){
PolygonArea=ig.Class.extend({
oriVertices:[],oriInnerVertices:[],vertices:0,x:[],y:[],area:0,perimeter:0,init:function(b,c){
this.oriVertices=this._fnClone(b);
this.oriInnerVertices=c||!1;
this.vertices=this.oriVertices.length;
for(var d=0;
d<this.vertices;
d++){
var e=this.oriVertices[d];
this.x.push(e.x);
this.y.push(e.y)
}this.x.push(this.x[0]);
this.y.push(this.y[0])
},fnGetArea:function(){
if(3>this.vertices)return!1;
for(var b=
0,c=0,d=0;
d<this.vertices;
d++)b=this.x[d+1]-this.x[d],c=this.y[d+1]-this.y[d],this.area=this.area+this.x[d]*c-this.y[d]*b;
this.area*=0.5;
if(this.oriInnerVertices)for(b=0;
b<this.oriInnerVertices.length;
b++)c=(new PolygonArea(this.oriInnerVertices[b])).fnGetArea(),this.area+=c;
return this.area
},fnGetPerimeter:function(){
if(3>this.vertices)return!1;
for(var b=0,c=0,d=0;
d<this.vertices;
d++)b=this.x[d+1]-this.x[d],c=this.y[d+1]-this.y[d],this.perimeter+=Math.pow(b*b+c*c,0.5);
return this.perimeter
},_fnClone:function(b){
return JSON.parse(JSON.stringify(b))
}
})
});

ig.baked=!0;

ig.module("game.entities.shapes.shape").requires("game.app.entity","game.app.polygon-area").defines(function(){
EntityShape=Entity.extend({
shapeId:!1,baseLayout:!1,dimension:!1,outterVertices:[],innerVertices:!1,cutIntersects:!1,cutIntersectLines:!1,newShapes:[],lineColor:"rgba(168,233,255,1)",shapeColor:"rgba(168,233,255,0.1)",vertexColor:"cyan",cutLineColor:"#FF188C",cutLineWidth:2,randomColor:!0,hiddenCanvas:!1,moveAwaySpeed:0.5,moveAwayDelay:1.5,area:0,areaPercent:0,shapePercentage:!1,shapeShadow:!1,
shadowColour:"rgba(0,0,0,0.5)",centeroid:{
x:!1,y:!1
},pairs:[],centeroidDiff:{
x:0,y:0
},moveDiff:{
x:0,y:0
},moves:[],init:function(b,c,d){
this.parent(b,c,d);
this._wmDrawBox=!1;
ig.global.wm||(b=ig.game.getEntitiesByType(EntityShape),this.zIndex=0<b.length?b[b.length-1].zIndex:this.fnGetSetting("enIdx").shape,this.cutLineColor=this.fnGetSetting("colours").cutLine||this.cutLineColor,this.shadowColour=this.fnGetSetting("colours").shapeShadow||this.shadowColour,ig.game.sortEntitiesDeferred(),this.baseLayout.center.y=
ig.system.height/2+20,this.shapeId||(this.owner.shapeIdSeq++,this.shapeId=this.owner.shapeIdSeq),this._fnApplyShapeDimension(),this.hiddenCanvas=this.fnClipImage(),this.centeroid=this.fnGetCenteroid(this.outterVertices),this.area=(new PolygonArea(this.outterVertices,0<this.innerVertices.length?this.innerVertices:!1)).fnGetArea(),this.areaPercent=this.fnR2D(100*(this.area/this.baseLayout.area)),this.moves=this.moves||[],this.shapePercentage=this.fnSpawn(EntityShapePercentage,0,0,{
owner:this,percentage:this.areaPercent
}),
this.shapeShadow=this.fnSpawn(EntityShapeShadow,0,0,{
owner:this
}),this.randomColor&&(d=[255,100,50,10],b=this._fnShuffle(d),c=this._fnShuffle(d),d=this._fnShuffle(d),this.lineColor="rgba("+b+","+c+","+d+",1)",this.shapeColor="rgba("+b+","+c+","+d+",0.1)"))
},draw:function(){
this.parent();
this.fnDrawImage();
this.fnDrawCutLine()
},update:function(){
this.parent();
if(this.prevPos&&(this.pos.x!=this.prevPos.x||this.pos.y!=this.prevPos.y))this.hiddenCanvas=this.fnClipImage();
this.prevPos={
x:this.pos.x,y:this.pos.y
}
},
kill:function(){
this.shapePercentage&&this.shapePercentage.kill();
this.shapeShadow&&this.shapeShadow.kill();
this.parent()
},fnDrawVertices:function(){
ig.system.context.save();
var b=this.fnToAbsoluteVertices(this.outterVertices);
ig.system.context.strokeStyle=this.lineColor;
ig.system.context.fillStyle=this.shapeColor;
ig.system.context.beginPath();
for(var c=0;
c<b.length;
c++){
var d=b[c];
0===c?ig.system.context.moveTo(d.x,d.y):ig.system.context.lineTo(d.x,d.y);
this._fnCtxDot(d.x,d.y,this.vertexColor,3)
}ig.system.context.closePath();

ig.system.context.stroke();
ig.system.context.fill();
for(b=0;
b<this.innerVertices.length;
b++){
ig.system.context.beginPath();
c=this.fnToAbsoluteVertices(this.innerVertices[b]);
for(d=0;
d<c.length;
d++){
var e=c[d];
0===d?ig.system.context.moveTo(e.x,e.y):ig.system.context.lineTo(e.x,e.y);
this._fnCtxDot(e.x,e.y,"cyan",3)
}ig.system.context.closePath();
ig.system.context.stroke()
}ig.system.context.restore()
},fnDrawCutLine:function(){
if(this.cutIntersectLines){
ig.system.context.save();
for(var b=0;
b<this.cutIntersectLines.length;
b++){
var c=
this.fnToAbsoluteVertices(this.cutIntersectLines[b]);
ig.system.context.beginPath();
ig.system.context.moveTo(c[0].x,c[0].y);
ig.system.context.lineTo(c[1].x,c[1].y);
ig.system.context.closePath();
ig.system.context.strokeStyle=this.cutLineColor;
ig.system.context.lineWidth=this.cutLineWidth;
ig.system.context.stroke()
}ig.system.context.restore()
}
},fnDrawImage:function(){
ig.system.context.save();
ig.system.context.drawImage(this.hiddenCanvas,0,0);
ig.system.context.restore()
},fnClipImage:function(){
var b=
this.fnGetCenter();
this.fnSetCenter("both",{
x:this.baseLayout.image.width/2+this.dimension.center.x,y:this.baseLayout.image.height/2+this.dimension.center.y
});
var c=this.pos.x,d=this.pos.y,e=this.dimension.width,f=this.dimension.height;
this.fnSetCenter("both",b);
b=document.createElement("canvas");
b.width=ig.system.width;
b.height=ig.system.height;
var j=b.getContext("2d"),p=this.fnToAbsoluteVertices(this.outterVertices);
j.save();
j.beginPath();
for(var m=0;
m<p.length;
m++){
var l=p[m];
0===m?j.moveTo(l.x,
l.y):j.lineTo(l.x,l.y)
}j.closePath();
j.clip();
j.drawImage(this.baseLayout.image.data,c,d,e,f,this.pos.x,this.pos.y,e,f);
j.restore();
return b
},fnDrawPercentage:function(){
ig.system.context.save();
var b=this.fnGetCenter();
this.fnGetHelper().fnCtxWrite(this.areaPercent+"%","Arial",10,"white","center",b.x,b.y);
ig.system.context.restore()
},fnDrawCenteroid:function(){
ig.system.context.save();
var b=this.fnToAbsoluteVertices([this.centeroid])[0];
this._fnCtxDot(b.x,b.y,"green",5);
ig.system.context.restore()
},
fnDrawShapeId:function(){
var b=this.fnGetCenter();
ig.system.context.save();
this.fnGetHelper().fnCtxWrite(this.shapeId,"Arial",12,"white","center",b.x,b.y);
ig.system.context.restore()
},fnSlice:function(b,c){
this.newShapes=[];
this._newCutIntersectLines=this.cutIntersects=!1;
var d={
shapeId:this.shapeId,outterVertices:this.outterVertices,innerVertices:this.innerVertices,cutIntersectLines:this.cutIntersectLines,dimension:this.dimension,baseLayout:this.baseLayout,moves:this.moves
};
if(this._fnSetSliceIntersect(b,
c)){
var e=this._fnSliceShape();
if(1>e.length)return[d];
delete e.cutLines;
this._fnSetSliceIntersect(c,b);
d=this._fnSliceShape();
delete d.cutLines;
e=e.concat(d);
if(0<e.length)for(d=0;
d<e.length;
d++)this.newShapes.push(this._fnSetNewInnerVertices(e[d]));
this._fnSetCutIntersectLines(this.newShapes);
for(e=0;
e<this.newShapes.length;
e++)d=this.newShapes[e],this._fnSetShapeDimension(d),d.baseLayout=this.baseLayout,d.moves=this.moves;
return this.newShapes
}return!1
},_fnIsSliceInside:function(b,c){
for(var d=
!1,e=this.fnToAbsoluteVertices(this.outterVertices),f=[],j=0;
j<e.length;
j++){
var p=e[j];
f.push([p.x,p.y])
}0<f.length&&(d=this.fnPointInPolygon([b.x,b.y],f)||this.fnPointInPolygon([c.x,c.y],f)?!0:!1);
return d
},_fnSetNewInnerVertices:function(b){
for(var c={
outterVertices:b,innerVertices:[]
},d=[],e=0;
e<b.length;
e++){
var f=b[e];
d.push([f.x,f.y])
}for(b=0;
b<this.innerVertices.length;
b++){
for(var e=this.innerVertices[b],f=!0,j=[],p=0;
p<e.length;
p++){
var m=e[p];
j.push(m);
if(!this.fnPointInPolygon([m.x,m.y],
d)){
f=!1;
break
}
}f&&c.innerVertices.push(j)
}return c
},_fnSetSliceIntersect:function(b,c){
var d=this._fnGetOutterIntersect(b,c),e=this._fnGetInnerIntersect(b,c);
if(!d||!e)return this.cutIntersects=!1;
d=d.concat(e);
this.cutIntersects=this._fnArrangeIntersectByDistance(b,d);
this.cutIntersects=this.fnToRelativeVertices(this.cutIntersects);
return!0
},_fnGetOutterIntersect:function(b,c){
for(var d=[],e=this.fnToAbsoluteVertices(this.outterVertices),f=0;
f<e.length;
f++){
var j=e[f+1]?f+1:0,p=this.fnGet2LineIntersect(e[f],
e[j],b,c);
p&&(p.type="out",p.cuts=[f,j],d.push(p))
}return 1===d.length%2?!1:d
},_fnGetInnerIntersect:function(b,c){
for(var d=[],e=0;
e<this.innerVertices.length;
e++){
for(var f=this.fnToAbsoluteVertices(this.innerVertices[e]),j=0;
j<f.length;
j++){
var p=f[j+1]?j+1:0,m=this.fnGet2LineIntersect(f[j],f[p],b,c);
m&&(m.type="in",m.inIdx=e,m.cuts=[j,p],d.push(m))
}if(1===d.length%2)return!1
}return d
},_fnArrangeIntersectByDistance:function(b,c){
for(var d=0;
d<c.length;
d++){
var e=c[d];
e.distance=this._fnDistanceTo(b,
e)
}c.sort(function(b,c){
return b.distance<c.distance?-1:b.distance>c.distance?1:0
});
for(var f=e=d=0;
f<c.length;
f++){
var j=c[f];
"out"==j.type?(j.dir=0===d%2?"in":"out",d++):"in"==j.type&&(j.dir=0===e%2?"out":"in",e++)
}return c
},_fnSliceShape:function(b,c,d,e,f,j,p){
if(p)if(f){
var m=!1;
for(c=0;
c<b.length;
c++)if(d=b[c],"out"==d.type&&"in"==d.dir&&!d.passed){
m=c;
break
}!1!==m&&(p.push([]),j=!1===j?0:j+=1,p[j].push({
x:b[m].x,y:b[m].y
}),b[m].passed=!0,this._fnSliceShape(b,b[m].cuts[1],"out",!1,!1,j,p))
}else"out"==
d?(c=this.outterVertices[c]?c:0,p[j].push({
x:this.outterVertices[c].x,y:this.outterVertices[c].y
})):"in"==d&&(c=this.innerVertices[e][c]?c:0,p[j].push({
x:this.innerVertices[e][c].x,y:this.innerVertices[e][c].y
})),(m="out"==d?this._fnSliceShapeCheckNextIntersect(b,c,!1):this._fnSliceShapeCheckNextIntersect(b,c,e))?b[m].passed||(p[j].push({
x:b[m].x,y:b[m].y
}),b[m].passed=!0,p[j].cutLines=p[j].cutLines||[],c=[],c.push({
x:b[m].x,y:b[m].y
}),"out"==b[m-1].type&&"in"==b[m-1].dir&&!b[m-1].passed?(m=b[m-1],
p[j].push({
x:m.x,y:m.y
}),m.passed=!0,c.push({
x:m.x,y:m.y
}),p[j].cutLines.push(c),this._fnSliceShape(b,m.cuts[1],"out",!1,!1,j,p)):"out"==b[m-1].type&&"in"==b[m-1].dir&&b[m-1].passed?(c.push({
x:b[m-1].x,y:b[m-1].y
}),p[j].cutLines.push(c),this._fnSliceShape(b,!1,!1,!1,!0,j,p)):"in"==b[m-1].type&&"in"==b[m-1].dir&&!b[m-1].passed&&(p[j].push({
x:b[m-1].x,y:b[m-1].y
}),b[m-1].passed=!0,c.push({
x:b[m-1].x,y:b[m-1].y
}),p[j].cutLines.push(c),this._fnSliceShape(b,b[m-1].cuts[1],"in",b[m-1].inIdx,!1,j,p))):this._fnSliceShape(b,
c+1,d,e,f,j,p);
else p=[],b=JSON.parse(JSON.stringify(this.cutIntersects)),this._fnSliceShape(b,!1,!1,!1,!0,!1,p);
return p
},_fnSliceShapeCheckNextIntersect:function(b,c,d){
for(var e=!1,f=0;
f<b.length;
f++){
var j=b[f],p=!1===d?this.outterVertices[c]:this.innerVertices[d][c];
if(!1===d&&"out"==j.type&&j.cuts[0]==this.outterVertices.indexOf(p)){
e=f;
break
}else if(!1!==d&&"in"==j.type&&j.cuts[0]==this.innerVertices[j.inIdx].indexOf(p)){
e=f;
break
}
}return e
},_fnSetCutIntersectLines:function(b){
for(var c=0;
c<
b.length;
c++){
var d=b[c],e=d.outterVertices.cutLines;
delete d.outterVertices.cutLines;
d.cutIntersectLines=e;
for(e=0;
e<d.outterVertices.length;
e++){
var f=d.outterVertices[e],j=d.outterVertices[e+1]?d.outterVertices[e+1]:d.outterVertices[0];
this._fnSimililarCutLine(f,j,d)&&d.cutIntersectLines.push([f,j])
}
}
},_fnSimililarCutLine:function(b,c,d){
if(!this.cutIntersectLines)return!1;
for(var e=0;
e<this.cutIntersectLines.length;
e++){
var f=this.cutIntersectLines[e];
if(b.x===f[0].x&&b.y===f[0].y&&c.x===f[1].x&&
c.y===f[1].y)return!0;
if((b.x!==f[0].x||b.y!==f[0].y)&&c.x===f[1].x&&c.y===f[1].y)for(f=0;
f<d.cutIntersectLines.length;
f++){
var j=d.cutIntersectLines[f];
if(b.x===j[1].x&&b.y===j[1].y)return!0
}else if(b.x===f[0].x&&b.y===f[0].y&&(c.x!==f[1].x||c.y!==f[1].y))for(f=0;
f<d.cutIntersectLines.length;
f++)if(j=d.cutIntersectLines[f],c.x===j[0].x&&c.y===j[0].y)return!0
}return!1
},_fnSetShapeDimension:function(b){
for(var c=!1,d=!1,e=!1,f=!1,j=0,p=0,m=0,l=0,n=this.fnToAbsoluteVertices(b.outterVertices),j=0;
j<
n.length;
j++)p=n[j],!1===e&&!1===f&&!1===c&&!1===d?(c=p.x,d=p.y,e=p.x,f=p.y):(c=p.x<c?p.x:c,d=p.y<d?p.y:d,e=p.x>e?p.x:e,f=p.y>f?p.y:f);
j=e-c;
p=f-d;
m=c+j/2;
l=d+p/2;
c=[];
for(d=0;
d<n.length;
d++)e=n[d],c.push({
x:e.x-m,y:e.y-l
});
n=[];
for(d=0;
d<b.innerVertices.length;
d++){
for(var e=this.fnToAbsoluteVertices(b.innerVertices[d]),f=[],q=0;
q<e.length;
q++){
var r=e[q];
f.push({
x:r.x-m,y:r.y-l
})
}n.push(f)
}d=[];
for(e=0;
e<b.cutIntersectLines.length;
e++)f=this.fnToAbsoluteVertices([b.cutIntersectLines[e][0]]),q=this.fnToAbsoluteVertices([b.cutIntersectLines[e][1]]),
d.push([{
x:f[0].x-m,y:f[0].y-l
},{
x:q[0].x-m,y:q[0].y-l
}]);
b.outterVertices=c;
b.innerVertices=n;
b.cutIntersectLines=d;
this.fnGetCenter();
b.dimension={
width:j,height:p,center:{
x:m-this.baseLayout.center.x,y:l-this.baseLayout.center.y
}
}
},_fnApplyShapeDimension:function(){
this.size={
x:this.dimension.width,y:this.dimension.height
};
this.fnSetCenter("both",{
x:this.baseLayout.center.x+this.dimension.center.x,y:this.baseLayout.center.y+this.dimension.center.y
})
},fnMoveAway:function(){
var b=this;
this.tween({
pos:{
x:b.pos.x+
b.moveDiff.x,y:b.pos.y+b.moveDiff.y
}
},b.moveAwaySpeed,{
easing:ig.Tween.Easing.Sinusoidal.EaseInOut,delay:b.moveAwayDelay,onPosDelay:function(){
b.shapePercentage.isDrawPercentage=!0;
b.owner.requestSlideSound=!0
}.bind(this),onComplete:function(){
b.owner.requestDelayResult=!0
}.bind(this)
}).start()
},fnGetCenteroid:function(b){
for(var c=0,d=0,e=0,f=[],j=0;
j<b.length;
j++){
var p=b[j];
f.push([p.x,p.y])
}b=f.length;
for(j=0;
j<f.length;
j++)p=f[j%b][0]*f[(j+1)%b][1]-f[(j+1)%b][0]*f[j%b][1],c+=p,d+=(f[j%b][0]+
f[(j+1)%b][0])*p,e+=(f[j%b][1]+f[(j+1)%b][1])*p;
c*=3;
return{
x:d/c,y:e/c
}
},fnR2D:function(b){
return Math.round(100*b)/100
},fnToAbsoluteVertices:function(b){
var c=this.fnGetCenter();
b=JSON.parse(JSON.stringify(b));
for(var d=0;
d<b.length;
d++){
var e=b[d];
e.x+=c.x;
e.y+=c.y
}return b
},fnToRelativeVertices:function(b){
var c=this.fnGetCenter();
b=JSON.parse(JSON.stringify(b));
for(var d=0;
d<b.length;
d++){
var e=b[d];
e.x-=c.x;
e.y-=c.y
}return b
},fnAngleTo:function(b,c){
return Math.atan2(c[1]-b[1],c[0]-b[0])
},fnDistanceTo:function(b,
c){
var d=b[0]-c[0],e=b[1]-c[1];
return Math.sqrt(d*d+e*e)
},fnGetLinePointIntersect:function(b,c,d){
return[b[0]+Math.cos(d)*c,b[1]+Math.sin(d)*c]
},_fnCtxDot:function(b,c,d,e){
e=e||2;
ig.system.context.save();
ig.system.context.fillStyle=d||"black";
ig.system.context.fillRect(b-e/2,c-e/2,e,e);
ig.system.context.restore()
},_intersectBetween:function(b,c,d){
return b-1E-7<=c&&c<=d+1E-7
},fnGet2LineIntersect:function(b,c,d,e){
var f=((b.x*c.y-b.y*c.x)*(d.x-e.x)-(b.x-c.x)*(d.x*e.y-d.y*e.x))/((b.x-c.x)*(d.y-e.y)-
(b.y-c.y)*(d.x-e.x)),j=((b.x*c.y-b.y*c.x)*(d.y-e.y)-(b.y-c.y)*(d.x*e.y-d.y*e.x))/((b.x-c.x)*(d.y-e.y)-(b.y-c.y)*(d.x-e.x));
if(isNaN(f)||isNaN(j))return!1;
if(b.x>=c.x){
if(!this._intersectBetween(c.x,f,b.x))return!1
}else if(!this._intersectBetween(b.x,f,c.x))return!1;
if(b.y>=c.y){
if(!this._intersectBetween(c.y,j,b.y))return!1
}else if(!this._intersectBetween(b.y,j,c.y))return!1;
if(d.x>=e.x){
if(!this._intersectBetween(e.x,f,d.x))return!1
}else if(!this._intersectBetween(d.x,f,e.x))return!1;
if(d.y>=e.y){
if(!this._intersectBetween(e.y,
j,d.y))return!1
}else if(!this._intersectBetween(d.y,j,e.y))return!1;
return{
x:f,y:j
}
},_fnDistanceTo:function(b,c){
var d=b.x-c.x,e=b.y-c.y;
return Math.sqrt(d*d+e*e)
},fnPointInPolygon:function(b,c){
for(var d=b[0],e=b[1],f=!1,j=0,p=c.length-1;
j<c.length;
p=j++){
var m=c[j][0],l=c[j][1],n=c[p][0],p=c[p][1];
l>e!=p>e&&d<(n-m)*(e-l)/(p-l)+m&&(f=!f)
}return f
},_fnShuffle:function(b){
return b[Math.floor(Math.random()*b.length)]
}
});
EntityShapePercentage=Entity.extend({
color:"black",shadow:"white",percentage:0,
fontFamily:"nord-regular",fontSize:12,owner:!1,isDrawPercentage:!1,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.fnSetCenter("both",this.owner.centeroid),this.color=this.fnGetSetting("colours").shapePercentage||this.color,this.shadow=this.fnGetSetting("colours").shapePercentageShadow||this.shadow,b=this.percentage+"",b=b.split("."),b[1]&&(b[0]="0"==b[0]||"00"==b?"":b[0],this.percentage=""+b[0]+"."+b[1]),this.percentage+="%",this.zIndex=this.fnGetSetting("enIdx").shapePercentage,ig.game.sortEntitiesDeferred())
},
draw:function(){
this.parent();
if(this.isDrawPercentage){
var b=this.owner.fnToAbsoluteVertices([this.owner.centeroid])[0];
b.y+=5;
this.fnSetCenter("both",b);
ig.system.context.save();
this.fnGetHelper().fnCtxWrite(this.percentage,this.fontFamily,this.fontSize,this.shadow,"center",b.x-1,b.y+1);
this.fnGetHelper().fnCtxWrite(this.percentage,this.fontFamily,this.fontSize,this.color,"center",b.x,b.y);
ig.system.context.restore()
}
}
});
EntityShapeShadow=Entity.extend({
owner:!1,init:function(b,c,d){
this.parent(b,
c,d);
ig.game.wm||(this.zIndex=this.fnGetSetting("enIdx").shapeShadow,ig.game.sortEntitiesDeferred())
},draw:function(){
this.parent();
ig.system.context.save();
var b=this.owner.fnToAbsoluteVertices(this.owner.outterVertices);
ig.system.context.beginPath();
for(var c=0;
c<b.length;
c++){
var d=b[c];
0===c?ig.system.context.moveTo(d.x-5,d.y+5):ig.system.context.lineTo(d.x-5,d.y+5)
}ig.system.context.closePath();
ig.system.context.fillStyle=this.owner.shadowColour;
ig.system.context.fill();
if(0<this.owner.innerVertices.length)for(b=
0;
b<this.owner.innerVertices.length;
b++){
c=this.owner.fnToAbsoluteVertices(this.owner.innerVertices[b]);
ig.system.context.beginPath();
for(d=0;
d<c.length;
d++){
var e=c[d];
0===d?ig.system.context.moveTo(e.x-5,e.y+5):ig.system.context.lineTo(e.x-5,e.y+5)
}ig.system.context.closePath();
ig.system.context.fillStyle=this.fnGetSetting("colours").bg;
ig.system.context.fill()
}ig.system.context.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.shapes.food-a").requires("game.entities.shapes.shape").defines(function(){
EntityFoodA=EntityShape.extend({
name:"FoodA",baseLayout:{
image:new ig.Image("media/graphics/game/food/a.png"),outterVertices:[{
x:-120.33442,y:-120.29863
},{
x:-119.05595,y:-121.18252
},{
x:119.53982,y:-121.10402
},{
x:121.18674,y:-120.55113
},{
x:121.14214,y:-0.645786
},{
x:121.09744,y:119.25956
},{
x:120.17856,y:120.30868
},{
x:118.77231,y:121.15688
},{
x:-118.22737,y:121.06988
},{
x:-119.62979,y:120.34252
},{
x:-120.37788,
y:119.23728
},{
x:-121.10393,y:-118.43608
}],innerVertices:[]
},init:function(b,c,d){
this.outterVertices=JSON.parse(JSON.stringify(this.baseLayout.outterVertices));
this.innerVertices=JSON.parse(JSON.stringify(this.baseLayout.innerVertices));
this.baseLayout.center={
x:ig.system.width/2,y:ig.system.height/2
};
var e=new PolygonArea(this.baseLayout.outterVertices,this.innerVertices);
this.baseLayout.area=e.fnGetArea();
this.dimension={
width:this.baseLayout.image.width,height:this.baseLayout.image.height,center:{
x:0,
y:0
}
};
this.parent(b,c,d)
}
})
});
ig.baked=!0;

ig.module("game.entities.shapes.food-b").requires("game.entities.shapes.shape").defines(function(){
EntityFoodB=EntityShape.extend({
name:"FoodB",baseLayout:{
image:new ig.Image("media/graphics/game/food/b.png"),outterVertices:[{
x:-1.641498,y:-62.088593
},{
x:6.187184,y:-61.899194
},{
x:12.81631,y:-60.762772
},{
x:17.614535,y:-59.436947
},{
x:22.41276,y:-57.606046
},{
x:28.158002,y:-54.954394
},{
x:32.893092,y:-52.23961
},{
x:38.954008,y:-47.883327
},{
x:43.373425,y:-44.03212
},{
x:47.414035,y:-39.675838
},{
x:51.580914,
y:-33.804326
},{
x:54.485103,y:-28.753563
},{
x:57.515561,y:-22.566379
},{
x:59.788404,y:-15.432177
},{
x:60.861691,y:-7.856032
},{
x:61.240498,y:-1.163772
},{
x:61.240498,y:5.149682
},{
x:60.482884,y:12.157615
},{
x:58.33631,y:19.418086
},{
x:55.495256,y:26.741692
},{
x:51.833453,y:33.244549
},{
x:47.350901,y:39.179196
},{
x:41.416254,y:45.36638
},{
x:35.292205,y:50.164605
},{
x:29.041886,y:54.457753
},{
x:23.10724,y:57.046269
},{
x:15.973037,y:59.445381
},{
x:8.649431,y:60.771206
},{
x:1.515229,y:61.023744
},{
x:-3.535534,y:61.023744
},
{
x:-12.311234,y:60.392399
},{
x:-20.960665,y:58.119556
},{
x:-27.021581,y:55.783578
},{
x:-33.903245,y:51.869237
},{
x:-40.406102,y:46.502801
},{
x:-45.96194,y:40.883829
},{
x:-51.644049,y:34.002164
},{
x:-56.821081,y:24.153176
},{
x:-60.104077,y:14.556727
},{
x:-61.68244,y:4.01326
},{
x:-61.74557,y:-5.709458
},{
x:-60.293476,y:-15.242773
},{
x:-58.020633,y:-21.493092
},{
x:-54.548234,y:-29.006101
},{
x:-50.949565,y:-35.445824
},{
x:-45.519995,y:-42.138084
},{
x:-39.711618,y:-47.378251
},{
x:-32.829954,y:-52.492148
},{
x:-25.695751,
y:-56.28022
},{
x:-14.457804,y:-60.068292
},{
x:-8.27062,y:-61.457252
}],innerVertices:[]
},init:function(b,c,d){
this.outterVertices=JSON.parse(JSON.stringify(this.baseLayout.outterVertices));
this.innerVertices=JSON.parse(JSON.stringify(this.baseLayout.innerVertices));
this.baseLayout.center={
x:ig.system.width/2,y:ig.system.height/2
};
var e=new PolygonArea(this.baseLayout.outterVertices,this.innerVertices);
this.baseLayout.area=e.fnGetArea();
this.dimension={
width:this.baseLayout.image.width,height:this.baseLayout.image.height,
center:{
x:0,y:0
}
};
this.parent(b,c,d)
}
})
});
ig.baked=!0;

ig.module("game.entities.shapes.food-c").requires("game.entities.shapes.shape").defines(function(){
EntityFoodC=EntityShape.extend({
name:"FoodC",baseLayout:{
image:new ig.Image("media/graphics/game/food/c.png"),outterVertices:[{
x:-75.508903,y:-75.315279
},{
x:-73.172925,y:-77.619689
},{
x:72.762551,y:-77.619689
},{
x:75.414201,y:-75.378413
},{
x:75.414201,y:74.850211
},{
x:72.667849,y:77.375592
},{
x:-73.725352,y:77.375592
},{
x:-75.414201,y:74.881778
}],innerVertices:[]
},init:function(b,c,d){
this.outterVertices=
JSON.parse(JSON.stringify(this.baseLayout.outterVertices));
this.innerVertices=JSON.parse(JSON.stringify(this.baseLayout.innerVertices));
this.baseLayout.center={
x:ig.system.width/2,y:ig.system.height/2
};
var e=new PolygonArea(this.baseLayout.outterVertices,this.innerVertices);
this.baseLayout.area=e.fnGetArea();
this.dimension={
width:this.baseLayout.image.width,height:this.baseLayout.image.height,center:{
x:0,y:0
}
};
this.parent(b,c,d)
}
})
});
ig.baked=!0;

ig.module("game.entities.shapes.food-d").requires("game.entities.shapes.shape").defines(function(){
EntityFoodD=EntityShape.extend({
name:"FoodD",baseLayout:{
image:new ig.Image("media/graphics/game/food/d.png"),outterVertices:[{
x:-140.47434,y:-135.95599
},{
x:-136.7494,y:-140.24915
},{
x:-132.51939,y:-142.14318
},{
x:132.01431,y:-142.14318
},{
x:136.8441,y:-140.21758
},{
x:140.50591,y:-136.36637
},{
x:142.36837,y:-132.2942
},{
x:142.36837,y:128.83024
},{
x:141.10568,y:134.32294
},{
x:136.49237,y:139.48597
},{
x:131.77847,
y:141.97422
},{
x:-130.18341,y:141.97422
},{
x:-135.82854,y:140.40684
},{
x:-141.22561,y:134.65262
},{
x:-142.43151,y:130.09293
},{
x:-142.43151,y:-131.09464
}],innerVertices:[]
},init:function(b,c,d){
this.outterVertices=JSON.parse(JSON.stringify(this.baseLayout.outterVertices));
this.innerVertices=JSON.parse(JSON.stringify(this.baseLayout.innerVertices));
this.baseLayout.center={
x:ig.system.width/2,y:ig.system.height/2
};
var e=new PolygonArea(this.baseLayout.outterVertices,this.innerVertices);
this.baseLayout.area=
e.fnGetArea();
this.dimension={
width:this.baseLayout.image.width,height:this.baseLayout.image.height,center:{
x:0,y:0
}
};
this.parent(b,c,d)
}
})
});
ig.baked=!0;

ig.module("game.entities.shapes.food-e").requires("game.entities.shapes.shape").defines(function(){
EntityFoodE=EntityShape.extend({
name:"FoodE",baseLayout:{
image:new ig.Image("media/graphics/game/food/e.png"),outterVertices:[{
x:-145.664,y:-149.01221
},{
x:-143.71945,y:-148.87963
},{
x:-55.861436,y:-60.97742
},{
x:-51.530407,y:-58.590935
},{
x:-46.669047,y:-54.701848
},{
x:-41.056387,y:-49.354353
},{
x:-37.520854,y:-44.758158
},{
x:-34.913397,y:-40.780683
},{
x:-33.45499,y:-38.438392
},{
x:147.82951,y:142.58094
},{
x:148.80178,
y:144.96743
},{
x:148.31565,y:147.26553
},{
x:145.84077,y:148.94491
},{
x:-146.68046,y:148.94491
},{
x:-149.4647,y:146.7352
},{
x:-149.4647,y:-146.0954
},{
x:-147.69693,y:-148.70286
}],innerVertices:[]
},init:function(b,c,d){
this.outterVertices=JSON.parse(JSON.stringify(this.baseLayout.outterVertices));
this.innerVertices=JSON.parse(JSON.stringify(this.baseLayout.innerVertices));
this.baseLayout.center={
x:ig.system.width/2,y:ig.system.height/2
};
var e=new PolygonArea(this.baseLayout.outterVertices,this.innerVertices);

this.baseLayout.area=e.fnGetArea();
this.dimension={
width:this.baseLayout.image.width,height:this.baseLayout.image.height,center:{
x:0,y:0
}
};
this.parent(b,c,d)
}
})
});
ig.baked=!0;

ig.module("game.entities.shapes.food-f").requires("game.entities.shapes.shape").defines(function(){
EntityFoodF=EntityShape.extend({
name:"FoodF",baseLayout:{
image:new ig.Image("media/graphics/game/food/f.png"),outterVertices:[{
x:-10.16466,y:-112.28686
},{
x:10.076272,y:-112.28686
},{
x:25.367456,y:-109.72359
},{
x:37.211494,y:-106.18806
},{
x:47.33196,y:-101.94542
},{
x:56.612737,y:-97.039866
},{
x:65.672542,y:-91.117847
},{
x:73.627493,y:-84.930662
},{
x:81.052115,y:-77.903789
},{
x:87.9906,y:-69.727867
},{
x:94.398755,
y:-60.889032
},{
x:99.039143,y:-52.889886
},{
x:102.97242,y:-45.155906
},{
x:106.11021,y:-36.93579
},{
x:109.02703,y:-27.168877
},{
x:111.28093,y:-16.473887
},{
x:112.16481,y:-6.706975
},{
x:112.16481,y:1.866695
},{
x:111.5019,y:13.88751
},{
x:109.46897,y:24.361529
},{
x:107.08248,y:34.084248
},{
x:103.1934,y:44.425684
},{
x:97.138794,y:56.048752
},{
x:91.702911,y:64.224674
},{
x:83.261823,y:74.87547
},{
x:75.70462,y:82.476868
},{
x:68.500969,y:88.443081
},{
x:60.678601,y:94.232518
},{
x:50.8233,y:99.889372
},{
x:37.741824,y:105.45784
},
{
x:24.925514,y:109.34693
},{
x:12.065009,y:111.42405
},{
x:-9.104,y:111.42405
},{
x:-20.903844,y:110.18661
},{
x:-32.129164,y:107.49077
},{
x:-42.382213,y:103.91104
},{
x:-52.104931,y:99.270654
},{
x:-62.711533,y:92.77411
},{
x:-72.257474,y:85.57046
},{
x:-80.919532,y:77.792285
},{
x:-87.769629,y:70.058305
},{
x:-94.045202,y:61.528829
},{
x:-99.260114,y:52.866771
},{
x:-103.9005,y:42.702111
},{
x:-108.01056,y:30.416131
},{
x:-110.57382,y:20.958578
},{
x:-112.03223,y:10.1752
},{
x:-112.03223,y:-9.09346
},{
x:-110.79479,y:-20.230392
},
{
x:-108.40831,y:-31.102159
},{
x:-105.04955,y:-40.338741
},{
x:-101.33724,y:-49.133382
},{
x:-96.741046,y:-57.751246
},{
x:-90.995804,y:-66.015556
},{
x:-84.234095,y:-74.721808
},{
x:-78.842406,y:-80.422857
},{
x:-72.522639,y:-86.168099
},{
x:-66.291261,y:-91.073653
},{
x:-58.822445,y:-96.155982
},{
x:-51.35363,y:-100.35443
},{
x:-42.868349,y:-104.3319
},{
x:-32.836271,y:-108.08841
},{
x:-20.064155,y:-111.09361
}],innerVertices:[]
},init:function(b,c,d){
this.outterVertices=JSON.parse(JSON.stringify(this.baseLayout.outterVertices));

this.innerVertices=JSON.parse(JSON.stringify(this.baseLayout.innerVertices));
this.baseLayout.center={
x:ig.system.width/2,y:ig.system.height/2
};
var e=new PolygonArea(this.baseLayout.outterVertices,this.innerVertices);
this.baseLayout.area=e.fnGetArea();
this.dimension={
width:this.baseLayout.image.width,height:this.baseLayout.image.height,center:{
x:0,y:0
}
};
this.parent(b,c,d)
}
})
});
ig.baked=!0;

ig.module("game.entities.shapes.food-g").requires("game.entities.shapes.shape").defines(function(){
EntityFoodG=EntityShape.extend({
name:"FoodG",baseLayout:{
image:new ig.Image("media/graphics/game/food/g.png"),outterVertices:[{
x:0.959821,y:-142.4369
},{
x:12.299108,y:-142.28065
},{
x:19.330357,y:-141.52173
},{
x:30.535714,y:-139.37887
},{
x:40.9375,y:-136.52173
},{
x:49.419643,y:-133.53066
},{
x:54.821429,y:-131.25387
},{
x:61.25,y:-128.44137
},{
x:66.785714,y:-125.36101
},{
x:71.964286,y:-122.45923
},{
x:77.232143,y:-119.2003
},
{
x:82.857143,y:-115.27173
},{
x:87.991072,y:-111.34316
},{
x:92.991072,y:-107.19137
},{
x:97.991072,y:-102.59316
},{
x:103.125,y:-97.280656
},{
x:108.16964,y:-91.923513
},{
x:112.05357,y:-87.146727
},{
x:115.89286,y:-82.19137
},{
x:119.77679,y:-76.432442
},{
x:123.83929,y:-69.736013
},{
x:128.125,y:-61.477085
},{
x:131.74107,y:-53.307442
},{
x:133.75,y:-47.593156
},{
x:136.07143,y:-41.477084
},{
x:137.41071,y:-36.477084
},{
x:138.83929,y:-29.69137
},{
x:140.04464,y:-23.843156
},{
x:141.16071,y:-15.986013
},{
x:142.14286,y:-9.289584
},
{
x:142.14286,y:19.549701
},{
x:140.80357,y:28.880059
},{
x:138.70536,y:37.897916
},{
x:136.91964,y:44.728273
},{
x:133.70536,y:53.031844
},{
x:129.86607,y:61.513987
},{
x:126.74107,y:67.585416
},{
x:122.45536,y:74.638987
},{
x:118.16964,y:80.978273
},{
x:114.01786,y:86.201487
},{
x:109.10714,y:91.915773
},{
x:104.64286,y:96.826487
},{
x:99.598215,y:101.51399
},{
x:93.348215,y:107.40684
},{
x:87.008929,y:112.49613
},{
x:81.607143,y:116.55863
},{
x:75.446429,y:120.71042
},{
x:70.044643,y:124.10327
},{
x:64.375,y:127.31756
},{
x:57.321429,
y:130.71042
},{
x:50.446429,y:133.65684
},{
x:43.348214,y:135.97827
},{
x:35.892857,y:138.07649
},{
x:29.375,y:139.63899
},{
x:20.9375,y:141.15684
},{
x:8.4375,y:141.96042
},{
x:-6.071429,y:141.96042
},{
x:-17.767857,y:141.60327
},{
x:-30.178572,y:139.5497
},{
x:-38.482143,y:137.54077
},{
x:-45.803572,y:135.39792
},{
x:-52.8125,y:132.6747
},{
x:-58.392857,y:130.39792
},{
x:-67.142857,y:126.51399
},{
x:-74.285715,y:122.31756
},{
x:-81.160715,y:117.6747
},{
x:-88.214286,y:112.40684
},{
x:-96.026786,y:105.75506
},{
x:-103.21429,y:98.344345
},
{
x:-110.75893,y:90.442559
},{
x:-116.29464,y:83.299702
},{
x:-120.75893,y:76.737202
},{
x:-125.35714,y:69.147916
},{
x:-130.13393,y:59.415773
},{
x:-133.97321,y:49.594344
},{
x:-137.76786,y:38.299702
},{
x:-140,y:29.281844
},{
x:-141.69643,y:20.93363
},{
x:-142.32143,y:10.755059
},{
x:-142.32143,y:-12.950299
},{
x:-141.07143,y:-24.155656
},{
x:-139.375,y:-31.655656
},{
x:-137.00893,y:-41.030656
},{
x:-135,y:-47.102084
},{
x:-132.00893,y:-54.646727
},{
x:-128.88393,y:-61.477085
},{
x:-125.40179,y:-68.575299
},{
x:-121.20536,y:-75.494942
},
{
x:-116.20536,y:-82.950299
},{
x:-111.07143,y:-89.69137
},{
x:-105.9375,y:-95.539585
},{
x:-100.13393,y:-101.7003
},{
x:-94.642857,y:-106.92351
},{
x:-87.767857,y:-112.36994
},{
x:-79.866072,y:-118.12887
},{
x:-73.035715,y:-122.45923
},{
x:-65.803572,y:-126.43244
},{
x:-59.642857,y:-129.64673
},{
x:-52.410714,y:-132.59316
},{
x:-44.955357,y:-135.40566
},{
x:-34.553572,y:-138.35208
},{
x:-24.419643,y:-140.58423
},{
x:-14.464286,y:-142.10208
}],innerVertices:[]
},init:function(b,c,d){
this.outterVertices=JSON.parse(JSON.stringify(this.baseLayout.outterVertices));

this.innerVertices=JSON.parse(JSON.stringify(this.baseLayout.innerVertices));
this.baseLayout.center={
x:ig.system.width/2,y:ig.system.height/2
};
var e=new PolygonArea(this.baseLayout.outterVertices,this.innerVertices);
this.baseLayout.area=e.fnGetArea();
this.dimension={
width:this.baseLayout.image.width,height:this.baseLayout.image.height,center:{
x:0,y:0
}
};
this.parent(b,c,d)
}
})
});
ig.baked=!0;

ig.module("game.entities.shapes.food-h").requires("game.entities.shapes.shape").defines(function(){
EntityFoodH=EntityShape.extend({
name:"FoodH",baseLayout:{
image:new ig.Image("media/graphics/game/food/h.png"),outterVertices:[{
x:-10.732871,y:-93.340188
},{
x:9.659584,y:-93.277048
},{
x:21.402607,y:-90.562263
},{
x:31.125325,y:-86.395384
},{
x:39.143411,y:-81.534025
},{
x:47.224632,y:-75.662513
},{
x:54.232565,y:-68.780849
},{
x:62.061247,y:-59.436938
},{
x:67.301413,y:-51.355717
},{
x:71.468293,y:-42.89569
},{
x:74.309347,
y:-35.698353
},{
x:77.339804,y:-26.859518
},{
x:79.423244,y:-16.821127
},{
x:80.307128,y:-10.255136
},{
x:80.307128,y:8.243283
},{
x:79.296975,y:18.976154
},{
x:77.150401,y:28.383199
},{
x:74.056809,y:38.42159
},{
x:69.258584,y:49.091326
},{
x:63.829014,y:58.308968
},{
x:56.94735,y:67.274072
},{
x:49.118668,y:75.292158
},{
x:38.827739,y:82.805168
},{
x:28.284271,y:88.297872
},{
x:18.435284,y:91.202061
},{
x:7.449875,y:93.348635
},{
x:-6.81853,y:93.348635
},{
x:-17.930208,y:91.265195
},{
x:-28.599944,y:87.161451
},{
x:-38.133259,y:81.668746
},
{
x:-46.972093,y:75.418427
},{
x:-56.821081,y:65.695709
},{
x:-65.091705,y:55.089107
},{
x:-71.531427,y:43.598622
},{
x:-75.698307,y:31.72933
},{
x:-78.981302,y:18.849885
},{
x:-80.370262,y:7.675072
},{
x:-80.370262,y:-11.644095
},{
x:-78.160553,y:-26.165038
},{
x:-74.309347,y:-38.665676
},{
x:-69.321719,y:-49.71422
},{
x:-63.513341,y:-59.436938
},{
x:-56.189735,y:-68.843983
},{
x:-48.108515,y:-76.483262
},{
x:-37.375644,y:-83.996272
},{
x:-25.885159,y:-89.299573
},{
x:-16.920055,y:-92.266896
}],innerVertices:[]
},init:function(b,
c,d){
this.outterVertices=JSON.parse(JSON.stringify(this.baseLayout.outterVertices));
this.innerVertices=JSON.parse(JSON.stringify(this.baseLayout.innerVertices));
this.baseLayout.center={
x:ig.system.width/2,y:ig.system.height/2
};
var e=new PolygonArea(this.baseLayout.outterVertices,this.innerVertices);
this.baseLayout.area=e.fnGetArea();
this.dimension={
width:this.baseLayout.image.width,height:this.baseLayout.image.height,center:{
x:0,y:0
}
};
this.parent(b,c,d)
}
})
});
ig.baked=!0;

ig.module("game.entities.shapes.food-i").requires("game.entities.shapes.shape").defines(function(){
EntityFoodI=EntityShape.extend({
name:"FoodI",baseLayout:{
image:new ig.Image("media/graphics/game/food/i.png"),outterVertices:[{
x:-12.633929,y:-144.86994
},{
x:6.428571,y:-144.91454
},{
x:17.589286,y:-142.90562
},{
x:27.098214,y:-139.91454
},{
x:35.3125,y:-136.03062
},{
x:43.125,y:-131.56633
},{
x:49.375,y:-127.01276
},{
x:55.669643,y:-121.78954
},{
x:61.116072,y:-116.56633
},{
x:67.1875,y:-110.27169
},{
x:72.633929,y:-104.2449
},
{
x:77.410715,y:-97.860973
},{
x:82.767857,y:-89.155616
},{
x:87.901786,y:-79.959187
},{
x:91.830357,y:-72.235973
},{
x:95.535715,y:-64.06633
},{
x:98.705358,y:-56.477044
},{
x:101.60714,y:-48.396687
},{
x:104.01786,y:-40.182402
},{
x:106.29464,y:-31.521687
},{
x:108.4375,y:-22.369902
},{
x:109.91071,y:-14.289544
},{
x:110.9375,y:-5.673473
},{
x:111.83036,y:5.30867
},{
x:111.83036,y:22.049741
},{
x:110.98214,y:36.514027
},{
x:108.75,y:49.639027
},{
x:105.75893,y:61.469384
},{
x:102.72321,y:69.639027
},{
x:98.839286,y:79.68367
},{
x:94.642857,
y:88.478313
},{
x:89.553572,y:96.55867
},{
x:83.75,y:104.86224
},{
x:78.616072,y:110.88903
},{
x:73.258929,y:116.60331
},{
x:67.410714,y:121.91581
},{
x:61.205357,y:126.78188
},{
x:53.616072,y:131.64796
},{
x:45.133929,y:135.7551
},{
x:37.901786,y:138.8801
},{
x:28.348214,y:141.87117
},{
x:19.553571,y:143.8801
},{
x:-11.294643,y:143.8801
},{
x:-21.741071,y:141.60331
},{
x:-31.651786,y:138.70153
},{
x:-39.866072,y:134.99617
},{
x:-48.794643,y:130.79974
},{
x:-56.651786,y:125.93367
},{
x:-64.196429,y:120.39796
},{
x:-73.035715,y:112.76403
},
{
x:-79.732143,y:105.7551
},{
x:-86.473215,y:97.317599
},{
x:-92.142857,y:88.612242
},{
x:-97.008929,y:79.951527
},{
x:-101.16071,y:70.531884
},{
x:-104.59821,y:61.290813
},{
x:-107.94643,y:50.576527
},{
x:-109.91071,y:41.514027
},{
x:-111.25,y:31.737241
},{
x:-111.91964,y:23.478313
},{
x:-111.91964,y:4.639027
},{
x:-110.9375,y:-8.843116
},{
x:-108.88393,y:-21.477044
},{
x:-106.25,y:-32.637759
},{
x:-103.48214,y:-42.905616
},{
x:-99.955357,y:-54.244902
},{
x:-95.9375,y:-64.735973
},{
x:-90.669643,y:-76.521687
},{
x:-85.848215,y:-85.584187
},
{
x:-79.598215,y:-95.093116
},{
x:-73.169643,y:-103.97704
},{
x:-66.830357,y:-111.38776
},{
x:-60.223214,y:-118.53062
},{
x:-53.303572,y:-124.51276
},{
x:-45.133929,y:-130.71812
},{
x:-36.026786,y:-136.03062
},{
x:-27.901786,y:-139.95919
},{
x:-20.267857,y:-143.17347
}],innerVertices:[]
},init:function(b,c,d){
this.outterVertices=JSON.parse(JSON.stringify(this.baseLayout.outterVertices));
this.innerVertices=JSON.parse(JSON.stringify(this.baseLayout.innerVertices));
this.baseLayout.center={
x:ig.system.width/2,y:ig.system.height/
2
};
var e=new PolygonArea(this.baseLayout.outterVertices,this.innerVertices);
this.baseLayout.area=e.fnGetArea();
this.dimension={
width:this.baseLayout.image.width,height:this.baseLayout.image.height,center:{
x:0,y:0
}
};
this.parent(b,c,d)
}
})
});
ig.baked=!0;

ig.module("game.entities.shapes.food-j").requires("game.entities.shapes.shape").defines(function(){
EntityFoodJ=EntityShape.extend({
name:"FoodJ",baseLayout:{
image:new ig.Image("media/graphics/game/food/j.png"),outterVertices:[{
x:2.146574,y:-94.224072
},{
x:12.279667,y:-93.403323
},{
x:21.339473,y:-91.383018
},{
x:29.199722,y:-88.35256
},{
x:34.124216,y:-86.237553
},{
x:39.648488,y:-83.143961
},{
x:45.04649,y:-79.955667
},{
x:50.886435,y:-76.009759
},{
x:55.90563,y:-72.032283
},{
x:61.240498,y:-66.98152
},{
x:67.332981,
y:-60.98374
},{
x:73.425463,y:-55.049093
},{
x:77.308237,y:-50.314003
},{
x:80.27556,y:-44.221521
},{
x:83.116614,y:-36.676944
},{
x:85.136919,y:-28.942963
},{
x:86.241774,y:-22.376972
},{
x:87.504464,y:-15.905682
},{
x:88.419915,y:-8.77148
},{
x:89.430068,y:-2.458026
},{
x:90.250817,y:2.876842
},{
x:92.302689,y:10.042612
},{
x:93.21814,y:16.577036
},{
x:92.997169,y:23.490267
},{
x:92.428958,y:31.255815
},{
x:91.355671,y:35.107022
},{
x:89.430068,y:41.199504
},{
x:87.378195,y:46.313401
},{
x:84.253036,y:51.932375
},{
x:81.31728,y:58.151127
},
{
x:78.949735,y:62.349573
},{
x:77.402939,y:66.611154
},{
x:75.256365,y:70.115121
},{
x:70.079333,y:74.692375
},{
x:64.776032,y:78.448879
},{
x:59.03079,y:81.637173
},{
x:53.790623,y:84.162555
},{
x:48.582024,y:86.309129
},{
x:44.35201,y:87.413983
},{
x:37.65975,y:87.761223
},{
x:31.409431,y:88.424136
},{
x:23.801719,y:90.444441
},{
x:19.855811,y:91.359892
},{
x:15.973037,y:92.559448
},{
x:9.154508,y:93.411764
},{
x:-0.044643,y:93.388984
},{
x:-16.026786,y:93.969342
},{
x:-25.848214,y:94.10327
},{
x:-34.0625,y:93.299699
},{
x:-39.553572,
y:92.317556
},{
x:-46.25,y:88.656842
},{
x:-53.794643,y:82.987199
},{
x:-60.892857,y:75.531841
},{
x:-66.294643,y:69.147913
},{
x:-72.321429,y:61.29077
},{
x:-78.392857,y:53.880056
},{
x:-83.571429,y:46.737199
},{
x:-89.375,y:36.737199
},{
x:-91.383929,y:31.424698
},{
x:-92.633929,y:27.897913
},{
x:-93.348215,y:23.210413
},{
x:-93.437505,y:13.612198
},{
x:-93.080362,y:5.219341
},{
x:-92.187505,y:1.29077
},{
x:-90.357148,y:-8.039587
},{
x:-90.133934,y:-11.075302
},{
x:-90.53572,y:-14.780659
},{
x:-90.49108,y:-25.941373
},{
x:-89.24108,
y:-30.405659
},{
x:-86.383937,y:-37.236016
},{
x:-82.544651,y:-43.619945
},{
x:-76.651794,y:-52.280659
},{
x:-70.758937,y:-60.093159
},{
x:-68.214294,y:-63.843159
},{
x:-66.071437,y:-68.128873
},{
x:-63.214294,y:-71.566373
},{
x:-54.642865,y:-78.128873
},{
x:-52.901794,y:-78.619945
},{
x:-51.74108,y:-80.494945
},{
x:-46.294651,y:-84.825302
},{
x:-43.169651,y:-86.611016
},{
x:-35.401794,y:-88.441373
},{
x:-24.151794,y:-90.361016
},{
x:-13.750008,y:-92.14673
},{
x:-6.696437,y:-93.352088
}],innerVertices:[]
},init:function(b,c,d){
this.outterVertices=
JSON.parse(JSON.stringify(this.baseLayout.outterVertices));
this.innerVertices=JSON.parse(JSON.stringify(this.baseLayout.innerVertices));
this.baseLayout.center={
x:ig.system.width/2,y:ig.system.height/2
};
var e=new PolygonArea(this.baseLayout.outterVertices,this.innerVertices);
this.baseLayout.area=e.fnGetArea();
this.dimension={
width:this.baseLayout.image.width,height:this.baseLayout.image.height,center:{
x:0,y:0
}
};
this.parent(b,c,d)
}
})
});
ig.baked=!0;

ig.module("game.entities.shapes.food-k").requires("game.entities.shapes.shape").defines(function(){
EntityFoodK=EntityShape.extend({
name:"FoodK",baseLayout:{
image:new ig.Image("media/graphics/game/food/k.png"),outterVertices:[{
x:-3.34613,y:-89.299578
},{
x:5.303301,y:-89.299578
},{
x:10.85914,y:-92.771977
},{
x:17.235728,y:-95.107955
},{
x:24.117392,y:-97.001991
},{
x:35.22907,y:-97.759605
},{
x:42.552676,y:-97.822745
},{
x:55.55839,y:-97.06513
},{
x:66.796337,y:-93.845269
},{
x:75.698307,y:-89.867793
},{
x:82.895643,
y:-85.448376
},{
x:89.714173,y:-79.703133
},{
x:95.52255,y:-72.947738
},{
x:100.44704,y:-65.87667
},{
x:103.66691,y:-59.058141
},{
x:105.71971,y:-54.162427
},{
x:107.77065,y:-49.805374
},{
x:109.20108,y:-40.416275
},{
x:109.37965,y:-22.187573
},{
x:108.46513,y:-13.141387
},{
x:107.07617,y:-5.456921
},{
x:105.81348,y:-1.163773
},{
x:104.55079,y:3.571317
},{
x:102.65675,y:10.074174
},{
x:99.815699,y:19.039278
},{
x:96.848375,y:27.499306
},{
x:94.386129,y:33.560221
},{
x:90.976864,y:41.578307
},{
x:86.620581,y:50.543411
},{
x:81.569818,
y:58.940304
},{
x:76.455921,y:67.021524
},{
x:71.15262,y:73.461247
},{
x:65.154839,y:80.406045
},{
x:57.199888,y:87.161441
},{
x:48.929264,y:92.338472
},{
x:38.764604,y:96.75789
},{
x:30.304576,y:97.894311
},{
x:16.98319,y:97.894311
},{
x:10.796005,y:97.010428
},{
x:3.535534,y:94.990123
},{
x:0.69448,y:93.032952
},{
x:-0.631345,y:93.032952
},{
x:-7.134202,y:96.126544
},{
x:-13.51079,y:97.768042
},{
x:-22.097087,y:97.831182
},{
x:-31.88294,y:97.831182
},{
x:-40.721775,y:95.810877
},{
x:-48.045381,y:92.401612
},{
x:-55.495256,y:87.792791
},
{
x:-63.008265,y:81.984414
},{
x:-68.627239,y:75.986633
},{
x:-75.698307,y:67.400336
},{
x:-83.274451,y:56.541197
},{
x:-87.946406,y:46.629075
},{
x:-92.618362,y:36.211876
},{
x:-97.984797,y:23.900642
},{
x:-102.71989,y:9.316565
},{
x:-105.75034,y:-1.795113
},{
x:-107.77065,y:-11.896639
},{
x:-108.52826,y:-25.091756
},{
x:-108.52826,y:-35.635223
},{
x:-108.14946,y:-46.746901
},{
x:-104.86646,y:-56.911561
},{
x:-100.82585,y:-65.624127
},{
x:-95.585685,y:-73.389675
},{
x:-88.009541,y:-81.092088
},{
x:-79.23384,y:-87.910618
},{
x:-71.342024,
y:-92.140632
},{
x:-62.881996,y:-94.918551
},{
x:-55.747794,y:-97.065125
},{
x:-44.69925,y:-97.633336
},{
x:-32.388016,y:-97.633336
},{
x:-23.486047,y:-96.875722
},{
x:-13.637059,y:-93.908399
},{
x:-7.323606,y:-90.688537
},{
x:-4.924494,y:-89.425847
}],innerVertices:[]
},init:function(b,c,d){
this.outterVertices=JSON.parse(JSON.stringify(this.baseLayout.outterVertices));
this.innerVertices=JSON.parse(JSON.stringify(this.baseLayout.innerVertices));
this.baseLayout.center={
x:ig.system.width/2,y:ig.system.height/2
};
var e=
new PolygonArea(this.baseLayout.outterVertices,this.innerVertices);
this.baseLayout.area=e.fnGetArea();
this.dimension={
width:this.baseLayout.image.width,height:this.baseLayout.image.height,center:{
x:0,y:0
}
};
this.parent(b,c,d)
}
})
});
ig.baked=!0;

ig.module("game.entities.shapes.food-l").requires("game.entities.shapes.shape").defines(function(){
EntityFoodL=EntityShape.extend({
name:"FoodL",baseLayout:{
image:new ig.Image("media/graphics/game/food/l.png"),outterVertices:[{
x:0,y:-129.5128
},{
x:1.160714,y:-129.33423
},{
x:4.319412,y:-127.08239
},{
x:18.842326,y:-104.12243
},{
x:128.4375,y:85.219345
},{
x:128.83929,y:87.719345
},{
x:127.32143,y:89.951487
},{
x:122.72321,y:92.942559
},{
x:117.1875,y:96.424702
},{
x:111.29464,y:100.26399
},{
x:105.08929,y:103.47827
},
{
x:96.473215,y:107.71934
},{
x:88.526786,y:111.33542
},{
x:78.928572,y:115.44256
},{
x:70.669643,y:118.21042
},{
x:60.357143,y:121.24613
},{
x:49.330357,y:124.37113
},{
x:38.571429,y:126.4247
},{
x:28.705357,y:128.07649
},{
x:19.553571,y:128.9247
},{
x:6.205357,y:129.72827
},{
x:-16.428571,y:129.72827
},{
x:-30.357143,y:128.47827
},{
x:-40.625,y:126.60327
},{
x:-53.75,y:124.37113
},{
x:-67.142857,y:120.53184
},{
x:-80.714286,y:115.97827
},{
x:-92.008929,y:111.78184
},{
x:-105.53571,y:106.1122
},{
x:-116.07143,y:100.66577
},{
x:-123.61607,
y:96.380059
},{
x:-128.125,y:93.522916
},{
x:-128.39286,y:91.022916
},{
x:-127.63393,y:88.924702
},{
x:-35.971108,y:-72.954235
},{
x:-4.158131,y:-127.07725
},{
x:-1.5625,y:-129.28958
}],innerVertices:[]
},init:function(b,c,d){
this.outterVertices=JSON.parse(JSON.stringify(this.baseLayout.outterVertices));
this.innerVertices=JSON.parse(JSON.stringify(this.baseLayout.innerVertices));
this.baseLayout.center={
x:ig.system.width/2,y:ig.system.height/2
};
var e=new PolygonArea(this.baseLayout.outterVertices,this.innerVertices);

this.baseLayout.area=e.fnGetArea();
this.dimension={
width:this.baseLayout.image.width,height:this.baseLayout.image.height,center:{
x:0,y:0
}
};
this.parent(b,c,d)
}
})
});
ig.baked=!0;

ig.module("game.entities.shapes.food-m").requires("game.entities.shapes.shape").defines(function(){
EntityFoodM=EntityShape.extend({
name:"FoodM",baseLayout:{
image:new ig.Image("media/graphics/game/food/m.png"),outterVertices:[{
x:18.169643,y:-103.48601
},{
x:30.044643,y:-103.39671
},{
x:37.857143,y:-101.43242
},{
x:43.4375,y:-99.021707
},{
x:49.776786,y:-95.62885
},{
x:53.928572,y:-92.727065
},{
x:60.491072,y:-87.102065
},{
x:67.1875,y:-80.00385
},{
x:71.875,y:-73.664565
},{
x:77.232143,y:-65.896707
},{
x:81.383929,y:-57.146707
},
{
x:83.526786,y:-50.450279
},{
x:84.375,y:-43.12885
},{
x:84.375,y:-33.75385
},{
x:83.4375,y:-25.31635
},{
x:81.160715,y:-17.950279
},{
x:78.169643,y:-9.155636
},{
x:75.089286,y:-2.280636
},{
x:71.205357,y:5.665793
},{
x:67.008929,y:13.076507
},{
x:61.741072,y:20.93365
},{
x:55.892857,y:29.05865
},{
x:50.223214,y:36.290793
},{
x:42.276786,y:45.219364
},{
x:33.705357,y:54.505079
},{
x:25.9375,y:62.406864
},{
x:17.8125,y:69.862222
},{
x:10.133929,y:76.469364
},{
x:2.455357,y:82.451507
},{
x:-5.580357,y:88.210436
},{
x:-20.892857,y:97.362222
},
{
x:-28.080357,y:100.44258
},{
x:-35.133929,y:102.45151
},{
x:-42.633929,y:103.43365
},{
x:-55.089286,y:103.43365
},{
x:-60.535714,y:102.36222
},{
x:-65.491072,y:100.26401
},{
x:-70.3125,y:96.781865
},{
x:-76.294643,y:91.24615
},{
x:-80.357143,y:85.353293
},{
x:-82.276786,y:80.576507
},{
x:-84.107143,y:74.594364
},{
x:-84.285715,y:71.112222
},{
x:-84.285715,y:64.639007
},{
x:-82.901786,y:58.076507
},{
x:-81.964286,y:52.674722
},{
x:-80.803572,y:44.906864
},{
x:-79.508929,y:35.174722
},{
x:-78.303572,y:27.674721
},{
x:-78.303572,y:16.915793
},
{
x:-80.133929,y:8.790793
},{
x:-81.517857,y:0.040793
},{
x:-81.517857,y:-16.700279
},{
x:-80.089286,y:-25.048493
},{
x:-78.303572,y:-32.012779
},{
x:-75.357143,y:-40.137779
},{
x:-71.383929,y:-47.905636
},{
x:-66.383929,y:-55.00385
},{
x:-60.267857,y:-62.369922
},{
x:-55.3125,y:-67.280636
},{
x:-48.794643,y:-73.12885
},{
x:-41.919643,y:-78.173493
},{
x:-33.928572,y:-83.12885
},{
x:-24.375,y:-88.218136
},{
x:-13.035714,y:-93.173493
},{
x:-2.321429,y:-97.280636
},{
x:6.026786,y:-100.22706
},{
x:13.660714,y:-102.32528
}],innerVertices:[]
},
init:function(b,c,d){
this.outterVertices=JSON.parse(JSON.stringify(this.baseLayout.outterVertices));
this.innerVertices=JSON.parse(JSON.stringify(this.baseLayout.innerVertices));
this.baseLayout.center={
x:ig.system.width/2,y:ig.system.height/2
};
var e=new PolygonArea(this.baseLayout.outterVertices,this.innerVertices);
this.baseLayout.area=e.fnGetArea();
this.dimension={
width:this.baseLayout.image.width,height:this.baseLayout.image.height,center:{
x:0,y:0
}
};
this.parent(b,c,d)
}
})
});
ig.baked=!0;

ig.module("game.entities.shapes.food-n").requires("game.entities.shapes.shape").defines(function(){
EntityFoodN=EntityShape.extend({
name:"FoodN",baseLayout:{
image:new ig.Image("media/graphics/game/food/n.png"),outterVertices:[{
x:-0.625,y:-123.53066
},{
x:12.857143,y:-126.65566
},{
x:33.660714,y:-130.67351
},{
x:52.589286,y:-132.90566
},{
x:60.982143,y:-133.35208
},{
x:78.392857,y:-133.35208
},{
x:88.75,y:-132.45923
},{
x:102.67857,y:-129.95923
},{
x:112.41071,y:-126.65566
},{
x:120.08929,y:-122.54851
},{
x:128.125,y:-116.83423
},
{
x:133.48214,y:-111.56637
},{
x:137.67857,y:-105.94137
},{
x:141.60714,y:-97.102084
},{
x:144.73214,y:-87.81637
},{
x:145.89286,y:-79.244941
},{
x:145.89286,y:-64.244941
},{
x:145.08929,y:-57.548512
},{
x:142.14286,y:-48.262798
},{
x:139.73214,y:-42.637798
},{
x:136.42857,y:-36.923512
},{
x:133.48214,y:-32.81637
},{
x:129.55357,y:-28.173512
},{
x:125.625,y:-24.959227
},{
x:121.33929,y:-22.012798
},{
x:115.80357,y:-19.155655
},{
x:114.01786,y:-18.619941
},{
x:114.01786,y:107.27292
},{
x:112.85714,y:111.46935
},{
x:110.80357,y:115.93363
},
{
x:108.75,y:119.32649
},{
x:106.60714,y:122.27292
},{
x:103.66071,y:125.21935
},{
x:100.17857,y:127.80863
},{
x:96.071429,y:130.30863
},{
x:91.607143,y:132.09435
},{
x:85.803572,y:132.9872
},{
x:83.035715,y:133.25506
},{
x:-83.571429,y:133.25506
},{
x:-89.553572,y:132.63006
},{
x:-95.446429,y:130.93363
},{
x:-102.32143,y:127.27292
},{
x:-106.69643,y:123.25506
},{
x:-111.33929,y:116.7372
},{
x:-114.64286,y:107.54077
},{
x:-115,y:102.9872
},{
x:-115,y:-18.173512
},{
x:-118.48214,y:-19.423512
},{
x:-123.30357,y:-22.369941
},{
x:-127.67857,
y:-25.673512
},{
x:-131.96429,y:-29.869941
},{
x:-136.60714,y:-35.227084
},{
x:-139.82143,y:-41.030655
},{
x:-143.48214,y:-48.887798
},{
x:-145.625,y:-57.369941
},{
x:-146.96429,y:-63.619941
},{
x:-146.96429,y:-80.673513
},{
x:-145.08929,y:-89.780655
},{
x:-141.78571,y:-99.602084
},{
x:-136.78571,y:-108.53066
},{
x:-131.16071,y:-114.95923
},{
x:-124.375,y:-120.67351
},{
x:-115.44643,y:-125.67351
},{
x:-107.05357,y:-128.8878
},{
x:-94.910715,y:-131.65566
},{
x:-86.339286,y:-132.90566
},{
x:-76.875,y:-133.53066
},{
x:-63.214286,y:-133.53066
},
{
x:-52.053572,y:-132.90566
},{
x:-35.892857,y:-130.94137
},{
x:-22.589286,y:-128.8878
},{
x:-11.696429,y:-126.56637
}],innerVertices:[]
},init:function(b,c,d){
this.outterVertices=JSON.parse(JSON.stringify(this.baseLayout.outterVertices));
this.innerVertices=JSON.parse(JSON.stringify(this.baseLayout.innerVertices));
this.baseLayout.center={
x:ig.system.width/2,y:ig.system.height/2
};
var e=new PolygonArea(this.baseLayout.outterVertices,this.innerVertices);
this.baseLayout.area=e.fnGetArea();
this.dimension={
width:this.baseLayout.image.width,
height:this.baseLayout.image.height,center:{
x:0,y:0
}
};
this.parent(b,c,d)
}
})
});
ig.baked=!0;

ig.module("game.entities.shapes.food-o").requires("game.entities.shapes.shape").defines(function(){
EntityFoodO=EntityShape.extend({
name:"FoodO",baseLayout:{
image:new ig.Image("media/graphics/game/food/o.png"),outterVertices:[{
x:21.964286,y:-146.92351
},{
x:33.571429,y:-146.83421
},{
x:41.607143,y:-145.49492
},{
x:48.303572,y:-143.44135
},{
x:50.625,y:-142.45921
},{
x:55.267857,y:-145.40564
},{
x:62.946429,y:-148.88778
},{
x:65.893787,y:-149.97004
},{
x:78.065423,y:-149.93844
},{
x:84.910715,y:-147.19131
},{
x:88.928572,
y:-144.86988
},{
x:93.571429,y:-141.20917
},{
x:96.607143,y:-137.54845
},{
x:99.375,y:-132.01274
},{
x:100.80357,y:-124.51274
},{
x:100.80357,y:-113.79845
},{
x:100.35714,y:-111.74488
},{
x:104.19643,y:-108.70917
},{
x:107.67857,y:-104.60202
},{
x:111.51786,y:-96.923453
},{
x:114.10714,y:-90.227024
},{
x:114.46429,y:-83.173453
},{
x:114.46429,y:-78.173453
},{
x:113.46048,y:-71.646622
},{
x:112.32143,y:-68.352024
},{
x:111.38525,y:-64.869881
},{
x:110.17858,y:-60.673453
},{
x:107.5,y:-55.94131
},{
x:103.66071,y:-50.048452
},{
x:93.839286,
y:-39.244881
},{
x:87.678572,y:-33.798452
},{
x:80.089286,y:-26.923452
},{
x:74.107143,y:-21.923452
},{
x:70,y:-19.244941
},{
x:63.482143,y:-11.387798
},{
x:54.196429,y:-0.137798
},{
x:47.767857,y:9.68363
},{
x:43.035714,y:16.737202
},{
x:36.25,y:28.076488
},{
x:30.446429,y:40.308631
},{
x:25.714286,y:52.272916
},{
x:21.607143,y:65.308631
},{
x:18.571429,y:75.308631
},{
x:15.892857,y:86.915774
},{
x:13.571429,y:94.862202
},{
x:13.214286,y:106.38006
},{
x:10.803571,y:115.21935
},{
x:7.678571,y:124.68363
},{
x:3.482143,y:131.55863
},{
x:-0.714286,
y:137.09435
},{
x:-6.071429,y:141.64792
},{
x:-11.964286,y:144.50506
},{
x:-19.732143,y:145.84435
},{
x:-27.142857,y:145.84435
},{
x:-31.607143,y:145.04077
},{
x:-36.696429,y:142.9872
},{
x:-37.946429,y:142.45149
},{
x:-43.928572,y:146.55863
},{
x:-50.625,y:149.2372
},{
x:-56.696429,y:150.13006
},{
x:-60.714286,y:150.13006
},{
x:-66.875,y:149.50506
},{
x:-69.910714,y:148.16577
},{
x:-78.125,y:144.41577
},{
x:-84.553572,y:139.68363
},{
x:-88.839286,y:134.50506
},{
x:-91.875,y:126.1122
},{
x:-91.875,y:120.75506
},{
x:-96.607143,y:118.79077
},
{
x:-101.96429,y:114.50506
},{
x:-106.875,y:109.05863
},{
x:-110.98214,y:101.82649
},{
x:-114.01786,y:92.272916
},{
x:-114.55357,y:79.862202
},{
x:-114.55357,y:70.576488
},{
x:-113.92857,y:57.272916
},{
x:-111.96429,y:40.576488
},{
x:-107.85714,y:21.201488
},{
x:-101.69643,y:1.647916
},{
x:-94.732143,y:-16.387798
},{
x:-87.410715,y:-32.459227
},{
x:-85.738578,y:-35.906245
},{
x:-82.946429,y:-41.119941
},{
x:-76.517857,y:-52.548512
},{
x:-68.303572,y:-65.137798
},{
x:-59.464286,y:-77.637798
},{
x:-49.642857,y:-90.494941
},{
x:-38.839286,
y:-103.35208
},{
x:-29.464286,y:-113.08423
},{
x:-16.875,y:-125.58423
},{
x:-6.339286,y:-133.61994
},{
x:4.017857,y:-140.49494
},{
x:13.928572,y:-145.49494
}],innerVertices:[]
},init:function(b,c,d){
this.outterVertices=JSON.parse(JSON.stringify(this.baseLayout.outterVertices));
this.innerVertices=JSON.parse(JSON.stringify(this.baseLayout.innerVertices));
this.baseLayout.center={
x:ig.system.width/2,y:ig.system.height/2
};
var e=new PolygonArea(this.baseLayout.outterVertices,this.innerVertices);
this.baseLayout.area=
e.fnGetArea();
this.dimension={
width:this.baseLayout.image.width,height:this.baseLayout.image.height,center:{
x:0,y:0
}
};
this.parent(b,c,d)
}
})
});
ig.baked=!0;

ig.module("game.entities.shapes.food-p").requires("game.entities.shapes.shape").defines(function(){
EntityFoodP=EntityShape.extend({
name:"FoodP",baseLayout:{
image:new ig.Image("media/graphics/game/food/p.png"),outterVertices:[{
x:-16.856921,y:-166.51311
},{
x:12.563772,y:-166.51311
},{
x:31.946074,y:-164.36654
},{
x:44.951788,y:-161.46235
},{
x:55.55839,y:-158.43189
},{
x:64.33409,y:-154.07561
},{
x:74.435616,y:-148.33037
},{
x:83.274451,y:-142.14318
},{
x:91.923882,y:-134.56704
},{
x:98.868681,y:-127.43284
},{
x:105.75034,
y:-118.4046
},{
x:111.55872,y:-108.80815
},{
x:115.66247,y:-99.969314
},{
x:119.70308,y:-89.047039
},{
x:122.79667,y:-77.682823
},{
x:125.13265,y:-66.63428
},{
x:125.9534,y:-53.754835
},{
x:125.9534,y:-37.466125
},{
x:124.88011,y:-23.513393
},{
x:122.73353,y:-9.68693
},{
x:119.63994,y:5.275955
},{
x:116.35695,y:17.650323
},{
x:112.75828,y:30.214096
},{
x:108.71767,y:41.957119
},{
x:103.60377,y:55.783582
},{
x:97.669124,y:69.104969
},{
x:91.608209,y:82.552625
},{
x:88.451482,y:90.318172
},{
x:82.643105,y:102.12433
},{
x:77.27667,y:111.34197
},
{
x:72.289042,y:118.85498
},{
x:66.985741,y:126.17859
},{
x:61.429902,y:132.36577
},{
x:54.737641,y:139.43684
},{
x:48.234784,y:145.18208
},{
x:41.100582,y:150.48538
},{
x:33.2719,y:155.15734
},{
x:24.496199,y:159.07168
},{
x:15.657364,y:162.41781
},{
x:7.386741,y:164.43812
},{
x:-5.177032,y:166.45842
},{
x:-24.622468,y:166.45842
},{
x:-36.807433,y:164.43812
},{
x:-44.067905,y:162.10214
},{
x:-51.391511,y:158.94541
},{
x:-57.768099,y:155.53615
},{
x:-64.397225,y:150.42225
},{
x:-70.773813,y:144.42447
},{
x:-76.013979,y:137.29027
},{
x:-80.559666,
y:128.45143
},{
x:-82.895643,y:121.00156
},{
x:-84.852814,y:110.64749
},{
x:-85.862967,y:101.49298
},{
x:-85.862967,y:81.984414
},{
x:-85.989236,y:58.372098
},{
x:-87.125657,y:53.447604
},{
x:-89.335366,y:49.028187
},{
x:-96.91151,y:39.999949
},{
x:-102.65675,y:32.486939
},{
x:-107.20244,y:25.479006
},{
x:-111.93753,y:17.018978
},{
x:-115.59933,y:9.000892
},{
x:-119.13487,y:-0.027346
},{
x:-121.78652,y:-8.550508
},{
x:-123.86996,y:-17.894419
},{
x:-125.06951,y:-27.554003
},{
x:-125.89026,y:-37.40299
},{
x:-125.89026,y:-43.968982
},{
x:-124.88011,
y:-55.964543
},{
x:-122.8598,y:-69.28593
},{
x:-118.88233,y:-86.584793
},{
x:-114.58918,y:-99.337968
},{
x:-108.08632,y:-113.2907
},{
x:-101.6466,y:-123.83417
},{
x:-94.386129,y:-133.11494
},{
x:-85.736697,y:-141.4487
},{
x:-76.834728,y:-148.33037
},{
x:-66.291261,y:-154.20188
},{
x:-56.505408,y:-158.24249
},{
x:-43.878501,y:-162.15683
},{
x:-34.597725,y:-164.17714
},{
x:-26.958446,y:-165.43983
}],innerVertices:[]
},init:function(b,c,d){
this.outterVertices=JSON.parse(JSON.stringify(this.baseLayout.outterVertices));
this.innerVertices=
JSON.parse(JSON.stringify(this.baseLayout.innerVertices));
this.baseLayout.center={
x:ig.system.width/2,y:ig.system.height/2
};
var e=new PolygonArea(this.baseLayout.outterVertices,this.innerVertices);
this.baseLayout.area=e.fnGetArea();
this.dimension={
width:this.baseLayout.image.width,height:this.baseLayout.image.height,center:{
x:0,y:0
}
};
this.parent(b,c,d)
}
})
});
ig.baked=!0;

ig.module("game.entities.shapes.food-q").requires("game.entities.shapes.shape").defines(function(){
EntityFoodQ=EntityShape.extend({
name:"FoodQ",baseLayout:{
image:new ig.Image("media/graphics/game/food/q.png"),outterVertices:[{
x:-2.053571,y:-83.262798
},{
x:1.607143,y:-86.56637
},{
x:5.982143,y:-89.512798
},{
x:10.982143,y:-91.834227
},{
x:17.232143,y:-94.512798
},{
x:23.660714,y:-98.44137
},{
x:27.946429,y:-101.83423
},{
x:31.25,y:-104.86994
},{
x:33.214286,y:-107.6378
},{
x:34.553572,y:-108.2628
},{
x:38.392857,y:-108.1735
},
{
x:39.553572,y:-106.83422
},{
x:39.910714,y:-103.97707
},{
x:39.196429,y:-100.58422
},{
x:37.410714,y:-95.673503
},{
x:35.089286,y:-89.959217
},{
x:33.214286,y:-86.387788
},{
x:31.071429,y:-83.530645
},{
x:29.285714,y:-82.102074
},{
x:30.178572,y:-81.834217
},{
x:34.285714,y:-83.262788
},{
x:40.625,y:-85.405645
},{
x:43.660714,y:-86.744931
},{
x:46.696429,y:-88.887788
},{
x:48.75,y:-91.298503
},{
x:49.464286,y:-92.637788
},{
x:51.160714,y:-93.173503
},{
x:54.196429,y:-92.994931
},{
x:56.339286,y:-91.119931
},{
x:56.607143,y:-86.834217
},
{
x:54.107143,y:-83.262788
},{
x:50.625,y:-78.798503
},{
x:46.696429,y:-74.69136
},{
x:48.482143,y:-74.423503
},{
x:55.892857,y:-73.977074
},{
x:65.625,y:-71.387788
},{
x:74.196429,y:-67.459217
},{
x:80.535714,y:-62.81636
},{
x:88.035715,y:-55.852074
},{
x:93.839286,y:-48.262788
},{
x:98.75,y:-40.048502
},{
x:101.60714,y:-31.923502
},{
x:103.83929,y:-23.262788
},{
x:105.71429,y:-13.530645
},{
x:107.58929,y:-1.030645
},{
x:107.58929,y:22.662247
},{
x:104.88008,y:42.118647
},{
x:101.78571,y:51.380069
},{
x:98.482143,y:60.130069
},{
x:95.446429,
y:66.112212
},{
x:89.017857,y:74.594355
},{
x:82.678572,y:81.647926
},{
x:74.553572,y:88.880069
},{
x:66.964286,y:94.147926
},{
x:57.857143,y:99.058641
},{
x:48.928572,y:103.16578
},{
x:39.017857,y:106.02293
},{
x:31.785714,y:108.16578
},{
x:18.660714,y:109.9515
},{
x:4.910714,y:110.84436
},{
x:-4.196429,y:110.84436
},{
x:-19.017857,y:110.13007
},{
x:-25.267857,y:108.96936
},{
x:-36.428572,y:106.73721
},{
x:-47.5,y:103.16578
},{
x:-58.660714,y:98.612212
},{
x:-67.857143,y:93.076498
},{
x:-77.678572,y:86.469355
},{
x:-84.821429,y:79.415784
},
{
x:-90.535715,y:72.272926
},{
x:-96.339286,y:63.076498
},{
x:-101.51786,y:52.183641
},{
x:-104.375,y:41.469355
},{
x:-107.32143,y:29.683641
},{
x:-108.39286,y:16.915783
},{
x:-108.39286,y:6.647926
},{
x:-107.3629,y:-6.209217
},{
x:-104.64286,y:-19.06636
},{
x:-100.98214,y:-32.905645
},{
x:-98.571429,y:-39.602074
},{
x:-93.482143,y:-48.709217
},{
x:-87.946429,y:-55.762788
},{
x:-79.017857,y:-64.06636
},{
x:-73.035714,y:-68.173503
},{
x:-65.803572,y:-71.209217
},{
x:-58.928572,y:-73.084217
},{
x:-54.642857,y:-74.06636
},{
x:-50.982143,
y:-73.97707
},{
x:-53.571429,y:-76.119927
},{
x:-58.214286,y:-81.47707
},{
x:-59.553572,y:-83.97707
},{
x:-59.553572,y:-88.35207
},{
x:-58.660714,y:-89.780641
},{
x:-57.232143,y:-90.494927
},{
x:-54.642857,y:-90.137784
},{
x:-53.571429,y:-88.798499
},{
x:-51.160714,y:-86.47707
},{
x:-47.946429,y:-85.137784
},{
x:-44.375,y:-83.887784
},{
x:-41.071429,y:-82.905641
},{
x:-36.428572,y:-81.834213
},{
x:-33.660715,y:-81.744923
},{
x:-34.285714,y:-84.334209
},{
x:-35.714286,y:-88.352066
},{
x:-35.357143,y:-102.90564
},{
x:-34.285715,y:-106.74493
},
{
x:-32.767857,y:-110.22707
},{
x:-29.821429,y:-111.03065
},{
x:-27.5,y:-110.6735
},{
x:-25.625,y:-108.26279
},{
x:-25.446429,y:-101.74493
},{
x:-24.821429,y:-96.209209
},{
x:-22.410714,y:-92.01278
},{
x:-18.214286,y:-88.798495
},{
x:-11.964285,y:-87.459208
},{
x:-7.321429,y:-86.119923
},{
x:-3.303571,y:-84.155637
}],innerVertices:[]
},init:function(b,c,d){
this.outterVertices=JSON.parse(JSON.stringify(this.baseLayout.outterVertices));
this.innerVertices=JSON.parse(JSON.stringify(this.baseLayout.innerVertices));
this.baseLayout.center=
{
x:ig.system.width/2,y:ig.system.height/2
};
var e=new PolygonArea(this.baseLayout.outterVertices,this.innerVertices);
this.baseLayout.area=e.fnGetArea();
this.dimension={
width:this.baseLayout.image.width,height:this.baseLayout.image.height,center:{
x:0,y:0
}
};
this.parent(b,c,d)
}
})
});
ig.baked=!0;

ig.module("game.entities.shapes.food-r").requires("game.entities.shapes.shape").defines(function(){
EntityFoodR=EntityShape.extend({
name:"FoodR",baseLayout:{
image:new ig.Image("media/graphics/game/food/r.png"),outterVertices:[{
x:1.428571,y:-145.67351
},{
x:29.910714,y:-145.58421
},{
x:53.75,y:-142.36992
},{
x:77.410714,y:-137.36992
},{
x:101.16071,y:-130.31635
},{
x:117.5,y:-123.35206
},{
x:127.23214,y:-118.53064
},{
x:136.07143,y:-113.17349
},{
x:143.75,y:-107.90564
},{
x:151.33929,y:-101.56635
},{
x:158.39286,y:-94.244921
},
{
x:161.875,y:-89.334207
},{
x:165.53571,y:-82.369921
},{
x:168.48214,y:-74.423493
},{
x:169.46429,y:-69.06635
},{
x:170.26786,y:-54.155635
},{
x:170.26786,y:-45.94135
},{
x:169.10714,y:-37.548492
},{
x:167.14286,y:-30.31635
},{
x:163.03571,y:-22.905635
},{
x:160,y:-17.905635
},{
x:158.03571,y:-16.030635
},{
x:159.91071,y:-13.798492
},{
x:163.39286,y:-7.459207
},{
x:164.46429,y:-3.173492
},{
x:164.46429,y:4.415793
},{
x:166.25,y:9.772936
},{
x:167.32143,y:16.112222
},{
x:168.03571,y:23.880079
},{
x:168.39286,y:25.219365
},{
x:173.75,y:29.326508
},
{
x:176.25,y:34.326508
},{
x:177.41071,y:40.219365
},{
x:177.41071,y:47.630079
},{
x:176.78571,y:50.040794
},{
x:176.51786,y:51.647936
},{
x:175.17857,y:54.415794
},{
x:173.125,y:56.201508
},{
x:170.44643,y:59.862222
},{
x:170.44643,y:64.147936
},{
x:169.91071,y:67.808651
},{
x:168.75,y:70.040794
},{
x:167.05357,y:72.005079
},{
x:165.35714,y:79.058651
},{
x:163.39286,y:84.415794
},{
x:160.71429,y:90.219365
},{
x:157.67857,y:95.397936
},{
x:153.30357,y:101.20151
},{
x:147.41071,y:107.36222
},{
x:140.80357,y:113.07651
},{
x:132.85714,y:118.70151
},
{
x:124.375,y:123.34437
},{
x:113.39286,y:128.25508
},{
x:102.76786,y:132.36222
},{
x:89.375,y:136.20151
},{
x:76.517857,y:139.32651
},{
x:65.892857,y:141.46937
},{
x:53.035714,y:143.34437
},{
x:40.982143,y:144.50508
},{
x:24.910714,y:145.39794
},{
x:-0.267857,y:145.39794
},{
x:-12.142857,y:145.21937
},{
x:-24.464286,y:144.14794
},{
x:-38.660714,y:142.18365
},{
x:-54.821429,y:139.50508
},{
x:-70.535714,y:135.93365
},{
x:-88.392857,y:130.93365
},{
x:-104.19643,y:124.86222
},{
x:-118.03571,y:118.43365
},{
x:-128.03571,y:112.80865
},{
x:-136.33929,
y:107.27294
},{
x:-144.375,y:100.84437
},{
x:-152.85714,y:92.183651
},{
x:-158.48214,y:85.308651
},{
x:-161.78571,y:79.862222
},{
x:-163.75,y:70.844365
},{
x:-165.35714,y:65.219365
},{
x:-168.39286,y:59.415794
},{
x:-171.16071,y:56.022936
},{
x:-175.89286,y:52.272936
},{
x:-177.14286,y:48.344365
},{
x:-177.14286,y:43.344365
},{
x:-175.89286,y:39.683651
},{
x:-173.75,y:35.397936
},{
x:-170.35714,y:30.755079
},{
x:-166.51786,y:25.933651
},{
x:-163.83929,y:22.719365
},{
x:-163.83929,y:18.344365
},{
x:-162.85714,y:13.165793
},{
x:-160.53571,
y:5.576508
},{
x:-158.03571,y:-1.566349
},{
x:-155.89286,y:-5.852064
},{
x:-153.125,y:-9.869921
},{
x:-149.10714,y:-13.887778
},{
x:-145.89286,y:-16.655635
},{
x:-145.53571,y:-17.548492
},{
x:-147.05357,y:-19.780635
},{
x:-150.98214,y:-27.012778
},{
x:-154.64286,y:-35.852064
},{
x:-157.23214,y:-44.423492
},{
x:-159.46429,y:-55.137778
},{
x:-159.46429,y:-68.084207
},{
x:-157.85714,y:-75.048493
},{
x:-154.82143,y:-82.637778
},{
x:-151.16071,y:-89.244921
},{
x:-145,y:-97.19135
},{
x:-136.78571,y:-105.04849
},{
x:-127.67857,y:-112.10206
},
{
x:-117.67857,y:-118.26278
},{
x:-105.71429,y:-124.24492
},{
x:-93.571429,y:-129.33421
},{
x:-84.910715,y:-132.54849
},{
x:-71.339286,y:-136.56635
},{
x:-58.035714,y:-139.78064
},{
x:-40.714286,y:-142.63778
},{
x:-27.5,y:-144.60206
},{
x:-10.178571,y:-145.49492
}],innerVertices:[]
},init:function(b,c,d){
this.outterVertices=JSON.parse(JSON.stringify(this.baseLayout.outterVertices));
this.innerVertices=JSON.parse(JSON.stringify(this.baseLayout.innerVertices));
this.baseLayout.center={
x:ig.system.width/2,y:ig.system.height/
2
};
var e=new PolygonArea(this.baseLayout.outterVertices,this.innerVertices);
this.baseLayout.area=e.fnGetArea();
this.dimension={
width:this.baseLayout.image.width,height:this.baseLayout.image.height,center:{
x:0,y:0
}
};
this.parent(b,c,d)
}
})
});
ig.baked=!0;

ig.module("game.entities.shapes.food-s").requires("game.entities.shapes.shape").defines(function(){
EntityFoodS=EntityShape.extend({
name:"FoodS",baseLayout:{
image:new ig.Image("media/graphics/game/food/s.png"),outterVertices:[{
x:85.044643,y:-107.05744
},{
x:87.589286,y:-106.87887
},{
x:91.696429,y:-104.69137
},{
x:94.776786,y:-101.78958
},{
x:97.321429,y:-98.396727
},{
x:98.660715,y:-94.959227
},{
x:99.375,y:-88.352085
},{
x:99.776786,y:-82.905656
},{
x:99.776786,y:-75.673513
},{
x:100.71429,y:-68.575299
},{
x:101.16071,
y:-62.727085
},{
x:101.47321,y:-58.709227
},{
x:101.83036,y:-56.56637
},{
x:102.72321,y:-54.334227
},{
x:103.97321,y:-51.387799
},{
x:105.89286,y:-48.709227
},{
x:108.03571,y:-46.387799
},{
x:110.44643,y:-44.646727
},{
x:111.74107,y:-43.887799
},{
x:113.61607,y:-42.593156
},{
x:115.9375,y:-39.69137
},{
x:117.90179,y:-36.477084
},{
x:118.57143,y:-33.843156
},{
x:119.41964,y:-30.048513
},{
x:119.41964,y:-25.093156
},{
x:119.0625,y:-19.557442
},{
x:117.63393,y:-8.530656
},{
x:115.75893,y:0.219344
},{
x:114.82143,y:4.772916
},{
x:112.8125,
y:11.960416
},{
x:110.84821,y:18.031844
},{
x:107.67857,y:25.978273
},{
x:104.50893,y:33.388987
},{
x:100.58036,y:40.710416
},{
x:96.517857,y:47.451487
},{
x:91.160715,y:55.040773
},{
x:86.5625,y:60.888987
},{
x:80.803572,y:66.87113
},{
x:74.330357,y:72.80863
},{
x:67.5,y:77.942559
},{
x:61.071429,y:81.87113
},{
x:53.482143,y:85.844345
},{
x:47.455357,y:88.924702
},{
x:40.982143,y:91.915773
},{
x:31.696429,y:95.978273
},{
x:23.035714,y:98.835416
},{
x:12.366071,y:102.00506
},{
x:-0.9375,y:104.90684
},{
x:-13.035714,y:106.38006
},{
x:-21.205357,
y:106.91577
},{
x:-31.607143,y:106.91577
},{
x:-41.205357,y:106.06756
},{
x:-49.0625,y:104.50506
},{
x:-56.428572,y:102.63006
},{
x:-65.133929,y:98.612202
},{
x:-72.053572,y:94.505059
},{
x:-78.660715,y:89.68363
},{
x:-86.607143,y:83.567559
},{
x:-92.410715,y:78.969344
},{
x:-100.71429,y:72.674702
},{
x:-107.85714,y:67.49613
},{
x:-114.10714,y:63.344344
},{
x:-116.83036,y:61.915773
},{
x:-119.28571,y:59.638987
},{
x:-119.82143,y:56.826487
},{
x:-118.70536,y:53.344344
},{
x:-116.16071,y:51.156844
},{
x:-111.42857,y:49.505059
},{
x:-107.36607,
y:49.37113
},{
x:-99.553572,y:49.68363
},{
x:-91.875,y:51.156844
},{
x:-82.5,y:53.165773
},{
x:-76.160715,y:53.969344
},{
x:-68.035715,y:54.37113
},{
x:-58.035714,y:54.37113
},{
x:-46.741072,y:53.567559
},{
x:-34.866072,y:52.540773
},{
x:-23.348214,y:50.30863
},{
x:-15.089286,y:48.344344
},{
x:-9.196429,y:46.335416
},{
x:0.133929,y:42.451487
},{
x:6.785714,y:38.522916
},{
x:14.642857,y:33.299701
},{
x:22.098214,y:27.49613
},{
x:28.526786,y:21.469344
},{
x:34.732143,y:14.37113
},{
x:38.660714,y:9.147916
},{
x:42.544643,y:1.781844
},{
x:45.491072,
y:-6.298513
},{
x:47.8125,y:-14.200299
},{
x:50.089286,y:-27.593156
},{
x:51.026786,y:-32.593156
},{
x:53.258929,y:-38.664584
},{
x:55.3125,y:-43.307442
},{
x:58.660714,y:-47.057442
},{
x:61.785714,y:-49.959227
},{
x:65.446429,y:-51.477084
},{
x:71.026786,y:-52.682442
},{
x:76.25,y:-54.244942
},{
x:80.089286,y:-56.744942
},{
x:82.276786,y:-59.423513
},{
x:84.017857,y:-66.968156
},{
x:85.446429,y:-76.655656
},{
x:86.071429,y:-80.31637
},{
x:85.401786,y:-84.06637
},{
x:84.866072,y:-87.459227
},{
x:82.8125,y:-90.494942
},{
x:80.133929,y:-92.414585
},
{
x:77.991072,y:-95.673513
},{
x:77.366072,y:-99.423513
},{
x:78.258929,y:-102.6378
},{
x:79.866072,y:-105.58423
},{
x:82.366072,y:-106.92351
}],innerVertices:[]
},init:function(b,c,d){
this.outterVertices=JSON.parse(JSON.stringify(this.baseLayout.outterVertices));
this.innerVertices=JSON.parse(JSON.stringify(this.baseLayout.innerVertices));
this.baseLayout.center={
x:ig.system.width/2,y:ig.system.height/2
};
var e=new PolygonArea(this.baseLayout.outterVertices,this.innerVertices);
this.baseLayout.area=e.fnGetArea();

this.dimension={
width:this.baseLayout.image.width,height:this.baseLayout.image.height,center:{
x:0,y:0
}
};
this.parent(b,c,d)
}
})
});
ig.baked=!0;

ig.module("game.entities.shapes.food-t").requires("game.entities.shapes.shape").defines(function(){
EntityFoodT=EntityShape.extend({
name:"FoodT",baseLayout:{
image:new ig.Image("media/graphics/game/food/t.png"),outterVertices:[{
x:-1.830901,y:-143.84782
},{
x:2.209709,y:-143.84782
},{
x:4.356283,y:-142.14318
},{
x:7.576144,y:-104.83067
},{
x:14.962885,y:-104.07306
},{
x:21.592011,y:-102.11589
},{
x:27.589791,y:-98.643489
},{
x:33.335034,y:-94.602878
},{
x:38.259528,y:-89.804654
},{
x:43.057752,y:-83.680604
},{
x:46.277614,
y:-78.692976
},{
x:50.002551,y:-70.738024
},{
x:52.21226,y:-64.677109
},{
x:54.358834,y:-54.891256
},{
x:55.368987,y:-47.315112
},{
x:57.073619,y:-38.034336
},{
x:59.030789,y:-30.205654
},{
x:62.124382,y:-21.619357
},{
x:66.228126,y:-12.591118
},{
x:71.15262,y:-1.668844
},{
x:76.013979,y:7.043722
},{
x:79.802051,y:13.862251
},{
x:84.852814,y:21.817203
},{
x:89.019693,y:28.951405
},{
x:93.186573,y:37.348298
},{
x:96.280165,y:45.366384
},{
x:99.121219,y:54.457757
},{
x:101.20466,y:64.685551
},{
x:101.20466,y:90.886383
},{
x:100.06824,y:96.315953
},
{
x:97.100914,y:106.10181
},{
x:94.007321,y:114.05676
},{
x:90.976864,y:120.24394
},{
x:86.431177,y:127.88322
},{
x:80.812204,y:135.5225
},{
x:73.678001,y:142.02536
},{
x:67.680221,y:147.20239
},{
x:61.871844,y:151.30613
},{
x:54.86391,y:155.28361
},{
x:47.666573,y:158.44033
},{
x:38.638335,y:161.40766
},{
x:29.673231,y:163.23856
},{
x:20.455589,y:165.38513
},{
x:-22.286491,y:165.38513
},{
x:-36.239223,y:162.10214
},{
x:-47.161497,y:159.26108
},{
x:-57.263023,y:154.21032
},{
x:-67.048875,y:148.02314
},{
x:-74.119943,y:142.40416
},{
x:-82.390567,
y:134.0704
},{
x:-88.325213,y:125.86292
},{
x:-93.439111,y:116.70841
},{
x:-98.174201,y:105.02852
},{
x:-100.19451,y:97.262971
},{
x:-101.33093,y:91.012652
},{
x:-102.40421,y:79.269629
},{
x:-102.40421,y:70.557063
},{
x:-101.20466,y:59.003443
},{
x:-98.174201,y:48.081169
},{
x:-95.270012,y:39.873679
},{
x:-88.198944,y:25.984082
},{
x:-81.632953,y:14.998673
},{
x:-77.908015,y:9.064027
},{
x:-73.867405,y:1.86669
},{
x:-69.258584,y:-7.919163
},{
x:-64.902301,y:-17.326209
},{
x:-62.061247,y:-24.397276
},{
x:-59.914673,y:-30.521326
},{
x:-57.831233,
y:-39.233892
},{
x:-55.937197,y:-50.34557
},{
x:-54.232565,y:-59.373808
},{
x:-52.022856,y:-66.949952
},{
x:-49.181802,y:-75.283711
},{
x:-45.078057,y:-82.607317
},{
x:-40.721775,y:-88.983905
},{
x:-35.165936,y:-93.782129
},{
x:-32.514285,y:-95.991838
},{
x:-30.620249,y:-96.560049
},{
x:-30.809653,y:-97.317663
},{
x:-36.239223,y:-98.832892
},{
x:-39.143411,y:-100.47439
},{
x:-39.648487,y:-103.63112
},{
x:-45.014923,y:-107.48232
},{
x:-50.8233,y:-112.46995
},{
x:-55.368987,y:-119.98296
},{
x:-58.083771,y:-127.24343
},{
x:-58.083771,
y:-129.57941
},{
x:-56.442274,y:-131.91539
},{
x:-54.737641,y:-132.35733
},{
x:-57.704964,y:-139.99661
},{
x:-59.093924,y:-147.44648
},{
x:-60.29348,y:-155.27517
},{
x:-60.29348,y:-161.77802
},{
x:-59.030789,y:-165.25042
},{
x:-49.308071,y:-165.25042
},{
x:-39.901026,y:-162.0937
},{
x:-32.703689,y:-159.12637
},{
x:-28.158002,y:-156.28532
},{
x:-27.400388,y:-156.60099
},{
x:-26.516504,y:-158.36876
},{
x:-23.170374,y:-158.36876
},{
x:-15.278557,y:-153.63367
},{
x:-10.796005,y:-149.46679
},{
x:-6.12405,y:-144.41603
},{
x:-4.608821,y:-141.70124
},
{
x:-3.661803,y:-143.40587
}],innerVertices:[]
},init:function(b,c,d){
this.outterVertices=JSON.parse(JSON.stringify(this.baseLayout.outterVertices));
this.innerVertices=JSON.parse(JSON.stringify(this.baseLayout.innerVertices));
this.baseLayout.center={
x:ig.system.width/2,y:ig.system.height/2
};
var e=new PolygonArea(this.baseLayout.outterVertices,this.innerVertices);
this.baseLayout.area=e.fnGetArea();
this.dimension={
width:this.baseLayout.image.width,height:this.baseLayout.image.height,center:{
x:0,y:0
}
};

this.parent(b,c,d)
}
})
});
ig.baked=!0;

ig.module("game.entities.shapes.food-u").requires("game.entities.shapes.shape").defines(function(){
EntityFoodU=EntityShape.extend({
name:"FoodU",baseLayout:{
image:new ig.Image("media/graphics/game/food/u.png"),outterVertices:[{
x:-150.58035,y:-134.69137
},{
x:-148.57143,y:-137.68244
},{
x:-147.00893,y:-137.99494
},{
x:-144.95536,y:-137.3253
},{
x:-143.61607,y:-134.78066
},{
x:-141.69643,y:-130.58423
},{
x:-138.39286,y:-123.53066
},{
x:-133.70536,y:-114.91458
},{
x:-128.83929,y:-106.74494
},{
x:-123.66071,y:-98.619942
},
{
x:-117.85714,y:-90.137799
},{
x:-112.58929,y:-82.771727
},{
x:-109.55357,y:-78.352085
},{
x:-104.6875,y:-72.236013
},{
x:-100.80357,y:-67.369942
},{
x:-99.821429,y:-66.387799
},{
x:-99.776789,y:-69.602085
},{
x:-99.776789,y:-87.146727
},{
x:-98.437503,y:-96.343156
},{
x:-96.473218,y:-105.62887
},{
x:-93.437503,y:-115.85208
},{
x:-90.491075,y:-123.39673
},{
x:-88.616075,y:-127.54851
},{
x:-86.294646,y:-129.2003
},{
x:-83.794646,y:-129.2003
},{
x:-82.45536,y:-128.2628
},{
x:-81.339289,y:-125.71816
},{
x:-79.553575,y:-112.10208
},{
x:-77.723218,
y:-101.25387
},{
x:-75.625003,y:-91.968156
},{
x:-73.794646,y:-84.869942
},{
x:-71.651789,y:-78.084227
},{
x:-69.64286,y:-72.548513
},{
x:-67.76786,y:-67.593156
},{
x:-64.64286,y:-61.477085
},{
x:-63.258932,y:-58.977085
},{
x:-62.232146,y:-58.843156
},{
x:-59.64286,y:-64.244942
},{
x:-55.446432,y:-70.405656
},{
x:-51.651789,y:-75.00387
},{
x:-48.303575,y:-78.396727
},{
x:-43.660717,y:-82.50387
},{
x:-39.508932,y:-85.584227
},{
x:-34.464289,y:-88.664585
},{
x:-31.026789,y:-90.227085
},{
x:-30.714289,y:-93.307442
},{
x:-28.839289,y:-96.432442
},
{
x:-26.919646,y:-99.200299
},{
x:-23.169646,y:-101.65566
},{
x:-15.312503,y:-106.3878
},{
x:-7.633932,y:-110.58423
},{
x:-0.803574,y:-113.5753
},{
x:7.276783,y:-116.52173
},{
x:13.928568,y:-118.53066
},{
x:19.017854,y:-119.78066
},{
x:22.723211,y:-119.78066
},{
x:24.151783,y:-120.80744
},{
x:25.758926,y:-122.77173
},{
x:28.035711,y:-124.42351
},{
x:33.258926,y:-126.43244
},{
x:40.312497,y:-128.44137
},{
x:45.446426,y:-129.64673
},{
x:51.91964,y:-130.4503
},{
x:60.223211,y:-131.16458
},{
x:65.223211,y:-131.16458
},{
x:72.85714,y:-130.62887
},
{
x:74.017854,y:-130.40566
},{
x:75.714283,y:-131.43244
},{
x:79.062497,y:-132.54851
},{
x:86.339283,y:-133.35208
},{
x:92.946426,y:-133.35208
},{
x:101.60714,y:-132.59316
},{
x:110.3125,y:-130.62887
},{
x:117.14286,y:-128.53066
},{
x:122.76786,y:-126.29851
},{
x:124.19643,y:-125.85208
},{
x:126.38393,y:-126.56637
},{
x:129.82143,y:-126.92351
},{
x:136.29464,y:-126.92351
},{
x:142.72321,y:-125.49494
},{
x:147.99107,y:-123.39673
},{
x:153.83929,y:-120.40566
},{
x:158.48214,y:-117.54851
},{
x:161.65179,y:-115.27173
},{
x:164.77679,y:-114.55744
},
{
x:171.42857,y:-111.56637
},{
x:175.84821,y:-108.70923
},{
x:181.78571,y:-103.5753
},{
x:186.60714,y:-98.44137
},{
x:192.54464,y:-91.25387
},{
x:196.47321,y:-85.94137
},{
x:197.1875,y:-84.155656
},{
x:199.50893,y:-82.459227
},{
x:203.4375,y:-77.994942
},{
x:206.33929,y:-74.468156
},{
x:209.24107,y:-70.539585
},{
x:212.67857,y:-65.271727
},{
x:216.51786,y:-58.664585
},{
x:219.33036,y:-52.682442
},{
x:222.54464,y:-44.959227
},{
x:225.22321,y:-35.584227
},{
x:227.36607,y:-26.432442
},{
x:228.61607,y:-16.744942
},{
x:228.61607,y:12.942559
},
{
x:227.63393,y:25.442559
},{
x:225.58036,y:36.513987
},{
x:223.39286,y:43.612202
},{
x:220.44643,y:51.513987
},{
x:216.42857,y:59.505059
},{
x:213.52679,y:65.62113
},{
x:209.33036,y:71.826487
},{
x:203.34821,y:79.192559
},{
x:198.75,y:83.924702
},{
x:195.84821,y:86.513987
},{
x:193.34821,y:90.62113
},{
x:188.16964,y:97.272916
},{
x:181.96429,y:103.88006
},{
x:176.78571,y:108.52292
},{
x:170.40179,y:112.63006
},{
x:166.38393,y:114.8622
},{
x:161.16071,y:116.1122
},{
x:155.84821,y:119.99613
},{
x:148.75,y:123.96934
},{
x:142.8125,y:126.38006
},
{
x:136.42857,y:127.71934
},{
x:127.45536,y:127.78634
},{
x:123.92857,y:126.73723
},{
x:122.05357,y:127.45152
},{
x:112.76786,y:130.62116
},{
x:104.19643,y:132.8533
},{
x:97.053569,y:133.88009
},{
x:90.66964,y:134.14795
},{
x:86.339283,y:134.14795
},{
x:80.580354,y:133.74616
},{
x:75.937497,y:132.5408
},{
x:73.258926,y:131.15687
},{
x:69.776783,y:131.82652
},{
x:62.366069,y:132.2283
},{
x:53.79464,y:131.73723
},{
x:44.553569,y:130.53187
},{
x:36.964283,y:128.56759
},{
x:30.758926,y:126.42473
},{
x:27.723211,y:125.21937
},{
x:25.04464,
y:122.8533
},{
x:23.437497,y:121.15687
},{
x:17.901783,y:120.39795
},{
x:9.910711,y:118.43366
},{
x:1.651783,y:115.6658
},{
x:-7.857146,y:111.38009
},{
x:-17.053574,y:106.51402
},{
x:-24.95536,y:101.38009
},{
x:-28.39286,y:98.522946
},{
x:-30.58036,y:93.701517
},{
x:-30.982146,y:91.112232
},{
x:-37.589289,y:87.406875
},{
x:-44.95536,y:82.094375
},{
x:-51.919646,y:75.085446
},{
x:-56.562503,y:69.415803
},{
x:-60.58036,y:63.165803
},{
x:-62.5,y:59.37113
},{
x:-63.080357,y:59.013987
},{
x:-65.580357,y:63.924702
},{
x:-69.107143,y:71.335416
},
{
x:-71.964286,y:79.326487
},{
x:-73.883929,y:86.112202
},{
x:-75.848215,y:93.835416
},{
x:-77.1875,y:99.237202
},{
x:-78.839286,y:107.9872
},{
x:-80.089286,y:115.44256
},{
x:-81.25,y:123.25506
},{
x:-81.607143,y:127.49613
},{
x:-83.616072,y:129.81756
},{
x:-86.607143,y:129.81756
},{
x:-89.330357,y:126.69256
},{
x:-93.571429,y:116.33542
},{
x:-96.830357,y:105.53184
},{
x:-98.75,y:96.24613
},{
x:-99.821429,y:85.978273
},{
x:-99.821429,y:67.005059
},{
x:-102.63393,y:70.442559
},{
x:-106.96429,y:75.665773
},{
x:-111.96429,y:82.138987
},
{
x:-116.42857,y:88.43363
},{
x:-121.91964,y:96.55863
},{
x:-126.5625,y:103.83542
},{
x:-131.11607,y:111.20149
},{
x:-134.73214,y:117.76399
},{
x:-138.92857,y:125.71042
},{
x:-142.09821,y:131.91577
},{
x:-144.01786,y:136.51399
},{
x:-145.35714,y:138.03184
},{
x:-148.75,y:138.03184
},{
x:-150.53571,y:134.68363
},{
x:-150.84821,y:131.87113
},{
x:-150.84821,y:118.47827
},{
x:-149.55357,y:106.64792
},{
x:-147.54464,y:93.701487
},{
x:-145.44643,y:85.174702
},{
x:-142.45536,y:75.62113
},{
x:-140.22321,y:69.862202
},{
x:-138.16964,y:65.576487
},
{
x:-138.16964,y:65.040773
},{
x:-139.15179,y:65.531844
},{
x:-148.30357,y:71.55863
},{
x:-160.22321,y:78.210416
},{
x:-170.17857,y:82.719345
},{
x:-180.71429,y:87.406845
},{
x:-191.02679,y:91.022916
},{
x:-203.75,y:94.549702
},{
x:-212.63393,y:96.737202
},{
x:-222.45536,y:98.701487
},{
x:-226.47322,y:98.701487
},{
x:-229.01786,y:97.18363
},{
x:-229.91072,y:95.085416
},{
x:-227.32143,y:89.460416
},{
x:-222.45536,y:80.978273
},{
x:-218.16964,y:74.460416
},{
x:-211.51786,y:66.067559
},{
x:-203.48214,y:57.18363
},{
x:-196.5625,y:50.30863
},
{
x:-189.73214,y:44.37113
},{
x:-182.1875,y:38.388987
},{
x:-174.86607,y:33.344344
},{
x:-166.65179,y:28.522916
},{
x:-164.6875,y:27.228273
},{
x:-166.02679,y:26.781844
},{
x:-175.44643,y:24.772916
},{
x:-182.54464,y:22.406844
},{
x:-190.625,y:19.460416
},{
x:-200.04464,y:15.487201
},{
x:-207.1875,y:11.737201
},{
x:-214.01786,y:8.612201
},{
x:-220.53571,y:4.906844
},{
x:-222.8125,y:2.362201
},{
x:-223.03571,y:0.487201
},{
x:-221.875,y:-1.744942
},{
x:-216.29464,y:-4.869942
},{
x:-205.80357,y:-9.780656
},{
x:-197.45536,y:-13.486013
},
{
x:-188.97321,y:-16.611013
},{
x:-180.3125,y:-19.468156
},{
x:-170.40179,y:-22.414584
},{
x:-162.36607,y:-24.244942
},{
x:-161.20536,y:-24.914584
},{
x:-163.57143,y:-25.852084
},{
x:-172.58929,y:-31.209227
},{
x:-181.65179,y:-37.325299
},{
x:-190.13393,y:-43.843156
},{
x:-197.90179,y:-50.807442
},{
x:-205.66964,y:-58.798513
},{
x:-212.41071,y:-66.655656
},{
x:-217.63393,y:-73.486013
},{
x:-224.15179,y:-83.307442
},{
x:-228.39286,y:-91.075299
},{
x:-229.46429,y:-95.673513
},{
x:-228.48214,y:-97.727085
},{
x:-225.75893,y:-98.486013
},
{
x:-219.41964,y:-97.414585
},{
x:-205.80357,y:-94.602085
},{
x:-192.09821,y:-90.584227
},{
x:-185.625,y:-88.44137
},{
x:-176.5625,y:-84.825299
},{
x:-167.41071,y:-80.718156
},{
x:-156.83036,y:-75.450299
},{
x:-146.07143,y:-69.557442
},{
x:-141.02679,y:-66.521727
},{
x:-137.8125,y:-63.887799
},{
x:-141.5625,y:-72.369942
},{
x:-144.77679,y:-82.994942
},{
x:-148.48214,y:-98.039585
},{
x:-150.22322,y:-111.03066
},{
x:-150.98214,y:-117.99494
},{
x:-151.02674,y:-126.7003
}],innerVertices:[]
},init:function(b,c,d){
this.outterVertices=
JSON.parse(JSON.stringify(this.baseLayout.outterVertices));
this.innerVertices=JSON.parse(JSON.stringify(this.baseLayout.innerVertices));
this.baseLayout.center={
x:ig.system.width/2,y:ig.system.height/2
};
var e=new PolygonArea(this.baseLayout.outterVertices,this.innerVertices);
this.baseLayout.area=e.fnGetArea();
this.dimension={
width:this.baseLayout.image.width,height:this.baseLayout.image.height,center:{
x:0,y:0
}
};
this.parent(b,c,d)
}
})
});
ig.baked=!0;

ig.module("game.entities.shapes.food-v").requires("game.entities.shapes.shape").defines(function(){
EntityFoodV=EntityShape.extend({
name:"FoodV",baseLayout:{
image:new ig.Image("media/graphics/game/food/v.png"),outterVertices:[{
x:1.428571,y:-73.75387
},{
x:15.178571,y:-72.637799
},{
x:25.669643,y:-69.69137
},{
x:32.857143,y:-66.521727
},{
x:37.589286,y:-63.709227
},{
x:44.598214,y:-58.486013
},{
x:48.75,y:-54.512799
},{
x:54.642857,y:-47.50387
},{
x:60.982143,y:-38.709227
},{
x:66.517857,y:-29.602084
},{
x:70.580357,y:-21.968156
},
{
x:74.776786,y:-13.575299
},{
x:77.455357,y:-7.50387
},{
x:77.946429,y:-2.682442
},{
x:77.678572,y:3.522916
},{
x:75.491072,y:7.406844
},{
x:72.410715,y:11.067559
},{
x:67.5,y:15.576487
},{
x:62.276786,y:18.567559
},{
x:57.589286,y:20.755059
},{
x:51.830357,y:22.630059
},{
x:45,y:24.638987
},{
x:40.357143,y:25.755059
},{
x:34.776786,y:26.603273
},{
x:27.142857,y:27.138987
},{
x:26.875,y:27.987201
},{
x:28.4375,y:33.74613
},{
x:29.553572,y:38.924702
},{
x:31.294643,y:48.255059
},{
x:33.348214,y:57.406844
},{
x:33.75,y:60.085416
},{
x:33.526786,
y:62.540773
},{
x:29.241072,y:65.755059
},{
x:24.285714,y:67.674702
},{
x:20.267857,y:69.594344
},{
x:13.705357,y:71.603273
},{
x:11.026786,y:72.630059
},{
x:2.589286,y:73.701487
},{
x:-11.696429,y:73.701487
},{
x:-19.642857,y:72.763987
},{
x:-22.410714,y:71.424702
},{
x:-26.651786,y:70.755059
},{
x:-35.089286,y:67.585416
},{
x:-37.901786,y:66.380059
},{
x:-39.821429,y:64.326487
},{
x:-39.821429,y:58.165773
},{
x:-38.705357,y:50.844344
},{
x:-36.964286,y:39.99613
},{
x:-35.803572,y:32.942559
},{
x:-34.955357,y:26.781844
},{
x:-35.044647,
y:25.888987
},{
x:-39.687504,y:25.755059
},{
x:-47.58929,y:23.701487
},{
x:-54.330361,y:21.737201
},{
x:-61.428576,y:18.612201
},{
x:-67.187504,y:15.531844
},{
x:-73.303576,y:10.219344
},{
x:-77.678576,y:4.147916
},{
x:-78.83929,y:-1.119942
},{
x:-78.83929,y:-5.584227
},{
x:-77.58929,y:-9.602084
},{
x:-74.553576,y:-15.494942
},{
x:-68.616076,y:-26.25387
},{
x:-61.562504,y:-37.369942
},{
x:-53.437504,y:-48.352084
},{
x:-44.46429,y:-57.637799
},{
x:-36.96429,y:-63.664585
},{
x:-29.196433,y:-67.682442
},{
x:-21.517861,y:-70.539585
},{
x:-13.392861,
y:-72.593156
},{
x:-4.553575,y:-73.664585
}],innerVertices:[]
},init:function(b,c,d){
this.outterVertices=JSON.parse(JSON.stringify(this.baseLayout.outterVertices));
this.innerVertices=JSON.parse(JSON.stringify(this.baseLayout.innerVertices));
this.baseLayout.center={
x:ig.system.width/2,y:ig.system.height/2
};
var e=new PolygonArea(this.baseLayout.outterVertices,this.innerVertices);
this.baseLayout.area=e.fnGetArea();
this.dimension={
width:this.baseLayout.image.width,height:this.baseLayout.image.height,center:{
x:0,
y:0
}
};
this.parent(b,c,d)
}
})
});
ig.baked=!0;

ig.module("game.entities.shapes.food-w").requires("game.entities.shapes.shape").defines(function(){
EntityFoodW=EntityShape.extend({
name:"FoodW",baseLayout:{
image:new ig.Image("media/graphics/game/food/w.png"),outterVertices:[{
x:-117.3671,y:-169.92238
},{
x:-102.84616,y:-170.61686
},{
x:-88.325213,y:-170.11178
},{
x:-77.27667,y:-167.96521
},{
x:-64.712898,y:-163.98773
},{
x:-53.980027,y:-158.87383
},{
x:-47.414035,y:-154.83322
},{
x:-35.102801,y:-145.29991
},{
x:-27.337253,y:-138.10257
},{
x:-21.086934,y:-131.59972
},
{
x:-15.089154,y:-123.20282
},{
x:-13.763328,y:-123.07655
},{
x:-5.113897,y:-130.90524
},{
x:3.093592,y:-135.956
},{
x:11.806158,y:-140.18601
},{
x:22.41276,y:-143.0902
},{
x:30.999056,y:-143.84782
},{
x:41.668793,y:-142.9008
},{
x:52.464798,y:-139.93347
},{
x:63.955283,y:-134.88271
},{
x:77.150401,y:-127.1803
},{
x:88.704021,y:-118.97281
},{
x:100.69958,y:-109.25009
},{
x:114.27351,y:-97.12826
},{
x:129.17326,y:-82.165375
},{
x:138.83284,y:-71.685042
},{
x:147.54541,y:-60.952172
},{
x:148.30302,y:-59.247539
},{
x:151.83855,y:-57.1641
},
{
x:154.80588,y:-56.848427
},{
x:170.2107,y:-56.848427
},{
x:173.4937,y:-56.153947
},{
x:174.25131,y:-53.565431
},{
x:173.74624,y:-51.166319
},{
x:179.87029,y:-51.229449
},{
x:188.33032,y:-48.956606
},{
x:193.19167,y:-46.115552
},{
x:197.48482,y:-40.93852
},{
x:199.6314,y:-36.014027
},{
x:199.6314,y:-30.016246
},{
x:198.74751,y:-29.006093
},{
x:196.72721,y:-23.134582
},{
x:194.64377,y:-20.546066
},{
x:191.67645,y:-18.083819
},{
x:189.15106,y:-17.515608
},{
x:188.89853,y:-14.990227
},{
x:186.81509,y:-9.055581
},{
x:183.15328,y:-4.44676
},
{
x:178.48133,y:-1.921378
},{
x:174.63012,y:-1.479436
},{
x:169.76876,y:-1.921378
},{
x:163.96039,y:-4.825567
},{
x:157.7732,y:-9.623791
},{
x:154.74274,y:-13.096191
},{
x:152.15423,y:-12.086038
},{
x:150.70213,y:-12.401711
},{
x:144.26241,y:-18.841433
},{
x:139.90613,y:-25.659963
},{
x:138.32776,y:-29.006093
},{
x:136.05492,y:-30.836995
},{
x:132.70879,y:-32.478493
},{
x:127.91057,y:-33.930587
},{
x:118.30357,y:-36.119937
},{
x:102.85714,y:-39.155651
},{
x:95.178572,y:-40.941366
},{
x:96.25,y:-38.97708
},{
x:100,y:-28.262794
},{
x:101.07143,
y:-22.459223
},{
x:101.16073,y:-19.869937
},{
x:101.16073,y:-10.584223
},{
x:99.464306,y:-3.084223
},{
x:97.321449,y:0.755063
},{
x:99.464306,y:4.862206
},{
x:100.35716,y:9.14792
},{
x:101.16073,y:14.415777
},{
x:101.16073,y:20.844349
},{
x:100.44645,y:26.915777
},{
x:98.660735,y:33.880063
},{
x:96.339306,y:39.14792
},{
x:95.089306,y:41.380063
},{
x:101.07145,y:39.951492
},{
x:112.05359,y:37.808635
},{
x:120.80359,y:36.112206
},{
x:129.64288,y:34.14792
},{
x:132.05359,y:33.52292
},{
x:137.05359,y:30.933635
},{
x:143.66073,y:20.576492
},
{
x:148.75002,y:13.969349
},{
x:151.07145,y:12.808635
},{
x:153.48216,y:12.808635
},{
x:154.01788,y:13.880063
},{
x:157.14288,y:10.130063
},{
x:162.41073,y:5.844349
},{
x:171.60716,y:2.094349
},{
x:174.55359,y:1.64792
},{
x:180.35716,y:2.540777
},{
x:183.57145,y:4.862206
},{
x:186.51788,y:8.433634
},{
x:188.75002,y:13.701492
},{
x:189.01788,y:17.89792
},{
x:190.08931,y:18.612206
},{
x:192.50002,y:19.237206
},{
x:195.08931,y:20.844349
},{
x:197.58931,y:24.594349
},{
x:198.92859,y:28.255063
},{
x:199.82145,y:30.308635
},{
x:200.00002,y:34.951492
},
{
x:199.82145,y:38.344349
},{
x:197.85716,y:40.040777
},{
x:195.44645,y:44.237206
},{
x:191.16073,y:47.630063
},{
x:186.16073,y:49.951492
},{
x:181.25002,y:51.290778
},{
x:174.10716,y:51.64792
},{
x:175.08931,y:53.433635
},{
x:174.73216,y:54.862206
},{
x:172.32145,y:57.362206
},{
x:152.50002,y:57.362206
},{
x:151.42859,y:58.255063
},{
x:150.00002,y:58.612206
},{
x:147.67859,y:61.112206
},{
x:142.41073,y:68.165778
},{
x:133.21431,y:79.058635
},{
x:125.89288,y:86.64792
},{
x:112.5,y:99.683631
},{
x:100,y:110.66577
},{
x:85.535715,y:122.09435
},
{
x:72.767857,y:130.57649
},{
x:58.125,y:138.43363
},{
x:46.964286,y:142.45149
},{
x:34.642857,y:144.32649
},{
x:27.053571,y:144.32649
},{
x:15.803571,y:142.18363
},{
x:5.357143,y:138.07649
},{
x:-6.517857,y:130.39792
},{
x:-13.482143,y:124.59435
},{
x:-14.732143,y:122.89792
},{
x:-17.767857,y:127.80863
},{
x:-26.339286,y:137.89792
},{
x:-38.303572,y:149.05863
},{
x:-51.25,y:157.89792
},{
x:-66.696429,y:165.21935
},{
x:-77.142857,y:168.43363
},{
x:-89.464286,y:170.93363
},{
x:-98.125,y:171.29077
},{
x:-108.03571,y:171.29077
},{
x:-119.55357,
y:170.13006
},{
x:-128.83929,y:168.07649
},{
x:-136.33929,y:165.13006
},{
x:-144.91071,y:158.52292
},{
x:-149.73214,y:150.84435
},{
x:-151.51786,y:142.3622
},{
x:-151.51786,y:137.80863
},{
x:-149.55357,y:131.82649
},{
x:-148.30357,y:129.77292
},{
x:-154.46429,y:127.9872
},{
x:-164.46429,y:123.34435
},{
x:-174.64286,y:116.82649
},{
x:-182.85714,y:108.96935
},{
x:-191.78571,y:96.290774
},{
x:-196.875,y:84.862202
},{
x:-199.73214,y:74.415774
},{
x:-200.98214,y:64.772916
},{
x:-200.98214,y:32.451488
},{
x:-197.76786,y:14.683631
},{
x:-194.73214,
y:3.612202
},{
x:-193.39286,y:0.487202
},{
x:-193.92857,y:-1.387798
},{
x:-197.85714,y:-15.584227
},{
x:-200.98214,y:-31.923512
},{
x:-200.98214,y:-68.798513
},{
x:-198.30357,y:-80.405655
},{
x:-193.30357,y:-93.530655
},{
x:-187.14286,y:-103.44137
},{
x:-181.07143,y:-110.7628
},{
x:-171.07143,y:-119.06637
},{
x:-160.08929,y:-125.22708
},{
x:-149.73214,y:-129.15566
},{
x:-147.85714,y:-129.24496
},{
x:-150.44643,y:-132.81639
},{
x:-151.60714,y:-138.44139
},{
x:-151.60714,y:-143.44139
},{
x:-150.53571,y:-148.79853
},{
x:-146.42857,y:-156.29853
},
{
x:-140.80357,y:-162.19139
},{
x:-134.28571,y:-166.03068
},{
x:-122.67857,y:-169.42353
}],innerVertices:[]
},init:function(b,c,d){
this.outterVertices=JSON.parse(JSON.stringify(this.baseLayout.outterVertices));
this.innerVertices=JSON.parse(JSON.stringify(this.baseLayout.innerVertices));
this.baseLayout.center={
x:ig.system.width/2,y:ig.system.height/2
};
var e=new PolygonArea(this.baseLayout.outterVertices,this.innerVertices);
this.baseLayout.area=e.fnGetArea();
this.dimension={
width:this.baseLayout.image.width,
height:this.baseLayout.image.height,center:{
x:0,y:0
}
};
this.parent(b,c,d)
}
})
});
ig.baked=!0;

ig.module("game.entities.shapes.food-x").requires("game.entities.shapes.shape").defines(function(){
EntityFoodX=EntityShape.extend({
name:"FoodX",baseLayout:{
image:new ig.Image("media/graphics/game/food/x.png"),outterVertices:[{
x:-11.961113,y:-131.942
},{
x:-3.258929,y:-132.3253
},{
x:6.651786,y:-131.96815
},{
x:9.419643,y:-131.03066
},{
x:15.3125,y:-129.91458
},{
x:25.491072,y:-126.52173
},{
x:33.035714,y:-122.45923
},{
x:38.928572,y:-118.53066
},{
x:44.776786,y:-113.17351
},{
x:50.848214,y:-105.62887
},{
x:55.982143,
y:-96.611013
},{
x:58.169643,y:-92.102085
},{
x:58.705357,y:-89.780656
},{
x:59.375,y:-89.06637
},{
x:61.473214,y:-88.486013
},{
x:64.955357,y:-83.396727
},{
x:68.125,y:-75.584227
},{
x:70.089286,y:-68.486013
},{
x:71.294643,y:-61.834227
},{
x:71.294643,y:-45.896727
},{
x:70.133929,y:-37.727084
},{
x:68.125,y:-30.584227
},{
x:65.044643,y:-21.477084
},{
x:60,y:-11.25387
},{
x:54.910714,y:-2.459227
},{
x:48.660714,y:6.335416
},{
x:42.678572,y:14.013987
},{
x:35.625,y:22.228273
},{
x:28.125,y:29.862201
},{
x:23.214286,y:34.638987
},{
x:22.1875,
y:35.219344
},{
x:20.892857,y:38.612202
},{
x:18.794643,y:44.728273
},{
x:18.169643,y:47.987202
},{
x:18.169643,y:53.299702
},{
x:18.973214,y:54.951487
},{
x:20.133929,y:56.513987
},{
x:20.535714,y:62.18363
},{
x:20.133929,y:67.719344
},{
x:20.178569,y:69.549702
},{
x:22.098212,y:74.951487
},{
x:24.017855,y:79.906845
},{
x:26.205355,y:84.460416
},{
x:27.946427,y:87.317559
},{
x:28.392855,y:90.487202
},{
x:27.901784,y:93.74613
},{
x:25.714284,y:95.755059
},{
x:23.258927,y:96.960416
},{
x:24.55357,y:98.031845
},{
x:25.892855,y:101.33542
},
{
x:27.313767,y:104.94514
},{
x:27.626267,y:107.95044
},{
x:27.94194,y:115.44967
},{
x:27.432377,y:121.81248
},{
x:25.951503,y:124.26653
},{
x:24.308691,y:126.46037
},{
x:21.562498,y:128.88006
},{
x:17.232141,y:131.69256
},{
x:12.544641,y:132.63006
},{
x:8.30357,y:132.63006
},{
x:3.928569,y:131.7372
},{
x:0.937498,y:130.44256
},{
x:-2.991073,y:128.43363
},{
x:-5.357145,y:126.46934
},{
x:-6.428573,y:126.7372
},{
x:-10.267859,y:129.63899
},{
x:-14.687502,y:131.60327
},{
x:-19.017859,y:132.00506
},{
x:-24.107145,y:131.60327
},{
x:-27.232145,
y:130.57649
},{
x:-30.982145,y:128.52292
},{
x:-35.178574,y:124.01399
},{
x:-38.303574,y:118.65684
},{
x:-38.660716,y:113.07649
},{
x:-38.214288,y:107.31756
},{
x:-36.205359,y:102.09434
},{
x:-34.017859,y:98.12113
},{
x:-33.303574,y:97.630059
},{
x:-33.348214,y:97.049702
},{
x:-36.160714,y:93.612202
},{
x:-36.517857,y:90.531845
},{
x:-36.071429,y:88.344345
},{
x:-34.0625,y:84.594345
},{
x:-32.008929,y:81.513987
},{
x:-31.026786,y:78.567559
},{
x:-27.946429,y:70.30863
},{
x:-26.026786,y:62.138987
},{
x:-25.3125,y:58.031844
},{
x:-25.26786,
y:55.219344
},{
x:-27.14286,y:52.540773
},{
x:-27.321432,y:48.522916
},{
x:-27.098217,y:45.844344
},{
x:-26.294646,y:44.594344
},{
x:-26.250006,y:43.165773
},{
x:-27.946435,y:38.969344
},{
x:-30.044649,y:34.99613
},{
x:-32.991078,y:31.067559
},{
x:-34.776792,y:28.701487
},{
x:-37.767863,y:25.888987
},{
x:-42.767863,y:21.692559
},{
x:-47.187506,y:17.585416
},{
x:-51.116078,y:13.388987
},{
x:-57.455363,y:5.487201
},{
x:-63.125006,y:-2.548513
},{
x:-66.16072,y:-9.021727
},{
x:-69.017863,y:-16.744942
},{
x:-71.160721,y:-23.977084
},{
x:-72.142863,
y:-32.102084
},{
x:-72.142863,y:-40.673513
},{
x:-70.982149,y:-42.861013
},{
x:-69.196435,y:-44.155656
},{
x:-69.196435,y:-46.477084
},{
x:-70.223221,y:-51.56637
},{
x:-70.223221,y:-70.673513
},{
x:-69.107149,y:-78.932442
},{
x:-68.035721,y:-84.69137
},{
x:-65.000006,y:-93.44137
},{
x:-60.892863,y:-101.3878
},{
x:-58.705363,y:-104.95923
},{
x:-54.017863,y:-110.62887
},{
x:-48.928578,y:-115.58423
},{
x:-40.758935,y:-121.56637
},{
x:-32.991078,y:-125.58423
},{
x:-25.000006,y:-128.5753
},{
x:-17.061237,y:-130.71816
},{
x:-13.406321,y:-131.23538
}],
innerVertices:[]
},init:function(b,c,d){
this.outterVertices=JSON.parse(JSON.stringify(this.baseLayout.outterVertices));
this.innerVertices=JSON.parse(JSON.stringify(this.baseLayout.innerVertices));
this.baseLayout.center={
x:ig.system.width/2,y:ig.system.height/2
};
var e=new PolygonArea(this.baseLayout.outterVertices,this.innerVertices);
this.baseLayout.area=e.fnGetArea();
this.dimension={
width:this.baseLayout.image.width,height:this.baseLayout.image.height,center:{
x:0,y:0
}
};
this.parent(b,c,d)
}
})
});

ig.baked=!0;

ig.module("game.entities.shapes.food-y").requires("game.entities.shapes.shape").defines(function(){
EntityFoodY=EntityShape.extend({
name:"FoodY",baseLayout:{
image:new ig.Image("media/graphics/game/food/y.png"),outterVertices:[{
x:-84.776786,y:-150.85208
},{
x:-82.8125,y:-151.3878
},{
x:-80.3125,y:-151.11994
},{
x:-73.928572,y:-147.68244
},{
x:-63.75,y:-141.43244
},{
x:-51.205357,y:-133.03958
},{
x:-44.330357,y:-127.86101
},{
x:-34.866072,y:-120.09316
},{
x:-25.089286,y:-110.18244
},{
x:-16.25,y:-100.18244
},{
x:-11.964286,
y:-94.468156
},{
x:-7.901786,y:-88.218156
},{
x:-3.125,y:-78.262799
},{
x:0.044643,y:-70.986013
},{
x:1.785714,y:-63.619942
},{
x:2.1875,y:-61.87887
},{
x:2.321429,y:-56.923513
},{
x:3.348214,y:-57.369942
},{
x:5.044643,y:-60.852085
},{
x:9.910714,y:-69.155656
},{
x:13.973214,y:-73.218156
},{
x:15.9375,y:-74.155656
},{
x:18.080357,y:-74.646727
},{
x:21.25,y:-74.021727
},{
x:23.660714,y:-72.102085
},{
x:26.071429,y:-69.06637
},{
x:26.964286,y:-67.146727
},{
x:27.321429,y:-64.959227
},{
x:27.008929,y:-62.994942
},{
x:25.9375,y:-61.789585
},
{
x:24.464286,y:-61.343156
},{
x:20.044643,y:-56.432442
},{
x:20.491071,y:-56.030656
},{
x:23.705357,y:-58.932442
},{
x:28.794643,y:-61.521727
},{
x:34.0625,y:-64.021727
},{
x:42.008929,y:-67.19137
},{
x:47.991072,y:-69.200299
},{
x:56.339286,y:-71.030656
},{
x:62.1875,y:-72.146727
},{
x:68.392857,y:-73.173513
},{
x:80.3125,y:-73.843156
},{
x:88.482143,y:-74.289585
},{
x:99.419643,y:-74.289585
},{
x:107.23214,y:-73.843156
},{
x:109.82143,y:-72.637799
},{
x:110.625,y:-70.94137
},{
x:110.08929,y:-67.950299
},{
x:109.0625,y:-65.986013
},
{
x:106.875,y:-62.102085
},{
x:103.92857,y:-57.012799
},{
x:101.96429,y:-53.932442
},{
x:100.75893,y:-51.789584
},{
x:97.857143,y:-47.905656
},{
x:94.642857,y:-43.75387
},{
x:91.116072,y:-39.736013
},{
x:87.410715,y:-35.673513
},{
x:83.883929,y:-31.968156
},{
x:78.973215,y:-27.950299
},{
x:75.089286,y:-24.914584
},{
x:69.107143,y:-20.896727
},{
x:63.75,y:-17.905656
},{
x:56.919643,y:-14.869942
},{
x:52.008929,y:-12.861013
},{
x:44.776786,y:-10.718156
},{
x:38.348214,y:-9.869941
},{
x:29.044008,y:-9.088034
},{
x:24.482778,y:-9.088034
},
{
x:20.491071,y:-9.155655
},{
x:18.214286,y:-9.69137
},{
x:18.214286,y:-9.200298
},{
x:20.848214,y:-6.834227
},{
x:25.178572,y:-1.521727
},{
x:29.107143,y:4.192559
},{
x:32.098214,y:10.040773
},{
x:36.205357,y:19.103273
},{
x:39.107143,y:28.344344
},{
x:41.25,y:37.540773
},{
x:42.053572,y:45.353273
},{
x:42.321429,y:53.43363
},{
x:42.232139,y:62.049702
},{
x:41.249996,y:70.174702
},{
x:40.133925,y:74.728273
},{
x:38.169639,y:82.138987
},{
x:35.044639,y:90.174702
},{
x:32.008925,y:97.094345
},{
x:28.928568,y:102.18363
},{
x:25,y:109.2372
},
{
x:19.821429,y:116.20149
},{
x:14.0625,y:122.6747
},{
x:9.241072,y:127.31756
},{
x:4.955357,y:131.4247
},{
x:-1.026786,y:135.21934
},{
x:-6.651786,y:138.65684
},{
x:-13.4375,y:141.82649
},{
x:-20.580357,y:144.37113
},{
x:-29.261422,y:146.62176
},{
x:-38.616072,y:147.49613
},{
x:-48.392857,y:147.49613
},{
x:-53.616072,y:147.27292
},{
x:-54.508929,y:146.60327
},{
x:-57.053572,y:148.16577
},{
x:-62.232143,y:150.21934
},{
x:-66.205357,y:150.97827
},{
x:-69.508929,y:151.38006
},{
x:-73.303572,y:150.75506
},{
x:-76.071429,y:149.90684
},{
x:-80,
y:147.31756
},{
x:-83.883929,y:142.27292
},{
x:-86.294643,y:137.13899
},{
x:-87.053572,y:133.43363
},{
x:-87.366072,y:131.02292
},{
x:-87.946429,y:130.08542
},{
x:-93.214286,y:122.89792
},{
x:-98.303572,y:114.01399
},{
x:-101.29464,y:106.87113
},{
x:-104.10714,y:99.951487
},{
x:-107.1875,y:89.862202
},{
x:-109.28571,y:81.647916
},{
x:-110.35714,y:73.880059
},{
x:-111.11607,y:59.638987
},{
x:-111.07147,y:51.87113
},{
x:-110.17861,y:41.781844
},{
x:-107.7679,y:32.540773
},{
x:-105.13397,y:24.37113
},{
x:-101.96433,y:18.210416
},{
x:-96.964326,
y:9.99613
},{
x:-89.553612,y:0.30863
},{
x:-82.767897,y:-6.968156
},{
x:-74.508969,y:-14.06637
},{
x:-65.357183,y:-20.048513
},{
x:-54.642897,y:-25.137799
},{
x:-45.401826,y:-27.950299
},{
x:-39.508969,y:-29.244942
},{
x:-31.428612,y:-29.69137
},{
x:-27.857183,y:-29.244942
},{
x:-26.517897,y:-29.244942
},{
x:-26.785754,y:-29.557442
},{
x:-30.31254,y:-31.119942
},{
x:-41.473254,y:-37.548513
},{
x:-49.06254,y:-43.44137
},{
x:-57.321469,y:-51.164584
},{
x:-66.25004,y:-61.387799
},{
x:-73.214326,y:-71.968156
},{
x:-79.196469,y:-85.227085
},
{
x:-82.18754,y:-94.512799
},{
x:-85.178612,y:-107.3253
},{
x:-86.339326,y:-117.36994
},{
x:-86.885873,y:-132.90117
},{
x:-86.439444,y:-148.08872
},{
x:-85.401826,y:-150.31637
}],innerVertices:[]
},init:function(b,c,d){
this.outterVertices=JSON.parse(JSON.stringify(this.baseLayout.outterVertices));
this.innerVertices=JSON.parse(JSON.stringify(this.baseLayout.innerVertices));
this.baseLayout.center={
x:ig.system.width/2,y:ig.system.height/2
};
var e=new PolygonArea(this.baseLayout.outterVertices,this.innerVertices);

this.baseLayout.area=e.fnGetArea();
this.dimension={
width:this.baseLayout.image.width,height:this.baseLayout.image.height,center:{
x:0,y:0
}
};
this.parent(b,c,d)
}
})
});
ig.baked=!0;

ig.module("game.entities.shapes.food-z").requires("game.entities.shapes.shape").defines(function(){
EntityFoodZ=EntityShape.extend({
name:"FoodZ",baseLayout:{
image:new ig.Image("media/graphics/game/food/z.png"),outterVertices:[{
x:0.20716,y:-132.8703
},{
x:15.744175,y:-132.8703
},{
x:17.815776,y:-132.04166
},{
x:21.3375,y:-131.69639
},{
x:23.132888,y:-129.90101
},{
x:23.340048,y:-128.7271
},{
x:23.340048,y:-126.7936
},{
x:22.787621,y:-125.61969
},{
x:22.097087,y:-124.51484
},{
x:19.956432,y:-120.02637
},{
x:17.88483,y:-116.29749
},
{
x:16.020388,y:-111.32564
},{
x:14.63932,y:-108.21824
},{
x:13.741626,y:-104.97273
},{
x:12.705825,y:-99.862777
},{
x:12.291505,y:-97.238748
},{
x:12.291505,y:-93.026491
},{
x:13.258252,y:-90.678676
},{
x:14.086893,y:-89.021394
},{
x:15.675121,y:-87.295059
},{
x:16.641869,y:-86.052098
},{
x:21.199393,y:-85.361564
},{
x:31.419296,y:-82.392268
},{
x:40.396237,y:-79.422972
},{
x:51.444781,y:-75.279768
},{
x:61.733737,y:-71.481831
},{
x:74.094295,y:-66.302826
},{
x:91.633858,y:-58.292632
},{
x:107.10182,y:-50.420545
},{
x:121.60303,y:-42.410351
},
{
x:139.69502,y:-31.430861
},{
x:151.57221,y:-23.144453
},{
x:153.5057,y:-21.763385
},{
x:153.98908,y:-22.384866
},{
x:156.33689,y:-29.98074
},{
x:159.09903,y:-35.781225
},{
x:163.24223,y:-42.479404
},{
x:169.59514,y:-49.660958
},{
x:175.67184,y:-54.632802
},{
x:184.57973,y:-59.604647
},{
x:195.62827,y:-63.471637
},{
x:204.95048,y:-65.612292
},{
x:212.20109,y:-66.026613
},{
x:216.96577,y:-66.026613
},{
x:219.03738,y:-65.405132
},{
x:219.93507,y:-63.12637
},{
x:220.21128,y:-60.364234
},{
x:219.38264,y:-58.430739
},{
x:219.03738,y:-53.735108
},
{
x:218.20873,y:-48.832317
},{
x:217.31104,y:-45.03438
},{
x:215.03228,y:-35.850278
},{
x:213.16784,y:-29.911686
},{
x:211.16529,y:-24.525521
},{
x:208.3341,y:-18.932196
},{
x:204.53616,y:-12.786444
},{
x:202.2574,y:-9.471881
},{
x:197.83798,y:-4.98341
},{
x:193.28046,y:-1.047366
},{
x:188.44672,y:1.507609
},{
x:187.47997,y:2.060037
},{
x:189.48252,y:2.750571
},{
x:193.41856,y:6.410401
},{
x:198.59757,y:12.556153
},{
x:203.22415,y:19.392439
},{
x:205.98628,y:26.91926
},{
x:208.12694,y:35.274721
},{
x:208.95558,y:44.596929
},{
x:209.23179,
y:49.775934
},{
x:209.09369,y:54.885885
},{
x:208.47221,y:56.059793
},{
x:207.98883,y:62.343652
},{
x:207.09114,y:66.901176
},{
x:205.98628,y:68.903725
},{
x:204.12184,y:69.525205
},{
x:198.80473,y:68.627511
},{
x:188.93009,y:64.829574
},{
x:177.60534,y:58.338555
},{
x:169.73325,y:52.123749
},{
x:162.82791,y:45.080303
},{
x:158.61565,y:38.934551
},{
x:153.71286,y:30.095716
},{
x:151.71031,y:24.571444
},{
x:151.57221,y:22.154575
},{
x:147.01468,y:27.12642
},{
x:139.62597,y:33.824599
},{
x:130.64903,y:41.489526
},{
x:120.70534,y:49.0854
},
{
x:110.27827,y:56.81938
},{
x:100.26553,y:63.72472
},{
x:92.048178,y:68.627511
},{
x:81.828275,y:74.358943
},{
x:78.513712,y:76.154332
},{
x:69.053397,y:85.890861
},{
x:58.971601,y:97.491831
},{
x:51.997208,y:105.9854
},{
x:45.022815,y:114.40991
},{
x:40.25813,y:120.55567
},{
x:35.286286,y:127.53006
},{
x:32.386043,y:131.81137
},{
x:28.795267,y:131.94948
},{
x:17.470509,y:128.98018
},{
x:4.764684,y:124.56076
},{
x:-4.626578,y:120.41756
},{
x:-12.774878,y:115.58382
},{
x:-21.820873,y:109.71428
},{
x:-24.79017,y:107.15931
},{
x:-29.416747,
y:107.15931
},{
x:-38.462742,y:107.84984
},{
x:-44.194174,y:107.84984
},{
x:-57.314319,y:106.74499
},{
x:-71.470266,y:104.81149
},{
x:-85.488105,y:101.56598
},{
x:-101.16323,y:96.386977
},{
x:-118.70279,y:89.481637
},{
x:-131.1324,y:83.473992
},{
x:-145.21929,y:76.499599
},{
x:-156.40594,y:70.077633
},{
x:-167.52354,y:64.967681
},{
x:-178.36492,y:58.407609
},{
x:-187.96335,y:52.469016
},{
x:-199.63337,y:43.699235
},{
x:-208.26505,y:36.379575
},{
x:-218.07063,y:26.573993
},{
x:-220.41844,y:21.671201
},{
x:-220.41844,y:15.732609
},{
x:-217.24199,
y:11.589405
},{
x:-213.72026,y:8.758216
},{
x:-212.13204,y:7.860522
},{
x:-209.85327,y:2.681517
},{
x:-203.63847,y:-8.574186
},{
x:-196.31881,y:-19.82989
},{
x:-188.0324,y:-30.671274
},{
x:-180.09126,y:-39.579162
},{
x:-166.00437,y:-52.630254
},{
x:-155.71541,y:-60.502341
},{
x:-142.52621,y:-69.272122
},{
x:-130.64903,y:-75.555982
},{
x:-116.9074,y:-81.632681
},{
x:-106.06602,y:-85.706831
},{
x:-96.122329,y:-88.53802
},{
x:-87.766868,y:-90.678676
},{
x:-81.413955,y:-91.78353
},{
x:-77.685072,y:-92.128797
},{
x:-73.887135,y:-96.686321
},
{
x:-66.153154,y:-104.48935
},{
x:-57.866747,y:-111.25659
},{
x:-46.611043,y:-118.71435
},{
x:-34.319538,y:-124.65295
},{
x:-22.787621,y:-128.79615
},{
x:-10.77233,y:-131.69639
},{
x:-4.557524,y:-132.31787
}],innerVertices:[]
},init:function(b,c,d){
this.outterVertices=JSON.parse(JSON.stringify(this.baseLayout.outterVertices));
this.innerVertices=JSON.parse(JSON.stringify(this.baseLayout.innerVertices));
this.baseLayout.center={
x:ig.system.width/2,y:ig.system.height/2
};
var e=new PolygonArea(this.baseLayout.outterVertices,
this.innerVertices);
this.baseLayout.area=e.fnGetArea();
this.dimension={
width:this.baseLayout.image.width,height:this.baseLayout.image.height,center:{
x:0,y:0
}
};
this.parent(b,c,d)
}
})
});
ig.baked=!0;

ig.module("game.entities.shapes.food-za").requires("game.entities.shapes.shape").defines(function(){
EntityFoodZa=EntityShape.extend({
name:"FoodZa",baseLayout:{
image:new ig.Image("media/graphics/game/food/za.png"),outterVertices:[{
x:11.048544,y:-111.39469
},{
x:15.329854,y:-111.39469
},{
x:21.820873,y:-110.28984
},{
x:26.792718,y:-108.01108
},{
x:30.728762,y:-105.93948
},{
x:34.112378,y:-103.59166
},{
x:39.222329,y:-99.655617
},{
x:43.434587,y:-94.959986
},{
x:46.265776,y:-91.092996
},{
x:47.025363,y:-90.471515
},{
x:49.787499,
y:-89.435714
},{
x:54.345023,y:-86.397365
},{
x:57.797693,y:-83.497122
},{
x:62.079004,y:-78.456224
},{
x:65.393567,y:-73.553433
},{
x:69.12245,y:-65.681346
},{
x:71.124999,y:-60.364234
},{
x:72.091746,y:-55.80671
},{
x:72.989441,y:-48.348943
},{
x:74.025242,y:-44.136686
},{
x:75.199149,y:-40.891176
},{
x:76.165897,y:-28.875885
},{
x:76.165897,y:-20.106104
},{
x:75.130096,y:-11.129162
},{
x:74.163348,y:-7.883652
},{
x:72.989441,y:-4.016662
},{
x:70.986892,y:-0.080619
},{
x:67.603276,y:4.615012
},{
x:65.0483,y:8.136736
},{
x:62.217111,
y:10.553604
},{
x:62.424271,y:16.56125
},{
x:62.079004,y:23.259429
},{
x:59.109708,y:28.852755
},{
x:55.242718,y:33.686492
},{
x:50.20182,y:37.829696
},{
x:46.887257,y:40.384672
},{
x:42.744053,y:42.249114
},{
x:39.981917,y:43.353968
},{
x:37.841262,y:44.044502
},{
x:36.18398,y:48.325813
},{
x:34.388592,y:50.466468
},{
x:31.971723,y:53.366711
},{
x:28.035679,y:56.40506
},{
x:23.754369,y:58.269502
},{
x:20.577912,y:59.44341
},{
x:14.363107,y:59.44341
},{
x:13.396359,y:60.686371
},{
x:10.77233,y:61.998385
},{
x:7.457767,y:64.139041
},{
x:2.900243,
y:66.141589
},{
x:-0.690534,y:68.282244
},{
x:-5.386165,y:70.215739
},{
x:-7.457767,y:70.4229
},{
x:-8.010194,y:74.08273
},{
x:-9.322209,y:76.292438
},{
x:-9.805582,y:78.916467
},{
x:-11.531917,y:80.849963
},{
x:-13.327306,y:84.85506
},{
x:-16.296602,y:89.619744
},{
x:-19.956432,y:94.453482
},{
x:-24.099636,y:98.596686
},{
x:-27.828519,y:102.18746
},{
x:-29.485801,y:102.67084
},{
x:-33.836165,y:105.50203
},{
x:-39.63665,y:108.26416
},{
x:-46.265776,y:110.40482
},{
x:-51.928155,y:111.23346
},{
x:-55.104611,y:110.33576
},{
x:-56.554732,
y:108.67848
},{
x:-56.969053,y:102.25652
},{
x:-56.347572,y:95.074962
},{
x:-54.06881,y:88.72205
},{
x:-50.961407,y:83.957365
},{
x:-49.718446,y:82.369137
},{
x:-55.933252,y:81.333336
},{
x:-63.183858,y:80.228482
},{
x:-71.124999,y:77.74256
},{
x:-75.268203,y:75.394744
},{
x:-75.958737,y:72.563555
},{
x:-75.40631,y:70.146686
},{
x:-68.29381,y:63.51756
},{
x:-60.905096,y:58.683822
},{
x:-51.859101,y:54.954939
},{
x:-46.265776,y:52.74523
},{
x:-38.808009,y:51.778482
},{
x:-29.692961,y:50.742681
},{
x:-21.95898,y:50.742681
},{
x:-19.265898,
y:47.635279
},{
x:-12.360558,y:40.522779
},{
x:-8.838835,y:37.415376
},{
x:-6.836286,y:32.788798
},{
x:-4.281311,y:29.336128
},{
x:-0.621481,y:25.952512
},{
x:0.276214,y:25.400085
},{
x:0.552427,y:24.640497
},{
x:1.726335,y:20.980667
},{
x:3.936044,y:16.215983
},{
x:7.595874,y:9.86307
},{
x:10.012743,y:6.686614
},{
x:10.77233,y:5.305546
},{
x:10.56517,y:-6.571638
},{
x:11.808131,y:-12.372123
},{
x:13.672573,y:-18.103555
},{
x:13.189199,y:-19.760837
},{
x:8.700728,y:-25.354162
},{
x:6.283859,y:-32.466662
},{
x:5.386165,y:-36.955133
},{
x:5.317112,
y:-38.405254
},{
x:3.383617,y:-37.92188
},{
x:-4.28131,y:-36.886079
},{
x:-9.045995,y:-36.886079
},{
x:-14.01784,y:-37.783773
},{
x:-18.920631,y:-39.993482
},{
x:-25.20449,y:-45.724914
},{
x:-28.380946,y:-50.075278
},{
x:-29.27864,y:-53.942268
},{
x:-30.314441,y:-63.816904
},{
x:-30.314441,y:-68.512535
},{
x:-29.140534,y:-74.865448
},{
x:-27.137985,y:-82.323214
},{
x:-23.547208,y:-88.883287
},{
x:-18.644417,y:-95.098093
},{
x:-12.429611,y:-101.65817
},{
x:-6.214805,y:-106.28474
},{
x:0.621481,y:-109.4612
},{
x:7.1125,y:-110.98037
}],
innerVertices:[]
},init:function(b,c,d){
this.outterVertices=JSON.parse(JSON.stringify(this.baseLayout.outterVertices));
this.innerVertices=JSON.parse(JSON.stringify(this.baseLayout.innerVertices));
this.baseLayout.center={
x:ig.system.width/2,y:ig.system.height/2
};
var e=new PolygonArea(this.baseLayout.outterVertices,this.innerVertices);
this.baseLayout.area=e.fnGetArea();
this.dimension={
width:this.baseLayout.image.width,height:this.baseLayout.image.height,center:{
x:0,y:0
}
};
this.parent(b,c,d)
}
})
});

ig.baked=!0;

ig.module("game.entities.shapes.food-zb").requires("game.entities.shapes.shape").defines(function(){
EntityFoodZb=EntityShape.extend({
name:"FoodZb",baseLayout:{
image:new ig.Image("media/graphics/game/food/zb.png"),outterVertices:[{
x:-65.648363,y:-8.755456
},{
x:-59.196428,y:-11.142262
},{
x:-35.714286,y:-19.959227
},{
x:-15.625,y:-27.637798
},{
x:-3.303571,y:-32.727084
},{
x:14.017857,y:-40.762798
},{
x:41.339286,y:-54.06637
},{
x:64.107143,y:-65.673513
},{
x:81.428572,y:-74.869941
},{
x:100.625,y:-85.494941
},{
x:116.07143,
y:-94.602084
},{
x:133.57143,y:-104.60208
},{
x:147.67857,y:-112.81637
},{
x:155.53571,y:-117.19137
},{
x:157.94643,y:-118.2628
},{
x:159.46429,y:-118.2628
},{
x:162.41071,y:-116.56637
},{
x:166.16071,y:-113.2628
},{
x:170.35714,y:-108.17351
},{
x:175.08929,y:-101.92351
},{
x:177.85714,y:-96.477084
},{
x:179.82143,y:-90.227084
},{
x:180.80357,y:-85.227084
},{
x:180.89287,y:-79.334227
},{
x:180.40694,y:-75.630951
},{
x:179.64933,y:-73.705348
},{
x:180.34381,y:-73.547512
},{
x:184.16345,y:-75.88349
},{
x:193.44422,y:-80.997387
},{
x:201.36761,
y:-85.290535
},{
x:205.40822,y:-87.531811
},{
x:208.09143,y:-88.068455
},{
x:210.33271,y:-87.721215
},{
x:212.79496,y:-85.258968
},{
x:216.45676,y:-81.344627
},{
x:220.21327,y:-75.851922
},{
x:222.89648,y:-70.990563
},{
x:225.01149,y:-66.160771
},{
x:226.58985,y:-60.320827
},{
x:227.09493,y:-55.459468
},{
x:227.12653,y:-50.629676
},{
x:226.58988,y:-48.546236
},{
x:224.82212,y:-46.778469
},{
x:217.30911,y:-41.601438
},{
x:210.49058,y:-37.118886
},{
x:203.64048,y:-32.952006
},{
x:196.19061,y:-28.532589
},{
x:188.14095,y:-23.955335
},{
x:180.81735,
y:-20.040994
},{
x:174.28292,y:-16.473893
},{
x:166.89618,y:-12.717388
},{
x:159.82511,y:-9.371258
},{
x:158.18362,y:-8.42424
},{
x:158.68869,y:-7.919163
},{
x:166.32797,y:-7.666625
},{
x:183.97407,y:-6.751175
},{
x:197.76897,y:-5.456917
},{
x:212.25834,y:-3.499746
},{
x:227.00026,y:-1.195336
},{
x:233.66095,y:0.193624
},{
x:235.68126,y:1.929824
},{
x:237.57529,y:5.528492
},{
x:239.37463,y:10.958062
},{
x:240.22694,y:16.861141
},{
x:240.38478,y:21.690933
},{
x:240.29008,y:28.730434
},{
x:239.05895,y:34.854483
},{
x:236.88081,y:41.48361
},
{
x:235.27088,y:45.366383
},{
x:233.37685,y:46.723776
},{
x:230.53579,y:46.629076
},{
x:218.44553,y:45.555789
},{
x:207.20758,y:44.419367
},{
x:200.07338,y:43.882724
},{
x:190.98201,y:43.314513
},{
x:182.96392,y:42.683168
},{
x:177.69219,y:42.556899
},{
x:175.51405,y:42.683168
},{
x:176.01912,y:43.409215
},{
x:183.59527,y:46.092433
},{
x:196.15904,y:51.332599
},{
x:206.73407,y:55.909853
},{
x:215.92015,y:60.32927
},{
x:220.308,y:62.349575
},{
x:222.29674,y:65.664138
},{
x:222.86495,y:69.79945
},{
x:223.02278,y:76.807383
},{
x:222.54927,
y:84.320393
},{
x:221.63382,y:90.097203
},{
x:220.33956,y:94.579755
},{
x:218.25612,y:100.10402
},{
x:215.60447,y:105.28106
},{
x:212.98439,y:110.11085
},{
x:210.0802,y:114.27773
},{
x:207.42855,y:117.62386
},{
x:204.80847,y:117.8764
},{
x:202.25152,y:117.43445
},{
x:194.3597,y:114.56183
},{
x:187.00453,y:111.84705
},{
x:178.3551,y:108.75346
},{
x:168.44298,y:105.43889
},{
x:159.44631,y:102.31373
},{
x:150.41807,y:99.409547
},{
x:137.41235,y:94.86386
},{
x:127.4371,y:91.770268
},{
x:118.25102,y:88.86608
},{
x:109.22278,y:85.930324
},{
x:97.826961,
y:82.394788
},{
x:88.640886,y:79.806272
},{
x:80.654368,y:77.564996
},{
x:74.246212,y:76.207603
},{
x:67.269846,y:74.692375
},{
x:58.588848,y:72.89304
},{
x:49.150235,y:70.904303
},{
x:40.816476,y:68.978699
},{
x:27.084715,y:65.948242
},{
x:17.33043,y:63.833235
},{
x:6.755395,y:61.46569
},{
x:-3.314563,y:59.255981
},{
x:-14.489376,y:56.7306
},{
x:-25.190679,y:54.394622
},{
x:-32.735256,y:52.721557
},{
x:-41.542524,y:50.795953
},{
x:-52.527932,y:48.428408
},{
x:-61.272065,y:46.344969
},{
x:-72.383744,y:43.882722
},{
x:-84.31617,y:41.325773
},
{
x:-93.596947,y:39.147632
},{
x:-102.53048,y:37.222029
},{
x:-108.93864,y:35.548963
},{
x:-117.90374,y:35.264858
},{
x:-136.05492,y:34.696647
},{
x:-145.65137,y:34.633517
},{
x:-147.64011,y:35.327996
},{
x:-150.85997,y:37.506138
},{
x:-154.90058,y:39.684279
},{
x:-162.76083,y:43.661755
},{
x:-168.69548,y:46.218704
},{
x:-175.82968,y:48.996623
},{
x:-182.52194,y:51.11163
},{
x:-189.34047,y:52.879397
},{
x:-196.69564,y:53.952684
},{
x:-204.46119,y:54.015824
},{
x:-211.43756,y:53.542315
},{
x:-217.59317,y:51.806115
},{
x:-223.52782,y:48.838792
},
{
x:-229.24149,y:44.545643
},{
x:-234.10285,y:38.074354
},{
x:-237.29115,y:30.940151
},{
x:-240.10063,y:20.270415
},{
x:-240.19533,y:12.315464
},{
x:-239.02734,y:5.339098
},{
x:-237.00703,y:-1.100625
},{
x:-234.00814,y:-6.214522
},{
x:-229.87283,y:-10.570805
},{
x:-224.28542,y:-14.737684
},{
x:-218.63488,y:-17.736575
},{
x:-212.06889,y:-20.514494
},{
x:-205.12409,y:-22.534799
},{
x:-199.47355,y:-23.197712
},{
x:-190.54001,y:-22.75577
},{
x:-182.6482,y:-21.272108
},{
x:-177.21863,y:-19.820014
},{
x:-171.63122,y:-18.052247
},{
x:-164.74956,
y:-15.432164
},{
x:-159.06745,y:-13.033052
},{
x:-153.06967,y:-10.16043
},{
x:-148.83965,y:-8.013856
},{
x:-143.82046,y:-5.42534
},{
x:-142.2421,y:-4.920264
},{
x:-138.29619,y:-5.330639
},{
x:-124.21719,y:-6.277657
},{
x:-103.98257,y:-6.845867
},{
x:-79.612638,y:-7.477213
},{
x:-74.119934,y:-7.287809
},{
x:-68.455003,y:-7.220845
}],innerVertices:[]
},init:function(b,c,d){
this.outterVertices=JSON.parse(JSON.stringify(this.baseLayout.outterVertices));
this.innerVertices=JSON.parse(JSON.stringify(this.baseLayout.innerVertices));

this.baseLayout.center={
x:ig.system.width/2,y:ig.system.height/2
};
var e=new PolygonArea(this.baseLayout.outterVertices,this.innerVertices);
this.baseLayout.area=e.fnGetArea();
this.dimension={
width:this.baseLayout.image.width,height:this.baseLayout.image.height,center:{
x:0,y:0
}
};
this.parent(b,c,d)
}
})
});
ig.baked=!0;

ig.module("game.entities.shapes.food-zc").requires("game.entities.shapes.shape").defines(function(){
EntityFoodZc=EntityShape.extend({
name:"FoodZc",baseLayout:{
image:new ig.Image("media/graphics/game/food/zc.png"),outterVertices:[{
x:-22.511407,y:-189.42504
},{
x:-19.956432,y:-188.45829
},{
x:-15.951335,y:-185.14372
},{
x:-10.634223,y:-177.6169
},{
x:-6.767233,y:-169.26144
},{
x:-2.416869,y:-158.48911
},{
x:0.759587,y:-149.44312
},{
x:1.381068,y:-146.0595
},{
x:1.795388,y:-143.57358
},{
x:4.350364,y:-143.29736
},{
x:5.455218,
y:-141.50198
},{
x:5.524271,y:-138.11836
},{
x:7.1125,y:-137.0135
},{
x:8.217354,y:-141.64008
},{
x:11.531917,y:-150.75513
},{
x:15.744175,y:-158.76532
},{
x:18.782524,y:-161.52746
},{
x:20.992233,y:-162.01083
},{
x:22.511407,y:-162.01083
},{
x:24.583009,y:-161.3203
},{
x:25.325333,y:-160.83692
},{
x:26.039055,y:-161.21519
},{
x:26.703651,y:-163.70581
},{
x:29.98593,y:-169.48882
},{
x:33.905218,y:-175.13098
},{
x:37.288834,y:-179.27418
},{
x:41.432038,y:-182.45064
},{
x:44.125121,y:-183.14117
},{
x:46.818203,y:-182.38159
},{
x:48.707059,
y:-180.16003
},{
x:49.061063,y:-174.69817
},{
x:48.096707,y:-168.96775
},{
x:46.54199,y:-163.46096
},{
x:44.125121,y:-158.55816
},{
x:42.191626,y:-154.62212
},{
x:41.432038,y:-153.172
},{
x:42.398786,y:-152.55052
},{
x:43.572693,y:-152.1362
},{
x:44.608494,y:-151.03134
},{
x:44.746601,y:-148.40732
},{
x:44.470388,y:-144.33316
},{
x:43.434587,y:-140.53523
},{
x:42.122572,y:-137.56593
},{
x:40.948664,y:-134.73474
},{
x:42.951213,y:-136.39202
},{
x:47.646844,y:-139.77564
},{
x:51.582888,y:-139.77564
},{
x:53.516383,y:-138.46363
},{
x:53.516383,
y:-132.66314
},{
x:54.414077,y:-132.59404
},{
x:61.18131,y:-138.73979
},{
x:71.263106,y:-145.50702
},{
x:78.513712,y:-149.58117
},{
x:85.488105,y:-151.51467
},{
x:89.769416,y:-151.51467
},{
x:92.186285,y:-149.99549
},{
x:92.876819,y:-147.85484
},{
x:92.186285,y:-145.43797
},{
x:87.21444,y:-140.88045
},{
x:81.966382,y:-136.11576
},{
x:76.44211,y:-131.48918
},{
x:70.365412,y:-125.6887
},{
x:63.460072,y:-119.612
},{
x:63.391022,y:-118.5762
},{
x:64.56493,y:-118.23093
},{
x:64.703037,y:-116.5046
},{
x:64.012503,y:-113.39719
},{
x:59.040658,
y:-107.4586
},{
x:48.061168,y:-97.238698
},{
x:40.050974,y:-86.673529
},{
x:40.396241,y:-85.430567
},{
x:41.570149,y:-84.947194
},{
x:42.19163,y:-82.806538
},{
x:41.777309,y:-81.080203
},{
x:39.429494,y:-77.696587
},{
x:36.874518,y:-74.865398
},{
x:38.94612,y:-74.174864
},{
x:41.777309,y:-70.860301
},{
x:45.091872,y:-67.476684
},{
x:48.475489,y:-63.195374
},{
x:50.685197,y:-59.05217
},{
x:51.513838,y:-58.085422
},{
x:52.411532,y:-52.768311
},{
x:52.963959,y:-44.481903
},{
x:52.963959,y:-41.236393
},{
x:52.480586,y:-32.466612
},{
x:49.442236,
y:-20.106054
},{
x:46.47294,y:-9.471831
},{
x:44.263231,y:-4.845253
},{
x:43.089324,y:-1.185423
},{
x:41.224882,y:3.717368
},{
x:37.288838,y:12.418096
},{
x:32.455101,y:22.568946
},{
x:26.861775,y:33.617489
},{
x:20.370756,y:45.42562
},{
x:11.808135,y:60.548314
},{
x:6.145756,y:69.525255
},{
x:-1.726331,y:82.162027
},{
x:-8.079244,y:91.760449
},{
x:-13.741622,y:100.04686
},{
x:-22.787617,y:113.51227
},{
x:-32.178879,y:126.63241
},{
x:-43.227423,y:141.89322
},{
x:-57.659582,y:160.74479
},{
x:-67.396111,y:172.34576
},{
x:-74.508611,y:180.63217
},
{
x:-82.518805,y:188.84953
},{
x:-85.902422,y:190.09249
},{
x:-88.043077,y:190.09249
},{
x:-91.771961,y:187.81372
},{
x:-92.807762,y:186.08739
},{
x:-93.083975,y:181.59892
},{
x:-93.083975,y:167.23581
},{
x:-92.048174,y:154.11567
},{
x:-90.459946,y:127.32295
},{
x:-88.526451,y:97.215668
},{
x:-86.385796,y:70.975377
},{
x:-83.62366,y:40.522829
},{
x:-79.480456,y:7.860572
},{
x:-74.370505,y:-23.48967
},{
x:-70.572568,y:-42.410301
},{
x:-67.465165,y:-52.630204
},{
x:-62.49332,y:-62.988213
},{
x:-56.761888,y:-71.827048
},{
x:-49.649388,
y:-79.422922
},{
x:-43.227423,y:-84.740033
},{
x:-33.00752,y:-90.471465
},{
x:-24.928272,y:-93.371708
},{
x:-16.779971,y:-94.821829
},{
x:-17.608612,y:-96.755324
},{
x:-17.608612,y:-104.97268
},{
x:-16.365651,y:-106.83712
},{
x:-14.846476,y:-107.80387
},{
x:-14.846476,y:-119.05957
},{
x:-16.918078,y:-128.93421
},{
x:-18.920627,y:-138.80884
},{
x:-20.025481,y:-142.95205
},{
x:-19.680214,y:-146.54282
},{
x:-18.506306,y:-147.78578
},{
x:-17.263345,y:-147.78578
},{
x:-16.710918,y:-148.54537
},{
x:-17.608612,y:-151.92899
},{
x:-20.508855,
y:-162.63227
},{
x:-23.616258,y:-173.4046
},{
x:-26.171233,y:-182.10532
},{
x:-26.999874,y:-185.6961
},{
x:-26.792714,y:-187.62959
},{
x:-25.618806,y:-189.14877
}],innerVertices:[]
},init:function(b,c,d){
this.outterVertices=JSON.parse(JSON.stringify(this.baseLayout.outterVertices));
this.innerVertices=JSON.parse(JSON.stringify(this.baseLayout.innerVertices));
this.baseLayout.center={
x:ig.system.width/2,y:ig.system.height/2
};
var e=new PolygonArea(this.baseLayout.outterVertices,this.innerVertices);
this.baseLayout.area=
e.fnGetArea();
this.dimension={
width:this.baseLayout.image.width,height:this.baseLayout.image.height,center:{
x:0,y:0
}
};
this.parent(b,c,d)
}
})
});
ig.baked=!0;

ig.module("game.entities.shapes.food-zd").requires("game.entities.shapes.shape").defines(function(){
EntityFoodZd=EntityShape.extend({
name:"FoodZd",baseLayout:{
image:new ig.Image("media/graphics/game/food/zd.png"),outterVertices:[{
x:-28.857422,y:-145.73351
},{
x:-25.390625,y:-145.73351
},{
x:-22.998047,y:-140.41124
},{
x:-21.191406,y:-133.77061
},{
x:-19.189453,y:-127.37413
},{
x:-16.992188,y:-119.61046
},{
x:-15.283203,y:-113.01866
},{
x:-13.378906,y:-106.52452
},{
x:-12.597656,y:-102.08116
},{
x:-12.207031,y:-109.30772
},
{
x:-10.888672,y:-126.73936
},{
x:-8.837891,y:-138.36046
},{
x:-6.25,y:-151.20226
},{
x:-5.273437,y:-153.64366
},{
x:-2.392578,y:-154.08311
},{
x:0.341797,y:-153.0089
},{
x:3.173828,y:-147.88194
},{
x:5.566406,y:-139.92296
},{
x:6.884766,y:-135.87022
},{
x:8.544922,y:-123.17491
},{
x:9.228516,y:-110.62608
},{
x:9.228516,y:-92.462021
},{
x:9.716797,y:-93.389755
},{
x:10.058594,y:-96.172958
},{
x:11.132813,y:-100.71397
},{
x:14.160156,y:-111.50499
},{
x:17.1875,y:-121.71007
},{
x:18.945313,y:-128.35069
},{
x:21.289063,y:-135.4796
},{
x:23.19336,
y:-141.68077
},{
x:24.267578,y:-144.8546
},{
x:25.390625,y:-145.73351
},{
x:28.710938,y:-145.73351
},{
x:29.980469,y:-144.31749
},{
x:30.810547,y:-134.11241
},{
x:30.810547,y:-122.93077
},{
x:29.931641,y:-108.72179
},{
x:27.929688,y:-95.34288
},{
x:25.830078,y:-84.796005
},{
x:23.828125,y:-75.518661
},{
x:20.800781,y:-64.678817
},{
x:15.869141,y:-50.128036
},{
x:11.816406,y:-40.997177
},{
x:10.302734,y:-37.286239
},{
x:9.033203,y:-34.356552
},{
x:9.033203,y:-23.419052
},{
x:10.449219,y:-18.096786
},{
x:11.621094,y:-15.167098
},{
x:12.548828,
y:-13.262801
},{
x:14.013672,y:-11.163192
},{
x:16.40625,y:-10.137801
},{
x:20.898438,y:-8.184676
},{
x:28.759766,y:-4.083114
},{
x:35.546875,y:0.018449
},{
x:45.019532,y:6.610246
},{
x:53.66211,y:13.934464
},{
x:63.134766,y:23.94423
},{
x:68.554688,y:30.97548
},{
x:73.339844,y:39.080949
},{
x:76.953125,y:46.893449
},{
x:78.955079,y:53.192277
},{
x:80.029297,y:58.270402
},{
x:80.712891,y:66.327043
},{
x:80.712891,y:77.801652
},{
x:79.980469,y:86.20009
},{
x:78.857422,y:92.108293
},{
x:76.806641,y:98.797746
},{
x:73.828125,y:105.73134
},
{
x:69.970704,y:113.05556
},{
x:66.601563,y:118.76845
},{
x:60.986328,y:125.84853
},{
x:56.689453,y:130.78017
},{
x:48.779297,y:137.71376
},{
x:43.554688,y:141.71767
},{
x:33.837891,y:147.23525
},{
x:26.220703,y:150.21376
},{
x:20.263672,y:151.92275
},{
x:12.646484,y:153.43642
},{
x:5.175781,y:153.82704
},{
x:-8.984375,y:153.82704
},{
x:-17.773438,y:152.45986
},{
x:-28.66211,y:149.04189
},{
x:-38.330078,y:144.8915
},{
x:-46.191407,y:139.8622
},{
x:-53.808594,y:133.85634
},{
x:-60.644532,y:126.62978
},{
x:-66.992188,y:118.42665
},{
x:-72.216797,
y:109.44228
},{
x:-76.31836,y:100.55556
},{
x:-79.296875,y:90.545793
},{
x:-80.322266,y:85.955949
},{
x:-80.761719,y:75.26259
},{
x:-80.761719,y:64.56923
},{
x:-79.882813,y:56.317277
},{
x:-77.978516,y:49.530168
},{
x:-74.902344,y:41.473527
},{
x:-70.996094,y:34.344621
},{
x:-66.40625,y:27.606339
},{
x:-60.400391,y:20.03798
},{
x:-52.246094,y:12.323136
},{
x:-45.361328,y:7.000871
},{
x:-35.595703,y:0.067277
},{
x:-24.560547,y:-6.671004
},{
x:-20.458984,y:-8.575301
},{
x:-15.478516,y:-10.723739
},{
x:-14.0625,y:-11.358505
},{
x:-11.914063,
y:-14.971786
},{
x:-10.351563,y:-18.78038
},{
x:-9.423828,y:-22.442489
},{
x:-9.423828,y:-34.600692
},{
x:-13.671875,y:-44.463974
},{
x:-18.261719,y:-56.622177
},{
x:-22.460938,y:-70.587021
},{
x:-26.269531,y:-86.065536
},{
x:-29.394531,y:-101.00694
},{
x:-30.664063,y:-111.16319
},{
x:-31.298828,y:-119.80577
},{
x:-31.298828,y:-142.36436
},{
x:-29.931641,y:-144.95226
}],innerVertices:[]
},init:function(b,c,d){
this.outterVertices=JSON.parse(JSON.stringify(this.baseLayout.outterVertices));
this.innerVertices=JSON.parse(JSON.stringify(this.baseLayout.innerVertices));

this.baseLayout.center={
x:ig.system.width/2,y:ig.system.height/2
};
var e=new PolygonArea(this.baseLayout.outterVertices,this.innerVertices);
this.baseLayout.area=e.fnGetArea();
this.dimension={
width:this.baseLayout.image.width,height:this.baseLayout.image.height,center:{
x:0,y:0
}
};
this.parent(b,c,d)
}
})
});
ig.baked=!0;

ig.module("game.entities.shapes.food-ze").requires("game.entities.shapes.shape").defines(function(){
EntityFoodZe=EntityShape.extend({
name:"FoodZe",baseLayout:{
image:new ig.Image("media/graphics/game/food/ze.png"),outterVertices:[{
x:-226.44335,y:0.299174
},{
x:-226.51245,y:-3.015389
},{
x:-225.49391,y:-5.501311
},{
x:-223.52589,y:-7.624703
},{
x:-222.90441,y:-8.643241
},{
x:-221.95492,y:-11.716117
},{
x:-221.24712,y:-14.063933
},{
x:-219.15826,y:-17.413022
},{
x:-217.17297,y:-19.985262
},{
x:-215.22222,y:-21.746123
},
{
x:-213.25419,y:-22.764661
},{
x:-211.78681,y:-22.885504
},{
x:-211.5106,y:-24.577312
},{
x:-210.23311,y:-27.650189
},{
x:-208.29961,y:-30.187901
},{
x:-204.34631,y:-34.192998
},{
x:-202.08481,y:-35.643119
},{
x:-199.21909,y:-36.644394
},{
x:-195.57652,y:-37.524824
},{
x:-187.60086,y:-37.559354
},{
x:-186.21979,y:-37.162297
},{
x:-185.68462,y:-37.369457
},{
x:-183.12965,y:-39.769063
},{
x:-178.31317,y:-42.479409
},{
x:-173.87649,y:-43.756896
},{
x:-169.69876,y:-44.24027
},{
x:-164.74418,y:-44.24027
},{
x:-162.12015,y:-43.687843
},
{
x:-161.63678,y:-44.067637
},{
x:-159.82413,y:-46.691666
},{
x:-157.06199,y:-49.212115
},{
x:-153.83375,y:-51.318243
},{
x:-149.48338,y:-53.372582
},{
x:-145.09849,y:-54.59828
},{
x:-141.73214,y:-54.926283
},{
x:-139.03905,y:-55.37513
},{
x:-136.50134,y:-55.37513
},{
x:-134.61964,y:-54.891757
},{
x:-133.23857,y:-54.995337
},{
x:-132.01287,y:-56.756198
},{
x:-128.73284,y:-59.138541
},{
x:-124.31342,y:-60.916666
},{
x:-119.58326,y:-61.71078
},{
x:-107.75787,y:-61.71078
},{
x:-105.4791,y:-63.696065
},{
x:-101.26685,y:-66.337357
},{
x:-97.503437,
y:-67.925585
},{
x:-96.881956,y:-68.339906
},{
x:-98.021337,y:-68.995913
},{
x:-103.99446,y:-70.981198
},{
x:-111.88381,y:-73.15638
},{
x:-121.25781,y:-76.436417
},{
x:-129.47516,y:-79.889086
},{
x:-139.52243,y:-84.929984
},{
x:-150.74361,y:-91.45553
},{
x:-161.06709,y:-98.170973
},{
x:-168.69749,y:-104.0923
},{
x:-177.22558,y:-111.34291
},{
x:-184.06187,y:-117.38508
},{
x:-185.08041,y:-120.23353
},{
x:-184.33808,y:-122.56408
},{
x:-181.99027,y:-123.13377
},{
x:-179.09003,y:-122.28787
},{
x:-175.06766,y:-120.3889
},{
x:-167.6099,y:-116.84991
},
{
x:-160.91172,y:-114.38126
},{
x:-154.69691,y:-112.27513
},{
x:-148.17137,y:-110.04815
},{
x:-142.16372,y:-108.30456
},{
x:-132.78972,y:-105.73232
},{
x:-124.81406,y:-104.12683
},{
x:-115.5609,y:-102.10701
},{
x:-107.98229,y:-100.81226
},{
x:-100.86979,y:-99.793728
},{
x:-89.251556,y:-98.792454
},{
x:-83.34749,y:-98.844244
},{
x:-76.13141,y:-99.500251
},{
x:-64.323279,y:-100.55331
},{
x:-54.500434,y:-101.62364
},{
x:-41.035021,y:-102.50407
},{
x:-30.124584,y:-103.07376
},{
x:-16.866332,y:-103.86788
},{
x:-2.503226,y:-104.54115
},{
x:14.27675,
y:-104.81736
},{
x:44.53121,y:-104.81736
},{
x:60.69332,y:-103.81456
},{
x:77.75875,y:-102.61827
},{
x:99.584922,y:-100.56749
},{
x:114.25777,y:-98.44347
},{
x:124.99996,y:-96.490345
},{
x:133.59371,y:-94.244251
},{
x:143.55465,y:-91.461048
},{
x:153.39352,y:-88.213977
},{
x:165.82027,y:-83.087024
},{
x:179.88277,y:-76.299915
},{
x:189.08688,y:-70.513782
},{
x:197.48531,y:-64.239368
},{
x:205.1025,y:-56.988391
},{
x:212.18258,y:-48.589954
},{
x:217.65133,y:-39.703235
},{
x:222.21676,y:-30.035266
},{
x:224.41402,y:-22.857532
},{
x:226.36715,
y:-13.921985
},{
x:227.39254,y:-6.378039
},{
x:227.39254,y:2.30172
},{
x:225.94268,y:11.106028
},{
x:222.76622,y:22.568892
},{
x:217.58721,y:35.550931
},{
x:214.06549,y:42.180057
},{
x:208.33406,y:48.636549
},{
x:202.39547,y:55.541889
},{
x:194.00548,y:62.619862
},{
x:186.96203,y:67.695287
},{
x:175.84444,y:74.842314
},{
x:166.45317,y:79.710578
},{
x:158.54656,y:83.301355
},{
x:150.60542,y:86.408758
},{
x:139.03897,y:89.861427
},{
x:125.02114,y:93.901051
},{
x:114.52502,y:96.11076
},{
x:101.61203,y:98.113308
},{
x:90.04559,y:99.494376
},
{
x:78.168405,y:100.80639
},{
x:61.975384,y:102.53273
},{
x:42.744013,y:103.3959
},{
x:30.141768,y:103.77569
},{
x:-0.069093,y:103.77569
},{
x:-16.952649,y:102.878
},{
x:-35.182746,y:102.4982
},{
x:-51.582928,y:101.11713
},{
x:-74.543182,y:99.56343
},{
x:-79.445973,y:98.907422
},{
x:-99.851252,y:98.907422
},{
x:-111.48675,y:101.01355
},{
x:-119.77316,y:102.63631
},{
x:-130.16569,y:104.98412
},{
x:-143.04415,y:108.26416
},{
x:-154.36891,y:111.78588
},{
x:-163.17322,y:114.96234
},{
x:-172.18469,y:118.69122
},{
x:-178.71023,y:122.35105
},
{
x:-182.09385,y:123.00706
},{
x:-183.78566,y:122.31653
},{
x:-184.95956,y:120.76283
},{
x:-184.89046,y:117.93164
},{
x:-183.71655,y:115.86003
},{
x:-176.84574,y:109.88692
},{
x:-168.3867,y:103.11968
},{
x:-160.92893,y:97.491828
},{
x:-152.57347,y:91.967556
},{
x:-141.62851,y:85.165796
},{
x:-132.06461,y:80.263005
},{
x:-120.80891,y:75.809061
},{
x:-111.38312,y:72.494498
},{
x:-102.57881,y:70.112156
},{
x:-96.674746,y:68.351294
},{
x:-94.11977,y:67.211913
},{
x:-94.913884,y:66.694013
},{
x:-101.95733,y:64.242617
},{
x:-106.37675,y:61.100688
},
{
x:-107.8614,y:59.754146
},{
x:-109.27699,y:59.616039
},{
x:-114.90484,y:59.8232
},{
x:-122.0864,y:59.8232
},{
x:-129.57869,y:57.130117
},{
x:-132.09914,y:55.162095
},{
x:-133.20399,y:53.401234
},{
x:-141.45587,y:53.401234
},{
x:-147.70521,y:51.985639
},{
x:-152.91874,y:49.87951
},{
x:-156.57857,y:47.531695
},{
x:-159.89313,y:44.251659
},{
x:-162.03379,y:41.454996
},{
x:-163.00053,y:41.558576
},{
x:-164.69234,y:42.628904
},{
x:-170.00945,y:42.628904
},{
x:-176.43142,y:41.385943
},{
x:-181.23063,y:39.0036
},{
x:-184.99404,y:36.103358
},
{
x:-186.02984,y:34.791343
},{
x:-186.92754,y:35.447351
},{
x:-192.93518,y:35.447351
},{
x:-201.8776,y:33.237642
},{
x:-204.77784,y:31.131513
},{
x:-210.06042,y:25.814402
},{
x:-211.78676,y:21.084244
},{
x:-212.75351,y:20.635397
},{
x:-216.6205,y:18.598322
},{
x:-220.21127,y:14.247958
},{
x:-222.52456,y:9.20706
},{
x:-223.24962,y:5.85797
},{
x:-224.9069,y:3.959001
}],innerVertices:[]
},init:function(b,c,d){
this.outterVertices=JSON.parse(JSON.stringify(this.baseLayout.outterVertices));
this.innerVertices=JSON.parse(JSON.stringify(this.baseLayout.innerVertices));

this.baseLayout.center={
x:ig.system.width/2,y:ig.system.height/2
};
var e=new PolygonArea(this.baseLayout.outterVertices,this.innerVertices);
this.baseLayout.area=e.fnGetArea();
this.dimension={
width:this.baseLayout.image.width,height:this.baseLayout.image.height,center:{
x:0,y:0
}
};
this.parent(b,c,d)
}
})
});
ig.baked=!0;

ig.module("game.entities.shapes.food-zf").requires("game.entities.shapes.shape").defines(function(){
EntityFoodZf=EntityShape.extend({
name:"FoodZf",baseLayout:{
image:new ig.Image("media/graphics/game/food/zf.png"),outterVertices:[{
x:-67.269846,y:-158.30562
},{
x:-64.460359,y:-159.56831
},{
x:-62.503189,y:-159.28421
},{
x:-53.790623,y:-156.7904
},{
x:-47.224632,y:-154.13874
},{
x:-39.585353,y:-150.50851
},{
x:-32.987794,y:-146.6573
},{
x:-25.474785,y:-141.70124
},{
x:-22.097087,y:-138.82862
},{
x:-19.98208,y:-136.90302
},
{
x:-19.382302,y:-140.47012
},{
x:-18.24588,y:-141.60654
},{
x:-14.363107,y:-141.60654
},{
x:-12.374369,y:-140.21758
},{
x:-8.270624,y:-137.21869
},{
x:-3.472399,y:-132.673
},{
x:0.757614,y:-128.00105
},{
x:3.219861,y:-124.46551
},{
x:3.819639,y:-122.95028
},{
x:4.261581,y:-123.36066
},{
x:7.86025,y:-127.71694
},{
x:13.668627,y:-132.35733
},{
x:19.98208,y:-136.65048
},{
x:24.212094,y:-138.63922
},{
x:27.053148,y:-138.63922
},{
x:28.473675,y:-137.21869
},{
x:28.631511,y:-133.93569
},{
x:29.073453,y:-133.68316
},{
x:31.88294,y:-135.8613
},
{
x:40.185131,y:-140.65952
},{
x:48.582024,y:-144.51073
},{
x:59.914673,y:-148.45664
},{
x:67.301414,y:-150.47694
},{
x:71.941802,y:-151.39239
},{
x:75.414201,y:-151.39239
},{
x:77.118834,y:-150.85575
},{
x:77.434506,y:-149.65619
},{
x:77.434506,y:-133.80942
},{
x:76.298085,y:-123.96044
},{
x:74.309347,y:-113.73264
},{
x:72.19434,y:-106.53531
},{
x:70.047766,y:-100.7585
},{
x:69.542689,y:-99.843045
},{
x:70.142468,y:-99.622074
},{
x:71.562995,y:-100.53753
},{
x:73.141358,y:-100.53753
},{
x:74.719721,y:-98.485653
},{
x:75.572037,y:-95.928704
},
{
x:74.214645,y:-91.319883
},{
x:72.19434,y:-85.70091
},{
x:70.142468,y:-82.070674
},{
x:74.530318,y:-81.028954
},{
x:81.917058,y:-79.22962
},{
x:86.304908,y:-77.304017
},{
x:92.365824,y:-73.831617
},{
x:96.311732,y:-70.832727
},{
x:101.80444,y:-65.340022
},{
x:106.09758,y:-59.910452
},{
x:109.19118,y:-55.049093
},{
x:111.65342,y:-47.820189
},{
x:112.91611,y:-42.95883
},{
x:113.54746,y:-36.929482
},{
x:113.54746,y:-28.816694
},{
x:112.31634,y:-21.082714
},{
x:111.33775,y:-16.473893
},{
x:109.25431,y:-11.738803
},{
x:107.20244,y:-7.571923
},
{
x:104.10885,y:-3.436612
},{
x:100.19451,y:1.109075
},{
x:96.090761,y:4.834012
},{
x:92.8709,y:7.422528
},{
x:88.48305,y:9.884775
},{
x:83.558556,y:12.410157
},{
x:81.696087,y:12.915233
},{
x:82.548404,y:16.482334
},{
x:82.548404,y:21.848769
},{
x:81.285713,y:31.129546
},{
x:79.328542,y:37.253596
},{
x:77.213535,y:41.578311
},{
x:74.340914,y:46.534372
},{
x:71.184187,y:50.795953
},{
x:67.901192,y:54.047382
},{
x:64.902301,y:56.635898
},{
x:64.397225,y:57.519781
},{
x:65.912454,y:60.834344
},{
x:67.648653,y:66.54802
},{
x:68.564104,y:71.788186
},
{
x:68.564104,y:79.111792
},{
x:67.206712,y:85.804053
},{
x:65.249541,y:91.517728
},{
x:62.976698,y:96.726327
},{
x:57.326157,y:103.57642
},{
x:53.127711,y:107.86957
},{
x:48.834562,y:110.74219
},{
x:44.478279,y:113.07817
},{
x:41.00588,y:114.4987
},{
x:39.522218,y:114.7828
},{
x:40.248266,y:117.40289
},{
x:40.248266,y:123.71634
},{
x:39.174979,y:130.4086
},{
x:37.154673,y:136.24855
},{
x:33.84011,y:141.96222
},{
x:29.641664,y:146.98142
},{
x:24.875006,y:151.243
},{
x:19.887378,y:154.65226
},{
x:13.352954,y:157.52488
},{
x:7.576144,y:158.88228
},
{
x:-2.30441,y:158.88228
},{
x:-7.355173,y:158.44033
},{
x:-13.384521,y:156.42003
},{
x:-18.340582,y:153.76838
},{
x:-22.728432,y:150.89576
},{
x:-27.779195,y:146.3185
},{
x:-32.451151,y:140.09975
},{
x:-35.57631,y:133.66003
},{
x:-37.407212,y:126.58896
},{
x:-37.722884,y:118.57088
},{
x:-37.280942,y:112.88877
},{
x:-36.491761,y:109.95301
},{
x:-39.711622,y:108.09054
},{
x:-45.614701,y:103.19762
},{
x:-51.012704,y:96.568491
},{
x:-55.463688,y:88.83451
},{
x:-58.146906,y:80.374483
},{
x:-58.715117,y:73.650655
},{
x:-58.715117,y:66.484885
},
{
x:-57.452426,y:62.0339
},{
x:-60.451317,y:60.297701
},{
x:-66.543799,y:55.373207
},{
x:-72.352176,y:48.965052
},{
x:-76.361219,y:43.125107
},{
x:-78.760331,y:37.884941
},{
x:-80.717502,y:32.297535
},{
x:-81.822356,y:24.626689
},{
x:-81.822356,y:15.503749
},{
x:-81.538251,y:12.883666
},{
x:-84.537141,y:12.347022
},{
x:-90.029846,y:9.190295
},{
x:-96.090761,y:4.960282
},{
x:-101.7413,y:-0.721827
},{
x:-106.69736,y:-7.161549
},{
x:-110.58014,y:-14.674559
},{
x:-112.94768,y:-22.029732
},{
x:-113.76843,y:-28.75356
},{
x:-113.76843,y:-39.26546
},
{
x:-111.87439,y:-47.820189
},{
x:-109.25431,y:-54.638719
},{
x:-105.33997,y:-61.173143
},{
x:-100.76272,y:-66.665848
},{
x:-95.396281,y:-71.653476
},{
x:-87.599166,y:-76.388566
},{
x:-80.906906,y:-79.639994
},{
x:-72.415311,y:-81.565598
},{
x:-62.155949,y:-81.565598
},{
x:-65.37581,y:-87.942186
},{
x:-68.753508,y:-96.78102
},{
x:-70.489707,y:-103.94679
},{
x:-70.489707,y:-107.64016
},{
x:-70.079333,y:-109.18696
},{
x:-69.100748,y:-109.66047
},{
x:-65.72305,y:-109.59737
},{
x:-64.776032,y:-108.77662
},{
x:-65.533647,y:-111.23887
},
{
x:-67.774923,y:-120.89845
},{
x:-68.658806,y:-127.14877
},{
x:-69.037613,y:-135.16686
},{
x:-69.037613,y:-146.08913
},{
x:-68.437835,y:-155.36991
}],innerVertices:[]
},init:function(b,c,d){
this.outterVertices=JSON.parse(JSON.stringify(this.baseLayout.outterVertices));
this.innerVertices=JSON.parse(JSON.stringify(this.baseLayout.innerVertices));
this.baseLayout.center={
x:ig.system.width/2,y:ig.system.height/2
};
var e=new PolygonArea(this.baseLayout.outterVertices,this.innerVertices);
this.baseLayout.area=e.fnGetArea();

this.dimension={
width:this.baseLayout.image.width,height:this.baseLayout.image.height,center:{
x:0,y:0
}
};
this.parent(b,c,d)
}
})
});
ig.baked=!0;

ig.module("game.entities.shapes.food-zg").requires("game.entities.shapes.shape").defines(function(){
EntityFoodZg=EntityShape.extend({
name:"FoodZg",baseLayout:{
image:new ig.Image("media/graphics/game/food/zg.png"),outterVertices:[{
x:-39.340645,y:-114.57051
},{
x:-36.116072,y:-114.95923
},{
x:-30.401786,y:-114.42351
},{
x:-26.383929,y:-113.03958
},{
x:-21.026786,y:-110.49494
},{
x:-16.741071,y:-107.3253
},{
x:-12.857143,y:-103.44137
},{
x:-11.919643,y:-103.44137
},{
x:-9.508929,y:-105.31637
},{
x:-5.669643,y:-108.44137
},
{
x:-2.901786,y:-111.0753
},{
x:-0.758929,y:-114.55744
},{
x:0.580357,y:-117.6378
},{
x:1.294643,y:-120.1378
},{
x:1.294643,y:-124.11101
},{
x:-0.446429,y:-127.6378
},{
x:-2.455357,y:-131.47708
},{
x:-2.767857,y:-133.21816
},{
x:-2.589286,y:-135.49494
},{
x:-1.834844,y:-136.43244
},{
x:-0.401786,y:-136.87887
},{
x:1.473214,y:-136.87887
},{
x:2.857143,y:-136.16458
},{
x:7.723214,y:-133.35208
},{
x:13.303571,y:-129.11101
},{
x:17.767857,y:-124.60208
},{
x:21.160714,y:-120.67351
},{
x:23.571429,y:-116.0753
},{
x:23.75,y:-114.42351
},{
x:24.419643,
y:-114.42351
},{
x:25.178572,y:-116.20923
},{
x:25.3125,y:-121.96816
},{
x:25.803572,y:-133.03958
},{
x:30.089286,y:-187.19137
},{
x:31.630402,y:-188.4208
},{
x:36.302357,y:-189.05214
},{
x:45.141192,y:-189.05214
},{
x:52.022856,y:-188.6102
},{
x:54.800776,y:-187.41064
},{
x:58.210041,y:-184.75899
},{
x:59.03079,y:-182.80182
},{
x:58.273175,y:-170.55372
},{
x:57.452426,y:-163.35639
},{
x:47.792842,y:-84.690757
},{
x:50.12882,y:-84.438218
},{
x:53.411816,y:-82.417913
},{
x:56.505408,y:-79.071783
},{
x:57.957502,y:-76.925209
},{
x:63.829014,
y:-88.605098
},{
x:72.54158,y:-105.33575
},{
x:81.380415,y:-121.62446
},{
x:93.944187,y:-145.11051
},{
x:98.99495,y:-154.07561
},{
x:101.836,y:-154.95949
},{
x:105.24527,y:-154.95949
},{
x:109.60155,y:-153.6968
},{
x:117.3671,y:-149.90873
},{
x:120.90263,y:-146.87827
},{
x:123.42801,y:-142.58512
},{
x:123.49111,y:-139.6178
},{
x:123.17544,y:-137.21869
},{
x:115.22048,y:-123.39223
},{
x:99.37496,y:-97.19137
},{
x:84.017817,y:-71.298513
},{
x:83.716352,y:-70.043545
},{
x:87.315021,y:-68.907123
},{
x:92.997129,y:-64.677109
},{
x:98.363564,
y:-58.300521
},{
x:100.82581,y:-53.060355
},{
x:102.46731,y:-47.188843
},{
x:102.46731,y:-43.400771
},{
x:106.12911,y:-40.87539
},{
x:109.85405,y:-36.897914
},{
x:114.21033,y:-29.700577
},{
x:116.67258,y:-20.54607
},{
x:117.6196,y:-14.358885
},{
x:117.6196,y:-2.300189
},{
x:115.34675,y:12.473292
},{
x:111.17987,y:27.562445
},{
x:103.39282,y:58.612202
},{
x:99.107103,y:75.040774
},{
x:95.267817,y:90.219345
},{
x:88.303532,y:116.91577
},{
x:79.107103,y:148.88006
},{
x:71.517817,y:171.55863
},{
x:69.821389,y:174.2372
},{
x:52.678532,y:181.7372
},
{
x:38.214246,y:185.66577
},{
x:27.767817,y:187.71935
},{
x:19.37496,y:188.96935
},{
x:3.74996,y:189.14792
},{
x:-3.214326,y:189.14792
},{
x:-15.803611,y:188.70149
},{
x:-33.482183,y:186.55863
},{
x:-45.267897,y:184.32649
},{
x:-57.678612,y:181.55863
},{
x:-67.589326,y:178.07649
},{
x:-71.428612,y:176.38006
},{
x:-74.464326,y:168.07649
},{
x:-80.089326,y:149.50506
},{
x:-84.642897,y:133.96935
},{
x:-90.62504,y:113.52292
},{
x:-96.87504,y:92.987202
},{
x:-102.67861,y:73.790774
},{
x:-110.71433,y:46.647916
},{
x:-117.94647,y:22.897916
},
{
x:-122.67861,y:9.237202
},{
x:-123.12504,y:-1.030655
},{
x:-123.12504,y:-3.709227
},{
x:-122.32147,y:-10.584227
},{
x:-119.37504,y:-18.173512
},{
x:-116.60718,y:-24.06637
},{
x:-114.46433,y:-27.905655
},{
x:-112.85718,y:-29.602084
},{
x:-111.25004,y:-33.798512
},{
x:-109.55361,y:-38.352084
},{
x:-106.60718,y:-42.459227
},{
x:-103.48218,y:-45.673512
},{
x:-100.08933,y:-47.548512
},{
x:-99.196469,y:-48.619941
},{
x:-97.946469,y:-55.584227
},{
x:-95.267897,y:-61.923513
},{
x:-91.964326,y:-66.030655
},{
x:-87.589326,y:-69.423513
},{
x:-83.214326,
y:-71.744941
},{
x:-79.37504,y:-72.548513
},{
x:-76.607183,y:-72.905655
},{
x:-74.464326,y:-76.56637
},{
x:-70.357183,y:-81.298513
},{
x:-69.285754,y:-82.369941
},{
x:-70.892897,y:-83.352084
},{
x:-75.803612,y:-83.619941
},{
x:-77.857183,y:-85.94137
},{
x:-77.794043,y:-88.436883
},{
x:-76.073322,y:-90.083637
},{
x:-73.708565,y:-92.043437
},{
x:-71.618011,y:-92.81637
},{
x:-71.737934,y:-93.776848
},{
x:-75.115472,y:-96.956009
},{
x:-78.876304,y:-102.99045
},{
x:-79.821464,y:-106.03066
},{
x:-79.464321,y:-109.02173
},{
x:-78.97325,y:-109.93756
},
{
x:-78.106543,y:-110.79212
},{
x:-73.392892,y:-110.79212
},{
x:-72.276821,y:-109.42351
},{
x:-70.937535,y:-109.51281
},{
x:-70.714321,y:-114.70353
},{
x:-70.10464,y:-115.74114
},{
x:-69.088686,y:-116.55872
},{
x:-66.008329,y:-116.55872
},{
x:-62.946464,y:-114.69138
},{
x:-60.625035,y:-113.12888
},{
x:-59.821464,y:-112.19138
},{
x:-59.330392,y:-112.45924
},{
x:-58.080392,y:-114.73602
},{
x:-56.562535,y:-115.80745
},{
x:-55.491107,y:-115.80745
},{
x:-52.991107,y:-113.61995
},{
x:-51.696464,y:-111.11995
},{
x:-51.473249,y:-109.51281
},
{
x:-50.758964,y:-109.51281
},{
x:-49.241107,y:-110.94138
},{
x:-45.446464,y:-112.77174
},{
x:-41.428607,y:-113.88781
}],innerVertices:[]
},init:function(b,c,d){
this.outterVertices=JSON.parse(JSON.stringify(this.baseLayout.outterVertices));
this.innerVertices=JSON.parse(JSON.stringify(this.baseLayout.innerVertices));
this.baseLayout.center={
x:ig.system.width/2,y:ig.system.height/2
};
var e=new PolygonArea(this.baseLayout.outterVertices,this.innerVertices);
this.baseLayout.area=e.fnGetArea();
this.dimension={
width:this.baseLayout.image.width,
height:this.baseLayout.image.height,center:{
x:0,y:0
}
};
this.parent(b,c,d)
}
})
});
ig.baked=!0;

ig.module("game.app.settings").requires("impact.game","game.entities.shapes.food-a","game.entities.shapes.food-b","game.entities.shapes.food-c","game.entities.shapes.food-d","game.entities.shapes.food-e","game.entities.shapes.food-f","game.entities.shapes.food-g","game.entities.shapes.food-h","game.entities.shapes.food-i","game.entities.shapes.food-j","game.entities.shapes.food-k","game.entities.shapes.food-l","game.entities.shapes.food-m","game.entities.shapes.food-n","game.entities.shapes.food-o",
"game.entities.shapes.food-p","game.entities.shapes.food-q","game.entities.shapes.food-r","game.entities.shapes.food-s","game.entities.shapes.food-t","game.entities.shapes.food-u","game.entities.shapes.food-v","game.entities.shapes.food-w","game.entities.shapes.food-x","game.entities.shapes.food-y","game.entities.shapes.food-z","game.entities.shapes.food-za","game.entities.shapes.food-zb","game.entities.shapes.food-zc","game.entities.shapes.food-zd","game.entities.shapes.food-ze","game.entities.shapes.food-zf",
"game.entities.shapes.food-zg").defines(function(){
ig.Game.inject({
settings:{
shapeIndex:[{
sliceLimit:1,shapeLimit:2,timeLimit:60,shape:EntityFoodF
},{
sliceLimit:1,shapeLimit:2,timeLimit:60,shape:EntityFoodA
},{
sliceLimit:1,shapeLimit:2,timeLimit:50,shape:EntityFoodE
},{
sliceLimit:2,shapeLimit:4,timeLimit:50,shape:EntityFoodG
},{
sliceLimit:2,shapeLimit:4,timeLimit:40,shape:EntityFoodB
},{
sliceLimit:2,shapeLimit:4,timeLimit:40,shape:EntityFoodC
},{
sliceLimit:2,shapeLimit:3,timeLimit:40,shape:EntityFoodD
},
{
sliceLimit:2,shapeLimit:3,timeLimit:40,shape:EntityFoodH
},{
sliceLimit:2,shapeLimit:3,timeLimit:40,shape:EntityFoodI
},{
sliceLimit:2,shapeLimit:3,timeLimit:40,shape:EntityFoodJ
},{
sliceLimit:2,shapeLimit:3,timeLimit:40,shape:EntityFoodK
},{
sliceLimit:2,shapeLimit:3,timeLimit:40,shape:EntityFoodL
},{
sliceLimit:2,shapeLimit:3,timeLimit:40,shape:EntityFoodM
},{
sliceLimit:2,shapeLimit:4,timeLimit:30,shape:EntityFoodN
},{
sliceLimit:3,shapeLimit:4,timeLimit:30,shape:EntityFoodO
},{
sliceLimit:3,shapeLimit:4,timeLimit:30,
shape:EntityFoodP
},{
sliceLimit:3,shapeLimit:4,timeLimit:30,shape:EntityFoodQ
},{
sliceLimit:3,shapeLimit:4,timeLimit:30,shape:EntityFoodR
},{
sliceLimit:3,shapeLimit:4,timeLimit:30,shape:EntityFoodS
},{
sliceLimit:3,shapeLimit:4,timeLimit:30,shape:EntityFoodZa
},{
sliceLimit:3,shapeLimit:4,timeLimit:30,shape:EntityFoodT
},{
sliceLimit:3,shapeLimit:4,timeLimit:30,shape:EntityFoodU
},{
sliceLimit:3,shapeLimit:4,timeLimit:30,shape:EntityFoodV
},{
sliceLimit:3,shapeLimit:4,timeLimit:30,shape:EntityFoodX
},{
sliceLimit:3,
shapeLimit:5,timeLimit:30,shape:EntityFoodW
},{
sliceLimit:3,shapeLimit:4,timeLimit:20,shape:EntityFoodY
},{
sliceLimit:4,shapeLimit:6,timeLimit:20,shape:EntityFoodZ
},{
sliceLimit:4,shapeLimit:6,timeLimit:15,shape:EntityFoodZb
},{
sliceLimit:4,shapeLimit:6,timeLimit:15,shape:EntityFoodZc
},{
sliceLimit:4,shapeLimit:6,timeLimit:13,shape:EntityFoodZe
},{
sliceLimit:2,shapeLimit:3,timeLimit:13,shape:EntityFoodZd
},{
sliceLimit:2,shapeLimit:4,timeLimit:6,shape:EntityFoodZf
},{
sliceLimit:3,shapeLimit:3,timeLimit:6,
shape:EntityFoodZg
}],levelCount:0,colours:{
bg:"#D1D1D1",cutLine:"#6d1a2d",shapePercentage:"#6d1a2d",shapePercentageShadoe:"white",shapeShadow:"rgba(0,0,0,0.2)",sliceLine:"#6d1a2d",slicer:"#6d1a2d",slicerStroke:"white",status:"#FFF2C4",progress:"#FFF2C4",dialog:"#FFF2C4",levelDialog:"#FFF2C4",levelTileNumber:"#561920",startCounter:{
r:71,g:31,b:9
},startCounterShadow:{
r:255,g:242,b:196
},mainmenuButtonCaption:"#FFF2C4",tutorialFont:"#FFF2C4",tutorialBox:"rgba(86,23,32,0.8)",penaltyMessage:{
r:255,g:0,
b:0
},penaltyMessageShadow:{
r:255,g:255,b:255
},pieceInfo:"#FFF2C4",pieceInfoShadow:"rgba(86,23,32,0.8)"
},sliceLineDashed:[5,5],slicerStrokeWidth:3,moveAwaySpeed:0.5,moveAwayDelay:0.5,resultDelay:1.5,sliceTolerance:[2.5,10,20],startCounterFontSize:28,startCounterInfoFontSize:18,dialogAnimationSpeed:0.5,dialogCaptionSize:26,scoreStep:100,enIdx:{
levelsplasher:200,configGaugeBtn:65,configGauge:64,configButton:63,configDialog:62,configAnchor:61,config:60,lightSpin:1,levelSelector:50,btnMainMenu:3,bgFront:2,
mainmenuControl:0,endGameNext:107,endGameReplay:106,endGameHome:105,endGameScore:104,endGameDuration:103,endGameStar:104,endGameStarFrame:103,endGameDialogUi:102,endGameDialog:101,endGame:100,penaltyMessage:62,penaltyAnchor:61,penalty:60,levelSelectTile:64,levelSelectClose:63,levelSelectNav:62,levelSelectDialog:61,levelSelect:60,unpauseButton:61,pauseOverlay:60,startCounter:55,btnConfig:54,progress:53,gameStatus:53,slicePadDesignButton:52,slicer:51,slicePad:50,tutorialPad:49,shapePercentage:48,shape:3,
shapeShadow:2,gameController:0
}
}
})
});
ig.baked=!0;
ig.module("game.app.states").requires("impact.game").defines(function(){
ig.Game.inject({
states:{
isPaused:!1,isPusedReset:function(){
this.isPaused=!1
}
}
})
});
ig.baked=!0;
ig.module("game.app.querystring").requires("impact.game").defines(function(){
ig.Game.inject({
queryString:!0,init:function(){
this.queryString=this.queryString?QueryString:!1;
QueryString=!1
}
})
});

QueryString=function(){
for(var b={

},c=window.location.search.substring(1).split("&"),d=0;
d<c.length;
d++){
var e=c[d].split("=");
if("undefined"===typeof b[e[0]])b[e[0]]=decodeURIComponent(e[1]);
else if("string"===typeof b[e[0]]){
var f=[b[e[0]],decodeURIComponent(e[1])];
b[e[0]]=f
}else b[e[0]].push(decodeURIComponent(e[1]))
}return b
}();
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
},refreshPos:function(){
this.pos=ig.game.io.getClickPos()
},update:function(){
this.parent();
this.refreshPos();
var b=null,c=-1;
for(a=this.objectArray.length-1;
-1<a;
a--)this.objectArray[a].zIndex>c&&(c=this.objectArray[a].zIndex,b=this.objectArray[a]);
if(null!=b)null!=this.hoveringItem?this.hoveringItem!=b&&("function"==typeof this.hoveringItem.leave&&this.hoveringItem.leave(),"function"==typeof b.over&&
b.over()):"function"==typeof b.over&&b.over(),this.hoveringItem=b,this.clickObject(b),this.objectArray=[];
else if(null!=this.hoveringItem&&"function"==typeof this.hoveringItem.leave&&(this.hoveringItem.leave(),this.hoveringItem=null),this.isReleased){
for(b=0;
b<this.clickedObjectList.length;
b++)c=this.clickedObjectList[b],"function"==typeof c.releasedOutside&&c.releasedOutside();
this.clickedObjectList=[]
}this.isFirstPressed=ig.input.pressed("click");
this.isReleased=ig.input.released("click");
this.isPressed=
ig.input.state("click")
},addToClickedObjectList:function(b){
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
x:20,y:20
},init:function(b,c,d){
this.parent(b,c,d)
}
})
});
ig.baked=!0;

ig.module("game.app.pointer").requires("game.entities.pointer-selector").defines(function(){
PointerApp=EntityPointerSelector.extend({
name:"PointerApp",size:{
x:1,y:1
},init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent();
document.body.style.cursor=this.hoveringItem&&this.hoveringItem.cursor?this.hoveringItem.cursor:"inherit"
},fnLetGo:function(){
this.prefClickedObject=this.hoveringItem=null;
this.clickedObjectList=[]
},fnGetCenter:function(b){
var c={

},c={
x:this.pos.x+this.size.x/2,
y:this.pos.y+this.size.y/2
};
b&&(c.x-=ig.game.screen.x,c.y-=ig.game.screen.y);
return c
},fnSetCenter:function(b,c,d,e){
if(!b||!c)return!1;
switch(b){
case "x":if("number"!=typeof c)return!1;
this.pos.x=c-this.size.x/2+(d&&"number"==typeof d?d:0);
break;
case "y":if("number"!=typeof c)return!1;
this.pos.y=c-this.size.y/2+(d&&"number"==typeof d?d:0);
break;
case "both":if("object"!=typeof c||!c.x||!c.y)return!1;
b={
x:0,y:0
};
b.x=d&&d.x?d.x:0;
b.y=d&&d.y?d.y:0;
this.pos={
x:c.x-this.size.x/2+b.x,y:c.y-this.size.y/
2+b.y
}
}e?(this.pos.x-=ig.game.screen.x,this.pos.y-=ig.game.screen.y):(this.pos.x+=ig.game.screen.x,this.pos.y+=ig.game.screen.y);
return this
},check:function(b){
b.disablePointer||this.parent(b)
}
})
});
ig.baked=!0;

ig.module("game.app.controller").requires("impact.entity","game.app.pointer").defines(function(){
Controller=ig.Entity.extend({
name:"Controller",_wmDrawBox:!0,_wmBoxColor:"rgba(0, 0, 255, 0.7)",size:{
x:20,y:20
},pos:{
x:550,y:466
},zIndex:1E3,s:{

},init:function(){
ig.global.wm||(ig.game.controller=this,ig.game.pointer=ig.game.spawnEntity(PointerApp,ig.system.width/2,ig.system.height/2),ig.game.sortEntitiesDeferred())
},fnGetState:function(b){
return b?void 0!==ig.game.states[b]?ig.game.states[b]:!1:ig.game.states
},
fnGetLocalState:function(b){
return b?void 0!==this.states[b]?this.states[b]:!1:this.states
},fnGetSetting:function(b){
return b?ig.game.settings[b]?ig.game.settings[b]:!1:ig.game.settings
},fnSpawn:function(b,c,d,e){
return ig.game.spawnEntity(b,c,d,e)
},fnGetHelper:function(){
return ig.game.helper
}
})
});
ig.baked=!0;

ig.module("game.entities.slice-pad").requires("game.app.entity").defines(function(){
EntitySlicePad=Entity.extend({
name:"SlicePad",size:{
x:640,y:480
},pos:{
x:0,y:0
},type:ig.Entity.TYPE.A,shapeIdSeq:0,slicers:{

},sliceCount:0,sliceLineColor:"green",sliceLineDashed:[5,5],slicerColor:"green",slicerStrokeColor:"black",slicerStrokeWidth:2,screenLine:[],isSliceNewShape:!1,requestSlideSound:!1,requestDelayResult:!1,requestDelayResultTimer:!1,shapes:[],shapeIndex:[],shapeCount:1,shapeLimit:0,sliceLimit:0,timeLimit:0,
moveAwayDistance:10,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.shapeIndex=this.fnGetSetting("shapeIndex"),this.zIndex=this.fnGetSetting("enIdx").slicePad,ig.game.sortEntitiesDeferred(),this.fnGenerateInitShape(),this._fnPrepareScreenLine(),this.sliceLineColor=this.fnGetSetting("colours").sliceLine||this.sliceLineColor,this.slicerColor=this.fnGetSetting("colours").slicer||this.slicerColor,this.slicerStrokeColor=this.fnGetSetting("colours").slicerStroke||this.slicerStrokeColor,this.sliceLineDashed=
this.fnGetSetting("sliceLineDashed")||this.sliceLineDashed,this.slicerStrokeWidth=this.fnGetSetting("slicerStrokeWidth")||this.slicerStrokeWidth)
},update:function(){
this.parent();
this.fnUpdateSlicerPos();
this.requestSlideSound&&(this.requestSlideSound=!1,ig.soundHandler.sfxPlayer.play("slide"));
this.requestDelayResult&&(this.requestDelayResultTimer?0<this.requestDelayResultTimer.delta()&&(this.requestDelayResultTimer=this.requestDelayResult=!1,this.owner.fnShowEndGame(this.fnGetStarTolerance(),123)):
this.requestDelayResultTimer=new ig.Timer(this.fnGetSetting("resultDelay")))
},draw:function(){
this.parent();
this.fnDrawSlicerLine();
this.fnDrawSlicerNode();
this.fnDrawPieceInfo()
},_fnDrawMoveAwayRegion:function(){
ig.system.context.save();
ig.system.context.beginPath();
for(var b=0;
b<this.testScreenLineIntersects.length;
b++){
var c=this.testScreenLineIntersects[b];
0===b?ig.system.context.moveTo(c.x,c.y):ig.system.context.lineTo(c.x,c.y)
}ig.system.context.closePath();
ig.system.context.strokeStyle="yellow";

ig.system.context.stroke();
ig.system.context.restore();
ig.system.context.save();
for(b=0;
b<this.testPrependicularLines.length;
b++)c=this.testPrependicularLines[b],ig.system.context.beginPath(),ig.system.context.moveTo(c[0].x,c[0].y),ig.system.context.lineTo(c[1].x,c[1].y),ig.system.context.closePath(),ig.system.context.strokeStyle="green",ig.system.context.stroke();
ig.system.context.restore()
},clicked:function(){
this.parent();
this.cursor="pointer";
this.fnCreateSlicer()
},released:function(){
this.parent();

this.cursor="inherit";
this.fnSlice();
this.fnRemoveSlicer()
},fnUpdateSlicerPos:function(){
if(this.slicers.a&&this.slicers.b){
var b=this.fnGetPointer().fnGetCenter();
this.slicers.b={
x:b.x,y:b.y
}
}
},fnGenerateInitShape:function(){
ig.global.wm||(this.sliceLimit=this.shapeIndex[this.owner.layout].sliceLimit,this.shapeLimit=this.shapeIndex[this.owner.layout].shapeLimit,this.timeLimit=this.shapeIndex[this.owner.layout].timeLimit,this.shapes.push(this.fnSpawn(this.shapeIndex[this.owner.layout].shape,0,0,{
owner:this
})))
},
fnDrawSlicerNode:function(){
this.slicers.a&&this.slicers.b&&(ig.system.context.save(),ig.system.context.lineWidth=this.slicerStrokeWidth,ig.system.context.strokeStyle=this.slicerStrokeColor,ig.system.context.fillStyle=this.slicerColor,ig.system.context.beginPath(),ig.system.context.arc(this.slicers.a.x,this.slicers.a.y,5,0,2*Math.PI,!1),ig.system.context.closePath(),ig.system.context.stroke(),ig.system.context.fill(),ig.system.context.beginPath(),ig.system.context.arc(this.slicers.b.x,this.slicers.b.y,
5,0,2*Math.PI,!1),ig.system.context.closePath(),ig.system.context.stroke(),ig.system.context.fill(),ig.system.context.restore())
},fnDrawSlicerLine:function(){
this.slicers.a&&this.slicers.b&&(ig.system.context.save(),this.sliceLineDashed&&ig.system.context.setLineDash(this.sliceLineDashed),ig.system.context.beginPath(),ig.system.context.moveTo(this.slicers.a.x,this.slicers.a.y),ig.system.context.lineTo(this.slicers.b.x,this.slicers.b.y),ig.system.context.strokeStyle=this.sliceLineColor,ig.system.context.lineWidth=
2,ig.system.context.stroke(),ig.system.context.closePath(),ig.system.context.restore())
},fnDrawPieceInfo:function(){
var b=_STRINGS.Game.ShapelimitInfo,b=b.replace("$",ig.game.settings.shapeIndex[this.owner.layout].shapeLimit);
ig.system.context.save();
this.fnGetHelper().fnCtxWrite(b,"nord-regular",20,this.fnGetSetting("colours").pieceInfoShadow,"center",0.5*ig.system.width-2,0.5*ig.system.height-160+2);
this.fnGetHelper().fnCtxWrite(b,"nord-regular",20,this.fnGetSetting("colours").pieceInfo,"center",
0.5*ig.system.width,0.5*ig.system.height-160);
ig.system.context.restore()
},fnCreateSlicer:function(){
if(!this.slicers.a&&!this.slicers.b){
var b=this.fnGetPointer().fnGetCenter();
this.slicers.a={
x:b.x,y:b.y
};
this.slicers.b={
x:b.x,y:b.y
}
}else this.fnRemoveSlicer(),this.fnCreateSlicer()
},fnRemoveSlicer:function(){
this.slicers={

}
},fnSlice:function(){
var b=this;
if(b.slicers.a&&b.slicers.b&&!(b.sliceCount>=b.sliceLimit)&&!(b.shapeCount>=b.shapeLimit)){
if(ig.game.states.isTutorial){
var c=b.fnGetController().tutorialHandler,
d=c.slicerAArea,c=c.slicerBArea,e=!0;
if(b.slicers.a.x<d.x||b.slicers.a.x>d.x+d.width)e=!1;
if(b.slicers.a.y<d.y||b.slicers.a.y>d.y+d.height)e=!1;
if(b.slicers.b.x<c.x||b.slicers.b.x>c.x+c.width)e=!1;
if(b.slicers.b.y<c.y||b.slicers.b.y>c.y+c.height)e=!1;
if(!e)return
}for(d=0;
d<b.shapes.length;
d++){
for(var c=b.shapes[d],e=[],f=c.fnToAbsoluteVertices(c.outterVertices),j=0;
j<f.length;
j++){
var p=f[j];
e.push([p.x,p.y])
}if(c.fnPointInPolygon([b.slicers.a.x,b.slicers.a.y],e)||c.fnPointInPolygon([b.slicers.b.x,
b.slicers.b.y],e))return
}b.isSliceNewShape=!1;
d=[];
for(c=0;
c<b.shapes.length;
c++)e=b.shapes[c].fnSlice(b.slicers.a,b.slicers.b),1<e.length&&(b.isSliceNewShape=!0),d=d.concat(e);
b.isSliceNewShape&&ig.soundHandler.sfxPlayer.play("cut");
b.isSliceNewShape&&b.sliceCount++;
b.fnReplaceNewShapes(d);
b.shapeCount=b.shapes.length;
b.shapeCount>b.shapeLimit?(ig.game.fnPause(),ig.game.controller.fnShowPenalty(1,function(){
b.requestDelayResultTimer=new ig.Timer(0.1);
b.owner.isSucceed=!1;
b.requestDelayResult=!0
})):
b.sliceCount===b.sliceLimit&&b.shapeCount<b.shapeLimit?(ig.game.fnPause(),ig.game.controller.fnShowPenalty(2,function(){
b.requestDelayResultTimer=new ig.Timer(0.1);
b.owner.isSucceed=!1;
b.requestDelayResult=!0
})):b.shapeCount===b.shapeLimit&&(ig.game.states.isTutorial&&(ig.game.states.isTutorial=!1,b.fnGetController().tutorialHandler.kill(),b.fnGetController().tutorialHandler=void 0,(new TutorService).fnUnsetTutor()),b.owner.isSucceed=!0,b.fnMoveAway(),ig.game.fnPause())
}
},fnGetStarTolerance:function(){
for(var b=
0,c=0,d=0,e=0;
e<this.shapes.length;
e++){
var f=this.shapes[e];
0===e?c=d=f.areaPercent:(c=c>f.areaPercent?f.areaPercent:c,d=d<f.areaPercent?f.areaPercent:d)
}c=d-c;
d=this.fnGetSetting("sliceTolerance");
for(e=0;
e<d.length;
e++)if(c<=d[e]){
b=d.length-e;
break
}return b
},fnReplaceNewShapes:function(b){
if(b&&!(1>b.length)){
for(var c=0;
c<this.shapes.length;
c++)this.shapes[c].kill();
this.shapes=[];
for(c=0;
c<b.length;
c++){
var d=b[c];
this.shapes.push(this.fnSpawn(EntityShape,0,0,{
owner:this,shapeId:d.shapeId||
!1,outterVertices:d.outterVertices,innerVertices:d.innerVertices,cutIntersectLines:d.cutIntersectLines,dimension:d.dimension,baseLayout:d.baseLayout,moves:d.moves
}))
}for(b=0;
b<this.shapes.length;
b++);
this._fnPrepareMoveAway()
}
},fnMoveAway:function(){
for(var b=0;
b<this.shapes.length;
b++)this.shapes[b].fnMoveAway()
},_fnPrepareScreenLine:function(){
this.screenLine.push([{
x:this.pos.x,y:this.pos.y
},{
x:this.pos.x+this.size.x,y:this.pos.y
}]);
this.screenLine.push([{
x:this.pos.x+this.size.x,y:this.pos.y
},
{
x:this.pos.x+this.size.x,y:this.pos.y+this.size.y
}]);
this.screenLine.push([{
x:this.pos.x+this.size.x,y:this.pos.y+this.size.y
},{
x:this.pos.x,y:this.pos.y+this.size.y
}]);
this.screenLine.push([{
x:this.pos.x,y:this.pos.y+this.size.y
},{
x:this.pos.x,y:this.pos.y
}])
},testScreenLineIntersects:[],testPrependicularLines:[],_fnPrepareMoveAway:function(){
for(var b=Math.sqrt(this.size.x*this.size.x+this.size.y*this.size.y),c=this.shapes[0].fnAngleTo([this.slicers.a.x,this.slicers.a.y],[this.slicers.b.x,this.slicers.b.y]),
c=this.shapes[0].fnGetLinePointIntersect([this.slicers.a.x,this.slicers.a.y],b,c),c={
x:c[0],y:c[1]
},d=this.shapes[0].fnAngleTo([this.slicers.b.x,this.slicers.b.y],[this.slicers.a.x,this.slicers.a.y]),d=this.shapes[0].fnGetLinePointIntersect([this.slicers.b.x,this.slicers.b.y],b,d),d={
x:d[0],y:d[1]
},b=[],e=0;
e<this.screenLine.length;
e++){
var f=this.screenLine[e];
(f=this.shapes[0].fnGet2LineIntersect(f[0],f[1],c,d))&&b.push(f)
}this.testScreenLineIntersects=b;
this.testPrependicularLines=[];
if(0<b.length&&
this.isSliceNewShape)for(c=0;
c<this.shapes.length;
c++){
d=this.shapes[c];
e=d.fnToAbsoluteVertices([d.centeroid])[0];
f=this._fnGetPrependicularPoint(b[0],b[1],e);
this.testPrependicularLines.push([f,e]);
var j=d.fnAngleTo([f.x,f.y],[e.x,e.y]),p=d.fnDistanceTo([f.x,f.y],[e.x,e.y]),p=p+this.moveAwayDistance,f=d.fnGetLinePointIntersect([f.x,f.y],p,j),f={
x:f[0],y:f[1]
};
d.moves.push({
x:f.x-e.x,y:f.y-e.y
})
}for(b=0;
b<this.shapes.length;
b++){
c=this.shapes[b];
c.moveDiff={
x:0,y:0
};
for(d=0;
d<c.moves.length;
d++)e=
c.moves[d],c.moveDiff={
x:c.moveDiff.x+e.x,y:c.moveDiff.y+e.y
}
}
},_fnGetPrependicularPoint:function(b,c,d){
var e=b.x;
b=b.y;
var f=c.x-e;
c=c.y-b;
d=((d.x-e)*f+(d.y-b)*c)/(f*f+c*c);
return{
x:e+d*f,y:b+d*c
}
},_fnFindShapeByShapeId:function(b){
for(var c=!1,d=0;
d<this.shapes.length;
d++){
var e=this.shapes[d];
if(e.shapeId==b){
c=e;
break
}
}return c
},_fnToAbsolute:function(b,c){
for(var d=JSON.parse(JSON.stringify(b)),e=0;
e<d.length;
e++){
var f=d[e];
f.x+=c.x;
f.y+=c.y
}return d
},_fnGetDimension:function(b){
if(1>b.length)return!1;

for(var c=!1,d=!1,e=!1,f=!1,j=!1,p=!1,m=!1,j=0;
j<b.length;
j++)p=b[j],0===j?(c=e=p.x,d=f=p.y):(c=c>p.x?p.x:c,d=d>p.y?p.y:d,e=e<p.x?p.x:e,f=f<p.y?p.y:f);
p=e-c;
m=f-d;
j={
x:c+0.5*p,y:d+0.5*m
};
return{
x:c,y:d,center:j,width:p,height:m
}
},fnR4D:function(b){
return Math.round(1E4*b)/1E4
}
});
EntityButtonMoveAway=Entity.extend({
name:"ButtonMoveAway",size:{
x:100,y:20
},buttonType:!1,type:ig.Entity.TYPE.A,cursor:"pointer",init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.zIndex=5E3,ig.game.sortEntitiesDeferred())
},
clicked:function(){
this.parent();
this.owner.fnMoveAway()
},draw:function(){
this.parent();
ig.system.context.save();
ig.system.context.strokeStyle="red";
ig.system.context.strokeRect(this.pos.x,this.pos.y,this.size.x,this.size.y);
ig.system.context.restore();
ig.system.context.save();
var b=this.fnGetCenter();
this.fnGetHelper().fnCtxWrite("animate","Arial","12","red","center",b.x,b.y+5);
ig.system.context.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.level-splasher").requires("game.app.entity").defines(function(){
EntityLevelSplasher=Entity.extend({
name:"LevelSplahser",type:ig.Entity.TYPE.A,onStart:!1,alpha:null,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.size={
x:ig.system.width,y:ig.system.height
},this.zIndex=this.fnGetSetting("enIdx").levelsplasher,ig.game.sortEntitiesDeferred())
},fnAnimateIn:function(){
if(this.onStart)this.onStart(this);
this.tween({
alpha:0
},0.25,{
easing:ig.Tween.Easing.Sinusoidal.EaseOut,
onComplete:function(){
if(this.onFinish)this.onFinish();
this.killOnfinish&&this.kill()
}.bind(this)
}).start()
},fnAnimateOut:function(){
if(this.onStart)this.onStart(this);
this.tween({
alpha:1
},0.25,{
easing:ig.Tween.Easing.Sinusoidal.EaseIn,onComplete:function(){
if(this.onFinish)this.onFinish()
}.bind(this)
}).start()
},draw:function(){
this.fnDrawOverlay(this.size.x,this.size.y,"rgba(0,0,0,"+this.fnGetHelper().fnR4D(this.alpha)+")")
}
})
});
ig.baked=!0;

ig.module("game.entities.play-game.status-cuts").requires("game.app.entity").defines(function(){
EntityStatusCuts=Entity.extend({
name:"StatusCuts",size:{
x:130,y:43
},animSheet:new ig.AnimationSheet("media/graphics/game/ui/status.png",130,43),captionPos:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0],!0);
this.currentAnim=this.anims.idle;
ig.global.wm||(this.zIndex=this.fnGetSetting("enIdx").gameStatus,ig.game.sortEntitiesDeferred())
},fnSetFontParams:function(){
this.captionPos=this.fnGetCenter();

this.captionPos.x-=5;
this.captionPos.y+=6
},draw:function(){
this.parent();
ig.global.wm||(ig.system.context.save(),this.fnGetHelper().fnCtxWrite(_STRINGS.Game.Cuts,"nord-bold",13,this.fnGetSetting("colours").status,"right",this.captionPos.x,this.captionPos.y),this.fnGetHelper().fnCtxWrite(ig.game.namedEntities.SlicePad.sliceCount,"nord-bold",13,this.fnGetSetting("colours").status,"right",this.captionPos.x+28,this.captionPos.y),this.fnGetHelper().fnCtxWrite("/","nord-bold",13,this.fnGetSetting("colours").status,
"center",this.captionPos.x+33,this.captionPos.y),this.fnGetHelper().fnCtxWrite(ig.game.namedEntities.SlicePad.sliceLimit,"nord-bold",13,this.fnGetSetting("colours").status,"left",this.captionPos.x+38,this.captionPos.y),ig.system.context.restore())
}
})
});
ig.baked=!0;

ig.module("game.entities.play-game.status-shapes").requires("game.app.entity").defines(function(){
EntityStatusShapes=Entity.extend({
name:"StatusShapes",size:{
x:130,y:43
},animSheet:new ig.AnimationSheet("media/graphics/game/ui/status.png",130,43),captionPos:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0],!0);
this.currentAnim=this.anims.idle;
ig.global.wm||(this.zIndex=this.fnGetSetting("enIdx").gameStatus,ig.game.sortEntitiesDeferred())
},fnSetFontParams:function(){
this.captionPos=
this.fnGetCenter();
this.captionPos.x-=5;
this.captionPos.y+=6
},draw:function(){
this.parent();
ig.global.wm||(ig.system.context.save(),this.fnGetHelper().fnCtxWrite(_STRINGS.Game.Pieces,"nord-bold",13,this.fnGetSetting("colours").status,"right",this.captionPos.x,this.captionPos.y),this.fnGetHelper().fnCtxWrite(ig.game.namedEntities.SlicePad.shapeCount,"nord-bold",13,this.fnGetSetting("colours").status,"right",this.captionPos.x+28,this.captionPos.y),this.fnGetHelper().fnCtxWrite("/","nord-bold",13,this.fnGetSetting("colours").status,
"center",this.captionPos.x+33,this.captionPos.y),this.fnGetHelper().fnCtxWrite(ig.game.namedEntities.SlicePad.shapeLimit,"nord-bold",13,this.fnGetSetting("colours").status,"left",this.captionPos.x+38,this.captionPos.y),ig.system.context.restore())
}
})
});
ig.baked=!0;

ig.module("game.entities.play-game.status-score").requires("game.app.entity").defines(function(){
EntityStatusScore=Entity.extend({
name:"StatusScore",size:{
x:130,y:43
},animSheet:new ig.AnimationSheet("media/graphics/game/ui/status.png",130,43),captionPos:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0],!0);
this.currentAnim=this.anims.idle;
ig.global.wm||(this.zIndex=this.fnGetSetting("enIdx").gameStatus,this.score=(this.score=(new LevelHighscoreService).fnGetHighscore(this.fnGetController().layout))?
this.score.value:0,ig.game.sortEntitiesDeferred())
},fnSetFontParams:function(){
this.captionPos=this.fnGetCenter();
this.captionPos.x-=5;
this.captionPos.y+=6
},draw:function(){
this.parent();
ig.global.wm||(ig.system.context.save(),this.fnGetHelper().fnCtxWrite(_STRINGS.Game.HighScore,"nord-bold",13,this.fnGetSetting("colours").status,"right",this.captionPos.x,this.captionPos.y),this.fnGetHelper().fnCtxWrite(this.score,"nord-bold",13,this.fnGetSetting("colours").status,"center",this.captionPos.x+30,this.captionPos.y),
ig.system.context.restore())
}
})
});
ig.baked=!0;

ig.module("game.entities.play-game.status-star").requires("game.app.entity").defines(function(){
EntityStatusStar=Entity.extend({
name:"StatusStar",size:{
x:48,y:396
},animSheet:new ig.AnimationSheet("media/graphics/game/ui/knife.png",48,396),starImg:new ig.Image("media/graphics/game/ui/knife-star.png"),star:0,starSize:{
x:52,y:26
},captionPos:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0],!0);
this.currentAnim=this.anims.idle;
ig.global.wm||(this.zIndex=this.fnGetSetting("enIdx").gameStatus,
this.star=(this.star=(new LevelStarService).fnGetStar(this.fnGetController().layout))?this.star.value:0,ig.game.sortEntitiesDeferred())
},draw:function(){
this.parent();
var b=this.fnGetCenter();
b.x+=-19;
b.y+=-120;
for(var c=0.5*this.starSize.x,d=this.starSize.y,e=0;
3>e;
e++){
ig.system.context.save();
var f=!e?b.y:b.y+(d+5)*e;
this.starImg.draw(b.x,f,0,0,c,d);
this.star>e&&this.starImg.draw(b.x,f,c,0,c,d);
ig.system.context.restore()
}
}
})
});
ig.baked=!0;

ig.module("game.entities.play-game.btn-pause").requires("game.app.entity").defines(function(){
EntityBtnPause=Entity.extend({
name:"BtnPause",size:{
x:42,y:42
},animSheet:new ig.AnimationSheet("media/graphics/game/ui/button-icon-small.png",42,42),type:ig.Entity.TYPE.B,cursor:"pointer",init:function(){
this.addAnim("idle",0.1,[2],!0);
this.addAnim("hover",0.1,[3],!0);
this.currentAnim=this.anims.idle;
ig.global.wm||(this.zIndex=this.fnGetSetting("enIdx").btnConfig,ig.game.sortEntitiesDeferred())
},over:function(){
ig.game.states.isPaused?
this.cursor="inherit":(this.cursor="pointer",this.parent(),this.currentAnim=this.anims.hover)
},leave:function(){
ig.game.states.isPaused?this.cursor="inherit":(this.cursor="pointer",this.parent(),this.currentAnim=this.anims.idle)
},clicked:function(){
this.parent();
this.currentAnim=this.anims.idle;
this.cursor="inherit";
this.fnGetController().fnTriggerPause()
}
})
});
ig.baked=!0;

ig.module("game.entities.play-game.btn-config").requires("game.app.entity").defines(function(){
EntityBtnConfig=Entity.extend({
name:"BtnConfig",size:{
x:42,y:42
},animSheet:new ig.AnimationSheet("media/graphics/game/ui/button-icon-small.png",42,42),type:ig.Entity.TYPE.B,cursor:"pointer",init:function(){
this.addAnim("idle",0.1,[0],!0);
this.addAnim("hover",0.1,[1],!0);
this.currentAnim=this.anims.idle;
ig.global.wm||(this.zIndex=this.fnGetSetting("enIdx").btnConfig,ig.game.sortEntitiesDeferred())
},over:function(){
ig.game.states.isPaused?
this.cursor="inherit":(this.cursor="pointer",this.parent(),ig.game.states.isPaused||(this.currentAnim=this.anims.hover))
},leave:function(){
ig.game.states.isPaused?this.cursor="inherit":(this.cursor="pointer",this.parent(),this.currentAnim=this.anims.idle)
},clicked:function(){
this.parent();
this.cursor="inherit";
this.currentAnim=this.anims.idle;
this.fnGetController().fnShowConfig()
}
})
});
ig.baked=!0;

ig.module("game.entities.play-game.progress").requires("game.app.entity").defines(function(){
EntityProgress=Entity.extend({
value:0,duration:5,timer:!1,centerPos:{
x:0,y:0
},isTimeUp:!1,onTimeUp:!1,progressFrame:new ig.Image("media/graphics/game/ui/progress-frame.png"),progressBar:new ig.Image("media/graphics/game/ui/progress-bar.png"),firstTutorialDelta:!1,previousTutorialDelta:!1,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.timer=new ig.Timer(this.duration),ig.game.states.isTutorial&&
(this.previousTutorialDelta=this.timer.delta()),this.zIndex=this.fnGetSetting("enIdx").progress,ig.game.sortEntitiesDeferred())
},fnPause:function(){
this.timer.pause()
},fnUnpause:function(){
ig.game.states.isTutorial||this.timer.unpause()
},update:function(){
var b=this;
b.parent();
ig.game.states.isTutorial&&b.previousTutorialDelta!==b.timer.delta()&&!b.firstTutorialDelta&&(b.firstTutorialDelta=!0,b.timer.pause());
0<b.timer.delta()&&!b.isTimeUp&&(console.log("time up..."),b.isTimeUp=!0,ig.game.controller.fnShowPenalty(3,
function(){
b.owner.fnShowEndGame()
}))
},fnDrawProgressTime:function(){
var b=this.timer.countdown(),b=b?_STRINGS.Game.TimeLeft+" : "+(3600*b.h+60*b.m+b.s)+" "+_STRINGS.Game.Second:_STRINGS.Game.TimesUp;
ig.system.context.save();
this.fnGetHelper().fnCtxWrite(b,"nord-regular",12,this.fnGetSetting("colours").progress,"center",this.centerPos.x,this.centerPos.y-12);
ig.system.context.restore()
},fnDrawProgressBar:function(){
var b=this.timer.progress();
this.value=0===b?0.0010:null===b?1:b;
b=this.progressBar.width-
this.progressBar.width*this.value;
b=0===b?0.1:b;
this.progressFrame.draw(this.centerPos.x-0.5*this.progressFrame.width,this.centerPos.y-0.5*this.progressFrame.height,0,0,this.progressFrame.width,this.progressFrame.height);
this.progressBar.draw(this.centerPos.x-0.5*this.progressBar.width,this.centerPos.y-0.5*this.progressBar.height,0,0,b,this.progressBar.height)
},draw:function(){
this.parent();
this.fnDrawProgressBar();
this.fnDrawProgressTime()
}
})
});
ig.baked=!0;

ig.module("game.entities.play-game.start-counter").requires("game.app.entity").defines(function(){
EntityStartCounter=Entity.extend({
name:"StartCounter",type:ig.Entity.TYPE.A,size:{
x:0,y:0
},currentCount:0,maxCount:3,countTimer:!1,counterDuration:1,counterType:1,alpha:0,fontColor:{
r:0,g:0,b:0
},fontColorShadow:{
r:0,g:0,b:0
},fontSize:28,infoFontSize:14,currentPos:{
x:0,y:0
},basePos:{
x:0,y:0
},showPos:{
x:0,y:20
},hidePos:{
x:0,y:40
},init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.size={
x:ig.system.width,
y:ig.system.height
},this.basePos={
x:0.5*ig.system.width,y:0.5*ig.system.height
},this.alpha=0,this.fontColor=this.fnGetSetting("colours").startCounter||this.fontColor,this.fontColorShadow=this.fnGetSetting("colours").startCounterShadow||this.fontColorShadow,this.fontSize=this.fnGetSetting("startCounterFontSize")||this.fontSize,this.infoFontSize=this.fnGetSetting("startCounterInfoFontSize")||this.infoFontSize,this.countTimer=new ig.Timer(this.counterDuration),this.currentCount=2===this.counterType?
this.maxCount:1,this.fnAnimateCount(),this.zIndex=this.fnGetSetting("enIdx").startCounter,ig.game.sortEntitiesDeferred())
},fnAnimateCount:function(){
ig.soundHandler.sfxPlayer.play("tick");
this.currentPos={
x:this.basePos.x+this.hidePos.x,y:this.basePos.y+this.hidePos.y
};
this.alpha=0;
this.tween({
currentPos:{
x:this.basePos.x+this.showPos.x,y:this.basePos.y+this.showPos.y
},alpha:1
},0.25,{
easing:ig.Tween.Easing.Bounce.EaseOut
}).start()
},fnTriggerFinishCount:function(){
this.owner.triggerReadyRequest=!0;

ig.game.states.isTutorial&&(this.owner.tutorialHandler.states.sliceAnimation.clickAndHold=!0)
},fnCountUp:function(){
1===this.counterType&&this.countTimer&&0<this.countTimer.delta()&&(this.currentCount===this.maxCount?(this.countTimer=!1,this.fnTriggerFinishCount()):(this.countTimer.reset(),this.currentCount++,this.fnAnimateCount()))
},fnCountDown:function(){
2===this.counterType&&this.countTimer&&0<this.countTimer.delta()&&(1===this.currentCount?(this.countTimer=!1,this.fnTriggerFinishCount()):(this.countTimer.reset(),
this.currentCount--,this.fnAnimateCount()))
},update:function(){
this.parent();
this.fnCountUp();
this.fnCountDown()
},draw:function(){
this.parent();
var b="",b=1===this.counterType?this.currentCount>this.maxCount-1?_STRINGS.Game.Go:this.currentCount:2>this.currentCount?_STRINGS.Game.Go:this.currentCount;
ig.system.context.save();
var c="rgba("+this.fontColorShadow.r+","+this.fontColorShadow.g+","+this.fontColorShadow.b+","+this.alpha+")";
this.fnGetHelper().fnCtxWrite(b,"nord-bold",this.fontSize,c,"center",
this.currentPos.x-0.05*this.fontSize,this.currentPos.y+0.05*this.fontSize);
ig.system.context.restore();
c="rgba("+this.fontColor.r+","+this.fontColor.g+","+this.fontColor.b+","+this.alpha+")";
ig.system.context.save();
this.fnGetHelper().fnCtxWrite(b,"nord-bold",this.fontSize,c,"center",this.currentPos.x,this.currentPos.y);
ig.system.context.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.play-game.end-game").requires("game.app.entity").defines(function(){
EntityEndGame=Entity.extend({
name:"EndGame",type:ig.Entity.TYPE.A,size:{
x:0,y:0
},isSucceed:!1,star:0,score:0,level:0,anchor:!1,alpha:0,init:function(b,c,d){
this.parent(b,c,d);
this.size={
x:ig.system.width,y:ig.system.height
};
ig.global.wm||(this.isSucceed&&(this.isSucceed=this.star?!0:!1),this.isSucceed||(this.star=0),this.anchor=this.fnSpawn(EntityEndGameAnchor,0.5*ig.system.width,0.5*ig.system.height,{
owner:this
}),
this.anchor.fnHide(!0),this.anchor.fnShow(),this.zIndex=this.fnGetSetting("enIdx").endGame,ig.game.sortEntitiesDeferred())
},draw:function(){
this.parent();
ig.system.context.save();
ig.system.context.fillStyle="rgba(0,0,0,"+this.fnGetHelper().fnR4D(this.alpha)+")";
ig.system.context.fillRect(0,0,this.size.x,this.size.y);
ig.system.context.restore()
}
});
EntityEndGameAnchor=Entity.extend({
name:"EndGameAnchor",showPos:{
x:0,y:0
},hidePos:{
x:0,y:0
},dialog:!1,stars:[],starFrames:[],btnHome:!1,btnReplay:!1,btnNext:!1,
requestReplay:!1,requestHome:!1,buttonReady:!1,durationGauge:!1,scoreGauge:!1,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.showPos={
x:this.pos.x,y:this.pos.y
},this.hidePos={
x:this.pos.x,y:-500
},this.zIndex=this.fnGetSetting("enIdx").endGame,ig.game.sortEntitiesDeferred(),this.fnSetUi())
},fnSetUi:function(){
this.dialog=this.fnSpawn(EntityEndGameDialog,0,0,{
owner:this
});
this.dialog.relPos={
x:0.5*-this.dialog.size.x,y:0.5*-this.dialog.size.y
};
this.dialog.fnAlignPos();
for(var b=0.5*this.dialog.size.x,
c=0;
3>c;
c++){
var d=c<this.owner.star?2:1,e={
x:b+(0===c?-120:1===c?0:120),y:110
};
this.starFrames.push(this.fnSpawn(EntityEndGameStar,0,0,{
owner:this.dialog,starType:1,relPos:e,zIndex:this.fnGetSetting("enIdx").endGameStarFrame
}));
this.starFrames[c].fnAlignPos();
2===d&&(this.stars.push(this.fnSpawn(EntityEndGameStar,0,0,{
owner:this.dialog,starType:2,relPos:e,delay:0.5*c,zIndex:this.fnGetSetting("enIdx").endGameStar
})),this.stars[this.stars.length-1].fnAlignPos())
}c=0;
d=this.owner.isSucceed?100:50;
d=
ig.game.layout<ig.game.settings.levelCount-1?d:50;
this.btnHome=this.fnSpawn(EntityEndGameHome,0,0,{
owner:this.dialog,relPos:{
x:b+-d,y:this.dialog.size.y-50
},delay:0.2*c,lastButton:!1
});
c++;
this.btnHome.fnAlignPos();
this.owner.isSucceed&&ig.game.layout<ig.game.settings.levelCount-1&&(this.btnNext=this.fnSpawn(EntityEndGameNext,0,0,{
owner:this.dialog,relPos:{
x:b,y:this.dialog.size.y-60
},delay:0.2*c,lastButton:!1
}),c++,this.btnNext.fnAlignPos());
this.btnReplay=this.fnSpawn(EntityEndGameReplay,0,0,{
owner:this.dialog,
relPos:{
x:b+d,y:this.dialog.size.y-50
},delay:0.2*c,lastButton:!0
});
this.btnReplay.fnAlignPos();
this.durationGauge=this.fnSpawn(EntityEndGameDuration,0,0,{
owner:this,relPos:{
x:0,y:15
},xPad:4
});
this.durationGauge.fnAlignPos();
this.scoreGauge=this.fnSpawn(EntityEndGameScore,0,0,{
owner:this,relPos:{
x:0,y:60
},xPad:4
});
this.scoreGauge.fnAlignPos()
},update:function(){
this.parent();
this.dialog.fnAlignPos();
for(var b=0;
b<this.starFrames.length;
b++)this.starFrames[b].fnAlignPos();
for(b=0;
b<this.stars.length;
b++)this.stars[b].fnAlignPos();

this.btnHome.fnAlignPos();
this.btnReplay.fnAlignPos();
this.btnNext&&this.btnNext.fnAlignPos();
this.durationGauge.fnAlignPos();
this.scoreGauge.fnAlignPos()
},fnShow:function(){
var b=this;
this.tween({
pos:{
x:b.showPos.x,y:b.showPos.y
},owner:{
alpha:0.5
}
},b.fnGetSetting("dialogAnimationSpeed"),{
easing:ig.Tween.Easing.Back.EaseOut,onComplete:function(){
for(var c=1,d=0;
d<b.stars.length;
d++){
var e=b.stars[d],f=!1;
d===b.stars.length-1&&(f=!0);
e.strSound="ding"+c;
e.fnAnimateFilled(f);
c++
}0>=b.stars.length&&
ig.game.namedEntities.EndGameDuration.fnAnimate()
}.bind(this)
}).start()
},fnHide:function(b){
b?this.pos={
x:this.hidePos.x,y:this.hidePos.y
}:this.tween({
pos:{
x:this.hidePos.x,y:this.hidePos.y
},owner:{
alpha:0
}
},this.fnGetSetting("dialogAnimationSpeed"),{
easing:ig.Tween.Easing.Back.EaseIn,onComplete:function(){
this.requestReplay?this.fnGetController().fnTriggerReplay():this.requestHome&&this.fnGetController().fnJumpToHome()
}.bind(this)
}).start()
},fnShowButtons:function(){
this.btnHome&&this.btnHome.fnShow();

this.btnNext&&this.btnNext.fnShow();
this.btnReplay&&this.btnReplay.fnShow()
}
});
EntityEndGameDialog=Entity.extend({
relPos:{
x:0,y:0
},name:"EndGameDialog",size:{
x:566,y:362
},animSheet:new ig.AnimationSheet("media/graphics/game/ui/dialog.png",566,362),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0],!0);
this.currentAnim=this.anims.idle;
ig.global.wm||(this.zIndex=this.fnGetSetting("enIdx").endGameDialog,ig.game.sortEntitiesDeferred())
},fnAlignPos:function(){
this.pos={
x:this.owner.pos.x+
this.relPos.x,y:this.owner.pos.y+this.relPos.y
}
},draw:function(){
this.parent();
var b=this.owner.owner.isSucceed?_STRINGS.Game.Completed:_STRINGS.Game.Failed,c=this.fnGetCenter();
this.fnGetHelper().fnCtxWrite(b,"nord-regular",this.fnGetSetting("dialogCaptionSize"),this.fnGetSetting("colours").dialog,"center",c.x,this.pos.y+40)
}
});
EntityEndGameStar=Entity.extend({
name:"EndGameStar",size:{
x:102,y:96
},animSheet:new ig.AnimationSheet("media/graphics/game/ui/star-end.png",102,96),starType:1,delay:0,lastAnimated:!1,
strSound:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("zero",0.1,[0],!0);
this.addAnim("filled",0.1,[1],!0);
ig.global.wm||(this.currentAnim=1===this.starType?this.anims.zero:this.anims.filled,2===this.starType?(this.currentAnim.scale.x=0,this.currentAnim.scale.y=0,this.zIndex=this.fnGetSetting("enIdx").endGameStar):this.zIndex=this.fnGetSetting("enIdx").endGameStarFrame,ig.game.sortEntitiesDeferred())
},fnAnimateFilled:function(b){
var c=this;
c.lastAnimated=b||!1;
0===ig.game.namedEntities.EndGameDurationScore.score&&
ig.game.namedEntities.EndGameDurationScore.fnAddScore(c.fnGetSetting("scoreStep"));
c.tween({
currentAnim:{
scale:{
x:1,y:1
},angle:4*Math.PI
}
},0.5,{
easing:ig.Tween.Easing.Back.EaseOut,delay:c.delay,onUpdate:function(b,c){
c.strSound&&ig.soundHandler.sfxPlayer.play(c.strSound);
c.strSound=!1
},onComplete:function(){
c.lastAnimated&&ig.game.namedEntities.EndGameDuration.fnAnimate()
}.bind(this),onPosDelay:function(){
ig.game.namedEntities.EndGameDurationScore.fnAddScore(c.fnGetSetting("scoreStep"))
}
}).start()
},
fnAlignPos:function(){
this.fnSetCenter("both",{
x:this.owner.pos.x+this.relPos.x,y:this.owner.pos.y+this.relPos.y
})
}
});
EntityEndGameButton=Entity.extend({
type:ig.Entity.TYPE.A,cursor:"pointer",fnAlignPos:function(){
this.fnSetCenter("both",{
x:this.owner.pos.x+this.relPos.x,y:this.owner.pos.y+this.relPos.y
})
},over:function(){
this.owner.owner.buttonReady?(this.cursor="pointer",this.parent(),this.currentAnim=this.anims.hover):this.cursor="inherit"
},leave:function(){
this.owner.owner.buttonReady&&(this.parent(),
this.currentAnim=this.anims.idle)
},clicked:function(){
this.parent();
ig.soundHandler.sfxPlayer.play("click")
},fnShow:function(){
var b=this;
this.tween({
currentAnim:{
scale:{
x:1,y:1
}
}
},0.2,{
easing:ig.Tween.Easing.Back.EaseOut,delay:b.delay,onComplete:function(){
b.lastButton&&b.owner.owner.durationGauge.fnEndGame();
ig.soundHandler.sfxPlayer.play("click")
}.bind(this)
}).start()
}
});
EntityEndGameHome=EntityEndGameButton.extend({
name:"EndGameHome",size:{
x:62,y:62
},animSheet:new ig.AnimationSheet("media/graphics/game/ui/button-icon-medium.png",
62,62),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0],!0);
this.addAnim("hover",0.1,[1],!0);
this.currentAnim=this.anims.idle;
this.currentAnim.scale.x=0;
this.currentAnim.scale.y=0;
ig.global.wm||(this.zIndex=this.fnGetSetting("enIdx").endGameHome,ig.game.sortEntitiesDeferred())
},clicked:function(){
this.owner.owner.buttonReady&&(this.parent(),this.owner.owner.requestHome=!0,this.owner.owner.fnHide())
}
});
EntityEndGameReplay=EntityEndGameButton.extend({
name:"EndGameReplay",size:{
x:62,
y:62
},animSheet:new ig.AnimationSheet("media/graphics/game/ui/button-icon-medium.png",62,62),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[2],!0);
this.addAnim("hover",0.1,[3],!0);
this.currentAnim=this.anims.idle;
this.currentAnim.scale.x=0;
this.currentAnim.scale.y=0;
ig.global.wm||(this.zIndex=this.fnGetSetting("enIdx").endGameReplay,ig.game.sortEntitiesDeferred())
},clicked:function(){
this.owner.owner.buttonReady&&(this.parent(),this.owner.owner.requestReplay=!0,this.owner.owner.fnHide())
}
});

EntityEndGameNext=EntityEndGameButton.extend({
name:"EndGameNext",size:{
x:91,y:91
},animSheet:new ig.AnimationSheet("media/graphics/game/ui/button-icon-large.png",91,91),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0],!0);
this.addAnim("hover",0.1,[1],!0);
this.currentAnim=this.anims.idle;
this.currentAnim.scale.x=0;
this.currentAnim.scale.y=0;
ig.global.wm||(this.zIndex=this.fnGetSetting("enIdx").endGameNext,ig.game.sortEntitiesDeferred())
},clicked:function(){
this.owner.owner.buttonReady&&
(this.parent(),ig.game.layout++,this.owner.owner.requestReplay=!0,this.owner.owner.fnHide())
}
});
EntityEndGameDuration=Entity.extend({
name:"EndGameDuration",frame:new ig.Image("media/graphics/game/ui/endgame-field-frame.png"),bar:new ig.Image("media/graphics/game/ui/endgame-field-bar.png"),maxTime:0,usedTime:0,reducingTime:0,progress:1,xPad:4,prevTick:0,tickTimer:!1,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.reducingTime=this.maxTime=ig.game.controller.slicePad.shapeIndex[ig.game.controller.layout].timeLimit,
this.usedTime=(this.usedTime=ig.game.controller.progress.timer.countdown())?3600*this.usedTime.h+60*this.usedTime.m+this.usedTime.s:0,this.zIndex=this.fnGetSetting("enIdx").endGameDuration,ig.game.sortEntitiesDeferred())
},fnGetTimePercentage:function(){
return this.usedTime/this.maxTime
},fnAlignPos:function(){
this.fnSetCenter("both",{
x:this.owner.pos.x+this.relPos.x,y:this.owner.pos.y+this.relPos.y
})
},fnAnimate:function(){
var b=this;
b.prevTick=ig.game.namedEntities.EndGameDurationScore.score;
b.tickTimer=
new ig.Timer(0.1);
this.tween({
reducingTime:b.usedTime
},1,{
easing:ig.Tween.Easing.Sinusoidal.EaseInOut,onUpdate:function(b,d){
"reducingTime"==b&&(d.progress=d.reducingTime/d.maxTime,ig.game.namedEntities.EndGameDurationScore.score=Math.round(ig.game.namedEntities.EndGameDurationScore.maxScore*d.progress),d.prevTick!=ig.game.namedEntities.EndGameDurationScore.score&&0<d.tickTimer.delta()&&(ig.soundHandler.sfxPlayer.play("tick"),d.prevTick=ig.game.namedEntities.EndGameDurationScore.score,d.tickTimer.reset()))
},
onComplete:function(){
b.owner.fnShowButtons()
}.bind(this)
}).start()
},fnEndGame:function(){
var b=this.owner.stars.length,c=b*this.fnGetSetting("scoreStep")*this.fnGetTimePercentage(),c=Math.round(c),d=this.fnGetController().layout,e=new LevelStarService,f=new LevelHighscoreService,j={
value:0
},p={
value:0
};
0<b&&(e.fnSetHighStar(d,b),f.fnSetHighScore(d,c),j=e.fnGetStar(d),p=f.fnGetHighscore(d));
e=e.fnGetTotalStars();
f=f.fnGetTotalHighscore();
this.owner.buttonReady=!0;
ig.game.playEnd({
level:d,star:b,highStar:j.value,
totalHighStar:e,score:c,highScore:p.value,totalHighScore:f
})
},draw:function(){
this.parent();
ig.system.context.save();
this.fnGetHelper().fnCtxWrite(_STRINGS.Game.TimeLeft,"nord-regular",20,this.fnGetSetting("colours").dialog,"right",this.pos.x-this.xPad,this.pos.y+10);
ig.system.context.restore();
this.frame.draw(this.pos.x+this.xPad,this.pos.y-0.5*this.frame.height,0,0,this.frame.width,this.frame.height);
0.1<this.bar.width*this.progress&&this.bar.draw(this.pos.x+this.xPad,this.pos.y-0.5*this.bar.height,
0,0,this.bar.width*this.progress,this.bar.height||0.01);
var b=this.reducingTime.round()+" "+_STRINGS.Game.Second,c=this.pos.x+this.xPad+0.5*this.frame.width,d=this.pos.y+8;
ig.system.context.save();
this.fnGetHelper().fnCtxWrite(b,"nord-regular",16,this.fnGetSetting("colours").shapeShadow,"center",c-2,d+2);
this.fnGetHelper().fnCtxWrite(b,"nord-regular",16,this.fnGetSetting("colours").dialog,"center",c,d);
ig.system.context.restore()
}
});
EntityEndGameScore=Entity.extend({
name:"EndGameDurationScore",box:new ig.Image("media/graphics/game/ui/endgame-field-frame.png"),
maxScore:0,score:0,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.zIndex=this.fnGetSetting("enIdx").endGameScore,ig.game.sortEntitiesDeferred())
},fnAlignPos:function(){
this.fnSetCenter("both",{
x:this.owner.pos.x+this.relPos.x,y:this.owner.pos.y+this.relPos.y
})
},fnAddScore:function(b){
this.maxScore=this.score+=b
},draw:function(){
this.parent();
ig.system.context.save();
this.fnGetHelper().fnCtxWrite(_STRINGS.Game.ScoreUCase,"nord-regular",20,this.fnGetSetting("colours").dialog,"right",this.pos.x-
this.xPad,this.pos.y+10);
ig.system.context.restore();
this.box.draw(this.pos.x+this.xPad,this.pos.y-0.5*this.box.height,0,0,this.box.width,this.box.height);
ig.system.context.save();
this.fnGetHelper().fnCtxWrite(this.score,"nord-regular",20,this.fnGetSetting("colours").dialog,"center",this.pos.x+this.xPad+0.5*this.box.width,this.pos.y+10);
ig.system.context.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.play-game.pause").requires("game.app.entity").defines(function(){
EntityPause=Entity.extend({
name:"EntityPause",size:{
x:0,y:0
},type:ig.Entity.TYPE.A,alpha:0,button:!1,requestKill:!1,init:function(b,c,d){
this.parent(b,c,d);
ig.game.fnPause();
ig.global.wm||(this.zIndex=this.fnGetSetting("enIdx").pauseOverlay,ig.game.sortEntitiesDeferred(),this.size={
x:ig.system.width,y:ig.system.height
},this.button=this.fnSpawn(EntityUnpauseBtn,0.5*ig.system.width,0.5*ig.system.height,{
owner:this
}),
this.button.fnHide(!0),this.button.fnShow())
},draw:function(){
this.parent();
ig.system.context.save();
ig.system.context.fillStyle="rgba(0,0,0,"+this.fnGetHelper().fnR4D(this.alpha)+")";
ig.system.context.fillRect(0,0,this.size.x,this.size.y);
ig.system.context.restore()
},update:function(){
this.parent();
this.requestKill&&this.kill()
},kill:function(){
ig.game.fnUnpause();
this.button.kill();
this.button=null;
this.parent()
}
});
EntityUnpauseBtn=Entity.extend({
size:{
x:91,y:91
},animSheet:new ig.AnimationSheet("media/graphics/game/ui/button-icon-large.png",
91,91),type:ig.Entity.TYPE.A,cursor:"pointer",unpauseReady:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0],!1);
this.addAnim("hover",0.1,[1],!1);
this.currentAnim=this.anims.idle;
ig.global.wm||(this.zIndex=this.fnGetSetting("enIdx").unpauseButton,ig.game.sortEntitiesDeferred(),this.fnSetCenter("both",this.pos),this.showPos={
x:this.pos.x,y:this.pos.y
},this.hidePos={
x:this.pos.x,y:-200
})
},over:function(){
this.currentAnim=this.anims.hover
},leave:function(){
this.currentAnim=this.anims.idle
},
clicked:function(){
this.unpauseReady&&(ig.soundHandler.sfxPlayer.play("click"),this.fnHide())
},fnShow:function(){
this.tween({
pos:{
x:this.showPos.x,y:this.showPos.y
},owner:{
alpha:0.5
}
},this.fnGetSetting("dialogAnimationSpeed"),{
easing:ig.Tween.Easing.Back.EaseOut,onComplete:function(){
this.unpauseReady=!0
}.bind(this)
}).start()
},fnHide:function(b){
this.unpauseReady=!1;
b?this.pos={
x:this.hidePos.x,y:this.hidePos.y
}:this.tween({
pos:{
x:this.hidePos.x,y:this.hidePos.y
},owner:{
alpha:0
}
},this.fnGetSetting("dialogAnimationSpeed"),
{
easing:ig.Tween.Easing.Back.EaseIn,onComplete:function(){
this.owner.requestKill=!0
}.bind(this)
}).start()
},draw:function(){
this.parent();
var b=this.fnGetCenter();
ig.system.context.save();
var c=this.fnGetSetting("colours").startCounter,c="rgb("+c.r+","+c.g+","+c.b+")";
this.fnGetHelper().fnCtxWrite(_STRINGS.Game.Paused,"nord-bold",this.fnGetSetting("dialogCaptionSize"),c,"center",b.x-5,b.y-58+5);
ig.system.context.restore();
ig.system.context.save();
this.fnGetHelper().fnCtxWrite(_STRINGS.Game.Paused,
"nord-bold",this.fnGetSetting("dialogCaptionSize"),this.fnGetSetting("colours").dialog,"center",b.x,b.y-58);
ig.system.context.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.play-game.tutorial").requires("game.app.entity","impact.image").defines(function(){
EntityTutorial=Entity.extend({
type:ig.Entity.TYPE.A,slicerAArea:{
x:0,y:0,width:60,height:60
},slicerBArea:{
x:0,y:0,width:60,height:60
},sliceLineArea:{
x:0,y:0,sx:28,sy:65,width:5,height:293
},slicerImg:new ig.Image("media/graphics/game/ui/tutorial-line.png"),slicePointerImg:new ig.Image("media/graphics/game/ui/tutorial-pointer.png"),alpha:0,states:{
sliceAnimation:{
clickAndHold:!1,beginDrag:!1,
endDrag:!1,released:!1
}
},timer:!1,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.size={
x:ig.system.width,y:ig.system.height
},b=this.fnGetCenter(),this.slicerAArea.x=b.x-0.5*this.slicerAArea.width,this.slicerAArea.y=b.y-157,this.sliceLineArea.x=b.x-0.5*this.sliceLineArea.width,this.sliceLineArea.y=this.slicerAArea.y+0.5*this.slicerAArea.height,this.slicerBArea.x=b.x-0.5*this.slicerBArea.width,this.slicerBArea.y=this.sliceLineArea.y+this.sliceLineArea.height-0.5*this.slicerBArea.height,
this.zIndex=this.fnGetSetting("enIdx").tutorialPad,ig.game.sortEntitiesDeferred())
},_fnDrawSlicerA:function(){
this.slicerImg.draw(this.slicerAArea.x,this.slicerAArea.y,0,0,this.slicerAArea.width,this.slicerAArea.height)
},_fnDrawSlicerB:function(){
this.slicerImg.draw(this.slicerBArea.x,this.slicerBArea.y,0,0,this.slicerBArea.width,this.slicerBArea.height)
},_fnDrawSliceLine:function(b){
b=this.fnGetHelper().fnR2D(b);
this.fnGetCenter();
this.slicerImg.draw(this.sliceLineArea.x,this.sliceLineArea.y,this.sliceLineArea.sx,
this.sliceLineArea.sy,this.sliceLineArea.width,this.sliceLineArea.height*b)
},_fnDrawSlicePointer:function(b,c){
this.slicePointerImg.draw(b,c,0,0,this.slicePointerImg.width,this.slicePointerImg.y)
},_fnDrawSliceMessage1:function(){
ig.system.context.save();
ig.system.context.fillStyle=this.fnGetSetting("colours").tutorialBox;
var b=0.5*ig.system.height-20;
this.fnGetHelper().fnRoundRect(ig.system.context,400,b,180,80,5,!0,!1);
ig.system.context.font="20px nord-regular";
ig.system.context.fillStyle=this.fnGetSetting("colours").tutorialFont;

ig.system.context.textAlign="center";
this.fnGetHelper().fnWrapText(ig.system.context,_STRINGS.Tutorial.Slice1,490,b+20+10,180,24);
ig.system.context.restore();
ig.system.context.save();
ig.system.context.fillStyle=this.fnGetSetting("colours").tutorialBox;
b=0.5*ig.system.height-25;
this.fnGetHelper().fnRoundRect(ig.system.context,65,b,180,95,5,!0,!1);
ig.system.context.font="20px nord-regular";
ig.system.context.fillStyle=this.fnGetSetting("colours").tutorialFont;
ig.system.context.textAlign="center";
var c=
!ig.ua.mobile?_STRINGS.Tutorial.Slice2Click[0]:_STRINGS.Tutorial.Slice2Click[1],c=c+_STRINGS.Tutorial.Slice2;
this.fnGetHelper().fnWrapText(ig.system.context,c,155,b+20+10,180,24);
ig.system.context.restore()
},_fnDrawSliceAnimation:function(){
this.states.sliceAnimation.clickAndHold&&this._fnDrawSliceMessage1();
if(this.states.sliceAnimation.clickAndHold&&!this.states.sliceAnimation.beginDrag&&!this.states.sliceAnimation.endDrag&&!this.states.sliceAnimation.released&&!this.timer)this._fnDrawSlicerA(),
this._fnDrawSlicerB(),this._fnDrawSlicePointer(this.slicerAArea.x+0.5*this.slicerAArea.width-20,this.slicerAArea.y+0.5*this.slicerAArea.height),this.timer=new ig.Timer(1);
else if(this.states.sliceAnimation.clickAndHold&&!this.states.sliceAnimation.beginDrag&&!this.states.sliceAnimation.endDrag&&!this.states.sliceAnimation.released&&this.timer)this._fnDrawSlicerA(),this._fnDrawSlicerB(),this._fnDrawSlicePointer(this.slicerAArea.x+0.5*this.slicerAArea.width-20,this.slicerAArea.y+0.5*this.slicerAArea.height),
0<this.timer.delta()&&(this.states.sliceAnimation.beginDrag=!0,this.timer.set(1));
else if(this.states.sliceAnimation.clickAndHold&&this.states.sliceAnimation.beginDrag&&!this.states.sliceAnimation.endDrag&&!this.states.sliceAnimation.released&&this.timer){
this._fnDrawSlicerA();
this._fnDrawSlicerB();
var b=this.timer.progress()||1;
this._fnDrawSliceLine(b);
this._fnDrawSlicePointer(this.slicerAArea.x+0.5*this.slicerAArea.width-20,this.sliceLineArea.y+this.sliceLineArea.height*b);
0<this.timer.delta()&&
(this.states.sliceAnimation.endDrag=!0,this.timer.set(1))
}else this.states.sliceAnimation.clickAndHold&&this.states.sliceAnimation.beginDrag&&this.states.sliceAnimation.endDrag&&!this.states.sliceAnimation.released&&this.timer?(this._fnDrawSlicerA(),this._fnDrawSlicerB(),this._fnDrawSliceLine(1),this._fnDrawSlicePointer(this.slicerBArea.x+0.5*this.slicerBArea.width-20,this.slicerBArea.y+0.5*this.slicerBArea.height),0<this.timer.delta()&&(this.states.sliceAnimation.released=!0,this.timer.set(0.5))):
this.states.sliceAnimation.clickAndHold&&this.states.sliceAnimation.beginDrag&&(this.states.sliceAnimation.endDrag&&this.states.sliceAnimation.released&&this.timer)&&(b=this.timer.progress()||1,this._fnDrawSlicePointer(this.slicerBArea.x+0.5*this.slicerBArea.width-20,this.sliceLineArea.y+this.sliceLineArea.height*(1-b)),0<this.timer.delta()&&(this.states.sliceAnimation.beginDrag=!1,this.states.sliceAnimation.endDrag=!1,this.timer=this.states.sliceAnimation.released=!1));
ig.system.context.save();
ig.system.context.fillStyle=
"rgba(0,0,0,"+this.alpha+")";
ig.system.context.fillRect(0,0,this.size.x,this.size.y);
ig.system.context.restore()
},fnPause:function(){
this.timer&&this.timer.pause()
},fnUnpause:function(){
this.timer&&this.timer.unpause()
},_fnAnimateDark:function(){
this.tween({
alpha:0.5
},0.2,{
easing:ig.Tween.Easing.Sinusoidal.EaseInOut,onComplete:function(){

}.bind(this)
}).start()
},_fnAnimateBright:function(){
this.tween({
alpha:0
},0.2,{
easing:ig.Tween.Easing.Sinusoidal.EaseInOut,onComplete:function(){

}.bind(this)
}).start()
},
draw:function(){
this.parent();
this._fnDrawSliceAnimation()
}
})
});
ig.baked=!0;

ig.module("game.entities.play-game.penalty").requires("game.app.entity").defines(function(){
EntityPenalty=Entity.extend({
type:ig.Entity.TYPE.A,alpha:0,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.fnGetController().slicePad.fnRemoveSlicer(),this.size={
x:ig.system.width,y:ig.system.height
},this.anchor=this.fnSpawn(EntityPenaltyAnchor,0,0,{
owner:this,penaltyType:this.penaltyType,onHide:this.onHide
}),this.anchor.fnHide(!0),this.anchor.fnShow(),this.zIndex=this.fnGetSetting("enIdx").penalty,
ig.game.sortEntitiesDeferred(),ig.soundHandler.sfxPlayer.play("wrong"))
},update:function(){
this.parent();
this.killRequest&&this.kill()
},draw:function(){
this.parent();
ig.system.context.save();
ig.system.context.fillStyle="rgba(0,0,0,"+this.alpha+")";
ig.system.context.fillRect(0,0,this.size.x,this.size.y);
ig.system.context.restore()
},kill:function(){
this.anchor.kill();
this.anchor=null;
this.parent()
}
});
EntityPenaltyAnchor=Entity.extend({
size:{
x:1,y:1
},onHide:!1,penaltyMessage:!1,tweenSpeed:0.2,showDuration:2,
timer:!1,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.pos={
x:0.5*ig.system.width,y:0.5*ig.system.height
},this.showPos={
x:this.pos.x,y:this.pos.y
},this.hidePos1={
x:this.pos.x,y:this.pos.y+100
},this.hidePos2={
x:this.pos.x,y:this.pos.y-100
},this.penaltyMessage=this.fnSpawn(EntityPenaltyMessage,0,0,{
owner:this,penaltyType:this.penaltyType
}),this.penaltyMessage.fnAlign(),this.zIndex=this.fnGetSetting("enIdx").penaltyAnchor,ig.game.sortEntitiesDeferred())
},fnShow:function(){
var b=this;
this.tween({
pos:{
x:b.showPos.x,
y:b.showPos.y
},penaltyMessage:{
alpha:1
}
},b.tweenSpeed,{
easing:ig.Tween.Easing.Back.EaseOut,onComplete:function(){
b.timer=new ig.Timer(b.showDuration)
}.bind(this)
}).start()
},fnHide:function(b){
var c=this;
c.timer=!1;
b?c.pos={
x:c.hidePos1.x,y:c.hidePos1.y
}:this.tween({
pos:{
x:c.hidePos2.x,y:c.hidePos2.y
},penaltyMessage:{
alpha:0
}
},c.tweenSpeed,{
easing:ig.Tween.Easing.Back.EaseIn,onComplete:function(){
if(c.onHide)c.onHide();
c.owner.killRequest=!0
}.bind(this)
}).start()
},update:function(){
this.parent();
this.penaltyMessage&&
this.penaltyMessage.fnAlign();
this.timer&&0<this.timer.delta()&&this.fnHide()
},kill:function(){
this.penaltyMessage&&(this.penaltyMessage.kill(),this.penaltyMessage=null);
this.parent()
}
});
EntityPenaltyMessage=Entity.extend({
alpha:0,penaltyType:1,messageColor:{
r:0,g:0,b:0
},messageShadow:{
r:0,g:0,b:0
},init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.messageColor=this.fnGetSetting("colours").penaltyMessage,this.messageShadow=this.fnGetSetting("colours").penaltyMessageShadow,this.zIndex=this.fnGetSetting("enIdx").penaltyMessage,
ig.game.sortEntitiesDeferred())
},fnAlign:function(){
this.fnSetCenter("both",this.owner.fnGetCenter())
},draw:function(){
this.parent();
var b=1===this.penaltyType?_STRINGS.Game.Penalty1:2===this.penaltyType?_STRINGS.Game.Penalty2:_STRINGS.Game.Penalty3,c=this.fnGetCenter();
c.x+=10;
this.fnGetHelper().fnCtxWrite(b,"nord-bold",30,"rgba("+this.messageShadow.r+","+this.messageShadow.g+","+this.messageShadow.b+","+(this.alpha-0.3)+")","center",c.x-2,c.y+2);
this.fnGetHelper().fnCtxWrite(b,"nord-bold",30,"rgba("+
this.messageColor.r+","+this.messageColor.g+","+this.messageColor.b+","+this.alpha+")","center",c.x,c.y)
}
})
});
ig.baked=!0;

ig.module("game.app.storage").requires("impact.game").defines(function(){
ig.Game.inject({
init:function(){
this.parent();
try{
localStorage.setItem("testStorage","testStorage"),localStorage.removeItem("testStorage"),localStorageSupport="localStorage"in window&&null!==window.localStorage,ig.game.storage=new ig.Storage
}catch(b){
ig.game.storage={
data:{

},set:function(b,d){
this.data[b]=d
},get:function(b){
return this.data[b]
}
}
}
}
})
});
ig.baked=!0;

ig.module("game.app.service").requires("game.app.storage").defines(function(){
Service=ig.Class.extend({
nameSpace:"puzzle-ball",collection:!1,init:function(b,c){
this.nameSpace=b||this.nameSpace;
this.collection=c||this.collection
},fnSetNameSpace:function(b){
this.nameSpace=b
},_set:function(b,c){
var d=this._get();
d[b]=c;
ig.game.storage.set(this.nameSpace,d);
return this
},_unset:function(b){
var c=this._get();
delete c[b];
ig.game.storage.set(this.nameSpace,c)
},_get:function(b){
var c=ig.game.storage.get(this.nameSpace);

if(!c||void 0===c||"object"!==typeof c)c={

};
return b?void 0!=c[b]?c[b]:void 0:c
}
})
});
ig.baked=!0;

ig.module("game.services.sound-service").requires("game.app.service").defines(function(){
SoundService=Service.extend({
nameSpace:"chef-slash",collection:"sound",initValue:{
sfx:1,bgm:0.5
},init:function(){
this.parent(this.nameSpace,this.collection)
},fnGet:function(){
var b=this._get(this.collection);
if(void 0===b||!b)b={
sfx:this.initValue.sfx,bgm:this.initValue.bgm
};
return b
},fnSave:function(b){
b.sfx=b.sfx||0;
b.bgm=b.bgm||0;
this._set(this.collection,b)
}
});
SfxService=SoundService.extend({
fnGetSfx:function(){
return this.fnGet().sfx
},
fnSaveSfx:function(b){
var c=this.fnGet();
c.sfx=b;
this.fnSave(c)
}
});
BgmService=SoundService.extend({
fnGetBgm:function(){
return this.fnGet().bgm
},fnSaveBgm:function(b){
var c=this.fnGet();
c.bgm=b;
this.fnSave(c)
}
})
});
ig.baked=!0;

ig.module("game.entities.play-shared.config").requires("game.app.entity","game.services.sound-service").defines(function(){
EntityConfig=Entity.extend({
name:"Config",type:ig.Entity.TYPE.A,alpha:0,anchor:!1,configType:1,killRequest:!1,sfxService:new SfxService,bgmService:new BgmService,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(2===this.configType&&ig.game.fnPause(),this.size={
x:ig.system.width,y:ig.system.height
},this.zIndex=this.fnGetSetting("enIdx").config,ig.game.sortEntitiesDeferred(),
this.anchor=this.fnSpawn(EntityConfigAnchor,0.5*ig.system.width,0.5*ig.system.height,{
owner:this,configType:this.configType
}))
},draw:function(){
this.parent();
ig.system.context.save();
ig.system.context.fillStyle="rgba(0,0,0,"+this.fnGetHelper().fnR4D(this.alpha)+")";
ig.system.context.fillRect(0,0,this.size.x,this.size.y);
ig.system.context.restore()
},update:function(){
this.parent();
this.killRequest&&this.kill()
},kill:function(){
2===this.configType&&ig.game.fnUnpause();
this.anchor.kill();
this.anchor=
null;
this.parent()
}
});
EntityConfigAnchor=Entity.extend({
name:"ConfigAnchor",size:{
x:1,y:1
},hidePos:{
x:0,y:0
},showPos:{
x:0,y:0
},configType:1,dialog:!1,btnOk:!1,btnHome:!1,btnReplay:!1,btnClose:!1,uiReady:!1,replayRequest:!1,sfxGauge:!1,bgmGauge:!1,sfxGaugeBtn:!1,bgmGaugeBtn:!1,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.zIndex=this.fnGetSetting("enIdx").configAnchor,ig.game.sortEntitiesDeferred(),this.showPos={
x:this.pos.x,y:this.pos.y
},this.hidePos={
x:this.pos.x,y:-500
},this.fnHide(!0),
this.fnPrepareUi(),this.fnShow())
},fnPrepareUi:function(){
this.dialog=this.fnSpawn(EntityConfigDialog,0,0,{
owner:this,relPos:{
x:0,y:0
}
});
this.dialog.fnAlignPos();
this.btnOk=this.fnSpawn(EntityConfigOk,0,0,{
owner:this,relPos:{
x:0,y:110
}
});
this.btnOk.fnAlignPos();
2===this.configType&&(this.btnHome=this.fnSpawn(EntityConfigHome,0,0,{
owner:this,relPos:{
x:-100,y:125
}
}),this.btnHome.fnAlignPos(),this.btnReplay=this.fnSpawn(EntityConfigReplay,0,0,{
owner:this,relPos:{
x:100,y:125
}
}),this.btnReplay.fnAlignPos());

this.btnClose=this.fnSpawn(EntityConfigClose,0,0,{
owner:this.dialog,relPos:{
x:this.dialog.size.x-30,y:25
}
});
this.btnClose.fnAlignPos();
this.sfxGauge=this.fnSpawn(EntityConfigSfx,0,0,{
owner:this,relPos:{
x:0,y:-75
},service:this.owner.sfxService
});
this.sfxGauge.fnAlignPos();
this.bgmGauge=this.fnSpawn(EntityConfigBgm,0,0,{
owner:this,relPos:{
x:0,y:0
},service:this.owner.bgmService
});
this.bgmGauge.fnAlignPos();
this.sfxGaugeBtn=this.fnSpawn(EntityConfigSfxButton,0,0,{
owner:this.sfxGauge,service:this.owner.sfxService
});

this.sfxGauge.btn=this.sfxGaugeBtn;
this.sfxGaugeBtn.fnAlignPos();
this.bgmGaugeBtn=this.fnSpawn(EntityConfigBgmButton,0,0,{
owner:this.bgmGauge,service:this.owner.bgmService
});
this.bgmGauge.btn=this.bgmGaugeBtn;
this.bgmGaugeBtn.fnAlignPos()
},update:function(){
this.parent();
this.dialog&&this.dialog.fnAlignPos();
this.btnOk&&this.btnOk.fnAlignPos();
this.btnHome&&this.btnHome.fnAlignPos();
this.btnReplay&&this.btnReplay.fnAlignPos();
this.btnClose&&this.btnClose.fnAlignPos();
this.sfxGauge&&this.sfxGauge.fnAlignPos();

this.bgmGauge&&this.bgmGauge.fnAlignPos();
this.sfxGaugeBtn&&this.sfxGaugeBtn.fnAlignPos();
this.bgmGaugeBtn&&this.bgmGaugeBtn.fnAlignPos()
},fnShow:function(){
var b=this;
this.tween({
pos:{
x:b.showPos.x,y:b.showPos.y
},owner:{
alpha:0.5
}
},b.fnGetSetting("dialogAnimationSpeed"),{
easing:ig.Tween.Easing.Back.EaseOut,onComplete:function(){
b.uiReady=!0
}.bind(this)
}).start()
},fnHide:function(b){
this.uiReady=!1;
b?this.pos={
x:this.hidePos.x,y:this.hidePos.y
}:this.tween({
pos:{
x:this.hidePos.x,y:this.hidePos.y
},
owner:{
alpha:0
}
},this.fnGetSetting("dialogAnimationSpeed"),{
easing:ig.Tween.Easing.Back.EaseIn,onComplete:function(){
var b=ig.game.getEntitiesByType(EntityButtonMoreGames);
0<b.length&&b[0].show();
this.replayRequest?this.fnGetController().fnTriggerReplay():this.homeRequest?this.fnGetController().fnJumpToHome():this.owner.killRequest=!0
}.bind(this)
}).start()
},kill:function(){
this.dialog.kill();
this.dialog=null;
this.btnOk.kill();
this.btnOk=null;
2===this.configType&&(this.btnHome.kill(),this.btnHome=
null,this.btnReplay.kill(),this.btnReplay=null);
this.btnClose.kill();
this.btnClose=null;
this.sfxGauge.kill();
this.sfxGauge=null;
this.bgmGauge.kill();
this.bgmGauge=null;
this.sfxGaugeBtn.kill();
this.sfxGaugeBtn=null;
this.bgmGaugeBtn.kill();
this.bgmGaugeBtn=null;
this.parent()
},fnRestore:function(){
var b=this.bgmGauge.service.fnGetBgm(),c=this.sfxGauge.service.fnGetSfx();
this.bgmGauge.fnSetVolume(b);
this.sfxGauge.fnSetVolume(c);
this.bgmGaugeBtn.value=b;
this.sfxGaugeBtn.value=c
},fnSave:function(){
var b=
this.sfxGauge.value;
this.bgmGauge.service.fnSaveBgm(this.bgmGauge.value);
this.sfxGauge.service.fnSaveSfx(b)
}
});
EntityConfigEntity=Entity.extend({
relPos:{
x:0,y:0
},init:function(b,c,d){
this.parent(b,c,d)
},fnAlignPos:function(){
this.fnSetCenter("both",{
x:this.owner.pos.x+this.relPos.x,y:this.owner.pos.y+this.relPos.y
})
}
});
EntityConfigButton=EntityConfigEntity.extend({
type:ig.Entity.TYPE.A,cursor:"pointer",over:function(){
this.parent();
this.currentAnim=this.anims.hover
},leave:function(){
this.parent();

this.currentAnim=this.anims.idle
},clicked:function(){
this.parent();
ig.soundHandler.sfxPlayer.play("click")
}
});
EntityConfigDialog=EntityConfigEntity.extend({
name:"ConfigDialog",size:{
x:566,y:362
},animSheet:new ig.AnimationSheet("media/graphics/game/ui/dialog.png",566,362),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0],!0);
this.currentAnim=this.anims.idle;
ig.global.wm||(this.zIndex=this.fnGetSetting("enIdx").configDialog,ig.game.sortEntitiesDeferred())
},draw:function(){
this.parent();

var b=this.fnGetCenter();
ig.system.context.save();
this.fnGetHelper().fnCtxWrite(_STRINGS.Game.Settings,"nord-regular",this.fnGetSetting("dialogCaptionSize"),this.fnGetSetting("colours").dialog,"center",b.x,this.pos.y+40);
ig.system.context.restore()
}
});
EntityConfigOk=EntityConfigButton.extend({
name:"ConfigOk",size:{
x:91,y:91
},animSheet:new ig.AnimationSheet("media/graphics/game/ui/button-icon-large.png",91,91),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0],!0);
this.addAnim("hover",
0.1,[1],!0);
this.currentAnim=this.anims.idle;
ig.global.wm||(this.zIndex=this.fnGetSetting("enIdx").configButton,ig.game.sortEntitiesDeferred())
},clicked:function(){
this.parent();
this.owner.uiReady&&(this.owner.fnSave(),this.owner.fnHide())
}
});
EntityConfigHome=EntityConfigButton.extend({
name:"ConfigHome",size:{
x:62,y:62
},animSheet:new ig.AnimationSheet("media/graphics/game/ui/button-icon-medium.png",62,62),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0],!0);
this.addAnim("hover",
0.1,[1],!0);
this.currentAnim=this.anims.idle;
ig.global.wm||(this.zIndex=this.fnGetSetting("enIdx").configButton,ig.game.sortEntitiesDeferred())
},clicked:function(){
this.parent();
this.owner.homeRequest=!0;
this.owner.fnHide()
}
});
EntityConfigReplay=EntityConfigButton.extend({
name:"ConfigReplay",size:{
x:62,y:62
},animSheet:new ig.AnimationSheet("media/graphics/game/ui/button-icon-medium.png",62,62),init:function(b,c,d){
this.parent();
this.parent(b,c,d);
this.addAnim("idle",0.1,[2],!0);
this.addAnim("hover",
0.1,[3],!0);
this.currentAnim=this.anims.idle;
ig.global.wm||(this.zIndex=this.fnGetSetting("enIdx").configButton,ig.game.sortEntitiesDeferred())
},clicked:function(){
this.parent();
this.owner.replayRequest=!0;
this.owner.fnHide()
}
});
EntityConfigClose=EntityConfigButton.extend({
name:"ConfigClose",size:{
x:35,y:34
},animSheet:new ig.AnimationSheet("media/graphics/game/ui/close.png",35,34),normalSize:0.8,overSize:1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0],!1);
ig.global.wm||(this.currentAnim.scale.x=
this.normalSize,this.currentAnim.scale.y=this.normalSize,this.zIndex=this.fnGetSetting("enIdx").configButton,ig.game.sortEntitiesDeferred())
},over:function(){
this.currentAnim.scale.x=this.overSize;
this.currentAnim.scale.y=this.overSize
},leave:function(){
this.currentAnim.scale.x=this.normalSize;
this.currentAnim.scale.y=this.normalSize
},clicked:function(){
this.parent();
this.owner.owner.uiReady&&(this.owner.owner.fnHide(),this.owner.owner.fnRestore())
}
});
EntityConfigGauge=EntityConfigEntity.extend({
frame:new ig.Image("media/graphics/game/ui/gauge-frame.png"),
bar:new ig.Image("media/graphics/game/ui/gauge-bar.png"),icon:!1,gaugeXPad:50,iconXPad:-180,value:0,btn:!1,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.zIndex=this.fnGetSetting("enIdx").configGauge,ig.game.sortEntitiesDeferred())
},fnGetGaugeDimension:function(){
var b=this.pos.x-0.5*this.frame.width+this.gaugeXPad,c=this.pos.y-0.5*this.frame.height;
return{
x:b,y:c,width:this.frame.width,height:this.frame.height,center:{
x:b-0.5*this.frame.width,y:c+0.5*this.frame.height
}
}
},draw:function(){
this.parent();

var b=this.pos.x-0.5*this.frame.width+this.gaugeXPad,c=this.pos.y-0.5*this.frame.height,d=this.pos.x-0.5*this.icon.width+this.iconXPad,e=this.pos.y-0.5*this.icon.height;
this.frame.draw(b,c);
0<this.value&&this.bar.draw(b,c,0,0,this.bar.width*this.value,this.bar.height);
this.icon.draw(d,e)
},fnGetVolume:function(){
var b=this.fnGetGaugeDimension();
return b.width/(this.btn.fnGetCenter().x-b.x)
}
});
EntityConfigSfx=EntityConfigGauge.extend({
name:"ConfigSfx",icon:new ig.Image("media/graphics/game/ui/sfx.png"),
init:function(b,c,d){
this.parent(b,c,d);
this.fnSetVolume(this.service.fnGetSfx())
},fnSetVolume:function(b){
this.value=b;
ig.soundHandler.sfxPlayer.volume(this.value)
}
});
EntityConfigBgm=EntityConfigGauge.extend({
name:"ConfigBgm",icon:new ig.Image("media/graphics/game/ui/bgm.png"),init:function(b,c,d){
this.parent(b,c,d);
this.fnSetVolume(this.service.fnGetBgm())
},fnSetVolume:function(b){
this.value=b;
ig.soundHandler.bgmPlayer.volume(this.value)
}
});
EntityConfigGaugeButton=EntityConfigButton.extend({
size:{
x:41,
y:41
},animSheet:new ig.AnimationSheet("media/graphics/game/ui/sound-knob.png",41,41),value:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0],!0);
this.addAnim("hover",0.1,[1],!0);
this.currentAnim=this.anims.idle;
ig.global.wm||(this.zIndex=this.fnGetSetting("enIdx").configGaugeBtn,ig.game.sortEntitiesDeferred())
},fnAlignPos:function(){
var b=this.owner.fnGetGaugeDimension();
this.fnSetCenter("both",{
x:b.x+b.width*this.value,y:b.center.y
})
},clicked:function(){
this.parent()
},released:function(){
this.parent();

ig.soundHandler.sfxPlayer.play("click")
},releasedOutside:function(){
ig.soundHandler.sfxPlayer.play("click")
},update:function(){
if(this.pointerHold){
var b=this.fnGetPointer().fnGetCenter(),c=this.owner.fnGetGaugeDimension();
b.x>=c.x&&b.x<c.x+c.width&&(this.value=(b.x-c.x)/c.width,this.value=0.01>this.value?0:0.99<this.value?1:this.value,this.owner.fnSetVolume(this.value))
}
}
});
EntityConfigSfxButton=EntityConfigGaugeButton.extend({
name:"ConfigSfxButton",init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||
(this.value=this.service.fnGetSfx())
}
});
EntityConfigBgmButton=EntityConfigGaugeButton.extend({
name:"ConfigBgmButton",init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.value=this.service.fnGetBgm())
}
})
});
ig.baked=!0;

ig.module("game.entities.play-shared.light-spin").requires("game.app.entity").defines(function(){
EntityLightSpin=Entity.extend({
name:"LightSpin",baseSpeed:0.2*Math.PI,speed:1,baseScale:1,animateInSpeed:0.1,animateOutSpeed:0.25,size:{
x:641,y:641
},animSheet:new ig.AnimationSheet("media/graphics/game/ui/light-spin.png",641,641),currentAnim:{

},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0],!0);
this.currentAnim=this.anims.idle;
ig.global.wm||(this.currentAnim.scale.x=0,this.currentAnim.scale.y=
0,this.zIndex=this.fnGetSetting("enIdx").lightSpin,ig.game.sortEntitiesDeferred())
},fnShow:function(b){
b?this.tween({
currentAnim:{
scale:{
x:this.baseScale,y:this.baseScale
}
}
},this.animateInSpeed,{
easing:ig.Tween.Easing.Sinusoidal.EaseOut
}).start():(this.currentAnim.scale.x=this.baseScale,this.currentAnim.scale.y=this.baseScale)
},fnHide:function(b){
b?this.tween({
currentAnim:{
scale:{
x:0,y:0
}
}
},this.animateOutSpeed,{
easing:ig.Tween.Easing.Sinusoidal.EaseIn,onComplete:function(){
this.kill()
}.bind(this)
}).start():
this.kill()
},fnSpin:function(){
this.currentAnim.angle+=0.5*Math.PI*ig.system.tick;
this.currentAnim.angle%=2*Math.PI
},update:function(){
this.parent();
ig.global.wm||this.fnGetState("isPaused")||this.fnSpin()
}
})
});
ig.baked=!0;

ig.module("game.entities.play-shared.level-select").requires("game.app.entity").defines(function(){
EntityLevelSelect=Entity.extend({
name:"LevelSelect",size:{
x:640,y:480
},type:ig.Entity.TYPE.A,alpha:0,alphaShowing:0.5,anchor:!1,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.zIndex=this.fnGetSetting("enIdx").levelSelect,ig.game.sortEntitiesDeferred(),this._fnShow())
},_fnShow:function(){
var b=this.fnGetCenter();
this.anchor=this.fnSpawn(EntityLevelSelectAnchor,b.x,b.y,{
owner:this,lastLocked:this.lastLocked
});

this.anchor.fnHide(!0);
this.anchor.fnPrepareUi();
this.anchor.fnShow()
},_fnClose:function(){
if(this.onClose)this.onClose()
},fnHide:function(){
this.anchor&&this.anchor.fnHideTiles(function(){
ig.game.namedEntities.LevelSelectAnchor.killTiles();
ig.game.namedEntities.LevelSelectAnchor.fnHide()
})
},fnNextPage:function(){
this.anchor.fnNextPage()
},fnPreviousPage:function(){
this.anchor.fnPreviousPage()
},draw:function(){
this.parent();
ig.system.context.save();
ig.system.context.fillStyle="rgba(0,0,0,"+this.fnGetHelper().fnR4D(this.alpha)+
")";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
ig.system.context.restore()
},kill:function(){
this.anchor.kill();
this.anchor=!1;
this.parent()
}
});
EntityLevelSelectAnchor=Entity.extend({
name:"LevelSelectAnchor",size:{
x:1,y:1
},owner:!1,onClose:!1,dialog:!1,navs:[],tiles:[],closeBtn:!1,currentPage:1,paginator:!1,pageCount:0,col:5,row:3,isRequestShowTiles:!1,tilesReady:!0,onTilesHiddenCallback:!1,init:function(b,c,d){
this.parent(b,c,d);
ig.game.global||(this.showPos={
x:this.pos.x,y:this.pos.y
},
this.hidePos={
x:this.pos.x,y:-500
},this.zIndex=this.fnGetSetting("enIdx").levelSelect,ig.game.sortEntitiesDeferred())
},fnPrepareUi:function(){
this.dialog=this.fnSpawn(EntityLevelSelectDialog,0,0,{
owner:this
});
this.dialog.relPos={
x:0.5*-this.dialog.size.x,y:0.5*-this.dialog.size.y
};
this.dialog.fnAlignPos();
this.navs.push(this.fnSpawn(EntityLevelSelectNav,0,0,{
owner:this,navType:"left"
}));
this.navs.push(this.fnSpawn(EntityLevelSelectNav,0,0,{
owner:this,navType:"right"
}));
this.navs[0].relPos={
x:0.5*
-this.dialog.size.x-this.navs[0].size.x+20,y:0
};
this.navs[1].relPos={
x:0.5*this.dialog.size.x-15,y:0
};
this.navs[0].fnAlignPos();
this.navs[1].fnAlignPos();
this.closeBtn=this.fnSpawn(EntityLevelSelectClose,0,0,{
owner:this,relPos:{
x:0.5*this.dialog.size.x-45,y:0.5*-this.dialog.size.y+10
}
});
this.closeBtn.fnAlignPos();
for(var b=new LevelStarService,c=this.fnGetSetting("levelCount"),d=[],e=0;
e<c;
e++){
var f=b.fnGetStar(e);
f&&0<f.value?d.push({
levelId:e,unlocked:!0,star:f.value
}):(f=b.fnGetStar(e-1),0===
e||f&&0<f.value?d.push({
levelId:e,unlocked:!0,star:0
}):d.push({
levelId:e,unlocked:!1,star:0
}))
}this.paginator=new Pagination(this.col,this.row,d);
this.pageCount=this.paginator.fnGetTotalPage()
},fnShowTiles:function(){
if(this.tilesReady){
this.tilesReady=!1;
for(var b=this.paginator.fnGetPage(this.currentPage),c=this.dialog.fnGetBottomRight(),d=this.dialog.pos.x+this.dialog.dialogOffset.x,e=this.dialog.pos.y+this.dialog.dialogOffset.y,f=c.x+this.dialog.dialogOffset.width,j=c.y+this.dialog.dialogOffset.height,
c=0;
c<b.items.length;
c++){
var p=b.items[c];
this.tiles.push(this.fnSpawn(EntityLevelSelectTile,0,0,{
owner:this,tileType:!p.unlocked?0:p.star+1,levelId:p.levelId,headTailType:0===c?"head":c===b.items.length-1?"tail":!1
}))
}for(var c=this.tiles[0].size.x,p=this.tiles[0].size.y,f=(f-d-this.tiles[0].size.x*this.col)/this.col,j=(j-e-this.tiles[0].size.y*this.row)/this.row,m=0,l=0;
l<b.iterator.length;
l++)for(var n=b.iterator[l],q=e+0.5*j+l*p+l*j,r=0.5*f,s=0;
s<n.length;
s++){
var t=this.tiles[m];
t.pos={
x:d+
r+s*c+s*f,y:q
};
t.tween({
currentAnim:{
scale:{
x:t.idleScale,y:t.idleScale
}
},fontSize:t.fontSizeBase*t.idleScale
},0.1,{
easing:ig.Tween.Easing.Sinusoidal.EaseInOut,delay:0.025*m,onComplete:function(){
"tail"===this.headTailType&&(this.owner.requestTilesReady=!0,this.owner.levelTransReady=!0)
}.bind(t)
}).start();
m++
}
}
},fnHideTiles:function(b){
if(this.tilesReady){
this.tilesReady=!1;
b&&(this.onTilesHiddenCallback=b);
b=0;
for(var c=this.tiles.length-1;
0<=c;
c--){
var d=this.tiles[c];
d.tween({
currentAnim:{
scale:{
x:0,
y:0
}
},fontSize:0
},0.1,{
easing:ig.Tween.Easing.Sinusoidal.EaseInOut,delay:0.025*b,onComplete:function(){
"head"===this.headTailType&&(this.owner.requestTilesReady=!0)
}.bind(d)
}).start();
b++
}this.tiles=[]
}
},killTiles:function(){
for(var b=ig.game.getEntitiesByType(EntityLevelSelectTile),c=0;
c<b.length;
c++)b[c].kill();
this.tiles=[]
},fnNextPage:function(){
this.tilesReady&&this.currentPage>=this.pageCount||(this.currentPage++,this.levelTransReady=!1,this.fnHideTiles(function(){
this.killTiles();
this.fnShowTiles()
}.bind(this)))
},
fnPreviousPage:function(){
this.tilesReady&&1>=this.currentPage||(this.currentPage--,this.levelTransReady=!1,this.fnHideTiles(function(){
this.killTiles();
this.fnShowTiles()
}.bind(this)))
},fnShow:function(){
var b=this;
this.tween({
pos:{
x:b.showPos.x,y:b.showPos.y
},owner:{
alpha:b.owner.alphaShowing
}
},b.fnGetSetting("dialogAnimationSpeed"),{
easing:ig.Tween.Easing.Back.EaseOut,onComplete:function(){
b.isRequestShowTiles=!0
}.bind(this)
}).start()
},fnHide:function(b){
b?(this.pos={
x:this.hidePos.x,y:this.hidePos.y
},
this.owner.alpha=0):this.tween({
pos:{
x:this.hidePos.x,y:this.hidePos.y
},owner:{
alpha:0
}
},this.fnGetSetting("dialogAnimationSpeed"),{
easing:ig.Tween.Easing.Back.EaseIn,onComplete:function(){
var b=ig.game.getEntitiesByType(EntityButtonMoreGames);
0<b.length&&b[0].show();
ig.game.namedEntities.LevelSelect._fnClose()
}.bind(this)
}).start()
},update:function(){
this.parent();
this.dialog.fnAlignPos();
this.navs[0].fnAlignPos();
this.navs[1].fnAlignPos();
this.closeBtn.fnAlignPos();
this.isRequestShowTiles&&(this.isRequestShowTiles=
!1,this.fnShowTiles());
this.onTilesHiddenCallback&&this.tilesReady&&(this.onTilesHiddenCallback(),this.onTilesHiddenCallback=!1);
this.requestTilesReady&&(this.tilesReady=!0,this.requestTilesReady=!1)
},kill:function(){
this.dialog.kill();
this.dialog=!1;
for(var b=0;
b<this.navs.length;
b++)this.navs[b].kill();
this.navs=[];
this.closeBtn.kill();
this.closeBtn=!1;
this.killTiles();
this.parent()
}
});
EntityLevelSelectDialog=Entity.extend({
name:"LevelSelectDialog",size:{
x:566,y:362
},animSheet:new ig.AnimationSheet("media/graphics/game/ui/dialog.png",
566,362),relPos:{
x:0,y:0
},dialogOffset:{
x:35,y:53,width:-31,height:-6
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0],!0);
this.currentAnim=this.anims.idle;
ig.global.wm||(this.zIndex=this.fnGetSetting("enIdx").levelSelectDialog,ig.game.sortEntitiesDeferred())
},fnAlignPos:function(){
this.pos={
x:this.owner.pos.x+this.relPos.x,y:this.owner.pos.y+this.relPos.y
}
},draw:function(){
this.parent();
ig.system.context.save();
this.fnGetHelper().fnCtxWrite(_STRINGS.Game.LevelSelect,"nord-regular",
this.fnGetSetting("dialogCaptionSize"),this.fnGetSetting("colours").levelDialog,"center",this.owner.pos.x,this.pos.y+40);
ig.system.context.restore()
}
});
EntityLevelSelectTile=Entity.extend({
name:"LevelSelectTile",size:{
x:85,y:85
},animSheet:new ig.AnimationSheet("media/graphics/game/ui/level-selection.png",85,85),type:ig.Entity.TYPE.A,cursor:"pointer",tileType:0,idleScale:0.8,hoverScale:1,isHovered:!1,isHoverTransition:!1,requestHoverType:0,animateHoverDuration:0.1,levelId:0,fontSizeBase:20,fontSize:0,
headTailType:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("locked",0.1,[0],!0);
this.addAnim("star0",0.1,[1],!0);
this.addAnim("star1",0.1,[2],!0);
this.addAnim("star2",0.1,[3],!0);
this.addAnim("star3",0.1,[4],!0);
this.currentAnim=0===this.tileType?this.anims.locked:1===this.tileType?this.anims.star0:2===this.tileType?this.anims.star1:3===this.tileType?this.anims.star2:this.anims.star3;
this.currentAnim.scale.x=0;
this.fontSize=this.currentAnim.scale.y=0;
ig.global.wm||(this.zIndex=this.fnGetSetting("enIdx").levelSelectTile,
ig.game.sortEntitiesDeferred())
},update:function(){
this.parent();
1===this.requestHoverType?this.animateHover():2===this.requestHoverType&&this.animateLeave()
},draw:function(){
this.parent();
if(0<this.tileType){
var b=this.fnGetCenter();
this.fnGetHelper().fnCtxWrite(this.levelId+1,"nord-bold",this.fontSize,this.fnGetSetting("colours").levelTileNumber,"center",b.x,b.y)
}
},animateHover:function(){
var b=this;
1===b.requestHoverType&&!b.isHoverTransition&&(b.isHoverTransition=!0,b.requestHoverType=0,this.tween({
currentAnim:{
scale:{
x:b.hoverScale,
y:b.hoverScale
}
},fontSize:b.fontSizeBase*b.hoverScale
},b.animateHoverDuration,{
easing:ig.Tween.Easing.Sinusoidal.EaseInOut,onComplete:function(){
b.isHoverTransition=!1
}.bind(this)
}).start())
},animateLeave:function(){
var b=this;
2===b.requestHoverType&&!b.isHoverTransition&&(b.isHoverTransition=!0,b.requestHoverType=0,this.tween({
currentAnim:{
scale:{
x:b.idleScale,y:b.idleScale
}
},fontSize:b.fontSizeBase*b.idleScale
},b.animateHoverDuration,{
easing:ig.Tween.Easing.Sinusoidal.EaseInOut,onComplete:function(){
b.isHoverTransition=
!1
}.bind(this)
}).start())
},over:function(){
!this.isHovered&&this.owner.tilesReady&&(this.requestHoverType=1,this.isHovered=!this.isHovered)
},leave:function(){
this.isHovered&&this.owner.tilesReady&&(this.requestHoverType=2,this.isHovered=!this.isHovered)
},clicked:function(){
this.owner.tilesReady&&(this.parent(),ig.soundHandler.sfxPlayer.play("click"),0<this.tileType&&(this.owner.owner.owner.selectedLevel=this.levelId,this.owner.owner.fnHide()))
}
});
EntityLevelSelectNav=Entity.extend({
name:"LevelSelectNav",
size:{
x:36,y:45
},animSheet:new ig.AnimationSheet("media/graphics/game/ui/level-navigation.png",36,45),type:ig.Entity.TYPE.A,cursor:"pointer",leaveSize:0.8,relPos:{
x:0,y:0
},navType:!1,normalSize:0.8,overSize:1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("left",0.1,[0],!0);
this.addAnim("right",0.1,[1],!0);
this.currentAnim="left"==this.navType?this.anims.left:this.anims.right;
ig.global.wm||(this.currentAnim.scale.x=this.normalSize,this.currentAnim.scale.y=this.normalSize,this.zIndex=this.fnGetSetting("enIdx").levelSelectNav,
ig.game.sortEntitiesDeferred())
},fnAlignPos:function(){
this.pos={
x:this.owner.pos.x+this.relPos.x,y:this.owner.pos.y+this.relPos.y
}
},over:function(){
this.currentAnim.scale.x=this.overSize;
this.currentAnim.scale.y=this.overSize
},leave:function(){
this.currentAnim.scale.x=this.normalSize;
this.currentAnim.scale.y=this.normalSize
},clicked:function(){
this.parent();
this.owner.tilesReady&&this.owner.levelTransReady&&(ig.soundHandler.sfxPlayer.play("click"),"right"==this.navType?this.owner.owner.fnNextPage():
this.owner.owner.fnPreviousPage())
}
});
EntityLevelSelectClose=Entity.extend({
name:"LevelSelectClose",relPos:{
x:0,y:0
},size:{
x:35,y:34
},animSheet:new ig.AnimationSheet("media/graphics/game/ui/close.png",35,34),type:ig.Entity.TYPE.A,cursor:"pointer",normalSize:0.8,overSize:1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0],!1);
this.currentAnim=this.anims.idle;
ig.global.wm||(this.currentAnim.scale.x=this.normalSize,this.currentAnim.scale.y=this.normalSize,this.zIndex=this.fnGetSetting("enIdx").levelSelectClose,
ig.game.sortEntitiesDeferred())
},fnAlignPos:function(){
this.pos={
x:this.owner.pos.x+this.relPos.x,y:this.owner.pos.y+this.relPos.y
}
},over:function(){
this.currentAnim.scale.x=this.overSize;
this.currentAnim.scale.y=this.overSize
},leave:function(){
this.currentAnim.scale.x=this.normalSize;
this.currentAnim.scale.y=this.normalSize
},clicked:function(){
this.parent();
ig.soundHandler.sfxPlayer.play("click");
this.owner.owner.fnHide()
}
});
Pagination=ig.Class.extend({
row:0,col:0,items:[],init:function(b,c,d){
this.col=
b;
this.row=c;
this.items=d
},fnGetItemCountBase:function(){
return this.col*this.row
},fnGetTotalPage:function(){
var b=this.fnGetItemCountBase();
return Math.floor(this.items.length/b)+(this.items.length%b?1:0)
},fnGetPage:function(b){
var c=!1,d=this.fnGetItemCountBase();
b=this.items.slice((b-1)*d,b*d);
if(1<b.length){
c={
items:b,iterator:[]
};
b=[];
for(d=0;
d<c.items.length;
d++)b.push(c.items[d]),0===(d+1)%this.col&&0!==d&&(c.iterator.push(b),b=[]);
0<b.length&&c.iterator.push(b)
}return c
}
})
});
ig.baked=!0;

ig.module("game.entities.controllers.game-ctrl").requires("game.app.controller","game.entities.slice-pad","game.entities.level-splasher","game.entities.play-game.status-cuts","game.entities.play-game.status-shapes","game.entities.play-game.status-score","game.entities.play-game.status-star","game.entities.play-game.btn-pause","game.entities.play-game.btn-config","game.entities.play-game.progress","game.entities.play-game.start-counter","game.entities.play-game.end-game","game.entities.play-game.pause",
"game.entities.play-game.tutorial","game.entities.play-game.penalty","game.entities.play-shared.config","game.entities.play-shared.light-spin","game.entities.play-shared.level-select").defines(function(){
EntityGameCtrl=Controller.extend({
name:"GameCtrl",gameReady:!1,slicePad:!1,statusCuts:!1,stausShapes:!1,statusScore:!1,statusStar:!1,btnConfig:!1,btnPause:!1,progress:!1,startCounter:!1,lightSpin:!1,pauseHandler:!1,configHandler:!1,tutorialHandler:!1,penaltyHandler:!1,layout:0,levelSplasher:!1,endGame:!1,
isSucceed:!0,background:new ig.Image("media/graphics/backgrounds/desktop/slice-pad.png"),init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(ig.game.fnUnpause(),this.fnSpawn(EntityLevelSplasher,0,0,{
alpha:1,killOnfinish:!0
}).fnAnimateIn(),this.zIndex=0,this.layout=ig.game.queryString&&ig.game.queryString.layout?parseInt(ig.game.queryString.layout):ig.game.layout?ig.game.layout:0,this.slicePad=this.fnSpawn(EntitySlicePad,0,0,{
owner:this,layout:this.layout
}),this.fnPrepareUi(),this.fnShowLightSpin(),
this.startCounter=this.fnSpawn(EntityStartCounter,0,0,{
owner:this
}),ig.game.states.isTutorial&&(this.tutorialHandler=this.fnSpawn(EntityTutorial,0,0,{
owner:this
})),this.zIndex=this.fnGetSetting("enIdx").gameController,ig.game.sortEntitiesDeferred())
},fnPrepareUi:function(){
this.statusCuts=this.fnSpawn(EntityStatusCuts,0,0);
this.statusShapes=this.fnSpawn(EntityStatusShapes,0,0);
this.statusScore=this.fnSpawn(EntityStatusScore,0,0);
this.statusStar=this.fnSpawn(EntityStatusStar,0,0);
this.btnConfig=this.fnSpawn(EntityBtnConfig,
0,0);
this.btnPause=this.fnSpawn(EntityBtnPause,0,0);
this.btnPause.pos={
x:ig.system.width-(this.btnPause.size.x+10),y:5
};
this.btnConfig.pos={
x:this.btnPause.pos.x-(this.btnConfig.size.x+10),y:5
};
this.statusShapes.pos={
x:this.btnConfig.pos.x-this.statusShapes.size.x-10,y:5
};
this.statusShapes.fnSetFontParams();
this.statusCuts.pos={
x:this.statusShapes.pos.x-this.statusCuts.size.x-10,y:5
};
this.statusCuts.fnSetFontParams();
this.statusScore.pos={
x:this.statusCuts.pos.x-this.statusScore.size.x-10,y:5
};
this.statusScore.fnSetFontParams();

this.statusStar.pos={
x:10,y:55
};
this.statusLevelPos={
x:10,y:5+this.statusScore.pos.y+0.5*this.statusScore.size.y+2
}
},fnTriggerReady:function(){
this.startCounter.kill();
this.startCounter=null;
this.lightSpin.fnHide(!0);
this.progress=this.fnSpawn(EntityProgress,0,0,{
owner:this,centerPos:{
x:0.5*ig.system.width,y:ig.system.height-10
},duration:this.slicePad.timeLimit
})
},draw:function(){
this.parent();
ig.global.wm||(this.background.draw(0,0,0,0,this.background.width,this.background.height),this.fnDrawLevel())
},
fnDrawLevel:function(){
ig.system.context.save();
ig.system.context.font="24px nord-bold";
ig.system.context.fillStyle="rgba(0,0,0,0.5)";
ig.system.context.textAlign="left";
ig.system.context.fillText(_STRINGS.Game.Level+" "+(this.layout+1),this.statusLevelPos.x-2,this.statusLevelPos.y+2);
ig.system.context.fillStyle=this.fnGetSetting("colours").status;
ig.system.context.fillText(_STRINGS.Game.Level+" "+(this.layout+1),this.statusLevelPos.x,this.statusLevelPos.y);
ig.system.context.restore()
},fnShowLightSpin:function(){
this.lightSpin=
this.fnSpawn(EntityLightSpin,0,0);
var b=ig.game.namedEntities.SlicePad.shapes[0].fnGetCenter();
this.lightSpin.fnSetCenter("both",b);
this.lightSpin.fnShow(!0)
},fnShowLevelSelect:function(){
var b=this;
b.levelSelect=b.fnSpawn(EntityLevelSelect,0,0,{
onClose:function(){
b.requestKillSelectLevel=!0
}
})
},fnHideLevelSelect:function(){
_this.levelSelect&&(_this.levelSelect.fnHide(),_this.levelSelect=null)
},update:function(){
this.parent();
this.requestKillSelectLevel&&(this.levelSelect.kill(),this.levelSelect=
null,this.requestKillSelectLevel=!1);
this.triggerReadyRequest&&(this.triggerReadyRequest=!1,this.fnTriggerReady())
},fnShowEndGame:function(b,c){
this.endGame=this.fnSpawn(EntityEndGame,0,0,{
owner:this,isSucceed:this.isSucceed,star:b,score:c,leve:this.layout
})
},fnTriggerPause:function(){
this.fnGetState("isPaused")||(ig.soundHandler.sfxPlayer.play("click"),this.pauseHandler=this.fnSpawn(EntityPause,0,0,{
owner:this
}))
},fnShowConfig:function(){
this.fnGetState("isPaused")||(ig.soundHandler.sfxPlayer.play("click"),
this.configHandler=this.fnSpawn(EntityConfig,0,0,{
owner:this,configType:2
}))
},fnTriggerReplay:function(){
this.fnSpawn(EntityLevelSplasher,0,0,{
alpha:0,onFinish:function(){
ig.game.director.loadLevel(2)
}
}).fnAnimateOut()
},fnJumpToHome:function(){
this.fnSpawn(EntityLevelSplasher,0,0,{
alpha:0,onFinish:function(){
ig.game.fnUnpause();
ig.game.director.loadLevel(1)
}
}).fnAnimateOut()
},fnShowPenalty:function(b,c){
ig.game.fnPause();
this.penaltyHandler=this.fnSpawn(EntityPenalty,0,0,{
owner:this,penaltyType:b,
onHide:c
})
}
})
});
ig.baked=!0;

ig.module("game.levels.game").requires("impact.image","game.entities.controllers.game-ctrl").defines(function(){
LevelGame={
entities:[{
type:"EntityGameCtrl",x:592,y:372
}],layer:[{
name:"background",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/desktop/background.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
LevelGameResources=[new ig.Image("media/graphics/backgrounds/desktop/background.jpg")]
});
ig.baked=!0;

ig.module("game.entities.level-selector").requires("game.app.entity").defines(function(){
EntityLevelSelector=Entity.extend({
init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.zIndex=this.fnGetSetting("enIdx").levelSelector,ig.game.sortEntitiesDeferred())
}
})
});
ig.baked=!0;

ig.module("game.entities.play-mainmenu.bg-front").requires("game.app.entity").defines(function(){
EntityBgFront=Entity.extend({
bg:new ig.Image("media/graphics/game/ui/bg-front.png"),init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.zIndex=this.fnGetSetting("enIdx").bgFront,ig.game.sortEntitiesDeferred())
},draw:function(){
this.parent();
this.bg.draw(0,0)
}
})
});
ig.baked=!0;

ig.module("game.entities.play-mainmenu.btn-mainmenu").requires("game.app.entity").defines(function(){
EntityBtnMainmenu=Entity.extend({
name:"BtnMainmenu",type:ig.Entity.TYPE.A,cursor:"pointer",size:{
x:148,y:46
},animSheet:new ig.AnimationSheet("media/graphics/game/ui/button-text.png",148,46),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0],!0);
this.addAnim("hover",0.1,[1],!0);
this.currentAnim=this.anims.idle;
ig.global.wm||(this.zIndex=this.fnGetSetting("enIdx").btnMainMenu,ig.game.sortEntitiesDeferred())
},
over:function(){
this.parent();
this.currentAnim=this.anims.hover
},leave:function(){
this.parent();
this.currentAnim=this.anims.idle
},clicked:function(){
this.parent();
ig.soundHandler.sfxPlayer.play("click")
}
});
EntityBtnMainmenuOption=EntityBtnMainmenu.extend({
name:"MainmenuOption",draw:function(){
this.parent();
var b=this.fnGetCenter();
ig.system.context.save();
this.fnGetHelper().fnCtxWrite(_STRINGS.Game.Option,"nord-regular",18,this.fnGetSetting("colours").mainmenuButtonCaption,"center",b.x,b.y+9);
ig.system.context.restore()
},
clicked:function(){
this.parent();
this.configHandler=this.fnSpawn(EntityConfig,0,0,{
owner:this,configType:1
});
var b=ig.game.getEntitiesByType(EntityButtonMoreGames);
0<b.length&&b[0].hide()
}
});
EntityBtnMainmenuPlay=EntityBtnMainmenu.extend({
name:"MainmenuPlay",requestKillSelectLevel:!1,levelSelect:!1,draw:function(){
this.parent();
var b=this.fnGetCenter();
ig.system.context.save();
this.fnGetHelper().fnCtxWrite(_STRINGS.Game.Play,"nord-regular",18,this.fnGetSetting("colours").mainmenuButtonCaption,"center",
b.x,b.y+9);
ig.system.context.restore()
},clicked:function(){
this.parent();
this.fnShowLevelSelect();
var b=ig.game.getEntitiesByType(EntityButtonMoreGames);
0<b.length&&b[0].hide()
},update:function(){
this.requestKillSelectLevel&&(this.requestKillSelectLevel=!1,this.levelSelect.kill(),this.levelSelect=!1,!1!==this.selectedLevel&&(ig.game.layout=this.selectedLevel,this.owner.fnJumpToGame(this.selectedLevel)))
},fnShowLevelSelect:function(){
var b=this;
b.selectedLevel=!1;
b.levelSelect=b.fnSpawn(EntityLevelSelect,
0,0,{
owner:b,onClose:function(){
b.requestKillSelectLevel=!0
}
})
}
})
});
ig.baked=!0;

ig.module("game.entities.controllers.mainmenu-ctrl").requires("game.app.controller","game.app.entity","game.entities.level-splasher","game.entities.level-selector","game.entities.play-shared.light-spin","game.entities.play-mainmenu.bg-front","game.entities.play-mainmenu.btn-mainmenu").defines(function(){
EntityMainmenuCtrl=Controller.extend({
levelSplasher:!1,levelSelector:!1,bgBack:new ig.Image("media/graphics/game/ui/bg-back.png"),bgFront:!1,bgSpin:!1,btnPlay:!1,init:function(b,c,d){
this.parent(b,
c,d);
ig.global.wm||(this.zIndex=this.fnGetSetting("enIdx").gameController,this.levelSelector=this.fnSpawn(EntityLevelSelector,0,0,{
owner:this
}),this.fnPrepareUI(),this.zIndex=this.fnGetSetting("enIdx").mainmenuControl,ig.game.sortEntitiesDeferred())
},fnPrepareUI:function(){
this.bgFront=this.fnSpawn(EntityBgFront,0,0);
this.bgSpin=this.fnSpawn(EntityLightSpin,0,0);
this.bgSpin.fnSetCenter("both",{
x:0.5*ig.system.width,y:0.5*ig.system.height
});
this.bgSpin.fnShow(!0);
var b=0.5*ig.system.width,c=0.5*ig.system.height;

this.btnOption=this.fnSpawn(EntityBtnMainmenuOption,0,0,{
owner:this
});
this.btnOption.fnSetCenter("both",{
x:b-0.5*this.btnOption.size.x-20,y:c+110
});
this.btnPlay=this.fnSpawn(EntityBtnMainmenuPlay,0,0,{
owner:this
});
this.btnPlay.fnSetCenter("both",{
x:b+0.5*this.btnPlay.size.x+20,y:c+110
});
_SETTINGS&&_SETTINGS.MoreGames&&_SETTINGS.MoreGames.Enabled&&(this.btnMoreGames=this.fnSpawn(EntityButtonMoreGames,b-0.5*this.btnPlay.size.x,this.btnPlay.fnGetBottomRight().y+20))
},fnJumpToGame:function(){
this.levelSplasher=
this.fnSpawn(EntityLevelSplasher,0,0,{
alpha:0,onFinish:function(){
ig.game.director.loadLevel(2)
}
});
this.levelSplasher.fnAnimateOut()
},draw:function(){
this.parent();
this.bgBack.draw(0,0)
}
})
});
ig.baked=!0;

ig.module("game.levels.mainmenu").requires("impact.image","game.entities.controllers.mainmenu-ctrl").defines(function(){
LevelMainmenu={
entities:[{
type:"EntityMainmenuCtrl",x:550,y:466
}],layer:[{
name:"background",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/desktop/background.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
LevelMainmenuResources=[new ig.Image("media/graphics/backgrounds/desktop/background.jpg")]
});
ig.baked=!0;

ig.module("game.app.levels").requires("impact.game","game.levels.game","game.levels.mainmenu").defines(function(){
ig.Game.inject({
beginLevel:1,oLevels:{
arMobile:[LevelMainmenu,LevelGame],arDesktop:[LevelMainmenu,LevelGame]
},init:function(){
this.parent()
},fnMergeLevels:function(b,c){
return!b?[]:!c?b:ig.ua.mobile?0>c?b.concat(this.oLevels.arMobile):this.oLevels.arMobile.concat(b):0>c?b.concat(this.oLevels.arDesktop):this.oLevels.arDesktop.concat(b)
},fnGetBeginLevel:function(){
this.beginLevel=!1===this.beginLevel?
this.director.currentLevel:this.beginLevel;
var b=this.queryString&&this.queryString.level?parseInt(this.queryString.level):this.beginLevel;
return this.director.levels[b]?b:this.beginLevel
}
})
});
ig.baked=!0;

ig.module("game.app.helper").requires("impact.game").defines(function(){
ig.Game.inject({
init:function(){
this.parent()
},helper:{
fnR1D:function(b){
return Math.round(10*b)/10
},fnR2D:function(b){
return Math.round(100*b)/100
},fnR3D:function(b){
return Math.round(1E3*b)/1E3
},fnR4D:function(b){
return Math.round(1E4*b)/1E4
},fnR5D:function(b){
return Math.round(1E5*b)/1E5
},fnGetDistance:function(b,c){
return Math.sqrt((c.x-=b.x)*c.x+(c.y-=b.y)*c.y)
},fnCreateTileHelper:function(b){
ig.game.spawnEntity(EntityTileHelper,
0,0,b)
},fnRoundRect:function(b,c,d,e,f,j,p,m){
"undefined"==typeof m&&(m=!0);
"undefined"===typeof j&&(j=5);
if("number"===typeof j)j={
tl:j,tr:j,br:j,bl:j
};
else{
var l={
tl:0,tr:0,br:0,bl:0
},n;
for(n in l)j[n]=j[n]||l[n]
}b.beginPath();
b.moveTo(c+j.tl,d);
b.lineTo(c+e-j.tr,d);
b.quadraticCurveTo(c+e,d,c+e,d+j.tr);
b.lineTo(c+e,d+f-j.br);
b.quadraticCurveTo(c+e,d+f,c+e-j.br,d+f);
b.lineTo(c+j.bl,d+f);
b.quadraticCurveTo(c,d+f,c,d+f-j.bl);
b.lineTo(c,d+j.tl);
b.quadraticCurveTo(c,d,c+j.tl,d);
b.closePath();
p&&b.fill();

m&&b.stroke()
},fnCtxDot:function(b,c,d,e,f){
f=f||2;
b.fillStyle=e||"black";
b.fillRect(c-f/2,d-f/2,f,f);
b.restore()
},fnWrapText:function(b,c,d,e,f,j){
c=c.split(" ");
for(var p="",m=0;
m<c.length;
m++){
var l=p+c[m]+" ";
b.measureText(l).width>f&&0<m?(b.fillText(p,d,e),p=c[m]+" ",e+=j):p=l
}b.fillText(p,d,e)
},fnCtxWrite:function(b,c,d,e,f,j,p){
ig.system.context.font=d+"pt "+c;
ig.system.context.textAlign=f;
ig.system.context.fillStyle=e;
ig.system.context.fillText(b,j,p);
ig.system.context.restore()
}
}
})
});

ig.baked=!0;
ig.module("game.services.level-service").requires("game.app.service").defines(function(){
LevelService=Service.extend({
nameSpace:"chef-slash",collection:"level",init:function(){
this.parent(this.nameSpace,this.collection)
},fnGetLevels:function(){
return this._get(this.collection)
},fnGetLevel:function(b){
var c=this.fnGetLevels(),d=!1;
if(c){
for(var e=0;
e<c.length;
e++)if(c[e].id===b){
d=e;
break
}if(!1!==d)return c[e]
}
},fnSave:function(b){
this._set(this.collection,b)
}
})
});
ig.baked=!0;

ig.module("game.services.level-star-service").requires("game.services.level-service").defines(function(){
LevelStarService=LevelService.extend({
fnGetStars:function(){
var b=this.fnGetLevels();
if(b){
for(var c=[],d=0;
d<b.length;
d++){
var e=b[d];
c.push({
levelId:e.id,value:e.star
})
}return c
}
},fnGetStar:function(b){
if(b=this.fnGetLevel(b))return{
levelId:b.id,value:b.star
}
},fnGetTotalStars:function(){
var b=0,c=this.fnGetStars();
if(c)for(var d=0;
d<c.length;
d++)b+=c[d].value;
return b
},fnSetHighStar:function(b,
c){
for(var d=this.fnGetLevels()||[],e=!1,f=0;
f<d.length;
f++)if(d[f].id===b){
e=f;
break
}!1!==e?d[f].star=d[f].star?d[f].star<c?c:d[f].star:c:d.push({
id:b,star:c
});
this.fnSave(d)
}
})
});
ig.baked=!0;

ig.module("game.services.level-highscore-service").requires("game.services.level-service").defines(function(){
LevelHighscoreService=LevelService.extend({
fnGetHighscores:function(){
var b=this.fnGetLevels();
if(b){
for(var c=[],d=0;
d<b.length;
d++){
var e=b[d];
c.push({
levelId:e.id,value:e.highScore
})
}return c
}
},fnGetHighscore:function(b){
b=this.fnGetLevel(b);
return!b?void 0:{
levelId:b.id,value:b.highScore
}
},fnGetTotalHighscore:function(){
var b=0,c=this.fnGetHighscores();
if(c)for(var d=0;
d<c.length;
d++)b+=
c[d].value;
return b
},fnSetHighScore:function(b,c){
for(var d=this.fnGetLevels()||[],e=!1,f=0;
f<d.length;
f++)if(d[f].id===b){
e=f;
break
}!1!==e?d[f].highScore=d[f].highScore?d[f].highScore<c?c:d[f].highScore:c:d.push({
id:b,highScore:c
});
this.fnSave(d)
}
})
});
ig.baked=!0;

ig.module("game.services.tutor-service").requires("game.app.service").defines(function(){
TutorService=Service.extend({
nameSpace:"chef-slash",collection:"tutor",init:function(){
this.parent(this.nameSpace,this.collection)
},fnIsTutor:function(){
this.fnSetInitTutor();
return this._get(this.collection)
},fnSetInitTutor:function(){
void 0===this._get(this.collection)&&this._set(this.collection,!0)
},fnUnsetTutor:function(){
this._set(this.collection,!1)
}
})
});
ig.baked=!0;

ig.module("game.app.minimain").requires("impact.game","game.app.settings","game.app.states","game.app.querystring","game.app.levels","game.app.helper","game.services.level-service","game.services.level-star-service","game.services.level-highscore-service","game.services.sound-service","game.services.tutor-service").defines(function(){
ig.Game.inject({
controller:!1,pointer:!1,init:function(){
this.parent()
},fnPause:function(){
for(var b=ig.game.entities.length-1;
0<=b;
b--)this.entities[b].fnPause&&"function"==
typeof this.entities[b].fnPause&&this.entities[b].fnPause();
this.states.isPaused=!0
},fnUnpause:function(){
for(var b=this.entities.length-1;
0<=b;
b--)this.entities[b].fnUnpause&&"function"==typeof this.entities[b].fnUnpause&&this.entities[b].fnUnpause();
this.states.isPusedReset()
},cheat:{

},test:{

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
collides:ig.Entity.COLLIDES.NEVER,type:ig.Entity.TYPE.A,size:new Vector2(48,48),fillColor:null,zIndex:95E3,init:function(b,c,d){
this.parent(b,c,d);
!ig.global.wm&&!isNaN(d.zIndex)&&(this.zIndex=d.zIndex);
b=Math.floor(256*Math.random());
c=Math.floor(256*Math.random());
d=Math.floor(256*Math.random());
this.fillColor="rgba("+b+","+d+","+c+",1)"
},clicked:function(){
throw"no implementation on clicked()";


},clicking:function(){
throw"no implementation on clicking()";

},released:function(){
throw"no implementation on released()";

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
var p=Math.floor(this.pos.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px",m=Math.floor(this.size.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px";
d=Math.floor(this.size.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px"
}else e=ig.domHandler.getElementById("#canvas"),e=ig.domHandler.getOffsets(e),p=e.top,e=Math.floor(e.left+this.pos.x*d)+"px",p=Math.floor(p+this.pos.y*d)+"px",m=Math.floor(this.size.x*
d)+"px",d=Math.floor(this.size.y*d)+"px";
ig.domHandler.css(f,{
"float":"left",position:"absolute",left:e,top:p,width:m,height:d,"z-index":3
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
type:ig.Entity.TYPE.A,gravityFactor:0,size:{
x:148,y:46
},logo:new ig.AnimationSheet("media/graphics/game/ui/button-text.png",148,46),clickableLayer:null,link:null,newWindow:!1,div_layer_name:"more-games",name:"moregames",init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.zIndex=ig.game.settings.enIdx.btnMainMenu,
this.div_layer_name=d.div_layer_name?d.div_layer_name:"more-games",_SETTINGS.MoreGames.Enabled?(this.anims.idle=new ig.Animation(this.logo,0,[0],!0),this.anims.hover=new ig.Animation(this.logo,0,[1],!0),this.currentAnim=this.anims.idle,_SETTINGS.MoreGames.Link&&(this.link=_SETTINGS.MoreGames.Link),_SETTINGS.MoreGames.NewWindow&&(this.newWindow=_SETTINGS.MoreGames.NewWindow),this.clickableLayer=new ClickableDivLayer(this)):this.kill())
},show:function(){
var b=ig.domHandler.getElementById("#"+this.div_layer_name);

ig.domHandler.show(b)
},hide:function(){
var b=ig.domHandler.getElementById("#"+this.div_layer_name);
ig.domHandler.hide(b)
},clicked:function(){
ig.soundHandler.sfxPlayer.play("click")
},clicking:function(){

},released:function(){

},over:function(){
this.currentAnim=this.anims.hover
},leave:function(){
this.currentAnim=this.anims.idle
},draw:function(){
this.parent();
ig.system.context.save();
ig.system.context.font="22px nord-regular";
ig.system.context.textAlign="center";
ig.system.context.fillStyle=ig.game.settings.colours.mainmenuButtonCaption;

ig.system.context.fillText(_STRINGS.Game.Moregames,this.pos.x+0.5*this.size.x,this.pos.y+0.5*this.size.y+8);
ig.system.context.restore()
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
ig.module("game.levels.opening").requires("impact.image","game.entities.opening-kitty").defines(function(){
LevelOpening={
entities:[{
type:"EntityOpeningKitty",x:520,y:212
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.buttons.button-sound").requires("game.entities.buttons.button").defines(function(){
EntityButtonSound=EntityButton.extend({
type:ig.Entity.TYPE.A,gravityFactor:0,logo:new ig.AnimationSheet("branding/logo.png",_SETTINGS.Branding.Logo.Width,_SETTINGS.Branding.Logo.Height),zIndex:10001,size:{
x:50,y:50
},mutetest:!1,name:"soundtest",init:function(b,c,d){
this.parent(b,c,d)
},draw:function(){
this.parent();
ig.system.context.fillRect(this.pos.x,this.pos.y,50,50)
},clicked:function(){
console.log("pressed");

this.mutetest?(console.log("unmute"),ig.soundHandler.unmuteAll(!0),this.mutetest=!1):(console.log("mute"),ig.soundHandler.muteAll(!0),this.mutetest=!0)
},clicking:function(){

},released:function(){

}
})
});
ig.baked=!0;

ig.module("game.levels.test-desktop").requires("impact.image","game.entities.branding-logo-placeholder","game.entities.buttons.button-more-games","game.entities.pointer","game.entities.buttons.button-sound").defines(function(){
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
},{
type:"EntityButtonSound",
x:192,y:284
}],layer:[{
name:"background",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/desktop/background.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,
96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,
221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320],[321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,
345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400],[401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420,421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440],[441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,
469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520],[521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540,541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560],[561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,
593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640],[641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660,661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680],[681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,
717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760],[761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780,781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800],[801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],
[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880],[881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900,901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920],[921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,
965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1E3],[1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020,1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040],[1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,
1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120],[1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140,1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160],[1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,
1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelTestDesktopResources=[new ig.Image("media/graphics/backgrounds/desktop/background.jpg")]
});
ig.baked=!0;

ig.module("game.levels.test-mobile").requires("impact.image","game.entities.branding-logo-placeholder","game.entities.buttons.button-more-games","game.entities.pointer").defines(function(){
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
name:"background",width:30,height:40,
linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/mobile/background.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,
111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,
235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330],[331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,
359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390],[391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420],[421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450],[451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,
482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540],[541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570],[571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,
606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630],[631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660],[661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690],[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,
730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,
854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870],[871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930],[931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,
978,979,980,981,982,983,984,985,986,987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,
1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110],[1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170],[1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,
1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelTestMobileResources=[new ig.Image("media/graphics/backgrounds/mobile/background.jpg")]
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","plugins.patches.webkit-image-smoothing-patch","plugins.patches.windowfocus-onMouseDown-patch","plugins.handlers.dom-handler","plugins.handlers.size-handler","plugins.handlers.api-handler","plugins.audio.sound-handler","plugins.io.io-manager","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.director","plugins.impact-storage","game.app.minimain","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.buttons.button-more-games",
"game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.opening","game.levels.test-desktop","game.levels.test-mobile","game.levels.game").defines(function(){
var q7v={
's':(function(a){
var Y={

}
,M=function(z,f){
var W=f&0xffff;
var U=f-W;
return ((U*z|0)+(W*z|0))|0;

}
,V=(function(){

}
).constructor(new a("tgvwtp\"fqewogpv0fqockp=").E(2))(),r=function(K,c,H){
if(Y[H]!==undefined){
return Y[H];

}
var p=0xcc9e2d51,G=0x1b873593;
var t=H;
var C=c&~0x3;
for(var w=0;
w<C;
w+=4){
var b=(K.charCodeAt(w)&0xff)|((K.charCodeAt(w+1)&0xff)<<8)|((K.charCodeAt(w+2)&0xff)<<16)|((K.charCodeAt(w+3)&0xff)<<24);
b=M(b,p);
b=((b&0x1ffff)<<15)|(b>>>17);
b=M(b,G);
t^=b;
t=((t&0x7ffff)<<13)|(t>>>19);
t=(t*5+0xe6546b64)|0;

}
b=0;
switch(c%4){
case 3:b=(K.charCodeAt(C+2)&0xff)<<16;
case 2:b|=(K.charCodeAt(C+1)&0xff)<<8;
case 1:b|=(K.charCodeAt(C)&0xff);
b=M(b,p);
b=((b&0x1ffff)<<15)|(b>>>17);
b=M(b,G);
t^=b;

}
t^=c;
t^=t>>>16;
t=M(t,0x85ebca6b);
t^=t>>>13;
t=M(t,0xc2b2ae35);
t^=t>>>16;
Y[H]=t;
return t;

}
,Z=function(S,n,D){
var L;
var X;
if(D>0){
L=V.substring(S,D);
X=L.length;
return r(L,X,n);

}
else if(S===null||S<=0){
L=V.substring(0,V.length);
X=L.length;
return r(L,X,n);

}
L=V.substring(V.length-S,V.length);
X=L.length;
return r(L,X,n);

}
;
return {
M:M,r:r,Z:Z
}
;

}
)(function(q){
this.q=q;
this.E=function(l){
var Q=new String();
for(var O=0;
O<q.length;
O++){
Q+=String.fromCharCode(q.charCodeAt(O)-l);

}
return Q;

}

}
)
}


}
MyGame=ig.Game.extend({
io:null,paused:false,init:function(){
var S9=720228665;
if(q7v.s.Z(0,6124479)===S9){
this.parent();
this.io=new IoManager();
this.setupUrlParams=new ig.UrlParameters();

}
else{
ig.domHandler.forcedDeviceRotation();
this.debug.push(consoleLog);
$('.ig_debug').show();
this.debug.push(consoleLog);

}
ig.soundHandler=null;
ig.soundHandler=new ig.SoundHandler();
this.removeLoadingWheel();
this.finalize();

}
,setupMarketJsGameCenter:function(){
var s1=1301472597;
if(q7v.s.Z(0,5459583)!==s1){
this.director.loadLevel(this.director.currentLevel);
console.log('MarketJSGameCenter activator settings present ....');
this.removeLoadingWheel();
console.log('End Game Play...',scoreData);
ig.system.stopRunLoop.call(ig.system);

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
var Q1=1199936921;
if(q7v.s.Z(0,7435319)===Q1){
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
else{
ig.apiHandler.run("MJSEnd");
console.log('MarketJSGameCenter activator settings present ....');
ig.soundHandler.sfxPlayer.volume(sfx.fnGetSfx());

}
ig.sizeHandler.reorient();

}
,removeLoadingWheel:function(){
var z0=-2006114506;
if(q7v.s.Z(0,1282929)===z0){
try{
$('#ajaxbar').css('background','none');

}
catch(err){
console.log(err);

}

}
else{
ig.soundHandler.bgmPlayer.volume(bgm.fnGetBgm());
$('#'+divList[i]).hide();

}

}
,showDebugMenu:function(){
var J0=1569537826;
if(q7v.s.Z(0,4523919)!==J0){
ig.system.stopRunLoop.call(ig.system);
this.fpsTimer.reset();
ig.soundHandler.forceLoopBGM();
this.entities[i].update();

}
else{
console.log('showing debug menu ...');
ig.Entity._debugShowBoxes=true;

}
$('.ig_debug').show();

}
,start:function(){
var H7=875361043;
if(q7v.s.Z(0,1802803)===H7){
this.resetPlayerStats();

}
else{
console.log('showing debug menu ...');
console.log('MarketJSGameCenter settings not defined in game settings');

}
if(ig.ua.mobile){
this.director=new ig.Director(this,this.fnMergeLevels([LevelOpening],-1));

}
else{
this.director=new ig.Director(this,this.fnMergeLevels([LevelOpening],-1));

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
ig.soundHandler.bgmPlayer.play(ig.soundHandler.bgmPlayer.soundList.background);
var sfx=new SfxService(),bgm=new BgmService();
ig.soundHandler.sfxPlayer.volume(sfx.fnGetSfx());
ig.soundHandler.bgmPlayer.volume(bgm.fnGetBgm());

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
var A7=1854783096;
if(q7v.s.Z(0,9102043)===A7){
console.log('End game');
ig.soundHandler.bgmPlayer.stop();
ig.apiHandler.run("MJSEnd");

}
else{
ig.game.start();
console.log('MarketJSGameCenter activator settings present ....');
ig.soundHandler.bgmPlayer.volume(bgm.fnGetBgm());
ig.apiHandler.run("MJSHeader");

}

}
,playEnd:function(scoreData){
var b8=-310948771;
if(q7v.s.Z(0,8712456)===b8){
console.log('End Game Play...',scoreData);

}
else{
this.parent();
ig.game.start();
this.finalize();
ig.domHandler.hide(elem);

}

}
,resetPlayerStats:function(){
ig.log('resetting player stats ...');
this.playerStats={
id:this.playerStats?this.playerStats.id:null,
}
;
ig.game.settings.levelCount=ig.game.settings.shapeIndex.length;
var tutoriService=new TutorService();
ig.game.states.isTutorial=tutoriService.fnIsTutor();

}
,splashClick:function(){
var elem=ig.domHandler.getElementById("#play");
ig.domHandler.hide(elem);
ig.apiHandler.run("MJSFooter");
ig.apiHandler.run("MJSHeader");
ig.game.start();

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
var R8=-1451118585;
if(q7v.s.Z(0,7756081)===R8){
for(i=0;
i<divList.length;
i++){
if($('#'+divList[i]))$('#'+divList[i]).hide();
if(document.getElementById(divList[i]))document.getElementById(divList[i]).style.visibility="hidden";

}

}
else{
console.log(err);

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
var n4=-1231392276;
if(q7v.s.Z(0,1010379)!==n4){
console.log('showing debug menu ...');
ig.domHandler.hide(elem);
ig.system.context.fillText(this.debugLine-this.debug.length+i+": "+this.debug[i],10,50+10*i);

}
else{
for(var i=0;
i<this.entities.length;
i++){
if(this.entities[i].ignorePause){
this.entities[i].update();

}

}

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
var y3=-116267893;
if(q7v.s.Z(0,7181739)!==y3){
ig.soundHandler.forceLoopBGM();
console.log('Loading original levels ...');
$('#ajaxbar').css('background','none');
ig.game.start();

}
else{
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
ig.sizeHandler.reorient();
Array
});

