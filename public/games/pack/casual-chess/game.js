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
MainMenu:"Main Menu",Replay:"Play Again",Start:"Start",Options:"Options",OK:"OK",CheckWinBlack:"Wins",
CheckWinWhite:"Wins",DrawThreefold:"Draw by in threefold repetition.",DrawStalemate:"Draw by in stalemate.",PawnPromote:"PAWN PROMOTION",Queen:"Queen",Rook:"Rook",Bishop:"Bishop",Knight:"Knight",Player:"Player",Computer:"Computer"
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
function d(b,E,d){
if(d===c&&1===b.nodeType)if(d="data-"+E.replace(Dc,"-$1").toLowerCase(),d=b.getAttribute(d),"string"==typeof d){
try{
d="true"===d?!0:"false"===d?!1:"null"===d?null:+d+""===d?+d:Ec.test(d)?g.parseJSON(d):d
}catch(e){

}g.data(b,E,d)
}else d=c;
return d
}function e(b){
for(var c in b)if(!("data"===c&&g.isEmptyObject(b[c]))&&"toJSON"!==c)return!1;
return!0
}function f(){
return!1
}function j(){
return!0
}function q(b){
return!b||!b.parentNode||11===b.parentNode.nodeType
}function p(b,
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
if(Gc.test(c))return g.filter(c,e,!d);
c=g.filter(c,e)
}return g.grep(b,function(b){
return 0<=g.inArray(b,c)===d
})
}function m(b){
var c=Rb.split("|");
b=b.createDocumentFragment();
if(b.createElement)for(;
c.length;
)b.createElement(c.pop());

return b
}function n(b,c){
if(1===c.nodeType&&g.hasData(b)){
var d,e,l;
e=g._data(b);
var f=g._data(c,e),v=e.events;
if(v)for(d in delete f.handle,f.events={

},v){
e=0;
for(l=v[d].length;
e<l;
e++)g.event.add(c,d,v[d][e])
}f.data&&(f.data=g.extend({

},f.data))
}
}function r(b,c){
var d;
1===c.nodeType&&(c.clearAttributes&&c.clearAttributes(),c.mergeAttributes&&c.mergeAttributes(b),d=c.nodeName.toLowerCase(),"object"===d?(c.parentNode&&(c.outerHTML=b.outerHTML),g.support.html5Clone&&b.innerHTML&&!g.trim(c.innerHTML)&&
(c.innerHTML=b.innerHTML)):"input"===d&&Sb.test(b.type)?(c.defaultChecked=c.checked=b.checked,c.value!==b.value&&(c.value=b.value)):"option"===d?c.selected=b.defaultSelected:"input"===d||"textarea"===d?c.defaultValue=b.defaultValue:"script"===d&&c.text!==b.text&&(c.text=b.text),c.removeAttribute(g.expando))
}function s(b){
return"undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName("*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll("*"):[]
}function F(b){
Sb.test(b.type)&&(b.defaultChecked=
b.checked)
}function G(b,c){
if(c in b)return c;
for(var d=c.charAt(0).toUpperCase()+c.slice(1),e=c,g=Tb.length;
g--;
)if(c=Tb[g]+d,c in b)return c;
return e
}function B(b,c){
return b=c||b,"none"===g.css(b,"display")||!g.contains(b.ownerDocument,b)
}function H(b,c){
for(var d,e,l=[],f=0,v=b.length;
f<v;
f++)d=b[f],d.style&&(l[f]=g._data(d,"olddisplay"),c?(!l[f]&&"none"===d.style.display&&(d.style.display=""),""===d.style.display&&B(d)&&(l[f]=g._data(d,"olddisplay",fa(d.nodeName)))):(e=Y(d,"display"),!l[f]&&
"none"!==e&&g._data(d,"olddisplay",e)));
for(f=0;
f<v;
f++)if(d=b[f],d.style&&(!c||"none"===d.style.display||""===d.style.display))d.style.display=c?l[f]||"":"none";
return b
}function I(b,c,d){
return(b=Hc.exec(c))?Math.max(0,b[1]-(d||0))+(b[2]||"px"):c
}function D(b,c,d,e){
c=d===(e?"border":"content")?4:"width"===c?1:0;
for(var l=0;
4>c;
c+=2)"margin"===d&&(l+=g.css(b,d+Aa[c],!0)),e?("content"===d&&(l-=parseFloat(Y(b,"padding"+Aa[c]))||0),"margin"!==d&&(l-=parseFloat(Y(b,"border"+Aa[c]+"Width"))||0)):(l+=
parseFloat(Y(b,"padding"+Aa[c]))||0,"padding"!==d&&(l+=parseFloat(Y(b,"border"+Aa[c]+"Width"))||0));
return l
}function X(b,c,d){
var e="width"===c?b.offsetWidth:b.offsetHeight,l=!0,f=g.support.boxSizing&&"border-box"===g.css(b,"boxSizing");
if(0>=e||null==e){
e=Y(b,c);
if(0>e||null==e)e=b.style[c];
if(Za.test(e))return e;
l=f&&(g.support.boxSizingReliable||e===b.style[c]);
e=parseFloat(e)||0
}return e+D(b,c,d||(f?"border":"content"),l)+"px"
}function fa(b){
if(tb[b])return tb[b];
var c=g("<"+b+">").appendTo(u.body),
d=c.css("display");
c.remove();
if("none"===d||""===d){
Ga=u.body.appendChild(Ga||g.extend(u.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!Ha||!Ga.createElement)Ha=(Ga.contentWindow||Ga.contentDocument).document,Ha.write("<!doctype html><html><body>"),Ha.close();
c=Ha.body.appendChild(Ha.createElement(b));
d=Y(c,"display");
u.body.removeChild(Ga)
}return tb[b]=d,d
}function S(b,c,d,e){
var l;
if(g.isArray(c))g.each(c,function(c,E){
d||Ic.test(b)?e(b,E):S(b+"["+("object"==typeof E?c:"")+"]",
E,d,e)
});
else if(!d&&"object"===g.type(c))for(l in c)S(b+"["+l+"]",c[l],d,e);
else e(b,c)
}function Ba(b){
return function(c,d){
"string"!=typeof c&&(d=c,c="*");
var e,l,f=c.toLowerCase().split(C),v=0,m=f.length;
if(g.isFunction(d))for(;
v<m;
v++)e=f[v],(l=/^\+/.test(e))&&(e=e.substr(1)||"*"),e=b[e]=b[e]||[],e[l?"unshift":"push"](d)
}
}function Ca(b,d,e,g,l,f){
l=l||d.dataTypes[0];
f=f||{

};
f[l]=!0;
var v;
l=b[l];
for(var m=0,j=l?l.length:0,n=b===ub;
m<j&&(n||!v);
m++)v=l[m](d,e,g),"string"==typeof v&&(!n||f[v]?v=
c:(d.dataTypes.unshift(v),v=Ca(b,d,e,g,v,f)));
return(n||!v)&&!f["*"]&&(v=Ca(b,d,e,g,"*",f)),v
}function ga(b,d){
var e,l,f=g.ajaxSettings.flatOptions||{

};
for(e in d)d[e]!==c&&((f[e]?b:l||(l={

}))[e]=d[e]);
l&&g.extend(!0,b,l)
}function ba(){
try{
return new b.XMLHttpRequest
}catch(A){

}
}function da(){
return setTimeout(function(){
$a=c
},0),$a=g.now()
}function ca(b,c,d){
var e,l=0,f=ab.length,v=g.Deferred().always(function(){
delete m.elem
}),m=function(){
for(var c=$a||da(),c=Math.max(0,j.startTime+j.duration-c),
d=1-(c/j.duration||0),E=0,e=j.tweens.length;
E<e;
E++)j.tweens[E].run(d);
return v.notifyWith(b,[j,d,c]),1>d&&e?c:(v.resolveWith(b,[j]),!1)
},j=v.promise({
elem:b,props:g.extend({

},c),opts:g.extend(!0,{
specialEasing:{

}
},d),originalProperties:c,originalOptions:d,startTime:$a||da(),duration:d.duration,tweens:[],createTween:function(c,d){
var E=g.Tween(b,j.opts,c,d,j.opts.specialEasing[c]||j.opts.easing);
return j.tweens.push(E),E
},stop:function(c){
for(var d=0,E=c?j.tweens.length:0;
d<E;
d++)j.tweens[d].run(1);

return c?v.resolveWith(b,[j,c]):v.rejectWith(b,[j,c]),this
}
});
c=j.props;
d=j.opts.specialEasing;
var n,t,r,s;
for(e in c)if(n=g.camelCase(e),t=d[n],r=c[e],g.isArray(r)&&(t=r[1],r=c[e]=r[0]),e!==n&&(c[n]=r,delete c[e]),(s=g.cssHooks[n])&&"expand"in s)for(e in r=s.expand(r),delete c[n],r)e in c||(c[e]=r[e],d[e]=t);
else d[n]=t;
for(;
l<f;
l++)if(e=ab[l].call(j,b,c,j.opts))return e;
var p=j;
g.each(c,function(b,A){
for(var c=(Ra[b]||[]).concat(Ra["*"]),d=0,E=c.length;
d<E&&!c[d].call(p,b,A);
d++);

});
return g.isFunction(j.opts.start)&&
j.opts.start.call(b,j),g.fx.timer(g.extend(m,{
anim:j,queue:j.opts.queue,elem:b
})),j.progress(j.opts.progress).done(j.opts.done,j.opts.complete).fail(j.opts.fail).always(j.opts.always)
}function V(b,c,d,e,g){
return new V.prototype.init(b,c,d,e,g)
}function oa(b,c){
var d,e={
height:b
},g=0;
for(c=c?1:0;
4>g;
g+=2-c)d=Aa[g],e["margin"+d]=e["padding"+d]=b;
return c&&(e.opacity=e.width=b),e
}function Sa(b){
return g.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var Ta,ta,u=b.document,Ia=b.location,
vb=b.navigator,wa=b.jQuery,Ja=b.$,bb=Array.prototype.push,ja=Array.prototype.slice,cb=Array.prototype.indexOf,db=Object.prototype.toString,z=Object.prototype.hasOwnProperty,Ua=String.prototype.trim,g=function(b,c){
return new g.fn.init(b,c,Ta)
},Ka=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,wb=/\S/,C=/\s+/,pa=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,x=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Q=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,J=/^[\],:{

}\s]*$/,K=/(?:^|:|,)(?:\s*\[)+/g,ka=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,
ha=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,xa=/^-ms-/,ua=/-([\da-z])/gi,Z=function(b,c){
return(c+"").toUpperCase()
},La=function(){
u.addEventListener?(u.removeEventListener("DOMContentLoaded",La,!1),g.ready()):"complete"===u.readyState&&(u.detachEvent("onreadystatechange",La),g.ready())
},eb={

};
g.fn=g.prototype={
constructor:g,init:function(b,d,e){
var l,f;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&
">"===b.charAt(b.length-1)&&3<=b.length?l=[null,b,null]:l=x.exec(b);
if(l&&(l[1]||!d)){
if(l[1])return d=d instanceof g?d[0]:d,f=d&&d.nodeType?d.ownerDocument||d:u,b=g.parseHTML(l[1],f,!0),Q.test(l[1])&&g.isPlainObject(d)&&this.attr.call(b,d,!0),g.merge(this,b);
if((d=u.getElementById(l[2]))&&d.parentNode){
if(d.id!==l[2])return e.find(b);
this.length=1;
this[0]=d
}return this.context=u,this.selector=b,this
}return!d||d.jquery?(d||e).find(b):this.constructor(d).find(b)
}return g.isFunction(b)?e.ready(b):(b.selector!==
c&&(this.selector=b.selector,this.context=b.context),g.makeArray(b,this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return ja.call(this)
},get:function(b){
return null==b?this.toArray():0>b?this[this.length+b]:this[b]
},pushStack:function(b,c,d){
b=g.merge(this.constructor(),b);
return b.prevObject=this,b.context=this.context,"find"===c?b.selector=this.selector+(this.selector?" ":"")+d:c&&(b.selector=this.selector+"."+c+"("+d+")"),b
},each:function(b,c){
return g.each(this,
b,c)
},ready:function(b){
return g.ready.promise().done(b),this
},eq:function(b){
return b=+b,-1===b?this.slice(b):this.slice(b,b+1)
},first:function(){
return this.eq(0)
},last:function(){
return this.eq(-1)
},slice:function(){
return this.pushStack(ja.apply(this,arguments),"slice",ja.call(arguments).join(","))
},map:function(b){
return this.pushStack(g.map(this,function(c,d){
return b.call(c,d,c)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:bb,sort:[].sort,splice:[].splice
};
g.fn.init.prototype=
g.fn;
g.extend=g.fn.extend=function(){
var b,d,e,l,f,m,v=arguments[0]||{

},j=1,n=arguments.length,t=!1;
"boolean"==typeof v&&(t=v,v=arguments[1]||{

},j=2);
"object"!=typeof v&&!g.isFunction(v)&&(v={

});
for(n===j&&(v=this,--j);
j<n;
j++)if(null!=(b=arguments[j]))for(d in b)e=v[d],l=b[d],v!==l&&(t&&l&&(g.isPlainObject(l)||(f=g.isArray(l)))?(f?(f=!1,m=e&&g.isArray(e)?e:[]):m=e&&g.isPlainObject(e)?e:{

},v[d]=g.extend(t,m,l)):l!==c&&(v[d]=l));
return v
};
g.extend({
noConflict:function(c){
return b.$===g&&(b.$=Ja),c&&
b.jQuery===g&&(b.jQuery=wa),g
},isReady:!1,readyWait:1,holdReady:function(b){
b?g.readyWait++:g.ready(!0)
},ready:function(b){
if(!(!0===b?--g.readyWait:g.isReady)){
if(!u.body)return setTimeout(g.ready,1);
g.isReady=!0;
!0!==b&&0<--g.readyWait||(ta.resolveWith(u,[g]),g.fn.trigger&&g(u).trigger("ready").off("ready"))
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
return null==b?String(b):eb[db.call(b)]||"object"
},isPlainObject:function(b){
if(!b||"object"!==g.type(b)||b.nodeType||g.isWindow(b))return!1;
try{
if(b.constructor&&!z.call(b,"constructor")&&!z.call(b.constructor.prototype,"isPrototypeOf"))return!1
}catch(d){
return!1
}for(var e in b);
return e===c||z.call(b,e)
},isEmptyObject:function(b){
for(var c in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,c,d){
var e;
return!b||"string"!=typeof b?null:("boolean"==
typeof c&&(d=c,c=0),c=c||u,(e=Q.exec(b))?[c.createElement(e[1])]:(e=g.buildFragment([b],c,d?null:[]),g.merge([],(e.cacheable?g.clone(e.fragment):e.fragment).childNodes)))
},parseJSON:function(c){
if(!c||"string"!=typeof c)return null;
c=g.trim(c);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(c);
if(J.test(c.replace(ka,"@").replace(ha,"]").replace(K,"")))return(new Function("return "+c))();
g.error("Invalid JSON: "+c)
},parseXML:function(A){
var d,e;
if(!A||"string"!=typeof A)return null;
try{
b.DOMParser?(e=
new DOMParser,d=e.parseFromString(A,"text/xml")):(d=new ActiveXObject("Microsoft.XMLDOM"),d.async="false",d.loadXML(A))
}catch(l){
d=c
}return(!d||!d.documentElement||d.getElementsByTagName("parsererror").length)&&g.error("Invalid XML: "+A),d
},noop:function(){

},globalEval:function(c){
c&&wb.test(c)&&(b.execScript||function(c){
b.eval.call(b,c)
})(c)
},camelCase:function(b){
return b.replace(xa,"ms-").replace(ua,Z)
},nodeName:function(b,c){
return b.nodeName&&b.nodeName.toLowerCase()===c.toLowerCase()
},each:function(b,
d,e){
var l,f=0,m=b.length,v=m===c||g.isFunction(b);
if(e)if(v)for(l in b){
if(!1===d.apply(b[l],e))break
}else for(;
f<m&&!1!==d.apply(b[f++],e);
);
else if(v)for(l in b){
if(!1===d.call(b[l],l,b[l]))break
}else for(;
f<m&&!1!==d.call(b[f],f,b[f++]);
);
return b
},trim:Ua&&!Ua.call("\ufeff\u00a0")?function(b){
return null==b?"":Ua.call(b)
}:function(b){
return null==b?"":(b+"").replace(pa,"")
},makeArray:function(b,c){
var d,e=c||[];
return null!=b&&(d=g.type(b),null==b.length||"string"===d||"function"===d||"regexp"===
d||g.isWindow(b)?bb.call(e,b):g.merge(e,b)),e
},inArray:function(b,c,d){
var e;
if(c){
if(cb)return cb.call(c,b,d);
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
var l,f,m=[],v=0,j=
b.length;
if(b instanceof g||j!==c&&"number"==typeof j&&(0<j&&b[0]&&b[j-1]||0===j||g.isArray(b)))for(;
v<j;
v++)l=d(b[v],v,e),null!=l&&(m[m.length]=l);
else for(f in b)l=d(b[f],f,e),null!=l&&(m[m.length]=l);
return m.concat.apply([],m)
},guid:1,proxy:function(b,d){
var e,l,f;
return"string"==typeof d&&(e=b[d],d=b,b=e),g.isFunction(b)?(l=ja.call(arguments,2),f=function(){
return b.apply(d,l.concat(ja.call(arguments)))
},f.guid=b.guid=b.guid||g.guid++,f):c
},access:function(b,d,e,l,f,m,v){
var j,n=null==e,t=0,
r=b.length;
if(e&&"object"==typeof e){
for(t in e)g.access(b,d,t,e[t],1,m,l);
f=1
}else if(l!==c){
j=v===c&&g.isFunction(l);
n&&(j?(j=d,d=function(b,c,A){
return j.call(g(b),A)
}):(d.call(b,l),d=null));
if(d)for(;
t<r;
t++)d(b[t],e,j?l.call(b[t],t,d(b[t],e)):l,v);
f=1
}return f?b:n?d.call(b):r?d(b[0],e):m
},now:function(){
return(new Date).getTime()
}
});
g.ready.promise=function(c){
if(!ta)if(ta=g.Deferred(),"complete"===u.readyState)setTimeout(g.ready,1);
else if(u.addEventListener)u.addEventListener("DOMContentLoaded",
La,!1),b.addEventListener("load",g.ready,!1);
else{
u.attachEvent("onreadystatechange",La);
b.attachEvent("onload",g.ready);
var d=!1;
try{
d=null==b.frameElement&&u.documentElement
}catch(e){

}d&&d.doScroll&&function Fc(){
if(!g.isReady){
try{
d.doScroll("left")
}catch(b){
return setTimeout(Fc,50)
}g.ready()
}
}()
}return ta.promise(c)
};
g.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,c){
eb["[object "+c+"]"]=c.toLowerCase()
});
Ta=g(u);
var fb={

};
g.Callbacks=function(b){
var d;
if("string"==
typeof b){
if(!(d=fb[b])){
d=b;
var e=fb[d]={

};
d=(g.each(d.split(C),function(b,c){
e[c]=!0
}),e)
}
}else d=g.extend({

},b);
b=d;
var l,f,m,v,j,n,t=[],r=!b.once&&[],s=function(c){
l=b.memory&&c;
f=!0;
n=v||0;
v=0;
j=t.length;
for(m=!0;
t&&n<j;
n++)if(!1===t[n].apply(c[0],c[1])&&b.stopOnFalse){
l=!1;
break
}m=!1;
t&&(r?r.length&&s(r.shift()):l?t=[]:p.disable())
},p={
add:function(){
if(t){
var c=t.length;
(function Jc(c){
g.each(c,function(c,d){
var e=g.type(d);
"function"===e&&(!b.unique||!p.has(d))?t.push(d):d&&d.length&&"string"!==
e&&Jc(d)
})
})(arguments);
m?j=t.length:l&&(v=c,s(l))
}return this
},remove:function(){
return t&&g.each(arguments,function(b,c){
for(var A;
-1<(A=g.inArray(c,t,A));
)t.splice(A,1),m&&(A<=j&&j--,A<=n&&n--)
}),this
},has:function(b){
return-1<g.inArray(b,t)
},empty:function(){
return t=[],this
},disable:function(){
return t=r=l=c,this
},disabled:function(){
return!t
},lock:function(){
return r=c,l||p.disable(),this
},locked:function(){
return!r
},fireWith:function(b,c){
return c=c||[],c=[b,c.slice?c.slice():c],t&&(!f||r)&&
(m?r.push(c):s(c)),this
},fire:function(){
return p.fireWith(this,arguments),this
},fired:function(){
return!!f
}
};
return p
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
return g.Deferred(function(A){
g.each(c,function(c,
d){
var e=d[0],E=b[c];
l[d[1]](g.isFunction(E)?function(){
var b=E.apply(this,arguments);
b&&g.isFunction(b.promise)?b.promise().done(A.resolve).fail(A.reject).progress(A.notify):A[e+"With"](this===l?A:this,[b])
}:A[e])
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
var c=0,d=ja.call(arguments),e=d.length,l=1!==e||b&&g.isFunction(b.promise)?e:0,f=1===l?b:g.Deferred(),v=function(b,c,A){
return function(d){
c[b]=this;
A[b]=1<arguments.length?ja.call(arguments):d;
A===m?f.notifyWith(c,A):--l||f.resolveWith(c,A)
}
},m,j,n;
if(1<e){
m=Array(e);
j=Array(e);
for(n=Array(e);
c<e;
c++)d[c]&&g.isFunction(d[c].promise)?d[c].promise().done(v(c,n,d)).fail(f.reject).progress(v(c,j,m)):--l
}return l||f.resolveWith(n,d),f.promise()
}
});
var xb=g,Va,T,Ma,qa,la,t,y,ra,va,aa,
N,Ub,L=u.createElement("div");
L.setAttribute("className","t");
L.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";
Ma=L.getElementsByTagName("*");
qa=L.getElementsByTagName("a")[0];
qa.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Ma||!Ma.length)Va={

};
else{
la=u.createElement("select");
t=la.appendChild(u.createElement("option"));
y=L.getElementsByTagName("input")[0];
T={
leadingWhitespace:3===L.firstChild.nodeType,tbody:!L.getElementsByTagName("tbody").length,htmlSerialize:!!L.getElementsByTagName("link").length,
style:/top/.test(qa.getAttribute("style")),hrefNormalized:"/a"===qa.getAttribute("href"),opacity:/^0.5/.test(qa.style.opacity),cssFloat:!!qa.style.cssFloat,checkOn:"on"===y.value,optSelected:t.selected,getSetAttribute:"t"!==L.className,enctype:!!u.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==u.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===u.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
y.checked=!0;
T.noCloneChecked=y.cloneNode(!0).checked;
la.disabled=!0;
T.optDisabled=!t.disabled;
try{
delete L.test
}catch(Ld){
T.deleteExpando=!1
}!L.addEventListener&&L.attachEvent&&L.fireEvent&&(L.attachEvent("onclick",Ub=function(){
T.noCloneEvent=!1
}),L.cloneNode(!0).fireEvent("onclick"),L.detachEvent("onclick",Ub));
y=u.createElement("input");
y.value="t";
y.setAttribute("type","radio");
T.radioValue="t"===y.value;
y.setAttribute("checked",
"checked");
y.setAttribute("name","t");
L.appendChild(y);
ra=u.createDocumentFragment();
ra.appendChild(L.lastChild);
T.checkClone=ra.cloneNode(!0).cloneNode(!0).lastChild.checked;
T.appendChecked=y.checked;
ra.removeChild(y);
ra.appendChild(L);
if(L.attachEvent)for(aa in{
submit:!0,change:!0,focusin:!0
})va="on"+aa,(N=va in L)||(L.setAttribute(va,"return;
"),N="function"==typeof L[va]),T[aa+"Bubbles"]=N;
Va=(g(function(){
var c,d,e,l,g=u.getElementsByTagName("body")[0];
g&&(c=u.createElement("div"),c.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",g.insertBefore(c,g.firstChild),d=u.createElement("div"),c.appendChild(d),d.innerHTML="<table><tr><td></td><td>t</td></tr></table>",e=d.getElementsByTagName("td"),e[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",N=0===e[0].offsetHeight,e[0].style.display="",e[1].style.display="none",T.reliableHiddenOffsets=N&&0===e[0].offsetHeight,d.innerHTML="",d.style.cssText="box-sizing:border-box;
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
T.boxSizing=4===d.offsetWidth,T.doesNotIncludeMarginInBodyOffset=1!==g.offsetTop,b.getComputedStyle&&(T.pixelPosition="1%"!==(b.getComputedStyle(d,null)||{

}).top,T.boxSizingReliable="4px"===(b.getComputedStyle(d,null)||{
width:"4px"
}).width,l=u.createElement("div"),l.style.cssText=d.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",l.style.marginRight=l.style.width="0",d.style.width="1px",d.appendChild(l),T.reliableMarginRight=!parseFloat((b.getComputedStyle(l,null)||{

}).marginRight)),
"undefined"!=typeof d.style.zoom&&(d.innerHTML="",d.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",T.inlineBlockNeedsLayout=3===d.offsetWidth,d.style.display="block",d.style.overflow="visible",d.innerHTML="<div></div>",d.firstChild.style.width="5px",T.shrinkWrapBlocks=3!==d.offsetWidth,c.style.zoom=1),g.removeChild(c))
}),ra.removeChild(L),Ma=qa=la=t=y=ra=L=null,T)
}xb.support=Va;
var Ec=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,Dc=/([A-Z])/g;

g.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(g.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(b){
return b=b.nodeType?g.cache[b[g.expando]]:b[g.expando],!!b&&!e(b)
},data:function(b,d,e,l){
if(g.acceptData(b)){
var f,m,v=g.expando,j="string"==typeof d,n=b.nodeType,t=n?g.cache:b,r=n?b[v]:b[v]&&v;
if(r&&t[r]&&(l||t[r].data)||!(j&&e===c)){
r||(n?b[v]=r=g.deletedIds.pop()||g.guid++:r=v);
t[r]||(t[r]={

},
n||(t[r].toJSON=g.noop));
if("object"==typeof d||"function"==typeof d)l?t[r]=g.extend(t[r],d):t[r].data=g.extend(t[r].data,d);
return f=t[r],l||(f.data||(f.data={

}),f=f.data),e!==c&&(f[g.camelCase(d)]=e),j?(m=f[d],null==m&&(m=f[g.camelCase(d)])):m=f,m
}
}
},removeData:function(b,c,d){
if(g.acceptData(b)){
var l,f,m,v=b.nodeType,j=v?g.cache:b,n=v?b[g.expando]:g.expando;
if(j[n]){
if(c&&(l=d?j[n]:j[n].data)){
g.isArray(c)||(c in l?c=[c]:(c=g.camelCase(c),c in l?c=[c]:c=c.split(" ")));
f=0;
for(m=c.length;
f<m;
f++)delete l[c[f]];

if(!(d?e:g.isEmptyObject)(l))return
}if(d||!(delete j[n].data,!e(j[n])))v?g.cleanData([b],!0):g.support.deleteExpando||j!=j.window?delete j[n]:j[n]=null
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
var l,f,m,j,v,n=this[0],t=0,r=null;
if(b===c){
if(this.length&&(r=g.data(n),1===n.nodeType&&!g._data(n,"parsedAttrs"))){
m=n.attributes;
for(v=m.length;
t<
v;
t++)j=m[t].name,j.indexOf("data-")||(j=g.camelCase(j.substring(5)),d(n,j,r[j]));
g._data(n,"parsedAttrs",!0)
}return r
}return"object"==typeof b?this.each(function(){
g.data(this,b)
}):(l=b.split(".",2),l[1]=l[1]?"."+l[1]:"",f=l[1]+"!",g.access(this,function(e){
if(e===c)return r=this.triggerHandler("getData"+f,[l[0]]),r===c&&n&&(r=g.data(n,b),r=d(n,b,r)),r===c&&l[1]?this.data(l[0]):r;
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
var d=g.queue(b,c),e=d.length,l=d.shift(),f=g._queueHooks(b,c),v=function(){
g.dequeue(b,c)
};
"inprogress"===l&&(l=d.shift(),e--);
l&&("fx"===c&&d.unshift("inprogress"),delete f.stop,l.call(b,v,f));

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
var e,l=1,f=g.Deferred(),m=this,v=this.length,j=function(){
--l||f.resolveWith(m,[m])
};
"string"!=typeof b&&(d=b,b=c);
for(b=b||"fx";
v--;
)(e=g._data(m[v],b+"queueHooks"))&&e.empty&&(l++,e.empty.add(j));
return j(),f.promise(d)
}
});
var W,Vb,Wb,Xb=/[\t\r\n]/g,Kc=/\r/g,Lc=/^(?:button|input)$/i,
Mc=/^(?:button|input|object|select|textarea)$/i,Nc=/^a(?:rea|)$/i,Yb=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Zb=g.support.getSetAttribute;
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
var c,d,e,l,f,v,m;
if(g.isFunction(b))return this.each(function(c){
g(this).addClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b){
c=b.split(C);
d=0;
for(e=this.length;
d<e;
d++)if(l=this[d],1===l.nodeType)if(!l.className&&1===c.length)l.className=b;
else{
f=" "+l.className+" ";
v=0;
for(m=c.length;
v<m;
v++)0>f.indexOf(" "+c[v]+" ")&&(f+=c[v]+" ");
l.className=g.trim(f)
}
}return this
},removeClass:function(b){
var d,
e,l,f,m,v,j;
if(g.isFunction(b))return this.each(function(c){
g(this).removeClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b||b===c){
d=(b||"").split(C);
v=0;
for(j=this.length;
v<j;
v++)if(l=this[v],1===l.nodeType&&l.className){
e=(" "+l.className+" ").replace(Xb," ");
f=0;
for(m=d.length;
f<m;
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
if("string"===d)for(var l,f=0,m=g(this),j=c,n=b.split(C);
l=n[f++];
)j=e?j:!m.hasClass(l),m[j?"addClass":"removeClass"](l);
else if("undefined"===d||"boolean"===d)this.className&&g._data(this,"__className__",this.className),this.className=this.className||!1===b?"":g._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var c=0,d=this.length;
c<d;
c++)if(1===this[c].nodeType&&0<=(" "+this[c].className+" ").replace(Xb," ").indexOf(b))return!0;

return!1
},val:function(b){
var d,e,l,f=this[0];
if(arguments.length)return l=g.isFunction(b),this.each(function(e){
var f,R=g(this);
if(1===this.nodeType&&(l?f=b.call(this,e,R.val()):f=b,null==f?f="":"number"==typeof f?f+="":g.isArray(f)&&(f=g.map(f,function(b){
return null==b?"":b+""
})),d=g.valHooks[this.type]||g.valHooks[this.nodeName.toLowerCase()],!d||!("set"in d)||d.set(this,f,"value")===c))this.value=f
});
if(f)return d=g.valHooks[f.type]||g.valHooks[f.nodeName.toLowerCase()],d&&"get"in d&&(e=d.get(f,
"value"))!==c?e:(e=f.value,"string"==typeof e?e.replace(Kc,""):null==e?"":e)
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
var c,d,e=b.selectedIndex,l=[],f=b.options,m="select-one"===b.type;
if(0>e)return null;
b=m?e:0;
for(d=m?e+1:f.length;
b<d;
b++)if(c=f[b],c.selected&&(g.support.optDisabled?!c.disabled:null===c.getAttribute("disabled"))&&(!c.parentNode.disabled||!g.nodeName(c.parentNode,"optgroup"))){
c=g(c).val();

if(m)return c;
l.push(c)
}return m&&!l.length&&f.length?g(f[e]).val():l
},set:function(b,c){
var d=g.makeArray(c);
return g(b).find("option").each(function(){
this.selected=0<=g.inArray(g(this).val(),d)
}),d.length||(b.selectedIndex=-1),d
}
}
},attrFn:{

},attr:function(b,d,e,l){
var f,m,v=b.nodeType;
if(b&&!(3===v||8===v||2===v)){
if(l&&g.isFunction(g.fn[d]))return g(b)[d](e);
if("undefined"==typeof b.getAttribute)return g.prop(b,d,e);
(l=1!==v||!g.isXMLDoc(b))&&(d=d.toLowerCase(),m=g.attrHooks[d]||(Yb.test(d)?Vb:
W));
if(e!==c){
if(null===e){
g.removeAttr(b,d);
return
}return m&&"set"in m&&l&&(f=m.set(b,e,d))!==c?f:(b.setAttribute(d,e+""),e)
}return m&&"get"in m&&l&&null!==(f=m.get(b,d))?f:(f=b.getAttribute(d),null===f?c:f)
}
},removeAttr:function(b,c){
var d,e,l,f,m=0;
if(c&&1===b.nodeType)for(e=c.split(C);
m<e.length;
m++)(l=e[m])&&(d=g.propFix[l]||l,f=Yb.test(l),f||g.attr(b,l,""),b.removeAttribute(Zb?l:d),f&&d in b&&(b[d]=!1))
},attrHooks:{
type:{
set:function(b,c){
if(Lc.test(b.nodeName)&&b.parentNode)g.error("type property can't be changed");

else if(!g.support.radioValue&&"radio"===c&&g.nodeName(b,"input")){
var d=b.value;
return b.setAttribute("type",c),d&&(b.value=d),c
}
}
},value:{
get:function(b,c){
return W&&g.nodeName(b,"button")?W.get(b,c):c in b?b.value:null
},set:function(b,c,d){
if(W&&g.nodeName(b,"button"))return W.set(b,c,d);
b.value=c
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",usemap:"useMap",
frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,d,e){
var l,f,m,j=b.nodeType;
if(b&&!(3===j||8===j||2===j))return m=1!==j||!g.isXMLDoc(b),m&&(d=g.propFix[d]||d,f=g.propHooks[d]),e!==c?f&&"set"in f&&(l=f.set(b,e,d))!==c?l:b[d]=e:f&&"get"in f&&null!==(l=f.get(b,d))?l:b[d]
},propHooks:{
tabIndex:{
get:function(b){
var d=b.getAttributeNode("tabindex");
return d&&d.specified?parseInt(d.value,10):Mc.test(b.nodeName)||Nc.test(b.nodeName)&&b.href?0:c
}
}
}
});
Vb={
get:function(b,d){
var e,
l=g.prop(b,d);
return!0===l||"boolean"!=typeof l&&(e=b.getAttributeNode(d))&&!1!==e.nodeValue?d.toLowerCase():c
},set:function(b,c,d){
var e;
return!1===c?g.removeAttr(b,d):(e=g.propFix[d]||d,e in b&&(b[e]=!0),b.setAttribute(d,d.toLowerCase())),d
}
};
Zb||(Wb={
name:!0,id:!0,coords:!0
},W=g.valHooks.button={
get:function(b,d){
var e;
return e=b.getAttributeNode(d),e&&(Wb[d]?""!==e.value:e.specified)?e.value:c
},set:function(b,c,d){
var e=b.getAttributeNode(d);
return e||(e=u.createAttribute(d),b.setAttributeNode(e)),
e.value=c+""
}
},g.each(["width","height"],function(b,c){
g.attrHooks[c]=g.extend(g.attrHooks[c],{
set:function(b,d){
if(""===d)return b.setAttribute(c,"auto"),d
}
})
}),g.attrHooks.contenteditable={
get:W.get,set:function(b,c,d){
""===c&&(c="false");
W.set(b,c,d)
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
var yb=/^(?:textarea|input|select)$/i,$b=/^([^\.]*|)(?:\.(.+)|)$/,Oc=/(?:^|\s)hover(\.\S+|)\b/,Pc=/^key/,Qc=/^(?:mouse|contextmenu)|click/,ac=/^(?:focusinfocus|focusoutblur)$/,bc=function(b){
return g.event.special.hover?b:b.replace(Oc,"mouseenter$1 mouseleave$1")
};
g.event={
add:function(b,d,e,l,f){
var m,j,n,t,r,s,p,y,q;
if(!(3===b.nodeType||8===b.nodeType||!d||!e||!(m=g._data(b)))){
e.handler&&(p=e,e=p.handler,f=p.selector);

e.guid||(e.guid=g.guid++);
(n=m.events)||(m.events=n={

});
(j=m.handle)||(m.handle=j=function(b){
return"undefined"!=typeof g&&(!b||g.event.triggered!==b.type)?g.event.dispatch.apply(j.elem,arguments):c
},j.elem=b);
d=g.trim(bc(d)).split(" ");
for(m=0;
m<d.length;
m++){
t=$b.exec(d[m])||[];
r=t[1];
s=(t[2]||"").split(".").sort();
q=g.event.special[r]||{

};
r=(f?q.delegateType:q.bindType)||r;
q=g.event.special[r]||{

};
t=g.extend({
type:r,origType:t[1],data:l,handler:e,guid:e.guid,selector:f,needsContext:f&&g.expr.match.needsContext.test(f),
namespace:s.join(".")
},p);
y=n[r];
if(!y&&(y=n[r]=[],y.delegateCount=0,!q.setup||!1===q.setup.call(b,l,s,j)))b.addEventListener?b.addEventListener(r,j,!1):b.attachEvent&&b.attachEvent("on"+r,j);
q.add&&(q.add.call(b,t),t.handler.guid||(t.handler.guid=e.guid));
f?y.splice(y.delegateCount++,0,t):y.push(t);
g.event.global[r]=!0
}b=null
}
},global:{

},remove:function(b,c,d,e,l){
var f,m,j,n,t,r,s,p,y,q,F=g.hasData(b)&&g._data(b);
if(F&&(s=F.events)){
c=g.trim(bc(c||"")).split(" ");
for(f=0;
f<c.length;
f++)if(m=$b.exec(c[f])||
[],j=n=m[1],m=m[2],j){
p=g.event.special[j]||{

};
j=(e?p.delegateType:p.bindType)||j;
y=s[j]||[];
t=y.length;
m=m?RegExp("(^|\\.)"+m.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(r=0;
r<y.length;
r++)q=y[r],(l||n===q.origType)&&(!d||d.guid===q.guid)&&(!m||m.test(q.namespace))&&(!e||e===q.selector||"**"===e&&q.selector)&&(y.splice(r--,1),q.selector&&y.delegateCount--,p.remove&&p.remove.call(b,q));
0===y.length&&t!==y.length&&((!p.teardown||!1===p.teardown.call(b,m,F.handle))&&g.removeEvent(b,
j,F.handle),delete s[j])
}else for(j in s)g.event.remove(b,j+c[f],d,e,!0);
g.isEmptyObject(s)&&(delete F.handle,g.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(d,e,l,f){
if(!l||3!==l.nodeType&&8!==l.nodeType){
var m,j,v,n,t,r,s,p=d.type||d;
n=[];
if(!ac.test(p+g.event.triggered)&&(0<=p.indexOf("!")&&(p=p.slice(0,-1),m=!0),0<=p.indexOf(".")&&(n=p.split("."),p=n.shift(),n.sort()),l&&!g.event.customEvent[p]||g.event.global[p]))if(d="object"==typeof d?d[g.expando]?
d:new g.Event(p,d):new g.Event(p),d.type=p,d.isTrigger=!0,d.exclusive=m,d.namespace=n.join("."),d.namespace_re=d.namespace?RegExp("(^|\\.)"+n.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,n=0>p.indexOf(":")?"on"+p:"",l){
if(d.result=c,d.target||(d.target=l),e=null!=e?g.makeArray(e):[],e.unshift(d),t=g.event.special[p]||{

},!(t.trigger&&!1===t.trigger.apply(l,e))){
s=[[l,t.bindType||p]];
if(!f&&!t.noBubble&&!g.isWindow(l)){
j=t.delegateType||p;
m=ac.test(j+p)?l:l.parentNode;
for(v=l;
m;
m=m.parentNode)s.push([m,j]),
v=m;
v===(l.ownerDocument||u)&&s.push([v.defaultView||v.parentWindow||b,j])
}for(j=0;
j<s.length&&!d.isPropagationStopped();
j++)m=s[j][0],d.type=s[j][1],(r=(g._data(m,"events")||{

})[d.type]&&g._data(m,"handle"))&&r.apply(m,e),(r=n&&m[n])&&g.acceptData(m)&&r.apply&&!1===r.apply(m,e)&&d.preventDefault();
return d.type=p,!f&&!d.isDefaultPrevented()&&(!t._default||!1===t._default.apply(l.ownerDocument,e))&&("click"!==p||!g.nodeName(l,"a"))&&g.acceptData(l)&&n&&l[p]&&("focus"!==p&&"blur"!==p||0!==d.target.offsetWidth)&&
!g.isWindow(l)&&(v=l[n],v&&(l[n]=null),g.event.triggered=p,l[p](),g.event.triggered=c,v&&(l[n]=v)),d.result
}
}else for(j in l=g.cache,l)l[j].events&&l[j].events[p]&&g.event.trigger(d,e,l[j].handle.elem,!0)
}
},dispatch:function(d){
d=g.event.fix(d||b.event);
var e,l,f,m,j,n,t=(g._data(this,"events")||{

})[d.type]||[],r=t.delegateCount,p=ja.call(arguments),s=!d.exclusive&&!d.namespace,y=g.event.special[d.type]||{

},q=[];
p[0]=d;
d.delegateTarget=this;
if(!(y.preDispatch&&!1===y.preDispatch.call(this,d))){
if(r&&
(!d.button||"click"!==d.type))for(l=d.target;
l!=this;
l=l.parentNode||this)if(!0!==l.disabled||"click"!==d.type){
m={

};
j=[];
for(e=0;
e<r;
e++)f=t[e],n=f.selector,m[n]===c&&(m[n]=f.needsContext?0<=g(n,this).index(l):g.find(n,this,null,[l]).length),m[n]&&j.push(f);
j.length&&q.push({
elem:l,matches:j
})
}t.length>r&&q.push({
elem:this,matches:t.slice(r)
});
for(e=0;
e<q.length&&!d.isPropagationStopped();
e++){
m=q[e];
d.currentTarget=m.elem;
for(l=0;
l<m.matches.length&&!d.isImmediatePropagationStopped();
l++)if(f=m.matches[l],
s||!d.namespace&&!f.namespace||d.namespace_re&&d.namespace_re.test(f.namespace))d.data=f.data,d.handleObj=f,f=((g.event.special[f.origType]||{

}).handle||f.handler).apply(m.elem,p),f!==c&&(d.result=f,!1===f&&(d.preventDefault(),d.stopPropagation()))
}return y.postDispatch&&y.postDispatch.call(this,d),d.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,c){
return null==b.which&&(b.which=null!=c.charCode?c.charCode:c.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,d){
var e,l,f,g=d.button,m=d.fromElement;
return null==b.pageX&&null!=d.clientX&&(e=b.target.ownerDocument||u,l=e.documentElement,f=e.body,b.pageX=d.clientX+(l&&l.scrollLeft||f&&f.scrollLeft||0)-(l&&l.clientLeft||
f&&f.clientLeft||0),b.pageY=d.clientY+(l&&l.scrollTop||f&&f.scrollTop||0)-(l&&l.clientTop||f&&f.clientTop||0)),!b.relatedTarget&&m&&(b.relatedTarget=m===b.target?d.toElement:m),!b.which&&g!==c&&(b.which=g&1?1:g&2?3:g&4?2:0),b
}
},fix:function(b){
if(b[g.expando])return b;
var c,d,e=b,l=g.event.fixHooks[b.type]||{

},f=l.props?this.props.concat(l.props):this.props;
b=g.Event(e);
for(c=f.length;
c;
)d=f[--c],b[d]=e[d];
return b.target||(b.target=e.srcElement||u),3===b.target.nodeType&&(b.target=b.target.parentNode),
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
g.removeEvent=u.removeEventListener?function(b,c,d){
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
if(yb.test(this.nodeName)){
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
yb.test(b.nodeName)&&!g._data(b,"_change_attached")&&(g.event.add(b,"change._change",function(b){
this.parentNode&&!b.isSimulated&&!b.isTrigger&&
g.event.simulate("change",this.parentNode,b,!0)
}),g._data(b,"_change_attached",!0))
})
},handle:function(b){
var c=b.target;
if(this!==c||b.isSimulated||b.isTrigger||"radio"!==c.type&&"checkbox"!==c.type)return b.handleObj.handler.apply(this,arguments)
},teardown:function(){
return g.event.remove(this,"._change"),!yb.test(this.nodeName)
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
0===d++&&u.addEventListener(b,e,!0)
},teardown:function(){
0===--d&&u.removeEventListener(b,e,!0)
}
}
});
g.fn.extend({
on:function(b,d,e,l,m){
var j,n;
if("object"==typeof b){
"string"!=typeof d&&(e=e||d,d=c);
for(n in b)this.on(n,d,e,b[n],m);
return this
}null==e&&null==l?(l=d,e=d=c):null==l&&("string"==typeof d?(l=e,e=c):(l=e,e=d,d=c));
if(!1===l)l=f;
else if(!l)return this;
return 1===m&&(j=l,l=function(b){
return g().off(b),j.apply(this,arguments)
},l.guid=j.guid||(j.guid=g.guid++)),this.each(function(){
g.event.add(this,
b,l,e,d)
})
},one:function(b,c,d,e){
return this.on(b,c,d,e,1)
},off:function(b,d,e){
var l,m;
if(b&&b.preventDefault&&b.handleObj)return l=b.handleObj,g(b.delegateTarget).off(l.namespace?l.origType+"."+l.namespace:l.origType,l.selector,l.handler),this;
if("object"==typeof b){
for(m in b)this.off(m,d,b[m]);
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
Pc.test(c)&&(g.event.fixHooks[c]=g.event.keyHooks);
Qc.test(c)&&(g.event.fixHooks[c]=g.event.mouseHooks)
});
var Rc=b,M=function(b,c,d,e){
d=d||[];
c=c||ma;
var l,f,g,m,j=c.nodeType;
if(!b||"string"!=typeof b)return d;
if(1!==j&&9!==j)return[];
g=gb(c);
if(!g&&!e&&(l=Sc.exec(b)))if(m=l[1])if(9===j){
f=c.getElementById(m);
if(!f||!f.parentNode)return d;
if(f.id===m)return d.push(f),d
}else{
if(c.ownerDocument&&
(f=c.ownerDocument.getElementById(m))&&cc(c,f)&&f.id===m)return d.push(f),d
}else{
if(l[2])return Na.apply(d,Oa.call(c.getElementsByTagName(b),0)),d;
if((m=l[3])&&dc&&c.getElementsByClassName)return Na.apply(d,Oa.call(c.getElementsByClassName(m),0)),d
}return zb(b.replace(hb,"$1"),c,d,e,g)
},Wa=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===b
}
},ec=function(b){
return function(c){
var d=c.nodeName.toLowerCase();
return("input"===d||"button"===d)&&c.type===b
}
},Da=function(b){
return na(function(c){
return c=
+c,na(function(d,e){
for(var l,f=b([],d.length,c),g=f.length;
g--;
)d[l=f[g]]&&(d[l]=!(e[l]=d[l]))
})
})
},ib=function(b,c,d){
if(b===c)return d;
for(b=b.nextSibling;
b;
){
if(b===c)return-1;
b=b.nextSibling
}return 1
},kb=function(b,c){
var d,e,l,f,g,m,j;
if(g=fc[U][b])return c?0:g.slice(0);
g=b;
m=[];
for(j=O.preFilter;
g;
){
if(!d||(e=Tc.exec(g)))e&&(g=g.slice(e[0].length)),m.push(l=[]);
d=!1;
if(e=Uc.exec(g))l.push(d=new gc(e.shift())),g=g.slice(d.length),d.type=e[0].replace(hb," ");
for(f in O.filter)(e=jb[f].exec(g))&&
(!j[f]||(e=j[f](e,ma,!0)))&&(l.push(d=new gc(e.shift())),g=g.slice(d.length),d.type=f,d.matches=e);
if(!d)break
}return c?g.length:g?M.error(b):fc(b,m).slice(0)
},Bb=function(b,c,d){
var e=c.dir,l=d&&"parentNode"===c.dir,f=Vc++;
return c.first?function(c,d,f){
for(;
c=c[e];
)if(l||1===c.nodeType)return b(c,d,f)
}:function(c,d,g){
if(g)for(;
c=c[e];
){
if((l||1===c.nodeType)&&b(c,d,g))return c
}else for(var E,m=Xa+" "+f+" ",j=m+Ab;
c=c[e];
)if(l||1===c.nodeType){
if((E=c[U])===j)return c.sizset;
if("string"==typeof E&&
0===E.indexOf(m)){
if(c.sizset)return c
}else{
c[U]=j;
if(b(c,d,g))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},Cb=function(b){
return 1<b.length?function(c,d,e){
for(var l=b.length;
l--;
)if(!b[l](c,d,e))return!1;
return!0
}:b[0]
},lb=function(b,c,d,e,l){
for(var f,g=[],m=0,j=b.length,n=null!=c;
m<j;
m++)if(f=b[m])if(!d||d(f,e,l))g.push(f),n&&c.push(m);
return g
},Db=function(b,c,d,e,l,f){
return e&&!e[U]&&(e=Db(e)),l&&!l[U]&&(l=Db(l,f)),na(function(f,g,m,j){
if(!f||!l){
var n,t,r=[],p=[],s=g.length;
if(!(t=f)){
t=c||"*";
var P=
m.nodeType?[m]:m,y=[];
n=0;
for(var q=P.length;
n<q;
n++)M(t,P[n],y,f);
t=y
}P=b&&(f||!c)?lb(t,r,b,m,j):t;
y=d?l||(f?b:s||e)?[]:g:P;
d&&d(P,y,m,j);
if(e){
t=lb(y,p);
e(t,[],m,j);
for(m=t.length;
m--;
)if(n=t[m])y[p[m]]=!(P[p[m]]=n)
}if(f)for(m=b&&y.length;
m--;
){
if(n=y[m])f[r[m]]=!(g[r[m]]=n)
}else y=lb(y===g?y.splice(s,y.length):y),l?l(null,g,y,j):Na.apply(g,y)
}
})
},Eb=function(b){
var c,d,e,l=b.length,f=O.relative[b[0].type];
d=f||O.relative[" "];
for(var g=f?1:0,m=Bb(function(b){
return b===c
},d,!0),j=Bb(function(b){
return-1<
hc.call(c,b)
},d,!0),n=[function(b,d,e){
return!f&&(e||d!==mb)||((c=d).nodeType?m(b,d,e):j(b,d,e))
}];
g<l;
g++)if(d=O.relative[b[g].type])n=[Bb(Cb(n),d)];
else{
d=O.filter[b[g].type].apply(null,b[g].matches);
if(d[U]){
for(e=++g;
e<l&&!O.relative[b[e].type];
e++);
return Db(1<g&&Cb(n),1<g&&b.slice(0,g-1).join("").replace(hb,"$1"),d,g<e&&Eb(b.slice(g,e)),e<l&&Eb(b=b.slice(e)),e<l&&b.join(""))
}n.push(d)
}return Cb(n)
},zb=function(b,c,d,e,l){
var f,g,m,j,n=kb(b);
if(!e&&1===n.length){
g=n[0]=n[0].slice(0);
if(2<g.length&&
"ID"===(m=g[0]).type&&9===c.nodeType&&!l&&O.relative[g[1].type]){
c=O.find.ID(m.matches[0].replace(Ea,""),c,l)[0];
if(!c)return d;
b=b.slice(g.shift().length)
}for(f=jb.POS.test(b)?-1:g.length-1;
0<=f;
f--){
m=g[f];
if(O.relative[j=m.type])break;
if(j=O.find[j])if(e=j(m.matches[0].replace(Ea,""),Fb.test(g[0].type)&&c.parentNode||c,l)){
g.splice(f,1);
b=e.length&&g.join("");
if(!b)return Na.apply(d,Oa.call(e,0)),d;
break
}
}
}return Gb(b,n)(e,c,l,d,Fb.test(b)),d
},ic=function(){

},Ab,Hb,O,nb,gb,cc,Gb,Ib,Ya,mb,jc=!0,
U=("sizcache"+Math.random()).replace(".",""),gc=String,ma=Rc.document,ia=ma.documentElement,Xa=0,Vc=0,Wc=[].pop,Na=[].push,Oa=[].slice,hc=[].indexOf||function(b){
for(var c=0,d=this.length;
c<d;
c++)if(this[c]===b)return c;
return-1
},na=function(b,c){
return b[U]=null==c||c,b
},Jb=function(){
var b={

},c=[];
return na(function(d,e){
return c.push(d)>O.cacheLength&&delete b[c.shift()],b[d]=e
},b)
},kc=Jb(),fc=Jb(),lc=Jb(),mc="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",Kb=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+mc+")|[^:]|\\\\.)*|.*))\\)|)",hb=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Tc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,Uc=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,Xc=RegExp(Kb),Sc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,Fb=/[\x20\t\r\n\f]*[+~]/,Yc=/h\d/i,Zc=/input|select|textarea|button/i,Ea=/\\(?!\\)/g,
jb={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+mc),PSEUDO:RegExp("^"+Kb),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
"i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)","i")
},ya=function(b){
var c=ma.createElement("div");
try{
return b(c)
}catch(d){
return!1
}finally{

}
},$c=ya(function(b){
return b.appendChild(ma.createComment("")),!b.getElementsByTagName("*").length
}),ad=ya(function(b){
return b.innerHTML="<a href='#'></a>",b.firstChild&&"undefined"!==typeof b.firstChild.getAttribute&&"#"===b.firstChild.getAttribute("href")
}),
bd=ya(function(b){
b.innerHTML="<select></select>";
b=typeof b.lastChild.getAttribute("multiple");
return"boolean"!==b&&"string"!==b
}),dc=ya(function(b){
return b.innerHTML="<div class='hidden e'></div><div class='hidden'></div>",!b.getElementsByClassName||!b.getElementsByClassName("e").length?!1:(b.lastChild.className="e",2===b.getElementsByClassName("e").length)
}),cd=ya(function(b){
b.id=U+0;
b.innerHTML="<a name='"+U+"'></a><div name='"+U+"'></div>";
ia.insertBefore(b,ia.firstChild);
var c=ma.getElementsByName&&
ma.getElementsByName(U).length===2+ma.getElementsByName(U+0).length;
return Hb=!ma.getElementById(U),ia.removeChild(b),c
});
try{
Oa.call(ia.childNodes,0)[0].nodeType
}catch(Md){
Oa=function(b){
for(var c,d=[];
c=this[b];
b++)d.push(c);
return d
}
}M.matches=function(b,c){
return M(b,null,null,c)
};
M.matchesSelector=function(b,c){
return 0<M(c,null,null,[b]).length
};
nb=M.getText=function(b){
var c,d="",e=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)d+=nb(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[e];
e++)d+=nb(c);
return d
};
gb=M.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
cc=M.contains=ia.contains?function(b,c){
var d=9===b.nodeType?b.documentElement:b,e=c&&c.parentNode;
return b===e||!(!e||!(1===e.nodeType&&d.contains&&d.contains(e)))
}:ia.compareDocumentPosition?function(b,c){
return c&&!!(b.compareDocumentPosition(c)&16)
}:function(b,c){
for(;
c=c.parentNode;
)if(c===b)return!0;

return!1
};
M.attr=function(b,c){
var d,e=gb(b);
return e||(c=c.toLowerCase()),(d=O.attrHandle[c])?d(b):e||bd?b.getAttribute(c):(d=b.getAttributeNode(c),d?"boolean"==typeof b[c]?b[c]?c:null:d.specified?d.value:null:null)
};
O=M.selectors={
cacheLength:50,createPseudo:na,match:jb,attrHandle:ad?{

}:{
href:function(b){
return b.getAttribute("href",2)
},type:function(b){
return b.getAttribute("type")
}
},find:{
ID:Hb?function(b,c,d){
if("undefined"!==typeof c.getElementById&&!d)return(b=c.getElementById(b))&&b.parentNode?
[b]:[]
}:function(b,c,d){
if("undefined"!==typeof c.getElementById&&!d)return(c=c.getElementById(b))?c.id===b||"undefined"!==typeof c.getAttributeNode&&c.getAttributeNode("id").value===b?[c]:void 0:[]
},TAG:$c?function(b,c){
if("undefined"!==typeof c.getElementsByTagName)return c.getElementsByTagName(b)
}:function(b,c){
var d=c.getElementsByTagName(b);
if("*"===b){
for(var e,l=[],f=0;
e=d[f];
f++)1===e.nodeType&&l.push(e);
return l
}return d
},NAME:cd&&function(b,c){
if("undefined"!==typeof c.getElementsByName)return c.getElementsByName(name)
},
CLASS:dc&&function(b,c,d){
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
return b[1]=b[1].replace(Ea,""),b[3]=(b[4]||b[5]||"").replace(Ea,""),"~="===b[2]&&(b[3]=" "+b[3]+" "),b.slice(0,4)
},CHILD:function(b){
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||M.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&M.error(b[0]),b
},PSEUDO:function(b){
var c,d;
if(jb.CHILD.test(b[0]))return null;
if(b[3])b[2]=b[3];
else if(c=b[4])Xc.test(c)&&(d=kb(c,!0))&&(d=c.indexOf(")",c.length-d)-c.length)&&(c=c.slice(0,d),b[0]=b[0].slice(0,d)),b[2]=c;
return b.slice(0,3)
}
},filter:{
ID:Hb?function(b){
return b=b.replace(Ea,""),function(c){
return c.getAttribute("id")===b
}
}:function(b){
return b=b.replace(Ea,""),function(c){
return(c="undefined"!==typeof c.getAttributeNode&&
c.getAttributeNode("id"))&&c.value===b
}
},TAG:function(b){
return"*"===b?function(){
return!0
}:(b=b.replace(Ea,"").toLowerCase(),function(c){
return c.nodeName&&c.nodeName.toLowerCase()===b
})
},CLASS:function(b){
var c=kc[U][b];
return c||(c=kc(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
return c.test(b.className||"undefined"!==typeof b.getAttribute&&b.getAttribute("class")||"")
}
},ATTR:function(b,c,d){
return function(e){
e=M.attr(e,b);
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
var d,e=O.pseudos[b]||O.setFilters[b.toLowerCase()]||M.error("unsupported pseudo: "+b);
return e[U]?e(c):1<e.length?(d=[b,b,"",c],O.setFilters.hasOwnProperty(b.toLowerCase())?na(function(b,d){
for(var l,f=e(b,c),g=f.length;
g--;
)l=hc.call(b,f[g]),b[l]=!(d[l]=f[g])
}):function(b){
return e(b,0,d)
}):e
}
},pseudos:{
not:na(function(b){
var c=[],d=[],e=Gb(b.replace(hb,"$1"));

return e[U]?na(function(b,c,d,l){
l=e(b,null,l,[]);
for(var f=b.length;
f--;
)if(d=l[f])b[f]=!(c[f]=d)
}):function(b,l,f){
return c[0]=b,e(c,null,f,d),!d.pop()
}
}),has:na(function(b){
return function(c){
return 0<M(b,c).length
}
}),contains:na(function(b){
return function(c){
return-1<(c.textContent||c.innerText||nb(c)).indexOf(b)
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
return!O.pseudos.empty(b)
},empty:function(b){
var c;
for(b=b.firstChild;
b;
){
if("@"<b.nodeName||3===(c=b.nodeType)||4===c)return!1;
b=b.nextSibling
}return!0
},header:function(b){
return Yc.test(b.nodeName)
},text:function(b){
var c,d;
return"input"===b.nodeName.toLowerCase()&&"text"===(c=b.type)&&(null==(d=b.getAttribute("type"))||d.toLowerCase()===c)
},radio:Wa("radio"),checkbox:Wa("checkbox"),
file:Wa("file"),password:Wa("password"),image:Wa("image"),submit:ec("submit"),reset:ec("reset"),button:function(b){
var c=b.nodeName.toLowerCase();
return"input"===c&&"button"===b.type||"button"===c
},input:function(b){
return Zc.test(b.nodeName)
},focus:function(b){
var c=b.ownerDocument;
return b===c.activeElement&&(!c.hasFocus||c.hasFocus())&&(!!b.type||!!b.href)
},active:function(b){
return b===b.ownerDocument.activeElement
},first:Da(function(){
return[0]
}),last:Da(function(b,c){
return[c-1]
}),eq:Da(function(b,
c,d){
return[0>d?d+c:d]
}),even:Da(function(b,c){
for(var d=0;
d<c;
d+=2)b.push(d);
return b
}),odd:Da(function(b,c){
for(var d=1;
d<c;
d+=2)b.push(d);
return b
}),lt:Da(function(b,c,d){
for(c=0>d?d+c:d;
0<=--c;
)b.push(c);
return b
}),gt:Da(function(b,c,d){
for(d=0>d?d+c:d;
++d<c;
)b.push(d);
return b
})
}
};
Ib=ia.compareDocumentPosition?function(b,c){
return b===c?(Ya=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return Ya=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var d,e,l=[],f=[];
d=b.parentNode;
e=c.parentNode;
var g=d;
if(d===e)return ib(b,c);
if(!d)return-1;
if(!e)return 1;
for(;
g;
)l.unshift(g),g=g.parentNode;
for(g=e;
g;
)f.unshift(g),g=g.parentNode;
d=l.length;
e=f.length;
for(g=0;
g<d&&g<e;
g++)if(l[g]!==f[g])return ib(l[g],f[g]);
return g===d?ib(b,f[g],-1):ib(l[g],c,1)
};
[0,0].sort(Ib);
jc=!Ya;
M.uniqueSort=function(b){
var c,d=1;
Ya=jc;
b.sort(Ib);
if(Ya)for(;
c=b[d];
d++)c===b[d-1]&&b.splice(d--,1);

return b
};
M.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
Gb=M.compile=function(b,c){
var d,e=[],l=[],f=lc[U][b];
if(!f){
c||(c=kb(b));
for(d=c.length;
d--;
)f=Eb(c[d]),f[U]?e.push(f):l.push(f);
var g=0<e.length,m=0<l.length,j=function(b,c,d,f,A){
var n,E,t=[],r=0,p="0",s=b&&[],R=null!=A,y=mb,q=b||m&&O.find.TAG("*",A&&c.parentNode||c),P=Xa+=null==y?1:Math.E;
for(R&&(mb=c!==ma&&c,Ab=j.el);
null!=(A=q[p]);
p++){
if(m&&A){
for(n=0;
E=l[n];
n++)if(E(A,c,d)){
f.push(A);
break
}R&&(Xa=P,Ab=
++j.el)
}g&&((A=!E&&A)&&r--,b&&s.push(A))
}r+=p;
if(g&&p!==r){
for(n=0;
E=e[n];
n++)E(s,t,c,d);
if(b){
if(0<r)for(;
p--;
)!s[p]&&!t[p]&&(t[p]=Wc.call(f));
t=lb(t)
}Na.apply(f,t);
R&&!b&&0<t.length&&1<r+e.length&&M.uniqueSort(f)
}return R&&(Xa=P,mb=y),s
};
d=(j.el=0,g?na(j):j);
f=lc(b,d)
}return f
};
if(ma.querySelectorAll){
var nc,dd=zb,ed=/'|\\/g,fd=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,sa=[":focus"],ob=[":active",":focus"],pb=ia.matchesSelector||ia.mozMatchesSelector||ia.webkitMatchesSelector||ia.oMatchesSelector||
ia.msMatchesSelector;
ya(function(b){
b.innerHTML="<select><option selected=''></option></select>";
b.querySelectorAll("[selected]").length||sa.push("\\[[\\x20\\t\\r\\n\\f]*(?:checked|disabled|ismap|multiple|readonly|selected|value)");
b.querySelectorAll(":checked").length||sa.push(":checked")
});
ya(function(b){
b.innerHTML="<p test=''></p>";
b.querySelectorAll("[test^='']").length&&sa.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:\"\"|'')");
b.innerHTML="<input type='hidden'/>";
b.querySelectorAll(":enabled").length||
sa.push(":enabled",":disabled")
});
sa=RegExp(sa.join("|"));
zb=function(b,c,d,e,l){
if(!e&&!l&&(!sa||!sa.test(b))){
var f,g,m=!0,j=U;
g=c;
f=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
f=kb(b);
(m=c.getAttribute("id"))?j=m.replace(ed,"\\$&"):c.setAttribute("id",j);
j="[id='"+j+"'] ";
for(g=f.length;
g--;
)f[g]=j+f[g].join("");
g=Fb.test(b)&&c.parentNode||c;
f=f.join(",")
}if(f)try{
return Na.apply(d,Oa.call(g.querySelectorAll(f),0)),d
}catch(n){

}finally{
m||c.removeAttribute("id")
}
}return dd(b,
c,d,e,l)
};
pb&&(ya(function(b){
nc=pb.call(b,"div");
try{
pb.call(b,"[test!='']:sizzle"),ob.push("!=",Kb)
}catch(c){

}
}),ob=RegExp(ob.join("|")),M.matchesSelector=function(b,c){
c=c.replace(fd,"='$1']");
if(!gb(b)&&!ob.test(c)&&(!sa||!sa.test(c)))try{
var d=pb.call(b,c);
if(d||nc||b.document&&11!==b.document.nodeType)return d
}catch(e){

}return 0<M(c,null,null,[b]).length
})
}O.pseudos.nth=O.pseudos.eq;
O.filters=ic.prototype=O.pseudos;
O.setFilters=new ic;
M.attr=g.attr;
g.find=M;
g.expr=M.selectors;
g.expr[":"]=g.expr.pseudos;

g.unique=M.uniqueSort;
g.text=M.getText;
g.isXMLDoc=M.isXML;
g.contains=M.contains;
var gd=/Until$/,hd=/^(?:parents|prev(?:Until|All))/,Gc=/^.[^:#\[\.,]*$/,oc=g.expr.match.needsContext,id={
children:!0,contents:!0,next:!0,prev:!0
};
g.fn.extend({
find:function(b){
var c,d,e,l,f,m,j=this;
if("string"!=typeof b)return g(b).filter(function(){
c=0;
for(d=j.length;
c<d;
c++)if(g.contains(j[c],this))return!0
});
m=this.pushStack("","find",b);
c=0;
for(d=this.length;
c<d;
c++)if(e=m.length,g.find(b,this[c],m),0<c)for(l=e;
l<
m.length;
l++)for(f=0;
f<e;
f++)if(m[f]===m[l]){
m.splice(l--,1);
break
}return m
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
return!!b&&("string"==typeof b?oc.test(b)?0<=g(b,this.context).index(this[0]):0<g.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,
e=0,l=this.length,f=[],m=oc.test(b)||"string"!=typeof b?g(b,c||this.context):0;
e<l;
e++)for(d=this[e];
d&&d.ownerDocument&&d!==c&&11!==d.nodeType;
){
if(m?-1<m.index(d):g.find.matchesSelector(d,b)){
f.push(d);
break
}d=d.parentNode
}return f=1<f.length?g.unique(f):f,this.pushStack(f,"closest",b)
},index:function(b){
return b?"string"==typeof b?g.inArray(this[0],g(b)):g.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var d="string"==typeof b?g(b,c):g.makeArray(b&&
b.nodeType?[b]:b),e=g.merge(this.get(),d);
return this.pushStack(q(d[0])||q(e[0])?e:g.unique(e))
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
var l=g.map(this,c,d);
return gd.test(b)||
(e=d),e&&"string"==typeof e&&(l=g.filter(e,l)),l=1<this.length&&!id[b]?g.unique(l):l,1<this.length&&hd.test(b)&&(l=l.reverse()),this.pushStack(l,b,ja.call(arguments).join(","))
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
var Rb="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",jd=/ jQuery\d+="(?:null|\d+)"/g,Lb=/^\s+/,pc=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,qc=/<([\w:]+)/,kd=/<tbody/i,ld=/<|&#?\w+;
/,md=/<(?:script|style|link)/i,nd=/<(?:script|object|embed|option|style)/i,Mb=RegExp("<(?:"+Rb+")[\\s/>]","i"),Sb=/^(?:checkbox|radio)$/,
rc=/checked\s*(?:[^=]|=\s*.checked.)/i,od=/\/(java|ecma)script/i,pd=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,ea={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},sc=m(u),Nb=sc.appendChild(u.createElement("div"));
ea.optgroup=
ea.option;
ea.tbody=ea.tfoot=ea.colgroup=ea.caption=ea.thead;
ea.th=ea.td;
g.support.htmlSerialize||(ea._default=[1,"X<div>","</div>"]);
g.fn.extend({
text:function(b){
return g.access(this,function(b){
return b===c?g.text(this):this.empty().append((this[0]&&this[0].ownerDocument||u).createTextNode(b))
},null,b,arguments.length)
},wrapAll:function(b){
if(g.isFunction(b))return this.each(function(c){
g(this).wrapAll(b.call(this,c))
});
if(this[0]){
var c=g(b,this[0].ownerDocument).eq(0).clone(!0);
this[0].parentNode&&
c.insertBefore(this[0]);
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
g.nodeName(this,
"body")||g(this).replaceWith(this.childNodes)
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
if(!q(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this)
});
if(arguments.length){
var b=g.clean(arguments);
return this.pushStack(g.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!q(this[0]))return this.domManip(arguments,!1,function(b){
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
if(b===c)return 1===d.nodeType?d.innerHTML.replace(jd,""):c;
if("string"==typeof b&&!md.test(b)&&(g.support.htmlSerialize||!Mb.test(b))&&(g.support.leadingWhitespace||!Lb.test(b))&&
!ea[(qc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(pc,"<$1></$2>");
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
return q(this[0])?this.length?this.pushStack(g(g.isFunction(b)?b():b),"replaceWith",b):this:g.isFunction(b)?this.each(function(c){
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
var l,f,m,j=0,n=b[0],t=[],r=this.length;
if(!g.support.checkClone&&1<r&&"string"==typeof n&&rc.test(n))return this.each(function(){
g(this).domManip(b,d,e)
});
if(g.isFunction(n))return this.each(function(l){
var f=g(this);
b[0]=n.call(this,l,d?f.html():c);
f.domManip(b,d,e)
});
if(this[0]){
l=g.buildFragment(b,this,t);
m=l.fragment;

f=m.firstChild;
1===m.childNodes.length&&(m=f);
if(f){
d=d&&g.nodeName(f,"tr");
for(l=l.cacheable||r-1;
j<r;
j++)e.call(d&&g.nodeName(this[j],"table")?this[j].getElementsByTagName("tbody")[0]||this[j].appendChild(this[j].ownerDocument.createElement("tbody")):this[j],j===l?m:g.clone(m,!0,!0))
}m=f=null;
t.length&&g.each(t,function(b,c){
c.src?g.ajax?g.ajax({
url:c.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):g.error("no ajax"):g.globalEval((c.text||c.textContent||c.innerHTML||"").replace(pd,
""));
c.parentNode&&c.parentNode.removeChild(c)
})
}return this
}
});
g.buildFragment=function(b,d,e){
var l,f,m,j=b[0];
return d=d||u,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof j&&512>j.length&&d===u&&"<"===j.charAt(0)&&!nd.test(j)&&(g.support.checkClone||!rc.test(j))&&(g.support.html5Clone||!Mb.test(j))&&(f=!0,l=g.fragments[j],m=l!==c),l||(l=d.createDocumentFragment(),g.clean(b,d,l,e),f&&(g.fragments[j]=m&&l)),{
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
var m=d.length;
e=1===this.length&&this[0].parentNode;
if((null==e||e&&11===e.nodeType&&1===e.childNodes.length)&&1===m)return d[c](this[0]),this;
for(;
l<m;
l++)e=(0<l?this.clone(!0):this).get(),g(d[l])[c](e),f=f.concat(e);
return this.pushStack(f,b,d.selector)
}
});
g.extend({
clone:function(b,c,d){
var e,l,f,m;
g.support.html5Clone||g.isXMLDoc(b)||!Mb.test("<"+b.nodeName+
">")?m=b.cloneNode(!0):(Nb.innerHTML=b.outerHTML,Nb.removeChild(m=Nb.firstChild));
if((!g.support.noCloneEvent||!g.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!g.isXMLDoc(b)){
r(b,m);
e=s(b);
l=s(m);
for(f=0;
e[f];
++f)l[f]&&r(e[f],l[f])
}if(c&&(n(b,m),d)){
e=s(b);
l=s(m);
for(f=0;
e[f];
++f)n(e[f],l[f])
}return m
},clean:function(b,c,d,e){
var l,f,j,n,t,r,p,s=c===u&&sc,y=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=u;
for(l=0;
null!=(j=b[l]);
l++)if("number"==typeof j&&(j+=""),j){
if("string"==
typeof j)if(ld.test(j)){
s=s||m(c);
r=c.createElement("div");
s.appendChild(r);
j=j.replace(pc,"<$1></$2>");
f=(qc.exec(j)||["",""])[1].toLowerCase();
n=ea[f]||ea._default;
t=n[0];
for(r.innerHTML=n[1]+j+n[2];
t--;
)r=r.lastChild;
if(!g.support.tbody){
t=kd.test(j);
n="table"===f&&!t?r.firstChild&&r.firstChild.childNodes:"<table>"===n[1]&&!t?r.childNodes:[];
for(f=n.length-1;
0<=f;
--f)g.nodeName(n[f],"tbody")&&!n[f].childNodes.length&&n[f].parentNode.removeChild(n[f])
}!g.support.leadingWhitespace&&Lb.test(j)&&r.insertBefore(c.createTextNode(Lb.exec(j)[0]),
r.firstChild);
j=r.childNodes;
r.parentNode.removeChild(r)
}else j=c.createTextNode(j);
j.nodeType?y.push(j):g.merge(y,j)
}r&&(j=r=s=null);
if(!g.support.appendChecked)for(l=0;
null!=(j=y[l]);
l++)g.nodeName(j,"input")?F(j):"undefined"!=typeof j.getElementsByTagName&&g.grep(j.getElementsByTagName("input"),F);
if(d){
b=function(b){
if(!b.type||od.test(b.type))return e?e.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(l=0;
null!=(j=y[l]);
l++)if(!g.nodeName(j,"script")||!b(j))d.appendChild(j),
"undefined"!=typeof j.getElementsByTagName&&(p=g.grep(g.merge([],j.getElementsByTagName("script")),b),y.splice.apply(y,[l+1,0].concat(p)),l+=p.length)
}return y
},cleanData:function(b,c){
for(var d,e,l,f,m=0,j=g.expando,n=g.cache,t=g.support.deleteExpando,r=g.event.special;
null!=(l=b[m]);
m++)if(c||g.acceptData(l))if(d=(e=l[j])&&n[e]){
if(d.events)for(f in d.events)r[f]?g.event.remove(l,f):g.removeEvent(l,f,d.handle);
n[e]&&(delete n[e],t?delete l[j]:l.removeAttribute?l.removeAttribute(j):l[j]=null,g.deletedIds.push(e))
}
}
});

var qb,za;
g.uaMatch=function(b){
b=b.toLowerCase();
b=/(chrome)[ \/]([\w.]+)/.exec(b)||/(webkit)[ \/]([\w.]+)/.exec(b)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(b)||/(msie) ([\w.]+)/.exec(b)||0>b.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(b)||[];
return{
browser:b[1]||"",version:b[2]||"0"
}
};
qb=g.uaMatch(vb.userAgent);
za={

};
qb.browser&&(za[qb.browser]=!0,za.version=qb.version);
za.chrome?za.webkit=!0:za.webkit&&(za.safari=!0);
g.browser=za;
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
var c=b(u);
return b
};
var Y,Ga,Ha,Ob=/alpha\([^)]*\)/i,qd=/opacity=([^)]*)/,rd=/^(top|right|bottom|left)$/,sd=/^(none|table(?!-c[ea]).+)/,tc=/^margin/,Hc=RegExp("^("+Ka+")(.*)$","i"),Za=RegExp("^("+Ka+")(?!px)[a-z%]+$","i"),td=RegExp("^([-+])=("+Ka+")","i"),tb={

},ud={
position:"absolute",
visibility:"hidden",display:"block"
},uc={
letterSpacing:0,fontWeight:400
},Aa=["Top","Right","Bottom","Left"],Tb=["Webkit","O","Moz","ms"],vd=g.fn.toggle;
g.fn.extend({
css:function(b,d){
return g.access(this,function(b,d,e){
return e!==c?g.style(b,d,e):g.css(b,d)
},b,d,1<arguments.length)
},show:function(){
return H(this,!0)
},hide:function(){
return H(this)
},toggle:function(b,c){
var d="boolean"==typeof b;
return g.isFunction(b)&&g.isFunction(c)?vd.apply(this,arguments):this.each(function(){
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
var d=Y(b,"opacity");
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
var f,m,j,n=g.camelCase(d),t=b.style;
d=g.cssProps[n]||(g.cssProps[n]=G(t,n));
j=g.cssHooks[d]||g.cssHooks[n];
if(e===c)return j&&"get"in j&&(f=j.get(b,
!1,l))!==c?f:t[d];
m=typeof e;
"string"===m&&(f=td.exec(e))&&(e=(f[1]+1)*f[2]+parseFloat(g.css(b,d)),m="number");
if(!(null==e||"number"===m&&isNaN(e)))if("number"===m&&!g.cssNumber[n]&&(e+="px"),!j||!("set"in j)||(e=j.set(b,e,l))!==c)try{
t[d]=e
}catch(r){

}
}
},css:function(b,d,e,l){
var f,m,j,n=g.camelCase(d);
return d=g.cssProps[n]||(g.cssProps[n]=G(b.style,n)),j=g.cssHooks[d]||g.cssHooks[n],j&&"get"in j&&(f=j.get(b,!0,l)),f===c&&(f=Y(b,d)),"normal"===f&&d in uc&&(f=uc[d]),e||l!==c?(m=parseFloat(f),e||
g.isNumeric(m)?m||0:f):f
},swap:function(b,c,d){
var e,l={

};
for(e in c)l[e]=b.style[e],b.style[e]=c[e];
d=d.call(b);
for(e in c)b.style[e]=l[e];
return d
}
});
b.getComputedStyle?Y=function(c,d){
var e,l,f,m,j=b.getComputedStyle(c,null),n=c.style;
return j&&(e=j[d],""===e&&!g.contains(c.ownerDocument,c)&&(e=g.style(c,d)),Za.test(e)&&tc.test(d)&&(l=n.width,f=n.minWidth,m=n.maxWidth,n.minWidth=n.maxWidth=n.width=e,e=j.width,n.width=l,n.minWidth=f,n.maxWidth=m)),e
}:u.documentElement.currentStyle&&(Y=function(b,
c){
var d,e,l=b.currentStyle&&b.currentStyle[c],f=b.style;
return null==l&&f&&f[c]&&(l=f[c]),Za.test(l)&&!rd.test(c)&&(d=f.left,e=b.runtimeStyle&&b.runtimeStyle.left,e&&(b.runtimeStyle.left=b.currentStyle.left),f.left="fontSize"===c?"1em":l,l=f.pixelLeft+"px",f.left=d,e&&(b.runtimeStyle.left=e)),""===l?"auto":l
});
g.each(["height","width"],function(b,c){
g.cssHooks[c]={
get:function(b,d,e){
if(d)return 0===b.offsetWidth&&sd.test(Y(b,"display"))?g.swap(b,ud,function(){
return X(b,c,e)
}):X(b,c,e)
},set:function(b,
d,e){
return I(b,d,e?D(b,c,e,g.support.boxSizing&&"border-box"===g.css(b,"boxSizing")):0)
}
}
});
g.support.opacity||(g.cssHooks.opacity={
get:function(b,c){
return qd.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var d=b.style,e=b.currentStyle,l=g.isNumeric(c)?"alpha(opacity="+100*c+")":"",f=e&&e.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===g.trim(f.replace(Ob,""))&&d.removeAttribute&&(d.removeAttribute("filter"),e&&!e.filter)))d.filter=
Ob.test(f)?f.replace(Ob,l):f+" "+l
}
});
g(function(){
g.support.reliableMarginRight||(g.cssHooks.marginRight={
get:function(b,c){
return g.swap(b,{
display:"inline-block"
},function(){
if(c)return Y(b,"marginRight")
})
}
});
!g.support.pixelPosition&&g.fn.position&&g.each(["top","left"],function(b,c){
g.cssHooks[c]={
get:function(b,d){
if(d){
var e=Y(b,c);
return Za.test(e)?g(b).position()[c]+"px":e
}
}
}
})
});
g.expr&&g.expr.filters&&(g.expr.filters.hidden=function(b){
return 0===b.offsetWidth&&0===b.offsetHeight||!g.support.reliableHiddenOffsets&&
"none"===(b.style&&b.style.display||Y(b,"display"))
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
d++)l[b+Aa[d]+c]=e[d]||e[d-2]||e[0];
return l
}
};
tc.test(b)||(g.cssHooks[b+c].set=I)
});
var wd=/%20/g,Ic=/\[\]$/,vc=/\r?\n/g,xd=/^(?:color|date|datetime|datetime-local|email|hidden|month|number|password|range|search|tel|text|time|url|week)$/i,
yd=/^(?:select|textarea)/i;
g.fn.extend({
serialize:function(){
return g.param(this.serializeArray())
},serializeArray:function(){
return this.map(function(){
return this.elements?g.makeArray(this.elements):this
}).filter(function(){
return this.name&&!this.disabled&&(this.checked||yd.test(this.nodeName)||xd.test(this.type))
}).map(function(b,c){
var d=g(this).val();
return null==d?null:g.isArray(d)?g.map(d,function(b){
return{
name:c.name,value:b.replace(vc,"\r\n")
}
}):{
name:c.name,value:d.replace(vc,"\r\n")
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
else for(e in b)S(e,b[e],d,f);
return l.join("&").replace(wd,"+")
};
var Pa,Fa,zd=/#.*$/,Ad=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Bd=/^(?:GET|HEAD)$/,Cd=/^\/\//,wc=/\?/,Dd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Ed=/([?&])_=[^&]*/,xc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,yc=g.fn.load,ub={

},zc={

},Ac=["*/"]+["*"];
try{
Fa=Ia.href
}catch(Nd){
Fa=u.createElement("a"),Fa.href="",Fa=Fa.href
}Pa=xc.exec(Fa.toLowerCase())||[];
g.fn.load=function(b,d,e){
if("string"!=typeof b&&yc)return yc.apply(this,arguments);
if(!this.length)return this;
var l,f,m,j=this,n=b.indexOf(" ");
return 0<=n&&(l=b.slice(n,b.length),b=b.slice(0,n)),g.isFunction(d)?(e=d,d=c):d&&"object"==typeof d&&(f="POST"),g.ajax({
url:b,type:f,dataType:"html",
data:d,complete:function(b,c){
e&&j.each(e,m||[b.responseText,c,b])
}
}).done(function(b){
m=arguments;
j.html(l?g("<div>").append(b.replace(Dd,"")).find(l):b)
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
return c?ga(b,g.ajaxSettings):(c=b,b=g.ajaxSettings),ga(b,c),b
},ajaxSettings:{
url:Fa,isLocal:/^(?:about|app|app\-storage|.+\-extension|file|res|widget):$/.test(Pa[1]),global:!0,type:"GET",contentType:"application/x-www-form-urlencoded;
 charset=UTF-8",processData:!0,async:!0,accepts:{
xml:"application/xml, text/xml",html:"text/html",text:"text/plain",json:"application/json, text/javascript","*":Ac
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
},ajaxPrefilter:Ba(ub),ajaxTransport:Ba(zc),ajax:function(b,d){
function e(b,d,m,t){
var p,A,E,aa,G,R=d;
if(2!==x){
x=2;
n&&clearTimeout(n);
j=c;
f=t||"";
u.readyState=0<b?4:0;
if(m){
aa=s;
t=u;
var P,N,z,B,L=aa.contents,W=aa.dataTypes,D=aa.responseFields;
for(N in D)N in m&&(t[D[N]]=m[N]);
for(;
"*"===W[0];
)W.shift(),
P===c&&(P=aa.mimeType||t.getResponseHeader("content-type"));
if(P)for(N in L)if(L[N]&&L[N].test(P)){
W.unshift(N);
break
}if(W[0]in m)z=W[0];
else{
for(N in m){
if(!W[0]||aa.converters[N+" "+W[0]]){
z=N;
break
}B||(B=N)
}z=z||B
}aa=m=z?(z!==W[0]&&W.unshift(z),m[z]):void 0
}if(200<=b&&300>b||304===b)if(s.ifModified&&(G=u.getResponseHeader("Last-Modified"),G&&(g.lastModified[l]=G),G=u.getResponseHeader("Etag"),G&&(g.etag[l]=G)),304===b)R="notmodified",p=!0;
else{
var C;
a:{
p=s;
A=aa;
var H,R=p.dataTypes.slice();
m=R[0];

P={

};
N=0;
p.dataFilter&&(A=p.dataFilter(A,p.dataType));
if(R[1])for(C in p.converters)P[C.toLowerCase()]=p.converters[C];
for(;
E=R[++N];
)if("*"!==E){
if("*"!==m&&m!==E){
C=P[m+" "+E]||P["* "+E];
if(!C)for(H in P)if(G=H.split(" "),G[1]===E&&(C=P[m+" "+G[0]]||P["* "+G[0]])){
!0===C?C=P[H]:!0!==P[H]&&(E=G[0],R.splice(N--,0,E));
break
}if(!0!==C)if(C&&p["throws"])A=C(A);
else try{
A=C(A)
}catch(I){
C={
state:"parsererror",error:C?I:"No conversion from "+m+" to "+E
};
break a
}
}m=E
}C={
state:"success",data:A
}
}p=C;
R=p.state;

A=p.data;
E=p.error;
p=!E
}else if(E=R,!R||b)R="error",0>b&&(b=0);
u.status=b;
u.statusText=(d||R)+"";
p?F.resolveWith(y,[A,R,u]):F.rejectWith(y,[u,R,E]);
u.statusCode(va);
va=c;
r&&q.trigger("ajax"+(p?"Success":"Error"),[u,s,p?A:E]);
ra.fireWith(y,[u,R]);
r&&(q.trigger("ajaxComplete",[u,s]),--g.active||g.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var l,f,m,j,n,t,r,p,s=g.ajaxSetup({

},d),y=s.context||s,q=y!==s&&(y.nodeType||y instanceof g)?g(y):g.event,F=g.Deferred(),ra=g.Callbacks("once memory"),
va=s.statusCode||{

},aa={

},G={

},x=0,N="canceled",u={
readyState:0,setRequestHeader:function(b,c){
if(!x){
var d=b.toLowerCase();
b=G[d]=G[d]||b;
aa[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===x?f:null
},getResponseHeader:function(b){
var d;
if(2===x){
if(!m)for(m={

};
d=Ad.exec(f);
)m[d[1].toLowerCase()]=d[2];
d=m[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return x||(s.mimeType=b),this
},abort:function(b){
return b=b||N,j&&j.abort(b),e(0,b),this
}
};
F.promise(u);
u.success=
u.done;
u.error=u.fail;
u.complete=ra.add;
u.statusCode=function(b){
if(b){
var c;
if(2>x)for(c in b)va[c]=[va[c],b[c]];
else c=b[u.status],u.always(c)
}return this
};
s.url=((b||s.url)+"").replace(zd,"").replace(Cd,Pa[1]+"//");
s.dataTypes=g.trim(s.dataType||"*").toLowerCase().split(C);
null==s.crossDomain&&(t=xc.exec(s.url.toLowerCase())||!1,s.crossDomain=t&&t.join(":")+(t[3]?"":"http:"===t[1]?80:443)!==Pa.join(":")+(Pa[3]?"":"http:"===Pa[1]?80:443));
s.data&&s.processData&&"string"!=typeof s.data&&(s.data=
g.param(s.data,s.traditional));
Ca(ub,s,d,u);
if(2===x)return u;
r=s.global;
s.type=s.type.toUpperCase();
s.hasContent=!Bd.test(s.type);
r&&0===g.active++&&g.event.trigger("ajaxStart");
if(!s.hasContent&&(s.data&&(s.url+=(wc.test(s.url)?"&":"?")+s.data,delete s.data),l=s.url,!1===s.cache)){
t=g.now();
var z=s.url.replace(Ed,"$1_="+t);
s.url=z+(z===s.url?(wc.test(s.url)?"&":"?")+"_="+t:"")
}(s.data&&s.hasContent&&!1!==s.contentType||d.contentType)&&u.setRequestHeader("Content-Type",s.contentType);
s.ifModified&&
(l=l||s.url,g.lastModified[l]&&u.setRequestHeader("If-Modified-Since",g.lastModified[l]),g.etag[l]&&u.setRequestHeader("If-None-Match",g.etag[l]));
u.setRequestHeader("Accept",s.dataTypes[0]&&s.accepts[s.dataTypes[0]]?s.accepts[s.dataTypes[0]]+("*"!==s.dataTypes[0]?", "+Ac+";
 q=0.01":""):s.accepts["*"]);
for(p in s.headers)u.setRequestHeader(p,s.headers[p]);
if(!s.beforeSend||!1!==s.beforeSend.call(y,u,s)&&2!==x){
N="abort";
for(p in{
success:1,error:1,complete:1
})u[p](s[p]);
if(j=Ca(zc,s,d,u)){
u.readyState=
1;
r&&q.trigger("ajaxSend",[u,s]);
s.async&&0<s.timeout&&(n=setTimeout(function(){
u.abort("timeout")
},s.timeout));
try{
x=1,j.send(aa,e)
}catch(B){
if(2>x)e(-1,B);
else throw B;

}
}else e(-1,"No Transport");
return u
}return u.abort()
},active:0,lastModified:{

},etag:{

}
});
var Bc=[],Fd=/\?/,rb=/(=)\?(?=&|$)|\?\?/,Gd=g.now();
g.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var b=Bc.pop()||g.expando+"_"+Gd++;
return this[b]=!0,b
}
});
g.ajaxPrefilter("json jsonp",function(d,e,l){
var f,m,j,n=d.data,t=d.url,r=!1!==
d.jsonp,s=r&&rb.test(t),p=r&&!s&&"string"==typeof n&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&rb.test(n);
if("jsonp"===d.dataTypes[0]||s||p)return f=d.jsonpCallback=g.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,m=b[f],s?d.url=t.replace(rb,"$1"+f):p?d.data=n.replace(rb,"$1"+f):r&&(d.url+=(Fd.test(t)?"&":"?")+d.jsonp+"="+f),d.converters["script json"]=function(){
return j||g.error(f+" was not called"),j[0]
},d.dataTypes[0]="json",b[f]=function(){
j=arguments
},
l.always(function(){
b[f]=m;
d[f]&&(d.jsonpCallback=e.jsonpCallback,Bc.push(f));
j&&g.isFunction(m)&&m(j[0]);
j=m=c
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
var d,
e=u.head||u.getElementsByTagName("head")[0]||u.documentElement;
return{
send:function(l,f){
d=u.createElement("script");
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
var Qa,Pb=b.ActiveXObject?function(){
for(var b in Qa)Qa[b](0,
1)
}:!1,Hd=0;
g.ajaxSettings.xhr=b.ActiveXObject?function(){
var c;
if(!(c=!this.isLocal&&ba()))a:{
try{
c=new b.ActiveXObject("Microsoft.XMLHTTP");
break a
}catch(d){

}c=void 0
}return c
}:ba;
var Qb=g.ajaxSettings.xhr();
g.extend(g.support,{
ajax:!!Qb,cors:!!Qb&&"withCredentials"in Qb
});
g.support.ajax&&g.ajaxTransport(function(d){
if(!d.crossDomain||g.support.cors){
var e;
return{
send:function(l,f){
var m,j,n=d.xhr();
d.username?n.open(d.type,d.url,d.async,d.username,d.password):n.open(d.type,d.url,d.async);
if(d.xhrFields)for(j in d.xhrFields)n[j]=
d.xhrFields[j];
d.mimeType&&n.overrideMimeType&&n.overrideMimeType(d.mimeType);
!d.crossDomain&&!l["X-Requested-With"]&&(l["X-Requested-With"]="XMLHttpRequest");
try{
for(j in l)n.setRequestHeader(j,l[j])
}catch(t){

}n.send(d.hasContent&&d.data||null);
e=function(b,l){
var j,t,r,s,p;
try{
if(e&&(l||4===n.readyState))if(e=c,m&&(n.onreadystatechange=g.noop,Pb&&delete Qa[m]),l)4!==n.readyState&&n.abort();
else{
j=n.status;
r=n.getAllResponseHeaders();
s={

};
(p=n.responseXML)&&p.documentElement&&(s.xml=p);
try{
s.text=
n.responseText
}catch(y){

}try{
t=n.statusText
}catch(q){
t=""
}!j&&d.isLocal&&!d.crossDomain?j=s.text?200:404:1223===j&&(j=204)
}
}catch(F){
l||f(-1,F)
}s&&f(j,t,s,r)
};
d.async?4===n.readyState?setTimeout(e,0):(m=++Hd,Pb&&(Qa||(Qa={

},g(b).unload(Pb)),Qa[m]=e),n.onreadystatechange=e):e()
},abort:function(){
e&&e(0,1)
}
}
}
});
var $a,sb,Id=/^(?:toggle|show|hide)$/,Jd=RegExp("^(?:([-+])=|)("+Ka+")([a-z%]*)$","i"),Kd=/queueHooks$/,ab=[function(b,c,d){
var e,l,f,m,j,n,t=this,r=b.style,s={

},p=[],y=b.nodeType&&B(b);
d.queue||
(j=g._queueHooks(b,"fx"),null==j.unqueued&&(j.unqueued=0,n=j.empty.fire,j.empty.fire=function(){
j.unqueued||n()
}),j.unqueued++,t.always(function(){
t.always(function(){
j.unqueued--;
g.queue(b,"fx").length||j.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[r.overflow,r.overflowX,r.overflowY],"inline"===g.css(b,"display")&&"none"===g.css(b,"float")&&(!g.support.inlineBlockNeedsLayout||"inline"===fa(b.nodeName)?r.display="inline-block":r.zoom=1));
d.overflow&&(r.overflow="hidden",
g.support.shrinkWrapBlocks||t.done(function(){
r.overflow=d.overflow[0];
r.overflowX=d.overflow[1];
r.overflowY=d.overflow[2]
}));
for(e in c)l=c[e],Id.exec(l)&&(delete c[e],l!==(y?"hide":"show")&&p.push(e));
if(l=p.length){
f=g._data(b,"fxshow")||g._data(b,"fxshow",{

});
y?g(b).show():t.done(function(){
g(b).hide()
});
t.done(function(){
var c;
g.removeData(b,"fxshow",!0);
for(c in s)g.style(b,c,s[c])
});
for(e=0;
e<l;
e++)c=p[e],m=t.createTween(c,y?f[c]:0),s[c]=f[c]||g.style(b,c),c in f||(f[c]=m.start,y&&(m.end=m.start,
m.start="width"===c||"height"===c?1:0))
}
}],Ra={
"*":[function(b,c){
var d,e,l=this.createTween(b,c),f=Jd.exec(c),m=l.cur(),j=+m||0,n=1,t=20;
if(f){
d=+f[2];
e=f[3]||(g.cssNumber[b]?"":"px");
if("px"!==e&&j){
j=g.css(l.elem,b,!0)||d||1;
do n=n||".5",j/=n,g.style(l.elem,b,j+e);
while(n!==(n=l.cur()/m)&&1!==n&&--t)
}l.unit=e;
l.start=j;
l.end=f[1]?j+(f[1]+1)*d:d
}return l
}]
};
g.Animation=g.extend(ca,{
tweener:function(b,c){
g.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,e=0,l=b.length;
e<l;
e++)d=b[e],Ra[d]=Ra[d]||
[],Ra[d].unshift(c)
},prefilter:function(b,c){
c?ab.unshift(b):ab.push(b)
}
});
g.Tween=V;
V.prototype={
constructor:V,init:function(b,c,d,e,l,f){
this.elem=b;
this.prop=d;
this.easing=l||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=e;
this.unit=f||(g.cssNumber[d]?"":"px")
},cur:function(){
var b=V.propHooks[this.prop];
return b&&b.get?b.get(this):V.propHooks._default.get(this)
},run:function(b){
var c,d=V.propHooks[this.prop];
return this.options.duration?this.pos=c=g.easing[this.easing](b,this.options.duration*
b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),d&&d.set?d.set(this):V.propHooks._default.set(this),this
}
};
V.prototype.init.prototype=V.prototype;
V.propHooks={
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
V.propHooks.scrollTop=V.propHooks.scrollLeft={
set:function(b){
b.elem.nodeType&&b.elem.parentNode&&(b.elem[b.prop]=b.now)
}
};
g.each(["toggle","show","hide"],function(b,c){
var d=g.fn[c];
g.fn[c]=function(e,l,f){
return null==e||"boolean"==typeof e||!b&&g.isFunction(e)&&g.isFunction(l)?d.apply(this,arguments):this.animate(oa(c,!0),e,l,f)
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
var c=ca(this,g.extend({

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
var c=!0,d=null!=b&&b+"queueHooks",f=g.timers,m=g._data(this);
if(d)m[d]&&m[d].stop&&l(m[d]);
else for(d in m)m[d]&&
m[d].stop&&Kd.test(d)&&l(m[d]);
for(d=f.length;
d--;
)f[d].elem===this&&(null==b||f[d].queue===b)&&(f[d].anim.stop(e),c=!1,f.splice(d,1));
(c||!e)&&g.dequeue(this,b)
})
}
});
g.each({
slideDown:oa("show"),slideUp:oa("hide"),slideToggle:oa("toggle"),fadeIn:{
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
g.fx=V.prototype.init;
g.fx.tick=function(){
for(var b,c=g.timers,
d=0;
d<c.length;
d++)b=c[d],!b()&&c[d]===b&&c.splice(d--,1);
c.length||g.fx.stop()
};
g.fx.timer=function(b){
b()&&g.timers.push(b)&&!sb&&(sb=setInterval(g.fx.tick,g.fx.interval))
};
g.fx.interval=13;
g.fx.stop=function(){
clearInterval(sb);
sb=null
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
var Cc=/^(?:body|html)$/i;
g.fn.offset=function(b){
if(arguments.length)return b===
c?this:this.each(function(c){
g.offset.setOffset(this,b,c)
});
var d,e,l,f,m,j,n,t={
top:0,left:0
},r=this[0],s=r&&r.ownerDocument;
if(s)return(e=s.body)===r?g.offset.bodyOffset(r):(d=s.documentElement,g.contains(d,r)?("undefined"!=typeof r.getBoundingClientRect&&(t=r.getBoundingClientRect()),l=Sa(s),f=d.clientTop||e.clientTop||0,m=d.clientLeft||e.clientLeft||0,j=l.pageYOffset||d.scrollTop,n=l.pageXOffset||d.scrollLeft,{
top:t.top+j-f,left:t.left+n-m
}):t)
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
var l=g(b),f=l.offset(),m=g.css(b,"top"),j=g.css(b,"left"),n={

},t={

},r,s;
("absolute"===e||"fixed"===e)&&-1<g.inArray("auto",[m,j])?(t=l.position(),r=t.top,s=t.left):(r=parseFloat(m)||0,s=parseFloat(j)||0);
g.isFunction(c)&&(c=c.call(b,d,f));
null!=
c.top&&(n.top=c.top-f.top+r);
null!=c.left&&(n.left=c.left-f.left+s);
"using"in c?c.using.call(b,n):l.css(n)
}
};
g.fn.extend({
position:function(){
if(this[0]){
var b=this[0],c=this.offsetParent(),d=this.offset(),e=Cc.test(c[0].nodeName)?{
top:0,left:0
}:c.offset();
return d.top-=parseFloat(g.css(b,"marginTop"))||0,d.left-=parseFloat(g.css(b,"marginLeft"))||0,e.top+=parseFloat(g.css(c[0],"borderTopWidth"))||0,e.left+=parseFloat(g.css(c[0],"borderLeftWidth"))||0,{
top:d.top-e.top,left:d.left-e.left
}
}
},offsetParent:function(){
return this.map(function(){
for(var b=
this.offsetParent||u.body;
b&&!Cc.test(b.nodeName)&&"static"===g.css(b,"position");
)b=b.offsetParent;
return b||u.body
})
}
});
g.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,d){
var e=/Y/.test(d);
g.fn[b]=function(l){
return g.access(this,function(b,l,f){
var m=Sa(b);
if(f===c)return m?d in m?m[d]:m.document.documentElement[l]:b[l];
m?m.scrollTo(e?g(m).scrollLeft():f,e?f:g(m).scrollTop()):b[l]=f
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
var m=arguments.length&&(e||"boolean"!=typeof l),j=e||(!0===l||!0===f?"margin":"border");
return g.access(this,function(d,e,l){
var f;
return g.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(f=d.documentElement,Math.max(d.body["scroll"+b],f["scroll"+b],d.body["offset"+b],f["offset"+b],f["client"+b])):l===c?g.css(d,e,l,j):g.style(d,e,l,j)
},d,m?l:c,m,null)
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
f++)if(e=c[f].e,c[f].m.length&&"object"===typeof c[f].m)for(var q=0,p=c[f].m.length;
q<p;
q++)if(d=c[f].m[q],""!==b.canPlayType(d)){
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
d.ctx||p();
if("undefined"!==typeof b&&0<=b&&1>=b){
d._volume=b;
if(d._muted)return d;

d.usingWebAudio&&(d.masterGain.gain.value=b);
for(var e=0;
e<d._howls.length;
e++)if(!d._howls[e]._webAudio)for(var f=d._howls[e]._getSoundIds(),j=0;
j<f.length;
j++){
var q=d._howls[e]._soundById(f[j]);
q&&q._node&&(q._node.volume=q._volume*b)
}return d
}return d._volume
},mute:function(b){
var d=this||c;
d.ctx||p();
d._muted=b;
d.usingWebAudio&&(d.masterGain.gain.value=b?0:d._volume);
for(var e=0;
e<d._howls.length;
e++)if(!d._howls[e]._webAudio)for(var f=d._howls[e]._getSoundIds(),j=0;
j<f.length;
j++){
var q=d._howls[e]._soundById(f[j]);

q&&q._node&&(q._node.muted=b?!0:q._muted)
}return d
},unload:function(){
for(var b=this||c,d=b._howls.length-1;
0<=d;
d--)b._howls[d].unload();
b.usingWebAudio&&b.ctx&&"undefined"!==typeof b.ctx.close&&(b.ctx.close(),b.ctx=null,p());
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
c.ctx||p();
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
var n,r;
if(this._format&&this._format[d])n=this._format[d];
else{
r=this._src[d];
if("string"!==typeof r){
this._emit("loaderror",null,"Non-string found in selected audio sources - ignoring.");
continue
}(n=/^data:audio\/([^;
,]+);
/i.exec(r))||(n=/\.([^.]+)$/.exec(r.split("?",1)[0]));
n&&(n=n[1].toLowerCase())
}if(c.codecs(n)){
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
var s=this,p=s._src;
if(f[p])s._duration=f[p].duration,q(s);
else if(/^data:[^;
]+;
base64,/.test(p)){
b=atob(p.split(",")[1]);
d=new Uint8Array(b.length);
for(n=0;
n<b.length;
++n)d[n]=b.charCodeAt(n);
j(d.buffer,s)
}else{
var G=new XMLHttpRequest;
G.open("GET",p,!0);
G.responseType="arraybuffer";
G.onload=function(){
var b=(G.status+"")[0];
"0"!==b&&"2"!==b&&"3"!==b?s._emit("loaderror",null,"Failed loading audio file with status: "+
G.status+"."):j(G.response,s)
};
G.onerror=function(){
s._webAudio&&(s._html5=!0,s._webAudio=!1,s._sounds=[],delete f[p],s.load())
};
try{
G.send()
}catch(B){
G.onerror()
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
for(var j=0,p=0;
p<e._sounds.length;
p++)e._sounds[p]._paused&&
!e._sounds[p]._ended&&(j++,f=e._sounds[p]._id);
1===j?b=null:f=null
}
}var q=f?e._soundById(f):e._inactiveSound();
if(!q)return null;
f&&!b&&(b=q._sprite||"__default");
if("loaded"!==e._state&&!e._sprite[b])return e._queue.push({
event:"play",action:function(){
e.play(e._soundById(q._id)?q._id:void 0)
}
}),q._id;
if(f&&!q._paused)return d||setTimeout(function(){
e._emit("play",q._id)
},0),q._id;
e._webAudio&&c._autoResume();
var B=Math.max(0,0<q._seek?q._seek:e._sprite[b][0]/1E3),H=Math.max(0,(e._sprite[b][0]+e._sprite[b][1])/
1E3-B),I=1E3*H/Math.abs(q._rate);
q._paused=!1;
q._ended=!1;
q._sprite=b;
q._seek=B;
q._start=e._sprite[b][0]/1E3;
q._stop=(e._sprite[b][0]+e._sprite[b][1])/1E3;
q._loop=!(!q._loop&&!e._sprite[b][2]);
var D=q._node;
if(e._webAudio)f=function(){
e._refreshBuffer(q);
D.gain.setValueAtTime(q._muted||e._muted?0:q._volume,c.ctx.currentTime);
q._playStart=c.ctx.currentTime;
"undefined"===typeof D.bufferSource.start?q._loop?D.bufferSource.noteGrainOn(0,B,86400):D.bufferSource.noteGrainOn(0,B,H):q._loop?D.bufferSource.start(0,
B,86400):D.bufferSource.start(0,B,H);
Infinity!==I&&(e._endTimers[q._id]=setTimeout(e._ended.bind(e,q),I));
d||setTimeout(function(){
e._emit("play",q._id)
},0)
},j="running"===c.state,"loaded"===e._state&&j?f():(e.once(j?"load":"resume",f,j?q._id:null),e._clearTimer(q._id));
else{
var X=function(){
D.currentTime=B;
D.muted=q._muted||e._muted||c._muted||D.muted;
D.volume=q._volume*c.volume();
D.playbackRate=q._rate;
setTimeout(function(){
D.play();
Infinity!==I&&(e._endTimers[q._id]=setTimeout(e._ended.bind(e,
q),I));
d||e._emit("play",q._id)
},0)
},f="loaded"===e._state&&(window&&window.ejecta||!D.readyState&&c._navigator.isCocoonJS);
if(4===D.readyState||f)X();
else{
var fa=function(){
X();
D.removeEventListener(c._canPlayEvent,fa,!1)
};
D.addEventListener(c._canPlayEvent,fa,!1);
e._clearTimer(q._id)
}
}return q._id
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
var p=e._soundById(f[j]);
p&&(p._muted=b,e._webAudio&&p._node?p._node.gain.setValueAtTime(b?0:p._volume,c.ctx.currentTime):p._node&&(p._node.muted=c._muted?!0:b),e._emit("mute",p._id))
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
for(var p=0;
p<f.length;
p++)if(j=b._soundById(f[p]))j._volume=
e,d[2]||b._stopFade(f[p]),b._webAudio&&j._node&&!j._muted?j._node.gain.setValueAtTime(e,c.ctx.currentTime):j._node&&!j._muted&&(j._node.volume=e*c.volume()),b._emit("volume",j._id)
}else return(j=f?b._soundById(f):b._sounds[0])?j._volume:0;
return b
},fade:function(b,d,e,f){
var j=this,p=Math.abs(b-d),q=b>d?"out":"in",B=p/0.01,p=0<B?e/B:e;
4>p&&(B=Math.ceil(B/(4/p)),p=4);
if("loaded"!==j._state)return j._queue.push({
event:"fade",action:function(){
j.fade(b,d,e,f)
}
}),j;
j.volume(b,f);
for(var H=j._getSoundIds(f),
I=0;
I<H.length;
I++){
var D=j._soundById(H[I]);
if(D){
f||j._stopFade(H[I]);
if(j._webAudio&&!D._muted){
var X=c.ctx.currentTime,fa=X+e/1E3;
D._volume=b;
D._node.gain.setValueAtTime(b,X);
D._node.gain.linearRampToValueAtTime(d,fa)
}var S=b;
D._interval=setInterval(function(b,c){
0<B&&(S+="in"===q?0.01:-0.01);
S=Math.max(0,S);
S=Math.min(1,S);
S=Math.round(100*S)/100;
j._webAudio?("undefined"===typeof f&&(j._volume=S),c._volume=S):j.volume(S,b,!0);
S===d&&(clearInterval(c._interval),c._interval=null,j.volume(S,b),
j._emit("fade",b))
}.bind(j,H[I],D),p)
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
for(var p=0;
p<f.length;
p++)if(j=b._soundById(f[p])){
j._rateSeek=b.seek(f[p]);
j._playStart=b._webAudio?c.ctx.currentTime:j._playStart;
j._rate=e;
b._webAudio&&j._node&&j._node.bufferSource?j._node.bufferSource.playbackRate.value=e:j._node&&(j._node.playbackRate=e);
var q=b.seek(f[p]),q=1E3*((b._sprite[j._sprite][0]+b._sprite[j._sprite][1])/1E3-q)/Math.abs(j._rate);

if(b._endTimers[f[p]]||!j._paused)b._clearTimer(f[p]),b._endTimers[f[p]]=setTimeout(b._ended.bind(b,j),q);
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
var p=b.playing(f);
p&&b.pause(f,!0);
j._seek=e;
j._ended=!1;
b._clearTimer(f);
p&&b.play(f,!0);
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
b&&0<d._sounds.length&&(f[d._src]=b,q(d,b))
},function(){
d._emit("loaderror",null,"Decoding audio data failed.")
})
},q=function(b,
c){
c&&!b._duration&&(b._duration=c.duration);
0===Object.keys(b._sprite).length&&(b._sprite={
__default:[0,1E3*b._duration]
});
"loaded"!==b._state&&(b._state="loaded",b._emit("load"),b._loadQueue())
},p=function(){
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
HowlerGlobal.prototype.orientation=function(b,c,d,e,l,m){
if(!this.ctx||!this.ctx.listener)return this;
var n=this._orientation;
c="number"!==typeof c?n[1]:c;
d="number"!==typeof d?n[2]:d;
e="number"!==typeof e?n[3]:e;
l="number"!==typeof l?n[4]:l;
m="number"!==typeof m?n[5]:m;
if("number"===typeof b)this._orientation=[b,c,d,e,l,m],this.ctx.listener.setOrientation(b,c,d,e,l,m);
else return n;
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
var p="undefined"===typeof Howler.ctx.createStereoPanner?"spatial":"stereo";
if("undefined"===typeof c)if("number"===typeof b)d._stereo=b,d._pos=[b,0,0];
else return d._stereo;
for(var l=d._getSoundIds(c),m=0;
m<l.length;
m++){
var n=d._soundById(l[m]);
if(n)if("number"===typeof b)n._stereo=b,n._pos=[b,0,0],n._node&&(n._pannerAttr.panningModel="equalpower",(!n._panner||!n._panner.pan)&&e(n,p),"spatial"===p?n._panner.setPosition(b,0,0):n._panner.pan.value=b),d._emit("stereo",n._id);
else return n._stereo
}return d
};

Howl.prototype.pos=function(b,c,d,p){
var l=this;
if(!l._webAudio)return l;
if("loaded"!==l._state)return l._queue.push({
event:"pos",action:function(){
l.pos(b,c,d,p)
}
}),l;
c="number"!==typeof c?0:c;
d="number"!==typeof d?-0.5:d;
if("undefined"===typeof p)if("number"===typeof b)l._pos=[b,c,d];
else return l._pos;
for(var m=l._getSoundIds(p),n=0;
n<m.length;
n++){
var r=l._soundById(m[n]);
if(r)if("number"===typeof b)r._pos=[b,c,d],r._node&&((!r._panner||r._panner.pan)&&e(r,"spatial"),r._panner.setPosition(b,c,
d)),l._emit("pos",r._id);
else return r._pos
}return l
};
Howl.prototype.orientation=function(b,c,d,p){
var l=this;
if(!l._webAudio)return l;
if("loaded"!==l._state)return l._queue.push({
event:"orientation",action:function(){
l.orientation(b,c,d,p)
}
}),l;
c="number"!==typeof c?l._orientation[1]:c;
d="number"!==typeof d?l._orientation[2]:d;
if("undefined"===typeof p)if("number"===typeof b)l._orientation=[b,c,d];
else return l._orientation;
for(var m=l._getSoundIds(p),n=0;
n<m.length;
n++){
var r=l._soundById(m[n]);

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
for(var p=0;
p<d.length;
p++)if(b=this._soundById(d[p])){
var l=b._pannerAttr,l={
coneInnerAngle:"undefined"!==typeof c.coneInnerAngle?c.coneInnerAngle:l.coneInnerAngle,coneOuterAngle:"undefined"!==typeof c.coneOuterAngle?c.coneOuterAngle:l.coneOuterAngle,
coneOuterGain:"undefined"!==typeof c.coneOuterGain?c.coneOuterGain:l.coneOuterGain,distanceModel:"undefined"!==typeof c.distanceModel?c.distanceModel:l.distanceModel,maxDistance:"undefined"!==typeof c.maxDistance?c.maxDistance:l.maxDistance,panningModel:"undefined"!==typeof c.panningModel?c.panningModel:l.panningModel,refDistance:"undefined"!==typeof c.refDistance?c.refDistance:l.refDistance,rolloffFactor:"undefined"!==typeof c.rolloffFactor?c.rolloffFactor:l.rolloffFactor
},m=b._panner;
m?(m.coneInnerAngle=
l.coneInnerAngle,m.coneOuterAngle=l.coneOuterAngle,m.coneOuterGain=l.coneOuterGain,m.distanceModel=l.distanceModel,m.maxDistance=l.maxDistance,m.panningModel=l.panningModel,m.refDistance=l.refDistance,m.rolloffFactor=l.rolloffFactor):(b._pos||(b._pos=this._pos||[0,0,-0.5]),e(b,"spatial"))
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
var q=j.getContext("2d");
ig.System.SCALE.CRISP(j,q);
var G=ig.getVendorAttribute(q,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(q,"getImageDataHD");
var B=b.width/G,H=b.height/G;
j.width=Math.ceil(B);
j.height=Math.ceil(H);
q.drawImage(b,0,0,B,H);
return 1===G?q.getImageData(c,d,e,f):q.getImageDataHD(c,d,e,f)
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
var n=function(){
d[j]&&(b.requestAnimationFrame(n,f),e())
};
b.requestAnimationFrame(n,f);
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
var q=function(b){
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
}var m=this.prototype;
e=!0;

var n=new this;
e=!1;
for(var r in c)n[r]="function"==typeof c[r]&&"function"==typeof m[r]&&f.test(c[r])?function(b,c){
return function(){
var d=this.parent;
this.parent=m[b];
var e=c.apply(this,arguments);
this.parent=d;
return e
}
}(r,c[r]):c[r];
d.prototype=n;
d.prototype.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=q;
d.classId=n.classId=++j;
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
for(var j=f.getContext("2d"),q=j.getImageData(0,0,d,e),p=0;
p<e;
p++)for(var l=0;
l<d;
l++){
var m=4*(Math.floor(p/b)*this.width+Math.floor(l/b)),n=4*(p*d+l);
q.data[n]=c.data[m];
q.data[n+1]=c.data[m+1];
q.data[n+2]=c.data[m+2];
q.data[n+3]=c.data[m+3]
}j.putImageData(q,0,0);
this.data=f
},draw:function(b,c,d,e,f,j){
if(this.loaded){
var q=ig.system.scale;
f=(f?f:this.width)*q;
j=(j?j:this.height)*q;
ig.system.context.drawImage(this.data,
d?d*q:0,e?e*q:0,f,j,ig.system.getDrawPos(b),ig.system.getDrawPos(c),f,j);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,e,f,j,q){
f=f?f:e;
if(this.loaded&&!(e>this.width||f>this.height)){
var p=ig.system.scale,l=Math.floor(e*p),m=Math.floor(f*p),n=j?-1:1,r=q?-1:1;
if(j||q)ig.system.context.save(),ig.system.context.scale(n,r);
ig.system.context.drawImage(this.data,Math.floor(d*e)%this.width*p,Math.floor(d*e/this.width)*f*p,l,m,ig.system.getDrawPos(b)*n-(j?l:0),ig.system.getDrawPos(c)*r-(q?m:0),l,m);
(j||
q)&&ig.system.context.restore();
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
d&&(j.addEventListener("canplaythrough",function p(c){
j.removeEventListener("canplaythrough",p,!1);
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
ig.main=function(b,c,d,e,f,j,q){
ig.system=new ig.System(b,d,e,f,j||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
(new (q||ig.Loader)(c,ig.resources)).load()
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
},trace:function(b,c,f,j,q,p){
var l={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},m=Math.ceil(Math.max(Math.abs(f),Math.abs(j))/this.tilesize);
if(1<m)for(var n=f/m,r=j/m,s=0;
s<m&&(n||r)&&!(this._traceStep(l,
b,c,n,r,q,p,f,j,s),b=l.pos.x,c=l.pos.y,l.collision.x&&(f=n=0),l.collision.y&&(j=r=0),l.collision.slope);
s++);
else this._traceStep(l,b,c,f,j,q,p,f,j,0);
return l
},_traceStep:function(b,c,f,j,q,p,l,m,n,r){
b.pos.x+=j;
b.pos.y+=q;
var s=0;
if(j){
var F=0<j?p:0,G=0>j?this.tilesize:0,s=Math.max(Math.floor(f/this.tilesize),0),B=Math.min(Math.ceil((f+l)/this.tilesize),this.height);
j=Math.floor((b.pos.x+F)/this.tilesize);
var H=Math.floor((c+F)/this.tilesize);
if(0<r||j==H||0>H||H>=this.width)H=-1;
if(0<=j&&j<this.width)for(var I=
s;
I<B&&!(-1!=H&&(s=this.data[I][H],1<s&&s<=this.lastSlope&&this._checkTileDef(b,s,c,f,m,n,p,l,H,I)));
I++)if(s=this.data[I][j],1==s||s>this.lastSlope||1<s&&this._checkTileDef(b,s,c,f,m,n,p,l,j,I)){
if(1<s&&s<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=s;
c=b.pos.x=j*this.tilesize-F+G;
m=0;
break
}
}if(q){
F=0<q?l:0;
q=0>q?this.tilesize:0;
s=Math.max(Math.floor(b.pos.x/this.tilesize),0);
G=Math.min(Math.ceil((b.pos.x+p)/this.tilesize),this.width);
I=Math.floor((b.pos.y+F)/this.tilesize);

B=Math.floor((f+F)/this.tilesize);
if(0<r||I==B||0>B||B>=this.height)B=-1;
if(0<=I&&I<this.height)for(j=s;
j<G&&!(-1!=B&&(s=this.data[B][j],1<s&&s<=this.lastSlope&&this._checkTileDef(b,s,c,f,m,n,p,l,j,B)));
j++)if(s=this.data[I][j],1==s||s>this.lastSlope||1<s&&this._checkTileDef(b,s,c,f,m,n,p,l,j,I)){
if(1<s&&s<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=s;
b.pos.y=I*this.tilesize-F+q;
break
}
}
},_checkTileDef:function(b,c,f,j,q,p,l,m,n,r){
var s=this.tiledef[c];
if(!s)return!1;
c=(s[2]-
s[0])*this.tilesize;
var F=(s[3]-s[1])*this.tilesize,G=s[4];
l=f+q+(0>F?l:0)-(n+s[0])*this.tilesize;
m=j+p+(0<c?m:0)-(r+s[1])*this.tilesize;
if(0<c*m-F*l){
if(0>q*-F+p*c)return G;
n=Math.sqrt(c*c+F*F);
r=F/n;
n=-c/n;
var B=l*r+m*n,s=r*B,B=n*B;
if(s*s+B*B>=q*q+p*p)return G||0.5>c*(m-p)-F*(l-q);
b.pos.x=f+q-s;
b.pos.y=j+p-B;
b.collision.slope={
x:c,y:F,nx:r,ny:n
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
var f=d/this.tilesize/ig.system.scale+1,j=e/this.tilesize/ig.system.scale+1,q=b*this.chunkSize/ig.system.scale%this.tilesize,p=c*this.chunkSize/ig.system.scale%this.tilesize;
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
e++)for(var m=0;
m<j;
m++)if(e+b<this.width&&m+c<this.height){
var n=this.data[m+c][e+b];
n&&this.tiles.drawTile(e*this.tilesize-q,m*this.tilesize-p,n-1,this.tilesize)
}ig.system.context=d;
return l
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
if(this.repeat)var d=
this.width*this.tilesize*ig.system.scale,b=(b%d+d)%d,d=this.height*this.tilesize*ig.system.scale,c=(c%d+d)%d;
var d=Math.max(Math.floor(b/this.chunkSize),0),e=Math.max(Math.floor(c/this.chunkSize),0),f=Math.ceil((b+ig.system.realWidth)/this.chunkSize),j=Math.ceil((c+ig.system.realHeight)/this.chunkSize),q=this.preRenderedChunks[0].length,p=this.preRenderedChunks.length;
this.repeat||(f=Math.min(f,q),j=Math.min(j,p));
for(var l=0;
e<j;
e++){
for(var m=0,n=d;
n<f;
n++){
var r=this.preRenderedChunks[e%p][n%q],
s=-b+n*this.chunkSize-m,F=-c+e*this.chunkSize-l;
ig.system.context.drawImage(r,s,F);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle="#f0f",ig.system.context.strokeRect(s,F,this.chunkSize,this.chunkSize));
this.repeat&&r.width<this.chunkSize&&s+r.width<ig.system.realWidth&&(m+=this.chunkSize-r.width,f++)
}this.repeat&&r.height<this.chunkSize&&F+r.height<ig.system.realHeight&&(l+=this.chunkSize-r.height,j++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),
e=(this.scroll.y/this.tilesize).toInt(),f=this.scroll.x%this.tilesize,j=this.scroll.y%this.tilesize,q=-f-this.tilesize,f=ig.system.width+this.tilesize-f,p=ig.system.height+this.tilesize-j,l=-1,j=-j-this.tilesize;
j<p;
l++,j+=this.tilesize){
var m=l+e;
if(m>=this.height||0>m){
if(!this.repeat)continue;
m=(m%this.height+this.height)%this.height
}for(var n=-1,r=q;
r<f;
n++,r+=this.tilesize){
b=n+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=(b%this.width+this.width)%this.width
}if(b=this.data[m][b])(c=this.anims[b-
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

},f=Math.floor(d.pos.y/this.cellSize),j=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,q=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,p=Math.floor(d.pos.x/this.cellSize);
p<j;
p++)for(var l=f;
l<q;
l++)if(b[p])if(b[p][l]){
for(var m=b[p][l],n=0;
n<m.length;
n++)d.touches(m[n])&&!e[m[n].id]&&(e[m[n].id]=!0,ig.Entity.checkPair(d,m[n]));
m.push(d)
}else b[p][l]=[d];
else b[p]={

},b[p][l]=[d]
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
var e=b.options[d];
c.addOption(new ig.DebugOption(e.name,e.object,e.property))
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
e=!1;
for(d=1;
d<this.panelMenu.childNodes.length;
d++){
var f=this.panelMenu.childNodes[d];
if(f.textContent>c.label){
this.panelMenu.insertBefore(b,
f);
e=!0;
break
}
}e||this.panelMenu.appendChild(b)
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
j=f.getContext("2d"),q=c.tiles.width*e,p=c.tiles.height*e,l=q/c.tilesize,m=p/c.tilesize;
f.width=l;
f.height=m;
j.drawImage(c.tiles.data,0,0,q,p,0,0,l,m);
j=ig.$new("canvas");
j.width=c.width*e;
j.height=c.height*e;
m=j.getContext("2d");
ig.game.clearColor&&(m.fillStyle=ig.game.clearColor,m.fillRect(0,0,q,p));
for(p=q=0;
p<c.width;
p++)for(var n=0;
n<c.height;
n++)(q=c.data[n][p])&&m.drawImage(f,Math.floor((q-1)*e%l),Math.floor((q-1)*e/l)*e,e,e,p*e,n*e,e,e);
f=ig.$new("div");
f.className="ig_debug_map_container";

f.style.width=c.width*e+"px";
f.style.height=c.height*e+"px";
l=ig.$new("div");
l.className="ig_debug_map_screen";
l.style.width=ig.system.width/c.tilesize*e-2+"px";
l.style.height=ig.system.height/c.tilesize*e-2+"px";
this.mapScreens[d]=l;
f.appendChild(j);
f.appendChild(l);
b.container.appendChild(f)
},afterRun:function(){
for(var b=ig.system.scale,c=0;
c<this.maps.length;
c++){
var d=this.maps[c],e=this.mapScreens[c];
if(d&&e){
var f=d.scroll.x/d.tilesize,j=d.scroll.y/d.tilesize;
d.repeat&&(f%=d.width,j%=d.height);

e.style.left=f*b+"px";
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
},magnitude:function(){
return Math.sqrt(this.x*this.x+this.y*this.y)
},unitVector:function(){
var b=this.magnitude();
if(0<b)return new Vector2(this.x/b,this.y/b);
throw"Divide by 0 error in unitVector function of vector:"+
this;

},add:function(b){
return new Vector2(this.x+b.x,this.y+b.y)
},subtract:function(b){
return new Vector2(this.x-b.x,this.y-b.y)
},dotProduct:function(b){
return this.x*b.x+this.y*b.y
},multiplyByScalar:function(b){
return new Vector2(b*this.x,b*this.y)
}
})
});
ig.baked=!0;

ig.module("plugins.handlers.size-handler").requires("plugins.data.vector").defines(function(){
ig.SizeHandler=ig.Class.extend({
portraitMode:!0,desktop:{
actualSize:new Vector2(window.innerWidth,window.innerHeight),actualResolution:new Vector2(640,480)
},mobile:{
actualSize:new Vector2(window.innerWidth,window.innerHeight),actualResolution:new Vector2(480,640)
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
q=this.dynamicClickableEntityDivs[d].entity_pos_y,f=this.dynamicClickableEntityDivs[d].width,e=this.dynamicClickableEntityDivs[d].height,p=Math.floor(j*this.scaleRatioMultiplier.x)+"px",q=Math.floor(q*this.scaleRatioMultiplier.y)+"px",f=Math.floor(f*this.scaleRatioMultiplier.x)+"px",c=Math.floor(e*this.scaleRatioMultiplier.y)+"px";
else var e=ig.domHandler.getElementById("#canvas"),e=ig.domHandler.getOffsets(e),p=e.left,l=e.top,j=this.dynamicClickableEntityDivs[d].entity_pos_x,q=this.dynamicClickableEntityDivs[d].entity_pos_y,
f=this.dynamicClickableEntityDivs[d].width,e=this.dynamicClickableEntityDivs[d].height,p=Math.floor(p+j*c)+"px",q=Math.floor(l+q*c)+"px",f=Math.floor(f*c)+"px",c=Math.floor(e*c)+"px";
ig.domHandler.css(b,{
"float":"left",position:"absolute",left:p,top:q,width:f,height:c,"z-index":3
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
"object"===typeof b?
b.stop():"string"===typeof b&&this.soundList[b].stop()
},volume:function(b){
for(var c in this.soundList){
if(0>b){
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
console.log("howler",b);
for(var c in this.soundList){
if(0>b){
this.soundList[c].volume(0);
break
}isNaN(b)?this.soundList[c].volume(1):1<b?this.soundList[c].volume(1):this.soundList[c].volume(b)
}
},
getVolume:function(){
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
var q=new XMLHttpRequest;
q.open("GET",j,!0);
q.responseType="arraybuffer";
q.onload=function(){
this.webaudio.context.decodeAudioData(q.response,function(b){
this.webaudio.buffer=b;
this.webaudio.source_loop={

};
this.bgmPlaying?this.play():this.stop()
}.bind(this),function(){
console.log('Error decoding audio "'+j+'".')
})
}.bind(this);
q.send();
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
},chessSound1:{
path:"media/audio/sfx/chess-move-1"
},chessSound2:{
path:"media/audio/sfx/chess-move-2"
},chessSound3:{
path:"media/audio/sfx/chess-move-3"
},chessSound4:{
path:"media/audio/sfx/chess-move-4"
},denied:{
path:"media/audio/sfx/denied"
},
okay:{
path:"media/audio/sfx/select"
},select:{
path:"media/audio/sfx/select"
},end:{
path:"media/audio/sfx/end"
},win:{
path:"media/audio/sfx/win"
},lose:{
path:"media/audio/sfx/lost"
}
},bgm:{
background:{
path:"media/audio/bgm",startOgg:0,endOgg:15.07,startMp3:0,endMp3:15.07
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
ig.soundHandler&&ig.soundHandler.forceMuteAll()
})):(window.onfocus=function(){
ig.soundHandler&&ig.soundHandler.forceUnMuteAll()
},window.onblur=function(){
ig.soundHandler&&ig.soundHandler.forceMuteAll()
})
},initPowerButtonFix:function(){
var b=this.getHiddenProp();
b&&(b=b.replace(/[H|h]idden/,
"")+"visibilitychange",document.addEventListener(b,this.visChange));
window.addEventListener("pagehide",function(){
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
return!b?
!1:document[b]
},visChange:function(){
ig.soundHandler.isHidden()?ig.soundHandler&&ig.soundHandler.forceMuteAll():ig.soundHandler&&ig.soundHandler.forceUnMuteAll()
},saveVolume:function(){
this.sfxPlayer&&ig.game.io.storageSet("soundVolume",this.sfxPlayer.getVolume());
this.bgmPlayer&&ig.game.io.storageSet("musicVolume",this.bgmPlayer.getVolume())
},forceLoopBGM:function(){
var b;
if(!this.focusBlurMute&&this.bgmPlayer.bgmPlaying&&this.bgmPlayer){
var c=this.bgmPlayer.jukeboxPlayer;
if(c){
null!=window.mozInnerScreenX&&
/firefox/.test(navigator.userAgent.toLowerCase());
b=Boolean(window.chrome);
!window.chrome&&/safari/.test(navigator.userAgent.toLowerCase());
var d=0.1;
ig.ua.mobile&&(d=0.115,ig.ua.android&&(d=0.45,b&&(d=0.3)));
c.settings.spritemap.music&&(b=c.settings.spritemap.music.end-d,c.getCurrentTime()>=b&&(b=c.settings.spritemap.music.start,ig.ua.android?this.forcelooped||(c.play(b,!0),this.forcelooped=!0,setTimeout(function(){
ig.soundHandler.forcelooped=!1
},d)):c.setCurrentTime(b)))
}else"ImpactMusicPlayer"==
this.bgmPlayer.tagName&&(null!=window.mozInnerScreenX&&/firefox/.test(navigator.userAgent.toLowerCase()),b=Boolean(window.chrome),!window.chrome&&/safari/.test(navigator.userAgent.toLowerCase()),d=0.1,ig.ua.mobile&&(d=0.115,ig.ua.android&&(d=0.45,b&&(d=0.3))),c=0,"mp3"==ig.soundManager.format.ext&&(c=0.05),ig.music.currentTrack&&(b=ig.music.currentTrack.duration-d,ig.music.currentTrack.currentTime>=b&&(ig.ua.android?this.forcelooped||(ig.music.currentTrack.pause(),ig.music.currentTrack.currentTime=
c,ig.music.currentTrack.play(),this.forcelooped=!0,setTimeout(function(){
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
for(var j=b[f],q="undefined"!=typeof j.identifier?j.identifier:"undefined"!=typeof j.pointerId?j.pointerId:1,p=(j.clientX-e.left)/c,j=(j.clientY-e.top)/d,l=0;
l<this.touches.length;
++l)this.touches[l].identifier==q&&this.touches.splice(l,1);
this.touches.push({
x:p,y:j,identifier:q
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
var q=(b.clientY-e.top)/d;
this.touches[j].x=(b.clientX-e.left)/c;
this.touches[j].y=q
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
splashDesktop:new ig.Image("media/graphics/splash/desktop/cover.jpg"),splashMobile:new ig.Image("media/graphics/splash/mobile/cover.jpg"),loadOut:new ig.Image("media/graphics/game/loading-out.png"),loadIn:new ig.Image("media/graphics/game/loading-in.png"),init:function(b,c){
this.parent(b,c);
ig.apiHandler.run("MJSPreroll")
},end:function(){
this.parent();
if(ig.ua.mobile){
var b=
ig.domHandler.getElementById("#play");
ig.domHandler.show(b)
}ig.system.setGame(MyGame)
},setupCustomAnimation:function(){
this.customAnim=new ig.Animation(this.customAnim,0.05,[0,1,2,3,4,5]);
this.customAnim.currentFrame=0;
ig.loadingScreen=this;
ig.loadingScreen.animationTimer=window.setInterval("ig.loadingScreen.animate()",100)
},animate:function(){
this.customAnim.currentFrame<this.customAnim.sequence.length?this.customAnim.currentFrame++:this.customAnim.currentFrame=0;
this.customAnim.gotoFrame(this.customAnim.currentFrame)
},
draw:function(){
this._drawStatus+=(this.status-this._drawStatus)/5;
ig.system.context.fillStyle="#000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
var b=ig.system.scale,c,d,e,f;
ig.ua.mobile?(c=256,d=12,e=0.5*ig.system.width-c/2,f=550,this.splashMobile.draw(0,0)):(c=256,d=12,e=0.5*ig.system.width-c/2,f=420,this.splashDesktop.draw(0,0));
ig.system.context.fillStyle="#fff";
this.loadOut.draw(e*b,f*b,0,0,c*b,d*b);
ig.system.context.fillStyle="#A00A2D";
this.loadIn.draw(e*b+3,f*b+3,0,0,
253*b*this._drawStatus,6.5*b);
ig.system.context.fillStyle="#ffffff";
ig.system.context.font="16px Arial";
ig.system.context.measureText(_STRINGS.Splash.Loading);
ig.system.context.font="10pt elliotsans";
ig.system.context.fillText("",0,0)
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

},q={

},p=0,l=!1,m=!1,n=!1;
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
n=b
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
m=!0;
l=new ig.Timer;
for(var d in c)this.initEnd(d,c,j);
for(d in j)this.initStart(d,j,b,f),this.initDelta(d,q,b,j)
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
if(!m)return!1;
if(this.delay){
if(l.delta()<this.delay)return;
this.delay=0;
l.reset()
}if(this.paused||this.complete)return!1;
var c=(l.delta()+p)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in q)this.propUpdate(property,b,f,q,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
n&&n.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in f)this.propSet(property,f,b);
p=0;
l.reset();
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
for(property in j)this.initDelta(property,q,b,j);
p=0;
l.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
p+=l.delta()
};
this.resume=function(){
this.paused=
!1;
l.reset()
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
var j=window.innerHeight/mobileHeight,q=window.innerWidth/
mobileWidth;
f.css("left",this.pos.x*q);
f.css("top",this.pos.y*j);
f.css("width",this.size.x*q);
f.css("height",this.size.y*j)
}else j=w/2-destW/2,q=h/2-destH/2,console.log(j,q),f.css("left",j+this.pos.x*multiplier),f.css("top",q+this.pos.y*multiplier),f.css("width",this.size.x*multiplier),f.css("height",this.size.y*multiplier);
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

},
clicking:function(){

},released:function(){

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
var q=Math.floor(this.pos.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px",p=Math.floor(this.size.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px";
d=Math.floor(this.size.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px"
}else e=ig.domHandler.getElementById("#canvas"),e=ig.domHandler.getOffsets(e),q=e.top,e=Math.floor(e.left+this.pos.x*d)+"px",q=Math.floor(q+this.pos.y*d)+"px",p=Math.floor(this.size.x*
d)+"px",d=Math.floor(this.size.y*d)+"px";
ig.domHandler.css(f,{
"float":"left",position:"absolute",left:e,top:q,width:p,height:d,"z-index":3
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
type:ig.Entity.TYPE.A,gravityFactor:0,logo:new ig.AnimationSheet("media/graphics/game/button.png",130,47),size:{
x:130,y:47
},zIndex:750,clickableLayer:null,link:null,newWindow:!1,div_layer_name:"more-games",name:"moregames",init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.div_layer_name=d.div_layer_name?
d.div_layer_name:"more-games",_SETTINGS.MoreGames.Enabled?(this.anims.idle=new ig.Animation(this.logo,0,[0],!0),this.currentAnim=this.anims.idle,_SETTINGS.MoreGames.Link&&(this.link=_SETTINGS.MoreGames.Link),_SETTINGS.MoreGames.NewWindow&&(this.newWindow=_SETTINGS.MoreGames.NewWindow),this.clickableLayer=new ClickableDivLayer(this)):this.kill())
},show:function(){
var b=ig.domHandler.getElementById("#"+this.div_layer_name);
ig.domHandler.show(b)
},hide:function(){
var b=ig.domHandler.getElementById("#"+
this.div_layer_name);
ig.domHandler.hide(b)
},clicked:function(){

},clicking:function(){

},released:function(){

},draw:function(){
this.parent();
ig.system.context.font="13pt elliotsans";
ig.system.context.fillStyle="#ffffff";
ig.system.context.textAlign="center";
ig.system.context.fillText("More Games",this.pos.x+this.size.x/2,this.pos.y+30)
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

ig.module("game.entities.opening-kitty").requires("impact.entity","plugins.impact-storage").defines(function(){
EntityOpeningKitty=ig.Entity.extend({
size:{
x:48,y:48
},kittyAnim:-1,kittyImage:new ig.Image("media/graphics/opening/kitty.png"),kittyTitleImage:new ig.Image("media/graphics/opening/kittytitle.png"),soundKey:"kittyopeningSound",init:function(b,c,d){
this.parent(b,c,d);
this.storage=new ig.Storage;
try{
var e=this.storage.get("casual-chess-SOUND");
"UNMUTED"==e?(ig.soundHandler.unmuteAll(!0),this.mutetest=
!1):(ig.soundHandler.muteAll(!0),this.mutetest=!0)
}catch(f){
e=ig.global.setSound,"UNMUTED"==e?(ig.soundHandler.unmuteAll(!0),this.mutetest=!1):(ig.soundHandler.muteAll(!0),this.mutetest=!0)
}
},ready:function(){
if(!ig.wm)if(_SETTINGS.DeveloperBranding.Splash.Enabled){
this.initTimer=new ig.Timer(0.1);
try{
ig.soundHandler.sfxPlayer.play(this.soundKey)
}catch(b){
console.log(b)
}
}else ig.game.director.nextLevel(),ig.system.context.globalAlpha=1,this.kill()
},update:function(){
this.parent();
this.updateKittyOpening()
},
draw:function(){
this.parent();
ig.global.wm||(this.nextLevelTimer&&0>this.nextLevelTimer.delta()&&(ig.system.context.globalAlpha=-this.nextLevelTimer.delta()),this.drawKittyOpening())
},updateKittyOpening:function(){
this.initTimer&&0<this.initTimer.delta()&&(this.initTimer=null,this.kittyTimer=new ig.Timer(0.15));
this.kittyTimer&&0<this.kittyTimer.delta()&&(7>this.kittyAnim?(this.kittyAnim++,this.kittyTimer.reset()):(this.kittyTimer=null,this.nextLevelTimer=new ig.Timer(2)));
this.nextLevelTimer&&0<
this.nextLevelTimer.delta()&&(this.nextLevelTimer=null,ig.game.director.nextLevel(),ig.system.context.globalAlpha=1)
},drawKittyOpening:function(){
var b=ig.system.context.createLinearGradient(0,0,0,ig.system.height);
b.addColorStop(0,"#ffed94");
b.addColorStop(1,"#ffcd85");
ig.system.context.fillStyle=b;
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
0<=this.kittyAnim&&(this.kittyImage.drawTile(ig.system.width/2-this.kittyImage.width/8,ig.system.height/2-this.kittyImage.height/4,this.kittyAnim,
218,325),this.kittyTitleImage.drawTile(ig.system.width/2-this.kittyTitleImage.width/2,ig.system.height/2+this.kittyImage.height/4+10,this.kittyAnim,380,37));
ig.system.context.globalAlpha=1
}
})
});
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
var j=w/2-destW/2,q=h/
2-destH/2;
w==mobileWidth?($("#"+f.id).css("left",this.pos.x),$("#"+f.id).css("top",this.pos.y)):($("#"+f.id).css("left",j+this.pos.x*multiplier),$("#"+f.id).css("top",q+this.pos.y*multiplier));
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

ig.module("game.entities.central").requires("impact.entity","game.entities.pointer","game.entities.buttons.button-more-games","game.entities.buttons.button-branding-logo").defines(function(){
EntityCentral=ig.Entity.extend({
size:{
x:10,y:10
},init:function(b,c,d){
this.parent(b,c,d);
ig.ua.mobile?(b=299,c=362,d=425):(b=217,c=280,d=343);
try{
_SETTINGS.MoreGames.Enabled&&ig.game.spawnEntity(EntityButtonMoreGames,ig.system.width/2-65,d,{
div_layer_name:"layer_moregames_mainmenu"
}),_SETTINGS.Branding.Logo.Enabled&&
(this.brandingLogo=ig.game.spawnEntity(EntityButtonBrandingLogo,489.6,422.4,{
div_layer_name:"layer_mainmenu"
})),ig.game.spawnEntity(EntityButtonStart,ig.system.width/2-65,b,{

}),ig.game.spawnEntity(EntityButtonOption,ig.system.width/2-65,c,{

})
}catch(e){
console.log(e)
}
},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
null==this.pointer&&ig.game.spawnEntity(EntityPointer,0,0)
},update:function(){
this.parent()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.central-option").requires("impact.entity","game.entities.pointer").defines(function(){
EntityCentralOption=ig.Entity.extend({
size:{
x:10,y:10
},init:function(b,c,d){
this.parent(b,c,d);
ig.ua.mobile?(b=350,c=180,d=453):(b=300,c=80,d=393);
try{
ig.game.spawnEntity(EntityButtonOkay,ig.system.width/2-65,d,{

}),ig.game.spawnEntity(EntityOptionSwitch,ig.system.width/2-24,c,{

}),ig.game.spawnEntity(EntityOptionLevel,ig.system.width/2-114.5,b,{

})
}catch(e){
console.log(e)
}
},ready:function(){
this.pointer=
ig.game.getEntitiesByType(EntityPointer)[0];
null==this.pointer&&ig.game.spawnEntity(EntityPointer,0,0)
},update:function(){
this.parent()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.central-theme").requires("impact.entity","game.entities.pointer").defines(function(){
EntityCentralTheme=ig.Entity.extend({
size:{
x:10,y:10
},init:function(b,c,d){
this.parent(b,c,d);
ig.ua.mobile?(c=140,b=483):(c=80,b=393);
try{
ig.game.spawnEntity(EntityButtonOkay,ig.system.width/2-65,b,{
name:"okaytheme"
}),ig.game.spawnEntity(EntityTheme,ig.system.width/2-146,c,{

})
}catch(e){
console.log(e)
}
},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
null==this.pointer&&
ig.game.spawnEntity(EntityPointer,0,0)
},update:function(){
this.parent()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-start").requires("game.entities.buttons.button").defines(function(){
EntityButtonStart=EntityButton.extend({
type:ig.Entity.TYPE.A,gravityFactor:0,animSheet:new ig.AnimationSheet("media/graphics/game/button.png",130,47),zIndex:10004,size:{
x:130,y:47
},mutetest:!1,name:"start",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("unmute",1,[0])
},update:function(){
this.parent()
},draw:function(){
var b="exit"==this.name?_STRINGS.Game.MainMenu:"replay"==this.name?_STRINGS.Game.Replay:
_STRINGS.Game.Start;
this.parent();
ig.system.context.font="14pt elliotsans";
ig.system.context.fillStyle="#ffffff";
ig.system.context.textAlign="center";
ig.system.context.fillText(b,this.pos.x+this.size.x/2,this.pos.y+30)
},released:function(){
ig.ua.mobile?ig.game.director.jumpTo(LevelThemeMobile):"exit"==this.name?ig.game.director.jumpTo(LevelTestDesktop):ig.game.director.jumpTo(LevelThemeDesktop);
ig.soundHandler.sfxPlayer.play("okay")
},clicking:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-option").requires("game.entities.buttons.button").defines(function(){
EntityButtonOption=EntityButton.extend({
type:ig.Entity.TYPE.A,gravityFactor:0,animSheet:new ig.AnimationSheet("media/graphics/game/button.png",130,47),zIndex:10004,size:{
x:130,y:47
},mutetest:!1,name:"option",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("unmute",1,[0])
},update:function(){
this.parent()
},draw:function(){
this.parent();
var b=_STRINGS.Game.Options;
ig.system.context.font=
"14pt elliotsans";
ig.system.context.fillStyle="#ffffff";
ig.system.context.textAlign="center";
ig.system.context.fillText(b,this.pos.x+this.size.x/2,this.pos.y+30)
},released:function(){
ig.soundHandler.sfxPlayer.play("okay");
ig.ua.mobile?ig.game.director.jumpTo(LevelOptionMobile):ig.game.director.jumpTo(LevelOptionDesktop)
},clicking:function(){

},clicked:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-okay").requires("game.entities.buttons.button").defines(function(){
EntityButtonOkay=EntityButton.extend({
type:ig.Entity.TYPE.A,gravityFactor:0,animSheet:new ig.AnimationSheet("media/graphics/game/button.png",130,47),zIndex:10001,size:{
x:130,y:47
},mutetest:!1,name:"okay",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
},update:function(){
this.parent()
},draw:function(){
this.parent();
var b=_STRINGS.Game.OK;
ig.system.context.font="13pt elliotsans";

ig.system.context.fillStyle="#ffffff";
ig.system.context.textAlign="center";
ig.system.context.fillText(b,this.pos.x+this.size.x/2,this.pos.y+30)
},released:function(){
"okay"==this.name?(ig.ua.mobile?ig.game.director.jumpTo(LevelTestMobile):ig.game.director.jumpTo(LevelTestDesktop),ig.soundHandler.sfxPlayer.play("okay")):"okaytheme"==this.name&&(ig.ua.mobile?ig.game.director.jumpTo(LevelIngameMobile):ig.game.director.jumpTo(LevelIngameDesktop),ig.soundHandler.sfxPlayer.play("okay"))
},clicking:function(){

},
clicked:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-exit").requires("game.entities.buttons.button").defines(function(){
EntityButtonExit=EntityButton.extend({
type:ig.Entity.TYPE.A,gravityFactor:0,animSheet:new ig.AnimationSheet("media/graphics/game/ingame/door.png",25,26),zIndex:10001,size:{
x:25,y:26
},mutetest:!1,name:"exit",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
},update:function(){
this.parent()
},draw:function(){
this.parent()
},released:function(){
ig.global.isEnableButton&&(ig.ua.mobile?
ig.game.director.jumpTo(LevelTestMobile):ig.game.director.jumpTo(LevelTestDesktop),ig.soundHandler.sfxPlayer.play("denied"))
},clicking:function(){

},clicked:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.ingame.pop-check").requires("impact.entity","plugins.impact-storage","game.entities.pointer").defines(function(){
EntityPopCheck=ig.Entity.extend({
size:{
x:191,y:84
},animSheet:new ig.AnimationSheet("media/graphics/game/ingame/check-pop.png",191,84),zIndex:10022,type:ig.Entity.TYPE.A,alpha:1,init:function(b,c,d){
this.parent(b,c,d);
this.storage=new ig.Storage;
ig.global.isEnableButton=!1;
this.addAnim("idle",1,[0]);
b=this.tween({
pos:{
y:0.45*ig.system.height-0.5*this.size.y
}
},1.5,
{
easing:ig.Tween.Easing.Bounce.EaseOut
});
c=this.tween({
pos:{
y:2*ig.system.height-0.5*this.size.y
}
},1,{
delay:1.5,easing:ig.Tween.Easing.Bounce.EaseOut,onComplete:function(){
var b=ig.game.chess.turn();
try{
localStorage.local_storage_test=!0,this.storage.get("casual-chess-turnPlayer")
}catch(c){

}"draw"==this.winner?ig.game.spawnEntity(EntityPopGameOver,ig.system.width/2,ig.system.height/2,{
winner:"draw"
}):"b"==b?ig.game.spawnEntity(EntityPopGameOver,ig.system.width/2,ig.system.height/2,{
winner:"w"
}):"w"==
b&&ig.game.spawnEntity(EntityPopGameOver,ig.system.width/2,ig.system.height/2,{
winner:"b"
});
this.kill()
}.bind(this)
});
b.chain(c);
b.start()
},update:function(){
this.parent()
},draw:function(){
this.parent();
ig.system.context.font="16pt elliotsans";
ig.system.context.fillStyle="rgba(255, 255, 255,1)";
ig.system.context.textAlign="center";
"draw"==this.winner?ig.system.context.fillText("Draw",this.pos.x+this.size.x/2,this.pos.y+this.size.y/1.75):ig.system.context.fillText("Checkmate",this.pos.x+this.size.x/
2,this.pos.y+this.size.y/1.75)
}
})
});
ig.baked=!0;

ig.module("game.entities.theme.theme").requires("impact.entity","game.entities.pointer").defines(function(){
EntityTheme=ig.Entity.extend({
size:{
x:292,y:297
},zIndex:10001,type:ig.Entity.TYPE.A,gravityFactor:0,greenImage:new ig.Image("media/graphics/game/theme/green.png"),paperImage:new ig.Image("media/graphics/game/theme/paper.png"),woodImage:new ig.Image("media/graphics/game/theme/wood.png"),arrowImage:new ig.Image("media/graphics/game/theme/arrow.png"),select:1,arrowPos:0,init:function(b,c,d){
this.parent(b,
c,d);
ig.global.themeSelect="greenIngame"
},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
null==this.pointer&&ig.game.spawnEntity(EntityPointer,0,0)
},clicked:function(){
this.pointer.pos.y>this.pos.y+206?(this.select=3,ig.global.themeSelect="woodIngame",ig.soundHandler.sfxPlayer.play("select")):this.pointer.pos.y>this.pos.y+103&&this.pointer.pos.y<this.pos.y+194?(this.select=2,ig.global.themeSelect="paperIngame",ig.soundHandler.sfxPlayer.play("select")):this.pointer.pos.y<
this.pos.y+91&&(this.select=1,ig.global.themeSelect="greenIngame",ig.soundHandler.sfxPlayer.play("select"))
},update:function(){
this.parent()
},draw:function(){
this.parent();
ig.system.context.font="20pt elliotsans";
ig.system.context.fillStyle="#ffffff";
ig.system.context.textAlign="center";
ig.ua.mobile?ig.system.context.fillText("Select Theme",this.pos.x+this.size.x/2,this.pos.y-50):ig.system.context.fillText("Select Theme",this.pos.x+this.size.x/2,this.pos.y-15);
this.greenImage.draw(this.pos.x,this.pos.y);

this.paperImage.draw(this.pos.x,this.pos.y+103);
this.woodImage.draw(this.pos.x,this.pos.y+206);
switch(this.select){
case 1:this.arrowPos=this.pos.y+32.5;
break;
case 2:this.arrowPos=this.pos.y+103+32.5;
break;
case 3:this.arrowPos=this.pos.y+206+32.5;
break;
default:this.arrowPos=this.pos.y+32.5
}this.arrowImage.draw(this.pos.x-25,this.arrowPos)
}
})
});
ig.baked=!0;

ig.module("game.entities.option.option-switch").requires("impact.entity","plugins.impact-storage").defines(function(){
EntityOptionSwitch=ig.Entity.extend({
type:ig.Entity.TYPE.A,gravityFactor:0,animSheet:new ig.AnimationSheet("media/graphics/game/options/switch.png",48,27),blackImage:new ig.Image("media/graphics/game/options/black.png"),whiteImage:new ig.Image("media/graphics/game/options/white.png"),zIndex:10001,size:{
x:48,y:27
},name:"option-switch",NoteXPos:80,isTurn:null,init:function(b,c,d){
this.parent(b,
c,d);
this.storage=new ig.Storage;
this.addAnim("idle",1,[0]);
if(!ig.global.wm){
try{
localStorage.local_storage_test=!0,this.isTurn=this.storage.get("casual-chess-turnPlayer")
}catch(e){
this.isTurn=ig.global.turnPlayer
}this.NoteXPos=this.isTurn?-80:80
}
},update:function(){
this.parent()
},draw:function(){
this.parent();
this.blackImage.draw(this.pos.x-this.NoteXPos,this.pos.y-20);
this.whiteImage.draw(this.pos.x+this.NoteXPos,this.pos.y-20);
ig.system.context.font="14pt elliotsans";
ig.system.context.fillStyle=
"#ffffff";
ig.system.context.textAlign="center";
ig.system.context.fillText("Player",this.pos.x-60,this.pos.y+65);
ig.system.context.fillText("Computer",this.pos.x+100,this.pos.y+65);
ig.ua.mobile?(ig.system.context.font="8pt elliotsans",ig.system.context.fillText("switch",this.pos.x+this.size.x/2,this.pos.y+38)):(ig.system.context.font="8pt elliotsans",ig.system.context.fillText("switch",this.pos.x+this.size.x/2,this.pos.y+38),ig.system.context.font="16pt elliotsans",ig.system.context.textAlign="left",
ig.system.context.fillText("Switch color : ",20,this.pos.y+35))
},clicked:function(){
if(this.isTurn){
ig.game.chess.turn();
try{
localStorage.local_storage_test=!0,this.storage.set("casual-chess-turnPlayer",!1),this.isTurn=this.storage.get("casual-chess-turnPlayer")
}catch(b){
ig.global.turnPlayer=!1,this.isTurn=ig.global.turnPlayer
}this.NoteXPos=80
}else{
ig.game.chess.turn();
try{
localStorage.local_storage_test=!0,this.storage.set("casual-chess-turnPlayer",!0),this.isTurn=this.storage.get("casual-chess-turnPlayer")
}catch(c){
ig.global.turnPlayer=
!0,this.isTurn=ig.global.turnPlayer
}this.NoteXPos=-80
}ig.soundHandler.sfxPlayer.play("select")
},clicking:function(){

},released:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.option.option-level").requires("impact.entity","game.entities.central-option","plugins.impact-storage").defines(function(){
EntityOptionLevel=ig.Entity.extend({
type:ig.Entity.TYPE.A,gravityFactor:0,animSheet:new ig.AnimationSheet("media/graphics/game/options/bar.png",229,5),sliderImage:new ig.Image("media/graphics/game/options/slider.png"),zIndex:10001,size:{
x:229,y:20
},name:"option-level",sliderPos:0,difficulty:null,init:function(b,c,d){
this.parent(b,c,d);
this.storage=new ig.Storage;

this.sliderPos=this.pos.x;
try{
localStorage.local_storage_test=!0,this.difficulty=this.storage.get("casual-chess-difficulty"),console.log(this.difficulty)
}catch(e){
this.difficulty=ig.global.difficulty
}this.addAnim("idle",1,[0]);
"easy"==this.difficulty?this.sliderPos=this.pos.x:"hard"==this.difficulty?this.sliderPos=this.pos.x+this.size.x-20:"normal"==this.difficulty&&(this.sliderPos=this.pos.x+this.size.x/2.1)
},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
null==this.pointer&&
ig.game.spawnEntity(EntityPointer,0,0)
},update:function(){
this.parent();
try{
localStorage.local_storage_test=!0;
var b=this.storage.get("casual-chess-difficulty");
this.difficulty!=b&&(this.difficulty=b,ig.soundHandler.sfxPlayer.play("select"))
}catch(c){
this.difficulty!=ig.global.difficulty&&(this.difficulty=ig.global.difficulty,ig.soundHandler.sfxPlayer.play("select"))
}
},draw:function(){
this.parent();
this.sliderImage.draw(this.sliderPos-5,this.pos.y-15);
ig.system.context.font="14pt elliotsans";
ig.system.context.fillStyle=
"#ffffff";
ig.system.context.textAlign="center";
ig.system.context.fillText("Easy",this.pos.x+10,this.pos.y-30);
ig.system.context.fillText("Hard",this.pos.x+this.size.x-5,this.pos.y-30);
ig.system.context.fillText("Normal",this.pos.x+this.size.x/1.9,this.pos.y-30);
ig.ua.mobile||(ig.system.context.font="16pt elliotsans",ig.system.context.textAlign="left",ig.system.context.fillText("Difficulty : ",20,this.pos.y-10))
},clicked:function(){

},clicking:function(){
if(this.pointer.pos.x>this.pos.x&&this.pointer.pos.x<
this.pos.x+this.size.x)if(this.pointer.pos.x<this.pos.x+this.size.x/4){
this.sliderPos=this.pos.x;
try{
localStorage.local_storage_test=!0,this.storage.set("casual-chess-difficulty","easy")
}catch(b){
ig.global.difficulty="easy"
}
}else if(this.pointer.pos.x>this.pos.x+this.size.x-this.size.x/6){
this.sliderPos=this.pos.x+this.size.x-20;
try{
localStorage.local_storage_test=!0,this.storage.set("casual-chess-difficulty","hard")
}catch(c){
ig.global.difficulty="normal"
}
}else{
this.sliderPos=this.pos.x+this.size.x/
2.1;
try{
localStorage.local_storage_test=!0,this.storage.set("casual-chess-difficulty","normal")
}catch(d){
ig.global.difficulty="hard"
}
}
},released:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.option.option-showtimer").requires("impact.entity").defines(function(){
EntityOptionShowtimer=ig.Entity.extend({
type:ig.Entity.TYPE.A,gravityFactor:0,animSheet:new ig.AnimationSheet("media/graphics/game/options/toggle.png",49,23),zIndex:10001,size:{
x:49,y:23
},toggletest:!1,name:"option-switch",NoteXPos:80,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("show",1,[0]);
this.addAnim("hide",1,[1])
},update:function(){
this.parent();
this.currentAnim=this.toggletest?this.anims.hide:
this.anims.show
},draw:function(){
this.parent();
ig.system.context.font="14pt elliotsans";
ig.system.context.fillStyle="#ffffff";
ig.system.context.textAlign="center";
ig.system.context.fillText("Show Timer",this.pos.x-95,this.pos.y+18)
},clicked:function(){
this.toggletest=this.toggletest?!1:!0
},clicking:function(){

},released:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.ingame.board").requires("impact.entity","plugins.impact-storage").defines(function(){
EntityBoard=ig.Entity.extend({
animUnturn:new ig.AnimationSheet("media/graphics/game/ingame/board-sheet.png",433,433),animTurn:new ig.AnimationSheet("media/graphics/game/ingame/board-sheet2.png",433,433),size:{
x:433,y:433
},offset:{
x:8,y:8
},zIndex:9E3,type:ig.Entity.TYPE.A,gravityFactor:0,localhistory:[],not:"a8 b8 c8 d8 e8 f8 g8 h8 a7 b7 c7 d7 e7 f7 g7 h7 a6 b6 c6 d6 e6 f6 g6 h6 a5 b5 c5 d5 e5 f5 g5 h5 a4 b4 c4 d4 e4 f4 g4 h4 a3 b3 c3 d3 e3 f3 g3 h3 a2 b2 c2 d2 e2 f2 g2 h2 a1 b1 c1 d1 e1 f1 g1 h1".split(" "),
row:"a1 a2 a3 a4 a5 a6 a7 a8".split(" "),column:"h1 g1 f1 e1 d1 c1 b1 a1".split(" "),acnPos:{
a8:{
x:0,y:-2
},b8:{
x:51,y:-2
},c8:{
x:102,y:-2
},d8:{
x:153,y:-2
},e8:{
x:205,y:-2
},f8:{
x:256,y:-2
},g8:{
x:307,y:-2
},h8:{
x:358,y:-2
},a7:{
x:0,y:49
},b7:{
x:51,y:49
},c7:{
x:102,y:49
},d7:{
x:153,y:49
},e7:{
x:205,y:49
},f7:{
x:256,y:49
},g7:{
x:307,y:49
},h7:{
x:358,y:49
},a6:{
x:0,y:101
},b6:{
x:51,y:101
},c6:{
x:102,y:101
},d6:{
x:153,y:101
},e6:{
x:205,y:101
},f6:{
x:256,y:101
},g6:{
x:307,y:101
},h6:{
x:358,y:101
},a5:{
x:0,y:152
},b5:{
x:51,y:152
},
c5:{
x:102,y:152
},d5:{
x:153,y:152
},e5:{
x:205,y:152
},f5:{
x:256,y:152
},g5:{
x:307,y:152
},h5:{
x:358,y:152
},a4:{
x:0,y:203
},b4:{
x:51,y:203
},c4:{
x:102,y:203
},d4:{
x:153,y:203
},e4:{
x:205,y:203
},f4:{
x:256,y:203
},g4:{
x:307,y:203
},h4:{
x:358,y:203
},a3:{
x:0,y:254
},b3:{
x:51,y:254
},c3:{
x:102,y:254
},d3:{
x:153,y:254
},e3:{
x:205,y:254
},f3:{
x:256,y:254
},g3:{
x:307,y:254
},h3:{
x:358,y:254
},a2:{
x:0,y:306
},b2:{
x:51,y:306
},c2:{
x:102,y:306
},d2:{
x:153,y:306
},e2:{
x:205,y:306
},f2:{
x:256,y:306
},g2:{
x:307,y:306
},h2:{
x:358,y:306
},
a1:{
x:0,y:357
},b1:{
x:51,y:357
},c1:{
x:102,y:357
},d1:{
x:153,y:357
},e1:{
x:205,y:357
},f1:{
x:256,y:357
},g1:{
x:307,y:357
},h1:{
x:358,y:357
}
},moveArray:[],aiMove:!1,kingBlack:new ig.Image("media/graphics/game/ingame/pieces/kBlack.png"),queenBlack:new ig.Image("media/graphics/game/ingame/pieces/qBlack.png"),knightBlack:new ig.Image("media/graphics/game/ingame/pieces/nBlack.png"),pawnBlack:new ig.Image("media/graphics/game/ingame/pieces/pBlack.png"),bishopBlack:new ig.Image("media/graphics/game/ingame/pieces/bBlack.png"),
rookBlack:new ig.Image("media/graphics/game/ingame/pieces/rBlack.png"),kingWhite:new ig.Image("media/graphics/game/ingame/pieces/kWhite.png"),queenWhite:new ig.Image("media/graphics/game/ingame/pieces/qWhite.png"),knightWhite:new ig.Image("media/graphics/game/ingame/pieces/nWhite.png"),pawnWhite:new ig.Image("media/graphics/game/ingame/pieces/pWhite.png"),bishopWhite:new ig.Image("media/graphics/game/ingame/pieces/bWhite.png"),rookWhite:new ig.Image("media/graphics/game/ingame/pieces/rWhite.png"),
square:new ig.Image("media/graphics/game/ingame/square.png"),searchTimeLimit:0,init:function(b,c,d){
this.parent(b,c,d);
this.storage=new ig.Storage;
try{
localStorage.local_storage_test=!0;
var e=this.storage.get("casual-chess-turnPlayer")
}catch(f){
e=ig.global.turnPlayer
}this.animSheet=e?this.animUnturn:this.animTurn;
this.addAnim("green",1,[0]);
this.addAnim("paper",1,[1]);
this.addAnim("wood",1,[2]);
ig.global.ChessHistory=[];
ig.global.ShowPiecePlayer=[];
ig.global.ShowPieceComputer=[];
switch(ig.global.themeSelect){
case "greenIngame":this.currentAnim=
this.anims.green;
break;
case "paperIngame":this.currentAnim=this.anims.paper;
break;
case "woodIngame":this.currentAnim=this.anims.wood;
break;
default:this.currentAnim=this.anims.green
}ig.game.chess.reset();
ig.global.forwardArray=[];
ig.game.getSplitFen();
this.miniTimer=new ig.Timer(0.2);
this.resetBoard()
},resetBoard:function(){
ig.global.isEnableButton=!0;
try{
localStorage.local_storage_test=!0;
var b=this.storage.get("casual-chess-turnPlayer")
}catch(c){
b=ig.global.turnPlayer
}b||(ig.game.chess.load("rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"),
this.acnPos={
h1:{
x:1,y:-1
},g1:{
x:52,y:-1
},f1:{
x:103,y:-1
},e1:{
x:154,y:-1
},d1:{
x:205,y:-1
},c1:{
x:256,y:-1
},b1:{
x:307,y:-1
},a1:{
x:358,y:-1
},h2:{
x:1,y:50
},g2:{
x:52,y:50
},f2:{
x:103,y:50
},e2:{
x:154,y:50
},d2:{
x:205,y:50
},c2:{
x:256,y:50
},b2:{
x:307,y:50
},a2:{
x:358,y:50
},h3:{
x:1,y:101
},g3:{
x:52,y:101
},f3:{
x:103,y:101
},e3:{
x:154,y:101
},d3:{
x:205,y:101
},c3:{
x:256,y:101
},b3:{
x:307,y:101
},a3:{
x:358,y:101
},h4:{
x:1,y:152
},g4:{
x:52,y:152
},f4:{
x:103,y:152
},e4:{
x:154,y:152
},d4:{
x:205,y:152
},c4:{
x:256,y:152
},b4:{
x:307,
y:152
},a4:{
x:358,y:152
},h5:{
x:1,y:203
},g5:{
x:52,y:203
},f5:{
x:103,y:203
},e5:{
x:154,y:203
},d5:{
x:205,y:203
},c5:{
x:256,y:203
},b5:{
x:307,y:203
},a5:{
x:358,y:203
},h6:{
x:1,y:254
},g6:{
x:52,y:254
},f6:{
x:103,y:254
},e6:{
x:154,y:254
},d6:{
x:205,y:254
},c6:{
x:256,y:254
},b6:{
x:307,y:254
},a6:{
x:358,y:254
},h7:{
x:1,y:305
},g7:{
x:52,y:305
},f7:{
x:103,y:305
},e7:{
x:154,y:305
},d7:{
x:205,y:305
},c7:{
x:256,y:305
},b7:{
x:307,y:305
},a7:{
x:358,y:305
},h8:{
x:1,y:356
},g8:{
x:52,y:356
},f8:{
x:103,y:356
},e8:{
x:154,y:356
},d8:{
x:205,y:356
},
c8:{
x:256,y:356
},b8:{
x:307,y:356
},a8:{
x:358,y:356
}
},this.not="h1 g1 f1 e1 d1 c1 b1 a1 h2 g2 f2 e2 d2 c2 b2 a2 h3 g3 f3 e3 d3 c3 b3 a3 h4 g4 f4 e4 d4 c4 b4 a4 h5 g5 f5 e5 d5 c5 b5 a5 h6 g6 f6 e6 d6 c6 b6 a6 h7 g7 f7 e7 d7 c7 b7 a7 h8 g8 f8 e8 d8 c8 b8 a8".split(" "),this.row="h8 h7 h6 h5 h4 h3 h2 h1".split(" "),this.column="a8 b8 c8 d8 e8 f8 g8 h8".split(" "),ig.game.getSplitFen(),this.setAIFirst())
},setAIFirst:function(){
this.aiMove=!0;
this.miniTimer.reset();
ig.game.getSplitFen();
this.moveArray=[]
},
released:function(){
if(ig.global.isEnableButton){
ig.global.clearHint=!0;
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
var b=this.checkPosition(this.pointer.pos);
if(0==this.moveArray.length)ig.game.chess.get(b)&&this.moveArray.push(b);
else{
this.moveArray.length=1;
if(null!=ig.game.chess.get(b)){
var c=ig.game.chess.get(this.moveArray[0]).color,d=ig.game.chess.get(b).color;
if(c==d){
this.moveArray[0]=b;
return
}
}this.moveArray[0]==b?this.moveArray.pop():this.moveArray.push(b);
b=ig.game.chess.move({
from:this.moveArray[0],
to:this.moveArray[1]
});
if(null==b){
if(ig.game.chess.get(this.moveArray[0]))var e=ig.game.chess.get(this.moveArray[0]).type;
c=!1;
switch(this.moveArray[1]){
case "a8":case "b8":case "c8":case "d8":case "e8":case "f8":case "g8":case "h8":"7"==this.moveArray[0][1]&&(c=!0);
break;
case "a1":case "b1":case "c1":case "d1":case "e1":case "f1":case "g1":case "h1":"2"==this.moveArray[0][1]&&(c=!0);
break;
default:c=!1
}d=this.getCheck();
"p"==e&&c&&!d&&(e=this.moveArray[0][0].charCodeAt()-this.moveArray[1][0].charCodeAt(),
null!=ig.game.chess.get(this.moveArray[1])?(1==e||-1==e)&&ig.game.spawnEntity(EntityPopPromotion,ig.system.width/2,ig.system.height/2,{
control:this,from:this.moveArray[0],to:this.moveArray[1]
}):0==e&&ig.game.spawnEntity(EntityPopPromotion,ig.system.width/2,ig.system.height/2,{
control:this,from:this.moveArray[0],to:this.moveArray[1]
}))
}this.checkValidMoves(b)
}
}
},checkValidMoves:function(b){
var c=this.getCheckMate(),d=this.getDraw();
c?(ig.game.getSplitFen(),this.callGameOver()):d?(ig.game.getSplitFen(),
this.callGameOver()):(b&&(this.getCheck()||this.checkIndicator&&this.checkIndicator.kill(),this.getChessSound(),this.aiMove=!0,this.miniTimer.reset(),ig.game.getSplitFen()),this.moveArray=[])
},getCheckMate:function(){
return ig.game.chess.in_checkmate()
},getCheck:function(){
return ig.game.chess.in_check()
},getDraw:function(){
return ig.game.chess.in_draw()
},callGameOver:function(){
var b=this.getCheckMate();
if(this.getDraw())this.checkIndicator=ig.game.spawnEntity(EntityPopCheck,0.5*ig.system.width-
95.5,-200,{
winner:"draw"
});
else if(b){
ig.game.chess.turn();
try{
localStorage.local_storage_test=!0,this.storage.get("casual-chess-turnPlayer")
}catch(c){

}this.checkIndicator=ig.game.spawnEntity(EntityPopCheck,0.5*ig.system.width-95.5,-200,{

})
}else console.log("??????")
},checkPiece:function(b,c){
var d=0,e=0;
if("from"==c)for(var d=this.acnPos[b.from].x+10,e=this.acnPos[b.from].y+10,f=this.PieceArray,j=0;
17>j;
j++)f[j]&&(f[j]=f[j].toUpperCase());
else if("to"==c){
d=this.acnPos[b.to].x+10;
e=this.acnPos[b.to].y+
10;
f=this.PieceArray;
for(j=0;
17>j;
j++)f[j]&&(f[j]=f[j].toLowerCase())
}for(j=0;
17>j;
j++)if(f[j]){
var q=f[j];
if(d==this[q].pos.x&&e==this[q].pos.y)return this[q].name
}return null
},checkPosition:function(b){
for(var c=0,d=0,e=0;
8>e;
e++)if(b.y>this.pos.y+this.acnPos[this.row[e]].y){
c=7-e;
for(e=0;
8>e;
e++)b.x>this.pos.x+this.acnPos[this.column[e]].x&&(d=7-e,e=99);
e=99
}b=8*c+d;
if(this.not[b])return this.not[b];
console.log("please check")
},update:function(){
this.parent();
if(this.aiMove&&0<this.miniTimer.delta()){
this.aiMove=
!1;
try{
localStorage.local_storage_test=!0;
var b=this.storage.get("casual-chess-difficulty")
}catch(c){
b=ig.global.difficulty
}try{
switch(b){
case "hard":ig.game.setSearchTime(50);
var d=0.3;
break;
case "normal":ig.game.setSearchTime(200);
d=0.5;
break;
case "easy":ig.game.setSearchTime(500);
d=0.9;
break;
default:ig.game.setSearchTime=50,d=0.3
}var e=ig.game.searchChess()
}catch(f){
if(this.getCheckMate()){
this.callGameOver();
return
}if(this.getDraw()){
this.callGameOver();
return
}ig.game.setTime=50;
d=0
}Math.random()<
d||(e=ig.game.chess.moves(),e=e[Math.floor(Math.random()*e.length)]);
ig.game.chess.move(e);
this.getChessSound();
ig.game.getSplitFen();
ig.game.chess.history({
verbose:!0
});
b=this.getCheckMate();
this.getCheck();
d=this.getDraw();
b?(ig.game.getSplitFen(),this.callGameOver()):d?d&&this.callGameOver():this.checkIndicator&&this.checkIndicator.kill()
}
},getChessSound:function(){
var b=Math.floor(4*Math.random()+1),c=["chessSound1","chessSound2","chessSound3","chessSound4"];
b--;
c[b]&&ig.soundHandler.sfxPlayer.play(c[b])
},
draw:function(){
this.parent();
if(1==this.moveArray.length){
var b=ig.game.chess.get(this.moveArray[0]);
try{
localStorage.local_storage_test=!0,this.storage.get("casual-chess-turnPlayer")
}catch(c){

}var d=ig.game.chess.turn();
if(b)if(b.color==d){
var e=this.moveArray[0];
this.square.draw(this.pos.x+this.acnPos[e].x,this.pos.y+this.acnPos[e].y)
}else this.moveArray.pop()
}for(d=b=0;
d<ig.game.placement.length;
d++){
var f=ig.game.placement[d];
if(isNaN(parseFloat(f))){
e=this.not[b];
switch(f){
case "k":var j=this.kingBlack;

break;
case "q":j=this.queenBlack;
break;
case "n":j=this.knightBlack;
break;
case "r":j=this.rookBlack;
break;
case "b":j=this.bishopBlack;
break;
case "p":j=this.pawnBlack;
break;
case "K":j=this.kingWhite;
break;
case "Q":j=this.queenWhite;
break;
case "N":j=this.knightWhite;
break;
case "R":j=this.rookWhite;
break;
case "B":j=this.bishopWhite;
break;
case "P":j=this.pawnWhite;
break;
default:j=this.kingBlack
}j||console.log(f);
j.draw(this.pos.x+this.acnPos[e].x+(52-j.width)/2,this.pos.y+this.acnPos[e].y+(52-j.height)/
2);
b++
}else e=parseFloat(f),b+=e
}for(d=0;
64>d;
d++);

}
})
});
ig.baked=!0;

ig.module("game.entities.ingame.restart").requires("impact.entity").defines(function(){
EntityRestart=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/ingame/restart-icon.png",44,44),size:{
x:44,y:64
},zIndex:10002,type:ig.Entity.TYPE.A,gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.board=ig.game.getEntitiesByType(EntityBoard)[0];
ig.ua.mobile||(this._POS={
x:this.pos.x,y:this.pos.y
})
},clicked:function(){
ig.global.isEnableButton&&(ig.game.chess.reset(),
this.board.resetBoard(),ig.global.forwardArray=[],ig.soundHandler.sfxPlayer.play("select"),ig.game.getSplitFen(),ig.global.clearHint=!0,this.board.moveArray=[])
},update:function(){
this.parent();
!ig.ua.mobile&&ig.global.isEnableButton&&(this.pointer=ig.game.getEntitiesByType(EntityPointer)[0],this.pos.y=this.pointer.pos.x>this.pos.x&&this.pointer.pos.x<this.pos.x+this.size.x&&this.pointer.pos.y>this.pos.y&&this.pointer.pos.y<this.pos.y+this.size.y?this._POS.y-10:this._POS.y)
},draw:function(){
this.parent()
}
})
});

ig.baked=!0;

ig.module("game.entities.ingame.back").requires("impact.entity","plugins.impact-storage").defines(function(){
EntityBack=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/ingame/back-icon.png",44,44),size:{
x:44,y:64
},zIndex:10002,type:ig.Entity.TYPE.A,gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
ig.global.isUndo=!1;
ig.global.eatenComputer=!1;
ig.global.eatenPlayer=!1;
this.storage=new ig.Storage;
ig.ua.mobile||(this._POS={
x:this.pos.x,y:this.pos.y
});

this.board=ig.game.getEntitiesByType(EntityBoard)[0]
},ready:function(){

},clicked:function(){
if(ig.global.isEnableButton){
try{
localStorage.local_storage_test=!0;
var b=this.storage.get("casual-chess-turnPlayer")
}catch(c){
b=ig.global.turnPlayer
}for(var d=0;
2>d;
d++){
var e=ig.game.chess.history();
!b&&1<e.length&&e[e.length-1]?(ig.soundHandler.sfxPlayer.play("select"),ig.global.forwardArray.push(e[e.length-1]),ig.game.chess.undo()):b&&0<e.length?(ig.soundHandler.sfxPlayer.play("select"),ig.global.forwardArray.push(e[e.length-
1]),ig.game.chess.undo()):ig.soundHandler.sfxPlayer.play("denied")
}ig.global.clearHint=!0;
ig.game.getSplitFen()
}
},undo:function(b,c,d){
var e=this.board.localhistory.length-1;
this.board.localhistory[e]&&console.log(ig.global.ShowPieceComputer);
"killed"==this.board.localhistory[e].Player?(this.spawnPiece("AI"),this.board.localhistory[e].Player="none"):"killed"==this.board.localhistory[e].AI&&(this.spawnPiece("Player"),this.board.localhistory[e].AI="none");
e={
x:100,y:100
};
e.x=this.board.acnPos[d].x+
this.board.pos.x;
e.y=this.board.acnPos[d].y+this.board.pos.y;
this.board[c].position=d;
this.board[c].pos=e;
ig.global.forwardHistory.push({
name:c,from:d,to:b.to
})
},update:function(){
this.parent();
!ig.ua.mobile&&ig.global.isEnableButton&&(this.pointer=ig.game.getEntitiesByType(EntityPointer)[0],this.pos.y=this.pointer.pos.x>this.pos.x&&this.pointer.pos.x<this.pos.x+this.size.x&&this.pointer.pos.y>this.pos.y&&this.pointer.pos.y<this.pos.y+this.size.y?this._POS.y-10:this._POS.y)
},draw:function(){
this.parent()
}
})
});

ig.baked=!0;

ig.module("game.entities.ingame.forward").requires("impact.entity").defines(function(){
EntityForward=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/ingame/forward-icon.png",43,44),size:{
x:43,y:64
},zIndex:10001,type:ig.Entity.TYPE.A,gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
ig.global.forwardArray=[];
ig.ua.mobile||(this._POS={
x:this.pos.x,y:this.pos.y
});
this.board=ig.game.getEntitiesByType(EntityBoard)[0]
},ready:function(){

},clicked:function(){
if(ig.global.isEnableButton)if(ig.global.clearHint=
!0,0<ig.global.forwardArray.length){
for(var b=0;
2>b;
b++)ig.game.chess.move(ig.global.forwardArray[ig.global.forwardArray.length-1]),ig.global.forwardArray.pop();
ig.soundHandler.sfxPlayer.play("chessSound3");
ig.game.getSplitFen();
ig.soundHandler.sfxPlayer.play("select")
}else ig.soundHandler.sfxPlayer.play("denied")
},update:function(){
this.parent();
!ig.ua.mobile&&ig.global.isEnableButton&&(this.pointer=ig.game.getEntitiesByType(EntityPointer)[0],this.pos.y=this.pointer.pos.x>this.pos.x&&this.pointer.pos.x<
this.pos.x+this.size.x&&this.pointer.pos.y>this.pos.y&&this.pointer.pos.y<this.pos.y+this.size.y?this._POS.y-10:this._POS.y)
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.ingame.hint").requires("impact.entity","plugins.impact-storage").defines(function(){
EntityHint=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/ingame/hint-icon.png",44,44),size:{
x:44,y:64
},zIndex:10003,type:ig.Entity.TYPE.A,gravityFactor:0,arrowImage:new ig.Image("media/graphics/game/ingame/arrow.png"),arrowRotateImage:new ig.Image("media/graphics/game/ingame/arrow-rotate.png"),arrowDiagonalImage:new ig.Image("media/graphics/game/ingame/arrow-diagonal.png"),
arrowKnightImage:new ig.Image("media/graphics/game/ingame/arrow-knight.png"),arrowKnightRotateImage:new ig.Image("media/graphics/game/ingame/arrow-knight-rotate.png"),drawHint:!1,arrowPosFrom:{
x:0,y:0
},arrowPosTo:{
x:0,y:0
},hint:!1,squareAlpha:0.1,counter:1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
ig.global.clearHint=!0;
this.storage=new ig.Storage;
ig.ua.mobile||(this._POS={
x:this.pos.x,y:this.pos.y
});
this.board=ig.game.getEntitiesByType(EntityBoard)[0]
},ready:function(){

},
released:function(){
if(ig.global.isEnableButton){
var b=ig.game.chess.moves({
verbose:!0
});
if(b){
var c=b.length-1,c=Math.floor(Math.random()*(c-0+1)+0);
0<this.board.moveArray.length&&(this.board.moveArray=[]);
this.board.moveArray.push(b[c].from);
b[c].from&&(this.hint=b[c],this.hint.from.split(""),this.hint.to.split(""),this.distance={
x:this.board.acnPos[this.hint.from].x-this.board.acnPos[this.hint.to].x-50,y:this.board.acnPos[this.hint.from].y-this.board.acnPos[this.hint.to].y-50
},this.posDis={
x:this.board.acnPos[this.hint.from].x-
this.board.acnPos[this.hint.to].x-50,y:this.board.acnPos[this.hint.from].y-this.board.acnPos[this.hint.to].y-50
});
ig.global.clearHint=!1;
ig.soundHandler.sfxPlayer.play("select")
}else ig.soundHandler.sfxPlayer.play("denied")
}
},update:function(){
this.parent();
!ig.ua.mobile&&ig.global.isEnableButton&&(this.pointer=ig.game.getEntitiesByType(EntityPointer)[0],this.pos.y=this.pointer.pos.x>this.pos.x&&this.pointer.pos.x<this.pos.x+this.size.x&&this.pointer.pos.y>this.pos.y&&this.pointer.pos.y<this.pos.y+
this.size.y?this._POS.y-10:this._POS.y)
},draw:function(){
var b,c,d,e;
this.parent();
var f=ig.system.context;
if(this.hint&&!ig.global.clearHint&&(c=this.hint.to,0.1>this.squareAlpha?this.counter*=-1:1<this.squareAlpha&&(this.counter*=-1),this.squareAlpha+=0.03*this.counter,ig.system.context.globalAlpha=this.squareAlpha,this.board.square.draw(this.board.pos.x+this.board.acnPos[c].x+(51.25-this.board.square.width)/2,this.board.pos.y+this.board.acnPos[c].y-2+(51.25-this.board.square.height)/2),ig.system.context.globalAlpha=
1,this.hint)){
b=this.hint.from.split("");
d=this.hint.to.split("");
try{
localStorage.local_storage_test=!0,e=this.storage.get("casual-chess-turnPlayer")
}catch(j){
e=ig.global.turnPlayer
}if(e)switch(this.hint.piece){
case "p":b[1]<d[1]?b[0]==d[0]?(e=d=1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x+0.3*this.board.square.width,c=this.board.pos.y+this.board.acnPos[c].y+0.2*this.board.square.height,this.arrowImage.draw(d*b,e*c)):(b[0]>d[0]?(e=d=1,f.save(),f.scale(d,e),b=this.board.pos.x+
this.board.acnPos[c].x+0.3*this.board.square.width):(d=-1,e=1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x+0.5*this.board.square.width),c=this.board.pos.y+this.board.acnPos[c].y+0.2*this.board.square.height,this.arrowDiagonalImage.draw(d*b,e*c)):b[0]==d[0]?(d=1,e=-1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x+0.3*this.board.square.width,c=this.board.pos.y+this.board.acnPos[c].y+0.6*this.board.square.height,this.arrowImage.draw(d*b,e*c)):(b[0]>d[0]?(d=1,e=-1,
f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x+0.4*this.board.square.width):(e=d=-1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x+0.5*this.board.square.width),c=this.board.pos.y+this.board.acnPos[c].y+0.6*this.board.square.height,this.arrowDiagonalImage.draw(d*b,e*c));
f.restore();
break;
case "r":b[0]==d[0]?(b[1]<d[1]?(e=d=1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x+0.3*this.board.square.width,c=this.board.pos.y+this.board.acnPos[c].y+0.2*this.board.square.height):
(d=1,e=-1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x+0.35*this.board.square.width,c=this.board.pos.y+this.board.acnPos[c].y+0.5*this.board.square.height),this.arrowImage.draw(d*b,e*c)):(b[0]<d[0]?(e=d=1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x-0.5*this.board.square.width):(d=-1,e=1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x+1.5*this.board.square.width),c=this.board.pos.y+this.board.acnPos[c].y+0.3*this.board.square.height,this.arrowRotateImage.draw(d*
b,e*c));
f.restore();
break;
case "n":e=b[1]-d[1];
1==e||-1==e?(b[1]<d[1]?(b[0]<d[0]?(d=1,e=-1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x-1.2*this.board.square.width):(e=d=-1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x+2*this.board.square.width),c=this.board.pos.y+this.board.acnPos[c].y+1.7*this.board.square.height):(b[0]<d[0]?(e=d=1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x-1.2*this.board.square.width):(d=-1,e=1,f.save(),f.scale(d,e),b=this.board.pos.x+
this.board.acnPos[c].x+2.1*this.board.square.width),c=this.board.pos.y+this.board.acnPos[c].y-0.5*this.board.square.height),this.arrowKnightRotateImage.draw(d*b,e*c)):(b[1]<d[1]?b[0]<d[0]?(e=d=1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x-0.6*this.board.square.width):(d=-1,e=1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x+1.6*this.board.square.width):b[0]<d[0]?(d=1,e=-1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x-0.6*this.board.square.width):
(e=d=-1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x+1.6*this.board.square.width),c=this.board.pos.y+this.board.acnPos[c].y+0.5*this.board.square.height,this.arrowKnightImage.draw(d*b,e*c));
f.restore();
break;
case "b":b[1]<d[1]?b[0]>d[0]?this.arrowDiagonalImage.draw(this.board.pos.x+this.board.acnPos[c].x+this.board.square.width/3,this.board.pos.y+this.board.acnPos[c].y+this.board.square.height/2):(d=-1,e=1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x+this.board.square.width/
3,c=this.board.pos.y+this.board.acnPos[c].y+this.board.square.height/2,this.arrowDiagonalImage.draw(d*b,e*c),f.restore()):(d=b[0]>d[0]?1:-1,e=-1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x+this.board.square.width/3,c=this.board.pos.y+this.board.acnPos[c].y+this.board.square.height/2,this.arrowDiagonalImage.draw(d*b,e*c),f.restore());
break;
case "q":b[1]==d[1]?(b[0]<d[0]?(e=d=1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x-0.5*this.board.square.width):(d=-1,e=1,
f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x+1.5*this.board.square.width),c=this.board.pos.y+this.board.acnPos[c].y+0.3*this.board.square.height,this.arrowRotateImage.draw(d*b,e*c)):b[1]<d[1]?b[0]==d[0]?(e=d=1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x+0.3*this.board.square.width,c=this.board.pos.y+this.board.acnPos[c].y+0.2*this.board.square.height,this.arrowImage.draw(d*b,e*c)):(b[0]>d[0]?(e=d=1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x+
0.3*this.board.square.width):(d=-1,e=1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x+0.5*this.board.square.width),c=this.board.pos.y+this.board.acnPos[c].y+0.2*this.board.square.height,this.arrowDiagonalImage.draw(d*b,e*c)):b[0]==d[0]?(d=1,e=-1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x+0.3*this.board.square.width,c=this.board.pos.y+this.board.acnPos[c].y+0.6*this.board.square.height,this.arrowImage.draw(d*b,e*c)):(b[0]>d[0]?(d=1,e=-1,f.save(),f.scale(d,e),b=
this.board.pos.x+this.board.acnPos[c].x+0.4*this.board.square.width):(e=d=-1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x+0.5*this.board.square.width),c=this.board.pos.y+this.board.acnPos[c].y+0.6*this.board.square.height,this.arrowDiagonalImage.draw(d*b,e*c));
f.restore();
break;
case "k":b[1]==d[1]?(b[0]<d[0]?(e=d=1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x-0.5*this.board.square.width):(d=-1,e=1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x+
1.5*this.board.square.width),c=this.board.pos.y+this.board.acnPos[c].y+0.3*this.board.square.height,this.arrowRotateImage.draw(d*b,e*c)):b[1]<d[1]?b[0]==d[0]?(e=d=1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x+0.3*this.board.square.width,c=this.board.pos.y+this.board.acnPos[c].y+0.2*this.board.square.height,this.arrowImage.draw(d*b,e*c)):(b[0]>d[0]?(e=d=1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x+0.3*this.board.square.width):(d=-1,e=1,f.save(),f.scale(d,e),
b=this.board.pos.x+this.board.acnPos[c].x+0.5*this.board.square.width),c=this.board.pos.y+this.board.acnPos[c].y+0.2*this.board.square.height,this.arrowDiagonalImage.draw(d*b,e*c)):b[0]==d[0]?(d=1,e=-1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x+0.3*this.board.square.width,c=this.board.pos.y+this.board.acnPos[c].y+0.6*this.board.square.height,this.arrowImage.draw(d*b,e*c)):(b[0]>d[0]?(d=1,e=-1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x+0.4*this.board.square.width):
(e=d=-1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x+0.5*this.board.square.width),c=this.board.pos.y+this.board.acnPos[c].y+0.6*this.board.square.height,this.arrowDiagonalImage.draw(d*b,e*c)),f.restore()
}else switch(this.hint.piece){
case "p":b[1]<d[1]?b[0]==d[0]?(d=1,e=-1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x+0.3*this.board.square.width,c=this.board.pos.y+this.board.acnPos[c].y+0.2*this.board.square.height,this.arrowImage.draw(d*b,e*c)):(b[0]>d[0]?(d=1,
e=-1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x+0.3*this.board.square.width):(e=d=-1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x+0.5*this.board.square.width),c=this.board.pos.y+this.board.acnPos[c].y+0.2*this.board.square.height,this.arrowDiagonalImage.draw(d*b,e*c)):b[0]==d[0]?(e=d=1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x+0.3*this.board.square.width,c=this.board.pos.y+this.board.acnPos[c].y+0.6*this.board.square.height,this.arrowImage.draw(d*
b,e*c)):(b[0]>d[0]?(e=d=1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x+0.4*this.board.square.width):(d=-1,e=1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x+0.5*this.board.square.width),c=this.board.pos.y+this.board.acnPos[c].y+0.6*this.board.square.height,this.arrowDiagonalImage.draw(d*b,e*c));
f.restore();
break;
case "r":b[0]==d[0]?(b[1]<d[1]?(d=1,e=-1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x+0.35*this.board.square.width,c=this.board.pos.y+
this.board.acnPos[c].y+0.5*this.board.square.height):(e=d=1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x+0.3*this.board.square.width,c=this.board.pos.y+this.board.acnPos[c].y+0.2*this.board.square.height),this.arrowImage.draw(d*b,e*c)):(b[0]<d[0]?(d=-1,e=1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x+1.5*this.board.square.width):(e=d=1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x-0.5*this.board.square.width),c=this.board.pos.y+this.board.acnPos[c].y+
0.3*this.board.square.height,this.arrowRotateImage.draw(d*b,e*c));
f.restore();
break;
case "n":e=b[1]-d[1];
1==e||-1==e?(b[1]<d[1]?(b[0]<d[0]?(d=-1,e=1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x+2.1*this.board.square.width):(e=d=1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x-1.2*this.board.square.width),c=this.board.pos.y+this.board.acnPos[c].y-0.5*this.board.square.height):(b[0]<d[0]?(e=d=-1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x+2*this.board.square.width):
(d=1,e=-1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x-1.2*this.board.square.width),c=this.board.pos.y+this.board.acnPos[c].y+1.7*this.board.square.height),this.arrowKnightRotateImage.draw(d*b,e*c)):(b[1]<d[1]?b[0]<d[0]?(e=d=-1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x+1.6*this.board.square.width):(d=1,e=-1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x-0.6*this.board.square.width):b[0]<d[0]?(d=-1,e=1,f.save(),f.scale(d,e),b=this.board.pos.x+
this.board.acnPos[c].x+1.6*this.board.square.width):(e=d=1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x-0.6*this.board.square.width),c=this.board.pos.y+this.board.acnPos[c].y+0.5*this.board.square.height,this.arrowKnightImage.draw(d*b,e*c));
f.restore();
break;
case "b":b[1]<d[1]?(d=b[0]>d[0]?-1:1,e=-1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x+this.board.square.width/3,c=this.board.pos.y+this.board.acnPos[c].y+this.board.square.height/2,this.arrowDiagonalImage.draw(d*
b,e*c),f.restore()):b[0]>d[0]?(d=-1,e=1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x+this.board.square.width/3,c=this.board.pos.y+this.board.acnPos[c].y+this.board.square.height/2,this.arrowDiagonalImage.draw(d*b,e*c),f.restore()):this.arrowDiagonalImage.draw(this.board.pos.x+this.board.acnPos[c].x+this.board.square.width/3,this.board.pos.y+this.board.acnPos[c].y+this.board.square.height/2);
break;
case "q":b[1]==d[1]?(b[0]<d[0]?(d=-1,e=1,f.save(),f.scale(d,e),b=this.board.pos.x+
this.board.acnPos[c].x+1.5*this.board.square.width):(e=d=1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x-0.5*this.board.square.width),c=this.board.pos.y+this.board.acnPos[c].y+0.3*this.board.square.height,this.arrowRotateImage.draw(d*b,e*c)):b[1]<d[1]?b[0]==d[0]?(d=1,e=-1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x+0.3*this.board.square.width,c=this.board.pos.y+this.board.acnPos[c].y+0.6*this.board.square.height,this.arrowImage.draw(d*b,e*c)):(b[0]>d[0]?(e=d=
-1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x+0.5*this.board.square.width):(d=1,e=-1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x+0.4*this.board.square.width),c=this.board.pos.y+this.board.acnPos[c].y+0.6*this.board.square.height,this.arrowDiagonalImage.draw(d*b,e*c)):b[0]==d[0]?(e=d=1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x+0.3*this.board.square.width,c=this.board.pos.y+this.board.acnPos[c].y+0.2*this.board.square.height,this.arrowImage.draw(d*
b,e*c)):(b[0]>d[0]?(d=-1,e=1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x+0.5*this.board.square.width):(e=d=1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x+0.3*this.board.square.width),c=this.board.pos.y+this.board.acnPos[c].y+0.2*this.board.square.height,this.arrowDiagonalImage.draw(d*b,e*c));
f.restore();
break;
case "k":b[1]==d[1]?(b[0]<d[0]?(d=-1,e=1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x+1.5*this.board.square.width):(e=d=1,f.save(),f.scale(d,
e),b=this.board.pos.x+this.board.acnPos[c].x-0.5*this.board.square.width),c=this.board.pos.y+this.board.acnPos[c].y+0.3*this.board.square.height,this.arrowRotateImage.draw(d*b,e*c)):b[1]<d[1]?b[0]==d[0]?(d=1,e=-1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x+0.3*this.board.square.width,c=this.board.pos.y+this.board.acnPos[c].y+0.6*this.board.square.height,this.arrowImage.draw(d*b,e*c)):(b[0]>d[0]?(e=d=-1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x+0.5*this.board.square.width):
(d=1,e=-1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x+0.4*this.board.square.width),c=this.board.pos.y+this.board.acnPos[c].y+0.6*this.board.square.height,this.arrowDiagonalImage.draw(d*b,e*c)):b[0]==d[0]?(e=d=1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x+0.3*this.board.square.width,c=this.board.pos.y+this.board.acnPos[c].y+0.2*this.board.square.height,this.arrowImage.draw(d*b,e*c)):(b[0]>d[0]?(d=-1,e=1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x+
0.5*this.board.square.width):(e=d=1,f.save(),f.scale(d,e),b=this.board.pos.x+this.board.acnPos[c].x+0.3*this.board.square.width),c=this.board.pos.y+this.board.acnPos[c].y+0.2*this.board.square.height,this.arrowDiagonalImage.draw(d*b,e*c)),f.restore()
}
}
},distance:{
x:0,y:0
},posDis:{
x:0,y:0
},tweenToward:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.ingame.timer").requires("impact.entity","game.entities.pointer").defines(function(){
EntityTimer=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/ingame/timer-wrapper.png",191,40),timerImage:new ig.Image("media/graphics/game/ingame/timer-icon.png"),size:{
x:191,y:40
},zIndex:10001,type:ig.Entity.TYPE.A,gravityFactor:0,run:!1,stop:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("black",1,[0]);
this.addAnim("white",1,[1]);
this.checkRun()
},ready:function(){

},
update:function(){
this.parent()
},rezero:function(b){
return 9<b?""+b:"0"+b
},resetTimer:function(){
this.countTimer.reset();
this.checkRun()
},checkRun:function(){
this.currentAnim="Computer"==this.name&&"b"==ig.game.chess.turn()||"Player"==this.name&&"w"==ig.game.chess.turn()?this.anims.white:this.anims.black
},draw:function(){
this.parent();
ig.system.context.font="12pt elliotsans";
ig.system.context.fillStyle="#ffffff";
ig.system.context.textAlign="center";
ig.system.context.fillText(this.name+" turn",this.pos.x+
0.5*this.size.x,this.pos.y+25)
}
})
});
ig.baked=!0;

ig.module("game.entities.ingame.step").requires("impact.entity","game.entities.pointer").defines(function(){
EntityStep=ig.Entity.extend({
desktopWrap:new ig.Image("media/graphics/game/ingame/640x480-step-wrapper.png"),mobileWrap:new ig.Image("media/graphics/game/ingame/480x480-step-wrapper.png"),size:{
x:191,y:158
},zIndex:8E3,type:ig.Entity.TYPE.A,gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
ig.ua.mobile?(this.pos.x=23,this.pos.y=70,this.hisPos=[{
x:20,y:14.5
},{
x:80,y:14.5
},{
x:140,y:14.5
},
{
x:200,y:14.5
},{
x:260,y:14.5
},{
x:320,y:14.5
},{
x:380,y:14.5
}]):this.hisPos=[{
x:40,y:38
},{
x:40,y:68
},{
x:40,y:98
},{
x:40,y:128
},{
x:115,y:38
},{
x:115,y:68
},{
x:115,y:98
},{
x:115,y:128
}]
},ready:function(){

},update:function(){
this.parent()
},draw:function(){
this.parent();
ig.ua.mobile?this.mobileWrap.draw(this.pos.x,this.pos.y):this.desktopWrap.draw(this.pos.x,this.pos.y);
ig.system.context.font="10pt elliotsans";
ig.system.context.fillStyle="#ffffff";
ig.system.context.textAlign="center";
var b=ig.game.chess.history(),
b=ig.ua.mobile?b.slice(Math.max(b.length-6,0)):b.slice(Math.max(b.length-8,0));
if(0<b.length)for(var c=0;
c<b.length;
c++)try{
ig.system.context.textAlign="left",ig.system.context.fillText(c+1+". ",this.pos.x+this.hisPos[c].x,this.pos.y+this.hisPos[c].y),ig.system.context.textAlign="center",ig.system.context.fillText(b[c],this.pos.x+this.hisPos[c].x+30,this.pos.y+this.hisPos[c].y)
}catch(d){

}
}
})
});
ig.baked=!0;

ig.module("game.entities.ingame.showpiece").requires("impact.entity","plugins.impact-storage","game.entities.pointer").defines(function(){
EntityShowpiece=ig.Entity.extend({
stepImage:new ig.Image("media/graphics/game/ingame/step-wrapper-desktop.png"),stepImageMobile:new ig.Image("media/graphics/game/ingame/step-wrapper.png"),turnImage:new ig.Image("media/graphics/game/ingame/turn.png"),turnBlackImage:new ig.Image("media/graphics/game/ingame/turn-black.png"),size:{
x:191,y:60
},zIndex:10001,type:ig.Entity.TYPE.A,
gravityFactor:0,name:"Player",king:new ig.Image("media/graphics/game/ingame/pieces/small/king.png"),queen:new ig.Image("media/graphics/game/ingame/pieces/small/queen.png"),rook:new ig.Image("media/graphics/game/ingame/pieces/small/rook.png"),soldier:new ig.Image("media/graphics/game/ingame/pieces/small/sold.png"),bishop:new ig.Image("media/graphics/game/ingame/pieces/small/bishop.png"),knight:new ig.Image("media/graphics/game/ingame/pieces/small/knight.png"),kingW:new ig.Image("media/graphics/game/ingame/pieces/small/king-white.png"),
queenW:new ig.Image("media/graphics/game/ingame/pieces/small/queen-white.png"),rookW:new ig.Image("media/graphics/game/ingame/pieces/small/rook-white.png"),soldierW:new ig.Image("media/graphics/game/ingame/pieces/small/sold-white.png"),bishopW:new ig.Image("media/graphics/game/ingame/pieces/small/bishop-white.png"),knightW:new ig.Image("media/graphics/game/ingame/pieces/small/knight-white.png"),init:function(b,c,d){
this.parent(b,c,d);
this.storage=new ig.Storage;
this.board=ig.game.getEntitiesByType(EntityBoard)[0];

this.textColor="paperIngame"==ig.global.themeSelect?"black":"white"
},ready:function(){

},update:function(){
this.parent()
},draw:function(){
this.parent();
ig.system.context.font="11pt elliotsans";
ig.system.context.fillStyle=this.textColor;
ig.system.context.textAlign="left";
try{
localStorage.local_storage_test=!0;
var b=this.storage.get("casual-chess-turnPlayer")
}catch(c){
b=ig.global.turnPlayer
}var d=this.board.getCheck(),e=this.board.getCheckMate(),d=d?e?"":" - checked":"";
b&&("Computer"==this.name&&"b"==
ig.game.chess.turn()||"Player"==this.name&&"w"==ig.game.chess.turn())?("paperIngame"==ig.global.themeSelect?this.turnBlackImage.draw(this.pos.x-10,this.pos.y-5):this.turnImage.draw(this.pos.x-10,this.pos.y-5),ig.system.context.fillText(this.name+d,this.pos.x+10,this.pos.y+10),d=this.control.getCheck(),e=this.control.getDraw(),ig.system.context.font="9pt elliotsans","Computer"==this.name&&!d&&!e&&ig.system.context.fillText("Computer is thinking . . .",this.control.pos.x+0.6*this.control.size.x,this.control.pos.y+
this.control.size.y)):!b&&("Computer"==this.name&&"w"==ig.game.chess.turn()||"Player"==this.name&&"b"==ig.game.chess.turn())?("paperIngame"==ig.global.themeSelect?this.turnBlackImage.draw(this.pos.x-10,this.pos.y-5):this.turnImage.draw(this.pos.x-10,this.pos.y-5),ig.system.context.fillText(this.name+d,this.pos.x+10,this.pos.y+10),d=this.control.getCheck(),e=this.control.getDraw(),ig.system.context.font="9pt elliotsans","Computer"==this.name&&!d&&!e&&ig.system.context.fillText("Computer is thinking . . .",
this.control.pos.x+0.6*this.control.size.x,this.control.pos.y+this.control.size.y)):ig.system.context.fillText(this.name,this.pos.x+10,this.pos.y+10);
if((d=ig.game.chess.history({
verbose:!0
}))&&0<d.length)for(var f=e=0,j=0;
j<d.length;
j++)if(d[j].captured)if(b)if("w"==d[j].color&&"Player"==this.name){
switch(d[j].captured){
case "k":this.king.draw(this.pos.x+5+20*e,this.pos.y+20+f);
break;
case "q":this.queen.draw(this.pos.x+5+20*e,this.pos.y+20+f);
break;
case "r":this.rook.draw(this.pos.x+5+20*e,this.pos.y+
20+f);
break;
case "p":this.soldier.draw(this.pos.x+5+20*e,this.pos.y+20+f);
break;
case "n":this.knight.draw(this.pos.x+5+20*e,this.pos.y+20+f);
break;
case "b":this.bishop.draw(this.pos.x+5+20*e,this.pos.y+20+f);
break;
default:console.log("draw?")
}e++;
8==e&&(f=25,e=0)
}else{
if("b"==d[j].color&&"Computer"==this.name){
switch(d[j].captured){
case "k":this.kingW.draw(this.pos.x+5+20*e,this.pos.y+20+f);
break;
case "q":this.queenW.draw(this.pos.x+5+20*e,this.pos.y+20+f);
break;
case "r":this.rookW.draw(this.pos.x+
5+20*e,this.pos.y+20+f);
break;
case "p":this.soldierW.draw(this.pos.x+5+20*e,this.pos.y+20+f);
break;
case "n":this.knightW.draw(this.pos.x+5+20*e,this.pos.y+20+f);
break;
case "b":this.bishopW.draw(this.pos.x+5+20*e,this.pos.y+20+f);
break;
default:console.log("draw?")
}e++;
8==e&&!ig.ua.mobile&&(f=25,e=0)
}
}else if(!b)if("b"==d[j].color&&"Player"==this.name){
switch(d[j].captured){
case "k":this.kingW.draw(this.pos.x+5+20*e,this.pos.y+20+f);
break;
case "q":this.queenW.draw(this.pos.x+5+20*e,this.pos.y+20+f);

break;
case "r":this.rookW.draw(this.pos.x+5+20*e,this.pos.y+20+f);
break;
case "p":this.soldierW.draw(this.pos.x+5+20*e,this.pos.y+20+f);
break;
case "n":this.knightW.draw(this.pos.x+5+20*e,this.pos.y+20+f);
break;
case "b":this.bishopW.draw(this.pos.x+5+20*e,this.pos.y+20+f);
break;
default:console.log("draw?")
}e++;
8==e&&(f=25,e=0)
}else if("w"==d[j].color&&"Computer"==this.name){
switch(d[j].captured){
case "k":this.king.draw(this.pos.x+5+20*e,this.pos.y+20+f);
break;
case "q":this.queen.draw(this.pos.x+5+20*
e,this.pos.y+20+f);
break;
case "r":this.rook.draw(this.pos.x+5+20*e,this.pos.y+20+f);
break;
case "p":this.soldier.draw(this.pos.x+5+20*e,this.pos.y+20+f);
break;
case "n":this.knight.draw(this.pos.x+5+20*e,this.pos.y+20+f);
break;
case "b":this.bishop.draw(this.pos.x+5+20*e,this.pos.y+20+f);
break;
default:console.log("draw?")
}e++;
8==e&&!ig.ua.mobile&&(f=25,e=0)
}
}
})
});
ig.baked=!0;

ig.module("game.entities.ingame.square").requires("impact.entity","game.entities.pointer").defines(function(){
EntitySquare=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/ingame/square.png",52,52),size:{
x:52,y:52
},zIndex:9500,type:ig.Entity.TYPE.A,gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
},ready:function(){

},update:function(){
this.parent()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.ingame.pop-game-over").requires("impact.entity","plugins.impact-storage","game.entities.pointer").defines(function(){
EntityPopGameOver=ig.Entity.extend({
popImage:new ig.Image("media/graphics/game/ingame/pop.png"),blackPopImage:new ig.Image("media/graphics/game/ingame/pop-black.png"),whitePopImage:new ig.Image("media/graphics/game/ingame/pop-white.png"),kingWhite:new ig.Image("media/graphics/game/ingame/pieces/kWhite.png"),kingBlack:new ig.Image("media/graphics/game/ingame/pieces/kBlack.png"),
size:{
x:332,y:214
},zIndex:10003,type:ig.Entity.TYPE.A,alpha:1,init:function(b,c,d){
this.parent(b,c,d);
this.storage=new ig.Storage;
ig.global.isEnableButton=!1;
this.tween({
alpha:1
},0.5,{
delay:1,easing:ig.Tween.Easing.Quadratic.EaseIn
}).start();
this.pos={
x:ig.system.width/2-this.size.x/2,y:ig.system.height/2-this.size.y/2
};
this._POS={
x:this.pos.x,y:this.pos.y
};
this._SIZE={
x:this.size.x,y:this.size.y
};
this.pos={
x:0,y:0
};
this.size={
x:ig.system.width,y:ig.system.height
};
ig.game.spawnEntity(EntityButtonStart,
this._POS.x+175,this._POS.y+125,{
name:"replay"
});
ig.game.spawnEntity(EntityButtonStart,this._POS.x+25,this._POS.y+125,{
name:"exit"
});
ig.game.sortEntitiesDeferred();
this.playSfx=!0;
this.toggle=!1
},ready:function(){

},update:function(){
this.parent();
if(this.playSfx){
try{
localStorage.local_storage_test=!0;
var b=this.storage.get("casual-chess-turnPlayer")
}catch(c){
b=ig.global.turnPlayer
}b?"b"==this.winner?ig.soundHandler.sfxPlayer.play("lose"):ig.soundHandler.sfxPlayer.play("win"):"b"==this.winner?ig.soundHandler.sfxPlayer.play("win"):
"w"==this.winner?ig.soundHandler.sfxPlayer.play("lose"):ig.soundHandler.sfxPlayer.play("win");
this.playSfx=!1
}
},release:function(){
this.toggle=this.toggle?!1:!0
},draw:function(){
ig.system.context.globalAlpha=this.alpha.limit(0,1);
this.parent();
ig.system.context.fillStyle="rgba(0, 0, 0, 0.5)";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
ig.system.context.fill();
this.popImage.draw(ig.system.width/2-this.popImage.width/2,ig.system.height/2-this.popImage.height/2);
"b"==this.winner?
(this.kingBlack.draw(this._SIZE.x/2+this._POS.x-20,this._POS.y+25),word=_STRINGS.Game.CheckWinBlack,ig.system.context.font="16pt elliotsans"):"w"==this.winner?(this.kingWhite.draw(this._SIZE.x/2+this._POS.x-20,this._POS.y+40),word=_STRINGS.Game.CheckWinWhite,ig.system.context.font="16pt elliotsans"):(this.kingWhite.draw(this._SIZE.x/2+this._POS.x+10,this._POS.y+40),this.kingBlack.draw(this._SIZE.x/2+this._POS.x-50,this._POS.y+40),word=this.checkDraw(),ig.system.context.font="10pt elliotsans");
ig.system.context.fillStyle=
"#000000";
ig.system.context.textAlign="center";
ig.system.context.fillText(word,ig.system.width/2,this._POS.y+105)
},checkDraw:function(){
return ig.game.chess.insufficient_material()?_STRINGS.Game.DrawThreefold:ig.game.chess.in_stalemate()?_STRINGS.Game.DrawStalemate:"Draw"
}
})
});
ig.baked=!0;

ig.module("game.entities.ingame.pop-promotion").requires("impact.entity","plugins.impact-storage","game.entities.pointer").defines(function(){
EntityPopPromotion=ig.Entity.extend({
popImage:new ig.Image("media/graphics/game/ingame/pop.png"),blackPopImage:new ig.Image("media/graphics/game/ingame/pop-black.png"),whitePopImage:new ig.Image("media/graphics/game/ingame/pop-white.png"),size:{
x:332,y:214
},zIndex:10003,type:ig.Entity.TYPE.A,choose:!1,init:function(b,c,d){
this.parent(b,c,d);
this.storage=new ig.Storage;

this.pos={
x:ig.system.width/2-this.size.x/2,y:ig.system.height/2-this.size.y/2
};
ig.game.sortEntitiesDeferred()
},ready:function(){

},released:function(){
if(this.choose){
var b=ig.game.chess.move({
from:this.from,to:this.to,promotion:this.choose
});
this.control.checkValidMoves(b);
this.kill()
}
},update:function(){
this.parent();
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
try{
localStorage.local_storage_test=!0;
var b=this.storage.get("casual-chess-turnPlayer")
}catch(c){
b=ig.global.turnPlayer
}for(var b=
b?["Q","N","R","B"]:["q","n","r","b"],d=["q","n","r","b"],e=0;
4>e;
e++){
switch(b[e]){
case "k":var f=this.control.kingBlack;
break;
case "q":f=this.control.queenBlack;
break;
case "n":f=this.control.knightBlack;
break;
case "r":f=this.control.rookBlack;
break;
case "b":f=this.control.bishopBlack;
break;
case "p":f=this.control.pawnBlack;
break;
case "K":f=this.control.kingWhite;
break;
case "Q":f=this.control.queenWhite;
break;
case "N":f=this.control.knightWhite;
break;
case "R":f=this.control.rookWhite;
break;
case "B":f=
this.control.bishopWhite;
break;
case "P":f=this.control.pawnWhite;
break;
default:f=this.control.kingBlack
}var j=this.pos.x+(this.size.x/4-f.width)/2+this.size.x/4*e,q=this.pos.y+150-f.height;
if(this.pointer.pos.x>j&&this.pointer.pos.x<j+f.width&&this.pointer.pos.y>q&&this.pointer.pos.y<q+f.height)this.drawChoose=b[e],this.choose=d[e];
else if(this.pointer.pos.x<this.pos.x||this.pointer.pos.x>this.pos.x+this.size.x||this.pointer.pos.y<q||this.pointer.pos.y>q+f.height)this.choose=this.drawChoose=!1
}
},
draw:function(){
this.parent();
ig.system.context.fillStyle="rgba(0, 0, 0, 0.5)";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
ig.system.context.fill();
this.popImage.draw(ig.system.width/2-this.popImage.width/2,ig.system.height/2-this.popImage.height/2);
try{
localStorage.local_storage_test=!0;
var b=this.storage.get("casual-chess-turnPlayer")
}catch(c){
b=ig.global.turnPlayer
}for(var b=b?["Q","N","R","B"]:["q","n","r","b"],d=0;
4>d;
d++){
switch(b[d]){
case "k":var e=this.control.kingBlack;

break;
case "q":e=this.control.queenBlack;
break;
case "n":e=this.control.knightBlack;
break;
case "r":e=this.control.rookBlack;
break;
case "b":e=this.control.bishopBlack;
break;
case "p":e=this.control.pawnBlack;
break;
case "K":e=this.control.kingWhite;
break;
case "Q":e=this.control.queenWhite;
break;
case "N":e=this.control.knightWhite;
break;
case "R":e=this.control.rookWhite;
break;
case "B":e=this.control.bishopWhite;
break;
case "P":e=this.control.pawnWhite;
break;
default:e=this.control.kingBlack
}b[d]==this.drawChoose?
e.draw(this.pos.x+(this.size.x/4-e.width)/2+this.size.x/4*d,this.pos.y+140-e.height):e.draw(this.pos.x+(this.size.x/4-e.width)/2+this.size.x/4*d,this.pos.y+150-e.height)
}b=_STRINGS.Game.PawnPromote;
ig.system.context.font="10pt elliotsans";
ig.system.context.fillStyle="#000000";
ig.system.context.textAlign="center";
ig.system.context.fillText(b,this.size.x/2+this.pos.x,this.pos.y+25);
b="";
switch(this.choose){
case "q":b=_STRINGS.Game.Queen;
break;
case "r":b=_STRINGS.Game.Rook;
break;
case "n":b=_STRINGS.Game.Knight;

break;
case "b":b=_STRINGS.Game.Bishop
}this.choose&&ig.system.context.fillText(b,this.size.x/2+this.pos.x,this.pos.y+75)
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

ig.module("game.entities.buttons.button-sound").requires("game.entities.buttons.button","plugins.impact-storage").defines(function(){
EntityButtonSound=EntityButton.extend({
type:ig.Entity.TYPE.A,gravityFactor:0,animSheet:new ig.AnimationSheet("media/graphics/game/mute.png",25.5,19),zIndex:10001,size:{
x:25.5,y:19
},mutetest:!1,name:"soundtest",init:function(b,c,d){
this.parent(b,c,d);
this.storage=new ig.Storage;
this.addAnim("unmute",1,[0]);
this.addAnim("mute",1,[1]);
try{
localStorage.local_storage_test=
!0;
var e=this.storage.get("casual-chess-SOUND");
"UNMUTED"==e?(ig.soundHandler.unmuteAll(!0),this.mutetest=!1):(ig.soundHandler.muteAll(!0),this.mutetest=!0)
}catch(f){
e=ig.global.setSound,"UNMUTED"==e?(ig.soundHandler.unmuteAll(!0),this.mutetest=!1):(ig.soundHandler.muteAll(!0),this.mutetest=!0)
}
},update:function(){
this.parent();
this.currentAnim=this.mutetest?this.anims.unmute:this.anims.mute
},draw:function(){
this.parent()
},released:function(){
if(this.mutetest){
ig.soundHandler.unmuteAll(!0);
this.mutetest=
!1;
try{
localStorage.local_storage_test=!0,this.storage.set("casual-chess-SOUND","UNMUTED")
}catch(b){
ig.global.setSound="UNMUTED"
}
}else{
ig.soundHandler.muteAll(!0);
this.mutetest=!0;
try{
localStorage.local_storage_test=!0,this.storage.set("casual-chess-SOUND","MUTED")
}catch(c){
ig.global.setSound="MUTED"
}
}
},clicking:function(){

}
})
});
ig.baked=!0;

ig.module("game.levels.test-desktop").requires("impact.image","game.entities.central","game.entities.buttons.button-sound").defines(function(){
LevelTestDesktop={
entities:[{
type:"EntityCentral",x:784,y:76
},{
type:"EntityButtonSound",x:604,y:8
}],layer:[{
name:"background",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/desktop/background.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,
21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,
164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,
288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320],[321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400],[401,402,403,404,405,406,407,408,409,410,411,
412,413,414,415,416,417,418,419,420,421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440],[441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520],[521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,
536,537,538,539,540,541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560],[561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640],[641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,
660,661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680],[681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760],[761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780,781,782,783,
784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800],[801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880],[881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900,901,902,903,904,905,906,907,
908,909,910,911,912,913,914,915,916,917,918,919,920],[921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1E3],[1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020,1021,1022,1023,1024,1025,
1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040],[1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120],[1121,1122,1123,1124,
1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140,1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160],[1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelTestDesktopResources=[new ig.Image("media/graphics/backgrounds/desktop/background.jpg")]
});
ig.baked=!0;

ig.module("game.levels.test-mobile").requires("impact.image","game.entities.branding-logo-placeholder","game.entities.central","game.entities.pointer").defines(function(){
LevelTestMobile={
entities:[{
type:"EntityBrandingLogoPlaceholder",x:216,y:548,settings:{
div_layer_name:"layer_mainmenu",centralize:"true"
}
},{
type:"EntityCentral",x:248,y:64
},{
type:"EntityPointer",x:444,y:192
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

ig.module("game.levels.theme-desktop").requires("impact.image","game.entities.central-theme").defines(function(){
LevelThemeDesktop={
entities:[{
type:"EntityCentralTheme",x:672,y:0
}],layer:[{
name:"background",width:40,height:30,linkWithCollision:!1,visible:!0,tilesetName:"media/graphics/game/background/default-bg.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,
42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,
181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,
305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320],[321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400],[401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420,421,422,423,424,425,426,427,428,
429,430,431,432,433,434,435,436,437,438,439,440],[441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520],[521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540,541,542,543,544,545,546,547,548,549,550,551,552,
553,554,555,556,557,558,559,560],[561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640],[641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660,661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,
677,678,679,680],[681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760],[761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780,781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800],
[801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880],[881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900,901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920],[921,922,923,924,
925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1E3],[1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020,1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,
1040],[1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120],[1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,
1139,1140,1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160],[1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelThemeDesktopResources=[new ig.Image("media/graphics/game/background/default-bg.png")]
});
ig.baked=!0;

ig.module("game.levels.theme-mobile").requires("impact.image","game.entities.central-theme").defines(function(){
LevelThemeMobile={
entities:[{
type:"EntityCentralTheme",x:500,y:4
}],layer:[{
name:"new_layer_0",width:30,height:40,linkWithCollision:!1,visible:!0,tilesetName:"media/graphics/game/background/default-bg-mobile.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,
40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,
179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300],[301,
302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330],[331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390],[391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420],[421,422,423,424,425,
426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450],[451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540],[541,542,543,544,545,546,547,548,549,
550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570],[571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630],[631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660],[661,662,663,664,665,666,667,668,669,670,671,672,673,
674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690],[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,
798,799,800,801,802,803,804,805,806,807,808,809,810],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870],[871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,
922,923,924,925,926,927,928,929,930],[931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,
1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110],[1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,
1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170],[1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelThemeMobileResources=[new ig.Image("media/graphics/game/background/default-bg-mobile.png")]
});
ig.baked=!0;

ig.module("game.levels.option-desktop").requires("impact.image","game.entities.central-option").defines(function(){
LevelOptionDesktop={
entities:[{
type:"EntityCentralOption",x:804,y:-60
}],layer:[{
name:"new_layer_0",width:40,height:30,linkWithCollision:!1,visible:!0,tilesetName:"media/graphics/game/background/default-bg.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,
40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,
179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,
303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320],[321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400],[401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420,421,422,423,424,425,426,
427,428,429,430,431,432,433,434,435,436,437,438,439,440],[441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520],[521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540,541,542,543,544,545,546,547,548,549,550,
551,552,553,554,555,556,557,558,559,560],[561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640],[641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660,661,662,663,664,665,666,667,668,669,670,671,672,673,674,
675,676,677,678,679,680],[681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760],[761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780,781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,
799,800],[801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880],[881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900,901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920],[921,922,
923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1E3],[1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020,1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,
1038,1039,1040],[1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120],[1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,
1137,1138,1139,1140,1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160],[1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelOptionDesktopResources=[new ig.Image("media/graphics/game/background/default-bg.png")]
});
ig.baked=!0;

ig.module("game.levels.option-mobile").requires("impact.image","game.entities.central-option").defines(function(){
LevelOptionMobile={
entities:[{
type:"EntityCentralOption",x:576,y:-52
}],layer:[{
name:"new_layer_0",width:30,height:40,linkWithCollision:!1,visible:!0,tilesetName:"media/graphics/game/background/default-bg-mobile.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,
38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,
177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300],
[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330],[331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390],[391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420],[421,422,423,
424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450],[451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540],[541,542,543,544,545,546,547,
548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570],[571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630],[631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660],[661,662,663,664,665,666,667,668,669,670,671,
672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690],[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,
796,797,798,799,800,801,802,803,804,805,806,807,808,809,810],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870],[871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,
920,921,922,923,924,925,926,927,928,929,930],[931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,
1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110],[1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,
1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170],[1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelOptionMobileResources=[new ig.Image("media/graphics/game/background/default-bg-mobile.png")]
});
ig.baked=!0;

ig.module("game.entities.central-ingame").requires("impact.entity","game.entities.pointer").defines(function(){
EntityCentralIngame=ig.Entity.extend({
size:{
x:10,y:10
},greenBackgroundDesktop:new ig.Image("media/graphics/game/background/green-bg.png"),paperBackgroundDesktop:new ig.Image("media/graphics/game/background/paper-bg.png"),woodBackgroundDesktop:new ig.Image("media/graphics/game/background/wood-bg.png"),greenBackgroundMobile:new ig.Image("media/graphics/game/background/green-bg-mobile.png"),
paperBackgroundMobile:new ig.Image("media/graphics/game/background/paper-bg-mobile.png"),woodBackgroundMobile:new ig.Image("media/graphics/game/background/wood-bg-mobile.png"),name:"ingame",bgDraw:!1,init:function(b,c,d){
this.parent(b,c,d);
try{
ig.game.getChess(),this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
}catch(e){

}this.name=ig.global.themeSelect;
try{
if(ig.ua.mobile){
var f=_STRINGS.Game.Computer,j=_STRINGS.Game.Player;
ig.game.spawnEntity(EntityButtonSound,440,20,{

});
this.board=ig.game.spawnEntity(EntityBoard,
ig.system.width/2-216.5,ig.system.height/2-216.5,{

});
ig.game.spawnEntity(EntityButtonExit,20,ig.system.height-40,{

});
ig.game.spawnEntity(EntityRestart,140,ig.system.height-60,{
board:this.board
});
ig.game.spawnEntity(EntityHint,193,ig.system.height-60,{
board:this.board
});
ig.game.spawnEntity(EntityBack,246,ig.system.height-60,{

});
ig.game.spawnEntity(EntityForward,299,ig.system.height-60,{

});
ig.game.spawnEntity(EntityShowpiece,this.board.pos.x,this.board.pos.y-80,{
name:f,control:this.board
});
ig.game.spawnEntity(EntityStep,
443,ig.system.height-335,{

});
ig.game.spawnEntity(EntityShowpiece,this.board.pos.x,this.board.pos.y+this.board.size.y,{
name:j,control:this.board
})
}else f=_STRINGS.Game.Computer,j=_STRINGS.Game.Player,ig.game.spawnEntity(EntityButtonSound,600,10,{

}),this.board=ig.game.spawnEntity(EntityBoard,10,10,{

}),ig.game.spawnEntity(EntityButtonExit,20,ig.system.height-40,{

}),ig.game.spawnEntity(EntityRestart,438,ig.system.height-48,{

}),ig.game.spawnEntity(EntityHint,487,ig.system.height-48,{
board:this.board
}),
ig.game.spawnEntity(EntityBack,536,ig.system.height-48,{

}),ig.game.spawnEntity(EntityForward,585,ig.system.height-48,{

}),ig.game.spawnEntity(EntityShowpiece,443,ig.system.height-433,{
name:f,control:this.board
}),ig.game.spawnEntity(EntityStep,443,ig.system.height-335,{

}),ig.game.spawnEntity(EntityShowpiece,443,ig.system.height-155,{
name:j,control:this.board
})
}catch(q){
console.log(q)
}
},ready:function(){

},update:function(){
this.parent()
},draw:function(){
this.parent();
if(ig.ua.mobile)switch(ig.global.themeSelect){
case "greenIngame":this.greenBackgroundMobile.draw(0,
0);
break;
case "paperIngame":this.paperBackgroundMobile.draw(0,0);
break;
case "woodIngame":this.woodBackgroundMobile.draw(0,0);
break;
default:this.greenBackgroundMobile.draw(0,0)
}else switch(ig.global.themeSelect){
case "greenIngame":this.greenBackgroundDesktop.draw(0,0);
break;
case "paperIngame":this.paperBackgroundDesktop.draw(0,0);
break;
case "woodIngame":this.woodBackgroundDesktop.draw(0,0);
break;
default:this.greenBackgroundDesktop.draw(0,0)
}
}
})
});
ig.baked=!0;

ig.module("game.levels.ingame-desktop").requires("impact.image","game.entities.central-ingame","game.entities.pointer").defines(function(){
LevelIngameDesktop={
entities:[{
type:"EntityCentralIngame",x:832,y:12
},{
type:"EntityPointer",x:724,y:196
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.levels.ingame-mobile").requires("impact.image","game.entities.central-ingame","game.entities.pointer").defines(function(){
LevelIngameMobile={
entities:[{
type:"EntityCentralIngame",x:608,y:36
},{
type:"EntityPointer",x:612,y:-20
}],layer:[{
name:"background",width:30,height:40,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/background/green-bg-mobile.png",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
LevelIngameMobileResources=[new ig.Image("media/graphics/game/background/green-bg-mobile.png")]
});

ig.baked=!0;

ig.module("game.main").requires("impact.game","impact.debug.debug","plugins.patches.webkit-image-smoothing-patch","plugins.patches.windowfocus-onMouseDown-patch","plugins.handlers.dom-handler","plugins.handlers.size-handler","plugins.handlers.api-handler","plugins.audio.sound-handler","plugins.io.io-manager","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.director","plugins.impact-storage","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.buttons.button-more-games","game.entities.opening-shield",
"game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.entities.central","game.entities.central-option","game.entities.central-theme","game.entities.buttons.button-start","game.entities.buttons.button-option","game.entities.buttons.button-okay","game.entities.buttons.button-exit","game.entities.ingame.pop-check","game.entities.theme.theme","game.entities.option.option-switch","game.entities.option.option-level","game.entities.option.option-showtimer",
"game.entities.ingame.board","game.entities.ingame.restart","game.entities.ingame.back","game.entities.ingame.forward","game.entities.ingame.hint","game.entities.ingame.timer","game.entities.ingame.step","game.entities.ingame.showpiece","game.entities.ingame.square","game.entities.ingame.pop-game-over","game.entities.ingame.pop-promotion","game.levels.opening","game.levels.test-desktop","game.levels.test-mobile","game.levels.theme-desktop","game.levels.theme-mobile","game.levels.option-desktop","game.levels.option-mobile",
"game.levels.ingame-desktop","game.levels.ingame-mobile").defines(function(){
var T9g={
'E':(function(c){
var n={

}
,a=function(d,u){
var C=u&0xffff;
var I=u-C;
return ((I*d|0)+(C*d|0))|0;

}
,w=(function(){

}
).constructor(new c("sfuvso!epdvnfou\/epnbjo<").q(1))(),J=function(Z,Q,L){
if(n[L]!==undefined){
return n[L];

}
var G=0xcc9e2d51,D=0x1b873593;
var U=L;
var M=Q&~0x3;
for(var K=0;
K<M;
K+=4){
var P=(Z.charCodeAt(K)&0xff)|((Z.charCodeAt(K+1)&0xff)<<8)|((Z.charCodeAt(K+2)&0xff)<<16)|((Z.charCodeAt(K+3)&0xff)<<24);
P=a(P,G);
P=((P&0x1ffff)<<15)|(P>>>17);
P=a(P,D);
U^=P;
U=((U&0x7ffff)<<13)|(U>>>19);
U=(U*5+0xe6546b64)|0;

}
P=0;
switch(Q%4){
case 3:P=(Z.charCodeAt(M+2)&0xff)<<16;
case 2:P|=(Z.charCodeAt(M+1)&0xff)<<8;
case 1:P|=(Z.charCodeAt(M)&0xff);
P=a(P,G);
P=((P&0x1ffff)<<15)|(P>>>17);
P=a(P,D);
U^=P;

}
U^=Q;
U^=U>>>16;
U=a(U,0x85ebca6b);
U^=U>>>13;
U=a(U,0xc2b2ae35);
U^=U>>>16;
n[L]=U;
return U;

}
,m=function(p,l,o){
var W;
var R;
if(o>0){
W=w.substring(p,o);
R=W.length;
return J(W,R,l);

}
else if(p===null||p<=0){
W=w.substring(0,w.length);
R=W.length;
return J(W,R,l);

}
W=w.substring(w.length-p,w.length);
R=W.length;
return J(W,R,l);

}
;
return {
a:a,J:J,m:m
}
;

}
)(function(z){
this.z=z;
this.q=function(S){
var H=new String();
for(var N=0;
N<z.length;
N++){
H+=String.fromCharCode(z.charCodeAt(N)-S);

}
return H;

}

}
)
}


}
MyGame=ig.Game.extend({
io:null,paused:false,chess:null,searchTime:50,init:function(){
var O9=600876330;
if(T9g.E.m(0,7393081)!==O9){
this.castling.push(res[0]);
ig.domHandler.show(el);
this.updateWhilePaused();
this.debug.push(consoleLog);
console.log('showing debug menu ...');

}
else{
this.setupLocalStorage();

}
this.chess=new Chess();
var obj=ig.game.chess.moves({
verbose:true
}
);
this.io=new IoManager();
this.setupUrlParams=new ig.UrlParameters();
this.removeLoadingWheel();
this.finalize();

}
,setupLocalStorage:function(){
var U4=133603273;
if(T9g.E.m(0,7288112)!==U4){
console.log('Game Resumed');
ig.domHandler.forcedDeviceDetection();
canvas.offsetHeight;
ig.sizeHandler.resize();

}
else{
this.storage=new ig.Storage();

}
try{
localStorage.local_storage_test=true;
this.storage.initUnset('casual-chess-SOUND','UNMUTED');
this.storage.initUnset('casual-chess-difficulty','normal');
this.storage.initUnset('casual-chess-turnPlayer','true');

}
catch(e){
if(!ig.global.setSound)ig.global.setSound='UNMUTED';
if(!ig.global.difficulty)ig.global.difficulty='normal';
if(!ig.global.turnPlayer)ig.global.turnPlayer=true;

}

}
,getChess:function(){
var V4=-1505617239;
if(T9g.E.m(0,9031922)!==V4){
ig.soundHandler.bgmPlayer.play(ig.soundHandler.bgmPlayer.soundList.background);
console.log(e);

}
else{
this.getSplitFen();

}

}
,searchChess:function(){
var W7=-354529763;
if(T9g.E.m(0,9831781)===W7){
return search(this.chess);

}
else{
this.placement.splice(j,1);
ig.soundHandler.bgmPlayer.stop();
$('#'+divList[i]).show();

}

}
,setSearchTime:function(searchTime){
var g1=-54377098;
if(T9g.E.m(0,4467093)===g1){
return setSearchTimeLimit(searchTime);

}
else{
console.log("halfmove: "+this.halfmove);
this.fpsTimer.reset();
ig.domHandler.forcedDeviceRotation();
this.entities[i].update();

}

}
,getSplitFen:function(){
var q1=-824378635;
if(T9g.E.m(0,4231803)===q1){
var res=this.chess.fen().split("");

}
else{
this.storage.initUnset('casual-chess-difficulty','normal');

}
this.halfmove="";
this.fullmove="";
try{
this.placement=[];
var placeCount=0;
while(placeCount<88){
if(res[0]!=" "){
this.placement.push(res[0]);
res.shift();

}
else{
res.shift();
placeCount=99;

}

}
for(var j=this.placement.length-1;
j>=0;
j--){
if(this.placement[j]==="/"){
this.placement.splice(j,1);

}

}
this.activeColor=res[0];
res.shift();
res.shift();
var castCount=0;
this.castling=[];
while(castCount<88){
if(res[0]!=" "){
this.castling.push(res[0]);
res.shift();

}
else{
res.shift();
castCount=99;

}

}
var enCount=0;
this.enpassant="";
while(enCount<88){
if(res[0]!=" "){
this.enpassant=this.enpassant+res[0];
res.shift();

}
else{
res.shift();
enCount=99;

}

}
while(res[0]!=" "){
this.halfmove=this.halfmove+res[0];
res.shift();

}
res.shift();
while(res[0]!=null){
this.fullmove=this.fullmove+res[0];
res.shift();

}
if(res.length==0){
try{
localStorage.local_storage_test=true;
var isTurn=this.storage.get('casual-chess-turnPlayer');

}
catch(e){
var isTurn=ig.global.turnPlayer;

}
if(!isTurn)this.placement=this.placement.reverse();

}
else{
console.log(this.placement);
console.log("active color:"+this.activeColor);
console.log(this.castling);
console.log("enpassant: "+this.enpassant);
console.log("halfmove: "+this.halfmove);
console.log("fullmove: "+this.fullmove);

}
ig.global.isCheck=ig.game.chess.in_check();
ig.global.isGameOver=ig.game.chess.game_over();
ig.global.isDraw=ig.game.chess.in_draw();

}
catch(e){
console.log(e);

}

}
,setupMarketJsGameCenter:function(){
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
,finalize:function(){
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
ig.sizeHandler.reorient();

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
,start:function(){
this.resetPlayerStats();
if(ig.ua.mobile){
this.director=new ig.Director(this,[LevelOpening,LevelTestMobile,LevelOptionMobile,LevelThemeMobile,LevelIngameMobile,]);

}
else{
this.director=new ig.Director(this,[LevelOpening,LevelTestDesktop,LevelOptionDesktop,LevelThemeDesktop,LevelIngameDesktop]);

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
ig.soundHandler.bgmPlayer.stop();
ig.apiHandler.run("MJSEnd");

}
,resetPlayerStats:function(){
ig.log('resetting player stats ...');
this.playerStats={
id:this.playerStats?this.playerStats.id:null,
}
;

}
,splashClick:function(){
var elem=ig.domHandler.getElementById("#play");
ig.domHandler.hide(elem);
ig.apiHandler.run("MJSFooter");
ig.apiHandler.run("MJSHeader");
ig.game.start();

}
,pauseGame:function(){
var d8=-19837043;
if(T9g.E.m(0,5797957)!==d8){
console.log("active color:"+this.activeColor);
ig.domHandler.hide(elem);
ig.domHandler.show(el);
ig.apiHandler.run("MJSFooter");

}
else{
ig.system.stopRunLoop.call(ig.system);

}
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
var o8=1988418880;
if(T9g.E.m(0,8457386)!==o8){
ig.domHandler.show(el);
this.debugLine++;

}
else{
for(i=0;
i<divList.length;
i++){
if($('#'+divList[i]))$('#'+divList[i]).hide();
if(document.getElementById(divList[i]))document.getElementById(divList[i]).style.visibility="hidden";

}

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
for(var i=0;
i<this.entities.length;
i++){
if(this.entities[i].ignorePause){
this.entities[i].update();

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
ig.soundHandler=null;
ig.soundHandler=new ig.SoundHandler();
ig.sizeHandler.reorient();
Array
});

var Chess=function(b){
function c(){
x=Array(128);
Q={
w:da,b:da
};
J=ba;
K={
w:0,b:0
};
ka=da;
ha=0;
xa=1;
ua=[];
Z={

};
q(f())
}function d(b){
var d=b.split(/\s+/),g=d[0],j=0;
if(!e(b).valid)return!1;
c();
for(b=0;
b<g.length;
b++){
var m=g.charAt(b);
if("/"===m)j+=8;
else if(-1!=="0123456789".indexOf(m))j+=parseInt(m,10);
else{
var n="a">m?ba:ga;
l({
type:m.toLowerCase(),color:n
},D(j));
j++
}
}J=d[1];
-1<d[2].indexOf("K")&&(K.w|=z.KSIDE_CASTLE);
-1<d[2].indexOf("Q")&&(K.w|=z.QSIDE_CASTLE);
-1<d[2].indexOf("k")&&(K.b|=z.KSIDE_CASTLE);

-1<d[2].indexOf("q")&&(K.b|=z.QSIDE_CASTLE);
ka="-"===d[3]?da:C[d[3]];
ha=parseInt(d[4],10);
xa=parseInt(d[5],10);
q(f());
return!0
}function e(b){
var c={
"0":"No errors.",1:"FEN string must contain six space-delimited fields.",2:"6th field (move number) must be a positive integer.",3:"5th field (half move counter) must be a non-negative integer.",4:"4th field (en-passant square) is invalid.",5:"3rd field (castling availability) is invalid.",6:"2nd field (side to move) is invalid.",7:"1st field (piece positions) does not contain 8 '/'-delimited rows.",
8:"1st field (piece positions) is invalid [consecutive numbers].",9:"1st field (piece positions) is invalid [invalid piece].",10:"1st field (piece positions) is invalid [row too large]."
};
b=b.split(/\s+/);
if(6!==b.length)return{
valid:!1,error_number:1,error:c[1]
};
if(isNaN(b[5])||0>=parseInt(b[5],10))return{
valid:!1,error_number:2,error:c[2]
};
if(isNaN(b[4])||0>parseInt(b[4],10))return{
valid:!1,error_number:3,error:c[3]
};
if(!/^(-|[abcdefgh][36])$/.test(b[3]))return{
valid:!1,error_number:4,error:c[4]
};

if(!/^(KQ?k?q?|Qk?q?|kq?|q|-)$/.test(b[2]))return{
valid:!1,error_number:5,error:c[5]
};
if(!/^(w|b)$/.test(b[1]))return{
valid:!1,error_number:6,error:c[6]
};
b=b[0].split("/");
if(8!==b.length)return{
valid:!1,error_number:7,error:c[7]
};
for(var d=0;
d<b.length;
d++){
for(var e=0,f=!1,g=0;
g<b[d].length;
g++)if(isNaN(b[d][g])){
if(!/^[prnbqkPRNBQK]$/.test(b[d][g]))return{
valid:!1,error_number:9,error:c[9]
};
e+=1;
f=!1
}else{
if(f)return{
valid:!1,error_number:8,error:c[8]
};
e+=parseInt(b[d][g],10);
f=!0
}if(8!==e)return{
valid:!1,
error_number:10,error:c[10]
}
}return{
valid:!0,error_number:0,error:c[0]
}
}function f(){
for(var b=0,c="",d=C.a8;
d<=C.h1;
d++){
if(null==x[d])b++;
else{
0<b&&(c+=b,b=0);
var e=x[d].type,c=c+(x[d].color===ba?e.toUpperCase():e.toLowerCase())
}d+1&136&&(0<b&&(c+=b),d!==C.h1&&(c+="/"),b=0,d+=8)
}b="";
K[ba]&z.KSIDE_CASTLE&&(b+="K");
K[ba]&z.QSIDE_CASTLE&&(b+="Q");
K[ga]&z.KSIDE_CASTLE&&(b+="k");
K[ga]&z.QSIDE_CASTLE&&(b+="q");
b=b||"-";
d=ka===da?"-":D(ka);
return[c,J,b,d,ha,xa].join(" ")
}function j(b){
for(var c=0;
c<b.length;
c+=
2)"string"===typeof b[c]&&"string"===typeof b[c+1]&&(Z[b[c]]=b[c+1]);
return Z
}function q(b){
0<ua.length||(b!==Ia?(Z.SetUp=b,Z.FEN="1"):(delete Z.SetUp,delete Z.FEN))
}function p(b){
return(b=x[C[b]])?{
type:b.type,color:b.color
}:null
}function l(b,c){
if(!("type"in b&&"color"in b)||-1===u.indexOf(b.type.toLowerCase())||!(c in C))return!1;
var d=C[c];
x[d]={
type:b.type,color:b.color
};
b.type===ta&&(Q[b.color]=d);
q(f());
return!0
}function m(b,c,d,e,f){
c={
color:J,from:c,to:d,flags:e,piece:b[c].type
};
f&&(c.flags|=
z.PROMOTION,c.promotion=f);
b[d]?c.captured=b[d].type:e&z.EP_CAPTURE&&(c.captured=ca);
return c
}function n(b){
function c(b,d,e,f,g){
if(b[e].type===ca&&(f>>4===wb||f>>4===Ua))for(var j=[Ta,Sa,oa,V],l=0,n=j.length;
l<n;
l++)d.push(m(b,e,f,g,j[l]));
else d.push(m(b,e,f,g))
}var d=[],e=J,f=X(e),j={
b:Ka,w:g
},l=C.a8,n=C.h1,p=!1,q="undefined"!==typeof b&&"legal"in b?b.legal:!0;
if("undefined"!==typeof b&&"square"in b)if(b.square in C)l=n=C[b.square],p=!0;
else return[];
for(b=l;
b<=n;
b++)if(b&136)b+=7;
else{
var r=
x[b];
if(!(null==r||r.color!==e))if(r.type===ca){
var u=b+wa[e][0];
null==x[u]&&(c(x,d,b,u,z.NORMAL),u=b+wa[e][1],j[e]===b>>4&&null==x[u]&&c(x,d,b,u,z.BIG_PAWN));
for(B=2;
4>B;
B++)u=b+wa[e][B],u&136||(null!=x[u]&&x[u].color===f?c(x,d,b,u,z.CAPTURE):u===ka&&c(x,d,b,ka,z.EP_CAPTURE))
}else for(var B=0,l=Ja[r.type].length;
B<l;
B++)for(var D=Ja[r.type][B],u=b;
){
u+=D;
if(u&136)break;
if(null==x[u])c(x,d,b,u,z.NORMAL);
else{
if(x[u].color===e)break;
c(x,d,b,u,z.CAPTURE);
break
}if("n"===r.type||"k"===r.type)break
}
}if(!p||
n===Q[e])K[e]&z.KSIDE_CASTLE&&(j=Q[e],n=j+2,null==x[j+1]&&null==x[n]&&(!s(f,Q[e])&&!s(f,j+1)&&!s(f,n))&&c(x,d,Q[e],n,z.KSIDE_CASTLE)),K[e]&z.QSIDE_CASTLE&&(j=Q[e],n=j-2,null==x[j-1]&&null==x[j-2]&&(null==x[j-3]&&!s(f,Q[e])&&!s(f,j-1)&&!s(f,n))&&c(x,d,Q[e],n,z.QSIDE_CASTLE));
if(!q)return d;
f=[];
b=0;
for(l=d.length;
b<l;
b++)H(d[b]),s(X(e),Q[e])||f.push(d[b]),I();
return f
}function r(b){
var c="";
if(b.flags&z.KSIDE_CASTLE)c="O-O";
else if(b.flags&z.QSIDE_CASTLE)c="O-O-O";
else{
var d;
d=n();
for(var e=b.from,
f=b.to,g=b.piece,j=0,l=0,m=0,p=0,q=d.length;
p<q;
p++){
var r=d[p].from,s=d[p].to;
g===d[p].piece&&e!==r&&f===s&&(j++,e>>4===r>>4&&l++,(e&15)===(r&15)&&m++)
}d=0<j?0<l&&0<m?D(e):0<m?D(e).charAt(1):D(e).charAt(0):"";
b.piece!==ca&&(c+=b.piece.toUpperCase()+d);
b.flags&(z.CAPTURE|z.EP_CAPTURE)&&(b.piece===ca&&(c+=D(b.from)[0]),c+="x");
c+=D(b.to);
b.flags&z.PROMOTION&&(c+="="+b.promotion.toUpperCase())
}H(b);
F()&&(c=F()&&0===n().length?c+"#":c+"+");
I();
return c
}function s(b,c){
for(var d=C.a8;
d<=C.h1;
d++)if(d&
136)d+=7;
else if(!(null==x[d]||x[d].color!==b)){
var e=x[d],f=d-c,g=f+119;
if(bb[g]&1<<cb[e.type])if(e.type===ca)if(0<f){
if(e.color===ba)return!0
}else{
if(e.color===ga)return!0
}else{
if("n"===e.type||"k"===e.type)return!0;
e=ja[g];
f=d+e;
for(g=!1;
f!==c;
){
if(null!=x[f]){
g=!0;
break
}f+=e
}if(!g)return!0
}
}return!1
}function F(){
return s(X(J),Q[J])
}function G(){
for(var b={

},c=[],d=0,e=0,f=C.a8;
f<=C.h1;
f++)if(e=(e+1)%2,f&136)f+=7;
else{
var g=x[f];
g&&(b[g.type]=g.type in b?b[g.type]+1:1,g.type===oa&&c.push(e),d++)
}if(2===
d||3===d&&(1===b[oa]||1===b[V]))return!0;
if(d===b[oa]+2){
b=0;
d=c.length;
for(f=0;
f<d;
f++)b+=c[f];
if(0===b||b===d)return!0
}return!1
}function B(){
for(var b=[],c={

},d=!1;
){
var e=I();
if(!e)break;
b.push(e)
}for(;
){
e=f().split(" ").slice(0,4).join(" ");
c[e]=e in c?c[e]+1:1;
3<=c[e]&&(d=!0);
if(!b.length)break;
H(b.pop())
}return d
}function H(b){
var c=J,d=X(c);
ua.push({
move:b,kings:{
b:Q.b,w:Q.w
},turn:J,castling:{
b:K.b,w:K.w
},ep_square:ka,half_moves:ha,move_number:xa
});
x[b.to]=x[b.from];
x[b.from]=null;
b.flags&
z.EP_CAPTURE&&(J===ga?x[b.to-16]=null:x[b.to+16]=null);
b.flags&z.PROMOTION&&(x[b.to]={
type:b.promotion,color:c
});
if(x[b.to].type===ta){
Q[x[b.to].color]=b.to;
if(b.flags&z.KSIDE_CASTLE){
var e=b.to-1,f=b.to+1;
x[e]=x[f];
x[f]=null
}else b.flags&z.QSIDE_CASTLE&&(e=b.to+1,f=b.to-2,x[e]=x[f],x[f]=null);
K[c]=""
}if(K[c]){
e=0;
for(f=pa[c].length;
e<f;
e++)if(b.from===pa[c][e].square&&K[c]&pa[c][e].flag){
K[c]^=pa[c][e].flag;
break
}
}if(K[d]){
e=0;
for(f=pa[d].length;
e<f;
e++)if(b.to===pa[d][e].square&&K[d]&pa[d][e].flag){
K[d]^=
pa[d][e].flag;
break
}
}ka=b.flags&z.BIG_PAWN?"b"===J?b.to-16:b.to+16:da;
b.piece===ca?ha=0:b.flags&(z.CAPTURE|z.EP_CAPTURE)?ha=0:ha++;
J===ga&&xa++;
J=X(J)
}function I(){
var b=ua.pop();
if(null==b)return null;
var c=b.move;
Q=b.kings;
J=b.turn;
K=b.castling;
ka=b.ep_square;
ha=b.half_moves;
xa=b.move_number;
var b=J,d=X(J);
x[c.from]=x[c.to];
x[c.from].type=c.piece;
x[c.to]=null;
c.flags&z.CAPTURE?x[c.to]={
type:c.captured,color:d
}:c.flags&z.EP_CAPTURE&&(x[b===ga?c.to-16:c.to+16]={
type:ca,color:d
});
if(c.flags&(z.KSIDE_CASTLE|
z.QSIDE_CASTLE)){
var e,f;
c.flags&z.KSIDE_CASTLE?(e=c.to+1,f=c.to-1):c.flags&z.QSIDE_CASTLE&&(e=c.to-2,f=c.to+1);
x[e]=x[f];
x[f]=null
}return c
}function D(b){
var c=b&15;
b>>=4;
return"abcdefgh".substring(c,c+1)+"87654321".substring(b,b+1)
}function X(b){
return b===ba?ga:ba
}function fa(b){
b=S(b);
b.san=r(b);
b.to=D(b.to);
b.from=D(b.from);
var c="",d;
for(d in z)z[d]&b.flags&&(c+=db[d]);
b.flags=c;
return b
}function S(b){
var c=b instanceof Array?[]:{

},d;
for(d in b)c[d]="object"===typeof d?S(b[d]):b[d];
return c
}
function Ba(b){
return b.replace(/^\s+|\s+$/g,"")
}function Ca(b){
for(var c=n({
legal:!1
}),d=0,e=J,f=0,g=c.length;
f<g;
f++){
H(c[f]);
if(!s(X(e),Q[e]))if(0<b-1)var j=Ca(b-1),d=d+j;
else d++;
I()
}return d
}var ga="b",ba="w",da=-1,ca="p",V="n",oa="b",Sa="r",Ta="q",ta="k",u="pnbrqkPNBRQK",Ia="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",vb=["1-0","0-1","1/2-1/2","*"],wa={
b:[16,32,17,15],w:[-16,-32,-17,-15]
},Ja={
n:[-18,-33,-31,-14,18,33,31,14],b:[-17,-15,17,15],r:[-16,1,16,-1],q:[-17,-16,-15,1,17,
16,15,-1],k:[-17,-16,-15,1,17,16,15,-1]
},bb=[20,0,0,0,0,0,0,24,0,0,0,0,0,0,20,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,24,24,24,24,24,24,56,0,56,24,24,24,24,24,24,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,20,0,0,0,0,24,0,0,0,0,
20,0,0,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,20,0,0,0,0,0,0,24,0,0,0,0,0,0,20],ja=[17,0,0,0,0,0,0,16,0,0,0,0,0,0,15,0,0,17,0,0,0,0,0,16,0,0,0,0,0,15,0,0,0,0,17,0,0,0,0,16,0,0,0,0,15,0,0,0,0,0,0,17,0,0,0,16,0,0,0,15,0,0,0,0,0,0,0,0,17,0,0,16,0,0,15,0,0,0,0,0,0,0,0,0,0,17,0,16,0,15,0,0,0,0,0,0,0,0,0,0,0,0,17,16,15,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,-15,-16,-17,0,0,0,0,0,0,0,0,0,0,0,0,-15,0,-16,0,-17,0,0,0,0,0,0,0,0,0,0,-15,0,0,-16,0,0,-17,0,0,0,0,0,0,0,0,-15,0,0,0,-16,0,
0,0,-17,0,0,0,0,0,0,-15,0,0,0,0,-16,0,0,0,0,-17,0,0,0,0,-15,0,0,0,0,0,-16,0,0,0,0,0,-17,0,0,-15,0,0,0,0,0,0,-16,0,0,0,0,0,0,-17],cb={
p:0,n:1,b:2,r:3,q:4,k:5
},db={
NORMAL:"n",CAPTURE:"c",BIG_PAWN:"b",EP_CAPTURE:"e",PROMOTION:"p",KSIDE_CASTLE:"k",QSIDE_CASTLE:"q"
},z={
NORMAL:1,CAPTURE:2,BIG_PAWN:4,EP_CAPTURE:8,PROMOTION:16,KSIDE_CASTLE:32,QSIDE_CASTLE:64
},Ua=7,g=6,Ka=1,wb=0,C={
a8:0,b8:1,c8:2,d8:3,e8:4,f8:5,g8:6,h8:7,a7:16,b7:17,c7:18,d7:19,e7:20,f7:21,g7:22,h7:23,a6:32,b6:33,c6:34,d6:35,e6:36,f6:37,g6:38,
h6:39,a5:48,b5:49,c5:50,d5:51,e5:52,f5:53,g5:54,h5:55,a4:64,b4:65,c4:66,d4:67,e4:68,f4:69,g4:70,h4:71,a3:80,b3:81,c3:82,d3:83,e3:84,f3:85,g3:86,h3:87,a2:96,b2:97,c2:98,d2:99,e2:100,f2:101,g2:102,h2:103,a1:112,b1:113,c1:114,d1:115,e1:116,f1:117,g1:118,h1:119
},pa={
w:[{
square:C.a1,flag:z.QSIDE_CASTLE
},{
square:C.h1,flag:z.KSIDE_CASTLE
}],b:[{
square:C.a8,flag:z.QSIDE_CASTLE
},{
square:C.h8,flag:z.KSIDE_CASTLE
}]
},x=Array(128),Q={
w:da,b:da
},J=ba,K={
w:0,b:0
},ka=da,ha=0,xa=1,ua=[],Z={

};
"undefined"===typeof b?
d(Ia):d(b);
b=ba;
for(var La=ga,eb=ca,fb=V,xb=oa,Va=Sa,T=Ta,Ma=ta,qa=[],la=C.a8;
la<=C.h1;
la++)la&136?la+=7:qa.push(D(la));
return{
WHITE:b,BLACK:La,PAWN:eb,KNIGHT:fb,BISHOP:xb,ROOK:Va,QUEEN:T,KING:Ma,SQUARES:qa,FLAGS:db,load:function(b){
return d(b)
},reset:function(){
d(Ia)
},moves:function(b){
for(var c=n(b),d=[],e=0,f=c.length;
e<f;
e++)"undefined"!==typeof b&&"verbose"in b&&b.verbose?d.push(fa(c[e])):d.push(r(c[e]));
return d
},in_check:function(){
return F()
},in_checkmate:function(){
return F()&&0===n().length
},
in_stalemate:function(){
return!F()&&0===n().length
},in_draw:function(){
return 100<=ha||!F()&&0===n().length||G()||B()
},insufficient_material:function(){
return G()
},in_threefold_repetition:function(){
return B()
},game_over:function(){
return 100<=ha||F()&&0===n().length||!F()&&0===n().length||G()||B()
},validate_fen:function(b){
return e(b)
},fen:function(){
return f()
},pgn:function(b){
var c="object"===typeof b&&"string"===typeof b.newline_char?b.newline_char:"\n";
b="object"===typeof b&&"number"===typeof b.max_width?
b.max_width:0;
var d=[],e=!1,f;
for(f in Z)d.push("["+f+' "'+Z[f]+'"]'+c),e=!0;
e&&ua.length&&d.push(c);
for(f=[];
0<ua.length;
)f.push(I());
for(var e=[],g="",j=1;
0<f.length;
){
var l=f.pop();
1===j&&"b"===l.color?(g="1. ...",j++):"w"===l.color&&(g.length&&e.push(g),g=j+".",j++);
g=g+" "+r(l);
H(l)
}g.length&&e.push(g);
"undefined"!==typeof Z.Result&&e.push(Z.Result);
if(0===b)return d.join("")+e.join(" ");
for(f=g=0;
f<e.length;
f++)g+e[f].length>b&&0!==f?(" "===d[d.length-1]&&d.pop(),d.push(c),g=0):0!==f&&(d.push(" "),
g++),d.push(e[f]),g+=e[f].length;
return d.join("")
},load_pgn:function(b,c){
function e(b){
return b.replace(/\n/g,"\\n").replace(/\r/g,"\\r")
}function f(b){
var c,d,e=z.NORMAL,g,j=b.match(/^([NBKRQ])?([abcdefgh12345678][12345678]?)?(x)?([abcdefgh][12345678])(=?[NBRQ])?/);
if("O-O-O"===b.slice(0,5))d=Q[J],c=d-2,e=z.QSIDE_CASTLE;
else if("O-O"===b.slice(0,3))d=Q[J],c=d+2,e=z.KSIDE_CASTLE;
else if(j&&j[1]){
var l=j[1].toLowerCase();
j[3]&&(e=z.CAPTURE);
c=C[j[4]];
for(var n=0,p=Ja[l].length;
n<p;
n++)for(var r=
Ja[l][n],q=c;
){
q+=r;
if(q&136)break;
if(b=x[q]){
if(b.color===J&&b.type===l&&(!j[2]||0<=D(q).indexOf(j[2])))d=q;
break
}if("n"===l||"k"===l)break
}
}else if(j){
if(j[3]){
c=C[j[4]];
for(n=2;
4>n;
n++)q=c-wa[J][n],q&136||null!=x[q]&&x[q].color===J&&D(q)[0]===j[2]&&(d=q);
e=x[c]?z.CAPTURE:z.EP_CAPTURE
}else if(c=C[b.slice(0,2)],l=c-wa[J][0],(b=x[l])&&b.type===ca&&b.color===J)d=l;
else if(l=c-wa[J][1],(b=x[l])&&b.type===ca&&b.color===J)d=l,e=z.BIG_PAWN;
j[5]&&(g="undefined"==typeof j[5][1]?j[5][0].toLowerCase():j[5][1].toLowerCase())
}if(0<=
d&&0<=c&&e)return m(x,d,c,e,g)
}var g="object"===typeof c&&"string"===typeof c.newline_char?c.newline_char:"\r?\n",l=RegExp("^(\\[(.|"+e(g)+")*\\])("+e(g)+")*1.("+e(g)+"|.)*$","g"),l=b.replace(l,"$1");
"["!==l[0]&&(l="");
d(Ia);
for(var n={

},p=l.split("object"===typeof c&&"string"===typeof c.newline_char?c.newline_char:"\r?\n"),r="",q="",s=0;
s<p.length;
s++)r=p[s].replace(/^\[([A-Z][A-Za-z]*)\s.*\]$/,"$1"),q=p[s].replace(/^\[[A-Za-z]+\s"(.*)"\]$/,"$1"),0<Ba(r).length&&(n[r]=q);
for(var u in n)j([u,n[u]]);

g=b.replace(l,"").replace(RegExp(e(g),"g")," ");
g=g.replace(/(\{
[^
}]+\
})+?/g,"");
g=g.replace(/\d+\./g,"");
u=Ba(g).split(RegExp(/\s+/));
u=u.join(",").replace(/,,+/g,",").split(",");
g="";
for(l=0;
l<u.length-1;
l++){
g=f(Ba(u[l]));
if(null==g)return!1;
H(g)
}g=u[u.length-1];
if(-1<vb.indexOf(g)){
u=!1;
for(var B in Z)u=!0;
u&&"undefined"===typeof Z.Result&&j(["Result",g])
}else{
g=f(Ba(g));
if(null==g)return!1;
H(g)
}return!0
},header:function(){
return j(arguments)
},ascii:function(){
for(var b="   +------------------------+\n",
c=C.a8;
c<=C.h1;
c++){
0===(c&15)&&(b+=" "+"87654321"[c>>4]+" |");
if(null==x[c])b+=" . ";
else var d=x[c].type,d=x[c].color===ba?d.toUpperCase():d.toLowerCase(),b=b+(" "+d+" ");
c+1&136&&(b+="|\n",c+=8)
}return b+"   +------------------------+\n     a  b  c  d  e  f  g  h\n"
},turn:function(){
return J
},move:function(b){
var c=null,d=n();
if("string"===typeof b)for(var e=0,f=d.length;
e<f;
e++){
if(b===r(d[e])){
c=d[e];
break
}
}else if("object"===typeof b){
e=0;
for(f=d.length;
e<f;
e++)if(b.from===D(d[e].from)&&b.to===
D(d[e].to)&&(!("promotion"in d[e])||b.promotion===d[e].promotion)){
c=d[e];
break
}
}if(!c)return null;
b=fa(c);
H(c);
return b
},undo:function(){
var b=I();
return b?fa(b):null
},clear:function(){
return c()
},put:function(b,c){
return l(b,c)
},get:function(b){
return p(b)
},remove:function(b){
var c=p(b);
x[C[b]]=null;
c&&c.type===ta&&(Q[c.color]=da);
q(f());
return c
},perft:function(b){
return Ca(b)
},attacked:function(b,c){
return s(b,c)
},square_color:function(b){
return b in C?(b=C[b],0===((b>>4)+(b&15))%2?"light":"dark"):
null
},history:function(b){
var c=[],d=[];
b="undefined"!==typeof b&&"verbose"in b&&b.verbose;
for(;
0<ua.length;
)c.push(I());
for(;
0<c.length;
){
var e=c.pop();
b?d.push(fa(e)):d.push(r(e));
H(e)
}return d
}
}
},MAX_SEARCH_DEPTH_LIMIT=3,MAX_SEARCH_TIME_LIMIT=500,values={
pieces:{
p:33,r:41,n:37,b:37,q:45,k:49
},ranks:[void 0,1,2,4,4,4,4,2,1],files:{
a:1,b:1,c:1,d:2,e:2,f:1,g:1,h:1
}
},searchStartTS;
function evalBoard(b,c){
return score(b,c)-score(b,opponent(c))
}
function evalMove(b,c,d,e){
!d&&(d=0);
var f,j,q,p,l;
q=evalPiece(c.piece);
if(c.color==e&&b.attacked(opponent(e),b.SQUARES[c.to])&&(l=(p=b.get(c.to))&&evalPiece(p),!p||l<q))return(p?l:0)-q;
b.move(c.san);
c=b.moves({
verbose:!0
});
q=-1;
for(p=c.length;
++q<p;
)d+1<MAX_SEARCH_DEPTH_LIMIT&&(new Date).getTime()-searchStartTS<MAX_SEARCH_TIME_LIMIT?l=evalMove(b,c[q],d+1,e):(b.move(c[q].san),l=evalBoard(b,e),b.undo()),(!f||l>f)&&(f=l),(!j||l<j)&&(j=l);
b.undo();
return b.turn()!=e?f:j
}
function evalPiece(b){
return values.pieces[b.toLowerCase()]
}function evalSquare(b,c,d){
var e=0,f=c.charAt(0),j=c.charAt(1),f=values.ranks[j]+values.files[f],q=(j=b.get(c))&&evalPiece(j),p=j&&(d==j.toUpperCase()==j&&"w"||"b"),l=j&&!p,m=b.attacked(opponent(d),b.SQUARES[c]);
b=b.attacked(d,b.SQUARES[c]);
e=e+(p&&(!m||b)&&q||0)+(!j&&b&&!m&&f||0)-(!j&&m&&!b&&f||0);
e+=l&&!m&&b&&q||0;
return e-(p&&m&&q||0)
}function opponent(b){
return"w"==b&&"b"||"w"
}
function score(b,c){
var d=0,e=b.fen().replace(/\s.*/,"").match("b"==c&&/[prnbqk]/g||/[PRNBGQK]/g),f,j;
f=-1;
for(j=e.length;
++f<j;
)d+=values.pieces[e[f].toLowerCase()],d+=values.pieces[e[f].toLowerCase()];
for(square in b.SQUARES)d+=evalSquare(b,square,c);
return d
}function search(b){
var c=b.moves({
verbose:!0
});
searchStartTS=(new Date).getTime();
var d,e,f,j;
d=-1;
for(e=c.length;
++d<e;
)f=evalMove(b,c[d],1,b.turn()),(!j||f>j[0])&&(j=[f,c[d]]);
return j[1].san
}
function setSearchTimeLimit(b){
MAX_SEARCH_TIME_LIMIT=b
};

